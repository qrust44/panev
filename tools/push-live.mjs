// Live test of the timer server (panev-push) through a real push service. It signs up at Mozilla's push
// service the way Firefox does, so it gets a real push address, then schedules timers on the deployed server
// and checks each push arrives on time, decrypts, and that cancelled or moved timers don't ring.
// Sends nothing but test timers (random ids) and forgets them. Run: node tools/push-live.mjs
// Behind a proxy it needs undici (npm i undici); without one Node's own WebSocket is used.
const SERVER = process.env.PUSH || "https://panev-push.hrot.workers.dev";
const ORIGIN = "https://panev.hrot.org";
const VAPID = "BLcLlLT_pkuWYDJnJLgiJ8MurAI0vKrZMPYcUo_4L-eDh4NISbeKS1-k_fh5lLG1zP9L9J8TaeEllXzDTxhlWXY";
const { subtle } = globalThis.crypto;
const b64u = { enc: b => Buffer.from(b).toString("base64url"), dec: s => new Uint8Array(Buffer.from(s, "base64url")) };
const te = new TextEncoder();
let fails = 0; const ok = (c, s) => { console.log((c ? "✓ " : "✗ ") + s); if (!c) fails++; };

let WS = globalThis.WebSocket, wsOpt;
if (process.env.HTTPS_PROXY || process.env.https_proxy) { const u = await import("undici"); const ag = new u.EnvHttpProxyAgent(); u.setGlobalDispatcher(ag); WS = u.WebSocket; wsOpt = { dispatcher: ag }; }

// This "phone": its own keys, as a browser would make them.
const keys = await subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
const pub = new Uint8Array(await subtle.exportKey("raw", keys.publicKey)), auth = crypto.getRandomValues(new Uint8Array(16));
const hkdf = async (salt, ikm, info, bits) => new Uint8Array(await subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info }, await subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]), bits));
async function decrypt(body) {   // RFC 8291, aes128gcm
  const salt = body.slice(0, 16), idlen = body[20], as = body.slice(21, 21 + idlen), ct = body.slice(21 + idlen);
  const asKey = await subtle.importKey("raw", as, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const ecdh = new Uint8Array(await subtle.deriveBits({ name: "ECDH", public: asKey }, keys.privateKey, 256));
  const ikm = await hkdf(auth, ecdh, new Uint8Array([...te.encode("WebPush: info\0"), ...pub, ...as]), 256);
  const cek = await hkdf(salt, ikm, te.encode("Content-Encoding: aes128gcm\0"), 128), nonce = await hkdf(salt, ikm, te.encode("Content-Encoding: nonce\0"), 96);
  const pt = new Uint8Array(await subtle.decrypt({ name: "AES-GCM", iv: nonce }, await subtle.importKey("raw", cek, "AES-GCM", false, ["decrypt"]), ct));
  let end = pt.length - 1; while (end > 0 && pt[end] === 0) end--;
  return JSON.parse(new TextDecoder().decode(pt.slice(0, end)));
}

const got = [];
const ws = new WS("wss://push.services.mozilla.com/", wsOpt);
const msg = () => new Promise(res => { const h = e => { ws.removeEventListener("message", h); res(JSON.parse(e.data)); }; ws.addEventListener("message", h); });
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
ws.send(JSON.stringify({ messageType: "hello", use_webpush: true })); const hi = await msg();
ws.send(JSON.stringify({ messageType: "register", channelID: crypto.randomUUID(), key: VAPID })); const reg = await msg();
ok(hi.status === 200 && reg.status === 200 && reg.pushEndpoint, "signed up at the push service: " + new URL(reg.pushEndpoint).host);
ws.addEventListener("message", async e => {
  const m = JSON.parse(e.data); if (m.messageType !== "notification") return;
  ws.send(JSON.stringify({ messageType: "ack", updates: [{ channelID: m.channelID, version: m.version, code: 100 }] }));
  try { got.push({ at: Date.now(), p: await decrypt(b64u.dec(m.data)) }); } catch (err) { got.push({ at: Date.now(), err: String(err) }); }
});
// No keep-alive pings: the test is short, and Mozilla's service drops pushes that cross a ping.

const sub = { endpoint: reg.pushEndpoint, keys: { p256dh: b64u.enc(pub), auth: b64u.enc(auth) } };
const post = (timers, o = {}) => fetch(SERVER + "/v1/timers", { method: "POST", headers: { "Content-Type": "application/json", Origin: o.origin || ORIGIN }, body: JSON.stringify({ sub: o.sub || sub, timers }) }).then(async r => ({ s: r.status, j: await r.json().catch(() => null) }));
const wait = ms => new Promise(r => setTimeout(r, ms));
const rid = () => Math.random().toString(36).slice(2, 9);

// 1. one timer
let t0 = Date.now(), a = rid(); let r = await post([{ id: a, at: t0 + 6000 }]);
ok(r.s === 200, "timer for in 6 s accepted");
await wait(11000);
let h = got.filter(x => x.p?.t === a);
ok(h.length === 1, `it rang once (${h.length}×), ${h[0] ? ((h[0].at - t0 - 6000) / 1000).toFixed(1) + " s after the time" : "never"}, the push says only {"t":"${a}"}`);
ok(h[0] && h[0].at - t0 - 6000 < 4000 && JSON.stringify(h[0].p) === JSON.stringify({ t: a }), "on time (under 4 s late) and nothing else inside");

// 2. two timers, in order
t0 = Date.now(); const b = rid(), c = rid(); await post([{ id: c, at: t0 + 10000 }, { id: b, at: t0 + 4000 }]);
await wait(14000);
const hb = got.find(x => x.p?.t === b), hc = got.find(x => x.p?.t === c);
ok(hb && hc && hb.at < hc.at, `two timers both rang, in order (${hb ? ((hb.at - t0) / 1000).toFixed(1) : "-"} s and ${hc ? ((hc.at - t0) / 1000).toFixed(1) : "-"} s)`);

// 3. paused: the list sent again without it
t0 = Date.now(); const d = rid(); await post([{ id: d, at: t0 + 5000 }]); await wait(1500); await post([]);
await wait(8000);
ok(!got.some(x => x.p?.t === d), "a paused (cancelled) timer doesn't ring");

// 4. +1 min: the same timer moved later rings once, at the new time
t0 = Date.now(); const e2 = rid(); await post([{ id: e2, at: t0 + 4000 }]); await wait(1000); await post([{ id: e2, at: t0 + 9000 }]);
await wait(13000);
const he = got.filter(x => x.p?.t === e2);
ok(he.length === 1 && he[0].at - t0 > 8000, `a moved timer rang once, at the new time (${he.map(x => ((x.at - t0) / 1000).toFixed(1) + " s").join(", ") || "never"})`);

// 5. what the server refuses
ok((await post([{ id: rid(), at: Date.now() + 5000 }], { origin: "https://evil.example" })).s === 403, "other websites are refused (403)");
ok((await post([{ id: rid(), at: Date.now() + 5000 }], { sub: { endpoint: "https://evil.example/x", keys: sub.keys } })).s === 400, "a push address outside the known push services is refused");
ok((await post(Array.from({ length: 13 }, () => ({ id: rid(), at: Date.now() + 9e5 })))).s === 400, "more than 12 timers are refused");
ok((await post([{ id: "Bad-ID!", at: Date.now() + 5000 }])).s === 400 && (await post([{ id: rid(), at: Date.now() + 2 * 864e5 }])).s === 400, "bad ids and times more than a day ahead are refused");
await post([]);
ok(!got.some(x => x.err), "every push decrypted");

ws.close();
console.log(fails ? fails + " FAILED" : "ALL OK"); process.exit(fails ? 1 : 0);

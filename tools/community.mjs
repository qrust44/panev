// Checks the community server's counting (server/worker.js, aggregate) without a server:
//   node tools/community.mjs
import { aggregate, FAMILIES, shrink, rejected, netOf, ADD_MAX } from "../server/worker.js";
import { FOODS } from "../js/foods.js";
let fails = 0;
const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); if (!c) fails++; };
const run = (votes, min) => aggregate(votes.flatMap(([ip, chs]) => chs.length ? chs.map(c => { const [, , f, q, u] = c.match(/^([-~+])([a-z_]+):?([\d.]*):?([a-z]*)$/); return { rid: "r", ip, ch: c[0] === "+" ? "+" + f + ":" + u : c, q: c[0] === "+" ? +q : null }; }) : [{ rid: "r", ip, ch: "=", q: null }]), min).r?.c?.sort() || [];

// Every food in a family exists.
const all = FAMILIES.join(" ").split(" "), bad = all.filter(f => !FOODS[f]);
ok(new Set(all).size === all.length, "no food is in two families");
ok(!bad.length, "families only use known foods " + bad.join(","));

ok(JSON.stringify(run([["a", ["~garlic:1.25"]], ["b", ["~garlic:1.5"]], ["c", ["~garlic:2"]]])) === '["~garlic:1.5"]', "more garlic by different amounts counts as one: median 1.5");
ok(JSON.stringify(run([["a", ["~garlic:1.5"]], ["b", ["~garlic:1.5"]]])) === "[]", "two people are not enough");
ok(JSON.stringify(run([["a", ["-sugar"]], ["b", ["-sugar"]], ["c", ["~sugar:0.5"]]])) === '["-sugar"]', "out or less: most took it out, so it goes");
ok(JSON.stringify(run([["a", ["-sugar"]], ["b", ["~sugar:0.5"]], ["c", ["~sugar:0.75"]]])) === '["~sugar:0.75"]', "most only cut it: the median of the cuts");
ok(JSON.stringify(run([["a", ["+chilli:1:pc"]], ["b", ["+chilli_flakes:1:tsp"]], ["c", ["+chilli:2:pc"]]])) === '["+chilli:2:pc"]', "chilli, flakes, chilli: the food most picked, median amount");
ok(JSON.stringify(run([["a", ["-onion", "+red_onion:1:pc"]], ["b", ["-onion", "+spring_onion:3:pc"]], ["c", ["-onion", "+red_onion:1:pc"]]])) === '["+red_onion:1:pc","-onion"]', "a swap to similar foods counts as one swap");
ok(JSON.stringify(run([["a", ["~salt:1.5"]], ["b", ["~salt:1.5"]], ["c", ["~salt:1.5"]], ["d", ["~salt:0.5"]], ["e", ["~salt:0.5"]], ["f", []]])) === '["~salt:1.5"]', "more beats less when more people want it");
ok(JSON.stringify(run([["a", ["~salt:1.5"]], ["b", ["~salt:1.5"]], ["c", ["~salt:1.5"]], ["d", []], ["e", []], ["f", []], ["g", []]])) === "[]", "fewer than half of the editors: nothing changes");
ok(JSON.stringify(run([["a", ["+parmesan:20:g"]], ["b", ["+basil:5:g"]], ["c", ["+cumin:1:tsp"]]])) === "[]", "unrelated additions don't add up");

// Recipes from people: what the server keeps, and when a recipe is gone for everyone.
ok(rejected(0, 5) && rejected(2, 5) && !rejected(3, 5) && !rejected(0, 4), "gone at 5 rejections that are two thirds of the votes");
const kept = shrink({ n: "<b>x</b>", s: 999, m: "evil", i: [{ f: "egg", q: 2, u: "pc" }, { f: "DROP TABLE", q: 1 }, { name: "a".repeat(500), q: -4, u: "kg" }], st: [["s".repeat(5000), null, 99999]], from: "../x", extra: 1 });
ok(kept.s === 40 && kept.m === "main" && kept.n[0] === "<b>x</b>" && kept.i.length === 2 && kept.i[0].f === "egg", "shrink keeps shape (unknown food ids dropped, text kept as text for the app to escape)");
ok(kept.i[1].name.length === 80 && kept.i[1].q === 0 && kept.i[1].u === "g" && kept.st[0][0].length === 2000 && kept.st[0][2] === 1440 && !kept.from && !("extra" in kept), "shrink cuts sizes and drops the unknown");
ok(shrink({ n: "", i: [{ f: "egg" }], st: [["a"]] }) === null && shrink({ n: "x", i: [], st: [["a"]] }) === null && shrink(null) === null, "shrink refuses an empty recipe");

// One person per address, and an IPv6 /64 block is one address (a phone gets billions of them).
ok(netOf("2a00:1028:83a0:9ab0:5c3:fe1:aa:1") === netOf("2a00:1028:83a0:9ab0::7") && netOf("2a00:1028:83a0:9ab1::7") !== netOf("2a00:1028:83a0:9ab0::7"), "IPv6: the same /64 is one person, the next block is another");
ok(netOf("192.0.2.7") === "192.0.2.7", "IPv4 stays as it is");
ok(ADD_MAX.g === 1500 && ADD_MAX.pc === 12 && ADD_MAX.pinch === 4, "server caps on how much one addition can be");
console.log(fails ? fails + " FAILED" : "ALL OK");
process.exit(fails ? 1 : 0);

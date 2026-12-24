#!/usr/bin/env python3
"""Dish photos for the library (data/photos.js, img/r/). Not run by the app or the checks: run it by hand when recipes change.

1. tools/photos-map.txt says, for each recipe, which Wikipedia article is about that dish ("cs:" = Czech Wikipedia).
2. From the article it takes the lead photo (og:image) and, if that one isn't free, the next pictures in the article.
3. On the Commons file page it reads the file's own licence (licensetpl_short, never the page's rel=license, which is
   the licence of the page text) and the author. Only CC0, public domain, CC BY and CC BY-SA pass.
4. It downloads a thumbnail, crops it to 600x400 and 160x160 WebP and writes data/photos.js.
tools/photos-reject.txt lists recipes whose photo was looked at and doesn't fit; they keep their number.
Wikimedia asks automated clients to send a User-Agent with a contact and to go slowly: this does about 1 request a second
and waits as long as a 429 answer says. Needs Pillow. Cache in tools/.photos-cache/ (not committed).
"""
import json, os, re, ssl, time, html, hashlib, urllib.request, urllib.parse
from PIL import Image, ImageOps
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
C = os.path.join(ROOT, "tools", ".photos-cache"); os.makedirs(C + "/raw", exist_ok=True)
UA = "PanevPhotos/1.0 (https://panev.hrot.org; one-off photo lookup, ~1 req/s)"
CTX = ssl.create_default_context(cafile=os.environ.get("SSL_CERT_FILE"))
FREE = re.compile(r"^(CC0|CC BY(-SA)? \d[\d.]*( [a-z]{2})?|Public domain|PD\b.*)$", re.I)

def get(u, binary=False):
    for _ in range(200):
        try:
            b = urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": UA}), context=CTX, timeout=60).read()
            time.sleep(1); return b if binary else b.decode("utf-8", "replace")
        except urllib.error.HTTPError as e:
            if e.code == 404: return b"" if binary else ""
            if e.code in (429, 503): time.sleep(min(int(e.headers.get("retry-after") or 10), 60) + 2); continue
            raise
    raise SystemExit("Wikimedia keeps saying 429; try again later (the cache keeps what's done).")

def cache(name):
    p = os.path.join(C, name); d = json.load(open(p)) if os.path.exists(p) else {}
    return d, lambda: json.dump(d, open(p, "w"), ensure_ascii=False)

def clean(s): return re.sub(r"\s+", " ", html.unescape(re.sub("<[^>]+>", "", s))).strip()

def article(t, arts, save):
    if t not in arts:
        wiki, tt = ("cs", t[3:]) if t.startswith("cs:") else ("en", t)
        b = get(f"https://{wiki}.wikipedia.org/wiki/" + urllib.parse.quote(tt.replace(" ", "_")))
        og = re.findall(r'<meta property="og:image" content="([^"]+)"', b)
        srcs = [html.unescape(x) for x in og] + [html.unescape(s) for s, w in re.findall(r'<img[^>]+src="([^"]*/wikipedia/commons/[^"]+)"[^>]*width="(\d+)"', b) if int(w) >= 120]
        L = []
        for s in srcs:
            m = re.search(r"/wikipedia/commons/(?:thumb/)?[0-9a-f]/[0-9a-f]{2}/([^/?]+)", s)
            n = m and urllib.parse.unquote(m.group(1))
            if n and re.search(r"\.(jpe?g|png|webp)$", n, re.I) and n not in L: L.append(n)
        arts[t] = L[:8]; save()
    return arts[t]

def fileinfo(n, files, save):
    if n not in files:
        b = get("https://commons.wikimedia.org/wiki/File:" + urllib.parse.quote(n.replace(" ", "_")))
        a = re.search(r'id="fileinfotpl&#95;aut"[^>]*>[^<]*</td>\s*<td[^>]*>(.*?)</td>', b, re.S)
        w = re.search(r"([\d,]+) × ([\d,]+) pixels", b)
        files[n] = {"lic": [clean(x) for x in re.findall(r"licensetpl&#95;short[^>]*>(.*?)</span>", b, re.S)],
                    "attr": [x for x in (clean(x) for x in re.findall(r'licensetpl&#95;attr"[^>]*>(.*?)</span>', b, re.S)) if x and x != "true"],
                    "art": clean(a.group(1))[:150] if a else "", "w": int(w.group(1).replace(",", "")) if w else 0, "h": int(w.group(2).replace(",", "")) if w else 0}
        save()
    return files[n]

def licence(f):
    L = sorted((x for x in f["lic"] if FREE.match(x)), key=lambda x: 0 if re.match(r"CC0|Public|PD", x, re.I) else 1 if x.upper().startswith("CC BY ") else 2)
    if not L: return None
    x = "Public domain" if re.match(r"PD\b", L[0]) else L[0]
    m = re.match(r"CC (BY(?:-SA)?) ([\d.]+)(?: ([a-z]{2}))?", x, re.I)
    return "CC " + m.group(1).upper() + " " + m.group(2) + (" " + m.group(3).upper() if m.group(3) else "") if m else x

def author(f):
    a = re.sub(r"^(Photo|Photograph|Foto)\s*(by|:)\s*", "", (f["attr"] or [f["art"]])[0], flags=re.I)
    return re.split(r"\s*(?:\(talk\)|\btalk\b|Own work|\|| - | — |;|, uploaded| from |https?://)", a)[0].strip(" ,.")[:60]

def main():
    arts, sa = cache("arts.json"); files, sf = cache("files.json")
    rej = set(open(os.path.join(ROOT, "tools/photos-reject.txt")).read().split())
    out, used = {}, set()
    for line in open(os.path.join(ROOT, "tools/photos-map.txt"), encoding="utf-8"):
        rid, t = line.rstrip("\n").split("|", 1)
        if rid in rej or t in used: continue
        for n in article(t, arts, sa):
            f = fileinfo(n, files, sf)
            if min(f["w"], f["h"]) < 300 or not licence(f) or not author(f) and not licence(f).startswith(("CC0", "Public")): continue
            raw = f"{C}/raw/{rid}"
            if not os.path.exists(raw) or open(raw + ".name").read() != n:
                fn = n.replace(" ", "_"); h = hashlib.md5(fn.encode()).hexdigest(); q = urllib.parse.quote(fn)
                u = f"https://upload.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{q}/{960 if f['w'] > 960 else 500}px-{q}" + (".png" if fn.lower().endswith(".webp") else "") if f["w"] > 500 else f"https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/{q}"
                b = get(u, True)
                if not b: continue
                open(raw, "wb").write(b); open(raw + ".name", "w").write(n)
            im = ImageOps.exif_transpose(Image.open(raw)).convert("RGB")
            ImageOps.fit(im, (600, 400), Image.LANCZOS).save(f"{ROOT}/img/r/{rid}.webp", "WEBP", quality=68, method=6)
            ImageOps.fit(im, (160, 160), Image.LANCZOS).save(f"{ROOT}/img/r/t/{rid}.webp", "WEBP", quality=70, method=6)
            out[rid] = [author(f) or "Wikimedia Commons", licence(f), "File:" + n.replace("_", " ")]; used.add(t); print(rid, "←", n, flush=True)
            break
    p = os.path.join(ROOT, "data/photos.js"); s = open(p, encoding="utf-8").read()
    body = ",\n".join(f"  {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}" for k, v in out.items())
    open(p, "w", encoding="utf-8").write(s[:s.index("export const PHOTOS")] + "export const PHOTOS = {\n" + body + "\n};\n")
    print(len(out), "photos")

if __name__ == "__main__": main()

// Ikony a SVG značky z brand/logo.json („p“ je pánev s volským okem, za ní „anev“).
// Spuštění z kořene repa: node tools/make-icons.cjs   (potřebuje Playwright s Chromiem)
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const ROOT = path.join(__dirname, "..");
const L = JSON.parse(fs.readFileSync(path.join(ROOT, "brand/logo.json"), "utf8"));
const LITINA = "#1F1A17", MOUKA = "#F7F1E8", BILEK = "#FFF8EC", PAPRIKA = "#E4572E", ZLOUTEK = "#FFC23A";

// „p“ jako pánev s volským okem (L.pan), barvou písma; žloutek Žloutkem.
const pan = (ink) => `<path fill="${ink}" fill-rule="evenodd" d="${L.pan.handle}"/><path fill="${ink}" fill-rule="evenodd" d="${L.pan.ring}"/><path fill="${ink}" d="${L.pan.white}"/>` +
  `<circle cx="${L.pan.yolk.cx}" cy="${L.pan.yolk.cy}" r="${L.pan.yolk.r}" fill="${ZLOUTEK}"/>`;
// Slovo „panev“: pánev a za ní „anev“.
const word = (ink) => {
  const [x, y, w, h] = L.wordViewBox;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" role="img" aria-label="panev">` +
    pan(ink) + `<path fill="${ink}" d="${L.glyphs.slice(1).map(g => g.d).join(" ")}"/></svg>`;
};
// Ikona: na litině krémová pánev-„p“ s volským okem.
// fill = kolik šířky čtverce zabere značka (u maskovatelné menší, aby se vešla do bezpečného kruhu).
function icon(fill = 0.7, rounded = true) {
  const [x0, y0, x1, y1] = L.pan.box;
  const s = (512 * fill) / Math.max(x1 - x0, y1 - y0);
  // Centred on what the eye weighs: a little towards the pan, away from the thin handle.
  const tx = 256 - s * ((x0 + x1) / 2 + 70), ty = 256 - s * ((y0 + y1) / 2 - 30);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">` +
    `<rect width="512" height="512"${rounded ? ' rx="112"' : ""} fill="${LITINA}"/>` +
    `<g transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${s.toFixed(5)})">${pan(MOUKA)}</g></svg>`;
}
const w = (f, s) => fs.writeFileSync(path.join(ROOT, f), s + "\n");
w("brand/ikona.svg", icon());
w("icons/favicon.svg", icon(0.8));
w("brand/logo-na-svetlem.svg", word(LITINA));
w("brand/logo-na-tmavem.svg", word(MOUKA));
w("brand/logo-na-paprice.svg", word(BILEK));

(async () => {
  const b = await chromium.launch(), pg = await b.newPage();
  const shot = async (svg, size, file, radius = true) => {
    await pg.setViewportSize({ width: size, height: size });
    const s = radius ? svg : svg.replace(/ rx="112"/, "");
    await pg.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${s}`);
    await pg.screenshot({ path: path.join(ROOT, file), omitBackground: true });
  };
  await shot(icon(0.8), 32, "icons/favicon-32.png");
  await shot(icon(0.78), 64, "icons/favicon-64.png");
  await shot(icon(), 180, "icons/favicon-180.png");
  await shot(icon(), 180, "icons/apple-touch-icon.png", false);
  await shot(icon(), 192, "icons/icon-192.png");
  await shot(icon(), 512, "icons/icon-512.png");
  await shot(icon(0.56, false), 512, "icons/maskable-512.png", false);
  await b.close();
  console.log("hotovo: brand/*.svg, icons/*");
})();

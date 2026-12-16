// Ikony a SVG značky z brand/logo.json („panev.“, tečka je žloutek).
// Spuštění z kořene repa: node tools/make-icons.cjs   (potřebuje Playwright s Chromiem)
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const ROOT = path.join(__dirname, "..");
const L = JSON.parse(fs.readFileSync(path.join(ROOT, "brand/logo.json"), "utf8"));
const LITINA = "#1F1A17", MOUKA = "#F7F1E8", BILEK = "#FFF8EC", PAPRIKA = "#E4572E", ZLOUTEK = "#FFC23A";
const { cx, cy, r, ring } = L.dot;

// Slovo „panev.“: písmena, kolem žloutku kroužek v barvě písma.
const word = (ink) => {
  const [x, y, w, h] = L.viewBox;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" role="img" aria-label="panev">` +
    `<path fill="${ink}" d="${L.glyphs.map(g => g.d).join(" ")}"/>` +
    `<circle cx="${cx}" cy="${cy}" r="${r + ring}" fill="${ink}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${ZLOUTEK}"/></svg>`;
};
// Ikona: na litině krémové kurzivní „p.“, žloutek v krémovém kroužku.
// fill = kolik šířky čtverce zabere značka (u maskovatelné menší, aby se vešla do bezpečného kruhu).
function icon(fill = 0.66, rounded = true) {
  const p = L.glyphs[0];
  const dx = L.pInkRight + 84 + r + ring;          // střed tečky za „p“ (stejná mezera jako za „v“)
  const x0 = -194, x1 = dx + r + ring, y0 = -1075, y1 = 474;
  const s = (512 * fill) / (x1 - x0);
  const tx = 256 - s * (x0 + x1) / 2, ty = 256 - s * (y0 + y1) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">` +
    `<rect width="512" height="512"${rounded ? ' rx="112"' : ""} fill="${LITINA}"/>` +
    `<g transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${s.toFixed(5)})">` +
    `<path fill="${MOUKA}" d="${p.d}"/><circle cx="${dx}" cy="${cy}" r="${r + ring}" fill="${MOUKA}"/>` +
    `<circle cx="${dx}" cy="${cy}" r="${r}" fill="${ZLOUTEK}"/></g></svg>`;
}
const w = (f, s) => fs.writeFileSync(path.join(ROOT, f), s + "\n");
w("brand/ikona.svg", icon());
w("icons/favicon.svg", icon(0.74));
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
  await shot(icon(0.74), 32, "icons/favicon-32.png");
  await shot(icon(0.72), 64, "icons/favicon-64.png");
  await shot(icon(), 180, "icons/favicon-180.png");
  await shot(icon(), 180, "icons/apple-touch-icon.png", false);
  await shot(icon(), 192, "icons/icon-192.png");
  await shot(icon(), 512, "icons/icon-512.png");
  await shot(icon(0.5, false), 512, "icons/maskable-512.png", false);
  await b.close();
  console.log("hotovo: brand/*.svg, icons/*");
})();

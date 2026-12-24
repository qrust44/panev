// A photo for your own recipe: picked or taken on the phone, made small here (never uploaded) and kept with the recipe.
import { S, okImg, photoOf } from "./core.js";

// Draws the picture at most `max` pixels on its longer side and returns a JPEG data URL.
export async function shrink(file, max, q) {
  let src;
  try { src = await createImageBitmap(file, { imageOrientation: "from-image" }); }
  catch (_) { src = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = URL.createObjectURL(file); }); }
  const w0 = src.width || src.naturalWidth, h0 = src.height || src.naturalHeight, k = Math.min(1, max / Math.max(w0, h0));
  const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w0 * k)); c.height = Math.max(1, Math.round(h0 * k));
  const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(src, 0, 0, c.width, c.height);
  try { src.close?.(); } catch (_) {}
  return c.toDataURL("image/jpeg", q);
}
// Square thumbnail for lists, cut from the middle.
async function thumb(big, size = 160) {
  const im = await new Promise((res, rej) => { const x = new Image(); x.onload = () => res(x); x.onerror = rej; x.src = big; });
  const s = Math.min(im.width, im.height), c = document.createElement("canvas"); c.width = c.height = size;
  c.getContext("2d").drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, size, size);
  return c.toDataURL("image/jpeg", 0.78);
}
export async function makePhoto(file) {
  if (!file || !/^image\//.test(file.type || "image/")) throw new Error("type");
  const big = await shrink(file, 1080, 0.8), th = await thumb(big);
  if (!okImg(big) || !okImg(th)) throw new Error("img");
  return { big, thumb: th };
}
// Asks for a picture: on a phone this offers the camera or the gallery.
export const pickImage = () => new Promise(res => {
  const inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*";
  inp.onchange = () => res(inp.files?.[0] || null);
  inp.click();
});
export const savePhoto = (id, p) => { if (p && okImg(p.big) && okImg(p.thumb)) S.set("ph:" + id, { big: p.big, thumb: p.thumb }); };
export const dropPhoto = id => S.del("ph:" + id);
export { photoOf };

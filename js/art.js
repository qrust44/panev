// Pictures of the app, drawn by hand as small SVGs in the four brand colours: pictograms for cuisines, diets and
// foods to leave out, and the frying pan with an egg from the intro, which turns up all over the app.
const P = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;

export const MORE_IC = {
  egg: P('<path d="M12 3.5c3.4 0 6.3 5.2 6.3 9.6a6.3 6.8 0 0 1-12.6 0C5.7 8.7 8.6 3.5 12 3.5z"/><path d="M8.8 13.5a3.2 3.3 0 0 0 2.7 3.2"/>'),
  fried: P('<path d="M12.3 4c3 0 3.7 2 5.7 3.3s2.8 3.6 2.2 5.8-2.5 2.6-3.9 4.2-3.5 2.9-5.8 2.2-2.8-2.5-4.6-4.2-2.3-4-1-6 2.2-2 3.3-3.5S10.3 4 12.3 4z"/><circle cx="12" cy="11.5" r="3"/>'),
  hat: P('<path d="M7 14.5a4.2 4.2 0 1 1 .8-8 4.7 4.7 0 0 1 8.4 0 4.2 4.2 0 1 1 .8 8V20H7z"/><path d="M7 17h10M10.5 14v-2.5M13.5 14v-2.5"/>'),
  wheat: P('<path d="M12 21V8M12 12c-2 0-3.5-1.5-3.5-3.5 2 0 3.5 1.5 3.5 3.5zm0 0c2 0 3.5-1.5 3.5-3.5-2 0-3.5 1.5-3.5 3.5zm0 4.5c-2 0-3.5-1.5-3.5-3.5 2 0 3.5 1.5 3.5 3.5zm0 0c2 0 3.5-1.5 3.5-3.5-2 0-3.5 1.5-3.5 3.5zM12 8c-1.2-1.2-1.2-3.2 0-4.8 1.2 1.6 1.2 3.6 0 4.8"/>'),
  peanut: P('<path d="M15.5 3.5a4.7 4.7 0 0 1 4 7.2c-1 1.6-3 1.5-4 3s-.3 3.2-1.6 4.9a5.2 5.2 0 1 1-6.7-7.7c1.6-.8 3.3.1 4.3-1.2s0-3 1-4.5a4 4 0 0 1 3-1.7z"/><path d="M9 13.5h.01M8.5 17h.01M11.5 15.8h.01M16 7h.01M15 10h.01"/>'),
  pod: P('<path d="M4 15.5C8 19.5 18 17 20.5 5.5 17 7 14 6.5 10.5 8S4 12 4 15.5z"/><circle cx="9" cy="13.5" r="1.5"/><circle cx="12.7" cy="11.7" r="1.5"/><circle cx="16" cy="9.3" r="1.3"/>'),
  seeds: P('<path d="M7 4.5c1.6 1 2.2 3.2 1 5-1.8-.6-2.6-3.2-1-5zM16.5 5c1.3 1.4 1.2 3.7-.4 5-1.6-1.2-1.5-3.7.4-5zM11.5 9.5c1.5 1.2 1.8 3.5.4 5-1.7-.9-2.1-3.4-.4-5zM6 13.5c1.6 1 2.2 3.2 1 5-1.8-.6-2.6-3.2-1-5zM17 13.5c1.5 1.2 1.8 3.5.4 5-1.7-.9-2.1-3.4-.4-5z"/>'),
  shrimp: P('<path d="M4 6.5h8.5a7 7 0 0 1 0 14c-2 0-3.5-1-3.5-2.5s1.5-2 3-2a2.5 2.5 0 0 0 0-5H8C5.5 11 4 9 4 6.5z"/><path d="M12.5 6.5V11M17.5 9l-3 3M19.3 14.5l-4.8-.8M16.5 19.2 14 15.5M4 6.5 2.5 3.5M8 8.7h.01"/>'),
  pig: P('<path d="M5.5 6.5 5 3.8l3.5 1.4a9 9 0 0 1 7 0L19 3.8l-.5 2.7a8 8 0 1 1-13 0z"/><ellipse cx="12" cy="14" rx="3.6" ry="2.6"/><path d="M10.8 14h.01M13.2 14h.01M8.5 10h.01M15.5 10h.01"/>'),
  cow: P('<path d="M7 8c-3 .5-4.5-1-4.5-4C4 5.5 5.5 5.5 8 5.5h8c2.5 0 4 0 5.5-1.5 0 3-1.5 4.5-4.5 4l-.5 6.5H7.5z"/><rect x="6.5" y="14.5" width="11" height="6" rx="3"/><path d="M10 17.5h.01M14 17.5h.01M9.8 10.5h.01M14.2 10.5h.01"/>'),
  sheep: P('<path d="M7.5 9.5a2.7 2.7 0 0 1 .5-4.3 3 3 0 0 1 4-1.2 3 3 0 0 1 4 1.2 2.7 2.7 0 0 1 .5 4.3"/><path d="M7.5 8.5h9V14a4.5 6 0 0 1-9 0zM7.5 10c-2-.6-3.8 0-4.5 1.8 1.7 1 3.3.8 4.5-.3M16.5 10c2-.6 3.8 0 4.5 1.8-1.7 1-3.3.8-4.5-.3M10.3 12h.01M13.7 12h.01M11 16.5l1 .8 1-.8"/>'),
  mushroom: P('<path d="M3.5 12.5C3.5 7.5 7 4 12 4s8.5 3.5 8.5 8.5z"/><path d="M9 12.5c.5 3-.5 5-.5 6.2 0 1.2 1 1.8 3.5 1.8s3.5-.6 3.5-1.8c0-1.2-1-3.2-.5-6.2"/><path d="M8.5 9h.01M12.5 7h.01M15.5 9.5h.01"/>'),
  sprig: P('<path d="M12 21v-9M12 16.5c-3 .3-5.5-1-6-3.5 1.5-.7 2.5-.5 3 0-.7-1.7-.2-3 1-4 .2-2.5 1-4.5 2-5.5 1 1 1.8 3 2 5.5 1.2 1 1.7 2.3 1 4 .5-.5 1.5-.7 3 0-.5 2.5-3 3.8-6 3.5"/>'),
  chili: P('<path d="M16 7.5c2 1.5 2 5-.5 8.2S8.5 21 4 20.5c3.5-1.5 5-3.5 6-6.5s1.5-5.5 3-6.5 2-.8 3 0z"/><path d="M14.5 7c.2-1.8 1.3-3.3 3.5-3.5"/>'),
  wine: P('<path d="M7.5 3.5h9c.8 5-.8 9-4.5 9s-5.3-4-4.5-9zM12 12.5V20M8.5 20.5h7M7.3 8h9.4"/>'),
  beer: P('<path d="M5.5 8.5h10V20h-10zM15.5 11h2a2 2 0 0 1 2 2v2.5a2 2 0 0 1-2 2h-2M8.8 12v5M12.2 12v5"/><path d="M5.5 8.5a2.4 2.4 0 0 1 1-4.5 3 3 0 0 1 5-.5 2.7 2.7 0 0 1 4 5"/>'),
  pizza: P('<path d="M3.5 7c5.5-3 11.5-3 17 0L12 21z"/><path d="M5 9.8c4.7-2.3 9.3-2.3 14 0"/><circle cx="10.2" cy="12" r="1.2"/><circle cx="13.8" cy="13.5" r="1.2"/><path d="M12 17h.01"/>'),
  croissant: P('<path d="M3 16.5C2.5 9.5 6.5 5 12 5s9.5 4.5 9 11.5c-1.5.8-3.5.5-4.5-1-.5-2.2-2-3.5-4.5-3.5s-4 1.3-4.5 3.5c-1 1.5-3 1.8-4.5 1z"/><path d="M9.5 5.5l.7 6.7M14.5 5.5l-.7 6.7M4.5 10l3.8 4M19.5 10l-3.8 4"/>'),
  paella: P('<ellipse cx="12" cy="12.5" rx="7.5" ry="6.5"/><path d="M4.5 11H2v3h2.5M19.5 11H22v3h-2.5M9 11c1.5-1.5 3-1 3.5.5M14.5 10h.01M15.5 13.5h.01M10 15.3h.01M12.8 15h.01M8 13h.01"/>'),
  olive: P('<path d="M3.5 5.5c4.5-1.5 9-.5 12.5 2.2M11.5 5.3c1.3-2.8 5-3.6 8-2.6-.9 3-4.8 4.7-8 2.6zM8.5 5.2v3.7M16 7.7l.4 2.8"/><ellipse cx="8.5" cy="13.7" rx="3.7" ry="4.8"/><ellipse cx="16.8" cy="15.2" rx="3.5" ry="4.7"/>'),
  skewer: P('<path d="M4 20 20 4"/><rect x="5.7" y="12.7" width="5" height="4" rx="1" transform="rotate(-45 8.2 14.7)"/><circle cx="12.2" cy="11.8" r="2.2"/><rect x="13" y="6.7" width="5" height="4" rx="1" transform="rotate(-45 15.5 8.7)"/>'),
  curry: P('<path d="M3 11.5h18c0 4.5-3 7.5-7 7.5h-4c-4 0-7-3-7-7.5zM8 19l-.5 1.8h9L16 19"/><path d="M6.5 11.5c1-2.5 3-3 4.5-1.5 1-2 4-2.2 5 0 1-.6 1.7.3 1.7 1.5M9 6.5c0-1.5 1-1.7 1-3.2M14 6.5c0-1.5 1-1.7 1-3.2"/>'),
  noodles: P('<path d="M3.5 12h17a8.5 8 0 0 1-17 0zM8.5 20.5h7M6 12c0-3 2.5-3 2.5 0M8.5 12c0-3 2.5-3 2.5 0M11 12c0-3 2.5-3 2.5 0M12.5 9 21 3.5M14.5 10 21.5 6"/>'),
  onigiri: P('<path d="M12 4c1.5 0 2.5 1 3.5 2.7l4.7 9.3c1 2-.2 4-2.7 4h-11c-2.5 0-3.7-2-2.7-4l4.7-9.3C9.5 5 10.5 4 12 4z"/><path d="M8.8 20v-5.5h6.4V20M10.5 9.5h.01M13.5 8.5h.01"/>'),
  bibim: P('<circle cx="12" cy="12" r="9.3"/><circle cx="12" cy="12" r="6.5"/><rect x="8.6" y="9" width="3" height="3" rx=".5"/><circle cx="14.4" cy="10.7" r="1.5"/><circle cx="12.3" cy="14.8" r="1.5"/>'),
  pho: P('<path d="M3.5 11.5h17a8.5 8 0 0 1-17 0zM8.5 20h7"/><path d="M6 11.5c1.5-3 4-3 6 0 2-3 4.5-3 6 0M12 7.5c0-2 1-3.5 3.5-4 .3 2-.8 3.7-3.5 4zM9 5.5c.2-1 0-1.7-.5-2.5"/>'),
  taco: P('<path d="M3 18.5C3 11.5 7 7 12 7s9 4.5 9 11.5z"/><path d="M5.2 11.2C4.5 9.5 6 8 7.5 8.5 7.8 6.5 10 6 11 7c1-1.8 3.5-1.5 4 .4 1.7-.6 3.3.8 2.9 2.6 1.3.2 1.7 1.5 1.3 2.6M8 14h.01M12 12h.01M15.5 15h.01M11 16h.01"/>'),
  burger: P('<path d="M4 10.5C4 7 7.5 4.5 12 4.5s8 2.5 8 6zM4 16.5h16c0 2-1.2 3-3 3H7c-1.8 0-3-1-3-3z"/><path d="M3.5 13.5c1.4 0 1.4 1 2.8 1s1.5-1 2.9-1 1.4 1 2.8 1 1.5-1 2.9-1 1.4 1 2.8 1 1.4-1 2.8-1M9 7.5h.01M12.5 7h.01M15.5 8h.01"/>'),
  teapot: P('<path d="M7 9.5h9.5c1.2 1.5 2 3.2 2 5 0 3-2.3 5-6.7 5S5 17.5 5 14.5c0-1.8.8-3.5 2-5z"/><path d="M8.5 9.5c.3-1.8 1.6-2.7 3.3-2.7s3 .9 3.3 2.7M11.8 6.8V5M18.3 13c1.7-.5 1.7-3.5 3.7-4M5.5 12c-3-.8-3.7 3.2-.4 4.5"/>'),
  pepper: P('<path d="M12 8c-2.2-1.5-7-1-7 4 0 4.5 2.5 8.5 4.5 8.5 1.2 0 1.3-.8 2.5-.8s1.3.8 2.5.8c2 0 4.5-4 4.5-8.5 0-5-4.8-5.5-7-4zM12 8c.2-2-.3-3.3-1.5-4.5M12 8c-.5 3-.5 7 0 11.5"/>'),
  medal: P('<circle cx="12" cy="14.5" r="5.5"/><path d="M8.5 10 6 3.5h4l2 4 2-4h4L15.5 10M12 12l.9 1.7 1.9.3-1.4 1.3.4 1.9L12 16.3l-1.8.9.4-1.9-1.4-1.3 1.9-.3z"/>')
};
export const CUISINE_IC = { cz: "beer", it: "pizza", fr: "croissant", es: "paella", gr: "olive", me: "skewer", in: "curry", th: "chili", cn: "noodles", jp: "onigiri", kr: "bibim", vn: "pho", mx: "taco", us: "burger", uk: "teapot", hu: "pepper", int: "globe" };
export const AVOID_IC = { gluten: "wheat", milk: "milk", egg: "egg", nuts: "nut", peanuts: "peanut", soy: "pod", sesame: "seeds", fish: "fish", shellfish: "shrimp", pork: "pig", beef: "cow", lamb: "sheep", poultry: "leg", mushrooms: "mushroom", coriander: "sprig", spicy: "chili", alcohol: "wine" };
export const GOAL_IC = { quick: "clock", protein: "dumbbell", light: "feather", veggie: "carrot", budget: "coin", mealprep: "box", kids: "smile" };
export const SKILL_IC = { 1: "egg", 2: "fried", 3: "hat" };

// The pan seen from above with a fried egg in it; the yolk carries a pictogram, so one drawing says "favourites",
// "shopping list" or "how do you eat". Colours come from CSS (.pan-b body, .pan-r rim, .pan-w white, .pan-y yolk).
const EGG_D = "M818 -498Q830 -438 811 -382Q792 -326 762 -270Q732 -215 669 -209Q607 -202 545 -197Q484 -191 436 -230Q388 -269 368 -325Q348 -381 336 -441Q323 -501 363 -547Q402 -594 444 -637Q486 -679 547 -676Q607 -673 660 -654Q713 -634 760 -596Q806 -558 818 -498Z";
export const PAN = (icon = "", cls = "") => `<svg class="panart ${cls}" viewBox="0 0 236 172" aria-hidden="true">
  <g class="pan-steam" fill="none" stroke-width="4" stroke-linecap="round"><path d="M56 26c-7-8 7-12 0-21"/><path d="M82 20c-7-8 7-12 0-21"/><path d="M108 26c-7-8 7-12 0-21"/></g>
  <g class="pan-all"><path class="pan-b" d="M146 108l70 27a11 11 0 0 1-8 21l-70-28z"/><circle class="pan-h" cx="208" cy="143" r="3.6"/>
  <circle class="pan-b" cx="82" cy="96" r="72"/><circle class="pan-r" cx="82" cy="96" r="60" fill="none" stroke-width="3"/>
  <g class="pan-egg"><path class="pan-w" transform="translate(-37 184) scale(.205)" d="${EGG_D}"/><circle class="pan-y" cx="82" cy="95" r="27"/>${icon ? `<g class="pan-i" transform="translate(63 76)">${icon.replace("<svg ", '<svg width="38" height="38" ')}</g>` : '<path d="M66 88a19 19 0 0 1 12-11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75"/>'}</g></g></svg>`;

/* ---------- other things from the kitchen ----------
   Drawn like the pan (flat shapes, the same four colours, a little steam or movement), each with one spot for a pictogram.
   Classes: a = the main body (takes --pan: cast iron, or paprika on a dark ground), ar = its lines, w white, y yolk, c cream,
   l dark lines, st steam, mv the part that moves. */
const spot = (ic, x, y, s = 34) => ic ? `<g class="ai" transform="translate(${x - s / 2} ${y - s / 2})">${ic.replace("<svg ", `<svg width="${s}" height="${s}" `)}</g>` : "";
const steam = (x, y) => `<g class="pan-steam" fill="none" stroke-width="4" stroke-linecap="round" transform="translate(${x} ${y})"><path d="M0 26c-7-8 7-12 0-21"/><path d="M24 20c-7-8 7-12 0-21"/><path d="M48 26c-7-8 7-12 0-21"/></g>`;
const TOOLS = {
  // My recipes: the family cookbook with a ribbon.
  book: ic => `<g transform="rotate(-6 86 90)"><path class="c" d="M36 34h94a8 8 0 0 1 8 8v110a8 8 0 0 1-8 8H42a16 16 0 0 1-16-16V44a10 10 0 0 1 10-10z"/><path class="ln" d="M44 143h86M44 151h86"/>
    <path class="a" d="M38 14h92a8 8 0 0 1 8 8v112H42a16 16 0 0 0-16 11V26a12 12 0 0 1 12-12z"/><path class="ar" d="M46 24v100"/>
    <circle class="w" cx="92" cy="74" r="31"/><circle class="y" cx="92" cy="74" r="23"/>${spot(ic, 92, 74, 31)}<path class="y" d="M106 134h16v34l-8-7-8 7z"/></g>`,
  // The week's plan: the table is laid.
  plate: ic => `<circle class="w" cx="86" cy="88" r="54"/><circle class="ln" cx="86" cy="88" r="41" fill="none"/><circle class="y mv pop" cx="86" cy="88" r="29"/>${spot(ic, 86, 88, 38)}
    <g class="mv fork"><path class="a" d="M4 32a2.5 2.5 0 0 1 5 0v22h3.5V32a2.5 2.5 0 0 1 5 0v22H21V32a2.5 2.5 0 0 1 5 0v28c0 8-3 12-7 14v66a4 4 0 0 1-8 0V74c-4-2-7-6-7-14z"/></g>
    <g class="mv knife"><path class="a" d="M150 30c0-2 2-3 4-1 9 8 13 24 13 41 0 10-3 15-8 18v52a4.5 4.5 0 0 1-9 0z"/></g>`,
  // Shopping: a paper bag from the shop, everything standing straight and inside it.
  bag: ic => `<g class="mv up"><path class="y" d="M36 34a15 15 0 0 1 30 0v70H36z"/><path class="ln" d="M44 42l14-7M44 57l14-7M44 72l14-7"/></g>
    <g class="mv up two"><path class="w" d="M79 32h14v12c7 4 11 10 11 18v42H68V62c0-8 4-14 11-18z"/><rect class="a" x="76" y="18" width="20" height="15" rx="4"/></g>
    <g class="mv up"><path class="a" d="M106 66c0-13 6-22 15-22s15 9 15 22v38h-30z"/><path class="ar" d="M121 44c0-8 3-13 9-16"/></g>
    <path class="c" d="M26 80l10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 5 76a10 10 0 0 1-10 10H31a10 10 0 0 1-10-10z"/><circle class="y" cx="86" cy="126" r="26"/>${spot(ic, 86, 126, 34)}`,
  // Settings: season it to taste, the salt cellar and the pepper mill.
  salt: ic => `<g class="mv shake"><path class="a" d="M26 40c0-14 12-24 28-24s28 10 28 24v8H26z"/><path class="w" d="M26 48h56l6 90c1 12-7 20-18 20H38c-11 0-19-8-18-20z"/><circle class="y" cx="54" cy="102" r="26"/>${spot(ic, 54, 102, 34)}<g class="dots"><circle cx="44" cy="31" r="3"/><circle cx="54" cy="27" r="3"/><circle cx="64" cy="31" r="3"/></g></g>
    <circle class="y" cx="128" cy="34" r="12"/><path class="a" d="M108 62c0-12 8-20 20-20s20 8 20 20c0 9-5 13-7 18h-26c-2-5-7-9-7-18zM115 84h26c0 22 13 30 13 58v8a8 8 0 0 1-8 8h-36a8 8 0 0 1-8-8v-8c0-28 13-36 13-58z"/><path class="ar" d="M111 120h34M106 136h44"/>`,
  // A pot with the lid dancing.
  pot: ic => `${steam(62, -4)}<g class="mv lid"><path class="a" d="M24 64c3-20 28-30 62-30s59 10 62 30a3 3 0 0 1-3 3H27a3 3 0 0 1-3-3z"/><circle class="y" cx="86" cy="28" r="9"/><path class="ar" d="M44 54c7-7 17-10 28-11"/></g>
    <rect class="a" x="6" y="84" width="160" height="18" rx="7"/><path class="a" d="M24 71h124v65a22 22 0 0 1-22 22H46a22 22 0 0 1-22-22z"/><path class="ar" d="M32 82h108"/><circle class="w" cx="86" cy="120" r="29"/><circle class="y" cx="86" cy="120" r="22"/>${spot(ic, 86, 120, 30)}`,
  // A chopping board, and a knife next to it.
  board: ic => `<path class="c" d="M12 48a12 12 0 0 1 12-12h20l5-14a10 10 0 0 1 9-6h12a10 10 0 0 1 9 6l5 14h20a12 12 0 0 1 12 12v98a12 12 0 0 1-12 12H24a12 12 0 0 1-12-12z"/><circle class="hole" cx="64" cy="29" r="6"/><path class="ln" d="M26 146h76"/>
    <circle class="y" cx="64" cy="92" r="31"/>${spot(ic, 64, 92, 40)}<g class="mv chop"><path class="w" d="M129 20c0-2 2-3 4-2 17 10 25 32 25 60v18h-29z"/><path class="a" d="M129 96h29v10a6 6 0 0 1-6 6v38a8.5 8.5 0 0 1-17 0v-38a6 6 0 0 1-6-6z"/></g>`,
  // A bowl with a whisk.
  bowl: ic => `<g class="mv whisk"><path class="wire" d="M100 48C74 56 66 78 76 100M100 48c-10 12-13 32-9 52M100 48c4 14 4 34 0 52M100 48c18 8 22 32 10 52"/><path class="stick" d="M102 46l16-38"/></g>
    <path class="y" d="M22 88c10-12 28 2 44-3s28-8 44 0 26-4 40 3l-4 14H26z"/><path class="a" d="M12 88h148c0 40-22 62-46 70H58c-24-8-46-30-46-70z"/><path class="ar" d="M26 100h120"/><circle class="w" cx="86" cy="128" r="23"/><circle class="y" cx="86" cy="128" r="17"/>${spot(ic, 86, 128, 24)}`,
  // An oven with something in it.
  oven: ic => `${steam(62, 0)}<rect class="a" x="16" y="34" width="140" height="124" rx="16"/><path class="ar" d="M26 64h120"/><circle class="w" cx="38" cy="49" r="6"/><circle class="w" cx="58" cy="49" r="6"/><circle class="y" cx="134" cy="49" r="7"/>
    <rect class="y mv glow" x="32" y="76" width="108" height="68" rx="10"/><path class="ln dk" d="M42 128h88"/>${spot(ic, 86, 104, 42)}`,
  // A kitchen timer: something needs its time.
  timer: ic => `<g class="mv ring"><rect class="y" x="76" y="4" width="20" height="18" rx="6"/><circle class="a" cx="86" cy="92" r="70"/><circle class="w" cx="86" cy="92" r="54"/><path class="ln" d="M86 46v10M86 128v10M40 92h10M122 92h10M53 59l7 7M112 118l7 7M119 59l-7 7M60 118l-7 7"/><circle class="y" cx="86" cy="92" r="30"/>${spot(ic, 86, 92, 38)}</g>`,
  // Kitchen scales.
  scale: ic => `<g class="mv press"><circle class="y" cx="72" cy="22" r="15"/><circle class="y" cx="99" cy="25" r="12"/><path class="w" d="M20 30h132c0 17-18 28-42 28H62c-24 0-42-11-42-28z"/><rect class="a" x="76" y="56" width="20" height="18"/></g>
    <path class="a" d="M46 70h80a12 12 0 0 1 12 10l12 66a12 12 0 0 1-12 14H34a12 12 0 0 1-12-14l12-66a12 12 0 0 1 12-10z"/><circle class="w" cx="86" cy="115" r="34"/><circle class="y" cx="86" cy="115" r="25"/>${spot(ic, 86, 115, 32)}`,
  // Lifted the lid and nothing there.
  cloche: ic => `<g class="mv lift"><circle class="y" cx="86" cy="20" r="9"/><path class="a" d="M22 88c0-38 28-62 64-62s64 24 64 62a3 3 0 0 1-3 3H25a3 3 0 0 1-3-3z"/><path class="ar" d="M40 76c4-18 15-29 30-34"/></g>
    <circle class="y" cx="86" cy="116" r="24"/>${spot(ic, 86, 116, 32)}<path class="w rim" d="M8 138h156c-4 12-14 18-26 18H34c-12 0-22-6-26-18z"/>`
};
export const ART = (kind, icon = "", cls = "") => TOOLS[kind] ? `<svg class="panart art art-${kind} ${cls}" viewBox="0 0 172 172" aria-hidden="true"><g class="art-all">${TOOLS[kind](icon)}</g></svg>` : PAN(icon, cls);

// What a step is done with, from its own words: the first thing it tells you to do. Null when it isn't clear (then no picture).
const CS = {
  pan: "osmahni osmahneme opec opekej orestuj restuj smaz osmaz usmaz rozpal rozehrej zpen zesklovat zkaramelizuj karamelizuj opraz prazi oprazi zprudka",
  pot: "var uvar povar provar svar privar rozvar dus podus udus prived blansiruj spar vyvar",
  oven: "pec upec zapec dopec predehrej troubu trouby gratinuj griluj ugriluj",
  board: "nakrajej pokrajej nasekej posekej oloupej okrajej rozkrajej prekroj rozpul nastrouhej naloupej nakroj ocisti vykrajej odpeckuj nahrub",
  bowl: "smichej zamichej promichej vymichej vyslehej uslehej rozslehej proslehej uhnet zpracuj hnet rozmixuj umixuj mixuj marinuj naloz prosej rozmichej vsleh vmichej rozmackej vypracuj utri prehod",
  timer: "odpocinout odpocnout vychladnout vychladit vychlad odlezet lednice lednici lednicky kynout vykynout zchladnout ztuhnout namoc nabobtnat",
  plate: "podavej servíruj naserviruj servíruj rozdel ozdob posyp prelij nalij napln poklad oblož"
};
const EN = {
  pan: "fry sear saute brown toast stir-fry caramelise soften sweat sizzle heat melt",
  pot: "boil simmer cook poach steam braise stew blanch reduce",
  oven: "bake roast preheat grill broil",
  board: "chop slice dice cut peel grate mince halve trim shred quarter core crush",
  bowl: "mix whisk stir beat combine knead blend toss marinate whip mash fold rub sift cream coat",
  timer: "rest chill cool leave soak refrigerate freeze",
  plate: "serve garnish scatter sprinkle divide spoon drizzle arrange assemble pour"
};
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const verbs = o => { const m = new Map(); for (const k in o) for (const w of plain(o[k]).split(" ")) m.set(w, k); return m; };
const VERB = { cs: verbs(CS), en: verbs(EN) };
// Dishes without a photo: soup in a pot, baking in the oven and so on.
export const COURSE_ART = { soup: "pot", main: "pan", breakfast: "pan", salad: "bowl", side: "pot", snack: "board", dessert: "bowl", baking: "oven", drink: "plate" };
export function stepTool(text, lang) {
  const V = VERB[lang] || VERB.en;
  if (lang === "cs") { for (const w of plain(text).split(/[^a-z]+/)) if (V.has(w)) return V.get(w); return null; }
  // English names and orders look the same ("the rest", "toast"), so only a word that starts a sentence or a part of it counts.
  for (const part of plain(text).split(/[.,;:!?()]+|\b(?:and|then|to)\b/)) { const w = part.trim().split(/\s+/)[0]; if (V.has(w)) return w === "heat" && /\boven\b/.test(part) ? "oven" : V.get(w); }
  return null;
}

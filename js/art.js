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
  olive: P('<path d="M4 5c5-.5 10 1.5 13 6M9 6c-.5 2-2 3-4 3M13 7.5c1-1.8 3-2.5 5-2"/><ellipse cx="10.5" cy="14.5" rx="3.3" ry="4.2" transform="rotate(20 10.5 14.5)"/><ellipse cx="17.5" cy="15.5" rx="2.8" ry="3.7"/><path d="M10 11l-.5-3.5M17 11.8V11"/>'),
  skewer: P('<path d="M4 20 20 4"/><rect x="5.7" y="12.7" width="5" height="4" rx="1" transform="rotate(-45 8.2 14.7)"/><circle cx="12.2" cy="11.8" r="2.2"/><rect x="13" y="6.7" width="5" height="4" rx="1" transform="rotate(-45 15.5 8.7)"/>'),
  curry: P('<path d="M3 11.5h18c0 4.5-3 7.5-7 7.5h-4c-4 0-7-3-7-7.5zM8 19l-.5 1.8h9L16 19"/><path d="M6.5 11.5c1-2.5 3-3 4.5-1.5 1-2 4-2.2 5 0 1-.6 1.7.3 1.7 1.5M9 6.5c0-1.5 1-1.7 1-3.2M14 6.5c0-1.5 1-1.7 1-3.2"/>'),
  noodles: P('<path d="M3.5 12h17a8.5 8 0 0 1-17 0zM8.5 20.5h7M6 12c0-3 2.5-3 2.5 0M8.5 12c0-3 2.5-3 2.5 0M11 12c0-3 2.5-3 2.5 0M12.5 9 21 3.5M14.5 10 21.5 6"/>'),
  onigiri: P('<path d="M12 4c1.5 0 2.5 1 3.5 2.7l4.7 9.3c1 2-.2 4-2.7 4h-11c-2.5 0-3.7-2-2.7-4l4.7-9.3C9.5 5 10.5 4 12 4z"/><path d="M8.8 20v-5.5h6.4V20M10.5 9.5h.01M13.5 8.5h.01"/>'),
  bibim: P('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.6"/><path d="M12 9.4V3.5M14.3 13.3l5.1 3M9.7 13.3l-5.1 3"/>'),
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

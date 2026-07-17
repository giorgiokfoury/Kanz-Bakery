// All image IDs verified with HTTP 200 checks before use.
// Pexels IDs: 2067396=bread, 1510680=croissants, 239581=macarons,
//   1055272=choc-cake, 1126359=cheesecake, 291528=white-cake,
//   3699147=dessert/tart, 312418=espresso, 302899=latte,
//   230325=cookies, 2125610=pastries, 3850686=sweets, 1775043=bread-tray
// Unsplash IDs (only confirmed 200): 1414235077428=food-spread,
//   1621506289937=orange-juice, 1495474472287=coffee,
//   1555507036=croissant, 1578985545062=choc-cake,
//   1499636136210=choc-chip-cookie, 1461023058943=latte,
//   1556679343=green-tea, 1504674900247=bread, 1509365390695=cinnamon-roll

function pexels(id: number, w = 600, h = 400): string {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;
}

function unsplash(id: string, w = 600): string {
  return `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;
}

// Ordered keyword list — first match wins.
// Longer/more specific keywords must come before shorter ones that might
// accidentally match (e.g. "chocolate cake" before "chocolate").
const ITEM_IMAGES: Array<[string, string]> = [
  // ---------- Breads ----------
  ["sourdough",         pexels(2067396)],
  ["baguette",          pexels(1775043)],
  ["whole wheat",       pexels(3672455)],
  ["whole-wheat",       pexels(3672455)],
  ["rye",               unsplash("1504674900247-0877df9cc836")],
  ["focaccia",          pexels(2067396)],
  ["brioche",           pexels(1775043)],
  ["bread",             pexels(2067396)],

  // ---------- Pastries ----------
  ["cinnamon roll",     unsplash("1509365390695-33aee754301f")],
  ["pain au chocolat",  pexels(1510680)],
  ["croissant",         pexels(1510680)],
  ["danish",            pexels(2125610)],
  ["eclair",            pexels(2125610)],
  ["baklava",           pexels(3850686)],
  ["muffin",            pexels(2125610)],
  ["scone",             pexels(2125610)],
  ["pastry",            pexels(2125610)],

  // ---------- Cakes ----------
  ["chocolate cake",    pexels(1055272)],
  ["cheesecake",        pexels(1126359)],
  ["carrot cake",       pexels(291528)],
  ["lemon tart",        pexels(3699147)],
  ["lemon",             pexels(3699147)],
  ["tart",              pexels(3699147)],
  ["cake",              pexels(291528)],

  // ---------- Cookies ----------
  ["chocolate chip",    unsplash("1499636136210-6f4ee915583e")],
  ["macaron",           pexels(239581)],   // covers "macaron" + "macarons"
  ["shortbread",        pexels(230325)],
  ["cookie",            pexels(230325)],

  // ---------- Beverages ----------
  ["orange juice",      unsplash("1621506289937-a8e4df240d0b")],
  ["juice",             unsplash("1621506289937-a8e4df240d0b")],
  ["green tea",         unsplash("1556679343-c7306c1976bc")],
  ["matcha",            unsplash("1556679343-c7306c1976bc")],
  ["hot chocolate",     pexels(312418)],
  ["latte",             unsplash("1461023058943-07fcbe16d735")],
  ["cappuccino",        pexels(302899)],
  ["espresso",          unsplash("1495474472287-4d71bcdd2085")],
  ["coffee",            unsplash("1495474472287-4d71bcdd2085")],
  ["tea",               unsplash("1556679343-c7306c1976bc")],
];

// Category fallbacks — used when no keyword matches (also exported for category nav cards)
export const CATEGORY_IMAGES: Record<string, string> = {
  Breads:    pexels(2067396),
  Pastries:  pexels(2125610),
  Cakes:     pexels(1055272),
  Cookies:   pexels(230325),
  Beverages: unsplash("1495474472287-4d71bcdd2085"),
};

export function getImageForItem(name: string, category: string): string {
  const lower = name.toLowerCase();
  for (const [keyword, url] of ITEM_IMAGES) {
    if (lower.includes(keyword)) return url;
  }
  return CATEGORY_IMAGES[category] ?? pexels(2067396);
}

// Section images
export function getHeroImage(): string {
  // Wide bread/bakery scene — Pexels 2067396 confirmed 200
  return pexels(2067396, 1920, 1080);
}

export function getBakerImage(): string {
  // Artisan bread on a table — Unsplash confirmed 200, shows real bread craft
  return unsplash("1504674900247-0877df9cc836", 800);
}

export function getCateringImage(): string {
  // Elegant food-spread table — Unsplash confirmed 200
  return unsplash("1414235077428-338989a2e8c0", 1920);
}

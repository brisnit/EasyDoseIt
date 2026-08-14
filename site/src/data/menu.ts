/**
 * THE MENU
 *
 * Names and prices transcribed verbatim from Easy Does It's own menu board
 * (the artwork currently published on easydoesit-sd.com/menu). Descriptions are
 * ours — kept definitional so nothing factual is invented.
 *
 * To update: edit this file. Nothing else needs to change.
 * Structured so it can move to a CMS later without touching components.
 */

export type MenuCategoryId =
  | "coffee"
  | "matcha"
  | "tea"
  | "specialty"
  | "food"
  | "beer-wine";

export type MenuItem = {
  id: string;
  name: string;
  /** Omit when EDI prices it at the counter (food, rotating pours). */
  price?: string;
  description?: string;
  category: MenuCategoryId;
  badge?: "seasonal" | "favorite";
  /** Small notes like "decaf" that sit next to the name. */
  note?: string;
  /** Set false to hide without deleting — used for out-of-season drinks. */
  active?: boolean;
  image?: { src: string; alt: string };
  /** Brief for the shot we still need. Renders as a designed placeholder. */
  imageWanted?: string;
};

export type MenuCategory = {
  id: MenuCategoryId;
  label: string;
  /** Short line shown under the category heading. */
  blurb: string;
};

export const menuCategories: MenuCategory[] = [
  {
    id: "coffee",
    label: "Coffee",
    blurb: "La Marzocco on the bar, pulling from open to close.",
  },
  {
    id: "matcha",
    label: "Matcha",
    blurb: "The thing people drive across town for.",
  },
  {
    id: "tea",
    label: "Tea",
    blurb: "Roasty hojicha and loose leaf, hot or over ice.",
  },
  {
    id: "specialty",
    label: "Specialty",
    blurb: "The fun ones. Citrus, fizz, and a Korean rice punch.",
  },
  {
    id: "food",
    label: "Food",
    blurb: "Baked a few miles away, here every morning.",
  },
  {
    id: "beer-wine",
    label: "Beer + Wine",
    blurb: "For when the afternoon turns into the evening.",
  },
];

export const menuItems: MenuItem[] = [
  // ---------------------------------------------------------------- COFFEE
  {
    id: "espresso",
    name: "Espresso",
    price: "$4",
    description: "Straight up, two ounces, no ceremony.",
    category: "coffee",
  },
  {
    id: "americano",
    name: "Americano",
    price: "$4",
    description: "Espresso and hot water. Hot or iced.",
    category: "coffee",
  },
  {
    id: "cortado",
    name: "Cortado",
    price: "$4.50",
    description: "Espresso cut with just enough steamed milk.",
    category: "coffee",
    badge: "favorite",
    image: { src: "/images/cortado.jpg", alt: "A cortado with rosetta latte art on a brushed steel table at Easy Does It" },
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    price: "$5",
    description: "More foam, more forgiving.",
    category: "coffee",
  },
  {
    id: "latte",
    name: "Latte",
    price: "$5.50",
    description: "The everyday one.",
    category: "coffee",
  },
  {
    id: "mocha",
    name: "Mocha",
    price: "$6",
    description: "Chocolate, espresso, milk.",
    category: "coffee",
  },
  {
    id: "vanilla-latte",
    name: "Vanilla Latte",
    price: "$6",
    description: "A little sweet, not too sweet.",
    category: "coffee",
  },
  {
    id: "batch-brew",
    name: "Batch Brew",
    price: "$4",
    description: "Hot drip. Fastest thing on the menu.",
    category: "coffee",
  },
  {
    id: "flash-brew",
    name: "Flash Brew",
    price: "$4",
    description: "Brewed hot straight onto ice, so it stays bright.",
    category: "coffee",
  },

  // ------------------------------------------- SEASONAL COFFEE (winter set)
  // Currently off the board. Flip `active: true` when they come back around.
  {
    id: "honey-cinnamon-latte",
    name: "Honey Cinnamon Latte",
    price: "$6",
    category: "coffee",
    badge: "seasonal",
    active: false,
  },
  {
    id: "coconut-coffee-cloud",
    name: "Coconut Coffee Cloud",
    price: "$6.50",
    category: "coffee",
    badge: "seasonal",
    active: false,
  },
  {
    id: "peppermint-mocha-latte",
    name: "Peppermint Mocha Latte",
    price: "$6",
    category: "coffee",
    badge: "seasonal",
    active: false,
  },

  // ---------------------------------------------------------------- MATCHA
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    price: "$6",
    description: "Whisked to order. Hot or iced.",
    category: "matcha",
    badge: "favorite",
    image: {
      src: "/images/drinks-tray.jpg",
      alt: "An iced matcha latte in an Easy Does It cup beside an iced hojicha and a hot latte",
    },
  },
  {
    id: "matcha-cloud",
    name: "Matcha Cloud",
    price: "$7",
    description: "Matcha under a sea salt cream cap.",
    category: "matcha",
    badge: "favorite",
    imageWanted:
      "Photo needed: Matcha Cloud in a clear cup, sea salt cream cap sitting distinctly on top. Vertical 4:5.",
  },
  {
    id: "earl-grey-matcha",
    name: "Earl Grey Matcha",
    price: "$6.50",
    description: "Bergamot and green tea, layered.",
    category: "matcha",
  },
  {
    id: "matcha-passionfruit-tonic",
    name: "Matcha Passionfruit Tonic",
    price: "$6.50",
    description: "Passionfruit on the bottom, matcha on top. Stir it yourself.",
    category: "matcha",
    badge: "favorite",
    image: {
      src: "/images/matcha-passionfruit-tonic.jpg",
      alt: "A layered matcha passionfruit tonic in an Easy Does It cup on an outdoor table",
    },
  },

  // ------------------------------------------------------------------- TEA
  {
    id: "hojicha-latte",
    name: "Hojicha Latte",
    price: "$6",
    description: "Roasted green tea. Toasty, low caffeine.",
    category: "tea",
  },
  {
    id: "hojicha-cloud",
    name: "Hojicha Cloud",
    price: "$7",
    description: "Hojicha with the sea salt cream cap.",
    category: "tea",
    badge: "favorite",
    imageWanted:
      "Photo needed: Hojicha Cloud in a clear cup, cream cap clearly layered. Vertical 4:5, natural light.",
  },
  {
    id: "blue-chamomile",
    name: "Blue Chamomile",
    price: "$5.50",
    note: "decaf",
    description: "Loose leaf. The evening one.",
    category: "tea",
  },
  {
    id: "jasmine-wild",
    name: "Jasmine Wild",
    price: "$5",
    description: "Loose leaf, floral and light.",
    category: "tea",
  },
  {
    id: "lychee-lemon",
    name: "Lychee Lemon",
    price: "$5",
    description: "Loose leaf. Best over ice.",
    category: "tea",
  },

  // ------------------------------------------------------------- SPECIALTY
  {
    id: "hoji-shikhye",
    name: "Hoji-Shikhye",
    price: "$7",
    note: "Korean rice punch",
    description: "Sweet, cold, a little nutty. Nothing else like it here.",
    category: "specialty",
    badge: "favorite",
    imageWanted:
      "Photo needed: Hoji-Shikhye over ice, EDI cup, rice grains visible. Vertical 4:5.",
  },
  {
    id: "yuzu-passionfruit-tonic",
    name: "Yuzu Tonic / Passionfruit Tonic",
    price: "$5",
    description: "Citrus and soda. No coffee, no tea, all refreshment.",
    category: "specialty",
  },
  {
    id: "yuzu-espresso-tonic",
    name: "Yuzu Espresso Tonic",
    price: "$6.50",
    description: "Espresso over yuzu tonic. Sharp and fizzy.",
    category: "specialty",
  },

  // ------------------------------------------------------------------ FOOD
  {
    id: "desperado-bagels",
    name: "Desperado Bagels",
    description: "Delivered every morning. Ask what’s left.",
    category: "food",
  },
  {
    id: "split-bakehouse",
    name: "Split Bakehouse Pastries",
    description: "In daily alongside the bagels.",
    category: "food",
  },
  {
    id: "bakemellow",
    name: "Bakemellow Egg Tarts & Scones",
    description: "Friday through Sunday only. They go fast.",
    category: "food",
    badge: "favorite",
    image: { src: "/images/egg-tarts.jpg", alt: "Two Bakemellow egg tarts on a white plate, one topped with charred corn" },
  },

  // ------------------------------------------------------------- BEER+WINE
  {
    id: "beer",
    name: "Beer",
    description: "A short, rotating list. Ask what’s cold.",
    category: "beer-wine",
  },
  {
    id: "wine",
    name: "Wine",
    description: "By the glass, poured from the afternoon on.",
    category: "beer-wine",
  },
];

/** Add-ons, priced on the board under ADJUSTMENTS. */
export const adjustments = [
  { name: "Oat / Almond / Lactose Free Milk", price: "$0.50" },
  { name: "Cloud", note: "sea salt cream cap", price: "$1.00" },
  { name: "Coffee Cloud", price: "$1.25" },
];

export const activeMenuItems = menuItems.filter((i) => i.active !== false);

export function itemsInCategory(id: MenuCategoryId) {
  return activeMenuItems.filter((i) => i.category === id);
}

/** The five drinks that carry the Featured Drinks rail on the homepage. */
export const featuredDrinkIds = [
  "matcha-latte",
  "cortado",
  "matcha-passionfruit-tonic",
  "matcha-cloud",
  "hoji-shikhye",
] as const;

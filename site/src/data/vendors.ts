/**
 * Local makers whose food is on the counter.
 * Vendors and availability windows are listed on easydoesit-sd.com.
 */

export type Vendor = {
  id: string;
  name: string;
  makes: string;
  availability: string;
  blurb: string;
  image?: { src: string; alt: string };
  /** Placeholder note when we don't have their photography yet. */
  imageWanted?: string;
  accent: "matcha" | "clay" | "navy" | "butter";
};

export const vendors: Vendor[] = [
  {
    id: "bakemellow",
    name: "Bakemellow",
    makes: "Egg tarts & scones",
    availability: "Fri – Sun",
    blurb:
      "Custard tarts with a blistered top and a pastry edge that shatters. Weekend only, and they don’t last the morning.",
    image: {
      src: "/images/egg-tarts.jpg",
      alt: "Two Bakemellow egg tarts on a white plate, one topped with charred corn and basil",
    },
    accent: "butter",
  },
  {
    id: "desperado-bagels",
    name: "Desperado Bagels",
    makes: "Bagels",
    availability: "Every day",
    blurb:
      "Chewy, properly boiled, and in the door before we open. The reason a lot of people show up at seven.",
    imageWanted:
      "Photo needed: Desperado bagels on the EDI counter, morning light. Shoot wide, 4:5.",
    accent: "clay",
  },
  {
    id: "split-bakehouse",
    name: "Split Bakehouse",
    makes: "Pastries",
    availability: "Every day",
    blurb:
      "Laminated, buttery, and gone by early afternoon more often than not.",
    imageWanted:
      "Photo needed: Split Bakehouse pastry case or a single croissant on an EDI plate, 4:5.",
    accent: "matcha",
  },
];

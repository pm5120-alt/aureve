export type Product = {
  id: number;
  name: string;
  collection: string;
  kind: string;
  price: number;
  image: string;
  description: string;
  spec: string;
};
export const products: Product[] = [
  {
    id: 1,
    name: "The Solstice Ring",
    collection: "Solstice",
    kind: "Sculptural gold",
    price: 148000,
    image: "hero",
    description:
      "A quiet orbit of gold. An oval-cut diamond held between two sculptural curves, designed to catch the light with every gesture.",
    spec: "18k yellow gold · Oval-cut diamond concept · 6 mm band",
  },
  {
    id: 2,
    name: "The Éternité Pendant",
    collection: "Éternité",
    kind: "Diamond necklaces",
    price: 96000,
    image: "necklace",
    description:
      "A single drop of light, suspended on a fine golden thread. A delicate silhouette with a presence all its own.",
    spec: "18k yellow gold · Pear-cut diamond concept · 42 cm chain",
  },
  {
    id: 3,
    name: "The Verdant Ring",
    collection: "Verdant",
    kind: "Emerald jewellery",
    price: 185000,
    image: "emerald",
    description:
      "Deep green, framed in sunlight. An emerald-cut centre meets the clean geometry of two baguette accents.",
    spec: "18k yellow gold · Emerald concept · Baguette side stones",
  },
  {
    id: 4,
    name: "The Halo Earrings",
    collection: "Halo",
    kind: "Contemporary earrings",
    price: 78000,
    image: "earrings",
    description:
      "Two golden crescents trace an effortless arc. A fine line of light follows their sculptural form.",
    spec: "18k yellow gold · Diamond pavé concept · 22 mm diameter",
  },
];
export const money = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

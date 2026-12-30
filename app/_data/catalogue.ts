import catalog from "./catalog.json";

export type Product = {
  id: string;
  name: string;
  price: number;
  cat: string;
  slug: string;
  rx?: boolean;
  ask?: boolean;
  pack?: string;
  strength?: string;
  form?: string;
  img?: string;
};

export const { categories, lists } = catalog;
export const products: Product[] = catalog.products;
export const byId = new Map(products.map((p) => [p.id, p]));
export const shortcuts = [
  "all-medicines",
  "otc-and-pain-relief",
  "baby-care",
  "diapers",
  "kids-nutrition",
  "personal-care",
  "oral-care",
];

export function price(amount: number) {
  return (
    "₹" +
    amount.toLocaleString("en-IN", {
      minimumFractionDigits: amount % 1 ? 2 : 0,
      maximumFractionDigits: 2,
    })
  );
}

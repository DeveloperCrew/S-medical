import { products, type Product } from "../_data/catalogue";
import {
  hindiCategory,
  marathiCategory,
  marathiForms,
} from "../_data/languages";

export type Filters = {
  cat: string;
  q: string;
  max: string;
  rx: string;
  sort: string;
};
function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\d]+/gu, " ")
    .trim();
}

const index = products.map((product) => ({
  product,
  name: normalize(product.name),
  text: normalize(
    [
      product.name,
      product.cat,
      hindiCategory(product.cat),
      marathiCategory(product.cat),
      product.form && marathiForms[product.form],
      product.form,
      product.strength,
      product.pack,
    ].join(" "),
  ),
}));

export function findProducts({ cat, q, max, rx, sort }: Filters) {
  const terms = normalize(q).split(/\s+/).filter(Boolean);
  const hits = index.filter(
    ({ product: p, text }) =>
      (!cat || cat === p.slug) &&
      (!max || p.price <= Number(max)) &&
      (rx !== "yes" || p.rx) &&
      (rx !== "no" || (!p.rx && !p.ask)) &&
      terms.every((word) => text.includes(word)),
  );
  const rank = (p: Product) => (p.rx ? 2 : p.ask ? 1 : 0);
  const score = (name: string) =>
    terms.reduce(
      (s, w) =>
        s +
        (name.startsWith(w)
          ? 3
          : name.includes(" " + w)
            ? 2
            : name.includes(w)
              ? 1
              : 0),
      0,
    );
  if (sort === "low") hits.sort((a, b) => a.product.price - b.product.price);
  else if (sort === "high")
    hits.sort((a, b) => b.product.price - a.product.price);
  else if (sort === "name")
    hits.sort((a, b) => a.name.localeCompare(b.name, "en"));
  else if (terms.length) hits.sort((a, b) => score(b.name) - score(a.name));
  else if (!cat) hits.sort((a, b) => rank(a.product) - rank(b.product));
  return hits;
}

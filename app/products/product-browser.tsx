"use client";

import { useState } from "react";
import {
  ChevronRight,
  Package,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  categories,
  hindiCategory,
  price,
  products,
  whatsapp,
  type Product,
} from "../_data/shop";
import { Arrow, useSite } from "../_components/shared";

type Filters = {
  cat: string;
  q: string;
  max: string;
  rx: string;
  sort: string;
};
const empty: Filters = { cat: "", q: "", max: "", rx: "", sort: "" };
const batch = 24;
const limits = [100, 250, 500, 1000];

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
      product.form,
      product.strength,
      product.pack,
    ].join(" "),
  ),
}));

function findProducts({ cat, q, max, rx, sort }: Filters) {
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

function ProductCard({ product: p }: { product: Product }) {
  const { t, category, inspect } = useSite();
  return (
    <article className="specialty">
      <div className="frame">
        {p.img ? (
          <img src={p.img} alt="" loading="lazy" decoding="async" />
        ) : (
          <div className="no-photo">
            <Package size={42} />
            {t("Photo unavailable", "फ़ोटो उपलब्ध नहीं है")}
          </div>
        )}
        {p.rx && (
          <span className="rx-label">{t("Prescription", "पर्चा ज़रूरी")}</span>
        )}
      </div>
      <div className="card-body">
        <small>
          {category(p.slug)}
          {p.ask &&
            !p.rx &&
            t(" · Ask the pharmacist", " · फ़ार्मासिस्ट से पूछें")}
        </small>
        <h3 lang="en">{p.name}</h3>
        <button
          className="card-bottom"
          aria-label={p.name + " " + price(p.price)}
          onClick={() => inspect(p)}
        >
          <strong>{price(p.price)}</strong>
          <Arrow />
        </button>
      </div>
    </article>
  );
}

export function ProductBrowser({ initial }: { initial: Filters }) {
  const { t, hindi, home, category } = useSite();
  const [filters, setFilters] = useState<Filters>(() => ({
    ...initial,
    cat: categories.some((c) => c.slug === initial.cat) ? initial.cat : "",
    max: limits.includes(Number(initial.max)) ? initial.max : "",
    rx: ["yes", "no"].includes(initial.rx) ? initial.rx : "",
    sort: ["low", "high", "name"].includes(initial.sort) ? initial.sort : "",
  }));
  const [count, setCount] = useState(batch);
  const [expanded, setExpanded] = useState(false);
  const { cat, q, max, rx, sort } = filters;
  const results = findProducts(filters);
  const all = t("All products", "सभी उत्पाद");
  const active = [cat, max, rx].filter(Boolean).length;
  const clearText = t("Clear filters", "फ़िल्टर हटाएँ");
  function update(changes: Partial<Filters>, jump = false) {
    const next = { ...filters, ...changes };
    setFilters(next);
    setCount(batch);
    const params = new URLSearchParams();
    if (hindi) params.set("lang", "hi");
    for (const [key, value] of Object.entries(next))
      if (value) params.set(key, value);
    history.replaceState(
      null,
      "",
      location.pathname + (params.size ? "?" + params : ""),
    );
    if (jump && window.matchMedia("(min-width: 861px)").matches)
      window.scrollTo({ top: 0, behavior: "instant" });
  }
  return (
    <div className="product-page">
      <div className="product-intro dark">
        <div className="wrap">
          <div>
            <nav aria-label={t("Breadcrumb", "नेविगेशन")}>
              <a href={home}>{t("Home", "होम")}</a>
              <ChevronRight size={14} />
              {t("Products", "उत्पाद")}
            </nav>
            <h1>{cat ? category(cat) : all}</h1>
          </div>
          <label className="product-search">
            <Search size={21} />
            <input
              type="search"
              value={q}
              onChange={(e) => update({ q: e.target.value })}
              placeholder={t(
                "Search products or brands",
                "उत्पाद या ब्रांड खोजें",
              )}
              aria-label={t("Search products", "उत्पाद खोजें")}
            />
          </label>
        </div>
      </div>
      <div className="wrap browse-layout">
        <aside className="filters">
          <h2>
            <SlidersHorizontal size={19} />
            {t("Categories and filters", "श्रेणियाँ और फ़िल्टर")}
          </h2>
          <button
            className="mobile-filters"
            aria-expanded={expanded}
            aria-controls="filter-options"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? <X size={18} /> : <SlidersHorizontal size={18} />}
            {t("Filters", "फ़िल्टर")}
            {active ? " (" + active + ")" : ""}
          </button>
          <div
            className={expanded ? "filter-options expanded" : "filter-options"}
            id="filter-options"
          >
            <div className="filter-fields">
              <label className="category-picker">
                {t("Category", "श्रेणी")}
                <select
                  value={cat}
                  onChange={(e) => update({ cat: e.target.value })}
                >
                  <option value="">
                    {all} ({products.length})
                  </option>
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {category(c.slug)} ({c.n})
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t("Price", "कीमत")}
                <select
                  value={max}
                  onChange={(e) => update({ max: e.target.value }, true)}
                >
                  <option value="">{t("Any price", "सभी कीमतें")}</option>
                  {limits.map((value) => (
                    <option key={value} value={value}>
                      {t("Up to " + price(value), price(value) + " तक")}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t("Prescription", "पर्चा")}
                <select
                  value={rx}
                  onChange={(e) => update({ rx: e.target.value }, true)}
                >
                  <option value="">{t("Show all", "सभी दिखाएँ")}</option>
                  <option value="yes">
                    {t("Prescription required", "पर्चा ज़रूरी")}
                  </option>
                  <option value="no">
                    {t("No prescription", "बिना पर्चे के")}
                  </option>
                </select>
              </label>
              <button
                className="clear-filters"
                onClick={() => update(empty, true)}
              >
                {clearText}
              </button>
            </div>
            <div className="category-list">
              {[{ slug: "", n: products.length }, ...categories].map((c) => (
                <button
                  key={c.slug}
                  aria-pressed={cat === c.slug}
                  onClick={() => update({ cat: c.slug }, true)}
                >
                  {c.slug ? category(c.slug) : all}
                  <span>{c.n}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>
        <section
          className="results"
          aria-label={t("Product results", "उत्पाद परिणाम")}
        >
          <div className="results-bar">
            <p role="status">
              {results.length}{" "}
              {t(results.length === 1 ? "product" : "products", "उत्पाद")}
            </p>
            <label>
              <span>{t("Sort by", "क्रम")}</span>
              <select
                aria-label={t("Sort by", "क्रम")}
                value={sort}
                onChange={(e) => update({ sort: e.target.value })}
              >
                <option value="">{t("Default", "सामान्य")}</option>
                <option value="low">
                  {t("Price: low to high", "कम कीमत पहले")}
                </option>
                <option value="high">
                  {t("Price: high to low", "अधिक कीमत पहले")}
                </option>
                <option value="name">{t("Name A–Z", "नाम A–Z")}</option>
              </select>
            </label>
          </div>
          {results.length ? (
            <div className="grid specials product-grid">
              {results.slice(0, count).map(({ product }) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-results">
              <h2>{t("No products match", "कोई उत्पाद नहीं मिला")}</h2>
              <p>
                {t(
                  "Try a shorter name or ask us to check the shelf.",
                  "छोटा नाम खोजें या दुकान पर उपलब्धता पूछें।",
                )}
              </p>
              <button className="text-link" onClick={() => update(empty)}>
                {clearText}
              </button>
              <a
                className="text-link"
                href={whatsapp()}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("Ask on WhatsApp", "WhatsApp पर पूछें")}
              </a>
            </div>
          )}
          {count < results.length && (
            <button
              className="action more-products"
              onClick={() => setCount(count + batch)}
            >
              {t("Show more", "और देखें")} ({results.length - count}{" "}
              {t("left", "बाकी")})<Arrow />
            </button>
          )}
        </section>
      </div>
    </div>
  );
}

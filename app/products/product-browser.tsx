"use client";

import { useState } from "react";
import { ChevronRight, Search, SlidersHorizontal, X } from "lucide-react";
import { categories, price, products } from "../_data/catalogue";
import { ProductCard } from "../_components/product-card";
import { Arrow } from "../_components/shared";
import { useSite } from "../_components/site-context";
import { findProducts, type Filters } from "./search";

const empty: Filters = { cat: "", q: "", max: "", rx: "", sort: "" };
const batch = 24;
const limits = [100, 250, 500, 1000];

export function ProductBrowser({ initial }: { initial: Filters }) {
  const { t, lang, whatsapp, home, category } = useSite();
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
  const all = t("All products", "सभी उत्पाद", "सर्व उत्पादने");
  const active = [cat, max, rx].filter(Boolean).length;
  const clearText = t("Clear filters", "फ़िल्टर हटाएँ", "फिल्टर काढा");
  function update(changes: Partial<Filters>, jump = false) {
    const next = { ...filters, ...changes };
    setFilters(next);
    setCount(batch);
    const params = new URLSearchParams();
    if (lang !== "en") params.set("lang", lang);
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
            <nav aria-label={t("Breadcrumb", "नेविगेशन", "पृष्ठाचा मार्ग")}>
              <a href={home}>{t("Home", "होम", "मुख्यपृष्ठ")}</a>
              <ChevronRight size={14} />
              {t("Products", "उत्पाद", "उत्पादने")}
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
                "उत्पादने किंवा ब्रँड शोधा",
              )}
              aria-label={t("Search products", "उत्पाद खोजें", "उत्पादने शोधा")}
            />
          </label>
        </div>
      </div>
      <div className="wrap browse-layout">
        <aside className="filters">
          <h2>
            <SlidersHorizontal size={19} />
            {t(
              "Categories and filters",
              "श्रेणियाँ और फ़िल्टर",
              "प्रकार आणि फिल्टर",
            )}
          </h2>
          <button
            className="mobile-filters"
            aria-expanded={expanded}
            aria-controls="filter-options"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? <X size={18} /> : <SlidersHorizontal size={18} />}
            {t("Filters", "फ़िल्टर", "फिल्टर")}
            {active ? " (" + active + ")" : ""}
          </button>
          <div
            className={expanded ? "filter-options expanded" : "filter-options"}
            id="filter-options"
          >
            <div className="filter-fields">
              <label className="category-picker">
                {t("Category", "श्रेणी", "प्रकार")}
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
                {t("Price", "कीमत", "किंमत")}
                <select
                  value={max}
                  onChange={(e) => update({ max: e.target.value }, true)}
                >
                  <option value="">
                    {t("Any price", "सभी कीमतें", "कोणतीही किंमत")}
                  </option>
                  {limits.map((value) => (
                    <option key={value} value={value}>
                      {t(
                        "Up to " + price(value),
                        price(value) + " तक",
                        `${price(value)} पर्यंत`,
                      )}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t("Prescription", "पर्चा", "डॉक्टरांची चिठ्ठी")}
                <select
                  value={rx}
                  onChange={(e) => update({ rx: e.target.value }, true)}
                >
                  <option value="">
                    {t("Show all", "सभी दिखाएँ", "सर्व दाखवा")}
                  </option>
                  <option value="yes">
                    {t(
                      "Prescription required",
                      "पर्चा ज़रूरी",
                      "डॉक्टरांची चिठ्ठी आवश्यक",
                    )}
                  </option>
                  <option value="no">
                    {t("No prescription", "बिना पर्चे के", "चिठ्ठीची गरज नाही")}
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
          aria-label={t("Product results", "उत्पाद परिणाम", "शोधाचे निकाल")}
        >
          <div className="results-bar">
            <p role="status">
              {results.length}{" "}
              {t(
                results.length === 1 ? "product" : "products",
                "उत्पाद",
                results.length === 1 ? "उत्पादन" : "उत्पादने",
              )}
            </p>
            <label>
              <span>{t("Sort by", "क्रम", "क्रमवारी")}</span>
              <select
                aria-label={t("Sort by", "क्रम", "क्रमवारी")}
                value={sort}
                onChange={(e) => update({ sort: e.target.value })}
              >
                <option value="">{t("Default", "सामान्य", "मूळ क्रम")}</option>
                <option value="low">
                  {t(
                    "Price: low to high",
                    "कम कीमत पहले",
                    "किंमत कमी ते जास्त",
                  )}
                </option>
                <option value="high">
                  {t(
                    "Price: high to low",
                    "अधिक कीमत पहले",
                    "किंमत जास्त ते कमी",
                  )}
                </option>
                <option value="name">
                  {t("Name A–Z", "नाम A–Z", "नाव A–Z")}
                </option>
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
              <h2>
                {t(
                  "No products match",
                  "कोई उत्पाद नहीं मिला",
                  "उत्पादने सापडली नाहीत",
                )}
              </h2>
              <p>
                {t(
                  "Try a shorter name or ask us to check the shelf.",
                  "छोटा नाम खोजें या दुकान पर उपलब्धता पूछें।",
                  "नावाचा काही भाग लिहून पहा किंवा उपलब्धतेबद्दल आम्हाला विचारा.",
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
                {t(
                  "Ask on WhatsApp",
                  "WhatsApp पर पूछें",
                  "WhatsApp वर विचारा",
                )}
              </a>
            </div>
          )}
          {count < results.length && (
            <button
              className="action more-products"
              onClick={() => setCount(count + batch)}
            >
              {t("Show more", "और देखें", "आणखी दाखवा")} (
              {results.length - count} {t("left", "बाकी", "उर्वरित")})<Arrow />
            </button>
          )}
        </section>
      </div>
    </div>
  );
}

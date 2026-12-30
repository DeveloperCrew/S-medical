import { createContext, useContext } from "react";
import { categories, type Product } from "../_data/catalogue";
import {
  hindiCategory,
  marathiCategory,
  type Language,
} from "../_data/languages";
import { shop, whatsapp as contact } from "../_data/shop";

type Site = {
  lang: Language;
  isCatalogue: boolean;
  inspect: (product: Product) => void;
};

export const SiteContext = createContext<Site | null>(null);
export function useSite() {
  const site = useContext(SiteContext);
  if (!site) throw new Error("useSite requires a SiteContext provider");
  const { lang } = site;
  const t = (en: string, hi: string, mr: string) =>
    lang === "mr" ? mr : lang === "hi" ? hi : en;
  const whatsapp = (message?: string) =>
    contact(
      message ??
        (lang === "mr"
          ? `नमस्कार ${shop.name}, मला एक प्रश्न विचारायचा आहे.`
          : undefined),
    );
  function category(slug: string) {
    const name = categories.find((c) => c.slug === slug)?.name || "";
    return t(name, hindiCategory(name), marathiCategory(name));
  }

  const home = site.isCatalogue ? (lang !== "en" ? "/?lang=" + lang : "/") : "";
  function productsUrl(slug = "") {
    const params = new URLSearchParams();
    if (lang !== "en") params.set("lang", lang);
    if (slug) params.set("cat", slug);
    return "/products" + (params.size ? "?" + params : "");
  }
  return { ...site, t, whatsapp, category, home, productsUrl };
}

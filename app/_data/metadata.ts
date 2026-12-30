import type { Metadata } from "next";
import { languageOf } from "./languages";
import { shop } from "./shop";

export type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export function pageMetadata(
  language: unknown,
  page: "home" | "products",
): Metadata {
  const catalogue = page === "products";
  if (languageOf(language) === "mr") {
    return {
      title:
        shop.name +
        " | " +
        (catalogue
          ? "सर्व उत्पादने"
          : "औषधे, बाळाची काळजी आणि आरोग्य उत्पादने"),
      description:
        shop.name +
        " येथे उपलब्ध उत्पादने आणि त्यांच्या किमती पहा. दुकानात येण्यापूर्वी WhatsApp वर उपलब्धता तपासा.",
    };
  }
  return catalogue ? { title: shop.name + " | Products" } : {};
}

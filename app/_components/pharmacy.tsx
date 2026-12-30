"use client";
import { useState, type ReactNode } from "react";
import type { Product } from "../_data/catalogue";
import type { Language } from "../_data/languages";
import { SiteContext } from "./site-context";
import { Header } from "./header";
import { Footer } from "./footer";
import { ProductDetails } from "./product-details";

export function Pharmacy({
  lang,
  isCatalogue = false,
  children,
}: {
  lang: Language;
  isCatalogue?: boolean;
  children: ReactNode;
}) {
  const [product, setProduct] = useState<Product | null>(null);
  return (
    <SiteContext.Provider value={{ lang, isCatalogue, inspect: setProduct }}>
      <div id="top" lang={lang}>
        <Header />
        <main>{children}</main>
        <Footer />
        {product && (
          <ProductDetails product={product} close={() => setProduct(null)} />
        )}
      </div>
    </SiteContext.Provider>
  );
}

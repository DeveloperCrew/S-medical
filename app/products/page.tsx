import { Pharmacy } from "../_components/pharmacy";
import { languageOf } from "../_data/languages";
import { ProductBrowser } from "./product-browser";
import { pageMetadata, type PageProps } from "../_data/metadata";

export async function generateMetadata({ searchParams }: PageProps) {
  return pageMetadata((await searchParams).lang, "products");
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const read = (key: string) =>
    typeof params[key] === "string" ? params[key] : "";
  return (
    <Pharmacy isCatalogue lang={languageOf(read("lang"))}>
      <ProductBrowser
        initial={{
          cat: read("cat"),
          q: read("q"),
          max: read("max"),
          rx: read("rx"),
          sort: read("sort"),
        }}
      />
    </Pharmacy>
  );
}

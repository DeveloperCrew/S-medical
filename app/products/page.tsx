import { Pharmacy } from "../_components/pharmacy";
import { shop } from "../_data/shop";
import { ProductBrowser } from "./product-browser";

export const metadata = { title: `${shop.name} | Products` };

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const read = (key: string) =>
    typeof params[key] === "string" ? params[key] : "";
  return (
    <Pharmacy hindi={read("lang") === "hi"}>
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

import { Pharmacy } from "./_components/pharmacy";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang } = await searchParams;
  return <Pharmacy hindi={lang === "hi"} />;
}

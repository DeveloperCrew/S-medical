import { HomeContent } from "./_components/home";
import { languageOf } from "./_data/languages";
import { Pharmacy } from "./_components/pharmacy";
import { pageMetadata, type PageProps } from "./_data/metadata";

export async function generateMetadata({ searchParams }: PageProps) {
  return pageMetadata((await searchParams).lang, "home");
}

export default async function Home({ searchParams }: PageProps) {
  const { lang } = await searchParams;
  return (
    <Pharmacy lang={languageOf(lang)}>
      <HomeContent />
    </Pharmacy>
  );
}

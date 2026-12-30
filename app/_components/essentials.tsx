import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { byId, lists } from "../_data/catalogue";
import { Heading } from "./shared";
import { useSite } from "./site-context";
import { ProductCard } from "./product-card";

const collections = {
  ...lists,
  packs: [
    "cadbury-bournvita-chocolate-nutrition-drink-jar-1-kg",
    "johnson-s-baby-oil-500-ml",
    "accu-chek-active-blood-glucometer-and-10-test-strips",
  ],
};
export function Essentials() {
  const { t, productsUrl } = useSite();
  const [list, setList] = useState<keyof typeof collections>("popular");
  const notes = [
    t(
      "₹45.80 per 100 g, compared with ₹64 in the 200 g jar.",
      "प्रति 100 ग्राम ₹45.80, जबकि 200 ग्राम के जार में ₹64।",
      "प्रति 100 ग्रॅम ₹45.80. 200 ग्रॅमच्या डब्यात हाच दर ₹64 आहे.",
    ),
    t(
      "₹89 per 100 ml, compared with ₹150 in the 100 ml bottle.",
      "प्रति 100 मिली ₹89, जबकि 100 मिली की बोतल में ₹150।",
      "प्रति 100 मिली ₹89. 100 मिलीच्या बाटलीत हाच दर ₹150 आहे.",
    ),
    t(
      "For home checks. Includes 10 test strips.",
      "घर पर जाँच के लिए। साथ में 10 टेस्ट स्ट्रिप्स।",
      "घरी तपासणीसाठी. सोबत 10 टेस्ट स्ट्रिप्स मिळतात.",
    ),
  ];
  const groups = {
    popular: t(
      "Everyday essentials",
      "रोज़मर्रा की ज़रूरतें",
      "रोजच्या गरजेच्या वस्तू",
    ),
    pain: t(
      "Pain relief and first aid",
      "दर्द से राहत और प्राथमिक उपचार",
      "वेदनाशामके आणि प्रथमोपचार",
    ),
    daily: t("Daily care", "दैनिक देखभाल", "दैनंदिन काळजी"),
    packs: t("Pack highlights", "खास पैक", "निवडक पॅक"),
  };
  return (
    <section id="essentials" className="wrap space">
      <Heading
        label={t("Featured products", "चुनिंदा उत्पाद", "निवडक उत्पादने")}
        title={groups[list]}
      >
        <a className="text-link" href={productsUrl()}>
          {t("View all products", "सभी उत्पाद देखें", "सर्व उत्पादने पहा")}{" "}
          <ArrowRight size={18} />
        </a>
      </Heading>
      <div className="tabs">
        {(Object.keys(groups) as (keyof typeof collections)[]).map((k) => (
          <button key={k} aria-pressed={list === k} onClick={() => setList(k)}>
            {groups[k]}
          </button>
        ))}
      </div>
      <div
        className={list === "packs" ? "grid specials packs" : "grid specials"}
      >
        {collections[list].map((id, index) => {
          const p = byId.get(id)!;
          return (
            <ProductCard
              key={id}
              product={p}
              note={list === "packs" ? notes[index] : undefined}
            />
          );
        })}
      </div>
    </section>
  );
}

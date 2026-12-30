import { Package } from "lucide-react";
import { price, type Product } from "../_data/catalogue";
import { Arrow } from "./shared";
import { useSite } from "./site-context";

export function ProductCard({
  product: p,
  note,
}: {
  product: Product;
  note?: string;
}) {
  const { t, category, inspect, isCatalogue } = useSite();
  return (
    <article className="specialty">
      <div className="frame">
        {p.img ? (
          <img src={p.img} alt="" loading="lazy" decoding="async" />
        ) : (
          <div className="no-photo">
            <Package size={42} />
            {t(
              "Photo unavailable",
              "फ़ोटो उपलब्ध नहीं है",
              "छायाचित्र उपलब्ध नाही",
            )}
          </div>
        )}
        {isCatalogue && p.rx && (
          <span className="rx-label">
            {t("Prescription", "पर्चा ज़रूरी", "डॉक्टरांची चिठ्ठी")}
          </span>
        )}
      </div>
      <div className="card-body">
        <small>
          {category(p.slug)}
          {isCatalogue &&
            p.ask &&
            !p.rx &&
            t(
              " · Ask the pharmacist",
              " · फ़ार्मासिस्ट से पूछें",
              " · फार्मासिस्टना विचारा",
            )}
        </small>
        <h3 lang="en">{p.name}</h3>
        {note && <p>{note}</p>}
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

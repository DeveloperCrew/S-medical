import { useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { byId, lists, price, shop, whatsapp, type Product } from "../_data/shop";
import { Action, Arrow, Heading, useSite } from "./shared";

const collections = {
  ...lists,
  packs: [
    "cadbury-bournvita-chocolate-nutrition-drink-jar-1-kg",
    "johnson-s-baby-oil-500-ml",
    "accu-chek-active-blood-glucometer-and-10-test-strips",
  ],
};
export function Essentials() {
  const { category, t, inspect, productsUrl } = useSite();
  const [list, setList] = useState<keyof typeof collections>("popular");
  const notes = [
    t(
      "₹45.80 per 100 g, compared with ₹64 in the 200 g jar.",
      "प्रति 100 ग्राम ₹45.80, जबकि 200 ग्राम के जार में ₹64।",
    ),
    t(
      "₹89 per 100 ml, compared with ₹150 in the 100 ml bottle.",
      "प्रति 100 मिली ₹89, जबकि 100 मिली की बोतल में ₹150।",
    ),
    t(
      "For home checks. Includes 10 test strips.",
      "घर पर जाँच के लिए। साथ में 10 टेस्ट स्ट्रिप्स।",
    ),
  ];
  const groups = {
    popular: t("Everyday essentials", "रोज़मर्रा की ज़रूरतें"),
    pain: t("Pain relief and first aid", "दर्द से राहत और प्राथमिक उपचार"),
    daily: t("Daily care", "दैनिक देखभाल"),
    packs: t("Pack highlights", "खास पैक"),
  };
  return (
    <section id="essentials" className="wrap space">
      <Heading
        label={t("Featured products", "चुनिंदा उत्पाद")}
        title={groups[list]}
      >
        <a className="text-link" href={productsUrl()}>
          {t("View all products", "सभी उत्पाद देखें")} <ArrowRight size={18} />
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
            <article key={id} className="specialty">
              <div className="frame">
                <img loading="lazy" src={p.img} alt="" />
              </div>
              <div className="card-body">
                <small>{category(p.slug)}</small>
                <h3 lang="en">{p.name}</h3>
                {list === "packs" && <p>{notes[index]}</p>}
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
        })}
      </div>
    </section>
  );
}

export function ProductDetails({
  product: p,
  close,
}: {
  product: Product;
  close: () => void;
}) {
  const { t, category } = useSite();
  const ref = useRef<HTMLDialogElement>(null);
  const dragStart = useRef<number | null>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);

  function dismiss() {
    const dialog = ref.current;
    if (!dialog?.open) return;
    if (
      !window.matchMedia(
        "(max-width: 809px) and (prefers-reduced-motion: no-preference)",
      ).matches
    ) {
      dialog.close();
      return;
    }
    const slide = dialog.animate(
      [
        { transform: getComputedStyle(dialog).transform },
        { transform: "translateY(100%)" },
      ],
      { duration: 190, easing: "ease-in", fill: "forwards" },
    );
    slide.onfinish = () => dialog.close();
  }

  function finishDrag() {
    dragStart.current = null;
    ref.current?.style.removeProperty("transform");
  }

  const message =
    t(
      `Hello ${shop.name}, can you confirm the stock and price for `,
      "नमस्ते, क्या आप इसकी उपलब्धता और कीमत बता सकते हैं — ",
    ) +
    p.name +
    "?";
  return (
    <dialog
      className="product-details"
      ref={ref}
      onClose={close}
      aria-labelledby="product-name"
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <div className="sheet">
        <div className="sheet-header">
          <div
            className="sheet-grip"
            aria-hidden="true"
            onPointerDown={(event) => {
              if (!event.isPrimary || event.button !== 0) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              dragStart.current = event.clientY;
            }}
            onPointerMove={(event) => {
              if (
                !event.isPrimary ||
                dragStart.current === null ||
                !ref.current
              )
                return;
              const offset = Math.max(0, event.clientY - dragStart.current);
              ref.current.style.transform = `translateY(${offset}px)`;
            }}
            onPointerUp={(event) => {
              if (!event.isPrimary || dragStart.current === null) return;
              if (event.clientY - dragStart.current > 72) dismiss();
              finishDrag();
            }}
            onPointerCancel={finishDrag}
          />
          <button
            className="close"
            aria-label={t("Close", "बंद करें")}
            onClick={dismiss}
          >
            <X size={18} />
          </button>
          <span className="eyebrow">{category(p.slug)}</span>
        </div>
        {p.img && <img src={p.img} className="packshot" alt="" />}
        <h3 id="product-name" lang="en">
          {p.name}
        </h3>
        <ul className="lines">
          <li>
            {t("Price per pack", "प्रति पैक कीमत")}
            <strong>{price(p.price)}</strong>
          </li>
          {p.form && (
            <li>
              {t("Form", "प्रकार")}
              <strong>{p.form}</strong>
            </li>
          )}
          {p.strength && (
            <li>
              {t("Strength", "मात्रा")}
              <strong>{p.strength}</strong>
            </li>
          )}
          {p.pack && (
            <li>
              {t("Pack size", "पैक का आकार")}
              <strong>{p.pack}</strong>
            </li>
          )}
        </ul>
        <div className="preview">
          {p.rx
            ? t(
                "Bring your prescription. Our pharmacist will check it at the counter.",
                "अपना पर्चा साथ लाएँ। फ़ार्मासिस्ट काउंटर पर इसकी जाँच करेंगे।",
              )
            : p.ask
              ? t(
                  "Ask the pharmacist if you need a prescription for this product.",
                  "फ़ार्मासिस्ट से पूछें कि इस उत्पाद के लिए पर्चा ज़रूरी है या नहीं।",
                )
              : t(
                  "Available to buy at the shop. Please confirm stock before visiting.",
                  "दुकान पर खरीदें। आने से पहले स्टॉक की पुष्टि करें।",
                )}
        </div>
        <Action href={whatsapp(message)}>
          {t("Ask on WhatsApp", "WhatsApp पर पूछें")}
        </Action>
        <small>
          {t(
            "Your message opens in WhatsApp for you to review and send.",
            "WhatsApp में संदेश जाँचकर आप खुद भेज सकते हैं।",
          )}
        </small>
      </div>
    </dialog>
  );
}

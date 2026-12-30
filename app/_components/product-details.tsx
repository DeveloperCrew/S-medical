import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { type Product, price } from "../_data/catalogue";
import { shop } from "../_data/shop";
import { marathiForms } from "../_data/languages";
import { Action } from "./shared";
import { useSite } from "./site-context";

export function ProductDetails({
  product: p,
  close,
}: {
  product: Product;
  close: () => void;
}) {
  const { t, category, lang, whatsapp } = useSite();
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

  const message = t(
    `Hello ${shop.name}, can you confirm the stock and price for ${p.name}?`,
    `नमस्ते, क्या आप इसकी उपलब्धता और कीमत बता सकते हैं — ${p.name}?`,
    `नमस्कार ${shop.name}, ${p.name} उपलब्ध आहे का? त्याची किंमत सांगाल का?`,
  );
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
            aria-label={t("Close", "बंद करें", "बंद करा")}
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
            {t("Price per pack", "प्रति पैक कीमत", "प्रति पॅक किंमत")}
            <strong>{price(p.price)}</strong>
          </li>
          {p.form && (
            <li>
              {t("Form", "प्रकार", "प्रकार")}
              <strong>
                {lang === "mr" ? (marathiForms[p.form] ?? p.form) : p.form}
              </strong>
            </li>
          )}
          {p.strength && (
            <li>
              {t("Strength", "मात्रा", "औषधाची क्षमता")}
              <strong>{p.strength}</strong>
            </li>
          )}
          {p.pack && (
            <li>
              {t("Pack size", "पैक का आकार", "पॅकचे प्रमाण")}
              <strong>{p.pack}</strong>
            </li>
          )}
        </ul>
        <div className="preview">
          {p.rx
            ? t(
                "Bring your prescription. Our pharmacist will check it at the counter.",
                "अपना पर्चा साथ लाएँ। फ़ार्मासिस्ट काउंटर पर इसकी जाँच करेंगे।",
                "डॉक्टरांची चिठ्ठी सोबत आणा. आमचे फार्मासिस्ट ती काउंटरवर तपासतील.",
              )
            : p.ask
              ? t(
                  "Ask the pharmacist if you need a prescription for this product.",
                  "फ़ार्मासिस्ट से पूछें कि इस उत्पाद के लिए पर्चा ज़रूरी है या नहीं।",
                  "या उत्पादनासाठी डॉक्टरांची चिठ्ठी लागते का हे फार्मासिस्टना विचारा.",
                )
              : t(
                  "Available to buy at the shop. Please confirm stock before visiting.",
                  "दुकान पर खरीदें। आने से पहले स्टॉक की पुष्टि करें।",
                  "हे उत्पादन दुकानात खरेदी करता येते. येण्यापूर्वी साठा असल्याची खात्री करा.",
                )}
        </div>
        <Action href={whatsapp(message)}>
          {t("Ask on WhatsApp", "WhatsApp पर पूछें", "WhatsApp वर विचारा")}
        </Action>
        <small>
          {t(
            "Your message opens in WhatsApp for you to review and send.",
            "WhatsApp में संदेश जाँचकर आप खुद भेज सकते हैं।",
            "WhatsApp मध्ये संदेश उघडेल. तो तपासून मग पाठवा.",
          )}
        </small>
      </div>
    </dialog>
  );
}

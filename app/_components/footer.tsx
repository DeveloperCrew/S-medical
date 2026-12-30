import { Clock3, MapPin, MessageCircle } from "lucide-react";
import { shop } from "../_data/shop";
import { shortcuts } from "../_data/catalogue";
import { Brand, Status } from "./shared";
import { useSite } from "./site-context";

export function Footer() {
  const { t, whatsapp, productsUrl, category, home } = useSite();
  return (
    <footer className="dark">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Brand />
            <p>
              {t(
                "Your neighbourhood chemist in Lucknow",
                "लखनऊ में आपके पड़ोस की फ़ार्मेसी",
                "लखनौमधील तुमच्या परिसरातील औषधालय",
              )}
            </p>
          </div>
          <div>
            <small>{t("Products", "उत्पाद", "उत्पादने")}</small>
            {shortcuts.map((slug) => (
              <a key={slug} href={productsUrl(slug)}>
                {category(slug)}
              </a>
            ))}
            <a href={productsUrl()}>
              {t("All products", "सभी उत्पाद", "सर्व उत्पादने")}
            </a>
          </div>
          <div>
            <small>{shop.name}</small>
            <a href={home + "#about"}>
              {t("About us", "हमारे बारे में", "आमच्याबद्दल")}
            </a>
            <a href={home + "#steps"}>
              {t("How it works", "कैसे खरीदें", "खरेदी कशी करावी")}
            </a>
            <a href={home + "#licence"}>{t("Licences", "लाइसेंस", "परवाने")}</a>
            <a href={home + "#faq"}>{t("Questions", "सवाल", "प्रश्न")}</a>
          </div>
          <div>
            <small>{t("Contact", "संपर्क", "संपर्क")}</small>
            <a href={home + "#visit"}>
              <MapPin />
              {t("Aliganj, Lucknow", "अलीगंज, लखनऊ", "अलीगंज, लखनौ")}
            </a>
            <a href={home + "#visit"}>
              <Clock3 />
              <Status />
            </a>
            <a href={whatsapp()} target="_blank" rel="noopener noreferrer">
              <MessageCircle />
              WhatsApp
            </a>
            <a href={home + "#scan"}>
              {t(
                "WhatsApp QR code",
                "WhatsApp क्यूआर कोड",
                "WhatsApp क्यूआर कोड",
              )}
            </a>
            <a href="#top">{t("Back to top", "ऊपर जाएँ", "वर जा")}</a>
          </div>
        </div>
        <div className="fine">
          <span>© 2027 {shop.name}.</span>
          <span>
            {t(
              "designed and developed by",
              "डिज़ाइन और विकास –",
              "रचना आणि विकास",
            )}{" "}
            <a href="https://www.sozoq.in/">SOZOQ</a>.
          </span>
        </div>
      </div>
      <div className="wordmark" aria-hidden="true">
        {shop.name}
      </div>
    </footer>
  );
}

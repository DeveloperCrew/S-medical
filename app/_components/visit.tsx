import { Clock3, MapPin, MessageCircle, Plus } from "lucide-react";
import { shop, shortcuts, whatsapp } from "../_data/shop";
import { Action, Brand, Heading, Photo, Status, useSite } from "./shared";

export function Location() {
  const { t } = useSite();
  return (
    <section id="visit" className="wrap location">
      <Heading
        label={t("Visit us", "संपर्क")}
        title={t("Visit the pharmacy", "फ़ार्मेसी आएँ")}
      >
        <p>
          {t(
            "We’re in Aliganj, Lucknow. Message us for the exact shop location before you set out.",
            "हम अलीगंज, लखनऊ में हैं। आने से पहले दुकान का सही पता संदेश भेजकर पूछें।",
          )}
        </p>
      </Heading>
      <div className="location-grid">
        <a
          className="map"
          href={shop.map}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>
            {t("Aliganj", "अलीगंज")}
            <small>{t("Lucknow, Uttar Pradesh", "लखनऊ, उत्तर प्रदेश")}</small>
          </span>
          <span>
            <MapPin size={14} />
            {t("View area on Maps", "नक्शे पर इलाका देखें")}
          </span>
        </a>
        <div className="address">
          <span className="eyebrow">
            <Status />
          </span>
          <h3>{shop.name}</h3>
          <p>
            <Clock3 size={18} />
            <span>
              {t(
                "Monday to Saturday, 9 am to 10 pm",
                "सोमवार से शनिवार, सुबह 9 से रात 10 बजे तक",
              )}
              <br />
              {t("Sunday closed", "रविवार को बंद")}
            </span>
          </p>
          <p>
            <MessageCircle size={18} />
            WhatsApp +91 89288 84804
          </p>
          <div>
            <Action
              href={whatsapp(
                t(
                  "Hello, can you share the exact shop location?",
                  "कृपया दुकान का सही पता भेजें।",
                ),
              )}
            >
              {t("Ask for directions", "रास्ता पूछें")}
            </Action>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Questions() {
  const { t } = useSite();
  const questions = [
    [
      t("Do I need a prescription?", "क्या पर्चा ज़रूरी है?"),
      t(
        "For products marked “Prescription required”, yes. Bring it with you to the shop. Everyday items such as baby care, toothpaste and sanitary products do not need one.",
        "‘पर्चा ज़रूरी’ वाले उत्पादों के लिए पर्चा साथ लाएँ। शिशु देखभाल के सामान, टूथपेस्ट और सैनिटरी उत्पादों के लिए पर्चा नहीं चाहिए।",
      ),
    ],
    [
      t("Can I buy on this website?", "क्या मैं वेबसाइट से खरीद सकता हूँ?"),
      t(
        "No. The website shows our products and prices. You buy at the shop.",
        "नहीं। वेबसाइट पर उत्पाद और कीमतें देखें और दुकान पर खरीदें।",
      ),
    ],
    [
      t(
        "What if a medicine is not listed?",
        "दवा सूची में नहीं है तो क्या करें?",
      ),
      t(
        "We may have more products on the shelf. Message us with the name and we’ll check.",
        "दवा का नाम संदेश में भेजें। हम दुकान पर देख कर बताएँगे।",
      ),
    ],
    [
      t("Can I return a product?", "क्या मैं सामान लौटा सकता हूँ?"),
      t(
        "If something is wrong, damaged or expired, contact the shop as soon as possible to discuss a return.",
        "गलत, खराब या एक्सपायर उत्पाद के लिए जल्द से जल्द दुकान से संपर्क करें।",
      ),
    ],
    [
      t("How is my message used?", "मेरे संदेश का उपयोग कैसे होगा?"),
      t(
        "We only use your message to reply to your enquiry. WhatsApp opens separately and you choose whether to send the message.",
        "आपके संदेश का उपयोग केवल जवाब देने के लिए होता है। WhatsApp अलग से खुलेगा और आप खुद संदेश भेजने का निर्णय लेंगे।",
      ),
    ],
  ];
  return (
    <section className="wrap space faq" id="faq">
      <div>
        <Heading
          label={t("FAQs", "सवाल")}
          title={t("Common questions", "आम सवाल")}
        />
        <div className="contact-card">
          <Photo name="frontdesk" />
          <div>
            <h3>{t("Still have a question?", "कुछ और पूछना है?")}</h3>
            <p>
              {t(
                "Ask us about a product or price before you visit.",
                "आने से पहले उत्पाद या कीमत के बारे में पूछें।",
              )}
            </p>
            <Action href={whatsapp()}>WhatsApp</Action>
          </div>
        </div>
      </div>
      <div className="questions">
        {questions.map(([q, a]) => (
          <details key={q} name="faq">
            <summary>
              {q}
              <span className="arrow">
                <Plus size={19} />
              </span>
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Licence() {
  const { t } = useSite();
  return (
    <section id="licence" className="wrap">
      <div className="closing dark">
        <div className="message">
          <Photo name="closing" />
          <div>
            <span className="eyebrow">{t("Licences", "लाइसेंस")}</span>
            <h2>
              {t(
                "Pharmacy licences and registration",
                "फ़ार्मेसी के लाइसेंस और पंजीकरण",
              )}
            </h2>
            <p>
              {t(
                "Ask at the counter to see the shop’s current certificates and pharmacist registration.",
                "मौजूदा प्रमाणपत्र और फ़ार्मासिस्ट का पंजीकरण देखने के लिए काउंटर पर पूछें।",
              )}
            </p>
          </div>
        </div>
        <div className="licence-card">
          <div className="licence-heading">
            <h3>{shop.name}</h3>
          </div>
          <dl>
            <div>
              <dt>{t("Retail drug licences", "खुदरा दवा लाइसेंस")}</dt>
              <dd>{t("Form 20 and Form 21", "फ़ॉर्म 20 और फ़ॉर्म 21")}</dd>
            </div>
            <div>
              <dt>{t("Tax registration", "कर पंजीकरण")}</dt>
              <dd>GST</dd>
            </div>
            <div>
              <dt>{t("Food registration", "खाद्य पंजीकरण")}</dt>
              <dd>FSSAI</dd>
            </div>
            <div>
              <dt>{t("Pharmacist registration", "फ़ार्मासिस्ट का पंजीकरण")}</dt>
              <dd>
                {t(
                  "Uttar Pradesh Pharmacy Council",
                  "उत्तर प्रदेश फ़ार्मेसी काउंसिल",
                )}
              </dd>
            </div>
          </dl>
          <small>
            {t(
              "Contact the shop for registration numbers and validity dates.",
              "पंजीकरण संख्या और वैधता की तारीखों के लिए दुकान से संपर्क करें।",
            )}
          </small>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { t, productsUrl, category, home } = useSite();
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
              )}
            </p>
          </div>
          <div>
            <small>{t("Products", "उत्पाद")}</small>
            {shortcuts.map((slug) => (
              <a key={slug} href={productsUrl(slug)}>
                {category(slug)}
              </a>
            ))}
            <a href={productsUrl()}>{t("All products", "सभी उत्पाद")}</a>
          </div>
          <div>
            <small>{shop.name}</small>
            <a href={home + "#about"}>{t("About us", "हमारे बारे में")}</a>
            <a href={home + "#steps"}>{t("How it works", "कैसे खरीदें")}</a>
            <a href={home + "#licence"}>{t("Licences", "लाइसेंस")}</a>
            <a href={home + "#faq"}>{t("Questions", "सवाल")}</a>
          </div>
          <div>
            <small>{t("Contact", "संपर्क")}</small>
            <a href={home + "#visit"}>
              <MapPin />
              {t("Aliganj, Lucknow", "अलीगंज, लखनऊ")}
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
              {t("WhatsApp QR code", "WhatsApp क्यूआर कोड")}
            </a>
            <a href="#top">{t("Back to top", "ऊपर जाएँ")}</a>
          </div>
        </div>
        <div className="fine">
          <span>© 2027 {shop.name}.</span>
          <span>
            {t("designed and developed by", "डिज़ाइन और विकास –")}{" "}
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

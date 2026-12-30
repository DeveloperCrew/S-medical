"use client";
import { Clock3, FileText, Store, ArrowRight } from "lucide-react";
import { categories, products } from "../_data/catalogue";
import { shop } from "../_data/shop";
import { Action, Heading, Photo, Status } from "./shared";
import { useSite } from "./site-context";
import { HeroProducts } from "./hero-products";
import { Essentials } from "./essentials";
import { Location, Questions, Licence } from "./visit";

export function HomeContent() {
  return (
    <>
      <Hero />
      <About />
      <WhatsAppPanel />
      <Essentials />
      <Steps />
      <Location />
      <Questions />
      <Licence />
    </>
  );
}

function Hero() {
  const { t, whatsapp, productsUrl } = useSite();
  return (
    <section className="hero">
      <div className="wrap hero-layout">
        <div className="hero-content">
          <h1>
            {t("See what your local", "अपनी फ़ार्मेसी के", "आपल्या औषधालयात")}
            <br />
            {t("pharmacy stocks", "उत्पाद देखें", "काय मिळते ते पहा")}
          </h1>
          <p>
            {t(
              "Look up medicines, baby care and everyday essentials before you visit.",
              "आने से पहले दवाओं, शिशु देखभाल और रोज़मर्रा के सामान की कीमतें देखें।",
              "भेट देण्यापूर्वी औषधे, बाळाच्या काळजीसाठी लागणाऱ्या वस्तू आणि रोजच्या गरजेच्या वस्तू पहा.",
            )}
          </p>
          <div className="hero-actions">
            <a className="view-products" href={productsUrl()}>
              {t("View products", "उत्पाद देखें", "उत्पादने पहा")}
            </a>
            <a href={whatsapp()} target="_blank" rel="noopener noreferrer">
              {t("Ask on WhatsApp", "WhatsApp पर पूछें", "WhatsApp वर विचारा")}
            </a>
          </div>
        </div>
        <div className="hero-products">
          <HeroProducts />
        </div>
      </div>
    </section>
  );
}

function About() {
  const { t } = useSite();
  return (
    <section id="about" className="wrap space intro">
      <Heading
        label={shop.name + " · " + t("Aliganj", "अलीगंज", "अलीगंज")}
        title={t(
          "Your neighbourhood chemist in Lucknow",
          "लखनऊ में आपके पड़ोस की फ़ार्मेसी",
          "लखनौमधील तुमच्या परिसरातील औषधालय",
        )}
      >
        <p>
          {t(
            "Look up products and prices before you visit. If you’re unsure about something, ask us on WhatsApp.",
            "आने से पहले उत्पाद और कीमतें देखें। कोई सवाल हो तो WhatsApp पर पूछें।",
            "दुकानात येण्यापूर्वी उत्पादने आणि त्यांच्या किमती पहा. काही शंका असल्यास आम्हाला WhatsApp वर विचारा.",
          )}
        </p>
      </Heading>
      <div className="feature">
        <Photo name="team" />
        <div className="claims">
          <article>
            <span className="chip">
              <Clock3 />
              <Status />
            </span>
            <h3>{t("Visit the shop", "दुकान पर आएँ", "दुकानाला भेट द्या")}</h3>
            <p>
              {t(
                "Monday to Saturday, 9 am to 10 pm",
                "सोमवार से शनिवार, सुबह 9 से रात 10 बजे तक",
                "सोमवार ते शनिवार, सकाळी 9 ते रात्री 10",
              )}
              <br />
              {t("Closed on Sunday", "रविवार को बंद", "रविवारी बंद")}
            </p>
          </article>
          <article>
            <span className="chip">
              <FileText />
              {t("Prescriptions", "डॉक्टर का पर्चा", "डॉक्टरांची चिठ्ठी")}
            </span>
            <h3>
              {t("Prescriptions checked", "पर्चे की जाँच", "चिठ्ठीची तपासणी")}
            </h3>
            <p>
              {t(
                "Our pharmacist checks your prescription before handing over your medicine.",
                "हमारे फ़ार्मासिस्ट दवा देने से पहले आपके पर्चे की जाँच करते हैं।",
                "औषध देण्यापूर्वी आमचे फार्मासिस्ट डॉक्टरांची चिठ्ठी तपासतात.",
              )}
            </p>
          </article>
          <article>
            <span className="chip">
              <Store />
              {t("At the counter", "काउंटर पर", "काउंटरवर")}
            </span>
            <h3>
              {t("Buy at the shop", "दुकान पर खरीदें", "दुकानात खरेदी करा")}
            </h3>
            <p>
              {t(
                "Check availability on WhatsApp, then collect your products and pay in person.",
                "WhatsApp पर स्टॉक पूछें, फिर दुकान से सामान लें और भुगतान करें।",
                "WhatsApp वर उपलब्धता तपासा. मग दुकानात येऊन वस्तू घ्या आणि पैसे द्या.",
              )}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function WhatsAppPanel() {
  const { t, lang, whatsapp } = useSite();
  return (
    <section
      id="scan"
      className="rate-panel dark space"
      aria-labelledby="scan-title"
    >
      <div className="wrap scan">
        <img
          src={`/images/whatsapp${lang === "mr" ? "-mr" : ""}.svg?v=${shop.whatsapp}`}
          width="216"
          height="216"
          alt={`${shop.name} ${t("WhatsApp QR code", "WhatsApp क्यूआर कोड", "WhatsApp क्यूआर कोड")}`}
        />
        <div>
          <h2 id="scan-title">
            {t(
              "Scan to chat on WhatsApp",
              "WhatsApp पर चैट करने के लिए स्कैन करें",
              "WhatsApp वर बोलण्यासाठी स्कॅन करा",
            )}
          </h2>
          <ol>
            <li>
              {t(
                "Open your phone camera and point it at the code",
                "फ़ोन का कैमरा खोलें और कोड स्कैन करें",
                "फोनचा कॅमेरा उघडा आणि कोडवर धरा",
              )}
            </li>
            <li>
              {t(
                "Type the name of the product you need",
                "जिस उत्पाद की ज़रूरत है उसका नाम लिखें",
                "हवे असलेले उत्पादन कोणते ते लिहा",
              )}
            </li>
            <li>
              {t(
                "The shop replies with stock and price",
                "दुकान से उपलब्धता और कीमत के बारे में जवाब मिलेगा",
                "आम्ही उपलब्धता आणि किंमत कळवू",
              )}
            </li>
          </ol>
          <a
            className="scan-link"
            href={whatsapp(
              lang === "mr"
                ? undefined
                : "Hello " + shop.name + ", I have a question:\n",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3.5 20.5 4.8 16A8.7 8.7 0 1 1 8.2 19.3z" />
              <path d="M9 8.2c-.6.7-.7 1.8.5 3.6 1.3 1.9 3 3 4.4 3.2 1 .1 1.9-.6 2-1.6l-2.2-1.1-.9 1c-1.2-.5-2-1.4-2.5-2.5l.9-.9L10.3 8z" />
            </svg>
            {t("Open WhatsApp", "WhatsApp खोलें", "WhatsApp उघडा")}
          </a>
          <p>
            {t(
              "Your message is used only to answer you. See our ",
              "आपके संदेश का उपयोग केवल जवाब देने के लिए होता है। हमारी ",
              "तुमचा संदेश फक्त तुमच्या प्रश्नाचे उत्तर देण्यासाठी वापरला जातो. आमचे ",
            )}
            <a
              href={
                "https://sehatwellpharmacy.asynk.in/privacy.html" +
                (lang !== "en" ? "?lang=" + lang : "")
              }
            >
              {t("privacy notice", "गोपनीयता सूचना", "गोपनीयता धोरण")}
            </a>
            {t(".", " देखें।", " पहा.")}
          </p>
        </div>
      </div>
    </section>
  );
}

function Steps() {
  const { t, whatsapp, productsUrl } = useSite();
  const steps = [
    [
      t("Find your product", "उत्पाद ढूँढें", "उत्पादन शोधा"),
      t(
        "Search by name or browse " + categories.length + " categories.",
        "नाम से खोजें या " + categories.length + " श्रेणियाँ देखें।",
        `नावाने शोधा किंवा उत्पादनांचे ${categories.length} प्रकार पहा.`,
      ),
    ],
    [
      t("Ask if unsure", "कोई सवाल है?", "शंका असल्यास विचारा"),
      t(
        "Message us to check the price and stock before you come.",
        "आने से पहले संदेश भेजकर कीमत और स्टॉक पूछें।",
        "येण्यापूर्वी किंमत आणि उपलब्धता तपासण्यासाठी आम्हाला संदेश पाठवा.",
      ),
    ],
    [
      t("Bring your prescription", "पर्चा साथ लाएँ", "डॉक्टरांची चिठ्ठी आणा"),
      t(
        "Look for the prescription label in the catalogue. Bring your doctor’s prescription for these products.",
        "सूची में ‘पर्चा ज़रूरी’ वाले उत्पादों के लिए डॉक्टर का पर्चा लाएँ।",
        "यादीत डॉक्टरांची चिठ्ठी आवश्यक असल्याची खूण पहा. अशा उत्पादनांसाठी चिठ्ठी सोबत आणा.",
      ),
    ],
    [
      t("Buy at the counter", "काउंटर पर खरीदें", "काउंटरवर खरेदी करा"),
      t(
        "Pay at the shop and take your bill with you.",
        "दुकान पर भुगतान करें और बिल साथ ले जाएँ।",
        "दुकानात पैसे द्या आणि पावती घ्या.",
      ),
    ],
  ];
  return (
    <section className="wrap" id="steps">
      <div className="panel visit-panel">
        <Heading
          label={t("Before you visit", "आने से पहले", "भेट देण्यापूर्वी")}
          title={t("How it works", "कैसे खरीदें", "खरेदी कशी करावी")}
        >
          <Action href={whatsapp()}>
            {t("Ask on WhatsApp", "WhatsApp पर पूछें", "WhatsApp वर विचारा")}
          </Action>
        </Heading>
        <div className="visit-grid">
          <div className="visit-photo">
            <Photo name="visit" />
          </div>
          <ol className="inset">
            {steps.map(([title, text], i) => (
              <li key={title}>
                <span>{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  {i === 0 && (
                    <a className="text-link" href={productsUrl()}>
                      {products.length} {t("products", "उत्पाद", "उत्पादने")}
                      <ArrowRight size={16} />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

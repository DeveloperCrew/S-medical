"use client";

import { useState } from "react";
import { Clock3, FileText, Store, ArrowRight } from "lucide-react";
import {
  categories,
  products,
  shop,
  whatsapp,
  type Product,
} from "../_data/shop";
import { Action, Heading, Photo, SiteContext, Status, useSite } from "./shared";
import { Header, Hero } from "./header";
import { Essentials, ProductDetails } from "./catalogue";
import { Location, Questions, Licence, Footer } from "./visit";

function About() {
  const { t } = useSite();
  return (
    <section id="about" className="wrap space intro">
      <Heading
        label={shop.name + " · " + t("Aliganj", "अलीगंज")}
        title={t(
          "Your neighbourhood chemist in Lucknow",
          "लखनऊ में आपके पड़ोस की फ़ार्मेसी",
        )}
      >
        <p>
          {t(
            "Look up products and prices before you visit. If you’re unsure about something, ask us on WhatsApp.",
            "आने से पहले उत्पाद और कीमतें देखें। कोई सवाल हो तो WhatsApp पर पूछें।",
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
            <h3>{t("Visit the shop", "दुकान पर आएँ")}</h3>
            <p>
              {t(
                "Monday to Saturday, 9 am to 10 pm",
                "सोमवार से शनिवार, सुबह 9 से रात 10 बजे तक",
              )}
              <br />
              {t("Closed on Sunday", "रविवार को बंद")}
            </p>
          </article>
          <article>
            <span className="chip">
              <FileText />
              {t("Prescriptions", "डॉक्टर का पर्चा")}
            </span>
            <h3>{t("Prescriptions checked", "पर्चे की जाँच")}</h3>
            <p>
              {t(
                "Our pharmacist checks your prescription before handing over your medicine.",
                "हमारे फ़ार्मासिस्ट दवा देने से पहले आपके पर्चे की जाँच करते हैं।",
              )}
            </p>
          </article>
          <article>
            <span className="chip">
              <Store />
              {t("At the counter", "काउंटर पर")}
            </span>
            <h3>{t("Buy at the shop", "दुकान पर खरीदें")}</h3>
            <p>
              {t(
                "Check availability on WhatsApp, then collect your products and pay in person.",
                "WhatsApp पर स्टॉक पूछें, फिर दुकान से सामान लें और भुगतान करें।",
              )}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function WhatsAppPanel() {
  const { t, hindi } = useSite();
  return (
    <section
      id="scan"
      className="rate-panel dark space"
      aria-labelledby="scan-title"
    >
      <div className="wrap scan">
        <img
          src="/images/whatsapp.svg"
          width="216"
          height="216"
          alt={`${shop.name} ${t("WhatsApp QR code", "WhatsApp क्यूआर कोड")}`}
        />
        <div>
          <h2 id="scan-title">
            {t(
              "Scan to chat on WhatsApp",
              "WhatsApp पर चैट करने के लिए स्कैन करें",
            )}
          </h2>
          <ol>
            <li>
              {t(
                "Open your phone camera and point it at the code",
                "फ़ोन का कैमरा खोलें और कोड स्कैन करें",
              )}
            </li>
            <li>
              {t(
                "Type the name of the product you need",
                "जिस उत्पाद की ज़रूरत है उसका नाम लिखें",
              )}
            </li>
            <li>
              {t(
                "The shop replies with stock and price",
                "दुकान से उपलब्धता और कीमत के बारे में जवाब मिलेगा",
              )}
            </li>
          </ol>
          <a
            className="scan-link"
            href={whatsapp("Hello " + shop.name + ", I have a question:\n")}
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
            {t("Open WhatsApp", "WhatsApp खोलें")}
          </a>
          <p>
            {t(
              "Your message is used only to answer you. See our ",
              "आपके संदेश का उपयोग केवल जवाब देने के लिए होता है। हमारी ",
            )}
            <a
              href={
                "https://sehatwellpharmacy.asynk.in/privacy.html" +
                (hindi ? "?lang=hi" : "")
              }
            >
              {t("privacy notice", "गोपनीयता सूचना")}
            </a>
            {t(".", " देखें।")}
          </p>
        </div>
      </div>
    </section>
  );
}

function Steps() {
  const { t, productsUrl } = useSite();
  const steps = [
    [
      t("Find your product", "उत्पाद ढूँढें"),
      t(
        "Search by name or browse " + categories.length + " categories.",
        "नाम से खोजें या " + categories.length + " श्रेणियाँ देखें।",
      ),
    ],
    [
      t("Ask if unsure", "कोई सवाल है?"),
      t(
        "Message us to check the price and stock before you come.",
        "आने से पहले संदेश भेजकर कीमत और स्टॉक पूछें।",
      ),
    ],
    [
      t("Bring your prescription", "पर्चा साथ लाएँ"),
      t(
        "Look for the prescription label in the catalogue. Bring your doctor’s prescription for these products.",
        "सूची में ‘पर्चा ज़रूरी’ वाले उत्पादों के लिए डॉक्टर का पर्चा लाएँ।",
      ),
    ],
    [
      t("Buy at the counter", "काउंटर पर खरीदें"),
      t(
        "Pay at the shop and take your bill with you.",
        "दुकान पर भुगतान करें और बिल साथ ले जाएँ।",
      ),
    ],
  ];
  return (
    <section className="wrap" id="steps">
      <div className="panel visit-panel">
        <Heading
          label={t("Before you visit", "आने से पहले")}
          title={t("How it works", "कैसे खरीदें")}
        >
          <Action href={whatsapp()}>
            {t("Ask on WhatsApp", "WhatsApp पर पूछें")}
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
                      {products.length} {t("products", "उत्पाद")}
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

export function Pharmacy({
  hindi,
  children,
}: {
  hindi: boolean;
  children?: React.ReactNode;
}) {
  const [product, setProduct] = useState<Product | null>(null);
  return (
    <SiteContext.Provider
      value={{ hindi, isCatalogue: !!children, inspect: setProduct }}
    >
      <div id="top" lang={hindi ? "hi" : "en"}>
        <Header />
        <main>
          {children ?? (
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
          )}
        </main>
        <Footer />
        {product && (
          <ProductDetails product={product} close={() => setProduct(null)} />
        )}
      </div>
    </SiteContext.Provider>
  );
}

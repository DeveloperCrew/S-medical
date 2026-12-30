import { Clock3, MapPin, MessageCircle, Plus } from "lucide-react";
import { shop } from "../_data/shop";
import { Action, Heading, Photo, Status } from "./shared";

import { useSite } from "./site-context";

export function Location() {
  const { t, whatsapp } = useSite();
  return (
    <section id="visit" className="wrap location">
      <Heading
        label={t("Visit us", "संपर्क", "भेट द्या")}
        title={t("Visit the pharmacy", "फ़ार्मेसी आएँ", "औषधालयाला भेट द्या")}
      >
        <p>
          {t(
            "We’re in Aliganj, Lucknow. Message us for the exact shop location before you set out.",
            "हम अलीगंज, लखनऊ में हैं। आने से पहले दुकान का सही पता संदेश भेजकर पूछें।",
            "आमचे दुकान लखनौमधील अलीगंज येथे आहे. निघण्यापूर्वी नेमका पत्ता जाणून घेण्यासाठी आम्हाला संदेश पाठवा.",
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
            {t("Aliganj", "अलीगंज", "अलीगंज")}
            <small>
              {t(
                "Lucknow, Uttar Pradesh",
                "लखनऊ, उत्तर प्रदेश",
                "लखनौ, उत्तर प्रदेश",
              )}
            </small>
          </span>
          <span>
            <MapPin size={14} />
            {t(
              "View area on Maps",
              "नक्शे पर इलाका देखें",
              "नकाशावर परिसर पहा",
            )}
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
                "सोमवार ते शनिवार, सकाळी 9 ते रात्री 10",
              )}
              <br />
              {t("Sunday closed", "रविवार को बंद", "रविवारी बंद")}
            </span>
          </p>
          <p>
            <MessageCircle size={18} />
            WhatsApp +
            {shop.whatsapp.replace(/^(\d{2})(\d{5})(\d{5})$/, "$1 $2 $3")}
          </p>
          <div>
            <Action
              href={whatsapp(
                t(
                  "Hello, can you share the exact shop location?",
                  "कृपया दुकान का सही पता भेजें।",
                  "नमस्कार, दुकानाचा नेमका पत्ता सांगाल का?",
                ),
              )}
            >
              {t("Ask for directions", "रास्ता पूछें", "रस्ता विचारा")}
            </Action>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Questions() {
  const { t, whatsapp } = useSite();
  const questions = [
    [
      t(
        "Do I need a prescription?",
        "क्या पर्चा ज़रूरी है?",
        "मला डॉक्टरांची चिठ्ठी लागेल का?",
      ),
      t(
        "For products marked “Prescription required”, yes. Bring it with you to the shop. Everyday items such as baby care, toothpaste and sanitary products do not need one.",
        "‘पर्चा ज़रूरी’ वाले उत्पादों के लिए पर्चा साथ लाएँ। शिशु देखभाल के सामान, टूथपेस्ट और सैनिटरी उत्पादों के लिए पर्चा नहीं चाहिए।",
        "‘डॉक्टरांची चिठ्ठी आवश्यक’ अशी खूण असलेल्या उत्पादनांसाठी चिठ्ठी सोबत आणा. बाळाच्या काळजीसाठी लागणाऱ्या वस्तू, टूथपेस्ट आणि स्वच्छतेच्या वस्तूंसाठी ती लागत नाही.",
      ),
    ],
    [
      t(
        "Can I buy on this website?",
        "क्या मैं वेबसाइट से खरीद सकता हूँ?",
        "या वेबसाइटवर खरेदी करता येते का?",
      ),
      t(
        "No. The website shows our products and prices. You buy at the shop.",
        "नहीं। वेबसाइट पर उत्पाद और कीमतें देखें और दुकान पर खरीदें।",
        "नाही. वेबसाइटवर उत्पादने आणि त्यांच्या किमती पाहता येतात. खरेदी दुकानात करता येते.",
      ),
    ],
    [
      t(
        "What if a medicine is not listed?",
        "दवा सूची में नहीं है तो क्या करें?",
        "औषध यादीत दिसत नसेल तर काय करावे?",
      ),
      t(
        "We may have more products on the shelf. Message us with the name and we’ll check.",
        "दवा का नाम संदेश में भेजें। हम दुकान पर देख कर बताएँगे।",
        "दुकानात आणखी उत्पादने असू शकतात. औषधाचे नाव पाठवा, आम्ही तपासून सांगू.",
      ),
    ],
    [
      t(
        "Can I return a product?",
        "क्या मैं सामान लौटा सकता हूँ?",
        "उत्पादन परत करता येते का?",
      ),
      t(
        "If something is wrong, damaged or expired, contact the shop as soon as possible to discuss a return.",
        "गलत, खराब या एक्सपायर उत्पाद के लिए जल्द से जल्द दुकान से संपर्क करें।",
        "चुकीचे, खराब किंवा मुदत संपलेले उत्पादन मिळाल्यास ते परत करण्याबाबत लवकरात लवकर दुकानाशी संपर्क साधा.",
      ),
    ],
    [
      t(
        "How is my message used?",
        "मेरे संदेश का उपयोग कैसे होगा?",
        "माझा संदेश कशासाठी वापरला जातो?",
      ),
      t(
        "We only use your message to reply to your enquiry. WhatsApp opens separately and you choose whether to send the message.",
        "आपके संदेश का उपयोग केवल जवाब देने के लिए होता है। WhatsApp अलग से खुलेगा और आप खुद संदेश भेजने का निर्णय लेंगे।",
        "तुमच्या चौकशीला उत्तर देण्यासाठीच आम्ही संदेश वापरतो. WhatsApp वेगळे उघडते आणि संदेश पाठवायचा की नाही हे तुम्ही ठरवता.",
      ),
    ],
  ];
  return (
    <section className="wrap space faq" id="faq">
      <div>
        <Heading
          label={t("FAQs", "सवाल", "प्रश्नोत्तरे")}
          title={t(
            "Common questions",
            "आम सवाल",
            "नेहमी विचारले जाणारे प्रश्न",
          )}
        />
        <div className="contact-card">
          <Photo name="frontdesk" />
          <div>
            <h3>
              {t(
                "Still have a question?",
                "कुछ और पूछना है?",
                "आणखी काही विचारायचे आहे का?",
              )}
            </h3>
            <p>
              {t(
                "Ask us about a product or price before you visit.",
                "आने से पहले उत्पाद या कीमत के बारे में पूछें।",
                "भेट देण्यापूर्वी उत्पादनाबद्दल किंवा किमतीबद्दल आम्हाला विचारा.",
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
            <span className="eyebrow">
              {t("Licences", "लाइसेंस", "परवाने")}
            </span>
            <h2>
              {t(
                "Pharmacy licences and registration",
                "फ़ार्मेसी के लाइसेंस और पंजीकरण",
                "औषधालयाचे परवाने आणि नोंदणी",
              )}
            </h2>
            <p>
              {t(
                "Ask at the counter to see the shop’s current certificates and pharmacist registration.",
                "मौजूदा प्रमाणपत्र और फ़ार्मासिस्ट का पंजीकरण देखने के लिए काउंटर पर पूछें।",
                "दुकानाची सध्याची प्रमाणपत्रे आणि फार्मासिस्टची नोंदणी पाहण्यासाठी काउंटरवर विचारा.",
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
              <dt>
                {t(
                  "Retail drug licences",
                  "खुदरा दवा लाइसेंस",
                  "किरकोळ औषध विक्री परवाने",
                )}
              </dt>
              <dd>
                {t(
                  "Form 20 and Form 21",
                  "फ़ॉर्म 20 और फ़ॉर्म 21",
                  "नमुना 20 आणि नमुना 21",
                )}
              </dd>
            </div>
            <div>
              <dt>{t("Tax registration", "कर पंजीकरण", "कर नोंदणी")}</dt>
              <dd>GST</dd>
            </div>
            <div>
              <dt>
                {t("Food registration", "खाद्य पंजीकरण", "अन्न व्यवसाय नोंदणी")}
              </dt>
              <dd>FSSAI</dd>
            </div>
            <div>
              <dt>
                {t(
                  "Pharmacist registration",
                  "फ़ार्मासिस्ट का पंजीकरण",
                  "फार्मासिस्ट नोंदणी",
                )}
              </dt>
              <dd>
                {t(
                  "Uttar Pradesh Pharmacy Council",
                  "उत्तर प्रदेश फ़ार्मेसी काउंसिल",
                  "उत्तर प्रदेश फार्मसी परिषद",
                )}
              </dd>
            </div>
          </dl>
          <small>
            {t(
              "Contact the shop for registration numbers and validity dates.",
              "पंजीकरण संख्या और वैधता की तारीखों के लिए दुकान से संपर्क करें।",
              "नोंदणी क्रमांक आणि वैधतेच्या तारखांसाठी दुकानाशी संपर्क साधा.",
            )}
          </small>
        </div>
      </div>
    </section>
  );
}

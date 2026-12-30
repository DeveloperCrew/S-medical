export const languages = { en: "English", hi: "हिन्दी", mr: "मराठी" };
export type Language = keyof typeof languages;
export function languageOf(value: unknown): Language {
  return value === "hi" || value === "mr" ? value : "en";
}

const hindiNames: Record<string, string> = {
  "Prescription medicine": "पर्चे वाली दवाएँ",
  Medicines: "दवाएँ",
  "OTC and pain relief": "ओटीसी और दर्द से राहत",
  "Personal care": "व्यक्तिगत देखभाल",
  "Kids nutrition": "बच्चों का पोषण",
  Diapers: "डायपर",
  "Sanitary hygiene": "माहवारी में स्वच्छता",
  "Drops and syrups": "ड्रॉप्स और सिरप",
  "Baby care": "शिशु देखभाल",
  "Creams and ointments": "क्रीम और मलहम",
  "Health supplements": "पोषण पूरक",
  "Oral care": "दाँतों की देखभाल",
  "Sexual wellness": "यौन स्वास्थ्य",
  "Health and hygiene": "स्वास्थ्य और स्वच्छता",
  "Skin infections": "त्वचा संक्रमण",
  "Monitoring equipment": "जाँच के उपकरण",
  "Bowel conditions": "आंतों की समस्याएँ",
  "Uterus conditions": "गर्भाशय की समस्याएँ",
  "Ulcer, reflux and gas": "अल्सर, एसिडिटी और गैस",
  "Body aids": "सहायक उपकरण",
  "Cold drinks and juices": "ठंडे पेय और जूस",
  "Home care": "घर की देखभाल",
  "Other devices and equipment": "अन्य उपकरण",
  "Surgical items": "सर्जिकल सामान",
};

const marathiNames: Record<string, string> = {
  "Prescription medicine": "चिठ्ठीवर मिळणारी औषधे",
  Medicines: "औषधे",
  "OTC and pain relief": "विनाचिठ्ठी मिळणारी औषधे आणि वेदनाशामके",
  "Personal care": "वैयक्तिक काळजी",
  "Kids nutrition": "मुलांचे पोषण",
  Diapers: "डायपर",
  "Sanitary hygiene": "मासिक पाळीतील स्वच्छता",
  "Drops and syrups": "थेंब आणि सिरप",
  "Baby care": "बाळाची काळजी",
  "Creams and ointments": "क्रीम आणि मलमे",
  "Health supplements": "पूरक आहार",
  "Oral care": "दातांची आणि तोंडाची काळजी",
  "Sexual wellness": "लैंगिक आरोग्य",
  "Health and hygiene": "आरोग्य आणि स्वच्छता",
  "Skin infections": "त्वचेचे संसर्ग",
  "Monitoring equipment": "तपासणीची उपकरणे",
  "Bowel conditions": "आतड्यांचे विकार",
  "Uterus conditions": "गर्भाशयाचे विकार",
  "Ulcer, reflux and gas": "अल्सर, आम्लपित्त आणि गॅस",
  "Body aids": "सहाय्यक साधने",
  "Cold drinks and juices": "शीतपेये आणि फळांचे रस",
  "Home care": "घराची देखभाल",
  "Other devices and equipment": "इतर साधने आणि उपकरणे",
  "Surgical items": "शस्त्रक्रियेचे साहित्य",
};
export function marathiCategory(name: string) {
  return marathiNames[name] || name;
}
export const marathiForms: Record<string, string> = {
  Tablet: "गोळी",
  Emulsion: "इमल्शन",
  Capsule: "कॅप्सूल",
  Drop: "थेंब",
  "Eye Drop": "डोळ्यांत घालायचे थेंब",
  Cream: "क्रीम",
  Liquid: "द्रव",
  Injection: "इंजेक्शन",
  Gel: "जेल",
  Syrup: "सिरप",
  "Ear Drop": "कानात घालायचे थेंब",
  Inhaler: "इनहेलर",
  Suspension: "सस्पेन्शन",
  Spray: "स्प्रे",
  Lotion: "लोशन",
  Oil: "तेल",
  Powder: "पावडर",
  Shampoo: "शॅम्पू",
  Soap: "साबण",
  Ointment: "मलम",
  Toothpaste: "टूथपेस्ट",
  Pants: "पँट्स",
  Mouthwash: "माउथवॉश",
  Sachet: "पुडी",
  Respules: "रेस्प्युल्स",
};

export function hindiCategory(name: string) {
  return hindiNames[name] || name;
}

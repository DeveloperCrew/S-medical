import catalog from "./catalog.json";

export const shop = {
  name: "Sanjeevini",
  whatsapp: "918928884804",
  map: "https://www.google.com/maps/search/?api=1&query=Aliganj%2C+Lucknow%2C+Uttar+Pradesh",
};

export type Product = {
  id: string;
  name: string;
  price: number;
  cat: string;
  slug: string;
  rx?: boolean;
  ask?: boolean;
  pack?: string;
  strength?: string;
  form?: string;
  img?: string;
};

export const { categories, lists } = catalog;
export const products: Product[] = catalog.products;
export const byId = new Map(products.map((p) => [p.id, p]));
export const shortcuts = [
  "all-medicines",
  "otc-and-pain-relief",
  "baby-care",
  "diapers",
  "kids-nutrition",
  "personal-care",
  "oral-care",
];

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

export function hindiCategory(name: string) {
  return hindiNames[name] || name;
}

export function price(amount: number) {
  return (
    "₹" +
    amount.toLocaleString("en-IN", {
      minimumFractionDigits: amount % 1 ? 2 : 0,
      maximumFractionDigits: 2,
    })
  );
}

export function whatsapp(
  message = "Hello " + shop.name + ", I have a question.",
) {
  return (
    "https://wa.me/" + shop.whatsapp + "?text=" + encodeURIComponent(message)
  );
}

const indiaTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  weekday: "short",
  hour: "2-digit",
  hourCycle: "h23",
});

export function openingStatus(now: Date) {
  const parts = indiaTime.formatToParts(now);
  const day = parts.find((p) => p.type === "weekday")?.value;
  const hour = Number(parts.find((p) => p.type === "hour")?.value);
  if (day !== "Sun" && hour >= 9 && hour < 22)
    return ["Open until 10 pm", "रात 10 बजे तक खुला है"];
  if (day !== "Sun" && hour < 9)
    return ["Opens today at 9 am", "आज सुबह 9 बजे खुलेगा"];
  if (day === "Sat")
    return ["Opens Monday at 9 am", "सोमवार सुबह 9 बजे खुलेगा"];
  return ["Opens tomorrow at 9 am", "कल सुबह 9 बजे खुलेगा"];
}

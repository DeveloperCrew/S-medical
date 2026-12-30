export const shop = {
  name: "Sanjeevini",
  whatsapp: "919480182217",
  map: "https://www.google.com/maps/search/?api=1&query=Aliganj%2C+Lucknow%2C+Uttar+Pradesh",
};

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
    return [
      "Open until 10 pm",
      "रात 10 बजे तक खुला है",
      "रात्री 10 पर्यंत खुले आहे",
    ];
  if (day !== "Sun" && hour < 9)
    return [
      "Opens today at 9 am",
      "आज सुबह 9 बजे खुलेगा",
      "आज सकाळी 9 वाजता उघडेल",
    ];
  if (day === "Sat")
    return [
      "Opens Monday at 9 am",
      "सोमवार सुबह 9 बजे खुलेगा",
      "सोमवारी सकाळी 9 वाजता उघडेल",
    ];
  return [
    "Opens tomorrow at 9 am",
    "कल सुबह 9 बजे खुलेगा",
    "उद्या सकाळी 9 वाजता उघडेल",
  ];
}

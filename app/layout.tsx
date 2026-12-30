import type { Metadata } from "next";
import { shop } from "./_data/shop";
import "./globals.css";

export const metadata: Metadata = {
  title: `${shop.name} | Medicines, baby care and health products`,
  description: `Browse products and prices at ${shop.name} in Aliganj, Lucknow. Ask about availability on WhatsApp before visiting the shop.`,
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}

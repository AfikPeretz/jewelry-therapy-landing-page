import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/lib/site";

const rubik = localFont({
  src: [
    {
      path: "./fonts/rubik/Rubik-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/rubik/Rubik-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/rubik/Rubik-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/rubik/Rubik-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-rubik",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pr-jewelry-therapy.vercel.app"),
  title: `${site.brandName} — ${site.brandTagline} | סדנת יצירה, חיבור וצמיחה`,
  description:
    "מחרוזת של רגשות: סדנה חווייתית בת שעה וחצי המשלבת שיח מקצועי מכיל ויצירת תכשיט אישי מאבני חן טבעיות. מגיעות אליכם — לבתי ספר, ארגונים, צוותים וקהילות. מאת רותם ופז.",
  keywords: [
    "סדנת תכשיטים",
    "מחרוזת של רגשות",
    "חוסן",
    "סדנת יצירה",
    "עיצוב תכשיטים",
    "אבני חן",
    "סדנה לקבוצות",
    "P.R Jewelry Therapy",
  ],
  openGraph: {
    title: `${site.brandName} — ${site.brandTagline}`,
    description:
      "מחרוזת של רגשות: סדנת יצירה, חיבור וצמיחה. תכשיט אישי בעל משמעות מאבני חן טבעיות — מגיעות אליכם.",
    type: "website",
    locale: "he_IL",
    images: ["/images/bracelet-box.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="he"
      dir="rtl"
      data-scroll-behavior="smooth"
      className={`${rubik.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink font-body">
        {children}
      </body>
    </html>
  );
}

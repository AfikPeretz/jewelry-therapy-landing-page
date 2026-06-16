// פרטי קשר ותוכן מרכזי.

export const site = {
  brandName: "P.R Jewelry Therapy",
  brandTagline: "מחרוזת של רגשות",
  founders: "רותם ופז",

  phoneDisplay: "050-400-0405",
  phoneSecondaryDisplay: "054-288-1208",
  phoneIntl: "972504000405",
  phoneSecondaryIntl: "972542881208",
  whatsappIntl: "972504000405",
  email: "P.R.JewelryTherapy@gmail.com",
  instagram: "https://instagram.com/pr_jewelry_therapy",

  whatsappMessage: "היי רותם ופז! אשמח לשמוע פרטים על סדנת 'מחרוזת של רגשות' עבור הקבוצה שלנו.",
} as const;

export const telHref = `tel:+${site.phoneIntl}`;
export const secondaryTelHref = `tel:+${site.phoneSecondaryIntl}`;
export const mailHref = `mailto:${site.email}`;
export const whatsappHref = `https://wa.me/${site.whatsappIntl}?text=${encodeURIComponent(
  site.whatsappMessage,
)}`;

export const navLinks = [
  { href: "#about", label: "אודות" },
  { href: "#story", label: "הסיפור שלנו" },
  { href: "#workshop", label: "הסדנה" },
  { href: "#gallery", label: "היצירות" },
  { href: "#details", label: "פרטים" },
  { href: "#contact", label: "צור קשר" },
] as const;

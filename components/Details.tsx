import GoldDivider from "./GoldDivider";
import { whatsappHref } from "@/lib/site";

const facts = [
  { label: "גילאים", value: "מגיל 10, בני נוער ובוגרים" },
  { label: "גודל קבוצה", value: "20 עד 30 משתתפים" },
  { label: "משך הסדנה", value: "שעה וחצי" },
  { label: "מתאים ל־", value: "קבוצות, ארגונים, צוותים וקהילות" },
];

export default function Details() {
  return (
    <section id="details" className="bg-cream-deep py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm tracking-[0.2em] text-bronze">פרטים חשובים</p>
          <h2 className="font-display text-3xl font-medium text-ink sm:text-4xl">
            כל מה שחשוב לדעת
          </h2>
          <GoldDivider className="my-6" />
        </div>

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-5">
          {/* Facts */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
            {facts.map((f) => (
              <div
                key={f.label}
                className="rounded-2xl border border-gold/15 bg-cream p-6 text-right"
              >
                <p className="text-sm tracking-wide text-bronze">{f.label}</p>
                <p className="mt-1 font-display text-lg text-ink">{f.value}</p>
              </div>
            ))}
          </div>

          {/* Pricing */}
          <div className="relative overflow-hidden rounded-2xl bg-dark p-8 text-center text-cream shadow-[0_25px_60px_-30px_rgba(46,42,36,0.7)] lg:col-span-2">
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gold/15 blur-2xl" />
            <p className="text-sm tracking-[0.2em] text-gold-soft">עלות הסדנה</p>
            <p className="mt-3 font-display text-5xl font-medium text-cream">
              ₪250
              <span className="align-middle text-lg text-cream/70"> / אדם</span>
            </p>
            <p className="mt-4 leading-relaxed text-cream/80">
              מבוסס על עלות קבוצתית קבועה של 20 איש. המחיר גלובלי לקבוצה — וכל
              משתתף נוסף שיצטרף מגיע{" "}
              <span className="font-semibold text-gold-soft">ללא עלות נוספת!</span>
            </p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-block w-full rounded-full bg-gold px-6 py-3 font-medium text-white transition-colors hover:bg-gold-soft hover:text-dark"
            >
              לבדיקת תאריך פנוי
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

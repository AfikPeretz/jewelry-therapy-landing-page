import GoldDivider from "./GoldDivider";

const steps = [
  {
    n: "01",
    title: "פנייה ותיאום",
    text: "גורם מארגן — מנהלת, רכזת או מובילת קבוצה — יוצר אתנו קשר.",
  },
  {
    n: "02",
    title: "התאמה לקבוצה",
    text: "אנחנו מתאימות את הסדנה לצרכים הייחודיים של הקבוצה והמסגרת.",
  },
  {
    n: "03",
    title: "אנחנו מגיעות אליכם",
    text: "מעבירות את הסדנה אצלכם — בבית הספר, בארגון או בקהילה.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm tracking-[0.2em] text-bronze">התהליך</p>
          <h2 className="font-display text-3xl font-medium text-ink sm:text-4xl">
            איך זה עובד?
          </h2>
          <GoldDivider className="my-6" />
          <p className="text-lg leading-relaxed text-ink-soft">
            הסדנה אינה מתקיימת במיקום קבוע ואינה פתוחה להרשמה פרטנית — אנחנו
            מגיעות אליכם ומעבירות אותה אצלכם, בכל מסגרת קבוצתית.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="relative text-right">
              <span className="font-display text-5xl font-medium text-gold/35">
                {s.n}
              </span>
              <h3 className="mt-2 font-display text-xl text-ink">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{s.text}</p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-12 max-w-xl rounded-2xl border border-gold/20 bg-cream-deep/60 px-6 py-4 text-center text-ink-soft">
          מתאים לקבוצות, ארגונים, צוותים וקהילות — בבתי ספר, חברות וכל מסגרת
          קבוצתית.
        </p>
      </div>
    </section>
  );
}

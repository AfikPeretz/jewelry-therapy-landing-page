import Image from "next/image";
import GoldDivider from "./GoldDivider";

const points = [
  "ביטוי לרגשות, מחשבות וחוויות שקשה לתת להן מילים",
  "הפחתת מתח וחיזוק הביטחון העצמי",
  "פיתוח מודעות עצמית והעמקת תחושת החוסן",
];

export default function WhyCreation() {
  return (
    <section className="bg-cream-deep py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2 lg:px-8">
        {/* Text */}
        <div className="order-2 text-right md:order-1">
          <p className="mb-3 text-sm tracking-[0.2em] text-bronze">המשמעות</p>
          <h2 className="font-display text-3xl font-medium text-ink sm:text-4xl">
            למה דווקא יצירה ותכשיטים?
          </h2>
          <GoldDivider className="my-6" align="start" />
          <p className="text-lg leading-relaxed text-ink-soft">
            יצירה מאפשרת לבטא רגשות וחוויות, מסייעת בהפחתת מתח ובחיזוק תחושת
            החוסן. התכשיט שנוצר במהלך הסדנה הוא הרבה יותר מפריט יפה — הוא הופך
            לתזכורת לכוחות, לערכים ולמשאבים הפנימיים שלנו. כל משתתף יוצר לעצמו
            תכשיט מאבני חן טבעיות ואיכותיות שנבחרו בקפידה.
          </p>

          <ul className="mt-7 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-ink-soft">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                <span className="leading-relaxed">{p}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Image */}
        <div className="order-1 md:order-2">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-[2rem] shadow-[0_25px_60px_-30px_rgba(46,42,36,0.4)] ring-1 ring-gold/15">
            <Image
              src="/images/gemstones.jpg"
              alt="מבחר אבני חן טבעיות וגבישים על משטח שיש"
              fill
              sizes="(max-width: 768px) 90vw, 28rem"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

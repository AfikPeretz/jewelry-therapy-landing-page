import Image from "next/image";
import GoldDivider from "./GoldDivider";
import { whatsappHref } from "@/lib/site";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-paper">
      {/* soft glow accents */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-sage/15 blur-3xl" />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 md:grid-cols-2 md:gap-12 md:pb-24 md:pt-20 lg:px-8">
        {/* Text */}
        <div className="order-2 text-center md:order-1 md:text-right">
          <p className="mb-5 inline-block rounded-full border border-gold/30 bg-cream/60 px-4 py-1.5 text-xs tracking-wide text-bronze">
            סדנת יצירה, חיבור וצמיחה · מאת רותם ופז
          </p>
          <h1 className="font-display text-4xl font-medium leading-[1.15] text-ink text-balance sm:text-5xl lg:text-6xl">
            מחרוזת של רגשות
          </h1>
          <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-ink-soft md:mx-0">
            שעה וחצי של עצירה מהשגרה והקשבה לעצמכם — שיח מכיל ויצירת תכשיט אישי
            מאבני חן טבעיות, שנשאר אתכם כמזכרת הרבה אחרי שהסדנה מסתיימת.
          </p>

          <GoldDivider className="my-8" align="center" />
          <div className="-mt-2 mb-8 md:hidden" />

          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-full bg-gold px-8 py-3.5 text-center font-medium text-white shadow-md transition-all hover:bg-bronze hover:shadow-lg sm:w-auto"
            >
              להזמנת סדנה לקבוצה
            </a>
            <a
              href="#about"
              className="w-full rounded-full border border-gold/40 px-8 py-3.5 text-center font-medium text-bronze transition-colors hover:bg-gold/10 sm:w-auto"
            >
              ספרו לי עוד
            </a>
          </div>

          <p className="mt-6 text-sm text-ink-soft/80">
            מתאים לגילאי 10+ · מגיעות אליכם — לבתי ספר, ארגונים וקהילות
          </p>
        </div>

        {/* Image */}
        <div className="order-1 md:order-2">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] shadow-[0_25px_60px_-25px_rgba(46,42,36,0.45)] ring-1 ring-gold/15">
            <Image
              src="/images/workshop-hands-beads.jpg"
              alt="שתי ידיים בוחרות חרוזים ואבני חן ממגש בסדנה"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 28rem"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

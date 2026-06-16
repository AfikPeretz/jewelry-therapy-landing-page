import { LogoMark } from "./Logo";
import GoldDivider from "./GoldDivider";

export default function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-dark py-20 text-cream md:py-28">
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-gold/5 blur-3xl" />

      <div className="mx-auto max-w-3xl px-5 text-center lg:px-8">
        <LogoMark className="mx-auto mb-6 h-16 w-16 text-gold-soft" />
        <p className="mb-3 text-sm tracking-[0.2em] text-gold-soft">הסיפור שלנו</p>
        <h2 className="font-display text-3xl font-medium sm:text-4xl">
          איך נולדה הסדנה
        </h2>
        <GoldDivider className="my-7" />

        <div className="space-y-5 text-lg leading-relaxed text-cream/85">
          <p>
            אירועי ה־7 באוקטובר היו עבורנו צומת דרכים משמעותי. מתוך החוויות
            האישיות והניסיון המקצועי שצברנו, גילינו מחדש את כוחה של היצירה ככלי
            לעיבוד רגשות, חיזוק החוסן ויצירת חיבור לעצמנו ולאחרים.
          </p>
          <p className="font-display text-2xl leading-relaxed text-gold-soft">
            כך נולדה הסדנה שלנו — המשלבת בין שיח מקצועי ומכיל לבין יצירה אישית בעלת
            משמעות.
          </p>
        </div>
      </div>
    </section>
  );
}

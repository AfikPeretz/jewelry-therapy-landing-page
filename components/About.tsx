import Image from "next/image";
import GoldDivider from "./GoldDivider";

export default function About() {
  return (
    <section id="about" className="bg-cream py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2 lg:px-8">
        {/* Image */}
        <div className="relative">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] shadow-[0_25px_60px_-30px_rgba(46,42,36,0.4)] ring-1 ring-gold/15">
            <Image
              src="/images/threading.jpg"
              alt="ידיים משחילות פנינה למחרוזת בעבודת יד"
              fill
              sizes="(max-width: 768px) 90vw, 28rem"
              className="object-cover"
            />
          </div>
          <div className="pointer-events-none absolute -bottom-5 -left-5 -z-10 h-40 w-40 rounded-2xl border border-gold/30" />
        </div>

        {/* Text */}
        <div className="text-right">
          <p className="mb-3 text-sm tracking-[0.2em] text-bronze">מי אנחנו</p>
          <h2 className="font-display text-3xl font-medium text-ink sm:text-4xl">
            אנחנו רותם ופז
          </h2>
          <GoldDivider className="my-6" align="start" />
          <div className="space-y-4 text-lg leading-relaxed text-ink-soft">
            <p>
              חברות ושותפות שחיברו בין עולמות שונים ומשלימים. פז היא מעצבת תכשיטים
              ובעלת עסק לעיצוב תכשיטים בהתאמה אישית, ורותם היא עובדת סוציאלית בעלת
              ניסיון רב בתחום הטראומה, החוסן והליווי הרגשי.
            </p>
            <p>
              מתוך החיבור בין היצירה, הטיפול והניסיון האישי והמקצועי שלנו, יצרנו
              סדנה ייחודית שמאפשרת לעצור לרגע, להתחבר לעצמנו, ליצור תכשיט אישי בעל
              משמעות ולהעניק לעצמנו מזכרת שנשארת אתנו גם הרבה אחרי שהסדנה מסתיימת.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {["עיצוב תכשיטים", "ליווי רגשי", "חוסן", "יצירה"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-gold/30 bg-cream-deep px-4 py-1.5 text-sm text-bronze"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

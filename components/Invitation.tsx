import Image from "next/image";
import GoldDivider from "./GoldDivider";
import { whatsappHref } from "@/lib/site";

export default function Invitation() {
  return (
    <section className="relative isolate overflow-hidden py-24 text-center text-cream md:py-32">
      <Image
        src="/images/bracelet-box.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-dark/78" />

      <div className="mx-auto max-w-2xl px-5">
        <p className="mb-3 text-sm tracking-[0.2em] text-gold-soft">הזמנה אישית</p>
        <h2 className="font-display text-3xl font-medium leading-snug text-balance sm:text-4xl">
          אנחנו מזמינות אתכם לחוויה שמשלבת יצירה, שיח וחיבור
        </h2>
        <GoldDivider className="my-7" />
        <p className="text-lg leading-relaxed text-cream/85">
          שעה וחצי של עצירה מהשגרה והקשבה לעצמכם — ובסופה תכשיט בעל משמעות שיישאר
          כמזכרת שתלווה אתכם הלאה.
        </p>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-block rounded-full bg-gold px-9 py-3.5 font-medium text-white shadow-lg transition-colors hover:bg-gold-soft hover:text-dark"
        >
          בואו נתאם סדנה
        </a>
      </div>
    </section>
  );
}

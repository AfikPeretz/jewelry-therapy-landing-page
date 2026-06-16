import Image from "next/image";
import GoldDivider from "./GoldDivider";

export default function BrandLogoSection() {
  return (
    <section className="bg-cream py-18 md:py-24">
      <div className="mx-auto max-w-5xl px-5 text-center lg:px-8">
        <p className="mb-3 text-sm tracking-[0.2em] text-bronze">P.R Jewelry Therapy</p>
        <h2 className="font-display text-3xl font-medium text-ink sm:text-4xl">
          מחרוזת של רגשות
        </h2>
        <GoldDivider className="my-6" />
        <div className="mx-auto mt-8 max-w-3xl overflow-hidden rounded-2xl bg-cream shadow-[0_24px_70px_-40px_rgba(46,42,36,0.45)] ring-1 ring-gold/15">
          <Image
            src="/images/logo-cream.png"
            alt="לוגו P.R Jewelry Therapy"
            width={600}
            height={600}
            sizes="(max-width: 768px) 92vw, 48rem"
            className="mx-auto h-auto max-w-md w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}

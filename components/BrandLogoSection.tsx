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
      </div>
    </section>
  );
}

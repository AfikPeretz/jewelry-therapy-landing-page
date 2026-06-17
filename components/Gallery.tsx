import Image from "next/image";
import GoldDivider from "./GoldDivider";

const tiles = [
  { src: "/images/necklaces.jpg", alt: "מחרוזות פנינים ואבני חן בגוונים פסטליים", label: "מחרוזות" },
  { src: "/images/bracelet-box.jpg", alt: "צמיד אבני חן ופנינים על קופסת המותג", label: "צמידים" },
  { src: "/images/gemstones.jpg", alt: "אבני חן טבעיות וגבישים", label: "אבני חן טבעיות" },
  { src: "/images/bead-tray-tools.jpg", alt: "מגש חרוזים ופנינים עם כלי עבודה", label: "עבודת יד" },
  { src: "/images/metal-beads.jpg", alt: "חרוזי מתכת בזהב ובכסף", label: "חומרים נבחרים", className: "md:col-start-2" },
];

export default function Gallery() {
  const hasOddTileCount = tiles.length % 2 === 1;

  return (
    <section id="gallery" className="bg-cream-deep py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm tracking-[0.2em] text-bronze">היצירות</p>
          <h2 className="font-display text-3xl font-medium text-ink sm:text-4xl">
            תכשיטים שנוצרים בסדנה
          </h2>
          <GoldDivider className="my-6" />
          <p className="text-lg leading-relaxed text-ink-soft">
            כל פריט נוצר מאבני חן טבעיות ואיכותיות שנבחרות בקפידה — ייחודי
            למשתתף, ובעל משמעות אישית.
          </p>
        </div>

        <div className="mt-12 grid auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-3 md:auto-rows-[220px]">
          {tiles.map((t, index) => {
            const isLastOddMobileTile = hasOddTileCount && index === tiles.length - 1;

            return (
              <figure
                key={t.src}
                className={`group relative overflow-hidden rounded-2xl ring-1 ring-gold/15 ${
                  isLastOddMobileTile
                    ? "col-span-2 mx-auto w-[calc(50%-0.5rem)] md:col-span-1 md:mx-0 md:w-auto"
                    : ""
                } ${t.className ?? ""}`}
              >
              <Image
                src={t.src}
                alt={t.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/55 via-transparent to-transparent opacity-80" />
              <figcaption className="absolute bottom-3 right-4 font-display text-lg text-cream drop-shadow">
                {t.label}
              </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

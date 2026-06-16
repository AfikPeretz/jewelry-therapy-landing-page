import Image from "next/image";
import { site } from "@/lib/site";

type Props = {
  className?: string;
  withWordmark?: boolean;
  /** "light" = gold on cream (default). "dark" = warm gold on dark bg. */
  tone?: "light" | "dark";
};

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={`relative block overflow-hidden rounded-full bg-cream ${className ?? ""}`}
      aria-label={site.brandName}
      role="img"
    >
      <Image
        src="/images/logo-cream.png"
        alt=""
        fill
        sizes="(max-width: 768px) 3.5rem, 4rem"
        className="object-contain"
      />
    </span>
  );
}

export default function Logo({
  className = "",
  withWordmark = true,
  tone = "light",
}: Props) {
  const goldClass = tone === "dark" ? "text-gold-soft" : "text-gold";
  const nameClass = tone === "dark" ? "text-cream" : "text-ink";
  const subClass = tone === "dark" ? "text-gold-soft/80" : "text-bronze";

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className={`h-12 w-12 shrink-0 ${goldClass}`} />
      {withWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-lg font-medium tracking-wide ${nameClass}`}
          >
            P.R Jewelry Therapy
          </span>
          <span className={`mt-1 text-[0.7rem] tracking-[0.25em] ${subClass}`}>
            {site.brandTagline}
          </span>
        </span>
      )}
    </span>
  );
}

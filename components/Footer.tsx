import Logo from "./Logo";
import { navLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-dark pb-24 pt-14 text-cream/80 md:pb-14">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-start md:justify-between md:text-right">
          <div className="max-w-sm">
            <Logo tone="dark" />
            <p className="mt-4 text-sm leading-relaxed text-cream/70">
              סדנת יצירה, חיבור וצמיחה — תכשיט אישי בעל משמעות מאבני חן טבעיות.
              מאת {site.founders}.
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 md:justify-end">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-cream/70 transition-colors hover:text-gold-soft"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center gap-2 border-t border-cream/10 pt-6 text-center text-xs text-cream/50 md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.brandName}. כל הזכויות שמורות.
          </p>
          <p>{site.brandTagline}</p>
        </div>
      </div>
    </footer>
  );
}

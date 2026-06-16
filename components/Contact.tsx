import GoldDivider from "./GoldDivider";
import { site, telHref, mailHref, whatsappHref } from "@/lib/site";

const channels = [
  {
    label: "וואטסאפ",
    value: "כתבו לנו הודעה",
    href: whatsappHref,
    external: true,
    icon: WhatsappIcon,
    primary: true,
  },
  {
    label: "טלפון",
    value: (
      <>
        {site.phoneDisplay}
        <br />
        {site.phoneSecondaryDisplay}
      </>
    ),
    href: telHref,
    external: false,
    icon: PhoneIcon,
  },
  {
    label: "אימייל",
    value: site.email,
    href: mailHref,
    external: false,
    icon: MailIcon,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm tracking-[0.2em] text-bronze">צור קשר</p>
          <h2 className="font-display text-3xl font-medium text-ink sm:text-4xl">
            מתאים לכם? בואו נדבר
          </h2>
          <GoldDivider className="my-6" />
          <p className="text-lg leading-relaxed text-ink-soft">
            ספרו לנו על הקבוצה שלכם ואנחנו נתאים לכם את הסדנה. נשמח לענות על כל
            שאלה.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {channels.map(({ label, value, href, external, icon: Icon, primary }) => (
            <a
              key={label}
              href={href}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className={`group flex flex-col items-center gap-3 rounded-2xl border p-7 text-center transition-all hover:-translate-y-1 ${
                primary
                  ? "border-transparent bg-gold text-white shadow-md hover:bg-bronze"
                  : "border-gold/20 bg-cream-deep/50 text-ink hover:border-gold/45 hover:shadow-md"
              }`}
            >
              <span
                className={`grid h-12 w-12 place-items-center rounded-full ${
                  primary ? "bg-white/20" : "bg-gold/12 text-bronze"
                }`}
              >
                <Icon className="h-6 w-6" />
              </span>
              <span className="text-sm tracking-wide opacity-80">{label}</span>
              <span className="font-display text-base break-words sm:text-lg" dir="ltr">
                {value}
              </span>
            </a>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-ink-soft transition-colors hover:text-bronze"
          >
            <InstagramIcon className="h-5 w-5" />
            <span>עקבו אחרינו באינסטגרם</span>
          </a>
        </div>
      </div>
    </section>
  );
}

type IconProps = { className?: string };
function WhatsappIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.5 14.4c-.3-.15-1.7-.84-2-.94-.27-.1-.47-.15-.66.15-.2.3-.76.94-.93 1.13-.17.2-.34.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.6.13-.13.3-.34.45-.5.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.66-1.6-.9-2.18-.24-.57-.48-.5-.66-.5l-.56-.01c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.2 3.07.16.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.7-.7 1.94-1.36.24-.67.24-1.24.17-1.36-.07-.12-.27-.2-.56-.34zM12 2C6.48 2 2 6.48 2 12c0 1.77.46 3.43 1.27 4.87L2 22l5.25-1.38A9.93 9.93 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z" />
    </svg>
  );
}
function PhoneIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.37 2.3.57 3.5.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.57 3.5a1 1 0 0 1-.24 1l-2.23 2.3z" />
    </svg>
  );
}
function MailIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}
function InstagramIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

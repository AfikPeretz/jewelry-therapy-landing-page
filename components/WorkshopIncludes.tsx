import GoldDivider from "./GoldDivider";

const items = [
  {
    title: "שיח קבוצתי מונחה",
    text: "מרחב בטוח ומכיל לשיתוף, הקשבה וחיבור.",
    icon: ChatIcon,
  },
  {
    title: "תהליך יצירה",
    text: "עיצוב תכשיט אישי בעבודת יד, צעד אחר צעד.",
    icon: SparkIcon,
  },
  {
    title: "כלים לחוסן",
    text: "כלים מעשיים לחיזוק החוסן האישי והביטוי העצמי.",
    icon: ShieldIcon,
  },
  {
    title: "תכשיט לקחת הביתה",
    text: "תכשיט מאבני חן טבעיות ואיכותיות — מזכרת שנשארת.",
    icon: GemIcon,
  },
];

export default function WorkshopIncludes() {
  return (
    <section id="workshop" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm tracking-[0.2em] text-bronze">המפגש</p>
          <h2 className="font-display text-3xl font-medium text-ink sm:text-4xl">
            מה כולל המפגש?
          </h2>
          <GoldDivider className="my-6" />
          <p className="text-lg leading-relaxed text-ink-soft">
            סדנה חווייתית בת שעה וחצי המשלבת שיח, יצירה וחיבור — חוויה שלמה
            מהרגע הראשון ועד התכשיט המוגמר.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ title, text, icon: Icon }) => (
            <div
              key={title}
              className="group rounded-2xl border border-gold/15 bg-cream-deep/60 p-7 text-right transition-all hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_18px_40px_-25px_rgba(46,42,36,0.5)]"
            >
              <span className="mb-5 grid h-12 w-12 place-items-center rounded-full bg-gold/12 text-bronze transition-colors group-hover:bg-gold/20">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="font-display text-xl text-ink">{title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

type IconProps = { className?: string };
function base(className?: string) {
  return {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
}
function ChatIcon({ className }: IconProps) {
  return (
    <svg {...base(className)}>
      <path d="M21 11.5a8.5 8.5 0 0 1-12.2 7.6L3 21l1.9-5.8A8.5 8.5 0 1 1 21 11.5z" />
      <path d="M8.5 11.5h7M8.5 8.5h4.5" />
    </svg>
  );
}
function SparkIcon({ className }: IconProps) {
  return (
    <svg {...base(className)}>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
      <path d="M18.5 16.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z" />
    </svg>
  );
}
function ShieldIcon({ className }: IconProps) {
  return (
    <svg {...base(className)}>
      <path d="M12 3l7 3v5c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}
function GemIcon({ className }: IconProps) {
  return (
    <svg {...base(className)}>
      <path d="M6 4h12l3 5-9 11L3 9l3-5z" />
      <path d="M3 9h18M9 4l-3 5 6 11 6-11-3-5M9 4l3 5 3-5" />
    </svg>
  );
}

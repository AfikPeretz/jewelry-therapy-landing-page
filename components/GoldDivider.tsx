export default function GoldDivider({
  className = "",
  align = "center",
}: {
  className?: string;
  align?: "center" | "start";
}) {
  return (
    <span
      className={`flex items-center gap-2 ${
        align === "center" ? "justify-center" : "justify-start"
      } ${className}`}
      aria-hidden
    >
      <span className="h-px w-10 bg-gradient-to-l from-gold to-transparent" />
      <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
      <span className="h-px w-10 bg-gradient-to-r from-gold to-transparent" />
    </span>
  );
}

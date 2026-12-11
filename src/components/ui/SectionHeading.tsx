import { Reveal } from "@/components/ui/MotionPrimitives";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <Reveal className={isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && (
        <div
          className={`font-nav inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${
            isDark
              ? "border border-rose-500/35 bg-white/5 text-rose-100"
              : "border border-rose-500/25 bg-rose-100/45 text-rose-600"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={`mt-4 font-serif text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] ${
          isDark ? "text-white" : "text-charcoal-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-white/80" : "text-charcoal-800/75"
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}

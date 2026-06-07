import type {ReactNode} from "react";

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = "start",
  tone = "light"
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  align?: "start" | "center";
  tone?: "light" | "dark";
}) {
  const isDark = tone === "dark";

  return (
    <div className={`mx-auto mb-12 max-w-3xl md:mb-16 ${align === "center" ? "text-center" : ""}`}>
      {eyebrow ? <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-accent">{eyebrow}</p> : null}
      <h2 className={`font-display text-[clamp(1.45rem,2.8vw,2.4rem)] font-semibold leading-tight ${isDark ? "text-inverseText" : "text-text"}`}>{title}</h2>
      {children ? <div className={`mt-6 text-base leading-8 md:text-lg ${isDark ? "text-inverseText/66" : "text-muted"}`}>{children}</div> : null}
    </div>
  );
}

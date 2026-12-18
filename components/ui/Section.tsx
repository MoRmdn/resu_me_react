import { Eyebrow } from "./Eyebrow";
import { cn } from "@/lib/cn";

/**
 * One band of the page. Bands sit flush and alternate the page ground
 * (ink-900) and the alternate band (ink-800), divided by a hairline.
 */
export function Section({
  id,
  tone = "ink-900",
  border = true,
  className,
  innerClassName,
  children,
}: {
  id?: string;
  tone?: "ink-900" | "ink-800";
  border?: boolean;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative w-full scroll-mt-16",
        tone === "ink-800" ? "bg-ink-800" : "bg-ink-900",
        border && "border-t border-line",
        "py-20 md:py-30",
        className,
      )}
    >
      <div className={cn("mx-auto w-full max-w-content px-5 md:px-8", innerClassName)}>
        {children}
      </div>
    </section>
  );
}

/**
 * Section header: the mono eyebrow, then the section title, with an optional
 * note on the baseline at the end of the row.
 */
export function SectionHeader({
  eyebrow,
  headline,
  note,
  aside,
  className,
  headingClassName,
}: {
  eyebrow: string;
  headline: React.ReactNode;
  note?: string;
  aside?: React.ReactNode;
  className?: string;
  headingClassName?: string;
}) {
  return (
    <div data-reveal className={cn("flex flex-wrap items-end justify-between gap-x-10 gap-y-4", className)}>
      <div className={headingClassName ?? "max-w-[40rem]"}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-4 text-display-l">{headline}</h2>
      </div>
      {aside ?? (note ? <p className="pb-2 font-mono text-[0.8125rem] text-bone-52 tabular">{note}</p> : null)}
    </div>
  );
}

import { Eyebrow } from "./Eyebrow";
import { cn } from "@/lib/cn";

/**
 * One band of the Ledger page. Bands sit flush and alternate the paper
 * (ink-900) and the ruled band (ink-800), divided by a hairline.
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
        "relative w-full",
        tone === "ink-800" ? "bg-ink-800" : "bg-ink-900",
        border && "border-t border-line",
        "py-16 md:py-24",
        className,
      )}
    >
      <div className={cn("mx-auto w-full px-5 md:px-8", innerClassName ?? "max-w-content")}>
        {children}
      </div>
    </section>
  );
}

type TitleProps = {
  index: number;
  eyebrow: string;
  headline: React.ReactNode;
};

export function SectionTitle({ index, eyebrow, headline }: TitleProps) {
  return (
    <>
      <Eyebrow index={index}>{eyebrow}</Eyebrow>
      <h2 className="mt-4 text-display-l">{headline}</h2>
    </>
  );
}

/**
 * Section header: the numbered eyebrow, then the wide display title, with an
 * optional note on the baseline at the end of the row.
 */
export function SectionHeader({
  index,
  eyebrow,
  headline,
  note,
  aside,
  className,
  headingClassName,
}: TitleProps & {
  note?: string;
  aside?: React.ReactNode;
  className?: string;
  headingClassName?: string;
}) {
  return (
    <div data-reveal className={cn("flex flex-wrap items-end justify-between gap-x-10 gap-y-4", className)}>
      <div className={headingClassName ?? "max-w-[40rem]"}>
        <SectionTitle index={index} eyebrow={eyebrow} headline={headline} />
      </div>
      {aside ?? (note ? <p className="pb-2 font-mono text-[0.8125rem] text-bone-52 tabular">{note}</p> : null)}
    </div>
  );
}

import type { TrackAttrs } from "@/lib/analytics/attrs";
import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-copper font-semibold text-on-copper hover:bg-copper-bright active:bg-copper-dim",
  ghost: "border border-line-strong font-medium text-bone hover:border-bone hover:bg-bone-06",
  ink: "rounded-pill bg-bone font-semibold text-ink-900 hover:bg-bone-70",
};

export type ButtonProps = {
  href: string;
  variant?: keyof typeof variants;
  compact?: boolean;
  external?: boolean;
  track: TrackAttrs;
  className?: string;
  children: React.ReactNode;
};

/** All destinations use normal anchors, including other exported pages. */
export function ButtonLink({
  href,
  variant = "primary",
  compact = false,
  external,
  track,
  className,
  children,
}: ButtonProps) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 leading-snug transition-colors duration-fast ease-fast",
        variant !== "ink" && "rounded-md",
        compact
          ? "min-h-11 px-3 text-[0.875rem] sm:px-4"
          : "min-h-12 px-4 py-3 text-[0.9375rem] sm:min-h-13 sm:px-5 sm:text-base",
        variants[variant],
        className,
      )}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      {...track}
    >
      {children}
    </a>
  );
}

import { cn } from "@/lib/cn";

/**
 * Section label with its Ledger number (01 Services … 07 Contact), the page's
 * signature. A short rule separates the number from the label.
 */
export function Eyebrow({
  children,
  index,
  className,
  as: Tag = "p",
}: {
  children: React.ReactNode;
  /** `sectionNumber(id)` from content/site.ts; omit for labels that are not sections. */
  index?: number;
  className?: string;
  as?: "p" | "span" | "div";
}) {
  return (
    <Tag className={cn("eyebrow flex items-center gap-3 text-bone-70", className)}>
      {index !== undefined && (
        <span className="inline-flex items-center gap-3 font-mono tabular after:h-px after:w-9 after:bg-bone-38">
          {String(index).padStart(2, "0")}
        </span>
      )}
      <span>{children}</span>
    </Tag>
  );
}

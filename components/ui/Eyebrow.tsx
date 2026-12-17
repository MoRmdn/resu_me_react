import { cn } from "@/lib/cn";

/**
 * Section label: a quiet mono line above the section title, in sentence case
 * and bone-52 (the contrast floor). Gulf dusk numbers nothing.
 */
export function Eyebrow({
  children,
  className,
  as: Tag = "p",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "p" | "span" | "div";
}) {
  return <Tag className={cn("eyebrow text-bone-52", className)}>{children}</Tag>;
}

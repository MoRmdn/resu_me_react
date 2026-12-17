import { ui } from "@/content/copy-i18n";
import type { Locale } from "@/content/locale";
import { trackAttrs } from "@/lib/analytics/attrs";
import { homePath } from "@/lib/paths";

/** A visitor who lands on a subpage can check the marketplace total. */
export function ReviewLink({
  locale,
  location,
}: {
  locale: Locale;
  location: "case_study_page" | "service_page";
}) {
  return (
    <a
      href={`${homePath(locale)}#reviews`}
      className="inline-flex min-h-11 items-center gap-2 text-caption text-bone-70 underline decoration-line-strong underline-offset-4 transition-colors duration-fast ease-fast hover:text-bone hover:decoration-bone"
      {...trackAttrs("nav_link_click", {
        link_target: "reviews",
        link_text: ui[locale].proof,
        nav_location: location,
      })}
    >
      {ui[locale].proof}
      <span aria-hidden className="rtl:-scale-x-100">→</span>
    </a>
  );
}

import { getCopy, ui } from "@/content/copy-i18n";
import type { LocaleProps } from "@/content/locale";
import { getProfile } from "@/content/profile-i18n";
import { trackAttrs } from "@/lib/analytics/attrs";
import { cn } from "@/lib/cn";
import { whatsappWith } from "@/lib/paths";

/**
 * The WhatsApp link that closes Projects and Reviews. Between Services and
 * Contact the page had no contact link in its flow, so a visitor convinced by
 * the work or the reviews had to find the nav button or keep scrolling.
 *
 * Bordered, never copper: it can share a viewport with a copper control.
 */
export function SectionContact({
  locale = "en",
  placement,
  className,
}: LocaleProps & { placement: "projects" | "reviews"; className?: string }) {
  const { contactCopy } = getCopy(locale);
  const whatsapp = getProfile(locale).channels.find((c) => c.id === "whatsapp")!;
  const label = contactCopy.followUp[placement];
  return (
    <p className={cn("flex", className)}>
      <a
        href={whatsappWith(whatsapp.url, contactCopy.whatsappMessage)}
        target="_blank"
        rel="noreferrer noopener"
        className="inline-flex min-h-12 items-center gap-2.5 rounded-md border border-line-strong px-5 py-2.5 font-medium text-bone transition-colors duration-fast ease-fast hover:border-bone"
        {...trackAttrs("contact_channel_click", {
          channel_id: whatsapp.id,
          channel_label: label,
          channel_placement: placement,
        })}
      >
        {label}
        <span aria-hidden className="rtl:-scale-x-100">
          →
        </span>
        <span className="sr-only">{ui[locale].external}</span>
      </a>
    </p>
  );
}

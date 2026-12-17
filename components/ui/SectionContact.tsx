import { getCopy } from "@/content/copy-i18n";
import type { LocaleProps } from "@/content/locale";
import { WhatsAppLink } from "./WhatsAppLink";

/** A quiet way to reach out after seeing the work or client reviews. */
export function SectionContact({
  locale = "en",
  placement,
  className,
}: LocaleProps & { placement: "projects" | "reviews"; className?: string }) {
  const { contactCopy } = getCopy(locale);
  return (
    <WhatsAppLink
      locale={locale}
      label={contactCopy.followUp[placement]}
      placement={placement}
      message={contactCopy.whatsappMessage}
      variant="ghost"
      className={className}
    />
  );
}

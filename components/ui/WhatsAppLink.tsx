import { ui } from "@/content/copy-i18n";
import type { Locale } from "@/content/locale";
import { channels } from "@/content/site";
import type { ServiceId } from "@/content/types";
import { trackAttrs } from "@/lib/analytics/attrs";
import type { EventParams } from "@/lib/analytics/catalog";
import { whatsappWith } from "@/lib/paths";
import { ButtonLink, type ButtonProps } from "./Button";

const whatsapp = channels.find((c) => c.id === "whatsapp")!;

type Props = Pick<ButtonProps, "variant" | "className" | "compact"> & {
  locale: Locale;
  label: string;
  message: string;
  placement: EventParams<"contact_channel_click">["channel_placement"];
  serviceId?: ServiceId;
};

/** Only the destination receives the visitor's draft. */
export function WhatsAppLink({ locale, label, message, placement, serviceId, ...button }: Props) {
  return (
    <ButtonLink
      {...button}
      external
      href={whatsappWith(whatsapp.url, message)}
      track={trackAttrs("contact_channel_click", {
        channel_id: whatsapp.id,
        channel_label: label,
        channel_placement: placement,
        ...(serviceId && { service_id: serviceId }),
      })}
    >
      {button.compact ? (
        <>
          {label}
          <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" className="hidden sm:block rtl:-scale-x-100">
            <path d="M3 13 13 3M4 3h9v9" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </>
      ) : (
        <>
          <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
            <path d="M3.7 17.1a9.8 9.8 0 1 1 3.5 3.4l-5 1.3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            <path fill="currentColor" d="M9 6.7c.4 0 .6.2.7.6l1 2.3c.1.3 0 .6-.2.8l-.8 1c-.2.2-.1.5 0 .7a8 8 0 0 0 3.6 3c.3.2.6.1.8-.1l1.1-1.4c.2-.2.5-.2.8-.1l2.2 1.1c.3.2.4.3.4.6 0 1.6-1 2.7-3 2.7-1.8 0-4.7-1.5-6.6-3.6-1.6-1.8-2.5-3.5-2.5-5A3 3 0 0 1 8 6.7z" />
          </svg>
          {label}
        </>
      )}
      <span className="sr-only">{ui[locale].external}</span>
    </ButtonLink>
  );
}

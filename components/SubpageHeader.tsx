import { MoRmdnMark } from "@/components/brand/MoRmdnMark";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { ui } from "@/content/copy-i18n";
import type { Locale } from "@/content/locale";
import type { ServiceId } from "@/content/types";
import { trackAttrs } from "@/lib/analytics/attrs";
import { homePath } from "@/lib/paths";

/**
 * The header of every page below the homepage: the name back home, the other
 * language of this same page, the theme, and a way to start a project.
 *
 * Service and project pages provide a prefilled message. Privacy keeps
 * the home link and preferences, with no sales action.
 *
 * `id="top"` is what the footer's Back to top lands on.
 */
export function SubpageHeader({
  locale,
  path,
  message,
  serviceId,
}: {
  locale: Locale;
  /** This page under the locale root, for the language switch. */
  path: string;
  /** Prefills the WhatsApp chat. */
  message?: string;
  serviceId?: ServiceId;
}) {
  const copy = ui[locale];
  const privacy = path === "privacy/";
  return (
    <header id="top" className="border-b border-line bg-ink-900">
      <div className="mx-auto flex w-full max-w-content items-center justify-between gap-1 px-5 py-3 md:px-8">
        <a
          href={homePath(locale)}
          aria-label={`${copy.name}, ${copy.home}`}
          className="inline-flex min-h-11 min-w-11 items-center gap-2.5 text-[0.9375rem] font-semibold text-bone"
          {...trackAttrs("nav_link_click", {
            link_target: "home",
            link_text: copy.home,
            nav_location: privacy ? "privacy_page" : "page_header",
          })}
        >
          <MoRmdnMark size={30} />
          <span className={privacy ? undefined : "hidden min-[480px]:inline"}>{copy.name}</span>
        </a>

        <div className="flex items-center gap-1">
          <LanguageSwitch locale={locale} path={path} className="rounded-md px-2 sm:px-3 hover:bg-bone-06" />
          <ThemeToggle
            locale={locale}
            className="grid size-11 shrink-0 place-items-center rounded-md text-bone transition-colors duration-fast ease-fast hover:bg-bone-06"
          />
          {message && (
            <WhatsAppLink
              locale={locale}
              label={copy.whatsapp}
              message={message}
              placement="page_header"
              serviceId={serviceId}
              variant="ghost"
              compact
              className="ms-1"
            />
          )}
        </div>
      </div>
    </header>
  );
}

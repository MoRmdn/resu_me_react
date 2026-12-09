"use client";

import type { LocaleProps } from "@/content/locale";
import { getProfile } from "@/content/profile-i18n";
import { getCopy, ui } from "@/content/copy-i18n";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useEffect, useMemo, useRef, useState } from "react";
import { MoRmdnMark } from "@/components/brand/MoRmdnMark";
import { channels, site } from "@/content/site";
import { trackAttrs } from "@/lib/analytics/attrs";
import { track } from "@/lib/analytics/gtag";
import { useScrollSpy } from "@/lib/useScrollSpy";
import { cn } from "@/lib/cn";
import { whatsappWith } from "@/lib/paths";

/**
 * The homepage header: the name, the sections a client reads (Services, Work,
 * Reviews and the rest flagged `header` in content/site.ts), the other
 * language, the theme and WhatsApp. It sits on the indigo band, sticks to the
 * top, and draws its hairline only once the page has scrolled: that flag is
 * written to a data attribute inside a rAF callback, so scrolling never
 * re-renders React. Below `lg` the links move into a sheet behind one button.
 */
export function Nav({ locale = "en" }: LocaleProps) {
  // Memoised by locale: getProfile("ar") builds fresh arrays per call, and an
  // unstable id list makes useScrollSpy rebuild its observer on every render.
  const { navSections } = useMemo(() => getProfile(locale), [locale]);
  const links = useMemo(() => navSections.filter((s) => "header" in s && s.header), [navSections]);
  const copy = ui[locale];
  const { contactCopy } = getCopy(locale);
  const whatsapp = channels.find((c) => c.id === "whatsapp")!;
  const ids = useMemo(() => navSections.map((s) => s.id), [navSections]);
  const active = useScrollSpy(ids);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const paint = () => {
      frame = 0;
      bar.current?.setAttribute("data-scrolled", String(scrollY > 8));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      track("nav_menu_toggle", { menu_action: "close", toggle_method: "escape" });
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      ref={bar}
      data-scrolled="false"
      className="band sticky top-0 z-40 border-b border-transparent bg-ink-900 text-bone transition-colors duration-fast ease-fast data-[scrolled=true]:border-line"
    >
      <div className="mx-auto flex h-16 w-full max-w-content items-center justify-between gap-6 px-5 md:px-8">
        <a
          href="#top"
          aria-label={`${site.shortName}, ${copy.home}`}
          className="inline-flex min-h-11 shrink-0 items-center gap-2"
          {...trackAttrs("nav_link_click", { link_target: "top", link_text: "Logo", nav_location: "header" })}
        >
          <MoRmdnMark size={26} />
          <span className="text-[1.125rem] leading-none font-medium">{site.shortName}</span>
        </a>

        <nav aria-label={copy.primary} className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? "location" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center text-[0.875rem] transition-colors duration-fast ease-fast hover:text-bone",
                active === link.id ? "text-bone" : "text-bone-70",
              )}
              {...trackAttrs("nav_link_click", {
                link_target: link.id,
                link_text: link.label,
                nav_location: "header",
              })}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          {/* At every width: someone who reads Arabic first and lands on the
              English page must not have to open a menu to find it. */}
          <LanguageSwitch locale={locale} className="rounded-md px-3 text-bone-70 hover:text-bone" />
          <ThemeToggle
            locale={locale}
            className="hidden size-11 shrink-0 place-items-center rounded-md text-bone-70 transition-colors duration-fast ease-fast hover:text-bone lg:grid"
          />
          <a
            href={whatsappWith(whatsapp.url, contactCopy.whatsappMessage)}
            target="_blank"
            rel="noreferrer noopener"
            className="ms-1 hidden min-h-11 shrink-0 items-center rounded-md border border-line bg-ink-600 px-4 text-[0.875rem] font-medium whitespace-nowrap text-bone transition-colors duration-fast ease-fast hover:border-line-strong sm:inline-flex"
            {...trackAttrs("contact_channel_click", {
              channel_id: whatsapp.id,
              channel_label: copy.whatsapp,
              channel_placement: "nav",
            })}
          >
            {copy.whatsapp}
            <span className="sr-only">{copy.external}</span>
          </a>
          <button
            ref={toggle}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="nav-sheet"
            aria-label={open ? copy.closeMenu : copy.openMenu}
            className="ms-1 grid size-11 shrink-0 place-items-center rounded-md border border-line bg-ink-600 text-bone transition-colors duration-fast ease-fast hover:border-line-strong lg:hidden"
            {...trackAttrs("nav_menu_toggle", {
              menu_action: open ? "close" : "open",
              toggle_method: "menu_button",
            })}
          >
            <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div
          id="nav-sheet"
          className="border-t border-line bg-ink-900 motion-safe:animate-[rise-in_0.32s_var(--ease-base)_both] lg:hidden"
        >
          <ul className="mx-auto w-full max-w-content px-5 py-2 md:px-8">
            {navSections.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === link.id ? "location" : undefined}
                  className={cn(
                    "flex min-h-12 items-center border-b border-line text-body",
                    active === link.id ? "text-bone" : "text-bone-70",
                  )}
                  {...trackAttrs("nav_link_click", {
                    link_target: link.id,
                    link_text: link.label,
                    nav_location: "mobile_menu",
                  })}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mx-auto flex w-full max-w-content items-center justify-between gap-2 px-5 pb-4 md:px-8">
            <ThemeToggle
              locale={locale}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-4 text-caption font-medium text-bone"
              withLabel
            />
            <a
              href={whatsappWith(whatsapp.url, contactCopy.whatsappMessage)}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-11 items-center rounded-md border border-line bg-ink-600 px-4 text-[0.875rem] font-medium text-bone"
              {...trackAttrs("contact_channel_click", {
                channel_id: whatsapp.id,
                channel_label: copy.whatsapp,
                channel_placement: "nav",
              })}
            >
              {copy.whatsapp}
              <span className="sr-only">{copy.external}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

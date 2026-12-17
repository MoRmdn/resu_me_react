"use client";

import type { LocaleProps } from "@/content/locale";
import { getProfile } from "@/content/profile-i18n";
import { getCopy, ui } from "@/content/copy-i18n";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useEffect, useMemo, useRef, useState } from "react";
import { MoRmdnMark } from "@/components/brand/MoRmdnMark";
import { site } from "@/content/site";
import { trackAttrs } from "@/lib/analytics/attrs";
import { track } from "@/lib/analytics/gtag";
import { useScrollSpy } from "@/lib/useScrollSpy";
import { cn } from "@/lib/cn";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";

/** Ledger numbering, the page's signature: 01 Services … 07 Contact. */
const index = (i: number) => String(i + 1).padStart(2, "0");

/**
 * The header and the wide-screen section rail. Both share one
 * scroll-spy. The progress ring is written straight to a CSS variable inside
 * a rAF callback, so scrolling never re-renders React.
 */
export function Nav({ locale = "en" }: LocaleProps) {
  // Memoised by locale: getProfile("ar") builds fresh arrays per call, and an
  // unstable id list makes useScrollSpy rebuild its observer on every render.
  const { navSections } = useMemo(() => getProfile(locale), [locale]);
  const copy = ui[locale];
  const { contactCopy } = getCopy(locale);
  const ids = useMemo(() => navSections.map((s) => s.id), [navSections]);
  const active = useScrollSpy(ids);
  const activeIndex = navSections.findIndex((s) => s.id === active);
  const header = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const ring = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const paint = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const progress = max > 0 ? Math.min(1, scrollY / max) : 0;
      ring.current?.style.setProperty("--progress", `${Math.max(2, Math.round(progress * 100))}%`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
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
    const closeOutside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const desktop = matchMedia("(min-width: 1040px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [open]);

  return (
    <>
      <header ref={header} className="site-header sticky top-0 z-40 border-b border-line bg-ink-900">
        <nav
          aria-label={copy.primary}
          className="relative mx-auto flex min-h-17 max-w-content items-center justify-between gap-1 px-4 sm:gap-3 sm:px-5 md:px-8 lg:min-h-20"
        >
          <a
            href="#top"
            aria-label={`${site.shortName}, ${copy.home}`}
            onClick={() => setOpen(false)}
            className="inline-flex h-11 min-w-11 shrink-0 items-center gap-2.5"
            {...trackAttrs("nav_link_click", { link_target: "top", link_text: "Logo", nav_location: "header" })}
          >
            <MoRmdnMark size={32} />
            <span dir="ltr" className="hidden text-[1.1875rem] font-semibold tracking-[-0.035em] sm:inline">
              {site.shortName}
            </span>
          </a>

          <button
            ref={toggle}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="nav-sheet"
            className="inline-flex h-11 items-center gap-2 rounded-md px-1 text-[0.875rem] font-medium hover:bg-bone-06 sm:px-3 lg:hidden"
            {...trackAttrs("nav_menu_toggle", {
              menu_action: open ? "close" : "open",
              toggle_method: "menu_button",
            })}
          >
            <span
              ref={ring}
              aria-hidden
              hidden={activeIndex < 0}
              className="relative size-[18px] shrink-0 rounded-pill bg-[conic-gradient(var(--color-copper)_var(--progress,2%),var(--color-line-strong)_0)] max-[360px]:hidden"
            >
              <span className="absolute inset-[3px] rounded-pill bg-ink-900" />
            </span>
            <span className="truncate">
              {activeIndex >= 0 && <span className="sr-only">{open ? copy.closeMenu : copy.openMenu} </span>}
              {activeIndex >= 0 ? navSections[activeIndex].label : copy.menu}
            </span>
            <span aria-hidden hidden={activeIndex < 0} className="hidden font-mono text-[0.75rem] text-bone-52 tabular sm:inline">
              {activeIndex + 1}/{navSections.length}
            </span>
            <svg aria-hidden className="shrink-0" width="18" height="18" viewBox="0 0 18 18">
              <path d={open ? "M3 3l12 12M3 15 15 3" : "M1 6h16M1 12h16"} stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>

          <div
            id="nav-sheet"
            className={cn(
              "absolute inset-x-4 top-full max-h-[calc(100svh-5rem)] overflow-auto rounded-lg border border-line-strong bg-ink-700 p-2 lg:hidden",
              open ? "motion-safe:animate-[rise-in_0.32s_var(--ease-base)_both]" : "hidden",
            )}
          >
            {navSections.map((link, i) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                aria-current={active === link.id ? "location" : undefined}
                className="flex min-h-12 items-center gap-3.5 rounded-md px-3.5 text-body hover:bg-bone-06 aria-[current]:bg-bone-06"
                {...trackAttrs("nav_link_click", {
                  link_target: link.id,
                  link_text: link.label,
                  nav_location: "mobile_menu",
                })}
              >
                <span className="font-mono text-caption text-bone-52 tabular">{index(i)}</span>
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex items-center justify-between border-t border-line px-3.5 pt-2 text-caption">
              {copy.theme}
              <ThemeToggle
                locale={locale}
                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-3.5"
                withLabel
              />
            </div>
          </div>

          <div className="desktop-links hidden items-center lg:flex xl:gap-1">
            {navSections.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={active === link.id ? "location" : undefined}
                className="inline-flex h-11 items-center rounded-md px-2.5 text-[0.875rem] font-medium text-bone-70 transition-colors duration-fast hover:text-bone aria-[current]:bg-bone-06 aria-[current]:text-bone xl:px-3"
                {...trackAttrs("nav_link_click", {
                  link_target: link.id,
                  link_text: link.label,
                  nav_location: "header",
                })}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <LanguageSwitch locale={locale} className="rounded-md px-2 hover:bg-bone-06 sm:px-3" />
            <span aria-hidden className="hidden h-4 w-px bg-line-strong lg:block" />
            <ThemeToggle
              locale={locale}
              className="hidden size-11 place-items-center rounded-md text-bone hover:bg-bone-06 lg:grid [&_svg]:size-5"
            />
            <WhatsAppLink
              locale={locale}
              message={contactCopy.whatsappMessage}
              label={copy.whatsapp}
              placement="nav"
              variant="ink"
              compact
              className="ms-1 sm:ms-2"
            />
          </div>
        </nav>
      </header>

      <nav
        aria-label={copy.sections}
        className="fixed start-7 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-0.5 min-[1600px]:flex"
      >
        {navSections.map((link, i) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            aria-current={active === link.id ? "location" : undefined}
            className={cn(
              "grid min-h-11 grid-cols-[22px_auto] items-center gap-2.5 text-caption transition-colors duration-fast ease-fast hover:text-bone",
              active === link.id ? "text-bone" : "text-bone-52",
            )}
            {...trackAttrs("nav_link_click", {
              link_target: link.id,
              link_text: link.label,
              nav_location: "section_rail",
            })}
          >
            <span className="font-mono text-[0.75rem] tabular">{index(i)}</span>
            <span>{link.label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}

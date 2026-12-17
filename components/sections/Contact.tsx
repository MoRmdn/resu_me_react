"use client";
import type { LocaleProps } from "@/content/locale";
import { getCopy, ui } from "@/content/copy-i18n";

import { useState } from "react";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";

import { contact, sectionNumber, socials } from "@/content/site";
import { getProfile } from "@/content/profile-i18n";
import { trackAttrs } from "@/lib/analytics/attrs";
import { cn } from "@/lib/cn";
import { channelHref } from "@/lib/paths";
import { stagger } from "@/lib/motion";

/**
 * No form. Enquiries used to land in a Firebase console; they now go straight
 * to a channel Mohamed already watches, and the world-writable database path
 * that fed the form is closed.
 *
 * The ink band: Contact and the footer keep the dark palette in both themes
 * (the `band` class), the ledger's closing page. WhatsApp, as the first
 * channel, holds this viewport's single copper fill.
 */
export function Contact({ locale = "en" }: LocaleProps) {
  const { contactCopy } = getCopy(locale);
  const copy = ui[locale];
  const { channels } = getProfile(locale);
  return (
    <Section id="contact" tone="ink-900" className="band text-bone" border={false}>
      {/* Three cells in reading order for a phone: headline, channels, then
          availability and socials, so the WhatsApp cell comes before the social
          links for the eye, the keyboard and a screen reader alike. From `lg`
          the channels card takes the second column beside the other two. */}
      <div className="grid gap-y-14 lg:grid-cols-[5fr_7fr] lg:grid-rows-[auto_1fr] lg:gap-x-20 lg:gap-y-0">
        <div data-reveal className="lg:col-start-1 lg:row-start-1">
          <Eyebrow index={sectionNumber("contact")}>{contactCopy.eyebrow}</Eyebrow>
          <h2 className="mt-4 text-display-xl">
            <span className="block">{contactCopy.headline[0]}</span>
            <span className="block">{contactCopy.headline[1]}</span>
          </h2>
          <p className="mt-7 max-w-[46ch] text-body-l text-bone-70">{contactCopy.blurb}</p>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div data-reveal style={stagger(1)} className="rounded-lg border border-line bg-ink-700 p-7 elevation-card md:p-9">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-5">
              <p className="eyebrow text-bone-52">{contactCopy.channelsLabel}</p>
              <p className="text-caption text-bone-52">{contactCopy.channelsNote}</p>
            </div>

            <ul className="hairline-grid mt-6 border border-line sm:grid-cols-2">
              {channels.map((channel) => (
                <li key={channel.id} className="bg-ink-700">
                  <ChannelCard locale={locale} channel={channel} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div data-reveal className="lg:col-start-1 lg:row-start-2">
          <div>
            <div className="flex items-center gap-3 border-t border-line pt-7 lg:mt-10">
              <span className="size-1.5 rounded-full bg-jade" aria-hidden />
              <div>
                <p className="eyebrow text-bone-52">{contactCopy.availabilityLabel}</p>
                <p className="mt-1.5 text-body text-bone-70">{contactCopy.availability}</p>
              </div>
            </div>
          </div>

          <div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-11 items-center gap-2 text-[0.84375rem] text-bone-70 transition-colors duration-fast ease-fast hover:text-bone"
                    {...trackAttrs("social_profile_click", {
                      social_label: s.label,
                      link_url: s.url,
                    })}
                  >
                    {s.label}
                    <span className="text-bone-52">
                      <bdi dir="ltr">{s.handle}</bdi>
                    </span>
                    <span aria-hidden className="text-bone-52">
                      &#8599;
                    </span>
                    <span className="sr-only">{copy.external}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

type Channel = ReturnType<typeof getProfile>["channels"][number];

function ChannelCard({ channel, locale = "en" }: { channel: Channel } & LocaleProps) {
  const copy = ui[locale];
  const { contactCopy } = getCopy(locale);
  const isPrimary = "primary" in channel && channel.primary;
  const isExternal = channel.url.startsWith("http");

  return (
    <div
      className={cn(
        "group relative flex h-full flex-col gap-2 p-5 transition-colors duration-fast ease-fast",
        isPrimary ? "bg-copper text-on-copper" : "hover:bg-ink-600",
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <a
          href={channelHref(channel, contactCopy)}
          {...(isExternal ? { target: "_blank", rel: "noreferrer noopener" } : {})}
          // Stretched link: the whole cell is the target, so the tap area is
          // the card rather than the label.
          className="eyebrow inline-flex min-h-6 items-center after:absolute after:inset-0 after:content-['']"
          {...trackAttrs("contact_channel_click", {
            channel_id: channel.id,
            channel_label: channel.label,
            channel_placement: "contact_grid",
          })}
        >
          <span className={isPrimary ? "text-on-copper" : "text-bone-52"}>{channel.label}</span>
          {isExternal && <span className="sr-only">{copy.external}</span>}
        </a>
        <span
          aria-hidden
          className={cn(
            "shrink-0 text-[0.75rem] transition-transform duration-fast ease-fast group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5",
            isPrimary ? "text-on-copper/70" : "text-bone-28",
          )}
        >
          {isExternal ? "↗" : "→"}
        </span>
      </div>

      <p
        className={cn(
          "font-mono text-[0.8125rem] break-all",
          isPrimary ? "text-on-copper" : "text-bone",
        )}
      >
        <bdi dir="ltr">{channel.handle}</bdi>
      </p>

      {/* The note follows the handle in every cell; only the copy button is
          pushed to the foot, so notes stay on a common baseline across the row. */}
      <p className={cn("text-[0.75rem]", isPrimary ? "text-on-copper/70" : "text-bone-52")}>
        {channel.note}
      </p>

      {"copyable" in channel && channel.copyable && (
        <div className="mt-auto pt-3">
          <CopyAddress locale={locale} value={contact.email} />
        </div>
      )}
    </div>
  );
}

/**
 * `mailto:` does nothing for a visitor on webmail with no mail client
 * configured — it looks like a dead link. The address is selectable text and
 * this copies it, so that failure mode has an escape hatch.
 *
 * Sits above the stretched link, hence the z-index.
 */
function CopyAddress({ value, locale = "en" }: { value: string } & LocaleProps) {
  const { contactCopy } = getCopy(locale);
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          // Clipboard blocked (insecure context, denied permission). The
          // address is still on screen to select by hand.
        }
      }}
      className="relative z-10 rounded-sm border border-line px-2 py-1.5 text-[0.6875rem] text-bone-52 transition-colors duration-fast ease-fast hover:border-line-strong hover:text-bone"
      {...trackAttrs("contact_email_copy", { channel_id: "email" })}
    >
      {copied ? contactCopy.copiedLabel : contactCopy.copyLabel}
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `${value} ${contactCopy.copiedLabel}` : ""}
      </span>
    </button>
  );
}

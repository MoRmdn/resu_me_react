"use client";

import { useState } from "react";
import type { Locale } from "@/content/locale";
import { hero as enHero, type BriefNeedId, type BriefPlatformId } from "@/content/copy";
import type { getCopy } from "@/content/copy-i18n";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { trackAttrs } from "@/lib/analytics/attrs";
import { whatsappWith } from "@/lib/paths";
import { cn } from "@/lib/cn";

type Brief = ReturnType<typeof getCopy>["hero"]["brief"];

export type BriefProof = {
  file: string;
  width: number;
  height: number;
  alt: string;
  name: string;
  line: string;
};

/** Analytics gets the English label of an option whatever the page's language. */
const englishLabel = (kind: "needs" | "platforms", id: string) =>
  enHero.brief[kind].find((o) => o.id === id)?.label ?? id;

/**
 * The hero's brief: two taps that write the visitor's first WhatsApp message.
 * The served HTML is the default choice (a new app, for phones) with a working
 * link, so it reads and works without JavaScript. On a phone the platform
 * question and the proof step aside, and the send button comes before the
 * message preview, so it stays on a 360x640 first screen.
 *
 * Tracking sends which option was picked and, on send, the need as
 * `service_id`. The message text never leaves the page.
 */
export function BriefBuilder({
  locale,
  brief,
  proofs,
  whatsappUrl,
  externalLabel,
  className,
}: {
  locale: Locale;
  brief: Brief;
  proofs: Record<BriefNeedId, BriefProof>;
  whatsappUrl: string;
  externalLabel: string;
  className?: string;
}) {
  const [need, setNeed] = useState<BriefNeedId>("new_app");
  const [platform, setPlatform] = useState<BriefPlatformId>("mobile");
  const needSentence = brief.needs.find((n) => n.id === need)!.sentence;
  const platformSentence = brief.platforms.find((p) => p.id === platform)!.sentence;
  const message = `${brief.greeting} ${needSentence} ${platformSentence}`;
  const proof = proofs[need];

  const chip = (on: boolean) =>
    cn(
      "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-2 text-[0.875rem] font-medium whitespace-nowrap transition-colors duration-fast ease-fast sm:px-3",
      on ? "border-line-strong bg-ink-600 text-bone" : "border-line text-bone-70 hover:border-line-strong hover:text-bone",
    );
  const dot = (on: boolean) => (
    <span aria-hidden className={cn("size-1.5 shrink-0 rounded-pill", on ? "bg-accent" : "bg-transparent")} />
  );

  return (
    <div
      className={cn(
        "flex flex-col gap-5 rounded-[20px] border border-line bg-ink-700 p-4 sm:p-6 md:flex-row md:flex-wrap md:gap-x-8",
        className,
      )}
    >
      <div className="flex min-w-0 flex-col gap-4 md:flex-[1.3_1_400px]">
        <div role="group" aria-labelledby={`brief-title-${locale}`} className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-3">
            <h2 id={`brief-title-${locale}`} className="text-[1.25rem] leading-7 font-medium">
              {brief.title}
            </h2>
            <span className="hidden font-mono text-[0.75rem] text-bone-52 sm:inline">{brief.hint}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {brief.needs.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={need === option.id}
                onClick={() => {
                  setNeed(option.id);
                  if (option.id === "web") setPlatform("web");
                }}
                className={chip(need === option.id)}
                {...trackAttrs("brief_option_select", {
                  link_text: englishLabel("needs", option.id),
                  service_id: option.id,
                })}
              >
                {dot(need === option.id)}
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <div role="group" aria-labelledby={`brief-platform-${locale}`} className="hidden flex-col gap-2 sm:flex">
          <p id={`brief-platform-${locale}`} className="text-[0.875rem] text-bone-70">
            {brief.platformLabel}
          </p>
          <div className="grid grid-cols-3 gap-2">
            {brief.platforms.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={platform === option.id}
                onClick={() => setPlatform(option.id)}
                className={chip(platform === option.id)}
                {...trackAttrs("brief_option_select", {
                  link_text: englishLabel("platforms", option.id),
                })}
              >
                {dot(platform === option.id)}
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-2 md:flex-[1_1_300px]">
        <p className="order-2 text-[0.875rem] text-bone-70 sm:order-none">{brief.messageLabel}</p>
        <p
          aria-live="polite"
          className="order-3 rounded-[12px] rounded-ee-[4px] bg-ink-600 px-4 py-3 text-[0.875rem] leading-5 text-bone sm:order-none"
        >
          {message}
        </p>
        <span className="hidden self-end font-mono text-[0.75rem] leading-4 text-bone-52 sm:block">
          {brief.messageNote}
        </span>
        <a
          href={whatsappWith(whatsappUrl, message)}
          target="_blank"
          rel="noreferrer noopener"
          className="order-1 mb-2 flex min-h-12 items-center justify-center gap-2 rounded-md bg-accent px-5 font-medium text-on-accent transition-colors duration-fast ease-fast hover:bg-accent-bright active:bg-accent-dim sm:order-none sm:mt-auto sm:mb-0"
          {...trackAttrs("contact_channel_click", {
            channel_id: "whatsapp",
            channel_label: brief.send,
            channel_placement: "hero",
            service_id: need,
          })}
        >
          <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
          </svg>
          {brief.send}
          <span className="sr-only">{externalLabel}</span>
        </a>
      </div>

      <figure className="m-0 hidden min-w-0 flex-col gap-3 md:flex md:flex-[0.7_1_200px]">
        <p className="text-[0.875rem] text-bone-70">{brief.proofLabel}</p>
        <div className="flex items-start gap-3">
          <ProjectImage
            key={proof.file}
            file={proof.file}
            widths={[280]}
            sizes="88px"
            alt={proof.alt}
            width={proof.width}
            height={proof.height}
            loading="eager"
            className="block h-auto w-[88px] shrink-0 rounded-[12px] object-cover object-top"
          />
          <figcaption className="min-w-0 text-[0.875rem] leading-5 text-bone-70">
            <span className="block font-medium text-bone">
              <bdi>{proof.name}</bdi>
            </span>
            {proof.line}
          </figcaption>
        </div>
      </figure>
    </div>
  );
}

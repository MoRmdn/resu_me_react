import { stagger } from "@/lib/motion";
import type { LocaleProps } from "@/content/locale";
import { getCopy, ui } from "@/content/copy-i18n";
import { getProfile } from "@/content/profile-i18n";
import { findService } from "@/content/services-i18n";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WorkModels } from "@/components/sections/ServiceParts";
import { trackAttrs } from "@/lib/analytics/attrs";
import { localePath, servicePath, whatsappWith } from "@/lib/paths";
import { proofHref } from "@/lib/proof";

/**
 * What a client can hire for, how they can engage, and what happens after the
 * first message. The first section after the hero: the offer comes before the
 * work and the reviews that back it.
 *
 * Each offer answers, in order: who it is for, what it includes, where it was
 * done before, and how to ask about it. The ask opens WhatsApp with a first
 * line already written for that offer. An offer with its own page links to it
 * from its title and its Details link.
 *
 * A ruled list, one offer per row: who it is for and what it is, what it
 * includes and where it was done, and the two ways to act on it. No accent
 * here: the hero's send button holds the accent and can share this viewport.
 * How a project runs is its own section now (Process).
 */
export function Services({ locale = "en" }: LocaleProps) {
  const { servicesCopy, servicePageCopy } = getCopy(locale);
  const copy = ui[locale];
  const { channels } = getProfile(locale);
  const whatsapp = channels.find((c) => c.id === "whatsapp")!;
  const external = <span className="sr-only">{copy.external}</span>;

  return (
    <Section id="services" tone="ink-900">
      <div className="grid gap-12 lg:grid-cols-[4fr_8fr] lg:gap-16">
        <div data-reveal className="flex flex-col items-start lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>{servicesCopy.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-display-l">{servicesCopy.headline}</h2>
          <p className="mt-4 max-w-[36ch] text-body text-bone-70">{servicesCopy.blurb}</p>
          <a
            href={whatsappWith(whatsapp.url, servicesCopy.ctaMessage)}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md border border-line-strong px-4 text-[0.875rem] font-medium text-bone transition-colors duration-fast ease-fast hover:border-bone"
            {...trackAttrs("contact_channel_click", {
              channel_id: whatsapp.id,
              channel_label: servicesCopy.ctaLabel,
              channel_placement: "services",
            })}
          >
            {servicesCopy.ctaLabel}
            <span aria-hidden className="rtl:-scale-x-100">
              →
            </span>
            {external}
          </a>
        </div>

        <ul data-reveal style={stagger(1)} className="flex flex-col">
          {servicesCopy.offers.map((offer) => {
            const page = findService(offer.id, locale);
            const pageHref = page && localePath(locale, servicePath(page.slug));
            return (
              <li
                key={offer.id}
                className="grid gap-x-8 gap-y-4 border-t border-line-strong py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_auto]"
              >
                <div className="flex flex-col gap-2">
                  <h3 className="text-h3">
                    {pageHref ? (
                      <a
                        href={pageHref}
                        className="underline decoration-transparent underline-offset-4 transition-colors duration-fast ease-fast hover:decoration-bone"
                        {...trackAttrs("service_page_click", {
                          service_id: offer.id,
                          link_text: offer.title,
                          nav_location: "services_section",
                        })}
                      >
                        {offer.title}
                      </a>
                    ) : (
                      offer.title
                    )}
                  </h3>
                  <p className="text-[0.875rem] leading-5 text-bone-70">{offer.audience}</p>
                  <p className="text-[0.875rem] leading-5 text-bone-52">{offer.body}</p>
                </div>

                <div className="flex flex-col gap-3">
                  <ul aria-label={servicesCopy.includesLabel} className="flex flex-col gap-2 text-[0.875rem] leading-5 text-bone">
                    {offer.includes.map((item) => (
                      <li key={item} className="flex gap-2">
                        <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mt-px shrink-0 text-bone-52">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="font-mono text-[0.75rem] leading-4 text-bone-52">
                    {servicesCopy.proofLabel}{" "}
                    {offer.proof.map((p, i) => (
                      <span key={p.target}>
                        {i > 0 && <span aria-hidden>, </span>}
                        <a
                          href={proofHref(locale, p.target, { onHome: true })}
                          className="text-bone-70 underline decoration-line-strong underline-offset-4 transition-colors duration-fast ease-fast hover:text-bone hover:decoration-bone"
                          {...trackAttrs("service_proof_click", {
                            service_id: offer.id,
                            link_target: p.target,
                            link_text: p.name,
                          })}
                        >
                          <bdi>{p.name}</bdi>
                        </a>
                      </span>
                    ))}
                  </p>
                </div>

                <div className="flex flex-wrap items-start gap-x-4 md:flex-col md:items-stretch">
                  <a
                    href={whatsappWith(whatsapp.url, offer.message)}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-line-strong px-4 text-[0.875rem] font-medium whitespace-nowrap text-bone transition-colors duration-fast ease-fast hover:border-bone"
                    {...trackAttrs("contact_channel_click", {
                      channel_id: whatsapp.id,
                      channel_label: servicesCopy.askLabel,
                      channel_placement: "services",
                      service_id: offer.id,
                    })}
                  >
                    {servicesCopy.askLabel}
                    <span aria-hidden className="rtl:-scale-x-100">
                      →
                    </span>
                    {external}
                  </a>
                  {pageHref && (
                    <a
                      href={pageHref}
                      className="inline-flex min-h-11 items-center justify-center gap-2 text-[0.875rem] whitespace-nowrap text-bone-70 underline decoration-line-strong underline-offset-4 transition-colors duration-fast ease-fast hover:text-bone"
                      {...trackAttrs("service_page_click", {
                        service_id: offer.id,
                        link_text: servicePageCopy.detailsLabel,
                        nav_location: "services_section",
                      })}
                    >
                      {servicePageCopy.detailsLabel}
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div data-reveal style={stagger(2)} className="mt-16 md:mt-20">
        <h3 className="eyebrow text-bone-52">{servicesCopy.modelsLabel}</h3>
        <WorkModels locale={locale} placement="services" />
      </div>
    </Section>
  );
}

import { DashList, ProcessSteps, WorkModels } from "@/components/sections/ServiceParts";
import { Section, SectionTitle } from "@/components/ui/Section";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import type { servicesCopy } from "@/content/copy";
import { getCopy, ui } from "@/content/copy-i18n";
import type { Locale, LocaleProps } from "@/content/locale";
import { findService } from "@/content/services-i18n";
import { channels, sectionNumber } from "@/content/site";
import { trackAttrs } from "@/lib/analytics/attrs";
import { stagger } from "@/lib/motion";
import { localePath, servicePath, whatsappWith } from "@/lib/paths";
import { proofHref } from "@/lib/proof";

type Offer = (typeof servicesCopy.offers)[number];

const whatsapp = channels.find((channel) => channel.id === "whatsapp")!;

// The artwork follows the offer ID in both languages.
const icons: Record<Offer["id"], string> = {
  new_app: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z M9 11h6m-3-3v6m-1.5 5h3",
  existing_app: "M21 7.5a6 6 0 0 1-7.7 6.8L6.7 21a2.6 2.6 0 0 1-3.7-3.7l6.7-6.6A6 6 0 0 1 16.5 3L13 6.5l.8 3.7 3.7.8Z",
  web: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z M2 9h20M9 9v11m4-7h5m-5 3h3",
  hard_parts: "m12 2 10 5-10 5L2 7Z M2 12l10 5 10-5M2 17l10 5 10-5",
};

function ServiceOffer({ offer, locale }: { offer: Offer; locale: Locale }) {
  const { servicesCopy, servicePageCopy } = getCopy(locale);
  const page = findService(offer.id, locale);
  const pageHref = page && localePath(locale, servicePath(page.slug));

  return (
    <li className="flex flex-col bg-ink-700 p-5 xl:p-7">
      <h3 className="flex min-h-11 items-center gap-3 text-h3">
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="size-8 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={icons[offer.id]} />
        </svg>
        {pageHref ? (
          <a
            href={pageHref}
            className="flex min-h-11 items-center underline decoration-transparent underline-offset-4 transition-colors duration-fast ease-fast hover:decoration-bone"
            {...trackAttrs("service_page_click", {
              service_id: offer.id,
              link_text: offer.title,
              nav_location: "services_section",
            })}
          >
            {offer.title}
          </a>
        ) : (
          <span>{offer.title}</span>
        )}
      </h3>
      <p className="mt-3 text-caption text-bone-52">{offer.audience}</p>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-bone-70">{offer.body}</p>

      <p className="eyebrow mt-4 text-bone-52">{servicesCopy.includesLabel}</p>
      <DashList items={offer.includes} className="mt-2 flex flex-col gap-1.5 text-[0.875rem] leading-normal" />

      <div className="mt-auto pt-5">
        <p className="flex flex-wrap items-center gap-x-2.5 border-t border-line py-1 text-caption text-bone-52">
          <span>{servicesCopy.proofLabel}</span>
          {offer.proof.map((proof) => (
            <a
              key={proof.target}
              href={proofHref(locale, proof.target, { onHome: true })}
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-bone-70 underline decoration-line-strong underline-offset-4 transition-colors duration-fast ease-fast hover:text-bone hover:decoration-bone"
              {...trackAttrs("service_proof_click", {
                service_id: offer.id,
                link_target: proof.target,
                link_text: proof.name,
              })}
            >
              <bdi>{proof.name}</bdi>
            </a>
          ))}
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.875rem]">
          <a
            href={whatsappWith(whatsapp.url, offer.message)}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-line-strong px-3 font-medium transition-colors duration-fast ease-fast hover:border-bone hover:bg-ink-900"
            {...trackAttrs("contact_channel_click", {
              channel_id: whatsapp.id,
              channel_label: servicesCopy.askLabel,
              channel_placement: "services",
              service_id: offer.id,
            })}
          >
            {servicesCopy.askLabel}
            <span aria-hidden className="rtl:-scale-x-100">↗</span>
            <span className="sr-only"> {offer.title} {ui[locale].external}</span>
          </a>
          {pageHref && (
            <a
              href={pageHref}
              className="inline-flex min-h-11 items-center gap-1.5 text-bone-70 transition-colors duration-fast ease-fast hover:text-bone hover:underline hover:underline-offset-4"
              {...trackAttrs("service_page_click", {
                service_id: offer.id,
                link_text: servicePageCopy.detailsLabel,
                nav_location: "services_section",
              })}
            >
              {servicePageCopy.detailsLabel}
              <span aria-hidden className="rtl:-scale-x-100">→</span>
              <span className="sr-only"> {offer.title}</span>
            </a>
          )}
        </div>
      </div>
    </li>
  );
}

/** Reveal each block as a whole so the grid's hairlines never show through a hidden cell. */
export function Services({ locale = "en" }: LocaleProps) {
  const { servicesCopy } = getCopy(locale);

  return (
    <Section id="services" tone="ink-800">
      <div className="grid gap-8 lg:grid-cols-[4fr_8fr] lg:gap-12 xl:gap-16">
        <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionTitle
            index={sectionNumber("services")}
            eyebrow={servicesCopy.eyebrow}
            headline={servicesCopy.headline}
          />
          <p className="mt-5 max-w-[52ch] text-body text-bone-70 lg:max-w-[36ch]">{servicesCopy.blurb}</p>
          <WhatsAppLink
            locale={locale}
            label={servicesCopy.ctaLabel}
            message={servicesCopy.ctaMessage}
            placement="services"
            variant="ghost"
            className="mt-6"
          />
        </div>

        <ul
          data-reveal
          style={stagger(1)}
          className="hairline-grid overflow-hidden rounded-lg border border-line sm:grid-cols-2"
        >
          {servicesCopy.offers.map((offer) => (
            <ServiceOffer key={offer.id} offer={offer} locale={locale} />
          ))}
        </ul>
      </div>

      <div data-reveal style={stagger(2)} className="mt-12 md:mt-16">
        <h3 className="text-h2">{servicesCopy.modelsLabel}</h3>
        <WorkModels locale={locale} placement="services" />
      </div>

      <div data-reveal style={stagger(3)} className="mt-12 md:mt-16">
        <h3 className="text-h2">{servicesCopy.processLabel}</h3>
        <ProcessSteps locale={locale} />
      </div>
    </Section>
  );
}

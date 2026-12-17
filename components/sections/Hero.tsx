import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { clientCountries, clientsIn } from "@/content/clients";
import { getCopy } from "@/content/copy-i18n";
import { countryName } from "@/content/countries-i18n";
import { experiences } from "@/content/experience";
import type { Locale, LocaleProps } from "@/content/locale";
import { trackAttrs } from "@/lib/analytics/attrs";
import { stagger } from "@/lib/motion";
import { HeroDevice } from "./HeroDevice";

const firstYear = Math.min(...experiences.map((e) => Number(e.start.slice(0, 4))));
const topCountry = clientCountries.reduce((top, country) =>
  clientsIn(country, "all") > clientsIn(top, "all") ? country : top,
);

function HeroLedger({ locale }: { locale: Locale }) {
  const { ledger } = getCopy(locale).hero;
  const entries = [
    {
      label: ledger.reviews,
      value: ledger.reviewsValue,
      icon: "M12 2 15 8.6 22 9.5 16.9 14.5 18.2 21.5 12 18.1 5.8 21.5 7.1 14.5 2 9.5 9 8.6Z",
    },
    {
      label: ledger.clients,
      value: ledger.clientsValue,
      icon: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-5.6 4-5.6 16 0 20 5.6-4 5.6-16 0-20Z",
    },
    {
      label: ledger.topCountry,
      value: countryName(topCountry.id, topCountry.name, locale),
      icon: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
    },
    {
      label: ledger.since,
      value: String(firstYear),
      icon: "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 2v6M17 2v6M3 11h18",
    },
  ];

  return (
    <dl className="enter hero-ledger grid grid-cols-2 border-t border-line-strong min-[768px]:grid-cols-4" style={stagger(4)}>
      {entries.map(({ label, value, icon }) => (
        <div key={label} className="flex flex-col-reverse justify-end gap-1.5">
          <dt className="text-caption text-bone-62">{label}</dt>
          <dd className="flex items-center gap-2.5 font-mono text-[1.125rem] leading-tight font-medium tracking-[-0.04em] tabular sm:text-[1.5rem] xl:text-[1.75rem]">
            <svg aria-hidden width="24" height="24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" className="hidden shrink-0 text-bone-62 lg:block">
              <path d={icon} />
            </svg>
            <bdi>{value}</bdi>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** A static first screen. The links, phone and metrics paint with the heading. */
export function Hero({ locale = "en" }: LocaleProps) {
  const { hero, contactCopy } = getCopy(locale);
  return (
    <section id="top" className="hero mx-auto flex w-full max-w-content flex-col px-5 md:px-8">
      <div className="hero-layout grid grow items-center gap-7 py-10 sm:py-14 min-[768px]:grid-cols-[1.06fr_1fr] min-[768px]:gap-3">
        <div>
          <p className="enter flex flex-wrap items-center gap-x-3 gap-y-2 text-caption text-bone-62 sm:gap-x-4 sm:text-[0.875rem]" style={stagger(0)}>
            <span className="inline-flex items-center gap-2.5 font-medium text-jade">
              <span aria-hidden className="size-2 rounded-pill bg-jade ring-4 ring-jade/10" />
              {hero.status}
            </span>
            <span aria-hidden className="h-px w-6 bg-bone-28 max-[350px]:hidden" />
            <span>{hero.place}</span>
          </p>

          <h1 className="hero-headline rise-lcp mt-6 sm:mt-8">
            {hero.headline.map((line) => <span key={line} className="block">{line} </span>)}
          </h1>
          <p className="rise-lcp mt-5 max-w-[49ch] text-body-l text-pretty text-bone-70 sm:mt-7">{hero.intro}</p>
          <div className="hero-actions rise-lcp mt-7 flex flex-wrap items-center gap-2 sm:mt-9 sm:gap-3">
            <WhatsAppLink
              locale={locale}
              label={hero.primaryCta.label}
              message={contactCopy.whatsappMessage}
              placement="hero"
            />
            <ButtonLink
              variant="ghost"
              href={hero.secondaryCta.href}
              track={trackAttrs("cta_click", {
                cta_id: "hero_see_work",
                link_text: hero.secondaryCta.label,
              })}
            >
              {hero.secondaryCta.label}
              <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 1v13m-5-5 5 5 5-5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </ButtonLink>
          </div>
        </div>

        <HeroDevice phone={hero.phone} />
      </div>
      <HeroLedger locale={locale} />
    </section>
  );
}

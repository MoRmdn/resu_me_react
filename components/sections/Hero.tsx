import type { LocaleProps } from "@/content/locale";
import { getCopy, ui } from "@/content/copy-i18n";
import { getProjects } from "@/content/projects-i18n";
import { experiences } from "@/content/experience";
import { clientCountries, clientsIn } from "@/content/clients";
import { countryName } from "@/content/countries-i18n";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { projectNames } from "@/lib/projectNames";
import { trackAttrs } from "@/lib/analytics/attrs";
import { stagger } from "@/lib/motion";
import { whatsappWith } from "@/lib/paths";

/**
 * An achievement that opens on a figure ("25% increase in appointment
 * bookings") is set as the figure, large, over the rest of the sentence. Any
 * other achievement, and every Arabic one, is set as written.
 */
const LEADING_FIGURE = /^(\d+(?:\.\d+)?%)\s+(.+)$/;

/**
 * The hero is a scroll story. Every word is in the served HTML, and without
 * scroll-driven animations (or with reduced motion) it lays out as a finished
 * page: the intro, one phone beside the three projects, then the ledger strip.
 * Where the browser supports them, `.hero-story` in globals.css pins the stage
 * for three screens of scrolling: the intro lifts away, the phone rises to the
 * middle, and its screen changes from one project to the next while that
 * project's line and result sit beside it. No JavaScript is involved.
 */
export function Hero({ locale = "en" }: LocaleProps) {
  const { hero, contactCopy } = getCopy(locale);
  const { orderedProjects } = getProjects(locale);
  const firstYear = Math.min(...experiences.map((e) => Number(e.start.slice(0, 4))));
  // The country with the most client accounts, whichever it is when the data changes.
  const topCountry = clientCountries.reduce((top, c) => (clientsIn(c, "all") > clientsIn(top, "all") ? c : top));
  const comma = locale === "ar" ? "، " : ", ";

  const ledger = [
    { label: hero.ledger.reviews, value: hero.ledger.reviewsValue },
    { label: hero.ledger.clients, value: hero.ledger.clientsValue },
    { label: hero.ledger.topCountry, value: countryName(topCountry.id, topCountry.name, locale) },
    { label: hero.ledger.since, value: String(firstYear) },
  ];

  const chapters = hero.promos.flatMap((promo) => {
    const project = orderedProjects.find((p) => p.slug === promo.slug);
    if (!project) return [];
    const figure = project.achievement.match(LEADING_FIGURE);
    return [{ promo, project, name: projectNames(project.title).name, figure }];
  });

  return (
    <section id="top" className="hero-story relative">
      <div className="hero-story__track">
        <div className="hero-story__stage mx-auto grid w-full max-w-content px-5 pt-28 md:px-8 md:pt-36 lg:grid-cols-[5fr_7fr] lg:gap-x-14">
          <div className="hero-story__lift contents">
            {/* The intro and both actions paint with the headline, so a way to
                get in touch is on screen from the first frame. They only move. */}
            <div className="hero-story__intro flex flex-col items-start lg:col-span-2 lg:items-center lg:text-center">
              <p className="enter flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.875rem] text-bone-70 lg:justify-center" style={stagger(0)}>
                <span className="inline-flex items-center gap-2 font-medium text-jade">
                  <span aria-hidden className="size-[7px] rounded-pill bg-jade" />
                  {hero.status}
                </span>
                <span aria-hidden className="h-px w-6 bg-line-strong" />
                <span>
                  {hero.role}
                  {comma}
                  {hero.place}
                </span>
              </p>

              <h1 className="hero-headline rise-lcp mt-7">{hero.headline.join(" ")}</h1>

              <p className="rise-lcp mt-6 max-w-[40rem] text-body-l text-bone-70">{hero.intro}</p>
              <div className="rise-lcp mt-8 flex flex-wrap gap-3 lg:justify-center">
                <a
                  href={whatsappWith(hero.primaryCta.href, contactCopy.whatsappMessage)}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-md bg-copper px-5 font-semibold text-on-copper transition-colors duration-fast ease-fast hover:bg-copper-bright active:bg-copper-dim"
                  {...trackAttrs("contact_channel_click", {
                    channel_id: "whatsapp",
                    channel_label: hero.primaryCta.label,
                    channel_placement: "hero",
                  })}
                >
                  {hero.primaryCta.label}
                  <span aria-hidden className="rtl:-scale-x-100">→</span>
                  <span className="sr-only">{ui[locale].external}</span>
                </a>
                <a
                  href={hero.secondaryCta.href}
                  className="inline-flex min-h-12 items-center rounded-md border border-line-strong px-5 font-medium text-bone transition-colors duration-fast ease-fast hover:border-bone"
                  {...trackAttrs("cta_click", {
                    cta_id: "hero_see_work",
                    link_text: hero.secondaryCta.label,
                  })}
                >
                  {hero.secondaryCta.label}
                </a>
              </div>
            </div>

            <figure className="hero-story__phone mt-14 w-[232px] justify-self-center lg:w-[272px] lg:self-start">
              <figcaption className="sr-only">{hero.figureCaption}</figcaption>
              <div className="hero-story__device enter rounded-[40px] bg-device p-2" style={stagger(3)}>
                <div className="hero-story__screen relative aspect-[1200/2601] overflow-hidden rounded-[32px] bg-ink-800">
                  {chapters.map(({ promo }, i) => (
                    <div key={promo.slug} className="hero-story__shot absolute inset-0">
                      <ProjectImage
                        file={promo.file}
                        widths={[280, 560]}
                        sizes="(min-width: 1040px) 300px, 232px"
                        alt={promo.alt}
                        width={promo.width}
                        height={promo.height}
                        loading={i === 0 ? "eager" : "lazy"}
                        className="block h-full w-full object-cover object-top"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </figure>
          </div>

          <ol className="hero-story__chapters mt-14 border-y border-line lg:self-center">
            {chapters.map(({ promo, project, name, figure }) => (
              <li
                key={promo.slug}
                className="hero-story__chapter grid gap-3 border-line py-7 not-last:border-b md:grid-cols-[3fr_2fr] md:gap-8"
              >
                <div className="hero-story__lede">
                  <p className="text-caption text-bone-52">
                    {project.category}
                    {comma}
                    {project.country}
                  </p>
                  <p className="hero-story__name mt-1.5 text-h1 wide">
                    <bdi>{name}</bdi>
                  </p>
                  <p className="hero-story__line mt-3 text-bone-70">{project.description}</p>
                </div>
                <p className="hero-story__result self-end text-h3">
                  {figure ? (
                    <>
                      <span className="hero-story__figure block font-mono font-medium tabular">{figure[1]}</span>
                      {figure[2]}
                    </>
                  ) : (
                    project.achievement
                  )}
                </p>
              </li>
            ))}
          </ol>

          <div aria-hidden className="hero-story__dots">
            {chapters.map(({ promo }) => (
              <span key={promo.slug} />
            ))}
          </div>
        </div>
      </div>

      <div className="hero-story__ledger mx-auto w-full max-w-content px-5 pt-14 pb-16 md:px-8">
        <dl style={stagger(7)} className="enter hairline-grid grid-cols-2 border-y border-line md:grid-cols-4">
          {ledger.map(({ label, value }) => (
            <div key={label} className="bg-ink-900 py-4.5 pe-4.5 md:ps-4.5 md:first:ps-0">
              <dt className="text-caption text-bone-52">{label}</dt>
              <dd className="mt-1.5 font-mono text-[0.9375rem] tabular">
                <bdi>{value}</bdi>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

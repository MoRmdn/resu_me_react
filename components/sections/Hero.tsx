import type { LocaleProps } from "@/content/locale";
import { getCopy, ui } from "@/content/copy-i18n";
import { getProjects } from "@/content/projects-i18n";
import { experiences } from "@/content/experience";
import { clientCountries, clientsIn } from "@/content/clients";
import { countryName } from "@/content/countries-i18n";
import { reviewPlatforms, reviewTotal } from "@/content/reviews";
import type { BriefNeedId } from "@/content/copy";
import { projectNames } from "@/lib/projectNames";
import { stagger } from "@/lib/motion";
import { BriefBuilder, type BriefProof } from "./BriefBuilder";
import { LocalTime } from "./LocalTime";

const SCENE_DIR = "/images/hero";

/**
 * The first screen, on the indigo band: the status and Mansoura's time, the
 * headline, the intro, then the brief, a tool that writes the visitor's first
 * WhatsApp message in two taps, and the strip of counted proof. Behind the
 * text sits one decorative scene, a phone glowing on a desk at night, faded
 * into the ground so the headline sits on calm dark space.
 *
 * Nothing scrolls, pins or waits: the headline, intro and brief only move
 * (`.rise-lcp`), so the send button is on screen from the first frame.
 */
export function Hero({ locale = "en" }: LocaleProps) {
  const { hero } = getCopy(locale);
  const { orderedProjects } = getProjects(locale);
  const firstYear = Math.min(...experiences.map((e) => Number(e.start.slice(0, 4))));
  // The country with the most client accounts, whichever it is when the data changes.
  const topCountry = clientCountries.reduce((top, c) => (clientsIn(c, "all") > clientsIn(top, "all") ? c : top));
  const comma = locale === "ar" ? "، " : ", ";

  const proofs = Object.fromEntries(
    hero.brief.needs.map(({ id }) => {
      const { slug, line } = hero.brief.proofs[id];
      const project = orderedProjects.find((p) => p.slug === slug);
      const asset = project?.media?.asset;
      if (!project || !asset) throw new Error(`Hero brief: no project art for "${slug}"`);
      const proof: BriefProof = {
        file: asset.file,
        width: asset.width,
        height: asset.height,
        alt: asset.alt,
        name: `${projectNames(project.title).name}${comma}${project.country}`,
        line,
      };
      return [id, proof];
    }),
  ) as Record<BriefNeedId, BriefProof>;

  const stats = [
    { figure: String(reviewTotal), caption: hero.stats.reviews },
    { figure: String(reviewPlatforms.length), caption: hero.stats.marketplaces },
    {
      figure: String(clientCountries.length),
      caption: hero.stats.countries.replace("{country}", countryName(topCountry.id, topCountry.name, locale)),
    },
    { figure: String(firstYear), caption: hero.stats.since },
  ];

  const scene = (ext: string) =>
    [960, 1280].map((w) => `${SCENE_DIR}/${hero.scene.file}-${w}.${ext} ${w}w`).join(", ");

  return (
    <section id="top" className="band relative overflow-hidden bg-ink-900 text-bone">
      <div aria-hidden className="hero-scene">
        <picture>
          <source type="image/avif" srcSet={scene("avif")} sizes="100vw" />
          <source type="image/webp" srcSet={scene("webp")} sizes="100vw" />
          <img
            src={`${SCENE_DIR}/${hero.scene.file}-1280.webp`}
            alt=""
            width={hero.scene.width}
            height={hero.scene.height}
            decoding="async"
          />
        </picture>
      </div>

      <div className="relative mx-auto w-full max-w-content px-5 pt-4 pb-10 md:px-8 md:pt-10">
        <div className="flex flex-col items-start gap-4 md:gap-6">
          <p className="enter flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.875rem] leading-5 text-bone-70" style={stagger(0)}>
            <span aria-hidden className="size-2 rounded-pill bg-jade" />
            {hero.status}
            <LocalTime template={hero.localTime} className="font-mono text-[0.75rem] text-bone-52" />
          </p>

          <h1 className="hero-headline rise-lcp max-w-[45rem]">{hero.headline.join(" ")}</h1>

          <p className="rise-lcp max-w-[35rem] text-body-l text-bone-70">
            <span className="sm:hidden">{hero.introShort}</span>
            <span className="hidden sm:inline">{hero.intro}</span>
          </p>
        </div>

        <BriefBuilder
          locale={locale}
          brief={hero.brief}
          proofs={proofs}
          whatsappUrl={hero.primaryCta.href}
          externalLabel={ui[locale].external}
          className="rise-lcp mt-6 md:mt-8"
        />

        <ul style={stagger(4)} className="enter mt-8 flex flex-wrap border-t border-line">
          {stats.map(({ figure, caption }) => (
            <li key={caption} className="flex basis-1/2 items-baseline gap-3 pt-5 pe-4 md:flex-1 md:basis-[220px] md:pe-6">
              <span className="font-mono text-[1.5rem] leading-8 font-medium tabular md:text-[1.75rem]">{figure}</span>
              <span className="text-[0.875rem] leading-5 text-bone-70">{caption}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

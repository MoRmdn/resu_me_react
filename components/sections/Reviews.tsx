import { PlatformMark } from "@/components/brand/PlatformMark";
import { ClientMap } from "@/components/sections/ClientMap";
import { ReviewGrid } from "@/components/ui/ReviewGrid";
import { Section, SectionTitle } from "@/components/ui/Section";
import { SectionContact } from "@/components/ui/SectionContact";
import { getCopy, ui } from "@/content/copy-i18n";
import type { Locale, LocaleProps } from "@/content/locale";
import { projectReviewIds } from "@/content/projects";
import { reviewPlatforms, reviews, initialReviewIds, selectedReviews } from "@/content/reviews";
import { sectionNumber } from "@/content/site";
import { trackAttrs } from "@/lib/analytics/attrs";
import { cn } from "@/lib/cn";

function MarketplaceStrip({ locale }: { locale: Locale }) {
  const { reviewsCopy } = getCopy(locale);
  const copy = ui[locale];
  return (
    <ul data-reveal className="hairline-grid overflow-hidden rounded-lg border border-line md:grid-cols-5">
      {reviewPlatforms.map((platform) => (
        <li key={platform.id} data-platform={platform.id} className="bg-ink-700">
          <a
            href={platform.url}
            target="_blank"
            rel="noreferrer noopener"
            className={cn(
              "group grid h-full min-h-14 grid-cols-[4.25rem_1fr_auto_auto] items-center gap-x-2 px-3 py-2 sm:px-5",
              "md:grid-cols-[1fr_auto] md:grid-rows-[1.5rem_auto] md:gap-x-1 md:gap-y-3 md:px-2.5 md:py-4",
              "lg:gap-x-2 lg:px-4 xl:px-5",
              "transition-colors duration-fast ease-fast hover:bg-ink-600 focus-visible:-outline-offset-2",
            )}
            {...trackAttrs("review_platform_click", {
              platform_id: platform.id,
              platform_label: platform.label,
              review_count: platform.count,
            })}
          >
            <PlatformMark
              platform={platform.id}
              label={platform.label}
              className="review-card__mark"
            />
            <span className="flex items-baseline gap-1.5 text-caption text-bone-70">
              <span className="shrink-0 font-mono text-[1.25rem] leading-none font-medium text-bone tabular">
                {platform.count}
              </span>
              <span>
                {locale === "en" ? platform.countLabel : platform.id === "upwork" ? copy.completedJobs : copy.reviews}
              </span>
            </span>
            <span
              role="img"
              aria-label={copy.rating}
              className="inline-flex items-center gap-1 font-mono text-caption text-bone-70 tabular"
            >
              <span aria-hidden className="review-card__star" />
              {reviewsCopy.scoreLabel}
            </span>
            <svg
              aria-hidden
              width="16"
              height="16"
              viewBox="0 0 16 16"
              className="justify-self-end text-bone-52 group-hover:text-bone md:col-start-2 md:row-start-1 rtl:-scale-x-100"
            >
              <path d="M3 13 13 3M4 3h9v9" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span className="sr-only">{copy.external}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Reviews({ locale = "en" }: LocaleProps) {
  const { reviewsCopy } = getCopy(locale);
  // A review shown in a project's details is not repeated here.
  const remaining = reviews.filter(
    (r) => !initialReviewIds.includes(r.id) && !projectReviewIds.includes(r.id),
  );
  return (
    <Section id="reviews" tone="ink-800" className="overflow-x-clip">
      <div data-reveal className="mb-8 grid items-end gap-4 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <div>
          <SectionTitle
            index={sectionNumber("reviews")}
            eyebrow={reviewsCopy.eyebrow}
            headline={reviewsCopy.headline}
          />
        </div>
        <p className="max-w-[46ch] text-body text-bone-70">{reviewsCopy.blurb}</p>
      </div>

      <MarketplaceStrip locale={locale} />
      <ReviewGrid
        locale={locale}
        initial={selectedReviews(initialReviewIds)}
        remaining={remaining}
        moreLabel={ui[locale].moreReviews}
        fewerLabel={ui[locale].fewerReviews}
      />
      <p className="mt-6 text-caption text-bone-52">{reviewsCopy.note}</p>

      <ClientMap locale={locale} />

      <SectionContact locale={locale} placement="reviews" className="mt-12" />
    </Section>
  );
}

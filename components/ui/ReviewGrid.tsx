import type { Locale } from "@/content/locale";
import type { Review } from "@/content/reviews";
import { trackAttrs } from "@/lib/analytics/attrs";
import { stagger } from "@/lib/motion";
import { ReviewCard } from "./ReviewCard";

function ReviewList({
  locale,
  reviews,
  reveal,
}: {
  locale: Locale;
  reviews: readonly Review[];
  reveal?: boolean;
}) {
  return (
    <ul className="review-list">
      {reviews.map((review, i) => (
        <li
          key={review.id}
          className="review-slot"
          data-reveal={reveal}
          style={reveal ? stagger(i % 3) : undefined}
        >
          <ReviewCard review={review} locale={locale} />
        </li>
      ))}
    </ul>
  );
}

/** Each page selects its own reviews. Both lists ship in the static HTML. */
export function ReviewGrid({
  locale,
  initial,
  remaining,
  moreLabel,
  fewerLabel,
}: {
  locale: Locale;
  initial: readonly Review[];
  remaining: readonly Review[];
  moreLabel: (count: number) => string;
  fewerLabel: string;
}) {
  return (
    <div className="review-grid mt-8">
      <ReviewList locale={locale} reviews={initial} reveal />
      {remaining.length > 0 && (
        <details className="reviews-more group mt-6">
          <summary
            className="inline-flex min-h-11 cursor-pointer list-none items-center gap-3 rounded-md border border-line-strong px-5 text-[0.875rem] font-medium text-bone transition-colors duration-fast ease-fast hover:border-bone [&::-webkit-details-marker]:hidden"
            {...trackAttrs("reviews_expand", { toggle_action: "open" })}
          >
            <span className="when-closed">{moreLabel(remaining.length)}</span>
            <span className="when-open">{fewerLabel}</span>
            <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" className="shrink-0 group-open:rotate-45">
              <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </summary>
          <ReviewList locale={locale} reviews={remaining} />
        </details>
      )}
    </div>
  );
}

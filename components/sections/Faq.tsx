import type { LocaleProps } from "@/content/locale";
import { getCopy } from "@/content/copy-i18n";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { trackAttrs } from "@/lib/analytics/attrs";

/**
 * What clients ask before a project starts. Native <details>, so every answer
 * is in the served HTML and opens without JavaScript; the first stands open.
 * The same items feed the homepage's FAQPage structured data.
 */
export function Faq({ locale = "en" }: LocaleProps) {
  const { faqCopy } = getCopy(locale);
  return (
    <Section id="faq" tone="ink-900">
      <div className="grid items-start gap-8 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <div data-reveal className="flex flex-col gap-3">
          <Eyebrow>{faqCopy.eyebrow}</Eyebrow>
          <h2 className="text-display-l">{faqCopy.headline}</h2>
        </div>
        <div data-reveal className="border-b border-line-strong">
          {faqCopy.items.map((item, i) => (
            <details key={item.id} open={i === 0} className="group border-t border-line-strong">
              <summary
                className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden"
                {...trackAttrs("faq_toggle", { link_text: item.q, toggle_action: "open" })}
              >
                {item.q}
                <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="shrink-0 text-bone-52 transition-transform duration-fast ease-fast group-open:rotate-45">
                  <path d="M5 12h14M12 5v14" />
                </svg>
              </summary>
              <p className="max-w-[62ch] pb-6 text-bone-70">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

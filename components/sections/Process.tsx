import type { LocaleProps } from "@/content/locale";
import { getCopy } from "@/content/copy-i18n";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ProcessSteps } from "@/components/sections/ServiceParts";

/** How a project runs, after the reviews: four steps and what each delivers. */
export function Process({ locale = "en" }: LocaleProps) {
  const { processCopy } = getCopy(locale);
  return (
    <Section id="process" tone="ink-800">
      <div data-reveal className="mb-10 flex max-w-[40rem] flex-col gap-3">
        <Eyebrow>{processCopy.eyebrow}</Eyebrow>
        <h2 className="text-display-l">{processCopy.headline}</h2>
      </div>
      <div data-reveal>
        <ProcessSteps locale={locale} />
      </div>
    </Section>
  );
}

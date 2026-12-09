import type { LocaleProps } from "@/content/locale";
import { getCopy } from "@/content/copy-i18n";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ProjectExplorer } from "@/components/sections/ProjectExplorer";
import { getProjects } from "@/content/projects-i18n";
import { ReviewCard } from "@/components/ui/ReviewCard";
import { SectionContact } from "@/components/ui/SectionContact";
import { selectedReviews } from "@/content/reviews";

/**
 * The work: every project in content order, in the explorer. A project's one
 * client review (`reviewId`) is rendered here on the server and handed to its
 * panel, and the Reviews section leaves it out, so the quote appears once.
 */
export function Projects({ locale = "en" }: LocaleProps) {
  const { projectsCopy } = getCopy(locale);
  const { orderedProjects } = getProjects(locale);
  const reviews = Object.fromEntries(
    orderedProjects
      .filter((p) => p.reviewId)
      .map((p) => [p.slug, <ReviewCard key={p.slug} review={selectedReviews([p.reviewId!])[0]} locale={locale} />]),
  );
  return (
    <Section id="projects" tone="ink-800">
      <div data-reveal className="mb-10 flex max-w-[40rem] flex-col gap-3">
        <Eyebrow>{projectsCopy.eyebrow}</Eyebrow>
        <h2 className="text-display-l">{projectsCopy.headline}</h2>
        <p className="text-body text-bone-70">{projectsCopy.intro(orderedProjects.length)}</p>
      </div>

      <ProjectExplorer locale={locale} projects={orderedProjects} reviews={reviews} />

      <SectionContact locale={locale} placement="projects" className="mt-4" />
    </Section>
  );
}

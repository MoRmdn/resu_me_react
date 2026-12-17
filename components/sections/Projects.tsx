import type { LocaleProps } from "@/content/locale";
import { getCopy } from "@/content/copy-i18n";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FeaturedPanel } from "@/components/sections/FeaturedPanel";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { getProjects } from "@/content/projects-i18n";
import { ReviewCard } from "@/components/ui/ReviewCard";
import { SectionContact } from "@/components/ui/SectionContact";
import { selectedReviews } from "@/content/reviews";

/**
 * The work: the featured projects as full-width panels, then the rest as a
 * gallery of tiles. Each project's art sits on its app's own colour. A
 * project's one client review (`reviewId`) is rendered here on the server and
 * handed to its panel, and the Reviews section leaves it out, so the quote
 * appears once.
 */
export function Projects({ locale = "en" }: LocaleProps) {
  const { projectsCopy } = getCopy(locale);
  const { featuredProjects, galleryProjects, orderedProjects } = getProjects(locale);
  return (
    <Section id="projects" tone="ink-800">
      <div data-reveal className="mb-10 flex max-w-[40rem] flex-col gap-3">
        <Eyebrow>{projectsCopy.eyebrow}</Eyebrow>
        <h2 className="text-display-l">{projectsCopy.headline}</h2>
        <p className="text-body text-bone-70">{projectsCopy.intro(orderedProjects.length)}</p>
      </div>

      <div className="flex flex-col gap-4">
        {featuredProjects.map((project, i) => (
          <FeaturedPanel
            key={project.slug}
            locale={locale}
            project={project}
            flip={i % 2 === 1}
            review={
              project.reviewId && (
                <ReviewCard review={selectedReviews([project.reviewId])[0]} locale={locale} />
              )
            }
          />
        ))}
      </div>

      <div className="mt-16 border-t border-line pt-5 md:mt-18">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <h3 className="text-h2">{projectsCopy.galleryHeadline}</h3>
          <p className="font-mono text-[0.8125rem] text-bone-52 tabular">
            {projectsCopy.galleryNote(galleryProjects.length)}
          </p>
        </div>
      </div>

      <ProjectGallery locale={locale} projects={galleryProjects} />

      <SectionContact locale={locale} placement="projects" className="mt-8" />
    </Section>
  );
}

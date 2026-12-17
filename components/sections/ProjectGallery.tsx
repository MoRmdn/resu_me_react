"use client";

import { useState } from "react";
import { IconTile } from "@/components/ui/IconTile";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { SocialStrip } from "@/components/ui/ProjectPlate";
import { CaseStudyLink, ProjectDetail, ProjectLinks } from "@/components/ui/ProjectMeta";
import { hasCaseStudy } from "@/content/case-studies";
import { getCopy } from "@/content/copy-i18n";
import type { Locale, LocaleProps } from "@/content/locale";
import type { Project } from "@/content/types";
import { attentionAttrs, projectParams, trackAttrs } from "@/lib/analytics/attrs";
import { track } from "@/lib/analytics/gtag";
import { cn } from "@/lib/cn";
import { projectColour } from "@/lib/projectColour";
import { useHydrated } from "@/lib/useHydrated";
import { useKeepInView } from "@/lib/useKeepInView";

const panelId = (slug: string) => `proj-panel-${slug}`;
const tileId = (slug: string) => `proj-tile-${slug}`;

/**
 * Everything that is not a featured panel, as a wall of art, each piece on its
 * app's own colour.
 *
 * The signature moment lives here now. Opening a tile does not navigate, modal
 * or crossfade: the tile highlights and a detail plane opens
 * under its row. Every plane stays in the DOM so the copy and application IDs
 * are in the served HTML. Closed planes are CSS-hidden before hydration and
 * inert afterwards; without JavaScript they all stand open.
 *
 * The first tile spans two columns, which is what makes seven tiles fill both
 * the 2- and the 4-column grid exactly. A different count leaves a hole, so
 * move the span if the list changes.
 */
export function ProjectGallery({ projects, locale = "en" }: { projects: Project[] } & LocaleProps) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  useKeepInView(openSlug && panelId(openSlug));

  function close(slug: string) {
    setOpenSlug(null);
    // Focus would otherwise drop to <body> when the plane goes inert.
    document.getElementById(tileId(slug))?.focus({ preventScroll: true });
  }

  return (
    <div
      className="grid grid-flow-dense grid-cols-2 gap-x-4 lg:grid-cols-4"
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !openSlug) return;
        const project = projects.find((p) => p.slug === openSlug);
        if (project) {
          track("project_toggle", {
            ...projectParams(project, "gallery"),
            toggle_action: "close",
            toggle_method: "escape",
          });
        }
        close(openSlug);
      }}
    >
      {projects.map((project, i) => (
        <GalleryItem
          locale={locale}
          key={project.slug}
          project={project}
          wide={i === 0}
          isOpen={openSlug === project.slug}
          onToggle={() => setOpenSlug(openSlug === project.slug ? null : project.slug)}
          onClose={() => close(project.slug)}
        />
      ))}
    </div>
  );
}

function GalleryItem({
  locale = "en",
  project,
  wide,
  isOpen,
  onToggle,
  onClose,
}: {
  locale?: Locale;
  project: Project;
  wide: boolean;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  const { projectsCopy } = getCopy(locale);
  const hydrated = useHydrated();
  const asset = project.media?.asset;
  const icon = project.media?.icon;
  const params = projectParams(project, "gallery");

  return (
    <>
      <div className={cn("pb-4", wide && "col-span-2")}>
        <article
          id={project.slug}
          data-open={isOpen}
          className={cn(
            "gallery-tile relative flex h-full scroll-mt-24 overflow-hidden rounded-lg border",
            wide ? "min-h-56 flex-row" : "flex-col",
            isOpen
              ? "border-line-strong bg-ink-600"
              : "border-line bg-ink-700",
          )}
          {...attentionAttrs("project", params, { dwell: false })}
        >
          {/* Plate 04 rules for all of them: shown whole, never cropped, and the
              colour either side is correct rather than a gap to close. */}
          <div
            style={{ backgroundColor: projectColour(project.slug) }}
            className={cn(
              "relative shrink-0 overflow-hidden",
              wide
                ? "w-[44%] border-e border-line"
                : "aspect-[5/6] border-b border-line sm:aspect-[4/3] lg:aspect-[5/6]",
            )}
          >
            {asset ? (
              <ProjectImage
                file={asset.file}
                widths={[280, 560]}
                sizes="(min-width: 1040px) 170px, 40vw"
                alt={asset.alt}
                width={asset.width}
                height={asset.height}
                className={cn(
                  "absolute top-1/2 left-1/2 block h-[calc(100%-2rem)] w-auto max-w-[calc(100%-1.5rem)] -translate-x-1/2 -translate-y-1/2 rounded-md object-contain",
                  asset.bezel !== false && "border border-line-strong",
                )}
              />
            ) : (
              // No art to seat: a monogram, so the plate reads as set rather
              // than as an image that failed to load.
              <span
                aria-hidden
                className="absolute inset-0 flex items-center justify-center font-mono text-[clamp(3.5rem,7vw,5.5rem)] tracking-[-0.04em] text-bone-18"
              >
                {project.title.slice(0, 2)}
              </span>
            )}
          </div>

          <span
            aria-hidden
            className="gallery-tile__plus absolute top-3 end-3 flex size-7 items-center justify-center rounded-sm border border-line bg-ink-700 text-bone-52"
          >
            +
          </span>

          <div className="flex flex-1 flex-col gap-3 p-4 md:p-5">
            <div className="flex items-center gap-3">
              {icon && (
                <IconTile icon={icon} title={project.title} size={40} className="hidden sm:flex" />
              )}
              <h4 className="text-h3">
                {/* Stretched over the whole tile, so the name of the control is
                    the project and not the alt text of its art. */}
                <button
                  id={tileId(project.slug)}
                  type="button"
                  onClick={onToggle}
                  aria-expanded={isOpen}
                  aria-controls={panelId(project.slug)}
                  className="text-start after:absolute after:inset-0 after:content-['']"
                  {...trackAttrs("project_toggle", {
                    ...params,
                    toggle_action: isOpen ? "close" : "open",
                    toggle_method: "tile",
                  })}
                >
                  {project.title}
                </button>
              </h4>
            </div>

            <p className="text-caption leading-normal text-bone-52">
              {project.category} &middot; {project.country}
            </p>

            <p className="text-caption text-bone-52">
              {projectsCopy.availability[project.availability]}
            </p>

            {wide && (
              <>
                {/* Shown at every width: the plane below leaves both out for
                    this tile, so hiding them here hid them from phones. */}
                <p className="text-caption text-bone-70">{project.description}</p>
                <p className="mt-auto border-t border-line pt-3 font-mono text-[0.78125rem] text-bone-52">
                  {project.achievement}
                </p>
              </>
            )}
          </div>
        </article>
      </div>

      <div
        id={panelId(project.slug)}
        className="disclosure col-span-full scroll-mt-24"
        data-open={isOpen}
        inert={hydrated && !isOpen}
        {...attentionAttrs("project", params)}
      >
        <div>
          <DetailPlane locale={locale} project={project} onTile={wide} onClose={onClose} />
        </div>
      </div>
    </>
  );
}

function DetailPlane({
  locale = "en",
  project,
  onTile,
  onClose,
}: {
  locale?: Locale;
  project: Project;
  /** The wide tile already carries the description and outcome on its face. */
  onTile: boolean;
  onClose: () => void;
}) {
  const { projectsCopy } = getCopy(locale);
  return (
    <div className="mb-3.5 rounded-lg border border-line bg-ink-700 p-6 md:p-9">
      <div className="flex items-start justify-between gap-4">
        <p className="text-h2">{project.title}</p>
        <button
          type="button"
          onClick={onClose}
          className="eyebrow inline-flex min-h-11 shrink-0 items-center text-bone-52 transition-colors duration-fast ease-fast hover:text-bone"
          {...trackAttrs("project_toggle", {
            ...projectParams(project, "gallery"),
            toggle_action: "close",
            toggle_method: "close_button",
          })}
        >
          {projectsCopy.closeLabel} &uarr;
        </button>
      </div>

      <ProjectDetail
        locale={locale}
        project={project}
        descriptionOnFace={onTile}
        outcomeOnFace={onTile}
        className="mt-4"
      >
        {hasCaseStudy(project.slug) && (
          <div>
            <CaseStudyLink locale={locale} project={project} placement="gallery" />
          </div>
        )}
        <ProjectLinks locale={locale} project={project} placement="gallery" />
        {/* A second way out at the foot: the one at the top has scrolled away
            by the time a phone reader reaches the end. */}
        <button
          type="button"
          onClick={onClose}
          className="eyebrow mt-auto inline-flex min-h-11 items-center self-start text-bone-52 transition-colors duration-fast ease-fast hover:text-bone"
          {...trackAttrs("project_toggle", {
            ...projectParams(project, "gallery"),
            toggle_action: "close",
            toggle_method: "close_button",
          })}
        >
          {projectsCopy.closeLabel} &uarr;
        </button>
      </ProjectDetail>

      {project.media?.social && (
        <div className="mt-8 border-t border-line pt-6">
          <p className="eyebrow mb-3 text-bone-52">{projectsCopy.socialLabel}</p>
          <div className="max-w-[640px]">
            <SocialStrip social={project.media.social} />
          </div>
        </div>
      )}
    </div>
  );
}

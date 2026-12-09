"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/content/locale";
import type { Project } from "@/content/types";
import { getCopy, ui } from "@/content/copy-i18n";
import { hasCaseStudy } from "@/content/case-studies";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { ProjectDetail } from "@/components/ui/ProjectMeta";
import { attentionAttrs, projectParams, trackAttrs } from "@/lib/analytics/attrs";
import type { EventParams } from "@/lib/analytics/catalog";
import { projectNames } from "@/lib/projectNames";
import { caseStudyPath, localePath } from "@/lib/paths";
import { cn } from "@/lib/cn";

/** Light project colours carry ink; every other panel carries white. */
const LIGHT_PANELS = new Set(["saber-yamen", "opermis"]);

const panelColour = (slug: string) => `var(--color-project-${slug})`;

/**
 * The homepage's work: every project in one list, and one panel in that
 * project's own colour beside it. Choosing a row swaps the panel; a "Seen in"
 * link or any `#slug` address chooses that project and scrolls to it.
 *
 * Every panel is in the served HTML. CSS hides the ones not chosen only when
 * scripting is on (`.explorer-panel` in globals.css), so crawlers and no-JS
 * visitors get all twelve, open. The long story, the client review and the
 * application id sit in each panel's native "Project details" disclosure.
 */
export function ProjectExplorer({
  locale,
  projects,
  reviews,
}: {
  locale: Locale;
  projects: Project[];
  /** The one client review about a project, rendered on the server, by slug. */
  reviews: Partial<Record<string, React.ReactNode>>;
}) {
  const { projectsCopy } = getCopy(locale);
  const [active, setActive] = useState(projects[0].slug);
  const scrollTo = useRef<"start" | "nearest" | null>(null);

  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!projects.some((p) => p.slug === id)) return;
      scrollTo.current = "start";
      setActive(id);
    };
    fromHash();
    addEventListener("hashchange", fromHash);
    return () => removeEventListener("hashchange", fromHash);
  }, [projects]);

  useEffect(() => {
    const block = scrollTo.current;
    if (!block) return;
    scrollTo.current = null;
    document.getElementById(active)?.scrollIntoView({ block });
  }, [active]);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
      <ul aria-label={projectsCopy.listLabel} className="flex flex-col gap-1">
        {projects.map((project) => {
          const on = project.slug === active;
          return (
            <li key={project.slug}>
              <button
                type="button"
                aria-pressed={on}
                aria-controls={project.slug}
                onClick={() => {
                  // On a phone the panel is under the list: bring it up.
                  scrollTo.current = "nearest";
                  setActive(project.slug);
                }}
                className={cn(
                  "flex min-h-14 w-full items-center gap-3 rounded-md border px-4 py-2 text-start transition-colors duration-fast ease-fast",
                  on ? "border-line-strong bg-ink-700" : "border-transparent hover:border-line",
                )}
                {...trackAttrs("project_toggle", {
                  ...projectParams(project, "explorer"),
                  toggle_action: "open",
                  toggle_method: "list_row",
                })}
              >
                <span
                  aria-hidden
                  className="size-2 shrink-0 rounded-pill ring-1 ring-line"
                  style={{ backgroundColor: panelColour(project.slug) }}
                />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-body leading-6 font-medium">
                    <bdi>{projectNames(project.title).name}</bdi>
                  </span>
                  <span className="truncate text-[0.875rem] leading-5 text-bone-52">
                    {project.category}
                    {locale === "ar" ? "، " : ", "}
                    {project.country}
                  </span>
                </span>
                <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-bone-52 rtl:-scale-x-100">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="min-w-0">
        {projects.map((project) => (
          <ExplorerPanel
            key={project.slug}
            locale={locale}
            project={project}
            active={project.slug === active}
            review={reviews[project.slug]}
          />
        ))}
      </div>
    </div>
  );
}

function ExplorerPanel({
  locale,
  project,
  active,
  review,
}: {
  locale: Locale;
  project: Project;
  active: boolean;
  review?: React.ReactNode;
}) {
  const { projectsCopy, caseStudyCopy } = getCopy(locale);
  const params = projectParams(project, "explorer");
  const asset = project.media?.asset;
  const { appStore, playStore, website, github } = project.links;
  const links = (
    [
      [website, projectsCopy.websiteLabel, "website"],
      [appStore, projectsCopy.appStoreLabel, "app_store"],
      [playStore, projectsCopy.playStoreLabel, "play_store"],
      [github, projectsCopy.sourceLabel, "source"],
    ] as const
  ).filter((l): l is [string, string, EventParams<"project_link_click">["link_type"]] => Boolean(l[0]));

  return (
    <article
      id={project.slug}
      data-active={active}
      className="explorer-panel mb-6 scroll-mt-20"
      {...attentionAttrs("project", params)}
    >
      <div
        className="explorer-face flex flex-wrap items-start gap-6 rounded-[20px] p-6 md:gap-8 md:p-8"
        data-ink={LIGHT_PANELS.has(project.slug) ? "dark" : "light"}
        style={{ "--panel-bg": panelColour(project.slug) } as React.CSSProperties}
      >
        {asset && (
          <div className="w-[200px] shrink-0 overflow-hidden rounded-[12px]">
            <ProjectImage
              file={asset.file}
              widths={[280, 560]}
              sizes="200px"
              alt={asset.alt}
              width={asset.width}
              height={asset.height}
              className="block h-auto max-h-[440px] w-full object-cover object-top"
            />
          </div>
        )}
        <div className="flex min-w-0 flex-[1_1_280px] flex-col items-start gap-4">
          <p className="font-mono text-[0.75rem] leading-4 text-(--panel-fg2)">
            {project.category}
            {locale === "ar" ? "، " : ", "}
            {project.country}
          </p>
          <h3 className="text-[2rem] leading-[1.15] font-medium">
            <bdi>{projectNames(project.title).name}</bdi>
          </h3>
          <p className="text-(--panel-fg2)">{project.description}</p>
          <div className="flex flex-col gap-1 self-stretch rounded-[12px] bg-(--panel-soft) px-5 py-4">
            <p className="font-mono text-[0.75rem] leading-4 text-(--panel-fg2)">{projectsCopy.resultLabel}</p>
            <p className="text-[1.25rem] leading-7 font-medium">{project.achievement}</p>
          </div>
          <p className="font-mono text-[0.75rem] leading-4 text-(--panel-fg2)" dir="ltr">
            {project.technologies.join(", ")}
          </p>
          <div className="flex flex-wrap gap-2">
            {hasCaseStudy(project.slug) && (
              <a
                href={localePath(locale, caseStudyPath(project.slug))}
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-(--panel-fg) px-4 text-[0.875rem] font-medium text-(--panel-bg)"
                {...trackAttrs("case_study_click", { ...params, link_text: caseStudyCopy.readLabel })}
              >
                {caseStudyCopy.readLabel}
                <span aria-hidden className="rtl:-scale-x-100">
                  →
                </span>
              </a>
            )}
            {links.map(([href, label, link_type], i) => (
              <a
                key={link_type}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                className={cn(
                  "inline-flex min-h-11 items-center rounded-md px-4 text-[0.875rem] font-medium",
                  i === 0 && !hasCaseStudy(project.slug)
                    ? "bg-(--panel-fg) text-(--panel-bg)"
                    : "border border-(--panel-line) text-(--panel-fg)",
                )}
                {...trackAttrs("project_link_click", { ...params, link_type, link_text: label, link_url: href })}
              >
                {label}
                <span className="sr-only">{ui[locale].external}</span>
              </a>
            ))}
          </div>
          {links.length === 0 && (
            <p className="text-[0.875rem] leading-5 text-(--panel-fg2)">
              {projectsCopy.availability[project.availability]}
            </p>
          )}
        </div>
      </div>

      <details className="mt-3 rounded-[16px] border border-line bg-ink-700 px-5 md:px-6">
        <summary
          className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden"
          {...trackAttrs("project_toggle", { ...params, toggle_action: "open", toggle_method: "panel" })}
        >
          {projectsCopy.detailsLabel}
          <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="shrink-0 text-bone-52">
            <path d="M5 12h14M12 5v14" />
          </svg>
        </summary>
        <ProjectDetail
          locale={locale}
          project={project}
          descriptionOnFace
          outcomeOnFace
          techOnFace
          review={review}
          className="border-t border-line py-6"
        />
      </details>
    </article>
  );
}

"use client";

import { useState } from "react";
import { PlatformMark } from "@/components/brand/PlatformMark";
import type { PlatformId } from "@/content/reviews";
import { trackAttrs } from "@/lib/analytics/attrs";
import { cn } from "@/lib/cn";

type Filter = "all" | PlatformId;

/** These marks spell the name; the others are glyphs and get it written out. */
const WORDMARKS = new Set<PlatformId>(["fiverr", "mostaql"]);

/**
 * Chips that narrow the review grid to one marketplace. The cards are server
 * components passed in as children and never re-render: the choice is one
 * data attribute on this wrapper, and CSS in globals.css hides the cards from
 * the other platforms. Every review stays in the served HTML.
 */
export function ReviewFilter({
  label,
  allLabel,
  platforms,
  children,
}: {
  label: string;
  allLabel: string;
  /** Each platform with the number of its reviews on this page. */
  platforms: { id: PlatformId; label: string; count: number }[];
  children: React.ReactNode;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const total = platforms.reduce((sum, p) => sum + p.count, 0);
  const chip = (on: boolean) =>
    cn(
      "inline-flex min-h-11 items-center gap-2 rounded-md border px-4 text-[0.875rem] text-bone transition-colors duration-fast ease-fast",
      on ? "border-line-strong bg-ink-700" : "border-line hover:border-line-strong",
    );
  const count = (n: number) => <span className="font-mono text-[0.75rem] text-bone-52 tabular">{n}</span>;

  return (
    <div data-review-filter={filter}>
      <div role="group" aria-label={label} className="mb-8 flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={filter === "all"}
          onClick={() => setFilter("all")}
          className={cn(chip(filter === "all"), "font-medium")}
          {...trackAttrs("review_filter", { platform_id: "all" })}
        >
          {allLabel}
          {count(total)}
        </button>
        {platforms.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={filter === p.id}
            onClick={() => setFilter(p.id)}
            data-platform={p.id}
            className={chip(filter === p.id)}
            {...trackAttrs("review_filter", { platform_id: p.id })}
          >
            <span aria-hidden className="size-2 shrink-0 rounded-pill bg-(--review-brand)" />
            {WORDMARKS.has(p.id) ? (
              <PlatformMark platform={p.id} label={p.label} />
            ) : (
              <>
                <span aria-hidden>
                  <PlatformMark platform={p.id} label={p.label} />
                </span>
                {p.label}
              </>
            )}
            {count(p.count)}
          </button>
        ))}
      </div>
      {children}
    </div>
  );
}

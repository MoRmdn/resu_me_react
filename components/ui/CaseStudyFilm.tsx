"use client";

import { useEffect, useRef, useState } from "react";
import type { CaseStudy } from "@/content/types";
import { trackAttrs } from "@/lib/analytics/attrs";
import type { ProjectParams } from "@/lib/analytics/catalog";

/**
 * A short silent loop of the product in use, under a case study's screens.
 *
 * The served HTML is the poster frame, its caption and a Play button. With
 * motion allowed the film starts by itself while at least half of it is on
 * screen and stops when it leaves; it costs nothing until then
 * (`preload="none"`). With reduced motion it never starts by itself.
 *
 * The button is the visitor's: once they press it, scrolling no longer starts
 * or stops the film, so a frame they paused on to read stays paused.
 */
export function CaseStudyFilm({
  film,
  labels,
  params,
}: {
  film: NonNullable<CaseStudy["film"]>;
  labels: { play: string; pause: string };
  params: ProjectParams;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const chosen = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);

    let observer: IntersectionObserver | undefined;
    if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (chosen.current) return;
          if (entry.isIntersecting) video.play().catch(() => {});
          else video.pause();
        },
        { threshold: 0.5 },
      );
      observer.observe(video);
    }

    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      observer?.disconnect();
    };
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    chosen.current = true;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  const base = `/video/${film.file}`;

  return (
    <figure className="flex flex-col items-center">
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        poster={`${base}-poster.webp`}
        width={film.width}
        height={film.height}
        aria-label={film.caption}
        className="block h-auto w-full max-w-[280px] rounded-lg border border-line-strong bg-ink-700"
      >
        <source src={`${base}.webm`} type="video/webm" />
        <source src={`${base}.mp4`} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        className="mt-4 inline-flex min-h-11 items-center gap-2.5 rounded-md border border-line-strong px-4 text-caption text-bone transition-colors duration-fast ease-fast hover:border-bone"
        {...trackAttrs("project_film_toggle", {
          ...params,
          pause_state: playing ? "paused" : "playing",
        })}
      >
        <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
          {playing ? (
            <path d="M2 1h3v10H2zM7 1h3v10H7z" />
          ) : (
            <path d="M2.5 1l8 5-8 5z" />
          )}
        </svg>
        {playing ? labels.pause : labels.play}
      </button>
      <figcaption className="mt-4 max-w-[46ch] text-center text-caption text-bone-70">
        {film.caption}
      </figcaption>
    </figure>
  );
}

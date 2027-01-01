import { cn } from "@/lib/cn";

/**
 * The assistant's face. Its name is Hudhud (هدهد, the hoopoe), and it is a
 * bot, so it is drawn as both: a robot's head with a visor and two round
 * eyes, wearing the hoopoe's fanned, dark-tipped crest where the antennae
 * would be, and its bill below. Decorative, so always `aria-hidden`; the
 * words beside it say what it is. The eyes blink through `.bot-eye` in
 * globals.css, and hold still under reduced motion.
 *
 * The colours are the bird's own (`--color-hudhud-*`): identity, like a
 * project's colour, not the page's saffron accent. `online` adds the jade dot
 * the site uses for "available".
 */
export function BotAvatar({ className, online = false }: { className?: string; online?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center rounded-pill bg-[var(--color-hudhud-ground)]",
        className,
      )}
    >
      <svg viewBox="0 0 32 32" fill="none" className="size-[86%]">
        {/* Crest: five feathers fanned from the crown, each with its dark tip. */}
        <path
          d="M11.4 12.4 6 8.6M13.4 11.6 10.4 4.8M16 11.4V3.4M18.6 11.6 21.6 4.8M20.6 12.4 26 8.6"
          stroke="var(--color-hudhud)"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <g fill="var(--color-hudhud-ink)">
          <circle cx="6" cy="8.6" r="1.8" />
          <circle cx="10.4" cy="4.8" r="1.8" />
          <circle cx="16" cy="3.4" r="1.8" />
          <circle cx="21.6" cy="4.8" r="1.8" />
          <circle cx="26" cy="8.6" r="1.8" />
          {/* The robot's ear bolts. */}
          <rect x="3.6" y="16" width="2.4" height="5.2" rx="1.2" />
          <rect x="26" y="16" width="2.4" height="5.2" rx="1.2" />
        </g>
        {/* Head, with the visor a robot's face sits in. */}
        <rect x="5.6" y="10.6" width="20.8" height="16.4" rx="7.4" fill="var(--color-hudhud)" />
        <rect x="8.2" y="13.4" width="15.6" height="9" rx="4.5" fill="var(--color-hudhud-face)" />
        <circle className="bot-eye" cx="12.7" cy="17.7" r="2.1" fill="var(--color-hudhud-ink)" />
        <circle className="bot-eye" cx="19.3" cy="17.7" r="2.1" fill="var(--color-hudhud-ink)" />
        {/* The bill, pointing down out of the face. */}
        <path
          d="M14 22.4h4L16 28.6Z"
          fill="var(--color-hudhud-deep)"
          stroke="var(--color-hudhud-deep)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
      {online && (
        <span className="absolute -end-0.5 -bottom-0.5 size-3 rounded-pill border-2 border-ink-700 bg-jade" />
      )}
    </span>
  );
}

/**
 * A project's own colour, taken from its store art: the ground its artwork
 * sits on in the featured panels and gallery tiles. The values are the
 * `--color-project-*` custom properties in `app/globals.css`, identity rather
 * than accent, and the same in both themes. A new project needs one there, or
 * its art falls back to the band's own `ink-800`.
 */
export const projectColour = (slug: string) => `var(--color-project-${slug}, var(--color-ink-800))`;

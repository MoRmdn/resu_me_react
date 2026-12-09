/**
 * The hero's scene: a phone glowing on a desk at night (generated with
 * gpt-image-2.5 on ElevenLabs, December 2026). The master is greyscale on
 * black; this tints it saffron once, at author time, so the page needs no
 * filter and the image stays one small file.
 *
 *   node scripts/make-hero-scene.mjs
 *
 * The master is already greyscale (sharp would apply a greyscale step after
 * the tint and undo it). The tint is a light saffron, kin to the accent but
 * softer, so the glow reads as lamplight rather than as a second accent. The page
 * screen-blends the result over the indigo ground, so its black drops out.
 */
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const MASTER = "assets/hero-scene/night-desk.webp";
const OUT = "public/images/hero";
const TINT = { r: 0xf9, g: 0xd0, b: 0x8a };

await mkdir(OUT, { recursive: true });
for (const width of [960, 1280]) {
  const tinted = sharp(MASTER).resize({ width, withoutEnlargement: true }).tint(TINT);
  for (const [fmt, opts] of [
    ["avif", { quality: 50 }],
    ["webp", { quality: 76 }],
  ]) {
    const info = await tinted.clone()[fmt](opts).toFile(`${OUT}/night-desk-${width}.${fmt}`);
    console.log(`night-desk-${width}.${fmt}  ${(info.size / 1024).toFixed(1)}K`);
  }
}

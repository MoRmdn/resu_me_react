/** Integration checks against the actual static export, including both locales. */
import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { join } from "node:path";
const reviews = JSON.parse(await readFile("content/reviews.json", "utf8"));
const decode = (text) =>
  text
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
for (const locale of ["en", "ar"]) {
  const prefix = locale === "ar" ? "ar/" : "";
  const html = await readFile(`out/${prefix}index.html`, "utf8");
  assert.match(
    html,
    new RegExp(`<html[^>]*lang="${locale}"[^>]*dir="${locale === "ar" ? "rtl" : "ltr"}"`),
  );
  assert.ok(html.includes(`href="https://mormdn.com/${prefix}"`), "Self canonical is present");
  assert.match(html, /hrefLang="en"/i);
  assert.match(html, /hrefLang="ar"/i);
  const sections = [...html.matchAll(/<section id="([^"]+)"/g)].map(([, id]) => id);
  assert.equal(sections[0], "top");
  const links = [...html.matchAll(/<a href="#([^"]+)"[^>]*data-track-params="([^"]*)"/g)]
    .filter(([, , params]) => JSON.parse(decode(params)).nav_location === "header")
    .map(([, id]) => id);
  // The Gulf dusk header names a subset of the sections, in page order.
  assert.equal(links[0], "top");
  let at = 0;
  for (const id of links) {
    const found = sections.indexOf(id, at);
    assert.ok(found >= at, `Header link #${id} names a section, in page order`);
    at = found + 1;
  }
  const section = (id) => {
    const start = html.indexOf(`<section id="${id}"`);
    assert.notEqual(start, -1, `Missing section ${id}`);
    const next = html.indexOf('<section id="', start + 1);
    return html.slice(start, next < 0 ? html.indexOf("</main>", start) : next);
  };
  const hero = section("top");
  assert.match(hero, /<a href="https:\/\/wa\.me\/[^"]*\?text=/, "The hero brief sends a prefilled WhatsApp message");
  const wall = section("reviews");
  // A review a project claims is shown in that project's details, so the
  // cards are counted over the whole page, not only the Reviews section.
  const cards = [...html.matchAll(/<article class="review-card"[\s\S]*?<\/article>/g)].map(
    (m) => m[0],
  );
  assert.equal(cards.length, reviews.length, "Canonical reviews appear once, with no clones");
  const initial = wall.match(/<ul class="review-list">([\s\S]*?)<\/ul>/)?.[1];
  const initialIds = [...(initial?.matchAll(/data-review="([^"]+)"/g) ?? [])].map((m) => m[1]);
  assert.equal(initialIds.length, 6, "Six reviews precede the disclosure");

  const projectSection = section("projects");
  // Attribute order is React's, and data-reveal now precedes id.
  const articleAt = (slug) => projectSection.search(new RegExp(`<article[^>]*\\sid="${slug}"`));
  assert.ok(!projectSection.includes("testimonial-list"), "No testimonial block inside Projects");
  const lpermis = articleAt("lpermis");
  const afterLpermis = articleAt("saber-yamen");
  const lpermisReview = projectSection.indexOf('data-review="upwork-lpermis"');
  assert.ok(
    lpermis >= 0 && lpermisReview > lpermis && lpermisReview < afterLpermis,
    "The Lpermis review sits inside the Lpermis project",
  );
  assert.ok(
    !wall.includes('data-review="upwork-lpermis"'),
    "A review shown in a project's details is not repeated in Reviews",
  );
  for (const review of reviews) {
    const card = cards.find((card) => card.includes(`data-review="${review.id}"`));
    assert.ok(card, `Review ${review.id} is server-rendered`);
    const quotes = [...card.matchAll(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/g)].map((m) =>
      decode(m[1]),
    );
    assert.ok(quotes.includes(review.quote), `Original wording preserved: ${review.id}`);
  }
  for (const [tag] of html.matchAll(/<div\b[^>]*class="disclosure[^"]*"[^>]*>/g)) {
    assert.ok(!/\binert(?:=|\s|>)/.test(tag), `No server-rendered inert: ${tag.slice(0, 100)}`);
  }
  // Exercise the shared action components everywhere the homepage links to them.
  const subpages = new Set([...html.matchAll(/<a href="(\/(?:ar\/)?(?:projects|services)\/[^"]+\/)"/g)].map(([, path]) => path));
  assert.ok(subpages.size > 0, "Links to service and case study pages");
  for (const path of [`/${prefix}`, ...subpages]) {
    const page = path === `/${prefix}` ? html : await readFile(join("out", path, "index.html"), "utf8");
    for (const [element] of page.matchAll(/<(?:a|button|summary)\b[^>]*>/g)) {
      assert.match(element, /data-track=/, `Tracked control: ${element.slice(0, 80)}`);
    }
    const drafts = [...page.matchAll(/<a href="(https:\/\/wa\.me\/[^"]*)"/g)];
    assert.ok(drafts.length >= 2, `WhatsApp in the header and page body at ${path}`);
    for (const [, url] of drafts) {
      assert.ok(new URL(decode(url)).searchParams.get("text")?.trim(), `Prefilled WhatsApp link at ${path}`);
    }
  }
  for (const [, params] of html.matchAll(/data-track-params="([^"]*)"/g)) {
    const data = JSON.parse(decode(params));
    assert.equal(
      "review_id" in data || "author" in data || "quote" in data,
      false,
      "No review PII in event attributes",
    );
  }
  for (const [, href] of html.matchAll(/href="(\/(?!\/)[^"#?]*)[^" ]*"/g)) {
    const pathname = decode(href);
    const file = pathname.endsWith("/") ? `${pathname}index.html` : pathname;
    assert.ok((await stat(join("out", file))).isFile(), `Local destination exists: ${pathname}`);
  }
  const privacy = await readFile(`out/${prefix}privacy/index.html`, "utf8");
  assert.match(privacy, /content="noindex, follow"/);
  assert.match(privacy, new RegExp(`lang="${locale}"`));
  assert.match(privacy, /<header id="top"/, "The privacy footer has a top target");
  assert.match(privacy, /href="mailto:[^"]+\?subject=[^"]+"/, "Privacy email has a subject");
  assert.ok(!html.includes("Apps live on both stores"));
}
const english = await readFile("out/index.html", "utf8");
assert.match(english, /The problem/);
assert.match(english, /My responsibility/);
assert.match(english, /Key decisions/);
assert.match(english, /The result/);
const llms = await readFile("out/llms.txt", "utf8");
assert.match(llms, /Signed PDF reports with photos, written during the visit, in batches of up to 500 devices/);
assert.match(llms, /Private client · no public listing/);
console.log(
  `Verified both locales, all ${reviews.length} verbatim reviews, tracked controls, static links and project stories.`,
);

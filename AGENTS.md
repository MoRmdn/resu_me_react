# resu_me (React) — Mohamed Ramadan's portfolio

A Next.js portfolio, statically exported and deployed to Firebase Hosting
(project `m0rmdn`), live at **https://mormdn.com**. The homepage is one
scrolling page: a hero and seven numbered sections. Below it sit a small closed
set of pages, each in English and Arabic: one per service at
`/services/<slug>/`, one per case study at `/projects/<slug>/`, and a `noindex`
privacy page that Google Analytics' terms require.

This replaces a Flutter Web app that still lives at `/Users/dark/Dev/resu_me`.
The reason for the port: Flutter Web paints text into a `<canvas>`, so the page
was invisible to search engines, screen readers and Cmd+F. **Anything that puts
content back out of reach of a crawler defeats the point of this repo.**

Design direction: **Gulf dusk** (December 2026): indigo-tinted paper in light
mode, deep indigo in dark mode and on the `.band` (hero, header, Contact,
footer), one saffron accent. Readex Pro for text in both languages, JetBrains
Mono for figures and labels. The default theme mode is **auto**: it follows the system setting. `design/` is the authority for anything
visual — read `design/DESIGN-SYSTEM.md` before touching UI.

---

## This file is the one project guide

Every agent (Claude Code, Codex, Kimi, Cursor, Copilot, Gemini, anything else) and
every person working here follows this file. There is no second copy: `CLAUDE.md`
is the single line `@AGENTS.md`, so Claude Code loads this same text, and
`npm run agents:check` fails if it ever becomes anything else.

**Keep it current. That is part of every change, whichever agent makes it.**

- Edit `AGENTS.md`. Never write project rules into `CLAUDE.md`, `GEMINI.md`,
  `KIMI.md`, `.cursorrules`, `.github/copilot-instructions.md` or any other
  tool-specific file. If a tool needs one, make it point here.
- When you learn something durable (a trap, a rule, a new or changed command, a
  closed open item), update the right section in the same change as the code.
  Do not leave it only in tool-private memory such as Claude's auto-memory or a
  Codex or Kimi session.
- Correct or delete what is no longer true instead of appending a contradiction.
- Do not hand-edit the `nextjs-agent-rules` block at the bottom. `next dev`
  owns it.

---

## Quick start

```bash
npm install
npm run dev
```

| Command | |
|---|---|
| `npm run dev` | dev server on :3000 |
| `npm run build` | static export to `out/` |
| `npm run check:portfolio` | check both languages in the latest export: header order, the hero brief, reviews, tracked controls, prefilled WhatsApp links and project stories |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | eslint |
| `npm run analytics:docs` | regenerate `docs/ANALYTICS-EVENTS.md` from the catalog; `-- --check` validates it (CI runs this) |
| `npm run chat:server` | the site assistant's local backend on :8787 (see "The site assistant") |
| `npm run agents:check` | fail if `CLAUDE.md` or another tool's instruction file stops pointing at `AGENTS.md` (CI runs this) |
| `npm run images` | regenerate AVIF/WebP variants from `public/images/*-src.png` |
| `npm run promos` | compose store-style promos into `assets/projects/` (needs Chrome), then run `npm run images` |
| `npm run banners` | compose the LinkedIn, Facebook and X banners into `exports/social-banners/` (gitignored, needs Chrome) |
| `npm run video` | render the reviews and client map film into `exports/video/` (gitignored, needs Chrome and Xcode command line tools); words and chapters live in `scripts/video/reel.json`, guide in `docs/REEL.md` |
| `npm run og` | regenerate the share cards, `public/og.png` and `public/og-ar.png`, with the totals read from `content/` |
| `npm run map` | redraw the client map from `content/clients.json` |
| `npm run export:reviews` | build, then package the review cards into `exports/review-cards/` (gitignored) |

Deploy:

```bash
npx firebase hosting:channel:deploy preview --project m0rmdn   # throwaway URL
npx firebase deploy --only hosting --project m0rmdn            # live
```

CI is `.github/workflows/firebase-deploy.yml`: PRs get a 7-day preview channel,
`main` goes live.

---

## Architecture

Server components by default. `"use client"` only where something genuinely
needs the browser: `Nav`, `BriefBuilder`, `LocalTime`, `FeaturedPanel`,
`ProjectGallery`, `ReviewFilter`, `Experience`, `Contact`, `Footer`, the consent and language
controls, `ClientMapExplorer`, `CaseStudyFilm` and `ChatWidget`. No state library and no client router: links between pages are plain anchors (`lib/paths.ts`).

```
app/
├── (english)/       English root layout: home, privacy, services/[slug], projects/[slug]
├── (arabic)/        Arabic root layout: the same routes under /ar/
│                    shared composition: components/PortfolioPage.tsx and
│                    components/pages/ (ServicePage, CaseStudyPage)
│                    shared document: components/DocumentShell.tsx
├── llms.txt/         /llms.txt, built from content/ — never hand-edit a copy of it
└── globals.css       ALL design tokens (@theme) + the animation layer
components/
├── analytics/        AnalyticsRoot, ConsentNotice
├── chat/             ChatWidget, the site assistant's window
├── brand/            MoRmdnMark, MoRmdnLockup — SVG, geometry locked
├── ui/               Section, Eyebrow, Button, Tag, ReviewCard
└── sections/         one file per band of the page
content/              every word and number the site renders
lib/                  firebase, hooks, cn; paths, seo and page-metadata (titles),
                      structured-data, closed-set (the build check on page links)
lib/analytics/        the event catalog, the tag, the listeners, the dwell engine
docs/                 ANALYTICS.md (the rules), ANALYTICS-EVENTS.md (generated)
                      marketplaces/ one file per marketplace: what the site shows, where it lives, how to refresh
scripts/              image + OG generation, run by hand
                      video/reel.json is the one file to edit to change the reel's words (docs/REEL.md)
```

### Content

**All copy lives in `content/`, never inline in a component.** `site.ts`
(identity, links, metrics), `projects.ts`, `experience.ts`, `skills.ts`,
`copy.ts` (section prose and `metaCopy`, the homepage title), `services.ts` and
`case-studies.ts` (one entry per page, Arabic in their `-i18n.ts` twins),
`types.ts`, `reviews.ts` + `reviews.json` (client reviews), `platform-marks.json` (marketplace logos), `clients.ts` + `clients.json`
(clients by country) and `world-map.json` (generated, do not edit).

Reconciled against `Mohamed_Ramadan_CV_EN.pdf`. If the CV changes, change
`content/` — not the components.

### Firebase

Realtime Database, one live path:

- `views/total` — a counter incremented once per load and streamed live in the footer.
- `contact_submissions/` — **closed.** There is no contact form; enquiries go to
  the channels in `content/site.ts`. `.write` is `false` in
  `database.rules.json`. Do not reopen it without App Check in front.

**The SDK is imported dynamically, never at module scope** (`lib/firebase.ts`).
It is ~350 KB; a static import puts it on the critical path and roughly triples
first-load JS. If you add a Firebase feature, follow the same pattern. `getDb()` also waits
for `load` and an idle callback, so the SDK never runs during hydration, and it
calls `forceWebSockets()`: the long-polling fallback uses `document.write`.

Local config is `.env` (gitignored). Copy `.env.example` and fill it from the
Firebase console. The web SDK still ships these values in the client bundle;
they stay out of git so GitHub secret scanning does not flag the API key.
`output: "export"` inlines `NEXT_PUBLIC_*` at build time, so CI injects the same
keys from GitHub Actions secrets. Security comes from `database.rules.json`.

### Analytics

Google Analytics 4 through `gtag.js`, not the Firebase SDK. **Every person and agent
working here must read [docs/ANALYTICS.md](docs/ANALYTICS.md) before adding a link,
button, event, section or page.** Analytics is not optional: it applies to every
change that adds or changes something a visitor can interact with.

- Every link and button spreads `{...trackAttrs(event, params)}`. ESLint fails one
  that does not. It is data attributes and one delegated listener, so it works in
  server components and adds no JavaScript.
- Every event and parameter is declared in `lib/analytics/catalog.ts` with a full
  description of what it means and why it matters. Undeclared ones do not
  compile. Every event has a readable sentence in `lib/analytics/sentences.ts`.
- Run `npm run analytics:docs` after changing the catalog, and commit
  `docs/ANALYTICS-EVENTS.md`. CI fails on stale docs.
- Never send personal data: no names, emails, phone numbers, reviewer names,
  copied or typed text, or fingerprints. Review ids contain first names, so
  events send a hash.
- Never call `gtag` or `dataLayer` directly outside `lib/analytics/gtag.ts`, and
  never add another analytics tool or tag.
- **The catalog is at GA's limit of 50 event-scoped custom dimensions.**
  `npm run analytics:docs -- --check` fails on a 51st. A new event reuses
  existing params (`link_text` is built in and free; a new value in a closed
  `values` list adds nothing); a new param means retiring one first.
- If what is collected changes, update `privacyCopy` in `content/copy.ts`.
- New parameters must be registered in GA, or they do not appear in reports. If
  you cannot register them, say so in your final report and name them.

### The site assistant

An AI chat in the corner of every page, built in January 2027 and **local only
so far**. It answers visitors from the site's own content, learns what they
need, and hands them to WhatsApp with a first message already written. Its
name is Hudhud (هدهد, the hoopoe that carries news), and its face
(`BotAvatar`) is a robot's head with that bird's crest and bill, in the
`--color-hudhud-*` colours: identity, like a project colour, never the accent.

- `components/chat/ChatWidget.tsx` is the window. Its words are `chatCopy` in
  `content/copy.ts` and `copy-i18n.ts`.
- `scripts/chat-server.mjs` is the backend: it holds the Claude API key, the
  instructions the model follows, and the `offer_handoff` tool. A static export
  cannot keep a key, so the key must never reach a `NEXT_PUBLIC_` variable or
  the client bundle.
- The model's knowledge is `/llms.txt`, which is built from `content/`. Change
  the content and the assistant knows it. Do not paste facts into the prompt.
- `NEXT_PUBLIC_CHAT_ENDPOINT` (`lib/chat.ts`) is the one switch. Unset, as in
  CI, there is no widget and no chat section on the privacy page. Locally it
  lives in `.env.development.local` with `ANTHROPIC_API_KEY`; only `next dev`
  reads that file, so `npm run build` never ships a widget aimed at localhost.
- Run it with `npm run dev` and `npm run chat:server` (launch entries
  `portfolio` and `chat-server`). `CHAT_MOCK=1` gives canned replies with no
  API calls, for working on the window.
- The name lives in two places that change together: `chatCopy.name` and the
  copy around it, and `BOT_NAME` in `scripts/chat-server.mjs`, which is how the
  model knows what it is called.
- The assistant gives no price, date or promise, for the reason Services gives
  none. It says it is an AI. Keep both.
- What a visitor types goes to the backend and to Anthropic, never to
  analytics: the `chat_*` events carry counts and kinds only.

**Before it goes live** it needs a hosted backend (a Cloud Function or a
Worker running the same handler), and that backend needs what the local one
lacks: a spending cap on the API key, a rate limit that survives restarts, a
bot check (App Check or Turnstile) and the production origin in
`CHAT_ALLOWED_ORIGINS`. Anyone can call a public endpoint, and every call
spends money. Then set the endpoint as a GitHub Actions secret, bump
`privacyCopy.updated`. The `chat_*` events reuse `link_text` and
`error_message`, because the catalog is at GA's limit of custom dimensions.

---

## House rules

- **No raw hex in components.** Every colour is a token in `app/globals.css`.
  Need a new shade? Add it there first.
- **One saffron accent per viewport.** If two things are accent, one is wrong.
  On the first screen it is the brief's send button. Project colours
  (`--color-project-*`) and marketplace colours (`--color-brand-*`) are
  identity, not accent, and only ever mark their own project or platform.
- **Elevation is hairlines and offsets, not blur.** Use the `elevation-*`
  utilities.
- **Token names are roles, and every token has a light and a dark value.**
  `ink-*` are the ground planes (paper in light, ink in dark) and `bone*` is
  the foreground. Light values live in `@theme`, dark ones under
  `:root[data-theme="dark"]` and the `prefers-color-scheme` fallback in
  `app/globals.css`. A new token needs both. `.band` (header, hero, Contact,
  footer) applies the dark values in both themes. The accent tokens are
  `accent`, `accent-bright`, `accent-dim`, `accent-wash` and `on-accent`.
- **`--color-bone-52` is the contrast floor for text** in both themes: ink at
  0.62 on paper, bone at 0.52 on indigo, each the lowest alpha that clears
  4.5:1 on every ground of its theme. `bone-38` and below are decoration only —
  dividers, watermarks. Never put a word a reader needs in one of them, and
  mark them `aria-hidden` when they render as text. The accent on a fill takes
  `text-on-accent`, never `text-ink-900`.
- **Nothing is section-numbered.** The Ledger numbering (`01–07`) went with the
  Gulf dusk redesign: section eyebrows are quiet mono labels (`<Eyebrow>`).
  The only numbers are counted facts and "Step 1–4" in How it works.
- **Tailwind only emits theme variables that a utility uses.** A colour read
  only through `var()` built in a template string (the project colours) lives
  in a plain `:root` block in `globals.css`, not in `@theme`, or it never
  reaches the page.
- **Every animation needs a `prefers-reduced-motion` fallback**, and it must
  degrade to the finished state, never a half-played one.
- Fonts are `next/font/local` files committed in `app/fonts/`. Do not add a
  Google Fonts `<link>`, and do not switch back to `next/font/google`: Google
  sometimes serves `/l/font?kit=…&skey=…` URLs, which Turbopack cannot parse,
  and the build fails.
- **Every control is tracked, and nothing bypasses the catalog.** No `gtag()` or
  `dataLayer` outside `lib/analytics/gtag.ts`. See `docs/ANALYTICS.md`.
- Before calling something done, run:

  ```bash
  npm run typecheck && npm run lint && npm run analytics:docs -- --check && npm run agents:check && npm run build && npm run check:portfolio
  ```

---

## Things that will bite you

**Collapsed accordion panels stay in the DOM.** That is what puts every
achievement bullet in the served HTML. Closed `.disclosure` panels use
`visibility: hidden` before hydration, then `useHydrated` applies `inert`. The
server HTML must not emit `inert`: `@media (scripting: none)` opens every panel
visually, but CSS cannot undo that attribute, so no-JS links would remain
unfocusable and outside the accessibility tree. Do not swap this for
conditional rendering — it would strip the content from the page source.

**Work is featured panels, then a gallery, each app on its own colour.**
Mohamed kept the pre-Gulf-dusk layout for this section (December 2026): the
work explorer that replaced it in M3 was retired. `FeaturedPanel` shows the
five `FEATURED` projects full width with the art alternating sides;
`ProjectGallery` shows the other seven as tiles. Every panel and tile is an
`article` with `id={slug}`, so a "Seen in" link or a shared `#slug` lands on
it. The Gulf dusk part is the ground under each project's art: its
`--color-project-<slug>` (`lib/projectColour.ts`), passed to `ProjectPlate`
and `ScreenStrip` as `colour`. No text sits on those colours. A new project
needs a `--color-project-<slug>` in the `:root` block of `globals.css`, or its
art falls back to `ink-800`.

**The gallery's `row-gap` must stay 0.** Each detail plane is a grid item of its
own, and `grid-flow-dense` lets the tiles backfill the row it would have broken.
A closed plane is a zero-height row, so any row gap would show as a stack of
empty gaps. The space between rows is `pb-4` on the tile's slot. The first tile
spans two columns, which only fills the grid at seven tiles: move the span if the
count changes.

**Keep the review export wall paint-contained.** Its animated max-content track
can widen the document unless the rows clip and use `contain: paint`. The site
uses a wrapping technology list and static review grids.

**Never drive state from pointer-move.** Pointer-follow effects must write a
transform inside a rAF loop and hold zero React state. A `setState` per pointer
move would re-render the page on every mouse twitch.

**Static export has no server.** No API routes, no server actions, no
`next/image` optimisation (`images.unoptimized` is set, and
`scripts/optimize-images.mjs` generates the variants ahead of time).

**Do not add a catch-all rewrite to `firebase.json`.** A
`{"source": "**", "destination": "/index.html"}` rewrite makes every URL on the
site return `200` with the homepage, which hands a crawler an unbounded space
of duplicate pages. With no rewrite, Hosting serves `out/404.html` with a real
`404`. Every page is a static file and there is no client router, so nothing
needs the rewrite.

**`**/*.html` header rules do not match `/`.** Firebase matches the *request*
path, not the file it resolves to, and `cleanUrls` means the homepage is
requested as `/`. The `must-revalidate` rules therefore name `/`, `/ar/`, `/404`
and the privacy pages explicitly, and cover `/services/**` and `/projects/**`
in both languages with globs. A page outside those paths needs its own rule or
it ships with a one-hour cache. Check `Cache-Control` on a preview channel
after adding a route: the globs have not been verified against live headers.

**Next's RSC payloads are public.** `/__next._full.txt` and friends are the
whole page again as plain text at their own URLs. `firebase.json` sends them
`X-Robots-Tag: noindex`. It is deliberately not a `robots.txt` `Disallow` — a
disallowed URL is never fetched, so the directive would never be read.

**Nothing in a hero is hidden at first paint.** `.rise-lcp` (headline, intro,
the brief) and `.enter` (status line, numbers strip) are both transform-only:
an 8px rise, opaque from the first frame, with `.enter` adding a 40ms stagger.
So the headline is eligible for LCP as soon as it paints, the brief's send
button is on screen before any animation runs, and the entrance is over 640ms
after first paint. Do not give either class an opacity keyframe or a longer
delay: `.enter` used to fade in over 1.4s and was the page's last visual
change.

**The hero is one screen on the indigo band, with a tool in it.** `Hero.tsx` is a
server component: status with Mansoura's live time (`LocalTime`, empty in the
served HTML), the headline, the intro, the brief (`BriefBuilder`) and the
numbers strip. It has no scroll effect; the scroll story was removed in
December 2026 and Mohamed does not want one back. Traps:

- The brief writes the visitor's first WhatsApp message from two taps: a need
  (`hero.brief.needs`, ids that are Services offer ids, sent as `service_id`)
  and a platform. The message opens with the site's line (`brief.greeting`).
  Its server render is the default choice with a working link.
- The send button must stay on a 360x640 first screen in both languages
  (December 2026: 566px in English, 518px in Arabic). Below `sm` the intro is
  `introShort`, the platform question and the "Done before" proof step aside,
  and the button comes before the message preview. Measure after changing the
  headline, intro or brief.
- The scene behind the text (`night-desk`, a phone glowing on a desk) is
  decorative, `aria-hidden`, hidden below `md`, and mirrored in Arabic. It is
  tinted saffron at author time by `scripts/make-hero-scene.mjs` from the
  greyscale master in `assets/hero-scene/` and screen-blended over the band.
  The files are 4–9 KB, under Chrome's low-content threshold for LCP. Do not
  add a CSS filter or blend a second colour at runtime.
- No load animation may outlast the 640ms above.

**The pages below the homepage are a closed set.** `assertClosedSet` in
`lib/closed-set.ts` runs from `app/sitemap.ts` on every build and fails it when
a service's `related`, a case study's `services` or `related`, a proof target
or a review id names something that does not exist, or when a page has no
onward link to another page. Do not list a planned page anywhere: an id with no
page used to render an empty block with no error. A new service page needs
proof that is already on the site, and its slug is permanent once indexed
(`firebase.json` has no redirects). There are three pages now (new app, fix an
existing app, the AYCO study). Write no more until Search Console shows
impressions for these.

**Titles carry a buyer's phrase and the brand word.** The homepage title and
description are `metaCopy` in `content/copy.ts` (Arabic in `copy-i18n.ts`). A
sub-page title is its own headline, then `| MoRmdn` (`lib/seo.ts`). A case
study's title is its outcome, never the project's codename. Arabic pages use
`og-ar.png`. Keep "برمجة تطبيقات الجوال" in the Arabic homepage title: it is the
phrase a Gulf client types.

**Four speed fixes were measured and reverted (November 2026).** Do not retry
one without a new reason. Inlining the stylesheet (`experimental.inlineCss`):
first paint came 0.8 s sooner under DevTools throttling, but PageSpeed's
simulated FCP and LCP rose about 65 ms (1.05 s to 1.12 s), because every
document grows 12 KB, and its Speed Index did not move. `content-visibility:
auto` on the sections: `RevealObserver` and the dwell tick read rects inside
the skipped sections, which forces one long late layout (Lighthouse Speed Index
1.19 s to 1.62 s). Dropping the JetBrains Mono preload: the first layout still
needs the font, so it only arrives later and swaps later. A `browserslist`
entry: the bundles come out byte-identical, because the polyfills Lighthouse
flags are Next's own.

**PageSpeed's mobile Speed Index swings from about 1.1 s to 4.2 s on identical
code.** In its slow runs Google's machine presents the first frame 1 to 2 s
after `load`, with the main thread idle, and Lighthouse multiplies that
observed delay by 1.4. FCP and LCP are simulated and do not move with it. Take
at least five runs before believing a number, and compare against a preview
channel of the old build tested in the same minutes. Locally, measure against
the `portfolio-hosting` launch entry, which serves `out/` with compression and
`firebase.json`'s headers.

**A sub-page's contact button paints on the first frame too.** The service and
case-study heroes put their WhatsApp button and the review total under
`.rise-lcp`, not `.enter`, for the same reason as the homepage hero.

**The homepage is ordered for a client, and the order has one source.**
`navSections` in `content/site.ts` is the order: Services, Work, Reviews, How
it works, then About and Experience (who does the work), Questions, then
Contact. `PortfolioPage` maps over it, the mobile menu lists it all, and the
header lists the entries flagged `header`. To move a section, move its line
there and re-check that the `ink-900` / `ink-800` grounds still alternate. Do
not put a CV band (About, Experience, credentials) above the reviews, and do
not bring back the framework strip under the hero: neither answers what a
client came to ask. The Skills section was dropped in December 2026; its
groups are a compact list inside About, and every skill is still in the
structured data and `llms.txt`.

**Arabic labels are keyed by id, never by array position.** `getProfile("ar")`
looks section labels and channel notes up in `Record`s typed on the English
ids, so reordering cannot mislabel the Arabic page and a missing key fails
`npm run typecheck`. Some older lists in `content/copy-i18n.ts` and
`content/projects-i18n.ts` still bind by index (`[i]`): reorder the English
side of one of those and the Arabic silently shifts. Convert a list to ids
before reordering it.

**The CV settles a disputed figure.** `public/Mohamed_Ramadan_CV.pdf` is what
`content/` is reconciled against. Cyparta's app-size saving is 20% there; the
site once said 10% in four places. A number must match the CV everywhere it
appears, About and the service pages included.

**The hero speaks to a client, not a recruiter.** The headline is the client's
idea, built and published; the numbers strip carries marketplace proof
(reviews and jobs, marketplaces, client countries with the top one, first
year), all derived from `content/reviews.ts`, `content/clients.json` and
`content/experience.ts`. Employers, the current role and the client total stay
out of it: `clients.json` counts a client once per site, so a total would
double-count.

**Every WhatsApp and email link is prefilled.** No link opens an empty chat: a
message that arrives with the site's first line is the only way to tell a site
enquiry from a marketplace one. Offers, service pages and case studies carry
their own `message`, and the hero brief writes one from the visitor's choices;
everything else (header, Contact grid, ways of working) uses `contactCopy.whatsappMessage` and `contactCopy.emailSubject`
through `channelHref` in `lib/paths.ts`. The privacy page has its own email
subject (`privacyCopy.emailSubject`) and the same `SubpageHeader` as the
service and case study pages. `content/site.ts` keeps the bare
URLs, because the structured data lists them as `sameAs`. The text is the
visitor's to edit and send, and never goes to analytics.

**`ScreenStrip` keeps horizontal overflow and scroll snapping on the same
element.** Below `sm` the screens scroll sideways; snap points only work on the
element that scrolls.

**The header's language switch shows at every width.** Someone who reads Arabic
first and lands on `/` must not have to open a menu to find `/ar/`. Below `sm`
the header's WhatsApp button steps aside (the brief's send button is on the
same screen); below `lg` the section links and the theme toggle move into the
menu sheet.

**The theme is set before first paint.** `themeScript` in `lib/theme.ts` runs
inline, first in `<body>` (`components/DocumentShell.tsx`). It reads
`localStorage.theme` (`light` or `dark`; absent means auto), sets the resolved
`data-theme` and the choice `data-theme-mode` on `<html>`, which carries
`suppressHydrationWarning` for that reason, and stays subscribed so auto
follows an OS theme change live. The nav toggle cycles auto → light → dark;
choosing auto removes the key. Do not move the theme into React state that
renders on the server: the HTML would ship one theme and flash to the other.

**Readex Pro ships as two unmodified Google Fonts subsets** (`app/fonts/`, see
`SOURCES.md`): Latin, preloaded, and Arabic, behind it with a written-out
unicode-range so Latin pages never fetch it. Both are variable, `wght
160–700`. It has no width axis: nothing is set wide any more.

**Scroll reveals hide nothing until JavaScript says so.** `[data-reveal]`
elements are only hidden under `html.reveal-on`, which
`components/motion/RevealObserver.tsx` adds after load, and never under
reduced motion. The served HTML, crawlers and no-JS visitors get the finished
page. Do not put `data-reveal` on a cell of a `.hairline-grid`: a hidden cell
shows the line colour. Reveal the grid. Staggers use `stagger(i)` from
`lib/motion.ts`. The transition is declared on the revealed state only
(`[data-reveal][data-revealed]`, and the same for `.timeline-bar`). Put it on
the hidden state and every element below the fold fades out, unseen, the
moment `reveal-on` lands: more than forty transitions at once during load.

**The header writes its scrolled state outside React.** Its hairline appears once
the page scrolls: a `data-scrolled` attribute set in a rAF scroll callback, so
scrolling never re-renders React.

**Scroll-spy observer entries are changes, not a snapshot.** Keep a set of all
intersecting sections across callbacks and choose from it after both entries
and exits. Filtering only the current callback loses the section that remained
visible whenever another section exits, stranding a stale active link.

**`getProfile("ar")` returns fresh arrays on every call.** In a client
component, memoise the call by locale before its results feed a hook
dependency list — an unstable `ids` array makes `useScrollSpy` destroy and
recreate its `IntersectionObserver` on every render.

---

**Services promises what the marketplace bio promises.** `servicesCopy` in
`content/copy.ts` restates the "what I offer" and "how I work" lines of
`docs/marketplaces/bio-ar.md`. Change one, change the other. An offer's
"Seen in" names only projects or roles on this page that did that kind of work:
SAAD and Bracket Media back "fix an existing app" because SAAD was rebuilt on
an existing backend and Bracket Media was a legacy migration, not because they
are recent. Prices, timelines and post-launch support terms are deliberately
absent: add them only when Mohamed states them. The per-offer WhatsApp links
prefill a first line (`message`) for the visitor to send; that text never goes
to analytics, which gets only `service_id`.

**Review quotes are verbatim.** `content/reviews.json` is copied word for word
from the marketplaces, typos included. Fix nothing. An Arabic review keeps the
original and carries a labelled `translation`. Khamsat is limited to the
programming services, and a quote that appears on two platforms is used once.

**Marketplace review pages hide their content from a quick scrape.** Fiverr shows
no reviews on the profile while the gigs are paused; the signed-in owner can
read them on the gig page (`/mormdn/fix-flutter-app-source-code`). Upwork
truncates quotes behind "See more" and Freelancer lists the last four only in a
modal. Khamsat lists every service, paused ones included, only on
`/user/m0rmdn/reviews`, not on the services page, and it answers scripted
requests with a block, so it needs a browser too. To refresh them, drive a
signed-in browser.

**Client counts come from a person reading profiles, not an API.** Khamsat and
Mostaql show a buyer's country on their profile, and Upwork in a job's "About the
client" panel. Mostaql hides most client profiles, so `unplaced` in
`content/clients.json` exists: those clients count towards the total and stay off
the map. Never guess a country to fill it.

Each marketplace has its own file in `docs/marketplaces/` (start at its README):
the current numbers, the four places that change together, how to read the
profile, and what went wrong before. Update the file in the same change as the
numbers. When the site and a profile disagree, ask which is current before
editing either.

**`npm run images` rewrites every variant.** The output bytes differ from the
committed files, so running it to add one image dirties all of them. Commit the
new folders and `git checkout -- public/images/projects` the rest.

**`apps-screens/Lpermis/` is the old yellow listing.** The blue set on the live
Lpermis listing is in `apps-screens/O'Permis/`. Check the store page before
trusting a folder name.

**AYCO's store listings are invite-only and its screens carry client data.**
The Play listing 404s for everyone but invited accounts, so do not link it until
it is public: then add `playStore`, `bundleId` and drop `isPrivate`. The client,
Advanced YAA Company, is named on the case study with its agreement. The three
promos are production captures: the home screen is clean, but the report form
and the PDF show a real hospital, serial, QR code, barcode, names, phone numbers
and signatures, so those are redacted **before** a capture is saved to
`assets/promo-src/` (blurred text, and the codes resampled so they still read as
codes but cannot be scanned). Never commit an unredacted capture, and check a
new one at full size before running `npm run promos`. The dashboard and search
screens show production totals and are not used. `scripts/make-promos.mjs`
draws its own status bar over the capture's.

**A case study's film is a file set in `public/video/`.** `film.file` in
`content/case-studies.ts` names `<file>.webm`, `<file>.mp4` and
`<file>-poster.webp`. `CaseStudyFilm` serves the poster, the caption and a Play
button. With motion allowed it starts by itself while half of it is on screen;
with reduced motion it never does. The button sends `project_film_toggle`, and
once the visitor has pressed it scrolling no longer starts or stops the film,
so a frame paused on to read stays paused. AYCO's film is five of the redacted
captures cross-faded with ffmpeg (1.8 s each, 0.4 s fades, 604x1312).
`firebase.json` gives `/video/**` the same one-day cache as `/images/**`.

**A case study shows its result and its product before its credits.** The first
`outcomes` entry is the headline result: it is set large under the summary and
again in the outcomes grid, so a figure is worded once (AYCO's is `>75%`, the
client team's estimate, never a bare `75%`). `heroScreen` puts one of the
project's screens beside the summary, and the credits (`facts`) then run full
width under the hero. `flow` gives the screen strip a heading and one label per
screen; the labels are not numbered. The WhatsApp button must stay on the first screen of a 360x640 phone
in both languages: measure it after changing the headline, summary or result.

**The land is an image on purpose, used as a CSS mask.** `public/images/world-land.svg` is 50 KB of
path data; inline it would ship twice, in the HTML and again in the RSC payload.
Only the client countries are inline, and they are rendered by the server
component `ClientMap`, so no geometry reaches the client bundle. If you add a
country, run `npm run map` or it has no shape. The mask (`.map-land`) paints
it in `bone-10`, so the file's own fill colour never shows and the land
follows the theme.

**The map renders its finished geometry on the server.** Only filter and hover
state change in `ClientMapExplorer`. It sits at the end of About ("where my
clients are"), and its intro animation runs once on `data-revealed`, wherever
the map is placed.

**`.review-card` is deliberately not Tailwind.** Everything between the
`review-cards:start` and `:end` markers in `globals.css` is lifted into the
export, so it can use tokens but no utilities. Rating stars are CSS clip-paths,
not repeated inline SVG paths. The standalone export's animated wall layout
lives in `scripts/export-review-cards.mjs`, not in the production stylesheet;
the card block itself must remain self-contained. The export reads the card
markup out of `out/index.html`, so it needs a build first.

**Only fingerprinted assets are immutable.** `/_next/static/**` gets year-long
immutable caching. Stable public files such as `og.png`, project images, icons
and `world-land.svg` get `max-age=86400`: never `immutable`, so regeneration and
deployment replace them within a day, but long enough that a returning visitor
does not pay a revalidation request per image. Hosting purges its own
CDN on every deploy, so only browser caches can lag.

**Reviews use a static grid, filtered by CSS.** Six selected reviews appear first;
the rest stay in server-rendered HTML inside a native disclosure. The
marketplace chips (`ReviewFilter`) set one `data-review-filter` attribute and
CSS hides the other platforms' cards, so every review stays in the HTML; while
a filter is on, both lists flow as one grid. Each card carries its
marketplace's mark large and faint in the corner (`.review-card__watermark`). Translations are labelled and
originals remain accessible. A quote appears once on the homepage: a review that
is about one project on the page is named by that project's `reviewId`
(`content/projects.ts`), shown inside its details under "Client review", and left
out of the Reviews list. Only Lpermis has one. `assertClosedSet` fails the build
if such a review does not exist, belongs to a project that is not featured, or
is also one of the six opening reviews. `Projects` hands it to that project's
featured panel. There is no separate testimonial block.
The export still deduplicates by review ID. Do not reintroduce cloned review tracks.

**A control's label says what it does.** The toggle on a project panel or tile
reads "Project details" and opens the story in place. The link on a Services offer
reads "Full service page" and leaves the homepage. Both used to say "Details".
"Show the other N reviews" carries the count. Do not give two controls that
behave differently the same label.

**Projects and Reviews each end with a WhatsApp link** (`SectionContact`,
placements `projects` and `reviews`). Without them the page had no contact
link in its flow between Services and Contact. They are bordered, never
accent. In Contact, the channels card comes before the availability line and
the social links in the page source, so a phone, a keyboard and a screen
reader all reach WhatsApp first.

**Opened project panels have a scroll margin and a way out at the foot.** The
gallery plane has a Close control at its top and its foot, and Escape closes
an open panel or plane.

**A project card says each fact once.** A private card names "Private client"
in one line, not two. A card with store buttons has no "Store links provided"
line above them. A card with a ledger (AYCO) shows the ledger on its face and
the outcome sentence once, inside the details. When a story's result repeats
the outcome word for word, `ProjectDetail` prints only the one on the face.
The wide gallery tile shows its description and outcome at every width,
because its detail plane leaves both out.

**Client demos live in `public/demo/` and are not part of the site.**
`public/demo/sajjad/` is one standalone HTML file: a carpet-store demo made for
a Mostaql proposal in December 2026, with its own copies of the fonts and its
images in `public/images/demo/sajjad/` (generated rugs, cropped to 640x720
WebP). It sits outside the Next app on purpose, so it is not in the sitemap,
`assertClosedSet` or the analytics catalog. It sends nothing to any server (the
order goes into a `wa.me` link on the visitor's own phone) and it is `noindex`
twice: a meta tag and the `/demo/**` rule in `firebase.json`. Do not link to it
from a portfolio page and do not add `gtag` to it. `next dev` does not serve a
folder's `index.html`, so preview it with the `public-static` launch entry at
`/demo/sajjad/`. `?p=classic&c=navy&s=l` opens a given rug, colour and size.

**Mutabbib is on Google Play only.** Mohamed confirmed in December 2026 that
the app no longer operates: it is off the App Store (`id6563148338` is a 404),
so the site links its Play page alone. Do not add the App Store link back, and
do not call the app live in a proposal. The assistant is told not to call any
app live for the same reason: the site says what was built, not what runs today.

**Locale is explicit.** English is `/`, Arabic is `/ar/`, with matching privacy
pages. Root layouts render `lang` and `dir` before JavaScript. Copy lives under
`content/`; project IDs, links, assets and analytics identity are shared.

## Open items

- **`views/total` is still world-writable** — anyone can set it to any number.
  Embarrassing rather than dangerous. Fix with App Check (reCAPTCHA v3) required
  in the rules; a static export has no server route to hide behind.
- **`m0rmdn.web.app` is a duplicate host.** It serves the identical build at
  `200` alongside `mormdn.com` (same etag). Firebase Hosting has no
  host-conditional redirect for its own `.web.app` address, so there is no
  `301` to give it and Search Console's Change of Address tool does not apply.
  Both hosts serve `rel="canonical"` pointing at `mormdn.com`; that is the
  whole consolidation mechanism. Do not "fix" this with a JS redirect.
- **`www.mormdn.com` does not resolve.** Console + registrar work; steps are in
  `README.md` under "Custom domain".
- **The `Person` has no `image`.** The only candidates under `public/` are
  project art and the text-composition `og.png`, and pointing `image` at that
  is worse than omitting it. A real portrait is the one remaining
  structured-data gap that feeds a knowledge panel.
- Only Arcit-AI has a screenshot. Drop a PNG at
  `public/images/<slug>-src.png`, run `npm run images`, and set `image` on that
  project in `content/projects.ts`.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Hudhudving it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

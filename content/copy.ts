/**
 * Section prose. Kept out of the components so a wording change never means
 * touching layout code.
 *
 * The hero intro previously said "four years" — the CV says over five.
 */
import { clientCountries } from "./clients";
import { reviewPlatforms, reviews, reviewTotal } from "./reviews";
import { contact, metrics, site } from "./site";

/** The brief's needs are Services offer ids, so analytics can send them as `service_id`. */
export type BriefNeedId = "new_app" | "existing_app" | "web" | "hard_parts";
export type BriefPlatformId = "mobile" | "web" | "both";

export const hero = {
  place: String(site.location),
  status: "Taking new projects",
  role: "Software engineer",
  /** Mansoura's time beside the status, filled in by the browser: "14:32 in Mansoura". */
  localTime: "{time} in Mansoura",
  // What a client came for, in their words: their idea, built and in the
  // stores. The kinds of work are named in the intro and the brief.
  headline: ["Your mobile app idea, built and published"],
  // Counted proof lives in the strip under the brief, so the intro says what
  // is built, for whom and how far.
  intro: `I'm ${site.name}. I build mobile apps, dashboards and internal systems for businesses, in Arabic and English, from the first scope to the App Store and Google Play.`,
  /** The phone's version: the brief's send button must stay on a 360x640 first screen. */
  introShort: "Mobile apps, dashboards and internal systems for businesses, in Arabic and English",
  // The label names the channel; the hero's own send button carries the brief.
  primaryCta: { label: "Message me on WhatsApp", href: "https://wa.me/201281100168" },
  resumeCta: { label: "Download CV", href: contact.resumeUrl },
  /**
   * The brief: two taps that write the visitor's first WhatsApp message.
   * Need ids are the Services offer ids, so analytics can send them as
   * `service_id`. The message opens with the site's line, so an enquiry from
   * here can be told apart from a marketplace one. The text is the visitor's
   * to edit and send, and never goes to analytics.
   */
  brief: {
    title: "What do you need?",
    hint: "Two taps, no form",
    platformLabel: "Where should it run?",
    messageLabel: "Your first message",
    messageNote: "Ready to send, you can edit it in WhatsApp",
    send: "Send it on WhatsApp",
    proofLabel: "Done before",
    greeting: "Hi Mohamed, I found you through your website.",
    needs: [
      { id: "new_app" as BriefNeedId, label: "A new app", sentence: "I'd like to build a new app." },
      { id: "existing_app" as BriefNeedId, label: "Fix my app", sentence: "I have an existing app that needs work." },
      { id: "web" as BriefNeedId, label: "Web dashboard", sentence: "I need a web app or dashboard." },
      { id: "hard_parts" as BriefNeedId, label: "A hard feature", sentence: "I need help with payments, Arabic or offline support." },
    ],
    platforms: [
      { id: "mobile" as BriefPlatformId, label: "Mobile", sentence: "It's for iPhone and Android." },
      { id: "web" as BriefPlatformId, label: "Web", sentence: "It's for the web." },
      { id: "both" as BriefPlatformId, label: "Both", sentence: "It's for iPhone, Android and the web." },
    ],
    /** A project that did that kind of work, shown beside the brief. */
    proofs: <Record<BriefNeedId, { slug: string; line: string }>>{
      new_app: { slug: "lpermis", line: "Built from the first architecture to the store release" },
      existing_app: { slug: "saad", line: "Rebuilt on the back end it already had" },
      web: { slug: "naas", line: "20+ user roles on one platform" },
      hard_parts: { slug: "ayco", line: "Signed Arabic PDF reports, up to 500 devices a batch" },
    },
  },
  /**
   * The strip under the brief: what clients say and where they are. Every
   * figure is derived from reviews.ts, clients.json and experience.ts; Hero.tsx
   * works out the first year and the country with the most clients. It carries
   * no employer and no client total: clients.json counts a client once per site.
   */
  stats: {
    reviews: "reviews and completed jobs",
    marketplaces: `marketplaces, from ${reviewPlatforms[0].label} to ${reviewPlatforms[reviewPlatforms.length - 1].label}`,
    countries: "client countries, most in {country}",
    since: "first app shipped",
  },
  /** The scene behind the first screen. Decorative: it carries no words. */
  scene: { file: "night-desk", width: 1280, height: 720 },
};

/**
 * The homepage's <title> and description, and the site name on share cards.
 * The title carries the name, the brand word and the phrase a client searches
 * for; Google shows about 60 characters of it. The description is
 * `site.description`, so the search snippet, the share card and the structured
 * data say the same thing.
 */
export const metaCopy = {
  title: `${site.name} (${site.shortName}) — Mobile App & Dashboard Developer`,
  description: String(site.description),
  siteName: `${site.shortName} — ${site.name}`,
  /** Share card, 1200x630: `npm run og` draws one per language. */
  ogImage: "/og.png",
};

export const about = {
  eyebrow: "About",
  /** Over the compact list of tools in About (the Skills section's content). */
  skillsLabel: "What I work with",
  headline: ["Computer science degree,", "mobile obsession"],
  lede: "I build cross-platform apps that behave like native ones — fast to open, smooth under the thumb, and honest about state.",
  body: [
    "My final-year project was mobile data analysis and visualisation; that's where the habit started. Since then I've led products from an empty `main.dart` to the App Store: a driving-school platform in Morocco, a medical social network in Libya, an AI matchmaking product in Saudi Arabia, a multi-vendor marketplace in Türkiye, and a field-service reporting system built solo end to end. Different domains, same discipline — Bloc or Cubit for anything with real business logic, clean architecture so the next developer isn't cursing my name, and unit and widget tests where they earn their keep.",
    "I like the unglamorous wins: cutting data load times by 20%, cutting an app's size by 20%, upgrading a legacy app to null safety before it became someone's emergency.",
    "This year I took the same habits to the web — React, then Next.js — and built JS Quest to prove it rather than claim it: a hundred-question JavaScript course where the answers live in Postgres behind row-level security, because a quiz you can beat by reading the network tab teaches nothing.",
  ],
  stats: [
    { value: "20%", label: "Faster data load, Eleven Stars" },
    { value: "25%", label: "More bookings, Mutabbib" },
    { value: "15%", label: "Retention lift, Arcit-AI" },
    { value: "20%", label: "Smaller app, Cyparta" },
  ],
};

export const learning = {
  eyebrow: "Currently",
  completedLabel: "Completed",
  inProgressLabel: "In progress",
  builtLabel: "Built with it",
};

export const experienceCopy = {
  eyebrow: "Experience",
  headline: "Seven teams across six countries",
  currentBadge: "Current",
  bandCaption:
    "Bar length is time in the role. Four of these ran at once through 2024, most of them remote and part-time.",
};

export const projectsCopy = {
  eyebrow: "Work",
  headline: "Work that shipped",
  /** Under the title: how much there is, and how to read it. */
  intro: (count: number) =>
    `${count} projects, for clients from Morocco to Saudi Arabia. Open one to see what it does and what came of it.`,
  countLabel: (count: number) => `${count} selected projects`,
  storyLabels: {
    problem: "The problem",
    responsibility: "My responsibility",
    decisions: "Key decisions",
    result: "The result",
  },
  availability: {
    store_links: "Store links provided",
    web: "Web project",
    private: "Private client · no public listing",
    sign_in: "Sign-in only B2B platform",
    discontinued: "No longer listed on the stores",
    unavailable: "Public links unavailable",
  },
  privateLabel: "Private client · no public listing",
  appStoreLabel: "App Store",
  playStoreLabel: "Google Play",
  websiteLabel: "Visit site",
  sourceLabel: "Source",
  closeLabel: "Close",
  /** Opens the story in place. Not "Details": the Services link by that name left the page. */
  detailsLabel: "Project details",
  bundleIdLabel: "Application ID",
  outcomeLabel: "Outcome",
  clientReviewLabel: "Client review",
  builtWithLabel: "Built with",
  socialLabel: "Store & social artwork",
  screensLabel: (title: string) => `${title} store screens`,
  galleryEyebrow: "Gallery",
  galleryHeadline: "More projects",
  galleryNote: (count: number) => `${count} more projects`,
};

export const skillsCopy = {
  eyebrow: "Skills",
  headline: "Languages, tools, and platforms",
  blurb:
    "Depth where it matters — Dart, Flutter, state management and payments — and enough breadth to talk to backend, data and design without a translator.",
};

export const reviewsCopy = {
  eyebrow: "Reviews",
  headline: `${reviewTotal} reviews and jobs`,
  blurb:
    "Reviews and jobs across freelance marketplaces. Original quotes are copied word for word, typos included. Translations are labelled and originals remain available.",
  scoreLabel: "5.0",
  /** The chips over the cards: which marketplace's reviews to read. */
  filterLabel: "Show reviews from",
  allLabel: "All",
  note: `${reviews.length} of them, picked by me. The full lists are one click away on each platform.`,
  pauseLabel: "Pause",
  playLabel: "Play",
  showOriginalLabel: "Show Arabic originals",
  showTranslationLabel: "Show translations",
};

export const clientMapCopy = {
  eyebrow: "Where they are",
  headline: "Client locations",
  coverageLabel: (percent: number) => `${percent}% of countries worldwide`,
  blurb:
    "Every lit country has a client who hired me on one of these five sites. The lines all start in Mansoura, because that's still where the work gets done.",
  mapLabel: `World map of client locations across ${clientCountries.length} countries. The same figures are in the list that follows.`,
  filterLabel: "Show clients from",
  allLabel: "All sites",
  countriesLabel: (count: number): string => (count === 1 ? "country" : "countries"),
  clientsLabel: (count: number): string => (count === 1 ? "client" : "clients"),
  homeLabel: "Mansoura, Egypt",
  countedNote: "Counted once per site, so a client on two sites counts twice.",
  unplacedNote: (count: number) =>
    `${count} more ${count === 1 ? "client has" : "clients have"} no public country, so ${count === 1 ? "isn't" : "aren't"} on the map.`,
};

/**
 * What a client can hire for, how they can engage, and what happens after the
 * first message. Every offer, inclusion and step restates the "what I offer /
 * how I work" lines of the marketplace bio (docs/marketplaces/bio-ar.md) or a
 * fact elsewhere in content/, so the site and the profiles promise the same
 * thing. Prices, timelines and post-launch support terms are left out until
 * Mohamed states them: a made-up range would be a promise he never made.
 *
 * `proof` links only to projects and roles on this page that did that kind of
 * work (SAAD was rebuilt around an existing backend; Bracket Media was a legacy
 * null-safety migration). `target` is the in-page anchor.
 *
 * `message` prefills the WhatsApp chat. It is the visitor's own message to
 * send, carries nothing about them, and is never sent to analytics.
 *
 * The steps are an ordered list with no visible numbers: Ledger numbering
 * belongs to the section eyebrows alone.
 */
export const servicesCopy = {
  eyebrow: "Services",
  headline: "What you can hire me for",
  blurb:
    "Send me the idea, or the problem you have now, with whatever requirements you already know. I'll reply within a day with a plan and a realistic estimate.",
  ctaLabel: "Send me your idea",
  ctaMessage: "Hi Mohamed, I have a project I'd like to discuss.",
  includesLabel: "Includes",
  proofLabel: "Seen in",
  askLabel: "Ask about this",
  offers: [
    {
      id: "new_app" as const,
      title: "A new app, from idea to the stores",
      audience: "For founders and businesses starting from an idea",
      body: "One Flutter codebase for Android and iOS, taken from the architecture to a published listing.",
      includes: [
        "Arabic and English, right-to-left included",
        "Firebase, REST or GraphQL back end",
        "Release on the App Store and Google Play",
      ],
      proof: [
        { name: "Lpermis", target: "lpermis" },
        { name: "Mutabbib", target: "mutabbib" },
        { name: "Saber Yamen", target: "saber-yamen" },
      ],
      message: "Hi Mohamed, I'd like to build a new app.",
    },
    {
      id: "existing_app" as const,
      title: "Fix or extend an app you already have",
      audience: "For teams whose app stalled, or whose developer moved on",
      body: "A codebase someone else started. I work with what is there rather than starting over.",
      includes: [
        "Bug and crash fixes",
        "Flutter and package upgrades",
        "New features on the existing back end",
      ],
      proof: [
        { name: "SAAD", target: "saad" },
        { name: "Bracket Media", target: "experience" },
      ],
      message: "Hi Mohamed, I have an existing app that needs work.",
    },
    {
      id: "web" as const,
      title: "Web apps and dashboards",
      audience: "For companies that run their operations in the browser",
      body: "Back-office platforms and web products, with the same architecture as the apps.",
      includes: [
        "Flutter Web, React or Next.js",
        "Roles and permissions for every kind of user",
        "Arabic and English interfaces",
      ],
      proof: [
        { name: "NAAS", target: "naas" },
        { name: "JS Quest", target: "js-quest" },
      ],
      message: "Hi Mohamed, I need a web app or dashboard.",
    },
    {
      id: "hard_parts" as const,
      title: "Payments, Arabic and offline",
      audience: "For projects held up by one difficult feature",
      body: "The parts that stall a project, added to an app you already have or built in from the start.",
      includes: [
        "Stripe, PayPal, Moyasar, Fawry, Flutterwave, PayU and Paystack",
        "Right-to-left layouts and Arabic PDFs",
        "Offline work that syncs when the connection returns",
      ],
      proof: [
        { name: "AYCO", target: "ayco" },
        { name: "Dental Dinar", target: "dental-dinar" },
      ],
      message: "Hi Mohamed, I need help with payments, Arabic or offline support.",
    },
  ],
  modelsLabel: "Ways to work together",
  models: [
    {
      id: "fixed",
      title: "Fixed-scope project",
      body: "An agreed scope at an agreed price, delivered in milestones.",
      channels: ["fiverr", "khamsat", "whatsapp"],
    },
    {
      id: "contract",
      title: "Contract by the hour",
      body: "Open-ended work, with payment held in escrow until each stage is done.",
      channels: ["upwork", "freelancer"],
    },
    {
      id: "team",
      title: "A seat on your team",
      body: `Full-time or part-time and remote, as I have been for ${metrics.teams} teams in ${metrics.countries} countries.`,
      channels: ["email"],
    },
  ],
  processLabel: "How a project runs",
  youGetLabel: "You get",
  steps: [
    {
      title: "Scope",
      body: "We agree what gets built and what doesn't, before any code.",
      deliverable: "A written scope",
    },
    {
      title: "Estimate",
      body: "A realistic price and timeline, split into milestones you can check.",
      deliverable: "Price, timeline and milestones",
    },
    {
      title: "Build",
      body: "Clean architecture, tests where they earn their keep, and progress you hear about without asking.",
      deliverable: "An update at every milestone",
    },
    {
      title: "Release",
      body: "I prepare the listings and publish to the App Store and Google Play.",
      deliverable: "Published apps and the full source code",
    },
  ],
};

/**
 * Labels for the case study pages at /projects/<slug>/. The stories themselves
 * are in case-studies.ts. No Ledger numbers on these pages: numbering belongs
 * to the homepage section eyebrows alone.
 */
/** How it works: the four steps of `servicesCopy.steps`, as a section of their own. */
export const processCopy = {
  eyebrow: "How it works",
  headline: "Four steps, and you know what you get at each",
  stepLabel: (n: number) => `Step ${n}`,
};

/**
 * Questions clients ask before a project starts, each answered from facts
 * stated elsewhere on the site (the offers, the steps, the ways to work).
 * Ids, not positions, bind the Arabic. The same list feeds the FAQPage
 * structured data and llms.txt.
 */
export type FaqId = "start" | "stores" | "source" | "existing" | "pay" | "arabic";
export const faqCopy = {
  eyebrow: "Questions",
  headline: "What clients ask before we start",
  items: [
    {
      id: "start" as FaqId,
      q: "How do we start?",
      a: "Send me the idea, or the problem you have now, with whatever requirements you already know. I reply within a day with a plan and a realistic estimate.",
    },
    {
      id: "stores" as FaqId,
      q: "Will my app be on both the App Store and Google Play?",
      a: "Yes. It is one Flutter codebase for Android and iOS, and I prepare the listings and publish to both stores.",
    },
    {
      id: "source" as FaqId,
      q: "Do I get the source code?",
      a: "Yes. At release you get the published apps and the full source code.",
    },
    {
      id: "existing" as FaqId,
      q: "Can you work on an app someone else built?",
      a: "Yes. I work with what is there rather than starting over: bug and crash fixes, Flutter and package upgrades, and new features on the existing back end.",
    },
    {
      id: "pay" as FaqId,
      q: "How do I pay?",
      a: "Three ways: a fixed-scope project at an agreed price, delivered in milestones; a contract by the hour, with payment held in escrow on Upwork or Freelancer; or a seat on your team, full-time or part-time.",
    },
    {
      id: "arabic" as FaqId,
      q: "Do you build in Arabic?",
      a: "Yes. Arabic is my first language. Apps ship in Arabic and English, with right-to-left layouts and Arabic PDFs.",
    },
  ],
};

export const caseStudyCopy = {
  eyebrow: "Case study",
  homeLabel: "Home",
  projectsLabel: "Projects",
  factLabels: {
    client: "Client",
    role: "My part",
    period: "Period",
    platforms: "Platforms",
    builtWith: "Built with",
  },
  contextLabel: "The client and the product",
  challengeLabel: "What was asked",
  decisionsLabel: "Key decisions",
  outcomesLabel: "What changed",
  highlightsLabel: "Under the hood",
  reviewLabel: "What the client said",
  filmPlay: "Play the walkthrough",
  filmPause: "Pause the walkthrough",
  lessonsLabel: "If your project looks like this",
  servicesLabel: "Services in this project",
  ctaHeadline: "Building something like this?",
  ctaBody: "Send me what you have in mind. I'll reply within a day with a plan and a realistic estimate.",
  ctaLabel: "Message me on WhatsApp",
  relatedLabel: "More case studies",
  readLabel: "Read the case study",
};

/** Labels for the service pages at /services/<slug>/. The services are in services.ts. */
export const servicePageCopy = {
  homeLabel: "Home",
  servicesLabel: "Services",
  groupLabels: { apps: "Mobile apps", web: "Web", app_types: "By kind of app" },
  seeWorkLabel: "See the work",
  situationsLabel: "This is for you if",
  scopeLabel: "What's included",
  deliverablesLabel: "What you get",
  proofLabel: "Where I've done it",
  proofLinkLabel: { caseStudy: "Read the case study", project: "See the project", role: "See the role" },
  reviewsLabel: "What clients said",
  reviewsNote: (count: number) => `${count} reviews from this kind of work, copied word for word`,
  moreReviewsLabel: (count: number) => `Show the other ${count} reviews`,
  fewerReviewsLabel: "Show fewer reviews",
  faqLabel: "Questions",
  boundariesLabel: "What I won't promise",
  relatedLabel: "Related services",
  ctaHeadline: "Tell me what you need",
  ctaLabel: "Message me on WhatsApp",
  /** Leaves for the service page, so it says so. */
  detailsLabel: "Full service page",
};

export const contactCopy = {
  eyebrow: "Contact",
  headline: ["Got an app", "to build?"],
  blurb:
    "A new app, a dashboard, or an app that needs fixing: tell me what you need on whichever channel suits you and I'll reply within a day.",
  availabilityLabel: "Availability",
  availability: "Taking new work · Mansoura / remote",
  channelsLabel: "Get in touch",
  channelsNote: "Pick whichever is easiest — they all reach me.",
  copyLabel: "Copy address",
  copiedLabel: "Copied",
  /**
   * What a visitor's first WhatsApp line and email subject say when the link
   * is not about one offer or project: the hero, the nav, the Contact grid and
   * the ways of working. It is theirs to edit and send, it carries nothing
   * about them, and it never goes to analytics. It says the site sent them,
   * which is the only way an enquiry can be told apart from a marketplace one.
   */
  whatsappMessage: "Hi Mohamed, I found you through your website and I have a project to discuss.",
  /**
   * The WhatsApp link that closes Projects and Reviews: a visitor who has just
   * read the proof should not have to scroll five sections to act on it.
   */
  followUp: {
    projects: "Have a project like these? Message me on WhatsApp",
    reviews: "Message me on WhatsApp",
  },
  emailSubject: "Project enquiry from mormdn.com",
};

/**
 * The site assistant: a chat window in the corner of every page, answered by
 * an AI model through the backend in scripts/chat-server.mjs. It is rendered
 * only when NEXT_PUBLIC_CHAT_ENDPOINT is set (lib/chat.ts), and the same
 * switch adds `privacy` below to the privacy page.
 *
 * The instructions the model follows are not copy and live with the backend.
 */
export const chatCopy = {
  /** The assistant's name. "Hudhud" (هدهد) is the hoopoe, the bird that
   *  carries news in Arabic tradition: it carries the visitor's need to Mohamed. The model learns it from BOT_NAME in scripts/chat-server.mjs:
   *  change both together. */
  name: "Hudhud",
  launcher: "Ask Hudhud",
  eyebrow: "Mohamed's AI assistant",
  title: "Hudhud",
  close: "Close chat",
  greeting:
    "Hi, I'm Hudhud, the AI assistant on Mohamed's site. Ask me about his work, or tell me what you want to build and I'll pass it to him on WhatsApp.",
  suggestions: ["I want to build a new app", "My app needs fixing", "What has Mohamed built?"],
  inputLabel: "Your message",
  placeholder: "Write a message",
  send: "Send",
  writing: "Writing a reply",
  you: "You",
  assistant: "Hudhud",
  notice:
    "Answers come from an AI and can be wrong. Your messages are sent to Anthropic's Claude to write them, so leave out private details.",
  privacyLabel: "Privacy",
  privacyHref: "/privacy/",
  directLabel: "WhatsApp",
  /** The first line when a visitor leaves the chat for WhatsApp with no summary. */
  directMessage:
    "Hi Mohamed, I was talking to Hudhud, the assistant on your website and I would like to continue with you.",
  handoffTitle: "Your message to Mohamed",
  handoffNote: "It opens in WhatsApp, where you can edit it before sending.",
  handoffButton: "Send on WhatsApp",
  /** Shown when the model offers the handover without writing a line of its own. */
  handoffFallback: "I've written your message to Mohamed below.",
  errors: {
    generic: "I couldn't reply just now. Try again, or message Mohamed directly.",
    busy: "Hudhud is busy at the moment. Try again in a minute, or message Mohamed directly.",
    tooLong: "This chat has reached its length limit. Mohamed can take it from here.",
    refusal: "I can't help with that here. For anything about a project, message Mohamed directly.",
  },
  privacy: {
    title: "The chat assistant",
    items: [
      "The assistant, Hudhud, is an AI model, Claude, made by Anthropic. What you type is sent to a server Mohamed runs, and from there to Anthropic, to write the reply.",
      "The conversation stays in the page while it is open and is not saved on Mohamed's server. Reloading or closing the page clears it. Anthropic processes it under its own privacy terms, and may do so outside your country.",
      "Analytics records that the chat was opened and that a message was sent, never what was written.",
      "The WhatsApp button opens WhatsApp with a message you can read and change. Nothing reaches Mohamed until you send it yourself.",
    ],
  },
};

export const footerCopy = {
  backToTop: "Back to top",
  builtWith: "Built with Next.js",
  privacyLabel: "Privacy",
  privacyHref: "/privacy/",
};

export const consentCopy = {
  label: "Analytics choice",
  body: "This site uses Google Analytics to see which work people find interesting. It only sets cookies if you agree.",
  policyLabel: "Privacy",
  policyHref: "/privacy/",
  acceptLabel: "Accept",
  declineLabel: "Decline",
  currentLabel: {
    accepted: "Analytics: accepted",
    declined: "Analytics: declined",
    none: "Analytics: no choice made yet",
  },
};

export const privacyCopy = {
  title: "Privacy",
  description: "What this site measures, what it never collects, and how to turn it off.",
  eyebrow: "Privacy",
  headline: "What this site measures",
  intro:
    "This is the portfolio of Mohamed Ramadan. It uses Google Analytics to understand how people use the page, mainly which projects hold their attention.",
  updated: "Last updated 6 November 2026",
  backLabel: "Back to the portfolio",
  emailSubject: "Privacy question from mormdn.com",
  choiceTitle: "Your choice",
  choiceBody:
    "You can change your mind here at any time. Declining stops analytics in this browser and removes its cookies. Visitors in the EU, UK and Switzerland are asked first; until they accept, no analytics cookies are set.",
  sections: [
    {
      title: "What is measured",
      items: [
        "Pages opened, the links and buttons clicked, and how far down the page you scroll.",
        "How long you stop on each project, section and role, and which projects you open.",
        "Language choices, opening more reviews or their original text, and which marketplace you filter the reviews by.",
        "Which options you tap in the brief at the top of the page (what you need and where it should run). The message it writes is never sent to analytics.",
        "Page speed and script errors, so problems can be found and fixed.",
        "General facts Google Analytics reports: approximate location by city, device type, browser, language and the site that sent you.",
      ],
    },
    {
      title: "What is never collected",
      items: [
        "Your name, email address, phone number or any other detail that identifies you.",
        "Anything you copy. Only the number of characters is recorded, never the text.",
        "Advertising data. The site shows no adverts and Google's ad features are turned off.",
      ],
    },
    {
      title: "Cookies and storage",
      items: [
        "Google Analytics sets _ga cookies, which last up to two years, to tell one visit from the next.",
        "Your choice is kept in this browser's local storage so you are not asked again.",
        "If you pick the light or dark theme, that choice is kept in local storage too, and nothing else.",
        "The visit counter on the page adds one per page load and stores no information about you.",
      ],
    },
    {
      title: "Where the data goes",
      items: [
        "Analytics data is processed by Google under its own privacy terms, and may be processed outside your country.",
        "It is kept for up to 14 months and is not sold or shared with anyone else.",
      ],
    },
  ],
  contactTitle: "Questions",
  contactBody: "To ask about your data, or to have it removed, write to",
};

/**
 * Headings and connective sentences for /llms.txt. The facts themselves come
 * from the same content files the page renders, so the two cannot disagree.
 */
export const llmsCopy = {
  contactHeading: "Hire or contact",
  emailLabel: "Email",
  phoneLabel: "Phone",
  experienceHeading: "Experience",
  projectsHeading: "Projects",
  applicationIdLabel: "Application ID",
  outcomeLabel: "Outcome",
  servicesHeading: "Services",
  caseStudiesHeading: "Case studies",
  servicePagesHeading: "Service pages",
  skillsHeading: "Skills",
  reviewsHeading: "Client reviews",
  reviewsSummary: (total: number, platforms: number) =>
    `${total} reviews and jobs across ${platforms} freelance marketplaces. Original quotes on the page are copied word for word from these profiles.`,
  clientsSummary: (clients: number, countries: number, names: string) =>
    `${clients} freelance clients in ${countries} countries: ${names}. A client who hired on two marketplaces is counted on each.`,
  educationHeading: "Education",
  optionalHeading: "Optional",
  cvLabel: "CV (PDF)",
  cvNote: "the same history as a downloadable résumé",
  profileLabel: "Portfolio",
  profileNote: "the full page this file summarises, with screenshots and the client map",
  privacyLabel: "Privacy",
  privacyNote: "what the site measures with Google Analytics",
};

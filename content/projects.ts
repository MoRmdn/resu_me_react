import type { Project } from "./types";

/**
 * Three link patterns live here and the UI has to handle all three: app-store
 * pairs, a live web app with source (JS Quest), and no link at all — AYCO by
 * design, Arcit-AI since it was pulled from both stores (it says so in its
 * `linkStatus`).
 */
export const projects: Project[] = [
  {
    slug: "arcit-ai",
    availability: "discontinued",
    bundleId: "com.mormdn.arcitAI",
    title: "Arcit-AI",
    description:
      "Innovative social networking platform connecting service providers with clients in architecture and home improvement sector.",
    longDescription:
      "Arcit-AI is a comprehensive social networking platform that revolutionizes the architecture and home improvement industry. It features a smart matchmaking system powered by AI-driven tools, connecting service providers (companies, professionals, suppliers, contractors) with clients seeking architectural and home improvement services.",
    technologies: ["Flutter", "Bloc", "AI Integration", "Firebase", "Google Maps"],
    tags: ["Social Network", "AI", "Matchmaking", "Architecture"],
    country: "Saudi Arabia",
    category: "Social Networking",
    achievement: "AI-driven features with 15% user engagement increase",
    links: {},
    linkStatus: "No longer on the stores",
    image: {
      slug: "arcit-ai",
      width: 1320,
      height: 2868,
      alt: "Arcit-AI app screen showing the service-provider matchmaking feed",
    },
    media: {
      icon: { file: "arcit-ai-icon" },
      plate: "device",
      asset: {
        file: "arcit-ai-shot",
        width: 800,
        height: 1738,
        alt: "Arcit-AI app screen showing the service-provider matchmaking feed",
        bezel: true,
      },
      social: [
        {
          file: "arcit-ai-social-1",
          width: 800,
          height: 800,
          alt: "Arcit-AI social post — request feed",
        },
        {
          file: "arcit-ai-social-2",
          width: 800,
          height: 800,
          alt: "Arcit-AI social post — five app screens with store badges",
        },
      ],
    },
  },
  {
    slug: "ayco",
    availability: "private",
    story: {
      problem:
        "Service reports were prepared in an Excel workbook on the office computers, with no photos and no record of who wrote them.",
      responsibility:
        "Built the Flutter app and Firebase backend solo, from device scanning and signatures to server-built PDF reports and administration.",
      decisions: [
        "Fill in the device's details from one scan of its label, so the technician enters only the maintenance details.",
        "Build the PDF on the server and issue report numbers in transactions; number large batches 25 at a time so they resume cleanly.",
        "Enforce the technician, administrator and super-admin permissions in Cloud Functions and security rules.",
      ],
      result: "Signed PDF reports with photos, written during the visit, in batches of up to 500 devices.",
    },
    title: "AYCO — Maintenance Reports",
    description:
      "Field-service reporting app for a medical-equipment maintenance company, in Arabic and English, built solo end to end.",
    longDescription:
      "Technicians scan a device's label to fill in its registry data, record the work, attach photos, capture signatures and save a numbered report. The server builds the Arabic (RTL) PDF, stores it in Cloud Storage and prints a QR code on it that reopens the report from any phone. Built solo end to end: Flutter and Provider on the client, Firebase on the back end, transactional report numbering, batches of up to 500 devices, a reports dashboard, and role-based administration enforced server-side.",
    technologies: [
      "Flutter",
      "Provider",
      "Cloud Firestore",
      "Cloud Functions",
      "Cloud Storage",
      "RTL / Arabic",
    ],
    tags: ["Field Service", "Server-built PDF", "Batch reports", "RTL"],
    country: "Private client",
    category: "Field Service",
    achievement:
      "Signed PDF reports with photos, written during the visit, in batches of up to 500 devices.",
    links: {},
    isPrivate: true,
    ledger: [
      { value: ">75%", label: "Less report time, client team's estimate" },
      { value: "500", label: "Devices per batch" },
      { value: "6", label: "Photos per report" },
    ],
    highlights: [
      "Report numbers come from a server transaction on one counter. A save that timed out on the phone may still have gone through, so every retry reuses the same reserved report and never takes a second number.",
      "PDFs are rendered by a queued server task from the stored report, written once and never replaced. A failed render is retried up to five times, and after that the report offers a retry button.",
      "A three-role permission model (super admin, admin, technician) is enforced in security rules and in Cloud Functions, across two build flavours bound to separate development and production Firebase projects.",
      "Arabic and English with a full right-to-left layout: 607 strings per language, on the screens and on the printed sheet.",
    ],
    media: {
      icon: { file: "ayco-icon" },
      plate: "promo",
      asset: {
        file: "ayco-screen-1",
        width: 1200,
        height: 2600,
        alt: "AYCO store art — home screen, headlined paperless maintenance reports",
      },
      // Captured from the production app. The form and the PDF carry client
      // data, so their names, serials, codes and signatures are redacted before
      // they reach assets/promo-src (AGENTS.md). Never add an unredacted capture.
      screens: [
        {
          file: "ayco-screen-1",
          width: 1200,
          height: 2600,
          alt: "AYCO store art — home screen, headlined paperless maintenance reports",
        },
        {
          file: "ayco-screen-2",
          width: 1200,
          height: 2600,
          alt: "AYCO store art — a new report with the device's details filled in from its label",
        },
        {
          file: "ayco-screen-3",
          width: 1200,
          height: 2600,
          alt: "AYCO store art — a signed PDF report with a QR code, client details blurred",
        },
      ],
    },
  },
  {
    slug: "saad",
    availability: "store_links",
    story: {
      problem:
        "Learners need a way to turn the vocabulary they encounter in songs, films and interviews into words they can practise and remember.",
      responsibility:
        "Built SAAD solo end to end, from the Flutter client to the release pipeline, and rebuilt the codebase around feature boundaries.",
      decisions: [
        "Keep New, Learning and Known vocabulary states connected to a searchable personal word bank and short tests.",
        "Use constructor injection and route-scoped view models to make dependencies and disposal predictable.",
        "Enforce architectural boundaries and typed navigation while preserving the existing backend contract.",
      ],
      result:
        "A bilingual vocabulary-learning workflow with a personal word bank, practice tests and subscription plans.",
    },
    title: "SAAD | صاد",
    description:
      "English-vocabulary app that teaches from real songs, movies and interviews, with a personal word bank and Arabic-first RTL.",
    longDescription:
      "SAAD turns real content into a vocabulary course. Learners open a song, a movie clip or an interview, see how many of its words are new to them, and sort each one into New, Learning or Known. Everything they choose to learn lands in a searchable word bank, with translations, spoken pronunciation and short tests to move words from Learning to Known. The app runs in Arabic or English with a full right-to-left layout and light and dark themes, and sells monthly and yearly plans on top of a free tier. Built solo end to end, from the Flutter client to the release pipeline.",
    technologies: ["Flutter", "Provider", "GetIt", "Dio", "Firebase", "RTL / Arabic"],
    tags: ["Education", "Language Learning", "Vocabulary", "RTL"],
    country: "Saudi Arabia",
    category: "Education",
    achievement:
      "A bilingual vocabulary-learning workflow with a personal word bank, practice tests and subscription plans.",
    links: {
      appStore: "https://apps.apple.com/eg/app/saad/id1628542366",
      playStore: "https://play.google.com/store/apps/details?id=com.awjeek.saad",
    },
    bundleId: "com.awjeek.saad",
    media: {
      icon: { file: "saad-icon" },
      plate: "promo",
      asset: {
        file: "saad-promo",
        width: 1200,
        height: 2133,
        alt: "SAAD store promo — welcome screen on a tilted phone, headlined learn English the fun way",
      },
      // Home and reading screens are left out: they show photos of public figures.
      screens: [
        {
          file: "saad-screen-1",
          width: 1200,
          height: 2133,
          alt: "SAAD store screen — words from a resource sorted into New, Learning and Known",
        },
        {
          file: "saad-screen-2",
          width: 1200,
          height: 2133,
          alt: "SAAD store screen — My Words Bank, a searchable grid of the words being learned",
        },
        {
          file: "saad-screen-3",
          width: 1200,
          height: 2133,
          alt: "SAAD store screen — monthly and yearly plans with a free tier",
        },
      ],
    },
    highlights: [
      "Rebuilt the codebase as one feature-first architecture with enforced dependency direction: a custom architecture-check script fails the build when presentation reaches into data, domain imports Flutter, or a feature crosses another feature's boundary.",
      "Moved every dependency to constructor injection with GetIt confined to a single composition root, and scoped each feature's view model to its route so it is disposed with its owner.",
      "Replaced untyped route arguments with immutable typed payloads and a central route generator and auth guard that preserves a protected destination through sign-in and cancellation.",
      "Localised Arabic-first with full RTL: 430 strings in matching Arabic and English ARB files, plus dark mode, both verified on every changed screen.",
      "Kept the backend contract frozen through the refactor: routes, API paths, JSON keys and persisted preference keys unchanged, with 78 test files covering success, failure and disposal behaviour.",
    ],
  },
  {
    slug: "js-quest",
    availability: "web",
    title: "JS Quest",
    description:
      "A guided JavaScript-fundamentals course: 100 questions, five unlocking chapters, and answers the browser never sees before you have earned them.",
    longDescription:
      "JS Quest walks a learner through 100 JavaScript-fundamentals questions in a fixed order, grouped into five chapters that unlock one at a time. Every answer is written to Postgres the moment it is given, so closing the tab and coming back resumes exactly where you left off. The interesting part is the security model: the correct answer and its explanation never reach the browser until after your answer is committed, so the quiz cannot be beaten by reading the network tab.",
    technologies: ["React 19", "Vite", "React Router", "Supabase", "PostgreSQL", "Vitest"],
    tags: ["Learning", "Web", "Postgres", "Row-Level Security"],
    country: "Web",
    category: "Education",
    achievement: "100 questions · 10 categories · shipped in two days",
    links: {
      website: "https://js-basics-quiz.vercel.app/dashboard",
      github: "https://github.com/MoRmdn/js-basics-quiz",
    },
    media: {
      icon: { file: "js-quest-icon" },
      plate: "promo",
      asset: {
        file: "js-quest-promo",
        width: 1200,
        height: 2600,
        alt: "JS Quest landing page on a phone, headlined 100 questions and five chapters",
      },
    },
    highlights: [
      "Withheld every correct answer server-side: the questions table has row-level security with no select policy, and the client reads through a security-definer function that returns the prompt and options but not the answer or explanation \u2014 those come back only after the answer row is committed.",
      "Recomputed scoring in SQL rather than trusting the client, with the 70% pass mark enforced in the database; the browser's copy is display-only.",
      "Made answer submission idempotent and replay-safe \u2014 a duplicate submission returns the existing row instead of double-counting, and out-of-order answers are rejected.",
      "Enforced integrity in the schema, not the UI: a partial unique index allows one in-progress attempt per user, and check constraints keep an attempt's score, pass flag and completion time consistent with its status.",
    ],
  },
  {
    slug: "mutabbib",
    availability: "store_links",
    story: {
      problem:
        "Patients and providers need coordinated scheduling and timely updates throughout the appointment journey.",
      responsibility:
        "Developed Mutabbib at Ebdda LTD and coordinated backend integration with the API team.",
      decisions: [
        "Use Bloc to manage complex user flows and real-time data synchronisation.",
        "Connect scheduling and notifications so appointment changes reach patients and providers.",
        "Coordinate secure storage and API integration with backend developers.",
      ],
      result:
        "Scheduling and notification improvements associated with a reported 25% increase in appointment bookings.",
    },
    bundleId: "com.mormdn.mutabbib",
    title: "Mutabbib | مطبب",
    description:
      "Distinctive medical social network connecting users with hospitals, clinics, and doctors.",
    longDescription:
      "Mutabbib is a comprehensive healthcare mobile app that serves as a medical social network. It connects users with hospitals, clinics, and doctors, enabling easy tracking of schedules and availability. The app features real-time notifications, secure data storage compliant with healthcare standards, and seamless appointment booking.",
    technologies: ["Flutter", "Bloc", "Real-time Sync", "Healthcare APIs", "Security"],
    tags: ["Healthcare", "Social Network", "Scheduling", "Real-time"],
    country: "Libya",
    category: "Healthcare",
    achievement: "25% increase in appointment bookings",
    links: {
      appStore: "https://apps.apple.com/eg/app/mutabbib-%D9%85%D8%B7%D8%A8%D8%A8/id6563148338",
      playStore: "https://play.google.com/store/apps/details?id=com.mormdn.mutabbib",
    },
    media: {
      icon: { file: "mutabbib-icon" },
      plate: "promo",
      asset: {
        file: "mutabbib-promo",
        width: 1200,
        height: 2601,
        alt: "Mutabbib store promo — hospital directory screen with an Arabic headline",
      },
      screens: [
        {
          file: "mutabbib-screen-1",
          width: 1200,
          height: 2601,
          alt: "Mutabbib store screen — home dashboard with the service categories",
        },
        {
          file: "mutabbib-screen-2",
          width: 1200,
          height: 2601,
          alt: "Mutabbib store screen — directory of nearby hospitals",
        },
        {
          file: "mutabbib-screen-3",
          width: 1200,
          height: 2601,
          alt: "Mutabbib store screen — a clinic's weekly doctor schedule",
        },
      ],
    },
  },
  {
    slug: "lpermis",
    availability: "store_links",
    reviewId: "upwork-lpermis",
    story: {
      problem:
        "Learner drivers need driving-theory practice and appointment booking in one mobile product.",
      responsibility: "Led Lpermis from initial architecture to release at Demeter.",
      decisions: [
        "Use GetX to coordinate the learning and booking flows.",
        "Integrate authentication, tracking and payments through external APIs.",
        "Work with designers on consistent phone and tablet interfaces.",
      ],
      result: "Delivered a driving-theory and booking product for learners in Morocco.",
    },
    bundleId: "com.demetre.code",
    title: "Lpermis",
    description:
      "Comprehensive driving education platform with testing and appointment scheduling system.",
    longDescription:
      "Lpermis is a mobile application designed to test driving knowledge and schedule appointments at various driving schools across Morocco. The app features comprehensive test preparation, real-time appointment booking, and progress tracking for driving education.",
    technologies: ["Flutter", "GetX", "SQLite", "Payment Integration", "Real-time Booking"],
    tags: ["Education", "Booking System", "Driving Test", "Morocco"],
    country: "Morocco",
    category: "Education",
    achievement: "Built from initial architecture through to release",
    links: {
      appStore: "https://apps.apple.com/eg/app/lpermis/id1635317382",
      playStore: "https://play.google.com/store/apps/details?id=com.demetre.code",
    },
    media: {
      icon: { file: "lpermis-icon" },
      plate: "promo",
      asset: {
        file: "lpermis-promo",
        width: 1200,
        height: 2601,
        alt: "Lpermis store promo — booking screen with an Arabic headline",
      },
      screens: [
        {
          file: "lpermis-screen-1",
          width: 288,
          height: 512,
          alt: "Lpermis store screen — home with lesson booking and the next session",
        },
        {
          file: "lpermis-screen-2",
          width: 288,
          height: 512,
          alt: "Lpermis store screen — practice-exam series, headlined over 800 questions",
        },
        {
          file: "lpermis-screen-3",
          width: 288,
          height: 512,
          alt: "Lpermis store screen — road-sign lessons with progress bars",
        },
      ],
    },
  },
  {
    slug: "lpermis-pro",
    availability: "store_links",
    bundleId: "com.demetre.institution",
    title: "Lpermis Pro",
    description:
      "Advanced school management system for driving schools with comprehensive administrative features.",
    longDescription:
      "Lpermis Pro is the companion system for driving schools to manage all lesson bookings with multiple user types and comprehensive administrative features. It includes instructor management, student tracking, payment processing, and detailed analytics.",
    technologies: ["Flutter", "Cubit", "Multi-user System", "Payment Integration", "Analytics"],
    tags: ["Education", "Management System", "Multi-user", "Analytics"],
    country: "Morocco",
    category: "Education",
    achievement: "Multi-role lesson booking for driving schools",
    links: {
      appStore: "https://apps.apple.com/eg/app/lpermis-pro/id6467557160",
      playStore: "https://play.google.com/store/apps/details?id=com.demetre.institution",
    },
    media: {
      icon: { file: "lpermis-pro-icon" },
      plate: "promo",
      asset: {
        file: "lpermis-pro-promo",
        width: 1200,
        height: 2601,
        alt: "Lpermis Pro store promo — instructor session list with an Arabic headline",
      },
    },
  },
  {
    slug: "saber-yamen",
    availability: "store_links",
    story: {
      problem:
        "A multi-vendor marketplace needs a coherent journey across browsing, product details and purchasing.",
      responsibility:
        "Built Saber Yamen from scratch at Eleven Stars, covering navigation and data flow across the purchase journey.",
      decisions: [
        "Use GetX to manage navigation and shared shopping state.",
        "Support Arabic layouts and marketplace listings with multiple currencies.",
        "Optimise state management for both client and administrator workflows.",
      ],
      result:
        "Delivered a multi-vendor shopping experience with Arabic layouts and multi-currency support.",
    },
    bundleId: "com.elevenstars.saber",
    title: "Saber Yamen",
    description:
      "Multi-vendor e-commerce platform for selling new and used items with intuitive interface.",
    longDescription:
      "Saber Yamen is a comprehensive multi-vendor e-commerce platform built from scratch. It enables vendors to sell both new and used items through an easy-to-use interface. The platform features advanced search capabilities, secure payment processing, and comprehensive vendor management tools.",
    technologies: ["Flutter", "GetX", "E-commerce APIs", "Payment Gateway", "Multi-vendor"],
    tags: ["E-commerce", "Multi-vendor", "Marketplace", "Payment"],
    country: "Türkiye",
    category: "E-commerce",
    achievement: "20% faster data load through optimised state management",
    links: {
      appStore: "https://apps.apple.com/eg/app/saber/id6759740355",
      playStore: "https://play.google.com/store/apps/details?id=com.elevenstars.saber",
    },
    media: {
      icon: { file: "saber-yamen-icon" },
      plate: "promo",
      asset: {
        file: "saber-yamen-promo",
        width: 288,
        height: 512,
        alt: "Saber Yamen store promo — marketplace listings for cars and property with an Arabic headline",
      },
      screens: [
        {
          file: "saber-yamen-screen-1",
          width: 288,
          height: 512,
          alt: "Saber store screen — welcome screen on a tilted phone, with a map of Yemen",
        },
        {
          file: "saber-yamen-screen-2",
          width: 288,
          height: 512,
          alt: "Saber store screen — marketplace listings for cars and property",
        },
        {
          file: "saber-yamen-screen-3",
          width: 288,
          height: 512,
          alt: "Saber store screen — multi-currency support for the rial and the US dollar",
        },
      ],
    },
  },
  {
    slug: "naas",
    availability: "sign_in",
    title: "NAAS | ناس",
    hideFromKeywords: true,
    description:
      "B2B web platform for fleet repair and car insurance claims, connecting insurers, fleet owners, workshops and parts vendors in one workflow.",
    longDescription:
      "NAAS is MisMar's multi-tenant platform for the whole car repair process: claim registration, workshop assignment, quotations and approvals, through to invoicing and salvage sales. Insurance companies, corporate fleets, workshops and vendors each work in it with their own role-based access, in Arabic or English with right-to-left layouts throughout.",
    technologies: ["Flutter Web", "Provider", "GetIt", "GoRouter", "Dio", "Firebase"],
    tags: ["Insurance", "Fleet", "B2B", "RTL"],
    country: "Saudi Arabia",
    category: "Insurance and fleet repair",
    achievement: "Current role — 20+ user roles on one platform",
    links: {},
    linkStatus: "Sign-in only B2B platform",
    media: {
      icon: { file: "mismar-icon" },
      plate: "promo",
      asset: {
        file: "naas-promo",
        width: 1200,
        height: 1420,
        alt: "NAAS dashboard in a browser window, showing request totals, repair and parts costs and the claims sidebar, in Arabic",
      },
    },
  },
  {
    slug: "dental-dinar",
    availability: "unavailable",
    title: "Dental Dinar",
    description:
      "Arabic-first oral-health companion: a personal care plan, daily brushing reminders, and points for keeping to them.",
    longDescription:
      "Dental Dinar turns a dental care plan into a daily habit loop. Patients get a personalised plan, daily tips, and timed brushing reminders that award points for each completed session, alongside a product area and their own profile. Built Arabic-first with a right-to-left layout throughout, including the reminder scheduling and the rewards screens.",
    technologies: [
      "Flutter",
      "Cubit",
      "Real-time scheduling",
      "Payment Integration",
      "RTL / Arabic",
    ],
    tags: ["Healthcare", "Habit tracking", "Scheduling", "RTL"],
    country: "Türkiye",
    category: "Healthcare",
    achievement: "Built at Eleven Stars on Cubit",
    links: {},
    linkStatus: "Public links unavailable",
    media: {
      icon: { file: "dental-dinar-icon" },
      plate: "promo",
      asset: {
        file: "dental-dinar-promo",
        width: 1200,
        height: 2601,
        alt: "Dental Dinar store promo — home screen with daily care tips and an Arabic headline",
      },
    },
  },
  {
    slug: "freedoc",
    availability: "unavailable",
    title: "FreeDoc",
    description: "Doctor and patient booking for Algeria, in Arabic, French and English.",
    longDescription:
      "FreeDoc splits at the door: you enter as a doctor or as a patient, and the app builds a different product around each. Patients browse doctor profiles with biography, specialism, address and live availability, book an appointment, and get a push notification when a doctor confirms or cancels. The whole interface ships in Arabic, French and English, switchable at runtime.",
    technologies: [
      "Flutter",
      "REST",
      "Push notifications",
      "Google Maps",
      "Localisation (AR/FR/EN)",
    ],
    tags: ["Healthcare", "Booking", "Multi-role", "Localisation"],
    country: "Algeria",
    category: "Healthcare",
    achievement: "Trilingual — Arabic, French and English",
    links: {},
    linkStatus: "Public links unavailable",
    media: {
      icon: { file: "freedoc-icon" },
      plate: "promo",
      asset: {
        file: "freedoc-promo",
        width: 1200,
        height: 2600,
        alt: "FreeDoc store promo — patient home screen with doctor search and specialist categories, under an Arabic headline",
      },
    },
  },
  {
    slug: "opermis",
    availability: "unavailable",
    title: "O'Permis",
    description:
      "Driving-licence booking for Morocco: find a school, reserve a session, and track the paperwork.",
    longDescription:
      "O'Permis connects learner drivers with Moroccan driving schools. Learners browse schools, see session times and prices in dirhams, reserve a slot, and track the documents their licence application needs — national ID copy, photographs — as a checklist. Arabic-first with a right-to-left layout.",
    technologies: ["Flutter", "Booking system", "Payment Integration", "RTL / Arabic"],
    tags: ["Education", "Booking", "Morocco", "RTL"],
    country: "Morocco",
    category: "Education",
    achievement: "Driving-school booking with document tracking",
    links: {},
    linkStatus: "Public links unavailable",
    media: {
      icon: { file: "opermis-icon" },
      plate: "promo",
      asset: {
        file: "opermis-promo",
        width: 288,
        height: 512,
        alt: "O'Permis store promo — new-session booking screen with school, date and time slots",
      },
    },
  },
];

/**
 * Display order, set deliberately rather than by array position.
 *
 * AYCO leads: it is the solo end-to-end build, and putting the private project
 * first says more about capability than the client app with the biggest logo.
 * The rest run newest-and-strongest first, with JS Quest last because it is the
 * web outlier rather than the mobile work the page is about.
 */
const ORDER = [
  "ayco",
  "saad",
  "lpermis",
  "saber-yamen",
  "mutabbib",
  "naas",
  "lpermis-pro",
  "arcit-ai",
  "dental-dinar",
  "freedoc",
  "opermis",
  "js-quest",
] as const;

/** The big panels. Everything else goes to the gallery. */
const FEATURED: readonly string[] = ["ayco", "saad", "lpermis", "saber-yamen", "mutabbib"];

export const orderedProjects = ORDER.map((slug) => {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`ORDER names a project that does not exist: ${slug}`);
  return project;
});

/** The big panels, in ORDER. */
export const featuredProjects = orderedProjects.filter((p) => FEATURED.includes(p.slug));

/** Reviews shown inside a project's details, so the Reviews list skips them. */
export const projectReviewIds: readonly string[] = projects.flatMap((p) =>
  p.reviewId ? [p.reviewId] : [],
);

/** Everything else, as gallery tiles, in ORDER. */
export const galleryProjects = orderedProjects.filter((p) => !FEATURED.includes(p.slug));

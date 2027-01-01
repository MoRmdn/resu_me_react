/**
 * The analytics catalog: every event and every parameter the site may send.
 *
 * This file is the single source of truth. `track()` and `trackAttrs()` take
 * their types from it, so an event or parameter that is not declared here does
 * not compile, and `npm run analytics:docs` generates
 * docs/ANALYTICS-EVENTS.md from it. Read docs/ANALYTICS.md before editing.
 *
 * Nothing in this file reaches the client bundle: runtime code imports only its
 * types. The readable sentence each event sends lives in sentences.ts for that
 * reason, since those few strings do have to ship.
 */

type ParamSpec = {
  /** Display name for the custom definition in GA. */
  label: string;
  /** What the value means, in full. Copied into the GA custom definition. */
  description: string;
  type: "string" | "number";
  /** The closed list of values, when there is one. */
  values?: readonly string[];
  /** Summed in reports, so it is registered as a custom metric. */
  metric?: true;
  /** GA ships a built-in dimension for this name. Do not register it. */
  builtIn?: true;
};

export const PARAMS = {
  theme_choice: {
    label: "Theme choice",
    description:
      "The theme mode the visitor switched to with the nav toggle, which cycles auto → light → dark: auto (the default, follows the system setting), light (Ledger) or dark (Obsidian). Measures whether visitors override the system theme, and which way.",
    type: "string",
    values: ["auto", "light", "dark"],
  },
  target_locale: {
    label: "Target language",
    description:
      "The language explicitly selected by the visitor in the site language switch, for measuring demand for each translation.",
    type: "string",
    values: ["en", "ar"],
  },
  // Sent with every event.
  event_description: {
    label: "Event description",
    description:
      "A readable sentence saying what the visitor did, such as 'Opened details for Lpermis Pro'. Added to every event automatically.",
    type: "string",
  },
  section_id: {
    label: "Section",
    description:
      "The band of the page the event happened in. On the homepage: hero, about, experience, projects, skills, reviews, services or contact. On a case study or service page, the id of that page's band, such as case-study, decisions, included, proof or faq. Also navigation, footer or privacy. Read it with the page path to tell the pages apart.",
    type: "string",
  },

  // Links and navigation.
  link_target: {
    label: "Link target",
    description: "The in-page section or page a navigation link goes to, such as projects.",
    type: "string",
  },
  link_text: {
    label: "Link text",
    description: "The visible label of the link or button that was clicked.",
    type: "string",
    builtIn: true,
  },
  link_url: {
    label: "Link URL",
    description: "The full address of the external page the visitor was sent to.",
    type: "string",
    builtIn: true,
  },
  nav_location: {
    label: "Navigation location",
    description:
      "Which navigation surface held the link that was clicked: the homepage header or its mobile menu (section_rail was the wide-screen rail, removed in the Gulf dusk redesign); the header or breadcrumb of a case study or service page; the homepage Services section; a service or case study page's own links; the footer, skip link, privacy page or consent notice; or the assistant's chat window, whose only navigation link is the one to the privacy page.",
    type: "string",
    values: [
      "header",
      "mobile_menu",
      "section_rail",
      "footer",
      "skip_link",
      "privacy_page",
      "consent_notice",
      "page_header",
      "breadcrumb",
      "services_section",
      "service_page",
      "case_study_page",
      "chat",
    ],
  },
  menu_action: {
    label: "Menu action",
    description: "Whether the navigation menu (the sheet under the homepage header on a phone or tablet) was opened or closed.",
    type: "string",
    values: ["open", "close"],
  },
  landing_hash: {
    label: "Landing anchor",
    description:
      "The in-page anchor the visitor arrived on from outside, such as lpermis, without the hash.",
    type: "string",
  },

  // Attention.
  dwell_seconds: {
    label: "Dwell seconds",
    description:
      "Seconds the visitor stayed stopped on a project, section or experience in one stop. Idle time and hidden tabs are excluded.",
    type: "number",
    metric: true,
  },
  scroll_percent: {
    label: "Scroll percent",
    description: "The scroll depth milestone reached: 25, 50, 75 or 100 percent of the page.",
    type: "number",
  },
  visit_seconds: {
    label: "Visit seconds",
    description:
      "Seconds of active attention across the whole page load, excluding idle time and hidden tabs.",
    type: "number",
    metric: true,
  },
  max_scroll_percent: {
    label: "Max scroll percent",
    description: "The deepest point of the page reached during the page load, as a percentage.",
    type: "number",
  },
  sections_seen: {
    label: "Sections seen",
    description: "How many different page sections the visitor stopped on during the page load.",
    type: "number",
  },
  projects_seen: {
    label: "Projects seen",
    description: "How many different projects were on screen during the page load.",
    type: "number",
  },
  top_project: {
    label: "Top project",
    description: "The project that held the most dwell time during the page load, if any did.",
    type: "string",
  },
  click_count: {
    label: "Click count",
    description: "How many clicks the visitor made during the page load.",
    type: "number",
  },

  // Projects.
  project_slug: {
    label: "Project slug",
    description: "The stable identifier of the project, such as lpermis-pro.",
    type: "string",
  },
  project_title: {
    label: "Project",
    description: "The display name of the project, without its translation or subtitle.",
    type: "string",
  },
  project_placement: {
    label: "Project placement",
    description:
      "Where the project appears: a featured panel or gallery tile on the homepage, its own case study page, a proof card on a service page, or a related case study card at the end of another case study. explorer is historical: the work explorer that briefly replaced the panels and tiles in December 2026.",
    type: "string",
    values: ["explorer", "featured", "gallery", "case_study", "service_page", "related"],
  },
  project_category: {
    label: "Project category",
    description: "The project's market category, such as Healthcare.",
    type: "string",
  },
  project_country: {
    label: "Project country",
    description: "The country the project was built for.",
    type: "string",
  },
  toggle_action: {
    label: "Toggle action",
    description:
      "Whether a project or experience panel, a disclosure, a question on a service page, or the assistant's chat window was opened or closed.",
    type: "string",
    values: ["open", "close"],
  },
  toggle_method: {
    label: "Toggle method",
    description:
      "The control the visitor used to open or close a panel, the mobile menu or the assistant's chat window. launcher is the Ask the assistant button in the corner of the page.",
    type: "string",
    values: [
      "tile",
      "panel",
      "close_button",
      "escape",
      "list_row",
      "timeline_bar",
      "arrow_keys",
      "menu_button",
      "backdrop",
      "link",
      "launcher",
    ],
  },
  link_type: {
    label: "Project link type",
    description: "Which listing of the project was opened.",
    type: "string",
    values: ["website", "source", "app_store", "play_store"],
  },

  // Experience.
  experience_slug: {
    label: "Experience slug",
    description: "The stable identifier of the role, such as mismar.",
    type: "string",
  },
  experience_company: {
    label: "Experience company",
    description: "The company of the role, without its translation.",
    type: "string",
  },

  // Reviews.
  review_ref: {
    label: "Review reference",
    description:
      "An opaque hash of the review's id. The id contains the reviewer's first name, so it is never sent itself.",
    type: "string",
  },
  platform_id: {
    label: "Review platform",
    description: "The marketplace the review or review score came from, such as upwork; all when the review filter is set back to every marketplace.",
    type: "string",
  },
  platform_label: {
    label: "Review platform name",
    description: "The display name of the marketplace, such as Upwork.",
    type: "string",
  },
  review_count: {
    label: "Review count",
    description: "How many reviews the platform's score summarises.",
    type: "number",
  },
  pause_state: {
    label: "Playback state",
    description:
      "The state a moving element was switched to: the review wall, or a case study's walkthrough film.",
    type: "string",
    values: ["paused", "playing"],
  },
  language_state: {
    label: "Review language",
    description: "The language the review wall was switched to on a phone.",
    type: "string",
    values: ["original", "translation"],
  },
  map_filter: {
    label: "Client map filter",
    description: "The platform the client map is filtered to, or all.",
    type: "string",
  },
  country_id: {
    label: "Client country code",
    description: "The code of the client country that was looked at.",
    type: "string",
  },
  country_name: {
    label: "Client country",
    description: "The name of the client country that was looked at.",
    type: "string",
  },
  view_trigger: {
    label: "Country view trigger",
    description: "How the country was looked at: by resting on it, or by clicking its row.",
    type: "string",
    values: ["hover", "click"],
  },

  // Conversions.
  channel_id: {
    label: "Contact channel",
    description: "The contact channel the visitor chose, such as whatsapp.",
    type: "string",
  },
  channel_label: {
    label: "Contact channel name",
    description: "The display name of the contact channel, such as WhatsApp.",
    type: "string",
  },
  channel_placement: {
    label: "Contact placement",
    description:
      "Where the contact link was clicked: the homepage hero (the brief's send button), its header (nav: the WhatsApp button that stays on screen while the page scrolls), its Services section (the main call to action, an offer's Ask about this, or a way of working), the link that closes its Projects section or its Reviews section, or its Contact grid; the header of a case study or service page; the body of a case study or service page; or the assistant's chat window (chat), from the message the assistant wrote for the visitor, the WhatsApp link in the chat header, or the link under a failed reply. Hero against nav shows whether visitors reach out before reading or after; services and service pages show whether reading the offers moves a visitor to get in touch, and service_id says which offer; projects and reviews show whether the work or the client reviews were what convinced them.",
    type: "string",
    values: ["hero", "nav", "services", "projects", "reviews", "contact_grid", "page_header", "case_study", "service_page", "chat"],
  },
  service_id: {
    label: "Service",
    description:
      "Which service the visitor acted on, in the Services section or on a service page. Apps: new_app, existing_app, store_release, firebase, payments, arabic_offline, ui_ux, maintenance, code_review. Web: website, web, company_system, hosting, seo, speed. By kind of app: booking_app, healthcare_app, education_app. hard_parts was the combined payments, Arabic and offline offer before it was split. Shows which kind of work brings enquiries, so the offers can be reordered or rewritten by demand.",
    type: "string",
    values: [
      "new_app",
      "existing_app",
      "store_release",
      "firebase",
      "payments",
      "arabic_offline",
      "ui_ux",
      "maintenance",
      "code_review",
      "website",
      "web",
      "company_system",
      "hosting",
      "seo",
      "speed",
      "booking_app",
      "healthcare_app",
      "education_app",
      "hard_parts",
    ],
  },
  social_label: {
    label: "Social profile",
    description: "The social profile that was opened, such as LinkedIn.",
    type: "string",
  },
  file_name: {
    label: "File name",
    description: "The name of the file that was downloaded.",
    type: "string",
    builtIn: true,
  },

  // Safety net.
  element_tag: {
    label: "Element tag",
    description: "The HTML tag of the element that was clicked, such as img or p.",
    type: "string",
  },
  element_text: {
    label: "Element text",
    description:
      "The first words of the element that was clicked. Always empty inside a review card, so reviewer names are never sent.",
    type: "string",
  },
  char_count: {
    label: "Copied characters",
    description: "How many characters were copied. The copied text itself is never sent.",
    type: "number",
  },

  // Health.
  metric_name: {
    label: "Web vital",
    description: "The Core Web Vital that was measured: LCP, INP, CLS, FCP or TTFB.",
    type: "string",
  },
  metric_value: {
    label: "Web vital value",
    description: "The measured value, in milliseconds. CLS is multiplied by 1000.",
    type: "number",
  },
  metric_rating: {
    label: "Web vital rating",
    description: "Google's rating of the measured value.",
    type: "string",
    values: ["good", "needs-improvement", "poor"],
  },
  error_message: {
    label: "Error message",
    description:
      "The message of the JavaScript error, cut to 100 characters. On chat_error it is one of four fixed codes for why the assistant could not reply: busy (rate limited or overloaded), too_long (the chat hit its length limit), refusal (the model declined) or generic (anything else, such as the backend being unreachable or a bad key).",
    type: "string",
  },
  error_source: {
    label: "Error source",
    description: "The script and line the JavaScript error came from.",
    type: "string",
  },

  // Consent.
  consent_decision: {
    label: "Consent decision",
    description: "What the visitor chose. A decline is the last event that load sends.",
    type: "string",
    values: ["accepted", "declined"],
  },
  consent_source: {
    label: "Consent source",
    description: "Where the choice was made: the regional notice or the privacy page.",
    type: "string",
    values: ["notice", "privacy_page"],
  },
} as const satisfies Record<string, ParamSpec>;

export type ParamName = keyof typeof PARAMS;

type EventSpec = {
  group: string;
  /** What the event means and why it exists, in full. */
  description: string;
  /** The exact moment it fires. */
  trigger: string;
  params: readonly ParamName[];
  optional?: readonly ParamName[];
  /** Mark as a key event in GA: this is what the site is for. */
  keyEvent?: true;
};

const PROJECT = [
  "project_slug",
  "project_title",
  "project_placement",
  "project_category",
  "project_country",
] as const;

const EXPERIENCE = ["experience_slug", "experience_company"] as const;

export const EVENTS = {
  nav_link_click: {
    group: "Navigation",
    description: "Shows which parts of the page visitors jump to deliberately.",
    trigger:
      "A click on a link in the header, mobile menu, footer, skip link, privacy page, consent notice or the assistant's chat window.",
    params: ["link_target", "link_text", "nav_location"],
  },
  nav_menu_toggle: {
    group: "Navigation",
    description: "Shows how often visitors open the section menu, and how they leave it.",
    trigger: "The homepage header's section menu opening or closing.",
    params: ["menu_action", "toggle_method"],
  },
  deep_link_landing: {
    group: "Navigation",
    description: "Shows which project or section outside links send visitors straight to.",
    trigger: "A page load whose address carries an in-page anchor.",
    params: ["landing_hash"],
  },

  section_view: {
    group: "Attention",
    description: "Counts how many visitors reach each section and actually pause on it.",
    trigger: "A section holding the middle of the screen for one second, once per page load.",
    params: ["section_id"],
  },
  section_dwell: {
    group: "Attention",
    description: "Measures how long each section holds attention.",
    trigger: "A stop of two seconds or more on a section ending, or the tab being hidden.",
    params: ["section_id", "dwell_seconds"],
  },
  scroll_depth: {
    group: "Attention",
    description: "Shows how far down the page visitors get. GA's own event only reports 90%.",
    trigger: "The visitor first passing 25, 50, 75 and 100 percent of the page.",
    params: ["scroll_percent"],
  },
  visit_summary: {
    group: "Attention",
    description: "One line describing the whole page load, for comparing engaged and quick visits.",
    trigger: "The page being closed or navigated away from.",
    params: [
      "visit_seconds",
      "max_scroll_percent",
      "sections_seen",
      "projects_seen",
      "click_count",
    ],
    optional: ["top_project"],
  },

  project_impression: {
    group: "Projects",
    description: "Counts how many visitors saw each project. The base for its interest rate.",
    trigger: "A project staying at least half visible for one second, once per page load.",
    params: PROJECT,
  },
  project_dwell: {
    group: "Projects",
    description: "The main interest signal: how long visitors stay stopped on each project.",
    trigger:
      "A stop of two seconds or more on a project panel or open detail plane ending, or the tab being hidden.",
    params: [...PROJECT, "dwell_seconds"],
  },
  project_hover: {
    group: "Projects",
    description:
      "Interest in closed gallery tiles, which share the screen too closely for dwell time to separate them.",
    trigger: "A mouse resting on a closed gallery tile for one second, once per project.",
    params: PROJECT,
  },
  project_toggle: {
    group: "Projects",
    description: "A deliberate request for more detail about a project.",
    trigger: "A featured panel's details or a gallery tile's detail plane opening or closing.",
    params: [...PROJECT, "toggle_action", "toggle_method"],
  },
  project_link_click: {
    group: "Projects",
    description: "The strongest project signal: the visitor left to see the real thing.",
    trigger: "A click on a project's website, source, App Store or Play Store link.",
    params: [...PROJECT, "link_type", "link_text", "link_url"],
  },
  project_screens_swipe: {
    group: "Projects",
    description: "Shows phone visitors exploring a project's screenshots.",
    trigger: "A project's screenshot strip being swiped sideways, once per project.",
    params: PROJECT,
  },
  project_film_toggle: {
    group: "Projects",
    description:
      "Shows a visitor stopping a case study's walkthrough film to read a frame, or starting it again. A pause is a sign the screens are being studied, not skimmed.",
    trigger: "A click on the play or pause button under a case study's walkthrough film.",
    params: [...PROJECT, "pause_state"],
  },
  case_study_click: {
    group: "Projects",
    description:
      "A visitor asking for the whole story of a project. project_placement says where the link was: a homepage panel or tile, a service page's proof, or another case study.",
    trigger:
      "A click on a link to a project's case study page, from a featured panel, a gallery detail plane, a service page or another case study.",
    params: [...PROJECT, "link_text"],
  },

  experience_toggle: {
    group: "Experience",
    description: "Shows which roles visitors want to read about.",
    trigger: "A role opening or closing from its row, its timeline bar or the arrow keys.",
    params: [...EXPERIENCE, "toggle_action", "toggle_method"],
  },
  experience_dwell: {
    group: "Experience",
    description: "Measures how long each open role holds attention.",
    trigger: "A stop of two seconds or more on an open role ending, or the tab being hidden.",
    params: [...EXPERIENCE, "dwell_seconds"],
  },

  about_link_click: {
    group: "About",
    description: "Shows interest in the live course linked from the About section.",
    trigger: "A click on the link under Built with it.",
    params: ["link_text", "link_url"],
  },

  theme_toggle: {
    group: "Navigation",
    description: "Shows how many visitors override the automatic theme, and whether they pick light or dark.",
    trigger: "A click on the theme toggle in the nav.",
    params: ["theme_choice"],
  },
  language_switch: {
    group: "Navigation",
    description: "Measures visitors explicitly changing the portfolio language.",
    trigger: "Clicking the English or Arabic language link.",
    params: ["target_locale"],
  },
  reviews_expand: {
    group: "Reviews",
    description: "Measures visitors opening or closing the remaining client reviews.",
    trigger: "Activating the Show more or Show fewer reviews disclosure.",
    params: ["toggle_action"],
  },
  review_original_toggle: {
    group: "Reviews",
    description:
      "Measures visitors opening or closing the original wording of a translated review without collecting its text or author.",
    trigger: "Activating a review original-text disclosure.",
    params: ["toggle_action"],
  },
  review_platform_click: {
    group: "Reviews",
    description:
      "Shows visitors checking a score at its source, which is a sign of serious intent.",
    trigger: "A click on a marketplace's score cell.",
    params: ["platform_id", "platform_label", "review_count"],
  },
  review_filter: {
    group: "Reviews",
    description:
      "Shows which marketplace's word visitors want to read before trusting the work, and whether they narrow the reviews at all.",
    trigger: "A click on a marketplace chip over the homepage review cards, or on All (platform_id all).",
    params: ["platform_id"],
  },
  review_hover: {
    group: "Reviews",
    description:
      "Shows reviews being read. Only the review reference hash and platform are collected.",
    trigger: "A mouse resting on a review card for 1.5 seconds, once per review.",
    params: ["review_ref", "platform_id"],
  },
  review_wall_pause_toggle: {
    group: "Reviews",
    description: "Shows visitors stopping the moving wall to read it.",
    trigger: "A click on the review wall's pause or play button.",
    params: ["pause_state"],
  },
  review_language_toggle: {
    group: "Reviews",
    description: "Shows how many phone visitors want the original Arabic reviews.",
    trigger: "A click on the review wall's language button.",
    params: ["language_state"],
  },
  client_map_filter: {
    group: "Reviews",
    description: "Shows which marketplace visitors want to see client countries for.",
    trigger: "A click on a platform filter above the client map.",
    params: ["map_filter"],
  },
  client_map_country_view: {
    group: "Reviews",
    description: "Shows which client countries visitors look for, often their own.",
    trigger:
      "A pointer or keyboard focus resting on a country for 0.6 seconds once per country, or any click on its row.",
    params: ["country_id", "country_name", "map_filter", "view_trigger"],
  },

  contact_channel_click: {
    group: "Conversions",
    description: "A visitor reaching out. This is the main goal of the site.",
    trigger:
      "A click on a contact channel in the Contact grid, or on WhatsApp in the hero (the brief's send button, with the chosen need as service_id), the homepage header, the Services section, the header or body of a case study or service page, or the assistant's chat window.",
    params: ["channel_id", "channel_label", "channel_placement"],
    optional: ["service_id"],
    keyEvent: true,
  },
  brief_option_select: {
    group: "Conversions",
    description:
      "Shows what visitors came to have built before they write: which need they tap in the hero brief (sent as service_id) and where it should run, and how often a brief is shaped but never sent.",
    trigger:
      "A tap on one of the hero brief's options: a need (A new app, Fix my app, Web dashboard, A hard feature) or a platform (Mobile, Web, Both). link_text is the option's English label on both languages.",
    params: ["link_text"],
    optional: ["service_id"],
  },
  chat_toggle: {
    group: "Assistant",
    description:
      "Shows how many visitors open the AI assistant's chat window, and how they leave it. Compared with contact_channel_click from the chat placement, it says whether the assistant earns its place on the page.",
    trigger:
      "The Ask the assistant button opening the chat window, or its close button or the Escape key closing it.",
    params: ["toggle_action", "toggle_method"],
  },
  chat_message_send: {
    group: "Assistant",
    description:
      "A visitor talking to the AI assistant. Never carries what they wrote: link_text is the label of the control that sent the message, which is the Send button for a typed message and the opener's own wording for one of the ready-made openers. The number of these events in a visit is the length of the conversation. Shows whether visitors who open the chat use it, and which opener starts the most conversations.",
    trigger:
      "The visitor sending a chat message with the Send button, the Enter key, or a click on a suggested opener.",
    params: ["link_text"],
  },
  chat_handoff_offer: {
    group: "Assistant",
    description:
      "The assistant showing the visitor a WhatsApp message to Mohamed written from their conversation. The step between chatting and contact_channel_click from the chat placement: the gap between the two is visitors who were offered the handover and did not take it.",
    trigger: "A reply from the assistant arriving with a handover message attached.",
    params: [],
  },
  chat_error: {
    group: "Assistant",
    description:
      "The assistant failing to answer a visitor. Every one is a visitor who asked something and got an apology, so a rise here means the backend, the key or the model's limits need attention.",
    trigger: "A chat reply ending in an error instead of an answer.",
    params: ["error_message"],
  },
  service_proof_click: {
    group: "Conversions",
    description:
      "Shows a visitor checking the evidence behind an offer before getting in touch: which offer they were weighing, and which project or role they went to see.",
    trigger:
      "A click on a project or role named under Seen in on a Services offer, or in the proof list of a service page.",
    params: ["service_id", "link_target", "link_text"],
  },
  service_page_click: {
    group: "Conversions",
    description:
      "Shows which services visitors want to read about in full before getting in touch, and which surface sent them there.",
    trigger:
      "A click on a link to a service page from the homepage Services section, the services index, a case study or another service page.",
    params: ["service_id", "link_text", "nav_location"],
  },
  faq_toggle: {
    group: "Conversions",
    description:
      "Shows the questions that stand between a visitor and getting in touch. link_text is the question as written on the page, never anything the visitor typed.",
    trigger: "Opening or closing a question in the homepage Questions section, or in a service page's FAQ (with that page's service_id).",
    params: ["link_text", "toggle_action"],
    optional: ["service_id"],
  },
  contact_email_copy: {
    group: "Conversions",
    description: "A visitor taking the email address by hand, which counts as reaching out.",
    trigger: "A click on the Copy address button.",
    params: ["channel_id"],
    keyEvent: true,
  },
  resume_download: {
    group: "Conversions",
    description: "A recruiter or client taking the CV away. A strong hiring signal.",
    trigger: "A click on Download CV.",
    params: ["file_name"],
    keyEvent: true,
  },
  social_profile_click: {
    group: "Conversions",
    description: "A visitor checking a public profile before reaching out.",
    trigger: "A click on the GitHub, LinkedIn or X link in the Contact section.",
    params: ["social_label", "link_url"],
  },

  ui_click: {
    group: "Safety net",
    description:
      "A control with no named event. Every one of these is a gap to fix: give the control an event.",
    trigger: "A click on a link or button with no data-track attribute.",
    params: ["element_tag", "element_text"],
  },
  content_click: {
    group: "Safety net",
    description:
      "A click on something that is not a control, which shows what visitors expect to work.",
    trigger: "A click anywhere that is not a link or button.",
    params: ["element_tag", "element_text"],
    optional: PROJECT,
  },
  text_copy: {
    group: "Safety net",
    description: "A visitor copying text, such as an application id. Only the length is sent.",
    trigger: "The browser's copy event on selected page text.",
    params: ["char_count"],
    optional: PROJECT,
  },

  web_vital: {
    group: "Health",
    description: "Real visitors' page speed, which tells us if the site or a change got slower.",
    trigger: "The browser reporting a final Core Web Vital, usually as the page is hidden.",
    params: ["metric_name", "metric_value", "metric_rating"],
  },
  client_error: {
    group: "Health",
    description: "A JavaScript error a real visitor hit, so breakage is seen and not guessed at.",
    trigger: "An uncaught error from this site's own scripts, at most five per page load.",
    params: ["error_message", "error_source"],
  },
  consent_choice: {
    group: "Health",
    description: "Shows how visitors answer the notice, which explains gaps in European data.",
    trigger: "A click on Accept or Decline, on the notice or the privacy page.",
    params: ["consent_decision", "consent_source"],
  },
} as const satisfies Record<string, EventSpec>;

export type EventName = keyof typeof EVENTS;

/**
 * Visitor-level facts, set once per load. Deliberately coarse: each one splits
 * visitors into a handful of groups, so none of them can identify a person.
 */
export const USER_PROPERTIES = {
  input_type: {
    label: "Input type",
    description: "Whether the main pointer is a finger or a mouse: touch or mouse.",
  },
  reduced_motion: {
    label: "Reduced motion",
    description: "Whether the visitor asks for reduced motion: reduce or no_preference.",
  },
  color_scheme: {
    label: "Colour scheme",
    description: "The visitor's system colour scheme: dark or light.",
  },
  connection_type: {
    label: "Connection type",
    description: "The browser's estimate of connection speed: 4g, 3g, 2g, slow-2g or unknown.",
  },
} as const satisfies Record<string, { label: string; description: string }>;

export type UserProperty = keyof typeof USER_PROPERTIES;

type ParamValue<P extends ParamName> = (typeof PARAMS)[P] extends {
  values: readonly (infer V)[];
}
  ? V
  : (typeof PARAMS)[P]["type"] extends "number"
    ? number
    : string;

type Required<E extends EventName> = (typeof EVENTS)[E]["params"][number];
type Optional<E extends EventName> = (typeof EVENTS)[E] extends {
  optional: readonly (infer O extends ParamName)[];
}
  ? O
  : never;

/** The parameters event `E` must carry. An undeclared one does not compile. */
export type EventParams<E extends EventName> = { [P in Required<E>]: ParamValue<P> } & {
  [P in Optional<E>]?: ParamValue<P>;
};

export type ProjectPlacement = ParamValue<"project_placement">;
export type ProjectParams = EventParams<"project_impression">;
export type ExperienceParams =
  EventParams<"experience_dwell"> extends infer T ? Omit<T, "dwell_seconds"> : never;
export type NavLocation = ParamValue<"nav_location">;

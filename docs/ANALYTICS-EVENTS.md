# Analytics events

Generated from `lib/analytics/catalog.ts` by `npm run analytics:docs`. **Do not
edit by hand.** CI fails if this file is stale. The rules are in
[ANALYTICS.md](ANALYTICS.md).

Every event also carries `event_description` and `section_id`.

## Navigation

### `nav_link_click`

Shows which parts of the page visitors jump to deliberately.

- **Fires on:** A click on a link in the header, mobile menu, footer, skip link, privacy page, consent notice or the assistant's chat window.
- **Sentence:** Clicked {link_text} in the {nav_location}
- **Params:** `link_target`, `link_text`, `nav_location`

### `nav_menu_toggle`

Shows how often visitors open the section menu, and how they leave it.

- **Fires on:** The homepage header's section menu opening or closing.
- **Sentence:** Section menu: {menu_action} via {toggle_method}
- **Params:** `menu_action`, `toggle_method`

### `deep_link_landing`

Shows which project or section outside links send visitors straight to.

- **Fires on:** A page load whose address carries an in-page anchor.
- **Sentence:** Arrived directly on #{landing_hash}
- **Params:** `landing_hash`

### `theme_toggle`

Shows how many visitors override the automatic theme, and whether they pick light or dark.

- **Fires on:** A click on the theme toggle in the nav.
- **Sentence:** Switched the theme to {theme_choice}
- **Params:** `theme_choice`

### `language_switch`

Measures visitors explicitly changing the portfolio language.

- **Fires on:** Clicking the English or Arabic language link.
- **Sentence:** Switched the portfolio to {target_locale}
- **Params:** `target_locale`

## Attention

### `section_view`

Counts how many visitors reach each section and actually pause on it.

- **Fires on:** A section holding the middle of the screen for one second, once per page load.
- **Sentence:** Stopped on the {section_id} section
- **Params:** `section_id`

### `section_dwell`

Measures how long each section holds attention.

- **Fires on:** A stop of two seconds or more on a section ending, or the tab being hidden.
- **Sentence:** Spent {dwell_seconds}s on the {section_id} section
- **Params:** `section_id`, `dwell_seconds`

### `scroll_depth`

Shows how far down the page visitors get. GA's own event only reports 90%.

- **Fires on:** The visitor first passing 25, 50, 75 and 100 percent of the page.
- **Sentence:** Scrolled {scroll_percent}% of the page
- **Params:** `scroll_percent`

### `visit_summary`

One line describing the whole page load, for comparing engaged and quick visits.

- **Fires on:** The page being closed or navigated away from.
- **Sentence:** Visit: {visit_seconds}s active, {max_scroll_percent}% scrolled, {click_count} clicks
- **Params:** `visit_seconds`, `max_scroll_percent`, `sections_seen`, `projects_seen`, `click_count`
- **Optional:** `top_project`

## Projects

### `project_impression`

Counts how many visitors saw each project. The base for its interest rate.

- **Fires on:** A project staying at least half visible for one second, once per page load.
- **Sentence:** Saw project {project_title}
- **Params:** `project_slug`, `project_title`, `project_placement`, `project_category`, `project_country`

### `project_dwell`

The main interest signal: how long visitors stay stopped on each project.

- **Fires on:** A stop of two seconds or more on a project panel or open detail plane ending, or the tab being hidden.
- **Sentence:** Spent {dwell_seconds}s on project {project_title}
- **Params:** `project_slug`, `project_title`, `project_placement`, `project_category`, `project_country`, `dwell_seconds`

### `project_hover`

Interest in closed gallery tiles, which share the screen too closely for dwell time to separate them.

- **Fires on:** A mouse resting on a closed gallery tile for one second, once per project.
- **Sentence:** Rested on gallery tile {project_title}
- **Params:** `project_slug`, `project_title`, `project_placement`, `project_category`, `project_country`

### `project_toggle`

A deliberate request for more detail about a project.

- **Fires on:** A featured panel's details or a gallery tile's detail plane opening or closing.
- **Sentence:** {toggle_action} details for {project_title} via {toggle_method}
- **Params:** `project_slug`, `project_title`, `project_placement`, `project_category`, `project_country`, `toggle_action`, `toggle_method`

### `project_link_click`

The strongest project signal: the visitor left to see the real thing.

- **Fires on:** A click on a project's website, source, App Store or Play Store link.
- **Sentence:** Opened {link_type} for {project_title}
- **Params:** `project_slug`, `project_title`, `project_placement`, `project_category`, `project_country`, `link_type`, `link_text`, `link_url`

### `project_screens_swipe`

Shows phone visitors exploring a project's screenshots.

- **Fires on:** A project's screenshot strip being swiped sideways, once per project.
- **Sentence:** Swiped the screenshots of {project_title}
- **Params:** `project_slug`, `project_title`, `project_placement`, `project_category`, `project_country`

### `project_film_toggle`

Shows a visitor stopping a case study's walkthrough film to read a frame, or starting it again. A pause is a sign the screens are being studied, not skimmed.

- **Fires on:** A click on the play or pause button under a case study's walkthrough film.
- **Sentence:** Walkthrough film for {project_title} switched to {pause_state}
- **Params:** `project_slug`, `project_title`, `project_placement`, `project_category`, `project_country`, `pause_state`

### `case_study_click`

A visitor asking for the whole story of a project. project_placement says where the link was: a homepage panel or tile, a service page's proof, or another case study.

- **Fires on:** A click on a link to a project's case study page, from a featured panel, a gallery detail plane, a service page or another case study.
- **Sentence:** Opened the case study for {project_title} from the {project_placement}
- **Params:** `project_slug`, `project_title`, `project_placement`, `project_category`, `project_country`, `link_text`

## Experience

### `experience_toggle`

Shows which roles visitors want to read about.

- **Fires on:** A role opening or closing from its row, its timeline bar or the arrow keys.
- **Sentence:** {toggle_action} role at {experience_company} via {toggle_method}
- **Params:** `experience_slug`, `experience_company`, `toggle_action`, `toggle_method`

### `experience_dwell`

Measures how long each open role holds attention.

- **Fires on:** A stop of two seconds or more on an open role ending, or the tab being hidden.
- **Sentence:** Spent {dwell_seconds}s on the role at {experience_company}
- **Params:** `experience_slug`, `experience_company`, `dwell_seconds`

## About

### `about_link_click`

Shows interest in the live course linked from the About section.

- **Fires on:** A click on the link under Built with it.
- **Sentence:** Opened {link_text} from the About section
- **Params:** `link_text`, `link_url`

## Reviews

### `reviews_expand`

Measures visitors opening or closing the remaining client reviews.

- **Fires on:** Activating the Show more or Show fewer reviews disclosure.
- **Sentence:** {toggle_action} the additional reviews
- **Params:** `toggle_action`

### `review_original_toggle`

Measures visitors opening or closing the original wording of a translated review without collecting its text or author.

- **Fires on:** Activating a review original-text disclosure.
- **Sentence:** {toggle_action} the original review wording
- **Params:** `toggle_action`

### `review_platform_click`

Shows visitors checking a score at its source, which is a sign of serious intent.

- **Fires on:** A click on a marketplace's score cell.
- **Sentence:** Opened {platform_label} reviews ({review_count})
- **Params:** `platform_id`, `platform_label`, `review_count`

### `review_filter`

Shows which marketplace's word visitors want to read before trusting the work, and whether they narrow the reviews at all.

- **Fires on:** A click on a marketplace chip over the homepage review cards, or on All (platform_id all).
- **Sentence:** Filtered the reviews to {platform_id}
- **Params:** `platform_id`

### `review_hover`

Shows reviews being read. Only the review reference hash and platform are collected.

- **Fires on:** A mouse resting on a review card for 1.5 seconds, once per review.
- **Sentence:** Read a {platform_id} review
- **Params:** `review_ref`, `platform_id`

### `review_wall_pause_toggle`

Shows visitors stopping the moving wall to read it.

- **Fires on:** A click on the review wall's pause or play button.
- **Sentence:** Review wall switched to {pause_state}
- **Params:** `pause_state`

### `review_language_toggle`

Shows how many phone visitors want the original Arabic reviews.

- **Fires on:** A click on the review wall's language button.
- **Sentence:** Review wall switched to {language_state}
- **Params:** `language_state`

### `client_map_filter`

Shows which marketplace visitors want to see client countries for.

- **Fires on:** A click on a platform filter above the client map.
- **Sentence:** Filtered the client map to {map_filter}
- **Params:** `map_filter`

### `client_map_country_view`

Shows which client countries visitors look for, often their own.

- **Fires on:** A pointer or keyboard focus resting on a country for 0.6 seconds once per country, or any click on its row.
- **Sentence:** Looked at {country_name} on the client map
- **Params:** `country_id`, `country_name`, `map_filter`, `view_trigger`

## Conversions

### `contact_channel_click` (key event)

A visitor reaching out. This is the main goal of the site.

- **Fires on:** A click on a contact channel in the Contact grid, or on WhatsApp in the hero (the brief's send button, with the chosen need as service_id), the homepage header, the Services section, the header or body of a case study or service page, or the assistant's chat window.
- **Sentence:** Reached out via {channel_label} from the {channel_placement}
- **Params:** `channel_id`, `channel_label`, `channel_placement`
- **Optional:** `service_id`

### `brief_option_select`

Shows what visitors came to have built before they write: which need they tap in the hero brief (sent as service_id) and where it should run, and how often a brief is shaped but never sent.

- **Fires on:** A tap on one of the hero brief's options: a need (A new app, Fix my app, Web dashboard, A hard feature) or a platform (Mobile, Web, Both). link_text is the option's English label on both languages.
- **Sentence:** Picked {link_text} in the hero brief
- **Params:** `link_text`
- **Optional:** `service_id`

### `service_proof_click`

Shows a visitor checking the evidence behind an offer before getting in touch: which offer they were weighing, and which project or role they went to see.

- **Fires on:** A click on a project or role named under Seen in on a Services offer, or in the proof list of a service page.
- **Sentence:** Went to {link_text} from the {service_id} offer
- **Params:** `service_id`, `link_target`, `link_text`

### `service_page_click`

Shows which services visitors want to read about in full before getting in touch, and which surface sent them there.

- **Fires on:** A click on a link to a service page from the homepage Services section, the services index, a case study or another service page.
- **Sentence:** Opened the {service_id} service page from the {nav_location}
- **Params:** `service_id`, `link_text`, `nav_location`

### `faq_toggle`

Shows the questions that stand between a visitor and getting in touch. link_text is the question as written on the page, never anything the visitor typed.

- **Fires on:** Opening or closing a question in the homepage Questions section, or in a service page's FAQ (with that page's service_id).
- **Sentence:** {toggle_action} the question: {link_text}
- **Params:** `link_text`, `toggle_action`
- **Optional:** `service_id`

### `contact_email_copy` (key event)

A visitor taking the email address by hand, which counts as reaching out.

- **Fires on:** A click on the Copy address button.
- **Sentence:** Copied the email address
- **Params:** `channel_id`

### `resume_download` (key event)

A recruiter or client taking the CV away. A strong hiring signal.

- **Fires on:** A click on Download CV.
- **Sentence:** Downloaded the CV ({file_name})
- **Params:** `file_name`

### `social_profile_click`

A visitor checking a public profile before reaching out.

- **Fires on:** A click on the GitHub, LinkedIn or X link in the Contact section.
- **Sentence:** Opened the {social_label} profile
- **Params:** `social_label`, `link_url`

## Assistant

### `chat_toggle`

Shows how many visitors open the AI assistant's chat window, and how they leave it. Compared with contact_channel_click from the chat placement, it says whether the assistant earns its place on the page.

- **Fires on:** The Ask the assistant button opening the chat window, or its close button or the Escape key closing it.
- **Sentence:** {toggle_action} the assistant chat via {toggle_method}
- **Params:** `toggle_action`, `toggle_method`

### `chat_message_send`

A visitor talking to the AI assistant. Never carries what they wrote: link_text is the label of the control that sent the message, which is the Send button for a typed message and the opener's own wording for one of the ready-made openers. The number of these events in a visit is the length of the conversation. Shows whether visitors who open the chat use it, and which opener starts the most conversations.

- **Fires on:** The visitor sending a chat message with the Send button, the Enter key, or a click on a suggested opener.
- **Sentence:** Sent the assistant a chat message with {link_text}
- **Params:** `link_text`

### `chat_handoff_offer`

The assistant showing the visitor a WhatsApp message to Mohamed written from their conversation. The step between chatting and contact_channel_click from the chat placement: the gap between the two is visitors who were offered the handover and did not take it.

- **Fires on:** A reply from the assistant arriving with a handover message attached.
- **Sentence:** The assistant offered the WhatsApp handover
- **Params:** None

### `chat_error`

The assistant failing to answer a visitor. Every one is a visitor who asked something and got an apology, so a rise here means the backend, the key or the model's limits need attention.

- **Fires on:** A chat reply ending in an error instead of an answer.
- **Sentence:** The assistant failed to reply: {error_message}
- **Params:** `error_message`

## Safety net

### `ui_click`

A control with no named event. Every one of these is a gap to fix: give the control an event.

- **Fires on:** A click on a link or button with no data-track attribute.
- **Sentence:** Clicked an untagged control: {element_text}
- **Params:** `element_tag`, `element_text`

### `content_click`

A click on something that is not a control, which shows what visitors expect to work.

- **Fires on:** A click anywhere that is not a link or button.
- **Sentence:** Clicked non-interactive {element_tag}: {element_text}
- **Params:** `element_tag`, `element_text`
- **Optional:** `project_slug`, `project_title`, `project_placement`, `project_category`, `project_country`

### `text_copy`

A visitor copying text, such as an application id. Only the length is sent.

- **Fires on:** The browser's copy event on selected page text.
- **Sentence:** Copied {char_count} characters of page text
- **Params:** `char_count`
- **Optional:** `project_slug`, `project_title`, `project_placement`, `project_category`, `project_country`

## Health

### `web_vital`

Real visitors' page speed, which tells us if the site or a change got slower.

- **Fires on:** The browser reporting a final Core Web Vital, usually as the page is hidden.
- **Sentence:** {metric_name} was {metric_value} ({metric_rating})
- **Params:** `metric_name`, `metric_value`, `metric_rating`

### `client_error`

A JavaScript error a real visitor hit, so breakage is seen and not guessed at.

- **Fires on:** An uncaught error from this site's own scripts, at most five per page load.
- **Sentence:** Script error: {error_message}
- **Params:** `error_message`, `error_source`

### `consent_choice`

Shows how visitors answer the notice, which explains gaps in European data.

- **Fires on:** A click on Accept or Decline, on the notice or the privacy page.
- **Sentence:** {consent_decision} analytics on the {consent_source}
- **Params:** `consent_decision`, `consent_source`

## Parameters

| Parameter | Type | Values | Description |
|---|---|---|---|
| `theme_choice` | string | auto, light, dark | The theme mode the visitor switched to with the nav toggle, which cycles auto → light → dark: auto (the default, follows the system setting), light (Ledger) or dark (Obsidian). Measures whether visitors override the system theme, and which way. |
| `target_locale` | string | en, ar | The language explicitly selected by the visitor in the site language switch, for measuring demand for each translation. |
| `event_description` | string |  | A readable sentence saying what the visitor did, such as 'Opened details for Lpermis Pro'. Added to every event automatically. |
| `section_id` | string |  | The band of the page the event happened in. On the homepage: hero, about, experience, projects, skills, reviews, services or contact. On a case study or service page, the id of that page's band, such as case-study, decisions, included, proof or faq. Also navigation, footer or privacy. Read it with the page path to tell the pages apart. |
| `link_target` | string |  | The in-page section or page a navigation link goes to, such as projects. |
| `link_text` | string |  | The visible label of the link or button that was clicked. |
| `link_url` | string |  | The full address of the external page the visitor was sent to. |
| `nav_location` | string | header, mobile_menu, section_rail, footer, skip_link, privacy_page, consent_notice, page_header, breadcrumb, services_section, service_page, case_study_page, chat | Which navigation surface held the link that was clicked: the homepage header or its mobile menu (section_rail was the wide-screen rail, removed in the Gulf dusk redesign); the header or breadcrumb of a case study or service page; the homepage Services section; a service or case study page's own links; the footer, skip link, privacy page or consent notice; or the assistant's chat window, whose only navigation link is the one to the privacy page. |
| `menu_action` | string | open, close | Whether the navigation menu (the sheet under the homepage header on a phone or tablet) was opened or closed. |
| `landing_hash` | string |  | The in-page anchor the visitor arrived on from outside, such as lpermis, without the hash. |
| `dwell_seconds` | number |  | Seconds the visitor stayed stopped on a project, section or experience in one stop. Idle time and hidden tabs are excluded. |
| `scroll_percent` | number |  | The scroll depth milestone reached: 25, 50, 75 or 100 percent of the page. |
| `visit_seconds` | number |  | Seconds of active attention across the whole page load, excluding idle time and hidden tabs. |
| `max_scroll_percent` | number |  | The deepest point of the page reached during the page load, as a percentage. |
| `sections_seen` | number |  | How many different page sections the visitor stopped on during the page load. |
| `projects_seen` | number |  | How many different projects were on screen during the page load. |
| `top_project` | string |  | The project that held the most dwell time during the page load, if any did. |
| `click_count` | number |  | How many clicks the visitor made during the page load. |
| `project_slug` | string |  | The stable identifier of the project, such as lpermis-pro. |
| `project_title` | string |  | The display name of the project, without its translation or subtitle. |
| `project_placement` | string | explorer, featured, gallery, case_study, service_page, related | Where the project appears: a featured panel or gallery tile on the homepage, its own case study page, a proof card on a service page, or a related case study card at the end of another case study. explorer is historical: the work explorer that briefly replaced the panels and tiles in December 2026. |
| `project_category` | string |  | The project's market category, such as Healthcare. |
| `project_country` | string |  | The country the project was built for. |
| `toggle_action` | string | open, close | Whether a project or experience panel, a disclosure, a question on a service page, or the assistant's chat window was opened or closed. |
| `toggle_method` | string | tile, panel, close_button, escape, list_row, timeline_bar, arrow_keys, menu_button, backdrop, link, launcher | The control the visitor used to open or close a panel, the mobile menu or the assistant's chat window. launcher is the Ask the assistant button in the corner of the page. |
| `link_type` | string | website, source, app_store, play_store | Which listing of the project was opened. |
| `experience_slug` | string |  | The stable identifier of the role, such as mismar. |
| `experience_company` | string |  | The company of the role, without its translation. |
| `review_ref` | string |  | An opaque hash of the review's id. The id contains the reviewer's first name, so it is never sent itself. |
| `platform_id` | string |  | The marketplace the review or review score came from, such as upwork; all when the review filter is set back to every marketplace. |
| `platform_label` | string |  | The display name of the marketplace, such as Upwork. |
| `review_count` | number |  | How many reviews the platform's score summarises. |
| `pause_state` | string | paused, playing | The state a moving element was switched to: the review wall, or a case study's walkthrough film. |
| `language_state` | string | original, translation | The language the review wall was switched to on a phone. |
| `map_filter` | string |  | The platform the client map is filtered to, or all. |
| `country_id` | string |  | The code of the client country that was looked at. |
| `country_name` | string |  | The name of the client country that was looked at. |
| `view_trigger` | string | hover, click | How the country was looked at: by resting on it, or by clicking its row. |
| `channel_id` | string |  | The contact channel the visitor chose, such as whatsapp. |
| `channel_label` | string |  | The display name of the contact channel, such as WhatsApp. |
| `channel_placement` | string | hero, nav, services, projects, reviews, contact_grid, page_header, case_study, service_page, chat | Where the contact link was clicked: the homepage hero (the brief's send button), its header (nav: the WhatsApp button that stays on screen while the page scrolls), its Services section (the main call to action, an offer's Ask about this, or a way of working), the link that closes its Projects section or its Reviews section, or its Contact grid; the header of a case study or service page; the body of a case study or service page; or the assistant's chat window (chat), from the message the assistant wrote for the visitor, the WhatsApp link in the chat header, or the link under a failed reply. Hero against nav shows whether visitors reach out before reading or after; services and service pages show whether reading the offers moves a visitor to get in touch, and service_id says which offer; projects and reviews show whether the work or the client reviews were what convinced them. |
| `service_id` | string | new_app, existing_app, store_release, firebase, payments, arabic_offline, ui_ux, maintenance, code_review, website, web, company_system, hosting, seo, speed, booking_app, healthcare_app, education_app, hard_parts | Which service the visitor acted on, in the Services section or on a service page. Apps: new_app, existing_app, store_release, firebase, payments, arabic_offline, ui_ux, maintenance, code_review. Web: website, web, company_system, hosting, seo, speed. By kind of app: booking_app, healthcare_app, education_app. hard_parts was the combined payments, Arabic and offline offer before it was split. Shows which kind of work brings enquiries, so the offers can be reordered or rewritten by demand. |
| `social_label` | string |  | The social profile that was opened, such as LinkedIn. |
| `file_name` | string |  | The name of the file that was downloaded. |
| `element_tag` | string |  | The HTML tag of the element that was clicked, such as img or p. |
| `element_text` | string |  | The first words of the element that was clicked. Always empty inside a review card, so reviewer names are never sent. |
| `char_count` | number |  | How many characters were copied. The copied text itself is never sent. |
| `metric_name` | string |  | The Core Web Vital that was measured: LCP, INP, CLS, FCP or TTFB. |
| `metric_value` | number |  | The measured value, in milliseconds. CLS is multiplied by 1000. |
| `metric_rating` | string | good, needs-improvement, poor | Google's rating of the measured value. |
| `error_message` | string |  | The message of the JavaScript error, cut to 100 characters. On chat_error it is one of four fixed codes for why the assistant could not reply: busy (rate limited or overloaded), too_long (the chat hit its length limit), refusal (the model declined) or generic (anything else, such as the backend being unreachable or a bad key). |
| `error_source` | string |  | The script and line the JavaScript error came from. |
| `consent_decision` | string | accepted, declined | What the visitor chose. A decline is the last event that load sends. |
| `consent_source` | string | notice, privacy_page | Where the choice was made: the regional notice or the privacy page. |

## Register these in GA

Admin → Data display → Custom definitions. Custom parameters do not appear in
reports until they are registered, and registering is not retroactive.

### Custom dimensions, scope Event

| Dimension name | Event parameter | Description |
|---|---|---|
| Theme choice | `theme_choice` | The theme mode the visitor switched to with the nav toggle, which cycles auto → light → dark: auto (the default, follows the system setting), light (Ledger) or dark (Obsidian). Measures whether visitors override the system theme, and which way. |
| Target language | `target_locale` | The language explicitly selected by the visitor in the site language switch, for measuring demand for each translation. |
| Event description | `event_description` | A readable sentence saying what the visitor did, such as 'Opened details for Lpermis Pro'. Added to every event automatically. |
| Section | `section_id` | The band of the page the event happened in. On the homepage: hero, about, experience, projects, skills, reviews, services or contact. On a case study or service page, the id of that page's band, such as case-study, decisions, included, proof or faq. Also navigation, footer or privacy. Read it with the page path to tell the pages apart. |
| Link target | `link_target` | The in-page section or page a navigation link goes to, such as projects. |
| Navigation location | `nav_location` | Which navigation surface held the link that was clicked: the homepage header or its mobile menu (section_rail was the wide-screen rail, removed in the Gulf dusk redesign); the header or breadcrumb of a case study or service page; the homepage Services section; a service or case study page's own links; the footer, skip link, privacy page or consent notice; or the assistant's chat window, whose only navigation link is the one to the privacy page. |
| Menu action | `menu_action` | Whether the navigation menu (the sheet under the homepage header on a phone or tablet) was opened or closed. |
| Landing anchor | `landing_hash` | The in-page anchor the visitor arrived on from outside, such as lpermis, without the hash. |
| Scroll percent | `scroll_percent` | The scroll depth milestone reached: 25, 50, 75 or 100 percent of the page. |
| Max scroll percent | `max_scroll_percent` | The deepest point of the page reached during the page load, as a percentage. |
| Sections seen | `sections_seen` | How many different page sections the visitor stopped on during the page load. |
| Projects seen | `projects_seen` | How many different projects were on screen during the page load. |
| Top project | `top_project` | The project that held the most dwell time during the page load, if any did. |
| Click count | `click_count` | How many clicks the visitor made during the page load. |
| Project slug | `project_slug` | The stable identifier of the project, such as lpermis-pro. |
| Project | `project_title` | The display name of the project, without its translation or subtitle. |
| Project placement | `project_placement` | Where the project appears: a featured panel or gallery tile on the homepage, its own case study page, a proof card on a service page, or a related case study card at the end of another case study. explorer is historical: the work explorer that briefly replaced the panels and tiles in December 2026. |
| Project category | `project_category` | The project's market category, such as Healthcare. |
| Project country | `project_country` | The country the project was built for. |
| Toggle action | `toggle_action` | Whether a project or experience panel, a disclosure, a question on a service page, or the assistant's chat window was opened or closed. |
| Toggle method | `toggle_method` | The control the visitor used to open or close a panel, the mobile menu or the assistant's chat window. launcher is the Ask the assistant button in the corner of the page. |
| Project link type | `link_type` | Which listing of the project was opened. |
| Experience slug | `experience_slug` | The stable identifier of the role, such as mismar. |
| Experience company | `experience_company` | The company of the role, without its translation. |
| Review reference | `review_ref` | An opaque hash of the review's id. The id contains the reviewer's first name, so it is never sent itself. |
| Review platform | `platform_id` | The marketplace the review or review score came from, such as upwork; all when the review filter is set back to every marketplace. |
| Review platform name | `platform_label` | The display name of the marketplace, such as Upwork. |
| Review count | `review_count` | How many reviews the platform's score summarises. |
| Playback state | `pause_state` | The state a moving element was switched to: the review wall, or a case study's walkthrough film. |
| Review language | `language_state` | The language the review wall was switched to on a phone. |
| Client map filter | `map_filter` | The platform the client map is filtered to, or all. |
| Client country code | `country_id` | The code of the client country that was looked at. |
| Client country | `country_name` | The name of the client country that was looked at. |
| Country view trigger | `view_trigger` | How the country was looked at: by resting on it, or by clicking its row. |
| Contact channel | `channel_id` | The contact channel the visitor chose, such as whatsapp. |
| Contact channel name | `channel_label` | The display name of the contact channel, such as WhatsApp. |
| Contact placement | `channel_placement` | Where the contact link was clicked: the homepage hero (the brief's send button), its header (nav: the WhatsApp button that stays on screen while the page scrolls), its Services section (the main call to action, an offer's Ask about this, or a way of working), the link that closes its Projects section or its Reviews section, or its Contact grid; the header of a case study or service page; the body of a case study or service page; or the assistant's chat window (chat), from the message the assistant wrote for the visitor, the WhatsApp link in the chat header, or the link under a failed reply. Hero against nav shows whether visitors reach out before reading or after; services and service pages show whether reading the offers moves a visitor to get in touch, and service_id says which offer; projects and reviews show whether the work or the client reviews were what convinced them. |
| Service | `service_id` | Which service the visitor acted on, in the Services section or on a service page. Apps: new_app, existing_app, store_release, firebase, payments, arabic_offline, ui_ux, maintenance, code_review. Web: website, web, company_system, hosting, seo, speed. By kind of app: booking_app, healthcare_app, education_app. hard_parts was the combined payments, Arabic and offline offer before it was split. Shows which kind of work brings enquiries, so the offers can be reordered or rewritten by demand. |
| Social profile | `social_label` | The social profile that was opened, such as LinkedIn. |
| Element tag | `element_tag` | The HTML tag of the element that was clicked, such as img or p. |
| Element text | `element_text` | The first words of the element that was clicked. Always empty inside a review card, so reviewer names are never sent. |
| Copied characters | `char_count` | How many characters were copied. The copied text itself is never sent. |
| Web vital | `metric_name` | The Core Web Vital that was measured: LCP, INP, CLS, FCP or TTFB. |
| Web vital value | `metric_value` | The measured value, in milliseconds. CLS is multiplied by 1000. |
| Web vital rating | `metric_rating` | Google's rating of the measured value. |
| Error message | `error_message` | The message of the JavaScript error, cut to 100 characters. On chat_error it is one of four fixed codes for why the assistant could not reply: busy (rate limited or overloaded), too_long (the chat hit its length limit), refusal (the model declined) or generic (anything else, such as the backend being unreachable or a bad key). |
| Error source | `error_source` | The script and line the JavaScript error came from. |
| Consent decision | `consent_decision` | What the visitor chose. A decline is the last event that load sends. |
| Consent source | `consent_source` | Where the choice was made: the regional notice or the privacy page. |

### Custom dimensions, scope User

| Dimension name | User property | Description |
|---|---|---|
| Input type | `input_type` | Whether the main pointer is a finger or a mouse: touch or mouse. |
| Reduced motion | `reduced_motion` | Whether the visitor asks for reduced motion: reduce or no_preference. |
| Colour scheme | `color_scheme` | The visitor's system colour scheme: dark or light. |
| Connection type | `connection_type` | The browser's estimate of connection speed: 4g, 3g, 2g, slow-2g or unknown. |

### Custom metrics, scope Event, unit Seconds

| Metric name | Event parameter | Description |
|---|---|---|
| Dwell seconds | `dwell_seconds` | Seconds the visitor stayed stopped on a project, section or experience in one stop. Idle time and hidden tabs are excluded. |
| Visit seconds | `visit_seconds` | Seconds of active attention across the whole page load, excluding idle time and hidden tabs. |

### Key events

- `contact_channel_click`
- `contact_email_copy`
- `resume_download`

import type { EventName } from "./catalog";

/**
 * The readable sentence sent as `event_description` on every event. `{param}`
 * is filled from the event's own parameters.
 *
 * Apart from the catalog because these strings ship in the client bundle and the
 * catalog's long descriptions do not need to. Keep each one under 100 characters
 * once filled in: GA cuts a parameter value there.
 */
export const SENTENCES: Record<EventName, string> = {
  brief_option_select: "Picked {link_text} in the hero brief",
  language_switch: "Switched the portfolio to {target_locale}",
  review_filter: "Filtered the reviews to {platform_id}",
  reviews_expand: "{toggle_action} the additional reviews",
  review_original_toggle: "{toggle_action} the original review wording",
  nav_link_click: "Clicked {link_text} in the {nav_location}",
  nav_menu_toggle: "Section menu: {menu_action} via {toggle_method}",
  theme_toggle: "Switched the theme to {theme_choice}",
  deep_link_landing: "Arrived directly on #{landing_hash}",

  section_view: "Stopped on the {section_id} section",
  section_dwell: "Spent {dwell_seconds}s on the {section_id} section",
  scroll_depth: "Scrolled {scroll_percent}% of the page",
  visit_summary:
    "Visit: {visit_seconds}s active, {max_scroll_percent}% scrolled, {click_count} clicks",

  project_impression: "Saw project {project_title}",
  project_dwell: "Spent {dwell_seconds}s on project {project_title}",
  project_hover: "Rested on gallery tile {project_title}",
  project_toggle: "{toggle_action} details for {project_title} via {toggle_method}",
  project_link_click: "Opened {link_type} for {project_title}",
  project_screens_swipe: "Swiped the screenshots of {project_title}",
  project_film_toggle: "Walkthrough film for {project_title} switched to {pause_state}",
  case_study_click: "Opened the case study for {project_title} from the {project_placement}",

  experience_toggle: "{toggle_action} role at {experience_company} via {toggle_method}",
  experience_dwell: "Spent {dwell_seconds}s on the role at {experience_company}",

  about_link_click: "Opened {link_text} from the About section",

  review_platform_click: "Opened {platform_label} reviews ({review_count})",
  review_hover: "Read a {platform_id} review",
  review_wall_pause_toggle: "Review wall switched to {pause_state}",
  review_language_toggle: "Review wall switched to {language_state}",
  client_map_filter: "Filtered the client map to {map_filter}",
  client_map_country_view: "Looked at {country_name} on the client map",

  contact_channel_click: "Reached out via {channel_label} from the {channel_placement}",
  chat_toggle: "{toggle_action} the assistant chat via {toggle_method}",
  chat_message_send: "Sent the assistant a chat message with {link_text}",
  chat_handoff_offer: "The assistant offered the WhatsApp handover",
  chat_error: "The assistant failed to reply: {error_message}",
  service_proof_click: "Went to {link_text} from the {service_id} offer",
  service_page_click: "Opened the {service_id} service page from the {nav_location}",
  faq_toggle: "{toggle_action} the question: {link_text}",
  contact_email_copy: "Copied the email address",
  resume_download: "Downloaded the CV ({file_name})",
  social_profile_click: "Opened the {social_label} profile",

  ui_click: "Clicked an untagged control: {element_text}",
  content_click: "Clicked non-interactive {element_tag}: {element_text}",
  text_copy: "Copied {char_count} characters of page text",

  web_vital: "{metric_name} was {metric_value} ({metric_rating})",
  client_error: "Script error: {error_message}",
  consent_choice: "{consent_decision} analytics on the {consent_source}",
};

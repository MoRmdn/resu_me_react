import { ConsentControl } from "@/components/analytics/ConsentNotice";
import { Footer } from "@/components/sections/Footer";
import { Section } from "@/components/ui/Section";
import { getCopy } from "@/content/copy-i18n";
import type { LocaleProps } from "@/content/locale";
import { SubpageHeader } from "@/components/SubpageHeader";
import { mailtoWith } from "@/lib/paths";
import { contact } from "@/content/site";
import { trackAttrs } from "@/lib/analytics/attrs";
import { chatEndpoint } from "@/lib/chat";

/**
 * Google Analytics' terms require a privacy policy, so this exists. It carries
 * `noindex` and stays out of the sitemap, unlike the service and case-study
 * pages. The links here are plain anchors on purpose: a full page load is what
 * starts a fresh count of sections, projects and scroll depth for the next page.
 */
export default function PrivacyPage({ locale = "en" }: LocaleProps) {
  const { privacyCopy, contactCopy, chatCopy } = getCopy(locale);
  // The assistant's section appears exactly when the assistant does.
  const sections = chatEndpoint ? [...privacyCopy.sections, chatCopy.privacy] : privacyCopy.sections;
  return (
    <>
      <SubpageHeader locale={locale} path="privacy/" message={contactCopy.whatsappMessage} />
      <main id="main">
        <Section id="privacy" tone="ink-900" border={false} innerClassName="max-w-[760px]">
          <p className="eyebrow text-bone-52">{privacyCopy.eyebrow}</p>
          <h1 className="mt-6 text-display-l text-balance">{privacyCopy.headline}</h1>
          <p className="mt-7 text-body-l text-bone-70">{privacyCopy.intro}</p>
          <p className="mt-4 text-caption text-bone-52">{privacyCopy.updated}</p>

          <div className="mt-12 rounded-lg border border-line bg-ink-700 p-7 elevation-card">
            <h2 className="text-h3 [font-variation-settings:normal]">{privacyCopy.choiceTitle}</h2>
            <p className="mt-3 mb-6 text-body text-bone-70">{privacyCopy.choiceBody}</p>
            <ConsentControl locale={locale} />
          </div>

          {sections.map((section) => (
            <section key={section.title} className="mt-12">
              <h2 className="text-h3 [font-variation-settings:normal]">{section.title}</h2>
              <ul className="mt-4 border-t border-line">
                {section.items.map((item) => (
                  <li key={item} className="border-b border-line py-3.5 text-body text-bone-70">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section className="mt-12">
            <h2 className="text-h3 [font-variation-settings:normal]">{privacyCopy.contactTitle}</h2>
            <p className="mt-4 text-body text-bone-70">
              {privacyCopy.contactBody}{" "}
              <a
                href={mailtoWith(contact.emailUrl, privacyCopy.emailSubject)}
                className="text-bone underline decoration-line underline-offset-4 transition-colors duration-fast ease-fast hover:decoration-bone"
                {...trackAttrs("nav_link_click", {
                  link_target: "email",
                  link_text: "Privacy contact email",
                  nav_location: "privacy_page",
                })}
              >
                <bdi dir="ltr">{contact.email}</bdi>
              </a>
              .
            </p>
          </section>
        </Section>
      </main>
      <Footer locale={locale} />
    </>
  );
}

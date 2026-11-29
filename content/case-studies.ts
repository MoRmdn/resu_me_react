import type { CaseStudy } from "./types";

/**
 * Case studies, one page each at /projects/<slug>/. The Arabic text is in
 * case-studies-i18n.ts.
 *
 * Every fact comes from content/ (projects.ts, experience.ts), the CV, the
 * verbatim reviews or the project's own code and changelog. A number appears
 * only where the site already defends it, and a client's estimate is labelled
 * as theirs. A period that is not on record is left out, never guessed. A
 * client is named only once they have agreed to it, and every screen shown is
 * free of client data or has it redacted (see AGENTS.md on AYCO's captures).
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "ayco",
    headline: "From an office spreadsheet to a signed report at the hospital",
    summary:
      "A field app that replaced an Excel workbook for a medical-equipment maintenance company.",
    facts: {
      client: "Advanced YAA Company, which maintains medical equipment in hospitals",
      role: "Sole developer: the Flutter app, the Firebase back end, the server that builds the PDFs, and the release builds",
      period: "June to October 2026",
      platforms: "Android and iOS, on Google Play and the App Store by invitation only",
    },
    context: [
      "The client maintains medical equipment in hospitals. Every visit ends with a numbered service report for each device, signed by the company's engineer and by the hospital's staff.",
      "Those reports used to come out of one Excel workbook on the office computers. A technician typed a device's code to pull up its details, completed the rest by hand and printed the page for signing. The form held ten reports to a sheet, and nothing in it recorded who wrote a report or when.",
      "AYCO moves that work to the visit itself. The technician scans the device's label and the app fills in its details. The work done, the photos and the signatures are added on the phone. The server then builds the PDF, and a QR code printed on it opens the report from any phone.",
    ],
    challenge: [
      "Preparing a report, getting it signed and reviewing it were separate steps, and a report could not be opened outside the office. Reports had no photos, so a repair was priced from the written text alone.",
      "A preventive round can cover a whole ward, far more than the ten reports the form held. Every report still needs its own number, never issued twice, and what a technician may do has to differ from what an administrator may do.",
    ],
    decisions: [
      {
        title: "The report is written at the device",
        body: "One scan of the device's label fills in its name, model, manufacturer, department, hospital and city, and locks those fields. The technician enters only the maintenance details.",
      },
      {
        title: "Photos go into the report",
        body: "Each report carries up to six photos, printed in the PDF. The office uses them, with the report's text, to prepare the quotation for a repair.",
      },
      {
        title: "A ward is one job",
        body: "A batch covers up to 500 devices under one signature, and every device still gets its own numbered report. Numbers are issued 25 at a time, so a dropped connection resumes without a gap or a repeat.",
      },
      {
        title: "The server builds the PDF",
        body: "The first version drew every PDF on the phone, and leaving the screen during a large batch could leave reports without a file. Now the technician saves and closes the app while the server finishes.",
      },
    ],
    outcomes: [
      { value: ">75%", label: "Less time to prepare a report, by the client team's estimate" },
      { value: "500", label: "Devices supported in one batch" },
      { value: "6", label: "Photos per report, used to price repairs" },
      { value: "3", label: "Roles enforced on the server" },
    ],
    highlights: [
      "Report numbers come from a server transaction on one counter. A save that timed out on the phone may still have gone through, so every retry reuses the same reserved report and never takes a second number.",
      "PDFs are rendered by a queued server task from the stored report, written once and never replaced. A failed render is retried up to five times, and after that the report offers a retry button.",
      "A three-role permission model (super admin, admin, technician) is enforced in security rules and in Cloud Functions. Deleting a report and importing a registry from Excel exist only as server functions that check the caller's role.",
      "Bulk download runs as a server job that packs the stored PDFs into a ZIP or one merged file and keeps the result for 24 hours.",
      "Arabic and English with a full right-to-left layout: 607 strings per language, on the screens and on the printed sheet. 1,079 tests in the app and 240 on the server, 76 of them against the security rules.",
    ],
    lessons: [
      "Put permissions on the server. A hidden button is not a permission.",
      "If the app issues numbered documents, issue the number on the server and assume every save will be retried.",
      "Build documents on the server once batches get large. A phone is the wrong place to make hundreds of PDFs.",
    ],
    heroScreen: "ayco-screen-3",
    flow: {
      title: "From scanning the device to the signed report",
      steps: ["Start a report", "Scan the label, details fill in", "Signed PDF with a QR code"],
    },
    film: {
      file: "ayco-visit-flow",
      width: 604,
      height: 1312,
      caption:
        "One report, start to finish: choose the device, the form fills in, and the report comes back as a PDF. Names, serial numbers and signatures are blurred.",
    },
    // Only what has a page. The build fails on an id that resolves to nothing
    // (lib/closed-set.ts). When SAAD or Mutabbib get a study, add them to `related`.
    services: ["new_app", "existing_app"],
    related: [],
    message: "Hi Mohamed, I saw AYCO on your site and I need something similar.",
  },
];

export const caseStudySlugs = caseStudies.map((c) => c.slug);

export const hasCaseStudy = (slug: string) => caseStudySlugs.includes(slug);

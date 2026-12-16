import type { Metadata } from "next";
import { CTA_SIGNUP } from "@/lib/content";
import { SITE_NAME, SITE_URL } from "@/lib/metadata";

export type Guide = {
  slug: string;
  /** Detail page H1. */
  title: string;
  /** Open Graph and Twitter title. No site-name suffix. */
  ogTitle: string;
  linkLabel: string;
  format: string;
  audience: string;
  summary: string;
  description: string;
  metaDescription: string;
  pdfPath: string;
  pdfFilename: string;
  coverPath: string;
  coverWidth: number;
  coverHeight: number;
  ogPath: string;
};

export const guides: Guide[] = [
  {
    slug: "arpa-closeout",
    title: "ARPA/SLFRF closeout guide for cities and counties",
    ogTitle: "ARPA/SLFRF closeout for cities and counties",
    linkLabel: "Open recipient guide",
    format: "Fillable PDF · 12 pages",
    audience: "Cities and counties",
    summary:
      "Your city or county is a recipient of State and Local Fiscal Recovery Funds (SLFRF). Use the project tracker to see what still needs attention.",
    description:
      "Use the closeout checklist to assign owners and due dates for each project. The fillable tracker on page 10 gives your team a place to record unspent balances and where to find supporting documents.",
    metaDescription:
      "Assign closeout tasks, review property records and track unspent balances by project with a fillable guide for city and county finance teams.",
    pdfPath: "/guides/grantcomply-arpa-closeout-guide.pdf",
    pdfFilename: "grantcomply-arpa-closeout-guide.pdf",
    coverPath: "/guides/covers/arpa-closeout.png",
    coverWidth: 1700,
    coverHeight: 1679,
    ogPath: "/guides/og/arpa-closeout.png",
  },
  {
    slug: "nonprofit-federal-grant-kit",
    title: "Federal grant compliance kit for nonprofits",
    ogTitle: "Federal grant compliance kit for nonprofits",
    linkLabel: "Open nonprofit kit",
    format: "Fillable PDF · 12 pages",
    audience: "Nonprofits",
    summary:
      "Your nonprofit manages a federal award or subaward. Use the templates to organize records throughout the grant.",
    description:
      "Work through ten tasks after your nonprofit receives a federal award or subaward. Use five fillable templates to document decisions and reconcile payments, then add your reporting dates to the compliance calendar.",
    metaDescription:
      "Get ten post-award tasks, five fillable templates and a compliance calendar for your nonprofit\u2019s federal awards and subawards.",
    pdfPath: "/guides/grantcomply-nonprofit-federal-grant-kit.pdf",
    pdfFilename: "grantcomply-nonprofit-federal-grant-kit.pdf",
    coverPath: "/guides/covers/nonprofit-federal-grant-kit.png",
    coverWidth: 1700,
    coverHeight: 1968,
    ogPath: "/guides/og/nonprofit-federal-grant-kit.png",
  },
  {
    slug: "arpa-subrecipient-closeout",
    title: "ARPA/SLFRF closeout guide for subrecipients",
    ogTitle: "ARPA/SLFRF subrecipient closeout and contractor appendix",
    linkLabel: "Open subrecipient guide",
    format: "Fillable PDF · 10 pages",
    audience: "Subrecipients",
    summary:
      "You received an SLFRF subaward from a city, county or state. Contractors can go straight to the appendix on page 8.",
    description:
      "Use the checklist to track deadlines and prepare the records your city, county or state may request under your SLFRF subaward. Working under a procurement contract? Start with the contractor appendix on page 8.",
    metaDescription:
      "Check what to return to the government that issued your subaward. Contractors have a separate appendix covering delivery, invoices and payment.",
    pdfPath: "/guides/grantcomply-arpa-subrecipient-closeout.pdf",
    pdfFilename: "grantcomply-arpa-subrecipient-closeout.pdf",
    coverPath: "/guides/covers/arpa-subrecipient-closeout.png",
    coverWidth: 1700,
    coverHeight: 1679,
    ogPath: "/guides/og/arpa-subrecipient-closeout.png",
  },
];

export const guidePaths = [
  "/guides",
  ...guides.map((guide) => `/guides/${guide.slug}`),
];

export const guidesIndex = {
  headline: "Free guides for grant teams",
  htmlTitle: "Free guides for grant teams | GrantComply",
  ogTitle: "Free ARPA closeout guides and nonprofit grant kit",
  intro:
    "Choose a guide based on how you received your funding and what you need to do next. Each PDF is fillable and free to download. No email or account required.",
  description:
    "Find the right fillable PDF for city and county closeout, ARPA subawards or nonprofit federal grants. No email required.",
  ogImage: "/guides/og/guides.png",
  ogAlt:
    "Covers of the ARPA closeout guide, the federal grant kit for nonprofits, and the ARPA subrecipient guide.",
};

/** Trial CTA for the guide pages only. Does not change the global signup label. */
export const guideTrial = {
  headline: "Try GrantComply",
  label: "Start a free 30-day trial",
  href: CTA_SIGNUP.href,
};

export const guideDisclaimer =
  "These guides provide educational information only. They do not provide legal or audit advice or guarantee compliance.";

export const guideFieldNote =
  "For best results, download the PDF before filling it out. If it opens in a browser, use Share or Save to keep a copy. Open it in a PDF reader and save your work.";

export function getGuide(slug: string): Guide {
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) {
    throw new Error(`Unknown guide: ${slug}`);
  }
  return guide;
}

export function guideMetadata(guide: Guide): Metadata {
  const url = `${SITE_URL}/guides/${guide.slug}`;
  const htmlTitle = `${guide.title} | GrantComply`;
  const imageUrl = `${SITE_URL}${guide.ogPath}`;
  const image = {
    url: imageUrl,
    width: 1200,
    height: 627,
    alt: `Cover of ${guide.title}`,
    type: "image/png",
  };

  return {
    title: htmlTitle,
    description: guide.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: guide.ogTitle,
      description: guide.metaDescription,
      url,
      siteName: SITE_NAME,
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.ogTitle,
      description: guide.metaDescription,
      images: [image],
    },
  };
}

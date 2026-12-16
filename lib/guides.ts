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
  // TODO: Replace with the approved card summary.
  summary: string;
  // TODO: Replace with the approved detail description.
  description: string;
  // TODO: Replace with the approved Open Graph description.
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
    // TODO: Replace with the approved card summary.
    summary:
      "A practical checklist for city and county finance teams closing out the American Rescue Plan Act (ARPA) State and Local Fiscal Recovery Funds (SLFRF) program. It includes the December 31, 2026 spending deadline and April 30, 2027 reporting steps, plus notes on common mistakes, property, records retention, and a project tracker.",
    // TODO: Replace with the approved detail description.
    description:
      "A practical checklist for city and county finance teams closing out the American Rescue Plan Act (ARPA) State and Local Fiscal Recovery Funds (SLFRF) program. It includes the December 31, 2026 spending deadline and April 30, 2027 reporting steps, plus notes on common mistakes, property, records retention, and a project tracker.",
    // TODO: Replace with the approved Open Graph description.
    metaDescription:
      "A checklist for city and county finance teams closing out the ARPA SLFRF program, with notes on common mistakes, property, records, and a project tracker.",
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
    // TODO: Replace with the approved card summary.
    summary:
      "A post-award kit for small and mid-sized nonprofits that receive a federal award directly or through a state, local government, or another nonprofit. Ten tasks explain what to keep on file, with five fillable templates and a calendar for routine reviews and award deadlines.",
    // TODO: Replace with the approved detail description.
    description:
      "A post-award kit for small and mid-sized nonprofits that receive a federal award directly or through a state, local government, or another nonprofit. Ten tasks explain what to keep on file, with five fillable templates and a calendar for routine reviews and award deadlines.",
    // TODO: Replace with the approved Open Graph description.
    metaDescription:
      "A post-award kit for small and mid-sized nonprofits. Ten tasks explain what to keep on file, with five fillable templates and a calendar for routine reviews.",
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
    ogTitle: "ARPA/SLFRF closeout guide for subrecipients",
    linkLabel: "Open subrecipient guide",
    format: "Fillable PDF · 10 pages",
    audience: "Subrecipients",
    // TODO: Replace with the approved card summary.
    summary:
      "A practical guide for nonprofits, smaller governments, utilities, housing authorities, and other organizations that received SLFRF funds from a city, county, or state under a subaward. It includes key dates, a closeout checklist, and a short appendix for contractors and primes paid under procurement contracts.",
    // TODO: Replace with the approved detail description.
    description:
      "A practical guide for nonprofits, smaller governments, utilities, housing authorities, and other organizations that received SLFRF funds from a city, county, or state under a subaward. It includes key dates, a closeout checklist, and a short appendix for contractors and primes paid under procurement contracts.",
    // TODO: Replace with the approved Open Graph description.
    metaDescription:
      "A practical guide for organizations that received SLFRF funds under a subaward, with a closeout checklist and a short appendix for contractors.",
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

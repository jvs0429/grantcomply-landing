import type { Metadata } from "next";
import { CTA_DEMO, CTA_SIGNUP } from "@/lib/content";
import { buildMetadata, SITE_URL } from "@/lib/metadata";

export type Guide = {
  slug: string;
  title: string;
  /** Plain description used on the page and in social cards. */
  description: string;
  audience: string;
  pages: number;
  pdfPath: string;
  pdfFilename: string;
  coverPath: string;
  coverWidth: number;
  coverHeight: number;
  ogPath: string;
};

const COVER = { width: 1700, height: 2200 };

export const guides: Guide[] = [
  {
    slug: "arpa-closeout",
    title:
      "Closing Out ARPA SLFRF: A Practical Guide for City and County Finance Teams",
    description:
      "A practical checklist for city and county finance teams closing out the American Rescue Plan Act (ARPA) State and Local Fiscal Recovery Funds (SLFRF) program. It includes the December 31, 2026 spending deadline and April 30, 2027 reporting steps, plus notes on common mistakes, property, records retention, and a project tracker.",
    audience: "Cities and counties",
    pages: 12,
    pdfPath: "/guides/grantcomply-arpa-closeout-guide.pdf",
    pdfFilename: "grantcomply-arpa-closeout-guide.pdf",
    coverPath: "/guides/covers/arpa-closeout.png",
    coverWidth: COVER.width,
    coverHeight: COVER.height,
    ogPath: "/guides/og/arpa-closeout.png",
  },
  {
    slug: "nonprofit-federal-grant-kit",
    title: "The Federal Grant Compliance Kit for Nonprofits",
    description:
      "A post-award kit for small and mid-sized nonprofits that receive a federal award directly or through a state, local government, or another nonprofit. Ten tasks explain what to keep on file, with five fillable templates and a calendar for routine reviews and award deadlines.",
    audience: "Nonprofits",
    pages: 12,
    pdfPath: "/guides/grantcomply-nonprofit-federal-grant-kit.pdf",
    pdfFilename: "grantcomply-nonprofit-federal-grant-kit.pdf",
    coverPath: "/guides/covers/nonprofit-federal-grant-kit.png",
    coverWidth: COVER.width,
    coverHeight: COVER.height,
    ogPath: "/guides/og/nonprofit-federal-grant-kit.png",
  },
  {
    slug: "arpa-subrecipient-closeout",
    title: "Closing Out ARPA SLFRF as a Subrecipient",
    description:
      "A practical guide for nonprofits, smaller governments, utilities, housing authorities, and other organizations that received SLFRF funds from a city, county, or state under a subaward. It includes key dates, a closeout checklist, and a short appendix for contractors and primes paid under procurement contracts.",
    audience: "Subrecipients",
    pages: 10,
    pdfPath: "/guides/grantcomply-arpa-subrecipient-closeout.pdf",
    pdfFilename: "grantcomply-arpa-subrecipient-closeout.pdf",
    coverPath: "/guides/covers/arpa-subrecipient-closeout.png",
    coverWidth: COVER.width,
    coverHeight: COVER.height,
    ogPath: "/guides/og/arpa-subrecipient-closeout.png",
  },
];

export const guidePaths = [
  "/guides",
  ...guides.map((guide) => `/guides/${guide.slug}`),
];

export const guidesIndex = {
  title: "Free guides",
  description:
    "Free fillable PDF guides for ARPA SLFRF closeout and federal grant recordkeeping, for local governments, subrecipients, and nonprofits.",
  path: "/guides",
};

export const guideTrial = {
  headline: "Start with a free 30-day trial.",
  sub: "No credit card required.",
  ctas: [CTA_SIGNUP, CTA_DEMO],
};

export const guideDisclaimer =
  "This guide is educational information. It is not legal or audit advice, and it does not guarantee compliance.";

export function getGuide(slug: string): Guide {
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) {
    throw new Error(`Unknown guide: ${slug}`);
  }
  return guide;
}

export function guideMetadata(guide: Guide): Metadata {
  const base = buildMetadata({
    title: guide.title,
    description: guide.description,
    path: `/guides/${guide.slug}`,
  });
  const imageUrl = `${SITE_URL}${guide.ogPath}`;
  const image = {
    url: imageUrl,
    width: 1200,
    height: 627,
    alt: `Cover of ${guide.title}`,
    type: "image/png",
  };

  // Set images explicitly so this page does not inherit the sitewide
  // opengraph-image / twitter-image card. Next only keeps the file-based
  // image when openGraph.images / twitter.images are omitted.
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      images: [image],
    },
    twitter: {
      ...base.twitter,
      images: [imageUrl],
    },
  };
}

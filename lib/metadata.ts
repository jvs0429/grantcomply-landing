import type { Metadata } from "next";

export const SITE_URL = "https://grantcomply.app";
export const SITE_NAME = "GrantComply";

type PageMeta = {
  title: string;
  description: string;
  path: string;
};

export function buildMetadata({ title, description, path }: PageMeta): Metadata {
  const url = `${SITE_URL}${path}`;
  const fullTitle =
    path === "/" ? title : `${title} · ${SITE_NAME}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    // Note: og:image / twitter:image are supplied automatically by the
    // app/opengraph-image.tsx and app/twitter-image.tsx file conventions,
    // which are inherited by every route. Don't set `images` here or it would
    // override the dynamically generated card.
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export const pageMeta: Record<string, PageMeta> = {
  home: {
    title: "GrantComply — Grants, without the dread.",
    description:
      "Find, qualify for, and manage grants in one platform, from discovery to closeout, for cities, counties, and nonprofits.",
    path: "/",
  },
  government: {
    title: "Government grants done right",
    description:
      "Discovery, application tracking, post-award workspaces, and compliance for city and county grant teams, in one workspace.",
    path: "/government",
  },
  nonprofit: {
    title: "Grants without the grants team",
    description:
      "Discovery, eligibility assessment, AI-assisted proposal drafting, and funder relationship management for small nonprofit teams.",
    path: "/nonprofit",
  },
  healthcare: {
    title: "Hospital funding at scale",
    description:
      "Planned: GrantComply for hospitals and health systems. Join the early-access list.",
    path: "/healthcare",
  },
  education: {
    title: "University funding, unified",
    description:
      "Unify research, infrastructure, workforce, and community funding across departments. Planned. Early access list open.",
    path: "/education",
  },
  "public-safety": {
    title: "Public safety funding, ready when you are",
    description:
      "Federal, state, and local funding for equipment, training, and operations—coordinated in one place. Early access now for GrantComply government customers.",
    path: "/public-safety",
  },
  "small-business": {
    title: "Growth funding made simple",
    description:
      "Discover the federal, state, and local funding your business qualifies for. Planned. Early access list open.",
    path: "/small-business",
  },
  pricing: {
    title: "Transparent pricing",
    description:
      "Start with a free 30-day trial. Published pricing for government and nonprofit plans. No credit card required.",
    path: "/pricing",
  },
  about: {
    title: "About",
    description:
      "Why Jonathan Stuart built GrantComply, grant software for cities, counties, and nonprofits.",
    path: "/about",
  },
  blog: {
    title: "Blog",
    description:
      "Notes on grants, funding strategy, and building GrantComply across verticals.",
    path: "/blog",
  },
  privacy: {
    title: "Privacy Policy",
    description: "How GrantComply collects, uses, and protects your data.",
    path: "/privacy",
  },
  security: {
    title: "Security",
    description:
      "GrantComply's approach to security, data protection, and compliance.",
    path: "/security",
  },
  terms: {
    title: "Terms of Service",
    description: "The terms that govern your use of GrantComply.",
    path: "/terms",
  },
};

import type { Metadata } from "next";
import Link from "next/link";
import { GuideTrial } from "@/components/guide-page";
import { Hero } from "@/components/hero";
import { Section } from "@/components/primitives";
import {
  guideDisclaimer,
  guides,
  guidesIndex,
} from "@/lib/guides";
import { SITE_NAME, SITE_URL } from "@/lib/metadata";

const indexUrl = `${SITE_URL}/guides`;
const indexImage = {
  url: `${SITE_URL}${guidesIndex.ogImage}`,
  width: 1200,
  height: 627,
  alt: guidesIndex.ogAlt,
  type: "image/png",
};

export const metadata: Metadata = {
  title: guidesIndex.htmlTitle,
  description: guidesIndex.description,
  alternates: { canonical: indexUrl },
  openGraph: {
    title: guidesIndex.ogTitle,
    description: guidesIndex.description,
    url: indexUrl,
    siteName: SITE_NAME,
    type: "website",
    images: [indexImage],
  },
  twitter: {
    card: "summary_large_image",
    title: guidesIndex.ogTitle,
    description: guidesIndex.description,
    images: [indexImage],
  },
};

export default function GuidesPage() {
  return (
    <>
      <Hero
        eyebrow="Guides"
        headline={guidesIndex.headline}
        subheading="Fillable PDFs for closing out ARPA funds and keeping federal grant records. View a guide here, or download it."
        ctas={[]}
      />

      <Section alt>
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide) => (
            <article
              key={guide.slug}
              className="flex h-full flex-col overflow-hidden rounded-[4px] border border-line bg-bg shadow-[var(--shadow-card)] transition-colors duration-200 hover:border-line-strong"
            >
              <Link
                href={`/guides/${guide.slug}`}
                className="group block"
              >
                <img
                  src={guide.coverPath}
                  alt=""
                  width={guide.coverWidth}
                  height={guide.coverHeight}
                  className="h-auto w-full border-b border-line"
                />
                <div className="p-6 pb-0">
                  <p className="eyebrow text-accent">{guide.audience}</p>
                  <h2 className="mt-3 text-lg font-semibold leading-snug tracking-[-0.3px] text-fg transition-colors duration-200 group-hover:text-accent">
                    {guide.title}
                  </h2>
                </div>
              </Link>
              <p className="px-6 pt-3 font-mono text-xs tracking-tight text-faint">
                {guide.format}
              </p>
              <p className="flex-1 px-6 pb-4 pt-3 text-[15px] leading-relaxed text-muted">
                {guide.summary}
              </p>
              <div className="border-t border-line px-6 py-2">
                <Link
                  href={`/guides/${guide.slug}`}
                  className="inline-flex items-center py-2 text-sm font-medium text-accent transition-colors duration-200 hover:text-accent-hover"
                >
                  {guide.linkLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-muted">
          {guideDisclaimer}
        </p>
      </Section>

      <GuideTrial />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { CtaSection } from "@/components/cta-section";
import { Hero } from "@/components/hero";
import { Section } from "@/components/primitives";
import { guides, guidesIndex, guideTrial } from "@/lib/guides";
import { buildMetadata, SITE_URL } from "@/lib/metadata";

const guidesIndexMeta = buildMetadata(guidesIndex);
const siteCard = `${SITE_URL}/opengraph-image`;

export const metadata: Metadata = {
  ...guidesIndexMeta,
  // buildMetadata sets openGraph, which replaces the inherited file image.
  // Point the index card at the same generated image the homepage uses.
  openGraph: {
    ...guidesIndexMeta.openGraph,
    images: [
      {
        url: siteCard,
        width: 1200,
        height: 630,
        alt: "GrantComply — Grants, without the dread.",
        type: "image/png",
      },
    ],
  },
  twitter: {
    ...guidesIndexMeta.twitter,
    images: [`${SITE_URL}/twitter-image`],
  },
};

export default function GuidesPage() {
  return (
    <>
      <Hero
        eyebrow="Guides"
        headline="Free guides."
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
              <p className="flex-1 px-6 pb-6 pt-3 text-[15px] leading-relaxed text-muted">
                {guide.description}
              </p>
              <div className="flex items-center justify-between gap-4 border-t border-line px-6 py-4">
                <Link
                  href={`/guides/${guide.slug}`}
                  className="text-sm font-medium text-accent transition-colors duration-200 hover:text-accent-hover"
                >
                  View guide
                </Link>
                <a
                  href={guide.pdfPath}
                  download={guide.pdfFilename}
                  className="text-sm font-medium text-muted transition-colors duration-200 hover:text-ink"
                >
                  Download PDF
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-muted">
          These guides are educational information. They are not legal or
          audit advice, and they do not guarantee compliance.
        </p>
      </Section>

      <CtaSection
        headline={guideTrial.headline}
        sub={guideTrial.sub}
        ctas={guideTrial.ctas}
      />
    </>
  );
}

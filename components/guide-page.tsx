import Link from "next/link";
import { CtaSection } from "@/components/cta-section";
import type { Guide } from "@/lib/guides";
import { guideDisclaimer, guideTrial } from "@/lib/guides";

const downloadClass =
  "btn-base bg-accent text-white border border-transparent shadow-[var(--shadow-card)] hover:bg-accent-hover";

export function GuidePage({ guide }: { guide: Guide }) {
  return (
    <>
      <article className="relative overflow-hidden bg-bg">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-accent-soft to-transparent"
        />
        <div className="container-site relative py-14 md:py-20">
          <p className="mb-8">
            <Link
              href="/guides"
              className="text-sm text-muted transition-colors duration-200 hover:text-ink"
            >
              All free guides
            </Link>
          </p>

          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:gap-16">
            <div className="max-w-xl lg:col-start-2">
              <p className="eyebrow text-accent">
                Free guide · {guide.audience}
              </p>
              <h1 className="mt-4 text-balance font-serif text-4xl font-medium leading-[1.1] tracking-[-0.5px] text-ink md:text-5xl">
                {guide.title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                {guide.description}
              </p>
              <p className="mt-3 font-mono text-xs tracking-tight text-faint">
                {guide.pages}-page PDF
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={guide.pdfPath}
                  download={guide.pdfFilename}
                  className={downloadClass}
                >
                  Download PDF
                </a>
                <a
                  href={guide.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-accent transition-colors duration-200 hover:text-accent-hover"
                >
                  View in browser
                </a>
              </div>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-faint">
                Form fields work best after you download the PDF and open it
                in a PDF reader.
              </p>

              <p className="mt-6 max-w-xl rounded-[6px] border border-line bg-surface px-4 py-3 text-sm leading-relaxed text-muted">
                {guideDisclaimer}
              </p>
            </div>

            <figure className="overflow-hidden rounded-xl border border-line bg-bg shadow-[var(--shadow-lift)] lg:col-start-1 lg:row-start-1">
              <img
                src={guide.coverPath}
                alt={`Cover of ${guide.title}`}
                width={guide.coverWidth}
                height={guide.coverHeight}
                fetchPriority="high"
                className="h-auto w-full"
              />
            </figure>
          </div>
        </div>
      </article>

      <CtaSection
        headline={guideTrial.headline}
        sub={guideTrial.sub}
        ctas={guideTrial.ctas}
      />
    </>
  );
}

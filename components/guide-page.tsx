import Link from "next/link";
import type { Guide } from "@/lib/guides";
import {
  guideDisclaimer,
  guideFieldNote,
  guideTrial,
} from "@/lib/guides";

const buttonClass =
  "btn-base bg-accent text-white border border-transparent shadow-[var(--shadow-card)] hover:bg-accent-hover";

const textLinkClass =
  "inline-flex items-center py-2 text-sm font-medium text-accent transition-colors duration-200 hover:text-accent-hover";

export function GuideTrial() {
  return (
    <section className="bg-bg">
      <div className="container-site py-20 md:py-28">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-accent/15 bg-accent-soft px-8 py-16 text-center md:px-14 md:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-accent"
          />
          <h2 className="mx-auto max-w-2xl font-serif text-3xl font-medium leading-tight tracking-[-0.4px] text-ink md:text-[40px]">
            {guideTrial.headline}
          </h2>
          <div className="mt-9 flex justify-center">
            <a
              href={guideTrial.href}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass}
            >
              {guideTrial.label}
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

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
              className="inline-flex items-center py-2 text-sm text-muted transition-colors duration-200 hover:text-ink"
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
                {guide.format}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={guide.pdfPath}
                  download={guide.pdfFilename}
                  className={buttonClass}
                >
                  Download fillable PDF
                </a>
                <a
                  href={guide.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={textLinkClass}
                >
                  View PDF in browser
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </div>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-faint">
                {guideFieldNote}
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

      <GuideTrial />
    </>
  );
}

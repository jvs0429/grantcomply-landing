import type { Metadata } from "next";
import { Section, ButtonLink } from "@/components/primitives";
import { buildMetadata, pageMeta } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata(pageMeta.about);

const headline = "I managed the chaos. Now I'm solving it.";

const bio = [
  "Before founding GrantComply, Jonathan Stuart led teams administering more than $100 million in public funding programs for local governments.",
  "Here's what I saw: no city or nonprofit had a single system for the full grant cycle. Discovery was scattered across Grants.gov, state portals, and email alerts. Eligibility was assessed by email, weeks into the application process. Compliance risks came too late. Post-award work was fragmented. Procurement tracked here, drawdowns there, expenditures in a spreadsheet. Closeout readiness was always a last-minute scramble.",
  "I built master schedules that aligned procurement cycles with federal deadlines. But I realized something: the real lever wasn't better consulting. It was the platform itself.",
  "That's why I built GrantComply. The grant management system I wish existed when I was doing that work. A single workspace for discovery through closeout. One source of truth for eligibility, compliance, and post-award tracking. Enough structure to keep a city's grant records organized from award to closeout. Enough simplicity that a small team can run it.",
  "The features are shaped by that experience: the compliance risks I caught and the bottlenecks I worked through.",
  "I'm committed to giving cities, counties, and nonprofits a platform built by someone who's managed the chaos. Not a vendor guessing at it.",
];

export default function AboutPage() {
  return (
    <Section>
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 md:grid-cols-[300px_1fr] md:gap-16">
        {/* Left: Photo */}
        <div className="md:sticky md:top-28 md:self-start">
          <div className="overflow-hidden rounded-[4px] border border-line bg-surface">
            <div className="aspect-[3/4] w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/jonathan-headshot.jpeg"
                alt="Jonathan Stuart, Founder of GrantComply"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <p className="mt-4 text-base font-medium text-fg">
            Jonathan Stuart, <span className="text-muted">Founder</span>
          </p>
        </div>

        {/* Right: Bio */}
        <div>
          <h1 className="font-serif text-4xl leading-[1.1] tracking-[-1px] text-fg md:text-5xl">
            {headline}
          </h1>
          <div className="mt-8 flex flex-col gap-5">
            {bio.map((para, i) => (
              <p key={i} className="text-lg leading-relaxed text-muted">
                {para}
              </p>
            ))}
          </div>

          {/* Bottom CTAs */}
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="https://app.grantcomply.app/signup" variant="primary">
              Start Your Free Trial
            </ButtonLink>
            <ButtonLink
              href="https://calendly.com/jonathanvstuart/30min"
              variant="secondary"
            >
              Schedule a Demo
            </ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  );
}

import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/primitives";
import { buildMetadata, pageMeta } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata(pageMeta.security);

const pillars = [
  {
    icon: "🔒",
    title: "Data separation",
    body: "Database access rules (row-level security) are designed so that your organization's data is separated from other organizations' data.",
  },
  {
    icon: "🏦",
    title: "Encryption",
    body: "Connections are encrypted in transit over HTTPS/TLS. Stored data is encrypted at rest by our database host, Supabase.",
  },
  {
    icon: "☁️",
    title: "Hosting",
    body: "Our database host, Supabase, runs on AWS and holds a SOC 2 Type 2 report. That is Supabase's certification, not an audit of GrantComply itself.",
  },
  {
    icon: "✅",
    title: "Verified access",
    body: "A government workspace claim from an official government email is approved automatically only when no one else has joined that jurisdiction. Government accounts that cannot be approved automatically require manual approval. Nonprofit organizations sign up self-serve.",
  },
];

const isolationPoints = [
  "Database access rules are designed so that Organization A cannot read Organization B's grants, projects or documents",
  "Tenant data is stored in shared database tables; each row is tagged to its organization, and database policies are designed so that a signed-in user's queries return only their own organization's rows",
  "Isolation is enforced by the database itself, not only by application logic",
  "We use automated security checks and conduct ongoing reviews to identify and address potential security issues. No system is free of risk, so tell us right away if you see anything that looks wrong",
];

export default function SecurityPage() {
  return (
    <>
      <section className="bg-bg">
        <div className="container-site max-w-3xl pt-24 pb-12 text-center md:pt-32">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-accent">
            Security &amp; Privacy
          </p>
          <h1 className="font-serif text-4xl tracking-[-0.5px] text-fg md:text-5xl">
            How we protect your data
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            GrantComply was built for organizations handling sensitive funding
            data — which means security and data isolation aren&apos;t
            afterthoughts. Here&apos;s how we protect your information.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="rounded-[4px] border border-line bg-bg p-6"
            >
              <div className="mb-4 text-2xl" aria-hidden>
                {p.icon}
              </div>
              <h3 className="mb-2 text-base font-semibold text-fg">{p.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section alt>
        <SectionHeading title="Data isolation — how it works" />
        <div className="mx-auto max-w-3xl">
          <p className="text-[15px] leading-relaxed text-muted">
            Organization data in GrantComply is separated at the database level
            using Row Level Security (RLS). In practice:
          </p>
          <ul className="mt-6 flex flex-col gap-3">
            {isolationPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 rounded-[4px] border border-line bg-bg p-4 text-[15px] text-muted"
              >
                <span className="mt-0.5 text-accent-alt" aria-hidden>
                  ✓
                </span>
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-[4px] border border-accent/40 bg-accent/5 p-6 text-[15px] leading-relaxed text-muted">
            <span aria-hidden>💡</span> Database policies are designed so that
            each signed-in user can read and write only their own
            organization&apos;s data.
            GrantComply operates the platform, and some internal operations
            and scheduled jobs run with elevated database access.
          </div>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[15px] leading-relaxed text-muted">
            Have a security question or need documentation for a procurement
            review? Contact us at{" "}
            <a
              href="mailto:hello@grantcomply.app"
              className="text-accent transition-colors duration-200 hover:text-accent-hover"
            >
              hello@grantcomply.app
            </a>
            .
          </p>
        </div>
      </Section>
    </>
  );
}

// All marketing copy, organized by page. Single source of truth for site text.

export type Status = "live" | "coming";

export type CTA = { label: string; href: string };

/* ------------------------------------------------------- Canonical CTAs */
// Single source of truth for the two funnel intents. Reference these instead
// of hand-writing labels/hrefs per page so destinations never drift again.

// Self-serve: go straight to product signup.
export const CTA_SIGNUP: CTA = {
  label: "Start free",
  href: "https://app.grantcomply.app/signup",
};

// Talk to a human: scroll to the on-page Contact Sales form (which routes to
// scheduling after submit). Pages using this MUST render <ContactSalesForm />.
export const CTA_CONTACT: CTA = {
  label: "Contact Sales",
  href: "#contact-sales",
};

// Book a time directly.
export const CTA_DEMO: CTA = {
  label: "Schedule Demo",
  href: "https://calendly.com/jonathanvstuart/30min",
};

// Contact Sales pre-tagged with a pricing tier (carried via query param so the
// form can include it in the lead email).
export function ctaContactForPlan(plan: string): CTA {
  return { label: "Contact Sales", href: `?plan=${encodeURIComponent(plan)}#contact-sales` };
}

export type Vertical = {
  slug: string;
  icon: string;
  title: string;
  tagline: string;
  statusLabel: string;
  status: Status;
  href: string;
};

export type Screenshot = { src: string; alt: string };

export type ProblemCard = { icon: string; title: string; body: string };

export type ProblemGridCard = { icon: string; kicker: string; body: string };

export type Step = { kicker: string; title: string; body: string };

export type Persona = {
  icon: string;
  audience: string;
  who: string;
  pain: string;
  relief: string;
  cta: CTA;
};

/** One way to pay for a tier. First option in a list is the default. */
export type BillingOption = {
  key: string;
  /** Toggle label, e.g. "Annual". */
  label: string;
  price: string;
  cadence: string;
  /** Short label for this option, e.g. "2 months free". */
  note: string;
};

export type PricingTier = {
  plan: string;
  price: string;
  cadence?: string;
  description: string;
  features?: string[];
  cta: CTA;
  featured?: boolean;
  /**
   * When set, the card offers a billing toggle. The first option is selected
   * by default, and `price` / `cadence` should match it.
   */
  billing?: BillingOption[];
};

/* ---------------------------------------------------------------- Verticals */

export const VERTICALS: Vertical[] = [
  {
    slug: "government",
    icon: "🏛️",
    title: "Government",
    tagline: "Compliance without spreadsheets",
    statusLabel: "Live",
    status: "live",
    href: "/government",
  },
  {
    slug: "nonprofit",
    icon: "🤝",
    title: "Nonprofit",
    tagline: "Grants without a grants team",
    statusLabel: "Live",
    status: "live",
    href: "/nonprofit",
  },
  {
    slug: "healthcare",
    icon: "🏥",
    title: "Healthcare",
    tagline: "Hospital funding at scale",
    statusLabel: "Planned",
    status: "coming",
    href: "/healthcare",
  },
  {
    slug: "education",
    icon: "🎓",
    title: "Education",
    tagline: "University funding, unified",
    statusLabel: "Planned",
    status: "coming",
    href: "/education",
  },
  {
    slug: "public-safety",
    icon: "🚒",
    title: "Public Safety",
    tagline: "Equipment, training, operations",
    statusLabel: "Early access",
    status: "coming",
    href: "/public-safety",
  },
  {
    slug: "small-business",
    icon: "💼",
    title: "Small Business",
    tagline: "Growth funding made simple",
    statusLabel: "Planned",
    status: "coming",
    href: "/small-business",
  },
];

/* ------------------------------------------------------------------ Landing */

export const landing = {
  hero: {
    eyebrow: "For city, county & nonprofit grant teams",
    headline: "Find, win and manage grants in one place.",
    subheading:
      "Finding grants, qualifying for them, and managing them is more than a small team can run across five tools. GrantComply brings discovery, applications, and post-award tracking into one workspace, from the first opportunity to closeout.",
    ctas: [
      { label: "Start free — we'll set you up", href: CTA_SIGNUP.href },
      { label: "Schedule a demo", href: CTA_DEMO.href },
    ] as CTA[],
    note: "Start free · No credit card · Guided setup for your organization.",
  },
  problem: {
    label: "The reality",
    title: "You know this cycle better than anyone.",
    intro:
      "Five portals. A dozen spreadsheets. An inbox you're afraid to fall behind on. The funding is out there — the work of capturing it is what breaks small teams.",
    cards: [
      {
        icon: "search",
        kicker: "Discovery",
        body: "Opportunities scattered across Grants.gov, state portals, foundation lists, and email alerts. You can't chase what you never saw.",
      },
      {
        icon: "eligibility",
        kicker: "Eligibility",
        body: "Are you even eligible? You find out by email — weeks in, sometimes the week it's due.",
      },
      {
        icon: "post-award",
        kicker: "Post-award",
        body: "Procurement here, drawdowns there, expenditures in a spreadsheet. When someone asks “where are we?”, you guess.",
      },
      {
        icon: "audit",
        kicker: "Closeout & audit",
        body: "Closeout is a scramble — and underneath it, the quiet worry: did we miss something 2 CFR says an auditor will find?",
      },
    ] as ProblemGridCard[],
  },
  personas: {
    label: "Built for your world",
    title: "The cycle is the same. The weight lands differently.",
    sub: "A finance director, a lone grant manager, and a one-person nonprofit shop carry the same lifecycle — but not the same fear. We built for each of them.",
    live: [
      {
        icon: "cities",
        audience: "Cities & Counties",
        who: "Finance directors · Grant managers",
        pain: "You're the one who answers for whatever slips. ARPA closeout is a maze, findings keep you up at night, and deadlines hide across five portals.",
        relief: "One place for your grants and their deadlines. Procurement guidance shows which 2 CFR Part 200 threshold applies, expenditures are tied to their vendor and document reference, and ARPA/SLFRF closeout has its own checklist.",
        cta: { label: "See the government workspace", href: "/government" },
      },
      {
        icon: "nonprofit",
        audience: "Nonprofits",
        who: "Executive directors · Development leads",
        pain: "You are the grants department. Between everything else, you chase two or three grants a year — and watch the rest of the funding go to someone with a bigger team.",
        relief: "Discover funders, draft proposals, and track relationships in one place, so a small team can pursue more with less.",
        cta: { label: "See what you'd qualify for", href: "/nonprofit" },
      },
    ] as Persona[],
    coming: {
      label: "Coming next",
      title: "Other sectors we plan to serve.",
      body: "There's real federal money for fire, police, hospitals, and more — but match requirements, period-of-performance rules, and endless reporting make it hard for small teams to pursue. Join the early-access list and tell us what you need.",
      verticals: [
        "Fire & EMS",
        "Police",
        "Hospitals",
        "Universities",
        "Small business",
      ],
      cta: { label: "Get early access", href: CTA_DEMO.href },
    },
  },
  steps: {
    label: "How it works",
    title: "Discovery to closeout, in one system.",
    sub: "The same lifecycle you run today — minus the scattered tools and the last-minute panic.",
    items: [
      {
        kicker: "Discover",
        title: "See the funding that fits.",
        body: "Federal opportunities nationwide, plus Texas state programs and, for nonprofits, Texas private foundations, matched to your jurisdiction or mission so the funding that fits doesn't slip by unseen.",
      },
      {
        kicker: "Apply",
        title: "Know the requirements before you start.",
        body: "GrantComply reads the NOFO, surfaces compliance requirements and eligibility risks upfront, and drafts alongside your team.",
      },
      {
        kicker: "Manage",
        title: "Keep the award's records together.",
        body: "Procurement, expenditures, documents, and deadlines tracked in one workspace, so the records behind each award are in one place when reporting and closeout come around.",
      },
    ] as Step[],
  },
  socialProof: {
    reach: "Built for city, county, and nonprofit grant teams.",
    sub: "The grant lifecycle doesn't change from one organization to the next. Neither does the weight of getting it wrong.",
  },
  founder: {
    label: "The foundation it's built on",
    name: "Jonathan Stuart",
    role: "Founder, GrantComply",
    photo: "/jonathan-headshot.jpeg",
    quote:
      "I built GrantComply because I watched capable teams lose funding they had already earned — not for lack of effort, but because the work was scattered across tools that were never meant to talk to each other. Cities and nonprofits do extraordinary things with grant money. They deserve software that respects how hard, and how high-stakes, that work really is.",
    // Founder-approved wording (2026-12-14); the $100M figure awaits the
    // founder's final confirmation before release. No other founder numbers.
    credential:
      "Before founding GrantComply, Jonathan Stuart led teams administering more than $100 million in public funding programs for local governments.",
    ctas: [
      { label: "Read the full story", href: "/about" },
      CTA_DEMO,
    ] as CTA[],
  },
  finalCta: {
    title: "See it with your own grants.",
    sub: "Book a 30-minute walkthrough with the founder, or start a free 30-day trial. No credit card required.",
    ctas: [
      { label: "Start free", href: CTA_SIGNUP.href },
      { label: "Schedule a demo", href: CTA_DEMO.href },
    ] as CTA[],
  },
  // Used by the coming-vertical pages (RoadmapSection).
  roadmap: {
    label: "The Roadmap",
    columns: [
      { heading: "Now", items: ["Government", "Nonprofit"], done: true },
      {
        heading: "Next",
        items: ["Public Safety (early access)", "Healthcare"],
        done: false,
      },
      {
        heading: "Later",
        items: ["Education", "Small Business"],
        done: false,
      },
    ],
    subtext:
      "Same engine, tailored to your organization. Early access available for all coming verticals.",
    cta: CTA_DEMO,
  },
};

/* ------------------------------------------------------------- Government */

export const government = {
  hero: {
    headline: "City grants done right.",
    subheading:
      "Cities pursue funding from federal, state, and local sources—with email alerts, spreadsheets, and legal back-and-forth scattered across departments. No single source of truth. No compliance automation. Award management takes months.",
    body: "GrantComply unifies discovery → application tracking → post-award workspaces → compliance → funding intelligence. Federal opportunities nationwide and Texas state programs today, in one workspace.",
    ctas: [CTA_SIGNUP, CTA_DEMO] as CTA[],
  },
  problem: {
    heading: "The Reality for City Grant Teams",
    cards: [
      {
        icon: "🔍",
        title: "Fragmented Discovery",
        body: "Opportunities scattered across multiple portals and announcements. No way to know what you're missing or what matters for your priorities.",
      },
      {
        icon: "📋",
        title: "Application Chaos",
        body: "Eligibility assessment by email. Application roadmaps in Word. Compliance questions asked weeks into the process. Deadlines caught by surprise.",
      },
      {
        icon: "📉",
        title: "Post-Award Blindness",
        body: "Awards arrive. Then what? Procurement tracking in one system. Drawdown requests via email. Expenditure visibility scattered. Closeout readiness is a last-minute scramble.",
      },
    ] as ProblemCard[],
  },
  steps: [
    {
      kicker: "Discover",
      title: "See what fits.",
      body: "Unified view of available opportunities across federal and state sources. Intelligent assessment tells you what fits your jurisdiction and priorities. You focus on what matters.",
    },
    {
      kicker: "Apply",
      title: "Know the requirements upfront.",
      body: "Structured application process walks your team through requirements, compliance risks, and key questions upfront. AI-assisted drafting. Eligibility assessment before the deadline.",
    },
    {
      kicker: "Manage",
      title: "Each award in its own workspace.",
      body: "Post-award workspace tracks procurement, expenditures, compliance milestones, and closeout readiness. Each expenditure carries its vendor, date, and document reference, so the records behind your totals are in one place.",
    },
  ] as Step[],
  capabilities: [
    {
      label: "Discovery",
      body: "Unified opportunity identification, intelligent matching",
    },
    {
      label: "Application Tracker",
      body: "Staged workflow, requirement assessment, drafting tools",
    },
    {
      label: "Post-Award Management",
      body: "Procurement, expenditure tracking, loan drawdowns",
    },
    {
      label: "Compliance",
      body: "Deadline tracking, requirement verification, closeout checklists",
    },
    {
      label: "Funding Analysis",
      body: "Opportunity assessment, eligibility evaluation",
    },
    {
      label: "Team & Billing",
      body: "Role-based access, department management, usage controls",
    },
  ],
  screenshots: [
    {
      src: "/screenshots/government-discovery.png",
      alt: "Discovery interface showing filters, opportunity matching, and priorities",
    },
    {
      src: "/screenshots/government-tracker.png",
      alt: "Application tracker with workflow stages, requirement checklist, and assessment",
    },
    {
      src: "/screenshots/government-workspace.png",
      alt: "Post-award workspace with dashboard, procurement, expenditures, compliance, and closeout tabs",
    },
    {
      src: "/screenshots/government-dashboard.png",
      alt: "Funding dashboard with matched opportunities, application timeline, and award status",
    },
  ] as Screenshot[],
  pricing: [
    {
      plan: "Trial",
      price: "Free",
      cadence: "30 days",
      description: "Evaluate GrantComply for your jurisdiction with Starter limits: up to 3 active grants and 3 team members.",
      cta: { label: "Start Trial", href: "https://app.grantcomply.app/signup" },
    },
    {
      plan: "Starter",
      price: "$4,800",
      cadence: "/year",
      description: "For smaller teams. Discovery, application tracker, and up to 3 active grants and 3 team members.",
      cta: { label: "Get Started", href: "https://app.grantcomply.app/signup" },
    },
    {
      plan: "Professional",
      price: "$14,400",
      cadence: "/year",
      description:
        "For mid-size cities. Advanced compliance, team management.",
      featured: true,
      cta: { label: "Get Started", href: "https://app.grantcomply.app/signup" },
    },
    {
      plan: "Enterprise",
      price: "Custom pricing",
      cadence: "Contact sales",
      description:
        "For large jurisdictions. Custom scope and support — contact us to discuss.",
      cta: ctaContactForPlan("Government Enterprise"),
    },
  ] as PricingTier[],
  cta: {
    headline:
      "See how government teams discover and manage funding at scale.",
    ctas: [CTA_SIGNUP, CTA_DEMO] as CTA[],
  },
};

/* -------------------------------------------------------------- Nonprofit */

export const nonprofit = {
  hero: {
    headline: "Grants without the grants team.",
    subheading:
      "Nonprofits have limited staff, multiple funding sources, and a mission to focus on. They need discovery, eligibility assessment, proposal drafting, and funder relationship management—without needing a dedicated grants consultant.",
    body: "GrantComply unifies discovery (federal opportunities + private foundations) → proposal pipeline (kanban, checklists, staged workflow) → AI-assisted drafting (LOIs, narratives, logic models, budgets) → funder relationship tracking (pipeline, interactions, outcomes). Federal opportunities nationwide, plus Texas private foundations today.",
    ctas: [CTA_SIGNUP, CTA_DEMO] as CTA[],
  },
  problem: {
    heading: "The Reality for Nonprofit Funders",
    cards: [
      {
        icon: "🗺️",
        title: "Scattered Funding Landscape",
        body: "Federal opportunities, foundation databases, local funder lists, announcement newsletters. How do you prioritize? What actually fits?",
      },
      {
        icon: "❓",
        title: "Eligibility Uncertainty",
        body: "Is your organization eligible? Will your budget qualify? What are the real restrictions? Due diligence takes time—time you don't have.",
      },
      {
        icon: "✍️",
        title: "Proposal Bottleneck",
        body: "Proposals require LOIs, logic models, program budgets, narrative sections, compliance statements. That's weeks of work. Or you hire a consultant. Or you don't apply.",
      },
    ] as ProblemCard[],
  },
  steps: [
    {
      kicker: "Discover",
      title: "Federal and private, in one view.",
      body: "Central view of funding opportunities: federal opportunities nationwide and Texas private foundations from their IRS 990-PF filings. Matching shows which align with your mission, capacity, and priorities.",
    },
    {
      kicker: "Assess",
      title: "Fit and capability, side by side.",
      body: "For federal opportunities, a two-part evaluation (private funders get a fit rating): Does this fit our mission and work? Can we actually apply as-is, or would we need to strengthen something first? Clear yes/no/maybe on both. Gap analysis shows the path forward.",
    },
    {
      kicker: "Draft",
      title: "A first draft to start from.",
      body: "AI drafts a first LOI, program narrative, logic model, and budget narrative from the funder's requirements and your organization profile. Your team edits it and submits it to the funder.",
    },
    {
      kicker: "Track",
      title: "Relationships and outcomes, tracked.",
      body: "Proposal pipeline visibility (what you're pursuing, where it is, what's won). Funder relationship tracking (who you've approached, what worked, next steps). Outcomes reporting (what funded, what's underway, what to follow up on).",
    },
  ] as Step[],
  capabilities: [
    {
      label: "Organization Profiles",
      body: "Mission, programs, readiness, team capacity",
    },
    {
      label: "Opportunity Discovery",
      body: "Federal and private funding sources, fit analysis",
    },
    {
      label: "Eligibility Assessment",
      body: "Two-axis evaluation (fit + capability), gap analysis",
    },
    {
      label: "Proposal Pipeline",
      body: "Kanban view, requirement checklists, 4 active stages",
    },
    {
      label: "AI-Assisted Drafting",
      body: "LOIs, narratives, logic models, budget frameworks",
    },
    {
      label: "Funder CRM",
      body: "Relationship tracking, contact management, interaction log",
    },
    {
      label: "Outcomes Reporting",
      body: "Proposal tracking, awards, follow-up visibility",
    },
    {
      label: "Team Management",
      body: "Email invites, role-based access, permissions",
    },
  ],
  roadmapCallout: {
    badge: "Expanding Funder Visibility",
    body: "Funder matching is grounded in documented giving from IRS 990-PF filings — more than 8,000 Texas private foundations today.",
  },
  screenshots: [
    {
      src: "/screenshots/nonprofit-discovery.png",
      alt: "Opportunity discovery showing federal and private sources with fit assessment",
    },
    {
      src: "/screenshots/nonprofit-kanban.png",
      alt: "Proposal kanban with four active stages and archived proposals",
    },
    {
      src: "/screenshots/nonprofit-workspace.png",
      alt: "Proposal workspace with requirements and AI drafts",
    },
    {
      src: "/screenshots/nonprofit-crm.png",
      alt: "Funder CRM with pipeline, contacts, and activity timeline",
    },
  ] as Screenshot[],
  pricing: [
    {
      plan: "Trial",
      price: "Free",
      cadence: "30 days",
      description:
        "Full access for your whole team for 30 days. No credit card required. Upgrade to Premium anytime.",
      featured: true,
      cta: { label: "Start Free", href: "https://app.grantcomply.app/signup" },
    },
    {
      plan: "Premium",
      price: "$999",
      cadence: "/year",
      billing: [
        {
          key: "annual",
          label: "Annual",
          price: "$999",
          cadence: "/year",
          note: "2 months free",
        },
        {
          key: "monthly",
          label: "Monthly",
          price: "$99",
          cadence: "/month",
          note: "Cancel anytime",
        },
      ],
      description:
        "Keeps your team's full access after the trial — funder discovery, proposals, funder CRM, reports, and members.",
      cta: { label: "Get Premium", href: "https://app.grantcomply.app/signup" },
    },
  ] as PricingTier[],
  cta: {
    headline: "Funding is your organization's most accessible revenue source.",
    ctas: [CTA_SIGNUP, CTA_DEMO] as CTA[],
  },
};

/* ------------------------------------------------------------- Healthcare */

export const healthcare = {
  hero: {
    headline: "Hospital funding at scale.",
    subheading:
      "Health systems manage funding from multiple federal, state, foundation, and local sources simultaneously. No single platform integrates discovery, application, and compliance for complex health organizations.",
    body: "GrantComply for healthcare is planned, not built. The idea: the same discover → apply → manage engine we run for cities and nonprofits, adapted to how health systems are funded.",
    ctas: [CTA_CONTACT, CTA_DEMO] as CTA[],
  },
  opportunity: {
    heading: "Why Healthcare Needs GrantComply Now",
    intro: "Health systems are managing:",
    streams: [
      "Federal research and clinical funding (multi-year, complex reporting)",
      "Federal infrastructure and workforce funding (equipment, training, capacity)",
      "Foundation grants (innovation, community benefit, specific programs)",
      "State and local programs (specialized services, clinical support)",
    ],
    problem:
      "Each funding stream has different eligibility rules, compliance requirements, and reporting schedules. Health systems manage this with email, spreadsheets, and fragmented systems. Opportunities get missed. Compliance gaps emerge. Administrative overhead is massive—diverting resources from patient care.",
    approach:
      "What we plan to build: discovery tuned to healthcare priorities and restrictions, eligibility reads aware of healthcare-specific rules, and post-award tracking for multi-year grants, milestones, deadlines, and outcome reporting. None of this is available yet; join the early-access list to shape it.",
  },
  access: {
    live: "Planned",
    cohort: "Early access list open",
    benefits: [
      "Shape the product with your real-world feedback",
      "Hear first when it is ready to use",
    ],
  },
  cta: {
    headline:
      "The most complex funding environment deserves the most thoughtful platform.",
    ctas: [CTA_CONTACT] as CTA[],
  },
};

/* ------------------------------------------------------- Coming verticals */

export const education = {
  hero: {
    headline: "University funding, unified.",
    subheading:
      "Universities pursue funding across research, infrastructure, workforce, and community programs—often with fragmented departmental coordination. Compliance rules vary by source. Collaboration is scattered.",
    body: "Planned. Early access list open.",
    ctas: [CTA_CONTACT] as CTA[],
  },
  cohort: "Early access list open",
  live: "Planned",
};

export const publicSafety = {
  hero: {
    headline: "Equipment and operations funded right.",
    subheading:
      "Fire departments, police departments, and public safety agencies pursue federal, state, and local funding for equipment, training, and operations. Coordination is scattered. Readiness is reactive.",
    body: "Early access is open now: fire and police grant discovery is live for GrantComply government customers. Dedicated department onboarding is planned.",
    ctas: [CTA_CONTACT] as CTA[],
  },
  cohort: "Early access list open",
  live: "Early access now",
};

export const smallBusiness = {
  hero: {
    headline: "Growth funding made simple.",
    subheading:
      "Small business owners need federal, state, and local funding to grow. Most don't know what they qualify for. We plan to help with that.",
    body: "Planned. Early access list open.",
    ctas: [CTA_CONTACT] as CTA[],
  },
  cohort: "Early access list open",
  live: "Planned",
};

/* ---------------------------------------------------------------- Pricing */

export type PricingSegment = {
  key: string;
  label: string;
  tiers: PricingTier[];
  /** Discoverability nudge shown under the cards pointing at the other segment. */
  crossNote: string;
};

export const pricing = {
  heading: "Transparent Pricing",
  sub: "Start with a free 30-day trial. No credit card required.",
  anchor: {
    heading: "One subscription for the whole lifecycle",
    sub: "GrantComply covers the grant lifecycle, from discovery to closeout, in one platform, so your team can do more of the work in-house.",
  },
  segments: [
    {
      key: "government",
      label: "Government",
      tiers: government.pricing,
      crossNote:
        "Nonprofit pricing starts with a free 30-day trial, then Premium at $99/month or $999/year. Toggle above to view.",
    },
    {
      key: "nonprofit",
      label: "Nonprofit",
      tiers: nonprofit.pricing,
      crossNote:
        "Government pricing starts at $4,800/year. Toggle above to view.",
    },
  ] as PricingSegment[],
  coming: ["Healthcare", "Public Safety", "Education", "Small Business"],
  comingNote: "Planned. No pricing yet.",
};

/* --------------------------------------------------------- Footer / nav */

export const nav = {
  // Brief: lead with the two live verticals; drop the coming-soon dropdown.
  links: [
    { label: "Government", href: "/government" },
    { label: "Nonprofit", href: "/nonprofit" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
  ],
  ctas: {
    login: { label: "Login", href: "https://app.grantcomply.app/login" },
    signup: { label: "Start free", href: CTA_SIGNUP.href },
  },
};

export const footer = {
  tagline:
    "One platform for the grant lifecycle, discovery to closeout, for cities, counties, and nonprofits.",
  columns: [
    {
      heading: "Verticals",
      links: VERTICALS.map((v) => ({ label: v.title, href: v.href })),
    },
    {
      heading: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Pricing", href: "/pricing" },
        { label: "Blog", href: "/blog" },
        { label: "Free guides", href: "/guides" },
      ],
    },
    {
      heading: "Legal",
      links: [
        { label: "Privacy", href: "/privacy" },
        { label: "Security", href: "/security" },
        { label: "Terms", href: "/terms" },
      ],
    },
  ],
};

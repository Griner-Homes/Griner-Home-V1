import Link from "next/link";

export const metadata = {
  title: "Brand Brief — Griner Homes",
  description: "Internal positioning, principles, and value map for Griner Homes.",
};

const stakeholdersInternal = [
  "Real estate agents on the team",
  "Design team",
  "Brokers (Remax)",
  "Employees",
  "Marketing team",
  "Clients using Griner Homes for property management",
];

const stakeholdersExternal = [
  "Banks",
  "Bankers (loan officers)",
  "Property managers",
  "Investors",
  "Inspectors",
  "First-time home buyers",
  "Sellers",
  "Third-party listing sites (Zillow, Redfin)",
  "Maintenance & roofers",
  "Neighbors in the neighborhood",
  "Small businesses in the neighborhood",
  "International buyers moving to the DMV",
  "Airbnb / short-term rental owners",
];

const principles = [
  {
    label: "Credible",
    desc: "Up to date on the pulse of the market. Information is sourced and current — not last year's playbook.",
  },
  {
    label: "Efficient",
    desc: "Every interaction provides value. No filler, no wasted clicks.",
  },
  {
    label: "Accessible",
    desc: "Combats an old-fashioned industry. Plain English, modern tools, no gatekeeping.",
  },
  {
    label: "Go-Getter",
    desc: '"Okay, you\'ve been looking at houses — but are you ready to go?" Conviction, follow-through, winning mentality.',
  },
];

const customerJobs = [
  "Look up the school system",
  "Find a realtor (remote or in-person)",
  "Go to open houses on their schedule",
  "Gather paperwork for the lender",
  "Hit deadlines (inspection, financing, closing)",
  "Get emotionally and mentally ready to buy",
  "Understand it's time-consuming — and worth it",
];

const pains = [
  "Don't know where to start",
  "Lease ending soon — pressure to find something fast",
  "Anxiety from the media: \"Am I ever going to afford this?\"",
  "Realtors and family giving conflicting info",
  "Not winning the offer / getting outbid",
  "Unrealistic expectations of what's actually for sale",
  "Pressure from agents trying to force a deal",
];

const gains = [
  "Setting roots and making something a home",
  "Finding the perfect place",
  "Putting money into their own pocket — not a landlord's",
  "Building generational wealth",
  "Creating flexibility for their life",
];

const painRelievers = [
  "Easy-to-use website with reliable info",
  "One place — no jumping between Zillow, Redfin, school sites, crime maps",
  "Feeling secure about the agent",
  "Email alerts for new homes matching their criteria",
];

const gainCreators = [
  "Changing how people see real estate (it's fun, not scary)",
  "Helping users start their financial freedom journey",
  "Educating buyers on how doable this actually is",
];

const needsResolved = [
  { title: "Easy contact with the agent", note: "Direct line to Gloria — no form labyrinth." },
  { title: "Reading about the market", note: "Curated, current, sourced." },
  { title: "Local area information", note: "Restaurants, holiday lights, neighborhood feel — not opinions on schools or crime." },
  { title: "School zoning maps", note: "Embedded official maps, not editorial takes." },
  { title: "Capture leads", note: "Forms that lead to real conversations, not auto-drips." },
];

export default function BrandBriefPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="bg-primary text-primary-foreground px-4 sm:px-6 py-5 flex items-center justify-between gap-3">
        <Link href="/" className="text-lg sm:text-xl font-bold tracking-tight">
          Griner <span className="text-accent">Homes</span>
        </Link>
        <span className="text-xs sm:text-sm uppercase tracking-widest opacity-70 whitespace-nowrap">
          <span className="hidden sm:inline">Internal · </span>Brand Brief
        </span>
      </header>

      {/* Hero */}
      <section className="bg-primary text-primary-foreground px-4 sm:px-6 py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-accent/30 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 rounded-full bg-soft/40 blur-3xl pointer-events-none" />
        <div className="relative max-w-4xl mx-auto">
          <p className="text-accent uppercase tracking-widest text-xs sm:text-sm font-bold mb-3 sm:mb-4">
            Refresher · Read in 5 minutes
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-5 sm:mb-6">
            What we&apos;re building, who it&apos;s for, and why.
          </h1>
          <p className="text-primary-foreground/80 text-base sm:text-lg md:text-xl max-w-2xl">
            A one-page reference for Gloria and the team. The strategy behind the site, in one place,
            so every conversation, listing, and email lands the same way.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-16 sm:space-y-24">

        {/* Vision / how users should feel */}
        <Section number="01" title="How users should feel">
          <div className="grid md:grid-cols-2 gap-8">
            <Card tone="cream">
              <h3 className="text-2xl font-bold mb-4">When they leave the site, they should…</h3>
              <ul className="space-y-3 text-foreground/80">
                <li>• Feel confident enough to <strong>find a house and hire Gloria</strong></li>
                <li>• Feel <strong>comfortable with their decision</strong>, not pressured</li>
                <li>• Think of real estate as a <strong>fun, worthwhile investment</strong> — not something scary</li>
              </ul>
            </Card>
            <Card tone="yellow">
              <h3 className="text-2xl font-bold mb-4">The result we're chasing</h3>
              <p className="text-foreground/80 leading-relaxed">
                A buyer or seller who walks in feeling lost and walks out feeling powerful — and
                trusts Gloria enough to call her first.
              </p>
            </Card>
          </div>
        </Section>

        {/* Principles */}
        <Section number="02" title="Brand principles">
          <p className="text-muted-foreground mb-8 max-w-2xl">
            Every page, email, and conversation should pass these four tests. If it doesn't fit one
            of these, it doesn't ship.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {principles.map((p) => (
              <div
                key={p.label}
                className="bg-card border border-border rounded-2xl p-6 hover:border-primary transition-colors"
              >
                <p className="text-primary font-bold uppercase tracking-widest text-xs mb-3">
                  {p.label}
                </p>
                <p className="text-card-foreground text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Verbalize / value prop */}
        <Section number="03" title="The value proposition, said plainly">
          <div className="bg-ink text-cream rounded-3xl p-6 sm:p-10 md:p-14 relative overflow-hidden">
            <div className="absolute top-8 right-8 w-32 h-32 rounded-full bg-orange opacity-80" />
            <div className="absolute top-16 right-20 w-24 h-24 bg-yellow rotate-45" />

            <div className="relative space-y-6 text-lg leading-relaxed max-w-2xl">
              <p>
                <span className="text-yellow font-bold">What we offer:</span> a way to search homes
                in DC, Maryland, and Northern Virginia, and a direct line to a realtor who knows the area.
              </p>
              <p>
                <span className="text-yellow font-bold">So that you can:</span> reduce the risk of
                buying, build something for future generations, reframe how you see real estate,
                feel powerful and in control, and obtain real hope for your life.
              </p>
              <p>
                <span className="text-yellow font-bold">By:</span> understanding the proper path —
                step by step, with a guide who's done it hundreds of times.
              </p>
            </div>
          </div>
        </Section>

        {/* Stakeholder map */}
        <Section number="04" title="Stakeholders">
          <p className="text-muted-foreground mb-8 max-w-2xl">
            Anyone the business touches — directly or indirectly. The closer to the center, the
            more day-to-day influence on the experience.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-primary text-primary-foreground rounded-2xl p-8">
              <p className="uppercase tracking-widest text-xs font-bold opacity-70 mb-4">Internal</p>
              <ul className="space-y-2">
                {stakeholdersInternal.map((s) => (
                  <li key={s} className="flex gap-2">
                    <span className="text-accent">●</span> {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-card border border-border rounded-2xl p-8">
              <p className="uppercase tracking-widest text-xs font-bold text-muted-foreground mb-4">
                External
              </p>
              <ul className="space-y-2 text-card-foreground">
                {stakeholdersExternal.map((s) => (
                  <li key={s} className="flex gap-2">
                    <span className="text-highlight">●</span> {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Value map: jobs / pains / gains */}
        <Section number="05" title="Customer profile">
          <p className="text-muted-foreground mb-8 max-w-2xl">
            What our buyer is actually trying to do, what's getting in their way, and what a great
            outcome looks like to them.
          </p>
          <div className="grid lg:grid-cols-3 gap-6">
            <ListCard tone="cream" label="Jobs" items={customerJobs} />
            <ListCard tone="pink" label="Pains" items={pains} />
            <ListCard tone="yellow" label="Gains" items={gains} />
          </div>
        </Section>

        {/* Value map: how we deliver */}
        <Section number="06" title="How the site delivers value">
          <div className="grid md:grid-cols-2 gap-6">
            <ListCard tone="orange" label="Pain Relievers" items={painRelievers} />
            <ListCard tone="blue" label="Gain Creators" items={gainCreators} />
          </div>
        </Section>

        {/* Needs resolved */}
        <Section number="07" title="What this product resolves">
          <p className="text-muted-foreground mb-8 max-w-2xl">
            Concrete features that map back to a stated user need. If a feature isn't on this list,
            it should earn a spot.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {needsResolved.map((n) => (
              <div
                key={n.title}
                className="bg-card border border-border rounded-2xl p-6"
              >
                <p className="font-bold text-foreground mb-1">{n.title}</p>
                <p className="text-muted-foreground text-sm">{n.note}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Footer note */}
        <div className="border-t border-border pt-8 text-sm text-muted-foreground">
          <p>
            This page is internal. If you spot something stale or a principle that no longer reflects
            how Gloria actually works, edit the source at{" "}
            <code className="bg-muted px-2 py-0.5 rounded text-xs">
              src/app/brand-brief/page.tsx
            </code>{" "}
            and commit a note about why.
          </p>
        </div>
      </div>
    </main>
  );
}

/* ---------- helpers ---------- */

function Section({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="flex items-baseline gap-3 sm:gap-4 mb-6 sm:mb-8">
        <span className="text-highlight font-mono text-xs sm:text-sm font-bold">{number}</span>
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

function Card({
  tone,
  children,
}: {
  tone: "cream" | "yellow" | "pink" | "orange" | "blue";
  children: React.ReactNode;
}) {
  const toneMap: Record<string, string> = {
    cream: "bg-card text-card-foreground border border-border",
    yellow: "bg-accent text-accent-foreground",
    pink: "bg-soft text-ink",
    orange: "bg-highlight text-cream",
    blue: "bg-primary text-primary-foreground",
  };
  return <div className={`rounded-2xl p-8 ${toneMap[tone]}`}>{children}</div>;
}

function ListCard({
  tone,
  label,
  items,
}: {
  tone: "cream" | "yellow" | "pink" | "orange" | "blue";
  label: string;
  items: string[];
}) {
  const toneMap: Record<string, string> = {
    cream: "bg-card text-card-foreground border border-border",
    yellow: "bg-accent text-accent-foreground",
    pink: "bg-soft text-ink",
    orange: "bg-highlight text-cream",
    blue: "bg-primary text-primary-foreground",
  };
  return (
    <div className={`rounded-2xl p-8 ${toneMap[tone]}`}>
      <p className="uppercase tracking-widest text-xs font-bold opacity-80 mb-4">{label}</p>
      <ul className="space-y-2 text-sm leading-relaxed">
        {items.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}

import ListingCard from "@/components/ListingCard";
import Link from "next/link";

interface SearchParams {
  q?: string;
  beds?: string;
  maxPrice?: string;
}

async function getListings(params: SearchParams) {
  const qs = new URLSearchParams();
  if (params.q) qs.set("q", params.q);
  if (params.beds) qs.set("beds", params.beds);
  if (params.maxPrice) qs.set("maxPrice", params.maxPrice);

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"}/api/listings?${qs.toString()}`,
    { cache: "no-store" }
  );

  if (!res.ok) return [];
  return res.json();
}

export default async function ListingsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const listings = await getListings(params);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between gap-4">
        <Link href="/" className="text-lg sm:text-xl font-bold tracking-tight">
          Griner <span className="text-primary">Homes</span>
        </Link>
        <nav className="flex items-center gap-3 sm:gap-6 text-sm">
          <Link
            href="/"
            className="text-muted-foreground hover:text-primary transition-colors whitespace-nowrap"
          >
            ← New search
          </Link>
          <a
            href="#contact"
            className="hidden sm:inline-block bg-ink text-cream rounded-full px-4 sm:px-5 py-2 hover:bg-primary transition-colors whitespace-nowrap"
          >
            Talk to Gloria
          </a>
        </nav>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-12 sm:pb-16 relative">
        <p className="font-mono uppercase tracking-[0.2em] text-[10px] sm:text-xs font-bold text-highlight mb-3 sm:mb-4">
          {listings.length} {listings.length === 1 ? "result" : "results"}
        </p>
        <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-black tracking-tight max-w-4xl">
          {params.q ? (
            <>
              Homes near <span className="text-primary italic">{params.q}</span>.
            </>
          ) : (
            <>
              Every home, <span className="text-primary italic">all in one place</span>.
            </>
          )}
        </h1>

        {/* Filter chips */}
        {(params.beds || params.maxPrice) && (
          <div className="mt-6 flex flex-wrap gap-2">
            {params.beds && (
              <span className="bg-soft text-ink text-xs font-bold uppercase tracking-widest rounded-full px-3 py-1">
                {params.beds}+ beds
              </span>
            )}
            {params.maxPrice && (
              <span className="bg-accent text-ink text-xs font-bold uppercase tracking-widest rounded-full px-3 py-1">
                Under ${(Number(params.maxPrice) / 1000).toLocaleString()}k
              </span>
            )}
          </div>
        )}
      </section>

      {/* Quiz nudge banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-8">
        <div className="bg-accent rounded-3xl px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1">
            <p className="font-bold text-ink leading-snug">
              Not sure which neighborhood is right for you?
            </p>
            <p className="text-ink/60 text-sm mt-0.5">
              Take our 2-minute relocation quiz for a personalized match.
            </p>
          </div>
          <a
            href="/quiz"
            className="shrink-0 bg-ink text-cream font-bold rounded-full px-5 py-2.5 hover:bg-primary transition-colors text-sm whitespace-nowrap"
          >
            Find My Neighborhood →
          </a>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 sm:pb-24">
        {listings.length === 0 ? (
          <div className="bg-card border border-border rounded-3xl py-24 text-center">
            <p className="text-2xl font-bold mb-2">No matches yet.</p>
            <p className="text-muted-foreground mb-8">
              Try a broader search or a different neighborhood.
            </p>
            <Link
              href="/"
              className="inline-block bg-primary text-primary-foreground font-bold rounded-full px-6 py-3 hover:opacity-90 transition-opacity"
            >
              ← Try a new search
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((listing: { mlsId: string }) => (
              <ListingCard key={listing.mlsId} listing={listing as never} />
            ))}
          </div>
        )}
      </section>

      {/* Footer CTA */}
      <section
        id="contact"
        className="bg-ink text-cream py-20 sm:py-24 px-4 sm:px-6 relative overflow-hidden"
      >
        <div className="absolute -top-20 right-10 w-72 h-72 rounded-full bg-primary opacity-90" />
        <div className="absolute -bottom-32 -left-10 w-96 h-96 bg-accent rotate-45 opacity-90" />
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="font-mono uppercase tracking-[0.2em] text-xs font-bold text-accent mb-4">
            Found one you love?
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-6">
            Let&apos;s go see it.
          </h2>
          <p className="text-cream/70 text-lg mb-10 max-w-xl mx-auto">
            Gloria will set up a private tour, pull comps, and walk you through what to look for —
            no pressure, no scripts.
          </p>
          <a
            href="mailto:gloria@grinerhomes.com"
            className="inline-block bg-accent text-ink font-bold rounded-full px-8 py-4 hover:bg-cream transition-colors"
          >
            Email Gloria →
          </a>
        </div>
      </section>
    </main>
  );
}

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
    <main className="min-h-screen bg-stone-50">
      <header className="bg-stone-900 text-white px-6 py-5 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Griner <span className="text-amber-400">Homes</span>
        </Link>
        <Link
          href="/"
          className="text-stone-300 hover:text-white text-sm transition-colors"
        >
          ← New Search
        </Link>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold text-stone-900 mb-2">
          {params.q ? `Homes near "${params.q}"` : "Available Listings"}
        </h1>
        <p className="text-stone-500 mb-8">{listings.length} results found</p>

        {listings.length === 0 ? (
          <div className="text-center py-24 text-stone-400">
            <p className="text-lg">No listings found for your search.</p>
            <Link href="/" className="mt-4 inline-block text-amber-500 hover:underline">
              Try a new search
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {listings.map((listing: { mlsId: string }) => (
              <ListingCard key={listing.mlsId} listing={listing as never} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

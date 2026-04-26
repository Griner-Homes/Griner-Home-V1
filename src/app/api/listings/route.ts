import { NextRequest, NextResponse } from "next/server";
import mockListings from "@/data/mock-listings.json";

// Currently using local mock DMV listings.
// To swap in real Bright MLS data via SimplyRETS or another IDX provider,
// replace this filter logic with a fetch() to that API. Keep the same
// response shape and the rest of the app works unchanged.

interface Listing {
  mlsId: string;
  listPrice: number;
  property: { bedrooms: number; bathsFull: number; area: number; type: string };
  address: { full: string; city: string; state: string; postalCode: string };
  photos: string[];
}

const listings = mockListings as Listing[];

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const q = searchParams.get("q")?.trim().toLowerCase();
  const beds = searchParams.get("beds");
  const maxPrice = searchParams.get("maxPrice");
  const limit = Number(searchParams.get("limit")) || 24;

  let results = listings;

  if (q) {
    results = results.filter(
      (l) =>
        l.address.full.toLowerCase().includes(q) ||
        l.address.city.toLowerCase().includes(q) ||
        l.address.state.toLowerCase() === q ||
        l.address.postalCode.startsWith(q)
    );
  }

  if (beds) {
    const min = parseInt(beds, 10);
    if (!isNaN(min)) results = results.filter((l) => l.property.bedrooms >= min);
  }

  if (maxPrice) {
    const max = parseInt(maxPrice, 10);
    if (!isNaN(max)) results = results.filter((l) => l.listPrice <= max);
  }

  return NextResponse.json(results.slice(0, limit));
}

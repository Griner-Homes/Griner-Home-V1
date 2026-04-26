import { NextRequest, NextResponse } from "next/server";

// SimplyRETS sandbox — free demo data, covers realistic DC/MD area listings.
// Swap SIMPLYRETS_USER / SIMPLYRETS_PASS env vars for your real Bright MLS credentials.
const SIMPLYRETS_BASE = "https://api.simplyrets.com/properties";
const USER = process.env.SIMPLYRETS_USER ?? "simplyrets";
const PASS = process.env.SIMPLYRETS_PASS ?? "simplyrets";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;

  const params = new URLSearchParams();
  params.set("limit", searchParams.get("limit") ?? "12");

  const q = searchParams.get("q");
  if (q) params.set("q", q);

  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  if (minPrice) params.set("minprice", minPrice);
  if (maxPrice) params.set("maxprice", maxPrice);

  const beds = searchParams.get("beds");
  if (beds) params.set("minbeds", beds);

  const type = searchParams.get("type");
  if (type) params.set("type", type);

  const url = `${SIMPLYRETS_BASE}?${params.toString()}`;

  const res = await fetch(url, {
    headers: {
      Authorization: `Basic ${Buffer.from(`${USER}:${PASS}`).toString("base64")}`,
    },
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    return NextResponse.json({ error: "Failed to fetch listings" }, { status: res.status });
  }

  const data = await res.json();
  return NextResponse.json(data);
}

import Hero from "@/components/Hero";
import ListingShowcase from "@/components/ListingShowcase";
import allListings from "@/data/mock-listings.json";

const TODAY = new Date("2026-04-26").getTime();
const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;

export default function Home() {
  const listings = allListings as Array<{
    mlsId: string;
    listPrice: number;
    previousPrice?: number;
    listedDate?: string;
    property: { bedrooms: number; bathsFull: number; area: number; type: string };
    address: { full: string; city: string; state: string; postalCode: string };
    photos: string[];
  }>;

  const justListed = listings
    .filter((l) => l.listedDate && TODAY - new Date(l.listedDate).getTime() <= SEVEN_DAYS)
    .sort((a, b) => new Date(b.listedDate!).getTime() - new Date(a.listedDate!).getTime())
    .slice(0, 4);

  const priceDrops = listings
    .filter((l) => l.previousPrice && l.previousPrice > l.listPrice)
    .sort(
      (a, b) =>
        b.previousPrice! - b.listPrice - (a.previousPrice! - a.listPrice)
    )
    .slice(0, 4);

  return (
    <main>
      <Hero />

      <ListingShowcase
        eyebrow="Just Listed · This Week"
        title="Fresh on the market."
        subtitle="Homes that just hit the MLS across DC, Maryland, and Northern Virginia."
        listings={justListed}
        href="/listings"
        hrefLabel="See all listings →"
      />

      <div className="bg-card">
        <ListingShowcase
          eyebrow="Price Drops"
          title="Recently reduced."
          subtitle="Sellers are sharpening their pencils — these came down in price recently."
          listings={priceDrops}
          href="/listings"
          variant="primary"
        />
      </div>
    </main>
  );
}

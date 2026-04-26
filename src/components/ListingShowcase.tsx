import Link from "next/link";
import ListingCard from "./ListingCard";

interface Listing {
  mlsId: string;
  listPrice: number;
  previousPrice?: number;
  listedDate?: string;
  property: { bedrooms: number; bathsFull: number; area: number; type: string };
  address: { full: string; city: string; state: string; postalCode: string };
  photos: string[];
}

interface Props {
  eyebrow: string;
  title: string;
  subtitle?: string;
  listings: Listing[];
  href?: string;
  hrefLabel?: string;
  variant?: "default" | "primary";
}

export default function ListingShowcase({
  eyebrow,
  title,
  subtitle,
  listings,
  href,
  hrefLabel = "View all →",
  variant = "default",
}: Props) {
  if (listings.length === 0) return null;

  const titleColor = variant === "primary" ? "text-primary" : "text-foreground";

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-8 sm:mb-10 gap-4 sm:gap-6">
        <div>
          <p className="font-mono uppercase tracking-[0.2em] text-[10px] sm:text-xs font-bold text-highlight mb-3">
            {eyebrow}
          </p>
          <h2
            className={`font-heading text-3xl sm:text-4xl md:text-5xl font-black tracking-tight ${titleColor}`}
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 text-muted-foreground text-base sm:text-lg max-w-xl">{subtitle}</p>
          )}
        </div>
        {href && (
          <Link
            href={href}
            className="text-foreground font-bold underline underline-offset-4 hover:text-primary transition-colors"
          >
            {hrefLabel}
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {listings.map((listing) => (
          <ListingCard key={listing.mlsId} listing={listing} />
        ))}
      </div>
    </section>
  );
}

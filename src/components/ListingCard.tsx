interface Listing {
  mlsId: string;
  listPrice: number;
  previousPrice?: number;
  listedDate?: string;
  property: {
    bedrooms: number;
    bathsFull: number;
    area: number;
    type: string;
  };
  address: {
    full: string;
    city: string;
    state: string;
    postalCode: string;
  };
  photos: string[];
}

const TODAY = new Date("2026-04-26");
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

function isJustListed(date?: string): boolean {
  if (!date) return false;
  const listed = new Date(date);
  return TODAY.getTime() - listed.getTime() <= SEVEN_DAYS_MS;
}

export default function ListingCard({ listing }: { listing: Listing }) {
  const photo = listing.photos?.[0];
  const { address, property, listPrice, previousPrice, listedDate } = listing;
  const justListed = isJustListed(listedDate);
  const drop = previousPrice && previousPrice > listPrice ? previousPrice - listPrice : null;

  return (
    <article className="group bg-card border border-border rounded-3xl overflow-hidden hover:border-primary transition-colors">
      <div className="relative aspect-[4/3] bg-muted overflow-hidden">
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo}
            alt={address.full}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground text-sm font-mono uppercase tracking-widest">
            No photo
          </div>
        )}

        <div className="absolute top-4 left-4 flex flex-col gap-2 items-start">
          {justListed && (
            <span className="bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              Just Listed
            </span>
          )}
          {drop && (
            <span className="bg-highlight text-cream text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              −${drop.toLocaleString()}
            </span>
          )}
          {!justListed && !drop && (
            <span className="bg-accent text-ink text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              {property.type ?? "Residential"}
            </span>
          )}
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-baseline gap-3">
          <p className="text-3xl font-black text-foreground tracking-tight">
            ${listPrice.toLocaleString()}
          </p>
          {previousPrice && previousPrice > listPrice && (
            <p className="text-sm text-muted-foreground line-through">
              ${previousPrice.toLocaleString()}
            </p>
          )}
        </div>
        <p className="text-foreground text-sm mt-2 truncate">{address.full}</p>
        <p className="text-muted-foreground text-xs font-mono uppercase tracking-widest mt-1">
          {address.city}, {address.state} {address.postalCode}
        </p>
        <div className="mt-5 pt-4 border-t border-border flex gap-4 text-sm font-mono text-muted-foreground uppercase tracking-widest">
          <span>{property.bedrooms} bd</span>
          <span>·</span>
          <span>{property.bathsFull} ba</span>
          <span>·</span>
          <span>{property.area?.toLocaleString()} sqft</span>
        </div>
      </div>
    </article>
  );
}

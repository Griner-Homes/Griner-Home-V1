interface Listing {
  mlsId: string;
  listPrice: number;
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

export default function ListingCard({ listing }: { listing: Listing }) {
  const photo = listing.photos?.[0];
  const { address, property, listPrice } = listing;

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
      <div className="relative h-52 bg-stone-200 overflow-hidden">
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo}
            alt={address.full}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-stone-400 text-sm">
            No photo available
          </div>
        )}
        <span className="absolute top-3 left-3 bg-amber-400 text-stone-900 text-xs font-semibold px-2 py-1 rounded-full">
          {property.type ?? "Residential"}
        </span>
      </div>
      <div className="p-5">
        <p className="text-2xl font-bold text-stone-900">
          ${listPrice.toLocaleString()}
        </p>
        <p className="text-stone-600 text-sm mt-1 truncate">{address.full}</p>
        <p className="text-stone-400 text-xs">
          {address.city}, {address.state} {address.postalCode}
        </p>
        <div className="mt-4 flex gap-4 text-sm text-stone-600">
          <span>{property.bedrooms} bd</span>
          <span>{property.bathsFull} ba</span>
          <span>{property.area?.toLocaleString()} sqft</span>
        </div>
      </div>
    </div>
  );
}

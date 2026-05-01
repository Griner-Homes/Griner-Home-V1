"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { NeighborhoodMatch } from "@/data/quiz-logic";
import { buildShareableUrl } from "@/data/quiz-logic";
import allListings from "@/data/mock-listings.json";

interface Listing {
  mlsId: string;
  listPrice: number;
  address: { full: string; city: string; state: string };
  photos: string[];
  property: { bedrooms: number; bathsFull: number; area: number; type: string };
}

function getListingsForNeighborhood(searchTerms: string[]): Listing[] {
  return (allListings as Listing[])
    .filter((l) =>
      searchTerms.some(
        (term) =>
          l.address.full.toLowerCase().includes(term.toLowerCase()) ||
          l.address.city.toLowerCase().includes(term.toLowerCase()),
      ),
    )
    .slice(0, 3);
}

function formatPrice(price: number) {
  if (price >= 1000000) return `$${(price / 1000000).toFixed(1)}M`;
  return `$${(price / 1000).toFixed(0)}k`;
}

interface ResultsViewProps {
  matches: NeighborhoodMatch[];
  firstName?: string;
  skipped?: boolean;
}

export default function ResultsView({ matches, firstName, skipped }: ResultsViewProps) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url = `${window.location.origin}${buildShareableUrl(matches)}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy this link to share your results:", url);
    }
  }

  return (
    <div className="space-y-8">
      {/* Personalized subhead */}
      <div>
        <p className="text-muted-foreground text-base leading-relaxed">
          {firstName
            ? `Based on your answers, ${firstName}, here are the neighborhoods we think you'll love.`
            : "Based on your answers, here are the neighborhoods we think you'll love."}
          {skipped && (
            <span className="block mt-2 text-sm">
              These are your quick-preview matches.{" "}
              <Link href="/quiz" className="text-primary underline underline-offset-4">
                Take the full quiz
              </Link>{" "}
              for a personalized guide from Gloria.
            </span>
          )}
        </p>
      </div>

      {/* Match cards */}
      <div className="space-y-6">
        {matches.map((match, i) => {
          const listings = getListingsForNeighborhood(match.profile.searchTerms);
          return (
            <div
              key={match.profile.key}
              className="bg-card border border-border rounded-3xl overflow-hidden"
            >
              {/* Card header */}
              <div className="px-6 pt-6 pb-4">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-highlight font-bold">
                      #{i + 1} Match · {match.profile.state}
                    </span>
                    <h3 className="font-heading text-2xl font-black mt-1 leading-tight">
                      {match.profile.displayName}
                    </h3>
                  </div>
                  <div className="bg-muted rounded-xl px-3 py-1.5 text-right shrink-0">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                      avg buy
                    </p>
                    <p className="font-bold text-sm text-foreground">
                      {formatPrice(match.profile.avgBuyPrice)}
                    </p>
                  </div>
                </div>

                {/* Match reasons */}
                <div className="space-y-1.5">
                  {match.matchReasons.map((reason) => (
                    <div key={reason} className="flex items-start gap-2">
                      <span className="text-primary font-bold text-sm mt-0.5 shrink-0">✓</span>
                      <span className="text-sm text-muted-foreground leading-snug">{reason}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Listing thumbnails */}
              {listings.length > 0 && (
                <div className="px-6 pb-2">
                  <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
                    {listings.map((listing) => (
                      <div
                        key={listing.mlsId}
                        className="shrink-0 w-28 rounded-xl overflow-hidden border border-border"
                      >
                        <div className="relative h-20 w-28">
                          <Image
                            src={listing.photos[0]}
                            alt={listing.address.full}
                            fill
                            className="object-cover"
                            sizes="112px"
                          />
                        </div>
                        <div className="px-2 py-1.5">
                          <p className="text-xs font-bold truncate">
                            {formatPrice(listing.listPrice)}
                          </p>
                          <p className="text-[10px] text-muted-foreground truncate font-mono">
                            {listing.property.bedrooms}bd · {listing.property.type}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA */}
              <div className="px-6 pb-6 pt-2">
                <Link
                  href={`/listings?q=${encodeURIComponent(match.profile.key)}`}
                  className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:text-primary/80 transition-colors underline underline-offset-4"
                >
                  Browse listings in {match.profile.displayName} →
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Call to action with Gloria */}
      <div className="bg-ink text-cream rounded-3xl p-6 space-y-4">
        <p className="font-mono text-[10px] uppercase tracking-widest text-accent font-bold">
          Ready to take the next step?
        </p>
        <h3 className="font-heading text-2xl font-black leading-tight">
          Want Gloria to walk you through these?
        </h3>
        <p className="text-cream/70 text-sm leading-relaxed">
          She&rsquo;ll pull recent comps, answer your questions, and tell you what each neighborhood is
          really like right now — no pressure, no scripts.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href="mailto:gloria@grinerhomes.com"
            className="flex-1 text-center bg-accent text-ink font-bold rounded-full px-6 py-3 hover:bg-yellow-300 transition-colors text-sm"
          >
            Email Gloria →
          </a>
          <Link
            href="/listings"
            className="flex-1 text-center border border-cream/30 text-cream font-bold rounded-full px-6 py-3 hover:border-cream/60 transition-colors text-sm"
          >
            Browse all listings
          </Link>
        </div>
      </div>

      {/* Share */}
      <div className="text-center">
        <p className="text-sm text-muted-foreground mb-3">
          Relocating with a partner or roommate? Share your results.
        </p>
        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-2 text-sm font-bold text-foreground border border-border rounded-full px-5 py-2.5 hover:border-primary hover:text-primary transition-colors"
        >
          {copied ? "Link copied!" : "Share results →"}
        </button>
      </div>
    </div>
  );
}

"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import { getProfileByKey } from "@/data/neighborhood-profiles";
import ResultsView from "@/components/quiz/ResultsView";
import type { NeighborhoodMatch } from "@/data/quiz-logic";

function SharedResults() {
  const params = useSearchParams();
  const raw = params.get("neighborhoods") ?? "";
  const keys = raw
    .split(",")
    .map((k) => decodeURIComponent(k.trim()))
    .filter(Boolean)
    .slice(0, 3);

  const matches: NeighborhoodMatch[] = keys
    .map((key) => {
      const profile = getProfileByKey(key);
      if (!profile) return null;
      return {
        profile,
        score: 0,
        matchReasons: [profile.description],
      };
    })
    .filter((m): m is NeighborhoodMatch => m !== null);

  if (matches.length === 0) {
    return (
      <div className="text-center py-24 space-y-4">
        <p className="text-2xl font-bold">No results found.</p>
        <p className="text-muted-foreground">
          This link may be outdated. Take the quiz for fresh matches.
        </p>
        <Link
          href="/quiz"
          className="inline-block bg-primary text-primary-foreground font-bold rounded-full px-6 py-3 hover:bg-primary/90 transition-colors"
        >
          Take the Quiz →
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="font-mono text-[10px] uppercase tracking-widest text-highlight font-bold">
          Shared results
        </p>
        <h1 className="font-heading text-4xl font-black leading-tight">
          Neighborhood matches from a friend.
        </h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          Someone shared their relocation quiz results with you. Want your own personalized match?
        </p>
      </div>

      <Link
        href="/quiz"
        className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold rounded-full px-5 py-2.5 hover:bg-primary/90 transition-colors text-sm"
      >
        Take the quiz yourself →
      </Link>

      <ResultsView matches={matches} skipped />
    </div>
  );
}

export default function SharedResultsPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="px-4 sm:px-6 py-5 flex items-center justify-between max-w-xl mx-auto w-full">
        <Link href="/" className="text-base font-bold tracking-tight">
          Griner <span className="text-primary">Homes</span>
        </Link>
        <a
          href="mailto:gloria@grinerhomes.com"
          className="text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          Talk to Gloria
        </a>
      </header>
      <main className="flex-1 px-4 sm:px-6 py-6 sm:py-10 max-w-xl mx-auto w-full">
        <Suspense
          fallback={
            <div className="text-center py-24 text-muted-foreground">Loading results…</div>
          }
        >
          <SharedResults />
        </Suspense>
      </main>
    </div>
  );
}

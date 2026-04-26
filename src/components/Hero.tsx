"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Hero() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [beds, setBeds] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (beds) params.set("beds", beds);
    if (maxPrice) params.set("maxPrice", maxPrice);
    router.push(`/listings?${params.toString()}`);
  }

  return (
    <section className="relative flex items-center justify-center min-h-screen bg-stone-900 text-white overflow-hidden">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 opacity-90" />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center">
        <p className="text-amber-400 uppercase tracking-widest text-sm font-semibold mb-4">
          Washington DC &amp; Maryland
        </p>
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
          Find Your
          <span className="block text-amber-400">Perfect Home</span>
        </h1>
        <p className="text-stone-300 text-lg md:text-xl max-w-xl mx-auto mb-12">
          Browse hundreds of listings across DC, Maryland, and Northern Virginia.
          Your next chapter starts here.
        </p>

        <form
          onSubmit={handleSearch}
          className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 flex flex-col md:flex-row gap-4"
        >
          <input
            type="text"
            placeholder="City, ZIP, or neighborhood"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          <select
            value={beds}
            onChange={(e) => setBeds(e.target.value)}
            className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <option value="">Any beds</option>
            <option value="1">1+ beds</option>
            <option value="2">2+ beds</option>
            <option value="3">3+ beds</option>
            <option value="4">4+ beds</option>
          </select>
          <select
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <option value="">Any price</option>
            <option value="400000">Under $400k</option>
            <option value="600000">Under $600k</option>
            <option value="800000">Under $800k</option>
            <option value="1000000">Under $1M</option>
            <option value="1500000">Under $1.5M</option>
          </select>
          <button
            type="submit"
            className="bg-amber-400 hover:bg-amber-300 text-stone-900 font-semibold rounded-xl px-8 py-3 transition-colors whitespace-nowrap"
          >
            Search Homes
          </button>
        </form>

        <p className="mt-6 text-stone-400 text-sm">
          Powered by live MLS data &mdash; updated daily
        </p>
      </div>
    </section>
  );
}

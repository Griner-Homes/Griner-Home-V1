"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { searchLocations, type DMVLocation } from "@/data/dmv-locations";

const bedsItems = [
  { label: "Any beds", value: "any" },
  { label: "1+ beds", value: "1" },
  { label: "2+ beds", value: "2" },
  { label: "3+ beds", value: "3" },
  { label: "4+ beds", value: "4" },
];

const priceItems = [
  { label: "Any price", value: "any" },
  { label: "Under $400k", value: "400000" },
  { label: "Under $600k", value: "600000" },
  { label: "Under $800k", value: "800000" },
  { label: "Under $1M", value: "1000000" },
  { label: "Under $1.5M", value: "1500000" },
];

export default function Hero() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [beds, setBeds] = useState("any");
  const [maxPrice, setMaxPrice] = useState("any");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const suggestions = searchLocations(query);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  function selectSuggestion(loc: DMVLocation) {
    setQuery(loc.name);
    setShowSuggestions(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!showSuggestions || suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && suggestions[activeIndex]) {
      e.preventDefault();
      selectSuggestion(suggestions[activeIndex]);
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
    }
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (beds && beds !== "any") params.set("beds", beds);
    if (maxPrice && maxPrice !== "any") params.set("maxPrice", maxPrice);
    router.push(`/listings?${params.toString()}`);
  }

  return (
    <section className="relative min-h-screen bg-background text-foreground overflow-hidden">
      {/* Top bar */}
      <header className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between gap-4">
        <Link href="/" className="text-lg sm:text-xl font-bold tracking-tight">
          Griner <span className="text-primary">Homes</span>
        </Link>
        <nav className="flex items-center gap-3 sm:gap-6 text-sm">
          <Link
            href="/listings"
            className="hidden sm:inline hover:text-primary transition-colors"
          >
            Listings
          </Link>
          <Link
            href="/brand-brief"
            className="hidden md:inline text-muted-foreground hover:text-primary transition-colors"
          >
            Brand Brief
          </Link>
          <a
            href="#contact"
            className="bg-ink text-cream rounded-full px-4 sm:px-5 py-2 hover:bg-primary transition-colors whitespace-nowrap"
          >
            Talk to Gloria
          </a>
        </nav>
      </header>

      {/* Floating Bauhaus shapes — desktop layout. Reduced on mobile to keep the headline clear. */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Yellow diamond — smaller on mobile, big on desktop */}
        <div className="absolute -top-8 -right-12 w-40 h-40 md:top-24 md:-right-0 md:w-72 md:h-72 bg-accent rotate-45 opacity-90" />
        {/* Blue circle — smaller on mobile, layered with diamond on desktop */}
        <div className="absolute top-2 -right-4 w-32 h-32 md:top-40 md:right-[14%] md:w-56 md:h-56 rounded-full bg-primary opacity-90" />
        {/* Pink square — desktop only */}
        <div className="hidden md:block absolute bottom-[34%] right-[10%] w-32 h-32 bg-soft" />
        {/* Orange circle — desktop only */}
        <div className="hidden md:block absolute bottom-[14%] right-[4%] w-24 h-24 rounded-full bg-highlight opacity-95" />
        {/* Asterisk — desktop only */}
        <svg
          className="hidden md:block absolute top-[58%] right-[28%] w-12 h-12 text-ink"
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <line x1="50" y1="0" x2="50" y2="100" />
          <line x1="0" y1="50" x2="100" y2="50" />
          <line x1="15" y1="15" x2="85" y2="85" />
          <line x1="85" y1="15" x2="15" y2="85" />
        </svg>
      </div>

      {/* Headline */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-12 pb-10">
        <p className="text-highlight font-mono uppercase tracking-[0.2em] text-[10px] sm:text-xs font-bold mb-4 sm:mb-6">
          DC · Maryland · Northern Virginia
        </p>
        <h1 className="font-heading text-[16vw] sm:text-[14vw] md:text-[10vw] lg:text-[140px] font-black leading-[0.9] tracking-tight max-w-5xl">
          We put the
          <span className="block text-primary italic">home in</span>
          <span className="block">hometown.</span>
        </h1>
        <p className="mt-6 sm:mt-8 max-w-2xl text-base sm:text-lg md:text-xl text-muted-foreground">
          Real estate doesn&apos;t have to be scary. Browse live DMV listings &mdash; Gloria handles the rest.
        </p>
      </div>

      {/* Search */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
        <form
          onSubmit={handleSearch}
          className="bg-card border border-border rounded-3xl p-4 md:p-5 flex flex-col md:flex-row gap-3 shadow-lg"
        >
          <div ref={containerRef} className="relative flex-1">
            <Input
              type="text"
              placeholder="City, ZIP, or neighborhood"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              className="h-12 w-full text-base bg-background"
            />
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-xl shadow-xl overflow-hidden z-50">
                {suggestions.map((loc, i) => (
                  <button
                    key={`${loc.city}-${loc.zip}-${loc.name}`}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      selectSuggestion(loc);
                    }}
                    onMouseEnter={() => setActiveIndex(i)}
                    className={`w-full flex items-center justify-between px-4 py-3 text-left transition-colors ${
                      i === activeIndex ? "bg-muted" : "bg-card"
                    }`}
                  >
                    <span className="font-medium text-foreground">{loc.name}</span>
                    <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                      {loc.city !== loc.name ? `${loc.city}, ` : ""}
                      {loc.state} · {loc.zip}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <Select items={bedsItems} value={beds} onValueChange={(v) => setBeds(v ?? "any")}>
            <SelectTrigger className="h-12! min-w-[140px] bg-background text-base">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {bedsItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Select items={priceItems} value={maxPrice} onValueChange={(v) => setMaxPrice(v ?? "any")}>
            <SelectTrigger className="h-12! min-w-[160px] bg-background text-base">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {priceItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Button
            type="submit"
            className="h-12 px-8 bg-ink text-cream hover:bg-primary font-bold whitespace-nowrap"
          >
            Search Homes →
          </Button>
        </form>

        <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3 sm:gap-4 text-sm text-muted-foreground">
          <p className="font-mono uppercase tracking-widest text-[10px] sm:text-xs">
            Powered by live MLS data · Updated daily
          </p>
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
            <span className="font-mono text-xs">Try:</span>
            {["Bethesda", "Capitol Hill", "Silver Spring", "Arlington"].map((q) => (
              <button
                key={q}
                onClick={() => router.push(`/listings?q=${encodeURIComponent(q)}`)}
                className="text-foreground hover:text-primary underline underline-offset-4 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Quiz CTA */}
        <div className="mt-8 sm:mt-10 bg-ink text-cream rounded-3xl px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1">
            <p className="font-mono text-[10px] uppercase tracking-widest text-accent font-bold mb-1">
              Not sure where to start?
            </p>
            <p className="font-heading text-xl sm:text-2xl font-black leading-tight">
              Find your neighborhood match in 2 minutes.
            </p>
            <p className="text-cream/60 text-sm mt-1">
              6 questions. Personalized results. A note from Gloria.
            </p>
          </div>
          <a
            href="/quiz"
            className="shrink-0 bg-accent text-ink font-bold rounded-full px-6 py-3 hover:bg-yellow-300 transition-colors text-sm whitespace-nowrap"
          >
            Take the Quiz →
          </a>
        </div>
      </div>
    </section>
  );
}

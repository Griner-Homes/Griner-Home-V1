"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import TapCard from "@/components/quiz/TapCard";
import ProgressBar from "@/components/quiz/ProgressBar";
import LeadGate from "@/components/quiz/LeadGate";
import ResultsView from "@/components/quiz/ResultsView";
import Confirmation from "@/components/quiz/Confirmation";
import { matchNeighborhoods, type QuizAnswers, type NeighborhoodMatch } from "@/data/quiz-logic";

// Steps: 0=entry, 1=moveType, 2=timeline, 3=budget, 4=homeType, 5=lifestyle, 6=commute,
//        7=gate, 8=results, 9=confirmation
const QUIZ_STEP_COUNT = 6;

const BUY_BUDGETS = [
  { value: "under-400k", label: "Under $400K" },
  { value: "400k-600k", label: "$400K – $600K" },
  { value: "600k-900k", label: "$600K – $900K" },
  { value: "900k-1.2m", label: "$900K – $1.2M" },
  { value: "1.2m-plus", label: "$1.2M+" },
  { value: "unsure", label: "I'd rather not say" },
];

const RENT_BUDGETS = [
  { value: "under-1800", label: "Under $1,800/mo" },
  { value: "1800-2500", label: "$1,800 – $2,500/mo" },
  { value: "2500-3500", label: "$2,500 – $3,500/mo" },
  { value: "3500-plus", label: "$3,500+/mo" },
  { value: "unsure", label: "I'd rather not say" },
];

export default function QuizPage() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [animKey, setAnimKey] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({
    homeTypes: [],
    lifestyle: [],
  });
  const [leadData, setLeadData] = useState({ name: "", email: "", phone: "" });
  const [matches, setMatches] = useState<NeighborhoodMatch[]>([]);
  const [skipped, setSkipped] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function advance() {
    setDirection("forward");
    setAnimKey((k) => k + 1);
    setStep((s) => s + 1);
  }

  function goBack() {
    setDirection("back");
    setAnimKey((k) => k + 1);
    setStep((s) => s - 1);
  }

  function setAnswer<K extends keyof QuizAnswers>(key: K, value: QuizAnswers[K]) {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  }

  function toggleMulti(key: "homeTypes" | "lifestyle", value: string) {
    setAnswers((prev) => {
      const current = (prev[key] ?? []) as string[];
      return {
        ...prev,
        [key]: current.includes(value)
          ? current.filter((v) => v !== value)
          : [...current, value],
      };
    });
  }

  function autoAdvanceSingle<K extends keyof QuizAnswers>(key: K, value: QuizAnswers[K]) {
    setAnswer(key, value);
    setTimeout(advance, 160);
  }

  const computeMatches = useCallback(
    (currentAnswers: Partial<QuizAnswers>): NeighborhoodMatch[] => {
      return matchNeighborhoods({
        moveType: currentAnswers.moveType ?? "buy",
        timeline: currentAnswers.timeline ?? "browsing",
        budget: currentAnswers.budget ?? "unsure",
        homeTypes: currentAnswers.homeTypes ?? [],
        lifestyle: currentAnswers.lifestyle ?? [],
        commute: currentAnswers.commute ?? "remote",
        commuteDestination: currentAnswers.commuteDestination,
      });
    },
    [],
  );

  async function handleLeadSubmit(data: { name: string; email: string; phone: string }) {
    setIsSubmitting(true);
    setLeadData(data);
    const computed = computeMatches(answers);
    setMatches(computed);

    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          answers,
          matchedNeighborhoods: computed.map((m) => m.profile.key),
        }),
      });
    } catch {
      // Non-blocking — proceed regardless
    }

    setIsSubmitting(false);
    setSkipped(false);
    setDirection("forward");
    setAnimKey((k) => k + 1);
    setStep(8);
  }

  function handleSkip() {
    const computed = computeMatches(answers);
    setMatches(computed);
    setSkipped(true);
    setDirection("forward");
    setAnimKey((k) => k + 1);
    setStep(8);
  }

  // Which step of the quiz (1-6) are we on, for the progress bar
  const progressStep = step >= 1 && step <= 6 ? step : step === 7 ? QUIZ_STEP_COUNT : null;

  const showHeader = step > 0 && step <= 7;
  const showBack = step >= 1 && step <= 7;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Minimal nav */}
      <header className="px-4 sm:px-6 py-5 flex items-center justify-between max-w-xl mx-auto w-full">
        <Link href="/" className="text-base font-bold tracking-tight">
          Griner <span className="text-primary">Homes</span>
        </Link>
        {step < 8 && (
          <a
            href="mailto:gloria@grinerhomes.com"
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Need help?
          </a>
        )}
      </header>

      {/* Progress bar (steps 1–7) */}
      {showHeader && progressStep !== null && (
        <div className="px-4 sm:px-6 max-w-xl mx-auto w-full mb-2">
          <ProgressBar current={progressStep} total={QUIZ_STEP_COUNT} />
        </div>
      )}

      {/* Back button */}
      {showBack && (
        <div className="px-4 sm:px-6 max-w-xl mx-auto w-full mt-3">
          <button
            type="button"
            onClick={goBack}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
          >
            ← Back
          </button>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 px-4 sm:px-6 py-6 sm:py-10 max-w-xl mx-auto w-full">
        <div
          key={animKey}
          className={direction === "forward" ? "quiz-enter" : "quiz-enter-back"}
        >
          {/* ── Step 0: Entry ─────────────────────────────── */}
          {step === 0 && (
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-highlight font-bold">
                  DC · Maryland · Northern Virginia
                </p>
                <h1 className="font-heading text-5xl sm:text-6xl font-black leading-[0.95] tracking-tight">
                  Find your perfect DC neighborhood{" "}
                  <span className="text-primary italic">in 2 minutes.</span>
                </h1>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Answer 6 quick questions and we&rsquo;ll match you to neighborhoods that fit your
                  life — budget, commute, vibe and all.
                </p>
              </div>

              <div className="bg-muted rounded-2xl p-4">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  <span className="text-highlight">★★★★★</span>{" "}
                  <span className="font-medium text-foreground">
                    &ldquo;Gloria found us a place in Columbia Heights we never would have
                    searched ourselves.&rdquo;
                  </span>{" "}
                  — Maya T., relocated from Chicago
                </p>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={advance}
                  className="w-full h-14 text-base font-bold bg-primary text-primary-foreground hover:bg-primary/90 rounded-2xl"
                >
                  Start My Match →
                </Button>
                <Link
                  href="/listings"
                  className="flex items-center justify-center w-full h-12 text-sm font-bold border border-border rounded-2xl hover:border-primary hover:text-primary transition-colors"
                >
                  Browse listings first
                </Link>
              </div>

              <p className="text-center text-xs text-muted-foreground font-mono uppercase tracking-widest">
                Free · 2 minutes · No commitment
              </p>
            </div>
          )}

          {/* ── Step 1: Move Type ─────────────────────────── */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="font-heading text-4xl font-black leading-tight">
                  First up — are you looking to rent or buy?
                </h2>
                <p className="text-muted-foreground text-sm">
                  No right answer — this just shapes your results.
                </p>
              </div>
              <div className="space-y-3">
                {[
                  { value: "buy" as const, emoji: "🏠", label: "Buy", desc: "I'm ready to put down roots" },
                  { value: "rent" as const, emoji: "🔑", label: "Rent", desc: "I need a place to land first" },
                  { value: "unsure" as const, emoji: "🤷", label: "Not sure yet", desc: "Help me figure it out" },
                ].map(({ value, emoji, label, desc }) => (
                  <TapCard
                    key={value}
                    emoji={emoji}
                    label={label}
                    description={desc}
                    selected={answers.moveType === value}
                    onClick={() => autoAdvanceSingle("moveType", value)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* ── Step 2: Timeline ──────────────────────────── */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="font-heading text-4xl font-black leading-tight">
                  When are you hoping to move?
                </h2>
              </div>
              <div className="space-y-3">
                {[
                  { value: "asap" as const, emoji: "🔥", label: "ASAP", desc: "I need to be there in under 60 days" },
                  { value: "3-6months" as const, emoji: "📅", label: "3–6 months", desc: "I'm in planning mode" },
                  { value: "6-12months" as const, emoji: "🗓️", label: "6–12 months", desc: "Researching, not rushing" },
                  { value: "browsing" as const, emoji: "👀", label: "Just browsing", desc: "No timeline yet" },
                ].map(({ value, emoji, label, desc }) => (
                  <TapCard
                    key={value}
                    emoji={emoji}
                    label={label}
                    description={desc}
                    selected={answers.timeline === value}
                    onClick={() => autoAdvanceSingle("timeline", value)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* ── Step 3: Budget ────────────────────────────── */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="font-heading text-4xl font-black leading-tight">
                  {answers.moveType === "rent"
                    ? "What's your monthly rent budget?"
                    : "What's your budget?"}
                </h2>
                <p className="text-muted-foreground text-sm">
                  This helps us skip neighborhoods that aren&rsquo;t realistic — no judgment.
                </p>
              </div>
              <div className="space-y-3">
                {(answers.moveType === "rent" ? RENT_BUDGETS : BUY_BUDGETS).map(
                  ({ value, label }) => (
                    <TapCard
                      key={value}
                      label={label}
                      selected={answers.budget === value}
                      onClick={() => autoAdvanceSingle("budget", value)}
                    />
                  ),
                )}
              </div>
            </div>
          )}

          {/* ── Step 4: Home Type ─────────────────────────── */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="font-heading text-4xl font-black leading-tight">
                  What kind of home feels right?
                </h2>
                <p className="text-muted-foreground text-sm">Pick everything that fits.</p>
              </div>
              <div className="space-y-3">
                {[
                  { value: "condo", emoji: "🏢", label: "Condo / Apartment", desc: "Low maintenance, often in urban cores" },
                  { value: "townhouse", emoji: "🏚️", label: "Townhouse / Row House", desc: "Multiple floors, some outdoor space" },
                  { value: "single-family", emoji: "🏡", label: "Single-Family Home", desc: "Your own yard, more space" },
                  { value: "no-preference", emoji: "🤷", label: "No strong preference", desc: "Open to anything" },
                ].map(({ value, emoji, label, desc }) => (
                  <TapCard
                    key={value}
                    emoji={emoji}
                    label={label}
                    description={desc}
                    selected={(answers.homeTypes ?? []).includes(value)}
                    onClick={() => toggleMulti("homeTypes", value)}
                    multiSelect
                  />
                ))}
              </div>
              <Button
                onClick={advance}
                disabled={(answers.homeTypes ?? []).length === 0}
                className="w-full h-13 text-base font-bold bg-primary text-primary-foreground hover:bg-primary/90 rounded-2xl disabled:opacity-40"
              >
                Next →
              </Button>
            </div>
          )}

          {/* ── Step 5: Lifestyle ─────────────────────────── */}
          {step === 5 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="font-heading text-4xl font-black leading-tight">
                  Which of these sounds most like you?
                </h2>
                <p className="text-muted-foreground text-sm">
                  Pick everything that fits — your neighborhood should feel like home.
                </p>
              </div>
              <div className="space-y-3">
                {[
                  { value: "city", emoji: "🌆", label: "City energy", desc: "Walkable, dense, always something happening" },
                  { value: "quiet", emoji: "🌳", label: "Tree-lined streets", desc: "Quiet, residential, good for a morning run" },
                  { value: "nightlife", emoji: "🍻", label: "Nightlife & dining", desc: "Great restaurants and bars within walking distance" },
                  { value: "family", emoji: "👨‍👩‍👧", label: "Family-friendly", desc: "Good schools, parks, stroller-friendly sidewalks" },
                  { value: "arts", emoji: "🎨", label: "Arts & culture", desc: "Museums, galleries, independent shops" },
                  { value: "modern", emoji: "📦", label: "New and modern", desc: "New construction, clean lines, updated everything" },
                ].map(({ value, emoji, label, desc }) => (
                  <TapCard
                    key={value}
                    emoji={emoji}
                    label={label}
                    description={desc}
                    selected={(answers.lifestyle ?? []).includes(value)}
                    onClick={() => toggleMulti("lifestyle", value)}
                    multiSelect
                  />
                ))}
              </div>
              <Button
                onClick={advance}
                disabled={(answers.lifestyle ?? []).length === 0}
                className="w-full h-13 text-base font-bold bg-primary text-primary-foreground hover:bg-primary/90 rounded-2xl disabled:opacity-40"
              >
                Next →
              </Button>
            </div>
          )}

          {/* ── Step 6: Commute ───────────────────────────── */}
          {step === 6 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="font-heading text-4xl font-black leading-tight">
                  How are you getting around?
                </h2>
                <p className="text-muted-foreground text-sm">
                  DC&rsquo;s Metro is one of the best in the country — we&rsquo;ll factor that in.
                </p>
              </div>
              <div className="space-y-3">
                {[
                  { value: "metro-only" as const, emoji: "🚇", label: "Metro only", desc: "I won't own a car" },
                  { value: "metro-car" as const, emoji: "🚇🚗", label: "Metro + car", desc: "Mix of both" },
                  { value: "car" as const, emoji: "🚗", label: "Car-dependent", desc: "I'll drive everywhere" },
                  { value: "bike-walk" as const, emoji: "🚲", label: "Bike / walk", desc: "I want to go car-free" },
                  { value: "remote" as const, emoji: "💻", label: "Remote worker", desc: "I'm not commuting at all" },
                ].map(({ value, emoji, label, desc }) => (
                  <TapCard
                    key={value}
                    emoji={emoji}
                    label={label}
                    description={desc}
                    selected={answers.commute === value}
                    onClick={() => autoAdvanceSingle("commute", value)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* ── Step 7: Lead Gate ─────────────────────────── */}
          {step === 7 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="font-heading text-4xl font-black leading-tight">
                  We&rsquo;ve found 3 neighborhoods that match your lifestyle.
                </h2>
                <p className="text-muted-foreground text-base leading-relaxed">
                  Tell us where to send your personalized relocation guide — neighborhood
                  breakdowns, price ranges, and a note from Gloria.
                </p>
              </div>
              <LeadGate
                onSubmit={handleLeadSubmit}
                onSkip={handleSkip}
                isSubmitting={isSubmitting}
              />
            </div>
          )}

          {/* ── Step 8: Results ───────────────────────────── */}
          {step === 8 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-widest text-highlight font-bold">
                  Your matches
                </p>
                <h2 className="font-heading text-4xl font-black leading-tight">
                  Your top DC neighborhoods, matched to you.
                </h2>
              </div>
              <ResultsView
                matches={matches}
                firstName={leadData.name || undefined}
                skipped={skipped}
              />
              {!skipped && (
                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setDirection("forward");
                      setAnimKey((k) => k + 1);
                      setStep(9);
                    }}
                    className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors"
                  >
                    Continue to confirmation →
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ── Step 9: Confirmation ──────────────────────── */}
          {step === 9 && <Confirmation firstName={leadData.name} />}
        </div>
      </main>
    </div>
  );
}

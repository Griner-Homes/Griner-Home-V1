import Link from "next/link";

interface ConfirmationProps {
  firstName: string;
}

export default function Confirmation({ firstName }: ConfirmationProps) {
  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="text-center space-y-3">
        <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto text-3xl">
          ✓
        </div>
        <h2 className="font-heading text-4xl font-black leading-tight">
          You&rsquo;re all set{firstName ? `, ${firstName}` : ""}.
        </h2>
        <p className="text-muted-foreground text-base leading-relaxed max-w-sm mx-auto">
          Gloria personally reviews every submission. You&rsquo;ll hear from her within 24 hours —
          usually with a few listings she already has in mind.
        </p>
      </div>

      {/* What to expect */}
      <div className="bg-card border border-border rounded-3xl p-6 space-y-5">
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
          What happens next
        </p>
        {[
          {
            n: "1",
            title: "Check your inbox",
            body: "Your neighborhood guide is on its way — with breakdowns, price ranges, and recent listings.",
          },
          {
            n: "2",
            title: "Gloria reaches out",
            body: "She'll send over a few listings she thinks will resonate and answer any questions you have.",
          },
          {
            n: "3",
            title: "Book a call if you want",
            body: "No pressure. If you want to go deeper, Gloria will set aside 20 minutes — no scripts, no pitch.",
          },
        ].map(({ n, title, body }) => (
          <div key={n} className="flex gap-4">
            <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
              {n}
            </div>
            <div>
              <p className="font-bold text-sm">{title}</p>
              <p className="text-sm text-muted-foreground mt-0.5 leading-snug">{body}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Gloria quote */}
      <div className="bg-ink text-cream rounded-3xl p-6">
        <p className="text-cream/80 text-sm leading-relaxed italic mb-4">
          &ldquo;I love these intros — they tell me so much before we even talk. Looking forward to
          helping you find your spot.&rdquo;
        </p>
        <p className="font-bold text-sm">Gloria Griner</p>
        <p className="text-cream/50 text-xs font-mono uppercase tracking-widest mt-0.5">
          Griner Homes · DC · MD · VA
        </p>
      </div>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/listings"
          className="flex-1 text-center bg-primary text-primary-foreground font-bold rounded-full px-6 py-3.5 hover:bg-primary/90 transition-colors"
        >
          Browse DMV Listings →
        </Link>
        <a
          href="mailto:gloria@grinerhomes.com"
          className="flex-1 text-center border border-border text-foreground font-bold rounded-full px-6 py-3.5 hover:border-primary hover:text-primary transition-colors"
        >
          Email Gloria directly
        </a>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface LeadData {
  name: string;
  email: string;
  phone: string;
}

interface LeadGateProps {
  onSubmit: (data: LeadData) => void;
  onSkip: () => void;
  isSubmitting?: boolean;
}

export default function LeadGate({ onSubmit, onSkip, isSubmitting }: LeadGateProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  function validate() {
    const errs: { name?: string; email?: string } = {};
    if (!name.trim()) errs.name = "First name is required.";
    if (!email.trim()) {
      errs.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "Enter a valid email address.";
    }
    return errs;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSubmit({ name: name.trim(), email: email.trim(), phone: phone.trim() });
  }

  return (
    <div className="space-y-8">
      {/* Value prop */}
      <div className="bg-card border border-border rounded-2xl p-5 space-y-3">
        <p className="font-bold text-sm uppercase tracking-widest text-muted-foreground font-mono">
          What you&rsquo;ll get
        </p>
        {[
          "Your top 3 neighborhood matches (with why they fit)",
          "Average price ranges and recent listings",
          "A personal note from Gloria — no sales pitch, just context",
        ].map((item) => (
          <div key={item} className="flex items-start gap-3">
            <span className="text-primary font-bold mt-0.5 shrink-0">✓</span>
            <span className="text-sm text-foreground">{item}</span>
          </div>
        ))}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <Input
            type="text"
            placeholder="First name"
            value={name}
            onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: undefined })); }}
            className="h-13 text-base bg-background"
            autoComplete="given-name"
            aria-label="First name"
            aria-invalid={!!errors.name}
          />
          {errors.name && (
            <p className="text-destructive text-sm mt-1">{errors.name}</p>
          )}
        </div>
        <div>
          <Input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: undefined })); }}
            className="h-13 text-base bg-background"
            autoComplete="email"
            inputMode="email"
            aria-label="Email address"
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <p className="text-destructive text-sm mt-1">{errors.email}</p>
          )}
        </div>
        <div>
          <Input
            type="tel"
            placeholder="Phone number (optional)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="h-13 text-base bg-background"
            autoComplete="tel"
            inputMode="tel"
            aria-label="Phone number, optional"
          />
          <p className="text-xs text-muted-foreground mt-1.5 ml-1">
            Optional — only if you want Gloria to reach out directly.
          </p>
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-13 text-base font-bold bg-primary text-primary-foreground hover:bg-primary/90 rounded-2xl"
        >
          {isSubmitting ? "Finding your matches…" : "See My Neighborhood Matches →"}
        </Button>
      </form>

      {/* Trust */}
      <div className="text-center space-y-3">
        <p className="text-xs text-muted-foreground">
          We don&rsquo;t share your info. No spam — Gloria reads every submission herself.
        </p>
        <div className="bg-muted rounded-2xl p-4 text-left">
          <p className="text-xs text-muted-foreground leading-relaxed">
            <span className="text-highlight">★★★★★</span>{" "}
            <span className="font-medium text-foreground">
              &ldquo;She found us exactly what we were looking for — even a neighborhood we hadn&rsquo;t considered.&rdquo;
            </span>{" "}
            — James K., Arlington
          </p>
        </div>
      </div>

      {/* Escape hatch */}
      <div className="text-center">
        <button
          type="button"
          onClick={onSkip}
          className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors"
        >
          Just show me a quick preview →
        </button>
      </div>
    </div>
  );
}

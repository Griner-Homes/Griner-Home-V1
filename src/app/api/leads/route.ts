import { NextResponse } from "next/server";

interface LeadPayload {
  name: string;
  email: string;
  phone?: string;
  answers?: Record<string, unknown>;
  matchedNeighborhoods?: string[];
}

export async function POST(request: Request) {
  let body: LeadPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { name, email, phone, answers, matchedNeighborhoods } = body;

  if (!name?.trim() || !email?.trim()) {
    return NextResponse.json({ error: "name and email are required" }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
  }

  // Log the lead — swap this block for a CRM/email API call in production
  // e.g. Resend, SendGrid, HubSpot, Airtable, etc.
  console.log("[LEAD]", {
    timestamp: new Date().toISOString(),
    name,
    email,
    phone: phone || null,
    timeline: (answers as { timeline?: string })?.timeline,
    budget: (answers as { budget?: string })?.budget,
    matchedNeighborhoods,
  });

  return NextResponse.json({ ok: true });
}

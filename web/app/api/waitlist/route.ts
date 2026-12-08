import { NextResponse } from "next/server";

/**
 * Waitlist signup.
 * Stores only: email, timestamp, optional use case, platform (CLAUDE.md §8A).
 *
 * Storage, in order of preference:
 *  1. Supabase   (SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY) -> table `waitlist`
 *  2. Resend     (RESEND_API_KEY + RESEND_AUDIENCE_ID)       -> audience contact
 *  3. Neither    -> dev: logged to the server console. production: 503.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PLATFORMS = new Set(["iphone", "android"]);

// Best-effort in-memory rate limit. Resets per server instance; on serverless
// it only slows down bursts. Add Upstash/Vercel KV if abuse becomes real.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many tries. Please wait a few minutes." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled in: pretend success so bots learn nothing.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  }

  const platform = typeof body.platform === "string" && PLATFORMS.has(body.platform) ? body.platform : null;
  const useCase =
    typeof body.useCase === "string" && body.useCase.trim() ? body.useCase.trim().slice(0, 280) : null;

  const entry = { email, platform, use_case: useCase, created_at: new Date().toISOString() };

  try {
    if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const res = await fetch(`${process.env.SUPABASE_URL}/rest/v1/waitlist`, {
        method: "POST",
        headers: {
          apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal,resolution=ignore-duplicates",
        },
        body: JSON.stringify(entry),
      });
      if (!res.ok && res.status !== 409) throw new Error(`Supabase ${res.status}`);
      return NextResponse.json({ ok: true });
    }

    if (process.env.RESEND_API_KEY && process.env.RESEND_AUDIENCE_ID) {
      const res = await fetch(`https://api.resend.com/audiences/${process.env.RESEND_AUDIENCE_ID}/contacts`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, unsubscribed: false }),
      });
      if (!res.ok && res.status !== 409) throw new Error(`Resend ${res.status}`);
      return NextResponse.json({ ok: true });
    }

    if (process.env.NODE_ENV !== "production") {
      console.log("[waitlist] (no storage configured, dev only)", entry);
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "The waitlist isn't open yet. Check back soon." }, { status: 503 });
  } catch (err) {
    console.error("[waitlist] storage error", err);
    return NextResponse.json({ error: "Something went wrong. Try again." }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/lead-schema";

/**
 * Lead intake, demo version.
 *
 * Larkstone Funding is a made-up business, so this route never emails, stores,
 * or forwards anything. It validates the submission and screens for bots the
 * way a live build would, then returns success so the form and the thank-you
 * page behave normally. There is no mail client and no outbound request here.
 */

/**
 * Small in-memory throttle. Enough to stop a naive flood from one address; it
 * resets on redeploy, which is acceptable for a form at this volume.
 */
const hits = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);

  if (!entry || now > entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again shortly." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the highlighted fields.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  // Valid submission. Nothing is sent, logged, or kept: the data is dropped here.
  return NextResponse.json({ ok: true, delivered: false, demo: true });
}

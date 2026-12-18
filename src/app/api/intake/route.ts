import { NextResponse } from "next/server";

export const runtime = "nodejs";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot: pretend success so bots don't retry
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const problem = typeof body.problem === "string" ? body.problem.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const track = typeof body.track === "string" ? body.track : "";
  const timeline = typeof body.timeline === "string" ? body.timeline : "";

  if (problem.length < 20 || problem.length > 5000) {
    return NextResponse.json({ ok: false, error: "Invalid problem summary" }, { status: 422 });
  }
  if (!emailRe.test(email) || email.length > 254) {
    return NextResponse.json({ ok: false, error: "Invalid email" }, { status: 422 });
  }

  // TODO(launch): deliver the lead — email provider, CRM webhook or queue.
  // Intentionally not logging personal data in production by default.
  if (process.env.NODE_ENV !== "production") {
    console.log("[intake]", { track, timeline, email, problemLength: problem.length });
  }

  return NextResponse.json({ ok: true });
}

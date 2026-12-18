import { NextResponse } from "next/server";

interface InquiryPayload {
  fullName?: unknown;
  phone?: unknown;
  email?: unknown;
  projectType?: unknown;
  projectLocation?: unknown;
  budget?: unknown;
  timeline?: unknown;
  message?: unknown;
  companyWebsite?: unknown;
  elapsedMs?: unknown;
}

function asTrimmedString(val: unknown, maxLen = 500): string {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

export async function POST(request: Request) {
  let body: InquiryPayload;
  try {
    body = (await request.json()) as InquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot spam protection
  const honeypot = asTrimmedString(body.companyWebsite, 120);
  if (honeypot.length > 0) {
    return NextResponse.json(
      { ok: true, referenceId: "BP-ACK" },
      { status: 200 }
    );
  }

  // Basic anti-bot submission timing guard
  if (typeof body.elapsedMs === "number" && body.elapsedMs < 1200) {
    return NextResponse.json(
      {
        ok: false,
        error: "Submission sent too quickly. Please review your entries and try again.",
      },
      { status: 429 }
    );
  }

  const fullName = asTrimmedString(body.fullName, 120);
  const phone = asTrimmedString(body.phone, 32);
  const email = asTrimmedString(body.email, 160);
  const projectType = asTrimmedString(body.projectType, 80);
  const projectLocation = asTrimmedString(body.projectLocation, 140);
  const budget = asTrimmedString(body.budget, 80);
  const timeline = asTrimmedString(body.timeline, 80);
  const message = asTrimmedString(body.message, 2500);

  if (fullName.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please provide your full name." },
      { status: 400 }
    );
  }

  const phoneDigits = phone.replace(/\D/g, "");
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid phone number." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (!projectType || !projectLocation || !budget || !timeline) {
    return NextResponse.json(
      { ok: false, error: "Please complete all project specification fields." },
      { status: 400 }
    );
  }

  if (message.length < 12) {
    return NextResponse.json(
      { ok: false, error: "Please describe your project in at least 12 characters." },
      { status: 400 }
    );
  }

  const referenceId = `BP-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  // Backend-ready structured dispatch point:
  // Integrate optional SMTP / Resend / Webhook env variable here without breaking local runs.
  if (process.env.INQUIRY_WEBHOOK_URL) {
    try {
      await fetch(process.env.INQUIRY_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId,
          fullName,
          phone,
          email,
          projectType,
          projectLocation,
          budget,
          timeline,
          message,
          receivedAt: new Date().toISOString(),
        }),
      });
    } catch {
      // Do not expose internal webhook diagnostics to client
    }
  }

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      message: "Project inquiry received successfully.",
    },
    { status: 201 }
  );
}

import { forms, validate, type FormKind } from "@/lib/forms";

// Enquiries are forwarded as JSON to ENQUIRY_WEBHOOK_URL (Zapier, Make, n8n, a CRM,
// or an email relay). Without it, the form says so honestly instead of pretending.
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ message: "Invalid request." }, { status: 400 });
  }
  const kind = body.kind as FormKind;
  if (!(kind in forms)) return Response.json({ message: "Unknown form." }, { status: 400 });

  // Honeypot filled in: answer as if it worked, send nothing.
  if (typeof body.website === "string" && body.website.trim()) return Response.json({ ok: true });

  const { errors, clean } = validate(kind, body);
  if (Object.keys(errors).length) return Response.json({ message: "Please check the highlighted fields.", errors }, { status: 422 });

  const url = process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) {
    console.warn(`[enquiry] ENQUIRY_WEBHOOK_URL is not set; dropped a "${kind}" enquiry.`);
    return Response.json({ message: "Online enquiries are not switched on yet." }, { status: 503 });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.ENQUIRY_WEBHOOK_TOKEN ? { Authorization: `Bearer ${process.env.ENQUIRY_WEBHOOK_TOKEN}` } : {}),
      },
      body: JSON.stringify({
        form: kind,
        formTitle: forms[kind].title,
        submittedAt: new Date().toISOString(),
        page: req.headers.get("referer"),
        fields: clean,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`webhook answered ${res.status}`);
  } catch (err) {
    console.error("[enquiry] forwarding failed:", err);
    return Response.json({ message: "Sorry, your message could not be sent right now." }, { status: 502 });
  }
  return Response.json({ ok: true });
}

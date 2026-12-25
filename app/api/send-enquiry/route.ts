import { NextResponse } from "next/server";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

interface EnquiryPayload {
  name?: string;
  phone?: string;
  email?: string;
  firmName?: string;
  service?: string;
  subject?: string;
  message?: string;
  source?: string;
  /** Honeypot spam field — should always be empty */
  website?: string;
}

export async function POST(req: Request) {
  let body: EnquiryPayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  // Silently accept honeypot submissions from bots
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = (body.name ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const email = (body.email ?? "").trim();
  const firmName = (body.firmName ?? "").trim();
  const service = (body.service ?? "").trim();
  const subject = (body.subject ?? "").trim();
  const message = (body.message ?? "").trim();
  const source = (body.source ?? "website").trim();

  if (!name || (!phone && !email)) {
    return NextResponse.json(
      { error: "Name and at least a phone number or email are required." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL;
  const toEmail = process.env.MAIL_TO_EMAIL;

  if (!apiKey || !fromEmail || !toEmail) {
    console.error(
      "Missing email env configuration: RESEND_API_KEY, RESEND_FROM_EMAIL, or MAIL_TO_EMAIL."
    );
    return NextResponse.json(
      { error: "Email service is not configured." },
      { status: 500 }
    );
  }

  const label = service || subject || "General Enquiry";
  const emailSubject = `[TaxSolver] ${label} — ${name}`;

  const rows: [string, string][] = [
    ["Name", name],
    ["Phone / WhatsApp", phone || "—"],
    ["Email", email || "—"],
    ["Firm / Business", firmName || "—"],
    ["Service / Subject", label],
    ["Source", source],
    ["Message", message || "—"],
  ];

  const htmlContent = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; color: #0f172a;">
      <h2 style="margin: 0 0 16px; font-size: 18px; color: #059669;">New TaxSolver Enquiry</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        ${rows
          .map(
            ([k, v]) => `
          <tr>
            <td style="padding: 8px 12px; border-bottom: 1px solid #f1f5f9; font-weight: 600; width: 160px; color: #475569; vertical-align: top;">${escapeHtml(k)}</td>
            <td style="padding: 8px 12px; border-bottom: 1px solid #f1f5f9; color: #0f172a; white-space: pre-wrap;">${escapeHtml(v)}</td>
          </tr>`
          )
          .join("")}
      </table>
      <p style="margin: 16px 0 0; font-size: 12px; color: #64748b;">
        Sent from taxsolver.in (${escapeHtml(source)})
      </p>
    </div>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        ...(email ? { reply_to: email } : {}),
        subject: emailSubject,
        html: htmlContent,
      }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error("Resend API error:", res.status, errorText);
      return NextResponse.json(
        { error: "Failed to send email notification." },
        { status: 502 }
      );
    }

    const data = await res.json();
    return NextResponse.json({ ok: true, id: data.id });
  } catch (err) {
    console.error("Resend fetch failed:", err);
    return NextResponse.json(
      { error: "Email service request failed." },
      { status: 502 }
    );
  }
}

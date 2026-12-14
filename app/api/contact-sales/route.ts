import { NextResponse } from "next/server";
import { Resend } from "resend";

// Where leads are delivered and who sends them. Both must be set explicitly
// to an approved, company-controlled mailbox and a verified sender. There is
// deliberately no fallback: a missing value fails the request instead of
// sending the inquiry somewhere unapproved or reporting false success.
const REQUIRED_ENV = ["RESEND_API_KEY", "CONTACT_TO", "RESEND_FROM"] as const;

const NOT_SENT = "Your message was not sent. Please try again later.";

/** Error name/status only; never the inquiry or the provider's message text. */
function describeError(err: unknown): string {
  if (err && typeof err === "object") {
    const { name, statusCode } = err as { name?: unknown; statusCode?: unknown };
    return `name=${String(name ?? "unknown")} status=${String(statusCode ?? "n/a")}`;
  }
  return `type=${typeof err}`;
}

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const fullName = String(body.fullName ?? "").trim();
  const email = String(body.email ?? "").trim();
  const organization = String(body.organization ?? "").trim();
  const role = String(body.role ?? "").trim();
  const orgType = String(body.orgType ?? "").trim();
  const message = String(body.message ?? "").trim();
  const plan = String(body.plan ?? "").trim();
  const sourcePage = String(body.sourcePage ?? "").trim();

  if (!fullName || !email || !email.includes("@")) {
    return NextResponse.json(
      { error: "Full name and a valid work email are required." },
      { status: 400 },
    );
  }

  const missing = REQUIRED_ENV.filter((name) => !process.env[name]?.trim());
  if (missing.length > 0) {
    console.error(`[contact-sales] not configured; missing ${missing.join(", ")}`);
    return NextResponse.json({ error: NOT_SENT }, { status: 503 });
  }

  const subject = `New lead: ${fullName} from ${organization || "—"} (${orgType || "—"})`;

  const fields: [string, string][] = [
    ["Name", fullName],
    ["Email", email],
    ["Organization", organization || "—"],
    ["Role", role || "—"],
    ["Organization Type", orgType || "—"],
    ["Plan", plan || "—"],
    ["Source Page", sourcePage || "—"],
  ];

  const text = [
    ...fields.map(([k, v]) => `${k}: ${v}`),
    "",
    "Message:",
    message || "—",
  ].join("\n");

  const html = `
    <div style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;color:#111;line-height:1.5">
      <h2 style="margin:0 0 16px">New Contact Sales lead</h2>
      <table style="border-collapse:collapse;font-size:14px">
        ${fields
          .map(
            ([k, v]) =>
              `<tr><td style="padding:4px 16px 4px 0;color:#666;vertical-align:top"><strong>${esc(
                k,
              )}</strong></td><td style="padding:4px 0">${esc(v)}</td></tr>`,
          )
          .join("")}
      </table>
      <h3 style="margin:20px 0 6px">Message</h3>
      <p style="white-space:pre-wrap;font-size:14px;margin:0">${esc(message || "—")}</p>
    </div>`;

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM!,
      to: process.env.CONTACT_TO!,
      replyTo: email,
      subject,
      text,
      html,
    });

    if (error || !data?.id) {
      console.error(`[contact-sales] send rejected; ${describeError(error)}`);
      return NextResponse.json({ error: NOT_SENT }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(`[contact-sales] send failed; ${describeError(err)}`);
    return NextResponse.json({ error: NOT_SENT }, { status: 502 });
  }
}

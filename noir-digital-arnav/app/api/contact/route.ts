import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

/**
 * Contact form backend. The destination address never reaches the browser: it lives only in
 * server environment variables (see .env.example).
 *
 * Delivery: Gmail SMTP with an App Password (GMAIL_USER + GMAIL_APP_PASSWORD).
 * Messages land in that inbox, so the Gmail app on your phone notifies you.
 */

const hits = new Map<string, number[]>();
const limited = (ip: string) => {
  const now = Date.now(), recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now); hits.set(ip, recent);
  return recent.length > 5;
};
const clean = (v: string) => v.replace(/[\r\n]+/g, " ").trim();
const esc = (v: string) => v.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c] as string));

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const { name, email, subject, message, website } = body as Record<string, string>;

  // Honeypot: real visitors never fill this hidden field. Pretend success so bots move on.
  if (website) return NextResponse.json({ sent: true });

  if (![name, email, subject, message].every((v) => typeof v === "string" && v.trim())) {
    return NextResponse.json({ error: "Please complete every field." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200 || name.length > 120 || subject.length > 200 || message.length > 5000) {
    return NextResponse.json({ error: "Please check the email address and message length." }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many messages in a short time. Please try again later." }, { status: 429 });

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return NextResponse.json({ configured: false }, { status: 503 });
  const to = process.env.CONTACT_TO || user;

  const transport = nodemailer.createTransport(
    process.env.SMTP_HOST
      ? { host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 587), secure: false, ignoreTLS: true, auth: { user, pass } }
      : { service: "gmail", auth: { user, pass } }
  );

  try {
    await transport.sendMail({
      from: `"Portfolio contact" <${user}>`,
      to,
      replyTo: `"${clean(name).replace(/"/g, "")}" <${clean(email)}>`,
      subject: `[Portfolio] ${clean(subject)}`,
      text: `From: ${clean(name)} <${clean(email)}>\n\n${message}\n\n— sent from your portfolio contact form`,
      html: `<p><b>${esc(clean(name))}</b> &lt;${esc(clean(email))}&gt;</p><p style="white-space:pre-wrap">${esc(message)}</p><hr><small>Sent from your portfolio contact form. Hit reply to answer them directly.</small>`
    });
    return NextResponse.json({ sent: true });
  } catch {
    return NextResponse.json({ error: "Your message could not be delivered right now. Please try again in a little while." }, { status: 502 });
  }
}

import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

// Wholesale inquiries from /candyfortunes are e-mailed through Resend (same service as booking alerts).
// The address stays on the server so it is never shown in the page source.
const WHOLESALE_EMAIL = process.env.WHOLESALE_EMAIL || 'candyfortunesco@gmail.com';
const PAGE_URL = 'https://www.cynthiafaye.com/candyfortunes';

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  // honeypot: real visitors never fill this hidden field
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  const email = clean(body.email, 160);
  const business = clean(body.business, 160);
  const message = clean(body.message, 2000);

  if (!name || !phone || !email || !business) {
    return NextResponse.json({ error: 'Please fill in your name, phone number, email and business name.' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }
  if (phone.replace(/\D/g, '').length < 7) {
    return NextResponse.json({ error: 'Please enter a valid phone number.' }, { status: 400 });
  }

  const esc = (s: string) => s.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch] as string));
  const rows: [string, string][] = [['Name', name], ['Business name', business], ['Email', email], ['Phone number', phone], ['Message', message || '(none)']];
  const table = rows.map(([k, v]) => `<tr><td style="padding:8px 12px;background:#fdf0f6;font-weight:bold;color:#771241;vertical-align:top">${k}</td><td style="padding:8px 12px;white-space:pre-wrap">${esc(v)}</td></tr>`).join('');
  const html = (note: string) => `<div style="font-family:Arial,sans-serif;color:#3b0d26">${note}<h2 style="color:#891451;margin:0 0 12px">New wholesale inquiry - Candy Fortunes</h2><table style="border-collapse:collapse;border:1px solid #f0c6da">${table}</table><p style="color:#8a5a73;font-size:13px">Sent from the wholesale form on ${PAGE_URL}. Reply to this email to answer ${esc(name)} directly.</p></div>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');

  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) {
    console.error('wholesale: RESEND_API_KEY missing');
    return NextResponse.json({ error: 'Sorry, we could not send your inquiry right now. Please try again in a moment.' }, { status: 502 });
  }

  const send = (to: string, subject: string, note: string) =>
    fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: 'Candy Fortunes Website <onboarding@resend.dev>', to: [to], reply_to: email, subject, html: html(note), text }),
    });

  try {
    const subject = `Wholesale inquiry: ${business}`;
    let res = await send(WHOLESALE_EMAIL, subject, '');
    if (res.ok) return NextResponse.json({ ok: true, delivered: 'direct' });
    console.error('wholesale direct send refused', res.status, await res.text().catch(() => ''));

    // Backup: the site's booking-notification inbox always works with this sender.
    const backup = process.env.NOTIFY_EMAIL?.toLowerCase().trim();
    if (backup) {
      const note = `<p style="background:#fff3cd;padding:10px;border-radius:6px">Please forward to ${WHOLESALE_EMAIL}. (The email service can't send there directly yet.)</p>`;
      res = await send(backup, `${subject} (for ${WHOLESALE_EMAIL})`, note);
      if (res.ok) return NextResponse.json({ ok: true, delivered: 'backup' });
      console.error('wholesale backup send refused', res.status, await res.text().catch(() => ''));
    }
    return NextResponse.json({ error: 'Sorry, we could not send your inquiry right now. Please try again in a moment.' }, { status: 502 });
  } catch (err) {
    console.error('wholesale send error', err);
    return NextResponse.json({ error: 'Sorry, we could not send your inquiry right now. Please try again in a moment.' }, { status: 502 });
  }
}

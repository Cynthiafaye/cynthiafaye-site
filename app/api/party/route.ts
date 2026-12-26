import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

// Psychic party requests from /psychic-parties, e-mailed to Cynthia's booking-notification inbox through Resend.
const PAGE_URL = 'https://www.cynthiafaye.com/psychic-parties';
const FAIL = 'Sorry, we could not send your request right now. Please try again in a moment, or call or text Cynthia.';
const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const esc = (s: string) => s.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch] as string));

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
  if (clean(body.website, 200)) return NextResponse.json({ ok: true }); // honeypot

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  const email = clean(body.email, 160);
  const date = clean(body.date, 40);
  const location = clean(body.location, 200);
  const guests = clean(body.guests, 20);
  const occasion = clean(body.occasion, 80);
  const message = clean(body.message, 2000);

  if (!name || !phone || !email) {
    return NextResponse.json({ error: 'Please fill in your name, phone number and email.' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  if (phone.replace(/\D/g, '').length < 7) return NextResponse.json({ error: 'Please enter a valid phone number.' }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_EMAIL?.toLowerCase().trim();
  if (!key || !to) {
    console.error('party: email not configured');
    return NextResponse.json({ error: FAIL }, { status: 502 });
  }

  const rows: [string, string][] = [
    ['Name', name], ['Phone', phone], ['Email', email], ['Occasion', occasion || '-'], ['Party date', date || '-'],
    ['Location / rental', location || '-'], ['Number of guests', guests || '-'], ['Message', message || '(none)'],
  ];
  const html = `<div style="font-family:Arial,sans-serif;color:#3b0d26"><h2 style="color:#891451;margin:0 0 12px">New psychic party request</h2><table style="border-collapse:collapse;border:1px solid #f0c6da">${rows
    .map(([k, v]) => `<tr><td style="padding:8px 12px;background:#fdf0f6;font-weight:bold;color:#771241;vertical-align:top">${k}</td><td style="padding:8px 12px;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join('')}</table><p style="color:#8a5a73;font-size:13px">Sent from ${PAGE_URL}. Reply to this email to answer ${esc(name)} directly.</p></div>`;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'Cynthia Faye Website <onboarding@resend.dev>',
        to: [to],
        reply_to: email,
        subject: `Psychic party request: ${occasion || 'Party'}${date ? ` on ${date}` : ''} - ${name}`,
        html,
        text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
      }),
    });
    if (!res.ok) {
      console.error('party send refused', res.status, await res.text().catch(() => ''));
      return NextResponse.json({ error: FAIL }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('party send error', err);
    return NextResponse.json({ error: FAIL }, { status: 502 });
  }
}

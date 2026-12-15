import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

// Wholesale inquiries from /candyfortunes are forwarded by e-mail through FormSubmit.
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

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${WHOLESALE_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: 'https://www.cynthiafaye.com',
        Referer: PAGE_URL,
      },
      body: JSON.stringify({
        _subject: `Wholesale inquiry: ${business}`,
        _template: 'table',
        _captcha: 'false',
        _replyto: email,
        Name: name,
        'Phone number': phone,
        Email: email,
        'Business name': business,
        Message: message || '(none)',
        Page: PAGE_URL,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || String(data.success) === 'false') {
      console.error('wholesale forward failed', res.status, data);
      return NextResponse.json({ error: 'Sorry, we could not send your inquiry right now. Please try again in a moment.' }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('wholesale forward error', err);
    return NextResponse.json({ error: 'Sorry, we could not send your inquiry right now. Please try again in a moment.' }, { status: 502 });
  }
}

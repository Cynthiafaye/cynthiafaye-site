import { NextRequest, NextResponse } from 'next/server';
import { createHash } from 'crypto';

export const dynamic = 'force-dynamic';

// TEMPORARY one-time helper: registers cynthiafaye.com with the email service and returns the DNS records to add.
// Protected by a token whose hash only is stored here. Will be removed after setup.
const TOKEN_HASH = '8b825e370834dc8b062a090902f9bdca18f4df926fc0760463582b55a872510e';
const DOMAIN = 'cynthiafaye.com';

export async function POST(request: NextRequest) {
  const token = request.headers.get('x-setup-token') || '';
  if (createHash('sha256').update(token).digest('hex') !== TOKEN_HASH) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ error: 'no key' }, { status: 500 });
  const h = { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' };
  const action = request.nextUrl.searchParams.get('action') || 'get';

  const list = await fetch('https://api.resend.com/domains', { headers: h });
  const listBody = await list.json().catch(() => ({}));
  if (!list.ok) return NextResponse.json({ step: 'list', status: list.status, body: listBody });
  let dom = (listBody.data || []).find((d: { name: string }) => d.name === DOMAIN);

  if (!dom && action === 'create') {
    const c = await fetch('https://api.resend.com/domains', { method: 'POST', headers: h, body: JSON.stringify({ name: DOMAIN }) });
    const cb = await c.json().catch(() => ({}));
    if (!c.ok) return NextResponse.json({ step: 'create', status: c.status, body: cb });
    dom = cb;
  }
  if (dom && action === 'verify') {
    await fetch(`https://api.resend.com/domains/${dom.id}/verify`, { method: 'POST', headers: h });
  }
  if (!dom) return NextResponse.json({ domains: (listBody.data || []).map((d: { name: string; status: string }) => [d.name, d.status]) });
  const g = await fetch(`https://api.resend.com/domains/${dom.id}`, { headers: h });
  return NextResponse.json({ step: 'domain', status: g.status, body: await g.json().catch(() => ({})) });
}

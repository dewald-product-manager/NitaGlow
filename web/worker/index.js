/**
 * The Worker in front of the static site. It serves the exported pages as before, and answers
 * one extra route, POST /api/enquiries, which checks the form and emails it through Resend.
 *
 * Secrets (Cloudflare dashboard, Worker settings):
 *   RESEND_API_KEY        Resend key with sending access to the sending domain.
 *   TURNSTILE_SECRET_KEY  Turnstile secret; without it the bot check is skipped.
 * Plain variables (wrangler.jsonc "vars"): MAIL_FROM, MAIL_TO, MAIL_SALES_TO.
 *
 * Response codes match what lib/enquiry.ts expects: 201 sent, 403 failed security check,
 * 422 field errors, 429 too many, 503 security check unavailable, 500 anything else.
 */

const TYPES = ['Investor', 'Development finance institution', 'Operator', 'Grower', 'Off-taker', 'Press', 'Other'];
const INTERESTS = ['Equity in Oribi', 'Investing in a future project', 'Our projects', 'The Okahandja farm', 'Buying Oribi produce', 'Visiting the farm', 'Something else'];
const BASES = ['United States or Canada', 'United Kingdom', 'European Union or EEA', 'Switzerland', 'Middle East', 'Southern Africa', 'Elsewhere'];
const ORIGINS = ['https://www.oribi.com.na', 'https://oribi.com.na'];
const LIMITS = { name: 200, organisation: 200, email: 254, message: 5000 };

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);
const oneLine = (v) => v.replace(/[\r\n]+/g, ' ');

async function enquiry(request, env) {
  const origin = request.headers.get('Origin');
  if (origin && !ORIGINS.includes(origin) && !origin.startsWith('http://localhost')) return json(403, { code: 'origin' });

  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  if (env.ENQUIRY_LIMIT) {
    const { success } = await env.ENQUIRY_LIMIT.limit({ key: ip });
    if (!success) return json(429, { code: 'rate_limited' });
  }

  const raw = await request.text();
  if (raw.length > 32 * 1024) return json(413, { code: 'too_large' });
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return json(400, { code: 'bad_json' });
  }
  if (!data || typeof data !== 'object') return json(400, { code: 'bad_json' });

  // Honeypot: a filled hidden field means a bot. Pretend it worked.
  if (clean(data.website, 200)) return json(201, { ok: true });

  if (env.TURNSTILE_SECRET_KEY) {
    const token = clean(data['cf-turnstile-response'], 2048);
    if (!token) return json(403, { code: 'challenge_failed' });
    let verdict;
    try {
      const form = new FormData();
      form.append('secret', env.TURNSTILE_SECRET_KEY);
      form.append('response', token);
      form.append('remoteip', ip);
      const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
      verdict = await r.json();
    } catch {
      return json(503, { code: 'challenge_unavailable' });
    }
    if (!verdict?.success) return json(403, { code: 'challenge_failed' });
  }

  const name = oneLine(clean(data.name, LIMITS.name));
  const organisation = oneLine(clean(data.organisation, LIMITS.organisation));
  const email = oneLine(clean(data.email, LIMITS.email));
  const type = TYPES.includes(data.type) ? data.type : 'Other';
  const interest = INTERESTS.includes(data.region) ? data.region : 'Something else';
  const based = BASES.includes(data.based) ? data.based : '';
  const message = clean(data.message, LIMITS.message);
  const page = oneLine(clean(data.page, 200));

  const errors = {};
  if (name.length < 2) errors.name = 'Please tell us your name.';
  if (!email) errors.email = 'Please give an email address we can reply to.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'That email address does not look complete.';
  if (Object.keys(errors).length) return json(422, { errors });

  if (!env.RESEND_API_KEY) return json(500, { code: 'mail_not_configured' });

  const sales = type === 'Off-taker' || interest === 'Buying Oribi produce';
  const to = sales ? env.MAIL_SALES_TO : env.MAIL_TO;
  const subject = `Website enquiry (${type}): ${name}${organisation ? `, ${organisation}` : ''}`;
  const text = [
    `Name: ${name}`,
    organisation ? `Organisation: ${organisation}` : null,
    `Email: ${email}`,
    `I am: ${type}`,
    `Interested in: ${interest}`,
    based ? `Based in: ${based}` : null,
    '',
    message ? `Message:\n${message}` : '(No message)',
    '',
    `Sent from https://www.oribi.com.na${page.startsWith('/') ? page : ''}`,
    'Reply to this email to answer the enquiry directly.',
  ]
    .filter((l) => l !== null)
    .join('\n');

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: env.MAIL_FROM, to: [to], reply_to: email, subject, text }),
  });
  if (!r.ok) {
    console.error('Resend refused the enquiry', r.status, await r.text());
    return json(500, { code: 'mail_failed' });
  }
  return json(201, { ok: true });
}

/* Pages folded into the six of the website guidance (December 2026). Old links, bookmarks and search results land on the
   page that now carries that content, with a permanent redirect so search engines move their listing too. */
const MOVED = [
  [/^\/projects(\/|\.html)?$/, '/about#next'],
  [/^\/investors(\/|\.html)?$/, '/contact#partnerships'],
  [/^\/market(\/|\.html)?$/, '/about#thesis'],
  [/^\/resources(\/.*|\.html)?$/, '/about#press'],
];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    for (const [re, to] of MOVED) if (re.test(url.pathname)) return Response.redirect(new URL(to, url).toString(), 301);
    if (url.pathname === '/api/enquiries') {
      if (request.method !== 'POST') return json(405, { code: 'method' });
      try {
        return await enquiry(request, env);
      } catch (e) {
        console.error('Enquiry failed', e);
        return json(500, { code: 'error' });
      }
    }
    /* only requests that match no file come this far (wrangler.jsonc: not_found_handling "none"). Build files and photographs
       are kept by the browser for a long time; "not found" must not be, or someone who opens the site while a new version is
       still reaching Cloudflare's servers would hold on to a missing stylesheet for a year */
    const res = await env.ASSETS.fetch(request);
    if (res.status !== 404) return res;
    const page = await env.ASSETS.fetch(new URL('/404', url));
    const headers = new Headers(page.headers);
    headers.set('Cache-Control', 'no-store');
    return new Response(request.method === 'HEAD' ? null : page.body, { status: 404, headers });
  },
};

// Pulse Advisory: adds or updates a MailerLite subscriber (works for new AND existing contacts).
// Requires the environment variable PA_MAILERLITE_TOKEN (or MAILERLITE_API_KEY), set in Netlify, never in the page.
'use strict';

const ALLOWED_ORIGINS = [
  'https://pulse-advisory.co.uk',
  'https://www.pulse-advisory.co.uk'
];

const ALLOWED_GROUPS = new Set([
  '203402276256089319', // Scorecard Leads
  '203479081843427219', '203479129396348366', '203479130365232838', '203479131002767287',
  '203479131543831554', '203479132186609012', '203479132733965829', // deep-dive domains
  '203479133348431490', '203479133874816271', '203479134501864592', // quick check bands
  '203511231937512972', '203511232518423775' // website enquiries, diagnostic call requests
]);

const ALLOWED_FIELDS = new Set([
  'name', 'company', 'phone', 'job_role', 'company_size', 'sector',
  'scorecard_score', 'scorecard_band', 'scorecard_weakest_domain',
  'deep_dive_domain', 'deep_dive_score', 'deep_dive_rating',
  'enquiry_message', 'annual_revenue', 'main_challenge', 'enquiry_source',
  'score_inventory_accuracy', 'score_procurement_governance', 'score_warehouse_efficiency',
  'score_demand_planning', 'score_supply_chain_risk', 'score_digital_maturity', 'score_people_capability'
]);

const EMAIL_RE = /^[A-Za-z0-9._%+'-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

function reply(status, body, origin) {
  const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
  if (origin) { headers['Access-Control-Allow-Origin'] = origin; headers['Vary'] = 'Origin'; }
  return { statusCode: status, headers, body: JSON.stringify(body) };
}

exports.handler = async (event) => {
  const origin = (event.headers && (event.headers.origin || event.headers.Origin)) || '';
  const okOrigin = ALLOWED_ORIGINS.includes(origin) ? origin : '';

  if (event.httpMethod === 'OPTIONS') {
    const r = reply(204, {}, okOrigin);
    r.headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    r.headers['Access-Control-Allow-Headers'] = 'Content-Type';
    r.body = '';
    return r;
  }
  if (event.httpMethod !== 'POST') return reply(405, { ok: false, error: 'method' }, okOrigin);
  // Browser requests from other sites are refused. Requests with no Origin header (same-site GETs excluded) are only allowed for POST from our own pages.
  if (origin && !okOrigin) return reply(403, { ok: false, error: 'origin' });

  const key = process.env.PA_MAILERLITE_TOKEN || process.env.MAILERLITE_API_KEY;
  if (!key) return reply(500, { ok: false, error: 'not-configured' }, okOrigin);

  let data;
  try {
    if ((event.body || '').length > 8000) throw new Error('too large');
    data = JSON.parse(event.body || '{}');
  } catch (e) { return reply(400, { ok: false, error: 'bad-body' }, okOrigin); }

  const f = data.fields || {};
  let email = String(f.email || '').trim().replace(/^[\s<"']+|[\s>"',;:.]+$/g, '');
  if (!EMAIL_RE.test(email) || email.length > 254) return reply(400, { ok: false, error: 'email' }, okOrigin);

  const fields = {};
  Object.keys(f).forEach((k) => {
    if (!ALLOWED_FIELDS.has(k)) return;
    const v = f[k];
    if (v === undefined || v === null || v === '') return;
    fields[k] = String(v).slice(0, k === 'enquiry_message' ? 2000 : 300);
  });

  const groups = (Array.isArray(data.groups) ? data.groups : [])
    .map(String).filter((g) => ALLOWED_GROUPS.has(g));
  if (!groups.length) return reply(400, { ok: false, error: 'group' }, okOrigin);

  try {
    // POST /subscribers is an upsert: creates new contacts and updates existing ones.
    // Status is deliberately not sent, so unsubscribed contacts are never re-activated.
    const res = await fetch('https://connect.mailerlite.com/api/subscribers', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + key,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({ email, fields, groups: Array.from(new Set(groups)) })
    });
    if (res.status === 200 || res.status === 201) return reply(200, { ok: true }, okOrigin);
    return reply(502, { ok: false, error: 'upstream', status: res.status }, okOrigin);
  } catch (e) {
    return reply(502, { ok: false, error: 'network' }, okOrigin);
  }
};

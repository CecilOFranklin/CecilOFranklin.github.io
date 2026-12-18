import { drawAssignments, randomToken, cleanNames, MAX_WISHLIST } from './draw.js';
import { isCohortPage } from './pages.js';

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
const fail = (status, error) => json({ error }, status);

async function readJson(request) {
  try { return await request.json(); } catch { return null; }
}

// POST /api/draw  { names: [...] }
// Creates a group, runs the draw, and returns each person's secret token.
async function createDraw(request, env) {
  const body = await readJson(request);
  const { names, error } = cleanNames(body?.names);
  if (error) return fail(400, error);

  const groupId = randomToken(9);
  const recipients = drawAssignments(names.length);
  const people = names.map((name, idx) => ({ name, idx, token: randomToken(), recipient: recipients[idx] }));

  await env.DB.batch([
    env.DB.prepare('INSERT INTO groups (id, created_at) VALUES (?, ?)').bind(groupId, Date.now()),
    ...people.map((p) =>
      env.DB.prepare(
        'INSERT INTO people (group_id, idx, name, token, recipient_idx) VALUES (?, ?, ?, ?, ?)'
      ).bind(groupId, p.idx, p.name, p.token, p.recipient)
    ),
  ]);

  // Only names and tokens go back: the organizer never sees who drew whom.
  return json({ groupId, people: people.map(({ name, token }) => ({ name, token })) }, 201);
}

function tokenFrom(request, url) {
  const auth = request.headers.get('authorization') || '';
  const m = auth.match(/^Bearer\s+(\S+)$/i);
  return m ? m[1] : url.searchParams.get('t');
}

// GET /api/me   (Authorization: Bearer <token>)
// Returns this person's name, wishlist, and their match's name and wishlist.
async function getMe(token, env) {
  const row = await env.DB.prepare(
    `SELECT p.name AS name, p.wishlist AS wishlist,
            r.name AS recipient, r.wishlist AS recipientWishlist
       FROM people p
       JOIN people r ON r.group_id = p.group_id AND r.idx = p.recipient_idx
      WHERE p.token = ?`
  ).bind(token).first();
  if (!row) return fail(404, 'This link is not valid. Ask the organizer for your link.');
  return json(row);
}

// PUT /api/me/wishlist  { wishlist }   (Authorization: Bearer <token>)
async function saveWishlist(request, token, env) {
  const body = await readJson(request);
  if (typeof body?.wishlist !== 'string') return fail(400, 'Send a wishlist.');
  const wishlist = body.wishlist.trim();
  if (wishlist.length > MAX_WISHLIST) return fail(400, `Keep your wishlist under ${MAX_WISHLIST} characters.`);
  const res = await env.DB.prepare('UPDATE people SET wishlist = ? WHERE token = ?').bind(wishlist, token).run();
  if (!res.meta.changes) return fail(404, 'This link is not valid. Ask the organizer for your link.');
  return json({ wishlist });
}

export async function handleApi(request, env) {
  const url = new URL(request.url);
  const { pathname } = url;
  const method = request.method;

  if (pathname === '/api/draw') {
    if (method !== 'POST') return fail(405, 'Method not allowed');
    return createDraw(request, env);
  }
  if (pathname === '/api/me' || pathname === '/api/me/wishlist') {
    const token = tokenFrom(request, url);
    if (!token) return fail(401, 'Missing link token.');
    if (pathname === '/api/me' && method === 'GET') return getMe(token, env);
    if (pathname === '/api/me/wishlist' && method === 'PUT') return saveWishlist(request, token, env);
    return fail(405, 'Method not allowed');
  }
  return fail(404, 'Not found');
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      try {
        return await handleApi(request, env);
      } catch (err) {
        console.error(err);
        return fail(500, 'Something went wrong. Please try again.');
      }
    }
    // Cohort pages are the same page as /.
    if (env.ASSETS && isCohortPage(url.pathname)) {
      return env.ASSETS.fetch(new Request(new URL('/', url), request));
    }
    // Everything else is a static file from ./public.
    return env.ASSETS ? env.ASSETS.fetch(request) : new Response('Not found', { status: 404 });
  },
};

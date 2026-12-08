// Pure helpers for the draw, kept separate so they can be unit-tested in Node.

function randomInt(max) {
  // Unbiased integer in [0, max) from the platform CSPRNG.
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  do crypto.getRandomValues(buf); while (buf[0] >= limit);
  return buf[0] % max;
}

// Returns an array `r` where person i gives a gift to person r[i],
// and r[i] !== i for every i. Uniform over all such assignments:
// shuffle, and start again if anyone drew themselves.
export function drawAssignments(n) {
  if (n < 2) throw new Error('Need at least 2 people');
  for (;;) {
    const r = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      [r[i], r[j]] = [r[j], r[i]];
    }
    if (r.every((v, i) => v !== i)) return r;
  }
}

export function randomToken(bytes = 16) {
  const buf = new Uint8Array(bytes);
  crypto.getRandomValues(buf);
  return btoa(String.fromCharCode(...buf))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export const MIN_PEOPLE = 2;
export const MAX_PEOPLE = 50;
export const MAX_NAME = 60;
export const MAX_WISHLIST = 2000;

// Trims names, drops blanks, and checks count, length and duplicates.
// Returns { names } or { error }.
export function cleanNames(input) {
  if (!Array.isArray(input)) return { error: 'Send a list of names.' };
  const names = input.map((n) => String(n ?? '').trim().replace(/\s+/g, ' ')).filter(Boolean);
  if (names.length < MIN_PEOPLE) return { error: `Enter at least ${MIN_PEOPLE} names.` };
  if (names.length > MAX_PEOPLE) return { error: `Enter at most ${MAX_PEOPLE} names.` };
  const long = names.find((n) => n.length > MAX_NAME);
  if (long) return { error: `"${long.slice(0, 20)}…" is too long (max ${MAX_NAME} characters).` };
  const seen = new Set();
  for (const n of names) {
    const k = n.toLowerCase();
    if (seen.has(k)) return { error: `"${n}" is listed twice. Make each name unique.` };
    seen.add(k);
  }
  return { names };
}

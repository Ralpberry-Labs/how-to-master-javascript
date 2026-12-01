// Stage 1 checkpoint: values, arrays, objects, functions.

/** Top `n` most frequent lowercase words; ties broken alphabetically. */
export function wordCounts(text, n = 3) {
  const counts = new Map();
  for (const w of text.toLowerCase().match(/[a-z']+/g) ?? []) {
    counts.set(w, (counts.get(w) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, n);
}

/** Group items by the key returned from fn (like Object.groupBy). */
export function groupBy(items, fn) {
  const out = {};
  for (const item of items) (out[fn(item)] ??= []).push(item);
  return out;
}

/** Deep structural equality for plain objects, arrays and primitives. */
export function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a);
  const kb = Object.keys(b);
  return ka.length === kb.length && ka.every((k) => Object.hasOwn(b, k) && deepEqual(a[k], b[k]));
}

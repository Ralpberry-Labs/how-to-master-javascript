import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wordCounts, groupBy, deepEqual } from '../stage1-basics.js';
import { once, debounce, EventEmitter, Range } from '../stage2-closures-classes.js';
import { sleep, retry, mapLimit, withTimeout } from '../stage3-async.js';

test('stage 1', () => {
  assert.deepEqual(wordCounts('b a b c a b', 2), [['b', 3], ['a', 2]]);
  assert.deepEqual(groupBy([1, 2, 3, 4], (n) => (n % 2 ? 'odd' : 'even')), { odd: [1, 3], even: [2, 4] });
  assert.ok(deepEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }));
  assert.ok(!deepEqual({ a: 1 }, { a: 1, b: undefined }));
  assert.ok(deepEqual(NaN, NaN));
});

test('stage 2: once and emitter', () => {
  let calls = 0;
  const f = once(() => ++calls);
  f(); f();
  assert.equal(calls, 1);
  const e = new EventEmitter();
  const seen = [];
  const off = e.on('x', (v) => seen.push(v));
  e.emit('x', 1); off(); e.emit('x', 2);
  assert.deepEqual(seen, [1]);
  assert.deepEqual([...new Range(0, 5, 2)], [0, 2, 4]);
});

test('stage 2: debounce', async () => {
  const seen = [];
  const d = debounce((v) => seen.push(v), 20);
  d(1); d(2); d(3);
  await sleep(50);
  assert.deepEqual(seen, [3]);
});

test('stage 3: retry, mapLimit, timeout, abort', async () => {
  const v = await retry(async (i) => { if (i < 2) throw new Error('no'); return 'ok'; }, { baseMs: 1 });
  assert.equal(v, 'ok');

  let running = 0, peak = 0;
  const out = await mapLimit([1, 2, 3, 4, 5], 2, async (n) => {
    running++; peak = Math.max(peak, running);
    await sleep(5); running--;
    return n * 10;
  });
  assert.deepEqual(out, [10, 20, 30, 40, 50]);
  assert.ok(peak <= 2);

  await assert.rejects(withTimeout(sleep(100), 10), /Timed out/);

  const ac = new AbortController();
  const p = sleep(1000, ac.signal);
  ac.abort(new Error('stop'));
  await assert.rejects(p, /stop/);
});

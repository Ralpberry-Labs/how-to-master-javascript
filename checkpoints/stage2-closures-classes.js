// Stage 2 checkpoint: closures, `this`, classes, private fields, iterators.

/** Returns a function that runs fn at most once and caches the result. */
export function once(fn) {
  let done = false;
  let value;
  return function (...args) {
    if (!done) {
      done = true;
      value = fn.apply(this, args);
    }
    return value;
  };
}

/** Delays calls until `ms` have passed without a new call. */
export function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

export class EventEmitter {
  #handlers = new Map();

  on(event, handler) {
    if (!this.#handlers.has(event)) this.#handlers.set(event, new Set());
    this.#handlers.get(event).add(handler);
    return () => this.#handlers.get(event)?.delete(handler);
  }

  emit(event, ...args) {
    for (const h of this.#handlers.get(event) ?? []) h(...args);
  }
}

/** An iterable numeric range: [...new Range(0, 5, 2)] -> [0, 2, 4]. */
export class Range {
  constructor(start, end, step = 1) {
    Object.assign(this, { start, end, step });
  }

  *[Symbol.iterator]() {
    for (let i = this.start; i < this.end; i += this.step) yield i;
  }
}

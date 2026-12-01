# How to Master JavaScript: The Complete 2027 Roadmap

**A staged path to mastering JavaScript, from your first line of code to expert: the core language, the browser, Node.js, TypeScript, testing and tooling, with time estimates, the best free and paid resources, a project ladder, and runnable checkpoint exercises.**

JavaScript is easy to start and surprisingly hard to master. Most developers learn just enough to use a framework, then get stuck on closures, `this`, the event loop, async bugs and type errors. This roadmap teaches JavaScript in the order that makes those topics click, tells you what to read or watch at each stage, and gives you checkpoints you can run to prove you are ready for the next one.

> **Last reviewed: December 2026.** Language: ECMAScript 2026 (approved June 2026). Runtime: Node.js 24 and 26 are the LTS lines at the time of review. Paid resources are marked **(paid)**.

---

## Table of contents

- [The roadmap at a glance](#the-roadmap-at-a-glance)
- [Setup in 2027](#setup-in-2027)
- [Stage 1: Language foundations](#stage-1-language-foundations)
- [Stage 2: Functions, objects and the DOM](#stage-2-functions-objects-and-the-dom)
- [Stage 3: Asynchronous JavaScript and the event loop](#stage-3-asynchronous-javascript-and-the-event-loop)
- [Stage 4: Professional JavaScript](#stage-4-professional-javascript)
- [Stage 5: Mastery and specialization](#stage-5-mastery-and-specialization)
- [Best JavaScript books compared](#best-javascript-books-compared)
- [Best courses, channels and practice sites](#best-courses-channels-and-practice-sites)
- [Runnable checkpoints](#runnable-checkpoints)
- [Project ladder](#project-ladder)
- [What is new in modern JavaScript](#what-is-new-in-modern-javascript)
- [Common mistakes on the way to mastery](#common-mistakes-on-the-way-to-mastery)
- [FAQ](#faq)
- [Where to go next](#where-to-go-next)
- [Contributing](#contributing)
- [License](#license)

---

## The roadmap at a glance

| Stage | Focus | Time (at ~8 h/week) | You can... |
|---|---|---|---|
| 1. Foundations | values, types, operators, control flow, arrays, objects | 4-6 weeks | solve small problems in the console |
| 2. Functions, objects, DOM | scope, closures, `this`, prototypes, classes, modules, DOM and events | 6-10 weeks | build an interactive page without a framework |
| 3. Async | callbacks, promises, `async`/`await`, `fetch`, the event loop, errors | 4-8 weeks | build an app that talks to APIs reliably |
| 4. Professional | TypeScript, testing, tooling, Node.js, performance, security | 3-6 months | ship maintainable code in a team |
| 5. Mastery | engine internals, the spec, a framework in depth, open source | ongoing | debug anything, teach it, contribute |

Plan on 6-12 months to be job-ready (with a framework) and a few years to truly master the language.

---

## Setup in 2027

- **Browser:** any modern browser with DevTools. Learn the Console, Sources (breakpoints) and Network panels early.
- **Node.js:** install an LTS release from [nodejs.org](https://nodejs.org/en/about/previous-releases). Node.js 26 (released May 2026) entered LTS in October 2026 and enables the Temporal API by default ([release notes](https://nodejs.org/en/blog/release/v26.0.0)). Node 24 is also LTS.
- **Editor:** VS Code (excellent built-in JS/TS support) or WebStorm.
- **Alternative runtimes:** [Deno](https://deno.com/) and [Bun](https://bun.sh/) are worth knowing; learn on Node first since most jobs use it.

---

## Stage 1: Language foundations

**Topics**
- Running JS in the browser console, a `<script>` tag and Node
- `let`, `const`; primitive types; `typeof`; `null` vs `undefined`
- Strings, template literals, numbers and floating point (`0.1 + 0.2`)
- Operators, `===` vs `==`, truthiness, `??` and `?.`
- `if`, `switch`, loops, `for...of` vs `for...in`
- Arrays and their methods (`map`, `filter`, `reduce`, `find`, `toSorted`)
- Objects, destructuring, spread and rest
- Basic error messages and the debugger

**Best resources**

| Resource | Price | Why |
|---|---|---|
| [The Modern JavaScript Tutorial (javascript.info)](https://javascript.info/) | free | The best free structured tutorial; thorough and current, with tasks. |
| [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) | free | The canonical reference docs, plus [MDN Learn web development](https://developer.mozilla.org/en-US/docs/Learn_web_development). |
| [Eloquent JavaScript, 4th ed.](https://eloquentjavascript.net/) (Marijn Haverbeke, 2024) | **free online** / [paid print](https://www.amazon.com/dp/1718504101) | A programming book that happens to use JavaScript; excellent exercises. |
| [freeCodeCamp](https://www.freecodecamp.org/learn/) | free | Interactive curriculum with certifications. |
| [The Odin Project](https://www.theodinproject.com/) | free | Project-based full-stack path; strong community. |

**Best pick:** javascript.info Part 1 alongside Eloquent JavaScript chapters 1-6.

**Checkpoint:** 20 [Exercism JavaScript](https://exercism.org/tracks/javascript) exercises, plus `stage1-basics.js` in [checkpoints](#runnable-checkpoints) written from scratch.

---

## Stage 2: Functions, objects and the DOM

The stage where JavaScript stops feeling weird.

**Topics**
- Scope, hoisting, the temporal dead zone
- Closures and their uses (data privacy, factories, memoization)
- `this`: the four binding rules, arrow functions, `call`/`apply`/`bind`
- Prototypes and the prototype chain; `class` syntax, private `#fields`, static members
- Iterators and generators; `Symbol.iterator`
- ES modules (`import`/`export`), dynamic `import()`
- The DOM: selecting, creating and updating elements; events, bubbling and delegation; forms
- `Map`, `Set`, `WeakMap`; JSON; `structuredClone`

**Best resources**
- [You Don't Know JS Yet](https://github.com/getify/You-Dont-Know-JS) (Kyle Simpson) **(free on GitHub)** - especially *Scope & Closures*, which explains the topic better than anything else.
- javascript.info Parts 1 (advanced functions, prototypes, classes) and 2 (browser).
- [JavaScript30](https://javascript30.com/) **(free)** - 30 small vanilla JS projects.
- Eloquent JavaScript chapters on higher-order functions, objects, the DOM and events.

**Checkpoint:** build a to-do app with vanilla JS: add, edit, delete, filter, persist to `localStorage`, using event delegation. Pass `stage2-closures-classes.js`.

---

## Stage 3: Asynchronous JavaScript and the event loop

**Topics**
- The event loop: call stack, task queue, microtask queue, rendering ([MDN: execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop), [Jake Archibald: Tasks, microtasks, queues and schedules](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/))
- Callbacks, promises, chaining and error propagation
- `async`/`await`, `try`/`catch`, top-level `await`
- `Promise.all`, `allSettled`, `race`, `any`; limiting concurrency
- `fetch`, `AbortController` and timeouts
- Streams basics, Web Workers

**Best resources**
- javascript.info "Promises, async/await" section.
- *You Don't Know JS Yet* (free) and *Eloquent JavaScript* chapter on asynchronous programming.
- [Full Stack Open](https://fullstackopen.com/en/) (University of Helsinki) **(free)** - React, Node, APIs and testing with real deadlines.

**Checkpoint:** a weather or search app that fetches from a public API with loading and error states, cancellation of stale requests, and retry. Pass `stage3-async.js`.

---

## Stage 4: Professional JavaScript

**Topics**
- **TypeScript:** types, generics, narrowing, utility types, strict mode ([TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html))
- **Testing:** unit tests ([Node's built-in test runner](https://nodejs.org/api/test.html), [Vitest](https://vitest.dev/)), end-to-end tests ([Playwright](https://playwright.dev/))
- **Tooling:** npm/pnpm, [Vite](https://vite.dev/), [ESLint](https://eslint.org/), [Prettier](https://prettier.io/) or [Biome](https://biomejs.dev/)
- **Node.js:** modules, `fs`, streams, HTTP servers, environment config ([Node.js Learn](https://nodejs.org/en/learn))
- **Performance:** DevTools profiling, Core Web Vitals, bundle size ([web.dev Learn](https://web.dev/learn))
- **Security:** XSS, CSRF, dependency risk, safe DOM APIs
- **Compatibility:** checking support on [Can I use](https://caniuse.com/)

**Best resources**

| Resource | Price | Why |
|---|---|---|
| [JavaScript: The Definitive Guide, 7th ed.](https://www.amazon.com/dp/1491952024) (David Flanagan) | paid | The comprehensive reference for the language, browser and Node. |
| [Effective TypeScript, 2nd ed.](https://www.amazon.com/dp/1098155068) (Dan Vanderkam, 2024) | paid | 83 items on using TypeScript well. The best second TypeScript book. |
| [Total TypeScript](https://www.totaltypescript.com/) | free tutorials / paid workshops | Hands-on TypeScript exercises. |
| [Exploring JavaScript](https://payhip.com/rauschma) (Axel Rauschmayer) | paid (via Payhip) | Precise, up-to-date coverage of the language. Note: the author took the free online versions of his books offline in 2026; purchased copies remain available. |
| [Frontend Masters](https://frontendmasters.com/) | paid | Deep-dive video workshops (JS internals, TypeScript, performance). |

**Checkpoint:** a full-stack app in TypeScript (for example Node API + React or Svelte front end) with unit and end-to-end tests, linting and CI.

---

## Stage 5: Mastery and specialization

**Deepen the language**
- Read parts of the [ECMAScript specification](https://tc39.es/ecma262/) to answer "what exactly happens when..." questions.
- Follow [TC39 proposals](https://github.com/tc39/proposals) and the [V8 blog](https://v8.dev/blog) for how features and engines evolve.
- Understand memory: garbage collection, leaks via closures and listeners, `WeakRef`.
- Learn how bundlers, transpilers and source maps work by building a tiny one.

**Pick a direction**

| Direction | Start with |
|---|---|
| Front end | [React](https://react.dev/learn), [Vue](https://vuejs.org/guide/introduction.html), [Svelte](https://svelte.dev/tutorial) or [Angular](https://angular.dev/); accessibility and performance |
| Back end | Node.js frameworks, databases, queues, auth |
| Full stack | A meta-framework (Next.js, Nuxt, SvelteKit, Remix-style routers) |
| Tooling | ESLint plugins, Vite plugins, codemods |
| Mobile / desktop | React Native, Electron, Tauri |

**Mastery signals:** you can predict the output of tricky async ordering code; you know why a framework re-renders; you can read a library's source to fix a bug; you can explain a TC39 proposal to a colleague.

---

## Best JavaScript books compared

| Book | Level | Price | Best for |
|---|---|---|---|
| [Eloquent JavaScript, 4th ed.](https://eloquentjavascript.net/) | beginner-intermediate | free online | learning to program with JS |
| [You Don't Know JS Yet](https://github.com/getify/You-Dont-Know-JS) | intermediate | free on GitHub | scope, closures, how JS really works |
| [JavaScript: The Definitive Guide, 7th ed.](https://www.amazon.com/dp/1491952024) | intermediate-advanced | paid | reference |
| [Exploring JavaScript](https://payhip.com/rauschma) | intermediate-advanced | paid | precise modern language coverage |
| [Effective TypeScript, 2nd ed.](https://www.amazon.com/dp/1098155068) | intermediate-advanced | paid | TypeScript judgment |

**If you buy only one:** *JavaScript: The Definitive Guide*. **Free-only path:** javascript.info, then *Eloquent JavaScript*, then *You Don't Know JS Yet*, then the TypeScript Handbook.

---

## Best courses, channels and practice sites

| Resource | Type | Price |
|---|---|---|
| [javascript.info](https://javascript.info/) | tutorial | free |
| [The Odin Project](https://www.theodinproject.com/) | curriculum | free |
| [freeCodeCamp](https://www.freecodecamp.org/learn/) | curriculum | free |
| [Full Stack Open](https://fullstackopen.com/en/) | university course | free |
| [JavaScript30](https://javascript30.com/) | projects | free |
| [Exercism JavaScript](https://exercism.org/tracks/javascript) | exercises + mentoring | free |
| [Codewars](https://www.codewars.com/) | kata | free |
| [roadmap.sh JavaScript](https://roadmap.sh/javascript) | topic map | free |
| [JS Is Weird](https://jsisweird.com/) | quiz on language quirks | free |
| [Fireship](https://www.youtube.com/@Fireship) | YouTube | free |
| [Web Dev Simplified](https://www.youtube.com/@WebDevSimplified) | YouTube | free |
| [Josh W. Comeau](https://www.joshwcomeau.com/) | blog + courses | free posts / paid courses |
| [JavaScript Weekly](https://javascriptweekly.com/) | newsletter | free |

---

## Runnable checkpoints

The [`checkpoints/`](checkpoints/) folder has three modules and tests using only Node's built-in test runner (no installs). **Delete the bodies, write your own, run the tests.**

| File | Stage | Covers |
|---|---|---|
| `stage1-basics.js` | 1 | `Map`, regex, sorting with comparators, `??=`, deep equality and `Object.is` |
| `stage2-closures-classes.js` | 2 | closures (`once`, `debounce`), `this` forwarding, private fields, generators and `Symbol.iterator` |
| `stage3-async.js` | 3 | promises, exponential backoff, bounded concurrency, timeouts, `AbortSignal` |

```bash
cd checkpoints
node --test        # Node 20+; or: npm test
```

---

## Project ladder

| # | Project | Stage | Skills |
|---|---|---|---|
| 1 | Tip calculator and unit converter | 1 | variables, functions, DOM basics |
| 2 | To-do app with filters and `localStorage` | 2 | events, delegation, state |
| 3 | Memory card game | 2 | timers, arrays, classes |
| 4 | Movie search with a public API, debounced input, cancellation | 3 | `fetch`, `AbortController`, error handling |
| 5 | Markdown note app with routing (no framework) | 2-3 | modules, history API |
| 6 | REST API in Node with tests | 4 | HTTP, validation, testing |
| 7 | Same app rewritten in TypeScript with a framework | 4 | types, components |
| 8 | Real-time chat with WebSockets | 4 | networking, state sync |
| 9 | Publish an npm package with types and tests | 4-5 | packaging, semver |
| 10 | Build a tiny reactive UI library or bundler | 5 | internals |

---

## What is new in modern JavaScript

| Edition | Notable additions |
|---|---|
| ES2026 (June 2026) | Standard library additions including `Array.fromAsync`, `Error.isError`, `Math.sumPrecise`, and base64/hex methods on `Uint8Array`. |
| ES2025 | Iterator helpers (`.map`, `.filter`, `.take` on iterators), new `Set` methods (`union`, `intersection`...), `Promise.try`, `RegExp.escape`, JSON modules with import attributes, `Float16Array`. |
| ES2024 | `Object.groupBy`, `Map.groupBy`, `Promise.withResolvers`, resizable `ArrayBuffer`. |
| ES2023 | Non-mutating array methods: `toSorted`, `toReversed`, `toSpliced`, `with`; `findLast`. |
| ES2022 | Class fields and private `#members`, top-level `await`, `.at()`, `Object.hasOwn`, `Error` cause. |

**Temporal**, the long-awaited replacement for `Date`, reached Stage 4 at TC39 in 2026 and is slated for ES2027; it is already enabled by default in Node.js 26 and documented on [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal). Check [TC39](https://tc39.es/) for current status.

---

## Common mistakes on the way to mastery

- **Jumping to a framework too early.** Frameworks hide closures, async and the DOM; you will need them anyway when something breaks.
- **Memorizing instead of predicting.** Before running code, predict the output. Especially for async ordering and `this`.
- **Ignoring errors in promises.** Every `async` call needs a plan for failure and cancellation.
- **Mutating shared state.** Prefer `toSorted`, spread and `structuredClone` when you need copies.
- **Avoiding TypeScript forever.** Most professional JS codebases use it; learn it after Stage 3.
- **Copying code you cannot explain**, including from AI assistants. If you cannot explain it, you cannot debug it.

---

## FAQ

**How long does it take to master JavaScript?**
About 3-6 months to be comfortable with the language, 6-12 months to be job-ready with a framework, and several years to master it.

**What is the best way to learn JavaScript?**
A structured free tutorial (javascript.info or The Odin Project), plus building small projects without a framework until async and closures feel natural.

**What is the best JavaScript book?**
*Eloquent JavaScript* (free) for learning, *You Don't Know JS Yet* (free) for depth, *JavaScript: The Definitive Guide* (paid) as a reference.

**Should I learn TypeScript or JavaScript first?**
JavaScript first, at least through Stage 3. TypeScript is JavaScript with types; it makes much more sense once you understand what it is describing.

**Do I need to learn jQuery?**
No. Modern DOM APIs cover what jQuery was used for. You may still meet it in older codebases.

**Is JavaScript still worth learning in 2027?**
Yes. It is the only language that runs natively in every browser, and with Node, Deno and Bun it runs servers, tools and edge functions too.

**Which framework should I learn?**
React has the largest job market; Vue, Svelte and Angular are all solid. Learn one well after you understand vanilla JavaScript.

---

## Where to go next

- [How to Master Python](https://github.com/Ralpberry-Labs/how-to-master-python) for a second language.
- [system-design-books](https://github.com/Ralpberry-Labs/system-design-books) when you move into backend and architecture.
- [Top 100 Open Source](https://github.com/Ralpberry-Labs/top-100-oss).

---

## Contributing

Issues and pull requests welcome: broken links, new language features, better resources, or new checkpoint exercises (no dependencies, tests with `node:test`). Write descriptions in your own words and mark paid resources.

## License

Text and code are released under the [MIT License](LICENSE).

If this helped you, a star helps others find it.

## More free resources
Part of the [Ralpberry Labs](https://github.com/Ralpberry-Labs) open-source collection. See also [Top 100 Open Source](https://github.com/Ralpberry-Labs/top-100-oss).

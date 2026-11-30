"use client";
// Construct Design · forge. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=forge

/**
 * FORGE · website hero
 *
 * The launch screen of an AI coding agent, on a white ground. The product
 * moment is drawn in code, but cinematically: the repository lies on a floor
 * that runs away from you to a white horizon (the tests on the left, the file
 * being fixed in the middle, the terminal on the right), scrolling slowly into
 * the distance. Every few seconds the agent strikes a line through and types
 * its replacement white-hot; the line cools like forged metal (yellow, orange,
 * red, then ink) as it recedes, and the spot where it was struck glows on the
 * floor. A run console floats over the floor and walks the run: read, find,
 * fix, test, open the PR, deploy. The pointer turns the camera a few degrees.
 * Pick a task to start a new run.
 *
 * One file, React only. Mona Sans + Geist Mono from Google Fonts (in the CSS).
 *
 *   <Forge />
 *   <Forge brand="Forge" cta="Start a run" />
 *
 * Props
 *   brand    the wordmark                    "Forge"
 *   cta      the main button                 "Start a run"
 *   task     which task runs first (0–2)     0
 *   speed    floor speed, rows per minute    24
 *   sound    a tiny synthesized tick on key moments (after a gesture, honours the gallery mute)  true
 *   onCta    called when the button is pressed
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Container queries recompose it for a phone. Reduced motion: the floor
 * holds still with one line mid-cooling and the console shows a finished run.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Props = {
  brand?: string;
  cta?: string;
  task?: number;
  speed?: number;
  sound?: boolean;
  onCta?: () => void;
};

// The file being fixed: a real-looking checkout module, cycled.
const CODE = [
  "import { db } from \"@/lib/db\";",
  "import { money, type Cents } from \"@/lib/money\";",
  "import { applyPromo } from \"./promo\";",
  "",
  "export type Line = { sku: string; qty: number; unit: Cents };",
  "",
  "export async function cartTotal(cartId: string) {",
  "  const cart = await db.cart.find(cartId, { lines: true });",
  "  if (!cart) throw new NotFound(\"cart\", cartId);",
  "",
  "  let subtotal = 0 as Cents;",
  "  for (const line of cart.lines) {",
  "    subtotal = money.add(subtotal, money.mul(line.unit, line.qty));",
  "  }",
  "",
  "  const promo = await applyPromo(cart.promoCode, subtotal);",
  "  const shipping = subtotal >= 6000 ? 0 : 495;",
  "  const tax = money.round(subtotal * cart.region.vat);",
  "",
  "  return {",
  "    subtotal,",
  "    discount: promo.amount,",
  "    shipping,",
  "    tax,",
  "    total: subtotal - promo.amount + shipping + tax,",
  "  };",
  "}",
  "",
  "export function lockCart(cartId: string, ttl = 30_000) {",
  "  return db.lock(`cart:${cartId}`, { ttl, retries: 3 });",
  "}",
  "",
  "// Called by the payment webhook once Stripe confirms.",
  "export async function settle(cartId: string, intent: string) {",
  "  const total = await cartTotal(cartId);",
  "  await db.order.create({ cartId, intent, total: total.total });",
  "  await db.cart.archive(cartId);",
  "}",
  "",
];

// The test file, on the left.
const TESTS = [
  "describe(\"cartTotal\", () => {",
  "  it(\"adds VAT once per cart\", async () => {",
  "    const cart = await seedCart({ lines: 3 });",
  "    expect((await cartTotal(cart.id)).tax).toBe(1197);",
  "  });",
  "",
  "  it(\"survives two webhooks at once\", async () => {",
  "    const cart = await seedCart({ lines: 1 });",
  "    await Promise.all([settle(cart.id, \"pi_1\"), settle(cart.id, \"pi_1\")]);",
  "    expect(await db.order.count(cart.id)).toBe(1);",
  "  });",
  "",
  "  it(\"ships free from 60.00\", async () => {",
  "    const cart = await seedCart({ subtotal: 6000 });",
  "    expect((await cartTotal(cart.id)).shipping).toBe(0);",
  "  });",
  "});",
  "",
];

// The terminal, on the right.
const TERM = [
  "$ pnpm test cart",
  " RUN  v3.2.4  /app",
  " ✓ cart/total.test.ts > adds VAT once per cart  12ms",
  " ✓ cart/total.test.ts > survives two webhooks  41ms",
  " ✓ cart/total.test.ts > ships free from 60.00  8ms",
  " ✓ cart/promo.test.ts (14 tests)  96ms",
  " ✓ checkout/flow.test.ts (31 tests)  1.2s",
  "",
  " Test Files  38 passed (38)",
  "      Tests  412 passed (412)",
  "   Duration  6.81s",
  "",
  "$ git push forge/fix-checkout-race",
  "→ pull request #2481 opened",
  "",
];

// What the agent writes, one line at a time.
const FIXES = [
  "  await using lock = await lockCart(cartId);",
  "  const cart = await db.cart.find(cartId, { lines: true, for: \"update\" });",
  "  const promo = await applyPromo(cart.promoCode, subtotal, { at: cart.pricedAt });",
  "  const tax = money.round(money.mul(subtotal, cart.region.vat));",
  "  if (cart.status === \"settled\") return cart.totals;",
  "  await db.order.upsert({ cartId, intent }, { total: total.total });",
  "  const shipping = money.gte(subtotal, region.freeFrom) ? 0 : region.ship;",
];

const TASKS = [
  {
    title: "Fix the flaky checkout test",
    steps: ["Read 214 files", "Found a race in cart/total.ts", "Wrote the fix in 3 files", "412 tests passed", "Opened pull request #2481", "Deployed to production"],
    done: "Merged #2481 · 4m 12s",
  },
  {
    title: "Add Apple Pay to checkout",
    steps: ["Read the Stripe docs", "Planned 6 changes", "Wrote 4 files, 1 migration", "418 tests passed", "Opened pull request #2482", "Preview is live"],
    done: "Ready for review · 9m 40s",
  },
  {
    title: "Upgrade the app to React 19",
    steps: ["Mapped 61 components", "Replaced 14 deprecated APIs", "Fixed 3 type errors", "412 tests passed", "Opened pull request #2483", "Deployed to staging"],
    done: "Merged #2483 · 12m 05s",
  },
];

const ROWS = 40; // rows kept on the floor
const WORK = ROWS - 9; // the row the agent strikes (near the viewer)

type Row = { id: number; text: string; kind: "plain" | "del" | "hot"; typed: number };

const KW = /\b(import|from|export|type|async|function|const|let|for|of|if|throw|return|await|new|using|describe|it|expect)\b/g;

function Code({ text }: { text: string }) {
  if (!text) return <span>&nbsp;</span>;
  if (text.trim().startsWith("//")) return <span className="fg-c">{text}</span>;
  const out: ReactNode[] = [];
  let k = 0;
  for (const p of text.split(/("[^"]*"|`[^`]*`)/g)) {
    if (/^["`]/.test(p)) {
      out.push(
        <span key={k++} className="fg-s">
          {p}
        </span>,
      );
      continue;
    }
    let last = 0;
    p.replace(KW, (m: string, _g: string, i: number) => {
      if (i > last) out.push(p.slice(last, i));
      out.push(
        <span key={k++} className="fg-k">
          {m}
        </span>,
      );
      last = i + m.length;
      return m;
    });
    if (last < p.length) out.push(p.slice(last));
  }
  return <>{out}</>;
}

function Term({ text }: { text: string }) {
  if (!text) return <span>&nbsp;</span>;
  if (text.includes("✓")) {
    const [a, b] = text.split("✓");
    return (
      <>
        {a}
        <span className="fg-ok">✓</span>
        {b}
      </>
    );
  }
  if (text.startsWith("$") || text.startsWith("→")) return <span className="fg-k">{text}</span>;
  return <>{text}</>;
}

function useTick(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  const armed = useRef(false);
  useEffect(() => {
    const arm = () => {
      armed.current = true;
    };
    window.addEventListener("pointerdown", arm);
    window.addEventListener("keydown", arm);
    return () => {
      window.removeEventListener("pointerdown", arm);
      window.removeEventListener("keydown", arm);
    };
  }, []);
  return useCallback(
    (kind: "tick" | "ship" | "click" | "strike") => {
      if (!enabled || !armed.current) return;
      if (document.documentElement.dataset.cdMute === "1") return;
      try {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!ctx.current) ctx.current = new AC();
        const ac = ctx.current;
        if (ac.state === "suspended") void ac.resume();
        const t = ac.currentTime;
        if (kind === "strike") {
          // a small anvil ping: two inharmonic partials, fast decay
          [2380, 3570].forEach((f, i) => {
            const so = ac.createOscillator();
            const sg = ac.createGain();
            so.frequency.value = f;
            sg.gain.setValueAtTime(0.0001, t);
            sg.gain.exponentialRampToValueAtTime(i ? 0.012 : 0.03, t + 0.003);
            sg.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
            so.connect(sg).connect(ac.destination);
            so.start(t);
            so.stop(t + 0.07);
          });
          return;
        }
        const o = ac.createOscillator();
        const g = ac.createGain();
        o.type = kind === "click" ? "triangle" : "sine";
        o.frequency.setValueAtTime(kind === "ship" ? 1320 : kind === "click" ? 520 : 2100, t);
        if (kind === "ship") o.frequency.exponentialRampToValueAtTime(1760, t + 0.05);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(kind === "tick" ? 0.025 : 0.05, t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t + (kind === "ship" ? 0.06 : 0.035));
        o.connect(g).connect(ac.destination);
        o.start(t);
        o.stop(t + 0.07);
      } catch {
        /* no audio here */
      }
    },
    [enabled],
  );
}

const plain = (id: number): Row => ({ id, text: CODE[id % CODE.length], kind: "plain", typed: 0 });

export default function Forge({ brand = "Forge", cta = "Start a run", task = 0, speed = 24, sound = true, onCta }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const play = useTick(sound);
  const seq = useRef(ROWS);
  const fix = useRef(1);
  const [rows, setRows] = useState<Row[]>(() =>
    Array.from({ length: ROWS }, (_, i) =>
      // the resting frame shows one line mid-cooling (also the reduced-motion still)
      i === WORK - 3 ? { id: i, text: FIXES[0], kind: "hot", typed: FIXES[0].length } : plain(i),
    ),
  );
  const [strike, setStrike] = useState(0);
  const [sparks, setSparks] = useState<{ id: number; x: number; y: number; bits: [number, number, number][] } | null>(null);
  const playRef = useRef(play);
  playRef.current = play;
  const [run, setRun] = useState({ task: Math.abs(task) % TASKS.length, step: 3, hold: false });

  // The floor: rows recede into the distance; the agent rewrites one near the viewer every few seconds.
  useEffect(() => {
    const el = root.current;
    const ls = list.current;
    if (!el || !ls) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let visible = true;
    let last = performance.now();
    let off = 0;
    let since = 1.4;
    let typing = 0;
    const timers: number[] = [];
    const rowH = () => (ls.firstElementChild as HTMLElement | null)?.offsetHeight ?? 0;
    let H = rowH() || 40;
    const ro = new ResizeObserver(() => (H = rowH() || H));
    ro.observe(ls);

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      off += dt * (speed / 60) * H;
      if (off >= H) {
        off -= H;
        setRows((r) => [...r.slice(1), plain(seq.current++)]);
      }
      ls.style.transform = `translate3d(0, ${(-off).toFixed(2)}px, 0)`;
      since += dt;
      if (since > 3.6 && !typing) {
        since = 0;
        const line = FIXES[fix.current++ % FIXES.length];
        let target = -1;
        setRows((r) => {
          target = r[WORK]?.id ?? -1;
          return r.map((x) => (x.id === target ? { ...x, kind: "del" } : x));
        });
        timers.push(
          window.setTimeout(() => {
            setStrike((s) => s + 1);
            playRef.current("strike");
            const code = el.querySelector(`[data-id="${target}"] .fg-code`);
            if (code) {
              const a = el.getBoundingClientRect();
              const b = code.getBoundingClientRect();
              const k = a.width / el.offsetWidth || 1;
              setSparks({
                id: Date.now(),
                x: (b.left - a.left + Math.min(b.width, 40)) / k,
                y: (b.top - a.top + b.height / 2) / k,
                bits: Array.from({ length: 16 }, () => [(Math.random() - 0.3) * 160, -40 - Math.random() * 130, 0.6 + Math.random() * 0.7]),
              });
            }
            setRows((r) => r.map((x) => (x.id === target ? { ...x, kind: "hot", text: line, typed: 0 } : x)));
            typing = window.setInterval(() => {
              let doneTyping = false;
              setRows((r) =>
                r.map((x) => {
                  if (x.id !== target) return x;
                  const typed = Math.min(x.text.length, x.typed + 2);
                  doneTyping = typed >= x.text.length;
                  return { ...x, typed };
                }),
              );
              if (doneTyping) {
                window.clearInterval(typing);
                typing = 0;
              }
            }, 28);
          }, 560),
        );
      }
      if (visible) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      cancelAnimationFrame(raf);
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      if (typing) window.clearInterval(typing);
    };
  }, [speed]);

  // The camera turns a few degrees toward the pointer, eased; it returns to rest when the pointer leaves.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let raf = 0;
    const ease = () => {
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      el.style.setProperty("--fg-px", x.toFixed(3));
      el.style.setProperty("--fg-py", y.toFixed(3));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(ease) : 0;
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(ease);
    };
    const leave = () => {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(ease);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  // The run: one step every ~2.2 s, a hold on the result, then the next task.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRun((r) => ({ ...r, step: TASKS[r.task].steps.length, hold: true }));
      return;
    }
    const id = window.setInterval(() => {
      setRun((r) => {
        const n = TASKS[r.task].steps.length;
        if (r.step < n) return { ...r, step: r.step + 1 };
        if (!r.hold) return { ...r, hold: true };
        return { task: (r.task + 1) % TASKS.length, step: 0, hold: false };
      });
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  const prevStep = useRef(run.step);
  useEffect(() => {
    if (run.step === prevStep.current) return;
    const n = TASKS[run.task].steps.length;
    if (run.step === n) play("ship");
    else if (run.step > 0) play("tick");
    prevStep.current = run.step;
  }, [run, play]);

  /* a new first task is shown at once, at the same point the page opens on (no sound: nobody picked it) */
  const shownTask = useRef(task);
  useEffect(() => {
    if (shownTask.current === task) return;
    shownTask.current = task;
    const t = Math.abs(task) % TASKS.length;
    const step = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? TASKS[t].steps.length : 3;
    prevStep.current = step;
    setRun({ task: t, step, hold: step >= TASKS[t].steps.length });
  }, [task]);

  const pick = (i: number) => {
    play("click");
    setRun({ task: i, step: 0, hold: false });
  };

  const T = TASKS[run.task];
  const finished = run.step >= T.steps.length;

  return (
    <div ref={root} className="fg-root">
      <style>{css}</style>

      <div className="fg-stage" aria-hidden>
        <div className="fg-floor">
          <div className="fg-pool" key={strike} />
          <div ref={list} className="fg-list">
            {rows.map((r, i) => (
              <div key={r.id} data-id={r.id} className="fg-row" data-k={r.kind} data-work={i === WORK || undefined}>
                <span className="fg-pane fg-left">
                  <Code text={TESTS[r.id % TESTS.length]} />
                </span>
                <span className="fg-pane fg-mid">
                  <span className="fg-ln">{1 + (r.id % 400)}</span>
                  <span className="fg-gut">{r.kind === "del" ? "−" : r.kind === "hot" ? "+" : ""}</span>
                  <span className="fg-code">
                    <Code text={r.kind === "hot" ? r.text.slice(0, r.typed || r.text.length) : r.text} />
                    {r.kind === "hot" && r.typed > 0 && r.typed < r.text.length ? <i className="fg-caret" /> : null}
                  </span>
                </span>
                <span className="fg-pane fg-right">
                  <Term text={TERM[r.id % TERM.length]} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="fg-haze" aria-hidden />
      {sparks ? (
        <div className="fg-sparks" key={sparks.id} style={{ left: sparks.x, top: sparks.y }} aria-hidden>
          {sparks.bits.map(([dx, dy, d], i) => (
            <i key={i} style={{ "--dx": `${dx.toFixed(0)}px`, "--dy": `${dy.toFixed(0)}px`, "--d": `${d.toFixed(2)}s` } as CSSProperties} />
          ))}
        </div>
      ) : null}

      <header className="fg-nav">
        <a className="fg-brand" href="#" aria-label={brand}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M3 6.5h18l-3.4 5.5H6.4z" fill="currentColor" />
            <path d="M9.5 12v4.5h5V12M6.5 19.5h11" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          {brand}
        </a>
        <nav className="fg-links" aria-label="Main">
          <a href="#">Product</a>
          <a href="#">Docs</a>
          <a href="#">Pricing</a>
          <a href="#">Changelog</a>
        </nav>
        <a className="fg-signin" href="#">
          Sign in
        </a>
      </header>

      <div className="fg-head">
        <h1 className="fg-title">
          <span>The coding agent</span>
          <span>that ships the fix.</span>
        </h1>
        <div className="fg-side">
          <p className="fg-sub">
            {brand} reads your whole repo, writes the change, runs your tests until they pass and opens the pull request. You review one diff, not forty prompts.
          </p>
          <div className="fg-actions">
            <button type="button" className="fg-btn" onClick={() => (play("click"), onCta?.())}>
              {cta}
              <svg viewBox="0 0 16 16" aria-hidden>
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className="fg-note">GitHub, GitLab or your terminal</span>
          </div>
        </div>
      </div>

      <section className="fg-run" aria-label="A run in progress">
        <div className="fg-run-top">
          <span className={`fg-dot${finished ? " is-done" : ""}`} aria-hidden />
          <span>run 7f3a · main</span>
          <span className="fg-run-time">{finished ? "done" : `${run.step * 41 + 12}s`}</span>
        </div>
        <p className="fg-task">{T.title}</p>
        <ol className="fg-steps">
          {T.steps.map((s, i) => (
            <li key={s} data-s={i < run.step ? "done" : i === run.step ? "now" : "next"}>
              <span className="fg-mark" aria-hidden />
              {s}
            </li>
          ))}
        </ol>
        <p className="fg-result" data-on={finished || undefined} aria-live="polite">
          {finished ? T.done : "Working…"}
        </p>
        <div className="fg-tasks" role="group" aria-label="Try another task">
          {TASKS.map((t, i) => (
            <button key={t.title} type="button" aria-pressed={i === run.task} onClick={() => pick(i)}>
              {["Flaky test", "Apple Pay", "React 19"][i]}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@75..125,300..900&family=Geist+Mono:wght@400;500&display=swap');

.fg-root {
  --fg-px: 0; --fg-py: 0;
  --ink: #0d0e10; --mute: #5b5f66;
  container-type: inline-size;
  position: relative; isolation: isolate; overflow: hidden;
  width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  background: #ffffff; color: var(--ink);
  font-family: "Mona Sans", ui-sans-serif, system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* The floor of code, in perspective, running to a white horizon. */
.fg-stage {
  position: absolute; inset: 40% 0 0 0; z-index: 0;
  perspective: 760px; perspective-origin: calc(50% + var(--fg-px) * 8%) -20%;
  pointer-events: none;
}
.fg-floor {
  position: absolute; left: 50%; bottom: -4%;
  width: 150cqi; height: 230%; margin-left: -75cqi;
  transform-origin: 50% 100%;
  transform: rotateX(calc(64deg + var(--fg-py) * -2deg)) rotateZ(calc(var(--fg-px) * -2.5deg));
}
.fg-list {
  position: absolute; left: 0; right: 0; bottom: -2.8cqi;
  font-family: "Geist Mono", ui-monospace, monospace; font-size: 1.36cqi;
  will-change: transform;
}
.fg-row { display: grid; grid-template-columns: 1fr 1.5fr 1fr; height: 2.8cqi; align-items: center; white-space: pre; color: #a2a7ae; }
.fg-pane { display: flex; align-items: center; height: 100%; overflow: hidden; padding-left: 2.4cqi; border-left: 1.5px solid #e2e5e8; }
.fg-left { color: #c3c7cc; border-left: 0; }
.fg-left .fg-k { color: #9ca1a8; }
.fg-left .fg-s { color: #b8bcc2; }
.fg-right { color: #b7bbc1; }
.fg-ok { color: #1fae5b; }
.fg-ln { width: 3.4em; flex: none; text-align: right; padding-right: 1.4em; color: #d6d9dd; font-variant-numeric: tabular-nums; }
.fg-gut { width: 1.3em; flex: none; color: #c4c7cc; }
.fg-code { position: relative; padding: .18em .5em; border-radius: .35em; }
.fg-mid .fg-k { color: #1e2126; font-weight: 500; }
.fg-mid .fg-s { color: #6b7280; }
.fg-c { color: #c2c6cc; }
.fg-row[data-k="del"] .fg-code { color: #cbbdb8; text-decoration: line-through; text-decoration-color: #e2553a; text-decoration-thickness: 2px; }
.fg-row[data-k="del"] .fg-code * { color: inherit; }
.fg-row[data-k="del"] .fg-gut { color: #e2553a; }
.fg-row[data-k="hot"] .fg-gut { color: #ff6a1a; font-weight: 500; }
/* White-hot, then yellow, orange, red, and finally cool ink. */
.fg-row[data-k="hot"] .fg-code { animation: fg-cool 8s cubic-bezier(.25,.1,.3,1) both; }
.fg-row[data-k="hot"] .fg-code * { color: inherit; }
@keyframes fg-cool {
  0%   { background: #fffdf0; color: #6b4300; box-shadow: 0 0 0 1px #ffe27a, 0 0 30px 8px rgba(255,220,80,.8), 0 0 90px 26px rgba(255,170,30,.45); }
  12%  { background: #ffd84a; color: #3d2200; box-shadow: 0 0 26px 6px rgba(255,190,40,.7), 0 0 70px 18px rgba(255,120,20,.35); }
  30%  { background: #ff8a1f; color: #fff; box-shadow: 0 0 20px 3px rgba(255,110,20,.55), 0 0 56px 12px rgba(255,80,20,.25); }
  52%  { background: #e33a1a; color: #fff; box-shadow: 0 0 14px 2px rgba(227,58,26,.35); }
  74%  { background: rgba(110,32,18,.14); color: #3a2a26; box-shadow: none; }
  100% { background: rgba(13,14,16,0); color: #24272c; box-shadow: none; }
}
.fg-caret { display: inline-block; width: .55em; height: 1.1em; margin-left: 1px; vertical-align: -.18em; background: #ff5a1f; }
.fg-row[data-work] .fg-ln { color: #ff6a1a; }
/* The glow on the floor where the line was struck. */
.fg-pool {
  position: absolute; left: 50%; bottom: 7%; width: 64cqi; height: 22cqi; margin-left: -28cqi;
  background: radial-gradient(closest-side, rgba(255,170,40,.42), rgba(255,120,30,.16) 55%, rgba(255,120,30,0));
  animation: fg-pool 3.4s ease-out both; pointer-events: none;
}
@keyframes fg-pool { 0% { opacity: 0; transform: scale(.7); } 12% { opacity: 1; transform: scale(1); } 100% { opacity: 0; transform: scale(1.08); } }

.fg-sparks { position: absolute; z-index: 1; width: 0; height: 0; pointer-events: none; }
.fg-sparks i {
  position: absolute; left: 0; top: 0; width: 3px; height: 3px; border-radius: 2px;
  background: #fff3b0; box-shadow: 0 0 6px 1px rgba(255,150,30,.9);
  animation: fg-spark var(--d) cubic-bezier(.12,.7,.35,1) both;
}
@keyframes fg-spark {
  0% { transform: translate(0, 0) scale(1.2); opacity: 1; background: #fffbe6; }
  45% { opacity: 1; background: #ffc13a; }
  100% { transform: translate(var(--dx), calc(var(--dy) + 60px)) scale(.4); opacity: 0; background: #ff5a1f; }
}
.fg-haze {
  position: absolute; inset: 0; z-index: 1; pointer-events: none;
  background:
    linear-gradient(180deg, #fff 0%, #fff 44%, rgba(255,255,255,.9) 50%, rgba(255,255,255,.45) 60%, rgba(255,255,255,0) 74%),
    linear-gradient(90deg, rgba(255,255,255,.7), rgba(255,255,255,0) 16%, rgba(255,255,255,0) 84%, rgba(255,255,255,.7));
}

/* Nav */
.fg-nav { position: absolute; z-index: 3; inset: 26px 40px auto; display: flex; align-items: center; gap: 30px; }
.fg-brand { display: inline-flex; align-items: center; gap: 9px; color: inherit; text-decoration: none; font-weight: 720; font-size: 19px; letter-spacing: -.02em; font-variation-settings: "wdth" 112; }
.fg-brand svg { width: 22px; height: 22px; }
.fg-links { display: flex; gap: 26px; margin-left: 28px; font-size: 14.5px; font-weight: 500; }
.fg-links a, .fg-signin { color: var(--mute); text-decoration: none; transition: color .2s; }
.fg-links a:hover, .fg-signin:hover { color: var(--ink); }
.fg-signin { margin-left: auto; font-size: 14.5px; font-weight: 500; }

/* Headline */
.fg-head { position: absolute; z-index: 2; left: 40px; right: 40px; top: 13.5%; }
.fg-title {
  margin: 0; font-weight: 760; font-variation-settings: "wdth" 116;
  font-size: clamp(50px, 7.3cqi, 128px); line-height: .9; letter-spacing: -.05em;
}
.fg-title span { display: block; animation: fg-rise 1s cubic-bezier(.2,.8,.2,1) both; }
.fg-title span + span { padding-left: 9cqi; animation-delay: .1s; }
@keyframes fg-rise { from { opacity: 0; transform: translateY(24px); } }

.fg-side { display: flex; align-items: flex-end; gap: 28px; margin: 30px 0 0 9cqi; animation: fg-rise 1s .25s cubic-bezier(.2,.8,.2,1) both; }
.fg-sub { margin: 0; max-width: 430px; font-size: 16px; line-height: 1.45; color: #3c3f45; font-weight: 450; }
.fg-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 12px 16px; }
.fg-btn {
  display: inline-flex; align-items: center; gap: 10px; height: 46px; padding: 0 20px;
  border: 0; border-radius: 12px; cursor: pointer; font: inherit; font-size: 15px; font-weight: 600;
  color: #fff; background: var(--ink);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.14), 0 10px 24px -12px rgba(13,14,16,.6);
  transition: transform .25s cubic-bezier(.3,1.5,.5,1), background .2s;
}
.fg-btn:hover { background: #24262b; }
.fg-btn:active { transform: scale(.96); }
.fg-btn:focus-visible, .fg-tasks button:focus-visible { outline: 2px solid #ff6a1a; outline-offset: 3px; }
.fg-btn svg { width: 16px; height: 16px; transition: transform .25s; }
.fg-btn:hover svg { transform: translateX(3px); }
.fg-note { font-size: 13px; color: var(--mute); }

/* The run console, floating over the floor. */
.fg-run {
  position: absolute; z-index: 2; right: 40px; bottom: 40px; width: 330px; padding: 16px 16px 14px;
  border-radius: 16px; color: #e9eaec; background: rgba(14,15,17,.95);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.08), 0 1px 2px rgba(0,0,0,.2), 0 30px 60px -24px rgba(13,14,16,.5);
  font-family: "Geist Mono", ui-monospace, monospace; font-size: 12.5px;
  animation: fg-rise 1s .45s cubic-bezier(.2,.8,.2,1) both;
}
.fg-run-top { display: flex; align-items: center; gap: 8px; color: #8b8f97; font-size: 12px; }
.fg-run-time { margin-left: auto; font-variant-numeric: tabular-nums; }
.fg-dot { width: 7px; height: 7px; border-radius: 50%; background: #ff6a1a; animation: fg-blink 1.2s ease-in-out infinite; }
.fg-dot.is-done { background: #34d27a; animation: none; }
@keyframes fg-blink { 50% { opacity: .35; } }
.fg-task { margin: 10px 0 12px; font-family: "Mona Sans", sans-serif; font-size: 16px; font-weight: 640; letter-spacing: -.01em; color: #fff; }
.fg-steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 7px; }
.fg-steps li { display: flex; align-items: center; gap: 10px; color: #6a6e76; transition: color .4s; }
.fg-steps li[data-s="done"] { color: #c9ccd1; }
.fg-steps li[data-s="now"] { color: #fff; }
.fg-mark { width: 12px; height: 12px; border-radius: 50%; box-shadow: inset 0 0 0 1.5px #3b3e44; flex: none; position: relative; }
.fg-steps li[data-s="done"] .fg-mark { background: #2a2c31; box-shadow: none; }
.fg-steps li[data-s="done"] .fg-mark::after { content: ""; position: absolute; left: 4px; top: 2.5px; width: 3px; height: 5px; border: solid #d6d8dc; border-width: 0 1.5px 1.5px 0; transform: rotate(40deg); }
.fg-steps li[data-s="now"] .fg-mark { box-shadow: inset 0 0 0 1.5px #ff6a1a; }
.fg-steps li[data-s="now"] .fg-mark::after { content: ""; position: absolute; inset: 3px; border-radius: 50%; background: #ff6a1a; animation: fg-blink 1s ease-in-out infinite; }
.fg-result { margin: 12px 0 0; padding-top: 11px; border-top: 1px solid rgba(255,255,255,.08); color: #858991; font-size: 12.5px; transition: color .3s; }
.fg-result[data-on] { color: #34d27a; }
.fg-tasks { display: flex; gap: 6px; margin-top: 12px; }
.fg-tasks button {
  flex: 1; height: 30px; border: 0; border-radius: 8px; cursor: pointer;
  font: inherit; font-size: 12px; color: #a3a7ae; background: rgba(255,255,255,.06);
  transition: background .2s, color .2s, transform .2s cubic-bezier(.3,1.5,.5,1);
}
.fg-tasks button:hover { background: rgba(255,255,255,.11); color: #fff; }
.fg-tasks button:active { transform: scale(.95); }
.fg-tasks button[aria-pressed="true"] { background: rgba(255,106,26,.18); color: #ffb98a; }

@container (max-width: 1100px) {
  .fg-links { display: none; }
  .fg-title { font-size: 9cqi; }
  .fg-title span + span, .fg-side { padding-left: 0; margin-left: 0; }
  .fg-side { flex-direction: column; align-items: flex-start; gap: 18px; margin-top: 24px; }
}
@container (max-width: 640px) {
  .fg-nav { inset: 18px 20px auto; }
  .fg-head { left: 20px; right: 20px; top: 86px; }
  .fg-title { font-size: 9.8cqi; line-height: .96; font-variation-settings: "wdth" 100; letter-spacing: -.045em; }
  .fg-side { margin-top: 18px; gap: 16px; }
  .fg-sub { font-size: 15px; }
  .fg-note { display: none; }
  .fg-stage { inset: 34% 0 0 0; perspective: 520px; }
  .fg-floor { width: 330cqi; margin-left: -165cqi; }
  .fg-list { font-size: 4.2cqi; bottom: -8cqi; }
  .fg-row { height: 8cqi; }
  .fg-pane { padding-left: 5cqi; }
  .fg-pool { width: 160cqi; height: 50cqi; margin-left: -80cqi; }
  .fg-haze { background: linear-gradient(180deg, #fff 0%, #fff 44%, rgba(255,255,255,.86) 50%, rgba(255,255,255,0) 64%); }
  .fg-run { left: 20px; right: 20px; bottom: 20px; width: auto; padding: 14px; }
  .fg-steps { gap: 5px; }
  .fg-steps li[data-s="next"], .fg-steps li[data-s="done"] { display: none; }
  .fg-task { margin: 8px 0 8px; font-size: 15px; }
  .fg-result { margin-top: 10px; padding-top: 9px; }
}
@media (prefers-reduced-motion: reduce) {
  .fg-title span, .fg-side, .fg-run, .fg-pool { animation: none; }
  .fg-sparks { display: none; }
  .fg-pool { opacity: 0; }
  .fg-row[data-k="hot"] .fg-code { animation: none; background: #ff8a1f; color: #fff; box-shadow: 0 0 20px 3px rgba(255,110,20,.5); }
  .fg-dot, .fg-steps li[data-s="now"] .fg-mark::after { animation: none; }
}
`;

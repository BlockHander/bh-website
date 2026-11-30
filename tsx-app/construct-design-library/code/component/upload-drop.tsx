"use client";
// Construct Design · upload-drop. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=upload-drop

/**
 * UPLOAD DROP
 *
 * An upload with no list and no progress bar: the file is the progress.
 * A small stack of papers waits beside a dashed ring. Pick the top one up
 * and it tilts with your hand; as it nears the ring the dashes march
 * faster, the ring leans out to meet it and, close enough, pulls it in.
 * Let go and the paper drops into the middle, fills from the bottom at an
 * uneven, real-feeling speed while the ring closes round it, then folds
 * away into a check. The next paper steps up. Real files work too: drop
 * them anywhere on it, or press the ring to browse. Left alone, it feeds
 * itself.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <UploadDrop onUpload={(file) => send(file)} />
 *
 * Props
 *   accent    the ring, the fill and the check           "#16181d"
 *   network   how long a file takes: "fast" | "slow"      "fast"
 *   reach     how far out the ring feels a file (px)      110
 *   files     the papers in the demo stack                three files
 *   autoplay  feed itself while nobody touches it         true
 *   sound     a tick when it catches, a note when done    true
 *   onUpload  called with each real File dropped or chosen
 *
 * Keyboard: the top paper is a button (Enter or Space sends it in); the
 * ring is a button that opens the file picker. Reduced motion: papers go
 * straight in without flying and nothing plays on its own.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type DragEvent as ReactDragEvent, type PointerEvent as ReactPointerEvent } from "react";

type Paper = { name: string; size: string; kind: string; hue: string };
type Props = {
  accent?: string;
  network?: "fast" | "slow";
  reach?: number;
  files?: Paper[];
  autoplay?: boolean;
  sound?: boolean;
  onUpload?: (file: File) => void;
};

const PAPERS: Paper[] = [
  { name: "brand-guide.pdf", size: "3.2 MB", kind: "PDF", hue: "#e5484d" },
  { name: "hero@2x.png", size: "1.8 MB", kind: "PNG", hue: "#12a150" },
  { name: "launch-cut.mov", size: "48 MB", kind: "MOV", hue: "#2f6bff" },
];
const HUES: Record<string, string> = { PDF: "#e5484d", PNG: "#12a150", JPG: "#12a150", MOV: "#2f6bff", MP4: "#2f6bff", ZIP: "#8a8987" };

/* ── Sound ─────────────────────────────────────────────────────────────
   A tiny synthesized voice, no files. Silent until someone has interacted
   with the page, and while <html data-cd-mute="1"> is set. */
type Voice = { f: number; to?: number; ms?: number; gain?: number; wave?: OscillatorType; at?: number };
let audio: AudioContext | null = null;
function voice(v: Voice) {
  if (typeof window === "undefined" || document.documentElement.dataset.cdMute === "1") return;
  const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
  if (ua && !ua.hasBeenActive) return;
  try {
    if (!audio) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      audio = new AC();
    }
    const ac = audio;
    if (ac.state === "suspended") void ac.resume();
    const t = ac.currentTime + 0.004 + (v.at ?? 0) / 1000;
    const d = Math.min(60, v.ms ?? 30) / 1000;
    const env = ac.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(Math.min(0.06, v.gain ?? 0.03), t + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, t + d);
    env.connect(ac.destination);
    const o = ac.createOscillator();
    o.type = v.wave ?? "sine";
    o.frequency.setValueAtTime(v.f, t);
    if (v.to) o.frequency.exponentialRampToValueAtTime(v.to, t + d);
    o.connect(env);
    o.start(t);
    o.stop(t + d + 0.02);
  } catch {
    /* sound is a nicety; never let it break the control */
  }
}

/* the stage: everything is placed in these coordinates (px from the top left) */
const SLOT = { x: 76, y: 112 };
const RING = { x: 268, y: 106, r: 72 };
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

type Phase = "rest" | "drag" | "fly" | "upload" | "done" | "empty";

function bytes(n: number) {
  if (n < 1024 * 1024) return `${Math.max(1, Math.round(n / 1024))} KB`;
  return `${(n / 1024 / 1024).toFixed(n < 10 * 1024 * 1024 ? 1 : 0)} MB`;
}

export default function UploadDrop({ accent = "#16181d", network = "fast", reach = 110, files = PAPERS, autoplay = true, sound = true, onUpload }: Props) {
  const n = files.length;
  const [top, setTop] = useState(0); // which paper is on top of the stack
  const [phase, setPhase] = useState<Phase>("rest");
  const [labels, setLabels] = useState<Record<number, Paper>>({}); // real files take over a paper
  const inputId = useId();

  const root = useRef<HTMLDivElement>(null);
  const ringEl = useRef<HTMLButtonElement>(null);
  const bed = useRef<SVGCircleElement>(null);
  const hot = useRef<SVGCircleElement>(null);
  const arc = useRef<SVGCircleElement>(null);
  const pct = useRef<HTMLSpanElement>(null);
  const papers = useRef<(HTMLButtonElement | null)[]>([]);
  const fileInput = useRef<HTMLInputElement>(null);
  const quiet = useRef(false);
  const queue = useRef<File[]>([]);
  const timers = useRef<number[]>([]);
  const S = useRef({
    phase: "rest" as Phase, top: 0,
    x: SLOT.x, y: SLOT.y, vx: 0, vy: 0, rot: -5, vrot: 0, sc: 1, vsc: 0,
    px: SLOT.x, py: SLOT.y, gx: 0, gy: 0, // pointer and where on the paper it was grabbed
    p: 0, prog: 0, ants: 0, t: 0, over: false, raf: 0, last: 0,
  });
  const live = useRef({ n, network, reach, sound });
  live.current = { n, network, reach, sound };

  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timers.current.push(id);
    return id;
  };
  const phaseTo = (p: Phase) => {
    S.current.phase = p;
    setPhase(p);
  };

  /* ── the loop: one spring for the paper, one number (p) for how near it is ── */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const s = S.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = true;
    const frame = (now: number) => {
      s.raf = seen ? requestAnimationFrame(frame) : 0;
      const dt = Math.min(0.032, s.last ? (now - s.last) / 1000 : 0.016);
      s.last = now;
      s.t += dt;
      const L = live.current;

      /* where the paper wants to be */
      let tx = SLOT.x, ty = SLOT.y, tsc = 1, trot = -5, k = 230, c = 19;
      let p = 0;
      if (s.phase === "drag") {
        const hx = s.px - s.gx, hy = s.py - s.gy;
        const d = Math.max(0, Math.hypot(hx - RING.x, hy - RING.y) - RING.r * 0.5);
        p = clamp(1 - d / L.reach, 0, 1);
        p = p * p * (3 - 2 * p);
        const pull = p * p * 0.45; // the ring's own pull
        tx = hx + (RING.x - hx) * pull;
        ty = hy + (RING.y - hy) * pull;
        tsc = 1.06 - p * 0.2;
        trot = clamp(s.vx * 0.03, -24, 24);
        k = 640; c = 42;
      } else if (s.phase === "fly" || s.phase === "upload") {
        tx = RING.x; ty = RING.y; tsc = 0.66; trot = 0; k = 300; c = 21;
        p = 1;
      } else if (s.phase === "done") {
        tx = RING.x; ty = RING.y; tsc = 0; trot = 0; k = 420; c = 34;
      } else if (s.over) {
        const d = Math.max(0, Math.hypot(s.px - RING.x, s.py - RING.y) - RING.r * 0.5);
        p = clamp(1 - d / L.reach, 0, 1);
      }
      if (still) { s.x = tx; s.y = ty; s.sc = tsc; s.rot = trot; s.vx = s.vy = s.vsc = s.vrot = 0; }
      else {
        s.vx += (-k * (s.x - tx) - c * s.vx) * dt; s.x += s.vx * dt;
        s.vy += (-k * (s.y - ty) - c * s.vy) * dt; s.y += s.vy * dt;
        s.vsc += (-320 * (s.sc - tsc) - 22 * s.vsc) * dt; s.sc += s.vsc * dt;
        s.vrot += (-180 * (s.rot - trot) - 16 * s.vrot) * dt; s.rot += s.vrot * dt;
      }
      s.p += (p - s.p) * Math.min(1, dt * 14);

      /* the upload itself: quick, then a stall, then quick again */
      if (s.phase === "upload") {
        const dur = L.network === "slow" ? 4.6 : 1.7;
        const pace = 0.25 + 1.5 * Math.abs(Math.sin(s.t * 2.3) * 0.7 + Math.sin(s.t * 6.1) * 0.3);
        s.prog = Math.min(1, s.prog + (dt / dur) * pace);
        if (pct.current) pct.current.textContent = `${Math.round(s.prog * 100)}%`;
        if (s.prog >= 1) finish();
      }

      const paper = papers.current[s.top];
      if (paper) {
        paper.style.transform = `translate(${(s.x - 31).toFixed(2)}px, ${(s.y - 39).toFixed(2)}px) rotate(${s.rot.toFixed(2)}deg) scale(${Math.max(0, s.sc).toFixed(3)})`;
        paper.style.setProperty("--upd-prog", s.prog.toFixed(3));
      }
      const ring = ringEl.current;
      if (ring) {
        const lean = s.phase === "drag" ? s.p * 0.07 : 0;
        ring.style.transform = `translate(${((s.x - RING.x) * lean).toFixed(2)}px, ${((s.y - RING.y) * lean).toFixed(2)}px) scale(${(1 + s.p * 0.045 - (s.phase === "done" ? s.sc * 0.08 : 0)).toFixed(3)})`;
        ring.style.setProperty("--upd-p", s.p.toFixed(3));
      }
      s.ants -= dt * (10 + s.p * 110);
      if (bed.current) bed.current.style.strokeDashoffset = s.ants.toFixed(2);
      if (hot.current) hot.current.style.strokeDashoffset = s.ants.toFixed(2);
      if (arc.current) arc.current.style.strokeDashoffset = (1 - s.prog).toFixed(4);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen && !s.raf) { s.last = 0; s.raf = requestAnimationFrame(frame); }
    });
    io.observe(el);
    s.raf = requestAnimationFrame(frame);
    const pending = timers.current;
    return () => {
      io.disconnect();
      cancelAnimationFrame(s.raf);
      s.raf = 0;
      pending.forEach((id) => window.clearTimeout(id));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* a paper has landed in the ring */
  const begin = () => {
    const s = S.current;
    if (s.phase !== "fly") return;
    s.prog = 0;
    phaseTo("upload");
  };
  const send = () => {
    const s = S.current;
    phaseTo("fly");
    if (live.current.sound && !quiet.current) voice({ f: 240, to: 150, ms: 46, gain: 0.045 });
    later(begin, 340);
  };
  const finish = () => {
    const s = S.current;
    phaseTo("done");
    s.vsc += 1.6; // a small swell before it folds away
    if (live.current.sound && !quiet.current) {
      voice({ f: 660, ms: 46, gain: 0.04 });
      voice({ f: 990, ms: 58, gain: 0.04, at: 84 });
    }
    /* demo: the next paper steps up, and when the stack is empty it comes back. */
    later(() => {
      const next = s.top + 1;
      s.prog = 0;
      if (next >= live.current.n) {
        s.top = next;
        setTop(next);
        phaseTo("empty");
        later(refill, queue.current.length ? 250 : 1300);
        return;
      }
      step(next);
    }, 1050);
  };
  const step = (i: number) => {
    const s = S.current;
    s.top = i;
    s.x = SLOT.x + 11; s.y = SLOT.y - 5; s.rot = 6; s.sc = 0.96; s.vx = s.vy = s.vrot = s.vsc = 0;
    setTop(i);
    phaseTo("rest");
    feed();
  };
  const refill = () => {
    const s = S.current;
    if (!queue.current.length) setLabels({});
    papers.current.forEach((el) => {
      if (!el) return;
      el.style.transform = ""; // back under the stylesheet's stack positions
      el.style.setProperty("--upd-prog", "0");
    });
    s.top = 0;
    s.x = SLOT.x; s.y = SLOT.y; s.rot = -5; s.sc = 0; s.vsc = 0;
    setTop(0);
    phaseTo("rest");
    feed();
  };
  /* real files wait their turn: each one takes the next paper */
  const feed = () => {
    const s = S.current;
    const f = queue.current[0];
    if (!f || s.phase !== "rest") return;
    queue.current.shift();
    const kind = (f.name.split(".").pop() ?? "file").slice(0, 4).toUpperCase();
    setLabels((m) => ({ ...m, [s.top]: { name: f.name, size: bytes(f.size), kind, hue: HUES[kind] ?? "#17181a" } }));
    onUpload?.(f);
    s.x = clamp(s.px, 20, 360); s.y = clamp(s.py, 20, 220); s.sc = 0.7;
    send();
  };
  const take = (list: FileList | null) => {
    if (!list || !list.length) return;
    quiet.current = false;
    queue.current.push(...Array.from(list));
    if (S.current.phase === "empty") return; // refill is on its way
    feed();
  };

  /* ── dragging the top paper ── */
  const local = (e: { clientX: number; clientY: number }) => {
    const r = root.current?.getBoundingClientRect();
    return r ? { x: e.clientX - r.left, y: e.clientY - r.top } : { x: 0, y: 0 };
  };
  const onDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const s = S.current;
    if (s.phase !== "rest" || (e.pointerType === "mouse" && e.button !== 0)) return;
    const at = local(e);
    s.px = at.x; s.py = at.y; s.gx = at.x - s.x; s.gy = at.y - s.y;
    e.currentTarget.setPointerCapture(e.pointerId);
    phaseTo("drag");
    if (sound) voice({ f: 520, to: 640, ms: 22, gain: 0.025, wave: "triangle" });
  };
  const onMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const s = S.current;
    if (s.phase !== "drag" || quiet.current) return;
    const at = local(e);
    s.px = at.x; s.py = at.y;
  };
  const onUp = () => {
    const s = S.current;
    if (s.phase !== "drag") return;
    if (s.p > 0.5) send();
    else phaseTo("rest");
  };

  /* ── real files dragged in from the desktop ── */
  const onDragOver = (e: ReactDragEvent<HTMLDivElement>) => {
    if (!Array.from(e.dataTransfer.types).includes("Files")) return;
    e.preventDefault();
    const s = S.current;
    const at = local(e);
    s.px = at.x; s.py = at.y; s.over = true;
  };
  const onDrop = (e: ReactDragEvent<HTMLDivElement>) => {
    if (!e.dataTransfer.files.length) return;
    e.preventDefault();
    const s = S.current;
    const at = local(e);
    s.px = at.x; s.py = at.y; s.over = false;
    take(e.dataTransfer.files);
  };

  /* ── Self-play ───────────────────────────────────────────────────────
     While nobody touches it, an unseen hand carries the top paper over in
     an arc and lets go. It stops the moment a pointer or focus arrives.
     Demo behaviour: set autoplay={false} to drop it. */
  useEffect(() => {
    const el = root.current;
    if (!el || !autoplay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const s = S.current;
    let run = 0, timer = 0, hands = false, seen = false;
    const wait = (ms: number) => new Promise<void>((res) => window.setTimeout(res, ms));
    const start = () => {
      window.clearTimeout(timer);
      if (hands || !seen) return;
      const me = ++run;
      const ok = () => me === run;
      void (async () => {
        await wait(900);
        while (ok()) {
          if (s.phase === "rest" && s.sc > 0.9) {
            quiet.current = true;
            s.px = s.x; s.py = s.y; s.gx = 0; s.gy = 0;
            phaseTo("drag");
            const t0 = performance.now();
            const from = { x: s.x, y: s.y };
            while (ok()) {
              const u = Math.min(1, (performance.now() - t0) / 1050);
              const e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
              s.px = from.x + (RING.x - 26 - from.x) * e;
              s.py = from.y + (RING.y - from.y) * e - Math.sin(u * Math.PI) * 44;
              if (u >= 1) break;
              await new Promise<void>((res) => requestAnimationFrame(() => res()));
            }
            if (!ok()) return;
            await wait(120);
            if (!ok()) return;
            send();
          }
          await wait(500);
        }
      })();
    };
    const stop = () => {
      run++;
      window.clearTimeout(timer);
      if (quiet.current && s.phase === "drag") phaseTo("rest");
      quiet.current = false;
    };
    const enter = () => { hands = true; stop(); };
    const leave = () => {
      if (el.matches(":hover") || el.querySelector(":focus-visible")) return; // still here
      hands = false;
      window.clearTimeout(timer);
      timer = window.setTimeout(start, 2600);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) timer = window.setTimeout(start, 400);
      else stop();
    }, { threshold: 0.4 });
    io.observe(el);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerdown", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", enter);
    el.addEventListener("focusout", leave);
    el.addEventListener("dragenter", enter);
    return () => {
      run++;
      window.clearTimeout(timer);
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", enter);
      el.removeEventListener("focusout", leave);
      el.removeEventListener("dragenter", enter);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay]);

  const at = (i: number): Paper => labels[i] ?? files[i];
  const current = top < n ? at(top) : null;
  const busy = phase === "fly" || phase === "upload";
  const status = phase === "done" ? "Uploaded" : busy && current ? current.name : phase === "drag" ? "Let go to upload" : "Drop a file here";
  const left = Math.max(0, n - top - (busy || phase === "done" ? 1 : 0));

  return (
    <div
      ref={root}
      className="upd"
      data-phase={phase}
      style={{ "--upd-accent": accent } as CSSProperties}
      onDragOver={onDragOver}
      onDragLeave={() => { S.current.over = false; }}
      onDrop={onDrop}
    >
      <style>{css}</style>

      <button ref={ringEl} type="button" className="upd-ring" aria-label="Choose files to upload" onClick={() => fileInput.current?.click()}>
        <svg viewBox="0 0 164 164" aria-hidden="true">
          <circle className="upd-well" cx="82" cy="82" r="66" />
          <circle ref={bed} className="upd-bed" cx="82" cy="82" r="72" />
          <circle ref={hot} className="upd-hot" cx="82" cy="82" r="72" />
          <circle className="upd-track" cx="82" cy="82" r="72" />
          <circle ref={arc} className="upd-arc" cx="82" cy="82" r="72" pathLength={1} />
        </svg>
        <svg className="upd-up" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 16V5M7 9.5L12 4.5l5 5M5 19.5h14" />
        </svg>
        <svg className="upd-check" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12.6l4.6 4.6L19 7" pathLength={1} />
        </svg>
      </button>
      <input ref={fileInput} id={inputId} className="upd-file" type="file" multiple tabIndex={-1} aria-hidden="true" onChange={(e) => { take(e.target.files); e.target.value = ""; }} />

      <div className="upd-status" aria-live="polite">
        <span className="upd-line">{status}</span>
        <span className="upd-sub">
          {phase === "upload" && current ? (
            <>
              {current.size} · <span ref={pct} className="upd-pct">0%</span>
            </>
          ) : phase === "done" && current ? current.name : busy || phase === "drag" ? " " : "or press the ring to browse"}
        </span>
      </div>

      <div className="upd-stack" aria-hidden={top >= n || undefined}>
        {files.map((_, i) => {
          const f = at(i);
          const k = i - top;
          return (
            <button
              key={i}
              ref={(el) => { papers.current[i] = el; }}
              type="button"
              className="upd-paper"
              data-at={k < 0 ? "gone" : k === 0 ? "top" : "under"}
              style={{ "--upd-k": Math.max(0, k), "--upd-hue": f.hue, zIndex: 10 - Math.max(0, k) } as CSSProperties}
              tabIndex={k === 0 && phase === "rest" ? 0 : -1}
              aria-label={`Upload ${f.name}, ${f.size}`}
              onPointerDown={k === 0 ? onDown : undefined}
              onPointerMove={k === 0 ? onMove : undefined}
              onPointerUp={k === 0 ? onUp : undefined}
              onPointerCancel={k === 0 ? onUp : undefined}
              onClick={(e) => { if (k === 0 && e.detail === 0 && S.current.phase === "rest") send(); }}
            >
              <span className="upd-sheet">
                <span className="upd-level" />
                <span className="upd-rule" />
                <span className="upd-rule" />
                <span className="upd-rule" />
                <span className="upd-fold" />
                <span className="upd-kind">{f.kind}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="upd-caption">
        {current && !busy && phase !== "done" ? (
          <>
            <span className="upd-name">{current.name}</span>
            <span className="upd-left">{left === 1 ? "last one" : `${left} files`}</span>
          </>
        ) : (
          <span className="upd-left">{left ? `${left} to go` : "all sent"}</span>
        )}
      </div>
    </div>
  );
}

const css = `
.upd { --upd-accent: #16181d; --upd-ink: #17181a; --upd-dim: #8a8987;
  position: relative; width: 364px; max-width: 100%; height: 252px; font-family: inherit; color: var(--upd-ink); -webkit-font-smoothing: antialiased;
  user-select: none; -webkit-user-select: none; }
.upd *, .upd *::before, .upd *::after { box-sizing: border-box; }
.upd-file { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; }

.upd-ring { --upd-p: 0; position: absolute; left: 186px; top: 24px; width: 164px; height: 164px; padding: 0; border: 0; border-radius: 50%; background: none; color: var(--upd-ink); cursor: pointer;
  display: grid; place-items: center; will-change: transform; -webkit-tap-highlight-color: transparent; }
.upd-ring:focus-visible, .upd-paper:focus-visible { outline: 2px solid var(--upd-accent); outline-offset: 4px; }
.upd-ring > svg:first-of-type { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.upd-ring circle { fill: none; }
.upd-well { fill: #fff !important; opacity: calc(.55 + var(--upd-p) * .45); transform-origin: 82px 82px; transform: scale(calc(.94 + var(--upd-p) * .06)); }
.upd-bed { stroke: rgba(0,0,0,.26); stroke-width: 1.6; stroke-dasharray: 5 7.57; stroke-linecap: round; transition: opacity 260ms; }
.upd-hot { stroke: var(--upd-accent); stroke-width: 2; stroke-dasharray: 5 7.57; stroke-linecap: round; opacity: var(--upd-p); transition: opacity 120ms; }
.upd-track { stroke: rgba(0,0,0,.08); stroke-width: 4; opacity: 0; transition: opacity 260ms; }
.upd-arc { stroke: var(--upd-accent); stroke-width: 4; stroke-linecap: round; stroke-dasharray: 1 1; stroke-dashoffset: 1; transform-origin: 82px 82px; transform: rotate(-90deg); opacity: 0; transition: opacity 200ms; }
.upd[data-phase="upload"] .upd-bed, .upd[data-phase="done"] .upd-bed, .upd[data-phase="upload"] .upd-hot, .upd[data-phase="done"] .upd-hot { opacity: 0; }
.upd[data-phase="upload"] .upd-track, .upd[data-phase="done"] .upd-track, .upd[data-phase="upload"] .upd-arc { opacity: 1; }
.upd[data-phase="done"] .upd-arc { opacity: 1; stroke-dashoffset: 0 !important; }

.upd-up, .upd-check { grid-area: 1 / 1; position: relative; width: 30px; height: 30px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.upd-up { opacity: calc(.42 - var(--upd-p) * .42); transform: translateY(calc(var(--upd-p) * -8px)); transition: opacity 200ms, transform 420ms cubic-bezier(.3,1.5,.5,1); }
.upd-ring:hover .upd-up { transform: translateY(-3px); opacity: .8; }
.upd:not([data-phase="rest"]):not([data-phase="empty"]) .upd-up { opacity: 0; }
.upd-check { width: 40px; height: 40px; stroke: var(--upd-accent); stroke-width: 2; }
.upd-check path { stroke-dasharray: 1 1; stroke-dashoffset: 1; transition: stroke-dashoffset 140ms; }
.upd[data-phase="done"] .upd-check path { stroke-dashoffset: 0; transition: stroke-dashoffset 420ms cubic-bezier(.3,1.2,.5,1) 200ms; }

.upd-status { position: absolute; left: 168px; width: 200px; top: 202px; text-align: center; display: grid; gap: 3px; pointer-events: none; }
.upd-line { font-size: 14.5px; font-weight: 500; letter-spacing: -0.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.upd-sub { font-size: 12.5px; color: var(--upd-dim); font-variant-numeric: tabular-nums; white-space: pre; min-height: 16px; }
.upd-pct { color: var(--upd-ink); font-weight: 500; }

.upd-stack { position: absolute; inset: 0; pointer-events: none; }
.upd-paper { position: absolute; left: 0; top: 0; width: 62px; height: 78px; padding: 0; border: 0; border-radius: 7px; background: none; pointer-events: auto;
  --upd-k: 0; --upd-prog: 0; transform-origin: 50% 50%; will-change: transform;
  filter: drop-shadow(0 1px 1px rgba(0,0,0,.09)) drop-shadow(0 7px 10px rgba(0,0,0,.10)); -webkit-tap-highlight-color: transparent; }
.upd-paper[data-at="top"] { cursor: grab; touch-action: none; transform: translate(45px, 73px) rotate(-5deg); }
.upd[data-phase="drag"] .upd-paper[data-at="top"] { cursor: grabbing; }
.upd-paper[data-at="under"] { pointer-events: none;
  transform: translate(calc(45px + var(--upd-k) * 11px), calc(73px - var(--upd-k) * 5px)) rotate(calc(-5deg + var(--upd-k) * 11deg)) scale(calc(1 - var(--upd-k) * .04));
  transition: transform 520ms cubic-bezier(.3,1.45,.5,1); }
.upd-paper[data-at="gone"] { visibility: hidden; pointer-events: none; }
.upd-sheet { position: absolute; inset: 0; border-radius: 7px; background: #fff; overflow: hidden; clip-path: polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%);
  display: flex; flex-direction: column; gap: 5px; padding: 30px 10px 0; }
.upd-fold { position: absolute; right: 0; top: 0; width: 18px; height: 18px; border-bottom-left-radius: 5px; background: linear-gradient(225deg, transparent 50%, #e2e2e2 50%); }
.upd-rule { position: relative; height: 4px; border-radius: 2px; background: #ececec; width: 100%; }
.upd-rule:nth-of-type(3) { width: 82%; }
.upd-rule:nth-of-type(4) { width: 56%; }
.upd-level { position: absolute; left: 0; right: 0; bottom: 0; height: calc(var(--upd-prog) * 100%); background: var(--upd-accent); opacity: .16; }
.upd-kind { position: absolute; left: 8px; bottom: 8px; height: 16px; padding: 0 5px; border-radius: 4px; background: var(--upd-hue); color: #fff; font-size: 9px; font-weight: 600; letter-spacing: .05em; line-height: 16px; }

.upd-caption { position: absolute; left: 0; width: 168px; top: 202px; text-align: center; display: grid; gap: 3px; pointer-events: none; }
.upd-name { font-size: 14.5px; font-weight: 500; letter-spacing: -0.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding: 0 8px; }
.upd-left { font-size: 12.5px; color: var(--upd-dim); font-variant-numeric: tabular-nums; }

@media (prefers-reduced-motion: reduce) {
  .upd-paper, .upd-up, .upd-check path, .upd-bed, .upd-arc { transition: none !important; }
}
`;

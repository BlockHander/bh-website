"use client";
// Construct Design · script-over. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=script-over

/**
 * SCRIPT OVER
 *
 * A wordmark lockup from a fashion store's front page: a heavy condensed word
 * in one flat colour, and a white handwritten word lying across it at an
 * angle. The handwriting writes itself, left to right like a pen, the tails
 * under the line following a beat behind. Press it and the hand writes the
 * next word. Left alone, it rewrites itself every few seconds, silently, and
 * the big word breathes very slightly.
 *
 * The pen is an SVG mask: a thick zigzag stroke (up, down, up, moving right)
 * drawn with stroke-dashoffset, so the reveal has a slanted, wobbly front
 * like real writing, plus one straight stroke along the descenders that
 * starts 200 ms late. Any word, any script font.
 *
 * One file, React only. It loads its two faces from Google Fonts (Anton and
 * Hurricane) and falls back to Impact and a system script if they fail.
 *
 *   <ScriptOver word="OSTRA" scripts={["Archive", "Unworn"]} tone="#e0392b" />
 *
 * Props
 *   word      the heavy word (short, capitals)                "MAISON"
 *   scripts   what the hand writes, in turn                    ["Archive", "Unworn", "Signed"]
 *   tone      the colour of the heavy word                     "#e0392b"
 *   ink       the colour of the hand                           "#ffffff"
 *   angle     slant of the handwriting, degrees                -11
 *   speed     how long one word takes to write, ms             1400
 *   sound     a faint pen scratch as it writes                 true
 *   autoplay  rewrites by itself while nobody is on it         true
 *
 * Keyboard: Tab to it, Enter or Space writes the next word.
 * Reduced motion: the word is simply there; a press swaps it without the pen.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";

type Props = {
  word?: string;
  scripts?: string[];
  tone?: string;
  ink?: string;
  angle?: number;
  speed?: number;
  sound?: boolean;
  autoplay?: boolean;
};

const VB_W = 1000, VB_H = 380, FS = 250, BASE = 250, FADE = 380, LAG = 200;
const r2 = (n: number) => Math.round(n * 100) / 100;

/* ------------------------------------------------------------------ sound
   A faint pen scratch, made in the browser: filtered noise, 70 ms, quiet.
   Silent when `sound` is false, under <html data-cd-mute="1">, and until the
   visitor has touched the page. The AudioContext is created on first use. */
function useScratch(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(() => {
    if (!on || typeof window === "undefined") return;
    if (document.documentElement.dataset.cdMute === "1") return;
    const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
    if (ua && !ua.hasBeenActive) return;
    try {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const a = (ctx.current ??= new AC());
      if (a.state === "suspended") void a.resume();
      const t = a.currentTime, len = Math.floor(a.sampleRate * 0.07);
      const buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
      let s = 9;
      for (let i = 0; i < len; i++) { s = (s * 16807) % 2147483647; d[i] = (s / 2147483647) * 2 - 1; }
      const src = a.createBufferSource(); src.buffer = buf;
      const bp = a.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.setValueAtTime(3800, t); bp.frequency.exponentialRampToValueAtTime(1600, t + 0.07); bp.Q.value = 1.4;
      const g = a.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
      src.connect(bp); bp.connect(g); g.connect(a.destination); src.start(t); src.stop(t + 0.08);
    } catch {
      /* sound is a nicety */
    }
  }, [on]);
}

export default function ScriptOver({
  word = "MAISON",
  scripts = ["Archive", "Unworn", "Signed"],
  tone = "#e0392b",
  ink = "#ffffff",
  angle = -11,
  speed = 1400,
  sound = true,
  autoplay = true,
}: Props) {
  const uid = useId().replace(/:/g, "");
  const root = useRef<HTMLButtonElement>(null);
  const letters = useRef<HTMLSpanElement>(null);
  const txt = useRef<SVGTextElement>(null);
  const penA = useRef<SVGPathElement>(null);
  const penB = useRef<SVGPathElement>(null);
  const full = useRef<SVGRectElement>(null);
  const [fit, setFit] = useState(0.4);
  const [said, setSaid] = useState(scripts[0] ?? "Archive");
  const scratch = useScratch(sound);
  const api = useRef({ next: (_user: boolean) => {} });
  const live = useRef({ scripts, speed, autoplay });
  live.current = { scripts, speed, autoplay };

  /* the word fills the width: measured once its font is in */
  useEffect(() => {
    const el = root.current, l = letters.current;
    if (!el || !l) return;
    let dead = false;
    const measure = () => {
      if (dead) return;
      const w = el.clientWidth, lw = l.offsetWidth;
      if (w && lw) setFit((f) => Math.round(((f * w * 0.96) / lw) * 1000) / 1000);
    };
    measure();
    document.fonts?.ready.then(() => { measure(); requestAnimationFrame(measure); });
    document.fonts?.addEventListener?.("loadingdone", measure);
    return () => { dead = true; document.fonts?.removeEventListener?.("loadingdone", measure); };
  }, [word]);

  useEffect(() => {
    const el = root.current, t = txt.current, a = penA.current, b = penB.current, f = full.current;
    if (!el || !t || !a || !b || !f) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0, prev = 0, seen = true, phase: "idle" | "fade" | "write" = "idle", pt = 0, la = 1, lb = 1, wi = 0, idleFor = 0, lastTouch = -1e9;

    const build = (w: string) => {
      t.textContent = w;
      t.style.opacity = "1";
      t.style.transform = "";
      let bx = 260, bw = 480, by = 60, bh = 270;
      try { const bb = t.getBBox(); if (bb.width > 0) { bx = bb.x; bw = bb.width; by = bb.y; bh = bb.height; } } catch { /* not laid out yet */ }
      const sw = FS * 0.21, step = FS * 0.125, top = by + sw * 0.32, bot = BASE + FS * 0.06;
      let d = `M${r2(bx - sw * 0.6)} ${r2(bot)}`, x = bx - sw * 0.6, up = true;
      while (x < bx + bw + sw) { x += step; d += ` L${r2(x)} ${r2(up ? top : bot)}`; up = !up; }
      a.setAttribute("d", d); a.setAttribute("stroke-width", String(r2(sw)));
      const deep = Math.max(by + bh, BASE + FS * 0.08);
      b.setAttribute("d", `M${r2(bx - sw)} ${r2((BASE + deep) / 2)} L${r2(bx + bw + sw)} ${r2((BASE + deep) / 2)}`);
      b.setAttribute("stroke-width", String(r2(deep - BASE + FS * 0.14)));
      la = a.getTotalLength() || 1; lb = b.getTotalLength() || 1;
      for (const [p, l] of [[a, la], [b, lb]] as const) { p.style.strokeDasharray = `${r2(l)} ${r2(l + 10)}`; p.style.strokeDashoffset = String(r2(l)); }
      f.style.opacity = "0";
    };
    const ease = (p: number) => p - (Math.sin(2 * Math.PI * p) / (2 * Math.PI)) * 0.55;
    const nextWord = () => {
      const ws = live.current.scripts.length ? live.current.scripts : ["Archive"];
      wi = (wi + 1) % ws.length;
      return ws[wi];
    };

    const frame = (dt: number, now: number) => {
      pt += dt;
      const W = live.current.speed;
      if (phase === "fade") {
        const q = Math.min(1, pt / FADE);
        t.style.opacity = String(r2(1 - q));
        t.style.transform = `translateY(${r2(-q * 10)}px)`;
        if (q >= 1) { const w = nextWord(); setSaid(w); build(w); phase = "write"; pt = 0; }
      } else if (phase === "write") {
        const pa = Math.min(1, pt / W), pb = Math.min(1, Math.max(0, (pt - LAG) / (W * 0.92)));
        a.style.strokeDashoffset = String(r2(la * (1 - ease(pa))));
        b.style.strokeDashoffset = String(r2(lb * (1 - ease(pb))));
        if (pt >= W + LAG) { phase = "idle"; pt = 0; idleFor = 0; }
      } else {
        idleFor += dt;
        // self-play: rewrite every 3.2 s while nobody is on it
        if (live.current.autoplay && idleFor > 3200 && now - lastTouch > 6000 && el.matches(":not(:hover):not(:focus-visible)")) { phase = "fade"; pt = 0; }
      }
    };
    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(50, now - (prev || now));
      prev = now;
      frame(dt, now);
      if (seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop);
      else prev = 0;
    };
    const kick = () => {
      el.dataset.off = seen && !document.hidden ? "0" : "1";
      if (!raf && seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop);
    };
    api.current.next = (user: boolean) => {
      if (user) { lastTouch = performance.now(); scratch(); }
      if (reduced.matches) { const w = nextWord(); setSaid(w); t.textContent = w; f.style.opacity = "1"; return; }
      if (phase === "write") { build(t.textContent ?? ""); pt = 0; return; }
      if (phase !== "fade") { phase = "fade"; pt = 0; }
      kick();
    };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; kick(); });
    io.observe(el);
    document.addEventListener("visibilitychange", kick);
    reduced.addEventListener?.("change", kick);
    kick();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", kick);
      reduced.removeEventListener?.("change", kick);
    };
  }, [scratch]);

  return (
    <button
      ref={root}
      type="button"
      className="sov-root"
      style={{ "--tone": tone, "--ink": ink, "--ang": `${angle}deg`, "--fit": fit } as CSSProperties}
      aria-label={`${word}, ${said}. Write the next word`}
      onClick={() => api.current.next(true)}
    >
      <style>{css}</style>
      <span ref={letters} className="sov-word" aria-hidden>
        {word.split("").map((c, i) => (
          <span key={i} className="sov-l" style={{ "--i": i } as CSSProperties}>
            <i>{c}</i>
          </span>
        ))}
      </span>
      <svg className="sov-hand" viewBox={`0 0 ${VB_W} ${VB_H}`} aria-hidden>
        <defs>
          <filter id={`${uid}-s`} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3.4" /></filter>
          <mask id={`${uid}-m`} maskUnits="userSpaceOnUse" x="0" y="0" width={VB_W} height={VB_H}>
            <rect ref={full} width={VB_W} height={VB_H} fill="#fff" />
            <g filter={`url(#${uid}-s)`} fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">
              <path ref={penA} d="M0 0" />
              <path ref={penB} d="M0 0" />
            </g>
          </mask>
        </defs>
        <text ref={txt} x={VB_W / 2} y={BASE} textAnchor="middle" fontSize={FS} mask={`url(#${uid}-m)`}>{scripts[0] ?? "Archive"}</text>
      </svg>
    </button>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Anton&family=Hurricane&display=swap");
.sov-root { position: relative; display: grid; place-items: center; width: min(100%, 520px); padding: 0; margin: 0; border: 0; background: none; color: inherit;
  container-type: inline-size; cursor: pointer; -webkit-tap-highlight-color: transparent; border-radius: 4px; }
.sov-root:focus-visible { outline: 2px solid var(--ink); outline-offset: 8px; }
.sov-root[data-off="1"] * { animation-play-state: paused !important; }
.sov-word { display: inline-flex; white-space: nowrap; font-family: Anton, Impact, "Arial Narrow", sans-serif; font-weight: 400; font-size: calc(var(--fit) * 100cqw);
  line-height: 1; letter-spacing: -.004em; color: var(--tone); transition: transform .3s cubic-bezier(.3,1.4,.5,1); }
.sov-root:active .sov-word { transform: scale(.985); }
.sov-l { display: block; overflow: hidden; height: 1.12em; padding-top: .02em; margin-top: -.02em; transform-origin: 50% 100%; clip-path: inset(0 -2px);
  animation: sov-breathe 5.5s ease-in-out infinite alternate; animation-delay: calc(1.4s + var(--i) * -.18s); }
.sov-l i { display: block; font-style: normal; animation: sov-rise .95s cubic-bezier(.2,.9,.25,1) both; animation-delay: calc(.08s + var(--i) * .06s); }
@keyframes sov-rise { from { transform: translateY(108%); } to { transform: none; } }
@keyframes sov-breathe { from { transform: scaleY(1); } to { transform: scaleY(1.01); } }
.sov-hand { position: absolute; left: 50%; top: 50%; width: 92%; aspect-ratio: 1000 / 380; height: auto; overflow: visible; pointer-events: none;
  transform: translate(-48%, -44%) rotate(var(--ang)); }
.sov-hand text { font-family: Hurricane, "Brush Script MT", "Segoe Script", cursive; fill: var(--ink); stroke: var(--ink); stroke-width: 3.2px; stroke-linejoin: round; paint-order: stroke; }
@media (prefers-reduced-motion: reduce) {
  .sov-l, .sov-l i { animation: none !important; }
}
`;

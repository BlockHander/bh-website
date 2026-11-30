"use client";
// Construct Design · now-card. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=now-card

/**
 * NOW CARD
 *
 * "Just released": a title and a year pill over a framed picture with a pale
 * glass rim, a line at its foot that fills while the picture has the floor,
 * and a round arrow button floating on it. When the line is full the next
 * release fades in: the picture, its title, its kind. Point at the frame:
 * it leans toward the pointer, the picture slides a little the other way
 * behind the glass, and the round arrow follows the pointer like a magnet.
 * Click (or Enter) and the next release comes at once.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <NowCard releases={[{ title: "Spring issue", kind: "Editorial", year: "2026", src: "/covers/spring.jpg" }]} />
 *
 * Props
 *   label     the small line over the title                          "Just released"
 *   releases  { title, kind, year, src }[]                           three releases
 *   interval  how long a release stays, in seconds                   5
 *   rim       the colour of the glass rim                            "#c6d8ec"
 *   onOpen    called with the release that was clicked
 *   sound     a tick when you change the release                     true
 *   autoplay  moves on by itself; set false in your app              true
 *
 * Keyboard: Tab to the frame, Enter or Space shows the next release, ← and →
 * go back and forth.
 * Reduced motion: no lean and no slide; the line holds; a click still changes
 * the release.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent } from "react";

type Release = { title: string; kind: string; year: string; src: string };
type Props = {
  label?: string;
  releases?: Release[];
  interval?: number;
  rim?: string;
  onOpen?: (release: Release) => void;
  sound?: boolean;
  autoplay?: boolean;
};

const RELEASES: Release[] = [
  { title: "Ferro eyewear", kind: "Campaign", year: "2026", src: "/design/components/now-card/release-a.webp" },
  { title: "Otto chair", kind: "Launch film", year: "2026", src: "/design/components/now-card/release-b.webp" },
  { title: "Nebbia coats", kind: "Identity", year: "2025", src: "/design/components/now-card/release-c.webp" },
];

/* ------------------------------------------------------------------ sound
   A tiny synthesized tick. Silent when `sound` is false, when the page is
   muted (html[data-cd-mute="1"]) and until the visitor has touched the page.
   To make the block silent for good, delete this hook and its calls. */
function useTick(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (f: number) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime, o = a.createOscillator(), g = a.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(f * 0.7, t + 0.05);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.05, t + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
        o.connect(g).connect(a.destination);
        o.start(t);
        o.stop(t + 0.06);
      } catch {
        /* no sound, no harm */
      }
    },
    [on],
  );
}

export default function NowCard({
  label = "Just released",
  releases = RELEASES,
  interval = 5,
  rim = "#c6d8ec",
  onOpen,
  sound = true,
  autoplay = true,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const tick = useTick(sound);
  const N = Math.max(1, releases.length);
  const live = useRef({ interval, autoplay, N });
  live.current = { interval, autoplay, N };
  /** the clock of the line, reset whenever the release changes by hand */
  const clock = useRef(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const frame = el.querySelector<HTMLElement>(".nwc-frame");
    let tx = 0, ty = 0, px = 0, py = 0, on = 0, over = false;
    let raf = 0, prev = 0, seen = true;
    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(50, now - (prev || now));
      prev = now;
      const L = live.current;
      if (L.autoplay) {
        // it waits while somebody is reading it, a little
        clock.current += (dt / 1000) * (over ? 0.35 : 1);
        if (clock.current >= L.interval) { clock.current = 0; setAt((a) => (a + 1) % L.N); }
      }
      const k = 1 - Math.exp(-dt / 150);
      px += (tx - px) * k; py += (ty - py) * k; on += ((over ? 1 : 0) - on) * k;
      el.style.setProperty("--nwc-p", Math.min(1, clock.current / Math.max(0.5, L.interval)).toFixed(4));
      el.style.setProperty("--nwc-x", px.toFixed(4));
      el.style.setProperty("--nwc-y", py.toFixed(4));
      el.style.setProperty("--nwc-on", on.toFixed(3));
      if (seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop);
      else prev = 0;
    };
    const go = () => { if (!raf && seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop); };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !frame) return;
      const r = frame.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      over = true;
    };
    const leave = () => { over = false; tx = 0; ty = 0; };
    frame?.addEventListener("pointermove", move); frame?.addEventListener("pointerleave", leave);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); });
    io.observe(el);
    document.addEventListener("visibilitychange", go);
    reduced.addEventListener?.("change", go);
    go();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", go);
      reduced.removeEventListener?.("change", go);
      frame?.removeEventListener("pointermove", move); frame?.removeEventListener("pointerleave", leave);
    };
  }, []);

  const step = (d: number) => { clock.current = 0; setAt((a) => (a + d + N) % N); tick(d > 0 ? 980 : 820); };
  const onKey = (e: RKeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  };
  const i = ((at % N) + N) % N;
  const r = releases[i];

  return (
    <div ref={root} className="nwc-root" style={{ "--nwc-rim": rim } as CSSProperties}>
      <style>{css}</style>
      <div className="nwc-head" aria-live="polite">
        <p><small>{label}</small><b key={i}>{r?.title}</b></p>
        <span className="nwc-year" key={`y${i}`}>{r?.year}</span>
      </div>
      <button
        type="button"
        className="nwc-frame"
        aria-label={`${r?.title ?? "Release"}, ${r?.kind ?? ""}. Show the next release.`}
        onClick={() => { if (r) onOpen?.(r); step(1); }}
        onKeyDown={onKey}
      >
        <span className="nwc-pics">
          {releases.map((x, k) => (
            <img key={x.src} src={x.src} alt="" draggable={false} className={k === i ? "nwc-show" : ""} />
          ))}
        </span>
        <span className="nwc-kind" key={`k${i}`}>{r?.kind}</span>
        <span className="nwc-round" aria-hidden="true">
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M3.2 8.8 8.8 3.2M4.4 3.2h4.4v4.4" /></svg>
        </span>
        <span className="nwc-bar" aria-hidden="true"><i /></span>
        <span className="nwc-count" aria-hidden="true">{String(i + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}</span>
      </button>
    </div>
  );
}

const css = `
.nwc-root,.nwc-root *,.nwc-root *::before,.nwc-root *::after{box-sizing:border-box}
.nwc-root{--nwc-p:.3;--nwc-x:0;--nwc-y:0;--nwc-on:0;width:340px;max-width:100%;color:#fff;font:inherit;line-height:1.2;letter-spacing:normal;text-align:left;perspective:900px}
.nwc-root img,.nwc-root svg{max-width:none}
.nwc-head{display:flex;align-items:flex-end;justify-content:space-between;padding:0 2px}
.nwc-head p{margin:0;padding:0}
.nwc-head small{font-size:inherit}
.nwc-head b{font-weight:inherit}
.nwc-head small{display:block;font-size:12.5px;line-height:16px;color:rgba(255,255,255,.62)}
.nwc-head b{display:block;margin-top:4px;font-weight:500;font-size:20px;line-height:24px;letter-spacing:-.03em;animation:nwc-rise .55s cubic-bezier(.2,.8,.2,1)}
.nwc-year{display:grid;place-items:center;height:22px;line-height:1;padding:0 10px;margin-bottom:1px;border-radius:11px;background:rgba(223,233,244,.86);color:#0a1220;font-size:11px;font-variant-numeric:tabular-nums;animation:nwc-rise .55s cubic-bezier(.2,.8,.2,1)}
.nwc-frame{position:relative;display:block;width:100%;aspect-ratio:1.8;margin:14px 0 0;padding:0;border:0;border-radius:16px;background:#0a1322;color:#fff;font:inherit;line-height:1.2;letter-spacing:normal;text-transform:none;text-align:left;cursor:pointer;overflow:hidden;appearance:none;-webkit-appearance:none;
  box-shadow:0 0 0 2px color-mix(in srgb,var(--nwc-rim,#c6d8ec) 66%,transparent),0 0 0 3px rgba(255,255,255,.08),0 26px 44px -26px rgba(2,6,14,.85);
  transform:rotateX(calc(var(--nwc-y)*-5deg)) rotateY(calc(var(--nwc-x)*6deg));will-change:transform;-webkit-tap-highlight-color:transparent}
.nwc-frame:focus-visible{outline:2px solid #9cc3ff;outline-offset:4px}
.nwc-pics{position:absolute;inset:-5%;transform:translate3d(calc(var(--nwc-x)*-3.2%),calc(var(--nwc-y)*-3.2%),0);will-change:transform}
.nwc-pics img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;scale:1.08;transition:opacity .8s ease,scale 6s cubic-bezier(.2,.6,.3,1);user-select:none;-webkit-user-drag:none}
.nwc-pics img.nwc-show{opacity:1;scale:1}
.nwc-frame::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:radial-gradient(60% 80% at calc(50% + var(--nwc-x)*38%) calc(30% + var(--nwc-y)*30%),rgba(214,232,255,.2),rgba(214,232,255,0) 70%);opacity:var(--nwc-on)}
.nwc-kind{position:absolute;left:16px;top:14px;font-size:10.5px;line-height:13px;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.82);animation:nwc-rise .55s cubic-bezier(.2,.8,.2,1)}
.nwc-count{position:absolute;right:16px;top:14px;line-height:13px;font-family:ui-monospace,"SF Mono",Menlo,monospace;font-size:10.5px;color:rgba(255,255,255,.6);font-variant-numeric:tabular-nums}
.nwc-round{position:absolute;left:66%;top:44%;width:50px;height:50px;margin:-25px 0 0 -25px;border-radius:50%;display:grid;place-items:center;z-index:1;
  background:rgba(9,16,30,.72);box-shadow:0 0 0 1px rgba(255,255,255,.24) inset,0 10px 20px -10px rgba(0,0,0,.6);
  transform:translate3d(calc(var(--nwc-on)*(var(--nwc-x)*50% - 16%)*3.4),calc(var(--nwc-on)*(var(--nwc-y)*50% - 6%)*1.9),0) scale(calc(1 + var(--nwc-on)*.1));will-change:transform;transition:scale .2s cubic-bezier(.3,1.4,.5,1)}
.nwc-round svg{width:14px;height:14px;transform:rotate(calc(var(--nwc-on)*45deg))}
.nwc-frame:active .nwc-round{scale:.9}
.nwc-bar{position:absolute;left:9.5%;right:9.5%;bottom:22px;height:2px;border-radius:2px;background:rgba(255,255,255,.26);overflow:hidden}
.nwc-bar i{display:block;width:100%;height:100%;background:#fff;transform-origin:0 50%;transform:scaleX(var(--nwc-p))}
@keyframes nwc-rise{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){
  .nwc-frame,.nwc-pics,.nwc-round{transform:none}
  .nwc-pics img{transition:none}
  .nwc-head b,.nwc-year,.nwc-kind{animation:none}
}
`;

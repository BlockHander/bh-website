"use client";
// Construct Design · skeleton-swap. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=skeleton-swap

/**
 * SKELETON SWAP
 *
 * A loading skeleton you can scrub. The profile is drawn twice from the same
 * markup, once as bones and once for real, so every bone is exactly the size
 * of what replaces it. A seam runs between the two: left of it is loaded,
 * right of it is still loading. Drag the seam across and the content arrives
 * under your hand; whatever it passes swells for a moment, as if the data
 * were being pushed through. Flick it and it carries on by itself, lands at
 * the end with a little give, and settles.
 *
 * Left alone it loads and unloads by itself, silently; it stops the moment
 * you point at it or focus it.
 *
 * One file, React only. Paste it anywhere in a React 18+ project. In a real
 * page, drive it with data: render <SkeletonSwap loaded={!!user} />.
 *
 *   <SkeletonSwap loaded={!isLoading} name="Mira Kovač" role="Staff engineer · Lisbon" />
 *
 * Props
 *   loaded     set it to drive the seam yourself (true sweeps it across)   undefined
 *   name       the person                                  "Mira Kovač"
 *   role       the line under the name                     "Staff engineer · Lisbon"
 *   bio        two short lines                             see below
 *   accent     the avatar and the Follow pill              "#17181a"
 *   speed      how fast the seam travels by itself (1 = normal)  1
 *   autoplay   load and unload while nobody is using it    true
 *   sound      a tick per piece, a soft note when it is all in  true
 *   onLoaded   called when the seam reaches the far side
 *
 * Keyboard: the seam is a slider. ←/→ move it, Home/End jump to loading or
 * loaded. Reduced motion: no demo, no swell; it shows the loaded profile and
 * the seam moves without a spring.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent, type RefObject } from "react";

/* ------------------------------------------------------------------ sound
   A tiny synthesized click, made in the browser (no audio files). Silent
   when `sound` is false, when the page sets <html data-cd-mute="1">, and
   until the visitor has interacted with the page. The AudioContext is
   created on the first sound, not before. Delete the hook and its calls to
   make the block silent for good. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (b: Blip) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC =
          window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime + (b.at ?? 0);
        const d = Math.min(b.d ?? 0.03, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.03, 0.06), t + 0.003);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.type = b.type ?? "sine";
        o.frequency.setValueAtTime(b.f, t);
        if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
        o.connect(amp);
        o.start(t);
        o.stop(t + d + 0.01);
      } catch {
        /* sound is a nicety; never let it break the block */
      }
    },
    [on],
  );
}

/* ------------------------------------------------------------------- idle
   True while the block is on screen, nobody is pointing at it, nothing in
   it has focus and motion is welcome. The self-playing demo runs on it. */
function useIdle(ref: RefObject<HTMLElement | null>, on: boolean) {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !on || typeof IntersectionObserver === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    let over = false;
    let focused = false;
    let t = 0;
    const update = () => setIdle(seen && !over && !focused && !mq.matches);
    const later = () => {
      clearTimeout(t);
      t = window.setTimeout(update, 1800);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      update();
    });
    io.observe(el);
    const enter = () => {
      over = true;
      clearTimeout(t);
      update();
    };
    const exit = () => {
      over = false;
      later();
    };
    const fin = () => {
      focused = true;
      clearTimeout(t);
      update();
    };
    const fout = (e: FocusEvent) => {
      focused = el.contains(e.relatedTarget as Node | null);
      later();
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerdown", enter);
    el.addEventListener("pointerleave", exit);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    mq.addEventListener("change", update);
    return () => {
      io.disconnect();
      clearTimeout(t);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", exit);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      mq.removeEventListener("change", update);
      setIdle(false);
    };
  }, [on, ref]);
  return idle;
}

type Props = {
  loaded?: boolean;
  name?: string;
  role?: string;
  bio?: [string, string];
  accent?: string;
  speed?: number;
  autoplay?: boolean;
  sound?: boolean;
  onLoaded?: () => void;
};

const OUT = 18; // the seam travels this far past the content on both sides, px

/* The profile, once. `bone` draws the same thing as grey blocks: each
   `sk-p` piece keeps its text (transparent) so the block is the real size. */
function Profile({ bone, name, role, bio, following, onFollow }: { bone: boolean; name: string; role: string; bio: [string, string]; following: boolean; onFollow?: () => void }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
  return (
    <div className="sk-layer" data-k={bone ? "bone" : "real"} aria-hidden={bone || undefined}>
      <div className="sk-head">
        <span className="sk-p sk-av">{initials}</span>
        <div className="sk-who">
          <span className="sk-p sk-name">{name}</span>
          <span className="sk-p sk-role">{role}</span>
        </div>
      </div>
      <p className="sk-bio">
        <span className="sk-p">{bio[0]}</span>
        <span className="sk-p">{bio[1]}</span>
      </p>
      <div className="sk-row">
        {bone ? (
          <span className="sk-p sk-btn sk-main">Follow</span>
        ) : (
          <button type="button" className="sk-p sk-btn sk-main" data-on={following || undefined} aria-pressed={following} onClick={onFollow}>
            {following ? "Following" : "Follow"}
          </button>
        )}
        <span className="sk-p sk-stat">
          <b>4,218</b> followers
        </span>
      </div>
    </div>
  );
}

export default function SkeletonSwap({
  loaded,
  name = "Mira Kovač",
  role = "Staff engineer · Lisbon",
  bio = ["Keeps checkout fast and the build green.", "214 commits this year, 3 on a Friday."],
  accent = "#17181a",
  speed = 1,
  autoplay = true,
  sound = true,
  onLoaded,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const seam = useRef<HTMLDivElement>(null);
  const [following, setFollowing] = useState(false);
  const blip = useBlip(sound);
  const idle = useIdle(root, autoplay && loaded === undefined);

  // The seam: p is 0 (all bones) to 1 (all loaded), on a spring.
  const sim = useRef({ p: 0, v: 0, to: 0, k: 120, c: 13, raf: 0, last: 0, w: 320, drag: false, quiet: true, passed: 0, full: false, still: false });
  const pieces = useRef<{ real: HTMLElement; bone: HTMLElement; l: number; r: number }[]>([]);
  const done = useRef(onLoaded);
  done.current = onLoaded;

  const paint = useCallback(() => {
    const s = sim.current;
    const el = stage.current;
    if (!el) return;
    const x = -OUT + s.p * (s.w + OUT * 2);
    el.style.setProperty("--sk-x", `${x.toFixed(2)}px`);
    seam.current?.setAttribute("aria-valuenow", String(Math.round(Math.max(0, Math.min(1, s.p)) * 100)));
    let passed = 0;
    for (const pc of pieces.current) {
      if (x > (pc.l + pc.r) / 2) passed++;
      // how far the seam is from this piece; on it: 0
      const d = x < pc.l ? pc.l - x : x > pc.r ? x - pc.r : 0;
      const swell = s.still ? 1 : 1 + 0.075 * Math.exp(-((d / 34) ** 2)) * (s.p > 0.01 && s.p < 0.99 ? 1 : 0);
      const tf = swell > 1.002 ? `scale(${swell.toFixed(4)})` : "";
      pc.real.style.transform = tf;
      pc.bone.style.transform = tf;
    }
    if (passed !== s.passed) {
      if (!s.quiet) blip({ f: passed > s.passed ? 1250 + passed * 60 : 900, d: 0.016, g: 0.018, type: "triangle" });
      s.passed = passed;
    }
    const full = s.p > 0.985;
    if (full !== s.full) {
      s.full = full;
      el.dataset.full = full ? "1" : "";
      if (full) {
        if (!s.quiet) {
          blip({ f: 660, d: 0.05, g: 0.035 });
          blip({ f: 990, d: 0.06, g: 0.03, at: 0.06 });
        }
        done.current?.();
      }
    }
  }, [blip]);

  const run = useCallback(() => {
    const s = sim.current;
    if (s.raf) return;
    s.last = 0;
    const frame = (now: number) => {
      const dt = Math.min(0.032, s.last ? (now - s.last) / 1000 : 0.016);
      s.last = now;
      if (s.still) {
        s.p = s.to;
        s.v = 0;
      } else {
        // two half steps keep the stiff drag spring stable
        for (let i = 0; i < 2; i++) {
          s.v += (-s.k * (s.p - s.to) - s.c * s.v) * (dt / 2);
          s.p += s.v * (dt / 2);
        }
        if (s.p < -0.06) {
          s.p = -0.06;
          s.v = 0;
        } else if (s.p > 1.06) {
          s.p = 1.06;
          s.v = 0;
        }
      }
      paint();
      if (!s.drag && Math.abs(s.p - s.to) < 0.0006 && Math.abs(s.v) < 0.004) {
        s.p = s.to;
        s.raf = 0;
        paint();
        return;
      }
      s.raf = requestAnimationFrame(frame);
    };
    s.raf = requestAnimationFrame(frame);
  }, [paint]);

  const go = useCallback(
    (to: number, k: number, c: number, quiet: boolean) => {
      const s = sim.current;
      s.to = to;
      s.k = k;
      s.c = c;
      s.quiet = quiet;
      run();
    },
    [run],
  );

  // Measure the pieces (both layers are laid out identically).
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const s = sim.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const measure = () => {
      const box = el.getBoundingClientRect();
      const zoom = box.width / el.offsetWidth || 1; // the gallery may scale the stage
      s.w = el.offsetWidth;
      const real = Array.from(el.querySelectorAll<HTMLElement>('[data-k="real"] .sk-p'));
      const bone = Array.from(el.querySelectorAll<HTMLElement>('[data-k="bone"] .sk-p'));
      pieces.current = real.map((r, i) => {
        r.style.transform = "";
        const b = r.getBoundingClientRect();
        const l = (b.left - box.left) / zoom;
        const piece = { real: r, bone: bone[i] ?? r, l, r: l + b.width / zoom };
        // one light across all the bones: each waits for its own x
        piece.bone.style.animationDelay = `${Math.round(-l * 2 - 800)}ms`;
        return piece;
      });
      paint();
    };
    const motion = () => {
      s.still = mq.matches;
      if (s.still && loaded === undefined) {
        s.p = s.to = 1;
        s.quiet = true;
      }
      measure();
    };
    motion();
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    ro?.observe(el);
    mq.addEventListener("change", motion);
    return () => {
      ro?.disconnect();
      mq.removeEventListener("change", motion);
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paint, name, role, bio[0], bio[1]]);

  // Driven from outside: loaded flips, the seam sweeps.
  useEffect(() => {
    if (loaded === undefined) return;
    go(loaded ? 1 : 0, 60 * speed * speed, 11 * speed, true);
  }, [loaded, speed, go]);

  // THE DEMO: load, hold, unload, hold. Silent.
  useEffect(() => {
    if (!idle) return;
    let t = 0;
    const load = () => {
      go(1, 20 * speed * speed, 6.6 * speed, true);
      t = window.setTimeout(unload, 1900 / speed + 1900);
    };
    const unload = () => {
      go(0, 70 * speed * speed, 13 * speed, true);
      t = window.setTimeout(load, 900 / speed + 1300);
    };
    t = window.setTimeout(sim.current.to > 0.5 ? unload : load, 900);
    return () => clearTimeout(t);
  }, [idle, speed, go]);

  // Dragging: the seam follows the hand on a stiff spring; let go and it
  // runs on to whichever side it was heading for.
  const at = (clientX: number) => {
    const el = stage.current;
    if (!el) return 0;
    const box = el.getBoundingClientRect();
    const zoom = box.width / el.offsetWidth || 1;
    const x = (clientX - box.left) / zoom;
    return Math.max(-0.02, Math.min(1.02, (x + OUT) / (sim.current.w + OUT * 2)));
  };
  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || (e.target as HTMLElement).closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    sim.current.drag = true;
    go(at(e.clientX), 620, 42, false);
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!sim.current.drag) return;
    go(at(e.clientX), 620, 42, false);
  };
  const onUp = () => {
    const s = sim.current;
    if (!s.drag) return;
    s.drag = false;
    go(s.p + s.v * 0.16 > 0.5 ? 1 : 0, 150, 13.5, false);
  };
  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const s = sim.current;
    const step = (d: number) => {
      e.preventDefault();
      go(Math.max(0, Math.min(1, Math.round((s.to + d) * 10) / 10)), 260, 26, false);
    };
    if (e.key === "ArrowRight" || e.key === "ArrowUp") step(0.1);
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") step(-0.1);
    else if (e.key === "Home") step(-2);
    else if (e.key === "End") step(2);
  };

  return (
    <div className="sk-root" ref={root} style={{ "--sk-accent": accent } as CSSProperties}>
      <style>{css}</style>
      <div
        className="sk-stage"
        ref={stage}
        style={{ "--sk-x": `${-OUT}px` } as CSSProperties}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <Profile bone name={name} role={role} bio={bio} following={false} />
        <Profile
          bone={false}
          name={name}
          role={role}
          bio={bio}
          following={following}
          onFollow={() => {
            setFollowing((f) => !f);
            blip({ f: following ? 520 : 780, d: 0.035, g: 0.035, type: "triangle" });
          }}
        />
        <div
          className="sk-seam"
          ref={seam}
          role="slider"
          tabIndex={0}
          aria-label="Loaded"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={0}
          aria-orientation="horizontal"
          onKeyDown={onKey}
        >
          <span className="sk-grip" aria-hidden>
            <svg width="12" height="10" viewBox="0 0 12 10">
              <path d="M4 1.5 1.2 5 4 8.5M8 1.5 10.8 5 8 8.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

const css = `
.sk-root {
  --sk-ink: #17181a;
  --sk-bone: #d9d9d7;
  --sk-glint: #e9e9e7;
  width: min(100%, 316px);
  padding: ${OUT}px 0;
  font-family: inherit;
  color: var(--sk-ink);
  -webkit-font-smoothing: antialiased;
  text-align: left;
}
.sk-stage {
  position: relative;
  display: grid;
  cursor: ew-resize;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
}
.sk-layer { grid-area: 1 / 1; min-width: 0; }
/* left of the seam: the real thing. Right of it: bones. */
.sk-layer[data-k="real"] { clip-path: inset(-40px calc(100% - var(--sk-x)) -40px -40px); }
.sk-layer[data-k="bone"] { clip-path: inset(-40px -40px -40px var(--sk-x)); }

.sk-p { display: inline-block; vertical-align: top; transform-origin: 50% 50%; will-change: transform; }
.sk-head { display: flex; align-items: center; gap: 16px; }
.sk-av {
  flex: none;
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: var(--sk-accent);
  color: #fff;
  font-size: 24px;
  font-weight: 500;
  letter-spacing: -0.01em;
}
.sk-who { display: flex; flex-direction: column; align-items: flex-start; gap: 7px; min-width: 0; }
.sk-name { font-size: 25px; font-weight: 500; letter-spacing: -0.03em; line-height: 28px; white-space: nowrap; }
.sk-role { font-size: 14px; font-weight: 400; line-height: 18px; color: #77777a; white-space: nowrap; }
.sk-bio { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; margin: 22px 0 0; font-size: 15.5px; font-weight: 400; line-height: 20px; color: #3c3d40; }
.sk-bio .sk-p { white-space: nowrap; }
.sk-row { display: flex; align-items: center; gap: 16px; margin-top: 22px; }
.sk-btn {
  display: inline-grid;
  place-items: center;
  height: 42px;
  min-width: 112px;
  margin: 0;
  padding: 0 22px;
  border: 0;
  border-radius: 999px;
  background: var(--sk-accent);
  color: #fff;
  font: inherit;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: background 180ms, color 180ms, box-shadow 180ms;
}
.sk-btn[data-on] { background: transparent; color: var(--sk-ink); box-shadow: inset 0 0 0 1.5px rgba(23, 24, 26, 0.22); }
.sk-btn:active { filter: brightness(0.92); }
.sk-btn:focus-visible { outline: 2px solid var(--sk-accent); outline-offset: 3px; }
.sk-stat { font-size: 14px; line-height: 18px; color: #77777a; white-space: nowrap; }
.sk-stat b { font-weight: 500; color: var(--sk-ink); font-variant-numeric: tabular-nums; }

/* the bones: the same pieces, their text hidden, one light crossing them all */
.sk-layer[data-k="bone"] .sk-p {
  color: transparent;
  border-radius: 9px;
  background: linear-gradient(100deg, var(--sk-bone) 38%, var(--sk-glint) 50%, var(--sk-bone) 62%) 0 0 / 400px 100% var(--sk-bone);
  animation: sk-light 1600ms linear infinite;
}
.sk-layer[data-k="bone"] .sk-p * { color: transparent; }
.sk-layer[data-k="bone"] .sk-av { border-radius: 50%; }
.sk-layer[data-k="bone"] .sk-btn { border-radius: 999px; }

/* the seam */
.sk-seam {
  position: absolute;
  top: -${OUT}px;
  bottom: -${OUT}px;
  left: 0;
  width: 2px;
  margin-left: -1px;
  border-radius: 2px;
  background: var(--sk-ink);
  transform: translate3d(var(--sk-x), 0, 0);
  outline: 0;
  transition: opacity 260ms;
}
.sk-stage[data-full="1"] .sk-seam { opacity: 0.22; }
.sk-stage:hover .sk-seam, .sk-seam:focus-visible { opacity: 1; }
.sk-grip {
  position: absolute;
  left: 50%;
  top: 50%;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  margin: -14px 0 0 -14px;
  border-radius: 50%;
  background: #fff;
  color: var(--sk-ink);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08), 0 2px 4px rgba(0, 0, 0, 0.08), 0 8px 16px -6px rgba(0, 0, 0, 0.22);
  transition: transform 260ms cubic-bezier(.3, 1.5, .5, 1);
}
.sk-stage:active .sk-grip { transform: scale(0.9); }
.sk-seam:focus-visible .sk-grip { box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--sk-ink); }

@keyframes sk-light { from { background-position: -400px 0; } to { background-position: 400px 0; } }
@media (prefers-reduced-motion: reduce) {
  .sk-layer[data-k="bone"] .sk-p { animation: none; }
  .sk-grip { transition: none; }
}
`;

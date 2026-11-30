"use client";
// Construct Design · profile-card. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=profile-card

/**
 * PROFILE CARD
 *
 * A handle chip that grows into the profile it stands for. Point at it (or
 * tap it) and the chip itself swells into the card: the little face slides
 * down and doubles in size, the handle drops under the name, the cover
 * unrolls behind them and the rest arrives in a short cascade. Nothing is
 * swapped; every piece of the chip is carried across. Follow squashes into
 * Following and the follower count rolls up by one. Leave, and it folds
 * back into the chip faster than it opened.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <ProfileCard handle="maya.codes" name="Maya Chen" onFollow={(on) => save(on)} />
 *
 * Props
 *   handle     without the @                               "maya.codes"
 *   name       shown on the card                           "Maya Chen"
 *   bio        one or two short lines        "Design engineer at Loop. Fewer screens, happier people."
 *   followers  the count before you follow                 18642
 *   following  how many they follow                        412
 *   cover      the cover colour                            "#c6f135"
 *   delay      how long to point before it opens, in ms    250
 *   autoplay   opens, follows and folds by itself while nobody is touching it   true
 *   onFollow   called with true / false when you toggle Follow
 *   sound      a pop when you follow, a softer drop when you unfollow
 *              (silent under <html data-cd-mute="1">)      true
 *
 * Keyboard: Tab to the chip and it opens; Tab again reaches Follow; Escape
 * folds it and puts you back on the chip. Touch: tap the chip to open it,
 * tap the card to fold it. Reduced motion: it changes in place.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type RefObject } from "react";

type Props = {
  handle?: string;
  name?: string;
  bio?: string;
  followers?: number;
  following?: number;
  cover?: string;
  delay?: number;
  autoplay?: boolean;
  onFollow?: (on: boolean) => void;
  sound?: boolean;
};

export default function ProfileCard({
  handle = "maya.codes",
  name = "Maya Chen",
  bio = "Design engineer at Loop. Fewer screens, happier people.",
  followers = 18642,
  following = 412,
  cover = "#c6f135",
  delay = 250,
  autoplay = true,
  onFollow,
  sound = true,
}: Props) {
  const reduced = useReducedMotion();
  const play = useSound(sound);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [followed, setFollowed] = useState(false);
  const timer = useRef(0);
  const pointer = useRef("mouse");

  // Hover intent: open after a beat, fold after a grace period.
  const later = useCallback((to: boolean, ms: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(to), ms);
  }, []);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const follow = (on: boolean, quiet = false) => {
    setFollowed(on);
    if (quiet) return;
    onFollow?.(on);
    if (on) {
      play(520, { to: 880, dur: 0.055, type: "sine", gain: 0.055 });
      play(1320, { dur: 0.03, type: "triangle", gain: 0.02, delay: 0.07 });
    } else play(420, { to: 260, dur: 0.05, type: "sine", gain: 0.04 });
  };

  // Idle: open, follow, hold, fold. Stops when a pointer or focus arrives.
  useSelfPlay(
    root,
    (n) => {
      const k = n % 4;
      if (k === 0) setOpen(true);
      else if (k === 1) follow(true, true);
      else if (k === 3) {
        setOpen(false);
        window.setTimeout(() => setFollowed(false), 300);
      }
    },
    1500,
    reduced || !autoplay,
  );

  return (
    <>
      <style>{css}</style>
      <div
        className="pfc"
        ref={root}
        data-open={open}
        style={{ "--pfc-cover": cover } as CSSProperties}
        onPointerEnter={(e) => {
          pointer.current = e.pointerType;
          if (e.pointerType === "mouse") later(true, open ? 0 : delay);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") later(false, 240);
        }}
        onKeyDown={(e) => {
          if (e.key !== "Escape" || !open) return;
          later(false, 0);
          trigger.current?.focus();
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) later(false, 120);
        }}
      >
        <div className="pfc-body">
          <span className="pfc-cover" aria-hidden />
          <button
            ref={trigger}
            type="button"
            className="pfc-trigger"
            aria-expanded={open}
            aria-controls={id}
            aria-label={`@${handle}, profile`}
            onPointerDown={(e) => (pointer.current = e.pointerType)}
            onFocus={(e) => {
              if (e.currentTarget.matches(":focus-visible")) later(true, 0);
            }}
            onClick={(e) => {
              // a mouse already opened it by pointing; a tap or a key toggles it
              if (!open) later(true, 0);
              else if (pointer.current !== "mouse" || e.detail === 0) later(false, 0);
            }}
          />
          <span className="pfc-face" aria-hidden>
            <Face />
          </span>
          <span className="pfc-handle" aria-hidden>
            @{handle}
          </span>

          <div className="pfc-more" id={id} aria-hidden={!open}>
            <span className="pfc-name">
              {name}
              <Verified />
            </span>
            <p className="pfc-bio">{bio}</p>
            <p className="pfc-stats">
              <b>
                <Roll value={(followers + (followed ? 1 : 0)).toLocaleString("en-US")} />
              </b>{" "}
              followers
              <i aria-hidden />
              <b>{following.toLocaleString("en-US")}</b> following
            </p>
            <button type="button" className="pfc-follow" data-on={followed} aria-pressed={followed} tabIndex={open ? 0 : -1} onClick={() => follow(!followed)}>
              {followed && (
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path className="pfc-check" d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              )}
              {followed ? "Following" : "Follow"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

/* A number that rolls: every digit is a strip of 0–9 slid into place, keyed
   from the right so the columns line up as the number changes length. */
function Roll({ value }: { value: string }) {
  const chars = value.split("");
  return (
    <span className="pfc-roll">
      {chars.map((ch, i) => {
        const k = chars.length - i;
        if (!/\d/.test(ch)) return <span key={`s${k}${ch}`}>{ch}</span>;
        return (
          <span key={k} className="pfc-reel">
            <span className="pfc-strip" style={{ transform: `translateY(${-Number(ch) * 10}%)`, transitionDelay: `${(k - 1) * 55}ms` }}>
              {DIGITS.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/** A drawn face: a bob, a fringe and a smile on an orange disc. */
function Face() {
  return (
    <svg viewBox="7 7 50 50" width="60" height="60">
      <rect x="0" y="0" width="64" height="64" fill="#ff7a2f" />
      <path d="M13 36c0-14 8.5-23 19-23s19 9 19 23v12c0 3.5-2.5 6-6 6H19c-3.5 0-6-2.5-6-6z" fill="#2a1b14" />
      <path d="M27 42h10v11H27z" fill="#e2a47c" />
      <path d="M8 66c2-10 11.5-15 24-15s22 5 24 15z" fill="#111214" />
      <path d="M24 51.5c2.2 2 4.9 3 8 3s5.8-1 8-3" stroke="var(--pfc-cover)" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <ellipse cx="32" cy="34" rx="12.5" ry="14" fill="#f4c6a3" />
      <path d="M19.2 32c.6-10 6.4-16 13.6-16 7 0 12.4 5.4 12.4 13-6.4-.4-11.6-2.8-14.6-7-2 4.6-6.4 8.4-11.4 10z" fill="#2a1b14" />
      <ellipse cx="27" cy="35" rx="1.5" ry="1.8" fill="#2a1b14" />
      <ellipse cx="37" cy="35" rx="1.5" ry="1.8" fill="#2a1b14" />
      <path d="M28.6 41c2 1.8 4.8 1.8 6.8 0" stroke="#2a1b14" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <circle cx="24" cy="39.5" r="2.2" fill="#ff7a6b" opacity=".4" />
      <circle cx="40" cy="39.5" r="2.2" fill="#ff7a6b" opacity=".4" />
    </svg>
  );
}

const Verified = () => (
  <svg className="pfc-tick" width="15" height="15" viewBox="0 0 24 24" aria-label="Verified">
    <path d="M12 2.5l2.3 1.7 2.8-.2.9 2.7 2.4 1.5-.6 2.8 1.2 2.6-2 2 .1 2.8-2.7.7-1.5 2.4-2.7-.8-2.6 1.3-2-2-2.8.1-.7-2.7-2.4-1.5.8-2.7L2.6 12l2-2-.1-2.8 2.7-.7 1.5-2.4 2.7.8z" fill="#17181a" />
    <path d="M8.3 12.3l2.5 2.5 4.9-5" stroke="var(--pfc-cover)" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ------------------------------------------------------------------ hooks */

function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const u = () => setR(mq.matches);
    u();
    mq.addEventListener("change", u);
    return () => mq.removeEventListener("change", u);
  }, []);
  return r;
}

/* Plays the component for itself while nobody is using it: `step(n)` runs
   every `every` ms, stops the moment a pointer or focus arrives, and starts
   again a little after they leave. Delete the call to switch it off. */
function useSelfPlay(root: RefObject<HTMLElement | null>, step: (n: number) => void, every: number, off: boolean) {
  const fn = useRef(step);
  useEffect(() => {
    fn.current = step;
  });
  useEffect(() => {
    const el = root.current;
    if (!el || off) return;
    let n = 0;
    let busy = false;
    let seen = true;
    let timer = window.setTimeout(function tick() {
      if (!busy && seen) fn.current(n++);
      timer = window.setTimeout(tick, every);
    }, 1200);
    const stop = () => {
      busy = true;
    };
    const go = () => {
      busy = false;
    };
    el.addEventListener("pointerenter", stop);
    el.addEventListener("pointerdown", stop);
    el.addEventListener("pointerleave", go);
    el.addEventListener("focusin", stop);
    el.addEventListener("focusout", go);
    const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([e]) => (seen = e.isIntersecting)) : null;
    io?.observe(el);
    return () => {
      window.clearTimeout(timer);
      el.removeEventListener("pointerenter", stop);
      el.removeEventListener("pointerdown", stop);
      el.removeEventListener("pointerleave", go);
      el.removeEventListener("focusin", stop);
      el.removeEventListener("focusout", go);
      io?.disconnect();
    };
  }, [root, every, off]);
}

type Tone = { to?: number; dur?: number; type?: OscillatorType; gain?: number; delay?: number };

/* A tiny synthesized tick. Silent before the page has had a user gesture,
   when `sound` is false and under <html data-cd-mute="1">. */
function useSound(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(
    () => () => {
      ctx.current?.close().catch(() => undefined);
      ctx.current = null;
    },
    [],
  );
  return useCallback(
    (freq: number, o: Tone = {}) => {
      if (!enabled || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const act = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (act && !act.hasBeenActive) return;
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      try {
        const c = ctx.current ?? (ctx.current = new AC());
        if (c.state === "suspended") void c.resume();
        const t = c.currentTime + (o.delay ?? 0);
        const dur = Math.min(0.06, o.dur ?? 0.04);
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(Math.min(0.06, o.gain ?? 0.04), t + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        const osc = c.createOscillator();
        osc.type = o.type ?? "sine";
        osc.frequency.setValueAtTime(freq, t);
        if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + dur);
        osc.connect(g);
        g.connect(c.destination);
        osc.start(t);
        osc.stop(t + dur + 0.02);
      } catch {
        /* no sound is fine */
      }
    },
    [enabled],
  );
}

/* -------------------------------------------------------------------- css */

const css = `
.pfc {
  --pfc-ink: #17181a;
  --pfc-soft: #737270;
  --pfc-spring: cubic-bezier(.3,1.32,.5,1);
  position: relative; width: 292px; height: 236px; max-width: 100%;
  font-family: inherit; color: var(--pfc-ink);
  -webkit-font-smoothing: antialiased;
}

/* one surface: a 48px chip in the middle that grows into the whole box */
.pfc-body {
  position: absolute; left: 58px; top: 94px; width: 176px; height: 48px;
  border-radius: 24px; overflow: hidden; isolation: isolate;
  background: #fff;
  box-shadow: 0 0 0 1px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.05);
  transition: left 260ms cubic-bezier(.5,0,.3,1), top 260ms cubic-bezier(.5,0,.3,1), width 260ms cubic-bezier(.5,0,.3,1), height 260ms cubic-bezier(.5,0,.3,1), border-radius 260ms ease, box-shadow 260ms ease;
}
.pfc[data-open="true"] .pfc-body {
  left: 0; top: 0; width: 292px; height: 236px; border-radius: 26px;
  box-shadow: 0 0 0 1px rgba(0,0,0,.06), 0 18px 36px -18px rgba(0,0,0,.28);
  transition: left 520ms var(--pfc-spring), top 520ms var(--pfc-spring), width 520ms var(--pfc-spring), height 520ms var(--pfc-spring), border-radius 400ms ease, box-shadow 400ms ease;
}

.pfc-trigger {
  position: absolute; inset: 0; z-index: 1; margin: 0; padding: 0; border: 0; border-radius: inherit;
  background: none; cursor: pointer; -webkit-tap-highlight-color: transparent;
}
.pfc-trigger:focus-visible { outline: 2px solid var(--pfc-ink); outline-offset: -3px; }
.pfc[data-open="true"] .pfc-trigger { cursor: default; }

.pfc-cover {
  position: absolute; left: 0; top: 0; width: 292px; height: 74px;
  background-color: var(--pfc-cover);
  background-image: repeating-radial-gradient(circle at 84% 135%, transparent 0 15px, rgba(23,24,26,.13) 15px 16.2px);
  transform: translateY(-102%);
  transition: transform 200ms cubic-bezier(.5,0,.8,.5);
}
.pfc[data-open="true"] .pfc-cover { transform: none; transition: transform 460ms cubic-bezier(.25,1.2,.45,1) 40ms; }

/* carried across: the face and the handle keep being themselves */
.pfc-face {
  position: absolute; left: 18px; top: 42px; width: 60px; height: 60px;
  border-radius: 50%; overflow: hidden; pointer-events: none;
  box-shadow: 0 0 0 0 #fff;
  transform-origin: 0 0; transform: translate(-12px, -36px) scale(.6);
  transition: transform 260ms cubic-bezier(.5,0,.3,1), box-shadow 200ms ease;
}
.pfc-face svg { display: block; }
.pfc[data-open="true"] .pfc-face { transform: none; box-shadow: 0 0 0 3.5px #fff; transition: transform 560ms var(--pfc-spring), box-shadow 300ms ease 120ms; }

.pfc-handle {
  position: absolute; left: 18px; top: 131px; pointer-events: none;
  font-size: 13px; font-weight: 500; line-height: 18px; white-space: nowrap; color: var(--pfc-ink);
  transform-origin: 0 50%; transform: translate(32px, -116px) scale(1.115);
  transition: transform 260ms cubic-bezier(.5,0,.3,1), color 200ms ease;
}
.pfc[data-open="true"] .pfc-handle { transform: none; color: var(--pfc-soft); transition: transform 540ms var(--pfc-spring) 20ms, color 300ms ease; }

/* the rest arrives in a short cascade, and leaves at once */
.pfc-more { position: absolute; left: 0; top: 0; width: 292px; height: 236px; pointer-events: none; }
.pfc[data-open="true"] .pfc-more { pointer-events: auto; }
.pfc-name, .pfc-bio, .pfc-stats, .pfc-follow {
  position: absolute; margin: 0; opacity: 0; transform: translateY(10px);
  transition: opacity 120ms ease, transform 120ms ease;
}
.pfc[data-open="true"] :is(.pfc-name, .pfc-bio, .pfc-stats, .pfc-follow) {
  opacity: 1; transform: none;
  transition: opacity 260ms ease var(--d), transform 480ms var(--pfc-spring) var(--d);
}
.pfc-name { --d: 110ms; left: 18px; top: 110px; display: flex; align-items: center; gap: 4px; font-size: 16px; font-weight: 500; letter-spacing: -.01em; line-height: 20px; white-space: nowrap; }
.pfc-tick { flex: none; }
.pfc-bio { --d: 170ms; left: 18px; right: 18px; top: 155px; font-size: 13px; font-weight: 400; line-height: 18px; color: #3f4043; }
.pfc-stats { --d: 230ms; left: 18px; top: 200px; display: flex; align-items: center; font-size: 12.5px; line-height: 18px; color: var(--pfc-soft); white-space: nowrap; }
.pfc-stats b { font-weight: 500; color: var(--pfc-ink); font-variant-numeric: tabular-nums; margin-right: 4px; display: inline-flex; }
.pfc-stats i { width: 3px; height: 3px; border-radius: 50%; background: #c4c4c4; margin: 0 8px; }

.pfc-roll { display: inline-flex; line-height: 18px; }
.pfc-reel { display: inline-block; height: 18px; overflow: hidden; }
.pfc-strip { display: flex; flex-direction: column; transition: transform 620ms cubic-bezier(.3,1.25,.4,1); }
.pfc-strip > span { display: block; height: 18px; }

.pfc-follow {
  --d: 150ms; z-index: 2; right: 16px; top: 84px; height: 34px; padding: 0 16px; border: 0; border-radius: 17px;
  display: inline-flex; align-items: center; gap: 5px;
  background: var(--pfc-ink); color: #fff; cursor: pointer;
  font: inherit; font-size: 13px; font-weight: 500; white-space: nowrap;
  -webkit-tap-highlight-color: transparent;
}
.pfc-follow[data-on="true"] { background: #fff; color: var(--pfc-ink); box-shadow: inset 0 0 0 1px rgba(0,0,0,.14); padding: 0 14px 0 11px; }
.pfc[data-open="true"] .pfc-follow[data-on="true"] { animation: pfc-squash 480ms var(--pfc-spring); }
.pfc[data-open="true"] .pfc-follow:active { transform: scale(.95); transition: transform 80ms ease; }
.pfc-follow:focus-visible { outline: 2px solid var(--pfc-ink); outline-offset: 2px; }
@keyframes pfc-squash { 0% { transform: scale(.82, 1.1); } 45% { transform: scale(1.08, .94); } 100% { transform: none; } }
.pfc-check { stroke-dasharray: 22; stroke-dashoffset: 22; animation: pfc-draw 300ms ease-out 140ms forwards; }
@keyframes pfc-draw { to { stroke-dashoffset: 0; } }

@media (prefers-reduced-motion: reduce) {
  .pfc *, .pfc[data-open="true"] * { transition-duration: 1ms !important; transition-delay: 0ms !important; animation: none !important; }
  .pfc-check { stroke-dashoffset: 0; }
}
`;

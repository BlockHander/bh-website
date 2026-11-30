"use client";
// Construct Design · join-group. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=join-group

/**
 * JOIN GROUP
 *
 * The card of a discussion group in a music club: a half-moon icon and a
 * "GROUPS AND FORUMS" tag on top, a stack of members' faces, the word
 * DISCUSSION spaced wide, the topic in two light lines and, at the bottom,
 * the follower count beside a "Join ›" pill. Press Join: the pill turns white
 * and reads "Joined ✓", your own disc slides into the stack, and the count
 * rolls one higher (only the digits that change move). Press again to leave.
 * A soft glow of the group's colour wakes in the card's corner while you're in.
 *
 * Left alone it joins and leaves on its own every few seconds, silently, and
 * stops the moment a pointer or the keyboard arrives (it waits 6 s after).
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <JoinGroup onChange={(joined) => api.follow("sampling", joined)} />
 *   <JoinGroup title="Vinyl or USB: the Long Debate" followers={846201} tone="#2147e8" />
 *
 * Props
 *   title      the topic                                    "How Sampling Built House"
 *   tag        the small outlined tag                        "Groups and forums"
 *   kicker     the wide-spaced word over the title           "Discussion"
 *   followers  the count before you join                     3912448
 *   faces      three square avatar URLs                       /design/components/join-group/{orange,blue,green}.webp
 *   me         the letters on your own disc                   "You"
 *   tone       the glow while you're in                       "#ff5a0a"
 *   sound      a soft rising pop on join, a falling one on leave (silent under <html data-cd-mute="1">)  true
 *   onChange   called with true when you join, false when you leave
 *
 * Keyboard: Tab to the Join pill, Enter or Space toggles it (aria-pressed).
 * Reduced motion: the count and the stack change without moving.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  title?: string;
  tag?: string;
  kicker?: string;
  followers?: number;
  faces?: string[];
  me?: string;
  tone?: string;
  sound?: boolean;
  onChange?: (joined: boolean) => void;
};

const FACES = ["/design/components/join-group/orange.webp", "/design/components/join-group/blue.webp", "/design/components/join-group/green.webp"];
const IDLE_MS = 6000;

function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (f: number, to: number) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime;
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(0.032, t + 0.004);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(to, t + 0.055);
        o.connect(amp);
        o.start(t);
        o.stop(t + 0.065);
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

const css = `
.jng-root{position:relative;width:236px;height:272px;border-radius:16px;overflow:hidden;background:#19191b;color:#f4f4f6;font-family:inherit;-webkit-font-smoothing:antialiased;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),0 30px 60px -36px rgba(0,0,0,.9);--jng-spring:cubic-bezier(.3,1.35,.5,1);--jng-ease:cubic-bezier(.22,1,.36,1)}
.jng-root *{box-sizing:border-box}
.jng-glow{position:absolute;left:-34%;top:-42%;width:100%;height:76%;border-radius:50%;background:var(--jng-tone);opacity:0;filter:blur(46px);transition:opacity 1s ease;pointer-events:none}
.jng-root[data-in="1"] .jng-glow{opacity:.26}
.jng-top{position:absolute;left:18px;right:18px;top:17px;display:flex;justify-content:space-between;align-items:center}
.jng-top svg{width:17px;height:17px}
.jng-tag{font-size:9px;font-weight:500;letter-spacing:.05em;text-transform:uppercase;padding:5px 9px;border-radius:999px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.24);color:rgba(255,255,255,.86)}
.jng-body{position:absolute;left:18px;right:18px;bottom:17px}
.jng-stack{display:flex;align-items:center;height:28px;margin-bottom:16px}
.jng-av{width:28px;height:28px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px #19191b;margin-right:-8px;flex:none;display:block}
.jng-me{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#fff;color:#101012;font-size:8.5px;font-weight:600;letter-spacing:.02em;
  box-shadow:0 0 0 2px #19191b;flex:none;margin-right:0;transform:scale(.2) translateX(-14px);opacity:0;max-width:0;
  transition:transform .55s var(--jng-spring),opacity .25s ease,max-width .45s var(--jng-ease),margin .45s var(--jng-ease)}
.jng-root[data-in="1"] .jng-me{transform:none;opacity:1;max-width:28px;margin-right:-8px}
.jng-more{margin-left:18px;font-size:10.5px;color:rgba(255,255,255,.5);font-variant-numeric:tabular-nums}
.jng-kick{display:inline-flex;align-items:center;gap:7px;font-size:9px;font-weight:500;letter-spacing:.28em;text-transform:uppercase;color:rgba(255,255,255,.8)}
.jng-kick i{width:11px;height:11px;border-radius:50%;box-shadow:inset 0 0 0 1.4px currentColor;opacity:.8}
.jng-title{margin:10px 0 16px;font-size:22px;font-weight:400;line-height:1.06;letter-spacing:-.03em;text-wrap:balance}
.jng-row{display:flex;align-items:center;gap:7px}
.jng-fol{display:inline-flex;align-items:center;height:26px;padding:0 10px;border-radius:999px;background:rgba(255,255,255,.1);font-size:10.5px;color:rgba(255,255,255,.82);
  font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden}
.jng-d{display:inline-block}
.jng-d[data-roll="1"]{animation:jng-roll .5s var(--jng-spring)}
.jng-d[data-roll="-1"]{animation:jng-rolld .5s var(--jng-spring)}
@keyframes jng-roll{0%{transform:translateY(100%);opacity:0}100%{transform:none;opacity:1}}
@keyframes jng-rolld{0%{transform:translateY(-100%);opacity:0}100%{transform:none;opacity:1}}
.jng-join{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 11px;border-radius:999px;font-size:10.5px;white-space:nowrap;cursor:pointer;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.4);transition:background .3s ease,color .3s ease,box-shadow .3s ease,transform .2s var(--jng-ease)}
.jng-join:hover{background:rgba(255,255,255,.12)}
.jng-join:active{transform:scale(.95)}
.jng-join:focus-visible{outline:2px solid #fff;outline-offset:2px}
.jng-join[aria-pressed="true"]{background:#fff;color:#101012;box-shadow:none}
.jng-join svg{width:7px;height:7px}
.jng-lbl{display:inline-flex;align-items:center;gap:6px;animation:jng-in .4s var(--jng-spring)}
@keyframes jng-in{0%{opacity:0;transform:translateY(5px)}100%{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){
  .jng-me,.jng-glow,.jng-join{transition:none}
  .jng-d[data-roll],.jng-lbl{animation:none}
}
`;

export default function JoinGroup({
  title = "How Sampling Built House",
  tag = "Groups and forums",
  kicker = "Discussion",
  followers = 3_912_448,
  faces = FACES,
  me = "You",
  tone = "#ff5a0a",
  sound = true,
  onChange,
}: Props) {
  const [joined, setJoined] = useState(false);
  const [dir, setDir] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const last = useRef(-1e9);
  const vis = useRef(true);
  const blip = useBlip(sound);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const joinedRef = useRef(false);
  const toggle = (silent: boolean) => {
    const n = !joinedRef.current;
    joinedRef.current = n;
    setJoined(n);
    setDir(n ? 1 : -1);
    if (!silent) {
      blip(n ? 880 : 760, n ? 1320 : 520);
      onChangeRef.current?.(n);
    }
  };
  const toggleRef = useRef(toggle);
  toggleRef.current = toggle;

  /* a new glow is shown at once: it joins (quietly: no pop, no onChange) and stays in a moment, then the self-play goes on */
  const shownTone = useRef(tone);
  useEffect(() => {
    if (shownTone.current === tone) return;
    shownTone.current = tone;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!joinedRef.current) toggleRef.current(true);
    last.current = performance.now() - IDLE_MS + 2600;
  }, [tone]);

  /* self-play: join, then leave, while nobody is there */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([x]) => (vis.current = !!x?.isIntersecting));
    io.observe(el);
    let n = 0;
    const id = window.setInterval(() => {
      if (reduced || !vis.current || document.hidden || performance.now() - last.current < IDLE_MS) return;
      n++;
      if (n % 3 !== 0) toggleRef.current(true); // joined for 3.2 s, out for 1.6 s
    }, 1600);
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, []);

  const count = (followers + (joined ? 1 : 0)).toLocaleString("en-US");
  const prev = (followers + (joined ? 0 : 1)).toLocaleString("en-US");
  const shown = faces.slice(0, 3);

  return (
    <div
      ref={root}
      className="jng-root"
      data-in={joined ? "1" : "0"}
      style={{ "--jng-tone": tone } as CSSProperties}
      onPointerEnter={() => (last.current = performance.now())}
      onPointerMove={() => (last.current = performance.now())}
      onFocus={() => (last.current = performance.now())}
    >
      <style>{css}</style>
      <div className="jng-glow" aria-hidden="true" />
      <div className="jng-top">
        <svg viewBox="0 0 18 18" aria-hidden="true">
          <circle cx="9" cy="9" r="7.4" fill="none" stroke="#fff" strokeWidth="1.4" />
          <path d="M9 1.6a7.4 7.4 0 0 1 0 14.8z" fill="#fff" />
        </svg>
        <span className="jng-tag">{tag}</span>
      </div>
      <div className="jng-body">
        <div className="jng-stack" aria-hidden="true">
          {shown.map((f, i) => (
            <img key={i} className="jng-av" src={f} alt="" draggable={false} />
          ))}
          <span className="jng-me">{me}</span>
          <span className="jng-more">+2.1k today</span>
        </div>
        <span className="jng-kick">
          <i aria-hidden="true" />
          {kicker}
        </span>
        <p className="jng-title">{title}</p>
        <div className="jng-row">
          <span className="jng-fol" aria-label={`${count} followers`}>
            {count.split("").map((c, i) => (
              <span key={`${i}-${c}`} className="jng-d" data-roll={dir !== 0 && c !== prev[i] ? String(dir) : undefined}>
                {c}
              </span>
            ))}
            &nbsp;followers
          </span>
          <button
            type="button"
            className="jng-join"
            aria-pressed={joined}
            onClick={() => {
              last.current = performance.now();
              toggle(false);
            }}
          >
            {joined ? (
              <span className="jng-lbl" key="y">
                Joined ✓
              </span>
            ) : (
              <span className="jng-lbl" key="n">
                Join
                <svg viewBox="0 0 8 8" aria-hidden="true">
                  <path d="M3 1.5L5.5 4 3 6.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

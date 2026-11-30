"use client";
// Construct Design · contact-pill. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=contact-pill

/**
 * CONTACT PILL
 *
 * A small glass pill with a round portrait, a name, a role and a pulsing green live dot. On hover or
 * keyboard focus it widens to the right to show its action ("Book a call") behind a thin divider, with a
 * round accent button and an arrow; the portrait zooms a little and an accent ring closes around it. A click
 * copies the email address and a small toast above the pill says "Copied jonah@refract.studio".
 *
 * The widening is three pieces (a fixed cap, a body that scales, a cap that slides), so only transform and
 * opacity ever animate. With backdrop on it sits on a 4:3 dark stage with a soft rainbow glow behind the
 * glass. Left alone it demos itself: opens, holds, closes, and every third time shows the toast too.
 * Up to 400px wide.
 *
 * One file, React only. Paste it anywhere in a React 18+ project. The photo is your own image URL.
 *
 *   <ContactPill name="Jonah Vale" role="Lead colourist" email="jonah@refract.studio" onAction={(e) => book(e)} />
 *   <ContactPill theme="light" size="s" backdrop={false} autoplay={false} />
 *
 * Props
 *   name      the person's name, in bold                                  "Jonah Vale"
 *   role      one line under the name                                     "Lead colourist"
 *   action    the label that appears when the pill opens                  "Book a call"
 *   email     copied to the clipboard on click, shown in the toast        "jonah@refract.studio"
 *   photo     portrait image URL (square, cropped to a circle)            "/design/components/contact-pill/face.webp"
 *   theme     "dark" or "light" glass                                     "dark"
 *   accent    the live dot, the ring, the action button and the glow      "#3ee08f"
 *   size      "s", "m" or "l"                                             "m"
 *   backdrop  sits on its own glowing 4:3 stage                           true
 *   autoplay  opens and closes by itself while nobody touches it          true
 *   sound     a soft tick on hover and click (only after a first click)   true
 *   onAction  called with the email after a click                         none
 *
 * Keys: it is a button; Tab focuses it and opens it, Enter or Space copies. Reduced motion: no autoplay,
 * the pill opens without sliding and the live dot stops pulsing.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

export type ContactPillProps = {
  name?: string;
  role?: string;
  action?: string;
  email?: string;
  photo?: string;
  theme?: "dark" | "light";
  accent?: string;
  size?: "s" | "m" | "l";
  backdrop?: boolean;
  autoplay?: boolean;
  sound?: boolean;
  onAction?: (email: string) => void;
};

const SIZES = { s: 13, m: 16.5, l: 19 } as const;

export default function ContactPill({
  name = "Jonah Vale",
  role = "Lead colourist",
  action = "Book a call",
  email = "jonah@refract.studio",
  photo = "/design/components/contact-pill/face.webp",
  theme = "dark",
  accent = "#3ee08f",
  size = "m",
  backdrop = true,
  autoplay = true,
  sound = true,
  onAction,
}: ContactPillProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLButtonElement>(null);
  const actRef = useRef<HTMLSpanElement>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const [demo, setDemo] = useState(false);
  const [toast, setToast] = useState(0);
  const touched = useRef(-1e9);
  const toastTimer = useRef(0);
  const live = useRef({ sound, autoplay });
  live.current = { sound, autoplay };

  const tick = useCallback((f = 1500) => {
    if (!live.current.sound) return;
    try {
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      const W = window as Window & { webkitAudioContext?: typeof AudioContext };
      const AC = window.AudioContext ?? W.webkitAudioContext;
      if (!AC) return;
      const ctx = audioRef.current ?? (audioRef.current = new AC());
      if (ctx.state === "suspended") void ctx.resume();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t = ctx.currentTime;
      o.type = "triangle";
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 0.55, t + 0.045);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.06);
    } catch {
      /* silent */
    }
  }, []);

  useEffect(
    () => () => {
      void audioRef.current?.close();
      window.clearTimeout(toastTimer.current);
    },
    [],
  );

  /* measure how much of the pill the action takes, so the closed pill ends right after the role */
  useEffect(() => {
    const pill = pillRef.current;
    const act = actRef.current;
    if (!pill || !act) return;
    const measure = () => {
      const W1 = pill.offsetWidth;
      const h = pill.offsetHeight;
      const pad = parseFloat(getComputedStyle(pill).paddingRight) || 0;
      const cut = Math.max(0, W1 - act.offsetLeft + pad * 0.35);
      const body = Math.max(1, W1 - h);
      pill.style.setProperty("--cut", `${cut.toFixed(2)}px`);
      pill.style.setProperty("--k", Math.max(0.02, (body - cut) / body).toFixed(4));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(pill);
    ro.observe(act);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => ro.disconnect();
  }, [size, name, role, action]);

  const showToast = useCallback(() => {
    setToast((n) => n + 1);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(0), 2200);
  }, []);

  /* it demos itself: opens, holds, closes; every third time it shows the toast too */
  useEffect(() => {
    const root = rootRef.current;
    if (!autoplay || !root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDemo(false);
      return;
    }
    let seen = true;
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
    });
    io.observe(root);
    let n = 0;
    let t0 = performance.now() - 3400;
    const id = window.setInterval(() => {
      const now = performance.now();
      if (!seen || document.hidden || now - touched.current < 6000) {
        t0 = now - 3400;
        setDemo(false);
        return;
      }
      const p = (now - t0) % 4400;
      const open = p > 400 && p < 2600;
      setDemo((d) => {
        if (open && !d) {
          n++;
          if (n % 3 === 0) window.setTimeout(showToast, 900);
        }
        return open;
      });
    }, 100);
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, [autoplay, showToast]);

  const touch = () => {
    touched.current = performance.now();
    setDemo(false);
  };
  const copy = () => {
    touch();
    tick(1700);
    try {
      void navigator.clipboard?.writeText(email).catch(() => {});
    } catch {
      /* clipboard blocked: the toast still shows the address */
    }
    showToast();
    onAction?.(email);
  };

  const style = { "--ctp-a": accent, fontSize: SIZES[size] ?? 14 } as CSSProperties;
  const cls = `ctp-root ctp-${theme === "light" ? "light" : "dark"}${backdrop ? " ctp-stage" : ""}`;

  return (
    <div ref={rootRef} className={cls} style={style}>
      <style>{CSS}</style>
      {backdrop && <span className="ctp-glow" aria-hidden="true" />}
      <div className="ctp-wrap">
        <div className={`ctp-toast${toast ? " ctp-show" : ""}`} role="status" aria-live="polite">
          {toast ? (
            <>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                Copied <b>{email}</b>
              </span>
            </>
          ) : (
            <span>&nbsp;</span>
          )}
        </div>
        <button
          ref={pillRef}
          type="button"
          className={`ctp-pill${demo ? " ctp-open" : ""}`}
          onClick={copy}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") {
              touch();
              tick(1300);
            }
          }}
          onFocus={touch}
          aria-label={`${name}, ${role}, available. ${action}: copies ${email}`}
        >
          <span className="ctp-bg" aria-hidden="true">
            <i className="ctp-l" />
            <i className="ctp-m" />
            <i className="ctp-r" />
          </span>
          <span className="ctp-face" aria-hidden="true">
            <span className="ctp-ph">
              <img src={photo} width={400} height={400} alt="" draggable={false} decoding="async" />
            </span>
            <i className="ctp-ring" />
            <i className="ctp-live" />
          </span>
          <span className="ctp-txt">
            <b>{name}</b>
            <small>{role}</small>
          </span>
          <span ref={actRef} className="ctp-act">
            <span>{action}</span>
            <i>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </i>
          </span>
        </button>
      </div>
    </div>
  );
}

const CSS = `
.ctp-root{box-sizing:border-box;position:relative;width:min(100%,400px);display:grid;place-items:center;line-height:1.2;font-family:inherit;-webkit-font-smoothing:antialiased;
  --ctp-fill:rgba(22,23,27,.78);--ctp-ink:#fff;--ctp-mut:rgba(255,255,255,.6);--ctp-edge:rgba(255,255,255,.14);--ctp-hi:rgba(255,255,255,.2);--ctp-sep:rgba(255,255,255,.16);--ctp-toast:#f4f5f2;--ctp-toast-ink:#111214}
.ctp-root *,.ctp-root *::before,.ctp-root *::after{box-sizing:border-box}
.ctp-light{--ctp-fill:rgba(255,255,255,.74);--ctp-ink:#111214;--ctp-mut:rgba(17,18,20,.56);--ctp-edge:rgba(17,18,20,.08);--ctp-hi:rgba(255,255,255,.9);--ctp-sep:rgba(17,18,20,.12);--ctp-toast:#111214;--ctp-toast-ink:#fff}
/* the stage: soft light behind the glass, so the glass has something to be glass over */
.ctp-stage{aspect-ratio:4/3;border-radius:22px;overflow:hidden;background:#0b0c0f}
.ctp-stage.ctp-light{background:#e9ebe7}
.ctp-glow{position:absolute;inset:0;pointer-events:none;
  background:
   radial-gradient(130% 96% at 96% 142%,transparent 46%,rgba(110,80,255,.3) 52%,rgba(40,130,255,.34) 56%,color-mix(in srgb,var(--ctp-a) 42%,transparent) 60%,rgba(255,214,90,.3) 64%,rgba(255,84,46,.32) 68%,rgba(255,60,40,.08) 74%,transparent 82%),
   radial-gradient(50% 50% at 70% 8%,rgba(122,92,255,.26),transparent 72%),
   radial-gradient(40% 40% at 12% 10%,color-mix(in srgb,var(--ctp-a) 14%,transparent),transparent 72%)}
.ctp-glow::after{content:"";position:absolute;inset:0;opacity:.14;mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E")}
.ctp-light .ctp-glow{opacity:.7}
.ctp-wrap{position:relative;display:grid;justify-items:center;gap:12px;padding:16px}
.ctp-pill{--h:3.6em;--cut:0px;--k:1;position:relative;display:inline-flex;align-items:center;height:var(--h);padding:0 .45em 0 .4em;gap:.7em;border:0;margin:0;background:none;color:var(--ctp-ink);
  font:inherit;font-size:1em;text-align:left;cursor:pointer;-webkit-appearance:none;appearance:none;-webkit-tap-highlight-color:transparent;pointer-events:none;
  transform:translateX(calc(var(--cut)/2));transition:transform .55s cubic-bezier(.3,1.25,.4,1)}
.ctp-pill>*{pointer-events:auto}
.ctp-pill:focus{outline:none}
.ctp-pill:focus-visible .ctp-bg{outline:2px solid var(--ctp-a);outline-offset:3px;border-radius:999px}
/* three pieces: a fixed cap, a body that scales, a cap that slides */
.ctp-bg{position:absolute;inset:0;filter:drop-shadow(0 10px 18px rgba(0,0,0,.28))}
.ctp-bg i{position:absolute;top:0;bottom:0;background:var(--ctp-fill);transition:transform .55s cubic-bezier(.3,1.25,.4,1)}
.ctp-l{left:0;width:calc(var(--h)/2 + .5px);border-radius:var(--h) 0 0 var(--h);box-shadow:inset 1px 0 0 var(--ctp-edge),inset 0 1px 0 var(--ctp-hi),inset 0 -1px 0 var(--ctp-edge)}
.ctp-m{left:calc(var(--h)/2);right:calc(var(--h)/2);transform-origin:0 50%;transform:scaleX(var(--k));box-shadow:inset 0 1px 0 var(--ctp-hi),inset 0 -1px 0 var(--ctp-edge)}
.ctp-r{right:0;width:calc(var(--h)/2 + .5px);border-radius:0 var(--h) var(--h) 0;transform:translateX(calc(var(--cut)*-1));box-shadow:inset -1px 0 0 var(--ctp-edge),inset 0 1px 0 var(--ctp-hi),inset 0 -1px 0 var(--ctp-edge)}
.ctp-face{position:relative;flex:none;width:2.8em;height:2.8em}
.ctp-ph{position:absolute;inset:0;border-radius:50%;overflow:hidden;background:#1a1b1f;transform:translateZ(0)}
.ctp-face img{display:block;width:100%;height:100%;object-fit:cover;object-position:54% 34%;transform:scale(1.5);transition:transform .55s cubic-bezier(.3,1.25,.4,1)}
.ctp-ring{position:absolute;inset:-.22em;border-radius:50%;border:2px solid var(--ctp-a);opacity:0;transform:scale(.82);transition:transform .5s cubic-bezier(.3,1.4,.4,1),opacity .25s ease}
.ctp-live{position:absolute;right:-.06em;bottom:.02em;width:.72em;height:.72em;border-radius:50%;background:var(--ctp-a);box-shadow:0 0 0 2px var(--ctp-ring-bg,#17181c)}
.ctp-light .ctp-live{--ctp-ring-bg:#f6f7f5}
.ctp-live::after{content:"";position:absolute;inset:0;border-radius:50%;background:var(--ctp-a);animation:ctp-ping 2.2s cubic-bezier(.2,.8,.2,1) infinite}
.ctp-txt{position:relative;display:grid;gap:.18em;padding-right:.5em;white-space:nowrap}
.ctp-txt b{font-size:1em;font-weight:600;letter-spacing:-.015em}
.ctp-txt small{font-size:.8em;color:var(--ctp-mut)}
.ctp-act{position:relative;display:inline-flex;align-items:center;gap:.6em;padding-left:.85em;white-space:nowrap;font-weight:600;font-size:.94em;letter-spacing:-.01em;
  opacity:0;transform:translateX(calc(var(--cut)*-1 + .6em));transition:opacity .16s ease,transform .55s cubic-bezier(.3,1.25,.4,1);pointer-events:none}
.ctp-act::before{content:"";position:absolute;left:0;top:.2em;bottom:.2em;width:1px;background:var(--ctp-sep)}
.ctp-act i{display:grid;place-items:center;width:2.5em;height:2.5em;border-radius:50%;background:var(--ctp-a);color:#0d0e10;transition:transform .35s cubic-bezier(.3,1.4,.5,1)}
.ctp-act svg{width:1.05em;height:1.05em}
/* open: on hover, on keyboard focus, or while it demos itself */
.ctp-pill:hover,.ctp-pill:focus-visible,.ctp-pill.ctp-open{transform:none}
.ctp-pill:hover .ctp-m,.ctp-pill:focus-visible .ctp-m,.ctp-open .ctp-m{transform:none}
.ctp-pill:hover .ctp-r,.ctp-pill:focus-visible .ctp-r,.ctp-open .ctp-r{transform:none}
.ctp-pill:hover .ctp-act,.ctp-pill:focus-visible .ctp-act,.ctp-open .ctp-act{opacity:1;transform:none;transition:opacity .32s ease .12s,transform .55s cubic-bezier(.3,1.25,.4,1);pointer-events:auto}
.ctp-pill:hover .ctp-ring,.ctp-pill:focus-visible .ctp-ring,.ctp-open .ctp-ring{opacity:1;transform:none}
.ctp-pill:hover .ctp-face img,.ctp-pill:focus-visible .ctp-face img,.ctp-open .ctp-face img{transform:scale(1.3)}
.ctp-pill:hover .ctp-act i{transform:translateX(.2em)}
.ctp-pill:active{transform:scale(.97)}
.ctp-toast{display:inline-flex;align-items:center;gap:.5em;height:2.3em;padding:0 .95em 0 .7em;border-radius:999px;font-size:.86em;background:var(--ctp-toast);color:var(--ctp-toast-ink);
  white-space:nowrap;box-shadow:0 8px 20px -8px rgba(0,0,0,.4);opacity:0;transform:translateY(.6em) scale(.96);transition:opacity .25s ease,transform .45s cubic-bezier(.3,1.35,.4,1);pointer-events:none}
.ctp-toast.ctp-show{opacity:1;transform:none}
.ctp-toast svg{width:1.1em;height:1.1em;color:var(--ctp-a);flex:none}
.ctp-light .ctp-toast svg{color:var(--ctp-a)}
.ctp-toast b{font-weight:600}
@keyframes ctp-ping{0%{transform:scale(1);opacity:.75}80%,100%{transform:scale(2.6);opacity:0}}
@media (prefers-reduced-motion:reduce){
  .ctp-pill,.ctp-bg i,.ctp-act,.ctp-ring,.ctp-face img,.ctp-toast{transition:none}
  .ctp-live::after{animation:none}
}
`;

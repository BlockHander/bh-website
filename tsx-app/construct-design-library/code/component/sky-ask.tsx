"use client";
// Construct Design · sky-ask. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=sky-ask

/**
 * SKY ASK
 *
 * A glass question field over a slice of real sky, where the sky is the
 * answer's stage. Ask, and the day turns: the sun comes up in the corner,
 * one band of light crosses the glass, the photograph behind it changes
 * from noon to dusk (and back with the next question), and the answer
 * rises under the field just as the light leaves it. Left alone it asks a
 * question of its own every few seconds. It is a real field: click it,
 * write your own question and press Enter, and the same light answers you.
 *
 * One file, React only. It carries two photographs:
 * /design/components/sky-ask/noon.webp and dusk.webp.
 *
 *   <SkyAsk onAsk={async (q) => (await advisor(q)).short} />
 *
 * Props
 *   noon         the photograph at midday                      "/design/components/sky-ask/noon.webp"
 *   dusk         the photograph at the end of the day          "/design/components/sky-ask/dusk.webp"
 *   start        the sky it opens on, "noon" or "dusk"         "noon"
 *   placeholder  the empty field                               "Ask about your money"
 *   asks         what it asks by itself, with the answers      four of them
 *   onAsk        called with a question sent by hand; return (or
 *                resolve to) a string to show as the answer;
 *                otherwise the next demo answer is shown
 *   pace         how fast the light and the demo run           1
 *   sound        a soft tick when a question is sent by hand   true
 *   autoplay     asks by itself while nobody is in the field;
 *                set false in your app                         true
 *
 * The answer to your own question clears itself after 5 s so the next
 * visitor can try it (remove the timeout in `ask` to keep it).
 * Keyboard: Tab to the field, type, Enter sends. Escape gives it back.
 * Reduced motion: one sky, one finished question and its answer; sending
 * still changes the sky, without the sweep.
 */

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";

type Ask = { q: string; a: string };
type Props = {
  noon?: string;
  dusk?: string;
  start?: "noon" | "dusk";
  placeholder?: string;
  asks?: Ask[];
  onAsk?: (question: string) => string | void | Promise<string | void>;
  pace?: number;
  sound?: boolean;
  autoplay?: boolean;
};

const ASKS: Ask[] = [
  { q: "Can I stop working at 58?", a: "Yes. At 57 and 4 months." },
  { q: "What did the summer cost us?", a: "€6,840, 12% over last year." },
  { q: "Is the flat within reach?", a: "Yes. In six years, at 40." },
  { q: "Where does my pay go?", a: "62% to rent, the loan, two cards." },
];

export default function SkyAsk({
  noon = "/design/components/sky-ask/noon.webp",
  dusk = "/design/components/sky-ask/dusk.webp",
  start = "noon",
  placeholder = "Ask about your money",
  asks = ASKS,
  onAsk,
  pace = 1,
  sound = true,
  autoplay = true,
}: Props) {
  const list = asks.length ? asks : ASKS;
  const first = start === "dusk" ? 1 : 0;
  const root = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const [sky, setSky] = useState(first);
  const [text, setText] = useState(list[0].q);
  const [answer, setAnswer] = useState<string | null>(list[0].a);
  const [sent, setSent] = useState(true);
  const [mine, setMine] = useState(false);
  const [turn, setTurn] = useState(0);
  const live = useRef({ mine: false, sentAt: 0, t0: 0, qi: 0, clear: 0, n: 0 });
  const audio = useRef<AudioContext | null>(null);
  // The demo reads the list through a ref, so an inline `asks` never restarts it.
  const fresh = useRef(list);
  useEffect(() => {
    fresh.current = list;
  });
  useEffect(() => setSky(first), [first]);

  const tick = useCallback(() => {
    if (!sound || document.documentElement.dataset.cdMute === "1") return;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ac = (audio.current ??= new AC());
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(920, ac.currentTime);
      o.frequency.exponentialRampToValueAtTime(560, ac.currentTime + 0.05);
      g.gain.setValueAtTime(0.05, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.055);
      o.connect(g).connect(ac.destination);
      o.start();
      o.stop(ac.currentTime + 0.06);
    } catch {}
  }, [sound]);

  /* ---- the light, and the demo: ask, the day turns, the answer, clear ---- */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const L = live.current;
    const T = 7600;
    let raf = 0, on = false, dead = false, hidden = 0;
    let last = { shown: true, sent: true, ans: true, qi: 0, turned: true };
    let g = 0.9;
    L.t0 = performance.now() - (autoplay ? 3400 : T + 1) / pace;
    const ss = (a: number, b: number, x: number) => {
      const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };
    const frame = (now: number) => {
      raf = 0;
      if (dead) return;
      const list = fresh.current;
      let lt = (now - L.t0) * pace;
      if (L.mine) {
        // The visitor's own question: the light rests while they write and comes up when they send.
        lt = L.sentAt ? Math.min(4600, 1500 + (now - L.sentAt) * pace) : 0;
      } else {
        if (lt >= T) {
          if (autoplay) {
            L.t0 += T / pace;
            L.qi = (L.qi + 1) % list.length;
            lt -= T;
          } else lt = 4200;
        }
        const shown = lt >= 500 && lt < 7100;
        const s = lt >= 1500 && lt < 7100, a = lt >= 2700 && lt < 6700, turned = lt >= 1750;
        if (shown !== last.shown || s !== last.sent || a !== last.ans || L.qi !== last.qi || turned !== last.turned) {
          if (turned && !last.turned) setSky((v) => 1 - v);
          last = { shown, sent: s, ans: a, qi: L.qi, turned };
          setText(shown ? list[L.qi % list.length].q : "");
          setTurn(L.qi);
          setSent(s);
          setAnswer(a ? list[L.qi % list.length].a : null);
        }
      }
      g += (0.22 + 0.78 * ss(1500, 3000, lt) * (1 - ss(4700, 7000, lt)) - g) * 0.12;
      el.style.setProperty("--g", g.toFixed(3));
      el.style.setProperty("--gs", ss(1650, 2900, lt).toFixed(3));
      if (on) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      const was = on;
      on = e.isIntersecting;
      el.classList.toggle("ska-paused", !on);
      if (!on && was) hidden = performance.now();
      if (on && !was) {
        if (hidden) L.t0 += performance.now() - hidden;
        if (!raf) raf = requestAnimationFrame(frame);
      }
    });
    io.observe(el);
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [autoplay, pace]);

  const take = () => {
    const L = live.current;
    if (L.mine) return;
    L.mine = true;
    L.sentAt = 0;
    setMine(true);
    setText("");
    setSent(false);
    setAnswer(null);
  };
  const release = () => {
    const L = live.current;
    clearTimeout(L.clear);
    L.mine = false;
    L.sentAt = 0;
    setMine(false);
    setText("");
    setSent(false);
    setAnswer(null);
    L.qi = (L.qi + 1) % list.length;
    L.t0 = performance.now();
  };
  const ask = async (e: FormEvent) => {
    e.preventDefault();
    const L = live.current;
    const q = text.trim();
    if (!L.mine || !q) {
      field.current?.focus();
      return;
    }
    tick();
    setSent(true);
    setSky((v) => 1 - v); // the day turns
    L.sentAt = performance.now(); // and the light comes up
    const n = ++L.n;
    const waited = new Promise((r) => window.setTimeout(r, 1150));
    let a: string | void = undefined;
    try {
      a = await onAsk?.(q);
    } catch {}
    await waited;
    if (n !== L.n) return;
    setAnswer(typeof a === "string" && a ? a : list[(L.qi + 1) % list.length].a);
    // Demo: it lets go again so the next visitor can try it.
    clearTimeout(L.clear);
    L.clear = window.setTimeout(() => {
      if (n !== L.n) return;
      field.current?.blur();
      release();
    }, 5000);
  };

  return (
    <div ref={root} className="ska-root" data-sky={sky}>
      <style>{css}</style>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="ska-sky ska-noon" src={noon} alt="" draggable={false} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="ska-sky ska-dusk" src={dusk} alt="" draggable={false} />
      <i className="ska-rays" aria-hidden />
      <i className="ska-sun" aria-hidden />
      <form className="ska-bar" data-sent={sent ? "1" : "0"} onSubmit={ask}>
        <input
          ref={field}
          className="ska-in"
          data-turn={turn % 2}
          type="text"
          value={text}
          placeholder={placeholder}
          aria-label={placeholder}
          autoComplete="off"
          spellCheck={false}
          readOnly={!mine}
          onFocus={take}
          onChange={(e) => {
            live.current.n++;
            live.current.sentAt = 0;
            clearTimeout(live.current.clear);
            setSent(false);
            setAnswer(null);
            setText(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.currentTarget.blur();
              release();
            }
          }}
          onBlur={() => {
            if (!text.trim() && live.current.mine) release();
          }}
        />
        <button type="submit" className="ska-send" aria-label="Ask">
          <svg viewBox="0 0 16 16" aria-hidden>
            <path d="M8 13V3.5M4 7.2l4-4 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </button>
      </form>
      <p className="ska-ans" data-on={answer ? "1" : "0"} aria-live="polite">
        <svg viewBox="0 0 24 24" aria-hidden>
          <path d="M4.5 17.5h15M7 12.2 12 7l5 5.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
        <span>{answer ?? " "}</span>
      </p>
    </div>
  );
}

const css = `
.ska-root{--g:.9;--gs:1;box-sizing:border-box;position:relative;width:400px;max-width:100%;height:270px;margin:0;border-radius:24px;overflow:hidden;isolation:isolate;color:#fff;font-family:inherit;line-height:1.3;text-align:left;-webkit-font-smoothing:antialiased;background:#2a63ad;box-shadow:0 30px 60px -30px rgba(6,26,66,.7);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:0 20px}
.ska-root *,.ska-root *::before,.ska-root *::after{box-sizing:border-box}
.ska-paused *,.ska-paused *::before,.ska-paused *::after{animation-play-state:paused!important}
.ska-sky{position:absolute;display:block;left:-12%;top:-8%;width:124%;max-width:none;height:116%;border:0;object-fit:cover;z-index:-3;filter:brightness(calc(.92 + var(--g) * .12)) saturate(1.06);animation:ska-drift 38s ease-in-out -9s infinite alternate;pointer-events:none;transition:opacity 2.4s cubic-bezier(.4,0,.2,1)}
.ska-dusk{opacity:0}
.ska-root[data-sky="1"] .ska-dusk{opacity:1}
@keyframes ska-drift{from{transform:translate3d(4%,-1%,0) scale(1)}to{transform:translate3d(-5%,1.5%,0) scale(1.05)}}
.ska-sun,.ska-rays{position:absolute;display:block;z-index:-2;pointer-events:none;mix-blend-mode:screen}
/* the sun: high in the corner at noon, low on the horizon at dusk; two colours, cross-faded */
.ska-sun{right:-34%;top:-78%;width:96%;aspect-ratio:1;border-radius:50%;opacity:calc(.22 + var(--g) * .78);scale:calc(.78 + var(--g) * .36);transition:translate 2.4s cubic-bezier(.4,0,.2,1)}
.ska-sun::before,.ska-sun::after{content:"";position:absolute;inset:0;border-radius:50%;transition:opacity 2.4s ease}
.ska-sun::before{background:radial-gradient(closest-side,#fffdf6,rgba(255,236,190,.6) 22%,rgba(255,224,170,.18) 48%,transparent 72%)}
.ska-sun::after{background:radial-gradient(closest-side,#fff3d6,rgba(255,176,92,.7) 20%,rgba(255,120,70,.24) 46%,transparent 72%);opacity:0}
.ska-root[data-sky="1"] .ska-sun{translate:2% 66%}
.ska-root[data-sky="1"] .ska-sun::before{opacity:0}
.ska-root[data-sky="1"] .ska-sun::after{opacity:1}
.ska-rays{inset:-30%;background:conic-gradient(from 198deg at 84% 20%,transparent 0deg,rgba(255,244,222,.3) 9deg,transparent 18deg,rgba(255,244,222,.16) 27deg,transparent 34deg,rgba(255,244,222,.32) 44deg,transparent 56deg,rgba(255,244,222,.2) 66deg,transparent 80deg);-webkit-mask-image:radial-gradient(circle at 84% 20%,#000,rgba(0,0,0,.5) 34%,transparent 64%);mask-image:radial-gradient(circle at 84% 20%,#000,rgba(0,0,0,.5) 34%,transparent 64%);opacity:calc((var(--g) - .22) * 1.3);transform-origin:84% 20%;transform:rotate(calc(var(--g) * -6deg));filter:blur(4px);transition:translate 2.4s cubic-bezier(.4,0,.2,1)}
.ska-root[data-sky="1"] .ska-rays{translate:0 46%}
.ska-bar{position:relative;display:flex;align-items:center;width:100%;height:60px;margin:0;padding:0 7px 0 24px;border-radius:30px;background:rgba(255,255,255,.17);border:1px solid rgba(255,255,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.42),inset 0 -10px 20px rgba(255,255,255,.05),0 20px 44px -20px rgba(4,22,60,.65);-webkit-backdrop-filter:blur(16px) saturate(1.35);backdrop-filter:blur(16px) saturate(1.35);overflow:hidden;transition:background-color .3s,border-color .3s}
.ska-bar:focus-within{background:rgba(255,255,255,.24);border-color:rgba(255,255,255,.6)}
/* the band of light that crosses the glass as the day turns */
.ska-bar::after{content:"";position:absolute;inset:0;background:linear-gradient(102deg,transparent 30%,rgba(255,250,236,.62) 50%,transparent 70%);transform:translateX(calc(-110% + var(--gs) * 220%));pointer-events:none}
.ska-in{flex:1;min-width:0;height:100%;background:none;border:0;border-radius:0;outline:none;padding:0;margin:0;font:inherit;font-size:16.5px;line-height:1.3;letter-spacing:-.01em;color:#fff;caret-color:#fff;-webkit-appearance:none;appearance:none}
.ska-in::placeholder{color:rgba(255,255,255,.6);opacity:1}
.ska-in:read-only{cursor:text}
.ska-in[data-turn="0"]:read-only{animation:ska-say-a .5s cubic-bezier(.2,.8,.2,1)}
.ska-in[data-turn="1"]:read-only{animation:ska-say-b .5s cubic-bezier(.2,.8,.2,1)}
@keyframes ska-say-a{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}
@keyframes ska-say-b{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}
.ska-send{position:relative;z-index:1;flex:none;width:46px;height:46px;margin:0;border-radius:50%;display:grid;place-items:center;font:inherit;padding:0;cursor:pointer;color:#fff;background:rgba(255,255,255,.3);border:1px solid rgba(255,255,255,.3);transition:scale .2s cubic-bezier(.3,1.4,.5,1),background-color .3s,color .3s;-webkit-tap-highlight-color:transparent;-webkit-appearance:none;appearance:none}
.ska-send svg{width:18px;height:18px;display:block}
.ska-send:active{scale:.9}
.ska-send:focus-visible{outline:2px solid #fff;outline-offset:2px}
.ska-bar[data-sent="1"] .ska-send{background:#fff;color:#12406e;animation:ska-press .5s cubic-bezier(.3,1.4,.5,1)}
@keyframes ska-press{0%{scale:1}35%{scale:.84}100%{scale:1}}
.ska-ans{margin:0;display:flex;align-items:center;gap:8px;height:36px;max-width:100%;padding:0 14px 0 10px;border-radius:18px;font-size:13.5px;font-weight:500;line-height:1.3;background:rgba(10,30,60,.44);border:1px solid rgba(255,255,255,.2);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);transition:opacity .45s,translate .7s cubic-bezier(.2,.9,.2,1),scale .7s cubic-bezier(.2,.9,.2,1)}
.ska-ans span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ska-ans svg{flex:none;display:block;width:16px;height:16px;color:#bfe6ff}
.ska-ans[data-on="0"]{opacity:0;translate:0 -10px;scale:.96}
@media (prefers-reduced-motion:reduce){
  .ska-root *,.ska-root *::before,.ska-root *::after{animation:none!important;transition:none!important}
}
`;

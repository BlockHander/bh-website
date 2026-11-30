"use client";
// Construct Design · tab-bar. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=tab-bar

/**
 * TAB BAR
 *
 * The bottom of a phone: five tabs on a dark glass bar, with the page showing
 * through it. Choose a tab and its line icon fills and lands with a small
 * spring, its label brightens, and the page behind slides away for the next
 * one. A dot pops onto Inbox when something arrives and clears the moment you
 * open it.
 *
 *   <TabBar />
 *   <TabBar start={1} accent="#c6f432" labels={false} onChange={(i, name) => go(name)} />
 *
 * Props
 *   start      the tab it opens on (0 – 4)                    0
 *   accent     the colour of the dot                          "#ff453a"
 *   labels     show the words under the icons                 true
 *   avatar     the face on the last tab ("" for a monogram)   "/design/components/tab-bar/me.webp"
 *   monogram   the letter used when there is no face          "T"
 *   autoplay   show itself when left alone                    true
 *   sound      a tick when a tab is chosen                    true
 *   onChange   (index: number, name: string) => void
 *
 * Keyboard: Tab to the bar, ← → move between tabs (Home / End jump to the
 * ends). Reduced motion: the tabs change without the spring and the slide.
 * DEMO: left alone, a dot arrives, Inbox opens and clears it, and it goes back
 * Home, in silence; it stops for six seconds after a real press. Pass
 * autoplay={false} in a real product, and set the dot from your own data.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent } from "react";

type Props = {
  start?: number;
  accent?: string;
  labels?: boolean;
  avatar?: string;
  monogram?: string;
  autoplay?: boolean;
  sound?: boolean;
  onChange?: (index: number, name: string) => void;
};

const TABS = ["Home", "Discover", "Chats", "Inbox", "Profile"];
const INBOX = 3;
// [outline and fill share one path; a second sub-path is cut out of the fill (the door, the needle)]
const ICONS: [string, string][] = [
  ["M4.2 11.6 13 4.3l8.8 7.3v8.6a1.6 1.6 0 0 1-1.6 1.6H5.8a1.6 1.6 0 0 1-1.6-1.6v-8.6Z", "M10.6 21.8v-5.2a2.4 2.4 0 0 1 4.8 0v5.2Z"],
  ["M13 4a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z", "M16.9 9.1 15 15l-5.9 1.9L11 11l5.9-1.9Z"],
  ["M13 4.4c-5 0-9 3.5-9 7.9 0 2.3 1.1 4.3 2.8 5.8l-.9 3.6 4-1.8c1 .2 2 .4 3.1.4 5 0 9-3.5 9-7.9s-4-8-9-8Z", ""],
  ["M13 3.9a6.1 6.1 0 0 0-6.1 6.1v3.6l-1.7 3.2c-.3.7.1 1.4.9 1.4h13.8c.8 0 1.2-.7.9-1.4l-1.7-3.2V10A6.1 6.1 0 0 0 13 3.9Z", ""],
];

export default function TabBar({
  start = 0,
  accent = "#ff453a",
  labels = true,
  avatar = "/design/components/tab-bar/me.webp",
  monogram = "T",
  autoplay = true,
  sound = true,
  onChange,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const first = Math.max(0, Math.min(TABS.length - 1, Math.round(start)));
  const [tab, setTab] = useState(first);
  const [prev, setPrev] = useState(-1); // the page that is leaving
  const [turn, setTurn] = useState(0); // counts changes, so a page's entrance restarts
  const [hop, setHop] = useState(-1);
  const [dot, setDot] = useState(false);
  const lastTouch = useRef(-1e9);
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close(), []);
  const cur = useRef(first);
  useEffect(() => {
    cur.current = first;
    setTab(first);
  }, [first]);

  const tick = useCallback(() => {
    if (!sound || document.documentElement.dataset.cdMute === "1") return;
    if (!ctx.current) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      ctx.current = new AC();
    }
    const ac = ctx.current;
    if (ac.state === "suspended") void ac.resume();
    const t0 = ac.currentTime;
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.035, t0 + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.03);
    g.connect(ac.destination);
    const o = ac.createOscillator();
    o.type = "triangle";
    o.frequency.setValueAtTime(640, t0);
    o.frequency.exponentialRampToValueAtTime(520, t0 + 0.03);
    o.connect(g);
    o.start(t0);
    o.stop(t0 + 0.04);
  }, [sound]);

  const pick = useCallback(
    (i: number, real: boolean) => {
      if (real) {
        lastTouch.current = performance.now();
        tick();
      }
      setHop(i);
      if (i === INBOX) setDot(false);
      if (cur.current === i) return;
      setPrev(cur.current);
      setTurn((t) => t + 1);
      cur.current = i;
      setTab(i);
      if (real) onChange?.(i, TABS[i]);
    },
    [onChange, tick]
  );

  // DEMO: left alone and on screen, a dot arrives, Inbox opens and clears it, then back to the first tab.
  useEffect(() => {
    if (!autoplay) return;
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = false, n = 0;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    const id = setInterval(() => {
      if (!seen || performance.now() - lastTouch.current < 6000) {
        n = 0;
        return;
      }
      n++;
      if (n === 5) setDot(true); // 2.5 s in: something arrives
      if (n === 10) pick(INBOX, false); // 2.5 s later: open it
      if (n === 16) pick(first, false); // 3 s later: home again
      if (n >= 18) n = 0;
    }, 500);
    return () => {
      io.disconnect();
      clearInterval(id);
    };
  }, [autoplay, first, pick]);

  const onKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    const n = e.key === "ArrowRight" ? (tab + 1) % TABS.length : e.key === "ArrowLeft" ? (tab + TABS.length - 1) % TABS.length : e.key === "Home" ? 0 : e.key === "End" ? TABS.length - 1 : -1;
    if (n < 0) return;
    e.preventDefault();
    pick(n, true);
    (e.currentTarget.children[n] as HTMLElement | undefined)?.focus();
  };

  return (
    <div ref={root} className="tb" data-labels={labels} style={{ "--tb-accent": accent } as CSSProperties} onPointerDownCapture={() => (lastTouch.current = performance.now())}>
      <style>{css}</style>
      {/* the page under the bar: one card per tab, so you can see the glass and the change */}
      {prev >= 0 ? <span key={`out-${turn}`} className="tb-page tb-out" data-page={prev} aria-hidden onAnimationEnd={() => setPrev(-1)} /> : null}
      <span key={`in-${turn}`} className="tb-page" data-page={tab} data-in={turn > 0 || undefined} aria-hidden />

      <div className="tb-wrap">
        <div className="tb-bar" role="tablist" aria-label="Sections" onKeyDown={onKey}>
          {TABS.map((label, i) => (
            <button key={label} type="button" role="tab" aria-selected={tab === i} aria-label={labels ? undefined : label} tabIndex={tab === i ? 0 : -1} className="tb-tab" data-on={tab === i} data-hop={hop === i || undefined} onClick={() => pick(i, true)} onAnimationEnd={() => setHop(-1)}>
              <span className="tb-ico">
                {i < 4 ? (
                  <svg viewBox="0 0 26 26" width="26" height="26" aria-hidden>
                    <path className="tb-ico-fill" fillRule="evenodd" d={`${ICONS[i][0]} ${ICONS[i][1]}`} />
                    <path className="tb-ico-line" d={`${ICONS[i][0]} ${ICONS[i][1]}`} />
                    {i === INBOX ? <path className="tb-ico-line" d="M10.6 20.9a2.5 2.5 0 0 0 4.8 0" /> : null}
                  </svg>
                ) : avatar ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="tb-me" src={avatar} alt="" draggable={false} />
                ) : (
                  <span className="tb-me tb-mono">{monogram}</span>
                )}
                {i === INBOX ? <i className="tb-dot" data-on={dot} role={dot ? "status" : undefined} aria-label={dot ? "1 new" : undefined} /> : null}
              </span>
              {labels ? <span className="tb-lab">{label}</span> : null}
            </button>
          ))}
        </div>
        <span className="tb-homebar" aria-hidden />
      </div>
    </div>
  );
}

const GRAIN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .6 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>")`;

const css = `
.tb {
  --tb-accent: #ff453a; --tb-spring: cubic-bezier(.3,1.4,.5,1); --tb-out: cubic-bezier(.2,.9,.3,1);
  position: relative; width: 372px; height: 232px; overflow: hidden; isolation: isolate; border-radius: 0 0 52px 52px;
  color: #fff; font-family: inherit; -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
  background:
    radial-gradient(120% 90% at -12% 60%, rgba(128,74,40,.36), transparent 62%),
    #0d0e10;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.1);
  /* the phone fades in from above: this is only its bottom */
  -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 34%); mask-image: linear-gradient(180deg, transparent 0, #000 34%);
}
:where(.tb) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.tb button:focus-visible { outline: 2px solid #fff; outline-offset: -3px; border-radius: 14px; }

/* the page: a feed card running down under the bar */
.tb-page { position: absolute; left: 17px; right: 17px; top: 36px; bottom: -40px; border-radius: 40px; overflow: hidden; background-size: 180% 180%; animation: tb-drift 9s ease-in-out infinite alternate; }
.tb-page::after { content: ""; position: absolute; inset: 0; background: ${GRAIN}; mix-blend-mode: overlay; opacity: .34; }
.tb-page[data-page="0"] { background-image: linear-gradient(152deg, #f5b250 0%, #2a6c8d 20%, #153f66 34%, #2f7091 46%, #a37f83 58%, #dd6a4e 70%, #ee7a2b 84%, #f39c39 100%); }
.tb-page[data-page="1"] { background-image: linear-gradient(152deg, #d9d49b 0%, #a9b85c 18%, #5d8a4a 36%, #1f4a3a 52%, #12322c 64%, #2f6a4c 78%, #c4c97e 100%); }
.tb-page[data-page="2"] { background-image: linear-gradient(152deg, #f5aa80 0%, #ee7459 17%, #c9486a 34%, #6d2a55 50%, #391a40 63%, #7c3561 76%, #e98a70 100%); }
.tb-page[data-page="3"] { background-image: linear-gradient(152deg, #c8d2d8 0%, #7f9bb0 20%, #3d5f80 40%, #1c2f4a 58%, #33506e 74%, #9fb3bf 100%); }
.tb-page[data-page="4"] { background-image: linear-gradient(152deg, #e9dcc0 0%, #cfa56a 22%, #8a5a3a 44%, #3c2a24 60%, #7a5038 76%, #e2c493 100%); }
@keyframes tb-drift { from { background-position: 0% 0%; } to { background-position: 100% 100%; } }
.tb-page[data-in] { animation: tb-drift 9s ease-in-out infinite alternate, tb-in .6s var(--tb-out) backwards; }
.tb-out { animation: tb-drift 9s ease-in-out infinite alternate, tb-leave .34s ease-in forwards; }
@keyframes tb-in { from { transform: translateY(96px) scale(.96); opacity: 0; } }
@keyframes tb-leave { to { transform: translateY(-22px) scale(.97); opacity: 0; } }

/* the bar */
.tb-wrap { position: absolute; inset: auto 0 0; height: 92px; z-index: 2; background: rgba(17,18,20,.8); -webkit-backdrop-filter: blur(26px) saturate(1.25); backdrop-filter: blur(26px) saturate(1.25); box-shadow: inset 0 .5px 0 rgba(255,255,255,.1); }
.tb[data-labels="false"] .tb-wrap { height: 80px; }
.tb-bar { display: flex; height: 58px; padding: 0 6px; }
.tb-tab { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; padding-top: 9px; color: rgba(235,235,245,.55); transition: color .2s; }
.tb[data-labels="false"] .tb-tab { padding-top: 12px; }
.tb-tab[data-on="true"] { color: #fff; }
.tb-ico { position: relative; width: 26px; height: 26px; display: block; }
.tb-ico svg { display: block; overflow: visible; }
.tb-ico-line { fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linejoin: round; stroke-linecap: round; }
.tb-ico-fill { fill: currentColor; opacity: 0; transition: opacity .16s; }
.tb-tab[data-on="true"] .tb-ico-fill { opacity: 1; }
.tb-tab[data-on="true"] .tb-ico-line { stroke-width: 1.2; }
.tb-tab[data-hop] .tb-ico { animation: tb-pop .5s var(--tb-spring); }
@keyframes tb-pop { 0% { transform: scale(.72); } 100% { transform: none; } }
.tb-tab:active .tb-ico { transform: scale(.9); transition: transform .12s; }
.tb-me { display: block; width: 26px; height: 26px; border-radius: 50%; object-fit: cover; opacity: .8; box-shadow: 0 0 0 0 #fff; transition: box-shadow .3s var(--tb-spring), opacity .2s; }
.tb-mono { display: grid; place-items: center; background: rgba(255,255,255,.22); font-size: 13px; font-weight: 600; line-height: 1; }
.tb-tab[data-on="true"] .tb-me { opacity: 1; box-shadow: 0 0 0 1.5px #17181a, 0 0 0 3px #fff; }
.tb-lab { font-size: 11px; line-height: 13px; font-weight: 500; letter-spacing: .01em; }
.tb-dot { position: absolute; right: 1px; top: 0; width: 9px; height: 9px; border-radius: 50%; background: var(--tb-accent); box-shadow: 0 0 0 2px #17181a; transform: scale(0); transition: transform .18s ease-in; }
.tb-dot[data-on="true"] { transform: none; animation: tb-dot .56s var(--tb-spring); }
@keyframes tb-dot { 0% { transform: scale(0); } 55% { transform: scale(1.35); } 100% { transform: none; } }
.tb-homebar { position: absolute; left: 50%; bottom: 8px; width: 138px; height: 5px; margin-left: -69px; border-radius: 3px; background: #fff; }

@media (prefers-reduced-motion: reduce) { .tb, .tb * { animation: none !important; transition: none !important; } }
`;

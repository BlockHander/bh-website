"use client";
// Construct Design · sleeve. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=sleeve

/**
 * SLEEVE · iPhone app screen (Music)
 *
 * A record collector's player. The record you are playing sits half out of
 * its painted sleeve, spinning at 33⅓, and a brass tonearm rides the groove:
 * it starts at the outer edge of the side and creeps inward as the side plays,
 * the way a real one does. Under it, the side as a ribbon of its four tracks
 * (tap one to drop the needle there), and the crate: a shelf of sleeves you
 * swipe through.
 *
 * Tap the tonearm or the brass button to lift or drop the needle (the record
 * slows to a stop, the arm swings off). Tap a sleeve on the shelf and the
 * record goes back into its sleeve, the new sleeve slides in, and its record
 * comes out and starts to play.
 *
 * One file, React only. Big Shoulders Display comes from Google Fonts.
 *
 *   <Sleeve />
 *   <Sleeve brass="#c9c1b4" covers={["/a.webp", "/b.webp", "/c.webp"]} />
 *
 * Props
 *   covers    the three painted sleeves (the other three are drawn in CSS)
 *             ["/design/apps/sleeve/cover-c.webp", ".../cover-a.webp", ".../cover-b.webp"]
 *   brass     the metal of the arm and the one accent             "#d6a35c"
 *   autoplay  drop the needle a moment after it appears          true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: every control is a button; the shelf scrolls with Tab/arrows.
 * Reduced motion: no spin, no slides; the arm and the sleeves just change.
 */

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  covers?: string[];
  brass?: string;
  autoplay?: boolean;
};

type LP = {
  title: string;
  artist: string;
  year: number;
  side: string;
  label: string; // the centre label's colour
  paint?: string; // a drawn sleeve (CSS background) when there is no picture
  tracks: [string, number][];
};

const RECORDS: LP[] = [
  { title: "Low Tide Hymns", artist: "Maren Oduya", year: 1974, side: "B", label: "#2f7a70", tracks: [["Salt Lines", 252], ["Undertow", 307], ["Glass Harbour", 228], ["Last Ferry Home", 381]] },
  { title: "Horizon Studies", artist: "Ada Venn Quartet", year: 1968, side: "A", label: "#24389c", tracks: [["First Light", 362], ["Meridian", 285], ["Cobalt", 330], ["Long Exposure", 250]] },
  { title: "Saffron Hours", artist: "Teodor Malik Trio", year: 1962, side: "A", label: "#d99a17", tracks: [["Dust Road", 238], ["Saffron", 432], ["Red Sun, Late", 305], ["Kiln", 220]] },
  {
    title: "Signal Path", artist: "Jun Ito Ensemble", year: 1979, side: "A", label: "#c2412d",
    paint: "radial-gradient(circle at 34% 62%, #c2412d 0 9%, transparent 9.5%), repeating-radial-gradient(circle at 34% 62%, transparent 0 7%, #c2412d 7% 9.5%, transparent 9.5% 14%), #e8dfcf",
    tracks: [["Carrier", 274], ["Static Garden", 341], ["Relay", 199], ["Return Path", 412]],
  },
  {
    title: "Black Meridian", artist: "Oskar Lind", year: 1966, side: "B", label: "#e9e2d6",
    paint: "linear-gradient(118deg, transparent 0 46%, #ece5d8 46% 58%, transparent 58%), linear-gradient(118deg, transparent 0 63%, #b23a26 63% 65.5%, transparent 65.5%), #121110",
    tracks: [["Nocturne for Rail", 296], ["Meridian", 318], ["Coal Light", 247], ["After Hours", 365]],
  },
  {
    title: "Two Rooms", artist: "Halle & Brook", year: 1971, side: "A", label: "#1f4d3a",
    paint: "radial-gradient(circle at 70% 50%, #f2d9cf 0 13%, transparent 13.5%), linear-gradient(180deg, #1f4d3a 0 50%, #e5b2a5 50%)",
    tracks: [["The Upstairs Room", 263], ["Hallway", 188], ["Two Rooms", 402], ["Door Ajar", 276]],
  },
];

const sideLen = (r: LP) => r.tracks.reduce((s, [, d]) => s + d, 0);
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function Sleeve({
  covers = ["/design/apps/sleeve/cover-c.webp", "/design/apps/sleeve/cover-a.webp", "/design/apps/sleeve/cover-b.webp"],
  brass = "#d6a35c",
  autoplay = true,
}: Props) {
  const [idx, setIdx] = useState(0);
  const [pos, setPos] = useState(252 + 134); // seconds into the side: track 2, 2:14
  const [playing, setPlaying] = useState(false);
  const [out, setOut] = useState(true); // the record is out of its sleeve
  const [tab, setTab] = useState(0);
  const timers = useRef<number[]>([]);
  const rec = RECORDS[idx];
  const len = sideLen(rec);

  const art = (i: number): CSSProperties =>
    RECORDS[i].paint ? { background: RECORDS[i].paint } : { backgroundImage: `url("${covers[i] ?? ""}")` };

  // Drop the needle a moment after the screen appears. Switched to "lifted" later, the arm lifts at once.
  const started = useRef(false);
  useEffect(() => {
    const later = started.current;
    started.current = true;
    if (!autoplay) {
      if (later) setPlaying(false);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setPlaying(true), later ? 200 : 700);
    return () => clearTimeout(t);
  }, [autoplay]);

  // The side plays in real time while the needle is down.
  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => setPos((p) => (p + 0.25 >= len ? 0 : p + 0.25)), 250);
    return () => clearInterval(t);
  }, [playing, len]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Change record: lift the arm, slide the record home, swap sleeves, slide it out, drop the needle.
  const load = (i: number) => {
    if (i === idx) return;
    timers.current.forEach(clearTimeout);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const at = (ms: number, f: () => void) => timers.current.push(window.setTimeout(f, still ? 0 : ms));
    setPlaying(false);
    at(260, () => setOut(false));
    at(760, () => {
      setIdx(i);
      setPos(0);
    });
    at(1060, () => setOut(true));
    at(1560, () => setPlaying(true));
  };

  // Where the needle is: track, time into it.
  let t = 0;
  let cur = 0;
  while (cur < rec.tracks.length - 1 && pos >= t + rec.tracks[cur][1]) t += rec.tracks[cur++][1];
  const into = pos - t;
  const angle = playing ? 4 + (pos / len) * 14 : -9;

  return (
    <div className="sl-root" style={{ "--sl-brass": brass, "--sl-label": rec.label } as CSSProperties}>
      <style>{css}</style>
      <StatusBar />

      <header className="sl-bar">
        <p className="sl-where">
          Now spinning <span>· Side {rec.side}</span>
        </p>
        <button type="button" className="sl-glass sl-round" aria-label="Queue">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M4 7h16M4 12h16M4 17h10" />
          </svg>
        </button>
      </header>

      <section className="sl-deck" data-playing={playing} data-out={out}>
        <div className="sl-disc" aria-hidden>
          <div className="sl-vinyl">
            <div className="sl-label">
              <span>Side {rec.side}</span>
              <i />
              <span>33⅓ rpm</span>
            </div>
          </div>
          <div className="sl-sheen" />
        </div>
        <div className="sl-cover" style={art(idx)} role="img" aria-label={`${rec.title} by ${rec.artist}, sleeve`} />
        <svg className="sl-arm" viewBox="0 0 393 340" aria-hidden>
          <circle cx="372" cy="140" r="16" className="sl-base" />
          <g className="sl-swing" style={{ transform: `rotate(${angle}deg)` }}>
            <rect x="366" y="110" width="12" height="18" rx="3" className="sl-weight" />
            <path d="M372 128 L372 220 Q372 228 367 234" className="sl-tube" />
            <path d="M364 230 l9 4 -4 15 -9 -4 Z" className="sl-head" />
          </g>
          <circle cx="372" cy="140" r="6" className="sl-pivot" />
        </svg>
        <button
          type="button"
          className="sl-armhit"
          aria-label={playing ? "Lift the needle" : "Drop the needle"}
          onClick={() => setPlaying((p) => !p)}
        />
      </section>

      <section className="sl-info" aria-live="polite">
        <p className="sl-kick">
          Track {cur + 1} of {rec.tracks.length}
        </p>
        <h1 className="sl-title">{rec.tracks[cur][0]}</h1>
        <p className="sl-by">
          {rec.title} · {rec.artist}, {rec.year}
        </p>
      </section>

      <section className="sl-side">
        <div className="sl-ribbon">
          <div className="sl-segs">
            {rec.tracks.map(([name, d], i) => {
              const start = rec.tracks.slice(0, i).reduce((s, [, x]) => s + x, 0);
              const f = Math.max(0, Math.min(1, (pos - start) / d));
              return (
                <button
                  key={name}
                  type="button"
                  className="sl-seg"
                  data-cur={i === cur}
                  style={{ flexGrow: d }}
                  aria-label={`Play ${name}`}
                  onClick={() => {
                    setPos(start);
                    setPlaying(true);
                  }}
                >
                  <i style={{ transform: `scaleX(${f})` }} />
                </button>
              );
            })}
          </div>
          <div className="sl-times">
            <span>{mmss(into)}</span>
            <span>−{mmss(rec.tracks[cur][1] - into)}</span>
          </div>
        </div>
        <button type="button" className="sl-play" aria-label={playing ? "Lift the needle" : "Drop the needle"} onClick={() => setPlaying((p) => !p)}>
          {playing ? (
            <svg viewBox="0 0 24 24" aria-hidden>
              <rect x="6.5" y="5" width="4" height="14" rx="1.2" />
              <rect x="13.5" y="5" width="4" height="14" rx="1.2" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M8 5.3v13.4a.8.8 0 0 0 1.2.7l10.6-6.7a.8.8 0 0 0 0-1.4L9.2 4.6A.8.8 0 0 0 8 5.3Z" />
            </svg>
          )}
        </button>
      </section>

      <section className="sl-crate">
        <div className="sl-crate-head">
          <h2>From the crate</h2>
          <span>412 records</span>
        </div>
        <ul className="sl-shelf">
          {RECORDS.map((r, i) => (
            <li key={r.title}>
              <button type="button" className="sl-pick" aria-pressed={i === idx} onClick={() => load(i)}>
                <span className="sl-thumb" style={art(i)} />
                <span className="sl-pick-t">{r.title}</span>
                <span className="sl-pick-a">{r.artist}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <nav className="sl-tabs" aria-label="Tabs">
        <div className="sl-glass sl-tabbar" role="tablist">
          {["Spin", "Crate", "Wants"].map((name, i) => (
            <button key={name} type="button" role="tab" aria-selected={tab === i} className="sl-tab" onClick={() => setTab(i)}>
              <TabIcon i={i} />
              <span>{name}</span>
            </button>
          ))}
        </div>
        <button type="button" className="sl-glass sl-search" aria-label="Search the crate">
          <svg viewBox="0 0 24 24" aria-hidden>
            <circle cx="10.8" cy="10.8" r="6.3" />
            <path d="m15.6 15.6 4.4 4.4" />
          </svg>
        </button>
      </nav>
      <div className="sl-home" aria-hidden />
    </div>
  );
}

function TabIcon({ i }: { i: number }) {
  if (i === 0)
    return (
      <svg viewBox="0 0 24 24" aria-hidden>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="2.6" />
      </svg>
    );
  if (i === 1)
    return (
      <svg viewBox="0 0 24 24" aria-hidden>
        <path d="M4 9.5h16v10H4zM6.5 9.5V5.5M10 9.5V4.5M13.5 9.5V5M17 9.5V6" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z" />
    </svg>
  );
}

function StatusBar() {
  return (
    <div className="sl-status" aria-hidden>
      <span className="sl-time">9:41</span>
      <span className="sl-sys">
        <svg viewBox="0 0 19 12" width="19" height="12">
          <rect x="0" y="7.5" width="3.2" height="4.5" rx="1" />
          <rect x="5.1" y="5.2" width="3.2" height="6.8" rx="1" />
          <rect x="10.2" y="2.7" width="3.2" height="9.3" rx="1" />
          <rect x="15.3" y="0" width="3.2" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 17 12" width="17" height="12">
          <path d="M8.5 2.3c2.4 0 4.6.9 6.3 2.5l1.2-1.2C14 1.6 11.4.5 8.5.5S3 1.6 1 3.6l1.2 1.2C3.9 3.2 6.1 2.3 8.5 2.3Z" />
          <path d="M8.5 5.9c1.4 0 2.7.5 3.7 1.4l1.2-1.2C12.1 4.8 10.4 4.1 8.5 4.1s-3.6.7-4.9 2l1.2 1.2c1-.9 2.3-1.4 3.7-1.4Z" />
          <path d="M8.5 9.4c.5 0 1 .2 1.3.5L8.5 11.3 7.2 9.9c.3-.3.8-.5 1.3-.5Z" />
        </svg>
        <svg viewBox="0 0 28 13" width="28" height="13">
          <rect x=".5" y=".5" width="24" height="12" rx="3.8" fill="none" stroke="currentColor" strokeOpacity=".4" />
          <rect x="2" y="2" width="12" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800&display=swap');

.sl-root {
  --sl-ground: #16110e;
  --sl-ink: #f3eadf;
  --sl-ink2: rgba(243,234,223,.66);
  --sl-ink3: rgba(243,234,223,.5);
  --sl-spring: cubic-bezier(.3,1.25,.45,1);
  position: relative; overflow: hidden; width: 393px; height: 852px;
  background: radial-gradient(120% 60% at 30% 18%, #2a1f18 0%, var(--sl-ground) 62%); color: var(--sl-ink);
  font-family: -apple-system, "SF Pro Text", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}
:where(.sl-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.sl-root button:focus-visible { outline: 2px solid var(--sl-brass); outline-offset: 3px; border-radius: 12px; }
.sl-root p, .sl-root h1, .sl-root h2, .sl-root ul { margin: 0; padding: 0; list-style: none; }

.sl-status {
  position: absolute; inset: 0 0 auto; height: 54px; z-index: 5; color: #fff;
  display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none;
}
.sl-time { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.sl-sys { display: flex; gap: 6px; align-items: center; }
.sl-sys svg { fill: currentColor; display: block; }

.sl-glass {
  background: rgba(46,38,32,.5);
  -webkit-backdrop-filter: blur(20px) saturate(1.4); backdrop-filter: blur(20px) saturate(1.4);
  box-shadow: inset 0 1px 0 rgba(255,240,220,.14), inset 0 0 0 .5px rgba(255,240,220,.12), 0 12px 30px -14px rgba(0,0,0,.7);
}
.sl-bar { position: absolute; top: 56px; left: 20px; right: 16px; height: 48px; display: flex; align-items: center; justify-content: space-between; }
.sl-where { font-size: 17px; font-weight: 600; letter-spacing: -.01em; }
.sl-where span { color: var(--sl-ink3); font-weight: 400; }
.sl-round { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; transition: transform .25s var(--sl-spring); }
.sl-round:active, .sl-search:active { transform: scale(.94); }
.sl-round svg, .sl-search svg, .sl-tab svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }

/* The deck: sleeve 210×210 at (18, 116); the record (224) half out of it. */
.sl-deck { position: absolute; left: 0; top: 0; width: 393px; height: 340px; }
.sl-cover {
  position: absolute; left: 18px; top: 116px; width: 210px; height: 210px; border-radius: 3px;
  background-size: cover; background-position: center;
  box-shadow: inset -7px 0 10px -6px rgba(0,0,0,.45), inset 0 0 0 .5px rgba(255,255,255,.12), 0 1px 0 rgba(255,255,255,.06), 0 26px 40px -18px rgba(0,0,0,.85), 0 8px 14px -8px rgba(0,0,0,.6);
  transition: opacity .3s ease;
}
.sl-disc {
  position: absolute; left: 158px; top: 109px; width: 224px; height: 224px; border-radius: 50%;
  transition: transform .5s cubic-bezier(.25,.9,.3,1);
  filter: drop-shadow(0 18px 22px rgba(0,0,0,.6));
}
.sl-deck[data-out="false"] .sl-disc { transform: translateX(-140px); transition-duration: .45s; transition-timing-function: cubic-bezier(.5,0,.75,.3); }
.sl-vinyl {
  position: absolute; inset: 0; border-radius: 50%;
  background:
    radial-gradient(circle, transparent 0 39px, rgba(0,0,0,.9) 39px 41px, transparent 41px 46px, rgba(255,255,255,.05) 46px 47px, transparent 47px),
    radial-gradient(circle, transparent 0 74px, rgba(0,0,0,.65) 74px 76px, transparent 76px 78px),
    radial-gradient(circle, transparent 0 96px, rgba(0,0,0,.65) 96px 98px, transparent 98px),
    repeating-radial-gradient(circle, #121212 0 1px, #1c1c1c 1px 2px, #0e0e0e 2px 3px),
    #111;
  box-shadow: inset 0 0 0 1.5px #050505, inset 0 0 0 4px #1a1a1a;
  animation: sl-spin 1.8s linear infinite; animation-play-state: paused;
}
.sl-deck[data-playing="true"] .sl-vinyl { animation-play-state: running; }
@keyframes sl-spin { to { transform: rotate(360deg); } }
.sl-label {
  position: absolute; left: 50%; top: 50%; width: 76px; height: 76px; margin: -38px 0 0 -38px; border-radius: 50%;
  background: radial-gradient(circle, rgba(255,255,255,.1), transparent 70%), var(--sl-label);
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px;
  color: rgba(255,255,255,.88); transition: background-color .4s;
  box-shadow: inset 0 0 0 1px rgba(0,0,0,.18);
}
.sl-label span { font-size: 7px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; line-height: 1; }
.sl-label i { width: 7px; height: 7px; border-radius: 50%; background: #0c0a09; box-shadow: inset 0 1px 1px rgba(255,255,255,.25); }
.sl-sheen {
  position: absolute; inset: 0; border-radius: 50%; pointer-events: none;
  background: conic-gradient(from 20deg, transparent 0 6%, rgba(255,255,255,.13) 11%, transparent 17% 50%, rgba(255,255,255,.09) 60%, transparent 67%);
  -webkit-mask: radial-gradient(circle, transparent 0 38px, #000 40px); mask: radial-gradient(circle, transparent 0 38px, #000 40px);
}

.sl-arm { position: absolute; left: 0; top: 0; width: 393px; height: 340px; overflow: visible; pointer-events: none; }
.sl-swing { transform-box: view-box; transform-origin: 372px 140px; transition: transform .7s cubic-bezier(.3,1.15,.5,1); }
.sl-deck[data-playing="true"] .sl-swing { transition-delay: .12s; }
.sl-base { fill: #241c16; stroke: rgba(255,240,220,.12); }
.sl-pivot { fill: var(--sl-brass); stroke: rgba(0,0,0,.4); stroke-width: 1; }
.sl-weight { fill: #3a3029; stroke: var(--sl-brass); stroke-width: 1; }
.sl-tube { fill: none; stroke: var(--sl-brass); stroke-width: 3.6; stroke-linecap: round; filter: drop-shadow(-4px 8px 4px rgba(0,0,0,.55)); }
.sl-head { fill: #2b231d; stroke: var(--sl-brass); stroke-width: 1.2; stroke-linejoin: round; }
.sl-armhit { position: absolute; left: 338px; top: 110px; width: 55px; height: 150px; border-radius: 20px !important; }

.sl-info { position: absolute; top: 352px; left: 20px; right: 20px; }
.sl-kick { font-size: 13px; color: var(--sl-ink2); }
.sl-title {
  margin-top: 6px !important; font-family: "Big Shoulders Display", "SF Pro Display", system-ui, sans-serif; font-weight: 800;
  font-size: 46px; line-height: .95; letter-spacing: .005em; text-transform: uppercase;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.sl-by { margin-top: 8px !important; font-size: 15px; color: var(--sl-ink2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.sl-side { position: absolute; top: 464px; left: 20px; right: 20px; display: flex; align-items: center; gap: 18px; }
.sl-ribbon { flex: 1; min-width: 0; }
.sl-segs { display: flex; gap: 3px; height: 28px; align-items: center; }
.sl-seg { height: 28px; flex-basis: 0; display: flex; align-items: center; }
.sl-seg i {
  display: block; width: 100%; height: 4px; border-radius: 2px; transform-origin: left;
  background: var(--sl-brass); position: relative; transition: transform .25s linear;
}
.sl-seg { position: relative; }
.sl-seg::before { content: ""; position: absolute; left: 0; right: 0; top: 12px; height: 4px; border-radius: 2px; background: rgba(243,234,223,.16); }
.sl-seg[data-cur="true"]::before { top: 11px; height: 6px; border-radius: 3px; }
.sl-seg[data-cur="true"] i { height: 6px; border-radius: 3px; }
.sl-times { display: flex; justify-content: space-between; margin-top: 2px; font-size: 12px; color: var(--sl-ink3); font-variant-numeric: tabular-nums; }
.sl-play {
  width: 60px; height: 60px; border-radius: 50%; flex: none; display: grid; place-items: center;
  background: var(--sl-brass); color: #1b130d;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.35), inset 0 -2px 0 rgba(0,0,0,.15), 0 12px 24px -12px rgba(0,0,0,.8);
  transition: transform .25s var(--sl-spring);
}
.sl-play:active { transform: scale(.94); }
.sl-play svg { width: 24px; height: 24px; fill: currentColor; }

.sl-crate { position: absolute; top: 552px; left: 0; right: 0; }
.sl-crate-head { display: flex; align-items: baseline; justify-content: space-between; padding: 0 20px; }
.sl-crate-head h2 { font-size: 20px; font-weight: 700; letter-spacing: -.015em; }
.sl-crate-head span { font-size: 13px; color: var(--sl-ink3); }
.sl-shelf {
  display: flex; gap: 14px; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding: 0 20px;
  padding: 12px 20px 8px !important; scrollbar-width: none;
}
.sl-shelf::-webkit-scrollbar { display: none; }
.sl-shelf li { flex: none; scroll-snap-align: start; }
.sl-pick { display: flex; flex-direction: column; align-items: flex-start; width: 104px; text-align: left; transition: transform .25s var(--sl-spring); }
.sl-pick:active { transform: scale(.96); }
.sl-thumb {
  display: block; width: 104px; height: 104px; border-radius: 3px; background-size: cover !important; background-position: center !important;
  box-shadow: inset 0 0 0 .5px rgba(255,255,255,.12), 0 12px 18px -10px rgba(0,0,0,.8);
  transition: transform .35s var(--sl-spring);
}
.sl-pick[aria-pressed="true"] .sl-thumb { transform: translateY(-6px); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.12), 0 0 0 2px var(--sl-ground), 0 0 0 3.5px var(--sl-brass), 0 16px 22px -10px rgba(0,0,0,.8); }
.sl-pick-t { margin-top: 9px; font-size: 13px; font-weight: 600; width: 104px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sl-pick-a { font-size: 12px; color: var(--sl-ink3); width: 104px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.sl-tabs { position: absolute; left: 20px; right: 20px; bottom: 25px; display: flex; gap: 10px; z-index: 4; }
.sl-tabbar { flex: 1; height: 62px; border-radius: 31px; display: flex; padding: 4px; }
.sl-tab { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; border-radius: 27px; color: var(--sl-ink2); transition: background .3s, color .3s; }
.sl-tab span { font-size: 10px; font-weight: 600; }
.sl-tab[aria-selected="true"] { background: rgba(255,240,220,.1); color: var(--sl-brass); }
.sl-search { width: 62px; height: 62px; border-radius: 50%; display: grid; place-items: center; flex: none; transition: transform .25s var(--sl-spring); }
.sl-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #fff; z-index: 6; }

@media (prefers-reduced-motion: reduce) {
  .sl-vinyl { animation: none; }
  .sl-disc, .sl-swing, .sl-thumb { transition: none; }
}
`;

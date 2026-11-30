"use client";
// Construct Design · gate. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=gate

/**
 * GATE · iPhone app screen (Travel)
 *
 * The boarding screen of a travel app, dressed in airport wayfinding: a
 * signage-yellow field, black type, and the gate in a black sign. The hero is
 * a live countdown to boarding that ticks every second. A moment after the
 * screen appears the gate changes: the sign's characters flap from B14 to C22
 * like a departures board, and the line under the clock says so.
 *
 * The boarding pass below is a real object: tap it and it flips over to the
 * back, where your seat sits in a snippet of the cabin map (row 14, window,
 * over the wing). Tap again for the front. The flight path between the two
 * airport codes runs a slow dotted current toward the destination.
 *
 * One file, React only. No pictures, no web fonts: SF Pro and drawn SVG.
 *
 *   <Gate />
 *   <Gate field="#2fc4b2" passenger="Sam Okafor" />
 *
 * Props
 *   field       the airline colour, the ground of the screen      "#f9c513"
 *   passenger   the name on the pass                              "Inês Moura"
 *   seat        the seat (row 12–16, A–F)                         "14A"
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: the pass and the gate sign are buttons (Space/Enter). Reduced
 * motion: the pass swaps faces with a fade, the gate changes without flapping,
 * the path holds still. The gate change replays when you tap the sign.
 */

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  field?: string;
  passenger?: string;
  seat?: string;
};

const LETTERS = "ABCDEFGH";
const DIGITS = "0123456789";

// A fixed, believable 2D code (seeded, so server and client agree).
const CODE = (() => {
  const n = 23;
  const c = Math.floor(n / 2);
  let s = 482087;
  const rnd = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);
  const cells: [number, number][] = [];
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const d = Math.max(Math.abs(x - c), Math.abs(y - c));
      let on: boolean;
      if (d <= 5) on = d % 2 === 1 || d === 0; // the bullseye in the middle
      else if (d === 6) on = (x + y) % 2 === 0;
      else on = rnd() > 0.52;
      if (on) cells.push([x, y]);
    }
  return { n, cells };
})();

const SEATS = ["A", "B", "C", "D", "E", "F"];
const ROWS = [12, 13, 14, 15, 16, 17];
const TAKEN = new Set(["12B", "12C", "12D", "13A", "13F", "14C", "14D", "14E", "15A", "15B", "15F", "16C", "16D", "16E", "16F", "17A", "17B", "17E"]);

export default function Gate({ field = "#f9c513", passenger = "Inês Moura", seat = "14A" }: Props) {
  const [left, setLeft] = useState(38 * 60 + 12);
  const [gate, setGate] = useState("B14");
  const [changed, setChanged] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [tab, setTab] = useState(0);
  const run = useRef(0);
  const shownGate = useRef("B14");

  // The countdown ticks every second (and starts over, for the demo, when it runs out).
  useEffect(() => {
    const t = window.setInterval(() => setLeft((s) => (s <= 0 ? 38 * 60 + 12 : s - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  // The gate change: B14 → C22, each character stepping through the board's drum.
  const change = (delay: number) => {
    const id = ++run.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = "C22";
    window.setTimeout(() => {
      if (id !== run.current) return;
      if (still) {
        shownGate.current = target;
        setGate(target);
        setChanged(true);
        return;
      }
      const tick = () => {
        if (id !== run.current) return;
        const g = shownGate.current;
        const next = g
          .split("")
          .map((ch, i) => {
            if (ch === target[i]) return ch;
            const ring = /\d/.test(ch) ? DIGITS : LETTERS;
            return ring[(ring.indexOf(ch) + 1) % ring.length];
          })
          .join("");
        shownGate.current = next;
        setGate(next);
        if (next === target) setChanged(true);
        else window.setTimeout(tick, 85);
      };
      tick();
    }, delay);
  };
  useEffect(() => {
    change(1500);
    return () => {
      run.current++;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const replay = () => {
    run.current++;
    setChanged(false);
    shownGate.current = "B14";
    setGate("B14");
    change(700);
  };

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const row = seat.match(/\d+/)?.[0] ?? "14";
  const letter = seat.replace(/\d+/, "") || "A";

  return (
    <div className="gt-root" style={{ "--gt-field": field } as CSSProperties}>
      <style>{css}</style>
      <StatusBar />

      <header className="gt-bar">
        <button type="button" className="gt-glass gt-round" aria-label="Back to trips">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M14.5 5.5 8 12l6.5 6.5" />
          </svg>
        </button>
        <p className="gt-trip">Tue 17 Nov</p>
        <button type="button" className="gt-glass gt-round" aria-label="Share trip">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M12 14.5V3.8M8 7.6l4-4 4 4M6.5 11H5.8a1.8 1.8 0 0 0-1.8 1.8v5.4A1.8 1.8 0 0 0 5.8 20h12.4a1.8 1.8 0 0 0 1.8-1.8v-5.4a1.8 1.8 0 0 0-1.8-1.8h-.7" />
          </svg>
        </button>
      </header>

      <section className="gt-hero">
        <p className="gt-kick">Boarding in</p>
        <div className="gt-row">
          <p className="gt-clock" role="timer" aria-label={`Boarding in ${Number(mm)} minutes`}>
            {mm}
            <span>:</span>
            {ss}
          </p>
          <button type="button" className="gt-sign" onClick={replay} aria-label={`Gate ${gate}${changed ? ", changed from B14" : ""}. Replay the change`}>
            <span className="gt-sign-k">Gate</span>
            <span className="gt-flaps" aria-hidden>
              {gate.split("").map((ch, i) => (
                <span key={`${i}-${ch}`} className="gt-flap">
                  {ch}
                </span>
              ))}
            </span>
            <svg viewBox="0 0 24 24" className="gt-arrow" aria-hidden>
              <path d="M4 12h15M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
        <p className="gt-note" data-changed={changed} aria-live="polite">
          {changed ? (
            <>
              <b>Gate changed from B14</b> · 9 min walk
            </>
          ) : (
            <>Boards 09:55 · Departs 10:35 · Terminal 1</>
          )}
        </p>
      </section>

      <button
        type="button"
        className="gt-pass"
        data-flipped={flipped}
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? "Boarding pass, back: seat map. Tap for the front" : "Boarding pass. Tap to see your seat"}
      >
        <span className="gt-card">
          <span className="gt-face gt-front">
            <span className="gt-upper">
            <span className="gt-top">
              <span className="gt-brand">
                <svg viewBox="0 0 20 20" aria-hidden>
                  <path d="M10 2 L10 15 L3.5 15 Z" />
                  <path d="M11.5 5 L11.5 15 L16.5 15 Z" />
                  <path d="M3 17h14" />
                </svg>
                VELA
              </span>
              <span className="gt-flight">VL 482 · A321neo</span>
            </span>

            <span className="gt-route">
              <span className="gt-code">LIS</span>
              <svg className="gt-path" viewBox="0 0 140 40" aria-hidden>
                <path d="M18 25 Q70 -6 134 34" className="gt-path-base" />
                <path d="M18 25 Q70 -6 134 34" className="gt-path-flow" />
                <circle cx="134" cy="34" r="3" className="gt-path-end" />
                <path
                  transform="translate(9 31) rotate(58) scale(.72)"
                  d="M0 -10 C1.3 -10 1.8 -8 1.8 -6 L1.8 -2.2 L10 2.6 L10 4.6 L1.8 2.2 L1.8 6.4 L4.4 8.4 L4.4 9.8 L0 8.8 L-4.4 9.8 L-4.4 8.4 L-1.8 6.4 L-1.8 2.2 L-10 4.6 L-10 2.6 L-1.8 -2.2 L-1.8 -6 C-1.8 -8 -1.3 -10 0 -10 Z"
                  className="gt-plane"
                />
              </svg>
              <span className="gt-code">CPH</span>
            </span>
            <span className="gt-cities">
              <span>
                <small>Lisbon</small>
                <b>10:35</b>
              </span>
              <span className="gt-dur">3 h 35 min</span>
              <span className="gt-r">
                <small>Copenhagen</small>
                <b>15:10</b>
              </span>
            </span>

            <span className="gt-grid">
              <span>
                <small>Passenger</small>
                <b>{passenger}</b>
              </span>
              <span>
                <small>Seat</small>
                <b>{seat}</b>
              </span>
              <span>
                <small>Group</small>
                <b>2</b>
              </span>
            </span>
            </span>

            <span className="gt-tear" aria-hidden />

            <span className="gt-stub">
              <svg className="gt-code2d" viewBox={`-1 -1 ${CODE.n + 2} ${CODE.n + 2}`} aria-hidden shapeRendering="crispEdges">
                {CODE.cells.map(([x, y]) => (
                  <rect key={`${x}.${y}`} x={x} y={y} width="1.02" height="1.02" />
                ))}
              </svg>
              <span className="gt-stub-r">
                <span>
                  <small>Booking</small>
                  <b>R7KQ2M</b>
                </span>
                <span>
                  <small>Sequence</small>
                  <b>087</b>
                </span>
                <span className="gt-hint">
                  <svg viewBox="0 0 24 24" aria-hidden>
                    <path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18.5 3.5v3.6h-3.6M5.5 20.5v-3.6h3.6" />
                  </svg>
                  Tap for your seat
                </span>
              </span>
            </span>
          </span>

          <span className="gt-face gt-back">
            <span className="gt-top">
              <span className="gt-seatbig">
                <small>Your seat</small>
                <b>{seat}</b>
              </span>
              <span className="gt-flight gt-r">
                {letter === "A" || letter === "F" ? "Window" : letter === "C" || letter === "D" ? "Aisle" : "Middle"} ·{" "}
                {Number(row) >= 13 && Number(row) <= 16 ? "over the wing" : "ahead of the wing"}
                <br />
                Exits at row 13
              </span>
            </span>
            <span className="gt-cabin" aria-hidden>
              <svg className="gt-wing" viewBox="0 0 313 250" preserveAspectRatio="none">
                <path d="M0 88 L156.5 66 L313 88 L313 206 L156.5 190 L0 206 Z" className="gt-wing-a" />
                <path d="M14 0 V250 M299 0 V250" className="gt-wall" />
              </svg>
              <span className="gt-cols">
                {SEATS.map((s, i) => (
                  <span key={s} className={i === 3 ? "gt-gap" : undefined}>
                    {s}
                  </span>
                ))}
              </span>
              {ROWS.map((r) => (
                <span key={r} className="gt-seatrow">
                  {SEATS.map((s, i) => {
                    const id = `${r}${s}`;
                    const mine = String(r) === row && s === letter;
                    return (
                      <span
                        key={s}
                        className={`gt-seat${i === 3 ? " gt-gap" : ""}`}
                        data-mine={mine}
                        data-taken={!mine && TAKEN.has(id)}
                      >
                        {mine ? s : ""}
                      </span>
                    );
                  })}
                  <span className="gt-rownum">{r}</span>
                  {r === 13 ? (
                    <>
                      <span className="gt-exit gt-exit-l" />
                      <span className="gt-exit gt-exit-r" />
                    </>
                  ) : null}
                </span>
              ))}
            </span>
            <span className="gt-bags">
              <span>
                <small>Cabin bag</small>
                <b>1 × 8 kg</b>
              </span>
              <span>
                <small>Under the seat</small>
                <b>1 small bag</b>
              </span>
              <span className="gt-hint">
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18.5 3.5v3.6h-3.6M5.5 20.5v-3.6h3.6" />
                </svg>
                Front
              </span>
            </span>
          </span>
        </span>
      </button>

      <nav className="gt-tabs" aria-label="Tabs">
        <div className="gt-glass gt-tabbar" role="tablist">
          {["Trips", "Airport", "Profile"].map((t, i) => (
            <button key={t} type="button" role="tab" aria-selected={tab === i} className="gt-tab" onClick={() => setTab(i)}>
              <TabIcon i={i} />
              <span>{t}</span>
            </button>
          ))}
        </div>
      </nav>
      <div className="gt-home" aria-hidden />
    </div>
  );
}

function TabIcon({ i }: { i: number }) {
  if (i === 0)
    return (
      <svg viewBox="0 0 24 24" aria-hidden>
        <rect x="4" y="7.5" width="16" height="12" rx="2.5" />
        <path d="M9 7.5V5.8A1.3 1.3 0 0 1 10.3 4.5h3.4A1.3 1.3 0 0 1 15 5.8v1.7M4 12.5h16" />
      </svg>
    );
  if (i === 1)
    return (
      <svg viewBox="0 0 24 24" aria-hidden>
        <path d="M9 4.5 3.5 6.5v13L9 17.5l6 2 5.5-2v-13L15 6.5z M9 4.5v13M15 6.5v13" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="8.6" r="3.6" />
      <path d="M4.8 19.4c1.2-3.3 3.9-5 7.2-5s6 1.7 7.2 5" />
    </svg>
  );
}

function StatusBar() {
  return (
    <div className="gt-status" aria-hidden>
      <span className="gt-time">9:41</span>
      <span className="gt-sys">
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
          <rect x="2" y="2" width="18.5" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
.gt-root {
  --gt-ink: #15130f;
  --gt-ink2: rgba(21,19,15,.66);
  --gt-paper: #fffdf6;
  --gt-ink3: #6b6559;
  --gt-rule: rgba(21,19,15,.12);
  --gt-spring: cubic-bezier(.3,1.25,.45,1);
  position: relative; overflow: hidden; width: 393px; height: 852px;
  background: var(--gt-field); color: var(--gt-ink);
  font-family: -apple-system, "SF Pro Text", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}
:where(.gt-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; text-align: inherit; -webkit-tap-highlight-color: transparent; }
.gt-root button:focus-visible { outline: 2.5px solid var(--gt-ink); outline-offset: 3px; border-radius: 14px; }
.gt-root p { margin: 0; }
.gt-root small { display: block; font-size: 12px; color: var(--gt-ink3); font-weight: 500; line-height: 1.25; }
.gt-root b { display: block; font-weight: 600; }

.gt-status {
  position: absolute; inset: 0 0 auto; height: 54px; z-index: 5;
  display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none;
}
.gt-time { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.gt-sys { display: flex; gap: 6px; align-items: center; }
.gt-sys svg { fill: currentColor; display: block; }

.gt-glass {
  background: rgba(255,255,255,.34);
  -webkit-backdrop-filter: blur(20px) saturate(1.4); backdrop-filter: blur(20px) saturate(1.4);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.7), inset 0 0 0 .5px rgba(21,19,15,.1), 0 10px 26px -14px rgba(60,40,0,.45);
}
.gt-bar { position: absolute; top: 56px; left: 16px; right: 16px; height: 48px; display: flex; align-items: center; justify-content: space-between; }
.gt-trip { font-size: 17px; font-weight: 600; letter-spacing: -.01em; }
.gt-round { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; transition: transform .25s var(--gt-spring); }
.gt-round:active { transform: scale(.94); }
.gt-round svg, .gt-tab svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }

.gt-hero { position: absolute; top: 118px; left: 20px; right: 20px; }
.gt-kick { font-size: 17px; font-weight: 600; letter-spacing: -.01em; }
.gt-row { display: flex; align-items: center; justify-content: space-between; margin-top: 2px; }
.gt-clock {
  font-size: 80px; font-weight: 800; letter-spacing: -.05em; line-height: .95; font-variant-numeric: tabular-nums;
  margin-left: -4px !important;
}
.gt-clock span { position: relative; top: -.08em; margin: 0 .01em; }
.gt-sign {
  display: grid; grid-template-columns: auto auto; grid-template-rows: auto auto; column-gap: 8px; align-items: center;
  padding: 9px 10px 10px 12px !important; border-radius: 12px; background: var(--gt-ink) !important; color: var(--gt-field) !important;
  box-shadow: 0 14px 26px -16px rgba(40,25,0,.8); transition: transform .25s var(--gt-spring);
}
.gt-sign:active { transform: scale(.96); }
.gt-sign-k { grid-column: 1 / 3; font-size: 12px; font-weight: 600; letter-spacing: .02em; opacity: .9; }
.gt-flaps { display: flex; gap: 2px; perspective: 160px; }
.gt-flap {
  display: inline-block; width: 21px; text-align: center; font-size: 31px; font-weight: 800; line-height: 1.05; letter-spacing: -.02em;
  font-variant-numeric: tabular-nums; border-radius: 4px; position: relative;
  background: linear-gradient(180deg, rgba(255,255,255,.1) 0 49.5%, rgba(0,0,0,.5) 49.5% 51%, rgba(255,255,255,.05) 51%);
  animation: gt-flip .16s cubic-bezier(.3,.7,.4,1);
}

@keyframes gt-flip { from { transform: rotateX(-80deg); opacity: .4; } }
.gt-arrow { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.gt-note { margin-top: 12px !important; font-size: 15px; min-height: 22px; }
.gt-note b { display: inline; font-weight: 700; }
.gt-note[data-changed="true"] { animation: gt-note .5s var(--gt-spring); }
@keyframes gt-note { from { opacity: 0; transform: translateY(6px); } }

/* The pass: a card that flips. */
.gt-pass { position: absolute; left: 16px; right: 16px; top: 288px; height: 450px; perspective: 1400px; display: block; border-radius: 26px; }
.gt-card { position: absolute; inset: 0; display: block; transform-style: preserve-3d; transition: transform .8s cubic-bezier(.3,1.18,.4,1); }
.gt-pass[data-flipped="true"] .gt-card { transform: rotateY(180deg); }
.gt-pass:active .gt-card { scale: .985; }
.gt-face {
  position: absolute; inset: 0; display: flex; flex-direction: column; padding: 18px 20px 18px; border-radius: 26px;
  background: var(--gt-paper); -webkit-backface-visibility: hidden; backface-visibility: hidden;
  box-shadow: 0 1px 0 rgba(255,255,255,.8) inset, 0 30px 50px -28px rgba(60,40,0,.65), 0 6px 14px -8px rgba(60,40,0,.35);
  -webkit-mask: radial-gradient(circle 13px at 0 286px, transparent 12.5px, #000 13px) left / 51% 100% no-repeat, radial-gradient(circle 13px at 100% 286px, transparent 12.5px, #000 13px) right / 51% 100% no-repeat;
          mask: radial-gradient(circle 13px at 0 286px, transparent 12.5px, #000 13px) left / 51% 100% no-repeat, radial-gradient(circle 13px at 100% 286px, transparent 12.5px, #000 13px) right / 51% 100% no-repeat;
}
.gt-back { transform: rotateY(180deg); -webkit-mask: none; mask: none; }
.gt-upper { display: flex; flex-direction: column; height: 252px; flex: none; }
.gt-top { display: flex; justify-content: space-between; align-items: flex-start; }
.gt-brand { display: inline-flex; align-items: center; gap: 7px; font-weight: 800; font-size: 17px; letter-spacing: .16em; }
.gt-brand svg { width: 20px; height: 20px; fill: var(--gt-ink); stroke: var(--gt-ink); stroke-width: 1.4; stroke-linejoin: round; }
.gt-brand svg path:last-child { fill: none; stroke-linecap: round; }
.gt-flight { font-size: 13px; color: var(--gt-ink3); line-height: 1.35; }
.gt-r { text-align: right; }

.gt-route { display: flex; align-items: center; justify-content: space-between; margin-top: 18px; }
.gt-code { font-size: 54px; font-weight: 800; letter-spacing: -.035em; line-height: 1; }
.gt-path { width: 128px; height: 40px; overflow: visible; margin: 0 4px; }
.gt-path-base { fill: none; stroke: var(--gt-rule); stroke-width: 1.5; }
.gt-path-flow { fill: none; stroke: var(--gt-ink); stroke-width: 1.6; stroke-dasharray: 1.5 5; stroke-linecap: round; animation: gt-flow 1.6s linear infinite; }
@keyframes gt-flow { to { stroke-dashoffset: -13; } }
.gt-path-end { fill: var(--gt-paper); stroke: var(--gt-ink); stroke-width: 1.6; }
.gt-plane { fill: var(--gt-ink); }
.gt-cities { display: flex; justify-content: space-between; align-items: flex-end; margin-top: 8px; }
.gt-cities b { font-size: 20px; letter-spacing: -.01em; font-variant-numeric: tabular-nums; }
.gt-dur { font-size: 12px; color: var(--gt-ink3); padding-bottom: 4px; }

.gt-grid { display: grid; grid-template-columns: 1fr auto auto; column-gap: 26px; margin-top: 22px; padding-top: 16px; border-top: 1px solid var(--gt-rule); }
.gt-grid b { font-size: 17px; margin-top: 2px; white-space: nowrap; }

.gt-tear { display: block; position: relative; height: 0; margin: 15px 2px 0; border-top: 2px dashed rgba(21,19,15,.18); }
.gt-stub { display: flex; gap: 18px; align-items: center; margin-top: auto; }
.gt-code2d { width: 104px; height: 104px; flex: none; fill: var(--gt-ink); }
.gt-stub-r { display: flex; flex-direction: column; gap: 10px; flex: 1; min-width: 0; }
.gt-stub-r b { font-size: 17px; font-variant-numeric: tabular-nums; letter-spacing: .02em; margin-top: 1px; }
.gt-hint { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; color: var(--gt-ink); }
.gt-hint svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }

.gt-seatbig b { font-size: 44px; font-weight: 800; letter-spacing: -.03em; line-height: 1; margin-top: 2px; }
.gt-cabin { position: relative; display: block; margin: 16px -20px 0; padding: 4px 0 10px; }
.gt-wing { position: absolute; left: 0; right: 0; top: 0; width: 100%; height: 100%; }
.gt-wing-a { fill: rgba(21,19,15,.05); }
.gt-wall { stroke: rgba(21,19,15,.12); stroke-width: 1.5; fill: none; vector-effect: non-scaling-stroke; }
.gt-cols, .gt-seatrow { position: relative; display: flex; justify-content: center; gap: 6px; }
.gt-cols span { width: 30px; text-align: center; font-size: 12px; color: var(--gt-ink3); font-weight: 600; }
.gt-cols .gt-gap, .gt-seat.gt-gap { margin-left: 26px; }
.gt-seatrow { margin-top: 7px; }
.gt-seat {
  width: 30px; height: 30px; border-radius: 8px 8px 6px 6px; display: grid; place-items: center;
  background: rgba(21,19,15,.07); box-shadow: inset 0 -3px 0 rgba(21,19,15,.06); font-size: 13px; font-weight: 800;
}
.gt-seat[data-taken="true"] { background: rgba(21,19,15,.22); }
.gt-seat[data-mine="true"] { background: var(--gt-field); box-shadow: inset 0 0 0 2px var(--gt-ink); }
.gt-rownum { position: absolute; left: 50%; top: 0; width: 26px; line-height: 30px; text-align: center; font-size: 12px; color: var(--gt-ink3); font-variant-numeric: tabular-nums; transform: translateX(-50%); }
.gt-exit { position: absolute; top: 9px; width: 0; height: 0; border: 6px solid transparent; }
.gt-exit-l { left: 2px; border-right: 8px solid var(--gt-ink); border-left: 0; }
.gt-exit-r { right: 2px; border-left: 8px solid var(--gt-ink); border-right: 0; }
.gt-bags { display: flex; gap: 22px; align-items: flex-end; margin-top: auto; padding-top: 14px; border-top: 1px solid var(--gt-rule); }
.gt-bags b { font-size: 15px; margin-top: 2px; }
.gt-bags .gt-hint { margin-left: auto; }

.gt-tabs { position: absolute; left: 20px; right: 20px; bottom: 25px; display: flex; z-index: 4; }
.gt-tabbar { flex: 1; height: 62px; border-radius: 31px; display: flex; padding: 4px; }
.gt-tab { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; border-radius: 27px; transition: background .3s; }
.gt-tab span { font-size: 10px; font-weight: 600; }
.gt-tab[aria-selected="true"] { background: rgba(255,255,255,.55); }
.gt-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: var(--gt-ink); z-index: 6; }

@media (prefers-reduced-motion: reduce) {
  .gt-card { transition: none; }
  .gt-flap, .gt-note[data-changed="true"] { animation: none; }
  .gt-path-flow { animation: none; }
}
`;

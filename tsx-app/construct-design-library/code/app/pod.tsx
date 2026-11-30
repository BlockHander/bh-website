"use client";
// Construct Design · pod. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=pod

/**
 * POD · iPhone app screen (Music)
 *
 * A podcast's Now Playing. The cover photograph fills the screen and sinks
 * into the deep colour of its own water; the episode sits on top of it. The
 * scrubber is cut into the episode's chapters, so you can see its shape: drag
 * it and the chapter name above changes, with a tick each time you cross into
 * a new one. Under it, the transcript follows the voice word by word.
 *
 * It plays on its own: the clock runs and the words light up. Tap the speed
 * pill to cycle 1× → 1.2× → 1.5× → 2× → 0.8× (everything speeds up with it),
 * skip back 15 or forward 30, pause.
 *
 * One file, React only. Schibsted Grotesk from Google Fonts.
 *
 *   <Pod />
 *   <Pod accent="#ffd36b" cover="/my/cover.webp" />
 *
 * Props
 *   cover    the episode art                                          "/design/apps/pod/cover.webp"
 *   accent   the spoken word and the active chapter                    "#8ff5e4"
 *   ground   the colour the art sinks into                             "#03171c"
 *   sound    chapter ticks, speed and play clicks                      true
 *
 * Root is the 393×852 screen. Keyboard: the scrubber is a slider (←/→ 15 s,
 * PageUp/PageDown by chapter); every control is a button. Reduced motion: the
 * words still advance, nothing slides.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";

type Props = {
  cover?: string;
  accent?: string;
  ground?: string;
  sound?: boolean;
};

const DUR = 3492;
const CHAPTERS = [
  { t: 0, name: "Cold open" },
  { t: 95, name: "Why we can hold our breath" },
  { t: 760, name: "The mammalian dive reflex" },
  { t: 1690, name: "Forty metres down" },
  { t: 2510, name: "Blackouts and buddies" },
  { t: 3150, name: "Listener questions" },
];
const SPEEDS = [1, 1.2, 1.5, 2, 0.8];
// What's said in each chapter (the demo loops a paragraph per chapter).
const SAID: { who: string; text: string }[] = [
  { who: "Lea Brandt", text: "Forty metres. No tank, no regulator, one breath. This week we ask what that does to a human body, and why it doesn't kill you." },
  { who: "Lea Brandt", text: "Most of us can hold our breath for about a minute. The urge to breathe isn't about oxygen at all, it's carbon dioxide building up in the blood." },
  { who: "Dr. Ama Mensah", text: "When your face hits cold water, your heart slows down before you've even decided to hold your breath. The body starts rationing oxygen to the brain and the heart, and the spleen squeezes out a reserve of red blood cells." },
  { who: "Dr. Ama Mensah", text: "At forty metres the water presses on you with five times the air pressure at the surface. Your lungs shrink to a fifth of their size, and that's fine." },
  { who: "Lea Brandt", text: "The dangerous part is the last ten metres coming up. Pressure drops, oxygen in the lungs drops with it, and that's where divers black out." },
  { who: "Lea Brandt", text: "Marco from Genoa asks whether you can train the dive reflex in a bathtub. Short answer: yes, a bowl of cold water works too." },
];
const START = 1421; // 23:41, inside chapter 3
const WPS = 2.6; // words a second at 1×

const clock = (s: number) => {
  const v = Math.max(0, Math.round(s));
  const h = Math.floor(v / 3600);
  const m = Math.floor((v % 3600) / 60);
  const sec = String(v % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`;
};
const chapterAt = (s: number) => {
  let i = 0;
  while (i < CHAPTERS.length - 1 && CHAPTERS[i + 1].t <= s) i++;
  return i;
};

export default function Pod({ cover = "/design/apps/pod/cover.webp", accent = "#8ff5e4", ground = "#03171c", sound = true }: Props) {
  const [pos, setPos] = useState(START);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(0);
  const [drag, setDrag] = useState(false);
  const [saved, setSaved] = useState(false);
  const play = useSound(sound);
  const lastCh = useRef(chapterAt(START));
  const rate = SPEEDS[speed];

  // The episode plays on its own.
  useEffect(() => {
    if (!playing || drag) return;
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      setPos((p) => (p + dt * rate >= DUR ? 0 : p + dt * rate));
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing, drag, rate]);

  const ch = chapterAt(pos);
  useEffect(() => {
    if (ch !== lastCh.current) {
      lastCh.current = ch;
      // Crossing into a chapter ticks, a little higher for each one.
      play({ f: 520 + ch * 110, d: 0.03, g: 0.035, type: "triangle" }, drag);
    }
  }, [ch, drag, play]);

  const seek = useCallback((s: number) => setPos(Math.max(0, Math.min(DUR - 1, s))), []);
  const fromPointer = (e: RPointerEvent<HTMLDivElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    seek(((e.clientX - b.left) / b.width) * DUR);
  };

  // Which word is being spoken: the paragraph loops through the chapter.
  const chStart = CHAPTERS[ch].t;
  const TRANSCRIPT = SAID[ch].text.split(" ");
  const loop = TRANSCRIPT.length + 6;
  const word = Math.floor((((pos - CHAPTERS[2].t) * WPS) % loop + loop) % loop);

  // Keep the spoken line on the second row of the transcript window.
  const bodyRef = useRef<HTMLSpanElement>(null);
  const [shift, setShift] = useState(0);
  useEffect(() => {
    const el = bodyRef.current?.querySelector<HTMLElement>('[data-s="now"]');
    if (!el) return;
    const line = 25;
    setShift(Math.max(0, Math.round(el.offsetTop / line) - 1) * line);
  }, [word, ch]);
  const chEnd = CHAPTERS[ch + 1]?.t ?? DUR;

  return (
    <div className="pd-root" style={{ "--pd-accent": accent, "--pd-ground": ground } as CSSProperties} data-playing={playing} data-drag={drag}>
      <style>{css}</style>
      <div className="pd-art" aria-hidden>
        <img src={cover} alt="" draggable={false} />
      </div>
      <div className="pd-sink" aria-hidden />
      <StatusBar />

      <header className="pd-bar">
        <button type="button" className="pd-glass pd-round" aria-label="Close player">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="m6 9.5 6 6 6-6" />
          </svg>
        </button>
        <p className="pd-from">
          <span>Playing from</span>
          Library
        </p>
        <button type="button" className="pd-glass pd-round" aria-label="More">
          <svg viewBox="0 0 24 24" aria-hidden>
            <circle cx="6" cy="12" r="1.6" />
            <circle cx="12" cy="12" r="1.6" />
            <circle cx="18" cy="12" r="1.6" />
          </svg>
        </button>
      </header>

      <section className="pd-ep">
        <p className="pd-show">
          Below the Thermocline <span>· Ep. 42 · 14 Nov</span>
        </p>
        <h1 className="pd-title">The pressure at forty metres</h1>
      </section>

      <section className="pd-scrub-wrap">
        <div className="pd-chline">
          <span className="pd-chnum">
            {String(ch + 1).padStart(2, "0")}
            <small>/{String(CHAPTERS.length).padStart(2, "0")}</small>
          </span>
          <span className="pd-chname" key={ch}>
            {CHAPTERS[ch].name}
          </span>
        </div>
        <div
          className="pd-scrub"
          role="slider"
          tabIndex={0}
          aria-label="Position in episode"
          aria-valuemin={0}
          aria-valuemax={DUR}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${clock(pos)}, chapter ${ch + 1}: ${CHAPTERS[ch].name}`}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            setDrag(true);
            play({ f: 1500, d: 0.012, g: 0.02, noise: true });
            fromPointer(e);
          }}
          onPointerMove={(e) => drag && fromPointer(e)}
          onPointerUp={() => setDrag(false)}
          onPointerCancel={() => setDrag(false)}
          onKeyDown={(e) => {
            const k = e.key;
            if (k === "ArrowLeft" || k === "ArrowRight") {
              e.preventDefault();
              seek(pos + (k === "ArrowLeft" ? -15 : 15));
            } else if (k === "PageDown") {
              e.preventDefault();
              seek(CHAPTERS[Math.min(CHAPTERS.length - 1, ch + 1)].t);
            } else if (k === "PageUp") {
              e.preventDefault();
              seek(pos - chStart > 3 ? chStart : CHAPTERS[Math.max(0, ch - 1)].t);
            }
          }}
        >
          {CHAPTERS.map((c, i) => {
            const end = CHAPTERS[i + 1]?.t ?? DUR;
            const fill = Math.max(0, Math.min(1, (pos - c.t) / (end - c.t)));
            return (
              <span key={c.t} className="pd-seg" data-on={i === ch} style={{ flexGrow: end - c.t }}>
                <i style={{ transform: `scaleX(${fill})` }} />
              </span>
            );
          })}
          <span className="pd-knob" style={{ left: `${(pos / DUR) * 100}%` }} />
        </div>
        <div className="pd-times">
          <span>{clock(pos)}</span>
          <span>{clock(chEnd - pos)} left in chapter · −{clock(DUR - pos)}</span>
        </div>
      </section>

      <section className="pd-tx" aria-label="Transcript">
        <p className="pd-tx-head">
          <span className="pd-who">{SAID[ch].who}</span>
          <span className="pd-tx-live">
            <i />
            Transcript
          </span>
        </p>
        <p className="pd-tx-body">
          <span className="pd-tx-roll" ref={bodyRef} style={{ transform: `translateY(${-shift}px)` }}>
          {TRANSCRIPT.map((w, i) => (
 <span key={`${ch}-${i}`} className="pd-w" data-s={i < word ? "past" : i === word ? "now" : "next"}>
              {w}{" "}
            </span>
          ))}
          </span>
        </p>
      </section>

      <section className="pd-controls" aria-label="Playback">
        <button
          type="button"
          className="pd-speed"
          aria-label={`Playback speed ${rate}×`}
          onClick={() => {
            const n = (speed + 1) % SPEEDS.length;
            setSpeed(n);
            play({ f: 420 * SPEEDS[n], to: 480 * SPEEDS[n], d: 0.04, g: 0.035 });
          }}
        >
          <span key={rate}>{rate}×</span>
        </button>
        <button
          type="button"
          className="pd-skip"
          aria-label="Back 15 seconds"
          onClick={() => {
            seek(pos - 15);
            play({ f: 700, to: 520, d: 0.035, g: 0.03 });
          }}
        >
          <SkipIcon back />
        </button>
        <button
          type="button"
          className="pd-play"
          aria-label={playing ? "Pause" : "Play"}
          onClick={() => {
            setPlaying((v) => !v);
            play(playing ? { f: 380, to: 260, d: 0.05, g: 0.04 } : { f: 300, to: 460, d: 0.05, g: 0.04 });
          }}
        >
          {playing ? (
            <svg viewBox="0 0 24 24" aria-hidden>
              <rect x="6" y="4.5" width="4.2" height="15" rx="1.3" />
              <rect x="13.8" y="4.5" width="4.2" height="15" rx="1.3" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M7.5 4.8v14.4a1 1 0 0 0 1.5.9l11.3-7.2a1 1 0 0 0 0-1.8L9 3.9a1 1 0 0 0-1.5.9Z" />
            </svg>
          )}
        </button>
        <button
          type="button"
          className="pd-skip"
          aria-label="Forward 30 seconds"
          onClick={() => {
            seek(pos + 30);
            play({ f: 520, to: 700, d: 0.035, g: 0.03 });
          }}
        >
          <SkipIcon />
        </button>
        <button
          type="button"
          className="pd-save"
          aria-pressed={saved}
          aria-label="Save a clip of this moment"
          onClick={() => {
            setSaved((v) => !v);
            play({ f: 1200, d: 0.03, g: 0.03, type: "triangle" });
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M7 4.5h10v15.5l-5-3.6-5 3.6Z" />
          </svg>
        </button>
      </section>

      <nav className="pd-util" aria-label="More">
        <button type="button" aria-label="Sleep timer">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M19 14.2A7.5 7.5 0 1 1 9.8 5a6 6 0 0 0 9.2 9.2Z" />
          </svg>
        </button>
        <button type="button" aria-label="AirPlay">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M7 17H5.5A2 2 0 0 1 3.5 15V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H17" />
            <path d="m12 14 4.5 6h-9Z" />
          </svg>
        </button>
        <button type="button" aria-label="Up next">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M4 6.5h11M4 12h11M4 17.5h7M18 15v5M18 15l3 1.6" />
          </svg>
        </button>
      </nav>
      <div className="pd-home" aria-hidden />
    </div>
  );
}

function SkipIcon({ back }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden style={{ transform: back ? "scaleX(-1)" : undefined }}>
      <path d="M22.5 8.2A10.5 10.5 0 1 0 26.5 16" />
      <path d="M22 3.8v5h-5" />
      <text x="16" y="20" textAnchor="middle" style={{ transform: back ? "scaleX(-1)" : undefined, transformOrigin: "16px 16px" }}>
        {back ? "15" : "30"}
      </text>
    </svg>
  );
}

type Tone = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; noise?: boolean; at?: number };
// Tiny synthesized sounds. Silent until the first gesture and when the gallery is muted.
function useSound(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close(), []);
  return useCallback(
    (t: Tone | Tone[], gesture = true) => {
      if (!enabled || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      if (!ctx.current) {
        if (!gesture) return;
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        ctx.current = new AC();
      }
      const ac = ctx.current;
      if (ac.state === "suspended") void ac.resume();
      for (const s of Array.isArray(t) ? t : [t]) {
        const t0 = ac.currentTime + (s.at ?? 0);
        const d = Math.min(0.06, s.d ?? 0.04);
        const g = ac.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(Math.min(0.06, s.g ?? 0.04), t0 + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        g.connect(ac.destination);
        if (s.noise) {
          const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * d), ac.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
          const src = ac.createBufferSource();
          src.buffer = buf;
          const bp = ac.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = s.f;
          bp.Q.value = 1.2;
          src.connect(bp).connect(g);
          src.start(t0);
          src.stop(t0 + d);
        } else {
          const o = ac.createOscillator();
          o.type = s.type ?? "sine";
          o.frequency.setValueAtTime(s.f, t0);
          if (s.to) o.frequency.exponentialRampToValueAtTime(s.to, t0 + d);
          o.connect(g);
          o.start(t0);
          o.stop(t0 + d + 0.01);
        }
      }
    },
    [enabled]
  );
}

function StatusBar() {
  return (
    <div className="pd-status" aria-hidden>
      <span className="pd-clock">9:41</span>
      <span className="pd-sys">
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
          <rect x="2" y="2" width="17.5" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400..800&display=swap');

.pd-root {
  --pd-ink: #f2fbfa;
  --pd-ink2: rgba(242,251,250,.62);
  --pd-ink3: rgba(242,251,250,.34);
  --pd-spring: cubic-bezier(.3,1.35,.5,1);
  --pd-face: "Schibsted Grotesk", -apple-system, system-ui, sans-serif;
  position: relative; overflow: hidden; width: 393px; height: 852px; background: var(--pd-ground); color: var(--pd-ink);
  font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; -webkit-font-smoothing: antialiased;
}
:where(.pd-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.pd-root button:focus-visible, .pd-scrub:focus-visible { outline: 2px solid var(--pd-accent); outline-offset: 3px; border-radius: 14px; }
.pd-root p, .pd-root h1 { margin: 0; }

.pd-art { position: absolute; top: 0; left: -40px; width: 473px; height: 600px; overflow: hidden; }
.pd-art img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; display: block; animation: pd-drift 24s ease-in-out infinite alternate; transform-origin: 50% 20%; }
@keyframes pd-drift { from { transform: scale(1.04) translateY(0); } to { transform: scale(1.12) translateY(10px); } }
.pd-root[data-playing="false"] .pd-art img { animation-play-state: paused; }
.pd-sink { position: absolute; inset: 0; background:
  linear-gradient(180deg, rgba(3,23,28,.35) 0, rgba(3,23,28,0) 90px),
  linear-gradient(180deg, transparent 220px, color-mix(in oklab, var(--pd-ground) 70%, transparent) 380px, var(--pd-ground) 560px); }

.pd-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; }
.pd-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.pd-sys { display: flex; gap: 6px; align-items: center; }
.pd-sys svg { fill: currentColor; display: block; }

.pd-glass { background: rgba(10,40,46,.35); -webkit-backdrop-filter: blur(20px) saturate(1.5); backdrop-filter: blur(20px) saturate(1.5); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.18), inset 0 1px 0 rgba(255,255,255,.12); }
.pd-bar { position: absolute; top: 58px; left: 16px; right: 16px; display: flex; align-items: center; justify-content: space-between; }
.pd-round { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; transition: transform .25s var(--pd-spring); }
.pd-round:active { transform: scale(.92); }
.pd-round svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.pd-round svg circle { fill: currentColor; stroke: none; }
.pd-from { text-align: center; font-size: 13px; font-weight: 650; line-height: 1.2; padding: 5px 14px 6px; border-radius: 18px; background: rgba(3,23,28,.42); -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.16); }
.pd-from span { display: block; font-size: 10.5px; font-weight: 550; color: rgba(242,251,250,.78); letter-spacing: .02em; }

.pd-ep { position: absolute; left: 22px; right: 22px; top: 336px; }
.pd-show { font-size: 14px; font-weight: 600; letter-spacing: -.005em; }
.pd-show span { color: var(--pd-ink2); font-weight: 500; }
.pd-title { margin-top: 6px !important; font-family: var(--pd-face); font-size: 34px; font-weight: 700; line-height: 1.02; letter-spacing: -.035em; max-width: 330px; text-wrap: balance; }

.pd-scrub-wrap { position: absolute; left: 22px; right: 22px; top: 450px; }
.pd-chline { display: flex; align-items: baseline; gap: 9px; height: 20px; font-size: 13.5px; }
.pd-chnum { font-family: var(--pd-face); font-weight: 700; color: var(--pd-accent); font-variant-numeric: tabular-nums; }
.pd-chname { font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; animation: pd-in .45s var(--pd-spring); }
@keyframes pd-in { from { transform: translateY(8px); opacity: 0; } }
.pd-chnum small { color: var(--pd-ink3); font-weight: 600; }
.pd-chleft { margin-left: auto; color: var(--pd-ink2); font-size: 12.5px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.pd-scrub { position: relative; display: flex; gap: 3px; height: 28px; align-items: center; margin-top: 4px; touch-action: none; cursor: pointer; outline: none; }
.pd-seg { position: relative; flex-basis: 0; height: 6px; border-radius: 3px; background: rgba(255,255,255,.18); overflow: hidden; transition: height .35s var(--pd-spring), background .3s; }
.pd-seg i { position: absolute; inset: 0; background: rgba(255,255,255,.9); transform-origin: 0 50%; }
.pd-seg[data-on="true"] { height: 10px; background: rgba(255,255,255,.26); }
.pd-seg[data-on="true"] i { background: var(--pd-accent); }
.pd-root[data-drag="true"] .pd-seg { height: 12px; }
.pd-root[data-drag="true"] .pd-seg[data-on="true"] { height: 18px; }
.pd-knob { position: absolute; top: 50%; width: 4px; height: 22px; margin: -11px 0 0 -2px; border-radius: 2px; background: #fff; box-shadow: 0 0 0 3px rgba(3,23,28,.5); transition: height .3s var(--pd-spring), margin .3s var(--pd-spring); }
.pd-root[data-drag="true"] .pd-knob { height: 30px; margin-top: -15px; }
.pd-times { display: flex; justify-content: space-between; margin-top: 4px; font-size: 12px; font-weight: 500; color: var(--pd-ink2); font-variant-numeric: tabular-nums; }

.pd-tx { position: absolute; left: 22px; right: 22px; top: 548px; }
.pd-tx-head { display: flex; justify-content: space-between; align-items: center; font-size: 12.5px; }
.pd-who { font-weight: 600; color: var(--pd-ink2); }
.pd-tx-live { display: inline-flex; align-items: center; gap: 6px; font-weight: 600; color: var(--pd-ink2); }
.pd-tx-live i { width: 6px; height: 6px; border-radius: 50%; background: var(--pd-accent); animation: pd-blink 1.4s ease-in-out infinite; }
.pd-root[data-playing="false"] .pd-tx-live i { animation: none; opacity: .4; }
@keyframes pd-blink { 50% { opacity: .3; } }
.pd-tx-body { margin-top: 8px !important; font-family: var(--pd-face); font-size: 19px; font-weight: 600; line-height: 25px; letter-spacing: -.015em; height: 88px; overflow: hidden; position: relative;
  -webkit-mask-image: linear-gradient(180deg, #000 58%, transparent 98%); mask-image: linear-gradient(180deg, #000 58%, transparent 98%); }
.pd-tx-roll { display: block; position: relative; transition: transform .6s var(--pd-spring); }
.pd-w { transition: color .25s ease; color: var(--pd-ink3); }
.pd-w[data-s="past"] { color: var(--pd-ink); }
.pd-w[data-s="now"] { color: var(--pd-accent); }

.pd-controls { position: absolute; left: 14px; right: 14px; top: 690px; display: grid; grid-template-columns: 56px 1fr auto 1fr 56px; align-items: center; justify-items: center; }
.pd-speed { width: 52px; height: 32px; border-radius: 16px; box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.3); font-size: 14px; font-weight: 700; font-variant-numeric: tabular-nums; overflow: hidden; transition: transform .25s var(--pd-spring), box-shadow .2s; }
.pd-speed span { display: inline-block; animation: pd-in .4s var(--pd-spring); }
.pd-speed:active { transform: scale(.9); }
.pd-skip { width: 56px; height: 56px; display: grid; place-items: center; border-radius: 50%; transition: transform .25s var(--pd-spring); }
.pd-skip:active { transform: scale(.88) rotate(-12deg); }
.pd-skip svg { width: 34px; height: 34px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; overflow: visible; }
.pd-skip text { fill: currentColor; stroke: none; font-size: 9px; font-weight: 700; font-family: -apple-system, system-ui, sans-serif; }
.pd-play { width: 78px; height: 78px; border-radius: 50%; background: var(--pd-ink); color: var(--pd-ground); display: grid; place-items: center; transition: transform .3s var(--pd-spring); box-shadow: 0 14px 30px -10px rgba(0,0,0,.6); }
.pd-play:active { transform: scale(.92); }
.pd-play svg { width: 32px; height: 32px; fill: currentColor; }
.pd-save { width: 44px; height: 44px; display: grid; place-items: center; border-radius: 50%; transition: transform .25s var(--pd-spring), color .2s; }
.pd-save:active { transform: scale(.88); }
.pd-save svg { width: 23px; height: 23px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linejoin: round; }
.pd-save[aria-pressed="true"] { color: var(--pd-accent); }
.pd-save[aria-pressed="true"] svg { fill: currentColor; }

.pd-util { position: absolute; left: 14px; right: 14px; bottom: 30px; display: grid; grid-template-columns: 56px 1fr 78px 1fr 56px; justify-items: center; }
.pd-util button { width: 44px; height: 44px; display: grid; place-items: center; color: var(--pd-ink2); }
.pd-util button:nth-child(1) { grid-column: 1; } .pd-util button:nth-child(2) { grid-column: 3; } .pd-util button:nth-child(3) { grid-column: 5; }
.pd-util svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.pd-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #fff; z-index: 9; }

@media (prefers-reduced-motion: reduce) {
  .pd-art img, .pd-chname, .pd-speed span, .pd-tx-live i { animation: none; }
  .pd-seg, .pd-knob, .pd-w { transition: none; }
}
`;

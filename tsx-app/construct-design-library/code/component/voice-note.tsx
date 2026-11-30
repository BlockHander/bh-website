"use client";
// Construct Design · voice-note. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=voice-note

/**
 * VOICE NOTE
 *
 * A chat composer that records like a messenger does. Hold the mic: it
 * swells, a red dot blinks, the clock runs and a waveform pours in from the
 * right, drawn from levels that rise and fall like someone talking (bursts,
 * breaths, a pause to think). The halo around the mic breathes with the
 * level. Slide left to cancel: the hint follows your finger and turns red
 * past the line, and the recording folds into a bin. Let go to send: it
 * lands as a bubble you can play, with its own waveform filling as it plays
 * and a 1×/1.5×/2× speed chip.
 *
 * One file, React only. Paste it anywhere in a React 18+ project. There's no
 * microphone here: the levels are made up. To record for real, feed
 * `level` from an AnalyserNode (getByteTimeDomainData → RMS) instead.
 *
 *   <VoiceNote tone="#1c1c1e" onSend={(note) => upload(note)} />
 *
 * Props
 *   tone      your bubbles and the mic button                   "#1c1c1e"
 *   contact   who you're talking to                             "Lena Vogel"
 *   cancelAt  how far to slide to cancel, in px                 110
 *   onSend    called with { seconds, levels } when a note is sent
 *   autoplay    record and send by itself while nobody touches it   true
 *   sound     a pop when recording starts, a swoop into the bin on cancel, a
 *             rising whoosh on send, a click on play (silent under <html data-cd-mute="1">)  true
 *
 * Keyboard: Tab to the mic, hold Space or Enter to record, let go to send,
 * Escape to cancel. Play buttons and the speed chip are buttons. Type a
 * message and press Enter to send text. Touch: hold and slide with a finger.
 * Reduced motion: no swelling, no halo, no springs; the waveform still draws
 * (it's the feedback).
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

type Props = {
  tone?: string;
  contact?: string;
  cancelAt?: number;
  onSend?: (note: { seconds: number; levels: number[] }) => void;
  autoplay?: boolean;
  sound?: boolean;
};

/* ------------------------------------------------------------------ sound
   A tiny synthesized click, made in the browser (no audio files, nothing to
   load). Silent when `sound` is false, when the page sets
   <html data-cd-mute="1">, and until the visitor has interacted with the
   page. The AudioContext is created on the first sound, not before.
   To make the block silent for good, delete this hook and its calls. */
type Blip = {
  f: number; //          start frequency, Hz (for noise: the band's centre)
  to?: number; //        glide to this frequency over the sound
  d?: number; //         length in seconds (≤ 0.06)
  g?: number; //         peak gain (capped at 0.06)
  type?: OscillatorType; // "sine" | "triangle" | "square" | "sawtooth"
  noise?: boolean; //    a filtered noise burst instead of a tone (clicks, taps)
  at?: number; //        start this many seconds from now
};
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
        const d = Math.min(b.d ?? 0.035, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.003);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        amp.connect(a.destination);
        let src: AudioScheduledSourceNode;
        if (b.noise) {
          const buf = a.createBuffer(1, Math.ceil(a.sampleRate * d), a.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
          const n = a.createBufferSource();
          n.buffer = buf;
          const bp = a.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = b.f;
          bp.Q.value = 1.4;
          n.connect(bp).connect(amp);
          src = n;
        } else {
          const o = a.createOscillator();
          o.type = b.type ?? "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          src = o;
        }
        src.start(t);
        src.stop(t + d + 0.01);
      } catch {
        /* sound is a nicety; never let it break the block */
      }
    },
    [on],
  );
}


type Msg =
  | { id: number; from: "them" | "me"; kind: "text"; text: string; time: string }
  | { id: number; from: "me"; kind: "voice"; seconds: number; bars: number[]; time: string };

const BARS = 30; // bars in a sent bubble
const LIVE = 34; // bars visible while recording
const MIN_SECONDS = 0.6;
const MAX_SECONDS = 30;

// Fixed pseudo-random numbers, so the seeded note draws the same on the
// server and in the browser.
const hash = (i: number, k: number) => {
  const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return v - Math.floor(v);
};
const SEED_BARS = Array.from({ length: BARS }, (_, i) => {
  const env = Math.sin((i / BARS) * Math.PI * 2.6 + 0.4) * 0.3 + 0.55;
  return +Math.min(1, Math.max(0.08, env * (0.45 + hash(i, 3) * 0.75))).toFixed(3);
});

const START: Msg[] = [
  { id: 0, from: "them", kind: "text", text: "Booked us the corner table.", time: "18:40" },
  { id: 1, from: "them", kind: "text", text: "Running 10 late. How did the tasting go?", time: "19:02" },
  { id: 2, from: "me", kind: "voice", seconds: 7, bars: SEED_BARS, time: "19:03" },
];

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const clock = () => {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};

// Squash a long list of levels into n bars (peak of each slice, softened).
const resample = (levels: number[], n: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = Math.floor((i / n) * levels.length);
    const b = Math.max(a + 1, Math.floor(((i + 1) / n) * levels.length));
    const slice = levels.slice(a, b);
    const peak = slice.length ? Math.max(...slice) : 0.1;
    return +Math.max(0.08, Math.min(1, peak * 0.85 + 0.08)).toFixed(3);
  });

type Phase = "idle" | "rec" | "cancel";

export default function VoiceNote({ tone = "#1c1c1e", contact = "Lena Vogel", cancelAt = 110, onSend, autoplay = true, sound = true }: Props) {
  const rawBlip = useBlip(sound);
  const quiet = useRef(false); // true while it plays itself: no sound, no onSend
  const blip = useCallback((b: Parameters<typeof rawBlip>[0]) => {
    if (!quiet.current) rawBlip(b);
  }, [rawBlip]);
  const [msgs, setMsgs] = useState<Msg[]>(START);
  const [phase, setPhase] = useState<Phase>("idle");
  const [live, setLive] = useState<number[]>(() => Array(LIVE).fill(0));
  const [secs, setSecs] = useState(0);
  const [armed, setArmed] = useState(false); // slid past the cancel line
  const [hint, setHint] = useState(false);
  const [text, setText] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const mic = useRef<HTMLButtonElement>(null);
  const levels = useRef<number[]>([]);
  const started = useRef(0);
  const slide = useRef<{ id: number; sx: number } | null>(null);
  const phaseRef = useRef<Phase>("idle");
  const nextId = useRef(3);
  const reduced = useRef(false);
  const timers = useRef<number[]>([]);
  phaseRef.current = phase;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const on = () => (reduced.current = mq.matches);
    mq.addEventListener("change", on);
    const ts = timers.current;
    return () => {
      mq.removeEventListener("change", on);
      ts.forEach(clearTimeout);
    };
  }, []);

  const setVar = (k: string, v: string) => root.current?.style.setProperty(k, v);

  // THE VOICE (made up, but organic). Speech comes in syllables: a target
  // level is picked every 70–170ms (sometimes a breath, sometimes a pause to
  // think), the level chases it with a fast attack and a slower release, and
  // a little flutter rides on top. A new bar is pushed every 80ms.
  useEffect(() => {
    if (phase !== "rec") return;
    let raf = 0;
    let lv = 0;
    let target = 0.6;
    let nextTarget = 0;
    let nextBar = 0;
    let pause = 0;
    const step = (now: number) => {
      if (now > nextTarget) {
        const r = Math.random();
        if (pause > 0) {
          pause--;
          target = 0.04;
        } else if (r < 0.06) {
          pause = 1 + Math.floor(Math.random() * 3); // a pause to think
          target = 0.04;
        } else if (r < 0.18) target = 0.15 + Math.random() * 0.15; // a soft word
        else target = 0.45 + Math.random() * 0.55; // a stressed syllable
        nextTarget = now + 70 + Math.random() * 100;
      }
      lv += (target - lv) * (target > lv ? 0.35 : 0.12);
      const flutter = lv * (0.85 + Math.random() * 0.3);
      setVar("--vn-lv", flutter.toFixed(3));
      if (now > nextBar) {
        nextBar = now + 80;
        levels.current.push(flutter);
        setLive((l) => [...l.slice(1), flutter]);
        const s = (now - started.current) / 1000;
        setSecs(s);
        if (s >= MAX_SECONDS) {
          finish(true);
          return;
        }
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      setVar("--vn-lv", "0");
    };
    // finish is stable enough for this loop; it reads refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const start = () => {
    if (phaseRef.current !== "idle") return;
    levels.current = [];
    started.current = performance.now();
    setLive(Array(LIVE).fill(0));
    setSecs(0);
    setArmed(false);
    setHint(false);
    setVar("--vn-sx", "0px");
    blip({ f: 560, to: 900, d: 0.04, g: 0.032 });
    setPhase("rec");
  };

  const cancel = () => {
    if (phaseRef.current !== "rec") return;
    slide.current = null;
    blip({ f: 620, to: 180, d: 0.06, g: 0.034 });
    setPhase("cancel");
    setVar("--vn-sx", "0px");
    timers.current.push(window.setTimeout(() => setPhase("idle"), reduced.current ? 200 : 900));
  };

  const finish = useCallback(
    (send: boolean) => {
      if (phaseRef.current !== "rec") return;
      slide.current = null;
      setVar("--vn-sx", "0px");
      const seconds = (performance.now() - started.current) / 1000;
      if (!send) return cancel();
      if (seconds < MIN_SECONDS) {
        // A tap, not a hold: say how it works.
        setPhase("idle");
        setHint(true);
        timers.current.push(window.setTimeout(() => setHint(false), 1600));
        return;
      }
      const bars = resample(levels.current, BARS);
      const id = nextId.current++;
      setMsgs((m) => [...m, { id, from: "me" as const, kind: "voice" as const, seconds, bars, time: clock() }].slice(-4));
      setPhase("idle");
      blip({ f: 520, to: 1250, d: 0.055, g: 0.03 });
      if (!quiet.current) onSend?.({ seconds, levels: levels.current.slice() });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onSend],
  );

  /* ── Self-play ───────────────────────────────────────────────────────
     While nobody touches it, it holds its own mic for a couple of seconds
     and sends the note. It stops the moment a pointer or focus arrives.
     Demo behaviour: set autoplay={false} to drop it. */
  const api = useRef({ start, finish });
  api.current = { start, finish };
  useEffect(() => {
    const el = root.current;
    if (!el || !autoplay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let run = 0, timer = 0, hands = false, seen = false;
    const wait = (ms: number) => new Promise<void>((res) => window.setTimeout(res, ms));
    const begin = () => {
      window.clearTimeout(timer);
      if (hands || !seen) return;
      const me = ++run;
      const ok = () => me === run;
      quiet.current = true;
      void (async () => {
        let n = 0;
        await wait(1200);
        while (ok()) {
          if (phaseRef.current === "idle") {
            api.current.start();
            await wait(n++ % 2 ? 3100 : 2300);
            if (!ok()) return;
            api.current.finish(true);
          }
          await wait(2600);
        }
      })();
    };
    const halt = () => {
      run++;
      window.clearTimeout(timer);
      if (quiet.current && phaseRef.current === "rec") api.current.finish(false);
      quiet.current = false;
    };
    const enter = () => {
      hands = true;
      halt();
    };
    const away = () => {
      if (el.matches(":hover") || el.querySelector(":focus-visible")) return; // still here
      hands = false;
      window.clearTimeout(timer);
      timer = window.setTimeout(begin, 2800);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) timer = window.setTimeout(begin, 300);
      else halt();
    }, { threshold: 0.4 });
    io.observe(el);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerdown", enter);
    el.addEventListener("pointerleave", away);
    el.addEventListener("focusin", enter);
    el.addEventListener("focusout", away);
    return () => {
      run++;
      window.clearTimeout(timer);
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", away);
      el.removeEventListener("focusin", enter);
      el.removeEventListener("focusout", away);
    };
  }, [autoplay]);

  // Pointer: hold, slide left to cancel, let go to send.
  const down = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    slide.current = { id: e.pointerId, sx: e.clientX };
    start();
  };
  const move = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const s = slide.current;
    if (!s || s.id !== e.pointerId || phaseRef.current !== "rec") return;
    const raw = Math.min(0, e.clientX - s.sx);
    // It follows your finger, with a little resistance.
    const dx = -Math.pow(-raw, 0.92);
    setVar("--vn-sx", `${dx.toFixed(1)}px`);
    setVar("--vn-sp", Math.min(1, -raw / cancelAt).toFixed(3));
    const past = -raw > cancelAt * 0.6;
    setArmed((a) => (a === past ? a : past));
    if (-raw > cancelAt) cancel();
  };
  const up = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const s = slide.current;
    if (!s || s.id !== e.pointerId) return;
    setVar("--vn-sp", "0");
    finish(true);
  };

  const keyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if ((e.key === " " || e.key === "Enter") && !e.repeat) {
      e.preventDefault();
      start();
    } else if (e.key === "Escape") {
      e.preventDefault();
      cancel();
    }
  };
  const keyUp = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (e.key === " " || e.key === "Enter") finish(true);
  };

  const sendText = () => {
    const t = text.trim();
    if (!t) return;
    const id = nextId.current++;
    setMsgs((m) => [...m, { id, from: "me" as const, kind: "text" as const, text: t, time: clock() }].slice(-4));
    setText("");
    blip({ f: 520, to: 1250, d: 0.055, g: 0.03 });
  };

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="vn"
        data-phase={phase}
        data-armed={armed}
        style={{ "--vn-tone": tone } as CSSProperties}
      >
        <header className="vn-head">
          <span className="vn-avatar" aria-hidden>
            {contact.split(" ").map((w) => w[0]).slice(0, 2).join("")}
          </span>
          <span className="vn-who">
            <span className="vn-name">{contact}</span>
            <span className="vn-status">{phase === "rec" ? "You're recording…" : "online"}</span>
          </span>
        </header>

        <div className="vn-log" role="log" aria-live="polite" aria-label={`Chat with ${contact}`}>
          {msgs.map((m) =>
            m.kind === "text" ? (
              <div key={m.id} className="vn-msg" data-from={m.from}>
                <div className="vn-bubble vn-text">
                  {m.text}
                  <span className="vn-time">{m.time}</span>
                </div>
              </div>
            ) : (
              <div key={m.id} className="vn-msg" data-from="me">
                <VoiceBubble seconds={m.seconds} bars={m.bars} time={m.time} blip={blip} />
              </div>
            ),
          )}
        </div>

        <div className="vn-bar">
          <div className="vn-field" aria-hidden={phase !== "idle"}>
            <input
              className="vn-input"
              placeholder="Message"
              aria-label="Message"
              value={text}
              tabIndex={phase === "idle" ? 0 : -1}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  sendText();
                }
              }}
            />
          </div>

          <div className="vn-rec" aria-hidden>
            <span className="vn-lead">
              <span className="vn-dot" />
              <svg className="vn-bin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path className="vn-bin-lid" d="M4 7h16M9.5 7V4.5h5V7" />
                <path d="M6 7l1 12.2A2 2 0 0 0 9 21h6a2 2 0 0 0 2-1.8L18 7M10 11v6M14 11v6" />
              </svg>
            </span>
            <span className="vn-clock">{mmss(secs)}</span>
            <span className="vn-gone">Discarded</span>
            <span className="vn-live">
              {live.map((v, i) => (
                <i key={i} style={{ transform: `scaleY(${Math.max(0.12, Math.min(1, v * 1.15)).toFixed(3)})` }} />
              ))}
            </span>
          </div>

          <div className="vn-slide" aria-hidden>
            <svg width="12" height="12" viewBox="0 0 12 12">
              <path d="M7.5 2.5L4 6l3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="vn-slide-a">Slide to cancel</span>
            <span className="vn-slide-b">Let go to cancel</span>
          </div>

          <span className="vn-tip" data-show={hint} role="status">
            Hold to record, let go to send
          </span>

          <button
            ref={mic}
            type="button"
            className="vn-mic"
            aria-label={phase === "rec" ? "Recording. Let go to send, Escape to cancel." : "Hold to record a voice note"}
            aria-pressed={phase === "rec"}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={() => cancel()}
            onKeyDown={keyDown}
            onKeyUp={keyUp}
            onBlur={() => phaseRef.current === "rec" && finish(true)}
            onContextMenu={(e) => e.preventDefault()}
          >
            <span className="vn-halo" aria-hidden />
            <span className="vn-face" aria-hidden>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="3" width="6" height="11.5" rx="3" fill="currentColor" stroke="none" />
                <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </>
  );
}

// A sent note: play, the waveform fills as it plays, a speed chip.
function VoiceBubble({ seconds, bars, time, blip }: { seconds: number; bars: number[]; time: string; blip: (b: Blip) => void }) {
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(1);
  const [at, setAt] = useState(0); // seconds in
  const rateRef = useRef(rate);
  rateRef.current = rate;

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = ((now - last) / 1000) * rateRef.current;
      last = now;
      let done = false;
      setAt((a) => {
        const n = a + dt;
        if (n >= seconds) {
          done = true;
          return 0;
        }
        return n;
      });
      if (done) {
        setPlaying(false);
        return;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing, seconds]);

  const f = at / seconds;
  return (
    <div className="vn-bubble vn-voice" data-playing={playing}>
      <button type="button" className="vn-play" aria-label={playing ? "Pause voice note" : "Play voice note"} onClick={() => {
          blip({ f: 1700, to: 1100, d: 0.024, g: 0.03, type: "triangle" });
          setPlaying((p) => !p);
        }}>
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="vn-ico-play">
          <path d="M4 2.6v8.8a.8.8 0 0 0 1.2.7l7-4.4a.8.8 0 0 0 0-1.4l-7-4.4a.8.8 0 0 0-1.2.7Z" />
        </svg>
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="vn-ico-pause">
          <rect x="3" y="2.2" width="2.8" height="9.6" rx="1" />
          <rect x="8.2" y="2.2" width="2.8" height="9.6" rx="1" />
        </svg>
      </button>
      <span className="vn-wave" role="img" aria-label={`Voice note, ${mmss(seconds)}`}>
        {bars.map((b, i) => (
          <i key={i} data-on={i / bars.length < f || (playing && i === 0)} style={{ transform: `scaleY(${b})` }} />
        ))}
      </span>
      <span className="vn-meta">
        <span className="vn-dur">{mmss(playing || at > 0 ? at : seconds)}</span>
        <button
          type="button"
          className="vn-rate"
          aria-label={`Playback speed ${rate}×`}
          onClick={() => {
            blip({ f: 2600, d: 0.014, g: 0.024, noise: true });
            setRate((r) => (r === 1 ? 1.5 : r === 1.5 ? 2 : 1));
          }}
        >
          {rate}×
        </button>
      </span>
      <span className="vn-time">{time}</span>
    </div>
  );
}

const css = `
.vn {
  --vn-tone: #1c1c1e;
  --vn-red: #ff3b2f;
  --vn-lv: 0;
  --vn-sx: 0px;
  --vn-sp: 0;
  position: relative;
  display: flex;
  flex-direction: column;
  width: 344px;
  max-width: 100%;
  height: 284px;
  border-radius: 26px;
  background: #fff;
  color: #17181a;
  font-family: inherit;
  overflow: hidden;
  isolation: isolate;
  box-shadow:
    0 0 0 1px rgb(26 26 26 / .06),
    0 1px 2px rgb(26 26 26 / .05),
    0 22px 44px -26px rgb(26 26 26 / .35);
  -webkit-tap-highlight-color: transparent;
}
.vn *, .vn *::before, .vn *::after { box-sizing: border-box; }

.vn-head { display: flex; align-items: center; gap: 10px; height: 52px; padding: 0 16px; border-bottom: 1px solid rgb(0 0 0 / .06); flex: none; }
.vn-avatar {
  width: 30px; height: 30px; border-radius: 50%;
  display: grid; place-items: center;
  background: #ececeb;
  color: #17181a; font-size: 11px; font-weight: 500;
}
.vn-who { display: flex; flex-direction: column; }
.vn-name { font-size: 14px; font-weight: 500; line-height: 17px; letter-spacing: -0.01em; }
.vn-status { font-size: 11.5px; line-height: 14px; color: #737270; }
.vn[data-phase="rec"] .vn-status { color: var(--vn-red); }

/* ---------- messages ---------- */
.vn-log {
  flex: 1;
  display: flex; flex-direction: column; justify-content: flex-end; gap: 8px;
  padding: 10px 14px 8px;
  overflow: hidden;
  transition: padding-bottom 380ms cubic-bezier(.3, 1.3, .5, 1);
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000 26px);
  mask-image: linear-gradient(to bottom, transparent, #000 26px);
}
/* While recording the chat makes room for the slide hint. */
.vn[data-phase="rec"] .vn-log { padding-bottom: 34px; }
.vn-msg { display: flex; flex: none; }
.vn-msg[data-from="me"] { justify-content: flex-end; }
.vn-msg[data-from="me"]:last-child { animation: vn-send 520ms cubic-bezier(.3, 1.35, .5, 1) both; transform-origin: 100% 100%; }
@keyframes vn-send { from { opacity: 0; transform: translateY(26px) scale(.7); } }
.vn-bubble { position: relative; max-width: 250px; border-radius: 18px; font-size: 13.5px; line-height: 18px; }
.vn-text { padding: 8px 12px; }
.vn-msg[data-from="them"] .vn-bubble { background: #f1f1f1; border-bottom-left-radius: 6px; }
.vn-msg[data-from="me"] .vn-bubble { background: var(--vn-tone); color: #fff; border-bottom-right-radius: 6px; }
.vn-time { display: inline-block; margin-left: 8px; font-size: 10.5px; color: rgb(0 0 0 / .4); font-variant-numeric: tabular-nums; vertical-align: -1px; }
.vn-msg[data-from="me"] .vn-time { color: rgb(255 255 255 / .55); }

.vn-voice { display: grid; grid-template-columns: 32px auto; grid-template-rows: auto auto; column-gap: 9px; align-items: center; padding: 8px 12px 6px 8px; }
.vn-play {
  grid-row: 1 / 3;
  display: grid; place-items: center;
  width: 32px; height: 32px; margin: 0; padding: 0;
  border: 0; border-radius: 50%;
  background: #fff; color: var(--vn-tone);
  cursor: pointer;
  transition: transform 220ms cubic-bezier(.3, 1.5, .5, 1);
}
.vn-play:active { transform: scale(.9); }
.vn-play:focus-visible, .vn-rate:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.vn-play svg { grid-area: 1 / 1; display: block; fill: currentColor; transition: opacity 140ms ease, transform 240ms cubic-bezier(.3, 1.5, .5, 1); }
.vn-ico-play { transform: translateX(1px); }
.vn-voice[data-playing="true"] .vn-ico-play { opacity: 0; transform: scale(.5); }
.vn-voice[data-playing="false"] .vn-ico-pause { opacity: 0; transform: scale(.5); }
.vn-wave { display: flex; align-items: center; gap: 2px; height: 22px; }
.vn-wave i {
  display: block; width: 3px; height: 22px; border-radius: 2px;
  background: rgb(255 255 255 / .38);
  transition: background-color 120ms ease;
}
.vn-wave i[data-on="true"] { background: #fff; }
.vn-meta { display: flex; align-items: center; gap: 6px; margin-top: 3px; }
.vn-dur { font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 10.5px; color: rgb(255 255 255 / .7); font-variant-numeric: tabular-nums; min-width: 26px; }
.vn-rate {
  height: 16px; margin: 0; padding: 0 5px;
  border: 0; border-radius: 8px;
  background: rgb(255 255 255 / .16); color: #fff;
  font: inherit; font-size: 10px; font-weight: 500; line-height: 16px;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
}
.vn-voice .vn-time { position: absolute; right: 12px; bottom: 6px; }

/* ---------- the composer ---------- */
.vn-bar { position: relative; display: flex; align-items: center; gap: 10px; height: 60px; padding: 0 16px 0 12px; flex: none; }
.vn-field {
  flex: 1; height: 40px; border-radius: 20px;
  background: #fff;
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / .08);
  transition: opacity 160ms ease, transform 220ms ease;
}
.vn-input {
  width: 100%; height: 100%; padding: 0 16px;
  border: 0; border-radius: inherit; outline: none;
  background: transparent; color: inherit;
  font: inherit; font-size: 14px;
}
.vn-input::placeholder { color: #a3a2a0; }
.vn-field:focus-within { box-shadow: inset 0 0 0 1.5px var(--vn-tone); }
.vn[data-phase="rec"] .vn-field, .vn[data-phase="cancel"] .vn-field { opacity: 0; transform: scale(.96); pointer-events: none; }

.vn-rec {
  position: absolute; left: 12px; right: 70px; top: 10px; height: 40px;
  display: flex; align-items: center; gap: 8px;
  padding: 0 4px 0 12px;
  pointer-events: none;
  opacity: 0;
  transition: opacity 140ms ease;
}
.vn[data-phase="rec"] .vn-rec, .vn[data-phase="cancel"] .vn-rec { opacity: 1; transition: opacity 180ms ease 60ms; }
.vn-lead { position: relative; width: 18px; height: 18px; display: grid; place-items: center; flex: none; }
.vn-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--vn-red); animation: vn-blink 1s ease-in-out infinite; }
@keyframes vn-blink { 50% { opacity: .25; } }
.vn-bin { position: absolute; inset: 0; color: var(--vn-red); opacity: 0; transform: translateY(6px) scale(.6); }
.vn-bin-lid { transform-origin: 20px 7px; }
.vn-clock { font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; min-width: 32px; transition: opacity 200ms ease; }
.vn-live {
  flex: 1; display: flex; align-items: center; justify-content: flex-end; gap: 2px; height: 26px; overflow: hidden;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 30%);
  mask-image: linear-gradient(to right, transparent, #000 30%);
  transform-origin: 0 50%;
  transition: transform 380ms cubic-bezier(.6, 0, .3, 1), opacity 300ms ease;
}
.vn-live i { display: block; flex: none; width: 3px; height: 26px; border-radius: 2px; background: var(--vn-tone); transform-origin: 50% 50%; transition: transform 80ms linear; }
.vn-live i:last-child { background: var(--vn-red); }

/* Cancelled: the recording folds into the bin, the lid snaps shut. */
.vn[data-phase="cancel"] .vn-live { transform: scaleX(0); opacity: 0; }
.vn[data-phase="cancel"] .vn-clock { opacity: 0; }
.vn-gone {
  position: absolute; left: 42px;
  font-size: 13px; font-weight: 500; color: var(--vn-red);
  opacity: 0; transform: translateX(-6px);
}
.vn[data-phase="cancel"] .vn-gone { opacity: 1; transform: none; transition: opacity 200ms ease 260ms, transform 360ms cubic-bezier(.3, 1.5, .5, 1) 260ms; }
.vn[data-phase="cancel"] .vn-dot { animation: none; opacity: 0; }
.vn[data-phase="cancel"] .vn-bin { opacity: 1; transform: none; transition: transform 380ms cubic-bezier(.3, 1.6, .5, 1) 200ms, opacity 120ms ease 200ms; }
.vn[data-phase="cancel"] .vn-bin-lid { animation: vn-lid 420ms ease 420ms both; }
@keyframes vn-lid { 0% { transform: rotate(-28deg) translateY(-2px); } 60% { transform: rotate(4deg); } 100% { transform: none; } }

/* Slide hint: rides above the bar and follows your finger. */
.vn-slide {
  position: absolute; right: 74px; top: -26px;
  display: inline-flex; align-items: center; gap: 4px;
  height: 26px; padding: 0 10px 0 8px; border-radius: 13px;
  background: #1a1a1a; color: #fff;
  font-size: 12px; font-weight: 500; white-space: nowrap;
  opacity: 0; transform: translate(var(--vn-sx), 8px) scale(.9);
  transition: opacity 140ms ease, transform 160ms ease, background-color 160ms ease;
  pointer-events: none;
}
.vn-slide svg { display: block; animation: vn-nudge 900ms ease-in-out infinite; }
@keyframes vn-nudge { 50% { transform: translateX(-3px); } }
.vn[data-phase="rec"] .vn-slide { opacity: 1; transform: translate(var(--vn-sx), 0); transition: opacity 200ms ease 200ms, transform 0ms, background-color 160ms ease; }
.vn-slide-b { display: none; }
.vn[data-armed="true"] .vn-slide { background: var(--vn-red); }
.vn[data-armed="true"] .vn-slide-a { display: none; }
.vn[data-armed="true"] .vn-slide-b { display: inline; }

.vn-tip {
  position: absolute; right: 10px; bottom: 58px;
  padding: 6px 10px; border-radius: 10px;
  background: #1a1a1a; color: #fff; font-size: 12px; font-weight: 500; white-space: nowrap;
  opacity: 0; transform: translateY(6px) scale(.95); transform-origin: 90% 100%;
  transition: opacity 140ms ease, transform 160ms ease;
  pointer-events: none;
}
.vn-tip[data-show="true"] { opacity: 1; transform: none; transition: opacity 180ms ease, transform 360ms cubic-bezier(.3, 1.5, .5, 1); }

/* The mic follows your finger (no lag: the button moves, no transition while
   recording) and springs home; its face swells on its own spring. */
.vn-mic {
  position: relative;
  z-index: 2;
  display: grid; place-items: center;
  width: 40px; height: 40px; flex: none;
  margin: 0; padding: 0;
  border: 0; border-radius: 50%;
  background: transparent; color: #fff;
  cursor: pointer;
  touch-action: none;
  user-select: none; -webkit-user-select: none; -webkit-touch-callout: none;
  transform: translateX(var(--vn-sx));
  transition: transform 460ms cubic-bezier(.3, 1.5, .5, 1);
}
.vn[data-phase="rec"] .vn-mic { transition: none; }
.vn-mic:focus-visible { outline: 2px solid var(--vn-tone); outline-offset: 3px; }
.vn[data-phase="rec"] .vn-mic:focus-visible { outline-color: var(--vn-red); outline-offset: 12px; }
.vn-face {
  position: absolute; inset: 0; border-radius: 50%;
  display: grid; place-items: center;
  background: var(--vn-tone);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / .18), 0 6px 14px -8px rgb(0 0 0 / .5);
  transition: transform 420ms cubic-bezier(.3, 1.5, .5, 1), background-color 180ms ease;
}
.vn-mic:active .vn-face { transform: scale(.94); }
.vn-face svg { display: block; }
.vn[data-phase="rec"] .vn-face {
  background: var(--vn-red);
  transform: scale(1.4);
  transition: transform 320ms cubic-bezier(.3, 1.7, .5, 1), background-color 140ms ease;
}
.vn-halo {
  position: absolute; inset: -6px; border-radius: 50%;
  background: color-mix(in srgb, var(--vn-red) 22%, transparent);
  opacity: 0;
  transform: scale(calc(.8 + var(--vn-lv) * .7));
  transition: transform 90ms linear, opacity 200ms ease;
}
.vn[data-phase="rec"] .vn-halo { opacity: 1; }
.vn[data-armed="true"] .vn-halo { opacity: .3; }

@media (prefers-reduced-motion: reduce) {
  .vn-msg[data-from="me"]:last-child { animation: vn-fade 200ms ease both; }
  @keyframes vn-fade { from { opacity: 0; } }
  .vn[data-phase="rec"] .vn-face { transform: none; }
  .vn-face { transition: background-color 140ms ease; }
  .vn-mic { transition: none; }
  .vn-halo { display: none; }
  .vn-dot, .vn-slide svg { animation: none; }
  .vn-live { transition: opacity 200ms ease; }
  .vn[data-phase="cancel"] .vn-live { transform: none; }
  .vn[data-phase="cancel"] .vn-bin, .vn-bin { transform: none; transition: opacity 120ms ease; }
  .vn[data-phase="cancel"] .vn-bin-lid { animation: none; }
  .vn-tip, .vn-tip[data-show="true"], .vn-play svg, .vn-play { transition: opacity 140ms ease; transform: none; }
}
`;

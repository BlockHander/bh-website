"use client";
// Construct Design · prompt-input. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=prompt-input

/**
 * PROMPT INPUT
 *
 * The box you talk to an AI through. While it's empty, example prompts roll
 * through the placeholder. As you type it grows smoothly, line by line, and
 * the send button fills in with colour. Press Enter: your words lift away,
 * the arrow flies off and the button becomes a stop square with a ring
 * spinning round it while it thinks.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <PromptInput onSend={(text, files) => ask(text, files)} />
 *
 * Props
 *   tone         the send button's colour                    "#17181a"
 *   surface      "light" or "dark" box                       "light"
 *   prompts      the examples the placeholder cycles through  four product prompts
 *   files        attachments to start with                   ["launch-notes.md"]
 *   onSend       called with (text, files) when you send
 *   onStop       called if you press stop while it thinks
 *   sound        a soft rising whoosh on send, a click on stop and on removing a chip
 *                (silent under <html data-cd-mute="1">)         true
 *   autoplay     types a prompt and sends it by itself while nobody's there  true
 *
 * Autoplay: only while it's on screen, the pointer is away and nothing in it
 * has focus. It types a prompt, the box grows, the button fills, it sends
 * and "thinks", silently, and never calls onSend. The moment you arrive it
 * stops and hands you an empty box. Remove it with autoplay={false}.
 *
 * The demo "thinks" for 1.5s and then resets so it can be played again. In
 * your app, keep `busy` true until your response streams in instead.
 *
 * Keyboard: Enter sends, Shift+Enter adds a line, Tab reaches the attach
 * button, each chip's remove button and send / stop. Reduced motion: the
 * placeholder crossfades instead of rolling, nothing springs or lifts.
 */

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

type Props = {
  tone?: string;
  surface?: "light" | "dark";
  prompts?: string[];
  files?: string[];
  onSend?: (text: string, files: string[]) => void;
  onStop?: () => void;
  sound?: boolean;
  autoplay?: boolean;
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


// Measuring has to happen before paint, but useLayoutEffect warns on the server.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const DEFAULT_PROMPTS = [
  "Summarise this thread in three bullets",
  "Draft a reply to Marco, friendly but firm",
  "Turn these notes into a launch checklist",
  "Find the bug in my checkout flow",
];
// What the paperclip adds, in order (a stand-in for a real file picker).
const DEMO_FILES = ["launch-notes.md", "checkout.tsx", "q3-numbers.csv"];
// What the autoplay types, one after another (two of them run onto a second line).
const DEMO_TYPED = [
  "Rewrite the pricing page so the yearly plan reads as the obvious choice",
  "Find the bug in my checkout flow",
  "Turn these notes into a launch checklist with an owner and a date for each step",
];
const LINE = 24; // px, one line of text
const MAX_LINES = 6;
const THINK_MS = 1500;

type Chip = { name: string; leaving?: boolean };

export default function PromptInput({
  tone = "#17181a",
  surface = "light",
  prompts = DEFAULT_PROMPTS,
  files = ["launch-notes.md"],
  onSend,
  onStop,
  sound = true,
  autoplay = true,
}: Props) {
  const blip = useBlip(sound);
  const root = useRef<HTMLDivElement>(null);
  const demo = useRef(false); // true while the text in the box was typed by the autoplay
  const [byDemo, setByDemo] = useState(false); // the autoplay sent it: nothing is announced
  const [value, setValue] = useState("");
  const [chips, setChips] = useState<Chip[]>(() => files.map((name) => ({ name })));
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState<{ text: string; n: number; top: number } | null>(null);
  const [ph, setPh] = useState(0);
  const [height, setHeight] = useState(LINE);
  const mirror = useRef<HTMLDivElement>(null);
  const area = useRef<HTMLTextAreaElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const id = useId();

  const empty = value.trim() === "";

  // The field's height follows an invisible copy of the text, so it can be
  // animated with a plain CSS transition instead of jumping a line at a time.
  useIsoLayoutEffect(() => {
    const m = mirror.current;
    if (m) setHeight(Math.min(LINE * MAX_LINES, Math.max(LINE, m.offsetHeight)));
  }, [value]);

  // Roll through the example prompts while the box is empty.
  useEffect(() => {
    if (!empty || busy || prompts.length < 2) return;
    const t = setInterval(() => setPh((p) => (p + 1) % prompts.length), 2800);
    return () => clearInterval(t);
  }, [empty, busy, prompts.length]);

  // Demo: think for a moment, then come back. Remove in your app.
  useEffect(() => {
    if (!busy) return;
    const t = setTimeout(() => setBusy(false), THINK_MS);
    return () => clearTimeout(t);
  }, [busy]);

  const send = (auto = false) => {
    if (busy || empty) return;
    const text = value.trim();
    demo.current = false;
    setByDemo(auto);
    if (!auto) onSend?.(text, chips.filter((c) => !c.leaving).map((c) => c.name));
    const top = field.current?.offsetTop ?? 12;
    setSent((s) => ({ text: value, n: (s?.n ?? 0) + 1, top }));
    setValue("");
    if (!auto) blip({ f: 520, to: 1250, d: 0.055, g: 0.03 });
    setBusy(true);
  };

  // AUTOPLAY. `idle` is true while it's on screen, nobody's pointing at it,
  // nothing in it has focus and motion is allowed.
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el || !autoplay || typeof IntersectionObserver === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    let over = false;
    let focused = false;
    const update = () => setIdle(seen && !over && !focused && !mq.matches);
    const io = new IntersectionObserver(([e]) => ((seen = e.isIntersecting), update()), { threshold: 0.4 });
    io.observe(el);
    const enter = () => ((over = true), update());
    const leave = () => ((over = false), update());
    const fin = () => ((focused = true), update());
    const fout = () => ((focused = false), update());
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    mq.addEventListener("change", update);
    return () => {
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      mq.removeEventListener("change", update);
      setIdle(false);
    };
  }, [autoplay]);

  // The demo: type a prompt at a hand's pace, pause, send it, think, rest, next.
  const sendRef = useRef(send);
  sendRef.current = send;
  const demoN = useRef(0);
  const [demoSend, setDemoSend] = useState(0);
  useEffect(() => {
    if (!idle) return;
    let t = 0;
    const start = () => {
      const full = DEMO_TYPED[demoN.current++ % DEMO_TYPED.length];
      demo.current = true;
      let i = 0;
      const type = () => {
        i++;
        setValue(full.slice(0, i));
        if (i < full.length) t = window.setTimeout(type, 26 + ((i * 37) % 5) * 8 + (full[i - 1] === " " ? 30 : 0));
        else
          t = window.setTimeout(() => {
            setDemoSend((n) => n + 1);
            t = window.setTimeout(start, THINK_MS + 2000);
          }, 560);
      };
      type();
    };
    t = window.setTimeout(start, 1200);
    return () => {
      clearTimeout(t);
      // You arrived mid-sentence: the box is yours, and empty.
      if (demo.current) {
        demo.current = false;
        setValue("");
      }
    };
  }, [idle]);
  useEffect(() => {
    if (demoSend && demo.current) sendRef.current(true);
  }, [demoSend]);

  const stop = () => {
    blip({ f: 900, to: 600, d: 0.03, g: 0.03, type: "triangle" });
    setBusy(false);
    onStop?.();
    area.current?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send();
    }
  };

  const attach = () => {
    const next = DEMO_FILES.find((f) => !chips.some((c) => c.name === f));
    if (next) setChips((c) => [...c, { name: next }]);
  };

  const remove = (name: string) => {
    blip({ f: 2400, d: 0.018, g: 0.025, noise: true });
    setChips((c) => c.map((x) => (x.name === name ? { ...x, leaving: true } : x)));
    setTimeout(() => setChips((c) => c.filter((x) => x.name !== name)), 170);
    area.current?.focus();
  };

  const canAttach = DEMO_FILES.some((f) => !chips.some((c) => c.name === f));
  const buttonState = busy ? "stop" : empty ? "empty" : "ready";

  return (
    <>
      <style>{css}</style>
      <div ref={root} className="pi" data-surface={surface} data-busy={busy} style={{ "--tone": tone } as CSSProperties}>
        {chips.length > 0 && (
          <ul className="pi-chips" aria-label="Attached files">
            {chips.map((c) => (
              <li key={c.name} className="pi-chip" data-leaving={c.leaving || undefined}>
                <FileTag name={c.name} />
                <span className="pi-chip-name">{c.name}</span>
                <button type="button" className="pi-chip-x" aria-label={`Remove ${c.name}`} onClick={() => remove(c.name)}>
                  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
                    <path d="M2 2l6 6M8 2l-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}

        <div ref={field} className="pi-field" style={{ height }}>
          <textarea
            ref={area}
            className="pi-area"
            rows={1}
            value={value}
            onChange={(e) => {
              demo.current = false;
              setValue(e.target.value);
            }}
            onKeyDown={onKeyDown}
            aria-label="Message"
            aria-describedby={`${id}-k`}
            style={{ height, overflowY: height >= LINE * MAX_LINES ? "auto" : "hidden" }}
          />
          {/* the measuring copy: same width, font and wrapping as the textarea */}
          <div ref={mirror} className="pi-mirror" aria-hidden>
            {value + "​"}
          </div>
          <div className="pi-ph" aria-hidden data-hide={!empty || busy}>
            {prompts.map((p, i) => (
              <span key={p} className="pi-ph-line" data-state={i === ph ? "in" : i === (ph - 1 + prompts.length) % prompts.length ? "out" : "wait"}>
                {p}
              </span>
            ))}
          </div>
        </div>

        {/* what you sent, lifting away out of the box */}
        {sent && (
          <div key={sent.n} className="pi-ghost" style={{ top: sent.top }} aria-hidden>
            {sent.text}
          </div>
        )}

        <div className="pi-bar">
          <button type="button" className="pi-tool" aria-label="Attach a file" aria-disabled={!canAttach} onClick={canAttach ? attach : undefined}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M20.5 11.5l-8.2 8.2a5.2 5.2 0 0 1-7.4-7.4l8.6-8.6a3.5 3.5 0 0 1 4.9 4.9l-8.6 8.6a1.7 1.7 0 0 1-2.4-2.4l7.9-7.9" />
            </svg>
          </button>

          <div className="pi-status">
            <span className="pi-keys" id={`${id}-k`} data-show={!busy}>
              <kbd>Shift</kbd>
              <kbd>↵</kbd> new line
            </span>
            <span className="pi-thinking" data-show={busy} aria-live={byDemo ? "off" : "polite"}>
              {busy ? "Thinking" : ""}
            </span>
          </div>

          <button
            type="button"
            className="pi-send"
            data-state={buttonState}
            aria-label={busy ? "Stop" : "Send message"}
            aria-disabled={!busy && empty}
            onClick={busy ? stop : () => send()}
          >
            <span className="pi-send-fill" aria-hidden />
            <svg className="pi-ring" viewBox="0 0 48 48" aria-hidden>
              <circle cx="24" cy="24" r="22" />
            </svg>
            <svg className="pi-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 19V5M5.5 11.5L12 5l6.5 6.5" />
            </svg>
            <span className="pi-stop" aria-hidden />
          </button>
        </div>
      </div>
    </>
  );
}

// A little coloured tab with the file's extension, like a paper label.
function FileTag({ name }: { name: string }) {
  const ext = (name.split(".").pop() ?? "").toLowerCase();
  const colour = ext === "md" ? "#17181a" : ext === "csv" ? "#2f9e5f" : ext === "tsx" || ext === "ts" ? "#3178c6" : "#e5484d";
  return (
    <span className="pi-tag" style={{ background: colour }} aria-hidden>
      {ext.slice(0, 3)}
    </span>
  );
}

const css = `
.pi {
  --bg: #fff;
  --fg: #17181a;
  --muted: color-mix(in srgb, #17181a 42%, transparent);
  --line: color-mix(in srgb, #17181a 11%, transparent);
  --chip: color-mix(in srgb, #17181a 5%, transparent);
  --idle: color-mix(in srgb, #17181a 7%, transparent);
  --idle-fg: color-mix(in srgb, #17181a 32%, transparent);
  position: relative;
  box-sizing: border-box;
  width: 380px;
  max-width: 100%;
  padding: 12px 12px 10px;
  border-radius: 22px;
  background: var(--bg);
  color: var(--fg);
  font-family: inherit;
  text-align: left;
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, #17181a 6%, transparent),
    0 12px 32px -14px color-mix(in srgb, #17181a 26%, transparent);
  transition: box-shadow 220ms ease;
}
.pi[data-surface="dark"] {
  --bg: #17181a;
  --fg: #f4f4f3;
  --muted: color-mix(in srgb, #f4f4f3 46%, transparent);
  --line: color-mix(in srgb, #f4f4f3 12%, transparent);
  --chip: color-mix(in srgb, #f4f4f3 8%, transparent);
  --idle: color-mix(in srgb, #f4f4f3 10%, transparent);
  --idle-fg: color-mix(in srgb, #f4f4f3 38%, transparent);
  box-shadow:
    0 0 0 1px #17181a,
    inset 0 1px 0 color-mix(in srgb, #f4f4f3 10%, transparent),
    0 14px 34px -14px color-mix(in srgb, #17181a 60%, transparent);
}
.pi:focus-within {
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--tone) 55%, var(--line)),
    0 0 0 4px color-mix(in srgb, var(--tone) 13%, transparent),
    0 12px 32px -14px color-mix(in srgb, #17181a 26%, transparent);
}

/* chips */
.pi-chips { position: relative; z-index: 1; display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 8px; padding: 0; list-style: none; }
.pi-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 30px;
  padding: 0 4px 0 5px;
  border-radius: 10px;
  background: linear-gradient(var(--chip), var(--chip)), var(--bg);
  box-shadow: inset 0 0 0 1px var(--line);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  animation: pi-chip-in 360ms cubic-bezier(.3, 1.4, .5, 1) both;
  transition: opacity 160ms ease, transform 160ms ease;
}
.pi-chip[data-leaving] { opacity: 0; transform: scale(.85); }
@keyframes pi-chip-in { from { opacity: 0; transform: scale(.7) translateY(4px); } }
.pi-tag {
  display: inline-grid;
  place-items: center;
  height: 20px;
  min-width: 26px;
  padding: 0 4px;
  border-radius: 5px;
  color: #fff;
  font: 700 9px/1 ui-monospace, "SF Mono", Menlo, monospace;
  letter-spacing: .04em;
  text-transform: uppercase;
  box-sizing: border-box;
}
.pi-chip-name { max-width: 150px; overflow: hidden; text-overflow: ellipsis; }
.pi-chip-x {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  transition: background-color 150ms ease, color 150ms ease;
}
.pi-chip-x svg { display: block; }
.pi-chip-x:hover { background: var(--idle); color: var(--fg); }
.pi-chip-x:focus-visible { outline: 2px solid var(--tone); outline-offset: 1px; }

/* the field */
.pi-field {
  position: relative;
  overflow: hidden;
  margin: 0 4px;
  transition: height 240ms cubic-bezier(.2, .9, .3, 1);
}
.pi-area, .pi-mirror {
  box-sizing: border-box;
  width: 100%;
  margin: 0;
  padding: 0;
  font: inherit;
  font-size: 15px;
  line-height: ${LINE}px;
  letter-spacing: -0.005em;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.pi-area {
  display: block;
  border: 0;
  outline: none;
  resize: none;
  background: transparent;
  color: var(--fg);
  caret-color: var(--tone);
  scrollbar-width: thin;
}
.pi-mirror { position: absolute; top: 0; left: 0; visibility: hidden; pointer-events: none; }

/* the rolling placeholder */
.pi-ph { position: absolute; inset: 0 0 auto 0; height: ${LINE}px; pointer-events: none; transition: opacity 120ms ease; }
.pi-ph[data-hide="true"] { opacity: 0; transition-duration: 60ms; }
.pi-ph-line {
  position: absolute;
  inset: 0;
  overflow: hidden;
  font-size: 15px;
  line-height: ${LINE}px;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: var(--muted);
  opacity: 0;
  transform: translateY(70%);
  filter: blur(2px);
  transition: transform 520ms cubic-bezier(.2, .9, .3, 1.1), opacity 420ms ease, filter 420ms ease;
}
.pi-ph-line[data-state="in"] { opacity: 1; transform: none; filter: none; transition-delay: 90ms; }
.pi-ph-line[data-state="out"] { transform: translateY(-70%); transition-duration: 300ms; transition-timing-function: cubic-bezier(.5, 0, .9, .5); }

/* the sent text lifting away */
.pi-ghost {
  position: absolute;
  left: 16px;
  right: 16px;
  max-height: ${LINE * MAX_LINES}px;
  overflow: hidden;
  font-size: 15px;
  line-height: ${LINE}px;
  white-space: pre-wrap;
  color: var(--fg);
  pointer-events: none;
  z-index: 0;
  animation: pi-lift 460ms cubic-bezier(.2, .7, .3, 1) forwards;
}
@keyframes pi-lift {
  0% { opacity: 1; transform: none; filter: none; }
  100% { opacity: 0; transform: translateY(-24px) scale(.97); filter: blur(4px); }
}

/* the bar */
.pi-bar { display: flex; align-items: center; gap: 8px; margin-top: 10px; }
.pi-tool {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 11px;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  transition: background-color 150ms ease, color 150ms ease, transform 200ms cubic-bezier(.3, 1.4, .5, 1);
}
.pi-tool svg { display: block; }
.pi-tool:hover { background: var(--idle); color: var(--fg); }
.pi-tool:active { transform: scale(.94); }
.pi-tool[aria-disabled="true"] { opacity: .4; cursor: default; }
.pi-tool:focus-visible, .pi-send:focus-visible { outline: 2px solid var(--tone); outline-offset: 2px; }

.pi-status { position: relative; flex: 1; height: 20px; min-width: 0; }
.pi-keys, .pi-thinking {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 3px;
  font-size: 12px;
  white-space: nowrap;
  color: var(--muted);
  transition: opacity 200ms ease, transform 260ms cubic-bezier(.2, .9, .3, 1);
}
.pi-keys { opacity: 0; transform: translateY(3px); }
.pi:focus-within .pi-keys[data-show="true"] { opacity: 1; transform: none; }
.pi-keys kbd {
  display: inline-grid;
  place-items: center;
  height: 18px;
  min-width: 18px;
  padding: 0 4px;
  box-sizing: border-box;
  border-radius: 5px;
  background: var(--chip);
  box-shadow: inset 0 0 0 1px var(--line);
  font: 500 10.5px/1 ui-monospace, "SF Mono", Menlo, monospace;
  color: var(--fg);
}
.pi-keys kbd + kbd { margin-right: 3px; }
.pi-thinking {
  opacity: 0;
  transform: translateY(4px);
  font-size: 13px;
  font-weight: 500;
  padding-right: 4px;
  color: transparent;
  background: linear-gradient(100deg, var(--muted) 35%, var(--fg) 50%, var(--muted) 65%) 0 0 / 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
}
.pi-thinking[data-show="true"] { opacity: 1; transform: none; animation: pi-sheen 1.3s linear infinite; }
@keyframes pi-sheen { from { background-position: 100% 0; } to { background-position: -50% 0; } }

/* the send button: idle → ready (fills) → stop (arrow flies, square lands) */
.pi-send {
  position: relative;
  display: grid;
  place-items: center;
  flex: none;
  width: 36px;
  height: 36px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--idle);
  color: var(--idle-fg);
  cursor: pointer;
  transition: transform 220ms cubic-bezier(.3, 1.4, .5, 1), color 200ms ease;
}
.pi-send[data-state="empty"] { cursor: default; }
.pi-send:not([data-state="empty"]):active { transform: scale(.92); }
.pi-send > * { grid-area: 1 / 1; }
.pi-send-fill {
  width: 100%;
  height: 100%;
  border-radius: inherit;
  background: var(--tone);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .22), 0 6px 14px -6px var(--tone);
  opacity: 0;
  transform: scale(.4);
  transition: transform 260ms cubic-bezier(.5, 0, .7, .4), opacity 160ms ease;
}
.pi-send:not([data-state="empty"]) { color: #fff; }
.pi-send:not([data-state="empty"]) .pi-send-fill {
  opacity: 1;
  transform: none;
  transition: transform 420ms cubic-bezier(.3, 1.5, .5, 1), opacity 120ms ease;
}
.pi-arrow {
  position: relative;
  display: block;
  transform: translateY(1px) scale(.92);
  transition: transform 380ms cubic-bezier(.3, 1.5, .5, 1), opacity 160ms ease;
}
.pi-send[data-state="ready"] .pi-arrow { transform: none; }
.pi-send[data-state="stop"] .pi-arrow {
  opacity: 0;
  transform: translateY(-22px);
  transition: transform 300ms cubic-bezier(.5, 0, .8, .3), opacity 220ms 60ms ease;
}
.pi-stop {
  position: relative;
  width: 11px;
  height: 11px;
  border-radius: 3px;
  background: #fff;
  opacity: 0;
  transform: scale(0) rotate(-45deg);
  transition: transform 160ms ease, opacity 120ms ease;
}
.pi-send[data-state="stop"] .pi-stop {
  opacity: 1;
  transform: none;
  transition: transform 460ms 140ms cubic-bezier(.3, 1.6, .5, 1), opacity 120ms 140ms ease;
}
.pi-ring {
  position: absolute;
  inset: -6px;
  width: 48px;
  height: 48px;
  overflow: visible;
  opacity: 0;
  transform: scale(.8);
  transition: opacity 160ms ease, transform 200ms ease;
}
.pi-ring circle {
  fill: none;
  stroke: var(--tone);
  stroke-width: 2.25;
  stroke-linecap: round;
  stroke-dasharray: 46 92;
  transform-origin: 24px 24px;
}
.pi-send[data-state="stop"] .pi-ring { opacity: 1; transform: none; transition: opacity 200ms 120ms ease, transform 420ms 120ms cubic-bezier(.3, 1.4, .5, 1); }
.pi-send[data-state="stop"] .pi-ring circle { animation: pi-spin 900ms linear infinite; }
@keyframes pi-spin { to { transform: rotate(360deg); } }

@media (prefers-reduced-motion: reduce) {
  .pi-ph-line { transform: none !important; filter: none !important; transition: opacity 300ms ease; }
  .pi-field { transition: none; }
  .pi-ghost { animation: pi-fade 200ms ease forwards; }
  @keyframes pi-fade { to { opacity: 0; } }
  .pi-chip { animation: none; }
  .pi-send, .pi-send *, .pi-tool, .pi-keys, .pi-thinking { transition-duration: 1ms !important; transition-delay: 0ms !important; }
  .pi-thinking[data-show="true"] { animation: none; color: var(--muted); }
  .pi-send[data-state="stop"] .pi-ring circle { animation-duration: 2.4s; }
}
`;

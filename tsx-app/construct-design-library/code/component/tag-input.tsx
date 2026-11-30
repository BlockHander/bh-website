"use client";
// Construct Design · tag-input. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=tag-input

/**
 * TAG INPUT
 *
 * A tag field with no box. You type straight onto the page in large type;
 * press Enter or a comma and the word is wrapped where it stands: a pill
 * closes round it with a pop, dipped in ink, and dries to white. Backspace
 * on an empty line does the opposite: the last tag opens and its word is
 * back under your caret, ready to fix. A suggestion ghosts in ahead of
 * what you type (Tab takes it). Remove one from the middle and it is
 * squashed flat while the others spring over. A word you already have
 * shakes its head. Left alone, it types and tidies by itself.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <TagInput label="Topics" defaultTags={["Motion"]} onChange={setTopics} />
 *
 * Props
 *   label        the small line above (and the field's name)   "Topics"
 *   defaultTags  the tags it starts with                       three topics
 *   suggestions  words it offers ahead of your typing          twelve topics
 *   max          how many tags fit                             6
 *   tone         the ink a new tag is born in                  "#17181a"
 *   autoplay     type by itself while nobody touches it        true
 *   sound        a pop on add, a low note on remove            true
 *   onChange     called with the new list
 *
 * Keyboard: Enter or comma adds; Tab or → at the end takes the ghost;
 * Backspace on an empty line turns the last tag back into text; pasting
 * "a, b, c" adds three. Every tag has a real remove button. Reduced
 * motion: nothing pops, slides or plays on its own.
 */

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ClipboardEvent as ReactClipboardEvent, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent } from "react";

type Props = {
  label?: string;
  defaultTags?: string[];
  suggestions?: string[];
  max?: number;
  tone?: string;
  autoplay?: boolean;
  sound?: boolean;
  onChange?: (tags: string[]) => void;
};

const DEFAULT_TAGS = ["Design systems", "Motion", "Accessibility"];
const DEFAULT_SUGGESTIONS = ["Typography", "Prototyping", "Research", "Design systems", "Motion", "Accessibility", "Colour", "Microcopy", "Interaction", "Icons", "Illustration", "Product strategy"];

/* ── Sound ─────────────────────────────────────────────────────────────
   A tiny synthesized voice, no files. Silent until someone has interacted
   with the page, and while <html data-cd-mute="1"> is set. */
type Voice = { f: number; to?: number; ms?: number; gain?: number; wave?: OscillatorType; noise?: boolean; q?: number; at?: number };
let audio: AudioContext | null = null;
function voice(v: Voice) {
  if (typeof window === "undefined" || document.documentElement.dataset.cdMute === "1") return;
  const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
  if (ua && !ua.hasBeenActive) return;
  try {
    if (!audio) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      audio = new AC();
    }
    const ac = audio;
    if (ac.state === "suspended") void ac.resume();
    const t = ac.currentTime + 0.004 + (v.at ?? 0) / 1000;
    const d = Math.min(60, v.ms ?? 30) / 1000;
    const env = ac.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(Math.min(0.06, v.gain ?? 0.03), t + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, t + d);
    env.connect(ac.destination);
    let src: AudioScheduledSourceNode;
    if (v.noise) {
      const len = Math.ceil(ac.sampleRate * d);
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
      const s = ac.createBufferSource();
      s.buffer = buf;
      const bp = ac.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = v.f;
      bp.Q.value = v.q ?? 1.4;
      s.connect(bp);
      bp.connect(env);
      src = s;
    } else {
      const o = ac.createOscillator();
      o.type = v.wave ?? "sine";
      o.frequency.setValueAtTime(v.f, t);
      if (v.to) o.frequency.exponentialRampToValueAtTime(v.to, t + d);
      o.connect(env);
      src = o;
    }
    src.start(t);
    src.stop(t + d + 0.02);
  } catch {
    /* sound is a nicety; never let it break the control */
  }
}

/* ── Motion ────────────────────────────────────────────────────────────
   A real spring as an easing curve where the browser has linear(), and a
   bezier that overshoots where it doesn't. */
const SPRING = "linear(0, 0.035 2.1%, 0.141 4.4%, 0.723 12.9%, 0.938 16.7%, 1.077 20.6%, 1.149 24.3%, 1.163 27%, 1.154 29.9%, 1.129 32.8%, 1.051 39.6%, 1.017 43.1%, 0.991 47%, 0.977 51%, 0.974 53.8%, 0.975 57.1%, 0.997 69.8%, 1.003 76.9%, 1.004 83.8%, 1)";
function move(el: Element | null | undefined, frames: Keyframe[], ms: number, soft = true) {
  if (!el || typeof el.animate !== "function") return;
  if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try {
    el.animate(frames, { duration: ms, easing: soft ? SPRING : "cubic-bezier(.3,0,.6,1)" });
  } catch {
    el.animate(frames, { duration: ms * 0.7, easing: soft ? "cubic-bezier(.3,1.5,.5,1)" : "ease-in" });
  }
}

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

export default function TagInput({
  label = "Topics",
  defaultTags = DEFAULT_TAGS,
  suggestions = DEFAULT_SUGGESTIONS,
  max = 6,
  tone = "#17181a",
  autoplay = true,
  sound = true,
  onChange,
}: Props) {
  const [tags, setTags] = useState<string[]>(() => defaultTags.slice(0, max));
  const [value, setValue] = useState("");
  const [fresh, setFresh] = useState<string | null>(null);
  const [auto, setAuto] = useState(false); // it is typing by itself: draw our own caret
  const [said, setSaid] = useState("");

  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const field = useRef<HTMLSpanElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const chips = useRef(new Map<string, HTMLElement>());
  const before = useRef(new Map<string, DOMRect>()); // where everything was, for the slide
  const born = useRef<string | null>(null);
  const opened = useRef(false);
  const quiet = useRef(false);
  const live = useRef({ tags, value });
  live.current = { tags, value };

  const rest = (() => {
    const v = value;
    if (!v.trim() || tags.length >= max) return "";
    const hit = suggestions.find((s) => s.toLowerCase().startsWith(v.toLowerCase()) && s.length > v.length && !tags.some((t) => same(t, s)));
    return hit ? hit.slice(v.length) : "";
  })();

  const snap = () => {
    before.current.clear();
    chips.current.forEach((el, key) => before.current.set(key, el.getBoundingClientRect()));
    if (field.current) before.current.set("\u0000field", field.current.getBoundingClientRect());
  };

  const commit = useCallback(
    (next: string[]) => {
      setTags(next);
      if (!quiet.current) onChange?.(next);
    },
    [onChange],
  );

  const nope = (el: Element | null | undefined) => {
    move(el, [{ transform: "translateX(0)" }, { transform: "translateX(-5px)" }, { transform: "translateX(5px)" }, { transform: "translateX(-3px)" }, { transform: "translateX(0)" }], 300, false);
    if (sound && !quiet.current) {
      voice({ f: 190, ms: 34, gain: 0.035, wave: "triangle" });
      voice({ f: 170, ms: 34, gain: 0.035, wave: "triangle", at: 70 });
    }
  };

  const add = useCallback(
    (raw: string) => {
      const text = raw.trim().replace(/\s+/g, " ");
      const now = live.current.tags;
      if (!text) return false;
      const twin = now.find((t) => same(t, text));
      if (twin) {
        nope(chips.current.get(twin));
        return false;
      }
      if (now.length >= max) {
        nope(count.current);
        return false;
      }
      snap();
      born.current = text;
      setFresh(text);
      setValue("");
      commit([...now, text]);
      setSaid(`Added ${text}`);
      if (sound && !quiet.current) voice({ f: 520, to: 780, ms: 42, gain: 0.04, wave: "triangle" });
      return true;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [commit, max, sound],
  );

  /* the last tag opens and its word is back under the caret */
  const open = useCallback(() => {
    const now = live.current.tags;
    const lastTag = now[now.length - 1];
    if (!lastTag) return;
    snap();
    opened.current = true;
    setValue(lastTag);
    commit(now.slice(0, -1));
    setSaid(`Editing ${lastTag}`);
    if (sound && !quiet.current) voice({ f: 420, to: 300, ms: 38, gain: 0.03, wave: "triangle" });
  }, [commit, sound]);

  const remove = useCallback(
    (tag: string) => {
      const el = chips.current.get(tag);
      const out = () => {
        snap();
        commit(live.current.tags.filter((t) => t !== tag));
        setSaid(`Removed ${tag}`);
      };
      if (sound && !quiet.current) voice({ f: 300, to: 170, ms: 44, gain: 0.035 });
      const still = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!el || still || typeof el.animate !== "function") return out();
      /* squashed flat, then gone; the others spring over the gap */
      const a = el.animate([{ transform: "scale(1)", opacity: 1 }, { transform: "scale(1.12,.56)", opacity: 1, offset: 0.4 }, { transform: "scale(.3,.1)", opacity: 0 }], { duration: 210, easing: "cubic-bezier(.4,0,.7,1)", fill: "forwards" });
      a.onfinish = out;
    },
    [commit, sound],
  );

  /* after every change: whatever moved slides from where it was, the new tag pops */
  useLayoutEffect(() => {
    const was = before.current;
    if (!was.size) return;
    chips.current.forEach((el, key) => {
      const r = el.getBoundingClientRect();
      const p = was.get(key);
      if (key === born.current) {
        move(el, [{ transform: "translateX(-15px) scale(.9)" }, { transform: "none" }], 620);
        move(el.querySelector(".tgi-x"), [{ transform: "scale(0)" }, { transform: "scale(0)", offset: 0.3 }, { transform: "none" }], 620);
      } else if (p && (Math.abs(p.left - r.left) > 0.5 || Math.abs(p.top - r.top) > 0.5)) {
        move(el, [{ transform: `translate(${p.left - r.left}px, ${p.top - r.top}px)` }, { transform: "none" }], 560);
      }
    });
    const f = field.current;
    const pf = was.get("\u0000field");
    if (f && pf) {
      const r = f.getBoundingClientRect();
      if (opened.current) move(f, [{ transform: "translateX(15px)" }, { transform: "none" }], 520);
      else if (Math.abs(pf.top - r.top) > 0.5 && !born.current) move(f, [{ transform: `translate(${pf.left - r.left}px, ${pf.top - r.top}px)` }, { transform: "none" }], 520);
      else if (born.current) move(f, [{ transform: "translateX(-22px)", opacity: 0 }, { transform: "none", opacity: 1 }], 520);
    }
    born.current = null;
    opened.current = false;
    was.clear();
  }, [tags]);

  /* the ink dries */
  useEffect(() => {
    if (!fresh) return;
    const t = window.setTimeout(() => setFresh(null), 380);
    return () => window.clearTimeout(t);
  }, [fresh]);

  const onKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    const el = e.currentTarget;
    const atEnd = el.selectionStart === value.length && el.selectionEnd === value.length;
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      add(value);
    } else if ((e.key === "Tab" || (e.key === "ArrowRight" && atEnd)) && rest) {
      e.preventDefault();
      add(value + rest);
    } else if (e.key === "Backspace" && value === "" && tags.length) {
      e.preventDefault();
      open();
    } else if (e.key === "Escape" && value) {
      setValue("");
    }
  };

  const onPaste = (e: ReactClipboardEvent<HTMLInputElement>) => {
    const text = e.clipboardData.getData("text");
    if (!/[,\n;]/.test(text)) return;
    e.preventDefault();
    let now = live.current.tags;
    const fromPaste: string[] = [];
    for (const part of text.split(/[,\n;]+/)) {
      const t = part.trim();
      if (!t || now.length + fromPaste.length >= max || [...now, ...fromPaste].some((x) => same(x, t))) continue;
      fromPaste.push(t);
    }
    if (!fromPaste.length) return;
    snap();
    now = [...now, ...fromPaste];
    born.current = fromPaste[fromPaste.length - 1];
    setFresh(born.current);
    commit(now);
    if (sound) voice({ f: 520, to: 780, ms: 42, gain: 0.04, wave: "triangle" });
  };

  /* ── Self-play ───────────────────────────────────────────────────────
     While nobody touches it, it types two tags (taking a suggestion on the
     way), then opens them again and rubs them out. It stops the moment a
     pointer or focus arrives. Demo behaviour: set autoplay={false} to drop it. */
  const api = useRef({ add, open });
  api.current = { add, open };
  useEffect(() => {
    const el = root.current;
    if (!el || !autoplay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let run = 0;
    let timer = 0;
    let hands = false;
    let seen = false;
    const start = () => {
      window.clearTimeout(timer);
      if (hands || !seen) return;
      const me = ++run;
      const ok = () => me === run;
      const wait = (ms: number) => new Promise<void>((res) => window.setTimeout(res, ms));
      const base = live.current.tags.length;
      quiet.current = true;
      setAuto(true);
      void (async () => {
        await wait(700);
        while (ok()) {
          const words = suggestions.filter((s) => !live.current.tags.some((t) => same(t, s))).slice(0, 2);
          for (let w = 0; w < words.length && ok(); w++) {
            const word = words[w];
            const typed = w === 0 ? Math.min(3, word.length) : word.length; // the first one takes the ghost
            for (let i = 1; i <= typed && ok(); i++) {
              setValue(word.slice(0, i));
              await wait(95);
            }
            if (!ok()) return;
            await wait(w === 0 ? 620 : 260);
            if (!ok()) return;
            api.current.add(word);
            await wait(1050);
          }
          await wait(900);
          while (ok() && live.current.tags.length > base) {
            api.current.open();
            await wait(330);
            while (ok() && live.current.value.length) {
              setValue(live.current.value.slice(0, -1));
              await wait(34);
            }
            await wait(260);
          }
          await wait(900);
        }
      })();
    };
    const stop = () => {
      run++;
      window.clearTimeout(timer);
      if (quiet.current && live.current.value) setValue("");
      quiet.current = false;
      setAuto(false);
    };
    const enter = () => {
      hands = true;
      stop();
    };
    const leave = () => {
      if (el.matches(":hover") || el.querySelector(":focus-visible")) return; // still here
      hands = false;
      window.clearTimeout(timer);
      timer = window.setTimeout(start, 2600);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) timer = window.setTimeout(start, 500);
      else stop();
    }, { threshold: 0.4 });
    io.observe(el);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerdown", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", enter);
    el.addEventListener("focusout", leave);
    return () => {
      run++;
      window.clearTimeout(timer);
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", enter);
      el.removeEventListener("focusout", leave);
    };
  }, [autoplay, suggestions]);

  const full = tags.length >= max;
  const hint = full ? "" : tags.length ? "Add another" : "Add a topic";

  return (
    <div
      ref={root}
      className="tgi"
      data-auto={auto || undefined}
      data-full={full || undefined}
      style={{ "--tgi-tone": tone } as CSSProperties}
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest("button, input")) return;
        e.preventDefault();
        input.current?.focus();
      }}
    >
      <style>{css}</style>
      <div className="tgi-head">
        <span className="tgi-label">{label}</span>
        <span ref={count} className="tgi-count">
          {tags.length}
          <span> / {max}</span>
        </span>
      </div>
      <div className="tgi-flow">
        <span role="list" className="tgi-list">
          {tags.map((t) => (
            <span
              key={t}
              role="listitem"
              className="tgi-chip"
              data-fresh={fresh === t || undefined}
              ref={(el) => {
                if (el) chips.current.set(t, el);
                else chips.current.delete(t);
              }}
            >
              <span className="tgi-word">{t}</span>
              <button type="button" className="tgi-x" aria-label={`Remove ${t}`} onClick={() => remove(t)}>
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M3 3l6 6M9 3l-6 6" />
                </svg>
              </button>
            </span>
          ))}
        </span>
        <span ref={field} className="tgi-field">
          <span className="tgi-ghost" aria-hidden="true">
            <span className="tgi-typed">{value}</span>
            <span className="tgi-rest">{value ? rest : hint}</span>
            {value && rest ? <kbd className="tgi-key">tab</kbd> : null}
          </span>
          <input
            ref={input}
            className="tgi-input"
            size={1}
            value={value}
            aria-label={label}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            enterKeyHint="done"
            onChange={(e) => {
              if (full && e.target.value.length > value.length) return nope(count.current);
              setValue(e.target.value.replace(/,/g, ""));
            }}
            onKeyDown={onKeyDown}
            onPaste={onPaste}
          />
        </span>
      </div>
      <span className="tgi-sr" aria-live="polite">
        {said}
      </span>
    </div>
  );
}

const css = `
.tgi { --tgi-tone: #17181a; --tgi-ink: #17181a; --tgi-dim: #8a8987;
  position: relative; width: 372px; max-width: 100%; min-height: 156px; box-sizing: border-box; padding: 4px 6px;
  font-family: inherit; color: var(--tgi-ink); -webkit-font-smoothing: antialiased; cursor: text; }
.tgi *, .tgi *::before, .tgi *::after { box-sizing: border-box; }
.tgi-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.tgi-head { display: flex; align-items: baseline; justify-content: space-between; margin: 0 4px 14px; font-size: 13px; color: var(--tgi-dim); user-select: none; -webkit-user-select: none; }
.tgi-label { font-weight: 500; color: #5c5b59; }
.tgi-count { display: inline-block; font-variant-numeric: tabular-nums; color: var(--tgi-ink); font-weight: 500; transition: color 200ms; }
.tgi-count span { color: var(--tgi-dim); font-weight: 400; }

.tgi-flow { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.tgi-list { display: contents; }
.tgi-chip { display: inline-flex; align-items: center; height: 44px; padding: 0 8px 0 17px; gap: 5px; border-radius: 999px; max-width: 100%;
  background: #fff; color: var(--tgi-ink); box-shadow: 0 0 0 1px rgba(0,0,0,.05), 0 1px 2px rgba(0,0,0,.06);
  font-size: 19px; font-weight: 500; letter-spacing: -0.015em; line-height: 1; white-space: nowrap; cursor: default;
  transform-origin: 17px 50%; will-change: transform; transition: background-color 900ms ease-out, color 140ms linear 250ms; }
.tgi-chip[data-fresh] { background: var(--tgi-tone); color: #fff; transition: none; }
.tgi-word { overflow: hidden; text-overflow: ellipsis; }
.tgi-x { flex: none; width: 28px; height: 28px; padding: 0; border: 0; border-radius: 50%; background: transparent; color: inherit; opacity: .34; cursor: pointer;
  display: grid; place-items: center; -webkit-tap-highlight-color: transparent; transition: opacity 140ms, background-color 140ms, transform 300ms cubic-bezier(.3,1.5,.5,1); }
.tgi-x svg { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; }
.tgi-x:hover { opacity: 1; background: rgba(0,0,0,.07); transform: rotate(90deg); }
.tgi-chip[data-fresh] .tgi-x:hover { background: rgba(255,255,255,.18); }
.tgi-x:active { transform: rotate(90deg) scale(.86); }
.tgi-x:focus-visible { outline: 2px solid var(--tgi-tone); outline-offset: 1px; opacity: 1; }

.tgi-field { position: relative; display: inline-grid; align-items: center; height: 44px; min-width: 3px; margin-left: 9px; max-width: 100%; }
.tgi-ghost, .tgi-input { grid-area: 1 / 1; font: inherit; font-size: 19px; font-weight: 500; letter-spacing: -0.015em; line-height: 44px; white-space: pre; }
.tgi-ghost { display: inline-flex; align-items: center; pointer-events: none; padding-right: 2px; }
.tgi-typed { color: transparent; position: relative; }
.tgi-rest { color: #b4b3b0; font-weight: 400; }
.tgi-key { margin-left: 8px; padding: 0 6px; height: 20px; border-radius: 6px; background: rgba(0,0,0,.06); color: #8a8987;
  font-family: inherit; font-size: 11px; font-weight: 500; line-height: 20px; letter-spacing: .02em; }
.tgi-input { width: 100%; min-width: 0; height: 44px; margin: 0; padding: 0; border: 0; outline: 0; background: none; color: var(--tgi-ink); caret-color: var(--tgi-tone); border-radius: 0; }
.tgi[data-full] .tgi-count { color: var(--tgi-tone); }

/* while it types by itself (nobody has focus) it draws its own caret */
.tgi[data-auto] .tgi-typed::after { content: ""; position: absolute; left: 100%; top: 50%; width: 2px; height: 24px; margin-top: -12px; border-radius: 1px; background: var(--tgi-tone); animation: tgi-blink 1s steps(1) infinite; }
@keyframes tgi-blink { 50% { opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  .tgi-chip, .tgi-x, .tgi-count { transition: none; }
  .tgi[data-auto] .tgi-typed::after { animation: none; }
}
`;

"use client";
// Construct Design · priority-card. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=priority-card

/**
 * PRIORITY CARD
 *
 * An AI insight card on a deep blue to rust gradient. A spinning orbit icon and a title sit on top, then a
 * grey subtitle and one insight sentence in large type, with its key number set in a mint serif and
 * underlined ("up 18%"). A live dot and "Updated 12 mins ago" sit above an "Ask anything" field with a
 * round send button; the placeholder rolls through the questions you can ask.
 *
 * Type a question and send it: the question shows as the subtitle and the answer writes itself in word by
 * word, the highlighted number's underline drawing in after it. Answers come from canned replies matched by
 * keyword, or from your own onAsk. Left alone it demos itself: it types a question, sends it, lets the
 * answer write, then goes back to the insight. 404 by 300px.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <PriorityCard insight="Your deep-work time is up {18%} this fortnight." onAsk={(q) => myAnswer(q)} />
 *   <PriorityCard gradient="linear-gradient(180deg,#2b2f8f,#d0567a)" speed={1.5} autoplay={false} />
 *
 * Props
 *   title     the card's name, beside the orbit icon                    "Today’s priorities"
 *   subtitle  the grey line above the insight                           "Focus is improving"
 *   insight   the sentence; wrap the number to                          "Your deep-work time is up {18%} over the
 *             highlight in braces ("up {18%} over...")                  last two weeks. Keep meetings after 2 pm ..."
 *   updated   the line beside the live dot                              "Updated 12 mins ago"
 *   gradient  a CSS gradient or two colours; the first and              "linear-gradient(180deg,#1f6f96,#b8472c)"
 *             last hex become the top and bottom of the card
 *   speed     writing speed, 0.3 to 3 (1 is a word every 85 ms)         1
 *   replies   canned answers, each { keys, ask, answer }:               four replies (Tuesday, best time,
 *             the first whose key appears in the question               tomorrow, fallback)
 *             wins, the last is the fallback
 *   autoplay  types and asks a question by                              true
 *             itself while nobody touches it
 *   sound     a soft tick when you send (only after a first click)      true
 *   onAsk     called with the question; return                          none
 *             a string to answer with it
 *
 * Keys: Enter in the field sends the question. Reduced motion: no autoplay, no rolling placeholder, the
 * answer appears at once and nothing spins or pulses.
 */
import { Fragment, useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";

export type PriorityReply = { keys: string[]; ask: string; answer: string };

export type PriorityCardProps = {
  title?: string;
  subtitle?: string;
  /** the insight; wrap the number to highlight in braces: "up {18%} over..." */
  insight?: string;
  updated?: string;
  /** a CSS gradient or two colours; the first and last hex become the top and bottom of the card */
  gradient?: string;
  /** writing speed, 1 = a word every 85 ms */
  speed?: number;
  /** canned answers: the first whose key appears in the question wins, the last is the fallback */
  replies?: PriorityReply[];
  autoplay?: boolean;
  sound?: boolean;
  onAsk?: (question: string) => string | void;
};

const REPLIES: PriorityReply[] = [
  {
    keys: ["tuesday", "low", "bad", "worst"],
    ask: "Why was Tuesday so low?",
    answer: "Tuesday had {6 meetings} before noon and no block longer than 40 minutes. Moving the 10:30 sync frees a two hour window.",
  },
  {
    keys: ["best", "when", "peak", "morning"],
    ask: "When do I focus best?",
    answer: "Between {9 and 11:30 am}. That window holds 62% of your deep work, so it is the one to guard on your calendar.",
  },
  {
    keys: ["tomorrow", "move", "plan", "schedule"],
    ask: "What should I move tomorrow?",
    answer: "Push the 11:00 review to 3 pm. That leaves {2h 30m} of unbroken focus inside your best window.",
  },
  {
    keys: [],
    ask: "Ask anything...",
    answer: "Over the last 14 days your focus is up {18%}. Most of the lift came from fewer meetings before noon.",
  },
];

type View = { mode: "insight" | "answer"; q: string; text: string; n: number };

const hexes = (g: string) => g.match(/#[0-9a-f]{3,8}\b/gi) ?? [];
// "up {18%} over" -> words, the braced one highlighted; sp: a space follows it in the copy
const words = (t: string) => {
  const out: { w: string; hi: boolean; sp: boolean }[] = [];
  for (const m of t.matchAll(/\{([^}]*)\}(\s*)|([^\s{]+)(\s*)/g)) {
    if (m[1] !== undefined) out.push({ w: m[1], hi: true, sp: m[2] !== "" });
    else out.push({ w: m[3], hi: false, sp: m[4] !== "" });
  }
  return out;
};
const pickReply = (list: PriorityReply[], q: string) => {
  const s = q.toLowerCase();
  return list.find((r) => r.keys.some((k) => s.includes(k))) ?? list[list.length - 1];
};

function Spark() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <ellipse cx="10" cy="10" rx="8" ry="3.4" className="pcd-o1" />
      <ellipse cx="10" cy="10" rx="8" ry="3.4" transform="rotate(60 10 10)" className="pcd-o2" />
      <ellipse cx="10" cy="10" rx="8" ry="3.4" transform="rotate(120 10 10)" className="pcd-o3" />
      <circle cx="10" cy="10" r="1.6" />
    </svg>
  );
}

export default function PriorityCard({
  title = "Today’s priorities",
  subtitle = "Focus is improving",
  insight = "Your deep-work time is up {18%} over the last two weeks. Keep meetings after 2 pm to hold the gain.",
  updated = "Updated 12 mins ago",
  gradient = "linear-gradient(180deg,#1f6f96,#b8472c)",
  speed = 1,
  replies = REPLIES,
  autoplay = true,
  sound = true,
  onAsk,
}: PriorityCardProps) {
  const [top, bottom] = (() => {
    const h = hexes(gradient);
    return [h[0] ?? "#1f6f96", h[h.length - 1] ?? "#b8472c"];
  })();
  const pace = Math.max(0.3, Math.min(3, speed));
  const [view, setView] = useState<View>({ mode: "insight", q: "", text: insight, n: 0 });
  const [draft, setDraft] = useState("");
  const [demoTyping, setDemoTyping] = useState(false);
  const [hint, setHint] = useState(0);
  const [focused, setFocused] = useState(false);
  const [pressed, setPressed] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const audio = useRef<AudioContext | null>(null);
  const touch = useRef(-1e9);
  const live = useRef({ pace, replies, insight, autoplay, sound, focused, draft, view, onAsk });
  live.current = { pace, replies, insight, autoplay, sound, focused, draft, view, onAsk };
  const asks = replies.filter((r) => r.keys.length).map((r) => r.ask);

  const tick = (f = 1500) => {
    if (!live.current.sound || document.documentElement.dataset.cdMute === "1") return;
    const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
    if (ua && !ua.hasBeenActive) return;
    try {
      const W = window as Window & { webkitAudioContext?: typeof AudioContext };
      const C = window.AudioContext ?? W.webkitAudioContext;
      if (!C) return;
      const ctx = audio.current ?? (audio.current = new C());
      if (ctx.state === "suspended") void ctx.resume();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t = ctx.currentTime;
      o.type = "triangle";
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 0.55, t + 0.045);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.04, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.05);
    } catch {
      /* silent */
    }
  };
  useEffect(() => () => void audio.current?.close(), []);

  // a new insight from props is written in again
  const firstInsight = useRef(true);
  useEffect(() => {
    if (firstInsight.current) {
      firstInsight.current = false;
      return;
    }
    setView((v) => ({ mode: "insight", q: "", text: insight, n: v.n + 1 }));
  }, [insight]);

  // a new speed writes the sentence again, so the change is seen
  const firstPace = useRef(true);
  useEffect(() => {
    if (firstPace.current) {
      firstPace.current = false;
      return;
    }
    setView((v) => ({ ...v, n: v.n + 1 }));
  }, [pace]);

  const step = 85 / pace;
  const writeMs = (t: string) => words(t).length * step + 500;

  const answer = (q: string, fromUser: boolean) => {
    const custom = live.current.onAsk?.(q);
    const text = typeof custom === "string" && custom ? custom : pickReply(live.current.replies, q).answer;
    setView((v) => ({ mode: "answer", q, text, n: v.n + 1 }));
    setPressed((p) => p + 1);
    if (fromUser) tick(1300);
  };

  // the demo: type a question, send it, let the answer write itself, go back to the insight, repeat
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !autoplay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let vis = false;
    let dead = false;
    let timer = 0;
    let round = 0;
    let typing = false;
    const wait = (ms: number, fn: () => void) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => !dead && fn(), ms);
    };
    const busy = () =>
      !vis || document.hidden || live.current.focused || (!typing && live.current.draft !== "") || performance.now() - touch.current < 6000;
    const typeQ = (q: string, i: number) => {
      if (busy()) {
        if (typing) {
          typing = false;
          setDemoTyping(false);
          if (!live.current.focused) setDraft("");
        }
        return wait(1000, idle);
      }
      typing = true;
      setDemoTyping(true);
      setDraft(q.slice(0, i));
      if (i < q.length) return wait((28 + (i % 3) * 16) / live.current.pace, () => typeQ(q, i + 1));
      wait(420, () => {
        typing = false;
        setDraft("");
        setDemoTyping(false);
        answer(q, false);
        wait(writeMs(pickReply(live.current.replies, q).answer) + 4200, back);
      });
    };
    const back = () => {
      if (busy()) return wait(1000, idle);
      setView((v) => ({ mode: "insight", q: "", text: live.current.insight, n: v.n + 1 }));
      wait(writeMs(live.current.insight) + 2600, idle);
    };
    const idle = () => {
      if (busy()) return wait(1000, idle);
      if (live.current.view.mode === "answer") return back();
      const list = live.current.replies.filter((r) => r.keys.length);
      const q = list[round++ % Math.max(1, list.length)]?.ask;
      if (q) typeQ(q, 1);
    };
    const io = new IntersectionObserver(([e]) => {
      const was = vis;
      vis = e.isIntersecting;
      if (vis && !was) wait(1100, idle);
    });
    io.observe(root);
    return () => {
      dead = true;
      window.clearTimeout(timer);
      io.disconnect();
    };
    }, [autoplay]);

  // the placeholder cycles through the questions while the field is empty
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => !document.hidden && setHint((h) => h + 1), 2800);
    return () => window.clearInterval(id);
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = draft.trim();
    if (!q || demoTyping) return;
    touch.current = performance.now();
    setDraft("");
    answer(q, true);
  };

  const list = words(view.text);
  const showHint = !draft && !focused;
  const hints = asks.length ? asks : ["Ask anything..."];

  return (
    <div
      ref={rootRef}
      className="pcd-root"
      style={{ "--a": top, "--b": bottom, "--step": `${step}ms` } as CSSProperties}
      onPointerDown={() => (touch.current = performance.now())}
      onKeyDown={() => (touch.current = performance.now())}
    >
      <style>{CSS}</style>
      <div className="pcd-head">
        <i className="pcd-ico">
          <Spark />
        </i>
        <span>{title}</span>
      </div>
      <div className="pcd-body" aria-live="polite">
        <p key={`s${view.n}`} className={`pcd-sub${view.mode === "answer" ? " pcd-q" : ""}`}>
          {view.mode === "answer" ? `“${view.q}”` : subtitle}
        </p>
        <p key={`t${view.n}`} className={`pcd-text${view.n ? " pcd-go" : ""}`}>
          <span className="pcd-sr">{view.text.replace(/[{}]/g, "")}</span>
          {list.map((w, i) => (
            <Fragment key={i}>
              <span aria-hidden="true" className={w.hi ? "pcd-w pcd-hi" : "pcd-w"} style={{ "--k": i } as CSSProperties}>
                {w.w}
              </span>
              {w.sp && i < list.length - 1 ? " " : null}
            </Fragment>
          ))}
        </p>
      </div>
      <div className="pcd-meta">
        <i className="pcd-live" aria-hidden="true" />
        {view.mode === "answer" ? "Answered just now" : updated}
      </div>
      <form className={`pcd-ask${draft ? " pcd-has" : ""}${demoTyping ? " pcd-demo" : ""}`} onSubmit={submit}>
        <input
          ref={inputRef}
          value={draft}
          onChange={(e) => {
            if (demoTyping) setDemoTyping(false);
            setDraft(e.target.value);
            touch.current = performance.now();
          }}
          onFocus={() => {
            setFocused(true);
            if (demoTyping) {
              setDemoTyping(false);
              setDraft("");
            }
          }}
          onBlur={() => setFocused(false)}
          aria-label="Ask anything"
          autoComplete="off"
          spellCheck={false}
          maxLength={120}
        />
        {demoTyping && (
          <span className="pcd-mirror" aria-hidden="true">
            {draft}
            <i />
          </span>
        )}
        <span className="pcd-hints" aria-hidden="true" data-show={showHint ? "" : undefined}>
          {hints.map((h, i) => (
            <span key={h} className={i === hint % hints.length ? "pcd-now" : i === (hint - 1 + hints.length) % hints.length ? "pcd-was" : undefined}>
              {h}
            </span>
          ))}
        </span>
        <button key={pressed} type="submit" className={pressed ? "pcd-send pcd-pr" : "pcd-send"} aria-label="Send" disabled={!draft.trim()}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 13V3.5M3.8 7.4 8 3.2l4.2 4.2" />
          </svg>
        </button>
      </form>
    </div>
  );
}

const CSS = `
.pcd-root,.pcd-root *,.pcd-root *::before,.pcd-root *::after{box-sizing:border-box}
.pcd-root{position:relative;display:flex;flex-direction:column;width:min(100%,404px);height:300px;padding:16px 16px 14px;border-radius:24px;overflow:hidden;color:#fff;text-align:left;
  font-family:-apple-system,"SF Pro Display","SF Pro Text",system-ui,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased;line-height:1.3;
  background:
    radial-gradient(90% 50% at 100% 0,rgba(255,255,255,.2),transparent 70%),
    radial-gradient(80% 45% at 10% 104%,color-mix(in srgb,var(--b) 70%,#ffb36b),transparent 72%),
    linear-gradient(180deg,var(--a) 0%,color-mix(in oklab,var(--a) 62%,#6d4a66) 30%,color-mix(in oklab,var(--b) 56%,#5a3a52) 64%,var(--b) 100%);
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.16),inset 0 1px 0 rgba(255,255,255,.3),0 28px 60px -26px color-mix(in srgb,var(--b) 75%,#000),
    -40px -50px 120px -60px color-mix(in srgb,var(--a) 80%,transparent),50px 60px 140px -50px color-mix(in srgb,var(--b) 70%,transparent)}
.pcd-root svg{display:block;max-width:none}
.pcd-head{display:flex;align-items:center;gap:9px;height:24px;font-size:15.5px;font-weight:500;letter-spacing:-.01em}
.pcd-ico{display:grid;place-items:center;width:24px;height:24px}
.pcd-ico svg{width:22px;height:22px;fill:none;stroke-width:1.3}
.pcd-ico circle{fill:#fff;stroke:none}
.pcd-o1{stroke:#ffb38f}.pcd-o2{stroke:#9fd0ff}.pcd-o3{stroke:#ffd9c8}
.pcd-ico svg{animation:pcd-spin 14s linear infinite}
@keyframes pcd-spin{to{transform:rotate(360deg)}}
.pcd-body{margin-top:14px;min-height:0}
.pcd-sub{margin:0;font-size:15px;font-weight:400;color:rgba(255,255,255,.62);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pcd-q{animation:pcd-fade .4s ease both}
.pcd-text{position:relative;margin:8px 0 0;font-size:18.5px;line-height:1.4;font-weight:450;letter-spacing:-.008em;color:#fff;text-wrap:pretty}
.pcd-w{display:inline-block}
.pcd-go .pcd-w{animation:pcd-word .5s cubic-bezier(.2,.8,.3,1) calc(var(--k) * var(--step)) both}
.pcd-hi{position:relative;font-family:ui-serif,"New York","Iowan Old Style",Georgia,serif;font-weight:600;font-size:1.08em;color:#9ff5c9}
.pcd-hi::after{content:"";position:absolute;left:0;right:0;bottom:.02em;height:.14em;border-radius:2px;background:rgba(159,245,201,.4);transform-origin:0 50%}
.pcd-go .pcd-hi::after{animation:pcd-bar .6s cubic-bezier(.3,1,.4,1) calc(var(--k) * var(--step) + 240ms) both}
@keyframes pcd-word{from{opacity:0;transform:translateY(.35em)}}
@keyframes pcd-bar{from{transform:scaleX(0)}}
@keyframes pcd-fade{from{opacity:0;transform:translateY(4px)}}
.pcd-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.pcd-meta{display:flex;align-items:center;gap:8px;margin-top:auto;padding:0 2px 10px;font-size:12.5px;color:rgba(255,255,255,.7)}
.pcd-live{position:relative;width:6px;height:6px;border-radius:50%;background:#9ff5c9}
.pcd-live::after{content:"";position:absolute;inset:-4px;border-radius:50%;border:1px solid #9ff5c9;opacity:0;animation:pcd-ping 2.4s ease-out infinite}
@keyframes pcd-ping{0%{opacity:.8;transform:scale(.4)}80%,100%{opacity:0;transform:scale(1.5)}}
.pcd-ask{position:relative;display:flex;align-items:center;height:44px;border-radius:22px;background:rgba(255,255,255,.14);box-shadow:inset 0 0 0 1px rgba(255,255,255,.2),inset 0 1px 0 rgba(255,255,255,.18);transition:background-color .25s}
.pcd-ask:focus-within{background:rgba(255,255,255,.2);box-shadow:inset 0 0 0 1px rgba(255,255,255,.5)}
.pcd-ask input{all:unset;flex:1;min-width:0;height:100%;padding:0 6px 0 18px;font:inherit;font-size:14.5px;color:#fff;caret-color:#9ff5c9}
.pcd-demo input{caret-color:transparent}
.pcd-mirror{position:absolute;left:18px;top:0;bottom:0;display:flex;align-items:center;pointer-events:none;font-size:14.5px;color:transparent;white-space:pre}
.pcd-mirror i{width:1.5px;height:17px;margin-left:1px;border-radius:1px;background:#9ff5c9;animation:pcd-blink 1s steps(1) infinite}
.pcd-hints{position:absolute;left:18px;right:52px;top:0;bottom:0;pointer-events:none;overflow:hidden;font-size:14.5px;color:rgba(255,255,255,.66);opacity:0;transition:opacity .2s}
.pcd-hints[data-show]{opacity:1}
.pcd-hints span{position:absolute;left:0;top:50%;margin-top:-.65em;line-height:1.3;white-space:nowrap;opacity:0;transform:translateY(90%);transition:transform .55s cubic-bezier(.3,1.2,.4,1),opacity .3s}
.pcd-hints .pcd-now{opacity:1;transform:none}
.pcd-hints .pcd-was{opacity:0;transform:translateY(-90%)}
.pcd-send{all:unset;flex:none;display:grid;place-items:center;width:32px;height:32px;margin-right:6px;border-radius:50%;cursor:pointer;background:rgba(255,255,255,.16);color:rgba(255,255,255,.7);transition:background-color .2s,color .2s}
.pcd-pr{animation:pcd-press .45s cubic-bezier(.3,1.5,.5,1)}
.pcd-has .pcd-send{background:#fff;color:color-mix(in srgb,var(--b) 80%,#000)}
.pcd-send:disabled{cursor:default}
.pcd-send:focus-visible{outline:2px solid #fff;outline-offset:2px}
.pcd-send svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
@keyframes pcd-press{40%{transform:scale(.82)}}
@keyframes pcd-blink{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){.pcd-root *{animation:none!important;transition:none!important}}
`;

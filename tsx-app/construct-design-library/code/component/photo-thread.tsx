"use client";
// Construct Design · photo-thread. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=photo-thread

/**
 * PHOTO THREAD
 *
 * A chat that lives on a photograph. The picture fills the panel, a big
 * tight title sits on it, and the conversation runs on a blurred sheet over
 * its lower half: dark glass bubbles for everyone else, white ones for you.
 * Messages arrive one by one, each after a moment of typing dots, and the
 * older ones slide up and fade out at the top. The reply field really sends:
 * type, press Enter, and your words land as a white bubble (and the host
 * answers).
 *
 * Left alone it keeps talking, slowly, and starts over when the script runs
 * out. It stops for six seconds whenever someone touches it.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <PhotoThread photo="/stills/low-tide.jpg" title="A still from Low Tide" onSend={(text) => post(text)} />
 *
 * Props
 *   photo     the picture behind everything            "/design/components/photo-thread/still.webp"
 *   title     the big line on the photo                "A still from Low Tide, shot in one night"
 *   tag       the pill above it                        "#lowtide"
 *   host      { name, face } of whoever posted it      Noa Lind
 *   script    { who: "host" | { name, face }, text }[] the messages that arrive by themselves
 *   reply     what the host answers to your first message ("" for none)
 *   blur      how thick the sheet's glass is, in px    22
 *   autoplay  messages arrive while nobody touches it  true
 *   onSend    called with the text you send
 *   sound     a pop when you send, a tick when a message lands   true
 *
 * Keyboard: Tab to the field, type, Enter sends. Reduced motion: bubbles
 * appear without popping and the dots hold still.
 * DEMO: the thread starts over a few seconds after the script ends; remove
 * the reset in a real app.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";

type Who = { name: string; face: string };
type Line = { who: "host" | Who; text: string };
type Msg = { id: number; who: "me" | "host" | Who; text: string; time: string; fresh?: boolean };
type Props = {
  photo?: string;
  title?: string;
  tag?: string;
  host?: Who;
  script?: Line[];
  reply?: string;
  blur?: number;
  autoplay?: boolean;
  onSend?: (text: string) => void;
  sound?: boolean;
};

const P = "/design/components/photo-thread/";
const HOST: Who = { name: "Noa Lind", face: P + "noa.webp" };
const MAX: Who = { name: "Max Ortega", face: P + "max.webp" };
const JUNO: Who = { name: "Juno Park", face: P + "juno.webp" };
const SCRIPT: Line[] = [
  { who: MAX, text: "That red is unreal. Is it really just a safelight?" },
  { who: JUNO, text: "How is this a phone? It reads like 16mm." },
  { who: "host", text: "One safelight, one phone, a borrowed bathroom." },
  { who: MAX, text: "Okay. I'm shooting something this weekend." },
];
const START: Msg[] = [
  { id: 1, who: "me", text: "Rewatched the freeze frame three times.", time: "9:10 pm" },
  { id: 2, who: JUNO, text: "Those lashes. Who lit this?", time: "9:11 pm" },
];

/* ------------------------------------------------------------------ sound
   Tiny synthesized sounds, made in the browser. Silent when `sound` is false,
   when the page sets <html data-cd-mute="1">, and until the visitor has
   touched the page. The AudioContext is created on the first sound. */
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (f: number, to: number, g = 0.035) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime;
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(g, 0.06), t + 0.004);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(to, t + 0.045);
        o.connect(amp);
        o.start(t);
        o.stop(t + 0.055);
      } catch {
        /* sound is a nicety */
      }
    },
    [on],
  );
}

export default function PhotoThread({
  photo = P + "still.webp",
  title = "A still from Low Tide, shot in one night",
  tag = "#lowtide",
  host = HOST,
  script = SCRIPT,
  reply = "Thank you. The full cut goes up on Friday.",
  blur = 22,
  autoplay = true,
  onSend,
  sound = true,
}: Props) {
  const rootEl = useRef<HTMLDivElement>(null);
  const titleEl = useRef<HTMLHeadingElement>(null);
  const colEl = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const [msgs, setMsgs] = useState<Msg[]>(START);
  const [typing, setTyping] = useState<Who | null>(null);
  const [draft, setDraft] = useState("");
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const touched = useRef(-1e9);
  const next = useRef(0); // the next scripted line
  const id = useRef(100);
  const replied = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const after = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, ms));

  useEffect(() => {
    const el = rootEl.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCalm(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const t = timers.current;
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
      t.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    const t = titleEl.current;
    const c = colEl.current;
    if (!t || !c) return;
    const fit = () => c.style.setProperty("--kpt-top", `${Math.round(t.offsetTop + t.offsetHeight + 8)}px`);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(t);
    return () => ro.disconnect();
  }, []);

  const who = (w: Line["who"]): Who => (w === "host" ? host : w);
  const land = useCallback((w: Msg["who"], text: string, time = "now") => {
    setTyping(null);
    setMsgs((m) => [...m.slice(-4), { id: id.current++, who: w, text, time, fresh: true }]);
  }, []);

  /* the conversation, when nobody is there: dots, then a message, every few seconds */
  useEffect(() => {
    if (!autoplay || !live) return;
    let phase = 0;
    const tick = () => {
      if (performance.now() - touched.current < 6000) return;
      const i = next.current;
      if (i >= script.length) {
        // DEMO: start over
        if (phase++ > 1) {
          next.current = 0;
          phase = 0;
          setMsgs(START.map((m) => ({ ...m, fresh: true })));
        }
        return;
      }
      if (!calm && phase === 0) {
        setTyping(who(script[i].who));
        phase = 1;
      } else {
        next.current = i + 1;
        phase = 0;
        land(script[i].who, script[i].text, `9:${String(12 + i).padStart(2, "0")} pm`);
      }
    };
    const t = setInterval(tick, 1700);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay, live, calm, script, land]);

  const send = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    land("me", text);
    setDraft("");
    onSend?.(text);
    blip(880, 1320);
    if (reply && !replied.current) {
      replied.current = true; // DEMO: the host answers your first message
      after(800, () => setTyping(host));
      after(2400, () => {
        land("host", reply);
        blip(1180, 1180, 0.022);
      });
    }
  };

  return (
    <div
      ref={rootEl}
      className="kpt"
      data-live={live}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      <div className="kpt-box" style={{ "--kpt-blur": `${blur}px` } as CSSProperties}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="kpt-photo" src={photo} alt="" draggable={false} />
        <span className="kpt-shade" aria-hidden />
        <div className="kpt-top">
          <span className="kpt-tag">{tag}</span>
          <span className="kpt-count" aria-label={`${514 + msgs.length} messages`}>
            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden>
              <path d="M12 4.5c4.4 0 8 3 8 6.8s-3.6 6.7-8 6.7c-.9 0-1.8-.1-2.6-.3L5 19.5l1.1-3.6C4.8 14.7 4 13.1 4 11.3 4 7.5 7.6 4.5 12 4.5Z" />
            </svg>
            {514 + msgs.length}
          </span>
          <span className="kpt-host">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={host.face} alt="" width={22} height={22} />
            {host.name}
          </span>
        </div>
        <h3 ref={titleEl} className="kpt-title">{title}</h3>
        {/* the messages get their own clipped column, starting under the title, so nothing ever sits behind it */}
        <div ref={colEl} className="kpt-col">
          <ol className="kpt-list" aria-live="polite" aria-label="Messages">
            {msgs.map((m) => {
              const me = m.who === "me";
              const w = me ? null : m.who === "host" ? host : (m.who as Who);
              return (
                <li key={m.id} className="kpt-msg" data-me={me} data-fresh={m.fresh ? true : undefined}>
                  <div className="kpt-in">
                    <p className="kpt-bub">{m.text}</p>
                    <p className="kpt-meta">
                      {w && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={w.face} alt="" width={16} height={16} />
                      )}
                      {w && <b>{w.name}</b>}
                      <span>{m.time}</span>
                    </p>
                  </div>
                </li>
              );
            })}
            {typing && (
              <li key="typing" className="kpt-msg" data-fresh>
                <div className="kpt-in">
                  <p className="kpt-bub kpt-dots" aria-label={`${typing.name} is typing`}>
                    <i />
                    <i />
                    <i />
                  </p>
                </div>
              </li>
            )}
          </ol>
        </div>

        <div className="kpt-sheet">
          <form className="kpt-field" onSubmit={send}>
            <input className="kpt-input" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Send a message" aria-label="Message" maxLength={120} enterKeyHint="send" />
            <button type="submit" className="kpt-send" data-on={draft.trim().length > 0} aria-label="Send">
              <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden>
                <path d="M12 19V5M6 11l6-6 6 6" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

const css = `
.kpt { width: 100%; display: grid; place-items: center; container-type: inline-size; font-family: inherit; color: #fff; -webkit-font-smoothing: antialiased; }
.kpt[data-live="false"] * { animation-play-state: paused !important; }
.kpt-box { --kpt-blur: 22px; --kpt-spring: cubic-bezier(.3,1.35,.5,1); --kpt-out: cubic-bezier(.2,.8,.2,1);
  position: relative; width: clamp(290px, 84cqi, 480px); aspect-ratio: 6 / 5; border-radius: 30px; overflow: hidden; isolation: isolate; background: #2a0606;
  container-type: inline-size; box-shadow: 0 30px 60px -30px rgba(0,0,0,.7), inset 0 0 0 1px rgba(255,255,255,.06); }
.kpt-photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 4%; display: block; z-index: -2; }
.kpt-shade { position: absolute; inset: 0; z-index: -1; background: linear-gradient(180deg, rgba(20,0,0,.4), rgba(20,0,0,0) 30%); }
.kpt-top { position: absolute; left: 4.2cqi; right: 4.2cqi; top: 4.2cqi; display: flex; align-items: center; gap: 3cqi; }
.kpt-tag { height: clamp(24px, 7.6cqi, 32px); padding: 0 3.4cqi; border-radius: 99px; background: #0d0d0d; display: grid; place-items: center; font-size: clamp(11px, 3.3cqi, 13.5px); font-weight: 600; letter-spacing: -.01em; }
.kpt-count { display: flex; align-items: center; gap: 4px; font-size: clamp(11px, 3.3cqi, 13.5px); font-weight: 500; font-variant-numeric: tabular-nums; }
.kpt-count svg { fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linejoin: round; }
.kpt-host { margin-left: auto; height: clamp(26px, 8cqi, 34px); padding: 0 3.2cqi 0 4px; border-radius: 99px; display: flex; align-items: center; gap: 7px; font-size: clamp(11px, 3.2cqi, 13px); font-weight: 500;
  background: rgba(255,255,255,.18); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); box-shadow: inset 0 0 0 1px rgba(255,255,255,.16); }
.kpt-host img { width: clamp(20px, 6cqi, 26px); height: clamp(20px, 6cqi, 26px); border-radius: 50%; object-fit: cover; display: block; }
.kpt-title { position: absolute; left: 4.2cqi; right: 8cqi; top: calc(4.2cqi + clamp(24px, 7.6cqi, 32px) + 3.2cqi); margin: 0; font-size: clamp(23px, 7.6cqi, 37px); font-weight: 800; letter-spacing: -.05em; line-height: .96; text-wrap: balance; text-shadow: 0 2px 24px rgba(40,0,0,.35); }

.kpt-sheet { position: absolute; left: 0; right: 0; bottom: 0; top: 52%; }
.kpt-sheet::before { content: ""; position: absolute; inset: 0; border-radius: 26px 26px 0 0; z-index: -1;
  background: linear-gradient(180deg, rgba(60,8,4,.16), rgba(24,4,3,.6) 70%, rgba(14,3,3,.8));
  -webkit-backdrop-filter: blur(var(--kpt-blur)) saturate(1.25); backdrop-filter: blur(var(--kpt-blur)) saturate(1.25); box-shadow: inset 0 1px 0 rgba(255,255,255,.14); }
.kpt-col { position: absolute; left: 4.2cqi; right: 4.2cqi; top: var(--kpt-top, 40%); bottom: calc(clamp(38px, 11cqi, 48px) + 4.2cqi + 6px); overflow: hidden;
  -webkit-mask: linear-gradient(transparent, #000 13cqi); mask: linear-gradient(transparent, #000 13cqi); }
.kpt-list { list-style: none; margin: 0; padding: 0; position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: flex-end; gap: 6px; overflow: hidden; overflow-anchor: none; }
.kpt-msg { display: grid; grid-template-rows: 1fr; flex: none; }
.kpt-msg[data-fresh] { animation: kpt-grow 440ms var(--kpt-out) both; }
@keyframes kpt-grow { from { grid-template-rows: 0fr; } to { grid-template-rows: 1fr; } }
.kpt-in { min-height: 0; overflow: hidden; display: flex; flex-direction: column; align-items: flex-start; gap: 4px; padding: 1px 0; }
.kpt-msg[data-me="true"] .kpt-in { align-items: flex-end; }
.kpt-bub { margin: 0; max-width: 82%; padding: 7px 12px 8px; border-radius: 17px 17px 17px 6px; font-size: clamp(12px, 3.4cqi, 14.5px); font-weight: 450; line-height: 1.28; letter-spacing: -.012em;
  background: rgba(255,255,255,.14); box-shadow: inset 0 0 0 1px rgba(255,255,255,.1); transform-origin: 0 100%; }
.kpt-msg[data-me="true"] .kpt-bub { background: #fff; color: #121212; border-radius: 17px 17px 6px 17px; box-shadow: none; transform-origin: 100% 100%; }
.kpt-msg[data-fresh] .kpt-bub { animation: kpt-bub 500ms var(--kpt-spring) 70ms both; }
@keyframes kpt-bub { from { transform: scale(.6); opacity: 0; } to { transform: none; opacity: 1; } }
.kpt-meta { margin: 0; display: flex; align-items: center; gap: 6px; font-size: clamp(10.5px, 2.9cqi, 12px); color: rgba(255,255,255,.55); padding: 0 2px; }
.kpt-meta img { width: 16px; height: 16px; border-radius: 50%; object-fit: cover; display: block; }
.kpt-meta b { font-weight: 500; color: rgba(255,255,255,.9); }
.kpt-dots { display: flex; gap: 4px; padding: 12px 14px 13px; }
.kpt-dots i { width: 6px; height: 6px; border-radius: 50%; background: #fff; opacity: .4; animation: kpt-dot 1.1s ease-in-out infinite; }
.kpt-dots i:nth-child(2) { animation-delay: .15s; }
.kpt-dots i:nth-child(3) { animation-delay: .3s; }
@keyframes kpt-dot { 0%, 60%, 100% { transform: none; opacity: .4; } 30% { transform: translateY(-3px); opacity: 1; } }

.kpt-field { position: absolute; left: 4.2cqi; right: 4.2cqi; bottom: 4.2cqi; height: clamp(38px, 11cqi, 48px); margin: 0; border-radius: 16px; display: flex; align-items: center; padding: 0 5px 0 14px;
  background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1px rgba(255,255,255,.12); -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px); transition: box-shadow 200ms; }
.kpt-field:focus-within { box-shadow: inset 0 0 0 1px rgba(255,255,255,.42); }
.kpt-input { flex: 1; min-width: 0; height: 100%; border: 0; outline: 0; background: none; color: #fff; font: inherit; font-size: clamp(12.5px, 3.5cqi, 15px); letter-spacing: -.01em; padding: 0; }
.kpt-input::placeholder { color: rgba(255,255,255,.5); }
.kpt-send { flex: none; width: clamp(30px, 8.6cqi, 38px); height: clamp(30px, 8.6cqi, 38px); border: 0; padding: 0; border-radius: 50%; display: grid; place-items: center; cursor: pointer;
  background: rgba(255,255,255,.14); color: rgba(255,255,255,.5); transform: scale(.88); transition: background-color 220ms, color 220ms, transform 380ms var(--kpt-spring); -webkit-tap-highlight-color: transparent; }
.kpt-send svg { fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; display: block; }
.kpt-send[data-on="true"] { background: #fff; color: #111; transform: none; }
.kpt-send:active { transform: scale(.85); transition-duration: 90ms; }
.kpt-send:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) {
  .kpt-msg[data-fresh], .kpt-msg[data-fresh] .kpt-bub { animation-duration: 1ms; }
  .kpt-dots i { animation: none; opacity: .7; }
  .kpt-send { transition-duration: 1ms; }
}
`;

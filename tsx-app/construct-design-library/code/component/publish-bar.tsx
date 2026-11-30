"use client";
// Construct Design · publish-bar. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=publish-bar

/**
 * PUBLISH BAR
 *
 * The toolbar on top of an editor: a back arrow, the document's name with
 * a DRAFT tag, under it the save status with a sync icon and who else is
 * in, then Save draft and Publish. It autosaves: every few seconds the icon
 * spins "Saving…" and ticks back to "Saved just now". Press Publish and the
 * button fills from left to right while it says "Publishing", then turns
 * green, a tick draws itself, the tag flips from DRAFT to LIVE and the
 * status says "Published just now". Save draft spins the status once.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <PublishBar />
 *   <PublishBar title="Invoice approval" tone="#3f7cf0" onPublish={() => api.publish(id)} />
 *
 * Props
 *   title      the document's name                              "Employee onboarding"
 *   people     initials of who else is in (up to 3)             ["AK", "JR", "LT"]
 *   tone       the Publish button                               "#18161a"
 *   autoplay   autosaves, and publishes now and then, silently  true
 *   sound      a tick on save, a short chime on publish          true
 *   onBack     called by the back arrow
 *   onSave     called by Save draft
 *   onPublish  called when Publish is pressed
 *
 * Keyboard: every control is a button. Publish answers once until it is
 * done; the published state goes back to the draft after ~2.2 s so the
 * next visitor can try (remove the reset in your app).
 * Self-play pauses for six seconds after any touch, and off screen.
 * Reduced motion: no fill, no spin, no drawing: the states just change.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  title?: string;
  people?: string[];
  tone?: string;
  autoplay?: boolean;
  sound?: boolean;
  onBack?: () => void;
  onSave?: () => void;
  onPublish?: () => void;
};

/* ------------------------------------------------------------------ sound
   Tiny tones made in the browser. Silent when `sound` is false, under
   <html data-cd-mute="1">, and until the visitor has touched the page. */
function useTone(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (notes: [number, number, number][]) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        for (const [f, at, d] of notes) {
          const t = a.currentTime + at;
          const amp = a.createGain();
          amp.gain.setValueAtTime(0.0001, t);
          amp.gain.exponentialRampToValueAtTime(0.04, t + 0.004);
          amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
          amp.connect(a.destination);
          const o = a.createOscillator();
          o.frequency.value = f;
          o.connect(amp);
          o.start(t);
          o.stop(t + d + 0.01);
        }
      } catch {
        /* sound is a nicety */
      }
    },
    [on],
  );
}

const PUBLISH_MS = 1100, DONE_MS = 2200, SAVE_MS = 750, AUTOSAVE_MS = 4800;
const AV = ["#c9b6ff", "#9fd8c2", "#ffc9a3"];

export default function PublishBar({
  title = "Employee onboarding",
  people = ["AK", "JR", "LT"],
  tone = "#18161a",
  autoplay = true,
  sound = true,
  onBack,
  onSave,
  onPublish,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const play = useTone(sound);
  const [pub, setPub] = useState<"idle" | "busy" | "done">("idle");
  const [save, setSave] = useState<"saved" | "saving">("saved");
  const live = useRef({ autoplay, lastTouch: -1e9, pub, laps: 0 });
  live.current.autoplay = autoplay;
  live.current.pub = pub;

  /* publishing → published → (demo) back to the draft */
  useEffect(() => {
    if (pub === "idle") return;
    const id = window.setTimeout(() => {
      setPub(pub === "busy" ? "done" : "idle");
    }, pub === "busy" ? PUBLISH_MS : DONE_MS);
    return () => window.clearTimeout(id);
  }, [pub]);
  useEffect(() => {
    if (save !== "saving") return;
    const id = window.setTimeout(() => setSave("saved"), SAVE_MS);
    return () => window.clearTimeout(id);
  }, [save]);

  /* self-play: autosave every few seconds; every third time, publish */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = true;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; el.dataset.off = seen ? "0" : "1"; });
    io.observe(el);
    const id = window.setInterval(() => {
      const l = live.current;
      if (!l.autoplay || !seen || document.hidden || reduced.matches || l.pub !== "idle") return;
      if (performance.now() - l.lastTouch < 6000) return;
      l.laps++;
      if (l.laps % 3 === 0) setPub("busy");
      else setSave("saving");
    }, AUTOSAVE_MS);
    return () => { window.clearInterval(id); io.disconnect(); };
  }, []);

  const touch = () => { live.current.lastTouch = performance.now(); };
  const publish = () => {
    touch();
    if (pub !== "idle") return;
    setPub("busy");
    onPublish?.();
    play([[880, 0, 0.05], [1320, PUBLISH_MS / 1000, 0.09], [1760, PUBLISH_MS / 1000 + 0.08, 0.12]]);
  };
  const saveDraft = () => {
    touch();
    setSave("saving");
    onSave?.();
    play([[1180, 0, 0.04]]);
  };

  const status = pub === "done" ? "Published just now" : pub === "busy" ? "Publishing…" : save === "saving" ? "Saving…" : "Saved just now";
  const spinning = pub === "busy" || save === "saving";
  const live2 = pub === "done";

  return (
    <div ref={root} className="tpb-root" style={{ "--tone": tone, "--fill": `${PUBLISH_MS}ms` } as CSSProperties} onPointerDown={touch}>
      <style>{css}</style>
      <button type="button" className="tpb-back" aria-label="Back" onClick={() => { touch(); onBack?.(); }}>
        <svg viewBox="0 0 16 16" aria-hidden><path d="M12.5 8h-9M7 4.5L3.5 8 7 11.5" /></svg>
      </button>
      <div className="tpb-doc">
        <p className="tpb-l1">
          <b>{title}</b>
          <span className={`tpb-tag${live2 ? " tpb-live" : ""}`} key={live2 ? "l" : "d"}>{live2 ? "Live" : "Draft"}</span>
        </p>
        <p className={`tpb-l2${spinning ? " tpb-spin" : ""}${pub === "done" ? " tpb-ok" : ""}`} aria-live="polite">
          <svg viewBox="0 0 16 16" aria-hidden><path d="M12.6 6.4A4.8 4.8 0 0 0 3.7 5.6M3.4 9.6a4.8 4.8 0 0 0 8.9.8M3.6 3.2v2.6h2.6M12.4 12.8v-2.6H9.8" /></svg>
          <span key={status} className="tpb-st">{status}</span>
          <span className="tpb-avs" aria-label={`${people.length} others editing`}>
            {people.slice(0, 3).map((p, i) => <i key={p + i} style={{ background: AV[i % 3] }}>{p}</i>)}
          </span>
        </p>
      </div>
      <button type="button" className="tpb-draft" onClick={saveDraft}>Save draft</button>
      <button type="button" className={`tpb-pub tpb-${pub}`} onClick={publish} aria-busy={pub === "busy"}>
        <span className="tpb-bar" aria-hidden />
        <span className="tpb-lab">
          {pub === "busy" && <i className="tpb-ring" aria-hidden />}
          {pub === "done" && <svg viewBox="0 0 16 16" aria-hidden><path d="M4 8.4l2.6 2.5L12 5.5" pathLength={1} /></svg>}
          {pub === "idle" ? "Publish" : pub === "busy" ? "Publishing" : "Published"}
        </span>
      </button>
    </div>
  );
}

const css = `
.tpb-root { --tone: #18161a; --fill: 1100ms; position: relative; width: 392px; flex: none; display: flex; align-items: center; gap: 7px; height: 60px; padding: 0 9px 0 8px; border-radius: 14px; background: #fff;
  color: #18161a; font-family: inherit; text-align: left; box-shadow: 0 0 0 1px rgba(0,0,0,.07), 0 1px 2px rgba(0,0,0,.04), 0 16px 36px -22px rgba(0,0,0,.3); -webkit-font-smoothing: antialiased; }
.tpb-root *, .tpb-root *::before, .tpb-root *::after { box-sizing: border-box; }
.tpb-root[data-off="1"] * { animation-play-state: paused !important; }
.tpb-root p { margin: 0; }
.tpb-root button { font: inherit; cursor: pointer; border: 0; }
.tpb-root button:focus-visible { outline: 2px solid #18161a; outline-offset: 2px; }
.tpb-back { flex: none; width: 28px; height: 28px; border-radius: 9px; display: grid; place-items: center; background: transparent; color: #18161a; transition: background .2s, transform .2s cubic-bezier(.3,1.4,.5,1); }
.tpb-back:hover { background: #f2f1f0; }
.tpb-back:active { transform: scale(.92); }
.tpb-back svg, .tpb-l2 svg, .tpb-pub svg { fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.tpb-back svg { width: 15px; }
.tpb-doc { flex: 1; min-width: 0; display: grid; gap: 3px; }
.tpb-l1 { display: flex; align-items: center; gap: 6px; white-space: nowrap; font-size: 12.5px; }
.tpb-l1 b { min-width: 0; font-weight: 600; letter-spacing: -.012em; overflow: hidden; text-overflow: ellipsis; }
.tpb-tag { flex: none; font-size: 8px; font-weight: 600; letter-spacing: .07em; text-transform: uppercase; color: #8d8a90; background: #f1f0ef; padding: 3px 6px; border-radius: 4px; animation: tpb-tag .4s cubic-bezier(.3,1.5,.5,1); }
.tpb-live { background: #e3f6ea; color: #16834a; }
@keyframes tpb-tag { from { transform: scale(.7); opacity: 0; } }
.tpb-l2 { display: flex; align-items: center; gap: 5px; font-size: 11px; color: #1f9256; white-space: nowrap; transition: color .25s; }
.tpb-l2 > svg { width: 11.5px; flex: none; }
.tpb-spin { color: #8d8a90; }
.tpb-spin > svg { animation: tpb-rot .8s linear infinite; }
@keyframes tpb-rot { to { transform: rotate(360deg); } }
.tpb-st { display: inline-block; animation: tpb-in .3s ease-out; }
@keyframes tpb-in { from { opacity: 0; transform: translateY(3px); } }
.tpb-avs { display: inline-flex; margin-left: 2px; padding-left: 6px; }
.tpb-avs i { width: 17px; height: 17px; margin-left: -6px; border-radius: 50%; display: grid; place-items: center; font-size: 6.5px; font-weight: 600; font-style: normal; color: #1c1a1e; box-shadow: 0 0 0 1.5px #fff; }
.tpb-draft { flex: none; height: 32px; padding: 0 10px; border-radius: 9px; background: #fff; color: #18161a; font-size: 11.5px !important; font-weight: 500 !important;
  box-shadow: inset 0 0 0 1px rgba(0,0,0,.12); transition: background .2s, transform .2s cubic-bezier(.3,1.4,.5,1); }
.tpb-draft:hover { background: #f7f6f5; }
.tpb-draft:active, .tpb-pub:active { transform: scale(.96); }
.tpb-pub { position: relative; flex: none; height: 32px; min-width: 86px; padding: 0 11px; border-radius: 9px; overflow: hidden; background: var(--tone); color: #fff;
  font-size: 11.5px !important; font-weight: 500 !important; transition: background .35s ease, transform .2s cubic-bezier(.3,1.4,.5,1); }
.tpb-bar { position: absolute; inset: 0; background: rgba(255,255,255,.16); transform: scaleX(0); transform-origin: 0 50%; }
.tpb-busy .tpb-bar { transform: scaleX(1); transition: transform var(--fill) cubic-bezier(.4,.1,.3,1); }
.tpb-done { background: #1f9256; }
.tpb-lab { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
.tpb-ring { width: 11px; height: 11px; border-radius: 50%; border: 1.5px solid rgba(255,255,255,.3); border-top-color: #fff; animation: tpb-rot .7s linear infinite; }
.tpb-pub svg { width: 12px; stroke-width: 2.1; }
.tpb-pub svg path { stroke-dasharray: 1; stroke-dashoffset: 1; animation: tpb-draw .42s .05s cubic-bezier(.3,.8,.4,1) forwards; }
@keyframes tpb-draw { to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) {
  .tpb-busy .tpb-bar { transition: none; }
  .tpb-spin > svg, .tpb-ring, .tpb-st, .tpb-tag { animation: none !important; }
  .tpb-pub svg path { animation: none; stroke-dashoffset: 0; }
}
`;

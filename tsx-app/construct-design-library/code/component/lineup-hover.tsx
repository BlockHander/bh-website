"use client";
// Construct Design · lineup-hover. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=lineup-hover

/**
 * LINEUP HOVER
 *
 * A festival lineup set in signal-red heavy wide type on black, one artist
 * per line with their day and stage in small type on the right. Point at a
 * name (or Tab to it) and that artist's photograph cuts in behind the whole
 * list with a quick white flash, the other names dim and the name you're on
 * slides a little to the right. Left alone, it walks down the list by
 * itself, one name every 1.6 s.
 *
 * One file, React only. Loads Archivo for the names from Google Fonts
 * (falls back to Arial Black); the small type inherits your font.
 *
 *   <LineupHover />
 *   <LineupHover tone="#d7ff1f" title="Saturday" artists={[{ name: "Mira Kessel", day: "Sat", stage: "Silo", photo: "/img/mira.webp" }]} />
 *
 * Props
 *   artists   { name, day, stage, photo }[]                 seven invented artists
 *   title     the small line at the top left                "Lineup"
 *   note      the small line at the top right               "12–14 June · Maashaven Pier"
 *   tone      the colour of the type                        "#ff2b1f"
 *   sound     a soft tick when the photo changes            true
 *   autoplay  walks the list while nobody is on it          true
 *   onPick    called with the artist when a name is pressed
 *
 * Keyboard: Tab or arrow keys move down the names; each one shows its photo.
 * Reduced motion: the photo changes without the flash or the slide, and
 * nothing walks by itself.
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">. The AudioContext is created on the first sound.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

type Artist = { name: string; day: string; stage: string; photo: string };
type Props = {
  artists?: Artist[];
  title?: string;
  note?: string;
  tone?: string;
  sound?: boolean;
  autoplay?: boolean;
  onPick?: (a: Artist) => void;
};

const P = "/design/components/lineup-hover/";
const ARTISTS: Artist[] = [
  { name: "Hollow Tide", day: "Fri", stage: "Pier", photo: P + "artist-1.webp" },
  { name: "Mira Kessel", day: "Fri", stage: "Silo", photo: P + "artist-2.webp" },
  { name: "Docklight", day: "Sat", stage: "Pier", photo: P + "artist-3.webp" },
  { name: "Saar Venn", day: "Sat", stage: "Hull", photo: P + "artist-1.webp" },
  { name: "Ayo Lark", day: "Sat", stage: "Silo", photo: P + "artist-2.webp" },
  { name: "Ferro Ferro", day: "Sun", stage: "Pier", photo: P + "artist-3.webp" },
  { name: "Low Pilots", day: "Sun", stage: "Hull", photo: P + "artist-1.webp" },
];

/* Sound: a soft tick, made in the browser. Silent when `sound` is false, when
   <html data-cd-mute="1">, and until the visitor has interacted. */
function useTick(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(() => {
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
      const g = a.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.022, t + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
      g.connect(a.destination);
      const o = a.createOscillator();
      o.type = "triangle";
      o.frequency.setValueAtTime(1500, t);
      o.frequency.exponentialRampToValueAtTime(900, t + 0.03);
      o.connect(g);
      o.start(t);
      o.stop(t + 0.04);
    } catch {
      /* no sound is fine */
    }
  }, [on]);
}

export default function LineupHover({
  artists = ARTISTS,
  title = "Lineup",
  note = "12–14 June · Maashaven Pier",
  tone = "#ff2b1f",
  sound = true,
  autoplay = true,
  onPick,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const rows = useRef<(HTMLButtonElement | null)[]>([]);
  const [on, setOn] = useState(0);
  const [cut, setCut] = useState(0); // bumps on every change to replay the flash
  const lastTouch = useRef(-1e9);
  const onRef = useRef(on);
  onRef.current = on;
  const tick = useTick(sound);
  const photos = Array.from(new Set(artists.map((a) => a.photo)));

  const show = (i: number, user: boolean) => {
    if (user) lastTouch.current = performance.now();
    if (i === onRef.current) return;
    setOn(i);
    setCut((c) => c + 1);
    if (user) tick();
  };

  useEffect(() => {
    if (!autoplay) return;
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = true;
    const io = new IntersectionObserver(([x]) => (visible = x.isIntersecting));
    io.observe(root);
    const id = window.setInterval(() => {
      if (!visible || performance.now() - lastTouch.current < 6000) return;
      show((onRef.current + 1) % artists.length, false);
    }, 1600);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay, artists.length]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = artists.length;
    let next = -1;
    if (e.key === "ArrowDown") next = (on + 1) % n;
    if (e.key === "ArrowUp") next = (on + n - 1) % n;
    if (next < 0) return;
    e.preventDefault();
    rows.current[next]?.focus();
  };

  const cur = artists[on] ?? artists[0];
  return (
    <div ref={rootRef} className="lnh-root" style={{ "--lnh-c": tone, "--lnh-n": artists.length } as CSSProperties}>
      <style>{css}</style>
      <div className="lnh-photos" aria-hidden="true">
        {photos.map((src) => (
          <img key={src} src={src} alt="" draggable={false} decoding="async" data-on={src === cur?.photo ? "1" : "0"} />
        ))}
        <span key={cut} className={cut ? "lnh-flash" : "lnh-flash lnh-still"} />
      </div>
      <div className="lnh-head">
        <span>{title}</span>
        <span>{note}</span>
      </div>
      <div className="lnh-list" role="list" onKeyDown={onKey} onPointerLeave={() => (lastTouch.current = performance.now())}>
        {artists.map((a, i) => (
          <div role="listitem" key={a.name + i}>
            <button
              ref={(el) => {
                rows.current[i] = el;
              }}
              type="button"
              className="lnh-row"
              data-on={i === on ? "1" : "0"}
              aria-current={i === on ? "true" : undefined}
              onPointerEnter={() => show(i, true)}
              onFocus={() => show(i, true)}
              onClick={() => {
                show(i, true);
                onPick?.(a);
              }}
            >
              <span className="lnh-name">{a.name}</span>
              <span className="lnh-when">
                {a.day} · {a.stage}
              </span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap');
.lnh-root {
  --lnh-c: #ff2b1f;
  container-type: inline-size;
  position: relative; isolation: isolate; overflow: hidden;
  width: 100%; max-width: 600px; aspect-ratio: 4 / 3; max-height: 100%;
  background: #0a0605; color: var(--lnh-c); font-family: inherit;
  display: flex; flex-direction: column; padding: 12px 14px 10px; box-sizing: border-box;
}
.lnh-photos { position: absolute; inset: 0; z-index: -1; }
.lnh-photos img {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 30%;
  opacity: 0; transform: scale(1.08); filter: brightness(.74) saturate(.95);
  transition: opacity 0s .06s, transform 1.6s cubic-bezier(.2,.8,.2,1);
}
.lnh-photos img[data-on="1"] { opacity: 1; transform: scale(1.02); transition: opacity 0s, transform 1.6s cubic-bezier(.2,.8,.2,1); }
.lnh-photos::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(90deg, rgba(10,6,5,.62), rgba(10,6,5,.18) 62%, rgba(10,6,5,.5));
}
.lnh-flash { position: absolute; inset: 0; z-index: 1; background: #fff4ea; opacity: 0; mix-blend-mode: screen; animation: lnh-flash .32s ease-out; }
.lnh-still { animation: none; }
@keyframes lnh-flash { 0% { opacity: .75; } 30% { opacity: .1; } 45% { opacity: .35; } 100% { opacity: 0; } }

.lnh-head { display: flex; justify-content: space-between; font-size: 10.5px; font-weight: 600; letter-spacing: .01em; padding-bottom: 8px; }
.lnh-list { flex: 1; display: grid; grid-template-rows: repeat(var(--lnh-n), 1fr); min-height: 0; }
.lnh-list > div { min-height: 0; display: flex; }
.lnh-row {
  flex: 1; display: flex; align-items: center; justify-content: space-between; gap: 10px; min-width: 0;
  font: inherit; color: var(--lnh-c); background: none; border: 0; border-top: 1px solid color-mix(in srgb, var(--lnh-c) 35%, transparent);
  padding: 0; cursor: pointer; text-align: left; -webkit-tap-highlight-color: transparent;
}
.lnh-name {
  font-family: "Archivo", "Arial Black", sans-serif; font-weight: 900; font-stretch: 125%; text-transform: uppercase;
  font-size: clamp(16px, 6.1cqi, 36px); line-height: .9; letter-spacing: -.045em; white-space: nowrap;
  opacity: .5; transition: opacity .18s, transform .35s cubic-bezier(.3,1.4,.5,1);
}
.lnh-when { font-size: 10.5px; font-weight: 600; white-space: nowrap; font-variant-numeric: tabular-nums; opacity: .5; transition: opacity .18s; }
.lnh-row[data-on="1"] .lnh-name { opacity: 1; transform: translateX(8px); }
.lnh-row[data-on="1"] .lnh-when { opacity: 1; }
.lnh-row:focus-visible { outline: 1.5px solid var(--lnh-c); outline-offset: -1px; }
@media (prefers-reduced-motion: reduce) {
  .lnh-flash { animation: none; }
  .lnh-name { transition: opacity .18s; }
  .lnh-row[data-on="1"] .lnh-name { transform: none; }
  .lnh-photos img, .lnh-photos img[data-on="1"] { transition: none; transform: none; }
}
`;

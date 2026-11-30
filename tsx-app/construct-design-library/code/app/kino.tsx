"use client";
// Construct Design · kino. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=kino

/**
 * KINO · iPhone app screen (Social)
 *
 * A chat app for people who talk about films and photographs. Dark, tight,
 * and full of pictures. One screen that moves between three states:
 *
 *   Chats     the large title, filter tabs (All, Personal, Groups, Unread)
 *             and a white plus; a row of capsule pills, each holding two
 *             overlapping faces and a red unread badge; "People" as tall
 *             photo cards with a follow pill and a big caption;
 *             "Communities" as clusters of four rounds; a floating bar
 *   the thread tap a People card and the card itself opens into the thread:
 *             its photograph grows from the card to the whole screen (the
 *             clip and the picture move together, so nothing jumps), with a
 *             huge tight title on it, a #tag, the counts, and the chat on a
 *             blurred sheet: dark glass bubbles for others, white for you.
 *             The reply field really sends, and the host answers
 *   the profile tap any face in the thread: the profile opens as a circle
 *             from that face. Black-and-white portrait, the name huge and
 *             tight, a stats row with hairline dividers whose numbers roll
 *             up, a quote, tags, the person's threads, and a wide gradient
 *             FOLLOW button that turns into Following (followers +1)
 *
 * Left alone, it walks that loop slowly by itself (a badge pops, a card
 * opens, messages arrive with typing dots, a face opens the profile, the
 * counts roll, Follow is pressed, back, back), silently. Any touch stops it
 * for six seconds; nothing runs while the screen is off screen.
 *
 * One file, React only; Inter Tight from Google Fonts; pictures from `base`.
 *
 *   <Kino />
 *   <Kino accent="#ffb21e" pace={0} />
 *
 * Props
 *   accent  badges, the active ring and the start of the follow gradient  "#ff3b2f"
 *   base    the folder that holds the pictures              "/design/apps/kino"
 *   pace    speed of the self-play; 0 switches it off       1
 *   sound   tiny ticks on open, back, send and follow       true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab reaches every tab, pill, card, face and button; Enter or
 * Space presses; Escape goes back one step. Reduced motion: states change in
 * place with a short fade, counts appear without rolling, nothing plays by
 * itself.
 * DEMO: badges come back, the thread resets and Follow undoes itself when
 * the loop returns home, so the next visitor sees it fresh. Remove in a real app.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent as RKeyboardEvent } from "react";

type Props = {
  accent?: string;
  base?: string;
  pace?: number;
  sound?: boolean;
};

type View = "home" | "thread" | "profile";
type Pid = "noa" | "teo" | "ines" | "max" | "juno" | "aurel" | "mika";
type Person = {
  name: string;
  handle: string;
  face: string;
  bw?: string; // a true black-and-white portrait; otherwise the face is shown in grey
  quote: string;
  bio: [string, string, string];
  tags: [string, string, string];
  stats: [number, number, number, number]; // followers, following, stills, threads
  tiles: [string, string, string, string][]; // picture, name, members, messages
};
type Msg = { id: number; who: Pid | "me"; text: string; time: string; fresh?: boolean };
type Thread = {
  photo: string;
  host: Pid;
  role: string;
  caption: string;
  members: string;
  stills: string;
  tag: string;
  title: string;
  comments: number;
  people: number;
  start: Msg[];
  arrive: [Pid, string][];
  reply: string;
};

const PEOPLE: Record<Pid, Person> = {
  noa: {
    name: "Noa Lind",
    handle: "@noalind",
    face: "portrait",
    bw: "portrait",
    quote: "“Shoot tonight. Fix it never.”",
    bio: ["Director → Editor", "Short films on whatever is in my pocket", "Lisbon → Rotterdam"],
    tags: ["#shortfilm", "#nightshoots", "#grain"],
    stats: [3218, 287, 46, 12],
    tiles: [
      ["eye", "low tide", "1.4k", "21,093"],
      ["hands", "safelight", "759", "3,482"],
      ["sea", "blue hour", "210", "1,127"],
      ["street", "night walk", "1k", "9,310"],
    ],
  },
  teo: {
    name: "Teo Marsh",
    handle: "@teomarsh",
    face: "teo",
    quote: "“The floor remembers everything.”",
    bio: ["Dancer → Choreographer", "I film rehearsals, never the shows", "Porto → Berlin"],
    tags: ["#movement", "#bluehour", "#rehearsal"],
    stats: [1874, 402, 63, 8],
    tiles: [
      ["dancer", "floor work", "4.1k", "8,204"],
      ["sea", "tides", "388", "2,019"],
      ["hands", "projection", "96", "640"],
      ["eye", "close up", "1.2k", "5,551"],
    ],
  },
  ines: {
    name: "Ines Vale",
    handle: "@inesvale",
    face: "ines",
    quote: "“Rain is free lighting.”",
    bio: ["Photographer → Night walker", "35mm, one lens, never a flash", "Glasgow → Lyon"],
    tags: ["#street", "#35mm", "#wetground"],
    stats: [5402, 190, 128, 15],
    tiles: [
      ["street", "wet ground", "12k", "40,212"],
      ["sea", "low light", "905", "6,018"],
      ["eye", "red room", "1.1k", "7,733"],
      ["dancer", "after hours", "312", "1,402"],
    ],
  },
  max: {
    name: "Max Ortega",
    handle: "@maxgrades",
    face: "max",
    quote: "“Watch it twice, then talk.”",
    bio: ["Editor → Colourist", "Grades short films for friends", "Madrid → wherever the edit is"],
    tags: ["#colour", "#editing", "#16mm"],
    stats: [960, 512, 22, 6],
    tiles: [
      ["hands", "dailies", "88", "1,206"],
      ["eye", "low tide", "1.4k", "21,093"],
      ["street", "sodium", "402", "3,977"],
      ["sea", "teal & red", "131", "844"],
    ],
  },
  juno: {
    name: "Juno Park",
    handle: "@junopark",
    face: "juno",
    quote: "“Every frame is a decision.”",
    bio: ["Writer → First-time director", "Collects stills like postcards", "Seoul → London"],
    tags: ["#script", "#stills", "#firstfilm"],
    stats: [2311, 644, 39, 11],
    tiles: [
      ["sea", "first film", "57", "903"],
      ["dancer", "floor work", "4.1k", "8,204"],
      ["eye", "low tide", "1.4k", "21,093"],
      ["hands", "postcards", "220", "2,610"],
    ],
  },
  aurel: { name: "Aurel Benn", handle: "@aurel", face: "aurel", quote: "", bio: ["", "", ""], tags: ["", "", ""], stats: [0, 0, 0, 0], tiles: [] },
  mika: { name: "Mika Sato", handle: "@mika", face: "mika", quote: "", bio: ["", "", ""], tags: ["", "", ""], stats: [0, 0, 0, 0], tiles: [] },
};

const THREADS: Thread[] = [
  {
    photo: "eye",
    host: "noa",
    role: "Director",
    caption: "Low Tide, one phone, one night",
    members: "8.6K",
    stills: "32 stills",
    tag: "#lowtide",
    title: "A still from the short film Low Tide, shot on a phone in one night",
    comments: 517,
    people: 78,
    start: [
      { id: 1, who: "max", text: "That red is unreal. Is it really just a safelight?", time: "9:02 pm" },
      { id: 2, who: "me", text: "Rewatched the freeze frame three times. Those lashes.", time: "9:10 pm" },
      { id: 3, who: "juno", text: "How is this a phone? It reads like 16mm to me.", time: "9:11 pm" },
      { id: 4, who: "me", text: "She pushed the grain in the edit, I think", time: "9:11 pm" },
    ],
    arrive: [
      ["noa", "One safelight, one phone, a borrowed bathroom. That was the whole crew."],
      ["max", "Okay. I'm shooting something this weekend."],
    ],
    reply: "Thank you. The full cut goes up on Friday.",
  },
  {
    photo: "dancer",
    host: "teo",
    role: "Dancer",
    caption: "Floor Work under one blue lamp",
    members: "4.1K",
    stills: "58 stills",
    tag: "#floorwork",
    title: "Frame 212 of Floor Work, lit by one blue lamp in an empty hall",
    comments: 304,
    people: 41,
    start: [
      { id: 1, who: "juno", text: "The blur on that hand is everything.", time: "8:40 pm" },
      { id: 2, who: "me", text: "Was the haze real or added after?", time: "8:44 pm" },
      { id: 3, who: "max", text: "Real. You can see it drift in the next frame.", time: "8:45 pm" },
      { id: 4, who: "me", text: "I need the whole sequence", time: "8:47 pm" },
    ],
    arrive: [
      ["teo", "Real haze. One fogger and the doors shut for an hour."],
      ["juno", "Frame 213 please."],
    ],
    reply: "Posting the next ten frames tonight.",
  },
  {
    photo: "street",
    host: "ines",
    role: "Photographer",
    caption: "After the last tram",
    members: "12K",
    stills: "140 stills",
    tag: "#wetground",
    title: "Walking home after the last tram, from the series Wet Ground",
    comments: 1204,
    people: 233,
    start: [
      { id: 1, who: "max", text: "The steam makes it. Did you wait for it?", time: "11:20 pm" },
      { id: 2, who: "me", text: "One lamp doing all the work.", time: "11:24 pm" },
      { id: 3, who: "juno", text: "Who is she? Feels like the last shot of a film.", time: "11:31 pm" },
      { id: 4, who: "me", text: "Or the first one.", time: "11:32 pm" },
    ],
    arrive: [
      ["ines", "A stranger. I waited twenty minutes for the steam."],
      ["max", "Print this. I'd buy it."],
    ],
    reply: "Prints open in December.",
  },
];

type Pill = { label: string; faces: [string, string]; badge: number; kind: "personal" | "group" };
const PILLS: Pill[] = [
  { label: "Low Tide crew", faces: ["aurel", "juno"], badge: 12, kind: "group" },
  { label: "Mika Sato", faces: ["hands", "mika"], badge: 3, kind: "personal" },
  { label: "Floor Work", faces: ["teo", "ines"], badge: 48, kind: "group" },
  { label: "Max Ortega", faces: ["max", "sea"], badge: 0, kind: "personal" },
];
const TABS = ["All", "Personal", "Groups", "Unread"] as const;
type Tab = (typeof TABS)[number];

const ICON = {
  back: "M15 5 8 12l7 7M8.5 12H20",
  search: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM15.3 15.3 20 20",
  plus: "M12 5v14M5 12h14",
  home: "M4.5 10.5 12 4.5l7.5 6V19a1 1 0 0 1-1 1h-4v-5.5h-5V20h-4a1 1 0 0 1-1-1Z",
  chat: "M12 4.5c4.4 0 8 3 8 6.8s-3.6 6.7-8 6.7c-.9 0-1.8-.1-2.6-.3L5 19.5l1.1-3.6C4.8 14.7 4 13.1 4 11.3 4 7.5 7.6 4.5 12 4.5Z",
  user: "M12 12a3.8 3.8 0 1 0 0-7.6 3.8 3.8 0 0 0 0 7.6ZM4.8 20c.9-3.5 3.7-5.5 7.2-5.5s6.3 2 7.2 5.5",
  people: "M9 11a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 9 11ZM3.5 19c.7-3 2.8-4.7 5.5-4.7s4.8 1.7 5.5 4.7M15.5 5a3 3 0 0 1 0 5.8M17 14.5c2 .5 3.2 2 3.6 4.5",
  frame: "M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5ZM4 15l4.5-4.5L13 15l2.5-2.5L20 17",
  clip: "M16.5 7.5 9 15a2.1 2.1 0 0 0 3 3l7.6-7.6a4 4 0 0 0-5.7-5.7L6.3 12.3a5.9 5.9 0 0 0 8.4 8.4",
  send: "M12 19V5M6 11l6-6 6 6",
  link: "M10 14a4.5 4.5 0 0 0 6.4 0l2.8-2.8a4.5 4.5 0 0 0-6.4-6.4L11.5 6M14 10a4.5 4.5 0 0 0-6.4 0l-2.8 2.8a4.5 4.5 0 0 0 6.4 6.4l1.3-1.2",
  check: "M5.5 12.5 10 17l8.5-9.5",
  moon: "M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5Z",
  clap: "M4.5 10h15v9a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1ZM4.5 10 4 6.6l14.4-2.3.5 3.4M8.6 5.9l2.2 3.3M13.4 5.1l2.2 3.3",
  aperture: "M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM9.5 4.4l5.2 9M19.6 9.5h-10.4M17.1 18.1 12 9.2M7 18.6l5.2-9M4.4 14.5h10.4",
  note: "M9 18V6.5l10-2V16M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM19 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",
};
const COMMUNITIES: { label: string; icon: string; pics: [string, string, string] }[] = [
  { label: "Night shoots", icon: ICON.moon, pics: ["street", "mika", "eye"] },
  { label: "Short film", icon: ICON.clap, pics: ["hands", "max", "sea"] },
  { label: "Grain", icon: ICON.aperture, pics: ["portrait", "dancer", "ines"] },
  { label: "Scores", icon: ICON.note, pics: ["aurel", "juno", "hands"] },
];

const SCREEN_W = 393;
const SCREEN_H = 852;
const r2 = (n: number) => Math.round(n * 100) / 100;
const fmt = (n: number) => n.toLocaleString("en-US");

function Glyph({ d, size = 22, w = 1.6 }: { d: string; size?: number; w?: number }) {
  return (
    <svg className="kno-ico" viewBox="0 0 24 24" width={size} height={size} aria-hidden style={{ strokeWidth: w }}>
      <path d={d} />
    </svg>
  );
}

/* ------------------------------------------------------------------ sound
   Tiny synthesized sounds, made in the browser. Silent when `sound` is
   false, when the page sets <html data-cd-mute="1">, and until the visitor
   has touched the page. The AudioContext is created on the first sound. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (list: Blip[]) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        for (const b of list) {
          const t = a.currentTime + (b.at ?? 0);
          const d = Math.min(b.d ?? 0.035, 0.06);
          const amp = a.createGain();
          amp.gain.setValueAtTime(0.0001, t);
          amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.003);
          amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
          amp.connect(a.destination);
          const o = a.createOscillator();
          o.type = b.type ?? "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          o.start(t);
          o.stop(t + d + 0.01);
        }
      } catch {
        /* sound is a nicety; never let it break the screen */
      }
    },
    [on],
  );
}

/* ----------------------------------------------------------------- digits
   Every digit is a strip 0–9 behind a one-line window. While `on` is false
   every strip rests on 0; turning it on rolls each one up to its digit, a
   little after the one before (the count-up on the profile). */
function Roll({ text, on, step = 55 }: { text: string; on: boolean; step?: number }) {
  const chars = text.split("");
  let k = 0;
  return (
    <span className="kno-roll" aria-hidden>
      {chars.map((c, i) => {
        if (c < "0" || c > "9")
          return (
            <span key={i} className="kno-cell">
              {c}
            </span>
          );
        const at = on ? +c : 0;
        const delay = (k++ * step) | 0;
        return (
          <span key={i} className="kno-cell kno-num">
            <span className="kno-size">{c}</span>
            <span className="kno-strip" style={{ transform: `translateY(${-at * 10}%)`, transitionDelay: `${delay}ms` }}>
              {"0123456789".split("").map((g) => (
                <span key={g}>{g}</span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}

export default function Kino({ accent = "#ff3b2f", base = "/design/apps/kino", pace = 1, sound = true }: Props) {
  const pic = (n: string) => `${base}/${n}.webp`;
  const root = useRef<HTMLDivElement>(null);
  const homeEl = useRef<HTMLDivElement>(null);
  const threadEl = useRef<HTMLElement>(null);
  const profileEl = useRef<HTMLElement>(null);
  const cardEls = useRef<(HTMLElement | null)[]>([]);
  const blip = useBlip(sound);

  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const [view, setViewState] = useState<View>("home");
  const viewRef = useRef<View>("home");
  const step = useRef(0);
  const setView = useCallback((v: View) => {
    viewRef.current = v;
    step.current = 0;
    setViewState(v);
  }, []);

  const [tab, setTab] = useState<Tab>("All");
  const [badges, setBadges] = useState(() => PILLS.map((p) => p.badge));
  const [pop, setPop] = useState<number[]>(() => PILLS.map(() => 0));
  const [cardFollow, setCardFollow] = useState<boolean[]>(() => THREADS.map(() => false));

  const [ti, setTi] = useState(0); // which thread
  const [from, setFrom] = useState({ t: 322, r: 177, b: 284, l: 16, x: 0, y: 0, s: 0.36 }); // the card the thread grew from
  const [msgs, setMsgs] = useState<Msg[]>(THREADS[0].start);
  const [typing, setTyping] = useState<Pid | null>(null);
  const [draft, setDraft] = useState("");
  const arrived = useRef(0);
  const replied = useRef(false);
  const visited = useRef(false);
  const nextId = useRef(100);

  const [pid, setPid] = useState<Pid>("noa");
  const [dot, setDot] = useState({ x: 330, y: 125 }); // where the profile circle opens from
  const [rolled, setRolled] = useState(false);
  const [follows, setFollows] = useState<Partial<Record<Pid, boolean>>>({});
  const pidRef = useRef<Pid>("noa");
  pidRef.current = pid;

  const touched = useRef(-1e9);
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const later = useCallback((name: string, ms: number, fn: () => void) => {
    clearTimeout(timers.current[name]);
    timers.current[name] = setTimeout(fn, ms);
  }, []);
  useEffect(() => {
    const t = timers.current;
    return () => Object.values(t).forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCalm(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, []);

  /* layers that are covered or closed can't be reached by Tab or a screen reader */
  useEffect(() => {
    homeEl.current?.toggleAttribute("inert", view !== "home");
    threadEl.current?.toggleAttribute("inert", view !== "thread");
    profileEl.current?.toggleAttribute("inert", view !== "profile");
  }, [view]);

  /* where a thing sits inside the screen, in screen points (the gallery may scale the phone) */
  const place = useCallback((el: Element) => {
    const R = root.current?.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (!R) return { x: 0, y: 0, w: 0, h: 0 };
    const k = R.width / SCREEN_W || 1;
    return { x: (r.left - R.left) / k, y: (r.top - R.top) / k, w: r.width / k, h: r.height / k };
  }, []);

  /* a real (not self-played) move takes the keyboard focus with it: the back button of the
     layer that opened, or the card you came from */
  const focusIn = useCallback(
    (el: Element | null) => {
      later("focus", 40, () => {
        const t = el?.matches("button") ? el : el?.querySelector<HTMLElement>(".kno-back");
        (t as HTMLElement | null | undefined)?.focus({ preventScroll: true });
      });
    },
    [later],
  );

  /* ---------------------------------------------------------- moving between the three states */
  const openThread = useCallback(
    (i: number, quiet = false) => {
      const el = cardEls.current[i];
      if (el) {
        const p = place(el);
        // the photo is drawn 568×852 (cover for a 2:3 picture); start it at the size the card shows it
        const s = Math.max(p.w / 568, p.h / 852);
        setFrom({
          t: r2(p.y),
          l: r2(p.x),
          r: r2(SCREEN_W - p.x - p.w),
          b: r2(SCREEN_H - p.y - p.h),
          x: r2(p.x + p.w / 2 - SCREEN_W / 2),
          y: r2(p.y + p.h / 2 - SCREEN_H / 2),
          s: r2(s * 1000) / 1000,
        });
      }
      if (i !== ti || viewRef.current === "home") {
        setTi(i);
        setMsgs(THREADS[i].start);
        setTyping(null);
        arrived.current = 0;
        replied.current = false;
      }
      visited.current = false;
      setView("thread");
      if (!quiet) {
        blip([{ f: 300, to: 560, d: 0.05, g: 0.03 }]);
        focusIn(threadEl.current);
      }
    },
    [place, ti, setView, blip, focusIn],
  );
  const openProfile = useCallback(
    (who: Pid, el: Element | null, quiet = false) => {
      if (el) {
        const p = place(el);
        setDot({ x: r2(p.x + p.w / 2), y: r2(p.y + p.h / 2) });
      }
      setPid(who);
      setRolled(false);
      visited.current = true;
      profileEl.current?.querySelector(".kno-pf-scroll")?.scrollTo({ top: 0 });
      setView("profile");
      later("roll", 260, () => setRolled(true));
      if (!quiet) {
        blip([{ f: 520, to: 780, d: 0.045, g: 0.03 }]);
        focusIn(profileEl.current);
      }
    },
    [place, setView, later, blip, focusIn],
  );
  const back = useCallback(
    (quiet = false) => {
      const v = viewRef.current;
      if (v === "profile") {
        setView("thread");
        if (!quiet) focusIn(threadEl.current);
      } else if (v === "thread") {
        setView("home");
        if (!quiet) focusIn(cardEls.current[ti]?.querySelector(".kno-card-open") ?? null);
        later("reset", 700, () => {
          setMsgs(THREADS[ti].start);
          setTyping(null);
          arrived.current = 0;
        });
      }
      if (!quiet && v !== "home") blip([{ f: 560, to: 300, d: 0.045, g: 0.028 }]);
    },
    [setView, later, ti, blip, focusIn],
  );

  /* ---------------------------------------------------------- the chat */
  const deliver = useCallback((who: Pid, text: string) => {
    setTyping(null);
    setMsgs((m) => [...m, { id: nextId.current++, who, text, time: "9:41 pm", fresh: true }]);
  }, []);
  const send = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMsgs((m) => [...m, { id: nextId.current++, who: "me", text, time: "9:41 pm", fresh: true }]);
    setDraft("");
    blip([{ f: 880, to: 1320, d: 0.04, g: 0.035 }]);
    if (!replied.current) {
      replied.current = true; // DEMO: the host answers your first message
      const t = THREADS[ti];
      later("typing", 900, () => setTyping(t.host));
      later("reply", 2600, () => {
        deliver(t.host, t.reply);
        blip([{ f: 1180, d: 0.03, g: 0.02 }]);
      });
    }
  };

  const toggleFollow = useCallback(
    (who: Pid, quiet = false) => {
      setFollows((f) => {
        const on = !f[who];
        if (!quiet) blip(on ? [{ f: 660, d: 0.04, g: 0.035 }, { f: 990, d: 0.05, g: 0.03, at: 0.06 }] : [{ f: 520, to: 360, d: 0.05, g: 0.03 }]);
        return { ...f, [who]: on };
      });
    },
    [blip],
  );

  const clearBadge = (i: number) => {
    setBadges((b) => b.map((n, j) => (j === i ? 0 : n)));
    blip([{ f: 1240, to: 900, d: 0.035, g: 0.03 }]);
  };

  /* ---------------------------------------------------------- the loop, when nobody is there */
  const play = useRef(0); // which card the loop opens next
  useEffect(() => {
    if (!live || calm || pace <= 0) return;
    const tick = () => {
      if (performance.now() - touched.current < 6000) return;
      const v = viewRef.current;
      const n = ++step.current;
      if (v === "home") {
        if (n === 1) {
          const i = [2, 0, 1][play.current % 3];
          setBadges((b) => b.map((x, j) => (j === i ? x + 1 : x)));
          setPop((p) => p.map((x, j) => (j === i ? x + 1 : x)));
        }
        if (n === 3) {
          const i = [0, 1, 0, 2][play.current++ % 4];
          const rail = cardEls.current[i]?.parentElement;
          if (rail) rail.scrollTo({ left: i * 210, behavior: "auto" });
          openThread(i, true);
        }
      } else if (v === "thread") {
        const t = THREADS[ti];
        if (!visited.current) {
          if (n < 2) return;
          if (arrived.current < t.arrive.length) {
            const [who, text] = t.arrive[arrived.current];
            if (n % 2 === 0) setTyping(who);
            else {
              arrived.current++;
              deliver(who, text);
            }
          } else if (n >= 7) {
            openProfile(t.host, threadEl.current?.querySelector(".kno-host-face") ?? null, true);
          }
        } else if (n === 2) back(true);
      } else if (v === "profile") {
        if (n === 3) toggleFollow(pidRef.current, true);
        if (n === 6) back(true);
      }
    };
    const id = setInterval(tick, 1500 / pace);
    return () => clearInterval(id);
  }, [live, calm, pace, ti, openThread, openProfile, back, deliver, toggleFollow]);

  /* DEMO: coming home after the loop, undo the follows and fill the badges back up */
  useEffect(() => {
    if (view !== "home") return;
    later("fresh", 900, () => {
      setFollows({});
      setCardFollow(THREADS.map(() => false));
      setBadges((b) => b.map((x, i) => (x === 0 ? PILLS[i].badge : x > PILLS[i].badge + 4 ? PILLS[i].badge : x)));
    });
  }, [view, later]);

  const mark = () => (touched.current = performance.now());
  const onKey = (e: RKeyboardEvent) => {
    mark();
    if (e.key === "Escape" && viewRef.current !== "home") {
      e.preventDefault();
      back();
    }
  };

  const T = THREADS[ti];
  const P = PEOPLE[pid];
  const followed = !!follows[pid];
  const shownPills = PILLS.map((p, i) => ({ p, i })).filter(({ p, i }) =>
    tab === "All" ? true : tab === "Personal" ? p.kind === "personal" : tab === "Groups" ? p.kind === "group" : badges[i] > 0,
  );

  return (
    <div
      ref={root}
      className="kno-root"
      data-live={live}
      data-view={view}
      style={{ "--kno-accent": accent } as CSSProperties}
      onPointerDownCapture={mark}
      onKeyDownCapture={onKey}
      onWheelCapture={mark}
    >
      <style>{css}</style>
      <StatusBar />

      {/* ================================================= CHATS ================================================= */}
      <div ref={homeEl} className="kno-home">
        <header className="kno-head">
          <h1 className="kno-title">Chats</h1>
          <button type="button" className="kno-icon-btn" aria-label="Search chats" onClick={() => blip([{ f: 700, d: 0.03, g: 0.025 }])}>
            <Glyph d={ICON.search} size={23} />
          </button>
        </header>
        <div className="kno-tabs" role="tablist" aria-label="Show">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              className="kno-tab"
              onClick={() => {
                setTab(t);
                blip([{ f: 900, d: 0.025, g: 0.022 }]);
              }}
            >
              {t}
            </button>
          ))}
          <button type="button" className="kno-plus" aria-label="New chat" onClick={() => blip([{ f: 760, to: 980, d: 0.04, g: 0.03 }])}>
            <Glyph d={ICON.plus} size={20} w={1.9} />
          </button>
        </div>

        {/* ---- story pills (story-pills in the library) ---- */}
        <div className="kno-pills" key={tab}>
          {shownPills.map(({ p, i }) => (
            <button
              key={p.label}
              type="button"
              className="kno-pill"
              data-ring={i === 0}
              aria-label={`${p.label}, ${badges[i] ? `${badges[i]} unread` : "all read"}`}
              onClick={() => clearBadge(i)}
            >
              {p.faces.map((f, k) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={k} className="kno-pill-face" src={pic(f)} alt="" width={52} height={52} draggable={false} />
              ))}
              <span className="kno-badge" data-on={badges[i] > 0} aria-hidden>
                <span key={pop[i]} className={pop[i] ? "kno-badge-in kno-pop" : "kno-badge-in"}>
                  {badges[i] || ""}
                </span>
              </span>
            </button>
          ))}
          {shownPills.length === 0 && <p className="kno-empty">All caught up</p>}
        </div>

        <section className="kno-sec kno-sec-people">
          <h2 className="kno-h2">People</h2>
          <p className="kno-sub">Threads your friends started</p>
          <div className="kno-rail">
            {THREADS.map((t, i) => {
              const h = PEOPLE[t.host];
              return (
                <article key={t.photo} ref={(el) => void (cardEls.current[i] = el)} className="kno-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="kno-card-photo" src={pic(t.photo)} alt="" draggable={false} />
                  <span className="kno-card-shade" aria-hidden />
                  <button type="button" className="kno-card-open" aria-label={`Open ${h.name}'s thread: ${t.caption}`} onClick={() => openThread(i)} />
                  <span className="kno-card-who" aria-hidden>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={pic(h.bw ?? h.face)} alt="" width={30} height={30} />
                    <span>
                      <b>{h.name}</b>
                      <small>{t.role}</small>
                    </span>
                  </span>
                  <button
                    type="button"
                    className="kno-card-follow"
                    aria-pressed={cardFollow[i]}
                    onClick={() => {
                      setCardFollow((c) => c.map((x, j) => (j === i ? !x : x)));
                      blip([{ f: cardFollow[i] ? 520 : 880, d: 0.035, g: 0.03 }]);
                    }}
                  >
                    {cardFollow[i] ? "Following" : "Follow"}
                  </button>
                  <span className="kno-card-cap" aria-hidden>
                    {t.caption}
                  </span>
                  <span className="kno-card-meta" aria-hidden>
                    <span>
                      <i>
                        <Glyph d={ICON.people} size={13} />
                      </i>
                      {t.members}
                    </span>
                    <span>
                      <i>
                        <Glyph d={ICON.frame} size={13} />
                      </i>
                      {t.stills}
                    </span>
                  </span>
                </article>
              );
            })}
          </div>
        </section>

        <section className="kno-sec kno-sec-com">
          <h2 className="kno-h2">Communities</h2>
          <p className="kno-sub">Rooms that never sleep</p>
          <div className="kno-rail kno-rail-com">
            {COMMUNITIES.map((c) => (
              <button key={c.label} type="button" className="kno-com" onClick={() => blip([{ f: 640, d: 0.03, g: 0.025 }])}>
                <span className="kno-com-grid" aria-hidden>
                  <span className="kno-com-icon">
                    <Glyph d={c.icon} size={17} />
                  </span>
                  {c.pics.map((p) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={p} src={pic(p)} alt="" width={36} height={36} draggable={false} />
                  ))}
                </span>
                <span className="kno-com-label">{c.label}</span>
              </button>
            ))}
          </div>
        </section>

        <nav className="kno-bar" aria-label="Kino">
          <button type="button" className="kno-bar-btn" aria-label="Home" onClick={() => blip([{ f: 700, d: 0.03, g: 0.022 }])}>
            <Glyph d={ICON.home} size={21} />
          </button>
          <span className="kno-bar-mid">
            <button type="button" className="kno-bar-chats" aria-current="page">
              <Glyph d={ICON.chat} size={19} />
              Chats
            </button>
            <button type="button" className="kno-bar-btn" aria-label="Start a thread" onClick={() => blip([{ f: 760, to: 980, d: 0.04, g: 0.03 }])}>
              <Glyph d={ICON.plus} size={21} w={1.9} />
            </button>
          </span>
          <button type="button" className="kno-bar-btn" aria-label="You" onClick={() => blip([{ f: 700, d: 0.03, g: 0.022 }])}>
            <Glyph d={ICON.user} size={21} />
          </button>
        </nav>
      </div>

      {/* ================================================= THE THREAD ================================================= */}
      <section
        ref={threadEl}
        className="kno-thread"
        data-open={view !== "home"}
        aria-label={`${PEOPLE[T.host].name}'s thread`}
        style={
          {
            "--kno-t": `${from.t}px`,
            "--kno-r": `${from.r}px`,
            "--kno-b": `${from.b}px`,
            "--kno-l": `${from.l}px`,
            "--kno-x": `${from.x}px`,
            "--kno-y": `${from.y}px`,
            "--kno-s": from.s,
          } as CSSProperties
        }
      >
        <div className="kno-th-pic">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="kno-th-photo" src={pic(T.photo)} alt="" draggable={false} />
        </div>
        <span className="kno-th-shade" aria-hidden />
        <div className="kno-th-top">
          <button type="button" className="kno-back" aria-label="Back to chats" onClick={() => back()}>
            <Glyph d={ICON.back} size={22} w={1.8} />
          </button>
          <div className="kno-th-meta">
            <span className="kno-tag">{T.tag}</span>
            <span className="kno-count">
              <Glyph d={ICON.chat} size={16} />
              {fmt(T.comments + msgs.length - T.start.length)}
            </span>
            <span className="kno-count">
              <Glyph d={ICON.user} size={16} />
              {T.people}
            </span>
            <button type="button" className="kno-host" onClick={(e) => openProfile(T.host, e.currentTarget.querySelector("img"))}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="kno-host-face" src={pic(PEOPLE[T.host].bw ?? PEOPLE[T.host].face)} alt="" width={26} height={26} />
              {PEOPLE[T.host].name}
            </button>
          </div>
          <h2 className="kno-th-title">{T.title}</h2>
        </div>

        <div className="kno-sheet">
          <span className="kno-grab" aria-hidden />
          <ol className="kno-list" aria-live="polite">
            {msgs.map((m) => {
              const me = m.who === "me";
              const who = me ? null : PEOPLE[m.who as Pid];
              return (
                <li key={`${ti}-${m.id}`} className="kno-msg" data-me={me} data-fresh={m.fresh ? true : undefined}>
                  <div className="kno-msg-in">
                    <p className="kno-bub">{m.text}</p>
                    <p className="kno-meta">
                      {who && (
                        <button type="button" className="kno-face-btn" aria-label={`Open ${who.name}'s profile`} onClick={(e) => openProfile(m.who as Pid, e.currentTarget)}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={pic(who.bw ?? who.face)} alt="" width={20} height={20} />
                        </button>
                      )}
                      {who && <span className="kno-meta-name">{who.name}</span>}
                      <span className="kno-meta-time">{m.time}</span>
                    </p>
                  </div>
                </li>
              );
            })}
            {typing && (
              <li key={`typing-${typing}`} className="kno-msg" data-fresh>
                <div className="kno-msg-in">
                  <p className="kno-bub kno-dots" aria-label={`${PEOPLE[typing].name} is typing`}>
                    <i />
                    <i />
                    <i />
                  </p>
                  <p className="kno-meta">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="kno-meta-face" src={pic(PEOPLE[typing].bw ?? PEOPLE[typing].face)} alt="" width={20} height={20} />
                    <span className="kno-meta-name">{PEOPLE[typing].name}</span>
                    <span className="kno-meta-time">typing</span>
                  </p>
                </div>
              </li>
            )}
          </ol>
          <form className="kno-field" onSubmit={send}>
            <span className="kno-field-clip" aria-hidden>
              <Glyph d={ICON.clip} size={19} />
            </span>
            <input className="kno-input" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Send a message" aria-label="Message" maxLength={140} enterKeyHint="send" />
            <button type="submit" className="kno-send" data-on={draft.trim().length > 0} aria-label="Send">
              <Glyph d={ICON.send} size={18} w={2} />
            </button>
          </form>
        </div>
      </section>

      {/* ================================================= THE PROFILE ================================================= */}
      <section
        ref={profileEl}
        className="kno-profile"
        data-open={view === "profile"}
        aria-label={`${P.name}'s profile`}
        style={{ "--kno-px": `${dot.x}px`, "--kno-py": `${dot.y}px` } as CSSProperties}
      >
        <div className="kno-pf-scroll">
          <div className="kno-pf-hero">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="kno-pf-photo" data-grey={!P.bw} src={pic(P.bw ?? P.face)} alt="" draggable={false} />
          </div>
          <div className="kno-pf-body">
            <div className="kno-pf-row">
              <h2 className="kno-pf-name">{P.name}</h2>
              <button type="button" className="kno-pf-link" aria-label={`Copy ${P.handle}'s link`} onClick={() => blip([{ f: 980, d: 0.03, g: 0.025 }])}>
                <Glyph d={ICON.link} size={20} />
              </button>
            </div>
            <p className="kno-pf-handle">{P.handle}</p>
            <dl className="kno-stats">
              {(["Followers", "Following", "Stills", "Threads"] as const).map((label, i) => {
                const n = P.stats[i] + (i === 0 && followed ? 1 : 0);
                return (
                  <div key={label} className="kno-stat">
                    <dt>{label}</dt>
                    <dd aria-label={fmt(n)}>
                      <Roll text={fmt(n)} on={rolled || calm} step={calm ? 0 : 55} />
                    </dd>
                  </div>
                );
              })}
            </dl>
            <p className="kno-quote">{P.quote}</p>
            <p className="kno-bio">
              {P.bio.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </p>
            <p className="kno-tags">
              {P.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </p>
            <h3 className="kno-h2 kno-pf-h">Threads</h3>
            <ul className="kno-tiles">
              {P.tiles.map(([p, name, members, count]) => (
                <li key={name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={pic(p)} alt="" width={64} height={64} draggable={false} />
                  <span>
                    <small>
                      <Glyph d={ICON.people} size={12} />
                      {members}
                    </small>
                    <b>{name}</b>
                    <small>
                      <Glyph d={ICON.chat} size={12} />
                      {count}
                    </small>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <button type="button" className="kno-back kno-pf-back" aria-label="Back to the thread" onClick={() => back()}>
          <Glyph d={ICON.back} size={22} w={1.8} />
        </button>
        <span className="kno-online" aria-label="Online now">
          online <i />
        </span>
        <span className="kno-follow-fade" aria-hidden />
        <button type="button" className="kno-follow" data-on={followed} aria-pressed={followed} onClick={() => toggleFollow(pid)}>
          <span className="kno-follow-fill" aria-hidden />
          <span className="kno-follow-labels">
            <span>Follow</span>
            <span>
              <Glyph d={ICON.check} size={17} w={2} />
              Following
            </span>
          </span>
        </button>
      </section>

      <span className="kno-home-ind" aria-hidden />
    </div>
  );
}

function StatusBar() {
  return (
    <div className="kno-status" aria-hidden>
      <span className="kno-clock">9:41</span>
      <span className="kno-sys">
        <svg viewBox="0 0 19 12" width="19" height="12">
          <rect x="0" y="7.5" width="3.2" height="4.5" rx="1" />
          <rect x="5.1" y="5.2" width="3.2" height="6.8" rx="1" />
          <rect x="10.2" y="2.7" width="3.2" height="9.3" rx="1" />
          <rect x="15.3" y="0" width="3.2" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 17 12" width="17" height="12">
          <path d="M8.5 2.3c2.4 0 4.6.9 6.3 2.5L16 3.6C14 1.6 11.4.5 8.5.5S3 1.6 1 3.6l1.2 1.2C3.9 3.2 6.1 2.3 8.5 2.3Z" />
          <path d="M8.5 5.9c1.4 0 2.7.5 3.7 1.4l1.2-1.2C12.1 4.8 10.4 4.1 8.5 4.1S4.9 4.8 3.6 6.1l1.2 1.2c1-.9 2.3-1.4 3.7-1.4Z" />
          <path d="M8.5 9.4c.5 0 1 .2 1.3.5L8.5 11.3 7.2 9.9c.3-.3.8-.5 1.3-.5Z" />
        </svg>
        <svg viewBox="0 0 28 13" width="28" height="13">
          <rect x=".5" y=".5" width="24" height="12" rx="3.8" fill="none" stroke="currentColor" strokeOpacity=".4" />
          <rect x="2" y="2" width="20" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&display=swap');

.kno-root {
  --kno-accent: #ff3b2f;
  --kno-ground: #121212; --kno-surface: #1d1d1e; --kno-well: #262628; --kno-dim: #7a7a7d; --kno-line: rgba(255,255,255,.1);
  --kno-spring: cubic-bezier(.3,1.35,.5,1); --kno-out: cubic-bezier(.2,.8,.2,1); --kno-io: cubic-bezier(.65,0,.25,1);
  position: relative; overflow: hidden; width: 393px; height: 852px; background: var(--kno-ground); color: #fff;
  font-family: "Inter Tight", -apple-system, "SF Pro Text", system-ui, sans-serif; font-weight: 500;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none; isolation: isolate;
}
:where(.kno-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; text-align: left; }
.kno-root button:focus-visible, .kno-root input:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
:where(.kno-root) :where(p, ul, ol, dl, dd, h1, h2, h3) { margin: 0; padding: 0; list-style: none; }
:where(.kno-root) img { display: block; object-fit: cover; -webkit-user-drag: none; }
.kno-root[data-live="false"] * { animation-play-state: paused !important; }
.kno-ico { display: block; flex: none; fill: none; stroke: currentColor; stroke-linecap: round; stroke-linejoin: round; }

.kno-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 20; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; }
.kno-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.kno-sys { display: flex; gap: 6px; align-items: center; }
.kno-sys svg { fill: currentColor; display: block; }
.kno-home-ind { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #fff; z-index: 20; pointer-events: none; }

/* ------------------------------------------------ home */
.kno-home { position: absolute; inset: 0; transform-origin: 50% 40%; transition: transform 560ms var(--kno-out), filter 560ms var(--kno-out); }
.kno-root:not([data-view="home"]) .kno-home { transform: scale(.94); filter: brightness(.45); }
.kno-head { position: absolute; left: 16px; right: 12px; top: 62px; height: 46px; display: flex; align-items: center; justify-content: space-between; }
.kno-title { font-size: 36px; font-weight: 800; letter-spacing: -.045em; line-height: 1; }
.kno-icon-btn { width: 44px; height: 44px; display: grid; place-items: center; border-radius: 50%; }
.kno-tabs { position: absolute; left: 16px; right: 16px; top: 114px; height: 44px; display: flex; align-items: center; gap: 20px; }
.kno-tab { font-size: 16.5px; font-weight: 600; letter-spacing: -.02em; color: #5f5f62; height: 44px; transition: color 200ms; }
.kno-tab[aria-selected="true"] { color: #fff; }
.kno-plus { margin-left: auto; width: 40px; height: 40px; border-radius: 50%; background: #fff; color: #111; display: grid; place-items: center; transition: transform 300ms var(--kno-spring); }
.kno-plus:active, .kno-bar-btn:active, .kno-bar-chats:active { transform: scale(.92); transition-duration: 90ms; }

.kno-pills { position: absolute; left: 0; right: 0; top: 168px; height: 82px; display: flex; gap: 10px; padding: 12px 16px 0; overflow-x: auto; scrollbar-width: none; animation: kno-fade 260ms var(--kno-out); }
.kno-pills::-webkit-scrollbar, .kno-rail::-webkit-scrollbar, .kno-pf-scroll::-webkit-scrollbar { display: none; }
.kno-pill { position: relative; flex: none; display: flex; height: 64px; padding: 5px; border-radius: 32px; background: var(--kno-surface); box-shadow: inset 0 0 0 1px var(--kno-line); transition: transform 380ms var(--kno-spring); }
.kno-pill[data-ring="true"] { box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--kno-accent) 80%, #fff); }
.kno-pill:active { transform: scale(.95); transition-duration: 90ms; }
.kno-pill-face { width: 54px; height: 54px; border-radius: 50%; background: #2a2a2a; }
.kno-pill-face + .kno-pill-face { margin-left: -12px; box-shadow: 0 0 0 3px var(--kno-surface); }
.kno-badge { position: absolute; right: -3px; top: -7px; min-width: 24px; height: 24px; display: grid; place-items: center; transform: scale(0); transition: transform 260ms cubic-bezier(.5,0,.75,0); }
.kno-badge[data-on="true"] { transform: scale(1); transition: transform 460ms var(--kno-spring); }
.kno-badge-in { min-width: 24px; height: 24px; padding: 0 6px; box-sizing: border-box; border-radius: 12px; background: var(--kno-accent); box-shadow: 0 0 0 3px var(--kno-ground); color: #fff; font-size: 12px; font-weight: 700; display: grid; place-items: center; font-variant-numeric: tabular-nums; letter-spacing: -.02em; }
.kno-pop { animation: kno-pop 520ms var(--kno-spring); }
@keyframes kno-pop { 0% { transform: scale(1); } 30% { transform: scale(1.45); } 100% { transform: scale(1); } }
.kno-empty { align-self: center; color: var(--kno-dim); font-size: 14px; padding-left: 4px; }

.kno-sec { position: absolute; left: 0; right: 0; }
.kno-sec-people { top: 262px; }
.kno-sec-com { top: 588px; }
.kno-h2 { font-size: 29px; font-weight: 800; letter-spacing: -.045em; line-height: 1.05; padding: 0 16px; }
.kno-sub { font-size: 14px; color: #5f5f62; letter-spacing: -.01em; padding: 3px 16px 0; }
.kno-rail { display: flex; gap: 10px; padding: 12px 16px 0; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding: 16px; scrollbar-width: none; }

.kno-card { position: relative; flex: none; width: 200px; height: 248px; border-radius: 26px; overflow: hidden; scroll-snap-align: start; background: #222; transition: transform 380ms var(--kno-spring); }
.kno-card:has(.kno-card-open:active) { transform: scale(.97); transition-duration: 110ms; }
.kno-card-photo { position: absolute; inset: 0; width: 100%; height: 100%; }
.kno-card-shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.42), transparent 30%, transparent 46%, rgba(0,0,0,.72) 100%); pointer-events: none; }
.kno-card-open { position: absolute; inset: 0; border-radius: inherit; z-index: 1; }
.kno-card-who { position: absolute; left: 10px; top: 10px; right: 78px; display: flex; gap: 7px; align-items: center; pointer-events: none; z-index: 2; }
.kno-card-who img { width: 30px; height: 30px; border-radius: 50%; flex: none; box-shadow: 0 0 0 1.5px rgba(255,255,255,.5); }
.kno-card-who span { display: grid; min-width: 0; }
.kno-card-who b { font-size: 12.5px; font-weight: 600; letter-spacing: -.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.kno-card-who small { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 9px; font-weight: 600; letter-spacing: .07em; text-transform: uppercase; color: rgba(255,255,255,.66); }
.kno-card-follow { position: absolute; right: 9px; top: 11px; z-index: 2; height: 26px; padding: 0 10px; border-radius: 13px; background: rgba(10,10,10,.62); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); font-size: 9.5px !important; font-weight: 600 !important; letter-spacing: .08em; text-transform: uppercase; transition: background-color 220ms, color 220ms, transform 300ms var(--kno-spring); }
.kno-card-follow[aria-pressed="true"] { background: #fff; color: #111 !important; }
.kno-card-follow:active { transform: scale(.92); }
.kno-card-cap { position: absolute; left: 14px; right: 12px; bottom: 46px; font-size: 22px; font-weight: 800; letter-spacing: -.045em; line-height: 1; pointer-events: none; z-index: 2; text-wrap: balance; }
.kno-card-meta { position: absolute; left: 12px; right: 12px; bottom: 12px; display: flex; gap: 12px; font-size: 11.5px; font-weight: 500; color: rgba(255,255,255,.82); pointer-events: none; z-index: 2; }
.kno-card-meta > span { display: flex; align-items: center; gap: 6px; }
.kno-card-meta i { width: 24px; height: 24px; border-radius: 50%; background: rgba(10,10,10,.6); display: grid; place-items: center; }

.kno-rail-com { gap: 12px; }
.kno-com { flex: none; display: grid; gap: 7px; width: 90px; scroll-snap-align: start; transition: transform 380ms var(--kno-spring); }
.kno-com:active { transform: scale(.95); transition-duration: 90ms; }
.kno-com-grid { width: 90px; height: 90px; box-sizing: border-box; padding: 6px; border-radius: 28px; background: var(--kno-surface); display: grid; grid-template-columns: 1fr 1fr; gap: 4px; }
.kno-com-grid img, .kno-com-icon { width: 37px; height: 37px; border-radius: 50%; }
.kno-com-icon { display: grid; place-items: center; background: var(--kno-well); }
.kno-com-label { font-size: 13px; font-weight: 500; letter-spacing: -.01em; padding-left: 4px; color: #d8d8da; }

.kno-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 118px; padding: 0 16px 30px; box-sizing: border-box; display: flex; align-items: flex-end; justify-content: space-between; background: linear-gradient(180deg, rgba(18,18,18,0), rgba(18,18,18,.86) 55%); }
.kno-bar-mid { display: flex; gap: 6px; }
.kno-bar-btn { width: 52px; height: 52px; border-radius: 50%; background: #fff; color: #111; display: grid; place-items: center; box-shadow: 0 10px 24px -10px rgba(0,0,0,.7); transition: transform 300ms var(--kno-spring); }
.kno-bar-chats { height: 52px; padding: 0 20px 0 17px; border-radius: 26px; background: #fff; color: #111 !important; display: flex; align-items: center; gap: 7px; font-size: 15px !important; font-weight: 600 !important; letter-spacing: -.02em; box-shadow: 0 10px 24px -10px rgba(0,0,0,.7); transition: transform 300ms var(--kno-spring); }

/* ------------------------------------------------ the thread: the card's photo grows to the screen */
.kno-thread { position: absolute; inset: 0; z-index: 5; overflow: hidden; background: #1a0505; visibility: hidden;
  clip-path: inset(var(--kno-t) var(--kno-r) var(--kno-b) var(--kno-l) round 26px);
  transition: clip-path 440ms var(--kno-io), visibility 0s linear 440ms; }
.kno-thread[data-open="true"] { visibility: visible; clip-path: inset(0 0 0 0 round 0px); transition: clip-path 620ms var(--kno-io), visibility 0s; }
.kno-th-pic { position: absolute; inset: 0; overflow: hidden; }
.kno-th-photo { position: absolute; left: -87.5px; top: 0; width: 568px !important; height: 852px !important;
  transform: translate(var(--kno-x), var(--kno-y)) scale(var(--kno-s)); transition: transform 440ms var(--kno-io); }
.kno-thread[data-open="true"] .kno-th-photo { transform: none; transition: transform 620ms var(--kno-io); }
.kno-th-shade { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, rgba(20,0,0,.38) 0%, rgba(20,0,0,0) 22%, rgba(20,0,0,0) 40%, rgba(12,2,2,.5) 62%); }
.kno-th-top, .kno-sheet { opacity: 0; transform: translateY(18px); transition: opacity 160ms ease, transform 200ms ease; }
.kno-thread[data-open="true"] .kno-th-top, .kno-thread[data-open="true"] .kno-sheet { opacity: 1; transform: none; transition: opacity 360ms ease 380ms, transform 560ms var(--kno-out) 380ms; }
.kno-thread[data-open="true"] .kno-sheet { transition-delay: 460ms; }
.kno-th-top { position: absolute; left: 0; right: 0; top: 56px; z-index: 2; }
.kno-back { position: absolute; left: 8px; top: 0; width: 44px; height: 44px; display: grid; place-items: center; border-radius: 50%; transition: transform 300ms var(--kno-spring); }
.kno-back:active { transform: scale(.88); }
.kno-th-meta { position: absolute; left: 16px; right: 16px; top: 52px; height: 36px; display: flex; align-items: center; gap: 14px; }
.kno-tag { height: 34px; padding: 0 15px; border-radius: 17px; background: #0d0d0d; display: grid; place-items: center; font-size: 13px; font-weight: 600; letter-spacing: -.01em; }
.kno-count { display: flex; align-items: center; gap: 5px; font-size: 13.5px; font-weight: 500; letter-spacing: -.01em; font-variant-numeric: tabular-nums; }
.kno-host { margin-left: auto; height: 36px; padding: 0 14px 0 5px; border-radius: 18px; display: flex; align-items: center; gap: 8px; font-size: 13px !important; font-weight: 500 !important; letter-spacing: -.01em; background: rgba(255,255,255,.18); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); box-shadow: inset 0 0 0 1px rgba(255,255,255,.16); transition: transform 300ms var(--kno-spring); }
.kno-host:active { transform: scale(.95); }
.kno-host img { width: 26px; height: 26px; border-radius: 50%; }
.kno-th-title { position: absolute; left: 16px; right: 18px; top: 104px; font-size: 35px; font-weight: 800; letter-spacing: -.05em; line-height: .98; text-wrap: balance; text-shadow: 0 2px 30px rgba(40,0,0,.35); }

.kno-sheet { position: absolute; left: 0; right: 0; top: 404px; bottom: 0; z-index: 2; }
.kno-sheet::before { content: ""; position: absolute; inset: 0; border-radius: 30px 30px 0 0; background: linear-gradient(180deg, rgba(20,6,6,.12), rgba(10,4,4,.56) 70%, rgba(8,4,4,.8)); -webkit-backdrop-filter: blur(22px) saturate(1.25); backdrop-filter: blur(22px) saturate(1.25); box-shadow: inset 0 1px 0 rgba(255,255,255,.12); }
.kno-grab { position: absolute; left: 50%; top: -14px; width: 40px; height: 4px; margin-left: -20px; border-radius: 2px; background: rgba(255,255,255,.75); }
.kno-list { position: absolute; left: 16px; right: 16px; top: 12px; bottom: 86px; display: flex; flex-direction: column; justify-content: flex-end; gap: 8px; overflow: hidden;
  -webkit-mask: linear-gradient(transparent, #000 56px); mask: linear-gradient(transparent, #000 56px); }
.kno-msg { display: grid; grid-template-rows: 1fr; flex: none; }
.kno-msg[data-fresh] { animation: kno-grow 460ms var(--kno-out) both; }
@keyframes kno-grow { from { grid-template-rows: 0fr; } to { grid-template-rows: 1fr; } }
.kno-msg-in { min-height: 0; overflow: hidden; display: flex; flex-direction: column; align-items: flex-start; gap: 5px; padding: 2px 0; }
.kno-msg[data-me="true"] .kno-msg-in { align-items: flex-end; }
.kno-bub { max-width: 80%; padding: 10px 14px 11px; border-radius: 20px 20px 20px 7px; font-size: 14.5px; font-weight: 450; line-height: 1.3; letter-spacing: -.012em; background: rgba(255,255,255,.14); box-shadow: inset 0 0 0 1px rgba(255,255,255,.1); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); transform-origin: 0 100%; }
.kno-msg[data-me="true"] .kno-bub { background: #fff; color: #121212; border-radius: 20px 20px 7px 20px; box-shadow: none; transform-origin: 100% 100%; }
.kno-msg[data-fresh] .kno-bub { animation: kno-bub 520ms var(--kno-spring) 80ms both; }
@keyframes kno-bub { from { transform: scale(.6); opacity: 0; } to { transform: none; opacity: 1; } }
.kno-meta { display: flex; align-items: center; gap: 7px; font-size: 12.5px; letter-spacing: -.01em; padding: 0 2px; }
.kno-meta img { width: 20px; height: 20px; border-radius: 50%; }
.kno-face-btn { position: relative; width: 20px; height: 20px; border-radius: 50%; transition: transform 300ms var(--kno-spring); }
.kno-face-btn::after { content: ""; position: absolute; inset: -12px; }
.kno-face-btn:active { transform: scale(.85); }
.kno-meta-name { font-weight: 500; color: rgba(255,255,255,.9); }
.kno-meta-time { color: rgba(255,255,255,.55); font-variant-numeric: tabular-nums; }
.kno-dots { display: flex; gap: 4px; padding: 14px 16px 15px; }
.kno-dots i { width: 7px; height: 7px; border-radius: 50%; background: #fff; opacity: .4; animation: kno-dot 1.1s ease-in-out infinite; }
.kno-dots i:nth-child(2) { animation-delay: .15s; }
.kno-dots i:nth-child(3) { animation-delay: .3s; }
@keyframes kno-dot { 0%, 60%, 100% { transform: none; opacity: .4; } 30% { transform: translateY(-4px); opacity: 1; } }

.kno-field { position: absolute; left: 16px; right: 16px; bottom: 30px; height: 52px; border-radius: 20px; display: flex; align-items: center; gap: 4px; padding: 0 6px 0 14px; background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1px rgba(255,255,255,.12); -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px); }
.kno-field-clip { color: rgba(255,255,255,.6); }
.kno-input { flex: 1; min-width: 0; height: 100%; border: 0; outline: 0; background: none; color: #fff; font: inherit; font-size: 15px; letter-spacing: -.01em; padding: 0 6px; user-select: text; -webkit-user-select: text; }
.kno-input::placeholder { color: rgba(255,255,255,.5); }
.kno-input:focus-visible { outline: none !important; }
.kno-field:focus-within { box-shadow: inset 0 0 0 1px rgba(255,255,255,.38); }
.kno-send { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.14); color: rgba(255,255,255,.5) !important; transition: background-color 220ms, color 220ms, transform 380ms var(--kno-spring); transform: scale(.88); }
.kno-send[data-on="true"] { background: #fff; color: #111 !important; transform: none; }
.kno-send:active { transform: scale(.85); transition-duration: 90ms; }

/* ------------------------------------------------ the profile: a circle opens from the face you touched */
.kno-profile { position: absolute; inset: 0; z-index: 8; overflow: hidden; background: var(--kno-ground); visibility: hidden;
  clip-path: circle(0px at var(--kno-px) var(--kno-py));
  transition: clip-path 420ms var(--kno-io), visibility 0s linear 420ms; }
.kno-profile[data-open="true"] { visibility: visible; clip-path: circle(880px at var(--kno-px) var(--kno-py)); transition: clip-path 720ms cubic-bezier(.6,0,.25,1), visibility 0s; }
.kno-pf-scroll { position: absolute; inset: 0; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: none; }
.kno-pf-hero { position: relative; height: 420px; overflow: hidden; }
.kno-pf-photo { width: 100%; height: 100%; object-position: 50% 30%; transform: scale(1.12); transition: transform 900ms var(--kno-out); }
.kno-pf-photo[data-grey="true"] { filter: grayscale(1) contrast(1.15) brightness(.92); }
.kno-profile[data-open="true"] .kno-pf-photo { transform: none; }
.kno-pf-hero::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(18,18,18,.35) 0%, rgba(18,18,18,0) 20%, rgba(18,18,18,0) 52%, #121212 97%); }
.kno-pf-body { position: relative; margin-top: -76px; padding: 0 16px 128px; }
.kno-pf-body > * { opacity: 0; transform: translateY(14px); transition: opacity 120ms, transform 120ms; }
.kno-profile[data-open="true"] .kno-pf-body > * { opacity: 1; transform: none; transition: opacity 420ms ease, transform 620ms var(--kno-out); }
.kno-profile[data-open="true"] .kno-pf-body > :nth-child(1) { transition-delay: 220ms; }
.kno-profile[data-open="true"] .kno-pf-body > :nth-child(2) { transition-delay: 260ms; }
.kno-profile[data-open="true"] .kno-pf-body > :nth-child(3) { transition-delay: 300ms; }
.kno-profile[data-open="true"] .kno-pf-body > :nth-child(4) { transition-delay: 340ms; }
.kno-profile[data-open="true"] .kno-pf-body > :nth-child(n+5) { transition-delay: 380ms; }
.kno-pf-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.kno-pf-name { font-size: 43px; font-weight: 800; letter-spacing: -.055em; line-height: 1; white-space: nowrap; }
.kno-pf-link { flex: none; width: 50px; height: 50px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.14); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); box-shadow: inset 0 0 0 1px rgba(255,255,255,.14); transition: transform 300ms var(--kno-spring); }
.kno-pf-link:active { transform: scale(.9); }
.kno-pf-handle { font-size: 15px; color: #a5a5a8; letter-spacing: -.01em; margin-top: 4px; }
.kno-stats { display: flex; margin-top: 18px; }
.kno-stat { flex: 1 1 auto; display: flex; flex-direction: column-reverse; gap: 2px; position: relative; padding-left: 16px; }
.kno-stat:first-child { padding-left: 0; }
.kno-stat + .kno-stat::before { content: ""; position: absolute; left: 0; top: 7px; width: 1px; height: 26px; background: rgba(255,255,255,.22); }
.kno-stat dt { font-size: 12.5px; color: #6e6e72; letter-spacing: -.01em; }
.kno-stat dd { font-size: 22px; font-weight: 700; letter-spacing: -.04em; line-height: 1.15; }
.kno-quote { font-size: 24px; font-weight: 700; letter-spacing: -.045em; line-height: 1.08; margin-top: 22px; }
.kno-bio { display: grid; gap: 3px; margin-top: 10px; font-size: 14.5px; color: #c9c9cc; letter-spacing: -.012em; }
.kno-tags { display: flex; gap: 8px; margin-top: 15px; flex-wrap: wrap; }
.kno-tags span { height: 32px; padding: 0 13px; border-radius: 16px; background: var(--kno-surface); display: grid; place-items: center; font-size: 12.5px; color: #dcdcde; letter-spacing: -.01em; }
.kno-pf-h { padding: 0; margin-top: 26px; font-size: 27px; }
.kno-tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 10px; margin-top: 14px; }
.kno-tiles li { display: flex; gap: 10px; align-items: center; }
.kno-tiles img { width: 70px; height: 70px; border-radius: 16px; flex: none; }
.kno-tiles span { display: grid; gap: 2px; }
.kno-tiles small { display: flex; align-items: center; gap: 4px; font-size: 11px; color: #8d8d90; font-variant-numeric: tabular-nums; }
.kno-tiles b { font-size: 16px; font-weight: 600; letter-spacing: -.03em; }
.kno-pf-back { top: 56px; z-index: 3; }
.kno-online { position: absolute; right: 18px; top: 66px; z-index: 3; display: flex; align-items: center; gap: 7px; font-size: 13.5px; color: rgba(255,255,255,.8); letter-spacing: -.01em; }
.kno-online i { width: 9px; height: 9px; border-radius: 50%; background: #34d058; box-shadow: 0 0 10px #34d058; }
.kno-follow-fade { position: absolute; left: 0; right: 0; bottom: 0; height: 128px; z-index: 2; pointer-events: none; background: linear-gradient(180deg, rgba(18,18,18,0), rgba(18,18,18,.9) 58%); }
.kno-follow { position: absolute; left: 16px; right: 16px; bottom: 30px; height: 58px; z-index: 3; border-radius: 29px; overflow: hidden; isolation: isolate;
  background: #232325; box-shadow: inset 0 0 0 1px rgba(255,255,255,.14); transition: transform 380ms var(--kno-spring); }
.kno-follow:active { transform: scale(.97); transition-duration: 100ms; }
.kno-follow-fill { position: absolute; inset: 0; z-index: -1; border-radius: inherit;
  background: linear-gradient(90deg, var(--kno-accent) 0%, color-mix(in srgb, var(--kno-accent) 45%, #ff8a1e) 52%, #ffc046 100%);
  clip-path: inset(0 0 0 0 round 29px); transition: clip-path 520ms var(--kno-io); }
.kno-follow[data-on="true"] .kno-follow-fill { clip-path: inset(0 0 0 100% round 29px); transition-duration: 380ms; }
.kno-follow-labels { position: absolute; inset: 0; display: grid; overflow: hidden; }
.kno-follow-labels > span { grid-area: 1 / 1; display: flex; align-items: center; justify-content: center; gap: 7px; transition: transform 520ms var(--kno-spring), opacity 220ms; }
.kno-follow-labels > span:first-child { font-size: 15px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; color: #1b0a05; }
.kno-follow-labels > span:last-child { font-size: 16px; font-weight: 600; letter-spacing: -.02em; color: #fff; transform: translateY(110%); opacity: 0; }
.kno-follow[data-on="true"] .kno-follow-labels > span:first-child { transform: translateY(-110%); opacity: 0; }
.kno-follow[data-on="true"] .kno-follow-labels > span:last-child { transform: none; opacity: 1; }

/* digits */
.kno-roll { display: inline-flex; font-variant-numeric: tabular-nums; }
.kno-cell { position: relative; display: block; height: 1.15em; line-height: 1.15; white-space: pre; }
.kno-num { overflow: hidden; }
.kno-size { display: block; visibility: hidden; }
.kno-strip { position: absolute; left: 0; right: 0; top: 0; display: block; text-align: center; transition: transform 900ms cubic-bezier(.2,.9,.25,1.05); will-change: transform; }
.kno-strip > span { display: block; height: 1.15em; }

@keyframes kno-fade { from { opacity: 0; transform: translateX(10px); } to { opacity: 1; transform: none; } }

@media (prefers-reduced-motion: reduce) {
  .kno-root *, .kno-root *::before { animation-duration: 1ms !important; animation-iteration-count: 1 !important; }
  .kno-dots i { animation: none !important; opacity: .7; }
  .kno-thread, .kno-thread[data-open="true"], .kno-profile, .kno-profile[data-open="true"] { transition: opacity 200ms ease, visibility 0s linear 200ms; clip-path: none; opacity: 0; }
  .kno-thread[data-open="true"], .kno-profile[data-open="true"] { opacity: 1; transition: opacity 200ms ease, visibility 0s; }
  .kno-th-photo, .kno-thread[data-open="true"] .kno-th-photo { transform: none; transition: none; }
  .kno-home, .kno-th-top, .kno-sheet, .kno-pf-body > *, .kno-pf-photo, .kno-strip, .kno-follow-fill, .kno-follow-labels > span { transition-duration: 1ms !important; transition-delay: 0ms !important; }
}
`;

"use client";
// Construct Design · hatch-globe. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=hatch-globe

/**
 * HATCH GLOBE
 *
 * The world drawn the way an engraver would: only the land, as fine
 * vertical lines, darker where the ball faces you and fading to nothing at
 * its edge. It turns slowly. Drag it and it spins under your hand, keeps
 * going when you let go and settles back into its drift; a small amber
 * point marks one city and goes round with it, behind the ball and out
 * again.
 *
 * Use it beside an "about" line, behind a list of offices, or as the quiet
 * picture of a page that says "everywhere".
 *
 * One file, React only, one 2D canvas. Paste it anywhere in a React 18+ project.
 *
 *   <HatchGlobe />
 *   <HatchGlobe tone="#b5561f" gap={8} lat={35.68} lon={139.69} onTurn={(deg) => setLon(deg)} />
 *
 * Props
 *   tone      the colour of the lines                           "#16161a"
 *   gap       px between two lines, at the globe's drawn size   6
 *   speed     degrees a second when left alone                  7
 *   tilt      degrees the north pole leans toward you            20
 *   lat, lon  the city that carries the point                   38.72, -9.14 (Lisbon)
 *   point     the colour of the point ("" hides it)             "#ff8a1e"
 *   autoplay  turns by itself                                   true
 *   sound     a tick every 30 degrees while you drag it          true
 *   onTurn    called with the longitude facing you, 0 to 359, when it changes by a degree
 *
 * Keyboard: Tab to the globe; Arrow Left and Right turn it 15 degrees.
 * Touch: drag sideways (the page still scrolls up and down).
 * Reduced motion: it stands still until you turn it.
 * The land is real: Natural Earth 1:110m (public domain) on a 2 degree grid.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  tone?: string;
  gap?: number;
  speed?: number;
  tilt?: number;
  lat?: number;
  lon?: number;
  point?: string;
  autoplay?: boolean;
  sound?: boolean;
  onTurn?: (degrees: number) => void;
};

/* Land on a 180 × 90 grid (2° cells, north to south, from 180° W), one row per "." and run-length encoded: each
   character is a run of sea, then of land, then sea… as 0–63 in the alphabet below. Antarctica is left off. */
const AL = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_";
const MASK = "_0_0S._0_0S._0_0S.N8ba_0D.H11b2pS1G.B243154og5B4C.u2a1254rh1G2B.y3311116bjC2ddd312f.s3113131121412ahB2cl12q.01a2f1274228ad11n2d15319j1a21a1.876192321211312348dm9c3121L15.35F455aoe111c1R.0223D11367694d524111_07.8B921174p52_0g.771s84b3o62_0421144.948m8421z63X51319.b1bm77s251123W948.81go2ap3515Wa39.po2bn2122_0761b.qAq21_0611i.r11r1132q_0811i.su51p_0721i.ss12u71821152Gm.sru73225642F32i.sqw44122141a2C51j.sox581121c2w4161j.tnz243116b2y2232k.umz871311G3124k.vjAacG52n.whAe141Kt.y871zt1At.x11681xo172xu.y115Go27115ru.B472wq1b5n21t.B44241ts196928A.C42281rr28765611z.E6Ar26a46761t.I4xt14c39561t.K2yt11e39651t.L144qu22c2912281r.M11118nwd1118121B.Panvf1l1r.Pdl2114lo11252v.Peuiq11143v.Ofuhr24411t.Ohrht23462n.Okpfv22312311113j.Nnoew18174h.Onnex3d541b.PloeC1317211619.Pkqd_07.Qjpe41E331i.Qjpe41B632a16.Sgqd33A822h.Tfqc43Ach.Tfrb42yh717.Tdtb42xif.Tbva51yje.Tbw8Fkd.Sbx8Fkd.Sby6Hjd.Saz5I459e.S7_0o1a6b13.R9_0z5c12.R6_0T21.R411_0E2c22.S4_0G1b23.R4_0S24.R4_0Y.Q4_051T.Q3_0-.R3_0Z.S2_0Z._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S";
/** The map four times finer (0.5° cells) with its coasts rounded: each fine cell asks its four coarse neighbours. */
let FINE: Uint8Array | null = null;
function fine() {
  if (FINE) return FINE;
  const g = new Uint8Array(180 * 90);
  MASK.split(".").forEach((row, j) => {
    let i = 0;
    let land = 0;
    for (const ch of row) {
      const n = AL.indexOf(ch);
      if (land) g.fill(1, j * 180 + i, j * 180 + i + n);
      i += n;
      land ^= 1;
    }
  });
  const f = new Uint8Array(720 * 360);
  for (let j = 0; j < 360; j++) {
    const y = (j + 0.5) / 4 - 0.5, y0 = Math.max(0, Math.min(89, Math.floor(y))), y1 = Math.min(89, y0 + 1), ty = Math.min(1, Math.max(0, y - y0));
    for (let i = 0; i < 720; i++) {
      const x = (i + 0.5) / 4 - 0.5, xf = Math.floor(x), tx = x - xf, x0 = (xf + 180) % 180, x1 = (xf + 181) % 180;
      const v = (g[y0 * 180 + x0] * (1 - tx) + g[y0 * 180 + x1] * tx) * (1 - ty) + (g[y1 * 180 + x0] * (1 - tx) + g[y1 * 180 + x1] * tx) * ty;
      f[j * 720 + i] = v > 0.5 ? 1 : 0;
    }
  }
  return (FINE = f);
}

const RAD = Math.PI / 180;
const N = 640; // the canvas, in its own pixels
const R = N * 0.47;
const mod = (v: number, m: number) => ((v % m) + m) % m;

/** "#rgb" or "#rrggbb" to "r,g,b"; anything else is ink. */
function rgb(hex: string) {
  const h = hex.replace("#", "");
  const f = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(f, 16);
  return /^[0-9a-f]{6}$/i.test(f) ? `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}` : "22,22,26";
}

export default function HatchGlobe({ tone = "#16161a", gap = 6, speed = 7, tilt = 20, lat = 38.72, lon = -9.14, point = "#ff8a1e", autoplay = true, sound = true, onTurn }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [facing, setFacing] = useState(0);
  const live = useRef({ tone, speed, autoplay, sound, onTurn, lat, lon, point });
  live.current = { tone, speed, autoplay, sound, onTurn, lat, lon, point };
  /* the state the loop and the hand share */
  const st = useRef({ turn: 24, vel: 0, drag: false, lastX: 0, lastT: 0, held: 0, notch: 0, kick: () => {} });

  const audio = useRef<AudioContext | null>(null);
  const tick = useCallback(() => {
    if (!live.current.sound) return;
    try {
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ctx = (audio.current ??= new AC());
      if (ctx.state === "suspended") void ctx.resume();
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
      o.type = "triangle"; o.frequency.setValueAtTime(2100, t); o.frequency.exponentialRampToValueAtTime(1200, t + 0.025);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.035, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.04);
    } catch {
      /* sound is a nicety; never let it break the block */
    }
  }, []);
  useEffect(() => () => { void audio.current?.close(); }, []);

  useEffect(() => {
    const el = root.current, canvas = cv.current;
    if (!el || !canvas) return;
    const g2 = canvas.getContext("2d");
    if (!g2) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    canvas.width = N; canvas.height = N;
    const S = st.current;
    const step = Math.max(3, Math.min(16, gap)) * (N / 300);
    const T = -Math.max(-60, Math.min(60, tilt)) * RAD, ct = Math.cos(T), sn = Math.sin(T);
    /* for each line, the points of the ball it crosses: their row of the map, their longitude before the turn, how much they face us */
    const cols: { x: number; y0: number; n: number; row: Uint16Array; lon: Float32Array; z: Float32Array }[] = [];
    for (let x = N / 2 - Math.floor(N / 2 / step) * step; x < N; x += step) {
      const nx = (x - N / 2) / R;
      if (Math.abs(nx) >= 1) continue;
      const half = Math.sqrt(1 - nx * nx) * R;
      const y0 = Math.ceil(N / 2 - half), y1 = Math.floor(N / 2 + half);
      const n = Math.max(0, Math.floor((y1 - y0) / 2) + 1);
      const row = new Uint16Array(n), lo = new Float32Array(n), z = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const ny = (N / 2 - (y0 + i * 2)) / R;
        const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
        const Y = ny * ct - nz * sn, Z = ny * sn + nz * ct;
        row[i] = Math.min(359, Math.max(0, Math.floor((90 - Math.asin(Math.max(-1, Math.min(1, Y))) / RAD) * 2)));
        lo[i] = Math.atan2(nx, Z) / RAD;
        z[i] = nz;
      }
      cols.push({ x, y0, n, row, lon: lo, z });
    }
    const map = fine();
    let clock = 0;
    const draw = () => {
      const L = live.current, ink = rgb(L.tone);
      g2.clearRect(0, 0, N, N);
      g2.lineWidth = Math.max(1.4, step * 0.2);
      g2.lineCap = "butt";
      for (const c of cols) {
        let start = -1, zs = 0, zn = 0;
        for (let i = 0; i <= c.n; i++) {
          let land = false;
          if (i < c.n) land = map[c.row[i] * 720 + Math.min(719, Math.floor(mod(c.lon[i] + S.turn + 180, 360) * 2))] === 1;
          if (land) { if (start < 0) { start = i; zs = 0; zn = 0; } zs += c.z[i]; zn++; }
          else if (start >= 0) {
            g2.strokeStyle = `rgba(${ink},${(0.07 + 0.5 * Math.pow(zs / zn, 0.8)).toFixed(3)})`;
            g2.beginPath(); g2.moveTo(c.x, c.y0 + start * 2 - 1); g2.lineTo(c.x, c.y0 + (i - 1) * 2 + 1); g2.stroke();
            start = -1;
          }
        }
      }
      /* the city: on the ball's own surface, so it goes behind and comes back */
      if (L.point) {
        const la = L.lat * RAD, lo = (L.lon - S.turn) * RAD;
        const X = Math.cos(la) * Math.sin(lo), Y0 = Math.sin(la), Z0 = Math.cos(la) * Math.cos(lo);
        const Y = Y0 * ct + Z0 * sn, Z = -Y0 * sn + Z0 * ct;
        if (Z > 0.02) {
          const px = N / 2 + X * R, py = N / 2 - Y * R, a = Math.min(1, Z * 3), pc = rgb(L.point), beat = (clock % 2.2) / 2.2;
          g2.strokeStyle = `rgba(${pc},${((1 - beat) * 0.7 * a).toFixed(3)})`;
          g2.lineWidth = 2.4;
          g2.beginPath(); g2.arc(px, py, 8 + beat * 26, 0, Math.PI * 2); g2.stroke();
          g2.fillStyle = `rgba(${pc},${a.toFixed(3)})`;
          g2.beginPath(); g2.arc(px, py, 7.5, 0, Math.PI * 2); g2.fill();
          g2.fillStyle = `rgba(255,255,255,${(0.9 * a).toFixed(3)})`;
          g2.beginPath(); g2.arc(px - 2, py - 2.4, 2.2, 0, Math.PI * 2); g2.fill();
        }
      }
    };
    let raf = 0, prev = 0, seen = true, told = -1;
    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(50, now - (prev || now)) / 1000;
      prev = now;
      const L = live.current, still = reduced.matches;
      clock += dt;
      if (!S.drag) {
        /* what the throw left decays toward the idle drift */
        const idle = L.autoplay && !still && now - S.held > 600 ? -L.speed : 0; // eastwards, like the real one
        S.vel += (idle - S.vel) * (1 - Math.exp(-dt / 0.9));
        S.turn = mod(S.turn + S.vel * dt, 360);
      }
      draw();
      const deg = Math.round(mod(S.turn, 360)) % 360;
      if (deg !== told) { told = deg; L.onTurn?.(deg); if (deg % 5 === 0) setFacing(deg); }
      const moving = S.drag || Math.abs(S.vel) > 0.05 || (L.autoplay && !still);
      if (seen && !document.hidden && moving) raf = requestAnimationFrame(loop);
      else prev = 0;
    };
    const kick = () => { if (!raf && seen && !document.hidden) raf = requestAnimationFrame(loop); };
    S.kick = kick;
    draw();
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) kick(); });
    io.observe(el);
    document.addEventListener("visibilitychange", kick);
    kick();
    return () => { cancelAnimationFrame(raf); io.disconnect(); document.removeEventListener("visibilitychange", kick); };
  }, [gap, tilt]);

  /* the hand: a drag turns it by the arc it travels; the speed of the last moments is the throw */
  const perPx = () => { const w = root.current?.getBoundingClientRect().width || 300; return 57.3 / (w * 0.47); };
  const down = (e: RPointerEvent<HTMLDivElement>) => {
    const S = st.current;
    S.drag = true; S.lastX = e.clientX; S.lastT = performance.now(); S.vel = 0; S.held = S.lastT;
    e.currentTarget.setPointerCapture(e.pointerId);
    S.kick();
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const S = st.current;
    if (!S.drag) return;
    const now = performance.now(), dx = e.clientX - S.lastX, dt = Math.max(1, now - S.lastT) / 1000;
    const d = -dx * perPx();
    S.turn = mod(S.turn + d, 360);
    S.vel = S.vel * 0.6 + (d / dt) * 0.4;
    S.lastX = e.clientX; S.lastT = now; S.held = now;
    const notch = Math.floor(S.turn / 30);
    if (notch !== S.notch) { S.notch = notch; tick(); }
  };
  const up = () => {
    const S = st.current;
    if (!S.drag) return;
    S.drag = false;
    if (performance.now() - S.lastT > 120) S.vel = 0;
    S.vel = Math.max(-420, Math.min(420, S.vel));
    S.held = performance.now();
    S.kick();
  };
  const onKey = (e: RKeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const S = st.current;
    S.vel += e.key === "ArrowRight" ? -60 : 60;
    S.held = performance.now();
    tick();
    S.kick();
  };

  return (
    <div
      ref={root}
      className="hgl-root"
      style={{ "--hgl-tone": tone } as CSSProperties}
      role="slider"
      tabIndex={0}
      aria-label="Globe: drag or use the arrow keys to turn it"
      aria-valuemin={0}
      aria-valuemax={359}
      aria-valuenow={facing}
      aria-valuetext={`${facing} degrees`}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onKeyDown={onKey}
    >
      <style>{css}</style>
      <canvas ref={cv} className="hgl-canvas" aria-hidden="true" />
    </div>
  );
}

const css = `
.hgl-root{box-sizing:border-box;position:relative;display:block;font-size:16px;line-height:1.2;width:min(100%,292px);aspect-ratio:1;border-radius:50%;cursor:grab;touch-action:pan-y;user-select:none;-webkit-user-select:none;outline:none;-webkit-tap-highlight-color:transparent}
.hgl-root:active{cursor:grabbing}
.hgl-root::before{content:"";position:absolute;inset:3%;border-radius:50%;pointer-events:none;
  background:radial-gradient(circle at 36% 30%,color-mix(in srgb,var(--hgl-tone,#16161a) 0%,transparent) 0%,color-mix(in srgb,var(--hgl-tone,#16161a) 5%,transparent) 62%,color-mix(in srgb,var(--hgl-tone,#16161a) 11%,transparent) 100%)}
.hgl-root:focus-visible{box-shadow:0 0 0 2px color-mix(in srgb,var(--hgl-tone,#16161a) 70%,transparent)}
.hgl-root *,.hgl-root::before{box-sizing:border-box}
.hgl-canvas{position:absolute;inset:0;width:100%;height:100%;max-width:none;display:block;pointer-events:none}
`;

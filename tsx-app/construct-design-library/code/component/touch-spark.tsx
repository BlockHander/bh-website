"use client";
// Construct Design · touch-spark. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=touch-spark

/**
 * TOUCH SPARK
 *
 * A red tile with two hands in it, reaching for each other. Bring the
 * pointer toward the middle and they close in with it; where the fingertips
 * meet, a glare is born: a white core, a bloom, a thin lens streak, and its
 * light runs up the fingers. Press (or Enter / Space) and they touch at once.
 * Left alone, they do it by themselves every few seconds.
 *
 * Each hand is one photograph (a transparent cut-out) and a depth map, drawn
 * in a small WebGL shader: the slopes that face the spark take its light, and
 * the hand leans toward the pointer by depth. Without WebGL the photographs
 * themselves move.
 *
 *   <TouchSpark />
 *   <TouchSpark spark="#ffd08a" caption="Almost" onTouch={() => setReady(true)} />
 *
 * Props
 *   handA, depthA   the hand from the upper left and its depth map
 *   handB, depthB   the hand from the lower right and its depth map
 *   spark           the colour of the light                         "#fff1dc"
 *   field           the red of the tile                             "#c41410"
 *   caption         the small line while they are apart             "Come closer"
 *   done            the small line at the touch                     "There."
 *   reach           how far apart they rest, 0.5 to 1.5             1
 *   autoplay        touches by itself when nobody is near           true
 *   sound           a tiny tick at a touch you caused               true
 *   onTouch         called at every touch
 *
 * Size: fills its box up to 400 x 280 (a 10:7 tile); everything inside is
 * sized from the tile's own width.
 * Keyboard: the tile is a button; Enter or Space makes them touch.
 * Reduced motion: the hands rest touching with the light on, nothing moves.
 * The touch resets itself (the hands part again), so the next visitor can try.
 */

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  handA?: string;
  depthA?: string;
  handB?: string;
  depthB?: string;
  spark?: string;
  field?: string;
  caption?: string;
  done?: string;
  reach?: number;
  autoplay?: boolean;
  sound?: boolean;
  onTouch?: () => void;
};

/* where each picture's leading fingertip is, and which way its arm leaves (fractions of a 3:2 cut-out) */
const TIP_A = [0.878, 0.668], TIP_B = [0.098, 0.056];
const ARM_A = [-0.945, -0.326], ARM_B = [0.861, 0.508];
const ROT_A = 14, ROT_B = 2, W_A = 66, W_B = 76, GAP_A = 11, GAP_B = 13;
const LOOP = 7, TOUCH = 0.545;

const VERT = "attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
const FRAG = `precision mediump float;
varying vec2 uv;uniform sampler2D F,D;uniform vec2 ang,sp;uniform float flare,pre;uniform vec3 tint;
void main(){
  float d0=texture2D(D,uv).r-.5;
  vec2 k=vec2(.055,.082);
  vec2 q=uv+d0*ang*k;
  float d1=texture2D(D,q).r-.5;
  q=uv+mix(d0,d1,.6)*ang*k;
  vec4 c=texture2D(F,q);
  float e=.011;
  float gx=texture2D(D,q+vec2(e,0.)).r-texture2D(D,q-vec2(e,0.)).r;
  float gy=texture2D(D,q+vec2(0.,e*1.5)).r-texture2D(D,q-vec2(0.,e*1.5)).r;
  vec2 L=(sp-q)*vec2(1.5,1.);float dist=length(L);vec2 l=L/max(dist,.0001);
  float facing=clamp(.5-dot(vec2(gx,gy),l)*11.,0.,1.7);
  float near=exp(-dist*dist/.035),far=exp(-dist*dist/.34);
  vec3 un=c.a>.02?c.rgb/c.a:vec3(0.);
  float skin=.25+un.r*1.35;
  vec3 rgb=c.rgb*(1.+gx*ang.x*2.2+gy*ang.y*1.4);
  vec3 warm=mix(vec3(1.,.4,.2),tint,near*near*.7);
  rgb+=c.a*skin*(warm*(near*.8*facing+far*.36*facing+near*.06)*flare+vec3(1.,.36,.2)*near*(.16+.5*facing)*pre);
  gl_FragColor=vec4(rgb,c.a);
}`;

const eio = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eo = (x: number) => 1 - Math.pow(1 - x, 3);
function closeness(u: number) {
  if (u < 0.46) return 0.9 * eio(u / 0.46);
  if (u < 0.52) return 0.9 + 0.025 * ((u - 0.46) / 0.06);
  if (u < TOUCH) return 0.925 + 0.075 * eo((u - 0.52) / (TOUCH - 0.52));
  if (u < 0.72) return 1;
  return 1 - eio((u - 0.72) / 0.28);
}
const hex = (h: string): [number, number, number] => {
  const m = /^#?([0-9a-f]{6})$/i.exec(h.trim());
  const n = m ? parseInt(m[1], 16) : 0xfff1dc;
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

type Hand = { draw: (ax: number, ay: number, sx: number, sy: number, flare: number, pre: number, tint: [number, number, number]) => void; lose: () => void };
function makeHand(canvas: HTMLCanvasElement, photo: HTMLImageElement, depth: HTMLImageElement): Hand | null {
  canvas.width = 720;
  canvas.height = 480;
  const g = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!g) return null;
  const sh = (type: number, src: string) => {
    const s = g.createShader(type)!;
    g.shaderSource(s, src);
    g.compileShader(s);
    return s;
  };
  const pr = g.createProgram()!;
  g.attachShader(pr, sh(g.VERTEX_SHADER, VERT));
  g.attachShader(pr, sh(g.FRAGMENT_SHADER, FRAG));
  g.linkProgram(pr);
  if (!g.getProgramParameter(pr, g.LINK_STATUS)) return null;
  g.useProgram(pr);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW);
  const loc = g.getAttribLocation(pr, "p");
  g.enableVertexAttribArray(loc);
  g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0);
  [photo, depth].forEach((im, unit) => {
    g.activeTexture(g.TEXTURE0 + unit);
    g.bindTexture(g.TEXTURE_2D, g.createTexture());
    g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, unit === 0 ? 1 : 0);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
  });
  g.uniform1i(g.getUniformLocation(pr, "F"), 0);
  g.uniform1i(g.getUniformLocation(pr, "D"), 1);
  const uAng = g.getUniformLocation(pr, "ang"), uSp = g.getUniformLocation(pr, "sp"), uFl = g.getUniformLocation(pr, "flare"), uPre = g.getUniformLocation(pr, "pre"), uTint = g.getUniformLocation(pr, "tint");
  g.enable(g.BLEND);
  g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
  return {
    draw(ax, ay, sx, sy, flare, pre, tint) {
      g.viewport(0, 0, canvas.width, canvas.height);
      g.uniform2f(uAng, ax, ay);
      g.uniform2f(uSp, sx, sy);
      g.uniform1f(uFl, flare);
      g.uniform1f(uPre, pre);
      g.uniform3f(uTint, tint[0], tint[1], tint[2]);
      g.clearColor(0, 0, 0, 0);
      g.clear(g.COLOR_BUFFER_BIT);
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    },
    lose() {
      g.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}

export default function TouchSpark({
  handA = "/design/components/touch-spark/hand-a.webp",
  depthA = "/design/components/touch-spark/depth-a.webp",
  handB = "/design/components/touch-spark/hand-b.webp",
  depthB = "/design/components/touch-spark/depth-b.webp",
  spark = "#fff1dc",
  field = "#c41410",
  caption = "Come closer",
  done = "There.",
  reach = 1,
  autoplay = true,
  sound = true,
  onTouch,
}: Props) {
  const root = useRef<HTMLButtonElement>(null);
  const cvA = useRef<HTMLCanvasElement>(null);
  const cvB = useRef<HTMLCanvasElement>(null);
  const [gl, setGl] = useState(false);
  const [lit, setLit] = useState(false);
  const live = useRef({ spark, reach, autoplay, sound, onTouch });
  live.current = { spark, reach, autoplay, sound, onTouch };
  const poke = useRef<() => void>(() => {});
  /* a new light is shown at once: the hands touch in it (with no tick and no onTouch, nobody pressed) */
  const show = useRef<() => void>(() => {});
  const shownSpark = useRef(spark);
  useEffect(() => {
    if (shownSpark.current === spark) return;
    shownSpark.current = spark;
    show.current();
  }, [spark]);
  /* a new reach is shown at once: the loop goes back to where the hands rest apart */
  const spread = useRef<() => void>(() => {});
  const shownReach = useRef(reach);
  useEffect(() => {
    if (shownReach.current === reach) return;
    shownReach.current = reach;
    spread.current();
  }, [reach]);

  useEffect(() => {
    const el = root.current, ca = cvA.current, cb = cvB.current;
    if (!el || !ca || !cb) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dead = false;
    let A: Hand | null = null, B: Hand | null = null;
    const load = (src: string) =>
      new Promise<HTMLImageElement>((res, rej) => {
        const im = new Image();
        im.crossOrigin = "anonymous";
        im.onload = () => res(im);
        im.onerror = rej;
        im.src = src;
      });
    Promise.all([load(handA), load(depthA), load(handB), load(depthB)])
      .then(([fa, da, fb, db]) => {
        if (dead) return;
        A = makeHand(ca, fa, da);
        B = makeHand(cb, fb, db);
        if (!A || !B) {
          A?.lose();
          B?.lose();
          A = B = null;
          return;
        }
        frame(0, 0);
        setGl(true);
        kick();
      })
      .catch(() => {});

    /* a tiny tick, only after a real gesture */
    let gesture = false, asked = false, quiet = false;
    let ac: AudioContext | null = null;
    const tick = () => {
      if (!live.current.sound || !gesture || document.documentElement.dataset.cdMute === "1") return;
      try {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        ac = ac || new AC();
        const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(1320, t);
        o.frequency.exponentialRampToValueAtTime(880, t + 0.05);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.05, t + 0.006);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
        o.connect(g).connect(ac.destination);
        o.start(t);
        o.stop(t + 0.07);
      } catch {
        /* no sound is fine */
      }
    };

    const ptr = { x: 0, y: 0, near: 0, on: false, last: -1e9 }, cam = { x: 0, y: 0 };
    let T = 0.34 * LOOP, p = closeness(0.34), touchT = -99, wasTouching = false, forced = -1e9, litNow = false;
    const frame = (dt: number, now: number) => {
      const still = reduced.matches, L = live.current;
      /* who leads: the pointer while it is here (and for a few seconds after), otherwise the loop */
      const led = ptr.on || now - ptr.last < 2600;
      const pressed = now - forced < 1500;
      let target: number;
      if (still) target = 1;
      else if (pressed) target = 1;
      else if (led) target = ptr.on ? ptr.near : 0;
      else {
        if (L.autoplay) T += dt / 1000;
        target = L.autoplay ? closeness((T / LOOP) % 1) : 0.4;
      }
      const tc = pressed ? 70 : target >= 0.999 && p > 0.9 ? 55 : 110;
      p += (target - p) * (still ? 1 : 1 - Math.exp(-dt / tc));
      const touching = p > 0.985;
      if (touching && !wasTouching && !still) {
        touchT = now / 1000;
        if (!quiet && (asked || led)) tick();
        asked = false;
        if (!quiet) L.onTouch?.();
        quiet = false;
      }
      wasTouching = touching;
      if (touching !== litNow) { litNow = touching; setLit(touching); }
      const st = now / 1000 - touchT;
      const f0 = still ? 0.5 : st >= 0 ? Math.min(1, st / 0.09) * (0.58 * Math.exp(-Math.max(0, st - 0.09) / 0.36) + 0.42 * Math.exp(-Math.max(0, st - 0.09) / 1.7)) : 0;
      const nr = Math.max(0, Math.min(1, (p - 0.62) / 0.3));
      const flare = f0 * nr * nr * (3 - 2 * nr);
      const pre = still ? 0 : Math.max(0, Math.min(1, (p - 0.72) / 0.28)) * (1 - Math.min(1, f0 * 1.6));
      const kc = 1 - Math.exp(-dt / 240);
      cam.x += ((ptr.on ? ptr.x : 0) - cam.x) * kc;
      cam.y += ((ptr.on ? ptr.y : 0) - cam.y) * kc;
      const open = 1 - p, loose = Math.sqrt(Math.max(0, open)), t = now / 1000, drift = still ? 0 : 1;
      const place = (arm: number[], rot: number, gap: number, ph: number, dir: number) => {
        const r = (rot * Math.PI) / 180, c = Math.cos(r), sn = Math.sin(r);
        const bx = arm[0] * c - arm[1] * sn, by = arm[0] * sn + arm[1] * c;
        const wob = drift * loose * Math.sin(t * 0.9 + ph) * 0.5;
        const g = gap * Math.max(0.5, Math.min(1.5, L.reach));
        const turn = dir * open * 3.4 + drift * (loose * Math.sin(t * 0.7 + ph * 1.7) * 0.9 + Math.sin(t * 1.3 + ph) * 0.25);
        return { x: bx * g * open - by * wob, y: by * g * open + bx * wob, turn, r: r + (turn * Math.PI) / 180 };
      };
      const a = place(ARM_A, ROT_A, GAP_A, 0.4, -1), b = place(ARM_B, ROT_B, GAP_B, 2.1, 1);
      const set = (k: string, v: number, d = 3) => el.style.setProperty(k, v.toFixed(d));
      set("--ax", a.x); set("--ay", a.y); set("--ar", a.turn);
      set("--bx", b.x); set("--by", b.y); set("--br", b.turn);
      set("--fl", flare, 4); set("--pre", pre, 4);
      set("--cx", cam.x, 4); set("--cy", cam.y, 4);
      if (A && B) {
        const tint = hex(L.spark);
        const local = (h: { x: number; y: number; r: number }, tip: number[], w: number) => {
          const c = Math.cos(-h.r), sn = Math.sin(-h.r);
          return [tip[0] + (-h.x * c + h.y * sn) / w, tip[1] + (-h.x * sn - h.y * c) / (w / 1.5)];
        };
        const sa = local(a, TIP_A, W_A), sb = local(b, TIP_B, W_B);
        const lean = still ? 0 : Math.sin(t * 0.55) * 0.35;
        A.draw(-cam.x * 1.1 + lean, -cam.y * 0.9, sa[0], sa[1], flare, pre, tint);
        B.draw(-cam.x * 1.1 - lean, -cam.y * 0.9, sb[0], sb[1], flare, pre, tint);
      }
    };

    let raf = 0, prev = 0, seen = true;
    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(50, now - (prev || now));
      prev = now;
      frame(dt, now);
      if (seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop);
      else prev = 0;
    };
    const kick = () => {
      if (reduced.matches) { frame(0, 0); return; }
      if (!raf && seen && !document.hidden) raf = requestAnimationFrame(loop);
    };
    poke.current = () => {
      gesture = true;
      asked = true;
      forced = performance.now();
      /* after the press the loop carries on from the touch, so the hands part by themselves */
      T = 0.6 * LOOP;
      ptr.last = -1e9;
    };
    show.current = () => {
      if (reduced.matches) return;
      quiet = true;
      forced = performance.now();
      T = 0.6 * LOOP;
      ptr.last = -1e9;
      kick();
    };
    spread.current = () => {
      if (reduced.matches) return;
      forced = -1e9;
      T = 0;
      kick();
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      ptr.x = Math.max(-1, Math.min(1, x * 2 - 1));
      ptr.y = Math.max(-1, Math.min(1, y * 2 - 1));
      /* how close the pointer is to where the fingers meet: touching inside about a tenth of the width */
      const d = Math.hypot(x - 0.5, (y - 0.46) * (r.height / r.width));
      ptr.near = Math.max(0, Math.min(1, 1 - (d - 0.07) / 0.3));
      ptr.on = e.pointerType === "mouse";
      ptr.last = performance.now();
      if (e.pointerType !== "mouse") ptr.near = 0;
    };
    const leave = () => { ptr.on = false; ptr.last = performance.now(); T = 0; };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([e]) => { seen = e.isIntersecting; kick(); }) : null;
    io?.observe(el);
    document.addEventListener("visibilitychange", kick);
    reduced.addEventListener?.("change", kick);
    kick();
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io?.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", kick);
      reduced.removeEventListener?.("change", kick);
      A?.lose();
      B?.lose();
      ac?.close().catch(() => {});
    };
  }, [handA, depthA, handB, depthB]);

  return (
    <div className="tsk-wrap">
      <style>{css}</style>
      <button ref={root} type="button" className="tsk-root" style={{ "--tsk-spark": spark, "--tsk-field": field } as CSSProperties} aria-label="Two hands reaching for each other. Press to let them touch." onClick={() => poke.current()}>
      <span className="tsk-field" aria-hidden="true" />
      <span className="tsk-lift" aria-hidden="true" />
      <span className="tsk-plane" aria-hidden="true">
        <i className="tsk-g tsk-g-wide" />
        <span className="tsk-hand tsk-ha">
          <img className={gl ? "tsk-off" : ""} src={handA} alt="" draggable={false} />
          <canvas ref={cvA} />
        </span>
        <span className="tsk-hand tsk-hb">
          <img className={gl ? "tsk-off" : ""} src={handB} alt="" draggable={false} />
          <canvas ref={cvB} />
        </span>
        <span className="tsk-glare">
          <i className="tsk-g tsk-g-bloom" />
          <i className="tsk-g tsk-g-streak" />
          <i className="tsk-g tsk-g-core" />
        </span>
      </span>
      <span className={`tsk-cap${lit ? " tsk-lit" : ""}`} aria-live="polite">
        <span>{caption}</span>
        <span>{done}</span>
      </span>
      </button>
    </div>
  );
}

const css = `
.tsk-wrap{display:contents}
.tsk-root{container-type:inline-size;position:relative;display:block;width:min(400px,100%);aspect-ratio:10/7;border:0;padding:0;margin:0;border-radius:22px;overflow:hidden;isolation:isolate;cursor:pointer;
  background:#5d0707;color:#ffe9e0;font:inherit;font-size:14px;line-height:1.2;font-style:normal;text-align:center;appearance:none;-webkit-appearance:none;-webkit-tap-highlight-color:transparent;
  box-shadow:0 0 0 1px rgba(255,170,150,.12) inset,0 30px 60px -30px rgba(216,30,22,.55),0 2px 6px rgba(0,0,0,.4);
  --ax:0;--ay:0;--ar:0;--bx:0;--by:0;--br:0;--fl:0;--pre:0;--cx:0;--cy:0;--kx:50%;--ky:46%;
  transition:transform .25s cubic-bezier(.3,1.4,.5,1)}
.tsk-root:active{transform:scale(.985)}
.tsk-root:focus-visible{outline:2px solid var(--tsk-spark,#fff1dc);outline-offset:3px}
.tsk-root,.tsk-root *,.tsk-root *::before,.tsk-root *::after{box-sizing:border-box}
.tsk-root img,.tsk-root canvas{max-width:none}
.tsk-root i,.tsk-root span{display:block;margin:0;padding:0;border:0}
.tsk-field{position:absolute;inset:-4%;
  background:
    radial-gradient(60% 64% at 50% 2%,#ff6a2c 0%,#f2331c 18%,rgba(226,30,22,.86) 36%,rgba(170,14,12,0) 72%),
    radial-gradient(52% 60% at 0% 100%,rgba(20,2,2,.7),rgba(20,2,2,0) 70%),
    radial-gradient(52% 64% at 100% 100%,rgba(20,2,2,.78),rgba(20,2,2,0) 72%),
    radial-gradient(90% 84% at 50% 40%,var(--tsk-field,#c41410) 0%,color-mix(in srgb,var(--tsk-field,#c41410) 70%,#000) 50%,#5b0707 80%,#2a0303 100%);
  transform:translate3d(calc(var(--cx)*-.5cqi),calc(var(--cy)*-.4cqi),0)}
.tsk-lift{position:absolute;inset:0;mix-blend-mode:screen;opacity:calc(var(--fl)*.95 + var(--pre)*.12);
  background:radial-gradient(82cqi 62cqi at var(--kx) var(--ky),rgba(255,176,120,.62),rgba(255,84,40,.3) 32%,rgba(255,40,20,.1) 58%,rgba(255,40,20,0) 78%)}
.tsk-plane{position:absolute;inset:0;transform:translate3d(calc(var(--cx)*1cqi),calc(var(--cy)*.7cqi),0)}
.tsk-hand{position:absolute;left:var(--kx);top:var(--ky);aspect-ratio:3/2;will-change:transform}
.tsk-hand img,.tsk-hand canvas{position:absolute;inset:0;width:100%;height:100%;display:block;user-select:none;-webkit-user-drag:none}
.tsk-hand img.tsk-off{opacity:0}
.tsk-ha{width:66cqi;translate:-87.800% -66.800%;transform-origin:87.800% 66.800%;transform:translate3d(calc(var(--ax)*1cqi),calc(var(--ay)*1cqi),0) rotate(calc((14 + var(--ar))*1deg))}
.tsk-hb{width:76cqi;translate:-9.800% -5.600%;transform-origin:9.800% 5.600%;transform:translate3d(calc(var(--bx)*1cqi),calc(var(--by)*1cqi),0) rotate(calc((2 + var(--br))*1deg))}
.tsk-g{position:absolute;left:var(--kx);top:var(--ky);translate:-50% -50%;border-radius:50%;will-change:transform,opacity}
.tsk-glare{position:absolute;inset:0;mix-blend-mode:plus-lighter}
.tsk-g-wide{width:104cqi;height:82cqi;mix-blend-mode:screen;opacity:calc(var(--fl)*.9 + var(--pre)*.22);transform:scale(calc(.7 + var(--fl)*.3));
  background:radial-gradient(closest-side,rgba(255,150,96,.75),rgba(255,70,34,.36) 34%,rgba(255,40,20,.1) 62%,rgba(255,40,20,0) 100%)}
.tsk-g-bloom{width:30cqi;height:30cqi;opacity:calc(var(--fl)*1.15 + var(--pre)*.34);transform:scale(calc(.34 + var(--fl)*.82 + var(--pre)*.12));
  background:radial-gradient(closest-side,var(--tsk-spark,#fff1dc) 0%,color-mix(in srgb,var(--tsk-spark,#fff1dc) 75%,rgba(255,206,160,.82)) 12%,color-mix(in srgb,var(--tsk-spark,#fff1dc) 55%,rgba(255,120,62,.42)) 34%,color-mix(in srgb,var(--tsk-spark,#fff1dc) 35%,rgba(255,60,30,.12)) 62%,rgba(255,60,30,0) 100%)}
.tsk-g-streak{width:92cqi;height:.5cqi;border-radius:0;opacity:calc(var(--fl)*1.1);transform:scaleX(calc(.1 + var(--fl)*.95)) scaleY(calc(.6 + var(--fl)*.8));
  background:linear-gradient(90deg,rgba(255,140,90,0),color-mix(in srgb,var(--tsk-spark,#fff1dc) 65%,rgba(255,170,120,.5)) 30%,var(--tsk-spark,#fff1dc) 50%,color-mix(in srgb,var(--tsk-spark,#fff1dc) 65%,rgba(255,170,120,.5)) 70%,rgba(255,140,90,0))}
.tsk-g-core{width:3.6cqi;height:3.6cqi;opacity:calc(var(--fl)*1.5 + var(--pre)*.5);transform:scale(calc(.3 + var(--fl)*.9 + var(--pre)*.25));
  background:radial-gradient(closest-side,#fff 0%,var(--tsk-spark,#fff1dc) 34%,color-mix(in srgb,var(--tsk-spark,#fff1dc) 70%,rgba(255,214,170,.5)) 60%,rgba(255,180,120,0) 100%)}
.tsk-cap{position:absolute;left:0;right:0;bottom:5.2cqi;display:grid !important;justify-items:center;font-size:max(11px,3.1cqi);line-height:1.2;letter-spacing:-.005em;color:rgba(255,226,216,.8);text-shadow:0 0 12px rgba(255,120,90,.5);pointer-events:none}
.tsk-cap span{grid-area:1/1;transition:opacity .35s ease,transform .5s cubic-bezier(.2,.7,.2,1),filter .35s ease}
.tsk-cap span:last-child{opacity:0;transform:translateY(40%);filter:blur(3px);color:#fff}
.tsk-cap.tsk-lit span:first-child{opacity:0;transform:translateY(-40%);filter:blur(3px)}
.tsk-cap.tsk-lit span:last-child{opacity:1;transform:none;filter:none}
@media (prefers-reduced-motion:reduce){
  .tsk-root,.tsk-cap span{transition:none}
}
`;

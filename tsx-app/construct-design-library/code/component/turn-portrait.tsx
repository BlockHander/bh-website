"use client";
// Construct Design · turn-portrait. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=turn-portrait

/**
 * TURN PORTRAIT
 *
 * A portrait card that turns its face to you. One photograph, cut out, in
 * red-orange light, in front of a word set as wide as the card. Bring the
 * pointer in and she turns toward it, smoothly, and a warm key light crosses
 * her cheek as she comes round. Press the card (or Enter) and she looks
 * away and comes back, with a streak of light over the word. Left alone she
 * turns by herself, slowly, away and back.
 *
 * It is ONE photograph and a depth map in a small WebGL shader: every pixel
 * is pulled sideways by its depth times the angle of the turn, the slopes
 * are lit by a light that travels with the turn. No second photo, no
 * cross-dissolve, so nothing flutters.
 *
 * One file, React only, a little WebGL (no library).
 *
 *   <TurnPortrait word="STUDIO" name="Ines Duarte" role="Creative director" />
 *   <TurnPortrait src="/me.webp" depth="/me-depth.webp" tone="#c22030" turn={6} />
 *
 * Props
 *   src       the portrait: a transparent cut-out, head and shoulders   "/design/components/turn-portrait/portrait.webp"
 *   depth     its depth map, same framing. Red: nearness, 0.5 at the axis
 *             of the turn (the ears), the nose near 1. Green: 1 on the head,
 *             0 on the shoulders, which stay where they are. Blur it
 *             broadly: a sharp map tears.                                "/design/components/turn-portrait/depth.webp"
 *   word      the word behind her                                        "VERSO"
 *   name      the line bottom left                                       "Ines Duarte"
 *   role      the small line under it                                    "Creative director"
 *   tone      the colour of the card                                     "#d83a16"
 *   turn      how far she turns, degrees each way                        12
 *   autoplay  turns by herself while nobody is on the card               true
 *   sound     a tiny tick on press                                       true
 *   onSelect  called when the card is pressed
 *
 * Keyboard: Tab to the card; Left and Right turn her, Enter or Space plays the turn.
 * Reduced motion: she faces you, lit, and stays still. Without WebGL the photograph stands still.
 */

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

type Props = {
  src?: string;
  depth?: string;
  word?: string;
  name?: string;
  role?: string;
  tone?: string;
  turn?: number;
  autoplay?: boolean;
  sound?: boolean;
  onSelect?: () => void;
};

const VERT = "attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
const FRAG = `precision mediump float;
varying vec2 uv;uniform sampler2D F,D;uniform float ang,pit,key,lx,asp;
void main(){
  float pin=texture2D(D,uv).g;
  vec2 pv=vec2(.5,.7);
  float ro=-ang*.022*pin;
  vec2 r=(uv-pv)*vec2(asp,1.);
  r=vec2(r.x*cos(ro)-r.y*sin(ro),r.x*sin(ro)+r.y*cos(ro));
  vec2 p=pv+r/vec2(asp,1.);
  float d0=texture2D(D,p).r-.5;
  vec2 q=p+vec2(d0*ang*.076,d0*pit*.03);
  float d1=texture2D(D,q).r-.5;
  float dm=mix(d0,d1,.6);
  q=p+vec2(dm*ang*.076,dm*pit*.03);
  vec4 c=texture2D(F,q);
  float e=.012;
  float dl=texture2D(D,q-vec2(e,0.)).r,dr=texture2D(D,q+vec2(e,0.)).r;
  float du=texture2D(D,q-vec2(0.,e)).r,dd=texture2D(D,q+vec2(0.,e)).r;
  vec3 n=normalize(vec3((dl-dr)*7.,(du-dd)*5.4,1.));
  float dif=max(dot(n,normalize(vec3(lx,-.45,.75))),0.);
  float lit=1.+(dr-dl)*ang*1.5;
  float hi=pow(dif,6.)*key;
  float band=exp(-pow((q.x+dm*.12-(.5+lx*.42))/.12,2.))*key;
  float rim=c.a*(1.-texture2D(F,q+vec2(sign(lx)*.004,-.001)).a);
  vec3 warm=vec3(1.,.74,.46);
  vec3 rgb=c.rgb*lit*(.84+.16*key)+c.rgb*warm*(hi*.8+band*.2)+c.a*warm*rim*key*.22;
  gl_FragColor=vec4(rgb,c.a);
}`;

const easeIO = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** By herself: 1 = to the camera, -1 = turned away; one loop is 6.4 s. */
const LOOP = 6.4;
function pose(t: number) {
  const x = ((t % LOOP) + LOOP) % LOOP;
  if (x < 1.1) return 1;
  if (x < 2.7) return 1 - 2 * easeIO((x - 1.1) / 1.6);
  if (x < 3.0) return -1;
  if (x < 5.7) return -1 + 2.08 * easeIO((x - 3.0) / 2.7);
  return 1.08 - 0.08 * easeIO((x - 5.7) / 0.7);
}

export default function TurnPortrait({
  src = "/design/components/turn-portrait/portrait.webp",
  depth = "/design/components/turn-portrait/depth.webp",
  word = "VERSO",
  name = "Ines Duarte",
  role = "Creative director",
  tone = "#d83a16",
  turn = 12,
  autoplay = true,
  sound = true,
  onSelect,
}: Props) {
  const root = useRef<HTMLButtonElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [gl, setGl] = useState(false);
  const live = useRef({ turn, autoplay, sound });
  live.current = { turn, autoplay, sound };
  /* what the keys and a press ask for; the loop reads it */
  const ask = useRef({ key: 0, keyAt: -1e9, play: -1e9 });
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => {
    const el = root.current, canvas = cv.current;
    if (!el || !canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dead = false;
    let ctx: WebGLRenderingContext | null = null;
    const U: Record<string, WebGLUniformLocation | null> = {};
    const load = (s: string) => new Promise<HTMLImageElement>((res, rej) => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => res(im); im.onerror = rej; im.src = s; });
    Promise.all([load(src), load(depth)]).then(([f, d]) => {
      if (dead) return;
      const k = Math.min(1, 640 / f.naturalWidth);
      canvas.width = Math.round(f.naturalWidth * k); canvas.height = Math.round(f.naturalHeight * k);
      const g = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
      if (!g) return;
      const sh = (type: number, s: string) => { const o = g.createShader(type)!; g.shaderSource(o, s); g.compileShader(o); return o; };
      const pr = g.createProgram()!;
      g.attachShader(pr, sh(g.VERTEX_SHADER, VERT)); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FRAG)); g.linkProgram(pr);
      if (!g.getProgramParameter(pr, g.LINK_STATUS)) return;
      g.useProgram(pr);
      g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
      g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW);
      const loc = g.getAttribLocation(pr, "p");
      g.enableVertexAttribArray(loc); g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0);
      [f, d].forEach((im, unit) => {
        g.activeTexture(g.TEXTURE0 + unit); g.bindTexture(g.TEXTURE_2D, g.createTexture());
        g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, unit === 0 ? 1 : 0);
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
      });
      g.uniform1i(g.getUniformLocation(pr, "F"), 0); g.uniform1i(g.getUniformLocation(pr, "D"), 1);
      for (const n of ["ang", "pit", "key", "lx", "asp"]) U[n] = g.getUniformLocation(pr, n);
      g.uniform1f(U.asp, f.naturalWidth / f.naturalHeight);
      g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
      ctx = g;
      draw();
      setGl(true);
      kick();
    }).catch(() => {});

    const ptr = { x: 0, y: 0, on: false };
    let T = 0, ang = 0.2, pit = 0, steer = 0, was = 0.2, round = 0;
    const draw = () => {
      const still = reduced.matches, a = still ? 1 : ang;
      const key = still ? 1 : 0.16 + 0.84 * smooth(-0.4, 0.95, a);
      if (ctx) {
        ctx.viewport(0, 0, canvas.width, canvas.height);
        ctx.uniform1f(U.ang, a * (live.current.turn / 9)); ctx.uniform1f(U.pit, still ? 0 : pit); ctx.uniform1f(U.key, key); ctx.uniform1f(U.lx, -0.85 + 1.4 * smooth(-1, 1, a));
        ctx.clearColor(0, 0, 0, 0); ctx.clear(ctx.COLOR_BUFFER_BIT); ctx.drawArrays(ctx.TRIANGLE_STRIP, 0, 4);
      }
      round += ((a > was + 0.0004 ? 1 : a < was - 0.0004 ? 0 : round) - round) * 0.12; was = a;
      el.style.setProperty("--key", key.toFixed(3));
      el.style.setProperty("--sw", smooth(-0.75, 1.02, a).toFixed(3));
      el.style.setProperty("--so", still ? "0" : round.toFixed(3));
    };
    let raf = 0, prev = 0, seen = true;
    const frame = (dt: number, now: number) => {
      const s = dt / 1000, A = ask.current;
      /* a press plays the turn from its start */
      if (A.play > -1e8) { T = 1.1; A.play = -1e9; ptr.on = false; }
      if (live.current.autoplay || now - A.keyAt < 6000 || ptr.on) T += s;
      const keyed = now - A.keyAt < 6000;
      const want = ptr.on || keyed ? 1 : 0;
      steer += (want - steer) * Math.min(1, s * 3.4);
      const auto = live.current.autoplay ? pose(T) + Math.sin(T * 1.3) * 0.03 : 1;
      const aim = keyed ? A.key : Math.max(-1.05, Math.min(1.05, -ptr.x * 1.3));
      const target = auto + (aim - auto) * steer;
      ang += (target - ang) * Math.min(1, s * 5.5);
      pit += ((Math.sin(T * 0.8) * 0.35 + (ptr.on ? ptr.y * 0.9 : 0)) - pit) * Math.min(1, s * 4);
      draw();
    };
    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(50, now - (prev || now));
      prev = now;
      frame(dt, now);
      if (seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop);
      else prev = 0;
    };
    const kick = () => { if (!raf && seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop); else if (reduced.matches) draw(); };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      ptr.x = ((e.clientX - r.left) / r.width) * 2 - 1; ptr.y = ((e.clientY - r.top) / r.height) * 2 - 1; ptr.on = true;
    };
    const leave = () => { ptr.on = false; };
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) kick(); });
    io.observe(el);
    document.addEventListener("visibilitychange", kick);
    reduced.addEventListener?.("change", kick);
    kick();
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", kick);
      reduced.removeEventListener?.("change", kick);
      el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave);
      ctx?.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [src, depth]);

  /* the word is fitted to the card, whatever the typeface it inherits */
  useEffect(() => {
    const el = root.current, w = el?.querySelector<HTMLElement>(".trp-word");
    if (!el || !w) return;
    const fit = () => { const n = w.offsetWidth; if (n) el.style.setProperty("--fit", Math.min(1.4, 268 / n).toFixed(3)); };
    fit();
    document.fonts?.ready.then(fit).catch(() => {});
  }, [word]);

  const tick = () => {
    if (!live.current.sound || document.documentElement.dataset.cdMute === "1") return;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ac = (audio.current ??= new AC());
      if (ac.state === "suspended") void ac.resume();
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
      o.type = "triangle"; o.frequency.setValueAtTime(1500, t); o.frequency.exponentialRampToValueAtTime(900, t + 0.045);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.045, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.06);
    } catch { /* no sound is fine */ }
  };
  const press = () => { tick(); ask.current.play = performance.now(); ask.current.keyAt = -1e9; onSelect?.(); };
  const keys = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const A = ask.current;
    A.key = Math.max(-1, Math.min(1, (performance.now() - A.keyAt < 6000 ? A.key : 0) + (e.key === "ArrowLeft" ? 0.5 : -0.5)));
    A.keyAt = performance.now();
  };

  return (
    <button ref={root} type="button" className="trp-card" style={{ "--trp-tone": tone } as CSSProperties} onClick={press} onKeyDown={keys} aria-label={`${name}, ${role}. Press to see her turn; Left and Right turn her.`}>
      <style>{css}</style>
      <span className="trp-bg" aria-hidden />
      <span className="trp-word" aria-hidden>{word}</span>
      <span className="trp-fig" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" className="trp-still" data-gone={gl ? "" : undefined} draggable={false} />
        <canvas ref={cv} className="trp-cv" data-on={gl ? "" : undefined} />
      </span>
      <span className="trp-glare" aria-hidden />
      <span className="trp-foot" aria-hidden>
        <span className="trp-name">{name}</span>
        <span className="trp-role">{role}</span>
      </span>
      <svg className="trp-spark" viewBox="0 0 12 12" aria-hidden><path d="M6 0l1.1 4.9L12 6 7.1 7.1 6 12 4.9 7.1 0 6l4.9-1.1z" /></svg>
    </button>
  );
}

const css = `
.trp-card,.trp-card *,.trp-card *::before,.trp-card *::after{box-sizing:border-box}
.trp-card :is(img,canvas,svg){display:block;max-width:none}
.trp-card{position:relative;display:block;width:300px;height:292px;margin:0;padding:0;border:0;border-radius:22px;overflow:hidden;isolation:isolate;cursor:pointer;background:var(--trp-tone);color:#fff;font:inherit;font-size:15px;line-height:1.2;letter-spacing:normal;text-transform:none;text-align:left;appearance:none;-webkit-appearance:none;-webkit-tap-highlight-color:transparent;
  --key:1;--sw:1;--so:0;box-shadow:0 1px 0 rgba(255,255,255,.14) inset,0 30px 50px -28px rgba(120,20,0,.55);transition:transform .35s cubic-bezier(.3,1.4,.5,1)}
.trp-card:active{transform:scale(.98)}
.trp-card:focus-visible{outline:2px solid #fff;outline-offset:3px}
.trp-bg{position:absolute;inset:0;background:linear-gradient(90deg,rgba(90,10,0,.3) 0%,transparent 22%,transparent 76%,rgba(100,12,0,.3) 100%),radial-gradient(120% 95% at 50% 30%,color-mix(in srgb,var(--trp-tone) 76%,#ffb26b) 0%,var(--trp-tone) 48%,color-mix(in srgb,var(--trp-tone) 70%,#3a0500) 100%)}
.trp-word{position:absolute;left:50%;top:16px;transform:translateX(-50%) scale(var(--fit,1));transform-origin:50% 0;font-weight:800;font-size:90px;line-height:.8;letter-spacing:-.04em;text-indent:-.04em;white-space:nowrap;color:transparent;
  background:linear-gradient(100deg,rgba(255,226,180,0) 0 34%,rgba(255,232,196,calc(var(--so)*.9)) 50%,rgba(255,226,180,0) 66% 100%) no-repeat,linear-gradient(rgba(255,160,96,.44),rgba(255,160,96,.44));background-size:60% 100%,100% 100%;background-position:calc(-80% + var(--sw)*260%) 0,0 0;-webkit-background-clip:text;background-clip:text}
.trp-fig{position:absolute;left:51%;top:24px;height:124%;aspect-ratio:1024/1336;transform:translateX(-50%);-webkit-mask-image:linear-gradient(90deg,transparent 2%,#000 18%,#000 82%,transparent 98%);mask-image:linear-gradient(90deg,transparent 2%,#000 18%,#000 82%,transparent 98%)}
.trp-still,.trp-cv{position:absolute;inset:0;width:100%;height:100%;display:block}
.trp-cv{opacity:0;transition:opacity .35s ease}
.trp-cv[data-on]{opacity:1}
.trp-still[data-gone]{opacity:0;transition:opacity .2s ease .35s}
.trp-glare{position:absolute;inset:0;mix-blend-mode:screen;opacity:calc(.1 + var(--key)*.9);background:radial-gradient(60% 70% at -6% 12%,rgba(255,232,196,.85) 0%,rgba(255,170,90,.36) 32%,rgba(255,120,40,0) 70%)}
.trp-glare::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(60,6,0,0) 56%,rgba(60,6,0,.62) 100%)}
.trp-foot{position:absolute;left:16px;right:16px;bottom:14px;display:grid;gap:2px}
.trp-name{font-size:15px;font-weight:600;letter-spacing:-.01em;line-height:1.2}
.trp-role{font-family:ui-monospace,"SF Mono",Menlo,monospace;font-size:10.5px;line-height:1.3;letter-spacing:.04em;text-transform:uppercase;opacity:.82}
.trp-spark{position:absolute;right:16px;bottom:18px;width:11px;height:11px;fill:#ffc592;animation:trp-twinkle 3.6s ease-in-out infinite}
@keyframes trp-twinkle{0%,100%{transform:scale(.6) rotate(0deg);opacity:.5}50%{transform:scale(1.25) rotate(45deg);opacity:1}}
@media (prefers-reduced-motion:reduce){.trp-spark{animation:none}.trp-card{transition:none}}
`;

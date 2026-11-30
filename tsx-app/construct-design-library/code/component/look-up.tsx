"use client";
// Construct Design · look-up. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=look-up

/**
 * LOOK UP
 *
 * A picture that answers the pointer with its whole light. A man stands in
 * low light, a black silhouette in an amber visor on a grey ground. Raise
 * the pointer and he raises his head: the visor flares, light pours down
 * from the top of the panel and the ground goes from grey to near white.
 * Lower it and the light eases back. Left alone, he looks up by himself
 * every nine seconds. Click (or press Enter) and he looks up at once.
 *
 * He is ONE photograph (a transparent cut-out) and a depth map, drawn in a
 * small WebGL shader: the head pitches about the base of the skull, so the
 * visor, the nose and the chin come up, the visor's curve opens, the neck
 * lengthens and the crown tips back and down, while the shoulders stay. The
 * light is top light: brow, nose, cheekbones and shoulders catch it first.
 * No second photograph, no cross-fade.
 *
 * One file, React only. Paste it anywhere in a React 18+ project and put the
 * two pictures in your public folder.
 *
 *   <LookUp />
 *   <LookUp lift={1.2} onLight={(v) => setGlow(v)} />
 *
 * Props
 *   figure     the photograph, a transparent cut-out, 3:2        "/design/components/look-up/figure.webp"
 *   depth      its map: R = how far each pixel rises (signed,     "/design/components/look-up/depth.webp"
 *              0.5 = stays; the shoulders are pinned there),
 *              G = the top light, B = the lens
 *   tone       the ground in low light                           "#989ca4"
 *   lift       how far he looks up, 1 = about 24 degrees          1
 *   pace       how fast he does it by himself, 1 = a 9 s loop     1
 *   autoplay   looks up by himself while nobody is on it          true
 *   sound      a soft rising note when you make him look up      true
 *   onLight    called with the light, 0 to 1, as it changes (ten times a second at most)
 *
 * Keyboard: Tab to the picture; Arrow Up raises his head, Arrow Down lowers
 * it, Enter or Space makes him look up once.
 * Reduced motion: the lit picture, head up, still.
 * Without WebGL the photograph itself is lit.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent } from "react";

type Props = {
  figure?: string;
  depth?: string;
  tone?: string;
  lift?: number;
  pace?: number;
  autoplay?: boolean;
  sound?: boolean;
  onLight?: (light: number) => void;
};

const VERT = "attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
/* D: r = how far each pixel rises when the head is fully up (0.5 + 4 × rise, signed: a pitch about the base of the skull),
   g = the top light (0.5 = none), b = the lens. The pull is solved backwards in ten damped steps, because the neck
   stretches to more than twice its length; the top of the head narrows 5% as it tips away. */
const FRAG = `precision mediump float;
varying vec2 uv;uniform sampler2D F,D;uniform float pitch,yaw,lit,flare,ember;
void main(){
  vec2 s=uv;
  for(int i=0;i<10;i++){
    float d=(texture2D(D,s).r-.5)*.25;
    s+=.45*(uv+vec2(d*yaw*.16,d*pitch)-s);
  }
  float tw=smoothstep(.47,.03,s.y)*smoothstep(.27,.19,abs(s.x-.5));
  s.x=.5+(s.x-.5)*(1.+pitch*.05*tw);
  vec4 c=texture2D(F,s);
  vec3 m=texture2D(D,s).rgb;
  float L=(m.g-.5)*2.,hi=max(L,0.),lo=max(-L,0.);
  vec3 un=c.a>.02?c.rgb/c.a:vec3(0.);
  vec3 col=un*(mix(.4,.62,lit*lit)+lit*hi*1.3)*(1.-lit*lo*.5);
  col+=vec3(.92,.95,1.)*lit*hi*hi*.16;
  vec3 lens=un*(.62+.25*ember+.85*lit+.6*flare)+vec3(1.,.5,.07)*(.03+.05*ember+.1*lit+.26*flare);
  col=mix(col,lens,m.b);
  gl_FragColor=vec4(col*c.a,c.a);
}`;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const smoother = (t: number) => { const u = clamp(t); return u * u * u * (u * (u * 6 - 15) + 10); };
const LOOP = 9;
function headAt(t: number) {
  if (t < 1.3) return 0;
  if (t < 3.9) return smoother((t - 1.3) / 2.6);
  if (t < 6.2) return 1;
  if (t < 8.6) return 1 - smoother((t - 6.2) / 2.4);
  return 0;
}

export default function LookUp({
  figure = "/design/components/look-up/figure.webp",
  depth = "/design/components/look-up/depth.webp",
  tone = "#989ca4",
  lift = 1,
  pace = 1,
  autoplay = true,
  sound = true,
  onLight,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [gl, setGl] = useState(false);
  const [level, setLevel] = useState(0);
  const live = useRef({ lift, pace, autoplay, sound, onLight });
  live.current = { lift, pace, autoplay, sound, onLight };
  /* what a hand asked for: a level held for a while (the keys, a click), on top of the pointer */
  const ask = useRef({ level: 0, until: 0 });

  const audio = useRef<AudioContext | null>(null);
  const note = useCallback(() => {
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
      o.type = "sine"; o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(880, t + 0.05);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.045, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.058);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.07);
    } catch {
      /* sound is a nicety; never let it break the block */
    }
  }, []);
  useEffect(() => () => { void audio.current?.close(); }, []);

  useEffect(() => {
    const el = root.current, canvas = cv.current;
    if (!el || !canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dead = false;
    let ctx: WebGLRenderingContext | null = null;
    const U: Record<string, WebGLUniformLocation | null> = {};
    const load = (src: string) => new Promise<HTMLImageElement>((res, rej) => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => res(im); im.onerror = rej; im.src = src; });
    Promise.all([load(figure), load(depth)]).then(([f, d]) => {
      if (dead) return;
      canvas.width = f.naturalWidth; canvas.height = f.naturalHeight;
      const g = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
      if (!g) return;
      const sh = (type: number, src: string) => { const s = g.createShader(type)!; g.shaderSource(s, src); g.compileShader(s); return s; };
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
      for (const n of ["pitch", "yaw", "lit", "flare", "ember"]) U[n] = g.getUniformLocation(pr, n);
      g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
      ctx = g;
      frame(0);
      setGl(true);
      kick();
    }).catch(() => {});

    const ptr = { x: 0, y: 0, on: false };
    let T = 0, k = 0, lit = 0, yaw = 0, burst = 0, w = 0, told = 0, toldAt = 0;
    const frame = (dt: number) => {
      const still = reduced.matches, L = live.current, now = performance.now();
      const s = (dt / 1000) * Math.max(0.25, L.pace);
      const asked = now < ask.current.until;
      const steer = ptr.on || asked ? 1 : 0;
      if (!still && L.autoplay && !steer) T = (T + s) % LOOP;
      w += (steer - w) * (1 - Math.exp(-dt / 380));
      const auto = L.autoplay ? headAt(T) : 0;
      const hand = asked ? ask.current.level : ptr.y;
      const want = still ? 1 : auto * (1 - w) + hand * w;
      k = still ? 1 : k + (want - k) * (1 - Math.exp(-dt / (90 + 230 * w)));
      const before = lit;
      lit = still ? 1 : lit + (smooth(0.28, 0.98, k) - lit) * (1 - Math.exp(-dt / 260));
      const rate = dt > 0 ? Math.max(0, (lit - before) / (dt / 1000)) : 0;
      burst = still ? 0 : burst + (Math.min(1, rate * 0.9) - burst) * (1 - Math.exp(-dt / 220));
      const flare = clamp(lit * 0.72 + burst * 0.5);
      const wantYaw = still ? 0 : Math.sin(T * ((Math.PI * 2) / LOOP)) * 0.22 * (1 - w) + (ptr.on ? ptr.x : 0) * 0.9 * w;
      yaw += (wantYaw - yaw) * (1 - Math.exp(-dt / 380));
      const ember = still ? 0.6 : 0.5 + 0.5 * Math.sin(T * ((Math.PI * 2) / LOOP) * 4);
      const pitch = k * clamp(L.lift, 0, 1.3);
      if (ctx) {
        ctx.viewport(0, 0, canvas.width, canvas.height);
        ctx.uniform1f(U.pitch, pitch); ctx.uniform1f(U.yaw, yaw); ctx.uniform1f(U.lit, lit); ctx.uniform1f(U.flare, flare); ctx.uniform1f(U.ember, ember);
        ctx.clearColor(0, 0, 0, 0); ctx.clear(ctx.COLOR_BUFFER_BIT); ctx.drawArrays(ctx.TRIANGLE_STRIP, 0, 4);
      }
      el.style.setProperty("--k", pitch.toFixed(4));
      el.style.setProperty("--lit", lit.toFixed(4));
      el.style.setProperty("--fl", flare.toFixed(4));
      el.style.setProperty("--yw", yaw.toFixed(4));
      if (Math.abs(lit - told) > 0.02 && now - toldAt > 100) { told = lit; toldAt = now; setLevel(Math.round(lit * 100)); L.onLight?.(Math.round(lit * 100) / 100); }
    };
    let raf = 0, prev = 0, seen = true;
    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(50, now - (prev || now));
      prev = now;
      frame(dt);
      if (seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop);
      else prev = 0;
    };
    const kick = () => {
      if (reduced.matches) { frame(0); return; }
      if (!raf && seen && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      ptr.x = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
      /* the top third of the picture is "up", the bottom third "level" */
      ptr.y = clamp(1.3 - ((e.clientY - r.top) / r.height) * 1.9);
      ptr.on = true;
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
  }, [figure, depth]);

  /* a click, Enter or Space: he looks up at once and holds 2.2 s (this is for the demo; remove it if the pointer is enough) */
  const lookNow = () => { ask.current = { level: 1, until: performance.now() + 2200 }; note(); };
  const onKey = (e: RKeyboardEvent) => {
    const now = performance.now();
    const cur = now < ask.current.until ? ask.current.level : level / 100;
    if (e.key === "ArrowUp") { e.preventDefault(); ask.current = { level: clamp(cur + 0.25), until: now + 3000 }; }
    else if (e.key === "ArrowDown") { e.preventDefault(); ask.current = { level: clamp(cur - 0.25), until: now + 3000 }; }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); lookNow(); }
  };

  return (
    <div
      ref={root}
      className="lkp-root"
      style={{ "--lkp-tone": tone } as CSSProperties}
      role="slider"
      tabIndex={0}
      aria-label="Light: raise it and he looks up"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={level}
      aria-valuetext={`${level}% light`}
      onClick={lookNow}
      onKeyDown={onKey}
    >
      <style>{css}</style>
      <span className="lkp-ground" aria-hidden="true" />
      <span className="lkp-beam" aria-hidden="true" />
      <span className="lkp-fig" aria-hidden="true">
        <img className={`lkp-photo${gl ? " lkp-off" : ""}`} src={figure} alt="" draggable={false} />
        <canvas ref={cv} className="lkp-canvas" />
        <span className="lkp-bloom" />
        <span className="lkp-streak" />
      </span>
      <span className="lkp-edge" aria-hidden="true" />
    </div>
  );
}

const css = `
.lkp-root{container-type:inline-size;box-sizing:border-box;position:relative;display:block;font-size:16px;line-height:1.2;width:min(100%,384px);aspect-ratio:384/284;border-radius:28px;overflow:hidden;isolation:isolate;cursor:ns-resize;
  --k:0;--lit:0;--fl:0;--yw:0;background:var(--lkp-tone,#989ca4);
  box-shadow:0 1px 2px rgba(20,22,28,.12),0 26px 44px -30px rgba(20,22,28,.6);outline:none;-webkit-tap-highlight-color:transparent}
.lkp-root:focus-visible{box-shadow:0 0 0 3px rgba(255,138,30,.9),0 26px 44px -30px rgba(20,22,28,.6)}
.lkp-root *,.lkp-root *::before,.lkp-root *::after{box-sizing:border-box}
.lkp-ground,.lkp-beam,.lkp-fig,.lkp-edge,.lkp-bloom,.lkp-streak{display:block}
.lkp-ground{position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,0) 50%,rgba(10,12,18,.14))}
.lkp-ground::before{content:"";position:absolute;inset:0;background:radial-gradient(95% 80% at 50% 4%,#fff 0%,#f3f4f6 40%,#e2e5e9 80%,#d6dadf 100%);opacity:var(--lit)}
.lkp-ground::after{content:"";position:absolute;inset:0;opacity:.1;mix-blend-mode:multiply;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .1 0 0 0 0 .1 0 0 0 0 .12 0 0 0 .9 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E")}
.lkp-beam{position:absolute;left:50%;top:-16%;width:96%;height:130%;translate:-50% 0;pointer-events:none;transform-origin:50% 0;
  background:radial-gradient(50% 62% at 50% 0%,rgba(255,255,255,.98),rgba(255,255,255,.42) 38%,rgba(255,255,255,0) 72%);
  opacity:calc(.14 + var(--lit)*.8);transform:scale(calc(.82 + var(--lit)*.18),calc(.55 + var(--lit)*.45));will-change:transform,opacity}
.lkp-fig{position:absolute;left:50%;bottom:0;height:97%;aspect-ratio:3/2;translate:-50% 0;pointer-events:none}
.lkp-fig img,.lkp-canvas{position:absolute;inset:0;width:100%;height:100%;max-width:none;display:block;user-select:none;-webkit-user-drag:none}
.lkp-photo{filter:brightness(calc(.4 + var(--lit)*.9));transform:translateY(calc(var(--k)*-3%))}
.lkp-photo.lkp-off{opacity:0}
.lkp-bloom,.lkp-streak{position:absolute;left:50%;top:calc(33.5% - var(--k)*7.8%);translate:-50% -50%;pointer-events:none;mix-blend-mode:screen;will-change:transform,opacity}
.lkp-bloom{width:44%;aspect-ratio:3.4;border-radius:50%;
  background:radial-gradient(closest-side,rgba(255,206,140,.95),rgba(255,150,50,.5) 34%,rgba(255,120,20,.14) 62%,rgba(255,120,20,0) 100%);
  opacity:calc(.12 + var(--fl)*.6);transform:translateX(calc(var(--yw)*2px)) scale(calc(.62 + var(--fl)*.5))}
.lkp-streak{width:90%;height:2px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,236,210,1),rgba(255,170,80,.7) 26%,rgba(255,140,40,0) 100%);
  opacity:calc(var(--fl)*var(--fl)*.8);transform:translateX(calc(var(--yw)*4px)) scaleX(calc(.3 + var(--fl)*.7))}
.lkp-edge{position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,calc(.16 + var(--lit)*.5)),inset 0 1px 0 rgba(255,255,255,.4)}
@media (prefers-reduced-motion:reduce){.lkp-root{--k:1;--lit:1;--fl:.72}}
`;

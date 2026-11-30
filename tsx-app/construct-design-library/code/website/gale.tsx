"use client";
// Construct Design · gale. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=gale

/**
 * GALE · website hero
 *
 * The first screen of a brand that makes storm shells. On a signal-red ground
 * a figure in a black wet parka, hood up, goggles on, fills the middle of the
 * screen and slowly turns, as if it were a 3D object. Three heavy lowercase
 * words lie across its chest: where a letter leaves the body on the right it
 * turns ice blue. Rain falls behind and in front of the figure.
 *
 * The page is a storm you can set. A glass panel at the top left has three
 * sliders (rainfall, wind, drop size) that drive the rain, the slant of
 * everything and the reading in the gauge; when nobody touches them they move
 * by themselves, and every few seconds a gust goes through: the rain leans,
 * the words slide and a sheen crosses the jacket.
 *
 * One file, React, a 2D canvas and WebGL (no library). Typefaces from Google
 * Fonts (loaded in the CSS). The turn is one photograph and a depth map moved
 * in a small shader; without WebGL the photograph stands still and the rest
 * works.
 *
 *   <Gale />
 *   <Gale lines={["dry", "all", "winter"]} ground="#1f4bff" onCta={() => openShop()} />
 *
 * Props
 *   brand      the name in the mark                         "Gale"
 *   lines      the three words across the figure            ["stay", "out", "longer"]
 *   statement  the heading at the left                      "Shells for the days the forecast gets wrong"
 *   figure     the figure, cut out (alpha)                  "/design/websites/gale/figure.webp"
 *   depth      its depth map (white is near)                "/design/websites/gale/depth.webp"
 *   detail     the picture in the product tile              "/design/websites/gale/goggle.webp"
 *   ground     the colour of the page                       "#ff3b12"
 *   tint       the colour the letters take off the body     "#2fc6ff"
 *   storm      how hard it all blows (1 = as designed)      1
 *   autoplay   the sliders move by themselves               true
 *   onCta      called when a nav item is pressed, with its name
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 600px. Laid out in a 1440×900 scene that covers the container; on a
 * portrait container the panel becomes a strip at the bottom, the words sit
 * lower on the figure and the side copy is dropped.
 * Pointer: the figure turns towards the pointer and the layers part; drag a
 * slider (or focus it and use the arrow keys) to set the storm. The sliders
 * take over again six seconds after the last touch.
 * Pauses off screen and in a hidden tab.
 * Reduced motion: one finished frame, a still rain, no turn; the sliders
 * still set the picture.
 */

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  brand?: string;
  lines?: [string, string, string];
  statement?: string;
  figure?: string;
  depth?: string;
  detail?: string;
  ground?: string;
  tint?: string;
  storm?: number;
  autoplay?: boolean;
  onCta?: (name: string) => void;
};

const NAV = ["Shells", "Layers", "Journal", "Stores"];
const SLIDERS = [
  { key: "rain", label: "Rainfall", start: 35 },
  { key: "wind", label: "Wind", start: 62 },
  { key: "size", label: "Drop size", start: 24 },
] as const;

const VERT = "attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
const FRAG = `precision mediump float;
varying vec2 uv;uniform sampler2D F,D;uniform float ang,sheen,wet;
void main(){
  float d=texture2D(D,uv).r;
  vec2 q=uv+vec2(d*ang*.055,d*abs(ang)*.006);
  vec4 c=texture2D(F,q);
  float dl=texture2D(D,q-vec2(.012,0.)).r,dr=texture2D(D,q+vec2(.012,0.)).r;
  float slope=(dr-dl);
  float lit=1.+slope*ang*5.5;
  float band=exp(-pow((uv.x+uv.y*.35-sheen)*5.,2.));
  vec3 rgb=c.rgb*lit+vec3(.55)*band*smoothstep(.08,.5,c.r+.15)*(0.35+wet*.5);
  gl_FragColor=vec4(rgb*c.a,c.a);
}`;

export default function Gale({
  brand = "Gale",
  lines = ["stay", "out", "longer"],
  statement = "Shells for the days the forecast gets wrong",
  figure = "/design/websites/gale/figure.webp",
  depth = "/design/websites/gale/depth.webp",
  detail = "/design/websites/gale/goggle.webp",
  ground = "#ff3b12",
  tint = "#2fc6ff",
  storm = 1,
  autoplay = true,
  onCta,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const fig = useRef<HTMLCanvasElement>(null);
  const back = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLCanvasElement>(null);
  const [gl, setGl] = useState(false);
  const [paused, setPaused] = useState(false);
  const [tab, setTab] = useState(0);
  const live = useRef({ storm, autoplay, paused });
  live.current = { storm, autoplay, paused };

  useEffect(() => {
    const el = root.current, fc = fig.current, bc = back.current, frc = front.current;
    if (!el || !fc || !bc || !frc) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dead = false;

    /* ---- the three sliders: what they are, and where they are going ---- */
    const inputs = SLIDERS.map((s) => el.querySelector<HTMLInputElement>(`input[data-k="${s.key}"]`)!);
    const outs = SLIDERS.map((s) => el.querySelector<HTMLElement>(`[data-v="${s.key}"]`)!);
    const val = SLIDERS.map((s) => s.start / 100), goal = val.slice();
    let lastTouch = -1e9, nextMove = 900, turnOf = 0;
    const paint = (i: number) => {
      const pct = Math.round(val[i] * 100);
      inputs[i].value = String(pct);
      inputs[i].style.setProperty("--p", `${pct}%`);
      outs[i].textContent = `${pct}%`;
    };
    const onInput = (i: number) => () => { val[i] = goal[i] = +inputs[i].value / 100; lastTouch = performance.now(); paint(i); kick(); };
    const handlers = inputs.map((inp, i) => { const h = onInput(i); inp.addEventListener("input", h); return h; });
    const reading = el.querySelector<HTMLElement>("[data-read]")!;
    const scene = el.querySelector<HTMLElement>(".gal-scene")!;

    /* ---- the rain ---- */
    const RW = 720, RH = 450;
    for (const c of [bc, frc]) { c.width = RW; c.height = RH; }
    const bx = bc.getContext("2d")!, fx = frc.getContext("2d")!;
    type Drop = { x: number; y: number; z: number; l: number };
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    const drops: Drop[] = Array.from({ length: 420 }, () => ({ x: rnd() * (RW + 300) - 150, y: rnd() * RH, z: rnd(), l: 0.6 + rnd() * 0.8 }));
    let gust = 0;
    const rain = (dt: number) => {
      const k = live.current.storm, n = Math.round(60 + val[0] * 360 * Math.min(1.4, k));
      const slant = (0.12 + val[1] * 0.55 + gust * 0.35) * (0.6 + 0.4 * k), speed = 520 + val[1] * 620 + gust * 300, size = 0.7 + val[2] * 2.2;
      bx.clearRect(0, 0, RW, RH); fx.clearRect(0, 0, RW, RH);
      for (let i = 0; i < n; i++) {
        const d = drops[i], near = d.z > 0.62;
        const v = speed * (0.45 + d.z * 0.9);
        d.y += (v * dt) / 1000; d.x -= (v * slant * dt) / 1000;
        if (d.y > RH + 30) { d.y = -30 - rnd() * 60; d.x = rnd() * (RW + 300) - 20; }
        const len = (10 + d.z * 26) * d.l * (0.7 + val[1] * 0.6), c = near ? fx : bx;
        c.strokeStyle = `rgba(255,255,255,${(near ? 0.5 : 0.22) + d.z * 0.2})`;
        c.lineWidth = (near ? 0.9 : 0.5) * size * (0.6 + d.z * 0.7);
        c.beginPath(); c.moveTo(d.x, d.y); c.lineTo(d.x + len * slant, d.y - len); c.stroke();
      }
    };

    /* ---- the figure: one photograph and a depth map ---- */
    let ctx: WebGLRenderingContext | null = null, uAng: WebGLUniformLocation | null = null, uSheen: WebGLUniformLocation | null = null, uWet: WebGLUniformLocation | null = null;
    const load = (src: string) => new Promise<HTMLImageElement>((res, rej) => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => res(im); im.onerror = rej; im.src = src; });
    Promise.all([load(figure), load(depth)]).then(([f, d]) => {
      if (dead) return;
      fc.width = 900; fc.height = 1350;
      const g = fc.getContext("webgl", { premultipliedAlpha: true, alpha: true });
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
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
      });
      g.uniform1i(g.getUniformLocation(pr, "F"), 0); g.uniform1i(g.getUniformLocation(pr, "D"), 1);
      uAng = g.getUniformLocation(pr, "ang"); uSheen = g.getUniformLocation(pr, "sheen"); uWet = g.getUniformLocation(pr, "wet");
      g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
      ctx = g;
      frame(0, 0);
      setGl(true);
      kick();
    }).catch(() => {});

    const ptr = { x: 0, y: 0, on: false }, cam = { x: 0, y: 0 };
    let T = 0, sheen = -0.6, nextGust = 2.4, gustT = -1;
    const frame = (dt: number, now: number) => {
      const still = reduced.matches;
      if (!still && !live.current.paused) T += dt / 1000;
      // the sliders take turns going somewhere new
      if (!still && live.current.autoplay && !live.current.paused && now - lastTouch > 6000 && T > nextMove / 1000) {
        const i = turnOf++ % 3;
        goal[i] = [0.22, 0.86, 0.48, 0.68, 0.3, 0.95, 0.4][(turnOf * 3 + i) % 7];
        nextMove = T * 1000 + 1500;
      }
      for (let i = 0; i < 3; i++) if (Math.abs(goal[i] - val[i]) > 0.002) { val[i] += (goal[i] - val[i]) * (1 - Math.exp(-dt / 520)); paint(i); }
      // a gust every few seconds
      if (!still && T > nextGust) { gustT = T; nextGust = T + 4.6 + ((turnOf * 37) % 5) * 0.5; }
      const gp = gustT < 0 ? 9 : T - gustT;
      gust = gp < 2.2 ? Math.sin((gp / 2.2) * Math.PI) ** 2 * live.current.storm : 0;
      if (gp < 1.6) sheen = -0.5 + (gp / 1.6) * 2.3; else sheen = 3;
      const k = 1 - Math.exp(-dt / 260);
      cam.x += ((ptr.on ? ptr.x : 0) - cam.x) * k; cam.y += ((ptr.on ? ptr.y : 0) - cam.y) * k;
      const ang = still ? 0 : (ptr.on ? cam.x * 0.9 : Math.sin(T * 0.62) * 0.8 + Math.sin(T * 0.23 + 1) * 0.25) + gust * 0.25;
      if (ctx) {
        ctx.viewport(0, 0, fc.width, fc.height);
        ctx.uniform1f(uAng, ang); ctx.uniform1f(uSheen, sheen); ctx.uniform1f(uWet, val[0]);
        ctx.clearColor(0, 0, 0, 0); ctx.clear(ctx.COLOR_BUFFER_BIT); ctx.drawArrays(ctx.TRIANGLE_STRIP, 0, 4);
      }
      rain(still ? 0 : live.current.paused ? 0 : dt);
      scene.style.setProperty("--ang", ang.toFixed(4));
      scene.style.setProperty("--gust", gust.toFixed(4));
      scene.style.setProperty("--wind", val[1].toFixed(4));
      scene.style.setProperty("--cx", cam.x.toFixed(4));
      scene.style.setProperty("--cy", cam.y.toFixed(4));
      scene.style.setProperty("--sway", still ? "0" : Math.sin(T * 0.9).toFixed(4));
      reading.textContent = String(Math.round(4 + val[0] * 52 + gust * 9)).padStart(2, "0");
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
    const kick = () => { if (!raf && seen && !document.hidden) raf = requestAnimationFrame(loop); };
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
    SLIDERS.forEach((_, i) => paint(i));
    kick();
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", kick);
      reduced.removeEventListener?.("change", kick);
      el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave);
      inputs.forEach((inp, i) => inp.removeEventListener("input", handlers[i]));
      ctx?.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [figure, depth]);

  const words = (cls: string) => (
    <div className={`gal-words ${cls}`} aria-hidden={cls !== "gal-w-tint"}>
      {lines.map((l, i) => (
        <span key={i} className={`gal-line gal-l${i}`}>{l}</span>
      ))}
    </div>
  );

  return (
    <div ref={root} className="gal-root" style={{ "--ground": ground, "--tint": tint, "--fig": `url("${figure}")` } as CSSProperties}>
      <style>{css}</style>
      <div className="gal-scene">
        <div className="gal-arc gal-arc-a" aria-hidden />
        <div className="gal-arc gal-arc-b" aria-hidden />
        <canvas ref={back} className="gal-rain" aria-hidden />

        <div className="gal-fig" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={figure} alt="" draggable={false} style={{ opacity: gl ? 0 : 1 }} />
          <canvas ref={fig} style={{ opacity: gl ? 1 : 0 }} />
        </div>

        <h1 className="gal-sr">{lines.join(" ")}</h1>
        {words("gal-w-tint")}
        {words("gal-w-white")}
        <canvas ref={front} className="gal-rain gal-rain-f" aria-hidden />

        <div className="gal-panel">
          <div className="gal-panel-h">
            <span>Storm test</span>
            <button type="button" aria-label={paused ? "Run the storm" : "Hold the storm"} aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
              {paused ? <i className="gal-play" /> : <><i /><i /></>}
            </button>
          </div>
          {SLIDERS.map((s) => (
            <label key={s.key} className="gal-slider">
              <span>{s.label}</span>
              <output data-v={s.key}>{s.start}%</output>
              <input type="range" min={0} max={100} defaultValue={s.start} data-k={s.key} aria-label={s.label} style={{ "--p": `${s.start}%` } as CSSProperties} />
            </label>
          ))}
        </div>

        <nav className="gal-nav" aria-label="Main">
          {NAV.map((n, i) => (
            <button key={n} type="button" data-on={i === tab ? "1" : "0"} onClick={() => { setTab(i); onCta?.(n); }}>{n}</button>
          ))}
        </nav>

        <div className="gal-gauge" aria-hidden>
          <svg className="gal-drop" viewBox="0 0 12 16"><path d="M6 0C6 0 0 7 0 10.5A6 5.5 0 0 0 12 10.5C12 7 6 0 6 0Z" /></svg>
          <div className="gal-pill"><b data-read>24</b><small>mm/h</small></div>
          <p>Rain on the shell<br />None through it</p>
          <svg className="gal-lead" viewBox="0 0 200 120" preserveAspectRatio="none"><path d="M200 0L0 120" vectorEffect="non-scaling-stroke" /></svg>
        </div>

        <div className="gal-left">
          <div className="gal-mark" aria-label={brand}>
            <svg viewBox="0 0 44 40" aria-hidden><path d="M2 8H30a6 6 0 1 0-6-6M2 20H38a6 6 0 1 1-6 6M2 32H22a5 5 0 1 1-5 5" /></svg>
            <span>{brand}<small>Field shells</small></span>
          </div>
          <p className="gal-state">{statement}</p>
          <p className="gal-small">Three layers, every seam taped, a hood that turns with your head. Made in small runs and tested in the rain you see here.</p>
        </div>

        <div className="gal-prod">
          <div className="gal-prod-pic">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={detail} alt="Storm goggle on the hooded figure, beaded with rain" draggable={false} />
            <i /><i />
          </div>
          <div className="gal-bars" aria-hidden />
          <p>Storm goggle G2. A lens that does not fog, under a hood cut to fit over it.</p>
        </div>
      </div>
    </div>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Outfit:wght@500;600&display=swap");

.gal-root { position: relative; width: 100%; height: var(--design-h, 100svh); min-height: 600px; overflow: hidden; container-type: size; background: var(--ground); color: #fff;
  font-family: "Inter Tight", system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
.gal-root *, .gal-root *::before, .gal-root *::after { box-sizing: border-box; }
.gal-scene { --u: calc(max(100cqw, 160cqh) / 1440); --ang: 0; --gust: 0; --wind: .6; --cx: 0; --cy: 0; --sway: 0;
  --fl: calc(300 * var(--u)); --ft: calc(-26 * var(--u)); --fw: calc(900 * var(--u)); --fh: calc(1350 * var(--u)); --cut: .46;
  position: absolute; left: 50%; top: 0; width: calc(1440 * var(--u)); height: calc(900 * var(--u)); transform: translateX(-50%); overflow: hidden;
  background: radial-gradient(60% 70% at 46% 38%, color-mix(in srgb, var(--ground) 86%, #ffb199) 0%, var(--ground) 62%, color-mix(in srgb, var(--ground) 88%, #000) 100%); }
.gal-arc { position: absolute; border: calc(46 * var(--u)) solid color-mix(in srgb, var(--ground) 90%, #000); border-radius: 50%; opacity: .55; }
.gal-arc-a { left: calc(-180 * var(--u)); top: calc(250 * var(--u)); width: calc(760 * var(--u)); height: calc(760 * var(--u)); translate: calc(var(--cx) * -10 * var(--u) + var(--sway) * 8 * var(--u)) calc(var(--cy) * -8 * var(--u)); }
.gal-arc-b { right: calc(-260 * var(--u)); top: calc(-380 * var(--u)); width: calc(900 * var(--u)); height: calc(900 * var(--u)); border-width: calc(2 * var(--u)); border-color: rgba(255,255,255,.2); translate: calc(var(--cx) * -16 * var(--u) - var(--sway) * 10 * var(--u)) calc(var(--cy) * -10 * var(--u)); }
.gal-rain { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }

.gal-fig { position: absolute; left: var(--fl); top: var(--ft); width: var(--fw); height: var(--fh); translate: calc(var(--cx) * 10 * var(--u)) calc(var(--cy) * 6 * var(--u)); pointer-events: none; }
.gal-fig img, .gal-fig canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }

.gal-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); margin: 0; }
.gal-words { position: absolute; inset: 0; pointer-events: none; font-family: "Outfit", "Inter Tight", sans-serif; font-weight: 600; font-size: calc(132 * var(--u)); line-height: .82; letter-spacing: -.045em; }
.gal-line { position: absolute; display: block; white-space: nowrap; will-change: transform; }
.gal-l0 { left: calc(756 * var(--u)); top: calc(232 * var(--u)); transform: translateX(calc((var(--sway) * 16 + var(--gust) * 34 - var(--cx) * 18) * var(--u))); }
.gal-l1 { left: calc(676 * var(--u)); top: calc(340 * var(--u)); transform: translateX(calc((var(--sway) * -22 - var(--gust) * 26 - var(--cx) * 26) * var(--u))); }
.gal-l2 { left: calc(676 * var(--u)); top: calc(448 * var(--u)); transform: translateX(calc((var(--sway) * 12 + var(--gust) * 54 - var(--cx) * 34) * var(--u))); }
.gal-w-tint { color: var(--tint); }
/* the white copy shows on the body and to its left: off the body on the right the tinted copy underneath is what is left */
.gal-w-white { color: #fff;
  -webkit-mask-image: var(--fig), linear-gradient(90deg, #000 0, #000 calc(var(--fl) + var(--fw) * var(--cut)), transparent calc(var(--fl) + var(--fw) * var(--cut)));
  mask-image: var(--fig), linear-gradient(90deg, #000 0, #000 calc(var(--fl) + var(--fw) * var(--cut)), transparent calc(var(--fl) + var(--fw) * var(--cut)));
  -webkit-mask-size: var(--fw) var(--fh), 100% 100%; mask-size: var(--fw) var(--fh), 100% 100%;
  -webkit-mask-position: calc(var(--fl) + var(--cx) * 10 * var(--u)) calc(var(--ft) + var(--cy) * 6 * var(--u)), 0 0; mask-position: calc(var(--fl) + var(--cx) * 10 * var(--u)) calc(var(--ft) + var(--cy) * 6 * var(--u)), 0 0;
  -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat; }

.gal-panel { position: absolute; left: calc(44 * var(--u)); top: calc(40 * var(--u)); width: calc(276 * var(--u)); padding: calc(18 * var(--u)) calc(20 * var(--u)) calc(8 * var(--u));
  background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.34); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
  translate: calc(var(--cx) * -6 * var(--u)) calc(var(--cy) * -5 * var(--u)); }
.gal-panel-h { display: flex; align-items: center; justify-content: space-between; margin-bottom: calc(14 * var(--u)); font: 600 calc(15 * var(--u)) / 1 "Inter Tight", sans-serif; letter-spacing: -.01em; text-transform: uppercase; }
.gal-panel-h button { display: flex; align-items: center; justify-content: center; gap: calc(3 * var(--u)); width: calc(24 * var(--u)); height: calc(24 * var(--u)); min-width: 24px; min-height: 24px; padding: 0; border: 1px solid rgba(255,255,255,.5); background: rgba(255,255,255,.12); cursor: pointer; }
.gal-panel-h button i { display: block; width: calc(3 * var(--u)); min-width: 2px; height: calc(9 * var(--u)); min-height: 7px; background: #fff; }
.gal-panel-h button .gal-play { width: 0; min-width: 0; height: 0; min-height: 0; background: none; border-left: 8px solid #fff; border-top: 5px solid transparent; border-bottom: 5px solid transparent; }
.gal-panel-h button:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.gal-slider { display: grid; grid-template-columns: 1fr auto; row-gap: calc(8 * var(--u)); margin-bottom: calc(15 * var(--u)); font: 400 calc(12.5 * var(--u)) / 1 "Inter Tight", sans-serif; color: rgba(255,255,255,.86); }
.gal-slider output { font-variant-numeric: tabular-nums; color: rgba(255,255,255,.7); }
.gal-slider input { grid-column: 1 / -1; -webkit-appearance: none; appearance: none; width: 100%; height: calc(16 * var(--u)); min-height: 14px; margin: 0; background: linear-gradient(#fff, #fff) 0 50% / var(--p) 2px no-repeat, linear-gradient(rgba(255,255,255,.35), rgba(255,255,255,.35)) 0 50% / 100% 1px no-repeat; cursor: ew-resize; }
.gal-slider input::-webkit-slider-thumb { -webkit-appearance: none; width: calc(11 * var(--u)); height: calc(11 * var(--u)); min-width: 9px; min-height: 9px; background: #fff; border: 0; border-radius: 0; }
.gal-slider input::-moz-range-thumb { width: calc(11 * var(--u)); height: calc(11 * var(--u)); min-width: 9px; min-height: 9px; background: #fff; border: 0; border-radius: 0; }
.gal-slider input::-moz-range-track { background: none; }
.gal-slider input:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }

.gal-nav { position: absolute; right: calc(44 * var(--u)); top: calc(44 * var(--u)); display: flex; gap: calc(4 * var(--u)); padding: calc(4 * var(--u)); border: 1px solid rgba(255,255,255,.7); background: rgba(255,255,255,.14); }
.gal-nav button { height: calc(32 * var(--u)); min-height: 24px; padding: 0 calc(15 * var(--u)); border: 0; background: #fff; color: #17110f; font: 500 calc(14 * var(--u)) / 1 "Inter Tight", sans-serif; letter-spacing: -.01em; cursor: pointer; transition: background .18s, color .18s; }
.gal-nav button[data-on="1"] { background: #0c0a09; color: #fff; }
.gal-nav button:hover { background: #0c0a09; color: #fff; }
.gal-nav button:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }

.gal-gauge { position: absolute; left: calc(1062 * var(--u)); top: calc(148 * var(--u)); translate: calc(var(--cx) * -22 * var(--u)) calc(var(--cy) * -14 * var(--u)); }
.gal-drop { position: absolute; left: calc(-34 * var(--u)); top: calc(22 * var(--u)); width: calc(13 * var(--u)); fill: #fff; animation: gal-drop 1.6s ease-in-out infinite; }
@keyframes gal-drop { 0%, 100% { transform: translateY(-3px) scale(.92); } 50% { transform: translateY(3px) scale(1.06); } }
.gal-pill { display: inline-flex; align-items: baseline; gap: calc(6 * var(--u)); height: calc(74 * var(--u)); padding: 0 calc(24 * var(--u)); border: calc(2.5 * var(--u)) solid #fff; border-radius: 999px; }
.gal-pill b { font: 300 calc(54 * var(--u)) / calc(70 * var(--u)) "Outfit", sans-serif; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.gal-pill small { font: 500 calc(15 * var(--u)) / 1 "Inter Tight", sans-serif; opacity: .9; }
.gal-gauge p { margin: calc(26 * var(--u)) 0 0 calc(84 * var(--u)); font: 500 calc(11.5 * var(--u)) / 1.25 "Inter Tight", sans-serif; letter-spacing: .01em; text-transform: uppercase; color: rgba(255,255,255,.88); }
.gal-lead { position: absolute; right: calc(100% + 2 * var(--u)); top: calc(66 * var(--u)); width: calc(184 * var(--u)); height: calc(112 * var(--u)); overflow: visible; fill: none; stroke: #fff; stroke-width: 1.2; }

.gal-left { position: absolute; left: calc(44 * var(--u)); bottom: calc(max(0px, 900 * var(--u) - 100cqh) + 44 * var(--u)); width: calc(280 * var(--u)); translate: calc(var(--cx) * -12 * var(--u)) calc(var(--cy) * -8 * var(--u)); }
.gal-mark { display: flex; align-items: center; gap: calc(12 * var(--u)); margin-bottom: calc(40 * var(--u)); }
.gal-mark svg { width: calc(46 * var(--u)); fill: none; stroke: #fff; stroke-width: 4.4; stroke-linecap: round; }
.gal-mark span { display: grid; font: 600 calc(30 * var(--u)) / .9 "Outfit", sans-serif; letter-spacing: -.03em; text-transform: uppercase; }
.gal-mark small { font: 500 calc(10.5 * var(--u)) / 1.4 "Inter Tight", sans-serif; letter-spacing: .16em; }
.gal-state { margin: 0 0 calc(26 * var(--u)); font: 500 calc(34 * var(--u)) / .9 "Inter Tight", sans-serif; letter-spacing: -.035em; text-transform: uppercase; text-wrap: balance; }
.gal-small { margin: 0; max-width: calc(196 * var(--u)); font: 400 calc(12.5 * var(--u)) / 1.3 "Inter Tight", sans-serif; color: rgba(255,255,255,.86); }

.gal-prod { position: absolute; left: calc(1128 * var(--u)); top: calc(424 * var(--u)); width: calc(236 * var(--u)); translate: calc(var(--cx) * -28 * var(--u)) calc(var(--cy) * -18 * var(--u)); }
.gal-prod-pic { position: relative; width: calc(176 * var(--u)); margin-left: auto; aspect-ratio: 1; padding: calc(7 * var(--u)); border: 1px solid rgba(255,255,255,.75); }
.gal-prod-pic img { display: block; width: 100%; height: 100%; object-fit: cover; scale: calc(1 + var(--gust) * .06); }
.gal-prod-pic i { position: absolute; width: calc(9 * var(--u)); height: calc(9 * var(--u)); background: #fff; }
.gal-prod-pic i:first-of-type { right: calc(-5 * var(--u)); top: calc(-5 * var(--u)); }
.gal-prod-pic i:last-of-type { left: calc(-5 * var(--u)); bottom: calc(-5 * var(--u)); width: calc(5 * var(--u)); height: calc(5 * var(--u)); }
.gal-bars { height: calc(34 * var(--u)); margin: calc(16 * var(--u)) 0 calc(12 * var(--u));
  background: repeating-linear-gradient(90deg, #fff 0 calc(2 * var(--u)), transparent calc(2 * var(--u)) calc(5 * var(--u)), #fff calc(5 * var(--u)) calc(6 * var(--u)), transparent calc(6 * var(--u)) calc(11 * var(--u)), #fff calc(11 * var(--u)) calc(14 * var(--u)), transparent calc(14 * var(--u)) calc(16 * var(--u)));
  -webkit-mask-image: linear-gradient(#000 0 58%, transparent 58% 70%, #000 70%); mask-image: linear-gradient(#000 0 58%, transparent 58% 70%, #000 70%); }
.gal-prod p { margin: 0 0 0 auto; max-width: calc(200 * var(--u)); font: 400 calc(12.5 * var(--u)) / 1.3 "Inter Tight", sans-serif; text-align: right; color: rgba(255,255,255,.9); }

/* portrait: the figure fills the screen, the words sit on its chest, the panel is a strip at the bottom */
@container (max-aspect-ratio: 1 / 1) {
  .gal-scene { --u: calc(100cqw / 430); --fw: calc(640 * var(--u)); --fh: calc(960 * var(--u)); --fl: calc(50cqw - 300 * var(--u)); --ft: calc(70 * var(--u)); --cut: .52;
    left: 0; width: 100cqw; height: 100cqh; transform: none; }
  .gal-words { font-size: calc(92 * var(--u)); }
  .gal-l0 { left: calc(96 * var(--u)); top: calc(300 * var(--u)); }
  .gal-l1 { left: calc(40 * var(--u)); top: calc(376 * var(--u)); }
  .gal-l2 { left: calc(40 * var(--u)); top: calc(452 * var(--u)); }
  .gal-panel { left: calc(16 * var(--u)); right: calc(16 * var(--u)); top: auto; bottom: calc(16 * var(--u)); width: auto; display: grid; grid-template-columns: repeat(3, 1fr); column-gap: calc(14 * var(--u)); padding: calc(12 * var(--u)) calc(14 * var(--u)) calc(4 * var(--u)); background: rgba(20,8,4,.34); }
  .gal-panel-h { grid-column: 1 / -1; margin-bottom: calc(10 * var(--u)); font-size: calc(13 * var(--u)); }
  .gal-slider { font-size: calc(11.5 * var(--u)); margin-bottom: calc(8 * var(--u)); }
  .gal-nav { right: calc(16 * var(--u)); top: calc(16 * var(--u)); }
  .gal-nav button { font-size: calc(12 * var(--u)); padding: 0 calc(9 * var(--u)); height: calc(28 * var(--u)); }
  .gal-nav button:nth-child(n + 3) { display: none; }
  .gal-left { left: calc(16 * var(--u)); top: calc(18 * var(--u)); bottom: auto; width: auto; }
  .gal-mark { margin: 0; gap: calc(8 * var(--u)); }
  .gal-mark svg { width: calc(30 * var(--u)); }
  .gal-mark span { font-size: calc(21 * var(--u)); }
  .gal-mark small { display: none; }
  .gal-state, .gal-small, .gal-prod, .gal-lead, .gal-gauge p { display: none; }
  .gal-gauge { left: auto; right: calc(16 * var(--u)); top: calc(70 * var(--u)); }
  .gal-pill { height: calc(46 * var(--u)); padding: 0 calc(14 * var(--u)); border-width: 2px; }
  .gal-pill b { font-size: calc(30 * var(--u)); line-height: calc(42 * var(--u)); }
  .gal-pill small { font-size: calc(11 * var(--u)); }
  .gal-drop { left: calc(-22 * var(--u)); top: calc(14 * var(--u)); width: calc(10 * var(--u)); }
}
@media (prefers-reduced-motion: reduce) {
  .gal-drop { animation: none; }
}
`;

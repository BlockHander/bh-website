"use client";
// Construct Design · wet-paint. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=wet-paint

/**
 * WET PAINT
 *
 * A mesh gradient that has not dried yet: four colours drift and fold into
 * each other, slowly, without ever repeating a frame you would notice. Put
 * the pointer in it and the paint twists around your finger; move fast and
 * it smears along the stroke, then settles back.
 *
 * It is a background: it fills its parent (width and height 100%), and
 * anything you pass as children sits on top of it.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <section style={{ position: "relative", height: 560 }}>
 *     <WetPaint colors={["#06323a", "#19b6a2", "#e9f27c", "#ff7f5c"]}>
 *       <h1>Your headline</h1>
 *     </WetPaint>
 *   </section>
 *
 * Props
 *   colors    four hex colours: an array, or any string     ["#06323a", "#19b6a2", "#e9f27c", "#ff7f5c"]
 *             holding four of them (a CSS gradient works)
 *   speed     how fast the paint moves; 0 holds it still     1
 *   scale     the size of the folds; smaller = bigger fields 1
 *   label     if given, it is announced as an image;
 *             without it the background is hidden from
 *             screen readers (it is decoration)
 *   children  what sits on top
 *
 * Drawn with one WebGL fragment shader (no library). 30 frames a second,
 * 1.5× pixel density at most, paused off screen and in a hidden tab. If
 * WebGL is refused, a still CSS gradient of the same four colours stays.
 * Reduced motion: one still frame; the pointer still twists it, without
 * easing.
 */

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type Props = {
  colors?: string | readonly string[];
  speed?: number;
  scale?: number;
  label?: string;
  children?: ReactNode;
};

const COLORS = ["#06323a", "#19b6a2", "#e9f27c", "#ff7f5c"] as const;

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 u_res;
uniform float u_t;
uniform vec3 u_ptr;   // pointer x, y (0..1) and how present it is
uniform vec2 u_vel;   // its speed
uniform vec3 u_c0, u_c1, u_c2, u_c3;
uniform float u_scale;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  float asp = u_res.x / u_res.y;
  vec2 p = (gl_FragCoord.xy / u_res - .5) * vec2(asp, 1.);

  // The finger: twist the paint around the pointer, smear it along the stroke.
  vec2 m = (u_ptr.xy - .5) * vec2(asp, 1.);
  vec2 d = p - m;
  float f = exp(-dot(d, d) / .045) * u_ptr.z;
  float a = f * 2.4;
  p = m + mat2(cos(a), -sin(a), sin(a), cos(a)) * d;
  p -= u_vel * vec2(asp, 1.) * f * .35;

  p *= u_scale;
  float t = u_t * .16;

  // Fold the plane on itself, twice, so the fields have edges that curl.
  p += .26 * vec2(sin(p.y * 1.9 + t * 1.3) + .5 * sin(p.y * 3.3 - t), cos(p.x * 1.6 - t * 1.1) + .5 * cos(p.x * 2.9 + t * .7));
  p += .11 * vec2(sin(p.y * 4.7 + t * 2.1), cos(p.x * 4.1 - t * 1.7));
  p += .05 * vec2(sin(p.y * 9.1 - t * 2.6), cos(p.x * 8.3 + t * 2.2));

  // Four wells of colour, each on its own slow orbit.
  vec2 q0 = vec2(-.62,  .30) + .30 * vec2(sin(t * 1.10), cos(t * .90));
  vec2 q1 = vec2( .10, -.05) + .34 * vec2(cos(t * .80 + 1.), sin(t * 1.20 + 2.));
  vec2 q2 = vec2( .58,  .34) + .26 * vec2(sin(t * .95 + 4.), cos(t * .70 + 1.));
  vec2 q3 = vec2( .30, -.50) + .30 * vec2(cos(t * 1.05 + 3.), sin(t * .85 + 5.));
  float w0 = 1. / pow(dot(p - q0, p - q0) + .012, 1.7) * 1.5;
  float w1 = 1. / pow(dot(p - q1, p - q1) + .012, 1.7);
  float w2 = 1. / pow(dot(p - q2, p - q2) + .012, 1.7) * .55;
  float w3 = 1. / pow(dot(p - q3, p - q3) + .012, 1.7) * .7;
  vec3 col = (u_c0 * w0 + u_c1 * w1 + u_c2 * w2 + u_c3 * w3) / (w0 + w1 + w2 + w3);

  // A whisper of grain, so the long gradients never band.
  col += (hash(gl_FragCoord.xy) - .5) * .022;
  gl_FragColor = vec4(col, 1.);
}
`;

export default function WetPaint({ colors = COLORS, speed = 1, scale = 1, label, children }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const c = pick(colors, COLORS);
  // What the loop reads on every frame, so a prop change never restarts it.
  const live = useRef<Frame>({ speed, uniforms: {} });
  live.current = {
    speed,
    uniforms: {
      u_c0: rgb(c[0], COLORS[0]),
      u_c1: rgb(c[1], COLORS[1]),
      u_c2: rgb(c[2], COLORS[2]),
      u_c3: rgb(c[3], COLORS[3]),
      u_scale: Math.max(0.2, scale),
    },
  };
  const scene = useRef<ReturnType<typeof run> | null>(null);

  useEffect(() => {
    if (!box.current || !canvas.current) return;
    const s = (scene.current = run(box.current, canvas.current, FRAG, () => live.current, 9));
    return () => {
      scene.current = null;
      s.stop();
    };
  }, []);
  useEffect(() => scene.current?.redraw());

  // The still picture behind the canvas: what shows before the first frame,
  // and for good if WebGL is refused.
  const still = `radial-gradient(60% 70% at 14% 22%, ${c[0]}, transparent 70%), radial-gradient(50% 60% at 86% 20%, ${c[2]}, transparent 72%), radial-gradient(55% 60% at 70% 92%, ${c[3]}, transparent 70%), ${c[1]}`;

  return (
    <>
      <style>{css}</style>
      <div
        ref={box}
        className="wp"
        style={{ "--wp-still": still } as CSSProperties}
        role={label ? "img" : undefined}
        aria-label={label}
        aria-hidden={label || children ? undefined : true}
      >
        <canvas ref={canvas} className="wp-canvas" aria-hidden />
        {children ? <div className="wp-over">{children}</div> : null}
      </div>
    </>
  );
}

/** Hex colours from an array, or from any string that holds them (a CSS gradient works). */
function pick(colors: string | readonly string[], fallback: readonly string[]) {
  const list: readonly string[] = typeof colors === "string" ? (colors.match(/#[0-9a-f]{3,8}\b/gi) ?? []) : colors;
  return fallback.map((f, i) => list[i] ?? f);
}

/* ---------------------------------------------------------------- runtime
   The small WebGL loop this background runs on: one triangle that covers the
   box, one fragment shader. It draws 30 frames a second at no more than 1.5×
   pixel density, only while the box is on screen and the tab is visible;
   holds one still frame under reduced motion; leaves the CSS gradient behind
   the canvas showing if WebGL is refused or lost; and gives its context back
   when the component unmounts. The context is only asked for the first time
   the box is actually seen. */
type Uniform = number | readonly number[];
// Canvases whose context was handed back, and the handle that can ask for it again.
const released = new WeakMap<HTMLCanvasElement, WEBGL_lose_context>();
type Frame = { speed: number; uniforms: Record<string, Uniform> };

function run(el: HTMLElement, cv: HTMLCanvasElement, frag: string, read: () => Frame, still: number) {
  let gl: WebGLRenderingContext | null = null;
  let prog: WebGLProgram | null = null;
  let buf: WebGLBuffer | null = null;
  const loc = new Map<string, WebGLUniformLocation | null>();
  let raf = 0;
  let last = 0;
  let clock = still; // seconds of motion; only advances while running
  let seen = false;
  let refused = false;
  // The pointer in 0…1 of the box (y up), eased. `on` is how present it is.
  const p = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, vx: 0, vy: 0, on: 0, onT: 0 };
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const build = () => {
    try {
      gl = cv.getContext("webgl", { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: "low-power" });
    } catch {
      gl = null;
    }
    const g = gl;
    if (!g) return false;
    if (g.isContextLost()) {
      // This canvas was used before and gave its context back (React re-ran
      // the effect on the same element): ask for it again and wait.
      gl = null;
      try {
        const ext = released.get(cv);
        if (!ext) return false;
        released.delete(cv);
        ext.restoreContext(); // "webglcontextrestored" brings us back here
        return null;
      } catch {
        return false;
      }
    }
    const compile = (type: number, src: string) => {
      const s = g.createShader(type);
      if (!s) return null;
      g.shaderSource(s, src);
      g.compileShader(s);
      if (g.getShaderParameter(s, g.COMPILE_STATUS)) return s;
      console.warn(g.getShaderInfoLog(s));
      return null;
    };
    const vs = compile(g.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}");
    const fs = compile(g.FRAGMENT_SHADER, frag);
    prog = g.createProgram();
    if (!vs || !fs || !prog) return false;
    g.attachShader(prog, vs);
    g.attachShader(prog, fs);
    g.linkProgram(prog);
    if (!g.getProgramParameter(prog, g.LINK_STATUS)) return false;
    g.useProgram(prog);
    buf = g.createBuffer();
    g.bindBuffer(g.ARRAY_BUFFER, buf);
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    const a = g.getAttribLocation(prog, "a");
    g.enableVertexAttribArray(a);
    g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
    loc.clear();
    return true;
  };

  const set = (name: string, v: Uniform) => {
    if (!gl || !prog) return;
    let l = loc.get(name);
    if (l === undefined) loc.set(name, (l = gl.getUniformLocation(prog, name)));
    if (!l) return;
    if (typeof v === "number") gl.uniform1f(l, v);
    else if (v.length === 2) gl.uniform2f(l, v[0], v[1]);
    else if (v.length === 3) gl.uniform3f(l, v[0], v[1], v[2]);
    else gl.uniform4f(l, v[0], v[1], v[2], v[3]);
  };

  const draw = () => {
    if (!gl) return;
    const f = read();
    set("u_res", [cv.width, cv.height]);
    set("u_t", clock);
    set("u_ptr", [p.x, p.y, p.on]);
    set("u_vel", [p.vx, p.vy]);
    set("u_dpr", cv.width / Math.max(1, el.clientWidth));
    for (const k in f.uniforms) set(k, f.uniforms[k]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    cv.dataset.on = "1";
  };

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (now - last < 31) return; // 30 frames a second is plenty for a background
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    clock += dt * read().speed;
    const e = 1 - Math.exp(-dt * 7);
    const x0 = p.x;
    const y0 = p.y;
    p.x += (p.tx - p.x) * e;
    p.y += (p.ty - p.y) * e;
    p.vx += ((p.x - x0) / dt - p.vx) * e;
    p.vy += ((p.y - y0) / dt - p.vy) * e;
    p.on += (p.onT - p.on) * (1 - Math.exp(-dt * (p.onT > p.on ? 6 : 2.2)));
    draw();
  };

  const size = () => {
    const d = Math.min(1.5, window.devicePixelRatio || 1);
    const w = Math.max(1, Math.round(el.clientWidth * d));
    const h = Math.max(1, Math.round(el.clientHeight * d));
    if (cv.width !== w || cv.height !== h) {
      cv.width = w;
      cv.height = h;
    }
    gl?.viewport(0, 0, w, h);
    if (!raf) draw();
  };

  // Run only when it can be seen; with reduced motion, draw on demand.
  const sync = () => {
    if (seen && !gl && !refused) {
      const ok = build();
      if (ok) size();
      else {
        if (ok === false) refused = true; // the CSS gradient stays
        gl = null;
      }
    }
    const go = seen && !document.hidden && !motion.matches && !!gl;
    if (go && !raf) {
      last = performance.now() - 34;
      raf = requestAnimationFrame(frame);
    } else if (!go && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
    if (!raf) draw();
  };

  const aim = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    p.tx = (e.clientX - r.left) / Math.max(1, r.width);
    p.ty = 1 - (e.clientY - r.top) / Math.max(1, r.height);
    if (p.on < 0.02 || !raf) {
      p.x = p.tx; // arrive where the pointer is, not from the middle
      p.y = p.ty;
    }
    p.onT = 1;
    if (!raf) {
      p.on = 1;
      draw();
    }
  };
  const away = () => {
    p.onT = 0;
    if (!raf) {
      p.on = 0;
      draw();
    }
  };
  const up = (e: PointerEvent) => e.pointerType === "touch" && away();
  const lost = (e: Event) => {
    e.preventDefault();
    cancelAnimationFrame(raf);
    raf = 0;
    gl = null;
    delete cv.dataset.on;
  };
  const back = () => sync();

  const ro = new ResizeObserver(size);
  ro.observe(el);
  const io = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    sync();
  });
  io.observe(el);
  motion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  el.addEventListener("pointermove", aim);
  el.addEventListener("pointerdown", aim);
  el.addEventListener("pointerup", up);
  el.addEventListener("pointerleave", away);
  el.addEventListener("pointercancel", away);
  cv.addEventListener("webglcontextlost", lost);
  cv.addEventListener("webglcontextrestored", back);

  return {
    /** Repaint once (a prop changed while it is holding still). */
    redraw: () => {
      if (!raf) draw();
    },
    stop: () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      el.removeEventListener("pointermove", aim);
      el.removeEventListener("pointerdown", aim);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointerleave", away);
      el.removeEventListener("pointercancel", away);
      cv.removeEventListener("webglcontextlost", lost);
      cv.removeEventListener("webglcontextrestored", back);
      if (gl) {
        gl.deleteBuffer(buf);
        gl.deleteProgram(prog);
        // Hand the context back now, not at garbage collection. (Accepting
        // the loss is what lets a later mount on this element restore it.)
        cv.addEventListener("webglcontextlost", (e) => e.preventDefault(), { once: true });
        const ext = gl.getExtension("WEBGL_lose_context");
        if (ext) {
          released.set(cv, ext);
          ext.loseContext();
        }
        gl = null;
        delete cv.dataset.on;
      }
    },
  };
}

/** "#1fb89a" → [r, g, b] in 0…1. Anything unreadable becomes the fallback. */
function rgb(hex: string, fallback: string): [number, number, number] {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim()) ?? /^#?([0-9a-f]{6})$/i.exec(fallback);
  let s = m ? m[1] : "ffffff";
  if (s.length === 3) s = s.replace(/./g, "$&$&");
  const n = parseInt(s, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

const css = `
.wp {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 120px;
  overflow: hidden;
  isolation: isolate;
  background: var(--wp-still);
}
.wp-canvas {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  display: block;
  opacity: 0;
  transition: opacity .5s ease;
}
.wp-canvas[data-on="1"] { opacity: 1; }
.wp-over { position: relative; z-index: 1; width: 100%; height: 100%; }
@media (prefers-reduced-motion: reduce) { .wp-canvas { transition: none; } }
`;

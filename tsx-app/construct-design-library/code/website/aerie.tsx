"use client";
// Construct Design · aerie. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=aerie

/**
 * AERIE · website hero
 *
 * The first screen of Aerie, a game set in a monastery kingdom built on
 * floating rock above the clouds. The picture is one painted plate (white
 * stone, terracotta roofs, copper domes, long silk banners, waterfalls
 * falling into the cloud sea) and the camera never stops flying into it.
 *
 * The flight is made in code, not video. The plate is drawn in WebGL and
 * re-projected through its depth map as a true dolly: every pixel is pushed
 * away from the vanishing point in proportion to how near it is, so the bell
 * towers at the edges grow and slide past the lens while the great hall hardly
 * moves. When one push-in has run its course the next one, already moving,
 * is wiped in behind a bank of cloud, so the flight has no reset. On top:
 * floating islets that come out of the haze, grow and pass the lens, cloud
 * streaming outward from the vanishing point, god rays breathing from the low
 * sun, water running down the falls, a small flock of birds, film grain.
 *
 * The pointer steers: the view leans toward it by depth (near things move
 * most) and the copy moves the other way a little. The button sounds a horn
 * (synthesized) and the flight surges, then eases back.
 *
 * One file, React only. The typeface comes from Google Fonts (in the CSS).
 *
 *   <Aerie />
 *   <Aerie accent="#2fd6c3" speed={1.4} cta="Play the demo" />
 *
 * Props
 *   brand     the wordmark                               "Aerie"
 *   cta       the button                                 "Enter the world"
 *   accent    wordmark, button, the evidence dot         "#ffc23d"
 *   speed     flight speed (1 = as shown)                1
 *   plate     the painting                               "/design/websites/aerie/plate.webp"
 *   depth     its depth map (R near, G waterfalls)       "/design/websites/aerie/depth.webp"
 *   near      the two islets, cut out, side by side      "/design/websites/aerie/near.webp"
 *   sound     the horn on the button                     true
 *   onCta     called when the button is pressed
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Responsive by container query: on a phone the plate is re-framed on
 * the bridge and the hall and the copy stacks at the bottom. One WebGL
 * context, pixel ratio capped at 2 (and lowered by itself on a slow machine),
 * paused off screen and in a hidden tab. Without WebGL, and under reduced
 * motion, the painting is shown still and finished.
 * Keyboard: the button is a real button (Enter/Space).
 * Sound: silent when `sound` is false and when <html data-cd-mute="1">. The
 * AudioContext is created on the first press.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  brand?: string;
  cta?: string;
  accent?: string;
  speed?: number;
  plate?: string;
  depth?: string;
  near?: string;
  sound?: boolean;
  onCta?: () => void;
};

/* The plate is 3:2. VP is where the bridge runs to (the door of the hall). */
const IA = 1.5;
const VP: [number, number] = [0.508, 0.462];
const SUN: [number, number] = [-0.04, 0.2];
/* One push-in lasts CYCLE seconds; the last WIPE seconds of it the next one is wiped in. */
const CYCLE = 10;
const WIPE = 2;
const AMAX = 0.66; // how far one push-in travels (the nearest things grow about 2.5×)
const RATE = AMAX / (CYCLE + WIPE);
/* The islets that pass the lens. half: which half of near.webp. lane: where they
   pass, from the vanishing point, in plate heights at distance 1. */
const ISLETS = [
  { half: 0, lane: [-0.55, -0.06], off: 0.08, size: 0.6 },
  { half: 1, lane: [0.62, 0.05], off: 0.36, size: 0.5 },
  { half: 0, lane: [-0.36, -0.46], off: 0.62, size: 0.44 },
] as const;
const ISLET_PERIOD = 15;
const Z_FAR = 6;
const Z_NEAR = 0.24;

const VERT = `attribute vec2 aPos;void main(){gl_Position=vec4(aPos,0.,1.);}`;
/* One pass. warp(): for this pixel, walk from the nearest depth to the farthest
   and stop at the first source pixel that would land here (so near things
   correctly cover far ones as they grow), then halve the gap four times and
   keep to the far side of it, so what a moving tower uncovers is filled with
   sky, never with a smear of the tower. */
const FRAG = `precision highp float;
uniform sampler2D uPlate;uniform sampler2D uDepth;uniform sampler2D uNear;
uniform vec2 uRes;uniform vec4 uRect;uniform vec2 uVp;uniform vec2 uLean;uniform vec2 uA;uniform vec2 uSunP;
uniform float uX;uniform float uT;uniform float uW;uniform float uSun;uniform float uBoost;
uniform vec4 uSa[3];uniform vec4 uSb[3];uniform vec3 uBird;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.54+vn(p*2.03+7.1)*.3+vn(p*4.1+3.3)*.16;}
float Dn(vec2 s){return .05+.95*texture2D(uDepth,s).r;}
vec2 warp(vec2 uv,float a){
  vec2 B=uv-uLean*.3;
  vec2 G=(uv-uVp)*a-uLean;
  float cp=1.;float c=1.;float f=0.;
  for(int i=1;i<=18;i++){
    c=1.-float(i)/18.;
    f=Dn(B-G*c)-c;
    if(f>=0.)break;
    cp=c;
  }
  for(int i=0;i<4;i++){
    float m=(cp+c)*.5;
    if(Dn(B-G*m)-m>=0.)c=m;else cp=m;
  }
  float fl=Dn(B-G*c)-c;float fh=Dn(B-G*cp)-cp;
  float t=(fl-fh)>.04?1.:clamp(fl/max(fl-fh,1e-5),0.,1.);
  return B-G*mix(c,cp,t);
}
vec3 scene(vec2 uv,float a){
  vec2 s=warp(uv,a);
  vec3 c=texture2D(uPlate,s).rgb;
  float m=texture2D(uDepth,s).g;
  float fl=vn(vec2(s.x*820.,s.y*46.-uT*2.4))*.6+vn(vec2(s.x*1700.,s.y*90.-uT*3.7))*.4;
  c+=m*(fl-.46)*.42;
  return c;
}
float seg(vec2 p,vec2 b){float h=clamp(dot(p,b)/dot(b,b),0.,1.);return length(p-b*h);}
void main(){
  vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);
  vec2 uv=(p-uRect.xy)/uRect.zw;
  vec2 q=(uv-uVp)*vec2(1.5,1.);
  float r=length(q);
  float ph=fract(uW);float ph2=fract(uW+.5);
  float n1=fbm(q*5.2*exp2(-ph*2.)+vec2(3.1,7.7));
  float n2=fbm(q*5.2*exp2(-ph2*2.)+vec2(17.3,1.9));
  float n=mix(n2,n1,1.-abs(2.*ph-1.));
  vec3 c=scene(uv,uA.x);
  float wv=0.;
  if(uX>0.){
    float w=smoothstep(n-.3,n+.3,uX*1.6-.3);
    c=mix(c,scene(uv,uA.y),w);
    wv=1.-abs(2.*w-1.);
  }
  for(int i=0;i<3;i++){
    vec4 A=uSa[i];vec4 S=uSb[i];
    vec2 l=(p-A.xy)/A.z;
    vec2 su=clamp(vec2(l.x/.75+.5,l.y+.5),0.,1.);
    vec4 t=texture2D(uNear,vec2(S.x+su.x*.5,su.y));
    t.rgb=mix(t.rgb,vec3(.97,.77,.57),S.y);
    c=mix(c,t.rgb,t.a*A.w);
  }
  vec2 v=(uv-uSunP)*vec2(1.5,1.);
  float rs=length(v);float an=atan(v.y,v.x);
  float rays=vn(vec2(an*9.+uT*.05,1.3))*.6+vn(vec2(an*23.-uT*.08,5.7))*.4;
  rays=smoothstep(.38,.86,rays);
  float fall=exp(-rs*1.5)*smoothstep(.03,.3,rs);
  c=1.-(1.-c)*(1.-vec3(1.,.8,.52)*(rays*fall*.78+exp(-rs*2.6)*.3)*uSun);
  vec2 bq=(p-uBird.xy)/uBird.z;
  if(abs(bq.x)<6.5&&abs(bq.y)<4.5){
    float dm=9.;
    for(int i=0;i<7;i++){
      float k=float(i)-3.;
      vec2 o=vec2(-abs(k)*1.45+hash(vec2(k,1.))*.6,k*1.05+hash(vec2(k,2.))*.5);
      float tip=-.07-.26*sin(uT*6.4+k*1.9);
      vec2 b=bq-o;b.x=abs(b.x);
      dm=min(dm,seg(b,vec2(.5,tip)));
    }
    c=mix(c,vec3(.17,.13,.16),smoothstep(.1,.045,dm)*.82);
  }
  float edge=smoothstep(.2,.66,r)+smoothstep(.6,1.,uv.y)*.3;
  float dens=smoothstep(.47,.76,n)*edge*(.56+.4*uBoost);
  dens=max(dens,wv*.74*smoothstep(.1,.5,n+.25))+sin(3.14159*uX)*.12*smoothstep(.3,.7,n);
  vec3 cc=mix(vec3(.86,.86,.95),vec3(1.,.93,.8),smoothstep(1.1,.2,uv.x*.7+uv.y*.6))*(.93+.14*n);
  c=mix(c,cc,clamp(dens,0.,.78));
  c*=1.-.16*smoothstep(.55,1.15,length((p/uRes-.5)*vec2(1.,.8))*1.6);
  c+=(hash(p+fract(uT*7.13)*61.)-.5)*.034;
  gl_FragColor=vec4(c,1.);
}`;

type Rect = { l: number; t: number; w: number; h: number };
function cover(W: number, H: number): Rect {
  const w = Math.max(W, H * IA) * 1.05;
  const h = w / IA;
  const fy = W < H ? 0.5 : 0.445;
  const l = Math.min(0, Math.max(W - w, W / 2 - w * VP[0]));
  const t = Math.min(0, Math.max(H - h, H / 2 - h * fy));
  return { l, t, w, h };
}
const loadImg = (src: string) =>
  new Promise<HTMLImageElement>((res, rej) => {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.decoding = "async";
    im.onload = () => res(im);
    im.onerror = rej;
    im.src = src;
  });
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/* The horn: three soft voices a fifth and an octave apart through a low-pass
   that opens, with a breath of wind under it. Made in the browser. */
function useHorn(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(() => {
    if (!on || typeof window === "undefined") return;
    if (document.documentElement.dataset.cdMute === "1") return;
    try {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const a = (ctx.current ??= new AC());
      if (a.state === "suspended") void a.resume();
      const t = a.currentTime;
      const out = a.createGain();
      out.gain.setValueAtTime(0.0001, t);
      out.gain.exponentialRampToValueAtTime(0.11, t + 0.14);
      out.gain.setValueAtTime(0.11, t + 0.55);
      out.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
      out.connect(a.destination);
      const lp = a.createBiquadFilter();
      lp.type = "lowpass";
      lp.Q.value = 0.8;
      lp.frequency.setValueAtTime(320, t);
      lp.frequency.exponentialRampToValueAtTime(1150, t + 0.3);
      lp.frequency.exponentialRampToValueAtTime(420, t + 1.4);
      lp.connect(out);
      [146.83, 220, 293.66].forEach((f, i) => {
        const o = a.createOscillator();
        o.type = i === 2 ? "triangle" : "sawtooth";
        o.frequency.setValueAtTime(f * 0.985, t);
        o.frequency.exponentialRampToValueAtTime(f, t + 0.16);
        o.detune.value = i * 4 - 4;
        const g = a.createGain();
        g.gain.value = i === 0 ? 0.5 : i === 1 ? 0.32 : 0.2;
        o.connect(g);
        g.connect(lp);
        o.start(t);
        o.stop(t + 1.55);
      });
      const len = Math.floor(a.sampleRate * 1.4);
      const buf = a.createBuffer(1, len, a.sampleRate);
      const d = buf.getChannelData(0);
      let s = 9973;
      for (let i = 0; i < len; i++) {
        s = (s * 16807) % 2147483647;
        d[i] = (s / 2147483647) * 2 - 1;
      }
      const nz = a.createBufferSource();
      nz.buffer = buf;
      const bp = a.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.value = 0.9;
      bp.frequency.setValueAtTime(260, t);
      bp.frequency.exponentialRampToValueAtTime(1500, t + 0.6);
      bp.frequency.exponentialRampToValueAtTime(380, t + 1.4);
      const ng = a.createGain();
      ng.gain.setValueAtTime(0.0001, t);
      ng.gain.exponentialRampToValueAtTime(0.05, t + 0.5);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
      nz.connect(bp);
      bp.connect(ng);
      ng.connect(a.destination);
      nz.start(t);
      nz.stop(t + 1.4);
    } catch {
      /* no sound is fine */
    }
  }, [on]);
}

export default function Aerie({
  brand = "Aerie",
  cta = "Enter the world",
  accent = "#ffc23d",
  speed = 1,
  plate = "/design/websites/aerie/plate.webp",
  depth = "/design/websites/aerie/depth.webp",
  near = "/design/websites/aerie/near.webp",
  sound = true,
  onCta,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const speedRef = useRef(speed);
  speedRef.current = speed;
  const surge = useRef(-1); // seconds since the button was pressed, -1 = idle
  const [live, setLive] = useState(false);
  const horn = useHorn(sound);

  useEffect(() => {
    const el = root.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const opts: WebGLContextAttributes = { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "high-performance" };
    const gl2 = cv.getContext("webgl2", opts) as WebGL2RenderingContext | null;
    const gl = (gl2 ?? cv.getContext("webgl", opts)) as WebGLRenderingContext | null;
    if (!gl) return;
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const u = {
      res: U("uRes"), rect: U("uRect"), vp: U("uVp"), lean: U("uLean"), a: U("uA"), sunP: U("uSunP"), x: U("uX"), t: U("uT"),
      w: U("uW"), sun: U("uSun"), boost: U("uBoost"), sa: U("uSa[0]"), sb: U("uSb[0]"), bird: U("uBird"),
    };
    gl.uniform1i(U("uPlate"), 0);
    gl.uniform1i(U("uDepth"), 1);
    gl.uniform1i(U("uNear"), 2);
    gl.uniform2f(u.sunP, SUN[0], SUN[1]);

    let dead = false;
    let ready = false;
    let raf = 0;
    let seen = true;
    let W = 1, H = 1, rect: Rect = { l: 0, t: 0, w: 1, h: 1 };
    let quality = 1; // lowered by itself when frames run long
    let slow = 0;
    const tex = (unit: number, im: HTMLImageElement, mip: boolean) => {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      if (mip && gl2) {
        gl2.generateMipmap(gl2.TEXTURE_2D);
        gl2.texParameteri(gl2.TEXTURE_2D, gl2.TEXTURE_MIN_FILTER, gl2.LINEAR_MIPMAP_LINEAR);
        gl2.texParameterf(gl2.TEXTURE_2D, gl2.TEXTURE_MAX_LOD, 3);
      } else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    };

    const size = () => {
      W = el.clientWidth || 1;
      H = el.clientHeight || 1;
      rect = cover(W, H);
      /* in the gallery the stage is scaled down: draw only the pixels that are shown */
      const shown = Math.min(1, Math.max(0.3, el.getBoundingClientRect().width / W || 1));
      let pr = Math.min(window.devicePixelRatio || 1, 2) * shown * quality;
      pr = Math.min(pr, 2400 / W, Math.sqrt(3.6e6 / (W * H)));
      const cw = Math.max(2, Math.round(W * pr));
      const ch = Math.max(2, Math.round(H * pr));
      if (cv.width !== cw || cv.height !== ch) {
        cv.width = cw;
        cv.height = ch;
      }
      gl.viewport(0, 0, cw, ch);
    };

    /* clocks: fly is the flight (it runs faster during a surge), tm is plain time */
    let fly = 2.2;
    let tm = 0;
    let last = 0;
    const lean = { x: 0, y: 0, tx: 0, ty: 0, on: false };
    const sa = new Float32Array(12);
    const sb = new Float32Array(12);
    const order = [0, 1, 2];
    const zs = [0, 0, 0];

    const draw = () => {
      const k = cv.width / W;
      gl.uniform2f(u.res, cv.width, cv.height);
      gl.uniform4f(u.rect, rect.l * k, rect.t * k, rect.w * k, rect.h * k);
      const lx = lean.x * 0.02;
      const ly = lean.y * 0.013;
      gl.uniform2f(u.lean, lx, ly);
      gl.uniform2f(u.vp, VP[0] + lx * 1.4, VP[1] + ly * 1.4);
      const ph = ((fly % CYCLE) + CYCLE) % CYCLE;
      const into = ph - (CYCLE - WIPE);
      gl.uniform2f(u.a, RATE * (ph + WIPE), RATE * Math.max(0, into));
      gl.uniform1f(u.x, into > 0 ? into / WIPE : 0);
      gl.uniform1f(u.t, tm);
      gl.uniform1f(u.w, fly * 0.3);
      gl.uniform1f(u.sun, 0.82 + 0.18 * Math.sin(tm * 0.42));
      const sg = surge.current >= 0 ? Math.sin(Math.PI * Math.min(1, surge.current / 2.4)) ** 2 : 0;
      gl.uniform1f(u.boost, sg);
      /* islets, far ones first */
      const vx = (rect.l + (VP[0] + lx * 1.4) * rect.w) * k;
      const vy = (rect.t + (VP[1] + ly * 1.4) * rect.h) * k;
      const unit = rect.h * 0.8 * k;
      for (let i = 0; i < 3; i++) {
        const psi = (((fly / ISLET_PERIOD + ISLETS[i].off) % 1) + 1) % 1;
        zs[i] = Z_FAR - (Z_FAR - Z_NEAR) * psi;
      }
      order.sort((a, b) => zs[b] - zs[a]);
      for (let j = 0; j < 3; j++) {
        const i = order[j];
        const s = ISLETS[i];
        const z = zs[i];
        const psi = (Z_FAR - z) / (Z_FAR - Z_NEAR);
        const nearness = Math.min(2.4, 1 / z);
        sa[j * 4] = vx + (s.lane[0] * unit) / z - lx * rect.w * k * nearness * 1.1;
        sa[j * 4 + 1] = vy + (s.lane[1] * unit) / z - ly * rect.h * k * nearness * 1.1;
        sa[j * 4 + 2] = (s.size * unit) / z;
        sa[j * 4 + 3] = smooth(0, 0.07, psi) * (1 - smooth(0.955, 1, psi));
        sb[j * 4] = s.half * 0.5;
        sb[j * 4 + 1] = Math.min(0.4, Math.max(0, (z - 1.3) / 4) * 0.5);
      }
      gl.uniform4fv(u.sa, sa);
      gl.uniform4fv(u.sb, sb);
      /* the flock crosses left to right, climbing a little, every 26 s */
      const bp = (tm / 26 + 0.38) % 1;
      const bs = Math.min(15, Math.max(6, W * 0.0085)) * k;
      gl.uniform3f(u.bird, (-0.1 + 1.2 * bp) * cv.width, (0.37 - 0.09 * bp) * cv.height, bs);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const frame = (now: number) => {
      raf = 0;
      if (dead || !ready) return;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      /* a slow machine: draw fewer pixels rather than drop frames */
      if (last && now - last > 24) {
        if (++slow > 45 && quality > 0.5) {
          quality *= 0.8;
          slow = 0;
          size();
        }
      } else if (slow > 0) slow -= 0.5;
      last = now;
      tm += dt;
      let rate = 1;
      if (surge.current >= 0) {
        surge.current += dt;
        rate += 2.6 * Math.sin(Math.PI * Math.min(1, surge.current / 2.4)) ** 2;
        if (surge.current >= 2.4) surge.current = -1;
      }
      fly += dt * rate * speedRef.current;
      /* with no pointer the view sways very slowly by itself */
      const tx = lean.on ? lean.tx : Math.sin(tm * 0.27) * 0.3;
      const ty = lean.on ? lean.ty : Math.sin(tm * 0.19 + 1) * 0.22;
      const e = 1 - Math.exp(-dt * 3.2);
      lean.x += (tx - lean.x) * e;
      lean.y += (ty - lean.y) * e;
      if (copy.current) copy.current.style.transform = `translate3d(${(-lean.x * 9).toFixed(2)}px,${(-lean.y * 6).toFixed(2)}px,0)`;
      draw();
      if (seen && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (dead || !ready || still) return;
      if (!raf && seen && !document.hidden) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    const ro = new ResizeObserver(() => {
      size();
      if (ready && (still || !raf)) draw();
    });
    ro.observe(el);
    const io = new IntersectionObserver(([en]) => {
      seen = en.isIntersecting;
      kick();
    });
    io.observe(el);
    const vis = () => kick();
    document.addEventListener("visibilitychange", vis);
    const move = (ev: PointerEvent) => {
      if (ev.pointerType === "touch") return;
      const b = el.getBoundingClientRect();
      lean.tx = Math.max(-1, Math.min(1, ((ev.clientX - b.left) / b.width) * 2 - 1));
      lean.ty = Math.max(-1, Math.min(1, ((ev.clientY - b.top) / b.height) * 2 - 1));
      lean.on = true;
    };
    const out = () => {
      lean.on = false;
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", out);
    const lost = (ev: Event) => {
      ev.preventDefault();
      ready = false;
      setLive(false);
    };
    cv.addEventListener("webglcontextlost", lost);

    Promise.all([loadImg(plate), loadImg(depth), loadImg(near)])
      .then(([a, b, c]) => {
        if (dead) return;
        tex(0, a, true);
        tex(1, b, false);
        tex(2, c, true);
        ready = true;
        size();
        draw();
        setLive(true);
        kick();
      })
      .catch(() => {});

    return () => {
      dead = true;
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", out);
      cv.removeEventListener("webglcontextlost", lost);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [plate, depth, near]);

  const press = () => {
    horn();
    if (surge.current < 0) surge.current = 0;
    onCta?.();
  };

  return (
    <div ref={root} className="aer-root" style={{ "--aer-accent": accent } as CSSProperties}>
      <style>{css}</style>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="aer-plate" src={plate} alt="A monastery city on floating rock above the clouds at golden hour, a long stone bridge leading to a domed hall" draggable={false} />
      <canvas ref={canvas} className="aer-gl" data-on={live ? "1" : "0"} aria-hidden="true" />
      <div className="aer-shade" aria-hidden="true" />
      <header className="aer-nav">
        <a className="aer-brand" href="#" onClick={(e) => e.preventDefault()}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M12 2.5 3 20.5h4.2L12 10.2l4.8 10.3H21L12 2.5Z" fill="currentColor" />
            <path d="M8.2 21.5h7.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          {brand}
        </a>
        <nav className="aer-links" aria-label="Main">
          {["World", "Story", "Heroes", "Media"].map((l) => (
            <a key={l} href="#" onClick={(e) => e.preventDefault()}>
              {l}
            </a>
          ))}
        </nav>
        <button type="button" className="aer-menu" aria-label="Menu">
          <span />
          <span />
        </button>
      </header>
      <div ref={copy} className="aer-copy">
        <div className="aer-left">
          <p className="aer-fact">
            <i aria-hidden="true" />
            Chapter one <b aria-hidden="true">·</b> out 12 March
          </p>
          <h1 className="aer-h">
            <span>A kingdom</span>
            <span>above the</span>
            <span>weather</span>
          </h1>
        </div>
        <div className="aer-right">
          <p className="aer-p">Fly the sky roads of Aerie, a kingdom of bell towers on drifting rock. Ring the bells, ride the wind, hold the bridges.</p>
          <button type="button" className="aer-cta" onClick={press}>
            {cta}
            <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true">
              <path d="M2.5 9.5 9.5 2.5M4 2.5h5.5V8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..900&display=swap');
.aer-root{container-type:inline-size;width:100%;height:var(--design-h,100svh);min-height:640px;position:relative;overflow:hidden;isolation:isolate;
  background:#1b2440;color:#fff;font-family:"Archivo","Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased;--aer-accent:#ffc23d}
.aer-plate,.aer-gl{position:absolute;inset:0;width:100%;height:100%;display:block;user-select:none;-webkit-user-drag:none}
.aer-plate{object-fit:cover;object-position:51% 30%}
.aer-gl{visibility:hidden}
.aer-gl[data-on="1"]{visibility:visible}
.aer-shade{position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(180deg,rgba(14,18,40,.42) 0%,rgba(14,18,40,0) 17%),
  linear-gradient(180deg,rgba(13,17,36,0) 44%,rgba(13,17,36,.5) 72%,rgba(11,14,30,.86) 100%)}
.aer-nav{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;justify-content:space-between;padding:2.2cqi 2.6cqi 0}
.aer-brand{display:inline-flex;align-items:center;gap:.55em;color:var(--aer-accent);text-decoration:none;font-weight:800;font-stretch:118%;font-size:15px;letter-spacing:.2em;text-transform:uppercase;text-shadow:0 1px 14px rgba(10,14,34,.5)}
.aer-brand svg{flex:none;margin-top:-2px;filter:drop-shadow(0 1px 6px rgba(10,14,34,.45))}
.aer-links{display:flex;gap:2.5cqi}
.aer-links a{color:#fff;text-decoration:none;font-size:14px;font-weight:500;letter-spacing:.01em;opacity:.94;text-shadow:0 1px 14px rgba(10,14,34,.6);transition:opacity .2s ease}
.aer-links a:hover{opacity:.7}
.aer-menu{display:none;width:44px;height:44px;margin-right:-10px;border:0;background:none;padding:0;cursor:pointer;flex-direction:column;align-items:center;justify-content:center;gap:6px}
.aer-menu span{display:block;width:22px;height:2px;background:#fff;border-radius:2px}
.aer-copy{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:flex-end;justify-content:space-between;gap:4cqi;padding:0 2.6cqi 3.1cqi;will-change:transform}
.aer-fact{margin:0 0 1.5cqi;display:flex;align-items:center;gap:.7em;font-size:12.5px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.92)}
.aer-fact i{width:7px;height:7px;border-radius:50%;background:var(--aer-accent);box-shadow:0 0 0 4px color-mix(in srgb,var(--aer-accent) 26%,transparent)}
.aer-fact b{font-weight:600;opacity:.6}
.aer-h{margin:0;font-weight:800;font-stretch:112%;font-size:clamp(42px,5.75cqi,104px);line-height:.9;letter-spacing:-.022em;text-transform:uppercase;text-shadow:0 2px 40px rgba(9,12,30,.35)}
.aer-h span{display:block;white-space:nowrap}
.aer-right{flex:none;width:min(31cqi,430px);padding-bottom:.4cqi}
.aer-p{margin:0 0 1.5cqi;font-size:clamp(14px,1.08cqi,17px);line-height:1.5;font-weight:450;color:rgba(255,255,255,.9);text-wrap:pretty;text-shadow:0 1px 16px rgba(9,12,30,.5)}
.aer-cta{display:inline-flex;align-items:center;gap:.9em;height:44px;padding:0 20px 0 22px;border:0;border-radius:3px;background:var(--aer-accent);color:#17120a;font:inherit;font-weight:800;font-stretch:108%;font-size:12.5px;letter-spacing:.15em;text-transform:uppercase;cursor:pointer;
  box-shadow:0 10px 30px -10px color-mix(in srgb,var(--aer-accent) 70%,transparent),inset 0 1px 0 rgba(255,255,255,.35);transition:transform .18s cubic-bezier(.2,.7,.2,1),filter .18s ease}
.aer-cta svg{transition:transform .22s cubic-bezier(.2,.7,.2,1)}
.aer-cta:hover{filter:brightness(1.07)}
.aer-cta:hover svg{transform:translate(2px,-2px)}
.aer-cta:active{transform:translateY(1px) scale(.985)}
.aer-cta:focus-visible,.aer-brand:focus-visible,.aer-links a:focus-visible,.aer-menu:focus-visible{outline:2px solid #fff;outline-offset:3px}
@container (max-width:900px){
  .aer-right{width:38cqi}
  .aer-h{font-size:clamp(38px,6.4cqi,64px)}
}
@container (max-width:640px){
  .aer-nav{padding:18px 20px 0}
  .aer-links{display:none}
  .aer-menu{display:flex}
  .aer-shade{background:linear-gradient(180deg,rgba(14,18,40,.4) 0%,rgba(14,18,40,0) 14%),
    linear-gradient(180deg,rgba(13,17,36,0) 40%,rgba(13,17,36,.62) 62%,rgba(11,14,30,.93) 100%)}
  .aer-copy{flex-direction:column;align-items:stretch;gap:16px;padding:0 20px 26px}
  .aer-fact{margin-bottom:12px;font-size:11.5px}
  .aer-h{font-size:clamp(40px,12.6cqi,58px)}
  .aer-right{width:auto;padding:0}
  .aer-p{margin-bottom:18px;font-size:15px}
  .aer-cta{width:100%;height:52px;justify-content:center;font-size:13px}
}
@media (prefers-reduced-motion:reduce){
  .aer-cta,.aer-cta svg{transition:none}
}
`;

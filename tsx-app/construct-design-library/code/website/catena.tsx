"use client";
// Construct Design · catena. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=catena

/**
 * CATENA · website (a hero and a short scroll)
 *
 * A phone app for swapping and holding digital assets; catena is Italian for
 * chain. Black page, one orange, a clean geometric sans.
 *
 * The hero's object is a chain: a run of large glass links sweeps over the
 * headline in a wide arc. It is real 3D, raymarched in a fragment shader (raw
 * WebGL, no library): each link is a rounded oval of tinted glass, its rims
 * iridescent (orange where the chain enters, through red and magenta to deep
 * blue where it leaves), its edges dark as glass edges are, a soft studio
 * reflected along every tube, the far wall and the links behind seen through.
 * It hangs clear of the paragraph and button at the top left at every angle. The chain turns slowly
 * about its own axis as one object, every link a quarter turn from its
 * neighbour, as a real chain hangs. A white-hot glare travels along it, link
 * to link: the rims flare as it passes, a bloom and a thin streak fall on the
 * black, the headline catches the light when it crosses overhead. The pointer
 * leans the chain by depth and pulls the glare to itself.
 *
 * Then the page goes on: /01 a phone drawn in code whose swap flips itself;
 * four numbered cards are strung on one line that leaves the phone, and every
 * swap sends a pulse along it that lights each card's number as it passes;
 * /02 four outlined pebbles that settle against each other, each a promise;
 * /03 three glowing blocks that grow with their figures; /04 a ring with icons
 * riding it (drag it), four small cards and a bar that shows the split on a
 * real balance, the closing line and the footer.
 *
 * In a box it scrolls inside itself and shows itself: the hero plays, the page
 * glides to each section and returns to the top (`tour`). Any wheel, touch,
 * press or key stops the tour for 8 s. For a real page pass `flow`: the box
 * opens (height auto, the document scrolls), the hero is one screen tall, the
 * tour is off and the sections watch the viewport.
 *
 * One file, React only. Typefaces (Red Hat Display, Manrope) from Google Fonts.
 *
 *   <Catena />
 *   <Catena flow accent="#c8f31d" onCta={(which) => router.push("/" + which)} />
 *
 * Props
 *   brand      the name                                          "Catena"
 *   headline   the two centred lines                             ["Swap in one tap.", "Hold it yourself."]
 *   lead       the small paragraph, top left                     "Swap, send and hold twelve assets…"
 *   wallets    the figure in the white chip, in thousands        312
 *   accent     the one colour of the page (buttons, blocks, ring) "#ff7a1a"
 *   pace       how fast the chain turns and the glare travels    1
 *   autoplay   the glare travels by itself                       true
 *   tour       the page scrolls itself when nobody touches it    true
 *   flow       a real page instead of a box (see above)          false
 *   sound      a tiny tick on the swap, the pebbles and the ring true
 *   still, stillPhone   the hero before WebGL draws, and without it
 *   thumbs     the three small pictures in the hero's right rail
 *   pair       the small picture bottom right, and in the closing
 *   onCta      called with "app" | "download" | "terms" | "how"
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Under 700px of width every section is recomposed in one column.
 * Keyboard: everything pressable is a real button; the pebbles take the arrow
 * keys, the ring is a slider (arrows, Home, End).
 * Everything pauses off screen and in a hidden tab.
 * Reduced motion: one finished frame (the chain lit from above), no tour,
 * every section in its final state.
 * Without WebGL the hero is the still picture, which is a finished hero.
 * The sounds are silent before a first gesture and under html[data-cd-mute="1"].
 */

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent, type RefObject } from "react";

type Cta = "app" | "download" | "terms" | "how";
type Props = {
  brand?: string;
  headline?: [string, string];
  lead?: string;
  wallets?: number;
  accent?: string;
  pace?: number;
  autoplay?: boolean;
  tour?: boolean;
  flow?: boolean;
  sound?: boolean;
  still?: string;
  stillPhone?: string;
  thumbs?: [string, string, string];
  pair?: string;
  onCta?: (which: Cta) => void;
};

/* ------------------------------------------------------------------ the chain */
const NL = 7; // links in the shader; three to five are in the frame
const LE = 0.29, R1 = 0.24, R2 = 0.09; // a link: half its straight run, its bend, its tube (half the frame's height = 1)
const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAG = `precision highp float;
uniform vec2 uRes;uniform float uS;
uniform vec3 uC[7];uniform mat3 uM[7];
uniform vec3 uArc;uniform vec2 uSpan;
uniform vec3 uG;uniform float uGI,uGU;
const float LE=.29,R1=.24,R2=.09;
vec3 pal(float u){
  u=clamp(u,0.,1.);
  vec3 a=vec3(1.,.56,.05),b=vec3(1.,.27,.04),c=vec3(1.,.10,.42),d=vec3(.62,.13,.98),e=vec3(.05,.28,1.);
  return u<.3?mix(a,b,u/.3):u<.5?mix(b,c,(u-.3)/.2):u<.7?mix(c,d,(u-.5)/.2):mix(d,e,clamp((u-.7)/.24,0.,1.));
}
float act[7];
float link(vec3 p){
  vec3 q=vec3(p.x,max(abs(p.y)-LE*uS,0.),p.z);
  return length(vec2(length(q.xy)-R1*uS,q.z))-R2*uS;
}
float map(vec3 p){
  float d=1e3;
  for(int i=0;i<7;i++){if(act[i]>.5){d=min(d,link(uM[i]*(p-uC[i])));}}
  return d;
}
vec3 nrm(vec3 p){vec2 e=vec2(1.,-1.)*.0011;return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
float along(vec2 p){return clamp((atan(p.x-uArc.x,p.y-uArc.y)-uSpan.x)/(uSpan.y-uSpan.x),0.,1.);}
// a dark studio in broad, soft shapes: a long box overhead, a strip to the left, a glow from the floor
vec3 env(vec3 r,float u){
  float box=smoothstep(.38,.86,r.y)*smoothstep(1.05,.15,abs(r.x-.05));
  float side=smoothstep(.5,.96,-r.x*.92+r.y*.12)*smoothstep(-.5,.3,r.z);
  float low=smoothstep(-.45,-.95,r.y);
  return mix(pal(u+.05),vec3(1.),.62)*box*1.55+mix(pal(u-.12),vec3(1.),.35)*side*.62+pal(u-.16)*low*.3;
}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uRes)/(.5*uRes.y);
  float any=0.;
  for(int i=0;i<7;i++){vec2 d=uv-uC[i].xy;float b=(LE+R1+R2)*uS*1.03;act[i]=dot(d,d)<b*b?1.:0.;any+=act[i];}
  vec3 col=vec3(0.);
  vec2 g=uv-uG.xy;float r2=dot(g,g),s2=uS*uS;
  vec3 gc=pal(uGU);
  float core=exp(-r2/(.0012*s2)),bloom=exp(-r2/(.04*s2))*.5+exp(-r2/(.5*s2))*.17;
  float streak=exp(-g.y*g.y/(.00022*s2))*exp(-g.x*g.x/(.4*s2))*.8;
  float rad=length(uv-uArc.xy)-uArc.z;
  float u0=along(uv);
  col+=pal(u0)*exp(-rad*rad/(.11*s2))*.06*smoothstep(0.,.06,u0)*smoothstep(1.,.94,u0);
  vec3 back=(vec3(1.)*core*1.1+mix(gc,vec3(1.),.35)*bloom+mix(gc,vec3(1.),.6)*streak)*uGI;
  if(any>.5){
    float z0=(LE+R1+R2)*uS*1.25+.35;
    vec3 ro=vec3(uv,z0),rd=vec3(0.,0.,-1.);
    float t=0.,tmax=2.*z0,sg=1.,tr=1.;
    vec3 acc=vec3(0.);int hits=0;float tin=0.;
    for(int i=0;i<112;i++){
      vec3 p=ro+rd*t;
      float d=map(p)*sg;
      if(d<.001){
        // land on the surface itself (three short steps): a hit taken a hair early or late is what draws rings at the bends
        t+=d;d=map(ro+rd*t)*sg;t+=d;d=map(ro+rd*t)*sg;t+=d;p=ro+rd*t;
        vec3 n=nrm(p);
        float ndv=abs(dot(n,rd)),x=1.-ndv;
        // the very edge of a tube turns away from the eye and goes dark, as glass does; it also leaves no stair steps
        float e=smoothstep(.02,.3,ndv);
        float fr=pow(x,3.),ed=pow(x,6.),wd=pow(x,1.6);
        float u=along(p.xy);
        vec3 nn=n*sg;
        vec3 rf=reflect(rd,nn);
        float film=u+.13*nn.y-.08*nn.x+.2*(wd-.35);
        vec3 c;
        if(sg>0.){
          float key=pow(max(dot(rf,normalize(vec3(.25,.8,.55))),0.),22.);
          c=(pal(film)*(wd*.42+fr*1.25+ed*3.4)+env(rf,u)*(.2+.8*fr)+mix(pal(u),vec3(1.),.7)*key*.8)*e;
        }else{
          // the far wall, seen through the near one: a second, softer rim inside the first
          c=(pal(film+.12)*(pow(x,2.2)*.8+ed*1.5)+env(rf,u)*.14)*e;
        }
        vec3 lp=uG+vec3(0.,0.,.42*uS)-p;float ld=length(lp);lp/=ld;
        float near=exp(-ld*ld/(.34*s2));
        float sp=pow(max(dot(rf,lp),0.),60.)*3.2+pow(max(dot(nn,lp),0.),3.)*.22;
        c+=(mix(pal(u),vec3(1.),.78)*(sp+fr*1.7+ed*3.)+vec3(1.)*ed*2.2)*e*near*uGI*(sg>0.?1.:.5);
        if(sg<0.){
          // the body: a faint colour that deepens with the thickness of glass the ray crossed
          float len=(t-tin)/uS;
          acc+=tr*pal(u+.04)*(1.-exp(-len*5.5))*(.085+.3*near*uGI);
          tr*=exp(-len*2.2);
        }else{tin=t;}
        acc+=tr*c;
        tr*=1.-.5*fr*e;
        sg=-sg;t+=.004;hits++;
        if(hits>=6||tr<.04)break;
      }else t+=max(d*.94,.0011);
      if(t>tmax)break;
    }
    col+=acc;
    back*=mix(1.,.5,clamp(float(hits)*.5,0.,1.));
  }
  col+=back;
  col=1.-exp(-col*1.15);
  gl_FragColor=vec4(col,1.);
}`;

type Arc = { cx: number; cy: number; R: number; s: number; a0: number; a1: number; first: number; tilt: number };
/** Where the chain hangs for a frame of this shape. Units: half the height = 1, y up. */
const arcFor = (asp: number): Arc =>
  asp >= 1.05
    ? { cx: 0.3, cy: -0.77, R: 1.6, s: 1, a0: -1.75, a1: 0.98, first: -1.72, tilt: 0.2 }
    : { cx: 0.1, cy: -0.2, R: 0.8, s: 0.43, a0: -1.1, a1: 1.0, first: -1.22, tilt: 0.16 };

/** The links' places and turns for one frame: `roll` about the chain's own axis, `lean` from the pointer (-1…1). */
function pose(L: Arc, roll: number, lx: number, ly: number, C: Float32Array, M: Float32Array) {
  const pitch = 2 * (LE + R1 - R2) * 0.93 * L.s;
  const dA = 2 * Math.asin(pitch / (2 * L.R));
  const ax = L.tilt + ly * 0.12, ay = lx * 0.16;
  const cxr = Math.cos(ax), sxr = Math.sin(ax), cyr = Math.cos(ay), syr = Math.sin(ay);
  const px = L.cx, py = L.cy + L.R * 0.55;
  const rot = (x: number, y: number, z: number): [number, number, number] => {
    const y1 = y * cxr - z * sxr, z1 = y * sxr + z * cxr;
    return [x * cyr + z1 * syr, y1, -x * syr + z1 * cyr];
  };
  for (let i = 0; i < NL; i++) {
    const a = L.first + i * dA, sa = Math.sin(a), ca = Math.cos(a);
    const ph = roll + i * Math.PI * 0.5, cp = Math.cos(ph), sp = Math.sin(ph);
    const X = rot(cp * sa, cp * ca, sp), Y = rot(ca, -sa, 0), Z = rot(-sp * sa, -sp * ca, cp);
    const c = rot(L.cx + L.R * sa - px, L.cy + L.R * ca - py, 0);
    C[i * 3] = c[0] + px; C[i * 3 + 1] = c[1] + py; C[i * 3 + 2] = c[2];
    const o = i * 9;
    M[o] = X[0]; M[o + 1] = Y[0]; M[o + 2] = Z[0]; M[o + 3] = X[1]; M[o + 4] = Y[1]; M[o + 5] = Z[1]; M[o + 6] = X[2]; M[o + 7] = Y[2]; M[o + 8] = Z[2];
  }
}
/** The point of the chain at u (0 where it enters the frame, 1 where it leaves), leaned like the chain. */
function onArc(L: Arc, u: number, lx: number, ly: number): [number, number, number] {
  const a = L.a0 + (L.a1 - L.a0) * u, ax = L.tilt + ly * 0.12, ay = lx * 0.16;
  const x = L.R * Math.sin(a), y0 = L.R * Math.cos(a) - L.R * 0.55;
  const y = y0 * Math.cos(ax), z = y0 * Math.sin(ax);
  return [x * Math.cos(ay) + z * Math.sin(ay) + L.cx, y + L.cy + L.R * 0.55, -x * Math.sin(ay) + z * Math.cos(ay)];
}
const LOOP = 6.4, RUN = 4.6, T0 = 2.3; // one pass of the glare, its rest, and where the first frame is (overhead)
const ss = (x: number) => { const k = Math.max(0, Math.min(1, x)); return k * k * (3 - 2 * k); };
/** Where the glare is and how bright, by itself: it moves link to link, slowing on each one. */
function glareAt(T: number): [number, number] {
  const ph = ((T % LOOP) + LOOP) % LOOP;
  if (ph > RUN) return [1.04, 0];
  const x = (ph / RUN) * 5, i = Math.min(4, Math.floor(x)), f = x - i;
  return [-0.04 + 1.08 * ((i + f * 0.35 + ss(f) * 0.65) / 5), ss(ph / 0.55) * ss((RUN - ph) / 0.7)];
}
const inOut = (k: number) => (k < 0.5 ? 16 * k * k * k * k * k : 1 - Math.pow(-2 * k + 2, 5) / 2);

/* ------------------------------------------------------------------ small tools */
/**
 * `seen`: true while the element is in view of the box that scrolls (or of the window, with `flow`); its loops run
 * only then. `shown`: true once it has been in view, and from then on: what reveals stays revealed. (Taken back out
 * each time it left, a section at the edge of the screen blinked out and in again as the page scrolled.) Both start
 * true: nothing waits unseen.
 */
function useSeen(ref: RefObject<HTMLElement | null>, scroller: RefObject<HTMLElement | null>, flow: boolean) {
  const [seen, setSeen] = useState(true);
  const [shown, setShown] = useState(true);
  const told = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        const room = e.rootBounds ? e.rootBounds.height : window.innerHeight;
        // Seen once an eighth of it (or of the box, for a section taller than the box) shows. The thresholds are close
        // together on purpose: with a few coarse ones, a tall section on a phone could rest between two of them, in
        // view and never told so, and its heading stayed hidden.
        const now = e.isIntersecting && e.intersectionRect.height >= Math.min(e.boundingClientRect.height, room) * 0.12;
        setSeen(now);
        // The first word decides whether it starts hidden (below the fold); after that it can only come in.
        setShown((was) => (told.current ? was || now : now));
        told.current = true;
      },
      { root: flow ? null : scroller.current, threshold: Array.from({ length: 41 }, (_, i) => i / 100) },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, scroller, flow]);
  return { seen, shown };
}
/** A figure that counts up each time `on` turns true. It starts at its final value, so a still is finished. */
function useCount(target: number, on: boolean, ms = 1200) {
  const [v, setV] = useState(target);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; if (on) return; }
    if (!on) { setV(0); return; }
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, Math.max(0, (now - t0) / ms));
      setV(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [on, target, ms]);
  return v;
}
type Tick = (hz?: number) => void;

const Arrow = ({ d = "ne" }: { d?: "ne" | "se" | "e" }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="ctn-ar" style={{ transform: d === "se" ? "rotate(90deg)" : d === "e" ? "rotate(45deg)" : undefined }}>
    <path d="M4.5 11.5 11.5 4.5M5.6 4.5h5.9v5.9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Mark = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="ctn-mark">
    <rect x="2.2" y="7" width="12" height="10" rx="5" fill="none" stroke="currentColor" strokeWidth="2.2" />
    <rect x="9.8" y="7" width="12" height="10" rx="5" fill="none" stroke="currentColor" strokeWidth="2.2" />
  </svg>
);

/* ------------------------------------------------------------------ /01 the phone */
const SIDES = [
  { amt: "0.4200", unit: "ETH", bal: "Balance 1.39" },
  { amt: "1,318.44", unit: "USDC", bal: "Balance 2,060" },
];
const CARDS: [string, string][] = [
  ["Yours alone", "The keys are made on the phone and stay in its secure chip. We never hold them."],
  ["Price lock", "The rate you see holds for 30 seconds. After that it asks you again."],
  ["Read the fee", "0.25% and the network cost, both shown before you confirm."],
  ["On a schedule", "Pick an amount and a weekday. The swap runs at the open, every week."],
];
// when the pulse reaches each card, in seconds after the swap (the line runs phone, 04, 03, 02, 01)
const REACH = [1.4, 0.97, 0.7, 0.38];
const WIRE = "M42.1 10.12H39.4Q38.4 10.12 38.4 11.12V23.4Q38.4 24.4 37.4 24.4H9.2Q8.2 24.4 8.2 23.4V5.3Q8.2 4.3 9.2 4.3H18.2";
const Ic = ({ d }: { d: string }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
/** The four cards, the phone, and the line that strings them: every swap sends a pulse from the phone along the line, and each card's number lights as it passes. */
function AppStage({ on, tick }: { on: boolean; tick: Tick }) {
  const [flip, setFlip] = useState(0);
  const held = useRef(0);
  useEffect(() => {
    if (!on || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => { if (performance.now() > held.current) setFlip((f) => f + 1); }, 2600);
    return () => window.clearInterval(id);
  }, [on]);
  const a = SIDES[flip % 2], b = SIDES[(flip + 1) % 2];
  return (
    <>
      <svg className="ctn-wire" viewBox="0 0 42.1 30" preserveAspectRatio="none" aria-hidden="true">
        <path d={WIRE} className="ctn-w0" />
        {flip > 0 ? <path key={flip} d={WIRE} pathLength={1} className="ctn-w1" /> : null}
        <rect x="40.6" y="9.32" width="2.6" height="1.6" rx=".8" className="ctn-w2" />
      </svg>
      <ul className="ctn-cards">
        {CARDS.map(([t, d], i) => (
          <li key={t} style={{ "--i": i } as CSSProperties}>
            <b>{t}</b>
            <span key={flip} className={flip > 0 ? "ctn-lit" : undefined} style={{ "--at": `${REACH[i]}s` } as CSSProperties}>{`0${i + 1}`}</span>
            <p>{d}</p>
          </li>
        ))}
      </ul>
      <div className="ctn-ph" role="group" aria-label="The swap screen">
        <div className="ctn-scr">
          <div className="ctn-sb" aria-hidden="true">
            <b>9:41</b>
            <i className="ctn-isl" />
            <svg viewBox="0 0 54 12" className="ctn-sbi"><path d="M1 9h2v2H1zM5 7h2v4H5zM9 5h2v6H9zM13 2.5h2V11h-2z" fill="currentColor" /><path d="M22 5.2a7 7 0 0 1 9 0M24 7.6a4 4 0 0 1 5 0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><circle cx="26.5" cy="10" r="1.1" fill="currentColor" /><rect x="37" y="2" width="14" height="8" rx="2.4" fill="currentColor" /></svg>
          </div>
          <div className="ctn-pt">
            <span className="ctn-pb" aria-hidden="true"><svg viewBox="0 0 10 10"><path d="M6 2 3 5l3 3" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
            <b>Swap</b>
            <span className="ctn-pa" aria-hidden="true" />
          </div>
          <div className="ctn-pl"><b>Move money</b><span>See all</span></div>
          <div className="ctn-pc" aria-hidden="true">
            <span><Ic d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />Send</span>
            <span data-on="1"><Ic d="M5.5 3v9.5M5.5 12.5 3 10M5.5 12.5 8 10M10.5 13V3.5M10.5 3.5 8 6M10.5 3.5 13 6" />Swap</span>
            <span><Ic d="M4.6 7.4h6.8v5.2H4.6zM6 7.4V5.6a2 2 0 0 1 4 0v1.8" />Hold</span>
          </div>
          <div className="ctn-tiles">
            <div className="ctn-t1">
              <small>You pay</small><small>{a.bal}</small>
              <b key={`a${flip}`} className="ctn-dn">{a.amt}</b><em>{a.unit}</em>
            </div>
            <button type="button" className="ctn-sw" aria-label="Flip the swap" onClick={() => { held.current = performance.now() + 6000; setFlip((f) => f + 1); tick(1500); }}>
              <svg viewBox="0 0 16 16" aria-hidden="true" style={{ transform: `rotate(${flip * 180}deg)` }}><path d="M5.5 3v9.5M5.5 12.5 3 10M5.5 12.5 8 10M10.5 13V3.5M10.5 3.5 8 6M10.5 3.5 13 6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <div className="ctn-t2">
              <small>You get</small><small>{b.bal}</small>
              <b key={`b${flip}`} className="ctn-up">{flip % 2 ? "0.4187" : b.amt}</b><em>{b.unit}</em>
            </div>
          </div>
          <div className="ctn-fee"><span>Network cost, about</span><b>$0.25</b></div>
          <div className="ctn-act" aria-hidden="true">
            <i><Ic d="M3 12.5 6.4 8.6l2.4 2.2L13 5.6M10 5.6h3v3" /></i>
            <span>Buy</span><span data-on="1">Swap</span>
            <i><Ic d="M4.4 11.4V7.6a3.6 3.6 0 0 1 7.2 0v3.8zM3.4 11.4h9.2M7 13.4h2" /></i>
          </div>
          <div className="ctn-tab" aria-hidden="true">
            {["M3 7.5 8 3.2l5 4.3V13H3z", "M3.5 5.5h9l-.8 7.5H4.3zM6 5.5V4.6a2 2 0 0 1 4 0v.9", "M8 2.6a5.4 5.4 0 1 0 5.4 5.4H8z", "M4.4 5.6h7.2M9.6 3.6l2 2-2 2M11.6 10.4H4.4M6.4 8.4l-2 2 2 2", "M3 5.6V3h2.6M10.4 3H13v2.6M13 10.4V13h-2.6M5.6 13H3v-2.6"].map((d, i) => (
              <i key={i} data-on={i === 3 ? "1" : undefined}><Ic d={d} /></i>
            ))}
          </div>
          <span className="ctn-home" aria-hidden="true" />
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ /02 the pebbles */
const PEBBLES = [
  { x: 41.4, y: 9.4, w: 23.2, h: 12.8, r: -27, t: ["Your keys never", "leave the phone"] },
  { x: 29.4, y: 22.4, w: 23.6, h: 13.2, r: 28, t: ["A rate that holds", "for 30 seconds"] },
  { x: 48.6, y: 26.4, w: 24.4, h: 12.6, r: 70, t: ["One flat fee,", "shown first"] },
  { x: 12.4, y: 31, w: 23.8, h: 13.6, r: 0, t: ["At your bank", "the next working day"] },
];
function Pebbles({ on, tick }: { on: boolean; tick: Tick }) {
  const box = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(1);
  const live = useRef({ active: 1, held: 0 });
  live.current.active = active;
  useEffect(() => {
    const el = box.current;
    if (!el || !on) return;
    const els = Array.from(el.querySelectorAll<HTMLElement>(".ctn-pe"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    // thrown in from apart, they settle against each other
    const cq = ((el.closest(".ctn-root") as HTMLElement | null)?.offsetWidth || 1440) / 100;
    const at = els.map((e) => ({ x: e.offsetLeft / cq, y: e.offsetTop / cq })); // where each rests, in cqi (a phone lays them out differently)
    const mx = at.reduce((a, p) => a + p.x, 0) / at.length, my = at.reduce((a, p) => a + p.y, 0) / at.length;
    const st = at.map((p, i) => ({ x: (p.x - mx) * 0.42 + (i % 2 ? 3 : -3), y: (p.y - my) * 0.5 - 4, r: (i % 2 ? 1 : -1) * (14 + i * 4), vx: 0, vy: 0, vr: 0 }));
    let raf = 0, last = 0, t = 0;
    const frame = (now: number) => {
      const dt = Math.min(0.034, last ? (now - last) / 1000 : 0.016); last = now; t += dt;
      const A = at[live.current.active];
      st.forEach((s, i) => {
        const p = at[i];
        let tx = Math.sin(t * 0.7 + i * 1.9) * 0.22, ty = Math.cos(t * 0.6 + i * 1.3) * 0.2, trr = Math.sin(t * 0.5 + i * 2.2) * 0.7;
        if (i !== live.current.active) {
          const dx = p.x - A.x, dy = p.y - A.y, d = Math.hypot(dx, dy) || 1;
          const f = Math.max(0, 1 - d / 34) * 1.25;
          tx += (dx / d) * f; ty += (dy / d) * f; trr += (dx > 0 ? 1 : -1) * f * 1.6;
        }
        s.vx += (62 * (tx - s.x) - 9.5 * s.vx) * dt; s.vy += (62 * (ty - s.y) - 9.5 * s.vy) * dt; s.vr += (46 * (trr - s.r) - 8 * s.vr) * dt;
        s.x += s.vx * dt; s.y += s.vy * dt; s.r += s.vr * dt;
        const e = els[i].style;
        e.setProperty("--dx", `${s.x.toFixed(3)}cqi`); e.setProperty("--dy", `${s.y.toFixed(3)}cqi`); e.setProperty("--dr", `${s.r.toFixed(2)}deg`);
      });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const id = window.setInterval(() => { if (performance.now() > live.current.held) setActive((a) => (a + 1) % PEBBLES.length); }, 2100);
    return () => { cancelAnimationFrame(raf); window.clearInterval(id); els.forEach((e) => { e.style.removeProperty("--dx"); e.style.removeProperty("--dy"); e.style.removeProperty("--dr"); }); };
  }, [on]);
  const pick = (i: number, quiet?: boolean) => { live.current.held = performance.now() + 6000; if (i !== active) { setActive(i); if (!quiet) tick(1250 + i * 130); } };
  const onKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (active + d + PEBBLES.length) % PEBBLES.length;
    pick(n);
    box.current?.querySelectorAll<HTMLButtonElement>(".ctn-pe")[n]?.focus();
  };
  return (
    <div ref={box} className="ctn-pebs" role="group" aria-label="Four promises" onKeyDown={onKey}>
      {PEBBLES.map((p, i) => (
        <button
          type="button"
          key={i}
          className="ctn-pe"
          data-on={i === active ? "1" : undefined}
          aria-pressed={i === active}
          onPointerEnter={(e) => { if (e.pointerType === "mouse") pick(i); }}
          onFocus={() => pick(i, true)}
          onClick={() => pick(i)}
          style={{ left: `${p.x}cqi`, top: `${p.y}cqi`, width: `${p.w}cqi`, height: `${p.h}cqi`, "--r": `${p.r}deg` } as CSSProperties}
        >
          <span>{p.t.map((l, k) => <i key={k}>{l}</i>)}</span>
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ /03 the blocks */
const BLOCKS = [
  { n: 19, w: 15.2, t: ["less paid in fees", "than on a card"] },
  { n: 34, w: 19.6, t: ["of all volume is", "on a schedule"] },
  { n: 47, w: 23.8, t: ["faster to settle", "than a year ago"] },
];
function Blocks({ on, shown }: { on: boolean; shown: boolean }) {
  const k = useCount(1, on, 1500);
  return (
    <div className="ctn-blocks" data-off={shown ? undefined : "1"}>
      {BLOCKS.map((b, i) => (
        <div className="ctn-bl" key={i} style={{ width: `${b.w}cqi`, "--i": i } as CSSProperties}>
          <p className="ctn-bf"><b>{Math.round(b.n * k)}%</b><span>{b.t.map((l, j) => <i key={j}>{l}</i>)}</span></p>
          <div className="ctn-bg" style={{ height: `${b.w}cqi` }}><i /></div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ /04 the ring */
const RIDERS = [
  "M8 2.6 12.6 4.4v3.3c0 2.8-1.9 4.9-4.6 5.7-2.7-.8-4.6-2.9-4.6-5.7V4.4z",
  "M8 3a5 5 0 1 0 0 10A5 5 0 0 0 8 3zm0 2.4V8l1.8 1.2",
  "M3.4 9.6c0-3.6 2.6-6 8.8-6.2.2 5.6-2 8.8-5.6 8.8-1.9 0-3.2-1.1-3.2-2.6zM3 13c1.4-2.6 3.4-4.4 6-5.6",
];
function Ring({ on, tick, onVal }: { on: boolean; tick: Tick; onVal?: (v: number) => void }) {
  const [val, setVal] = useState(62);
  useEffect(() => { onVal?.(val); }, [val, onVal]);
  const live = useRef({ held: 0, val: 62, drag: false, i: 0 });
  live.current.val = val;
  const svg = useRef<SVGSVGElement>(null);
  useEffect(() => {
    if (!on) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // by itself it tries a few splits, easing from one to the next
    const goals = [62, 44, 71, 55];
    let raf = 0, goal = live.current.val, last = 0, wait = 0.9;
    const frame = (now: number) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016); last = now;
      if (performance.now() > live.current.held && !live.current.drag) {
        wait -= dt;
        if (wait <= 0) { live.current.i = (live.current.i + 1) % goals.length; goal = goals[live.current.i]; wait = 2.3; }
        const v = live.current.val + (goal - live.current.val) * (1 - Math.exp(-dt / 0.28));
        if (Math.abs(v - live.current.val) > 0.02) { live.current.val = v; setVal(v); }
      } else { goal = live.current.val; wait = 1.2; }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [on]);
  const set = (v: number) => {
    const n = Math.max(5, Math.min(95, Math.round(v)));
    live.current.held = performance.now() + 6000;
    if (n !== Math.round(live.current.val)) tick(900 + n * 9);
    live.current.val = n; setVal(n);
  };
  const fromPointer = (e: RPointerEvent<SVGSVGElement>) => {
    const b = svg.current?.getBoundingClientRect();
    if (!b) return;
    const a = Math.atan2(e.clientX - (b.left + b.width / 2), -(e.clientY - (b.top + b.height / 2)));
    // the gauge starts at 7 o'clock and runs clockwise
    let f = (a - START) / (Math.PI * 2);
    f = ((f % 1) + 1) % 1;
    // the gap at the foot belongs to whichever end is nearer
    set(f > SWEEP ? (f - SWEEP < (1 - SWEEP) / 2 ? 95 : 5) : (f / SWEEP) * 100);
  };
  const onKey = (e: RKeyboardEvent<SVGSVGElement>) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0;
    if (e.key === "Home") { e.preventDefault(); set(5); return; }
    if (e.key === "End") { e.preventDefault(); set(95); return; }
    if (!d) return;
    e.preventDefault();
    set(Math.round(val) + d * (e.shiftKey ? 10 : 1));
  };
  const R = 38, CIRC = 2 * Math.PI * R;
  const f = (val / 100) * SWEEP; // of the full turn
  const head = START + f * Math.PI * 2;
  const at = (ang: number, r = R): [number, number] => [50 + Math.sin(ang) * r, 50 - Math.cos(ang) * r];
  const r2 = (n: number) => Math.round(n * 100) / 100;
  const [hx, hy] = at(head);
  return (
    <svg
      ref={svg}
      viewBox="0 0 100 100"
      className="ctn-ring"
      role="slider"
      tabIndex={0}
      aria-label="Share kept in stable assets"
      aria-valuemin={5}
      aria-valuemax={95}
      aria-valuenow={Math.round(val)}
      aria-valuetext={`${Math.round(val)} percent stable`}
      onKeyDown={onKey}
      onPointerDown={(e) => { live.current.drag = true; e.currentTarget.setPointerCapture(e.pointerId); fromPointer(e); }}
      onPointerMove={(e) => { if (live.current.drag) fromPointer(e); }}
      onPointerUp={() => { live.current.drag = false; }}
      onPointerCancel={() => { live.current.drag = false; }}
    >
      {/* the pale run before the start, where the riders wait */}
      <circle cx="50" cy="50" r={R} fill="none" stroke="var(--ctn-pale)" strokeWidth="9.6" strokeLinecap="round" strokeDasharray={`${r2(CIRC * 0.13)} ${r2(CIRC)}`} transform={`rotate(${r2((START * 180) / Math.PI - 90 - 0.16 * 360)} 50 50)`} />
      <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="9.6" strokeLinecap="round" strokeDasharray={`${r2(CIRC * SWEEP)} ${r2(CIRC)}`} transform={`rotate(${r2((START * 180) / Math.PI - 90)} 50 50)`} />
      <circle cx="50" cy="50" r={R} fill="none" stroke="var(--ctn-acc)" strokeWidth="9.6" strokeLinecap="round" strokeDasharray={`${r2(CIRC * f)} ${r2(CIRC)}`} transform={`rotate(${r2((START * 180) / Math.PI - 90)} 50 50)`} />
      {/* the riders: three small discs that travel with the head of the arc, each a little behind the last */}
      {RIDERS.map((d, i) => {
        // each a fixed step behind the bead; when the arc is short they wait in line on the pale stub, never on top of each other
        const [x, y] = at(head - (0.27 + i * 0.235));
        return (
          <g key={i} transform={`translate(${r2(x)} ${r2(y)})`}>
            <circle r="4.1" fill={i === 0 ? "#fff" : i === 1 ? "#8a2f00" : "#ffb98a"} />
            <path d={d} transform="translate(-3.2 -3.2) scale(.4)" fill="none" stroke={i === 1 ? "#fff" : "#1a1a1a"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })}
      <circle cx={r2(hx)} cy={r2(hy)} r="5.6" fill="#fff" />
      <circle cx={r2(hx)} cy={r2(hy)} r="2" fill="var(--ctn-acc)" />
      <text x="50" y="49" textAnchor="middle" className="ctn-rv">{Math.round(val)}%</text>
      <text x="50" y="57.5" textAnchor="middle" className="ctn-rl">kept stable</text>
    </svg>
  );
}
const START = (-140 * Math.PI) / 180, SWEEP = 280 / 360;
const MINI: [string, string][] = [
  ["Rebalanced weekly", "Every Monday, back to your split, in one swap."],
  ["Spare change", "Round up card payments and send the cents in."],
  ["Pause any time", "One switch. No notice, no fee to stop."],
  ["One tap out", "Move all of it to your bank in one go, any day."],
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
/** The ring, the four small cards, and what the split means on a real balance: the bar and the two sums follow the ring. */
function Split({ on, tick }: { on: boolean; tick: Tick }) {
  const [share, setShare] = useState(62);
  const pc = Math.round(share), stable = pc * 120;
  return (
    <>
      <div className="ctn-gauge">
        <Ring on={on} tick={tick} onVal={setShare} />
        <p>Drag the ring. The rest follows the market.</p>
      </div>
      <div className="ctn-col">
        <ul className="ctn-mini">
          {MINI.map(([t, d], i) => (
            <li key={t} style={{ "--i": i } as CSSProperties}><b>{t}</b><span>{i + 1}</span><p>{d}</p></li>
          ))}
        </ul>
        <div className="ctn-bar">
          <p><span>On a balance of $12,000</span><b>{pc} / {100 - pc}</b></p>
          <div className="ctn-track"><i style={{ width: `${share.toFixed(1)}%` }} /></div>
          <p className="ctn-legs"><span><i />Stable<b>{usd(stable)}</b></span><span><i />With the market<b>{usd(12000 - stable)}</b></span></p>
        </div>
      </div>
    </>
  );
}


/* ------------------------------------------------------------------ the page */
export default function Catena({
  brand = "Catena",
  headline = ["Swap in one tap.", "Hold it yourself."],
  lead = "Swap, send and hold twelve assets from the phone in your pocket.",
  wallets = 312,
  accent = "#ff7a1a",
  pace = 1,
  autoplay = true,
  tour = true,
  flow = false,
  sound = true,
  still = "/design/websites/catena/chain.webp",
  stillPhone = "/design/websites/catena/chain-phone.webp",
  thumbs = ["/design/websites/catena/link-a.webp", "/design/websites/catena/link-b.webp", "/design/websites/catena/link-c.webp"],
  pair = "/design/websites/catena/pair.webp",
  onCta,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const s1 = useRef<HTMLElement>(null), s2 = useRef<HTMLElement>(null), s3 = useRef<HTMLElement>(null), s4 = useRef<HTMLElement>(null);
  const live = useRef({ pace, autoplay, tour, flow, sound });
  live.current = { pace, autoplay, tour, flow, sound };
  const [dim, setDim] = useState(false);
  const [count, setCount] = useState(wallets);
  const v1 = useSeen(s1, scroller, flow), v2 = useSeen(s2, scroller, flow), v3 = useSeen(s3, scroller, flow), v4 = useSeen(s4, scroller, flow);
  const in1 = v1.seen, in2 = v2.seen, in3 = v3.seen, in4 = v4.seen;

  /* a tiny tick: silent before a first gesture, and when the library is muted */
  const audio = useRef<AudioContext | null>(null);
  const tick: Tick = (hz = 1400) => {
    if (!live.current.sound || typeof window === "undefined") return;
    if (document.documentElement.dataset.cdMute === "1") return;
    const nav = navigator as Navigator & { userActivation?: { hasBeenActive: boolean } };
    if (nav.userActivation && !nav.userActivation.hasBeenActive) return;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ctx = audio.current || (audio.current = new AC());
      if (ctx.state === "suspended") void ctx.resume();
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
      o.type = "sine"; o.frequency.setValueAtTime(hz, t); o.frequency.exponentialRampToValueAtTime(hz * 0.6, t + 0.05);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.06);
    } catch { /* no sound is fine */ }
  };

  useEffect(() => {
    const el = root.current, sc = scroller.current, cv = canvas.current;
    if (!el || !sc || !cv) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hero = el.querySelector<HTMLElement>(".ctn-hero")!;
    const thumbEls = Array.from(el.querySelectorAll<HTMLElement>(".ctn-th"));
    let dead = false;

    /* ---- the chain in WebGL ---- */
    let gl: WebGLRenderingContext | null = null;
    const U: Record<string, WebGLUniformLocation | null> = {};
    const C = new Float32Array(NL * 3), M = new Float32Array(NL * 9);
    let W = 0, H = 0, L = arcFor(1.6);
    const size = () => {
      W = hero.offsetWidth; H = hero.offsetHeight;
      if (!W || !H) return;
      // as sharp as the screen shows it (a card shows the hero small, so its buffer is small), never over 2200 px wide
      const on = hero.getBoundingClientRect().width || W;
      let k = Math.max(0.5, Math.min(window.devicePixelRatio || 1, 2) * Math.min(1, on / W));
      if (W * k > 2200) k = 2200 / W;
      const w = Math.max(2, Math.round(W * k)), h = Math.max(2, Math.round(H * k));
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      L = arcFor(W / H);
    };
    const start = () => {
      const g = cv.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance" });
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
      ["uRes", "uS", "uArc", "uSpan", "uG", "uGI", "uGU"].forEach((n) => { U[n] = g.getUniformLocation(pr, n); });
      U.uC = g.getUniformLocation(pr, "uC[0]"); U.uM = g.getUniformLocation(pr, "uM[0]");
      gl = g;
    };
    let T = T0, Tg = T0, age = 0, gu = 0.5, gi = 1, lx = 0, ly = 0, shown = false; // Tg: the glare's own clock (it waits overhead for the first three seconds)
    const ptr = { x: 0, y: 0, on: false, at: -1e9 };
    const draw = () => {
      const g = gl;
      if (!g || !W) return;
      pose(L, 0.5 + T * 0.24, lx, ly, C, M);
      const G = onArc(L, gu, lx, ly);
      g.viewport(0, 0, cv.width, cv.height);
      g.uniform2f(U.uRes, cv.width, cv.height); g.uniform1f(U.uS, L.s);
      g.uniform3fv(U.uC, C); g.uniformMatrix3fv(U.uM, false, M);
      g.uniform3f(U.uArc, L.cx, L.cy, L.R); g.uniform2f(U.uSpan, L.a0, L.a1);
      g.uniform3f(U.uG, G[0], G[1], G[2]); g.uniform1f(U.uGI, gi); g.uniform1f(U.uGU, gu);
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
      if (!shown) { shown = true; el.setAttribute("data-gl", "1"); }
    };

    /* ---- the tour: where the page rests ---- */
    let pausedUntil = 0, wasPaused = false;
    const trip = { i: 0, moving: false, t: 0, from: 0, to: 0, dur: 0, next: 0 };
    const stops = () => {
      const max = Math.max(0, sc.scrollHeight - sc.clientHeight), view = sc.clientHeight;
      const list = [0];
      el.querySelectorAll<HTMLElement>("[data-stop]").forEach((s) => {
        const y = Math.min(max, Math.max(0, Math.round(s.offsetTop - view * Number(s.dataset.stop || 0))));
        if (y - list[list.length - 1] > view * 0.22) list.push(y);
      });
      if (max - list[list.length - 1] > 60) list.push(max); // what is left under the last heading gets a short last glide
      return list;
    };

    let last = 0, raf = 0, seen = true, lastThumb = -1, lastGl = -1;
    const frame = (dt: number, now: number) => {
      const P = live.current, quiet = reduced.matches;
      const top = P.flow ? 0 : sc.scrollTop;
      const heroOn = P.flow ? hero.getBoundingClientRect().bottom > 0 : top < hero.offsetHeight * 0.96;

      if (P.tour && !P.flow && !quiet) {
        if (now < pausedUntil) wasPaused = true;
        else {
          const st = stops();
          if (wasPaused) {
            wasPaused = false; trip.moving = false; trip.t = 0;
            let i = 0;
            for (let j = 0; j < st.length; j++) if (st[j] <= top + 8) i = j;
            trip.i = i; trip.next = 1400;
          }
          trip.t += dt;
          if (!trip.moving) {
            const hold = trip.next || (trip.i === 0 ? 5600 : trip.i === st.length - 1 ? 3800 : 3500);
            if (trip.t >= hold && st.length > 1) {
              const end = trip.i >= st.length - 1;
              trip.from = top; trip.i = end ? 0 : trip.i + 1; trip.to = st[trip.i];
              trip.dur = end ? 1700 : 1300; trip.t = 0; trip.moving = true; trip.next = 0;
            }
          } else {
            const k = Math.min(1, trip.t / trip.dur);
            sc.scrollTop = trip.from + (trip.to - trip.from) * inOut(k);
            if (k >= 1) { trip.moving = false; trip.t = 0; if (trip.i === 0) Tg = T0 - 1.1; }
          }
        }
      }

      if (!heroOn) return;
      const s = (dt / 1000) * Math.max(0.2, P.pace);
      if (!quiet) { T += s; age += s; if (age > 3) Tg += s; }
      const hand = ptr.on && now - ptr.at < 6000 && !quiet;
      let tu = 0.5, ti = 1;
      if (!quiet) {
        if (hand) {
          const ux = (ptr.x - W / 2) / (H / 2), uy = -(ptr.y - H / 2) / (H / 2);
          tu = Math.max(0, Math.min(1, (Math.atan2(ux - L.cx, uy - L.cy) - L.a0) / (L.a1 - L.a0)));
          ti = 1;
        } else if (P.autoplay) [tu, ti] = glareAt(Tg);
        else { tu = 0.5; ti = 0.85; }
      }
      const k = quiet ? 1 : 1 - Math.exp(-dt / 1000 / (hand ? 0.16 : 0.07));
      // across the loop's seam (the glare is out) it jumps back to the start unseen
      if (!hand && gi < 0.02 && ti < 0.02) gu = tu; else gu += (tu - gu) * k;
      gi += (ti - gi) * k;
      const kl = quiet ? 1 : 1 - Math.exp(-dt / 1000 / 0.35);
      lx += ((hand ? (ptr.x / W) * 2 - 1 : 0) - lx) * kl; ly += ((hand ? (ptr.y / H) * 2 - 1 : 0) - ly) * kl;
      draw();
      // the light on the words when the glare is overhead, and the picture of the link it is on
      const over = gi * Math.exp(-Math.pow((gu - 0.5) / 0.2, 2));
      const q = Math.round(over * 40);
      if (q !== lastGl) { lastGl = q; hero.style.setProperty("--gl", (q / 40).toFixed(3)); }
      const th = gi > 0.25 ? Math.max(0, Math.min(2, Math.floor(gu * 3))) : -1;
      if (th !== lastThumb) { lastThumb = th; thumbEls.forEach((t, i) => (i === th ? t.setAttribute("data-on", "1") : t.removeAttribute("data-on"))); }
    };
    const loop = (now: number) => {
      raf = 0;
      const dt = last ? Math.min(50, now - last) : 16; last = now;
      frame(dt, now);
      kick();
    };
    const kick = () => {
      if (dead) return;
      if (reduced.matches) { T = Tg = T0; gu = 0.5; gi = 1; lx = ly = 0; frame(0, 0); return; }
      if (!raf && seen && !document.hidden) raf = requestAnimationFrame(loop);
      if ((!seen || document.hidden) && raf) { cancelAnimationFrame(raf); raf = 0; }
      if (!seen || document.hidden) last = 0;
    };
    size(); start(); kick();

    /* the chip counts up once */
    let cr = 0;
    if (!reduced.matches) {
      const t0 = performance.now(), from = Math.round(wallets * 0.58);
      const up = (now: number) => {
        const k = Math.min(1, Math.max(0, (now - t0) / 1500));
        setCount(Math.round(from + (wallets - from) * (1 - Math.pow(1 - k, 3))));
        if (k < 1 && !dead) cr = requestAnimationFrame(up);
      };
      cr = requestAnimationFrame(up);
    }

    let rz = 0;
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { if (!dead) { size(); kick(); } }); }) : null;
    ro?.observe(hero);
    const vis = new IntersectionObserver(([e]) => { seen = e.isIntersecting; kick(); });
    vis.observe(el);
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const b = hero.getBoundingClientRect(), k = b.width / (hero.offsetWidth || 1) || 1;
      ptr.x = (e.clientX - b.left) / k; ptr.y = (e.clientY - b.top) / k; ptr.on = true; ptr.at = performance.now();
    };
    const onLeave = () => { ptr.on = false; };
    const hold = () => { pausedUntil = performance.now() + 8000; };
    const onLost = (e: Event) => { e.preventDefault(); gl = null; shown = false; el.removeAttribute("data-gl"); };
    const onBack = () => { start(); kick(); };
    hero.addEventListener("pointermove", onMove); hero.addEventListener("pointerleave", onLeave);
    el.addEventListener("wheel", hold, { passive: true }); el.addEventListener("touchstart", hold, { passive: true });
    el.addEventListener("pointerdown", hold); el.addEventListener("keydown", hold);
    cv.addEventListener("webglcontextlost", onLost); cv.addEventListener("webglcontextrestored", onBack);
    document.addEventListener("visibilitychange", kick);
    reduced.addEventListener?.("change", kick);
    return () => {
      dead = true;
      cancelAnimationFrame(raf); cancelAnimationFrame(rz); cancelAnimationFrame(cr);
      ro?.disconnect(); vis.disconnect();
      hero.removeEventListener("pointermove", onMove); hero.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("wheel", hold); el.removeEventListener("touchstart", hold);
      el.removeEventListener("pointerdown", hold); el.removeEventListener("keydown", hold);
      cv.removeEventListener("webglcontextlost", onLost); cv.removeEventListener("webglcontextrestored", onBack);
      document.removeEventListener("visibilitychange", kick);
      reduced.removeEventListener?.("change", kick);
      el.removeAttribute("data-gl");
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [wallets]);

  const go = (which: Cta) => { tick(1700); onCta?.(which); };
  const down = () => {
    const sc = scroller.current, to = s1.current;
    if (!to) return;
    tick(1300);
    if (flow || !sc) { to.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    // inside the box: move the box's own scroll, never the page around it
    const from = sc.scrollTop, dist = to.offsetTop - from, t0 = performance.now();
    const step = (now: number) => { const k = Math.min(1, Math.max(0, (now - t0) / 900)); sc.scrollTop = from + dist * inOut(k); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };

  return (
    <div ref={root} className={`ctn-root${flow ? " ctn-flow" : ""}`} style={{ "--ctn-acc": accent } as CSSProperties}>
      <style>{css}</style>
      <div ref={scroller} className="ctn-scroll" data-design-scroll="">
        {/* ------------------------------------------------ the hero */}
        <section className="ctn-hero" aria-label={`${brand}: ${headline.join(" ")}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ctn-still ctn-wide" src={still} alt="" loading="lazy" decoding="async" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ctn-still ctn-tall" src={stillPhone} alt="" loading="lazy" decoding="async" />
          <canvas ref={canvas} className="ctn-gl" aria-hidden="true" />
          <header className="ctn-nav">
            <button type="button" className="ctn-logo"><Mark />{brand}</button>
            <nav className="ctn-notch" aria-label="Main">
              <svg viewBox="0 0 440 64" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h440l-28 49c-5 9-13 15-25 15H53c-12 0-20-6-25-15z" fill="#161616" /></svg>
              {["Swap", "Hold", "Fees", "Help"].map((l, i) => (
                <button type="button" key={l} data-on={i === 0 ? "1" : undefined}>{l}</button>
              ))}
            </nav>
            <div className="ctn-right">
              <button type="button" className="ctn-switch" role="switch" aria-checked={dim} aria-label="Dim the screen" onClick={() => { setDim((d) => !d); tick(dim ? 1500 : 1100); }}>
                <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="2.7" fill="none" stroke="currentColor" strokeWidth="1.3" /><path d="M8 1.6v1.6M8 12.8v1.6M1.6 8h1.6M12.8 8h1.6M3.5 3.5l1.1 1.1M11.4 11.4l1.1 1.1M3.5 12.5l1.1-1.1M11.4 4.6l1.1-1.1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M12.6 9.8A5.3 5.3 0 0 1 6.2 3.4a5.3 5.3 0 1 0 6.4 6.4z" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /></svg>
                <i />
              </button>
              <button type="button" className="ctn-cta" onClick={() => go("app")}>Get the app<Arrow /></button>
            </div>
          </header>
          <div className="ctn-lead">
            <p>{lead}</p>
            <button type="button" className="ctn-line" onClick={() => go("download")}>Download<Arrow /></button>
          </div>
          <h1 className="ctn-h1">{headline[0]}<br />{headline[1]}</h1>
          <p className="ctn-chip"><b>{count}k+</b><span>wallets opened</span></p>
          <div className="ctn-glass">
            <p>One fee, shown<br />before you tap.</p>
            <button type="button" aria-label="See the fees" onClick={() => go("how")}><Arrow /></button>
            <b>Flat <br />0.25%</b>
            <div><span>Median swap</span><span>2.4 s</span><i /><span>99.2%</span></div>
          </div>
          <aside className="ctn-rail" aria-hidden="true">
            <span className="ctn-cnt"><i>/ 01</i><em /><i>/ 03</i></span>
            <div>
              {thumbs.map((t, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="ctn-th" key={i} src={t} alt="" loading="lazy" decoding="async" />
              ))}
            </div>
          </aside>
          <div className="ctn-new">
            <span className="ctn-year"><i />2026</span>
            <div>
              <p>New: recurring swaps, every Monday at the open.</p>
              <button type="button" onClick={() => go("how")}>See how<span><Arrow /></span></button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={pair} alt="" loading="lazy" decoding="async" />
          </div>
          <button type="button" className="ctn-down" onClick={down}>
            <span>scroll<br />down</span>
            <i><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 4.5 8 8l3.5-3.5M4.5 8.5 8 12l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg></i>
          </button>
          <i className="ctn-dim" data-on={dim ? "1" : undefined} aria-hidden="true" />
        </section>

        {/* ------------------------------------------------ /01 the app */}
        <section ref={s1} className="ctn-s ctn-s1" data-stop="0" data-off={v1.shown ? undefined : "1"}>
          <span className="ctn-no"><i>/</i>01</span>
          <h2 className="ctn-h2"><em>One screen</em> to swap,<br />send and hold</h2>
          <p className="ctn-sub">Two amounts and one button.<br />Nothing else on the way.</p>
          <AppStage on={in1} tick={tick} />
          <div className="ctn-side">
            <p>Swap on the train, check it at lunch, move it home by evening. All from one screen.</p>
            <button type="button" className="ctn-pill" onClick={() => go("download")}>Download<Arrow d="se" /></button>
          </div>
        </section>

        {/* ------------------------------------------------ /02 the promises */}
        <section ref={s2} className="ctn-s ctn-s2" data-stop="0" data-off={v2.shown ? undefined : "1"}>
          <span className="ctn-no"><i>/</i>02</span>
          <h2 className="ctn-h2">Four promises<br /><em>we put in writing</em></h2>
          <div className="ctn-side2">
            <p>Each one is a line in the terms, not a slogan. Break one and the swap is on us.</p>
            <button type="button" className="ctn-pill" onClick={() => go("terms")}>Read the terms<Arrow d="se" /></button>
          </div>
          <Pebbles on={in2} tick={tick} />
        </section>

        {/* ------------------------------------------------ /03 the figures */}
        <section ref={s3} className="ctn-s ctn-s3" data-stop="0" data-off={v3.shown ? undefined : "1"}>
          <span className="ctn-no"><i>/</i>03</span>
          <h2 className="ctn-h2">From the ledger,<br /><em>not a forecast</em></h2>
          <div className="ctn-side2">
            <p>4.1 million swaps between July and September. Every figure here is in the public report.</p>
            <button type="button" className="ctn-pill" onClick={() => go("how")}>Open the report<Arrow d="se" /></button>
          </div>
          <Blocks on={in3} shown={v3.shown} />
        </section>

        {/* ------------------------------------------------ /04 the split, and the close */}
        <section ref={s4} className="ctn-s ctn-s4" data-stop="0" data-off={v4.shown ? undefined : "1"}>
          <span className="ctn-no"><i>/</i>04</span>
          <h2 className="ctn-h2"><em>Set the split once,</em><br />Catena keeps it</h2>
          <div className="ctn-side2">
            <p>Choose how much stays in stable assets. When the market moves it, we move it back.</p>
            <button type="button" className="ctn-pill" onClick={() => go("how")}>Try the split<Arrow d="se" /></button>
          </div>
          <Split on={in4} tick={tick} />
          <div className="ctn-end">
            <h2>Open a wallet in<br />ninety seconds.</h2>
            <button type="button" className="ctn-cta" onClick={() => go("app")}>Get the app<Arrow /></button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={pair} alt="" loading="lazy" decoding="async" />
          </div>
          <footer className="ctn-foot">
            <span className="ctn-logo"><Mark />{brand}</span>
            <p>Digital assets can lose value. {brand} is not a bank.</p>
            <span>Terms · Privacy · © 2026 {brand} Labs</span>
          </footer>
        </section>
      </div>
    </div>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Red+Hat+Display:wght@400;500;600&display=swap");
.ctn-root{container-type:inline-size;position:relative;isolation:isolate;overflow:hidden;width:100%;height:var(--design-h,100svh);min-height:640px;
  --ctn-pale:#ffd2b3;--ctn-g1:#121212;--ctn-g2:#1f1f1f;--ctn-mut:#8b8b8b;--D:"Red Hat Display","Manrope",ui-sans-serif,system-ui,sans-serif;
  background:#000;color:#fff;font-family:"Manrope",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;line-height:1.35;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
/* its own ground rules, so it is the same page with or without a CSS reset under it */
.ctn-root,.ctn-root *,.ctn-root *::before,.ctn-root *::after{box-sizing:border-box}
:where(.ctn-root) button{font:inherit;color:inherit;letter-spacing:inherit;border:0;border-radius:0;background:none;margin:0;padding:0;cursor:pointer;text-align:inherit;-webkit-appearance:none;appearance:none}
:where(.ctn-root) :where(p,h1,h2,ul,li,footer,header,section,aside){margin:0;padding:0;font-weight:inherit}
:where(.ctn-root) :where(h1,h2){font-size:inherit}
:where(.ctn-root) :where(img,canvas,svg){display:block;max-width:none}
:where(.ctn-root) b{font-weight:bolder}
:where(.ctn-root) li{list-style:none}
:where(.ctn-root) :where(i,em){font-style:normal}
:where(.ctn-root) small{font-size:inherit}
.ctn-root button:focus-visible,.ctn-ring:focus-visible{outline:2px solid #fff;outline-offset:3px}
.ctn-scroll{position:absolute;inset:0;overflow-x:hidden;overflow-y:var(--design-scroll,auto);overscroll-behavior:var(--design-overscroll,contain);scrollbar-width:none}
.ctn-scroll::-webkit-scrollbar{display:none}
.ctn-scroll>.ctn-hero{height:100%;min-height:640px}
.ctn-flow{height:auto;overflow:visible}
.ctn-flow>.ctn-scroll{position:static;overflow:visible}
.ctn-flow>.ctn-scroll>.ctn-hero{height:100svh}
.ctn-ar{width:1em;height:1em;flex:none}

/* ---------------------------------------------------------------- hero */
.ctn-hero{position:relative;overflow:hidden;background:#000;--gl:.6}
.ctn-still,.ctn-gl{position:absolute;inset:0;width:100%;height:100%;display:block}
.ctn-still{object-fit:cover}
.ctn-tall{display:none}
.ctn-gl{opacity:0;transition:opacity .45s ease}
.ctn-root[data-gl="1"] .ctn-gl{opacity:1}
.ctn-dim{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .5s ease}
.ctn-dim[data-on="1"]{opacity:.34}
.ctn-nav{position:absolute;inset:0 0 auto 0;height:4.5cqi;z-index:3}
.ctn-logo{position:absolute;left:2.7cqi;top:1.35cqi;display:inline-flex;align-items:center;gap:.5cqi;font-family:var(--D);font-weight:500;font-size:1.3cqi;letter-spacing:-.01em}
.ctn-mark{width:1.75cqi;height:1.75cqi;color:var(--ctn-acc)}
.ctn-notch{position:absolute;left:50%;top:0;width:30.5cqi;height:4.45cqi;transform:translateX(-50%);display:flex;justify-content:center;align-items:flex-start;gap:1.75cqi;padding-top:1.42cqi}
.ctn-notch svg{position:absolute;inset:0;width:100%;height:100%}
.ctn-notch button{position:relative;font-size:1.26cqi;font-weight:500;letter-spacing:-.005em;padding-bottom:1.25cqi;color:#e9e9e9;transition:color .2s}
.ctn-notch button:hover{color:#fff}
.ctn-notch button[data-on]::after{content:"";position:absolute;left:0;right:0;bottom:.05cqi;height:1px;background:#fff}
.ctn-right{position:absolute;right:2.7cqi;top:1.25cqi;display:flex;align-items:center;gap:1cqi}
.ctn-switch{position:relative;width:4.4cqi;height:2cqi;border-radius:2cqi;border:1px solid rgba(255,255,255,.85);display:flex;align-items:center;justify-content:space-between;padding:0 .42cqi !important}
.ctn-switch svg{width:1.12cqi;height:1.12cqi;position:relative;z-index:1;transition:color .3s}
.ctn-switch svg:first-of-type{color:#000}
.ctn-switch i{position:absolute;left:.18cqi;top:50%;width:1.56cqi;height:1.56cqi;margin-top:-.78cqi;border-radius:50%;background:#fff;transition:transform .34s cubic-bezier(.3,1.4,.5,1)}
.ctn-switch[aria-checked="true"] i{transform:translateX(2.42cqi)}
.ctn-switch[aria-checked="true"] svg:first-of-type{color:#fff}
.ctn-switch[aria-checked="true"] svg:last-of-type{color:#000}
.ctn-cta{display:inline-flex;align-items:center;gap:.7cqi;height:2.5cqi;padding:0 1cqi 0 1.1cqi !important;border-radius:2cqi;background:#fff !important;color:#0a0a0a !important;font-size:1.2cqi;font-weight:500;letter-spacing:-.005em;transition:transform .2s cubic-bezier(.3,1.4,.5,1)}
.ctn-cta .ctn-ar{color:var(--ctn-acc);font-size:1.25cqi}
.ctn-cta:hover{transform:translateY(-1px)}
.ctn-cta:active,.ctn-pill:active,.ctn-line:active{transform:scale(.97)}
.ctn-lead{position:absolute;left:2.7cqi;top:11%;width:14.4cqi;z-index:2}
.ctn-lead p{font-size:1.16cqi;line-height:1.3;font-weight:500;letter-spacing:-.005em}
.ctn-line{display:inline-flex;align-items:center;gap:.8cqi;margin-top:1.4cqi;height:2.36cqi;padding:0 1.1cqi 0 1.3cqi !important;border:1px solid #fff !important;border-radius:2cqi;font-size:1.2cqi;font-weight:500;transition:background .2s,color .2s}
.ctn-line .ctn-ar{color:var(--ctn-acc)}
.ctn-line:hover{background:#fff !important;color:#000 !important}
.ctn-h1{position:absolute;left:0;right:0;top:37%;text-align:center;font-family:var(--D);font-weight:500 !important;font-size:4.62cqi;line-height:1.07;letter-spacing:-.012em;z-index:2;pointer-events:none;
  text-shadow:0 0 calc(var(--gl)*3.2cqi) rgba(255,190,220,calc(var(--gl)*.55)),0 .1cqi 1.6cqi rgba(0,0,0,.55)}
.ctn-chip{position:absolute;left:50%;top:55.8%;transform:translateX(-50%);z-index:2;display:flex;flex-direction:column;align-items:center;background:#fff;color:#0a0a0a;border-radius:1.15cqi;padding:.62cqi 1.7cqi .68cqi !important;
  box-shadow:0 0 calc(var(--gl)*3cqi) rgba(255,160,210,calc(var(--gl)*.5))}
.ctn-chip b{font-family:var(--D);font-weight:500;font-size:1.75cqi;line-height:1.1;letter-spacing:-.01em;font-variant-numeric:tabular-nums}
.ctn-chip span{font-size:.78cqi;font-weight:500;margin-top:.1cqi}
.ctn-glass{position:absolute;left:2.7cqi;bottom:5.4%;width:16.2cqi;height:13.4cqi;z-index:2;border-radius:2.1cqi;border:1px solid rgba(255,255,255,.72);padding:1.9cqi 1.25cqi 0;overflow:hidden;
  background:radial-gradient(70% 90% at 92% 78%,color-mix(in srgb,var(--ctn-acc) 62%,#ff1f3d) 0,rgba(255,60,40,.28) 38%,rgba(255,60,40,0) 72%),rgba(10,10,10,.5);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.ctn-glass p{font-size:.8cqi;line-height:1.3;font-weight:500}
.ctn-glass>button{position:absolute;right:1.15cqi;top:1.2cqi;width:3.2cqi;height:3.2cqi;border-radius:50%;background:#fff !important;color:#0a0a0a !important;display:grid;place-items:center;font-size:1.25cqi;transition:transform .25s cubic-bezier(.3,1.4,.5,1)}
.ctn-glass>button:hover{transform:rotate(45deg)}
.ctn-glass>b{display:block;margin-top:1.3cqi;font-family:var(--D);font-weight:400;font-size:2.08cqi;line-height:1.1;letter-spacing:-.01em}
.ctn-glass>div{position:absolute;left:1.25cqi;right:1.25cqi;bottom:1.25cqi;display:flex;align-items:center;gap:.9cqi;font-size:.74cqi;font-weight:500}
.ctn-glass>div i{width:.9cqi;height:.9cqi;border-radius:50%;background:var(--ctn-acc);margin-left:auto}
.ctn-rail{position:absolute;right:2.7cqi;top:15.5%;z-index:2;display:flex;align-items:flex-start;gap:.9cqi}
.ctn-cnt{writing-mode:vertical-rl;transform:rotate(180deg);display:flex;align-items:center;gap:.6cqi;font-size:.9cqi;font-weight:500;letter-spacing:.02em;margin-top:.2cqi}
.ctn-cnt em{width:1px;height:2.9cqi;background:#fff}
.ctn-rail>div{display:flex;flex-direction:column;gap:.62cqi;width:4.9cqi}
.ctn-th{width:4.9cqi;height:4.9cqi;border-radius:.95cqi;object-fit:cover;display:block;background:#0c0c0c;box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);outline:1px solid rgba(255,255,255,.16);outline-offset:-1px;transition:outline-color .4s,transform .5s cubic-bezier(.3,1.3,.5,1),filter .4s;filter:brightness(.72)}
.ctn-th[data-on]{outline-color:rgba(255,255,255,.9);transform:scale(1.06);filter:brightness(1.15)}
.ctn-new{position:absolute;right:2.7cqi;bottom:5.4%;z-index:2;display:flex;align-items:flex-end;gap:2.4cqi}
.ctn-year{position:absolute;right:0;bottom:8.6cqi;display:inline-flex;align-items:center;gap:.4cqi;height:1.8cqi;padding:0 .72cqi;border:1px solid #fff;border-radius:1.4cqi;font-size:.98cqi;font-weight:500}
.ctn-year i{width:2.05cqi;height:1px;background:#fff}
.ctn-new p{width:10.4cqi;font-size:.98cqi;line-height:1.32;font-weight:500}
.ctn-new button{display:inline-flex;align-items:center;gap:.6cqi;margin-top:.62cqi;font-size:1.02cqi;font-weight:600}
.ctn-new button span{width:1.36cqi;height:1.36cqi;border-radius:50%;background:var(--ctn-acc);color:#fff;display:grid;place-items:center;font-size:.88cqi;transition:transform .25s cubic-bezier(.3,1.4,.5,1)}
.ctn-new button:hover span{transform:rotate(45deg)}
.ctn-new img{width:9.5cqi;height:6.1cqi;border-radius:1.25cqi;object-fit:cover;display:block;background:#0c0c0c;outline:1px solid rgba(255,255,255,.18);outline-offset:-1px}
.ctn-down{position:absolute;left:50%;bottom:4.4%;transform:translateX(-50%);z-index:2;display:flex !important;align-items:center;gap:.8cqi;font-size:.84cqi;line-height:1;font-weight:500;text-align:right !important}
.ctn-down i{width:3.5cqi;height:3.5cqi;border-radius:50%;border:1px solid #fff;display:grid;place-items:center;transition:background .2s,color .2s}
.ctn-down svg{width:1.6cqi;height:1.6cqi;animation:ctn-nod 1.8s cubic-bezier(.4,0,.2,1) infinite}
.ctn-down:hover i{background:#fff;color:#000}
@keyframes ctn-nod{0%,100%{transform:translateY(-.12cqi)}50%{transform:translateY(.16cqi)}}

/* ---------------------------------------------------------------- sections */
.ctn-s{position:relative;padding:4.2cqi 2.7cqi 0 9.1cqi}
.ctn-no{position:absolute;left:2.7cqi;top:4.45cqi;font-size:1.3cqi;font-weight:500;letter-spacing:-.01em}
.ctn-no i{color:var(--ctn-acc);margin-right:.08cqi}
.ctn-h2{font-family:var(--D);font-weight:400 !important;font-size:2.02cqi;line-height:1.23;letter-spacing:-.005em;text-transform:uppercase}
.ctn-h2 em{color:var(--ctn-mut)}
.ctn-pill{display:inline-flex;align-items:center;gap:1.1cqi;height:2.42cqi;padding:0 1.1cqi 0 1.3cqi !important;border-radius:2cqi;background:var(--ctn-acc) !important;color:#fff !important;font-size:1.02cqi;font-weight:500;transition:transform .2s cubic-bezier(.3,1.4,.5,1),filter .2s}
.ctn-pill:hover{filter:brightness(1.08);transform:translateY(-1px)}
.ctn-side2{position:absolute;left:9.1cqi;top:14cqi;width:25.6cqi}
.ctn-side2 p{font-size:1.24cqi;line-height:1.33;font-weight:500;letter-spacing:-.005em}
.ctn-side2 .ctn-pill{margin-top:2.4cqi}
/* what is below the fold when it arrives: text rises, each thing after the last */
.ctn-h2,.ctn-sub,.ctn-side,.ctn-side2,.ctn-gauge,.ctn-end>*{transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform 1s cubic-bezier(.2,.8,.2,1)}
.ctn-s[data-off] .ctn-h2,.ctn-s[data-off] .ctn-sub,.ctn-s[data-off] .ctn-side,.ctn-s[data-off] .ctn-side2,.ctn-s[data-off] .ctn-gauge{opacity:0;transform:translate3d(0,2.2cqi,0)}
.ctn-sub,.ctn-side,.ctn-side2{transition-delay:.12s}

/* /01 */
.ctn-s1{background:var(--ctn-g1);height:54.4cqi}
.ctn-sub{margin-top:2.7cqi;font-size:1.3cqi;line-height:1.3;font-weight:500;letter-spacing:-.005em}
.ctn-cards{position:absolute;left:9.1cqi;top:20.5cqi;width:36cqi;height:30cqi}
.ctn-cards li{position:absolute;width:17.2cqi;padding:1.15cqi 1.05cqi 1.2cqi;border-radius:1.25cqi;background:var(--ctn-g2);transition:opacity .7s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.9,.25,1.08),background .25s;transition-delay:calc(var(--i)*.11s + .15s)}
.ctn-cards li:nth-child(1){left:18.2cqi;top:0}
.ctn-cards li:nth-child(2){left:0;top:9.6cqi;width:16.4cqi}
.ctn-cards li:nth-child(3){left:0;top:20.6cqi;width:17.6cqi}
.ctn-cards li:nth-child(4){left:19.2cqi;top:20.6cqi;width:16.6cqi}
.ctn-cards li:hover{background:#2a2a2a}
.ctn-s[data-off] .ctn-cards li{opacity:0;transform:translate3d(-2cqi,2.6cqi,0)}
.ctn-cards b{display:block;font-family:var(--D);font-weight:500;font-size:1.25cqi;letter-spacing:-.005em;padding-right:2cqi}
.ctn-cards span{position:absolute;right:1cqi;top:1.1cqi;width:1.56cqi;height:1.56cqi;border-radius:50%;background:#fff;color:#0a0a0a;display:grid;place-items:center;font-size:.72cqi;font-weight:600;font-variant-numeric:tabular-nums}
.ctn-cards p{margin-top:.72cqi;font-size:.96cqi;line-height:1.33;color:#e4e4e4}
.ctn-side{position:absolute;right:2.7cqi;top:12.2cqi;width:18.8cqi}
.ctn-side p{font-size:1.3cqi;line-height:1.3;font-weight:500;letter-spacing:-.005em}
.ctn-side .ctn-pill{margin-top:3.3cqi;margin-left:8.8cqi}

/* the line the cards hang on: it leaves the phone at the swap button and ends at card 01; a pulse runs it on every swap */
.ctn-wire{position:absolute;left:9.1cqi;top:20.5cqi;width:42.1cqi;height:30cqi;overflow:visible;pointer-events:none;transition:opacity .8s .3s}
.ctn-s[data-off] .ctn-wire{opacity:0}
.ctn-w0{fill:none;stroke:rgba(255,255,255,.22);stroke-width:.07}
.ctn-w1{fill:none;stroke:var(--ctn-acc);stroke-width:.2;stroke-linecap:round;stroke-dasharray:.09 1.3;animation:ctn-pulse 1.4s linear both;filter:drop-shadow(0 0 .35cqi var(--ctn-acc))}
.ctn-w2{fill:var(--ctn-g1);stroke:rgba(255,255,255,.55);stroke-width:.07}
@keyframes ctn-pulse{0%{stroke-dashoffset:.09;opacity:1}92%{opacity:1}100%{stroke-dashoffset:-1;opacity:0}}
.ctn-lit{animation:ctn-lit .85s cubic-bezier(.2,.8,.2,1) both;animation-delay:var(--at)}
@keyframes ctn-lit{0%{background:#fff;color:#0a0a0a;transform:scale(1)}22%{background:var(--ctn-acc);color:#fff;transform:scale(1.3)}100%{background:#fff;color:#0a0a0a;transform:scale(1)}}
/* the phone: everything inside is in em, one em = one cqi on a desktop */
.ctn-ph{position:absolute;left:51.2cqi;top:11.7cqi;width:18.6em;height:38.6em;font-size:1cqi;border-radius:3.1em;background:#060606;padding:.56em;box-shadow:0 0 0 1px #3c3c3c,inset 0 0 0 1.5px #2a2a2a,0 3em 5em -2em rgba(0,0,0,.8);transition:opacity .8s,transform 1.1s cubic-bezier(.2,.85,.25,1.04);transition-delay:.1s;color:#0c0c0c}
.ctn-s[data-off] .ctn-ph{opacity:0;transform:translate3d(0,3.4em,0)}
.ctn-scr{position:relative;width:100%;height:100%;border-radius:2.6em;background:#fff;overflow:hidden;padding:0 .9em}
.ctn-sb{height:3.3em;display:flex;align-items:center;justify-content:space-between;padding:.5em .9em 0 1.2em;font-size:1em}
.ctn-sb b{font-size:.84em;font-weight:600;letter-spacing:-.01em}
.ctn-isl{position:absolute;left:50%;top:.72em;width:5.4em;height:1.56em;margin-left:-2.7em;border-radius:1em;background:#060606}
.ctn-sbi{width:3.6em;height:.8em}
.ctn-pt{display:flex;align-items:center;justify-content:space-between;margin-top:.5em}
.ctn-pt b{font-size:.78em;font-weight:600}
.ctn-pb{width:1.25em;height:1.25em;border-radius:50%;background:#0c0c0c;display:grid;place-items:center}
.ctn-pb svg{width:.62em;height:.62em}
.ctn-pa{width:1.3em;height:1.3em;border-radius:50%;background:radial-gradient(circle at 50% 36%,#e9c9ad 0 27%,rgba(0,0,0,0) 28%),radial-gradient(circle at 50% 104%,#3b4a43 0 46%,rgba(0,0,0,0) 47%),#b9c4bd}
.ctn-pl{display:flex;justify-content:space-between;align-items:baseline;margin-top:1.75em}
.ctn-pl b{font-size:.84em;font-weight:600}
.ctn-pl span{font-size:.58em;color:#8c8c8c}
.ctn-pc{display:flex;justify-content:space-between;margin-top:1em}
.ctn-pc span{height:2.7em;padding:0 1em 0 .75em;border-radius:1.4em;background:#f0f0f0;display:inline-flex;align-items:center;gap:.45em;font-size:.6em;font-weight:500;color:#333}
.ctn-pc svg{width:1.35em;height:1.35em}
.ctn-pc span[data-on]{background:var(--ctn-acc);color:#fff}
.ctn-tiles{position:relative;margin-top:1.05em}
.ctn-t1,.ctn-t2{position:relative;height:6.4em;border-radius:1em;padding:1.35em .95em 0;display:grid;grid-template-columns:1fr auto;align-content:start;overflow:hidden}
.ctn-t1{background:#eeeeee}
.ctn-t2{background:var(--ctn-acc);color:#fff;margin-top:.62em;box-shadow:0 1em 2.2em -1.2em var(--ctn-acc)}
.ctn-t1 small,.ctn-t2 small{font-size:.57em;font-weight:500;opacity:.74}
.ctn-t1 b,.ctn-t2 b{font-family:var(--D);font-weight:400;font-size:2.1em;letter-spacing:-.02em;line-height:1;margin-top:.42em;font-variant-numeric:tabular-nums;display:block}
.ctn-t1 em,.ctn-t2 em{align-self:end;font-size:.6em;font-weight:600;letter-spacing:.02em;padding-bottom:.45em}
.ctn-dn{animation:ctn-dn .62s cubic-bezier(.2,.85,.25,1.06) both}
.ctn-up{animation:ctn-up .62s cubic-bezier(.2,.85,.25,1.06) both}
@keyframes ctn-dn{from{transform:translateY(1.5em);opacity:0}to{transform:none;opacity:1}}
@keyframes ctn-up{from{transform:translateY(-1.5em);opacity:0}to{transform:none;opacity:1}}
.ctn-sw{position:absolute !important;left:50%;top:5.71em;width:2em;height:2em;margin-left:-1em;border-radius:50%;background:#fff !important;color:#0c0c0c !important;display:grid !important;place-items:center;z-index:2;box-shadow:0 .2em .7em rgba(0,0,0,.2);transition:transform .2s cubic-bezier(.3,1.4,.5,1)}
.ctn-sw:hover{transform:scale(1.1)}
.ctn-sw:active{transform:scale(.94)}
.ctn-sw svg{width:1.1em;height:1.1em;transition:transform .55s cubic-bezier(.3,1.3,.4,1)}
.ctn-fee{margin-top:.7em;height:3.25em;border:1px solid #1a1a1a;border-radius:1.05em;display:flex;align-items:center;justify-content:space-between;padding:0 1em}
.ctn-fee span{font-size:.62em;font-weight:500}
.ctn-fee b{font-size:.74em;font-weight:600}
.ctn-act{display:flex;align-items:center;justify-content:center;gap:.56em;margin-top:1em}
.ctn-act span{height:2.5em;padding:0 1.5em;border-radius:1.4em;border:1px dashed var(--ctn-acc);display:inline-flex;align-items:center;font-size:.6em;font-weight:500}
.ctn-act span[data-on]{background:var(--ctn-acc);color:#fff;border-style:solid}
.ctn-act i{width:1.7em;height:1.7em;border-radius:50%;background:#f0f0f0;color:#333;display:grid;place-items:center;margin:0 .7em}
.ctn-act svg{width:1em;height:1em}
.ctn-tab{position:absolute;left:.9em;right:.9em;bottom:2.2em;height:2.9em;border-radius:1.1em;background:#fff;box-shadow:0 .2em 1.6em rgba(0,0,0,.12);display:flex;align-items:center;justify-content:space-around;padding:0 .6em}
.ctn-tab i{width:2.3em;height:2.3em;border-radius:50%;display:grid;place-items:center;color:#4a4a4a}
.ctn-tab svg{width:1.12em;height:1.12em}
.ctn-tab i[data-on]{background:#0c0c0c;color:#fff}
.ctn-home{position:absolute;left:50%;bottom:.62em;width:6em;height:.3em;margin-left:-3em;border-radius:1em;background:#0c0c0c}

/* /02 */
.ctn-s2{background:#000;height:50.5cqi}
.ctn-pebs{position:absolute;right:3.2cqi;top:8.6cqi;width:61cqi;height:40cqi}
.ctn-pe{position:absolute !important;border:1px solid #fff !important;border-radius:9cqi;display:grid !important;place-items:center;will-change:transform;--dx:0cqi;--dy:0cqi;--dr:0deg;
  transform:translate(-50%,-50%) translate(var(--dx),var(--dy)) rotate(calc(var(--r) + var(--dr)))}
.ctn-pe span{transform:rotate(calc((var(--r) + var(--dr)) * -1));display:flex;flex-direction:column;align-items:center;font-family:var(--D);font-weight:400;font-size:1.72cqi;line-height:1.17;letter-spacing:-.003em;white-space:nowrap;pointer-events:none}
.ctn-pe[data-on]{background:#fff !important;color:#0a0a0a !important}
.ctn-s[data-off] .ctn-pe{opacity:0}
.ctn-pe{transition:background .35s,color .35s,opacity .5s}

/* /03 */
.ctn-s3{background:#000;height:51cqi}
.ctn-blocks{position:absolute;right:2.7cqi;bottom:4.2cqi;display:flex;align-items:flex-end;gap:3.4cqi}
.ctn-bl{position:relative;display:flex;flex-direction:column;align-items:flex-end}
.ctn-bf{display:flex;flex-direction:column;align-items:flex-end;padding:0 1.1cqi 1cqi 0 !important;margin-right:-.1cqi !important;border-right:1px solid rgba(255,255,255,.6);min-height:12.4cqi;transition:opacity .7s,transform .9s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--i)*.16s + .25s)}
.ctn-bf b{font-family:var(--D);font-weight:300;font-size:4.3cqi;line-height:1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.ctn-bf span{display:flex;flex-direction:column;align-self:flex-start;margin:1cqi 0 0 1.6cqi;font-size:.96cqi;line-height:1.32;white-space:nowrap}
.ctn-bg{position:relative;width:100%;border-radius:32% / 32%;margin-top:-3.1cqi;
  background:radial-gradient(58% 54% at 50% 62%,#050200 0,#1c0c02 22%,color-mix(in srgb,var(--ctn-acc) 46%,#000) 52%,var(--ctn-acc) 88%,color-mix(in srgb,var(--ctn-acc) 86%,#fff) 100%);
  box-shadow:0 0 5cqi -1cqi color-mix(in srgb,var(--ctn-acc) 55%,transparent),inset 0 0 1.4cqi color-mix(in srgb,var(--ctn-acc) 80%,#fff);
  transform-origin:50% 100%;transition:transform 1.25s cubic-bezier(.2,.9,.22,1.06),opacity .6s;transition-delay:calc(var(--i)*.16s + .1s)}
.ctn-bg i{position:absolute;left:25%;right:25%;bottom:0;height:49%;border:1.5px dashed rgba(255,255,255,.92);border-bottom:0;border-radius:32% 32% 0 0 / 38% 38% 0 0}
.ctn-blocks[data-off] .ctn-bg{transform:scale(.34);opacity:0}
.ctn-blocks[data-off] .ctn-bf{opacity:0;transform:translate3d(0,2cqi,0)}
.ctn-bg::after{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(40% 30% at 50% 4%,rgba(255,255,255,.2),rgba(255,255,255,0));animation:ctn-breathe 3.2s ease-in-out infinite;animation-delay:calc(var(--i)*-.9s)}
@keyframes ctn-breathe{0%,100%{opacity:.35}50%{opacity:1}}

/* /04 */
.ctn-s4{background:var(--ctn-g1);padding-bottom:0}
.ctn-gauge{position:absolute;left:43.8cqi;top:12.8cqi;width:19cqi;border-radius:2.2cqi;background:var(--ctn-g2);padding:1.3cqi 1.4cqi 1.7cqi}
.ctn-ring{display:block;width:100%;aspect-ratio:1;cursor:grab;touch-action:none;border-radius:50%;-webkit-user-select:none;user-select:none}
.ctn-ring:focus:not(:focus-visible){outline:none}
.ctn-ring:active{cursor:grabbing}
.ctn-rv{font-family:"Red Hat Display",sans-serif;font-weight:400;font-size:12px;fill:#fff;letter-spacing:-.02em}
.ctn-rl{font-family:"Manrope",sans-serif;font-weight:500;font-size:5.4px;fill:#e8e8e8}
.ctn-gauge p{margin-top:.5cqi;font-size:1.08cqi;line-height:1.3;font-weight:500}
.ctn-col{position:absolute;right:2.7cqi;top:12.8cqi;width:32cqi;display:grid;gap:1cqi}
.ctn-mini{display:grid;grid-template-columns:1fr 1fr;gap:1cqi}
.ctn-bar{border-radius:1.25cqi;background:var(--ctn-g2);padding:1.1cqi 1.15cqi 1.2cqi;transition:opacity .7s .6s,transform .9s cubic-bezier(.2,.9,.25,1.08) .6s}
.ctn-s[data-off] .ctn-bar{opacity:0;transform:translate3d(2cqi,2.4cqi,0)}
.ctn-bar p{display:flex;justify-content:space-between;align-items:baseline}
.ctn-bar p>span{font-size:.96cqi;color:#e4e4e4}
.ctn-bar p>b{font-family:var(--D);font-weight:500;font-size:1.22cqi;font-variant-numeric:tabular-nums}
.ctn-track{height:.9cqi;border-radius:1cqi;background:#3b3b3b;margin-top:.9cqi;overflow:hidden}
.ctn-track i{display:block;height:100%;border-radius:1cqi;background:var(--ctn-acc)}
.ctn-bar .ctn-legs{margin-top:.85cqi}
.ctn-bar .ctn-legs span{display:inline-flex;align-items:center;gap:.5cqi;font-size:.92cqi;color:#fff}
.ctn-legs i{width:.62cqi;height:.62cqi;border-radius:50%;background:var(--ctn-acc)}
.ctn-legs span+span i{background:#8a8a8a}
.ctn-bar .ctn-legs b{font-family:inherit;font-weight:600;font-size:inherit;font-variant-numeric:tabular-nums}
.ctn-mini li{position:relative;padding:1.05cqi 1.05cqi 1.15cqi;border-radius:1.25cqi;background:var(--ctn-g2);transition:opacity .7s,transform .9s cubic-bezier(.2,.9,.25,1.08);transition-delay:calc(var(--i)*.12s + .2s)}
.ctn-s[data-off] .ctn-mini li{opacity:0;transform:translate3d(2cqi,2.4cqi,0)}
.ctn-mini b{display:block;font-family:var(--D);font-weight:500;font-size:1.22cqi;padding-right:2cqi}
.ctn-mini span{position:absolute;right:1cqi;top:1.05cqi;width:1.4cqi;height:1.4cqi;border-radius:50%;background:var(--ctn-acc);display:grid;place-items:center;font-size:.72cqi;font-weight:600}
.ctn-mini p{margin-top:.62cqi;font-size:.96cqi;line-height:1.33;color:#e4e4e4}
.ctn-end{position:relative;margin:31.4cqi -2.7cqi 0 -9.1cqi;padding:6.4cqi 2.7cqi 5.4cqi;background:#000;display:flex;flex-direction:column;align-items:center;text-align:center;overflow:hidden}
.ctn-end h2{position:relative;z-index:1;font-family:var(--D);font-weight:500 !important;font-size:4.62cqi;line-height:1.07;letter-spacing:-.012em;text-shadow:0 .1cqi 1.6cqi rgba(0,0,0,.6)}
.ctn-end .ctn-cta{position:relative;z-index:1;margin-top:2.4cqi;height:3cqi;font-size:1.3cqi;padding:0 1.3cqi 0 1.5cqi !important}
.ctn-end img{position:absolute;left:50%;top:50%;width:64cqi;height:auto;transform:translate(-50%,-50%);opacity:.55;-webkit-mask-image:radial-gradient(closest-side,#000 30%,transparent 96%);mask-image:radial-gradient(closest-side,#000 30%,transparent 96%);pointer-events:none}
.ctn-s[data-off] .ctn-end>h2,.ctn-s[data-off] .ctn-end>button{opacity:1;transform:none}
.ctn-foot{margin:0 -2.7cqi 0 -9.1cqi;padding:1.5cqi 2.7cqi 1.7cqi;background:#000;border-top:1px solid rgba(255,255,255,.12);display:flex;align-items:center;justify-content:space-between;font-size:.92cqi;color:#a6a6a6}
.ctn-foot .ctn-logo{position:static;color:#fff;font-size:1.15cqi}

/* ---------------------------------------------------------------- a phone: one column, every section */
@container (max-width:700px){
  .ctn-wide{display:none}.ctn-tall{display:block}
  .ctn-nav{height:15cqi}
  .ctn-logo{left:5cqi;top:4.6cqi;font-size:4.6cqi;gap:1.6cqi}
  .ctn-mark{width:6cqi;height:6cqi}
  .ctn-notch,.ctn-switch,.ctn-rail,.ctn-new,.ctn-down,.ctn-lead .ctn-line{display:none !important}
  .ctn-right{right:5cqi;top:3.9cqi}
  .ctn-cta{height:9.4cqi;font-size:3.9cqi;gap:2cqi;padding:0 3.6cqi 0 4cqi !important;border-radius:6cqi}
  .ctn-cta .ctn-ar{font-size:4cqi}
  .ctn-lead{left:5cqi;right:5cqi;width:auto;top:auto;bottom:47cqi;text-align:center}
  .ctn-lead p{font-size:4.1cqi;line-height:1.35;max-width:74cqi;margin:0 auto}
  .ctn-h1{top:45%;font-size:9.9cqi;line-height:1.08}
  .ctn-chip{top:auto;bottom:66cqi;border-radius:3.6cqi;padding:1.8cqi 5cqi 2cqi !important}
  .ctn-chip b{font-size:5.6cqi}.ctn-chip span{font-size:2.9cqi}
  .ctn-glass{left:5cqi;right:5cqi;width:auto;bottom:5cqi;height:35cqi;border-radius:6cqi;padding:4.4cqi 4.6cqi 0}
  .ctn-glass p{font-size:3.3cqi}
  .ctn-glass>button{right:3.6cqi;top:3.6cqi;width:11cqi;height:11cqi;font-size:4.4cqi}
  .ctn-glass>b{font-size:6.2cqi;margin-top:2.4cqi}.ctn-glass>b br{display:none}
  .ctn-glass>div{left:4.6cqi;right:4.6cqi;bottom:4cqi;font-size:3.1cqi;gap:3cqi}
  .ctn-glass>div i{width:3cqi;height:3cqi}

  .ctn-s{padding:13cqi 5cqi 0}
  .ctn-no{position:static;display:block;font-size:4.4cqi;margin-bottom:3cqi}
  .ctn-h2{font-size:6.3cqi;line-height:1.2}
  .ctn-pill{height:10.4cqi;font-size:3.9cqi;gap:3.4cqi;padding:0 4cqi 0 4.6cqi !important;border-radius:6cqi}
  .ctn-side2,.ctn-side{position:static;width:auto;margin-top:5cqi}
  .ctn-side2 p,.ctn-side p,.ctn-sub{font-size:4.2cqi;line-height:1.4}
  .ctn-side2 .ctn-pill,.ctn-side .ctn-pill{margin:5cqi 0 0}
  .ctn-sub{margin-top:4cqi}
  .ctn-s1,.ctn-s2,.ctn-s3{height:auto;padding-bottom:14cqi}
  .ctn-ph{position:relative;left:auto;top:auto;font-size:3.5cqi;margin:9cqi auto 0}
  .ctn-cards{position:static;width:auto;height:auto;display:grid;gap:3cqi;margin-top:9cqi}
  .ctn-cards li,.ctn-cards li:nth-child(n){position:relative;left:auto;top:auto;width:auto;padding:4.4cqi 4.4cqi 4.8cqi;border-radius:4.4cqi}
  .ctn-cards b,.ctn-mini b{font-size:4.6cqi;padding-right:9cqi}
  .ctn-cards span,.ctn-mini span{right:4cqi;top:4.2cqi;width:6cqi;height:6cqi;font-size:2.8cqi}
  .ctn-cards p,.ctn-mini p{font-size:3.8cqi;margin-top:2cqi;line-height:1.4}
  .ctn-pebs{position:relative;right:auto;top:auto;width:90cqi;height:112cqi;margin:6cqi 0 0}
  .ctn-pe{border-radius:30cqi}
  .ctn-pe:nth-child(1){left:50cqi !important;top:16cqi !important;width:66cqi !important;height:27cqi !important;--r:-10deg !important}
  .ctn-pe:nth-child(2){left:40cqi !important;top:42.5cqi !important;width:66cqi !important;height:27cqi !important;--r:8deg !important}
  .ctn-pe:nth-child(3){left:51cqi !important;top:69cqi !important;width:66cqi !important;height:27cqi !important;--r:-7deg !important}
  .ctn-pe:nth-child(4){left:40cqi !important;top:95.5cqi !important;width:66cqi !important;height:27cqi !important;--r:9deg !important}
  .ctn-pe span{font-size:4.5cqi}
  .ctn-blocks{position:static;margin-top:10cqi;gap:3cqi;justify-content:space-between}
  .ctn-bl:nth-child(1){width:23cqi !important}.ctn-bl:nth-child(2){width:28.5cqi !important}.ctn-bl:nth-child(3){width:33cqi !important}
  .ctn-bl:nth-child(1) .ctn-bg{height:23cqi !important}.ctn-bl:nth-child(2) .ctn-bg{height:28.5cqi !important}.ctn-bl:nth-child(3) .ctn-bg{height:33cqi !important}
  .ctn-bf{min-height:0;padding:0 2cqi 3cqi 0 !important;border-right:0}
  .ctn-bf b{font-size:9.6cqi}
  .ctn-bf span{margin:1.4cqi 0 0;font-size:2.9cqi;align-self:flex-end;align-items:flex-end;text-align:right}
  .ctn-bg{margin-top:0}
  .ctn-gauge{position:static;width:auto;margin-top:9cqi;border-radius:6cqi;padding:6cqi 12cqi 6cqi}
  .ctn-gauge p{font-size:3.9cqi;margin-top:2cqi;text-align:center}
  .ctn-wire{display:none}
  .ctn-col{position:static;width:auto;gap:3cqi;margin-top:3cqi}
  .ctn-mini{grid-template-columns:1fr;gap:3cqi}
  .ctn-bar{border-radius:4.4cqi;padding:4.4cqi 4.4cqi 4.8cqi}
  .ctn-bar p>span{font-size:3.8cqi}.ctn-bar p>b{font-size:4.6cqi}
  .ctn-track{height:3cqi;border-radius:3cqi;margin-top:3cqi}
  .ctn-bar .ctn-legs{margin-top:3cqi}
  .ctn-bar .ctn-legs span{font-size:3.4cqi;gap:1.6cqi}.ctn-legs i{width:2.2cqi;height:2.2cqi}
  .ctn-mini li{padding:4.4cqi 4.4cqi 4.8cqi;border-radius:4.4cqi}
  .ctn-end{margin:12cqi -5cqi 0;padding:20cqi 5cqi 18cqi}
  .ctn-end h2{font-size:9.6cqi}
  .ctn-end .ctn-cta{height:11cqi;font-size:4.2cqi;margin-top:7cqi;padding:0 4.4cqi 0 5cqi !important}
  .ctn-end img{width:150cqi}
  .ctn-foot{margin:0 -5cqi;padding:6cqi 5cqi 8cqi;flex-direction:column;align-items:flex-start;gap:2.4cqi;font-size:3.2cqi}
  .ctn-foot .ctn-logo{font-size:4.4cqi}
}
@media (prefers-reduced-motion:reduce){
  .ctn-root *,.ctn-root *::before,.ctn-root *::after{animation:none !important;transition:none !important}
}
`;

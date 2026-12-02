// The figure: five scenes along x. A wing trailing a vortex from each tip (dots spiraling down the wake); a side view
// of a section in the downwash, its lift tilted back into induced drag; elliptic and rectangular wings with their
// lift along the span (red bars) and downwash (blue arrows) from lifting-line theory; two wings of equal area and
// different aspect ratio beside induced drag against C_L; and the lift slope of finite wings.
// Red: lift and induced drag. Blue: the air, the downwash. Metres, y up, the span along z; numbers from model.js.
import * as THREE from 'three';
import { part, box, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { graphBoard, curve, dot, rod, setRod, putAt } from '../kit.js';
import { airfoilSolid, dots } from '../aero.js';
import { naca4 } from '../flow.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

export const ST = { vortex: 0, downwash: 22, distribution: 44, aspect: 66, slope: 90 };
const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const SEC = naca4(0.02, 0.4, 0.12, 60);

// a flat wing of planform chord(z) over span b, leading edge straight along z at x = x0, at height y
function planform(parent, { x0, y, b, chord, name, pal = 'paper', t = 0.04, n = 64 }) {
  const sh = new THREE.Shape(); sh.moveTo(-b / 2, 0);
  for (let i = 0; i <= n; i++) { const z = -b / 2 + b * i / n; sh.lineTo(z, chord(z)); }
  sh.lineTo(b / 2, 0); sh.lineTo(-b / 2, 0);
  const geo = new THREE.ExtrudeGeometry(sh, { depth: t, bevelEnabled: false }).rotateX(Math.PI / 2).rotateY(Math.PI / 2);   // shape x → span (−z), shape y → chord (+x)
  return part(parent, geo, { pal, tone: 'hi', name, pos: [x0, y + t / 2, 0] });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = 0;
  const label = (cls, html, at, text) => labels.push({ cls, html, at, text });
  const ar = (parent, pal, name, s = 1) => arrow(parent, pal, { r: 0.022 * s, head: 0.13 * s, headR: 0.055 * s, name });

  // two trailing vortices behind a wing whose tips sit at z = ±zt: particles spiral outboard-up, inboard-down
  function vortices(parent, { x0, y0, zt, rMax = 0.45, n = M.VORTEX.n, T = M.VORTEX.T, spin = M.VORTEX.spin, v = M.VORTEX.V, sink = 0.06 }) {
    const D = dots(parent, 2 * n, { r: 0.028 });
    const P = Array.from({ length: n }, (_, k) => ({ r: 0.08 + rMax * ((k * 0.618) % 1), ph: 2 * Math.PI * ((k * 0.381) % 1), off: k / n }));
    return c => { D.begin();
      for (const side of [-1, 1]) for (const p of P) {
        const age = ((c / T + p.off) % 1) * T, a = p.ph + 2 * Math.PI * spin * age * 0.25 / Math.max(p.r, 0.15);   // faster near the core
        D.put(x0 + v * age, y0 - sink * age + p.r * Math.sin(a), side * (zt + p.r * Math.cos(a)));
      }
      D.end(); };
  }

  // =====================================================================================
  // 0 · a wing trailing its tip vortices
  { const X = ST.vortex, b = 6, c = 1.0, Y = 1.2;
    const g = asm('vortex', root, { title: "सिरा-भँवर (tip vortices)", sub: "नीचे का उच्च दाब सिरों के चारों ओर बह जाता है" });
    airfoilSolid(g, SEC, { s: c, span: b, at: [X - c, Y, 0], pivot: [0, 0], rot: 4 * M.DEG, name: "पंख" });
    const V0 = vortices(root, { x0: X + 0.05, y0: Y - 0.02, zt: b / 2 - 0.1 });
    updates.push(cc => V0(cc));
    // the spill round each tip: small arrows from under the wing, round the tip, onto the top
    for (const s of [-1, 1]) for (const [dz, dy] of [[0.25, -0.2], [0.42, 0.0], [0.25, 0.2]]) {
      const a = ar(g, 'blue', "सिरे के चारों ओर बहती हवा", 0.5); const from = V(X - 0.5, Y + dy, s * (b / 2 + dz - 0.2));
      setArrow(a, from, V(0, dy < 0 ? 0.14 : dy > 0 ? 0 : 0.14, dy > 0 ? -s * 0.18 : dy < 0 ? s * 0.12 : 0));
    }
    label('mark', "सिरा-भँवर", () => V(X + 3.5, Y + 0.7, b / 2));
    label('mark', "सिरा-भँवर", () => V(X + 3.5, Y + 0.7, -b / 2));
    label('mark', "नीचे अधिक दाब, ऊपर कम", () => V(X - 0.6, Y - 0.6, 0));
  }

  // =====================================================================================
  // 1 · a section in the downwash: the local wind tilts down by α_i, the lift tilts back by α_i
  { const X = ST.downwash, c = 2.2, Y = 1.6, k = 5;   // the induced angle drawn 5 times larger than it is
    const ai = M.FLIGHT.ai * k, Lk = 1.9;
    const g = asm('downwash', root, { title: "अधोप्रवाह और प्रेरित कर्षण", sub: "प्रेरित कोण से पीछे झुका उत्थापक बल" });
    airfoilSolid(g, SEC, { s: c, span: 0.6, at: [X - c * 0.25, Y, 0], pivot: [0.25, 0], rot: 5 * M.DEG, name: "पंख-परिच्छेद" });
    const o = V(X, Y + 0.05, 0.4), vlen = 1.8;
    setArrow(ar(g, 'blue', "मुक्त धारा V∞"), V(X - 3.4, Y - 0.6, 0.4), V(vlen, 0, 0));
    setArrow(ar(g, 'blue', "अधोप्रवाह w", 0.8), V(X - 3.4 + vlen, Y - 0.6, 0.4), V(0, -vlen * Math.tan(ai), 0));
    setArrow(ar(g, 'blue', "स्थानीय आपेक्षिक पवन", 0.8), V(X - 3.4, Y - 0.6, 0.4), V(vlen, -vlen * Math.tan(ai), 0));
    const Lr = V(-Lk * Math.sin(ai), Lk * Math.cos(ai), 0);   // square to the local wind: tilted back
    setArrow(ar(g, 'red', "स्थानीय उत्थापक बल"), o, Lr);
    setArrow(ar(g, 'ink', "उत्थापक बल L (V∞ के लंबवत)", 0.8), o, V(0, Lk * Math.cos(ai), 0));
    setArrow(ar(g, 'red', "प्रेरित कर्षण Dᵢ", 0.8), o.clone().add(V(0.02, 0, 0)), V(-Lk * Math.sin(ai), 0, 0));
    label("vec blue", "<i>V</i><sub>∞</sub>", () => V(X - 2.6, Y - 0.85, 0.4));
    label("vec blue", "<i>w</i>", () => V(X - 1.4, Y - 0.75, 0.4));
    label("vec red", "स्थानीय उत्थापक बल", () => V(X - 0.9, Y + Lk + 0.15, 0.4));
    label('vec', "<i>L</i>", () => V(X + 0.18, Y + Lk - 0.2, 0.4));
    label("vec red", "<i>D<sub>i</sub></i>", () => V(X - Lk * Math.sin(ai) - 0.25, Y + 0.25, 0.4));
    label('mark', `α<sub><i>i</i></sub> ×${k} बड़ा खींचा गया`, () => V(X - 2.5, Y - 1.15, 0.4));
  }

  // =====================================================================================
  // 2 · elliptic and rectangular wings: lift along the span, and the downwash
  { const X = ST.distribution, b = M.RECT.b * 0.6, s = 0.6;   // drawn at 0.6 scale; bars 1.3 m per 0.0698 of Γ/(bV), arrows 2 m per radian of downwash angle per radian of α
    const g = asm('distribution', root, { title: "प्रस्तार के साथ उत्थापक बल", sub: "दीर्घवृत्तीय: एकसमान अधोप्रवाह, सबसे कम प्रेरित कर्षण" });
    for (const [W, chord, z0, nm] of [[M.ell, M.ellChord(M.RECT.b, M.RECT.b * M.RECT.c), -1.6, "दीर्घवृत्तीय पंख"], [M.rect, () => M.RECT.c, 1.6, "आयताकार पंख"]]) {
      const grp = new THREE.Group(); grp.position.set(X, z0 < 0 ? 2.9 : 0, 0); g.add(grp);
      // the planform lies flat (span along x here, so the camera sees it side on): rotate the group
      grp.rotation.y = Math.PI / 2;
      planform(grp, { x0: -chord(0) * s / 2, y: 1.0, b, chord: z => chord(z / s) * s, name: nm });
      for (let i = 0; i < 25; i++) { const z = -b / 2 + b * (i + 0.5) / 25, zz = z / s;
        const h = W.gam(zz) / M.ALPHA * 1.3;
        part(grp, box(0.04, Math.max(h, 0.002), b / 25 * 0.8, 0.004), { pal: 'red', tone: 'hi', pos: [0.4, 1.1 + h / 2, z], name: "प्रति इकाई प्रस्तार उत्थापक बल" });
        const wl = W.w(zz) / M.ALPHA * 2.0;
        setArrow(ar(grp, 'blue', "अधोप्रवाह", 0.4), V(-0.9, 0.9, z), V(0, -Math.min(wl, 1.4), 0));
      }
      label('mark', `${nm.toLowerCase()} · <i>e</i> = ${f(W.e, 3)}`, () => grp.localToWorld(V(0, 1.2, b / 2 + 1.5)));
    }
  }

  // =====================================================================================
  // 3 · aspect ratio: two wings of the same area, and C_Di against C_L
  { const X = ST.aspect, s = 0.18;
    const g = asm('aspect', root, { title: "पक्षानुपात (aspect ratio)", sub: "लंबा, पतला पंख: कम प्रेरित कर्षण" });
    const wings = [[M.RECT, M.rect, -1.0], [M.GLIDER, M.glider, 1.2]];
    for (const [Wd, W, dz] of wings) {
      const grp = new THREE.Group(); grp.position.set(X - 2.0, 2.2 + dz, 0); grp.rotation.x = Math.PI / 2; g.add(grp);   // flat to the camera: span across, chord up
      part(grp, new THREE.BoxGeometry(Wd.b * s, 0.03, Wd.c * s), { tone: 'hi', name: `पंख, AR ${W.AR.toFixed(2)}` });
      label('mark', `<i>AR</i> = ${f(W.AR, 2)}, समान क्षेत्रफल`, () => grp.localToWorld(V(0, 0, -0.45)));
    }
    const B = graphBoard(root, { at: [X + 0.4, 0.4, 0], x: [0, 1.5], y: [0, 12], unit: [3.0, 0.32], grid: [0.1, 1], ticks: [0.5, 4] });
    labels.push(...B.tickLabels({ xName: "<i>C<sub>L</sub></i>", yName: "<i>C<sub>D,i</sub></i> × 100" }));
    curve(B, g, CL => 100 * M.cdi(CL, M.rect.e, M.rect.AR), 0, 1.5, { r: 0.03, name: `AR ${f(M.rect.AR, 2)}` });
    curve(B, g, CL => 100 * M.cdi(CL, M.glider.e, M.glider.AR), 0, 1.5, { r: 0.03, pal: 'blue', name: `AR ${f(M.glider.AR, 0)}` });
    label('vec', `<i>AR</i> ${f(M.rect.AR, 2)}`, () => B.P(1.1, 100 * M.cdi(1.1, M.rect.e, M.rect.AR) + 1));
    label("vec blue", `<i>AR</i> ${f(M.glider.AR, 0)}`, () => B.P(1.25, 100 * M.cdi(1.25, M.glider.e, M.glider.AR) + 1));
    const d1 = dot(g, { r: 0.08, name: "यह C_L" }), d2 = dot(g, { pal: 'blue', r: 0.08, name: "यह C_L" });
    updates.push(c => { const CL = M.arCL(c); putAt(B, d1, CL, 100 * M.cdi(CL, M.rect.e, M.rect.AR)); putAt(B, d2, CL, 100 * M.cdi(CL, M.glider.e, M.glider.AR)); });
  }

  // =====================================================================================
  // 4 · the lift slope: infinite wing, AR 25, 6.25 and 3 (lifting line, rectangular)
  { const X = ST.slope;
    const B = graphBoard(root, { at: [X - 1.4 + 2 * 0.25, 0.8, 0], x: [-2, 12], y: [-0.2, 1.3], unit: [0.25, 2.6], grid: [1, 0.1], ticks: [2, 0.4] });
    labels.push(...B.tickLabels({ xName: "α − α<sub>L0</sub> (°)", yName: "<i>C<sub>L</sub></i>" }));
    const g = asm('slope', root, { title: "परिमित पंख की उत्थापक ढलान", sub: "अधोप्रवाह कोण का कुछ भाग छीन लेता है" });
    curve(B, g, a => M.A0 * a * M.DEG, -2, 12, { r: 0.02, pal: 'dark', tone: 'mid', name: "एयरफ़ॉइल, प्रति रेडियन 2π" });
    for (const { AR, ll } of M.SLOPES) { curve(B, g, a => ll * a * M.DEG, -2, 12, { r: 0.028, pal: AR === 6.25 ? 'red' : 'ink', name: `आयताकार पंख, AR ${AR}` });
      label(AR === 6.25 ? "vec red" : 'vec', `${AR}`, () => B.P(12.5, ll * 12 * M.DEG + 0.02)); }
    label('vec', '∞', () => B.P(10.2, M.A0 * 10.5 * M.DEG));
    label('mark', "आस्पेक्ट रेशियो", () => B.P(12.3, 1.27));
    const d = dot(g, { pal: 'red', r: 0.08, name: "यह कोण" }), ll = M.SLOPES.find(s => s.AR === 6.25).ll;
    updates.push(c => { const a = M.slopeA(c); putAt(B, d, a / M.DEG, ll * a); });
  }

  return { labels, update(s) { now = s.c; for (const u of updates) u(s.c); } };
}

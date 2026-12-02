// Design Technology's kit: the shapes every chapter draws with, on the engine's parts. A person is a paper figure seen
// from the side, posed by its joint angles (anthropometrics, seats, workstations, wheelchairs); a dimension line is the
// draughtsman's: two arrowheads between extension lines, with its label placed by the chapter; products are simple
// paper solids built by the chapters. Colour is the chapter's (red the subject of the page, blue the second thing).
// Chapters reach this as ../dt.js; graphs go on calculus's graph paper (../kit.js).
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, V } from './engine/parts.js';
import { BODY, HIP_STAND } from './anthro.js';

export { V, BODY, HIP_STAND };
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
// fade in and out at a run's ends, so a loop closes on nothing
export const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
// labels: a fixed one, and one whose text and place are read each frame (place null hides it)
export const mark = (html, at, cls = 'mark') => ({ cls, html, at });
export const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
export const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

const UP = V(0, 1, 0), D = V();
// a box that stays where it is built (and springs out by ex when its assembly opens)
export const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, mat, r = 0.04 } = {}) => part(parent, box(w, h, d, r), { pal, tone, name, pos, ex, mat });
// a unit-height cylinder moved to run from A to B (setStick), and one built once between two points (stick)
export const setStick = (m, A, B) => { D.subVectors(B, A); const L = D.length(); m.position.copy(A).addScaledVector(D, 0.5); m.scale.set(1, Math.max(L, 1e-4), 1); if (L > 1e-6) m.quaternion.setFromUnitVectors(UP, D.normalize()); };
export const stick = (parent, A, B, r, { r2 = r, pal = 'paper', tone = 'mid', name, ex, mat, seg = 16 } = {}) => { const m = part(parent, cyl(r, 1, seg, r2), { pal, tone, name, ex, mat }); setStick(m, A, B); return m; };
// a material that fades: its own clone, so fading one thing fades nothing else
export const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };
export const fade = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.01; };
// a flat outline cut out of paper, given depth and centred on z
export const cut = (poly, depth, bevel = 0.04) => new THREE.ExtrudeGeometry(new THREE.Shape(poly.map(p => new THREE.Vector2(p[0], p[1]))), { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 6 }).translate(0, 0, -depth / 2);

// ---------- a person, side view ----------
// Segment lengths as fractions of stature H, from ./anthro.js (Drillis and Contini's proportions).
const down = (a, s) => V(Math.sin(a) * s, -Math.cos(a) * s, 0), upv = (a, s) => V(Math.sin(a) * s, Math.cos(a) * s, 0);
// joint positions (in units of H, relative to the hip joint) for a pose. Angles in radians: trunk and neck lean
// forward from vertical; sh swings the upper arm forward and up from hanging (π = straight overhead); el bends the
// elbow; hip swings the thigh forward (π/2 = seated); knee bends it back (π/2 = shin vertical when seated).
export function joints({ trunk = 0, neck = 0, sh = 0, el = 0, hip = 0, knee = 0 } = {}) {
  const B = BODY, hp = V();
  const S = upv(trunk, B.trunk), C = S.clone().add(upv(trunk + neck, B.neck)), E = S.clone().add(down(sh, B.upper));
  const W = E.clone().add(down(sh + el, B.fore)), T = W.clone().add(down(sh + el, B.hand)), K = down(hip, B.thigh), A = K.clone().add(down(hip - knee, B.shank));
  return { hip: hp, shoulder: S, head: C, elbow: E, wrist: W, tip: T, grip: W.clone().add(down(sh + el, B.hand / 2)), knee: K, ankle: A };
}
// person(parent, { pal, tone, name }) → { g, set(pose, hipAt: V (world), H: world stature), at(name) → world V }
// The figure is built once at unit stature and scaled; far-side limbs sit behind the trunk, near-side in front.
export function person(parent, { pal = 'paper', tone = 'mid', name = "Persona", mat } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const o = { pal, tone, mat }, B = BODY, seg = [], bits = [];
  const limb = (r, r2, z, nm) => { const m = part(g, cyl(r, 1, 16, r2), { ...o, name: `${name}: ${nm}` }); m.userData.home = null; seg.push([m, z]); return m; };
  const ballAt = (r, s, nm) => { const m = part(g, new THREE.SphereGeometry(r, 24, 16), { ...o, name: `${name}: ${nm}` }); m.scale.set(...s); m.userData.home = null; bits.push(m); return m; };
  const torso = part(g, box(0.13, 0.33, 0.2, 0.06), { ...o, name: `${name}: tronco` }); torso.userData.home = null;
  const head = ballAt(B.head, [0.95, 1.1, 0.9], 'head'), neckM = limb(0.03, 0.026, 0, 'neck');
  const L = [-1, 1].map(s => ({ s, thigh: limb(0.05, 0.034, 0.055 * s, 'thigh'), shank: limb(0.032, 0.022, 0.055 * s, "pierna inferior"), foot: ballAt(0.05, [1.5, 0.45, 0.65], 'foot'),
    upper: limb(0.028, 0.024, 0.115 * s, "brazo"), fore: limb(0.024, 0.018, 0.115 * s, 'forearm'), hand: ballAt(0.03, [0.7, 1.5, 0.55], 'hand') }));
  let j = joints(), H = 1, base = V();
  const W = p => V(base.x + p.x * H, base.y + p.y * H, base.z + p.z * H);
  const P = (p, z) => V(p.x, p.y, z);
  g.set = (pose, hipAt, h) => {
    j = joints(pose); H = h; base.copy(hipAt);
    g.position.copy(hipAt); g.scale.setScalar(h);
    const mid = j.shoulder.clone().multiplyScalar(0.5);
    torso.position.copy(mid); torso.rotation.z = -(pose.trunk || 0);
    head.position.copy(j.head); setStick(neckM, j.shoulder.clone().add(upv(pose.trunk || 0, 0.02)), j.head);
    for (const l of L) {
      setStick(l.thigh, P(j.hip, 0.055 * l.s), P(j.knee, 0.055 * l.s)); setStick(l.shank, P(j.knee, 0.055 * l.s), P(j.ankle, 0.055 * l.s));
      l.foot.position.set(j.ankle.x + 0.04, j.ankle.y - 0.02, 0.055 * l.s);
      setStick(l.upper, P(j.shoulder, 0.115 * l.s), P(j.elbow, 0.115 * l.s)); setStick(l.fore, P(j.elbow, 0.115 * l.s), P(j.wrist, 0.115 * l.s));
      l.hand.position.set(j.grip.x, j.grip.y, 0.115 * l.s); l.hand.rotation.z = Math.atan2(j.tip.x - j.wrist.x, -(j.tip.y - j.wrist.y));
    }
  };
  const at = k => W(j[k]);
  g.set({}, V(0, HIP_STAND, 0), 1);
  return { g, set: g.set, at, j: () => j };
}

// ---------- a dimension line ----------
// dim(parent, { pal }) → { g, set(A, B, off: V) , mid: V }: arrowheads at A + off and B + off, thin extension lines
// from A and B out to them. The label is the chapter's, placed at mid.
export function dim(parent, { pal = 'blue', name = "Dimensión", r = 0.025, head = 0.22, headR = 0.09 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const a = arrow(g, pal, { r, head, headR, name }), b = arrow(g, pal, { r, head, headR, name });
  const e1 = part(g, cyl(r * 0.45, 1, 8), { pal, tone: 'mid', name: `${name}: línea de extensión` }), e2 = part(g, cyl(r * 0.45, 1, 8), { pal, tone: 'mid', name: `${name}: línea de extensión` });
  e1.userData.home = e2.userData.home = null;
  const out = { g, mid: V(), A: V(), B: V() };
  out.set = (A, B, off = V()) => {
    const pa = A.clone().add(off), pb = B.clone().add(off), m = pa.clone().lerp(pb, 0.5), n = off.length() > 1e-6 ? off.clone().normalize().multiplyScalar(0.15) : V();
    out.mid.copy(m); out.A.copy(pa); out.B.copy(pb);
    setArrow(a, m, pa.clone().sub(m)); setArrow(b, m, pb.clone().sub(m));
    e1.visible = e2.visible = off.length() > 0.05;
    if (e1.visible) { setStick(e1, A, pa.clone().add(n)); setStick(e2, B, pb.clone().add(n)); }
  };
  return out;
}

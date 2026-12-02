// AP Art History kit: the shapes the ten units share, as paper solids, so every chapter's figures read as one book.
// A work is never drawn as a picture in the figure (its picture is the plate in the text, plates.js); the figure takes it
// apart instead: a building as a paper model (columns, arches, vaults, domes, towers, stepped platforms) that can be
// cut open, a flat work as a blank board carrying its composition (the guides: orthogonals to a vanishing point, the
// axis of a pose, a triangle of figures, registers), a figure in the round as a jointed paper mannequin that takes the
// pose (frontal stance, contrapposto, seated), and a work's place and date on a map (../maps.js, ../geo.js) or a
// timeline. Colour code, the same in every chapter: red is what the page is about (the one feature, the line of the
// composition, the moving part), blue a second thing set against it (the older form, the other work in a comparison),
// paper and base the rest; a world.js states what red and blue mean on its pages.
//
// Every builder takes a parent group and returns its parts (or a group), sitting on y = 0 at `at`, facing +z (the
// camera's usual side). Names are human ("Doric column", "Dome"): they are shown on hover and sent to the tutor.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V } from './engine/parts.js';
import { rod, setRod, dot } from './kit.js';

export { V };
const TAU = 2 * Math.PI;

// ---------- ground ----------
// a low board under a scene: the page's floor, so solids don't float
export const ground = (parent, { at = [0, 0, 0], w = 10, d = 7, name = "Tanah" } = {}) =>
  part(parent, box(w, 0.1, d, 0.03), { pal: 'board', tone: 'faint', name, pos: [at[0], at[1] - 0.05, at[2]] });

// ---------- architecture ----------
// a column: base, shaft (tapering a little), capital. order: 'doric' (a cushion and a square slab), 'ionic' (two
// scrolls), 'corinthian' (a bell), 'plain' (a block); fluting is left to the plate
export function column(parent, { at = [0, 0, 0], h = 2, r = 0.14, order = 'doric', pal = 'paper', tone = 'mid', name = "Lajur", ex = [0, 0, 0] } = {}) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  const capH = order === 'corinthian' ? 0.32 * h / 2 : 0.18 * h / 2, baseH = order === 'doric' ? 0 : 0.05 * h;
  if (baseH) part(g, cyl(r * 1.3, baseH, 24), { pal, tone, name: `${name} (tapak)`, pos: [0, baseH / 2, 0], ex });
  const sh = h - capH - baseH;
  part(g, cyl(r, sh, 24, r * 0.82), { pal, tone, name, pos: [0, baseH + sh / 2, 0], ex });
  const y = baseH + sh;
  if (order === 'doric') { part(g, cyl(r * 1.25, capH * 0.5, 24, r * 0.85), { pal, tone, name: `${name} (kepala tiang)`, pos: [0, y + capH * 0.25, 0], ex }); part(g, box(r * 2.7, capH * 0.5, r * 2.7, 0.01), { pal, tone, name: `${name} (kepala tiang)`, pos: [0, y + capH * 0.75, 0], ex }); }
  else if (order === 'ionic') { part(g, box(r * 2.6, capH * 0.45, r * 2, 0.01), { pal, tone, name: `${name} (kepala tiang)`, pos: [0, y + capH * 0.6, 0], ex }); for (const s of [-1, 1]) part(g, cyl(capH * 0.45, r * 2, 18).rotateX(Math.PI / 2), { pal, tone, name: `${name} (volut)`, pos: [s * r * 1.3, y + capH * 0.45, 0], ex }); }
  else if (order === 'corinthian') { part(g, cyl(r * 1.35, capH * 0.8, 24, r * 0.85), { pal, tone, name: `${name} (kepala tiang)`, pos: [0, y + capH * 0.4, 0], ex }); part(g, box(r * 2.8, capH * 0.2, r * 2.8, 0.01), { pal, tone, name: `${name} (kepala tiang)`, pos: [0, y + capH * 0.9, 0], ex }); }
  else part(g, box(r * 2.4, capH, r * 2.4, 0.01), { pal, tone, name: `${name} (kepala tiang)`, pos: [0, y + capH / 2, 0], ex });
  return g;
}
// a row of n columns from x0 to x1 (at z), returning the groups
export const colonnade = (parent, n, { x0 = -3, x1 = 3, z = 0, y = 0, ...o } = {}) =>
  Array.from({ length: n }, (_, i) => column(parent, { ...o, at: [n > 1 ? x0 + (x1 - x0) * i / (n - 1) : (x0 + x1) / 2, y, z] }));

// a gable roof (a triangular prism) w wide (x), d deep (z), rising h: a temple's pediment and roof
export function gable(parent, { at = [0, 0, 0], w = 4, d = 6, h = 0.8, pal = 'paper', tone = 'mid', name = "Bumbung", ex = [0, 0.6, 0] } = {}) {
  const s = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, h)]);
  const geo = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2);
  return part(parent, geo, { pal, tone, name, pos: at, ex });
}
// a round arch (w span, h to the crown, t thick through, d deep): a gateway, a bay of an arcade, an aqueduct
export function arch(parent, { at = [0, 0, 0], w = 1, h = 1.4, t = 0.25, d = 0.4, pal = 'paper', tone = 'mid', name = "Gerbang lengkung", ex = [0, 0, 0] } = {}) {
  const r = w / 2, spring = h - r, s = new THREE.Shape();
  s.moveTo(-r - t, 0); s.lineTo(-r - t, h + t * 0.4); s.lineTo(r + t, h + t * 0.4); s.lineTo(r + t, 0); s.lineTo(r, 0); s.lineTo(r, spring);
  s.absarc(0, spring, r, 0, Math.PI, false); s.lineTo(-r, 0); s.lineTo(-r - t, 0);
  const geo = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 24 }).translate(0, 0, -d / 2);
  return part(parent, geo, { pal, tone, name, pos: at, ex });
}
// a barrel vault: half a hollow cylinder along z (span w, length len, shell t), springing at height y0
export function vault(parent, { at = [0, 0, 0], w = 2, len = 4, t = 0.12, pal = 'paper', tone = 'mid', name = "Bumbung gerbang silinder", ex = [0, 0.5, 0], opacity } = {}) {
  const r = w / 2, s = new THREE.Shape();
  s.absarc(0, 0, r + t, 0, Math.PI, false); s.lineTo(-r, 0); s.absarc(0, 0, r, Math.PI, 0, true); s.lineTo(r + t, 0);
  const geo = new THREE.ExtrudeGeometry(s, { depth: len, bevelEnabled: false, curveSegments: 28 }).translate(0, 0, -len / 2);
  return part(parent, geo, { pal, tone, name, pos: at, ex, ...(opacity ? { mat: shadeMat(pal, { opacity }) } : {}) });
}
// a dome: a hemisphere of radius r (rise k·r), optionally with an oculus (a hole at the top, angle in radians)
export function dome(parent, { at = [0, 0, 0], r = 1, k = 1, oculus = 0, pal = 'paper', tone = 'mid', name = "Kubah", ex = [0, 0.8, 0], open = false } = {}) {
  const geo = new THREE.SphereGeometry(r, 40, 20, 0, TAU, oculus, Math.PI / 2 - oculus).scale(1, k, 1);
  const m = part(parent, geo, { pal, tone, name, pos: at, ex });
  if (open) m.material = m.material.clone(), m.material.side = THREE.DoubleSide;
  return m;
}
// a drum (the cylinder a dome sits on) or a round tower
export const drum = (parent, { at = [0, 0, 0], r = 1, h = 0.5, pal = 'paper', tone = 'mid', name = "Dram", ex = [0, 0.4, 0], seg = 40 } = {}) =>
  part(parent, cyl(r, h, seg), { pal, tone, name, pos: [at[0], at[1] + h / 2, at[2]], ex });
// a true pyramid: square base b, height h, its faces toward ±x and ±z
export const pyramid = (parent, { at = [0, 0, 0], b = 2, h = 1.3, pal = 'paper', tone = 'mid', name = "Piramid", ex = [0, 0.6, 0] } = {}) =>
  part(parent, new THREE.ConeGeometry(b / Math.SQRT2, h, 4, 1).rotateY(Math.PI / 4), { pal, tone, name, pos: [at[0], at[1] + h / 2, at[2]], ex });
// stepped tiers, bottom first, each [w, d, h]: a ziggurat, a stepped pyramid, a platform, a terraced temple
export function stepped(parent, tiers, { at = [0, 0, 0], pal = 'paper', tone = 'mid', name = "Pelantar", explode = 0.4 } = {}) {
  let y = at[1];
  return tiers.map(([w, d, h], i) => { const m = part(parent, box(w, h, d, 0.02), { pal, tone, name: `${name}, tingkat ${i + 1}`, pos: [at[0], y + h / 2, at[2]], ex: [0, explode * (i + 1), 0] }); y += h; return m; });
}
// a stupa: a drum, the solid dome (anda), the railed box on top (harmika), a mast with parasols (chattra)
export function stupa(parent, { at = [0, 0, 0], r = 1.5, pal = 'paper', tone = 'mid', name = "Stupa" } = {}) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  const out = {
    drum: part(g, cyl(r * 1.08, r * 0.22, 40), { pal, tone, name: `${name}: teres (medhi)`, pos: [0, r * 0.11, 0] }),
    dome: part(g, new THREE.SphereGeometry(r, 40, 20, 0, TAU, 0, Math.PI / 2), { pal, tone, name: `${name}: kubah (anda)`, pos: [0, r * 0.22, 0], ex: [0, 0.3, 0] }),
    harmika: part(g, box(r * 0.36, r * 0.18, r * 0.36, 0.01), { pal, tone, name: `${name}: pagar di atas (harmika)`, pos: [0, r * 1.31, 0], ex: [0, 0.7, 0] }),
    mast: part(g, cyl(r * 0.025, r * 0.6, 8), { pal: 'dark', tone, name: `${name}: tiang (yasti)`, pos: [0, r * 1.6, 0], ex: [0, 0.9, 0] }),
  };
  out.chattra = [0, 1, 2].map(i => part(g, cyl(r * (0.2 - 0.04 * i), 0.03, 24), { pal, tone, name: `${name}: payung (chattra)`, pos: [0, r * (1.5 + 0.13 * i), 0], ex: [0, 0.9, 0] }));
  return { group: g, ...out };
}
// walls along a polyline (plan coordinates [x, z], closed if the last point repeats the first): rooms, courts, enclosures
export function walls(parent, path, { at = [0, 0, 0], h = 0.8, t = 0.12, pal = 'paper', tone = 'mid', name = "Dinding", ex = [0, 0, 0] } = {}) {
  const out = [];
  for (let i = 0; i < path.length - 1; i++) {
    const [x0, z0] = path[i], [x1, z1] = path[i + 1], len = Math.hypot(x1 - x0, z1 - z0);
    const m = part(parent, box(len + t, h, t, 0.01), { pal, tone, name, pos: [at[0] + (x0 + x1) / 2, at[1] + h / 2, at[2] + (z0 + z1) / 2], ex });
    m.rotation.y = -Math.atan2(z1 - z0, x1 - x0); out.push(m);
  }
  return out;
}
// a flat footprint extruded up: a plan (a slab of a building's outline), a platform, a court ([x, z] points)
export function slab(parent, pts, { at = [0, 0, 0], h = 0.1, pal = 'base', tone = 'lo', name = "Pelan", ex = [0, 0, 0] } = {}) {
  const s = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)));
  return part(parent, new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }).rotateX(-Math.PI / 2), { pal, tone, name, pos: at, ex });
}

// ---------- a flat work: a blank board and the lines of its composition ----------
// a board w × h standing at `at` (its bottom centre), facing +z, in a thin frame. It returns P(u, v): the point on its
// face at fractions u (0 left → 1 right) and v (0 bottom → 1 top), lifted toward the viewer, so guides sit on it.
// flat: lay it on the ground facing up (a manuscript, a floor mosaic, a map); P then runs u along x, v along −z
export function panel(parent, { at = [0, 0, 0], w = 4, h = 3, frame = 0.08, pal = 'board', name = "Lukisan itu", flat = false, ex = [0, 0, 0.6] } = {}) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  if (flat) g.rotation.x = -Math.PI / 2;
  const face = part(g, box(w, h, 0.06, 0.01), { pal, tone: 'mid', name, pos: [0, h / 2, 0], ex });
  if (frame) for (const [x, y, fw, fh] of [[0, 0, w + 2 * frame, frame], [0, h, w + 2 * frame, frame], [-w / 2, h / 2, frame, h], [w / 2, h / 2, frame, h]])
    part(g, box(fw, fh, 0.1, 0.01), { pal: 'paper', tone: 'mid', name: `${name} (bingkai)`, pos: [x, y, 0.01], ex });
  const P = (u, v, lift = 0.06) => g.localToWorld(V((u - 0.5) * w, v * h, 0.03 + lift));
  return { group: g, face, P, w, h };
}
// a straight guide on a panel from (u0, v0) to (u1, v1): an orthogonal, an axis, a side of a triangle
export function guide(parent, pan, [u0, v0], [u1, v1], { pal = 'red', r = 0.025, name = "Panduan", lift = 0.06 } = {}) {
  const m = rod(parent, { r, pal, name }); m.userData.home = null;
  const set = (a = [u0, v0], b = [u1, v1]) => setRod(m, pan.P(a[0], a[1], lift), pan.P(b[0], b[1], lift));
  set(); m.set = set; return m;
}
// a closed outline through several (u, v) points: a triangle of figures, a register's box, a circle's polygon
export const outline = (parent, pan, pts, o = {}) => pts.map((p, i) => guide(parent, pan, p, pts[(i + 1) % pts.length], o));
// a point on a panel: the vanishing point, the focus of a gaze
export function mark(parent, pan, [u, v], { pal = 'red', r = 0.08, name = "Titik" } = {}) {
  const d = dot(parent, { r, pal, name }); d.userData.home = null; d.position.copy(pan.P(u, v, 0.08)); return d;
}
// a block on a panel (u0..u1 × v0..v1), raised a little: a figure's place, a register, a field of colour
export function patch(parent, pan, [u0, v0, u1, v1], { pal = 'base', tone = 'mid', name = "Luas", lift = 0.03, d = 0.04 } = {}) {
  const m = part(pan.group, box(Math.abs(u1 - u0) * pan.w, Math.abs(v1 - v0) * pan.h, d, 0.01), { pal, tone, name, pos: [((u0 + u1) / 2 - 0.5) * pan.w, (v0 + v1) / 2 * pan.h, 0.03 + lift + d / 2] });
  // placed in the panel's frame, then handed to its own parent (an assembly) keeping where it sits
  if (parent !== pan.group) { pan.group.updateWorldMatrix(true, false); parent.attach(m); m.userData.home = m.position.clone(); }
  return m;
}

// ---------- a figure in the round: a jointed paper mannequin ----------
// s is its height. pose(m, p) sets it from p = { hip, shoulder, lean, step, armL, armR, foreL, foreR, head, sit }:
// hip/shoulder the tilt of the hip and shoulder lines (radians; contrapposto sets them opposite), lean the body's
// sway, step how far the left leg strides forward (the kouros), arm*/fore* the raise of each upper arm and forearm
// (radians, 0 hanging), head its turn, sit 0..1 from standing to seated. Parts keep their names for the plate.
export function mannequin(parent, { at = [0, 0, 0], s = 2, pal = 'paper', tone = 'mid', name = "Figura" } = {}) {
  const k = s / 2, root = new THREE.Group(); root.position.set(...at); parent.add(root);
  const J = (p, x, y, z) => { const j = new THREE.Group(); j.position.set(x * k, y * k, z * k); p.add(j); return j; };
  const limb = (j, len, r, nm) => { const m = part(j, cyl(r * k, len * k, 14, r * 0.85 * k), { pal, tone, name: `${name}: ${nm}`, pos: [0, -len * k / 2, 0] }); m.userData.home = null; return m; };
  const ball = (j, r, nm, y = 0) => { const m = part(j, new THREE.SphereGeometry(r * k, 18, 12), { pal, tone, name: `${name}: ${nm}`, pos: [0, y * k, 0] }); m.userData.home = null; return m; };
  const pelvis = J(root, 0, 1.0, 0), chest = J(pelvis, 0, 0.12, 0);
  part(pelvis, box(0.34 * k, 0.16 * k, 0.2 * k, 0.04 * k), { pal, tone, name: `${name}: pinggul`, pos: [0, 0, 0] }).userData.home = null;
  part(chest, box(0.4 * k, 0.5 * k, 0.22 * k, 0.06 * k), { pal, tone, name: `${name}: batang tubuh`, pos: [0, 0.27 * k, 0] }).userData.home = null;
  const neck = J(chest, 0, 0.56, 0); ball(neck, 0.1, 'head', 0.13);
  const legs = [-1, 1].map(sx => { const hip = J(pelvis, sx * 0.1, -0.04, 0); limb(hip, 0.46, 0.065, 'thigh'); const knee = J(hip, 0, -0.46, 0); limb(knee, 0.46, 0.05, 'shin'); return { hip, knee }; });
  const arms = [-1, 1].map(sx => { const sh = J(chest, sx * 0.25, 0.48, 0); limb(sh, 0.32, 0.045, "lengan atas"); const el = J(sh, 0, -0.32, 0); limb(el, 0.3, 0.038, 'forearm'); return { sh, el }; });
  const m = { group: root, pelvis, chest, neck, legs, arms, k };
  pose(m, {});
  return m;
}
export function pose(m, { hip = 0, shoulder = 0, lean = 0, step = 0, armL = 0, armR = 0, foreL = 0, foreR = 0, head = 0, sit = 0 } = {}) {
  const { pelvis, chest, neck, legs, arms, k } = m;
  pelvis.rotation.set(0, 0, hip + lean); chest.rotation.set(0, 0, shoulder - hip);
  neck.rotation.set(0, head, -shoulder * 0.5);
  // seated: thighs forward, shins down, and the body lowered by a thigh's length less a seat
  const th = sit * Math.PI / 2;
  legs[0].hip.rotation.set(-step - th, 0, -(hip + lean)); legs[1].hip.rotation.set(step * 0.3 - th, 0, -(hip + lean));
  legs[0].knee.rotation.x = legs[1].knee.rotation.x = th;
  pelvis.position.y = k * (1.0 - 0.46 * sit);
  // the leg that carries the weight stays straight; the free leg's knee bends a little when the hip drops toward it
  if (!sit) { const free = hip > 0 ? 0 : 1; legs[free].knee.rotation.x = 0.25 * Math.min(Math.abs(hip) * 6, 1); legs[free].hip.rotation.x += -0.1 * Math.min(Math.abs(hip) * 6, 1); }
  arms[0].sh.rotation.set(-armL, 0, -0.06); arms[1].sh.rotation.set(-armR, 0, 0.06);
  arms[0].el.rotation.x = -foreL; arms[1].el.rotation.x = -foreR;
}

// ---------- helpers ----------
// set a group's scale from 0..1, hidden at 0 (for things that grow in and out with a scene's loop)
export const grow = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };

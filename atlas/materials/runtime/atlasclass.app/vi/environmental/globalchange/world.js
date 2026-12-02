// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Molecules from chemistry's kit (carbon ink, oxygen grey here, hydrogen paper, fluorine and nitrogen near-white);
// graph paper from the calculus kit for the Keeling curve, the temperature record, the invasion and the eagle count.
// Colour code: red for what the page is about (infrared from the ground, the chlorine atom, CO₂ in the air, warm
// years, the hydrogen ion, the invader, eagle pairs, edge habitat); blue for a second actor (sunlight and UV, cold
// years, the coral's algae, seawater, interior habitat).
import * as THREE from 'three';
import { part, box, cyl, lines, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { graphBoard, liveCurve, dot, putAt, rod, setRod, bars } from '../kit.js';
import { atom, bond } from '../molecules.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x (the year-axis boards shift their origin so that P(year, value) lands in the scene)
export const ST = { green: 0, ozone: 26, swap: 52, keel: 78, temp: 104, reef: 130, acid: 156, inv: 182, eagle: 208, frag: 234 };

const TAU = 2 * Math.PI;
const { frac, smooth, clamp01 } = M;
let seed = 90210;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
// a mesh placed every frame (never by the explode springs)
const mover = (parent, geo, opts) => { const m = part(parent, geo, opts); m.userData.home = null; return m; };
// this chapter's atom colours: oxygen grey so red can mean the subject; nitrogen near-white so blue can mean sunlight
const PAL = { O: 'dark', N: 'base' };
const at0 = (parent, el, pos, o = {}) => atom(parent, el, pos, { pal: PAL[el], ...o });
// a moving atom: keyed positions and sizes over one run of a scene
const movingAtom = (parent, el, o = {}) => { const m = at0(parent, el, [0, 0, 0], o); m.userData.home = null; return m; };
// a keyframed value: keys [[u, value]] (a number or [x, y, z]); eased between keys, held before the first and after the last
function track(keys, u) {
  if (u <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (u <= keys[i][0]) {
    const [a, va] = keys[i - 1], [b, vb] = keys[i], s = smooth(a, b, u);
    return Array.isArray(va) ? va.map((v, j) => v + (vb[j] - v) * s) : va + (vb - va) * s;
  }
  return keys.at(-1)[1];
}
// a fade at both ends of a run u ∈ [0, 1]
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
// a thin dashed line between two world points, moved with .set(a, b)
function guide(parent, color = COLOR.axis) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(6);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: 0.12, gapSize: 0.08 }));
  l.userData = { noEdge: true }; l.frustumCulled = false; parent.add(l);
  l.set = (a, b) => { pos.set([a.x, a.y, a.z, b.x, b.y, b.z]); geo.attributes.position.needsUpdate = true; l.computeLineDistances(); };
  return l;
}
// a cast of keyed atoms and the bonds between them, posed each frame from u
function cast(o, list, bondsList) {
  const P = V();
  for (const a of list) a.pos = a.pos.map(([u, p]) => [u, [p[0], p[1], p[2] ?? 0]]);
  const pose = u => {
    for (const a of list) {
      const p = track(a.pos, u); a.m.position.set(o[0] + p[0], o[1] + p[1], o[2] + (p[2] ?? 0));
      a.s = a.sc ? track(a.sc, u) : 1; a.m.scale.setScalar(Math.max(a.s, 1e-3)); a.m.visible = a.s > 0.02;
    }
    for (const b of bondsList) {
      setRod(b.m, b.a.m.position, b.b.m.position);
      b.m.visible = b.a.s > 0.5 && b.b.s > 0.5 && b.on(u);
      P.copy(b.a.m.position).sub(b.b.m.position);
      if (P.length() > 2.0) b.m.visible = false;
    }
  };
  return pose;
}
const link = (parent, a, b, on = () => true, r = 0.06) => ({ a, b, on, m: rod(parent, { r, pal: 'dark', tone: 'lo', name: "Liên kết" }) });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void

  // ---------- 9.3 the greenhouse effect: sunlight in, infrared out, greenhouse gases sending some of it back ----------
  {
    const x0 = ST.green, W = (x, y, z = 0) => V(x0 + x, y, z);
    const gr = asm('ground', root, { title: "Bề mặt Trái Đất", sub: "hấp thụ ánh sáng Mặt Trời, bức xạ hồng ngoại" });
    part(gr, box(14, 0.6, 4, 0.04), { pal: 'base', tone: 'lo', pos: [x0, -3.3, 0], name: "Đất và đại dương" });
    const at = asm('atmos', root, { title: "Khí quyển", sub: "chủ yếu là N₂ và O₂, cho tia hồng ngoại đi qua" });
    part(at, box(14, 4, 4, 0.04), { pal: 'board', tone: 'faint', pos: [x0, 1, 0], name: "Khí quyển", mat: shadeMat('board', { opacity: 0.35 }) });
    const gh = asm('ghg', root, { title: "Khí nhà kính", sub: "CO₂, H₂O, CH₄, N₂O: chúng hấp thụ tia hồng ngoại và phát lại" });
    // molecules, small, at the lanes where infrared is caught; geometry in world metres
    const MOL = {
      co2: [['O', -0.55, 0], ['C', 0, 0], ['O', 0.55, 0]], h2o: [['O', 0, 0.1], ['H', -0.45, -0.25], ['H', 0.45, -0.25]],
      ch4: [['C', 0, 0], ['H', 0.29, 0.29, 0.29], ['H', -0.29, -0.29, 0.29], ['H', -0.29, 0.29, -0.29], ['H', 0.29, -0.29, -0.29]],
      n2o: [['N', -0.55, 0], ['N', 0, 0], ['O', 0.55, 0]],
    };
    const N = 8, lane = k => -5.6 + k * 1.6;
    const fate = ['out', 'down', 'up', 'down', 'out', 'down', 'up', 'down'];   // what each lane's photon does
    const kinds = { 1: 'co2', 2: 'h2o', 3: 'ch4', 5: 'co2', 6: 'n2o', 7: 'h2o' };
    const mols = {};
    for (const [k, kind] of Object.entries(kinds)) {
      const g = new THREE.Group(); g.position.copy(W(lane(+k), 1.2, 0)); gh.add(g);
      MOL[kind].forEach(([el, x, y, z = 0]) => at0(g, el, [x, y, z], { scale: 0.6, name: { co2: "Carbon dioxide", h2o: "Hơi nước", ch4: "Metan", n2o: "Nitrous oxide" }[kind] }));
      const pts = MOL[kind].map(([, x, y, z = 0]) => V(x, y, z));
      if (kind === 'ch4') pts.slice(1).forEach(p => bond(g, pts[0], p, { r: 0.04 })); else for (let i = 1; i < pts.length; i++) bond(g, pts[kind === 'h2o' ? 0 : i - 1], pts[i], { r: 0.04 });
      mols[k] = g;
    }
    const sg = asm('sun', root, { title: "Ánh sáng mặt trời", sub: `chủ yếu là ánh sáng nhìn thấy, đi xuyên qua không khí; trung bình có ${M.BUDGET.incoming} W/m² tới` });
    const sun = [0, 1, 2].map(() => arrow(sg, 'blue', { r: 0.045, head: 0.3, headR: 0.13, name: "Ánh sáng mặt trời" }));
    const ir = asm('ir', root, { title: "Hồng ngoại từ mặt đất", sub: `bề mặt ấm bức xạ ${M.BUDGET.surfaceIR} W/m² dưới dạng nhiệt` });
    const bk = asm('back', root, { title: "Hồng ngoại gửi trở xuống", sub: `${M.BUDGET.backIR} W/m² tới bề mặt từ không khí` });
    const irs = fate.map(f => ({ f, up: arrow(ir, 'red', { r: 0.04, head: 0.26, headR: 0.11, name: "Hồng ngoại" }), out: arrow(f === 'down' ? bk : ir, 'red', { r: 0.04, head: 0.26, headR: 0.11, name: f === 'down' ? "Bức xạ ngược" : "Hồng ngoại ra không gian" }) }));
    const up = V(0, 0.95, 0), dn = V(0, -0.95, 0), sv = V(0, -1.2, 0);
    labels.push(mark('space', () => W(-5.6, 5.6, 1.4), 'board'), mark('atmosphere', () => W(-6.3, 2.7, 2.2), 'board'), mark("Bề mặt Trái Đất", () => W(-4.2, -3.9, 2.2), 'board'),
      mark('sunlight', () => W(-3.0, 6.4, 0.4)), mark('infrared', () => W(lane(4) + 0.9, 5.2, 0.4)), mark("quay lại bề mặt", () => W(3.6, -1.6, 0.6)),
      mark('CO₂', () => W(lane(1), 1.75, 0.3), 'tick'), mark('H₂O', () => W(lane(2), 1.75, 0.3), 'tick'), mark('CH₄', () => W(lane(3), 1.8, 0.3), 'tick'),
      mark('CO₂', () => W(lane(5), 1.75, 0.3), 'tick'), mark('N₂O', () => W(lane(6), 1.75, 0.3), 'tick'), mark('H₂O', () => W(lane(7), 1.75, 0.3), 'tick'));
    ups.push(s => {
      sun.forEach((a, k) => { const u = frac(s.c / M.GREEN.run + k / 3); setArrow(a, W(-4.8 + k * 4.4 + 0.8, 7 - 9.6 * u, 0.4), sv, u > 0.03 && u < 0.97 ? 1 : 0); });
      irs.forEach((P, k) => {
        const u = M.irU(s.c, k, N), x = lane(k);
        if (P.f === 'out') { setArrow(P.up, W(x, -2.9 + 9.4 * u, 0.4), up, u > 0.02 && u < 0.97 ? 1 : 0); setArrow(P.out, W(x, 0, 0), up, 0); return; }
        const a = smooth(0, 0.45, u), b = smooth(0.55, 1, u);
        setArrow(P.up, W(x, -2.9 + 3.0 * a, 0.4), up, u > 0.02 && u < 0.45 ? 1 : 0);
        if (P.f === 'up') setArrow(P.out, W(x, 1.9 + 4.6 * b, 0.4), up, u > 0.55 && u < 0.97 ? 1 : 0);
        else setArrow(P.out, W(x, 0.6 - 3.3 * b, 0.4), dn, u > 0.55 && u < 0.97 ? 1 : 0);
        const g = mols[k]; g.scale.setScalar(1 + 0.3 * Math.sin(Math.PI * smooth(0.42, 0.58, u))); g.rotation.y = TAU * s.c / M.GREEN.run * (k % 2 ? 1 : -1);
      });
    });
  }

  // ---------- 9.1 the chlorine catalytic cycle: UV frees a Cl from CFC-11; Cl destroys O₃ and is freed again ----------
  {
    const o = [ST.ozone, 0, 0];
    const C0 = [-5, 2.4, 0], tet = [[1, 0, 0], [-0.333, 0.943, 0], [-0.333, -0.471, -0.816], [-0.333, -0.471, 0.816]];
    const sub = (k, L = 1.25) => C0.map((v, j) => v + tet[k][j] * L);
    const cf = asm('cfc', root, { title: "CFC-11, CFCl₃", sub: "bền ở tầng không khí thấp; chỉ bị tách bởi tia UV mạnh ở tầng bình lưu" });
    at0(cf, 'C', V(...o).add(V(...C0)).toArray(), { name: "Cacbon" });
    at0(cf, 'F', V(...o).add(V(...sub(1, 1.1))).toArray(), { name: "Fluorine" });
    for (const k of [2, 3]) at0(cf, "Cl", V(...o).add(V(...sub(k))).toArray(), { name: "Clo" });
    for (const k of [1, 2, 3]) bond(cf, V(...o).add(V(...C0)), V(...o).add(V(...sub(k, k === 1 ? 1.1 : 1.25))));
    const uvg = asm('uv', root, { title: "Tia cực tím", sub: "UV-C, đủ mạnh để bẻ gãy liên kết C–Cl" });
    const uv = arrow(uvg, 'blue', { r: 0.05, head: 0.32, headR: 0.14, name: "UV" });
    const clg = asm('cl', root, { title: "Một nguyên tử chlorine", sub: "một chất xúc tác: nó phá hủy ozone và ra khỏi phản ứng không đổi" });
    const o3g = asm('o3', root, { title: "Ozon, O₃", sub: "hấp thụ UV-B trong tầng bình lưu" });
    const og = asm('oatom', root, { title: "Một nguyên tử oxygen tự do", sub: "tạo ra khi UV tách O₂ hoặc O₃" });
    const slot = sub(0), Ca = [-2.25, 0.4], Bc = [2.0, -1.6], Cend = [-1.2, -2.4];
    const A = { oa: [-1.1, 0.4], ob: [-0.15, 0.95], oc: [0.85, 0.4] }, OF = [4.25, -1.6];
    const cl2 = { m: movingAtom(cf, "Cl", { pal: 'red', name: "Chlorine (sẽ được giải phóng)" }), pos: [[0, slot]], sc: [[0.115, 1], [0.125, 0], [0.9, 0], [1, 1]] };
    const cl1 = { m: movingAtom(clg, "Cl", { pal: 'red', tone: 'hi', name: "Clo" }), pos: [[0.12, slot], [0.22, Ca], [0.30, Ca], [0.48, Bc], [0.56, Bc], [0.78, Cend]], sc: [[0.11, 0], [0.12, 1], [0.9, 1], [1, 0]] };
    const regrow = [[0.7, 1], [0.82, 0], [0.88, 0], [1, 1]];
    const oa = { m: movingAtom(o3g, 'O', { name: "Oxygen" }), pos: [[0.22, A.oa], [0.30, [-1.15, 0.4]], [0.48, [3.1, -1.6]], [0.56, [3.15, -1.6]], [0.8, [3.7, -3.5]], [0.84, A.oa]], sc: regrow };
    const ob = { m: movingAtom(o3g, 'O', { name: "Oxygen" }), pos: [[0.30, A.ob], [0.55, [1.5, 3.2]], [0.84, A.ob]], sc: [[0.45, 1], [0.6, 0], [0.88, 0], [1, 1]] };
    const oc = { m: movingAtom(o3g, 'O', { name: "Oxygen" }), pos: [[0.30, A.oc], [0.55, [2.55, 2.75]], [0.84, A.oc]], sc: [[0.45, 1], [0.6, 0], [0.88, 0], [1, 1]] };
    const of = { m: movingAtom(og, 'O', { name: "Nguyên tử oxygen tự do" }), pos: [[0.56, OF], [0.8, [4.8, -3.5]], [0.84, OF]], sc: regrow };
    const pose = cast(o, [cl2, cl1, oa, ob, oc, of], [
      link(cf, cl2, { m: { position: V(...o).add(V(...C0)) }, s: 1 }),
      link(o3g, oa, ob, u => u < 0.26 || u > 0.9), link(o3g, ob, oc), link(clg, cl1, oa, u => u > 0.26 && u < 0.52), link(og, oa, of, u => u > 0.52 && u < 0.82)]);
    const P = (p, y = 0.55) => () => V(o[0] + p[0], o[1] + p[1] + y, 0.4);
    labels.push(mark("tầng bình lưu, cao 15–35 km", () => V(o[0] - 1, 4.6, 0), 'board'), mark('CFC-11', P(C0, -1.4)), mark('UV', () => V(o[0] - 7.6, 4.2, 0.4)),
      mark('O₃', P(A.ob, 0.6)), mark('O', P(OF, 0.6)),
      { cls: 'vec red', html: "Cl", at: () => cl1.m.visible ? cl1.m.position.clone().add(V(0, 0.7, 0.3)) : null });
    ups.push(s => {
      const u = frac(s.c / M.OZONE.run);
      pose(u);
      const k = smooth(0, 0.12, u), from = V(o[0] - 8, 5.4, 0).lerp(V(o[0] + slot[0] - 0.5, o[1] + slot[1] + 0.7, 0), k);
      setArrow(uv, from, V(1.1, -1.0, 0), u < 0.12 ? 1 : 0);
    });
  }

  // ---------- 9.2 the replacement: UV splits a Cl off CFC-12; HFC-134a has no chlorine to give ----------
  {
    const o = [ST.swap, 0, 0];
    const cg = asm('cfc12', root, { title: "CFC-12, CCl₂F₂", sub: `chất làm lạnh và chất đẩy, bị cấm theo Nghị định thư Montreal (${M.MONTREAL})` });
    const hg = asm('hfc', root, { title: "HFC-134a, CH₂FCF₃", sub: "chất thay thế của nó: không có chlorine, nên không làm mất ozone, nhưng là khí nhà kính mạnh" });
    const fg = asm('freecl', root, { title: "Chlorine được giải phóng", sub: "bắt đầu chu trình xúc tác của 9.1" });
    const uvg = asm('uv2', root, { title: "Tia cực tím", sub: "cùng một tia UV chiếu vào cả hai phân tử" });
    const tet = [[1, 0, 0], [-0.333, 0.943, 0], [-0.333, -0.471, -0.816], [-0.333, -0.471, 0.816]];
    const Cc = V(o[0] - 3.4, 0.4, 0), slot = Cc.clone().add(V(1.25, 0, 0));
    at0(cg, 'C', Cc.toArray(), { name: "Cacbon" });
    [[1, 'F', 1.1], [2, "Cl", 1.25], [3, 'F', 1.1]].forEach(([k, el, L]) => { const p = Cc.clone().addScaledVector(V(...tet[k]), L); at0(cg, el, p.toArray(), { name: el === 'F' ? "Fluorine" : "Clo" }); bond(cg, Cc, p); });
    const cl = { m: movingAtom(fg, "Cl", { pal: 'red', tone: 'hi', name: "Clo" }), pos: [[0.25, [0, 0, 0]], [0.6, [2.4, 2.6, 0]], [0.72, [2.4, 2.6, 0]], [0.76, [0, 0, 0]]], sc: [[0.5, 1], [0.7, 0], [0.85, 0], [1, 1]] };
    const pose = cast(slot.toArray(), [cl], [link(cg, cl, { m: { position: Cc }, s: 1 }, u => u < 0.28 || u > 0.92)]);
    // HFC-134a: CF₃ on the left carbon, CH₂F on the right, a group that can shake
    const H = new THREE.Group(); H.position.set(o[0] + 3.4, 0.4, 0); hg.add(H);
    const c1 = V(-0.75, 0, 0), c2 = V(0.75, 0, 0), sub = [[0.943, 0], [-0.471, -0.816], [-0.471, 0.816]];
    at0(H, 'C', c1.toArray(), { name: "Cacbon" }); at0(H, 'C', c2.toArray(), { name: "Cacbon" }); bond(H, c1, c2);
    sub.forEach(([y, z], k) => {
      const pL = c1.clone().add(V(-0.37, y, z).multiplyScalar(1.1)), pR = c2.clone().add(V(0.37, y, z).multiplyScalar(k ? 1.0 : 1.1));
      at0(H, 'F', pL.toArray(), { name: "Fluorine" }); bond(H, c1, pL);
      at0(H, k ? 'H' : 'F', pR.toArray(), { name: k ? "Hydrogen" : "Fluorine" }); bond(H, c2, pR);
    });
    const uvs = [0, 1].map(() => arrow(uvg, 'blue', { r: 0.05, head: 0.32, headR: 0.14, name: "UV" }));
    labels.push(mark(`CFC-12<br>GWP ${M.gwp('cfc12').toLocaleString('en-US')}`, () => V(o[0] - 3.4, -1.7, 0.4)), mark(`HFC-134a<br>GWP ${M.gwp('hfc').toLocaleString('en-US')}`, () => V(o[0] + 3.4, -1.7, 0.4)),
      mark("không có chlorine để giải phóng", () => V(o[0] + 3.4, 2.0, 0.4), 'tick'),
      { cls: 'vec red', html: "Cl", at: () => cl.m.visible ? cl.m.position.clone().add(V(0, 0.7, 0.3)) : null });
    ups.push(s => {
      const u = frac(s.c / M.SWAP.run), k = smooth(0, 0.25, u);
      pose(u);
      uvs.forEach((a, j) => { const tgt = V(o[0] + (j ? 3.4 : -2.0), 1.4, 0); setArrow(a, tgt.clone().add(V(-2.6, 2.6, 0).multiplyScalar(1.6 - k)), V(1.0, -1.0, 0), u < 0.25 ? 1 : 0); });
      H.rotation.z = 0.08 * Math.sin(TAU * 3 * u) * smooth(0.25, 0.3, u) * (1 - smooth(0.55, 0.75, u));
    });
  }

  // ---------- 9.4 the Keeling curve: Mauna Loa CO₂, drawn month by month ----------
  {
    const B = graphBoard(root, { at: [ST.keel - 5.8 - 1958 * 0.16, -3.6 - 310 * 0.06, 0], x: [1958, 2026], y: [310, 430], unit: [0.16, 0.06], grid: [2, 10], ticks: [10, 20] });
    lines(root, [...B.P(1958, 310, 0.003).toArray(), ...B.P(2026, 310, 0.003).toArray(), ...B.P(1958, 310, 0.003).toArray(), ...B.P(1958, 430, 0.003).toArray()], COLOR.axis);
    const kg = asm('keel', root, { title: "CO₂ hằng tháng tại Mauna Loa", sub: "tăng mỗi năm, với một \"nhịp thở\" hằng năm của các khu rừng phương bắc" });
    const lc = liveCurve(B, kg, { pal: 'red', r: 0.018, n: 900, name: "CO₂, hằng tháng" });
    const head = mover(kg, new THREE.SphereGeometry(0.1, 20, 14), { pal: 'red', tone: 'hi', name: "Hiện tại" });
    const tg = asm('trend', root, { title: "Trung bình năm", sub: "chu kì mùa được lấy trung bình" });
    const tc = liveCurve(B, tg, { pal: 'ink', r: 0.022, n: 200, name: "CO₂, trung bình năm" });
    labels.push(...B.tickLabels({ xName: 'year', yName: "CO₂ (ppm)" }),
      mark(`${M.CO2_Y0}: ${M.co2Year(M.CO2_Y0)} ppm`, () => B.P(1962, M.co2Year(M.CO2_Y0) + 9).add(V(0.4, 0, 0.1)), 'tick'),
      mark(`${M.CO2_Y1}: ${M.co2Year(M.CO2_Y1)} ppm`, () => B.P(2014, 426).add(V(-0.4, 0.2, 0.1)), 'tick'));
    ups.push(s => {
      const t = Math.max(M.keelT(s.c), M.CO2_Y0 + 0.05);
      lc.set(M.co2, M.CO2_Y0, t); tc.set(M.co2Trend, M.CO2_Y0, t);
      putAt(B, head, t, M.co2(t), 0.08);
    });
  }

  // ---------- 9.5 the temperature record: GISTEMP annual anomalies as bars, warm red and cool blue ----------
  {
    const B = graphBoard(root, { at: [ST.temp - 5.6 - 1880 * 0.075, -2.0, 0], x: [1880, 2026], y: [-0.6, 1.4], unit: [0.075, 3.2], grid: [10, 0.2], ticks: [20, 0.4] });
    const wg = asm('warm', root, { title: "Các năm ấm hơn 1951–1980", sub: "NASA GISTEMP, đất liền và đại dương toàn cầu" });
    const cg = asm('cool', root, { title: "Các năm lạnh hơn 1951–1980", sub: "NASA GISTEMP, đất liền và đại dương toàn cầu" });
    const N = M.TEMP.length, warm = bars(B, wg, N, { pal: 'red', name: "Năm ấm hơn", depth: 0.1, opacity: 1 }), cool = bars(B, cg, N, { pal: 'blue', name: "Năm lạnh hơn", depth: 0.1, opacity: 1 });
    const zg = asm('zero', root, { title: "Trung bình 1951–1980", sub: "đường không mà mọi độ lệch được đo từ đó" });
    part(zg, cyl(0.014, 146 * 0.075, 8).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', pos: B.P(1953, 0, 0.12).toArray(), name: "Trung bình 1951–1980" });
    const rw = [], rc = [];
    labels.push(...B.tickLabels({ xName: 'year', yName: "độ lệch (°C)", xTicks: false }),
      ...[1880, 1920, 1960, 2000].map(y => ({ cls: 'tick', html: `${y}`, at: () => B.P(y + 0.5, -0.6).add(V(0, -0.25, 0)) })),
      mark(`${M.WARMEST}: +${M.tempYear(M.WARMEST)} °C`, () => B.P(2004, M.tempYear(M.WARMEST) + 0.08).add(V(0, 0, 0.1)), 'tick'));
    ups.push(s => {
      const t = M.tempT(s.c); rw.length = rc.length = 0;
      for (let i = 0; i < N; i++) {
        const y = M.T_Y0 + i, v = M.TEMP[i], grow = clamp01(t - y);
        if (grow <= 0) continue;
        (v >= 0 ? rw : rc).push([y + 0.1, y + 0.9, v * grow || 0.004]);
      }
      warm.set(rw); cool.set(rc);
    });
  }

  // ---------- 9.6 ocean warming: a coral polyp expelling its algae as the water warms past its threshold ----------
  {
    const x0 = ST.reef;
    const sb = asm('skeleton', root, { title: "Bộ xương của san hô", sub: "calcium carbonate do polyp lắng đọng" });
    part(sb, box(9, 0.4, 4.4, 0.04), { pal: 'base', tone: 'lo', pos: [x0 - 0.5, -3.4, 0], name: "Rạn san hô" });
    part(sb, cyl(1.5, 1.0, 40, 1.2), { pal: 'base', tone: 'mid', pos: [x0 - 1.5, -2.7, 0], name: "Chén đá vôi (CaCO₃)" });
    const pg = asm('polyp', root, { title: "Một polyp san hô", sub: "một động vật; màu sắc và phần lớn thức ăn của nó đến từ tảo bên trong" });
    part(pg, cyl(1.15, 3.2, 40, 1.3), { pal: 'paper', tone: 'mid', pos: [x0 - 1.5, -0.6, 0], name: "Mô polyp", mat: shadeMat('paper', { opacity: 0.45 }) });
    part(pg, cyl(0.3, 0.12, 24), { pal: 'dark', tone: 'mid', pos: [x0 - 1.5, 1.02, 0], name: "Miệng" });
    const tent = Array.from({ length: 10 }, (_, k) => {
      const g = new THREE.Group(); g.position.set(x0 - 1.5 + 1.0 * Math.cos(TAU * k / 10), 1.0, 1.0 * Math.sin(TAU * k / 10)); g.rotation.y = -TAU * k / 10; pg.add(g);
      const m = part(g, new THREE.ConeGeometry(0.13, 1.4, 12).translate(0, 0.7, 0), { pal: 'paper', tone: 'mid', name: "Xúc tu" }); m.userData.home = null;
      return { g, k };
    });
    const ag = asm('algae', root, { title: "Tảo cộng sinh (zooxanthellae)", sub: "tảo sống trong mô: cung cấp đường từ quang hợp cho san hô" });
    const geo = new THREE.SphereGeometry(0.17, 14, 10), N = M.REEF.algae;
    const algae = Array.from({ length: N }, (_, k) => {
      const a = rand() * TAU, r = 0.35 + rand() * 0.6, y = -1.9 + rand() * 2.6;
      return { m: mover(ag, geo, { pal: 'blue', tone: 'mid', name: "Tảo" }), h: V(x0 - 1.5 + r * Math.cos(a), y, r * Math.sin(a)), d: V(Math.cos(a) * 2.2, 1.4 + rand(), Math.sin(a) * 1.6), k: (k * 7) % N };
    });
    const th = asm('thermo', root, { title: "Nhiệt độ của nước", sub: `tẩy trắng bắt đầu ở khoảng ${M.BLEACH_AT} °C trên rạn này: cao hơn 1 °C so với tháng ấm nhất của nó` });
    const TX = x0 + 3.6, tY = T => -3.0 + (T - 26) / 6 * 5.4;
    part(th, cyl(0.2, 5.6, 24), { pal: 'paper', tone: 'mid', pos: [TX, -0.3, 0], name: "Nhiệt kế", mat: shadeMat('paper', { opacity: 0.4 }) });
    const fill = mover(th, cyl(0.12, 1, 20), { pal: 'red', tone: 'hi', name: "Nhiệt độ của nước" });
    part(th, box(0.8, 0.04, 0.04, 0.01), { pal: 'ink', tone: 'hi', pos: [TX, tY(M.BLEACH_AT), 0.2], name: "Ngưỡng tẩy trắng" });
    labels.push(mark(`Ngưỡng tẩy trắng ${M.BLEACH_AT} °C`, () => V(TX + 1.9, tY(M.BLEACH_AT), 0.2), 'tick'),
      ...[27, 29, 31].map(T => mark(`${T} °C`, () => V(TX - 0.75, tY(T), 0.2), 'tick')),
      mark('polyp', () => V(x0 - 3.8, 0.6, 1.2)), mark('algae', () => V(x0 - 3.3, -1.4, 1.6), 'tick'), mark("bộ xương đá vôi", () => V(x0 - 1.5, -3.9, 2.4), 'tick'));
    ups.push(s => {
      const T = M.water(s.c), e = M.expelled(T), u = frac(s.c / M.REEF.run);
      fill.scale.set(1, tY(T) + 3.0, 1); fill.position.set(TX, -3.0 + (tY(T) + 3.0) / 2, 0);
      algae.forEach(A => { const p = clamp01(e * (N + 4) - A.k * (N + 4) / N); A.m.position.copy(A.h).addScaledVector(A.d, smooth(0, 1, p)); A.m.scale.setScalar(Math.max(1 - p, 1e-3)); });
      tent.forEach(({ g, k }) => { g.rotation.z = 0.35 + 0.12 * Math.sin(TAU * 2 * u + k); });
    });
  }

  // ---------- 9.7 ocean acidification: a CO₂ molecule dissolves, makes carbonic acid, and its H⁺ takes a carbonate ----------
  {
    const o = [ST.acid, 0, 0];
    const sea = asm('sea', root, { title: "Nước biển", sub: `pH khoảng ${M.PH.now} hiện nay, giảm từ khoảng ${M.PH.pre}` });
    part(sea, box(12, 5.4, 3.6, 0.04), { pal: 'blue', tone: 'faint', pos: [o[0], -1.0, 0], name: "Nước biển", mat: shadeMat('blue', { opacity: 0.12 }) });
    const sh = asm('shell', root, { title: "Một vỏ", sub: "calcium carbonate, CaCO₃: được tạo từ Ca²⁺ và CO₃²⁻ trong nước" });
    part(sh, new THREE.SphereGeometry(1.6, 40, 20, 0, TAU, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', pos: [o[0] + 3.8, -3.7, 0], name: "Vỏ (CaCO₃)" });
    at0(sh, "Ca", [o[0] + 2.0, -3.2, 0.6], { name: "Ion calcium, Ca²⁺" });
    const mg = asm('co2in', root, { title: "Carbon dioxide", sub: "từ không khí, hòa tan vào biển" });
    const wg = asm('water', root, { title: "Một phân tử nước", sub: "phản ứng với CO₂ tạo carbonic acid" });
    const hg = asm('hion', root, { title: "Một ion hydrogen, H⁺", sub: "nhiều H⁺ hơn là điều làm giảm pH" });
    const cg = asm('carb', root, { title: "Một ion carbonate, CO₃²⁻", sub: "ion mà vỏ được xây từ đó" });
    const fade = [[0, 0], [0.06, 1], [0.9, 1], [0.98, 0]];
    // carbonic acid at Q: C at Q, three O around it (120°), H on two of them; the CO₂ falls in from the air
    const Q = [-2.0, 0.2], q = (dx, dy) => [Q[0] + dx, Q[1] + dy, 0];
    const C1 = { m: movingAtom(mg, 'C', { name: "Cacbon" }), pos: [[0, [-4.2, 4.4, 0]], [0.22, q(0, 0)]], sc: fade };
    const O1 = { m: movingAtom(mg, 'O', { name: "Oxygen" }), pos: [[0, [-5.35, 4.4, 0]], [0.22, q(-1.15, 0)], [0.32, q(-0.6, 1.0)]], sc: fade };
    const O2 = { m: movingAtom(mg, 'O', { name: "Oxygen" }), pos: [[0, [-3.05, 4.4, 0]], [0.22, q(1.15, 0)], [0.32, q(1.0, 0.55)]], sc: fade };
    const O3 = { m: movingAtom(wg, 'O', { name: "Oxygen" }), pos: [[0.22, q(0.4, -1.9)], [0.32, q(0, -1.15)]], sc: fade };
    const H1 = { m: movingAtom(wg, 'H', { name: "Hydrogen" }), pos: [[0.22, q(-0.35, -2.4)], [0.32, q(-0.75, -1.6)]], sc: fade };
    // the hydrogen that leaves as H⁺ and ends on the carbonate's lower-left oxygen
    const H2 = { m: movingAtom(hg, 'H', { pal: 'red', tone: 'hi', name: "Ion hydrogen" }), pos: [[0.22, q(1.15, -2.4)], [0.32, q(0.75, -1.6)], [0.42, q(0.75, -1.6)], [0.6, q(2.9, -2.6)], [0.72, [1.45, -2.65, 0]], [0.85, [1.15, -1.65, 0]]], sc: fade };
    // the carbonate ion, drifting toward the shell until the H⁺ turns it into bicarbonate
    const K = (dx, dy) => (x, y) => [x + dx, y + dy, 0], path = [[0, [3.4, -0.4]], [0.6, [2.8, -1.6]], [0.72, [2.8, -1.6]], [0.85, [2.5, -0.6]]];
    const carb = [['C', K(0, 0)], ['O', K(0, 0.95)], ['O', K(-0.82, -0.48)], ['O', K(0.82, -0.48)]].map(([el, f]) => ({ m: movingAtom(cg, el, { name: el === 'C' ? "Cacbon" : "Oxygen" }), pos: path.map(([u, [x, y]]) => [u, f(x, y)]), sc: fade }));
    const L = (a, b, on) => link(mg, a, b, on);
    const pose = cast(o, [C1, O1, O2, O3, H1, H2, ...carb], [
      L(C1, O1), L(C1, O2), L(C1, O3, u => u > 0.3), L(O3, H1), L(O3, H2, u => u < 0.45), ...carb.slice(1).map(a => L(carb[0], a)), L(carb[2], H2, u => u > 0.7)]);
    labels.push(mark('air', () => V(o[0] - 5.4, 2.4, 2.0), 'board'), mark('ocean', () => V(o[0] - 5.4, 1.2, 2.0), 'board'),
      mark('CO₃²⁻', () => V(o[0] + 3.8, 0.8, 0.4), 'tick'), mark("vỏ, CaCO₃", () => V(o[0] + 5.6, -2.0, 1.0), 'tick'), mark('Ca²⁺', () => V(o[0] + 2.0, -2.5, 0.6), 'tick'),
      { cls: 'vec red', html: 'H⁺', at: () => H2.m.visible ? H2.m.position.clone().add(V(0, 0.5, 0.3)) : null });
    ups.push(s => pose(frac(s.c / M.ACID.run)));
  }

  // ---------- 9.8 an invader spreading from a port across a landscape, and its S-shaped spread ----------
  {
    const x0 = ST.inv, { cols, rows } = M.INV, sp = 0.6, gx = x0 - 6.4, gz = -((rows - 1) * sp) / 2, Y = -2.6;
    const lg = asm('land', root, { title: "Cảnh quan", sub: `${M.INV_N} mảng môi trường sống bản địa` });
    part(lg, box(cols * sp + 0.4, 0.2, rows * sp + 0.4, 0.03), { pal: 'base', tone: 'lo', pos: [gx + (cols - 1) * sp / 2, Y - 0.1, 0], name: "Đất liền" });
    const port = asm('port', root, { title: "Cảng nhập", sub: "nước dằn tàu, hàng hóa, buôn bán thú cưng và cây cảnh" });
    part(port, box(0.6, 0.5, 0.9, 0.04), { pal: 'dark', tone: 'mid', pos: [gx - 0.75, Y + 0.25, 0], name: "Cảng" });
    const ng = asm('natives', root, { title: "Loài bản địa", sub: "bị chèn ép ở nơi loài xâm lấn bám trụ" });
    const ig = asm('invader', root, { title: "Loài xâm lấn", sub: "ít kẻ săn mồi hay đối thủ cạnh tranh ở đây, sinh sản nhanh" });
    const cone = new THREE.ConeGeometry(0.16, 0.5, 12).translate(0, 0.25, 0), mat = new THREE.BoxGeometry(0.5, 0.26, 0.5).translate(0, 0.15, 0);
    const cells = [];
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const x = gx + i * sp, z = gz + j * sp;
      const nat = mover(ng, cone, { pal: 'paper', tone: 'mid', name: "Cây bản địa" }); nat.position.set(x, Y, z);
      const inv = mover(ig, mat, { pal: 'red', tone: 'mid', name: "Loài xâm lấn" }); inv.position.set(x, Y, z);
      cells.push({ nat, inv, d: Math.hypot(i + 1, (j - (rows - 1) / 2) * 1.1) + rand() * 1.6 });
    }
    cells.sort((a, b) => a.d - b.d).forEach((c, r) => { c.rank = r; });
    const B = graphBoard(root, { at: [x0 + 0.4, -2.9, 0], x: [0, 30], y: [0, 1], unit: [0.15, 4.2], grid: [5, 0.1], ticks: [10, 0.5] });
    const cg = asm('spread', root, { title: "Tỉ lệ cảnh quan bị xâm lấn", sub: "một độ trễ, rồi lan nhanh, rồi bão hòa" });
    const lc = liveCurve(B, cg, { pal: 'red', r: 0.035, name: "Tỉ lệ bị xâm lấn" });
    const head = mover(cg, new THREE.SphereGeometry(0.1, 20, 14), { pal: 'red', tone: 'hi', name: "Hiện tại" });
    labels.push(...B.tickLabels({ xName: "số năm kể từ khi đến", yName: "tỉ lệ bị xâm lấn" }), mark('port', () => V(gx - 0.75, Y + 0.9, 0.3), 'tick'));
    ups.push(s => {
      const t = Math.max(M.invT(s.c), 0.05), n = M.invaded(t) * M.INV_N;
      for (const c of cells) { const p = smooth(0, 1, n - c.rank); c.inv.scale.set(Math.max(p, 1e-3), Math.max(p, 1e-3), Math.max(p, 1e-3)); c.nat.scale.setScalar(Math.max(1 - 0.75 * p, 1e-3)); }
      lc.set(M.invaded, 0, t); putAt(B, head, t, M.invaded(t), 0.08);
    });
  }

  // ---------- 9.9 the bald eagle: nesting pairs on a log scale, against the laws that saved it ----------
  {
    const B = graphBoard(root, { at: [ST.eagle - 5.2 - 1958 * 0.155, -3.0, 0], x: [1958, 2024], y: [0, 3], unit: [0.155, 2.0], grid: [2, 1], ticks: [10, 1] });
    lines(root, [...B.P(1958, 0, 0.003).toArray(), ...B.P(2024, 0, 0.003).toArray(), ...B.P(1958, 0, 0.003).toArray(), ...B.P(1958, 3, 0.003).toArray()], COLOR.axis);
    const eg = asm('pairs', root, { title: "Số cặp đại bàng đầu trắng làm tổ", sub: "48 bang lục địa, Cơ quan Cá và Động vật hoang dã Hoa Kỳ" });
    const br = bars(B, eg, M.EAGLE.length, { pal: 'red', name: "Số cặp làm tổ", depth: 0.3, opacity: 1 });
    const lg = asm('laws', root, { title: "Điều gì đã thay đổi", sub: "lệnh cấm DDT (1972) và Đạo luật Các loài nguy cấp (1973)" });
    const gl = M.EAGLE_EVENTS.map(() => guide(lg));
    M.EAGLE_EVENTS.forEach(([y], k) => gl[k].set(B.P(y, 0, 0.02), B.P(y, 2.95, 0.02)));
    part(lg, box(0.06, 0.06, 0.06, 0.01), { pal: 'dark', tone: 'lo', pos: B.P(1972.5, 2.95, 0.02).toArray(), name: "Lệnh cấm DDT và Đạo luật Các loài nguy cấp" });
    const lg10 = v => Math.log10(v) - 2;
    labels.push(...[1960, 1980, 2000, 2020].map(y => ({ cls: 'tick', html: `${y}`, at: () => B.P(y, 0).add(V(0, -0.25, 0)) })),
      ...[100, 1000, 10000, 100000].map(v => ({ cls: 'tick', html: v.toLocaleString('en-US'), at: () => B.P(1958, lg10(v)).add(V(-0.5, 0, 0)) })),
      mark("số cặp làm tổ (thang logarit)", () => B.P(1958, 3).add(V(1.4, 0.35, 0)), 'axis'), mark('year', () => B.P(2024, 0).add(V(0.4, 0.2, 0)), 'axis'),
      mark("1972 cấm DDT<br>1973 Đạo luật Các loài nguy cấp", () => B.P(1973, 2.6).add(V(1.7, 0, 0.1)), 'tick'), mark("2007 được rút khỏi danh sách", () => B.P(2007, 2.7).add(V(-1.2, 0, 0.1)), 'tick'),
      ...M.EAGLE.map(([y, n]) => mark(`${y}: ${n.toLocaleString('en-US')}`, () => B.P(y, lg10(n) + 0.2).add(V(0, 0, 0.3)))));
    ups.push(s => {
      const u = M.eagleU(s.c);
      br.set(M.EAGLE.map(([y, n], k) => [y - 1.4, y + 1.4, Math.max(lg10(n) * smooth(k / 3, (k + 1) / 3, u), 0.004)]));
    });
  }

  // ---------- 9.10 habitat fragmentation: two roads cut a forest, and interior habitat shrinks far faster than area ----------
  {
    const x0 = ST.frag, { L, d } = M.FRAG, Y = -2.2;
    const fg = asm('forest', root, { title: "Khu rừng", sub: `${L} km × ${L} km: ${M.AREA} km²` });
    part(fg, box(L, 0.3, L, 0.04), { pal: 'base', tone: 'lo', pos: [x0, Y - 0.15, 0], name: "Rừng" });
    const eg = asm('edge', root, { title: "Môi trường sống ven rìa", sub: `trong phạm vi ${d} km từ rìa: nhiều ánh sáng, gió, kẻ săn mồi và loài xâm lấn hơn` });
    part(eg, box(L - 0.02, 0.06, L - 0.02, 0.01), { pal: 'red', tone: 'faint', pos: [x0, Y + 0.03, 0], name: "Môi trường sống ven rìa", mat: shadeMat('red', { opacity: 0.45 }) });
    const ig = asm('interior', root, { title: "Môi trường sống bên trong", sub: "xa mọi rìa: điều các loài sống bên trong cần" });
    const quads = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([sx, sz]) => ({ sx, sz, m: mover(ig, box(1, 0.2, 1, 0.02), { pal: 'blue', tone: 'mid', name: "Môi trường sống bên trong" }) }));
    const rg = asm('roads', root, { title: "Hai con đường", sub: "mỗi con đường tạo thêm rìa mới ở cả hai bên" });
    const roads = [0, 1].map(k => mover(rg, box(1, 0.12, 0.36, 0.02), { pal: 'ink', tone: 'hi', name: "Mặt đường" }));
    labels.push(mark(`${L} km`, () => V(x0, Y, L / 2 + 0.6), 'tick'), mark('edge', () => V(x0 - L / 2 + 0.5, Y + 0.4, L / 2 - 0.4), 'tick'),
      mark('interior', () => V(x0 + 1.5, Y + 0.6, 1.5), 'tick'));
    ups.push(s => {
      const k = M.cut(s.c), side = M.quarterSide(k), mid = d * k + side / 2;   // a quarter's interior runs from d·k (the road's new edge) to L/2 − d
      quads.forEach(q => { q.m.scale.set(side, 1, side); q.m.position.set(x0 + q.sx * mid, Y + 0.16, q.sz * mid); });
      roads[0].scale.set(L * k, 1, 1); roads[0].position.set(x0, Y + 0.06, 0);
      roads[1].scale.set(L * k, 1, 1); roads[1].rotation.y = Math.PI / 2; roads[1].position.set(x0, Y + 0.07, 0);
      roads.forEach(r => { r.visible = k > 0.01; });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}

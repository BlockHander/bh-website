// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// The body's defenses as paper solids. Colour code: red is the pathogen and its antigens (and, in the clotting scene,
// red blood cells); blue is what the immune system makes against it: antibodies, memory cells, vaccinated people,
// fibrin, resistant bacteria. White cells and tissues are paper and grey.
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, liveTube, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, curve, dot, putAt, rod, setRod, region } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, path: 26, barrier: 52, clot: 78, wbc: 104, phago: 130, ab: 156, clone: 182, mem: 208, hiv: 234, resist: 260, herd: 286, epi: 312 };

const TAU = 2 * Math.PI;
const { frac, smooth } = M;
let seed = 90210;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), T1 = V(), T2 = V(), UP = V(0, 1, 0);
const mark = (html, at, cls = 'mark') => ({ cls, html, at });

// many copies of one small solid: put(x, y, z, s) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 6 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1) => {
    if (k >= n || s < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, s, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const fadeMat = (pal, op = 1) => { const m = shadeMat(pal, { opacity: 0.999 }); m.uniforms.uOpacity.value = op; return m; };
const free = m => { m.userData.home = null; return m; };
// a cylinder from a to b (local points), for chains and threads
function seg(parent, a, b, r, pal, name, tone = 'mid') {
  const d = V().subVectors(b, a), m = part(parent, cyl(r, d.length(), 12), { pal, tone, name });
  m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); m.userData.home = m.position.clone();
  return m;
}
// an antibody: a Y of four chains, two heavy (blue) and two light (grey), arms 40° off the stem; s is its size.
// Its binding sites are at tips[0] and tips[1] (local). The group's +y runs from the stem up between the arms.
const ARM = THREE.MathUtils.degToRad(40);
function antibody(parent, s = 1, name = "Kháng thể") {
  const g = new THREE.Group(); parent.add(g);
  const r = 0.07 * s, tips = [];
  for (const sx of [-1, 1]) {
    seg(g, V(sx * 0.06 * s, -0.62 * s, 0), V(sx * 0.06 * s, 0, 0), r, 'blue', "Chuỗi nặng (vùng hằng định)");
    const dir = V(sx * Math.sin(ARM), Math.cos(ARM), 0), side = V(sx * Math.cos(ARM), -Math.sin(ARM), 0).multiplyScalar(0.15 * s);
    const a0 = V(sx * 0.06 * s, 0, 0), a1 = a0.clone().addScaledVector(dir, 0.42 * s), a2 = a0.clone().addScaledVector(dir, 0.68 * s);
    seg(g, a0, a1, r, 'blue', "Chuỗi nặng (vùng hằng định)"); seg(g, a1, a2, r, 'blue', "Chuỗi nặng (vùng biến đổi)", 'hi');
    seg(g, a0.clone().addScaledVector(dir, 0.12 * s).add(side), a1.clone().add(side), r * 0.9, 'base', "Chuỗi nhẹ (vùng hằng định)");
    seg(g, a1.clone().add(side), a2.clone().add(side), r * 0.9, 'base', "Chuỗi nhẹ (vùng biến đổi)", 'hi');
    seg(g, a0.clone().addScaledVector(dir, 0.2 * s), a0.clone().addScaledVector(dir, 0.2 * s).add(side), r * 0.4, 'ink', "Cầu disulfide");
    tips.push(a2.clone().add(side.clone().multiplyScalar(0.5)).addScaledVector(dir, 0.08 * s));
  }
  seg(g, V(-0.06 * s, -0.12 * s, 0), V(0.06 * s, -0.12 * s, 0), r * 0.5, 'ink', "Cầu disulfide (vùng bản lề)");
  g.userData.tips = tips;
  return g;
}
// a bacterium: a capsule along y with antigen bumps; returns the group and the antigens' local points and normals
function bacterium(parent, { r = 0.42, len = 1.1, n = 8, name = "Vi khuẩn", pal = 'red', bumps = true }) {
  const g = new THREE.Group(); parent.add(g);
  part(g, new THREE.CapsuleGeometry(r, len, 8, 20), { pal, tone: 'mid', name });
  const sites = [];
  for (let k = 0; k < n; k++) {
    const a = TAU * (k + 0.5 * (k % 2)) / n, y = (k % 4 - 1.5) / 3 * len * 0.8, nrm = V(Math.cos(a), 0, Math.sin(a));
    const p = nrm.clone().multiplyScalar(r).add(V(0, y, 0));
    if (bumps) part(g, new THREE.SphereGeometry(0.075, 10, 8), { pal: 'red', tone: 'hi', name: "Kháng nguyên", pos: p.toArray() });
    sites.push({ p, n: nrm });
  }
  return { g, sites };
}
const virion = (parent, r = 0.28, name = "Vi-rút") => {
  const g = new THREE.Group(); parent.add(g);
  part(g, new THREE.IcosahedronGeometry(r, 1), { pal: 'red', tone: 'mid', name });
  const ico = new THREE.IcosahedronGeometry(1, 0).attributes.position, seen = new Set();
  for (let i = 0; i < ico.count; i++) {
    const v = V(ico.getX(i), ico.getY(i), ico.getZ(i)).normalize(), key = v.toArray().map(x => x.toFixed(2)).join();
    if (seen.has(key)) continue; seen.add(key);
    seg(g, v.clone().multiplyScalar(r * 0.9), v.clone().multiplyScalar(r * 1.45), r * 0.08, 'red', "Protein bề mặt (kháng nguyên)", 'hi');
    part(g, new THREE.SphereGeometry(r * 0.14, 8, 6), { pal: 'red', tone: 'hi', name: "Protein bề mặt (kháng nguyên)", pos: v.multiplyScalar(r * 1.5).toArray() });
  }
  return g;
};
const qTmp = new THREE.Quaternion(), qTo = new THREE.Quaternion();

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];

  // ---------- opener: antibodies find a cluster of bacteria and bind them together ----------
  {
    const X = ST.open;
    const bg = asm('bacteria', root, { title: "Vi khuẩn", sub: "một mầm bệnh: bề mặt của nó mang các kháng nguyên" });
    const bs = [[X - 1.0, 0.6, 0, 0.5], [X + 1.1, -0.4, 0.4, -0.7], [X + 0.1, -1.8, -0.3, 1.4]].map(([x, y, z, a]) => {
      const b = bacterium(bg, {}); b.g.position.set(x, y, z); b.g.rotation.set(0.3, 0, a); b.g.updateMatrixWorld(); return b;
    });
    const ag = asm('antibodies', root, { title: "Các kháng thể", sub: "mỗi kháng thể gắn một kháng nguyên, và nối các mầm bệnh lại với nhau" });
    const abs = [];
    for (let k = 0; k < M.OPEN.ab; k++) {
      const b = bs[k % 3], site = b.sites[(k * 3) % b.sites.length];
      const P = b.g.localToWorld(site.p.clone()), N = site.n.clone().applyQuaternion(b.g.getWorldQuaternion(new THREE.Quaternion())).normalize();
      const g = antibody(ag, 0.55); g.traverse(o => { if (o.userData) o.userData.home = null; });
      const tip = g.userData.tips[0];
      const qd = new THREE.Quaternion().setFromUnitVectors(UP, N.clone().negate());
      const D = P.clone().sub(tip.clone().applyQuaternion(qd));
      const a = rand() * TAU, F = V(X + 6 * Math.cos(a), 0.6 + 4 * (rand() - 0.5), 5 * Math.sin(a) * 0.6);
      const q0 = new THREE.Quaternion().setFromEuler(new THREE.Euler(rand() * TAU, rand() * TAU, rand() * TAU));
      abs.push({ g, D, F, qd, q0, off: k / M.OPEN.ab * 0.3 });
    }
    const pg = asm('phagocyte', root, { title: "Một tế bào thực bào", sub: "nó nuốt các mầm bệnh đã được kháng thể đánh dấu" });
    part(pg, new THREE.SphereGeometry(1.5, 40, 24), { pal: 'paper', tone: 'mid', name: "Tế bào thực bào", mat: fadeMat('paper', 0.55), pos: [X + 3.4, 2.0, -1] });
    part(pg, new THREE.SphereGeometry(0.6, 24, 16), { pal: 'dark', tone: 'mid', name: "Hạt nhân", pos: [X + 3.2, 2.1, -1.2] });
    labels.push(mark('bacteria', () => V(X - 2.4, 1.7, 0)), mark('antibodies', () => V(X - 3.2, -1.6, 0)), mark('phagocyte', () => V(X + 3.4, 3.8, -1)));
    ups.push(s => {
      const u = M.openU(s.c);
      for (const a of abs) {
        const w = frac(u - a.off), come = smooth(0.05, 0.5, w), out = smooth(0.86, 1, w);
        a.g.position.copy(a.F).lerp(a.D, come).lerp(a.F, out);
        a.g.quaternion.copy(a.q0).slerp(a.qd, come); if (out > 0) a.g.quaternion.slerp(a.q0, out);
        a.g.scale.setScalar(Math.max(ends(w, 0.06), 1e-3));
      }
    });
  }

  // ---------- C3.2 pathogens: a virus, a dividing bacterium, a budding yeast, a malaria parasite in a red cell ----------
  {
    const X = ST.path, xs = [X - 4.5, X - 1.5, X + 1.5, X + 4.5];
    const vg = asm('virus', root, { title: "Vi-rút", sub: "các gene trong một vỏ protein; không phải tế bào" });
    const v = virion(vg, 0.75, "Vi-rút"); v.position.set(xs[0], 0, 0); v.traverse(o => { if (o.userData) o.userData.home = null; });
    const bg = asm('bacterium', root, { title: "Vi khuẩn", sub: "một tế bào nhân sơ; phân chia theo kiểu phân đôi" });
    const cells = [0, 1].map(() => { const b = bacterium(bg, { r: 0.42, len: 0.9, bumps: false }); b.g.rotation.z = Math.PI / 2; b.g.traverse(o => { if (o.userData) o.userData.home = null; }); return b.g; });
    const fg = asm('fungus', root, { title: "Nấm", sub: "một nấm men đang nảy chồi; nhân thực, thành chitin" });
    part(fg, new THREE.SphereGeometry(0.62, 32, 20), { pal: 'red', tone: 'mid', name: "Tế bào nấm men", pos: [xs[2], 0, 0] });
    const budM = free(part(fg, new THREE.SphereGeometry(0.42, 28, 18), { pal: 'red', tone: 'mid', name: "Chồi (tế bào con)", mat: fadeMat('red', 1) }));
    part(fg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(xs[2] - 0.3, -0.5, 0), V(xs[2] - 0.6, -1.4, 0.1), V(xs[2] - 0.4, -2.3, 0)]), 30, 0.11, 8), { pal: 'red', tone: 'mid', name: "Sợi nấm" });
    const pr = asm('protist', root, { title: "Sinh vật nguyên sinh", sub: "Plasmodium bên trong một hồng cầu" });
    const rbc = part(pr, new THREE.SphereGeometry(1, 40, 24), { pal: 'paper', tone: 'mid', name: "Hồng cầu (vật chủ)", mat: fadeMat('paper', 0.6), pos: [xs[3], 0, 0] }); rbc.scale.set(0.95, 0.95, 0.38);
    const ring = free(part(pr, new THREE.TorusGeometry(0.28, 0.07, 10, 28), { pal: 'red', tone: 'hi', name: "Plasmodium (giai đoạn hình nhẫn)", pos: [xs[3] + 0.2, 0.1, 0.25] }));
    part(pr, new THREE.SphereGeometry(0.1, 12, 8), { pal: 'red', tone: 'hi', name: "Nhân của Plasmodium", pos: [xs[3] + 0.43, 0.25, 0.27] });
    labels.push(...['virus', 'bacterium', "nấm (nấm men)", 'protist'].map((h, k) => mark(h, () => V(xs[k], 1.7, 0))), mark("không theo tỉ lệ", () => V(X, -2.6, 0), 'tick'));
    ups.push(s => {
      const u = frac(s.c / M.PATH_RUN);
      v.rotation.set(0.3, TAU * u, 0);
      const d = 0.78 * smooth(0.35, 0.75, u), back = smooth(0.8, 1, u);
      cells[0].position.set(xs[1] - d * (1 - back), 0, 0); cells[1].position.set(xs[1] + d, 0, 0);
      cells[0].scale.set(1, 1 + 0.3 * smooth(0, 0.35, u) * (1 - smooth(0.35, 0.75, u)), 1); cells[1].scale.setScalar(Math.max(1 - back, 1e-3)); cells[1].visible = u > 0.35;
      const gb = smooth(0, 0.7, u); budM.position.set(xs[2] + 0.55 + 0.45 * gb + 0.5 * smooth(0.75, 1, u), 0.45 + 0.3 * gb, 0); budM.scale.setScalar(Math.max(gb, 1e-3)); budM.material.uniforms.uOpacity.value = 1 - smooth(0.8, 1, u);
      ring.rotation.set(0, 0, TAU * u);
    });
  }

  // ---------- C3.2 barriers: skin sheds bacteria; cilia sweep mucus and what it traps ----------
  {
    const X = ST.barrier, SX = X - 2.9, MX = X + 2.9;
    const sk = asm('skin', root, { title: "Da", sub: "lớp ngoài bền gồm các tế bào chết chứa đầy keratin" });
    for (let row = 0; row < 3; row++) for (let i = 0; i < 4; i++) part(sk, box(1.05, 0.13, 1.6, 0.04), { pal: 'base', tone: 'mid', name: "Tế bào sừng hóa đã chết", pos: [SX - 1.65 + i * 1.1 + (row % 2) * 0.3, 1.1 + row * 0.15, 0] });
    for (let i = 0; i < 6; i++) part(sk, box(0.68, 0.6, 1.5, 0.2), { pal: 'paper', tone: 'mid', name: "Tế bào biểu bì còn sống", pos: [SX - 1.8 + i * 0.72, 0.62, 0] });
    part(sk, box(4.6, 1.0, 1.6, 0.05), { pal: 'paper', tone: 'lo', name: "Bì", pos: [SX, -0.25, 0] });
    const sb = asm('skinbact', root, { title: "Vi khuẩn trên da", sub: "chúng không thể xuyên qua lớp tế bào chết" });
    const sbs = [0, 1, 2].map(k => { const b = bacterium(sb, { r: 0.2, len: 0.45, n: 4, bumps: false }); b.g.rotation.z = Math.PI / 2; b.g.traverse(o => { if (o.userData) o.userData.home = null; }); return { g: b.g, x: SX - 1.3 + k * 1.3, off: k / 3 }; });
    const mc = asm('mucosa', root, { title: "Niêm mạc", sub: "lót đường thở: tế bào có lông chuyển và tế bào đài" });
    const NC = 8, w = 0.56, cx0 = MX - (NC - 1) * w / 2;
    for (let i = 0; i < NC; i++) part(mc, box(w - 0.04, 1.5, 1.5, 0.12), { pal: i === 3 ? 'base' : 'paper', tone: 'mid', name: i === 3 ? "Tế bào đài (tiết chất nhầy)" : "Tế bào biểu mô có lông chuyển", pos: [cx0 + i * w, 0.35, 0] });
    const cg = asm('cilia', root, { title: "Lông chuyển", sub: "đập thành sóng, quét chất nhầy về phía họng" });
    const cil = [];
    for (let i = 0; i < NC; i++) { if (i === 3) continue; for (let j = 0; j < 3; j++) for (const z of [-0.4, 0.4]) {
      const p = new THREE.Group(); p.position.set(cx0 + i * w - 0.18 + j * 0.18, 1.1, z); cg.add(p);
      part(p, cyl(0.025, 0.55, 6), { pal: 'dark', tone: 'mid', name: "Lông chuyển", pos: [0, 0.275, 0] });
      cil.push({ p, x: p.position.x });
    } }
    const mg = asm('mucus', root, { title: "Chất nhầy", sub: "dính: giữ lại bụi và vi sinh vật" });
    part(mg, box(NC * w, 0.42, 1.5, 0.1), { pal: 'paper', tone: 'lo', name: "Chất nhầy", mat: fadeMat('paper', 0.4), pos: [MX, 1.9, 0] });
    const trap = swarm(mg, new THREE.SphereGeometry(0.08, 10, 8), 8, { pal: 'red', tone: 'hi', name: "Vi sinh vật và bụi bị giữ lại", o: [MX, 1.9, 0], r: 3 });
    const swept = arrow(mg, 'dark', { name: "Về phía họng", r: 0.025, head: 0.14, headR: 0.07 }); setArrow(swept, V(MX + 1.6, 2.5, 0), V(-3.2, 0, 0));
    labels.push(mark('skin', () => V(SX, 2.4, 0)), mark("các tế bào sừng hóa đã chết", () => V(SX - 0.3, -1.1, 0.9)), mark("niêm mạc", () => V(MX, 3.0, 0)),
      mark('cilia', () => V(MX + 2.6, 1.3, 0.6)), mark("tế bào đài", () => V(cx0 + 3 * w, -0.65, 0.9)));
    ups.push(s => {
      const u = frac(s.c / M.BAR.run);
      for (const b of sbs) { const t = frac(u + b.off), fall = smooth(0, 0.3, t), slide = smooth(0.62, 0.95, t);
        b.g.position.set(b.x + 0.9 * slide, 3.0 - (3.0 - 1.62) * fall - 0.6 * slide * slide, 0.3); b.g.scale.setScalar(Math.max(ends(t, 0.08), 1e-3)); }
      for (const c of cil) c.p.rotation.z = 0.55 * Math.sin(TAU * (M.BAR.beat * u) + (c.x - MX) * 1.6) + 0.2;
      trap.begin(); for (let k = 0; k < 8; k++) { const t = frac(u + k / 8); trap.put(MX + NC * w / 2 - 0.2 - (NC * w - 0.4) * t, 1.9 + 0.1 * Math.sin(k * 2.1), 0.5 * Math.cos(k * 1.7), ends(t, 0.1)); } trap.end();
    });
  }

  // ---------- C3.2 clotting: platelets plug a cut, fibrin threads trap red cells ----------
  {
    const X = ST.clot, gap = 1.3;
    const wg = asm('wall', root, { title: "Thành mạch máu", sub: "vết cắt: collagen bên dưới bị lộ ra" });
    for (const sx of [-1, 1]) part(wg, box(4.2, 0.5, 2, 0.08), { pal: 'base', tone: 'mid', name: "Thành mạch", pos: [X + sx * (2.1 + gap / 2), 0, 0] });
    for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) seg(wg, V(X + sx * gap / 2, -0.2 + 0.2 * k, -0.6 + 0.6 * k), V(X + sx * (gap / 2 - 0.25), -0.1 + 0.2 * k, -0.5 + 0.6 * k), 0.03, 'ink', "Các sợi collagen");
    const pl = asm('platelets', root, { title: "Tiểu cầu", sub: "các mảnh tế bào: chúng dính lại và giải phóng các yếu tố đông máu" });
    const plt = Array.from({ length: 10 }, (_, k) => { const m = free(part(pl, new THREE.SphereGeometry(0.15, 16, 10), { pal: 'paper', tone: 'hi', name: "Tiểu cầu" })); m.scale.set(1, 0.45, 1);
      return { m, y: 1.0 + 1.6 * rand(), z: (rand() - 0.5) * 1.4, stick: V(X + (rand() - 0.5) * gap * 0.9, 0.1 + (rand() - 0.5) * 0.4, (rand() - 0.5) * 1.4), off: k / 10 }; });
    const fg = asm('fibrin', root, { title: "Fibrin", sub: "các sợi không hòa tan được tạo từ fibrinogen hòa tan" });
    const fib = Array.from({ length: 12 }, () => {
      const a = V(X - gap / 2 - 0.2 + rand() * 0.5, -0.3 + rand() * 0.9, (rand() - 0.5) * 1.6), b = V(X + gap / 2 + 0.2 - rand() * 0.5, -0.3 + rand() * 0.9, (rand() - 0.5) * 1.6);
      return { m: rod(fg, { r: 0.03, pal: 'blue', name: "Sợi fibrin" }), a, b, d: rand() * 0.1 };
    });
    const rg = asm('rbcs', root, { title: "Hồng cầu", sub: "đang chảy qua; một số bị giữ lại trong cục máu đông" });
    const disc = new THREE.SphereGeometry(0.26, 20, 12);
    const flow = Array.from({ length: 9 }, (_, k) => { const m = free(part(rg, disc, { pal: 'red', tone: 'mid', name: "Hồng cầu" })); m.scale.set(1, 0.4, 1); return { m, y: 1.2 + 1.8 * ((k * 0.37) % 1), z: (((k * 0.61) % 1) - 0.5) * 1.4, off: k / 9 }; });
    const trapped = Array.from({ length: 4 }, (_, k) => { const m = free(part(rg, disc, { pal: 'red', tone: 'mid', name: "Hồng cầu bị giữ lại" })); m.scale.set(1, 0.4, 1); m.position.set(X - 0.35 + 0.25 * k, -0.05 + 0.25 * (k % 2), -0.5 + 0.35 * k); m.rotation.set(0.4 * k, 0, 0.6 * k); return m; });
    const bl = asm('bleed', root, { title: "Chảy máu", sub: "máu thoát ra cho đến khi cục máu đông bịt kín vết cắt" });
    const drops = swarm(bl, new THREE.SphereGeometry(0.11, 10, 8), 8, { pal: 'red', tone: 'mid', name: "Máu thoát ra", o: [X, -1.5, 0], r: 3 });
    const fa = arrow(rg, 'dark', { name: "Dòng máu", r: 0.025, head: 0.14, headR: 0.07 }); setArrow(fa, V(X - 3.5, 3.4, 0), V(2.4, 0, 0));
    labels.push(mark("thành mạch", () => V(X - 3.6, -0.6, 1)), mark("bên trong mạch máu", () => V(X + 3.0, 3.4, 0), 'axis'), mark('outside', () => V(X + 3.4, -1.2, 0), 'axis'),
      mark('platelets', () => V(X - 1.6, 0.6, 1.2)), mark('fibrin', () => V(X + 1.5, 0.75, 1.2)));
    ups.push(s => {
      const u = M.clotU(s.c), fade = 1 - smooth(0.9, 1, u);
      for (const p of plt) {
        const t = frac(2 * u + p.off), x = X - 4.2 + 8.4 * t, stuck = smooth(0.12 + p.off * 0.2, 0.3 + p.off * 0.2, u);
        T1.set(x, p.y, p.z).lerp(p.stick, stuck); p.m.position.copy(T1); p.m.scale.set(1, 0.45, 1).multiplyScalar(Math.max(stuck > 0.01 ? fade : ends(t, 0.06), 1e-3));
      }
      const grow = smooth(0.48, 0.66, u);
      for (const f of fib) { const g = M.clamp01((grow - f.d) / (1 - f.d)) * fade; if (g < 0.01) { f.m.visible = false; continue; } T2.copy(f.a).lerp(f.b, g); setRod(f.m, f.a, T2); }
      for (const r of flow) { const t = frac(2 * u + r.off); r.m.position.set(X - 4.2 + 8.4 * t, r.y, r.z); r.m.rotation.set(0, 0, TAU * t); r.m.scale.set(1, 0.4, 1).multiplyScalar(Math.max(ends(t, 0.06), 1e-3)); }
      const tr = smooth(0.62, 0.72, u) * fade; trapped.forEach(m => { m.scale.set(tr, 0.4 * tr, tr); m.visible = tr > 0.01; });
      const leak = 1 - smooth(0.3, 0.5, u) + smooth(0.92, 1, u);
      drops.begin(); for (let k = 0; k < 8; k++) { const t = frac(4 * u + k / 8); drops.put(X + 0.2 * Math.sin(k * 1.9), -0.3 - 2.2 * t, 0.4 * Math.cos(k * 2.3), ends(t, 0.1) * leak); } drops.end();
    });
  }

  // ---------- C3.2 white blood cells: two phagocytes (innate), two lymphocytes (adaptive) ----------
  {
    const X = ST.wbc, xs = [X - 4.4, X - 1.5, X + 1.5, X + 4.3];
    const groups = [];
    const cellBody = (g, r, name) => part(g, new THREE.SphereGeometry(r, 40, 24), { pal: 'paper', tone: 'mid', name, mat: fadeMat('paper', 0.55) });
    const mk = (key, title, sub, x) => { const a = asm(key, root, { title, sub }); const g = new THREE.Group(); g.position.set(x, 0, 0); a.add(g); groups.push(g); return g; };
    const ng = mk('neut', "Bạch cầu trung tính", "một thực bào có nhân chia thùy: bẩm sinh", xs[0]);
    cellBody(ng, 1.05, "Bạch cầu trung tính");
    const lobes = [V(-0.45, 0.2, 0), V(0, -0.15, 0.1), V(0.45, 0.2, 0)];
    lobes.forEach(p => part(ng, new THREE.SphereGeometry(0.3, 20, 14), { pal: 'dark', tone: 'mid', name: "Nhân chia thùy", pos: p.toArray() }));
    seg(ng, lobes[0], lobes[1], 0.08, 'dark', "Nhân chia thùy"); seg(ng, lobes[1], lobes[2], 0.08, 'dark', "Nhân chia thùy");
    const gr = swarm(ng, new THREE.SphereGeometry(0.045, 6, 5), 30, { pal: 'ink', tone: 'lo', name: "Hạt (chứa enzyme)", r: 1.2 });
    gr.begin(); for (let k = 0; k < 30; k++) { const d = V(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize().multiplyScalar(0.5 + 0.4 * rand()); gr.put(d.x, d.y, d.z); } gr.end();
    const mg = mk('macro', "Đại thực bào", "một thực bào lớn cũng trình diện kháng nguyên: bẩm sinh", xs[1]);
    cellBody(mg, 1.25, "Đại thực bào");
    for (let k = 0; k < 5; k++) { const a = TAU * k / 5 + 0.3, m = part(mg, new THREE.CapsuleGeometry(0.22, 0.6, 6, 12), { pal: 'paper', tone: 'mid', name: "Chân giả", pos: [1.25 * Math.cos(a), 1.25 * Math.sin(a), 0.2], rot: [0, 0, a - Math.PI / 2] }); }
    part(mg, new THREE.SphereGeometry(0.45, 24, 16), { pal: 'dark', tone: 'mid', name: "Hạt nhân", pos: [-0.25, 0.1, 0] }).scale.set(1.3, 0.8, 0.9);
    for (let k = 0; k < 4; k++) part(mg, new THREE.SphereGeometry(0.11, 10, 8), { pal: 'ink', tone: 'mid', name: "Lysosome", pos: [0.45 + 0.2 * (k % 2), -0.5 + 0.3 * k, 0.4] });
    const bgp = mk('bcell', "Lympho bào B", "mang một loại kháng thể trên bề mặt: thích nghi", xs[2]);
    cellBody(bgp, 0.85, "Lympho bào B"); part(bgp, new THREE.SphereGeometry(0.62, 24, 16), { pal: 'dark', tone: 'mid', name: "Hạt nhân" });
    for (let k = 0; k < 9; k++) { const d = V(Math.cos(TAU * k / 9), Math.sin(TAU * k / 9), 0.25 * Math.sin(k * 2)).normalize(); const a = antibody(bgp, 0.32, "Thụ thể kháng thể"); a.position.copy(d.clone().multiplyScalar(0.85 + 0.19)); a.quaternion.setFromUnitVectors(UP, d); }
    const tg = mk('tcell', "Lympho bào T hỗ trợ", "nhận ra kháng nguyên được trình diện và hoạt hóa tế bào B: thích nghi", xs[3]);
    cellBody(tg, 0.85, "Lympho bào T hỗ trợ"); part(tg, new THREE.SphereGeometry(0.62, 24, 16), { pal: 'dark', tone: 'mid', name: "Hạt nhân" });
    for (let k = 0; k < 9; k++) { const d = V(Math.cos(TAU * k / 9 + 0.3), Math.sin(TAU * k / 9 + 0.3), 0.25 * Math.cos(k * 2)).normalize();
      seg(tg, d.clone().multiplyScalar(0.84), d.clone().multiplyScalar(1.1), 0.035, 'ink', "Thụ thể tế bào T"); part(tg, new THREE.SphereGeometry(0.06, 8, 6), { pal: 'ink', tone: 'mid', name: "Thụ thể tế bào T", pos: d.multiplyScalar(1.13).toArray() }); }
    labels.push(...['neutrophil', 'macrophage', "Lympho bào B", "tế bào T hỗ trợ"].map((h, k) => mark(h, () => V(xs[k], -1.9, 0))),
      mark("bẩm sinh: tế bào thực bào", () => V((xs[0] + xs[1]) / 2, 2.4, 0), 'axis'), mark("thích nghi: lympho bào", () => V((xs[2] + xs[3]) / 2, 2.4, 0), 'axis'));
    groups.forEach(g => g.traverse(o => { if (o.isMesh) o.userData.home = o.position.clone(); }));
    ups.push(s => { const u = frac(s.c / M.WBC.run); groups.forEach((g, k) => { g.position.y = 0.12 * Math.sin(TAU * (2 * u) + k * 1.3); g.rotation.set(0.15 * Math.sin(TAU * u + k), TAU * u * (k % 2 ? 1 : -1), 0); }); });
  }

  // ---------- C3.2 phagocytosis: pseudopods engulf a bacterium; lysosomes fuse and digest it ----------
  {
    const X = ST.phago, CC = V(X - 0.9, 0, 0), CR = 2.6;
    const pg = asm('phagocyte2', root, { title: "Tế bào thực bào", sub: "một bạch cầu nuốt và tiêu hóa mầm bệnh" });
    part(pg, new THREE.SphereGeometry(CR, 48, 32), { pal: 'paper', tone: 'mid', name: "Tế bào thực bào (màng sinh chất)", mat: fadeMat('paper', 0.32), pos: CC.toArray() });
    part(pg, new THREE.SphereGeometry(0.75, 28, 18), { pal: 'dark', tone: 'mid', name: "Hạt nhân", pos: [CC.x - 1.2, 0.7, -0.9] });
    const bgp = asm('pbact', root, { title: "Vi khuẩn", sub: "được nhận ra là không thuộc cơ thể" });
    const b = bacterium(bgp, { r: 0.4, len: 0.8, n: 6 }); b.g.rotation.z = Math.PI / 2; b.g.traverse(o => { if (o.userData) o.userData.home = null; });
    const frag = swarm(bgp, new THREE.SphereGeometry(0.09, 10, 8), 8, { pal: 'red', tone: 'hi', name: "Các mảnh", o: [X, 0, 0], r: 4 });
    const fdir = Array.from({ length: 8 }, () => V(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize());
    const sh = asm('phagosome', root, { title: "Thực bào thể", sub: "túi mà vi khuẩn bị đưa vào" });
    const shell = free(part(sh, new THREE.SphereGeometry(0.85, 28, 18), { pal: 'paper', tone: 'lo', name: "Màng của thực bào thể", mat: fadeMat('paper', 0.3) }));
    const lg = asm('plyso', root, { title: "Lysosome", sub: "hợp nhất với thực bào thể và đổ vào các enzyme thủy phân" });
    const lys = [[-0.6, 1.2, 0.8], [0.4, -1.5, 0.6], [-1.5, -0.6, 1.0]].map(p => ({ m: free(part(lg, new THREE.SphereGeometry(0.24, 18, 12), { pal: 'ink', tone: 'mid', name: "Lysosome" })), h: V(CC.x + p[0], p[1], p[2]) }));
    const ar = asm('pseudo', root, { title: "Các chân giả", sub: "các nhánh của màng khép lại quanh vi khuẩn" });
    const NA = 36, armGeo = [liveTube(NA, 0.12, 8), liveTube(NA, 0.12, 8)], apts = Array.from({ length: NA + 1 }, () => V());
    const arms = armGeo.map(g => free(part(ar, g, { pal: 'paper', tone: 'mid', name: "Chân giả" })));
    const nrm = V(1, 0.1, 0).normalize(), contact = CC.clone().addScaledVector(nrm, CR), up = V(0, 1, 0).addScaledVector(nrm, -nrm.y).normalize();
    const far = V(X + 5.2, 0.9, 0.3), inside = V(CC.x + 0.4, -0.2, 0.4);
    labels.push(mark('phagocyte', () => V(CC.x - 1.2, CR + 0.4, 0)), mark('bacterium', () => lastU < 0.2 ? b.g.position.clone().add(V(0, 0.8, 0)) : null),
      mark('lysosome', () => lastU < 0.5 ? lys[0].h.clone().add(V(0, 0.5, 0)) : null), mark('nucleus', () => V(CC.x - 1.3, -0.4, 0.4)));
    let lastU = 0;
    ups.push(s => {
      const u = M.phagoU(s.c); lastU = u;
      const app = smooth(0, 0.15, u), wrap = smooth(0.15, 0.35, u), sink = smooth(0.36, 0.52, u), dig = smooth(0.55, 0.8, u), gone = smooth(0.8, 0.95, u);
      const Bc = T1.copy(far).lerp(contact.clone().addScaledVector(nrm, 0.5), app);
      if (u >= 0.36) Bc.copy(contact).addScaledVector(nrm, 0.5).lerp(inside, sink);
      b.g.position.copy(Bc); b.g.scale.setScalar(Math.max((1 - 0.7 * dig) * (1 - gone) * smooth(0, 0.05, u), 1e-3));
      const ang = 0.3 + wrap * (Math.PI - 0.35);
      arms.forEach((m, j) => { m.visible = u > 0.14 && u < 0.37; if (!m.visible) return;
        const sgn = j ? 1 : -1; for (let i = 0; i <= NA; i++) { const a = sgn * (0.2 + (ang - 0.2) * i / NA); apts[i].copy(Bc).addScaledVector(nrm, -0.75 * Math.cos(a)).addScaledVector(up, 0.75 * Math.sin(a)); } armGeo[j].update(apts); });
      shell.visible = u > 0.34 && u < 0.97; shell.position.copy(Bc); shell.scale.setScalar(1 - 0.3 * dig); shell.material.uniforms.uOpacity.value = 0.3 * (1 - gone);
      lys.forEach(({ m, h }, k) => { const go = smooth(0.48 + 0.03 * k, 0.6 + 0.03 * k, u), sc = u < 0.62 ? 1 - 0.6 * go : u < 0.9 ? 0 : smooth(0.9, 1, u); m.position.copy(h); if (u < 0.9) m.position.lerp(Bc, go); m.scale.setScalar(Math.max(sc, 1e-3)); });
      frag.begin(); if (dig > 0) for (let k = 0; k < 8; k++) { T2.copy(Bc).addScaledVector(fdir[k], 0.15 + 0.45 * dig); frag.put(T2.x, T2.y, T2.z, dig * (1 - gone)); } frag.end();
    });
  }

  // ---------- C3.2 an antibody: four chains; antigens that fit bind, one that doesn't is turned away ----------
  {
    const X = ST.ab, s = 3.2, O = V(X - 0.4, -1.3, 0);
    const ag = asm('antibody', root, { title: "Kháng thể", sub: "hai chuỗi nặng và hai chuỗi nhẹ; hai vị trí gắn giống hệt nhau" });
    const A = antibody(ag, s); A.position.copy(O);
    A.traverse(o => { if (o.isMesh) o.userData.home = o.position.clone(); });
    const mg = asm('antigen', root, { title: "Kháng nguyên", sub: "hình dạng của nó khớp chính xác với vị trí gắn" });
    const shape = g => { part(g, new THREE.SphereGeometry(0.28, 20, 14), { pal: 'red', tone: 'mid', name: "Kháng nguyên" }); part(g, box(0.26, 0.3, 0.26, 0.05), { pal: 'red', tone: 'hi', name: "Kháng nguyên (epitope)", pos: [0, -0.3, 0] }); };
    const ants = [0, 1].map(() => { const g = new THREE.Group(); mg.add(g); shape(g); g.traverse(o => { if (o.userData) o.userData.home = null; }); return g; });
    const wg = asm('wrong', root, { title: "Một kháng nguyên khác", sub: "sai hình dạng: không gắn được" });
    const wrong = new THREE.Group(); wg.add(wrong); part(wrong, new THREE.TetrahedronGeometry(0.4), { pal: 'red', tone: 'mid', name: "Kháng nguyên không khớp" }); wrong.traverse(o => { if (o.userData) o.userData.home = null; });
    labels.push(mark("vùng biến đổi: vị trí gắn", () => tipW(1).add(V(0.4, 0.75, 0))), mark("chuỗi nặng", () => O.clone().add(V(-1.35, -0.9, 0))), mark("chuỗi nhẹ", () => tipW(0).add(V(-1.2, -0.9, 0))),
      mark("vùng hằng định", () => O.clone().add(V(0.9, -1.4, 0))), mark('hinge', () => O.clone().add(V(0.6, -0.2, 0))), mark('antigen', () => ants[1].position.clone().add(V(0.7, 0.3, 0))));
    const tipW = i => A.localToWorld(A.userData.tips[i].clone());
    ups.push(st => {
      const u = M.abU(st.c);
      A.rotation.y = 0.35 * Math.sin(TAU * u); A.updateMatrixWorld();
      [0, 1].forEach(i => {
        const tip = tipW(i), dir = A.localToWorld(A.userData.tips[i].clone().multiplyScalar(1.6)).sub(tip).normalize();
        const come = smooth(0.05, 0.4, u), leave = smooth(0.82, 1, u), dist = 0.42 + 3 * (1 - come) + 3 * leave;
        ants[i].position.copy(tip).addScaledVector(dir, dist); ants[i].quaternion.setFromUnitVectors(UP, dir); ants[i].scale.setScalar(Math.max(ends(u, 0.05), 1e-3));
      });
      const tip = tipW(0).add(V(0, 0.6, 0)), w = smooth(0.1, 0.45, u) * (1 - smooth(0.45, 0.8, u));
      wrong.position.set(tip.x - 2.6 + 2.1 * w, tip.y + 1.6 - 1.2 * w, 0.4); wrong.rotation.set(TAU * u, TAU * 2 * u, 0); wrong.scale.setScalar(Math.max(ends(u, 0.05), 1e-3));
    });
  }

  // ---------- C3.2 clonal selection: the one B cell that fits is activated and divides ----------
  {
    const X = ST.clone, BX = X - 4.6, ys = [-2.4, -1.2, 0, 1.2, 2.4], pick = 2;
    const bg = asm('bcells', root, { title: "Các lympho bào B", sub: "mỗi tế bào có một kháng thể khác nhau; chỉ một loại khớp" });
    const tipGeo = [new THREE.BoxGeometry(0.12, 0.12, 0.12), new THREE.ConeGeometry(0.08, 0.16, 10), new THREE.SphereGeometry(0.08, 10, 8), new THREE.TorusGeometry(0.06, 0.025, 6, 12), new THREE.CylinderGeometry(0.07, 0.07, 0.14, 10)];
    ys.forEach((y, k) => { part(bg, new THREE.SphereGeometry(0.42, 24, 16), { pal: 'paper', tone: 'mid', name: k === pick ? "Tế bào B khớp" : "Tế bào B (kháng thể khác)", pos: [BX, y, 0] });
      for (let j = 0; j < 4; j++) { const a = -0.9 + 0.6 * j, d = V(Math.cos(a), Math.sin(a), 0); seg(bg, V(BX, y, 0).addScaledVector(d, 0.4), V(BX, y, 0).addScaledVector(d, 0.6), 0.025, 'blue', "Thụ thể kháng thể");
        part(bg, tipGeo[k], { pal: 'blue', tone: 'hi', name: "Vị trí gắn của thụ thể", pos: V(BX, y, 0).addScaledVector(d, 0.66).toArray() }); } });
    const cg = asm('cantigen', root, { title: "Kháng nguyên", sub: "gắn với các thụ thể khớp với nó" });
    const cAnt = Array.from({ length: 3 }, () => free(part(cg, new THREE.SphereGeometry(0.1, 12, 8), { pal: 'red', tone: 'hi', name: "Kháng nguyên" })));
    const hg = asm('helper', root, { title: "Tế bào T hỗ trợ", sub: "hoạt hóa tế bào B đã gắn kháng nguyên" });
    part(hg, new THREE.SphereGeometry(0.42, 24, 16), { pal: 'base', tone: 'mid', name: "Tế bào T hỗ trợ", pos: [BX - 0.2, 1.5, 0.9] });
    const act = arrow(hg, 'dark', { name: "Hoạt hóa (cytokine)", r: 0.025, head: 0.13, headR: 0.06 });
    const kg = asm('clone', root, { title: "Nhân dòng", sub: "tế bào B đã hoạt hóa phân chia hết lần này đến lần khác: một dòng" });
    const pm = asm('plasma', root, { title: "Tương bào", sub: "tiết ra một lượng lớn kháng thể" });
    const me = asm('memoryc', root, { title: "Tế bào nhớ", sub: "sống lâu: đáp ứng nhanh vào lần sau" });
    const gens = [[V(BX, 0, 0)]], links = [], cellsM = [];
    for (let g = 1; g <= M.CLONE.gens; g++) {
      const n = 2 ** g, x = BX + 1.0 + g * 1.35, prev = gens[g - 1], row = [];
      for (let i = 0; i < n; i++) {
        const y = (i - (n - 1) / 2) * Math.min(0.42, 5.6 / n) * (g === M.CLONE.gens ? 1 : 1.25), p = V(x, y, 0); row.push(p);
        const last = g === M.CLONE.gens, plasma = last && i % 2 === 0;
        const m = free(part(last ? (plasma ? pm : me) : kg, new THREE.SphereGeometry(last && plasma ? 0.2 : 0.17, 16, 10), { pal: last && !plasma ? 'blue' : last ? 'base' : 'paper', tone: 'mid', name: last ? (plasma ? "Tương bào" : "Tế bào nhớ") : "Tế bào B (dòng)" }));
        m.position.copy(p); cellsM.push({ m, g });
        const l = rod(kg, { r: 0.012, pal: 'dark', tone: 'lo', name: "Cách chia" }); setRod(l, prev[Math.floor(i / 2)], p); links.push({ m: l, g });
      }
      gens.push(row);
    }
    const sec = swarm(pm, new THREE.SphereGeometry(0.045, 6, 5), 40, { pal: 'blue', tone: 'hi', name: "Các kháng thể được tiết ra", o: [X + 2, 0, 0], r: 4 });
    labels.push(mark("tế bào B", () => V(BX, 3.2, 0)), mark("T hỗ trợ", () => V(BX - 0.9, 2.2, 0.9)), mark('clone', () => V(BX + 3.4, 2.3, 0)),
      mark("tương bào và tế bào nhớ", () => V(BX + 1 + M.CLONE.gens * 1.35, 3.25, 0)), mark('antibodies', () => V(X + 3.9, -2.9, 0)));
    ups.push(st => {
      const u = frac(st.c / M.CLONE.run), gen = M.cloneGen(st.c), fade = 1 - smooth(0.92, 1, u);
      cAnt.forEach((m, k) => { const t = smooth(0, 0.14, u), a = -0.6 + 0.6 * k, d = V(Math.cos(a), Math.sin(a), 0); m.position.set(BX, ys[pick], 0).addScaledVector(d, 0.78 + 2.5 * (1 - t)); m.scale.setScalar(Math.max(smooth(0, 0.05, u) * fade, 1e-3)); });
      const a = smooth(0.1, 0.17, u) * fade; setArrow(act, V(BX - 0.2, 1.05, 0.9), V(0.15, -0.55, -0.85).multiplyScalar(a), a);
      cellsM.forEach(({ m, g }) => { const show = M.clamp01((u * (M.CLONE.gens + 2) - g) * 4) * fade; m.scale.setScalar(Math.max(show, 1e-3)); m.visible = show > 0.01; });
      links.forEach(({ m, g }) => { m.visible = gen >= g && fade > 0.05; });
      sec.begin(); if (gen >= M.CLONE.gens) for (let k = 0; k < 40; k++) { const p = gens[M.CLONE.gens][(k % 8) * 2], t = frac(u * 3 + k / 40); sec.put(p.x + 0.3 + 1.6 * t, p.y + 0.4 * Math.sin(k * 1.7) * t, 0.3 * Math.cos(k), ends(t, 0.15) * fade); } sec.end();
    });
  }

  // ---------- C3.2 memory: antibody level after a first and a second exposure ----------
  {
    const X = ST.mem;
    const B = graphBoard(root, { at: [X - 4.6, -2.2, 0], x: [0, M.MEM.days], y: [0, 3], unit: [0.16, 1.5], grid: [5, 0.5], ticks: [10, 1] });
    const rg = asm('response', root, { title: "Mức kháng thể", sub: "chậm và nhỏ ở lần đầu, nhanh và lớn ở lần hai" });
    curve(B, rg, t => Math.log10(M.level(t)), 0, M.MEM.days, { r: 0.035, pal: 'blue', n: 400 });
    const eg = asm('exposures', root, { title: "Số lần tiếp xúc với kháng nguyên", sub: "một lần nhiễm hoặc một liều vaccine" });
    [0, M.MEM.second].forEach(d => { const m = dot(eg, { pal: 'red', r: 0.14, name: `Tiếp xúc, ngày ${d}` }); putAt(B, m, d, 0, 0.1); });
    const now = dot(rg, { pal: 'red', r: 0.11, name: "Hôm nay" }); now.userData.home = null;
    labels.push(...B.tickLabels({ xName: 'days', yName: "log<sub>10</sub> kháng thể" }),
      mark("lần tiếp xúc đầu tiên", () => B.P(0, 0).add(V(0.6, -0.6, 0))), mark("lần tiếp xúc thứ hai", () => B.P(M.MEM.second, 0).add(V(0.3, -0.6, 0))),
      mark("đáp ứng sơ cấp", () => B.P(M.MEM.p1[1], Math.log10(M.level(M.MEM.p1[1]))).add(V(0, 0.45, 0))), mark("đáp ứng thứ cấp", () => B.P(M.MEM.p2[1] + 6, Math.log10(M.level(M.MEM.p2[1]))).add(V(0.4, 0.3, 0))));
    ups.push(st => { const d = M.memDay(st.c); putAt(B, now, d, Math.log10(M.level(d)), 0.12); });
  }

  // ---------- C3.2 HIV: new viruses bud from a helper T cell; the T cell count falls over years ----------
  {
    const X = ST.hiv, TC = V(X - 3.4, 0.4, 0), TR = 1.3;
    const tg = asm('tcell2', root, { title: "Tế bào T hỗ trợ", sub: "HIV gắn vào các thụ thể CD4 của nó và đi vào" });
    part(tg, new THREE.SphereGeometry(TR, 40, 24), { pal: 'paper', tone: 'mid', name: "Tế bào T hỗ trợ", mat: fadeMat('paper', 0.6), pos: TC.toArray() });
    part(tg, new THREE.SphereGeometry(0.72, 24, 16), { pal: 'dark', tone: 'mid', name: "Nhân (có DNA của HIV chèn vào)", pos: TC.toArray() });
    for (let k = 0; k < 10; k++) { const d = V(Math.cos(TAU * k / 10), Math.sin(TAU * k / 10), 0.4 * Math.sin(k)).normalize(); seg(tg, TC.clone().addScaledVector(d, TR - 0.02), TC.clone().addScaledVector(d, TR + 0.22), 0.035, 'ink', "Thụ thể CD4"); }
    const vg = asm('virions', root, { title: "Các hạt HIV", sub: "các virus mới nảy chồi từ tế bào bị nhiễm" });
    const vir = Array.from({ length: M.BUD.n }, (_, k) => { const g = virion(vg, 0.22, 'HIV'); g.traverse(o => { if (o.userData) o.userData.home = null; }); const a = TAU * k / M.BUD.n + 0.4; return { g, d: V(Math.cos(a), Math.sin(a), 0.5 * Math.cos(2 * a)).normalize(), off: k / M.BUD.n }; });
    const B = graphBoard(root, { at: [X - 0.9, -2.6, 0], x: [0, M.HIV.years], y: [0, 1200], unit: [0.5, 0.0042], grid: [1, 200], ticks: [2, 400] });
    const cgp = asm('cd4curve', root, { title: "Số lượng tế bào T hỗ trợ", sub: "không điều trị: giảm chậm qua nhiều năm đến AIDS" });
    curve(B, cgp, M.cd4, 0, M.HIV.years, { r: 0.035, pal: 'blue', n: 300 });
    const lg = asm('aidsline', root, { title: "AIDS", sub: `dưới ${M.HIV.aids} tế bào T hỗ trợ trên mm³` });
    const ln = rod(lg, { r: 0.02, pal: 'red', name: "Ngưỡng AIDS" }); setRod(ln, B.P(0, M.HIV.aids, 0.05), B.P(M.HIV.years, M.HIV.aids, 0.05)); ln.userData.home = ln.position.clone();
    const now = dot(cgp, { pal: 'red', r: 0.11, name: "Hiện tại" }); now.userData.home = null;
    labels.push(...B.tickLabels({ xName: 'years', yName: "tế bào T/mm<sup>3</sup>" }), mark('AIDS', () => B.P(M.HIV.years - 0.5, M.HIV.aids).add(V(0, 0.3, 0))),
      mark("tế bào T hỗ trợ", () => TC.clone().add(V(-0.6, -TR - 0.6, 0))), mark('HIV', () => TC.clone().add(V(-1.6, TR + 0.4, 0))));
    ups.push(st => {
      const u = frac(st.c / M.BUD.run);
      for (const v of vir) { const t = frac(u + v.off), out = smooth(0, 0.4, t); v.g.position.copy(TC).addScaledVector(v.d, TR * (0.85 + 0.3 * out) + 1.6 * smooth(0.4, 1, t)); v.g.scale.setScalar(Math.max(smooth(0, 0.25, t) * (1 - smooth(0.85, 1, t)), 1e-3)); v.g.rotation.y = TAU * t; }
      const y = M.hivYear(st.c); putAt(B, now, y, M.cd4(y), 0.12);
    });
  }

  // ---------- C3.2 antibiotic resistance: an antibiotic kills the sensitive cells; resistant ones take over ----------
  {
    const X = ST.resist, DR = 4.0;
    const dg = asm('dish', root, { title: "Đĩa Petri", sub: "một quần thể của một loài vi khuẩn" });
    part(dg, cyl(DR, 0.15, 64), { pal: 'board', tone: 'lo', name: "Thạch", pos: [X, -0.08, 0] });
    part(dg, new THREE.TorusGeometry(DR, 0.08, 8, 64), { pal: 'base', tone: 'mid', name: "Mép đĩa", pos: [X, 0.02, 0], rot: [Math.PI / 2, 0, 0] });
    const pos = [];
    while (pos.length < M.RES.n) { const r = 3.6 * Math.sqrt(rand()), a = rand() * TAU, p = V(X + r * Math.cos(a), 0.14, r * Math.sin(a)); if (pos.every(q => q.distanceTo(p) > 0.36)) pos.push(p); }
    const resIdx = new Set(Array.from({ length: M.RES.resistant }, (_, k) => Math.floor((k + 0.5) * M.RES.n / M.RES.resistant)));
    const near = pos.map(p => Math.min(...[...resIdx].map(i => pos[i].distanceTo(p)))), maxN = Math.max(...near);
    const geo = new THREE.SphereGeometry(0.14, 12, 8);
    const sg = asm('sensitive', root, { title: "Vi khuẩn nhạy cảm", sub: "bị kháng sinh tiêu diệt" });
    const rg = asm('resistantb', root, { title: "Vi khuẩn kháng thuốc", sub: "một đột biến hoặc một gene bảo vệ chúng" });
    const sens = swarm(sg, geo, M.RES.n, { pal: 'paper', tone: 'mid', name: "Vi khuẩn nhạy cảm", o: [X, 0, 0], r: 4.5 });
    const res = swarm(rg, geo, M.RES.n, { pal: 'blue', tone: 'mid', name: "Vi khuẩn kháng thuốc", o: [X, 0, 0], r: 4.5 });
    const ab = asm('antibiotic', root, { title: "Kháng sinh", sub: "khuếch tán qua thạch" });
    const wave = free(part(ab, cyl(1, 0.05, 64), { pal: 'dark', tone: 'lo', name: "Kháng sinh", mat: fadeMat('dark', 0.25) }));
    part(ab, cyl(0.35, 0.1, 32), { pal: 'dark', tone: 'mid', name: "Đĩa kháng sinh", pos: [X, 0.05, 0] });
    labels.push(mark('sensitive', () => V(X - 3.0, 0.6, 3.4)), mark('resistant', () => { const p = pos[[...resIdx][1]]; return p.clone().add(V(0, 0.6, 0)); }), mark("đĩa kháng sinh", () => V(X, 0.6, 0.2)));
    ups.push(st => {
      const u = M.resU(st.c), all = ends(u, 0.06), dose = smooth(0.22, 0.32, u);
      wave.position.set(X, 0.02, 0); wave.scale.set(Math.max(DR * dose, 1e-3), 1, Math.max(DR * dose, 1e-3)); wave.visible = dose > 0.01;
      wave.material.uniforms.uOpacity.value = 0.25 * all;
      sens.begin(); res.begin();
      pos.forEach((p, i) => {
        if (resIdx.has(i)) { res.put(p.x, p.y, p.z, all); return; }
        const die = smooth(0.3 + 0.12 * (p.distanceTo(V(X, 0.14, 0)) / DR), 0.36 + 0.14 * (p.distanceTo(V(X, 0.14, 0)) / DR), u);
        sens.put(p.x, p.y, p.z, all * (1 - die));
        const born = smooth(0.5 + 0.35 * near[i] / maxN, 0.54 + 0.35 * near[i] / maxN, u); res.put(p.x, p.y, p.z, all * born);
      });
      sens.end(); res.end();
    });
  }

  // ---------- C3.2 herd immunity: one case in each of two towns, at 30% and 85% vaccinated ----------
  {
    const X = ST.herd, sp = 0.42, w = (M.TOWN.cols - 1) * sp, h = (M.TOWN.rows - 1) * sp, tops = [2.4, -2.2];
    const geo = new THREE.SphereGeometry(0.15, 12, 8), n = M.TOWNS.length * M.TOWN.cols * M.TOWN.rows;
    const mk = (key, title, sub, pal, name) => swarm(asm(key, root, { title, sub }), geo, n, { pal, tone: 'mid', name, o: [X, 0, 0], r: 6 });
    const vac = mk('vaccinated', "Đã tiêm vaccine", "có miễn dịch: không mắc cũng không truyền bệnh", 'blue', "Người đã tiêm vaccine");
    const sus = mk('susceptible', "Dễ mắc bệnh", "chưa có miễn dịch", 'paper', "Người dễ mắc bệnh");
    const inf = mk('infected', "Bị nhiễm", "lây cho những người hàng xóm dễ mắc bệnh", 'red', "Người bị nhiễm");
    const rec = mk('recovered', "Đã hồi phục", "có miễn dịch sau khi nhiễm", 'dark', "Người đã hồi phục");
    M.TOWNS.forEach((T, k) => part(root, box(w + 0.6, h + 0.6, 0.05, 0.01), { pal: 'board', tone: 'faint', pos: [X, tops[k] - h / 2, -0.2] }));
    labels.push(...M.TOWNS.map((T, k) => mark(`${Math.round(T.vaccinated / T.n * 100)}% đã tiêm vaccine`, () => V(X - w / 2 + 1.2, tops[k] + 0.55, 0))),
      ...M.TOWNS.map((T, k) => ({ ...mark('', () => V(X + w / 2 - 1.2, tops[k] + 0.55, 0), 'tick'), text: () => `infected: ${M.infectedBy(T, M.townStep(lastC))}` })));
    let lastC = 0;
    ups.push(st => {
      lastC = st.c;
      const u = frac(st.c / M.TOWN.run), sf = u * (M.TOWN.steps + 4), fade = ends(u, 0.04);
      vac.begin(); sus.begin(); inf.begin(); rec.begin();
      M.TOWNS.forEach((T, k) => T.when.forEach((wn, i) => {
        const x = X - w / 2 + (i % M.TOWN.cols) * sp, y = tops[k] - Math.floor(i / M.TOWN.cols) * sp;
        if (T.vac[i]) { vac.put(x, y, 0, fade); return; }
        if (wn < 0 || sf < wn) { sus.put(x, y, 0, fade); return; }
        const age = sf - wn, g = M.clamp01(age * 3);
        if (age < 3) { inf.put(x, y, 0, fade * (0.6 + 0.4 * g)); if (g < 1) sus.put(x, y, 0, fade * (1 - g)); } else rec.put(x, y, 0, fade);
      }));
      vac.end(); sus.end(); inf.end(); rec.end();
    });
  }

  // ---------- C3.2 an epidemic curve: new cases a day from a simple model ----------
  {
    const X = ST.epi, K = 1000;
    const B = graphBoard(root, { at: [X - 4.8, -2.3, 0], x: [0, M.SIR.span], y: [0, 45], unit: [0.06, 0.1], grid: [10, 5], ticks: [20, 10] });
    const cg = asm('epicurve', root, { title: "Số ca mới mỗi ngày", sub: "tăng theo hàm mũ, đạt đỉnh, rồi giảm khi miễn dịch tích lũy" });
    curve(B, cg, d => M.epiAt(d) / K, 0, M.SIR.span - 0.01, { r: 0.035, pal: 'red', n: 400 });
    const rgn = region(B, cg, { pal: 'red', opacity: 0.18, name: "Số ca cho đến nay" });
    const pk = asm('peak', root, { title: "Đỉnh", sub: `ngày ${M.PEAK_DAY}` });
    putAt(B, dot(pk, { pal: 'ink', r: 0.12, name: "Peak" }), M.PEAK_DAY, M.PEAK_CASES / K, 0.1);
    const now = dot(cg, { pal: 'blue', r: 0.11, name: "Hôm nay" }); now.userData.home = null;
    labels.push(...B.tickLabels({ xName: 'day', yName: "ca/ngày (×1000)" }), mark(`đỉnh, ngày ${M.PEAK_DAY}`, () => B.P(M.PEAK_DAY, M.PEAK_CASES / K).add(V(1.0, 0.35, 0))));
    ups.push(st => { const d = M.epiDay(st.c); putAt(B, now, d, M.epiAt(d) / K, 0.12); rgn.set(() => 0, x => M.epiAt(x) / K, 0, Math.max(d, 0.01)); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}

// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Membranes are bilayers of phospholipid heads; signals are red, a second actor (a relay, a G protein, a homolog) blue.
// Data (glucose, labour, DNA per cell, cyclin) is drawn on graph paper from the calculus kit.
import * as THREE from 'three';
import { graphBoard, liveCurve, curve, dot, putAt, rod, setRod, region, V } from '../kit.js';
import { part, box, cyl, lines, shadeMat, liveTube, TONE } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { comm: 0, recv: 26, path: 52, change: 78, neg: 102, pos: 126, cycle: 152, mitosis: 178, reg: 202, cancer: 228 };
const TAU = Math.PI * 2;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const lerp = (a, b, u) => a + (b - a) * u;
const vl = (out, a, b, u) => out.copy(a).lerp(b, u);
// a mesh that isn't made by part(): pickable and lit like one
const tag = (m, name, tone = 'mid') => { Object.assign(m.userData, { part: name, tone: TONE[tone], baseTone: TONE[tone], home: null, ex: V() }); return m; };
const M4 = new THREE.Matrix4(), Q0 = new THREE.Quaternion(), S1 = V(1, 1, 1), tmp = V(), tmp2 = V();
// many copies of one small solid, placed by set(i, x, y, z, s)
function many(parent, geo, n, { pal = 'red', tone = 'mid', name } = {}) {
  const m = tag(new THREE.InstancedMesh(geo, shadeMat(pal), n), name, tone); m.frustumCulled = false; parent.add(m);
  m.put = (i, x, y, z, s = 1) => { M4.compose(tmp.set(x, y, z), Q0, S1.set(s, s, s)); m.setMatrixAt(i, M4); };
  m.done = () => { m.instanceMatrix.needsUpdate = true; };
  return m;
}
// ponytail: a rounded box per cell, not a soft body; good enough for a sheet of up to a few dozen cells
const unitBox = box(1, 1, 1, 0.3), ball = new THREE.SphereGeometry(1, 24, 16), smallBall = new THREE.SphereGeometry(1, 12, 8);
const capsule = new THREE.CapsuleGeometry(0.5, 1, 6, 12);       // radius 0.5, total length 2: scale (2r, L/2, 2r)

// a strip of plasma membrane, w wide (x) and d deep (z), centred at (cx, y): two layers of phospholipid heads
// round a band of tails. Returns the y of its outer and inner faces.
function bilayer(parent, cx, y, w, d, name = "인지질 이중층") {
  const sp = 0.3, nx = Math.round(w / sp), nz = Math.round(d / sp);
  const heads = many(parent, smallBall, nx * nz * 2, { pal: 'paper', tone: 'lo', name });
  let k = 0;
  for (const yy of [y + 0.3, y - 0.3]) for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++)
    heads.put(k++, cx - w / 2 + (i + 0.5) * sp, yy, -d / 2 + (j + 0.5) * sp, 0.14);
  heads.done();
  part(parent, new THREE.BoxGeometry(w, 0.42, d), { pal: 'base', tone: 'faint', name, pos: [cx, y, 0] });
  return { out: y + 0.45, in: y - 0.45 };
}
// a seven-helix receptor through the membrane at (x, y): set(b) bends it as a ligand binds (b from 0 to 1)
function gpcr(parent, x, y, name = "수용체") {
  const g = new THREE.Group(); g.position.set(x, y, 0); parent.add(g);
  const helix = cyl(0.15, 1.5, 16);
  const hs = Array.from({ length: 7 }, (_, i) => {
    const a = i / 7 * TAU, m = part(g, helix, { pal: 'paper', tone: 'hi', name, pos: [0.36 * Math.cos(a), 0, 0.36 * Math.sin(a)] });
    m.userData.home = null; return { m, a };
  });
  g.set = b => { for (const { m, a } of hs) { m.rotation.set(0.28 * b * Math.sin(a), 0, 0.28 * b * Math.cos(a)); m.position.y = -0.12 * b * Math.cos(a); } };
  return g;
}
// a thin dashed upright on a board (checkpoints, a meal)
function dashUp(B, parent, x, y0, y1, color = COLOR.mid) {
  const seg = [], n = 18;
  for (let k = 0; k < n; k++) { const a = lerp(y0, y1, k / n), b = lerp(y0, y1, (k + 0.5) / n); seg.push(...B.P(x, a, 0.01).toArray(), ...B.P(x, b, 0.01).toArray()); }
  return lines(parent, seg, color);
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const red = shadeMat('red'), paper = shadeMat('paper'), blue = shadeMat('blue');

  // ---------- 4.1 three distances ----------
  {
    const X = ST.comm, flat = (g, x, y, w, h, name, pal = 'paper') => part(g, unitBox, { pal, tone: 'mid', name, pos: [x, y, 0] }).scale.set(w, h, 0.6);
    // direct contact: two cells joined by gap junctions; small molecules pass straight through
    const cg = asm('contact', root, { title: "직접 접촉", sub: "간극 연접(식물에서는 원형질 연락사) 또는 서로 맞닿은 표면 단백질" });
    const cx = X - 4.6, cy = 3.0;
    flat(cg, cx - 1.25, cy, 2.3, 1.9, "세포"); flat(cg, cx + 1.25, cy, 2.3, 1.9, "이웃 세포");
    for (const y of [-0.5, 0, 0.5]) part(cg, cyl(0.1, 0.5, 14).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'hi', name: "간극 결합", pos: [cx, cy + y, 0.12] });
    const cm = many(cg, smallBall, 9, { name: "이온과 작은 분자" });
    // signalling by touch: matching surface molecules where two cells (an immune cell and its target) meet
    const sg = asm('touch', root, { title: "표면 접촉", sub: "한 세포의 막 단백질이 다른 세포의 수용체에 결합합니다" });
    flat(sg, cx - 1.25, cy - 2.4, 2.3, 1.6, "항원 제시 세포"); flat(sg, cx + 1.25, cy - 2.4, 2.3, 1.6, "보조 T 세포", 'base');
    for (const y of [cy - 2.75, cy - 2.05]) { part(sg, box(0.22, 0.26, 0.3, 0.05), { pal: 'red', tone: 'hi', name: "표면 단백질", pos: [cx - 0.08, y, 0.1] }); part(sg, box(0.22, 0.26, 0.3, 0.05), { pal: 'blue', tone: 'hi', name: "수용체", pos: [cx + 0.14, y, 0.1] }); }
    // local: a cell secretes a signal that diffuses to its neighbours
    const lg = asm('local', root, { title: "국소 신호 전달", sub: "분비되어 확산하고 주변 세포에 작용합니다(측분비, 시냅스가 가장 가까운 경우)" });
    const lx = X + 3.9, ly = 1.9, src = part(lg, ball, { pal: 'paper', tone: 'mid', name: "분비 세포", pos: [lx, ly, 0] }); src.scale.set(0.9, 0.9, 0.45);
    const NB = [[-2.4, 0.4], [2.4, -0.3], [0.3, 2.3], [-0.4, -2.3]];
    for (const [dx, dy] of NB) {
      const m = part(lg, ball, { pal: 'paper', tone: 'mid', name: "표적 세포", pos: [lx + dx, ly + dy, 0] }); m.scale.set(0.7, 0.7, 0.4);
      const u = V(-dx, -dy, 0).normalize();
      part(lg, smallBall, { pal: 'blue', tone: 'hi', name: "수용체", pos: [lx + dx + u.x * 0.66, ly + dy + u.y * 0.66, 0.15] }).scale.setScalar(0.11);
    }
    const LN = 20, lm = many(lg, smallBall, LN, { name: "국소 조절 물질" });
    const ldir = Array.from({ length: LN }, (_, k) => k * 2.399963);       // golden-angle spread of directions
    // long-distance: a gland cell secretes a hormone into the blood; only a cell with its receptor responds
    const eg = asm('endocrine', root, { title: "원거리 신호 전달", sub: "혈액으로 운반되는 호르몬(내분비)" });
    const ex = X, ey = -4.6, wall = new THREE.BoxGeometry(5.6, 0.12, 0.7);
    part(eg, wall, { pal: 'base', tone: 'mid', name: "혈관 벽", pos: [ex, ey + 0.55, 0] }); part(eg, wall, { pal: 'base', tone: 'mid', name: "혈관 벽", pos: [ex, ey - 0.55, 0] });
    const gl = part(eg, ball, { pal: 'paper', tone: 'mid', name: "분비샘 세포", pos: [ex - 1.9, ey + 1.75, 0] }); gl.scale.set(0.8, 0.65, 0.4);
    const tc = part(eg, ball, { pal: 'paper', tone: 'mid', name: "표적 세포 (수용체 있음)", pos: [ex + 1.9, ey - 1.75, 0] }); tc.scale.set(0.8, 0.65, 0.4);
    const nc = part(eg, ball, { pal: 'base', tone: 'lo', name: "비표적 세포 (수용체 없음)", pos: [ex - 0.6, ey - 1.75, 0] }); nc.scale.set(0.8, 0.65, 0.4);
    part(eg, smallBall, { pal: 'blue', tone: 'hi', name: "수용체", pos: [ex + 1.9, ey - 1.12, 0.12] }).scale.setScalar(0.12);
    const HN = 6, hm = many(eg, smallBall, HN, { name: "호르몬" });
    // a hormone's path: out of the gland, down into the vessel, carried right, out to the target
    const hp = [V(ex - 1.9, ey + 1.3, 0.2), V(ex - 1.9, ey + 0.1, 0.2), V(ex + 1.9, ey - 0.1, 0.2), V(ex + 1.9, ey - 1.0, 0.2)], hl = [1.2, 3.8, 0.9], hsum = 5.9;
    const along = (u, out) => { let d = u * hsum; for (let i = 0; i < 3; i++) { if (d <= hl[i] || i === 2) return out.copy(hp[i]).lerp(hp[i + 1], Math.min(d / hl[i], 1)); d -= hl[i]; } return out; };
    labels.push(mark("직접 접촉", () => V(cx - 2.4, cy + 1.6, 0), 'board'), mark("국소", () => V(lx - 0.5, ly + 3.5, 0), 'board'), mark('Long-distance', () => V(ex - 3.2, ey + 2.9, 0), 'board'),
      mark("간극 결합", () => V(cx, cy + 1.25, 0.3)), mark("접촉으로", () => V(cx, cy - 3.6, 0.3)), mark('blood', () => V(ex + 2.35, ey, 0.4)), mark('target', () => V(ex + 1.9, ey - 2.7, 0)), mark("수용체 없음", () => V(ex - 0.6, ey - 2.7, 0)));
    ups.push(s => {
      const t = M.local(s, M.COMM);
      for (let k = 0; k < 9; k++) {                                     // through the three channels, staggered
        const u = ((t / M.COMM.run + k / 9) % 1), y = [-0.5, 0, 0.5][k % 3];
        cm.put(k, lerp(cx - 1.9, cx + 1.9, u), cy + y + 0.08 * Math.sin(u * 9 + k), 0.42, 0.09);
      }
      cm.done();
      for (let k = 0; k < LN; k++) {                                    // spreading as √(time): diffusion
        const age = ((t / M.COMM.run + k / LN) % 1), r = 0.95 + 1.6 * Math.sqrt(age), a = ldir[k];
        lm.put(k, lx + r * Math.cos(a), ly + r * Math.sin(a), 0.4, 0.085 * (1 - 0.6 * age));
      }
      lm.done();
      for (let k = 0; k < HN; k++) { along((t / M.COMM.run + k / HN) % 1, tmp2); hm.put(k, tmp2.x, tmp2.y, tmp2.z, 0.1); }
      hm.done();
    });
  }

  // ---------- 4.2 reception: a membrane receptor and an intracellular one ----------
  {
    const X = ST.recv, my = 1.6, mem = bilayer(asm('membrane', root, { title: "원형질막", sub: "인지질 이중층: 수용성 신호는 통과할 수 없습니다" }), X, my, 11, 2.4);
    const rg = asm('receptor', root, { title: "막 수용체", sub: "바깥에서 수용성 리간드와 결합하고, 안쪽에서 모양이 변합니다" });
    const R = gpcr(rg, X - 2.6, my);
    const lg = asm('ligand', root, { title: "리간드", sub: "신호 분자로, 한 수용체의 결합 부위에 맞습니다" });
    const lig = part(lg, ball, { pal: 'red', tone: 'hi', name: "리간드" }); lig.scale.setScalar(0.32); lig.userData.home = null;
    const relay = part(rg, box(0.8, 0.5, 0.6, 0.15), { pal: 'blue', tone: 'hi', name: "전달 단백질 (신호 전달 시작)" }); relay.userData.home = null;
    // a steroid crosses the bilayer and binds a receptor in the cytoplasm; the pair binds DNA as a transcription factor
    const sg = asm('steroid', root, { title: "스테로이드 호르몬", sub: "작고 비극성이어서 이중층을 통과해 확산합니다" });
    const ster = new THREE.Group(); sg.add(ster);
    for (const [dx, dy] of [[-0.22, 0], [0, 0.13], [0.22, 0], [0.44, 0.13]]) part(ster, new THREE.CylinderGeometry(0.15, 0.15, 0.16, 6).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "스테로이드", pos: [dx - 0.11, dy, 0] });
    const ig = asm('intracellular', root, { title: "세포 내 수용체", sub: "세포질이나 핵에 있으며, 호르몬과 함께 전사 인자가 됩니다" });
    const ir = part(ig, box(1.0, 0.55, 0.7, 0.18), { pal: 'blue', tone: 'hi', name: "세포 내 수용체" }); ir.userData.home = null;
    const dg = asm('dna', root, { title: "DNA", sub: "호르몬-수용체 복합체가 켜는 유전자" });
    for (const ph of [0, Math.PI]) {
      const pts = Array.from({ length: 80 }, (_, i) => { const u = i / 79, a = u * 5 * TAU + ph; return V(X + 0.6 + u * 4.2, -2.9 + 0.22 * Math.cos(a), 0.22 * Math.sin(a)); });
      part(dg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 200, 0.05, 8), { pal: 'ink', tone: 'mid', name: "DNA" });
    }
    const mrna = part(dg, cyl(0.04, 1, 8).rotateZ(Math.PI / 2), { pal: 'red', tone: 'mid', name: "만들어지는 mRNA" }); mrna.userData.home = null;
    const rHome = V(X + 2.6, -0.4, 0.3), rDNA = V(X + 2.4, -2.45, 0.3), sTop = V(X + 2.6, 4.2, 0.3), sIn = V(X + 2.6, -0.02, 0.3);
    labels.push(mark("세포 바깥", () => V(X - 5.2, my + 1.6, 0), 'board'), mark('cytoplasm', () => V(X - 5.2, my - 1.4, 0), 'board'),
      mark('ligand', () => lig.position.clone().add(V(-0.75, 0.15, 0))), mark('steroid', () => ster.position.clone().add(V(0.95, 0.05, 0))),
      mark('relay', () => relay.visible ? relay.position.clone().add(V(-1.0, 0, 0)) : null), mark('DNA', () => V(X + 5.4, -2.9, 0)));
    ups.push(s => {
      const t = M.local(s, M.RECV), b = M.recvBound(t);
      R.set(b);
      lig.position.set(X - 2.6 + 0.6 * (1 - b) * (t > 5 ? -1 : 1), my + 1.05 + 2.6 * (1 - b), 0);
      relay.position.set(X - 2.6 + 0.2, mem.in - 0.35 - 0.9 * (1 - b), 0.1); relay.material = b > 0.6 ? blue : paper;
      // the steroid: down through the membrane, into its receptor, together to the DNA; then degraded and replaced
      const cross = M.smooth(t, 0.2, 2.6), toDNA = M.smooth(t, 3.4, 5.2), back = M.smooth(t, 7.3, 8.6);
      vl(ster.position, sTop, sIn, cross);
      vl(ir.position, rHome, rDNA, toDNA * (1 - back));
      if (cross >= 1) ster.position.copy(ir.position).add(V(0, 0.4, 0));
      ster.scale.setScalar(Math.max(1 - M.smooth(t, 7.3, 8.2), 1e-3) * M.smooth(t, -0.01, 0.2));
      const tx = M.smooth(t, 5.2, 7.0) * (1 - M.smooth(t, 7.3, 8.3));
      mrna.visible = tx > 0.02; mrna.scale.set(1, Math.max(tx * 2.4, 1e-3), 1); mrna.position.set(X + 2.9 + tx * 1.2, -2.35, 0.35);
      ir.material = toDNA > 0.5 && back < 0.5 ? blue : paper;
    });
  }

  // ---------- 4.3 the cascade ----------
  const tierPos = [];
  {
    const X = ST.path, my = 2.6, P = M.PATH;
    bilayer(asm('pmem', root, { title: "원형질막", sub: "수용체, G 단백질, 아데닐산 고리화 효소가 막 안이나 막 위에 있습니다" }), X - 0.5, my, 12, 3);
    const rg = asm('gpcr', root, { title: "G 단백질 연결 수용체", sub: "막을 일곱 번 통과함" });
    const R = gpcr(rg, X - 4, my);
    const lg = asm('epi', root, { title: "리간드", sub: "에피네프린, 첫 번째 전달자" });
    const lig = part(lg, ball, { pal: 'red', tone: 'hi', name: "에피네프린" }); lig.scale.setScalar(0.3); lig.userData.home = null;
    const gg = asm('gprotein', root, { title: "G 단백질", sub: "GDP를 GTP로 바꾸면 활성화된다" });
    const ga = part(gg, ball, { pal: 'blue', tone: 'hi', name: "G 단백질 α 소단위" }); ga.scale.set(0.34, 0.3, 0.3); ga.userData.home = null;
    const gbg = part(gg, ball, { pal: 'paper', tone: 'mid', name: "β 및 γ 소단위", pos: [X - 3.1, my - 0.75, 0] }); gbg.scale.set(0.3, 0.26, 0.3);
    const ag = asm('ac', root, { title: "아데닐산 고리화효소", sub: "효소: ATP → cAMP" });
    const AC = V(X - 1.4, my, 0);
    for (const dz of [-0.2, 0.2]) part(ag, cyl(0.22, 1.5, 18), { pal: 'paper', tone: 'hi', name: "아데닐산 고리화효소", pos: [AC.x, my, dz] });
    const acCat = part(ag, box(0.9, 0.45, 0.8, 0.15), { pal: 'paper', tone: 'hi', name: "촉매 도메인", pos: [AC.x, my - 0.95, 0] });
    const cg = asm('camp', root, { title: "cAMP", sub: "2차 전달자: 수가 많고, 작으며, 확산합니다" });
    const CN = 30, cm = many(cg, smallBall, CN, { name: "cAMP" });
    const cdir = Array.from({ length: CN }, (_, k) => [k * 2.399963, 0.12 + 0.88 * Math.sqrt((k * 0.618) % 1)]);
    // the kinase tree: 1 → 3 → 9 kinases → 27 target enzymes
    const keys = [['k1', "단백질 키나아제 A", "cAMP에 의해 활성화되는 첫 번째 키나아제"], ['k2', "키나아제, 2단계", "각각 위의 것에 의해 인산화되어 켜집니다"], ['k3', "키나아제, 3단계", "각각 다음 단계의 여러 분자를 인산화한다"], ['targets', "표적 효소", "글리코젠 포스포릴레이스: 글리코젠 → 포도당"]];
    const TY = [0.55, -0.85, -2.25, -3.6], SP = [0, 2.4, 0.8, 0.267], cx0 = X + 1.4;
    const tiers = M.TIER_N.map((n, k) => {
      const g = asm(keys[k][0], root, { title: keys[k][1], sub: keys[k][2] });
      const geo = k < 3 ? box([0.7, 0.55, 0.42][k], [0.48, 0.4, 0.32][k], 0.4, 0.1) : new THREE.SphereGeometry(0.11, 14, 10);
      const items = Array.from({ length: n }, (_, i) => {
        const p = V(cx0 + (i - (n - 1) / 2) * SP[k], TY[k], 0), m = part(g, geo, { pal: 'paper', tone: k < 3 ? 'hi' : 'mid', name: keys[k][1], pos: p.toArray() });
        const ph = k < 3 ? part(g, smallBall, { pal: 'ink', tone: 'hi', name: "인산", pos: [p.x + [0.36, 0.28, 0.22][k], p.y + 0.2, 0.15] }) : null;
        if (ph) { ph.userData.home = null; ph.scale.setScalar(0.001); }
        return { m, ph, p };
      });
      tierPos.push(items.map(it => it.p));
      return { g, items };
    });
    const seg = [];
    for (let k = 1; k < 4; k++) tierPos[k].forEach((p, i) => { const q = tierPos[k - 1][Math.floor(i / M.PATH.branch)]; seg.push(q.x, q.y - 0.2, -0.05, p.x, p.y + 0.18, -0.05); });
    lines(root, seg, COLOR.lo);
    const GH = V(X - 3.4, my - 0.75, 0), GA = V(AC.x - 0.55, my - 0.8, 0);
    labels.push(mark('outside', () => V(X - 6.6, my + 1.3, 0), 'board'), mark('cytoplasm', () => V(X - 6.6, my - 1.2, 0), 'board'),
      mark('receptor', () => V(X - 5.1, my + 1.2, 0.4)), mark("G 단백질", () => ga.position.clone().add(V(-0.9, -0.5, 0))), mark("아데닐산 고리화효소", () => V(AC.x + 0.1, my + 1.35, 0.3)),
      mark('cAMP', () => V(AC.x - 0.4, my - 2.1, 0.3)), mark('kinase', () => V(cx0 + 1.1, TY[0], 0)), mark('×3', () => V(cx0 + 3.5, TY[1], 0)), mark('×9', () => V(cx0 + 4.4, TY[2], 0)), mark('×27', () => V(cx0 + 4.4, TY[3], 0)));
    ups.push(s => {
      const t = M.local(s, M.PATH), on = M.pathOn(t), b = M.smooth(t, ...P.bind) * on;
      R.set(b);
      lig.position.set(X - 4, my + 1.1 + 2.4 * (1 - b), 0);
      const gm = M.smooth(t, ...P.gprot) * on;
      vl(ga.position, GH, GA, gm); ga.material = gm > 0.5 ? blue : paper;
      acCat.material = gm > 0.9 ? red : paper;
      const ca = M.campOn(t);
      for (let k = 0; k < CN; k++) {
        const [a, r] = cdir[k], rr = r * 1.4 * ca, life = M.smooth(t, P.camp[0] + 0.03 * k, P.camp[0] + 0.03 * k + 0.4) * on;
        cm.put(k, AC.x + 0.2 + rr * Math.cos(a) * 1.3, my - 1.5 + rr * Math.sin(a) * 0.45, 0.25 + 0.15 * Math.sin(a * 3), 0.08 * life + 1e-4);
      }
      cm.done();
      tiers.forEach(({ items }, k) => {
        items.forEach(({ m, ph }, i) => {
          const lag = Math.min(i / items.length, 1) * 0.25;                              // a ripple across the tier
          const v = M.smooth(t, P.tiers[k][0] + lag, P.tiers[k][1]) * on;
          m.material = v > 0.5 ? red : paper;
          if (ph) ph.scale.setScalar(Math.max(v, 0.001) * 0.1);
        });
      });
    });
  }

  // ---------- 4.3 changed pathways: normal, blocked, stuck on ----------
  {
    const X = ST.change, cols = [-5.2, 0, 5.2], my = 2.4;
    M.CASES.forEach((C, i) => {
      const x = X + cols[i];
      const g = asm(C.key, root, { title: { normal: "정상 경로", blocked: "수용체 차단됨", stuck: "전달 단백질이 계속 켜진 상태" }[C.key], sub: { normal: "리간드가 결합해 있는 동안 켜지고, 떨어지면 꺼집니다", blocked: "길항제(약물 또는 독소)가 결합 부위를 채웁니다", stuck: "돌연변이로 신호가 없어도 전달 과정이 계속 활성화됩니다" }[C.key] });
      bilayer(g, x, my, 3.6, 1.8, "막");
      const R = gpcr(g, x, my);
      const lig = part(g, ball, { pal: 'red', tone: 'hi', name: "리간드" }); lig.scale.setScalar(0.28); lig.userData.home = null;
      const anta = C.key === 'blocked' ? part(g, box(0.62, 0.36, 0.5, 0.12), { pal: 'blue', tone: 'hi', name: "결합 부위에 있는 길항제", pos: [x, my + 1.0, 0] }) : null;
      const relay = part(g, box(0.9, 0.55, 0.6, 0.15), { pal: 'paper', tone: 'hi', name: C.key === 'stuck' ? "돌연변이 전달 단백질" : "전달 단백질", pos: [x, my - 1.35, 0] });
      const B = graphBoard(g, { at: [x - 1.6, -3.2, 0], x: [0, 8], y: [0, 1.2], unit: [0.4, 2.2], grid: [1, 0.2], ticks: [2, 0.5] });
      const resp = Array.from({ length: 401 }, (_, k) => M.response(C.relay, k * M.CHANGE.run / 400));
      const rf = t => resp[Math.min(Math.round(t / M.CHANGE.run * 400), 400)];
      const rc = liveCurve(B, g, { pal: C.key === 'stuck' ? 'red' : C.key === 'blocked' ? 'blue' : 'ink', r: 0.035, name: "반응" });
      const lc = liveCurve(B, g, { pal: 'dark', r: 0.015, name: "리간드 있음" });
      labels.push(mark(C.name, () => V(x - 1.7, my + 2.5, 0), 'board'), ...(i === 0 ? [mark('response', () => B.P(0, 1.2).add(V(0.85, 0.2, 0)), 'axis'), mark('time', () => B.P(8, 0).add(V(0.4, -0.25, 0)), 'axis')] : []));
      ups.push(s => {
        const t = M.local(s, M.CHANGE), L = M.ligandIn(t), b = C.key === 'blocked' ? 0 : L;
        R.set(b);
        lig.position.set(x - 0.15, my + 0.95 + 2.4 * (1 - L) + (C.key === 'blocked' ? 0.55 * L : 0), 0.15);
        relay.material = C.relay(t) > 0.5 ? (C.key === 'normal' ? blue : C.key === 'stuck' ? red : paper) : paper;
        rc.set(rf, 0, Math.max(t, 0.05)); lc.set(u => M.ligandIn(u) * 1.1, 0, Math.max(t, 0.05));
        if (anta) anta.position.y = my + 1.0;
      });
    });
  }

  // ---------- 4.4 negative feedback: glucose after a meal ----------
  {
    const X = ST.neg;
    const B = graphBoard(root, { at: [X - 4.5, -3.6 - 60 * 0.04, 0], x: [0, 180], y: [60, 240], unit: [0.05, 0.04], grid: [15, 10], ticks: [30, 20] });
    const ng = asm('range', root, { title: "정상 범위", sub: `${M.GLU.lo}–${M.GLU.hi} mg/dL, 설정점 약 ${M.GLU.set}` });
    const band = region(B, ng, { pal: 'dark', opacity: 0.12, name: "정상 범위" }); band.set(() => M.GLU.lo, () => M.GLU.hi, 0, 180);
    tag(band, "정상 범위", 'faint');
    lines(ng, [...B.P(0, M.GLU.set, 0.012).toArray(), ...B.P(180, M.GLU.set, 0.012).toArray()], COLOR.mid);
    const gg = asm('glucose', root, { title: "혈당", sub: "식후에 올라가고, 설정점으로 되돌려집니다" });
    const gc = liveCurve(B, gg, { pal: 'red', r: 0.05, name: "포도당" }), gd = dot(gg, { pal: 'red', r: 0.13, name: "현재" });
    const ig = asm('insulin', root, { title: "인슐린", sub: "포도당이 늘면 췌장에서 분비됩니다. 오른쪽 축에 표시됩니다" });
    const ic = liveCurve(B, ig, { pal: 'blue', r: 0.035, name: "인슐린" }), id = dot(ig, { pal: 'blue', r: 0.1, name: "현재" });
    const dg = asm('diabetes', root, { title: "인슐린 없음", sub: "제1형 당뇨병: 되먹임 고리가 끊어진 상태" });
    const dc = liveCurve(B, dg, { pal: 'dark', r: 0.025, name: "포도당 있음, 인슐린 없음" });
    const insY = I => 60 + I;                                   // insulin plotted 1 µU/mL per mg/dL, from 60
    const right = [];
    for (let I = 0; I <= 100; I += 20) right.push({ cls: 'tick', html: `${I}`, at: () => B.P(180, insY(I)).add(V(0.45, 0, 0)) });
    labels.push(...B.tickLabels({ xName: "t (min)", yName: "포도당 (mg/dL)" }).filter(L => L.cls !== 'axis'), ...right,
      mark("<i>t</i> (min)", () => B.P(180, 60).add(V(0.3, -0.5, 0)), 'axis'), mark("포도당 (mg/dL)", () => B.P(0, 240).add(V(1.6, 0.35, 0)), 'axis'), mark("인슐린 (µU/mL)", () => B.P(180, 160).add(V(0.6, 0.35, 0)), 'axis'),
      mark('meal', () => B.P(0, 60).add(V(0.2, -0.55, 0))), mark("설정값", () => B.P(150, M.GLU.set + 4)), mark("인슐린 없음", () => B.P(150, M.diabetic(150) + 7)));
    ups.push(s => {
      const t = Math.max(M.gluT(s), 0.5);
      gc.set(M.glucose, 0, t); ic.set(u => insY(M.insulin(u)), 0, t); dc.set(M.diabetic, 0, t);
      putAt(B, gd, t, M.glucose(t), 0.08); putAt(B, id, t, insY(M.insulin(t)), 0.08);
    });
  }

  // ---------- 4.4 positive feedback: labour ----------
  {
    const X = ST.pos, C = V(X + 1.9, 4.8, 0), Rr = 1.9;
    const lg = asm('loop', root, { title: "순환 고리", sub: "늘어남 → 옥시토신 → 수축 → 더 늘어남" });
    part(lg, new THREE.TorusGeometry(Rr, 0.05, 10, 96), { pal: 'dark', tone: 'mid', name: "되먹임 고리", pos: C.toArray() });
    const NODES = [["자궁경부의 신장", 90], ["옥시토신 분비", -30], ["자궁 수축", 210]];
    for (const [, a] of NODES) { const r = a * Math.PI / 180; part(lg, ball, { pal: 'paper', tone: 'hi', name: "단계", pos: [C.x + Rr * Math.cos(r), C.y + Rr * Math.sin(r), 0] }).scale.setScalar(0.32); }
    const bead = part(lg, ball, { pal: 'red', tone: 'hi', name: "반복할 때마다 커지는 신호" }); bead.userData.home = null;
    const B = graphBoard(root, { at: [X - 2.6, -2.4, 0], x: [0, 9], y: [0, 3.5], unit: [1.0, 1.3], grid: [0.5, 0.5], ticks: [10, 10] });
    const cg = asm('contractions', root, { title: "수축", sub: "매번 이전보다 더 강하다" });
    const cc = liveCurve(B, cg, { pal: 'red', r: 0.045, n: 240, name: "수축 세기" });
    const og = asm('oxytocin', root, { title: "옥시토신", sub: "뇌하수체 후엽에서 분비되는 호르몬" });
    const oc = liveCurve(B, og, { pal: 'blue', r: 0.035, name: "옥시토신 농도" });
    labels.push(...NODES.map(([h, a]) => mark(h, () => { const r = a * Math.PI / 180; return V(C.x + (Rr + 0.95) * Math.cos(r), C.y + (Rr + 0.55) * Math.sin(r), 0); })),
      mark('time', () => B.P(9, 0).add(V(0.4, -0.3, 0)), 'axis'), mark('strength', () => B.P(0, 3.5).add(V(0.9, 0.3, 0)), 'axis'),
      mark("출산: 고리가 멈춘다", () => B.P(M.POS.n * M.POS.per * 0.9, 3.25)), mark('oxytocin', () => B.P(1.2, M.oxy(1.2) + 0.35)));
    ups.push(s => {
      const t = M.posT(s), birth = M.POS.n * M.POS.per;
      cc.set(M.contraction, 0, Math.min(Math.max(t, 0.05), 9)); oc.set(M.oxy, 0, Math.min(Math.max(t, 0.05), 9));
      const lap = t < birth ? (t / M.POS.per) % 1 : 0, a = Math.PI / 2 - lap * TAU, k = Math.min(Math.floor(t / M.POS.per), M.POS.n - 1);
      bead.visible = t < birth;
      bead.position.set(C.x + Rr * Math.cos(a), C.y + Rr * Math.sin(a), 0.1); bead.scale.setScalar(0.14 * M.POS.gain ** (k / 1.6));
    });
  }

  // ---------- 4.5 the cell cycle: a wheel and DNA per cell ----------
  {
    const X = ST.cycle, W = V(X, 3.2, 0), Rw = 2.2;
    const angle = h => Math.PI / 2 - h / M.CYCLE_H * TAU;          // clockwise from the top
    M.PHASES.forEach((p, i) => {
      const g = asm(p.key, root, { title: `${p.plain} phase`.replace('M phase', 'M phase (mitosis)'), sub: p.what });
      const a0 = angle(M.START[i] + p.h), arc = p.h / M.CYCLE_H * TAU - 0.05;
      const m = part(g, new THREE.TorusGeometry(Rw, 0.32, 14, 96, arc), { pal: { g1: 'paper', s: 'red', g2: 'paper', m: 'blue' }[p.key], tone: 'hi', name: p.plain, pos: W.toArray() });
      m.rotation.z = a0 + 0.025; m.scale.z = 0.6;
    });
    const zg = asm('g0', root, { title: "G0", sub: "세포 주기 밖의 휴지 상태로, 우리 몸의 세포 대부분이 여기에 있습니다" });
    const za = angle(M.START[1] * 0.45), Z = V(W.x + (Rw + 1.6) * Math.cos(za), W.y + (Rw + 1.6) * Math.sin(za), 0);
    part(zg, new THREE.TorusGeometry(0.6, 0.2, 12, 48), { pal: 'base', tone: 'mid', name: "G0", pos: Z.toArray() }).scale.z = 0.6;
    const hand = asm('hand', root, { title: "현재", sub: "한 세포가 세포 주기에서 있는 위치" });
    const hr = rod(hand, { r: 0.05, pal: 'ink', name: "시침" }), hd = dot(hand, { pal: 'ink', r: 0.2, name: "이 세포" });
    const B = graphBoard(root, { at: [X - 4.8, -4.4, 0], x: [0, 48], y: [0, 4.5], unit: [0.2, 0.7], grid: [4, 0.5], ticks: [12, 1] });
    const dg = asm('dnaC', root, { title: "세포당 DNA 양", sub: "S기에 2C → 4C, M기 끝에 두 딸세포로 반씩 나뉩니다" });
    const dc = liveCurve(B, dg, { pal: 'red', r: 0.045, n: 400, name: "DNA 양" }), dd = dot(dg, { pal: 'red', r: 0.13, name: "현재" });
    for (const c of [0, 1]) for (let i = 1; i < 4; i++) dashUp(B, root, c * M.CYCLE_H + M.START[i], 0, 4.5, COLOR.lo);
    dashUp(B, root, M.CYCLE_H, 0, 4.5, COLOR.mid);
    labels.push(...B.tickLabels({ xName: 'hours', yName: "세포당 DNA (C)" }),
      ...M.PHASES.map((p, i) => mark(p.name, () => { const a = angle(M.START[i] + p.h / 2); return V(W.x + (Rw + 0.85) * Math.cos(a), W.y + (Rw + 0.7) * Math.sin(a), 0); })),
      mark("G<sub>0</sub>", () => Z.clone().add(V(0, 0, 0.4))), mark(`${M.CYCLE_H} h`, () => W.clone().add(V(0, -0.9, 0))),
      ...[0, 1].flatMap(c => M.PHASES.map((p, i) => ({ cls: 'tick', html: p.name, at: () => B.P(c * M.CYCLE_H + M.START[i] + p.h / 2, 4.75).add(V(0.12, 0, 0)) }))).filter(L => !/M$|^M/.test(L.html)));
    ups.push(s => {
      const h = M.cycleH(s), a = angle(h);
      setRod(hr, W.clone().setZ(0.3), V(W.x + (Rw - 0.4) * Math.cos(a), W.y + (Rw - 0.4) * Math.sin(a), 0.3));
      hd.position.set(W.x + Rw * Math.cos(a), W.y + Rw * Math.sin(a), 0.45);
      dc.set(M.dnaC, 0, Math.max(h, 0.1)); putAt(B, dd, h, M.dnaC(h), 0.08);
    });
  }

  // ---------- 4.5 mitosis: 2n = 4, two homologous pairs ----------
  {
    const X = ST.mitosis, b = 3.1, Z = 0.3;
    const mg = asm('cellm', root, { title: "세포", sub: "세포질 분열 때 막이 조여 둘로 나뉩니다" });
    const NT = 160, one = liveTube(NT, 0.06, 8), two = [liveTube(NT, 0.06, 8), liveTube(NT, 0.06, 8)];
    const oneM = tag(part(mg, one, { pal: 'ink', tone: 'mid', name: "원형질막" }), "원형질막"), twoM = two.map(g => tag(part(mg, g, { pal: 'ink', tone: 'mid', name: "원형질막" }), "원형질막"));
    const pts = Array.from({ length: NT + 1 }, () => V());
    // a Cassini oval: one closed curve while a < b, two loops past a = b (the cell, then its two daughters)
    const cassini = a => {
      if (a < b) {
        for (let i = 0; i <= NT; i++) { const th = i / NT * TAU, c2 = Math.cos(2 * th), s2 = Math.sin(2 * th), r = Math.sqrt(a * a * c2 + Math.sqrt(Math.max(b ** 4 - a ** 4 * s2 * s2, 0))); pts[i].set(X + r * Math.cos(th) * 1.0, r * Math.sin(th), 0); }
        one.update(pts); oneM.visible = true; twoM.forEach(m => { m.visible = false; });
        return;
      }
      const tm = 0.5 * Math.asin(Math.min(b * b / (a * a), 1)) - 1e-4, H = NT / 2;
      for (const side of [0, 1]) {
        for (let i = 0; i <= NT; i++) {
          const up = i <= H, u = up ? i / H : (i - H) / H, th = up ? lerp(-tm, tm, u) : lerp(tm, -tm, u);
          const c2 = Math.cos(2 * th), s2 = Math.sin(2 * th), q = Math.sqrt(Math.max(b ** 4 - a ** 4 * s2 * s2, 0)), r = Math.sqrt(Math.max(a * a * c2 + (up ? q : -q), 0));
          pts[i].set(X + (side ? -1 : 1) * r * Math.cos(th), r * Math.sin(th), 0);
        }
        two[side].update(pts);
      }
      oneM.visible = false; twoM.forEach(m => { m.visible = true; });
    };
    const A_END = 1.16 * b, dCentre = a => a < b ? a * 0.8 : 0.5 * (Math.sqrt(a * a + b * b) + Math.sqrt(Math.max(a * a - b * b, 0)));
    // chromosomes: [length, homolog colour, metaphase y]; each has two sister chromatids
    const CH = [[1.5, 'red', -1.85], [0.9, 'red', -0.55], [0.9, 'blue', 0.45], [1.5, 'blue', 1.75]];
    const cg = asm('chromosomes', root, { title: "염색체", sub: "상동 염색체 두 쌍(2n = 4): 빨강은 한쪽 부모, 파랑은 다른 쪽 부모에게서 왔습니다" });
    const rnd = k => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const chroms = CH.map(([L, pal, my], i) => ({
      L, my, loose: V(-0.75 + 1.5 * rnd(i), -0.8 + 1.6 * rnd(i + 9), 0), ang: rnd(i + 4) * Math.PI,
      sis: [0, 1].map(j => { const m = part(cg, capsule, { pal, tone: 'hi', name: `자매 염색 분체(${pal === 'red' ? 'maternal' : 'paternal'})` }); m.userData.home = null; return m; }),
      dl: [0, 1].map(j => V(-0.35 + rnd(i * 3 + j) * 0.7, -0.45 + rnd(i * 5 + j + 2) * 0.9, 0)), dang: [0, 1].map(j => rnd(i * 7 + j) * Math.PI),
    }));
    const sg = asm('spindle', root, { title: "방추사", sub: "두 중심체에서 뻗은 미세 소관: 각 동원체에 붙어 자매 염색 분체를 끌어당겨 분리합니다" });
    const fibres = chroms.flatMap(() => [0, 1].map(() => rod(sg, { r: 0.022, pal: 'dark', name: "방추 미세소관" })));
    const poles = [0, 1].map(() => { const m = dot(sg, { pal: 'ink', r: 0.17, name: "중심체" }); m.userData.home = null; return m; });
    const ng = asm('envelope', root, { title: "핵막", sub: "유사 분열이 시작되면 분해되고, 새 핵 둘레에 다시 형성됩니다" });
    const NB = 22, env = [0, 1, 2].map(() => many(ng, smallBall, NB, { pal: 'base', tone: 'mid', name: "핵막" }));
    const ring = (m, cx, r, s, spread = 1) => { for (let k = 0; k < NB; k++) { const a = k / NB * TAU; m.put(k, cx + r * spread * Math.cos(a), r * spread * Math.sin(a), 0.1, s); } m.done(); };
    const pl = asm('plate', root, { title: "중기판", sub: "두 극의 한가운데에 있는 면으로, 염색체가 여기에 정렬합니다" });
    const plate = part(pl, new THREE.BoxGeometry(0.02, 5.2, 0.02), { pal: 'dark', tone: 'lo', name: "중기판", pos: [X, 0, Z - 0.2] }); plate.userData.home = null;
    let stage = 0;
    labels.push(mark('', () => V(X - 1.1, b + 0.75, 0), 'board'));
    labels[labels.length - 1].text = () => M.MIT.stages[stage][0];
    const p = V(), q = V();
    ups.push(s => {
      const t = M.mitT(s), co = M.condense(t), al = M.align(t), se = M.separate(t), cl = M.cleave(t);
      stage = Math.max(M.stageAt(t), 0);
      const a = cl * A_END; cassini(a);
      const dc = dCentre(Math.max(a, 0.001)) * (a > 0 ? 1 : 0);             // daughter-cell centres, ±dc
      // poles: together by the nucleus, apart in prophase, riding out with the daughters
      const pa = M.smooth(t, 2.0, 4.0), px = lerp(0.3, 2.65, pa) + 1.1 * cl, py = lerp(1.6, 0, pa);
      poles.forEach((m, j) => { m.visible = t < 13.4; m.position.set(X + (j ? 1 : -1) * px, py, Z); });
      chroms.forEach((c, i) => c.sis.forEach((m, j) => {
        const sgn = j ? 1 : -1, ex = sgn * 0.15;
        // G2: loose; aligned on the plate; pulled to the poles; loose again in each daughter
        p.set(c.loose.x + ex * 0.5, c.loose.y, 0).lerp(q.set(ex, c.my, 0), al);
        if (se > 0) p.lerp(q.set(sgn * 2.1, c.my * 0.55, 0), se);
        if (cl > 0) { const dx = sgn * Math.max(dc, 2.1); p.lerp(q.set(dx + c.dl[j].x, c.dl[j].y, 0), M.smooth(t, 11.0, 13.6)); }
        const ang = lerp(c.ang, 0, Math.max(al, 0)) + (t > 11 ? c.dang[j] * M.smooth(t, 11.0, 13.6) : 0);
        const L = c.L * lerp(0.8, 1, co) * (1 - 0.12 * se * (1 - cl)), r = lerp(0.035, 0.14, co);
        m.position.set(X + p.x, p.y, Z + 0.05 * j); m.rotation.set(0, 0, ang); m.scale.set(2 * r, L / 2, 2 * r);
        const f = fibres[i * 2 + j], on = M.smooth(t, 3.6, 5.0) * (1 - M.smooth(t, 10.8, 11.6));
        f.visible = on > 0.05;
        if (f.visible) setRod(f, poles[j].position, tmp.set(X + p.x - sgn * r * 0.6, p.y, Z));
        if (f.visible) f.scale.y *= on;
      }));
      ring(env[0], X, 1.55, 0.09 * (1 - M.smooth(t, 2.6, 4.2)), 1 + 0.4 * M.smooth(t, 2.6, 4.2));
      const re = M.smooth(t, 11.8, 13.4), dxx = Math.max(dc, 2.1);
      ring(env[1], X - dxx, 1.05, 0.08 * re + 1e-4); ring(env[2], X + dxx, 1.05, 0.08 * re + 1e-4);
      plate.visible = al > 0.6 && se < 0.4;
    });
  }

  // ---------- 4.6 cyclins and CDKs ----------
  {
    const X = ST.reg;
    const B = graphBoard(root, { at: [X - 4.8, -4.2, 0], x: [0, 48], y: [0, 1.2], unit: [0.2, 4.2], grid: [4, 0.1], ticks: [12, 0.5] });
    const cg = asm('cyclin', root, { title: "사이클린", sub: "간기 동안 만들어지고, 유사 분열 동안 분해됩니다" });
    const cc = liveCurve(B, cg, { pal: 'red', r: 0.045, n: 400, name: "사이클린 농도" }), cd = dot(cg, { pal: 'red', r: 0.13, name: "현재" });
    const kg = asm('cdk', root, { title: "CDK", sub: "사이클린 의존성 키네이스: 항상 존재하며, 사이클린과 함께일 때만 활성화됩니다" });
    curve(B, kg, () => M.REG.cdk, 0, 48, { pal: 'dark', r: 0.022, name: "CDK 농도" });
    const mg = asm('mpf', root, { title: "사이클린–CDK 활성", sub: "MPF: 문턱값을 넘으면 켜져서 세포를 유사 분열로 이끕니다" });
    const mc = liveCurve(B, mg, { pal: 'blue', r: 0.04, n: 400, name: "MPF 활성" });
    const chk = asm('checkpoints', root, { title: "체크포인트", sub: "G1, G2, M: 세포 주기는 조건이 충족될 때까지 여기서 기다립니다" });
    for (const c of [0, 1]) for (const k of M.CHECKS) dashUp(B, chk, c * M.CYCLE_H + k.at, 0, 1.2, COLOR.ink);
    for (const c of [0, 1]) for (const k of M.CHECKS) { const m = part(chk, new THREE.OctahedronGeometry(0.14), { pal: 'ink', tone: 'hi', name: k.name.replace(/<\/?sub>/g, ''), pos: B.P(c * M.CYCLE_H + k.at, 1.2, 0.08).toArray() }); m.userData.home = null; }
    // the complex itself, beside the graph: cyclin docks on CDK as it builds; active, the pair phosphorylates a target
    const C0 = V(X - 0.6, 3.4, 0);
    const cdk = part(kg, box(1.3, 0.9, 0.9, 0.2), { pal: 'paper', tone: 'hi', name: "CDK", pos: C0.toArray() });
    const cyc = part(cg, ball, { pal: 'red', tone: 'hi', name: "사이클린" }); cyc.userData.home = null;
    const tgt = part(mg, box(0.8, 0.6, 0.6, 0.15), { pal: 'paper', tone: 'mid', name: "표적 단백질", pos: [C0.x + 1.55, C0.y - 1.0, 0] });
    const tph = part(mg, smallBall, { pal: 'ink', tone: 'hi', name: "인산", pos: [C0.x + 2.05, C0.y - 0.65, 0.2] }); tph.userData.home = null;
    labels.push(...B.tickLabels({ xName: 'hours', yName: 'level' }),
      ...[0, 1].flatMap(c => M.CHECKS.map((k, i) => mark(k.name.replace(' checkpoint', ''), () => B.P(c * M.CYCLE_H + k.at, 1.2).add(V([-0.35, -0.25, 0.3][i], 0.42, 0))))),
      mark('cyclin', () => B.P(17, M.cyclin(17) + 0.12)), mark('CDK', () => B.P(5, M.REG.cdk + 0.08)), mark('MPF', () => B.P(23.5, 1.05).add(V(-0.75, 0, 0))),
      mark('CDK', () => C0.clone().add(V(0, -0.85, 0.5))), mark('cyclin', () => cyc.position.clone().add(V(0.0, 0.62, 0))), mark('target', () => V(C0.x + 1.55, C0.y - 1.65, 0.4)));
    ups.push(s => {
      const h = M.regH(s), c = M.cyclin(h), a = M.mpf(h);
      cc.set(M.cyclin, 0, Math.max(h, 0.1)); mc.set(M.mpf, 0, Math.max(h, 0.1)); putAt(B, cd, h, c, 0.08);
      cyc.scale.setScalar(0.15 + 0.38 * c);
      cyc.position.set(C0.x - 0.15, C0.y + 0.55 + 0.35 * c + 1.4 * (1 - Math.min(c / M.MPF_T, 1)), 0);
      cdk.material = a > 0.3 ? blue : paper; tgt.material = a > 0.3 ? red : paper;
      tph.scale.setScalar(0.1 * a + 1e-3);
    });
  }

  // ---------- 4.6 cancer and apoptosis: a sheet of cells ----------
  {
    const X = ST.cancer, T = M.TIS, sp = 1.12, cell = V(1.0, 0.55, 1.0);
    const at = (i, j) => V(X + (i - (T.cols - 1) / 2) * sp, 0, (j - (T.rows - 1) / 2) * sp);
    const tg = asm('tissue', root, { title: "정상 조직", sub: "한 층: 접촉 억제와 부착 의존성이 분열을 멈춥니다" });
    const MUT = [3, 2], APO = [1, 1];
    for (let i = 0; i < T.cols; i++) for (let j = 0; j < T.rows; j++) {
      if ((i === MUT[0] && j === MUT[1]) || (i === APO[0] && j === APO[1])) continue;
      part(tg, unitBox, { pal: 'paper', tone: 'mid', name: "정상 세포", pos: at(i, j).toArray() }).scale.copy(cell);
    }
    part(tg, new THREE.BoxGeometry(T.cols * sp + 0.6, 0.06, T.rows * sp + 0.6), { pal: 'base', tone: 'faint', name: "기저막", pos: [X, -0.32, 0] });
    // the clone: 16 positions, the mutant cell then a mound piled on its neighbours
    const kg = asm('clone', root, { title: "종양", sub: "체크포인트가 작동하지 않는 세포는 제한 없이 분열하여 쌓입니다" });
    const base = at(...MUT), spots = [base.clone()];
    for (const [di, dj] of [[0, 0], [1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, -1], [1, -1]]) spots.push(base.clone().add(V(di * sp * 0.8, 0.56, dj * sp * 0.8)));
    for (const [di, dj] of [[0.5, 0.5], [-0.5, 0.5], [0.5, -0.5], [-0.5, -0.5]]) spots.push(base.clone().add(V(di * sp * 0.8, 1.12, dj * sp * 0.8)));
    spots.push(base.clone().add(V(0.25, 1.68, 0.1)), base.clone().add(V(-0.3, 1.68, -0.1)), base.clone().add(V(0, 2.2, 0)));
    const clone = spots.map((p, k) => { const m = part(kg, unitBox, { pal: 'red', tone: 'hi', name: k ? "딸세포" : "돌연변이 세포" }); m.userData.home = null; return m; });
    const parentOf = k => k - 2 ** Math.floor(Math.log2(k));
    const ag = asm('apoptosis', root, { title: "세포 예정사(아폽토시스)", sub: "예정된 세포 죽음: 세포가 줄어들고 깔끔한 조각들로 쪼개집니다" });
    const A0 = at(...APO), dying = part(ag, unitBox, { pal: 'blue', tone: 'hi', name: "손상된 세포" }); dying.userData.home = null;
    const BN = 7, blebs = many(ag, smallBall, BN, { pal: 'blue', tone: 'hi', name: "아폽토시스 소체" });
    labels.push(mark('tumour', () => base.clone().add(V(0, 3.1, 0))), mark('apoptosis', () => A0.clone().add(V(0, 1.6, 0))), mark("정상 세포 한 층", () => at(6, 4).add(V(-0.6, -0.5, 1.2))));
    ups.push(s => {
      const t = M.cloneT(s), n = M.cloneSize(t), A = M.APOP;
      clone.forEach((m, k) => {
        m.visible = k < n;
        if (!m.visible) return;
        const born = k ? Math.floor(Math.log2(k)) * T.per + T.per : 0, u = k ? M.smooth(t, born, born + 0.9) : 1;
        vl(m.position, spots[parentOf(k)] || spots[0], spots[k], u);
        m.scale.copy(cell).multiplyScalar(0.6 + 0.4 * u);
      });
      const sh = M.smooth(t, ...A.shrink), bl = M.smooth(t, ...A.bleb), gone = M.smooth(t, ...A.gone), back = M.smooth(t, 12.4, 13.8);
      dying.visible = bl < 0.95 || back > 0;
      dying.position.copy(A0);
      dying.scale.copy(cell).multiplyScalar(back > 0 ? back : (1 - 0.45 * sh) * (1 - bl));
      for (let k = 0; k < BN; k++) {
        const a = k / BN * TAU, r = 0.25 + 0.45 * bl;
        blebs.put(k, A0.x + r * Math.cos(a), 0.1 + 0.25 * bl * (k % 2), A0.z + r * Math.sin(a), bl > 0 && back === 0 ? 0.16 * Math.min(bl * 2, 1) * (1 - gone) + 1e-4 : 1e-4);
      }
      blebs.done();
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}

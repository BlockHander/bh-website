// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Bones, ligaments, muscles, the knee and the head as paper solids (../body.js); loads, healing and workloads on graph
// paper (../kit.js). Color code: red is what the page is about (the risk factor named, the load that injures, torn
// fibers, the fracture named, the ACL, the brain, the warm muscle, the workload ratio, the healing phase now, the
// athlete's stage); blue the second thing (extrinsic factors, tissue capacity, the cold muscle, weekly load, the PCL,
// the criteria to pass). Every moving thing runs on loops whose periods divide the scene's run.
import * as THREE from 'three';
import { part, cyl, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, dot, rod, setRod, putAt, region, bars } from '../kit.js';
import { V, lerp, smooth, frac, ends, mark, live, slab, ball, stick, setStick, tube, fader, fade } from '../body.js';
import * as M from './model.js';

export const ST = { risk: 0, overuse: 40, soft: 84, bone: 124, knee: 164, concussion: 200, warm: 236, acwr: 276, healing: 316, rehab: 356 };

const TAU = 2 * Math.PI, f = M.f;
const free = m => { m.userData.home = null; return m; };
const meshes = g => { const out = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) out.push(o); }); return out; };
function lighter(groups, RED) {
  const mats = groups.map(l => l.map(m => m.material));
  return k => groups.forEach((l, i) => l.forEach((m, j) => { m.material = i === k ? RED : mats[i][j]; }));
}
// a jointed athlete seen side-on, facing +x (the forces chapter's figure): pose(angles) from joint angles
const SEGL = { trunk: 1.3, upper: 0.72, fore: 0.68, thigh: 1, shank: 1 };
function rig(parent, { s = 1, pal = 'paper', tone = 'mid' } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const o = { pal, tone };
  const seg = (rA, rB, name) => free(part(g, cyl(rA * s, 1, 14, rB * s), { ...o, name }));
  const head = free(ball(g, 0.3 * s, [0, 0, 0], { ...o, name: "Đầu", s: [0.9, 1.05, 0.9] })), trunk = seg(0.3, 0.4, "Thân cây");
  const limbs = [1, -1].map(side => ({ side, upper: seg(0.15, 0.12, "Cánh tay trên"), fore: seg(0.11, 0.09, "Cẳng tay"), thigh: seg(0.24, 0.17, "Đùi"), shank: seg(0.16, 0.11, "Cẳng chân"), foot: free(ball(g, 0.2 * s, [0, 0, 0], { ...o, name: "Chân", s: [1.4, 0.5, 0.8] })) }));
  const W = (p, z) => V(p[0], p[1], z * s);
  const pose = ({ hip = [0, 2 * s], lean = 0, legs = [[0, 0], [0, 0]], arms = [[0, 0], [0, 0]] }) => {
    const at = (dx, dy) => [hip[0] + dx * s, hip[1] + dy * s], dn = (a, L) => [L * Math.sin(a), -L * Math.cos(a)];
    const sh = [SEGL.trunk * Math.sin(lean), SEGL.trunk * Math.cos(lean)];
    setStick(trunk, W(at(0, 0), 0), W(at(...sh), 0)); head.position.copy(W(at(sh[0] + 0.45 * Math.sin(lean), sh[1] + 0.45 * Math.cos(lean)), 0));
    limbs.forEach((L, i) => {
      const z = 0.3 * L.side, [a, k] = legs[i], [b, e] = arms[i], kn = dn(a, 1), an = dn(a - k, 1), el = dn(b, SEGL.upper), ha = dn(b + e, SEGL.fore);
      const K = at(...kn), A = at(kn[0] + an[0], kn[1] + an[1]), S = at(...sh), El = at(sh[0] + el[0], sh[1] + el[1]), Ha = at(sh[0] + el[0] + ha[0], sh[1] + el[1] + ha[1]);
      setStick(L.thigh, W(at(0, 0), z), W(K, z)); setStick(L.shank, W(K, z), W(A, z)); L.foot.position.copy(W([A[0] + 0.14 * s, A[1] - 0.06 * s], z));
      setStick(L.upper, W(S, z * 1.3), W(El, z * 1.3)); setStick(L.fore, W(El, z * 1.3), W(Ha, z * 1.3));
    });
  };
  return { group: g, pose, s };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red');

  // ---------- opener: intrinsic risk factors close round the athlete, extrinsic ones further out ----------
  {
    const X = ST.risk, CY = 4.6, lists = [];
    const ath = asm('athlete', root, { title: "Vận động viên", sub: "yếu tố nội sinh ở bên trong vận động viên; yếu tố ngoại sinh đến từ bên ngoài" });
    rig(ath, { s: 1.1 }).pose({ hip: [X, 2.2], arms: [[0.15, 0.2], [0.15, 0.2]] });
    const at = r => { const ins = r.kind === 'intrinsic', list = M.RISKS.filter(x => x.kind === r.kind), i = list.indexOf(r); return V(X + (ins ? -4.2 : 4.2), 9.4 - 1.75 * i, 0); };
    M.RISKS.forEach(r => { const g = asm(r.key, root, { title: r.name, sub: `${r.kind}: ${r.why}` }); slab(g, 1.1, 1.1, 0.5, at(r).toArray(), { pal: r.kind === 'intrinsic' ? 'paper' : 'blue', name: r.name }); lists.push(meshes(g)); });
    const light = lighter(lists, RED);
    let k = 0;
    labels.push(...M.RISKS.map(r => mark(r.name, () => at(r).add(V(r.kind === 'intrinsic' ? -3.2 : 3.4, 0, 0.4)), 'tick')), mark('intrinsic', () => V(X - 4.2, 11.0, 0), 'vec'), mark('extrinsic', () => V(X + 4.2, 11.0, 0), "vec blue"),
      live(() => V(X, -1.6, 0), () => `${M.RISKS[k].name} (${M.RISKS[k].kind})`, 'board'));
    ups.push(s => { k = M.cycle(s, 'risk', M.RISKS.length).k; light(k); });
  }

  // ---------- HL: acute (one load above capacity) against overuse (repeated loads wearing capacity down) ----------
  {
    const X = ST.overuse;
    const A = graphBoard(root, { at: [X - 10.4, 0, 0], x: [0, 10], y: [0, 1.6], unit: [0.9, 3.4], grid: [1, 0.2], ticks: [2, 0.5] });
    const Bd = graphBoard(root, { at: [X + 0.8, 0, 0], x: [0, M.DAYS], y: [0, 1.6], unit: [9.6 / M.DAYS, 3.4], grid: [1, 0.2], ticks: [2, 0.5] });
    const ac = asm('acute', root, { title: "Chấn thương cấp tính", sub: "một lần tải đột ngột lớn hơn mức mô chịu được" });
    curve(A, ac, () => M.CAP0, 0, 10, { pal: 'blue', r: 0.04, name: "Năng lực" });
    const spike = t => 0.25 + (M.SPIKE - 0.25) * Math.exp(-(((t - 6) / 0.35) ** 2));
    const ca = liveCurve(A, ac, { pal: 'red', r: 0.06, name: "Vật nâng" });
    const ov = asm('overuse', root, { title: "Chấn thương do dùng quá mức (mạn tính)", sub: "các lần tải đều thấp hơn khả năng chịu, lặp lại mà không đủ hồi phục" });
    const capLine = t => M.capAfter(Math.min(Math.floor(t + 0.5), M.DAYS));
    const cc = liveCurve(Bd, ov, { pal: 'blue', r: 0.05, n: 300, name: "Năng lực" });
    const loads = Array.from({ length: M.DAYS }, (_, i) => { const r = rod(ov, { pal: i + 1 >= M.N_FAIL ? 'red' : 'dark', r: 0.08, name: `Tải ngày ${i + 1}` }); setRod(r, Bd.P(i + 1, 0, 0.05), Bd.P(i + 1, M.REP.load, 0.05)); return r; });
    let t = 0, d = 0;
    labels.push(...A.tickLabels({ xName: 'time', yName: "tải ÷ khả năng chịu đựng" }), ...Bd.tickLabels({ xName: 'days', yName: ' ' }),
      mark('acute', () => A.P(5, 1.6).add(V(0, 0.8, 0)), 'board'), mark('overuse', () => Bd.P(M.DAYS / 2, 1.6).add(V(0, 0.8, 0)), 'board'),
      mark('capacity', () => A.P(1, M.CAP0 + 0.12), "vec blue"), live(() => t > 6.2 ? A.P(6.6, M.SPIKE).add(V(1.4, 0, 0)) : null, () => "chấn thương: tải > khả năng chịu đựng", "vec red"),
      live(() => d >= M.N_FAIL ? Bd.P(M.N_FAIL, 1.3) : null, () => `ngày ${M.N_FAIL}: khả năng chịu đã giảm xuống bằng mức tải`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'overuse'); t = 10 * smooth(0.02, 0.45, u); d = M.DAYS * smooth(0.45, 0.9, u);
      ca.visible = t > 0.05; if (ca.visible) ca.set(spike, 0, t);
      cc.visible = d > 0.05; if (cc.visible) cc.set(capLine, 0, d);
      loads.forEach((r, i) => { r.visible = d >= i + 1; });
    });
  }

  // ---------- soft tissue: a sprained ligament and a strained muscle through grades I–III; a contusion ----------
  {
    const X = ST.soft, lists = [];
    const tear = (g, A, B, n, pal) => Array.from({ length: n }, (_, i) => { const o = V(0, (i - (n - 1) / 2) * 0.16, (i % 2 ? 0.12 : -0.12));
      return [free(stick(g, A.clone().add(o), A.clone().lerp(B, 0.5).add(o), 0.06, { pal, name: "Sợi collagen" })), free(stick(g, B.clone().add(o), A.clone().lerp(B, 0.5).add(o), 0.06, { pal, name: "Sợi collagen" })), A.clone().add(o), B.clone().add(o)]; });
    // sprain: a ligament joining two bones
    const sp = asm('sprain', root, { title: "Bong gân", sub: "một dây chằng (nối xương với xương) bị kéo căng hoặc rách" });
    const L0 = V(X - 8.5, 3.4, 0), L1 = V(X - 4.5, 3.4, 0);
    stick(sp, V(X - 11.5, 3.4, 0), V(X - 9, 3.4, 0), 0.8, { pal: 'base', name: "Xương" }); stick(sp, V(X - 4, 3.4, 0), V(X - 1.5, 3.4, 0), 0.8, { pal: 'base', name: "Xương" });
    const lig = tear(sp, L0, L1, M.FIBERS, 'paper');
    // strain: a muscle belly and its tendon
    const st = asm('strain', root, { title: "Căng cơ", sub: "một cơ hoặc gân bị kéo giãn hoặc rách" });
    ball(st, 1, [X + 2.2, 3.4, 0], { name: "Bụng cơ", s: [2.0, 1.15, 1.0] });
    const mus = tear(st, V(X + 4.0, 3.4, 0), V(X + 7.6, 3.4, 0), M.FIBERS, 'paper');
    stick(st, V(X + 7.8, 3.4, 0), V(X + 9.6, 3.4, 0), 0.2, { pal: 'base', name: "Gân" });
    // contusion: a blow to the thigh, bleeding spreading in the muscle
    const co = asm('contusion', root, { title: "Dập cơ", sub: "một cú va trực tiếp ép cơ; máu chảy tạo thành vết bầm" });
    stick(co, V(X - 3, -2.6, 0), V(X + 3, -2.6, 0), 1.2, { name: "Cơ đùi" });
    const knee = free(ball(co, 0.7, [0, 0, 0], { pal: 'dark', name: "Đầu gối của đối thủ" })), bruise = free(ball(co, 1, [X, -2.4, 0.6], { pal: 'red', name: "Chảy máu (tụ máu)", mat: RED }));
    lists.push(meshes(sp), meshes(st), meshes(co));
    let g = M.GRADES[0];
    labels.push(mark("bong gân: dây chằng", () => V(X - 6.5, 5.6, 0), 'mark'), mark("căng cơ: cơ–gân", () => V(X + 4, 5.6, 0), 'mark'), mark("dập cơ: một cú va chạm", () => V(X, -4.8, 0), 'mark'),
      live(() => V(X, 8.0, 0), () => `độ ${g.g}: ${g.is}`, 'board'));
    const PAPER = shadeMat('paper');
    ups.push(s => {
      const c = M.cycle(s, 'soft', 3); g = M.GRADES[c.k];
      const torn = g.torn * smooth(0.15, 0.55, c.u);
      for (const list of [lig, mus]) { const n = Math.round(torn * list.length); list.forEach(([a, b, A, B], i) => { const C = A.clone().lerp(B, 0.5), gap = i < n ? 0.3 : 0; setStick(a, A, C.clone().lerp(A, gap)); setStick(b, B, C.clone().lerp(B, gap)); a.material = b.material = i < n ? RED : PAPER; }); }
      const hit = smooth(0.1, 0.3, c.u) * (1 - smooth(0.4, 0.6, c.u)); knee.position.set(X, -2.6 + 3.4 - 2.0 * hit, 1.4);
      const b = (c.k + smooth(0.25, 0.8, c.u)) / 3; bruise.scale.set(0.4 + 1.4 * b, 0.35 + 0.6 * b, 0.25 + 0.4 * b); bruise.visible = c.u > 0.25 || c.k > 0;
    });
  }

  // ---------- bone: seven fracture types, each lit in turn ----------
  {
    const X = ST.bone, SP = 3.2, at = i => X - 3 * SP + SP * i, lists = [], gaps = [];
    M.FRACTURES.forEach((fr, i) => {
      const g = asm(fr.key, root, { title: `gãy xương ${fr.name}`, sub: fr.is }), x = at(i), b = (A, B) => stick(g, A, B, 0.42, { r2: 0.42, name: "Xương" });
      ball(g, 0.7, [x, 0.1, 0], { name: "Đầu xương" }); ball(g, 0.7, [x, 6.4, 0], { name: "Đầu xương" });
      if (fr.key === 'transverse') { const top = new THREE.Group(); g.add(top); stick(top, V(x, 3.15, 0), V(x, 6.3, 0), 0.42, { name: "Xương" }); b(V(x, 0.2, 0), V(x, 2.95, 0)); gaps.push([i, top, V(0.15, 0.25, 0)]); }
      if (fr.key === 'oblique') { b(V(x, 0.2, 0), V(x, 6.3, 0)); part(g, cyl(0.47, 0.05, 24), { pal: 'ink', name: "Đường gãy", pos: [x, 3.2, 0], rot: [0, 0, 0.7] }); }
      if (fr.key === 'spiral') { b(V(x, 0.2, 0), V(x, 6.3, 0)); tube(g, Array.from({ length: 40 }, (_, j) => V(x + 0.44 * Math.cos(j / 39 * 1.6 * TAU), 1.6 + 3.2 * j / 39, 0.44 * Math.sin(j / 39 * 1.6 * TAU))), 0.05, { pal: 'ink', name: "Đường gãy" }); }
      if (fr.key === 'comminuted') { const top = new THREE.Group(); g.add(top); stick(top, V(x, 3.9, 0), V(x, 6.3, 0), 0.42, { name: "Xương" }); b(V(x, 0.2, 0), V(x, 2.5, 0));
        [[-0.5, 3.0], [0.4, 3.2], [-0.1, 3.6]].forEach(([dx, y]) => ball(g, 0.3, [x + dx, y, 0.2], { name: "Mảnh xương", s: [1, 0.8, 0.9] })); gaps.push([i, top, V(0, 0.3, 0)]); }
      if (fr.key === 'greenstick') { b(V(x, 0.2, 0), V(x, 3.2, 0)); stick(g, V(x, 3.2, 0), V(x + 0.6, 6.3, 0), 0.42, { name: "Xương (bị uốn cong)" }); part(g, cyl(0.2, 0.05, 16), { pal: 'ink', name: "Vết nứt ở một phía", pos: [x + 0.32, 3.2, 0], rot: [0, 0, 0.1] }); }
      if (fr.key === 'avulsion') { b(V(x, 0.2, 0), V(x, 6.3, 0)); const chip = new THREE.Group(); g.add(chip); ball(chip, 0.28, [x + 0.7, 5.6, 0], { name: "Mảnh xương nhỏ" }); stick(chip, V(x + 0.75, 5.8, 0), V(x + 1.4, 8.2, 0), 0.12, { pal: 'base', name: "Gân" }); gaps.push([i, chip, V(0.3, 0.5, 0)]); }
      if (fr.key === 'stress') { b(V(x, 0.2, 0), V(x, 6.3, 0)); part(g, cyl(0.43, 0.03, 24), { pal: 'ink', name: "Vết nứt tóc", pos: [x, 2.0, 0] }); }
      lists.push(meshes(g));
    });
    const light = lighter(lists, RED);
    let k = 0;
    labels.push(...M.FRACTURES.map((fr, i) => mark(fr.name, () => V(at(i), -1.3, 0.8), 'tick')), live(() => V(X, 9.4, 0), () => `${M.FRACTURES[k].name}: ${M.FRACTURES[k].is}`, 'board'));
    ups.push(s => {
      const c = M.cycle(s, 'bone', M.FRACTURES.length); k = c.k; light(k);
      const p = Math.sin(Math.PI * c.u) ** 2;
      gaps.forEach(([i, grp, d]) => grp.position.copy(d).multiplyScalar(i === k ? p : 0));
    });
  }

  // ---------- the knee, side view: the tibia drawn forward; the ACL holds, then tears ----------
  {
    const X = ST.knee, MM = 0.12;
    const fe = asm('femur', root, { title: "Xương đùi", sub: "xương đùi; các lồi cầu tròn của nó lăn trên xương chày" });
    stick(fe, V(X - 0.8, 9.5, 0), V(X, 4.6, 0), 0.6, { r2: 0.7, pal: 'base', name: "Xương đùi" }); ball(fe, 1.25, [X, 4.3, 0], { pal: 'base', name: "Lồi cầu xương đùi", s: [1.1, 0.8, 1] });
    ball(fe, 0.5, [X + 1.6, 4.4, 0], { pal: 'base', name: "Xương bánh chè", s: [0.6, 1, 0.8] });
    const tb = asm('tibia', root, { title: "Xương chày", sub: "xương ống chân, bị kéo ra trước như trong nghiệm pháp Lachman" });
    const T = new THREE.Group(); tb.add(T);
    slab(T, 3.0, 0.45, 2.0, [X, 2.45, 0], { pal: 'base', name: "Mâm chày" }); stick(T, V(X, 2.3, 0), V(X + 0.2, -2.4, 0), 0.65, { r2: 0.5, pal: 'base', name: "Xương chày" });
    for (const s of [-1, 1]) slab(T, 0.8, 0.22, 1.8, [X + 1.05 * s, 2.75, 0], { name: "Mặt khum" });
    const acl = asm('acl', root, { title: "Dây chằng chéo trước (ACL)", sub: "ngăn xương chày trượt ra trước dưới xương đùi" });
    const A0 = V(X - 0.6, 3.7, 1.3), aclTop = free(part(acl, cyl(0.16, 1, 12), { pal: 'red', name: "ACL", mat: RED })), aclBot = free(part(acl, cyl(0.16, 1, 12), { pal: 'red', name: "ACL", mat: RED }));
    const pcl = asm('pcl', root, { title: "Dây chằng chéo sau (PCL)", sub: "giữ cho xương chày không trượt ra sau" });
    const P0 = V(X + 0.6, 3.7, 1.05), pclM = free(part(pcl, cyl(0.16, 1, 12), { pal: 'blue', name: "PCL" }));
    const pull = asm('pull', root, { title: "Lực kéo", sub: "một lực kéo xương chày về phía trước" });
    const aP = arrow(pull, 'blue', { r: 0.08, head: 0.45, headR: 0.2, name: "Lực kéo lên xương chày" });
    let st = M.transAt(0);
    labels.push(mark('femur', () => V(X - 2.2, 8, 0), 'tick'), mark('tibia', () => V(X - 1.6, -1.6, 0), 'tick'), mark('patella', () => V(X + 2.8, 4.8, 0), 'tick'), mark("phía trước →", () => V(X + 3.4, 0.6, 0), 'tick'),
      live(() => V(X - 2.8, 3.4, 1.3), () => st.torn ? "ACL bị rách" : 'ACL', "vec red"), mark('PCL', () => V(X + 2.4, 3.6, 1.0), "vec blue"),
      live(() => V(X, 10.2, 0), () => `xương chày ${f(st.mm, 1)} mm ra trước${st.torn ? ": không còn dây chằng nào để ngăn nó lại" : ''} (minh họa)`, 'board'));
    ups.push(s => {
      const u = M.U(s, 'knee'); st = M.transAt(u); const dx = st.mm * MM; T.position.x = dx;
      const A1 = V(X + 0.55 + dx, 2.75, 1.3), mid = A0.clone().lerp(A1, 0.5), gap = st.torn ? 0.35 : 0;
      setStick(aclTop, A0, mid.clone().lerp(A0, gap)); setStick(aclBot, A1, mid.clone().lerp(A1, gap));
      setStick(pclM, P0, V(X - 0.7 + dx, 2.75, 1.05));
      setArrow(aP, V(X + 0.9 + dx, 0.2, 0.9), V(0.4 + 0.12 * st.mm, 0, 0), st.mm > 0.3 ? 1 : 0);
    });
  }

  // ---------- concussion: a blow moves the skull; the brain lags, then strikes the far side ----------
  {
    const X = ST.concussion, HY = 6;
    const nk = asm('body', root, { title: "Cổ và vai", sub: "đầu xoay trên cổ" });
    slab(nk, 5, 1.2, 2, [X, 1.6, 0], { name: "Vai" }); stick(nk, V(X, 2.2, 0), V(X, 4.2, 0), 0.7, { name: "Cổ" });
    const hd = asm('skull', root, { title: "Xương sọ", sub: "dừng đột ngột hoặc bị đánh" });
    const skull = free(ball(hd, 2.3, [X, HY, 0], { name: "Xương sọ", mat: fader('paper', 0.35), s: [1.05, 1, 1] }));
    const br = asm('brain', root, { title: "Não", sub: "nổi trong dịch não tủy; nó trễ lại so với hộp sọ và đập vào hộp sọ" });
    const brain = free(ball(br, 1.75, [X, HY, 0], { pal: 'red', name: "Não", mat: RED, s: [1.12, 0.92, 0.95] }));
    const bl = asm('ball', root, { title: "Cú đòn", sub: "một quả bóng, một cái khuỷu tay hoặc mặt đất" });
    const hit = free(ball(bl, 0.6, [0, 0, 0], { pal: 'dark', name: "Quả bóng" }));
    let phase = '';
    labels.push(live(() => phase ? V(X, HY + 4.2, 0) : null, () => phase, 'board'), mark("dịch não tủy", () => V(X - 3.4, HY + 2.4, 0), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'concussion');
      const ballX = X + 9 - 6.6 * smooth(0.05, 0.3, u) + 4 * smooth(0.3, 0.6, u); hit.position.set(ballX, HY + 0.3, 0); hit.visible = u < 0.62;
      const sk = -0.9 * Math.sin(Math.PI * smooth(0.3, 0.75, u)), bx = -0.9 * Math.sin(Math.PI * smooth(0.36, 0.85, u));
      const rel = Math.max(Math.min(bx - sk, 0.42), -0.42);
      skull.position.set(X + sk, HY, 0); brain.position.set(X + sk + rel, HY, 0); skull.rotation.z = 0.12 * sk;
      phase = u > 0.3 && u < 0.42 ? "va chạm: hộp sọ tăng tốc; não trễ lại và bị đập (tổn thương cùng bên)" : u >= 0.42 && u < 0.78 ? "não bật ngược và đập vào phía đối diện (tổn thương đối bên)" : '';
    });
  }

  // ---------- warm-up: a cold and a warm muscle–tendon unit stretched to failure ----------
  {
    const X = ST.warm;
    const B = graphBoard(root, { at: [X - 8, -0.8, 0], x: [0, 1], y: [0, 1.6], unit: [16, 3.2], grid: [0.1, 0.2], ticks: [0.2, 0.4] });
    const mk = (key, pal, title, Y) => {
      const g = asm(key, root, { title, sub: `đứt khi dài thêm ${f(100 * M.CURVES[key].fail)}% (minh họa)` });
      const cv = liveCurve(B, g, { pal, r: 0.055, name: `${title}: ứng suất` }), rg = region(B, g, { pal, opacity: 0.12, name: "Năng lượng hấp thụ" });
      const belly = free(ball(g, 1, [0, 0, 0], { pal, name: "Bụng cơ", mat: pal === 'red' ? RED : undefined })), t1 = free(part(g, cyl(0.14, 1, 12), { pal: 'base', name: "Gân" })), t2 = free(part(g, cyl(0.14, 1, 12), { pal: 'base', name: "Gân" }));
      return { key, cv, rg, belly, t1, t2, Y };
    };
    const U2 = [mk('cold', 'blue', "Cơ lạnh", 8.6), mk('warm', 'red', "Cơ ấm", 6.6)];
    let x = 0;
    labels.push(...B.tickLabels({ xName: "sự giãn (biến dạng)", yName: "lực căng (ứng suất)" }), mark('illustrative', () => B.P(1, 1.6).add(V(-0.6, 0.4, 0)), 'tick'),
      mark('warm', () => B.P(M.CURVES.warm.fail, M.stressOf('warm', M.CURVES.warm.fail)).add(V(0.6, 0.4, 0)), "vec red"), mark('cold', () => B.P(M.CURVES.cold.fail, M.stressOf('cold', M.CURVES.cold.fail)).add(V(0.4, 0.6, 0)), "vec blue"),
      mark(`diện tích = năng lượng hấp thụ: cơ ấm nhiều hơn ${f(100 * M.E_GAIN)}%`, () => B.P(0.5, 0.22), 'board'),
      ...U2.map(m => live(() => V(X - 6, m.Y, 0), () => x > M.CURVES[m.key].fail ? `${m.key}: rách` : m.key, m.key === 'warm' ? "vec red" : "vec blue")));
    ups.push(s => {
      const u = M.U(s, 'warm'); x = 0.999 * smooth(0.04, 0.85, u);
      U2.forEach(m => {
        const F = M.CURVES[m.key].fail, xe = Math.min(x, F), torn = x > F;
        m.cv.visible = m.rg.visible = x > 0.01; if (m.cv.visible) { m.cv.set(v => M.stressOf(m.key, v), 0, xe); m.rg.set(() => 0, v => M.stressOf(m.key, v), 0, xe); }
        const L = 2.6 * (1 + xe), x0 = X - 4, Y = m.Y, gap = torn ? 0.6 : 0;
        m.belly.position.set(x0 + 1.2 + L / 2, Y, 0); m.belly.scale.set(L / 2, 0.6 * (1 - 0.25 * xe), 0.55);
        setStick(m.t1, V(x0, Y, 0), V(x0 + 1.2 - gap, Y, 0)); setStick(m.t2, V(x0 + 1.2 + L + gap, Y, 0), V(x0 + 2.4 + L, Y, 0));
      });
    });
  }

  // ---------- load management: weekly loads and the acute:chronic workload ratio ----------
  {
    const X = ST.acwr, N = M.WEEKS.length;
    const B = graphBoard(root, { at: [X - 8.5, -0.6, 0], x: [0, N + 0.5], y: [0, 4000], unit: [1.6, 0.0012], grid: [1, 500], ticks: [2, 1000] });
    const R = graphBoard(root, { at: [X - 8.5, 5.4, 0], x: [0, N + 0.5], y: [0, 2], unit: [1.6, 2.2], grid: [1, 0.25], ticks: [2, 0.5] });
    const wl = asm('weekly', root, { title: "Tải hằng tuần (cấp tính)", sub: `session RPE × số phút, cộng trong cả tuần` });
    const br = bars(B, wl, N, { pal: 'blue', name: "Tải hằng tuần" });
    const ch = asm('chronic', root, { title: "Tải mạn tính", sub: "tải trung bình mỗi tuần trong bốn tuần gần nhất" });
    const cc = liveCurve(B, ch, { pal: 'ink', r: 0.045, n: 400, name: "Tải mạn tính" });
    const zn = asm('zone', root, { title: "Mức lí tưởng", sub: `tỉ số ${M.ZONE.lo}–${M.ZONE.hi}; trên ${M.ZONE.danger} nguy cơ chấn thương tăng dốc` });
    region(R, zn, { pal: 'blue', opacity: 0.14, name: "Mức lí tưởng" }).set(() => M.ZONE.lo, () => M.ZONE.hi, 0, N + 0.5);
    curve(R, zn, () => M.ZONE.danger, 0, N + 0.5, { pal: 'dark', r: 0.03, tone: 'lo', name: "Ngưỡng nguy hiểm" });
    const ra = asm('ratio', root, { title: "Tỉ số khối lượng tập luyện cấp tính so với mạn tính", sub: "tải tuần này ÷ trung bình bốn tuần" });
    const rc = liveCurve(R, ra, { pal: 'red', r: 0.055, n: 400, name: "Tỉ số" }), rd = free(dot(ra, { r: 0.16, pal: 'red', name: "Tuần này" }));
    const step = (fn, w) => x => fn(Math.min(Math.max(Math.round(x) - 1, 0), w));
    let w = 0;
    labels.push(...B.tickLabels({ xName: 'week', yName: "tải (AU)" }), ...R.tickLabels({ xName: 'week', yName: 'ratio' }), mark(`danger ${M.ZONE.danger}`, () => R.P(0.6, M.ZONE.danger + 0.15), 'tick'), mark("mức lí tưởng", () => R.P(0.6, 1.05), "vec blue"),
      live(() => R.P(w + 1, M.acwrAt(w)).add(V(0.4, 0.6, 0)), () => `tuần ${w + 1}: ${f(M.WEEKS[w])} ÷ ${f(M.chronicAt(w))} = ${f(M.acwrAt(w), 2)}`, "vec red"), mark('chronic', () => B.P(N + 0.2, M.chronicAt(N - 1)).add(V(0.4, 0.4, 0)), 'tick'),
      live(() => V(X, 11.2, 0), () => M.zoneOf(M.acwrAt(w)), 'board'));
    ups.push(s => {
      w = M.weekAt(M.U(s, 'acwr'));
      br.set(M.WEEKS.map((v, i) => i <= w ? [i + 0.6, i + 1.4, v] : null));
      cc.set(x => M.chronicAt(Math.min(Math.max(Math.round(x) - 1, 0), w)), 0.6, w + 1.4);
      rc.visible = w > 0; if (rc.visible) rc.set(x => { const i = Math.min(Math.floor(x - 1), w - 1), t = x - 1 - i; return lerp(M.acwrAt(Math.max(i, 0)), M.acwrAt(Math.min(i + 1, w)), smooth(0, 1, t)); }, 1, w + 1);
      putAt(R, rd, w + 1, M.acwrAt(w), 0.1);
    });
  }

  // ---------- interventions: POLICE, and the three phases of healing on a log time line ----------
  {
    const X = ST.healing, lists = [];
    const B = graphBoard(root, { at: [X - 8.5, -0.6, 0], x: [M.LOG0, M.LOG1], y: [0, 1.2], unit: [17 / (M.LOG1 - M.LOG0), 4], grid: [0, 0.2], ticks: [1, 0.5], axes: false });
    M.PHASES.forEach(p => { const g = asm(p.key, root, { title: p.name, sub: p.is }); curve(B, g, x => M.activity(p, 10 ** x), M.LOG0, M.LOG1, { pal: 'ink', r: 0.05, n: 300, name: p.name }); lists.push(meshes(g)); });
    const light = lighter(lists, RED);
    const nw = asm('today', root, { title: "Thời gian kể từ khi bị thương", sub: "thang logarit: từ vài giờ đến một năm" });
    const cur = rod(nw, { pal: 'dark', r: 0.03, name: "Hiện tại" });
    const pz = asm('police', root, { title: "POLICE", sub: "sơ cứu trong những ngày đầu: bảo vệ, tải tối ưu, chườm đá, băng ép, kê cao" });
    M.POLICE.forEach(([k], i) => slab(pz, 1.3, 1.3, 0.4, [X - 6.4 + 3.2 * i, 7.6, 0], { pal: i === 1 ? 'blue' : 'paper', name: M.POLICE[i][1] }));
    let d = 1, k = 0;
    labels.push(...[[1, "1 ngày"], [7, "1 tuần"], [30, "1 tháng"], [365, "1 năm"]].map(([dd, t]) => mark(t, () => B.P(Math.log10(dd), 0).add(V(0, -0.5, 0)), 'tick')),
      ...M.PHASES.map(p => mark(p.name.split(' ')[0].toLowerCase(), () => B.P(Math.log10(p.peak), 1.05).add(V(0, 0.5, 0)), 'tick')),
      ...M.POLICE.map(([k2, n], i) => mark(`<b>${k2}</b>`, () => V(X - 6.4 + 3.2 * i, 7.6, 0.4), 'mark')), ...M.POLICE.map(([, n], i) => mark(n.toLowerCase(), () => V(X - 6.4 + 3.2 * i, 6.4, 0.3), 'tick')),
      live(() => V(X, 10.2, 0), () => `ngày ${d < 1 ? f(d * 24) + ' h' : f(d)}: ${M.PHASES[k].name.toLowerCase()}`, 'board'));
    ups.push(s => {
      d = M.dayAt(M.U(s, 'healing')); setRod(cur, B.P(Math.log10(d), 0, 0.05), B.P(Math.log10(d), 1.2, 0.05));
      let best = 0; M.PHASES.forEach((p, i) => { if (M.activity(p, d) > M.activity(M.PHASES[best], d)) best = i; }); k = best; light(k);
    });
  }

  // ---------- rehabilitation: five stages climbed in order, each passed by meeting its criteria ----------
  {
    const X = ST.rehab, SW = 3.4, H = 1.1, sx = i => X - 2 * SW + SW * i, lists = [];
    M.STAGES.forEach((st, i) => { const g = asm(`stage${i}`, root, { title: `${i + 1}. ${st.name}`, sub: st.is }); slab(g, SW - 0.1, H * (i + 1), 2.4, [sx(i), H * (i + 1) / 2, 0], { name: st.name }); lists.push(meshes(g)); });
    const light = lighter(lists, RED);
    const cr = asm('criteria', root, { title: "Tiêu chí", sub: "mỗi giai đoạn được vượt qua dựa trên những gì vận động viên làm được, không dựa trên ngày tháng" });
    for (let i = 0; i < M.STAGES.length - 1; i++) stick(cr, V(sx(i) + SW / 2, H * (i + 1), 0.9), V(sx(i) + SW / 2, H * (i + 2) + 1.2, 0.9), 0.07, { pal: 'blue', name: "Tiêu chí để vượt qua" });
    const ath = asm('rehabber', root, { title: "Vận động viên", sub: "tiến lên từng giai đoạn một" });
    const R = rig(ath, { s: 0.85 });
    let k = 0;
    labels.push(...M.STAGES.map((st, i) => mark(`${i + 1}. ${st.name.toLowerCase()}`, () => V(sx(i), -0.7, 1.3), 'tick')),
      live(() => V(X, 10.4, 0), () => `${k + 1}. ${M.STAGES[k].name}: ${M.STAGES[k].is}`, 'board'),
      live(() => k === M.STAGES.length - 1 ? V(sx(2), 8.4, 0) : null, () => `bài kiểm tra nhảy: ${M.HOP.injured} ÷ ${M.HOP.healthy} m = ${f(M.LSI)}% ≥ ${M.LSI_MIN}%`, "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'rehab'), p = M.STAGES.length * smooth(0.03, 0.88, u) * 0.9999; k = Math.min(Math.floor(p), M.STAGES.length - 1); light(k);
      const q = p - k, hop = k < M.STAGES.length - 1 ? smooth(0.7, 1, q) : 0, x = sx(k) + SW * hop - 0.4, y = H * (k + 1) + H * hop + 0.9 * Math.sin(Math.PI * hop);
      const walk = Math.sin(TAU * 2 * q) * 0.3 * (1 - hop);
      R.pose({ hip: [x, y + 1.7], lean: 0.1, legs: [[walk, 0.2 + 0.6 * hop], [-walk, 0.2 + 0.6 * hop]], arms: [[-walk, 0.4], [walk, 0.4]] });
      ath.visible = u < 0.97;
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}

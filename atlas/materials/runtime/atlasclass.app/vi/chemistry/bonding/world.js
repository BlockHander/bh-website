// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Atoms are the molecules kit's balls; the energy curve is on graph paper; lattices are built from shared spheres.
// Colour code: red for what the page is about (the shared pair, the ball on the curve, the electron sea, the moved
// pairs, the π bonds, the lone pairs), blue for a second actor.
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod, V } from '../kit.js';
import { part, box, lines, arrow, setArrow, shadeMat, TONE } from '../engine/parts.js';
import { atom, ELEMENTS, domains, lonePair } from '../molecules.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { types: 0, pe: 26, ionic: 54, metal: 82, lewis: 112, res: 136, vsepr: 160, polar: 184, sigma: 208 };
export const PE_O = [ST.pe - 4.2, -0.8];          // the energy board's origin (r = 0, E = 0) in world x, y
export const PE_U = [0.03, 0.009];                 // world metres per pm, per kJ/mol
const TAU = Math.PI * 2;
const tag = (m, name, tone = 'mid') => { Object.assign(m.userData, { part: name, tone: TONE[tone], baseTone: TONE[tone], home: null, ex: V() }); return m; };
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const unit = new THREE.SphereGeometry(1, 28, 18);
const ball = (parent, pal, r, name, tone = 'mid') => { const m = part(parent, unit, { pal, tone, name }); m.scale.setScalar(r); m.userData.home = null; return m; };
// a translucent body (electron clouds, π lobes), drawn without ink edges
const cloudMat = (pal, opacity) => { const m = shadeMat(pal, { opacity }).clone(); m.depthWrite = false; return m; };
function cloud(parent, geo, mat, name) { const m = part(parent, geo, { pal: 'blue', tone: 'faint', name, mat }); m.userData.noEdge = true; m.userData.home = null; return m; }
const UP = V(0, 1, 0);
const EL = el => ELEMENTS[el] ?? ELEMENTS.X;      // B and Xe are not in the kit's table: grey
const fmtFC = v => Math.abs(v + 2 / 3) < 0.02 ? '−⅔' : Math.abs(v) < 0.02 ? '0' : (v < 0 ? '−' : '+') + Math.abs(v).toFixed(0);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = M.tOf;

  // ---------- 2.1 from equal sharing to transfer: one bond at a time, the pair drawn toward the stronger atom ----------
  {
    const X = ST.types, half = 1.7;
    const pg = asm('pair', root, { title: "Hai nguyên tử", sub: "nguyên tử bên trái có độ âm điện nhỏ hơn" });
    const A = ball(pg, 'paper', 0.5, "Nguyên tử bên trái"), B = ball(pg, 'paper', 0.5, "Nguyên tử bên phải");
    A.position.set(X - half, 0.4, 0); B.position.set(X + half, 0.4, 0);
    const cg = asm('cloud', root, { title: "Cặp electron liên kết", sub: "hai electron, dùng chung hoặc chuyển hẳn sang nguyên tử khác" });
    const cl = cloud(cg, unit, cloudMat('red', 0.26), "Mật độ electron");
    const e1 = ball(cg, 'red', 0.09, "Electron", 'hi'), e2 = ball(cg, 'red', 0.09, "Electron", 'hi');
    const sg = asm('scale', root, { title: "Hiệu độ âm điện", sub: "ΔEN, từ 0 đến 2.4" });
    const S0 = X - 3, SU = 2.5, SY = -2.4;                    // the scale: world x of ΔEN = 0, metres per unit
    part(sg, box(SU * 2.4 + 0.2, 0.12, 0.12, 0.03), { pal: 'base', tone: 'lo', name: "Thang ΔEN", pos: [S0 + SU * 1.2, SY, 0] });
    const tk = []; for (let k = 0; k <= 4; k++) tk.push(S0 + SU * k * 0.5, SY - 0.06, 0.07, S0 + SU * k * 0.5, SY - 0.24, 0.07);
    lines(sg, tk, COLOR.axis);
    const marker = ball(sg, 'red', 0.16, "Liên kết này", 'hi');
    let bond = M.BONDS[0], d = 0, u = 0;
    labels.push(...[0, 1, 2].map(k => mark(`${k}`, () => V(S0 + SU * k, SY - 0.42, 0), 'tick')),
      mark('ΔEN', () => V(S0 + SU * 2.4 + 0.45, SY, 0), 'axis'),
      live(() => V(X, 2.05, 0), () => `${bond.a}–${bond.b}`, 'board'),
      live(() => V(X, -1.45, 0), () => `ΔEN = ${d.toFixed(2)} · ${bond.kind}`),
      live(() => V(X - half, 1.35, 0), () => bond.kind === 'ionic' ? '+' : d > 0.4 ? 'δ+' : ''),
      live(() => V(X + half, 1.5, 0), () => bond.kind === 'ionic' ? '−' : d > 0.4 ? 'δ−' : ''),
      live(() => V(X - half, -0.75, 0), () => bond.a), live(() => V(X + half, -0.75, 0), () => bond.b));
    let shown = null;
    ups.push(s => {
      const c = t(s, 'types'), st = M.typesAt(c), P = M.BONDS[st.i], Q = M.BONDS[st.j];
      u = st.u; bond = u < 0.5 ? P : Q;
      d = M.dEN(P.a, P.b) + (M.dEN(Q.a, Q.b) - M.dEN(P.a, P.b)) * u;
      if (shown !== bond) {
        shown = bond;
        A.material = shadeMat(ELEMENTS[bond.a][0]); B.material = shadeMat(ELEMENTS[bond.b][0]);
      }
      const ra = ELEMENTS[P.a][1] + (ELEMENTS[Q.a][1] - ELEMENTS[P.a][1]) * u, rb = ELEMENTS[P.b][1] + (ELEMENTS[Q.b][1] - ELEMENTS[P.b][1]) * u;
      A.scale.setScalar(ra * 1.5); B.scale.setScalar(rb * 1.5);
      // the pair's centre slides from midway onto B; its cloud narrows around B as it goes
      const p = M.pull(d), cx = X + p * half, sx = 1.9 - 1.0 * p, sy = 0.85 + 0.2 * p;
      cl.position.set(cx, 0.4, 0); cl.scale.set(sx, sy, sy);
      const w = c * 2.4;
      e1.position.set(cx + 0.75 * sx * Math.cos(w), 0.4 + 0.55 * sy * Math.sin(w), 0.3 * Math.sin(w));
      e2.position.set(cx - 0.75 * sx * Math.cos(w), 0.4 - 0.55 * sy * Math.sin(w), -0.3 * Math.sin(w));
      marker.position.set(S0 + SU * Math.min(d, 2.4), SY, 0.1);
    });
  }

  // ---------- 2.2 potential energy against distance: two H atoms come together ----------
  {
    const [ox, oy] = PE_O;
    const B = graphBoard(root, { at: [ox, oy, 0], x: [0, 300], y: [-500, 300], unit: PE_U, grid: [50, 100], ticks: [100, 200] });
    const hg = asm('h2curve', root, { title: "H₂: năng lượng theo khoảng cách", sub: "sâu 436 kJ/mol tại 74 pm" });
    curve(B, hg, M.EH2, 30, 300, { r: 0.045, n: 300 });
    const cg = asm('cl2curve', root, { title: "Cl₂, để so sánh", sub: "sâu 242 kJ/mol tại 199 pm" });
    curve(B, cg, M.ECL2, 120, 300, { r: 0.03, pal: 'blue', tone: 'mid', n: 200 });
    const wg = asm('well', root, { title: "Độ dài liên kết và năng lượng liên kết", sub: "cực tiểu nằm ở đâu và sâu bao nhiêu" });
    const dash = [];
    for (let e = -436; e < 0; e += 24) dash.push(...B.P(M.H2.re, e, 0.02).toArray(), ...B.P(M.H2.re, Math.min(e + 12, 0), 0.02).toArray());
    for (let r = 0; r < M.H2.re; r += 8) dash.push(...B.P(r, -436, 0.02).toArray(), ...B.P(Math.min(r + 4, M.H2.re), -436, 0.02).toArray());
    lines(wg, dash, COLOR.axis);
    putAt(B, dot(wg, { r: 0.08, pal: 'ink', name: "Cực tiểu" }), M.H2.re, -436, 0.05);
    const bg = asm('ball', root, { title: "Cặp nguyên tử lúc này", sub: "năng lượng của nó ở khoảng cách này" });
    const pt = dot(bg, { r: 0.14, pal: 'red', name: "Năng lượng tại r" });
    const ag = asm('atoms', root, { title: "Hai nguyên tử hiđro", sub: "hai hạt nhân cách nhau r, các đám mây electron xen phủ" });
    const AY = oy + 300 * PE_U[1] + 1.5;
    const nA = ball(ag, 'paper', 0.24, "Hạt nhân"), nB = ball(ag, 'paper', 0.24, "Hạt nhân");
    const cm = cloudMat('blue', 0.18), cA = cloud(ag, unit, cm, "Đám mây electron"), cB = cloud(ag, unit, cm, "Đám mây electron");
    cA.scale.setScalar(1.15); cB.scale.setScalar(1.15);
    nA.position.set(ox, AY, 0); cA.position.copy(nA.position);
    const fA = arrow(ag, 'red', { name: "Hợp lực" }), fB = arrow(ag, 'red', { name: "Hợp lực" });
    let gl;
    { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
      gl = new THREE.Line(geo, new THREE.LineDashedMaterial({ color: COLOR.mid, dashSize: 0.12, gapSize: 0.08 })); gl.userData = { noEdge: true }; gl.frustumCulled = false; root.add(gl); }
    let r = 300;
    labels.push(...B.tickLabels({ xName: "<i>r</i> (pm)", yName: "<i>E</i> (kJ/mol)" }),
      mark("H<sub>2</sub>", () => B.P(250, M.EH2(250)).add(V(0, 0.35, 0))), mark("Cl<sub>2</sub>", () => B.P(285, M.ECL2(285)).add(V(0, -0.4, 0))),
      mark("74 pm", () => B.P(M.H2.re, 0).add(V(0.15, 0.3, 0))), mark('−436', () => B.P(0, -436).add(V(-0.45, 0, 0)), 'tick'),
      live(() => V(ox + r * PE_U[0] / 2, AY + 1.45, 0), () => `<i>r</i> = ${r.toFixed(0)} pm`));
    const vF = V(), pA = V(), pB = V();
    ups.push(s => {
      r = M.peR(t(s, 'pe'));
      putAt(B, pt, r, Math.min(M.EH2(r), 300), 0.1);
      nB.position.set(ox + r * PE_U[0], AY, 0); cB.position.copy(nB.position);
      // net force on B: −dE/dr; inward (toward A) when r > 74 pm
      const F = -(M.EH2(r + 0.5) - M.EH2(r - 0.5)), len = Math.min(0.2 + Math.abs(F) * 0.25, 1.4), dir = Math.sign(F);
      pB.copy(nB.position).z += 0.3; pA.copy(nA.position).z += 0.3;
      setArrow(fB, pB, vF.set(dir * len, 0, 0), Math.abs(F) > 0.15 ? 1 : 0);
      setArrow(fA, pA, vF.set(-dir * len, 0, 0), Math.abs(F) > 0.15 ? 1 : 0);
      const a = gl.geometry.attributes.position; const top = nB.position, bot = B.P(r, Math.min(M.EH2(r), 300), 0.02);
      a.array.set([top.x, top.y - 0.3, 0, bot.x, bot.y, 0.02]); a.needsUpdate = true; gl.computeLineDistances();
    });
  }

  // ---------- 2.3 an ionic crystal: Na⁺ and Cl⁻ alternating; the top layers shear, like charges meet, it splits ----------
  {
    const X = ST.ionic, nx = 6, ny = 4, nz = 3, d = 0.9;
    const rCl = d * M.ION['Cl−'] / M.NACL_D * 0.86, rNa = d * M.ION['Na+'] / M.NACL_D * 0.86;
    const an = asm('anions', root, { title: "Ion clorua, Cl⁻", sub: "181 pm: các ion lớn" });
    const ca = asm('cations', root, { title: "Ion natri, Na⁺", sub: "102 pm: các ion nhỏ" });
    const top = [];
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) for (let k = 0; k < nz; k++) {
      const cl = (i + j + k) % 2 === 0;
      const m = cl ? ball(an, 'paper', rCl, 'Cl⁻') : ball(ca, 'red', rNa, 'Na⁺', 'hi');
      const p = V(X + (i - (nx - 1) / 2) * d, (j - (ny - 1) / 2) * d, (k - (nz - 1) / 2) * d);
      m.position.copy(p);
      if (j >= ny / 2) top.push([m, p]);
    }
    const sg = asm('slip', root, { title: "Các điện tích cùng dấu gặp nhau", sub: "sau khi trượt một ion, + nằm cạnh + và − nằm cạnh −" });
    const arrows = [1, 2, 3, 4].map(() => arrow(sg, 'ink', { name: "Lực đẩy", r: 0.03, head: 0.14, headR: 0.08 }));
    let sh = { s: 0, lift: 0 };
    labels.push(mark("Na<sup>+</sup>", () => V(X + (0.5 - (nx - 1) / 2) * d, -(ny - 1) / 2 * d - 0.75, (nz - 1) / 2 * d)),
      mark("Cl<sup>−</sup>", () => V(X + (1.5 - (nx - 1) / 2) * d, -(ny - 1) / 2 * d - 0.75, (nz - 1) / 2 * d)),
      live(() => V(X, (ny - 1) / 2 * d + 1.4, 0), () => sh.s > 0.05 ? (sh.lift > 0.05 ? "lực đẩy: tinh thể bị tách vỡ" : `trượt ${sh.s.toFixed(2)} ion`) : "mỗi ion được bao quanh bởi các điện tích trái dấu", 'board'));
    const from = V(), vec = V(0, 0.5, 0);
    ups.push(s => {
      sh = M.shearAt(t(s, 'ionic'));
      for (const [m, p] of top) m.position.set(p.x + sh.s * d, p.y + sh.lift * 0.55, p.z);
      arrows.forEach((a, n) => {
        from.set(X + (n - 1.5) * d, 0.05 + sh.lift * 0.28, (nz - 1) / 2 * d + 0.55);
        setArrow(a, from, vec, sh.s > 0.92 ? 1 : 0);
      });
    });
  }

  // ---------- 2.4 metals: cations in a sea of electrons; copper, brass (substitutional), steel (interstitial) ----------
  {
    const X = ST.metal, cols = 7, rows = 5, sp = 0.64, W = cols * sp, Hh = rows * sp;
    const panels = [
      { key: 'cu', x: -5.2, title: "Đồng", sub: "chỉ một loại nguyên tử: các hàng trượt lên nhau", jam: 1 },
      { key: 'brass', x: 0, title: "Đồng thau, hợp kim thay thế", sub: "Zn (134 pm) chiếm một số vị trí của Cu (128 pm)", jam: 1 },
      { key: 'steel', x: 5.2, title: "Thép, hợp kim xen kẽ", sub: "các nguyên tử C nhỏ nằm trong lỗ trống giữa các nguyên tử Fe", jam: 0.16 },
    ];
    const ZN = new Set(['1,0', '4,1', '2,2', '6,2', '0,3', '5,4', '3,3']);
    const CS = [[0.5, 2.5], [2.5, 2.5], [4.5, 2.5], [1.5, 0.5], [3.5, 1.5], [5.5, 0.5], [6.5, 1.5]];
    const seaG = asm('sea', root, { title: "Biển electron", sub: "các electron hóa trị không thuộc về nguyên tử nào" });
    const eGeo = new THREE.SphereGeometry(0.055, 10, 8), NE = 42, mtx = new THREE.Matrix4();
    const seas = [], slides = [];
    for (const P of panels) {
      const g = asm(P.key, root, { title: P.title, sub: P.sub });
      const cx = X + P.x, x0 = cx - (cols - 1) / 2 * sp, y0 = -(rows - 1) / 2 * sp;
      part(g, box(W + 0.4, Hh + 0.4, 0.04, 0.02), { pal: 'board', tone: 'faint', name: "Lớp", pos: [cx, 0, -0.45] });
      const moving = [];
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
        const zn = P.key === 'brass' && ZN.has(`${i},${j}`);
        const r = 0.29 * (zn ? M.RAD.Zn : P.key === 'steel' ? M.RAD.Fe : M.RAD.Cu) / M.RAD.Cu;
        const m = ball(g, zn ? 'blue' : 'dark', r, zn ? "Zn" : P.key === 'steel' ? "Fe" : "Cu");
        const p = V(x0 + i * sp, y0 + j * sp, 0); m.position.copy(p);
        if (j >= 3) moving.push([m, p]);
      }
      if (P.key === 'steel') for (const [i, j] of CS) ball(g, 'ink', 0.29 * M.RAD.C / M.RAD.Fe, 'C', 'hi').position.set(x0 + i * sp, y0 + j * sp, 0);
      slides.push({ moving, jam: P.jam });
      const im = tag(new THREE.InstancedMesh(eGeo, shadeMat('red'), NE), "Electron", 'hi');
      im.frustumCulled = false; im.boundingSphere = new THREE.Sphere(V(cx, 0, 0), W / 2 + 0.3);
      seaG.add(im);
      const seeds = Array.from({ length: NE }, (_, k) => { const h = n => { const v = Math.sin(k * 127.1 + n * 311.7 + P.x * 17.3) * 43758.5453; return v - Math.floor(v); };
        return [h(1) * (W + 0.2), (h(2) - 0.5) * (Hh + 0.1), k % 2 ? 0.34 : -0.32, h(3) * TAU, 1.5 + h(4) * 2]; });
      seas.push({ im, seeds, x0: cx - W / 2 - 0.1, W: W + 0.2 });
      labels.push(mark(P.title.split(',')[0], () => V(cx, Hh / 2 + 0.55, 0), 'board'));
    }
    ups.push(s => {
      const c = t(s, 'metal');
      for (const S of slides) { const dx = M.slideAt(c, S.jam) * sp; for (const [m, p] of S.moving) m.position.set(p.x + dx, p.y, p.z); }
      for (const S of seas) {
        S.seeds.forEach(([x, y, z, ph, w], k) => {
          const xx = S.x0 + (((x + M.METAL.drift * c + 0.12 * Math.sin(w * c + ph)) % S.W) + S.W) % S.W;
          mtx.makeTranslation(xx, y + 0.1 * Math.cos(w * 1.3 * c + ph), z);
          S.im.setMatrixAt(k, mtx);
        });
        S.im.instanceMatrix.needsUpdate = true;
      }
    });
  }

  // ---------- 2.5 drawing CO₂'s Lewis diagram: bonds, then lone pairs, then two lone pairs moved into bonds ----------
  {
    const X = ST.lewis, OX = 2.4, dotGeo = new THREE.SphereGeometry(0.085, 14, 10);
    const ag = asm('atomsL', root, { title: "Các nguyên tử", sub: "O, C, O: carbon ở giữa, có độ âm điện nhỏ nhất" });
    for (const [el, x] of [['O', -OX], ['C', 0], ['O', OX]]) atom(ag, el, [X + x, 0, 0], { scale: 1.25, pal: el === 'C' ? 'base' : 'paper' });
    const bg = asm('bondpairs', root, { title: "Cặp electron liên kết", sub: "dùng chung giữa hai nguyên tử: mỗi cặp một gạch" });
    const lg = asm('lonepairs', root, { title: "Cặp electron tự do", sub: "chỉ thuộc về một nguyên tử" });
    const mg = asm('moved', root, { title: "Hai cặp electron tự do, đã dịch chuyển", sub: "mỗi cặp trở thành liên kết thứ hai của một liên kết C=O" });
    const pair = (g, pal, name) => { const p = new THREE.Group(); g.add(p); for (const y of [-0.12, 0.12]) part(p, dotGeo, { pal, tone: 'hi', name, pos: [0, y, 0] }).userData.home = null; return p; };
    // [x, y, angle] per state 0..3 (null: not there); angle 0 = the two dots one above the other
    const H = Math.PI / 2, list = [];
    for (const sgn of [-1, 1]) {
      const o = sgn * OX, mid = sgn * 1.2;
      list.push([pair(bg, 'ink', "Cặp electron liên kết"), [null, [mid, 0, 0], [mid, 0, 0], [mid + sgn * 0.15, 0, 0]]]);
      list.push([pair(lg, 'ink', "Cặp electron tự do"), [null, null, [o + sgn * 0.68, 0, 0], [o + sgn * 0.68, 0, 0]]]);
      list.push([pair(lg, 'ink', "Cặp electron tự do"), [null, null, [o, -0.68, H], [o, -0.68, H]]]);
      list.push([pair(mg, 'red', "Cặp electron tự do, đã dịch chuyển"), [null, null, [o, 0.68, H], [mid - sgn * 0.15, 0, 0]]]);
    }
    const COUNT = { O: [0, 2, 8, 8], C: [0, 4, 4, 8] };
    let st = { i: 0, j: 1, u: 0 };
    const held = () => st.u < 0.05 ? st.i : st.u > 0.95 ? st.j : -1;
    labels.push(...[-OX, 0, OX].map(x => mark(x ? 'O' : 'C', () => V(X + x, 0, 0.7), 'board')),
      ...[-OX, 0, OX].map(x => live(() => V(X + x, -1.25, 0), () => { const k = held(); return k > 0 ? `${COUNT[x ? 'O' : 'C'][k]} e<sup>−</sup>` : ''; })),
      live(() => V(X, 1.55, 0), () => { const k = held(); return k < 0 ? '' : ["16 electron hóa trị cần sắp xếp", "một liên kết tới mỗi O: đã dùng 4", "các cặp electron tự do hoàn thiện mỗi O: đã dùng 16", "hai liên kết C=O: mọi nguyên tử đều đủ octet"][k]; }, 'board'));
    ups.push(s => {
      st = M.lewisAt(t(s, 'lewis'));
      for (const [g, P] of list) {
        const a = P[st.i], b = P[st.j], A = a ?? b, Bq = b ?? a;
        const w = (a ? 1 : 0) + ((b ? 1 : 0) - (a ? 1 : 0)) * st.u;
        g.visible = w > 0.01;
        if (!g.visible) continue;
        const u = a && b ? st.u : 0;
        g.position.set(X + A[0] + (Bq[0] - A[0]) * u, A[1] + (Bq[1] - A[1]) * u, 0.05);
        g.rotation.z = A[2] + (Bq[2] - A[2]) * u; g.scale.setScalar(w);
      }
    });
  }

  // ---------- 2.6 resonance in nitrate: three structures, then the hybrid with a third of a π bond on each N–O ----------
  {
    const X = ST.res, L = 1.75, dirs = domains(3);
    const ng = asm('nitrogen', root, { title: "Nitơ", sub: "bốn liên kết trong mọi cấu trúc: điện tích hình thức +1" });
    atom(ng, 'N', [X, 0, 0], { scale: 1.3, pal: 'base' });
    const og = asm('oxygens', root, { title: "Ba nguyên tử oxi", sub: "điện tích hình thức 0 khi tạo liên kết đôi, −1 khi tạo liên kết đơn" });
    const sgm = asm('sigmas', root, { title: "Các liên kết σ", sub: "mỗi nguyên tử một liên kết đơn N–O, luôn có mặt" });
    const pg = asm('pis', root, { title: "Liên kết π", sub: "một cặp electron trải đều trên ba liên kết N–O" });
    const pis = dirs.map((u, k) => {
      const O = V(X, 0, 0).addScaledVector(u, L), perp = V(-u.y, u.x, 0);
      atom(og, 'O', O.toArray(), { scale: 1.3, pal: 'paper' });
      const sb = rod(sgm, { r: 0.075, pal: 'dark', tone: 'lo', name: "liên kết σ" }); setRod(sb, V(X, 0, 0).addScaledVector(perp, -0.09), O.clone().addScaledVector(perp, -0.09));
      const pb = rod(pg, { r: 0.075, pal: 'red', name: "liên kết π" }); setRod(pb, V(X, 0, 0).addScaledVector(perp, 0.13), O.clone().addScaledVector(perp, 0.13));
      return { pb, O, k };
    });
    let st = { i: 0, j: 1, u: 0 }, c = 0;
    const held = () => st.u < 0.05 ? st.i : st.u > 0.95 ? st.j : -1;
    labels.push(...pis.map(P => live(() => P.O.clone().addScaledVector(P.O.clone().sub(V(X, 0, 0)).normalize(), 0.85), () => held() < 0 ? '' : fmtFC(M.FC_NO3.Od * M.piWeight(c, P.k) + M.FC_NO3.Os * (1 - M.piWeight(c, P.k))))),
      live(() => V(X + 0.55, 0.42, 0.6), () => held() < 0 ? '' : '+1'),
      live(() => V(X, -2.15, 0), () => { const k = held(); return k < 0 ? '' : k < 3 ? `cấu trúc cộng hưởng ${k + 1} trong 3` : "dạng lai hóa cộng hưởng: mọi liên kết N–O có bậc liên kết 4/3"; }, 'board'));
    ups.push(s => {
      c = t(s, 'res'); st = M.resAt(c);
      for (const P of pis) { const w = Math.sqrt(Math.max(M.piWeight(c, P.k), 0)); P.pb.visible = w > 0.03; P.pb.scale.x = P.pb.scale.z = w; }
    });
  }

  // ---------- 2.7 VSEPR: electron domains spread as far apart as they can; lone pairs change the shape's name ----------
  {
    const X = ST.vsepr, SQ = 0.045;
    // each shape's six slots: [direction, bonded weight, lone weight], domains matched to the last shape's nearest
    const plan = [];
    let prev = null;
    for (const S of M.SHAPES) {
      const D = domains(S.n), lone = D.filter((_, k) => S.lone.includes(k));
      const sq = D.map((v, k) => S.lone.includes(k) ? v.clone() : v.clone().addScaledVector(lone.reduce((a, l) => a.add(l), V()), -SQ).normalize());
      const slots = Array.from({ length: 6 }, (_, k) => prev ? [prev[k][0].clone(), 0, 0] : [V(0, 1, 0), 0, 0]);
      const free = new Set(D.map((_, k) => k)), used = new Set();
      if (prev) {
        const pairs = [];
        prev.forEach(([v, b, l], s) => { if (b + l > 0) D.forEach((dv, k) => pairs.push([v.dot(dv), s, k])); });
        pairs.sort((a, b) => b[0] - a[0]);
        for (const [, s, k] of pairs) if (!used.has(s) && free.has(k)) { used.add(s); free.delete(k); slots[s] = [sq[k], S.lone.includes(k) ? 0 : 1, S.lone.includes(k) ? 1 : 0]; }
      }
      for (const k of free) { const s = slots.findIndex((_, q) => !used.has(q)); used.add(s); slots[s] = [sq[k], S.lone.includes(k) ? 0 : 1, S.lone.includes(k) ? 1 : 0]; }
      plan.push(slots); prev = slots;
    }
    const cg = asm('centre', root, { title: "Nguyên tử trung tâm", sub: "các miền electron của nó: liên kết và cặp electron tự do" });
    const bgp = asm('bonded', root, { title: "Các nguyên tử liên kết", sub: "hình dạng chỉ được gọi tên theo những yếu tố này" });
    const lgp = asm('lone', root, { title: "Cặp electron tự do", sub: "chúng chiếm chỗ và đẩy các liên kết lại gần nhau hơn" });
    const mols = [cg, bgp, lgp].map(g => { const m = new THREE.Group(); m.position.set(X, 0, 0); g.add(m); return m; });
    const [mC, mB, mL] = mols;
    const C = ball(mC, 'ink', 0.4, "Nguyên tử trung tâm", 'hi');
    const slot = plan[0].map(() => {
      const a = ball(mB, 'paper', 0.3, "Nguyên tử liên kết"), b = rod(mB, { r: 0.07, pal: 'dark', tone: 'lo', name: "Liên kết" });
      const lp = lonePair(mL, V(), V(0, 1, 0), { opacity: 0.4, name: "Cặp electron tự do", pal: 'red' }); lp.userData.home = null;
      return { a, b, lp };
    });
    let shown = null;
    const dir = V(), O = V(), base = V();
    labels.push(live(() => V(X, -2.75, 0), () => { const S = M.vseprNow(t0); return `${S.f} · ${S.shape}`; }, 'board'));
    let t0 = 0;
    ups.push(s => {
      t0 = t(s, 'vsepr');
      const { i, j, u } = M.vseprAt(t0), P = plan[i], Q = plan[j], S = M.SHAPES[i], T = M.SHAPES[j], now = u < 0.5 ? S : T;
      for (const m of mols) m.rotation.y = s.reduced ? 0.5 : 0.22 * t0;
      if (shown !== now) { shown = now; C.material = shadeMat(EL(now.c)[0]); for (const q of slot) q.a.material = shadeMat(EL(now.o)[0]); }
      const rc = (EL(S.c)[1] + (EL(T.c)[1] - EL(S.c)[1]) * u) * 1.25, ro = (EL(S.o)[1] + (EL(T.o)[1] - EL(S.o)[1]) * u) * 1.1;
      C.scale.setScalar(rc);
      const L = rc + ro + 0.65;
      slot.forEach((q, k) => {
        dir.copy(P[k][0]).lerp(Q[k][0], u); if (dir.lengthSq() < 1e-6) dir.copy(Q[k][0]); dir.normalize();
        const wb = P[k][1] + (Q[k][1] - P[k][1]) * u, wl = P[k][2] + (Q[k][2] - P[k][2]) * u;
        q.a.visible = q.b.visible = wb > 0.02; q.lp.visible = wl > 0.02;
        O.copy(dir).multiplyScalar(L * (0.4 + 0.6 * wb));
        q.a.position.copy(O); q.a.scale.setScalar(ro * wb);
        if (q.b.visible) { setRod(q.b, base.copy(dir).multiplyScalar(rc * 0.8), O); q.b.scale.x = q.b.scale.z = wb; }
        q.lp.position.copy(dir).multiplyScalar(rc + 0.42); q.lp.quaternion.setFromUnitVectors(UP, dir); q.lp.scale.setScalar(1.7 * wl);
      });
    });
  }

  // ---------- 2.7 polarity: water swings to line up with the field; carbon dioxide turns freely ----------
  {
    const X = ST.polar, PX = 3.6;
    const plg = asm('plates', root, { title: "Hai bản tích điện", sub: "điện trường hướng từ + sang −" });
    part(plg, box(0.16, 5.6, 3, 0.03), { pal: 'dark', tone: 'lo', name: "Bản dương", pos: [X - PX, 0, 0] });
    part(plg, box(0.16, 5.6, 3, 0.03), { pal: 'dark', tone: 'lo', name: "Bản âm", pos: [X + PX, 0, 0] });
    const fl = []; for (const y of [-2.2, -0.2, 2.2]) for (let x = -PX + 0.3; x < PX - 0.3; x += 0.4) fl.push(X + x, y, -1, X + Math.min(x + 0.2, PX - 0.3), y, -1);
    lines(plg, fl, COLOR.lo);
    const wg = asm('water', root, { title: "Nước, H₂O", sub: "dạng góc: các momen lưỡng cực liên kết cộng lại thành momen lưỡng cực tổng" });
    const W = new THREE.Group(); W.position.set(X, 1.2, 0); wg.add(W);
    const hA = 52.25 * Math.PI / 180, OH = 1.05;
    atom(W, 'O', [0, 0, 0], { scale: 1.2 });
    for (const sg of [-1, 1]) {
      const h = V(Math.cos(hA) * OH, sg * Math.sin(hA) * OH, 0);
      atom(W, 'H', h.toArray(), { scale: 1.2 });
      const b = rod(W, { r: 0.07, pal: 'dark', tone: 'lo', name: "liên kết O–H" }); setRod(b, V(), h);
    }
    const dg = asm('dipole', root, { title: "Momen lưỡng cực tổng hợp", sub: "hướng về đầu δ−, tức nguyên tử oxygen" });
    const dip = arrow(dg, 'ink', { name: "Momen lưỡng cực tổng hợp", r: 0.05, head: 0.26, headR: 0.13 });
    const kg = asm('co2', root, { title: "Carbon dioxide, CO₂", sub: "thẳng: hai momen lưỡng cực liên kết bằng nhau triệt tiêu nhau" });
    const K = new THREE.Group(); K.position.set(X, -1.4, 0); kg.add(K);
    atom(K, 'C', [0, 0, 0], { scale: 1.2 });
    for (const sg of [-1, 1]) { atom(K, 'O', [sg * 1.16, 0, 0], { scale: 1.2 }); for (const o of [-0.08, 0.08]) { const b = rod(K, { r: 0.05, pal: 'dark', tone: 'lo', name: "Liên kết C=O" }); setRod(b, V(0, o, 0), V(sg * 1.16, o, 0)); } }
    const bdg = asm('bonddip', root, { title: "Các momen lưỡng cực liên kết của CO₂", sub: "bằng nhau và ngược chiều: tổng bằng không" });
    const bd = [-1, 1].map(() => arrow(bdg, 'blue', { name: "Momen lưỡng cực liên kết", r: 0.04, head: 0.2, headR: 0.1 }));
    labels.push(mark('+', () => V(X - PX, 3.2, 0), 'board'), mark('−', () => V(X + PX, 3.2, 0), 'board'),
      mark("H<sub>2</sub>O", () => V(X - 2.2, 2.35, 0)), mark("CO<sub>2</sub>", () => V(X - 2.2, -2.6, 0)));
    const a = V(), v = V(), w = V();
    ups.push(s => {
      const c = t(s, 'polar'), tilt = M.waterTilt(c), sp = M.co2Spin(c);
      W.rotation.z = tilt;               // H side toward the − plate, O toward the +
      v.set(-Math.cos(tilt), -Math.sin(tilt), 0);
      setArrow(dip, a.set(X, 1.2, 0.5).addScaledVector(v, -0.9), w.copy(v).multiplyScalar(1.9));
      K.rotation.z = sp;
      bd.forEach((ar, k) => { const sg = k ? 1 : -1; v.set(sg * Math.cos(sp), sg * Math.sin(sp), 0); setArrow(ar, a.set(X, -1.4, 0.55).addScaledVector(v, 0.2), w.copy(v).multiplyScalar(0.95)); });
    });
  }

  // ---------- 2.7 σ and π: ethane turns about its σ bond; ethene's π bond won't let it; ethyne has two π ----------
  {
    const X = ST.sigma, U = 1.1, CH = 1.09 * U;
    const lobeGeo = new THREE.SphereGeometry(0.22, 20, 14); lobeGeo.scale(1, 2.1, 1);
    const piMat = cloudMat('red', 0.5);
    const pig = asm('pi', root, { title: "Liên kết π", sub: "sự xen phủ cạnh nhau của các orbital p, ở trên và dưới liên kết σ" });
    const twin = (x, y) => { const g = new THREE.Group(); g.position.set(x, y, 0); pig.add(g); return g; };
    const lobe = (parent, at, n) => { const m = cloud(parent, lobeGeo, piMat, "Thùy π"); m.position.copy(at).addScaledVector(n, 0.5); m.quaternion.setFromUnitVectors(UP, n); return m; };
    const molRow = (key, title, sub, y, cc) => {
      const g = asm(key, root, { title, sub }); const G = new THREE.Group(); G.position.set(X, y, 0); g.add(G);
      const c1 = V(-cc * U / 2, 0, 0), c2 = V(cc * U / 2, 0, 0);
      atom(G, 'C', c1.toArray()); const right = new THREE.Group(); right.position.copy(c2); G.add(right); atom(right, 'C', [0, 0, 0]);
      const b = rod(G, { r: 0.07, pal: 'dark', tone: 'lo', name: "liên kết σ" }); setRod(b, c1, c2);
      const H = (grp, from, dir) => { const h = from.clone().addScaledVector(dir, CH); atom(grp, 'H', h.toArray()); const r = rod(grp, { r: 0.06, pal: 'dark', tone: 'lo', name: "Liên kết σ C–H" }); setRod(r, from, h); };
      return { G, right, c1, H };
    };
    // ethane: tetrahedral at each C, the right methyl free to spin
    const ea = molRow('ethane', "Ethane, C₂H₆", "Liên kết đơn C–C: chỉ có σ. Mỗi C lai hóa sp³", 2.7, 1.54);
    for (const [grp, from, sg, off] of [[ea.G, ea.c1, -1, 0], [ea.right, V(), 1, Math.PI / 3]])
      for (let k = 0; k < 3; k++) { const p = off + k * TAU / 3; ea.H(grp, from, V(sg / 3, Math.sqrt(8) / 3 * Math.cos(p), Math.sqrt(8) / 3 * Math.sin(p))); }
    // ethene: trigonal planar at each C, p orbitals along z
    const ee = molRow('ethene', "Ethene, C₂H₄", "Liên kết đôi C=C: một σ, một π. Mỗi C lai hóa sp²", 0, 1.34);
    const n0 = V(0, 0, 1), nN = V(0, 0, -1);
    const eeL = twin(X, 0), eeR = twin(X + 1.34 * U / 2, 0);
    for (const [grp, from, sg, tw] of [[ee.G, ee.c1, -1, eeL], [ee.right, V(), 1, eeR]]) {
      for (const k of [-1, 1]) ee.H(grp, from, V(sg * Math.cos(Math.PI / 3), k * Math.sin(Math.PI / 3), 0));
      lobe(tw, from, n0); lobe(tw, from, nN);
    }
    // ethyne: linear, two π bonds at right angles
    const ey = molRow('ethyne', "Ethyne, C₂H₂", "Liên kết ba C≡C: một σ, hai π. Mỗi C lai hóa sp", -2.6, 1.20);
    ey.H(ey.G, ey.c1, V(-1, 0, 0)); ey.H(ey.right, V(), V(1, 0, 0));
    const eyP = twin(X, -2.6);
    for (const from of [ey.c1, V(1.2 * U / 2, 0, 0)]) for (const n of [V(0, 1, 0), V(0, -1, 0), V(0, 0, 1), V(0, 0, -1)]) lobe(eyP, from, n);
    labels.push(mark('C–C', () => V(X - 3.6, 2.7, 0), 'board'), mark('C=C', () => V(X - 3.6, 0, 0), 'board'), mark('C≡C', () => V(X - 3.6, -2.6, 0), 'board'),
      mark("quay tự do", () => V(X + 3.4, 2.7, 0)), mark("được giữ phẳng nhờ liên kết π", () => V(X + 3.6, 0, 0)), mark("σ + 2π", () => V(X + 3.2, -2.6, 0)));
    ups.push(s => {
      const c = t(s, 'sigma');
      ea.right.rotation.x = M.ethaneTurn(c);
      ee.right.rotation.x = eeR.rotation.x = M.etheneTwist(c);
      ey.G.rotation.x = eyP.rotation.x = 0.3 * c;
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}

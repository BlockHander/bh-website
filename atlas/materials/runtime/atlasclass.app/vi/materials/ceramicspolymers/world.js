// The figure: one scene per idea, spread along +x. Ions and atoms are paper and red spheres from ../lattice.js,
// graphs are graph paper from ../kit.js, chains are ink tubes. Colour code: red for what the page is about (the
// cation, the cracked face, the repeat unit, the crosslinks, the curve being read, the fibers), blue for a second
// actor (the load, a second material).
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod, V } from '../kit.js';
import { part, box, cyl, shadeMat, arrow, setArrow } from '../engine/parts.js';
import { atomBall, cellEdges } from '../lattice.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

export const SC = { ionic: 0, flex: 30, chain: 60, structures: 90, polyT: 120, pss: 150, fibers: 180 };
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const TAU = Math.PI * 2;
const tube = (parent, pts, { r = 0.06, pal = 'ink', tone = 'mid', name = "Chuỗi" } = {}) => part(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 4, r, 8), { pal, tone, name });
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- 6.1 rock salt and cesium chloride: ions at true relative size, then shrunk to show the cell ----------
  {
    const k = 7.07, rA = M.ION['Cl⁻'] * k;   // world units per nm
    const cells = [
      { key: 'nacl', x0: SC.ionic - 3.4, a: M.NACL_A * k, rC: M.ION['Na⁺'] * k, title: "Muối ăn (rock salt), NaCl", sub: `r_Na⁺/r_Cl⁻ = ${M.R_NACL.toFixed(3)}: mỗi ion có 6 ion lân cận`,
        sites: (() => { const s = []; for (let i = 0; i <= 2; i++) for (let j = 0; j <= 2; j++) for (let l = 0; l <= 2; l++) s.push([i / 2, j / 2, l / 2, (i + j + l) % 2 === 1]); return s; })() },
      { key: 'cscl', x0: SC.ionic + 4.2, a: M.CSCL_A * k, rC: M.ION['Cs⁺'] * k, title: "Cesium chloride, CsCl", sub: `r_Cs⁺/r_Cl⁻ = ${M.R_CSCL.toFixed(3)}: 8 ion lân cận`,
        sites: [...[0, 1].flatMap(i => [0, 1].flatMap(j => [0, 1].map(l => [i, j, l, false]))), [0.5, 0.5, 0.5, true]] },
    ];
    const all = [];
    for (const c of cells) {
      const g = asm(c.key, root, { title: c.title, sub: c.sub });
      const cg = asm(c.key + 'cation', root, { title: c.key === 'nacl' ? "Na⁺, cation" : "Cs⁺, cation", sub: c.key === 'nacl' ? `${M.ION['Na⁺']} nm: vừa với một bát diện của Cl⁻` : `${M.ION['Cs⁺']} nm: đủ lớn cho một hình lập phương của Cl⁻` });
      const o = V(c.x0 - c.a / 2, -c.a / 2, -c.a / 2);
      cellEdges(g, o, c.a, COLOR.axis);
      for (const [x, y, z, cat] of c.sites) {
        const m = atomBall(cat ? cg : g, cat ? c.rC : rA, [o.x + x * c.a, o.y + y * c.a, o.z + z * c.a], { pal: cat ? 'red' : 'paper', tone: cat ? 'hi' : 'mid', name: cat ? "Cation" : "Anion Cl⁻", free: true });
        all.push([m, cat ? c.rC : rA]);
      }
    }
    labels.push(mark('NaCl', () => V(SC.ionic - 3.4, 3.4, 0), 'board'), mark('CsCl', () => V(SC.ionic + 4.2, 3.4, 0), 'board'));
    ups.push(s => { const k2 = 1 - 0.6 * M.ionicAt(M.U(s, 'ionic')); all.forEach(([m]) => m.scale.setScalar(k2)); });
  }

  // ---------- 6.2 the three-point bend test: the bar flexes, then breaks from its tension face ----------
  {
    const x0 = SC.flex, L = 8, b = 1.6, d = 0.9, sup = 0.35;
    const bg = asm('bar', root, { title: "Một thanh gốm", sub: `tiết diện b × d, trên các gối đỡ cách nhau L` });
    const halves = [-1, 1].map(sd => { const m = part(bg, box(L / 2 + 0.6, d, b, 0.03), { pal: 'paper', tone: 'mid', name: "Thanh đòn" }); m.userData.home = null; return [m, sd]; });
    const sg = asm('supports', root, { title: "Các gối đỡ", sub: `cách nhau ${M.BEND.L} mm trong ví dụ` });
    for (const sd of [-1, 1]) part(sg, cyl(sup, b + 0.6, 32).rotateX(Math.PI / 2), { pal: 'base', tone: 'mid', pos: [x0 + sd * L / 2, -d / 2 - sup, 0], name: "Điểm tựa" });
    part(sg, box(L + 2, 0.3, b + 1.2, 0.03), { pal: 'base', tone: 'lo', pos: [x0, -d / 2 - 2 * sup - 0.15, 0], name: "Base" });
    const lg = asm('bendload', root, { title: "Tải F", sub: "ấn xuống ở giữa cho đến khi thanh gãy" });
    const nose = part(lg, cyl(sup, b + 0.6, 32).rotateX(Math.PI / 2), { pal: 'blue', tone: 'mid', name: "Đầu đặt tải" }); nose.userData.home = null;
    const fa = arrow(lg, 'blue', { r: 0.07, head: 0.35, headR: 0.18, name: "Vật nâng" });
    const tg = asm('tensionface', root, { title: "Mặt chịu kéo", sub: "mặt dưới bị kéo giãn: vết nứt bắt đầu ở đây, tại một khuyết tật" });
    const face = part(tg, box(L / 2, 0.06, b, 0.01), { pal: 'red', tone: 'hi', name: "Mặt dưới bị kéo giãn" }); face.userData.home = null;
    const crack = part(tg, box(0.06, d * 0.5, b + 0.02, 0.005), { pal: 'red', tone: 'hi', name: "Vết nứt" }); crack.userData.home = null;
    labels.push(mark("<i>L</i>", () => V(x0, -d / 2 - 2 * sup - 0.75, 0)), mark("<i>F</i>", () => V(x0 + 0.5, d / 2 + 2.3, 0), "vec blue"));
    ups.push(s => {
      const st = M.flexAt(M.U(s, 'flex')), sag = 0.18 * st.load * (st.broken ? 0 : 1), th = Math.atan2(sag, L / 2), fall = st.fall;
      halves.forEach(([m, sd]) => {
        m.rotation.z = sd * th * (st.broken ? 0 : 1) + (st.broken ? sd * 0.35 * fall : 0);
        m.position.set(x0 + sd * (L / 4 + 0.3) + (st.broken ? sd * 0.25 * fall : 0), -sag / 2 - (st.broken ? 0.4 * fall : 0), 0);
      });
      const top = d / 2 + sup - sag;
      nose.position.set(x0, top - (st.broken ? 0.3 * fall : 0), 0);
      setArrow(fa, V(x0, top + sup + 1.6, 0), V(0, -1.2 * (0.3 + st.load), 0));
      face.scale.x = 0.2 + 1.6 * st.load; face.position.set(x0, -d / 2 - sag - 0.02, 0); face.visible = !st.broken;
      crack.visible = !st.broken && st.load > 0.85; crack.position.set(x0, -d / 4 - sag, 0); crack.scale.y = M.ss(0.85, 1, st.load);
    });
  }

  // ---------- 6.3 a polyethylene chain built one repeat unit at a time ----------
  {
    const x0 = SC.chain, n = 12, sx = 0.78, zz = 0.32, rC = 0.32, rH = 0.2;
    const cg = asm('carbons', root, { title: "Khung chính", sub: "các nguyên tử carbon theo hình zigzag, mỗi nguyên tử liên kết với hai nguyên tử nữa" });
    const hg = asm('hydrogens', root, { title: "Các nguyên tử hydrogen", sub: "hai trên mỗi carbon" });
    const rg = asm('mer', root, { title: "Mắt xích lặp lại", sub: `—CH₂—CH₂—: ${M.MER.polyethylene.toFixed(2)} g/mol` });
    const atoms = [];
    for (let i = 0; i < 2 * n; i++) {
      const unit = Math.floor(i / 2), hot = unit === 5, x = x0 + (i - n) * sx, z = (i % 2 ? zz : -zz);
      const C = atomBall(hot ? rg : cg, rC, [x, 0, z], { pal: hot ? 'red' : 'dark', tone: 'mid', name: "Cacbon", free: true });
      const Hs = [1, -1].map(sy => atomBall(hot ? rg : hg, rH, [x, sy * 0.62, z + Math.sign(z) * 0.38], { pal: hot ? 'red' : 'paper', tone: hot ? 'lo' : 'mid', name: "Hydrogen", free: true }));
      const bonds = Hs.map(h => { const r = rod(hot ? rg : hg, { r: 0.05, pal: 'ink', tone: 'lo', name: "Liên kết C–H" }); setRod(r, V(x, 0, z), h.position); return r; });
      atoms.push({ i, unit, C, Hs, bonds, x, z });
    }
    const bb = []; for (let i = 1; i < 2 * n; i++) { const r = rod(cg, { r: 0.07, pal: 'ink', tone: 'mid', name: "liên kết C–C" }); setRod(r, atoms[i - 1].C.position, atoms[i].C.position); bb.push(r); }
    labels.push(mark("mắt xích lặp lại", () => V(x0 + (10.5 - n) * sx, 1.3, 0), "đánh dấu đỏ"), { ...mark('', () => V(x0, -1.6, 0), 'board'), text: () => `đã vẽ ${shown} mắt xích lặp lại; một chuỗi thật có hàng nghìn` });
    let shown = n;
    ups.push(s => {
      const k = M.chainAt(M.U(s, 'chain')); shown = Math.max(1, Math.round(1 + (n - 1) * k));
      atoms.forEach(a => { const on = a.unit < shown; a.C.visible = on; a.Hs.forEach(h => { h.visible = on; }); a.bonds.forEach(b => { b.visible = on; }); });
      bb.forEach((b, j) => { b.visible = atoms[j + 1].unit < shown; });
    });
  }

  // ---------- 6.4 molecular structures: linear, branched, crosslinked, network ----------
  {
    const x0 = SC.structures, R = rng(31), gap = 5.2;
    const wig = (y0, len, ph, amp = 0.25) => Array.from({ length: 14 }, (_, i) => V(-len / 2 + len * i / 13, y0 + amp * Math.sin(1.7 * i + ph), 0.2 * Math.cos(1.3 * i + ph)));
    const groups = [];
    const make = (key, title, sub, i, build) => { const g = asm(key, root, { title, sub }); const h = new THREE.Group(); g.add(h); h.position.set(x0 + (i - 1.5) * gap, 0, 0); build(h); groups.push([h, key]); labels.push(mark(title.toLowerCase(), () => V(x0 + (i - 1.5) * gap, 2.6, 0), 'board')); return g; };
    make('linear', "Mạch thẳng", "các chuỗi chỉ được giữ với nhau bằng các lực yếu giữa chúng: chúng có thể trượt", 0, h => { for (let j = 0; j < 5; j++) tube(h, wig(-1.6 + j * 0.8, 3.8, R() * 6), { name: "Chuỗi mạch thẳng" }); });
    make('branched', "Phân nhánh", "các nhánh bên giữ các mạch chính cách xa nhau: khối lượng riêng thấp hơn", 1, h => { for (let j = 0; j < 4; j++) { const y0 = -1.5 + j * 1.0, ph = R() * 6, w = wig(y0, 3.8, ph); tube(h, w, { name: "Mạch chính" }); for (const q of [3, 8]) tube(h, [w[q].clone(), w[q].clone().add(V(0.4, 0.45, 0.1)), w[q].clone().add(V(0.7, 0.6, 0.2))], { r: 0.05, name: "Cành cây" }); } });
    make('crosslinked', "Khâu mạng", "các chuỗi được nối với các chuỗi lân cận bằng các mối nối cộng hóa trị (đỏ)", 2, h => { const ws = []; for (let j = 0; j < 5; j++) { const w = wig(-1.6 + j * 0.8, 3.8, R() * 6, 0.18); ws.push(w); tube(h, w, { name: "Chuỗi" }); } for (let j = 1; j < 5; j++) for (const q of [2 + j % 3, 7 + j % 4]) { const r = rod(h, { r: 0.05, pal: 'red', name: "Mối khâu mạng" }); setRod(r, ws[j - 1][q], ws[j][q]); } });
    make('network', "Mạng", "ba liên kết hoạt động trở lên trên mỗi đơn vị: một mạng 3D duy nhất", 3, h => { const nn = 4, s = 1.0; for (let i = 0; i < nn; i++) for (let j = 0; j < nn; j++) { const p = (a, b, c) => V((a - 1.5) * s, (b - 1.5) * s, (c - 0.5) * s * 0.8); for (let l = 0; l < 2; l++) { if (i < nn - 1) setRod(rod(h, { r: 0.05, pal: 'ink', tone: 'mid', name: "Liên kết" }), p(i, j, l), p(i + 1, j, l)); if (j < nn - 1) setRod(rod(h, { r: 0.05, pal: 'ink', tone: 'mid', name: "Liên kết" }), p(i, j, l), p(i, j + 1, l)); } setRod(rod(h, { r: 0.05, pal: 'red', name: "Liên kết giữa các lớp" }), p(i, j, 0), p(i, j, 1)); } });
    labels.push(mark('thermoplastics', () => V(x0 - gap, -2.7, 0), 'mark'), mark('thermosets', () => V(x0 + gap, -2.7, 0), "đánh dấu đỏ"));
    ups.push(s => {
      const u = M.U(s, 'structures'), w = Math.sin(TAU * u);
      groups.forEach(([h, key]) => { h.children.forEach((c, j) => { if (key === 'linear' || key === 'branched') c.position.x = (key === 'linear' ? 0.45 : 0.15) * w * (j % 2 ? 1 : -1); }); });
    });
  }

  // ---------- 6.5 specific volume against temperature: glass, semicrystalline, crystalline ----------
  {
    const t0 = -50, v0 = 0.70, uy = 30;
    const B = graphBoard(root, { at: [SC.polyT - 4.6 - t0 * 0.025, -3 - v0 * uy, 0], x: [t0, 320], y: [v0, 0.9], unit: [0.025, uy], grid: [50, 0.02], ticks: [100, 0.05] });
    const ag = asm('amorphous', root, { title: "Vô định hình (thủy tinh)", sub: "chỉ có sự đổi độ dốc, ở điểm chuyển pha thủy tinh T_g" });
    curve(B, ag, M.vAmorph, t0, 320, { r: 0.035, pal: 'blue' });
    const sg = asm('semi', root, { title: "Bán tinh thể", sub: "một chỗ gấp khúc ở T_g, rồi một bước nhảy trong một khoảng quanh T_m" });
    curve(B, sg, M.vSemi, t0, 320, { r: 0.045, pal: 'red' });
    const cg = asm('crystalline', root, { title: "Tinh thể (lí tưởng hóa)", sub: "một bước nhảy dốc đứng ở điểm nóng chảy T_m" });
    curve(B, cg, t => (Math.abs(t - M.SV.tm) < 0.5 ? NaN : M.vCryst(t)), t0, 320, { r: 0.03 });
    setRod(rod(cg, { r: 0.03, pal: 'ink', name: "Nóng chảy" }), B.P(M.SV.tm, M.vCryst(M.SV.tm - 0.6), 0.03), B.P(M.SV.tm, M.vCryst(M.SV.tm + 0.6), 0.03));
    const now = dot(sg, { r: 0.12, pal: 'red', name: "Hiện tại" }); now.userData.home = null;
    for (const [t, l] of [[M.SV.tg, "<i>T</i><sub>g</sub>"], [M.SV.tm, "<i>T</i><sub>m</sub>"]]) { setRod(rod(sg, { r: 0.012, pal: 'ink', tone: 'lo', name: l.replace(/<[^>]+>/g, '') }), B.P(t, v0, 0.02), B.P(t, 0.9, 0.02)); labels.push(mark(l, () => B.P(t, 0.9).add(V(0, 0.3, 0)))); }
    let t = 20;
    labels.push(...B.tickLabels({ xName: "<i>T</i> (°C)", yName: "thể tích riêng (cm<sup>3</sup>/g)" }), mark('glass', () => B.P(-20, M.vAmorph(-20)).add(V(0, 0.45, 0)), "đánh dấu xanh"), mark('liquid', () => B.P(300, 0.885).add(V(-0.4, 0.35, 0))),
      { ...mark('', () => B.P(t, M.vSemi(t)).add(V(0.9, -0.4, 0))), text: () => `${t.toFixed(0)} °C` });
    ups.push(s => { t = M.polyTAt(M.U(s, 'polyT')); putAt(B, now, t, M.vSemi(t), 0.09); });
  }

  // ---------- 6.6 polymer stress–strain: brittle, plastic, elastomer ----------
  {
    const B = graphBoard(root, { at: [SC.pss - 4.8, -3, 0], x: [0, 6], y: [0, 70], unit: [1.6, 0.085], grid: [0.5, 10], ticks: [1, 20] });
    const curves = [['brittle', "Một polymer giòn", "giả định: tuyến tính gần đến lúc đứt gãy", 'blue'], ['plastic', "Một polymer dẻo", "giả định: chảy, thắt cổ, rồi bị kéo dài ra", 'red'], ['elastomer', "Một chất đàn hồi", "giả định: môđun thấp, giãn ra nhiều lần chiều dài của nó", 'ink']];
    const nows = [];
    for (const [k, title, sub, pal] of curves) {
      const g = asm(k, root, { title, sub }), pts = M.PSS[k], fn = M.polyline(pts), end = pts.at(-1)[0];
      curve(B, g, fn, 0, end, { r: 0.04, pal, n: 400 });
      putAt(B, dot(g, { r: 0.1, pal, name: "Vết nứt" }), end, pts.at(-1)[1]);
      const d = dot(g, { r: 0.12, pal, name: "Hiện tại" }); d.userData.home = null; nows.push([d, fn, end]);
    }
    labels.push(...B.tickLabels({ xName: 'strain', yName: "σ (MPa)" }), mark('brittle', () => B.P(0.2, 64), "đánh dấu xanh"), mark('plastic', () => B.P(1.6, 38), "đánh dấu đỏ"), mark('elastomer', () => B.P(4.2, 3.5)), mark("cổ thắt hình thành", () => B.P(0.35, 22)));
    ups.push(s => { const k = M.pssAt(M.U(s, 'pss')); nows.forEach(([d, fn, end]) => { const x = Math.min(end, 6 * k); putAt(B, d, x, fn(x), 0.09); }); });
  }

  // ---------- 6.7–6.8 a fiber composite loaded along and across its fibers; the rule-of-mixtures bounds ----------
  {
    const x0 = SC.fibers - 5.2, L = 5, W = 2.6, H = 1.6, C = M.CMP;
    const mg = asm('matrix', root, { title: "Nền", sub: `nhựa polyester: E_m = ${C.Em} GPa` });
    part(mg, box(L, H, W, 0.03), { pal: 'paper', tone: 'lo', pos: [x0, 0, 0], name: "Nền polyester", mat: shadeMat('paper', { opacity: 0.45 }) });
    const fg = asm('fiber', root, { title: "Các sợi thủy tinh", sub: `E_f = ${C.Ef} GPa, ${C.Vf * 100}% thể tích: chúng chịu phần lớn tải` });
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) part(fg, cyl(0.2, L - 0.1, 24).rotateZ(Math.PI / 2), { pal: 'red', tone: 'hi', pos: [x0, -0.5 + j * 0.5, -1 + i * 0.5], name: "Sợi thủy tinh" });
    const lg = asm('fload', root, { title: "Tải", sub: "dọc theo các sợi (dọc), rồi ngang qua chúng (ngang)" });
    const ar = [arrow(lg, 'blue', { r: 0.07, head: 0.35, headR: 0.18, name: "Vật nâng" }), arrow(lg, 'blue', { r: 0.07, head: 0.35, headR: 0.18, name: "Vật nâng" })];
    const B = graphBoard(root, { at: [SC.fibers - 0.6, -3, 0], x: [0, 1], y: [0, 70], unit: [6.5, 0.085], grid: [0.1, 10], ticks: [0.2, 20] });
    const ug = asm('upper', root, { title: "Dọc: E_cl = E_m V_m + E_f V_f", sub: "sợi và nền cùng giãn (đẳng biến dạng): cận trên" });
    curve(B, ug, M.eLong, 0, 1, { r: 0.04, pal: 'red' });
    const wg = asm('lower', root, { title: "Ngang: 1/E_ct = V_m/E_m + V_f/E_f", sub: "sợi và nền chịu cùng một ứng suất (đẳng ứng suất): cận dưới" });
    curve(B, wg, M.eTrans, 0, 1, { r: 0.04, pal: 'blue' });
    putAt(B, dot(ug, { r: 0.13, pal: 'red', name: "E_cl ở 40% thể tích" }), C.Vf, M.E_CL); putAt(B, dot(wg, { r: 0.13, pal: 'blue', name: "E_ct ở 40% thể tích" }), C.Vf, M.E_CT);
    setRod(rod(ug, { r: 0.012, pal: 'ink', tone: 'lo', name: "V_f = 0.40" }), B.P(C.Vf, 0, 0.02), B.P(C.Vf, 70, 0.02));
    let tr = 0;
    labels.push(...B.tickLabels({ xName: "<i>V</i><sub>f</sub>", yName: "<i>E</i> (GPa)" }), mark(`${M.E_CL.toFixed(1)} GPa`, () => B.P(C.Vf, M.E_CL).add(V(-1.1, 0.35, 0)), "đánh dấu đỏ"), mark(`${M.E_CT.toFixed(2)} GPa`, () => B.P(C.Vf, M.E_CT).add(V(1.0, 0.35, 0)), "đánh dấu xanh"),
      { ...mark('', () => V(x0, H / 2 + 2.3, 0), 'board'), text: () => (tr > 0.5 ? 'transverse' : 'longitudinal') });
    ups.push(s => {
      const st = M.fiberAt(M.U(s, 'fibers')); tr = st.trans; const p = 0.4 + 0.8 * st.pull;
      if (tr < 0.5) { setArrow(ar[0], V(x0 + L / 2 + 0.15, 0, 0), V(p, 0, 0)); setArrow(ar[1], V(x0 - L / 2 - 0.15, 0, 0), V(-p, 0, 0)); }
      else { setArrow(ar[0], V(x0, H / 2 + 0.15, 0), V(0, p, 0)); setArrow(ar[1], V(x0, -H / 2 - 0.15, 0), V(0, -p, 0)); }
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}

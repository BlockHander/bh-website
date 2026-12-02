// The figure: one scene per idea, spread along +x. Solids are paper; graphs are graph paper from ../kit.js; grains are
// drawn as etched micrographs. Colour code: red for what the page is about (the lines of force crowding at a crack
// tip, the slip, the curve or point being read, the new grains), blue for a second actor (loads, a second material,
// a design line).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, V } from '../kit.js';
import { part, box, cyl, lines, shadeMat, arrow, setArrow } from '../engine/parts.js';
import { swarm } from '../lattice.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

export const SC = { crack: 0, slip: 30, hp: 60, cold: 90, anneal: 120, kic: 150, charpy: 180, fatigue: 210, creep: 240 };
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const TAU = Math.PI * 2, DEG = Math.PI / 180;
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const tube = (parent, pts, { r = 0.03, pal = 'ink', tone = 'mid', name = "Garis" } = {}) => part(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 2, r, 8), { pal, tone, name });
// an etched micrograph: tiles inside a disc of radius rad, drawn dark where the owner changes between neighbors
function micrograph(parent, x0, rad, step, n, { pal = 'ink', name = "Sempadan butir" } = {}) {
  const tiles = [];
  for (let x = -rad; x <= rad; x += step) for (let y = -rad; y <= rad; y += step) if (x * x + y * y <= rad * rad) tiles.push([x, y]);
  const m = swarm(parent, n ?? tiles.length, step * 0.6, { pal, tone: 'faint', name });
  part(parent, new THREE.CylinderGeometry(rad + 0.05, rad + 0.05, 0.05, 72).rotateX(Math.PI / 2), { pal: 'board', tone: 'lo', pos: [x0, 0, -0.08], name: "Permukaan digilap" });
  return { tiles, m, draw(owner) {   // owner(x, y) → grain id, or -1 where no boundary should show
    m.begin();
    for (const [x, y] of tiles) { const o = owner(x, y); if (o >= 0 && (owner(x + step, y) !== o || owner(x, y + step) !== o)) m.put(x0 + x, y, 0); }
    m.end();
  } };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 4.6: a plate with a crack; the lines of force crowd around its tips ----------
  {
    const x0 = SC.crack, a = 1.6, b = 0.12, H = 3.4, W = 4.4;
    const pg = asm('plate', root, { title: "Plat dalam tegangan", sub: "dengan retak dalaman yang tajam" });
    part(pg, box(2 * W, 2 * H, 0.2, 0.03), { pal: 'paper', tone: 'lo', pos: [x0, 0, -0.15], name: "Plat" });
    const cg = asm('crackline', root, { title: "Rekahan", sub: `panjang 2a, jejari hujung ρ_t: sangat tajam` });
    part(cg, new THREE.CylinderGeometry(1, 1, 0.24, 64).scale(a, 1, b).rotateX(Math.PI / 2), { pal: 'ink', tone: 'hi', pos: [x0, 0, -0.04], name: "Retakan" });
    const lg = asm('flow', root, { title: "Garis daya", sub: "ia mesti melalui sekeliling retak, jadi berasak-asak di hujungnya" });
    const fg = asm('far', root, { title: "Tegasan dikenakan σ₀", sub: "jauh daripada retak, garis sama jarak" });
    for (let k = -10; k <= 10; k++) {
      const xf = k * 0.42, inside = Math.abs(xf) < a, pts = [];
      for (let i = 0; i <= 40; i++) {
        const y = -H + 2 * H * i / 40, w = 0.55 + 0.25 * Math.abs(xf);
        const push = inside ? Math.sign(xf || 1) * (a + 0.06 - Math.abs(xf)) : Math.sign(xf) * 0.6 * a * a / (Math.abs(xf) * 6);
        pts.push(V(x0 + xf + push * Math.exp(-((y / w) ** 2)), y, 0.02));
      }
      tube(inside ? lg : fg, pts, { r: inside ? 0.035 : 0.022, pal: inside ? 'red' : 'ink', tone: inside ? 'hi' : 'lo', name: inside ? "Garis daya yang dibelokkan oleh retak" : "Garis daya" });
    }
    const ag = asm('load', root, { title: "Beban", sub: "menarik plat terpisah" });
    const arrs = [-3, -1, 1, 3].flatMap(xx => [arrow(ag, 'blue', { r: 0.05, head: 0.3, headR: 0.14, name: "Beban" }), arrow(ag, 'blue', { r: 0.05, head: 0.3, headR: 0.14, name: "Beban" })].map(m => [m, xx]));
    const tg = asm('tips', root, { title: "Hujung retak", sub: `σ_m = 2σ₀√(a/ρ_t): ${M.KT.toFixed(0)} kali σ₀ bagi retak 4.6` });
    const tips = [-1, 1].map(sg => { const m = part(tg, new THREE.SphereGeometry(0.16, 20, 14), { pal: 'red', tone: 'hi', name: "Hujung retak" }); m.position.set(x0 + sg * a, 0, 0.1); m.userData.home = null; return m; });
    labels.push(mark("σ<sub>m</sub>", () => V(x0 + a + 0.6, 0.45, 0), "vec red"), mark("σ<sub>0</sub>", () => V(x0 + 3.4, H + 1.2, 0), "vec blue"), mark("2<i>a</i>", () => V(x0, -0.55, 0.1)));
    ups.push(s => {
      const k = 0.5 + 0.5 * M.sweep(M.U(s, 'crack'), 0, 1);
      arrs.forEach(([m, xx], i) => setArrow(m, V(x0 + xx, (i % 2 ? -1 : 1) * (H + 0.15), 0), V(0, (i % 2 ? -1 : 1) * (0.5 + 0.9 * k), 0)));
      tips.forEach(m => m.scale.setScalar(0.6 + 0.8 * k));
    });
  }

  // ---------- 4.1–4.2 a single crystal slipping along tilted planes; the Schmid angles ----------
  {
    const x0 = SC.slip, R = 0.9, n = 7, h = 0.7, t = Math.tan(M.SLIP_TILT * DEG);
    const cg = asm('crystal', root, { title: "Hablur tunggal dalam tegangan", sub: "ia berubah bentuk apabila kepingan menggelongsor di atas satu sama lain" });
    const slices = Array.from({ length: n }, (_, k) => {
      const g = new THREE.CylinderGeometry(R, R, h, 48, 1); g.translate(0, 0, 0);
      const p = g.attributes.position.array; for (let i = 0; i < p.length; i += 3) p[i + 1] += p[i] * t;   // tilt the cut faces: y += x·tan
      g.computeVertexNormals();
      const m = part(cg, g, { pal: k % 2 ? 'paper' : 'base', tone: 'mid', name: "Keping hablur" }); m.userData.home = null; return m;
    });
    const sg = asm('slipband', root, { title: "Gelinciran", sub: "setiap keping bergerak sepanjang satah gelinciran, dalam arah gelinciran" });
    const step = rod(sg, { r: 0.05, pal: 'red', name: "Arah gelinciran" });
    const ag = asm('tension', root, { title: "Beban σ", sub: "sepanjang paksi hablur" });
    const fa = arrow(ag, 'blue', { r: 0.07, head: 0.4, headR: 0.2, name: "Beban" }), fb = arrow(ag, 'blue', { r: 0.07, head: 0.4, headR: 0.2, name: "Beban" });
    const vg = asm('angles', root, { title: "φ dan λ", sub: "φ: beban ke normal satah; λ: beban ke arah gelinciran" });
    const nrm = arrow(vg, 'red', { r: 0.045, head: 0.3, headR: 0.13, name: "Normal satah gelinciran" }), sdir = arrow(vg, 'blue', { r: 0.045, head: 0.3, headR: 0.13, name: "Arah gelinciran" }), axis = arrow(vg, 'ink', { r: 0.03, head: 0.25, headR: 0.1, name: "Paksi beban" });
    let look = 0;
    labels.push(mark('φ', () => (look > 0.5 ? V(x0 + 0.85, 1.75, 0.6) : null), "vec red"), mark('λ', () => (look > 0.5 ? V(x0 + 1.95, 1.75, 0.6) : null), "vec blue"));
    ups.push((s, lk) => {
      look = lk.angles || 0;
      const k = M.slipAt(M.U(s, 'slip')), d = 0.5 * k;
      slices.forEach((m, i) => { const j = i - (n - 1) / 2; m.position.set(x0 + j * d / Math.SQRT2, j * h + j * d / Math.SQRT2 * t * 0, 0); });
      setRod(step, V(x0 - 2, -1.3, 0.95), V(x0 - 2 + 1.2 * k + 0.01, -1.3 + 1.2 * k * t + 0.01, 0.95));
      const top = (n / 2) * h + 0.8;
      setArrow(fa, V(x0, top, 0), V(0, 1.3, 0)); setArrow(fb, V(x0, -top, 0), V(0, -1.3, 0));
      const c = V(x0 + 1.4, 0.4, 0.4), op = look > 0.05;
      nrm.visible = sdir.visible = axis.visible = op;
      if (op) { setArrow(axis, c, V(0, 2.4 * look, 0)); setArrow(nrm, c, V(-Math.SQRT1_2, Math.SQRT1_2, 0).multiplyScalar(2.2 * look)); setArrow(sdir, c, V(Math.SQRT1_2, Math.SQRT1_2, 0).multiplyScalar(2.2 * look)); }
    });
  }

  // ---------- 4.3 Hall–Petch: yield strength against d^(−½) ----------
  {
    const B = graphBoard(root, { at: [SC.hp - 5, -3.2, 0], x: [0, 500], y: [0, 500], unit: [0.02, 0.012], grid: [50, 50], ticks: [100, 100] });
    const lg = asm('hpline', root, { title: "σ_y = σ₀ + k_y d^(−½)", sub: "loyang hipotesis: butir lebih kecil, logam lebih kuat" });
    curve(B, lg, x => M.HP.s0 + M.HP.ky * x, 0, 500, { r: 0.04 });
    const pg = asm('hpmark', root, { title: "Dua saiz butir", sub: "100 µm dan 10 µm" });
    for (const d of M.HP_D) putAt(B, dot(pg, { r: 0.12, pal: 'blue', name: `d = ${d * 1e6} µm` }), 1 / Math.sqrt(d), M.hallPetch(d));
    const now = dot(lg, { r: 0.13, pal: 'red', name: "Saiz butir ini" }); now.userData.home = null;
    let x = 100;
    labels.push(...B.tickLabels({ xName: "<i>d</i><sup>−½</sup> (m<sup>−½</sup>)", yName: "σ<sub>y</sub> (MPa)" }),
      ...M.HP_D.map(d => mark(`${d * 1e6} µm`, () => B.P(1 / Math.sqrt(d), M.hallPetch(d)).add(V(0.2, 0.55, 0)))),
      { ...mark('', () => B.P(x, M.HP.s0 + M.HP.ky * x).add(V(1.2, -0.4, 0))), text: () => `<i>d</i> = ${(1e6 / x ** 2).toFixed(0)} µm` });
    ups.push(s => { x = M.hpDinv(M.U(s, 'hp')); putAt(B, now, x, M.HP.s0 + M.HP.ky * x, 0.1); });
  }

  // ---------- 4.4 cold rolling: the slab thins, dislocations multiply ----------
  {
    const x0 = SC.cold, t0 = 1.6, t1 = 1.0, Rr = 1.4, L = 12;
    const rg = asm('rolls', root, { title: "Penggelek", sub: "memicit papak menjadi lebih nipis, di bawah suhu penghabluran semulanya" });
    const rolls = [1, -1].map(sg => part(rg, cyl(Rr, 3.2, 48).rotateX(Math.PI / 2), { pal: 'base', tone: 'mid', pos: [x0, sg * (t1 / 2 + Rr), 0], name: "Penggelek" }));
    const slg = asm('slab', root, { title: "Papak", sub: `dinipiskan daripada t₀ kepada t_d: %CW = (A₀ − A_d)/A₀ × 100` });
    part(slg, box(L / 2, t0, 2.4, 0.03), { pal: 'paper', tone: 'lo', pos: [x0 - L / 4, 0, 0], name: "Papak sebelum digelek", mat: shadeMat('paper', { opacity: 0.5 }) });
    part(slg, box(L / 2, t1, 2.4, 0.03), { pal: 'paper', tone: 'lo', pos: [x0 + L / 4, 0, 0], name: "Papak selepas digelek", mat: shadeMat('paper', { opacity: 0.5 }) });
    const dg = asm('disloc', root, { title: "Dislokasi", sub: "sedikit sebelum digelek, berbelit selepas itu: setiap satu menghalang yang lain" });
    const R = rng(44), dm = swarm(dg, 400, 0.05, { pal: 'red', tone: 'hi', name: "Kehelan" });
    const pts = Array.from({ length: 400 }, () => [R(), R() - 0.5, R() - 0.5]);
    labels.push(mark('annealed', () => V(x0 - L / 4, t0 / 2 + 0.6, 0)), mark('cold-worked', () => V(x0 + L / 4, t1 / 2 + 0.6, 0)));
    ups.push(s => {
      const u = M.U(s, 'cold'), sp = u * 2;
      rolls.forEach((m, i) => { m.rotation.z = (i ? 1 : -1) * sp * TAU * 0.6; });
      dm.begin();
      pts.forEach(([p, y, z], i) => {
        const x = -L / 2 + M.frac(p + sp * 0.25) * L, after = x > 0, keep = after ? 1 : i % 6 === 0;
        if (!keep) return;
        dm.put(x0 + x, y * (after ? t1 : t0) * 0.85, z * 2.2);
      });
      dm.end();
    });
  }

  // ---------- 4.5 annealing: new grains nucleate in the worked metal and grow; then grains coarsen ----------
  {
    const x0 = SC.anneal, rad = 4.2, R = rng(45);
    const old = Array.from({ length: 22 }, () => { const a = R() * TAU, d = Math.sqrt(R()) * (rad + 0.5); return [d * Math.cos(a), d * Math.sin(a)]; });
    const nu = Array.from({ length: 30 }, () => { const a = R() * TAU, d = Math.sqrt(R()) * (rad + 0.3); return [d * Math.cos(a), d * Math.sin(a), R()]; });
    const og = asm('worked', root, { title: "Butir yang dikerjakan sejuk", sub: "dipipihkan dan diregangkan oleh penggelekan" });
    const ng = asm('newgrains', root, { title: "Butir baharu", sub: "tanpa terikan, bernukleus dan membesar: penghabluran semula" });
    const oM = micrograph(og, x0, rad, 0.12, undefined, { name: "Sempadan butir lama" }), nM = micrograph(ng, x0, rad, 0.12, undefined, { pal: 'red', name: "Sempadan butir baharu" });
    const ownerOld = (x, y) => { let b = 0, bd = 1e9; old.forEach(([sx, sy], k) => { const d = ((x - sx) * 0.35) ** 2 + ((y - sy) * 1.6) ** 2; if (d < bd) { bd = d; b = k; } }); return b; };
    let rr = 0, gw = 0;
    const ownerNew = (x, y) => { let b = -1, bd = 1e9; nu.forEach(([sx, sy, w], k) => { const d = Math.hypot(x - sx, y - sy) - gw * 2.2 * w; if (d < rr && d < bd) { bd = d; b = k; } }); return b; };
    ups.push(s => {
      const a = M.annealAt(M.U(s, 'anneal')); rr = a.recrys * 1.6; gw = a.grow;
      nM.draw((x, y) => ownerNew(x, y));
      oM.draw((x, y) => (ownerNew(x, y) >= 0 ? -1 : ownerOld(x, y)));
    });
  }

  // ---------- 4.7 fracture toughness: the critical stress against crack length ----------
  {
    const B = graphBoard(root, { at: [SC.kic - 5, -3.2, 0], x: [0, 12], y: [0, 600], unit: [0.85, 0.011], grid: [1, 50], ticks: [2, 100] });
    const cg = asm('kcurve', root, { title: "Tegasan genting", sub: `σ_c = K_Ic / (Y√(πa)), K_Ic = ${M.KX.Kic} MPa√m` });
    curve(B, cg, a => M.sigmaC(M.KX.Kic, M.KX.Y, a * 1e-3), 0.3, 12, { r: 0.04 });
    const dg = asm('design', root, { title: "Tegasan reka bentuk", sub: `${M.KX.frac * 100}% daripada σ_y = ${M.KX.s.toFixed(0)} MPa` });
    setRod(rod(dg, { r: 0.03, pal: 'blue', name: "Tegasan reka bentuk" }), B.P(0, M.KX.s, 0.04), B.P(12, M.KX.s, 0.04));
    const ag = asm('critical', root, { title: "Panjang retak genting", sub: `a_c = ${(M.KX_A * 1e3).toFixed(1)} mm: retak yang lebih panjang merebak` });
    putAt(B, dot(ag, { r: 0.14, pal: 'red', name: "Retak genting" }), M.KX_A * 1e3, M.KX.s);
    const now = dot(cg, { r: 0.1, pal: 'ink', name: "Retak ini" }); now.userData.home = null;
    labels.push(...B.tickLabels({ xName: "<i>a</i> (mm)", yName: "σ (MPa)" }), mark("<i>a<sub>c</sub></i>", () => B.P(M.KX_A * 1e3, M.KX.s).add(V(0.3, 0.45, 0))), mark('safe', () => B.P(1.6, 120)), mark('fractures', () => B.P(9, 420)));
    ups.push(s => { const a = M.kicA(M.U(s, 'kic')); putAt(B, now, a * 1e3, M.sigmaC(M.KX.Kic, M.KX.Y, a), 0.09); });
  }

  // ---------- 4.8 the Charpy test: the pendulum breaks a notched bar; energy against temperature ----------
  {
    const x0 = SC.charpy - 4, piv = V(x0, 3, 0), L = 3.2, th0 = Math.acos(1 - M.CHARPY.h0 / M.CHARPY.L), thf = Math.acos(1 - M.CH_HF / M.CHARPY.L);
    const pg = asm('pendulum', root, { title: "Bandul", sub: `dilepaskan dari h₀, naik ke h_f: tenaga diserap = mg(h₀ − h_f)` });
    const arm = rod(pg, { r: 0.06, pal: 'dark', name: "Lengan" }), hammer = part(pg, box(0.9, 0.7, 0.9, 0.05), { pal: 'dark', tone: 'mid', name: "Tukul" }); hammer.userData.home = null;
    part(pg, cyl(0.15, 0.6, 24).rotateX(Math.PI / 2), { pal: 'ink', tone: 'mid', pos: piv.toArray(), name: "Pangsi" });
    const sg = asm('specimen', root, { title: "Spesimen bertakuk", sub: "bar segi empat sama dengan takuk V, dihentam di belakang takuk" });
    const halves = [-1, 1].map(sd => { const m = part(sg, box(0.45, 0.32, 0.32, 0.02), { pal: 'red', tone: 'hi', name: "Spesimen" }); m.userData.home = null; return [m, sd]; });
    part(sg, box(0.3, 0.3, 1.6, 0.02), { pal: 'base', tone: 'lo', pos: [x0, 3 - L - 0.5, 0], name: "Andas" });
    const B = graphBoard(root, { at: [SC.charpy + 1.5 + 100 * 0.04, -3.2, 0], x: [-100, 100], y: [0, 200], unit: [0.04, 0.03], grid: [20, 20], ticks: [50, 50] });
    const cg = asm('dbtt', root, { title: "Peralihan mulur-ke-rapuh", sub: "keluli BCC hipotesis: liat apabila panas, rapuh apabila sejuk" });
    curve(B, cg, M.dbtt, -100, 100, { r: 0.04, pal: 'red' });
    const fg = asm('fcc', root, { title: "Logam FCC", sub: "aloi aluminium hipotesis: tiada peralihan" });
    curve(B, fg, M.fccImpact, -100, 100, { r: 0.03, pal: 'blue' });
    const now = dot(cg, { r: 0.11, pal: 'red', name: "Suhu ini" }); now.userData.home = null;
    labels.push(...B.tickLabels({ xName: "<i>T</i> (°C)", yName: "tenaga hentaman (J)" }), mark("Keluli BCC", () => B.P(60, 185)), mark("Aloi FCC", () => B.P(-70, 128)));
    ups.push(s => {
      const u = M.U(s, 'charpy');
      let th;   // angle from straight down, + to the right
      if (u < 0.25) th = -th0 * Math.cos((u / 0.25) * Math.PI / 2); else if (u < 0.4) th = thf * Math.sin(((u - 0.25) / 0.15) * Math.PI / 2); else if (u < 0.55) th = thf; else th = thf + (-th0 - thf) * M.ss(0.55, 0.95, u);
      const h = V(piv.x + L * Math.sin(th), piv.y - L * Math.cos(th), 0);
      setRod(arm, piv, h); hammer.position.copy(h); hammer.rotation.z = th;
      const fly = u > 0.25 && u < 0.92 ? M.ss(0.25, 0.4, u) : 0;
      halves.forEach(([m, sd]) => { m.position.set(x0 + sd * 0.23 + fly * 1.2 * (sd > 0 ? 1 : 0.6), 3 - L - 0.2 + fly * 0.8 * (sd > 0 ? 1 : 0.3), sd * 0.4 * fly); m.rotation.z = sd * fly * 1.2; });
      const tc = M.sweep(u, -90, 90); putAt(B, now, tc, M.dbtt(tc), 0.09);
    });
  }

  // ---------- 4.9 fatigue: the stress cycle, and S–N curves ----------
  {
    const B = graphBoard(root, { at: [SC.fatigue - 1 - 3 * 1.2, -3.4, 0], x: [3, 9], y: [0, 700], unit: [1.2, 0.009], grid: [1, 50], ticks: [1, 100] });
    const sg = asm('snsteel', root, { title: "Lengkung S–N, keluli", sub: `menjadi mendatar pada had kelesuan, ${M.SN.steel.limit} MPa (hipotesis)` });
    curve(B, sg, x => M.snSteel(10 ** x), 3, 9, { r: 0.04, pal: 'red' });
    const ag = asm('snal', root, { title: "Lengkung S–N, aloi aluminium", sub: "tiada had: dinyatakan sebagai kekuatan kelesuan pada 10⁸ kitaran" });
    curve(B, ag, x => M.snAl(10 ** x), 3, 9, { r: 0.035, pal: 'blue' });
    putAt(B, dot(ag, { r: 0.11, pal: 'blue', name: "Kekuatan kelesuan pada 10⁸ kitaran" }), 8, M.AL_S);
    const C = graphBoard(root, { at: [SC.fatigue - 8.6, 0.2 + 0.012 * 60, 0], x: [0, 3], y: [-60, 200], unit: [1.3, 0.012], grid: [0.5, 20], ticks: [1, 100], axes: true });
    const cg = asm('cycle', root, { title: "Kitaran tegasan", sub: `σ_max ${M.FAT.smax}, σ_min ${M.FAT.smin} MPa: σ_m ${M.FAT.sm}, σ_a ${M.FAT.sa}` });
    curve(C, cg, t => M.FAT.sm + M.FAT.sa * Math.sin(TAU * t), 0, 3, { r: 0.035, pal: 'red' });
    const now = dot(cg, { r: 0.1, pal: 'red', name: "Sekarang" }); now.userData.home = null;
    setRod(rod(cg, { r: 0.012, pal: 'ink', tone: 'lo', name: "Tegasan min" }), C.P(0, M.FAT.sm, 0.03), C.P(3, M.FAT.sm, 0.03));
    labels.push(...B.tickLabels({ xName: "log<sub>10</sub> <i>N</i>", yName: "<i>S</i> (MPa)" }), ...C.tickLabels({ xName: 'cycles', yName: "σ (MPa)" }),
      mark('steel', () => B.P(8, M.SN.steel.limit).add(V(0, 0.4, 0))), mark('aluminum', () => B.P(5, M.snAl(1e5)).add(V(0, -0.45, 0))), mark("σ<sub>m</sub>", () => C.P(3, M.FAT.sm).add(V(0.4, 0, 0))));
    ups.push(s => { const t = 3 * M.U(s, 'fatigue'); putAt(C, now, t, M.FAT.sm + M.FAT.sa * Math.sin(TAU * t), 0.08); });
  }

  // ---------- 4.10 creep: a loaded bar stretching at high temperature; strain against time ----------
  {
    const x0 = SC.creep - 6, L0 = 3;
    const sg = asm('creepbar', root, { title: "Rod di bawah beban malar", sub: "panas: di atas kira-kira 0.4 daripada takat leburnya dalam kelvin" });
    const barM = part(sg, cyl(0.3, 1, 32), { pal: 'paper', tone: 'mid', name: "Spesimen" }); barM.userData.home = null;
    part(sg, box(1.2, 0.3, 1.2, 0.03), { pal: 'base', tone: 'lo', pos: [x0, L0 / 2 + 0.15 + 0.6, 0], name: "Penyokong" });
    const wt = part(sg, box(1.0, 0.8, 1.0, 0.05), { pal: 'dark', tone: 'mid', name: "Berat" }); wt.userData.home = null;
    const B = graphBoard(root, { at: [SC.creep - 2.5, -3, 0], x: [0, 550], y: [0, 0.3], unit: [0.016, 18], grid: [50, 0.05], ticks: [100, 0.1] });
    const cg = asm('creepcurve', root, { title: "Lengkung rayapan", sub: "primer, keadaan mantap, tertier, kemudian putus (hipotesis)" });
    curve(B, cg, M.creepE, 0, M.CREEP_TF, { r: 0.02, pal: 'ink', tone: 'lo', name: "Seluruh lengkung rayapan" });
    const tr = liveCurve(B, cg, { pal: 'red', r: 0.045, name: "Dijejak setakat ini" }), now = dot(cg, { r: 0.11, pal: 'red', name: "Sekarang" }); now.userData.home = null;
    const rg = asm('rate', root, { title: "Kadar rayapan keadaan mantap", sub: `cerun peringkat tengah yang lurus: ${(M.CREEP.rate * 1e4).toFixed(1)} × 10⁻⁴ sejam` });
    setRod(rod(rg, { r: 0.02, pal: 'blue', name: "Cerun keadaan mantap" }), B.P(120, M.creepE(120)), B.P(380, M.creepE(120) + M.CREEP.rate * 260));
    labels.push(...B.tickLabels({ xName: "<i>t</i> (j)", yName: 'ε' }), mark('primary', () => B.P(30, 0.03).add(V(0, 0.9, 0))), mark('secondary', () => B.P(250, M.creepE(250)).add(V(0, 0.5, 0))), mark('tertiary', () => B.P(480, M.creepE(480)).add(V(-1.0, 0.3, 0))), mark('rupture', () => B.P(M.CREEP_TF, 0.25).add(V(0.4, 0.3, 0))));
    ups.push(s => {
      const t = M.creepT(M.U(s, 'creep')), e = M.creepE(t), L = L0 * (1 + 1.6 * e);
      barM.scale.set(1 - 0.5 * e, L, 1 - 0.5 * e); barM.position.set(x0, L0 / 2 + 0.6 - L / 2, 0); wt.position.set(x0, L0 / 2 + 0.6 - L - 0.4, 0);
      tr.visible = t > 1; if (tr.visible) tr.set(M.creepE, 0, t);
      putAt(B, now, t, e, 0.09);
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}

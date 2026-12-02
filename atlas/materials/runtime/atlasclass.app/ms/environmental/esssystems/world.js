// The figure: one scene per idea, spread along +x, the camera flying between them page by page. A spectrum of
// environmental value systems with four people on it; three boxes, open, closed and isolated; a lake's water budget;
// a ball in a bowl beside a ball on a hill; a landscape with two valleys that tips a lake from clear to turbid; a model
// curve against counts; two forests harvested at and above their income; three pillars and the seventeen goals; a
// footprint stacked against biocapacity; the planetary boundaries; the doughnut.
// Colour code: red for what the page is about (the worldview pointed at, energy, evaporation, positive feedback, the
// state of the lake, the model, trees cut beyond income, the weak pillar, the carbon footprint, boundaries crossed,
// overshoot); blue for a second actor (matter, water moving without changing, negative feedback, counts, biocapacity,
// shortfall). Every moving thing runs on a loop whose period divides its scene's run.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, rod, setRod, V } from '../kit.js';
import { part, box, cyl, lines, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

export const ST = { evs: 0, kinds: 40, flows: 80, feedback: 120, tip: 160, models: 200, capital: 240, pillars: 280, footprint: 320, bounds: 360, doughnut: 400 };
const TAU = 2 * Math.PI;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
// a mesh placed every frame (never by the explode springs)
const mover = (parent, geo, opts) => { const m = part(parent, geo, opts); m.userData.home = null; return m; };
const ghost = (pal, opacity) => { const m = shadeMat(pal, { opacity }); m.depthWrite = false; return m; };
const ends = u => Math.min(1, u * 8, (1 - u) * 8);
const SPH = new THREE.SphereGeometry(1, 16, 12);
// n tokens riding a curve once per `per` of the run, evenly spaced
function riders(g, cv, n, { pal = 'blue', r = 0.12, name = "Token", closed = false } = {}) {
  const list = Array.from({ length: n }, () => mover(g, SPH, { pal, tone: 'hi', name }));
  list.forEach(m => m.scale.setScalar(r));
  return (u, on = 1) => list.forEach((m, j) => { const v = frac1(u + j / n); m.position.copy(cv.getPointAt(v)); m.scale.setScalar(r * (closed ? 1 : ends(v)) * on); m.visible = on > 0.01; });
}
const frac1 = x => x - Math.floor(x);
const path = (pts, closed = false) => new THREE.CatmullRomCurve3(pts, closed, 'centripetal');
function tube(g, cv, name, { r = 0.03, pal = 'dark', tone = 'lo', closed = false } = {}) { return part(g, new THREE.TubeGeometry(cv, 64, r, 6, closed), { pal, tone, name }); }
// an outline box: faint walls and inked edges
function walls(g, w, h, d, at, name, opacity = 0.1) {
  part(g, new THREE.BoxGeometry(w, h, d), { pal: 'paper', tone: 'faint', pos: at.toArray(), name, mat: ghost('paper', opacity) });
  const e = new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d)).attributes.position.array, s = [];
  for (let i = 0; i < e.length; i += 3) s.push(e[i] + at.x, e[i + 1] + at.y, e[i + 2] + at.z);
  lines(g, s, COLOR.axis);
}
// a flat side profile (x, y) extruded d deep, centered on z
function profile(pts, d) {
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2);
}
// an annular sector in the xy plane, d thick
function sector(r0, r1, a0, a1, d) {
  const s = new THREE.Shape(); s.absarc(0, 0, r1, a0, a1, false); s.absarc(0, 0, r0, a1, a0, true);
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 32 }).translate(0, 0, -d / 2);
}
function ring(r0, r1, d) {
  const s = new THREE.Shape(); s.absarc(0, 0, r1, 0, TAU, false);
  const h = new THREE.Path(); h.absarc(0, 0, r0, 0, TAU, true); s.holes.push(h);
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 64 }).translate(0, 0, -d / 2);
}
// a person: a body and a head
function person(g, at, name, pal = 'paper', s = 1) {
  part(g, cyl(0.32 * s, 1.1 * s, 18, 0.22 * s), { pal, tone: 'mid', pos: [at.x, at.y + 0.55 * s, at.z], name });
  const h = part(g, SPH, { pal, tone: 'mid', pos: [at.x, at.y + 1.42 * s, at.z], name }); h.scale.setScalar(0.27 * s);
}
function tree(g, at, name, s = 1, pal = 'paper') {
  const a = part(g, cyl(0.07 * s, 0.4 * s, 8), { pal: 'dark', tone: 'mid', pos: [at.x, at.y + 0.2 * s, at.z], name });
  const b = part(g, new THREE.ConeGeometry(0.34 * s, 0.95 * s, 9), { pal, tone: 'mid', pos: [at.x, at.y + 0.85 * s, at.z], name });
  return [a, b];
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = { c: 0 };

  // ---------- 1.1 perspectives: a spectrum of environmental value systems ----------
  {
    const x0 = ST.evs, W = 16, X = p => x0 - W / 2 + p * W;
    const sp = asm('spectrum', root, { title: "Spektrum pandangan dunia", sub: "daripada ekosentrik, alam diutamakan, kepada teknosentrik, teknologi diutamakan" });
    M.BANDS.forEach(([n, a, b], i) => part(sp, box((b - a) * W - 0.06, 0.3, 2, 0.04), { pal: ['paper', 'base', 'dark'][i], tone: 'mid', pos: [X((a + b) / 2), 0.15, 0], name: n[0].toUpperCase() + n.slice(1) }));
    // a tree at the ecocentric end, a factory at the technocentric end
    tree(sp, V(X(0) - 0.9, 0, -0.4), "Alam semula jadi demi dirinya sendiri", 2.2);
    part(sp, box(1.4, 1.3, 1.2, 0.04), { pal: 'dark', tone: 'mid', pos: [X(1) + 1.1, 0.65, -0.4], name: "Industri dan teknologi" });
    part(sp, cyl(0.16, 1.4, 12), { pal: 'dark', tone: 'lo', pos: [X(1) + 1.5, 2, -0.4], name: "Industri dan teknologi" });
    labels.push(...M.BANDS.map(([n, a, b]) => mark(n, () => V(X((a + b) / 2), -0.5, 1.1), 'tick')));
    for (const e of M.EVS) {
      const g = asm(e.key, root, { title: e.name, sub: e.view });
      person(g, V(X(e.pos), 0.3, 0), e.name, 'paper', 1.25);
      labels.push(mark(e.name, () => V(X(e.pos), 2.75, 0), 'mark'));
    }
    const pg = asm('pointer', root, { title: "Sistem nilai seseorang", sub: "dibentuk oleh budaya, agama, pendidikan, ekonomi dan pengalaman; ia boleh berubah" });
    const tipC = mover(pg, new THREE.ConeGeometry(0.28, 0.6, 18).rotateX(Math.PI), { pal: 'red', tone: 'hi', name: "Satu sistem nilai" });
    const halo = mover(pg, new THREE.TorusGeometry(0.75, 0.06, 8, 40).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "Pandangan dunia yang paling hampir" });
    labels.push(live(() => V(X(M.evsAt(M.U(now, 'evs'))), 4.4, 0), () => M.bandAt(M.evsAt(M.U(now, 'evs'))), "vec red"));
    ups.push(s => {
      const p = M.evsAt(M.U(s, 'evs')), n = M.nearestEvs(p);
      tipC.position.set(X(p), 3.6, 0);
      halo.position.set(X(n.pos), 0.34, 0);
    });
  }

  // ---------- 1.2 open, closed and isolated systems ----------
  {
    const x0 = ST.kinds;
    M.KINDS.forEach((kd, i) => {
      const cx = x0 + (i - 1) * 7.2, g = asm(kd.key, root, { title: kd.name, sub: `${kd.energy ? 'energy' : "tiada tenaga"} dan ${kd.matter ? 'matter' : "tiada jirim"} melepasi sempadan: ${kd.eg}` });
      walls(g, 4.4, 3.2, 3, V(cx, 2, 0), `${kd.name} boundary`);
      part(g, box(5.4, 0.16, 3.6, 0.04), { pal: 'base', tone: 'lo', pos: [cx, 0.3, 0], name: "Tanah" });
      const ride = [];
      const across = y => path([V(cx - 3.8, y, 0), V(cx, y + 0.25, 0), V(cx + 3.8, y, 0)]);
      const inside = y => path([V(cx - 1.4, y, 0.6), V(cx, y + 0.5, -0.6), V(cx + 1.4, y, 0.6), V(cx, y - 0.5, 0.9)], true);
      if (kd.energy) { const cv = across(2.8); tube(g, cv, "Tenaga masuk dan keluar"); ride.push(riders(g, cv, 5, { pal: 'red', r: 0.13, name: "Tenaga" })); }
      else { const cv = inside(2.6); ride.push(riders(g, cv, 3, { pal: 'red', r: 0.13, name: "Tenaga, dikekalkan di dalam", closed: true })); }
      if (kd.matter) { const cv = across(1.2); tube(g, cv, "Jirim masuk dan keluar"); ride.push(riders(g, cv, 5, { pal: 'blue', r: 0.15, name: "Jirim" })); }
      else { const cv = inside(1.3); tube(g, cv, "Jirim berkitar di dalam", { closed: true }); ride.push(riders(g, cv, 4, { pal: 'blue', r: 0.15, name: "Jirim, berkitar di dalam", closed: true })); }
      labels.push(mark(kd.name.replace(' system', ''), () => V(cx, 4.1, 0), 'mark'));
      ups.push(s => { const u = M.U(s, 'kinds'); ride.forEach(f => f(frac1(u * 3))); });
    });
  }

  // ---------- 1.2 storages and flows: a lake's water budget ----------
  {
    const x0 = ST.flows, L = M.LAKE, base = 0.6, Hmax = 3.2;
    const lk = asm('lake', root, { title: "Tasik: satu simpanan", sub: `kira-kira ${M.k(L.V)} ribu m³ air` });
    walls(lk, 6, Hmax, 3, V(x0, base + Hmax / 2, 0), "Lembangan tasik", 0.06);
    part(lk, box(7, 0.3, 3.6, 0.04), { pal: 'base', tone: 'lo', pos: [x0, base - 0.15, 0], name: "Dasar tasik" });
    const water = mover(lk, new THREE.BoxGeometry(1, 1, 1), { pal: 'blue', tone: 'mid', name: "Air yang disimpan", mat: ghost('blue', 0.55) });
    const level = s => 1.9 + 0.9 * (M.storeAt(M.U(s, 'flows')) - L.V) / L.swing;
    const rv = asm('river', root, { title: "Sungai masuk: satu pemindahan", sub: `${L.river} ribu m³ sehari; air bergerak tetapi kekal cecair` });
    const cIn = path([V(x0 - 7, 3.4, 0), V(x0 - 4.8, 3.2, 0), V(x0 - 3.2, 2.4, 0), V(x0 - 2.2, 1.8, 0)]);
    tube(rv, cIn, "Alur sungai", { r: 0.18, pal: 'base', tone: 'mid' });
    const inR = riders(rv, cIn, 6, { pal: 'blue', name: "Air sungai" });
    const ou = asm('outflow', root, { title: "Aliran keluar: satu pemindahan", sub: `${L.outflow} ribu m³ sehari keluar melalui sungai saluran keluar` });
    const cOut = path([V(x0 + 2.2, 1.2, 0), V(x0 + 3.4, 1.0, 0), V(x0 + 5, 0.7, 0), V(x0 + 7, 0.6, 0)]);
    tube(ou, cOut, "Sungai keluar", { r: 0.18, pal: 'base', tone: 'mid' });
    const outR = riders(ou, cOut, 5, { pal: 'blue', name: "Air yang mengalir keluar" });
    const rn = asm('rain', root, { title: "Hujan: satu input", sub: `${L.rain} ribu m³ sehari secara purata, lebih banyak pada musim hujan` });
    const cloud = [[-1.2, 0], [0, 0.3], [1.1, 0.05], [0.4, -0.1]].map(([dx, dy]) => { const m = part(rn, SPH, { pal: 'paper', tone: 'mid', pos: [x0 - 1 + dx, 6.6 + dy, 0], name: "Awan" }); m.scale.set(0.9, 0.55, 0.7); return m; });
    const drops = Array.from({ length: 10 }, (_, i) => mover(rn, new THREE.SphereGeometry(0.07, 8, 6), { pal: 'blue', tone: 'hi', name: "Hujan" }));
    const ev = asm('evap', root, { title: "Penyejatan: satu transformasi", sub: `${L.evap} ribu m³ sehari bertukar daripada cecair kepada wap dan keluar sebagai gas` });
    const vap = Array.from({ length: 8 }, () => mover(ev, SPH, { pal: 'red', tone: 'hi', name: "Wap air" }));
    labels.push(mark(`sungai masuk ${L.river}`, () => V(x0 - 6, 4.1, 0), "vec blue"), mark(`outflow ${L.outflow}`, () => V(x0 + 5.6, 1.5, 0), "vec blue"),
      mark(`evaporation ${L.evap}`, () => V(x0 + 2.4, 6.4, 0), "vec red"), live(() => V(x0 - 1, 7.5, 0), () => `rain ${M.f(M.rainAt(M.U(now, 'flows')), 1)}`, "vec blue"),
      live(() => V(x0 - 3.9, 0.2, 1.6), () => `${M.k(M.storeAt(M.U(now, 'flows')))} ribu m³`, 'tick'));
    ups.push(s => {
      const u = M.U(s, 'flows'), h = level(s);
      water.scale.set(5.9, h, 2.9); water.position.set(x0, base + h / 2, 0);
      inR(frac1(u * 4)); outR(frac1(u * 4));
      const r = M.rainAt(u) / (L.rain + L.amp);
      drops.forEach((m, i) => { const v = frac1(u * 6 + i * 0.37), y = 6.2 - v * (6.2 - base - h); m.position.set(x0 - 2.6 + (i * 0.63) % 3.2, y, ((i * 0.41) % 1.6) - 0.8); m.visible = i < Math.round(10 * r); });
      vap.forEach((m, i) => { const v = frac1(u * 4 + i / 8); m.position.set(x0 + 0.6 + (i % 4) * 0.5 + 0.3 * Math.sin(TAU * v), base + h + v * 3.6, (i % 3 - 1) * 0.6); m.scale.setScalar(0.11 * ends(v)); });
    });
  }

  // ---------- 1.2 feedback: a ball in a bowl (negative) and a ball on a hill (positive) ----------
  {
    const x0 = ST.feedback, a = 0.32, xb = x0 - 3.6, xh = x0 + 3.6, R = 0.34;
    const bowlPts = [], hillPts = [];
    for (let i = 0; i <= 40; i++) { const x = -2.6 + 5.2 * i / 40; bowlPts.push([x, 0.6 + a * x * x]); hillPts.push([x, 2.8 - a * x * x]); }
    const bw = asm('bowl', root, { title: "Suap balik negatif", sub: "perubahan mencetuskan tindak balas yang membatalkannya: sistem kembali ke titik tetapannya (stabil)" });
    part(bw, profile([[-2.6, 0], ...bowlPts, [2.6, 0]], 1.4), { pal: 'paper', tone: 'mid', pos: [xb, 0, 0], name: "Sebuah lembah" });
    const bball = mover(bw, SPH, { pal: 'blue', tone: 'hi', name: "Sistem" }); bball.scale.setScalar(R);
    const hl = asm('hill', root, { title: "Suap balik positif", sub: "perubahan mencetuskan tindak balas yang menambah kepadanya: sistem lari daripada keadaan asalnya (tidak stabil)" });
    part(hl, profile([[-2.6, 0], ...hillPts, [2.6, 0]], 1.4), { pal: 'paper', tone: 'mid', pos: [xh, 0, 0], name: "Sebuah puncak bukit" });
    const hball = mover(hl, SPH, { pal: 'red', tone: 'hi', name: "Sistem" }); hball.scale.setScalar(R);
    const series = (g, n) => M.loopSeries(g).slice(0, n + 1).map(v => `${v < 0 ? '−' : ''}${+Math.abs(v).toFixed(2)}`).join(' → ');
    labels.push(live(() => V(xb, 4.4, 0), () => series(M.LOOP.neg, M.loopAt(M.U(now, 'feedback'))), "vec blue"),
      live(() => V(xh, 4.4, 0), () => series(M.LOOP.pos, M.loopAt(M.U(now, 'feedback'))), "vec red"),
      mark("negatif: kembali ke titik set", () => V(xb, -0.5, 1), 'tick'), mark("positif: menjauh, semakin pantas", () => V(xh, -0.5, 1), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'feedback'), x1 = M.bowlX(u), x2 = Math.min(M.hillX(u), 2.5);
      const n1 = V(-2 * a * x1, 1, 0).normalize(), n2 = V(2 * a * x2, 1, 0).normalize();
      bball.position.set(xb + x1, 0.6 + a * x1 * x1, 0).addScaledVector(n1, R);
      hball.position.set(xh + x2, 2.8 - a * x2 * x2, 0).addScaledVector(n2, R);
      hball.scale.setScalar(R * Math.min(1, (1 - u) * 12));
    });
  }

  // ---------- 1.2 tipping points: a lake with two stable states ----------
  {
    const x0 = ST.tip, B = graphBoard(root, { at: [x0 - 1.8, 1.8, 0], x: [-1.8, 1.8], y: [-1, 2.2], unit: [2, 1.4], grid: [0, 0], ticks: [10, 10], axes: false });
    const lg = asm('landscape', root, { title: "Landskap kestabilan", sub: "setiap lembah ialah keadaan stabil; bola di dasar kekal di sana. Beban mencondongkan tanah." });
    const lc = liveCurve(B, lg, { r: 0.05, pal: 'ink', name: "Landskap" });
    const bl = asm('ball', root, { title: "Keadaan tasik", sub: "jernih dalam lembah kiri, keruh dalam lembah kanan" });
    const ball = mover(bl, SPH, { pal: 'red', tone: 'hi', name: "Keadaan tasik" }); ball.scale.setScalar(0.24);
    const pd = asm('pond', root, { title: "Tasik", sub: "air jernih dengan tumbuhan berakar, atau hijau dan keruh dengan alga" });
    const xp = x0 + 4.4;
    const clear = mover(pd, cyl(1.6, 0.2, 40), { pal: 'blue', tone: 'mid', name: "Air jernih" }), murky = mover(pd, cyl(1.6, 0.2, 40), { pal: 'dark', tone: 'mid', name: "Air keruh, pekat dengan alga" });
    clear.position.set(xp, 1.2, 0); murky.position.set(xp, 1.2, 0);
    part(pd, cyl(1.8, 0.16, 40), { pal: 'base', tone: 'lo', pos: [xp, 1.02, 0], name: "Pantai" });
    const plants = [0, 1, 2, 3].map(i => part(pd, cyl(0.04, 0.8, 6), { pal: 'dark', tone: 'mid', pos: [xp - 0.7 + i * 0.45, 1.6, 0.6 - (i % 2) * 0.8], name: "Tumbuhan berakar" }));
    const ld = asm('load', root, { title: "Beban nutrien", sub: `tasik berbalik menjadi keruh pada ${M.r0(M.TIP.up)}, tetapi hanya berbalik semula di bawah ${M.r0(M.TIP.down)}` });
    const X = L => x0 - 5.4 + 7.2 * L / 100, yL = -0.5;
    part(ld, box(7.4, 0.12, 0.5, 0.03), { pal: 'base', tone: 'mid', pos: [x0 - 1.8, yL, 0], name: "Skala beban, 0 hingga 100" });
    for (const L of [M.TIP.down, M.TIP.up]) part(ld, box(0.06, 0.5, 0.55), { pal: 'ink', tone: 'mid', pos: [X(L), yL + 0.2, 0], name: "Titik tolak" });
    const slider = mover(ld, box(0.3, 0.42, 0.6, 0.05), { pal: 'red', tone: 'hi', name: "Beban sekarang" });
    labels.push(mark('clear', () => B.P(-1, -0.95, 0.2), 'tick'), mark('turbid', () => B.P(1, -0.95, 0.2), 'tick'),
      mark("titik tolak", () => V(x0 - 1.8, yL - 0.55, 0.3), 'tick'),
      live(() => V(X(M.loadOf(M.pAt(M.U(now, 'tip')))), yL + 0.65, 0.3), () => `load ${M.r0(M.loadOf(M.pAt(M.U(now, 'tip'))))}`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'tip'), b = M.ballAt(u);
      lc.set(x => M.land(x, b.p), -1.8, 1.8);
      ball.position.copy(B.P(b.x, M.land(b.x, b.p), 0.1)).add(V(0, 0.3, 0));
      clear.visible = !b.turbid; murky.visible = b.turbid;
      plants.forEach(m => { m.visible = !b.turbid; });
      slider.position.set(X(M.loadOf(b.p)), yL + 0.12, 0);
    });
  }

  // ---------- 1.2 models: a logistic model against counts ----------
  {
    const x0 = ST.models, D = M.DEER, B = graphBoard(root, { at: [x0 - 2.4, 0.4, 0], x: [0, 16], y: [0, 600], unit: [0.5, 0.009], grid: [2, 100], ticks: [4, 100] });
    const mg = asm('deermodel', root, { title: "Model", sub: `pertumbuhan logistik: r = ${D.r} setahun ke arah K = ${D.K} rusa` });
    curve(B, mg, M.logistic, 0, 16, { pal: 'red', tone: 'mid', r: 0.04, name: "Ramalan model" });
    const cur = mover(mg, SPH, { pal: 'red', tone: 'hi', name: "Model sekarang" }); cur.scale.setScalar(0.14);
    const cg = asm('counts', root, { title: "Kiraan", sub: "bilangan sebenar bertaburan di sekitar model: tiada model ialah sistem itu sendiri" });
    const dots = M.COUNTS.map(([t, n]) => { const m = mover(cg, SPH, { pal: 'blue', tone: 'hi', name: `Bilangan pada tahun ${t}` }); m.scale.setScalar(0.11); m.position.copy(B.P(t, n, 0.08)); return m; });
    // the model as a box diagram: births in, deaths out, one storage
    const bx = asm('boxmodel', root, { title: "Sistem sebagai rajah", sub: "simpanan rusa dengan input (kelahiran) dan output (kematian): sistem yang sama, sebagai kotak dan anak panah" });
    const xs = x0 - 6.2;
    part(bx, box(2, 1.4, 1, 0.06), { pal: 'paper', tone: 'mid', pos: [xs, 3.2, 0], name: "Rusa (simpanan)" });
    const aIn = arrow(bx, 'dark', { name: "Kelahiran (input)" }), aOut = arrow(bx, 'dark', { name: "Kematian (output)" });
    setArrow(aIn, V(xs, 5.6, 0), V(0, -1.5, 0)); setArrow(aOut, V(xs, 2.4, 0), V(0, -1.5, 0));
    labels.push(...B.tickLabels({ xName: 'year', yName: 'deer' }), mark('deer', () => V(xs, 3.2, 0.7), 'tick'), mark('births', () => V(xs + 0.9, 5.2, 0), 'tick'), mark('deaths', () => V(xs + 0.9, 1.4, 0), 'tick'),
      live(() => B.P(M.yearAt(M.U(now, 'models')), M.logistic(M.yearAt(M.U(now, 'models'))), 0.1).add(V(0.2, 0.5, 0)), () => `model ${M.r0(M.logistic(M.yearAt(M.U(now, 'models'))))}`, "vec red"));
    ups.push(s => {
      const t = M.yearAt(M.U(s, 'models'));
      cur.position.copy(B.P(t, M.logistic(t), 0.1));
      dots.forEach((m, i) => { m.visible = i <= t + 1e-6; });
    });
  }

  // ---------- 1.3 natural capital and income: a forest harvested at, and above, its growth ----------
  {
    const x0 = ST.capital, F = M.FOREST, n = Math.round(F.S0 / F.per), cols = 8;
    const plot = (cx, key, title, sub, h) => {
      const g = asm(key, root, { title, sub });
      part(g, box(5.4, 0.2, 3.6, 0.04), { pal: 'base', tone: 'lo', pos: [cx, 0.1, 0], name: "Lantai hutan" });
      const trees = [], stumps = [];
      for (let i = 0; i < n; i++) {
        const at = V(cx - 2.3 + (i % cols) * 0.66, 0.2, -1.3 + Math.floor(i / cols) * 0.65);
        trees.push(tree(g, at, "Kayu balak berdiri (modal semula jadi)", 0.78));
        const st = mover(g, cyl(0.1, 0.16, 10), { pal: 'red', tone: 'hi', name: "Ditebang melebihi pendapatan" }); st.position.set(at.x, 0.28, at.z); st.visible = false; stumps.push(st);
      }
      ups.push(s => {
        const t = M.forestYear(M.U(s, 'capital')), left = Math.round(Math.min(M.stockAt(h, t), F.S0) / F.per);
        trees.forEach((tr, i) => { const on = i < left; tr.forEach(m => { m.visible = on; }); stumps[i].visible = !on; });
      });
      labels.push(live(() => V(cx, 2.4, 0), () => `${M.k(M.stockAt(h, M.forestYear(M.U(now, 'capital'))))} m³`, h > F.income ? "vec red" : "vec blue"),
        mark(`tuaian ${h} m³ setahun`, () => V(cx, -0.5, 1.9), 'tick'));
    };
    plot(x0 - 3.2, 'kept', `Tuaian ${F.low} m³ setahun`, `sama dengan pendapatan semula jadi (pertumbuhan ${F.g * 100}% bagi ${M.k(F.S0)} m³): modal kekal`, F.low);
    plot(x0 + 3.2, 'over', `Tuaian ${F.high} m³ setahun`, `lebih daripada pendapatan: modal itu sendiri dibelanjakan, ${M.k(F.end)} m³ tinggal selepas ${F.years} tahun`, F.high);
  }

  // ---------- 1.3 three pillars, and the seventeen goals ----------
  {
    const x0 = ST.pillars, H = 3, xs = [-2.4, 0, 2.4];
    const keys = ['penv', 'psoc', 'pecon'], cols = M.PILLARS.map(([n, d], i) => {
      const g = asm(keys[i], root, { title: `Tonggak ${n}`, sub: d });
      part(g, box(1.4, 0.3, 1.4, 0.04), { pal: 'base', tone: 'mid', pos: [x0 + xs[i], 0.15, 0], name: "Bes" });
      const c = mover(g, cyl(0.42, 1, 24), { pal: i === 0 ? 'red' : 'paper', tone: 'mid', name: `tonggak ${n[0].toUpperCase() + n.slice(1)}` });
      labels.push(mark(n, () => V(x0 + xs[i], -0.4, 1), 'tick'));
      return c;
    });
    const rf = asm('roof', root, { title: "Kemampanan", sub: "disokong oleh ketiga-tiganya; lemahkan satu dan ia condong" });
    const roof = mover(rf, box(6.6, 0.32, 1.8, 0.05), { pal: 'dark', tone: 'mid', name: "Pembangunan mampan" });
    const sg = asm('sdgs', root, { title: "Matlamat Pembangunan Mampan", sub: "17 matlamat dan 169 sasaran dipersetujui oleh PBB pada 2015, untuk 2030" });
    const tiles = M.SDGS.map((n, i) => mover(sg, box(0.36, 0.36, 0.1, 0.03), { pal: 'paper', tone: 'mid', name: `Matlamat ${i + 1}: ${n}` }));
    const lit = mover(sg, box(0.4, 0.4, 0.12, 0.03), { pal: 'red', tone: 'hi', name: "Matlamat" });
    labels.push(live(() => V(x0, -1.9, 0.5), () => { const i = M.sdgAt(M.U(now, 'pillars')); return `Matlamat ${i + 1}: ${M.SDGS[i]}`; }, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'pillars'), he = H * M.pillarAt(u), hs = [he, H, H];
      cols.forEach((c, i) => { c.scale.set(1, hs[i], 1); c.position.set(x0 + xs[i], 0.3 + hs[i] / 2, 0); });
      const ang = Math.atan2(H - he, 4.8);
      roof.rotation.z = ang; roof.position.set(x0, 0.3 + H + 0.16 - Math.tan(ang) * 2.4, 0);
      tiles.forEach((t, i) => t.position.set(x0 - 4.0 + i * 0.5, -1.2, 0.4));
      const k = M.sdgAt(u); lit.position.set(x0 - 4.0 + k * 0.5, -1.0, 0.5);
    });
  }

  // ---------- 1.3 ecological footprint against biocapacity ----------
  {
    const x0 = ST.footprint, S = 0.75, L = M.LAND, w = 1.6;
    const fg = asm('foot', root, { title: "Jejak ekologi", sub: `${M.f(L.per, 1)} gha seorang: keluasan yang diperlukan untuk membekalkan apa yang digunakan setiap orang dan menyerap sisanya` });
    let y = 0.2;
    const blocks = L.parts.map(([n, v], i) => { const m = mover(fg, box(w, 1, w, 0.03), { pal: i === 0 ? 'red' : ['paper', 'base'][i % 2], tone: 'mid', name: `${n[0].toUpperCase() + n.slice(1)}: ${M.f(v, 1)} gha` }); const y0 = y; y += v * S; return [m, y0, v]; });
    const bg = asm('biocap', root, { title: "Biokapasiti", sub: `${M.f(L.bio, 1)} gha seorang: apa yang boleh diperbaharui oleh tanah dan air negara` });
    const bio = part(bg, box(w, L.bio * S, w, 0.03), { pal: 'blue', tone: 'mid', pos: [x0 + 0.2, 0.2 + L.bio * S / 2, 0], name: "Biokapasiti" });
    part(fg, box(6.4, 0.2, 2.4, 0.04), { pal: 'base', tone: 'lo', pos: [x0 - 0.8, 0.1, 0], name: "Tanah" });
    const eg = asm('earths', root, { title: "Bumi yang diperlukan", sub: `jika semua orang hidup seperti ini, ${M.f(L.earths, 2)} Bumi; dunia secara keseluruhan menggunakan ${M.f(M.WORLD.earths, 1)}` });
    const ne = Math.floor(L.earths);
    for (let i = 0; i <= ne; i++) {
      const share = i < ne ? 1 : L.earths - ne;
      part(eg, new THREE.SphereGeometry(0.62 * Math.cbrt(share), 24, 16), { pal: 'paper', tone: 'mid', pos: [x0 + 3.2 + (i % 2) * 1.4, 1 + Math.floor(i / 2) * 1.4, 0], name: i < ne ? "Satu Bumi" : `Satu pertiga Bumi` });
    }
    labels.push(...L.parts.filter(([, v]) => v >= 1).map(([n, v], i) => mark(`${n} ${M.f(v, 1)}`, () => V(x0 - 3.7, blocks[i][1] + v * S / 2, 0), i === 0 ? "vec red" : 'tick')),
      mark(`selebihnya ${M.f(L.parts.filter(([, v]) => v < 1).reduce((a, [, v]) => a + v, 0), 1)}`, () => V(x0 - 3.7, 0.2 + (L.per + 4.2) / 2 * S, 0), 'tick'),
      mark(`${M.f(L.earths, 2)} Bumi`, () => V(x0 + 3.9, 3.3, 0), 'mark'), mark(`biocapacity ${M.f(L.bio, 1)}`, () => V(x0 + 0.2, 0.2 + L.bio * S + 0.4, 0), "vec blue"),
      mark(`defisit ${M.f(L.deficit, 1)} gha seorang`, () => V(x0 - 0.8, 0.2 + L.per * S + 0.55, 0), 'mark'));
    ups.push(s => {
      const k = M.stackAt(M.U(s, 'footprint'));
      blocks.forEach(([m, y0, v], i) => { const t = Math.min(Math.max(k - i, 0), 1); m.visible = t > 0.01; m.scale.set(1, Math.max(v * S * t, 0.001), 1); m.position.set(x0 - 1.8, y0 + v * S * t / 2, 0); });
    });
    void bio;
  }

  // ---------- 1.3 planetary boundaries ----------
  {
    const x0 = ST.bounds, R = 1.5, n = M.BOUNDS.length, gap = 0.05, c = V(x0, 4.2, 0);
    const bg = asm('bounds', root, { title: "Sembilan sempadan planet", sub: `${M.CROSSED} daripada sembilan dilepasi dalam penilaian 2023 (dilukis secara skema)` });
    const sg = asm('safe', root, { title: "Ruang operasi yang selamat", sub: "di dalam sempadan: keadaan 10,000 tahun lalu, apabila masyarakat berkembang" });
    const disc = part(sg, cyl(R, 0.06, 64), { pal: 'base', tone: 'mid', pos: c.toArray(), rot: [Math.PI / 2, 0, 0], name: "Ruang operasi yang selamat" });
    part(sg, new THREE.TorusGeometry(R, 0.045, 8, 96), { pal: 'ink', tone: 'mid', pos: [c.x, c.y, 0.1], name: "Sempadan" });
    const wedges = M.BOUNDS.map(([name, v], i) => {
      const a0 = Math.PI / 2 - (i + 1) * TAU / n + gap, len = TAU / n - 2 * gap;
      const m = mover(bg, new THREE.CylinderGeometry(1, 1, 0.12, 16, 1, false, a0 + Math.PI / 2, len).rotateX(Math.PI / 2), { pal: v > 1 ? 'red' : 'paper', tone: 'mid', name });
      return [m, v, (a0 + len / 2)];
    });
    // CylinderGeometry measures its angle from +z toward +x; turned into the xy plane, angle θ there points along (sin θ, cos θ)
    labels.push(...wedges.map(([, v, a], i) => { const th = a + Math.PI / 2; return mark(M.BOUNDS[i][0], () => c.clone().add(V(Math.sin(th), -Math.cos(th), 0).multiplyScalar(R * Math.max(v, 1) + 0.9)), v > 1 ? "vec red" : 'tick'); }));
    void disc;
    ups.push(s => {
      const u = M.U(s, 'bounds'), g = 1, lit = M.boundAt(u);
      wedges.forEach(([m, v], i) => { const r = R * v * g; m.scale.set(r, r, 1); m.position.set(c.x, c.y, i === lit ? 0.35 : 0.12); });
    });
  }

  // ---------- 1.3 doughnut economics ----------
  {
    const x0 = ST.doughnut, c = V(x0, 4.4, 0), Ri = 2.0, Ro = 3.3, ns = M.SOCIAL.length, ne = M.ECOLOGICAL.length;
    const sp = asm('space', root, { title: "Ruang yang selamat dan adil", sub: "di antara dua gelang: setiap keperluan dipenuhi, tiada had dilepasi" });
    part(sp, ring(Ri, Ro, 0.14), { pal: 'base', tone: 'mid', pos: c.toArray(), name: "Ruang yang selamat dan adil untuk manusia" });
    const fd = asm('foundation', root, { title: "Asas sosial", sub: "12 keperluan yang tiada sesiapa patut kekurangan: makanan, kesihatan, pendidikan, air, tenaga, suara …" });
    part(fd, new THREE.TorusGeometry(Ri, 0.06, 8, 96), { pal: 'ink', tone: 'mid', pos: [c.x, c.y, 0.1], name: "Asas sosial" });
    const cl = asm('ceiling', root, { title: "Siling ekologi", sub: "sembilan sempadan planet, sebagai had luar" });
    part(cl, new THREE.TorusGeometry(Ro, 0.06, 8, 96), { pal: 'ink', tone: 'mid', pos: [c.x, c.y, 0.1], name: "Siling ekologi" });
    const sh = asm('short', root, { title: "Kekurangan", sub: "keperluan yang belum dipenuhi untuk semua orang: di dalam asas" });
    const ov = asm('overshoot', root, { title: "Pelampauan", sub: "had yang sudah dilepasi: melepasi siling" });
    const wedge = [];
    M.SOCIAL.forEach((n, i) => { const a0 = Math.PI / 2 - (i + 1) * TAU / ns + 0.03, a1 = a0 + TAU / ns - 0.06; const m = mover(sh, sector(Ri * (1 - M.SHORT[i]), Ri - 0.02, a0, a1, 0.18), { pal: 'blue', tone: 'mid', name: `Kekurangan: ${n}` }); wedge.push([m, n, (a0 + a1) / 2, Ri * (1 - M.SHORT[i]) - 0.45]); });
    M.ECOLOGICAL.forEach((n, i) => { const a0 = Math.PI / 2 - (i + 1) * TAU / ne + 0.03, a1 = a0 + TAU / ne - 0.06, o = M.OVER[i]; const m = mover(ov, sector(Ro + 0.02, Ro + 0.02 + Math.max(o, 0.02) * 1.3, a0, a1, 0.18), { pal: o > 0 ? 'red' : 'paper', tone: 'mid', name: `Lebihan: ${n}` }); wedge.push([m, n, (a0 + a1) / 2, Ro + 0.02 + o * 1.3 + 0.55]); });
    labels.push(mark("asas sosial", () => c.clone().add(V(0, 0.25, 0.3)), 'tick'), mark("ruang yang selamat dan adil", () => c.clone().add(V(0, -(Ri + Ro) / 2, 0.3)), 'tick'),
      live(() => { const [, , a, r] = wedge[M.ringAt(M.U(now, 'doughnut'))]; return c.clone().add(V(Math.cos(a) * r, Math.sin(a) * r, 0.4)); }, () => wedge[M.ringAt(M.U(now, 'doughnut'))][1], "vec red"));
    ups.push(s => {
      const u = M.U(s, 'doughnut'), lit = M.ringAt(u), g = 0.4 + 0.6 * M.growAt(u);
      wedge.forEach(([m], i) => { m.position.set(c.x, c.y, i === lit ? 0.3 : 0.02); m.scale.set(1, 1, i === lit ? 1.6 : g); });
    });
  }

  return { labels, update: s => { now = s; for (const f of ups) f(s); } };
}

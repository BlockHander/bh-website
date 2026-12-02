// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Paper solids: two
// ramps side by side with a ball and a cup on each, two balls colliding, a battery-and-bulb circuit with a switch, a
// solar panel turning a fan, and bars of where the country's energy comes from.
// Colour code: red for the energy the page is about (the faster ball, the moving ball's energy, the current, the
// spinning fan, renewable energy); blue for the second thing (the slower ball, the ball that is hit, the panel).
import * as THREE from 'three';
import '../engine/colors.js';   // sets PALETTE.glow before shadeMat('glow')
import { part, box, cyl, arrow, setArrow, xAxis, shadeMat } from '../engine/parts.js';
import { V, mark, mover, ends, ground, ball, slab, tube, path, bar, setBar } from '../sci.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { ramp: 0, crash: 30, circuit: 60, device: 90, sources: 120 };
const GLOW = shadeMat('glow'), WIRE = shadeMat('paper');

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- opener and 4.1: two ramps, let go from 10 cm and from 30 cm ----------
  {
    const x0 = ST.ramp - 3, W = 1.6;
    const fl = asm('floor1', root, { title: "Lantai", sub: "datar, sehingga gelas-gelas bisa bergeser di atasnya" });
    ground(fl, x0 + 4, 16, 6.4, { name: "Lantai" });
    const lanes = [[M.HIGH, -1.6, 'red', 'high1', "Dilepas dari tempat tinggi", 'cupHigh1'], [M.LOW, 1.6, 'blue', 'low1', "Dilepas dari tempat rendah", 'cupLow1']].map(([[cm, slid], z, pal, key, title, ck]) => {
      const h = cm / 10, d = slid / 5;
      const g = asm(key, root, { title, sub: `${cm} cm di atas papan miring` });
      part(g, slab([[0, 0], [M.RUN_X, 0], [0, h]], W), { pal: 'paper', tone: 'mid', pos: [x0 - M.RUN_X, 0, z], name: "Bidang miring" });
      const b = mover(g, ball, { pal, tone: 'hi', name: "Bola" });
      const sp = arrow(g, pal, { r: 0.05, head: 0.26, headR: 0.12, name: "Laju" });
      const cg = asm(ck, root, { title: "Sebuah gelas kertas", sub: `bergeser ${slid} cm ketika ditabrak bola` });
      const cup = mover(cg, cyl(0.42, 0.9, 24, 0.32), { pal: 'paper', tone: 'mid', name: "Cangkir" });
      return { h, d, z, b, sp, cup, cm, slid };
    });
    // the ramp's slab is drawn in the x-y plane from its foot's corner: place each so its foot sits at x0
    ups.push(c => { const k = ends(M.U(c), 0.04);
      for (const L of lanes) {
        const p = M.lane(c, L.h, L.d), ang = Math.atan2(L.h, M.RUN_X);
        const onRamp = p.y > 0.001;
        L.b.position.set(x0 - M.RUN_X + p.x + (onRamp ? M.R * Math.sin(ang) : 0), p.y + M.R * (onRamp ? Math.cos(ang) : 1), L.z); L.b.scale.setScalar(M.R * k + 0.001);
        L.cup.position.set(x0 + M.FLAT + 0.42 + p.cup, 0.45, L.z);
        const dir = onRamp ? V(Math.cos(ang), -Math.sin(ang), 0) : V(1, 0, 0);
        setArrow(L.sp, L.b.position.clone().add(V(0, 0.7, 0)), dir.multiplyScalar(0.35 * p.v), p.v > 0.2 ? k : 0);
      }
    });
    labels.push(...lanes.map(L => mark(`${L.cm} cm`, () => V(x0 - M.RUN_X - 0.4, L.h + 0.3, L.z), L.z < 0 ? "vec red" : "vec blue")),
      ...lanes.map(L => mark(`bergeser ${L.slid} cm`, () => M.lane(now, L.h, L.d).cup > L.d * 0.98 ? V(x0 + M.FLAT + 0.42 + L.d, 1.3, L.z) : null, 'tick')));
  }

  // ---------- 4.2 a collision: the rolling ball stops, the still ball rolls on, and a little becomes sound ----------
  {
    const x0 = ST.crash - 2;
    const fl = asm('floor2', root, { title: "Lantai licin", sub: "bola-bola menggelinding lurus" });
    part(fl, box(16, 0.2, 7, 0.02), { pal: 'base', tone: 'lo', pos: [x0 + 1, -0.1, -1.5], name: "Lantai" });
    const ag = asm('ballA2', root, { title: "Bola yang menggelinding", sub: "punya energi gerak" });
    const a = mover(ag, ball, { pal: 'red', tone: 'hi', name: "Bola menggelinding" });
    const bg = asm('ballB2', root, { title: "Bola yang ditabrak", sub: "diam, sampai energinya tiba" });
    const b = mover(bg, ball, { pal: 'blue', tone: 'hi', name: "Bola yang ditabrak" });
    const sg = asm('sound2', root, { title: "Bunyi tak", sub: "sebagian energi menjadi bunyi dan sedikit panas" });
    const rings = [0, 1, 2].map(i => { const m = mover(sg, new THREE.TorusGeometry(1, 0.03, 8, 48), { pal: 'dark', tone: 'mid', name: "Bunyi" }); m.rotation.y = Math.PI / 2; return m; });
    const eg = asm('bars2', root, { title: "Energi, satuan rekaan", sub: "sebelum tabrakan dan sesudahnya" });
    const bx = x0 - 1, bz = -3.6, bs = [bar(eg, bx, { pal: 'red', name: "Energi bola yang menggelinding", w: 0.7, z: bz }), bar(eg, bx + 1.4, { pal: 'blue', name: "Energi bola yang ditabrak", w: 0.7, z: bz }), bar(eg, bx + 2.8, { pal: 'dark', name: "Bunyi dan panas", w: 0.7, z: bz })];
    const S = 0.3;   // world units of bar per energy unit
    ups.push(c => { const p = M.crash(c), u = M.U(c), k = ends(u, 0.04);
      a.position.set(x0 + p.a - 0.6, 0.3, 0); a.scale.setScalar(0.3 * k + 0.001);
      b.position.set(x0 + p.b, 0.3, 0); b.scale.setScalar(0.3 * k + 0.001);
      rings.forEach((r, i) => { const t = p.since - i * 0.25; r.visible = t > 0 && t < 1.2; r.position.set(x0 - 0.3, 0.3, 0); r.scale.setScalar(0.3 + 1.2 * Math.max(t, 0)); });
      M.bars2(c).forEach((e, i) => setBar(bs[i], e * S * k));
    });
    labels.push(mark('clack', () => M.crash(now).since > 0 && M.crash(now).since < 1.2 ? V(x0 - 0.3, 1.7, 0) : null, 'vec'),
      mark("bola yang menggelinding", () => V(bx - 0.4, -0.3, bz + 0.6), 'tick'), mark("bola yang ditabrak", () => V(bx + 1.4, -0.7, bz + 0.6), 'tick'), mark("bunyi, panas", () => V(bx + 3.2, -0.3, bz + 0.6), 'tick'));
  }

  // ---------- 4.3 a circuit: battery, wires, switch and bulb in a loop ----------
  {
    const x0 = ST.circuit, y = 0.15, A = [x0 - 3, y, 1.6], B = [x0 + 3, y, 1.6], C = [x0 + 3, y, -1.6], D = [x0 - 3, y, -1.6];
    const tb = asm('board3', root, { title: "Papan", sub: "menahan rangkaian tetap datar" });
    part(tb, box(8, 0.2, 5, 0.02), { pal: 'base', tone: 'lo', pos: [x0, -0.1, 0], name: "Papan" });
    const bt = asm('battery3', root, { title: "Baterai", sub: "menyimpan energi dan mendorong arus mengelilingi lingkaran" });
    part(bt, xAxis(cyl(0.45, 2.2, 28)), { pal: 'paper', tone: 'mid', pos: [x0, 0.5, 1.6], name: "Baterai" });
    part(bt, xAxis(cyl(0.15, 0.2, 16)), { pal: 'ink', tone: 'mid', pos: [x0 + 1.2, 0.5, 1.6], name: "Kutub positif" });
    const wg = asm('wires3', root, { title: "Kabel-kabel", sub: "jalur bagi arus: baterai, saklar, lampu, lalu kembali" });
    const loop = [V(x0 - 1.1, y, 1.6), V(...A), V(...D), V(x0 - 1.2, y, -1.6), V(x0 + 0.6, y, -1.6), V(...C), V(...B), V(x0 + 1.3, y, 1.6)];
    tube(wg, [V(x0 + 1.3, y, 1.6), V(...B), V(...C), V(x0 + 0.6, y, -1.6)], { r: 0.05, pal: 'dark', tone: 'mid', name: "Kawat" });
    tube(wg, [V(x0 - 1.2, y, -1.6), V(...D), V(...A), V(x0 - 1.1, y, 1.6)], { r: 0.05, pal: 'dark', tone: 'mid', name: "Kawat" });
    const sw = asm('switch3', root, { title: "Switch", sub: "tertutup, lingkarannya utuh; terbuka, lingkarannya terputus" });
    part(sw, box(0.3, 0.2, 0.3, 0.02), { pal: 'dark', tone: 'mid', pos: [x0 - 1.2, 0.1, -1.6], name: "Tiang saklar" });
    const lever = new THREE.Group(); lever.position.set(x0 - 1.2, 0.25, -1.6); sw.add(lever);
    part(lever, xAxis(cyl(0.05, 1.5, 10)), { pal: 'ink', tone: 'hi', pos: [0.75, 0, 0], name: "Tuas saklar" });
    const bl = asm('bulb3', root, { title: "Lampu", sub: "arus memanaskan kawat tipisnya sampai berpijar" });
    part(bl, cyl(0.3, 0.5, 20), { pal: 'dark', tone: 'mid', pos: [x0 + 1.4, 0.35, -1.6], name: "Dudukan lampu" });
    part(bl, ball, { pal: 'paper', tone: 'lo', pos: [x0 + 1.4, 1.2, -1.6], name: "Kaca", mat: shadeMat('paper', { opacity: 0.35 }) }).scale.setScalar(0.62);
    const fil = part(bl, cyl(0.04, 0.5, 8), { pal: 'paper', tone: 'hi', pos: [x0 + 1.4, 1.15, -1.6], rot: [0, 0, Math.PI / 2], name: "Filamen" });
    const lg = asm('light3', root, { title: "Cahaya dan panas", sub: "energi yang keluar dari lampu" });
    const rays = [...Array(6)].map(() => arrow(lg, 'red', { r: 0.03, head: 0.18, headR: 0.08, name: "Cahaya" }));
    const cg = asm('current3', root, { title: "Arusnya", sub: "bergerak melalui seluruh lingkaran sekaligus ketika tertutup" });
    const lp = path([...loop.slice(1, 7), V(...A)]), dots = [...Array(10)].map(() => mover(cg, ball, { pal: 'red', tone: 'hi', name: "Arus" }));
    ups.push(c => { const k = M.closed(c), on = M.isOn(c);
      lever.rotation.z = (1 - k) * 0.6;
      if (fil.material !== (on ? GLOW : WIRE)) fil.material = on ? GLOW : WIRE;
      rays.forEach((r, i) => { const a = i / 6 * Math.PI * 2, d = V(Math.cos(a), 0.6, Math.sin(a)).normalize(); setArrow(r, V(x0 + 1.4, 1.2, -1.6).addScaledVector(d, 0.8), d.multiplyScalar(0.9), on ? 1 : 0); });
      dots.forEach((m, i) => { lp.at(M.frac(M.LOOPS * c / M.RUN + i / 10), m.position); m.position.y += 0.12; m.scale.setScalar(on ? 0.11 : 0.001); });
    });
    labels.push(mark('battery', () => V(x0, 1.3, 1.6), 'mark'), mark('switch', () => V(x0 - 1.2, 0.9, -1.6), 'mark'), mark('bulb', () => V(x0 + 1.4, 2.2, -1.6), 'mark'),
      mark('closed', () => M.isOn(now) ? V(x0 - 0.5, 1.4, -1.6) : null, "vec red"), mark('open', () => M.closed(now) < 0.02 ? V(x0 - 0.5, 1.4, -1.6) : null, 'vec'));
  }

  // ---------- 4.4 a solar fan: light → electricity → motion ----------
  {
    const x0 = ST.device;
    const fl = asm('table4', root, { title: "Tabel", sub: "tempat kelas menguji kipasnya" });
    ground(fl, x0, 12, 4, { name: "Meja" });
    const sun = asm('sun4', root, { title: "Matahari", sub: "energi cahaya dari tempat yang jauh" });
    part(sun, ball, { pal: 'paper', tone: 'mid', pos: [x0 - 5, 5, 0], name: "Matahari" }).scale.setScalar(0.8);
    const lr = asm('rays4', root, { title: "Sinar matahari", sub: "membawa energi ke panel" });
    const sr = [0, 1, 2].map(i => arrow(lr, 'dark', { r: 0.03, head: 0.2, headR: 0.09, name: "Sinar matahari" }));
    const pn = asm('panel4', root, { title: "Panel surya", sub: "mengubah energi cahaya menjadi energi listrik" });
    const panel = part(pn, box(2.2, 0.08, 1.6, 0.02), { pal: 'blue', tone: 'mid', pos: [x0 - 2.5, 1.0, 0], rot: [0, 0, 0.5], name: "Panel surya" });
    part(pn, cyl(0.06, 1.0, 10), { pal: 'dark', tone: 'mid', pos: [x0 - 2.5, 0.5, 0], name: "Penyangga" });
    const wg = asm('wire4', root, { title: "Kawat", sub: "membawa arus listrik ke motor" });
    tube(wg, [V(x0 - 2, 0.6, 0.3), V(x0 - 1, 0.05, 0.6), V(x0 + 0.6, 0.05, 0.6), V(x0 + 1.2, 0.6, 0.3)], { r: 0.04, pal: 'dark', tone: 'mid', name: "Kawat" });
    const mo = asm('motor4', root, { title: "Motor", sub: "mengubah energi listrik menjadi gerak" });
    part(mo, box(0.9, 0.9, 0.9, 0.06), { pal: 'paper', tone: 'mid', pos: [x0 + 1.6, 1.0, 0], name: "Motor" });
    part(mo, box(0.3, 0.6, 0.3, 0.02), { pal: 'paper', tone: 'mid', pos: [x0 + 1.6, 0.3, 0], name: "Penyangga motor" });
    const fn = asm('fan4', root, { title: "Kipas", sub: "berputar: sekarang energinya adalah gerak" });
    const hub = new THREE.Group(); hub.position.set(x0 + 2.25, 1.0, 0); fn.add(hub);
    for (let i = 0; i < 3; i++) { const bl = part(hub, box(0.06, 1.1, 0.35, 0.02), { pal: 'red', tone: 'hi', pos: [0, 0.55, 0], name: "Bilah kipas" }); const p = new THREE.Group(); p.rotation.x = i * 2 * Math.PI / 3; hub.add(p); p.add(bl); }
    ups.push(c => { hub.rotation.x = 2 * Math.PI * M.SPINS * c / M.RUN;
      sr.forEach((a, i) => { const to = panel.position.clone().add(V(-0.5 + 0.5 * i, 0.3, 0)), from = V(x0 - 5, 5, 0), d = to.clone().sub(from); setArrow(a, from.addScaledVector(d, 0.25), d.multiplyScalar(0.7)); });
    });
    labels.push(mark('light', () => V(x0 - 4.3, 3.2, 0), 'tick'), mark('electrical', () => V(x0 - 0.2, 0.5, 0.9), 'tick'), mark('motion', () => V(x0 + 2.3, 2.5, 0), "vec red"));
  }

  // ---------- 4.5 where the country's energy comes from, 2023 ----------
  {
    const x0 = ST.sources - 4, Hs = 0.16;   // world units per percent
    const bd = asm('base5', root, { title: "Energi AS, 2023", sub: "bagian setiap sumber dari seluruh energi yang dipakai (EIA)" });
    part(bd, box(11, 0.15, 2.2, 0.02), { pal: 'base', tone: 'lo', pos: [x0 + 4, -0.075, 0], name: "Basa" });
    const bs = M.SOURCES.map((S, i) => { const g = asm(`${S.key}5`, root, { title: S.name[0].toUpperCase() + S.name.slice(1), sub: `${S.pct}%, ${S.kind}` });
      return { S, m: bar(g, x0 + 2 * i, { w: 1.2, d: 1.2, pal: S.kind === 'renewable' ? 'red' : S.key === 'nuclear' ? 'blue' : 'dark', name: S.name }) }; });
    ups.push(c => { const f = M.fill(c); for (const B of bs) setBar(B.m, B.S.pct * Hs * f); });
    labels.push(...bs.map(B => ({ cls: 'tick', html: `${B.S.name.split(' (')[0]} ${B.S.pct}%`, at: () => V(B.m.position.x, B.m.scale.y + 0.4, 0.7) })),
      mark('renewable', () => V(x0 + 8, 2.6, 0), "vec red"), mark('nonrenewable', () => V(x0 + 2, 7.2, 0), 'vec'));
  }

  return { labels, update: s => { now = s.c; for (const f of ups) f(s.c); } };
}

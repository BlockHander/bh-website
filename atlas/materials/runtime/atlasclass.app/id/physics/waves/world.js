// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Strings and waves
// are live tubes, graphs are graph paper from the kit, slits and screens are paper solids seen from above.
// Colour code: red is the subject of each idea (the bit of string that moves, the wave being drawn, the electric
// field, the bright fringes, the first reflection); blue is the second quantity (the wave's velocity, the magnetic
// field, the second slit's waves, the second reflection).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, V } from '../kit.js';
import { part, box, cyl, lines, arrow, setArrow, shadeMat, liveTube } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { pulse: 0, per: 26, bnd: 52, pol: 78, em: 104, dop: 130, sup: 156, stand: 182, slit: 208, dbl: 234, film: 260 };

const TAU = 2 * Math.PI;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const glassMat = (opacity = 0.22) => { const m = shadeMat('paper', { opacity }); m.side = THREE.DoubleSide; return m; };
const ball = new THREE.SphereGeometry(1, 18, 12);
// a small sphere placed by hand each frame (never by the explode springs)
const bead = (parent, r, pal, name, tone = 'mid') => { const m = part(parent, ball, { pal, tone, name }); m.scale.setScalar(r); m.userData.home = null; return m; };
// a tube through n + 1 points that update rewrites each frame: set(i => [x, y, z])
function wire(parent, n, { r = 0.035, pal = 'ink', tone = 'hi', name = "Tali", opacity = 1 } = {}) {
  const geo = liveTube(n, r, 8), m = part(parent, geo, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  const pts = Array.from({ length: n + 1 }, () => V());
  m.userData.home = null;
  m.set = fn => { for (let i = 0; i <= n; i++) pts[i].set(...fn(i / n)); geo.update(pts); };
  return m;
}
// dashed line between two world points
function dashes(parent, a, b, n = 24, color = COLOR.mid) {
  const out = [];
  for (let k = 0; k < n; k++) out.push(...a.clone().lerp(b, k / n).toArray(), ...a.clone().lerp(b, (k + 0.55) / n).toArray());
  return lines(parent, out, color);
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void
  const tmp = V(), tmp2 = V();
  let cur = 0;     // the clock, for live labels
  ups.push(s => { cur = s.c; });

  // ---------- 14.1 a transverse pulse on a string, and a longitudinal wave along a row of coils ----------
  {
    const X = ST.pulse, P = M.PULSE, H = P.half, yT = 1.5, yL = -1.9;
    const sg = asm('string', root, { title: "Sebuah pulsa pada tali", sub: "transversal: tali bergerak naik dan turun, pulsa bergerak sepanjang tali" });
    const str = wire(sg, 200, { r: 0.035, name: "Tali" });
    const beads = Array.from({ length: 21 }, (_, i) => ({ x: -H + i * H / 10, m: bead(sg, 0.08, 'base', "Bagian-bagian tali") }));
    const bg = asm('bit', root, { title: "Satu bagian tali", sub: "bergerak lurus naik dan turun kembali: tidak ada materi yang merambat bersama pulsa" });
    const XB = 1.0, red = bead(bg, 0.15, 'red', "Satu bagian tali", 'hi');
    dashes(root, V(X + XB, yT - 0.2, -0.05), V(X + XB, yT + P.A + 0.2, -0.05), 10);
    const vg = asm('speed', root, { title: "Kecepatan gelombang", sub: "energi bergerak sepanjang tali dengan v" });
    const va = arrow(vg, 'blue', { r: 0.04, head: 0.24, headR: 0.12, name: "Kecepatan pulsa" });
    const cg = asm('coils', root, { title: "Gelombang longitudinal", sub: "tiap kumparan bergerak bolak-balik sepanjang arah rambat gelombang" });
    const NC = 31, coils = Array.from({ length: NC }, (_, i) => {
      const x0 = -H + i * 2 * H / (NC - 1), isRed = i === 18;
      const m = part(isRed ? asm('coil', root, { title: "Satu kumparan", sub: "berosilasi di sekitar tempatnya; ia tidak pernah merambat bersama gelombang" }) : cg,
        box(0.07, 1.1, 0.7, 0.02), { pal: isRed ? 'red' : 'base', tone: isRed ? 'hi' : 'mid', name: isRed ? "Satu kumparan" : "Kumparan" });
      m.userData.home = null;
      return { x0, m };
    });
    part(cg, cyl(0.03, 2 * H + 0.4, 12).rotateZ(Math.PI / 2), { pal: 'base', tone: 'faint', name: "Kumparan", pos: [X, yL, 0] });
    const wa = arrow(cg, 'blue', { r: 0.04, head: 0.24, headR: 0.12, name: "Arah perjalanan" });
    setArrow(wa, V(X - 1, yL - 1.45, 0), V(2, 0, 0));
    labels.push(mark('transverse', () => V(X - H, yT + 1.6, 0), 'board'), mark('longitudinal', () => V(X - H, yL + 1.1, 0), 'board'),
      mark("<i>v</i>", () => V(X + 1.35, yL - 1.45, 0), 'vec blue'),
      { cls: 'vec blue', html: "<i>v</i>", at: () => Math.abs(M.pulseX(cur)) < H - 1 ? V(X + M.pulseX(cur) + 0.95, yT + P.A + 0.55, 0) : null });
    // the crowded and the spread-out places of the coils, wherever they have moved to
    for (let k = 0; k < 4; k++) for (const [html, off] of [['compression', 0], ['rarefaction', 0.5]])
      labels.push({ cls: 'mark', html, at: () => { const x = ((M.longComp(cur) + (off + k - 2) * P.lam) % (4 * P.lam) + 4 * P.lam) % (4 * P.lam) - 2 * P.lam; return Math.abs(x) < H - 0.6 ? V(X + x, yL - 0.85, 0) : null; } });
    ups.push(s => {
      const px = M.pulseX(s.c);
      str.set(u => { const x = -H + 2 * H * u; return [X + x, yT + M.pulseY(x, s.c), 0]; });
      beads.forEach(({ x, m }) => m.position.set(X + x, yT + M.pulseY(x, s.c), 0));
      red.position.set(X + XB, yT + M.pulseY(XB, s.c), 0);
      setArrow(va, tmp.set(X + px - 0.6, yT + P.A + 0.55, 0), tmp2.set(1.2, 0, 0), Math.abs(px) < H - 1 ? 1 : 0);
      coils.forEach(({ x0, m }) => m.position.set(X + x0 + M.longXi(x0, s.c), yL, 0));
    });
  }

  // ---------- 14.2 a periodic wave: the whole string at one instant, and one point of it through time ----------
  {
    const X = ST.per, A = M.PER.A, lam = M.PER_LAM;
    const B = graphBoard(root, { at: [X - 4.5, 1.9, 0], x: [0, 6], y: [-4, 4], unit: [1.5, 0.3], grid: [0.5, 1], ticks: [1, 2] });
    const wg = asm('snapshot', root, { title: "Gelombang pada satu saat", sub: "simpangan terhadap posisi: panjang gelombang λ" });
    const wc = liveCurve(B, wg, { pal: 'ink', r: 0.04, n: 240, name: "Tali" });
    const pg = asm('point', root, { title: "Satu titik pada tali", sub: "pada x = 1.5 m: naik dan turun sekali per periode" });
    const pd = dot(pg, { r: 0.13, pal: 'red', name: "Satu titik pada tali" });
    const lg = asm('lambda', root, { title: "Panjang gelombang λ", sub: "panjang satu siklus, dari puncak ke puncak" });
    const lr = rod(lg, { r: 0.03, pal: 'blue', name: 'λ' }); setRod(lr, B.P(1.0, 5.6, 0.05), B.P(1.0 + lam, 5.6, 0.05));
    dashes(root, B.P(1.0, 3, 0.01), B.P(1.0, 5.6, 0.01), 5); dashes(root, B.P(1.0 + lam, 3, 0.01), B.P(1.0 + lam, 5.6, 0.01), 5);
    const vg = asm('perV', root, { title: "Kecepatan gelombang", sub: "satu panjang gelombang setiap periode: v = λf" });
    setArrow(arrow(vg, 'blue', { r: 0.04, head: 0.24, headR: 0.12, name: 'v' }), B.P(4.3, 5.6, 0.05), V(1.4, 0, 0));
    const Tms = 1000 * M.PER_T, T4 = 4 * Tms, G = graphBoard(root, { at: [X - 4.5, -2.6, 0], x: [0, T4], y: [-4, 4], unit: [9 / T4, 0.3], grid: [Tms / 4, 1], ticks: [Tms, 2] });
    const tg = asm('history', root, { title: "Titik itu sepanjang waktu", sub: "simpangan terhadap waktu: periode T" });
    const tc = liveCurve(G, tg, { pal: 'red', r: 0.035, n: 240, name: "Simpangannya" }), td = dot(tg, { r: 0.1, pal: 'red', name: "Sekarang" });
    const Tg = asm('period', root, { title: "Periode T", sub: "waktu untuk satu siklus: T = 1/f" });
    setRod(rod(Tg, { r: 0.03, pal: 'blue', name: 'T' }), G.P(0, 5.6, 0.05), G.P(Tms, 5.6, 0.05));
    const ag = asm('amp', root, { title: "Amplitudo A", sub: "simpangan terbesar dari keadaan diam" });
    setRod(rod(ag, { r: 0.03, pal: 'blue', name: 'A' }), B.P(6.45, -A, 0.05), B.P(6.45, 0, 0.05));
    labels.push(...B.tickLabels({ xName: "<i>x</i> (m)", yName: "<i>y</i> (cm)", skipY: [4] }),
      ...G.tickLabels({ xName: "<i>t</i> (ms)", yName: "<i>y</i> (cm)", skipY: [4] }),
      mark('λ', () => B.P(1.0 + lam / 2, 6.6), 'vec blue'), mark("<i>v</i>", () => B.P(5.95, 5.6), 'vec blue'),
      mark("<i>T</i>", () => G.P(Tms / 2, 6.6), 'vec blue'), mark("<i>A</i>", () => B.P(6.75, -A / 2), 'vec blue'));
    ups.push(s => {
      const t = 1000 * M.perTime(s.c), y = M.perY(M.PER_X0, s.c);
      wc.set(x => M.perY(x, s.c), 0, 6); putAt(B, pd, M.PER_X0, y, 0.08);
      tc.set(tt => M.perY(M.PER_X0, tt / Tms * M.PER.Td), 0, Math.max(t, T4 / 400)); putAt(G, td, t, y, 0.08);
    });
  }

  // ---------- 14.3 a pulse at a boundary: light string into heavy, and heavy into light ----------
  {
    const X = ST.bnd, L = M.BND.L;
    [[1.9, 'lightHeavy', "Tali ringan ke tali berat", "pantulan kembali terbalik; pulsa melambat", 0.025, 0.07],
     [-2.4, 'heavyLight', "Tali berat ke tali ringan", "pantulan kembali tegak; pulsa mempercepat", 0.07, 0.025]].forEach(([y0, key, title, sub, r1, r2], row) => {
      const g = asm(key, root, { title, sub });
      const left = wire(g, 160, { r: r1, pal: r1 > 0.05 ? 'dark' : 'ink', name: r1 > 0.05 ? "Tali berat" : "Tali ringan" });
      const right = wire(g, 240, { r: r2, pal: r2 > 0.05 ? 'dark' : 'ink', name: r2 > 0.05 ? "Tali berat" : "Tali ringan" });
      const knot = bead(g, 0.12, 'red', "Batasnya", 'hi');
      dashes(root, V(X, y0 - 1.0, -0.05), V(X, y0 + 1.5, -0.05), 10);
      labels.push(mark(row ? "berat → ringan" : "ringan → berat", () => V(X - L, y0 + 1.7, 0), 'board'),
        mark(r1 > 0.05 ? "berat, lambat" : "ringan, cepat", () => V(X - L / 2, y0 - 0.75, 0)), mark(r2 > 0.05 ? "berat, lambat" : "ringan, cepat", () => V(X + L / 2, y0 - 0.75, 0)));
      ups.push(s => {
        left.set(u => { const x = -L * (1 - u); return [X + x, y0 + M.bndY(row, x, s.c), 0]; });
        right.set(u => { const x = L * u; return [X + x, y0 + M.bndY(row, x, s.c), 0]; });
        knot.position.set(X, y0 + M.bndY(row, 0, s.c), 0);
      });
    });
  }

  // ---------- 14.3 polarization: unpolarized light through a polarizer, then a turning analyzer ----------
  {
    const X = ST.pol, x1 = -2.2, x2 = 2.4, R = 1.5;
    part(root, cyl(0.02, 13, 8).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "Sumbu berkas", pos: [X, 0, 0] });
    const disk = (g, x, name) => {
      const d = new THREE.Group(); d.position.set(X + x, 0, 0); g.add(d);
      part(d, cyl(R, 0.06, 48).rotateZ(Math.PI / 2), { tone: 'mid', name, mat: glassMat(0.3) });
      part(d, box(0.1, 2 * R - 0.1, 0.12, 0.02), { pal: 'ink', tone: 'hi', name: `${name}: sumbu transmisi` });
      const sl = []; for (let k = -4; k <= 4; k++) { const z = k * 0.28, h = Math.sqrt(R * R - z * z) - 0.05; sl.push(0.05, -h, z, 0.05, h, z); }
      lines(d, sl, COLOR.mid);
      return d;
    };
    disk(asm('polarizer', root, { title: "Polarisator", sub: "hanya meneruskan medan sepanjang sumbunya (vertikal)" }), x1, "Polarisator");
    const d2 = disk(asm('analyzer', root, { title: "Analisator", sub: "polarisator kedua, diputar sebesar θ" }), x2, "Analisator");
    const eg = asm('field', root, { title: "Medan listrik cahaya", sub: "transversal: selalu melintang berkas, tidak pernah sejajar" });
    const NS = 52, xs = Array.from({ length: NS }, (_, i) => -6 + 12 * i / (NS - 1));
    const seed = i => { const x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x); };
    const fs = xs.map((x, i) => ({ x, a: arrow(eg, 'red', { r: 0.025, head: 0.14, headR: 0.07, name: "Medan listrik" }), phi0: TAU * seed(i), turns: 1 + Math.floor(seed(i + 99) * 3) }));
    labels.push(mark('unpolarized', () => V(X - 4.3, 1.9, 0), 'board'), mark('vertical', () => V(X + 0.1, 1.9, 0), 'board'),
      live(() => V(X + x2, -R - 0.45, 0), () => `θ = ${M.polAngle(cur).toFixed(0)}°`),
      mark('polarizer', () => V(X + x1, R + 0.35, 0)), mark('analyzer', () => V(X + x2, R + 0.35, 0)));
    const AMP = 1.1, e = V();
    ups.push(s => {
      const th = M.polAngle(s.c) * Math.PI / 180, ca = Math.cos(th);
      d2.rotation.x = th;
      fs.forEach(({ x, a, phi0, turns }) => {
        const w = AMP * Math.cos(TAU * (x / M.POL.lam - s.c / M.POL.per));
        if (x < x1) { const p = phi0 + TAU * turns * s.c / M.POL.run; e.set(0, Math.cos(p), Math.sin(p)).multiplyScalar(w); }
        else if (x < x2) e.set(0, w, 0);
        else e.set(0, Math.cos(th), Math.sin(th)).multiplyScalar(w * ca);
        setArrow(a, tmp.set(X + x, 0, 0), e);
      });
    });
  }

  // ---------- 14.4 an electromagnetic wave, and the spectrum in order ----------
  {
    const X = ST.em, lam = M.EM.lam, Y = 1.3, H = 4.5, A = 1.3;
    const eg = asm('efield', root, { title: "Medan listrik E", sub: "atas-bawah, melintang arah rambat" });
    const bg = asm('bfield', root, { title: "Medan magnet B", sub: "tegak lurus E dan arah rambat, serempak dengan E" });
    part(root, cyl(0.02, 2 * H + 1, 8).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "Arah perjalanan", pos: [X, Y, 0] });
    const ew = wire(eg, 200, { r: 0.035, pal: 'red', name: "Medan listrik" }), bw = wire(bg, 200, { r: 0.035, pal: 'blue', name: "Medan magnet" });
    const NS = 41, stems = Array.from({ length: NS }, (_, i) => ({ x: -H + 2 * H * i / (NS - 1), e: rod(eg, { r: 0.012, pal: 'red', tone: 'mid', name: "Medan listrik" }), b: rod(bg, { r: 0.012, pal: 'blue', tone: 'mid', name: "Medan magnet" }) }));
    const cg = asm('cdir', root, { title: "Kecepatan gelombang", sub: "c = 3.00 × 10⁸ m/s dalam ruang hampa, tanpa medium" });
    setArrow(arrow(cg, 'ink', { r: 0.04, head: 0.26, headR: 0.13, name: 'c' }), V(X + H + 0.3, Y, 0), V(1.0, 0, 0));
    const sp = asm('spectrum', root, { title: "Spektrum elektromagnetik", sub: "dari panjang gelombang terpanjang (radio) sampai terpendek (gama)" });
    const ws = M.SPECTRUM.map(b => b === 'visible' ? 0.9 : 1.5), tot = ws.reduce((a, b) => a + b, 0), y0 = -2.7;
    let x = X - tot / 2;
    M.SPECTRUM.forEach((b, i) => {
      part(sp, box(ws[i] - 0.06, 0.55, 0.2, 0.03), { pal: b === 'visible' ? 'red' : i % 2 ? 'base' : 'paper', tone: 'mid', name: b === 'visible' ? "Cahaya tampak" : b[0].toUpperCase() + b.slice(1), pos: [x + ws[i] / 2, y0, 0] });
      const cx = x + ws[i] / 2;
      labels.push(mark(b, () => V(cx, y0 - (i % 2 ? 0.95 : 0.6), 0), 'tick'));
      x += ws[i];
    });
    // a wave squeezed shorter and shorter along the strip: k grows by e³ from radio to gamma (only the order is real)
    const k0 = 2.4, x0 = X - tot / 2, ph = u => k0 * tot * (Math.exp(3 * u) - 1) / 3;
    curve({ inside: () => true, P: (u, y, l) => V(x0 + tot * u, y0 + 0.75 + y, l) }, sp, u => 0.28 * Math.sin(ph(u)), 0, 1, { n: 900, r: 0.018, pal: 'ink', tone: 'mid', name: "Panjang gelombang, makin pendek ke kanan" });
    setArrow(arrow(sp, 'dark', { r: 0.03, head: 0.2, headR: 0.1, name: "Panjang gelombang lebih pendek, frekuensi lebih tinggi" }), V(X + 0.2, y0 - 1.5, 0), V(2.6, 0, 0));
    labels.push(mark("<i>E</i>", () => V(X - H - 0.35, Y + A, 0), "vec red"), mark("<i>B</i>", () => V(X - H - 0.3, Y, A + 0.2), 'vec blue'), mark("<i>c</i>", () => V(X + H + 1.6, Y + 0.25, 0), 'vec'),
      mark("λ lebih pendek, <i>f</i> lebih tinggi", () => V(X - 1.5, y0 - 1.5, 0)));
    ups.push(s => {
      const w = x => A * Math.cos(TAU * (x / lam - s.c / M.EM.per));
      ew.set(u => { const x = -H + 2 * H * u; return [X + x, Y + w(x), 0]; });
      bw.set(u => { const x = -H + 2 * H * u; return [X + x, Y, w(x)]; });
      stems.forEach(({ x, e, b }) => { setRod(e, tmp.set(X + x, Y, 0), tmp2.set(X + x, Y + w(x), 0)); setRod(b, tmp.set(X + x, Y, 0), tmp2.set(X + x, Y, w(x))); });
    });
  }

  // ---------- 14.5 the Doppler effect: a moving source's crests bunch up ahead and spread out behind ----------
  {
    const X = ST.dop, D = M.DOP, NR = Math.round(D.life / D.Te), XO = 5.4;
    const sg = asm('source', root, { title: "Sumbernya", sub: "berayun bolak-balik, memancarkan satu puncak setiap periode" });
    const src = bead(sg, 0.28, 'red', "Sumber bunyi", 'hi');
    const sv = arrow(sg, 'blue', { r: 0.04, head: 0.22, headR: 0.12, name: "Kecepatan sumber" });
    const cg = asm('crests', root, { title: "Puncak-puncak", sub: "masing-masing menyebar dengan laju gelombang dari tempat sumber berada" });
    const rings = Array.from({ length: NR + 1 }, () => wire(cg, 96, { r: 0.03, pal: 'dark', tone: 'mid', name: "Puncak", opacity: 0.9 }));
    for (const [side, key, title] of [[1, 'earR', "Pendengar di kanan"], [-1, 'earL', "Pendengar di kiri"]]) {
      const g = asm(key, root, { title, sub: "mendengar nada lebih tinggi saat sumber mendekat, lebih rendah saat menjauh" });
      part(g, box(0.5, 0.9, 0.5, 0.08), { pal: 'base', tone: 'mid', name: title, pos: [X + side * XO, 0, 0] });
    }
    labels.push(mark('listener', () => V(X + XO, -0.85, 0)), mark('listener', () => V(X - XO, -0.85, 0)),
      { cls: 'vec blue', html: "<i>v</i><sub>sumber</sub>", at: () => Math.abs(M.dopV(cur)) > 0.3 ? V(X + M.dopX(cur) + Math.sign(M.dopV(cur)) * 1.2, 0.55, 0) : null });
    ups.push(s => {
      const xs = M.dopX(s.c), last = Math.floor(s.c / D.Te) * D.Te;
      src.position.set(X + xs, 0, 0);
      setArrow(sv, tmp.set(X + xs, 0, 0.3), tmp2.set(M.dopV(s.c) * 0.7, 0, 0));
      rings.forEach((m, j) => {
        const te = last - j * D.Te, age = s.c - te, r = D.v * age, cx = M.dopX(te);
        m.visible = age > 0.02 && age < D.life;
        if (!m.visible) return;
        m.material.uniforms.uOpacity.value = 0.9 * (1 - age / D.life);
        m.set(u => [X + cx + r * Math.cos(TAU * u), r * Math.sin(TAU * u), 0]);
      });
    });
  }

  // ---------- 14.6 superposition of pulses, and beats ----------
  {
    const X = ST.sup, S = M.SUP, L = S.L;
    const rows = [[3.6, 'constructive', "Dua pulsa tegak", "di tempat mereka tumpang tindih simpangan dijumlahkan: konstruktif", 1], [1.4, 'destructive', "Sebuah pulsa tegak dan sebuah pulsa terbalik", "di tempat mereka tumpang tindih keduanya saling meniadakan: destruktif", -1]];
    rows.forEach(([y0, key, title, sub, sgn]) => {
      const g = asm(key, root, { title, sub });
      const a = wire(g, 160, { r: 0.018, pal: 'red', tone: 'mid', name: "Pulsa bergerak ke kanan" }), b = wire(g, 160, { r: 0.018, pal: 'blue', tone: 'mid', name: "Pulsa bergerak ke kiri" });
      const sum = wire(g, 200, { r: 0.04, pal: 'ink', name: "Tali: jumlahnya" });
      labels.push(mark(key, () => V(X - L, y0 + 1.05, 0), 'board'));
      ups.push(s => {
        const p = M.supX(s.c), ga = x => S.A * M.gauss((x + p) / S.w), gb = x => sgn * S.A * M.gauss((x - p) / S.w);
        a.set(u => { const x = -L + 2 * L * u; return [X + x, y0 + ga(x), -0.05]; });
        b.set(u => { const x = -L + 2 * L * u; return [X + x, y0 + gb(x), -0.05]; });
        sum.set(u => { const x = -L + 2 * L * u; return [X + x, y0 + ga(x) + gb(x), 0]; });
      });
    });
    const Bw = graphBoard(root, { at: [X - 4.5, -1.3, 0], x: [0, 1], y: [-1.5, 1.5], unit: [9, 0.35], grid: [0.1, 0.5], ticks: [0.5, 1] });
    const Bs = graphBoard(root, { at: [X - 4.5, -3.6, 0], x: [0, 1], y: [-2.2, 2.2], unit: [9, 0.35], grid: [0.1, 0.5], ticks: [0.5, 1] });
    const tw = asm('twoWaves', root, { title: "Dua gelombang, 10 Hz dan 12 Hz", sub: "serempak, lalu tak serempak, lalu serempak lagi" });
    curve(Bw, tw, t => Math.cos(TAU * M.BEAT.f1 * t), 0, 1, { n: 600, r: 0.02, pal: 'red', name: "10 Hz" });
    curve(Bw, tw, t => Math.cos(TAU * M.BEAT.f2 * t), 0, 1, { n: 600, r: 0.02, pal: 'blue', name: "12 Hz" });
    const bg = asm('beats', root, { title: "Jumlahnya: layangan", sub: "keras dan lembut dua kali per detik: f_layangan = |f₁ − f₂|" });
    const sc = liveCurve(Bs, bg, { pal: 'ink', r: 0.03, n: 500, name: "Jumlah" });
    const env = []; for (const k of [1, -1]) for (let i = 0; i < 200; i++) for (const t of [i / 200, (i + 1) / 200]) env.push(...Bs.P(t, k * 2 * Math.abs(Math.cos(Math.PI * M.BEAT_F * t)), 0.01).toArray());
    lines(bg, env, COLOR.lo);   // the loudness envelope, a ghost line
    const cur1 = rod(root, { r: 0.015, pal: 'dark', tone: 'lo', name: "Sekarang" });
    labels.push(...Bw.tickLabels({ xName: "<i>t</i> (s)", yName: 'each', skipY: [1.5, -1.5] }), ...Bs.tickLabels({ xName: "<i>t</i> (s)", yName: 'sum', skipY: [2.2, -2.2] }));
    ups.push(s => {
      const t = M.beatT(s.c);
      sc.set(M.beatY, 0, Math.max(t, 0.002));
      setRod(cur1, Bs.P(t, -2.2, 0.06), Bw.P(t, 1.5, 0.06));
    });
  }

  // ---------- 14.6 standing waves: a string's third harmonic, an open pipe and a closed pipe ----------
  {
    const X = ST.stand, HS = 4.5, yS = 2.6, A = 1.0, n = M.STAND.n, HP = 4, RP = 0.55;
    const sg = asm('standing', root, { title: "Tali pada harmonik ketiga", sub: "diikat di kedua ujung: simpul di ujung-ujungnya, tiga lengkungan" });
    for (const k of [-1, 1]) part(sg, box(0.3, 2.8, 0.5, 0.04), { pal: 'base', tone: 'mid', name: "Tiang", pos: [X + k * (HS + 0.15), yS, 0] });
    const str = wire(sg, 200, { r: 0.04, pal: 'red', name: "Tali" });
    const shape = x => Math.sin(n * Math.PI * (x + HS) / (2 * HS));
    for (const k of [1, -1]) curve({ inside: () => true, P: (x, y, l) => V(X + x, yS + y, l - 0.05) }, sg, x => k * A * shape(x), -HS, HS, { n: 200, r: 0.01, pal: 'base', tone: 'faint', name: "Selubung" });
    const ng = asm('nodes', root, { title: "Simpul dan perut", sub: "simpul tidak pernah bergerak; perut berayun paling jauh" });
    for (let k = 0; k <= n; k++) part(ng, ball, { pal: 'ink', tone: 'hi', name: "Simpul", pos: [X - HS + k * 2 * HS / n, yS, 0.05] }).scale.setScalar(0.1);
    for (let k = 0; k <= n; k++) labels.push(mark('N', () => V(X - HS + k * 2 * HS / n, yS - 0.4, 0)));
    for (let k = 0; k < n; k++) labels.push(mark('A', () => V(X - HS + (k + 0.5) * 2 * HS / n, yS + A + 0.35, 0)));
    // the pipes: air moving along the pipe, displacement s(x) drawn as a pair of curves inside it
    const pipes = [[-0.6, 'openPipe', "Pipa terbuka, nada dasar", "terbuka di kedua ujung: perut di ujung-ujungnya, simpul di tengah", x => Math.cos(Math.PI * (x + HP) / (2 * HP)), false],
      [-3.4, 'closedPipe', "Pipa tertutup, nada dasar", "tertutup di kiri: simpul di sana, perut di ujung terbuka", x => Math.sin(Math.PI * (x + HP) / (4 * HP)), true]];
    pipes.forEach(([y0, key, title, sub, sh, closed]) => {
      const g = asm(key, root, { title, sub });
      part(g, new THREE.CylinderGeometry(RP, RP, 2 * HP, 40, 1, true).rotateZ(Math.PI / 2), { tone: 'mid', name: "Pipa", mat: glassMat(0.2), pos: [X, y0, 0] });
      if (closed) part(g, cyl(RP + 0.04, 0.12, 40).rotateZ(Math.PI / 2), { pal: 'base', tone: 'hi', name: "Ujung tertutup", pos: [X - HP - 0.06, y0, 0] });
      const c1 = wire(g, 120, { r: 0.03, pal: 'red', name: "Simpangan udara" }), c2 = wire(g, 120, { r: 0.03, pal: 'red', name: "Simpangan udara" });
      const air = Array.from({ length: 13 }, (_, i) => ({ x: -HP + 0.3 + i * (2 * HP - 0.6) / 12, m: bead(g, 0.07, 'blue', "Udara") }));
      labels.push(mark(closed ? 'N' : 'A', () => V(X - HP + 0.25, y0 - RP - 0.35, 0)), mark('A', () => V(X + HP - 0.25, y0 - RP - 0.35, 0)));
      if (!closed) labels.push(mark('N', () => V(X, y0 - RP - 0.35, 0)));
      ups.push(s => {
        const k = M.standCos(s.c) * (RP - 0.1);
        c1.set(u => { const x = -HP + 2 * HP * u; return [X + x, y0 + k * sh(x), 0]; });
        c2.set(u => { const x = -HP + 2 * HP * u; return [X + x, y0 - k * sh(x), 0]; });
        air.forEach(({ x, m }) => m.position.set(X + x + 0.25 * M.standCos(s.c) * sh(x), y0, 0));
      });
    });
    labels.push(mark('string', () => V(X - HS, yS + 1.85, 0), 'board'), mark("pipa terbuka", () => V(X - HP, -0.6 + 0.95, 0), 'board'), mark("pipa tertutup", () => V(X - HP, -3.4 + 0.95, 0), 'board'));
    ups.push(s => str.set(u => { const x = -HS + 2 * HS * u; return [X + x, yS + A * shape(x) * M.standCos(s.c), 0]; }));
  }

  // ---------- 14.7 and 14.8: waves through slits to a screen, seen from above ----------
  // the screen at x = S, painted with strips of red as bright as the light there, and the intensity graphed behind it
  const screen = (g, X, S, H, name) => {
    part(g, box(0.6, 2 * H, 0.2, 0.02), { pal: 'base', tone: 'mid', name, pos: [X + S + 0.3, 0, 0] });
    const NSt = 120, h = 2 * H / NSt;
    const strips = Array.from({ length: NSt }, (_, i) => { const m = part(g, new THREE.PlaneGeometry(0.56, h * 1.02), { tone: 'faint', name: `${name}: pita`, mat: shadeMat('red', { opacity: 0.5 }), pos: [X + S + 0.3, -H + (i + 0.5) * h, 0.11] }); m.userData.noEdge = true; return m; });
    const ic = wire(g, 300, { r: 0.025, pal: 'red', name: "Intensitas pada layar" });
    return I => {
      strips.forEach((m, i) => { m.material.uniforms.uOpacity.value = 0.95 * Math.sqrt(I(-H + (i + 0.5) * h)); });   // ponytail: brightness on a square-root scale so the faint side fringes show; the graph is true
      ic.set(u => { const y = -H + 2 * H * u; return [X + S + 0.85 + 1.5 * I(y), y, 0]; });
    };
  };
  const barrier = g => part(g, box(1, 1, 0.3, 0.02), { pal: 'dark', tone: 'mid', name: "Penghalang" });
  const placeBar = (m, X, y0, y1) => { m.scale.set(0.25, Math.max(y1 - y0, 0.01), 1); m.position.set(X, (y0 + y1) / 2, 0); };
  // straight wavefronts arriving from the left, spaced λ, between y = ±h
  const fronts = (g, X, lamD, h, name) => {
    const fr = Array.from({ length: 7 }, () => rod(g, { r: 0.02, pal: 'dark', tone: 'mid', name }));
    return c => fr.forEach((m, k) => { const x = -3.5 + lamD * (k + M.frac(c)); setRod(m, tmp.set(X + x, -h, 0), tmp2.set(X + x, h, 0)); m.visible = x < -0.15; });
  };
  // circular crests spreading from (X, yc) out to radius rMax, over the angles ±span
  const arcs = (g, X, yc, lamD, rMax, pal, name) => {
    const n = Math.ceil(rMax / lamD), list = Array.from({ length: n }, () => wire(g, 48, { r: 0.02, pal, tone: 'mid', name }));
    return (c, span, H = 4) => list.forEach((m, k) => {
      const r = lamD * (k + M.frac(c));
      m.visible = r > 0.1 && r < rMax;
      // kept within the barrier's height, |y| ≤ H
      const hi = Math.min(span, Math.asin(Math.min(1, (H - yc) / r))), lo = Math.max(-span, Math.asin(Math.max(-1, (-H - yc) / r)));
      if (m.visible) m.set(u => { const a = lo + (hi - lo) * u; return [X + r * Math.cos(a), yc + r * Math.sin(a), 0.01]; });
    });
  };
  {
    const X = ST.slit, S = M.SLIT.screen, H = 4, lamD = M.SLIT.lamD;
    const bg = asm('slit', root, { title: "Celahnya", sub: "celah selebar a; makin sempit, makin lebar gelombang menyebar" });
    const top = barrier(bg), bot = barrier(bg); top.userData.home = bot.userData.home = null;
    const ar = rod(bg, { r: 0.03, pal: 'blue', name: "Lebar celah a" });
    const wg = asm('slitWaves', root, { title: "Gelombangnya", sub: "puncak lurus tiba; melewati celah mereka menyebar" });
    const fr = fronts(wg, X, lamD, 3.2, "Puncak yang datang"), ac = arcs(wg, X, 0, lamD, S - 0.2, 'dark', "Puncak yang menyebar");
    const sc = asm('slitScreen', root, { title: "Layar", sub: "pusat terang yang lebar, dengan pita gelap di tempat a sin θ = mλ" });
    const paint = screen(sc, X, S, H, "Layar");
    labels.push(mark("<i>a</i>", () => V(X - 0.55, 0, 0), 'vec blue'), mark('screen', () => V(X + S, H + 0.4, 0)), mark('intensity', () => V(X + S + 1.9, H + 0.4, 0), 'axis'),
      live(() => V(X - 1.8, -3.8, 0), () => `<i>a</i> = ${(M.slitA(cur) / lamD).toFixed(1)}λ`));
    for (const k of [1, -1]) labels.push({ cls: 'mark', html: 'dark', at: () => { const sn = lamD / M.slitA(cur), y = S * Math.tan(Math.asin(sn)); return y < H ? V(X + S + 1.25, k * y, 0) : null; } });
    ups.push(s => {
      const a = M.slitA(s.c), th1 = Math.asin(Math.min(1, lamD / a));
      placeBar(top, X, a / 2, H); placeBar(bot, X, -H, -a / 2); setRod(ar, tmp.set(X - 0.25, -a / 2, 0.2), tmp2.set(X - 0.25, a / 2, 0.2));
      fr(s.c / M.SLIT.per); ac(s.c / M.SLIT.per, Math.min(th1 * 1.15, 1.4));
      paint(y => M.singleI(y / Math.hypot(S, y), a, lamD));
    });
  }
  {
    const X = ST.dbl, D = M.DBL, S = D.screen, H = 4, h = D.d / 2;
    const bg = asm('slits', root, { title: "Dua celah", sub: "berjarak d: dua sumber yang serempak" });
    for (const [y0, y1] of [[h + D.a / 2, H], [-h + D.a / 2, h - D.a / 2], [-H, -h - D.a / 2]]) placeBar(barrier(bg), X, y0, y1);
    const wg = asm('dblWaves', root, { title: "Gelombang dari tiap celah", sub: "merah dari satu celah, biru dari celah lainnya" });
    const fr = fronts(wg, X, D.lamD, 3.2, "Puncak yang datang");
    const a1 = arcs(wg, X, h, D.lamD, S - 0.3, 'red', "Puncak dari celah atas"), a2 = arcs(wg, X, -h, D.lamD, S - 0.3, 'blue', "Puncak dari celah bawah");
    const sc = asm('dblScreen', root, { title: "Layar", sub: "pita terang berjarak sama di tempat d sin θ = mλ" });
    screen(sc, X, S, H, "Layar")(y => M.doubleI(y / Math.hypot(S, y)));
    const pg = asm('paths', root, { title: "Kedua lintasan", sub: "ΔD = selisih panjang keduanya" });
    const p1 = rod(pg, { r: 0.025, pal: 'red', name: "Lintasan dari celah atas" }), p2 = rod(pg, { r: 0.025, pal: 'blue', name: "Lintasan dari celah bawah" });
    const pd = dot(pg, { r: 0.12, pal: 'ink', name: "Sebuah titik pada layar" }); pd.userData.home = null;
    labels.push(mark("<i>d</i>", () => V(X - 0.6, 0, 0), 'vec blue'), mark('screen', () => V(X + S, H + 0.4, 0)),
      ...[0, 1, 2].flatMap(m => (m ? [1, -1] : [1]).map(k => mark(`<i>m</i> = ${m}`, () => V(X + S + 2.75, k * M.DBL_YM(m), 0), 'tick'))),
      live(() => V(X + 2.2, -4.4, 0), () => `Δ<i>D</i> = ${(M.dblPath(M.dblProbe(cur)) / D.lamD).toFixed(2)}λ`));
    const dl = rod(bg, { r: 0.03, pal: 'blue', name: "Jarak antarcelah d" }); setRod(dl, V(X - 0.25, -h, 0.2), V(X - 0.25, h, 0.2));
    ups.push(s => {
      const y = M.dblProbe(s.c);
      fr(s.c / D.per); a1(s.c / D.per, 1.2); a2(s.c / D.per, 1.2);
      setRod(p1, tmp.set(X, h, 0.05), tmp2.set(X + S, y, 0.05)); setRod(p2, tmp.set(X, -h, 0.05), tmp2.set(X + S, y, 0.05));
      pd.position.set(X + S, y, 0.15);
    });
  }

  // ---------- 14.9 a thin film: two reflections, and how they add ----------
  {
    const X = ST.film, F = M.FILM, k = 0.008, xc = X - 3.4, xi = X - 4.0, ti = Math.atan(1.2 / 3.2), tt = Math.asin(Math.sin(ti) / F.n);
    const fg = asm('film', root, { title: "Selaput sabun", sub: "n = 1.33, lebih tipis dari beberapa panjang gelombang, dengan udara di kedua sisi" });
    const slab = part(fg, box(4.6, 1, 1.4, 0.02), { tone: 'lo', name: "Selaput sabun", mat: shadeMat('blue', { opacity: 0.18 }) }); slab.userData.home = null;
    const rg = asm('rays', root, { title: "Sinar-sinar", sub: "digambar miring agar terlihat terpisah; perhitungan mengandaikan datang tegak lurus" });
    const inc = rod(rg, { r: 0.03, pal: 'ink', name: "Cahaya datang" });
    const r1 = rod(rg, { r: 0.035, pal: 'red', name: "Dipantulkan di permukaan atas (terbalik)" });
    const r2 = [0, 1, 2].map(() => rod(rg, { r: 0.035, pal: 'blue', name: "Dipantulkan di permukaan bawah" }));
    const B = graphBoard(root, { at: [X + 0.2, 0.4, 0], x: [0, 3], y: [-2.2, 2.2], unit: [1.5, 0.5], grid: [0.25, 0.5], ticks: [1, 1] });
    const sg = asm('sum', root, { title: "Kedua pemantulan, dijumlahkan", sub: "serempak: terang; berbeda setengah siklus: gelap" });
    const w1 = liveCurve(B, sg, { pal: 'red', r: 0.022, n: 200, name: "Pemantulan pertama" }), w2 = liveCurve(B, sg, { pal: 'blue', r: 0.022, n: 200, name: "Pemantulan kedua" });
    const ws = liveCurve(B, sg, { pal: 'ink', r: 0.035, n: 200, name: "Jumlahnya" });
    labels.push(...B.tickLabels({ xName: 'cycles', yName: 'field', xTicks: false, skipY: [2.2, -2.2] }),
      mark('air', () => V(xc + 1.8, 0.4, 0)), mark('film', () => V(xc + 1.8, -M.filmT(cur) * k / 2, 0.8)),
      { cls: 'mark', html: 'air', at: () => V(xc + 1.8, -M.filmT(cur) * k - 0.4, 0) },
      live(() => V(xc, -3.0, 0), () => `<i>t</i> = ${M.filmT(cur).toFixed(0)} nm`),
      live(() => B.P(2.2, 2.2).add(V(0, 0.55, 0)), () => { const a = M.filmAmp(M.filmT(cur)); return a > 0.8 ? 'bright' : a < 0.25 ? 'dark' : 'dim'; }));
    ups.push(s => {
      const tn = M.filmT(s.c), hh = tn * k, dx = hh * Math.tan(tt), lag = M.filmLag(tn), ph = s.c / F.per, L = 3.2 / Math.cos(ti), ux = Math.sin(ti) * L, uy = Math.cos(ti) * L;
      slab.scale.set(1, hh, 1); slab.position.set(xc, -hh / 2, 0);
      setRod(inc, tmp.set(xi - ux, uy, 0.05), tmp2.set(xi, 0, 0.05));
      setRod(r1, tmp.set(xi, 0, 0.05), tmp2.set(xi + ux, uy, 0.05));
      setRod(r2[0], tmp.set(xi, 0, 0.1), tmp2.set(xi + dx, -hh, 0.1));
      setRod(r2[1], tmp.set(xi + dx, -hh, 0.1), tmp2.set(xi + 2 * dx, 0, 0.1));
      setRod(r2[2], tmp.set(xi + 2 * dx, 0, 0.1), tmp2.set(xi + 2 * dx + ux, uy, 0.1));
      const f1 = x => Math.cos(TAU * (x - ph)), f2 = x => Math.cos(TAU * (x - ph - lag));
      w1.set(f1, 0, 3); w2.set(f2, 0, 3); ws.set(x => f1(x) + f2(x), 0, 3);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}

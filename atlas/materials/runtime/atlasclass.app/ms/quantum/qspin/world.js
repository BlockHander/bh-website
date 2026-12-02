// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Colour code: red is spin up (and the quantum prediction), blue is spin down (and what a classical picture predicts,
// or the magnetic field); dark and ink are the apparatus.
import * as THREE from 'three';
import { graphBoard, curve, rod, setRod, V } from '../kit.js';
import { part, box, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { mark, live, bead, dashes, swarm } from '../waves.js';
import * as M from './model.js';

export const ST = { sg: 0, seq: 30, bloch: 60, pair: 90, bell: 120 };
const TAU = Math.PI * 2;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [], tmp = V();
  let cur = 0;
  ups.push(s => { cur = s.c; });
  const dotGeo = new THREE.SphereGeometry(1, 10, 8);
  const ring = (g, c, r, o, rot = [0, 0, 0]) => part(g, new THREE.TorusGeometry(r, o.r || 0.018, 8, 96), { ...o, pos: c, rot });
  // a point along a polyline, s units from its start (null past its end)
  const along = (pts, s) => {
    for (let i = 0; i < pts.length - 1; i++) { const d = pts[i].distanceTo(pts[i + 1]); if (s <= d) return pts[i].clone().lerp(pts[i + 1], s / d); s -= d; }
    return null;
  };

  // ---------- 7.1 Stern–Gerlach: a beam of silver atoms splits in two ----------
  {
    const X = ST.sg, xo = X - 7.2, xm0 = X - 3.6, xm1 = X + 0.4, xs = X + 5.0, Dm = 0.35, speed = (xs - xo) / M.SG.period;
    const og = asm('oven', root, { title: "Relau", sub: "atom perak mendidih keluar, melalui celah, dalam alur nipis" });
    part(og, box(1.3, 1.3, 1.3, 0.08), { pal: 'dark', tone: 'mid', name: "Relau", pos: [xo - 0.6, 0, 0] });
    part(og, box(0.08, 1.4, 1.4, 0.02), { pal: 'dark', tone: 'lo', name: "Celah", pos: [X - 5.4, 0.85, 0] });
    part(og, box(0.08, 1.4, 1.4, 0.02), { pal: 'dark', tone: 'lo', name: "Celah", pos: [X - 5.4, -0.85, 0] });
    const mg = asm('magnet', root, { title: "Magnet", sub: "kutub tajam di atas kutub beralur: medan bertambah ke atas" });
    const len = xm1 - xm0, mx = (xm0 + xm1) / 2;
    part(mg, box(len, 1.1, 1.8, 0.06), { pal: 'paper', tone: 'mid', name: "Kutub utara", pos: [mx, 1.35, 0] });
    part(mg, box(len, 0.45, 0.4, 0.04), { pal: 'paper', tone: 'mid', name: "Tepi tajamnya", pos: [mx, 0.62, 0] });
    for (const z of [-0.6, 0.6]) part(mg, box(len, 1.2, 0.6, 0.05), { pal: 'paper', tone: 'mid', name: "Kutub selatan", pos: [mx, -1.1, z] });
    const sg = asm('screen', root, { title: "Pinggan", sub: "tempat setiap atom mendarat" });
    part(sg, box(0.12, 4.0, 3.0, 0.03), { pal: 'board', tone: 'mid', name: "Plat kaca", pos: [xs + 0.08, 0, 0] });
    const cg = asm('classical', root, { title: "Ramalan klasik", sub: "magnet pada setiap kecondongan: calitan dari atas ke bawah" });
    setRod(rod(cg, { r: 0.05, pal: 'blue', tone: 'lo', name: "Calitan klasik" }), V(xs - 0.02, -1.25, 0), V(xs - 0.02, 1.25, 0));
    const ag = asm('atoms', root, { title: "Atom-atom", sub: "setiap satu dilencongkan ke atas atau ke bawah, tidak pernah di antaranya" });
    const fly = swarm(ag, dotGeo, 24, { pal: 'ink', tone: 'mid', name: "Atom perak", r: 9 });
    const hg = asm('spots', root, { title: "Dua tempat", sub: "spin atas dan spin bawah: Sz = ±ħ/2" });
    const hitU = swarm(hg, dotGeo, M.SG.n, { pal: 'red', tone: 'hi', name: "Mendarat spin atas", r: 3 });
    const hitD = swarm(hg, dotGeo, M.SG.n, { pal: 'blue', tone: 'hi', name: "Mendarat spin bawah", r: 3 });
    // the height of an atom with spin s at x: a parabola inside the magnet, then straight
    const yAt = (x, s) => x < xm0 ? 0 : x < xm1 ? s * Dm * ((x - xm0) / len) ** 2 : s * (Dm + 2 * Dm * (x - xm1) / len);
    const yHit = yAt(xs, 1);
    labels.push(mark('oven', () => V(xo - 0.6, -1.15, 0), 'tick'), mark('N', () => V(xm0 + 0.3, 1.35, 1.0)), mark('S', () => V(xm0 + 0.3, -1.1, 1.0)),
      mark("spin atas", () => V(xs + 0.4, yHit + 0.55, 1.5), 'tick'), mark("spin bawah", () => V(xs + 0.4, -yHit - 0.55, 1.5), 'tick'),
      mark('classical', () => V(xs - 0.3, 2.3, 0), 'tick'),
      live(() => V(X - 1.6, 2.7, 0), () => `${M.sgCount(cur)} atoms`, 'tick'));
    ups.push(s => {
      const t = M.phase(s.c, M.SG.run);
      fly.begin(); hitU.begin(); hitD.begin();
      for (let i = 0; i < M.SG.n; i++) {
        const a = M.sgAtom(i);
        for (const dt of [t - a.t0, t - a.t0 + M.SG.run]) {
          if (dt < 0 || dt > M.SG.period) continue;
          const x = xo + speed * dt; fly.put(x, yAt(x, a.s), a.k * 0.25, 0.07);
        }
        if (t - a.t0 > M.SG.period) (a.s > 0 ? hitU : hitD).put(xs - 0.05, a.s * yHit + a.j * 0.32, a.k * 1.9, 0.055);
      }
      fly.end(); hitU.end(); hitD.end();
    });
  }

  // ---------- 7.2 three magnets in a row: z, then x, then z again ----------
  {
    const X = ST.seq, bx = [X - 5.5, X - 0.5, X + 4.5], hw = 0.8, so = 0.5;
    const bg = asm('boxes', root, { title: "Tiga magnet Stern–Gerlach", sub: "di sepanjang z, kemudian x, kemudian z sekali lagi" });
    bx.forEach((x, i) => part(bg, box(2 * hw, 1.5, 1.5, 0.08), { pal: 'paper', tone: 'mid', name: `Magnet di sepanjang ${'zxz'[i]}`, pos: [x, 0, 0] }));
    const kg = asm('blocks', root, { title: "Penghenti", sub: "alur bawah bagi dua yang pertama disekat" });
    const stops = [V(bx[0] + 2.1, -1.0, 0), V(bx[1] + 2.1, -1.0, 0)];
    stops.forEach(p => part(kg, box(0.2, 0.6, 0.8, 0.03), { pal: 'dark', tone: 'mid', name: "Penghenti alur", pos: p.toArray() }));
    const dg = asm('detectors', root, { title: "Pembilang", sub: "atas dan bawah di sepanjang z, satu perlapan setiap satu" });
    const det = [V(X + 7.9, 1.4, 0), V(X + 7.9, -1.4, 0)];
    det.forEach((p, i) => part(dg, box(0.3, 0.9, 0.9, 0.04), { pal: i ? 'blue' : 'red', tone: 'mid', name: i ? "Pembilang: bawah" : "Pembilang: atas", pos: p.toArray() }));
    const ein = x => V(x - hw, 0, 0), eout = (x, up) => V(x + hw, up ? so : -so, 0);
    // every path an atom can take, as a polyline
    const start = V(X - 8.2, 0, 0);
    const P1 = [start, ein(bx[0])], P2 = [eout(bx[0], 1), ein(bx[1])], P3 = [eout(bx[1], 1), ein(bx[2])];
    const beam = (pts, fr, g, nm) => { for (let i = 0; i < pts.length - 1; i++) setRod(rod(g, { r: 0.02 + 0.07 * Math.sqrt(fr), pal: 'dark', tone: 'lo', name: nm }), pts[i], pts[i + 1]); };
    const pg = asm('beams', root, { title: "Alur", sub: "masing-masing lebih nipis daripada yang lalu: 1, ½, ¼, kemudian ⅛ dan ⅛" });
    beam(P1, 1, pg, "Alur masuk"); beam(P2, 1 / 2, pg, "Selepas z: atas sahaja"); beam(P3, 1 / 4, pg, "Selepas x: +x sahaja");
    beam([eout(bx[0], 0), stops[0]], 1 / 2, pg, "Disekat: z bawah"); beam([eout(bx[1], 0), stops[1]], 1 / 4, pg, "Disekat: −x");
    beam([eout(bx[2], 1), det[0]], 1 / 8, pg, "Atas sekali lagi: ⅛"); beam([eout(bx[2], 0), det[1]], 1 / 8, pg, "Bawah: ⅛");
    const atg = asm('seqatoms', root, { title: "Atom-atom", sub: "z atas, kemudian +x, dan kemudian z menjadi lambungan duit syiling semula" });
    const sw = swarm(atg, dotGeo, M.SEQ.n, { pal: 'red', tone: 'hi', name: "Atom perak", r: 9 });
    const speed = 4.4, life = 18 / speed;
    const path = a => {
      const p = [start, ein(bx[0]), eout(bx[0], a.a)];
      if (!a.a) return [...p, stops[0]];
      p.push(ein(bx[1]), eout(bx[1], a.b));
      if (!a.b) return [...p, stops[1]];
      p.push(ein(bx[2]), eout(bx[2], a.c), det[a.c ? 0 : 1]);
      return p;
    };
    const paths = Array.from({ length: M.SEQ.n }, (_, i) => path(M.seqAtom(i)));
    labels.push(...bx.map((x, i) => mark(`<i>${'zxz'[i]}</i>`, () => V(x, 1.25, 0))),
      ...[['1', X - 7.2, 0.35], ['½', X - 3.0, 0.55], ['¼', X + 2.0, 0.55], ['⅛', X + 6.6, 1.35], ['⅛', X + 6.6, -1.35]].map(([t, x, y]) => mark(t, () => V(x, y, 0), 'tick')),
      mark('up', () => V(X + 8.6, 1.4, 0), 'tick'), mark('down', () => V(X + 8.6, -1.4, 0), 'tick'));
    ups.push(s => {
      const t = M.phase(s.c, M.SEQ.run);
      sw.begin();
      for (let i = 0; i < M.SEQ.n; i++) {
        const a = M.seqAtom(i);
        for (const dt of [t - a.t0, t - a.t0 + M.SEQ.run]) {
          if (dt < 0 || dt > life) continue;
          const p = along(paths[i], speed * dt); if (p) sw.put(p.x, p.y, p.z, 0.075);
        }
      }
      sw.end();
    });
  }

  // ---------- 7.3 the Bloch sphere: a spin tilted 60° from z, precessing about B ----------
  {
    const X = ST.bloch, O = V(X, -0.3, 0), R = 3.0, th = M.BLOCH.th * Math.PI / 180;
    const sg = asm('sphere', root, { title: "Sfera Bloch", sub: "setiap keadaan spin-½ ialah satu titik padanya" });
    const shell = part(sg, new THREE.SphereGeometry(R, 48, 32), { pal: 'paper', tone: 'lo', name: "Sfera Bloch", pos: O.toArray(), mat: shadeMat('paper', { opacity: 0.22 }) });
    shell.userData.noEdge = true;
    ring(sg, O.toArray(), R, { pal: 'dark', tone: 'lo', name: "Khatulistiwa: |+x⟩, |+y⟩, …", r: 0.014 }, [Math.PI / 2, 0, 0]);
    ring(sg, O.toArray(), R, { pal: 'dark', tone: 'lo', name: "Meridian", r: 0.012 });
    setArrow(arrow(sg, 'ink', { r: 0.025, head: 0.2, headR: 0.08, name: "paksi z" }), O.clone().add(V(0, -R - 0.4, 0)), V(0, 2 * R + 0.9, 0));
    const bg = asm('bfield', root, { title: "Medan magnet B", sub: "di sepanjang z: spin berputar mengelilinginya" });
    setArrow(arrow(bg, 'blue', { r: 0.06, head: 0.32, headR: 0.15, name: 'B' }), V(X - 4.6, -2.4, 0), V(0, 4.4, 0));
    const tg = asm('trace', root, { title: "Laluannya", sub: "bulatan pada kecondongan tetap: peluang atas dan bawah tidak pernah berubah" });
    ring(tg, [O.x, O.y + R * Math.cos(th), 0], R * Math.sin(th), { pal: 'red', tone: 'lo', name: "Bulatan presesi", r: 0.016 }, [Math.PI / 2, 0, 0]);
    const spg = asm('spin', root, { title: "Putaran", sub: "condong 60° daripada z: P(atas) = cos²30° = ¾" });
    const sv = arrow(spg, 'red', { r: 0.06, head: 0.34, headR: 0.15, name: "Arah spin" });
    const drop = rod(spg, { r: 0.01, pal: 'dark', tone: 'lo', name: "Komponen z-nya" });
    labels.push(mark('|↑⟩', () => O.clone().add(V(0.45, R + 0.55, 0))), mark('|↓⟩', () => O.clone().add(V(0.45, -R - 0.55, 0))),
      mark("|+<i>x</i>⟩", () => O.clone().add(V(R + 0.6, 0, 0)), 'tick'), mark("|−<i>x</i>⟩", () => O.clone().add(V(-R - 0.7, 0, 0)), 'tick'),
      { cls: 'vec blue', html: "<b><i>B</i></b>", at: () => V(X - 4.2, 2.3, 0) },
      live(() => V(X + 3.6, 3.4, 0), () => `<i>P</i>(↑) = cos<sup>2</sup>(θ/2) = ${M.P_UP.toFixed(2)}`, 'tick'));
    ups.push(s => {
      const ph = M.blochPhi(s.c), d = tmp.set(Math.sin(th) * Math.cos(ph), Math.cos(th), -Math.sin(th) * Math.sin(ph));
      setArrow(sv, O, d.clone().multiplyScalar(R));
      const tip = O.clone().addScaledVector(d, R); setRod(drop, tip, V(O.x, tip.y, 0));
    });
  }

  // ---------- 7.4 two identical particles in a box: bosons bunch, fermions avoid each other ----------
  {
    const X = ST.pair, W = 4.6, H = 0.45, y0 = -1.8;
    const surf = (cx, sign, pal, key, title, sub) => {
      const g = asm(key, root, { title, sub });
      const geo = new THREE.PlaneGeometry(W, W, 56, 56).rotateX(-Math.PI / 2), p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) p.setY(i, H * M.pairD((p.getX(i) + W / 2) / W, (W / 2 - p.getZ(i)) / W, sign));
      geo.translate(cx, y0, 0); geo.computeVertexNormals();
      const m = part(g, geo, { pal, tone: 'mid', name: `|ψ(x₁, x₂)|², ${sign > 0 ? 'symmetric' : 'antisymmetric'}`, mat: shadeMat(pal, { opacity: 0.88 }) });
      m.material = m.material.clone(); m.material.side = THREE.DoubleSide; m.userData.noEdge = true;
      part(g, box(W + 0.2, 0.06, W + 0.2, 0.02), { pal: 'board', tone: 'lo', name: "Satah x₁–x₂", pos: [cx, y0 - 0.05, 0] });
      return g;
    };
    const P = (cx, a, b, h = 0) => V(cx - W / 2 + a * W, y0 + h, W / 2 - b * W);
    const cxB = X - 3.2, cxF = X + 3.2;
    surf(cxB, 1, 'blue', 'bose', "Simetri: boson", "bertimbun di sepanjang x₁ = x₂");
    surf(cxF, -1, 'red', 'fermi', "Antisimetri: fermion", "sifar di sepanjang x₁ = x₂: ia tidak pernah berkongsi tempat");
    const dg = asm('diag', root, { title: "Garis x₁ = x₂", sub: "kedua-dua zarah di tempat yang sama" });
    for (const cx of [cxB, cxF]) dashes(dg, P(cx, 0, 0, 0.03), P(cx, 1, 1, 0.03), 30, undefined);
    const bb = bead(dg, 0.13, 'ink', "Kedua-duanya pada x", 'hi'), bf = bead(dg, 0.13, 'ink', "Kedua-duanya pada x", 'hi');
    labels.push(...[cxB, cxF].flatMap(cx => [mark("<i>x</i><sub>1</sub>", () => P(cx, 1.08, -0.04), 'tick'), mark("<i>x</i><sub>2</sub>", () => P(cx, -0.06, 1.06), 'tick')]),
      { cls: 'vec blue', html: 'bosons', at: () => P(cxB, 0.5, 1.15, 2.4) }, { cls: 'vec red', html: 'fermions', at: () => P(cxF, 0.5, 1.15, 2.4) },
      live(() => V(X, 2.9, 0), () => { const x = M.pairS(cur); return `kedua-duanya pada <i>x</i> = ${x.toFixed(2)}<i>L</i>:  ${M.pairD(x, x, 1).toFixed(2)}  lwn  ${M.pairD(x, x, -1).toFixed(2)}`; }, 'tick'));
    ups.push(s => {
      const x = M.pairS(s.c);
      bb.position.copy(P(cxB, x, x, H * M.pairD(x, x, 1) + 0.12));
      bf.position.copy(P(cxF, x, x, H * M.pairD(x, x, -1) + 0.12));
    });
  }

  // ---------- 7.5 entanglement: singlet pairs, Alice at 0°, Bob's analyzer swinging; the correlation against a local model ----------
  {
    const X = ST.bell, yF = 2.9, xA = X - 4.6, xB = X + 4.6, Rd = 0.75, flight = 1.0;
    const sg = asm('source', root, { title: "Sumber", sub: "pasangan spin dalam keadaan singlet, spin jumlah 0" });
    part(sg, box(0.8, 0.8, 0.8, 0.06), { pal: 'dark', tone: 'mid', name: "Sumber", pos: [X, yF, 0] });
    const dA = asm('alice', root, { title: "Penganalisis Alice", sub: "tetap, di sepanjang z (0°)" });
    const dB = asm('bob', root, { title: "Penganalisis Bob", sub: "berayun dari 0° ke 180°" });
    ring(dA, [xA, yF, 0], Rd, { pal: 'dark', tone: 'mid', name: "Pengesan Alice", r: 0.05 });
    ring(dB, [xB, yF, 0], Rd, { pal: 'dark', tone: 'mid', name: "Pengesan Bob", r: 0.05 });
    const axA = rod(dA, { r: 0.025, pal: 'ink', name: "Paksi Alice" }), axB = rod(dB, { r: 0.025, pal: 'ink', name: "Paksi Bob" });
    setRod(axA, V(xA, yF - Rd, 0.05), V(xA, yF + Rd, 0.05));
    const pg = asm('pairs', root, { title: "Pasangan", sub: "setiap keputusan rawak; bersama, berkorelasi" });
    const fA = bead(pg, 0.13, 'ink', "Zarah kepada Alice", 'hi'), fB = bead(pg, 0.13, 'ink', "Zarah kepada Bob", 'hi');
    const res = ['red', 'blue'].map(pal => [arrow(pg, pal, { r: 0.05, head: 0.22, headR: 0.1, name: pal === 'red' ? "Keputusan +" : "Keputusan −" }), arrow(pg, pal, { r: 0.05, head: 0.22, headR: 0.1, name: pal === 'red' ? "Keputusan +" : "Keputusan −" })]);
    const B = graphBoard(root, { at: [X - 4.5, -1.3, 0], x: [0, 180], y: [-1, 1], unit: [0.05, 1.9], grid: [45, 0.5], ticks: [45, 0.5], axes: true });
    const qg = asm('equantum', root, { title: "Mekanik kuantum", sub: "E(θ) = −cos θ" });
    curve(B, qg, M.E_Q, 0, 180, { r: 0.04, pal: 'red', name: "E = −cos θ" });
    const mk = bead(qg, 0.12, 'red', "Sekarang", 'hi'), mr = rod(qg, { r: 0.012, pal: 'dark', tone: 'lo', name: "θ sekarang" });
    const lg = asm('elocal', root, { title: "Model setempat", sub: "arahan tersembunyi dalam setiap zarah: paling baik garis lurus di sini" });
    curve(B, lg, M.E_LHV, 0, 180, { r: 0.03, pal: 'blue', tone: 'mid', name: "Pemboleh ubah tersembunyi setempat" });
    const dir = deg => V(Math.sin(deg * Math.PI / 180), Math.cos(deg * Math.PI / 180), 0);
    labels.push(mark("Alice", () => V(xA, yF + 1.25, 0), 'tick'), mark("Ladung", () => V(xB, yF + 1.25, 0), 'tick'),
      ...[0, 45, 90, 135, 180].map(d => ({ cls: 'tick', html: `${d}°`, at: () => B.P(d, -1.13) })),
      ...[-1, 0, 1].map(v => ({ cls: 'tick', html: `${v < 0 ? '−' : ''}${Math.abs(v)}`, at: () => B.P(-9, v) })),
      mark("<i>E</i>(θ)", () => B.P(10, 1.2), 'tick'), mark("θ = <i>b</i> − <i>a</i>", () => B.P(170, -1.13 - 0.25), 'tick'),
      { cls: 'vec red', html: "−cos θ", at: () => B.P(150, -0.55) }, { cls: 'vec blue', html: 'local', at: () => B.P(118, 0.62) },
      live(() => V(X, yF + 1.25, 0), () => { const d = M.bobDeg(cur); return `θ = ${d.toFixed(0)}°   <i>E</i> = ${M.E_Q(d).toFixed(2)}`; }, 'tick'));
    ups.push(s => {
      const t = M.phase(s.c, M.BELL.run), np = Math.round(M.BELL.run / M.BELL.period), k = Math.floor(t / M.BELL.period), w = t - k * M.BELL.period;
      const deg = M.bobDeg(s.c), db = dir(deg);
      setRod(axB, V(xB, yF, 0.05).addScaledVector(db, -Rd), V(xB, yF, 0.05).addScaledVector(db, Rd));
      fA.visible = fB.visible = w < flight;
      if (w < flight) { fA.position.set(X - (X - xA) * w / flight, yF, 0.1); fB.position.set(X + (xB - X) * w / flight, yF, 0.1); }
      const kk = w < flight ? (k + np - 1) % np : k, at = kk * M.BELL.period + flight;
      const r = M.bellPair(kk, M.bobDeg(at)), dbk = dir(M.bobDeg(at));
      [[r.A, xA, dir(0)], [r.B, xB, dbk]].forEach(([v, x, d], side) => {
        const show = v > 0 ? 0 : 1;
        res.forEach((pair, j) => { pair[side].visible = j === show; });
        setArrow(res[show][side], V(x, yF, 0.12).addScaledVector(d, -v * Rd * 0.55), d.clone().multiplyScalar(v * Rd * 1.1));
      });
      mk.position.copy(B.P(deg, M.E_Q(deg), 0.12));
      setRod(mr, B.P(deg, -1, 0.05), B.P(deg, M.E_Q(deg), 0.05));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}

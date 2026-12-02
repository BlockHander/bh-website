// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// The bonding triangle is graph paper from the kit; atoms are the molecules kit's balls (C ink, O red, N blue, H paper,
// Cl and F pale), bonds sticks that move. Color code: red for what the page is about (the triangle's marker and ionic
// corner, the force on a metal's layers, the π bonds that open, the water a condensation releases); blue for a second
// actor (the metallic corner and its electrons, a substance that conducts, the atoms of a second metal).
import * as THREE from 'three';
import { graphBoard, dot, putAt, rod, setRod, region, V } from '../kit.js';
import { part, box, cyl, arrow, setArrow, shadeMat, TONE } from '../engine/parts.js';
import { atom, ELEMENTS } from '../molecules.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { tri: 0, props: 28, alloy: 56, chain: 82, add: 108, cond: 138 };
const TAU = Math.PI * 2;
const { smooth, frac } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const unit = new THREE.SphereGeometry(1, 28, 18);
const ball = (parent, pal, r, name, tone = 'mid') => { const m = part(parent, unit, { pal, tone, name }); m.scale.setScalar(r); m.userData.home = null; return m; };
// an atom that moves: the kit's ball at stick-model size, left for update() to place
const mover = (parent, el, name, k = 0.62) => { const [pal, r] = ELEMENTS[el] ?? ELEMENTS.X; return ball(parent, pal, r * k, name ?? el); };
const stick = (parent, name = "Ikatan", r = 0.055) => rod(parent, { r, pal: 'dark', tone: 'lo', name });
// a stick between two atoms, or hidden (w: 0…1 grows it in from nothing)
const join = (m, a, b, w = 1) => { if (w < 0.02) { m.visible = false; return; } setRod(m, a.position, b.position); m.scale.x = m.scale.z = w; };
// a fade at both ends of a run u ∈ [0, 1]
const ends = (u, e = 0.06) => smooth(u / e) * (1 - smooth((u - 1 + e) / e));

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = M.tOf;
  const tmp = V(), tmp2 = V();

  // ---------- 2.4 the bonding triangle: average electronegativity against difference ----------
  {
    const X = ST.tri, ux = 2.5, uy = 2.1;
    const B = graphBoard(root, { at: [X - 4.6 - 0.5 * ux, -2.6, 0], x: [0.5, 4.3], y: [0, 3.5], unit: [ux, uy], grid: [0.1, 0.1], ticks: [0.5, 0.5] });
    const edge = x => Math.min(2 * (x - M.TRI.lo), 2 * (M.TRI.hi - x));
    const tg = asm('triangle', root, { title: "Segi tiga ikatan", sub: "setiap bahan perduaan mempunyai tempat di dalamnya" });
    const C = [[M.TRI.lo, 0], [M.TRI.hi, 0], M.TOP];
    C.forEach((p, i) => setRod(rod(tg, { r: 0.03, pal: 'ink', tone: 'mid', name: "Tepi segi tiga" }), B.P(...p, 0.04), B.P(...C[(i + 1) % 3], 0.04)));
    const ig = asm('ionicZone', root, { title: "Ionia", sub: "beza keelektronegatifan yang besar" });
    region(B, ig, { pal: 'red', opacity: 0.2, name: "Rantau ionik" }).set(() => M.ZONE.ionic, edge, M.TRI.lo + M.ZONE.ionic / 2, M.TRI.hi - M.ZONE.ionic / 2);
    const mg = asm('metalZone', root, { title: "Logam", sub: "keelektronegatifan rendah, perbezaan kecil" });
    region(B, mg, { pal: 'blue', opacity: 0.2, name: "Rantau logam" }).set(() => 0, x => Math.min(edge(x), M.ZONE.cov), M.TRI.lo, M.ZONE.split);
    const cg = asm('covZone', root, { title: "Kovalen", sub: "keelektronegatifan tinggi, perbezaan kecil" });
    region(B, cg, { pal: 'dark', opacity: 0.18, name: "Rantau kovalen" }).set(() => 0, x => Math.min(edge(x), M.ZONE.cov), M.ZONE.split, M.TRI.hi);
    const sg = asm('subs', root, { title: "Beberapa bahan", sub: "diletakkan daripada keelektronegatifan unsurnya" });
    for (const S of M.SUBS) putAt(B, dot(sg, { r: 0.07, pal: 'ink', name: M.plain(S.f) }), S.avg, S.d, 0.07);
    const kg = asm('marker', root, { title: "Bahan sekarang", sub: "purata melintang, beza menegak" });
    const mk = dot(kg, { r: 0.15, pal: 'red', name: "Bahan ini" });
    const vr = rod(kg, { r: 0.018, pal: 'red', tone: 'mid', name: "Bezanya" }), hr = rod(kg, { r: 0.018, pal: 'red', tone: 'mid', name: "Puratanya" });
    // the three limits, drawn beside their corners: a lattice of ions, a metal's cations in electrons, a molecule
    const lg = asm('ionModel', root, { title: "Had ionik: kekisi ion", sub: "elektron dipindahkan, ion dipegang oleh tarikan" });
    const L0 = B.P(M.TOP[0] + 0.75, M.TOP[1] - 0.25);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 2; k++) { const an = (i + j + k) % 2; ball(lg, an ? 'red' : 'paper', an ? 0.21 : 0.14, an ? "Anion" : "Kation").position.set(L0.x + i * 0.42, L0.y + j * 0.42 - 0.5, -k * 0.42); }
    const eg = asm('metalModel', root, { title: "Had logam", sub: "kation dalam lautan elektron yang dikongsi" });
    const M0 = B.P(0.75, 2.35);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) ball(eg, 'dark', 0.19, "Kation logam").position.set(M0.x + i * 0.46, M0.y + j * 0.46, 0);
    const sea = Array.from({ length: 10 }, (_, k) => ball(eg, 'blue', 0.06, "Elektron ternyahtempat", 'hi'));
    const vg = asm('covModel', root, { title: "Had kovalen: sebuah molekul", sub: "sepasang elektron yang dikongsi sama rata" });
    const V0 = B.P(3.6, 1.55);
    atom(vg, 'Cl', [V0.x, V0.y, 0], { scale: 0.8 }); atom(vg, 'Cl', [V0.x + 0.75, V0.y, 0], { scale: 0.8 });
    labels.push(...B.tickLabels({ xName: "keelektronegatifan purata", yName: "Δ keelektronegatifan", skipX: [0.5], skipY: [3.5] }),
      mark('ionic', () => B.P(M.TOP[0], 2.3), 'board'), mark("kovalen berkutub", () => B.P(M.TOP[0] + 0.2, 1.1), 'board'),
      mark('metallic', () => B.P(1.35, 0.2), 'board'), mark('covalent', () => B.P(3.05, 0.2), 'board'),
      mark("Cs", () => B.P(M.TRI.lo, 0).add(V(-0.05, -0.62, 0)), 'tick'), mark('F', () => B.P(M.TRI.hi, 0).add(V(0, -0.62, 0)), 'tick'), mark('CsF', () => B.P(...M.TOP).add(V(-0.55, 0.15, 0)), 'tick'),
      mark('metal', () => V(M0.x + 0.46, M0.y - 0.45, 0), 'tick'), mark('ions', () => V(L0.x + 0.42, L0.y - 0.95, 0), 'tick'), mark('molecule', () => V(V0.x + 0.37, V0.y - 0.5, 0), 'tick'),
      ...M.SUBS.map(S => mark(S.f, () => B.P(S.avg, S.d).add(V(0.12, 0.22, 0)), 'tick')),
      live(() => { const S = M.triNow(t(cur, 'tri')); return B.P(S.avg, S.d).add(V(0.55, 0.75, 0)); }, () => M.triNow(t(cur, 'tri')).f, "vec red"));
    let cur = { c: 0 };
    ups.push(s => {
      cur = s;
      const c = t(s, 'tri'), { i, j, u } = M.triAt(c), A = M.SUBS[i], Bn = M.SUBS[j];
      const x = A.avg + (Bn.avg - A.avg) * u, y = A.d + (Bn.d - A.d) * u;
      putAt(B, mk, x, y, 0.12); setRod(vr, B.P(x, 0, 0.06), B.P(x, y, 0.06)); setRod(hr, B.P(0.5, y, 0.06), B.P(x, y, 0.06)); hr.visible = hr.visible && y > 0.02;
      sea.forEach((e, k) => e.position.set(M0.x - 0.2 + ((k * 0.29 + c * 0.25) % 1.32), M0.y - 0.05 + 0.56 * frac(k * 0.37) + 0.08 * Math.sin(c * 1.7 + k), 0.25));
    });
  }

  // ---------- 2.4 properties from bonding: four solids heated; they melt in turn, and some conduct ----------
  {
    const X = ST.props, S = 1.5, y0 = -1.6, xs = [-5.4, -1.8, 1.8, 5.4];
    const hg = asm('plate', root, { title: "Plat pemanas", sub: `daripada ${M.HEAT.lo} °C ke ${M.HEAT.hi} °C dan kembali` });
    part(hg, box(14.6, 0.35, 2.6, 0.05), { pal: 'dark', tone: 'mid', name: "Plat pemanas", pos: [X, y0 - 0.18, 0] });
    const glow = shadeMat('glow'), off = shadeMat('paper');
    const items = M.SOLIDS.map((Sd, k) => {
      const g = asm(Sd.key, root, { title: `${Sd.name[0].toUpperCase()}${Sd.name.slice(1)}, ${M.plain(Sd.f)}`, sub: `${Sd.type}: lebur pada ${Sd.mp} °C` });
      const cx = X + xs[k];
      const blk = part(g, box(S, S, S, 0.06), { pal: ['ink', 'paper', 'dark', 'base'][k], tone: 'mid', name: Sd.name }); blk.userData.home = null;
      // a test circuit: two probes and a bulb above
      const probes = [-0.35, 0.35].map(dx => { const m = part(g, cyl(0.035, 2.0, 10), { pal: 'dark', tone: 'lo', name: "Prob" }); m.userData.home = null; return [m, dx]; });
      part(g, cyl(0.02, 0.7, 8).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "Dawai", pos: [cx, y0 + S + 1.75, 0] });
      const bulb = part(g, unit, { pal: 'paper', tone: 'mid', name: "Mentol", pos: [cx, y0 + S + 2.15, 0] }); bulb.scale.setScalar(0.28);
      return { Sd, cx, blk, probes, bulb };
    });
    labels.push(...items.map(({ Sd, cx }) => mark(Sd.f, () => V(cx, y0 - 0.75, 1.4), 'board')),
      ...items.map(({ Sd, cx }) => mark(Sd.type, () => V(cx, y0 - 1.25, 1.4), 'tick')),
      live(() => V(X, y0 + S + 3.2, 0), () => `${M.heatT(t(cur, 'props')).toFixed(0)} °C`, 'board'));
    let cur = { c: 0 };
    ups.push(s => {
      cur = s;
      const T = M.heatT(t(s, 'props'));
      for (const { Sd, cx, blk, probes, bulb } of items) {
        const m = M.molten(Sd, T), h = S * (1 - 0.78 * m), w = S * (1 + 0.45 * m);
        blk.scale.set(w / S, h / S, w / S); blk.position.set(cx, y0 + h / 2, 0);
        for (const [p, dx] of probes) p.position.set(cx + dx, y0 + h - 0.25 + 1.0, 0);
        const on = M.conducts(Sd, T);
        bulb.material = on ? glow : off;
      }
    });
  }

  // ---------- 2.4 alloys: the same push slides a pure metal's layers, but jams an alloy's ----------
  {
    const X = ST.alloy, cols = 7, rows = 5, sp = 0.6;
    const panels = [{ key: 'pure', dx: -3.2, title: "Logam tulen", sub: "atom serupa dalam lapisan teratur: ia menggelongsor", jam: 1 },
      { key: 'alloy', dx: 3.2, title: "Sebuah aloi", sub: "atom yang berlainan saiz memecahkan lapisan", jam: M.ALLOY.jam }];
    const BIG = new Set(['1,1', '4,0', '2,3', '5,2', '0,4', '6,4', '3,1']);
    const fg = asm('force', root, { title: "Daya pada lapisan atas", sub: "tolakan yang sama pada kedua-duanya" });
    const sets = panels.map(P => {
      const g = asm(P.key, root, { title: P.title, sub: P.sub });
      const cx = X + P.dx, x0 = cx - (cols - 1) / 2 * sp, y0 = -(rows - 1) / 2 * sp;
      part(g, box(cols * sp + 0.5, rows * sp + 0.5, 0.04, 0.02), { pal: 'board', tone: 'faint', name: "Lapisan", pos: [cx, 0, -0.45] });
      const moving = [];
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
        const big = P.key === 'alloy' && BIG.has(`${i},${j}`);
        const m = ball(g, big ? 'blue' : 'dark', big ? 0.34 : 0.27, big ? "Atom unsur yang ditambah" : "Atom logam");
        const p = V(x0 + i * sp, y0 + j * sp, 0); m.position.copy(p);
        if (j >= 3) moving.push([m, p]);
      }
      const a = arrow(fg, 'red', { r: 0.06, head: 0.3, headR: 0.16, name: "Daya" });
      labels.push(mark(P.title, () => V(cx, rows * sp / 2 + 0.75, 0), 'board'));
      return { P, moving, a, x0, y0 };
    });
    labels.push(mark("lapisan menggelongsor: boleh ditempa, mulur", () => V(X - 3.2, -2.3, 0)), mark("lapisan tersekat: lebih keras, lebih kuat", () => V(X + 3.2, -2.3, 0)));
    ups.push(s => {
      const c = t(s, 'alloy');
      for (const { P, moving, a, x0, y0 } of sets) {
        const dx = M.slideAt(c, P.jam) * sp;
        for (const [m, p] of moving) m.position.set(p.x + dx, p.y, p.z);
        const push = (1 - Math.cos(TAU * c / M.ALLOY.run)) / 2;
        setArrow(a, tmp.set(x0 - 1.5 + dx, y0 + 3.5 * sp, 0.3), tmp2.set(0.4 + 0.7 * Math.sin(Math.PI * Math.min(push * 1.2, 1)) + 0.1, 0, 0));
      }
    });
  }

  // ---------- 2.4 polymers: monomers join one at a time into a long chain ----------
  {
    const X = ST.chain, n = M.CHAIN.n, x0 = X - 4.6, step = 0.4;
    const cg = asm('chainP', root, { title: "Rantai polimer", sub: "satu monomer demi satu monomer: sebuah makromolekul" });
    const beads = Array.from({ length: n }, () => ball(cg, 'ink', 0.16, "Unit berulang"));
    const links = Array.from({ length: n - 1 }, () => stick(cg, "Ikatan kovalen dalam rantai", 0.06));
    const pg = asm('pool', root, { title: "Monomer", sub: "molekul kecil, masing-masing boleh bercantum dengan dua yang lain" });
    const pool = Array.from({ length: 7 }, (_, k) => { const a = ball(pg, 'ink', 0.17, "Monomer"), b = ball(pg, 'ink', 0.17, "Monomer"), l = stick(pg, "Ikatan ganda dua C=C", 0.05); return { a, b, l, k }; });
    const at = (k, c) => V(x0 + k * step, 0.45 * Math.sin(k * 0.55 + TAU * c / M.CHAIN.run * 2) + 0.14 * (k % 2 ? 1 : -1), 0);
    labels.push(live(() => V(X, 2.6, 0), () => { const c = t(cur, 'chain'); return `${M.chainN(c)} monomer · <i>M</i><sub>r</sub> ≈ ${(M.chainN(c) * M.M_ETHENE).toFixed(0)}`; }, 'board'));
    let cur = { c: 0 };
    ups.push(s => {
      cur = s;
      const c = t(s, 'chain'), N = M.chainN(c), j = M.chainJoin(c), f = M.chainFade(c);
      beads.forEach((b, k) => {
        if (k > N) { b.visible = false; return; }
        b.visible = true;
        const p = at(k, c);
        if (k === N) p.add(V(0.6, 2.4, 0).multiplyScalar(1 - j));   // the next one, on its way in
        b.position.copy(p); b.scale.setScalar(0.16 * f * (k === N ? smooth(j * 3) : 1) + 1e-3);
      });
      links.forEach((l, k) => join(l, beads[k], beads[k + 1], k + 1 < N ? f : k + 1 === N ? f * smooth((j - 0.85) / 0.15) : 0));
      for (const { a, b, l, k } of pool) {
        const ph = TAU * (c / M.CHAIN.run + k / 7), cx = X - 4.4 + k * 1.45 + 0.3 * Math.sin(ph * 2), cy = -2.4 + 0.25 * Math.cos(ph * 3);
        a.position.set(cx - 0.22 * Math.cos(ph), cy - 0.22 * Math.sin(ph), 0.2); b.position.set(cx + 0.22 * Math.cos(ph), cy + 0.22 * Math.sin(ph), 0.2);
        join(l, a, b);
      }
    });
  }

  // ---------- 2.4 addition polymerization: three ethenes, three chloroethenes; π bonds open, monomers join ----------
  {
    const X = ST.add, U = 0.62;                       // world meters per ångström
    const rows = [{ key: 'pe', y: 2.2, X: 'H', title: "Etena → poli(etena)", sub: "ikatan π C=C terbuka; ikatan σ menyambung monomer" },
      { key: 'pvc', y: -2.8, X: 'Cl', title: "Kloroetena → poli(kloroetena)", sub: "sama, dengan Cl pada setiap karbon selang satu" }];
    const pig = asm('piBonds', root, { title: "Ikatan π", sub: "ikatan kedua bagi setiap C=C: ia terbuka untuk bercantum dengan monomer seterusnya" });
    const lkg = asm('newBonds', root, { title: "Ikatan C–C baharu", sub: "antara monomer, dibuat daripada elektron π yang terbuka" });
    const rug = asm('repeat', root, { title: "Unit berulang", sub: "—CH₂—CHX—, ditulis dalam kurungan dengan n" });
    const R = rows.map(rw => {
      const g = asm(rw.key, root, { title: rw.title, sub: rw.sub });
      const mons = [0, 1, 2].map(i => {
        const c1 = mover(g, 'C', "Karbon"), c2 = mover(g, 'C', "Karbon");
        const subs = [0, 1, 2, 3].map(k => mover(g, k === 0 ? rw.X : 'H', k === 0 && rw.X === 'Cl' ? "Klorin" : "Hidrogen"));
        const sig = stick(g, "Ikatan σ C–C"), pi = stick(pig, "ikatan π"), sb = subs.map(() => stick(g, "Ikatan kepada H atau Cl"));
        return { c1, c2, subs, sig, pi, sb, i };
      });
      const links = [0, 1].map(() => stick(lkg, "Ikatan C–C baharu")), stubs = [0, 1].map(() => stick(lkg, "Ikatan kepada bahagian rantai yang lain"));
      const brk = [0, 1].map(() => rod(rug, { r: 0.03, pal: 'ink', tone: 'hi', name: "Pendakap" }));
      return { rw, mons, links, stubs, brk };
    });
    labels.push(...rows.map(rw => mark(rw.title, () => V(X, rw.y + 2.0, 0), 'board')),
      ...rows.map(rw => live(() => V(X + 2.45, rw.y - 1.55, 0), () => M.addU(t(cur, 'add')) > 0.97 ? "<i>n</i>" : '', "vec red")));
    let cur = { c: 0 };
    ups.push(s => {
      cur = s;
      const c = t(s, 'add'), k = M.addU(c), pl = M.piLeft(c);
      const gap = (4.8 + (3.08 - 4.8) * k) * U, cc = (1.34 + (1.54 - 1.34) * k) * U, ang = (60 + 30 * k) * Math.PI / 180;
      for (const { rw, mons, links, stubs, brk } of R) {
        for (const m of mons) {
          const mx = X + (m.i - 1) * gap, y = rw.y;
          m.c1.position.set(mx - cc / 2, y, 0); m.c2.position.set(mx + cc / 2, y, 0);
          // substituents: up-left, down-left on carbon 1; up-right, down-right on carbon 2
          const dirs = [[-Math.cos(ang), Math.sin(ang)], [-Math.cos(ang), -Math.sin(ang)], [Math.cos(ang), Math.sin(ang)], [Math.cos(ang), -Math.sin(ang)]];
          m.subs.forEach((a, q) => { const base = q < 2 ? m.c1 : m.c2, L = (q === 0 && rw.X === 'Cl' ? 1.77 : 1.09) * U * 1.15; a.position.set(base.position.x + dirs[q][0] * L, y + dirs[q][1] * L, 0); join(m.sb[q], base, a); });
          // the double bond: σ along the axis, π beside it; as π opens the σ moves to the center line
          const off = 0.07 * pl;
          setRod(m.sig, tmp.set(m.c1.position.x, y - off, 0), tmp2.set(m.c2.position.x, y - off, 0));
          if (pl > 0.03) { setRod(m.pi, tmp.set(m.c1.position.x, y + off, 0), tmp2.set(m.c2.position.x, y + off, 0)); m.pi.scale.x = m.pi.scale.z = pl; } else m.pi.visible = false;
        }
        const w = smooth((k - 0.8) / 0.2);
        links.forEach((l, q) => join(l, mons[q].c2, mons[q + 1].c1, w));
        setRod(stubs[0], tmp.copy(mons[0].c1.position), tmp2.copy(mons[0].c1.position).add(V(-0.75 * w, 0, 0))); stubs[0].visible = w > 0.05;
        setRod(stubs[1], tmp.copy(mons[2].c2.position), tmp2.copy(mons[2].c2.position).add(V(0.75 * w, 0, 0))); stubs[1].visible = w > 0.05;
        // brackets across the bonds either side of the middle monomer
        const bw = smooth((k - 0.92) / 0.08);
        [[mons[0].c2, mons[1].c1], [mons[1].c2, mons[2].c1]].forEach(([a, b], q) => { const x = (a.position.x + b.position.x) / 2; setRod(brk[q], tmp.set(x, rw.y - 1.2, 0.1), tmp2.set(x, rw.y + 1.2, 0.1)); brk[q].visible = bw > 0.05; brk[q].scale.y *= bw; });
      }
    });
  }

  // ---------- (HL) condensation polymers: a polyester and a polyamide, each link giving off a water molecule ----------
  {
    const X = ST.cond;
    const rows = [{ key: 'ester', y: 2.2, end: 'O', title: "Poliester: diasid + diol", sub: "C(=O)OH + HO– → C(=O)O– + H₂O" },
      { key: 'amide', y: -2.8, end: 'N', title: "Poliamida: diasid + diamina", sub: "C(=O)OH + H₂N– → C(=O)NH– + H₂O" }];
    const wg = asm('water', root, { title: "Air, dibebaskan", sub: "satu molekul bagi setiap pautan yang terbentuk" });
    const lg = asm('links', root, { title: "Pautan baharu", sub: "ester –COO– atau amida –CONH–" });
    const R = rows.map(rw => {
      const g = asm(rw.key, root, { title: rw.title, sub: rw.sub });
      const acid = part(g, box(2.4, 0.5, 0.5, 0.08), { pal: 'base', tone: 'mid', name: "Diasid" }); acid.userData.home = null;
      const other = part(g, box(2.4, 0.5, 0.5, 0.08), { pal: 'paper', tone: 'mid', name: rw.end === 'O' ? "Diol" : "Diamina" }); other.userData.home = null;
      const Cc = mover(g, 'C', "Karbon kumpulan asid", 0.75), Od = mover(g, 'O', "Oksigen C=O", 0.75), Ow = mover(wg, 'O', "Oksigen daripada –OH (keluar sebagai air)", 0.75), Ha = mover(wg, 'H', "H daripada asid (keluar sebagai air)", 0.75);
      const Xe = mover(g, rw.end, rw.end === 'O' ? "Oksigen alkohol" : "Nitrogen amina", 0.75), Hx = mover(wg, 'H', "H daripada alkohol atau amina (keluar dalam air)", 0.75);
      const Hn = rw.end === 'N' ? mover(g, 'H', "H yang kekal pada N", 0.75) : null;
      const b = { body: stick(g, "Ikatan"), cd1: stick(g, 'C=O'), cd2: stick(g, 'C=O'), cw: stick(g, "Ikatan C–OH (putus)"), wh: stick(wg, 'O–H'), wh2: stick(wg, "O–H (baharu)"), xh: stick(g, "Ikatan kepada H yang keluar"), body2: stick(g, "Ikatan"), link: stick(lg, rw.end === 'O' ? "Pautan ester C–O" : "Pautan amida C–N"), hn: Hn ? stick(g, 'N–H') : null };
      return { rw, acid, other, Cc, Od, Ow, Ha, Xe, Hx, Hn, b };
    });
    labels.push(...rows.map(rw => mark(rw.title, () => V(X, rw.y + 1.85, 0), 'board')),
      ...rows.map(rw => live(() => V(X + 0.3, rw.y + 1.05, 0.4), () => M.condU(t(cur, 'cond')) > 0.95 ? (rw.end === 'O' ? "pautan ester" : "pautan amida") : '', "vec red")),
      ...rows.map(rw => live(() => V(X + 1.3, rw.y - 1.7, 0.4), () => { const w = M.waterOut(t(cur, 'cond')); return w > 0.3 ? "H<sub>2</sub>O" : ''; }, "vec red")));
    let cur = { c: 0 };
    ups.push(s => {
      cur = s;
      const c = t(s, 'cond'), u = frac(c / M.COND.run), k = M.condU(c), wo = M.waterOut(c);
      // the swap: 0 before the reaction, 1 once the water has formed (back to 0 in the hydrolysis at the run's end)
      const sw = smooth((u - M.COND.swap[0]) / (M.COND.swap[1] - M.COND.swap[0])) * (1 - smooth((u - M.COND.back[0]) / (M.COND.back[1] - M.COND.back[0])));
      for (const { rw, acid, other, Cc, Od, Ow, Ha, Xe, Hx, Hn, b } of R) {
        const y = rw.y, apart = 1.4 * (1 - Math.min(k / 0.6, 1)), xa = X - 1.45 - apart, xo = X + 1.45 + apart;
        acid.position.set(xa - 1.2 - 0.25, y, 0); other.position.set(xo + 1.2 + 0.25, y, 0);
        Cc.position.set(xa, y, 0); Od.position.set(xa - 0.15, y + 0.8, 0);
        Xe.position.set(xo, y, 0);
        if (Hn) Hn.position.set(xo + 0.1, y - 0.75, 0);
        // before: the –OH on the acid, H on the alcohol or amine; after: those three as water, drifting down and away
        const mid = (xa + xo) / 2, wy = y - 1.0 - 0.8 * wo, wx = mid + 0.6 * wo, fade = 1 - smooth((wo - 0.75) / 0.25);
        Ow.position.lerpVectors(tmp.set(xa + 0.75, y + 0.05, 0), tmp2.set(wx, wy, 0), sw);
        Ha.position.lerpVectors(tmp.set(xa + 1.2, y + 0.45, 0), tmp2.set(wx - 0.5, wy - 0.3, 0), sw);
        Hx.position.lerpVectors(tmp.set(xo - 0.55, y + 0.45, 0), tmp2.set(wx + 0.5, wy - 0.3, 0), sw);
        for (const a of [Ow, Ha, Hx]) a.scale.setScalar((a === Ow ? 0.32 * 0.75 : 0.22 * 0.75) * Math.max(fade, 0.001));
        setRod(b.body, tmp.set(xa - 0.25, y, 0), Cc.position); setRod(b.body2, tmp.set(xo + 0.25, y, 0), Xe.position);
        setRod(b.cd1, tmp.copy(Cc.position).add(V(-0.06, 0, 0)), tmp2.copy(Od.position).add(V(-0.06, 0, 0))); setRod(b.cd2, tmp.copy(Cc.position).add(V(0.06, 0, 0)), tmp2.copy(Od.position).add(V(0.06, 0, 0)));
        join(b.cw, Cc, Ow, 1 - smooth(sw * 2)); join(b.xh, Xe, Hx, 1 - smooth(sw * 2));
        join(b.wh, Ow, Ha, fade); join(b.wh2, Ow, Hx, smooth(sw * 2 - 1) * fade);
        join(b.link, Cc, Xe, smooth((k - 0.7) / 0.3));
        if (Hn) join(b.hn, Xe, Hn);
      }
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}

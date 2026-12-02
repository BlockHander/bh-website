// The figure: one scene per topic, spread along +x, the camera flying between them page by page.
// Graph paper from the kit for spectra and plots; atoms from the molecules kit; shells as rings with electrons riding them.
// Colour code: red for the thing the page is about (the average, the valence shell, the electron that moves), blue for a
// second actor (core electrons, the other substance).
import * as THREE from 'three';
import { graphBoard, bars, liveCurve, dot, putAt, rod, setRod, V } from '../kit.js';
import { part, box, cyl, lines, shadeMat, TONE } from '../engine/parts.js';
import { atom, bond } from '../molecules.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene stands
export const ST = { mole: 0, ms: 26, comp: 52, mix: 78, shell: 104, pes: 130, trend: 158, ionic: 188 };
const SHELL_AT = ST.shell - 1.6;             // the shell-model atom's nucleus
const TAU = Math.PI * 2;

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const sphereGeo = new THREE.SphereGeometry(1, 22, 14);          // unit sphere: scaled to each ball's radius
const ball = (parent, r, pal, name, tone = 'mid') => { const m = part(parent, sphereGeo, { pal, tone, name }); m.scale.setScalar(r); m.userData.home = null; return m; };
const ring = (parent, R, name = "Capa", pal = 'dark') => part(parent, new THREE.TorusGeometry(R, 0.012, 6, 120), { pal, tone: 'lo', name });
const mats = { red: shadeMat('red'), blue: shadeMat('blue'), ink: shadeMat('ink'), paper: shadeMat('paper'), dark: shadeMat('dark') };
const sup = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];

  // ---------- 1.1 equal numbers of C and Mg atoms on two scale pans ----------
  {
    const X = ST.mole, PANR = 1.4, gx = [-2.3, 2.3], PAN_Y = -0.9;
    const sc = asm('scales', root, { title: "Dos balanzas", sub: "cada una pesa su propio montón" });
    const piles = [asm('pileC', root, { title: "Átomos de carbono", sub: `${M.MASS.C} g por mol` }), asm('pileMg', root, { title: "Átomos de magnesio", sub: `${M.MASS.Mg} g por mol` })];
    const S = M.MOLE.els.map((el, i) => {
      const x = X + gx[i];
      part(sc, box(2.4, 0.34, 1.8, 0.06), { pal: 'base', tone: 'lo', pos: [x, -2.4, 0], name: "Balanza" });
      const post = part(sc, cyl(0.09, 1, 16), { pal: 'dark', tone: 'lo', name: "Balanza" }); post.userData.home = null;
      const pan = part(sc, cyl(PANR, 0.08, 48), { pal: 'paper', tone: 'mid', name: "Platillo" }); pan.userData.home = null;
      // the pile, filled from the centre out and layer by layer
      const r = 0.45 * { C: 0.34, Mg: 0.46 }[el], pts = [];
      for (let L = 0; L < 6; L++) {
        const ox = L % 2 ? r : 0, oz = L % 2 ? r / Math.sqrt(3) : 0, lim = PANR - r - L * r * 0.9;
        for (let a = -9; a <= 9; a++) for (let b = -9; b <= 9; b++) {
          const px = (a + b / 2) * 2 * r + ox, pz = b * Math.sqrt(3) * r + oz, d = Math.hypot(px, pz);
          if (d <= lim) pts.push([px, r + L * 1.633 * r, pz, L * 100 + d]);
        }
      }
      pts.sort((p, q) => p[3] - q[3]);
      const atoms = pts.slice(0, M.MOLE.balls).map(([px, py, pz]) => { const m = atom(piles[i], el, [0, 0, 0], { scale: 0.45 }); m.userData.home = null; return { m, px, py, pz }; });
      return { el, x, post, pan, atoms, mass: 0 };
    });
    labels.push(...S.map(s => mark(`${s.el} · ${M.MASS[s.el]} g/mol`, () => V(s.x - 1.0, 1.75, 0), 'board')),
      ...S.map(s => live(() => V(s.x - 0.3, -2.4, 0.95), () => `${s.mass.toFixed(2)} g`, 'board')),
      live(() => V(X - 0.95, 2.45, 0), () => `${M.moleN(lastC).toFixed(3)} mol de cada uno`, 'board'));
    let lastC = 0;
    ups.push(st => {
      lastC = st.c;
      const t = st.c % (M.MOLE.run + M.MOLE.rest), n = M.moleN(st.c);
      for (const s of S) {
        s.mass = n * M.MASS[s.el];
        const y = PAN_Y - s.mass * 0.014;
        s.pan.position.set(s.x, y, 0);
        setRod(s.post, V(s.x, -2.25, 0), V(s.x, y - 0.04, 0));
        s.atoms.forEach((a, i) => {
          const t0 = (i + 1) * M.MOLE.run / M.MOLE.balls, u = (t - t0) / 0.32;
          a.m.visible = u >= 0;
          if (a.m.visible) a.m.position.set(s.x + a.px, y + 0.04 + a.py + 2.6 * Math.max(0, 1 - u) ** 2, a.pz);
        });
      }
    });
  }

  // ---------- 1.2 the mass spectrum of magnesium, built one ion at a time ----------
  {
    const X = ST.ms, ux = 1.5;
    const B = graphBoard(root, { at: [X - 24.75 * ux, -2.1, 0], x: [22.5, 27], y: [0, 100], unit: [ux, 0.042], grid: [0.5, 10], ticks: [1, 25], axes: false });
    lines(root, [...B.P(22.5, 0, 0.004).toArray(), ...B.P(27, 0, 0.004).toArray(), ...B.P(22.5, 0, 0.004).toArray(), ...B.P(22.5, 100, 0.004).toArray()], COLOR.axis);
    const pk = asm('peaks', root, { title: "Los picos", sub: "uno por isótopo: altura = proporción de los átomos" });
    const bs = bars(B, pk, 3, { pal: 'dark', tone: 'mid', depth: 0.12, opacity: 1, name: "Pico" });
    const flash = dot(pk, { pal: 'red', r: 0.09, name: "El último ion" });
    const av = asm('avg', root, { title: "La masa atómica promedio", sub: "la media ponderada por abundancia de los picos" });
    const avl = rod(av, { r: 0.03, pal: 'red', name: "Promedio acumulado" });
    const tru = rod(av, { r: 0.012, pal: 'blue', tone: 'mid', name: "Masa atómica promedio" });
    setRod(tru, B.P(M.MG_AVG, 0, 0.03), B.P(M.MG_AVG, 100, 0.03));
    let n = [0, 0, 0], tot = 0;
    const h = i => tot ? 100 * n[i] / tot : 0;
    labels.push(...B.tickLabels({ xName: "masa (uma)", yName: "% de abundancia" }),
      ...M.MG_ISO.map((iso, i) => live(() => B.P(iso.m - 0.22, h(i) + 9), () => `<sup>${iso.A}</sup>Mg`)),
      live(() => tot ? B.P(M.msAvg(n) + 0.12, 92) : null, () => `average ${M.msAvg(n).toFixed(2)}`, 'board'));
    ups.push(st => {
      n = M.msCounts(st.c); tot = n[0] + n[1] + n[2];
      bs.set(M.MG_ISO.map((iso, i) => [iso.m - 0.08, iso.m + 0.08, h(i)]));
      avl.visible = tot > 0;
      if (tot) setRod(avl, B.P(M.msAvg(n), 0, 0.08), B.P(M.msAvg(n), 100, 0.08));
      const last = M.msLast(st.c);
      flash.visible = last >= 0 && tot < M.MS.ions;
      if (flash.visible) putAt(B, flash, M.MG_ISO[last].m, h(last), 0.16);
    });
  }

  // ---------- 1.3 ethene and cyclopropane: both come apart into CH2 units ----------
  {
    const X = ST.comp, U = 0.85;
    const makeUnits = (g, Cs, Hs, dirs) => Cs.map((c, k) => {
      const u = new THREE.Group(); g.add(u);
      atom(u, 'C', c.clone().multiplyScalar(U).toArray(), { scale: 0.6 });
      for (const h of Hs[k]) { atom(u, 'H', h.clone().multiplyScalar(U).toArray(), { scale: 0.6 }); bond(u, c.clone().multiplyScalar(U), h.clone().multiplyScalar(U), { r: 0.045 }); }
      return { u, c: c.clone().multiplyScalar(U), dir: dirs[k] };
    });
    // ethene: planar, C=C 1.33 Å, C–H 1.09 Å, H–C–C 121°
    const eg = asm('ethene', root, { title: "Eteno, C₂H₄", sub: "masa molar 28.05 g/mol" }); eg.position.set(X - 2.5, 0.2, 0);
    const eC = [V(-0.665, 0, 0), V(0.665, 0, 0)], eH = eC.map(c => [-1, 1].map(s => c.clone().add(V(Math.sign(c.x) * 1.09 * Math.cos(1.025), s * 1.09 * Math.sin(1.025), 0))));
    const eU = makeUnits(eg, eC, eH, [V(-1, 0, 0), V(1, 0, 0)]);
    const eB = [rod(eg, { r: 0.045, pal: 'dark', tone: 'lo', name: "Doble enlace C=C" }), rod(eg, { r: 0.045, pal: 'dark', tone: 'lo', name: "Doble enlace C=C" })];
    // cyclopropane: a triangle of C (C–C 1.51 Å), two H on each, above and below the ring
    const cg = asm('cyclo', root, { title: "Ciclopropano, C₃H₆", sub: "masa molar 42.08 g/mol" }); cg.position.set(X + 0.9, 0.2, 0);
    const R = 1.51 / Math.sqrt(3), dirs = [0, 1, 2].map(k => V(Math.cos(TAU * k / 3 + Math.PI / 2), Math.sin(TAU * k / 3 + Math.PI / 2), 0));
    const cC = dirs.map(d => d.clone().multiplyScalar(R)), cH = cC.map((c, k) => [-1, 1].map(s => c.clone().addScaledVector(dirs[k], 1.08 * Math.cos(1.0)).add(V(0, 0, s * 1.08 * Math.sin(1.0)))));
    const cU = makeUnits(cg, cC, cH, dirs);
    const cB = [0, 1, 2].map(() => rod(cg, { r: 0.045, pal: 'dark', tone: 'lo', name: "enlace C–C" }));
    // the mass bar: the same split for both
    const mb = asm('massbar', root, { title: "Composición en masa", sub: `${M.PCT_C.toFixed(1)} % C, ${(100 - M.PCT_C).toFixed(1)} % H, en ambos` });
    const HB = 3.2, bx = X + 3.9, by = -1.6;
    part(mb, box(0.6, HB * M.PCT_C / 100, 0.6, 0.02), { pal: 'red', tone: 'mid', pos: [bx, by + HB * M.PCT_C / 200, 0], name: "Carbono" });
    part(mb, box(0.6, HB * (1 - M.PCT_C / 100), 0.6, 0.02), { pal: 'blue', tone: 'mid', pos: [bx, by + HB * (1 + M.PCT_C / 100) / 2, 0], name: "Hidrógeno" });
    let sp = 0;
    labels.push(mark("C<sub>2</sub>H<sub>4</sub>", () => V(X - 2.85, -1.75, 0), 'board'), mark("C<sub>3</sub>H<sub>6</sub>", () => V(X + 0.55, -1.75, 0), 'board'),
      mark(`C ${M.PCT_C.toFixed(1)} %`, () => V(bx + 0.4, by + HB * M.PCT_C / 200, 0), 'board'), mark(`H ${(100 - M.PCT_C).toFixed(1)} %`, () => V(bx + 0.4, by + HB * (1 + M.PCT_C / 100) / 2, 0), 'board'),
      live(() => sp > 0.6 ? V(X - 1.75, 2.35, 0) : null, () => "ambos son (CH<sub>2</sub>)<sub><i>n</i></sub>: fórmula empírica CH<sub>2</sub>", 'board'));
    const a = V(), b = V(), off = V(0, 0.085, 0);
    ups.push(st => {
      sp = M.split(st.c);
      for (const u of [...eU, ...cU]) u.u.position.copy(u.dir).multiplyScalar(sp * 0.75);
      eg.rotation.y = 0.5 * Math.sin(TAU * st.c / 16); cg.rotation.set(0.35, 0.5 * Math.sin(TAU * st.c / 16 + 1), 0);
      const join = sp < 0.25;
      eB.forEach((r, k) => { r.visible = join; if (join) setRod(r, a.copy(eU[0].c).add(eU[0].u.position).addScaledVector(off, k ? 1 : -1), b.copy(eU[1].c).add(eU[1].u.position).addScaledVector(off, k ? 1 : -1)); });
      cB.forEach((r, k) => { const p = cU[k], q = cU[(k + 1) % 3]; r.visible = join; if (join) setRod(r, a.copy(p.c).add(p.u.position), b.copy(q.c).add(q.u.position)); });
    });
  }

  // ---------- 1.4 a mixture of NaCl and KCl, its composition drifting; % Cl follows ----------
  {
    const X = ST.mix, cols = 8, rows = 6, SP = 0.7, PX = X - 3.3, sc = 0.00095;   // world metres per pm of ionic radius
    const smp = asm('sample', root, { title: "La muestra", sub: "unidades fórmula de NaCl (rojo) y KCl (azul)" });
    part(smp, box(cols * SP + 0.3, rows * SP + 0.3, 0.05, 0.02), { pal: 'board', tone: 'faint', pos: [PX, 0, -0.3], name: "Muestra" });
    const rank = Array.from({ length: cols * rows }, (_, i) => (i * 29) % (cols * rows));   // the order units change
    const units = rank.map((rk, i) => ({ rk, x: PX + ((i % cols) - (cols - 1) / 2) * SP, y: (Math.floor(i / cols) - (rows - 1) / 2) * SP, ph: i * 2.39,
      cat: ball(smp, 0.1, 'red', "Catión"), cl: ball(smp, 181 * sc, 'paper', 'Cl⁻') }));
    const ln = asm('clLine', root, { title: "Porcentaje de Cl en masa", sub: `desde ${M.CL_KCL.toFixed(2)} % (todo KCl) hasta ${M.CL_NACL.toFixed(2)} % (todo NaCl)` });
    const B = graphBoard(root, { at: [X + 0.9, -1.7 - 45 * 0.2, 0], x: [0, 100], y: [45, 62], unit: [0.045, 0.2], grid: [10, 1], ticks: [25, 5] });
    setRod(rod(ln, { r: 0.03, pal: 'ink', name: "Línea de mezclas" }), B.P(0, M.CL_KCL, 0.03), B.P(100, M.CL_NACL, 0.03));
    const pd = dot(ln, { pal: 'red', r: 0.11, name: "Esta muestra" });
    const gx = rod(ln, { r: 0.01, pal: 'dark', name: "Guía" }), gy = rod(ln, { r: 0.01, pal: 'dark', name: "Guía" });
    let k = 0, x = 0;
    labels.push(...B.tickLabels({ xName: "% NaCl", yName: "% Cl" }),
      live(() => V(PX - 2.6, 2.55, 0), () => `${k} NaCl · ${cols * rows - k} KCl`, 'board'));
    ups.push(st => {
      k = M.mixK(st.c); x = M.massFracNaCl(k);
      for (const u of units) {
        const na = u.rk < k, rc = (na ? M.ION_R.Na : M.ION_R.K) * sc, d = rc + 181 * sc, th = u.ph + 0.5 * Math.sin(1.1 * st.c + u.ph);
        const cx = u.x + 0.03 * Math.sin(2.3 * st.c + u.ph), cy = u.y + 0.03 * Math.cos(1.9 * st.c + u.ph * 1.3);
        u.cat.material = na ? mats.red : mats.blue; u.cat.scale.setScalar(rc);
        u.cat.position.set(cx - Math.cos(th) * d / 2, cy - Math.sin(th) * d / 2, 0);
        u.cl.position.set(cx + Math.cos(th) * d / 2, cy + Math.sin(th) * d / 2, 0);
      }
      const px = 100 * x, py = M.pctCl(x);
      putAt(B, pd, px, py, 0.1);
      setRod(gx, B.P(px, 45, 0.02), B.P(px, py, 0.02)); setRod(gy, B.P(0, py, 0.02), B.P(px, py, 0.02));
    });
  }

  // ---------- 1.5 the shell model: one proton and one electron more, Z = 1 to 20 ----------
  {
    const X = SHELL_AT, RS = [0.85, 1.35, 1.85, 2.35];
    const nu = asm('nucleus', root, { title: "El núcleo", sub: "protones (rojo) y neutrones" });
    const pts = [];
    for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) for (let k = -4; k <= 4; k++) if ((i + j + k) % 2 === 0) pts.push(V(i, j, k).multiplyScalar(0.106));
    const o = V(0.01, 0.02, 0.03); pts.sort((p, q) => p.distanceTo(o) - q.distanceTo(o));
    const nucleons = pts.slice(0, 42).map(p => { const m = ball(nu, 0.085, 'paper', "Nucleón", 'lo'); m.position.set(X + p.x, p.y, p.z); return m; });
    const rings = RS.map(R => { const m = ring(root, R); m.position.set(X, 0, 0); return m; });
    const core = asm('core', root, { title: "Electrones internos", sub: "las capas internas, llenas" });
    const val = asm('valence', root, { title: "Electrones de valencia", sub: "la capa más externa" });
    const els = Array.from({ length: 20 }, () => ball(core, 0.1, 'blue', "Electrón", 'hi'));
    // the orbital diagram: a box per orbital, by energy
    const od = asm('orbitals', root, { title: "El diagrama de orbitales", sub: "cada casilla es un orbital: dos electrones, espines opuestos" });
    const OX = X + 4.2, OY = { '1s': -2.3, '2s': -1.25, '2p': -0.8, '3s': 0.2, '3p': 0.65, '4s': 1.45 }, BW = 0.42;
    const boxAt = (si, o) => { const [l] = M.SUBSHELLS[si]; return V(l.endsWith('s') ? OX : OX + 0.75 + o * BW, OY[l], 0); };
    const seg = [];
    M.SUBSHELLS.forEach(([, , cap], si) => { for (let o = 0; o < cap / 2; o++) { const c = boxAt(si, o), h = BW / 2;
      for (const [ax, ay, bx, by] of [[-h, -h, h, -h], [h, -h, h, h], [h, h, -h, h], [-h, h, -h, -h]]) seg.push(c.x + ax, c.y + ay, 0, c.x + bx, c.y + by, 0); } });
    lines(od, seg, COLOR.ink);
    part(od, box(0.03, 4.3, 0.03, 0.01), { pal: 'dark', tone: 'lo', pos: [OX - 0.95, -0.35, 0], name: "Energía" });
    part(od, new THREE.ConeGeometry(0.07, 0.18, 20), { pal: 'dark', tone: 'lo', pos: [OX - 0.95, 1.9, 0], name: "Energía" });
    const shaft = cyl(0.016, 0.24, 10), head = new THREE.ConeGeometry(0.045, 0.1, 16);
    const arrows = M.FILL.map(([si, o, s]) => {
      const g = new THREE.Group(); od.add(g);
      const c = boxAt(si, o); g.position.set(c.x + (s > 0 ? -0.08 : 0.08), c.y, 0.02); if (s < 0) g.rotation.z = Math.PI;
      const a = part(g, shaft, { pal: 'ink', tone: 'hi', name: "Electrón", pos: [0, -0.04, 0] }), b = part(g, head, { pal: 'ink', tone: 'hi', name: "Electrón", pos: [0, 0.12, 0] });
      return { g, a, b };
    });
    let Z = 0, pop = 1;
    labels.push(...M.SUBSHELLS.map(([l], si) => mark(l, () => boxAt(si, 0).add(V(l.endsWith('s') ? -0.62 : 1.3, 0, 0)))),
      mark('energy', () => V(OX - 1.2, 2.3, 0)),
      live(() => V(X - 1.0, 2.95, 0), () => `${M.SYM[Z]} · ${M.NAME[Z]}, <i>Z</i> = ${Z}`, 'board'),
      live(() => V(X - 1.9, -2.85, 0), () => M.configText(Z), 'board'));
    const setZ = z => {
      Z = z;
      const A = z + M.NEUTRONS[z];
      nucleons.forEach((m, i) => { m.visible = i < A; m.material = Math.floor((i + 1) * z / A) > Math.floor(i * z / A) ? mats.red : mats.paper; });
      const sh = M.shells(z), nv = sh.findLastIndex(k => k > 0);
      let e = 0;
      sh.forEach((cnt, n) => { for (let j = 0; j < 20 && j < cnt; j++, e++) { const m = els[e]; m.userData.shell = n; m.userData.slot = j; m.userData.of = cnt; (n === nv ? val : core).add(m); m.material = n === nv ? mats.red : mats.blue; } });
      els.forEach((m, i) => { m.visible = i < z; });
      rings.forEach((r, n) => { r.visible = n <= nv; });
      arrows.forEach((a, i) => { a.g.visible = i < z; a.a.material = a.b.material = i === z - 1 ? mats.red : mats.ink; });
    };
    ups.push(st => {
      const z = M.shellZ(st.c);
      if (z !== Z) setZ(z);
      const t = st.c % (M.SHELL.top * M.SHELL.step + M.SHELL.rest);
      pop = M.smooth(0, 0.22, t - (z - 1) * M.SHELL.step);
      els.forEach((m, i) => {
        if (i >= z) return;
        const n = m.userData.shell, th = TAU * m.userData.slot / m.userData.of + st.c * 0.9 / (n + 1) + n;
        m.position.set(X + RS[n] * Math.cos(th), RS[n] * Math.sin(th), 0);
        m.scale.setScalar(0.1 * (i === z - 1 ? pop : 1));
      });
      arrows[z - 1].g.scale.setScalar(pop);
    });
  }

  // ---------- 1.6 photoelectron spectrum of silicon, counted electron by electron ----------
  {
    const X = ST.pes, ux = 1.9, AX = X - 4.9, RS = [0.4, 0.75, 1.1];
    const lg = E => -Math.log10(E);                                  // board x: binding energy on a log scale, falling to the right
    const B = graphBoard(root, { at: [X - 3.0 + 2.6 * ux, -1.6, 0], x: [-2.6, 0.5], y: [0, 6.5], unit: [ux, 0.5], grid: [0, 1], axes: false });
    const gl = [];
    for (const e of [100, 10, 1]) gl.push(...B.P(lg(e), 0, 0.003).toArray(), ...B.P(lg(e), 6.5, 0.003).toArray());
    lines(root, gl, COLOR.grid);
    lines(root, [...B.P(-2.6, 0, 0.004).toArray(), ...B.P(0.5, 0, 0.004).toArray(), ...B.P(-2.6, 0, 0.004).toArray(), ...B.P(-2.6, 6.5, 0.004).toArray()], COLOR.axis);
    const at = asm('siatom', root, { title: "Un átomo de silicio", sub: "14 electrones: 2, 8, 4 en las capas 1, 2, 3" });
    part(at, sphereGeo, { pal: 'dark', tone: 'mid', pos: [AX, 0, 0], name: "Núcleo" }).scale.setScalar(0.17);
    RS.forEach(R => ring(at, R).position.set(AX, 0, 0));
    const shellOf = [0, 1, 1, 2, 2];                                  // subshell → shell index
    const ph = asm('photo', root, { title: "Entran fotones, salen electrones", sub: "cada fotón arranca un electrón" });
    const POOL = 16;
    const photons = Array.from({ length: POOL }, () => rod(ph, { r: 0.022, pal: 'red', name: "Fotón" }));
    const outs = Array.from({ length: POOL }, () => ball(ph, 0.065, 'blue', "Fotoelectrón", 'hi'));
    const sg = asm('spectrum', root, { title: "El espectro", sub: "posición del pico: energía de enlace; altura: número de electrones" });
    const crv = liveCurve(B, sg, { n: 560, r: 0.03, pal: 'ink', name: "Espectro" });
    const P = M.PES.Si.map(([l, e, k]) => ({ l, x: lg(e), k }));
    let n = P.map(() => 0);
    const H = i => n[i] / M.PES_RUN.atoms;
    labels.push(
      ...[[100, '100'], [10, '10'], [1, '1']].map(([e, h]) => ({ cls: 'tick', html: h, at: () => B.P(lg(e), 0).add(V(0.1, -0.22, 0)) })),
      ...[0, 2, 4, 6].map(y => ({ cls: 'tick', html: `${y}`, at: () => B.P(-2.6, y).add(V(-0.08, 0, 0)) })),
      mark("energía de enlace (MJ/mol) →", () => B.P(-1.4, 0).add(V(0, -0.6, 0)), 'axis'),
      mark('electrons', () => B.P(-2.6, 6.5).add(V(0.9, 0.2, 0)), 'axis'),
      ...P.map((p, i) => live(() => B.P(p.x - 0.07, H(i) + 0.55), () => p.l)),
      mark("Si", () => V(AX - 0.15, 1.45, 0), 'board'));
    const a = V(), b = V(), d0 = V(), dir = V(), fn = x => P.reduce((s, p, i) => s + H(i) * Math.exp(-(((x - p.x) / 0.035) ** 2)), 0);
    ups.push(st => {
      n = M.pesCounts(st.c);
      crv.set(fn, -2.6, 0.5);
      const t = M.pesT(st.c), dt = M.pesDt, fly = M.PES_RUN.fly;
      const i0 = Math.max(0, Math.floor((t - fly) / dt)), i1 = Math.min(M.PES_SEQ.length - 1, Math.floor((t + 0.25) / dt));
      photons.forEach(m => { m.visible = false; }); outs.forEach(m => { m.visible = false; });
      for (let i = i0; i <= i1; i++) {
        const ti = (i + 1) * dt, s = M.PES_SEQ[i], R = RS[shellOf[s]], th = i * 2.4;
        a.set(AX + R * Math.cos(th), R * Math.sin(th), 0);
        if (t < ti) {                                                // the photon, arriving
          const u = 1 - (ti - t) / 0.25, m = photons[i % POOL];
          m.visible = true; b.set(AX - 2.4 + 2.4 * u, 1.6 - 1.6 * u + a.y * u, 0.05);
          dir.set(2.4, a.y - 1.6, 0).setLength(0.45); setRod(m, d0.copy(b).sub(dir), b);
        } else if (t < ti + fly) {                                   // its electron, flying to the detector
          const u = (t - ti) / fly, m = outs[i % POOL], top = B.P(P[s].x, H(s) + 0.2, 0.1);
          m.visible = true; m.position.lerpVectors(a, top, u); m.position.y += Math.sin(Math.PI * u) * 1.2;
        }
      }
    });
  }

  // ---------- 1.7 periodic trends: atoms shrink across a period, grow down a group; IE1 rises and falls ----------
  {
    const X = ST.trend, rowY = [3.3, 1.6, -0.3], sc = 0.0035;
    const ra = asm('radii', root, { title: "Radios atómicos", sub: "radio covalente de cada átomo, a escala" });
    const colX = col => X - 4.35 + col * 1.45;
    const atoms = M.ROWS.flatMap((row, r) => row.map((s, col) => { const m = ball(ra, M.RADIUS[s] * sc, 'paper', s, 'mid'); m.position.set(colX(col), rowY[r], 0); return { s, m, r: M.RADIUS[s] * sc }; }));
    const ie = asm('ieplot', root, { title: "Primera energía de ionización", sub: "energía para quitar un electrón de cada átomo, Z = 1 a 20" });
    const B = graphBoard(root, { at: [X - 4.41, -5.3, 0], x: [0, 21], y: [0, 2500], unit: [0.42, 0.0013], grid: [1, 250], ticks: [5, 500] });
    M.IE1.slice(1).forEach((e, i) => putAt(B, dot(ie, { r: 0.06, pal: 'ink', name: M.SYM[i + 1] }), i + 1, e, 0.06));
    for (let z = 1; z < 20; z++) setRod(rod(ie, { r: 0.014, pal: 'dark', tone: 'lo', name: "EI₁" }), B.P(z, M.IE1[z], 0.04), B.P(z + 1, M.IE1[z + 1], 0.04));
    const cur = dot(ie, { pal: 'red', r: 0.12, name: "Este elemento" });
    let I = -1;
    labels.push(...atoms.map(a => mark(a.s, () => a.m.position.clone().add(V(-0.12, -a.r - 0.22, 0)))),
      ...B.tickLabels({ xName: 'Z', yName: "EI<sub>1</sub> (kJ/mol)" }),
      ...[2, 10, 18].map(z => mark(M.SYM[z], () => B.P(z, M.IE1[z]).add(V(-0.12, 0.28, 0)))),
      mark("el radio disminuye a lo largo de un periodo →", () => V(X - 4.4, 4.45, 0)),
      mark("↓ aumenta al bajar en un grupo", () => V(X - 1.0, -0.3, 0)));
    ups.push(st => {
      const i = M.trendI(st.c);
      if (i !== I) { if (I >= 0) atoms[I].m.material = mats.paper; I = i; atoms[i].m.material = mats.red; putAt(B, cur, M.zOf(atoms[i].s), M.IE1[M.zOf(atoms[i].s)], 0.1); }
    });
  }

  // ---------- 1.8 Na gives its 3s electron to Cl; the ions attract; the lattice they build ----------
  {
    const X = ST.ionic, RN = [0.45, 0.85, 1.3], RC = [0.38, 0.72, 1.05];
    const na = asm('na', root, { title: "Sodio", sub: "2, 8, 1 → Na⁺: 2, 8" }), cl = asm('cl', root, { title: "Cloro", sub: "2, 8, 7 → Cl⁻: 2, 8, 8" });
    const mk = (g, Rs, counts, pal) => {
      const nuc = ball(g, 0.16, pal, "Núcleo", 'mid');
      const rs = Rs.map(R => ring(g, R)); rs.forEach(r => { r.userData.home = null; });
      const es = counts.map((k, n) => Array.from({ length: k }, () => ball(g, 0.075, 'blue', "Electrón", 'hi')));
      return { nuc, rs, es, x: 0 };
    };
    const A = mk(na, RN, [2, 8], 'dark'), C = mk(cl, RC, [2, 8, 7], 'dark');
    const tr = asm('transfer', root, { title: "El electrón 3s", sub: "pasa del sodio a la tercera capa del cloro" });
    const te = ball(tr, 0.085, 'red', "Electrón", 'hi');
    const la = asm('lattice', root, { title: "Cloruro de sodio", sub: "cada ion rodeado por seis del otro tipo" });
    la.position.set(X + 2.7, 0, 0);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) {
      const isNa = (i + j + k + 3) % 2 === 0, m = ball(la, (isNa ? M.ION_R.Na : M.ION_R.Cl) * 0.002, isNa ? 'red' : 'paper', isNa ? 'Na⁺' : 'Cl⁻', 'mid');
      m.position.set(i * 0.565, j * 0.565, k * 0.565);
    }
    const ang = (R, j, k, c, ph) => ph + TAU * j / k + c * 0.6 / R;
    let t = 0;
    const ions = () => t > 4.6;
    labels.push(live(() => V(X - 3.75 + A.x, 1.75, 0), () => ions() ? "Na<sup>+</sup>" : "Na", 'board'),
      live(() => V(X - 0.75 + C.x, 1.5, 0), () => ions() ? "Cl<sup>−</sup>" : "Cl", 'board'),
      mark('NaCl', () => V(X + 2.45, -1.65, 0), 'board'));
    const p0 = V(), p1 = V();
    ups.push(st => {
      t = M.ionicT(st.c);
      const meet = M.smooth(5.0, 7.5, t), nx = X - 3.6 + 0.5 * meet, cx = X - 0.6 - 0.5 * meet;
      A.x = nx - (X - 3.6); C.x = cx - (X - 0.6);
      A.nuc.position.set(nx, 0, 0); C.nuc.position.set(cx, 0, 0);
      const fade = 1 - M.smooth(4.0, 4.6, t);
      A.rs.forEach((r, n) => { r.position.set(nx, 0, 0); if (n === 2) { r.visible = fade > 0.01; r.scale.setScalar(0.65 + 0.35 * fade); } });
      C.rs.forEach(r => r.position.set(cx, 0, 0));
      [[A, RN, nx], [C, RC, cx]].forEach(([S, Rs, x0], w) => S.es.forEach((row, n) => row.forEach((m, j) => {
        let k = row.length, jj = j;
        if (w === 1 && n === 2) { const u = M.smooth(3.4, 4.2, t); k = 7 + u; }          // seven spread to make room for an eighth
        // chlorine's outer shell runs on the cycle's clock, so the empty eighth slot faces sodium (θ = π) as the electron lands at t = 4
        const th = w === 1 && n === 2 ? Math.PI + TAU * (jj - 7) / k + (t - 4.0) * 0.6 / Rs[n] : ang(Rs[n], jj, k, st.c, n + w);
        m.position.set(x0 + Rs[n] * Math.cos(th), Rs[n] * Math.sin(th), 0);
      })));
      // the transferring electron: on sodium's third shell, then across, then chlorine's eighth
      const go = M.smooth(2.0, 4.0, t);
      p0.set(nx + RN[2], 0, 0);                                         // it leaves from sodium's side facing chlorine (θ = 0) at t = 2
      const thC = Math.PI + (t - 4.0) * 0.6 / RC[2];                    // and lands in chlorine's eighth slot, facing sodium
      p1.set(cx + RC[2] * Math.cos(thC), RC[2] * Math.sin(thC), 0);
      if (t < 2.0) { const th = (t - 2.0) * 0.6 / RN[2]; te.position.set(nx + RN[2] * Math.cos(th), RN[2] * Math.sin(th), 0); }
      else if (go < 1) { te.position.lerpVectors(p0, p1, go); te.position.y += Math.sin(Math.PI * go) * 1.0; }
      else te.position.copy(p1);
      la.rotation.set(0.42, st.c * 0.25, 0);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}

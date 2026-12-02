// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Colour code: red is the quantum result (Planck's curve, the photon, the two-slit pattern, the packet), blue the
// electron and the classical prediction it breaks (the Rayleigh–Jeans curve, the spread in momentum). Atoms of the
// crystal are grey paper; graphs are the calculus kit's graph paper.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, region, bars, V } from '../kit.js';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { mark, live, ends, bead, dashes, photon, fx, sci } from '../waves.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

export const ST = { slits: 0, bb: 30, photo: 60, dg: 90, packet: 120 };
const TAU = Math.PI * 2;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [], tmp = V(), tmp2 = V();
  let cur = 0;
  ups.push(s => { cur = s.c; });

  // ---------- 1.4 two slits: electrons one at a time build the pattern of two amplitudes added ----------
  {
    const X = ST.slits, Y = -0.6, gun = V(X - 5.4, Y, 0), SX = X - 2.6, sy = 0.45, PX = X + 0.2, PW = 2.6, PH = 6.0;
    const sg = asm('source', root, { title: "La fuente de electrones", sub: `${M.SL.V} V: λ = ${M.SL_LAM.toFixed(3)} nm` });
    part(sg, box(0.7, 0.55, 0.6, 0.05), { pal: 'dark', tone: 'mid', name: "Cañón de electrones", pos: [gun.x - 0.3, Y, 0] });
    const bg = asm('slits', root, { title: "Dos rendijas", sub: "dos trayectorias, dos amplitudes" });
    for (const [y0, y1] of [[sy + 0.13, 2.9], [-sy + 0.13, sy - 0.13], [-2.9, -sy - 0.13]]) part(bg, box(0.14, y1 - y0, 1.2, 0.02), { pal: 'base', tone: 'mid', name: "Barrera con dos rendijas", pos: [SX, Y + (y0 + y1) / 2, 0] });
    const sc = asm('screen', root, { title: "La pantalla, de frente", sub: "un punto por electrón" });
    part(sc, box(PW, PH, 0.06, 0.02), { pal: 'board', tone: 'lo', name: "Pantalla", pos: [PX + PW / 2, Y, -0.04] });
    let seed = 11; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const hits = [], top = M.both(0);
    while (hits.length < M.DUAL.hits) { const y = (rand() * 2 - 1) * 2.9, x = rand(); if (rand() * top < M.both(y)) hits.push(V(PX + 0.15 + x * (PW - 0.3), Y + y, 0.04)); }
    const dots = hits.map(p => { const m = bead(sc, 0.055, 'blue', "Llegadas de electrones"); m.position.copy(p); return m; });
    const pg = asm('pattern', root, { title: "El patrón", sub: "|ψ₁ + ψ₂|², no |ψ₁|² + |ψ₂|²" });
    const prof = (fn, pal, tone, name, r) => part(pg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 161 }, (_, i) => { const y = -2.9 + 5.8 * i / 160; return V(PX + PW + 0.3 + 2.4 * fn(y) / top, Y + y, 0); })), 320, r, 6), { pal, tone, name });
    prof(M.both, 'red', 'hi', "Ambas rendijas abiertas: |ψ₁ + ψ₂|²", 0.03);
    prof(M.sumOf, 'blue', 'mid', "Las partículas darían |ψ₁|² + |ψ₂|²", 0.02);
    const POOL = 14, flying = Array.from({ length: POOL }, () => bead(sg, 0.09, 'blue', "Electrón", 'hi'));
    const hitT = i => M.DUAL.t0 + (M.DUAL.t1 - M.DUAL.t0) * Math.sqrt((i + 1) / M.DUAL.hits), FLY = 0.8;
    labels.push(mark('electrons', () => V(gun.x - 0.3, Y - 0.7, 0.4)), mark("dos rendijas", () => V(SX, Y - 3.3, 0.5)),
      mark('screen', () => V(PX + PW / 2, Y - PH / 2 - 0.4, 0.3)),
      mark("|ψ<sub>1</sub> + ψ<sub>2</sub>|<sup>2</sup>", () => V(PX + PW + 2.0, Y + 2.0, 0)),
      { cls: 'vec blue', html: "|ψ<sub>1</sub>|<sup>2</sup> + |ψ<sub>2</sub>|<sup>2</sup>", at: () => V(PX + PW + 2.2, Y - 2.5, 0) },
      live(() => V(PX + PW / 2, Y + PH / 2 + 0.4, 0.3), () => `${M.dualN(cur)} electrons`));
    ups.push(s => {
      const t = M.dualU(s.c), R = M.DUAL.run, fade = 1 - M.smooth(R - 1.0, R - 0.2, t);
      dots.forEach((m, i) => { m.visible = t >= hitT(i) && fade > 0.01; m.scale.setScalar(0.055 * Math.max(fade, 1e-3)); });
      flying.forEach(m => { m.visible = false; });
      const n = M.dualN(s.c);
      for (let i = Math.max(0, n - POOL); i < Math.min(M.DUAL.hits, n + POOL); i++) {
        const w = (t - (hitT(i) - FLY)) / FLY;
        if (w < 0 || w >= 1) continue;
        const m = flying[i % POOL], hp = hits[i];
        m.visible = true;
        // the electron leaves as a wave through both slits; drawn as a dot heading for where it will be found
        if (w < 0.5) m.position.lerpVectors(gun, tmp.set(SX, Y, 0), w / 0.5);
        else m.position.lerpVectors(tmp.set(SX, Y, 0), tmp2.set(PX + 0.05, hp.y, 0.05), (w - 0.5) / 0.5);
      }
    });
  }

  // ---------- 1.1 the blackbody: Planck's curve, and the classical one that runs away ----------
  {
    const X = ST.bb, B = graphBoard(root, { at: [X - 4.8, -2.4, 0], x: [0, 2500], y: [0, 1.3], unit: [0.0038, 3.6], grid: [100, 0.1], ticks: [500, 0.5] });
    const vb = asm('band', root, { title: "La banda visible", sub: "de 400 a 700 nm" });
    region(B, vb, { pal: 'dark', opacity: 0.1, name: "Luz visible" }).set(() => 0, () => 1.3, 400, 700);
    const pg = asm('planck', root, { title: "La ley de Planck", sub: "energía en paquetes de hf: la curva que coincide" });
    curve(B, pg, l => M.bbI(l, M.BB.lo), 30, 2500, { r: 0.014, pal: 'dark', tone: 'lo', name: `${M.BB.lo} K` });
    const lc = liveCurve(B, pg, { n: 240, r: 0.035, pal: 'red', name: "La curva de Planck ahora" });
    const rg = asm('rj', root, { title: "La predicción clásica", sub: "cada modo recibe kT: crece sin límite" });
    const rc = liveCurve(B, rg, { n: 240, r: 0.03, pal: 'blue', tone: 'hi', name: "Curva de Rayleigh–Jeans" });
    const kg = asm('peak', root, { title: "El pico", sub: "λmáx = b/T" });
    const pk = dot(kg, { r: 0.1, pal: 'red', name: "Pico" }), pl = rod(kg, { r: 0.012, pal: 'red', name: "λmáx" });
    labels.push(...B.tickLabels({ xName: "λ (nm)", yName: 'intensity', skipY: [0.5, 1] }),
      mark('visible', () => B.P(550, 1.36), 'tick'),
      { cls: 'vec blue', html: "clásico: <i>kT</i> por modo", at: () => B.P(1300, 1.15) },
      mark(`${M.BB.lo} K`, () => B.P(1350, 0.18)),
      live(() => B.P(1900, 0.75), () => `<i>T</i> = ${M.bbT(cur).toFixed(0)} K`),
      live(() => B.P(M.WIEN / M.bbT(cur) * 1e9, 0).add(V(0, -0.6, 0)), () => `λ<sub>máx</sub> ${(M.WIEN / M.bbT(cur) * 1e9).toFixed(0)} nm`));
    ups.push(s => {
      const T = M.bbT(s.c), lm = M.WIEN / T * 1e9;
      lc.set(l => M.bbI(l, T), 30, 2500);
      // the classical curve: where it would leave the board it is drawn only from where it comes back on
      const l0 = Math.max(30, (M.rjI(1, T) / 1.3) ** 0.25);
      rc.set(l => M.rjI(l, T), l0, 2500);
      putAt(B, pk, lm, M.bbI(lm, T), 0.08);
      setRod(pl, B.P(lm, 0, 0.05), B.P(lm, M.bbI(lm, T), 0.05));
    });
  }

  // ---------- 1.2 the photoelectric effect: no electrons below the threshold, however bright ----------
  {
    const X = ST.photo, MX = X - 3.6, MY = -2.4;
    const mg = asm('metal', root, { title: "El metal", sub: `función trabajo φ = ${M.PE.phi.toFixed(2)} eV` });
    part(mg, box(3.8, 0.8, 2.0, 0.06), { pal: 'dark', tone: 'mid', name: "Superficie metálica", pos: [MX, MY, 0] });
    const lg = asm('light', root, { title: "La luz, como fotones", sub: "cada uno lleva hf" });
    const PN = 3, phs = Array.from({ length: PN }, (_, i) => photon(lg, 'red', "Fotón"));
    const eg = asm('pelec', root, { title: "Fotoelectrones", sub: "uno por fotón, con hasta hf − φ" });
    const els = Array.from({ length: PN }, () => bead(eg, 0.13, 'blue', "Fotoelectrón", 'hi'));
    const B = graphBoard(root, { at: [X + 0.6, -0.6, 0], x: [0, 10], y: [-2.5, 2.0], unit: [0.36, 0.9], grid: [1, 0.5], ticks: [2, 1] });
    const kg = asm('kgraph', root, { title: "K_máx contra f", sub: "una recta de pendiente h" });
    curve(B, kg, f => M.H_EV * f * 1e14 - M.PE.phi, 0, 10, { r: 0.012, pal: 'dark', tone: 'lo', name: "hf − φ, prolongada" });
    curve(B, kg, f => M.H_EV * f * 1e14 - M.PE.phi, M.PE_F0 / 1e14, 10, { r: 0.035, pal: 'red', name: "K_máx = hf − φ" });
    const fd = dot(kg, { r: 0.11, pal: 'red', name: "Esta frecuencia" });
    labels.push(...B.tickLabels({ xName: "<i>f</i> (10<sup>14</sup> Hz)", yName: "<i>K</i><sub>máx</sub> (eV)" }),
      mark("<i>f</i><sub>0</sub>", () => B.P(M.PE_F0 / 1e14, 0).add(V(0, 0.35, 0)), 'tick'), mark('−φ', () => B.P(0, -M.PE.phi).add(V(0.45, 0, 0)), 'tick'),
      mark('metal', () => V(MX, MY - 0.75, 0.9)),
      live(() => V(MX, 3.4, 0), () => { const f = M.peF(cur), k = M.kmax(f); return `<i>hf</i> = ${(M.H_EV * f).toFixed(2)} eV: ${k > 0 ? `<i>K</i><sub>máx</sub> ${k.toFixed(2)} eV` : "sin electrones"}`; }));
    ups.push(s => {
      const f = M.peF(s.c), k = M.kmax(f), lam = M.HC / (M.H_EV * f) / 600;   // drawn wavelength, to scale between photons
      putAt(B, fd, f / 1e14, Math.max(k, 0), 0.08);
      phs.forEach((p, i) => {
        const u = M.frac(s.c / 2.0 + i / PN), hit = V(MX - 1.2 + 1.2 * i, MY + 0.42, 0.2), d = tmp.set(1, -1.2, 0).normalize();
        const w = Math.min(u / 0.5, 1);
        p.visible = u < 0.5; if (p.visible) p.set(tmp2.copy(hit).addScaledVector(d, -4.2 * (1 - w)), d, 1.6, lam, 0, 0.18);
        const e = els[i], fly = (u - 0.5) / 0.5;
        e.visible = k > 0 && u >= 0.5;
        if (e.visible) e.position.copy(hit).add(tmp.set(0.4 * fly, 1, 0).multiplyScalar(fly * 1.4 * Math.sqrt(k / 1.5) * 2.6));
      });
    });
  }

  // ---------- 1.3 Davisson and Germer: electrons off a nickel crystal peak at 50° ----------
  {
    const X = ST.dg, O = V(X - 2.6, -2.0, 0), R = 5.2;
    const cg = asm('crystal', root, { title: "Un cristal de níquel", sub: `hileras de átomos separadas ${M.DG.d} nm` });
    for (let i = -5; i <= 5; i++) for (let j = 0; j < 3; j++) part(cg, new THREE.SphereGeometry(0.22, 18, 12), { pal: j ? 'base' : 'dark', tone: 'lo', name: "Átomo de níquel", pos: [O.x + i * 0.55 + (j % 2) * 0.275, O.y - 0.25 - j * 0.48, 0] });
    const bgm = asm('beam', root, { title: "El haz de electrones", sub: `${M.DG.V} eV: λ = h/p = ${M.DG_LAM.toFixed(3)} nm` });
    part(bgm, box(0.5, 0.8, 0.5, 0.05), { pal: 'dark', tone: 'mid', name: "Cañón de electrones", pos: [O.x, O.y + R + 0.4, 0] });
    const beam = Array.from({ length: 6 }, () => bead(bgm, 0.09, 'blue', "Electrón", 'hi'));
    const pg = asm('polar', root, { title: "Electrones contados en cada ángulo", sub: `un máximo en ${M.DG.th}°: d sen θ = λ` });
    const pts = [O.clone().setZ(0.02), ...Array.from({ length: 71 }, (_, i) => { const d = 15 + i, th = d * Math.PI / 180, r = 4.2 * M.dgI(d); return V(O.x + r * Math.sin(th), O.y + r * Math.cos(th), 0.02); }), O.clone().setZ(0.02)];
    part(pg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), 220, 0.035, 8), { pal: 'red', tone: 'hi', name: "Conteos contra ángulo" });
    for (const th of [0, 30, 60, 90]) dashes(root, O, V(O.x + R * Math.sin(th * Math.PI / 180), O.y + R * Math.cos(th * Math.PI / 180), 0), 22, COLOR.faint);
    const dg = asm('detector', root, { title: "El detector", sub: "girado de un ángulo a otro" });
    const det = part(dg, box(0.5, 0.5, 0.5, 0.05), { pal: 'base', tone: 'mid', name: "Detector" }); det.userData.home = null;
    const arm = rod(dg, { r: 0.02, pal: 'dark', name: "Brazo del detector" });
    const sc = Array.from({ length: 4 }, () => bead(dg, 0.08, 'blue', "Electrón dispersado", 'hi'));
    labels.push(...[0, 30, 60, 90].map(th => mark(`${th}°`, () => V(O.x + (R + 0.35) * Math.sin(th * Math.PI / 180), O.y + (R + 0.35) * Math.cos(th * Math.PI / 180), 0), 'tick')),
      mark(`${M.DG.th}°`, () => V(O.x + 4.6 * Math.sin(M.DG.th * Math.PI / 180), O.y + 4.6 * Math.cos(M.DG.th * Math.PI / 180) + 0.3, 0)),
      mark('nickel', () => V(O.x + 3.9, O.y - 1.0, 0.4)), mark(`Electrones de ${M.DG.V} eV`, () => V(O.x - 1.9, O.y + R + 0.4, 0)),
      live(() => V(X + 3.5, 2.6, 0), () => `θ = ${M.dgTh(cur).toFixed(0)}°`));
    ups.push(s => {
      const th = M.dgTh(s.c) * Math.PI / 180, dir = tmp.set(Math.sin(th), Math.cos(th), 0);
      det.position.copy(O).addScaledVector(dir, R); det.rotation.z = -th;
      setRod(arm, O, det.position);
      beam.forEach((b, i) => { const u = M.frac(s.c / 1.2 + i / beam.length); b.position.set(O.x, O.y + 0.05 + R * (1 - u), 0.05); });
      // electrons reach the detector at a rate that follows the counts
      const rate = M.dgI(M.dgTh(s.c));
      sc.forEach((b, i) => { const u = M.frac(s.c / 1.2 + i / sc.length); b.visible = i < Math.round(4 * rate); b.position.copy(O).addScaledVector(dir, R * u); });
    });
  }

  // ---------- 1.5 a packet built from waves: narrow in x is wide in k ----------
  {
    const X = ST.packet;
    const B = graphBoard(root, { at: [X, 1.6, 0], x: [-5, 5], y: [-1.2, 1.2], unit: [0.95, 1.4], grid: [1, 0.5], ticks: [5, 1] });
    const K = graphBoard(root, { at: [X - M.PK.k0 * 0.95, -3.0, 0], x: [M.PK.k0 - 5, M.PK.k0 + 5], y: [0, 1.2], unit: [0.95, 1.6], grid: [1, 0.5], ticks: [5, 1] });
    const xg = asm('psi', root, { title: "El paquete", sub: "ψ(x): la suma de las ondas de abajo" });
    const re = liveCurve(B, xg, { n: 300, r: 0.03, pal: 'red', name: "Re ψ" });
    const up = liveCurve(B, xg, { n: 120, r: 0.014, pal: 'dark', tone: 'lo', name: "Envolvente |ψ|" }), dn = liveCurve(B, xg, { n: 120, r: 0.014, pal: 'dark', tone: 'lo', name: "Envolvente |ψ|" });
    const kg = asm('phik', root, { title: "Las ondas que lo forman", sub: "la amplitud de cada onda contra su k = p/ħ" });
    const br = bars(K, kg, M.PK.waves, { pal: 'blue', depth: 0.1 });
    const kc = liveCurve(K, kg, { n: 160, r: 0.02, pal: 'blue', tone: 'hi', name: "φ(k)" });
    const wg = asm('widths', root, { title: "Los dos anchos", sub: "σx·σk = ½, así que σx·σp = ħ/2" });
    const wx = rod(wg, { r: 0.03, pal: 'ink', name: "σx" }), wk = rod(wg, { r: 0.03, pal: 'ink', name: "σk" });
    labels.push(...B.tickLabels({ xName: 'x', yName: "Re ψ" }), ...K.tickLabels({ xName: 'k', yName: '|φ(k)|' }),
      live(() => B.P(3.2, 1.0), () => `σ<sub><i>x</i></sub> = ${M.pkS(cur).toFixed(2)}`),
      live(() => K.P(M.PK.k0 + 3.2, 1.0), () => `σ<sub><i>k</i></sub> = ${M.pkSk(M.pkS(cur)).toFixed(2)}`, 'vec blue'),
      live(() => K.P(M.PK.k0 + 3.2, 0.6), () => `σ<sub><i>x</i></sub>σ<sub><i>k</i></sub> = ${(M.pkS(cur) * M.pkSk(M.pkS(cur))).toFixed(2)}`));
    ups.push(s => {
      const sx = M.pkS(s.c), sk = M.pkSk(sx), ph = M.pkPhase(s.c);
      re.set(x => M.pkSum(x, sx, ph), -5, 5);
      up.set(x => M.pkEnv(x, sx), -5, 5); dn.set(x => -M.pkEnv(x, sx), -5, 5);
      const span = 3 * sk, n = M.PK.waves, w = 2 * span / (n - 1);
      br.set(Array.from({ length: n }, (_, i) => { const k = M.PK.k0 - span + w * i; return k - w * 0.3 > K.x0 && k + w * 0.3 < K.x1 ? [k - w * 0.3, k + w * 0.3, M.pkA(k, sx)] : null; }));
      kc.set(k => M.pkA(k, sx), K.x0, K.x1);
      // the widths, drawn where |ψ|² and |φ|² fall to e^(−1/2) of their peaks
      setRod(wx, B.P(-sx, Math.exp(-0.25) + 0.08, 0.06), B.P(sx, Math.exp(-0.25) + 0.08, 0.06));
      setRod(wk, K.P(M.PK.k0 - sk, Math.exp(-0.25), 0.12), K.P(M.PK.k0 + sk, Math.exp(-0.25), 0.12));
    });
  }

  return { labels, update(state) { for (const u of ups) u(state); } };
}

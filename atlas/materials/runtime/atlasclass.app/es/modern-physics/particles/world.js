// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Colour code: blue is matter (quarks, leptons, the particles that fly off); red is what carries a force or energy
// (gluons, the W, photons, the clocks' gain); grey and ink are the bookkeeping: tiles, ledgers, scales.
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod } from '../kit.js';
import { part, box, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { V, ball, bead, dashes, packet, trail, ring, mark, live, ends } from '../rel.js';
import * as M from './model.js';

export const ST = { model: 0, conserve: 28, weak: 56, gravity: 84, cosmos: 112 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const tmp = V(), tmp2 = V();
  let cur = 0;
  ups.push(s => { cur = s.c; });

  // ---------- 7.1 the Standard Model as a chart of tiles, and a proton made of three quarks ----------
  {
    const X = ST.model, T = 1.25, x0 = X - 6.0, y0 = 2.6;
    const tile = (g, col, row, sym, sub, pal, name, h = T - 0.1) => {
      const p = V(x0 + col * T, y0 - row * T, 0);
      part(g, box(T - 0.1, h, 0.18, 0.04), { pal, tone: 'mid', name, pos: p.toArray() });
      labels.push(mark(sym, () => p.clone().add(V(0, 0.1, 0.2)), 'vec'), mark(sub, () => p.clone().add(V(0, -0.38, 0.2)), 'ctick'));
    };
    const qg = asm('quarks', root, { title: "Quarks", sub: "seis sabores, carga +2/3 o −1/3; sienten la fuerza fuerte" });
    M.QUARKS.forEach(([s, n, m], i) => tile(qg, i % 3, Math.floor(i / 3), s, m, 'paper', `${n} quark`));
    const lg = asm('leptons', root, { title: "Leptones", sub: "el electrón, sus primos más pesados y tres neutrinos" });
    M.LEPTONS.forEach(([s, n, m], i) => tile(lg, i % 3, 2 + Math.floor(i / 3), s, m, 'base', n));
    const bg = asm('bosons', root, { title: "Portadores de fuerza y el Higgs", sub: "gluón, fotón, Z, W; el Higgs da masa a los W, Z y fermiones" });
    M.BOSONS.forEach(([s, n, m], i) => tile(bg, 3.3, i * 0.8, s, m, 'base', n, 0.9));
    labels.push(mark('I', () => V(x0, y0 + 0.85, 0), 'ctick'), mark('II', () => V(x0 + T, y0 + 0.85, 0), 'ctick'), mark('III', () => V(x0 + 2 * T, y0 + 0.85, 0), 'ctick'));
    // the proton: uud bound by gluons
    const PC = V(X + 3.4, 0.2, 0), PR = 1.7;
    const pg = asm('proton', root, { title: "Un protón: uud", sub: `las masas de los quarks son ${M.P_QUARKS.toFixed(1)} MeV de sus 938: el resto es energía del campo de gluones` });
    ring(pg, 'dark', "Protón", 0.02).set(PC, PR);
    const qs = [['u', 'blue'], ['u', 'blue'], ['d', 'blue']].map(([n]) => bead(pg, 0.24, 'blue', `${n} quark`, 'hi'));
    const gl = [0, 1, 2].map(() => packet(pg, 'red', "Gluón", { amp: 0.1, r: 0.025 }));
    labels.push(...['u', 'u', 'd'].map((n, i) => ({ cls: 'vec', html: n, at: () => qs[i].position.clone().add(V(0, 0.42, 0.2)) })),
      mark('+2/3 +2/3 −1/3 = +1', () => PC.clone().add(V(0, -PR - 0.45, 0)), 'ctick'),
      live(() => V(x0 + 1.25, y0 - 5.2, 0), () => { const k = M.smIndex(cur); return `generación ${k % 3 + 1}: quark ${M.QUARKS[k][1]}, ${M.LEPTONS[k][1]}`; }, 'mark'));
    const hi = ring(root, 'blue', "Esta ficha", 0.03);
    ups.push(s => {
      const t = s.c;
      qs.forEach((q, i) => { const a = 2.1 * t + i * 2.094 + 0.4 * Math.sin(1.7 * t + i), r = 0.8 + 0.25 * Math.sin(2.3 * t + 2 * i); q.position.set(PC.x + r * Math.cos(a), PC.y + r * Math.sin(a), 0.1); });
      gl.forEach((g, i) => { const A = qs[i].position, B = qs[(i + 1) % 3].position, d = tmp.copy(B).sub(A), L = d.length(); d.normalize(); g.set(B.clone().addScaledVector(d, -0.24), d, Math.max(L - 0.48, 0.01), 0.22, -t * 9); });
      const k = M.smIndex(s.c), u = M.phase(s.c, M.SM.run / 6) / (M.SM.run / 6), on = ends(u, 0.12);
      hi.set(V(x0 + (k % 3) * T, y0 - Math.floor(k / 3) * T, 0.15), (T / 2 + 0.05) * Math.max(on, 0.02)); hi.visible = on > 0.02;
    });
  }

  // ---------- 7.2 conservation laws: a free neutron decays, and every count balances ----------
  {
    const X = ST.conserve, CO = M.CO, O = V(X - 3.4, 1.7, 0);
    const ng = asm('neutron', root, { title: "Un neutrón libre", sub: `vive unos ${M.N_LIFE} s en promedio y luego decae` });
    const nb = bead(ng, 0.4, 'paper', "Neutrón");
    const dg = asm('products', root, { title: "Protón, electrón, antineutrino", sub: `n → p + e⁻ + ν̄ₑ, Q = ${M.N_Q.toFixed(3)} MeV` });
    const pb = bead(dg, 0.4, 'dark', "Protón"), eb = bead(dg, 0.16, 'blue', "Electrón", 'hi'), vb = bead(dg, 0.09, 'dark', "Antineutrino", 'lo');
    const tg = asm('ledger', root, { title: "El libro de cuentas", sub: "carga, número bariónico y número leptónico: iguales antes y después" });
    part(tg, box(7.8, 3.1, 0.06, 0.02), { pal: 'board', tone: 'faint', name: "Balance", pos: [X + 0.4, -2.75, -0.05] });
    for (let k = 0; k < 4; k++) dashes(tg, V(X - 3.4, -1.5 - k * 0.7, 0.02), V(X + 4.2, -1.5 - k * 0.7, 0.02), 28, COLOR.lo);
    const rows = [['', 'before', 'after'], ['charge', '0', '+1 − 1 + 0 = 0'], ["número bariónico", '1', '1 + 0 + 0 = 1'], ["número leptónico", '0', '0 + 1 − 1 = 0']];
    rows.forEach((r, k) => [X - 2.0, X + 0.3, X + 2.6].forEach((x, j) => labels.push(mark(j === 0 ? r[j] : r[j], () => V(x, -1.15 - k * 0.7, 0.1), k === 0 || j === 0 ? 'ctick' : 'mark'))));
    const fg = asm('forbidden', root, { title: "Nunca observado", sub: `p → e⁺ + π⁰ rompería el número bariónico: los protones viven más de ${(M.P_LIFE / 1e34).toFixed(1)} × 10³⁴ años` });
    const xg = [rod(fg, { r: 0.04, pal: 'red', name: "Prohibido" }), rod(fg, { r: 0.04, pal: 'red', name: "Prohibido" })];
    const FP = V(X + 3.0, 1.6, 0); setRod(xg[0], FP.clone().add(V(-1.4, -0.35, 0.1)), FP.clone().add(V(1.4, 0.35, 0.1))); setRod(xg[1], FP.clone().add(V(-1.4, 0.35, 0.1)), FP.clone().add(V(1.4, -0.35, 0.1)));
    labels.push(mark("p → e<sup>+</sup> + π<sup>0</sup>", () => FP.clone().add(V(0, 0, 0.2)), 'mark'), mark("número bariónico 1 → 0", () => FP.clone().add(V(0, -0.7, 0.2)), 'tick'),
      { cls: 'vec', html: 'n', at: () => nb.visible ? nb.position.clone().add(V(0, 0.65, 0.2)) : null }, { cls: 'vec', html: 'p', at: () => pb.visible ? pb.position.clone().add(V(0, 0.65, 0.2)) : null },
      { cls: 'vec blue', html: "e<sup>−</sup>", at: () => eb.visible ? eb.position.clone().add(V(0.25, 0.3, 0.2)) : null }, { cls: 'tick', html: "ν̄<sub>e</sub>", at: () => vb.visible ? vb.position.clone().add(V(0.25, -0.3, 0.2)) : null });
    ups.push(s => {
      const t = M.coU(s.c), f = ends(t / CO.run, 0.06), sz = Math.max(f, 1e-3), on = t > CO.hit, w = Math.max(t - CO.hit, 0);
      nb.visible = !on && f > 0.02; nb.position.copy(O); nb.scale.setScalar(0.4 * sz * (1 + 0.04 * Math.sin(18 * t)));
      pb.visible = eb.visible = vb.visible = on && f > 0.02;
      pb.position.copy(O).add(V(-0.12 * w, 0, 0)); pb.scale.setScalar(0.4 * sz);
      eb.position.copy(O).add(V(0.5 + 0.8 * w, 0.4 + 0.25 * w, 0)); vb.position.copy(O).add(V(0.4 + 0.9 * w, -0.4 - 0.4 * w, 0));
    });
  }

  // ---------- 7.3 beta decay inside the neutron: a d quark becomes a u by giving off a W⁻ ----------
  {
    const X = ST.weak, WK = M.WK, H = V(X - 3.6, 0.6, 0), R = 1.5;
    const hg = asm('hadron', root, { title: "Dentro del neutrón", sub: "udd → uud: un quark abajo cambia de sabor" });
    ring(hg, 'dark', "Neutrón, luego protón", 0.02).set(H, R);
    const q = [0, 1, 2].map(i => bead(hg, 0.24, 'blue', i < 1 ? "quark u" : i === 1 ? "quark d" : "quark d, a punto de cambiar", 'hi'));
    // the Feynman diagram: time runs up
    const D = V(X + 2.2, -2.6, 0), Vx = V(X + 2.2, 0.0, 0), Wv = V(X + 3.6, 1.3, 0);
    const fg = asm('diagram', root, { title: "El diagrama", sub: "el tiempo avanza hacia arriba: d → u + W⁻, luego W⁻ → e⁻ + ν̄ₑ" });
    setRod(rod(fg, { r: 0.045, pal: 'blue', name: "quark d" }), D, Vx); setRod(rod(fg, { r: 0.045, pal: 'blue', name: "quark u" }), Vx, V(X + 1.2, 3.0, 0));
    const wg = asm('wboson', root, { title: "El bosón W⁻", sub: `${(M.MW / 1000).toFixed(1)} GeV: tan pesado que solo alcanza ${M.RANGE_W.toFixed(4)} fm` });
    packet(wg, 'red', 'W⁻', { amp: 0.14, r: 0.035 }).set(Wv, tmp.copy(Wv).sub(Vx).normalize(), Vx.distanceTo(Wv), 0.35, 0);
    setRod(rod(wg, { r: 0.035, pal: 'blue', name: "Electrón" }), Wv, V(X + 3.4, 3.0, 0)); setRod(rod(wg, { r: 0.025, pal: 'dark', name: "Antineutrino" }), Wv, V(X + 5.2, 2.6, 0));
    const pt = [bead(fg, 0.12, 'red', "Ahora", 'hi'), bead(fg, 0.12, 'red', "Ahora", 'hi')];
    labels.push(mark('d', () => D.clone().add(V(0.35, 0.2, 0.2)), 'vec blue'), mark('u', () => V(X + 1.2, 3.0, 0).add(V(-0.35, 0, 0.2)), 'vec blue'),
      mark("W<sup>−</sup>", () => Vx.clone().lerp(Wv, 0.5).add(V(-0.1, 0.5, 0.2)), "vec red"), mark("e<sup>−</sup>", () => V(X + 3.4, 3.0, 0).add(V(-0.3, 0.2, 0.2)), 'vec blue'),
      mark("ν̄<sub>e</sub>", () => V(X + 5.2, 2.6, 0).add(V(0.3, 0, 0.2)), 'tick'), mark("tiempo ↑", () => V(X + 5.4, -2.4, 0), 'tick'),
      ...['u', 'd', 'd'].map((n, i) => ({ cls: 'vec', html: n, at: () => i === 2 && M.wkU(cur) > WK.hit ? null : q[i].position.clone().add(V(0, 0.42, 0.2)) })),
      { cls: 'vec', html: 'u', at: () => M.wkU(cur) > WK.hit ? q[2].position.clone().add(V(0, 0.42, 0.2)) : null },
      live(() => H.clone().add(V(0, -R - 0.5, 0)), () => M.wkU(cur) > WK.hit ? "protón: uud, carga +1" : "neutrón: udd, carga 0", 'mark'));
    const em = bead(hg, 0.12, 'blue', "Electrón que sale", 'hi'), nu = bead(hg, 0.24, 'red', "Ahora un quark arriba", 'hi');
    ups.push(s => {
      const t = M.wkU(s.c), f = ends(t / WK.run, 0.05), sz = Math.max(f, 1e-3), on = t > WK.hit;
      q.forEach((b, i) => { const a = 1.3 * s.c + i * 2.094, r = 0.75; b.position.set(H.x + r * Math.cos(a), H.y + r * Math.sin(a), 0.1); b.scale.setScalar(0.24 * sz); });
      q[2].visible = !on; nu.visible = on && f > 0.02; nu.position.copy(q[2].position); nu.scale.setScalar(0.24 * sz);   // the flavor change: red once it is a u
      // a marker climbs the diagram: up the d line to the vertex, then up the u line and out along the W to its split
      const u1 = M.clamp01(t / WK.hit), u2 = M.clamp01((t - WK.hit) / (WK.split - WK.hit)), u3 = M.clamp01((t - WK.split) / 3);
      pt[0].position.copy(D).lerp(Vx, u1); if (on) pt[0].position.copy(Vx).lerp(V(X + 1.2, 3.0, 0), M.clamp01((t - WK.hit) / 4));
      pt[1].visible = on && f > 0.02; pt[1].position.copy(Vx).lerp(Wv, u2); if (t > WK.split) pt[1].position.copy(Wv).lerp(V(X + 3.4, 3.0, 0), u3);
      pt.forEach(p => p.scale.setScalar(0.12 * sz));
      em.visible = t > WK.split && f > 0.02; em.position.copy(H).add(V(R * 0.7 + 1.2 * (t - WK.split), R * 0.7 + 0.6 * (t - WK.split), 0.1)); em.scale.setScalar(0.12 * sz);
    });
  }

  // ---------- 7.4 gravity and time: a photon climbing a tower, and the clocks on GPS satellites ----------
  {
    const X = ST.gravity, GR = M.GR, TX = X - 5.2, TB = -3.2, TH = 5.6;
    const tg = asm('tower', root, { title: "La torre de Harvard", sub: `Pound y Rebka, 1959: ${M.PR.h} m, un corrimiento de ${(M.PR_SHIFT * 1e15).toFixed(2)} × 10⁻¹⁵` });
    part(tg, box(0.9, TH, 0.9, 0.03), { pal: 'base', tone: 'mid', name: "Torre", pos: [TX, TB + TH / 2, -0.6] });
    const ph = packet(tg, 'red', "Rayo gamma subiendo", { amp: 0.14 });
    const EC = V(X - 0.4, -0.2, 0), ER = 0.6, OR = ER * M.GPS.r / M.RE;
    const eg = asm('earth', root, { title: "Tierra", sub: "los relojes de abajo están más hondo en la gravedad y andan más lentos" });
    bead(eg, ER, 'paper', "Tierra").position.copy(EC);
    const og = asm('orbit', root, { title: "Un satélite GPS", sub: `a 20,200 km de altura, ${(M.GPS_V / 1000).toFixed(2)} km/s, una órbita en ${M.GPS_T.toFixed(1)} h` });
    ring(og, 'dark', "Órbita", 0.015).set(EC, OR);
    const sat = bead(og, 0.16, 'blue', "Satélite", 'hi');
    const B = graphBoard(root, { at: [X + 2.8, -1.6, 0], x: [0, 3], y: [-10, 50], unit: [0.7, 0.07], grid: [1, 10], ticks: [1, 10], axes: false });
    const cg = asm('clocks', root, { title: "Lo que adelanta cada día el reloj del satélite", sub: `gravedad +${M.GPS_GR.toFixed(1)} μs, rapidez ${M.GPS_SR.toFixed(1)} μs: neto +${M.GPS_NET.toFixed(1)} μs` });
    const bars = [[0.5, M.GPS_GR, 'red'], [1.5, M.GPS_SR, 'blue'], [2.5, M.GPS_NET, 'ink']].map(([x, v, pal]) => { const m = part(cg, new THREE.BoxGeometry(0.5, 1, 0.3), { pal, tone: 'mid', name: pal === 'red' ? "Relatividad general" : pal === 'blue' ? "Relatividad especial" : "Neto" }); m.userData.home = null; return [m, x, v]; });
    setRod(rod(cg, { r: 0.015, pal: 'ink', name: "Cero" }), B.P(0, 0, 0.02), B.P(3, 0, 0.02));
    labels.push(mark(`+${M.GPS_GR.toFixed(1)}`, () => B.P(0.5, M.GPS_GR + 4), "vec red"), mark(`${M.GPS_SR.toFixed(1)}`, () => B.P(1.5, M.GPS_SR - 4), 'vec blue'), mark(`+${M.GPS_NET.toFixed(1)}`, () => B.P(2.5, M.GPS_NET + 4), 'vec'),
      mark('GR', () => B.P(0.5, -13), 'tick'), mark('SR', () => B.P(1.5, 4), 'tick'), mark('net', () => B.P(2.5, -13), 'tick'), mark("μs por día", () => B.P(1.5, 58), 'tick'),
      mark(`${M.PR.h} m`, () => V(TX + 0.8, TB + TH / 2, 0.3), 'tick'));
    ups.push(s => {
      const t = M.grU(s.c), f = ends(t / GR.run, 0.05), u = M.phase(s.c, 4) / 4, d = u * (TH + 1.2);
      ph.visible = f > 0.02 && d < TH; if (ph.visible) ph.set(V(TX, TB + d, 0.6), tmp.set(0, 1, 0), Math.min(1.2, d + 0.01), 0.24 * (1 + 0.25 * d / TH), -d * 14);   // the stretch drawn 10¹⁴ times larger
      const a = 2 * Math.PI * t / GR.run; sat.position.set(EC.x + OR * Math.cos(a), EC.y + OR * Math.sin(a), 0.1);
      bars.forEach(([m, x, v]) => { const h = v * f; m.visible = Math.abs(h) > 0.2; m.scale.set(1, Math.abs(h) * 0.07, 1); m.position.copy(B.P(x, h / 2, 0.15)); });
    });
  }

  // ---------- 7.5 the expanding universe: galaxies spreading apart, and Hubble's law ----------
  {
    const X = ST.cosmos, O = V(X - 3.4, 0.4, 0), S = 0.75;
    const gg = asm('galaxies', root, { title: "Galaxias", sub: "toda distancia crece en el mismo factor: no hay centro" });
    const gs = M.GALAXIES.map(() => bead(gg, 0.11, 'blue', "Galaxia", 'mid'));
    const us = bead(gg, 0.14, 'red', "Nosotros", 'hi');
    const ag = asm('arrowsv', root, { title: "Velocidades de recesión", sub: "el doble de lejos, el doble de rápido: v = H₀d" });
    const ar = M.GALAXIES.map(() => arrow(ag, 'blue', { r: 0.02, head: 0.12, headR: 0.06, name: "Velocidad de alejamiento de nosotros" }));
    const B = graphBoard(root, { at: [X + 0.9, -3.2, 0], x: [0, 400], y: [0, 30000], unit: [0.0105, 0.00018], grid: [50, 5000], ticks: [100, 10000] });
    const hg = asm('hubble', root, { title: "La ley de Hubble", sub: `H₀ ≈ ${M.H0} km/s por megaparsec; 1/H₀ = ${M.HUBBLE_T.toFixed(1)} mil millones de años` });
    curve(B, hg, d => M.H0 * d, 0, 400, { r: 0.035, pal: 'red', name: "v = H₀d" });
    const pts = [40, 90, 130, 180, 220, 270, 320, 370].map((d, i) => { const m = dot(hg, { r: 0.08, pal: 'blue', name: "Una galaxia" }); putAt(B, m, d, M.H0 * d * (1 + 0.12 * Math.sin(i * 2.7)), 0.05); return m; });
    const ex = dot(hg, { r: 0.12, pal: 'ink', name: `${M.EX5.d} Mpc` }); putAt(B, ex, M.EX5.d, M.EX5_V, 0.1);
    labels.push(...B.tickLabels({ xName: "<i>d</i> (Mpc)", yName: "<i>v</i> (km/s)" }), mark('us', () => O.clone().add(V(0.3, -0.3, 0.2)), "vec red"),
      live(() => O.clone().add(V(0, 3.6, 0)), () => `factor de escala ${M.csA(cur).toFixed(2)}`, 'mark'));
    void pts;
    ups.push(s => {
      const a = M.csA(s.c), u = M.phase(s.c, M.CS.run) / M.CS.run, f = ends(u, 0.08), sz = Math.max(f, 1e-3);
      M.GALAXIES.forEach(([x, y], i) => {
        const p = V(O.x + a * S * x, O.y + a * S * y, 0.05); gs[i].position.copy(p); gs[i].scale.setScalar(0.11 * sz);
        const isUs = Math.abs(x) < 0.3 && Math.abs(y) < 0.3; gs[i].visible = !isUs;
        setArrow(ar[i], p, tmp2.set(x, y, 0).multiplyScalar(0.28 * S), isUs ? 0 : f * 0.9);
      });
      us.position.copy(O).add(V(0, 0, 0.1)); us.scale.setScalar(0.14 * sz);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}

// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Colour code: red is light (photons, Planck's curve, X-ray spectra, gamma rays) and the positron; blue is the electron
// and what it carries off; grey and ink are the classical predictions and matter at rest.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, region } from '../kit.js';
import { part, box, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { V, ball, bead, packet, trail, mark, live, ends } from '../rel.js';
import * as M from './model.js';

export const ST = { blackbody: 0, photo: 28, xray: 56, compton: 84, pair: 112 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const tmp = V(), tmp2 = V();
  let cur = 0;
  ups.push(s => { cur = s.c; });

  // ---------- 4.1 blackbody: Planck's curve as the temperature changes, against the classical prediction ----------
  {
    const X = ST.blackbody, BB = M.BB;
    const B = graphBoard(root, { at: [X - 5.4, -3.0, 0], x: [0, BB.lmax], y: [0, BB.ymax], unit: [3.4, 4.2], grid: [0.25, 0.25], ticks: [1, 0.5] });
    const vg = asm('visible', root, { title: "Luz visible", sub: "de 0.38 a 0.75 μm: el ojo ve solo esta franja" });
    region(B, vg, { pal: 'blue', opacity: 0.12, name: "Banda visible" }).set(() => 0, () => BB.ymax, 0.38, 0.75);
    const fg = asm('fixed', root, { title: "Tres temperaturas", sub: "4000, 5000 y 6000 K: lo más caliente es más brillante en todas las longitudes de onda" });
    for (const T of [4000, 5000, 6000]) curve(B, fg, l => M.planck(l, T), 0.05, BB.lmax, { r: 0.016, pal: 'dark', tone: 'lo', name: `${T} K` });
    const pg = asm('planck', root, { title: "La ley de Planck", sub: "energía en cuantos hf: la curva se dobla hacia abajo en longitudes de onda cortas" });
    const pc = liveCurve(B, pg, { r: 0.04, pal: 'red', name: "La curva de Planck ahora", n: 220 });
    const pk = dot(pg, { r: 0.11, pal: 'red', name: "El pico" });
    const rg = asm('rj', root, { title: "La predicción clásica", sub: "Rayleigh–Jeans: sin límite en longitudes de onda cortas" });
    const rc = liveCurve(B, rg, { r: 0.022, pal: 'ink', tone: 'mid', name: "Rayleigh–Jeans", n: 160 });
    const wg = asm('wien', root, { title: "La ley de Wien", sub: "λmax T = 2.898 × 10⁻³ m·K: el máximo se desliza al cambiar T" });
    curve(B, wg, l => M.planck(l, M.WIEN * 1e6 / l), M.peakUm(6200), M.peakUm(3900), { r: 0.014, pal: 'red', tone: 'lo', name: "Trayectoria del máximo" });
    labels.push(...B.tickLabels({ xName: "λ (μm)", yName: 'brightness' }),
      mark('visible', () => B.P(0.565, BB.ymax - 0.06), 'tick'),
      mark('Rayleigh–Jeans', () => B.P(1.2, 1.0), 'tick'),
      live(() => { const T = M.bbT(cur), l = M.peakUm(T); return B.P(l + 0.12, M.planck(l, T) + 0.07); }, () => `${M.bbT(cur).toFixed(0)} K`, "vec red"),
      live(() => B.P(2.0, 0.85), () => `λ<sub>max</sub> = ${M.peakUm(M.bbT(cur)).toFixed(3)} μm`, 'mark'));
    ups.push(s => {
      const T = M.bbT(s.c), l = M.peakUm(T);
      pc.set(x => M.planck(x, T), 0.05, BB.lmax); rc.set(x => M.rj(x, T), (T / (M.HCK * M.NORM * BB.ymax)) ** 0.25, BB.lmax); putAt(B, pk, l, M.planck(l, T), 0.08);
    });
  }

  // ---------- 4.2 photoelectric: photons on a sodium plate, electrons out only above the threshold frequency ----------
  {
    const X = ST.photo, PE = M.PE, PX = X - 5.0, n = 3, per = 2.0;   // 8 bursts a run, so the loop closes
    const mg = asm('plate', root, { title: "Una superficie de sodio", sub: `función trabajo φ = ${M.NA.phi} eV: el costo de liberar un electrón` });
    part(mg, box(0.35, 4.2, 1.4, 0.03), { pal: 'dark', tone: 'mid', name: "Placa de sodio", pos: [PX, 0.2, 0] });
    const lg = asm('photons', root, { title: "Fotones", sub: "cada uno lleva E = hf; más luz significa más fotones, no fotones más grandes" });
    const ph = Array.from({ length: n }, () => packet(lg, 'red', "Fotón", { amp: 0.16 }));
    const eg = asm('electrons', root, { title: "Fotoelectrones", sub: "uno por fotón, con a lo sumo hf − φ de energía cinética" });
    const el = Array.from({ length: n }, () => bead(eg, 0.13, 'blue', "Fotoelectrón", 'hi'));
    const B = graphBoard(root, { at: [X + 0.4, -2.0, 0], x: [0, 12], y: [-2.5, 2.5], unit: [0.5, 0.8], grid: [1, 0.5], ticks: [2, 1] });
    const kg = asm('kline', root, { title: "La recta de Millikan", sub: "Kmax = hf − φ: pendiente h, la misma para todos los metales" });
    curve(B, kg, f => M.kmax(f * 1e14), M.F0 / 1e14, 12, { r: 0.035, pal: 'blue', name: "Kmax contra f" });
    curve(B, kg, f => M.kmax(f * 1e14), 0, M.F0 / 1e14, { r: 0.012, pal: 'dark', tone: 'lo', name: "Prolongada hacia atrás hasta −φ" });
    const kd = dot(kg, { r: 0.11, pal: 'red', name: "Ahora" });
    const src = V(X - 1.4, 3.0, 0), hitP = V(PX + 0.2, 0.6, 0), dir = hitP.clone().sub(src).normalize(), far = hitP.clone().sub(src).length();
    labels.push(...B.tickLabels({ xName: "<i>f</i> (10<sup>14</sup> Hz)", yName: "<i>K</i><sub>máx</sub> (eV)" }),
      mark(`−φ = −${M.NA.phi} eV`, () => B.P(1.4, -2.2), 'tick'), mark(`<i>f</i><sub>0</sub> = ${(M.F0 / 1e14).toFixed(2)}`, () => B.P(M.F0 / 1e14 + 0.3, -0.95), 'tick'),
      mark("Na", () => V(PX, -2.25, 0.8), 'tick'),
      live(() => V(X - 2.2, 3.6, 0), () => { const f = M.peF(cur); return `<i>f</i> = ${(f / 1e14).toFixed(2)} × 10<sup>14</sup> Hz, λ = ${(M.C / f * 1e9).toFixed(0)} nm`; }, 'mark'),
      live(() => V(X - 2.2, -2.6, 0), () => { const k = M.kmax(M.peF(cur)); return k > 0 ? `<i>K</i><sub>máx</sub> = ${k.toFixed(2)} eV` : "por debajo del umbral: no hay electrones"; }, "vec blue"));
    ups.push(s => {
      const f = M.peF(s.c), k = M.kmax(f), lam = 0.55 * (M.C / f * 1e9) / 1000, sp = 5.0;
      for (let i = 0; i < n; i++) {
        const u = M.phase(s.c + i * per / n, per), d = u * sp;      // the photon's head travels from src toward the plate
        ph[i].visible = d < far + 0.4; if (ph[i].visible) ph[i].set(src.clone().addScaledVector(dir, Math.min(d, far)), dir, Math.min(1.4, d + 0.01), lam, -d * 12);
        const w = u - far / sp, e = el[i];
        e.visible = k > 0 && w > 0;
        if (e.visible) { const v = 1.6 * Math.sqrt(k); e.position.set(hitP.x + 0.15 + v * w * 0.9, hitP.y - 0.15 * i - v * w * 0.45, 0.2 * i); }
      }
      putAt(B, kd, f / 1e14, k, 0.08);
    });
  }

  // ---------- 4.3 X-rays: the spectrum from a copper tube, its sharp cutoff, and Bragg reflection from a crystal ----------
  {
    const X = ST.xray, XR = M.XR, N = 1 / (4 * M.lmin(XR.vhi) ** 2);
    const sigma = 0.0011, lineH = kv => ((kv - M.CU.edge) / (XR.vhi - M.CU.edge)) ** 1.5;
    const spec = (l, kv) => M.kramers(l, kv) / N + lineH(kv) * (0.85 * Math.exp(-(((l - M.CU.ka) / sigma) ** 2) / 2) + 0.3 * Math.exp(-(((l - M.CU.kb) / sigma) ** 2) / 2));
    const B = graphBoard(root, { at: [X - 7.4, -3.0, 0], x: [0, 0.2], y: [0, 1.15], unit: [32, 4.0], grid: [0.01, 0.25], ticks: [0.05, 0.5] });
    const sg = asm('spectrum', root, { title: "El espectro de rayos X", sub: "un continuo suave de electrones que frenan, más las líneas definidas del cobre" });
    const sc = liveCurve(B, sg, { r: 0.035, pal: 'red', name: "Intensidad", n: 420 });
    const cg = asm('cutoff', root, { title: "El corte", sub: "λmin = hc/eV: toda la energía de un electrón en un fotón" });
    const cd = dot(cg, { r: 0.11, pal: 'blue', name: "λmin" });
    // a rock-salt crystal: rows of ions d apart, two rays reflecting at the Bragg angle
    const CX = X + 3.0, CY = -1.6, dd = 0.85, th = M.BRAGG * Math.PI / 180;
    const xg = asm('crystal', root, { title: "Un cristal", sub: `sal de roca: planos separados d = ${M.NACL.d} nm` });
    for (let r = 0; r < 3; r++) for (let k = 0; k < 7; k++) part(xg, ball, { pal: (r + k) % 2 ? 'dark' : 'paper', tone: 'mid', name: (r + k) % 2 ? "Ion Cl⁻" : "Ion Na⁺", pos: [CX - 2.4 + k * 0.8, CY - r * dd, 0] }).scale.setScalar(0.17);
    const bg = asm('bragg', root, { title: "Reflexión de Bragg", sub: "2d sen θ = nλ: los rayos de planos vecinos llegan en fase" });
    const u = V(Math.cos(th), -Math.sin(th), 0), uo = V(Math.cos(th), Math.sin(th), 0), P0 = V(CX - 0.4, CY, 0.2), P1 = V(CX - 0.4, CY - dd, 0.2);
    [[P0, 2.4], [P1, 2.4 + dd * Math.sin(th)]].forEach(([P, L]) => {
      setRod(rod(bg, { r: 0.03, pal: 'red', name: "Rayo incidente" }), P.clone().addScaledVector(u, -L), P);
      setRod(rod(bg, { r: 0.03, pal: 'red', name: "Rayo reflejado" }), P, P.clone().addScaledVector(uo, L));
    });
    const ds = dd * Math.sin(th), lift = V(0, 0, 0.06);
    setRod(rod(bg, { r: 0.055, pal: 'blue', name: "Trayecto extra de entrada: d sen θ" }), P1.clone().addScaledVector(u, -ds).add(lift), P1.clone().add(lift));
    setRod(rod(bg, { r: 0.055, pal: 'blue', name: "Trayecto extra de salida: d sen θ" }), P1.clone().add(lift), P1.clone().addScaledVector(uo, ds).add(lift));
    labels.push(...B.tickLabels({ xName: "λ (nm)", yName: 'intensity' }),
      live(() => B.P(M.CU.ka + 0.008, Math.min(spec(M.CU.ka, M.xrV(cur)), 1.0) + 0.06), () => "K<sub>α</sub>", "vec red"), live(() => B.P(M.CU.kb - 0.014, Math.min(spec(M.CU.kb, M.xrV(cur)), 1.0) + 0.06), () => "K<sub>β</sub>", "vec red"),
      live(() => { const kv = M.xrV(cur); return B.P(M.lmin(kv) + 0.006, 0.14); }, () => `λ<sub>min</sub> = ${(M.lmin(M.xrV(cur)) * 1000).toFixed(1)} pm`, "vec blue"),
      live(() => B.P(0.03, 1.05), () => `tubo a ${M.xrV(cur).toFixed(1)} kV`, 'mark'),
      mark(`θ = ${M.BRAGG.toFixed(1)}°`, () => V(CX + 1.2, CY + 0.25, 0.3), 'tick'),
      mark("<i>d</i>", () => V(CX - 3.0, CY - dd / 2, 0.3), 'tick'));
    ups.push(s => { const kv = M.xrV(s.c); sc.set(l => Math.min(spec(l, kv), 1.15), 0.004, 0.2); putAt(B, cd, M.lmin(kv), 0, 0.1); });
  }

  // ---------- 4.4 Compton: an X-ray photon bounces off an electron and leaves with a longer wavelength ----------
  {
    const X = ST.compton, CO = M.CO, O = V(X - 3.2, 0.4, 0), sp = 1.6;
    const ig = asm('incoming', root, { title: "El rayo X incidente", sub: `λ = ${M.EX4.lam} pm, cantidad de movimiento h/λ` });
    const pin = packet(ig, 'red', "Fotón incidente", { amp: 0.16 });
    const og = asm('scattered', root, { title: "El rayo X dispersado", sub: "mayor longitud de onda: cedió algo de energía al electrón" });
    const pout = packet(og, 'red', "Fotón dispersado", { amp: 0.16 });
    const eg = asm('electron', root, { title: "El electrón que retrocede", sub: "se lleva la cantidad de movimiento que perdió el fotón" });
    const el = bead(eg, 0.2, 'blue', "Electrón", 'hi'), ea = arrow(eg, 'blue', { r: 0.045, head: 0.24, headR: 0.12, name: "Cantidad de movimiento del electrón" });
    const B = graphBoard(root, { at: [X + 0.2, -3.2, 0], x: [0, 180], y: [0, 5], unit: [0.028, 0.8], grid: [30, 1], ticks: [60, 1] });
    const gg = asm('shift', root, { title: "El corrimiento Compton", sub: "Δλ = (h/mc)(1 − cos θ): hasta 2h/mc = 4.85 pm" });
    curve(B, gg, M.dLam, 0, 180, { r: 0.035, pal: 'blue', name: "Δλ contra θ" });
    const gd = dot(gg, { r: 0.11, pal: 'red', name: "Este ángulo de dispersión" });
    labels.push(...B.tickLabels({ xName: "θ (°)", yName: "Δλ (pm)" }),
      { cls: 'mark', html: "e<sup>−</sup>", at: () => el.visible ? el.position.clone().add(V(0, -0.5, 0)) : null },
      live(() => V(X - 3.4, 3.4, 0), () => { const a = M.coAngle(cur); return `θ = ${a}°: λ′ = ${(M.EX4.lam + M.dLam(a)).toFixed(2)} pm`; }, 'mark'));
    ups.push(s => {
      const t = M.coU(s.c), a = M.coAngle(s.c), r = a * Math.PI / 180, f = ends(t / CO.run, 0.05), lam = 0.42, lam2 = lam * (1 + 0.12 * M.dLam(a));   // the change drawn about 25 times larger
      const pre = t < CO.hit, d = (t - CO.hit) * sp;
      pin.visible = pre && f > 0.02; if (pin.visible) { const head = O.clone().add(V(-(CO.hit - t) * sp, 0, 0)); pin.set(head, tmp.set(1, 0, 0), Math.min(1.6, t * sp + 0.01), lam, -t * 14); }
      pout.visible = !pre && f > 0.02; if (pout.visible) { tmp2.set(Math.cos(r), Math.sin(r), 0); pout.set(O.clone().addScaledVector(tmp2, d), tmp2, Math.min(1.6, d + 0.01), lam2, -t * 14); }
      const [px, py] = M.recoil(M.EX4.lam, a), pl = Math.hypot(px, py), e = V(px / pl, py / pl, 0);
      el.position.copy(O).addScaledVector(e, pre ? 0 : 0.55 * d); el.scale.setScalar(0.2 * Math.max(f, 1e-3)); el.visible = f > 0.02;
      setArrow(ea, el.position.clone().add(V(0, 0, 0.3)), tmp.copy(e).multiplyScalar(1.4), pre ? 0 : f);
      putAt(B, gd, a, M.dLam(a), 0.08); gd.visible = !pre;
    });
  }

  // ---------- 4.5 pair production near a nucleus, then annihilation into two 511 keV photons ----------
  {
    const X = ST.pair, PP = M.PP, A = V(X - 3.4, 0.6, 0), Bn = V(X + 3.2, 0.6, 0), sp = 1.8;
    const ng = asm('nucleus', root, { title: "Un núcleo pesado", sub: "absorbe cantidad de movimiento, así que un solo fotón puede producir un par" });
    bead(ng, 0.36, 'dark', "Núcleo").position.copy(A).add(V(0, -0.45, 0));
    const gg = asm('gamma', root, { title: "El rayo gamma", sub: `${M.EX5.E.toFixed(2)} MeV, por encima del umbral de ${M.THRESH.toFixed(3)} MeV` });
    const gm = packet(gg, 'red', "Fotón de rayos gamma", { amp: 0.17 });
    const pg = asm('pairs', root, { title: "Un electrón y un positrón", sub: "las cargas opuestas se curvan en sentidos contrarios en un campo magnético" });
    const em = bead(pg, 0.16, 'blue', "Electrón", 'hi'), ep = bead(pg, 0.16, 'red', "Positrón", 'hi');
    const tm = trail(pg, 'blue', "Trayectoria del electrón"), tp = trail(pg, 'red', "Trayectoria del positrón");
    const ag = asm('annihilation', root, { title: "Aniquilación", sub: "e⁺ + e⁻ en reposo → dos fotones de 511 keV, en sentidos opuestos" });
    const am = bead(ag, 0.16, 'blue', "Electrón", 'hi'), ap = bead(ag, 0.16, 'red', "Positrón", 'hi');
    const g1 = packet(ag, 'red', "Fotón, 511 keV", { amp: 0.15 }), g2 = packet(ag, 'red', "Fotón, 511 keV", { amp: 0.15 });
    const fl = part(root, ball, { tone: 'faint', name: "Destello de aniquilación", mat: shadeMat('red', { opacity: 0.3 }) }); fl.userData.noEdge = true; fl.userData.home = null;
    const R0 = 1.25, k = 0.11, om = 2.3;
    const spiral = (s, sg) => { const ph = om * s, R = R0 * Math.exp(-k * ph), a = -Math.PI / 2 + ph; return V(A.x + R * Math.cos(a), A.y + sg * (R0 + R * Math.sin(a)), 0.1); };
    labels.push({ cls: 'mark', html: "e<sup>−</sup>", at: () => em.visible ? em.position.clone().add(V(0.35, -0.3, 0)) : null },
      { cls: 'mark', html: "e<sup>+</sup>", at: () => ep.visible ? ep.position.clone().add(V(0.35, 0.3, 0)) : null },
      { cls: 'mark', html: "511 keV", at: () => g1.visible ? g1.userData.head.clone().add(V(0.3, 0.3, 0)) : null },
      { cls: 'mark', html: "511 keV", at: () => g2.visible ? g2.userData.head.clone().add(V(0.3, -0.3, 0)) : null },
      mark("<b>B</b> hacia la página", () => V(X - 3.4, -2.9, 0), 'tick'));
    g1.userData.head = V(); g2.userData.head = V();
    ups.push(st => {
      const t = M.ppU(st.c), f = ends(t / PP.run, 0.05), sz = Math.max(f, 1e-3);
      gm.visible = t < PP.hit && f > 0.02; if (gm.visible) gm.set(A.clone().add(V(-(PP.hit - t) * sp, 0, 0)), tmp.set(1, 0, 0), Math.min(1.5, t * sp + 0.01), 0.28, -t * 14);
      const s = Math.max(t - PP.hit, 0), on = t > PP.hit && f > 0.02, upto = Math.min(s, PP.ann - PP.hit - 0.5);
      em.visible = ep.visible = on && t < PP.ann; tm.visible = tp.visible = on;
      if (on) {
        const pts = n => Array.from({ length: n + 1 }, (_, i) => i * upto / n);
        const ss = pts(110); tp.set(ss.map(u => spiral(u, 1))); tm.set(ss.map(u => spiral(u, -1)));
        ep.position.copy(spiral(upto, 1)); em.position.copy(spiral(upto, -1));
      }
      // the annihilation: a slow positron meets an electron at rest
      const w = t - PP.ann, meet = 1.5;
      am.visible = ap.visible = t > PP.ann - 1.2 && w < meet && f > 0.02;
      am.position.copy(Bn).add(V(0.12, 0, 0)); ap.position.copy(Bn).add(V(-0.12 - 1.4 * (1 - M.clamp01((w + 1.2) / (meet + 1.2))), 0, 0));
      am.scale.setScalar(0.16 * sz); ap.scale.setScalar(0.16 * sz);
      const q = w - meet, d = q * sp, dir = tmp2.set(Math.cos(0.9), Math.sin(0.9), 0);
      g1.visible = g2.visible = q > 0 && f > 0.02;
      if (g1.visible) {
        g1.userData.head.copy(Bn).addScaledVector(dir, d); g1.set(g1.userData.head, dir, Math.min(1.4, d + 0.01), 0.3, -q * 14);
        const dm = dir.clone().negate(); g2.userData.head.copy(Bn).addScaledVector(dm, d); g2.set(g2.userData.head, dm, Math.min(1.4, d + 0.01), 0.3, -q * 14);
      }
      const fq = q / 0.7; fl.visible = fq > 0 && fq < 1; fl.position.copy(Bn); fl.scale.setScalar(0.3 + 1.2 * fq); fl.material.uniforms.uOpacity.value = 0.35 * (1 - fq);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}

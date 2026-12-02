// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Molecules from the chemistry kit (C ink, O red, N blue, H paper, S grey) for the plume, the smog reactions and the
// catalytic converter; graph paper from the calculus kit for the smog day, the inversion profile and the noise level;
// paper solids for the plant, the valley, the hair, the house, the precipitator and the lakes.
// Colour code: red for what the page is about (secondary pollutants, ozone, the warm lid, PM₂.₅, radon, acid rain,
// the noise), blue for a second actor (NO₂ on the day graph, cool air, PM₁₀, sunlight scattered, water, the bird).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, rod, setRod, putAt, region, V } from '../kit.js';
import { part, box, cyl, arrow, setArrow, shadeMat, liveTube } from '../engine/parts.js';
import { atom, molecule, domains } from '../molecules.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { stack: 0, smog: 30, day: 58, inv: 86, pm: 116, radon: 144, cat: 172, esp: 198, acid: 226, noise: 256 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
// fade in and out at the ends of a 0 … 1 run
const ends = (u, e = 0.08) => Math.min(1, u / e, (1 - u) / e);
// a mesh placed every frame (never by the explode springs)
const mover = (parent, geo, opts) => { const m = part(parent, geo, opts); m.userData.home = null; return m; };
// a translucent solid whose opacity update() sets
function glass(parent, geo, pal, opacity, opts) {
  const mat = shadeMat(pal, { opacity }).clone(); mat.depthWrite = false;
  const m = part(parent, geo, { pal, mat, ...opts }); m.fade = o => { mat.uniforms.uOpacity.value = o; m.visible = o > 0.01; };
  return m;
}
// a thin dashed line between two world points
function dashed(parent, a, b, color = COLOR.axis) {
  const geo = new THREE.BufferGeometry().setFromPoints([a, b]);
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: 0.12, gapSize: 0.08 }));
  l.userData = { noEdge: true }; l.computeLineDistances(); parent.add(l); return l;
}
const deg = d => d * Math.PI / 180;
const ang = (P, L, d) => [P[0] + L * Math.cos(deg(d)), P[1] + L * Math.sin(deg(d))];
const bent = (L, a) => [[-L * Math.sin(deg(a / 2)), -L * Math.cos(deg(a / 2))], [L * Math.sin(deg(a / 2)), -L * Math.cos(deg(a / 2))]];
// the molecules, positions in ångström (bond lengths and angles real)
const tet = domains(4).map(v => v.multiplyScalar(1.09));
const MOL = {
  CO2: { atoms: [['O', -1.16, 0], ['C', 0, 0], ['O', 1.16, 0]], bonds: [[0, 1, 2], [1, 2, 2]] },
  SO2: { atoms: [['S', 0, 0.3], ...bent(1.43, 119).map(([x, y]) => ['O', x, y + 0.3])], bonds: [[0, 1, 2], [0, 2, 2]] },
  NO2: { atoms: [['N', 0, 0.25], ...bent(1.2, 134).map(([x, y]) => ['O', x, y + 0.25])], bonds: [[0, 1, 2], [0, 2]] },
  NO: { atoms: [['N', -0.58, 0], ['O', 0.58, 0]], bonds: [[0, 1, 2]] },
  CO: { atoms: [['C', -0.56, 0], ['O', 0.56, 0]], bonds: [[0, 1, 3]] },
  O3: { atoms: [['O', 0, 0.35], ...bent(1.28, 117).map(([x, y]) => ['O', x, y + 0.35])], bonds: [[0, 1, 2], [0, 2]] },
  O2: { atoms: [['O', -0.6, 0], ['O', 0.6, 0]], bonds: [[0, 1, 2]] },
  N2: { atoms: [['N', -0.55, 0], ['N', 0.55, 0]], bonds: [[0, 1, 3]] },
  H2O: { atoms: [['O', 0, 0.3], ...bent(0.96, 104.5).map(([x, y]) => ['H', x, y + 0.3])], bonds: [[0, 1], [0, 2]] },
  CH4: { atoms: [['C', 0, 0, 0], ...tet.map(v => ['H', v.x, v.y, v.z])], bonds: [[0, 1], [0, 2], [0, 3], [0, 4]] },
};
// a small ball-and-stick molecule to move about as one group
const small = (parent, f, name, unit = 0.42) => molecule(parent, { ...MOL[f], unit, stick: true, name }).group;
// keyframed poses: times T (0 … 1) and poses P, each a list of [x, y, scale]; smooth between neighbours
function keyed(T, P) {
  return (u, out) => {
    let i = 0; while (i < T.length - 2 && u >= T[i + 1]) i++;
    const w = M.smooth(T[i], T[i + 1], u);
    P[i].forEach((a, j) => { const b = P[i + 1][j]; for (let k = 0; k < 3; k++) out[j][k] = a[k] + (b[k] - a[k]) * w; });
  };
}
// a closed circle of radius r about c in the horizontal plane, for liveTube rings
const ringPts = (pts, c, r, y = 0) => pts.forEach((p, i) => { const t = i / (pts.length - 1) * Math.PI * 2; p.set(c.x + r * Math.cos(t), c.y + y, c.z + r * Math.sin(t)); });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void

  // ---------- 7.1 primary pollutants from a coal plant and a car; secondary ones forming downwind ----------
  {
    const x0 = ST.stack;
    part(root, box(18, 0.3, 5, 0.04), { pal: 'base', tone: 'lo', pos: [x0, -0.15, 0], name: "Solo" });
    const pl = asm('plant', root, { title: "Uma usina termelétrica a carvão", sub: "queima de carvão: CO₂, SO₂, NOₓ, material particulado, mercúrio" });
    part(pl, box(3.2, 2.2, 2.4, 0.05), { pal: 'paper', pos: [x0 - 6.4, 1.1, -0.4], name: "Casa das caldeiras" });
    part(pl, cyl(0.42, 6.4, 32, 0.32), { pal: 'paper', tone: 'mid', pos: [x0 - 4.3, 3.2, -0.4], name: "Chaminé" });
    part(pl, box(1.4, 0.7, 1.2, 0.05), { pal: 'ink', tone: 'mid', pos: [x0 - 8.6, 0.35, 0.6], name: "Carvão" });
    const car = asm('car', root, { title: "Um carro", sub: "queima de gasolina: NOₓ, CO, hidrocarbonetos" });
    part(car, box(2.0, 0.6, 1.0, 0.12), { pal: 'paper', pos: [x0 - 1.6, 0.6, 1.2], name: "Carroceria" });
    part(car, box(1.1, 0.5, 0.9, 0.1), { pal: 'paper', pos: [x0 - 1.8, 1.12, 1.2], name: "Cabine" });
    for (const dx of [-0.65, 0.65]) for (const dz of [0.72, 1.68]) part(car, cyl(0.26, 0.16, 20).rotateX(Math.PI / 2), { pal: 'ink', pos: [x0 - 1.6 + dx, 0.28, dz], name: "Roda" });
    part(car, cyl(0.07, 0.4, 12).rotateZ(Math.PI / 2), { pal: 'dark', pos: [x0 - 0.45, 0.42, 1.5], name: "Escapamento" });
    const sun = asm('sun1', root, { title: "Luz solar", sub: "impulsiona as reações que formam os poluentes secundários" });
    [0, 1, 2].forEach(k => setArrow(arrow(sun, 'dark', { r: 0.035, head: 0.26, headR: 0.1, name: "Luz solar" }), V(x0 + 2.2 + k * 1.4, 10.4, -0.4), V(0.7, -1.6, 0)));
    labels.push(mark('sunlight', () => V(x0 + 3.6, 10.8, -0.4), 'board'));
    const paths = [
      new THREE.CatmullRomCurve3([V(x0 - 4.3, 6.5, -0.4), V(x0 - 3.2, 7.6, -0.3), V(x0 + 0.5, 8.2, 0), V(x0 + 4, 8.1, 0.2), V(x0 + 8.4, 7.6, 0.3)]),
      new THREE.CatmullRomCurve3([V(x0 - 0.2, 0.42, 1.5), V(x0 + 1.4, 0.9, 1.5), V(x0 + 3.6, 2.2, 1.3), V(x0 + 6.0, 3.4, 1.0), V(x0 + 8.4, 4.0, 0.8)]),
    ];
    const kinds = [['so2', 'co2', 'pm', 'no2', 'co2', 'so2', 'pm', 'no2', 'co2', 'so2'], ['co', 'no2', 'co', 'no2', 'pm']];
    const F = { co2: 'CO2', so2: 'SO2', no2: 'NO2', co: 'CO' }, G = {};
    for (const e of M.EMIT) G[e.key] = asm(e.key, root, { title: `${e.name}, ${e.f}`, sub: e.turns ? `primário: vira ${e.turns} a favor do vento` : "primário: emitido diretamente" });
    G.sulf = asm('sulf', root, { title: "Ácido sulfúrico, H₂SO₄", sub: "secundário: SO₂ oxidado em ar úmido" });
    G.o3 = asm('o3', root, { title: "Ozônio, O₃", sub: "secundário: formado a partir de NO₂ sob a luz solar" });
    const pmGeo = new THREE.SphereGeometry(0.17, 16, 12), drop = new THREE.SphereGeometry(0.26, 20, 14), toks = [];
    kinds.forEach((list, pi) => list.forEach((k, j) => {
      const a = k === 'pm' ? mover(G.pm, pmGeo, { pal: 'ink', tone: 'hi', name: "Partícula" }) : small(G[k], F[k], M.EMIT.find(e => e.key === k).name);
      const b = k === 'so2' ? mover(G.sulf, drop, { pal: 'red', tone: 'hi', name: "Gotícula de ácido sulfúrico" }) : k === 'no2' ? small(G.o3, 'O3', "Ozônio") : null;
      toks.push({ a, b, k, path: paths[pi], ph: j / list.length, spin: j * 1.7 });
    }));
    const first = {};
    toks.forEach(T => { first[T.k] ??= T; });
    labels.push(mark("poluentes primários<br>emitidos diretamente", () => V(x0 - 7.6, 4.8, 0), 'board'), mark("poluentes secundários<br>formados no ar", () => V(x0 + 7.4, 10.6, 0.3), 'board'));
    const fl = { co2: ['CO₂', 'CO₂'], so2: ['SO₂', 'H₂SO₄'], no2: ['NO₂', 'O₃'], co: ['CO', 'CO'], pm: ['PM', 'PM'] };
    for (const k in first) { const T = first[k]; labels.push(live(() => (T.u > 0.08 && T.u < 0.92 ? T.at.clone().add(V(0, 0.55, 0)) : null), () => fl[k][T.u > M.PLUME.react ? 1 : 0], 'tick')); }
    ups.push(s => toks.forEach(T => {
      const u = T.u = M.frac(s.c + T.ph * M.PLUME.run, M.PLUME.run), p = T.at = T.path.getPointAt(u), sc = Math.max(0.001, ends(u));
      const after = T.b && u > M.PLUME.react, pop = M.smooth(M.PLUME.react, M.PLUME.react + 0.05, u);
      T.a.visible = !after; T.a.position.copy(p); T.a.scale.setScalar(sc); T.a.rotation.set(0, 0, Math.sin(u * 6 + T.spin) * 0.6);
      if (T.b) { T.b.visible = after; T.b.position.copy(p); T.b.scale.setScalar(sc * (0.4 + 0.6 * pop)); T.b.rotation.set(0, 0, Math.sin(u * 5 + T.spin) * 0.4); }
    }));
  }

  // ---------- 7.2 photochemical smog: the reactions, in two lanes ----------
  {
    const S = 0.82, P = M.PH, lanes = [{ y: 2.6, key: 'laneA' }, { y: -2.4, key: 'laneB' }];
    const N0 = [-4, 0], Oa0 = ang(N0, 1.2, 203), Ob0 = ang(N0, 1.2, 337), Oc0 = [0, 0.2], Od0 = [1.21, 0.2];
    const N1 = [-4.4, 0.1], Oa1 = ang(N1, 1.15, 203), ObF = ang(Oc0, 1.28, 117), Od1 = ang(Oc0, 1.28, 0);
    const p = (q, s = 1, d = [0, 0]) => [q[0] + d[0], q[1] + d[1], s];
    // upper lane, atoms N Oa Ob Oc Od: NO gets back its O from the ozone, so the loop returns to its start
    const Nm = ang(ObF, 1.2, 157), Oam = ang(Nm, 1.2, 203), dA = [-0.9, 0.5];
    const start = [p(N0), p(Oa0), p(Ob0), p(Oc0), p(Od0)], made = [p(N1), p(Oa1), p(ObF), p(Oc0), p(Od1)];
    const poseA = keyed([0, P.split, P.o3, 0.5, P.meet, P.back, 1], [start, start, made, made, [p(Nm), p(Oam), p(ObF), p(Oc0), p(Od1)],
      [p(Nm, 1, dA), p(Oam, 1, dA), p(ObF, 1, dA), p(Oc0), p(Od0)], start]);
    // lower lane, atoms N Oa Ob Oc Od C Oe Of Og Oh: the VOC radical's O goes to NO; the ozone is left over and drifts off,
    // and a fresh O₂ (Og Oh) takes the first one's place
    const OfM = ang(N1, 1.2, 337), OeM = ang(OfM, 1.3, 290), CM = ang(OeM, 1.43, 250), dR = [1.4, -2.2], dRO = [-1.2, -1.3], dO3 = [2.4, 0.5], dO3b = [3.4, 0.8];
    const voc = (s, d) => [p(CM, s, d), p(OeM, s, d), p(OfM, s, d)];
    const fresh = s => [p(Oc0, s), p(Od0, s)];
    const startB = [...start, ...voc(0, dR), ...fresh(0)], madeB = [...made, ...voc(1, dR), ...fresh(0)];
    const meetB = [...made, ...voc(1, [0, 0]), ...fresh(0)];
    const afterB = [p(N0), p(Oa0), p(ObF, 1, dO3), p(Oc0, 1, dO3), p(Od1, 1, dO3), p(CM, 1, dRO), p(OeM, 1, dRO), p(Ob0), ...fresh(0)];
    const goneB = [p(N0), p(Oa0), p(ObF, 0, dO3b), p(Oc0, 0, dO3b), p(Od1, 0, dO3b), p(CM, 0, [-1.8, -2]), p(OeM, 0, [-1.8, -2]), p(Ob0), ...fresh(0)];
    const endB = [p(N0), p(Oa0), p(ObF, 0, dO3b), p(Oc0, 0, dO3b), p(Od1, 0, dO3b), p(CM, 0, [-1.8, -2]), p(OeM, 0, [-1.8, -2]), p(Ob0), ...fresh(1)];
    const poseB = keyed([0, P.split, P.o3, 0.5, P.meet, P.back, 0.9, 1], [startB, startB, madeB, madeB, meetB, afterB, goneB, endB]);
    const lightG = asm('light', root, { title: "Luz solar", sub: `a luz com comprimento de onda menor que cerca de ${M.WAVE.NO2} nm divide o NO₂` });
    const vocG = asm('voc', root, { title: "Um radical de COV, RO₂", sub: "formado a partir de um composto orgânico volátil sob a luz solar" });
    const EL = [['N', 'O', 'O', 'O', 'O'], ['N', 'O', 'O', 'O', 'O', 'C', 'O', 'O', 'O', 'O']];
    const BONDS = [
      [[0, 1, () => true], [0, 2, u => u < P.split || u >= P.meet], [2, 3, u => u >= P.o3 - 0.03 && u < P.meet], [3, 4, () => true]],
      [[0, 1, () => true], [0, 2, u => u < P.split], [2, 3, u => u >= P.o3 - 0.03], [3, 4, () => true], [5, 6, () => true], [6, 7, u => u < P.meet], [0, 7, u => u >= P.meet], [8, 9, () => true]],
    ];
    const steps = [
      [[P.split, "a luz solar divide NO₂ em NO + O"], [0.5, "O + O₂ → O₃"], [P.back, "NO + O₃ → NO₂ + O₂"], [1, "de volta ao ponto de partida: nenhum ozônio ganho"]],
      [[P.split, "a luz solar divide NO₂ em NO + O"], [0.5, "O + O₂ → O₃"], [P.back, "RO₂ + NO → RO + NO₂"], [1, "o ozônio sobra: ele se acumula"]],
    ];
    const tmp = V(), tmp2 = V();
    lanes.forEach((L, li) => {
      const g = asm(L.key, root, li ? { title: "Com COVs", sub: "um radical de COV converte o NO de volta em NO₂, então o ozônio se acumula" } : { title: "Sem COVs", sub: "o NO formado pela luz solar destrói o ozônio: nenhum ganho líquido" });
      const W = (q, out) => out.set(ST.smog + q[0] * S, L.y + q[1] * S, 0);
      const atoms = EL[li].map((el, i) => { const a = atom(li && i >= 5 && i <= 7 ? vocG : g, el, [0, 0, 0], { name: el === 'C' ? "R (a parte orgânica)" : el }); a.userData.home = null; return a; });
      const pose = atoms.map(() => [0, 0, 1]), wp = atoms.map(() => V());
      const bonds = BONDS[li].map(([i, j, on]) => ({ i, j, on, m: rod(li && i >= 5 && j <= 7 ? vocG : g, { r: 0.07, pal: 'dark', tone: 'lo', name: "Ligação" }) }));
      const beam = arrow(lightG, 'dark', { r: 0.045, head: 0.3, headR: 0.13, name: "Luz solar" }), bd = V(0.42, -1, 0).normalize();
      const f = li ? poseB : poseA;
      let now = 0;
      labels.push(mark(li ? "com COVs" : "sem COVs", () => V(ST.smog - 6.4, L.y + 2.1, 0), 'board'),
        live(() => V(ST.smog + 1.2, L.y + 2.1, 0), () => steps[li].find(([t]) => now < t)?.[1] ?? steps[li][3][1], 'mark'),
        live(() => (now >= P.o3 && (li || now < P.meet) && now < 0.9 ? wp[3].clone().add(V(0.2, 1.05, 0)) : null), () => 'O₃', 'tick'));
      if (li) labels.push(live(() => (now > P.o3 && now < P.back + 0.05 ? wp[5].clone().add(V(-0.5, -0.45, 0)) : null), () => (now < P.meet ? 'RO₂' : 'RO'), 'tick'));
      ups.push(s => {
        const u = now = M.frac(s.c, M.SMOG.run); f(u, pose);
        atoms.forEach((a, i) => { W(pose[i], a.position); wp[i].copy(a.position); a.scale.setScalar(Math.max(pose[i][2], 1e-3)); a.visible = pose[i][2] > 0.01; });
        for (const b of bonds) {
          const sc = Math.min(pose[b.i][2], pose[b.j][2]);
          b.m.visible = b.on(u) && sc > 0.01; if (b.m.visible) { setRod(b.m, wp[b.i], wp[b.j]); b.m.scale.x = b.m.scale.z = sc; }
        }
        const t = (u - 0.01) / (P.split - 0.01);
        W([N0[0] + 0.1, N0[1] + 0.5], tmp2); tmp.copy(tmp2).addScaledVector(bd, -1.4 - 3.2 * (1 - Math.min(1, Math.max(0, t))));
        setArrow(beam, tmp, bd.clone().multiplyScalar(1.4), t > 0 && t < 1 ? 1 : 0);
      });
    });
  }

  // ---------- 7.2 a smoggy summer day: NO, then NO₂, then O₃ ----------
  {
    const B = graphBoard(root, { at: [ST.day - 6, -3.6, 0], x: [0, 24], y: [0, 110], unit: [0.5, 0.06], grid: [2, 10], ticks: [6, 20] });
    const spec = [['dNO', M.NO, 'ink', "Óxido nítrico, NO", "dos escapamentos: atinge o pico no horário de pico da manhã"], ['dNO2', M.NO2c, 'blue', "Dióxido de nitrogênio, NO₂", "NO oxidado no ar: atinge o pico algumas horas depois"],
      ['dO3', M.O3, 'red', "Ozônio, O₃", "formado a partir do NO₂ sob luz solar: atinge o pico no meio da tarde"]];
    const tr = spec.map(([key, fn, pal, title, sub]) => {
      const g = asm(key, root, { title, sub });
      curve(B, g, fn, 0, 24, { r: 0.016, pal: 'dark', tone: 'faint', name: `${title}, o dia todo` });
      return { fn, lc: liveCurve(B, g, { pal, r: 0.045, name: title }), hd: mover(g, new THREE.SphereGeometry(0.12, 20, 14), { pal, tone: 'hi', name: `${title} agora` }) };
    });
    const sg = asm('dStd', root, { title: "O padrão de ozônio", sub: `${M.O3_STD} ppb em 8 horas (EPA)` });
    setRod(rod(sg, { r: 0.022, pal: 'dark', tone: 'lo', name: "Padrão" }), B.P(0, M.O3_STD, 0.02), B.P(24, M.O3_STD, 0.02));
    const sun = asm('dSun', root, { title: "O Sol", sub: "acima do horizonte das 6 da manhã às 6 da tarde neste dia" });
    const ball = mover(sun, new THREE.SphereGeometry(0.42, 28, 18), { pal: 'paper', tone: 'mid', name: "O Sol" });
    const gl = new THREE.Group(); root.add(gl);
    dashed(gl, V(0, 0, 0), V(0, 110 * B.uy, 0));
    let h = 0;
    const tag = h => (h % 12 || 12) + (h < 12 || h === 24 ? ' am' : ' pm');
    labels.push(...B.tickLabels({ xName: "<span>hora</span>", yName: "<span>ppb</span>", skipX: [6, 12, 18, 24] }), ...[6, 12, 18, 24].map(x => ({ cls: 'tick', html: x === 12 ? 'noon' : x === 24 ? 'midnight' : tag(x), at: () => B.P(x, 0).add(V(0.1, -0.2, 0)) })),
      mark('NO', () => B.P(M.PEAK.NO + 0.4, M.NO(M.PEAK.NO) + 7)), mark("NO<sub>2</sub>", () => B.P(M.PEAK.NO2 + 1.4, M.NO2c(M.PEAK.NO2) + 6)),
      mark("O<sub>3</sub>", () => B.P(M.PEAK.O3 + 2.2, M.O3_PEAK)), mark(`padrão, ${M.O3_STD} ppb`, () => B.P(21, M.O3_STD + 5), 'tick'));
    ups.push(s => {
      h = Math.max(M.dayHour(s.c), 0.05);
      for (const T of tr) { T.lc.set(T.fn, 0, h); putAt(B, T.hd, h, T.fn(h), 0.08); }
      gl.position.copy(B.P(h, 0, 0.02));
      const day = (h - 6) / 12, up = Math.sin(Math.PI * Math.min(1, Math.max(0, day)));
      ball.visible = day > 0 && day < 1; ball.position.copy(B.P(h, 110, 0.3)).add(V(0, 0.5 + 1.6 * up, 0)); ball.scale.setScalar(Math.max(0.01, Math.min(1, up * 4)));
    });
  }

  // ---------- 7.3 thermal inversion: the temperature profile, and smoke in a valley under the warm lid ----------
  {
    const I = M.INV, zU = 0.004, Y0 = -3, x0 = ST.inv;
    const B = graphBoard(root, { at: [x0 - 9.2, Y0, 0], x: [0, 20], y: [0, I.zMax], unit: [0.3, zU], grid: [2, 250], ticks: [5, 500] });
    const ng = asm('normal', root, { title: "O perfil normal", sub: `o ar esfria cerca de ${I.lapse} °C por km de altura` });
    setRod(rod(ng, { r: 0.022, pal: 'dark', tone: 'lo', name: "Perfil normal" }), B.P(M.temp(0, 0), 0, 0.03), B.P(M.temp(I.zMax, 0), I.zMax, 0.03));
    const pg = asm('profile', root, { title: "A temperatura agora", sub: "frio junto ao solo, mais quente acima: uma inversão" });
    const n = 90, geo = liveTube(n, 0.045, 10); part(pg, geo, { pal: 'red', tone: 'hi', name: "Perfil de temperatura" });
    const pts = Array.from({ length: n + 1 }, () => V());
    // the valley, heights on the same scale as the board's altitudes
    const vg = asm('valley', root, { title: "Uma cidade em um vale", sub: "morros dos dois lados mantêm o ar parado" });
    const gx = x0 + 4.4, Wd = 9;
    part(vg, box(Wd, 0.3, 4, 0.04), { pal: 'base', tone: 'lo', pos: [gx, Y0 - 0.15, 0], name: "Fundo do vale" });
    for (const s of [-1, 1]) part(vg, new THREE.ConeGeometry(2.4, 600 * zU * 1.6, 4, 1).rotateY(Math.PI / 4), { pal: 'paper', tone: 'mid', pos: [gx + s * (Wd / 2 - 1.2), Y0 + 600 * zU * 0.8, -0.6], name: "Morro" });
    for (const [dx, h] of [[-1.6, 0.5], [-0.9, 0.7], [1.0, 0.45], [1.7, 0.6]]) part(vg, box(0.5, h, 0.5, 0.03), { pal: 'paper', pos: [gx + dx, Y0 + h / 2, 0.9], name: "Edifício" });
    part(vg, cyl(0.13, 160 * zU, 16), { pal: 'dark', pos: [gx + 0.2, Y0 + 80 * zU, 0.4], name: "Chaminé" });
    const wg = asm('warm', root, { title: "A camada quente", sub: `ar mais quente a ${I.top / 2}–${I.top} m: uma tampa` });
    const warm = glass(wg, box(Wd, 160 * zU, 3.6, 0.03), 'red', 0.4, { pos: [gx, Y0 + (I.top - 80) * zU, 0], name: "Ar quente" });
    const cg = asm('cool', root, { title: "Ar frio junto ao solo", sub: "mais denso, por isso fica abaixo do ar quente" });
    const cool = glass(cg, box(Wd, (I.top - 160) * zU, 3.6, 0.03), 'blue', 0.25, { pos: [gx, Y0 + (I.top - 160) * zU / 2, 0], name: "Ar frio" });
    const sm = asm('smoke', root, { title: "Fumaça e smog", sub: "sobem até encontrar ar mais quente que eles" });
    const pgeo = new THREE.SphereGeometry(0.09, 12, 8);
    const puffs = Array.from({ length: 30 }, (_, i) => ({ i, m: mover(sm, pgeo, { pal: 'ink', tone: 'mid', name: "Partícula de fumaça" }), side: i % 2 ? 1 : -1, z: ((i * 0.37) % 1 - 0.5) * 2.4, sp: 0.5 + ((i * 0.61) % 1) }));
    const top = V(gx + 0.2, Y0 + 160 * zU, 0.4);
    let k = 0;
    labels.push(...B.tickLabels({ xName: "<span>temperatura (°C)</span>", yName: "<span>altitude (m)</span>" }),
      live(() => (k > 0.3 ? V(gx - 2.6, Y0 + (I.top - 80) * zU, 1.9) : null), () => "ar quente", 'mark'),
      live(() => (k > 0.3 ? V(gx - 2.6, Y0 + 0.25, 1.9) : null), () => "ar frio", 'mark'),
      live(() => B.P(M.temp(I.top, k) + 0.6, I.top + 70), () => (k > 0.15 ? 'inversion' : 'normal')));
    ups.push(s => {
      k = M.invK(s.c);
      pts.forEach((q, j) => { const z = I.zMax * j / n; q.copy(B.P(M.temp(z, k), z, 0.05)); }); geo.update(pts);
      warm.fade(0.42 * k); cool.fade(0.28 * k);
      const ceil = M.ceiling(k) * zU + Y0;
      puffs.forEach(P => {
        const u = M.frac(s.c + P.i / puffs.length * 3.5, 3.5), y = top.y + (ceil - top.y) * (1 - (1 - u) ** 2) * (0.85 + 0.15 * P.sp);
        P.m.position.set(top.x + P.side * u * u * 3.4 * P.sp * (0.3 + 0.7 * k) + u * 0.3, Math.min(y, ceil - 0.05), top.z + P.z * u);
        P.m.scale.setScalar(Math.max(0.001, ends(u, 0.12)) * (1 + 1.4 * u));
      });
    });
  }

  // ---------- 7.4 particulates: a hair, PM₁₀ and PM₂.₅ to scale; particles scattering sunlight into haze ----------
  {
    const s = M.PM.scale, x0 = ST.pm;
    const hg = asm('hair', root, { title: "Um fio de cabelo humano", sub: `cerca de ${M.PM.hair} µm de largura` });
    part(hg, cyl(M.PM.hair * s / 2, 3.4, 72).rotateX(Math.PI / 2), { pal: 'base', tone: 'mid', pos: [x0 - 4.2, 0.4, -1.8], name: "Cabelo" });
    const a = asm('pm10', root, { title: "PM₁₀", sub: `partículas grossas, de ${M.PM.pm10} µm ou menos` });
    part(a, new THREE.SphereGeometry(M.PM.pm10 * s / 2, 28, 18), { pal: 'blue', tone: 'hi', pos: [x0 - 4.9, 0.6, 0.05], name: "Partícula de PM₁₀" });
    const b = asm('pm25', root, { title: "PM₂.₅", sub: `partículas finas, de ${M.PM.pm25} µm ou menos: chegam fundo nos pulmões` });
    part(b, new THREE.SphereGeometry(M.PM.pm25 * s / 2, 20, 14), { pal: 'red', tone: 'hi', pos: [x0 - 3.7, 0.6, 0.05], name: "Partícula de PM₂.₅" });
    labels.push(mark(`cabelo humano, ${M.PM.hair} µm`, () => V(x0 - 4.2, 2.6, -1.8)), mark("PM<sub>10</sub>", () => V(x0 - 4.9, 1.15, 0.1), 'tick'), mark("PM<sub>2.5</sub>", () => V(x0 - 3.6, 1.0, 0.1), 'tick'),
      mark("em escala", () => V(x0 - 4.2, -1.8, -1.8), 'tick'));
    // the haze: rows of light, some meeting a particle and scattered off at an angle (particles not to scale)
    const hz = asm('haze', root, { title: "Névoa seca", sub: "as partículas espalham e absorvem a luz solar" });
    const bm = asm('beam', root, { title: "Luz solar", sub: "espalhada onde encontra uma partícula" });
    const rows = [-1.5, -0.9, -0.3, 0.3, 0.9, 1.5], hit = [1.2, null, 0.4, 2.0, null, 0.9], turn = [38, 0, -52, 64, 0, -30];
    const pgeo = new THREE.SphereGeometry(0.16, 16, 12);
    for (let i = 0; i < M.PM.n; i++) part(hz, pgeo, { pal: 'ink', tone: 'mid', pos: [x0 + 1.4 + ((i * 0.618) % 1) * 3.4, 0.4 + ((i * 0.377) % 1 - 0.5) * 3.6, ((i * 0.53) % 1 - 0.5) * 1.6], name: "Partícula" });
    rows.forEach((y, r) => { if (hit[r] !== null) part(hz, pgeo, { pal: 'ink', tone: 'hi', pos: [x0 + 1.4 + hit[r], 0.4 + y, 0.6], name: "Partícula" }); });
    const rays = rows.flatMap((y, r) => [0, 0.5].map(o => ({ y: 0.4 + y, r, o, a: arrow(bm, 'blue', { r: 0.03, head: 0.2, headR: 0.08, name: "Luz" }) })));
    const p = V(), d = V();
    labels.push(mark('sunlight', () => V(x0 - 0.6, 2.5, 0.6), 'board'), mark("névoa seca: luz espalhada pelas partículas", () => V(x0 + 3.2, 3.0, 0.6), 'board'));
    ups.push(st => rays.forEach(R => {
      const u = M.frac(st.c + R.o * 3, 3), x = x0 - 1.2 + u * 8, hx = hit[R.r] === null ? Infinity : x0 + 1.4 + hit[R.r];
      if (x < hx) { p.set(x, R.y, 0.6); d.set(1, 0, 0); } else { const t = deg(turn[R.r]); d.set(Math.cos(t), Math.sin(t), 0.3 * Math.sign(t)).normalize(); p.set(hx, R.y, 0.6).addScaledVector(d, x - hx); }
      setArrow(R.a, p, d.clone().multiplyScalar(0.7), ends(u, 0.06));
    }));
  }

  // ---------- 7.5 radon seeping into a basement; other indoor pollutants in the rooms ----------
  {
    const x0 = ST.radon, Wd = 6, D = 3;
    const rk = asm('rock', root, { title: "Rocha matriz", sub: "granito com traços de urânio" });
    part(rk, box(12, 1.6, D + 1, 0.04), { pal: 'dark', tone: 'lo', pos: [x0, -4.4, 0], name: "Granito" });
    // the soil, see-through so the radon in it shows: under the basement floor and on either side of the basement
    const sl = asm('soil', root, { title: "Solo", sub: "o gás radônio sobe através de seus poros" });
    glass(sl, box(12, 1.3, D + 1, 0.04), 'base', 0.5, { pos: [x0, -2.95, 0], name: "Solo" });
    for (const s of [-1, 1]) glass(sl, box(2.9, 2.3, D + 1, 0.04), 'base', 0.5, { pos: [x0 + s * 4.55, -1.15, 0], name: "Solo" });
    const hs = asm('house', root, { title: "Uma casa", sub: "em corte para mostrar o porão" });
    const wall = (w, h, d, x, y, z, nm = "Parede") => part(hs, box(w, h, d, 0.02), { pal: 'paper', tone: 'mid', pos: [x0 + x, y, z], name: nm });
    wall(Wd, 5.6, 0.12, 0, 0.6, -D / 2, "Parede de trás"); wall(0.12, 5.6, D, -Wd / 2, 0.6, 0, "Parede lateral"); wall(0.12, 5.6, D, Wd / 2, 0.6, 0, "Parede lateral");
    wall(Wd, 0.16, D, 0, 0.0, 0, "Andar térreo"); wall(Wd, 0.14, D, 0, 3.4, 0, "Teto");
    part(hs, new THREE.CylinderGeometry(0.01, Wd * 0.62, 1.6, 4, 1).rotateY(Math.PI / 4).scale(1, 1, D / Wd * 1.1), { pal: 'paper', tone: 'mid', pos: [x0, 4.25, 0], name: "Telhado" });
    const ck = asm('crack', root, { title: "Uma rachadura na laje", sub: "uma das formas de o radônio entrar: também por frestas em torno de tubulações e paredes" });
    part(hs, box(3.3, 0.2, D, 0.02), { pal: 'paper', tone: 'mid', pos: [x0 - 1.35, -2.2, 0], name: "Piso do porão" });
    part(ck, box(2.4, 0.2, D, 0.02), { pal: 'paper', tone: 'mid', pos: [x0 + 1.8, -2.2, 0], name: "Piso do porão junto à rachadura" });
    const cx = x0 + 0.45;
    // indoor sources: each a small solid in the rooms
    const src = (key, title, sub, geo, pos, nm, pal = 'paper') => part(asm(key, root, { title, sub }), geo, { pal, tone: 'mid', pos, name: nm });
    src('stove', "Um fogão a gás", "monóxido de carbono, um asfixiante, da combustão incompleta", box(0.9, 1.0, 0.8, 0.04), [x0 - 2.3, 0.58, -0.8], "Fogão", 'dark');
    src('sofa', "Móveis e carpete", "formaldeído e outros COVs de colas e tecidos", box(1.8, 0.6, 0.8, 0.1), [x0 + 1.4, 0.38, -0.7], "Sofá");
    src('paint', "Tinta velha", "chumbo em tinta anterior a 1978", box(1.4, 1.2, 0.04, 0.01), [x0 - 0.3, 1.8, -D / 2 + 0.1], "Parede pintada", 'base');
    src('insul', "Isolamento antigo", "fibras de amianto, se mexidas", box(Wd - 0.4, 0.22, D - 0.3, 0.05), [x0, 3.6, 0], "Isolamento", 'base');
    // the mitigation fan: a pipe from under the slab up the outside wall
    const fg = asm('fan', root, { title: "Um exaustor de radônio", sub: "despressurização sob a laje: puxa o gás do solo para fora antes que ele entre" });
    const px = x0 + Wd / 2 + 0.35;
    part(fg, cyl(0.13, 7.2, 16), { pal: 'paper', tone: 'mid', pos: [px, 1.3, -0.9], name: "Tubo de ventilação" });
    part(fg, cyl(0.13, 1.0, 16).rotateZ(Math.PI / 2), { pal: 'paper', tone: 'mid', pos: [px - 0.5, -2.45, -0.9], name: "Tubo sob a laje" });
    part(fg, box(0.5, 0.5, 0.5, 0.05), { pal: 'dark', tone: 'mid', pos: [px, -0.6, -0.9], name: "Exaustor" });
    const rotor = mover(fg, box(0.7, 0.06, 0.12, 0.02), { pal: 'ink', tone: 'hi', name: "Pá do exaustor" });
    rotor.position.set(px, -0.6, -0.6);
    // radon atoms: a stream from the rock to the crack (or, with the fan on, to the pipe), and those already inside
    const rg = asm('radon', root, { title: "Radônio-222", sub: `um gás radioativo do decaimento do urânio; meia-vida de ${M.RADON.half} dias` });
    const ageo = new THREE.SphereGeometry(0.1, 14, 10);
    const pin = V(px - 1.0, -2.45, -0.9);
    const stream = Array.from({ length: 12 }, (_, i) => ({ i, m: mover(rg, ageo, { pal: 'red', tone: 'hi', name: "Átomo de radônio" }), x: x0 - 3 + ((i * 0.618) % 1) * 7, z: ((i * 0.41) % 1 - 0.5) * 1.6 }));
    const inside = Array.from({ length: 36 }, (_, i) => ({ i, m: mover(rg, ageo, { pal: 'red', tone: 'hi', name: "Átomo de radônio" }), a: (i * 0.618) % 1, b: (i * 0.377) % 1, c2: (i * 0.731) % 1 }));
    let fan = false;
    labels.push(mark("rocha com urânio", () => V(x0 - 4.4, -4.4, D / 2 + 0.6), 'tick'), mark('basement', () => V(x0 - 2.0, -0.5, D / 2), 'tick'),
      live(() => V(px + 0.2, 5.2, -0.9), () => (fan ? "exaustor ligado" : "exaustor desligado"), 'mark'));
    ups.push(s => {
      const L = M.radonLevel(s.c), on = fan = M.fanOn(s.c), w = M.smooth(M.RADON.fan, M.RADON.fan + 0.04, M.frac(s.c, M.RADON.run));
      rotor.rotation.z = on ? s.c * 9 : 0;
      stream.forEach(T => {
        // with the fan on, two of every three atoms are drawn to the pipe under the slab instead of the crack
        const u = M.frac(s.c + T.i / stream.length * 4, 4), q = T.i % 3 ? w : 0;
        const tx = cx + (pin.x - cx) * q, ty = -2.2 - 0.25 * q, tz = T.z * 0.4 + (pin.z - T.z * 0.4) * q;
        T.m.position.set(T.x + (tx - T.x) * u, -3.6 + (ty + 3.6) * u, T.z + (tz - T.z) * u);
        T.m.scale.setScalar(Math.max(0.001, ends(u, 0.1)));
      });
      const shown = Math.round(inside.length * L / M.RADON.high);
      inside.forEach(T => {
        T.m.visible = T.i < shown;
        const t = s.c * Math.PI * 2 / M.RADON.run;
        T.m.position.set(x0 - 2.7 + 5.4 * (0.5 + 0.48 * Math.sin(t * 2 + T.a * 6.28)) , -2.0 + 1.7 * (0.5 + 0.45 * Math.sin(t * 3 + T.b * 6.28)), -1.2 + 2.6 * (0.5 + 0.45 * Math.sin(t + T.c2 * 6.28)));
      });
    });
  }

  // ---------- 7.6 a catalytic converter: CO, NO and a hydrocarbon in; CO₂, N₂ and H₂O out ----------
  {
    const x0 = ST.cat;
    const cv = asm('conv', root, { title: "Um conversor catalítico", sub: "no tubo de escape, entre o motor e o cano de descarga" });
    glass(cv, cyl(1.5, 5, 48).rotateZ(Math.PI / 2), 'paper', 0.3, { pos: [x0, 0, 0], name: "Carcaça de aço" });
    for (const s of [-1, 1]) part(cv, cyl(0.45, 2.2, 24).rotateZ(Math.PI / 2), { pal: 'paper', tone: 'lo', pos: [x0 + s * 3.6, 0, 0], name: s < 0 ? "Tubo vindo do motor" : "Tubo para o cano de descarga" });
    const hc = asm('honey', root, { title: "O catalisador", sub: "uma colmeia de cerâmica revestida de platina, paládio e ródio" });
    for (let k = -3; k <= 3; k++) part(hc, box(2.2, 0.05, 2.4, 0.01), { pal: 'red', tone: 'lo', pos: [x0, k * 0.36, 0], name: "Parede do canal revestida" });
    for (let k = -3; k <= 3; k++) part(hc, box(2.2, 2.2, 0.04, 0.01), { pal: 'red', tone: 'faint', pos: [x0, 0, k * 0.36], name: "Parede do canal revestida" });
    const gin = asm('catIn', root, { title: "Entrada dos gases de escape", sub: "monóxido de carbono, óxido nítrico, hidrocarbonetos não queimados" });
    const gout = asm('catOut', root, { title: "Saída do cano de descarga", sub: "dióxido de carbono, nitrogênio e água" });
    const LANES = [[0.75, 'CO', ['CO2']], [0, 'NO', ['N2', 'O2']], [-0.75, 'CH4', ['CO2', 'H2O']]], NM = { CO: "Monóxido de carbono", NO: "Óxido nítrico", CH4: "Metano (um hidrocarboneto)", CO2: "Dióxido de carbono", N2: "Nitrogênio", O2: "Oxigênio", H2O: "Água" };
    const toks = [];
    LANES.forEach(([y, fin, fouts], li) => [0, 1, 2].forEach(j => {
      const a = small(gin, fin, NM[fin], 0.36), b = small(gout, fouts[j % fouts.length], NM[fouts[j % fouts.length]], 0.36);
      toks.push({ a, b, y, ph: j / 3 + li * 0.11 });
    }));
    labels.push(mark("entrada dos gases<br>CO, NO, hidrocarbonetos", () => V(x0 - 6.0, 1.6, 0), 'board'), mark("saída<br>CO<sub>2</sub>, N<sub>2</sub>, H<sub>2</sub>O", () => V(x0 + 6.0, 1.6, 0), 'board'),
      mark("Pt, Pd, Rh sobre uma colmeia de cerâmica", () => V(x0, 2.1, 0.4)));
    ups.push(s => toks.forEach(T => {
      const u = M.frac(s.c + T.ph * 4, 4), x = x0 - 6.6 + 13.2 * u, sc = Math.max(0.001, ends(u, 0.06)), out = x > x0;
      T.a.visible = !out; T.b.visible = out;
      for (const g of [T.a, T.b]) { g.position.set(x, T.y, 0.0); g.scale.setScalar(sc); g.rotation.set(u * 4, u * 3, 0); }
    }));
  }

  // ---------- 7.6 cleaning a power plant's flue gas: an electrostatic precipitator, then a wet scrubber ----------
  {
    const x0 = ST.esp, y0 = 0;
    const eg = asm('esp', root, { title: "Um precipitador eletrostático", sub: "fios carregados dão carga às partículas; placas de carga oposta as recolhem" });
    glass(eg, box(3.2, 5.4, 2.6, 0.04), 'paper', 0.22, { pos: [x0 - 4, y0, 0], name: "Carcaça" });
    part(eg, new THREE.ConeGeometry(1.5, 1.2, 4).rotateY(Math.PI / 4).rotateX(Math.PI), { pal: 'paper', tone: 'mid', pos: [x0 - 4, y0 - 3.3, 0], name: "Funil coletor" });
    const pg = asm('plates', root, { title: "Placas coletoras", sub: "as partículas grudam nelas; batidas as fazem cair no funil coletor" });
    for (const s of [-1, 1]) part(pg, box(0.1, 5.0, 2.3, 0.02), { pal: 'base', tone: 'mid', pos: [x0 - 4 + s * 1.3, y0, 0], name: "Placa" });
    part(eg, cyl(0.03, 5.0, 8), { pal: 'blue', tone: 'hi', pos: [x0 - 4, y0, 0], name: "Fio carregado" });
    const dg = asm('dust', root, { title: "Cinza volante", sub: `${Math.round(M.ESP.eff * 100)}% ou mais das partículas são retidas` });
    const pgeo = new THREE.SphereGeometry(0.09, 12, 8);
    const dust = Array.from({ length: M.ESP.n }, (_, i) => ({ i, m: mover(dg, pgeo, { pal: 'ink', tone: 'hi', name: "Partícula" }), side: i % 2 ? 1 : -1, x: ((i * 0.618) % 1 - 0.5) * 1.4, z: ((i * 0.37) % 1 - 0.5) * 1.8 }));
    // the duct to the scrubber, the scrubber tower, the stack
    part(eg, box(4.6, 0.8, 1.4, 0.04), { pal: 'paper', tone: 'lo', pos: [x0 - 1.6, y0 + 3.1, 0], name: "Duto" });
    const sg = asm('scrubber', root, { title: "Um lavador de gases", sub: "uma pasta de calcário pulverizada através do gás: CaCO₃ + SO₂ → CaSO₃ + CO₂" });
    glass(sg, box(2.4, 6.2, 2.4, 0.04), 'paper', 0.22, { pos: [x0 + 1.2, y0, 0], name: "Torre do lavador" });
    part(sg, box(2.3, 0.5, 2.3, 0.03), { pal: 'blue', tone: 'lo', pos: [x0 + 1.2, y0 - 2.85, 0], name: "Poço de pasta" });
    part(eg, box(1.5, 0.8, 1.4, 0.04), { pal: 'paper', tone: 'lo', pos: [x0 - 0.6, y0 - 2.4, 0], name: "Duto" });
    const spg = asm('spray', root, { title: "Pasta de calcário", sub: "gotas de água e CaCO₃ que absorvem o SO₂" });
    const wgeo = new THREE.SphereGeometry(0.08, 10, 8);
    const drops = Array.from({ length: 18 }, (_, i) => ({ i, m: mover(spg, wgeo, { pal: 'blue', tone: 'hi', name: "Gota de lama" }), x: ((i * 0.618) % 1 - 0.5) * 1.8, z: ((i * 0.37) % 1 - 0.5) * 1.8 }));
    const so = asm('so2s', root, { title: "Dióxido de enxofre", sub: `${Math.round(M.ESP.scrub * 100)}% ou mais capturados; aqui ${M.ESP.gas - 1} de cada ${M.ESP.gas}` });
    const gas = Array.from({ length: M.ESP.gas }, (_, i) => ({ i, g: small(so, 'SO2', "Dióxido de enxofre", 0.34), x: ((i * 0.618) % 1 - 0.5) * 1.4 }));
    const st = asm('stackE', root, { title: "A chaminé", sub: "o que sobra sai: CO₂, vapor de água, um pouco de SO₂ e NOₓ" });
    part(st, cyl(0.45, 8, 32, 0.36), { pal: 'paper', tone: 'mid', pos: [x0 + 4.2, y0 + 1, -0.6], name: "Chaminé" });
    part(st, box(1.6, 0.7, 1.2, 0.04), { pal: 'paper', tone: 'lo', pos: [x0 + 3.2, y0 + 2.9, -0.4], name: "Duto" });
    labels.push(mark('precipitator', () => V(x0 - 4, y0 + 3.4, 1.4), 'board'), mark('scrubber', () => V(x0 + 1.2, y0 + 3.6, 1.4), 'board'),
      mark("gás de combustão entrando", () => V(x0 - 4, y0 - 4.3, 1.2), 'tick'), mark("cinzas volantes", () => V(x0 - 2.4, y0 - 3.4, 1.2), 'tick'));
    ups.push(s => {
      dust.forEach(P => {
        const u = M.frac(s.c + P.i / dust.length * 3, 3), px = x0 - 4 + P.x;
        const reach = M.smooth(0.05, 0.5, u), wx = x0 - 4 + P.side * 1.18;
        const y = u < 0.5 ? y0 - 2.6 + 5.2 * u : y0 - 6 * (u - 0.5);
        P.m.position.set(px + (wx - px) * reach, y, P.z);
        P.m.scale.setScalar(Math.max(0.001, ends(u, 0.06)));
      });
      drops.forEach(P => { const u = M.frac(s.c + P.i / drops.length * 1.5, 1.5); P.m.position.set(x0 + 1.2 + P.x, y0 + 2.8 - 5.4 * u, P.z); P.m.scale.setScalar(Math.max(0.001, ends(u, 0.1))); });
      gas.forEach(G => {
        const u = M.frac(s.c + G.i / gas.length * 4.5, 4.5), esc = G.i === 0;
        G.g.position.set(x0 + 1.2 + G.x, y0 - 2.3 + 5.4 * u, 0.3);
        G.g.scale.setScalar(Math.max(0.001, esc ? ends(u, 0.08) : Math.min(ends(u, 0.08), 1 - M.smooth(0.35, 0.5, u))));
        G.g.rotation.set(0, u * 5, u * 3);
      });
    });
  }

  // ---------- 7.7 acid rain: a plume downwind to a cloud, rain on a lake over limestone and one over granite ----------
  {
    const x0 = ST.acid;
    part(root, box(22, 0.3, 5, 0.04), { pal: 'base', tone: 'lo', pos: [x0, -0.15, 0], name: "Solo" });
    const pa = asm('plantA', root, { title: "Uma usina termelétrica a carvão", sub: "SO₂ do enxofre do carvão; NOₓ da combustão em alta temperatura" });
    part(pa, box(2.4, 1.8, 2, 0.05), { pal: 'paper', pos: [x0 - 9.4, 0.9, -0.5], name: "Casa das caldeiras" });
    part(pa, cyl(0.38, 5.4, 32, 0.3), { pal: 'paper', tone: 'mid', pos: [x0 - 7.8, 2.7, -0.5], name: "Chaminé" });
    const plume = new THREE.CatmullRomCurve3([V(x0 - 7.8, 5.5, -0.5), V(x0 - 6, 6.6, -0.3), V(x0 - 2.5, 7.0, 0), V(x0 + 1, 7.1, 0)]);
    const pg = asm('cloud', root, { title: "Uma nuvem", sub: "SO₂ e NO₂ reagem com água e oxigênio: H₂SO₄ e HNO₃" });
    const cg = new THREE.SphereGeometry(1, 24, 16);
    for (const [dx, dy, r] of [[2.0, 7.2, 1.2], [3.4, 7.6, 1.5], [5.0, 7.4, 1.4], [6.6, 7.6, 1.3], [8.0, 7.2, 1.0], [4.2, 6.7, 1.1], [6.0, 6.8, 1.0]]) { const m = part(pg, cg, { pal: 'paper', tone: 'lo', pos: [x0 + dx, dy, -0.2], name: "Nuvem" }); m.scale.set(r, r * 0.65, r * 0.8); }
    const gas = Array.from({ length: 10 }, (_, i) => ({ i, m: small(pa, i % 2 ? 'NO2' : 'SO2', i % 2 ? "Dióxido de nitrogênio" : "Dióxido de enxofre", 0.34) }));
    const lake = (key, title, sub, x, rock, rpal) => {
      const g = asm(key, root, { title, sub });
      part(g, box(4.2, 0.5, 3.4, 0.08), { pal: 'blue', tone: 'mid', pos: [x0 + x, 0.05, 0.2], name: "Água do lago" });
      part(asm(rock[0], root, { title: rock[1], sub: rock[2] }), box(4.8, 1.4, 3.8, 0.04), { pal: rpal, tone: 'lo', pos: [x0 + x, -1.1, 0.2], name: rock[1] });
      return g;
    };
    lake('lakeA', "Um lago sobre calcário", "CaCO₃ neutraliza o ácido: CaCO₃ + 2H⁺ → Ca²⁺ + CO₂ + H₂O", 2.6, ['lime', "Calcário", "carbonato de cálcio: um tampão natural"], 'base');
    lake('lakeB', "Um lago sobre granito", "pouco para neutralizar o ácido: seu pH cai", 7.6, ['granite', "Granito", "sofre intemperismo lentamente e não libera carbonato"], 'dark');
    const rg = asm('rain', root, { title: "Chuva ácida", sub: `pH ${M.ACID.rain} aqui; a chuva limpa tem cerca de ${M.ACID.clean}` });
    const dgeo = new THREE.SphereGeometry(0.07, 10, 8); dgeo.scale(1, 1.9, 1);
    const rain = Array.from({ length: 40 }, (_, i) => ({ i, m: mover(rg, dgeo, { pal: 'red', tone: 'hi', name: "Gota de chuva" }), x: x0 + 1.0 + ((i * 0.618) % 1) * 8.6, z: ((i * 0.37) % 1 - 0.5) * 2.6, th: (i * 0.53) % 1 }));
    const fg = new THREE.SphereGeometry(0.16, 14, 10); fg.scale(1.8, 0.7, 0.7);
    const fa = asm('fishA', root, { title: "Peixes no lago de calcário", sub: "a água permanece perto do neutro" });
    const fb = asm('fishB', root, { title: "Peixes no lago de granito", sub: `perdidos à medida que o pH cai; em pH ${M.ACID.eggs} a maioria dos ovos não consegue eclodir` });
    const fishA = [0, 1, 2, 3].map(i => ({ i, m: mover(fa, fg, { pal: 'ink', tone: 'mid', name: "Peixe" }), x: x0 + 2.6 }));
    const fishB = M.FISH.map((lim, i) => ({ i, lim, m: mover(fb, fg, { pal: 'ink', tone: 'mid', name: "Peixe" }), x: x0 + 7.6 }));
    let A = 0, pA = M.ACID.limeA, pB = M.ACID.graniteB;
    labels.push(mark("vento →", () => V(x0 - 4.6, 8.4, 0), 'board'), mark("SO<sub>2</sub>, NO<sub>x</sub>", () => V(x0 - 9.6, 5.8, 0), 'tick'),
      live(() => V(x0 + 2.6, -2.3, 2.2), () => `lago de calcário, pH ${pA.toFixed(1)}`), live(() => V(x0 + 7.6, -2.3, 2.2), () => `lago de granito, pH ${pB.toFixed(1)}`),
      live(() => (A > 0.15 ? V(x0 + 9.6, 4.4, 0.4) : null), () => `pH da chuva ${M.ACID.rain}`, 'tick'));
    ups.push(s => {
      A = M.acidNow(s.c); pA = M.lakeA(s.c); pB = M.lakeB(s.c);
      gas.forEach(G => { const u = M.frac(s.c + G.i / gas.length * 4, 4); G.m.position.copy(plume.getPointAt(u)); G.m.scale.setScalar(Math.max(0.001, ends(u, 0.1))); G.m.rotation.z = u * 4 + G.i; });
      rain.forEach(R => { const u = M.frac(s.c + R.th * 1.6, 1.6); R.m.position.set(R.x, 6.4 - 6.2 * u, R.z); R.m.visible = A > R.th * 0.8 + 0.08; R.m.scale.setScalar(Math.max(0.001, ends(u, 0.08))); });
      const t = s.c * Math.PI * 2 / M.ACID.run;
      for (const F of [...fishA, ...fishB]) {
        const sw = Math.sin(t * 2 + F.i * 1.7);
        F.m.position.set(F.x + 1.4 * sw, 0.06 + 0.06 * F.i, -1.0 + 0.55 * F.i);
        F.m.rotation.y = Math.cos(t * 2 + F.i * 1.7) > 0 ? 0 : Math.PI;
        F.m.scale.setScalar(F.lim === undefined ? 1 : Math.max(0.001, M.smooth(F.lim - 0.12, F.lim + 0.05, pB)));
      }
    });
  }

  // ---------- 7.8 noise: rings spreading from a source; the level falling 6 dB per doubling of distance ----------
  {
    const x0 = ST.noise, sx = x0 - 3.6, l2 = Math.log2(M.NOISE.rMax);
    part(root, box(12, 0.2, 7, 0.04), { pal: 'base', tone: 'lo', pos: [x0, -0.1, 1.2], name: "Solo" });
    const so = asm('source', root, { title: "Um martelete pneumático", sub: `${M.NOISE.L0} dB a ${M.NOISE.r0} m neste exemplo` });
    part(so, box(0.5, 0.9, 0.5, 0.06), { pal: 'dark', tone: 'mid', pos: [sx, 0.65, 1.2], name: "Martelete pneumático" });
    part(so, cyl(0.06, 0.6, 12), { pal: 'ink', pos: [sx, 0.2, 1.2], name: "Ponteira" });
    const rg = asm('rings', root, { title: "Som", sub: "se espalhando: a mesma energia sobre esferas cada vez maiores" });
    const rings = [0, 1, 2, 3, 4].map(j => { const geo = liveTube(72, 0.035, 6); part(rg, geo, { pal: 'red', tone: 'hi', name: "Frente de onda" }); return { j, geo, pts: Array.from({ length: 73 }, () => V()) }; });
    // the graph: level against distance, distance on a doubling scale, standing behind the ground and aligned with it
    const B = graphBoard(root, { at: [sx, 1.6, -2.4], x: [0, l2], y: [60, 105], unit: [1.2, 0.1], grid: [1, 5], ticks: [1, 10] });
    const nl = asm('nline', root, { title: "Nível sonoro em função da distância", sub: `−${M.PER_DOUBLE.toFixed(0)} dB cada vez que a distância dobra` });
    curve(B, nl, x => M.level(2 ** x), 0, l2, { r: 0.045, pal: 'ink', name: "Nível" });
    const lm = asm('limit', root, { title: "O limiar de dano à audição", sub: `${M.NOISE.limit} dBA por ${M.NOISE.hours} horas (NIOSH)` });
    setRod(rod(lm, { r: 0.025, pal: 'red', name: `${M.NOISE.limit} dB` }), B.P(0, M.NOISE.limit, 0.03), B.P(l2, M.NOISE.limit, 0.03));
    region(B, lm, { pal: 'red', opacity: 0.22, name: "Alto demais para 8 horas" }).set(() => M.NOISE.limit, x => Math.max(M.NOISE.limit, M.level(2 ** x)), 0, Math.log2(M.R_LIMIT));
    const ear = asm('ear', root, { title: "Um ouvinte", sub: "afastando-se da fonte" });
    const hd = mover(ear, new THREE.SphereGeometry(0.13, 20, 14), { pal: 'ink', tone: 'hi', name: "Nível aqui" });
    const who = mover(ear, cyl(0.16, 0.9, 20), { pal: 'paper', tone: 'mid', name: "Ouvinte" });
    const bd = asm('bird', root, { title: "Uma ave canora", sub: "seu canto é mascarado pelo ruído" });
    const bx = sx + Math.log2(M.NOISE.bird) * 1.2;
    part(bd, cyl(0.05, 1.3, 8), { pal: 'dark', pos: [bx, 0.65, 2.6], name: "Poleiro" });
    part(bd, new THREE.SphereGeometry(0.22, 20, 14).scale(1.4, 1, 1), { pal: 'blue', tone: 'mid', pos: [bx, 1.45, 2.6], name: "Ave" });
    part(bd, new THREE.ConeGeometry(0.06, 0.2, 10).rotateZ(-Math.PI / 2), { pal: 'ink', pos: [bx + 0.36, 1.5, 2.6], name: "Bico" });
    const xs = [0, 1, 2, 3, 4, 5, 6];
    labels.push(...xs.map(x => ({ cls: 'tick', html: `${2 ** x}`, at: () => B.P(x, 60).add(V(0, -0.25, 0)) })), ...[60, 70, 80, 90, 100].map(y => ({ cls: 'tick', html: `${y}`, at: () => B.P(0, y).add(V(-0.3, 0, 0)) })),
      mark("distância (m)", () => B.P(l2 / 2, 60).add(V(0, -0.6, 0)), 'axis'), mark("nível sonoro (dB)", () => B.P(0, 105).add(V(0.9, 0.35, 0)), 'axis'),
      mark(`${M.NOISE.limit} dB`, () => B.P(l2, M.NOISE.limit).add(V(0.5, 0, 0)), 'tick'), mark('songbird', () => V(bx, 2.1, 2.6), 'tick'));
    ups.push(s => {
      rings.forEach(R => { const u = M.frac(s.c + R.j / rings.length * M.NOISE.ring, M.NOISE.ring); ringPts(R.pts, V(sx, 0.05, 1.2), 0.3 + 5.4 * u); R.geo.update(R.pts); });
      const x = M.noiseLog2(s.c);
      putAt(B, hd, x, M.level(2 ** x), 0.08);
      who.position.set(sx + x * 1.2, 0.45, 1.2 + 1.4);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}

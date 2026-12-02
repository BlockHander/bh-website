// The figure: one frame of 3D axes per idea, spread along x, the camera flying between them.
// Colour code: blue is the surface z = f(x, y) (and the slicing planes), red what the page is about (a trace and its
// tangent, the tangent plane, the moving point); ink and greys are structure.
//   graph    the hill z = 3 − x²/4 − y²/2 + xy/4, a point roaming the floor and its height above it (opener, 3.1)
//   level    a level plane sweeping up the hill; the level curves on the hill and on the floor (3.2)
//   limit    z = 2xy/(x² + y²): points running in along rays, each at its own height (3.3)
//   partial  the slice y = 1 and its tangent, the slice x = 1 and its tangent (3.4)
//   tplane   the tangent plane at (1, 1, 2.5) and the gap between it and the hill (3.5)
//   chain    a path around the hill, lifted onto it, and its rate of climb (3.6)
import * as THREE from 'three';
import { frame, sheet, graph, spaceCurve, liveCurve3, levelCurves, vec3, setVec3, ball, putAt3, rod3, setRod3, V } from '../space.js';
import * as M from './model.js';

export const AT = { graph: [0, 0, 0], level: [16, 0, 0], limit: [32, 0, 0], partial: [48, 0, 0], tplane: [64, 0, 0], chain: [80, 0, 0] };
const BOXF = { x: [-2.2, 2.2], y: [-2.2, 2.2], z: [-1, 3.4], every: 1 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const fr = (key, o = BOXF) => frame(root, { at: AT[key], ...o });
  const BOXL = { ...BOXF, floorZ: -1 };
  const hill = (S, g, o = {}) => graph(S, g, M.F, M.BOX, M.BOX, { n: 36, mesh: 8, opacity: 0.6, name: "z = f(x, y)", ...o });

  // ---------- graph: a point roaming the floor, and its height ----------
  const SG = fr('graph');
  const gGS = asm('gSurf', root, { title: "O gráfico z = f(x, y)", sub: "f(x, y) = 3 − x²/4 − y²/2 + xy/4" });
  hill(SG, gGS, { opacity: 0.72 });
  const gGP = asm('gPoint', root, { title: "Uma entrada e sua saída", sub: "um ponto (x, y) do piso, elevado até a altura f(x, y)" });
  const gIn = ball(gGP, { pal: 'blue', r: 0.08, name: "(x, y)" }), gOut = ball(gGP, { pal: 'red', r: 0.12, name: "(x, y, f(x, y))" });
  const gRod = rod3(gGP, { pal: 'red', r: 0.025, name: "Altura f(x, y)" });
  labels.push(...SG.tickLabels({ every: 1 }));

  // ---------- level: level curves ----------
  const SL = fr('level', BOXL);
  const gLS = asm('lSurf', root, { title: "O morro", sub: "z = f(x, y)" });
  hill(SL, gLS, { opacity: 0.35, mesh: 0 });
  const gLC = asm('lCurves', root, { title: "Curvas de nível no morro", sub: "onde o morro está na altura 0.5, 1, …, 2.5" });
  levelCurves(SL, gLC, M.F, M.LEVELS, M.BOX, M.BOX, { pal: 'ink', tone: 'hi', r: 0.025, lift: c => c });
  const gLF = asm('lMap', root, { title: "O mapa de contornos", sub: "as mesmas curvas projetadas no piso" });
  levelCurves(SL, gLF, M.F, M.LEVELS, M.BOX, M.BOX, { pal: 'blue', tone: 'mid', r: 0.025, lift: () => -1 });
  const gLP = asm('lPlane', root, { title: "Um plano de nível z = c", sub: "ele corta o morro ao longo de uma curva de nível" });
  const lv = { c: 1 };
  const lPlane = sheet(SL, gLP, (x, y) => [x, y, lv.c], [-2.2, 2.2], [-2.2, 2.2], { n: 2, mesh: 0, pal: 'red', opacity: 0.22, name: "Plano de nível" });
  labels.push(...SL.tickLabels({ every: 1 }), ...M.LEVELS.map(c => ({ cls: 'tick', html: `${c}`, at: () => SL.P(0, -Math.sqrt((3 - c) / 0.5) * 0.93, -1).add(V(0, 0.12, 0)) })));

  // ---------- limit: 2xy/(x² + y²) ----------
  const SM = fr('limit', { x: [-2.2, 2.2], y: [-2.2, 2.2], z: [-1.4, 1.6] });
  const gMS = asm('mSurf', root, { title: "z = 2xy/(x² + y²)", sub: "em forma polar, sen 2θ: igual ao longo de cada semirreta" });
  sheet(SM, gMS, (r, th) => [r * Math.cos(th), r * Math.sin(th), Math.sin(2 * th)], [0.06, 2], [0, 2 * Math.PI], { n: 48, mesh: 12, opacity: 0.55, name: "Superfície" });
  const gMR = asm('mRays', root, { title: "Caminhos até a origem", sub: "ao longo de cada semirreta a altura é fixa: sen 2θ" });
  const mBalls = M.RAYS.map(() => ball(gMR, { pal: 'red', r: 0.09, name: "Ponto que se aproxima" }));
  M.RAYS.forEach(th => { const r = rod3(gMR, { pal: 'red', tone: 'mid', r: 0.012, name: "Semirreta" }); setRod3(SM, r, [0.06 * Math.cos(th), 0.06 * Math.sin(th), Math.sin(2 * th)], [2 * Math.cos(th), 2 * Math.sin(th), Math.sin(2 * th)]); });
  const gMO = asm('mHole', root, { title: "A origem", sub: "g não está definida ali, e nenhum valor a tornaria contínua" });
  { const r = rod3(gMO, { pal: 'ink', r: 0.03, name: "O eixo z, de −1 a 1" }); setRod3(SM, r, [0, 0, -1], [0, 0, 1]); }
  labels.push(...SM.tickLabels({ every: 1 }));

  // ---------- partial: the slices y = 1 and x = 1 ----------
  const SP = fr('partial');
  const gPS = asm('pSurf', root, { title: "O morro", sub: "z = f(x, y)" });
  hill(SP, gPS, { opacity: 0.45 });
  const gPX = asm('pX', root, { title: "A fatia y = 1", sub: "z = f(x, 1): sua inclinação é ∂f/∂x" });
  sheet(SP, gPX, (x, z) => [x, M.Y0, z], [-2.2, 2.2], [-1, 3.2], { n: 2, mesh: 0, pal: 'red', opacity: 0.16, name: "Plano y = 1" });
  spaceCurve(SP, gPX, x => [x, M.Y0, M.F(x, M.Y0)], -2, 2, { pal: 'red', r: 0.035, n: 60, name: "Traço" });
  const pPt = ball(gPX, { pal: 'red', r: 0.11, name: "Ponto" }), pTan = rod3(gPX, { pal: 'red', r: 0.03, name: "Tangente, inclinação ∂f/∂x" });
  const gPY = asm('pY', root, { title: "A fatia x = 1", sub: "z = f(1, y): sua inclinação é ∂f/∂y" });
  spaceCurve(SP, gPY, y => [M.X0, y, M.F(M.X0, y)], -2, 2, { pal: 'ink', r: 0.03, n: 60, name: "Traço" });
  { const r = rod3(gPY, { pal: 'ink', r: 0.025, name: "Tangente, inclinação ∂f/∂y" }); setRod3(SP, r, [M.X0, M.Y0 - 0.9, M.Z0 - 0.9 * M.B0], [M.X0, M.Y0 + 0.9, M.Z0 + 0.9 * M.B0]); putAt3(SP, ball(gPY, { r: 0.09, name: '(1, 1, 2.5)' }), [M.X0, M.Y0, M.Z0]); }
  const pv = { x: 1 };
  labels.push(...SP.tickLabels({ every: 1 }), { cls: 'mark', html: "<i>y</i> = 1", at: () => SP.P(-2.1, M.Y0, 3.2) }, { cls: 'mark', html: '', at: () => SP.P(pv.x, M.Y0, M.F(pv.x, M.Y0)).add(V(0, 0.4, 0)), text: () => `slope ${(M.FX(pv.x, M.Y0) < 0 ? '−' : '') + Math.abs(M.FX(pv.x, M.Y0)).toFixed(2)}` });

  // ---------- tplane: the tangent plane, and the gap ----------
  const STP = fr('tplane');
  const gTS = asm('tSurf', root, { title: "O morro", sub: "z = f(x, y)" });
  hill(STP, gTS, { opacity: 0.5 });
  const gTP = asm('tPlane', root, { title: "O plano tangente em (1, 1)", sub: "z = 2.5 − ¼(x − 1) − ¾(y − 1)" });
  sheet(STP, gTP, (x, y) => [x, y, M.L(x, y)], [-0.2, 2.2], [-0.2, 2.2], { n: 2, mesh: 4, pal: 'red', opacity: 0.45, name: "Plano tangente", meshColor: undefined });
  putAt3(STP, ball(gTP, { r: 0.1, name: '(1, 1, 2.5)' }), [M.X0, M.Y0, M.Z0]);
  const gTG = asm('tGap', root, { title: "A diferença", sub: "L(x, y) − f(x, y): pequena perto do ponto, crescendo como o quadrado da distância" });
  const tGap = rod3(gTG, { pal: 'blue', r: 0.035, name: "Diferença" }), tOnF = ball(gTG, { pal: 'blue', r: 0.07, name: "No morro" }), tOnL = ball(gTG, { pal: 'red', r: 0.07, name: "No plano" });
  const tv = { x: 1, y: 1 };
  labels.push(...STP.tickLabels({ every: 1 }));

  // ---------- chain: a path around the hill ----------
  const SC = fr('chain', BOXL);
  const gCS = asm('cSurf', root, { title: "O morro", sub: "z = f(x, y)" });
  hill(SC, gCS, { opacity: 0.4 });
  const gCF = asm('cFloor', root, { title: "O caminho no piso", sub: "x = 1.5 cos t, y = 1.5 sen t" });
  spaceCurve(SC, gCF, t => [M.PX(t), M.PY(t), -1], 0, 2 * Math.PI, { pal: 'blue', r: 0.025, n: 120, closed: true, name: "Caminho no piso" });
  const cIn = ball(gCF, { pal: 'blue', r: 0.08, name: "(x(t), y(t))" });
  const gCL = asm('cLift', root, { title: "O caminho no morro", sub: 'z(t) = f(x(t), y(t))' });
  spaceCurve(SC, gCL, t => [M.PX(t), M.PY(t), M.PZ(t)], 0, 2 * Math.PI, { pal: 'ink', r: 0.03, n: 120, closed: true, name: "Caminho elevado" });
  const cPt = ball(gCL, { pal: 'red', r: 0.11, name: "Pedestre" }), cDrop = rod3(gCL, { pal: 'dark', tone: 'lo', r: 0.012, name: "Linha de projeção" });
  const gCV = asm('cVel', root, { title: "A velocidade do caminhante", sub: "⟨dx/dt, dy/dt, dz/dt⟩, com dz/dt pela regra da cadeia" });
  const cVel = vec3(gCV, 'red', { name: "Velocidade" });
  labels.push(...SC.tickLabels({ every: 1 }));

  return {
    labels,
    update(s) {
      // graph: a closed Lissajous walk on the floor
      { const u = s.graph, x = 1.6 * Math.sin(2 * Math.PI * u), y = 1.4 * Math.sin(4 * Math.PI * u), z = M.F(x, y);
        putAt3(SG, gIn, [x, y, 0]); putAt3(SG, gOut, [x, y, z]); setRod3(SG, gRod, [x, y, 0], [x, y, z]); }
      // level
      { lv.c = s.level; lPlane.set(); }
      // limit: every point runs in from r = 2 to r = 0.1
      { const r = s.limit; mBalls.forEach((b, i) => { const th = M.RAYS[i]; putAt3(SM, b, [r * Math.cos(th), r * Math.sin(th), Math.sin(2 * th)]); }); }
      // partial
      { const x = pv.x = s.partial, z = M.F(x, M.Y0), m = M.FX(x, M.Y0);
        putAt3(SP, pPt, [x, M.Y0, z]); setRod3(SP, pTan, [x - 0.9, M.Y0, z - 0.9 * m], [x + 0.9, M.Y0, z + 0.9 * m]); }
      // tplane: a point circling (1, 1), its distance breathing in and out
      { const [x, y] = s.tplane; tv.x = x; tv.y = y; const a = [x, y, M.F(x, y)], b = [x, y, M.L(x, y)];
        setRod3(STP, tGap, a, b); putAt3(STP, tOnF, a); putAt3(STP, tOnL, b); }
      // chain
      { const t = s.chain, p = [M.PX(t), M.PY(t), M.PZ(t)], v = [-M.RP * Math.sin(t), M.RP * Math.cos(t), M.dzdt(t)];
        putAt3(SC, cIn, [p[0], p[1], -1]); putAt3(SC, cPt, p); setRod3(SC, cDrop, [p[0], p[1], -1], p); setVec3(SC, cVel, p, v, 0.7); }
    },
  };
}

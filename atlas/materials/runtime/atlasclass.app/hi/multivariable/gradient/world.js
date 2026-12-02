// The figure: one frame of 3D axes per idea, spread along x, the camera flying between them.
// Colour code: blue is the surface (and the constraint), red the gradient, the steepest way up, the maxima;
// ink is structure and the slope being read.
//   dir    the hill at (1, 1): a direction turning on the floor, and the slope of the hill that way (opener, 4.1)
//   grad   the contour map with ∇f at every grid point, and a ball climbing the steepest way up (4.2)
//   crit   a peak, a pit and two saddles, each ringed by a small circle lifted onto the surface (4.3)
//   abs    a bowl over a disk: its lowest point inside, its highest on the rim (4.4)
//   lagr   xy on the circle x² + y² = 2: ∇f and ∇g turning parallel at the extremes (4.5)
import * as THREE from 'three';
import { frame, sheet, graph, spaceCurve, levelCurves, field, vec3, setVec3, ball, putAt3, rod3, setRod3, V } from '../space.js';
import * as M from './model.js';

export const AT = { dir: [0, 0, 0], grad: [16, 0, 0], crit: [32, 0, 0], abs: [48, 0, 0], lagr: [64, 0, 0] };
export const GS = 1.2;   // 4.2: drawn length of ∇f per unit
const HILL = { x: [-2.2, 2.2], y: [-2.2, 2.2], z: [-1, 3.4] };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const fr = (key, o) => frame(root, { at: AT[key], ...o });

  // ---------- dir: the slope in a turning direction ----------
  const SD = fr('dir', HILL);
  const gDS = asm('dSurf', root, { title: "पहाड़ी", sub: "f(x, y) = 3 − x²/4 − y²/2 + xy/4" });
  graph(SD, gDS, M.F, [-2, 2], [-2, 2], { n: 36, mesh: 8, opacity: 0.5 });
  putAt3(SD, ball(gDS, { r: 0.1, name: '(1, 1, 2.5)' }), [M.X0, M.Y0, M.Z0]);
  const gDU = asm('dU', root, { title: "दिशा u", sub: "फ़र्श पर एक इकाई सदिश, जो घूम रहा है" });
  const dU = vec3(gDU, 'blue', { name: 'u' }), dFoot = ball(gDU, { pal: 'blue', r: 0.07, name: '(1, 1)' }); putAt3(SD, dFoot, [M.X0, M.Y0, 0]);
  const gDT = asm('dSlope', root, { title: "उस ओर की ढलान", sub: "D_u f = ∇f · u" });
  const dTan = rod3(gDT, { pal: 'red', r: 0.035, name: "दिशा u में स्पर्श रेखा" });
  const gDG = asm('dGrad', root, { title: "प्रवणता ∇f(1, 1)", sub: "फ़र्श पर ⟨−1/4, −3/4⟩: ऊपर चढ़ने का सबसे तीव्र रास्ता" });
  const aG = vec3(gDG, 'red', { name: "∇f" }); setVec3(SD, aG, [M.X0, M.Y0, 0], [M.G0[0], M.G0[1], 0], 2);
  const dv = { phi: 0 };
  labels.push(...SD.tickLabels({ every: 1 }), { cls: 'vec blue', html: "<b>u</b>", at: () => SD.P(M.X0 + 1.2 * Math.cos(dv.phi), M.Y0 + 1.2 * Math.sin(dv.phi), 0.15) },
    { cls: 'vec red', html: "∇<i>f</i>", at: () => SD.P(M.X0 + 2.3 * M.G0[0], M.Y0 + 2.3 * M.G0[1], 0.2) });

  // ---------- grad: the gradient field over the contour map ----------
  const SG = fr('grad', { x: [-2.2, 2.2], y: [-2.2, 2.2], z: [0, 1.2] });
  const gGL = asm('gMap', root, { title: "कंटूर मानचित्र", sub: "f = 0.5, 1, …, 2.5" });
  levelCurves(SG, gGL, M.F, [0.5, 1, 1.5, 2, 2.5], [-2, 2], [-2, 2], { pal: 'blue', r: 0.022, lift: () => 0.01 });
  const gGF = asm('gField', root, { title: "प्रवणता क्षेत्र", sub: "हर ग्रिड बिंदु पर ∇f: स्तर वक्रों के लंबवत, ऊपर की ओर" });
  const pts = []; for (let x = -1.5; x <= 1.51; x += 0.75) for (let y = -1.5; y <= 1.51; y += 0.75) if (Math.hypot(x, y) > 0.1) pts.push([x, y, 0.02]);
  field(SG, gGF, pts, (x, y) => [...M.GRAD(x, y), 0], { pal: 'red', scale: GS * 0.5, r: 0.022, head: 0.16, headR: 0.07, name: "∇f" });
  const gGA = asm('gClimb', root, { title: "तीव्रतम आरोहण", sub: "वह पथ जो हमेशा ∇f का अनुसरण करता है, (1.8, −1.6) से शिखर तक" });
  const path = M.ascent();
  spaceCurve(SG, gGA, t => { const i = Math.min(Math.floor(t), path.length - 2), w = t - i, [a, b] = path[i], [c, d] = path[i + 1]; return [a + (c - a) * w, b + (d - b) * w, 0.03]; }, 0, path.length - 1, { n: 120, pal: 'ink', r: 0.028, name: "तीव्रतम पथ" });
  const gBall = ball(gGA, { pal: 'ink', r: 0.11, name: "आरोही" });
  labels.push(...SG.tickLabels({ every: 1 }));

  // ---------- crit: the second derivative test ----------
  const SC = fr('crit', { x: [-2.2, 2.2], y: [-2.2, 2.2], z: [-1.6, 1.6] });
  const gCS = asm('cSurf', root, { title: "z = (x³ − 3x − y³ + 3y)/4", sub: "चार क्रांतिक बिंदु, जहाँ ∇f = 0" });
  graph(SC, gCS, M.G, [-2, 2], [-2, 2], { n: 44, mesh: 8, opacity: 0.55, clip: [-1.6, 1.6] });
  const crit = M.CRIT.map((c, i) => {
    const key = ['cMax', 'cMin', 'cSad1', 'cSad2'][i], pal = c.kind === 'local maximum' ? 'red' : c.kind === 'local minimum' ? 'blue' : 'ink';
    const g = asm(key, root, { title: `${c.kind[0].toUpperCase()}${c.kind.slice(1)} at (${c.x}, ${c.y})`.replace(/-1/g, '−1'), sub: `D = ${c.D > 0 ? '' : '−'}${Math.abs(c.D)}, f_xx = ${c.fxx > 0 ? '' : '−'}${Math.abs(c.fxx)}` });
    putAt3(SC, ball(g, { pal, r: 0.1, name: c.kind }), [c.x, c.y, c.z]);
    spaceCurve(SC, g, t => { const x = c.x + M.RING * Math.cos(t), y = c.y + M.RING * Math.sin(t); return [x, y, M.G(x, y)]; }, 0, 2 * Math.PI, { n: 80, closed: true, pal, tone: 'mid', r: 0.02, name: "इसके चारों ओर का वलय" });
    return { c, rider: ball(g, { pal, r: 0.07, name: "वलय पर सवार" }) };
  });
  labels.push(...SC.tickLabels({ every: 1 }), ...M.CRIT.map(c => ({ cls: 'mark', html: c.kind.replace('local ', ''), at: () => SC.P(c.x, c.y, c.z).add(V(0, 0.42, 0)) })));

  // ---------- abs: a bowl on a disk ----------
  const SA = fr('abs', { x: [-2.4, 2.4], y: [-2.4, 2.4], z: [-0.6, 3.4] });
  const hz = (x, y) => M.Hf(x, y) * M.HZ;
  const gAS = asm('aSurf', root, { title: "h(x, y) = x² + 2y² − 2x", sub: "बंद चकती x² + y² ≤ 4 पर (अपनी ऊँचाई के तिहाई भाग में खींचा गया)" });
  sheet(SA, gAS, (r, th) => [r * Math.cos(th), r * Math.sin(th), hz(r * Math.cos(th), r * Math.sin(th))], [0, M.HR], [0, 2 * Math.PI], { n: 40, mesh: 10, opacity: 0.55 });
  const gAE = asm('aEdge', root, { title: "किनारा", sub: "x² + y² = 4: वहाँ h = 8 − x² − 2x" });
  spaceCurve(SA, gAE, th => [M.HR * Math.cos(th), M.HR * Math.sin(th), hz(M.HR * Math.cos(th), M.HR * Math.sin(th))], 0, 2 * Math.PI, { n: 160, closed: true, pal: 'ink', r: 0.03, name: "किनारा" });
  spaceCurve(SA, gAE, th => [M.HR * Math.cos(th), M.HR * Math.sin(th), 0], 0, 2 * Math.PI, { n: 120, closed: true, pal: 'dark', tone: 'lo', r: 0.015, name: "परिसीमा वृत्त" });
  const aRider = ball(gAE, { pal: 'ink', r: 0.09, name: "किनारे पर बिंदु" });
  const gAM = asm('aMin', root, { title: "निरपेक्ष निम्निष्ठ", sub: "(1, 0) पर h = −1, भीतर का एकमात्र क्रांतिक बिंदु" });
  putAt3(SA, ball(gAM, { pal: 'blue', r: 0.12, name: "न्यूनतम" }), [M.HMIN[0], M.HMIN[1], M.HMIN[2] * M.HZ]);
  const gAX = asm('aMax', root, { title: "निरपेक्ष उच्चिष्ठ", sub: "किनारे पर (−1, ±√3) पर h = 9" });
  M.HMAX.forEach(([x, y, z]) => putAt3(SA, ball(gAX, { pal: 'red', r: 0.12, name: "उच्चतम" }), [x, y, z * M.HZ]));
  const av = { th: 0 };
  labels.push(...SA.tickLabels({ every: 1, names: true }), { cls: 'mark', html: "अधिकतम 9", at: () => SA.P(-1, Math.sqrt(3), 3 + 0.45) }, { cls: 'mark', html: "न्यूनतम −1", at: () => SA.P(1, 0, -1 / 3).add(V(0, -0.35, 0)) });

  // ---------- lagr: Lagrange ----------
  const SL = fr('lagr', { x: [-2.2, 2.2], y: [-2.2, 2.2], z: [-1.8, 1.8] });
  const gLS = asm('lSurf', root, { title: "z = xy", sub: "वह फलन जिसे यथासंभव बड़ा बनाना है" });
  sheet(SL, gLS, (r, th) => [r * Math.cos(th), r * Math.sin(th), r * r * Math.cos(th) * Math.sin(th)], [0, 1.8], [0, 2 * Math.PI], { n: 36, mesh: 8, opacity: 0.35 });
  const gLC = asm('lCon', root, { title: "प्रतिबंध", sub: "x² + y² = 2, और z = xy पर उसका उठाव" });
  spaceCurve(SL, gLC, t => [M.LR * Math.cos(t), M.LR * Math.sin(t), 0], 0, 2 * Math.PI, { n: 120, closed: true, pal: 'blue', r: 0.03, name: "प्रतिबंध वृत्त" });
  spaceCurve(SL, gLC, t => [M.LR * Math.cos(t), M.LR * Math.sin(t), 2 * Math.cos(t) * Math.sin(t)], 0, 2 * Math.PI, { n: 120, closed: true, pal: 'ink', r: 0.025, name: "उठाया हुआ प्रतिबंध" });
  const gLH = asm('lLevel', root, { title: "स्तर वक्र xy = ±1", sub: "वृत्त जिन सबसे ऊँचे और सबसे नीचे वक्रों तक पहुँचता है; वे उसे छूते हैं" });
  levelCurves(SL, gLH, M.P, [1, -1], [-2.1, 2.1], [-2.1, 2.1], { pal: 'red', tone: 'mid', r: 0.02, lift: () => 0.01 });
  const gLG = asm('lGrads', root, { title: "∇f और ∇g", sub: "लाल ∇(xy) = ⟨y, x⟩, नीला ∇(x² + y²) = ⟨2x, 2y⟩" });
  const lF = vec3(gLG, 'red', { name: "∇f" }), lG = vec3(gLG, 'blue', { name: "∇g" }), lPt = ball(gLG, { r: 0.08, name: "वृत्त पर बिंदु" }), lUp = ball(gLG, { pal: 'paper', r: 0.08, name: "इसकी ऊँचाई" });
  const lv = { t: 0 };
  labels.push(...SL.tickLabels({ every: 1 }), { cls: 'vec red', html: "∇<i>f</i>", at: () => SL.P(...[M.LR * Math.cos(lv.t), M.LR * Math.sin(lv.t)].map((v, i, a) => v + 0.75 * [a[1], a[0]][i]), 0.2) },
    { cls: 'vec blue', html: "∇<i>g</i>", at: () => SL.P(M.LR * Math.cos(lv.t) * 1.85, M.LR * Math.sin(lv.t) * 1.85, 0.2) });

  return {
    labels,
    update(s) {
      // dir: u turning; the tangent on the surface along u
      { const phi = dv.phi = s.dir, c = Math.cos(phi), sn = Math.sin(phi), m = M.DU(phi);
        setVec3(SD, dU, [M.X0, M.Y0, 0], [c, sn, 0]);
        setRod3(SD, dTan, [M.X0 - c, M.Y0 - sn, M.Z0 - m], [M.X0 + c, M.Y0 + sn, M.Z0 + m]); }
      // grad: the climber
      { const k = Math.min(s.grad * (path.length - 1), path.length - 1), i = Math.min(Math.floor(k), path.length - 2), w = k - i;
        putAt3(SG, gBall, [path[i][0] + (path[i + 1][0] - path[i][0]) * w, path[i][1] + (path[i + 1][1] - path[i][1]) * w, 0.1]); }
      // crit: a rider on each ring
      crit.forEach(({ c, rider }) => { const x = c.x + M.RING * Math.cos(s.crit), y = c.y + M.RING * Math.sin(s.crit); putAt3(SC, rider, [x, y, M.G(x, y)]); });
      // abs: a point running around the edge
      { const th = av.th = s.abs, x = M.HR * Math.cos(th), y = M.HR * Math.sin(th); putAt3(SA, aRider, [x, y, hz(x, y)]); }
      // lagr
      { const t = lv.t = s.lagr, x = M.LR * Math.cos(t), y = M.LR * Math.sin(t);
        putAt3(SL, lPt, [x, y, 0]); putAt3(SL, lUp, [x, y, x * y]);
        setVec3(SL, lF, [x, y, 0.02], [y, x, 0], 0.75); setVec3(SL, lG, [x, y, 0.02], [2 * x, 2 * y, 0], 0.3); }
    },
  };
}

// The figure for Optical instruments: one scene per idea, spread along +x, each on graph paper ruled in cm (the
// magnifier and telescope stretch height for clarity: rays stay straight, angles do not). Colour code: red is the
// object and the light arriving, blue the image and the light leaving; in 4.5 red and blue are red and blue light.
// Beads of light run along the rays through the microscope and the telescope.
import * as THREE from 'three';
import { graphBoard, dot, V } from '../kit.js';
import { part, box, lines } from '../engine/parts.js';
import { ray, dashed, standing, clip, glassMat, lens, beads, mark, live, fmt } from '../light.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

export const ST = { eye: 0, magnifier: 32, microscope: 64, telescope: 96, aperture: 128 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = (s, k) => M.T(s, k);
  const board = (X, x, y, unit, step, tickStep = step * 2) => {
    const B = graphBoard(root, { at: [X, 0, 0], x, y, unit, grid: [step, step], axes: false });
    lines(root, [...B.P(x[0], 0, 0.01).toArray(), ...B.P(x[1], 0, 0.01).toArray()], COLOR.axis);
    for (let v = Math.ceil(x[0] / tickStep) * tickStep; v <= x[1] + 1e-9; v += tickStep) if (Math.abs(v) > 1e-9) labels.push({ cls: 'tick', html: fmt(v, tickStep < 1 ? 1 : 0), at: () => B.P(v, y[0]).add(V(0.15, -0.3, 0)) });
    labels.push(mark('cm', () => B.P(x[1], y[0]).add(V(0.5, -0.3, 0))));
    return B;
  };
  const focal = (g, B, x, name = "焦點", pal = 'ink') => { const m = dot(g, { r: 0.08, pal, name }); m.position.copy(B.P(x, 0, 0.3)); return m; };

  // ---------- 4.1 the eye accommodates: the lens grows stronger as the object comes nearer ----------
  {
    const X = ST.eye, B = board(X, [-4, 2.6], [-1.6, 1.6], 2.4, 0.2, 1), C = 0.55, Rg = 1.15;
    const eg = asm('globe', root, { title: "眼睛", sub: `視網膜在透鏡後 ${M.RETINA} cm（簡化眼）` });
    part(eg, new THREE.SphereGeometry(Rg * 2.4, 48, 32), { tone: 'lo', name: "眼球", mat: glassMat(0.12), pos: [B.P(C, 0).x, 0, -0.4] });
    const rg = asm('retina', root, { title: "視網膜", sub: "像必須落在這裡才會清晰" });
    const ret = new THREE.TorusGeometry(Rg * 2.4, 0.06, 8, 40, Math.PI * 0.55).rotateZ(-Math.PI * 0.275);
    part(rg, ret, { pal: 'blue', tone: 'mid', name: "視網膜", pos: [B.P(C, 0).x, 0, 0.3] });
    const lg = asm('eyeLens', root, { title: "透鏡（角膜與水晶體合計）", sub: `放鬆時 ${M.P_RELAXED.toFixed(1)} D，最多可達 ${M.P_NEAR.toFixed(1)} D` });
    const L = lens(lg, B, 0, 0.5, { name: "眼睛的水晶體", thick: 0.12 }); L.userData.home = null;
    const ag = asm('eyeRays', root, { title: "來自物體的光", sub: "從正前方一點向外擴散" });
    const ys = [-0.4, 0, 0.4], rays = ys.map(() => ray(ag, "射線"));
    const im = dot(rg, { name: "視網膜上的像", pal: 'blue', r: 0.09 }); im.position.copy(B.P(M.RETINA, 0, 0.35));
    let V0 = 0;
    labels.push(live(() => B.P(-3.9, 1.3), () => `物體在 ${Number.isFinite(M.eyeS(V0)) ? `${M.eyeS(V0).toFixed(0)} cm` : '∞'}`, "vec red"),
      live(() => B.P(-0.5, -1.4), () => `${(M.P_RELAXED + V0).toFixed(1)} D`), mark('retina', () => B.P(1.9, 1.2), 'board'));
    ups.push(s => {
      V0 = M.eyeV(t(s, 'eye'));
      const P = M.P_RELAXED + V0, u = V0 / 100;                         // slope per cm of height: rays spread from 100/V cm away
      L.scale.x = 1 + (P - M.P_RELAXED) / M.ACCOMMODATION * 0.9; L.position.x = B.P(0, 0).x * (1 - L.scale.x);
      rays.forEach((set, i) => { const y = ys[i]; set([B.P(-4, y - u * y * 4, 0.35), B.P(0, y, 0.35), B.P(M.RETINA, 0, 0.35)]); });
    });
  }

  // ---------- 4.2 the magnifier: the object at or just inside F, a large virtual image ----------
  {
    const X = ST.magnifier, O = M.MAG, B = board(X, [-50, 10], [-12, 12], [0.3, 0.4], 2.5, 10);
    const og = asm('magLens', root, { title: "放大鏡", sub: `f = +${O.f} cm：${M.MAG_INF}× 到 ${M.MAG_NEAR}×` });
    lens(og, B, 0, 3, { name: "放大鏡", thick: 1.0 }); focal(og, B, -O.f); focal(og, B, O.f);
    const obg = asm('magObject', root, { title: "物件", sub: `高 ${O.h} cm，在 F 上或剛好在 F 之內` });
    const ob = standing(obg, 'red', "Object");
    const ig = asm('magImage', root, { title: "虛像", sub: "正立且放大，在物體後方很遠處" });
    const im = standing(ig, 'blue', "影像", 0.5);
    const rg = asm('magRays', root, { title: "射向眼睛的光線", sub: "幾乎平行：眼睛放鬆地對焦" });
    const r1 = ray(rg, "平行光線"), r2 = ray(rg, "中心光線"), b1 = dashed(rg, "向回延伸", 24), b2 = dashed(rg, "向回延伸", 24);
    const eye = dot(rg, { name: "眼睛", r: 0.14 }); eye.position.copy(B.P(3, 0, 0.35));
    let so = 0, si = 0;
    labels.push(mark("<i>F</i>", () => B.P(-O.f - 0.5, 1.2)), mark('eye', () => B.P(2.4, -1.4)), live(() => B.P(-so - 1.5, O.h + 1.3), () => 'object'),
      live(() => Math.abs(si) < 48 ? B.P(si - 2, -O.h * si / so + 1.0) : null, () => "虛像"));
    ups.push(s => {
      so = M.magSo(t(s, 'magnifier')); si = M.imageAt(O.f, so);
      ob.set(B.P(-so, 0, 0.1), O.h * 0.4);
      const hI = -O.h * si / so, show = Number.isFinite(si) && si > -48 && Math.abs(hI) < 12;
      im.visible = show; if (show) im.set(B.P(si, 0, 0.1), hI * 0.4);
      // the parallel ray leaves through the far F; the central ray goes straight on
      const e1 = clip(B, { x: 0, y: O.h }, { x: O.f, y: -O.h }), e2 = clip(B, { x: 0, y: 0 }, { x: so, y: -O.h });
      r1([B.P(-so, O.h, 0.35), B.P(0, O.h, 0.35), B.P(e1.x, e1.y, 0.35)]); r2([B.P(-so, O.h, 0.35), B.P(0, 0, 0.35), B.P(e2.x, e2.y, 0.35)]);
      if (show) { b1(B.P(0, O.h, 0.3), B.P(si, hI, 0.3)); b2(B.P(0, 0, 0.3), B.P(si, hI, 0.3)); } else { b1(null); b2(null); }
    });
  }

  // ---------- 4.3 the compound microscope: a real image by the objective, magnified again by the eyepiece ----------
  {
    const X = ST.microscope, O = M.MIC, B = board(X, [-2, 18], [-4, 4], 0.9, 0.5, 2);
    const og = asm('objective', root, { title: "物鏡", sub: `f = ${O.fo} cm，靠近標本` });
    lens(og, B, 0, 1.0, { name: "物鏡", thick: 0.5 }); focal(og, B, -O.fo); focal(og, B, O.fo);
    const eg = asm('eyepiece', root, { title: "目鏡", sub: `f = ${O.fe} cm，是第一個像的放大鏡` });
    lens(eg, B, M.MIC_X, 3.6, { name: "目鏡", thick: 0.9 }); focal(eg, B, M.MIC_X - O.fe);
    const sg = asm('specimen', root, { title: "標本", sub: `高 ${O.h * 10} mm，剛好在 F 之外` });
    standing(sg, 'red', "試片").set(B.P(-O.so, 0, 0.1), O.h * 0.9);
    const ig = asm('micImage', root, { title: "第一個像", sub: `實像、倒立，是標本的 ${Math.abs(M.MIC_MO)}×` });
    standing(ig, 'blue', "第一個像", 0.5).set(B.P(M.MIC_SI, 0, 0.1), M.MIC_MO * O.h * 0.9);
    const rg = asm('micRays', root, { title: "穿過顯微鏡的光線", sub: "在第一個像處交叉，平行射出目鏡" });
    const slopes = [0, -O.h / O.so, -0.6], lensesM = [{ x: 0, f: O.fo }, { x: M.MIC_X, f: O.fe }];
    const paths = slopes.map(u => M.traceThin(lensesM, -O.so, O.h, u, 18).map(([x, y]) => B.P(x, Math.max(Math.min(y, 4), -4), 0.35)));
    paths.forEach(p => ray(rg, "射線", { legs: 3 })(p));
    const bs = paths.map(() => beads(rg, 6, { r: 0.07 }));
    labels.push(mark('objective', () => B.P(-1.4, 2.0), 'board'), mark('eyepiece', () => B.P(M.MIC_X - 1.4, 4.4), 'board'), mark("第一幅圖像", () => B.P(M.MIC_SI - 1.5, 0.8)));
    ups.push(s => { const u = t(s, 'microscope') / M.RUN.microscope; bs.forEach((b, i) => b(paths[i], u)); });
  }

  // ---------- 4.4 the refracting telescope: a star's angle multiplied by f_obj/f_eye ----------
  {
    const X = ST.telescope, O = M.TEL, x1 = O.fo + O.fe + 10, B = board(X, [-10, x1], [-6, 6], [0.3, 0.6], 2.5, 10);
    const og = asm('telObjective', root, { title: "物鏡", sub: `f = ${O.fo} cm：在它的焦平面上形成恆星的像` });
    lens(og, B, 0, O.ap + 0.5, { name: "物鏡", thick: 1.2 }); focal(og, B, O.fo);
    const eg = asm('telEyepiece', root, { title: "目鏡", sub: `f = ${O.fe} cm，它的焦點在同一點` });
    lens(eg, B, O.fo + O.fe, 3, { name: "目鏡", thick: 1.2 });
    const ig = asm('telImage', root, { title: "恆星的像", sub: "共用焦平面上的一點" });
    const pt = dot(ig, { name: "恆星的像", pal: 'blue', r: 0.1 }); pt.userData.home = null;
    const rg = asm('telIn', root, { title: "來自恆星的光", sub: "平行光線，傾斜的角度就是恆星的角度" });
    const og2 = asm('telOut', root, { title: "射向眼睛的光", sub: `又成為平行光，朝另一側傾斜 ${Math.abs(M.TEL_M)}× 那麼多` });
    const ys = [-3, 0, 3], rin = ys.map(() => ray(rg, "入射光線", { legs: 1, pal: 'red' })), rmid = ys.map(() => ray(rg, "內部光線", { legs: 1 })), rout = ys.map(() => ray(og2, "出射光線", { legs: 1, pal: 'blue' }));
    const bs = ys.map(() => beads(rg, 8, { r: 0.07 }));
    let a = 0;
    labels.push(live(() => B.P(-3, 5.3), () => `恆星在 ${fmt(a, 2)}°`, "vec red"), live(() => B.P(O.fo + O.fe + 1, 5.3), () => `出射在 ${fmt(-M.telOut(a), 1)}°`, "vec blue"));
    ups.push(s => {
      const c = t(s, 'telescope'); a = M.telA(c);
      const u = Math.tan(a * Math.PI / 180), lensesT = [{ x: 0, f: O.fo }, { x: O.fo + O.fe, f: O.fe }];
      pt.position.copy(B.P(O.fo, O.fo * u, 0.4));
      ys.forEach((y, i) => {
        const p = M.traceThin(lensesT, -10, y - 10 * u, u, x1).map(([x, yy]) => B.P(x, Math.max(Math.min(yy, 6), -6), 0.35));
        rin[i]([p[0], p[1]]); rmid[i]([p[1], p[2]]); rout[i]([p[2], p[3]]);
        bs[i](p, frac2(c / 2));
      });
    });
  }

  // ---------- 4.5 the stop and the f-number; a single lens focuses red and blue apart ----------
  {
    const X = ST.aperture, B = board(X, [-4, 14], [-3.2, 3.2], 1.0, 0.5, 2);
    const lg = asm('apLens', root, { title: "一片單透鏡", sub: `高折射率火石玻璃，在黃光下 f = ${M.AP.f} cm` });
    lens(lg, B, 0, 2.8, { name: "鏡頭", thick: 0.35 });
    const sg = asm('stop', root, { title: "孔徑光闌", sub: "一個光圈：它的開口 D 決定 f 值 N = f/D" });
    const blade = [1, -1].map(sgn => { const m = part(sg, box(0.12, 1, 1.2, 0.02), { pal: 'dark', tone: 'mid', name: "光圈葉片" }); m.userData.home = null; return m; });
    const rg = asm('apRed', root, { title: "紅光", sub: `656 nm：聚焦在 ${M.F_RED.toFixed(2)} cm` }), bg = asm('apBlue', root, { title: "藍光", sub: `486 nm：聚焦在 ${M.F_BLUE.toFixed(2)} cm` });
    const red = [1, -1].map(() => ray(rg, "紅光線", { pal: 'red', r: 0.028 })), blue = [1, -1].map(() => ray(bg, "藍光線", { pal: 'blue', r: 0.028 }));
    focal(rg, B, M.F_RED, "紅光焦點", 'red'); focal(bg, B, M.F_BLUE, "藍光焦點", 'blue');
    let D = 0;
    labels.push(mark("藍光焦點", () => B.P(M.F_BLUE - 1.6, -0.5), "vec blue"), mark("紅光焦點", () => B.P(M.F_RED + 0.2, -0.5), "vec red"), live(() => B.P(-3.6, 2.8), () => `<i>D</i> = ${D.toFixed(1)} cm &nbsp; <i>f</i>/${M.fNumber(D).toFixed(1)}`, 'vec'));
    ups.push(s => {
      D = M.apD(t(s, 'aperture'));
      blade.forEach((m, i) => { const sgn = i ? -1 : 1, top = 3.1, edge = D / 2; m.scale.y = (top - edge) * 1.0; m.position.copy(B.P(-0.3, sgn * (edge + top) / 2, 0.2)); });
      [[red, M.F_RED], [blue, M.F_BLUE]].forEach(([pair, fx]) => pair.forEach((set, i) => {
        const y = (i ? -1 : 1) * D / 2 * 0.98, e = clip(B, { x: 0, y }, { x: fx, y: -y });
        set([B.P(-4, y, 0.35), B.P(0, y, 0.35), B.P(e.x, e.y, 0.35)]);
      }));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
const frac2 = x => x - Math.floor(x);

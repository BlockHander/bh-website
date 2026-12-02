// The figure for Diffraction: one scene per idea, spread along +x. Wavefronts and intensity curves are live tubes on
// graph paper. Colour code: red is the light arriving (or the first source), blue the light leaving (or the second
// source); ink is the total pattern. In 6.4 the three colors of light are drawn red, ink (green) and blue.
import * as THREE from 'three';
import { graphBoard, dot, rod, setRod, V } from '../kit.js';
import { part, box, lines } from '../engine/parts.js';
import { ray, dashed, arc, wave, trace, mark, live, fmt } from '../light.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

export const ST = { huygens: 0, single: 32, airy: 64, grating: 96, bragg: 128 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = (s, k) => M.T(s, k);

  // ---------- 6.1 Huygens: every point of the gap a new source; the wave spreads past the edges ----------
  {
    const X = ST.huygens, U = 0.55, xs = [-6, 14], ys = 10, B = graphBoard(root, { at: [X, 0, 0], x: xs, y: [-ys, ys], unit: U, grid: [1, 1], axes: false });
    const bg = asm('gap', root, { title: "障礙物上的一道縫隙", sub: "只有幾個波長寬，時而變窄、時而變寬" });
    const top = part(bg, box(0.3, 1, 0.6, 0.02), { pal: 'dark', tone: 'mid', name: "屏障" }), bot = part(bg, box(0.3, 1, 0.6, 0.02), { pal: 'dark', tone: 'mid', name: "屏障" });
    top.userData.home = bot.userData.home = null;
    const ig = asm('plane', root, { title: "抵達的波", sub: "筆直的波峰，相隔一個波長" });
    const inc = Array.from({ length: 6 }, () => trace(ig, { n: 2, pal: 'red', r: 0.03, name: "入射波峰" }));
    const og = asm('spread', root, { title: "過了縫隙的波", sub: "中間筆直，在邊緣彎曲" });
    const outC = Array.from({ length: 14 }, () => trace(og, { n: 60, pal: 'blue', r: 0.03, name: "過了縫隙的波峰" }));
    const wg = asm('wavelets', root, { title: "惠更斯子波", sub: "來自縫隙各點的小圓；新的波峰是它們的包絡" });
    const wl = Array.from({ length: 7 }, () => trace(wg, { n: 40, pal: 'ink', tone: 'lo', r: 0.015, name: "子波" }));
    const sp = [1, -1].map(() => dashed(og, "第一暗紋的方向", 16, { pal: 'ink', tone: 'mid' }));
    let a = 0; const tmp = [];
    labels.push(live(() => B.P(-5.6, ys - 0.8), () => `縫寬 <i>a</i> = ${a.toFixed(1)}<i>λ</i>`, 'vec'), live(() => B.P(9, ys - 0.8), () => `擴散 ±${M.spreadOf(a).toFixed(0)}°`, "vec blue"));
    ups.push(s => {
      const c = t(s, 'huygens'), u = (c / M.PERIOD) % 1; a = M.gapOf(c);
      const h = a / 2;
      top.scale.y = (ys - h) * U; top.position.copy(B.P(0, (ys + h) / 2, 0.1)); bot.scale.y = (ys - h) * U; bot.position.copy(B.P(0, -(ys + h) / 2, 0.1));
      inc.forEach((p, i) => { const x = -(i + 1) + u; p.set([B.P(x, -ys, 0.15), B.P(x, ys, 0.15)]); });
      outC.forEach((p, i) => {
        const r = i + u; tmp.length = 0;
        // the crest r past the gap: quarter-circles of radius r about each edge, joined by the straight part across the gap
        for (let j = 0; j <= 20; j++) { const th = Math.PI / 2 * (1 - j / 20); tmp.push([r * Math.cos(th), h + r * Math.sin(th)]); }
        for (let j = 1; j <= 20; j++) { const th = -Math.PI / 2 * j / 20; tmp.push([r * Math.cos(th), -h + r * Math.sin(th)]); }
        const pts = tmp.filter(([x, y]) => x <= xs[1] && Math.abs(y) <= ys).map(([x, y]) => B.P(x, y, 0.15));
        p.visible = pts.length > 1; if (p.visible) p.set(pts);
      });
      const r0 = 2 + u; // wavelets for one crest
      wl.forEach((w, k) => { const y0 = -h + 2 * h * k / 6, pts = []; for (let j = 0; j <= 40; j++) { const th = -Math.PI / 2 + Math.PI * j / 40; pts.push(B.P(r0 * Math.cos(th), y0 + r0 * Math.sin(th), 0.12)); } w.set(pts); });
      const th = M.spreadOf(a) * Math.PI / 180;
      sp.forEach((d, i) => d(B.P(0, 0, 0.12), B.P(13 * Math.cos(th), (i ? -1 : 1) * Math.min(13 * Math.sin(th), ys), 0.12)));
    });
  }

  // ---------- 6.2 the single slit: a bright center twice as wide as the side fringes ----------
  {
    const X = ST.single, ym = 30, B = graphBoard(root, { at: [X, 0, 0], x: [-ym, ym], y: [0, 1.1], unit: [0.36, 7], grid: [2.5, 0.1], ticks: [10, 0.5], axes: false });
    lines(root, [...B.P(-ym, 0, 0.01).toArray(), ...B.P(ym, 0, 0.01).toArray()], COLOR.axis);
    const pg = asm('slitPattern', root, { title: "屏幕上的圖樣", sub: "I = I₀ (sin β / β)², β = π a sin θ / λ" });
    const cv = wave(B, pg, { pal: 'ink', name: "強度", n: 400 });
    const dg = asm('darks', root, { title: "第一暗紋", sub: "在 a sin θ = ±λ 處" });
    const dk = [1, -1].map(() => { const m = dot(dg, { name: "第一暗紋", pal: 'red', r: 0.12 }); m.userData.home = null; return m; });
    const wg = asm('central', root, { title: "中央極大", sub: "位於兩條第一暗紋之間：寬 2λL/a" });
    const span = rod(wg, { r: 0.05, pal: 'blue', name: "中央寬度" });
    let a = 0;
    labels.push(...[-30, -20, -10, 10, 20, 30].map(y => ({ cls: 'tick', html: fmt(y, 0), at: () => B.P(y, 0).add(V(0.12, -0.3, 0)) })), mark("屏幕上的 mm", () => B.P(ym, 0).add(V(0.4, -0.6, 0)), 'axis'),
      live(() => B.P(-ym + 1, 1.0), () => `狹縫 <i>a</i> = ${a.toFixed(3)} mm`, 'vec'), live(() => B.P(4, -0.12), () => `${M.centralWidth(a).toFixed(1)} mm`, "vec blue"));
    ups.push(s => {
      a = M.slitA(t(s, 'single'));
      cv.set(y => M.slitI(y, a), -ym, ym);
      const d1 = M.darkY(1, a); dk[0].position.copy(B.P(d1, 0, 0.2)); dk[1].position.copy(B.P(-d1, 0, 0.2));
      setRod(span, B.P(-d1, -0.05, 0.15), B.P(d1, -0.05, 0.15));
    });
  }

  // ---------- 6.3 two point sources through a round aperture: resolved, just resolved, merged ----------
  {
    const X = ST.airy, xm = 12, B = graphBoard(root, { at: [X, -1.6, 0], x: [-xm, xm], y: [0, 1.6], unit: [0.62, 4.2], grid: [1, 0.2], axes: false });
    lines(root, [...B.P(-xm, 0, 0.01).toArray(), ...B.P(xm, 0, 0.01).toArray()], COLOR.axis);
    const ag = asm('starA', root, { title: "第一個光源的像", sub: "艾里圖樣：(2J₁(x)/x)²" }), bg2 = asm('starB', root, { title: "第二個光源的像", sub: "相同的圖樣，依兩者的間隔平移" });
    const ca = wave(B, ag, { pal: 'red', name: "第一個像", n: 300, r: 0.025 }), cb = wave(B, bg2, { pal: 'blue', name: "第二個像", n: 300, r: 0.025 });
    const sg = asm('sumAiry', root, { title: "探測器看到的", sub: "兩個強度相加" });
    const cs = wave(B, sg, { pal: 'ink', name: "總能量", n: 300, r: 0.04 });
    let sep = 0;
    labels.push(live(() => B.P(-xm + 0.5, 1.5), () => `間隔 ${sep.toFixed(2)} × 1.22λ/<i>D</i>`, 'vec'), live(() => B.P(4.5, 1.5), () => sep < 0.97 ? "無法分辨" : sep < 1.03 ? "剛好可以分辨" : 'resolved', 'board'));
    ups.push(s => {
      sep = M.sepOf(t(s, 'airy'));
      const dx = sep * M.FIRST_ZERO, o = -dx / 2;
      ca.set(x => M.airy(x - o), -xm, xm); cb.set(x => M.airy(x - o - dx), -xm, xm); cs.set(x => M.airy(x - o) + M.airy(x - o - dx), -xm, xm);
    });
  }

  // ---------- 6.4 a grating: each wavelength in its own direction, order by order ----------
  {
    const X = ST.grating, L = 7;
    const gg = asm('grating', root, { title: "繞射光柵", sub: "每毫米數百條平行狹縫" });
    part(gg, box(0.18, 4.2, 1.2, 0.02), { pal: 'dark', tone: 'mid', name: "光柵", pos: [X, 0, 0] });
    for (let i = -10; i <= 10; i++) lines(gg, [X + 0.1, i * 0.2, 0.62, X + 0.1, i * 0.2 + 0.1, 0.62], COLOR.ink);
    const ig = asm('beamIn', root, { title: "抵達的白光", sub: "藍、綠、紅混在一起" });
    ray(ig, "射入的光", { legs: 1 })([V(X - 6, 0, 0.5), V(X, 0, 0.5)]);
    const og = asm('orders', root, { title: "各個級次", sub: "m = 0 直進；m = ±1、±2 … 在 d sin θ = mλ 處" });
    const pals = ['blue', 'ink', 'red'], legs = [];
    for (const m of [-3, -2, -1, 1, 2, 3]) for (let k = 0; k < 3; k++) legs.push({ m, k, set: ray(og, `第 ${m} 級，${M.GR.lam[k]} nm`, { legs: 1, pal: pals[k], r: 0.028 }) });
    const zero = ray(og, "第 0 級（所有顏色）", { legs: 1 });
    zero([V(X, 0, 0.5), V(X + L, 0, 0.5)]);
    const ag = asm('gAngle', root, { title: "綠光的第一級角度", sub: "sin θ = λ/d" });
    const a1 = arc(ag, 'ink', "綠光的 θ₁");
    let lp = 0;
    labels.push(live(() => V(X - 5.8, 3.4, 0), () => `${lp.toFixed(0)} 條/mm &nbsp; <i>d</i> = ${(M.dOf(lp)).toFixed(0)} nm`, 'vec'), mark("<i>m</i> = 0", () => V(X + L + 0.3, 0, 0)),
      live(() => { const th = M.orderAngle(1, M.GR.lam[1], lp) * Math.PI / 180; return V(X + (L + 0.6) * Math.cos(th), (L + 0.6) * Math.sin(th), 0); }, () => "<i>m</i> = 1"),
      live(() => { const th = M.orderAngle(2, M.GR.lam[1], lp); return Number.isFinite(th) ? V(X + (L + 0.6) * Math.cos(th * Math.PI / 180), (L + 0.6) * Math.sin(th * Math.PI / 180), 0) : null; }, () => "<i>m</i> = 2"));
    ups.push(s => {
      lp = M.gratingLines(t(s, 'grating'));
      legs.forEach(({ m, k, set }) => {
        const th = M.orderAngle(m, M.GR.lam[k], lp);
        if (!Number.isFinite(th) || Math.abs(th) > 85) { set([]); return; }
        const r = th * Math.PI / 180; set([V(X, 0, 0.5), V(X + L * Math.cos(r), L * Math.sin(r), 0.5)]);
      });
      a1.set(V(X, 0, 0.5), 2.2, 0, M.orderAngle(1, M.GR.lam[1], lp));
    });
  }

  // ---------- 6.5 Bragg: X-rays off planes of atoms, in step when 2d sin θ = mλ ----------
  {
    const X = ST.bragg, sp = 1.6, nx = 9, ny = 4;
    const cg = asm('crystal', root, { title: "晶體", sub: `原子面相距 d = ${M.NACL.d.toFixed(3)} nm（岩鹽）` });
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const m = dot(cg, { name: "原子", pal: (i + j) % 2 ? 'dark' : 'paper', r: 0.22 }); m.position.set(X + (i - (nx - 1) / 2) * sp, -j * sp, 0); }
    const ig = asm('xIn', root, { title: "抵達的 X 光", sub: `銅 Kα，λ = ${M.CU_KA} nm，掠射角為 θ` });
    const og = asm('xOut', root, { title: "反射的 X 光", sub: "在每個原子面上以相同的角度反射" });
    const ins = [0, 1].map(() => ray(ig, "入射 X 光", { legs: 1, pal: 'red' })), outs = [0, 1].map(() => ray(og, "出射 X 光", { legs: 1, pal: 'blue' }));
    const pg = asm('extra', root, { title: "多出的路徑", sub: "2d sin θ：下方光線的繞路" });
    const ex = [0, 1].map(() => rod(pg, { r: 0.05, pal: 'red', name: "多出的路徑" }));
    const ag = asm('glance', root, { title: "掠射角", sub: "從原子面量起，而非從法線量起" });
    const a1 = arc(ag, 'ink', 'θ');
    let th = 0;
    labels.push(live(() => V(X - 7, 2.8, 0), () => `<i>θ</i> = ${th.toFixed(1)}°`, 'vec'), live(() => V(X + 3, 2.8, 0), () => `2<i>d</i> sin <i>θ</i> = ${M.braggPath(th).toFixed(2)}<i>λ</i>`, "vec red"),
      mark("<i>d</i>", () => V(X + (nx / 2) * sp + 0.2, -sp / 2, 0)));
    ups.push(s => {
      th = M.braggTheta(t(s, 'bragg'));
      const r = th * Math.PI / 180, din = V(Math.cos(r), -Math.sin(r), 0), dout = V(Math.cos(r), Math.sin(r), 0), P0 = V(X, 0, 0.4), P1 = V(X, -sp, 0.4);
      ins[0]([P0.clone().addScaledVector(din, -7), P0]); outs[0]([P0, P0.clone().addScaledVector(dout, 7)]);
      ins[1]([P1.clone().addScaledVector(din, -7.5), P1]); outs[1]([P1, P1.clone().addScaledVector(dout, 7.5)]);
      // the detour: from the foot of the perpendicular on the lower incoming ray to P1, and from P1 out to the matching foot
      const fIn = P1.clone().addScaledVector(din, -sp * Math.sin(r)), fOut = P1.clone().addScaledVector(dout, sp * Math.sin(r));
      setRod(ex[0], fIn.setZ(0.5), P1.clone().setZ(0.5)); setRod(ex[1], P1.clone().setZ(0.5), fOut.setZ(0.5));
      a1.set(P0, 1.8, 180 - th, 180);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}

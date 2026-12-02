// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Graph paper from ../kit.js. Colour code: red is the catalyzed path and the enzyme's work (the lower barrier, the
// rate curve, the product); blue is the second actor (the substrate, the inhibitor's line).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, V } from '../kit.js';
import { part, shadeMat } from '../engine/parts.js';
import * as M from './model.js';

export const ST = { barrier: 0, mm: 28, es: 56, lb: 84, allo: 112 };
export const LIVE = { made: 0 };
const TAU = 2 * Math.PI;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const free = m => { m.userData.home = null; return m; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- 3.1 two barriers between the same reactants and products ----------
  {
    const X = ST.barrier, Bb = M.BAR;
    const B = graphBoard(root, { at: [X - 3.6, -1.2, 0], x: [0, 10], y: [-30, 90], unit: [0.72, 0.06], grid: [1, 10], ticks: [100, 20] });
    const un = asm('uncat', root, { title: "Con đường không có xúc tác", sub: `năng lượng hoạt hóa ${Bb.uncat} kJ/mol` });
    const ca = asm('cat', root, { title: "Con đường có xúc tác", sub: `năng lượng hoạt hóa ${Bb.cat} kJ/mol: enzyme gắn trạng thái chuyển tiếp` });
    curve(B, un, x => M.G(x, Bb.uncat), 0, 10, { pal: 'dark', r: 0.045, name: "Không có xúc tác" });
    curve(B, ca, x => M.G(x, Bb.cat), 0, 10, { pal: 'red', r: 0.05, name: "Có xúc tác" });
    const ball = dot(ca, { pal: 'red', r: 0.18, name: "Một phân tử đang phản ứng" });
    const ea = asm('ea', root, { title: "Năng lượng hoạt hóa", sub: "độ cao của mỗi gò so với chất phản ứng" });
    setRod(rod(ea, { pal: 'dark', r: 0.03, name: "Ea, không xúc tác" }), B.P(5.6, 0, 0.05), B.P(5.6, Bb.uncat, 0.05));
    setRod(rod(ea, { pal: 'red', r: 0.03, name: "Ea, có xúc tác" }), B.P(4.4, 0, 0.05), B.P(4.4, Bb.cat, 0.05));
    const dg = asm('dg', root, { title: "ΔG của phản ứng", sub: "như nhau dù có hay không có enzyme" });
    setRod(rod(dg, { pal: 'blue', r: 0.03, name: "ΔG" }), B.P(9.3, 0, 0.05), B.P(9.3, Bb.dG, 0.05));
    let x = 0;
    labels.push(mark("tọa độ phản ứng", () => B.P(5, -36)), mark("<i>G</i> (kJ/mol)", () => B.P(-0.4, 95), 'axis'),
      mark('S', () => B.P(0.6, 6), 'board'), mark('P', () => B.P(9.4, Bb.dG + 6), 'board'),
      mark(`${Bb.uncat}`, () => B.P(6.2, Bb.uncat - 4)), mark(`${Bb.cat}`, () => B.P(3.7, Bb.cat - 4), "vec red"),
      mark(`Δ<i>G</i> = ${Bb.dG}`, () => B.P(8.4, Bb.dG - 7), "vec blue"));
    ups.push(({ c }) => { x = M.barX(c); putAt(B, ball, x, M.G(x, Bb.cat), 0.2); });
  }

  // ---------- 3.2 Michaelis–Menten: rate against substrate ----------
  {
    const X = ST.mm, K = M.MM;
    const B = graphBoard(root, { at: [X - 3.5, -3, 0], x: [0, K.max], y: [0, 60], unit: [0.14, 0.1], grid: [5, 10], ticks: [10, 10] });
    const cv = asm('mmCurve', root, { title: "Tốc độ ban đầu theo [S]", sub: "v₀ = Vmax[S] / (Km + [S])" });
    curve(B, cv, S => M.v(S), 0, K.max, { pal: 'red', r: 0.05, name: "Tốc độ ban đầu" });
    const d = dot(cv, { pal: 'red', r: 0.13, name: "Hiện tại" });
    const vm = asm('vmax', root, { title: "Vmax", sub: "mọi phân tử enzyme đều bận: tốc độ mà nó tiến tới, không bao giờ đạt" });
    setRod(rod(vm, { pal: 'dark', r: 0.022, name: "Vmax" }), B.P(0, K.Vmax, 0.03), B.P(K.max, K.Vmax, 0.03));
    const km = asm('km', root, { title: "Km", sub: "[S] cho một nửa Vmax" });
    setRod(rod(km, { pal: 'blue', r: 0.022, name: "Một nửa Vmax" }), B.P(0, K.Vmax / 2, 0.03), B.P(K.Km, K.Vmax / 2, 0.03));
    setRod(rod(km, { pal: 'blue', r: 0.022, name: "Km" }), B.P(K.Km, 0, 0.03), B.P(K.Km, K.Vmax / 2, 0.03));
    let S = 0;
    labels.push(...B.tickLabels({ xName: "[S] (µM)", yName: "<i>v</i><sub>0</sub> (µM/s)" }), mark("<i>V</i><sub>max</sub>", () => B.P(K.max + 2, K.Vmax)),
      mark(`<i>K</i><sub>m</sub> = ${K.Km} µM`, () => B.P(K.Km + 1, 5), "vec blue"),
      live(() => B.P(S, M.v(S)).add(V(0.4, -0.45, 0)), () => `${Math.round(M.v(S) / K.Vmax * 100)}% của V<sub>max</sub>`));
    ups.push(({ c }) => { S = M.sNow(c); putAt(B, d, S, M.v(S), 0.1); });
  }

  // ---------- 3.3 one enzyme, turning substrates over ----------
  {
    const X = ST.es, Es = M.ES;
    const en = asm('enzyme', root, { title: "Enzyme", sub: "một trung tâm hoạt động; mỗi vòng chuyển hóa mất 1/kcat giây" });
    const body = new THREE.Group(); en.add(body); body.position.set(X, 0, 0);
    part(body, new THREE.SphereGeometry(2.1, 40, 28, 0.35, TAU - 0.7), { pal: 'paper', name: "Enzyme" });
    const lm = shadeMat('paper').clone(); lm.side = THREE.DoubleSide;
    part(body, new THREE.SphereGeometry(2.1, 40, 28, 0.35, TAU - 0.7), { mat: lm, tone: 'lo', name: "Enzyme (bên trong)" });
    const site = asm('site', root, { title: "Trung tâm hoạt động", sub: "gắn cơ chất, rồi gắn trạng thái chuyển tiếp, thật chặt" });
    part(site, new THREE.SphereGeometry(0.62, 24, 16), { pal: 'red', tone: 'hi', pos: [X + 1.35, 0, 0.5], mat: shadeMat('red', { opacity: 0.35 }), name: "Trung tâm hoạt động" });
    const sub = asm('substrates', root, { title: "Cơ chất và sản phẩm", sub: "S vào (xanh lam), P ra (đỏ)" });
    const mols = Array.from({ length: Es.n }, (_, i) => ({ s: free(part(sub, new THREE.SphereGeometry(0.42, 22, 16), { pal: 'blue', name: "Cơ chất" })), p: free(part(sub, new THREE.SphereGeometry(0.42, 22, 16), { pal: 'red', name: "Sản phẩm" })), i }));
    const IN = V(X + 6.5, 3.2, 0), SITE = V(X + 1.75, 0, 0.6), OUT = V(X + 6.5, -3.2, 0), tmp = V();
    labels.push(mark('E', () => V(X - 0.6, 0.2, 2.3), 'board'), mark('S', () => IN.clone().add(V(0.6, 0.4, 0)), "vec blue"), mark('P', () => OUT.clone().add(V(0.6, -0.4, 0)), "vec red"),
      mark("E + S ⇌ ES → E + P", () => V(X + 1, 3.7, 0)), live(() => V(X + 1, -3.8, 0), () => `sản phẩm đã tạo ${LIVE.made}`));
    ups.push(({ c }) => {
      LIVE.made = Math.floor(c / Es.step);
      for (const m of mols) {
        // each molecule's own turn: in (0–0.35), bound (0.35–0.65), out as product (0.65–1), offset by a third of a run
        const u = M.frac(c / (Es.step * Es.n) - m.i / Es.n), a = M.smooth(0, 0.35, u), b = M.smooth(0.65, 1, u);
        const bound = u >= 0.35 && u < 0.65, done = u >= 0.5;
        m.s.visible = !done; m.p.visible = done;
        if (!done) m.s.position.copy(tmp.lerpVectors(IN, SITE, a)).add(V(0, 0, bound ? 0.05 * Math.sin(TAU * u * 6) : 0));
        else m.p.position.copy(tmp.lerpVectors(SITE, OUT, b));
      }
    });
  }

  // ---------- 3.4 and 3.5 double-reciprocal plot, with two kinds of inhibitor ----------
  {
    const X = ST.lb;
    const B = graphBoard(root, { at: [X - 1.4, -3, 0], x: [-0.6, 1], y: [0, 0.2], unit: [4.4, 30], grid: [0.1, 0.02], ticks: [0.5, 0.05] });
    const no = asm('none', root, { title: "Không có chất ức chế", sub: "hệ số góc Km/Vmax, giao điểm trục y 1/Vmax, giao điểm trục x −1/Km" });
    curve(B, no, x => M.lb(x), -1 / M.MM.Km, 1, { pal: 'ink', r: 0.045, name: "Không có chất ức chế" });
    const cp = asm('comp', root, { title: "Chất ức chế cạnh tranh", sub: "cạnh tranh trung tâm hoạt động: hệ số góc × α, 1/Vmax không đổi" });
    const up = asm('uncomp', root, { title: "Chất ức chế không cạnh tranh", sub: "chỉ gắn ES: giao điểm × α′, hệ số góc không đổi" });
    const lc = liveCurve(B, cp, { pal: 'red', r: 0.05, name: "Cạnh tranh" }), lu = liveCurve(B, up, { pal: 'blue', r: 0.045, name: "Không cạnh tranh" });
    const d0 = dot(no, { pal: 'ink', r: 0.1, name: "1/Vmax" });
    putAt(B, d0, 0, M.lb(0), 0.08);
    let a = 1;
    labels.push(...B.tickLabels({ xName: "1/[S] (µM<sup>−1</sup>)", yName: "1/<i>v</i><sub>0</sub> (s/µM)" }),
      mark("−1/<i>K</i><sub>m</sub>", () => B.P(-1 / M.MM.Km, -0.012)), mark("1/<i>V</i><sub>max</sub>", () => B.P(-0.2, M.lb(0) + 0.006)),
      mark('competitive', () => B.P(0.55, M.lb(0.55, M.LB.aMax) + 0.02), "vec red"), mark('uncompetitive', () => B.P(0.82, M.lb(0.82, 1, M.LB.aMax) - 0.022), "vec blue"),
      mark('none', () => B.P(0.92, M.lb(0.92) - 0.02)),
      live(() => B.P(-0.45, 0.17), () => `<i>α</i> = <i>α</i>′ = ${a.toFixed(2)}`));
    ups.push(({ c }) => {
      a = M.alphaNow(c);
      lc.set(x => M.lb(x, a, 1), -1 / (a * M.MM.Km), 1);
      lu.set(x => M.lb(x, 1, a), -a / M.MM.Km, 1);
    });
  }

  // ---------- 3.6 an allosteric enzyme: a sigmoid that effectors slide ----------
  {
    const X = ST.allo, A = M.ALLO;
    const B = graphBoard(root, { at: [X - 3.6, -3, 0], x: [0, A.max], y: [0, 1], unit: [0.36, 6], grid: [2, 0.1], ticks: [5, 0.5] });
    const bs = asm('noEff', root, { title: "Không có chất điều hòa", sub: `sigmoid: K0.5 = ${A.K} mM` });
    curve(B, bs, S => M.vAllo(S), 0, A.max, { pal: 'ink', r: 0.04, name: "Không có chất điều hòa" });
    const act = asm('effector', root, { title: "Có chất điều hòa", sub: "chất hoạt hóa làm nó trượt sang trái, chất ức chế sang phải" });
    const lc = liveCurve(B, act, { pal: 'red', r: 0.05, name: "Có chất điều hòa" });
    const d = dot(act, { pal: 'red', r: 0.12, name: "Tại [S] = K0.5 khi không có chất điều hòa" });
    let K = A.K;
    labels.push(...B.tickLabels({ xName: "[S] (mM)", yName: "<i>v</i><sub>0</sub>/<i>V</i><sub>max</sub>" }),
      live(() => B.P(12, 0.42), () => K < A.K ? `chất hoạt hóa: <i>K</i><sub>0.5</sub> ${K.toFixed(1)} mM` : `chất ức chế: <i>K</i><sub>0.5</sub> ${K.toFixed(1)} mM`, "vec red"));
    ups.push(({ c }) => { K = M.kNow(c); lc.set(S => M.vAllo(S, K), 0, A.max); putAt(B, d, A.K, M.vAllo(A.K, K), 0.1); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}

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
    const un = asm('uncat', root, { title: "触媒のない経路", sub: `活性化エネルギー ${Bb.uncat} kJ/mol` });
    const ca = asm('cat', root, { title: "触媒された経路", sub: `活性化エネルギー ${Bb.cat} kJ/mol：酵素が遷移状態に結合する` });
    curve(B, un, x => M.G(x, Bb.uncat), 0, 10, { pal: 'dark', r: 0.045, name: "触媒なし" });
    curve(B, ca, x => M.G(x, Bb.cat), 0, 10, { pal: 'red', r: 0.05, name: "触媒あり" });
    const ball = dot(ca, { pal: 'red', r: 0.18, name: "反応する分子" });
    const ea = asm('ea', root, { title: "活性化エネルギー", sub: "反応物から見た各山の高さ" });
    setRod(rod(ea, { pal: 'dark', r: 0.03, name: "Ea、触媒なし" }), B.P(5.6, 0, 0.05), B.P(5.6, Bb.uncat, 0.05));
    setRod(rod(ea, { pal: 'red', r: 0.03, name: "Ea、触媒あり" }), B.P(4.4, 0, 0.05), B.P(4.4, Bb.cat, 0.05));
    const dg = asm('dg', root, { title: "反応の ΔG", sub: "酵素があってもなくても同じ" });
    setRod(rod(dg, { pal: 'blue', r: 0.03, name: "ΔG" }), B.P(9.3, 0, 0.05), B.P(9.3, Bb.dG, 0.05));
    let x = 0;
    labels.push(mark("反応座標", () => B.P(5, -36)), mark("<i>G</i> (kJ/mol)", () => B.P(-0.4, 95), 'axis'),
      mark('S', () => B.P(0.6, 6), 'board'), mark('P', () => B.P(9.4, Bb.dG + 6), 'board'),
      mark(`${Bb.uncat}`, () => B.P(6.2, Bb.uncat - 4)), mark(`${Bb.cat}`, () => B.P(3.7, Bb.cat - 4), "vec red"),
      mark(`Δ<i>G</i> = ${Bb.dG}`, () => B.P(8.4, Bb.dG - 7), "vec blue"));
    ups.push(({ c }) => { x = M.barX(c); putAt(B, ball, x, M.G(x, Bb.cat), 0.2); });
  }

  // ---------- 3.2 Michaelis–Menten: rate against substrate ----------
  {
    const X = ST.mm, K = M.MM;
    const B = graphBoard(root, { at: [X - 3.5, -3, 0], x: [0, K.max], y: [0, 60], unit: [0.14, 0.1], grid: [5, 10], ticks: [10, 10] });
    const cv = asm('mmCurve', root, { title: "[S] に対する初速度", sub: "v₀ = Vmax[S] / (Km + [S])" });
    curve(B, cv, S => M.v(S), 0, K.max, { pal: 'red', r: 0.05, name: "初速度" });
    const d = dot(cv, { pal: 'red', r: 0.13, name: "現在" });
    const vm = asm('vmax', root, { title: "Vmax", sub: "すべての酵素分子が働いている：速度が近づくが到達しない値" });
    setRod(rod(vm, { pal: 'dark', r: 0.022, name: "Vmax" }), B.P(0, K.Vmax, 0.03), B.P(K.max, K.Vmax, 0.03));
    const km = asm('km', root, { title: "Km", sub: "Vmax の半分を与える [S]" });
    setRod(rod(km, { pal: 'blue', r: 0.022, name: "Vmax の半分" }), B.P(0, K.Vmax / 2, 0.03), B.P(K.Km, K.Vmax / 2, 0.03));
    setRod(rod(km, { pal: 'blue', r: 0.022, name: "Km" }), B.P(K.Km, 0, 0.03), B.P(K.Km, K.Vmax / 2, 0.03));
    let S = 0;
    labels.push(...B.tickLabels({ xName: "[S]（µM）", yName: "<i>v</i><sub>0</sub>（µM/s）" }), mark("<i>V</i><sub>max</sub>", () => B.P(K.max + 2, K.Vmax)),
      mark(`<i>K</i><sub>m</sub> = ${K.Km} µM`, () => B.P(K.Km + 1, 5), "vec blue"),
      live(() => B.P(S, M.v(S)).add(V(0.4, -0.45, 0)), () => `V<sub>max</sub> の ${Math.round(M.v(S) / K.Vmax * 100)}%`));
    ups.push(({ c }) => { S = M.sNow(c); putAt(B, d, S, M.v(S), 0.1); });
  }

  // ---------- 3.3 one enzyme, turning substrates over ----------
  {
    const X = ST.es, Es = M.ES;
    const en = asm('enzyme', root, { title: "酵素", sub: "活性部位1つ。1回転にかかる時間は 1/kcat 秒" });
    const body = new THREE.Group(); en.add(body); body.position.set(X, 0, 0);
    part(body, new THREE.SphereGeometry(2.1, 40, 28, 0.35, TAU - 0.7), { pal: 'paper', name: "酵素" });
    const lm = shadeMat('paper').clone(); lm.side = THREE.DoubleSide;
    part(body, new THREE.SphereGeometry(2.1, 40, 28, 0.35, TAU - 0.7), { mat: lm, tone: 'lo', name: "酵素（内部）" });
    const site = asm('site', root, { title: "活性部位", sub: "基質に、そして遷移状態に、強く結合する" });
    part(site, new THREE.SphereGeometry(0.62, 24, 16), { pal: 'red', tone: 'hi', pos: [X + 1.35, 0, 0.5], mat: shadeMat('red', { opacity: 0.35 }), name: "活性部位" });
    const sub = asm('substrates', root, { title: "基質と生成物", sub: "S が入る（青）、P が出る（赤）" });
    const mols = Array.from({ length: Es.n }, (_, i) => ({ s: free(part(sub, new THREE.SphereGeometry(0.42, 22, 16), { pal: 'blue', name: "基質" })), p: free(part(sub, new THREE.SphereGeometry(0.42, 22, 16), { pal: 'red', name: "生成物" })), i }));
    const IN = V(X + 6.5, 3.2, 0), SITE = V(X + 1.75, 0, 0.6), OUT = V(X + 6.5, -3.2, 0), tmp = V();
    labels.push(mark('E', () => V(X - 0.6, 0.2, 2.3), 'board'), mark('S', () => IN.clone().add(V(0.6, 0.4, 0)), "vec blue"), mark('P', () => OUT.clone().add(V(0.6, -0.4, 0)), "vec red"),
      mark("E + S ⇌ ES → E + P", () => V(X + 1, 3.7, 0)), live(() => V(X + 1, -3.8, 0), () => `生成した生成物 ${LIVE.made}`));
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
    const no = asm('none', root, { title: "阻害剤なし", sub: "傾き Km/Vmax、y 切片 1/Vmax、x 切片 −1/Km" });
    curve(B, no, x => M.lb(x), -1 / M.MM.Km, 1, { pal: 'ink', r: 0.045, name: "阻害剤なし" });
    const cp = asm('comp', root, { title: "競争阻害剤", sub: "活性部位をめぐって競合：傾きが α 倍、1/Vmax は同じ" });
    const up = asm('uncomp', root, { title: "不競合阻害剤", sub: "ES にのみ結合：切片が α′ 倍、傾きは同じ" });
    const lc = liveCurve(B, cp, { pal: 'red', r: 0.05, name: "競争的" }), lu = liveCurve(B, up, { pal: 'blue', r: 0.045, name: "不競合" });
    const d0 = dot(no, { pal: 'ink', r: 0.1, name: "1/Vmax" });
    putAt(B, d0, 0, M.lb(0), 0.08);
    let a = 1;
    labels.push(...B.tickLabels({ xName: "1/[S]（µM<sup>−1</sup>）", yName: "1/<i>v</i><sub>0</sub>（s/µM）" }),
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
    const bs = asm('noEff', root, { title: "エフェクターなし", sub: `シグモイド：K0.5 = ${A.K} mM` });
    curve(B, bs, S => M.vAllo(S), 0, A.max, { pal: 'ink', r: 0.04, name: "エフェクターなし" });
    const act = asm('effector', root, { title: "エフェクターあり", sub: "活性化因子は左へ、阻害剤は右へずらす" });
    const lc = liveCurve(B, act, { pal: 'red', r: 0.05, name: "エフェクターあり" });
    const d = dot(act, { pal: 'red', r: 0.12, name: "エフェクターなしで [S] = K0.5 のとき" });
    let K = A.K;
    labels.push(...B.tickLabels({ xName: "[S] (mM)", yName: "<i>v</i><sub>0</sub>/<i>V</i><sub>max</sub>" }),
      live(() => B.P(12, 0.42), () => K < A.K ? `活性化因子：<i>K</i><sub>0.5</sub> ${K.toFixed(1)} mM` : `阻害剤：<i>K</i><sub>0.5</sub> ${K.toFixed(1)} mM`, "vec red"));
    ups.push(({ c }) => { K = M.kNow(c); lc.set(S => M.vAllo(S, K), 0, A.max); putAt(B, d, A.K, M.vAllo(A.K, K), 0.1); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}

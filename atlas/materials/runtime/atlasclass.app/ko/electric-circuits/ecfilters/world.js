// The figure: filters drawn as schematics beside their frequency responses on graph paper: gain against frequency
// (linear, or in decibels against decades for a Bode plot), with a dot riding the curve as the frequency sweeps and
// back once per run. Red is the page's subject; blue the reference lines. Every number comes from model.js.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod } from '../kit.js';
import { sheet, schem } from '../schem.js';
import * as M from './model.js';

const fmt = (v, n = 2) => (v < 0 && +Math.abs(v).toFixed(n) ? '−' : '') + +Math.abs(v).toFixed(n);
export const SPOT = { open: [0, 0], transfer: [30, 0], bode: [60, 0], highpass: [90, 0], resonance: [120, 0], quality: [150, 0], bandstop: [180, 0] };

// graph paper about 4.4 wide and 4.6 tall (h) centred at c
function plot(root, c, x, y, { grid, ticks, names, h = 4.6 }) {
  const unit = 4.4 / (x[1] - x[0]), k = h / ((y[1] - y[0]) * unit);
  const at = [c[0] - (x[0] + x[1]) / 2 * unit, c[1] - (y[0] + y[1]) / 2 * k * unit, 0];
  const S = graphBoard(root, { at, x, y, unit: [unit, unit * k], grid, ticks });
  return Object.assign(S, { labels: S.tickLabels(names) });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  const pad = (c, x = [-3.4, 3.4], y = [-2.6, 2.6], unit = 0.66) => { const S = sheet(root, { c, x, y, unit }); return { S, K: schem(S) }; };
  const graph = (c, x, y, grid, ticks, xName, yName, h) => { const G = plot(root, c, x, y, { grid, ticks, names: { xName, yName }, h }); labels.push(...G.labels); return G; };
  const line = (g, G, a, b, opt = {}) => { const m = rod(g, { r: 0.018, pal: 'dark', tone: 'mid', name: "안내선", ...opt }); setRod(m, G.P(a[0], a[1], 0.03), G.P(b[0], b[1], 0.03)); return m; };
  const LX = "<span>log₁₀(ω/ω<sub>c</sub>)</span>";
  const bodeMag = c => graph(c, [-2, 2], [-45, 5], [0.25, 5], [1, 10], LX, "<span>|<i>H</i>| (dB)</span>");

  // an RC filter: source, then R along the top and C down (low-pass), or C along the top and R down (high-pass)
  function rcf(S, K, g, high = false) {
    K.vs(g, [-2.6, -1.6], [-2.6, 1.6], { ac: true }); K.wire(g, [[-2.6, -1.6], [2.8, -1.6]]);
    (high ? K.C : K.R)(g, [-2.6, 1.6], [0.6, 1.6]); K.wire(g, [[0.6, 1.6], [2.8, 1.6]]); K.node(g, [0.6, 1.6]); K.node(g, [0.6, -1.6]);
    (high ? K.R : K.C)(g, [0.6, 1.6], [0.6, -1.6]); K.term(g, [2.8, 1.6]); K.term(g, [2.8, -1.6]);
    mark("<i>v</i><sub>in</sub>", () => S.P(-3.3, 0), "vec blue"); mark("<i>v</i><sub>out</sub>", () => S.P(2.8, 0), "vec red");
    mark(high ? `${M.RC.C * 1e9} nF` : `${M.RC.R / 1e3} kΩ`, () => S.P(-1.0, 2.05)); mark(high ? `${M.RC.R / 1e3} kΩ` : `${M.RC.C * 1e9} nF`, () => S.P(1.5, 0.45));
  }
  // a series RLC with the output across R (band-pass) or across L and C (band-stop)
  function rlc(S, K, g, stop = false) {
    K.vs(g, [-2.8, -1.6], [-2.8, 1.6], { ac: true }); mark("<i>v</i><sub>in</sub>", () => S.P(-3.35, 0), "vec blue");
    if (!stop) {
      K.L(g, [-2.8, 1.6], [-1.0, 1.6]); K.C(g, [-1.0, 1.6], [0.8, 1.6]); K.wire(g, [[0.8, 1.6], [2.8, 1.6]]); K.node(g, [0.8, 1.6]);
      K.R(g, [0.8, 1.6], [0.8, -1.6]); K.wire(g, [[-2.8, -1.6], [2.8, -1.6]]); K.node(g, [0.8, -1.6]);
      mark(`${M.RLC.L * 1e3} mH`, () => S.P(-1.9, 2.05)); mark(`${M.RLC.C * 1e6} µF`, () => S.P(-0.1, 2.15)); mark(`${M.RLC.R} Ω`, () => S.P(1.5, 0));
    } else {
      K.R(g, [-2.8, 1.6], [0.8, 1.6]); K.wire(g, [[0.8, 1.6], [2.8, 1.6]]); K.node(g, [0.8, 1.6]);
      K.L(g, [0.8, 1.6], [0.8, 0]); K.C(g, [0.8, 0], [0.8, -1.6]); K.wire(g, [[-2.8, -1.6], [2.8, -1.6]]); K.node(g, [0.8, -1.6]);
      mark(`${M.RLC.R} Ω`, () => S.P(-1.0, 2.05)); mark(`${M.RLC.L * 1e3} mH`, () => S.P(1.65, 0.8)); mark(`${M.RLC.C * 1e6} µF`, () => S.P(1.6, -0.8));
    }
    K.term(g, [2.8, 1.6]); K.term(g, [2.8, -1.6]); mark("<i>v</i><sub>out</sub>", () => S.P(2.8, 0), "vec red");
  }

  // ---------- opener: a low-pass filter on a scope as the frequency sweeps ----------
  {
    const [cx, cy] = SPOT.open;
    const G = graph([cx - 3.0, cy], [0, 3], [-1.3, 1.3], [0.25, 0.25], [1, 1], "<span><i>t</i> (주기)</span>", "<span><i>v</i> (V)</span>");
    const sc = asm('opScope', root, { title: "유입과 유출", sub: "1 V 사인파 입력(파랑). 주파수가 오르면 필터 출력(빨강)이 작아집니다" });
    const vi = liveCurve(G, sc, { pal: 'blue', name: "v_in", n: 600, r: 0.025 }), vo = liveCurve(G, sc, { pal: 'red', name: "v_out", n: 600 });
    const B = bodeMag([cx + 3.2, cy]);
    const bd = asm('opBode', root, { title: "주파수에 대한 이득", sub: `ω_c = ${fmt(M.WC / 1000)} krad/s 아래에서는 평평하고, 그 위에서는 떨어집니다` });
    curve(B, bd, x => M.dB(M.lpMag(10 ** x)), -2, 2, { n: 300, pal: 'red', name: "|H|" });
    const D = dot(bd, { pal: 'red', r: 0.1, name: "이 주파수" });
    updates.push(c => { const u = M.ux(c), s0 = 6 * M.U(c); vi.set(x => M.vin(x + s0), 0, 3); vo.set(x => M.vout(x + s0, u), 0, 3); putAt(B, D, M.lx(c), M.dB(M.lpMag(u))); });
  }

  // ---------- 9.1 the transfer function ----------
  {
    const [cx, cy] = SPOT.transfer;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('tfCircuit', root, { title: "RC 저역 통과 필터", sub: `${M.RC.R / 1e3} kΩ과 ${M.RC.C * 1e9} nF, 출력은 C 양단에서 취함` });
    rcf(S, K, g);
    const G = graph([cx + 3.3, cy], [0, 5], [0, 1.1], [0.25, 0.05], [1, 0.25], "<span>ω/ω<sub>c</sub></span>", "<span>|<i>H</i>|</span>");
    const hp = asm('tfHalf', root, { title: "반전력점", sub: `ω_c에서 |H| = 1/√2 = ${fmt(M.lpMag(1), 3)}: 전력의 절반이 통과합니다` });
    line(hp, G, [0, M.lpMag(1)], [1, M.lpMag(1)], { pal: 'blue', tone: 'hi' }); line(hp, G, [1, 0], [1, M.lpMag(1)], { pal: 'blue', tone: 'hi' });
    const w = asm('tfCurve', root, { title: "|H(jω)|", sub: "1/√(1 + (ω/ω_c)²): 직류에서 1, 0을 향해 떨어짐" });
    curve(G, w, M.lpMag, 0, 5, { n: 300, pal: 'red', name: "|H|" });
    const D = dot(w, { pal: 'red', r: 0.1, name: "이 주파수" });
    updates.push(c => { const u = M.ux(c); if (u <= 5) putAt(G, D, u, M.lpMag(u)); });
  }

  // ---------- 9.2 the Bode plot ----------
  {
    const [cx, cy] = SPOT.bode;
    const B = graph([cx - 3.0, cy], [-2, 2], [-45, 5], [0.25, 5], [1, 10], LX, "<span>|<i>H</i>| (dB)</span>");
    const as = asm('bdAsymptotes', root, { title: "점근선", sub: "ω_c 아래에서는 0 dB, 위에서는 데케이드당 −20 dB, 두 직선은 ω_c에서 만남" });
    line(as, B, [-2, 0], [0, 0], { pal: 'blue', tone: 'hi' }); line(as, B, [0, 0], [2, -40], { pal: 'blue', tone: 'hi' });
    const m = asm('bdMag', root, { title: "데시벨로 나타낸 크기", sub: `ω_c에서 ${fmt(M.dB(M.lpMag(1)))} dB, 한 데케이드 위에서 ${fmt(M.dB(M.lpMag(10)), 1)} dB` });
    curve(B, m, x => M.dB(M.lpMag(10 ** x)), -2, 2, { n: 300, pal: 'red', name: "|H| (dB)" });
    const Dm = dot(m, { pal: 'red', r: 0.1, name: "이 주파수" });
    const P = graph([cx + 3.2, cy], [-2, 2], [-100, 10], [0.25, 10], [1, 45], LX, "<span>∠<i>H</i> (°)</span>");
    const ph = asm('bdPhase', root, { title: "위상", sub: `0° → −90°, ω_c에서 −45°를 지남` });
    curve(P, ph, x => M.lpPh(10 ** x), -2, 2, { n: 300, pal: 'red', name: "∠H" });
    line(ph, P, [-2, -45], [0, -45], { pal: 'blue', tone: 'hi' });
    const Dp = dot(ph, { pal: 'red', r: 0.1, name: "이 주파수" });
    updates.push(c => { const x = M.lx(c), u = 10 ** x; putAt(B, Dm, x, M.dB(M.lpMag(u))); putAt(P, Dp, x, M.lpPh(u)); });
  }

  // ---------- 9.3 the high-pass filter ----------
  {
    const [cx, cy] = SPOT.highpass;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('hpCircuit', root, { title: "RC 고역 통과 필터", sub: "R과 C를 맞바꿈: 출력은 R 양단" });
    rcf(S, K, g, true);
    const B = bodeMag([cx + 3.3, cy]);
    const lo = asm('hpLow', root, { title: "비교를 위한 저역 통과", sub: "ω_c를 기준으로 한 거울상" });
    curve(B, lo, x => M.dB(M.lpMag(10 ** x)), -2, 2, { n: 300, pal: 'dark', tone: 'mid', name: "저역 통과" });
    const w = asm('hpCurve', root, { title: "고역 통과 응답", sub: "ω_c 아래에서 데케이드당 +20 dB, 위에서는 평평함" });
    curve(B, w, x => M.dB(M.hpMag(10 ** x)), -2, 2, { n: 300, pal: 'red', name: "|H| (dB)" });
    const D = dot(w, { pal: 'red', r: 0.1, name: "이 주파수" });
    updates.push(c => { const x = M.lx(c); putAt(B, D, x, M.dB(M.hpMag(10 ** x))); });
  }

  // ---------- 9.4 series resonance ----------
  {
    const [cx, cy] = SPOT.resonance;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('rsCircuit', root, { title: "직렬 RLC 회로", sub: `최댓값 ${M.RLC.V} V 입력, ω₀ = 1/√(LC) = ${fmt(M.W0 / 1000)} krad/s` });
    rlc(S, K, g);
    const G = graph([cx + 3.3, cy], [0.5, 1.5], [0, 0.55], [0.05, 0.025], [0.25, 0.1], "<span>ω/ω<sub>0</sub></span>", "<span><i>I</i> (A, 최댓값)</span>");
    const w = asm('rsCurve', root, { title: "물살", sub: `L과 C가 상쇄되는 ω₀에서 최대: I = V/R = ${fmt(M.iPk(M.RLC.R, 1))} A` });
    curve(G, w, u => M.iPk(M.RLC.R, u), 0.5, 1.5, { n: 400, pal: 'red', name: 'I(ω)' });
    line(w, G, [1, 0], [1, M.iPk(M.RLC.R, 1)]);
    const D = dot(w, { pal: 'red', r: 0.1, name: "이 주파수" });
    updates.push(c => { const u = M.ur(c); putAt(G, D, u, M.iPk(M.RLC.R, u)); });
  }

  // ---------- 9.5 bandwidth and Q ----------
  {
    const [cx, cy] = SPOT.quality;
    const G = graph([cx, cy], [0.5, 1.7], [0, 1.1], [0.05, 0.05], [0.25, 0.25], "<span>ω/ω<sub>0</sub></span>", "<span>|<i>H</i>| = |<i>V</i><sub>R</sub>/<i>V</i><sub>in</sub>|</span>");
    const lo = asm('qLow', root, { title: `Q = ${fmt(M.Q2)}`, sub: `R = ${M.RLC.R2} Ω: 넓은 봉우리, B = ${fmt(M.bw(M.RLC.R2) / 1000)} krad/s` });
    curve(G, lo, u => M.bpMag(M.RLC.R2, u), 0.5, 1.7, { n: 300, pal: 'dark', tone: 'mid', name: `Q = ${M.Q2}` });
    const hp = asm('qHalf', root, { title: "반전력 수준", sub: "|H| = 1/√2, 각 곡선이 이 값과 만나는 곳이 차단 주파수" });
    line(hp, G, [0.5, Math.SQRT1_2], [1.7, Math.SQRT1_2], { pal: 'blue', tone: 'hi' });
    const w = asm('qHigh', root, { title: `Q = ${fmt(M.Q)}`, sub: `R = ${M.RLC.R} Ω: 뾰족한 봉우리, B = ${fmt(M.bw(M.RLC.R) / 1000)} krad/s` });
    curve(G, w, u => M.bpMag(M.RLC.R, u), 0.5, 1.7, { n: 400, pal: 'red', name: `Q = ${M.Q}` });
    const [a, b] = M.w12(M.RLC.R).map(x => x / M.W0);
    line(w, G, [a, 0], [a, Math.SQRT1_2], { pal: 'red', tone: 'mid' }); line(w, G, [b, 0], [b, Math.SQRT1_2], { pal: 'red', tone: 'mid' });
    mark("<i>B</i>", () => G.P((a + b) / 2, 0.08), "vec red");
    const D = dot(w, { pal: 'red', r: 0.1, name: "이 주파수" });
    updates.push(c => { const u = M.ur(c); putAt(G, D, u, M.bpMag(M.RLC.R, u)); });
  }

  // ---------- 9.6 the band-stop filter ----------
  {
    const [cx, cy] = SPOT.bandstop;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('bsCircuit', root, { title: "대역 저지(노치) 필터", sub: "같은 소자, 출력은 L과 C 양단에서 취함" });
    rlc(S, K, g, true);
    const G = graph([cx + 3.3, cy], [0.5, 1.5], [0, 1.1], [0.05, 0.05], [0.25, 0.25], "<span>ω/ω<sub>0</sub></span>", "<span>|<i>H</i>|</span>");
    const bp = asm('bsPass', root, { title: "비교를 위한 대역 통과", sub: "페이저로 보면 둘의 합은 항상 1: 한쪽이 통과시키는 것을 다른 쪽이 막음" });
    curve(G, bp, u => M.bpMag(M.RLC.R, u), 0.5, 1.5, { n: 400, pal: 'dark', tone: 'mid', name: "대역 통과" });
    const w = asm('bsCurve', root, { title: "노치", sub: `ω₀ = ${fmt(M.W0 / 1000)} krad/s에서 출력 영, 이때 L과 C는 함께 단락` });
    curve(G, w, u => M.bsMag(M.RLC.R, u), 0.5, 1.5, { n: 400, pal: 'red', name: "|H|" });
    const D = dot(w, { pal: 'red', r: 0.1, name: "이 주파수" });
    updates.push(c => { const u = M.ur(c); putAt(G, D, u, M.bsMag(M.RLC.R, u)); });
  }

  return { labels, update(s) { for (const u of updates) u(s.c); } };
}

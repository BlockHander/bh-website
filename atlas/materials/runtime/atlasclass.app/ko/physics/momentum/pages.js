// Chapter 5, page by page (after the AP Physics 1 organizer, Unit 6). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, P_SCALE, F_WALL, F_EGG, EGG_ZOOM, CRASH_SCALE, W_SCALE, W_PLATE } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const k = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const cm = s => `${(s * 100).toFixed(0)} cm`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 140, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const d = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('');
  const paths = series.map(s => (s.fill ? `<path class="area" d="${d(s.pts)}L${sx(s.pts.at(-1)[0]).toFixed(1)},${sy(0).toFixed(1)}L${sx(s.pts[0][0]).toFixed(1)},${sy(0).toFixed(1)}Z"/>` : '') +
    `<path class="${s.cls || 'curve'}" d="${d(s.pts)}"/>` + (s.tag ? `<text class="lab${s.cls === 'total' ? ' blue' : ''}" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.tag[3] ? ' text-anchor="end"' : ''}>${s.tag[2]}</text>` : '')).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const mk = marks.map(([x, y, t]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + 6}" y="${sy(y) + 14}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
const samples = (a, b, n, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// collision pages: momentum of each cart and the total, against time
export const COLL_T = { y0: -3, y1: 7 };
const momChart = (c, key, tags) => chart({
  x0: 0, x1: c.run, ...COLL_T, xlabel: "시간 (s)", ylabel: "운동량 (kg·m/s)", cursors: [key], label: "시간에 따른 각 수레의 운동량과 전체 운동량",
  series: [
    { pts: [[0, c.m1 * c.u1], [c.tc, c.m1 * c.u1], [c.tc, c.m1 * c.v1], [c.run, c.m1 * c.v1]], tag: [tags[0][0], tags[0][1], 'p₁'] },
    { pts: [[0, c.m2 * c.u2], [c.tc, c.m2 * c.u2], [c.tc, c.m2 * c.v2], [c.run, c.m2 * c.v2]], tag: [tags[1][0], tags[1][1], 'p₂'] },
    { cls: 'total', pts: [[0, c.m1 * c.u1 + c.m2 * c.u2], [c.run, c.m1 * c.u1 + c.m2 * c.u2]], tag: [c.run - 0.03, c.m1 * c.u1 + c.m2 * c.u2, "P, 전체", 1] },
  ] });
const collTable = c => { const K0 = M.ke(c.m1, c.u1) + M.ke(c.m2, c.u2), K1 = M.ke(c.m1, c.v1) + M.ke(c.m2, c.v2); return `
  <table class="data">
    <tr><th>kg·m/s, J</th><th><i>p</i>₁</th><th><i>p</i>₂</th><th><i>P</i> 합</th><th><i>KE</i></th></tr>
    <tr><td>충돌 전</td><td>${f(c.m1 * c.u1, 1)}</td><td>${f(c.m2 * c.u2, 1)}</td><td>${f(c.m1 * c.u1 + c.m2 * c.u2, 1)}</td><td>${f(K0)}</td></tr>
    <tr><td>충돌 후</td><td>${f(c.m1 * c.v1, 1)}</td><td>${f(c.m2 * c.v2, 1)}</td><td>${f(c.m1 * c.v1 + c.m2 * c.v2, 1)}</td><td>${f(K1)}</td></tr>
  </table>`; };

const Wl = M.WALL, Eg = M.EGG, S = M.STICK, B = M.BOUNCE, X = M.BURST, Pd = M.PEND, C = M.CRASH, Sh = M.SHELL;
const deg = r => (r * 180 / Math.PI).toFixed(1);
// a real bullet: 10 g into 2.0 kg, swinging to the same angle
export const BULLET = ((0.01 + 2.0) / 0.01) * Math.sqrt(2 * M.G * Pd.L * (1 - Math.cos(Pd.theta)));

// tip-to-tail sketch of the crash momenta, to scale
const vecSketch = (() => {
  const s = 0.0016, ox = 190, oy = 128, ax = ox + C.px * s, ay = oy - C.py * s;
  const head = (x1, y1, x2, y2, cls) => { const a = Math.atan2(y2 - y1, x2 - x1), L = 9; return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2 - 6 * Math.cos(a)}" y2="${y2 - 6 * Math.sin(a)}"/><path class="${cls}h" d="M${x2},${y2}L${x2 - L * Math.cos(a - 0.4)},${y2 - L * Math.sin(a - 0.4)}L${x2 - L * Math.cos(a + 0.4)},${y2 - L * Math.sin(a + 0.4)}Z"/>`; };
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="꼬리에서 머리로 이어 더한 운동량 벡터">
    ${head(ox, oy, ax, oy, 'vk')}${head(ax, oy, ax, ay, 'vk')}${head(ox, oy, ax, ay, 'vb')}
    <text class="lab" x="${ox - 4}" y="${oy + 6}" text-anchor="end">p_car ${k(C.px)}</text>
    <text class="lab" x="${ax + 8}" y="${(oy + ay) / 2}">p_truck ${k(C.py)}</text>
    <text class="lab blue" x="${(ox + ax) / 2 - 8}" y="${(oy + ay) / 2 - 6}" text-anchor="end">P ${k(C.P)}</text>
    <text class="ax" x="${W - 14}" y="20" text-anchor="end">kg·m/s · 동쪽 → 북쪽 ↑</text>
  </svg>`;
})();

const shellChart = chart({
  x0: 0, x1: 14, y0: 0, y1: 5, xlabel: "x (m)", ylabel: "높이 (m)", cursors: ['shell'], label: "포탄, 두 조각, 질량중심의 경로",
  series: [
    { cls: 'trend', pts: samples(0, Sh.run, 40, t => 0).map(([t]) => M.shell(t).cm), tag: [Sh.R * 0.62, Sh.H * 0.55, "질량 중심"] },
    { pts: samples(0, Sh.ta, 20, t => 0).map(([t]) => M.shell(t).cm) },
    { pts: samples(Sh.ta, Sh.run, 20, t => 0).map(([t]) => M.shell(t).a), tag: [Sh.R / 2 - 0.15, 0.9, "뒤쪽 절반", 1] },
    { pts: samples(Sh.ta, Sh.run, 20, t => 0).map(([t]) => M.shell(t).b), tag: [10.3, 3.0, "앞쪽 절반"] },
  ],
  marks: [[Sh.R / 2, 0, 'R/2'], [Sh.R, 0, 'R'], [1.5 * Sh.R, 0, '3R/2']],
});


// continuous bodies: λ(x) with the moment x·λ(x) shaded; strip sums converging
const Rd = M.ROD, Tr = M.TRI, Se = M.SEMI, Ll = M.ELL, Ho = M.HOLE;
const rodChart = chart({
  x0: 0, x1: Rd.L, y0: 0, y1: 3, xlabel: "막대를 따른 x (m)", ylabel: "λ (kg/m)와 x·λ (kg)", cursors: ['rodL', 'rodM'], label: "막대를 따른 선밀도와 그 모멘트. 균형점이 표시되어 있습니다",
  series: [
    { fill: true, pts: samples(0, Rd.L, 40, x => x * M.lam('N', x)), tag: [0.95, 1.25, "x·λ: 넓이 = ∫x dm", 1] },
    { pts: samples(0, Rd.L, 2, x => M.lam('N', x)), tag: [1.97, 1.02, "λ: 넓이 = M", 1] },
    { cls: 'trend', pts: [[Rd.xN, 0], [Rd.xN, 3]] },
  ],
  marks: [[Rd.xN, 2.92, "x_cm = 2L/3"]] });
const NS = Array.from({ length: 12 }, (_, i) => i + 1);
const stripChart = chart({
  x0: 1, x1: 12, y0: 0.95, y1: 1.55, xlabel: "띠의 개수 n", ylabel: "띠의 합 ÷ 정확한 값", label: "n이 커질수록 적분값에 가까워지는 띠 합 방식의 질량중심 추정값",
  series: [
    { pts: NS.map(n => [n, M.stripSum(M.triW, Tr.h, n) / Tr.ucm]), tag: [11.8, 1.44, "위: 삼각형", 1] },
    { pts: NS.map(n => [n, M.stripSum(M.semiW, Se.R, n) / Se.ucm]), tag: [11.8, 1.36, "아래: 반원", 1] },
    { cls: 'trend', pts: [[1, 1], [12, 1]], tag: [11.8, 1.0, "적분", 1] },
  ],
  });
const xy = c => `(${f(c[0])}, ${f(c[1])})`;

export const PAGES = [
  {
    kicker: "5장", title: "운동량", sub: "멈추게 하기 얼마나 어려운가",
    body: `
      <p class="lede"><b>운동량</b>은 움직이는 물체를 멈추기가 얼마나 어려운지를 나타냅니다. 질량에 속도를 곱한 벡터이며 단위는 kg·m/s입니다.</p>
      <div class="eq">${tex(String.raw`p = mv`)}</div>
      <p>가볍고 빠른 공과 무겁고 느린 수레가 같은 운동량을 가질 수 있습니다.</p>
      <table class="data">
        <tr><th></th><th>질량</th><th>속도</th><th>운동량</th><th>KE</th></tr>
        <tr><td>공</td><td>${f(M.BALL.m, 1)} kg</td><td>${f(M.BALL.v, 1)} m/s</td><td>${f(M.p(M.BALL.m, M.BALL.v), 1)} kg·m/s</td><td>${f(M.ke(M.BALL.m, M.BALL.v), 1)} J</td></tr>
        <tr><td>수레</td><td>${f(M.CART.m, 1)} kg</td><td>${f(M.CART.v, 1)} m/s</td><td>${f(M.p(M.CART.m, M.CART.v), 1)} kg·m/s</td><td>${f(M.ke(M.CART.m, M.CART.v), 1)} J</td></tr>
      </table>
      <p>하지만 운동 에너지는 같지 않습니다. ${tex.inline(String.raw`K = \frac{p^2}{2m}`)}이므로 가벼운 쪽이 더 큰 운동 에너지를 가집니다. 운동량의 변화는 Δ<i>p</i> = <i>m</i>Δ<i>v</i>입니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 4, xlabel: "속도 (m/s)", ylabel: "운동량 (kg·m/s)", label: "0.5 kg과 2 kg의 속도에 따른 운동량",
        series: [{ pts: [[0, 0], [2, 4]], tag: [1.75, 3.0, "2.0 kg", 1] }, { pts: [[0, 0], [5, 2.5]], tag: [4.1, 2.05, "0.5 kg"] }, { cls: 'trend', pts: [[0, 2], [5, 2]] }],
        marks: [[M.CART.v, 2, 'cart'], [M.BALL.v, 2, 'ball']] })}</div>
      <p class="hintline">운동량 화살표: kg·m/s당 ${cm(P_SCALE)}. 클릭하면 속도를 더합니다.</p>`,
    cam: { target: [STATIONS.mom + 0.3, 0.4, 0], az: -14, el: 16, dist: 16 }, lit: 'mom', scene: 'mom', look: {},
    fig: "같은 p, 다른 m과 v",
  },
  {
    kicker: '5.1', title: "충격량", sub: "시간에 걸쳐 작용한 힘",
    body: `
      <p class="lede">물체를 한동안 밀면 운동량이 변합니다. 미는 힘에 시간을 곱한 것이 <b>충격량</b>입니다.</p>
      <div class="eq">${tex(String.raw`J = F\Delta t = \Delta p`)}</div>
      <p>${f(Wl.m, 1)} kg의 공이 +${f(Wl.v, 1)} m/s로 들어와 −${f(Wl.v, 1)} m/s로 나갑니다. Δ<i>p</i> = −${f(Wl.J, 1)} kg·m/s로, 처음 운동량의 두 배입니다. 멈춘 다음 <i>다시</i> 되돌아가야 하기 때문입니다.</p>
      <p>벽이 미는 힘은 ${f(Wl.tau, 2)} s 동안 커졌다 작아지며 최댓값은 ${f(Wl.Fpk, 0)} N입니다. <b>힘–시간 그래프 아래의 넓이</b>가 충격량으로 ${f(Wl.J, 1)} N·s이며, ${f(Wl.tau, 2)} s 동안 일정한 ${f(Wl.Favg, 0)} N의 힘과 같습니다. 방향은 힘의 방향, 즉 벽에서 멀어지는 쪽입니다.</p>
      <div class="charts">${chart({ x0: 0.15, x1: 0.35, y0: 0, y1: 50, xlabel: "시간 (s)", ylabel: "벽이 미는 힘 (N)", cursors: ['wall'], label: "시간에 따른 공이 받는 힘. 색칠한 넓이가 충격량입니다",
        series: [{ fill: true, pts: samples(0.15, 0.35, 80, t => -M.wall(t).F), tag: [0.287, 30, `넓이 = ${f(Wl.J, 1)} N·s`] }] })}</div>
      <p>AP Physics C: 힘이 변할 때 충격량은 적분 ${tex.inline(String.raw`J = \int F\,dt`)}입니다. 이 충격에 대해서는:</p>
      <div class="eq">${tex(String.raw`\int_0^\tau F_\text{pk}\sin\left(\frac{\pi t}{\tau}\right) dt = \frac{2F_\text{pk}\tau}{\pi} = ${f(Wl.J, 1)}\ \text{N}\cdot\text{s}`)}</div>
      <p class="hintline">속도 ${M.SLOW_HIT}배. 힘은 N당 ${cm(F_WALL)}. 클릭하면 Δp를 볼 수 있습니다.</p>`,
    cam: { target: [STATIONS.wall - 0.55, 0.6, 0], az: -14, el: 12, dist: 7.2 }, lit: 'wall', scene: 'wall', look: {},
    fig: "벽이 미는 힘이 공의 방향을 반대로 바꾼다",
  },
  {
    kicker: '5.2', title: "더 작은 힘", sub: "같은 Δp, 더 긴 시간",
    body: `
      <p class="lede">달걀 두 개가 ${f(Eg.h * 100, 0)} cm를 떨어져 ${f(Eg.v0, 1)} m/s로 닿습니다. 각각 ${f(Eg.J, 2)} kg·m/s를 잃어야 하므로 같은 충격량이 필요합니다.</p>
      <p>베개는 꺼지면서 ${f(Eg.tauSoft, 2)} s가 걸리고, 바닥은 ${f(Eg.tauHard, 2)} s가 걸립니다. <i>F</i>Δ<i>t</i>가 일정하므로 시간이 여섯 배 짧으면 힘은 여섯 배 큽니다.</p>
      <table class="data">
        <tr><th></th><th>멈추는 시간</th><th>평균 알짜힘</th><th>최댓값</th></tr>
        <tr><td>베개</td><td>${f(Eg.tauSoft, 2)} s</td><td>${f(Eg.J / Eg.tauSoft)} N</td><td>${f(Math.PI * Eg.J / (2 * Eg.tauSoft))} N</td></tr>
        <tr><td>바닥</td><td>${f(Eg.tauHard, 2)} s</td><td>${f(Eg.J / Eg.tauHard)} N</td><td>${f(Math.PI * Eg.J / (2 * Eg.tauHard))} N</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 0.2, y0: 0, y1: 8, xlabel: "착지 후 시간 (s)", ylabel: "알짜힘 (N)", cursors: ['eggS', 'eggH'], label: "넓이가 같은 두 힘 펄스",
        series: [{ fill: true, pts: samples(0, Eg.tauSoft, 60, t => M.pulse(t, Eg.J, Eg.tauSoft, Eg.m).F).concat([[0.2, 0]]), tag: [0.075, 1.4, 'pillow'] },
                 { fill: true, pts: samples(0, Eg.tauHard, 30, t => M.pulse(t, Eg.J, Eg.tauHard, Eg.m).F).concat([[0.2, 0]]), tag: [0.034, 5.2, "바닥: 넓이가 같다"] }] })}</div>
      <p>에어백, 충격 흡수 구역, 구부린 무릎은 Δ<i>p</i>를 바꿀 수 없습니다. 대신 Δ<i>t</i>를 늘립니다.</p>
      <p class="hintline">실제 크기의 ${EGG_ZOOM}배, 속도 ${M.SLOW_HIT}배로 그렸습니다. 빨강: 알짜힘, N당 ${cm(F_EGG * EGG_ZOOM)}. 클릭하면 비교합니다.</p>`,
    cam: { target: [STATIONS.eggs, 1.05, 0], az: -10, el: 10, dist: 10.5 }, lit: 'eggs', scene: 'eggs', look: {},
    fig: "같은 Δp, 시간에 걸쳐 늘어남",
  },
  {
    kicker: '5.3', title: "보존", sub: "서로 붙는 수레",
    body: `
      <p class="lede">두 수레를 외부에서 작용하는 알짜힘이 없는 하나의 <b>닫힌 계</b>로 봅니다. 이 계의 전체 운동량은 변하지 않습니다.</p>
      <p>두 수레는 서로 크기가 같고 방향이 반대인 충격량을 주고받습니다. 한쪽이 잃은 만큼 다른 쪽이 얻습니다.</p>
      <div class="eq">${tex(String.raw`m_1v_1 + m_2v_2 = (m_1 + m_2)v'`)}</div>
      <p>${f(S.m1, 1)} kg이 ${f(S.u1, 1)} m/s로 달려 ${f(S.m2, 1)} kg, ${f(S.u2, 1)} m/s의 수레와 만납니다. 둘은 ${tex.inline(String.raw`v' = \frac{${f(S.m1 * S.u1 + S.m2 * S.u2, 1)}}{${f(S.m1 + S.m2, 1)}} = ${f(S.v1, 1)}\ \text{m/s}`)}로 붙어 움직입니다. <b>완전 비탄성 충돌</b>입니다. 운동 에너지는 열, 소리, 찌그러짐으로 사라집니다.</p>
      ${collTable(S)}
      <div class="charts">${momChart(S, 'stick', [[0.05, 6.1], [0.05, -1.5]])}</div>
      <p class="hintline">파랑: 전체 <i>P</i>. 원판: 질량중심. 클릭하면 비교합니다.</p>`,
    cam: { target: [STATIONS.stick - 0.4, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'stick', scene: 'stick', look: {},
    fig: "Δp = 0, ΔKE < 0",
  },
  {
    kicker: '5.4', title: "탄성 충돌", sub: "튕겨 나가는 수레",
    body: `
      <p class="lede">수레가 튕겨 나가며 에너지 손실이 없다면 <b>탄성 충돌</b>입니다. 운동량 <i>과</i> 운동 에너지가 모두 보존됩니다.</p>
      <p>${f(B.m1, 1)} kg이 ${f(B.u1, 1)} m/s로 정지한 ${f(B.m2, 1)} kg과 부딪칩니다. 미지수 둘, 식 둘입니다.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`m_1v_1 + m_2v_2 = m_1v_1' + m_2v_2'`)}</td><td>${tex.inline(String.raw`\Delta p = 0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 m_1v_1^2 + \tfrac12 m_2v_2^2 = \tfrac12 m_1v_1'^2 + \tfrac12 m_2v_2'^2`)}</td><td>${tex.inline(String.raw`\Delta KE = 0`)}</td></tr>
      </table>
      <p>따라서 <i>v</i>₁′ = ${f(B.v1, 1)} m/s, <i>v</i>₂′ = ${f(B.v2, 1)} m/s입니다. 크기가 같고 방향이 반대인 ${f(B.m2 * B.v2, 1)} N·s의 충격량을 받으므로, 질량이 작은 쪽의 Δ<i>v</i>가 더 큽니다.</p>
      ${collTable(B)}
      <div class="charts">${momChart(B, 'bounce', [[0.05, 4.1], [0.05, -1.0]])}</div>`,
    cam: { target: [STATIONS.bounce - 0.5, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'bounce', scene: 'bounce', look: {},
    fig: "Δp = 0, ΔKE = 0",
  },
  {
    kicker: '5.5', title: "폭발", sub: "정지 상태에서 서로 밀려난다",
    body: `      <p class="lede">두 수레가 붙어서 정지해 있고, 그 사이의 용수철을 놓습니다. 전체 운동량은 0이었으므로 계속 0입니다.</p>
      <div class="eq">${tex(String.raw`(m_1 + m_2)v = m_1v_1' + m_2v_2'`)}</div>
      <p><i>v</i> = 0일 때 두 운동량은 크기가 같고 방향이 반대이므로, ${f(X.m1, 1)} kg 수레는 ${f(X.m2, 1)} kg 수레보다 3배 빠르게 움직입니다. 용수철의 ${f(X.Q, 1)} J이 운동 에너지로 바뀝니다. 운동 에너지는 <i>증가</i>합니다.</p>
      ${collTable(X)}
      <table class="data">
        <tr><th>충돌</th><th>Δ<i>p</i></th><th>Δ<i>KE</i></th><th>단서</th></tr>
        <tr><td>비탄성</td><td>0</td><td>&lt; 0</td><td>운동 에너지 손실, 붙으면 최대</td></tr>
        <tr><td>탄성</td><td>0</td><td>0</td><td>튕겨 나가며 손실 없음</td></tr>
        <tr><td>폭발</td><td>0</td><td>&gt; 0</td><td>붙어 있다가 흩어짐</td></tr>
      </table>
      <p class="hintline">질량 중심은 제자리에 있습니다. 클릭하면 전후를 볼 수 있습니다.</p>`,
    cam: { target: [STATIONS.burst - 0.8, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'burst', scene: 'burst', look: {},
    fig: "Δp = 0, ΔKE > 0",
  },
  {
    kicker: '5.6', title: "탄동 진자", sub: "먼저 운동량, 그다음 에너지",
    body: `      <p class="lede">${f(Pd.m, 1)} kg의 점토 덩어리가 ${f(Pd.u, 0)} m/s로 날아가 ${f(Pd.L, 1)} m 줄에 매달린 ${f(Pd.M, 1)} kg 블록에 박히고, 블록이 위로 올라갑니다. 두 단계, 두 법칙입니다.</p>
      <table class="data">
        <tr><th>단계</th><th>법칙</th><th>이 경우</th></tr>
        <tr><td>충돌</td><td>${tex.inline(String.raw`\Delta p = 0`)}: ${tex.inline(String.raw`mv = (m+M)v'`)}</td><td><i>v</i>′ = ${f(Pd.v)} m/s</td></tr>
        <tr><td>스윙</td><td>${tex.inline(String.raw`\Delta E = 0`)}: ${tex.inline(String.raw`\tfrac12 v'^2 = g\Delta y`)}</td><td>Δ<i>y</i> = ${f(Pd.dy * 100, 1)} cm</td></tr>
      </table>
      <p>충돌 전후에는 에너지가 보존되지 않고(${f(M.ke(Pd.m, Pd.u), 1)} J → ${f(M.ke(Pd.m + Pd.M, Pd.v))} J), 스윙 동안에는 운동량이 보존되지 않습니다(줄과 중력은 외력입니다). Δ<i>y</i> = <i>L</i>(1 − cos θ), θ = ${deg(Pd.theta)}°이므로:</p>
      <div class="eq">${tex(String.raw`v = \frac{m + M}{m}\sqrt{2gL(1 - \cos\theta)}`)}</div>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 2, xlabel: "충돌 후 시간 (s)", ylabel: "에너지 (J)", cursors: ['pendK', 'pendU'], label: "스윙하는 동안의 운동 에너지와 위치 에너지",
        series: [{ pts: samples(0, Pd.T, 60, t => M.pend(Pd.lead + t).K), tag: [0.1, 1.15, 'KE'] }, { pts: samples(0, Pd.T, 60, t => M.pend(Pd.lead + t).U), tag: [Pd.T / 4 - 0.12, 1.15, "Ug"] }, { cls: 'trend', pts: [[0, M.ke(Pd.m + Pd.M, Pd.v)], [2.4, M.ke(Pd.m + Pd.M, Pd.v)]], tag: [2.36, 1.72, 'total', 1] }] })}</div>
      <p class="hintline">클릭하면 Δy, L, θ가 표시되고 v′를 구하는 다른 방법도 볼 수 있습니다.</p>`,
    cam: { target: [STATIONS.pend + 0.2, 1.25, 0], az: -10, el: 8, dist: 7.4 }, lit: 'pend', scene: 'pend', look: {},
    fig: "충돌 때 Δp = 0, 진동할 때 ΔE = 0",
  },
  {
    kicker: '5.7', title: "2차원", sub: "교차로에서의 충돌 사고",
    body: `      <p class="lede">동쪽으로 ${f(C.v1, 0)} m/s로 가는 ${k(C.m1)} kg 자동차와 북쪽으로 ${f(C.v2, 0)} m/s로 가는 ${k(C.m2)} kg 트럭이 충돌해 한 덩어리가 됩니다. 운동량은 각 방향에서 따로 보존됩니다.</p>
      <table class="data">
        <tr><th>동쪽 (<i>x</i>)</th><th>북쪽 (<i>y</i>)</th></tr>
        <tr><td>${tex.inline(String.raw`m_1v_1 = (m_1+m_2)v'_x`)}</td><td>${tex.inline(String.raw`m_2v_2 = (m_1+m_2)v'_y`)}</td></tr>
        <tr><td>${k(C.px)} = ${k(C.m1 + C.m2)} <i>v</i>′<sub>x</sub></td><td>${k(C.py)} = ${k(C.m1 + C.m2)} <i>v</i>′<sub>y</sub></td></tr>
        <tr><td><i>v</i>′<sub>x</sub> = ${f(C.vx)} m/s</td><td><i>v</i>′<sub>y</sub> = ${f(C.vy)} m/s</td></tr>
      </table>
      <p>운동량을 꼬리에서 머리로 이어 더합니다. ${tex.inline(String.raw`P = \sqrt{p_x^2 + p_y^2}`)} = ${k(C.P)} kg·m/s이므로 ${tex.inline(String.raw`v' = \frac{P}{m_1 + m_2} = ${f(C.v)}\ \text{m/s}`)}, 동쪽에서 북쪽으로 ${C.angle.toFixed(1)}°입니다. 속력을 그냥 더하면 안 됩니다.</p>
      <div class="charts">${vecSketch}</div>
      <p class="hintline">여기서 화살표는 1000 kg·m/s당 ${cm(CRASH_SCALE)}입니다. 클릭하면 꼬리에서 머리로 이어 붙입니다.</p>`,
    cam: { target: [STATIONS.crash + 0.5, 0, -1.5], az: -10, el: 50, dist: 58 }, lit: 'crash', scene: 'crash', look: {},
    fig: "p_car + p_truck = P",
  },
  {
    kicker: '5.8', title: "질량 중심", sub: "아무 일도 없었던 것처럼 계속 날아간다",
    body: `      <p class="lede"><b>질량 중심</b>은 계의 질량으로 가중한 평균 위치입니다. 내부의 힘은 질량 중심의 운동을 바꿀 수 없습니다. 수레 페이지에서 질량 중심은 모든 충돌을 곧게 통과했습니다.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_1x_1 + m_2x_2}{m_1 + m_2}`)}</div>
      <p>${f(Sh.m, 1)} kg 포탄이 ${f(Sh.v0, 0)} m/s로 위쪽 ${Sh.deg}° 방향으로 발사되어 꼭대기에서 같은 질량의 두 조각으로 터집니다. 뒤쪽 조각은 정지하여 ${tex.inline(String.raw`\frac{R}{2}`)}에 떨어집니다. 앞쪽 조각이 운동량 ${tex.inline(String.raw`v_2' = \frac{m_1 + m_2}{m_2}\,v_x = ${f(Sh.v2, 1)}\ \text{m/s}`)} 전부를 받아 ${tex.inline(String.raw`\frac{3R}{2}`)}에 떨어집니다. 질량 중심은 터지지 않은 것처럼 <i>R</i> = ${f(Sh.R)} m에 떨어집니다.</p>
      <div class="charts">${shellChart}</div>
      <p>참고: 두 조각은 항상 크기가 같고 방향이 반대인 충격량을 받으므로, 가벼운 조각의 Δ<i>v</i>가 더 큽니다.</p>`,
    cam: { target: [STATIONS.shell + 0.2, 2.4, 0], az: -6, el: 8, dist: 44 }, lit: 'shell', scene: 'shell', look: {},
    fig: "질량 중심은 R에 떨어진다",
  },
  {
    kicker: "5.9 · AP Physics C", title: "강체", sub: "적분으로 구하는 질량중심",
    body: `      <p class="lede">단단한 막대를 ${tex.inline(String.raw`dm = \lambda\,dx`)} 조각으로 자르고(λ: 단위 길이당 질량), 각 조각에 위치로 가중치를 주어 적분합니다.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{1}{M}\int x\,dm`)}</div>
      <table class="data">
        <tr><th>${f(Rd.L, 1)} m 막대</th><th>${tex.inline(String.raw`M = \int\lambda\,dx`)}</th><th><i>x</i><sub>cm</sub></th></tr>
        <tr><td>λ = ${f(Rd.lamU, 1)} kg/m</td><td>${tex.inline(String.raw`\lambda L = ${f(Rd.MU, 1)}\ \text{kg}`)}</td><td>${tex.inline(String.raw`\frac{L}{2} = ${f(Rd.xU)}\ \text{m}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\lambda = \frac{\lambda_0 x}{L}`)}, λ₀ = ${f(Rd.lam0, 1)}</td><td>${tex.inline(String.raw`\frac{\lambda_0 L}{2} = ${f(Rd.MN, 1)}\ \text{kg}`)}</td><td>${tex.inline(String.raw`\frac{2L}{3} = ${f(Rd.xN)}\ \text{m}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\int x\,dm = \int_0^L \frac{\lambda_0 x^2}{L}\,dx = \frac{\lambda_0 L^2}{3}`)}</div>
      <p>${tex.inline(String.raw`M = \frac{\lambda_0 L}{2}`)}로 나눕니다. ${tex.inline(String.raw`\frac{2L}{3}`)}, 중간보다 멀리 있습니다. 각 막대는 <i>x</i><sub>cm</sub>에 있는 칼날 위에서 균형을 이루며, 그곳에서 알짜 돌림힘은 ${tex.inline(String.raw`\int (x - x_\text{cm})\,g\,dm = 0`)}.</p>
      <div class="charts">${rodChart}</div>
      <p class="hintline">진할수록 밀도가 높습니다. 클릭하면 조각으로 나눕니다(N당 ${cm(W_SCALE)}).</p>`,
    cam: { target: [STATIONS.rods + 0.1, 0.4, 0], az: -14, el: 22, dist: 9.4 }, lit: 'rods', scene: 'rods', look: {},
    fig: "x_cm에서 균형을 이룸",
  },
  {
    kicker: "5.10 · AP Physics C", title: "극판", sub: "띠 하나씩",
    body: `      <p class="lede">판(σ = ${f(M.SIGMA, 1)} kg/m²)을 한 변에 평행한 띠로 자릅니다. 변에서 <i>u</i>만큼 떨어진 폭 <i>w</i>(<i>u</i>)의 띠는 ${tex.inline(String.raw`dm = \sigma w\,du`)}을 가집니다.</p>
      <div class="eq">${tex(String.raw`u_\text{cm} = \frac{1}{M}\int u\,\sigma w(u)\,du`)}</div>
      <table class="data">
        <tr><th>판</th><th><i>w</i>(<i>u</i>)</th><th><i>u</i><sub>cm</sub></th></tr>
        <tr><td>삼각형, <i>h</i> = ${f(Tr.h, 1)} m</td><td>${tex.inline(String.raw`b\left(1 - \frac{u}{h}\right)`)}</td><td>${tex.inline(String.raw`\frac{h}{3} = ${f(Tr.ucm)}\ \text{m}`)}</td></tr>
        <tr><td>반원, <i>R</i> = ${f(Se.R, 1)} m</td><td>${tex.inline(String.raw`2\sqrt{R^2 - u^2}`)}</td><td>${tex.inline(String.raw`\frac{4R}{3\pi} = ${f(Se.ucm)}\ \text{m}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\int_0^R 2u\sqrt{R^2 - u^2}\,du = \frac{2R^3}{3}`)}</div>
      <p>÷ 넓이 ${tex.inline(String.raw`\frac{\pi R^2}{2} = \frac{4R}{3\pi}`)}. 삼각형은 앞 페이지의 막대를 옆으로 눕힌 것입니다. 꼭짓점에서부터 띠의 폭은 ${tex.inline(String.raw`\frac{\lambda_0 x}{L}`)}처럼 넓어집니다. 띠의 합이 점점 가까워집니다.</p>
      <div class="charts">${stripChart}</div>
      <p class="hintline">핀은 질량 중심에 있습니다. 클릭하면 띠를 나눕니다(N당 ${cm(W_PLATE)}).</p>`,
    cam: { target: [STATIONS.plates + 0.05, 0.3, 0], az: -10, el: 22, dist: 10.6 }, lit: 'plates', scene: 'plates', look: {},
    fig: "u_cm = (1/M)∫u dm",
  },
  {
    kicker: "5.11 · AP Physics C", title: "부분과 구멍", sub: "조각은 더하고, 빈 부분은 빼기",
    body: `      <p class="lede">단순한 조각들로 이루어진 물체에서는 각 조각의 질량을 그 조각의 질량 중심에 놓고 더합니다. 구멍은 음의 질량을 가진 조각입니다.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_A x_A + m_B x_B}{m_A + m_B}`)}</div>
      <table class="data">
        <tr><th>L자, 안쪽 모서리 기준</th><th>질량</th><th>(<i>x</i>, <i>y</i>), m</th></tr>
        <tr><td>팔 A, ${f(Ll.A.a1 - Ll.A.a0, 1)} × ${f(Ll.A.b1 - Ll.A.b0, 1)} m</td><td>${f(Ll.pA.m)} kg</td><td>${xy(Ll.pA.c)}</td></tr>
        <tr><td>팔 B, ${f(Ll.B.a1 - Ll.B.a0, 1)} × ${f(Ll.B.b1 - Ll.B.b0, 1)} m</td><td>${f(Ll.pB.m)} kg</td><td>${xy(Ll.pB.c)}</td></tr>
        <tr><td>L자 전체</td><td>${f(Ll.M)} kg</td><td>${xy(Ll.cm)}</td></tr>
      </table>
      <p>그 점은 L자 위가 아니라 빈 공간에 있습니다. 고리나 부메랑처럼 핀 위에서는 균형을 잡을 수 없지만, 줄에 매달면 질량 중심이 매듭 바로 아래에 올 때까지 돕니다.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_\text{full}x_\text{full} - m_\text{plug}x_\text{plug}}{M}`)}</div>
      <p>한 변이 ${f(Ho.s, 1)} m인 정사각형(${f(Ho.mFull)} kg)에서 ${xy(Ho.c)}에 있는 반지름 ${f(Ho.r, 1)} m의 마개(${f(Ho.mPlug)} kg)를 빼내면 ${tex.inline(String.raw`x_\text{cm} = y_\text{cm} = -\frac{${f(Ho.mPlug)}\times ${f(Ho.c[0])}}{${f(Ho.M)}} = ${f(Ho.cm[0], 3)}\ \text{m}`)}이고, 중심에서 구멍의 반대쪽으로 ${f(Math.hypot(...Ho.cm) * 100, 1)} cm 떨어집니다.</p>
      <p class="hintline">클릭하면 L자를 분리하고 마개를 들어냅니다.</p>`,
    cam: { target: [STATIONS.parts + 0.05, 1.22, 0], az: -12, el: 14, dist: 10.2 }, lit: 'parts', scene: 'parts', look: {},
    fig: "물질 바깥",
  },
];

// ---------- click a scene: what it breaks into ----------
const collFacts = c => s => { const r = M.track(c, s[c === S ? 'stick' : c === B ? 'bounce' : 'burst'].t); return [
  ['p₁', `${f(r.p1)} kg·m/s`], ['p₂', `${f(r.p2)} kg·m/s`], ["전체 P", `${f(r.P)} kg·m/s`], ["운동 에너지", `${f(r.K)} J`], ["질량중심의 속도", `${f(r.P / (c.m1 + c.m2))} m/s`]]; };
export const PLATES = {
  mom: { text: `회색 화살표는 속도입니다. 공의 속도가 4배 깁니다. 수레의 질량이 4배이므로 검은 운동량 화살표는 길이가 같습니다. 운동량은 질량과 속도를 함께 나타냅니다.`,
    facts: () => [["공: 0.5 kg × 4.0 m/s", `${f(M.p(M.BALL.m, M.BALL.v))} kg·m/s`], ["수레: 2.0 kg × 1.0 m/s", `${f(M.p(M.CART.m, M.CART.v))} kg·m/s`], ["공의 운동 에너지 = p²/2m", `${f(M.ke(M.BALL.m, M.BALL.v))} J`], ["수레의 운동 에너지 = p²/2m", `${f(M.ke(M.CART.m, M.CART.v))} J`]] },
  wall: { text: `충돌 전(오른쪽)과 후(왼쪽)의 운동량입니다. 변화량 Δp = p<sub>after</sub> − p<sub>before</sub>는 어느 쪽보다 두 배 길고 벽에서 멀어지는 방향, 즉 벽이 미는 방향과 같습니다. 이 변화량이 충격량입니다.`,
    facts: s => { const w = M.wall(s.wall.t); return [["충돌 전 p", `+${f(Wl.m * Wl.v)} kg·m/s`], ["충돌 후 p", `−${f(Wl.m * Wl.v)} kg·m/s`], ["Δp = J", `−${f(Wl.J)} N·s`], ["접촉 시간", `${f(Wl.tau)} s`], ["현재 힘", `${f(Math.abs(w.F), 1)} N`]]; } },
  eggs: { text: `회색 화살표는 두 충격량입니다. 두 달걀이 잃는 운동량이 같으므로 같습니다. 다른 것은 걸리는 시간이며, 따라서 힘의 크기가 달라집니다.`,
    facts: () => [["각각의 충격량", `${f(Eg.J, 3)} N·s`], ["베개: J / Δt", `${f(Eg.tauSoft)} s 동안 ${f(Eg.J / Eg.tauSoft)} N`], ["바닥: J / Δt", `${f(Eg.tauHard)} s 동안 ${f(Eg.J / Eg.tauHard)} N`], ["힘의 비", `${f(Eg.tauSoft / Eg.tauHard, 1)}×`]] },
  stick: { text: `위에는 충돌 전후의 운동량을 꼬리에서 머리로 이어 놓았습니다. 각 행은 같은 파란색 합이 됩니다. 수레 2의 운동량은 부호가 바뀌기도 하지만, 전체 운동량은 전혀 변하지 않습니다.`, facts: collFacts(S) },
  bounce: { text: `충돌 전: 모든 운동량이 수레 1에 있습니다. 충돌 후: 수레 1의 운동량은 음수이고 수레 2의 운동량은 전체보다 큽니다. 꼬리에서 머리로 이으면 두 행 모두 같은 파란 화살표가 됩니다.`, facts: collFacts(B) },
  burst: { text: `충돌 전: 없음. 충돌 후: 크기가 같고 방향이 반대인 두 화살표가 합해져 0이 됩니다. 전체 운동량은 내내 0이므로 질량 중심은 움직이지 않습니다.`, facts: collFacts(X) },
  pend: { text: `점선은 스윙의 가장 낮은 곳과 가장 높은 곳을 나타내며, 둘 사이의 간격이 Δy입니다. 삼각형에서 cos θ = (L − Δy)/L이므로 Δy = L(1 − cos θ)입니다. 충돌 후 v′를 구하는 다른 방법: 블록이 거친 바닥에서 미끄러져 멈추면 v′ = √(2μ<sub>k</sub>gΔx), 용수철을 누르면 v′ = √(kΔx²/(m+M)), 탁자에서 날아가면 v′ = Δx/√(2Δy/g)입니다.`,
    facts: s => { const q = M.pend(s.pend.t); return [["충돌 후 v′", `${f(Pd.v)} m/s`], ["Δy = v′²/2g", `${f(Pd.dy * 100, 1)} cm`], ["θ 최댓값", `${deg(Pd.theta)}°`], ["현재 각도", `${deg(q.th)}°`], ["현재 KE + Ug", `${f(q.K + q.U)} J`], ["10 g 총알이 2.0 kg에 박힐 때, 같은 θ", `${f(BULLET, 0)} m/s`]]; } },
  crash: { text: `자동차의 운동량은 동쪽, 트럭의 운동량은 북쪽을 향합니다. 꼬리에서 머리로 이어 놓으면 직각삼각형이 되고, 파란 빗변이 전체 운동량이며 잔해는 이를 동쪽에서 북쪽으로 ${C.angle.toFixed(1)}° 방향으로 가져갑니다.`,
    facts: () => [["자동차의 p (동쪽)", `${k(C.px)} kg·m/s`], ["트럭의 p (북쪽)", `${k(C.py)} kg·m/s`], ["전체 P", `${k(C.P)} kg·m/s`], ["v′ = P/(m₁+m₂)", `${f(C.v)} m/s`], ['direction', `동쪽에서 북쪽으로 ${C.angle.toFixed(1)}°`], ['KE', `${k(C.K0 / 1000)} kJ → ${k(C.K1 / 1000)} kJ`]] },
  shell: { text: `외력인 중력이 모든 조각의 경로를 휘게 하므로 수직 운동량은 계속 변합니다. 폭발은 내부 현상이므로, 그 순간 전체 운동량(파란색)은 전후가 같고 지금은 모두 앞쪽 조각에 있습니다.`,
    facts: s => { const q = M.shell(s.shell.t); return [["질량중심의 x", `${f(q.cm[0])} m`], ["폭발 전: m·vx", `${f(Sh.m * Sh.vx)} kg·m/s`], ["폭발 후: (m/2)·v₂′", `${f(Sh.m / 2 * Sh.v2)} kg·m/s`], ["떨어지는 위치", `${f(Sh.R / 2)} m와 ${f(1.5 * Sh.R)} m`]]; } },

  rods: { text: `각 조각은 자신의 질량 중심에 그려져 있고 무게 d<i>m</i>·<i>g</i>로 표시됩니다(N당 ${cm(W_SCALE)}). 균일한 막대에서는 열 개의 무게가 같고, 다른 막대에서는 <i>x</i>와 함께 커지므로 오른쪽의 적고 무거운 조각이 왼쪽의 많고 가벼운 조각과 균형을 이룹니다. 칼날을 기준으로 양쪽의 돌림힘은 같습니다.`,
    facts: () => { const sl = M.rodSlices('N'), g = M.G, L = sl.filter(q => q.x < Rd.xN).reduce((a, q) => a + (Rd.xN - q.x) * q.dm * g, 0), Rr = sl.filter(q => q.x >= Rd.xN).reduce((a, q) => a + (q.x - Rd.xN) * q.dm * g, 0);
      return [["균일한 막대: 각 조각", `${f(M.rodSlices('U')[0].dm, 3)} kg`], ["λ₀x/L: 첫 번째와 마지막 조각", `${f(sl[0].dm, 3)} kg, ${f(sl.at(-1).dm, 3)} kg`], ["x_cm, 균일 / λ₀x/L", `${f(Rd.xU)} m / ${f(Rd.xN)} m`], ["왼쪽 조각들의 토크", `${f(L, 3)} N·m`], ["오른쪽 조각들의 토크", `${f(Rr, 3)} N·m`]]; } },
  plates: { text: `각각 여덟 개의 띠이며, 모두 자신의 질량 중심에 무게와 함께 그려져 있습니다(N당 ${cm(W_PLATE)}). 밑변이나 지름 근처의 넓은 띠가 가장 무거워서, 균형점이 먼 꼭짓점보다 그쪽 변에 더 가깝습니다.`,
    facts: () => { const t = M.plateStrips(Tr), c = M.plateStrips(Se); return [["삼각형: M = σbh/2", `${f(Tr.M)} kg`], ["삼각형: 가장 무거운 띠 / 가장 가벼운 띠", `${f(t[0].dm, 3)} / ${f(t.at(-1).dm, 3)} kg`], ["반원: M = σπR²/2", `${f(Se.M)} kg`], ["반원: 가장 무거운 띠 / 가장 가벼운 띠", `${f(c[0].dm, 3)} / ${f(c.at(-1).dm, 3)} kg`], ["직사각형 8개: 삼각형, 반원", `${f(M.stripSum(M.triW, Tr.h, 8), 3)}, ${f(M.stripSum(M.semiW, Se.R, 8), 3)} m`], ["적분 결과: h/3, 4R/3π", `${f(Tr.ucm, 3)}, ${f(Se.ucm, 3)} m`]]; } },
  parts: { text: `분리하면 각 팔은 자신의 중심에 있는 점질량이 됩니다(작은 원). L자의 질량 중심은 두 점을 잇는 선 위에서 더 무거운 팔에 가깝게 놓이며, 팔이 떨어져도 그대로입니다. 마개를 들어내면 마개가 음의 질량이 됩니다. 정사각형의 중심, 마개의 중심, 판의 질량 중심은 한 직선 위에 놓이고, 균형점은 구멍의 반대편에 있습니다.`,
    facts: () => [["팔 A", `${xy(Ll.pA.c)} m에서 ${f(Ll.pA.m)} kg`], ["팔 B", `${xy(Ll.pB.c)} m에서 ${f(Ll.pB.m)} kg`], ["L자 모양", `${xy(Ll.cm)} m에서 ${f(Ll.M)} kg`], ["완전한 정사각형 − 빠진 조각", `${f(Ho.mFull)} − ${f(Ho.mPlug)} = ${f(Ho.M)} kg`], ["구멍 뚫린 판의 x_cm, y_cm", `${f(Ho.cm[0], 3)}, ${f(Ho.cm[1], 3)} m`]] },
};

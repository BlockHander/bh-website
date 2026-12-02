// Chapter 7, page by page (after the AP Physics 1 organizer, Unit 8, with the AP Physics C additions). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, V_SCALE, A_SCALE, F_LIGHT, F_HEAVY, F_SHAPES, RACE_V, F_PAX, F_WRENCH, F_SLIP, P_SCALE, LP_SCALE } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const dg = r => (r * 180 / Math.PI).toFixed(1);
const cm = s => `${(s * 100).toFixed(s * 100 < 1 ? 1 : 0)} cm`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
const sx = (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, zero = false }) {
  const X = x => sx(x, x0, x1), Y = y => sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${X(s.tag[0]) + 4}" y="${Y(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${X(x)}" cy="${Y(y)}" r="3.5"/><text class="ax" x="${X(x) + dx}" y="${Y(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${Y(0)}" y2="${Y(0)}"/>` : ''}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${Y(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${Y(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
export const CH = { sx, sy };
const curvePts = (fn, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// race: where the energy goes, a stacked bar per racer
function energyBars() {
  const bw = W - 150 - P.r, rowH = 30, top = 22, mgh = M.RACE.m * M.G * M.RACE.h;
  const rows = M.RACE.list.map((o, i) => {
    const kt = 1 / (1 + o.f), y = top + i * rowH;
    return `<text class="ax" x="${140}" y="${y + 14}" text-anchor="end">${o.name}</text>
      <rect class="bar" x="150" y="${y}" width="${(bw * kt).toFixed(1)}" height="18"/>
      <rect x="${(150 + bw * kt).toFixed(1)}" y="${y}" width="${(bw * (1 - kt)).toFixed(1)}" height="18" fill="${COLOR.mid}"/>
      <text class="ax" x="${155}" y="${y + 13}">${Math.round(kt * 100)}%</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${top + 4 * rowH + 22}" role="img" aria-label="각 경주 물체의 운동 에너지 중 병진 운동과 회전 운동의 비율">
    <text class="lab" x="150" y="14">바닥에서 mgh = ${f(mgh)} J →</text>${rows}
    <rect class="bar" x="150" y="${top + 4 * rowH + 4}" width="12" height="10"/><text class="ax" x="168" y="${top + 4 * rowH + 13}">½mv² (앞으로 나아감)</text>
    <rect x="290" y="${top + 4 * rowH + 4}" width="12" height="10" fill="${COLOR.mid}"/><text class="ax" x="308" y="${top + 4 * rowH + 13}">½Iω² (회전함)</text>
  </svg>`;
}

const at = (k, dy = 0.5) => [STATIONS[k], dy, 0];
const R0 = M.ROD, PX = M.PAX.list, WR = M.WRENCH, B = M.BOWL, IM = M.IMP.list, HT = M.HIT;
const D = M.DOOR.cases, [ring, discS, sphere] = M.SHAPES.list, sk0 = M.skater(0.2), sk1 = M.skater(4);

export const PAGES = [
  {
    kicker: "7장", title: "회전", sub: "운동의 언어로 본 회전",
    body: `
      <p class="lede">회전하는 바퀴 위의 모든 점은 같은 시간 동안 같은 <b>각</b> θ(라디안)만큼 돕니다. 그래서 바퀴 전체를 각으로 나타냅니다: ${tex.inline(String.raw`\omega = \frac{\Delta\theta}{\Delta t}`)}은 rad/s, ${tex.inline(String.raw`\alpha = \frac{\Delta\omega}{\Delta t}`)}은 rad/s²입니다.</p>
      <p>반시계 방향이 양(+)입니다. 이 바퀴는 ${f(M.WHEEL.alpha, 1)} rad/s²로 빨라지다가 같은 크기로 제동합니다. 빨라질 때 ω와 α는 <b>부호가 같고</b>, 느려질 때는 <b>부호가 반대</b>입니다. 운동학 공식은 x → θ, v → ω, a → α로 바꾸면 그대로 쓸 수 있습니다:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\omega = \omega_0 + \alpha t`)}</td><td>Δθ 없음</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta\theta = \omega_0 t + \tfrac12\alpha t^2`)}</td><td>ω 없음</td></tr>
        <tr><td>${tex.inline(String.raw`\omega^2 = \omega_0^2 + 2\alpha\Delta\theta`)}</td><td>t 없음</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 4.8, y0: 0, y1: 4, xlabel: "시간 (s)", ylabel: "ω (rad/s)", cursors: ['wheelW'], label: "시간에 따른 각속도: 증가 후 감소",
        series: [{ pts: curvePts(t => M.wheel(t).w, 0, M.WHEEL.run, 48), tag: [0.5, 1.6, "α > 0"] }, { cls: 'trend', pts: [], tag: [3.5, 2.4, "α < 0"] }] })}</div>
      <p class="hintline">바퀴를 클릭하면 회전한 각을 볼 수 있습니다.</p>`,
    cam: { target: [STATIONS.wheel, 1.15, 0], az: -14, el: 6, dist: 7.2 }, lit: 'wheel', scene: 'wheel', look: {},
    fig: "빨라지다가 제동이 걸리는 바퀴",
  },
  {
    kicker: '7.1', title: "두 명의 탑승자", sub: "v = rω",
    body: `
      <p class="lede">회전목마에서는 두 사람이 같은 ω를 가집니다. 가장자리에 있는 사람은 같은 시간에 더 큰 원을 돌므로 더 빠릅니다. 반지름이 두 배이면 속력도 두 배입니다.</p>
      <table class="data">
        <tr><th></th><th>직선</th><th>각</th><th>관계</th></tr>
        <tr><td>변위</td><td>Δx</td><td>Δθ</td><td>${tex.inline(String.raw`s = r\Delta\theta`)}</td></tr>
        <tr><td>속도</td><td>v</td><td>ω</td><td>${tex.inline(String.raw`v = r\omega`)}</td></tr>
        <tr><td>가속도</td><td>a<sub>t</sub></td><td>α</td><td>${tex.inline(String.raw`a_t = r\alpha`)}</td></tr>
      </table>
      <p>또한 각 사람에게는 방향 변화 때문에 중심을 향하는 구심 가속도 a<sub>c</sub> = rω²가 있습니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 2.5, xlabel: "시간 (s)", ylabel: "속력 v (m/s)", cursors: ['disc1', 'disc2'], label: "시간에 따른 두 탑승자의 속력",
        series: [{ pts: curvePts(t => M.DISC.r2 * M.disc(t).w, 0, M.DISC.run, 50), tag: [3.3, 1.75, `r = ${M.DISC.r2} m`] }, { pts: curvePts(t => M.DISC.r1 * M.disc(t).w, 0, M.DISC.run, 50), tag: [3.75, 0.12, `r = ${M.DISC.r1} m`] }] })}</div>
      <p class="hintline">클릭하면 각 사람의 가속도를 성분으로 나눕니다. v: m/s당 ${cm(V_SCALE)}, a: m/s²당 ${cm(A_SCALE)}.</p>`,
    cam: { target: [STATIONS.disc, 0.7, 0], az: -10, el: 42, dist: 10.5 }, lit: 'disc', scene: 'disc', look: {},
    fig: "두 탑승자, 같은 ω",
  },
  {
    kicker: '7.2', title: "돌림힘", sub: "물체를 회전시키는 것",
    body: `
      <p class="lede">힘이 경첩에서 먼 곳에 작용하고 경첩을 향해 곧바로 밀지 않을 때만 문이 돌아갑니다. 이 회전 효과가 <b>돌림힘</b>이며 단위는 N·m입니다:</p>
      <div class="eq">${tex(String.raw`\tau = rF\sin\phi = F \times \text{lever arm}`)}</div>
      <p>r은 경첩에서 힘이 작용하는 점까지의 거리이고, φ는 r과 F 사이의 각입니다. 문에 수직인 성분 F sin φ만 문을 돌립니다.</p>
      <table class="data">
        <tr><th>같은 ${f(M.DOOR.F, 0)} N의 힘</th><th>τ (N·m)</th></tr>
        ${D.map(c => `<tr><td>${c.name}</td><td>${f(c.tau)}</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 180, y0: 0, y1: 10, xlabel: "r와 F 사이의 각 φ (°)", ylabel: "τ (N·m)", label: "두 거리에서 힘의 각도에 따른 돌림힘",
        series: [{ pts: curvePts(p => M.torque(0.85, M.DOOR.F, p), 0, 180), tag: [122, 7.6, "r = 0.85 m"] }, { pts: curvePts(p => M.torque(0.425, M.DOOR.F, p), 0, 180), tag: [118, 1.4, "r = 0.425 m"] }],
        marks: [[90, D[0].tau, '', 0, 0], [90, D[1].tau, '', 0, 0], [30, D[2].tau, '30°', -26, -6]] })}</div>
      <p class="hintline">문을 클릭하면 각각의 팔 길이를 그립니다. 화살표는 N당 ${cm(F_LIGHT)}.</p>`,
    cam: { target: [STATIONS.doors + 0.05, 0.6, -0.4], az: -14, el: 48, dist: 14.5 }, lit: 'doors', scene: 'doors', look: {},
    fig: "같은 힘, 세 가지 돌림힘",
  },
  {
    kicker: '7.3', title: "평형", sub: "힘이 없으면 회전도 없다",
    body: `
      <p class="lede">널빤지 다리와 그 위로 천천히 밀어 옮기는 ${M.PLANK.m} kg의 상자입니다. 정지해 있으려면 Σ<i>F</i> = 0 <i>이고</i> Στ = 0이어야 합니다.</p>
      <p>미지수가 가장 많은 점, 즉 <i>F</i><sub>A</sub>의 팔 길이가 0인 받침 A를 기준으로 돌림힘을 잡습니다. 반시계 방향 +, 시계 방향 −:</p>
      <div class="eq">${tex(String.raw`L \cdot F_B - \frac{L}{2} \cdot Mg - x \cdot mg = 0`)}</div>
      <p>그러면 Σ<i>F</i> = 0에서 <i>F</i><sub>A</sub> = (M + m)g − <i>F</i><sub>B</sub>입니다. 상자가 받침에 가까울수록 그 받침이 더 많이 떠받칩니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 4, y0: 0, y1: 400, xlabel: "A에서 상자까지의 위치 x (m)", ylabel: "지지력 (N)", cursors: ['plankA', 'plankB'], label: "상자 위치에 따른 지지력",
        series: [{ pts: curvePts(x => M.plank(x).FA, 0, 4, 4), tag: [3.55, M.plank(3.55).FA + 4, "F<tspan baseline-shift=\"sub\" font-size=\"8\">A</tspan>"] }, { pts: curvePts(x => M.plank(x).FB, 0, 4, 4), tag: [3.55, M.plank(3.55).FB - 60, "F<tspan baseline-shift=\"sub\" font-size=\"8\">B</tspan>"] }] })}</div>
      <p class="hintline">널빤지를 클릭하면 A에 대한 돌림힘을 볼 수 있습니다. 화살표는 N당 ${cm(F_HEAVY)}.</p>`,
    cam: { target: [STATIONS.plank, 1.3, 0], az: -14, el: 10, dist: 13 }, lit: 'plank', scene: 'plank', look: {},
    fig: `${M.PLANK.M} kg 널빤지, ${M.PLANK.m} kg 상자`,
  },
  {
    kicker: '7.4', title: "사다리", sub: "얼마나 낮게 기댈 수 있을까?",
    body: `
      <p class="lede">거친 바닥 위에서 매끄러운 벽에 기댄 ${M.LADDER.m} kg의 사다리입니다. 벽은 수직으로만 밀 수 있습니다.</p>
      <p>힘: <i>F</i><sub>N</sub> = mg, <i>f</i><sub>s</sub> = <i>F</i><sub>w</sub>. 두 힘이 사라지는 발 O를 기준으로 돌림힘을 잡으면:</p>
      <div class="eq">${tex(String.raw`(L\sin\theta) \cdot F_w = \left(\tfrac12 L\cos\theta\right) \cdot mg`)}</div>
      <p>사다리가 낮을수록 발이 필요로 하는 마찰력은 커집니다. 마찰력은 최대 μ<sub>s</sub>mg이므로 ${tex.inline(String.raw`\tan\theta_\text{min} = \frac{1}{2\mu_s}`)} 아래에서 미끄러집니다: μ<sub>s</sub> = ${f(M.LADDER.muS)}일 때 ${dg(M.LADDER.thMin)}°이며, 질량이나 길이와는 상관없습니다.</p>
      <div class="charts">${chart({ x0: 40, x1: 85, y0: 0, y1: 120, xlabel: "사다리 각도 θ (°)", ylabel: "필요한 마찰력 (N)", cursors: ['ladder'], label: "사다리 각도에 따른 필요한 마찰력",
        series: [{ pts: curvePts(d => Math.min(M.ladder(d * Math.PI / 180).f, 120), 41.2, 85) }, { cls: 'trend', pts: [[40, M.LADDER.muS * M.LADDER.W], [85, M.LADDER.muS * M.LADDER.W]], tag: [64, M.LADDER.muS * M.LADDER.W + 4, "마찰이 줄 수 있는 최대 힘"] }],
        marks: [[dg(M.LADDER.thMin), M.LADDER.muS * M.LADDER.W, `θ<tspan baseline-shift="sub" font-size="8">min</tspan> = ${dg(M.LADDER.thMin)}°`, -62, 22]] })}</div>
      <p class="hintline">사다리를 클릭하면 O에 대한 팔 길이를 볼 수 있습니다. 화살표는 N당 ${cm(F_HEAVY)}.</p>`,
    cam: { target: [STATIONS.ladder + 0.15, 1.45, 0], az: -18, el: 8, dist: 11.5 }, lit: 'ladder', scene: 'ladder', look: {},
    fig: "거친 바닥 위의 사다리",
  },
  {
    kicker: '7.5', title: "관성 모멘트", sub: "Στ = Iα",
    body: `
      <p class="lede">회전에 대한 뉴턴의 제2법칙은 Στ = Iα입니다. <b>관성 모멘트</b> ${tex.inline(String.raw`I = \sum mr^2`)}는 질량의 역할을 하며, 축에서 먼 질량일수록 크게 기여합니다.</p>
      <p>각 도형의 질량은 ${f(M.SHAPES.M, 1)} kg, 반지름은 ${f(M.SHAPES.R, 1)} m이고, 가장자리에 감긴 줄을 같은 ${f(M.SHAPES.F, 1)} N의 힘으로 당깁니다: τ = ${f(M.SHAPES.tau)} N·m.</p>
      <table class="data">
        <tr><th></th><th>${tex.inline(String.raw`I = fMR^2`)}</th><th>${tex.inline(String.raw`\alpha = \tau/I`)}</th></tr>
        ${M.SHAPES.list.map(s => `<tr><td>${s.key}</td><td>${tex.inline(String.raw`${{ '½': String.raw`\tfrac12`, '⅖': String.raw`\tfrac25` }[s.frac] ?? ''}MR^2`)}</td><td>${f(s.alpha)} rad/s²</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 8, xlabel: "시간 (s)", ylabel: "ω (rad/s)", cursors: ['sh0', 'sh1', 'sh2'], label: "고리, 원판, 구의 각속도",
        series: M.SHAPES.list.map(s => ({ pts: [[0, 0], [2.4, s.alpha * 2.4]], tag: [1.75, s.alpha * 1.75 + (s.key === 'sphere' ? 0.5 : s.key === 'disc' ? -0.3 : 0), s.key] })) })}</div>
      <p class="hintline">도형을 클릭하면 원판을 여러 고리로 자릅니다. 화살표는 N당 ${cm(F_SHAPES)}.</p>`,
    cam: { target: [STATIONS.inertia, 1.15, 0], az: -10, el: 22, dist: 10.2 }, lit: 'inertia', scene: 'inertia', look: {},
    fig: "같은 돌림힘, 세 가지 모양",
  },
  {
    kicker: "7.6 · AP Physics C", title: "I 더하기", sub: "I = ∫ r² dm",
    body: `
      <p class="lede">물체를 작은 조각 dm으로 나누고 모든 조각에 대해 r² dm을 더합니다: ${tex.inline(String.raw`I = \int r^2\,dm`)}. 그 값은 축의 위치에 따라 달라집니다.</p>
      <p>균일한 막대(${f(R0.M, 1)} kg, ${f(R0.L, 1)} m)는 ${tex.inline(String.raw`\lambda = \frac{M}{L}`)}이므로, 조각 dx의 질량은 dm = λ dx입니다. 원판은 얇은 고리들로 이루어져 있고, 각 고리의 질량은 dm = σ·2πr dr입니다(${tex.inline(String.raw`\sigma = \frac{M}{\pi R^2}`)}):</p>
      <table class="data">
        <tr><td>막대, 축이 중심</td><td>${tex.inline(String.raw`\int_{-L/2}^{L/2} \lambda x^2\,dx`)}</td><td>${tex.inline(String.raw`\tfrac{1}{12}ML^2`)}</td></tr>
        <tr><td>막대, 축이 끝</td><td>${tex.inline(String.raw`\int_0^L \lambda x^2\,dx`)}</td><td>${tex.inline(String.raw`\tfrac13 ML^2`)}</td></tr>
        <tr><td>원판, 축이 중심</td><td>${tex.inline(String.raw`\int_0^R r^2 \cdot \sigma 2\pi r\,dr`)}</td><td>${tex.inline(String.raw`\tfrac12 MR^2`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 1.8, xlabel: "축으로부터의 거리 r (m)", ylabel: "dI/dr = λr² (kg·m)", cursors: ['integE', 'integC'], label: "축으로부터의 거리에 따른, 막대 1 m당 I에 대한 기여",
        series: [{ cls: 'bar', pts: [[0, 0], ...curvePts(r => R0.lam * r * r, 0, 1.2, 40), [1.2, 0]] }, { pts: curvePts(r => R0.lam * r * r, 0, 1.2, 40), tag: [0.25, 1.0, `끝: 넓이 0→L = ${f(R0.Iend, 2)}`] }, { cls: 'trend', pts: [[0.6, 0], [0.6, 1.8]], tag: [0.62, 0.15, `중심: 2 × (0→L/2) = ${f(R0.Icm, 2)}`] }] })}</div>
      <p class="hintline">클릭하면 조각과 고리를 떼어 놓고, 그 합을 적분값과 비교할 수 있습니다.</p>`,
    cam: { target: [STATIONS.integ - 0.3, 1.0, 0], az: -10, el: 22, dist: 14.5 }, lit: 'integ', scene: 'integ', look: {},
    fig: "조각과 고리",
  },
  {
    kicker: "7.7 · AP Physics C", title: "평행축 정리", sub: "I = I<sub>cm</sub> + Md²",
    body: `
      <p class="lede">축을 질량 중심에서 거리 d만큼 옮기면 I는 Md²만큼 커집니다:</p>
      <div class="eq">${tex(String.raw`I = I_\text{cm} + Md^2`)}</div>
      <p>끝을 고정하면 ${tex.inline(String.raw`d = \frac{L}{2}`)}: ${tex.inline(String.raw`\tfrac{1}{12}ML^2 + M(L/2)^2 = \tfrac13 ML^2`)} (경첩에 달린 문: ⅓MW²). 따라서 같은 τ = ${f(M.PAX.tau)} N·m로는 4배 더 느리게 회전하기 시작합니다.</p>
      <table class="data">
        <tr><th>고정한 곳</th><th>I<sub>cm</sub></th><th>${tex.inline(String.raw`Md^2`)}</th><th>I</th><th>${tex.inline(String.raw`\alpha = \tau/I`)}</th></tr>
        ${PX.map(p => `<tr><td>${p.key}</td><td>${f(R0.Icm)}</td><td>${f(R0.M * p.d * p.d)}</td><td>${f(p.I)}</td><td>${f(p.alpha)}</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 4.5, xlabel: "시간 (s)", ylabel: "ω (rad/s)", cursors: ['pax0', 'pax1'], label: "두 막대의 시간에 따른 각속도",
        series: PX.map((p, i) => ({ pts: [[0, 0], [2.4, p.alpha * 2.4]], tag: i ? [1.25, p.alpha * 1.25 + 0.15, "끝을 고정함"] : [0.75, 2.2, "중심에서"] })) })}</div>
      <p class="hintline">막대를 클릭하면 거리 d를 볼 수 있습니다. 화살표는 N당 ${cm(F_PAX)}.</p>`,
    cam: { target: [STATIONS.parallel - 0.45, 0.8, 0.15], az: -10, el: 55, dist: 11 }, lit: 'parallel', scene: 'parallel', look: {},
    fig: "같은 힘, 두 가지 축",
  },
  {
    kicker: '7.8', title: "일과 일률", sub: "W = τΔθ, P = τω",
    body: `
      <p class="lede">길이 ${f(WR.r, 2)} m의 렌치를 ${f(WR.F, 0)} N의 힘으로 밀면 너트가 돌아갑니다. 손은 호 s = rΔθ를 따라 움직이므로, 손이 하는 일은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`W = F \cdot s = F \cdot r\Delta\theta = \tau\Delta\theta`)}</div>
      <p>이것은 W = Fd에 해당하는 회전 운동의 식입니다. 일을 하는 비율이 일률이며, P = Fv에 해당합니다.</p>
      <div class="eq">${tex(String.raw`P = \tau\omega`)}</div>
      <p>여기서 τ = ${f(WR.tau, 0)} N·m이고 일정한 ${f(WR.w, 1)} rad/s로 돌면 P = ${f(WR.P, 0)} W이고, 120° 한 번 돌릴 때 ${f(M.wrench(9).W, 1)} J이 필요합니다. 나사산의 마찰이 ω를 일정하게 유지하므로, 이 일은 회전 운동 에너지가 아니라 열이 됩니다. 마찰이 없다면 ½Iω²이 됩니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 2.2, y0: 0, y1: 45, xlabel: "회전한 각 Δθ (rad)", ylabel: "일 W (J)", cursors: ['wrench'], label: "회전각에 따른 일: 기울기가 τ인 직선",
        series: [{ pts: [[0, 0], [WR.stroke, WR.tau * WR.stroke]], tag: [0.95, WR.tau * 0.95 + 2, `기울기 = τ = ${f(WR.tau, 0)} N·m`] }],
        marks: [[WR.stroke, WR.tau * WR.stroke, '120°', -36, 4]] })}</div>
      <p class="hintline">렌치를 클릭하면 반지름과 호를 볼 수 있습니다. 화살표: 1 N당 ${cm(F_WRENCH)}.</p>`,
    cam: { target: [STATIONS.wrench + 0.08, 0.15, 0.12], az: -14, el: 48, dist: 3.6 }, lit: 'wrench', scene: 'wrench', look: {},
    fig: "너트를 조이는 렌치",
  },
  {
    kicker: '7.9', title: "구름 운동", sub: "경사면 내려가기 경주",
    body: `
      <p class="lede">구, 원판, 고리가 정지 상태에서 경사각 ${dg(M.RACE.theta)}°인 경사면을 굴러 내려가고, 그 옆에서 상자가 얼음 위를 미끄러집니다. 구르는 물체는 에너지의 일부를 회전에 써야 합니다.</p>
      <div class="eq">${tex(String.raw`mgh = \tfrac12 mv^2 + \tfrac12 I\omega^2`)}</div>
      <p>I = fmR²이고 ${tex.inline(String.raw`\omega = \frac{v}{R}`)}이므로 ${tex.inline(String.raw`v^2 = \frac{2gh}{1 + f}`)}입니다. 질량과 반지름은 약분됩니다. 형태 계수 f가 작을수록 더 빠릅니다. 상자가 가장 먼저 도착하고, 그다음 구, 원판, 고리 순입니다. 언덕을 굴러 <i>올라갈</i> 때는 회전 에너지 덕분에 더 높이 올라갑니다.</p>
      <div class="charts">${energyBars()}</div>
      <p class="hintline">경주하는 물체를 클릭하면 구르는 원판의 운동을 볼 수 있습니다. 화살표: 1 m/s당 ${cm(RACE_V)}.</p>`,
    cam: { target: [STATIONS.race + 0.15, 0.6, 0], az: -14, el: 36, dist: 12.5 }, lit: 'race', scene: 'race', look: {},
    fig: "상자, 구, 원판, 고리",
  },
  {
    kicker: "7.10 · AP Physics C", title: "미끄럼에서 구름으로", sub: "볼링공",
    body: `
      <p class="lede">볼링공이 회전 없이 ${f(B.v0, 1)} m/s로 손을 떠납니다. 공의 아랫부분이 미끄러지므로 운동 마찰력 μ<sub>k</sub>mg가 뒤쪽으로 작용합니다. 이 힘은 공을 느리게 하고, R 지점에 작용하여 공을 회전시킵니다.</p>
      <table class="data cols">
        <tr><th>이동: ${tex.inline(String.raw`\Sigma F = ma`)}</th><th>회전: ${tex.inline(String.raw`\Sigma\tau = I\alpha,\ I = \tfrac25 mR^2`)}</th></tr>
        <tr><td>${tex.inline(String.raw`v = v_0 - \mu_k g t`)}</td><td>${tex.inline(String.raw`\omega = \frac{5\mu_k g}{2R}\,t`)}</td></tr>
      </table>
      <p>v = Rω가 되면 굴러가기 시작합니다.</p>
      <div class="eq">${tex(String.raw`t^* = \frac{2v_0}{7\mu_k g}, \quad v = \tfrac57 v_0`)}</div>
      <p>μ<sub>k</sub> = ${f(B.muK, 1)}일 때 t* = ${f(B.tStar)} s, ${f(B.xStar)} m이고, 이후 공은 ${f(B.vf)} m/s로 굴러갑니다. ${f(0.5 * B.m * B.v0 ** 2 - M.bowl(9).K, 1)} J이 열로 바뀌었습니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.1, y0: 0, y1: 2.6, xlabel: "시간 (s)", ylabel: "속력 (m/s)", cursors: ['slipV', 'slipW'], label: "시간에 따른 공의 속력 v와 테두리 속력 Rω, t*에서 만남",
        series: [{ pts: curvePts(t => M.bowl(t).v, 0, 1.1, 50), tag: [0.22, 2.0, 'v'] }, { pts: curvePts(t => B.R * M.bowl(t).w, 0, 1.1, 50), tag: [0.24, 0.15, "Rω"] }],
        marks: [[B.tStar, B.vf, 't*', 4, 18]] })}</div>
      <p class="hintline">공을 클릭하면 아랫부분이 얼마나 빨리 미끄러지는지 볼 수 있습니다. v: 1 m/s당 ${cm(RACE_V)}, f: 1 N당 ${cm(F_SLIP)}.</p>`,
    cam: { target: [STATIONS.slip, 0.15, 0], az: -8, el: 18, dist: 7.2 }, lit: 'slip', scene: 'slip', look: {},
    fig: "미끄러지며 발사",
  },
  {
    kicker: '7.11', title: "우물", sub: "힘과 토크를 함께",
    body: `
      <p class="lede">${f(M.WELL.m, 1)} kg의 양동이가 ${f(M.WELL.M, 1)} kg의 속이 찬 원통형 드럼에 감긴 줄에 매달려 있습니다. 놓으면 양동이는 떨어지고 드럼은 회전하기 시작합니다.</p>
      <table class="data cols">
        <tr><th>양동이: ${tex.inline(String.raw`\Sigma F = ma`)}</th><th>드럼: ${tex.inline(String.raw`\Sigma\tau = I\alpha,\ a = r\alpha`)}</th></tr>
        <tr><td>${tex.inline(String.raw`mg - T = ma`)}</td><td>${tex.inline(String.raw`rT = \tfrac12 Mr^2 \cdot \frac{a}{r}`)}, 따라서 ${tex.inline(String.raw`T = \tfrac12 Ma`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`a = \frac{mg}{m + \tfrac12 M} = ${f(M.WELL.a)}\ \text{m/s}^2`)}</div>
      <p>T = ${f(M.WELL.T)} N으로, 무게보다 작습니다. 드럼이 무거울수록 더 느리게 떨어집니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 8, xlabel: "시간 (s)", ylabel: "두레박의 속력 (m/s)", cursors: ['well'], label: "시간에 따른 양동이의 속력, 자유 낙하와 비교",
        series: [{ pts: [[0, 0], [M.WELL.run, M.WELL.a * M.WELL.run]], tag: [0.78, M.WELL.a * 0.78 - 1.6, "도르래 통 위"] }, { cls: 'trend', pts: [[0, 0], [0.64, M.G * 0.64]], tag: [0.5, M.G * 0.5 + 0.6, "자유 낙하"] }] })}</div>
      <p class="hintline">우물을 클릭하면 자유 낙하와 비교할 수 있습니다. 화살표: 1 N당 ${cm(F_LIGHT)}.</p>`,
    cam: { target: [STATIONS.well + 0.25, 2.05, 0], az: 22, el: 8, dist: 14 }, lit: 'well', scene: 'well', look: {},
    fig: "두레박과 감기는 통",
  },
  {
    kicker: '7.12', title: "각충격량", sub: "τΔt = ΔL",
    body: `
      <p class="lede">회전하는 물체는 <b>각운동량</b> L = Iω를 가집니다. 힘이 p를 변화시키듯 토크가 이를 변화시킵니다.</p>
      <div class="eq">${tex(String.raw`\Sigma\tau = \frac{\Delta L}{\Delta t}, \quad \text{so} \quad \tau\Delta t = \Delta L`)}</div>
      <p>τΔt는 <b>각충격량</b>으로, τ–t 그래프의 아래 넓이입니다. 똑같은 두 회전목마(I = ½MR² = ${f(M.IMP.I, 0)} kg·m²)의 가장자리를 각각 밀어 줍니다. A는 세고 짧게, B는 약하고 길게 밉니다. 넓이가 같으므로 둘의 최종 L이 같고 ω = ${f(IM[0].wf)} rad/s로도 같습니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 3, y0: 0, y1: 300, xlabel: "시간 (s)", ylabel: "토크 τ (N·m)", cursors: ['impT0', 'impT1'], label: "두 번 민 힘의 시간에 따른 토크: 넓이가 같음",
        series: [{ cls: 'bar', pts: [[0, 0], [0, IM[1].tau], [IM[1].dt, IM[1].tau], [IM[1].dt, 0]], tag: [1.55, IM[1].tau - 30, `B: ${IM[1].tau} × ${IM[1].dt} = ${IM[1].J}`] }, { pts: [[0, 0], [0, IM[0].tau], [IM[0].dt, IM[0].tau], [IM[0].dt, 0], [3, 0]], tag: [0.65, IM[0].tau - 50, `A: ${IM[0].tau} × ${IM[0].dt} = ${IM[0].J}`] }] })}</div>
      <p class="hintline">회전목마를 클릭하면 팔 길이를 볼 수 있습니다. 화살표: 1 N당 ${cm(F_HEAVY)}.</p>`,
    cam: { target: [STATIONS.impulse, 0.5, 0.2], az: -10, el: 36, dist: 16.5 }, lit: 'impulse', scene: 'impulse', look: {},
    fig: "세게 짧게, 약하게 길게",
  },
  {
    kicker: '7.13', title: "회전", sub: "각운동량, L = Iω",
    body: `
      <p class="lede">외부 토크가 없으면 <b>각운동량</b> L = Iω는 변하지 않습니다. I<sub>0</sub>ω<sub>0</sub> = I<sub>f</sub>ω<sub>f</sub>.</p>
      <p>스케이터가 ${f(M.SKATE.m, 1)} kg짜리 추를 양팔로 벌려 든 채 회전하다가 머리 위로 올립니다. 얼음이 주는 토크는 거의 없습니다. 질량을 안쪽으로 당기면 I가 줄어들어 ω가 커집니다. L은 일정하지만 K<sub>r</sub>은 증가합니다. 팔이 일을 하기 때문입니다.</p>
      <table class="data">
        <tr><th></th><th>팔 벌림</th><th>팔 올림</th></tr>
        <tr><td>I (kg·m²)</td><td>${f(sk0.I)}</td><td>${f(sk1.I)}</td></tr>
        <tr><td>ω (rad/s)</td><td>${f(sk0.w)}</td><td>${f(sk1.w)}</td></tr>
        <tr><td>${tex.inline(String.raw`L = I\omega`)}</td><td>${f(sk0.L)}</td><td>${f(sk1.L)}</td></tr>
        <tr><td>${tex.inline(String.raw`K_\text{r} = \tfrac12 I\omega^2`)} (J)</td><td>${f(sk0.K)}</td><td>${f(sk1.K)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: +M.SKATE.run.toFixed(1), y0: 0, y1: 5, xlabel: "시간 (s)", ylabel: "ω (rad/s)", cursors: ['skater'], label: "시간에 따른 스케이터의 각속도",
        series: [{ pts: curvePts(t => M.skater(t).w, 0, M.SKATE.run, 120) }] })}</div>
      <p class="hintline">스케이터를 클릭하면 추가 처음 어디에 있었는지 볼 수 있습니다.</p>`,
    cam: { target: [STATIONS.skater, 1.3, 0], az: -16, el: 16, dist: 9.6 }, lit: 'skater', scene: 'skater', look: {},
    fig: "팔을 모으면 회전이 빨라진다",
  },
  {
    kicker: "7.14 · AP Physics C", title: "입자의 L", sub: "L = r × p",
    body: `
      <p class="lede">직선으로 미끄러지는 공은 점 O에 대해 각운동량을 가집니다.</p>
      <div class="eq">${tex(String.raw`\vec{L} = \vec{r} \times \vec{p}, \quad |\vec{L}| = mvr\sin\phi = mvr_\perp`)}</div>
      <p>r<sub>⊥</sub> = d는 O에서 운동선까지의 거리입니다. 공이 미끄러지는 동안 r과 φ는 변하지만 r sin φ는 d로 일정합니다. 따라서 직선을 따라 <b>L은 일정합니다</b>. 그다음 공이 O에 고정된 ${f(HT.M, 1)} kg의 막대와 충돌합니다. 고정점은 O에 대한 토크가 없으므로 O에 대한 L이 보존됩니다.</p>
      <div class="eq">${tex(String.raw`mv_0 d = -mv_f d + \tfrac13 ML^2\omega`)}</div>
      <p>탄성 충돌이면 ${f(HT.m, 1)} kg의 공은 ${f(-HT.v1)} m/s로 튕겨 나오고, 막대는 ${f(HT.w)} rad/s로 회전합니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 2.1, y0: -0.4, y1: 1.4, zero: true, xlabel: "시간 (s)", ylabel: "O에 대한 L (kg·m²/s)", cursors: ['hitB', 'hitR', 'hitL'], label: "시간에 따른 공, 막대, 전체의 각운동량",
        series: [{ pts: [[0, M.hit(0).Lb], [HT.tHit, M.hit(0).Lb], [HT.tHit, M.hit(9).Lb], [2.1, M.hit(9).Lb]], tag: [1.5, M.hit(9).Lb + 0.01, 'ball'] }, { cls: 'trend', pts: [[0, 0], [HT.tHit, 0], [HT.tHit, HT.I * HT.w], [2.1, HT.I * HT.w]], tag: [1.3, HT.I * HT.w + 0.02, 'rod'] }, { cls: 'curve total', pts: [[0, M.hit(0).L], [2.1, M.hit(0).L]], tag: [0.15, M.hit(0).L - 0.22, 'total'] }] })}</div>
      <p class="hintline">클릭하면 L을 벡터로 그립니다. p: 1 kg·m/s당 ${cm(P_SCALE)}.</p>`,
    cam: { target: [STATIONS.particle - 0.4, 0.15, 0.15], az: -14, el: 52, dist: 8.5 }, lit: 'particle', scene: 'particle', look: {},
    fig: "공, 핀, 막대",
  },
];

// ---------- click a scene: what it breaks into ----------
const turns = th => (th / (2 * Math.PI));
export const PLATES = {
  wheel: { text: `점선은 표시한 바퀴살이 처음 있던 위치이고, 회색 호는 그 뒤로 회전한 각 θ를 라디안으로 나타낸 것입니다. 밸브는 테두리를 따라 호 s = rθ만큼 이동했습니다. 바퀴의 모든 점은 같은 θ만큼 회전하지만, 더 바깥쪽 점일수록 더 멀리 이동합니다. 한 바퀴는 2π rad의 각변위입니다. 밸브가 출발점으로 돌아왔더라도 말입니다(선변위는 0).`,
    facts: s => { const q = M.wheel(s.wheel.t); return [['θ', `${f(q.th)} rad = ${f(turns(q.th))} 바퀴`], ["호의 길이 s = rθ", `${f(M.WHEEL.R * q.th)} m`], ['ω', `${f(q.w)} rad/s`], ['α', `${f(q.a)} rad/s²`], ["테두리 속력 v = rω", `${f(M.WHEEL.R * q.w)} m/s`]]; } },
  disc: { text: `각 탑승자의 가속도는 두 성분으로 나뉩니다. a<sub>t</sub>(경로 방향)는 속력을 변화시킵니다. 놀이기구가 빨라지는 동안에는 앞쪽을, 느려질 때는 뒤쪽을 향합니다. a<sub>c</sub>(중심 방향)는 탑승자를 원을 따라 돌게 하며 ω²에 비례해 커집니다. 빨간 화살표는 이 둘의 합인 ${tex.inline(String.raw`a = r\sqrt{\omega^4 + \alpha^2}`)}입니다. 반지름이 두 배이면 둘 다 두 배가 됩니다.`,
    facts: s => { const q = M.disc(s.disc.t), p1 = M.pointAt(M.DISC.r1, q), p2 = M.pointAt(M.DISC.r2, q); return [["ω, α (공통)", `${f(q.w)} rad/s, ${f(q.a)} rad/s²`], [`r = ${M.DISC.r1} m: v, a<sub>t</sub>, a<sub>c</sub>`, `${f(p1.v)}, ${f(p1.at)}, ${f(p1.ac)}`], [`r = ${M.DISC.r2} m: v, a<sub>t</sub>, a<sub>c</sub>`, `${f(p2.v)}, ${f(p2.at)}, ${f(p2.ac)}`]]; } },
  doors: { text: `각 힘을 <b>작용선</b>(점선)을 따라 연장하세요. <b>모멘트 팔</b> r<sub>⊥</sub>는 경첩에서 그 선까지의 최단 거리이며, 선과 수직으로 만납니다. τ = F·r<sub>⊥</sub>. 오른쪽 문에서는 미는 힘이 문을 돌리는 F<sub>⊥</sub>와, 문을 따라 경첩 쪽으로 밀어 회전에는 아무 기여도 못 하는 F<sub>∥</sub>로 나뉩니다. r를 절반으로 줄이거나 미는 방향을 30°로 기울이면(sin 30° = ½) 토크는 절반이 됩니다.`,
    facts: () => D.map(c => [c.name, `r⊥ = ${f(c.arm, 3)} m → τ = ${f(c.tau)} N·m`]) },
  plank: { text: `A에 대한 토크입니다. 각 힘은 (A로부터의 거리) × (힘)만큼 판자를 돌립니다. 판자의 무게는 가운데인 L/2에, 상자의 무게는 x에, F<sub>B</sub>는 L에 작용합니다. F<sub>A</sub>는 회전축에 작용하므로 토크가 없습니다. 무게들은 시계 방향(−)으로, F<sub>B</sub>는 반시계 방향(+)으로 돌리며, 서로 상쇄됩니다.`,
    facts: s => { const x = M.crateX(s.clock * M.SLOW), q = M.plank(x); return [["F<sub>B</sub>의 τ (+)", `${f(M.PLANK.L)} × ${f(q.FB, 1)} = ${f(M.PLANK.L * q.FB, 0)} N·m`], ["판자의 토크 Mg (−)", `${f(M.PLANK.L / 2)} × ${f(M.PLANK.Wp, 1)} = ${f(M.PLANK.L / 2 * M.PLANK.Wp, 0)} N·m`], ["상자의 토크 mg (−)", `${f(x)} × ${f(M.PLANK.Wc, 1)} = ${f(x * M.PLANK.Wc, 0)} N·m`], ["A에 대한 Στ", "0 N·m"], ["F<sub>A</sub>, F<sub>B</sub>", `${f(q.FA, 1)} N, ${f(q.FB, 1)} N`]]; } },
  ladder: { text: `발 O에 대해 토크를 가지는 힘은 두 가지뿐입니다. 벽이 주는 힘은 수평이므로 옆으로 연장하며, 팔 길이는 꼭대기의 높이 L sin θ입니다. 무게는 수직이므로 아래로 연장하며, 팔 길이는 가운데까지의 수평 거리 ½L cos θ입니다. F<sub>N</sub>과 f<sub>s</sub>는 O에 작용하므로 제외됩니다.`,
    facts: s => { const th = M.ladderAngle(s.clock * M.SLOW), q = M.ladder(th); return [['θ', `${dg(th)}°`], ["F<sub>w</sub> × L sin θ", `${f(q.Fw * M.LADDER.L * Math.sin(th), 1)} N·m`], ["mg × ½L cos θ", `${f(M.LADDER.W * M.LADDER.L / 2 * Math.cos(th), 1)} N·m`], ["필요한 마찰력", `${f(q.f, 1)} N`], ["최대 가능한 μ<sub>s</sub>F<sub>N</sub>", `${f(q.fMax, 1)} N`]]; } },
  inertia: { text: `원판을 너비가 같은 얇은 고리 네 개로 나눕니다. 각 고리는 질량이 거의 한 반지름에 모여 있으므로 I는 약 mr²입니다. 바깥쪽 고리일수록 질량이 더 크<i>고</i> 더 멀리 있어서 영향이 큽니다. 모두 더하면 ½MR²이 되며, 이는 질량 전체가 테두리에 있는 고리의 절반입니다. 속이 찬 구는 질량이 축 가까이에 더 많이 있어 ⅖MR²입니다.`,
    facts: () => M.discAsRings(4).map((r, k) => [`고리 ${k + 1}: ${f(r.r0, 1)}–${f(r.r1, 1)} m, ${f(r.m, 3)} kg`, `I = ${f(r.I, 4)} kg·m²`]).concat([['sum', `${f(M.discAsRings(4).reduce((a, r) => a + r.I, 0), 4)} = ½MR²`]]) },
  race: { text: `미끄러지지 않고 구를 때, 경사면에 닿은 점은 순간적으로 정지해 있습니다. 중심은 v로, 꼭대기는 2v로 움직입니다. 즉 원판 전체가 접촉점을 중심으로 회전하고 있습니다. 그래서 ${tex.inline(String.raw`\omega = \frac{v}{R}`)}입니다. 얼음 위를 미끄러지는 상자는 회전에 쓸 에너지가 없어서 가장 먼저 도착합니다. 에너지 분배는 질량이나 크기와 관계없이 같습니다. 구는 ${tex.inline(String.raw`\frac{1}{1 + \frac25}`)} = 71%를 ½mv²으로 가집니다.`,
    facts: s => M.RACE.list.map(o => { const q = M.race(o, s.race.t), e = M.energy(o, q.v); return [o.name, `½mv² ${f(e.Kt)} J + ½Iω² ${f(e.Kr)} J`]; }) },
  well: { text: `유령처럼 흐리게 보이는 것은 자유 낙하하는 양동이입니다. 돌릴 것이 없다면 g로 떨어질 것입니다. 줄은 드럼의 가장자리, 축에서 거리 r이고 축과 수직인 곳을 당기므로 토크는 rT입니다. 이 토크가 드럼을 회전시켜야 하므로 T는 mg보다 작고, 양동이는 ${f(M.WELL.a)} m/s²로만 떨어집니다. 무거운 도르래에 걸린 두 질량(애트우드 기계)도 같은 방식으로 작동합니다. ${tex.inline(String.raw`a = \frac{(m_1 - m_2)g}{m_1 + m_2 + \frac12 M}`)}.`,
    facts: s => { const q = M.well(s.well.t); return [["두레박이 떨어지는 가속도", `${f(q.y)} m, ${f(q.v)} m/s`], ["자유 낙하라면", `${f(Math.min(0.5 * M.G * s.well.t ** 2, M.WELL.h))} m`], ["토크 rT", `${f(M.WELL.R * M.WELL.T)} N·m`], ["통의 ω", `${f(q.w)} rad/s`]]; } },
  skater: { text: `유령처럼 흐린 구는 팔을 벌렸을 때 추의 위치를 나타냅니다. r = ${f(M.SKATE.rOut)} m로 안쪽으로 옮기면 I에서 2mr²이 줄어 ${f(2 * M.SKATE.m * M.SKATE.rOut ** 2)}에서 ${f(2 * M.SKATE.m * M.SKATE.rIn ** 2, 3)} kg·m²가 됩니다. L = Iω는 변하지 않으므로, ω는 I가 줄어든 비율만큼 커집니다.`,
    facts: s => { const q = M.skater(s.skater.t); return [['r', `${f(q.r)} m`], ['I', `${f(q.I)} kg·m²`], ['ω', `${f(q.w)} rad/s`], ["L = Iω", `${f(q.L, 3)} kg·m²/s`], ["K<sub>r</sub>", `${f(q.K)} J`]]; } },
  integ: { text: `조각들이 미끄러져 갈라지고 고리들이 떠오릅니다. 각 조각의 질량은 dm = λΔx로 같지만 I에 기여하는 몫은 r²dm이므로 먼 조각일수록 더 큽니다. 끝이 고정된 막대에서는 마지막 조각이 첫 조각보다 19배 멀리 있으므로 19² = 361배만큼 기여합니다. 조각들을 더하면 ${tex.inline(String.raw`\sum r^2\Delta m`)}이고, 조각이 얇아질수록 합은 적분값에 가까워집니다. 고리도 같은 방식이지만, 각 고리의 질량이 r에 따라서도 커지므로(dm = σ2πr dr) ${tex.inline(String.raw`I = \int \sigma 2\pi r^3\,dr`)}입니다.`,
    facts: () => [[`조각 ${R0.N}개, 축은 중심`, `Σr²Δm = ${f(M.rodSum(R0.N, 0), 4)} kg·m²`], ["적분 ML²/12", `${f(R0.Icm, 4)} kg·m²`], [`조각 ${R0.N}개, 축은 끝`, `Σr²Δm = ${f(M.rodSum(R0.N, -R0.L / 2), 4)} kg·m²`], ["적분 ML²/3", `${f(R0.Iend, 4)} kg·m²`], ["100개 조각, 중심", `${f(M.rodSum(100, 0), 5)} kg·m²`]] },
  parallel: { text: `점선은 한쪽 끝이 고정된 막대의 질량 중심을 지나고 고정점과 평행한 두 번째 축입니다. 이 축에 대해 막대의 관성 모멘트는 ${tex.inline(String.raw`I_\text{cm} = \frac{ML^2}{12}`)}이며, 다른 막대와 같습니다. 고정점에서 잰 각 조각의 위치는 질량 중심에서의 위치에 ${tex.inline(String.raw`d = \frac{L}{2}`)}을(를) 더한 값입니다. 제곱하여 더하면 교차항은 상쇄되고(질량 중심을 기준으로 하면 조각들이 균형을 이룹니다), I<sub>cm</sub> + Md²이 남습니다. 이 정리는 질량 중심을 지나는 축에서만 성립하며, I는 그 축에서 가장 작습니다.`,
    facts: s => PX.map(p => [`${p.key}에 고정: I<sub>cm</sub> + Md²`, `${f(R0.Icm)} + ${f(R0.M * p.d * p.d)} = ${f(p.I)} kg·m²`]).concat(PX.map(p => [`${p.key}: ω`, `${f(M.paxSpin(p, s.parallel.t).w)} rad/s`])) },
  wrench: { text: `회색 윤곽선은 동작을 시작한 위치입니다. 손이 지나간 경로는 회색 호이며 s = rΔθ입니다. 힘은 항상 이 경로를 따라, 손잡이에 수직으로 작용합니다. 따라서 W = Fs = F·rΔθ = τΔθ이므로, 일은 토크와 각(라디안)의 곱입니다. 렌치가 두 배 길면 같은 τ를 내는 데 필요한 힘은 절반이지만 손은 두 배 멀리 움직이므로 일은 같습니다.`,
    facts: s => { const q = M.wrench(s.wrench.t); return [["Δθ", `${f(q.th)} rad = ${dg(q.th)}°`], ["호 s = rΔθ", `${f(q.s, 3)} m`], ['F·s', `${f(WR.F * q.s, 1)} J`], ['τΔθ', `${f(q.W, 1)} J`], ["P = τω", `${f(q.P, 0)} W`]]; } },
  slip: { text: `공의 맨 아래 지점은 v − Rω의 속력으로 움직입니다(회색, 바닥에서). 이 값이 0이 아닌 동안 공은 미끄러지고 운동 마찰력이 이 운동과 반대로 작용합니다. v는 줄고 Rω는 늘어(위쪽 회색 화살표) 둘이 같아지면 맨 아래 지점이 정지하고, 마찰이 사라져 공은 구릅니다. 접촉선에 대해 마찰은 토크가 없으므로 mvR + Iω는 그대로이며, ${tex.inline(String.raw`mv_0R = mvR + \tfrac25 mR^2\left(\frac{v}{R}\right)`)}에서 다시 ${tex.inline(String.raw`v = \frac{5v_0}{7}`)}이(가) 됩니다.`,
    facts: s => { const q = M.bowl(s.slip.t); return [['v', `${f(q.v)} m/s`], ['ω', `${f(q.w, 1)} rad/s`], ["아랫부분은 v − Rω로 미끄러진다", `${f(q.vSlip)} m/s`], ['friction', q.slip ? `뒤쪽으로 ${f(B.f, 1)} N` : "없음: 구름 운동"], ['K', `${f(0.5 * B.m * B.v0 ** 2, 1)} J 중 ${f(q.K, 1)} J`]]; } },
  impulse: { text: `각 힘은 반지름에 수직으로 테두리에 작용하므로 모멘트 팔은 반지름 전체 R = ${f(M.IMP.R, 1)} m이고 τ = FR입니다. 세게 밀면 큰 τ가 짧게, 약하게 밀면 작은 τ가 길게 작용합니다. 최종 회전을 결정하는 것은 넓이인 τΔt입니다. 민 뒤에는 토크가 없으므로(베어링이 매끄럽습니다) L은 그대로입니다.`,
    facts: s => IM.map(p => { const q = M.imp(p, s.impulse.t); return [`${p.key}: τΔt = ${p.tau} × ${p.dt}`, `${p.J} kg·m²/s → 지금 L ${f(q.L, 0)}, ω ${f(q.w)} rad/s`]; }) },
  particle: { text: `O에 대한 L을 벡터로 그렸으며, 위에서 볼 때 반시계 방향이 위쪽입니다(오른손 법칙). 충돌 전에는 공만 L = mv<sub>0</sub>d를 가집니다. 충돌 후 공의 L은 아래를 향하고(반대로 움직이므로) 막대의 L은 위를 향합니다. 파란색 합은 변하지 않습니다. 고정핀이 O에서 막대를 밀기 때문에 O에 대한 토크가 없습니다. 핀이 밀기 때문에 선운동량은 보존되지 <i>않습니다</i>.`,
    facts: s => { const q = M.hit(s.particle.t); return [["r (O에서 공까지)", `${f(q.r)} m`], ["r sin φ = r<sub>⊥</sub>", `${f(HT.d)} m`], ["공의 L = mv r<sub>⊥</sub>", `${f(q.Lb, 3)} kg·m²/s`], ["막대의 L = Iω", `${f(q.Lr, 3)} kg·m²/s`], ['total', `${f(q.L, 3)} kg·m²/s`]]; } },
};

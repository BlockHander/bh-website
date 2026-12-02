// The chapter, page by page: text on the left, and for the figure on the right the camera,
// the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, RAIN_V, RIV, PULLS } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const tau = M.STROBE;
const deg = r => (r * 180 / Math.PI).toFixed(1);

// ---------- small SVG charts for pages 1.7–1.10 (live parts are updated in main.js) ----------
const CW = 420, CH = 86, CP = { l: 40, r: 12, t: 9, b: 19 };
export const KR = {
  rain: { x0: 0, x1: 30, y0: 0, y1: 90 },
  map: { x0: -2, x1: 16, y0: 0, y1: 24 },
  pa: { x0: 0, x1: 5, y0: 0, y1: 6 }, pv: { x0: 0, x1: 5, y0: 0, y1: 12 }, px: { x0: 0, x1: 5, y0: 0, y1: 45 },
  cx: { x0: 0, x1: 2, y0: -3, y1: 3 }, cv: { x0: 0, x1: 2, y0: -3, y1: 9 }, ca: { x0: 0, x1: 2, y0: 0, y1: 12 },
};
export const KC = {
  sx: (x, R) => CP.l + (x - R.x0) / (R.x1 - R.x0) * (CW - CP.l - CP.r),
  sy: (y, R) => CP.t + (1 - (y - R.y0) / (R.y1 - R.y0)) * (CH - CP.t - CP.b),
};
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
function kchart(R, { series, xlabel, ylabel, label, live = '', marks = [] }) {
  const sx = x => KC.sx(x, R), sy = y => KC.sy(y, R);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = R.y0 < 0 ? `<line class="zero" x1="${CP.l}" x2="${CW - CP.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const fmt = v => (v < 0 ? '−' : '') + Math.abs(v);
  return `<svg class="chart" viewBox="0 0 ${CW} ${CH}" role="img" aria-label="${label}">
    <rect class="frame" x="${CP.l}" y="${CP.t}" width="${CW - CP.l - CP.r}" height="${CH - CP.t - CP.b}"/>${zero}${live}${paths}${mk}
    <text class="ax" x="${CP.l - 6}" y="${sy(R.y1) + 4}" text-anchor="end">${fmt(R.y1)}</text><text class="ax" x="${CP.l - 6}" y="${sy(R.y0) + 4}" text-anchor="end">${fmt(R.y0)}</text>
    <text class="ax" x="${CP.l}" y="${CH - 7}">${R.x0}</text><text class="ax" x="${CW - CP.r}" y="${CH - 7}" text-anchor="end">${R.x1}</text>
    <text class="lab" x="${CP.l + 6}" y="${CP.t + 13}">${ylabel}</text><text class="ax" x="${(CP.l + CW - CP.r) / 2}" y="${CH - 7}" text-anchor="middle">${xlabel}</text>
  </svg>`;
}
// live pieces: a shaded area (filled by main.js), a red tangent, a cursor
const AREA = k => `<path data-area="${k}" style="fill:rgba(229,72,77,.18);stroke:none"/>`;
const TAN = k => `<line data-tan="${k}" style="stroke:${COLOR.red};stroke-width:1.4"/>`;
const CUR = k => `<circle class="cursor" r="4.5" data-cursor="${k}"/>`;

export const PAGES = [
  {
    kicker: "1장", title: "운동학", sub: "운동의 기술",
    body: `
      <p class="lede">운동학은 물체의 위치, 얼마나 빠르게 움직이는지, 그리고 그것이 어떻게 변하는지라는 세 가지 양으로 운동을 설명합니다. 왜 그런지는 묻지 않습니다.</p>
      <p>이 단원의 모든 내용은 ${f(M.VY0)} m/s로 똑바로 위로 던진 공 하나에서 나옵니다. 손을 떠난 뒤 공에 작용하는 것은 중력뿐이므로 공은 <b>자유 낙하</b>를 합니다. 올라갈 때도 내려올 때도 마찬가지입니다.</p>
      <p>공은 ${f(M.T / 2)} s 동안 올라가 ${f(M.H)} m 높이에서 멈추고, 던진 지 ${f(M.T)} s 뒤에 떨어집니다. 그림은 절반 속도로 재생됩니다.</p>`,
    cam: { target: [-1.0, 2.7, 0], az: 22, el: 7, dist: 21 }, lit: 'ball', look: { strobe: 1, level: 1 },
    fig: "똑바로 위로 던진 공",
  },
  {
    kicker: '1.1', title: "위치", sub: "변위와 이동 거리",
    body: `
      <p class="lede"><b>위치</b> <i>y</i>는 기준점에서 잰 공의 위치입니다. 여기서는 던진 지점이 기준점이고, 위쪽이 양(+)입니다.</p>
      <p><b>변위</b> Δ<i>y</i> = <i>y</i><sub>f</sub> − <i>y</i><sub>0</sub>는 위치의 순변화량입니다. 크기와 방향이 있는 벡터입니다(축 옆의 검은 화살표).</p>
      <p><b>이동 거리</b>는 경로의 전체 길이입니다. 스칼라이며 음수가 되지 않습니다.</p>
      <table class="data">
        <tr><th></th><th>변위</th><th>이동 거리</th></tr>
        <tr><td>던진 지점 → 최고점</td><td>+${f(M.H)} m</td><td>${f(M.H)} m</td></tr>
        <tr><td>던진 지점 → 착지</td><td>0.00 m</td><td>${f(2 * M.H)} m</td></tr>
      </table>`,
    cam: { target: [-0.3, 2.9, 0], az: -16, el: 6, dist: 15 }, lit: 'staff', look: { disp: 1 },
    fig: "위치 축",
  },
  {
    kicker: '1.2', title: "속도", sub: "그리고 속력은 이와 다르다",
    body: `
      <p class="lede"><b>속도</b> ${tex.inline(String.raw`v = \frac{\Delta y}{\Delta t}`)}는 위치가 변하는 빠르기이며 방향을 가집니다. <b>속력</b>은 그 크기이며 방향이 없습니다.</p>
      <p>화살표는 속도입니다. 처음에는 +${f(M.VY0)} m/s이고, 최고점에서 0이 된 뒤 아래를 향해 커져 착지할 때 −${f(M.VY0)} m/s가 됩니다. 던질 때와 착지할 때의 속력은 같지만 속도는 같지 않습니다.</p>
      <p>비행 전체에 대한 평균에도 같은 구분이 적용됩니다.</p>
      <table class="data">
        <tr><td>평균 속도</td><td>${tex.inline(String.raw`\Delta y/\Delta t = 0 / ${f(M.T)} = 0\ \text{m/s}`)}</td></tr>
        <tr><td>평균 속력</td><td>${tex.inline(String.raw`\text{distance}/\Delta t = ${f(2 * M.H)} / ${f(M.T)} = ${f(2 * M.H / M.T)}\ \text{m/s}`)}</td></tr>
      </table>`,
    cam: { target: [0.1, 3.0, 0.2], az: 24, el: 8, dist: 18 }, lit: 'vArrow', look: {},
    fig: "속도",
  },
  {
    kicker: '1.3', title: "가속도", sub: "속도가 변하는 비율",
    body: `
      <p class="lede"><b>가속도</b> ${tex.inline(String.raw`a = \frac{\Delta v}{\Delta t}`)}. 이 공의 가속도는 올라갈 때도, 최고점에서도, 내려올 때도 내내 −${f(M.G)} m/s²입니다. 빨간 화살표는 변하지 않습니다.</p>
      <p>희미한 공들은 ${f(tau, 1)} s마다 찍은 스트로보 사진입니다. 올라가는 동안 간격은 매번 <i>g</i>τ² = ${f(M.G * tau * tau)} m씩 줄어듭니다. 내려올 때는 상이 정확히 같은 높이에 놓입니다.</p>
      <p><b>빨라질까, 느려질까?</b> 부호를 비교하세요. <i>v</i>와 <i>a</i>의 부호가 반대이면 공은 느려지고(올라갈 때), 같으면 빨라집니다(내려올 때). 둘 다 가속도입니다. 따로 “감속도”라는 것은 없습니다.</p>
      <p class="live" id="live-sign"></p>`,
    cam: { target: [0.1, 2.75, 0], az: -6, el: 5, dist: 15.5 }, lit: 'aArrow', look: { strobe: 1 },
    fig: "스트로보 사진, 간격 " + tau.toFixed(1) + ' s',
  },
  {
    kicker: '1.4', title: "운동 그래프", sub: "기울기와 넓이",
    body: `
      <p class="lede">세 그래프는 같은 비행을 나타냅니다. 위치 그래프는 축척에 맞게 그려져 있어서, 그래프의 높이가 공의 실제 높이입니다.</p>
      <ul class="rules">
        <li><i>x</i>–<i>t</i> 그래프의 기울기 = 속도</li>
        <li><i>v</i>–<i>t</i> 그래프의 기울기 = 가속도</li>
        <li><i>v</i>–<i>t</i> 그래프 아래의 넓이 = 변위</li>
        <li><i>a</i>–<i>t</i> 그래프 아래의 넓이 = 속도 변화량</li>
      </ul>
      <p>등가속도 운동에서는 <i>a</i>–<i>t</i> 그래프가 수평선, <i>v</i>–<i>t</i> 그래프가 직선, <i>x</i>–<i>t</i> 그래프가 포물선이 됩니다. 각 그래프는 바로 위 그래프보다 차수가 하나 낮습니다.</p>
      <p class="hintline">그래프를 클릭하면 기울기와 넓이를 볼 수 있습니다.</p>`,
    cam: { target: [-7.6, 3.0, -1.0], az: 0, el: 3, dist: 40 }, lit: 'boardX', look: { level: 1 },
    fig: "시간에 따른 위치, 속도, 가속도",
  },
  {
    kicker: '1.5', title: "등가속도 운동 공식", sub: "가속도가 일정할 때만 성립",
    body: `
      <p class="lede">이 운동은 Δ<i>y</i>, <i>v</i><sub>0</sub>, <i>v</i>, <i>a</i>, <i>t</i>의 다섯 양으로 나타냅니다. 각 식에는 이 중 하나가 빠져 있으므로, 모르면서 필요하지도 않은 양이 없는 식을 고르세요.</p>
      <table class="data eqs">
        <tr><th>식</th><th>없는 양</th></tr>
        <tr><td>${tex.inline(String.raw`v = v_0 + at`)}</td><td>Δ<i>y</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = v_0 t + \tfrac12 at^2`)}</td><td><i>v</i></td></tr>
        <tr><td>${tex.inline(String.raw`v^2 = v_0^2 + 2a\Delta y`)}</td><td><i>t</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = \tfrac12(v_0 + v)t`)}</td><td><i>a</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = vt - \tfrac12 at^2`)}</td><td><i>v</i><sub>0</sub></td></tr>
      </table>
      <p>얼마나 높이 올라갈까요? 최고점에서 <i>v</i> = 0이고 <i>t</i>는 필요 없습니다: 0 = ${f(M.VY0)}² + 2(−${f(M.G)})Δ<i>y</i>, 따라서 Δ<i>y</i> = ${f(M.H)} m입니다.</p>`,
    cam: { target: [-3.2, 3.1, -0.4], az: 20, el: 15, dist: 34 }, lit: 'ball', look: { level: 1 },
    fig: "한 번의 비행, 다섯 가지 물리량",
  },
  {
    kicker: '1.6', title: "포물체 운동", sub: "두 운동이 동시에",
    body: `
      <p class="lede">두 번째 공을 같은 시각에 같은 위쪽 방향 ${f(M.VY0)} m/s로 던지면서, 옆으로도 ${f(M.VX)} m/s를 줍니다.</p>
      <p>이 공은 내내 첫 번째 공과 같은 높이에 있고 같은 순간에 떨어집니다. 수직 운동은 자유 낙하이며, 옆으로의 속력은 이를 바꾸지 않습니다. 바닥에 비친 그림자는 같은 간격 ${f(M.VX * tau)} m씩 움직입니다. 수평 운동은 등속 운동입니다.</p>
      <table class="data cols">
        <tr><th>수평 · 등속</th><th>수직 · 자유 낙하</th></tr>
        <tr><td><i>v</i><sub>x</sub> = ${f(M.VX)} m/s</td><td><i>v</i><sub>0</sub> = ${f(M.VY0)} m/s, <i>v</i> = −${f(M.VY0)} m/s</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta x = v_x t = ${f(M.RANGE, 1)}\ \text{m}`)}</td><td><i>a</i> = −${f(M.G)} m/s², Δ<i>y</i> = 0</td></tr>
        <tr><td><i>t</i> = ${f(M.T)} s</td><td><i>t</i> = ${f(M.T)} s</td></tr>
      </table>
      <p>최고점에서는 수직 성분 <i>v</i><sub>y</sub>만 0입니다. 공은 여전히 옆으로 ${f(M.VX)} m/s로 움직입니다.</p>`,
    cam: { target: [4.6, 2.7, 0.6], az: -16, el: 13, dist: 33 }, lit: 'projV', look: { proj: 1, comp: 1 },
    fig: "매 순간 같은 높이",
  },
  {
    kicker: '1.7', title: "기준틀", sub: "속도는 관찰자에 따라 달라진다",
    body: `
      <p class="lede">모든 속도는 무언가에 대한 상대 속도로 측정합니다. 비는 도로에 대해 곧장 아래로 ${f(M.RAIN.vr, 1)} m/s로 떨어지지만, ${f(M.RAIN.vc, 1)} m/s로 달리는 자동차에서 보면 ${f(M.vlen(M.V_RC))} m/s로 비스듬하게 내립니다.</p>
      <p><i>v</i><sub>AB</sub>는 “B에 대한 A의 속도”입니다 (R 비, C 자동차, G 지면). 속도는 안쪽 문자가 서로 맞물리게 이어집니다.</p>
      <div class="eq">${tex(String.raw`v_\text{AC} = v_\text{AB} + v_\text{BC}`)}</div>
      <p>따라서 <i>v</i><sub>RC</sub> = <i>v</i><sub>RG</sub> + <i>v</i><sub>GC</sub>이며, 화살표의 꼬리와 머리를 이어 더합니다. 문자를 바꾸면 화살표가 뒤집힙니다. 자동차에서 보면 도로는 뒤로 움직이므로 <i>v</i><sub>GC</sub> = −<i>v</i><sub>CG</sub>입니다. 두 성분은 서로 수직이므로 ${tex.inline(String.raw`|v_\text{RC}| = \sqrt{${f(M.RAIN.vc, 1)}^2 + ${f(M.RAIN.vr, 1)}^2} = ${f(M.vlen(M.V_RC))}\ \text{m/s}`)}, ${tex.inline(String.raw`\tan\theta = \frac{${f(M.RAIN.vc, 1)}}{${f(M.RAIN.vr, 1)}}`)}이고, 연직 방향에서 θ = ${f(M.RAIN_ANGLE, 1)}°입니다. 자동차가 빠를수록 더 비스듬해집니다:</p>
      <div class="charts">${kchart(KR.rain, { xlabel: "자동차 속력 (m/s)", ylabel: "연직선에 대한 기울기 θ (°)", label: "자동차에서 본 비의 기울어진 정도와 자동차의 속력의 관계",
        series: [{ pts: samples(60, 0, 30, M.rainAngleAt) }], marks: [[M.RAIN.vc, M.RAIN_ANGLE, `${f(M.RAIN_ANGLE, 1)}°`, 8, 16]] })}</div>
      <p class="hintline">1:1로 그렸습니다. 화살표는 1 m/s당 ${(RAIN_V * 100).toFixed(0)} cm. 속력은 ¼배. 삼각형을 클릭하면 각도를 볼 수 있습니다.</p>`,
    cam: { target: [ST.rain + 11, 2.3, 0], az: -8, el: 10, dist: 60 }, lit: 'rainSum', look: {}, scene: 'rain',
    fig: "같은 비, 두 가지 기준틀",
  },
  {
    kicker: '1.8', title: "강 건너기", sub: "두 속도를 꼬리에 머리를 이어 더한다",
    body: `
      <p class="lede">강가에 대한 배의 속도는 물에 대한 배의 속도에 강가에 대한 물의 속도를 더한 것입니다:</p>
      <div class="eq">${tex(String.raw`v_\text{BS} = v_\text{BW} + v_\text{WS}`)}</div>
      <p>두 배 모두 ${f(M.RIVER.vw, 1)} m/s로 흐르는 물속에서 ${f(M.RIVER.vb, 1)} m/s로 나아가며, 강폭은 ${M.RIVER.w} m입니다.</p>
      <table class="data">
        <tr><th>m/s, s, m</th><th>곧장 맞은편으로 향할 때</th><th>${deg(M.AIM_UP)}° 상류로 향할 때</th></tr>
        <tr><td>속력</td><td>${tex.inline(String.raw`\sqrt{${f(M.RIVER.vb, 1)}^2 + ${f(M.RIVER.vw, 1)}^2} = ${f(M.vlen(M.vBS(0)))}`)}</td><td>${tex.inline(String.raw`\sqrt{${f(M.RIVER.vb, 1)}^2 - ${f(M.RIVER.vw, 1)}^2} = ${f(M.vlen(M.vBS(M.AIM_UP)))}`)}</td></tr>
        <tr><td>시간</td><td>${tex.inline(String.raw`${M.RIVER.w}/${f(M.RIVER.vb, 1)} = ${f(M.crossTime(0), 1)}\ \text{s}`)}</td><td>${tex.inline(String.raw`${M.RIVER.w}/${f(M.vBS(M.AIM_UP)[1], 1)} = ${f(M.crossTime(M.AIM_UP), 1)}\ \text{s}`)}</td></tr>
        <tr><td>떠내려감</td><td>${tex.inline(String.raw`${f(M.RIVER.vw, 1)} \times ${f(M.crossTime(0), 1)} = ${f(M.drift(0), 1)}\ \text{m}`)}</td><td>0 m</td></tr>
      </table>
      <p>강을 건너는 데는 맞은편 방향의 성분만 쓰이므로, 곧장 맞은편으로 향할 때가 가장 빠르고 물살은 배를 하류로 실어 갈 뿐입니다. 바로 맞은편에 닿으려면 ${tex.inline(String.raw`\sin\theta = \frac{${f(M.RIVER.vw, 1)}}{${f(M.RIVER.vb, 1)}}`)}가 될 때까지 상류 쪽으로 방향을 돌리세요.</p>
      <div class="charts">${kchart(KR.map, { xlabel: "하류 방향 (m)", ylabel: "강 건너 방향 (m)", label: "위에서 본 두 배의 경로",
        live: CUR('boatA') + CUR('boatB'), series: [{ pts: [[0, 0], [M.drift(0), M.RIVER.w]], tag: [8.6, 12.5, "곧장 건너기"] }, { pts: [[0, 0], [0, M.RIVER.w]], tag: [0.3, 3, 'upstream'] }] })}</div>
      <p class="hintline">1 m = ${(RIV.s * 100).toFixed(0)} cm로 그렸습니다. 화살표는 1 m/s당 ${(RIV.v * 100).toFixed(0)} cm. ${M.RIVER.rate}배속으로 표시했습니다.</p>`,
    cam: { target: [ST.river - 1.7, 0, 0.3], az: -4, el: 44, dist: 40 }, lit: 'boatA', look: {}, scene: 'river',
    fig: "향한 방향과 실제로 떠밀려 가는 방향이 다르다",
  },
  {
    kicker: "1.9 · AP Physics C", title: "미적분을 이용한 운동학", sub: "가속도가 변할 때",
    body: `
      <p class="lede">1.5의 식은 <i>a</i>가 일정해야 쓸 수 있습니다. 이 자동차의 <i>a</i> = ${f(M.PULL.a0, 1)} − ${f(M.PULL.k, 1)}<i>t</i> m/s²는 <i>t</i><sub>1</sub> = ${f(M.T1)} s에서 0이 되므로 대신 적분합니다. 자동차는 출발선에서 정지 상태로 출발합니다: <i>v</i><sub>0</sub> = 0, <i>x</i><sub>0</sub> = 0.</p>
      <div class="eq">${tex(String.raw`v = v_0 + \int a\,dt = ${f(M.PULL.a0, 1)}t - ${f(M.PULL.k / 2)}t^2 \quad\rightarrow\quad ${f(M.V1, 1)}\ \text{m/s}`)}</div>
      <div class="eq">${tex(String.raw`x = x_0 + \int v\,dt = ${f(M.PULL.a0 / 2, 1)}t^2 - ${f(M.PULL.k / 6)}t^3 \quad\rightarrow\quad ${f(M.X1, 1)}\ \text{m}`)}</div>
      <div class="charts">
        ${kchart(KR.pa, { xlabel: "t (s)", ylabel: "a (m/s²) · 넓이 = Δv", label: "시간에 따른 가속도, 넓이 색칠", live: AREA('pa') + CUR('pa'), series: [{ pts: samples(100, 0, 5, M.pa) }] })}
        ${kchart(KR.pv, { xlabel: "t (s)", ylabel: "v (m/s) · 넓이 = Δx, 기울기 = a", label: "시간에 따른 속도, 넓이 색칠", live: AREA('pv') + TAN('pv') + CUR('pv'), series: [{ pts: samples(100, 0, 5, M.pv) }] })}
        ${kchart(KR.px, { xlabel: "t (s)", ylabel: "x (m) · 기울기 = v", label: "시간에 따른 위치와 접선", live: TAN('px') + CUR('px'), series: [{ pts: samples(100, 0, 5, M.px) }] })}
      </div>
      <p class="hintline">색칠한 부분 = 적분, 빨간색 = 도함수. 1 m를 ${(PULLS.s * 100).toFixed(0)} cm로 그렸습니다.</p>`,
    cam: { target: [ST.pull + 4.4, 0.3, 0], az: -8, el: 24, dist: 22 }, lit: 'pull', look: {}, scene: 'pull',
    fig: "a = " + M.PULL.a0.toFixed(1) + ' − ' + M.PULL.k.toFixed(1) + 't',
  },
  {
    kicker: "1.10 · AP Physics C", title: "x(t)로부터 구하는 운동", sub: "미분하면 내려가고, 적분하면 올라간다",
    body: `
      <p class="lede"><i>x</i>(<i>t</i>)가 주어지면 미분합니다. <i>x</i> = <i>t</i>³ − 3<i>t</i>일 때:</p>
      <div class="eq">${tex(String.raw`v = 3t^2 - 3 \qquad a = 6t`)}</div>
      <p>처음에는 ${f(-M.cv(0))} m/s로 왼쪽으로 움직이다가 <i>t</i> = ${f(M.T_TURN)} s, <i>x</i> = ${f(M.cx(M.T_TURN))} m에서 방향을 바꿉니다. 2 s 동안 변위는 ${f(M.cx(2))} m, 이동 거리는 ${f(M.cdist(2))} m입니다.</p>
      <p><b>거꾸로 올라가려면</b> 초기 조건이 필요합니다. <i>a</i> = 6<i>t</i>에서 <i>v</i> = 3<i>t</i>² + <i>C</i><sub>1</sub>, <i>x</i> = <i>t</i>³ + <i>C</i><sub>1</sub><i>t</i> + <i>C</i><sub>2</sub>이고, <i>v</i>(0) = −3, <i>x</i>(0) = 0이면 <i>C</i><sub>1</sub> = −3, <i>C</i><sub>2</sub> = 0입니다.</p>
      <div class="charts">
        ${kchart(KR.cx, { xlabel: "t (s)", ylabel: "x (m) · 기울기 = v", label: "시간에 따른 위치", live: TAN('cx') + CUR('cx'), series: [{ pts: samples(100, 0, 2, M.cx) }] })}
        ${kchart(KR.cv, { xlabel: "t (s)", ylabel: "v (m/s) · 넓이 = Δx", label: "시간에 따른 속도, 부호가 있는 넓이를 색칠함", live: AREA('cv') + CUR('cv'), series: [{ pts: samples(100, 0, 2, M.cv) }] })}
        ${kchart(KR.ca, { xlabel: "t (s)", ylabel: "a (m/s²) · 넓이 = Δv", label: "시간에 따른 가속도, 넓이 색칠", live: AREA('ca') + CUR('ca'), series: [{ pts: samples(100, 0, 2, M.ca) }] })}
      </div>
      <p class="hintline">0.2 s마다 표시했으며, 돌아오는 경로가 앞에 그려져 있습니다.</p>`,
    cam: { target: [ST.cube + 0.25, 0.25, 0], az: -6, el: 28, dist: 19.5 }, lit: 'bead', look: {}, scene: 'cube',
    fig: "x = t³ − 3t",
  },
];

// ---------- click a concept: what it breaks into ----------
const sign = v => v > 1e-9 ? '+' : v < -1e-9 ? '−' : '';
export const PLATES = {
  ball: { text: `자유 낙하하는 공. 발사된 뒤에는 아무것도 공을 위로 밀지 않습니다. 공이 올라가는 것은 여전히 위쪽으로 움직이고 있기 때문이며, 중력은 매초 속도를 ${M.G.toFixed(2)} m/s씩 바꿉니다.`,
    facts: t => [['time', `${t.toFixed(2)} s`], ["위치 y", `${M.y(t).toFixed(2)} m`], ["속도 v", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["가속도 a", `−${M.G.toFixed(2)} m/s²`]] },
  staff: { text: `세로선은 위치 축입니다. 영점은 발사 지점입니다. 짧은 표시는 공의 높이를 따라 움직이고, 검은 화살표는 영점에서부터의 변위입니다. 공이 ${(2 * M.H).toFixed(2)} m를 이동했더라도 공이 착지하면 변위는 0으로 돌아옵니다.`,
    facts: t => [["위치 y", `${M.y(t).toFixed(2)} m`], ['displacement', `${sign(M.y(t))}${Math.abs(M.y(t)).toFixed(2)} m`], ["지금까지 이동한 거리", `${M.distance(t).toFixed(2)} m`]] },
  vArrow: { text: `화살표의 길이는 속력이고 방향은 속도의 부호입니다. 일정한 축척으로 그렸으므로 속력이 두 배면 길이도 두 배입니다.`,
    facts: t => [['velocity', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ['speed', `${Math.abs(M.vy(t)).toFixed(2)} m/s`], ['direction', M.vy(t) > 1e-9 ? 'up' : M.vy(t) < -1e-9 ? 'down' : "없음, 순간적으로"]] },
  aArrow: { text: `가속도는 매 순간 같으므로 이 화살표는 변하지 않습니다. 공이 빨라지는지 느려지는지는 속도의 부호가 가속도의 부호와 어떤 관계인지에 달려 있습니다.`,
    facts: t => [['acceleration', `−${M.G.toFixed(2)} m/s²`], ['velocity', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["따라서 공은", M.vy(t) > 1e-9 ? "느려지고 있다" : M.vy(t) < -1e-9 ? "빨라지고 있다" : "최고점에서"]] },
  boardX: { text: `빨간 선은 이 순간의 접선입니다. 접선의 기울기(높이 변화/수평 변화)가 속도입니다. 발사할 때는 가파르고, 최고점에서는 평평하며, 착지할 때는 반대 방향으로 가파릅니다.`,
    facts: t => [["기울기 = v", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`]] },
  boardV: { text: `직선이므로 기울기(가속도)는 일정합니다. 직선과 0 사이의 색칠한 넓이는 지금까지의 변위입니다. 0보다 아래의 넓이는 음수로 세므로 착지할 때는 두 부분이 상쇄됩니다.`,
    facts: t => [["기울기 = a", `−${M.G.toFixed(2)} m/s²`], ["넓이 = Δy", `${sign(M.areaUnderV(t))}${Math.abs(M.areaUnderV(t)).toFixed(2)} m`]] },
  boardA: { text: `수평선은 등가속도를 뜻합니다. 색칠한 넓이는 지금까지의 속도 변화량 a·t입니다.`,
    facts: t => [["넓이 = Δv", `${t > 0 ? '−' : ''}${(M.G * t).toFixed(2)} m/s`], ["v = v₀ + Δv", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`]] },
  proj: { text: `두 개의 독립된 운동이 동시에 일어납니다. 옆으로는 등속 운동, 위아래로는 자유 낙하입니다. 각각 자신의 식을 가진 1차원 문제이며, 시간만 공유합니다.`,
    facts: t => [['x', `${M.x(t).toFixed(2)} m`], ['y', `${M.y(t).toFixed(2)} m`], ['time', `${t.toFixed(2)} s`]] },
  projV: { text: `속도 화살표는 변하지 않는 수평 성분과, 첫 번째 공의 속도와 똑같이 움직이는 수직 성분으로 나뉩니다. 꼬리와 머리를 이어 더하면 원래 화살표가 됩니다.`,
    facts: t => [['vₓ', `${M.VX.toFixed(2)} m/s`], ['v_y', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["속력 √(vₓ² + v_y²)", `${Math.hypot(M.VX, M.vy(t)).toFixed(2)} m/s`]] },
  shadow: { text: `바로 위에서 비춘 빛은 운동을 바닥 위로 납작하게 만듭니다. 남는 것은 수평 운동입니다. 옆으로 작용하는 힘이 없으므로 같은 시간 동안 같은 거리만큼 움직입니다.`,
    facts: t => [["지금까지의 Δx", `${M.x(t).toFixed(2)} m`], ["한 단계당 " + M.STROBE.toFixed(1) + ' s', `${(M.VX * M.STROBE).toFixed(2)} m`]] },
  rainRoad: { text: `도로에서 보면 빗방울은 각각 ${M.RAIN.vr.toFixed(1)} m/s로 곧장 아래로 떨어지고, 자동차는 ${M.RAIN.vc.toFixed(1)} m/s로 그 아래를 지나갑니다. 여기에 비스듬한 것은 없습니다.`,
    facts: () => [["자동차, v_CG", `앞으로 ${M.RAIN.vc.toFixed(2)} m/s`], ["비, v_RG", `아래로 ${M.RAIN.vr.toFixed(2)} m/s`], ["빗방울의 경로", 'vertical']] },
  rainCar: { text: `자동차에서 보면 자동차는 정지해 있습니다. 도로가 ${M.RAIN.vc.toFixed(1)} m/s로 뒤로 흘러가고, 모든 빗방울은 아래로 떨어지는 운동을 유지하면서 도로와 함께 뒤로도 움직이므로 빗줄기가 비스듬해집니다.`,
    facts: () => [["비, v_RC", `${M.vlen(M.V_RC).toFixed(2)} m/s`], ["연직선에 대한 기울기", `${M.RAIN_ANGLE.toFixed(1)}°`], ["도로, v_GC", `뒤로 ${M.RAIN.vc.toFixed(2)} m/s`], ['car', "0 m/s"]] },
  rainSum: { text: `꼬리와 머리를 이어 봅시다. 먼저 지면에 대한 비의 속도를 그리고, 거기에 자동차에 대한 지면의 속도를 더합니다. 첫 꼬리에서 마지막 머리까지의 화살표가 자동차에서 본 비입니다.`,
    facts: () => [["앞쪽 성분", `${M.V_RC[0].toFixed(2).replace('-', '−')} m/s`], ["위쪽 성분", `${M.V_RC[1].toFixed(2).replace('-', '−')} m/s`], ['|v_RC|', `${M.vlen(M.V_RC).toFixed(2)} m/s`], ["tan θ = 10.0 / 7.0", `θ = ${M.RAIN_ANGLE.toFixed(1)}°`]] },
  river: { text: `물은 강가에 대해 ${M.RIVER.vw.toFixed(1)} m/s로 움직입니다. 이 나뭇잎이나 배처럼 물에 떠 있는 것은 물속에서의 자기 운동에 더해 그 속력으로 실려 갑니다.`,
    facts: (t, s) => [["물살, v_WS", `하류로 ${M.RIVER.vw.toFixed(2)} m/s`], ['width', `${M.RIVER.w} m`], ['time', `${s.river.t.toFixed(1)} s`]] },
  boatA: { text: `곧장 맞은편으로 향하면 w/v_b = ${M.crossTime(0).toFixed(1)} s 만에 건너편에 닿으며 이것이 가장 빠르지만, 물살이 배를 ${M.drift(0).toFixed(1)} m 하류로 실어 갑니다. 배는 한 방향을 향하지만 다른 방향으로 움직입니다.`,
    facts: (t, s) => boatFacts(0, s.river.t) },
  boatB: { text: `상류 쪽으로 ${deg(M.AIM_UP)}° 돌리면 상류 방향 성분(${M.RIVER.vb.toFixed(1)} sin θ = ${M.RIVER.vw.toFixed(1)} m/s)이 물살을 상쇄합니다. 바로 맞은편에 닿지만 건너는 데 쓸 수 있는 속력은 ${M.vBS(M.AIM_UP)[1].toFixed(1)} m/s뿐이므로 ${M.crossTime(M.AIM_UP).toFixed(1)} s가 걸립니다.`,
    facts: (t, s) => boatFacts(M.AIM_UP, s.river.t) },
  pull: { text: `가속도가 일정하지 않으므로 1.5의 운동학 식은 쓸 수 없습니다. 속도는 지금까지의 a–t 그래프 아래 넓이이고, 위치는 v–t 그래프 아래 넓이입니다. 윤곽선 사이의 간격은 계속 커지지만 늘어나는 정도는 점점 줄어들고, a = 0이 되면 간격이 일정해집니다.`,
    facts: (t, s) => { const u = s.pull.t; return [['time', `${u.toFixed(2)} s`], ["x = ∫v dt", `${M.px(u).toFixed(2)} m`], ["v = ∫a dt", `${M.pv(u).toFixed(2)} m/s`], ['a', `${M.pa(u).toFixed(2)} m/s²`]]; } },
  pullA: { text: `a = ${M.PULL.a0.toFixed(1)} − ${M.PULL.k.toFixed(1)}t: v–t 그래프의 기울기로, t₁ = ${M.T1.toFixed(2)} s에서 0이 될 때까지 꾸준히 줄어듭니다. 그 변화율 da/dt = −${M.PULL.k.toFixed(1)} m/s³를 저크(jerk)라고 합니다.`,
    facts: (t, s) => { const u = s.pull.t; return [["a = dv/dt", `${M.pa(u).toFixed(2)} m/s²`], ['da/dt', u < M.T1 ? `−${M.PULL.k.toFixed(2)} m/s³` : '0'], ["지금까지의 넓이 = v", `${M.pv(u).toFixed(2)} m/s`]]; } },
  bead: { text: `x = t³ − 3t. 한 번 미분하면 속도, 두 번 미분하면 가속도입니다. 방향을 바꾸는 순간 v = 0이지만 a = ${M.ca(M.T_TURN).toFixed(1)} m/s²입니다. 속도가 0이라고 해서 가속도가 0인 것은 아닙니다.`,
    facts: (t, s) => { const u = s.cube.t, v = M.cv(u), a = M.ca(u); return [['time', `${u.toFixed(2)} s`], ['x', `${f(M.cx(u))} m`], ["v = 3t² − 3", `${f(v)} m/s`], ["a = 6t", `${f(a)} m/s²`], ["따라서", Math.abs(v) < 0.02 ? "방향을 바꾸고 있다" : v * a > 0 ? "빨라지고 있다" : a === 0 ? "a = 0, 순간적으로" : "느려지고 있다"]]; } },
  cubeLine: { text: `검은 화살표는 출발점에서부터의 변위입니다. 입자는 왼쪽으로 2 m, 이어서 오른쪽으로 4 m 갑니다. 2 s에서의 변위는 +2 m이지만 이동한 거리는 6 m입니다.`,
    facts: (t, s) => { const u = s.cube.t; return [["위치 x", `${f(M.cx(u))} m`], ['displacement', `${f(M.cx(u))} m`], ["지금까지 이동한 거리", `${M.cdist(u).toFixed(2)} m`]]; } },
};
function boatFacts(phi, t) {
  const tt = Math.min(t, M.crossTime(phi)), [dx, dy] = M.boatPos(phi, t);
  return [['time', `${tt.toFixed(1)} s`], ['across', `${M.RIVER.w} m 중 ${dy.toFixed(1)}`], ['downstream', `${Math.abs(dx) < 0.05 ? '0.0' : dx.toFixed(1)} m`], ["속력 |v_BS|", `${M.vlen(M.vBS(phi)).toFixed(2)} m/s`], ['lands', `${M.crossTime(phi).toFixed(1)} s, 아래로 ${Math.abs(M.drift(phi)) < 0.05 ? '0.0' : M.drift(phi).toFixed(1)} m`]];
}


// Chapter 9, page by page (after the AP Physics C: E&M organizer, Unit 1). Text and a chart on
// the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, S, E_SCALE, F_SCALE, PL } from './world.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const p = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** p; return `${m.toFixed(n)} × 10<sup>${p < 0 ? '−' + -p : p}</sup>`; };
const sciT = (x, n = 2) => { const p = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** p; return `${m.toFixed(n)} \\times 10^{${p < 0 ? '−' + -p : p}}`; };   // sci() as LaTeX
const cm = x => (x * 100).toFixed(0);
const kNC = x => (x / 1000).toFixed(2);

// ---------- small SVG charts for the left page ----------
const W = 420, H = 150, P = { l: 44, r: 14, t: 16, b: 30 };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursor, label }) {
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
const curve = (x0, x1, fn, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, fn(x)]; });
const clip = (y, y1) => Math.min(y, y1);
// chart ranges shared with main.js (live cursors)
export const RANGE = {
  induce: { x0: 0, x1: Math.ceil(M.INDUCE.run), y0: -1, y1: 4 },
  coulomb: { x0: 15, x1: 50, y0: 0, y1: 4 },
  line: { x0: 10, x1: 40, y0: -0.4, y1: 0.3 },
  field: { x0: 5, x1: 35, y0: 0, y1: 4 },
  dipole: { x0: 10, x1: 50, y0: 0, y1: 2 },
  rod: { x0: 0, x1: 40, y0: 0, y1: 4 },
  ring: { x0: 0, x1: 60, y0: 0, y1: 1.5 },
  plates: { x0: 0, x1: 12, y0: 0, y1: 14 },
};
const at = (k, x = 0, y = 0.4) => [STATIONS[k] + x, y, 0];
const R = RANGE;

const pairF = r => M.coulomb(M.PAIR.q1, M.PAIR.q2, r);
const inducedSeries = () => curve(0, M.INDUCE.run, t => M.induce(t).Qnet / M.nC, 200);

export const PAGES = [
  {
    kicker: "9장", title: "전하", sub: "전자의 개수로 센다",
    body: `
      <p class="lede">원자는 전하를 띤 입자로 이루어져 있습니다. 핵 속의 <b>양성자</b>(+), 그 둘레의 <b>전자</b>(−), 그리고 전하가 없는 중성자입니다. 같은 종류의 전하끼리는 밀어내고, 다른 종류의 전하끼리는 끌어당깁니다.</p>
      <table class="data">
        <tr><th>입자</th><th>전하</th><th>질량</th></tr>
        <tr><td>양성자</td><td>+<i>e</i></td><td>${sci(M.MP)} kg</td></tr>
        <tr><td>전자</td><td>−<i>e</i></td><td>${sci(M.ME)} kg</td></tr>
        <tr><td>중성자</td><td>0</td><td>≈ <i>m</i><sub>p</sub></td></tr>
      </table>
      <div class="eq">${tex(String.raw`1\ e = ${sciT(M.QE)}\ \text{C}`)}</div>
      <p>수가 같으면 <b>중성</b>입니다. 전자가 많으면 <b>음전하</b>, 적으면 <b>양전하</b>를 띱니다. 고체를 대전시킬 때는 전자만 이동하며, 모든 전하는 <i>e</i>의 정수배입니다.</p>
      <p><b>전하량 보존:</b> 전하는 새로 생기거나 사라지지 않고 이동만 합니다. 막대를 모피로 문지르면 하나는 +<i>q</i>, 다른 하나는 −<i>q</i>가 됩니다.</p>
      <p class="hintline">원자를 클릭해서 남는 전자와 부족한 전자를 찾아 보세요.</p>`,
    cam: { target: at('charge', 0, 0.3), az: -14, el: 10, dist: 25 }, lit: 'atoms', scene: 'atoms', look: {},
    fig: "중성, 음전하, 양전하",
  },
  {
    kicker: '9.1', title: "물체 대전시키기", sub: "전자를 이동시키는 네 가지 방법",
    body: `
      <p class="lede">대전은 전하를 만들어 내지 않습니다. 전자를 물체로 옮기거나, 물체에서 빼내거나, 물체를 가로질러 이동시킬 뿐입니다.</p>
      <table class="data">
        <tr><td><b>마찰</b></td><td>모피로 PVC를 문지르면 전자가 넘어갑니다</td></tr>
        <tr><td><b>전도</b></td><td>접촉: 금속에서는 퍼지고, 부도체에서는 그 자리에 머뭅니다</td></tr>
        <tr><td><b>유도</b></td><td>접촉 없이: 금속의 전자를 밀어내고 접지합니다</td></tr>
        <tr><td><b>분극</b></td><td>부도체의 분자가 늘어나 쌍극자가 됩니다</td></tr>
      </table>
      <p>${f(M.ROD.Q / M.nC, 0)} nC 막대가 ${cm(M.ROD.near)} cm 안까지 다가옵니다. 구의 자유 전자는 먼 쪽으로 몰리고, 접지하면 빠져나갑니다. 구에는 막대와 반대인 <b>+${f(M.QG / M.nC)} nC</b>가 남습니다.</p>
      <div class="charts">${chart({ ...R.induce, xlabel: "시간 (s)", ylabel: "구의 알짜 전하 (nC)", cursor: 'induce', label: "유도 과정 동안 구의 알짜 전하",
        series: [{ pts: inducedSeries() }] })}</div>
      <p class="hintline">구슬 크기는 표면 전하 밀도 σ를 나타냅니다. 구나 풍선을 클릭해 보세요.</p>`,
    cam: { target: at('charging', -0.3, 0.4), az: -8, el: 8, dist: 32 }, lit: 'induce', scene: 'induce', look: {},
    fig: "유도와 분극",
  },
  {
    kicker: '9.2', title: "쿨롱 법칙", sub: "역제곱 법칙",
    body: `
      <p class="lede">두 점전하 사이의 힘은 전하량의 곱에 비례하고 거리의 제곱에 반비례합니다.</p>
      <div class="eq">${tex(String.raw`F = \frac{k|q_1 q_2|}{r^2}`)}</div>
      <p>${tex.inline(String.raw`k = \frac{1}{4\pi\varepsilon_0}`)} = ${sci(M.K)} N·m²/C². 크기 |<i>q</i>|를 사용하세요. 부호는 끌어당기는지 밀어내는지만 알려 줍니다. 두 힘은 작용·반작용 쌍으로, 한 전하가 다른 전하의 두 배라도 크기가 같습니다.</p>
      <div class="charts">${chart({ ...R.coulomb, xlabel: "거리 r (cm)", ylabel: "각 전하가 받는 힘 (N)", cursor: 'coulomb', label: "거리에 따른 힘, 1/r²에 비례하여 감소",
        series: [{ pts: curve(15, 50, x => clip(pairF(x / 100), 4)) }], marks: [[20, pairF(0.2), `${f(pairF(0.2))} N`], [40, pairF(0.4), `${f(pairF(0.4))} N`, -46, -8]] })}</div>
      <p><b>얼마나 강할까?</b> 질량이 ${M.PEOPLE.m} kg인 두 사람이 1 m 떨어져 있고 각각 전자보다 양성자가 1% 더 많다고 합시다. 전하량은 각각 ${sci(M.PEOPLE.q)} C이고 <i>F</i> = ${sci(M.PEOPLE.F)} N이며, 이는 지구를 ${f(M.PEOPLE.a, 1)} m/s²로 가속시킬 수 있는 힘입니다.</p>
      <p class="hintline">실제 크기의 ${S}배, 힘은 N당 ${cm(F_SCALE.coulomb)} cm. 클릭하면 같은 부호의 쌍이 나옵니다.</p>`,
    cam: { target: at('coulomb', 0, 0.1), az: -12, el: 8, dist: 13 }, lit: 'coulomb', scene: 'coulomb', look: {},
    fig: `+${M.PAIR.q1 / M.uC} μC와 −${-M.PAIR.q2 / M.uC} μC`,
  },
  {
    kicker: '9.3', title: "알짜힘", sub: "그리고 평형점",
    body: `
      <p class="lede">전하가 여러 개일 때는 내 전하에 작용하는 각 힘을 구한 뒤 벡터로 더합니다. 이것이 <b>중첩</b>입니다.</p>
      <p>+${f(M.LINE.q0 / M.uC, 1)} μC의 시험전하가 ${cm(M.LINE.D)} cm 떨어진 A(+${M.LINE.qA / M.uC} μC)와 B(+${M.LINE.qB / M.uC} μC) 사이에 있습니다. 두 전하 모두 시험전하를 밀어냅니다. 두 힘이 평형을 이루는 곳은</p>
      <div class="eq sm">${tex(String.raw`\frac{kq_A}{x^2} = \frac{kq_B}{(d - x)^2} \quad\Rightarrow\quad x = ${cm(M.LINE.xEq)}\ \text{cm}`)}</div>
      <p>평형점은 항상 <b>더 작은 전하 쪽에 더 가깝습니다</b>. 두 전하 사이에 있지 않을 수도 있습니다. B를 음전하로 바꾸면 B 바깥쪽 ${cm(M.LINE.xEqUnlike)} cm로 옮겨 갑니다.</p>
      <div class="charts">${chart({ ...R.line, xlabel: "위치 x (cm)", ylabel: "q₀가 받는 알짜힘 (N)", cursor: 'line', label: "위치에 따른 시험전하의 알짜힘, 평형점에서 0을 지남",
        series: [{ pts: curve(10, 40, x => Math.max(Math.min(M.lineForces(x / 100).net[0], 0.3), -0.4)) }], marks: [[M.LINE.xEq * 100, 0, `${cm(M.LINE.xEq)} cm`, 6, -8]] })}</div>
      <p class="hintline">힘은 0.01 N당 ${f(F_SCALE.line, 0)} cm. 클릭하면 시험전하가 평형점에 놓입니다.</p>`,
    cam: { target: at('line', 0, 0.3), az: -10, el: 8, dist: 15.5 }, lit: 'line', scene: 'line', look: {},
    fig: "A와 B 사이의 시험 전하",
  },
  {
    kicker: '9.4', title: "전기장", sub: "단위 전하당 힘",
    body: `
      <p class="lede">전하는 주위 공간을 변화시킵니다. 어디에 놓아도 작은 양의 <b>시험전하</b> <i>q</i><sub>0</sub>는 힘을 받으며, 전기장은 단위 전하당 그 힘입니다.</p>
      <div class="eq">${tex(String.raw`\vec{E} = \frac{\vec{F}}{q_0} = \frac{kQ}{r^2}\,\hat{r}`)}</div>
      <p><b>r̂</b>는 <i>Q</i>에서 멀어지는 방향입니다. +<i>Q</i>이면 전기장이 바깥쪽을, −<i>Q</i>이면 안쪽을 향합니다. 단위는 N/C입니다.</p>
      <table class="data">
        <tr><td><b>전기력선</b></td><td>방향을 나타내며, 촘촘할수록 세기가 큽니다. +에서 시작해 −에서 끝납니다</td></tr>
        <tr><td><b>전기장 벡터</b></td><td>크기도 나타냅니다: 10, 20, 30 cm에서 ${f(M.pointMag(M.POINT.Q, 0.1), 0)}, ${f(M.pointMag(M.POINT.Q, 0.2), 0)}, ${f(M.pointMag(M.POINT.Q, 0.3), 0)} N/C</td></tr>
      </table>
      <div class="charts">${chart({ ...R.field, xlabel: "거리 r (cm)", ylabel: "E (kN/C)", cursor: 'field', label: "거리에 따른 전기장의 세기, 1/r²에 비례하여 감소",
        series: [{ cls: 'curve total', pts: curve(5, 35, x => clip(M.pointMag(M.POINT.Q, x / 100) / 1000, 4)) }] })}</div>
      <p class="hintline">각 전하를 따로 그렸으며 실제 크기의 ${S}배, E는 100 N/C당 ${cm(E_SCALE.field * 100)} cm. +${f(M.POINT.q0 / M.nC, 1)} nC 시험전하가 받는 힘은 E와 같은 길이로 그렸습니다. 클릭하면 r̂가 나옵니다.</p>`,
    cam: { target: at('field', 0, 0.4), az: -8, el: 8, dist: 35 }, lit: 'point', scene: 'point', look: {},
    fig: `+${M.POINT.Q / M.nC} nC와 −${M.POINT.Q / M.nC} nC`,
  },
  {
    kicker: '9.5', title: "전기 쌍극자", sub: "전기장은 벡터로 더해진다",
    body: `
      <p class="lede">크기가 같고 부호가 반대인 두 전하 ±<i>q</i>가 2<i>a</i> 떨어져 있습니다. P에서의 <b>E</b>는 각 전하가 만드는 전기장의 벡터 합입니다.</p>
      <p><b>축 위에서는</b> 두 전기장이 같은 직선 위에 있고 가까운 전하가 이깁니다:</p>
      <div class="eq sm">${tex(String.raw`E = \frac{kq}{(x-a)^2} - \frac{kq}{(x+a)^2} = \frac{4kqax}{(x^2-a^2)^2}`)}</div>
      <p><b>수직이등분선 위에서는</b> <i>y</i> 성분은 상쇄되고 <i>x</i> 성분은 더해집니다:</p>
      <div class="eq sm">${tex(String.raw`E = 2 \cdot \frac{kq}{a^2+y^2} \cdot \cos\theta = \frac{2kqa}{(a^2+y^2)^{3/2}}`)}</div>
      <p>멀리서는 각각 ${tex.inline(String.raw`4kqa/x^3`)}와 ${tex.inline(String.raw`2kqa/y^3`)}이 됩니다. 두 전기장이 거의 상쇄되므로 E는 <b>${tex.inline(String.raw`1/r^3`)}</b>로 감소합니다.</p>
      <div class="charts">${chart({ ...R.dipole, xlabel: "중심으로부터의 거리 (cm)", ylabel: "E (kN/C)", cursor: 'dipole', label: "거리에 따른 쌍극자의 축 위와 수직이등분선 위의 전기장, 원거리 근사와 함께",
        series: [{ cls: 'curve total', pts: curve(20, 50, x => clip(M.dipoleAxis(x / 100) / 1000, 2)), tag: [27, 1.0, 'axis'] }, { cls: 'curve trend', pts: curve(20, 50, x => clip(4 * M.K * M.DIPOLE.q * M.DIPOLE.a / (x / 100) ** 3 / 1000, 2)) },
          { cls: 'curve total', pts: curve(10, 50, x => clip(M.dipoleBisector(x / 100) / 1000, 2)), tag: [15.5, 0.75, 'bisector'] }, { cls: 'curve trend', pts: curve(14, 50, x => clip(2 * M.K * M.DIPOLE.q * M.DIPOLE.a / (x / 100) ** 3 / 1000, 2)) }] })}</div>
      <p class="hintline">점선: 1/r³. 실제 크기의 ${S}배, E는 100 N/C당 ${cm(E_SCALE.dipole * 100)} cm. 클릭하면 E를 E₊와 E₋로 나눕니다.</p>`,
    cam: { target: at('dipole', -0.6, 0.2), az: -10, el: 8, dist: 19 }, lit: 'dipole', scene: 'dipole', look: {},
    fig: `±${M.DIPOLE.q / M.nC} nC, ${cm(2 * M.DIPOLE.a)} cm 간격`,
  },
  {
    kicker: '9.6', title: "대전된 막대", sub: "조각들을 모두 더한다",
    body: `
      <p class="lede">막대를 조각 d<i>x</i>로 자르면 각 조각의 전하는 d<i>q</i> = λ d<i>x</i>입니다(${tex.inline(String.raw`\lambda = Q/L`)} = ${f(M.RODE.lambda / M.nC, 0)} nC/m). 각 조각은 점전하이므로 적분합니다.</p>
      <p><b>축 위에서</b>, 끝에서 <i>a</i>만큼 떨어진 점:</p>
      <div class="eq sm">${tex(String.raw`E = \int_a^{a+L} \frac{k\lambda\,dx}{x^2} = k\lambda\left[\frac{1}{a} - \frac{1}{a+L}\right] = \frac{kQ}{a(a+L)}`)}</div>
      <p><b>수직이등분선 위에서</b>, 가운데 위 <i>a</i>인 점에서는 <i>x</i> 성분이 상쇄됩니다:</p>
      <div class="eq sm">${tex(String.raw`E = \int \frac{k\lambda a\,dx}{(x^2+a^2)^{3/2}} = \frac{kQ}{a\sqrt{L^2/4 + a^2}}`)}</div>
      <p>멀리서(<i>a</i> ≫ <i>L</i>) 둘 다 점전하의 전기장 ${tex.inline(String.raw`kQ/a^2`)}가 됩니다. 가운데 가까이에서(<i>a</i> ≪ <i>L</i>)는 ${tex.inline(String.raw`2k\lambda/a`)}입니다.</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "거리 a (cm)", ylabel: "E (kN/C)", cursor: 'rod', label: "거리에 따른 막대의 축 위와 수직이등분선 위의 전기장, 점전하의 전기장과 함께",
        series: [{ cls: 'curve total', pts: curve(2, 40, x => clip(M.rodAxis(x / 100) / 1000, 4)), tag: [3.5, 1.5, 'axis'] }, { cls: 'curve total', pts: curve(3, 40, x => clip(M.rodBisector(x / 100) / 1000, 4)), tag: [13, 2.0, 'bisector'] },
          { cls: 'curve trend', pts: curve(10, 40, x => clip(M.K * M.RODE.Q / (x / 100) ** 2 / 1000, 4)), tag: [24, 0.75, 'kQ/a²'] }] })}</div>
      <p class="hintline">실제 크기의 ${S}배, E는 100 N/C당 ${cm(E_SCALE.rod * 100)} cm. 클릭하면 막대를 ${M.RODE.slices}개의 조각으로 자릅니다.</p>`,
    cam: { target: at('rod', 0, 1.0), az: -10, el: 8, dist: 21 }, lit: 'rod', scene: 'rod', look: {},
    fig: `${cm(M.RODE.L)} cm 막대 위의 +${M.RODE.Q / M.nC} nC`,
  },
  {
    kicker: '9.7', title: "전하를 띤 고리", sub: "그리고 원판",
    body: `
      <p class="lede">고리의 모든 조각은 축 위의 점 P에서 같은 거리에 있습니다. 옆 방향 성분은 상쇄되고 각 조각의 ${tex.inline(String.raw`\cos\varphi = z/\sqrt{z^2+R^2}`)}만 남습니다.</p>
      <div class="eq sm">${tex(String.raw`E = \int_0^{2\pi} k\lambda R\,d\theta \cdot \frac{z}{(z^2+R^2)^{3/2}} = \frac{kQz}{(z^2+R^2)^{3/2}}`)}</div>
      <p>중심에서는 0이고, 멀리서는 ${tex.inline(String.raw`kQ/z^2`)}이며, 그 사이 ${tex.inline(String.raw`z = R/\sqrt{2}`)} = ${f(M.RING_ZMAX * 100, 1)} cm에서 최댓값을 가집니다.</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "축을 따른 거리 z (cm)", ylabel: "E (kN/C)", cursor: 'ring', label: "축을 따른 고리의 전기장: 중심에서 0, 최댓값을 지난 뒤 감소",
        series: [{ cls: 'curve total', pts: curve(0, 60, x => M.ringAxis(x / 100) / 1000) }, { cls: 'curve trend', pts: curve(31, 60, x => clip(M.K * M.RING.Q / (x / 100) ** 2 / 1000, 1.5)), tag: [44, 0.55, 'kQ/z²'] }], marks: [[M.RING_ZMAX * 100, M.ringAxis(M.RING_ZMAX) / 1000, 'R/√2', 6, -6]] })}</div>
      <p><b>원판</b>은 고리를 쌓은 것입니다. d<i>q</i> = σ 2π<i>r</i> d<i>r</i>:</p>
      <div class="eq sm">${tex(String.raw`E = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{z}{\sqrt{z^2+R^2}}\right)`)}</div>
      <p>중심 바로 위에서는 ${tex.inline(String.raw`\sigma/2\varepsilon_0`)}이며 0이 아닙니다. P 바로 아래에 전하가 있기 때문입니다.</p>
      <p class="hintline">실제 크기의 ${S}배, E는 100 N/C당 ${cm(E_SCALE.ring * 100)} cm, d<i>E</i>는 ×2. 클릭하면 조각이 나옵니다.</p>`,
    cam: { target: at('ring', -0.4, 0.5), az: -30, el: 12, dist: 20 }, lit: 'ring', scene: 'ring', look: {},
    fig: `고리 위의 +${(M.RING.Q / M.nC).toFixed(0)} nC, R = ${cm(M.RING.R)} cm`,
  },
  {
    kicker: '9.8', title: "균일한 전기장", sub: "다시 보는 포물선 운동",
    body: `
      <p class="lede">크고 반대 부호로 대전된 두 판 사이에서는 전기장이 어디서나 같고 +에서 −를 향합니다. 그 안의 전하는 일정한 힘을 받아 던져진 공처럼 움직입니다.</p>
      <div class="eq">${tex(String.raw`F = qE = ma`)}</div>
      <p>전자가 ${sci(M.PLATES.v0, 1)} m/s로 들어옵니다. <i>E</i> = ${M.PLATES.E} N/C입니다. 전자가 받는 힘은 <b>E</b>의 <i>반대</i> 방향, 즉 + 극판 쪽입니다.</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`a = eE/m_e`)}</td><td>${sci(M.PLATES.a)} m/s², 위쪽</td></tr>
        <tr><td>${tex.inline(String.raw`t = L/v_0`)}</td><td>${cm(M.PLATES.L)} cm 극판 사이에서 ${f(M.PLATES.tCross * 1e9, 1)} ns</td></tr>
        <tr><td>${tex.inline(String.raw`y = \tfrac12 at^2`)}</td><td>${f(M.PLATES.yExit * 1000, 2)} mm, 나가는 각도 ${f(M.PLATES.angle, 1)}°</td></tr>
      </table>
      <p>양성자는 반대쪽으로 휘며 ${f(M.MP / M.ME, 0)}배 덜 휩니다: ${f(M.PLATES.yProton * 1e6, 1)} μm.</p>
      <div class="charts">${chart({ ...R.plates, xlabel: "x (cm)", ylabel: "y (mm)", cursor: 'plates', label: "전자의 경로: 극판 사이에서는 포물선, 그 뒤에는 직선",
        series: [{ pts: curve(0, M.PLATES.run, t => [M.electron(t).x * 100, M.electron(t).y * 1000]).map(p => p[1]) }, { cls: 'curve trend', pts: [[M.PLATES.L * 100, 0], [M.PLATES.L * 100, 14]], tag: [M.PLATES.L * 100 - 3.6, 12, "극판의 끝"] }] })}</div>
      <p class="hintline">약 10⁹배 느리게, 실제 크기의 ${PL.S}배, E는 kN/C당 ${f(PL.E * 100 * 1000, 0)} cm. 클릭하면 v<sub>x</sub>, v<sub>y</sub>가 나옵니다.</p>`,
    cam: { target: at('plates', -0.1, 0.5), az: -10, el: 5, dist: 17 }, lit: 'plates', scene: 'plates', look: {},
    fig: "대전된 극판 사이의 전자",
  },
];

// ---------- click a scene: what it breaks into ----------
const ind = s => s.induce;
export const PLATES = {
  atoms: { text: `세 입자 모두 핵이 같습니다. 양성자 6개, +6<i>e</i>입니다. 음이온은 전자를 하나 더 얻었으며 여기서는 따로 빼서 그렸습니다. 양이온은 전자를 하나 잃었으며 윤곽선이 빈자리를 나타냅니다. 알짜 전하는 항상 (양성자 수 − 전자 수) × <i>e</i>입니다. (만화 같은 그림입니다. 실제 원자의 지름은 약 10⁻¹⁰ m이고 핵은 그보다 100 000배 작으며, 전자는 행성처럼 궤도를 돌지 않습니다.)`,
    facts: () => M.ATOMS.map(a => [a.name, `${a.p} − ${a.e} = ${a.p - a.e >= 0 ? (a.p - a.e ? '+' : '') : '−'}${Math.abs(a.p - a.e)} e = ${a.p === a.e ? '0' : (a.p > a.e ? '+' : '−') + sci(M.QE)} C`]) },
  induce: { text: `구슬의 크기는 구 표면의 전하 밀도 σ를 나타냅니다. 막대를 가까이 대고 아무것도 연결하지 않으면 σ는 가까운 쪽이 +, 먼 쪽이 −이지만 합은 여전히 0입니다. 전자가 이동했을 뿐입니다. 접지하면 먼 쪽의 전자가 빠져나갑니다. 남은 전하는 막대가 붙잡고 있다가 막대가 떠나면 고르게 퍼집니다.`,
    facts: s => { const st = ind(s); return [['stage', st.stage], ["막대 끝에서 중심까지", st.rod ? `${cm(st.dTip)} cm` : 'gone'], ["구의 알짜 전하", `${f(st.Qnet / M.nC)} nC`], ["접지 후", `−Σ q R/d = +${f(M.QG / M.nC)} nC`]]; } },
  balloon: { text: `벽은 절연체이므로 전자가 분자를 떠날 수 없습니다. 각 분자는 − 쪽 끝이 + 풍선을 향하도록 늘어날 뿐입니다. − 쪽 끝이 더 가까워서 인력이 + 쪽 끝의 척력보다 크고, 풍선은 끌려갑니다. 여기서 늘어나는 정도는 풍선의 전기장이 커질수록 커집니다.`,
    facts: s => { const g = s.balloonGap, r = g + M.BALLOON.r; return [["풍선의 전하", `+${M.BALLOON.q / M.nC} nC`], ["벽까지의 간격", `${f(g * 100, 1)} cm`], ["벽에서 풍선의 전기장", `${kNC(M.K * M.BALLOON.q / (r * r))} kN/C`]]; } },
  coulomb: { text: `아래에는 같은 거리의 같은 부호 쌍이 있으며 서로 밀어냅니다. +4 μC 전하는 두 쌍 모두에서 더 작은 전하와 같은 크기의 힘을 받습니다. 힘의 크기는 곱 q₁q₂가 정하고, 부호는 끌어당기는지 밀어내는지를 정합니다.`,
    facts: s => { const r = s.pairR; return [['r', `${f(r * 100, 1)} cm`], ["F = k|q₁q₂|/r²", `${f(pairF(r))} N`], ["2r에서의 F", `${f(pairF(2 * r))} N (¼)`], ["다른 부호의 쌍", 'attract'], ["같은 부호의 쌍", 'repel']]; } },
  line: { text: `x<sub>eq</sub>에 놓으면 두 힘이 크기가 같고 방향이 반대여서 빨간 알짜힘이 사라집니다. 어느 쪽으로든 조금 밀면 가까운 전하가 도로 밀어내므로, 이 직선 위에서는 안정한 점입니다. 풀이 순서: (1) 각 힘의 방향으로 평형이 가능한 위치를 정한다. (2) 두 힘을 같다고 놓고 거리를 구한다. (3) 더 작은 전하에 더 가까운지 확인한다.`,
    facts: () => { const r = M.lineForces(M.LINE.xEq); return [["x<sub>eq</sub>", `A에서 ${cm(M.LINE.xEq)} cm`], ["그곳에서의 F<sub>A</sub>", `${f(r.FA[0], 3)} N →`], ["그곳에서의 F<sub>B</sub>", `${f(-r.FB[0], 3)} N ←`], ['net', `${f(Math.abs(r.net[0]), 3)} N`]]; } },
  point: { text: `시험전하가 20 cm에서 멈춥니다. r̂(회색)는 길이가 1인 단위 벡터로, 전하에서 시험전하를 지나 바깥쪽을 향합니다. 전기장은 r̂의 ${tex.inline(String.raw`kQ/r^2`)}배입니다. −Q이면 같은 식에서 −r̂가 나오므로, 양의 시험전하가 받는 힘은 안쪽을 향합니다.`,
    facts: () => { const r = 0.2, E = M.pointMag(M.POINT.Q, r); return [['r', `${f(r * 100, 1)} cm`], ["E = kQ/r²", `${f(E, 0)} N/C`], ["F = q₀E", `${sci(M.POINT.q0 * E)} N`], ['r̂', `(cos 22.5°, sin 22.5°) = (${f(Math.cos(M.POINT.ang))}, ${f(Math.sin(M.POINT.ang))})`]]; } },
  dipole: { text: `각 P에서 가는 화살표는 E₊(+q에서 멀어지는 방향)와 E₋(−q를 향하는 방향)입니다. 축 위에서는 서로 반대 방향이며 가까운 쪽이 이깁니다. 수직이등분선 위에서는 크기가 같아서 회색 y 성분은 상쇄되고 x 성분은 더해집니다. 어떤 전하 배치에서든 풀이 순서: (1) P에서 각 전하의 전기장을 구한다. (2) 대칭으로 상쇄되는 성분을 찾는다. (3) 변의 길이로 sin과 cos를 써서 나머지를 계산한다. (4) 더한다.`,
    facts: s => { const x = s.dipoleX, y = s.dipoleY, a = M.DIPOLE.a, k = M.K * M.DIPOLE.q; return [["축 위: E₊ − E₋", `${f(k / (x - a) ** 2, 0)} − ${f(k / (x + a) ** 2, 0)} = ${f(M.dipoleAxis(x), 0)} N/C`], ["수직이등분선 위: 각각", `${f(k / (a * a + y * y), 0)} N/C`], ["수직이등분선 위: 2E cos θ", `${f(M.dipoleBisector(y), 0)} N/C`]]; } },
  rod: { text: `두 P가 모두 가까이 이동합니다. 막대를 ${M.RODE.slices}개의 조각으로 나누었고, 각 조각은 점전하 Q/${M.RODE.slices}입니다. 위쪽 P에서 각 조각의 dE 화살표는 대칭으로 퍼지므로 옆 방향 성분이 상쇄됩니다. 이 벡터 합은 이미 적분에 가깝고, 조각을 더 많이 더 얇게 나눌수록 정확해집니다. 수직이등분선 위에서 적분은 ${tex.inline(String.raw`\int \frac{x\,dx}{(x^2+a^2)^{3/2}} = -\frac{1}{(x^2+a^2)^{1/2}}`)}를 쓰며, 대칭인 구간에서 E<sub>x</sub> = 0이 되고, E<sub>y</sub>에는 ${tex.inline(String.raw`\int \frac{dx}{(x^2+a^2)^{3/2}} = \frac{x}{a^2(x^2+a^2)^{1/2}}`)}을 씁니다.`,
    facts: () => { const b = M.RODE.b0, sum = M.sumE(M.rodSlices(M.RODE.slices), [0, b, 0])[1]; return [["a (수직이등분선)", `${f(b * 100, 1)} cm`], [`${M.RODE.slices}개 조각의 합`, `${f(sum, 0)} N/C`], ['integral', `${f(M.rodBisector(b), 0)} N/C`], ['sideways', "0, 상쇄됨"]]; } },
  ring: { text: `P가 최댓값인 ${tex.inline(String.raw`z = R/\sqrt{2}`)}에서 멈춥니다. ${M.RING.beads}개의 조각 각각은 고리에서 자신의 직선(점선)을 따라 dE를 만듭니다. 고리를 따라 옆 방향 성분은 사방을 향해 상쇄되고, 축 방향 성분은 모두 더해집니다. 각 조각은 <i>r</i>과 cos φ가 같으므로 θ에 대한 적분은 2π일 뿐입니다: ${tex.inline(String.raw`E = \frac{2\pi k\lambda Rz}{(z^2+R^2)^{3/2}} = \frac{kQz}{(z^2+R^2)^{3/2}}`)}. 원판은 <i>r</i> = 0부터 <i>R</i>까지 이 고리들을 ${tex.inline(String.raw`\int \frac{r\,dr}{(z^2+r^2)^{3/2}} = -\frac{1}{(z^2+r^2)^{1/2}}`)}로 적분합니다.`,

    facts: () => { const z = M.RING_ZMAX, dEm = M.K * M.RING.Q / M.RING.beads / (z * z + M.RING.R ** 2); return [['z', `${f(z * 100, 1)} cm`], ["각각의 dE", `${f(dEm, 0)} N/C`], ["cos φ", f(z / Math.hypot(z, M.RING.R), 3)], ["E = Σ dE cos φ", `${f(M.ringAxis(z), 0)} N/C`]]; } },
  plates: { text: `회색으로 나타낸 속도의 두 성분. v<sub>x</sub>는 변하지 않고, v<sub>y</sub>는 전자가 극판 사이에 있는 동안 일정하게 커지다가 그 뒤로는 두 성분 모두 일정하다. 전기장이 중력 역할을 하는 포물체 운동이다. 스트로보 윤곽은 같은 시간 간격으로 찍은 것이다.`,
    facts: s => { const e = M.electron(s.plates.t); return [['t', `${f(s.plates.t * 1e9, 2)} ns`], ["v<sub>x</sub>", `${sci(e.vx)} m/s`], ["v<sub>y</sub>", `${sci(Math.max(e.vy, 1))} m/s`], ['y', `${f(e.y * 1000, 2)} mm`]]; } },
};

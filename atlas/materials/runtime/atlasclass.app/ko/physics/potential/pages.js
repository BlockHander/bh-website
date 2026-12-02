// Chapter 11, page by page (after the AP Physics C E&M organizer, Unit 3). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS as ST, SC } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const BLUE = COLOR.blue;
const uJ = J => f(J * 1e6, 3);

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, zero = false, extra = '' }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" style="fill:none${s.color ? `;stroke:${s.color}` : ''}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.color ? ` style="fill:${s.color}"` : ''}>${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>
    ${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>` : ''}${paths}${mk}${extra}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, color]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${color ? ` style="fill:${color}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// chart ranges, shared with the live cursors in main.js
export const R = {
  pair: { x0: 10, x1: 40, y0: -1, y1: 1 },
  square: { x0: 0, x1: 4.8, y0: 0, y1: 1.2 },
  uniform: { x0: 0, x1: 20, y0: -12, y1: 0 },
  hill: { x0: 0, x1: 0.4, y0: 0, y1: 200 },
  rod: { x0: 0, x1: 0.4, y0: 0, y1: 300 },
  ring: { x0: 0, x1: 0.25, y0: 0, y1: 250 },
  sphV: { x0: 0, x1: 0.4, y0: 0, y1: 300 },
  sphE: { x0: 0, x1: 0.4, y0: 0, y1: 2 },
  accel: { x0: 0, x1: 6, y0: 0, y1: 6 },
};

const Ulike = M.pair(M.PAIR.run, 1), Uunl = M.pair(M.PAIR.run, -1);
const steps = [0, 1, 2, 3].map(M.sqStep);
const dipAxis = M.VdipAxis(M.DIP.axisX), rodA = M.VrodAxis(0.1), rodB = M.VrodBis(M.ROD.bisA);
// split a sampled curve into the runs that stay inside ±lim (it blows up at each charge)
const runs = (pts, lim) => pts.reduce((out, p, i) => { if (Math.abs(p[1]) > lim || !isFinite(p[1])) return out; if (i && Math.abs(pts[i - 1][1]) <= lim && out.length) out.at(-1).push(p); else out.push([p]); return out; }, []);

export const PAGES = [
  {
    kicker: "11장", title: "전기 퍼텐셜 에너지", sub: "두 전하 사이에 저장된 일",
    body: `
      <p class="lede">같은 부호의 전하를 다른 전하 쪽으로 밀면 반발력에 맞서 일을 하게 됩니다. 그 일은 <b>전기 퍼텐셜 에너지</b>로 저장됩니다.</p>
      <div class="eq">${tex(String.raw`U = \frac{kq_1q_2}{r}`)}</div>
      <p>전하들이 무한히 멀리 떨어져 있을 때 <i>U</i> = 0입니다. +2 nC을 +4 nC으로부터 ${M.PAIR.r0 * 100} cm에서 ${M.PAIR.r1 * 100} cm까지 가져오려면 ${uJ(Ulike.W)} μJ이 듭니다. 다른 부호의 전하는 서로 끌어당기므로 <i>U</i>는 <b>음수</b>이고 가까워질수록 감소합니다. <i>U</i>는 스칼라이며, 전하의 부호가 그 부호를 결정합니다.</p>
      <div class="charts">${chart({ ...R.pair, zero: true, xlabel: "거리 r (cm)", ylabel: "U (μJ)", cursors: [['pairL'], ['pairU', BLUE]], label: "같은 부호 쌍과 다른 부호 쌍의 거리에 따른 퍼텐셜 에너지",
        series: [{ pts: samples(60, 10, 40, r => M.Upair(M.PAIR.q1, M.PAIR.q2, r / 100) * 1e6), tag: [24, 0.38, "같은 부호: U > 0"] }, { color: BLUE, pts: samples(60, 10, 40, r => M.Upair(M.PAIR.q1, -M.PAIR.q2, r / 100) * 1e6), tag: [24, -0.18, "다른 부호: U < 0"] }] })}</div>
      <p class="hintline">클릭하면 경로를 단계별로 보여 주며, 각 단계에서 <i>F</i>Δ<i>r</i>씩 더해집니다. 1칸 = 10 cm, 힘은 μN당 ${(SC.F * 10).toFixed(1)} cm입니다.</p>`,
    cam: { target: [ST.pair + 0.2, 0.3, 0], az: -12, el: 32, dist: 16 }, lit: 'pair', scene: 'pair', look: {},
    fig: "가까워지는 같은 부호 쌍과 다른 부호 쌍",
  },
  {
    kicker: '11.1', title: "전하 모으기", sub: "모든 쌍을 더한다",
    body: `
      <p class="lede">전하 무리의 에너지는 전하를 무한히 먼 곳에서 하나씩 가져오는 데 필요한 일입니다.</p>
      <table class="data">
        <tr><td><i>q</i><sub>1</sub></td><td>아직 아무것도 없음</td><td>0</td></tr>
        <tr><td><i>q</i><sub>2</sub></td><td>${tex.inline(String.raw`kq^2/a`)}</td><td>${uJ(steps[1])} μJ</td></tr>
        <tr><td><i>q</i><sub>3</sub></td><td>${tex.inline(String.raw`kq^2/a + kq^2/\sqrt{2}\,a`)}</td><td>${uJ(steps[2])} μJ</td></tr>
        <tr><td><i>q</i><sub>4</sub></td><td>${tex.inline(String.raw`2kq^2/a + kq^2/\sqrt{2}\,a`)}</td><td>${uJ(steps[3])} μJ</td></tr>
      </table>
      <div class="eq">${tex(String.raw`U = \frac{4kq^2}{a} + \frac{2kq^2}{\sqrt2\,a} = ${uJ(M.SQ.U)}\ \mu\text{J}`)}</div>
      <p>+2 nC 전하 네 개, <i>a</i> = ${M.SQ.a * 100} cm. 쌍은 여섯 개이며, 순서는 상관없습니다.</p>
      <div class="charts">${chart({ ...R.square, xlabel: "시간 (s)", ylabel: "전하 집단의 U (μJ)", cursors: [['square']], label: "전하가 하나씩 도착할 때 전하 무리의 에너지",
        series: [{ pts: samples(240, 0, M.SQ.run, t => M.square(t).U * 1e6) }] })}</div>
      <p class="hintline">정사각형을 클릭하면 여섯 쌍을 볼 수 있습니다.</p>`,
    cam: { target: [ST.square, 0.3, 0], az: -12, el: 40, dist: 15 }, lit: 'square', scene: 'square', look: {},
    fig: "전하 네 개, 쌍 여섯 개",
  },
  {
    kicker: '11.2', title: "전위", sub: "단위 전하당 에너지",
    body: `
      <p class="lede"><b>전위</b> <i>V</i>는 단위 전하당 위치 에너지이며 단위는 볼트(J/C)입니다. 그곳에 놓인 전하 <i>q</i>는 <i>U</i> = <i>qV</i>를 가집니다.</p>
      <div class="eq">${tex(String.raw`\Delta V = -\int_A^B \vec{E}\cdot d\vec{s}`)}</div>
      <p>각 구간 d<b><i>s</i></b> 중 <b><i>E</i></b>를 따르는 성분만 셈에 들어갑니다. <i>E</i> = ${M.UNI.E} N/C일 때 A → B는 <b><i>E</i></b>에 수직으로 지나가므로 0을 더하고, B → C는 그 방향으로 0.2 m이므로 −${M.UNI.E} × 0.2 = <b>−10 V</b>입니다. A → C를 곧바로 가도 같은 값이 나옵니다. <b>따라</b> <b><i>E</i></b>의 방향으로 움직이면 <i>V</i>는 줄어듭니다. 옅은 면은 <b>등전위면</b>이며 <b><i>E</i></b>와 직각을 이룹니다. <i>E</i> = 4<i>x</i>일 때 ${tex.inline(String.raw`-\int_0^4 4x\,dx`)} = ${M.VARY.dV} V입니다.</p>
      <div class="charts">${chart({ ...R.uniform, xlabel: "E 방향 거리 (cm)", ylabel: "V (볼트)", cursors: [['uni']], label: "전기장을 따른 거리에 대한 전위", series: [{ pts: [[0, 0], [20, -10]] }] })}</div>
      <p class="hintline">클릭하면 A → C가 작은 구간 d<b><i>s</i></b>로 나뉩니다. <b><i>E</i></b>: 한 칸이 25 N/C입니다.</p>`,
    cam: { target: [ST.uniform, 0.4, 0.2], az: -18, el: 34, dist: 19 }, lit: 'uniform', scene: 'uniform', look: {},
    fig: "E = 50 N/C; A에서 C까지 10 V 감소",
  },
  {
    kicker: '11.3', title: "전위의 언덕", sub: "V = kq/r, 그리고 E = −∇V",
    body: `
      <p class="lede">점전하 주위에서는 각 구간의 반지름 방향 성분만 기여합니다, <b>r̂</b> · d<b><i>s</i></b> = d<i>r</i>:</p>
      <div class="eq">${tex(String.raw`\Delta V = -\int \frac{kq}{r^2}\,dr = kq\left(\frac{1}{r_B} - \frac{1}{r_A}\right)`)}</div>
      <p>무한대에서부터, ${tex.inline(String.raw`V = kq/r`)}이며, +1 nC에 대해 높이로 그렸습니다. 원은 30 V마다의 등전위선이며, 언덕이 가파른 곳에서 촘촘해집니다. <b><i>E</i></b>는 바로 내리막 방향을 가리키고 크기는 기울기와 같습니다: <b><i>E</i></b> = −∇<i>V</i>, 즉 <i>E</i> = ${tex.inline(String.raw`-dV/dr`)}.</p>
      <div class="charts">${chart({ ...R.hill, xlabel: "거리 r (m)", ylabel: "V (볼트)", cursors: [['hill']], label: "거리에 대한 전위와 탐침에서의 접선",
        series: [{ pts: samples(80, 0.045, 0.4, r => M.Vpoint(M.HILL.Q, r)) }], extra: `<path class="trend" style="fill:none" data-tangent="hill" d=""/>` })}</div>
      <p class="live" id="hilllive"></p>
      <p class="hintline">클릭하면 언덕이 지도에서 떠오릅니다. 높이: 한 칸이 60 V(150 V 위에서는 반올림); <b><i>E</i></b>: 한 칸이 kN/C.</p>`,
    cam: { target: [ST.hill, 0.9, 0], az: -18, el: 30, dist: 25 }, lit: 'hill', scene: 'hill', look: {},
    fig: "높이 = 전위; 화살표는 내리막으로 향한다",
  },
  {
    kicker: '11.4', title: "전기 쌍극자", sub: "전위는 숫자로 더해진다",
    body: `
      <p class="lede">전위는 스칼라입니다: 여러 전하가 있으면 각각의 ${tex.inline(String.raw`kq/r`)}을(를) 부호와 함께 더하면 됩니다. 성분 계산은 필요 없습니다.</p>
      <div class="eq">${tex(String.raw`V_\text{axis} = -\frac{2akq}{x^2 - a^2}`)}</div>
      <p>±1 nC, ${2 * M.DIP.a * 100} cm 간격이면 ${tex.inline(String.raw`kq/(x + a) - kq/(x - a)`)}이며, 언덕 옆에 우물이 있는 모양입니다. ${M.DIP.axisX * 100} cm 떨어진 P에서 <i>V</i> = ${f(dipAxis, 1)} V입니다. 수직이등분선 위의 모든 점은 두 전하에서 같은 거리이므로 <i>V</i> = <b>0</b>이지만 <b><i>E</i></b>는 0이 아닙니다. 같은 부호의 두 전하에서는 이등분선 위의 <i>V</i>가 0이 아니며, 중점에서 최대가 됩니다.</p>
      <div class="charts">${chart({ x0: -0.36, x1: 0.36, y0: -200, y1: 200, zero: true, xlabel: "축을 따른 위치 (m)", ylabel: "축 위의 V (볼트)", label: "쌍극자 축을 따른 전위",
        series: runs(samples(720, -0.36, 0.36, x => M.Vdip([x, 0, 0])), 200).map(pts => ({ pts })),
        marks: [[M.DIP.axisX, dipAxis, `P: ${f(dipAxis, 0)} V`, 6, 16]] })}</div>
      <p class="hintline">클릭하면 P와 P′에서 각 전하의 기여를 볼 수 있습니다. 높이: 한 칸이 60 V. 파란색: 모형에서 추적한 전기력선.</p>`,
    cam: { target: [ST.dipole, 0, 0], az: -14, el: 30, dist: 24 }, lit: 'dipole', scene: 'dipole', look: {},
    fig: "언덕, 우물, 그리고 그 사이의 V = 0",
  },
  {
    kicker: '11.5', title: "대전된 막대", sub: "모든 dq를 더한다",
    body: `
      <p class="lede">퍼져 있는 전하를 작은 조각 d<i>q</i>로 나누면 각각 ${tex.inline(String.raw`k \,dq/r`)}을(를) 더하며, 이를 적분합니다.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\lambda = Q/L`)}, ${tex.inline(String.raw`dq = \lambda\,dx`)}</td><td>${f(M.ROD.lam * 1e9, 0)} nC/m</td></tr>
        <tr><td>P, 축 위: ${tex.inline(String.raw`k\lambda \ln((a + L)/a)`)}</td><td>${f(rodA, 1)} V</td></tr>
        <tr><td>P′, 수직이등분선 위: ${tex.inline(String.raw`k\lambda \ln[(L + s)/(-L + s)]`)}</td><td>${f(rodB, 1)} V</td></tr>
      </table>
      <p>+3 nC이 ${M.ROD.L * 100} cm에 걸쳐 있고, <i>a</i> = 10 cm에서의 값이며, ${tex.inline(String.raw`\int \,dx/\sqrt{x^2 + a^2} = \ln(x + \sqrt{x^2 + a^2})`)}에서 ${tex.inline(String.raw`s = \sqrt{L^2 + 4a^2}`)}을(를) 구합니다. 멀리서는 막대가 점전하처럼 작용합니다(점선).</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "끝에서의 거리 a (m)", ylabel: "P에서의 V (볼트)", cursors: [['rod']], label: "막대의 축 위 전위와 거리의 관계",
        series: [{ pts: samples(60, 0.04, 0.4, M.VrodAxis), tag: [0.09, 175, 'rod'] }, { cls: 'trend', pts: samples(60, 0.04, 0.4, a => M.K * M.ROD.Q / (a + M.ROD.L / 2)), tag: [0.2, 95, "kQ/(a + L/2)"] }] })}</div>
      <p class="hintline">막대를 클릭하면 12개의 조각 d<i>q</i>로 나뉩니다.</p>`,
    cam: { target: [ST.rod - 0.5, 1.6, 0], az: -12, el: 14, dist: 15 }, lit: 'rod', scene: 'rod', look: {},
    fig: "λ = 10 nC/m; P는 축을 따라 움직인다",
  },
  {
    kicker: '11.6', title: "고리, 원호, 원판", sub: "모든 dq가 같은 거리에 있을 때",
    body: `
      <p class="lede">고리나 호의 중심에서는 모든 d<i>q</i>가 같은 거리 <i>R</i>에 있으므로 ${tex.inline(String.raw`V_c = (k/R)\int dq = kQ/R`)}입니다.</p>
      <table class="data eqs">
        <tr><td>고리, 축 위</td><td>${tex.inline(String.raw`kQ/\sqrt{R^2 + z^2}`)}</td></tr>
        <tr><td>원판, ${tex.inline(String.raw`dq = \sigma\cdot 2\pi r\,dr`)}</td><td>${tex.inline(String.raw`2\pi k\sigma(\sqrt{R^2 + z^2} - z)`)}</td></tr>
        <tr><td>원판 중심, ${tex.inline(String.raw`\sigma = Q/\pi R^2`)}</td><td>${tex.inline(String.raw`2kQ/R`)}</td></tr>
      </table>
      <p>각각 +2 nC, <i>R</i> = ${M.RING.R * 100} cm. 고리와 반고리의 중심: ${f(M.Varc0, 1)} V. 원판 중심: ${f(M.Vdisc(0), 1)} V로 두 배인데, 같은 전하가 더 가까이 있기 때문입니다.</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "축을 따른 거리 z (m)", ylabel: "V (볼트)", cursors: [['ring'], ['disc', BLUE]], label: "고리와 원판의 축 위 전위",
        series: [{ color: BLUE, pts: samples(60, 0, 0.25, M.Vdisc), tag: [0.1, 160, 'disc'] }, { pts: samples(60, 0, 0.25, M.Vring), tag: [0.1, 70, 'ring'] }, { cls: 'trend', pts: samples(40, 0.075, 0.25, z => M.K * M.RING.Q / z), tag: [0.17, 112, 'kQ/z'] }] })}</div>
      <p class="hintline">고리, 호, 원판을 클릭하면 조각 d<i>q</i>로 나뉩니다.</p>`,
    cam: { target: [ST.ring - 1.4, 1.8, 0], az: -32, el: 12, dist: 29 }, lit: 'ring', scene: 'ring', look: {},
    fig: "중심에서 kQ/R; P는 축 위에 있다",
  },
  {
    kicker: '11.7', title: "대전된 구", sub: "도체와 부도체",
    body: `
      <p class="lede">가우스 법칙으로 각 영역의 <b><i>E</i></b>를 구한 다음, 무한대에서 안쪽으로 들어옵니다: 바깥에서는 ∞ → <i>R</i>, 안에서는 <i>R</i> → <i>r</i>.</p>
      <p>바깥에서는 둘 다 점전하처럼 작용합니다, ${tex.inline(String.raw`V = kQ/r`)}. <b>도체</b> 내부에서는 <i>E</i> = 0이므로 <i>V</i>는 ${tex.inline(String.raw`kQ/R`)} = ${f(M.Vcond(0), 1)} V로 유지됩니다. <b>부도체</b> 내부에서는 ${tex.inline(String.raw`E = kQr/R^3`)}이(가) 계속 더해집니다:</p>
      <div class="eq">${tex(String.raw`V = \frac{kQ}{R}\left(\frac32 - \frac{r^2}{2R^2}\right)`)}</div>
      <p>중심에서 ${tex.inline(String.raw`3kQ/2R`)} = ${f(M.Vins(0), 1)} V입니다(+2 nC, <i>R</i> = ${M.SPH.R * 100} cm). <i>V</i>는 결코 갑자기 변하지 않습니다.</p>
      <div class="charts">${chart({ ...R.sphV, xlabel: "r (m)", ylabel: "V (볼트)", cursors: [['sphVc'], ['sphVi', BLUE]], label: "두 구의 r에 따른 전위",
        series: [{ color: BLUE, pts: samples(120, 0, 0.4, M.Vins), tag: [0.11, 215, 'insulator'] }, { pts: samples(120, 0, 0.4, M.Vcond), tag: [0.13, 150, 'conductor'] }] })}</div>
      <p class="hintline">구를 클릭하면 경로를 따른 <b><i>E</i></b>를 볼 수 있습니다. 막대: 한 칸이 150 V; <b><i>E</i></b>: 한 칸이 2.5 kN/C.</p>`,
    cam: { target: [ST.spheres, 1.8, 0], az: -8, el: 10, dist: 27 }, lit: 'conductor', scene: 'spheres', look: {},
    fig: "40 cm에서 걸어 들어오기",
  },
  {
    kicker: '11.8', title: "전자볼트", sub: "전위차에서 얻는 에너지",
    body: `      <p class="lede">전하를 놓아 주면 위치 에너지가 운동 에너지로 바뀌고, 역학적 에너지는 보존됩니다.</p>
      <div class="eq">${tex(String.raw`qV_0 = qV_\text{f} + \tfrac12 mv^2 \quad\Rightarrow\quad v = \sqrt{\frac{2q\,\Delta V}{m}}`)}</div>
      <p>양성자는 <b><i>E</i></b>를 따라 7 V에서 1 V로 “내리막”을 굴러가고, 전자는 반대로 움직입니다. 둘 다 ${M.ACC.dV} <b>eV</b>를 얻지만(1 eV = ${M.E_CH.toExponential(2).replace('e-', ' × 10⁻')} J, <i>e</i> 하나가 1 V를 지날 때의 에너지), 전자는 ${Math.round(M.M_P / M.M_E)}배 가볍습니다:</p>
      <table class="data">
        <tr><th></th><th>양성자</th><th>전자</th></tr>
        <tr><td>나중 속력</td><td>${f(M.ACC.vp / 1000, 1)} km/s</td><td>${f(M.ACC.ve / 1e6, 2)} × 10⁶ m/s</td></tr>
        <tr><td>6 cm를 지나는 데 걸린 시간</td><td>${f(M.ACC.Tp * 1e6, 2)} μs</td><td>${f(M.ACC.Te * 1e9, 0)} ns</td></tr>
      </table>
      <div class="charts">${chart({ ...R.accel, xlabel: "7 V 극판으로부터의 거리 (cm)", ylabel: "K (eV)", cursors: [['accP'], ['accE', BLUE]], label: "양성자와 전자의 위치에 따른 운동 에너지",
        series: [{ pts: [[0, 0], [6, 6]], tag: [3.6, 3.0, "양성자 →"] }, { color: BLUE, pts: [[6, 0], [0, 6]], tag: [0.5, 3.4, "← 전자"] }] })}</div>
      <p class="hintline">각각 ${M.ACC.run} s에 지나도록 느리게 한 것입니다. 클릭하면 힘과 스트로보 영상을 볼 수 있습니다. 1칸 = 1 cm, <b><i>E</i></b>: 한 칸이 50 V/m입니다.</p>`,
    cam: { target: [ST.accel, 2.3, 0], az: -16, el: 10, dist: 21 }, lit: 'accel', scene: 'accel', look: {},
    fig: "6 V 내려가도 6 V 올라가도 각각 6 eV",
  },
];

// ---------- click a scene: what it breaks into ----------
const pairFacts = s => { const a = M.pair(s.pair.t, 1), b = M.pair(s.pair.t, -1);
  return [["거리 r", `${f(a.r * 100, 1)} cm`], ["같은 부호: +2 nC에 작용하는 F", `${f(a.F * 1e6)} μN, 멀어지는 방향`], ["같은 부호: U", `${uJ(a.U)} μJ`], ["같은 부호: 지금까지 한 일", `${uJ(a.W)} μJ`], ["다른 부호: U", `${uJ(b.U)} μJ`], ["다른 부호: 지금까지 한 일", `${uJ(b.W)} μJ`]]; };
export const PLATES = {
  pair: { text: `잔상은 5 cm 간격의 경로를 나타내며, 각 위치에서의 전기력도 함께 보여 줍니다. 힘은 1/<i>r</i>²에 비례해 커지므로 단계마다 앞 단계보다 더 큰 일이 필요하고, 그 총합 ${tex.inline(String.raw`-\int F\,dr`)}이 <i>U</i>의 변화량입니다. 같은 부호의 쌍은 힘을 거슬러 미므로 양의 일을 하고, 다른 부호의 쌍은 힘이 끌어당기고 여러분은 버텨야 하므로 음의 일을 합니다.`, facts: pairFacts },
  square: { text: `여섯 개의 선은 여섯 쌍을 뜻합니다. 각 쌍은 ${tex.inline(String.raw`kq^2/r`)}을 저장합니다. 네 변은 <i>r</i> = <i>a</i>일 때, 두 대각선은 ${tex.inline(String.raw`\sqrt{2}\,a`)}일 때입니다. 이들의 합이 전하 무리의 에너지입니다.`,
    facts: s => { const st = M.square(s.square.t); return [["배치된 전하", `4개 중 ${st.n}개`], ["현재 U", `${uJ(st.U)} μJ`], ["각 변 kq²/a", `${uJ(M.K * M.SQ.q ** 2 / M.SQ.a)} μJ`], ["각 대각선 kq²/√2a", `${uJ(M.K * M.SQ.q ** 2 / (Math.SQRT2 * M.SQ.a))} μJ`], ["여섯 쌍 모두", `${uJ(M.SQ.U)} μJ`]]; } },
  uniform: { text: `A → C를 네 걸음 d<b><i>s</i></b>(검정)로 나눕니다. <b><i>E</i></b> 방향의 회색 부분 d<i>x</i>만 의미가 있습니다: <b><i>E</i></b> · d<b><i>s</i></b> = <i>E</i> d<i>x</i>. 5 cm씩 네 걸음이면 전위가 2.5 V 떨어집니다. 각 걸음의 옆 방향 성분은 등전위선을 따라가므로 아무 영향이 없고, 그래서 경로는 상관없습니다.`,
    facts: s => { const r = M.uniPath(s.uniform.t); return [["각 단계: −E dx", `−${M.UNI.E} × 0.05 = −2.5 V`], ["A → C, 네 단계", "−10.00 V"], ["전하 위치", `x = ${f(r.p[0] * 100, 1)} cm`], ["그 지점의 V", `${f(r.V)} V`], ["U = qV (q = +1 nC)", `${f(r.U * 1e9)} nJ`]]; } },
  hill: { text: `곡면이 바닥 지도에서 떠오릅니다. 각 등고선 고리는 등전위 원 위로 내려앉습니다. 등전위선은 언덕을 따라 도는 같은 높이의 길입니다. 파란색 <b><i>E</i></b> 화살표는 원과 직각으로 만나며 내리막을 향하고, 원이 촘촘한 곳에서 가장 깁니다.`,
    facts: s => { const r = M.hillProbe(s.clock); return [["r에서의 탐침", `${f(r * 100, 1)} cm`], ["V = kq/r", `${f(M.Vpoint(M.HILL.Q, r), 1)} V`], ["E = kq/r²", `${f(M.Epoint(M.HILL.Q, r), 0)} N/C`], ["기울기 −dV/dr", `${f(M.Epoint(M.HILL.Q, r), 0)} V/m`]]; } },
  dipole: { text: `각 지점에서 빨간 막대는 +1 nC의 ${tex.inline(String.raw`kq/r`)}, 파란 막대는 −1 nC의 것, 검은 막대는 그 합입니다. 축 위에서는 가까운 −q가 우세합니다. 수직이등분선 위의 P′에서는 둘이 정확히 상쇄되어 <i>V</i> = 0이 되고, 검은 막대는 사라집니다.`,
    facts: () => { const a = M.DIP.axisX, z = M.DIP.bisZ, v1 = M.Vpoint(M.DIP.q, a + M.DIP.a), v2 = M.Vpoint(-M.DIP.q, a - M.DIP.a), w = M.Vpoint(M.DIP.q, Math.hypot(M.DIP.a, z));
      return [["P: +q에 의한 값", `${f(v1, 1)} V`], ["P: −q에 의한 값", `${f(v2, 1)} V`], ["P: 합", `${f(v1 + v2, 1)} V`], ["P′: 각각 ±q", `±${f(w, 1)} V`], ["P′: 합", "0 V"]]; } },
  rod: { text: `막대를 d<i>q</i> = λΔ<i>x</i> = 0.25 nC인 ${12}개의 조각으로 나누고, 각각을 점전하로 봅니다. 모든 조각이 P와 P′까지 ${tex.inline(String.raw`k \,dq/r`)}을 보내며, 선은 그 거리 <i>r</i>입니다. 조각 12개만으로도 적분값에 가깝습니다.`,
    facts: s => { const a = M.rodProbe(s.clock); return [["P: 거리 a", `${f(a * 100, 1)} cm`], ["P: kλ ln((a+L)/a)", `${f(M.VrodAxis(a), 1)} V`], ["P: 12개 조각의 합", `${f(M.rodSum(12, [-a, 0, 0]), 1)} V`], ["P′: 닫힌 형태", `${f(rodB, 1)} V`], ["P′: 12개 조각의 합", `${f(M.rodSum(12, [M.ROD.L / 2, 0, -M.ROD.bisA]), 1)} V`]]; } },
  ring: { text: `0.125 nC짜리 조각 열여섯 개가 모두 P에서 같은 거리 ${tex.inline(String.raw`\sqrt{R^2 + z^2}`)}에 있으므로, 합은 <i>kQ</i>를 그 거리로 나눈 값입니다.`,
    facts: s => { const z = M.axisProbe(s.clock); return [["z에서의 P", `${f(z * 100, 1)} cm`], ["각 조각은", `${f(Math.hypot(M.RING.R, z) * 100, 1)} cm 떨어진 곳`], ["kQ/√(R² + z²)", `${f(M.Vring(z), 1)} V`], ["16개 조각의 합", `${f(M.ringSum(16, z), 1)} V`]]; } },
  arc: { text: `0.25 nC짜리 조각 여덟 개로 된 반원 고리이며, 모두 중심 C에서 ${M.ARC.R * 100} cm 떨어져 있습니다. 호의 길이는 상관없고 전체 전하 ${tex.inline(String.raw`V_c = kQ/R`)}만 중요합니다. (C에서의 전기장은 모양에 따라 달라지지만, 전위는 그렇지 않습니다.)`,
    facts: () => [["각 조각", `k(0.25 nC)/0.15 m = ${f(M.Varc0 / 8, 2)} V`], ["여덟 개의 조각", `${f(M.arcSum(8), 1)} V`], ['kQ/R', `${f(M.Varc0, 1)} V`]] },
  disc: { text: `고리 다섯 개를 떼어 놓았습니다. 각 고리의 전하는 d<i>q</i> = σ · 2π<i>r</i> d<i>r</i>이고 P에서 ${tex.inline(String.raw`\sqrt{r^2 + z^2}`)}만큼 떨어져 있습니다. 바깥 고리일수록 전하는 많지만 더 멉니다. 이를 더하는 것이 <i>r</i>에 대한 적분입니다.`,
    facts: s => { const z = M.axisProbe(s.clock); return [["z에서의 P", `${f(z * 100, 1)} cm`], ['σ', `${f(M.DISC.sigma * 1e9, 1)} nC/m²`], ["2πkσ(√(R² + z²) − z)", `${f(M.Vdisc(z), 1)} V`], ["5개 고리의 합", `${f(M.discSum(5, z), 1)} V`]]; } },
  conductor: { text: `안쪽으로 들어가는 길을 두 구간으로 나눕니다. ∞에서 <i>R</i>까지는 전기장이 ${tex.inline(String.raw`kQ/r^2`)}(파란색)이고 <i>V</i>는 ${tex.inline(String.raw`kQ/R`)}까지 올라갑니다. 안쪽에서는 <i>E</i> = 0이라 화살표도 없고 더할 것도 없어서 <i>V</i>는 일정합니다. 도체 전체가 하나의 등전위입니다.`,
    facts: s => { const r = M.sphProbe(s.spheres.t); return [["r에서의 탐침", `${f(r * 100, 1)} cm`], ["그곳의 E", `${f(M.Econd(r), 0)} N/C`], ["그 지점의 V", `${f(M.Vcond(r), 1)} V`], ["∞ → R 구간이 더해짐", `${f(M.Vcond(M.SPH.R), 1)} V`], ["R → 0 구간이 더해짐", "0 V"]]; } },
  insulator: { text: `같은 경로입니다. 바깥에서는 같은 ${tex.inline(String.raw`kQ/r^2`)} 전기장입니다. 안쪽에서는 전기장이 중심으로 갈수록 ${tex.inline(String.raw`kQr/R^3`)}로 줄어들지만(<i>r</i> 안쪽의 전하만 영향을 줍니다) 0은 아니므로 <i>V</i>는 계속 올라 중심에서 ${tex.inline(String.raw`kQ/2R`)}만큼 더 올라갑니다.`,
    facts: s => { const r = M.sphProbe(s.spheres.t); return [["r에서의 탐침", `${f(r * 100, 1)} cm`], ["그곳의 E", `${f(M.Eins(r), 0)} N/C`], ["그 지점의 V", `${f(M.Vins(r), 1)} V`], ["∞ → R 구간이 더해짐", `${f(M.Vins(M.SPH.R), 1)} V`], ["R → 0 구간이 더해짐", `${f(M.Vins(0) - M.Vins(M.SPH.R), 1)} V`]]; } },
  accel: { text: `각 전하에 같은 크기의 힘 <i>eE</i>가 반대 방향으로 작용한다. 양전하는 <b><i>E</i></b> 방향으로, 음전하는 그 반대로 밀린다. 같은 시간 간격의 스트로보 상은 빨라질수록 간격이 벌어진다. 같은 힘이 같은 거리만큼 작용하므로 일도 같아서 각각 6 eV이다.`,
    facts: s => { const u = s.accel.t / M.ACC.run, p = M.accel(u, 'p'), e = M.accel(u, 'e');
      return [["각각에 작용하는 힘 eE", `${(M.E_CH * M.ACC.E).toExponential(2)} N`], ["양성자: V, K", `${f(p.V)} V, ${f(M.eV(p.K))} eV`], ["양성자: v", `${f(p.v / 1000, 1)} km/s`], ["전자: V, K", `${f(e.V)} V, ${f(M.eV(e.K))} eV`], ["전자: v", `${f(e.v / 1e6, 3)} × 10⁶ m/s`]]; } },
};

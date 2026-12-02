// Chapter 12, page by page (after the AP Physics C E&M organizer, Unit 4). Text and a chart on
// the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS as ST } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const pF = c => f(c * 1e12, 1);
const BLUE = COLOR.blue, GREY = COLOR.mid;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, under = '' }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}"${s.color ? ` style="stroke:${s.color}"` : ''} d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.color ? ` style="fill:${s.color}"` : ''}>${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    ${under}<rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, color]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${color ? ` style="fill:${color}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
const area = (R, pts) => `<path d="M${CH.sx(pts[0][0], R.x0, R.x1)},${CH.sy(0, R.y0, R.y1)}${pts.map(([x, y]) => `L${CH.sx(x, R.x0, R.x1).toFixed(1)},${CH.sy(y, R.y0, R.y1).toFixed(1)}`).join('')}L${CH.sx(pts[pts.length - 1][0], R.x0, R.x1)},${CH.sy(0, R.y0, R.y1)}Z" style="fill:${COLOR.blueLo};stroke:none"/>`;

// chart ranges, shared with the live cursors in main.js
export const R = {
  charge: { x0: 0, x1: 100, y0: 0, y1: 800 },
  gap: { x0: 0, x1: 10, y0: 0, y1: 20 },
  sph: { x0: 0, x1: 25, y0: 0, y1: 2500 },
  cyl: { x0: 0, x1: 10, y0: 0, y1: 5000 },
  fill: { x0: 0, x1: 800, y0: 0, y1: 120 },
  slab: { x0: 0, x1: 1, y0: 0, y1: 2500 },
  energy: { x0: 0, x1: 1, y0: 0, y1: 3.5 },
  probe: { x0: -28, x1: 28, y0: 0, y1: 3500 },
};
const RS = R.sph, RC = R.cyl;
const sphCurve = samples(120, 0, 25, r => M.sphE(r / 100)), cylCurve = samples(200, 0, 10, r => M.cylE(r / 100));
const S = M.SER, PA = M.PAR, u = x => (x * 1e6).toFixed(0);

// a bar chart of the charge on each capacitor, series against parallel
const qBars = (() => {
  const bars = [['C₁', S.Q1, 0], ['C₂', S.Q2, 1], ['C₁', PA.Q1, 3], ['C₂', PA.Q2, 4]], base = 140, top = 24, max = 40e-6, bw = 46, x0 = 70;
  return `<svg class="chart" viewBox="0 0 ${W} ${H + 10}" role="img" aria-label="각 축전기에 저장된 전하량, 직렬과 병렬">
    <line class="zero" x1="${x0 - 20}" x2="${x0 + 5.6 * (bw + 16)}" y1="${base}" y2="${base}"/>
    ${bars.map(([n, q, i]) => { const h = (base - top) * q / max, x = x0 + i * (bw + 16); return `<rect class="bar" x="${x}" y="${base - h}" width="${bw}" height="${h}"/><text class="ax" x="${x + bw / 2}" y="${base - h - 6}" text-anchor="middle">${u(q)} µC</text><text class="lab" x="${x + bw / 2}" y="${base + 16}" text-anchor="middle">${n}</text>`; }).join('')}
    <text class="ax" x="${x0 + (bw + 16) - 8}" y="${base + 32}" text-anchor="middle">직렬: Q 같음</text>
    <text class="ax" x="${x0 + 3.5 * (bw + 16) + bw / 2}" y="${base + 32}" text-anchor="middle">병렬: Q 합</text>
  </svg>`;
})();

const dielTable = `<table class="data">${[0, 2, 4, 6].map(i => `<tr><td>${M.DIELECTRICS[i][0]}</td><td>${M.DIELECTRICS[i][1]}</td><td>${M.DIELECTRICS[i + 1][0]}</td><td>${M.DIELECTRICS[i + 1][1]}</td></tr>`).join('')}</table>`;
const full = { iso: M.slab(1, false), con: M.slab(1, true) };

const steps = rows => `<table class="data eqs">${rows.map(([e, n]) => `<tr><td>${e}</td><td>${n}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "12장", title: "축전기", sub: "떨어져 있는 전하",
    body: `
      <p class="lede"><b>축전기</b>는 서로 떨어져 있는 두 도체입니다. 전지가 한 도체에서 다른 도체로 전하를 옮기면 +<i>Q</i>와 −<i>Q</i>가 남고 그 사이에 전기장이 생깁니다.</p>
      <p>전압을 두 배로 하면 전하량도 두 배가 됩니다. 이 둘의 비인 <b>전기용량</b>은 변하지 않습니다.</p>
      <div class="eq">${tex(String.raw`C = \frac{Q}{\Delta V}`)}</div>
      <p>단위는 패럿(1 F = 1 C/V)이며 음수가 되지 않습니다. 전기용량은 <b>기하학적 구조</b>와 극판 사이 물질에만 따라 달라집니다. 이 극판은 한 변이 20 cm인 정사각형이고 간격은 5 cm이므로 <i>C</i> = ${pF(M.C0)} pF입니다.</p>
      <div class="charts">${chart({ ...R.charge, xlabel: "ΔV (V)", ylabel: "Q (pC)", cursors: [['charge']], label: "전하량과 전압의 관계: 기울기가 C인 직선",
        series: [{ pts: [[0, 0], [100, M.Q0 * 1e12]], tag: [58, M.C0 * 58e12 - 190, `기울기 = C = ${pF(M.C0)} pF`] }] })}</div>
      <p class="hintline">± 쌍마다 전기력선 하나. 극판을 클릭해 보세요. 실제 비율로 그렸습니다.</p>`,
    cam: { target: [ST.plates, 1.4, 0], az: 24, el: 16, dist: 10.5 }, lit: 'plates', scene: 'plates', look: {},
    fig: "전압을 높였다 낮췄다 하는 전지",
  },
  {
    kicker: '12.1', title: "평행판", sub: "가우스 법칙, 그다음 ΔV, 그다음 C",
    body: `
      <p class="lede">늘 세 단계입니다. 가우스 법칙으로 <i>E</i>를 구하고, 적분하여 Δ<i>V</i>를 구한 뒤, ${tex.inline(String.raw`C = Q/\Delta V`)}.</p>
      ${steps([
        [`${tex.inline(String.raw`EA = \sigma A/\varepsilon_0`)}`, 'pillbox'],
        [`${tex.inline(String.raw`E = \sigma/\varepsilon_0 = Q/\varepsilon_0 A`)}`, 'uniform'],
        [`${tex.inline(String.raw`\Delta V = -\int_d^0 E\,ds = Ed`)}`, "E 일정"],
        [`${tex.inline(String.raw`C = Q/\Delta V = \boldsymbol{\varepsilon_0 A/d}`)}`, "Q가 상쇄됨"],
      ])}
      <p>간격이 변해도 <i>Q</i>는 일정합니다. <i>E</i>는 ${f(M.E0, 0)} V/m로 그대로이고, Δ<i>V</i> = <i>Ed</i>는 커지며, <i>C</i>는 ${tex.inline(String.raw`1/d`)}처럼 작아집니다.</p>
      <div class="charts">${chart({ ...R.gap, xlabel: "간격 d (cm)", ylabel: "C (pF)", cursors: [['gap']], label: "간격에 따른 전기용량",
        series: [{ pts: samples(80, 1.8, 10, d => M.cPlate(M.PLATE.A, d / 100) * 1e12) }] })}</div>
      <p class="hintline">필박스를 클릭하면 꺼낼 수 있습니다.</p>`,
    cam: { target: [ST.pillbox, 1.45, 0], az: 24, el: 15, dist: 11 }, lit: 'pillbox', scene: 'gap', look: {},
    fig: "전하량은 같고 간격이 변할 때",
  },
  {
    kicker: '12.2', title: "두 구", sub: "구껍질 안의 공",
    body: `
      <p class="lede">구껍질(<i>b</i> = ${M.SPH.b * 100} cm, −<i>Q</i>) 안에 공(<i>a</i> = ${M.SPH.a * 100} cm, +<i>Q</i>)이 들어 있고, 반으로 잘라 놓았습니다.</p>
      ${steps([
        [`${tex.inline(String.raw`E\cdot 4\pi r^2 = Q/\varepsilon_0`)}`, `Gauss, ${tex.inline(String.raw`a < r < b`)}`],
        [`${tex.inline(String.raw`\Delta V = -\int_b^a Q\,dr/4\pi\varepsilon_0 r^2`)}`, tex.inline(String.raw`E\cdot ds = E\,dr`)],
        [`&nbsp;&nbsp;&nbsp;&nbsp;${tex.inline(String.raw`= Q(b - a)/4\pi\varepsilon_0 ab`)}`, ''],
        [`${tex.inline(String.raw`C = \boldsymbol{4\pi\varepsilon_0 ab/(b - a)}`)}`, `${pF(M.SPH.C)} pF`],
      ])}
      <p><i>b</i> → ∞이면 <i>C</i> → 4πε<sub>0</sub><i>a</i>이며, 고립된 구 하나와 같습니다. 색칠한 부분: Δ<i>V</i> = ${M.V0} V.</p>
      <div class="charts">${chart({ ...RS, xlabel: "r (cm)", ylabel: "E (V/m)", cursors: [['sph']], label: "반지름에 따른 전기장, 극판 사이 바깥에서는 0", under: area(RS, sphCurve.filter(([r]) => r >= 10 && r <= 20)), series: [{ pts: sphCurve }] })}</div>
      <p class="hintline">클릭하여 껍질을 열어 보세요. 화살표 2 cm는 1 kV/m입니다.</p>`,
    cam: { target: [ST.sphere, 2.2, 0], az: 14, el: 12, dist: 17 }, lit: 'sphere', scene: 'sphere', look: {},
    fig: "껍질 사이에서 E ∝ 1/r²",
  },
  {
    kicker: '12.3', title: "두 원통", sub: "관 안의 막대",
    body: `
      <p class="lede">막대(<i>a</i> = ${M.CYL.a * 100} cm)가 관(<i>b</i> = ${M.CYL.b * 100} cm) 안에 있고 길이는 <i>L</i> = ${M.CYL.L * 100} cm입니다. 짧은 동축 케이블입니다.</p>
      ${steps([
        [`${tex.inline(String.raw`E\cdot 2\pi rL = Q/\varepsilon_0`)}`, "가우스 법칙, 옆면만"],
        [`${tex.inline(String.raw`\Delta V = -\int_b^a Q\,dr/2\pi\varepsilon_0 rL`)}`, tex.inline(String.raw`E\cdot ds = E\,dr`)],
        [`&nbsp;&nbsp;&nbsp;&nbsp;${tex.inline(String.raw`= (Q/2\pi\varepsilon_0 L)\ln(b/a)`)}`, tex.inline(String.raw`\int dr/r = \ln r`)],
        [`${tex.inline(String.raw`C = \boldsymbol{2\pi\varepsilon_0 L/\ln(b/a)}`)}`, `${pF(M.CYL.C)} pF`],
      ])}
      <p><i>E</i> ∝ ${tex.inline(String.raw`1/r`)}이며 ${tex.inline(String.raw`1/r^{2}`)}보다 완만하게 변하므로 로그가 나옵니다. <i>C</i>는 길이에 비례합니다: 1 m당 ${f(M.CYL.C / M.CYL.L * 1e12, 0)} pF.</p>
      <div class="charts">${chart({ ...RC, xlabel: "r (cm)", ylabel: "E (V/m)", cursors: [['cyl']], label: "동축 도체 쌍의 반지름에 따른 전기장", under: area(RC, cylCurve.filter(([r]) => r >= 2 && r <= 8)), series: [{ pts: cylCurve }] })}</div>
      <p class="hintline">클릭하여 관을 옆으로 밀어 보세요. 화살표 1 cm는 1 kV/m입니다.</p>`,
    cam: { target: [ST.coax, 1.5, 0], az: 16, el: 14, dist: 14 }, lit: 'coax', scene: 'coax', look: {},
    fig: "관 안에서 E ∝ 1/r",
  },
  {
    kicker: '12.4', title: "저장된 에너지", sub: "충전하는 데 한 일",
    body: `
      <p class="lede">작은 전하 <i>dq</i>를 이미 있는 전기장을 거슬러 −에서 +로 옮깁니다. 경로: ${tex.inline(String.raw`\Delta V = q/C`)}. 처음 조금은 힘이 들지 않지만, 마지막에는 전체 ${M.V0} V만큼의 일이 듭니다.</p>
      <div class="eq">${tex(String.raw`U = \int_0^Q \frac{q}{C}\,dq = \frac{Q^2}{2C}`)}</div>
      <p>= ½<i>Q</i>Δ<i>V</i> = ½<i>C</i>Δ<i>V</i><sup>2</sup>: 직선 아래의 삼각형 넓이이며, 여기서는 ${f(M.U0 * 1e9, 1)} nJ입니다. 에너지는 전기장에 저장되며, <b>에너지 밀도</b>(J/m³)는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`u = \tfrac12\varepsilon_0 E^2`)}</div>
      <div class="charts">${chart({ ...R.fill, xlabel: "이동한 전하량 q (pC)", ylabel: "ΔV (V)", cursors: [['fill']], label: "이동한 전하량에 따른 전압, 그래프 아래 넓이가 저장된 에너지",
        under: `<path data-area="fill" style="fill:${COLOR.blueLo}"/>`, series: [{ pts: [[0, 0], [800, 800e-12 / M.C0]] }] })}</div>
      <p class="live" id="filllive"></p>
      <p class="hintline">극판 사이의 파란색은 u가 클수록 진해집니다. 극판을 클릭하세요.</p>`,
    cam: { target: [ST.energy + 0.4, 1.45, 0], az: 24, el: 14, dist: 12 }, lit: 'energy', scene: 'energy', look: {},
    fig: "조금씩 충전하기",
  },
  {
    kicker: '12.5', title: "직렬과 병렬", sub: "같은 Q 또는 같은 ΔV",
    body: `
      <p class="lede">${M.CIRC.V} V에 연결한 ${M.CIRC.C1 * 1e6} µF와 ${M.CIRC.C2 * 1e6} µF. 극판 넓이는 <i>C</i>에 비례하게 그렸고, 눈금 한 칸은 2 µC입니다.</p>
      <table class="data cols">
        <tr><th>직렬</th><th>병렬</th></tr>
        <tr><td>각각 같은 <i>Q</i></td><td>각각 같은 Δ<i>V</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V = \Delta V_1 + \Delta V_2`)}</td><td>${tex.inline(String.raw`Q = Q_1 + Q_2`)}</td></tr>
        <tr><td>${tex.inline(String.raw`1/C_\text{eq} = 1/C_1 + 1/C_2`)}</td><td>${tex.inline(String.raw`C_\text{eq} = C_1 + C_2`)}</td></tr>
        <tr><td>${f(S.C * 1e6)} µF: ${f(S.V1, 0)} V + ${f(S.V2, 0)} V</td><td>${f(PA.C * 1e6, 0)} µF: ${u(PA.Q1)} + ${u(PA.Q2)} µC</td></tr>
      </table>
      <p>직렬에서는 둘 사이의 도선이 중성인 고립 도체입니다. 한쪽 끝이 +<i>Q</i>이면 반대쪽 끝은 −<i>Q</i>입니다. 전기용량이 작은 축전기가 전압을 더 많이 받고, 병렬에서는 큰 축전기가 전하를 더 많이 받습니다.</p>
      <div class="charts">${qBars}</div>
      <p class="hintline">회로를 클릭하면 전하와 전압을 볼 수 있습니다.</p>`,
    cam: { target: [ST.circuits, 1.6, 0], az: 16, el: 9, dist: 19 }, lit: 'series', scene: 'circuits', look: {},
    fig: "9 V에 연결한 2 µF와 4 µF",
  },
  {
    kicker: '12.6', title: "유전체", sub: "간격 사이의 절연체",
    body: `
      <p class="lede">극판 사이의 절연체는 <b>분극</b>됩니다. 분자 쌍극자는 각각 τ = <i>p</i>×<i>E</i> = <i>pE</i> sin θ의 돌림힘을 받아, 가장 낮은 에너지 <i>U</i> = −<i>p</i>·<i>E</i>가 되는 방향으로 돕니다.</p>
      <p>가지런히 늘어선 끝부분이 표면에 <b>속박 전하</b>를 남기고, 그 전기장 <i>E</i><sub>ind</sub>는 극판의 전기장과 반대 방향입니다.</p>
      <div class="eq">${tex(String.raw`E = E_0 - E_\text{ind} = \frac{E_0}{\kappa}`)}</div>
      <p><i>Q</i>가 일정하면 Δ<i>V</i>는 κ배로 줄고 ${tex.inline(String.raw`C = \kappa\varepsilon_0A/d`)}는 κ배로 커집니다(κ ≥ 1).</p>
      ${dielTable}
      <div class="charts">${chart({ ...R.slab, xlabel: "채워진 간격의 비율", ylabel: "E (V/m)", cursors: [['slab']], label: "판이 들어간 정도에 따른 전기장",
        series: [{ pts: samples(60, 0, 1, x => M.slab(x, false).E) }], marks: [[1, full.iso.E, `E₀/κ`, -46, -8]] })}</div>`,
    cam: { target: [ST.slab, 1.85, 0], az: 26, el: 13, dist: 11.5 }, lit: 'slab', scene: 'slab', look: {},
    fig: "κ = 3인 판, 극판이 고립된 경우",
  },
  {
    kicker: '12.7', title: "연결된 경우와 아닌 경우", sub: "전지가 일정하게 유지하는 양",
    body: `
      <p class="lede">판이 일부만 들어가면 판 부분과 옆의 공기 부분은 병렬로 연결된 두 축전기입니다. <i>C</i> = <i>C</i><sub>0</sub>(1 + (κ − 1)<i>x</i>)이고, 절반이 들어가면 ${tex.inline(String.raw`C_0/2 \cdot (1 + \kappa)`)}.</p>
      <table class="data">
        <tr><th>판이 완전히 들어감</th><th>연결됨</th><th>분리됨</th></tr>
        <tr><td>일정한 양</td><td>Δ<i>V</i> = ${M.V0} V</td><td><i>Q</i> = ${f(M.Q0 * 1e12, 0)} pC</td></tr>
        <tr><td><i>Q</i></td><td>${tex.inline(String.raw`\kappa Q_0 = ${f(full.con.Q * 1e12, 0)}\ \text{pC}`)}</td><td><i>Q</i><sub>0</sub></td></tr>
        <tr><td>Δ<i>V</i>, <i>E</i></td><td>변화 없음</td><td>÷ κ (${f(full.iso.V, 1)} V)</td></tr>
        <tr><td><i>U</i></td><td>× κ (${f(full.con.U * 1e9, 1)} nJ)</td><td>÷ κ (${f(full.iso.U * 1e9, 1)} nJ)</td></tr>
      </table>
      <p>연결된 경우 판이 있는 곳으로 전하가 더 흘러 들어오며, 전지가 한 일 Δ<i>V</i>·Δ<i>Q</i>는 저장된 에너지 증가량의 두 배입니다. 어느 경우든 극판이 판을 끌어당깁니다.</p>
      <div class="charts">${chart({ ...R.energy, xlabel: "채워진 간격의 비율", ylabel: "U / U₀", cursors: [['enA'], ['enB', GREY]], label: "채워진 비율에 따른 저장된 에너지, 연결된 경우와 분리된 경우",
        series: [{ pts: samples(60, 0, 1, x => M.slab(x, true).U / M.U0), tag: [0.3, 1.75, 'connected'] }, { pts: samples(60, 0, 1, x => M.slab(x, false).U / M.U0), color: GREY, tag: [0.6, 0.55, 'disconnected'] }] })}</div>
      <p class="hintline">두 축전기 중 하나를 클릭하세요.</p>`,
    cam: { target: [ST.compare, 1.75, 0], az: 24, el: 11, dist: 16.5 }, lit: 'battery', scene: 'compare', look: {},
    fig: "전지 연결(왼쪽), 분리(오른쪽)",
  },
  {
    kicker: '12.8', title: "도체", sub: "정전기 평형 상태에서",
    body: `
      <p class="lede">${M.COND.E0} V/m의 전기장 속에 있는 중성 금속 구입니다. 자유 전자가 이동하여 자신의 전기장이 내부의 바깥 전기장을 상쇄합니다. 그러면 다음이 성립합니다.</p>
      <ul class="rules">
        <li>금속 내부 어디서나 <i>E</i> = 0입니다.</li>
        <li>전하는 모두 표면에 있습니다.</li>
        <li>표면 바로 바깥에서 <i>E</i>는 표면에 수직이고 ${tex.inline(String.raw`E = \sigma/\varepsilon_0`)}입니다.</li>
        <li>도체 전체가 하나의 전위입니다.</li>
      </ul>
      <p>여기서 σ = 3ε<sub>0</sub><i>E</i><sub>0</sub> cos θ이고, 합하면 0입니다. 극에서는 <i>E</i> = 3<i>E</i><sub>0</sub>입니다. 축전기에 두께 <i>t</i>인 금속판을 넣으면 두 간격이 직렬로 남습니다: ${tex.inline(String.raw`C = \varepsilon_0A/(d - t)`)}.</p>
      <div class="charts">${chart({ ...R.probe, xlabel: "축을 따른 위치 (cm)", ylabel: "E (V/m)", cursors: [['probe']], label: "구를 지나는 축을 따른 전기장",
        series: [{ pts: samples(160, -28, -10.0001, x => M.condAxisE(x / 100)) }, { pts: [[-10, 0], [10, 0]] }, { pts: samples(160, 10.0001, 28, x => M.condAxisE(x / 100)) }] })}</div>
      <p class="hintline">구를 클릭하여 잘라 보세요. 전기력선은 모델로 그린 것입니다.</p>`,
    cam: { target: [ST.conductor, 1.8, 0], az: 40, el: 10, dist: 19 }, lit: 'conductor', scene: 'conductor', look: {},
    fig: "전기장 속의 중성 금속 구",
  },
];

// ---------- click a scene: what it breaks into ----------
const sph = r => [["가우스면 반지름 r", `${f(r * 100, 1)} cm`], ["E(r) = Q/4πε₀r²", `${f(M.sphE(r), 0)} V/m`], ["선속 E·4πr²", `${f(M.sphE(r) * 4 * Math.PI * r * r, 1)} V·m`], ['Q/ε₀', `${f(M.SPH.Q / M.EPS0, 1)} V·m`]];
export const PLATES = {
  plates: { text: `각 극판은 혼자서 σ/2ε₀의 전기장을 만들며, + 극판에서는 바깥쪽으로, − 극판에서는 안쪽으로 향합니다(회색). 극판 사이에서는 두 전기장이 같은 방향이라 더해져 σ/ε₀가 됩니다. 바깥에서는 서로 반대 방향이라 상쇄됩니다. 그래서 전기장은 모두 극판 사이에 있습니다.`,
    facts: s => { const r = M.charging(s.charge.t); return [['ΔV', `${f(r.V, 1)} V`], ["Q = CΔV", `${f(r.Q * 1e12, 0)} pC`], ["각 극판 σ/2ε₀", `${f(r.E / 2, 0)} V/m`], ["사이: 합", `${f(r.E, 0)} V/m`], ["바깥: 차", "0 V/m"]]; } },
  pillbox: { text: `필박스는 + 극판에 걸쳐 있습니다. 바깥쪽 면은 전기장이 0인 곳에 있고 옆면은 전기장과 나란하므로, 전기선속은 극판 사이에 있는 면만 지나며 E·A입니다. 내부 전하는 σA입니다. 가우스 법칙: EA = σA/ε₀.`,
    facts: s => { const r = M.gapScene(s.gap.t), A = M.PILLBOX.A; return [["면적 A", `${f(A * 1e4, 1)} cm²`], ["선속 E·A", `${f(r.E * A, 3)} V·m`], ['q_enc/ε₀', `${f(M.Q0 / M.PLATE.A * A / M.EPS0, 3)} V·m`], ["간격 d", `${f(r.d * 100, 1)} cm`], ["ΔV = Ed", `${f(r.V, 0)} V`], ["C = ε₀A/d", `${pF(r.C)} pF`]]; } },
  sphere: { text: `껍질을 열면 공과 그 사이의 가우스 구면이 보입니다. 반지름에 관계없이 구면을 지나는 전기선속은 Q/ε₀로 같으므로, E는 1/r²에 따라 감소합니다.`,
    facts: s => sph(M.gaussR(s.sweep.t, M.SPH.a, M.SPH.b)) },
  coax: { text: `관을 옆으로 치우면 막대와 가우스 원통이 보입니다. 전기선속은 넓이 2πrL인 굽은 옆면으로만 나가므로, E = Q/2πε₀rL이며 1/r에 따라 감소합니다.`,
    facts: s => { const r = M.gaussR(s.sweep.t, M.CYL.a, M.CYL.b); return [["가우스면 반지름 r", `${f(r * 100, 1)} cm`], ['E(r)', `${f(M.cylE(r), 0)} V/m`], ["선속 E·2πrL", `${f(M.cylE(r) * 2 * Math.PI * r * M.CYL.L, 1)} V·m`], ['Q/ε₀', `${f(M.CYL.Q / M.EPS0, 1)} V·m`], ['C', `${pF(M.CYL.C)} pF`]]; } },
  energy: { text: `에너지는 극판 사이의 부피 A × d 전체에 밀도 u = ½ε₀E²로 퍼져 있습니다. 둘을 곱하면 ½CΔV²이 다시 나옵니다.`,
    facts: s => { const r = M.filling(s.fill.t), vol = M.PLATE.A * M.PLATE.d; return [['E', `${f(r.E, 0)} V/m`], ["u = ½ε₀E²", `${f(r.u * 1e6, 2)} µJ/m³`], ["부피 Ad", `${f(vol * 1e6, 0)} cm³`], ['u·Ad', `${f(r.u * vol * 1e9, 2)} nJ`], ['Q²/2C', `${f(r.U * 1e9, 2)} nJ`]]; } },
  series: { text: `전지는 회로를 따라 ${u(S.Q)} µC을 이동시킵니다. 안쪽 두 극판과 그 사이의 도선은 중성인 고립 도체입니다. 한쪽은 −${u(S.Q)} µC, 다른 쪽은 +${u(S.Q)} µC입니다. 각 축전기의 전압은 Q/C이고, 합하면 ${M.CIRC.V} V입니다.`,
    facts: () => [['C_eq', `${f(S.C * 1e6)} µF`], ["각각 Q", `${u(S.Q)} µC`], ["ΔV₁ = Q/C₁", `${f(S.V1, 1)} V`], ["ΔV₂ = Q/C₂", `${f(S.V2, 1)} V`], ["에너지 ½C_eqV²", `${f(S.U * 1e6, 0)} µJ`]] },
  parallel: { text: `두 축전기는 모두 전지에 바로 연결되어 있으므로 각각 전체 ${M.CIRC.V} V를 받습니다. 각각 Q = CΔV만큼 충전되고, 전지는 그 합을 공급합니다.`,
    facts: () => [['C_eq', `${f(PA.C * 1e6, 0)} µF`], ["각각 ΔV", `${M.CIRC.V} V`], ["Q₁ = C₁ΔV", `${u(PA.Q1)} µC`], ["Q₂ = C₂ΔV", `${u(PA.Q2)} µC`], ["에너지 ½C_eqV²", `${f(PA.U * 1e6, 0)} µJ`]] },
  slab: { text: `판 안에서: 극판의 자유 전하만 있다면 E₀를 만듭니다(회색, 오른쪽). 판 표면의 속박 전하는 E_ind를 만듭니다(회색, 왼쪽). 남는 것이 E(파란색)이며, 둘 다 같은 ΔV에 걸쳐 있으므로 판 안과 옆의 공기 중에서 같습니다.`,
    facts: s => { const x = M.fillOf(s.slide.t), r = M.slab(x, false); return [["판 삽입", `${f(x * 100, 0)} %`], ["E₀ = σ_free/ε₀ (판 부분)", `${f(r.Efree, 0)} V/m`], ["E_ind = σ_bound/ε₀", `${f(r.Eind, 0)} V/m`], ["E = E₀ − E_ind", `${f(r.E, 0)} V/m`], ['ΔV', `${f(r.V, 1)} V`], ['C', `${pF(r.C)} pF`]]; } },
  battery: { text: `전지가 ΔV를 ${M.V0} V로 유지하므로 E = ΔV/d는 변할 수 없습니다. 판이 들어오면 판과 마주한 극판 부분으로 전하가 흘러 들어와, 그곳의 전하가 κ배가 됩니다.`,
    facts: s => { const r = M.slab(M.fillOf(s.slide.t), true); return [['C', `${pF(r.C)} pF`], ['Q', `${f(r.Q * 1e12, 0)} pC`], ['ΔV', `${f(r.V, 1)} V`], ['E', `${f(r.E, 0)} V/m`], ['U', `${f(r.U * 1e9, 1)} nJ`]]; } },
  isolated: { text: `전하가 들어오거나 나갈 수 없으므로 Q는 그대로입니다. 전하는 판 쪽으로 몰리고, 극판 사이 어디서나 전기장이 약해지며 ΔV도 줄어듭니다.`,
    facts: s => { const r = M.slab(M.fillOf(s.slide.t), false); return [['C', `${pF(r.C)} pF`], ['Q', `${f(r.Q * 1e12, 0)} pC`], ['ΔV', `${f(r.V, 1)} V`], ['E', `${f(r.E, 0)} V/m`], ['U', `${f(r.U * 1e9, 1)} nJ`]]; } },
  conductor: { text: `잘라 보면 내부에는 전하도 전기장도 없고, 표면에만 있습니다. 금속 안 어디에 가우스면을 잡아도 그 위에서 E = 0이므로 내부 전하는 없습니다. 속이 빈 껍질도 마찬가지이며, 그래서 금속 상자는 내부를 차폐합니다.`,
    facts: s => { const x = M.probeX(s.clock); return [["측정 위치", `${f(x * 100, 1)} cm`], ["그곳의 E", `${f(M.condAxisE(x), 0)} V/m`], ["내부의 E", "0 V/m"], ["극에서의 σ", `±${f(M.condSigma(0) * 1e9, 1)} nC/m²`], ["극에서의 E = σ/ε₀", `${f(M.condSigma(0) / M.EPS0, 0)} V/m`]]; } },
};

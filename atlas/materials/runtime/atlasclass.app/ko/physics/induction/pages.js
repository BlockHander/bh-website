// Chapter 15, page by page (after the AP Physics C E&M organizer, Unit 8). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS as ST } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const GREY = COLOR.mid;

// ---------- small SVG charts for the left page: two quantities, one axis each side ----------
const W = 420, HH = 160, P = { l: 44, r: 44, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (HH - P.t - P.b) };
function chart({ L, Rt, series, xlabel, ylabel, rlabel, marks = [], cursors = [], label, under = '' }) {
  const { x0, x1 } = L, sx = x => CH.sx(x, x0, x1), sy = (y, a = L) => CH.sy(y, a.y0, a.y1);
  const paths = series.map(s => { const a = s.r ? Rt : L, c = s.r ? GREY : null;
    return `<path class="curve"${c ? ` style="stroke:${c}"` : ''} d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y, a).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1], a) - 6}"${c ? ` style="fill:${c}"` : ''}>${s.tag[2]}</text>` : ''); }).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = L.y0 < 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${HH}" role="img" aria-label="${label}">
    ${under}<rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${HH - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(L.y1) + 4}" text-anchor="end">${L.y1}</text><text class="ax" x="${P.l - 6}" y="${sy(L.y0) + 4}" text-anchor="end">${L.y0}</text>
    <text class="ax" x="${W - P.r + 6}" y="${sy(Rt.y1, Rt) + 4}" style="fill:${GREY}">${Rt.y1}</text><text class="ax" x="${W - P.r + 6}" y="${sy(Rt.y0, Rt) + 4}" style="fill:${GREY}">${Rt.y0}</text>
    <text class="ax" x="${P.l}" y="${HH - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${HH - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="lab" x="${W - P.r - 6}" y="${P.t + 13}" text-anchor="end" style="fill:${GREY}">${rlabel}</text>
    <text class="ax" x="${(P.l + W - P.r) / 2}" y="${HH - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, r]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${r ? ` style="fill:${GREY}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// chart ranges (left and right axes), shared with the live cursors in main.js
export const R = {
  phi0: { x0: 0, x1: 6, y0: -40, y1: 40 }, emf0: { x0: 0, x1: 6, y0: -45, y1: 45 },
  i1: { x0: 0, x1: 6, y0: -2, y1: 2 }, emf2: { x0: 0, x1: 6, y0: -0.3, y1: 0.3 },
  phiW: { x0: 0, x1: 3, y0: 0, y1: 1.5 }, emfW: { x0: 0, x1: 3, y0: 0, y1: 2 },
  phiX: { x0: 0, x1: 2, y0: -40, y1: 40 }, emfX: { x0: 0, x1: 2, y0: -60, y1: 60 },
  v: { x0: 0, x1: 5, y0: 0, y1: 1 }, pw: { x0: 0, x1: 5, y0: 0, y1: 0.2 },
  iS: { x0: 0, x1: 4, y0: -2, y1: 2 }, eS: { x0: 0, x1: 4, y0: -6, y1: 6 },
  iRL: { x0: 0, x1: 8, y0: -3, y1: 3 }, vRL: { x0: 0, x1: 8, y0: -12, y1: 12 },
  qLC: { x0: 0, x1: +(2 * M.LC.T * 1e3).toFixed(2), y0: -100, y1: 100 }, iLC: { x0: 0, x1: +(2 * M.LC.T * 1e3).toFixed(2), y0: -100, y1: 100 },
};
// live energy bars (the LC circuit): heights set in main.js, full height = the total Q²/2C
export const BARS = { x: 90, w: 56, gap: 50, base: 112, top: 16 };
const barChart = (key, items, top) => `<svg class="chart" viewBox="0 0 ${W} ${BARS.base + 26}" role="img" aria-label="Energy bar chart, live">
  <line class="zero" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap) - BARS.gap + 20}" y1="${BARS.base}" y2="${BARS.base}"/>
  <line class="grid" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap) - BARS.gap + 20}" y1="${BARS.top}" y2="${BARS.top}" style="stroke:${COLOR.faint};stroke-dasharray:3 3"/>
  <text class="ax" x="${BARS.x - 26}" y="${BARS.top + 4}" text-anchor="end">${top}</text><text class="ax" x="${BARS.x - 26}" y="${BARS.base + 4}" text-anchor="end">0</text>
  ${items.map(([k, name, color], i) => `<rect data-bar="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap)}" width="${BARS.w}" y="${BARS.base}" height="0" style="fill:${color};stroke:${COLOR.axis};stroke-width:.8"/>
    <text class="lab" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base + 18}" text-anchor="middle">${name}</text>
    <text class="ax" data-val="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base - 6}" text-anchor="middle"></text>`).join('')}
</svg>`;
const sq = k => `눈금 한 칸 = ${k}`;
const two = (l, r, o) => `<div class="charts">${chart({ L: R[l], Rt: R[r], cursors: [[l], [r, 1]], ...o })}</div>`;

// Lenz's four cases, from the model at mid-run
const lenzRows = M.CASES.map(c => {
  const r = M.lenzCase(c, M.LENZ.run * 0.6), Bdir = r.Bx < 0 ? '←' : '→', grows = c.move === 'in';
  return `<tr><td>${c.name}</td><td>${Bdir} ${grows ? 'growing' : 'shrinking'}</td><td>${f(r.emf * 1e6, 1)} µV</td><td>${r.emf > 0 ? '←' : '→'}</td></tr>`;
}).join('');
const steps = rows => `<table class="data eqs">${rows.map(([e, n]) => `<tr><td>${e}</td><td>${n}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "15장", title: "유도", sub: "자기선속이 변하면 기전력이 생긴다",
    body: `
      <p class="lede">전류는 자기장을 만듭니다. 패러데이는 그 반대를 발견했습니다. 고리를 지나는 자기 선속이 <b>변하면</b> 고리에 전류가 흐릅니다.</p>
      <div class="eq">${tex(String.raw`\Phi_B = \int \vec{B}\cdot d\vec{A}\qquad \mathcal{E} = -\frac{d\Phi_B}{dt}`)}</div>
      <p>자기 선속은 고리를 경계로 하는 면 위에서 자기장을 합한 값이며, 단위는 웨버(T·m²)입니다. 감은 수가 <i>N</i>이면 ${tex.inline(String.raw`\mathcal{E} = -N\frac{d\Phi}{dt}`)}입니다. 기전력은 시작도 끝도 없는 <b>유도 전기장</b>의 ${tex.inline(String.raw`\oint \vec{E}\cdot d\vec{s}`)}이며, 이 전기장은 보존력장이 아닙니다. 여기서는 자석이 고리에 다가왔다가 멀어집니다. ε은 Φ의 기울기에 음의 부호를 붙인 값입니다.</p>
      ${two('phi0', 'emf0', { xlabel: "t (s)", ylabel: "Φ (µWb)", rlabel: "ε (µV)", label: "시간에 따른 고리를 지나는 자기 선속과 기전력",
        series: [{ pts: samples(160, 0, 6, t => M.fluxScene(t).Phi * 1e6) }, { r: 1, pts: samples(160, 0, 6, t => M.fluxScene(t).emf * 1e6) }] })}
      <p class="hintline">고리를 클릭하면 B·dA를 조각별로 볼 수 있습니다. 1 m = 10칸, ${sq("5 mA")}.</p>`,
    cam: { target: [ST.flux + 1.0, 1.7, 0], az: 30, el: 12, dist: 13 }, lit: 'flux', scene: 'flux', look: {},
    fig: "고리를 드나드는 자석",
  },
  {
    kicker: '15.1', title: "렌츠 법칙", sub: "전류는 변화를 방해하는 방향으로 흐른다",
    body: `
      <p class="lede">음의 부호: 유도 전류는 선속 자체가 아니라 선속의 <b>변화를 방해하는</b> 자기장 <i>B</i><sub>ind</sub>를 만듭니다.</p>
      <table class="data"><tr><th>경우</th><th>고리에서의 B</th><th>ε</th><th>B<sub>ind</sub></th></tr>${lenzRows}</table>
      <ul class="rules">
        <li>선속 증가: <i>B</i><sub>ind</sub>는 <i>B</i>와 반대 방향입니다.</li>
        <li>선속 감소: <i>B</i><sub>ind</sub>는 <i>B</i>와 같은 방향입니다.</li>
        <li>오른손 법칙으로 <i>B</i><sub>ind</sub>에서 <i>I</i>의 방향을 구합니다.</li>
      </ul>
      <p>이는 에너지 보존입니다. 고리는 다가오는 자극을 밀어내고 멀어지는 자극을 끌어당기므로, 전류를 만들려면 일이 필요합니다. 속이 찬 금속에서는 같은 제동 때문에 <b>맴돌이 전류</b>가 생겨 금속을 가열합니다. 넓이 벡터가 왼쪽을 향하면 <i>B</i>가 왼쪽을 향할 때 Φ > 0입니다.</p>
      <p class="hintline">고리를 클릭하면 그 고리의 자기장이 점선으로 나타납니다. <i>I</i>와 점선 화살표는 방향만 나타냅니다. ${sq("10 mT")}.</p>`,
    cam: { target: [ST.lenz - 0.35, 2.1, 0], az: 26, el: 8, dist: 21 }, lit: 'nIn', scene: 'lenz', look: {},
    fig: "N극 또는 S극, 다가옴 또는 멀어짐",
  },
  {
    kicker: '15.2', title: "상호 유도", sub: "한 전류가 다른 코일에 기전력을 만든다",
    body: `
      <p class="lede">코일 1의 전류가 변하면 코일 2를 지나는 자기장도 변합니다. 그 선속은 <i>I</i><sub>1</sub>에 비례하므로</p>
      <div class="eq">${tex(String.raw`\mathcal{E}_2 = -N_2\frac{d\Phi_2}{dt} = -M\frac{dI_1}{dt}`)}</div>
      <p><b>상호 인덕턴스</b> <i>M</i>은 기하학적 구조로 정해집니다. 100회 감은 이 코일들에서는 ${f(M.COILS.M * 1e6, 0)} µH입니다. <b>철심</b>을 넣으면 철이 두 코일 사이로 선속을 전달해 μ<sub>r</sub> ≈ ${M.CORE.muR}배 더 강해지며, <i>M</i> = ${f(M.CORE.M * 1e3, 0)} mH입니다. <i>I</i>(<i>t</i>)가 증가하면 <i>B</i>(<i>t</i>)는 왼쪽으로 커지고 <i>B</i><sub>ind</sub>는 오른쪽을 향합니다.</p>
      ${two('i1', 'emf2', { xlabel: "t (s)", ylabel: "I₁ (A)", rlabel: "ε₂ (mV)", label: "시간에 따른 코일 1의 전류와 코일 2의 기전력",
        series: [{ pts: samples(120, 0, 6, t => M.coilsScene(t).I1) }, { r: 1, pts: samples(120, 0, 6, t => M.coilsScene(t).emf * 1e3) }] })}
      <p class="hintline">둘 중 하나를 클릭하세요. 코일 1에서 ${sq("4 A")}, 코일 2에서 0.5 mA, 철심에서 0.25 T.</p>`,
    cam: { target: [ST.mutual, 1.95, 0], az: 26, el: 10, dist: 13.5 }, lit: 'mutual', scene: 'mutual', look: {},
    fig: "두 코일과 철심",
  },
  {
    kicker: '15.3', title: "도선에서 멀어짐", sub: "더 약한 자기장 쪽으로",
    body: `
      <p class="lede">${M.WIRE.b * 100} × ${M.WIRE.a * 100} cm 고리가 ${M.WIRE.I} A의 전류가 흐르는 도선에서 ${M.WIRE.v * 100} cm/s로 멀어집니다. ${tex.inline(String.raw`B = \frac{\mu_0 I}{2\pi r}`)}이(가) 변하므로 띠로 나누어 합합니다:</p>
      ${steps([
        [tex.inline(String.raw`\Phi = \int_r^{r+a} \frac{\mu_0 I}{2\pi s}\,b\,ds`), 'strips'],
        [tex.inline(String.raw`\quad = \frac{\mu_0 Ib}{2\pi}\ln\left(\frac{r + a}{r}\right)`), ''],
        [tex.inline(String.raw`\mathcal{E} = \frac{\mu_0 Iabv}{2\pi r(r + a)}`), tex.inline(String.raw`-\frac{d\Phi}{dt}`)],
      ])}
      <p>도선 아래쪽에서 <i>B</i>는 지면 안쪽을 향하며 줄어들므로, 전류는 시계 방향으로 흘러 지면 안쪽 자기장을 더합니다.</p>
      ${two('phiW', 'emfW', { xlabel: "t (s)", ylabel: "Φ (µWb)", rlabel: "ε (µV)", label: "시간에 따른 자기선속과 기전력",
        series: [{ pts: samples(90, 0, 3, t => M.wireScene(t).Phi * 1e6) }, { r: 1, pts: samples(90, 0, 2.999, t => M.wireScene(t).emf * 1e6) }] })}
      <p class="hintline">고리를 클릭하면 띠가 나타납니다. ⊗ 넓이 ∝ <i>B</i>. ${sq("0.4 mA")}.</p>`,
    cam: { target: [ST.wire - 0.3, 2.2, 0], az: 6, el: 6, dist: 17 }, lit: 'wire', scene: 'wire', look: {},
    fig: "긴 직선 도선과 멀어지는 고리",
  },
  {
    kicker: '15.4', title: "운동 기전력", sub: "자기장 속을 움직이는 막대",
    body: `
      <p class="lede">금속 막대가 <i>B</i> 속에서 속력 <i>v</i>로 움직입니다. 막대 속의 각 전하도 함께 움직이며 막대 방향으로 <i>F</i> = <i>qv</i>×<i>B</i>를 받습니다.</p>
      <p>자유 전하는 한쪽 끝에 +가, 다른 쪽 끝에 −가 쌓일 때까지 미끄러집니다. 이들이 만드는 전기장 <i>E</i>가 반대로 밀며, 전하는 다음 조건에서 멈춥니다.</p>
      <div class="eq">${tex(String.raw`qE = qvB\quad\Rightarrow\quad \mathcal{E} = EL = BLv`)}</div>
      <table class="data">
        <tr><td><i>B</i>, <i>L</i>, <i>v</i></td><td>${M.BAR.B} T, ${M.BAR.L * 100} cm, ${M.BAR.v} m/s</td></tr>
        <tr><td>${tex.inline(String.raw`E = vB`)}</td><td>${f(M.BAR.E, 2)} V/m</td></tr>
        <tr><td>${tex.inline(String.raw`\mathcal{E} = BLv`)}</td><td>${f(M.BAR.emf, 2)} V</td></tr>
      </table>
      <p>회로가 닫혀 있지 않으므로 전하가 분리된 뒤에는 <b>전류가 흐르지 않습니다</b>. 막대를 멈추면 전하는 다시 퍼집니다.</p>
      <p class="hintline">막대를 클릭하면 전하 하나가 받는 두 힘을 볼 수 있습니다. 1 m = 4칸, ${sq("0.25 V/m")}.</p>`,
    cam: { target: [ST.bar, 1.75, 0], az: 8, el: 6, dist: 15 }, lit: 'bar', scene: 'bar', look: {},
    fig: "0.4 T의 자기장 속에서 0.5 m/s로 움직이는 막대",
  },
  {
    kicker: '15.5', title: "자기장을 통과함", sub: "가장자리만 영향을 준다",
    body: `
      <p class="lede">${M.CROSS.w * 100} × ${M.CROSS.h * 100} cm 고리가 ${M.CROSS.B} T인 ${M.CROSS.W * 100} cm 폭의 영역을 ${M.CROSS.v} m/s로 지나갑니다.</p>
      <table class="data">
        <tr><th>단계</th><th>Φ</th><th>ε</th></tr>
        <tr><td>들어가는 중</td><td>증가</td><td>${tex.inline(String.raw`-Bhv = -${f(M.CROSS.B * M.CROSS.h * M.CROSS.v * 1e3, 0)}\ \text{mV}`)}</td></tr>
        <tr><td>완전히 안에 있음</td><td>일정 ${tex.inline(String.raw`Bhw`)}</td><td>0</td></tr>
        <tr><td>나오는 중</td><td>감소</td><td>+${f(M.CROSS.B * M.CROSS.h * M.CROSS.v * 1e3, 0)} mV</td></tr>
      </table>
      <p>균일한 자기장에서는 세워진 두 변이 모두 <i>BLv</i>를 가지며 같은 방향으로 밀어 내므로, 고리를 따라서는 서로 상쇄됩니다. 전류는 한 변만 안에 있고 다른 변이 밖에 있는 동안에만 흐릅니다. ${M.CROSS.R} Ω에 ${f(M.CROSS.B * M.CROSS.h * M.CROSS.v / M.CROSS.R * 1e3, 0)} mA가 흐릅니다.</p>
      ${two('phiX', 'emfX', { xlabel: "t (s)", ylabel: "Φ (mWb)", rlabel: "ε (mV)", label: "시간에 따른 자기선속과 기전력",
        series: [{ pts: samples(200, 0, 2, t => M.crossScene(t).Phi * 1e3) }, { r: 1, pts: samples(400, 0, 1.999, t => M.crossScene(t).emf * 1e3) }] })}
      <p class="hintline">고리를 클릭하면 각 변이 받는 힘을 볼 수 있습니다. ${sq("0.2 A")}.</p>`,
    cam: { target: [ST.crossing, 1.75, 0], az: 6, el: 6, dist: 15 }, lit: 'crossing', scene: 'crossing', look: {},
    fig: "들어감, 통과, 나옴",
  },
  {
    kicker: '15.6', title: "레일 위의 막대", sub: "회로가 있는 운동 기전력",
    body: `
      <p class="lede">저항으로 이어진 레일이 회로를 닫습니다. 막대에 ${M.RAIL.v0} m/s의 속력을 주고 놓습니다.</p>
      ${steps([
        [tex.inline(String.raw`\Phi = BLx,\quad \mathcal{E} = BLv,\quad I = \frac{BLv}{R}`), 'counterclockwise'],
        [tex.inline(String.raw`F = ILB = \frac{B^2L^2v}{R}`), 'backward'],
        [tex.inline(String.raw`v = v_0e^{-t/\tau},\quad \tau = \frac{mR}{B^2L^2}`), `${f(M.RAIL.tau, 1)} s`],
      ])}
      <p>제동력은 속력에 따라 커지므로 막대는 지수적으로 느려지며 ${f(M.RAIL.v0 * M.RAIL.tau * 100, 0)} cm를 나아갑니다. 이때 필요한 일률 <i>Fv</i>는 정확히 <i>I</i><sup>2</sup><i>R</i>와 같으며, 운동 에너지 ${f(0.5 * M.RAIL.m * M.RAIL.v0 ** 2 * 1e3, 0)} mJ 전부가 열이 됩니다.</p>
      ${two('v', 'pw', { xlabel: "t (s)", ylabel: "v (m/s)", rlabel: "P = I²R (W)", label: "시간에 따른 막대의 속력과 소비 전력. 색칠한 넓이가 열입니다",
        under: `<path data-area="pw" style="fill:${COLOR.grid}"/>`, series: [{ pts: samples(100, 0, 5, t => M.railScene(t).v) }, { r: 1, pts: samples(100, 0, 5, t => M.railScene(t).P) }], marks: [[M.RAIL.tau, M.RAIL.v0 / Math.E, "τ에서 v₀/e"]] })}
      <p class="live" id="raillive"></p>
      <p class="hintline">회로를 클릭하세요. ${sq("2 A")}, 즉 0.25 N.</p>`,
    cam: { target: [ST.rails, 1.7, 0], az: 6, el: 7, dist: 15.5 }, lit: 'rails', scene: 'rails', look: {},
    fig: "자신의 전류에 의한 제동",
  },
  {
    kicker: '15.7', title: "인덕턴스", sub: "코일은 자신의 변화를 방해한다",
    body: `
      <p class="lede">코일의 전류는 자신의 감은 선을 지나는 선속을 만듭니다. 전류가 변하면 선속이 변하고, 그 변화를 방해하는 <b>역기전력</b>이 유도됩니다.</p>
      ${steps([
        [tex.inline(String.raw`L = \frac{N\Phi}{I},\quad \mathcal{E}_L = -L\frac{dI}{dt}`), "헨리, H"],
        [tex.inline(String.raw`B = \mu_0 nI\quad\Rightarrow\quad L = \frac{\mu_0 N^2 A}{\ell}`), `${f(M.SOL.L * 1e3, 2)} mH`],
        [tex.inline(String.raw`U = \tfrac12 LI^2,\quad u = \frac{B^2}{2\mu_0}`), 'stored'],
      ])}
      <p>${M.SOL.len * 100} cm에 ${M.SOL.N}회 감았고 반지름은 ${M.SOL.r * 100} cm입니다 (이렇게 짧은 코일에서는 μ<sub>0</sub><i>nI</i>가 ${f((1 - M.solCentreB(1) / (M.MU0 * M.SOL.n)) * 100, 0)} % 큽니다). ${M.SOL.ramp} s 동안 전류를 0 → ${M.SOL.Imax} A로 올리면 ε<sub><i>L</i></sub> = ${f(-M.SOL.L * M.SOL.Imax / M.SOL.ramp * 1e3, 2)} mV가 되고, 일정한 전류에서는 0입니다. 인덕터는 갑작스러운 변화를 완화합니다.</p>
      ${two('iS', 'eS', { xlabel: "t (s)", ylabel: "I (A)", rlabel: "ε_L (mV)", label: "시간에 따른 전류와 역기전력",
        series: [{ pts: samples(200, 0, 4, t => M.solCurrent(t).I) }, { r: 1, pts: samples(400, 0, 3.999, t => M.solScene(t).emfL * 1e3) }] })}
      <p class="hintline">400회 중 25회만 그렸습니다. 클릭하면 한 바퀴의 선속을 볼 수 있습니다. ${sq("5 mT")}.</p>`,
    cam: { target: [ST.solenoid, 1.85, 0], az: 22, el: 12, dist: 11.5 }, lit: 'solenoid', scene: 'solenoid', look: {},
    fig: "전류를 증가시키는 솔레노이드",
  },
  {
    kicker: '15.8', title: "RL 회로", sub: "증가와 감소, τ = L/R",
    body: `
      <p class="lede">${M.RL.E} V, ${M.RL.R} Ω, ${M.RL.L} H. 고리를 한 바퀴 돌면 ${tex.inline(String.raw`\mathcal{E} - IR - L\frac{dI}{dt} = 0`)}이므로</p>
      <div class="eq">${tex(String.raw`I = \frac{\mathcal{E}}{R}\left(1 - e^{-t/\tau}\right),\quad \tau = \frac{L}{R}`)}</div>
      <p>처음에는 인덕터가 <b>열린 스위치</b>와 같아서 <i>I</i> = 0이고 ${M.RL.E} V 전부가 인덕터에 걸립니다. 나중에는 <b>그냥 도선</b>처럼 됩니다: ${tex.inline(String.raw`I = \frac{\mathcal{E}}{R} = ${f(M.RL.Imax, 0)}\ \text{A}`)}. 전지를 빼도 인덕터가 전류를 <i>I</i><sub>0</sub><i>e</i><sup>−<i>t</i>/τ</sup>로 계속 흐르게 하며, ${tex.inline(String.raw`\tfrac12 LI^2 = ${f(0.5 * M.RL.L * M.RL.Imax ** 2, 0)}\ \text{J}`)}은(는) 열이 됩니다. τ = ${f(M.RL.tau, 1)} s.</p>
      ${two('iRL', 'vRL', { xlabel: "t (s)", ylabel: "I (A)", rlabel: "ΔV (V)", label: "시간에 따른 전류와 인덕터 전압: 증가 후 감소",
        series: [{ pts: samples(320, 0, 7.999, t => M.rlScene(t).I) }, { r: 1, pts: samples(320, 0, 7.999, t => M.rlScene(t).VL), tag: [4.6, -8.5, "L dI/dt"] }],
        marks: [[M.RL.tau, M.rlScene(M.RL.tau).I, '63 %'], [M.RL.phase + M.RL.tau, M.rlScene(M.RL.phase + M.RL.tau).I, '37 %']] })}
      <p class="hintline">검은색: <i>I</i>, 오른쪽 눈금은 <i>IR</i>. 회로를 클릭하면 각 ΔV를 볼 수 있습니다. ${sq("4 A")}.</p>`,
    cam: { target: [ST.rl - 0.15, 1.75, 0], az: 8, el: 8, dist: 14 }, lit: 'rl', scene: 'rl', look: {},
    fig: "12 V, 4 Ω, 2 H",
  },
  {
    kicker: '15.9', title: "LC 진동", sub: "코일을 통해 왔다 갔다 하는 전하",
    body: `      <p class="lede">${f(M.LC.C * 1e6, 0)} µF 축전기를 ${f(M.LC.Q * 1e6, 0)} µC으로 충전한 뒤 ${f(M.LC.L * 1e3, 0)} mH 코일에 연결합니다. 전하는 코일을 통해 흘러나가 지나치고, 극판을 반대로 충전한 다음 다시 되돌아옵니다.</p>
      ${steps([
        [tex.inline(String.raw`\frac{q}{C} + L\frac{dI}{dt} = 0`), "고리 법칙"],
        [tex.inline(String.raw`L\frac{d^2q}{dt^2} + \frac{q}{C} = 0`), tex.inline(String.raw`I = \frac{dq}{dt}`)],
        [tex.inline(String.raw`q = Q\cos\omega t,\quad I = -\omega Q\sin\omega t`), tex.inline(String.raw`\omega = \frac{1}{\sqrt{LC}} = ${f(M.LC.w, 0)}\ \text{rad/s}`)],
      ])}
      <p>주기는 ${tex.inline(String.raw`T = 2\pi\sqrt{LC} = ${f(M.LC.T * 1e3, 2)}\ \text{ms}`)} (${f(M.LC.f, 0)} Hz)이고, 그림은 ${Math.round(M.LC.slow / 10) * 10}배 느리게 진행됩니다. 전류는 <i>q</i>가 0을 지날 때 최대 ω<i>Q</i> = ${f(M.LC.Imax * 1e3, 0)} mA이고, 극판이 가득 찼을 때 0입니다. 둘은 주기의 4분의 1만큼 어긋나 있습니다. 코일의 역기전력이 전류를 <i>q</i> = 0 너머로 계속 흐르게 합니다.</p>
      ${two('qLC', 'iLC', { xlabel: "t (ms)", ylabel: "q (µC)", rlabel: "I (mA)", label: "위쪽 극판의 전하와 전류의 시간에 따른 변화",
        series: [{ pts: samples(200, 0, 2 * M.LC.T * 1e3, t => M.lcScene(t * 1e-3).q * 1e6) }, { r: 1, pts: samples(200, 0, 2 * M.LC.T * 1e3, t => M.lcScene(t * 1e-3).I * 1e3) }],
        marks: [[M.LC.T * 1e3, 100, 'T', 6, 14]] })}
      <div class="eq">${tex(String.raw`\frac{q^2}{2C} + \tfrac12 LI^2 = \frac{Q^2}{2C} = ${f(M.LC.U * 1e3, 2)}\ \text{mJ}`)}</div>
      <div class="charts">${barChart('lc', [['UE', "U_E = q²/2C", COLOR.blueLo], ['UB', "U_B = ½LI²", COLOR.lo], ['U', 'total', COLOR.board]], `${f(M.LC.U * 1e3, 2)} mJ`)}</div>
      <table class="data"><tr><th>용수철에 매단 물체</th><th>LC 회로</th></tr>
        <tr><td>${tex.inline(String.raw`x,\quad v`)}</td><td>${tex.inline(String.raw`q,\quad I`)}</td></tr>
        <tr><td>${tex.inline(String.raw`m,\quad k`)}</td><td>${tex.inline(String.raw`L,\quad 1/C`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 kx^2,\quad \tfrac12 mv^2`)}</td><td>${tex.inline(String.raw`q^2/2C,\quad \tfrac12 LI^2`)}</td></tr></table>
      <p class="hintline">극판이나 코일을 클릭하면 각각에 저장된 에너지를 볼 수 있습니다. ${sq("10 kV/m (E), 2 mT (B), 100 mA (I)")}.</p>`,
    cam: { target: [ST.lc + 0.3, 1.8, 0], az: 8, el: 8, dist: 12.5 }, lit: 'lcCap', scene: 'lc', look: {},
    fig: "25 µF, 40 mH, 100 µC",
  },
];

// ---------- click a scene: what it breaks into ----------
const lenzPlate = c => ({
  text: c.move === 'in'
    ? `${c.pole}극이 가까워지면서 고리를 지나는 자기장이 더 많아집니다. 고리는 자신의 자기장(점선)이 고리를 반대 방향으로 지나도록 하는 전류로 반응하고, 가까운 쪽 면도 ${c.pole}극이 됩니다. 같은 극끼리이므로 자석은 밀려납니다.`
    : `${c.pole}극이 멀어지면서 고리를 지나는 자기장이 줄어듭니다. 이제 전류는 그 감소를 보충하도록 고리를 같은 방향으로 지나는 자기장(점선)을 만들고, 가까운 쪽 면은 ${c.pole === 'N' ? 'S' : 'N'}극이 되어 자석을 다시 끌어당깁니다.`,
  facts: s => { const r = M.lenzCase(c, s.lenz.t); return [['distance', `${f(r.d * 100, 1)} cm`], ["중심에서의 B", `${f(Math.abs(r.Bx) * 1e3, 2)} mT ${r.Bx < 0 ? '←' : '→'}`], ["Φ (면적 벡터 ←)", `${f(r.Phi * 1e6, 2)} µWb`], ["ε = −dΦ/dt", `${f(r.emf * 1e6, 2)} µV`], ["I = ε/R (R = 10 mΩ)", `${f(r.I * 1e3, 2)} mA`]]; },
});
export const PLATES = {
  flux: { text: `고리에 평평한 면을 펼치고 작은 조각 dA로 나눕니다. 각 조각에서 B·dA는 면을 수직으로 뚫고 지나는 자기장에 조각의 넓이를 곱한 값입니다(회색 화살표: 고리의 축 방향 성분). 이를 모두 더하면 Φ가 됩니다. 자석 가까이에서는 화살표가 길고, 멀어지면 거의 0으로 줄어듭니다.`,
    facts: s => { const r = M.fluxScene(s.flux.t); return [["자석까지의 거리", `${f(r.d * 100, 1)} cm`], ["중심에서의 B", `${f(r.Bc * 1e3, 2)} mT`], ["Φ = ∫B·dA", `${f(r.Phi * 1e6, 2)} µWb`], ["ε = −dΦ/dt", `${f(r.emf * 1e6, 1)} µV`], ["I = ε/R (R = 10 mΩ)", `${f(r.I * 1e3, 2)} mA`]]; } },
  ...Object.fromEntries(M.CASES.map(c => [c.key, lenzPlate(c)])),
  mutual: { text: `코일 1의 자기력선(전류에 따라 옅어짐)이 코일 2를 지납니다. 코일 2의 각 감은 수를 지나는 자기선속은 ${tex.inline(String.raw`\frac{MI_1}{N_2}`)}입니다. I₁이 증가하는 동안 코일 2의 전류는 그에 반대되는 자기장(점선)을 만들고, I₁이 감소하는 동안에는 같은 방향의 자기장을 만듭니다.`,
    facts: s => { const r = M.coilsScene(s.coil.t); return [['I₁', `${f(r.I1, 2)} A`], ['dI₁/dt', `${f(r.dI1, 2)} A/s`], ['M', `${f(M.COILS.M * 1e6, 0)} µH`], ["ε₂ = −M dI₁/dt", `${f(r.emf * 1e3, 3)} mV`], ["I₂ (R = 1 Ω)", `${f(r.I2 * 1e3, 3)} mA`]]; } },
  core: { text: `2차 코일을 빼낸 모습입니다. 철심이 자기선속을 이끌어 두 코일의 모든 감은 수에 같은 Φ = BA가 지납니다. 2차 코일의 기전력은 한 감은 수의 기전력의 N₂배이고, ${tex.inline(String.raw`\frac{\mathcal{E}_2}{\mathcal{E}_1} = \frac{N_2}{N_1}`)}이며, 이것이 변압기가 전압을 바꾸는 원리입니다.`,
    facts: s => { const r = M.coreScene(s.coil.t); return [['I₁', `${f(r.I1, 3)} A`], ["B = μᵣμ₀N₁I₁/ℓ", `${f(r.B, 3)} T`], ["철심 없음", `${f(r.Bair * 1e3, 3)} mT`], ["한 번 감은 코일당 Φ", `${f(r.Phi * 1e6, 1)} µWb`], ["ε₂ = −N₂ dΦ/dt", `${f(r.emf2 * 1e3, 2)} mV`], ['ε₂/ε₁', `${f(r.emf2 / (r.emf1 || 1e-30), 2)}`]]; } },
  wire: { text: `B는 고리를 가로질러서는 변하지만 도선을 따라서는 변하지 않으므로, 고리를 도선과 나란한 띠로 자릅니다. 각 띠는 폭 b, 높이 dr이며 자기장 세기에 따라 색이 칠해져 있습니다. 각 띠의 선속은 B(r)·b dr이고, 적분하면 로그가 나옵니다. 다르게 보면, 가까운 변은 B_near bv로, 먼 변은 B_far bv로 자기장을 자르며, 그 차가 ε입니다.`,
    facts: s => { const r = M.wireScene(s.wire.t); return [["r (가까운 쪽)", `${f(r.r * 100, 1)} cm`], ["가까운 쪽 B", `${f(r.Bnear * 1e6, 0)} µT`], ["먼 쪽 B", `${f(r.Bfar * 1e6, 0)} µT`], ['Φ', `${f(r.Phi * 1e6, 3)} µWb`], ["ε = (B_near − B_far)bv", `${f(r.emf * 1e6, 3)} µV`], ["I (R = 10 mΩ)", `${f(r.I * 1e3, 3)} mA`]]; } },
  bar: { text: `막대 속의 + 전하 하나를 생각합니다. 자기력 qv×B가 이 전하를 막대 위쪽으로 밀고, 이미 양 끝에 쌓인 전하들이 만드는 전기장 E가 qE로 아래쪽으로 밉니다. 힘이 평형을 이루면 전하는 막대와 함께 움직일 뿐입니다. 막대를 따라 단위 전하당 한 일은 vB·L = ε입니다.`,
    facts: s => { const r = M.barScene(s.bar.t, s.bar.resting); return [['v', `${f(r.v, 2)} m/s`], ["qvB (양성자 하나의 전하)", `${(r.Fmag).toExponential(2)} N`], ['qE', `${(M.E_CHARGE * r.E).toExponential(2)} N`], ["E = vB", `${f(r.E, 2)} V/m`], ["ε = BLv", `${f(r.emf, 3)} V`], ['current', '0']]; } },
  crossing: { text: `자기장 안에 있는 각 세로변에서는 v×B가 전하를 변을 따라 위로 밀어 기전력 BLv를 만듭니다. 한쪽 변만 들어 있으면 그 힘이 전류를 고리를 따라 흐르게 합니다. 두 변이 모두 들어 있으면 두 힘이 고리를 돌며 정면으로 맞서 상쇄되어, 고리가 자기장 속을 움직이는 중에도 ε = 0입니다.`,
    facts: s => { const r = M.crossScene(s.cross.t); return [["앞쪽 변", r.inLead ? "자기장 속" : 'outside'], ["뒤쪽 변", r.inTrail ? "자기장 속" : 'outside'], ["각 변 BLv", `${f(r.sideEmf * 1e3, 0)} mV`], ['Φ', `${f(r.Phi * 1e3, 1)} mWb`], ["고리를 따라 ε", `${f(r.emf * 1e3, 0)} mV`], ["I = ε/R", `${f(r.I * 1e3, 0)} mA`]]; } },
  rails: { text: `색칠한 넓이 Lx는 선속이 지나는 고리이며, 막대가 움직이면 넓어집니다. 유도된 전류는 막대를 따라 위로 흐르고, 그 전류에 작용하는 ILB는 뒤쪽을 향합니다(빨강: 유일한 수평 방향의 힘, 곧 알짜힘). 제동 일률 Fv가 저항을 가열합니다.`,
    facts: s => { const r = M.railScene(s.rail.t); return [['v', `${f(r.v, 3)} m/s`], ["ε = BLv", `${f(r.emf, 3)} V`], ["I = ε/R", `${f(r.I, 3)} A`], ["F = ILB", `${f(r.F, 3)} N`], ["Fv", `${f(r.F * r.v, 4)} W`], ['I²R', `${f(r.P, 4)} W`], ["지금까지 발생한 열", `${f(r.heat * 1e3, 1)} mJ`]]; } },
  solenoid: { text: `긴 코일 안에서 B = μ₀nI는 균일하므로 각 감은 수의 선속은 Φ = BA입니다(색칠한 한 바퀴). N바퀴 전체의 선속은 NΦ이고, ${tex.inline(String.raw`\frac{N\Phi}{I}`)}가 인덕턴스입니다. I가 변하면 NΦ가 변하고, 역기전력 ${tex.inline(String.raw`-L\frac{dI}{dt}`)}은 그 변화를 방해하는 방향을 향합니다. 전류가 증가하는 동안에는 전류가 들어가는 쪽이 +입니다.`,
    facts: s => { const r = M.solScene(s.sol.t); return [['I', `${f(r.I, 2)} A`], ["B = μ₀nI", `${f(r.B * 1e3, 2)} mT`], ["한 번 감은 코일당 Φ = BA", `${f(r.Phi * 1e6, 2)} µWb`], ["NΦ = LI", `${f(r.NPhi * 1e3, 3)} mWb`], ["ε_L = −L dI/dt", `${f(r.emfL * 1e3, 2)} mV`], ["U = ½LI²", `${f(r.U * 1e3, 2)} mJ`]]; } },
  rl: { text: `전류를 따라 고리를 한 바퀴 돕니다. 전지를 지나 위로(+ε, 연결된 동안), 저항을 지나 아래로(−IR), 인덕터를 지나 아래로(${tex.inline(String.raw`-L\frac{dI}{dt}`)}). 합은 언제나 0입니다. 전류가 커질 때는 인덕터가 저항이 받지 못하는 몫을 받고, 줄어들 때는 인덕터가 전원이 됩니다.`,
    facts: s => { const r = M.rlScene(s.rl.t); return [[r.growing ? "증가, t" : "감소, t", `${f(r.s, 2)} s`], ['I', `${f(r.I, 3)} A`], ["ε (전지)", `${f(r.emfBat, 1)} V`], ['IR', `${f(r.VR, 2)} V`], ["L dI/dt", `${f(r.VL, 2)} V`], ["U = ½LI²", `${f(r.U, 2)} J`], ["열 발생률 I²R", `${f(r.P, 2)} W`]]; } },
  lcCap: { text: `에너지는 극판 사이의 전기장에 있습니다(색칠한 부분: 많을수록 진함). ${tex.inline(String.raw`\Delta V = \frac{q}{C}`)}이고, ${tex.inline(String.raw`U_E = \frac{q^2}{2C} = \tfrac12 C\,\Delta V^2`)}입니다. 극판이 코일을 통해 방전되면 색이 옅어지고, 극판이 반대로 충전되면 E가 반전된 채 다시 진해집니다.`,
    facts: s => { const r = M.lcScene(s.lc.t); return [["t (실제)", `${f(s.lc.t * 1e3, 2)} ms`], ["q (위쪽 극판)", `${f(r.q * 1e6, 1)} µC`], ["ΔV = q/C", `${f(r.V, 2)} V`], ["E = ΔV/d (d = 1 mm)", `${f(r.E / 1e3, 2)} kV/m`], ["U_E = q²/2C", `${f(r.UE * 1e3, 3)} mJ`], ["U_E + U_B", `${f((r.UE + r.UB) * 1e3, 3)} mJ`]]; } },
  lcCoil: { text: `에너지는 코일의 자기장에 있습니다(색칠한 부분). ${tex.inline(String.raw`U_B = \tfrac12 LI^2`)}는 q가 0을 지날 때 가장 큽니다. 코일의 역기전력은 매 순간 축전기의 ΔV와 같으므로 ${tex.inline(String.raw`L\frac{dI}{dt} = -\frac{q}{C}`)}입니다. 극판이 충전되는 동안에는 전류를 늦추고, 방전되는 동안에는 전류가 계속 흐르게 합니다.`,
    facts: s => { const r = M.lcScene(s.lc.t); return [["I = dq/dt", `${f(r.I * 1e3, 1)} mA`], ["dI/dt = −q/LC", `${f(r.dI, 0)} A/s`], ["L dI/dt", `${f(M.LC.L * r.dI, 2)} V`], ["B = LI/NA (1600회 감김)", `${f(r.B * 1e3, 3)} mT`], ["U_B = ½LI²", `${f(r.UB * 1e3, 3)} mJ`], ["U_E + U_B", `${f((r.UE + r.UB) * 1e3, 3)} mJ`]]; } },
};

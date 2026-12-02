// Chapter 8, page by page (AP Physics 1, Unit 8: fluids). Text and charts on the left page; on the
// right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, SC, PY6, PY7 } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;

// ---------- small SVG charts for the left page, with live cursors ----------
const W = 420, P = { l: 44, r: 14, t: 16, b: 30 };
export const CURSORS = {};       // key → (x, y) → [cx, cy]
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, h = 170, ylabels, xlabels }) {
  const H = h;
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  for (const c of cursors) CURSORS[c] = (x, y) => [sx(x), sy(y)];
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const [yt, yb] = ylabels || [y1, y0], [xl, xr] = xlabels || [x0, x1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${yt}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${yb}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${xl}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${xr}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
const sample = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// Bernoulli's energy per volume at the three points, as stacked bars
function bernBars() {
  const H = 150, top = 85, sy = v => P.t + (1 - v / top) * (H - P.t - P.b), bw = 60;
  const cols = M.BERN.pts.map((p, k) => {
    const x = P.l + 40 + k * 120; let y0 = 0, out = '';
    for (const [val, fill] of [[p.P, COLOR.grid], [p.K / 1000 * 1000, COLOR.blueLo], [p.U, COLOR.mid]]) {
      const v = val / 1000; if (v > 0.01) out += `<rect x="${x}" y="${sy(y0 + v)}" width="${bw}" height="${sy(y0) - sy(y0 + v)}" fill="${fill}" stroke="${COLOR.mid}" stroke-width=".8"/>`; y0 += v;
    }
    return out + `<text class="lab" x="${x + bw / 2}" y="${H - 9}" text-anchor="middle">지점 ${k + 1}</text>`;
  }).join('');
  const tot = sy(M.BERN.E / 1000);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="세 지점에서의 단위 부피당 에너지: 압력 부분, 운동 부분, 위치 부분의 합은 항상 같은 총합이다">
    <line class="grid" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>${cols}
    <line class="trend" x1="${P.l}" x2="${W - P.r}" y1="${tot}" y2="${tot}"/><text class="lab" x="${W - P.r}" y="${tot - 6}" text-anchor="end">합계 ${f(M.BERN.E / 1000, 0)} kPa</text>
    <text class="ax" x="${P.l - 6}" y="${sy(top) + 4}" text-anchor="end">${top}</text><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">kPa = kJ/m³: P (연한 색) + ½ρv² (파랑) + ρgy (회색)</text>
  </svg>`;
}

const at = (k, dx = 0, dy = 0.5, dz = 0) => [STATIONS[k] + dx, dy, dz];
const Bp = M.BERN.pts;

export const PAGES = [
  {
    kicker: "8장", title: "유체", sub: 'density',
    body: `
      <p class="lede"><b>유체</b>는 흐르는 모든 것, 즉 액체나 기체입니다. 분자가 제자리에 고정되어 있지 않아서 담긴 그릇의 모양이 됩니다. 유체는 단위 부피당 질량인 <b>밀도</b>로 나타냅니다.</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m}{V}`)}</div>
      <p>이 다섯 개의 정육면체는 모두 한 변이 10 cm, 즉 1.0 L로 부피가 같지만 질량은 코르크의 ${f(M.MATERIALS[0].mass)} kg에서 철의 ${f(M.MATERIALS[4].mass)} kg까지 크게 다릅니다. 질량-부피 그래프에서 각 물질은 직선이며, 그 기울기가 밀도입니다.</p>
      <p>밀도는 물체가 아니라 물질의 성질입니다. 정육면체를 반으로 자르면 <i>m</i>과 <i>V</i>가 모두 절반이 됩니다. <b>이상 유체</b>는 비압축성(밀도가 변하지 않음)이며 마찰 없이 흐릅니다. 물은 이에 매우 가깝습니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3, xlabel: "부피 (L)", ylabel: "질량 (kg): 기울기 = ρ", label: "다섯 가지 물질의 질량-부피 그래프: 기울기가 밀도인 직선", h: 150,
        series: M.MATERIALS.map(m => ({ pts: [[0, 0], [Math.min(1, 3 / m.mass), Math.min(m.mass, 3)]], tag: { cork: [0.78, 0.24, 'cork'], ice: [0.62, 0.95, "얼음, 물"], water: null, al: [0.66, 1.8, 'aluminium'], iron: [0.4, 2.3, 'iron'] }[m.key] })) })}</div>
      <p class="hintline">정육면체를 클릭하면 각각 여덟 조각으로 잘립니다.</p>`,
    cam: { target: at('density', 0, 0.06), az: -14, el: 16, dist: 3.4 }, lit: 'blocks', scene: 'density', look: {},
    fig: "1리터짜리 정육면체 다섯 개",
  },
  {
    kicker: '8.1', title: "압력", sub: "넓이에 퍼진 힘",
    body: `
      <p class="lede"><b>압력</b>은 면에 수직으로 누르는 힘을 넓이로 나눈 값입니다.</p>
      <div class="eq">${tex(String.raw`P = \frac{F_\perp}{A}`)}</div>
      <p>압력은 스칼라이며 단위는 파스칼입니다. 1 Pa = 1 N/m². 질량 ${M.PERSON.m} kg인 같은 사람(${f(M.PERSON.W, 0)} N)이 눈 위에 두 번 서 있습니다.</p>
      <table class="data">
        <tr><th></th><th>넓이</th><th>압력</th></tr>
        <tr><td>신발</td><td>${f(M.SHOE.A, 3)} m²</td><td>${kPa(M.P_SHOE)}</td></tr>
        <tr><td>설피</td><td>${f(M.SNOWSHOE.A, 2)} m²</td><td>${kPa(M.P_SNOW, 2)}</td></tr>
      </table>
      <p>넓이가 8배이면 압력은 8분의 1이 되어 눈이 버텨 줍니다. 못은 반대로 작용합니다. 넓이 1 cm²인 머리를 ${M.NAIL.F} N으로 누르면 넓이 0.5 mm²인 끝은 나무를 ${f(M.NAIL.F / M.NAIL.tip / 1e6, 0)} MPa의 압력으로 누릅니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 0.5, y0: 0, y1: 30, xlabel: "접촉 넓이 (m²)", ylabel: "P = W/A (kPa)", label: "무게가 같을 때 접촉 넓이에 따른 압력: P는 1/A로 감소한다", h: 118,
        series: [{ pts: sample(A => Math.min(M.PERSON.W / A / 1000, 30), 0.0229, 0.5) }], marks: [[M.SHOE.A, M.P_SHOE / 1000, 'shoes'], [M.SNOWSHOE.A, M.P_SNOW / 1000, 'snowshoes', -40, -10]] })}</div>
      <p class="hintline">화살표: 눈을 누르는 힘으로, 125 cm²당 하나이며 1 kPa당 ${f(SC.shoeP * 1e5, 1)} cm입니다. 클릭하면 사람들이 들어 올려집니다.</p>`,
    cam: { target: at('pressure', 0, 0.9), az: -18, el: 12, dist: 10.5 }, lit: 'feet', scene: 'pressure', look: {},
    fig: "같은 무게, 더 넓은 넓이",
  },
  {
    kicker: '8.2', title: "압력과 깊이", sub: "위에 있는 물의 무게",
    body: `
      <p class="lede">물속의 압력은 위에 있는 물의 무게에서 생깁니다. 높이 <i>h</i>, 넓이 <i>A</i>인 물기둥의 무게는 ρ<i>Ah g</i>이므로 맨 위의 압력에 ρ<i>gh</i>를 더합니다.</p>
      <div class="eq">${tex(String.raw`P = P_0 + \rho g h`)}</div>
      <p><i>P</i><sub>0</sub> = ${kPa(M.P0)}은 수면을 누르는 대기압입니다. <i>P</i>는 <b>절대</b>압력이고, ρ<i>gh</i>만은 대기압을 넘는 부분인 <b>게이지</b>압력입니다. 물속으로 ${f(M.P0 / (M.RHO * M.G), 1)} m 내려갈 때마다 압력은 약 1기압씩 늘어납니다. 10 m 깊이에서 잠수부는 ${kPa(M.pAt(10), 0)}을 느낍니다.</p>
      <p>같은 깊이에서는 주변 물의 모양과 관계없이 압력이 모든 방향으로 같습니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 240, xlabel: "깊이 h (m)", ylabel: "압력 (kPa)", cursors: ['depth', 'gauge'], label: "깊이에 따른 절대압력과 게이지압력: 서로 평행한 직선", h: 150,
        series: [{ pts: [[0, M.P0 / 1000], [12, M.pAt(12) / 1000]], tag: [7.4, M.pAt(7.4) / 1000 + 4, 'absolute'] }, { cls: 'trend', pts: [[0, 0], [12, M.gauge(12) / 1000]], tag: [8.6, M.gauge(8.6) / 1000 - 32, "게이지 압력 ρgh"] }] })}</div>
      <p class="hintline">화살표는 1 kPa당 ${f(SC.lakeP * 1e5, 1)} cm입니다. 잠수부를 클릭하면 위쪽의 물기둥이 보입니다.</p>`,
    cam: { target: at('depth', 0.2, 6.4), az: -12, el: 6, dist: 44 }, lit: 'diver', scene: 'depth', look: {},
    fig: "잠수부, 1 m에서 10 m 깊이까지",
  },
  {
    kicker: '8.3', title: "파스칼 원리", sub: "어디서나 느껴지는 압력",
    body: `
      <p class="lede">밀폐된 용기 속 액체를 누르면 늘어난 압력이 액체의 모든 부분과 모든 벽에 줄어들지 않고 전달됩니다. 이것이 <b>파스칼 원리</b>입니다.</p>
      <p>작은 피스톤을 ${M.PASCAL.F1} N으로 누르면 어디서나 ${tex.inline(String.raw`\Delta P = \frac{F_1}{A_1}`)} = ${kPa(M.PASCAL.dP, 2)}만큼 압력이 늘어납니다. 넓이가 ${f(M.PASCAL.A2 / M.PASCAL.A1, 0)}배인 큰 피스톤 아래에서는 같은 Δ<i>P</i>가 ${f(M.PASCAL.F2, 0)} N의 힘을 내어 ${f(M.PASCAL.load, 1)} kg을 받칠 수 있습니다.</p>
      <div class="eq">${tex(String.raw`\frac{F_1}{A_1} = \frac{F_2}{A_2}`)}</div>
      <p>공짜는 없습니다. 물은 압축되지 않으므로 왼쪽에서 눌려 내려간 부피만큼 오른쪽이 올라옵니다. <i>A</i><sub>1</sub><i>d</i><sub>1</sub> = <i>A</i><sub>2</sub><i>d</i><sub>2</sub>. 큰 피스톤은 ${f(M.PASCAL.A2 / M.PASCAL.A1, 0)}배 덜 움직이므로 들어간 일과 나온 일이 같습니다. <i>F</i><sub>1</sub><i>d</i><sub>1</sub> = <i>F</i><sub>2</sub><i>d</i><sub>2</sub>.</p>
      <table class="data">
        <tr><th></th><th>넓이</th><th>힘</th><th>이동 거리</th></tr>
        <tr><td>작은 피스톤</td><td>${f(M.PASCAL.A1 * 1e4, 0)} cm²</td><td>${M.PASCAL.F1} N</td><td>${f(M.PASCAL.stroke * 100, 0)} cm</td></tr>
        <tr><td>큰 피스톤</td><td>${f(M.PASCAL.A2 * 1e4, 0)} cm²</td><td>${f(M.PASCAL.F2, 0)} N</td><td>${f(M.PASCAL.stroke * 100 * M.PASCAL.A1 / M.PASCAL.A2, 0)} cm</td></tr>
      </table>
      <p class="hintline">작은 화살표 하나는 넓이 ${f(M.PASCAL.A1 * 1e4, 0)} cm²인 조각에 작용하는 Δ<i>P</i>입니다. 작은 피스톤 아래에 하나, 큰 피스톤 아래에 열여섯 개가 있습니다. 클릭하면 모든 벽에서의 Δ<i>P</i>를 볼 수 있습니다.</p>`,
    cam: { target: at('pascal', -0.15, 0.8), az: -18, el: 14, dist: 7.2 }, lit: 'pascal', scene: 'pascal', look: {},
    fig: "같은 ΔP, 열여섯 배의 넓이",
  },
  {
    kicker: '8.4', title: "부력", sub: "아르키메데스 원리",
    body: `
      <p class="lede">물은 물속에 잠긴 물체의 모든 면을 누르며, 깊은 곳일수록 더 세게 누릅니다. 옆면에 작용하는 힘은 서로 상쇄되고, 아랫면을 위로 미는 힘이 윗면을 아래로 미는 힘보다 큽니다. 이 차이가 <b>부력</b>입니다.</p>
      <p>한 변이 <i>s</i>인 정육면체에서: (<i>P</i><sub>bottom</sub> − <i>P</i><sub>top</sub>)<i>s</i>² = ρ<i>gs</i>·<i>s</i>² = ρ<i>Vg</i>이며, 이는 밀려난 물의 무게와 같습니다.</p>
      <div class="eq">${tex(String.raw`F_b = \rho_\text{fluid} V_\text{displaced}\, g`)}</div>
      <p>부력은 정육면체가 잠기는 동안 커지다가, 그 후에는 아무리 깊이 들어가도 ${f(M.BUOY.Fb, 0)} N으로 일정합니다. 나머지는 줄이 받치며, <b>겉보기 무게</b>는 <i>T</i> = <i>W</i> − <i>F</i><sub>b</sub> = ${f(M.BUOY.W - M.BUOY.Fb, 0)} N으로, 원래의 ${f(M.BUOY.W, 0)} N보다 작아집니다.</p>
      <div class="charts">${chart({ x0: -0.35, x1: 0.75, y0: 0, y1: 900, xlabel: "아랫면의 깊이 (m)", ylabel: "힘 (N)", cursors: ['fb', 'T'], label: "정육면체가 잠긴 깊이에 따른 부력과 줄의 장력", h: 140, xlabels: ['−0.35', '0.75'],
        series: [{ pts: sample(d => M.buoy(M.BUOY.L0 - d).Fb, -0.35, 0.75), tag: [0.45, M.BUOY.Fb + 10, 'F_b'] }, { pts: sample(d => M.buoy(M.BUOY.L0 - d).T, -0.35, 0.75), tag: [0.45, M.BUOY.W - M.BUOY.Fb + 10, "T = W − F_b"] }, { cls: 'trend', pts: [[-0.35, M.BUOY.W], [0.75, M.BUOY.W]], tag: [0.6, M.BUOY.W + 10, 'W'] }] })}</div>
      <p class="hintline">게이지 압력은 kPa당 ${f(SC.buoyP * 1e5, 1)} cm, 힘은 N당 ${f(SC.buoyF * 1000, 1)} mm로 나타냈습니다. 클릭하면 각 면이 받는 전체 힘을 볼 수 있습니다.</p>`,
    cam: { target: at('buoy', 0, 0.95), az: -20, el: 8, dist: 6.8 }, lit: 'cube', scene: 'buoy', look: {},
    fig: `줄에 매달린 한 변 ${f(M.BUOY.s * 100, 0)} cm의 알루미늄 정육면체`,
  },
  {
    kicker: '8.5', title: "뜰까 가라앉을까", sub: "밀도 비교",
    body: `
      <p class="lede">물체가 물보다 밀도가 작으면, 밀려난 물의 무게가 물체의 무게와 같아질 때까지만 가라앉습니다. ρ<sub>fluid</sub><i>V</i><sub>under</sub><i>g</i> = ρ<sub>obj</sub><i>Vg</i>이므로</p>
      <div class="eq">${tex(String.raw`\frac{V_\text{under}}{V} = \frac{\rho_\text{obj}}{\rho_\text{fluid}}`)}</div>
      <table class="data">
        <tr><th></th><th>ρ (kg/m³)</th><th>결과</th></tr>
        <tr><td>나무 블록</td><td>${M.WOOD.rho}</td><td>뜬다, ${f(100 * M.WOOD.draft / M.WOOD.s, 0)}% 잠김</td></tr>
        <tr><td>얼음</td><td>${M.ICE.rho}</td><td>뜬다, ${f(100 * M.ICE.draft / M.ICE.s, 1)}% 잠김</td></tr>
        <tr><td>강철 공</td><td>${M.BALL.rho}</td><td>가라앉는다</td></tr>
        <tr><td>강철 배, 평균</td><td>${f(M.SHIP.avg, 0)}</td><td>뜬다, ${f(M.SHIP.draft * 100, 1)} cm 깊이</td></tr>
      </table>
      <p>바닷물에서 빙산은 ${f(100 * M.fractionUnder(917, M.RHO_SEA), 0)}%가 잠깁니다. 공의 <i>F</i><sub>b</sub> = ${f(M.BALL.Fb, 0)} N은 공의 무게 ${f(M.BALL.W, 0)} N을 감당하지 못하고, 나머지는 바닥이 위로 밀어 줍니다. 배는 공기를 품도록 모양을 만든 강철입니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.5, y0: 0, y1: 1.15, xlabel: "ρ_물체 / ρ_물", ylabel: "물에 잠긴 비율", label: "밀도비에 따른 잠기는 비율: 1까지는 밀도비와 같고, 그 이상에서는 가라앉는다", h: 104, ylabels: ['', '0'],
        series: [{ pts: [[0, 0], [1, 1], [1.5, 1]], tag: [1.02, 1.0, "가라앉음 →"] }], marks: [[M.SHIP.avg / 1000, M.SHIP.avg / 1000, 'ship'], [0.6, 0.6, 'wood'], [0.917, 0.917, 'ice', -26, -8]] })}</div>
      <p class="hintline">힘은 N당 ${f(SC.floatF * 1000, 1)} mm로 나타냈습니다. 클릭하면 밀려난 물을 들어 올려 볼 수 있습니다.</p>`,
    cam: { target: at('float', 0.15, 0.55), az: -10, el: 9, dist: 12.5 }, lit: 'float', scene: 'float', look: {},
    fig: "나무, 얼음, 강철 공, 강철 배",
  },
  {
    kicker: '8.6', title: "연속 방정식", sub: "들어간 만큼 나온다",
    body: `
      <p class="lede">물은 압축되지 않고 관에서 새지도 않으므로, 매초 모든 단면을 같은 부피가 지나갑니다. 이것이 <b>부피 유량</b> <i>Q</i> = <i>Av</i>입니다.</p>
      <div class="eq">${tex(String.raw`A_1 v_1 = A_2 v_2`)}</div>
      <p>관의 반지름이 절반으로 좁아지면 단면적은 4분의 1이 되어, 물의 속력은 4배로 빨라집니다. ${f(M.FLOW.v1, 1)} m/s에서 ${f(M.FLOW.v2, 1)} m/s가 됩니다. 어디서나 <i>Q</i> = ${f(M.FLOW.Q * 1000, 0)} L/s입니다.</p>
      <p>짙은 색 물 조각을 따라가 보세요. 넓은 부분에서는 짧고 굵고, 좁은 부분에서는 같은 부피가 길고 가늘어집니다. 호스 끝을 엄지손가락으로 막으면 같은 일이 일어납니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 0.3, y0: 0, y1: 3, xlabel: "단면적 A (m²)", ylabel: "속력 v = Q/A (m/s)", cursors: ['flow'], label: "단면적에 따른 속력: v는 1/A에 따라 감소한다", h: 150,
        series: [{ pts: sample(A => Math.min(M.FLOW.Q / A, 3), M.FLOW.Q / 3, 0.3) }], marks: [[M.FLOW.A1, M.FLOW.v1, 'A₁', -6, -10], [M.FLOW.A2, M.FLOW.v2, 'A₂']] })}</div>
      <p class="hintline">속도는 m/s당 ${f(SC.flowV * 100, 0)} cm로 나타냈습니다. 관을 클릭하면 두 단면을 꺼내 볼 수 있습니다.</p>`,
    cam: { target: at('continuity', 0, PY6 + 0.1), az: -12, el: 14, dist: 14 }, lit: 'pipe', scene: 'continuity', look: {},
    fig: "넓이가 4분의 1이면 속력은 네 배",
  },
  {
    kicker: '8.7', title: "베르누이", sub: "유체의 에너지 보존",
    body: `
      <p class="lede">관을 따라 흐르는 물 한 조각을 따라가 봅시다. 빨라지는 곳에서는 무언가가 앞으로 밀어 주어야 합니다. 뒤쪽의 압력이 앞쪽보다 높아야 합니다. 그래서 <b>빠른 흐름은 압력이 낮습니다</b>.</p>
      <p>흐름을 따라 단위 부피당 에너지가 보존됩니다(이상 유체, 정상 흐름).</p>
      <div class="eq">${tex(String.raw`P + \tfrac12\rho v^2 + \rho g y = \text{constant}`)}</div>
      <table class="data">
        <tr><th></th><th><i>v</i></th><th><i>y</i></th><th><i>P</i> (게이지)</th></tr>
        ${Bp.map((p, k) => `<tr><td>${k + 1} ${["넓고 낮은 곳", "좁고 낮은 곳", "넓음, 높음"][k]}</td><td>${f(p.v, 1)} m/s</td><td>${f(p.y, 1)} m</td><td>${kPa(p.P)}</td></tr>`).join('')}
      </table>
      <div class="charts">${bernBars()}</div>
      <p class="hintline">속력은 절반으로 나타냈습니다. 압력은 kPa당 ${f(SC.bernP * 1e5, 1)} cm입니다. 클릭하면 막대를 관 옆에 세워 볼 수 있습니다.</p>`,
    cam: { target: at('bernoulli', 0.8, PY7 + 0.6), az: -12, el: 10, dist: 24.5 }, lit: 'bernoulli', scene: 'bernoulli', look: {},
    fig: "좁은 곳은 빠르고, 높은 곳은 느리다",
  },
  {
    kicker: '8.8', title: "토리첼리의 법칙", sub: "구멍에서 나오는 물줄기",
    body: `
      <p class="lede">물이 수면보다 <i>h</i> 아래의 구멍에서 나옵니다. 열린 수면(대기압, 거의 정지 상태)에서 분출되는 물줄기(다시 대기압)까지 베르누이 법칙을 적용하면 압력 항이 상쇄되어 ρ<i>gh</i> = ½ρ<i>v</i>²이 되므로</p>
      <div class="eq">${tex(String.raw`v = \sqrt{2gh}`)}</div>
      <p>이는 <i>h</i>만큼 자유 낙하하는 물방울의 속력과 같습니다. 여기서 <i>h</i>는 처음에 ${f(M.TANK.h0, 1)} m이므로 <i>v</i> = ${f(M.torricelli(M.TANK.h0))} m/s입니다. 탱크의 물이 빠지면 <i>h</i>와 <i>v</i>가 함께 줄어듭니다.</p>
      <p>밖으로 나온 물방울은 모두 포물선 운동을 합니다. 수평으로 <i>v</i>, 연직으로는 ${f(M.jetFlight, 3)} s 동안 ${f(M.TANK.yh, 2)} m 떨어집니다. 수평 도달 거리는 ${tex.inline(String.raw`vt = 2\sqrt{h\,y_\text{hole}}`)}이며, 가득 찼을 때 ${f(M.jetRange(M.TANK.h0))} m입니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 5, xlabel: "구멍 위 물의 높이 h (m)", ylabel: "물줄기의 속력 v (m/s)", cursors: ['tank'], label: "물의 높이에 따른 분출 속력: 2gh의 제곱근", h: 150,
        series: [{ pts: sample(h => M.torricelli(h), 0, 1.2) }] })}</div>
      <p class="hintline">속도는 m/s당 ${f(SC.jetV * 100, 0)} cm로 나타냈습니다. 탱크를 클릭하면 물방울의 속도를 분해해 볼 수 있습니다.</p>`,
    cam: { target: at('torricelli', -0.05, 1.15), az: -14, el: 10, dist: 10 }, lit: 'tank', scene: 'torricelli', look: {},
    fig: "구멍으로 물이 빠지는 탱크",
  },
];

// ---------- click a scene: what it breaks into ----------
const b4 = s => s.st4;
export const PLATES = {
  blocks: { text: `각 정육면체가 더 작은 정육면체 여덟 개로 나뉩니다. 각 조각은 질량이 8분의 1, 부피도 8분의 1이므로 밀도는 같습니다. 밀도는 물질의 성질이지, 양에 따라 달라지는 것이 아닙니다.`,
    facts: () => M.MATERIALS.map(m => [`${m.name}: ${f(m.mass / 8, 3)} kg / 0.125 L`, `${m.rho} kg/m³`]) },
  feet: { text: `사람들이 위로 올라가면, 눈 위에는 접촉 면적만 남습니다. 전체 힘은 둘 다 ${f(M.PERSON.W, 0)} N으로 같지만, 설피는 힘을 8배의 면적에 퍼뜨리므로 각 접촉 부분이 받는 압력은 8분의 1입니다.`,
    facts: () => [["무게 W", `${f(M.PERSON.W, 0)} N`], ["신발: W / A", `${f(M.PERSON.W, 0)} / ${f(M.SHOE.A, 3)} = ${kPa(M.P_SHOE)}`], ["설피: W / A", `${f(M.PERSON.W, 0)} / ${f(M.SNOWSHOE.A, 2)} = ${kPa(M.P_SNOW, 2)}`], ['ratio', `${f(M.P_SHOE / M.P_SNOW, 0)}×`]] },
  diver: { text: `더 진한 기둥은 잠수부 바로 위의 물이며, 단면은 1 m²입니다. 이 물의 무게를 1 m²에 나눈 것이 게이지 압력 ρgh입니다. 여기에 위쪽의 대기압을 더하면 절대 압력이 됩니다. 아래에서 오는 화살표가 위에서 오는 것보다 조금 더 긴데, 발이 머리보다 더 깊이 있기 때문입니다.`,
    facts: s => { const d = M.diveDepth(s.clock); return [["깊이 h", `${f(d, 2)} m`], ["물기둥의 무게 ρ(1 m²)h g", `${f(M.gauge(d) / 1000, 1)} kN`], ["게이지 압력 ρgh", kPa(M.gauge(d))], ["절대압력 P₀ + ρgh", kPa(M.pAt(d))], ["기압 단위로", `${f(M.pAt(d) / M.P0, 2)} atm`]]; } },
  pascal: { text: `밀어 주어 생긴 추가 압력은 모든 벽과 두 피스톤에서 같습니다. 달라지는 것은 압력이 작용하는 면적입니다. 큰 피스톤의 면적은 16배이므로 힘도 16배입니다.`,
    facts: s => { const p = M.pascal(s.clock); return [["모든 곳에서 ΔP", kPa(M.PASCAL.dP, 2)], ["F₁ = ΔP·A₁", `${M.PASCAL.F1} N`], ["F₂ = ΔP·A₂", `${f(M.PASCAL.F2, 0)} N`], ["작은 피스톤이 d₁만큼 내려감", `${f(p.d1 * 100, 1)} cm`], ["큰 피스톤이 d₂만큼 올라감", `${f(p.d2 * 100, 2)} cm`], ["일 F₁d₁ = F₂d₂", `${f(M.PASCAL.F1 * p.d1, 2)} J`]]; } },
  cube: { text: `각 면의 화살표가 그 면이 받는 전체 힘, 즉 면의 중심에서의 <i>P</i>·<i>A</i>로 바뀝니다. 네 옆면은 서로 짝을 이루어 상쇄됩니다. 아랫면에서 윗면을 뺀 것이 부력이며, 정육면체가 밀어낸 물의 무게와 같습니다.`,
    facts: s => { const b = b4(s), A = M.BUOY.s ** 2, top = M.gaugeAtY(b.yb + M.BUOY.s, b.L) * A, bot = M.gaugeAtY(b.yb, b.L) * A;
      return [["아랫면에서 위로", `${f(bot, 1)} N`], ["윗면에서 아래로", `${f(top, 1)} N`], ["F_b = 아랫면 − 윗면", `${f(bot - top, 1)} N`], ["ρ V_잠긴 g", `${f(b.Fb, 1)} N`], ["장력 T = W − F_b", `${f(b.T, 1)} N`], ["수면 상승", `${f((b.L - M.BUOY.L0) * 1000, 1)} mm`]]; } },
  float: { text: `각 파란 블록은 그 물체가 밀어낸 물을 들어 올린 것입니다. 뜨는 물체의 경우 그 무게가 물체의 무게와 정확히 같습니다. 강철 공은 자기 부피만큼의 물을 모두 밀어내지만 그래도 충분하지 않습니다.`,
    facts: () => [["나무: W = F_b", `${f(M.WOOD.W, 0)} N`], ["얼음: W = F_b", `${f(M.ICE.W, 0)} N`], ["강철 공: W, F_b", `${f(M.BALL.W, 0)} N, ${f(M.BALL.Fb, 0)} N`], ["배: W = F_b", `${f(M.SHIP.W, 0)} N (강철 ${f(M.SHIP.m, 1)} kg)`]] },
  pipe: { text: `두 단면이 밖으로 빠져나옵니다. 매초 ${f(M.FLOW.Q * 1000, 0)} L가 둘 다 지나갑니다. ${f(M.FLOW.A1, 3)} m²를 ${f(M.FLOW.v1, 1)} m/s로, ${f(M.FLOW.A2, 3)} m²를 ${f(M.FLOW.v2, 1)} m/s로 지납니다.`,
    facts: s => { const A = M.PIPE1.area(s.slab6); return [['A₁v₁', `${f(M.FLOW.A1, 4)} × ${f(M.FLOW.v1, 1)} = ${f(M.FLOW.Q, 4)} m³/s`], ['A₂v₂', `${f(M.FLOW.A2, 4)} × ${f(M.FLOW.v2, 1)} = ${f(M.FLOW.Q, 4)} m³/s`], ["어두운 단면: A", `${f(A, 4)} m²`], ["그 속력 Q/A", `${f(M.FLOW.Q / A, 2)} m/s`]]; } },
  bernoulli: { text: `각 점 뒤에는 그 점의 단위 부피당 에너지가 쌓여 있습니다. 압력(연한 색), 운동 에너지 ½ρv²(파랑), 위치 에너지 ρgy(회색)입니다. 이들은 서로 주고받지만 쌓인 높이는 항상 같습니다. 같은 교환이 날개를 들어 올립니다. 휘어진 윗면 위의 공기가 더 빨리 움직여 위에서 누르는 압력이 아래에서 누르는 압력보다 작아집니다.`,
    facts: () => Bp.map((p, k) => [`점 ${k + 1}: P + ½ρv² + ρgy`, `${f(p.P / 1000, 1)} + ${f(p.K / 1000, 1)} + ${f(p.U / 1000, 1)} = ${f((p.P + p.K + p.U) / 1000, 1)} kPa`]) },
  tank: { text: `점선은 현재 속력에서의 경로입니다. 나온 지 0.25 s 뒤의 물방울은 나올 때와 같은 수평 속력 v(회색, 가로)를 가지며, 아래쪽으로 g·t만큼 속력이 늘었습니다(회색, 세로).`,
    facts: s => { const h = s.h8, v = M.torricelli(h); return [['h', `${f(h)} m`], ["v = √(2gh)", `${f(v)} m/s`], ["½v² = gh", `${f(0.5 * v * v, 2)} = ${f(M.G * h, 2)} J/kg`], ["떨어지는 데 걸리는 시간", `${f(M.jetFlight, 3)} s`], ['range', `${f(M.jetRange(h))} m`]]; } },
};

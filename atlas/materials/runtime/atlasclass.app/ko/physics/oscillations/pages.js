// Chapter 6, page by page (after the AP Physics 1 organizer, Unit 7). Text and charts on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, P_SCALE, PAPER, TQ_ARC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const deg = r => (r / M.DEG).toFixed(0);

// ---------- small SVG charts for the left page, with live cursors ----------
const W = 420, P = { l: 44, r: 14, t: 16, b: 30 };
export const CURSORS = {};       // key → (x, y) → [cx, cy]
export const LIVE = {};          // key → (t) → path d, for a series that is redrawn every frame
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, h = 170, ylabels, xlabels }) {
  const H = h;
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  for (const c of cursors) CURSORS[c] = (x, y) => [sx(x), sy(y)];
  const toD = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('');
  for (const s of series) if (s.live) { LIVE[s.live] = t => toD(s.fn(t)); s.pts = s.fn(0); }
  const paths = series.map(s => `<path class="${s.cls || 'curve'}"${s.live ? ` data-live="${s.live}"` : ''} d="${toD(s.pts)}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const [yt, yb] = ylabels || [y1, y0], [xl, xr] = xlabels || [x0, x1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${yt}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${yb}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${xl}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${xr}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
const sample = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
const T2 = 2 * M.T0;

const at = (k, dx = 0, dy = 0.35) => [STATIONS[k] + dx, dy, 0];

export const PAGES = [
  {
    kicker: "6단원", title: "진동", sub: "왔다 갔다, 그리고 다시 되돌아온다",
    body: `
      <p class="lede"><b>진동</b>은 <b>평형</b> 위치를 중심으로 왔다 갔다 하는 운동입니다. 변위에 비례하는 <b>복원력</b>이 평형 위치 쪽으로 물체를 잡아당길 때를 <b>단순 조화 운동</b>(SHM)이라고 합니다. 이때 주기는 변하지 않습니다.</p>
      <table class="data">
        <tr><td>진폭 <i>A</i>: 평형 위치에서 가장 먼 거리</td><td>${f(M.A)} m</td></tr>
        <tr><td>주기 <i>T</i>: 한 번 완전히 진동하는 데 걸리는 시간</td><td>${f(M.T0, 3)} s</td></tr>
        <tr><td>진동수 ${tex.inline(String.raw`f = \frac{1}{T}`)}: 1초당 진동 횟수</td><td>${f(M.F0, 3)} Hz</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -M.A, y1: M.A, ylabels: ['+A', '−A'], xlabel: 'time', ylabel: "위치 x", cursors: ['x0'], label: "시간에 따른 위치: 코사인 함수", h: 140,
        series: [{ pts: sample(u => M.spring(u * T2).x, 0, 1) }], marks: [[0.5, M.A, 'T', -3, 16]] })}</div>
      <p class="hintline">윤곽선은 같은 시간 간격으로 찍은 스트로보 이미지입니다. 블록이 느린 양 끝에서는 윤곽선이 촘촘하게 모입니다. 블록을 클릭하면 v와 a를 볼 수 있습니다.</p>`,
    cam: { target: at('spring', -0.25, 0.3), az: -20, el: 20, dist: 7.6 }, lit: 'spring', scene: 'spring', look: {},
    fig: "마찰 없는 바닥 위에서 용수철에 매달린 블록",
  },
  {
    kicker: '6.1', title: "훅의 법칙", sub: "복원력",
    body: `
      <p class="lede">용수철을 늘이거나 누르면, 끝이 움직인 거리에 비례하는 힘으로 되밀어 냅니다.</p>
      <div class="eq">${tex(String.raw`F_s = -k\Delta x`)}</div>
      <p><i>k</i> = ${M.K} N/m는 용수철의 단단함을 나타내는 <b>용수철 상수</b>입니다. 음의 부호는 힘이 항상 변위의 <b>반대 방향</b>을 향한다는 뜻입니다. 중력과 수직항력은 서로 상쇄되므로 <i>F</i><sub>s</sub>가 알짜힘이고 ${tex.inline(String.raw`a = -\frac{k}{m}x`)}입니다(빨간색).</p>
      <table class="data">
        <tr><th>위치</th><th>힘, 가속도</th><th>속력</th></tr>
        <tr><td>${tex.inline(String.raw`x = \pm A`)}</td><td>${f(M.FMAX, 1)} N, ${f(M.AMAX, 1)} m/s²: 최대</td><td>0</td></tr>
        <tr><td>${tex.inline(String.raw`x = 0`)}</td><td>0</td><td>${f(M.VMAX, 1)} m/s: 최대</td></tr>
      </table>
      <div class="charts">${chart({ x0: -M.A, x1: M.A, y0: -M.FMAX, y1: M.FMAX, xlabel: "변위 x (m)", ylabel: "F (N)", cursors: ["Fx"], label: "변위에 따른 용수철 힘: 기울기가 −k인 직선", h: 130,
        series: [{ pts: [[-M.A, M.FMAX], [M.A, -M.FMAX]], tag: [0.12, -2.4, "기울기 −k"] }] })}</div>
      <p class="hintline">블록을 클릭하면 자유물체도를 볼 수 있습니다.</p>`,
    cam: { target: at('hooke', -0.2, 0.3), az: -16, el: 14, dist: 7.8 }, lit: 'hooke', scene: 'hooke', look: {},
    fig: "힘은 항상 x = 0을 향한다",
  },
  {
    kicker: '6.2', title: "x, v, a", sub: "코사인 함수와 그 기울기",
    body: `
      <p class="lede">종이 띠가 블록 밑에서 빠져나가므로, 블록이 시간에 따른 자신의 위치를 그립니다. 바로 코사인 곡선입니다.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`x = A\cos 2\pi ft`)}</td><td>양 끝에서 ±<i>A</i></td></tr>
        <tr><td>${tex.inline(String.raw`v = -2\pi fA\sin 2\pi ft`)}</td><td><i>x</i> = 0에서 최대 ${f(M.VMAX)} m/s</td></tr>
        <tr><td>${tex.inline(String.raw`a = -4\pi^2 f^2 A\cos 2\pi ft`)}</td><td>±<i>A</i>에서 최대 ${f(M.AMAX)} m/s²</td></tr>
      </table>
      <p>각 그래프는 바로 위 그래프의 기울기입니다: cos → −sin → −cos. 그리고 <i>a</i>는 <i>x</i>를 뒤집고 크기를 바꾼 것입니다.</p>
      <div class="charts">
        ${chart({ x0: 0, x1: 1, xlabels: ['', ''], y0: -1, y1: 1, ylabels: ['+A', '−A'], xlabel: '', ylabel: 'x', cursors: ['tx'], label: "위치: 코사인", h: 78, series: [{ pts: sample(u => Math.cos(2 * Math.PI * 2 * u), 0, 1) }] })}
        ${chart({ x0: 0, x1: 1, xlabels: ['', ''], y0: -1, y1: 1, ylabels: ['+max', '−max'], xlabel: '', ylabel: 'v', cursors: ['tv'], label: "속도: 마이너스 사인", h: 78, series: [{ pts: sample(u => -Math.sin(2 * Math.PI * 2 * u), 0, 1) }] })}
        ${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -1, y1: 1, ylabels: ['+max', '−max'], xlabel: 'time', ylabel: 'a', cursors: ['ta'], label: "가속도: 마이너스 코사인", h: 88, series: [{ pts: sample(u => -Math.cos(2 * Math.PI * 2 * u), 0, 1) }] })}
      </div>
      <p class="hintline">곡선을 클릭하면 펜이 있는 지점의 기울기, 즉 속도를 볼 수 있습니다.</p>`,
    cam: { target: [STATIONS.trace - 0.1, 0, 1.45], az: -10, el: 52, dist: 11 }, lit: 'trace', scene: 'trace', look: {},
    fig: "블록이 t에 따른 x를 그린다",
  },
  {
    kicker: '6.3', title: "에너지", sub: "주고받을 뿐, 사라지지 않는다",
    body: `
      <p class="lede">마찰이 없으면 전체 에너지는 일정합니다. 블록의 운동과 용수철 사이를 오갈 뿐입니다.</p>
      <div class="eq">${tex(String.raw`\tfrac12 kA^2 = \tfrac12 mv^2 + \tfrac12 kx^2`)}</div>
      <p>±<i>A</i>에서는 모두 용수철에 있으므로 ${tex.inline(String.raw`\tfrac12 kA^2 = ${f(M.E)}\ \text{J}`)}입니다. <i>x</i> = 0에서는 모두 운동 에너지이므로 ${tex.inline(String.raw`\tfrac12 mv_\text{max}^2 = \tfrac12 kA^2`)}이고 ${tex.inline(String.raw`v_\text{max} = \sqrt{\frac{k}{m}}\cdot A = ${f(M.VMAX)}\ \text{m/s}`)}입니다. 두 에너지가 같아지는 위치는 ${tex.inline(String.raw`x = \frac{A\sqrt2}{2} = ${f(M.X_HALF, 3)}\ \text{m}`)}이며, 정확히 절반 지점이 아닙니다.</p>
      <div class="charts">${chart({ x0: -M.A, x1: M.A, y0: 0, y1: M.E, xlabel: "위치 x (m)", ylabel: "에너지 (J)", cursors: ['U', 'K'], label: "위치에 따른 운동 에너지와 용수철 에너지", h: 140,
        series: [{ pts: sample(x => 0.5 * M.K * x * x, -M.A, M.A), tag: [0.27, 0.32, 'U'] }, { pts: sample(x => M.E - 0.5 * M.K * x * x, -M.A, M.A), tag: [-0.06, 1.72, 'K'] }],
        marks: [[M.X_HALF, M.E / 2, "K = U", 8, 4]] })}</div>
      <p>용수철 에너지는 용수철을 늘이는 데 한 일입니다. <i>F</i> = <i>kx</i> 그래프 아래의 삼각형 넓이로, ${tex.inline(String.raw`\tfrac12(kx)x`)}입니다.</p>
      <p class="hintline">클릭하면 쌓인 막대에서 운동 에너지 부분을 떼어 냅니다.</p>`,
    cam: { target: at('energy', 0.95, 0.6), az: -10, el: 14, dist: 12 }, lit: 'energy', scene: 'energy', look: {},
    fig: "운동 에너지와 용수철 에너지",
  },
  {
    kicker: '6.4', title: "매달린 용수철", sub: "중력은 중심 위치를 옮길 뿐, 진동 주기는 바꾸지 않는다",
    body: `
      <p class="lede">같은 블록을 같은 용수철에 매답니다. 용수철이 블록의 무게를 지탱할 때까지 늘어나 처지며, <i>kd</i> = <i>mg</i>입니다.</p>
      <div class="eq">${tex(String.raw`d = \frac{mg}{k} = ${f(M.D, 3)}\ \text{m}`)}</div>
      <p>이곳이 새로운 평형 위치입니다. 여기서부터 <i>y</i>를 재면 중력이 사라집니다: <i>k</i>(<i>d</i> − <i>y</i>) − <i>mg</i> = −<i>ky</i>. 다시 훅의 법칙이므로 바닥에 놓았을 때와 같은 주기 ${f(M.T0, 3)} s로 진동합니다.</p>
      <table class="data">
        <tr><th>위치</th><th>용수철</th><th>무게</th><th>알짜힘(빨간색)</th></tr>
        <tr><td>꼭대기</td><td>${f(M.K * (M.D - M.HANG.A))} N</td><td>${f(M.WEIGHT)} N</td><td>${f(M.K * M.HANG.A)} N ↓</td></tr>
        <tr><td>평형 위치</td><td>${f(M.WEIGHT)} N</td><td>${f(M.WEIGHT)} N</td><td>0</td></tr>
        <tr><td>바닥</td><td>${f(M.K * (M.D + M.HANG.A))} N</td><td>${f(M.WEIGHT)} N</td><td>${f(M.K * M.HANG.A)} N ↑</td></tr>
      </table>
      <p class="hintline">블록을 클릭하면 자유물체도를 볼 수 있습니다.</p>`,
    cam: { target: at('hang', 0.1, 1.9), az: -14, el: 6, dist: 9 }, lit: 'hang', scene: 'hang', look: {},
    fig: "수직 용수철에 매달린 블록",
  },
  {
    kicker: '6.5', title: "진자", sub: "진폭이 작으면 단순 조화 운동",
    body: `
      <p class="lede">줄은 줄 방향으로 당기므로, 추를 호를 따라 되돌리는 힘은 중력뿐입니다.</p>
      <div class="eq">${tex(String.raw`F = -mg\sin\theta`)}</div>
      <p>θ에 정확히 비례하지는 않습니다. 하지만 약 10° 미만에서는 sin θ ≈ θ(라디안)이므로 <i>F</i> ≈ −<i>mg</i>θ이고, 이는 다음과 같은 단순 조화 운동입니다.</p>
      <div class="eq">${tex(String.raw`T = 2\pi\sqrt{\frac{L}{g}} = ${f(M.P_T, 3)}\ \text{s}`)}</div>
      <p>±${deg(M.PEND.th0)}°에서 실제 주기는 ${f(100 * (M.periodExact(M.PEND.L, M.PEND.th0) / M.P_T - 1), 2)}%만 더 깁니다. 맨 아래에서는 복원력이 없고 추가 가장 빠릅니다: ${tex.inline(String.raw`\tfrac12 mv^2 = mg\Delta y`)}에서 ${f(M.vmaxPendulum(M.PEND.L, M.PEND.th0), 3)} m/s가 됩니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 60, y0: 0, y1: 1.05, ylabels: ['mg', '0'], xlabel: "각도 θ (°)", ylabel: "복원력", cursors: ['th'], label: "mg sin theta와 mg theta 비교", h: 120,
        series: [{ pts: sample(d => Math.sin(d * M.DEG), 0, 60), tag: [46, Math.sin(46 * M.DEG) - 0.24, "mg sin θ"] }, { cls: 'trend', pts: sample(d => d * M.DEG, 0, 60), tag: [40, 40 * M.DEG + 0.04, 'mgθ'] }, { cls: 'grid', pts: [[10, 0], [10, 1.05]] }],
        marks: [[10, Math.sin(10 * M.DEG), '10°', 6, 16]] })}</div>
      <p class="hintline">화살표: 1 N당 ${(P_SCALE * 100).toFixed(0)} cm. 추를 클릭하면 무게를 분해해 볼 수 있습니다.</p>`,
    cam: { target: at('pendulum', 0, 2.05), az: -12, el: 5, dist: 9.5 }, lit: 'pendulum', scene: 'pendulum', look: {},
    fig: `길이 ${M.PEND.L.toFixed(1)} m인 진자, ±${deg(M.PEND.th0)}°`,
  },
  {
    kicker: '6.6', title: "주기를 두 배로", sub: "제곱근에 유의하자",
    body: `
      <p class="lede">주기는 <i>m</i>, ${tex.inline(String.raw`\frac{1}{k}`)} 또는 <i>L</i>의 <i>제곱근</i>에 비례합니다. 주기를 두 배로 하려면 이 값들을 네 배로 하세요.</p>
      <table class="data cols">
        <tr><th>용수철에 매단 질량</th><th>진자</th></tr>
        <tr><td>${tex.inline(String.raw`T = 2\pi\sqrt{\frac{m}{k}}`)}</td><td>${tex.inline(String.raw`T = 2\pi\sqrt{\frac{L}{g}}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`2T`)}: ${tex.inline(String.raw`4m`)} 또는 ${tex.inline(String.raw`\tfrac14 k`)}</td><td>${tex.inline(String.raw`2T`)}: ${tex.inline(String.raw`4L`)}</td></tr>
        <tr><td>${f(M.periodSpring(M.DOUBLE.m, M.K))} s → ${f(M.periodSpring(M.DOUBLE.m4, M.K))} s</td><td>${f(M.periodPendulum(M.DOUBLE.L))} s → ${f(M.periodPendulum(M.DOUBLE.L4))} s</td></tr>
      </table>
      <p><b>수치로 풀기.</b> 2 N/m 용수철에 8 kg: ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{8}{2}} = 4\pi\ \text{s}`)}. 8π s가 되려면 ${tex.inline(String.raw`8\pi = 2\pi\sqrt{\frac{m}{2}}`)}에서 <i>m</i> = 32 kg, 즉 네 배입니다.</p>
      <p><b>비율로 풀기.</b> ${tex.inline(String.raw`T \propto \sqrt{m}`)}이므로 ${tex.inline(String.raw`2T \propto \sqrt{\underline{\;?\;}\,m}`)}: 제곱근을 취해 2가 되는 값은? 4입니다. 분모에 있는 <i>k</i>는 ${tex.inline(String.raw`2 = \sqrt{\frac{1}{x}}`)}에서 ¼이 됩니다. 바꾸는 양만 비례시키면 되고, 2π와 ½은 그대로 따라갑니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 4, y0: 0, y1: 3.5, xlabel: "16 N/m 용수철에 매단 질량 (kg)", ylabel: "주기 (s)", label: "질량에 따른 주기: 제곱근 관계", h: 120,
        series: [{ pts: sample(m => M.periodSpring(m, M.K), 0, 4) }], marks: [[1, M.periodSpring(1, M.K), "m: 1.57 s", 6, 14], [4, M.periodSpring(4, M.K), "4m: 3.14 s", -64, 16]] })}</div>
      <p class="hintline">두 쌍 중 하나를 클릭하면 진동 횟수를 셀 수 있습니다.</p>`,
    cam: { target: at('double', -0.45, 1.6), az: -12, el: 10, dist: 16.5 }, lit: 'springs4', scene: 'double', look: {},
    fig: "질량 4배, 길이 4배: 주기 2배",
  },
  {
    kicker: '6.7', title: "영향을 주지 않는 것", sub: "진폭, 그리고 진자의 질량",
    body: `
      <p class="lede">진폭은 주기를 바꾸지 <b>않습니다</b>. 어느 공식에도 들어 있지 않습니다.</p>
      <p>멀리 있는 블록은 두 배 먼 곳에서 출발합니다. 힘도 두 배, 가속도도 두 배, 같은 시간에 이동하는 거리도 두 배입니다. 그래서 두 블록은 보조를 맞춥니다.</p>
      <p>진자의 <b>질량</b>도 마찬가지입니다: <i>ma</i> = −<i>mg</i> sin θ에서 <i>m</i>이 약분되며, 자유 낙하에서와 같습니다. ${f(M.IGNORE.m2, 0)} kg 추도 ${f(M.IGNORE.m1, 0)} kg 추와 같은 주기로 움직입니다.</p>
      <table class="data">
        <tr><th>변화</th><th>주기</th></tr>
        <tr><td>용수철에 매단 질량 <i>m</i></td><td>${tex.inline(String.raw`T \propto \sqrt{m}`)}</td></tr>
        <tr><td>용수철 상수 <i>k</i></td><td>${tex.inline(String.raw`T \propto \frac{1}{\sqrt{k}}`)}</td></tr>
        <tr><td>진자 길이 <i>L</i></td><td>${tex.inline(String.raw`T \propto \sqrt{L}`)}</td></tr>
        <tr><td>진자 질량</td><td>변화 없음</td></tr>
        <tr><td>진폭(진자는 작은 진폭일 때)</td><td>변화 없음</td></tr>
      </table>`,
    cam: { target: at('ignore', -0.6, 1.2), az: -12, el: 11, dist: 13.5 }, lit: 'amp', scene: 'ignore', look: {},
    fig: "진폭 둘, 질량 둘, 주기는 각각 하나",
  },

  {
    kicker: "6.8 · AP Physics C", title: "단순 조화 운동 방정식", sub: "해가 코사인 함수인 이유",
    body: `
      <p class="lede">훅의 법칙을 ${tex.inline(String.raw`\sum F = ma`)}에 넣으면 <i>x</i>(<i>t</i>)에 대한 방정식을 얻습니다.</p>
      <div class="eq">${tex(String.raw`\frac{d^2x}{dt^2} = -\frac{k}{m}\,x`)}</div>
      <p><i>x</i> = <i>A</i> cos(ω<i>t</i> + φ)를 대입해 봅시다. 두 번 미분하면 −<i>A</i>ω² cos(ω<i>t</i> + φ) = −ω²<i>x</i>입니다. ${tex.inline(String.raw`\omega = \sqrt{\frac{k}{m}} = ${f(M.W, 1)}\ \text{rad/s}`)}이면 어떤 <i>A</i>와 φ에서도 성립합니다. <i>A</i>와 φ는 처음 조건에서 정해지며, <i>x</i><sub>0</sub> = <i>A</i> cos φ, <i>v</i><sub>0</sub> = −<i>A</i>ω sin φ입니다.</p>
      <div class="eq">${tex(String.raw`A = \sqrt{x_0^2 + \left(\frac{v_0}{\omega}\right)^2} \quad \tan\varphi = -\frac{v_0}{\omega x_0}`)}</div>
      <table class="data">
        <tr><th>시작</th><th><i>x</i><sub>0</sub>, <i>v</i><sub>0</sub></th><th><i>A</i></th><th>φ</th></tr>
        ${M.STARTS.map((st, i) => `<tr><td>${i ? 'pushed' : "놓기"}</td><td>${f(st.x0)} m, ${f(st.v0, 1)} m/s</td><td>${f(st.A)} m</td><td>${f(st.phi / M.DEG, 1)}°</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -0.55, y1: 0.55, ylabels: ["0.5 m", '−0.5'], xlabel: 'time', ylabel: 'x', cursors: ['st0', 'st1'], label: "두 가지 시작 조건에서 시간에 따른 위치: 주기는 같고 진폭과 위상은 다르다", h: 112,
        series: [{ cls: 'trend', pts: sample(u => M.start(0, u * T2).x, 0, 1, 160) }, { pts: sample(u => M.start(1, u * T2).x, 0, 1, 160) }] })}</div>
      <p class="hintline">점선: 놓았을 때. 실선: 밀었을 때. 블록을 클릭해 보세요.</p>`,
    cam: { target: at('ode', 0.05, 0.45), az: -8, el: 16, dist: 16.5 }, lit: 'starts', scene: 'ode', look: {},
    fig: "하나의 방정식, 두 가지 출발",
  },
  {
    kicker: "6.9 · AP Physics C", title: "물리 진자", sub: "회전축에 매달린 강체",
    body: `
      <p class="lede">강체의 무게는 질량 중심에 작용하며, 질량 중심은 회전축 아래 거리 <i>d</i>에 있고 강체를 원래 위치로 돌려놓습니다.</p>
      <div class="eq">${tex(String.raw`\tau = -mgd\sin\theta \approx -mgd\,\theta`)}</div>
      <p><i>I</i>α = τ에서 ${tex.inline(String.raw`\frac{d^2\theta}{dt^2} = -\frac{mgd}{I}\,\theta`)}이 나옵니다. ${tex.inline(String.raw`\omega = \sqrt{\frac{mgd}{I}}`)}인 단순 조화 운동이며,</p>
      <div class="eq">${tex(String.raw`T = 2\pi\sqrt{\frac{I}{mgd}}`)}</div>
      <p><i>I</i>는 회전축에 대한 값입니다: <i>I</i> = <i>I</i><sub>cm</sub> + <i>md</i>² (평행축 정리).</p>
      <table class="data">
        <tr><th></th><th><i>I</i></th><th><i>d</i></th><th><i>T</i></th></tr>
        <tr><td>추, 줄 길이 <i>L</i></td><td>${tex.inline(String.raw`mL^2`)}</td><td><i>L</i></td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{L}{g}} = ${f(M.periodPendulum(M.ROD.L))}\ \text{s}`)}</td></tr>
        <tr><td>막대 <i>L</i>, 끝을 축으로</td><td>${tex.inline(String.raw`\tfrac13 mL^2`)}</td><td>${tex.inline(String.raw`\frac{L}{2}`)}</td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{2L}{3g}} = ${f(M.ROD.T)}\ \text{s}`)}</td></tr>
        <tr><td>못에 걸린 고리</td><td>${tex.inline(String.raw`2mR^2`)}</td><td><i>R</i></td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{2R}{g}} = ${f(M.HOOP.T)}\ \text{s}`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: -5, x1: 0, xlabels: ["5 s 전", 'now'], y0: -9, y1: 9, ylabels: ['+8°', '−8°'], xlabel: 'time', ylabel: 'θ', cursors: ['rodNow', 'strNow'], label: "같은 길이의 막대와 단진자에서 시간에 따른 각도: 막대의 주기가 더 짧다", h: 104,
        series: [{ cls: 'trend', live: 'strTh', fn: t => sample(u => M.pendulum(t + u, M.ROD.L, M.ROD.th0).th / M.DEG, -5, 0, 160) }, { live: 'rodTh', fn: t => sample(u => M.physical(M.ROD, t + u).th / M.DEG, -5, 0, 160) }] })}</div>
      <p class="hintline">실선: 막대. 점선: 줄. 막대를 클릭해 보세요.</p>`,
    cam: { target: at('physical', 0.1, 2.1), az: -8, el: 6, dist: 11.5 }, lit: 'rod', scene: 'physical', look: {},
    fig: "회전축에 매달린 줄, 막대, 고리",
  },
  {
    kicker: "6.10 · AP Physics C", title: "비틀림 진자", sub: "비틀렸다가 다시 되돌아온다",
    body: `
      <p class="lede">원판을 철사에 매달고 돌려 봅시다. 철사는 각도에 비례하여 되돌리려 하며, 회전에 대한 훅의 법칙입니다.</p>
      <div class="eq">${tex(String.raw`\tau = -\kappa\theta \quad\Rightarrow\quad T = 2\pi\sqrt{\frac{I}{\kappa}}`)}</div>
      <p><i>I</i>α = −κθ는 <i>m</i> → <i>I</i>, <i>k</i> → κ로 바꾼 용수철의 방정식이기 때문입니다. κ는 철사의 <b>비틀림 상수</b>이며 ${M.TORS.kappa} N·m/rad입니다. 질량 ${f(M.TORS.M, 1)} kg, 반지름 ${f(M.TORS.R)} m인 원판은 ${tex.inline(String.raw`I = \tfrac12 MR^2 = ${f(M.TORS.I, 3)}\ \text{kg}\cdot\text{m}^2`)}이므로 <i>T</i> = ${f(M.TORS.T, 2)} s입니다.</p>
      <p>이번에는 작은 각도 근사가 필요 없습니다. 철사를 (한계 안에서) 얼마나 비틀든 돌림힘은 θ에 비례합니다. ${(M.TORS.th0 / M.DEG).toFixed(0)}°에서든 5°에서든 주기는 같습니다.</p>
      <div class="charts">${chart({ x0: -60, x1: 60, y0: -0.3, y1: 0.3, ylabels: ["0.3 N·m", '−0.3'], xlabels: ['−60°', '60°'], xlabel: "비틀림각 θ", ylabel: 'τ', cursors: ['tq'], label: "비틀림 각도에 따른 돌림힘: 기울기가 −κ인 직선", h: 120,
        series: [{ pts: [[-60, M.TORS.kappa * 60 * M.DEG], [60, -M.TORS.kappa * 60 * M.DEG]], tag: [12, -0.08, "기울기 −κ"] }] })}</div>
      <p class="hintline">원판을 클릭하면 철사가 가하는 돌림힘을 볼 수 있습니다.</p>`,
    cam: { target: at('torsion', 0.1, 1.9), az: -14, el: 22, dist: 5.9 }, lit: 'disc', scene: 'torsion', look: {},
    fig: "철사에 매달려 비틀리는 원판",
  },
  {
    kicker: '6.11', title: "일상 속의 진동자", sub: "자동차, 그네",
    body: `
      <p class="lede">변위가 커질수록 커지는 복원력이 있는 것은 무엇이든 진동합니다.</p>
      <p><b>용수철 위의 자동차.</b> 질량 ${M.CAR.m} kg의 차가 네 개의 용수철 위에 있고, 합친 값은 ${(M.CAR.k / 1000).toFixed(0)} kN/m입니다. 자신의 무게로 ${f(100 * M.CAR.d, 1)} cm 처지며, 아래로 누르면 ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{m}{k}} = ${f(M.CAR.T)}\ \text{s}`)}으로 출렁입니다. (실제 충격 흡수 장치는 한두 번 진동하면 감쇠시키지만, 여기서는 꺼져 있습니다.)</p>
      <p><b>그네.</b> 길이 ${f(M.SWING.L, 1)} m인 그네에 탄 아이는 진자입니다: ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{L}{g}} = ${f(M.SWING.T)}\ \text{s}`)}. 살짝 밀든 세게 밀든, 아이가 가볍든 무겁든 같습니다. 그래서 박자에 맞춰 밀어 주는 것입니다.</p>
      <table class="data cols">
        <tr><th>용수철에 매단 질량</th><th>진자</th></tr>
        <tr><td>복원력 ${tex.inline(String.raw`-kx`)}</td><td>복원력 ${tex.inline(String.raw`-mg\sin\theta`)}</td></tr>
        <tr><td>항상 단순 조화 운동</td><td>작은 θ에서만 단순 조화 운동</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 kA^2 = \tfrac12 mv_\text{max}^2`)}</td><td>${tex.inline(String.raw`mg\Delta y = \tfrac12 mv_\text{max}^2`)}</td></tr>
      </table>`,
    cam: { target: at('life', -1.4, 1.4), az: -12, el: 8, dist: 19.5 }, lit: 'car', scene: 'life', look: {},
    fig: "위아래로 흔들리는 자동차와 그네를 타는 아이",
  },
];

// ---------- click a scene: what it breaks into ----------
const phase = t => { const s = M.spring(t); return Math.abs(s.x) > 0.97 * M.A ? "끝에서: 정지, 힘과 가속도가 가장 큼" : Math.abs(s.x) < 0.03 * M.A ? "평형 위치: 속력 최대, 힘은 0" : s.x * s.v < 0 ? "평형 위치로 향함: 빨라짐" : "평형 위치에서 멀어짐: 느려짐"; };
export const PLATES = {
  spring: { text: `복원력 위에 속도(검은색)와 가속도(빨간색)를 겹쳐 나타냈습니다. 가속도는 힘처럼 언제나 중심을 향합니다. 속도는 블록이 가는 방향을 가리킵니다. 안쪽으로 향할 때는 둘의 방향이 같아 블록이 빨라지고, 바깥쪽으로 향할 때는 방향이 반대라 느려집니다.`,
    facts: s => { const r = M.spring(s.t); return [["위치 x", `${f(r.x)} m`], ["속도 v", `${f(r.v)} m/s`], ["가속도 a", `${f(r.a)} m/s²`], ['now', phase(s.t)]]; } },
  hooke: { text: `블록을 점으로 줄이면 자유물체도가 됩니다. 중력과 수직항력은 상쇄됩니다. 용수철 힘만 남으므로 이것이 알짜힘이며, 언제나 x = 0 쪽을 향합니다.`,
    facts: s => { const r = M.spring(s.t); return [["변위 x", `${f(r.x)} m`], ["F<sub>s</sub> = −kx", `${f(r.F)} N`], ["a = F<sub>s</sub>/m", `${f(r.a)} m/s²`], ["중력, 수직항력", `각각 ${f(M.WEIGHT)} N, 서로 상쇄`]]; } },
  trace: { text: `빨간 선은 펜이 있는 지점에서 그린 곡선의 접선입니다. 종이는 1초에 ${PAPER} m씩 움직이므로, 펜이 1초 동안 옆으로 움직이는 거리, 즉 기울기가 블록의 속도입니다. 펜이 중심을 지날 때 가장 가파르고 양 끝에서는 평평합니다.`,
    facts: s => { const r = M.spring(s.t); return [['x', `${f(r.x)} m`], ["기울기 = v", `${f(r.v)} m/s`], ['a', `${f(r.a)} m/s²`], ['t', `${f(M.T0, 3)} s 중 ${f(s.t % M.T0)} s`]]; } },
  energy: { text: `쌓은 막대가 두 부분으로 나뉩니다. 각 높이는 매 순간 변하지만, 합은 언제나 점선인 ½kA²에 이릅니다.`,
    facts: s => { const r = M.spring(s.t); return [["운동 에너지 ½mv²", `${f(r.KE)} J`], ["용수철 에너지 ½kx²", `${f(r.U)} J`], ['total', `${f(r.KE + r.U)} J`], ['x', `${f(r.x)} m`]]; } },
  hang: { text: `자유물체도입니다. 용수철은 항상 위로 당기고(여기서는 항상 늘어나 있습니다), 중력은 아래로 당깁니다. 둘의 차이인 빨간 알짜힘은 −ky이며, 평형점에서 0이고 맨 위와 맨 아래에서 가장 큽니다.`,
    facts: s => { const r = M.hang(s.t); return [["평형 위치에서의 y", `${f(r.y)} m`], ["용수철 힘 k(d − y)", `위로 ${f(r.Fs)} N`], ["무게 mg", `아래로 ${f(M.WEIGHT)} N`], ["합력 = −ky", `${f(r.net)} N`]]; } },
  pendulum: { text: `중력을 두 성분(회색)으로 나눕니다. 줄 방향과 호 방향입니다. 줄 방향에서는 mg cos θ보다 장력이 커서 경로가 원으로 휘어집니다. 호 방향의 mg sin θ가 복원력이며, 맨 아래쪽을 향합니다.`,
    facts: s => { const p = M.pendulum(s.t); return [["각도 θ", `${f(p.th / M.DEG, 1)}°`], ["mg sin θ (복원력)", `${f(Math.abs(p.restoring), 3)} N`], ["mg cos θ", `${f(p.along, 3)} N`], ["장력 T", `${f(p.tension, 3)} N`], ['speed', `${f(Math.abs(p.v), 3)} m/s`]]; } },
  springs4: { text: `4.0 kg 블록은 같은 16 N/m 용수철에서 질량이 4배입니다. 이 블록이 한 번 왕복하는 동안 1.0 kg 블록은 두 번 왕복합니다.`,
    facts: s => [["1.0 kg: T", `${f(M.periodSpring(1, M.K), 3)} s`], ["4.0 kg: T", `${f(M.periodSpring(4, M.K), 3)} s`], ["지금까지의 진동 횟수", `${f(s.t / M.periodSpring(1, M.K), 1)} and ${f(s.t / M.periodSpring(4, M.K), 1)}`]] },
  pend4: { text: `긴 진자는 짧은 진자보다 길이가 4배입니다. 짧은 진자가 두 번 흔들릴 때 한 번 흔들립니다.`,
    facts: s => [[`${f(M.DOUBLE.L)} m: T`, `${f(M.periodPendulum(M.DOUBLE.L), 3)} s`], [`${f(M.DOUBLE.L4, 1)} m: T`, `${f(M.periodPendulum(M.DOUBLE.L4), 3)} s`], ["지금까지의 왕복 횟수", `${f(s.t / M.periodPendulum(M.DOUBLE.L), 1)} and ${f(s.t / M.periodPendulum(M.DOUBLE.L4), 1)}`]] },
  amp: { text: `같은 블록, 같은 용수철이고 하나만 두 배 멀리 당겼습니다. 매 순간 멀리 당긴 쪽의 변위, 힘, 속력이 두 배이므로 양 끝과 중심에 동시에 도착합니다.`,
    facts: s => [["작은 진폭: x", `${f(M.spring(s.t, M.IGNORE.A1).x)} m`], ["큰 진폭: x", `${f(M.spring(s.t, M.IGNORE.A2).x)} m`], ['ratio', "항상 2"], ["둘 다: T", `${f(M.T0, 3)} s`]] },
  bobs: { text: `질량이 4배이면 복원력도 4배이고, 움직이기 어려운 정도인 관성도 4배입니다. 둘이 상쇄되어 추들은 함께 흔들립니다.`,
    facts: s => [["1 kg: mg sin θ", `${f(Math.abs(M.pendulum(s.t, M.IGNORE.L, M.IGNORE.th0, 1).restoring), 3)} N`], ["4 kg: mg sin θ", `${f(Math.abs(M.pendulum(s.t, M.IGNORE.L, M.IGNORE.th0, 4).restoring), 3)} N`], ["둘 다: T", `${f(M.periodPendulum(M.IGNORE.L), 3)} s`]] },

  starts: { text: `각 블록은 반지름 A인 원 위를 ω = √(k/m)로 도는 빨간 점의 그림자입니다. 두 점은 같은 빠르기로 돌지만, 크기가 다른 원에서 서로 다른 각 φ에서 출발합니다. 민 블록의 점은 53° 돈 곳에서 출발하므로 블록은 이미 안쪽으로 향하고 있습니다.`,
    facts: s => [0, 1].map(i => { const r = M.start(i, s.t), st = M.STARTS[i]; return [i ? 'pushed' : "놓기", `x ${f(r.x)} m, A ${f(st.A)} m, φ ${f(st.phi / M.DEG, 0)}°`]; }).concat([["ω, 둘 다", `${f(M.W, 1)} rad/s`], ["T, 둘 다", `${f(M.T0, 3)} s`]]) },
  string: { text: `단진자는 질량이 한 점에 모인 물리 진자입니다. I = mL², d = L이므로 2π√(I/mgd) = 2π√(L/g)입니다.`,
    facts: s => { const p = M.pendulum(s.t, M.ROD.L, M.ROD.th0); return [['angle', `${f(p.th / M.DEG, 1)}°`], ["I = mL²", `${f(M.ROD.m * M.ROD.L ** 2, 2)} kg·m²`], ['d', `${f(M.ROD.L, 2)} m`], ['T', `${f(M.periodPendulum(M.ROD.L), 3)} s`]]; } },
  rod: { text: `중력은 무게중심, 곧 축 아래 d = L/2 지점에 작용합니다. 막대에 수직인 성분(빨간색)의 팔 길이가 d이므로 τ = −mgd sin θ입니다. 2L/3의 빨간 표시는 진동 중심입니다. 그만한 길이의 줄에 매단 추는 막대와 같은 박자로 흔들립니다.`,
    facts: s => { const r = M.physical(M.ROD, s.t); return [['angle', `${f(r.th / M.DEG, 1)}°`], ["τ = −mgd sin θ", `${f(r.torque, 3)} N·m`], ["I = ⅓mL²", `${f(M.ROD.I, 3)} kg·m²`], ["α = τ/I", `${f(r.torque / M.ROD.I, 3)} rad/s²`], ['T', `${f(M.ROD.T, 3)} s`]]; } },
  hoop: { text: `고리의 질량은 모두 중심에서 R만큼 떨어져 있으므로 I_cm = mR²입니다. 못도 중심에서 R만큼 떨어져 있어 평행축 정리로 mR²가 더해집니다. I = 2mR²입니다. d = R이므로 T = 2π√(2R/g)이며, 고리의 지름과 같은 길이의 단진자입니다.`,
    facts: s => { const h = M.physical(M.HOOP, s.t); return [['angle', `${f(h.th / M.DEG, 1)}°`], ["I = 2mR²", `${f(M.HOOP.I, 3)} kg·m²`], ["d = R", `${f(M.HOOP.d)} m`], ['τ', `${f(h.torque, 3)} N·m`], ['T', `${f(M.HOOP.T, 3)} s`]]; } },
  disc: { text: `빨간 화살표는 철사가 원판에 작용하는 비틀림 토크입니다. 언제나 θ = 0 쪽을 향하고, 더 많이 비틀수록 큽니다(N·m당 호의 ${TQ_ARC} rad). θ = 0에서는 토크가 없고 원판이 가장 빠르게 돕니다.`,
    facts: s => { const r = M.torsion(s.t); return [["비틀림각 θ", `${f(r.th / M.DEG, 1)}°`], ["τ = −κθ", `${f(r.torque, 3)} N·m`], ["α = τ/I", `${f(r.alpha, 2)} rad/s²`], ["각속력", `${f(Math.abs(r.om), 2)} rad/s`], ['T', `${f(M.TORS.T, 3)} s`]]; } },
  car: { text: `차체는 네 용수철의 합친 강성을 가진 용수철 하나에 달린 질량 하나처럼 위아래로 움직입니다. 가속도(빨간색)는 정지 높이 쪽을 향하며, 튀어 오를 때마다 맨 위와 맨 아래에서 가장 큽니다.`,
    facts: s => { const r = M.shm(M.CAR.A, Math.sqrt(M.CAR.k / M.CAR.m), s.t); return [["정지 상태에서의 높이", `${f(100 * r.x, 1)} cm`], ['acceleration', `${f(r.a)} m/s²`], ['period', `${f(M.CAR.T, 3)} s`], ['frequency', `${f(1 / M.CAR.T, 2)} Hz`]]; } },
  swing: { text: `그네는 가지에서 아이의 무게중심까지를 길이로 하는 진자입니다. 주기는 그 길이와 g에만 달려 있습니다.`,
    facts: s => { const p = M.pendulum(s.t, M.SWING.L, M.SWING.th0, M.SWING.m); return [['angle', `${f(p.th / M.DEG, 1)}°`], ['speed', `${f(Math.abs(p.v))} m/s`], ['period', `${f(M.SWING.T, 2)} s`], ["복원력", `${f(Math.abs(p.restoring), 1)} N`]]; } },
};

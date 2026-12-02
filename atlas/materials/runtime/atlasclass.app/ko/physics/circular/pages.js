// Chapter 3, page by page (after the AP Physics 1 organizer, Units 4 and 6, and AP Physics C
// gravitation and orbits). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, V_SCALE, A_SCALE, F_SCALE, ROAD, COASTER, SPACE, ORBIT, WELLS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const cm = x => (x * 100).toFixed(x * 100 < 1 ? 1 : 0);
const deg = r => r * 180 / Math.PI;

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
const curve = (x0, x1, fn, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, fn(x)]; });

const lapW = M.period(M.V1, M.BALL.r);
const vb = M.loopV(0), Nb = M.loopN(0), Nt = M.loopN(Math.PI);
const r1 = M.SAT.r1, r2 = M.SAT.r2, RE = M.EARTH.R;
const Kp = 0.5 * M.SAT_M * M.ELL.vp ** 2, Ka = 0.5 * M.SAT_M * M.ELL.va ** 2;
const dE = M.circE(M.SAT.r2) - M.circE(M.SAT.r1), dU = M.Ugrav(M.SAT.r2) - M.Ugrav(M.SAT.r1);
const F1 = M.gravF(M.SPHERES.m1, M.SPHERES.m2, M.SPHERES.rMin), F3 = M.gravF(M.SPHERES.m1, M.SPHERES.m2, M.SPHERES.rMax);

export const PAGES = [
  {
    kicker: "3장", title: "원운동", sub: "속력은 일정해도 가속도는 있다",
    body: `
      <p class="lede">줄에 매달아 돌리는 공은 속력이 일정한데도 내내 가속하고 있다. 원 위의 모든 점에서 속도의 <b>방향</b>이 바뀌기 때문이다.</p>
      <p>속도는 벡터이므로 크기 <i>또는</i> 방향이 바뀌면 달라진다. 이 공은 ${f(M.BALL.r)} m 줄에 매달려 매끄러운 탁자 위에서 ${f(M.V1, 1)} m/s로 돈다. 1/8바퀴마다 찍은 흐린 잔상은 간격이 일정하다.</p>
      <table class="data">
        <tr><td><i>v</i> (파랑)</td><td>원의 접선 방향</td></tr>
        <tr><td>${tex.inline(String.raw`a_\text{c} = v^2/r`)} (빨강)</td><td>${f(M.ac(M.V1, M.BALL.r))} m/s², 중심 방향, <i>v</i>에 수직</td></tr>
        <tr><td>${tex.inline(String.raw`T = 2\pi r/v`)}</td><td>한 바퀴에 ${f(lapW)} s</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: -3, y1: 3, xlabel: "시간 (s)", ylabel: "속도 (m/s)", cursor: 'whirl', label: "속력은 일정한데 속도의 한 성분은 진동한다",
        series: [{ pts: curve(0, 5, t => M.uniform(M.BALL.r, M.V1, t).vx, 120), tag: [0.15, -2.2, "v<tspan dy=\"3\" font-size=\"8\">x</tspan>"] }, { cls: 'trend', pts: [[0, M.V1], [5, M.V1]], tag: [3.6, M.V1 + 0.1, 'speed'] }] })}</div>
      <p class="hintline">공을 클릭하면 Δv를 알 수 있다. 1 m/s당 ${cm(V_SCALE)} cm, 1 m/s²당 ${cm(A_SCALE)} cm.</p>`,
    cam: { target: [STATIONS.whirl, 0.1, 0.05], az: -18, el: 40, dist: 5.2 }, lit: 'whirl', scene: 'whirl', look: {},
    fig: "위에서 본 줄에 매달린 공",
  },
  {
    kicker: '3.1', title: "구심력", sub: "새로운 힘이 아니라 역할이다",
    body: `
      <p class="lede">중심 방향의 가속도에는 중심 방향의 알짜힘이 필요합니다: ${tex.inline(String.raw`\Sigma F = ma_\text{c} = \frac{mv^2}{r}`)}. 이것은 새로운 종류의 힘이 아니라, 안쪽을 향하는 실제 힘이 무엇이든 그 힘입니다:</p>
      <table class="data">
        <tr><td>줄에 매달린 공</td><td>장력 <i>T</i></td></tr>
        <tr><td>돌리는 양동이 속의 물</td><td>양동이가 가하는 수직항력</td></tr>
        <tr><td>평평한 커브길의 자동차</td><td>정지마찰력 <i>f</i><sub>s</sub></td></tr>
        <tr><td>경사진 커브길의 자동차</td><td>수직항력의 일부</td></tr>
        <tr><td>지구 둘레를 도는 달</td><td>중력 <i>F</i><sub>g</sub></td></tr>
      </table>
      <p>여기서 <i>F</i><sub>N</sub> = <i>mg</i>이고, ${tex.inline(String.raw`T = \frac{mv^2}{r}`)}: ${f(M.tension(M.V1))} N (속력 ${f(M.V1, 1)} m/s), <b>${f(M.tension(M.V2))} N</b> (속력 ${f(M.V2, 1)} m/s). 속력이 2배가 되면 장력은 4배, 반지름이 절반이 되면 장력은 2배가 됩니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 6, xlabel: "속력 v (m/s)", ylabel: "장력 T (N)", label: "장력은 속력의 제곱에 비례해 커진다",
        series: [{ pts: curve(0, 5, v => Math.min(M.tension(v), 6)) }], marks: [[M.V1, M.tension(M.V1), `${f(M.tension(M.V1), 1)} N`], [M.V2, M.tension(M.V2), `${f(M.tension(M.V2), 1)} N`, -44, 4]] })}</div>
      <p class="hintline">공을 클릭하면 자유물체도가 나옵니다. N당 ${cm(F_SCALE)} cm.</p>`,
    cam: { target: [STATIONS.double, 0.1, 0.1], az: -10, el: 38, dist: 11.5 }, lit: 'double', scene: 'double', look: {},
    fig: "같은 줄에서 2.0 m/s일 때와 4.0 m/s일 때",
  },
  {
    kicker: '3.2', title: "커브를 도는 자동차", sub: "마찰력이 방향을 바꿔 준다",
    body: `
      <p class="lede">평평한 커브길에서 자동차에 작용하는 옆 방향의 힘은 도로의 <b>정지마찰력</b>뿐이며, 중심을 향합니다. 타이어가 옆으로 미끄러지지 않으므로 정지마찰력이고, 최댓값은 μ<sub>s</sub><i>F</i><sub>N</sub>입니다.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`F_\text{N} = mg = ${f(M.CAR.W / 1000)}\ \text{kN}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`f_\text{s} = mv^2/r = ${f(M.CAR.f / 1000)}\ \text{of}\ ${f(M.CAR.fmax / 1000)}\ \text{kN}`)}</td></tr>
      </table>
      <p>${tex.inline(String.raw`\mu_\text{s} mg = \frac{mv^2}{r}`)}; 질량은 약분됩니다:</p>
      <div class="eq">${tex(String.raw`v_\text{max} = \sqrt{\mu_\text{s} gr} = ${f(M.CAR.vmax)}\ \text{m/s}`)}</div>
      <p>이보다 빠르면 자동차는 접선 방향으로 미끄러져 나갑니다. 바깥쪽으로 튕겨 나가는 것이 아니라 직진합니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 16, xlabel: "속력 v (m/s)", ylabel: "필요한 마찰력 (kN)", cursor: 'flatcar', label: "속력에 따른 필요한 마찰력과 도로가 줄 수 있는 최댓값",
        series: [{ pts: curve(0, 12, v => Math.min(M.CAR.m * v * v / M.CAR.r / 1000, 16)) }, { cls: 'trend', pts: [[0, M.CAR.fmax / 1000], [12, M.CAR.fmax / 1000]], tag: [0.3, M.CAR.fmax / 1000 + 0.3, 'μs·mg'] }],
        marks: [[M.CAR.vmax, M.CAR.fmax / 1000, `v<tspan dy="3" font-size="8">max</tspan><tspan dy="-3"> ${f(M.CAR.vmax, 1)}</tspan>`, 8, 18]] })}</div>
      <p class="hintline">자동차를 클릭하면 자유물체도가 나옵니다. 1:4로 그림. kN당 ${cm(ROAD.kN)} cm, m/s당 ${cm(ROAD.v)} cm.</p>`,
    cam: { target: [STATIONS.flatcar, 0.2, 0.3], az: -14, el: 48, dist: 21 }, lit: 'flatcar', scene: 'flatcar', look: {},
    fig: `${M.CAR.r} m 커브길, ${f(M.CAR.v, 1)} m/s`,
  },
  {
    kicker: '3.3', title: "원뿔을 그리며 돌리기", sub: "줄이 기울어진다",
    body: `
      <p class="lede">줄에 매단 공을 돌리면 줄은 수평을 유지할 수 없습니다. 무언가가 중력에 맞서 공을 받쳐 주어야 합니다. 줄은 아래로 기울어져, 줄이 당기는 힘이 두 역할을 모두 하게 됩니다.</p>
      <p>θ를 연직선에서 잰 각이라고 합시다. 그러면 수평 성분에는 sin θ, 수직 성분에는 cos θ가 쓰입니다:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`T\cos\theta = mg`)}, 따라서 ${tex.inline(String.raw`T = mg/\cos\theta = ${f(M.CONE.T)}\ \text{N}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`T\sin\theta = mv^2/r = ${f(M.CONE.Tx)}\ \text{N}`)}</td></tr>
      </table>
      <p>한 식을 다른 식으로 나누면 장력이 약분됩니다:</p>
      <div class="eq">${tex(String.raw`g\tan\theta = \frac{v^2}{r} = a_\text{c}`)}</div>
      <p>여기서 길이 ${f(M.CONE.L, 1)} m의 줄이 θ = ${M.CONE.thetaDeg}°로 기울면 반지름 <i>r</i> = ${f(M.CONE.r)} m인 원을 그리므로, 공의 속력은 ${f(M.CONE.v)} m/s이고 ${f(M.period(M.CONE.v, M.CONE.r))} s마다 한 바퀴를 돕니다. 줄이 완전히 수평인 경우는 불가능합니다. <i>mg</i>와 균형을 이룰 힘이 없기 때문입니다.</p>
      <p class="hintline">공을 클릭하면 장력이 분해됩니다. 힘은 뉴턴당 ${cm(F_SCALE)} cm.</p>`,
    cam: { target: [STATIONS.cone, 1.25, 0], az: -14, el: 24, dist: 5.6 }, lit: 'cone', scene: 'cone', look: {},
    fig: `연직선에서 ${M.CONE.thetaDeg}° 기운 ${f(M.CONE.L, 1)} m 줄`,
  },
  {
    kicker: '3.4', title: "수직 원운동", sub: "고리의 꼭대기와 바닥",
    body: `
      <p class="lede">수직 원형 궤도에서는 중력도 작용합니다. 맨 아래와 맨 위에서는 중심이 바로 위나 아래이므로 알짜힘이 수직입니다: ${tex.inline(String.raw`\frac{mv^2}{r}`)}.</p>
      <table class="data eqs">
        <tr><td>맨 아래: ${tex.inline(String.raw`F_\text{N} - mg = mv^2/r`)}</td><td>${tex.inline(String.raw`F_\text{N} = m(v^2/r + g) = ${f(Nb / 1000, 1)}\ \text{kN}`)}</td></tr>
        <tr><td>맨 위: ${tex.inline(String.raw`F_\text{N} + mg = mv^2/r`)}</td><td>${tex.inline(String.raw`F_\text{N} = m(v^2/r - g) = ${f(Nt / 1000, 1)}\ \text{kN}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`F_\text{N top} = 0: \quad v_\text{min} = \sqrt{gr} = ${f(M.LOOP.vmin)}\ \text{m/s}`)}</div>
      <p>머리 위로 돌리는 물 양동이도 마찬가지입니다. 질량 ${M.LOOP.m} kg의 이 수레는 꼭대기를 ${f(M.LOOP.vTop, 1)} m/s로 지나고 맨 아래에서는 ${f(vb, 1)} m/s에 이릅니다. 그 사이에는 알짜힘의 일부가 수레를 빠르게 하거나 느리게 합니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 35, xlabel: "맨 아래에서 잰 원형 궤도상의 각도 (°)", ylabel: "수직항력 (kN)", cursor: 'loop', label: "고리를 따라 도는 동안의 수직항력",
        series: [{ pts: curve(0, 360, d => M.loopN(d * Math.PI / 180) / 1000, 90) }, { cls: 'trend', pts: [[0, M.LOOP.W / 1000], [360, M.LOOP.W / 1000]], tag: [8, M.LOOP.W / 1000 + 0.5, 'mg'] }],
        marks: [[180, Nt / 1000, `top ${f(Nt / 1000, 1)}`, 10, -10]] })}</div>
      <p class="hintline">수레를 클릭하면 자유물체도가 나옵니다. 1:5로 그림, 힘은 kN당 ${cm(COASTER.kN)} cm.</p>`,
    cam: { target: [STATIONS.loop + 0.75, 1.3, 0], az: -8, el: 6, dist: 12 }, lit: 'loop', scene: 'loop', look: {},
    fig: `${f(M.LOOP.r, 0)} m 고리, 꼭대기에서 ${f(M.LOOP.vTop, 0)} m/s`,
  },
  {
    kicker: '3.5', title: "경사진 커브", sub: "도로를 기울이기",
    body: `
      <p class="lede">도로를 기울이면 수직항력도 뱅크각 θ만큼 기웁니다. 그 수평 성분이 마찰 없이도 자동차의 방향을 바꿉니다.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`F_\text{N}\cos\theta = mg,\ F_\text{N} = ${f(M.BANK.N / 1000)}\ \text{kN}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`F_\text{N}\sin\theta = mv^2/r = ${f(M.BANK.Nx / 1000)}\ \text{kN}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{v^2}{rg}`)}</div>
      <p>각 경사에는 알맞은 속력이 하나씩 있습니다. ${tex.inline(String.raw`\sqrt{rg\tan\theta}`)}: 여기서는 ${f(M.BANK.v)} m/s입니다. 이보다 빠르면 자동차는 경사면 위쪽으로 밀려나고, 느리면 아래로 미끄러집니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 45, y0: 0, y1: 10, xlabel: "경사각 θ (°)", ylabel: "적정 속력 (m/s)", label: "반지름 10 m 커브길에서 뱅크각에 따른 알맞은 속력",
        series: [{ pts: curve(0, 45, d => M.bankSpeed(d)) }], marks: [[M.BANK.thetaDeg, M.BANK.v, `${M.BANK.thetaDeg}°: ${f(M.BANK.v)} m/s`]] })}</div>
      <p class="hintline">자동차를 클릭하면 수직항력이 분해됩니다. 1:4로 그림, 힘은 kN당 ${cm(ROAD.kN)} cm.</p>`,
    cam: { target: [STATIONS.bank, 0.3, 0.3], az: -14, el: 30, dist: 21 }, lit: 'bank', scene: 'bank', look: {},
    fig: `${M.BANK.thetaDeg}°로 기울어진, 마찰 없음`,
  },
  {
    kicker: '3.6', title: "각속도", sub: "v = rω",
    body: `
      <p class="lede">회전하는 원판 위의 모든 점은 같은 시간에 같은 각만큼 돕니다. 즉 <b>각속도</b> ω가 하나입니다. 더 바깥쪽의 점은 더 먼 거리를 가므로 더 빠르게 움직입니다.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\omega = \Delta\theta/t`)}</td><td>rad/s (또는 rpm)</td></tr>
        <tr><td>${tex.inline(String.raw`s = r\Delta\theta`)}</td><td>호의 길이; ${tex.inline(String.raw`s = r`)}일 때 1 rad</td></tr>
        <tr><td>${tex.inline(String.raw`v = r\omega`)}</td><td>접선 속력; ${tex.inline(String.raw`T = 2\pi/\omega`)}</td></tr>
      </table>
      <p>ω = ${f(M.DISC.w)} rad/s (${f(M.radToRpm(M.DISC.w), 1)} rpm; ${tex.inline(String.raw`\text{rpm} \times \frac{2\pi}{60} = \text{rad/s}`)})일 때 ${f(M.DISC.r1)} m에 있는 블록은 ${f(M.DISC.v1)} m/s로 움직이고, 두 배 멀리 있는 블록은 ${f(M.DISC.v2)} m/s로 움직입니다. 둘 다 한 바퀴에 ${f(M.DISC.T)} s가 걸리며, 질량은 상관없습니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3, xlabel: "중심으로부터의 거리 r (m)", ylabel: "속력 v (m/s)", label: "속력은 반지름에 비례해 커진다",
        series: [{ pts: [[0, 0], [1, M.DISC.w]], tag: [0.06, 1.0, "기울기 = ω"] }], marks: [[M.DISC.r1, M.DISC.v1, 'v₁'], [M.DISC.r2, M.DISC.v2, 'v₂']] })}</div>
      <p class="hintline">원판을 클릭하면 1 라디안이 쓸고 간 부분이 보입니다.</p>`,
    cam: { target: [STATIONS.disc, 0.05, 0.05], az: -16, el: 40, dist: 5.6 }, lit: 'disc', scene: 'disc', look: {},
    fig: `ω = ${f(M.DISC.w, 1)} rad/s`,
  },
  {
    kicker: '3.7', title: "만유인력", sub: "모든 질량은 서로를 끌어당긴다",
    body: `
      <p class="lede">모든 질량은 다른 모든 질량을 끌어당기며, 그 힘은 두 질량에 비례하고 두 물체의 중심 사이 거리의 제곱에 반비례합니다.</p>
      <div class="eq">${tex(String.raw`F_\text{g} = \frac{G m_1 m_2}{r^2}`)}</div>
      <p><i>G</i> = 6.67 × 10⁻¹¹ N·m²/kg². 이 구들은 ${f(M.SPHERES.rMin, 1)} m 떨어져 있을 때 ${f(F1 * 1e6, 0)} μN의 힘으로 끌어당깁니다(쌀알 반 톨의 무게). 거리가 3배면 힘은 9분의 1인 ${f(F3 * 1e6, 1)} μN입니다. 지구는 ${tex.inline(String.raw`g = \frac{GM_\text{E}}{R_\text{E}^2} = ${f(M.EARTH.g)}\ \text{m/s}^2`)}를 줍니다: 질량 ${M.PERSON} kg인 사람에게 ${f(M.gravF(M.EARTH.M, M.PERSON, M.EARTH.R), 0)} N, 바로 <i>mg</i>입니다.</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`2m_1,\ 2m_2,\ 3r`)}</td><td>${tex.inline(String.raw`2 \times 2 / 3^2`)}</td><td>${tex.inline(String.raw`4/9\,F`)}</td></tr>
        <tr><td>${tex.inline(String.raw`4m_1,\ m_2,\ \tfrac12 r`)}</td><td>${tex.inline(String.raw`4 \times 1 / 0.5^2`)}</td><td>${tex.inline(String.raw`${f(M.ratio(4, 1, 0.5), 0)}\,F`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0.8, x1: 3.2, y0: 0, y1: 220, xlabel: "중심 사이의 거리 r (m)", ylabel: "힘 (μN)", cursor: 'gravity', label: "거리에 따른 중력: 역제곱 법칙",
        series: [{ pts: curve(0.8, 3.2, r => M.gravF(M.SPHERES.m1, M.SPHERES.m2, r) * 1e6, 80) }] })}</div>
      <p class="hintline">클릭하면 가속도를 비교합니다. μN당 ${f(SPACE.uN * 1000, 0)} mm.</p>`,
    cam: { target: [STATIONS.gravity + 0.15, 0.85, 0], az: -10, el: 12, dist: 14 }, lit: 'gravity', scene: 'gravity', look: {},
    fig: `철 ${M.SPHERES.m1} kg과 ${M.SPHERES.m2} kg`,
  },
  {
    kicker: '3.8', title: "궤도", sub: "줄에 매달린 물체에 작용하는 중력",
    body: `
      <p class="lede">원궤도를 도는 위성은 줄에 매달린 공과 같고, 중력이 줄 역할을 합니다. 우주에서의 모든 문제는 <i>F</i><sub>g</sub> = <i>F</i><sub>c</sub>에서 시작하세요:</p>
      <div class="eq">${tex(String.raw`\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\rightarrow\quad v = \sqrt{\frac{GM}{r}}`)}</div>
      <p>위성 자신의 질량은 약분됩니다. ${tex.inline(String.raw`v = \frac{2\pi r}{T}`)}을 대입하면 케플러 제3법칙 <i>T</i>² ∝ <i>r</i>³이 나옵니다:</p>
      <div class="eq">${tex(String.raw`T^2 = \left(\frac{4\pi^2}{GM}\right) r^3`)}</div>
      <table class="data">
        <tr><th>궤도 반지름</th><th><i>v</i></th><th><i>T</i></th><th><i>a</i></th></tr>
        <tr><td>2 <i>R</i><sub>E</sub> = ${f(r1 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r1) / 1000)} km/s</td><td>${f(M.orbitT(r1) / 3600)} h</td><td>${f(M.orbitA(r1))} m/s²</td></tr>
        <tr><td>4 <i>R</i><sub>E</sub> = ${f(r2 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r2) / 1000)} km/s</td><td>${f(M.orbitT(r2) / 3600)} h</td><td>${f(M.orbitA(r2))} m/s²</td></tr>
      </table>
      <p>더 높은 궤도일수록 주기는 길어지고 속력은 <b>느려집니다</b>. 모든 점의 ω가 같아 바깥쪽이 가장 빠른 원판과는 반대입니다. 실제 궤도는 행성을 한 초점으로 하는 타원이며(케플러 제1법칙), 같은 시간에 같은 넓이를 쓸고 지나갑니다(제2법칙). 다음 페이지에서 타원 궤도를 그려 봅니다.</p>
      <p class="hintline">3600배 빠르게 표시: 여기서 1초가 1시간입니다. 1 m당 ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km; km/s당 ${cm(ORBIT.v)} cm, m/s²당 ${cm(ORBIT.a)} cm.</p>`,
    cam: { target: [STATIONS.orbit, 1.6, 0.2], az: -14, el: 36, dist: 34 }, lit: 'orbit', scene: 'orbit', look: {},
    fig: "지구 반지름의 2배, 4배인 궤도",
  },
  {
    kicker: '3.9', title: "타원 궤도", sub: "같은 시간 동안 쓸고 지나간 넓이는 같다",
    body: `
      <p class="lede">대부분의 궤도는 타원이며, 지구가 한 초점에 있습니다(케플러 제1법칙). 중력은 지구 중심에 대한 돌림힘이 없으므로 각운동량 <i>mvr</i><sub>⊥</sub>가 보존됩니다. 근지점과 원지점에서는 <i>v</i> ⟂ <i>r</i>입니다:</p>
      <div class="eq">${tex(String.raw`r_\text{p} v_\text{p} = r_\text{a} v_\text{a}`)}</div>
      <table class="data">
        <tr><td>근지점, 2 <i>R</i><sub>E</sub></td><td><i>v</i><sub>p</sub> = ${f(M.ELL.vp / 1000)} km/s</td></tr>
        <tr><td>원지점, 6 <i>R</i><sub>E</sub></td><td><i>v</i><sub>a</sub> = ${f(M.ELL.va / 1000)} km/s</td></tr>
      </table>
      <p>거리가 3배면 속력은 3분의 1입니다. 반지름은 같은 시간에 같은 넓이를 쓸고 지나갑니다(케플러 제2법칙). 제3법칙은 <i>r</i> 대신 긴반지름 <i>a</i>로 성립합니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 8, xlabel: "근지점에서 잰 각도 (°)", ylabel: "속력 (km/s)", cursor: 'kepler', label: "타원을 따른 속력: 근지점에서 가장 빠르고 원지점에서 가장 느리다",
        series: [{ pts: curve(0, 360, d => M.ellV(d * Math.PI / 180) / 1000, 120) }],
        marks: [[180, M.ELL.va / 1000, `apogee ${f(M.ELL.va / 1000)}`, -36, -12]] })}</div>
      <p class="hintline">클릭하면 근지점과 원지점이 표시됩니다. 부채꼴은 각각 1시간(파란색: 마지막). 3600배; km/s당 ${cm(ORBIT.v)} cm.</p>`,
    cam: { target: [STATIONS.kepler + 0.6, 1.8, 0.3], az: -6, el: 62, dist: 41 }, lit: 'kepler', scene: 'kepler', look: {},
    fig: "근지점 2, 원지점 6 지구 반지름",
  },
  {
    kicker: '3.10', title: "궤도에서의 에너지", sub: "운동 에너지와 퍼텐셜 에너지의 교환",
    body: `
      <p class="lede">작용하는 힘은 중력뿐이고 중력은 보존력이므로, 위성–지구 계의 역학적 에너지는 보존됩니다:</p>
      <div class="eq">${tex(String.raw`\tfrac12 mv^2 - \frac{GMm}{r} = E, \quad \text{constant}`)}</div>
      <p>근지점을 향해 떨어질 때 중력은 <i>v</i> 방향의 성분을 가지며 양의 일을 합니다: ${tex.inline(String.raw`U = -\frac{GMm}{r}`)}는 감소하고 <i>K</i>는 그만큼 증가합니다. 멀어질 때는 같은 성분이 속력을 줄입니다.</p>
      <table class="data">
        <tr><th>${M.SAT_M} kg</th><th><i>K</i></th><th><i>U</i></th><th><i>E</i></th></tr>
        <tr><td>근지점</td><td>${f(Kp / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.rp) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
        <tr><td>원지점</td><td>${f(Ka / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.ra) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: -35, y1: 25, xlabel: "근지점에서 잰 각도 (°)", ylabel: "에너지 (GJ)", label: "타원을 따른 운동 에너지, 퍼텐셜 에너지, 전체 에너지",
        series: [{ pts: curve(0, 360, d => 0.5 * M.SAT_M * M.ellV(d * Math.PI / 180) ** 2 / 1e9, 120), tag: [172, 5, 'K'] },
                 { pts: curve(0, 360, d => M.Ugrav(M.ellR(d * Math.PI / 180)) / 1e9, 120), tag: [172, -20, 'U'] },
                 { cls: 'curve total', pts: [[0, M.ELL.E / 1e9], [360, M.ELL.E / 1e9]], tag: [262, M.ELL.E / 1e9 + 0.5, "E = K + U"] }] }).replace('</svg>', '<circle class="cursor" r="4.5" data-cursor="orbitK"/><circle class="cursor" r="4.5" data-cursor="orbitU"/></svg>')}</div>
      <p class="hintline">위성을 클릭하면 중력이 <i>v</i>와 나란한 성분과 수직인 성분으로 분해됩니다. kN당 ${f(ORBIT.kN * 100, 0)} cm; 막대는 GJ당 ${f(ORBIT.GJ * 100, 0)} cm.</p>`,
    cam: { target: [STATIONS.orbitE + 0.1, 1.9, 0.3], az: -6, el: 36, dist: 36 }, lit: 'orbitE', scene: 'orbitE', look: {},
    fig: `${M.SAT_M} kg 위성, K + U = E`,
  },
  {
    kicker: "3.11 · AP Physics C", title: "퍼텐셜 에너지", sub: "U = −GMm/r, 무한대에서 0",
    body: `
      <p class="lede">지면에서 멀어지면 <i>g</i>가 변하므로 <i>mgh</i>는 성립하지 않습니다. 무한대에서 <i>U</i> = 0으로 두고 ${tex.inline(String.raw`F_r = -\frac{GMm}{r^2}`)}을(를) 적분합니다.</p>
      <div class="eq">${tex(String.raw`U = -\int_\infty^r F_r\,dr' = GMm\left[-\frac{1}{r'}\right]_\infty^r = -\frac{GMm}{r}`)}</div>
      <p>중력이 <i>m</i>을 무한대에서 끌어당기며 양의 일을 하므로 값은 음수입니다. 중요한 것은 차이뿐이며, ${tex.inline(String.raw`-\frac{dU}{dr}`)}에서 <i>F</i><sub>r</sub>를 다시 얻습니다. 지면 근처에서는 <i>r</i> = <i>R</i> + <i>h</i>이고 <i>h</i> ≪ <i>R</i>입니다.</p>
      <div class="eq">${tex(String.raw`\Delta U \approx \left(\frac{GMm}{R^2}\right) h = mgh`)}</div>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 130, xlabel: "높이 h (지구 반지름)", ylabel: "지표면에서의 ΔU (GJ)", label: "mgh와 위치 에너지의 정확한 변화량 비교, 1000 kg",
        series: [{ pts: curve(0, 2, h => (M.Ugrav(RE * (1 + h)) - M.Ugrav(RE)) / 1e9), tag: [1.5, 34, 'exact'] }, { cls: 'trend', pts: curve(0, 2, h => M.SAT_M * M.EARTH.g * h * RE / 1e9, 2), tag: [1.25, 96, 'mgh'] }] })}</div>
      <p class="hintline">100 km에서 <i>mgh</i>는 ${f(100e3 / M.EARTH.R * 100, 1)}% 큽니다. 곡선을 클릭해 보세요. 가로 ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km당 1 m, 세로 GJ당 ${cm(WELLS.GJ)} cm, kN당 ${cm(WELLS.kN)} cm입니다.</p>`,
    cam: { target: [STATIONS.well + 3.8, 1.3, 0], az: -8, el: 10, dist: 30 }, lit: 'well', scene: 'well', look: {},
    fig: `${M.SAT_M} kg 인공위성의 U(r)`,
  },
  {
    kicker: "3.12 · AP Physics C", title: 'Escape', sub: "0보다 작으면 속박됨",
    body: `
      <p class="lede">원궤도에서는 ${tex.inline(String.raw`mv^2 = \frac{GMm}{r}`)}이므로 ${tex.inline(String.raw`K = -\frac{U}{2}`)}이고</p>
      <div class="eq">${tex(String.raw`E = K + U = -\frac{GMm}{2r}`)}</div>
      <p>${M.SAT_M} kg을 2에서 4 <i>R</i><sub>E</sub>로 올리는 데 ${f(dE / 1e9, 1)} GJ가 들지만, 결국 더 느려집니다. <i>U</i>는 ${f(dU / 1e9, 1)} GJ 늘고 <i>K</i>는 ${f(dE / 1e9, 1)} 줄어듭니다. <i>r</i> → ∞에 도달하려면 <i>E</i> ≥ 0이어야 합니다:</p>
      <div class="eq">${tex(String.raw`\tfrac12 mv^2 = \frac{GMm}{R} \quad\rightarrow\quad v_\text{esc} = \sqrt{\frac{2GM}{R}}`)}</div>
      <p>지표면에서는 방향에 관계없이 ${f(M.vEsc(M.EARTH.R) / 1000, 1)} km/s이고, 2 <i>R</i><sub>E</sub>에서는 ${f(M.LAUNCH.vesc / 1000)} km/s = ${tex.inline(String.raw`\sqrt{2}\,v_\text{c}`)}입니다. 이보다 작으면 타원, 같으면 포물선, 크면 쌍곡선 궤도입니다.</p>
      <div class="charts">${chart({ x0: 1.6, x1: 8, y0: -40, y1: 10, xlabel: "원 궤도 반지름 (지구 반지름)", ylabel: "에너지 (GJ)", label: "지구 반지름의 2배와 4배인 원궤도에서 U(r)와 역학적 에너지, 운동 에너지",
        series: [{ pts: curve(1.6, 8, x => M.Ugrav(x * RE) / 1e9, 90), tag: [5.6, -17, 'U(r)'] },
          ...[2, 4].flatMap(x => [{ cls: 'curve total', pts: [[x - 0.35, M.circE(x * RE) / 1e9], [x + 0.35, M.circE(x * RE) / 1e9]], tag: [x + 0.35, M.circE(x * RE) / 1e9 - 1, 'E'] },
            { cls: 'trend', pts: [[x, M.Ugrav(x * RE) / 1e9], [x, M.circE(x * RE) / 1e9]], tag: [x - 0.02, (M.Ugrav(x * RE) + M.circE(x * RE)) / 2e9 - 2, 'K'] }]),
          { cls: 'trend', pts: [[6.3, 0], [8, 0]], tag: [5.2, 1, "탈출: E ≥ 0"] }],
        marks: [[2, M.Ugrav(2 * RE) / 1e9, "2 R<tspan dy=\"3\" font-size=\"8\">E</tspan>", 6, 12], [4, M.Ugrav(4 * RE) / 1e9, "4 R<tspan dy=\"3\" font-size=\"8\">E</tspan>", 6, 12]] })}</div>
      <p class="hintline">발사를 클릭하면 속력을 비교할 수 있습니다. ${M.ESC_TIME}배로 표시, km/s당 ${cm(ORBIT.v)} cm.</p>`,
    cam: { target: [STATIONS.escape - 0.8, 1.4, -2.4], az: -8, el: 52, dist: 42 }, lit: 'escape', scene: 'escape', look: {},
    fig: "지구 반지름의 2배 지점에서 수평으로 발사",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  whirl: { text: `원 위에서 ${f(deg(M.DPHI), 0)}° 떨어진 두 순간의 속도를 한 점에서 출발하도록 그립니다. 변화량 Δ<i>v</i> = <i>v</i><sub>f</sub> − <i>v</i><sub>0</sub>(빨간색)는 원의 중심을 향합니다. 두 순간 사이의 시간을 줄이면 Δ<i>v</i>/Δ<i>t</i>는 정확히 <i>v</i>²/<i>r</i>가 되고, 항상 중심을 향합니다.`,
    facts: () => { const dt = M.DPHI * M.BALL.r / M.V1; return [["Δv = 2v sin(Δθ/2)", `${f(M.deltaV(M.V1, M.DPHI))} m/s`], ["Δt", `${f(dt, 3)} s`], ["Δv / Δt", `${f(M.avgAccel(M.V1, M.BALL.r, M.DPHI))} m/s²`], ["v²/r (Δt → 0)", `${f(M.ac(M.V1, M.BALL.r))} m/s²`]]; } },
  double: { text: `각 공은 하나의 점으로 줄어듭니다. 바로 자유물체도입니다. 위아래로는 탁자가 미는 힘이 무게와 상쇄됩니다. 옆으로 작용하는 힘은 줄뿐이므로, 장력이 곧 <i>알짜힘</i>(빨간색)이며 핀을 향합니다.`,
    facts: () => [["F<sub>N</sub> = mg", `둘 다 ${f(M.BALL.m * M.G)} N`], [`${f(M.V1, 1)} m/s일 때 T`, `${f(M.tension(M.V1))} N`], [`${f(M.V2, 1)} m/s일 때 T`, `${f(M.tension(M.V2))} N`], ['ratio', `(${f(M.V2 / M.V1, 0)})² = ${f(M.tension(M.V2) / M.tension(M.V1), 0)}`]] },
  flatcar: { text: `자동차는 점으로 줄어듭니다. 무게와 수직항력은 상쇄되고, 중심을 향한 정지 마찰력이 알짜힘입니다. 점선은 얼음 위에서처럼 마찰이 사라질 때 자동차가 나아갈 길로, 접선 방향의 직선입니다.`,
    facts: () => [["f<sub>s</sub> = mv²/r", `${f(M.CAR.f)} N`], ["μ<sub>s</sub> F<sub>N</sub> (한계값)", `${f(M.CAR.fmax)} N`], ["a<sub>c</sub> = v²/r", `${f(M.CAR.v ** 2 / M.CAR.r)} m/s²`], ["v<sub>max</sub> = √(μ<sub>s</sub> g r)", `${f(M.CAR.vmax)} m/s`]] },
  cone: { text: `장력은 <i>mg</i>에 맞서 공을 떠받치는 수직 성분과 원의 중심을 향하는 수평 성분으로 나뉩니다. 수평 성분이 알짜힘(빨간색) 전체입니다.`,
    facts: () => [['T', `${f(M.CONE.T)} N`], ["T cos θ = mg", `${f(M.CONE.Ty)} N`], ["T sin θ = mv²/r", `${f(M.CONE.Tx)} N`], ["tan θ = v²/(rg)", `${f(Math.tan(M.CONE.th), 3)}`]] },
  loop: { text: `맨 위와 맨 아래에서의 자유물체도입니다. 맨 아래에서는 트랙이 위로 밀며 중력도 이겨야 하므로 무게의 ${f(Nb / M.LOOP.W, 1)}배가 됩니다. 맨 위에서는 트랙의 힘과 중력이 모두 아래, 즉 중심을 향하며, 합이 <i>mv</i>²/<i>r</i>가 됩니다.`,
    facts: () => [["맨 아래: F<sub>N</sub>", `${f(vb)} m/s에서 ${f(Nb / 1000)} kN`], ["맨 위: F<sub>N</sub>", `${f(M.LOOP.vTop)} m/s에서 ${f(Nt / 1000)} kN`], ["무게 mg", `${f(M.LOOP.W / 1000)} kN`], ["v<sub>min</sub> = √(gr)", `${f(M.LOOP.vmin)} m/s`]] },
  bank: { text: `수직항력은 무게와 정확히 균형을 이루는 수직 성분과 중심을 향하는 수평 성분으로 나뉩니다. 수평 성분이 알짜힘(빨간색)입니다. 적절한 속력에서는 마찰이 필요 없습니다.`,
    facts: () => [["F<sub>N</sub> = mg / cos θ", `${f(M.BANK.N)} N`], ["F<sub>N</sub> cos θ = mg", `${f(M.BANK.Ny)} N`], ["F<sub>N</sub> sin θ = mv²/r", `${f(M.BANK.Nx)} N`], ["적절한 속력", `${f(M.BANK.v)} m/s`]] },
  disc: { text: `같은 시간 동안 두 블록은 모두 1라디안만큼 돕니다. <i>s</i> = <i>r</i>θ이므로 바깥쪽 호는 두 배 깁니다. 같은 시간에 두 배의 거리를 가므로 속력도 두 배입니다.`,
    facts: () => [["Δθ", "1 rad = 57.3°"], ["s₁ = r₁ × 1 rad", `${f(M.DISC.r1)} m`], ["s₂ = r₂ × 1 rad", `${f(M.DISC.r2)} m`], ["1 rad 도는 데 걸리는 시간", `${f(1 / M.DISC.w)} s`]] },
  gravity: { text: `두 당김은 작용·반작용 쌍입니다. 한 구의 질량이 두 배여도 크기는 같고 방향은 반대입니다. 그러나 가속도(빨간색, <i>a</i> = <i>F</i>/<i>m</i>)는 같지 않아서, 가벼운 구가 두 배 큽니다.`,
    facts: s => { const r = M.sep(s.clock), F = M.gravF(M.SPHERES.m1, M.SPHERES.m2, r); return [['r', `${f(r)} m`], ["F<sub>12</sub> = F<sub>21</sub>", `${f(F * 1e6, 1)} μN`], ["a₁ (1000 kg)", `${f(F / M.SPHERES.m1 * 1e9, 1)} × 10⁻⁹ m/s²`], ["a₂ (2000 kg)", `${f(F / M.SPHERES.m2 * 1e9, 1)} × 10⁻⁹ m/s²`]]; } },
  orbit: { text: `호는 같은 한 시간 동안 각 위성이 이동한 거리를 나타냅니다. 안쪽 위성은 ${f(deg(3600 * M.orbitV(r1) / r1), 0)}°를, 바깥쪽 위성은 ${f(deg(3600 * M.orbitV(r2) / r2), 0)}°만 쓸고 갑니다. 원판 위의 점들과 달리 궤도는 각속도가 같지 않습니다. 멀수록 모든 면에서 느립니다.`,
    facts: () => [["T₁², T₂² ÷ r³", `둘 다 ${(M.orbitT(r1) ** 2 / r1 ** 3).toExponential(3)} s²/m³`], ["4π² / GM", `${(4 * Math.PI ** 2 / M.GM).toExponential(3)} s²/m³`], ["T₂ / T₁", `${f(M.orbitT(r2) / M.orbitT(r1))} = 2√2`], ["v₂ / v₁", `${f(M.orbitV(r2) / M.orbitV(r1), 3)} = 1/√2`]] },
  kepler: { text: `근지점과 원지점의 위성입니다. 두 곳 모두 <i>v</i>가 <i>r</i>에 수직이므로 <i>L</i> = <i>mvr</i>입니다. 세 배 멀리 있으면 속력은 3분의 1입니다. 한 시간 동안 쓸고 간 부채꼴의 넓이는 같아서, 지구 가까이에서는 짧고 넓으며 멀리서는 길고 좁습니다.`,
    facts: () => [["r<sub>p</sub> v<sub>p</sub>", `${f(M.ELL.rp * M.ELL.vp / 1e10, 3)} × 10¹⁰ m²/s`], ["r<sub>a</sub> v<sub>a</sub>", `${f(M.ELL.ra * M.ELL.va / 1e10, 3)} × 10¹⁰ m²/s`], ["1시간당 넓이 (RK4)", `${f(M.swept(0, M.SWEEP) / 1e12, 1)} × 10¹² m²`], ["T = 2π√(a³/GM)", `${f(M.ELL.T / 3600)} h`]] },
  orbitE: { text: `중력(빨간색)은 속도 방향 성분과 그에 수직인 성분으로 나뉩니다. <i>v</i> 방향 성분만 일을 합니다. 위성이 다가올 때는 빨라지고 멀어질 때는 느려집니다. 근지점과 원지점에서는 이 성분이 0이 되어 속력이 극값을 갖습니다.`,
    facts: s => { const p = M.ELL.track.at(s.clock * M.ORBIT_TIME), K = 0.5 * M.SAT_M * p.v ** 2, U = M.Ugrav(p.r); return [['r', `${f(p.r / RE)} R<sub>E</sub>`], ["K = ½mv²", `${f(K / 1e9)} GJ`], ["U = −GMm/r", `${f(U / 1e9)} GJ`], ["E = K + U", `${f((K + U) / 1e9)} GJ`]]; } },
  well: { text: `빨간 직선은 <i>U</i>(<i>R</i>) + <i>mgh</i>로, 지면에서 곡선에 접하며 기울기는 <i>mg</i>입니다. <i>h</i>가 작을 때만 맞습니다. 높이 올라가면 <i>g</i>가 약해져 실제 곡선은 완만해지고 0에 이르지 않지만, 직선은 지구 반지름만큼 올라간 곳에서 0을 지납니다.`,
    facts: s => { const r = M.wellR(s.clock); return [['r', `${f(r / RE)} R<sub>E</sub>`], ["U = −GMm/r", `${f(M.Ugrav(r) / 1e9)} GJ`], ["F = GMm/r²", `${f(M.GM * M.SAT_M / r ** 2 / 1000)} kN`], ["U(R) + mgh", `${f((M.Ugrav(RE) + M.SAT_M * M.EARTH.g * (r - RE)) / 1e9)} GJ`]]; } },
  escape: { text: `같은 지점에서 옆으로 쏜 네 가지 발사 속력을 나란히 비교합니다. <i>E</i>의 부호가 결정합니다. 0보다 작으면 공은 속박되어 되돌아오고, 0이면 간신히 탈출하며 멀리서 속력이 0에 가까워지고, 0보다 크면 속력이 남은 채 떠납니다.`,
    facts: () => M.LAUNCH.list.map(o => [`${o.name}: ${f(o.v0 / 1000)} km/s`, `E ${Math.abs(o.E) < 1 ? '0' : f(o.E * M.SAT_M / 1e9, 1)} GJ`]) },
};

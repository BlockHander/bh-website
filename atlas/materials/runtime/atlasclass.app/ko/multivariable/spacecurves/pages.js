// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const v3 = (a, n = 2) => `⟨${a.map(x => f(x, n)).join(', ')}⟩`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 20, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "2장", title: "공간 곡선", sub: "3차원을 지나가는 한 점",
    body: `
      <p class="lede">평면 곡선에는 <i>t</i>의 함수가 두 개 필요했습니다. 공간 곡선에는 좌표마다 하나씩 세 개가 필요하고, 미적분은 각각에 따로 적용됩니다.</p>
      <p>그림은 스프링이나 나선 계단 모양의 <b>나선</b>을 그립니다. 일정한 속도로 오르면서 원을 돌기 때문에 바닥에 드리운 그림자는 원이고 높이는 시계 역할을 합니다.</p>
      <p>이 장에서는 운동에서 중요한 질문을 공간 곡선에 던집니다. 어느 쪽으로 가고 있는가? 길이는 얼마인가? 얼마나 급하게 휘는가? 그리고 움직이는 물체에서는 속도와 가속도가 무엇인가?</p>`,
    cam: cam('helix', [0, 0, 1.6], 135, 22, 19), lit: 'hCurve', look: {}, scene: 'helix',
    fig: "나선과 그 그림자",
  },
  {
    kicker: '2.1', title: "벡터함수", sub: "세 좌표, 하나의 매개변수",
    body: `
      <p class="lede"><b>벡터함수</b>는 <i>t</i>의 값마다 벡터 하나를 줍니다. 원점에서 그린 벡터들의 끝점이 <b>공간 곡선</b>을 그립니다.</p>
      <div class="eq">${tex(String.raw`\mathbf r(t) = \langle 2\cos t,\ 2\sin t,\ t/4\rangle`)}</div>
      <p>앞의 두 성분만 보면 <i>x</i>² + <i>y</i>² = 4입니다. 따라서 모든 점은 <i>z</i>축 둘레의 반지름 2인 원기둥 위에 있고, 바닥의 그림자는 그 원입니다. 세 번째 성분은 한 바퀴에 π/2 ≈ ${f(M.PITCH, 3)}씩 일정하게 오릅니다.</p>
      <p><b>r</b>(<i>t</i>)의 극한, 연속, 도함수, 적분은 모두 <b>성분별로</b> 구합니다.</p>
      <div class="eq">${tex(String.raw`\lim_{t\to a}\mathbf r(t) = \left\langle \lim_{t\to a} x(t),\ \lim_{t\to a} y(t),\ \lim_{t\to a} z(t)\right\rangle`)}</div>
      <p>따라서 세 성분이 모두 연속인 곳에서 <b>r</b>은 연속입니다. 나선은 모든 <i>t</i>에서 연속입니다.</p>`,
    cam: cam('helix', [0, 0, 1.6], 145, 18, 18), lit: 'hShadow', look: {}, scene: 'helix',
    fig: "r(t) = ⟨2 cos t, 2 sin t, t/4⟩",
  },
  {
    kicker: '2.2', title: "도함수와 접선", sub: "할선벡터의 극한",
    body: `
      <p class="lede">도함수는 할선벡터, 곧 <b>r</b>(<i>t</i>)에서 <b>r</b>(<i>t</i> + <i>h</i>)까지의 현을 <i>h</i>로 나눈 것의 극한입니다.</p>
      <div class="eq">${tex(String.raw`\mathbf r'(t) = \lim_{h\to0}\frac{\mathbf r(t+h) - \mathbf r(t)}{h} = \langle x'(t),\ y'(t),\ z'(t)\rangle`)}</div>
      <p>나선에서는 <b>r</b>′(<i>t</i>) = ⟨−2 sin <i>t</i>, 2 cos <i>t</i>, 1/4⟩입니다. <i>t</i> = π/3에서 점은 (1, √3, π/12)이고 <b>r</b>′ = ⟨−√3, 1, 1/4⟩입니다. <i>h</i>가 줄어들며 그려지는 파란 할선은 빨간 접선벡터로 휘어 들어갑니다.</p>
      ${rows(["<i>h</i>", ...M.HS.map(String)], [["<i>x</i>성분", ...M.HS.map(h => f(M.secant(M.TS, h)[0], 3))]])}
      <p>극한은 −√3 ≈ −1.732입니다. 그 점에서의 <b>접선</b>은 <b>r</b>′ 방향으로 뻗습니다. (1, √3, π/12) + <i>s</i>⟨−√3, 1, 1/4⟩. 길이로 나누면 <b>단위접선벡터</b> <b>T</b> = <b>r</b>′/|<b>r</b>′|를 얻습니다.</p>
      <p>평소의 규칙이 그대로 성립하지만 곱 두 가지는 주의해야 합니다. (<b>u</b> · <b>v</b>)′ = <b>u</b>′ · <b>v</b> + <b>u</b> · <b>v</b>′이고, ×에도 같은 꼴이 성립하되 순서를 유지합니다.</p>`,
    cam: cam('tangent', [0.5, 1, 1], 120, 22, 16), lit: 'tSecant', look: {}, scene: 'tangent',
    fig: "r′로 다가가는 할선",
  },
  {
    kicker: '2.3', title: "곡선의 길이", sub: "속력을 더해 나가기",
    body: `
      <p class="lede">짧은 시간 <i>dt</i> 동안 점은 |<b>r</b>′(<i>t</i>)| <i>dt</i>만큼 움직입니다. 이것을 더하면 곡선의 <b>길이</b>가 됩니다.</p>
      <div class="eq">${tex(String.raw`L = \int_a^b |\mathbf r'(t)|\,dt = \int_a^b \sqrt{x'^2 + y'^2 + z'^2}\,dt`)}</div>
      <p>나선에서는 속력이 변하지 않습니다. |<b>r</b>′| = √(4 sin² <i>t</i> + 4 cos² <i>t</i> + 1/16) = √65/4 ≈ ${f(M.SPEED, 4)}. 따라서 한 바퀴는</p>
      <div class="eq">${tex(String.raw`L = \int_0^{2\pi} \frac{\sqrt{65}}{4}\,dt = \frac{\pi\sqrt{65}}{2} \approx ${f(M.TURN, 3)}`)}</div>
      <p>곡선이 함께 오르기 때문에 이것은 그림자의 둘레 4π ≈ ${f(4 * Math.PI, 3)}보다 조금 깁니다. 빨간 현들은 아래쪽에서 그 길이로 다가갑니다.</p>
      ${rows(['chords', ...[3, 6, 12, 24].map(String)], [['total', ...[3, 6, 12, 24].map(n => f(M.chordLen(n), 3))]])}
      <p>곡선을 따라 재면 <b>호의 길이 매개변수</b> <i>s</i> = (√65/4)<i>t</i>를 얻습니다. <i>s</i>로 나타낸 곡선은 속력 1로 움직입니다.</p>`,
    cam: cam('arc', [0, 0, 0.8], 140, 26, 16), lit: 'aChords', look: {}, scene: 'arc',
    fig: "한 바퀴에 다가가는 현",
  },
  {
    kicker: '2.4', title: "곡률", sub: "곡선이 얼마나 급하게 휘는가",
    body: `
      <p class="lede"><b>곡률</b> κ는 곡선을 따라 단위 거리 가는 동안 단위접선벡터가 얼마나 빨리 도는지입니다. 직선은 κ = 0이고 반지름 <i>ρ</i>인 원은 κ = 1/<i>ρ</i>입니다.</p>
      <div class="eq">${tex(String.raw`\kappa = \left|\frac{d\mathbf T}{ds}\right| = \frac{|\mathbf r'(t) \times \mathbf r''(t)|}{|\mathbf r'(t)|^3}`)}</div>
      <p>나선에서는 <b>r</b>″ = ⟨−2 cos <i>t</i>, −2 sin <i>t</i>, 0⟩이고, 공식은 상수를 줍니다.</p>
      <div class="eq">${tex(String.raw`\kappa = \frac{a}{a^2 + b^2} = \frac{2}{4 + \frac1{16}} = \frac{32}{65} \approx ${f(M.KAPPA, 4)}`)}</div>
      <p>이것은 반지름 2인 그림자의 곡률 1/2보다 조금 작습니다. 오르면서 곡선이 펴집니다.</p>
      <p>파란 <b>접촉원</b>(“입 맞추는” 원)은 반지름이 1/κ = 65/32 ≈ ${f(M.RHO, 3)}이고, 그 점에서 곡선에 가장 잘 맞는 원입니다. 그래프 <i>y</i> = <i>f</i>(<i>x</i>)에서는 κ = |<i>f</i>″|/(1 + <i>f</i>′²)<sup>3/2</sup>입니다. 포물선 <i>y</i> = <i>x</i>²은 꼭짓점에서 κ = 2이고, 포물선이 펴짐에 따라 곡률은 0으로 줄어듭니다.</p>`,
    cam: cam('curv', [0, 0, 1.6], 135, 18, 19), lit: 'kCircle', look: {}, scene: 'curv',
    fig: "가장 잘 맞는 원",
  },
  {
    kicker: '2.5', title: "움직이는 틀", sub: "T, N, B",
    body: `
      <p class="lede">곡선의 각 점에서 서로 수직인 세 단위벡터가 곡선과 함께 움직입니다.</p>
      <div class="eq">${tex(String.raw`\mathbf T = \frac{\mathbf r'}{|\mathbf r'|},\qquad \mathbf N = \frac{\mathbf T'}{|\mathbf T'|},\qquad \mathbf B = \mathbf T \times \mathbf N`)}</div>
      <p><b>T</b>는 곡선이 가는 쪽을 가리킵니다. <b>N</b>은 곡선이 돌아 나가는 쪽, 곧 접촉원의 중심 쪽을 가리킵니다. <b>B</b>, 곧 <b>종법선벡터</b>는 곡선이 휘는 평면에 수직입니다.</p>
      <p>나선에서 <b>N</b> = ⟨−cos <i>t</i>, −sin <i>t</i>, 0⟩은 늘 바닥과 나란하게 축을 향해 곧장 들어갑니다. 종법선벡터는 ⟨sin <i>t</i>, −cos <i>t</i>, 8⟩/√65이고, 수직에서 ${f(Math.acos(8 / Math.sqrt(65)) * 180 / Math.PI, 1)}° 기울어진 채 나선과 함께 돕니다.</p>
      <p><b>B</b>가 얼마나 빨리 도는지가 평면에서 벗어나 꼬이는 정도인 <b>열률</b>을 나타냅니다. 평평한 곡선의 열률은 0입니다. 나선의 열률은 일정한 4/65입니다.</p>`,
    cam: cam('frame', [0, 0, 1.6], 150, 20, 17), lit: 'fN', look: {}, scene: 'frame',
    fig: "나선을 타고 가는 T, N, B",
  },
  {
    kicker: '2.6', title: "공간에서의 운동", sub: "속도와 가속도",
    body: `
      <p class="lede">움직이는 물체에서 <b>r</b>′은 <b>속도</b> <b>v</b>, |<b>v</b>|는 <b>속력</b>, <b>v</b>′은 <b>가속도</b> <b>a</b>입니다. 반대로 가려면 가속도를 적분하고 처음 값을 씁니다.</p>
      <p>공이 <b>v</b>(0) = ⟨3, 2, 8⟩ m/s로 땅을 떠나고, 중력이 <b>a</b> = ⟨0, 0, −9.8⟩ m/s²를 줍니다. <b>r</b>(0) = <b>0</b>에서 두 번 적분하면</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf v(t) &= \langle 3,\ 2,\ 8 - 9.8t\rangle \\ \mathbf r(t) &= \langle 3t,\ 2t,\ 8t - 4.9t^2\rangle \end{aligned}`)}</div>
      <p><i>z</i>′ = 0일 때 정점에 이르며, <i>t</i> = 8/9.8 ≈ ${f(M.TTOP, 3)} s이고 높이는 ${f(M.ZTOP, 3)} m입니다. <i>t</i> = 16/9.8 ≈ ${f(M.TLAND, 3)} s에 땅에 닿으며, 땅을 따라 발사점에서 ${f(M.RANGE, 2)} m 떨어진 곳입니다.</p>
      <p>가속도는 경로를 따르는 부분과 경로를 가로지르는 부분으로 나뉩니다. <b>a</b> = <i>a</i><sub>T</sub><b>T</b> + <i>a</i><sub>N</sub><b>N</b>.</p>
      <div class="eq">${tex(String.raw`a_T = \frac{\mathbf v \cdot \mathbf a}{|\mathbf v|}, \qquad a_N = \frac{|\mathbf v \times \mathbf a|}{|\mathbf v|} = \kappa|\mathbf v|^2`)}</div>
      <p>발사할 때 <i>a</i><sub>T</sub> ≈ ${f(M.aT(0), 2)} m/s²이므로 공은 느려지고 있습니다. 정점에서는 <i>a</i><sub>T</sub> = 0이고 9.8 m/s² 전부가 경로를 휘게 합니다.</p>`,
    cam: cam('motion', [2.4, 1.6, 1.5], 38, 14, 18), lit: 'mAcc', look: {}, scene: 'motion',
    fig: "공간 속의 투사체",
  },
];

export const PLATES = {
  hCurve: { text: "0 ≤ t ≤ 4π에서의 나선 r(t) = ⟨2 cos t, 2 sin t, t/4⟩: z축 둘레를 두 바퀴 돌며 한 바퀴에 π/2씩 오릅니다.", facts: s => [['t', f(s.helix)], ['r(t)', v3(M.R(s.helix))]] },
  hShadow: { text: "각 점을 바닥으로 내리면 나선은 원 x² + y² = 4가 됩니다. 잃어버린 높이는 t/4입니다.", facts: s => [['shadow', `(${f(M.R(s.helix)[0])}, ${f(M.R(s.helix)[1])}, 0)`], ["잃어버린 높이", f(M.R(s.helix)[2])]] },
  hPoint: { text: "원점에서 그린 위치벡터 r(t)의 끝에 있는 점.", facts: s => [['|r(t)|', f(M.len(M.R(s.helix)), 3)], ['speed', `√65/4 ≈ ${f(M.SPEED, 3)}`]] },
  tCurve: { text: "나선과 t = π/3인 점: (2 cos π/3, 2 sin π/3, π/12) = (1, √3, π/12).", facts: () => [['r(π/3)', v3(M.R(M.TS), 3)]] },
  tSecant: { text: "r(t + h)까지의 현을 h로 나눈 것. h가 줄어들면 접선 쪽으로 휘어 들어가고 그 길이는 속력에 가까워집니다.", facts: s => [['h', `${s.tangent}`], ['secant', v3(M.secant(M.TS, s.tangent), 3)], ['length', f(M.len(M.secant(M.TS, s.tangent)), 3)]] },
  tDeriv: { text: "그 점에서 그린 도함수 r′(π/3) = ⟨−√3, 1, 1/4⟩과 그것을 지나는 접선.", facts: () => [['r′(π/3)', v3(M.R1(M.TS), 3)], ['|r′|', f(M.SPEED, 4)], ['T', v3(M.Tv(M.TS), 3)]] },
  aCurve: { text: "나선의 한 바퀴, 0 ≤ t ≤ 2π. 속력이 일정하므로 길이는 속력 × 시간입니다.", facts: () => [['length', `π√65/2 ≈ ${f(M.TURN, 4)}`], ["그림자 원", `4π ≈ ${f(4 * Math.PI, 4)}`]] },
  aChords: { text: "t에서 같은 간격으로 잡은 점들 사이의 곧은 현. 각각 자신이 가로지르는 호보다 짧으므로 전체는 아래쪽에서 그 길이로 올라갑니다.", facts: s => [['chords', `${s.arc}`], ['total', f(M.chordLen(s.arc), 4)], ["부족한 길이:", f(M.TURN - M.chordLen(s.arc), 4)]] },
  kCurve: { text: "나선의 모든 점은 서로 같으므로 곡률은 어디서나 같습니다.", facts: () => [['κ', `32/65 ≈ ${f(M.KAPPA, 4)}`], ["그림자 원의 κ", '1/2']] },
  kCircle: { text: "접촉원은 T와 N의 평면에 놓이고, 반지름이 1/κ이며, 중심은 N 방향으로 1/κ 떨어져 있습니다. 그 점에서 곡선의 위치, 방향, 휘는 정도와 일치합니다.", facts: s => [['radius', f(M.RHO, 4)], ['center', v3(M.add(M.R(s.curv), M.mul(M.RHO, M.Nv(s.curv))))]] },
  kPoint: { text: "원이 닿는 점. 중심은 z축을 조금 넘어서, 65/32 − 2 = 1/32만큼 넘어간 곳에 있습니다.", facts: s => [['r(t)', v3(M.R(s.curv))]] },
  fCurve: { text: "나선과, 점이 지금 있는 곳에 그린 틀.", facts: s => [['t', f(s.frame)]] },
  fT: { text: "단위접선벡터 T = r′/|r′|. 어디서나 같은 각도로 오릅니다. z성분은 늘 1/√65 ≈ 0.124입니다.", facts: s => [['T', v3(M.Tv(s.frame), 3)]] },
  fN: { text: "주법선벡터 N = T′/|T′|, 곡률 중심 쪽. 나선에서는 수평으로 축을 향해 곧장 들어갑니다.", facts: s => [['N', v3(M.Nv(s.frame), 3)], ["T · N", '0']] },
  fB: { text: "종법선벡터 B = T × N, 휘는 평면에 수직. 나선에서는 모든 점에서 같은 정도로 기울고 나선과 함께 돕니다.", facts: s => [['B', v3(M.Bv(s.frame), 3)], ["수직에서의 각", `${f(Math.acos(8 / Math.sqrt(65)) * 180 / Math.PI, 1)}°`]] },
  mPath: { text: "공의 경로, ⟨3, 2⟩ 방향으로 발사점을 지나는 수직 평면 안의 포물선. 그 아래의 흐린 선은 그림자입니다.", facts: () => [['top', `${f(M.TTOP, 3)} s에 ${f(M.ZTOP, 3)} m`], ['range', `${f(M.RANGE, 3)} m`]] },
  mBall: { text: "시간 t의 공과, 일정한 √13 ≈ 3.606 m/s로 움직이는 땅 위의 그림자.", facts: s => [['t', `${f(s.motion)} s`], ['r', `${v3(M.P(s.motion))} m`]] },
  mVel: { text: "경로에 접하는 속도를 1 m/s당 0.25 m로 그렸습니다. z성분만 변합니다.", facts: s => [['v', `${v3(M.PV(s.motion))} m/s`], ['speed', `${f(M.len(M.PV(s.motion)))} m/s`]] },
  mAcc: { text: "중력 가속도, 순간마다 곧장 아래로 9.8 m/s²이며 1 m/s²당 0.1 m로 그렸습니다. v 방향 성분이 올라갈 때는 공을 느리게, 내려올 때는 빠르게 합니다.", facts: s => [['a_T', `${f(M.aT(s.motion))} m/s²`], ['a_N', `${f(M.aN(s.motion))} m/s²`]] },
};

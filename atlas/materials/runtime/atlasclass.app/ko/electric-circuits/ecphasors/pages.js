// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const pol = (z, n = 2) => `${g(M.abs(z), n)}∠${g(M.deg(M.arg(z)), 2)}°`;
const { MAINS, PART } = M;
const XL = M.Z_L[1], XC = -M.Z_C[1];

export const PAGES = [
  {
    kicker: "8장", title: "정현파와 페이저", sub: "복소수로 푸는 교류 회로",
    body: `
      <p class="lede">전력망은 정현파를 공급합니다. 미국에서는 ${MAINS.Vrms} V, ${MAINS.f} Hz입니다. 라디오, 오디오, 대부분의 신호 처리도 정현파로 이루어집니다. 그리고 정현파로 구동되는 선형 회로는 과도 현상이 사라진 뒤 어디서나 같은 주파수의 정현파로 응답합니다.</p>
<p>도함수로 이런 회로를 푸는 것은 번거롭습니다. 이 단원의 비결은 각 정현파를 복소평면에서 도는 화살표의 그림자, 곧 <b>페이저</b>로 보는 것입니다. 그림은 콘센트의 전압을 그렇게 보여 줍니다. 길이 ${g(M.VM, 1)} V의 화살표가 초당 ${MAINS.f}번 도는데, 그 실수 부분(파랑)이 각 순간의 전압입니다.</p>
<p>페이저를 쓰면 축전기와 인덕터는 복소 저항이 되고, 미분은 곱셈이 되며, 앞의 다섯 장에서 배운 모든 직류 기법이 그대로 통합니다. 이 단원에서 다루는 내용은 다음과 같습니다.</p>
<ul class="rules">
<li><b>정현파</b>, <b>실효값(rms)</b>, <b>페이저</b></li>
<li><b>임피던스</b>와 페이저 회로 해석</li>
<li>교류 <b>전력</b>: 평균(유효), 무효, 피상 전력과 <b>역률</b></li>
</ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: 0.1 }), lit: 'opPhasor', look: {}, scene: 'open',
    fig: "도는 페이저와 그것이 그리는 파형",
  },
  {
    kicker: '8.1', title: "정현파", sub: "v = V_m cos(ωt + φ)",
    body: `
      <p class="lede">정현파 전압은 다음과 같이 씁니다.</p>
<div class="eq">${tex(String.raw`v(t) = V_m\cos(\omega t + \phi)`)}</div>
<p>세 값이 필요합니다. <b>진폭</b> <i>V<sub>m</sub></i>(최댓값), rad/s 단위의 <b>각주파수</b> ω, 그리고 파형을 시간 축에서 밀어 주는 <b>위상</b> φ입니다.</p>
<p>파형은 <b>주기</b> <i>T</i> = 2π/ω마다 반복되며, <b>주파수</b> <i>f</i> = 1/<i>T</i>는 헤르츠(초당 사이클 수)이므로 ω = 2π<i>f</i>입니다. 미국의 상용 전원은 다음과 같습니다.</p>
${rows(['', 'value'], [["주파수 <i>f</i>", `${MAINS.f} Hz`], ["각주파수 ω = 2π<i>f</i>", `${g(M.OMEGA, 1)} rad/s`], ["주기 <i>T</i> = 1/<i>f</i>", `${g(M.T_MS, 2)} ms`], ["진폭 <i>V<sub>m</sub></i>", `${g(M.VM, 1)} V`]])}
<p>진폭은 ${MAINS.Vrms} V가 아닙니다. 표기된 ${MAINS.Vrms} V는 <b>실효값</b>(8.2)이며, 최댓값은 √2배인 ${g(M.VM, 1)} V입니다. 유럽의 230 V 전원은 약 325 V에서 최대가 됩니다.</p>
<p>두 정현파의 주파수가 같으면 위상의 차이가 어느 쪽이 먼저인지를 알려 줍니다. <i>v</i> = cos(ω<i>t</i> + 30°), <i>i</i> = cos(ω<i>t</i> − 20°)이면 <i>v</i>는 <i>i</i>보다 50° <b>앞섭니다</b>. 각 봉우리에 한 사이클의 50° 일찍 이릅니다. 사인은 90° 뒤처진 코사인입니다. sin ω<i>t</i> = cos(ω<i>t</i> − 90°).</p>`,
    cam: cam('sinusoid', 16, { az: 5 }), lit: 'snParts', look: {}, scene: 'sinusoid',
    fig: "벽 콘센트의 전압",
  },
  {
    kicker: '8.2', title: "실효값", sub: "직류 등가",
    body: `
      <p class="lede">정현파의 평균은 영이므로, 평균은 그 정현파가 얼마나 일할 수 있는지에 대해 아무것도 알려 주지 않습니다. 열을 낼 때 중요한 것은 전압의 <i>제곱</i>에 비례하는 평균 <i>전력</i>입니다.</p>
<p>콘센트를 ${M.LAMP} Ω 전구에 연결합니다. 전력 <i>v</i>²/<i>R</i>(빨강)은 한 사이클에 두 번 0과 ${g(M.P_PEAK, 1)} W 사이를 오갑니다(전구는 ${2 * MAINS.f} Hz로 깜빡이지만 너무 빨라 보이지 않습니다). cos²의 평균이 ½이므로 평균은 최댓값의 정확히 절반인 ${g(M.P_LAMP, 1)} W(파랑)입니다.</p>
<p><b>제곱평균제곱근</b> 값은 같은 평균 전력을 내는 직류 전압입니다. 제곱의 평균에 제곱근을 취한 값입니다.</p>
<div class="eq">${tex(String.raw`V_{rms} = \sqrt{\frac{1}{T}\int_0^T v^2\,dt} = \frac{V_m}{\sqrt 2}`)}</div>
<p>√2는 정현파에서만 성립하며, 구형파의 실효값은 최댓값과 같습니다. 실효값을 쓰면 직류 전력 공식이 그대로 적용됩니다.</p>
<div class="eq">${tex(String.raw`P = \frac{V_{rms}^2}{R} = \frac{${MAINS.Vrms}^2}{${M.LAMP}} = ${g(M.P_LAMP)}\ \text{W}`)}</div>
<p>계측기, 명판, 벽 콘센트는 달리 말하지 않는 한 실효값을 나타냅니다. 이 전구는 실효값 ${g(MAINS.Vrms / M.LAMP, 3)} A, 최댓값 ${g(MAINS.Vrms / M.LAMP * Math.SQRT2, 3)} A를 끌어 씁니다.</p>`,
    cam: cam('rms', 16, { az: -5 }), lit: 'rmAverage', look: {}, scene: 'rms',
    fig: "전구로 들어가는 전력",
  },
  {
    kicker: '8.3', title: "페이저", sub: "복소수로 나타낸 정현파",
    body: `
      <p class="lede">오일러 공식 <i>e<sup>jθ</sup></i> = cos θ + <i>j</i> sin θ는 코사인을 도는 복소수의 실수 부분으로 만듭니다(<i>i</i>는 전류이므로 공학자들은 √−1을 <i>j</i>로 씁니다).</p>
<div class="eq">${tex(String.raw`V_m\cos(\omega t + \phi) = \operatorname{Re}\big\{V_m e^{j\phi}\,e^{j\omega t}\big\}`)}</div>
<p>회로의 모든 전압과 전류는 인수 <i>e<sup>jωt</sup></i>를 공유하므로 그것을 떼어 냅니다. 남은 것, 곧 진폭과 위상을 담은 복소수 하나가 <b>페이저</b>입니다.</p>
<div class="eq">${tex(String.raw`\mathbf V = V_m\angle\phi = V_m e^{j\phi}`)}</div>
<p>같은 주파수의 정현파를 더하는 것은 복소수를 더하는 것이 됩니다. 3 cos ω<i>t</i> + 4 sin ω<i>t</i>를 봅시다. 페이저로는 3∠0° + 4∠−90° = 3 − <i>j</i>4이며, 길이는 √(3² + 4²) = ${g(M.abs(M.SUM))}, 각도는 ${g(M.deg(M.arg(M.SUM)), 2)}°입니다.</p>
<div class="eq">${tex(String.raw`3\cos\omega t + 4\sin\omega t = 5\cos(\omega t - ${g(-M.deg(M.arg(M.SUM)), 2)}^\circ)`)}</div>
<p>그림에서 두 파란 화살표는 머리와 꼬리를 이어 더해지며 함께 돕니다. 빨간 합의 그림자가 빨간 파형입니다.(여기서 ω = 1000 rad/s이므로 한 바퀴는 2π ms입니다.)</p>
<p>미분은 <i>j</i>ω를 곱하는 것입니다. <i>e<sup>jωt</sup></i>의 d/d<i>t</i>가 <i>j</i>ω<i>e<sup>jωt</sup></i>이기 때문이며, 90° 회전과 ω배 늘림입니다. 적분은 <i>j</i>ω로 나누는 것입니다. 이것이 회로의 미분방정식을 대수로 바꿔 줍니다.</p>`,
    cam: cam('phasors', 25, { az: 6, dx: 0.1 }), lit: 'phSum', look: {}, scene: 'phasors',
    fig: "두 페이저와 그 합",
  },
  {
    kicker: '8.4', title: "임피던스", sub: "Z = V/I",
    body: `
      <p class="lede">각 소자의 법칙을 페이저로 씁니다. 저항: <b>V</b> = <i>R</i><b>I</b>. 인덕터: <i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i>는 <b>V</b> = <i>j</i>ω<i>L</i><b>I</b>가 됩니다. 축전기: <i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i>는 <b>I</b> = <i>j</i>ω<i>C</i><b>V</b>가 됩니다. 각각 복소 <b>임피던스</b> <b>Z</b> = <b>V</b>/<b>I</b>(단위는 옴)를 가진 옴의 법칙입니다.</p>
${rows(['element', "<b>Z</b>", `${M.W} rad/s에서`, "<i>v</i>에 대한 <i>i</i>"], [[`<i>R</i> = ${PART.R} Ω`, "<i>R</i>", `${g(M.Z_R[0])} Ω`, "같은 위상"], [`<i>L</i> = ${PART.L * 1e3} mH`, "<i>j</i>ω<i>L</i>", `<i>j</i>${g(XL)} Ω`, "90° 뒤처짐"], [`<i>C</i> = ${PART.C * 1e6} µF`, "1/<i>j</i>ω<i>C</i> = −<i>j</i>/ω<i>C</i>", `−<i>j</i>${g(XC)} Ω`, "90° 앞섬"]])}
<p>임피던스의 허수 부분이 <b>리액턴스</b> <i>X</i>입니다. 인덕터의 리액턴스 ω<i>L</i>은 주파수와 함께 커지며, 직류에서는 단락 회로이고 매우 높은 주파수에서는 개방 회로입니다. 축전기의 리액턴스 1/ω<i>C</i>는 주파수와 함께 작아지며, 직류에서는 개방 회로이고 높은 주파수에서는 단락입니다. 둘 다 6장의 직류 규칙과 맞습니다.</p>
<p>그래프는 인덕터를 보여 줍니다. 전류(빨강)가 전압(파랑)보다 사분의 일 사이클 뒤에 최대가 됩니다. 외우는 말: <b>ELI the ICE man</b>. 인덕터(L)에서는 전압(E)이 전류(I)보다 먼저이고, 축전기(C)에서는 전류가 전압보다 먼저입니다.</p>
<p>임피던스는 저항과 똑같이 결합합니다. 직렬에서는 더하고, 병렬에서는 역수(<b>어드미턴스</b> <b>Y</b> = 1/<b>Z</b>)를 더합니다.</p>`,
    cam: cam('impedance', 25, { az: -6, dx: 0.1 }), lit: 'imL', look: {}, scene: 'impedance',
    fig: "복소평면 위의 임피던스",
  },
  {
    kicker: '8.5', title: "페이저 회로 해석", sub: "직류 방법, 복소수",
    body: `
      <p class="lede">정상 상태의 교류 회로를 푸는 방법은 이렇습니다. 각 전원을 페이저로, 각 소자를 임피던스로 바꾸고, 어떤 직류 방법(KVL, KCL, 분배 법칙, 노드, 메시, 테브난)으로든 푼 다음 페이저를 다시 정현파로 바꿉니다.</p>
<p>그림은 ${PART.R} Ω과 ${PART.L * 1e3} mH를 직렬로 하고 <i>v</i> = ${M.VS} cos(${M.W}<i>t</i>) V로 구동합니다. 인덕터의 임피던스는 <i>j</i>(${M.W})(${PART.L}) = <i>j</i>${g(XL)} Ω이므로 다음과 같습니다.</p>
<div class="eq">${tex(String.raw`\mathbf Z = ${PART.R} + j${g(XL)} = ${g(M.abs(M.Z_RL))}\angle ${g(M.deg(M.THETA), 2)}^\circ\ \Omega, \qquad \mathbf I = \frac{\mathbf V}{\mathbf Z} = \frac{${M.VS}\angle 0^\circ}{${g(M.abs(M.Z_RL))}\angle ${g(M.deg(M.THETA), 2)}^\circ} = ${g(M.abs(M.I5))}\angle {-${g(M.deg(M.THETA), 2)}^\circ}\ \text{A}`)}</div>
<p>극형식 복소수의 나눗셈은 길이를 나누고 각도를 뺍니다. 시간 영역으로 돌아오면 <i>i</i> = ${g(M.abs(M.I5))} cos(${M.W}<i>t</i> − ${g(M.deg(M.THETA), 2)}°) A입니다. 전류는 전원보다 ${g(M.deg(M.THETA), 2)}° 뒤처집니다.</p>
<p>소자 전압은 <b>V</b><sub><i>R</i></sub> = <i>R</i><b>I</b> = ${pol(M.VR5)} V, <b>V</b><sub><i>L</i></sub> = <i>j</i>${g(XL)}<b>I</b> = ${pol(M.VL5)} V입니다. 이 둘의 최댓값을 더하면 ${g(M.abs(M.VR5) + M.abs(M.VL5))} V로 전원의 ${M.VS} V보다 크지만 KVL은 성립합니다. 최댓값이 서로 다른 때에 나타나기 때문입니다. 머리와 꼬리를 이은 화살표로 보면 정확히 ${M.VS}∠0°(빨강)가 됩니다.</p>`,
    cam: cam('analysis', 25, { az: 6, dx: -0.1 }), lit: 'anSum', look: {}, scene: 'analysis',
    fig: "페이저로 나타낸 직렬 RL 회로의 전압",
  },
  {
    kicker: '8.6', title: "교류 전력", sub: "P, Q, S와 역률",
    body: `
      <p class="lede">같은 RL 부하로 들어가는 순시 전력은 <i>p</i> = <i>vi</i>입니다. 전류가 뒤처지므로 전원 주파수의 두 배로 ${g(M.P_AVG - M.S_APP)} W와 ${g(M.P_AVG + M.S_APP)} W 사이를 오갑니다. 매 사이클의 일부 동안 전력은 <i>음수</i>가 되며, 이때 인덕터가 저장된 에너지를 전원에 돌려줍니다.</p>
<p>그 평균이 <b>평균</b>(유효) <b>전력</b>으로, 일을 하고 열을 내는 부분입니다.</p>
<div class="eq">${tex(String.raw`P = V_{rms}I_{rms}\cos\theta = ${g(M.VRMS)}\times${g(M.IRMS, 4)}\times${g(M.PF)} = ${g(M.P_AVG)}\ \text{W}`)}</div>
<p>여기서 전압과 전류 사이의 각 θ는 부하 임피던스의 각입니다. 확인해 봅시다. 전부 저항으로 들어갑니다. <i>I</i><sub>rms</sub>²<i>R</i> = ${g(M.IRMS ** 2, 3)} × ${PART.R} = ${g(M.IRMS ** 2 * PART.R)} W.</p>
<p>두 가지 양이 더 있어야 <b>전력 삼각형</b>이 완성됩니다.</p>
${rows(['', 'formula', 'here', 'unit'], [["피상 전력 <i>S</i>", "<i>V</i><sub>rms</sub><i>I</i><sub>rms</sub>", g(M.S_APP), 'VA'], ["유효 전력 <i>P</i>", "<i>S</i> cos θ", g(M.P_AVG), 'W'], ["무효 전력 <i>Q</i>", "<i>S</i> sin θ", g(M.Q), 'var'], ["역률", "cos θ", g(M.PF), 'lagging']])}
<p><i>Q</i>는 쓰이지 않고 사이클마다 오가기만 하는 에너지를 나타냅니다. <b>역률</b> <i>P</i>/<i>S</i> = cos θ는 전류 중 얼마가 유용한 일을 하는지 알려 줍니다. 여기서는 ${g(M.PF * 100, 0)}%입니다. 순수한 저항의 역률은 1이고, 순수한 인덕터나 축전기는 0입니다.</p>`,
    cam: cam('power', 25, { az: -6, dx: 0.1 }), lit: 'pwTriangle', look: {}, scene: 'power',
    fig: "순시 전력과 전력 삼각형",
  },
  {
    kicker: '8.7', title: "역률 개선", sub: "무효 전류를 상쇄하기",
    body: `
      <p class="lede">전원은 최댓값 ${g(M.abs(M.I5))} A의 전체 전류를 공급해야 하지만, 그중 일부만 일을 합니다. 나머지도 도선을 가열하고 발전기에 부담을 주므로, 전력 회사는 역률이 나쁜(모터로 가득한, 곧 유도성인 공장 같은) 대형 고객에게 요금을 더 부과합니다.</p>
<p>해결책은 부하와 병렬로 축전기를 다는 것입니다. 축전기의 전류는 90° 앞서므로 인덕터의 뒤처지는 부분과 반대가 되어 서로 상쇄됩니다. <i>Q</i> = ${g(M.Q)} var를 상쇄하려면 다음과 같습니다.</p>
<div class="eq">${tex(String.raw`C = \frac{Q}{\omega V_{rms}^2} = \frac{${g(M.Q)}}{${M.W}\times ${g(M.VRMS)}^2} = ${g(M.C_PF * 1e6)}\ \mu\text{F}`)}</div>
<p>그림은 이를 서서히 설치합니다. 부하의 전류는 ${pol(M.I5)} A(파랑)로 그대로이고, 축전기가 ${pol(M.IC7)} A를 위쪽으로 더하며, 전원 전류(빨강)는 그 합, 곧 페이저로 쓴 KCL입니다. 축전기를 다 설치하면 ${pol(M.I7)} A로 전압과 같은 위상, 곧 역률 1이 됩니다.</p>
${rows(['', 'before', 'after'], [["전원 전류(최댓값)", `${g(M.abs(M.I5))} A`, `${g(M.abs(M.I7))} A`], ["역률", g(M.PF), '1'], ["유효 전력", `${g(M.P_AVG)} W`, `${g(M.P_AVG)} W`], ["피상 전력", `${g(M.S_APP)} VA`, `${g(M.P_AVG)} VA`]])}
<p>부하는 같은 ${g(M.P_AVG)} W를 받고, 전원이 공급하는 전류는 ${g((1 - M.abs(M.I7) / M.abs(M.I5)) * 100, 0)}% 줄어듭니다. 전류의 제곱에 비례하는 배선 손실은 ${g((1 - (M.abs(M.I7) / M.abs(M.I5)) ** 2) * 100, 0)}% 줄어듭니다.</p>`,
    cam: cam('pfc', 25, { az: 6, dx: -0.1 }), lit: 'pfSource', look: {}, scene: 'pfc',
    fig: "무효 전류를 상쇄하는 축전기",
  },
];

const r = (x, n = 2) => f(x, n);
const ang = (z, n = 1) => `${r(M.abs(z), 2)}∠${r(M.deg(M.arg(z)), n)}°`;
export const PLATES = {
  opPhasor: { text: "페이저: ω로 도는 화살표. 그 실수 부분(파랑)이 지금의 전압입니다.", facts: s => [['angle', `${r(M.deg(M.thM(s.c)) % 360, 0)}°`], ['v', `${r(M.vMains(M.scrollM(s.c)), 1)} V`]] },
  opWave: { text: "시간에 대한 콘센트 전압.", facts: () => [['peak', `${r(M.VM, 1)} V`], ['rms', `${MAINS.Vrms} V`], ['f', `${MAINS.f} Hz`]] },
  snWave: { text: "정현파: 진폭, 주파수, 위상.", facts: s => [['t', `${r(M.scrollM(s.c), 2)} ms`], ['v', `${r(M.vMains(M.scrollM(s.c)), 1)} V`]] },
  snParts: { text: "진폭은 축에서 봉우리까지, 주기는 봉우리에서 봉우리까지.", facts: () => [['V_m', `${r(M.VM, 1)} V`], ['T', `${r(M.T_MS)} ms`]] },
  rmPower: { text: "144 Ω 전구로 들어가는 전력: 언제나 양수이며 한 사이클에 두 번 최대가 됩니다.", facts: s => [['p', `${r(M.pLamp(M.scrollM(s.c)), 1)} W`]] },
  rmAverage: { text: "평균 전력: 정현파에서는 최댓값의 절반.", facts: () => [['P', `${r(M.P_LAMP, 0)} W`], ['V_rms', `${MAINS.Vrms} V`]] },
  phParts: { text: "머리와 꼬리를 이어 더한 두 페이저와 그것들이 나타내는 파형.", facts: () => [['first', '3∠0°'], ['second', '4∠−90°']] },
  phSum: { text: "합: 페이저 하나, 정현파 하나.", facts: () => [['sum', ang(M.SUM, 2)]] },
  imR: { text: "저항의 임피던스: 실수.", facts: () => [['Z_R', `${PART.R} Ω`]] },
  imC: { text: "축전기의 임피던스: 음의 허수.", facts: () => [['Z_C', `−j${r(XC, 0)} Ω`]] },
  imL: { text: "인덕터의 임피던스: 양의 허수.", facts: () => [['Z_L', `j${r(XL, 0)} Ω`]] },
  imWaves: { text: "인덕터의 전압과 전류: 전류가 사분의 일 사이클 뒤처집니다.", facts: () => [['phase', "i가 v보다 90° 뒤처짐"]] },
  anCircuit: { text: "1000 rad/s로 구동되는 직렬 RL 회로.", facts: () => [['Z', ang(M.Z_RL, 2) + ' Ω'], ['I', ang(M.I5, 2) + ' A']] },
  anParts: { text: "저항과 인덕터의 전압은 서로 직각입니다.", facts: () => [['V_R', ang(M.VR5) + ' V'], ['V_L', ang(M.VL5) + ' V']] },
  anSum: { text: "이들의 페이저 합: 전원 전압.", facts: () => [['V_s', `${M.VS}∠0° V`]] },
  pwCurve: { text: "순시 전력: 사이클의 일부 동안 음수입니다.", facts: s => [['p', `${r(M.p6(M.scrollW(s.c)), 1)} W`]] },
  pwAverage: { text: "그 평균: 유효 전력.", facts: () => [['P', `${r(M.P_AVG, 0)} W`]] },
  pwTriangle: { text: "전력 삼각형: 유효 전력은 가로, 무효 전력은 세로, 피상 전력은 빗변.", facts: () => [['S', `${r(M.S_APP, 0)} VA`], ['P', `${r(M.P_AVG, 0)} W`], ['Q', `${r(M.Q, 0)} var`], ['pf', r(M.PF)]] },
  pfCircuit: { text: "축전기를 병렬로 단 RL 부하.", facts: () => [['C', `${r(M.C_PF * 1e6)} µF`]] },
  pfCap: { text: "축전기의 전류: 전압보다 90° 앞섭니다.", facts: s => [['I_C', `${r(M.abs(M.IC7) * M.pfK(s.c))} A`]] },
  pfLoad: { text: "부하의 전류: 축전기가 있든 없든 같습니다.", facts: () => [['I', ang(M.I5) + ' A']] },
  pfSource: { text: "전원이 공급하는 전류: 부하와 축전기의 합.", facts: s => { const I = M.iSrc(M.pfK(s.c)); return [['I', ang(I) + ' A'], ['pf', r(Math.cos(M.arg(I)))]]; } },
};

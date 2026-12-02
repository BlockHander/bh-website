// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { INV, SUM, NON, DIF } = M;
const bits = n => M.bitsOf(n).slice().reverse().join('');

export const PAGES = [
  {
    kicker: "5장", title: "연산 증폭기", sub: "이상적인 연산 증폭기와 그것으로 만든 회로",
    body: `
      <p class="lede">연산 증폭기는 입력이 둘, 출력이 하나인 칩으로, 두 입력의 <i>차이</i>를 엄청난 배율로 증폭합니다. 그것만으로는 거의 쓸모가 없습니다. 출력의 일부를 입력으로 되돌리는 저항 몇 개로 감싸면 이득이 저항만으로 정해지는 증폭기가 됩니다.</p>
<p>그림은 가장 흔한 예인 <b>반전 증폭기</b>입니다. ${INV.Rs} kΩ과 ${INV.Rf} kΩ 저항이 있으면 칩 자체의 이득과 상관없이 출력은 입력에 ${g(M.G_INV)}를 곱한 값과 정확히 같습니다.</p>
<p>이름은 이 증폭기가 덧셈, 뺄셈, 크기 조절, 적분 같은 수학적 <i>연산</i>을 하던 1940년대의 아날로그 컴퓨터에서 왔습니다. 이 단원에서 다루는 내용은 다음과 같습니다.</p>
<ul class="rules">
<li>연산 증폭기 자체와 그 전달 곡선</li>
<li><b>이상적인 연산 증폭기</b>와 해석을 쉽게 해 주는 두 규칙</li>
<li><b>반전</b>, <b>가산</b>, <b>비반전</b>, <b>차동</b> 증폭기</li>
<li>이상적인 모델이 무너지는 곳: <b>포화</b>와 유한한 이득</li>
</ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opWaves', look: {}, scene: 'open',
    fig: "반전 증폭기",
  },
  {
    kicker: '5.1', title: "연산 증폭기", sub: "두 레일 사이의 거대한 이득",
    body: `
      <p class="lede">연산 증폭기에는 <b>반전 입력</b>(−), <b>비반전 입력</b>(+), 출력, 그리고 전원 공급 단자 둘(여기서는 ±${M.VCC} V)이 있습니다. 한계 안에서 출력은 다음과 같습니다.</p>
<div class="eq">${tex(String.raw`v_o = A\,(v_+ - v_-) = A\,v_d`)}</div>
<p>여기서 <b>개루프 이득</b> <i>A</i>는 매우 커서, 범용 연산 증폭기에서는 ${tex.inline(String.raw`2\times10^{5}`)} 정도입니다. 입력 저항도 매우 크고(메가옴에서 테라옴) 출력 저항은 작습니다(수십 옴).</p>
<p>출력은 전원 전압을 넘을 수 없습니다. 그래프는 <i>v<sub>o</sub></i>를 입력 차 <i>v<sub>d</sub></i>(<b>마이크로볼트</b>)에 대해 그린 것입니다. 연산 증폭기는 |<i>v<sub>d</sub></i>| &lt; ${M.VCC}/${tex.inline(String.raw`(2\times10^5)`)} = ${g(M.VD_LIN * 1e6)} µV일 때만 선형입니다. 이 구간을 벗어나면 레일에서 <b>포화</b>합니다(실제 연산 증폭기는 레일에 조금 못 미쳐 멈춥니다).</p>
<p>육십 마이크로볼트는 대부분의 회로에서 잡음보다 작습니다. 혼자 쓰면(<b>개루프</b>) 연산 증폭기는 한 레일에서 다른 레일로 튀어 버리며, 곧 비교기가 됩니다. 그래서 선형 연산 증폭기 회로는 모두 <b>부귀환</b>, 곧 출력에서 − 입력으로 되돌아가는 경로를 써서 <i>v<sub>d</sub></i>를 그 작은 구간에 저절로 붙들어 둡니다.</p>`,
    cam: cam('opamp', 25, { az: 6, dx: -0.2 }), lit: 'oaCurve', look: {}, scene: 'opamp',
    fig: "기호와 전달 곡선",
  },
  {
    kicker: '5.2', title: "이상적인 연산 증폭기", sub: "두 가지 규칙",
    body: `
      <p class="lede"><b>이상적인 연산 증폭기</b>는 극한을 취합니다. 이득은 무한대, 입력 저항은 무한대, 출력 저항은 영입니다. 여기서 두 규칙이 나오며, 이것이 연산 증폭기 해석의 거의 전부입니다.</p>
<ol class="rules">
<li><b>어느 입력으로도 전류가 흐르지 않습니다.</b> <i>i</i><sub>+</sub> = <i>i</i><sub>−</sub> = 0.</li>
<li><b>부귀환이 있으면 두 입력의 전압이 같습니다.</b> <i>v</i><sub>+</sub> = <i>v</i><sub>−</sub>. 출력은 이것이 성립하도록 무엇이든 합니다.(이득이 무한대인데 출력이 유한하려면 <i>v<sub>d</sub></i> = 0이어야 합니다.) 이것이 <b>가상 단락</b>입니다. 두 입력은 같은 전압이지만 둘 사이로 전류는 흐르지 않습니다.</li>
</ol>
<p>그림은 가장 간단한 귀환 회로인 <b>전압 팔로워</b>입니다. 출력이 − 입력에 연결되어 <i>v</i><sub>−</sub> = <i>v<sub>o</sub></i>이고, 전원이 + 입력을 구동하므로 <i>v</i><sub>+</sub> = <i>v<sub>s</sub></i>입니다. 규칙 2에서 <i>v<sub>o</sub></i> = <i>v<sub>s</sub></i>, 곧 이득이 1입니다.</p>
<p>이득 1은 쓸모없게 들리지만, 규칙 1에 따라 팔로워는 전원에서 <b>전류를 끌어 쓰지 않으면서</b> 출력은 부하가 필요로 하는 만큼 공급할 수 있습니다. 이것이 <b>버퍼</b>입니다. 전류를 공급할 수 없는 전원(센서, 분배기)의 전압을 전류가 필요한 부하에, 전원에 부담을 주지 않고 복사합니다.</p>
<p>다음 페이지들의 모든 회로에 쓰는 방법은 이렇습니다. 규칙 2를 적용해 입력 전압을 구하고, − 입력에서 KCL과 함께 규칙 1을 적용하여 <i>v<sub>o</sub></i>를 구합니다.</p>`,
    cam: cam('ideal', 15, { az: -6 }), lit: 'idShort', look: {}, scene: 'ideal',
    fig: "전압 팔로워와 두 규칙",
  },
  {
    kicker: '5.3', title: "반전 증폭기", sub: "v_o = −(R_f/R_s)v_s",
    body: `
      <p class="lede">입력은 <i>R<sub>s</sub></i>를 거쳐 − 입력으로 가고, <i>R<sub>f</sub></i>가 출력을 − 입력으로 되돌리며, + 입력은 접지되어 있습니다.</p>
<p>규칙 2에 따라 <i>v</i><sub>−</sub> = <i>v</i><sub>+</sub> = 0입니다. − 입력은 접지에 연결되지 않았는데도 0 V인 <b>가상 접지</b>(빨강)입니다. 규칙 1에 따라 <i>R<sub>s</sub></i>를 지나는 전류는 모두 <i>R<sub>f</sub></i>로 이어집니다. − 입력에서 KCL은 다음과 같습니다.</p>
<div class="eq">${tex(String.raw`\frac{v_s - 0}{R_s} = \frac{0 - v_o}{R_f} \quad\Rightarrow\quad v_o = -\frac{R_f}{R_s}\,v_s`)}</div>
<p><i>R<sub>s</sub></i> = ${INV.Rs} kΩ, <i>R<sub>f</sub></i> = ${INV.Rf} kΩ이면 이득은 <b>${g(M.G_INV)}</b>입니다. ${M.IN_AMP} V 사인파가 들어가면 ${g(Math.abs(M.G_INV) * M.IN_AMP)} V 사인파가 뒤집혀 나옵니다. 저항 두 개를 고르면 어떤 이득이든 얻을 수 있으며, 이득은 연산 증폭기 자체의 이득(그 값이 충분히 크기만 하면)에 달려 있지 않습니다.</p>
<p><i>R<sub>s</sub></i>의 한쪽 끝이 가상 접지이므로 전원이 보는 <b>입력 저항</b>은 <i>R<sub>s</sub></i> = ${M.R_IN_INV} kΩ입니다. 이것이 반전 증폭기의 약점이며, 전원에 부담을 줍니다. 그러나 출력은 이득이 변하지 않은 채 어떤 부하(연산 증폭기의 전류 한계 안에서)든 구동할 수 있습니다.</p>`,
    cam: cam('inverting', 25, { az: 6, dx: -0.2 }), lit: 'ivGround', look: {}, scene: 'inverting',
    fig: "저항 두 개로 정한 이득 −5",
  },
  {
    kicker: '5.4', title: "가산 증폭기", sub: "가중치를 두고 전압 더하기",
    body: `
      <p class="lede">가상 접지에 입력 저항을 여러 개 연결합니다. 각 입력의 전류 <i>v<sub>k</sub></i>/<i>R<sub>k</sub></i>는 서로 독립적으로 노드에 흘러 들어가고(노드가 0 V로 유지되므로 입력들은 서로 영향을 주지 않습니다), 모두 <i>R<sub>f</sub></i>를 통해 나갑니다.</p>
<div class="eq">${tex(String.raw`v_o = -\left(\frac{R_f}{R_1}v_1 + \frac{R_f}{R_2}v_2 + \frac{R_f}{R_3}v_3\right)`)}</div>
<p>그림은 이를 <b>3비트 디지털-아날로그 변환기</b>로 씁니다. 각 입력은 비트이며 0 V 또는 1 V로, ${SUM.R[0]}, ${SUM.R[1]}, ${SUM.R[2]} kΩ을 거치고 <i>R<sub>f</sub></i> = ${SUM.Rf} kΩ이므로 가중치는 ${M.W.map(w => g(w)).join(', ')}입니다. 이진수처럼 각 비트는 앞 비트의 두 배를 나타냅니다.</p>
<p>코드 ${bits(M.EX4)}(5)의 경우는 다음과 같습니다.</p>
<div class="eq">${tex(String.raw`v_o = -\left(\tfrac{${SUM.Rf}}{${SUM.R[2]}}(1) + \tfrac{${SUM.Rf}}{${SUM.R[1]}}(0) + \tfrac{${SUM.Rf}}{${SUM.R[0]}}(1)\right) = ${g(M.CODES[M.EX4]).replace('−', '-')}\ \text{V}`)}</div>
${rows(['code', ...Array.from({ length: 8 }, (_, n) => bits(n))], [["<i>v<sub>o</sub></i> (V)", ...M.CODES.map(v => g(v))]])}
<p>코드 여덟 개에 출력 여덟 개가 ${g(-M.CODES[1])} V 간격으로 고르게 놓입니다. 실제 변환기는 비트 수가 더 많고(보통 더 정확하게 만들기 쉬운 같은 저항의 사다리 회로를 씁니다) 아이디어는 같습니다. 가중치를 모두 같게 하면 같은 회로가 <b>오디오 믹서</b>입니다.</p>`,
    cam: cam('summing', 25, { az: -6, dx: -0.2 }), lit: 'suSteps', look: {}, scene: 'summing',
    fig: "3비트 변환기",
  },
  {
    kicker: '5.5', title: "비반전 증폭기", sub: "v_o = (1 + R_f/R_s)v_s",
    body: `
      <p class="lede">역할을 바꿉니다. 입력이 + 단자를 직접 구동하고, 귀환 분배기 <i>R<sub>f</sub></i>, <i>R<sub>s</sub></i>가 출력에서 접지로 이어지며 − 입력은 그 가운데에 있습니다.</p>
<p>규칙 2에 따라 <i>v</i><sub>−</sub> = <i>v</i><sub>+</sub> = <i>v<sub>s</sub></i>입니다. 규칙 1에 따라 분배기에는 다른 전류가 흐르지 않으므로 <i>v</i><sub>−</sub>는 분배기의 출력입니다.</p>
<div class="eq">${tex(String.raw`v_s = \frac{R_s}{R_s + R_f}\,v_o \quad\Rightarrow\quad v_o = \left(1 + \frac{R_f}{R_s}\right)v_s`)}</div>
<p><i>R<sub>s</sub></i> = ${NON.Rs} kΩ, <i>R<sub>f</sub></i> = ${NON.Rf} kΩ이면 이득은 <b>${g(M.G_NON)}</b>이고 출력은 입력과 <b>같은 위상</b>입니다. 이득은 적어도 1이며, <i>R<sub>f</sub></i> = 0(또는 <i>R<sub>s</sub></i>를 제거)이면 정확히 1이 되어 5.2의 전압 팔로워가 됩니다.</p>
<p>반전 증폭기에 비해 큰 장점은, 전원이 전류를 끌어 쓰지 않는 + 입력에만 연결되므로 <b>입력 저항이 무한대</b>(실제로는 매우 큼)라는 점입니다. 비반전 증폭기는 약한 전원에 부담을 주지 않고 증폭합니다.</p>
${rows(['', 'inverting', 'non-inverting'], [['gain', "−<i>R<sub>f</sub></i>/<i>R<sub>s</sub></i>", "1 + <i>R<sub>f</sub></i>/<i>R<sub>s</sub></i>"], ['phase', 'inverted', "같은 위상"], ["입력 저항", "<i>R<sub>s</sub></i>", '∞']])}`,
    cam: cam('noninv', 25, { az: 6, dx: -0.2 }), lit: 'niWaves', look: {}, scene: 'noninv',
    fig: "이득 4, 같은 위상",
  },
  {
    kicker: '5.6', title: "차동 증폭기", sub: "v₂ − v₁은 증폭하고 둘이 공유하는 것은 무시",
    body: `
      <p class="lede">단자마다 짝을 맞춘 분배기를 거쳐 입력을 하나씩 넣으면 연산 증폭기가 그 차이를 증폭합니다. − 쪽에 <i>R</i><sub>1</sub>, 그 귀환에 <i>R</i><sub>2</sub>, + 쪽 분배기에 <i>R</i><sub>3</sub>, <i>R</i><sub>4</sub>가 있을 때 중첩의 원리를 쓰면 다음과 같습니다.</p>
<div class="eq">${tex(String.raw`v_o = \frac{R_4}{R_3 + R_4}\cdot\frac{R_1 + R_2}{R_1}\,v_2 - \frac{R_2}{R_1}\,v_1 \;\xrightarrow{\;R_2/R_1 = R_4/R_3\;}\; \frac{R_2}{R_1}(v_2 - v_1)`)}</div>
<p><i>R</i><sub>1</sub> = <i>R</i><sub>3</sub> = ${DIF.R1} kΩ, <i>R</i><sub>2</sub> = <i>R</i><sub>4</sub> = ${DIF.R2} kΩ이면 이득은 ${DIF.R2 / DIF.R1}입니다. 입력이 ${DIF.v1} V와 ${DIF.v2} V이면 ${DIF.R2 / DIF.R1}(${DIF.v2} − ${DIF.v1}) = <b>${g(M.DIF_OUT)} V</b>가 나옵니다.</p>
<p>입력들이 공통으로 가진 <b>공통 모드</b> 전압은 걸러집니다. 두 입력에 ${g(5)} V를 걸면 출력은 ${g(M.DIF_CM)} V입니다. 그림에서 파란 두 입력은 함께 오르내리고 작은 차이만 진동합니다. 빨간 출력은 차이만 따라갑니다.</p>
<p>이렇게 해서 센서의 작은 신호를 두 도선에 함께 실리는 잡음 속에서 뽑아냅니다. 심전도나 스트레인 게이지 브리지가 그 예입니다. 걸러내는 정도는 저항비가 맞는지에 달려 있으며, 집적된 <b>계측 증폭기</b>는 짝을 맞춘 저항과 각 입력의 버퍼를 한 패키지에 담았습니다.</p>`,
    cam: cam('difference', 25, { az: -6, dx: -0.2 }), lit: 'dfWaves', look: {}, scene: 'difference',
    fig: "차동 증폭기",
  },
  {
    kicker: '5.7', title: "포화와 유한한 이득", sub: "이상적인 모델이 끝나는 곳",
    body: `
      <p class="lede">이상적인 규칙은 출력이 레일 사이에 있는 동안에만 성립합니다. 이득이 ${g(M.G_INV)}인 증폭기에 ±${M.VCC} V보다 큰 출력을 요구하면 내놓지 못하고 출력이 레일에서 평평해지며 <b>잘립니다</b>.</p>
<p>입력 진폭이 ${M.VCC}/${g(Math.abs(M.G_INV))} = <b>${g(M.CLIP_AT)} V</b>에 이르면 잘리기 시작합니다. 그림에서 입력은 그 값을 넘어 커졌다가 되돌아옵니다. 회색 곡선은 이득이 요구하는 값이고 빨간 곡선은 연산 증폭기가 내놓는 값입니다. 잘린 사인파는 고조파가 풍부한데, 이것이 과구동된 기타 앰프의 거친 소리입니다.</p>
<p>이상적인 모델은 이득이 무한대라는 가정도 합니다. 개루프 이득 <i>A</i>가 유한하면 − 입력에서(이제 정확히 0 V가 아닙니다) KCL은 다음과 같습니다.</p>
<div class="eq">${tex(String.raw`\frac{v_o}{v_s} = \frac{-R_f/R_s}{1 + (1 + R_f/R_s)/A}`)}</div>
${rows(["<i>A</i>", ...M.AS7.map(a => a >= 1e4 ? `${a / 1e4 >= 10 ? '2 × 10⁵' : '10⁴'}` : String(a))], [['gain', ...M.AS7.map(a => g(M.gFinite(a), 4))]])}
<p>전형적인 <i>A</i>에서 오차는 십만분의 몇 정도로, 저항의 허용 오차보다 작습니다. 이것이 부귀환의 거래입니다. 연산 증폭기의 거대하지만 부정확한 이득을 포기하고, 정밀한 수동 소자로 정한 더 작은 이득을 얻습니다. 다른 한계(출력 전류, 슬루율, 높은 주파수에서 떨어지는 이득)는 전자공학 과목에서 다룹니다.</p>`,
    cam: cam('saturation', 17, { az: 5 }), lit: 'saOut', look: {}, scene: 'saturation',
    fig: "레일에서 잘린 출력",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opAmp: { text: "저항 두 개가 달린 연산 증폭기: R_s는 입력에서, R_f는 출력에서 − 입력으로 돌아옴.", facts: () => [['gain', `${g(M.G_INV)}`]] },
  opWaves: { text: "파랑: 입력. 빨강: 출력, 다섯 배로 커지고 반전됨.", facts: () => [['in', `최댓값 ${M.IN_AMP} V`], ['out', `최댓값 ${g(Math.abs(M.G_INV) * M.IN_AMP)} V`]] },
  oaSymbol: { text: "연산 증폭기 기호. 전원 공급은 도면에서 흔히 생략되지만 출력의 한계를 정합니다.", facts: () => [['rails', `±${M.VCC} V`], ['A', '2 × 10⁵']] },
  oaCurve: { text: "v_d에 대한 v_o. 마이크로볼트 구간에서만 선형이고 그 밖에서는 레일에서 평평합니다.", facts: s => { const v = M.vd1(s.c); return [['v_d', `${r(v * 1e6, 1)} µV`], ['v_o', `${r(M.vOut(v))} V`]]; } },
  idFollower: { text: "출력을 − 입력에 되돌려 연결: 부귀환, 이득 1.", facts: () => [['v_o', 'v_s']] },
  idCurrent: { text: "규칙 1: 입력은 전류를 끌어 쓰지 않습니다.", facts: () => [['i₊', '0'], ['i₋', '0']] },
  idShort: { text: "규칙 2: 부귀환이 있으면 두 입력이 같은 전압입니다.", facts: () => [["v₊ − v₋", '0']] },
  ivCircuit: { text: "반전 증폭기.", facts: () => [['R_s', `${INV.Rs} kΩ`], ['R_f', `${INV.Rf} kΩ`], ['gain', `${g(M.G_INV)}`]] },
  ivGround: { text: "− 입력: 접지에 연결되지 않았지만 귀환 때문에 0 V로 유지됩니다.", facts: () => [['v₋', "0 V"], ["입력 저항", `${M.R_IN_INV} kΩ`]] },
  ivWaves: { text: "시간에 대한 입력과 출력.", facts: s => { const t = s.c; return [['v_s', `${r(M.vsT(t))} V`], ['v_o', `${r(M.G_INV * M.vsT(t))} V`]]; } },
  suCircuit: { text: "가중치가 다른 입력 셋이 하나의 가상 접지로 들어갑니다.", facts: () => [['weights', M.W.map(w => g(w)).join(', ')]] },
  suBits: { text: "000에서 111까지 세는 비트. 채워진 점은 1 V입니다.", facts: s => [['code', bits(M.code(s.c))]] },
  suSteps: { text: "코드마다의 출력: 같은 간격의 계단.", facts: s => { const n = M.code(s.c); return [['code', bits(n)], ['v_o', `${g(M.CODES[n])} V`]]; } },
  niCircuit: { text: "비반전 증폭기.", facts: () => [['R_s', `${NON.Rs} kΩ`], ['R_f', `${NON.Rf} kΩ`], ['gain', `${g(M.G_NON)}`]] },
  niWaves: { text: "같은 위상, 네 배로 커짐.", facts: s => { const v = M.NON_IN * M.vsT(s.c); return [['v_s', `${r(v)} V`], ['v_o', `${r(M.G_NON * v)} V`]]; } },
  dfCircuit: { text: "저항비를 맞춘 차동 증폭기.", facts: () => [['gain', `${DIF.R2 / DIF.R1}`], ["공통 모드 출력", `${g(M.DIF_CM)} V`]] },
  dfWaves: { text: "함께 떠도는 두 입력(파랑)과 그 차이만 따라가는 출력(빨강).", facts: s => { const d = M.dd6(s.c); return [["v₂ − v₁", `${r(d, 3)} V`], ['v_o', `${r(DIF.R2 / DIF.R1 * d)} V`]]; } },
  saRails: { text: "출력은 공급 전압을 넘을 수 없습니다.", facts: () => [['rails', `±${M.VCC} V`]] },
  saIdeal: { text: "이득 곱하기 입력: 이상적인 모델의 예측.", facts: s => [["입력 최댓값", `${r(M.amp7(s.c))} V`], ["요구된 값", `${r(Math.abs(M.G_INV) * M.amp7(s.c))} V`]] },
  saOut: { text: "실제 출력: 입력이 2.4 V를 넘으면 잘립니다.", facts: s => { const a = M.amp7(s.c); return [["입력 최댓값", `${r(a)} V`], ['clipping', a > M.CLIP_AT ? 'yes' : 'no']]; } },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const eV = (x, n = 2) => `${f(x, n)} eV`;

export const PAGES = [
  {
    kicker: "1장", title: "양자 개념", sub: "덩어리진 에너지, 파동으로서의 입자",
    body: `      <p class="lede">전자를 이중 슬릿에 한 번에 하나씩 쏜다. 전자는 입자답게 하나하나 한 점에 도달한다. 그러나 수천 개가 쌓이고 나면 점들은 줄무늬를 이룬다. 두 슬릿을 동시에 지나간 파동의 간섭무늬이다.</p>
      <p>일상의 어떤 그림도 이에 들어맞지 않는다. 고전 물리학은 세계를 위치를 가진 입자와, 퍼지고 간섭하는 파동으로 나누었다. 1900년부터 1927년 사이의 일련의 실험은 빛과 물질이 둘 다이면서 어느 쪽도 아님을 보였다. 파동처럼 진행하고 입자처럼 검출된다.</p>
      <p>이 장은 그 흐름을 따라간다. 플랑크의 에너지 덩어리, 아인슈타인의 광자, 드브로이의 물질파, 확률이 아니라 <i>진폭</i>을 더하게 만드는 이중 슬릿, 그리고 입자를 파동으로 기술할 때 따라오는 불확정성 원리이다.</p>`,
    cam: { target: [ST.slits - 0.6, -0.4, 0], az: 6, el: 6, dist: 32 }, lit: 'pattern', look: {}, scene: 'slits',
    fig: "전자를 하나씩 쏘면 줄무늬가 쌓인다",
  },
  {
    kicker: '1.1', title: "플랑크의 양자", sub: "흑체 복사 스펙트럼과 E = nhf",
    body: `      <p class="lede">뜨거운 물체는 온도에만 의존하는 스펙트럼으로 빛난다. 1900년경 고전 물리학은 그 곡선을 만들어 내지 못했다.</p>
      <p>뜨거운 공동 속의 복사를 정상파, 곧 모드로 다루자. 단위 파장당 모드의 수는 1/λ<sup>4</sup>으로 커지고, 고전 통계는 각 모드에 평균 에너지 <i>kT</i>를 준다. 이를 합치면 <b>레일리–진스 법칙</b>이 되는데, 긴 파장에서는 맞지만 짧은 파장에서는 무한대로 발산한다. “자외선 파탄”이다(그림의 파랑).</p>
      <p>1900년 막스 플랑크는 진동수 <i>f</i>의 모드가 에너지를 정수 덩어리로만 가질 수 있다고 가정하여 맞는 곡선(빨강)을 찾아냈다.</p>
      <div class="eq">${tex(String.raw`E_n = nhf, \quad n = 0, 1, 2, \dots`)}</div>
      <p>각 <i>n</i>에 볼츠만 인자 <i>e</i><sup>−<i>E</i><sub><i>n</i></sub>/<i>kT</i></sup>를 곱해 가중하면 모드의 평균 에너지는 다음과 같다.</p>
      <div class="eq">${tex(String.raw`\langle E\rangle = \frac{hf}{e^{hf/kT} - 1}`)}</div>
      <p><i>f</i>가 낮으면 덩어리가 <i>kT</i>에 비해 작아서 ⟨<i>E</i>⟩ → <i>kT</i>, 곧 고전적인 답이 된다. <i>f</i>가 높으면 덩어리 하나의 값이 열이 보통 줄 수 있는 것보다 커서, 모드는 거의 비어 있고 곡선은 아래로 꺾인다.</p>
      <p><b>예제.</b> 태양 표면은 약 ${M.SUN.T} K이다. ${M.SUN.lam} nm의 모드를 보자.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}hf &= \frac{hc}{\lambda} = \frac{${M.HC.toFixed(1)}}{${M.SUN.lam}} = ${M.SUN_HF.toFixed(2)}\ \text{eV}, \quad kT = ${M.SUN_KT.toFixed(3)}\ \text{eV} \\ \langle E\rangle &= \frac{${M.SUN_HF.toFixed(2)}}{e^{${M.SUN_X.toFixed(2)}} - 1} = ${M.SUN_AVG.toFixed(4)}\ \text{eV}\end{aligned}`)}</div>
      <p>고전 물리학은 그 모드에 ${M.SUN_KT.toFixed(2)} eV를 주는데, 약 ${f(M.SUN_RATIO, 0)}배나 많다. 봉우리는 λ<sub>max</sub> = <i>b</i>/<i>T</i> = ${f(M.SUN_PEAK, 0)} nm(빈의 법칙, <i>b</i> = ${sci(M.WIEN, 3)} m·K)에 있으며, 가시광선 영역의 한가운데이다.</p>
      <p><i>h</i> = ${sci(M.H, 4)} J·s는 <b>플랑크 상수</b>이다. 2019년부터 정의에 의해 정확한 값이며, 킬로그램이 이제 이 값으로 정의된다.</p>`,
    cam: { target: [ST.bb, -0.1, 0], az: 0, el: 4, dist: 29 }, lit: 'rj', look: {}, scene: 'bb',
    fig: "플랑크의 곡선과 고전적인 곡선",
  },
  {
    kicker: '1.2', title: "광자", sub: "빛은 한 번에 양자 하나씩 흡수된다",
    body: `      <p class="lede">1905년 아인슈타인은 플랑크보다 더 나아갔다. 빛 자체가 양자, 나중에 <b>광자</b>라 불리게 된 덩어리로 이루어져 있고, 각각의 에너지는 다음과 같다.</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}, \qquad p = \frac{h}{\lambda}`)}</div>
      <p><b>광전 효과</b>가 이를 보여 준다. 빛은 아무리 밝아도 문턱 진동수 이상에서만 금속에서 전자를 떼어 낸다. 문턱 이상에서 가장 빠른 전자의 에너지는 밝기가 아니라 진동수에 따라 커진다. 광자 하나가 자신의 에너지 전부를 전자 하나에 주고, 전자가 탈출하려면 <b>일함수</b> φ가 필요하다.</p>
      <div class="eq">${tex(String.raw`K_\text{max} = hf - \phi`)}</div>
      <p><b>예제.</b> 일함수 φ = ${eV(M.PE.phi)}인 금속에 ${M.PE.lam} nm의 빛을 쪼이면 <i>hf</i> = ${M.HC.toFixed(1)}/${M.PE.lam} = ${eV(M.PE_E)}이므로 <i>K</i><sub>max</sub> = ${eV(M.PE_K)}이고, 가장 빠른 전자는 ${sci(M.PE_V)} m/s로 나간다. 문턱 진동수는 <i>f</i><sub>0</sub> = φ/<i>h</i> = ${sci(M.PE_F0)} Hz, 파장으로는 λ = ${f(M.PE_LAM0, 0)} nm이다. 밀리컨의 측정(1916)은 모든 금속에서 직선의 기울기가 <i>h</i>임을 확인했다.</p>
      <p>광자는 운동량도 가진다. 콤프턴(1923)은 X선을 전자에 산란시켜, 산란된 파장이 다음만큼 길어짐을 발견했다.</p>
      <div class="eq">${tex(String.raw`\Delta\lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad \frac{h}{m_e c} = ${M.COMPTON.toFixed(3)}\ \text{pm}`)}</div>
      <p>이는 광자가 <i>p</i> = <i>h</i>/λ를 가질 때 당구공 충돌에서 정확히 나오는 값이다. θ = ${M.CO.th}°에서 이동량은 ${M.CO_SHIFT.toFixed(2)} pm이다. 0.07 nm의 X선에서는 크지만, 500 nm의 빛에서는 보이지 않는다.</p>`,
    cam: { target: [ST.photo - 0.3, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'kgraph', look: {}, scene: 'photo',
    fig: "한계 진동수보다 낮으면 전자가 나오지 않는다",
  },
  {
    kicker: '1.3', title: "물질파", sub: "전자에도 λ = h/p",
    body: `      <p class="lede">1924년 루이 드브로이는 반대를 제안했다. 빛의 파동이 운동량 <i>p</i> = <i>h</i>/λ를 가진다면, 운동량이 <i>p</i>인 입자는 다음의 파장을 가진다.</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>정지 상태에서 전압 <i>V</i>로 가속된 전자는 <i>p</i> = √(2<i>m</i><sub>e</sub><i>eV</i>)이므로 λ = <i>h</i>/√(2<i>m</i><sub>e</sub><i>eV</i>) ≈ 1.226/√<i>V</i> nm이다(<i>V</i>는 볼트 단위).</p>
      <p>1927년 벨 연구소의 클린턴 데이비슨과 레스터 거머는 ${M.DG.V} eV의 전자를 니켈 결정에 쏘고 각 각도에서 개수를 셌다. 개수는 ${M.DG.th}°에서 최대였다. 니켈 원자의 표면 열 간격은 ${M.DG.d} nm이고, 간격 <i>d</i>인 격자는 <i>d</i> sin θ = λ인 곳에 첫 봉우리를 보낸다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{1.226}{\sqrt{${M.DG.V}}} = ${M.DG_LAM.toFixed(3)}\ \text{nm} \\ d\sin\theta &= ${M.DG.d}\sin ${M.DG.th}^\circ \\ &= ${M.DG_BRAGG.toFixed(3)}\ \text{nm}\end{aligned}`)}</div>
      <p>둘은 ${f(100 * M.DG_ERR, 1)}% 안에서 일치한다. 같은 해 G. P. 톰슨은 얇은 금속 막에 전자를 통과시켜 회절 고리를 보았다. 데이비슨과 톰슨은 1937년 노벨상을 공동 수상했다.</p>
      <p>왜 일상에서는 보이지 않을까? 속력 ${M.BALL.v} m/s인 ${M.BALL.m} kg 야구공의 λ = ${sci(M.BALL_LAM)} m로, 양성자보다 약 10<sup>19</sup>배 작다. 파동 효과는 λ가 주변의 크기와 견줄 만할 때만 중요하다. 원자 속의 전자에게는 그것이 전부이다.</p>`,
    cam: { target: [ST.dg - 1.0, 0.6, 0], az: 0, el: 6, dist: 30 }, lit: 'polar', look: {}, scene: 'dg',
    fig: "전자가 결정에서 회절한다",
  },
  {
    kicker: '1.4', title: "이중 슬릿, 전자 하나", sub: "진폭을 더한 뒤 제곱한다",
    body: `      <p class="lede">전자를 장치 안에 하나만 있을 만큼 천천히 이중 슬릿에 보낸다. 각각은 한 점에 도달한다. 그런데도 점들은 밝고 어두운 무늬를 만든다. 1961년 클라우스 예니손이 처음으로 실제 슬릿에 전자를 통과시켜 이를 해냈고, 1989년 도노무라 아키라가 이끄는 히타치 연구진은 전자 하나씩 무늬가 쌓이는 모습을 기록했다.</p>
      <p>각 전자가 한 슬릿 또는 다른 슬릿 중 하나만 지났다면, 무늬는 슬릿 하나씩의 무늬의 합 |ψ<sub>1</sub>|<sup>2</sup> + |ψ<sub>2</sub>|<sup>2</sup>이 되어 어두운 무늬가 없을 것이다(파랑). 대신 양자역학은 각 경로에 복소수인 <b>진폭</b>을 주고, 진폭을 더한 다음에야 제곱한다.</p>
      <div class="eq">${tex(String.raw`P = |\psi_1 + \psi_2|^2 = |\psi_1|^2 + |\psi_2|^2 + 2\,\text{Re}(\psi_1^*\psi_2)`)}</div>
      <p>마지막 항이 간섭이다. 두 진폭이 어긋나게 도착하는 곳에서는 다른 항들을 상쇄하여 전자가 한 번도 도달하지 않는다.</p>
      <p><b>예제.</b> ${M.SL.V} eV의 전자는 λ = 1.226/√${M.SL.V} = ${M.SL_LAM.toFixed(4)} nm이다. 슬릿 간격이 ${f(M.SL.d * 1e6, 1)} μm이고 스크린이 ${f(M.SL.D, 1)} m 떨어져 있으면 밝은 무늬의 간격은 다음과 같다.</p>
      <div class="eq">${tex(String.raw`\Delta y = \frac{\lambda D}{d} = \frac{(${ts(M.SL_LAM * 1e-9, 3)})(${M.SL.D.toFixed(1)})}{${ts(M.SL.d, 1)}} = ${M.SL_DY.toFixed(1)}\ \mu\text{m}`)}</div>
      <p>슬릿에 검출기를 두어 각 전자가 어느 쪽으로 갔는지 알아내면 무늬가 사라진다. 무늬는 |ψ<sub>1</sub>|<sup>2</sup> + |ψ<sub>2</sub>|<sup>2</sup>이 된다. 경로를 알면 합에서 진폭 하나가 사라진다.</p>`,
    cam: { target: [ST.slits - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'pattern', look: {}, scene: 'slits',
    fig: "진폭은 더해지지만 확률은 아니다",
  },
  {
    kicker: '1.5', title: "불확정성 원리", sub: "좁은 파속에는 많은 파장이 필요하다",
    body: `      <p class="lede">파수 <i>k</i>인 단일한 파동은 정확한 운동량 <i>p</i> = ħ<i>k</i>(ħ = <i>h</i>/2π)를 가지며 온 공간에 퍼져 있다. 어딘가에 있는 입자를 만들려면 서로 다른 <i>k</i>의 파동을 더한다. 파동들은 한 영역에서 보강되고 다른 곳에서는 상쇄되어 <b>파속</b>을 이룬다.</p>
      <p>파속이 좁을수록 필요한 <i>k</i>의 범위는 넓어진다(그림은 파속을 좁혔다 풀었다 한다). 가우스 파속에서 두 퍼짐(표준편차)의 곱은 정확히 ½이다. σ<sub><i>x</i></sub>σ<sub><i>k</i></sub> = ½. 다른 모양은 모두 이보다 크다. <i>p</i> = ħ<i>k</i>이므로 이것이 하이젠베르크의 <b>불확정성 원리</b>이다(1927년. 같은 해 케너드가 바로 이 형태를 증명했다).</p>
      <div class="eq">${tex(String.raw`\sigma_x\,\sigma_p \ge \frac{\hbar}{2}, \qquad \hbar = ${ts(M.HBAR, 4)}\ \text{J}\cdot\text{s}`)}</div>
      <p>이것은 측정 기구의 한계가 아니다. 위치와 운동량이 모두 확정된 입자는 존재하지 않는다. 파동이 파장 하나를 가지면서 한곳에 있을 수 없는 것과 같다.</p>
      <p><b>예제.</b> 원자 크기 정도인 σ<sub><i>x</i></sub> = ${M.UN.dx} nm 안에 갇힌 전자를 보자.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sigma_p &\ge \frac{\hbar}{2\sigma_x} = ${ts(M.UN_DP)}\ \text{kg}\cdot\text{m/s} \\ \sigma_v &= \frac{\sigma_p}{m_e} \ge ${ts(M.UN_DV)}\ \text{m/s} \\ \frac{\sigma_p^2}{2m_e} &\ge ${M.UN_KE.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>가두기만 해도 운동 에너지가 약 1 전자볼트가 든다. 화학의 규모이다. 이것이 전자가 핵으로 떨어질 수 없는 이유이다. 더 가까이 압축하면 퍼텐셜 에너지가 낮아지는 것보다 운동 에너지가 더 빨리 커진다.</p>`,
    cam: { target: [ST.packet, -0.6, 0], az: 0, el: 4, dist: 29 }, lit: 'widths', look: {}, scene: 'packet',
    fig: "x에서는 좁고, k에서는 넓다",
  },
];

const nm = x => `${f(x, 0)} nm`;
export const PLATES = {
  source: { text: `전자총: ${M.SL.V} V로 가속된 전자를, 하나만 가는 중일 만큼 천천히 보낸다.`, facts: () => [["λ = h/p", `${M.SL_LAM.toFixed(4)} nm`]] },
  slits: { text: "이중 슬릿. 각 슬릿은 전자에게 스크린으로 가는 경로 하나를 주고, 각 경로에는 자신의 진폭이 있다.", facts: () => [["간격 d", `${f(M.SL.d * 1e6, 1)} μm`], ["무늬 간격", `${M.SL.D.toFixed(1)} m에서 ${M.SL_DY.toFixed(1)} μm`]] },
  screen: { text: "정면에서 본 스크린. 전자는 한 점에 도달하며, 어디에 도달하는지는 확률 |ψ₁ + ψ₂|²에 따라 무작위이다.", facts: s => [["지금까지의 전자", `${M.dualN(s.c)}`]] },
  pattern: { text: "빨강: |ψ₁ + ψ₂|², 전자가 쌓아 가는 무늬로, 진폭이 상쇄되는 곳에 어두운 무늬가 있다. 파랑: |ψ₁|² + |ψ₂|², 입자가 한 슬릿 또는 다른 슬릿으로 지났다면 나올 무늬.", facts: () => [["간섭항", "2 Re(ψ₁*ψ₂)"]] },
  band: { text: "400에서 700 nm의 가시광선 영역. 약 4000 K 아래에서는 흑체 빛의 대부분이 적외선이다.", facts: () => [] },
  planck: { text: "플랑크의 법칙: 각 모드는 양자 hf의 정수배를 가진다. 높은 진동수의 모드는 열이 줄 수 있는 것보다 비싸서 곡선이 아래로 꺾인다. 회색: 4000 K에서의 같은 곡선.", facts: s => [['T', `${M.bbT(s.c).toFixed(0)} K`], ["λmax = b/T", nm(M.WIEN / M.bbT(s.c) * 1e9)]] },
  rj: { text: "레일리–진스 법칙: 모든 모드가 kT를 얻고 모드의 수는 1/λ⁴으로 늘어나므로, 짧은 파장에서 무한한 출력을 예측한다.", facts: () => [["모드당 평균", 'kT'], ["500 nm, 5800 K에서", `${M.SUN_RATIO.toFixed(0)} × 플랑크 값`]] },
  peak: { text: "봉우리, λmax = b/T: 온도가 오르면 짧은 파장으로 이동한다.", facts: s => [['λmax', nm(M.WIEN / M.bbT(s.c) * 1e9)]] },
  metal: { text: `일함수 φ = ${M.PE.phi.toFixed(2)} eV인 깨끗한 금속: 전자 하나를 떼어 내는 데 필요한 최소 에너지.`, facts: () => [["한계 f₀", `${sci(M.PE_F0)} Hz`], ["가장 긴 λ", nm(M.PE_LAM0)]] },
  light: { text: "광자로 도착하는 빛, 각 광자의 에너지는 hf. 더 밝은 빛은 더 큰 광자가 아니라 더 많은 광자를 가져온다.", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['hf', eV(M.H_EV * M.peF(s.c))]] },
  pelec: { text: "광자 하나에 전자 하나가 떨어져 나오며, 운동 에너지는 최대 hf − φ. 문턱 아래에서는 하나도 없다.", facts: s => { const k = M.kmax(M.peF(s.c)); return [['K_max', k > 0 ? eV(k) : "튀어나온 전자 없음"]]; } },
  kgraph: { text: "진동수에 대한 K_max: 기울기가 h인 직선으로, 모든 금속에서 같다. f₀에서 축과 만나고, 연장하면 K축과 −φ에서 만난다.", facts: () => [["기울기 h", `${sci(M.H_EV, 3)} eV·s`], ['f₀', `${sci(M.PE_F0)} Hz`]] },
  crystal: { text: `니켈 결정. 원자의 표면 열은 ${M.DG.d} nm 간격으로, 그 정도의 파장을 가진 파동에 대해 격자로 작용한다.`, facts: () => [["열 간격 d", `${M.DG.d} nm`]] },
  beam: { text: `${M.DG.V} V로 가속된 전자가 결정에 정면으로 부딪친다.`, facts: () => [["λ = h/√(2meV)", `${M.DG_LAM.toFixed(3)} nm`]] },
  polar: { text: "각 각도로 나오는 전자의 수(도식, 충돌 지점에서의 거리가 개수이다). 이웃한 열에서 온 파동이 위상이 맞게 도착하는 50°에서 봉우리.", facts: () => [["최고점", `${M.DG.th}°`], ["d sin θ", `${M.DG_BRAGG.toFixed(3)} nm`], ["드브로이 λ", `${M.DG_LAM.toFixed(3)} nm`]] },
  detector: { text: "산란된 전자를 세기 위해 각도마다 옮겨 가는 검출기.", facts: s => [['angle', `${M.dgTh(s.c).toFixed(0)}°`]] },
  psi: { text: "파속: 포락선 |ψ|(회색) 안의 ψ의 실수부(빨강). 아래 파동들의 합이다.", facts: s => [['σx', M.pkS(s.c).toFixed(2)]] },
  phik: { text: "파속을 이루는 파동들, 파동 하나에 막대 하나: 파수 k = p/ħ에 대한 진폭.", facts: s => [["중심 k₀", `${M.PK.k0}`], ['σk', M.pkSk(M.pkS(s.c)).toFixed(2)]] },
  widths: { text: "파속의 위치 퍼짐과 파수 퍼짐. 하나를 좁히면 다른 하나가 넓어진다. 곱은 ½로 유지된다.", facts: s => [['σx', M.pkS(s.c).toFixed(2)], ['σk', M.pkSk(M.pkS(s.c)).toFixed(2)], ['σx·σk', (M.pkS(s.c) * M.pkSk(M.pkS(s.c))).toFixed(2)]] },
};

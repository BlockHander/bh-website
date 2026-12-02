// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const OSC_CAM = { target: [ST.osc + 0.6, -0.2, 0], az: 0, el: 4, dist: 29 };
const S = M.FIN.states;

export const PAGES = [
  {
    kicker: "3장", title: "속박 상태", sub: "퍼텐셜 우물, 에너지 준위, 조화 진동자",
    body: `      <p class="lede">입자를 벽이나 용수철, 인력으로 한 영역에 붙들어 두면 에너지는 더 이상 아무 값이나 가질 수 없다. 들어맞는 정상파만 있고, 각각 자신의 에너지를 가진다. 양자역학의 “양자”가 여기서 나온다.</p>
      <p>그림은 가장 단순한 경우를 보여 준다. 뚫을 수 없는 두 벽 사이에 갇힌 입자이다. 허용된 에너지는 1, 4, 9, 16…으로 커지고, 허용된 상태는 앞의 것보다 마루가 하나 더 많은 정상파이다.</p>
      <p>이 장에서는 세 퍼텐셜, 곧 무한 사각 우물, 유한 우물, 조화 진동자에 대해 시간 독립 슈뢰딩거 방정식 <i>Ĥ</i>ψ = <i>E</i>ψ를 풀고, 임의의 상태가 이 에너지 상태들로 어떻게 만들어지는지 보인다.</p>`,
    cam: { target: [ST.well - 0.4, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'wstates', look: {}, scene: 'well',
    fig: "상자 속의 입자: n²에 비례하는 준위",
  },
  {
    kicker: '3.1', title: "무한 사각 우물", sub: "Eₙ = n²π²ħ²/2mL²",
    body: `      <p class="lede">0 &lt; <i>x</i> &lt; <i>L</i>에서 <i>V</i> = 0, 바깥에서 <i>V</i> = ∞라고 하자. 입자는 벽 속에 있을 수 없으므로 거기서 ψ = 0이고, ψ가 연속이므로 ψ(0) = ψ(<i>L</i>) = 0이다. 안에서 방정식은 −(ħ<sup>2</sup>/2<i>m</i>)ψ″ = <i>E</i>ψ이며, 해는 sin <i>kx</i>이고 <i>E</i> = ħ<sup>2</sup><i>k</i><sup>2</sup>/2<i>m</i>이다.</p>
      <p><i>x</i> = <i>L</i>에서 0이 되려면 <i>kL</i> = <i>n</i>π이어야 한다. 상자를 가로질러 반파장의 정수배가 들어맞는 것이다. 그러므로</p>
      <div class="eq">${tex(String.raw`\psi_n(x) = \sqrt{\frac{2}{L}}\sin\frac{n\pi x}{L}, \qquad E_n = \frac{n^2\pi^2\hbar^2}{2mL^2}, \quad n = 1, 2, 3, \dots`)}</div>
      <p><i>n</i> = 0은 없다. ψ가 모든 곳에서 0이 되기 때문이다. 가장 낮은 에너지는 0이 아니며, 갇힌 입자에 대해 불확정성 원리가 요구하는 바와 같다.</p>
      <p><b>예제.</b> 폭 ${M.L} nm의 상자 속 전자:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E_1 &= \frac{\pi^2(\hbar c)^2}{2m_ec^2L^2} = \frac{\pi^2(197.3\ \text{eV}\cdot\text{nm})^2}{2(511\,000\ \text{eV})(1\ \text{nm})^2} \\ &= ${M.E[0].toFixed(3)}\ \text{eV}\end{aligned}`)}</div>
      <p>그러므로 <i>E</i><sub>2</sub> = ${M.E[1].toFixed(3)} eV, <i>E</i><sub>3</sub> = ${M.E[2].toFixed(3)} eV이다. 2에서 1로 떨어지면 ${(M.E[1] - M.E[0]).toFixed(3)} eV를 내놓으며, 이는 ${f(M.LAM21, 0)} nm의 적외선 광자이다. 상자를 절반으로 줄이면 모든 준위가 4배로 오른다. 양자점이 작을수록 더 푸르게 빛나는 이유이다.</p>
      <p>핵 크기의 상자 ${M.NUC.L} fm에 갇힌 양성자는 <i>E</i><sub>1</sub> = ${M.NUC_E1.toFixed(1)} MeV이다. 더 무거운 질량과 훨씬 작은 상자 때문에 규모가 eV에서 MeV, 곧 핵물리의 에너지로 옮겨 간다.</p>`,
    cam: { target: [ST.well - 0.4, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'wlevels', look: {}, scene: 'well',
    fig: "E₁의 1, 4, 9, 16배인 준위",
  },
  {
    kicker: '3.2', title: "중첩과 완전성", sub: "모든 상태는 φₙ의 합이다",
    body: `      <p class="lede">우물의 상태들은 <b>정규직교</b>, 곧 ∫ψ<sub><i>m</i></sub>ψ<sub><i>n</i></sub> <i>dx</i> = δ<sub><i>mn</i></sub>(<i>m</i> = <i>n</i>이면 1, 아니면 0)이고 <b>완전</b>하다. 상자 안의 허용된 모든 함수는 이들의 합(푸리에 사인 급수)이다.</p>
      <div class="eq">${tex(String.raw`\Psi(x,0) = \sum_n c_n\psi_n(x), \qquad c_n = \int \psi_n(x)\,\Psi(x,0)\,dx`)}</div>
      <p>각 항은 자신의 위상 <i>e</i><sup>−<i>iE<sub>n</sub>t</i>/ħ</sup>로 변하며, 이것이 임의의 초기 상태에 대해 방정식을 푸는 방법이다. 계수에도 의미가 있다. 에너지를 측정하면 확률 |<i>c</i><sub><i>n</i></sub>|<sup>2</sup>로 <i>E</i><sub><i>n</i></sub>이 나오므로</p>
      <div class="eq">${tex(String.raw`\sum_n |c_n|^2 = 1, \qquad \langle H\rangle = \sum_n |c_n|^2 E_n`)}</div>
      <p>그림은 상자의 왼쪽 절반에 고르게 퍼진 입자를 항 하나씩 쌓아 올린다. 계수 |<i>c</i><sub><i>n</i></sub>|<sup>2</sup>(파랑)은 각 에너지의 확률이며, 합은 1에 가까워진다.</p>
      <p><b>예제.</b> Ψ = √(30/<i>L</i><sup>5</sup>) <i>x</i>(<i>L</i> − <i>x</i>)는 홀수 <i>n</i>에서 <i>c</i><sub><i>n</i></sub> = 8√15/(<i>n</i>π)<sup>3</sup>이고 짝수 <i>n</i>에서 0이다(상태가 가운데에 대해 대칭이므로 반대칭 상태는 없다). 그러면</p>
      <div class="eq">${tex(String.raw`|c_1|^2 = \frac{960}{\pi^6} = ${M.PAR_C1SQ.toFixed(4)}, \qquad \langle H\rangle = \frac{5\hbar^2}{mL^2} = ${M.PAR_H.toFixed(4)}\,E_1`)}</div>
      <p>포물선은 바닥 상태와 거의 똑같으며, 평균 에너지는 <i>E</i><sub>1</sub>보다 약간 위에 있다. 그 아래로는 결코 내려갈 수 없다. 어떤 상태도 ⟨<i>H</i>⟩가 가장 낮은 준위보다 작지 않으며, 이것이 변분법의 바탕이 되는 생각이다.</p>`,
    cam: { target: [ST.expand, -1.6, 0], az: 0, el: 4, dist: 28 }, lit: 'sum', look: {}, scene: 'expand',
    fig: "φₙ으로 상태를 쌓기",
  },
  {
    kicker: '3.3', title: "유한 사각 우물", sub: "금지된 영역으로 뻗은 꼬리",
    body: `      <p class="lede">벽을 유한하게 만들자. 폭 <i>L</i>의 우물 안에서 <i>V</i> = 0, 바깥에서 <i>V</i> = <i>V</i><sub>0</sub>이다. 속박 상태(<i>E</i> &lt; <i>V</i><sub>0</sub>)에서 안쪽의 ψ는 앞서처럼 진동한다. 고전 입자가 결코 있을 수 없는 바깥에서는 방정식이 ψ″ = κ<sup>2</sup>ψ가 되고 다음과 같다.</p>
      <div class="eq">${tex(String.raw`\kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}, \qquad \psi \propto e^{-\kappa|x|}`)}</div>
      <p>파동은 벽 속으로 새어 들어가 <b>침투 깊이</b> 1/κ에 걸쳐 사라진다. 벽에서 ψ와 ψ′를 맞추면 특정 에너지만 만족하는 조건이 나온다. <i>z</i> = <i>kL</i>/2, <i>z</i><sub>0</sub> = (<i>L</i>/2)√(2<i>mV</i><sub>0</sub>)/ħ로 놓으면, 짝 상태는 <i>z</i> tan <i>z</i> = √(<i>z</i><sub>0</sub><sup>2</sup> − <i>z</i><sup>2</sup>)를, 홀 상태는 −<i>z</i> cot <i>z</i> = √(<i>z</i><sub>0</sub><sup>2</sup> − <i>z</i><sup>2</sup>)를 만족하며, 수치적으로 푼다.</p>
      <p><b>예제.</b> 깊이 ${M.FW.V0.toFixed(2)} eV, 폭 ${M.FW.L.toFixed(2)} nm의 우물 속 전자: <i>z</i><sub>0</sub> = ${M.FIN.z0.toFixed(3)}이므로 속박 상태는 ${M.FIN_N}개이다(<i>z</i><sub>0</sub>가 π/2를 넘는 횟수마다 하나씩, 올림하여).</p>
      <table class="data">
        <tr><th></th>${S.map((_, j) => `<td><i>n</i> = ${j + 1}</td>`).join('')}</tr>
        <tr><th><i>E</i> (eV)</th>${S.map(s => `<td>${s.E.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>무한 우물</th>${M.FIN_INF.map(e => `<td>${e.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>1/κ (nm)</th>${M.FIN_DEPTH.map(d => `<td>${d.toFixed(3)}</td>`).join('')}</tr>
      </table>
      <p>모든 준위가 무한 우물의 준위보다 아래에 있다. 새어 나가면 파동이 사실상 더 넓어져 파장이 길어진다. 가장자리에 가장 가까운 맨 위 상태는 가장 멀리 샌다. 1차원 우물은 아무리 얕아도 속박 상태를 적어도 하나 가진다.</p>`,
    cam: { target: [ST.finite + 0.3, -0.6, 0], az: 0, el: 4, dist: 28 }, lit: 'bound', look: {}, scene: 'finite',
    fig: "벽 속으로 새어 나가는 세 속박 상태",
  },
  {
    kicker: '3.4', title: "조화 진동자", sub: "Eₙ = (n + ½)ħω",
    body: `      <p class="lede">매끄러운 골짜기의 바닥 근처에서 퍼텐셜은 포물선, <i>V</i> = ½<i>m</i>ω<sup>2</sup><i>x</i><sup>2</sup>이다. 그래서 양자 조화 진동자는 분자의 진동, 고체 속의 원자, 그리고 플랑크가 짐작한 대로 빛의 각 모드를 기술한다.</p>
      <p>준위는 같은 간격으로 늘어선다.</p>
      <div class="eq">${tex(String.raw`E_n = \Big(n + \frac12\Big)\hbar\omega, \quad n = 0, 1, 2, \dots \qquad \psi_0 = \Big(\frac{m\omega}{\pi\hbar}\Big)^{1/4}e^{-m\omega x^2/2\hbar}`)}</div>
      <p>바닥 상태는 <b>영점 에너지</b> ½ħω를 가진 가우스 함수이다. 진동자는 결코 완전히 멈출 수 없다. 각 φ<sub><i>n</i></sub>은 이 가우스 함수에 <i>n</i>차 에르미트 다항식을 곱한 것이며 마디가 <i>n</i>개 있다.</p>
      <p>에너지 <i>E</i>인 고전 진동자는 <i>V</i> = <i>E</i>인 곳에서 되돌아선다. 양자 진동자는 이 <b>전환점</b> 너머에서도 발견된다. 바닥 상태에서는 시간의 ${(100 * M.HO_OUTSIDE).toFixed(1)}%이다(1 − erf 1, 빨간 꼬리).</p>
      <p><b>예제.</b> 일산화탄소는 ${M.CO.nu} cm<sup>−1</sup>의 적외선을 흡수하며, 이는 <i>n</i> = 0에서 1로의 도약이다. 결합을 용수철로 보면 다음과 같다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\hbar\omega &= hc\,\tilde\nu = ${M.CO_HW.toFixed(4)}\ \text{eV}, \quad \lambda = ${M.CO_LAM.toFixed(2)}\ \mu\text{m} \\ E_0 &= \tfrac12\hbar\omega = ${M.CO_ZPE.toFixed(3)}\ \text{eV} \\ \sqrt{\hbar/\mu\omega} &= ${M.CO_X0.toFixed(1)}\ \text{pm}\end{aligned}`)}</div>
      <p>여기서 μ = ${(M.CO_MU / M.U).toFixed(3)} u는 C와 O의 환산 질량이다. 절대 영도에서도 두 원자는 길이 113 pm의 결합에 대해 약 ${M.CO_X0.toFixed(0)} pm만큼 떨린다.</p>`,
    cam: OSC_CAM, lit: 'outside', look: {}, scene: 'osc',
    fig: "포물선 속의 같은 간격의 준위",
  },
  {
    kicker: '3.5', title: "사다리 연산자", sub: "a⁺와 a⁻가 준위를 오르내린다",
    body: `      <p class="lede">디랙은 미분 방정식을 풀지 않고 진동자의 준위를 찾았다. 다음과 같이 정의한다.</p>
      <div class="eq">${tex(String.raw`\hat a_\pm = \frac{1}{\sqrt{2\hbar m\omega}}\big(\mp i\hat p + m\omega\hat x\big)`)}</div>
      <p>[<i>x̂</i>, <i>p̂</i>] = <i>i</i>ħ(5장)로부터 다음이 따른다.</p>
      <div class="eq">${tex(String.raw`[\hat a_-, \hat a_+] = 1, \qquad \hat H = \hbar\omega\Big(\hat a_+\hat a_- + \frac12\Big)`)}</div>
      <p>그리고 <i>Ĥ</i>(<i>â</i><sub>+</sub>ψ) = (<i>E</i> + ħω)(<i>â</i><sub>+</sub>ψ)이다. <i>â</i><sub>+</sub>는 에너지 <i>E</i>인 상태를 에너지 <i>E</i> + ħω인 상태로, <i>â</i><sub>−</sub>는 <i>E</i> − ħω인 상태로 바꾼다. 이들이 <b>올림 연산자와 내림 연산자</b>이다. 규격화된 상태 |<i>n</i>⟩에 대해</p>
      <div class="eq">${tex(String.raw`\hat a_+|n\rangle = \sqrt{n+1}\,|n+1\rangle, \qquad \hat a_-|n\rangle = \sqrt{n}\,|n-1\rangle`)}</div>
      <p>에너지는 퍼텐셜의 바닥 아래로 내려갈 수 없으므로 사다리에는 맨 아래 단이 있어야 한다. <i>â</i><sub>−</sub>|0⟩ = 0이다. 이 1차 방정식에서 가우스 형태의 바닥 상태가 곧바로 나오며 <i>Ĥ</i>|0⟩ = ½ħω|0⟩이다. 다른 모든 상태는 |<i>n</i>⟩ = (<i>â</i><sub>+</sub>)<sup><i>n</i></sup>|0⟩/√<i>n</i>!이다.</p>
      <p>같은 대수가 물리학 전반에 걸쳐 쓰인다. 빛의 양자론에서 <i>â</i><sub>+</sub>는 한 모드의 광자를 만들고 <i>â</i><sub>−</sub>는 하나를 없앤다. 플랑크의 덩어리 <i>nhf</i>가 이 사다리의 단이다.</p>`,
    cam: OSC_CAM, lit: 'ladder', look: {}, scene: 'osc',
    fig: "a⁺로 오르고, a⁻로 내린다",
  },
];

export const PLATES = {
  walls: { text: "무한히 높은 벽: 입자는 그 속에 결코 있을 수 없으므로 파동함수는 양 끝에서 0이다.", facts: () => [["폭 L", `${M.L} nm (전자)`]] },
  wlevels: { text: "허용된 에너지 Eₙ = n²E₁을 축척에 맞게 그렸다: 가장 낮은 것의 1, 4, 9, 16배.", facts: () => M.E.map((e, i) => [`E${'₁₂₃₄'[i]}`, `${e.toFixed(3)} eV`]) },
  wstates: { text: "각각 자신의 준위 위에 그린 정상 상태: 상자를 가로질러 반파장의 정수배. 각각 자신의 진동수 Eₙ/ħ로 부풀었다 줄었다 한다.", facts: () => [['φₙ', "√(2/L) sin(nπx/L)"], ["안쪽의 마디", "n − 1"]] },
  target: { text: "쌓아 올릴 상태: 입자가 상자의 왼쪽 절반에 고르게 퍼져 있다. 거기서 ψ = √(2/L)이고 다른 곳에서는 0이다.", facts: () => [['cₙ', "2(1 − cos(nπ/2))/(nπ)"]] },
  sum: { text: "처음 N개 항 cₙφₙ의 합. 항이 추가될 때마다 계단이 가팔라지지만, 도약에서의 넘침은 결코 완전히 사라지지 않는다(깁스 현상).", facts: s => [['terms', `${M.expandN(s.c)}`]] },
  coefs: { text: "각 |cₙ|²: 에너지를 측정했을 때 Eₙ이 나올 확률. 네 번째 항마다 0이다.", facts: s => { const N = M.expandN(s.c); return [['|c₁|²', (M.cHalf(1) ** 2).toFixed(3)], ['|c₂|²', (M.cHalf(2) ** 2).toFixed(3)], [`n = ${N}까지의 Σ`, M.HALF_SUM(N).toFixed(3)]]; } },
  pot: { text: `유한 우물: 안에서 V = 0, 바깥에서 ${M.FW.V0.toFixed(2)} eV.`, facts: () => [["깊이 V₀", `${M.FW.V0.toFixed(2)} eV`], ['width', `${M.FW.L.toFixed(2)} nm`], ['z₀', M.FIN.z0.toFixed(3)]] },
  leak: { text: "E < V인 곳에는 고전 입자가 결코 있을 수 없다. 양자 입자는 거기서 발견되며, 파동은 e^(−κ|x|)로 감쇠한다.", facts: () => S.map((s, j) => [`1/κ, 준위 ${j + 1}`, `${M.FIN_DEPTH[j].toFixed(3)} nm`]) },
  flevels: { text: "속박 준위 셋: 양쪽의 감쇠하는 꼬리를 안쪽 파동과 맞출 수 있는 에너지들.", facts: () => S.map((s, j) => [`level ${j + 1}`, `${s.E.toFixed(3)} eV`]) },
  olevels: { text: "진동자의 준위 (n + ½)ħω: 같은 간격으로, 바닥에서 반 단 위에서 시작한다.", facts: () => [['spacing', 'ħω'], ['lowest', '½ħω']] },
  ostates: { text: "정상 상태 φₙ, 각각 자신의 준위 위: 마디 n개, n이 커질수록 넓어지며, 각각 (n + ½)ω로 부풀었다 줄었다 한다.", facts: () => [['φ₀', "가우스 함수"], ['φₙ', 'Hₙ(ξ)e^(−ξ²/2)']] },
  inf: { text: "비교를 위한, 같은 폭의 무한히 깊은 우물의 처음 두 준위: 유한 우물의 준위가 더 낮다.", facts: () => M.FIN_INF.slice(0, 2).map((e, j) => [`level ${j + 1}`, `${e.toFixed(3)} eV`]) },
  bound: { text: "각 준위 위에 그린 속박 상태: 안쪽은 코사인 또는 사인, 바깥쪽은 감쇠하는 지수 함수.", facts: () => S.map((s, j) => [`E${'₁₂₃'[j]}`, `${s.E.toFixed(3)} eV`]) },
  parab: { text: "포물선 퍼텐셜 V = ½mω²x²: 용수철에 매달린 질량, 또는 매끄러운 골짜기의 바닥.", facts: () => [['ξ', 'x/√(ħ/mω)']] },
  outside: { text: "고전적인 전환점(ξ = ±1) 너머, V > E인 곳에서의 바닥 상태 확률.", facts: () => [['probability', `${(100 * M.HO_OUTSIDE).toFixed(1)}%`]] },
  ladder: { text: "올림 연산자 a⁺는 상태를 한 단 위로, ħω만큼 높게 옮기고, 내림 연산자 a⁻는 아래로 옮긴다. |0⟩ 아래에는 아무것도 없다: a⁻|0⟩ = 0.", facts: s => { const l = M.ladderAt(s.c); return [['state', `|${Math.round(l.n)}⟩`], ['energy', `${M.hoE(Math.round(l.n))} ħω`]]; } },
};

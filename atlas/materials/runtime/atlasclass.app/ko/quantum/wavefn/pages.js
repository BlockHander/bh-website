// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const PLANE_CAM = { target: [ST.plane - 0.4, -0.4, 0], az: 24, el: 14, dist: 30 };

export const PAGES = [
  {
    kicker: "2장", title: "파동함수", sub: "보른 규칙과 슈뢰딩거 방정식",
    body: `      <p class="lede">양자역학에서 입자에 대해 알 수 있는 모든 것은 복소수 값을 가진 하나의 함수, 곧 <b>파동함수</b> Ψ(<i>x</i>, <i>t</i>)에 담겨 있다. 이것은 어떤 매질 속의 파동도 아니며 직접 측정할 수도 없다. 확률을 준다.</p>
      <p>그림은 복소 파동을 나선으로 그린다. 실수부는 페이지 위쪽으로, 허수부는 나를 향해 있다. 각 점은 크기와 위상을 가지며, 시간이 흐르면 위상이 돈다.</p>
      <p>이 장은 규칙을 설명한다. Ψ가 무엇을 뜻하는지(보른 규칙), 거기서 평균을 어떻게 얻는지(기댓값), 운동량이 어떻게 들어오는지(연산자로서), Ψ가 시간에 따라 어떻게 변하는지(슈뢰딩거 방정식), 그리고 확률이 결코 변하지 않는 특별한 상태(정상 상태)이다.</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: "나선으로 그린 복소 파동",
  },
  {
    kicker: '2.1', title: "보른 규칙", sub: "|Ψ|²은 확률밀도이다",
    body: `      <p class="lede">막스 보른의 해석(1926): 시각 <i>t</i>에 입자가 <i>a</i>와 <i>b</i> 사이에서 발견될 확률은 그 구간에서 |Ψ|<sup>2</sup> 아래의 넓이이다.</p>
      <div class="eq">${tex(String.raw`P(a < x < b) = \int_a^b |\Psi(x,t)|^2\,dx, \qquad |\Psi|^2 = \Psi^*\Psi`)}</div>
      <p>따라서 |Ψ|<sup>2</sup>은 <i>단위 길이당</i> 확률이고, Ψ의 단위는 1/√길이이다. 입자는 어딘가에 있으므로 전체는 1이어야 한다. 이를 만족하는 파동함수는 <b>규격화</b>되어 있다.</p>
      <div class="eq">${tex(String.raw`\int_{-\infty}^{\infty} |\Psi(x,t)|^2\,dx = 1`)}</div>
      <p><b>규격화.</b> 0에서 <i>L</i>까지의 상자 안에서 Ψ = <i>A x</i>(<i>L</i> − <i>x</i>)이고 바깥에서 0이라고 하자. 그러면 ∫<i>A</i><sup>2</sup><i>x</i><sup>2</sup>(<i>L</i> − <i>x</i>)<sup>2</sup> <i>dx</i> = <i>A</i><sup>2</sup><i>L</i><sup>5</sup>/${M.NORM_A2}이므로 <i>A</i> = √(${M.NORM_A2}/<i>L</i><sup>5</sup>)이다.</p>
      <p><b>예제.</b> 그림의 상태는 폭 <i>L</i>인 상자의 가장 낮은 준위에 있는 입자, ψ = √(2/<i>L</i>) sin(π<i>x</i>/<i>L</i>)이다. 첫 4분의 1 구간에서 발견할 확률은</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{2}{L}\int_0^{L/4}\sin^2\frac{\pi x}{L}\,dx = \frac14 - \frac{1}{2\pi} \\ &= ${M.BORN_P.toFixed(4)}\end{aligned}`)}</div>
      <p>벽 근처에서 |ψ|<sup>2</sup>이 작기 때문에 4분의 1보다 작다. 측정은 확정된 한 장소를 주며, 보른 규칙은 똑같이 준비된 많은 입자에서 각 장소가 얼마나 자주 나타나는지를 알려 준다.</p>`,
    cam: { target: [ST.born, -0.6, 0], az: 0, el: 4, dist: 27 }, lit: 'area', look: {}, scene: 'born',
    fig: "|ψ|² 아래의 넓이는 확률이다",
  },
  {
    kicker: '2.2', title: "기댓값", sub: "많은 측정의 평균",
    body: `      <p class="lede">모두 같은 상태 Ψ로 준비한 많은 입자에서 <i>x</i>를 측정한다. 결과는 흩어지고, 그 히스토그램이 |Ψ|<sup>2</sup>을 채운다. 그 평균이 <b>기댓값</b>이다.</p>
      <div class="eq">${tex(String.raw`\langle x\rangle = \int x\,|\Psi|^2\,dx, \qquad \langle x^2\rangle = \int x^2|\Psi|^2\,dx`)}</div>
      <p>그리고 그 퍼짐은 표준편차이다.</p>
      <div class="eq">${tex(String.raw`\sigma_x = \sqrt{\langle x^2\rangle - \langle x\rangle^2}`)}</div>
      <p>⟨<i>x</i>⟩는 어느 한 측정이 줄 것으로 기대되는 값이 아니다. 입자가 결코 발견되지 않는 곳(마디)일 수도 있다.</p>
      <p><b>예제.</b> 상자의 바닥 상태, |ψ|<sup>2</sup> = (2/<i>L</i>) sin<sup>2</sup>(π<i>x</i>/<i>L</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\langle x\rangle &= \frac{L}{2} \\ \langle x^2\rangle &= L^2\Big(\frac13 - \frac{1}{2\pi^2}\Big) = ${M.X2.toFixed(4)}\,L^2 \\ \sigma_x &= L\sqrt{\frac{1}{12} - \frac{1}{2\pi^2}} = ${M.SIGMA.toFixed(3)}\,L\end{aligned}`)}</div>
      <p>폭 ${M.L} nm의 상자 속 전자에서 σ<sub><i>x</i></sub> = ${M.SIGMA.toFixed(2)} nm이다. 그림은 ${M.EXP.n}번의 측정을 그리며, 횟수가 늘수록 평균과 퍼짐이 이 값에 가까워진다.</p>
      <p>같은 방법이 <i>x</i>의 모든 함수에 통한다. 예를 들어 ⟨<i>V</i>⟩ = ∫<i>V</i>(<i>x</i>)|Ψ|<sup>2</sup> <i>dx</i>이다.</p>`,
    cam: { target: [ST.expect, -0.4, 0], az: 0, el: 4, dist: 27 }, lit: 'mean', look: {}, scene: 'expect',
    fig: "측정이 |ψ|²을 채운다",
  },
  {
    kicker: '2.3', title: "연산자로서의 운동량", sub: "p̂ = −iħ ∂/∂x",
    body: `      <p class="lede">파수가 확정된 파동 Ψ = <i>e</i><sup><i>i</i>(<i>kx</i> − ω<i>t</i>)</sup>은 드브로이 운동량 <i>p</i> = ħ<i>k</i>를 가진다. 미분하면 그 <i>k</i>가 앞으로 나온다.</p>
      <div class="eq">${tex(String.raw`-i\hbar\frac{\partial}{\partial x}e^{i(kx-\omega t)} = \hbar k\,e^{i(kx-\omega t)}`)}</div>
      <p>그래서 양자역학에서 운동량은 Ψ에 작용하는 지시인 <b>연산자</b>가 된다.</p>
      <div class="eq">${tex(String.raw`\hat p = -i\hbar\frac{\partial}{\partial x}, \qquad \langle p\rangle = \int \Psi^*\Big(-i\hbar\frac{\partial\Psi}{\partial x}\Big)dx`)}</div>
      <p>평면파는 <i>p̂</i>의 <b>고유함수</b>이다. 작용시키면 같은 함수에 어떤 수, 곧 그 운동량을 곱한 것이 돌아온다. 모든 곳에서 |Ψ|<sup>2</sup> = 1임에 주목하자. 운동량이 확정되면 위치는 완전히 알 수 없으며, 불확정성 원리가 요구하는 바와 같다.</p>
      <p><b>예제.</b> λ = ${M.PW.lam} nm인 전자는 <i>k</i> = 2π/λ = ${M.PW_K.toFixed(2)} nm<sup>−1</sup>이므로</p>
      <div class="eq">${tex(String.raw`\begin{aligned}p &= \hbar k = ${ts(M.PW_P, 3)}\ \text{kg}\cdot\text{m/s} \\ E &= \frac{\hbar^2k^2}{2m_e} = ${M.PW_E.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>상자 속의 정상파처럼 실수인 파동함수는 ⟨<i>p</i>⟩ = 0이다. 위의 적분은 순허수가 되는데 기댓값은 실수여야 하므로 0이 된다. 이는 왼쪽과 오른쪽으로 움직이는 <i>e</i><sup><i>ikx</i></sup>과 <i>e</i><sup>−<i>ikx</i></sup>이 같은 비율로 섞인 것이다.</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: "확정된 운동량: e^(ikx)",
  },
  {
    kicker: '2.4', title: "슈뢰딩거 방정식", sub: "Ψ가 시간에 따라 변하는 방식",
    body: `      <p class="lede">에르빈 슈뢰딩거의 방정식(1926)은 양자역학에서 역학의 <i>F</i> = <i>ma</i>와 같은 위치에 있다. 지금의 Ψ와 퍼텐셜 에너지 <i>V</i>(<i>x</i>)가 주어지면 이후 모든 시각의 Ψ가 정해진다.</p>
      <div class="eq">${tex(String.raw`i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V(x)\Psi`)}</div>
      <p>오른쪽은 Ψ에 작용하는 <b>해밀토니언</b>, 곧 전체 에너지 연산자 <i>Ĥ</i> = <i>p̂</i><sup>2</sup>/2<i>m</i> + <i>V</i>이다.</p>
      <p>자유 입자(<i>V</i> = 0)에서는 ħω = ħ<sup>2</sup><i>k</i><sup>2</sup>/2<i>m</i>, 곧 <i>E</i> = <i>p</i><sup>2</sup>/2<i>m</i>이면 평면파가 해가 된다. ω가 <i>k</i><sup>2</sup>에 비례해 커지므로, 파수를 2배로 하면 위상이 4배 빠르게 돈다(그림의 두 나선). 마루는 입자 속력의 절반인 <b>위상속도</b> ω/<i>k</i> = ħ<i>k</i>/2<i>m</i>으로 움직인다. ${M.PW.lam} nm 전자에서는 <i>v</i> = <i>p</i>/<i>m</i> = ${sci(M.PW_V)} m/s이고 마루는 ${sci(M.PW_VPH)} m/s이다. (4장에서 파속, 곧 입자 자체가 전체 속력으로 움직임을 보인다.)</p>
      <p>방정식은 선형이다. Ψ<sub>1</sub>과 Ψ<sub>2</sub>가 해이면 <i>c</i><sub>1</sub>Ψ<sub>1</sub> + <i>c</i><sub>2</sub>Ψ<sub>2</sub>도 해이다. 이것이 이중 슬릿의 바탕이 되는 <b>중첩의 원리</b>이다. 또한 전체 확률을 언제나 1로 유지하므로, 한 번 규격화한 파동함수는 계속 규격화된 채로 있다.</p>`,
    cam: PLANE_CAM, lit: 'wave2', look: {}, scene: 'plane',
    fig: "k가 2배이면 ω는 4배",
  },
  {
    kicker: '2.5', title: "정상 상태", sub: "변수 분리",
    body: `      <p class="lede"><i>V</i>가 시간에 의존하지 않을 때 Ψ(<i>x</i>, <i>t</i>) = ψ(<i>x</i>)φ(<i>t</i>)로 놓아 보자. 방정식은 둘로 나뉜다. φ(<i>t</i>) = <i>e</i><sup>−<i>iEt</i>/ħ</sup>이고, ψ는 <b>시간 독립 슈뢰딩거 방정식</b>을 만족해야 한다.</p>
      <div class="eq">${tex(String.raw`-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V\psi = E\psi, \quad\text{that is}\quad \hat H\psi = E\psi`)}</div>
      <p>그 해들이 에너지가 확정된 상태이다. 각각에서는 위상만 돌기 때문에 |Ψ|<sup>2</sup> = |ψ|<sup>2</sup>은 결코 변하지 않는다. 이것이 <b>정상 상태</b>이다(그림의 위쪽). 그 안에서 모든 기댓값은 일정하다.</p>
      <p>움직이는 것은 무엇이든 서로 다른 에너지의 정상 상태들의 중첩이다. 둘의 경우,</p>
      <div class="eq">${tex(String.raw`|\Psi|^2 = \tfrac12\big[\psi_1^2 + \psi_2^2 + 2\psi_1\psi_2\cos\big((E_2 - E_1)t/\hbar\big)\big]`)}</div>
      <p>이는 주기 <i>h</i>/(<i>E</i><sub>2</sub> − <i>E</i><sub>1</sub>)로 앞뒤로 출렁인다(아래쪽).</p>
      <p><b>예제.</b> 폭 ${M.L} nm 상자 속의 전자는 <i>E</i><sub>1</sub> = ${M.E1.toFixed(3)} eV이고 <i>E</i><sub>2</sub> = 4<i>E</i><sub>1</sub> = ${M.E2.toFixed(3)} eV이다(3장). (ψ<sub>1</sub> + ψ<sub>2</sub>)/√2에서는</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T &= \frac{h}{E_2 - E_1} = \frac{${ts(M.H_EV, 3)}\ \text{eV}\cdot\text{s}}{${M.DE.toFixed(3)}\ \text{eV}} = ${M.PERIOD.toFixed(2)}\ \text{fs} \\ \langle x\rangle &= \frac{L}{2} - \frac{16L}{9\pi^2}\cos\omega t\end{aligned}`)}</div>
      <p>⟨<i>x</i>⟩는 가운데를 기준으로 양쪽으로 ${M.XAMP.toFixed(3)}<i>L</i>만큼 흔들린다. 에너지를 측정하면 ${M.E1.toFixed(3)} eV 또는 ${M.E2.toFixed(3)} eV가 절반씩의 확률로 나오며, 평균인 ${M.E_MEAN.toFixed(3)} eV는 결코 나오지 않는다.</p>`,
    cam: { target: [ST.slosh, -1.4, 0], az: 14, el: 8, dist: 30 }, lit: 'super', look: {}, scene: 'slosh',
    fig: "정상 상태 하나와 출렁이는 상태 둘",
  },
];

export const PLATES = {
  wave1: { text: "나선으로 그린 평면파 e^(i(kx − ωt)): 실수부는 위로, 허수부는 나를 향한다. 왼쪽 끝의 화살표는 x = 0에서의 ψ를 복소 평면 위의 점으로 나타낸 것이며, ω로 돈다.", facts: () => [['momentum', "p = ħk"], ['|ψ|²', "모든 점에서 1"]] },
  wave2: { text: "파수가 2배인 파동: 운동량은 2배, 에너지는 4배이므로 위상은 4배 빠르게 돈다.", facts: () => [['k', '2k'], ["ω = ħk²/2m", '4ω']] },
  modsq: { text: "평면파의 확률밀도: 모든 x에서 같다. 운동량이 확정되면 위치는 완전히 알 수 없다.", facts: () => [['|e^(iθ)|²', '1']] },
  walls: { text: "무한 사각 우물의 벽: 입자는 그 너머에 있을 수 없으므로 거기서 ψ는 0이다.", facts: () => [['width', 'L']] },
  psi: { text: "파동함수 자체. 그 값은 확률이 아니며 음수이거나 복소수일 수 있다.", facts: () => [['ψ(x)', "√(2/L) sin(πx/L)"], ['units', '1/√length']] },
  rho: { text: "확률밀도 |ψ|²: 단위 길이당 확률. 전체 넓이는 1이다.", facts: () => [['peak', "x = L/2에서 2/L"], ['area', '1']] },
  area: { text: "0과 b 사이에서 입자를 발견할 확률: b까지의 |ψ|² 아래의 넓이.", facts: s => { const b = M.bornB(s.c); return [['b', `${b.toFixed(2)}L`], ['P(0 < x < b)', M.wellP(1, b, 1).toFixed(3)]]; } },
  hist: { text: "같은 상태의 새 입자마다 하나씩 측정한 위치의 히스토그램. 넓이가 1이 되도록 눈금을 맞추었다.", facts: s => [['measurements', `${M.expN(s.c)}`]] },
  density: { text: "|ψ|², 측정이 쌓일수록 히스토그램이 가까워지는 곡선.", facts: () => [['⟨x⟩', '0.5L'], ['σx', `${M.SIGMA.toFixed(3)}L`]] },
  mean: { text: "측정값의 이동 평균, ⟨x⟩ = ∫x|ψ|² dx = L/2에 가까워진다.", facts: s => { const n = M.expN(s.c); return [["지금까지의 평균", n > 1 ? `${M.runMean(n).toFixed(3)}L` : '—'], ['⟨x⟩', '0.500L']]; } },
  spread: { text: "평균 양쪽으로 표준편차 하나씩, σx에 가까워진다.", facts: s => { const n = M.expN(s.c); return [["지금까지의 퍼짐", n > 1 ? `${M.runSigma(n).toFixed(3)}L` : '—'], ['σx', `${M.SIGMA.toFixed(3)}L`]]; } },
  stat: { text: "바닥 상태 Ψ₁ = φ₁(x)e^(−iE₁t/ħ). 모양은 결코 변하지 않고 위상만 돈다.", facts: () => [["E₁ (1 nm, 전자)", `${M.E1.toFixed(3)} eV`]] },
  statrho: { text: "|Ψ₁|² = |φ₁|²: 위상이 상쇄되므로 확률밀도는 매 순간 같다.", facts: () => [["시간에 따라 변한다", 'no']] },
  super: { text: "(φ₁ + φ₂)/√2의 |Ψ|². 교차항이 (E₂ − E₁)/ħ로 돌므로 확률이 한쪽에서 다른 쪽으로 출렁인다.", facts: s => [['period', `${M.PERIOD.toFixed(2)} fs`], ["지금의 ⟨x⟩", `${M.xMean(M.sloshW(s.c)).toFixed(2)}L`]] },
  xmean: { text: "⟨x⟩ = L/2 − (16L/9π²) cos ωt, 우물의 가운데를 중심으로 흔들린다.", facts: s => [['⟨x⟩', `${M.xMean(M.sloshW(s.c)).toFixed(3)}L`], ['amplitude', `${M.XAMP.toFixed(3)}L`]] },
};

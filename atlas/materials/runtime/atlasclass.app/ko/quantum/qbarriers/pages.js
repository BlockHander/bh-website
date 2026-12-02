// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const BAR_CAM = { target: [ST.barrier, -0.6, 0], az: 0, el: 4, dist: 28 };

export const PAGES = [
  {
    kicker: "4장", title: "산란과 터널링", sub: "자유 파속, 계단과 장벽",
    body: `      <p class="lede">공을 너무 높은 언덕을 향해 굴리면 매번 되돌아 내려온다. 전자를 너무 높은 에너지 장벽을 향해 보내면, 때로는 장벽 반대편에서 발견된다. 무엇이 전자를 넘겨 준 것이 아니다. 전자의 파동이 벽에서 멈추지 않았을 뿐이다.</p>
      <p>그림은 그 파동을 보여 준다. 왼쪽에서 와서 대부분 반사되고, 장벽 안에서 지수적으로 감쇠하다가, 더 작지만 온전한 파동으로 오른쪽으로 빠져나간다. 통과할 확률은 진폭 제곱의 비, 곧 <b>투과 계수</b> <i>T</i>이다.</p>
      <p>이 장에서는 속박되지 않은 입자를 다룬다. 파속이 어떻게 움직이고 퍼지는지, 퍼텐셜의 계단이 무엇을 하는지, 장벽을 어떻게 터널링하는지, 그리고 터널링으로 설명되는 두 가지, 곧 낱낱의 원자를 보는 현미경과 무거운 핵의 붕괴를 살펴본다.</p>`,
    cam: BAR_CAM, lit: 'wave', look: {}, scene: 'barrier',
    fig: "벽을 통과하는 파동",
  },
  {
    kicker: '4.1', title: "자유 입자", sub: "파속, 군속도, 퍼짐",
    body: `      <p class="lede"><i>V</i> = 0이면 정상 상태는 평면파 <i>e</i><sup><i>i</i>(<i>kx</i> − ω<i>t</i>)</sup>, ω = ħ<i>k</i><sup>2</sup>/2<i>m</i>이다. 어느 것도 규격화할 수 없으므로 어느 것도 실제 입자가 아니다. 입자는 <i>k</i>의 범위에 걸친 중첩, 곧 <b>파속</b>이다.</p>
      <div class="eq">${tex(String.raw`\Psi(x,t) = \frac{1}{\sqrt{2\pi}}\int \phi(k)\,e^{i(kx - \hbar k^2 t/2m)}\,dk`)}</div>
      <p>파속 전체는 <b>군속도</b> <i>d</i>ω/<i>dk</i> = ħ<i>k</i>/<i>m</i> = <i>p</i>/<i>m</i>, 곧 고전적인 속력으로 움직인다. 마루는 그 절반인 위상속도 ω/<i>k</i>로 움직이므로, 파속 속에서 뒤쪽으로 밀려난다(빨간 점에 대한 파란 점).</p>
      <p>각 <i>k</i>가 제각각의 속력으로 움직이기 때문에 파속은 퍼진다. 처음 폭이 σ인 가우스 파속의 폭은 다음과 같이 넓어진다.</p>
      <div class="eq">${tex(String.raw`\sigma(t) = \sigma\sqrt{1 + \Big(\frac{\hbar t}{2m\sigma^2}\Big)^2}`)}</div>
      <p>폭이 2배가 되는 데 걸리는 시간은 2<i>m</i>σ<sup>2</sup>√3/ħ이다. 처음에 좁을수록 운동량의 퍼짐이 넓고 더 빨리 퍼진다. 움직이는 불확정성 원리다.</p>
      <p><b>예제.</b> σ = ${M.EL.s} nm 범위에 위치한 전자: 2<i>m</i>σ<sup>2</sup>/ħ = ${sci(M.EL_TSTAR)} s, 펨토초의 일부이다. 1 μm 범위에 위치한 ${M.BALL.m * 1000} g 구슬: ${sci(M.BALL_TSTAR)} s, 약 ${sci(M.BALL_TSTAR / M.YEAR, 0)}년이므로 일상의 물체는 제자리에 머문다.</p>`,
    cam: { target: [ST.free - 0.4, -0.4, 0], az: 0, el: 4, dist: 28 }, lit: 'speeds', look: {}, scene: 'free',
    fig: "파속이 움직이며 퍼진다",
  },
  {
    kicker: '4.2', title: "퍼텐셜 계단", sub: "공이라면 지나갈 곳에서의 반사",
    body: `      <p class="lede">입자가 계단을 만난다. <i>x</i> &lt; 0에서 <i>V</i> = 0, <i>x</i> &gt; 0에서 <i>V</i> = <i>V</i><sub>0</sub>이다. 정상 상태를 입사파, 반사파, 투과파의 합으로 쓰고, 계단에서 ψ와 ψ′를 맞춘다.</p>
      <p><b>계단 위</b>(<i>E</i> &gt; <i>V</i><sub>0</sub>)에서는 파수가 <i>k</i><sub>1</sub> = √(2<i>mE</i>)/ħ에서 <i>k</i><sub>2</sub> = √(2<i>m</i>(<i>E</i> − <i>V</i><sub>0</sub>))/ħ로 줄어들고, 파동의 일부가 반사된다.</p>
      <div class="eq">${tex(String.raw`R = \Big(\frac{k_1 - k_2}{k_1 + k_2}\Big)^2, \qquad T = 1 - R = \frac{4k_1k_2}{(k_1 + k_2)^2}`)}</div>
      <p>에너지가 충분히 큰 고전 입자는 언제나 지나간다. <i>E</i> = 2<i>V</i><sub>0</sub>이면 <i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = 1/√2이고 <i>R</i> = ${M.STEP_R.toFixed(4)}이다. 약 3%가 되튀어 나온다. 반사파가 입사파와 겹치는 곳에서 |ψ|<sup>2</sup>은 물결무늬를 이룬다.</p>
      <p><b>계단 아래</b>(<i>E</i> &lt; <i>V</i><sub>0</sub>)에서는 모두 반사되어 <i>R</i> = 1이지만, 파동은 κ = √(2<i>m</i>(<i>V</i><sub>0</sub> − <i>E</i>))/ħ로 <i>e</i><sup>−κ<i>x</i></sup>처럼 계단 속으로 들어간다. 꼭대기보다 1 eV 낮은 전자의 침투 깊이는 1/κ = ${M.STEP_DEPTH.toFixed(3)} nm이다. 계단 앞에서는 입사파와 반사파가 정상파를 이룬다.</p>
      <p>여기서 <i>T</i>는 |<i>t</i>|<sup>2</sup>이 아니다. 속력이 들어 있는 확률 전류의 비이므로 <i>T</i> = (<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>)|<i>t</i>|<sup>2</sup>이다. 장벽처럼 반대편의 퍼텐셜이 같으면 속력이 같아져 <i>T</i> = |<i>t</i>|<sup>2</sup>이다.</p>`,
    cam: { target: [ST.step, -1.2, 0], az: 0, el: 4, dist: 29 }, lit: 'above', look: {}, scene: 'step',
    fig: "계단 위와 아래",
  },
  {
    kicker: '4.3', title: "터널링", sub: "넘을 수 없이 높은 장벽을 통과하기",
    body: `      <p class="lede">이제 높이 <i>V</i><sub>0</sub>, 폭 <i>a</i>인 장벽이 있고 <i>E</i> &lt; <i>V</i><sub>0</sub>이다. 장벽 안에서 ψ는 <i>e</i><sup>κ<i>x</i></sup>과 <i>e</i><sup>−κ<i>x</i></sup>의 합이고, 반대쪽 벽에 닿은 것이 투과파를 만든다. 양쪽 벽에서 맞추면 정확히 다음이 나온다.</p>
      <div class="eq">${tex(String.raw`T = \Big[1 + \frac{V_0^2\sinh^2(\kappa a)}{4E(V_0 - E)}\Big]^{-1} \approx \frac{16E(V_0 - E)}{V_0^2}\,e^{-2\kappa a}`)}</div>
      <p>근사는 κ<i>a</i> ≫ 1일 때 성립한다. 핵심은 지수 함수다. 장벽이 침투 깊이 하나만큼 두꺼워질 때마다 <i>T</i>는 <i>e</i><sup>−2</sup>배가 된다(그림 아래의 곡선).</p>
      <p><b>예제.</b> ${M.EB.E} eV의 전자가 ${M.EB.V0} eV 장벽을 만난다. κ = √(1 eV/(ħ<sup>2</sup>/2<i>m</i>)) = ${M.EB_K.toFixed(3)} nm<sup>−1</sup>이다.</p>
      <table class="data">
        <tr><th>폭</th><th>정확한 <i>T</i></th><th>근사값</th></tr>
        <tr><td>0.5 nm</td><td>${M.EB_T05.toFixed(4)}</td><td>${M.EB_APPROX05.toFixed(4)}</td></tr>
        <tr><td>1.0 nm</td><td>${sci(M.EB_T10)}</td><td></td></tr>
      </table>
      <p>폭을 2배로 하면 <i>T</i>는 약 ${f(M.EB_T05 / M.EB_T10, 0)}분의 1로 줄어든다. 같은 자리의 양성자는 κ가 √(<i>m</i><sub>p</sub>/<i>m</i><sub>e</sub>) ≈ 43배 크고, 0.5 nm에서 <i>T</i> ≈ 10<sup>${Math.round(M.PROTON_LOG10)}</sup>이다. 터널링은 가벼운 입자와 얇은 장벽의 몫이다.</p>
      <p>에너지는 내내 보존된다. 투과파의 에너지는 입사파와 같고, 다만 도달하는 양이 적을 뿐이다. 터널링은 파동이 장벽에서 하는 일일 뿐이다.</p>`,
    cam: BAR_CAM, lit: 'tcurve', look: {}, scene: 'barrier',
    fig: "장벽이 두꺼울수록 지수적으로 적게 통과한다",
  },
  {
    kicker: '4.4', title: "주사 터널링 현미경", sub: "터널링 전류로 원자를 보다",
    body: `      <p class="lede">1981년 취리히의 IBM에서 게르트 비니히와 하인리히 로러는 날카로운 금속 탐침을 전도성 표면 위 몇 분의 1 나노미터 높이에 두고 작은 전압을 걸었다. 전자는 진공 틈, 곧 일함수 정도 높이의 장벽을 터널링해 건너고, 전류는 틈 <i>d</i>에 대해 <i>e</i><sup>−2κ<i>d</i></sup>로 변한다.</p>
      <p>일함수가 φ ≈ ${M.STM.phi} eV이면 κ = √(2<i>m</i>φ)/ħ = ${M.STM_K.toFixed(1)} nm<sup>−1</sup>이므로 다음과 같다.</p>
      <div class="eq">${tex(String.raw`\frac{I(d - 0.1\ \text{nm})}{I(d)} = e^{2\kappa(0.1\ \text{nm})} = ${M.STM_GAIN.toFixed(1)}`)}</div>
      <p>탐침을 0.1 nm, 곧 원자 폭의 약 3분의 1만큼 가까이 가져가면 전류는 거의 9배로 커진다. 이 민감도가 비결의 전부다. 되먹임 회로가 탐침을 위아래로 움직여 훑는 동안 전류를 일정하게 유지하고, 줄마다 기록한 탐침의 높이가 표면을 원자 하나하나까지 그린 지도가 된다(빨간 자취).</p>
      <p>전류 거의 전부가 탐침 맨 끝의 원자 하나를 통해 흐르므로 분해능은 탐침 자체보다 훨씬 정밀하다. 비니히와 로러는 이 업적으로 1986년 노벨 물리학상을 공동 수상했다. 탐침으로 원자 하나하나를 밀어 옮길 수도 있다. 1989년 IBM 연구진은 크세논 원자 35개로 “IBM”이라는 글자를 썼다.</p>`,
    cam: { target: [ST.stm, -0.6, 0], az: 0, el: 10, dist: 25 }, lit: 'trace', look: {}, scene: 'stm',
    fig: "원자를 느끼는 탐침",
  },
  {
    kicker: '4.5', title: "알파 붕괴", sub: "가모프의 설명",
    body: `      <p class="lede">무거운 핵 속의 알파 입자(양성자 2개와 중성자 2개)는 강한 핵력에 붙들려 폭이 몇 펨토미터인 우물 속에 있다. 바깥에서는 남은 핵이 쿨롱 힘으로 알파 입자를 밀어내어, 알파 입자의 에너지보다 수 MeV나 높은 장벽을 만든다.</p>
      <p>고전적으로는 알파 입자가 결코 나올 수 없다. 1928년 조지 가모프, 그리고 그와 별개로 로널드 거니와 에드워드 콘던은 알파 입자를 핵 속에서 튕기는 파동으로 보고, 튕길 때마다 아주 작은 확률로 터널링해 빠져나간다고 설명했다. 그 확률은 <i>e</i><sup>−2γ</sup>이고 γ = ∫κ <i>dr</i>를 장벽을 가로질러 적분한 값이며, κ는 에너지가 장벽 꼭대기보다 얼마나 낮은지에 따라 달라진다.</p>
      <p>에너지가 조금 달라지면 장벽의 두께가 달라지고, 지수 함수는 이를 수명의 엄청난 차이로 바꾼다.</p>
      <table class="data">
        <tr><th>핵</th><th>알파 입자 에너지</th><th>반감기</th></tr>
        <tr><td>폴로늄-212</td><td>${M.PO.E} MeV</td><td>약 ${sci(M.PO.half, 1)} s</td></tr>
        <tr><td>우라늄-238</td><td>${M.UR.E} MeV</td><td>${M.UR.half.toExponential(2).replace(/e\+(\d+)/, ' × 10<sup>$1</sup>')}년</td></tr>
      </table>
      <p>에너지는 2배인데 반감기는 약 ${sci(M.ALPHA_RATIO, 0)}배 짧다. 1911년에 데이터로 발견된 가이거–누탈 법칙(알파 입자 에너지가 커질수록 반감기의 로그가 가파르게 감소한다)은 이 설명을 17년 동안 기다렸다.</p>
      <p>같은 터널링을 거꾸로 돌리면 태양이 빛나는 방식이 된다. 태양 중심부의 양성자는 서로의 쿨롱 장벽을 넘을 에너지가 없어서, 장벽을 터널링해 통과할 때만 핵융합한다.</p>`,
    cam: { target: [ST.alpha + 0.3, 0.6, 0], az: 0, el: 4, dist: 28 }, lit: 'awave', look: {}, scene: 'alpha',
    fig: "알파 입자가 쿨롱 장벽을 새어 나가다",
  },
];

export const PLATES = {
  dens: { text: "자유 파속의 확률밀도: 고전적인 속력으로 나아가며 퍼진다.", facts: s => { const t = M.freeT(s.c); return [['t', t.toFixed(1)], ['center', M.freeCenter(t).toFixed(1)], ['σ(t)', M.packetWidth(t, M.FREE.s).toFixed(2)]]; } },
  repart: { text: "ψ의 실수부: 파속 안의 마루들. 더 빠른 성분이 모여 있는 앞쪽에서 더 짧다.", facts: () => [['k₀', `${M.FREE.k0}`]] },
  speeds: { text: "빨강: 군속도 ħk/m으로 움직이는 파속의 중심. 파랑: 위상속도 ħk/2m으로 움직이는 마루 하나로, 파속 속에서 뒤로 미끄러진다.", facts: () => [['group', 'ħk/m'], ['phase', 'ħk/2m']] },
  width: { text: "σ√(1 + (ħt/2mσ²)²)으로 커지는 파속의 폭.", facts: s => [['σ(t)', M.packetWidth(M.freeT(s.c), M.FREE.s).toFixed(2)], ["t = 0에서의 σ", `${M.FREE.s}`]] },
  above: { text: "에너지가 계단 높이의 2배인 파동. 대부분은 더 느리게(더 긴 파장으로) 계속 나아가고, 약 3%는 반사되며, 겹치는 곳에서 |ψ|²이 물결무늬를 이룬다.", facts: () => [['R', M.SA.R.toFixed(4)], ['T', M.SA.T.toFixed(4)]] },
  below: { text: "에너지가 계단 높이의 절반인 파동. 전부 반사되어 정상파를 이루지만, ψ는 감쇠하는 꼬리로 계단 속에 들어간다.", facts: () => [['R', '1'], ['inside', 'e^(−κx)']] },
  wall: { text: "입자 에너지의 2배 높이인 사각 장벽, 폭이 변한다.", facts: s => [["폭 a", M.barA(s.c).toFixed(2)], ['V₀/E', `${M.BAR.V0}`]] },
  wave: { text: "시간에 따라 실수부가 회전하는 정상 산란 상태: 왼쪽에는 입사파와 반사파, 안에는 감쇠하는 혼합파, 오른쪽에는 더 작은 투과파.", facts: s => { const S = M.barrier(M.barA(s.c)); return [["T = |t|²", S.T.toFixed(3)], ['R', S.R.toFixed(3)], ["R + T", (S.R + S.T).toFixed(3)]]; } },
  bdens: { text: "|ψ|²: 입사파와 반사파가 간섭하는 왼쪽에서는 물결무늬, 장벽 속에서는 감소, 파동이 하나만 진행하는 오른쪽에서는 평평하다.", facts: s => [['beyond', M.barrier(M.barA(s.c)).T.toFixed(3)]] },
  tcurve: { text: "E = V₀/2일 때 장벽 폭에 따른 정확한 투과율. 폭이 한 단위 늘 때마다 약 e^(−2κ)배로 줄어든다.", facts: s => [['a', M.barA(s.c).toFixed(2)], ['T', M.barrier(M.barA(s.c)).T.toFixed(3)]] },
  surface: { text: "전도성 표면: 원자의 열, 각 원자는 전자 밀도의 볼록한 부분이다.", facts: () => [["일함수", `≈ ${M.STM.phi} eV`]] },
  tip: { text: "표면 위 몇 분의 1 나노미터에 놓인, 끝이 원자 하나인 날카로운 금속 탐침.", facts: () => [['κ', `${M.STM_K.toFixed(1)} nm⁻¹`]] },
  tunnel: { text: "진공 틈을 터널링하는 전자. 전류는 0.1 nm마다 거의 9배씩 e^(−2κd)로 감소한다.", facts: () => [["0.1 nm당", `× ${M.STM_GAIN.toFixed(1)}`]] },
  trace: { text: "되먹임이 전류를 일정하게 유지할 때의 탐침 높이: 원자의 윤곽.", facts: s => [["탐침 위치", M.stmX(s.c).toFixed(2)]] },
  coulomb: { text: "알파 입자의 퍼텐셜 에너지: 핵 안에는 깊은 우물(강한 핵력), 바깥에는 1/r로 감소하는 쿨롱 장벽.", facts: () => [['outside', "V ∝ 1/r"]] },
  aenergy: { text: "알파 입자의 에너지: 장벽 꼭대기보다 낮으므로 고전적으로는 갇혀 있다.", facts: () => [['Po-212', `${M.PO.E} MeV`], ['U-238', `${M.UR.E} MeV`]] },
  awave: { text: "알파 입자의 파동을 도식적으로 그린 것: 안에서는 진동하고, 장벽 속에서 감쇠하며, 작은 진행파가 되어 빠져나간다.", facts: () => [["튕길 때마다의 탈출 확률", "e^(−2∫κ dr)"]] },
};

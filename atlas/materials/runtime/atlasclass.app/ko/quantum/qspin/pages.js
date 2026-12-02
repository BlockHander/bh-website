// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const SG_CAM = { target: [ST.sg - 1.0, 0.1, 0], az: 10, el: 10, dist: 42 };

export const PAGES = [
  {
    kicker: "7장", title: "스핀과 얽힘", sub: "회전 없는 각운동량, 신호 없는 상관",
    body: `      <p class="lede">1922년 오토 슈테른과 발터 게를라흐는 아래에서 위로 갈수록 세지는 자기장을 가진 자석 사이로 은 원자를 보냈다. 모든 기울기의 작은 나침반 바늘이라면 선으로 번졌어야 한다. 원자들은 두 지점에 도달했고, 그 사이에는 하나도 없었다.</p>
      <p>이 두 지점이 전자의 <b>스핀</b>이다. 무엇이 도는 것이 아닌 각운동량으로, 어느 축을 따라서도 +ħ/2 또는 −ħ/2뿐이다. 단 두 개의 수로 기술되므로 가장 단순한 양자계이며, <b>큐비트</b>이다.</p>
      <p>이 장은 슈테른–게를라흐 실험에서 출발해 스핀의 수학(스피너, 파울리 행렬, 블로흐 구), 자기장 속에서의 거동, 입자가 똑같을 때 일어나는 일(배타 원리), 그리고 마지막으로 하나의 상태를 공유하는 두 스핀, 곧 <b>얽힘</b>과 어떤 국소 이론도 이를 흉내 낼 수 없음을 보인 벨의 증명을 따라간다.</p>`,
    cam: SG_CAM, lit: 'spots', look: {}, scene: 'sg',
    fig: "번지지 않고 두 지점",
  },
  {
    kicker: '7.1', title: "슈테른–게를라흐 실험", sub: "위나 아래뿐인 자기 모멘트",
    body: `      <p class="lede">높이에 따라 변하는 자기장 속의 자기 모멘트 μ는 기울기 방향으로 힘을 받는다.</p>
      <div class="eq">${tex(String.raw`F_z = \mu_z\,\frac{\partial B_z}{\partial z}`)}</div>
      <p>은 원자는 전자가 47개이고, 46개는 짝을 이루며 마지막 하나는 s 상태(ℓ = 0)에 있으므로, 원자의 모멘트는 그 전자의 스핀 모멘트 μ<sub><i>z</i></sub> = ±μ<sub>B</sub>이다. 여기서 μ<sub>B</sub> = <i>e</i>ħ/2<i>m</i><sub>e</sub> = ${(M.MU_B_J * 1e24).toFixed(3)} × 10<sup>−24</sup> J/T는 <b>보어 마그네톤</b>이다.</p>
      <p><b>예제.</b> 기울기 10 T/cm(${M.AG.G} T/m), 속력 ${M.AG.v} m/s의 원자, 길이 ${M.AG.L * 100} cm의 자석을 생각하자. 힘은 μ<sub>B</sub> × ${M.AG.G} = ${(M.SG_F * 1e21).toFixed(2)} × 10<sup>−21</sup> N이다. 은 원자(108 u = ${(M.AG.m * 1e25).toFixed(2)} × 10<sup>−25</sup> kg)는 ${(M.SG_A / 1e4).toFixed(2)} × 10<sup>4</sup> m/s<sup>2</sup>으로 <i>t</i> = ${(M.SG_T * 1e6).toFixed(0)} μs 동안 가속된다.</p>
      <div class="eq">${tex(String.raw`z = \tfrac12 a t^2 = \tfrac12\,(${(M.SG_A / 1e4).toFixed(2)}\times10^{4})(${(M.SG_T * 1e6).toFixed(0)}\times10^{-6})^2 = ${(M.SG_Z * 1e3).toFixed(3)}\ \text{mm}`)}</div>
      <p>양쪽으로 각각 이만큼이므로 두 지점은 약 4분의 1 밀리미터 떨어져 있고, 그래서 실험이 그토록 어려웠다. (그림은 갈라짐을 과장했다.)</p>
      <p>슈테른과 게를라흐는 이 결과를 보어의 궤도 “공간 양자화”의 증거로 받아들였다. 올바른 해석은 1925년에 나왔다. 사무엘 구드스미트와 조지 윌렌벡이 전자 자체가 각운동량 ħ/2를 가진다고 제안했다. 곧 <b>스핀</b>이며 양자수 <i>s</i> = ½이므로, <i>S<sub>z</sub></i> = <i>m<sub>s</sub></i>ħ이고 <i>m<sub>s</sub></i> = ±½이며 |<b>S</b>| = √(<i>s</i>(<i>s</i> + 1)) ħ = (√3/2)ħ이다.</p>`,
    cam: SG_CAM, lit: 'atoms', look: {}, scene: 'sg',
    fig: "위 또는 아래, 그 사이는 없다",
  },
  {
    kicker: '7.2', title: "스피너와 파울리 행렬", sub: "스핀을 나타내는 두 수",
    body: `      <p class="lede">스핀 ½ 상태는 <b>스피너</b>, 곧 <i>z</i>를 따라 위와 아래에 대한 두 복소 진폭이다.</p>
      <div class="eq">${tex(String.raw`\chi = a\,|{\uparrow}\rangle + b\,|{\downarrow}\rangle = \begin{pmatrix} a \\ b \end{pmatrix}, \qquad |a|^2 + |b|^2 = 1`)}</div>
      <p>스핀 성분은 볼프강 파울리의 행렬(1927)을 쓴 <b>S</b> = (ħ/2)<b>σ</b>이다.</p>
      <div class="eq">${tex(String.raw`\sigma_x = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \quad \sigma_y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}, \quad \sigma_z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}`)}</div>
      <p>각 행렬의 고윳값은 ±1이므로 각 성분은 ±ħ/2를 측정한다. 이들은 교환되지 않으므로([<i>S<sub>x</sub></i>, <i>S<sub>y</sub></i>] = <i>i</i>ħ<i>S<sub>z</sub></i>), <i>S<sub>x</sub></i>와 <i>S<sub>z</sub></i>가 동시에 확정된 스핀은 없다. <i>S<sub>x</sub></i>의 고유 상태는 다음과 같다.</p>
      <div class="eq">${tex(String.raw`|{\pm x}\rangle = \frac{1}{\sqrt2}\big(|{\uparrow}\rangle \pm |{\downarrow}\rangle\big), \qquad |\langle{\pm x}|{\uparrow}\rangle|^2 = \frac12`)}</div>
      <p>그림은 세 자석을 이어 놓았다. 첫째는 <i>z</i>를 따라 위 스핀만 남긴다(원자의 절반). 둘째는 <i>x</i>를 따라 이를 50/50으로 나누어 +<i>x</i>를 남긴다(4분의 1). 원자가 여전히 <i>z</i>를 따라 위였음을 “기억”한다면 셋째 자석은 모두를 위로 보낼 것이다. 그러나 다시 고르게 나누어 각각 8분의 1씩이 된다. <i>S<sub>x</sub></i>를 측정하면 <i>S<sub>z</sub></i>의 값이 지워지며, 교환자가 말하는 그대로이다.</p>`,
    cam: { target: [ST.seq + 0.7, 0, 0], az: 8, el: 10, dist: 46 }, lit: 'seqatoms', look: {}, scene: 'seq',
    fig: "x를 측정하면 z가 지워진다",
  },
  {
    kicker: '7.3', title: "자기장 속의 스핀", sub: "블로흐 구와 라머 세차 운동",
    body: `      <p class="lede">전체 위상을 제외하면 모든 스피너는 두 각으로 쓸 수 있다.</p>
      <div class="eq">${tex(String.raw`\chi = \cos\frac{\theta}{2}\,|{\uparrow}\rangle + e^{i\phi}\sin\frac{\theta}{2}\,|{\downarrow}\rangle`)}</div>
      <p>따라서 모든 상태는 구 위의 한 점, 곧 <b>블로흐 구</b> 위의 점이며, (θ, φ) 방향을 따라 위 스핀이다. <i>z</i>를 따라 위와 아래는 반대편 극이고, ±<i>x</i>는 적도에 놓인다. 그림의 스핀은 θ = ${M.BLOCH.th}° 기울어 있으므로 <i>z</i>를 따라 측정하면 확률 cos<sup>2</sup>30° = ${M.P_UP.toFixed(2)}로 위가 나온다.</p>
      <p><i>z</i>를 따라 자기장 <b>B</b> 속에서 에너지는 <i>H</i> = −γ<b>B</b>·<b>S</b>이고, 스핀은 <b>세차 운동</b>을 한다. θ는 고정된 채 φ가 일정하게 돌며, 그 진동수는 라머 진동수이다.</p>
      <div class="eq">${tex(String.raw`\omega = \gamma B, \qquad \frac{\gamma_e}{2\pi} = ${(M.F_E / 1e9).toFixed(1)}\ \text{GHz/T}, \qquad \frac{\gamma_p}{2\pi} = ${(M.F_P / 1e6).toFixed(2)}\ \text{MHz/T}`)}</div>
      <p>전자와 양성자 모두(크기만 같고, 전자는 반대 방향으로 돈다)에 해당한다. 위와 아래의 확률은 변하지 않고, 둘 사이의 위상만 변한다. 이것이 자기 공명이다. 1.5 T의 병원 MRI 장치는 물속 양성자를 ${(M.MRI[0] / 1e6).toFixed(1)} MHz로, 3 T에서는 ${(M.MRI[1] / 1e6).toFixed(1)} MHz로 구동한다.</p>
      <p>360° 한 바퀴를 돌면 χ가 −χ가 된다. 스피너가 제자리로 돌아오려면 720°가 필요하다. 이 부호는 스핀 하나에서는 보이지 않지만 간섭에서 드러나며, 1975년 중성자로 측정되었다.</p>`,
    cam: { target: [ST.bloch - 0.4, 0, 0], az: 20, el: 14, dist: 22 }, lit: 'spin', look: {}, scene: 'bloch',
    fig: "B를 중심으로 세차 운동하는 스핀",
  },
  {
    kicker: '7.4', title: "두 스핀과 동일 입자", sub: "단일항, 삼중항, 배타 원리",
    body: `      <p class="lede">스핀 ½ 입자 둘은 네 상태를 가진다. 합치면 둘을 맞바꿀 때 대칭인 전체 스핀 <i>S</i> = 1 <b>삼중항</b>과, 반대칭인 <i>S</i> = 0 <b>단일항</b>을 이룬다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} S = 1&: \quad |{\uparrow\uparrow}\rangle, \quad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle + |{\downarrow\uparrow}\rangle\big), \quad |{\downarrow\downarrow}\rangle \\ S = 0&: \quad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle - |{\downarrow\uparrow}\rangle\big)\end{aligned}`)}</div>
      <p>동일한 입자는 원리적으로도 구별할 수 없으므로, 둘을 맞바꾸면 상태는 부호만 바뀔 수 있다. 정수 스핀의 입자(광자, 헬륨-4 원자)는 <b>보손</b>으로 대칭이다. 반정수 스핀(전자, 양성자, 중성자)은 <b>페르미온</b>으로 반대칭이다. 상자 속 두 입자가 하나는 상태 1에, 하나는 상태 2에 있다면 다음과 같다.</p>
      <div class="eq">${tex(String.raw`\psi_\pm(x_1, x_2) = \frac{1}{\sqrt2}\big[\phi_1(x_1)\phi_2(x_2) \pm \phi_2(x_1)\phi_1(x_2)\big]`)}</div>
      <p>반대칭인 것은 <i>x</i><sub>1</sub> = <i>x</i><sub>2</sub>인 곳(그림의 대각선)에서 사라진다. 같은 스핀 상태의 페르미온은 같은 장소에서 발견되지 않으며, 둘이 같은 상태에 있다면 ψ는 완전히 사라진다. 이것이 주기율표를 만들고 물질이 붕괴하지 않게 하는 <b>파울리 배타 원리</b>(1925)이다. 보손은 반대로 한곳에 쌓인다.</p>
      <p><b>예제.</b> 두 입자가 모두 상자의 왼쪽 절반에 있을 확률은 구별 가능한 입자에서는 ¼이다. 겹침 ∫<sub>0</sub><sup><i>L</i>/2</sup>φ<sub>1</sub>φ<sub>2</sub> <i>dx</i> = 4/3π = ${M.OVL.toFixed(3)}이면, 보손은 ¼ + ${(M.OVL ** 2).toFixed(3)} = ${M.BOTH_LEFT.bose.toFixed(3)}이고, 같은 스핀의 페르미온은 ¼ − ${(M.OVL ** 2).toFixed(3)} = ${M.BOTH_LEFT.fermi.toFixed(3)}이다. 아무 힘도 없이 실질적인 인력과 척력이 생긴다.</p>`,
    cam: { target: [ST.pair, -0.6, 0], az: 0, el: 32, dist: 30 }, lit: 'fermi', look: {}, scene: 'pair',
    fig: "페르미온은 대각선을 피한다",
  },
  {
    kicker: '7.5', title: "얽힘과 벨의 정리", sub: "어떤 국소 이론도 맞출 수 없는 상관",
    body: `      <p class="lede">단일항의 두 스핀을 반대 방향으로 보낸다. 어느 쪽도 자신만의 스핀 방향이 없고, 쌍만 상태를 가진다. 같은 축을 따라 측정하면 둘은 언제나 반대이다. θ만큼 벌어진 각도에서 측정하면 다음과 같다.</p>
      <div class="eq">${tex(String.raw`E(\theta) = P_{\text{same}} - P_{\text{opposite}} = -\cos\theta`)}</div>
      <p>각자는 상대가 무엇을 하든 무작위의 50/50 열만 보므로 메시지를 보낼 수 없다. 그러나 나중에 기록을 비교하면 상관이 있다. 아인슈타인, 포돌스키, 로젠(1935)은 그러므로 결과가 이론이 빠뜨린 “숨은 변수”에 의해 미리 정해져 있어야 한다고 주장했다.</p>
      <p>존 벨(1964)은 이것을 검증할 수 있음을 보였다. 어떤 국소 숨은 변수 이론도 양쪽에 설정을 둘씩 둔 <b>CHSH 부등식</b>(1969)을 따른다.</p>
      <div class="eq">${tex(String.raw`S = \big|E(a, b) - E(a, b') + E(a', b) + E(a', b')\big| \le 2`)}</div>
      <p>양자역학에서 <i>a</i> = 0°, <i>a</i>′ = 90°, <i>b</i> = 45°, <i>b</i>′ = 135°로 하면 크기가 1/√2인 상관 넷과 다음 값이 나온다.</p>
      <div class="eq">${tex(String.raw`S = 4 \times \tfrac{1}{\sqrt2} = 2\sqrt2 = ${M.S_Q.toFixed(3)} > 2`)}</div>
      <p>그림에서 빨강 곡선은 0°, 90°, 180°를 제외한 모든 곳에서 단순한 국소 모형이 낼 수 있는 최선(파랑, 직선)에서 휘어 벗어난다. 실험은 양자역학의 편이다. 프리드먼과 클라우저(1972), 광자가 날아가는 동안 설정을 바꾼 알랭 아스페 그룹(1982), 그리고 2015년의 허점 없는 세 실험(델프트, 빈, NIST)이다. 아스페, 존 클라우저, 안톤 차일링거는 2022년 노벨상을 공동 수상했다. (광자에서는 각이 절반이 되어, 22.5° 떨어진 편광판이 45°의 역할을 한다.)</p>`,
    cam: { target: [ST.bell, 0.4, 0], az: 0, el: 6, dist: 28 }, lit: 'equantum', look: {}, scene: 'bell',
    fig: "양자역학은 어떤 국소 모형도 이긴다",
  },
];

export const PLATES = {
  oven: { text: "뜨거운 은 오븐과, 원자를 가는 빔으로 만드는 슬릿.", facts: () => [['atom', "은, 108 u"]] },
  magnet: { text: "홈이 있는 극 위의 뾰족한 극: 날카로운 모서리 근처에서 자기장이 훨씬 세므로 높이에 따라 변한다.", facts: () => [["기울기 (예)", "10 T/cm"]] },
  screen: { text: "원자가 도달하는 유리판.", facts: () => [] },
  classical: { text: "고전 물리학의 예측: 모든 기울기의 모멘트가 위에서 아래까지 모든 크기만큼 휜다.", facts: () => [] },
  atoms: { text: "날아가는 은 원자. 각각 무작위로 같은 크기만큼 위나 아래로 밀린다.", facts: s => [['launched', `${M.sgCount(s.c)}`], ['force', `${(M.SG_F * 1e21).toFixed(2)} × 10⁻²¹ N`]] },
  spots: { text: "도달하는 곳: 두 지점, 위 스핀과 아래 스핀, 각각 원자의 절반.", facts: () => [["Sz", '±ħ/2'], ["갈라짐 (예)", `${(2 * M.SG_Z * 1e3).toFixed(2)} mm`]] },
  boxes: { text: "세 슈테른–게를라흐 자석: z를 따라, x를 따라, 다시 z를 따라.", facts: () => [] },
  blocks: { text: "빔 차단: 첫 자석의 아래 빔과 둘째 자석의 −x 빔은 버려진다.", facts: () => [] },
  detectors: { text: "마지막 자석 뒤의 계수기: z를 따라 위와 아래, 같은 수.", facts: () => [['each', "원자의 ⅛"]] },
  beams: { text: "원자가 버려질수록 가늘어지는 빔: 1, ½, ¼, 그다음 ⅛과 ⅛.", facts: () => [["z 뒤", '½'], ["x 뒤", '¼'], ["z 뒤", '⅛ + ⅛']] },
  seqatoms: { text: "원자들. z를 따라 위였다가 +x가 된 것들은 마지막 자석에서 무작위로 z를 따라 위나 아래로 나온다.", facts: () => [["마지막의 P(위)", '0.5']] },
  sphere: { text: "블로흐 구: 각 점은 “그 방향을 따라 위 스핀”인 상태. 반대편 점은 반대 스핀이다.", facts: () => [] },
  bfield: { text: "z를 따른 자기장.", facts: () => [['electron', `${(M.F_E / 1e9).toFixed(1)} GHz/T`], ['proton', `${(M.F_P / 1e6).toFixed(2)} MHz/T`]] },
  trace: { text: "스핀의 경로: 기울기가 고정된 원. 돌아도 위와 아래의 확률은 고정이다.", facts: () => [['θ', `${M.BLOCH.th}°`]] },
  spin: { text: "구 위의 스핀 방향이 라머 진동수로 B를 중심으로 세차 운동한다.", facts: s => [['θ', `${M.BLOCH.th}°`], ['φ', `${(M.blochPhi(s.c) * 180 / Math.PI).toFixed(0)}°`], ['P(up)', M.P_UP.toFixed(2)]] },
  bose: { text: "대칭 상태에서 두 입자를 x₁과 x₂에서 발견할 확률: 둘이 함께 있는 대각선을 따라 가장 높다.", facts: () => [["둘 다 왼쪽 절반", M.BOTH_LEFT.bose.toFixed(3)]] },
  fermi: { text: "반대칭 상태에서도 마찬가지: 대각선을 따라 전부 0이다. 같은 스핀의 동일한 페르미온은 결코 같은 장소에 있지 않다.", facts: () => [["둘 다 왼쪽 절반", M.BOTH_LEFT.fermi.toFixed(3)]] },
  diag: { text: "직선 x₁ = x₂, 그리고 각 곡면에서 그 위를 미끄러지는 점.", facts: s => { const x = M.pairS(s.c); return [['x', `${x.toFixed(2)} L`], ['bosons', M.pairD(x, x, 1).toFixed(2)], ['fermions', M.pairD(x, x, -1).toFixed(2)]]; } },
  source: { text: "단일항 상태의 스핀 쌍 공급원: 전체 스핀이 0이므로 어느 공통 축을 따라서도 서로 반대이다.", facts: () => [] },
  alice: { text: "z를 따라 고정된 앨리스의 분석기. 그녀의 결과만으로는 무작위의 50/50 열이다.", facts: () => [['a', '0°']] },
  bob: { text: "0°에서 180°까지 오가며 돌아가는 밥의 분석기. 그의 결과만으로도 50/50이다.", facts: s => [['b', `${M.bobDeg(s.c).toFixed(0)}°`]] },
  pairs: { text: "한 번에 한 쌍. 각 결과(빨강 +, 파랑 −)는 무작위이지만, 비교하면 확률 sin²(θ/2)로 일치한다.", facts: s => { const d = M.bobDeg(s.c); return [['P(same)', (Math.sin(d * Math.PI / 360) ** 2).toFixed(2)]]; } },
  equantum: { text: "양자 상관 E(θ) = −cos θ, 현재 각도를 표시했다.", facts: s => { const d = M.bobDeg(s.c); return [['θ', `${d.toFixed(0)}°`], ['E', M.E_Q(d).toFixed(3)], ["CHSH S", M.S_Q.toFixed(3)]]; } },
  elocal: { text: "각 입자가 지침을 지니는 단순한 국소 모형: 직선. 벨의 정리에 따르면 어떤 국소 모형도 2√2에 이를 수 없다.", facts: s => { const d = M.bobDeg(s.c); return [['E', M.E_LHV(d).toFixed(3)], ["CHSH 한계", '2']] } },
};

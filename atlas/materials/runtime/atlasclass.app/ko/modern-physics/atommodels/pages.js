// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const deg = th => th * 180 / Math.PI;
const BAL = [3, 4, 5, 6].map(n => M.lineNm(2, n));
const BASE = 6.626e-34 / (0.145 * 40);                                              // a baseball's wavelength

export const PAGES = [
  {
    kicker: "5장", title: "원자", sub: "원자핵에서 양자화된 궤도, 그리고 물질파까지",
    body: `
      <p class="lede">1900년에는 원자의 속이 어떻게 생겼는지 아무도 몰랐습니다. 불과 한 세대 만에 다섯 가지 실험이 그 그림을 완성했습니다. 작고 무거운 원자핵, 날카로운 특정 파장에서만 나오는 빛, 에너지 준위, 정해진 덩어리로만 에너지를 잃는 전자, 그리고 파동처럼 회절하는 전자입니다.</p>
      <p>그림은 이 둘을 잇는 다리인 1913년 보어의 모형을 보여 줍니다. 전자는 특정한 궤도에서만 양성자 주위를 돌며, 에너지는 <i>E<sub>n</sub></i> = −13.6 eV/<i>n</i><sup>2</sup>입니다. <i>n</i> = 3에서 <i>n</i> = 2로 내려가면 ${f(M.EX3_E, 2)} eV의 광자 하나를 내놓습니다. 파장 ${f(M.EX3_L, 0)} nm의 수소 붉은 선입니다.</p>
      <p>보어의 모형이 마지막 답은 아닙니다. 양자역학은 궤도를 파동함수로 바꿔 놓습니다. 그래도 수소의 에너지는 정확히 맞히며, 여러 개념이 어떻게 맞물리는지 보여 주는 모형입니다.</p>
    `,
    cam: { target: [ST.bohr - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'photon', look: {}, scene: 'bohr',
    fig: "전자가 n = 3에서 n = 2로 내려간다",
  },
  {
    kicker: '5.1', title: "원자핵", sub: "러더퍼드 산란",
    body: `
      <p class="lede">J. J. 톰슨은 원자를 전자가 박혀 있는 양전하 공으로 그렸습니다. 그러다 1909년 가이거와 마스든이 수백 개의 원자 두께인 금박에 알파 입자를 쏘았습니다. 거의 모두 곧장 통과했지만, 약 8000개 중 1개는 90°보다 크게 튕겨 나왔습니다.</p>
      <p>퍼져 있는 전하로는 이런 일이 일어날 수 없습니다. 러더퍼드는 1911년에 양전하 전체와 질량의 거의 전부가 아주 작은 <b>원자핵</b>에 모여 있어야만 결과가 맞는다는 것을 보였습니다. 충돌 변수 <i>b</i>로 지나가는 알파 입자는 쌍곡선을 따라 밀려나 θ만큼 꺾이며, 다음이 성립합니다.</p>
      <div class="eq">${tex(String.raw`b = \frac{d}{2}\cot\frac{\theta}{2}, \qquad N(\theta) \propto \frac{1}{\sin^4(\theta/2)}`)}</div>
      <p>여기서 <i>d</i>는 정면 충돌 때의 최근접 거리로, 운동 에너지가 모두 전기 퍼텐셜 에너지로 바뀌는 지점입니다.</p>
      <p><b>예제.</b> ${M.RU.K} MeV 알파 입자(전하 2<i>e</i>)가 금(<i>Z</i> = ${M.RU.Z})을 향해 곧장 날아갑니다. <i>ke</i><sup>2</sup> = ${M.KE2} MeV·fm일 때:</p>
      <div class="eq">${tex(String.raw`d = \frac{k(2e)(${M.RU.Z}e)}{K} = \frac{(${M.KE2})(2)(${M.RU.Z})}{${M.RU.K}}\ \text{fm} = ${M.D_HEAD.toFixed(1)}\ \text{fm}`)}</div>
      <p>따라서 원자핵의 지름은 30 fm보다 작습니다(금의 반지름은 약 ${f(M.RU.R, 0)} fm). 지름이 약 0.14 nm인 원자보다 약 20,000배 작습니다. 중심에서 <i>d</i>/2 = ${f(M.EX1_B90, 1)} fm 이내로 겨냥한 알파 입자는 90°보다 크게 꺾입니다.</p>
    `,
    cam: { target: [ST.rutherford - 0.4, 0, 0], az: 0, el: 4, dist: 31 }, lit: 'alphas', look: {}, scene: 'rutherford',
    fig: "대부분의 알파 입자는 통과하고, 몇 개는 튕겨 나온다",
  },
  {
    kicker: '5.2', title: "선 스펙트럼", sub: "뤼드베리 공식",
    body: `
      <p class="lede">한 원소의 뜨거운 기체는 플랑크의 매끄러운 곡선으로 빛나지 않습니다. 몇 개의 날카로운 파장에서만 빛을 내는데, 이것이 그 원소의 지문입니다. 그리고 그 사이를 지나는 빛에서는 똑같은 파장만 흡수합니다. 수소의 가시광선 영역 선은 ${BAL.map(l => f(l, 1)).join(', ')} nm에 있습니다.</p>
      <p>1885년에 발머가 규칙을 찾았고, 뤼드베리가 이를 일반화했습니다. 수소의 모든 선은 다음 식에 맞습니다.</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = R\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right), \qquad R = 1.097\times 10^{7}\ \text{m}^{-1}`)}</div>
      <p>여기서 정수 <i>n<sub>i</sub></i> &gt; <i>n<sub>f</sub></i>입니다. <i>n<sub>f</sub></i>마다 하나의 계열이 생깁니다. <i>n<sub>f</sub></i> = 1은 자외선 영역의 라이먼 계열, 2는 가시광선 영역의 발머 계열, 3은 적외선 영역의 파셴 계열입니다. <i>n<sub>i</sub></i>가 커질수록 선들은 한계 파장 쪽으로 촘촘해집니다.</p>
      <p><b>예제.</b> 발머 계열의 첫 번째 선, <i>n<sub>i</sub></i> = 3:</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = (1.097\times10^7)\left(\frac{1}{4} - \frac{1}{9}\right) = 1.524\times 10^{6}\ \text{m}^{-1}, \qquad \lambda = ${M.HALPHA.toFixed(1)}\ \text{nm}`)}</div>
      <p>발머 계열은 <i>n<sub>i</sub></i> → ∞에서 끝납니다. λ = 4/<i>R</i> = ${f(M.BALMER_LIMIT, 1)} nm입니다. 빛에 대한 공식에 정수가 나온다는 것은 원자 안에 무언가 셀 수 있는 것이 있다는 단서였습니다.</p>
    `,
    cam: { target: [ST.spectra - 0.2, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'balmer', look: {}, scene: 'spectra',
    fig: "세 계열, 각각 한계를 향해 촘촘해진다",
  },
  {
    kicker: '5.3', title: "보어 모형", sub: "Eₙ = −13.6 eV / n²",
    body: `
      <p class="lede">궤도를 도는 전자는 가속 운동을 하므로, 고전적으로는 복사를 하면서 나선을 그리며 약 10<sup>−11</sup> s 만에 양성자로 추락해야 합니다. 보어는 이를 그냥 금지했습니다. 그의 가정은 이렇습니다. 전자는 각운동량이 ħ = <i>h</i>/2π의 정수배인 궤도에서만 움직이고, 그 궤도에서는 복사하지 않으며, 궤도 사이를 뛸 때만 <i>hf</i> = <i>E<sub>i</sub></i> − <i>E<sub>f</sub></i>인 광자를 방출하거나 흡수합니다.</p>
      <p><i>mvr</i> = <i>n</i>ħ를 쿨롱 힘 <i>mv</i><sup>2</sup>/<i>r</i> = <i>ke</i><sup>2</sup>/<i>r</i><sup>2</sup>과 결합하면:</p>
      <div class="eq">${tex(String.raw`r_n = n^2 a_0,\ \ a_0 = ${M.A0}\ \text{nm}, \qquad E_n = -\frac{13.6\ \text{eV}}{n^2}`)}</div>
      <p>바닥 상태는 <i>n</i> = 1이며, 정지한 자유 전자보다 13.6 eV 낮습니다. 이것이 수소의 이온화 에너지입니다. 이 상태에서 전자는 2.19 × 10<sup>6</sup> m/s, 즉 약 <i>c</i>/137의 속력으로 움직입니다.</p>
      <p><b>예제.</b> <i>n</i> = 3에서 <i>n</i> = 2로의 전이:</p>
      <div class="eq">${tex(String.raw`E = 13.6\left(\frac{1}{4} - \frac{1}{9}\right) = ${M.EX3_E.toFixed(2)}\ \text{eV}, \qquad \lambda = \frac{${M.HC.toFixed(0)}}{${M.EX3_E.toFixed(3)}} = ${M.EX3_L.toFixed(0)}\ \text{nm}`)}</div>
      <p>보어의 공식은 뤼드베리의 공식과 같으며, <i>R</i> = 13.6 eV/<i>hc</i> = 1.097 × 10<sup>7</sup> m<sup>−1</sup>을 끼워 맞춘 값이 아니라 유도해 낸 값으로 얻습니다. 전자가 둘 이상인 원자에는 맞지 않고 궤도 자체도 틀린 것으로 밝혀졌지만, 에너지는 양자역학에서도 살아남았습니다.</p>
    `,
    cam: { target: [ST.bohr - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'levels', look: {}, scene: 'bohr',
    fig: "궤도는 n²a₀, 준위는 −13.6/n²",
  },
  {
    kicker: '5.4', title: "프랑크–헤르츠 실험", sub: "충돌로 알아낸 에너지 준위",
    body: `
      <p class="lede">스펙트럼은 빛을 통해 준위를 보여 줍니다. 1914년 제임스 프랑크와 구스타프 헤르츠는 전자를 원자에 부딪쳐서 준위를 찾아냈습니다.</p>
      <p>뜨거운 음극에서 나온 전자는 수은 증기를 지나 전압 <i>V</i>의 격자를 향해 가속됩니다. 격자를 지난 뒤에는 작은 역방향 전압이 에너지가 너무 적게 남은 전자를 되돌려 보내므로, 판 전류는 에너지가 남은 채 도착한 전자의 수를 나타냅니다.</p>
      <p><i>V</i>가 커지면 전류도 커지다가 <i>V</i>가 ${M.FH.ex} V에 이르면 갑자기 떨어집니다. ${M.FH.ex} eV의 전자는 이제 수은 원자에 정확히 그만큼의 에너지를 주어 첫 번째 들뜬 상태로 올릴 수 있고, 그러면 남는 에너지가 없습니다. ${(2 * M.FH.ex).toFixed(1)} V에서는 두 번, ${(3 * M.FH.ex).toFixed(1)} V에서는 세 번 그렇게 할 수 있습니다. 에너지가 그보다 작은 충돌은 탄성 충돌입니다. 수은 원자는 ${M.FH.ex} eV를 받거나 아니면 아무것도 받지 않습니다.</p>
      <p>들뜬 원자는 곧 바닥 상태로 내려오며 다음 파장의 자외선을 냅니다.</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{hc}{E} = \frac{${M.HC.toFixed(0)}\ \text{eV}\cdot\text{nm}}{${M.FH.ex}\ \text{eV}} = ${M.FH_L.toFixed(0)}\ \text{nm}`)}</div>
      <p>이는 수은의 강한 253.7 nm 선입니다. 같은 에너지 간격을 충돌로도, 빛으로도 본 것입니다.</p>
    `,
    cam: { target: [ST.franck - 1.4, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'fhcurve', look: {}, scene: 'franck',
    fig: "4.9볼트마다 나타나는 감소",
  },
  {
    kicker: '5.5', title: "물질파", sub: "λ = h/p",
    body: `
      <p class="lede">파동인 빛이 입자로 이루어져 있다면, 입자도 파동일지 모릅니다. 1924년 루이 드브로이는 모든 입자에 파장이 있다고 제안했습니다.</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>이는 보어의 규칙을 설명합니다. 궤도 둘레에 정수 개의 파장이 들어맞을 때, 즉 2π<i>r</i> = <i>n</i>λ일 때 그 궤도가 허용되며, λ = <i>h</i>/<i>mv</i>를 넣으면 정확히 <i>mvr</i> = <i>n</i>ħ가 됩니다. 다른 궤도에서는 파동이 스스로와 간섭하여 상쇄됩니다.</p>
      <p><i>V</i> 볼트로 가속된 전자의 경우 <i>p</i> = √(2<i>meV</i>)이고 λ = 1.226 nm/√<i>V</i>입니다.</p>
      <p><b>예제.</b> 1927년 데이비슨과 거머는 ${M.DG.V} eV의 전자를 니켈 결정에 쏘아 ${M.DG.th}°에서 강한 반사를 발견했습니다. 예측되는 파장은</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{1.226}{\sqrt{${M.DG.V}}}\ \text{nm} = ${M.DG_L.toFixed(3)}\ \text{nm}`)}</div>
      <p>표면의 원자 줄(<i>d</i> = ${M.DG.d} nm)을 회절 격자로 보면, 이 봉우리는 <i>d</i> sin θ = λ를 만족해야 합니다. (${M.DG.d})(sin ${M.DG.th}°) = ${M.DG_LX.toFixed(3)} nm. 전자도 회절합니다.</p>
      <p>던져진 야구공(0.145 kg, 40 m/s)의 파장은 λ = ${f(BASE * 1e34, 2)} × 10<sup>−34</sup> m로, 파동 효과가 나타나기에는 턱없이 작습니다. 물질파는 원자 규모에서만 의미가 있으며, 그 영역이 양자역학의 대상입니다.</p>
    `,
    cam: { target: [ST.waves - 0.4, -0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'standing', look: {}, scene: 'waves',
    fig: "파동으로서의 전자",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  gold: { text: "크게 확대해서 그린 금 원자핵. 반지름은 약 7 fm이며 양성자 79개와 중성자 118개로 이루어져 있다.", facts: () => [['Z', `${M.RU.Z}`], ['radius', `${f(M.RU.R, 1)} fm`]] },
  closest: { text: "정면 충돌 시 최근접 거리의 원: 7.7 MeV 알파 입자가 멈추고 되돌아가는 곳.", facts: () => [['d', `${M.D_HEAD.toFixed(1)} fm`], ["K → U", `${M.RU.K} MeV`]] },
  alphas: { text: "서로 다른 충돌 변수로 쏜 알파 입자. 가까이 겨냥할수록 더 크게 꺾인다.", facts: () => [["90°가 되는 b", `${f(M.EX1_B90, 1)} fm`], ["162°가 되는 b", `${f(M.D_HEAD * 0.08, 1)} fm`]] },
  thomson: { text: "톰슨의 원자는 전하를 넓게 퍼뜨리므로, 어떤 알파 입자도 1도의 몇 분의 일보다 크게 꺾이지 않는다.", facts: () => [] },
  lyman: { text: "라이먼 계열: n = 1로 내려가는 전이, 모두 자외선 영역.", facts: s => { const n = M.SERIES[0].ns[M.spIndex(s.c)]; return [['line', `${n} → 1`], ['λ', `${M.lineNm(1, n).toFixed(1)} nm`], ['limit', `${(1e9 / M.RH).toFixed(1)} nm`]]; } },
  balmer: { text: "발머 계열: n = 2로 내려가는 전이. 처음 네 선은 가시광선이다.", facts: s => { const n = M.SERIES[1].ns[M.spIndex(s.c)]; return [['line', `${n} → 2`], ['λ', `${M.lineNm(2, n).toFixed(1)} nm`], ['limit', `${M.BALMER_LIMIT.toFixed(1)} nm`]]; } },
  paschen: { text: "파셴 계열: n = 3으로 내려가는 전이, 적외선 영역.", facts: s => { const n = M.SERIES[2].ns[M.spIndex(s.c)]; return [['line', `${n} → 3`], ['λ', `${M.lineNm(3, n).toFixed(1)} nm`], ['limit', `${(9e9 / M.RH).toFixed(1)} nm`]]; } },
  orbits: { text: "보어의 궤도 n = 1, 2, 3, 반지름은 a₀, 4a₀, 9a₀.", facts: () => [['r₁', `${M.rn(1).toFixed(4)} nm`], ['r₂', `${M.rn(2).toFixed(4)} nm`], ['r₃', `${M.rn(3).toFixed(4)} nm`]] },
  proton: { text: "양성자, 수소의 원자핵.", facts: () => [] },
  electron: { text: "정상 상태의 전자: 각운동량 nħ, 복사하지 않는다.", facts: s => { const n = M.boU(s.c) > M.BO.jump ? 2 : 3; return [['n', `${n}`], ['E', `${M.En(n).toFixed(2)} eV`], ['r', `${M.rn(n).toFixed(3)} nm`]]; } },
  photon: { text: "3 → 2 전이에서 나오는 광자: Hα 선.", facts: () => [['E', `${M.EX3_E.toFixed(3)} eV`], ['λ', `${M.EX3_L.toFixed(0)} nm`]] },
  levels: { text: "수소의 에너지 준위, Eₙ = −13.6 eV / n². 0은 정지한 자유 전자이다.", facts: () => [1, 2, 3, 4].map(n => [`E${n}`, `${M.En(n).toFixed(2)} eV`]) },
  tube: { text: "음극, 수은 증기, +V의 격자, 그리고 격자보다 조금 낮게 유지된 판.", facts: s => [['V', `${M.fhV(s.c).toFixed(1)} V`]] },
  fhelectron: { text: "관을 가로지르는 전자. 원자를 들뜨게 할 수 있을 때까지 거리에 따라 에너지가 늘어난다.", facts: s => [['excitations', `${Math.floor(M.fhV(s.c) / M.FH.ex)}`]] },
  mercury: { text: "전자의 에너지가 딱 4.9 eV일 때 충돌하는 수은 원자.", facts: () => [["첫 번째 들뜬 상태", `${M.FH.ex} eV`]] },
  uv: { text: "들뜬 원자가 내놓는 자외선 광자.", facts: () => [['λ', `${M.FH.line} nm`]] },
  fhcurve: { text: "격자 전압에 따른 판 전류: 봉우리가 4.9 V 간격으로 나타나고, 각각 뒤에 급격한 감소가 따른다.", facts: s => { const v = M.fhV(s.c); return [['V', `${v.toFixed(1)} V`], ['current', `${M.current(v).toFixed(2)} (arb.)`]]; } },
  standing: { text: "궤도를 따라 도는 드브로이 파동, 파장 n개가 정수 개로 들어 있다. 이런 경우에만 상쇄되지 않고 들어맞는다.", facts: s => [['n', `${M.dbN(s.c)}`], ['2πr', `${M.dbN(s.c)} λ`]] },
  nickel: { text: "니켈 결정의 표면.", facts: () => [['d', `${M.DG.d} nm`]] },
  beam: { text: "54 V로 가속된 전자.", facts: () => [['K', `${M.DG.V} eV`], ['λ', `${M.DG_L.toFixed(3)} nm`]] },
  lobe: { text: "각도에 따른 산란 세기(극좌표 그래프): 50°에서 봉우리가 나타나며, 이는 0.167 nm 파동의 회절이 예측하는 값과 같다.", facts: () => [['θ', `${M.DG.th}°`], ["d sin θ", `${M.DG_LX.toFixed(3)} nm`]] },
};

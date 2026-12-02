// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };

export const PAGES = [
  {
    kicker: "4장", title: "입자로서의 빛", sub: "흑체, 광전자, X선, 콤프턴 효과",
    body: `
      <p class="lede">1900년까지 빛은 파동이었습니다. 회절하고, 간섭하고, 맥스웰 방정식을 따랐습니다. 그런데 몇 가지 실험이 이에 맞지 않았습니다. 각각은 하나의 낯선 생각으로 설명되었습니다. 빛의 에너지는 덩어리, 곧 <b>광자</b>로 이루어지고, 광자 하나가 지니는 에너지는 다음과 같다는 것입니다.</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}, \qquad p = \frac{h}{\lambda}`)}</div>
      <p>여기서 플랑크 상수는 <i>h</i> = 6.626 × 10<sup>−34</sup> J·s입니다. 원자 단위로는 <i>hc</i> = ${M.HC.toFixed(0)} eV·nm이므로, ${M.EX2.lam} nm의 보라색 광자는 ${f(M.EX2_E, 2)} eV를 지닙니다.</p>
      <p>그림은 증거를 순서대로 따라갑니다. 뜨거운 물체의 빛, 금속에서 튀어나오는 전자, X선과 그 뚜렷한 한계, 당구공처럼 전자에 튕기는 X선, 그리고 물질로 변하는 광자입니다.</p>
    `,
    cam: { target: [ST.photo + 0.4, 0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'photons', look: {}, scene: 'photo',
    fig: "빛이 금속에서 전자를 떼어 낸다",
  },
  {
    kicker: '4.1', title: "흑체 복사", sub: "플랑크의 양자",
    body: `
      <p class="lede">모든 물체는 온도에 따라 정해지는 스펙트럼으로 빛납니다. 완전한 흡수체인 <b>흑체</b>는 보편적인 곡선으로 빛납니다. 뜨거운 물체는 모든 파장에서 더 밝고, 봉우리는 더 짧은 파장으로 옮겨 갑니다. 이것이 <b>빈의 법칙</b>입니다.</p>
      <div class="eq">${tex(String.raw`\lambda_{\max}T = 2.898\times 10^{-3}\ \text{m}\cdot\text{K}`)}</div>
      <p>단위 면적당 총 복사 전력은 <i>σT</i><sup>4</sup>에 비례해 늘어납니다(스테판–볼츠만 법칙, σ = 5.670 × 10<sup>−8</sup> W/m<sup>2</sup>·K<sup>4</sup>).</p>
      <p><b>예제.</b> 태양 표면은 ${M.SUN_T} K이므로 청록색 영역인 ${f(M.SUN_PEAK, 0)} nm에서 봉우리를 이루고, 제곱미터당 ${sci(M.SUN_FLUX)} W를 내보냅니다. ${M.BODY_T} K인 피부는 적외선 영역인 ${f(M.BODY_PEAK, 2)} μm에서 봉우리를 이루며, 열화상 카메라가 보는 것이 바로 이것입니다.</p>
      <p>고전 물리학은 뜨거운 공동 안에 있는 빛의 모든 모드에 에너지를 똑같이 나눠 줍니다. 짧은 파장에는 모드가 끝없이 많으므로, 자외선으로 갈수록 밝기가 한없이 커진다고 예측합니다(회색 곡선). 이것이 <b>자외선 파국</b>입니다. 1900년 플랑크는 에너지가 양자 <i>hf</i> 단위로만 교환된다고 가정해서 올바른 곡선을 얻었습니다. 짧은 파장의 양자는 쓸 수 있는 열에너지 <i>kT</i>보다 비싸서 그런 모드는 거의 들뜨지 않고, 곡선은 꺾여 내려갑니다.</p>
    `,
    cam: { target: [ST.blackbody - 0.4, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'planck', look: {}, scene: 'blackbody',
    fig: "플랑크 곡선과 자외선 파국",
  },
  {
    kicker: '4.2', title: "광전 효과", sub: "Kmax = hf − φ",
    body: `
      <p class="lede">깨끗한 금속에 빛을 비추면 전자가 튀어나옵니다. 세 가지 사실이 파동 모형으로는 설명되지 않습니다. <b>문턱 진동수</b>보다 낮으면 빛이 아무리 밝아도 전자가 나오지 않습니다. 전자의 최대 에너지는 밝기가 아니라 진동수에 따라 달라집니다. 그리고 약한 빛에서도 전자는 즉시 나옵니다.</p>
      <p>1905년 아인슈타인의 설명은 이렇습니다. 광자 하나가 전자 하나에 자기 에너지 <i>hf</i> 전부를 주고, 전자는 탈출하기 위해 적어도 <b>일함수</b> φ만큼을 써야 합니다.</p>
      <div class="eq">${tex(String.raw`K_{\max} = hf - \phi = eV_{\text{stop}}`)}</div>
      <p>빛이 밝아지면 광자가 늘어 전자가 더 많이 나오지만, 더 빠르지는 않습니다. 가장 빠른 전자를 멈추는 정지 전압 <i>V</i><sub>stop</sub>이 <i>K</i><sub>max</sub>를 알려 줍니다. 이를 <i>f</i>에 대해 그리면 어떤 금속이든 기울기가 <i>h</i>인 직선이 됩니다. 1916년 밀리컨의 <i>h</i> 측정이 바로 이것입니다.</p>
      <p><b>예제.</b> 나트륨의 φ = ${M.NA.phi} eV입니다. 문턱 진동수는 <i>f</i><sub>0</sub> = φ/<i>h</i> = ${sci(M.F0)} Hz, 파장으로는 λ = ${f(M.L0, 0)} nm입니다. ${M.EX2.lam} nm의 보라색 빛을 비추면:</p>
      <div class="eq">${tex(String.raw`E = \frac{${M.HC.toFixed(0)}\ \text{eV}\cdot\text{nm}}{${M.EX2.lam}\ \text{nm}} = ${M.EX2_E.toFixed(2)}\ \text{eV}, \qquad K_{\max} = ${M.EX2_E.toFixed(2)} - ${M.NA.phi} = ${M.EX2_K.toFixed(2)}\ \text{eV}`)}</div>
      <p>정지 전압은 ${f(M.EX2_K, 2)} V이고, 가장 빠른 전자는 ${sci(M.EX2_V, 1)} m/s로 튀어나옵니다. 650 nm(1.91 eV)의 붉은빛은 전자를 하나도 떼어 내지 못합니다.</p>
    `,
    cam: { target: [ST.photo + 0.4, 0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'kline', look: {}, scene: 'photo',
    fig: "Kmax는 밝기가 아니라 진동수에 따라 커진다",
  },
  {
    kicker: '4.3', title: "X선", sub: "광전 효과의 반대",
    body: `
      <p class="lede">X선관에서 전압 <i>V</i>로 가속된 전자가 금속 표적에 세게 부딪힙니다. 전자가 감속하면서 X선을 내놓는데, 이는 “제동 복사”를 뜻하는 <i>bremsstrahlung</i>이라는 연속 스펙트럼이며, 그 위에 표적 원자의 날카로운 선이 얹힙니다.</p>
      <p>스펙트럼은 가장 짧은 파장에서 딱 끊깁니다. 전자 하나가 운동 에너지 <i>eV</i> 전부를 광자 하나에 주는 지점입니다.</p>
      <div class="eq">${tex(String.raw`\lambda_{\min} = \frac{hc}{eV}`)}</div>
      <p><b>예제.</b> ${M.EX3.kv} kV에서 λ<sub>min</sub> = ${M.HC.toFixed(0)} eV·nm / ${M.EX3.kv * 1000} eV = ${f(M.EX3_L, 4)} nm, 즉 ${f(M.EX3_L * 1000, 1)} pm입니다. 전압을 높이면 끊기는 지점은 더 짧은 파장으로 옮겨 가지만, 구리의 선(K<sub>α</sub>는 ${M.CU.ka} nm)은 원자에 속하므로 그대로입니다.</p>
      <p>X선의 파장은 원자 간격과 비슷하므로 결정은 회절 격자처럼 작용합니다. <i>d</i> 간격으로 이어진 면들에서 반사된 X선은 추가로 2<i>d</i> sin θ만큼 더 진행하며, 이 값이 파장의 정수배일 때 보강됩니다. 이것이 <b>브래그 법칙</b>입니다.</p>
      <div class="eq">${tex(String.raw`2d\sin\theta = n\lambda`)}</div>
      <p>암염(<i>d</i> = ${M.NACL.d} nm)에 대한 구리 K<sub>α</sub>선은 1차에서 θ = ${f(M.BRAGG, 1)}°, 2차에서 ${f(M.BRAGG2, 1)}°에서 반사됩니다.</p>
    `,
    cam: { target: [ST.xray - 1.0, -0.6, 0], az: 0, el: 4, dist: 38 }, lit: 'cutoff', look: {}, scene: 'xray',
    fig: "hc/eV에서의 날카로운 끊김",
  },
  {
    kicker: '4.4', title: "콤프턴 효과", sub: "광자는 운동량을 지닌다",
    body: `
      <p class="lede">1923년 아서 콤프턴은 흑연의 약하게 묶인 전자에 X선을 산란시켰고, 산란된 X선의 파장이 각도에만 의존하는 양만큼 더 길어진다는 것을 발견했습니다. 파동은 그렇게 행동하지 않습니다. 당구공이 그렇게 행동합니다.</p>
      <p>X선을 운동량 <i>h</i>/λ인 광자로 보고 정지한 전자와 충돌한다고 생각한 뒤, 상대론적 에너지와 운동량을 보존시킵니다(3장). 결과는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\lambda' - \lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad \frac{h}{m_e c} = ${M.LC}\ \text{pm}`)}</div>
      <p><b>예제.</b> 파장 λ = ${M.EX4.lam} pm의 몰리브데넘 X선이 ${M.EX4.th}°로 산란되면 ${f(M.EX4_L2, 1)} pm가 됩니다. 에너지는 ${f(M.EX4_E, 2)} keV에서 ${f(M.EX4_E2, 2)} keV로 줄어들고, 나머지 ${f(M.EX4_K, 2)} keV는 전자가 되튀는 데 쓰입니다.</p>
      <p>이 변화량은 2<i>h</i>/<i>m<sub>e</sub>c</i> = ${f(2 * M.LC, 2)} pm를 넘지 않습니다. 그래서 가시광선에서는 눈에 띄지 않습니다. 500 nm 파장과 비교하면 100,000분의 1 수준입니다. (그림은 파장 변화를 실제보다 훨씬 크게 그렸습니다.)</p>
    `,
    cam: { target: [ST.compton - 0.3, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'scattered', look: {}, scene: 'compton',
    fig: "광자가 전자에 튕겨 나간다",
  },
  {
    kicker: '4.5', title: "쌍생성과 쌍소멸", sub: "빛에서 물질로, 그리고 다시 빛으로",
    body: `
      <p class="lede">에너지가 충분한 감마선이 원자핵 근처를 지나면 사라지면서 그 자리에 전자와 그 반입자인 <b>양전자</b>를 남길 수 있습니다. 양전자는 전자와 질량이 같고 전하는 반대이므로, 자기장에서 둘은 서로 반대 방향으로 휘어집니다(앤더슨이 1932년에 이렇게 발견했습니다).</p>
      <p>광자는 두 입자의 정지 에너지를 모두 공급해야 하므로 문턱 에너지는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`E_\gamma \ge 2m_ec^2 = ${M.THRESH.toFixed(3)}\ \text{MeV}`)}</div>
      <p><b>예제.</b> ${f(M.EX5.E, 2)} MeV 감마선은 쌍을 만들고, 둘이 나눠 갖는 운동 에너지는 ${f(M.EX5.E, 2)} − ${M.THRESH.toFixed(3)} = ${f(M.EX5_K, 3)} MeV입니다.</p>
      <p>원자핵이 필요합니다. 광자는 <i>E</i> = <i>pc</i>이지만, 질량이 있는 입자 쌍은 <i>E</i> &gt; <i>pc</i>이기 때문입니다. 빈 공간에서는 에너지와 운동량이 동시에 보존될 수 없습니다. 원자핵은 남는 운동량을 받아 가며, 가져가는 에너지는 무시할 만큼 작습니다.</p>
      <p>반대 과정도 일어납니다. 느린 양전자가 전자를 만나면 둘 다 사라지고 각각 ${f(M.ANN_E, 0)} keV의 감마선 두 개가 되어 서로 반대 방향으로 날아가므로 전체 운동량은 0으로 유지됩니다. PET 스캐너는 이 광자 쌍을 검출하여 추적자의 위치를 알아냅니다.</p>
    `,
    cam: { target: [ST.pair, 0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'pairs', look: {}, scene: 'pair',
    fig: "감마선이 전자와 양전자가 된다",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  visible: { text: "가시광선 영역, 0.38에서 0.75 μm. 6000 K 근처의 별은 이 안에서 봉우리를 이룬다.", facts: () => [['violet', "0.38 μm"], ['red', "0.75 μm"]] },
  fixed: { text: "4000, 5000, 6000 K에서의 플랑크 곡선. 각 곡선은 모든 파장에서 더 낮은 온도의 곡선보다 위에 있다.", facts: () => [["4000 K에서의 봉우리", `${M.peakUm(4000).toFixed(3)} μm`], ["6000 K에서의 봉우리", `${M.peakUm(6000).toFixed(3)} μm`]] },
  planck: { text: "현재 온도에서의 플랑크 법칙. 6000 K의 봉우리가 1이 되도록 크기를 맞췄다.", facts: s => { const T = M.bbT(s.c); return [['T', `${T.toFixed(0)} K`], ['λmax', `${M.peakUm(T).toFixed(3)} μm`], ['σT⁴', `${sci(M.SIGMA * T ** 4)} W/m²`]]; } },
  rj: { text: "레일리–진스 법칙, 고전 물리학의 답. 긴 파장에서는 맞지만 짧은 파장에서는 터무니없다. 한없이 커진다.", facts: () => [["비례하여 커진다", '1/λ⁴']] },
  wien: { text: "온도가 바뀔 때 봉우리가 그리는 경로: λmax T = 2.898 × 10⁻³ m·K.", facts: () => [["태양", `${f(M.SUN_PEAK, 0)} nm`], ['skin', `${f(M.BODY_PEAK, 2)} μm`]] },
  plate: { text: "깨끗한 나트륨 표면. 전자가 탈출하려면 일함수가 필요하다.", facts: () => [['φ', `${M.NA.phi} eV`], ['threshold', `${f(M.L0, 0)} nm`]] },
  photons: { text: "현재 진동수의 광자. 밝기와 관계없이 에너지는 hf이다.", facts: s => { const fq = M.peF(s.c); return [['f', `${(fq / 1e14).toFixed(2)} × 10¹⁴ Hz`], ['λ', `${(M.C / fq * 1e9).toFixed(0)} nm`], ['hf', `${(M.H_EV * fq).toFixed(2)} eV`]]; } },
  electrons: { text: "흡수한 광자 하나당 하나씩 나오는 광전자. 가장 빠른 전자는 Kmax = hf − φ이다.", facts: s => { const k = M.kmax(M.peF(s.c)); return [["Kmax", k > 0 ? `${k.toFixed(2)} eV` : "방출 없음"]]; } },
  kline: { text: "진동수에 따른 Kmax: 기울기가 h인 직선으로, 문턱 진동수 f₀에서 0을 지나며 −φ까지 연장했다.", facts: () => [['slope', "4.14 × 10⁻¹⁵ eV/Hz"], ['f₀', `${(M.F0 / 1e14).toFixed(2)} × 10¹⁴ Hz`]] },
  spectrum: { text: "구리 표적 관의 스펙트럼: 제동 복사와 구리의 Kα, Kβ 선.", facts: s => [['V', `${M.xrV(s.c).toFixed(1)} kV`], ["Kα", `${M.CU.ka} nm`], ["Kβ", `${M.CU.kb} nm`]] },
  cutoff: { text: "관이 만들 수 있는 가장 짧은 파장: 전자 하나의 운동 에너지 eV 전부가 광자 하나에 담긴다.", facts: s => { const kv = M.xrV(s.c); return [['V', `${kv.toFixed(1)} kV`], ['λmin', `${(M.lmin(kv) * 1000).toFixed(1)} pm`]]; } },
  crystal: { text: "암염: 나트륨 이온과 염화 이온이 0.282 nm 간격의 면을 이룬다.", facts: () => [['d', `${M.NACL.d} nm`]] },
  bragg: { text: "이웃한 면에서 반사된 두 X선. 아래쪽 X선은 2d sin θ만큼 더 진행하며(파란색), 이 값이 파장의 정수배일 때 보강된다.", facts: () => [['λ', `${M.CU.ka} nm`], ["θ, 1차", `${f(M.BRAGG, 1)}°`], ["θ, 2차", `${f(M.BRAGG2, 1)}°`]] },
  incoming: { text: "입사하는 X선 광자.", facts: () => [['λ', `${M.EX4.lam} pm`], ['E', `${f(M.EX4_E, 2)} keV`]] },
  scattered: { text: "산란된 광자. 파장이 더 길어졌다(변화는 실제보다 훨씬 크게 그렸다).", facts: s => { const a = M.coAngle(s.c), l = M.EX4.lam + M.dLam(a); return [['θ', `${a}°`], ['λ′', `${l.toFixed(2)} pm`], ['E′', `${(M.HC / l).toFixed(2)} keV`]]; } },
  electron: { text: "광자가 잃은 운동량과 에너지를 받아 튕겨 나간 전자.", facts: s => { const a = M.coAngle(s.c), l = M.EX4.lam + M.dLam(a); return [['K', `${(M.EX4_E - M.HC / l).toFixed(3)} keV`]]; } },
  shift: { text: "각도에 따른 콤프턴 이동: 정면 방향에서는 0, 90°에서는 2.43 pm, 뒤쪽 방향에서는 4.85 pm.", facts: s => { const a = M.coAngle(s.c); return [['θ', `${a}°`], ["Δλ", `${M.dLam(a).toFixed(2)} pm`]]; } },
  nucleus: { text: "무거운 원자핵. 광자 하나가 쌍에 줄 수 없는 운동량을 흡수하며, 에너지는 거의 흡수하지 않는다.", facts: () => [] },
  gamma: { text: "쌍생성 문턱 에너지를 넘는 감마선 광자.", facts: () => [['E', `${M.EX5.E.toFixed(2)} MeV`], ['threshold', `${M.THRESH.toFixed(3)} MeV`]] },
  pairs: { text: "종이 면 안쪽을 향한 자기장에서 서로 반대로 휘어지고, 에너지를 잃으며 나선을 그리는 전자(파란색)와 양전자(빨간색).", facts: () => [["각각의 정지 에너지", `${M.ME} MeV`], ["나눠 갖는 K", `${M.EX5_K.toFixed(3)} MeV`]] },
  annihilation: { text: "느린 양전자가 전자를 만난다. 둘 다 사라지고 서로 반대 방향으로 가는 광자 두 개가 된다.", facts: () => [["각 광자", `${f(M.ANN_E, 0)} keV`], ['λ', `${M.ANN_L.toFixed(2)} pm`]] },
};

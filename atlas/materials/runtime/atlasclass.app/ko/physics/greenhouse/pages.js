// The chapter, page by page (IB Physics B.2, the greenhouse effect): text on the left, and for the figure on the
// right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const exp10 = x => Math.floor(Math.log10(Math.abs(x)));
// 3.83 × 10²⁶ as HTML, and as tex
const sci = (x, n = 2) => { const e = exp10(x); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const tsci = (x, n = 2) => { const e = exp10(x); return String.raw`${(x / 10 ** e).toFixed(n)} \times 10^{${e}}`; };
const W2 = x => `${x.toFixed(0)} W/m²`;
const S = M.SUN, Ea = M.EARTH, al = Ea.albedo;

export const PAGES = [
  {
    kicker: "20장", title: "온실 효과", sub: "들어오는 복사, 나가는 복사",
    body: `
      <p class="lede">햇빛이 공기를 통과해 땅을 데웁니다. 따뜻해진 땅은 다시 적외선으로 빛을 내는데, 그 빛의 상당 부분은 우주에 닿지 못합니다. 공기 중의 몇몇 기체가 이를 흡수하고 일부를 다시 아래로 보내기 때문입니다.</p>
      <p>그림에서 빨간 구슬은 들어오는 햇빛이고, 파란 구슬은 지표에서 올라오는 적외선으로, 공기층에 붙들렸다가 위아래로 다시 방출됩니다. 지표는 공기가 전혀 없을 때보다 약 ${f(Ea.Tobs - M.T_BARE, 0)} K 따뜻해집니다.</p>
      <p>이 단원은 IB Physics를 위해 이 그림을 부분부터 쌓아 올립니다. 모든 따뜻한 물체가 복사하는 방식, 흑체 복사의 법칙, 방출률과 알베도, 지구에 닿는 햇빛, 행성의 에너지 균형, 온실 기체가 적외선을 흡수하는 방식, 그리고 온실 기체를 더 늘리면 어떻게 되는지를 다룹니다.</p>`,
    cam: { target: [ST.atmos, 0.7, 0], az: 12, el: 10, dist: 38 }, lit: 'irPaths', look: {}, scene: 'atmos',
    fig: "들어온 햇빛과 붙잡힌 적외선",
  },
  {
    kicker: "B.2 · IB 물리", title: "열복사와 흑체", sub: "따뜻한 모든 것은 빛납니다",
    body: `
      <p class="lede">절대 영도보다 높은 모든 물체는 전자기 복사를 방출합니다. 물체의 하전 입자가 열운동으로 떨리고, 가속하는 전하는 복사를 하기 때문입니다. 이것이 <b>열복사</b>입니다.</p>
      <p>더 뜨거운 물체는 더 많이, 더 짧은 파장에서 방출합니다. 수백 켈빈의 전기 레인지는 적외선으로만 빛나서 느낄 수는 있어도 볼 수는 없고, 더 가열하면 어두운 빨간색으로, 그다음 주황색으로 빛납니다. 300 K 근처의 사람, 땅, 바다는 거의 전부 적외선으로 방출합니다.</p>
      <p>물체는 자기에게 닿는 복사를 흡수하기도 합니다. <b>흑체</b>는 이상적인 물체로, 모든 파장에서 닿는 복사를 <i>전부</i> 흡수하고 하나도 반사하지 않습니다. 가능한 가장 좋은 방출체이기도 합니다. 같은 온도에서 이보다 더 복사하는 표면은 없습니다. 흑체가 내는 복사는 무엇으로 만들어졌는지가 아니라 온도에만 달려 있습니다.</p>
      <p>닫힌 공동의 벽에 뚫린 작은 구멍은 거의 흑체입니다. 들어간 빛은 안에서 튕기다가 구멍을 다시 찾기 전에 한 번 튕길 때마다 조금씩 흡수됩니다.</p>
      <p><b>예.</b> 안쪽 벽이 한 번 튕길 때마다 빛의 절반을 흡수하면, ${M.CAV.bounces}번 튕긴 뒤 남는 비율은 (½)<sup>${M.CAV.bounces}</sup> = 1/${1 / M.CAV_LEFT}, 약 ${f(100 * M.CAV_LEFT)}%입니다. 거의 아무것도 되돌아 나오지 않으므로 구멍은 검게 보입니다. 공동을 가열하면 구멍은 벽의 온도만으로 정해지는 복사로 빛납니다.</p>
      <p>태양은 약 ${S.T} K의 흑체에 가깝습니다. 약 ${Ea.Tobs} K인 지구 표면은 적외선에서 흑체처럼 행동합니다.</p>`,
    cam: { target: [ST.body + 0.2, 0.2, 0], az: 14, el: 10, dist: 26 }, lit: 'ray', look: {}, scene: 'body',
    fig: "빈 공간이 빛 한 줄기를 가둡니다",
  },
  {
    kicker: "B.2 · IB 물리", title: "슈테판–볼츠만 법칙", sub: "전력은 온도의 네제곱에 비례합니다",
    body: `
      <p class="lede">흑체가 모든 파장에 걸쳐 복사하는 총 전력은 표면적과 절대 온도의 네제곱에 비례합니다.</p>
      <div class="eq">${tex(String.raw`L = \sigma A T^4`)}</div>
      <p><i>L</i>은 방출하는 전력(별이라면 <b>광도</b>), <i>A</i>는 표면적, <i>T</i>는 켈빈 단위의 온도이며, σ = ${sci(M.SIGMA)} W m<sup>−2</sup> K<sup>−4</sup>은 <b>슈테판–볼츠만 상수</b>입니다. 네제곱은 가파릅니다. 온도를 두 배로 하면 전력은 2<sup>4</sup> = 16배가 됩니다.</p>
      <p><b>예.</b> 반지름 ${f(M.BALL.r * 100)} cm의 검은 구가 ${M.BALL.hi} K로 유지됩니다. 표면적은 4π<i>r</i><sup>2</sup> = ${f(M.BALL_A, 4)} m²이므로 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= (${tsci(M.SIGMA)})(${f(M.BALL_A, 4)})(${M.BALL.hi})^4 \\ &= ${f(M.BALL_P, 0)}\ \text{W}\end{aligned}`)}</div>
      <p>온도가 절반인 ${M.BALL.lo} K에서는 ${f(M.BALL_P_LO)} W를 복사하며, 십육분의 일입니다.</p>
      <p><b>예.</b> 태양의 반지름은 ${sci(S.R)} m이고 표면 온도는 ${S.T} K입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= \sigma (4\pi R^2) T^4 \\ &= (${tsci(M.SIGMA)})\,4\pi(${tsci(S.R)})^2(${S.T})^4 \\ &= ${tsci(M.SUN_L)}\ \text{W}\end{aligned}`)}</div>
      <p>물체는 주변에서 오는 복사도 흡수합니다. 온도 <i>T</i>의 흑체가 온도 <i>T</i><sub>s</sub>의 주변에 있으면 순수하게 σ<i>A</i>(<i>T</i><sup>4</sup> − <i>T</i><sub>s</sub><sup>4</sup>)의 비율로 전력을 잃으며, 두 온도가 같으면 0입니다.</p>`,
    cam: { target: [ST.sb - 1.2, 0.1, 0], az: 6, el: 6, dist: 32 }, lit: 'rays', look: {}, scene: 'sb',
    fig: "온도가 두 배면 방출 전력은 열여섯 배",
  },
  {
    kicker: "B.2 · IB 물리", title: "빈의 변위 법칙", sub: "더 뜨거운 물체는 더 짧은 파장에서 정점을 이룹니다",
    body: `
      <p class="lede">흑체는 모든 파장에서 똑같이 복사하지 않습니다. 스펙트럼은 짧은 파장에서 거의 0이다가 정점까지 올라간 다음 긴 꼬리로 줄어듭니다.</p>
      <p>온도가 오르면 곡선은 모든 파장에서 커지고(그 면적, 곧 1제곱미터당 총 전력이 σ<i>T</i><sup>4</sup>입니다), 정점은 더 짧은 파장으로 옮겨 갑니다. <b>빈의 변위 법칙</b>이 정점을 줍니다.</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max}\,T = b = 2.9 \times 10^{-3}\ \text{m K}`)}</div>
      <p><b>예.</b> ${S.T} K의 태양은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max} = \frac{2.9 \times 10^{-3}}{${S.T}} = ${tsci(M.LMAX_SUN)}\ \text{m} = ${f(M.LMAX_SUN * 1e9, 0)}\ \text{nm}`)}</div>
      <p>이는 가시광선 영역의 한가운데이며, 태양 전력의 대부분은 근자외선에서 근적외선 사이에 있습니다. <b>단파</b> 복사입니다.</p>
      <p>${Ea.Tobs} K인 지구 표면은 2.9 × 10<sup>−3</sup>/${Ea.Tobs} = ${f(M.LMAX_EARTH * 1e6)} µm에서 정점을 이루며, 깊은 적외선인 <b>장파</b> 복사입니다. 두 스펙트럼은 거의 겹치지 않으며, 이 차이가 온실 효과가 달려 있는 지점입니다.</p>
      <p>거꾸로 읽으면 정점이 온도를 알려 줍니다. 스펙트럼의 정점이 ${f(M.STAR_LMAX * 1e9, 0)} nm인 별은 <i>T</i> = 2.9 × 10<sup>−3</sup>/(${sci(M.STAR_LMAX, 1)}) = ${f(M.STAR_T, 0)} K로, 푸른빛이 도는 흰색입니다.</p>`,
    cam: { target: [ST.planck - 0.5, -0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'peak', look: {}, scene: 'planck',
    fig: "흑체 복사 스펙트럼",
  },
  {
    kicker: "B.2 · IB 물리", title: "방출률과 알베도", sub: "실제 표면은 덜 방출하고 일부를 반사합니다",
    body: `
      <p class="lede">실제 표면은 완벽한 흑체가 아닙니다. 두 수가 얼마나 못 미치는지 알려 줍니다. 방출에 대해서는 방출률, 반사에 대해서는 알베도입니다.</p>
      <p><b>방출률</b> <i>e</i>는 표면이 복사하는 전력을, 같은 면적의 흑체가 같은 온도에서 복사할 전력으로 나눈 값입니다. 0에서 1까지이며(흑체는 1), 슈테판–볼츠만 법칙은 다음이 됩니다.</p>
      <div class="eq">${tex(String.raw`L = e\sigma A T^4`)}</div>
      <p><b>예.</b> ${M.EM.T} K에서 흑체는 σ<i>T</i><sup>4</sup> = ${W2(M.EM_BLACK)}를 복사하고, <i>e</i> = ${f(M.EM.e, 2)}인 회색체는 ${f(M.EM.e, 2)} × ${M.EM_BLACK.toFixed(0)} = ${W2(M.EM_GREY)}을 복사합니다. 잘 흡수하는 물체는 잘 방출하는 물체입니다. 어떤 파장을 잘 흡수하는 표면은 그 파장도 잘 방출합니다.</p>
      <p><b>알베도</b> α는 표면에 닿는 복사 가운데 흡수되지 않고 산란(반사)되어 되돌아가는 비율입니다.</p>
      <div class="eq">${tex(String.raw`\alpha = \frac{\text{total scattered power}}{\text{total incident power}}`)}</div>
      <table class="data">
        <tr><th>표면</th>${M.SURF.map(s => `<td>${s.name}</td>`).join('')}</tr>
        <tr><th>알베도(일반적인 값)</th>${M.SURF.map(s => `<td>${s.a.toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p><b>예.</b> 햇빛 ${M.ALB.I} W/m²가 새로 내린 눈에 닿으면 ${f(M.SURF[0].a * M.ALB.I, 0)} W/m²를 산란하고 ${f((1 - M.SURF[0].a) * M.ALB.I, 0)} W/m²만 흡수합니다. 바다에서는 ${f((1 - M.SURF[3].a) * M.ALB.I, 0)} W/m²를 흡수합니다.</p>
      <p>지구 전체와 한 해에 걸쳐 평균한 지구의 알베도는 약 ${f(al, 2)}입니다. 구름, 얼음, 눈은 알베도를 높이고 바다와 숲은 낮춥니다. 계절, 구름의 양, 위도에 따라 달라집니다.</p>`,
    cam: { target: [ST.albedo - 1.1, -0.3, 0], az: 6, el: 10, dist: 40 }, lit: 'light', look: {}, scene: 'albedo',
    fig: "네 가지 표면, 네 가지 알베도",
  },
  {
    kicker: "B.2 · IB 물리", title: "태양 상수", sub: "구에 퍼지는 태양의 에너지",
    body: `
      <p class="lede">태양은 모든 방향으로 똑같이 전력을 내보냅니다. 거리 <i>d</i>에서는 면적 4π<i>d</i><sup>2</sup>인 구에 퍼지므로 <b>세기</b>(단위 면적당 전력, 겉보기 밝기라고도 함)는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`I = \frac{L}{4\pi d^2}`)}</div>
      <p>이것은 역제곱 법칙입니다. 두 배 멀어지면 같은 전력이 네 배의 면적을 지나가므로 세기는 사분의 일입니다.</p>
      <p><b>태양 상수</b> <i>S</i>는 대기 위에서 태양을 향한 면에 닿는, 지구와 태양의 평균 거리 ${sci(S.d, 3)} m에서의 햇빛의 세기입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}S &= \frac{${tsci(S.L)}}{4\pi(${tsci(S.d, 3)})^2} \\ &= ${f(M.S0, 0)}\ \text{W m}^{-2}\end{aligned}`)}</div>
      <p>완전한 상수는 아닙니다. 태양의 출력은 11년 주기에 걸쳐 약 0.1% 변하고, 지구의 거리는 한 해 동안 약 3% 변합니다.</p>
      <p><b>예.</b> 화성은 ${sci(M.MARS_D, 2)} m에서 공전합니다. 그곳의 햇빛 세기는 ${f(M.S_MARS, 0)} W/m²로, 지구의 ${f(M.S_MARS / M.S0, 2)}입니다. (${f(S.d / 1e11, 3)}/${f(M.MARS_D / 1e11, 2)})<sup>2</sup>.</p>`,
    cam: { target: [ST.solar - 5.2, 0.3, 0], az: 22, el: 12, dist: 30 }, lit: 'square', look: {}, scene: 'solar',
    fig: "역제곱 법칙",
  },
  {
    kicker: "B.2 · IB 물리", title: "자전하는 구 위의 햇빛", sub: "원판은 받아 내고, 구는 나누어 가집니다",
    body: `
      <p class="lede">지구는 단면, 곧 자신이 드리우는 그림자인 면적 π<i>R</i><sup>2</sup>의 원판에서 햇빛을 받습니다. 하지만 지구는 자전하므로 그 에너지는 네 배 큰 전체 표면, 곧 면적 4π<i>R</i><sup>2</sup>의 구에 나뉩니다.</p>
      <p>그래서 표면 전체와 낮과 밤에 걸쳐 평균한 햇빛의 평균 세기는 태양 상수의 사분의 일입니다.</p>
      <div class="eq">${tex(String.raw`\frac{S\,\pi R^2}{4\pi R^2} = \frac{S}{4} = \frac{${f(M.S0, 0)}}{4} = ${f(M.S_MEAN, 0)}\ \text{W m}^{-2}`)}</div>
      <p>밤쪽은 아무것도 받지 못하고, 극지방은 비스듬하게 햇빛을 받고, 태양 바로 아래의 지점은 온전한 ${f(M.S0, 0)} W/m²를 받으며, ${f(M.S_MEAN, 0)} W/m²가 평균입니다.</p>
      <p>그중 비율 α는 구름, 얼음, 지표에 의해 곧장 우주로 산란됩니다. 지구가 표면 1제곱미터당 흡수하는 양은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`(1-\alpha)\frac{S}{4} = (1 - ${f(al, 2)})(${f(M.S_MEAN, 0)}) = ${f(M.S_ABS, 0)}\ \text{W m}^{-2}`)}</div>
      <p><b>예.</b> 지구 전체(<i>R</i> = ${sci(Ea.R, 2)} m)는 <i>S</i>π<i>R</i><sup>2</sup> = ${sci(M.P_EARTH, 2)} W의 햇빛을 받습니다.</p>`,
    cam: { target: [ST.solar + 6.4, 0, 0], az: 30, el: 12, dist: 19 }, lit: 'disc', look: {}, scene: 'solar',
    fig: "원판과 구",
  },
  {
    kicker: "B.2 · IB 물리", title: "지구의 에너지 균형", sub: "들어오는 양과 나가는 양이 같습니다",
    body: `
      <p class="lede">행성의 온도는 태양에서 흡수하는 전력과 우주로 복사하는 전력이 같아지는 곳에서 정해집니다. 너무 차가우면 흡수하는 것보다 덜 복사해서 따뜻해지고, 너무 뜨거우면 더 복사해서 식습니다.</p>
      <p>표면 1제곱미터당 흡수하는 햇빛 (1 − α)<i>S</i>/4는 방출하는 적외선 <i>e</i>σ<i>T</i><sup>4</sup>과 같아야 합니다.</p>
      <div class="eq">${tex(String.raw`(1-\alpha)\frac{S}{4} = e\sigma T^4`)}</div>
      <p><b>예.</b> 지구를 대기가 없고 알베도는 같은 흑체(<i>e</i> = 1)로 다룹니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T &= \left(\frac{${f(M.S_ABS, 1)}}{${tsci(M.SIGMA)}}\right)^{1/4} \\ &= ${f(M.T_BARE, 0)}\ \text{K}\end{aligned}`)}</div>
      <p>이는 ${f(M.T_BARE - 273, 0)} °C로 행성 전체가 얼어붙은 것입니다. 측정된 평균 지표 온도는 약 ${Ea.Tobs} K(${Ea.Tobs - 273} °C)이며 ${f(Ea.Tobs - M.T_BARE, 0)} K 더 따뜻합니다. 그 차이가 대기의 온실 효과입니다.</p>
      <p>${Ea.Tobs} K의 표면은 σ<i>T</i><sup>4</sup> = ${W2(M.OUT_OBS)}을 복사하며, 흡수하는 ${W2(M.S_ABS)}보다 훨씬 많습니다. 우주에서 본 지구의 <b>유효 방출률</b>이 ${f(M.S_ABS, 0)}/${f(M.OUT_OBS, 0)} = ${f(M.E_EFF, 2)}이면 모형이 균형을 이룹니다. 표면의 적외선 중 그 비율만큼만 빠져나가는 것입니다.</p>
      <p>알베도도 중요합니다. 아무것도 반사하지 않는 지구는 이 모형에서 ${f(M.T_NOALB, 0)} K가 됩니다.</p>`,
    cam: { target: [ST.balance - 0.7, 0.1, 0], az: 4, el: 6, dist: 40 }, lit: 'trial', look: {}, scene: 'balance',
    fig: "흡수량과 방출량",
  },
  {
    kicker: "B.2 · IB 물리", title: "온실 기체가 적외선을 흡수하는 방법", sub: "알맞은 진동수로 떨리는 분자",
    body: `
      <p class="lede">건조한 공기의 99%인 질소와 산소는 적외선을 그대로 통과시킵니다. 적은 양으로 있는 몇몇 기체는 적외선을 강하게 흡수합니다. 수증기, 이산화 탄소, 메테인, 아산화 질소, 오존입니다. 이들이 <b>온실 기체</b>입니다.</p>
      <p>분자 속 원자들은 용수철처럼 움직이는 결합으로 이어져 있어서, 분자는 늘어나고 구부러지는 고유 진동수를 가집니다. 적외선은 진동하는 전기장입니다. 그 진동수가 분자의 고유 진동수와 맞고 진동이 전하를 움직이면(분자의 전기 쌍극자가 바뀌면), 전기장은 <b>공명</b>으로 진동을 일으키고 광자는 흡수됩니다.</p>
      <p>들뜬 분자는 같은 진동수의 광자를 무작위 방향으로 다시 방출하거나, 충돌로 이웃한 분자에 에너지를 넘겨 공기를 데웁니다. 어느 쪽이든 우주로 향하던 적외선은 방향이 바뀝니다.</p>
      <p>N<sub>2</sub>와 O<sub>2</sub>는 똑같은 원자 두 개로 이루어져 있어서, 늘어나도 전하가 움직이지 않으므로 이런 식으로 흡수할 수 없습니다.</p>
      <p><b>예.</b> 이산화 탄소의 굽힘 진동은 파장 ${f(M.CO2_LAM * 1e6)} µm의 적외선과 맞습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f &= \frac{c}{\lambda} = \frac{${tsci(M.C)}}{${tsci(M.CO2_LAM, 1)}} = ${tsci(M.CO2_F, 1)}\ \text{Hz} \\ E &= hf = ${tsci(M.PHOTON_E)}\ \text{J}\end{aligned}`)}</div>
      <p>${f(M.CO2_LAM * 1e6, 0)} µm는 지구 방출의 정점(${f(M.LMAX_EARTH * 1e6)} µm) 근처이며, ${f(M.LMAX_SUN * 1e9, 0)} nm에서 정점을 이루는 햇빛은 거기에 거의 아무것도 없습니다. 기체는 적외선에 걸쳐 퍼진 띠에서 흡수하며, ${f(M.WINDOW[0], 0)}에서 ${f(M.WINDOW[1])} µm 사이에는 <b>대기의 창</b>이 있어서 표면 복사의 대부분이 빠져나갑니다.</p>`,
    cam: { target: [ST.absorb - 0.8, 0.0, 0], az: 4, el: 6, dist: 38 }, lit: 'co2', look: {}, scene: 'absorb',
    fig: "CO₂ 분자의 공명",
  },
  {
    kicker: "B.2 · IB 물리", title: "온실 효과", sub: "공기가 열의 일부를 아래로 되돌려 보냅니다",
    body: `
      <p class="lede">대기는 태양의 단파 복사에는 거의 투명하지만, 지면이 내는 장파 적외선은 많이 흡수합니다. 이 차이가 지표를 따뜻하게 유지합니다.</p>
      <ul><li>햇빛은 공기를 통과해 지표에 흡수되고, 지표는 따뜻해집니다.</li>
      <li>지표는 적외선을 방출하고, 온실 기체가 그 대부분을 흡수합니다.</li>
      <li>온실 기체는 적외선을 모든 방향으로 다시 방출합니다. 일부는 우주로, 일부는 지표로 되돌아옵니다.</li>
      <li>이제 지표는 햇빛과 함께 공기가 보내는 적외선도 <i>받으므로</i>, 둘을 합친 만큼을 내보낼 때까지 따뜻해집니다.</li></ul>
      <p><b>예.</b> ${Ea.Tobs} K에서 지표는 ${W2(M.OUT_OBS)}를 방출합니다. 평형에서는 태양에서 흡수한 ${W2(M.S_ABS)}만 대기 상단을 떠날 수 있습니다. 이 단순한 모형(대류, 증발, 공기 중 햇빛 흡수는 없음)에서 지표는 대기로부터 ${f(M.OUT_OBS, 0)} − ${f(M.S_ABS, 0)} = ${f(M.BACK, 0)} W/m²를 되돌려 받아야 합니다.</p>
      <p><b>한 겹 모형.</b> 공기가 지표의 적외선을 <i>전부</i> 흡수하고 σ<i>T</i><sub>a</sub><sup>4</sup>을 위아래로 똑같이 방출한다고 합시다. 대기 상단에서 σ<i>T</i><sub>a</sub><sup>4</sup> = ${f(M.S_ABS, 0)} W/m²이므로 <i>T</i><sub>a</sub> = ${f(M.T_BARE, 0)} K입니다. 지표에서는 σ<i>T</i><sub>s</sub><sup>4</sup> = ${f(M.S_ABS, 0)} + σ<i>T</i><sub>a</sub><sup>4</sup>, 즉 두 배이므로</p>
      <div class="eq">${tex(String.raw`T_s = 2^{1/4}\,T_a = ${f(M.T_ONE, 0)}\ \text{K}`)}</div>
      <p>실제 공기는 일부 적외선을 창으로 통과시키므로, 실제 지표는 ${Ea.Tobs} K로 ${f(M.T_BARE, 0)} K와 ${f(M.T_ONE, 0)} K 사이에 있습니다. 자연 온실 효과가 없다면 지구는 얼어붙을 것입니다.</p>`,
    cam: { target: [ST.atmos + 0.3, 0.7, 0], az: 8, el: 8, dist: 36 }, lit: 'layer', look: {}, scene: 'atmos',
    fig: "들어온 햇빛, 올라갔다 되돌아오는 적외선",
  },
  {
    kicker: "B.2 · IB 물리", title: "강화된 온실 효과", sub: "기체가 늘면 표면이 더 따뜻해집니다",
    body: `
      <p class="lede">인간 활동은 자연이 제거하는 속도보다 빠르게 온실 기체를 공기 중에 더하고 있습니다. 이것이 자연 효과를 강화하는 <b>강화된 온실 효과</b>입니다.</p>
      <ul><li><b>이산화 탄소</b>: 석탄, 석유, 천연가스 연소, 시멘트 생산, 산림 파괴.</li>
      <li><b>메테인</b>: 가축, 논, 매립지, 가스정과 배관의 누출.</li>
      <li><b>아산화 질소</b>: 질소 비료.</li></ul>
      <p>산업화 이전 공기에는 CO<sub>2</sub>가 약 ${M.CO2_PRE} ppm 들어 있었습니다(빙하 코어에 갇힌 공기 방울로 측정). 마우나로아에서는 ${M.KEELING[0][0]}년에 평균 ${f(M.KEELING[0][1], 0)} ppm, ${M.KEELING[M.KEELING.length - 1][0]}년에 ${f(M.CO2_NOW, 0)} ppm으로, 산업화 이전보다 ${f(100 * M.CO2_RISE, 0)}% 높습니다.</p>
      <p>흡수하는 기체가 많아지면 우주에 닿는 적외선은 더 높고 더 차가운 공기에서 나오므로 빠져나가는 양이 줄어듭니다. 한동안 지구는 내보내는 것보다 더 많이 흡수합니다. 나가는 적외선이 다시 흡수한 햇빛과 같아질 때까지 지구는 따뜻해집니다.</p>
      <p><b>예.</b> 평형 모형에서 유효 방출률이 ${f(M.E_DROP, 2)}만큼 줄어 ${f(M.E_EFF, 3)}에서 ${f(M.E_EFF - M.E_DROP, 3)}이 되고, 흡수하는 에너지는 같은 ${f(M.S_ABS, 0)} W/m²라고 합시다.</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{${f(M.S_ABS, 1)}}{(${f(M.E_EFF - M.E_DROP, 3)})(${tsci(M.SIGMA)})}\right)^{1/4} = ${f(M.T_DROP, 1)}\ \text{K}`)}</div>
      <p>약 ${f(M.T_DROP - Ea.Tobs, 1)} K 더 따뜻합니다. 되먹임이 이를 더 바꿉니다. 따뜻한 공기는 수증기를 더 많이 품는데 수증기도 온실 기체이고, 얼음과 눈이 녹으면 알베도가 낮아져 햇빛을 더 많이 흡수합니다. 둘 다 온난화를 키웁니다.</p>`,
    cam: { target: [ST.enhanced - 1.3, 0.1, 0], az: 6, el: 6, dist: 38 }, lit: 'keeling', look: {}, scene: 'enhanced',
    fig: "증가하는 이산화 탄소",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const K = x => `${x.toFixed(0)} K`;
export const PLATES = {
  cavity: { text: "구멍이 작은 닫힌 상자입니다. 들어온 빛은 빠져나갈 길을 찾기 전에 한 번 튕길 때마다 조금씩 흡수되어, 구멍은 거의 모든 빛을 흡수합니다. 흑체입니다.", facts: () => [["도로 반사되어 나감", "거의 없음"], ["방출하는 양을 결정하는 것", "오직 온도"]] },
  ray: { text: `구멍으로 들어가는 광선입니다. 거친 안쪽 벽은 부딪힐 때마다 절반을 흡수합니다.`, facts: () => [["그려진 반사 횟수", `${M.CAV.bounces}`], ["그 뒤에 남는 양", `1/${1 / M.CAV_LEFT} = ${f(100 * M.CAV_LEFT)}%`]] },
  glow: { text: "가열하면 벽이 복사를 내고, 구멍으로 나오는 것이 흑체 복사입니다. 스펙트럼은 온도만으로 정해집니다.", facts: () => [["태양", `${S.T} K의 흑체에 가까움`]] },
  sphere: { text: `반지름 ${f(M.BALL.r * 100)} cm의 검은 구를 ${M.BALL.lo} K에서 ${M.BALL.hi} K까지 바꿔 갑니다.`, facts: s => [['T', K(M.ballT(s.c))], ["넓이 4πr²", `${f(M.BALL_A, 4)} m²`]] },
  rays: { text: "구가 복사하는 일률 σAT⁴입니다. 화살표는 온도의 네제곱에 따라 커집니다.", facts: s => [["현재 L", `${f(M.power(M.ballT(s.c), M.BALL_A), 1)} W`], [`${M.BALL.lo} K에서`, `${f(M.BALL_P_LO)} W`], [`${M.BALL.hi} K에서`, `${f(M.BALL_P, 0)} W`]] },
  t4: { text: "온도에 따른 단위 넓이당 일률 σT⁴입니다. T가 두 배가 될 때마다 16배가 됩니다.", facts: s => [['T', K(M.ballT(s.c))], ['σT⁴', `${f(M.power(M.ballT(s.c)), 0)} W/m²`]] },
  visible: { text: "눈에 보이는 파장의 범위, 0.38 µm(보라)에서 0.75 µm(빨강)까지입니다.", facts: () => [["태양의 최고점", `${f(M.LMAX_SUN * 1e9, 0)} nm, 가시광선 안`]] },
  fixed: { text: "4000, 5000, 6000 K의 흑체 스펙트럼을 같은 눈금으로 그렸습니다. 더 뜨거운 곡선이 모든 파장에서 더 높습니다.", facts: () => M.PL.fixed.map(T => [`${T} K에서 정점`, `${f(M.lmax(T) * 1e9, 0)} nm`]) },
  live: { text: "온도가 오르내리는 흑체입니다. 뜨거워지면 곡선 전체가 올라가고 정점이 왼쪽으로 옮겨 갑니다.", facts: s => [['T', K(M.plT(s.c))], ['λmax', `${f(M.lmax(M.plT(s.c)) * 1e9, 0)} nm`]] },
  peak: { text: "세기가 최대인 파장으로, 빈의 법칙에서 나옵니다. λmax = 2.9 × 10⁻³ m K / T.", facts: s => [['λmax', `${f(M.lmax(M.plT(s.c)) * 1e9, 0)} nm`], ["λmax T", "2.9 × 10⁻³ m K"]] },
  light: { text: `같은 햇빛이 네 표면에 닿습니다. 튕겨 나가는 구슬은 산란된 몫, 곧 알베도이고 나머지는 흡수됩니다.`, facts: () => [["각각에 입사하는 양", `${M.ALB.I} W/m²`]] },
  ...Object.fromEntries(M.SURF.map(s => [s.key, { text: `${s.name[0].toUpperCase()}${s.name.slice(1)}: 알베도 ${s.a.toFixed(2)}. 아래 막대는 흡수된 몫입니다.`, facts: () => [['scattered', `${f(s.a * M.ALB.I, 0)} W/m²`], ['absorbed', `${f((1 - s.a) * M.ALB.I, 0)} W/m²`]] }])),
  black: { text: `${M.EM.T} K의 흑체: 방출률 1로, 그 온도에서 표면이 복사할 수 있는 최대입니다.`, facts: () => [['σT⁴', W2(M.EM_BLACK)]] },
  grey: { text: `같은 ${M.EM.T} K의 회색체: 방출률 ${f(M.EM.e, 2)}이므로 흑체 일률의 그 비율만큼 복사합니다.`, facts: () => [['eσT⁴', W2(M.EM_GREY)]] },
  sun: { text: "태양은 일률을 모든 방향으로 똑같이 복사합니다.", facts: () => [['luminosity', `${sci(S.L)} W`], ["표면 온도", `${S.T} K`]] },
  fronts: { text: "반지름이 커지는 구면을 지나는 태양의 일률입니다. 같은 일률이 더 넓은 면적에 퍼지므로 세기는 낮아집니다.", facts: () => [['I', 'L/4πd²']] },
  square: { text: "거리 d에서 정사각형 하나를 지나는 광선은 2d에서는 같은 크기의 정사각형 네 개를 지납니다. 세기는 사분의 일입니다.", facts: () => [["거리 d에서", 'I'], ["2d에서", 'I/4'], ["3d에서", 'I/9']] },
  earth: { text: "햇빛 속에서 자전하는 지구입니다. 낮과 밤이 햇빛을 받는 쪽이 받은 양을 나눠 가집니다.", facts: () => [["태양 상수 S", W2(M.S0)], ["구 전체에 대한 평균, S/4", W2(M.S_MEAN)]] },
  disc: { text: "지구의 그림자입니다. 햇빛을 막는 넓이 πR²는 구 표면적 4πR²의 사분의 일입니다.", facts: () => [["가로채는 전력", `${sci(M.P_EARTH, 2)} W`]] },
  planet: { text: "알베도는 있지만 대기가 없는 지구를 임의의 온도로 놓고, 어느 쪽으로 변할지 봅니다.", facts: s => [['T', K(M.balT(s.c))]] },
  inflow: { text: `구 전체로 평균한 햇빛 S/4입니다. ${f(100 * al, 0)}%는 산란되고(알베도), 나머지는 흡수됩니다.`, facts: () => [['S/4', W2(M.S_MEAN)], ["흡수량, (1 − α)S/4", W2(M.S_ABS)]] },
  outflow: { text: "표면이 방출하는 적외선으로, 흑체라면 σT⁴입니다. 온도에 따라 가파르게 커집니다.", facts: s => [['σT⁴', W2(M.power(M.balT(s.c)))]] },
  absLine: { text: "단위 넓이당 흡수하는 일률입니다. 행성의 온도에 좌우되지 않습니다.", facts: () => [["(1 − α)S/4", W2(M.S_ABS)]] },
  emitCurve: { text: "온도 T의 흑체가 단위 넓이당 방출하는 일률입니다.", facts: () => [["255 K에서", W2(M.power(255))], [`${Ea.Tobs} K에서`, W2(M.OUT_OBS)]] },
  eq: { text: "두 곡선이 만나는 곳은 흡수량과 방출량이 같은 점입니다. 대기가 없다면 지구는 여기에서 안정됩니다.", facts: () => [['T', `${f(M.T_BARE, 1)} K`], ['observed', `${Ea.Tobs} K`]] },
  trial: { text: "임의의 온도에서 흡수량과 방출량의 차이, 곧 알짜 일률입니다. 평형보다 낮으면 안쪽으로 향해 행성이 따뜻해지고, 높으면 바깥쪽으로 향해 식습니다.", facts: s => [['T', K(M.balT(s.c))], ["순유입", `${f(M.net(M.balT(s.c)), 0)} W/m²`]] },
  co2: { text: "O=C=O. 굽힘 진동에서 탄소는 한쪽으로, 산소는 반대쪽으로 움직여 분자의 전기 쌍극자가 진동하므로 그 진동수의 적외선을 흡수할 수 있습니다.", facts: () => [["굽힘 공명", `${f(M.CO2_LAM * 1e6)} µm`], ['frequency', `${sci(M.CO2_F, 1)} Hz`]] },
  n2: { text: "N≡N. 같은 원자 둘이라 결합이 늘어나도 전하가 움직이지 않으므로 적외선은 그대로 지나갑니다.", facts: () => [["적외선을 흡수할까요?", 'no']] },
  photons: { text: "지면에서 올라오는 적외선 광자입니다. 진동에 맞는 광자는 흡수되고, 분자는 더 세게 진동하다가 무작위 방향으로 광자를 다시 방출합니다.", facts: () => [["광자 에너지 hf", `${sci(M.PHOTON_E)} J`]] },
  spectrum: { text: `${Ea.Tobs} K의 표면이 방출하는 적외선을 파장에 따라 나타낸 것으로, ${f(M.LMAX_EARTH * 1e6, 0)} µm 근처에서 정점을 이룹니다.`, facts: () => [['λmax', `${f(M.LMAX_EARTH * 1e6)} µm`]] },
  bands: { text: "온실 기체의 주된 흡수 띠(근삿값)입니다. 띠 사이의 대기의 창으로 복사가 빠져나갑니다.", facts: () => M.BANDS.filter((b, i) => i !== 5).map(b => [b.gas, `${f(b.a)}–${f(b.b)} µm`]) },
  ground: { text: "표면은 햇빛과 공기가 보내는 적외선을 흡수하고, 288 K 근처의 흑체로 복사합니다.", facts: () => [['σT⁴', W2(M.OUT_OBS)]] },
  layer: { text: "대기는 햇빛에는 거의 투명하지만, 온실 기체가 적외선 대부분을 흡수해 위아래로 다시 방출합니다.", facts: () => [["지표로 돌아옴", W2(M.BACK)], ["불투명한 층 하나일 때의 값", `${f(M.T_ONE, 0)} K`]] },
  sunIn: { text: "단파 햇빛이 공기를 통과해 표면에 닿습니다.", facts: () => [["m²당 흡수량", W2(M.S_ABS)]] },
  irPaths: { text: "장파 적외선은 표면에서 올라가 공기에 흡수되고 양쪽으로 다시 방출됩니다. 일부는 창을 통해 곧바로 빠져나갑니다.", facts: () => [["표면이 방출하는 양", W2(M.OUT_OBS)], ["우주에 도달하는 양", W2(M.S_ABS)]] },
  space: { text: "대기의 상단입니다. 평형에서는 여기서 나가는 양이 흡수한 햇빛과 같습니다.", facts: () => [['out', W2(M.S_ABS)]] },
  keeling: { text: "하와이 마우나로아 관측소의 연평균 CO₂로, 1958년부터 계속 측정되었습니다(NOAA).", facts: s => [['year', `${M.enhYear(s.c).toFixed(0)}`], ['CO₂', `${M.co2At(M.enhYear(s.c)).toFixed(0)} ppm`]] },
  pre: { text: "남극 빙하에 갇힌 오래된 공기 방울로 알아낸 산업화 이전의 수준입니다.", facts: () => [['CO₂', `${M.CO2_PRE} ppm`], [`${M.KEELING[M.KEELING.length - 1][0]}만큼 상승`, `${f(100 * M.CO2_RISE, 0)}%`]] },
  column: { text: "공기 기둥입니다. CO₂가 쌓이면 표면의 적외선을 더 많이 흡수하고 일부를 아래로 다시 방출합니다.", facts: s => [['CO₂', `${M.co2At(M.enhYear(s.c)).toFixed(0)} ppm`]] },
  thermo: { text: "나가는 적외선이 흡수한 햇빛과 다시 균형을 이룰 때까지 표면이 따뜻해집니다.", facts: () => [["e가 0.01 줄어듭니다", `T가 ${f(M.T_DROP - Ea.Tobs, 1)} K 상승`]] },
};

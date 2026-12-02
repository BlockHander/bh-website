// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const r0 = x => f(x, 0);
const S = M.SCH, G = M.GRIF, K = M.KX, CH = M.CHARPY, FT = M.FAT;
const hp100 = M.hallPetch(M.HP_D[0]), hp10 = M.hallPetch(M.HP_D[1]);
const steelKnee = M.lifeAt(M.SN.steel.limit, 'steel');

export const PAGES = [
  {
    kicker: "4장", title: "강화와 파괴", sub: "슬립, 파괴, 피로, 크리프",
    body: `
      <p class="lede">길이가 1밀리미터인 균열 하나가, 걸리는 하중의 몇 배를 견디도록 만든 판도 무너뜨릴 수 있습니다. 왜 그럴까요?</p>
      <p>힘의 선은 물이 수로를 흐르듯 하중을 받는 판을 지나갑니다. 균열은 그 선이 건널 수 없는 틈이어서, 선들이 균열 끝(빨간색) 주위로 몰리고, 그곳의 응력은 판이 전체적으로 받는 응력보다 훨씬 커집니다. 그림은 날카로운 균열이 있는 판을 잡아당깁니다.</p>
      <p>이 단원은 두 부분으로 나뉩니다. 첫째는 금속이 슬립으로 소성 변형하는 방식과, 슬립을 더 어렵게 만드는 방법인 결정립 미세화, 합금화, 냉간 가공, 그리고 열이 냉간 가공의 효과를 없애는 과정입니다. 둘째는 재료가 파괴되는 방식으로, 파괴와 균열 끝의 응력, 파괴 인성, 충격 시험과 연성-취성 천이, 반복 하중에 의한 피로, 고온에서의 크리프를 다룹니다.</p>`,
    cam: { target: [SC.crack, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'flow', look: {}, scene: 'crack',
    fig: "균열 주위의 힘의 선",
  },
  {
    kicker: '4.1', title: "슬립계", sub: "전위가 움직이는 면과 방향",
    body: `
      <p class="lede">금속은 <b>슬립</b>으로 소성 변형합니다. 원자면 전체가 전위 하나씩 차례로 서로 미끄러지는 것입니다(2장). 그림은 단결정을 잡아당기고, 그 조각들이 기울어진 면을 따라 미끄러지는 모습을 보여 줍니다.</p>
      <p>슬립은 아무 면에서나 일어나지 않습니다. 원자가 가장 촘촘하게 배열된 면, 그리고 그 면 안에서도 가장 촘촘한 방향, 즉 원자가 움직여야 할 거리가 가장 짧은 방향을 선호합니다. 한 면과 그 면 안의 한 방향을 합쳐 <b>슬립계</b>라고 합니다.</p>
      <table class="data"><tr><th>구조</th><th>예</th><th>면</th><th>방향</th><th>슬립계 수</th></tr>
        ${M.SLIP.map(([s, ex, p, d, n]) => `<tr><td>${s}</td><td>${ex}</td><td>${p}</td><td>${d}</td><td>${n}</td></tr>`).join('')}</table>
      <p>FCC와 BCC 금속은 슬립계가 12개 이상이므로(BCC는 다른 면에서도 슬립합니다), 거의 어떤 방향의 결정립이든 슬립할 준비가 된 슬립계를 갖고 있어 대체로 연성이 큽니다. HCP 금속은 3개의 슬립계가 있는 기저면에서만 쉽게 슬립하며, 더 잘 부서지는 경향이 있습니다.</p>`,
    cam: { target: [SC.slip, 0, 0], az: 18, el: 10, dist: 30 }, lit: 'slipband', look: {}, scene: 'slip',
    fig: "슬립하는 단결정",
  },
  {
    kicker: '4.2', title: "분해 전단 응력", sub: "하중 중에서 슬립계 방향 성분만이 밀어 줍니다",
    body: `
      <p class="lede">전위는 전단에 의해 움직이지만, 인장 시험은 막대를 곧게 잡아당깁니다. 그 당김 중에서 슬립계에 전단으로 작용하는 부분이 <b>분해 전단 응력</b>입니다.</p>
      <div class="eq">${tex(String.raw`\tau_R = \sigma\cos\varphi\cos\lambda`)}</div>
      <p>φ는 하중과 슬립면의 법선(빨간색) 사이의 각, λ는 하중과 슬립 방향(파란색) 사이의 각입니다. 곱 cos φ cos λ를 <b>슈미트 인자</b>라고 하며, 가능한 최댓값은 φ = λ = 45°일 때의 ${f(M.SCHMID_MAX, 1)}입니다. 어떤 슬립계에서 τ<sub><i>R</i></sub>가 금속의 고유한 성질인 <b>임계 분해 전단 응력</b> τ<sub>crss</sub>에 도달하면 슬립이 시작됩니다.</p>
      <p><b>예제.</b> BCC 철 결정을 [010] 방향으로 σ = ${S.sigma} MPa로 잡아당깁니다. 슬립은 (110)면에서 [1̄11] 방향으로 일어나며 τ<sub>crss</sub> = ${S.crss} MPa입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\cos\varphi &= \frac{(0,1,0)\cdot(1,1,0)}{1\cdot\sqrt2} = ${f(M.COS_PHI, 3)}\quad(\varphi = ${r0(M.PHI)}^\circ)\\ \cos\lambda &= \frac{(0,1,0)\cdot(-1,1,1)}{1\cdot\sqrt3} = ${f(M.COS_LAM, 3)}\quad(\lambda = ${f(M.LAM, 1)}^\circ)\\ \tau_R &= (${S.sigma})(${f(M.COS_PHI, 3)})(${f(M.COS_LAM, 3)}) = ${f(M.TAU_R, 1)}\ \text{MPa}\end{aligned}`)}</div>
      <p>이 값은 τ<sub>crss</sub>보다 작으므로 이 하중으로는 결정이 슬립하지 않습니다. σ가 τ<sub>crss</sub>/(cos φ cos λ) = ${f(M.SIGMA_Y, 1)} MPa에 이르면 슬립이 시작되며, 이것이 이 결정의 항복 강도입니다.</p>`,
    cam: { target: [SC.slip + 0.6, 0.4, 0], az: 0, el: 6, dist: 27 }, lit: 'angles', look: { angles: 1 }, scene: 'slip',
    fig: "슈미트 각 φ와 λ",
  },
  {
    kicker: '4.3', title: "결정립 크기에 의한 강화", sub: "결정립계는 전위를 막습니다",
    body: `
      <p class="lede">금속을 더 강하게 만드는 공학자의 원칙은 전위가 움직이기 어렵게 만드는 것입니다. 첫 번째 방법은 결정립을 작게 하는 것입니다.</p>
      <p>결정립계에 이른 전위는 다른 방향으로 놓인 결정을 만나며, 그 슬립면은 경계를 넘어 이어지지 않습니다. 전위는 경계에 쌓이고, 단위 부피당 경계가 많을수록 소성 흐름을 유지하는 데 필요한 응력이 커집니다. 많은 금속이 <b>홀–페치 식</b>을 따릅니다.</p>
      <div class="eq">${tex(String.raw`\sigma_y = \sigma_0 + k_y\,d^{-1/2}`)}</div>
      <p><i>d</i>는 평균 결정립 지름이고, σ<sub>0</sub>와 <i>k<sub>y</sub></i>는 금속에 따른 상수입니다. σ<sub>0</sub> = ${M.HP.s0} MPa, <i>k<sub>y</sub></i> = ${M.HP.ky} MPa·m<sup>½</sup>인 가상의 황동에서 결정립을 ${M.HP_D[0] * 1e6} µm에서 ${M.HP_D[1] * 1e6} µm로 미세화하면 항복 강도가 ${r0(hp100)}에서 ${r0(hp10)} MPa로 올라갑니다(파란색 점).</p>
      <p>다른 대부분의 강화 방법과 달리, 결정립 미세화는 인성도 함께 높이는 경우가 많습니다. 결정립 미세화는 응고 속도를 조절하거나, 소성 변형 후 열처리를 하여 이룹니다(4.5).</p>`,
    cam: { target: [SC.hp, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'hpline', look: {}, scene: 'hp',
    fig: "결정립 크기에 따른 항복 강도",
  },
  {
    kicker: '4.4', title: "고용 강화와 변형 경화", sub: "합금화와 냉간 가공",
    body: `
      <p class="lede">전위를 막는 방법이 두 가지 더 있습니다. 전위의 길목에 다른 원자를 두거나, 금속을 전위로 가득 채워 전위끼리 서로 막게 하는 것입니다.</p>
      <p><b>고용 강화.</b> 크기가 다른 용질 원자는 주위의 격자를 변형시킵니다(2장). 전위 자신의 변형장이 용질의 변형장과 짝을 이루면 에너지가 낮아지므로, 용질이 전위에 모여 전위를 붙잡습니다. 순수한 금속은 거의 항상 합금보다 무릅니다. 구리에 니켈을 넣으면 항복 강도와 인장 강도가 모두 올라갑니다.</p>
      <p><b>변형 경화</b>(냉간 가공)는 인장 시험에서 보았던 강화로, 녹는점보다 한참 낮은 온도에서 소성 변형을 시키는 것입니다. 변형은 전위를 늘립니다. 풀림 처리한 금속에서는 mm<sup>3</sup>당 전위선 길이가 약 10<sup>${Math.log10(M.RHO.annealed)}</sup> mm이지만, 심하게 가공한 금속에서는 약 10<sup>${Math.log10(M.RHO.worked)}</sup>에 이르며, 전위들은 서로 엉킵니다(빨간색, 롤을 지난 뒤). 냉간 가공의 정도는 단면적의 변화로 나타냅니다.</p>
      <div class="eq">${tex(String.raw`\%\text{CW} = \frac{A_0 - A_d}{A_0}\times100`)}</div>
      <p><b>예제.</b> 지름 ${M.CW.d0} mm의 구리 봉을 ${M.CW.dd} mm로 인발합니다. 원형 단면에서 면적은 지름의 제곱에 비례하므로 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\%\text{CW} = \frac{${M.CW.d0}^2 - ${M.CW.dd}^2}{${M.CW.d0}^2}\times100 = ${f(M.CW_PCT, 1)}\%`)}</div>
      <p>냉간 가공은 연성을 희생하는 대신 강도와 경도를 얻게 해 줍니다.</p>`,
    cam: { target: [SC.cold, 0, 0], az: 18, el: 16, dist: 34 }, lit: 'disloc', look: {}, scene: 'cold',
    fig: "냉간 압연이 전위를 늘립니다",
  },
  {
    kicker: '4.5', title: "회복, 재결정, 결정립 성장", sub: "열이 냉간 가공의 효과를 없앱니다",
    body: `
      <p class="lede">냉간 가공한 금속을 가열하면 저장된 변형 에너지가 세 단계에 걸쳐 방출됩니다.</p>
      <p><b>회복.</b> 원자가 더 쉽게 확산하고, 전위가 에너지가 더 낮은 배열로 재배치되며, 내부 응력 일부가 풀립니다. 결정립은 그대로 보이고, 전기 전도도와 열전도도가 되돌아옵니다.</p>
      <p><b>재결정.</b> 변형된 결정립 안에서 변형이 없는 새 결정립이 핵을 이루고(그림의 빨간색) 자라서 기존 결정립을 모두 대체합니다. 강도와 경도는 풀림 처리한 값 쪽으로 떨어지고 연성이 돌아옵니다. <b>재결정 온도</b>는 이 과정이 약 한 시간 안에 끝나는 온도로, 보통 켈빈 온도로 나타낸 녹는점의 3분의 1에서 2분의 1입니다(순수한 금속은 약 0.3, 일부 합금은 최대 0.7).</p>
      <table class="data"><tr><th>금속</th><th><i>T<sub>R</sub></i> (°C)</th><th><i>T<sub>m</sub></i> (°C)</th></tr>
        ${M.TRX.map(([n, tr, tm]) => `<tr><td>${n}</td><td>${tr < 0 ? '−' + -tr : tr}</td><td>${tm}</td></tr>`).join('')}</table>
      <p>납은 상온보다 낮은 온도에서 재결정하므로 상온에서는 냉간 가공을 할 수 없습니다. <i>T<sub>R</sub></i>보다 높은 온도에서 변형시키는 것을 <b>열간 가공</b>이라고 하며, 이때 금속은 내내 무르고 연성이 큰 상태를 유지합니다.</p>
      <p><b>결정립 성장.</b> 뜨거운 상태로 더 오래 두면 큰 결정립이 작은 결정립을 잡아먹으며 자라, 결정립계의 총면적이 줄어듭니다. 결정립이 클수록 금속은 약해지므로(4.3) 풀림 시간을 조절합니다.</p>`,
    cam: { target: [SC.anneal, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'newgrains', look: {}, scene: 'anneal',
    fig: "가공된 결정립을 대체하는 새 결정립",
  },
  {
    kicker: '4.6', title: "균열", sub: "연성 파괴와 취성 파괴, 그리고 균열 끝의 응력",
    body: `
      <p class="lede"><b>파괴</b>는 응력을 받아 조각으로 갈라지는 것입니다. 큰 소성 변형과 느린 균열 성장을 보이는 <b>연성</b> 파괴와, 변형이 거의 없고 균열이 빠르게 달리는 <b>취성</b> 파괴의 두 종류가 있습니다.</p>
      <p>연성 파괴는 미리 경고를 주고, 훨씬 많은 에너지를 흡수합니다. 연성 금속은 목(neck)이 생기고, 목 안에 작은 공동이 생겨 이어져 균열이 되며, 마지막 남은 고리 모양의 금속이 약 45°로 전단됩니다. 이것이 <b>컵-원뿔</b> 파괴입니다. 취성 파괴는 결정립을 가로지르거나(입내 파괴, 벽개면을 따라) 결정립계를 따라(입계 파괴) 일어나며, 단면이 평평합니다.</p>
      <p>취성 재료의 측정된 파괴 강도는 원자 결합이 허용할 값보다 훨씬 낮은데, 실제 재료에는 모두 미세한 결함이 있기 때문입니다. 길이가 <i>a</i>(표면 균열이거나 내부 균열의 절반)이고 끝 반지름이 ρ<sub><i>t</i></sub>인 타원형 균열의 끝에서는 응력이 다음 값까지 올라갑니다.</p>
      <div class="eq">${tex(String.raw`\sigma_m = 2\sigma_0\left(\frac{a}{\rho_t}\right)^{1/2}`)}</div>
      <p>여기서 σ<sub>0</sub>는 가해진 응력입니다. 깊이 ${G.a} mm, 끝 반지름 ${G.rho * 1000} µm인 가상의 표면 균열에 ${G.s0} MPa이 걸리면 <b>응력 집중 계수</b>는 <i>K<sub>t</sub></i> = σ<sub><i>m</i></sub>/σ<sub>0</sub> = ${r0(M.KT)}이고, 균열 끝은 ${r0(M.SIGMA_TIP)} MPa을 받습니다. 연성 금속에서는 균열 끝이 항복하여 뭉툭해지므로 응력 집중이 줄어들지만, 취성 재료에서는 그렇지 못합니다.</p>`,
    cam: { target: [SC.crack, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'tips', look: {}, scene: 'crack',
    fig: "균열 끝에 집중되는 응력",
  },
  {
    kicker: '4.7', title: "파괴 인성", sub: "재료가 견딜 수 있는 균열의 크기",
    body: `
      <p class="lede">모든 구조물에는 균열이 있습니다. 문제는 그 균열이 자라느냐입니다. <b>파괴 인성</b>이 그 답을 줍니다.</p>
      <p>균열 끝 근처의 응력이 임계 수준을 넘으면 균열이 자라며, 이는 응력과 균열 길이의 임계 조합을 줍니다.</p>
      <div class="eq">${tex(String.raw`K_c = Y\sigma_c\sqrt{\pi a}`)}</div>
      <p><i>Y</i>는 균열과 부품의 형상에 따라 정해지는 1 가까운 수입니다. 끝부분의 재료가 옆으로 수축할 수 없을 만큼 두꺼운 판(<b>평면 변형률</b>)에서는 <i>K<sub>c</sub></i>가 가장 낮은 값에 이르며, 이것이 재료의 성질인 <b>평면 변형률 파괴 인성</b> <i>K</i><sub>Ic</sub>입니다.</p>
      <table class="data"><tr><th>재료</th><th><i>K</i><sub>Ic</sub> (MPa√m)</th></tr>
        ${M.KIC.map(([n, k]) => `<tr><td>${n}</td><td>${k}</td></tr>`).join('')}</table>
      <p><b>예제.</b> <i>K</i><sub>Ic</sub> = ${K.Kic} MPa√m, σ<sub><i>y</i></sub> = ${K.sy} MPa인 가상의 알루미늄 합금으로 만든 넓은 판을 항복 강도의 ${r0(K.frac * 100)}%인 ${f(K.s, 1)} MPa을 견디도록 설계하고, <i>Y</i> = ${K.Y}이라고 합시다. 이 판이 견디는 가장 긴 표면 균열은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`a_c = \frac{1}{\pi}\left(\frac{K_{Ic}}{Y\sigma}\right)^2 = \frac{1}{\pi}\left(\frac{${K.Kic}}{${f(K.s, 1)}}\right)^2 = ${f(M.KX_A * 1000, 1)}\ \text{mm}`)}</div>
      <p>그래프에서 <i>a<sub>c</sub></i>의 왼쪽에 있는 균열은 설계 응력에서 안전하고(파란색), 그보다 긴 균열은 자랍니다. 검사에서는 그보다 짧은 균열까지 모두 찾아내야 합니다.</p>`,
    cam: { target: [SC.kic, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'critical', look: {}, scene: 'kic',
    fig: "임계 균열 길이",
  },
  {
    kicker: '4.8', title: "충격 시험", sub: "샤르피 시험과 연성-취성 천이",
    body: `
      <p class="lede">인장 시험에서는 휘어지던 일부 강철이 추운 날 충격을 받으면 산산조각 납니다. 충격 시험이 이를 잡아냅니다.</p>
      <p><b>샤르피 시험</b>에서는 무거운 진자를 높이 <i>h</i><sub>0</sub>에서 놓아 내려오게 하고, 호의 맨 아래에서 노치가 있는 막대를 부숩니다. 막대가 흡수한 에너지는 진자가 잃은 에너지이며, 진자는 <i>h<sub>f</sub></i>까지만 올라갑니다.</p>
      <div class="eq">${tex(String.raw`E = mg(h_0 - h_f)`)}</div>
      <p>가상의 ${CH.m} kg 해머를 ${CH.h0} m에서 떨어뜨렸더니 파단 후 ${M.CH_HF} m까지 올라갔다면 <i>E</i> = (${CH.m})(${CH.g})(${f(CH.h0 - M.CH_HF, 1)}) = ${r0(M.CH_E)} J입니다.</p>
      <p>여러 온도에서 시험을 반복하면 오른쪽의 곡선을 얻습니다. 저강도 강철을 비롯한 BCC 금속은 <b>연성-취성 천이</b>를 보입니다. 어떤 온도 범위보다 높으면 질기고, 낮으면 부서지기 쉽습니다. 알루미늄과 구리 합금 같은 FCC 금속은 연성을 유지하며 천이를 보이지 않습니다. 제2차 세계 대전 중 용접한 강철 선박이 찬 바닷물에서 두 동강 난 것은 강철이 천이 온도보다 낮았기 때문입니다. 구조물은 그 온도보다 높은 곳에서 쓰여야 합니다.</p>`,
    cam: { target: [SC.charpy + 1.2, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'dbtt', look: {}, scene: 'charpy',
    fig: "샤르피 진자와 천이 곡선",
  },
  {
    kicker: '4.9', title: "피로", sub: "반복 하중에 의한 파괴",
    body: `
      <p class="lede">종이 클립을 앞뒤로 구부리면, 한 번은 쉽게 견딜 수 있는 하중에서도 부러집니다. 이것이 <b>피로</b>이며, 금속 파손의 약 90%가 피로 때문이고 경고 없이 일어나는 경우가 많습니다.</p>
      <p>변동하는 응력은 최댓값과 최솟값으로 나타내며, 여기서 <b>평균 응력</b>, <b>응력 범위</b>, <b>응력 진폭</b>, <b>응력비</b>가 나옵니다.</p>
      <div class="eq">${tex(String.raw`\sigma_m = \frac{\sigma_{max} + \sigma_{min}}{2},\quad \sigma_r = \sigma_{max} - \sigma_{min},\quad \sigma_a = \frac{\sigma_r}{2},\quad R = \frac{\sigma_{min}}{\sigma_{max}}`)}</div>
      <p>그림의 가상 사이클에서 σ<sub><i>max</i></sub> = ${FT.smax} MPa, σ<sub><i>min</i></sub> = ${FT.smin < 0 ? '−' + -FT.smin : FT.smin} MPa이면 σ<sub><i>m</i></sub> = ${FT.sm} MPa, σ<sub><i>r</i></sub> = ${FT.sr} MPa, σ<sub><i>a</i></sub> = ${FT.sa} MPa, <i>R</i> = ${f(FT.R, 1)}입니다.</p>
      <p>여러 진폭에서 시험하면 <b>S–N 곡선</b>, 즉 파단까지의 사이클 수에 대한 응력 진폭의 그래프(로그 눈금)를 얻습니다. 강철과 티타늄은 <b>피로 한도</b>(여기서는 ${M.SN.steel.limit} MPa, 약 ${f(steelKnee / 1e6, 1)}백만 사이클 부근에서 도달)에서 곡선이 평평해지고, 그 아래에서는 피로로 파괴되지 않습니다. 알루미늄과 구리 합금에는 피로 한도가 없으므로, 정해진 수명에서의 <b>피로 강도</b>로 나타내며, 여기서는 10<sup>8</sup> 사이클에서 ${r0(M.AL_S)} MPa입니다. (두 곡선 모두 가상의 것입니다.)</p>
      <p>피로 균열은 표면의 결함이나 응력 집중부에서 시작해 사이클마다 조금씩 자라며 비치 마크와 줄무늬를 남기고, 이어 남은 단면이 빠르게 부러집니다. 매끄러운 표면, 둥근 모서리, 표면 압축 응력(숏 피닝)은 모두 피로 수명을 늘립니다.</p>`,
    cam: { target: [SC.fatigue - 1.2, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'snsteel', look: {}, scene: 'fatigue',
    fig: "응력 사이클과 두 가지 S–N 곡선",
  },
  {
    kicker: '4.10', title: "크리프", sub: "고온에서 일정한 하중을 받아 서서히 늘어나는 현상",
    body: `
      <p class="lede">터빈 날개, 증기 배관, 보일러 부품은 고온에서 일정한 하중을 받으며 서서히 늘어납니다. 이렇게 시간에 따라 일어나는 변형이 <b>크리프</b>입니다. 금속에서는 켈빈 온도로 나타낸 녹는점의 약 0.4배를 넘을 때 중요해집니다.</p>
      <p>뜨거운 막대에 일정한 하중을 걸고 변형률을 시간에 대해 그리면 <b>크리프 곡선</b>이 됩니다. 순간적인 탄성 늘어남 뒤에 세 단계가 이어집니다.</p>
      <p><b>1차</b> 크리프: 변형 경화가 회복을 앞서 변형 속도가 줄어듭니다. <b>2차</b>(정상 상태) 크리프: 경화와 회복이 균형을 이루어 속도가 일정하며, 가장 긴 단계입니다. 그 기울기인 <b>정상 상태 크리프 속도</b>는 수명이 긴 부품 설계의 핵심 수치입니다. <b>3차</b> 크리프: 공극이 생기고, 결정립계가 벌어지거나, 막대에 목이 생기면서 속도가 올라가고 <b>파단</b>으로 끝납니다.</p>
      <p>그림의 가상 합금에서 정상 상태 속도는 시간당 ${f(M.CREEP.rate * 1e4, 1)} × 10<sup>−4</sup>이고, 약 ${r0(M.CREEP_TF)}시간 뒤에 파단됩니다. 응력이나 온도를 높이면 정상 상태 속도가 커지고 파단 수명이 짧아집니다. 크리프에 강한 합금은 높은 녹는점, 고용체, 미세한 석출물, 큰 결정립이나 단결정(미끄러질 결정립계가 적음)을 이용합니다.</p>`,
    cam: { target: [SC.creep - 0.3, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'creepcurve', look: {}, scene: 'creep',
    fig: "크리프 시험과 그 곡선",
  },
];

export const PLATES = {
  plate: { text: "양 끝에서 잡아당기는 판. 균열에서 멀리 떨어진 곳의 응력은 하중을 단면적으로 나눈 값입니다.", facts: () => [["가해진 응력", 'σ₀']] },
  crackline: { text: "하중에 가로지르는 날카로운 내부 균열, 길이 2a. 응력은 그 끝에 모입니다.", facts: () => [['length', '2a'], ["끝 반지름", 'ρ_t']] },
  flow: { text: "균열을 지나갔을 힘의 선은 균열을 돌아가야 하므로 균열 끝에 몰립니다.", facts: () => [["K_t (4.6)", r0(M.KT)]] },
  far: { text: "균열에서 멀리 떨어진 곳의 힘의 선은 간격이 고르며, 그곳의 응력은 가해진 응력과 같습니다.", facts: () => [['stress', 'σ₀']] },
  load: { text: "판에 가해지는 인장 하중.", facts: s => [['now', `전체 하중의 ${f(0.5 + 0.5 * M.sweep(M.U(s, 'crack'), 0, 1), 2)}배`]] },
  tips: { text: "응력이 가장 큰 균열 끝. 4.6의 균열에서는 가해진 응력의 2(a/ρ_t)^½배입니다.", facts: () => [['a', `${G.a} mm`], ['ρ_t', `${G.rho * 1000} µm`], ["σ_m, σ₀ = " + G.s0 + ' MPa', `${r0(M.SIGMA_TIP)} MPa`]] },
  crystal: { text: "축 방향으로 잡아당기는 단결정. 한 묶음의 슬립면을 따라 조각들이 서로 미끄러지며 변형됩니다.", facts: s => [['slip', `전체의 ${f(M.slipAt(M.U(s, 'slip')), 2)}`]] },
  slipband: { text: "슬립 방향: 각 조각이 슬립면을 따라 최조밀 방향으로 이동하는 방향입니다.", facts: () => [['FCC', '{111}⟨110⟩'], ['BCC', '{110}⟨111⟩'], ['HCP', '{0001}⟨112̄0⟩']] },
  tension: { text: "결정의 축을 따라 걸리는 인장 하중.", facts: () => [["σ (4.2)", `${S.sigma} MPa`]] },
  angles: { text: "하중 축(검은색), 하중과 φ를 이루는 슬립면의 법선(빨간색), 하중과 λ를 이루는 슬립 방향(파란색).", facts: () => [['φ', `${r0(M.PHI)}°`], ['λ', `${f(M.LAM, 1)}°`], ["슈미트 인자", f(M.SCHMID, 3)], ['τ_R', `${f(M.TAU_R, 1)} MPa`]] },
  hpline: { text: "가상의 황동에 대한 홀–페치 직선: 항복 강도는 결정립 크기의 제곱근의 역수에 따라 커집니다.", facts: s => { const x = M.hpDinv(M.U(s, 'hp')); return [['σ₀', `${M.HP.s0} MPa`], ['k_y', `${M.HP.ky} MPa·m^½`], ["현재 d", `${r0(1e6 / x ** 2)} µm`], ["현재 σ_y", `${r0(M.HP.s0 + M.HP.ky * x)} MPa`]]; } },
  hpmark: { text: "같은 황동의 두 가지 결정립 크기.", facts: () => [["100 µm", `${r0(hp100)} MPa`], ["10 µm", `${r0(hp10)} MPa`]] },
  rolls: { text: "두 롤이 상온에서 슬래브를 눌러 얇게 만듭니다: 냉간 압연.", facts: () => [] },
  slab: { text: "롤을 지나기 전과 후의 슬래브. 부피는 그대로이므로 얇아지는 만큼 길어집니다.", facts: () => [["봉 예제의 %CW", `${f(M.CW_PCT, 1)}%`]] },
  disloc: { text: "풀림 처리한 금속에서는 적고 압연 뒤에는 많은 전위. 서로 방해하므로 가공된 금속은 더 변형시키기 어렵습니다.", facts: () => [['annealed', "~10⁵ mm/mm³"], ["심하게 가공됨", "~10¹⁰ mm/mm³"]] },
  worked: { text: "압연으로 납작해지고 전위로 가득한 냉간 가공 결정립.", facts: () => [] },
  newgrains: { text: "가공된 금속에서 핵을 이루고 자라서 그것을 대체하는, 변형 없는 새 결정립. 더 오래 두면 조대해집니다.", facts: s => { const a = M.annealAt(M.U(s, 'anneal')); return [['stage', a.grow > 0.05 ? "결정립 성장" : a.recrys > 0.98 ? 'recrystallized' : a.recrys > 0.02 ? 'recrystallizing' : 'cold-worked']]; } },
  kcurve: { text: "4.7의 가상의 판에서 각 길이의 균열이 자라는 응력.", facts: s => { const a = M.kicA(M.U(s, 'kic')); return [['K_Ic', `${K.Kic} MPa√m`], ["현재 a", `${f(a * 1000, 1)} mm`], ["현재 σ_c", `${r0(M.sigmaC(K.Kic, K.Y, a))} MPa`]]; } },
  design: { text: "항복 강도의 일정 비율인 설계 응력.", facts: () => [['σ_y', `${K.sy} MPa`], ['σ', `${f(K.s, 1)} MPa`]] },
  critical: { text: "임계 균열 길이: 설계 응력에서 이만큼 긴 균열은 자랍니다.", facts: () => [['a_c', `${f(M.KX_A * 1000, 1)} mm`]] },
  pendulum: { text: "진자: h₀에서 놓이면 시편을 부수고 h_f까지 올라갑니다. 잃은 에너지가 파단에 쓰였습니다.", facts: () => [['m', `${CH.m} kg`], ['h₀', `${CH.h0} m`], ['h_f', `${M.CH_HF} m`], ['E', `${r0(M.CH_E)} J`]] },
  specimen: { text: "V자 노치가 있는 정사각 막대를 두 받침 위에 놓고 노치 반대쪽 면을 때립니다.", facts: () => [] },
  dbtt: { text: "가상의 BCC 강철의 온도에 따른 충격 에너지: 따뜻하면 높고 연성이며, 차가우면 낮고 취성입니다.", facts: s => { const tc = M.sweep(M.U(s, 'charpy'), -90, 90); return [["현재 T", `${r0(tc)} °C`], ['energy', `${r0(M.dbtt(tc))} J`]]; } },
  fcc: { text: "가상의 FCC 알루미늄 합금: 모든 온도에서 중간 정도의 에너지를 흡수하며 천이가 없습니다.", facts: () => [] },
  snsteel: { text: "가상의 강철의 파단까지의 사이클 수에 따른 응력 진폭. 피로 한도보다 낮으면 피로로 파괴되지 않습니다.", facts: () => [["피로 한도", `${M.SN.steel.limit} MPa`], ["도달 거리", `${f(steelKnee / 1e6, 1)} × 10⁶ 사이클`]] },
  snal: { text: "가상의 알루미늄 합금: 곡선이 계속 내려가므로 어떤 응력 진폭에서도 결국 파괴됩니다.", facts: () => [["10⁸ 사이클에서", `${r0(M.AL_S)} MPa`]] },
  cycle: { text: "인장 최댓값과 압축 최솟값 사이에서 세 사이클 동안 변하는 응력.", facts: () => [['σ_m', `${FT.sm} MPa`], ['σ_a', `${FT.sa} MPa`], ['R', f(FT.R, 1)]] },
  creepbar: { text: "고온에서 추를 매단 막대. 하중이 일정해도 계속 늘어납니다.", facts: s => [['strain', f(M.creepE(M.creepT(M.U(s, 'creep'))), 3)]] },
  creepcurve: { text: "가상의 합금의 시간에 따른 변형률: 빠른 1차 단계, 길고 곧은 2차 단계, 3차 단계, 파단.", facts: s => { const t = M.creepT(M.U(s, 'creep')); return [['t', `${r0(t)} h`], ['ε', f(M.creepE(t), 3)], ['rupture', `${r0(M.CREEP_TF)} h`]]; } },
  rate: { text: "정상 상태 크리프 속도, 2차 단계의 기울기.", facts: () => [['ε̇_s', `시간당 ${f(M.CREEP.rate * 1e4, 1)} × 10⁻⁴`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = x => f(x * 100, 0) + '%';
const C = M.CUNI, P = M.PBSN, X = M.PBSN_EX, F = M.FEC;

export const PAGES = [
  {
    kicker: "5장", title: "상평형도", sub: "지렛대 법칙, 공정, 강철",
    body: `
      <p class="lede">구리와 니켈을 함께 녹인 뒤 식혀 봅시다. 한동안 냄비 안에는 고체와 액체가 동시에 있고, 둘의 조성은 같지 않습니다. 상태도는 그 안에 무엇이 있는지 정확히 알려 줍니다.</p>
      <p>그림은 구리–니켈 합금을 식힙니다. 합금의 점(빨간색)이 상태도 속에서 내려가고, 가운데 영역으로 들어서면 액체 속에 고체 결정립이 나타나(오른쪽 원, 현미경으로 들여다본 모습) 액체가 모두 사라질 때까지 자랍니다.</p>
      <p><b>상태도</b>는 각 온도와 조성에서 어떤 상이 안정한지 나타낸 지도입니다. 이로부터 어떤 상이 있는지, 각 상이 무엇으로 이루어졌는지, 각 상이 얼마나 있는지를 읽을 수 있습니다. 이 세 가지 답이 미세 조직을 정하고, 미세 조직이 성질을 정합니다. 이 단원은 세 가지 상태도를 읽습니다. 완전히 섞이는 합금(구리–니켈), 공정이 있는 합금(납–주석, 땜납), 그리고 가장 중요한 철–탄소, 즉 강철의 상태도입니다.</p>`,
    cam: { target: [ST.cuni + 0.4, 0, 0], az: 0, el: 4, dist: 45 }, lit: 'micro', look: {}, scene: 'cuni',
    fig: "상태도 속을 지나며 식는 합금",
  },
  {
    kicker: '5.1', title: "상과 용해도", sub: "얼마나 녹을 수 있는가, 그리고 상이란 무엇인가",
    body: `
      <p class="lede">물에 설탕을 저으면 처음에는 모두 녹습니다. 어느 지점을 넘으면 남는 설탕이 바닥에 가라앉습니다. 그 지점이 <b>용해도 한계</b>입니다.</p>
      <p><b>성분</b>은 합금을 이루는 순수한 물질입니다(구리와 니켈, 설탕과 물). <b>상</b>은 계에서 구조와 조성이 어디서나 같고 경계로 다른 상과 구별되는 균일한 부분입니다. 시럽은 한 상이고, 바닥에 고체 설탕이 있는 시럽은 두 상입니다.</p>
      <p>용해도 한계는 온도에 따라 달라집니다. 설탕은 물에 20 °C에서 ${f(M.SUGAR20, 1)} wt%, 100 °C에서 ${f(M.wtPct(M.SUGAR.at(-1)[1]), 1)} wt%까지 녹습니다(빨간 선). 그림은 72 wt% 혼합물을 식힙니다. 선 위에서는 모두 시럽이고, 약 ${f(M.SUGAR_72, 0)} °C 아래로 식으면 고체 설탕이 나옵니다.</p>
      <p>계의 자유 에너지가 가능한 한 낮고 시간이 지나도 변하지 않을 때 계는 <b>평형</b>에 있습니다. 상태도는 평형을 보여 줍니다. 실제 가공은 평형에 이르기에는 너무 빠르게 진행되는 경우가 많으며, 이는 5.9의 강철에서 다시 나옵니다.</p>`,
    cam: { target: [ST.sugar - 2.6, 0, 0], az: 0, el: 4, dist: 35 }, lit: 'limit', look: {}, scene: 'sugar',
    fig: "물에 대한 설탕의 용해도 한계",
  },
  {
    kicker: '5.2', title: "전율 고용계", sub: "구리와 니켈은 어떤 비율로도 섞입니다",
    body: `
      <p class="lede">구리와 니켈은 액체에서도 고체에서도 서로 완전히 녹습니다. 둘 다 FCC이고, 원자 크기가 거의 같으며, 전기 음성도와 원자가도 비슷합니다(2장의 흄–로더리 규칙). 이처럼 전체 범위에 걸쳐 고체 상이 하나인 상태도를 <b>전율 고용형</b>이라고 합니다.</p>
      <p>세로축은 온도, 가로축은 조성이며, 순수한 구리(녹는점 ${C.tmCu} °C)에서 순수한 니켈(${C.tmNi} °C)까지입니다. 두 선이 이를 나눕니다.</p>
      <ul><li><b>액상선</b> 위에서 합금은 모두 액체 L입니다.</li>
        <li><b>고상선</b> 아래에서는 모두 고체 α, 즉 치환형 고용체입니다.</li>
        <li>둘 사이(빨간색)에서는 고체와 액체가 함께 있습니다: α + L.</li></ul>
      <p>순수한 금속은 한 온도에서 녹고, 합금은 일정한 온도 범위에서 녹습니다. 그림의 ${C.c0} wt% Ni 합금은 액상선과 만나는 약 ${f(M.CUNI_TL, 0)} °C에서 응고하기 시작해, 고상선에 이르는 약 ${f(M.CUNI_TS, 0)} °C에서 완전히 고체가 됩니다.</p>
      <p>천천히 식히면 각 결정립이 자라면서 확산으로 조성이 고르게 됩니다. 빨리 식히면 결정립의 중심이 가장자리보다 니켈이 더 많은 상태로 남는데, 이것이 <b>코어 조직</b>이며 다시 가열하면 경계에서 먼저 녹을 수 있습니다.</p>`,
    cam: { target: [ST.cuni + 0.4, 0, 0], az: 0, el: 4, dist: 45 }, lit: 'lines', look: {}, scene: 'cuni',
    fig: "구리–니켈 상태도",
  },
  {
    kicker: '5.3', title: "지렛대 규칙", sub: "각 상이 무엇으로 이루어졌고 얼마나 있는가",
    body: `
      <p class="lede">단일 상 영역에서는 답이 간단합니다. 그 상의 조성이 합금의 조성입니다. 2상 영역에서는 <b>연결선</b>을 긋습니다.</p>
      <p>연결선은 관심 있는 온도에서 2상 영역을 가로지르는 수평선입니다. 이 선이 양쪽 경계와 만나는 곳에서 두 상의 조성(파란색)을 읽습니다. ${C.tie} °C의 ${C.c0} wt% Ni 합금에서 액체는 <i>C</i><sub>L</sub> = ${C.cL} wt% Ni이고 고체는 <i>C</i><sub>α</sub> = ${C.cA} wt% Ni입니다.</p>
      <p>양은 <b>지렛대 법칙</b>으로 구합니다. 연결선을 합금의 조성 <i>C</i><sub>0</sub>에서 균형을 이루는 지렛대로 생각하면, 각 상의 분율은 <i>반대편</i> 지렛대의 길이를 전체 길이로 나눈 값입니다.</p>
      <div class="eq">${tex(String.raw`W_L = \frac{C_\alpha - C_0}{C_\alpha - C_L} = \frac{${C.cA} - ${C.c0}}{${C.cA} - ${C.cL}} = ${f(M.CUNI_W.a)},\qquad W_\alpha = \frac{C_0 - C_L}{C_\alpha - C_L} = ${f(M.CUNI_W.b)}`)}</div>
      <p>따라서 ${C.tie} °C에서 합금은 질량 기준으로 ${pc(M.CUNI_W.a)}가 액체, ${pc(M.CUNI_W.b)}가 고체입니다. 이 법칙은 각 원소의 보존에서 나옵니다. 두 상에 들어 있는 니켈을 합하면 합금 속의 니켈과 같아야 합니다.</p>`,
    cam: { target: [ST.cuni - 2.6, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'tie', look: {}, scene: 'cuni',
    fig: "1250 °C의 연결선",
  },
  {
    kicker: '5.4', title: "2원 공정계", sub: "납과 주석, 그리고 땜납",
    body: `
      <p class="lede">납과 주석은 고체에서는 완전히 섞이지 않습니다. 납은 주석을 조금(α상), 주석은 납을 조금(β) 녹이며, 그 사이에서 고체는 둘의 혼합물입니다.</p>
      <p>납–주석 상태도에는 단일 상 영역이 셋(L, α, β), 2상 영역이 셋(α + L, β + L, α + β) 있습니다. <b>용해도 곡선(솔버스선)</b>은 각 고체가 녹일 수 있는 양의 한계를 나타냅니다. α는 ${P.tE} °C에서 최대 ${P.aMax} wt% Sn을 품고, 식으면 그보다 줄어듭니다.</p>
      <p>액상선은 두 녹는점(납 ${P.tmPb} °C, 주석 ${P.tmSn} °C)에서 내려와 <b>공정점</b>(빨간색), 즉 ${P.cE} wt% Sn, ${P.tE} °C에서 만납니다. 이 조성의 액체는 어느 금속보다도 낮은 한 온도에서 두 고체로 한꺼번에 응고합니다.</p>
      <div class="eq">${tex(String.raw`L\,(${P.cE}\ \text{wt\% Sn}) \;\xrightarrow{\text{cooling}}\; \alpha\,(${P.aMax}\ \text{wt\% Sn}) + \beta\,(${P.bMax}\ \text{wt\% Sn})`)}</div>
      <p>녹는점이 이처럼 낮고 뚜렷하기 때문에 납–주석 땜납은 공정 조성 근처로 만들었습니다.</p>
      <p><b>예제.</b> ${X.t} °C의 ${X.c0} wt% Sn 합금은 α + β 영역에 있습니다. 연결선에서 <i>C</i><sub>α</sub> = ${X.cA}, <i>C</i><sub>β</sub> = ${X.cB} wt% Sn이므로 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`W_\alpha = \frac{${X.cB} - ${X.c0}}{${X.cB} - ${X.cA}} = ${f(M.PBSN_W.a)},\qquad W_\beta = \frac{${X.c0} - ${X.cA}}{${X.cB} - ${X.cA}} = ${f(M.PBSN_W.b)}`)}</div>`,
    cam: { target: [ST.pbsn - 2.6, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'eutectic', look: {}, scene: 'pbsn',
    fig: "납–주석 상태도",
  },
  {
    kicker: '5.5', title: "공정 미세 조직", sub: "층과 초정 결정립",
    body: `
      <p class="lede">공정점에서 액체는 조성이 매우 다른 두 고체로 한꺼번에 바뀝니다. 납과 주석 원자는 짧은 거리만 움직이면 되므로, 두 고체는 얇은 층이 번갈아 쌓이며 나란히 자랍니다. 이것이 <b>공정 조직</b>입니다.</p>
      <p>주석이 공정보다 적은 합금(<b>아공정</b>)은 다르게 식습니다. 그림의 ${X.c0} wt% Sn 합금을 따라가 봅시다.</p>
      <ul><li>약 ${f(M.liqA(X.c0), 0)} °C 위에서는 모두 액체입니다.</li>
        <li>액상선을 지나면 α 결정립이 생기기 시작합니다(빨간색). 결정립이 자라면서 주위 액체는 주석이 더 많아져 액상선을 따라 공정점 쪽으로 내려갑니다.</li>
        <li>${P.tE} °C 바로 위에서 남은 액체는 공정 조성이 되고, ${P.tE} °C에서 모두 α와 β의 층으로 응고합니다.</li></ul>
      <p>결과는 공정 조직에 둘러싸인 <b>초정 α</b>(정출 전 α라고도 합니다)입니다. 공정 온도 바로 위에서 지렛대 법칙에 ${P.aMax}과 ${P.cE} wt% Sn을 양 끝으로 하여 양을 구하면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`W_{\alpha'} = \frac{${P.cE} - ${X.c0}}{${P.cE} - ${P.aMax}} = ${f(M.PBSN_PRIMARY)},\qquad W_e = \frac{${X.c0} - ${P.aMax}}{${P.cE} - ${P.aMax}} = ${f(M.PBSN_EUT)}`)}</div>
      <p>주석이 공정보다 많은 합금(<b>과공정</b>)은 초정 β로 같은 과정을 거칩니다.</p>`,
    cam: { target: [ST.pbsn + 3.5, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'pbsnmicro', look: {}, scene: 'pbsn',
    fig: "공정 속의 초정 α",
  },
  {
    kicker: '5.6', title: "철–탄소계", sub: "페라이트, 오스테나이트, 시멘타이트",
    body: `
      <p class="lede">강철과 주철은 탄소를 포함한 철입니다. 이들의 상태도는 공학에서 가장 중요한 상태도입니다.</p>
      <p>순수한 철은 가열하면 결정 구조가 바뀝니다. ${F.a3Fe} °C까지는 BCC <b>페라이트</b>(α), ${F.d} °C까지는 FCC <b>오스테나이트</b>(γ), 녹는점 ${F.tmFe} °C까지는 다시 BCC δ-페라이트입니다. 탄소는 철 원자 사이의 틈(침입형)에 들어가는데, FCC 오스테나이트(${F.tEt} °C에서 최대 ${F.gMax} wt% C)가 BCC 페라이트(${F.tEd} °C에서 최대 ${F.aMax} wt%)보다 훨씬 많이 녹입니다.</p>
      <p>철이 녹일 수 있는 양을 넘는 탄소는 <b>시멘타이트</b>, 즉 탄화철 Fe<sub>3</sub>C(${F.cFe3C} wt% C)를 이루며, 매우 단단하고 부서지기 쉽습니다. 상태도는 순수한 철에서 Fe<sub>3</sub>C까지 그려지며 두 개의 불변점이 있습니다.</p>
      <ul><li>${F.cEt} wt% C, ${F.tEt} °C의 <b>공정</b>: L → γ + Fe<sub>3</sub>C</li>
        <li>${F.cEd} wt% C, ${F.tEd} °C의 <b>공석</b>(빨간색): γ → α + Fe<sub>3</sub>C. 여기서는 <i>고체</i>가 다른 두 고체로 바뀝니다.</li></ul>
      <p>탄소가 최대 ${F.gMax} wt%인 철 합금은 <b>강철</b>(대부분 1 wt% 미만)이고, ${F.gMax}에서 ${F.cFe3C} wt% C까지는 <b>주철</b>입니다.</p>`,
    cam: { target: [ST.fec - 2.7, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'eutectoid', look: {}, scene: 'fec',
    fig: "철–탄화철 상태도",
  },
  {
    kicker: '5.7', title: "펄라이트", sub: "강철에서의 공석 반응",
    body: `
      <p class="lede">탄소가 정확히 ${F.cEd} wt%인 강철이 ${F.tEd} °C를 지나며 식으면, 오스테나이트가 판 모양의 두 상으로 한꺼번에 바뀝니다.</p>
      <p>탄소 ${F.cEd} wt%의 오스테나이트는 탄소가 거의 없는(${F.aMax} wt%) 페라이트와 ${F.cFe3C} wt%의 시멘타이트가 됩니다. 탄소는 스스로 나뉘어야 하고, 성장 전선에서 짧게 뛰어 이동하며 그렇게 합니다. 페라이트(종이색)와 시멘타이트(빨간색) 판이 번갈아 오스테나이트 속으로 함께 자랍니다. 이 층상 조직이 <b>펄라이트</b>이며, 현미경으로 보면 진주층처럼 반짝입니다.</p>
      <p>공석을 가로지르는 지렛대 법칙이 그 구성을 알려 줍니다.</p>
      <div class="eq">${tex(String.raw`W_{\text{Fe}_3\text{C}} = \frac{${F.cEd} - ${F.aMax}}{${F.cFe3C} - ${F.aMax}} = ${f(M.PEARL_C)},\qquad W_\alpha = ${f(1 - M.PEARL_C)}`)}</div>
      <p>약 ${pc(1 - M.PEARL_C)}가 페라이트이므로 페라이트 판은 시멘타이트 판보다 약 여덟 배 두껍습니다. 펄라이트는 연성이 큰 페라이트와 단단한 시멘타이트를 결합하여, 페라이트보다 강하고 시멘타이트보다 연성이 큽니다. 천천히 식히면 두꺼운 판(조대 펄라이트)이, 더 빨리 식히면 얇은 판(미세 펄라이트)이 생기며, 미세 펄라이트가 더 강하고 단단합니다.</p>`,
    cam: { target: [ST.pearlite, 0, 0], az: 30, el: 10, dist: 22 }, lit: 'cementite', look: {}, scene: 'pearlite',
    fig: "오스테나이트 속으로 자라는 펄라이트",
  },
  {
    kicker: '5.8', title: "아공석강과 과공석강", sub: "초석 페라이트 또는 시멘타이트, 그 다음 펄라이트",
    body: `
      <p class="lede">대부분의 강철은 공석 조성보다 탄소가 적습니다. 먼저 페라이트가 일부 생기고, 그 다음 펄라이트가 생깁니다.</p>
      <p>그림의 ${M.FEC_C0} wt% C 강철을 따라가 봅시다. 약 ${f(M.a3At(M.FEC_C0), 0)} °C 위에서는 모두 오스테나이트이고, α + γ 영역으로 들어서면 오스테나이트 결정립계에서 페라이트 결정립이 생기며(빨간색), 남은 오스테나이트는 탄소가 더 많아집니다. ${F.tEd} °C 바로 위에서 그 오스테나이트는 ${F.cEd} wt% C가 되고, ${F.tEd} °C에서 펄라이트가 됩니다. 먼저 생긴 페라이트가 <b>초석 페라이트</b>입니다.</p>
      <p>${F.tEd} °C 바로 아래에서 지렛대 법칙으로 구한 양은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`W_{\alpha'} = \frac{${F.cEd} - ${M.FEC_C0}}{${F.cEd} - ${F.aMax}} = ${f(M.PRO_A)},\qquad W_p = \frac{${M.FEC_C0} - ${F.aMax}}{${F.cEd} - ${F.aMax}} = ${f(M.PEARL)}`)}</div>
      <p>펄라이트 속의 페라이트까지 모든 페라이트를 모든 시멘타이트와 비교하면, ${F.aMax}에서 ${F.cFe3C} wt% C까지의 연결선으로 페라이트 ${pc(M.TOT_A)}, 시멘타이트 ${pc(M.TOT_C)}가 됩니다.</p>
      <p>탄소가 ${F.cEd} wt%보다 많은 <b>과공석</b>강은 먼저 오스테나이트 결정립계를 따라 <b>초석 시멘타이트</b>를 만듭니다. ${M.FEC_C1} wt% C에서는 강철의 (${M.FEC_C1} − ${F.cEd})/(${F.cFe3C} − ${F.cEd}) = ${f(M.PRO_C, 3)}이고, 나머지는 펄라이트가 됩니다. 탄소가 많을수록 시멘타이트가 많아 더 단단하고 강하지만 연성은 줄어듭니다.</p>`,
    cam: { target: [ST.fec + 0.2, 0, 0], az: 0, el: 4, dist: 46 }, lit: 'fecmicro', look: {}, scene: 'fec',
    fig: "초석 페라이트와 펄라이트",
  },
  {
    kicker: '5.9', title: "강철의 열처리", sub: "시간, 온도, 마텐자이트",
    body: `
      <p class="lede">상태도는 시간이 주어졌을 때 무엇이 생기는지를 알려 줍니다. 열처리는 시간을 주지 않는 것입니다.</p>
      <p><b>등온 변태 선도</b>(TTT, 시간–온도–변태)는 오스테나이트 작은 시료를 어떤 온도로 급랭하여 그 온도에 유지하면서 변태에 걸리는 시간을 재서 만듭니다. 로그 시간 눈금에서 시작(빨간색)과 완료 곡선은 C자 모양입니다. ${M.TTT.tE} °C 바로 아래에서는 변태하려는 힘이 작아서 변태가 느리고, 낮은 온도에서는 탄소가 천천히 확산해서 느립니다. 그 사이의 <b>코(nose)</b>에서 가장 빠릅니다. (여기의 곡선은 가상의 것으로, 공석강의 곡선 모양을 따랐습니다.)</p>
      <ul><li>코보다 높은 온도(빨간 경로, ${M.HOLD.t} °C)에서 유지하면 오스테나이트는 <b>조대 펄라이트</b>가 되고, 코 바로 위에서 유지하면 <b>미세 펄라이트</b>가 됩니다.</li>
        <li>코보다 낮은 온도에서 유지하면 시멘타이트 입자를 품은 미세한 바늘 모양 페라이트인 <b>베이나이트</b>가 됩니다.</li>
        <li>코를 지나 <i>M</i><sub>s</sub> 아래까지 <b>담금질</b>하면(파란색) 확산할 시간이 없습니다. FCC 오스테나이트는 전단되어 탄소를 모두 안에 가둔 체심 정방 철인 <b>마텐자이트</b>가 됩니다. 이 변화는 확산이 필요 없고 거의 순식간에 일어납니다.</li></ul>
      <p>마텐자이트는 강철의 미세 조직 중 가장 단단하고 강하지만 가장 잘 부서집니다. 그래서 <b>뜨임</b>을 합니다. 250에서 650 °C 사이로 다시 가열하면 미세한 시멘타이트 입자가 석출됩니다. <b>뜨임 마텐자이트</b>는 강도를 조금 내주고 연성과 인성을 훨씬 많이 얻으며, 대부분의 고강도 강철 부품은 이렇게 사용됩니다.</p>`,
    cam: { target: [ST.ttt + 0.6, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'start', look: {}, scene: 'ttt',
    fig: "등온 변태 선도",
  },
];

export const PLATES = {
  limit: { text: "물에 대한 자당의 용해도 한계: 각 온도에서 녹는 최대량.", facts: () => M.SUGAR.filter((_, i) => i % 2 === 0 || i === 5).map(([t, g]) => [`${t} °C`, `${f(M.wtPct(g), 1)} wt%`]) },
  onephase: { text: "한계 아래: 한 상, 시럽. 설탕이 모두 녹아 있습니다.", facts: () => [] },
  twophase: { text: "한계 위: 두 상, 포화 시럽과 고체 설탕.", facts: () => [] },
  mixture: { text: "72 wt% 설탕 혼합물이 식는 중. 뜨거울 때는 맑은 시럽이고, 한계를 지나면 고체 설탕이 가라앉습니다.", facts: s => { const t = M.sweep(M.U(s, 'sugar'), 80, 20); return [['T', `${f(t, 0)} °C`], ["그곳의 한계", `${f(M.sugarLimit(t), 1)} wt%`]]; } },
  lines: { text: "구리–니켈의 액상선(위)과 고상선(아래). 교과서에 나오는 1250 °C의 연결선을 지나도록 그렸습니다.", facts: () => [["Cu 녹는점", `${C.tmCu} °C`], ["Ni 녹는점", `${C.tmNi} °C`]] },
  alphaL: { text: "2상 영역 α + L: 이 영역의 합금은 일부는 고체, 일부는 액체입니다.", facts: () => [['at ' + C.c0 + " wt% Ni", `${f(M.CUNI_TS, 0)}–${f(M.CUNI_TL, 0)} °C`]] },
  alloy: { text: `니켈 ${C.c0} wt%의 구리 합금이 용융 상태에서 천천히 식는 중.`, facts: s => { const t = M.cuniT(M.U(s, 'cuni')), st = M.cuniState(t); return [['T', `${f(t, 0)} °C`], ['phases', st.phase], ['solid', pc(st.wA)]]; } },
  tie: { text: "합금의 온도에서 α + L을 가로지르는 연결선. 양 끝이 각 상의 조성을 알려 주고, 지렛대 법칙이 그 양을 알려 줍니다.", facts: s => { const st = M.cuniState(M.cuniT(M.U(s, 'cuni'))); return st.phase === 'α + L' ? [['C_L', `${f(st.cL, 1)} wt% Ni`], ['C_α', `${f(st.cA, 1)} wt% Ni`], ['W_α', f(st.wA)]] : [['phases', st.phase]]; } },
  micro: { text: "현미경으로 본 합금: 고체 α 결정립(빨간색)이 액체가 다 없어질 때까지 액체 속에서 자랍니다.", facts: s => { const st = M.cuniState(M.cuniT(M.U(s, 'cuni'))); return [['solid', pc(st.wA)]]; } },
  pbsnlines: { text: "납–주석 상태도: 공정점으로 내려가는 액상선, 고상선, 그리고 α와 β가 녹일 수 있는 양의 한계를 나타내는 용해도 곡선.", facts: () => [["Pb 녹는점", `${P.tmPb} °C`], ["Sn 녹는점", `${P.tmSn} °C`], ["α 최대", `${P.aMax} wt% Sn`], ["β 최소", `${P.bMax} wt% Sn`]] },
  eutectic: { text: "공정점: 모든 납–주석 합금 중 가장 낮은 녹는점. 이 점을 지나는 등온선은 α의 용해도 한계에서 β의 용해도 한계까지 이어집니다.", facts: () => [['composition', `${P.cE} wt% Sn`], ['T_E', `${P.tE} °C`]] },
  alloy40: { text: `5.4와 5.5의 ${X.c0} wt% Sn 합금이 용융 상태에서 식는 중.`, facts: s => { const t = M.pbsnT(M.U(s, 'pbsn')); return [['T', `${f(t, 0)} °C`], ['stage', M.pbsnState(t).stage]]; } },
  pbsnmicro: { text: "현미경으로 본 모습: 초정 α 결정립(빨간색), 그리고 183 °C 이후 그 둘레의 공정 조직, 즉 α와 β의 가는 층(어두운색).", facts: () => [['W_α′', f(M.PBSN_PRIMARY)], ['W_eutectic', f(M.PBSN_EUT)]] },
  feclines: { text: "철–탄화철 상태도. 주요 점들 사이를 직선으로 그렸으며, 왼쪽 위의 작은 δ-페라이트 부분은 생략했습니다.", facts: () => [["α 최대 C", `${F.aMax} wt%`], ["γ 최대 C", `${F.gMax} wt%`], ['Fe₃C', `${F.cFe3C} wt% C`]] },
  eutectoid: { text: "공석점: 이 조성의 오스테나이트가 한 온도에서 페라이트와 시멘타이트로 바뀝니다.", facts: () => [['composition', `${F.cEd} wt% C`], ['T', `${F.tEd} °C`]] },
  austenite: { text: "오스테나이트(γ) 영역: 탄소가 녹아 있는 FCC 철. 강철은 열처리 전에 이 영역까지 가열합니다.", facts: () => [["α ↔ γ, 순수한 Fe", `${F.a3Fe} °C`], ["γ 최대 C", `${F.tEt} °C에서 ${F.gMax} wt%`]] },
  steel: { text: `${M.FEC_C0} wt% C 강철이 오스테나이트 상태에서 천천히 식는 중.`, facts: s => { const t = M.fecT(M.U(s, 'fec')); return [['T', `${f(t, 0)} °C`], ['stage', M.fecState(t).stage]]; } },
  fecmicro: { text: "현미경으로 본 모습: 초석 페라이트(빨간색)가 먼저 생기고, 남은 오스테나이트는 펄라이트(어두운 층)가 됩니다.", facts: () => [["페라이트가 먼저", f(M.PRO_A)], ['pearlite', f(M.PEARL)]] },
  gamma: { text: "727 °C 바로 아래, 공석 조성의 오스테나이트: 더 이상 안정하지 않습니다.", facts: () => [['C', `${F.cEd} wt%`]] },
  ferrite: { text: "페라이트 판: 탄소를 거의 품지 않은 BCC 철.", facts: () => [["펄라이트 속에서", pc(1 - M.PEARL_C)]] },
  cementite: { text: "시멘타이트 판, Fe₃C: 단단하고 부서지기 쉬우며 탄소를 거의 다 품고 있습니다.", facts: () => [["펄라이트 속에서", pc(M.PEARL_C)], ['C', `${F.cFe3C} wt%`]] },
  carbon: { text: "성장 전선에서 새 페라이트에서 새 시멘타이트로 짧은 거리를 뛰어 이동하는 탄소 원자.", facts: () => [] },
  start: { text: "시작 곡선: 각 유지 온도에서 변태가 시작되는 시간. 가상의 곡선입니다.", facts: () => [['nose', `${M.TTT.nose} °C, 약 ${f(10 ** M.tttStart(M.TTT.nose), 0)} s`]] },
  finish: { text: "완료 곡선: 변태가 끝나는 시간.", facts: () => [] },
  ms: { text: "마텐자이트 변태 시작 온도(실선)와 90%가 끝나는 온도(흐린 선). 가상의 값입니다.", facts: () => [['M_s', `${M.TTT.ms} °C`], ['M_90', `${M.TTT.mf} °C`]] },
  te: { text: "공석 온도: 이보다 높으면 오스테나이트가 안정하여 아무것도 변태하지 않습니다.", facts: () => [['T', `${M.TTT.tE} °C`]] },
  quench: { text: "담금질: 코를 피할 만큼 빨리 식힌 뒤 M_s 아래로. 결과는 마텐자이트입니다.", facts: () => [] },
  hold: { text: "650 °C로 식힌 뒤 유지: 강철이 시작 곡선과 완료 곡선을 차례로 지나 조대 펄라이트가 됩니다.", facts: () => [["시작까지", `${f(10 ** M.tttStart(M.HOLD.t), 0)} s`], ["완료까지", `${f(10 ** M.tttFinish(M.HOLD.t), 0)} s`]] },
};

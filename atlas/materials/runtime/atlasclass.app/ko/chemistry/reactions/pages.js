// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const { ch } = M;
const sf = (x, n = 3) => +x.toPrecision(n) === Math.round(+x.toPrecision(n)) && Math.abs(x) >= 10 ** (n - 1) ? x.toFixed(0) : x.toPrecision(n);   // n significant figures
const m = f => M.molar(f).toFixed(2);
const S = M.STO, T = M.TITR, G = M.GAS;

export const PAGES = [
  {
    kicker: "4장", title: "화학 반응", sub: "화학 반응식과 화학량론",
    body: `
      <p class="lede">화학 반응에서는 결합이 끊어지고 새 결합이 만들어져, 원자가 새로운 물질로 바뀝니다. 원자는 새로 생기거나 사라지지 않고, 같은 원자가 다시 묶일 뿐입니다.</p>
      <p>상자 안에서 질소 분자와 수소 분자가 암모니아가 됩니다. 균형 맞춘 반응식 ${ch("N2 + 3H2 -> 2NH3")}은(는) N<sub>2</sub> 1개가 H<sub>2</sub> 3개와 반응해 NH<sub>3</sub> 2개를 만든다는 뜻입니다. 상자에는 처음에 N<sub>2</sub> ${M.LIMIT.n2}개와 H<sub>2</sub> ${M.LIMIT.h2}개가 있습니다. NH<sub>3</sub> ${M.LIMIT_NH3}개가 생성되면 수소가 바닥나고, N<sub>2</sub> ${M.LIMIT_N2_LEFT}개는 반응할 상대 없이 남습니다.</p>
      <p>이 단원에서는 화학 변화와 물리 변화를 구별하고, 반응을 실제로 반응하는 이온으로 나타내며, 입자 그림을 읽습니다. 반응식의 계수를 이용해 그램, 기체의 부피(L), 적정에서의 양을 계산합니다. 마지막으로 AP 시험의 세 가지 반응 유형인 침전 반응, 산-염기 반응(양성자 이동), 산화-환원 반응(전자 이동)을 다룹니다.</p>
    `,
    cam: { target: [ST.limit, 0.2, 0], az: 22, el: 12, dist: 27 }, lit: 'excess', look: {}, scene: 'limit',
    fig: "질소와 수소가 암모니아를 만든다",
  },
  {
    kicker: '4.1', title: "반응의 증거", sub: "새로운 물질, 또는 변화한 같은 물질",
    body: `
      <p class="lede"><b>물리적 변화</b>는 물질의 상태, 모양, 크기 같은 겉모습만 바꾸고 물질의 정체는 바꾸지 않습니다. <b>화학적 변화</b>는 새로운 성질을 가진 새로운 물질을 만듭니다.</p>
      <p>왼쪽 비커에서는 얼음이 녹습니다. 액체 상태의 물도 여전히 H<sub>2</sub>O이고, 얼리면 다시 얼음이 됩니다. 오른쪽 비커에서는 마그네슘 리본이 염산에서 거품을 내며 서서히 사라집니다. 거품은 수소 기체이며, 이전에는 없던 물질입니다. ${ch('Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)')}.</p>
      <p>반응이 일어났을 수 있다는 신호로는 기체 발생, 두 용액에서 고체가 생기는 것(<b>침전물</b>), 색 변화, 빛, 온도 변화가 있습니다. 하지만 각 신호에는 물리적 변화로 나타나는 비슷한 경우도 있어서, 관찰 하나만으로는 반응을 증명할 수 없습니다. 증거는 새로운 물질입니다.</p>
      <table class="data">
        <tr><th>관찰</th><th>화학적 변화</th><th>비슷해 보이는 물리적 변화</th></tr>
        <tr><td>기체 생성</td><td>산 속의 Mg이 H<sub>2</sub>를 만듦</td><td>물이 끓음</td></tr>
        <tr><td>고체 생성</td><td>Ag<sup>+</sup> + Cl<sup>−</sup>이 AgCl을 만듦</td><td>물이 증발하며 소금이 결정으로 석출됨</td></tr>
        <tr><td>온도 변화</td><td>메테인이 연소함</td><td>수증기가 응축되며 주변을 데움</td></tr>
        <tr><td>색 변화</td><td>아연이 반응하며 푸른 Cu<sup>2+</sup>의 색이 옅어짐</td><td>회색 고체 아이오딘이 승화하여 보라색 증기가 됨</td></tr>
      </table>`,
    cam: { target: [ST.evid, 0.2, 0], az: 14, el: 10, dist: 19 }, lit: 'mg', look: {}, scene: 'evid',
    fig: "녹음과 거품 발생",
  },
  {
    kicker: '4.2', title: "알짜 이온 반응식", sub: "반응하는 이온만 나타낸다",
    body: `
      <p class="lede">많은 반응은 물속의 이온 사이에서 일어납니다. 알짜 이온 반응식은 변하는 이온만 나타냅니다.</p>
      <p>질산 은 용액과 염화 나트륨 용액을 섞으면 흰색 고체가 생깁니다. <b>분자 반응식</b>은 각 화합물을 온전한 식으로 씁니다.</p>
      <div class="eq">${ch("AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)")}</div>
      <p>녹는 이온 화합물, 강산, 강염기는 <b>강전해질</b>입니다. 물속에서 따로따로 떨어진 이온으로 존재합니다. <b>완전 이온 반응식</b>은 이를 이온으로 나누어 씁니다.</p>
      <div class="eq">${ch("Ag^+(aq) + NO3^-(aq) + Na^+(aq) + Cl^-(aq) -> AgCl(s) + Na^+(aq) + NO3^-(aq)")}</div>
      <p>Na<sup>+</sup>와 NO<sub>3</sub><sup>−</sup>는 양쪽에 변하지 않고 나타납니다. 이런 <b>구경꾼 이온</b>은 서로 소거되어 <b>알짜 이온 반응식</b>이 남습니다.</p>
      <div class="eq">${ch("Ag^+(aq) + Cl^-(aq) -> AgCl(s)")}</div>
      <p>그림에서 빨간 Ag<sup>+</sup>와 잉크색 Cl<sup>−</sup>는 짝을 이루어 격자를 이루며 가라앉습니다. 파란 Na<sup>+</sup>와 종이색 NO<sub>3</sub><sup>−</sup>는 계속 떠다닙니다.</p>
      <p>용액에서 강전해질이 아닌 것은 온전한 화학식으로 씁니다. 고체, 액체, 기체, 약산, 약염기가 그렇습니다. 아세트산과 수산화 나트륨의 알짜 이온 반응식은 ${ch("CH3COOH(aq) + OH^-(aq) -> CH3COO^-(aq) + H2O(l)")}입니다. Na<sup>+</sup>, K<sup>+</sup>, NH<sub>4</sub><sup>+</sup>, NO<sub>3</sub><sup>−</sup>의 염은 모두 녹습니다. 그 밖에 필요한 용해도는 시험에서 줍니다. 알짜 이온 반응식은 원자와 전하가 모두 균형을 이루어야 합니다.</p>`,
    cam: { target: [ST.ionic, 0.1, 0], az: 12, el: 12, dist: 20 }, lit: 'precip', look: {}, scene: 'ionic',
    fig: "침전이 생기고 구경꾼 이온은 떠다닌다",
  },
  {
    kicker: '4.3', title: "반응의 표현 방식", sub: "입자 그림과 균형 맞춘 반응식",
    body: `
      <p class="lede">균형 맞춘 반응식과 입자 그림은 같은 것을 보여 줍니다. 어떤 입자가 어떤 비율로 반응하는지, 그리고 반응 후에도 모든 원자가 그대로 있다는 것입니다.</p>
      <p>일산화 탄소가 연소합니다. ${ch("2CO(g) + O2(g) -> 2CO2(g)")}. 계수는 입자의 비율 2 : 1 : 2이므로, 상자에는 CO ${M.MIX.co}개와 O<sub>2</sub> ${M.MIX.o2}개가 있고 CO<sub>2</sub> ${M.MIX_CO2}개가 만들어집니다. 각 O<sub>2</sub>는 쪼개지고, 두 원자는 서로 다른 두 CO<sub>2</sub> 분자로 갑니다.</p>
      <table class="data">
        <tr><th></th><th>C 원자</th><th>O 원자</th></tr>
        <tr><td>반응 전: ${M.MIX.co} CO + ${M.MIX.o2} O<sub>2</sub></td><td>${M.MIX.co}</td><td>${M.MIX.co + 2 * M.MIX.o2}</td></tr>
        <tr><td>반응 후: ${M.MIX_CO2} CO<sub>2</sub></td><td>${M.MIX_CO2}</td><td>${2 * M.MIX_CO2}</td></tr>
      </table>
      <p>원자가 보존되므로 질량도 보존됩니다. CO ${M.MIX.co} mol과 O<sub>2</sub> ${M.MIX.o2} mol의 질량은 ${M.MIX.co} × ${m('CO')} + ${M.MIX.o2} × ${m('O2')} = ${M.MIX_MASS.before.toFixed(2)} g입니다. CO<sub>2</sub> ${M.MIX_CO2} mol의 질량은 ${M.MIX_CO2} × ${m('CO2')} = ${M.MIX_MASS.after.toFixed(2)} g입니다.</p>
      <p>반응식의 균형을 맞출 때는 계수만 바꾸고, 가장 작은 정수비를 사용하세요. 아래 첨자를 바꾸면 다른 물질이 됩니다. CO<sub>2</sub>는 CO가 아닙니다. 입자 그림에서는 생성물을 같은 원자로 그리고, 남은 반응물이 있으면 함께 그리세요.</p>`,
    cam: { target: [ST.mix, 0.2, 0], az: 18, el: 12, dist: 22 }, lit: 'o2', look: {}, scene: 'mix',
    fig: "2CO + O₂ → 2CO₂, 원자 하나하나",
  },
  {
    kicker: '4.4', title: "물리 변화와 화학 변화", sub: "입자 사이의 인력, 또는 입자 내부의 결합",
    body: `
      <p class="lede">입자 수준에서 <b>화학 과정</b>은 화학 결합을 끊고 만듭니다. 상변화 같은 <b>물리 과정</b>은 입자 사이의 인력만 바꿉니다.</p>
      <p>왼쪽에서는 물이 끓습니다. 각 H<sub>2</sub>O 분자는 온전한 채로 액체를 떠납니다. 분자 사이의 수소 결합은 극복되지만 O–H 결합은 모두 그대로입니다. 오른쪽에서는 물이 분해됩니다. ${ch("2H2O -> 2H2 + O2")}. O–H 결합이 끊어지고 H–H 결합과 O=O 결합이 만들어집니다.</p>
      <p>에너지가 차이를 보여 줍니다. 물 1 mol을 기화시키는 데는 ${M.PHASE_E.vap} kJ이 듭니다. 물 분자 1 mol에서 O–H 결합 두 개를 모두 끊는 데는 약 2 × ${M.PHASE_E.OH} = ${2 * M.PHASE_E.OH} kJ이 들며, 이는 스무 배가 넘습니다. 분자 내부의 결합은 분자 사이의 인력보다 훨씬 강합니다.</p>
      <p>분명하게 나눌 수 없는 과정도 있습니다. NaCl이 녹으면 Na<sup>+</sup>와 Cl<sup>−</sup> 사이의 이온 결합이 끊어지고 물과의 새로운 이온–쌍극자 인력이 생깁니다. 물을 증발시키면 NaCl이 되돌아오므로 물리적 변화라고 주장할 수 있고, 결합이 끊어지므로 화학적 변화라고 주장할 수도 있습니다. 좋은 답안은 이름표만 붙이지 않고 근거를 제시합니다.</p>`,
    cam: { target: [ST.phase, 0.2, 0], az: 6, el: 10, dist: 31 }, lit: 'split', look: {}, scene: 'phase',
    fig: "물의 끓음과 분해",
  },
  {
    kicker: '4.5', title: "화학량론", sub: "몰비로 구하는 양",
    body: `
      <p class="lede">균형 맞춘 반응식의 계수는 몰비입니다. 한 양에서 다른 양을 구하려면 몰을 거치세요. 질량 → 몰 → 비 → 몰 → 질량.</p>
      <p><b>한계 반응물.</b> N<sub>2</sub> ${S.mN2.toFixed(1)} g과 H<sub>2</sub> ${S.mH2.toFixed(2)} g이 반응합니다. ${ch("N2 + 3H2 -> 2NH3")}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{N}_2} &= \frac{${S.mN2.toFixed(1)}\ \text{g}}{${m('N2')}\ \text{g/mol}} = ${M.STO_n.N2.toFixed(3)}\ \text{mol} \\ n_{\text{H}_2} &= \frac{${S.mH2.toFixed(2)}\ \text{g}}{${m('H2')}\ \text{g/mol}} = ${M.STO_n.H2.toFixed(3)}\ \text{mol}\end{aligned}`)}</div>
      <p>N<sub>2</sub>가 모두 반응하려면 H<sub>2</sub>가 3 × ${M.STO_n.N2.toFixed(3)} = ${M.STO_need.toFixed(3)} mol 필요한데, 있는 것은 ${M.STO_n.H2.toFixed(3)} mol뿐입니다. H<sub>2</sub>가 <b>한계 반응물</b>입니다. 먼저 소모되어 생성물의 양을 정합니다. N<sub>2</sub>는 상자 속에 남은 분자처럼 <b>과량</b>입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{NH}_3} &= ${M.STO_n.H2.toFixed(3)} \times \tfrac{2}{3} = ${M.STO_nNH3.toFixed(3)}\ \text{mol} \\ m_{\text{NH}_3} &= ${M.STO_nNH3.toFixed(3)} \times ${m('NH3')} = ${M.STO_mNH3.toFixed(1)}\ \text{g}\end{aligned}`)}</div>
      <p>${M.STO_mNH3.toFixed(1)} g이 <b>이론적 수득량</b>입니다. 실제로 ${S.actual.toFixed(1)} g을 얻었다면 <b>수득률</b>은 ${S.actual.toFixed(1)}/${M.STO_mNH3.toFixed(1)} × 100 = ${M.STO_pct.toFixed(1)}%입니다. 남은 양: N<sub>2</sub> ${M.STO_left.toFixed(1)} g.</p>
      <p><b>기체의 경우.</b> 4.1쪽의 Mg ${G.mMg} g은 ${M.GAS_nH2.toFixed(4)} mol이고, H<sub>2</sub> ${M.GAS_nH2.toFixed(4)} mol을 만듭니다(1 : 1). ${G.T} K, ${G.P.toFixed(2)} atm에서 ${tex.inline(String.raw`V = nRT/P = ${sf(M.GAS_V)}\ \text{L}`)}. 용액에서는 몰 수 = 몰 농도 × 부피(L)입니다.</p>`,
    cam: { target: [ST.limit, 0.2, 0], az: -12, el: 8, dist: 22 }, lit: 'excess', look: {}, scene: 'limit',
    fig: "수소가 먼저 소진된다",
  },
  {
    kicker: '4.6', title: "적정 입문", sub: "농도 구하기",
    body: `
      <p class="lede"><b>적정</b>은 농도를 아는 용액인 <b>적정액</b>을 정확히 반응할 때까지 넣어, 물질인 <b>분석 대상 물질</b>의 양을 구하는 방법입니다.</p>
      <p>뷰렛에는 ${T.cB.toFixed(3)} M NaOH가 들어 있습니다. 플라스크에는 농도를 모르는 HCl ${T.Va.toFixed(2)} mL와 지시약 페놀프탈레인 몇 방울이 들어 있습니다. 염기 한 방울마다 산이 일부 중화됩니다. ${ch("H^+(aq) + OH^-(aq) -> H2O(l)")}.</p>
      <p><b>당량점</b>은 넣은 OH<sup>−</sup>의 몰 수가 플라스크 속 H<sup>+</sup>의 몰 수와 같아질 때입니다. 지시약은 <b>종말점</b>에서 분홍색으로 변하며, 좋은 지시약은 종말점이 당량점에 매우 가깝습니다. 여기서 종말점은 ${T.Veq.toFixed(2)} mL에서 나타났습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{OH}^-} &= ${T.cB.toFixed(3)}\ \text{M} \times ${(T.Veq / 1000).toFixed(5)}\ \text{L} \\ &= ${(M.TITR_n / 1000).toFixed(5)}\ \text{mol} \\ [\text{HCl}] &= \frac{${(M.TITR_n / 1000).toFixed(5)}\ \text{mol}}{${(T.Va / 1000).toFixed(5)}\ \text{L}} = ${M.TITR_cA.toFixed(4)}\ \text{M}\end{aligned}`)}</div>
      <p>그래프는 몰 수를 보여 줍니다. 남은 산(잉크색)은 직선으로 줄어 ${T.Veq.toFixed(2)} mL에서 0이 됩니다. 그 이후에는 반응할 상대가 없는 여분의 OH<sup>−</sup>(파란색)가 쌓입니다.</p>
      <p>비율에 주의하세요. H<sub>2</sub>SO<sub>4</sub> 같은 2양성자산은 산 분자 하나당 OH<sup>−</sup>가 두 개 필요합니다.</p>`,
    cam: { target: [ST.titr - 0.1, 1.4, 0], az: 6, el: 6, dist: 32 }, lit: 'flask', look: {}, scene: 'titr',
    fig: "NaOH를 HCl에 넣어 종말점까지",
  },
  {
    kicker: '4.7', title: "화학 반응의 종류", sub: "침전, 산–염기, 산화·환원",
    body: `
      <p class="lede">AP Chemistry는 반응을 무엇이 이동하거나 생기는지에 따라 분류합니다. 녹지 않는 고체, 양성자, 또는 전자입니다.</p>
      <table class="data">
        <tr><th>유형</th><th>일어나는 일</th><th>예</th></tr>
        <tr><td>침전</td><td>용액 속 이온이 결합하여 녹지 않는 고체가 됨</td><td>${ch("Ag^+ + Cl^- -> AgCl(s)")}</td></tr>
        <tr><td>산–염기</td><td>양성자 H<sup>+</sup>가 산에서 염기로 이동함</td><td>${ch("HCl + NH3 -> NH4^+ + Cl^-")}</td></tr>
        <tr><td>산화·환원</td><td>전자가 이동하고 산화수가 변함</td><td>${ch("Zn + Cu^2+ -> Zn^2+ + Cu")}</td></tr>
      </table>
      <p>그림에서는 메테인이 연소합니다. ${ch("CH4 + 2O2 -> CO2 + 2H2O")}. <b>연소</b>는 산화·환원 반응입니다. 탄소는 CH<sub>4</sub>에서 −4이던 산화수가 CO<sub>2</sub>에서 +4가 되므로 산화됩니다. 산소는 O<sub>2</sub>에서 0이던 산화수가 −2가 되므로 환원됩니다.</p>
      <p>몇 가지 간단한 판별법이 있습니다. 한쪽에는 원소가 홑원소 물질로, 다른 쪽에는 화합물 속에 있다면 산화·환원 반응입니다. 두 용액에서 고체가 생기고 산화수가 변하지 않으면 침전 반응입니다. 산이 수산화 이온, 탄산 이온, 암모니아를 만날 때처럼 H<sup>+</sup>가 이동하면 산–염기 반응입니다.</p>`,
    cam: { target: [ST.types, 0.2, 0], az: 20, el: 12, dist: 22 }, lit: 'oxy', look: {}, scene: 'types',
    fig: "메테인이 연소한다: 산화·환원 반응",
  },
  {
    kicker: '4.8', title: "산–염기 반응 입문", sub: "브뢴스테드–로리: 양성자가 이동한다",
    body: `
      <p class="lede"><b>브뢴스테드–로리 산</b>은 양성자(H<sup>+</sup>)를 내놓습니다. <b>브뢴스테드–로리 염기</b>는 비공유 전자쌍을 이용해 양성자를 받습니다.</p>
      <p>물속의 암모니아:</p>
      <div class="eq">${ch("NH3(aq) + H2O(l) <=> NH4^+(aq) + OH^-(aq)")}</div>
      <p>물이 암모니아에 양성자를 주므로 물은 산이고 암모니아는 염기입니다. 질소의 비공유 전자쌍(파란 로브)이 새로운 N–H 결합이 됩니다. 역반응도 양성자 이동입니다. NH<sub>4</sub><sup>+</sup>가 OH<sup>−</sup>에 양성자를 돌려줍니다. 양방향 화살표는 두 방향이 모두 일어난다는 뜻이며, 실제로 암모니아의 대부분은 NH<sub>3</sub>로 남아 있습니다.</p>
      <p>산과, 그 산이 H<sup>+</sup>를 잃고 된 염기는 <b>짝산–짝염기 쌍</b>입니다. 둘은 H<sup>+</sup> 하나만큼 차이가 납니다. 여기서 짝은 H<sub>2</sub>O/OH<sup>−</sup>와 NH<sub>4</sub><sup>+</sup>/NH<sub>3</sub>입니다.</p>
      <p>물은 염기로도 작용할 수 있습니다. HCl과 만나면 물이 양성자를 받습니다: ${ch('HCl(aq) + H2O(l) -> H3O^+(aq) + Cl^-(aq)')}. H<sub>2</sub>O나 HCO<sub>3</sub><sup>−</sup>처럼 양성자를 내놓을 수도, 받을 수도 있는 화학종은 <b>양쪽성</b>입니다. 물속에서 “H<sup>+</sup>”는 H<sub>3</sub>O<sup>+</sup>를 뜻합니다.</p>`,
    cam: { target: [ST.proton - 0.2, 0.2, 0], az: 10, el: 10, dist: 17 }, lit: 'proton', look: {}, scene: 'proton',
    fig: "양성자가 이동한다",
  },
  {
    kicker: '4.9', title: "산화·환원(레독스) 반응", sub: "전자가 이동한다",
    body: `
      <p class="lede"><b>산화</b>는 전자를 잃는 것입니다. <b>환원</b>은 전자를 얻는 것입니다. 둘은 항상 함께 일어나며, 한 화학종이 잃은 전자는 모두 다른 화학종이 얻습니다.</p>
      <p>파란 황산 구리(II) 수용액에 아연 조각을 넣습니다. 표면의 아연 원자는 각각 Cu<sup>2+</sup> 이온에 전자 두 개를 줍니다. 아연은 Zn<sup>2+</sup>로 녹아 나오고, 구리 금속(그림에서는 잉크색)이 조각 위에 남습니다:</p>
      <div class="eq">${ch("Zn(s) -> Zn^2+(aq) + 2e^-")}&emsp;산화<br>${ch("Cu^2+(aq) + 2e^- -> Cu(s)")}&emsp;환원</div>
      <p>Cu<sup>2+</sup>는 <b>산화제</b>입니다. 전자를 받아 환원됩니다. Zn은 <b>환원제</b>입니다. 전자를 주고 산화됩니다.</p>
      <p><b>산화수</b>는 전자의 이동을 추적합니다. 실제 전하가 아니라 계산을 위한 값입니다. 결합하지 않은 원소는 0이고, 단원자 이온은 그 전하와 같습니다. 화합물에서 F는 −1, H는 비금속과 있을 때 +1, O는 보통 −2입니다. 산화수의 합은 화학종의 전하와 같습니다. MnO<sub>4</sub><sup>−</sup>에서 Mn + 4(−2) = −1이므로 Mn은 +7입니다. 산화는 산화수를 높이고, 환원은 산화수를 낮춥니다.</p>
      <p><b>산성 용액에서 균형 맞추기.</b> 각 반쪽 반응의 원자 수를 맞춘 뒤, O는 H<sub>2</sub>O로, H는 H<sup>+</sup>로, 전하는 전자로 맞춥니다. 그다음 전자가 소거되도록 반쪽 반응에 계수를 곱합니다. Mn은 +7에서 +2로 되며 e<sup>−</sup> ${M.MNO4.e}개를 받고, Fe<sup>2+</sup>는 각각 하나씩 내놓으므로 ${M.MNO4.Fe}개가 필요합니다:</p>
      <div class="eq">${ch(`MnO4^- + ${M.MNO4.H}H^+ + ${M.MNO4.Fe}Fe^2+ -> Mn^2+ + ${M.MNO4.Fe}Fe^3+ + ${M.MNO4.W}H2O`)}</div>`,
    cam: { target: [ST.redox + 0.6, 0.0, 0], az: 16, el: 10, dist: 23 }, lit: 'electrons', look: {}, scene: 'redox',
    fig: "아연이 구리(II)에 전자를 준다",
  },
];

const P = x => `${Math.round(100 * x)}%`;
export const PLATES = {
  ice: { text: "물에서 녹는 얼음. 분자는 계속 H₂O이고, 배열만 단단한 격자에서 액체로 바뀝니다. 얼면 다시 되돌아갑니다. 물리 변화입니다.", facts: s => [['melted', P(M.evid(s.c))], ['substance', "반응 전후의 H₂O"]] },
  mg: { text: "염산 속의 마그네슘 리본. Mg 원자가 용액 속에서 Mg²⁺ 이온이 되어 금속이 사라집니다. 새로운 물질이 생기므로 화학 변화(그리고 산화·환원 반응)입니다.", facts: s => [['reacted', P(M.evid(s.c))], ["발생한 H₂", `${(1000 * M.GAS_nH2).toFixed(1)} ${(1000 * M.GAS_nH2 * M.evid(s.c)).toFixed(1)} mmol`]] },
  bubbles: { text: "반응으로 생긴 수소 기체. 기체 발생은 반응의 증거이지만 증명은 아닙니다. 끓는 물에서도 거품이 생깁니다. 여기서 기체는 새로운 물질인 H₂입니다.", facts: () => [['gas', 'H₂'], ['from', `Mg ${M.GAS.mMg} g`], ["298 K, 1 atm에서의 부피", `${M.GAS_V.toFixed(3)} L`]] },
  precip: { text: "반응하는 이온인 Ag⁺와 Cl⁻. 이들이 만나 고체 AgCl이 되어 가라앉습니다. 알짜 이온 반응식은 Ag⁺(aq) + Cl⁻(aq) → AgCl(s)입니다.", facts: s => [["생성된 AgCl 단위체", `${M.paired(s.c)} of ${M.IONIC.pairs}`]] },
  spect: { text: "Na⁺와 NO₃⁻는 구경꾼 이온입니다. 반응 전후에 변함없이 용액 속에 있으므로 알짜 이온 반응식에서 소거됩니다.", facts: () => [['Na⁺', `${M.IONIC.pairs}, 내내 자유로움`], ['NO₃⁻', `${M.IONIC.pairs}, 내내 자유로움`]] },
  co: { text: "일산화 탄소 분자. 각각 C와 O를 그대로 두고 O₂에서 O 원자 하나를 더 얻습니다.", facts: s => [["생성된 CO₂", `${M.formed(s.c, M.MIX_CO2)} of ${M.MIX_CO2}`], ["C 원자", `반응 전후 ${M.MIX.co}`]] },
  o2: { text: "산소 분자. 각 O₂는 쪼개지고, 두 원자는 서로 다른 두 CO 분자와 결합합니다. 그래서 반응식에서 O₂ 하나에 CO 둘이 짝을 이룹니다.", facts: () => [["O 원자", `반응 전 ${M.MIX.co + 2 * M.MIX.o2}, 반응 후 ${2 * M.MIX_CO2}`], ["CO : O₂ : CO₂의 비", '2 : 1 : 2']] },
  boil: { text: "끓는 물. H₂O 분자가 통째로 액체에서 떠납니다. 분자 사이의 수소 결합이 끊어질 뿐 공유 결합은 끊어지지 않습니다. 물리 변화입니다.", facts: s => [["증기 상태에서", `${M.formed(s.c, M.PHASE.boil)} of ${M.PHASE.boil}`], ["ΔH 기화", `${M.PHASE_E.vap} kJ/mol`]] },
  split: { text: "분해되는 물(전기 분해처럼). O–H 결합이 끊어지고 H–H 결합과 O=O 결합이 생깁니다. 새로운 물질이 생기는 화학 변화입니다.", facts: s => [["생성된 생성물", `6개 중 ${M.formed(s.c, 6)}개 (H₂ 4개, O₂ 2개)`], ["O–H 결합 엔탈피", `${M.PHASE_E.OH} kJ/mol`]] },
  n2: { text: "반응하는 질소. N₂ 하나가 NH₃ 두 개에 들어갈 N을 공급합니다.", facts: s => { const k = M.formed(s.c, M.LIMIT_NH3); return [["생성된 NH₃", `${k} of ${M.LIMIT_NH3}`], ["사용된 N₂", `${k / 2}`]]; } },
  h2: { text: "한계 반응물인 수소. N₂ 하나당 H₂ 세 개가 필요하므로, H₂ 아홉 개는 N₂ 세 개와 반응하기에만 충분합니다.", facts: s => { const k = M.formed(s.c, M.LIMIT_NH3); return [["사용된 H₂", `${1.5 * k} of ${M.LIMIT.h2}`], ["N₂ 네 분자 전부에 필요한 양", `${3 * M.LIMIT.n2}`]]; } },
  excess: { text: "과량 반응물: 수소가 다 소모된 뒤 남는 N₂ 하나. 생성물의 양은 이것이 아니라 한계 반응물이 정합니다.", facts: () => [["남은 양", `${M.LIMIT_N2_LEFT} N₂`], ["그램 예시에서", `N₂ ${M.STO_left.toFixed(1)} g`]] },
  burette: { text: `뷰렛은 적정 용액인 ${M.TITR.cB.toFixed(3)} M NaOH를 흘려보내며, 0.01 mL까지 읽습니다. 사용한 부피는 나중 눈금에서 처음 눈금을 뺀 값입니다.`, facts: s => { const v = M.titrV(s.c); return [["첨가한 NaOH", `${v.toFixed(2)} mL`], ["첨가한 OH⁻", `${(M.TITR.cB * v).toFixed(3)} mmol`]]; } },
  flask: { text: `분석 대상 용액: 페놀프탈레인을 넣은 HCl ${M.TITR.Va.toFixed(2)} mL. 페놀프탈레인은 산에서 무색이고 염기에서 분홍색입니다. 종말점에서 색이 변합니다.`, facts: s => { const v = M.titrV(s.c); return [["남은 H⁺", `${M.acidLeft(v).toFixed(3)} mmol`], ['colour', v >= M.TITR.Veq ? 'pink' : 'colourless'], ['[HCl]', `${M.TITR_cA.toFixed(4)} M`]]; } },
  titgraph: { text: "염기 부피에 따른 몰수. 산은 1 mL 넣을 때마다 0.100 mmol씩 줄어 당량점에서 0이 되고, 그 뒤로는 OH⁻가 쌓입니다.", facts: s => { const v = M.titrV(s.c); return [['V', `${v.toFixed(2)} mL`], ["남은 산", `${M.acidLeft(v).toFixed(3)} mmol`], ["과량의 OH⁻", `${M.baseXs(v).toFixed(3)} mmol`]]; } },
  ch4: { text: "연료인 메테인. 탄소가 −4에서 +4로 산화되고, 수소는 +1 그대로 물이 됩니다.", facts: s => [["생성된 생성물", `${M.formed(s.c, M.TYPES_N)} of ${M.TYPES_N}`], ['C', '−4 → +4']] },
  oxy: { text: "산화제인 산소. 각 O 원자는 O₂에서의 0이 CO₂ 또는 H₂O에서 −2가 됩니다. 환원됩니다.", facts: () => [['O', '0 → −2'], ["CH₄ 1개당 O₂", '2']] },
  water: { text: "산으로서의 물: 암모니아에 H⁺를 내놓고 짝염기인 OH⁻가 됩니다.", facts: s => [['now', M.hop(s.c) < 0.5 ? 'H₂O' : 'OH⁻'], ['pair', "H₂O / OH⁻"]] },
  ammonia: { text: "염기로서의 암모니아: N의 비공유 전자쌍이 H⁺를 받아 짝산인 NH₄⁺가 됩니다.", facts: s => [['now', M.hop(s.c) < 0.5 ? 'NH₃' : 'NH₄⁺'], ['pair', "NH₄⁺ / NH₃"]] },
  proton: { text: "양성자 H⁺: 전자를 잃은 수소 원자. 브뢴스테드–로리 산–염기 반응은 이것이 한 화학종에서 다른 화학종으로, 어느 방향으로든 옮겨 가는 것입니다.", facts: s => [['on', M.hop(s.c) < 0.5 ? 'H₂O' : 'NH₃']] },
  zinc: { text: "환원제인 아연 금속. 표면의 각 원자가 전자 두 개를 잃고 Zn²⁺(aq)로 떠납니다. 산화: 0 → +2.", facts: s => [["생성된 Zn²⁺", `${M.redoxDone(s.c)}`]] },
  copper: { text: "산화제인 구리(II) 이온(용액을 파랗게 만듭니다). 각각 전자 두 개를 얻어 구리 금속이 됩니다. 환원: +2 → 0.", facts: s => [["석출된 Cu", `${M.redoxDone(s.c)}`]] },
  electrons: { text: "전자는 맞닿은 곳에서 Zn에서 Cu²⁺로 곧바로 이동합니다. Zn마다 둘을 잃고 Cu²⁺마다 둘을 얻으므로 총합은 항상 같습니다.", facts: s => [["이동한 전자", `${2 * M.redoxDone(s.c)}`]] },
};

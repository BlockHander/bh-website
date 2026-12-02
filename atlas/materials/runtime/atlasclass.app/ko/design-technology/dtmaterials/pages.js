// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, D = M.DENS, R = M.ROD, C = M.CONC, S = M.STIFF, P = M.PAN, W = M.WIRE;
const cap = s => s[0].toUpperCase() + s.slice(1);
const [ST_T, AL_T, CF_T] = M.TUBES;
const strain = E => f(M.SIG / E, 2);

export const PAGES = [
  {
    kicker: "3장", title: "재료", sub: "성질, 분류, 선택",
    body: `
      <p class="lede">모든 제품은 재료의 선택입니다. 자전거 프레임, 머그잔, 휴대 전화 케이스, 셔츠는 각각 해야 할 일, 비용, 쓰고 난 뒤의 운명을 따져 고른 재료를 씁니다.</p>
      <p>설계자는 재료를 몇 가지 <b>부류</b>로 나눕니다. 금속, 고분자, 세라믹, 복합 재료, 목재, 섬유, 스마트 재료입니다. 같은 부류에 속한 재료는 구조를 공유하므로 성질의 계열도 공유합니다.</p>
      <p>이 단원은 재료 실험실이 하는 방식으로 이 성질들을 측정합니다. <b>밀도</b>, <b>강도</b>, <b>강성</b>, <b>인성</b>, <b>경도</b>, <b>전도율</b>을 각각 풀이한 예와 함께 다룹니다. 그다음에는 이를 써서 제품에 쓸 재료를 <b>선정</b>합니다. 모든 부류를 한 장에 올려놓은 성질 차트를 쓰고, 그 결과를 비용, 구하기 쉬움, 지속 가능성과 견주어 봅니다.</p>`,
    cam: { target: [ST.classes, 1.4, 0], az: 0, el: 20, dist: 66 }, lit: 'classmark', look: {}, scene: 'classes',
    fig: "재료의 일곱 가지 분류",
  },
  {
    kicker: "A3.1 · IB 디자인 기술", title: "재료의 분류", sub: "금속, 고분자, 세라믹, 복합 재료, 목재, 섬유",
    body: `
      ${tbl(['class', 'examples', "대표적인 성질"], [
        ["<b>금속</b>", "철 계열: 연강, 스테인리스강, 주철. 비철: 알루미늄, 구리, 티타늄. 황동 같은 합금", "강하고, 뻣뻣하고, 질기고, 연성이 있음. 열과 전기를 전도함"],
        ["<b>고분자</b>", "열가소성: PP, PET, ABS, PLA, 아크릴. 열경화성: 에폭시, 멜라민, 폴리에스터 수지", "가볍고, 성형이 싸고, 절연성. 강성은 낮음"],
        ["<b>세라믹</b>", "점토 제품, 유리, 알루미나, 콘크리트", "단단하고, 뻣뻣하고, 열에 강함. 잘 부서짐. 인장에 약함"],
        ["<b>복합 재료</b>", "CFRP, GFRP, 철근 콘크리트, 합판", "맞춤형: 강한 섬유가 하중을 지고, 기지가 그것을 붙들어 줌"],
        ["<b>목재</b>", "활엽수재(참나무, 너도밤나무), 침엽수재(소나무), 가공 판재(MDF, 합판)", "가볍고 재생 가능. 성질은 나뭇결에 따라 다름"],
        ["<b>섬유</b>", "천연 섬유(면, 양모, 비단)와 합성 섬유(폴리에스터, 나일론)", "유연하고 가벼움. 직조하거나 편직하여 천으로 만듦"],
      ])}
      <p>그림은 고분자 두 가지를 가열합니다. <b>열가소성 플라스틱</b>은 긴 사슬이 약한 힘으로만 서로 붙들려 있습니다. ${M.TEMP.room} °C에서 ${M.TEMP.hot} °C 쪽으로 데우면 사슬이 서로 미끄러지며 플라스틱이 부드러워지고, 몇 번이고 다시 성형할 수 있어서 재활용됩니다. <b>열경화성 플라스틱</b>은 사슬이 강한 가교로 이어져 굳으며, 열로는 가교를 풀 수 없어서 단단한 상태로 남고(타기 전까지) 다시 녹일 수 없습니다. 주전자 손잡이와 전기 부품이 열경화성인 까닭입니다.</p>`,
    cam: { target: [ST.plastics, 3, 0], az: 0, el: 12, dist: 58 }, lit: 'xlinks', look: {}, scene: 'plastics',
    fig: "가열한 열가소성 수지와 열경화성 수지",
  },
  {
    kicker: "A3.1 · IB 디자인 기술", title: "스마트 재료", sub: "자극에 반응하는 성질",
    body: `
      <p class="lede"><b>스마트 재료</b>는 온도, 빛, 응력, 전기장 같은 주변의 변화에 반응하여 성질 하나를 바꾸고, 자극이 사라지면 다시 원래대로 돌아옵니다.</p>
      ${tbl(['material', 'stimulus', 'response', "사용된 곳"], [
        ["<b>형상 기억 합금</b>(니티놀)", 'temperature', "훈련된 모양으로 돌아옵니다", "안경테, 액추에이터, 스텐트"],
        ["<b>열변색 안료</b>", 'temperature', "changes color", "주전자, 아기용 숟가락, 머그컵"],
        ["<b>광변색</b>", "자외선", 'darkens', "햇빛에 색이 변하는 렌즈"],
        ["<b>압전</b>", 'stress', "전압을 만듭니다(그리고 전압을 받으면 휩니다)", "가스 라이터, 센서, 부저"],
        ["<b>전기유변·자기유변 유체</b>", "전기장 또는 자기장", "거의 고체처럼 굳어집니다", "자동차 서스펜션의 댐퍼"],
        ["<b>QTC</b>(양자 터널링 복합 재료)", 'pressure', "절연체가 도체가 됩니다", "터치 스위치"],
      ])}
      <p>그림에서는 니티놀 스프링이 차가울 때 눌려, 하중을 치워도 눌린 채로 있습니다. <b>오스테나이트 종료</b> 온도, 여기서는 약 ${M.SMA.af} °C를 넘어 가열하면 결정 구조가 원래대로 돌아가면서 스프링이 기억해 둔 길이로 튀어 오르며, 작은 액추에이터를 모터 없이 구동할 만한 실제 힘을 냅니다. 그 옆의 열변색 타일은 같은 가열에서 색이 변합니다.</p>`,
    cam: { target: [ST.sma, 2, 0], az: 18, el: 14, dist: 42 }, lit: 'spring', look: {}, scene: 'sma',
    fig: "형상 기억 스프링과 열변색 타일",
  },
  {
    kicker: "A3.1 · IB 디자인 기술", title: "밀도와 강도", sub: "부피당 질량. 재료가 견딜 수 있는 응력",
    body: `
      <p class="lede"><b>밀도</b>는 단위 부피당 질량입니다. ${D.a} × ${D.b} × ${D.c} mm 알루미늄 블록의 질량이 ${D.m} g이면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m}{V} = \frac{${D.m}\ \text{g}}{${D.V}\ \text{cm}^3} = ${f(D.rho, 1)}\ \text{g/cm}^3`)}</div>
      <p><b>응력</b>은 단면의 단위 면적에 작용하는 힘으로, σ = <i>F</i>/<i>A</i>이며 단위는 N/mm²(= MPa)입니다. 지름 ${R.d} mm 알루미늄 막대를 ${R.F} N으로 당기면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{F}{A} = \frac{${R.F}\ \text{N}}{\pi (${R.d}\ \text{mm})^2/4} = \frac{${R.F}}{${f(R.A, 1)}} = ${f(R.sigma, 1)}\ \text{MPa}`)}</div>
      <p>재료의 <b>강도</b>는 파괴되기 전까지 견딜 수 있는 응력이며, 하중의 방향에 따라 달라질 수 있습니다. <b>인장 강도</b>는 당기는 힘을, <b>압축 강도</b>는 짓누르는 힘을 견딥니다. 콘크리트가 대표적인 예입니다. 약 ${C.comp} MPa에서 부서지지만 인장에서는 약 ${C.tens} MPa에서 갈라집니다. 그림에서 길이 ${C.d} mm의 두 시편은 단면이 같은 ${r0(C.A)} mm²입니다. 인장을 받는 막대는 ${f(C.Ft, 1)} kN에서 갈라지고, 원기둥은 그 열 배인 ${f(C.Fc, 1)} kN까지 버티다가 부서집니다. 그래서 콘크리트 보는 당겨지는 곳에 강철 막대로 보강합니다.</p>`,
    cam: { target: [ST.strength - 2, 2.4, 0], az: 12, el: 14, dist: 60 }, lit: 'tensbar', look: {}, scene: 'strength',
    fig: "압축과 인장을 받는 콘크리트",
  },
  {
    kicker: "A3.1 · IB 디자인 기술", title: "강성", sub: "영률, E = σ/ε",
    body: `
      <p class="lede"><b>강성</b>은 하중을 받을 때 휘거나 늘어나는 것에 대한 저항입니다. 재료가 아직 탄성 상태일 때(하중을 치우면 되돌아올 때) 응력과 <b>변형률</b>의 비인 <b>영 계수</b> <i>E</i>로 측정합니다.</p>
      <p>변형률은 길이의 변화 비율 ε = Δ<i>L</i>/<i>L</i>이며 단위가 없습니다. 길이 ${S.L} mm의 강철 타이가 응력 ${S.sigma} MPa에서 ${S.dL} mm 늘어나면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\varepsilon = \frac{\Delta L}{L} = \frac{${S.dL}}{${S.L}} = ${S.eps}, \qquad E = \frac{\sigma}{\varepsilon} = \frac{${S.sigma}\ \text{MPa}}{${S.eps}} = ${r0(S.E * 1000)}\ \text{MPa} = ${S.E}\ \text{GPa}`)}</div>
      ${tbl(['material', "<i>E</i> (GPa)"], M.MODS.map(([n, e]) => [n, `${e}`]))}
      <p>그림에서는 막대 세 개가 ${M.SIG} MPa까지 올라가는 같은 응력을 받습니다. σ 대 ε 그래프에서 각 재료는 기울기가 <i>E</i>인 직선이며, 가파를수록 뻣뻣합니다. ${M.SIG} MPa에서 강철의 변형률은 ${strain(200)} × 10⁻³, CFRP는 ${strain(110)} × 10⁻³, 알루미늄은 ${strain(70)} × 10⁻³로, 강철의 세 배 가까이 됩니다. (막대가 늘어나는 정도는 확대해서 그렸습니다.) <b>탄성</b>은 이렇게 되돌아오는 성질이며, 탄성 한계를 넘으면 재료는 <b>소성</b>으로 영구히 변형됩니다.</p>`,
    cam: { target: [ST.stiff - 0.8, 2.4, 0], az: 0, el: 8, dist: 58 }, lit: 'e_steel', look: {}, scene: 'stiff',
    fig: "같은 응력을 받는 세 가지 재료",
  },
  {
    kicker: "A3.1 · IB 디자인 기술", title: "인성, 연성, 경도", sub: "재료가 파괴되는 방식",
    body: `
      <p class="lede"><b>인성</b>은 재료가 파단되기 전까지 흡수하는 에너지로, 응력–변형률 곡선 아래의 면적입니다. 인성이 큰 재료는 균열과 충격을 견디고, <b>취성</b> 재료는 거의 예고 없이 부러집니다.</p>
      <p>그림은 곡선 두 개를 그립니다(예시 값). <b>연성</b> 금속은 ${M.DUCT.sy} MPa에서 항복하고 ${M.DUCT.su} MPa까지 가공 경화되며 ${M.PCT_EL}%까지 늘어난 뒤 끊어집니다. <b>연성</b>은 끊어지지 않고 늘어나는(예를 들어 철사로 뽑히는) 능력이며 연신율의 백분율로 나타냅니다. 세라믹은 변형률 ${f(M.BRIT.ef * 1000, 2)} × 10⁻³에서 ${M.BRIT.sf} MPa로 끊어집니다. 세라믹도 거의 비슷하게 강하지만, 곡선 아래 면적은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\text{ductile: } \approx ${r0(M.TOUGH_D)}\ \text{MJ/m}^3, \qquad \text{brittle: } \tfrac12 (${M.BRIT.sf})(${f(M.BRIT.ef, 5)}) = ${f(M.TOUGH_B, 2)}\ \text{MJ/m}^3`)}</div>
      <p>그래서 금속은 약 ${r0(M.TOUGH_D / M.TOUGH_B)}배 질깁니다. <b>전성</b>은 이에 대응하는 성질로, 압축에서 망치질이나 압연으로 모양을 잡을 수 있는 능력입니다.</p>
      <p><b>경도</b>는 긁힘, 마모, 압입에 대한 저항입니다. 단단한 압자를 정해진 하중으로 눌러 넣고 눌린 자국을 재서 시험합니다.</p>
      ${tbl(['test', "압입자와 측정하는 값"], M.HARD.map(([t, d]) => [`<b>${t}</b>`, d]))}`,
    cam: { target: [ST.tough - 2, 2.2, 0], az: 8, el: 10, dist: 58 }, lit: 'toughness', look: {}, scene: 'tough',
    fig: "면적으로 본 인성과 경도 시험",
  },
  {
    kicker: "A3.1 · IB 디자인 기술", title: "열전도도와 전기 전도도", sub: "열과 전류가 얼마나 잘 통하는가",
    body: `
      <p class="lede"><b>열전도율</b> <i>k</i>는 열이 재료를 얼마나 쉽게 통과하는지를 재고, <b>전기 비저항</b> ρ는 재료가 전류를 얼마나 강하게 막는지를 잽니다(그 역수가 전기 전도율입니다).</p>
      ${tbl(['material', "<i>k</i> (W/m K)", "비저항(Ω m)"], M.COND.map(([n, k, , rho]) => [n, `${k}`, rho < 1 ? `${f(rho * 1e8, 1)} × 10⁻⁸` : `약 10¹²`]).concat(M.MORE_K.map(([n, k]) => [n, `${k}`, 'insulator'])))}
      <p>그림에서는 길이 200 mm의 막대 네 개가 뜨거운 블록 하나 위에 서 있습니다. 열은 각 막대를 따라 대략 2√(α<i>t</i>)만큼 닿으며, α는 열확산율입니다. ${M.HEAT_T} s 뒤에는 ${M.COND.map(([n, , a]) => `${n}을(를) 따라 ${r0(M.front(a, M.HEAT_T) * 1000)} mm`).join(', ')}만큼 번졌습니다.</p>
      <p>두께 ${P.L * 1000} mm, 면적 ${P.A} m²의 냄비 바닥을 사이에 두고 온도 차가 ${P.dT} °C일 때 흐르는 열은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`P = \frac{kA\Delta T}{L} = \frac{${P.k}\times${P.A}\times${P.dT}}{${P.L}} = ${r0(P.P)}\ \text{W}`)}</div>
      <p>그리고 단면 ${f(W.A * 1e6, 1)} mm²의 구리선 ${W.L} m의 저항은 <i>R</i> = ρ<i>L</i>/<i>A</i>로 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`R = \frac{(1.7\times10^{-8})(${W.L})}{${f(W.A * 1e6, 1)}\times10^{-6}} = ${f(W.R, 3)}\ \Omega`)}</div>
      <p>그래서 냄비는 금속으로, 손잡이는 고분자나 목재로 만들고, 전선은 PVC로 감싼 구리를 씁니다.</p>`,
    cam: { target: [ST.conduct + 1, 1.8, 0], az: 0, el: 22, dist: 52 }, lit: 'fronts', look: {}, scene: 'conduct',
    fig: "네 막대를 따라 퍼지는 열",
  },
  {
    kicker: "B3.1 · IB 디자인 기술", title: "성질 도표", sub: "모든 재료를 한 장에",
    body: `
      <p class="lede"><b>애시비 차트</b>는 모든 재료의 한 성질을 다른 성질에 대해 한꺼번에 그리며, 거품과 강철이 모두 들어가도록 로그 눈금을 씁니다. 등급마다 다르므로 재료 계열마다 하나의 거품이 채워집니다.</p>
      <p>그림은 영 계수를 밀도에 대해 그립니다. 금속은 오른쪽 위(뻣뻣하고 무거움), 고분자는 가운데, 엘라스토머와 폼은 왼쪽 아래에 있습니다. 목재는 거품이 둘입니다. 나뭇결 방향으로는 결을 가로지르는 방향보다 열 배 넘게 뻣뻣합니다.</p>
      <p>로그 눈금에서는 기울기가 1인 직선이 같은 <b>비강성</b> <i>E</i>/ρ를 가진 재료를 잇습니다. 빨간 기준선은 <i>E</i>/ρ = ${M.GUIDE.lo}에서 ${M.GUIDE.hi}까지 훑으며, 기준선 위에서 파랗게 바뀌는 거품은 무게에 비해 선보다 더 뻣뻣합니다. 거품 중심에서의 비강성은 다음과 같습니다.</p>
      ${tbl(['material', "<i>E</i>/ρ (GPa per Mg/m³)"], [0, 1, 2, 4, 6, 9, 11].map(i => [M.ASHBY[i][0], f(M.specific(M.ASHBY[i]), 1)]))}
      <p>강철, 알루미늄, 티타늄은 모두 ${r0(M.specific(M.ASHBY[0]))} 근처가 나옵니다. 무게당으로는 인장에서 거의 똑같이 뻣뻣합니다. CFRP는 두 배 넘게 좋으며, 그램 하나가 아쉬운 곳에 쓰이는 이유입니다. 강도, 비용, 내재 에너지, 전도율 차트도 같은 방식으로 읽습니다.</p>`,
    cam: { target: [ST.ashby, 1, 0], az: 0, el: 4, dist: 46 }, lit: 'guide', look: {}, scene: 'ashby',
    fig: "밀도에 따른 영률",
  },
  {
    kicker: "B3.1 · IB 디자인 기술", title: "재료 선택하기", sub: "자전거의 다운 튜브",
    body: `
      <p class="lede">재료 선정은 부품이 무엇을 해야 하는지에서 시작합니다. 자전거 파이프는 <b>뻣뻣</b>해야 하고(타는 사람 아래에서 휘지 않아야 하고) <b>가벼워야</b> 하며, 지름은 프레임 설계가 정합니다.</p>
      <p>지름 <i>D</i>, 벽 두께 <i>t</i>인 얇은 벽의 파이프에서 굽힘 강성은 <i>E t</i>에 비례합니다. 그래서 강성이 같으려면 <i>E</i>가 작아질수록 벽이 두꺼워져야 하고(<i>t</i> ∝ 1/<i>E</i>), 질량 ρπ<i>DtL</i>은 ρ/<i>E</i>를 따릅니다. 가장 가벼운 파이프는 <i>E</i>/ρ가 가장 큰 재료이며, 차트에서 곧바로 읽을 수 있습니다.</p>
      <p>길이 ${M.TUBE.D} mm, 지름 ${M.TUBE.L * 1000} mm이고 강철 벽 두께가 ${M.TUBE.t0} mm인 파이프를 기준으로 삼습니다.</p>
      ${tbl(['material', "<i>E</i> (GPa)", "벽 두께(mm)", "질량(g)"], M.TUBES.map(T => [T.n, `${T.E}`, f(T.t, 2), f(T.m * 1000, 0)]))}
      <div class="eq">${tex(String.raw`m_\text{steel} = \rho\pi D t L = ${ST_T.rho}\times\pi\times${M.TUBE.D / 1000}\times${f(ST_T.t / 1000, 3)}\times${M.TUBE.L} = ${f(ST_T.m, 3)}\ \text{kg}`)}</div>
      <p>세 파이프는 같은 하중에서 정확히 똑같이 휩니다. 알루미늄의 벽은 ${f(AL_T.t, 2)} mm이지만 질량 ${f(AL_T.m * 1000, 0)} g은 강철과 거의 같으며, 이는 둘의 <i>E</i>/ρ가 같다는 예측과 맞습니다. CFRP 파이프는 ${f(CF_T.m * 1000, 0)} g으로 ${r0(100 * (1 - CF_T.m / ST_T.m))}% 가볍습니다. (실제로는 알루미늄 파이프를 더 굵게 만들어 이 점을 보완합니다.)</p>`,
    cam: { target: [ST.tubes - 2.6, 2.4, 0], az: 14, el: 10, dist: 58 }, lit: 'tube_CFRP', look: {}, scene: 'tubes',
    fig: "강성이 같은 세 튜브",
  },
  {
    kicker: "B3.1 · IB 디자인 기술", title: "비용, 구하기 쉬움, 지속 가능성", sub: "선택의 나머지 요소",
    body: `
      <p class="lede">성질은 선택의 폭을 좁히지만, 최종 결정은 <b>비용</b>, <b>구하기 쉬움</b>, <b>지속 가능성</b>도 따집니다.</p>
      <p>킬로그램당으로는 CFRP의 가격이 강철의 약 ${CF_T.cost}배이고, <b>내재 에너지</b>(추출하고 가공하는 데 쓴 에너지)는 ${r0(CF_T.ee / ST_T.ee)}배입니다. 하지만 설계는 킬로그램이 아니라 파이프를 씁니다. 각 파이프의 질량을 곱하면(대략적인 일반값) 다음과 같습니다.</p>
      ${tbl(['tube', "질량(g)", "내재 에너지(MJ)", "가격($)"], M.TUBES.map(T => [T.n, f(T.m * 1000, 0), f(T.energy, 1), f(T.price, 2)]))}
      <p>가벼운 CFRP 파이프는 이제 알루미늄보다 에너지가 적게 들지만 강철보다는 여전히 많고, 가격은 훨씬 높은 채로 남습니다. 시내용 자전거는 강철을, 경주용 자전거는 CFRP를 고를 수 있습니다.</p>
      <ul>
        <li><b>비용</b>: 원재료에 가공비를 더한 것입니다. 싸지만 모양을 잡기 어려운 재료는 결국 더 들 수 있습니다.</li>
        <li><b>구하기 쉬움</b>: 소재의 형태와 크기, 소수의 나라에서만 공급되는지(일부 금속은 핵심 원자재입니다), 납기, 최소 주문량.</li>
        <li><b>지속 가능성</b>: 내재 에너지와 탄소, 재생 가능하거나 재활용할 수 있는지(강철과 알루미늄은 잘 재활용되지만 열경화성 플라스틱과 CFRP는 거의 되지 않습니다), 독성, 제품의 수명.</li>
        <li><b>심미성과 문화</b>: 보기에 어떤지, 어떻게 느껴지고 받아들여지는지, 사용자가 무엇을 믿는지.</li>
      </ul>`,
    cam: { target: [ST.impact, 1.2, 0], az: 0, el: 4, dist: 56 }, lit: 'pertube', look: {}, scene: 'impact',
    fig: "kg당과 튜브당",
  },
];

const cls = M.CLASSES.reduce((a, [n, sub, ex]) => ({ ...a, [n === 'smart materials' ? 'smart' : n]: { text: `${cap(n)}: ${sub}.`, facts: () => [['sample', ex]] } }), {});
export const PLATES = {
  ...cls,
  classmark: { text: "고리가 한 부류에서 다음 부류로 옮겨 갑니다.", facts: s => [['class', M.CLASSES[M.cycle(s, 'classes', 7).k][0]]] },
  tplastic: { text: "열가소성 플라스틱: 약한 힘으로 붙들린 긴 사슬. 가열하면 서로 미끄러져 시료가 부드러워지고 처집니다.", facts: s => [['temperature', `${r0(M.tempAt(M.U(s, 'plastics')))} °C`]] },
  tset: { text: "열경화성 플라스틱: 같은 사슬이지만 가교되어 있습니다. 가열해도 거의 움직이지 않습니다.", facts: () => [['remoldable', 'no']] },
  xlinks: { text: "가교: 수지가 굳을 때 생기는 강한 공유 결합. 열경화성 플라스틱을 다시 녹일 수 없는 까닭입니다.", facts: () => [] },
  hotplate: { text: "두 시료 아래의 가열판.", facts: s => [['temperature', `${r0(M.tempAt(M.U(s, 'plastics')))} °C`], ['range', `${M.TEMP.room}–${M.TEMP.hot} °C`]] },
  spring: { text: "니티놀 스프링: 차가울 때 변형되어 있다가 전이 온도를 넘어 가열하면 기억해 둔 모양을 되찾습니다.", facts: s => [['heat', `${r0(100 * M.smaAt(M.U(s, 'sma')).heat)}%`], ['A_f', `${M.SMA.af} °C`]] },
  press: { text: "하중이 차가운 스프링을 누릅니다.", facts: () => [] },
  heater: { text: "스프링 아래의 가열기.", facts: () => [] },
  thermo: { text: "열변색 타일: 따뜻해지면 안료의 색이 변합니다.", facts: () => [] },
  compcyl: { text: `지름 ${C.d} mm의 콘크리트 원기둥, 압축 중.`, facts: s => [['load', `${r0(C.Fc * M.loadAt(M.U(s, 'strength')))} kN`], ["에서 부서짐", `${f(C.Fc, 1)} kN`]] },
  platens: { text: "시험기의 강철 압반.", facts: () => [] },
  tensbar: { text: `단면이 같은 콘크리트 막대, 인장 중. 하중의 십분의 일에서 갈라집니다.`, facts: () => [["에서 갈라짐", `${f(C.Ft, 1)} kN`], ["인장 강도", `${C.tens} MPa`]] },
  loads: { text: "하중: 원기둥은 밀고, 막대는 당깁니다.", facts: () => [['area', `${r0(C.A)} mm²`]] },
  block: { text: "저울 위의 알루미늄 블록.", facts: () => [['volume', `${D.V} cm³`], ['mass', `${D.m} g`], ['density', `${f(D.rho, 1)} g/cm³`]] },
  ...Object.fromEntries(M.ELINES.map(([n, E]) => [`e_${n}`, { text: `${cap(n)}: 응력–변형률 직선의 기울기는 E = ${E} GPa입니다.`, facts: s => { const sg = M.sweep(M.U(s, 'stiff'), 0, M.SIG); return [['σ', `${r0(sg)} MPa`], ['ε', `${f(sg / E, 2)} × 10⁻³`]]; } }])),
  wall: { text: "막대의 왼쪽 끝을 붙드는 단단한 지지대.", facts: () => [] },
  ductile: { text: "연성 금속(예시): 항복, 가공 경화, 네킹, 파단.", facts: () => [['yield', `${M.DUCT.sy} MPa`], ["인장 강도", `${M.DUCT.su} MPa`], ['elongation', `${M.PCT_EL}%`]] },
  toughness: { text: "곡선 아래 면적: 단위 부피당 흡수하는 에너지.", facts: () => [['ductile', `${r0(M.TOUGH_D)} MJ/m³`], ['brittle', `${f(M.TOUGH_B, 2)} MJ/m³`]] },
  brittle: { text: "취성 세라믹: 파단까지 직선.", facts: () => [["에서 파단", `${M.BRIT.sf} MPa`], ['strain', `${f(M.BRIT.ef * 1000, 2)} × 10⁻³`]] },
  indenter: { text: "비커스 시험: 다이아몬드 피라미드를 눌러 넣고, 자국의 대각선으로 경도를 구합니다.", facts: () => [] },
  hot: { text: "각 막대의 한쪽 끝을 가열하는 뜨거운 블록.", facts: () => [] },
  fronts: { text: "열이 각 막대를 따라 얼마나 닿았는지, 대략 2√(αt).", facts: s => { const t = M.HEAT_T * M.smooth(0.02, 0.85, M.U(s, 'conduct')); return M.COND.map(([n, , a]) => [n, `${r0(Math.min(M.front(a, t) * 1000, 200))} mm`]); } },
  ...Object.fromEntries(M.COND.map(([n, k, a, rho], i) => [`bar_${i}`, { text: `길이 200 mm의 ${n} 막대.`, facts: () => [['k', `${k} W/m K`], ['α', `${f(a * 1e6, 2)} mm²/s`]] }])),
  bubbles: { text: "각 재료 계열이 밀도와 계수의 범위로 이루어진 거품으로 표시됩니다.", facts: () => [] },
  beats: { text: "기준선 위의 거품: 무게에 비해 더 뻣뻣합니다.", facts: s => { const c = M.guideAt(M.U(s, 'ashby')); return [["이것보다 큼 E/ρ = " + f(c, 0), M.ASHBY.filter(r => M.specific(r) > c).map(r => r[0]).join(', ')]]; } },
  guide: { text: "기준선 E/ρ = c, 로그 눈금에서 기울기 1.", facts: s => [['c', f(M.guideAt(M.U(s, 'ashby')), 0)]] },
  supports: { text: "각 튜브 양 끝의 지지대.", facts: () => [['span', `${M.TUBE.L * 1000} mm`]] },
  tload: { text: "각 파이프의 가운데에 같은 하중. 각각 같은 양만큼 휩니다(확대해서 그림).", facts: () => [] },
  ...Object.fromEntries(M.TUBES.map(T => [`tube_${T.n}`, { text: `지름 ${M.TUBE.D} mm의 ${T.n} 파이프.`, facts: () => [['E', `${T.E} GPa`], ['wall', `${f(T.t, 2)} mm`], ['mass', `${f(T.m * 1000, 0)} g`]] }])),
  massbars: { text: "각 튜브의 질량.", facts: () => M.TUBES.map(T => [T.n, `${f(T.m * 1000, 0)} g`]) },
  perkg: { text: "킬로그램당 내재 에너지와 가격(대략적인 일반값).", facts: () => M.TUBES.map(T => [T.n, `${T.ee} MJ/kg, $${f(T.cost, 1)}/kg`]) },
  pertube: { text: "파이프당: 킬로그램당 값에 파이프의 질량을 곱함.", facts: () => M.TUBES.map(T => [T.n, `${f(T.energy, 1)} MJ, $${f(T.price, 2)}`]) },
};

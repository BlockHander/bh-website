// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const org = k => M.ORGANS.find(o => o.key === k);
const orgNow = s => M.ORGANS[M.cycle(s, 'tract', M.ORGANS.length).k];
const sp = k => M.SPLIT.find(p => p.key === k);
const dc = k => M.DUCTS.find(d => d.key === k);
const at = k => M.ATP.find(a => a.key === k);
const mk = M.MEAL, kc = M.KCAL;

export const PAGES = [
  {
    kicker: "8장", title: "소화와 물질대사", sub: "소화관, 화학적 소화, 흡수, 그리고 세포가 음식에서 에너지를 얻는 과정",
    body: `
      <p class="lede">음식은 세포막을 통과할 수 없는 큰 분자로 이루어져 있습니다. 소화는 이를 혈액으로 흡수될 수 있는 작은 분자로 쪼개고, 물질대사는 이를 에너지와 건축 재료로 바꿉니다.</p>
      <p><b>소화관</b>은 입에서 항문까지 이어지는 긴 관 하나입니다. <b>부속 기관</b>(이, 혀, 침샘, 간, 쓸개, 이자)은 소화를 돕지만 음식이 그 속을 지나지는 않습니다. 그림은 이들을 차례로 밝힙니다.</p>
      ${tbl(['organ', 'does'], M.ORGANS.map(o => [o.name, o.does]))}
      <p>이 과정에서 소화계는 6가지 일을 합니다. <b>섭취</b>, <b>추진</b>(삼키기, 연동 운동), <b>물리적 소화</b>(씹기, 휘젓기), <b>화학적 소화</b>(효소), <b>흡수</b>, <b>배변</b>입니다. 큰창자에서는 물이 흡수되고, 수조 개의 세균이 남은 섬유소를 발효시키며 일부 비타민(비타민 K와 일부 비타민 B)을 만듭니다.</p>`,
    cam: { target: [ST.tract, 6.2, 0], az: -10, el: 6, dist: 22 }, lit: 'stomach', look: {}, scene: 'tract',
    fig: "소화계",
  },
  {
    kicker: '8.1', title: "입, 식도, 위", sub: "씹기, 삼키기, 연동 운동, 산",
    body: `
      <p class="lede">입에서는 씹기가 음식을 잘게 찢고, 침이 음식을 적시며 녹말을 소화하기 시작하여 부드러운 덩어리인 <b>음식 덩어리</b>(식괴)를 만듭니다.</p>
      <p>삼키면 음식 덩어리가 인두로 밀려 들어가고, 후두덮개가 후두를 덮어서 음식이 기도가 아니라 <b>식도</b>로 내려갑니다. 그다음 <b>연동 운동</b>이 이어받습니다. 음식 덩어리 뒤쪽의 근육 고리가 수축하고 앞쪽은 이완하면서 물결이 아래로 움직입니다. 떨어지는 것이 아니라 짜내는 것이므로 누워서도, 거꾸로 서서도 삼킬 수 있습니다. 그림은 물결 하나를 보여 줍니다.</p>
      <p><b>위</b>는 음식을 저장하고 위액으로 휘젓습니다.</p>
      <ul>
        <li><b>염산</b>은 내용물을 pH ${M.PH[0]}–${M.PH[1]}의 아주 강한 산성으로 만듭니다. 대부분의 미생물을 죽이고 단백질을 풀어 줍니다.</li>
        <li><b>펩신</b>은 비활성 펩시노젠으로 만들어져 산에 의해 활성화되며, 단백질 소화를 시작합니다.</li>
        <li>두꺼운 <b>점액</b>층이 위벽을 자기 산으로부터 보호합니다. 이것이 실패하면 궤양이 생깁니다(흔히 세균 <i>H. pylori</i>와 관련됨).</li>
      </ul>
      <p>그 결과 죽처럼 된 <b>유미즙</b>은 유문 조임근을 통해 조금씩 작은창자로 내보내집니다.</p>`,
    cam: { target: [ST.esoph, 5.0, 0], az: -10, el: 6, dist: 32 }, lit: 'squeeze', look: {}, scene: 'esoph',
    fig: "연동 운동",
  },
  {
    kicker: '8.2', title: "화학적 소화", sub: "효소가 중합체를 단위체로 분해합니다",
    body: `
      <p class="lede">각 영양소는 더 작은 단위가 사슬처럼 이어진 중합체입니다. 소화 효소는 단위 사이의 결합을 끊으며, 끊을 때마다 물 분자 하나를 더합니다. 이것이 <b>가수분해</b>입니다.</p>
      ${tbl(['nutrient', "분해되어:", 'enzymes', 'where'], M.SPLIT.map(p => [p.name, p.into, p.enzyme, p.where]))}
      <p>각 효소는 열쇠가 자물쇠 하나에 맞듯 한 종류의 결합에 맞습니다. 그래서 식사 한 끼를 소화하려면 여러 곳에서 여러 효소가 필요합니다. 그림은 각 중합체를 차례로 끊습니다.</p>
      <p>지방은 특별합니다. 물과 섞이지 않아 뭉칩니다. 간에서 나온 <b>담즙</b>이 이를 작은 방울로 쪼갭니다(<b>유화</b>). 그러면 리페이스가 작용할 표면이 훨씬 넓어집니다. 담즙에는 효소가 없으며, 주방 세제처럼 작용합니다.</p>
      <p>탄수화물과 단백질 소화의 마지막 단계는 작은창자 표면에서, 세포의 <b>솔 가장자리 효소</b>가 맡습니다. 젖당 불내증이 있는 사람은 이 가운데 하나인 락테이스를 너무 적게 만듭니다.</p>`,
    cam: { target: [ST.enzymes, 5.4, 0], az: -6, el: 6, dist: 30 }, lit: 'carb', look: {}, scene: 'enzymes',
    fig: "사슬 끊기",
  },
  {
    kicker: '8.3', title: "작은창자에서의 흡수", sub: "주름, 융털, 미세융털",
    body: `
      <p class="lede">거의 모든 흡수는 작은창자에서 일어나며, 살아 있는 사람의 작은창자는 길이가 약 ${M.SI.m} m(${M.SI.ft} ft)입니다. 가장 중요한 것은 그 표면적입니다.</p>
      <p>세 단계의 접힘이 표면적을 늘립니다.</p>
      <ul>
        <li>벽 자체의 <b>돌림주름</b>.</li>
        <li>주름을 덮은, 높이 약 1 mm의 손가락 모양 돌기인 <b>융털</b>.</li>
        <li>모든 흡수 세포에 있는 “솔 가장자리”인 <b>미세융털</b>.</li>
      </ul>
      <p>이들이 합쳐져 흡수 면적이 ${M.SI.fold}배 넘게 늘어 약 ${M.SI.area} m²가 됩니다.</p>
      <p>각 융털에는 모세혈관 그물과 가운데의 림프 모세관인 <b>암죽관</b>이 있습니다. 당, 아미노산, 물, 무기질은 모세혈관으로 들어가 <b>간문맥</b>을 통해 먼저 간으로 가서 처리되고 저장됩니다. 지방은 <b>킬로미크론</b>으로 포장되어 암죽관으로 들어가고, 림프계를 거쳐 나중에 혈액에 닿습니다. 그림은 두 경로를 모두 보여 줍니다.</p>
      <p><b>셀리악병</b>에서는 글루텐에 대한 면역 반응이 융털을 납작하게 만들어 흡수가 크게 줄어듭니다.</p>`,
    cam: { target: [ST.villi, 4.6, 0], az: -8, el: 10, dist: 38 }, lit: 'villus', look: {}, scene: 'villi',
    fig: "융털의 숲",
  },
  {
    kicker: '8.4', title: "간, 쓸개, 이자", sub: "십이지장으로 흘러드는 것",
    body: `
      <p class="lede">작은창자의 첫 부분인 <b>십이지장</b>은 세 가지를 한꺼번에 받습니다. 위에서 온 산성 유미즙, 담즙, 이자액입니다.</p>
      ${tbl(['', 'from', 'does'], M.DUCTS.map(d => [d.name, d.from, d.does]))}
      <p>이자의 탄산수소 이온은 효소만큼 중요합니다. 장 효소는 중성에 가까운 pH에서 가장 잘 작용하는데, 십이지장 안쪽에는 위와 같은 산 방어 장치가 없기 때문입니다.</p>
      <p><b>간</b>은 담즙을 만드는 것보다 훨씬 많은 일을 합니다. 간은 몸의 화학 공장입니다. 글리코젠, 비타민, 철을 저장하고, 알부민과 피브리노젠 같은 혈장 단백질을 만들고, 단백질 분해에서 나온 암모니아를 <b>요소</b>로 바꾸며, 약물과 알코올을 해독합니다. 창자에서 온 영양이 풍부한 혈액이 간문맥을 통해 가장 먼저 간에 닿습니다.</p>
      <p>그림은 담즙(파랑), 이자액(빨강), 유미즙(어두운색)이 십이지장으로 흘러드는 동안 각 근원을 차례로 밝힙니다.</p>`,
    cam: { target: [ST.ducts - 0.4, 5.2, 0], az: -8, el: 6, dist: 42 }, lit: 'bile', look: {}, scene: 'ducts',
    fig: "십이지장으로",
  },
  {
    kicker: '8.5', title: "세포 호흡", sub: "포도당을 ATP로 바꾸기",
    body: `
      <p class="lede">흡수된 포도당은 세포의 주된 연료입니다. 세포 호흡은 그 에너지를 단계별로 방출하여 세포의 에너지 화폐인 <b>ATP</b>에 저장합니다.</p>
      <p class="eq">glucose + 6 O₂ → 6 CO₂ + 6 H₂O + ATP (and heat)</p>
      ${tbl(['stage', 'where', "포도당 1분자당 ATP", "O₂가 필요함"], M.ATP.map(a => [a.name, a.where, a.n, a.o2]))}
      <p>모두 합해 산소 호흡은 포도당 하나당 약 ${at('glyc').n} + ${at('krebs').n} + ${at('etc').n} = ${M.ATP_TOTAL} ATP를 얻고, 거의 전부가 O₂가 필요한 전자 전달계에서 나옵니다. O₂가 없으면 세포는 해당 과정만으로 포도당당 ${at('glyc').n} ATP를 얻고 피루브산을 젖산으로 바꿉니다. 근육이 전력 질주에서 순간적으로 ATP를 만드는 방법이 이것입니다.</p>
      <p>지방과 단백질도 같은 경로로 들어갑니다. 지방산은 탄소 2개짜리 조각으로 잘려 크렙스 회로로 들어가고, 아미노산은 질소가 제거된 뒤(요소로 바뀜) 여러 지점에서 들어갑니다. 그림은 ATP를 단계별로 채웁니다.</p>`,
    cam: { target: [ST.atp - 1, 3.6, 0], az: -6, el: 6, dist: 36 }, lit: 'etc', look: {}, scene: 'atp',
    fig: "포도당 하나에서 얻는 ATP",
  },
  {
    kicker: '8.6', title: "에너지와 영양", sub: "칼로리, 대사율, 균형",
    body: `
      <p class="lede">음식의 에너지는 킬로칼로리(kcal)로 재며, 식품 라벨의 “칼로리”가 이것입니다. 탄수화물과 단백질은 1 g당 약 ${kc.carb} kcal를 내고, 지방은 약 ${kc.fat} kcal로 2배가 넘습니다.</p>
      <p>탄수화물 ${mk.carb} g, 단백질 ${mk.prot} g, 지방 ${mk.fat} g으로 된 식사의 예(가상)입니다.</p>
      <p class="eq">${mk.carb} × ${kc.carb} + ${mk.prot} × ${kc.prot} + ${mk.fat} × ${kc.fat} = ${mk.carb * kc.carb} + ${mk.prot * kc.prot} + ${mk.fat * kc.fat} = ${M.mealKcal(mk)} kcal</p>
      <p>그림은 이 합계를 쌓아 올립니다. 몸은 에너지를 세 가지로 씁니다. <b>기초 대사율</b>(쉬는 동안 세포를 살려 두는 데 드는 양으로, 대부분의 사람에서 가장 큰 몫), 신체 활동, 음식 소화입니다. 섭취량이 소비량과 같으면 체중이 유지되고, 남는 것은 저장되며 대부분 1 g당 에너지가 가장 큰 지방으로 저장됩니다.</p>
      <p>에너지 외에도 음식은 몸이 만들 수 없는 것을 공급합니다. 필수 아미노산과 필수 지방산, <b>비타민</b>(지용성 A, D, E, K는 몸에 저장되고, 수용성 B와 C는 저장되지 않음), 칼슘, 철, 아이오딘 같은 <b>무기질</b>입니다.</p>`,
    cam: { target: [ST.kcal, 3.6, 0], az: -6, el: 6, dist: 38 }, lit: 'meal', look: {}, scene: 'kcal',
    fig: "에너지 세기",
  },
];

const organ = k => ({ text: `${org(k).name}: ${org(k).does}.`, facts: s => [["속한 곳:", org(k).tract ? "소화관" : "부속 기관"], ["지금 표시 중", orgNow(s).name]] });
const split = k => ({ text: `${sp(k).name} → ${sp(k).into}.`, facts: () => [['enzymes', sp(k).enzyme], ['where', sp(k).where]] });
const duct = k => ({ text: `${dc(k).name}, ${dc(k).from}에서 나옴.`, facts: () => [['does', dc(k).does]] });
const stage = k => ({ text: `${at(k).name}, ${at(k).where}에 있음.`, facts: () => [['ATP', `포도당당 ${at(k).n}`], ['O₂', at(k).o2]] });
export const PLATES = {
  bodyD: { text: "투명하게 그린 몸.", facts: () => [["작은창자", `길이 약 ${M.SI.m} m`]] },
  mouth: organ('mouth'), esophagus: organ('esophagus'), stomach: organ('stomach'), liver: organ('liver'), pancreas: organ('pancreas'), small: organ('small'), large: organ('large'), rectum: organ('rectum'),
  esoTube: { text: "돌림근 고리가 있는 식도.", facts: () => [["음식을 옮기는 방법:", 'peristalsis']] },
  stomachE: { text: "위.", facts: () => [["내용물의 pH", `${M.PH[0]}–${M.PH[1]}`], ['enzyme', 'pepsin']] },
  squeeze: { text: "음식 덩어리 뒤에서 수축하는 근육 고리.", facts: () => [['wave', 'peristalsis']] },
  bolus: { text: "음식 덩어리: 침과 섞인, 씹은 음식.", facts: s => [['position', `${Math.round(100 * M.U(s, 'esoph'))}% 내려감`]] },
  carb: split('carb'), prot: split('prot'), fat: split('fat'),
  enzymeD: { text: "가수분해로 결합을 끊는 소화 효소.", facts: () => [['adds', "결합 하나당 물 분자 하나"]] },
  wall: { text: "작은창자의 벽.", facts: () => [["흡수 면적", `약 ${M.SI.area} m²`]] },
  villus: { text: "융털: 각각 모세혈관 그물과 암죽관이 있습니다.", facts: () => [["넓히는 것:", `주름과 미세융털로 ${M.SI.fold}배 넘게`]] },
  capV: { text: "융털의 모세혈관.", facts: () => [["흡수하는 것", "당, 아미노산, 물, 무기질"], ["가장 먼저 가는 곳", "간"]] },
  lacteal: { text: "암죽관: 림프 모세관.", facts: () => [["흡수하는 것", "킬로미크론 상태의 지방"]] },
  nutrients: { text: "흡수된 영양소.", facts: () => [['dark', "혈액으로"], ['blue', "림프로"]] },
  bile: duct('bile'), juice: duct('juice'), cck: duct('cck'),
  flowsD: { text: "십이지장에서 만나는 담즙, 이자액, 유미즙.", facts: () => [['bicarbonate', "산을 중화합니다"]] },
  glucoseA: { text: "포도당이 피루브산 2개로 쪼개짐.", facts: () => [['glycolysis', `ATP ${at('glyc').n}, O₂ 필요 없음`]] },
  mito: { text: "미토콘드리아.", facts: () => [['makes', `${M.ATP_TOTAL} ATP 중 약 ${at('krebs').n + at('etc').n}`]] },
  glyc: stage('glyc'), krebs: stage('krebs'), etc: stage('etc'),
  perGram: { text: "영양소 1 g당 에너지.", facts: () => [['carbohydrate', `${kc.carb} kcal`], ['protein', `${kc.prot} kcal`], ['fat', `${kc.fat} kcal`]] },
  meal: { text: "예시 식사의 에너지를 영양소별로(가상).", facts: () => [['total', `${M.mealKcal(mk)} kcal`]] },
};

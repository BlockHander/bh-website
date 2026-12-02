// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "4장", title: "소낭 수송", sub: "외피, SNARE, 골지체, 그리고 세포내이입",
    body: `
      <p class="lede">소포체에 들어간 단백질은 더 이상 막을 건널 필요가 없습니다. 이들은 작은 막 거품인 소낭을 타고 이동합니다. 소낭은 한 구획에서 싹 터 나와 다음 구획과 융합하며, 내용물과 막을 함께 나릅니다.</p>
      <p>세포 안에는 두 가지 경로가 지나갑니다. <b>분비</b>(생합성) 경로는 바깥으로 향합니다. 소포체, 골지체를 거쳐 리소좀, 분비과립 또는 세포 표면으로 갑니다. <b>세포내이입</b> 경로는 안으로 들어옵니다. 표면에서 엔도솜과 리소좀으로 갑니다. 두 경로 모두 같은 단계에 의존합니다. 싹 틔우기, 도킹, 융합입니다.</p>
      <p>제임스 로스먼, 랜디 셰크먼, 토마스 쥐트호프는 이 장치를 밝혀낸 공로로 2013년 노벨 생리학·의학상을 함께 받았습니다.</p>`,
    cam: { target: [ST.bud, 0, 0], az: -12, el: 8, dist: 25 }, lit: 'clathrin', look: {}, scene: 'bud',
    fig: "외피 소낭이 싹 트는 모습",
  },
  {
    kicker: '4.1', title: "외피 소낭", sub: "막에서 싹 터 나옴",
    body: `
      <p class="lede">평평한 막은 저절로 싹 트지 않습니다. 막의 세포질 쪽 면에 단백질 <b>외피</b>가 조립되어 알맞은 화물을 모으고 막을 휘어 싹으로 만듭니다.</p>
      <table class="data">
        <tr><th>외피</th><th>경로</th><th>불러오는 인자</th></tr>
        ${M.COATS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p><b>클라트린</b>은 무거운 사슬 세 개와 가벼운 사슬 세 개로 된 다리 셋 달린 트리스켈리온이며, 트리스켈리온들이 서로 맞물려 육각형과 오각형으로 이루어진 바구니를 만듭니다. 클라트린은 화물에 닿지 않습니다. <b>어댑터 단백질</b>이 클라트린과 화물 수용체의 꼬리에 모두 결합하므로, 무엇이 들어갈지는 외피가 고릅니다. 싹이 깊어지면 GTP 가수분해효소 <b>다이나민</b>이 목을 감싸 조여 끊습니다. 곧이어 외피가 벗겨져 소낭이 융합할 수 있게 됩니다.</p>
      <p>소낭은 작습니다. 지름이 ${M.BUD.d} nm인 소낭의 막 넓이는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`4\pi r^2 = 4\pi \times ${M.BUD.d / 2}^2 \approx ${big(M.AREA80)}\ \text{nm}^2`)}</div>
      <p>두 층의 지질 단층에서 지질 하나가 약 ${M.BUD.lipidArea} nm²를 차지하므로, 이 소낭에는 지질이 대략 ${big(M.LIPIDS80 / 1000)},000개 들어 있습니다.</p>
      <p>외피는 작은 GTP 가수분해효소가 시간을 맞춥니다. Sar1(COPII용)과 Arf1(COPI와 골지체의 클라트린용)은 GTP 형태일 때만 막에 결합하고, GTP를 가수분해하면 떨어져 나가며 외피가 해체됩니다.</p>`,
    cam: { target: [ST.bud, 0, 0], az: 0, el: 6, dist: 23 }, lit: 'clathrin', look: {}, scene: 'bud',
    fig: "클라트린 피복 홈이 떨어져 나가는 모습",
  },
  {
    kicker: '4.2', title: "도킹과 융합", sub: "Rab, 결박 단백질, SNARE",
    body: `
      <p class="lede">소낭은 알맞은 막과 융합해야 하고, 다른 막과는 융합하면 안 됩니다. 두 가지 단백질군이 짝을 맞춥니다.</p>
      <p><b>Rab 단백질</b>은 사람에서 60종류가 넘는 GTP 가수분해효소로, 구획에 표지를 붙입니다. Rab5는 초기 엔도솜, Rab7은 후기 엔도솜, Rab1은 소포체에서 골지체로 가는 경로를 나타냅니다. 소낭의 Rab-GTP는 알맞은 표적에 있는 긴 <b>결박 단백질</b>에 붙잡히고, 이 단백질이 소낭을 끌어당깁니다.</p>
      <p><b>SNARE</b>가 융합을 맡습니다. 소낭의 <b>v-SNARE</b>(시냅스에서는 시냅토브레빈)가 표적의 <b>t-SNARE</b>(신택신과 SNAP-25)와 짝을 짓습니다. 이들의 나선 ${M.SNARE.helices}개, 즉 소낭에서 ${M.SNARE.v}개와 표적에서 ${M.SNARE.t}개가 끝에서부터 막 쪽으로 지퍼처럼 맞물리고, 이때 나오는 에너지가 두 이중층을 하나로 합칩니다. 화물은 표적 안으로 쏟아지고, 소낭의 막은 표적의 일부가 됩니다.</p>
      <p>그 뒤 SNARE는 하나의 막 위에 단단한 다발로 남습니다. ATP 가수분해효소 <b>NSF</b>가 이를 떼어 놓아 다시 쓰이게 합니다.</p>
      <table class="data">
        <tr><th>독소</th><th>효과</th></tr>
        ${M.TOXINS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>두 독소 모두 신경세포의 SNARE를 노리는 단백질 분해효소입니다. 시냅스 소낭이 융합하지 못하게 해서 신경전달물질이 방출되지 않습니다. 보툴리눔 독소는 아주 적은 양을 의학과 미용에서 근육을 이완시키는 데 씁니다.</p>`,
    cam: { target: [ST.snare, 0, 0], az: -8, el: 6, dist: 24 }, lit: 'snares', look: {}, scene: 'snare',
    fig: "소낭이 도킹하고 융합하는 모습",
  },
  {
    kicker: '4.3', title: "골지체", sub: "가공과 분류",
    body: `
      <p class="lede">골지체는 납작한 시스터나가 쌓인 층으로, 보통 네 개에서 여섯 개입니다. 물질은 소포체에서 <b>시스</b> 면으로 들어와 목적지에 따라 분류되어 <b>트랜스</b> 면으로 나갑니다.</p>
      <p>화물이 통과하는 방식은 대부분 <b>시스터나 성숙</b>입니다. 소포체에서 오는 소낭으로 새 시스 시스터나가 만들어지고, 각 시스터나는 층을 따라 올라가며 성격이 바뀝니다. 이전 단계의 효소는 COPI 소낭에 실려 뒤따르는 더 젊은 시스터나로 되돌아갑니다. 화물은 시스터나에 실려 가고, 효소는 되돌려 보내져 제자리에 머뭅니다. 그림이 보여 주는 것이 이것입니다.</p>
      <p>이 과정에서 각 단백질이 소포체에서 받은 N-연결 올리고당이 다듬어집니다.</p>
      <table class="data">
        <tr><th>위치</th><th>일어나는 일</th></tr>
        ${M.GLYCAN.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>분류는 두 가지 표지가 맡습니다. 가용성 소포체 단백질은 C 말단에 <b>KDEL</b>을 지니고 있어서, 골지체로 새어 나오면 KDEL 수용체가 결합하고 COPI 소낭이 소포체로 되돌려 보냅니다. 리소좀 효소는 시스 골지체에서 <b>만노스 6-인산</b>을 얻고, 트랜스 골지 네트워크에서 M6P 수용체가 이를 붙잡아 클라트린 피복 소낭에 실어 엔도솜으로, 거기서 다시 리소좀으로 보냅니다. <b>I-세포병</b>에서는 인산을 붙이는 효소가 없습니다. 그러면 리소좀 효소가 대신 분비되고, 분해되지 못한 물질이 리소좀을 채웁니다.</p>`,
    cam: { target: [ST.golgi, 0, 0], az: -18, el: 12, dist: 24 }, lit: 'golgiCargo', look: {}, scene: 'golgi',
    fig: "성숙하는 골지체 층",
  },
  {
    kicker: '4.4', title: "분비", sub: "구성적 분비와 조절된 세포외배출",
    body: `
      <p class="lede">단백질은 두 갈래 경로로 트랜스 골지 네트워크를 떠나 세포 표면으로 갑니다.</p>
      <p><b>구성적 분비</b>는 모든 세포가 항상 하는 일로, 소낭이 트랜스 골지체에서 싹 터 나와 도착하는 즉시 원형질막과 융합합니다. 이 소낭은 새 막 지질과 단백질을 전달하고, 콜라겐 같은 세포외기질 단백질을 분비합니다. 다른 분류 신호가 없는 단백질은 기본적으로 이 길을 갑니다.</p>
      <p><b>조절된 분비</b>에서는 특수화된 세포(내분비 세포, 외분비 세포, 뉴런)가 단백질을 <b>분비과립</b>에 담고, 그 안에서 화물이 응축되어 치밀한 핵이 됩니다. 과립은 신호가 올 때까지 막 가까이에서 기다리는데, 신호는 대개 세포질 Ca²⁺가 약 ${M.SEC.ca[0]} µM에서 약 ${M.SEC.ca[1]} µM로 오르는 것이며 이것이 과립을 융합시킵니다. 이자의 β 세포는 인슐린 과립을 약 ${big(M.SEC.granules)}개 저장하고 있으며, 혈당이 오르면 Ca²⁺ 신호가 일어나 이를 방출시킵니다.</p>
      <p>단백질은 가는 도중 잘리기도 합니다. 한 가닥인 프로인슐린은 과립 안에서 인슐린의 두 가닥과 C-펩티드로 잘리고, C-펩티드는 인슐린과 함께 방출됩니다. 그래서 C-펩티드 검사로 환자 자신의 이자가 인슐린을 얼마나 만드는지 알 수 있습니다.</p>
      <p>융합할 때마다 소낭의 막이 표면에 더해집니다. 분비가 많은 세포는 한없이 부풀 것이므로, 세포내이입이 같은 속도로 막을 되가져갑니다.</p>`,
    cam: { target: [ST.secrete, 0, 0], az: 0, el: 6, dist: 25 }, lit: 'granules', look: {}, scene: 'secrete',
    fig: "세포 밖으로 나가는 두 가지 길",
  },
  {
    kicker: '4.5', title: "세포내이입과 리소좀", sub: "LDL 수용체",
    body: `
      <p class="lede">세포는 <b>수용체 매개 세포내이입</b>으로 특정한 큰 분자를 받아들입니다. 수용체가 클라트린 피복 홈에 모이고, 홈이 안으로 싹 터 들어가며, 화물은 엔도솜으로, 흔히 리소좀으로 전달됩니다.</p>
      <p>대표적인 예는 콜레스테롤입니다. 콜레스테롤은 혈액에서 <b>저밀도 지질단백질</b>(LDL), 즉 지름이 약 ${M.LDL.d} nm인 입자에 실려 다니며, 입자 하나에 콜레스테릴 에스터가 약 ${big(M.LDL.esters)}분자 들어 있습니다. 그림에서는 다음과 같습니다.</p>
      <table class="data">
        <tr><th>단계</th><th></th></tr>
        <tr><td>1</td><td>LDL이 피복 홈에 모여 있는 LDL 수용체에 결합한다</td></tr>
        <tr><td>2</td><td>홈이 피복 소낭으로 싹 터 들어가며 외피를 잃는다</td></tr>
        <tr><td>3</td><td>소낭이 <b>초기 엔도솜</b>(pH 약 ${M.PH.earlyEndo})과 융합한다</td></tr>
        <tr><td>4</td><td>산성 때문에 LDL이 떨어지고, 수용체는 싹 터서 표면으로 되돌아간다</td></tr>
        <tr><td>5</td><td>LDL은 리소좀으로 가서 콜레스테릴 에스터가 분해되어 콜레스테롤이 풀려난다</td></tr>
      </table>
      <p>수용체 하나는 약 ${M.LDL.recycleMin}분마다 한 번씩 왕복합니다. 마이클 브라운과 조지프 골드스타인은 <b>가족성 고콜레스테롤혈증</b>을 연구하다가 이 경로를 발견했습니다. 수용체가 없거나 피복 홈에 모이지 못하는 환자는 혈액에 LDL이 남아 있어서 젊은 나이에 죽상경화증이 생깁니다. 두 사람은 1985년 노벨 생리학·의학상을 받았습니다.</p>
      <p><b>리소좀</b>에는 pH ${M.PH.lyso} 근처에서 가장 잘 작동하는 산성 가수분해효소가 약 ${M.HYDROLASES}종류 들어 있습니다. V형 ATP 가수분해효소가 H⁺를 퍼 넣어, [H⁺]를 세포질의 약 10<sup>${f(M.PH.cytosol - M.PH.lyso)}</sup> ≈ ${big(M.H_RATIO)}배로 유지합니다. 리소좀이 새더라도, 세포질의 중성 pH에서는 효소가 해를 거의 입히지 못합니다.</p>
      <p>세포내이입은 활발합니다. 대식세포는 1분마다 원형질막의 약 ${M.MACRO.perMin}%를 받아들이고, 표면 전체를 약 ${f(M.WHOLE_MIN, 0)}분이면 받아들이며, 같은 속도로 되돌려 보냅니다.</p>`,
    cam: { target: [ST.ldl, 0, 0], az: -8, el: 6, dist: 26 }, lit: 'ldl', look: {}, scene: 'ldl',
    fig: "LDL이 세포 안으로",
  },
];

export const PLATES = {
  pm: { text: "클라트린 피복 홈이 만들어지는 원형질막.", facts: () => [['coat', 'clathrin']] },
  budVesicle: { text: "싹이 좁아지는 목 위에서 깊어지다가 소낭으로 떨어져 나가며, 화물 수용체(빨강)를 싣고 간다.", facts: s => [['step', M.budStep(s.c)], ['diameter', `≈ ${M.BUD.d} nm`]] },
  clathrin: { text: "클라트린 트리스켈리온(파랑)이 세포질 쪽 면에서 바구니로 조립되고, 소낭이 자유로워지면 벗겨진다.", facts: () => [['triskelion', "무거운 사슬 3개 + 가벼운 사슬 3개"], ['cage', "육각형과 오각형"]] },
  dynamin: { text: "다이나민이 GTP를 써서 목을 고리처럼 감싸 조이다가 막이 갈라진다.", facts: () => [['energy', 'GTP']] },
  target: { text: "알맞은 소낭에만 맞는 t-SNARE가 있는 표적 막.", facts: () => [['t-SNAREs', "신택신, SNAP-25"]] },
  dockVesicle: { text: "화물(빨강)을 싣고 도킹한 뒤 융합하는 수송 소낭.", facts: s => [['step', M.fuseStep(s.c)]] },
  snares: { text: "v-SNARE 나선 하나(빨강)와 t-SNARE 나선 셋(파랑)이 지퍼처럼 맞물려 다발이 되며 두 막을 끌어당긴다.", facts: () => [['helices', `${M.SNARE.v} + ${M.SNARE.t}`], ["이것이 떼어 놓음", "NSF, ATP 사용"]] },
  rab: { text: "소낭의 Rab-GTP가 표적 막의 결박 단백질에 붙잡힌다.", facts: () => [["사람의 Rab", "60종류 이상"]] },
  stack: { text: "각 시스터나는 시스 면에서 만들어져 올라가며 성숙하고, 트랜스 면에서 소낭과 과립이 되어 떠난다.", facts: () => [['cisternae', "보통 4–6개"]] },
  golgiCargo: { text: "분비 단백질(빨강)이 자기 시스터나에 실려 층을 따라 올라간다.", facts: () => M.GLYCAN.slice(1).map(([a, b]) => [a, b]) },
  retrieval: { text: "COPI 소낭이 골지 효소를 더 젊은 시스터나로, 빠져나온 소포체 단백질(KDEL)을 소포체로 되돌려 보낸다.", facts: () => [['coat', 'COPI'], ["소포체 회수 신호", 'KDEL']] },
  erExit: { text: "COPII 소낭이 소포체 출구 부위를 떠나 융합해 새 시스 시스터나를 이룬다.", facts: () => [['coat', 'COPII'], ['GTPase', 'Sar1']] },
  cellEdge: { text: "융합할 때마다 커지고 세포내이입할 때마다 줄어드는 원형질막.", facts: () => [['balance', "세포외배출 = 세포내이입"]] },
  constitutive: { text: "소낭은 신호 없이 도착하는 대로 융합한다.", facts: () => [['in', "모든 세포"]] },
  granules: { text: "치밀한 핵을 가진 과립이 막 아래에서 기다리다가 Ca²⁺가 오르면 함께 융합한다.", facts: s => [['Ca²⁺', `${M.caAt(s.c)} µM`], ["β 세포 과립", `≈ ${big(M.SEC.granules)}`]] },
  calcium: { text: "방아쇠: 통로로 들어오는 Ca²⁺가 세포질 농도를 잠시 약 열 배로 높인다.", facts: s => [["현재 Ca²⁺", `${M.caAt(s.c)} µM`]] },
  ldlMembrane: { text: "LDL 수용체가 피복 홈에 모여 있는 원형질막.", facts: () => [["홈의 외피", "클라트린 + AP2 어댑터"]] },
  ldl: { text: "LDL 입자(빨강): 콜레스테릴 에스터 핵을 인지질, 콜레스테롤, apoB 단백질 하나가 감싼 껍질.", facts: s => [['step', M.ldlStep(s.c)], ['size', `≈ ${M.LDL.d} nm`], ["콜레스테릴 에스터", `≈ ${big(M.LDL.esters)}`]] },
  ldlR: { text: "LDL 수용체(파랑)가 따라 들어와 엔도솜의 산성에서 LDL을 놓고, 표면으로 되돌아간다.", facts: () => [["왕복", `≈ ${M.LDL.recycleMin}분`]] },
  endosome: { text: "초기 엔도솜, 분류 정거장: 수용체에서 떨어진 것은 리소좀으로 가고, 수용체는 되돌아간다.", facts: () => [['pH', `${M.PH.earlyEndo}`]] },
  lysosome: { text: "양성자 펌프로 산성을 유지하며 거대 분자를 분해하는 리소좀.", facts: () => [['pH', `${M.PH.lyso}`], ['hydrolases', `≈ ${M.HYDROLASES}종류`], ["세포질 대비 [H⁺]", `${big(M.H_RATIO)} ×`]] },
};

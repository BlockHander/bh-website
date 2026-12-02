// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;

export const PAGES = [
  {
    kicker: "8장", title: "고대 로마", sub: "도시에서 제국으로",
    body: `
      <p class="lede">로마는 이탈리아반도 한가운데를 흐르는 테베레강 옆 일곱 언덕에 자리 잡은 농부들의 작은 마을로 시작했습니다. 로마의 전설에 따르면 쌍둥이 로물루스와 레무스가 ${yr(M.FOUNDED)}에 로마를 세웠습니다.</p>
      <p>이탈리아의 위치가 성장에 도움이 되었습니다. 이탈리아반도는 지중해 한가운데에 있고 농경지가 좋으며, 북쪽의 알프스가 어느 정도 막아 주었습니다. 로마는 이웃에게서 배웠습니다. 한동안 로마를 다스린 북쪽의 에트루리아인과 남쪽의 그리스 식민 도시들입니다.</p>
      <p>이후 몇 세기 동안 로마는 왕이 다스리는 도시에서 <b>공화정</b>으로, 그리고 지중해를 둘러싼 <b>제국</b>으로 바뀌었습니다. 로마 사람들은 지중해를 <i>mare nostrum</i>, “우리의 바다”라고 불렀습니다. 그림은 <span style="color:var(--red)">빨간색</span>으로 칠한 로마 영토가 ${yr(M.GROW.to)}에 가장 커질 때까지 자라나는 모습을 보여 줍니다.</p>`,
    cam: { target: camAt('map', 18, 40), az: 0, el: 62, dist: 64 }, lit: 'rome', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'map',
    fig: "로마 영토가 자라나다",
  },
  {
    kicker: '8.1', title: "로마 공화정", sub: "나누어 갖고 서로 견제한 권력",
    body: `
      <p class="lede">${yr(M.REPUBLIC)}에 로마 사람들은 마지막 왕을 몰아내고 시민이 지도자를 뽑아 자신들을 다스리게 하는 정부인 <b>공화정</b>을 세웠습니다.</p>
      <ul class="rules">
        <li>한 해 임기로 뽑힌 <b>집정관</b> 두 명이 정부와 군대를 이끌었습니다. 각자 상대를 <b>거부권</b>(라틴어로 “나는 금한다”)으로 막을 수 있어서 누구도 왕이 될 수 없었습니다.</li>
        <li>종신으로 일하는 약 ${M.SENATE}명의 <b>원로원</b>은 집정관에게 조언하고 지출을 통제했습니다. 비상시에는 <b>독재관</b>에게 최대 여섯 달 동안 모든 권한을 줄 수 있었습니다.</li>
        <li>시민은 <b>민회</b>에서 투표했습니다. 처음에는 오래된 귀족 가문인 <b>파트리키</b>가 관직을 차지했습니다. 평범한 시민인 <b>플레브스</b>는 발언권을 얻으려고 싸워 자기들의 관리인 <b>호민관</b>(${yr(M.TRIBUNES)}부터)을 얻었고, 호민관은 자신들에게 해로운 법에 거부권을 행사할 수 있었습니다.</li>
        <li>약 ${yr(M.TABLES)}에 로마의 법이 <b>십이표법</b>에 적혀 포룸에 세워졌고, 모두가 법을 알 수 있게 되었습니다.</li>
      </ul>
      <p>견제와 균형, 원로원, 거부권, 성문법. 미국 헌법을 쓴 사람들은 로마 공화정을 공부했습니다.</p>`,
    cam: { target: [ST.gov + 1, 0.6, -0.6], az: 0, el: 30, dist: 40 }, lit: 'consuls', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'gov',
    fig: "집정관, 원로원, 호민관, 그리고 십이표법",
  },
  {
    kicker: '8.2', title: "로마가 확장하다", sub: "포에니 전쟁",
    body: `
      <p class="lede">${yr(M.PUNIC[0][0])}까지 로마는 이탈리아 대부분을 다스렸습니다. 로마는 패배한 민족을 동맹으로, 때로는 시민으로 받아들였고, 훈련된 시민 병사로 이루어진 군대인 <b>군단</b>은 계속 이겼습니다.</p>
      <p>로마의 가장 큰 경쟁자는 북아프리카의 무역 도시 <b>카르타고</b>였습니다. 두 나라는 세 번의 <b>포에니 전쟁</b>을 치렀습니다.</p>
      <ul class="rules">
        <li>${span(...M.PUNIC[0])}: 로마는 해군을 만들어 시칠리아섬을 차지했습니다.</li>
        <li>${span(...M.PUNIC[1])}: 카르타고의 장군 <b>한니발</b>이 그림처럼 군대와 전투 코끼리를 이끌고 에스파냐에서 알프스를 넘어 행군했고, ${yr(-216)}에 칸나이에서 로마군을 크게 무찔렀습니다. 그래도 로마는 포기하지 않았습니다. 로마 군대는 카르타고 본토를 공격했고, 스키피오가 ${yr(-202)}에 자마에서 한니발을 물리쳤습니다.</li>
        <li>${span(...M.PUNIC[2])}: 로마는 카르타고를 완전히 무너뜨렸습니다.</li>
      </ul>
      <p>같은 시기에 로마는 그리스와 에스파냐 대부분도 정복했습니다. 부와 포로로 잡힌 노예가 쏟아져 들어왔지만, 작은 농부들은 부유한 지주에게 땅을 잃었고 부자와 가난한 사람의 격차는 커졌습니다.</p>`,
    cam: { target: camAt('map', 8, 41), az: 0, el: 62, dist: 40 }, lit: 'hannibal', look: { hannibal: 1, paul: 0, emp: 0 }, scene: 'hannibal',
    fig: "알프스를 넘는 한니발",
  },
  {
    kicker: '8.3', title: "공화정에서 제국으로", sub: "율리우스 카이사르와 아우구스투스",
    body: `
      <p class="lede">기원전 1세기에 자신에게 충성하는 군대를 거느린 로마의 장군들이 권력을 두고 내전을 벌였습니다.</p>
      <ul class="rules">
        <li><b>율리우스 카이사르</b>는 갈리아(오늘날의 프랑스)를 정복했고, ${yr(M.GOV.rubicon)}에 군대를 이끌고 루비콘강을 건너 이탈리아로 들어가 내전을 일으켰습니다. 그는 이기고 종신 독재관에 임명되었습니다.</li>
        <li>그가 왕이 될까 봐 두려워한 원로원 의원들은 ${yr(M.GOV.caesar)}의 3월 15일, 이른바 “3월의 이데스”에 그를 칼로 찔러 죽였습니다.</li>
        <li>그의 양자이자 후계자인 옥타비아누스는 ${yr(M.GOV.actium)}에 악티움에서 경쟁자 마르쿠스 안토니우스와 클레오파트라를 물리쳤습니다. ${yr(M.GOV.augustus[0])}에 원로원은 그에게 “존엄한 자”라는 뜻의 칭호 <b>아우구스투스</b>를 주었습니다.</li>
      </ul>
      <p>아우구스투스는 원로원과 집정관을 그대로 두었지만 군대를 장악하고 결정을 내렸습니다. 그가 로마의 첫 <b>황제</b>였습니다. 그는 ${yr(M.GOV.augustus[1])}까지 다스렸습니다. 그림은 이 변화를 보여 줍니다. 옛 관직은 남아 있지만 한 사람이 그 위에 섭니다.</p>`,
    cam: { target: [ST.gov, 1.0, -1.2], az: 0, el: 30, dist: 40 }, lit: 'emperor', look: { hannibal: 0, paul: 0, emp: 1 }, scene: 'emp',
    fig: "공화정 위에 선 한 사람",
  },
  {
    kicker: '8.4', title: "팍스 로마나", sub: "도로, 수도교, 아치",
    body: `
      <p class="lede">아우구스투스부터 황제 마르쿠스 아우렐리우스가 죽은 약 ${span(...M.ENG.pax)}까지, 제국에는 약 200년의 평화와 질서가 있었습니다. 이를 <b>팍스 로마나</b>(“로마의 평화”)라고 합니다. 무역이 늘었고, 하나의 법과 하나의 화폐가 제국을 묶어 주었습니다.</p>
      <ul class="rules">
        <li><b>도로</b>: 층층이 쌓아 만든 약 ${k(M.ENG.roads)} km의 주요 도로가 제국을 이었고, 군대와 상인과 소식이 지나다녔습니다.</li>
        <li><b>수도교</b>: 돌로 만든 물길과 다리가 샘과 강에서 도시까지 중력으로 물을 아래로 날랐습니다. ${M.ENG.aqueducts}이(가) 로마시에 물을 댔습니다.</li>
        <li><b>아치</b>는 무거운 짐을 버팁니다. 그림처럼 쐐기 모양의 돌들이 서로를 누르고, 꼭대기의 <b>쐐기돌</b>이 맞물립니다. 아치, 둥근 천장, 돔, 그리고 튼튼한 로마 <b>콘크리트</b> 덕분에 로마 사람들은 거대한 건물을 지을 수 있었습니다.</li>
        <li>${yr(M.ENG.colosseum)}에 문을 연 <b>콜로세움</b>에는 약 ${k(M.ENG.crowd)}명이 들어갈 수 있었습니다. <b>판테온</b>의 콘크리트 돔은 지름이 약 ${M.ENG.pantheon} m인데, 지금도 서 있습니다.</li>
      </ul>
      <p>로마의 언어 <b>라틴어</b>는 이탈리아어, 에스파냐어, 프랑스어, 포르투갈어, 루마니아어로 자랐고, 영어에도 수천 개의 단어를 주었습니다.</p>`,
    cam: { target: [ST.eng - 1.5, 1.6, 0.8], az: 0, el: 22, dist: 46 }, lit: 'keystone', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'eng',
    fig: "아치, 수도교, 도로",
  },
  {
    kicker: '8.5', title: "기독교의 성장", sub: "유대에서 제국 전체로",
    body: `
      <p class="lede">기독교는 로마의 유대 속주에 살던 유대인 스승, 나사렛 <b>예수</b>에서 시작되었습니다. 그는 하느님과 이웃에 대한 사랑, 그리고 용서를 가르쳤습니다. 약 ${yr(M.FAITH.jesus[1])}에 로마 총독이 그를 십자가에 못 박았습니다. 그의 추종자들은 그가 죽은 사람들 가운데서 되살아났으며 메시아, 곧 그리스도라고 믿었습니다.</p>
      <ul class="rules">
        <li>사도 <b>바울</b>은 약 ${span(...M.PAUL.years)}에 제국의 동쪽을 두루 다니며 교회를 세우고 편지를 써 보냈고, 죄수로 로마에 끌려갔습니다. 로마의 도로와 평화가 이런 여행을 가능하게 했습니다.</li>
        <li>기독교인은 로마의 신들이나 황제를 숭배하지 않았기 때문에 ${yr(M.FAITH.nero)}의 네로를 시작으로 몇몇 황제는 기독교인을 박해했습니다.</li>
        <li>황제 <b>콘스탄티누스</b>는 기독교인이 되었습니다. 그의 <b>밀라노 칙령</b>(${yr(M.FAITH.milan)})은 기독교인이 자유롭게 예배하도록 허락했습니다. ${yr(M.FAITH.official)}에 기독교는 제국의 공식 종교가 되었습니다.</li>
      </ul>
      <p>교회는 제국처럼 스스로를 조직했고, 서쪽에서는 로마의 주교, 곧 나중에 <b>교황</b>이라고 불린 사람이 지도자가 되었습니다.</p>`,
    cam: { target: camAt('map', 25, 37.5), az: 0, el: 62, dist: 42 }, lit: 'paul', look: { hannibal: 0, paul: 1, emp: 0 }, scene: 'paul',
    fig: "바울의 여행",
  },
  {
    kicker: '8.6', title: "로마의 몰락과 비잔티움", sub: "서쪽은 무너지고 동쪽은 이어진다",
    body: `
      <p class="lede">${M.ENG.pax[1]} CE 뒤로 제국은 약해졌습니다. 한 위기(${span(...M.FALL.crisis)}) 동안에는 약 50년에 20명이 넘는 황제가 다스렸고, 대부분 살해당했습니다.</p>
      <ul class="rules">
        <li><b>안에서</b>: 오르는 물가, 무거운 세금, 부패한 관리, 그리고 지키기에는 너무 커진 제국.</li>
        <li><b>밖에서</b>: 아시아에서 온 훈족에게 떠밀린 고트족, 반달족 같은 게르만 민족이 국경을 넘었습니다.</li>
      </ul>
      <p>콘스탄티누스는 새 수도 <b>콘스탄티노폴리스</b>를 세웠고, ${yr(M.FALL.constantinople)}에 봉헌했습니다. ${yr(M.FALL.split)}에 제국은 서쪽과 동쪽으로 영영 갈라졌습니다. 서고트족이 ${yr(M.FALL.sacks[0])}에, 반달족이 ${yr(M.FALL.sacks[1])}에 로마를 약탈했습니다. ${yr(M.FALL.end)}에는 게르만 장군이 마지막 서로마 황제를 쫓아냈습니다. 역사가들은 흔히 이를 <b>로마의 멸망</b>이라고 부릅니다.</p>
      <p>나중에 <b>비잔티움 제국</b>이라 불린 동로마 제국은 ${M.FALL.last} CE까지 거의 1,000년을 더 이어졌습니다. 황제 <b>유스티니아누스</b>(재위 ${span(...M.FALL.justinian)})는 이탈리아와 북아프리카를 되찾고 하기아 소피아 대성당을 지었으며, 로마의 법을 모아 <b>유스티니아누스 법전</b>을 만들었습니다. 이 법전은 오늘날 유럽 대부분의 법의 바탕이 되었습니다.</p>`,
    cam: { target: camAt('fall', 18, 40), az: 0, el: 62, dist: 64 }, lit: 'east', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'fall',
    fig: "서쪽과 동쪽",
  },
];

export const PLATES = {
  mapland: { text: "이탈리아가 한가운데 있는 지중해 세계.", facts: () => [] },
  rome: { text: "세월이 흐르며 넓어지는 로마의 지배 영토.", facts: s => { const y = M.growYear(s.c); return [['year', yr(y)], ["로마는", M.eraOf(y) === 'kings' ? "왕이 다스림" : `a ${M.eraOf(y).toLowerCase()}`]]; } },
  hannibal: { text: "한니발이 에스파냐에서 알프스를 넘어 이탈리아로 들어간 행군.", facts: () => [["출발", yr(M.HANNIBAL.from)], ["칸나이", yr(-216)]] },
  paul: { text: "바울의 여행, 그리고 죄수로 로마까지 간 항해.", facts: () => [['journeys', `about ${span(...M.PAUL.years)}`]] },
  places: { text: "이 페이지에 나오는 도시와 전쟁터.", facts: () => [] },
  consuls: { text: "해마다 뽑아 정부와 군대를 이끈 집정관 두 명. 각자 상대에게 거부권을 행사할 수 있었다.", facts: () => [['consuls', `${M.GOV.consuls}`], ['term', `${M.GOV.term} year`]] },
  senate: { text: "원로원: 종신으로 일하며 집정관에게 조언하고 지출을 통제한 약 300명.", facts: () => [['members', `about ${M.SENATE}`]] },
  people: { text: "시민: 민회에서 투표한 파트리키와 플레브스.", facts: () => [] },
  tribunes: { text: "호민관: 플레브스가 뽑아 그들을 지키게 한 관리, 거부권이 있었다.", facts: () => [['from', yr(M.TRIBUNES)]] },
  tables: { text: "십이표법: 모두가 볼 수 있게 포룸에 세운 로마 최초의 성문법.", facts: s => [['written', `about ${yr(M.TABLES)}`], ["표가 보임", `12명 중 ${M.TABLET(s.c) + 1}명`]] },
  emperor: { text: "황제: 아우구스투스 이후 한 사람이 실권을 쥐었다.", facts: () => [["아우구스투스", span(...M.GOV.augustus)]] },
  arch: { text: "아치: 쐐기 모양의 돌들이 서로를 밀어 무게를 기둥으로 내려보낸다.", facts: s => [['now', M.archStep(s.c)]] },
  keystone: { text: "꼭대기에 마지막으로 놓는 쐐기돌이 아치를 맞물려 틀 없이도 버티게 한다.", facts: () => [] },
  frame: { text: "쐐기돌이 들어갈 때까지 나무 틀이 돌들을 받쳤다.", facts: () => [] },
  aqueduct: { text: "수도교: 아치가 도시를 향해 완만하게 내려가는 물길을 떠받친다.", facts: () => [["로마로 가는 수도교", `${M.ENG.aqueducts}`]] },
  water: { text: "물이 오로지 중력으로, 내내 아래로 흐른다.", facts: () => [] },
  road: { text: "층으로 이루어진 로마의 도로: 다진 흙, 큰 돌, 자갈과 석회, 맨 위에 포장석.", facts: () => [["주요 도로", `약 ${k(M.ENG.roads)} km`]] },
  fallland: { text: "395 CE부터 나뉜 제국.", facts: () => [] },
  west: { text: "400년대 CE에 게르만 민족에게 짓밟힌 서로마 제국.", facts: s => { const y = M.fallYear(s.c); return [['year', yr(y)], ['latest', M.fallEvent(y)]]; } },
  east: { text: "콘스탄티노폴리스에서 다스린 동로마, 곧 비잔티움 제국.", facts: s => { const y = M.fallYear(s.c); return [['year', yr(y)], ["이어진 때", `${M.FALL.last} CE`]]; } },
  capitals: { text: "로마, 그리고 동쪽의 새 수도 콘스탄티노폴리스.", facts: () => [["콘스탄티노폴리스 봉헌", yr(M.FALL.constantinople)]] },
};

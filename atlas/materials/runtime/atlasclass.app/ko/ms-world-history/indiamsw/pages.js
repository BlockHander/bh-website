// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce, k = M.k;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "5장", title: "고대 인도", sub: "인더스 도시에서 마우리아 제국까지",
    body: `
      <p class="lede">인도 최초의 문명은 오늘날의 파키스탄과 인도 북서부에 있는 ${blue("인더스강")}을 따라 자랐습니다. ${red("계획된 도시")}은(는) 약 ${bce(M.INDUS_AGE.from)}년부터 ${bce(M.INDUS_AGE.to)}년까지 번성했으며, 수메르와 이집트 고왕국과 같은 시기였습니다.</p>
      <p>그 뒤 갠지스강을 따라 <b>힌두교</b>가 된 믿음과 생활 방식, <b>붓다</b>의 가르침, 그리고 남아시아 대륙 대부분을 다스린 최초의 제국인 <b>마우리아 제국</b>이 나타났습니다. 세계 주요 종교 가운데 둘과 여러분이 날마다 쓰는 숫자를 포함해, 고대 인도의 생각은 아시아와 그 너머로 퍼졌습니다.</p>`,
    cam: { target: camAt(78, 22), az: 0, el: 62, dist: 58 }, lit: 'indusland', look: { emp: 0, mon: 0 }, scene: 'map',
    fig: "인도 아대륙",
  },
  {
    kicker: '5.1', title: "산, 강, 몬순의 땅", sub: "아대륙의 지리",
    body: `
      <p class="lede">인도는 <b>아대륙</b>입니다. 산과 바다로 떨어져 있는, 아시아의 일부인 큰 땅덩어리입니다.</p>
      <ul class="rules">
        <li>북쪽에는 지구에서 가장 높은 산맥인 <b>히말라야</b>가 솟아 있습니다(에베레스트산의 높이는 ${k(M.EVEREST)} 미터입니다). 북서쪽의 힌두쿠시와 함께 히말라야는 인도를 아시아의 많은 곳과 갈라놓지만, 고갯길로 상인과 침략자가 드나들 수 있었습니다.</li>
        <li>산에서 내리는 눈과 비는 두 큰 강, <b>인더스강</b>과 <b>갠지스강</b>을 키웁니다. 티그리스강, 유프라테스강, 나일강처럼 이 강들도 범람하여 기름진 침전토를 남깁니다.</li>
        <li>인도의 한 해는 계절에 따라 방향이 바뀌는 바람인 <b>몬순</b>이 만듭니다. 여름에는 ${blue("바다에서 오는 습한 바람")}이(가) 6월부터 9월까지 많은 비를 가져옵니다. 겨울에는 육지에서 건조한 바람이 붑니다.</li>
      </ul>
      <p>농부들은 여름 몬순에 의지했습니다. 몬순이 늦게 오거나 비가 적으면 농사를 망쳤고, 비가 너무 많으면 강이 넘쳤습니다.</p>`,
    cam: { target: camAt(78, 21), az: 0, el: 62, dist: 58 }, lit: 'monsoon', look: { emp: 0, mon: 1 }, scene: 'map',
    fig: "계절풍",
  },
  {
    kicker: '5.2', title: "인더스의 도시들", sub: "하라파와 모헨조다로",
    body: `
      <p class="lede">고고학자들은 마을부터 도시까지 천 곳이 넘는 인더스 계곡 정착지를 찾아냈습니다. 가장 큰 도시인 하라파와 모헨조다로는 1920년대에 고고학자들이 처음 발굴했습니다.</p>
      <ul class="rules">
        <li>도시는 꼼꼼하게 <b>계획</b>되어 있었습니다. 넓은 큰길이 격자로 교차했고, 표준 크기의 구운 벽돌로 지은 집들이 길을 따라 늘어섰습니다.</li>
        <li>많은 집에 욕실과 우물이 있었습니다. 길 밑의 ${red("덮개 있는 배수로")}이(가) 오수를 내보냈는데, 수천 년 뒤의 많은 도시보다 나은 체계였습니다.</li>
        <li>높이 돋운 <b>성채</b>에는 물이 새지 않는 벽돌 수영장인 ${blue("대욕장")} 같은 큰 공공 건물이 있었습니다.</li>
        <li>상인들은 표준 저울추와 도장이 찍힌 점토 인장을 썼고, 멀리 메소포타미아까지 거래했습니다.</li>
      </ul>
      <p>모헨조다로에는 ${k(M.MOHENJO_POP)}명이 살았을 수 있습니다. 인더스 사람들은 약 ${M.SCRIPT_SIGNS}개의 기호로 글을 썼지만 아직 아무도 그 문자를 읽지 못해서, ${bce(M.INDUS_AGE.to)}년경 이후 도시를 버린 까닭을 비롯해 이들에 대해 모르는 것이 많습니다. 강의 흐름이 바뀌고 오랜 가뭄이 든 것이 한몫했을 수 있습니다.</p>`,
    cam: { target: [ST.city + 1.8, 0, 0], az: -12, el: 44, dist: 40 }, lit: 'drains', look: { emp: 0, mon: 0 }, scene: 'city',
    fig: "계획된 도시",
  },
  {
    kicker: '5.3', title: "베다 시대와 힌두교", sub: "베다, 바르나, 윤회",
    body: `
      <p class="lede">역사학자들은 ${bce(M.VEDIC)}년경부터 스스로를 아리아인이라 부른 사람들이 인도 북부에 정착했다고 봅니다. 이들의 신성한 찬가인 <b>베다</b>는 수백 년 동안 외워서 전해지다가 <b>산스크리트어</b>로 기록되었습니다. 가장 오래된 것은 리그베다입니다.</p>
      <p>베다 사회는 <b>바르나</b>라는 네 집단으로 나뉘었습니다.</p>
      ${rows(['varna', "전통적인 일"], M.VARNAS)}
      <p>시간이 지나면서 사람들은 하는 일과 결혼 상대를 정하는 <i>자티</i>라는 더 작은 많은 집단 속에 태어났습니다. 유럽 사람들은 나중에 이를 <b>카스트 제도</b>라고 불렀습니다. 어떤 사람들은 바르나 바깥에 놓여 “불가촉천민”으로 취급받았습니다. 인도 헌법은 ${M.UNTOUCH_BAN}년에 불가촉천민 제도를 금지했습니다.</p>
      <p>베다의 믿음은 <b>힌두교</b>로 자랐으며, 오늘날 힌두교는 10억 명이 넘는 사람들의 종교입니다.</p>
      ${rows(['idea', 'meaning'], M.BELIEFS)}`,
    cam: { target: [ST.ideas - 6, 0.4, 0], az: 0, el: 40, dist: 17 }, lit: 'soul', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "윤회의 고리",
  },
  {
    kicker: '5.4', title: "붓다와 그의 가르침", sub: "사성제와 팔정도",
    body: `
      <p class="lede">전승에 따르면 싯다르타 고타마는 기원전 500년대나 400년대에 히말라야 기슭에서 왕자로 태어났습니다(역사학자들은 연대를 두고 논쟁합니다). 그는 눈앞에서 본 고통에 마음이 무거워져 그 까닭을 찾으려고 궁전을 떠났습니다.</p>
      <p>여러 해를 찾아 헤맨 끝에 보드가야의 나무 아래에서 명상하여 삶에 대한 깊은 이해인 <b>깨달음</b>을 얻었습니다. 그때부터 그는 “깨달은 사람”이라는 뜻의 <b>붓다</b>라고 불렸습니다. 그는 <b>사성제</b>를 가르쳤습니다.</p>
      <ol>${M.TRUTHS.map(t => `<li>${t}</li>`).join('')}</ol>
      <p>${red("팔정도")}은(는) ${M.PATH8.join(', ')}입니다. 사치와 혹독한 금욕 사이의 이 “중도”를 따르면 고통이 끝나고 윤회에서 벗어나는 <b>열반</b>에 이릅니다.</p>
      <p>붓다는 어느 바르나의 사람이든 깨달음에 이를 수 있다고 가르쳤습니다. 불교는 인도 전역으로, 그다음 스리랑카, 동남아시아, 중국, 한국, 일본으로 퍼졌습니다.</p>`,
    cam: { target: [ST.ideas + 3, 2.0, 0.5], az: 0, el: 14, dist: 22 }, lit: 'spoke', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "가르침의 수레바퀴",
  },
  {
    kicker: '5.5', title: "마우리아 제국", sub: "찬드라굽타와 아소카",
    body: `
      <p class="lede">${bce(M.MAURYA.from)}년경 <b>찬드라굽타 마우리아</b>는 갠지스강 가의 마가다 왕국을 차지하고 인도 북부를 정복하기 시작했습니다. ${red("마우리아 제국")}은(는) 수도 파탈리푸트라에서 아대륙 대부분을 다스린 최초의 나라가 되었습니다.</p>
      <p>그의 손자 <b>아소카</b>(약 ${bce(M.ASHOKA.from)}년부터 ${bce(M.ASHOKA.to)}년까지 통치)는 처음에는 전쟁으로 제국을 넓혔습니다. ${bce(M.ASHOKA.kalinga)}년경 칼링가를 정복한 뒤 그는 ${k(M.ASHOKA.killed)}명이 죽었다고 적었습니다. 크게 뉘우친 그는 불교로 돌아섰습니다.</p>
      <ul class="rules">
        <li>그는 자신의 생각을 제국 곳곳의 바위와 돌기둥에 ${blue('edicts')}(으)로 새기게 했고, 친절, 정직, 모든 종교에 대한 존중, 동물을 돌보는 마음을 권했습니다.</li>
        <li>우물과 쉼터가 있는 길을 만들고, 사람과 동물을 위한 의료를 마련했습니다.</li>
        <li>불교 스승들을 외국으로 보냈습니다. 전승에 따르면 그의 아들을 스리랑카로 보내기도 했습니다.</li>
      </ul>
      <p>그의 돌기둥 가운데 하나의 꼭대기에 있는 사자상은 오늘날 인도의 국가 상징입니다. 제국은 그가 죽고 약 50년 뒤인 ${bce(M.MAURYA.to)}년경에 무너졌습니다.</p>`,
    cam: { target: camAt(78, 22), az: 0, el: 62, dist: 58 }, lit: 'maurya', look: { emp: 1, mon: 0 }, scene: 'map',
    fig: "마우리아 제국이 커지다",
  },
  {
    kicker: '5.6', title: "굽타 시대의 황금기", sub: "숫자, 과학, 예술",
    body: `
      <p class="lede">수 세기의 분열 끝에 <b>굽타 제국</b>이 ${M.GUPTA.from}년부터 ${M.GUPTA.to}년(CE)경까지 인도 북부를 다시 통일했습니다. 이 평화와 무역은 학문과 예술의 <b>황금기</b>를 가져왔습니다.</p>
      <ul class="rules">
        <li>인도의 수학자들은 <b>자릿값</b>을 썼습니다. 아홉 개의 숫자와 ${red('zero')}을(를) 나타내는 기호가 있었고, 숫자의 값은 그 자리에 따라 정해집니다. 0은 빈 자리를 지켜 주므로 205를 25로 읽지 않습니다. 브라마굽타는 ${M.BRAHMAGUPTA}년(CE)에 0을 이용한 계산 규칙을 밝혔습니다.</li>
        <li>이 숫자들은 이슬람 세계로, 그다음 유럽으로 퍼졌습니다. 우리는 이를 <b>힌두-아라비아 숫자</b>라고 부르며, 여러분이 쓰는 숫자가 바로 이것입니다.</li>
        <li>천문학자 <b>아리아바타</b>(${M.ARYABHATA.born}년(CE) 출생)는 지구가 축을 중심으로 돈다고 썼고, 일식과 월식을 설명했으며, 원주율을 약 3.1416으로 제시했습니다.</li>
        <li>칼리다사 같은 작가들은 산스크리트어로 희곡과 시를 썼습니다.</li>
      </ul>`,
    cam: { target: [ST.ideas + 12.5, 0.9, 0.4], az: 0, el: 26, dist: 14 }, lit: 'zero', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "0이 자리를 지킵니다",
  },
];

export const PLATES = {
  land: { text: "남아시아: 아라비아해와 벵골만 사이의 인도 아대륙.", facts: () => [] },
  himalaya: { text: "히말라야: 지구에서 가장 높은 산맥. 인도 북쪽의 벽.", facts: () => [["가장 높은 봉우리", `에베레스트산, ${k(M.EVEREST)} m`]] },
  rivers: { text: "인더스강은 아라비아해로, 갠지스강은 벵골만으로 흐릅니다. 둘 다 히말라야의 눈 녹은 물과 침전토를 실어 나릅니다.", facts: () => [] },
  indusland: { text: "인더스 문명의 땅(윤곽을 단순화함).", facts: () => [["전성기의 도시", `약 ${bce(M.INDUS_AGE.from)}–${bce(M.INDUS_AGE.to)}세`]] },
  places: { text: "고대 인도의 몇몇 장소.", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  monsoon: { text: "몬순: 여름에는 바다에서 오는 습한 바람, 겨울에는 육지에서 오는 건조한 바람.", facts: s => [['now', M.monStep(s.c)]] },
  maurya: { text: "갠지스강의 마가다에서 퍼져 나가는 마우리아 제국(윤곽을 단순화함).", facts: s => [['year', bce(Math.round(M.mauryaYear(s.c)))], ['ruler', M.rulerAt(M.mauryaYear(s.c))]] },
  edicts: { text: "아소카의 칙령이 바위와 돌기둥에 새겨진 곳 가운데 몇 곳.", facts: () => M.EDICTS.map(([, , nm]) => [nm, '']) },
  houses: { text: "표준 크기의 구운 벽돌로 지은 집. 많은 집에 욕실과 우물이 있었습니다.", facts: () => [] },
  drains: { text: "덮개 있는 배수로: 길 밑의 벽돌 수로가 오수를 도시 밖으로 내보냈습니다.", facts: () => [] },
  citadel: { text: "성채: 큰 공공 건물이 있는 높은 벽돌 단.", facts: () => [] },
  bath: { text: "모헨조다로의 대욕장: 역청으로 막은 벽돌 수영장. 종교적인 몸 씻기에 쓰였을지도 모릅니다.", facts: () => [] },
  people: { text: "계획된 도시의 곧은 길을 걷는 도시 사람들.", facts: () => [["모헨조다로의 사람들", `perhaps ${k(M.MOHENJO_POP)}`]] },
  samsara: { text: "삼사라: 태어나고 죽고 다시 태어나는 고리.", facts: s => [['now', M.ringStep(s.c)]] },
  soul: { text: "영혼, 곧 아트만. 힌두교도는 행위의 결과인 카르마가 새 삶을 빚고, 영혼이 자유로워질 때(해탈)까지 이어진다고 믿습니다.", facts: s => [['now', M.ringStep(s.c)]] },
  wheel: { text: "다르마 수레바퀴, 붓다의 가르침을 나타내는 상징: 여덟 개의 살이 팔정도입니다.", facts: () => M.PATH8.map((p, i) => [`${i + 1}`, p]) },
  spoke: { text: "팔정도의 한 단계.", facts: s => [['step', M.PATH8[M.spoke(s.c)]]] },
  stupa: { text: "스투파: 유물을 모신 둥근 지붕의 불교 사당. 아소카는 산치처럼 많이 지었습니다.", facts: () => [] },
  placevalue: { text: "자릿값: 각 자리는 오른쪽 자리의 열 배의 값을 가집니다.", facts: s => { const n = M.numNow(s.c), d = M.digits(n); return [['number', `${n}`], ["천, 백, 십, 일", d.join(', ')]]; } },
  zero: { text: "0: 그 자리가 비어 있음을 나타내는 기호.", facts: s => [['number', `${M.numNow(s.c)}`]] },
};

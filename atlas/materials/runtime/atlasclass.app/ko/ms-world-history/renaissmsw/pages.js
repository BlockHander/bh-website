// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0];

export const PAGES = [
  {
    kicker: "12장", title: "르네상스, 종교 개혁, 탐험", sub: "c. 1350–1650",
    body: `
      <p class="lede">흑사병 뒤에 유럽은 빠르게 변했습니다. 부유한 이탈리아 도시들에서 예술가와 학자들은 새로운 생각을 얻으려고 고대 그리스와 로마를 돌아보았습니다. 학문과 예술의 이 부활을 <b>르네상스</b>라고 하며, 프랑스어로 “재탄생”이라는 뜻입니다.</p>
      <p>독일의 금세공인이 책을 인쇄하는 법을 익히자 새로운 생각이 빠르게 퍼졌습니다. 인쇄된 성경과 소책자는 마르틴 루터라는 수도사가 서유럽의 교회를 둘로 가르는 <b>종교 개혁</b>을 일으키는 데 도움이 되었습니다. 그리고 아시아의 향신료를 얻으려고 바닷길을 찾던 유럽의 뱃사람들은 대양을 건너 세계의 두 반쪽을 영원히 이었습니다.</p>
      <p>그림은 르네상스가 시작된 ${red("이탈리아의 도시 국가들")}을(를) 보여 줍니다.</p>`,
    cam: { target: camAt('eu', 10, 47), az: 0, el: 62, dist: 48 }, lit: 'italy', look: { reform: 0, ex: 0 }, scene: 'eu',
    fig: "르네상스가 시작된 이탈리아",
  },
  {
    kicker: '12.1', title: "이탈리아의 도시 국가들", sub: "무역, 은행업, 후원자",
    body: `
      <p class="lede">이탈리아는 하나의 나라가 아니라 독립된 여러 <b>도시 국가</b>였습니다. 십자군 전쟁의 도움을 받은 동지중해와의 무역으로 이 도시들은 유럽에서 가장 부유한 곳이 되었습니다.</p>
      <table class="data">
        ${M.CITIES.map(c => `<tr><td>${c.name}</td><td>${c.what}</td></tr>`).join('')}
      </table>
      <p>피렌체에서는 <b>메디치</b> 가문이 은행업으로 부자가 되었습니다. ${M.MEDICI.cosimo}부터 코시모 데 메디치가 도시의 정부를 쥐었고, ${M.MEDICI.lorenzoDied}에 세상을 떠난 그의 손자 로렌초는 <b>후원자</b>로 이름을 떨쳤습니다. 후원자는 예술가와 학자가 일할 수 있도록 돈을 대는 사람입니다. 부유한 가문, 상인, 교황은 도시를 아름다운 건물과 예술로 채우려고 서로 겨루었습니다.</p>`,
    cam: { target: camAt('eu', 11, 44), az: 0, el: 62, dist: 32 }, lit: 'cities', look: { reform: 0, ex: 0 }, scene: 'eu',
    fig: "이탈리아의 도시 국가들",
  },
  {
    kicker: '12.2', title: "인문주의와 르네상스 미술", sub: "그리스와 로마를 돌아보다",
    body: `
      <p class="lede">르네상스 학자들은 고대 그리스와 로마의 글을 공부했습니다. 이 운동인 <b>인문주의</b>는 인간의 능력, 역사와 시와 철학 공부, 그리고 내세만이 아니라 이 세상의 삶을 소중히 여겼습니다.</p>
      <ul class="rules">
        <li>예술가들은 <b>원근법</b>을 썼습니다. 먼 것을 작게 그려서 평평한 그림이 깊어 보이게 하는 방법입니다. 또 인체를 연구해 실제 모습 그대로 그렸습니다.</li>
        <li><b>레오나르도 다 빈치</b>(${M.ART.leonardo[0]}–${M.ART.leonardo[1]})는 <i>모나리자</i>와 <i>최후의 만찬</i>을 그렸고, 해부학 연구와 기계 설계를 공책에 가득 채웠습니다.</li>
        <li><b>미켈란젤로</b>는 <i>다비드</i> 조각상(${M.ART.david[0]}–${M.ART.david[1]})을 조각했고, 로마의 시스티나 성당 천장(${M.ART.sistine[0]}–${M.ART.sistine[1]})을 그렸습니다.</li>
      </ul>
      <p>건축가 <b>필리포 브루넬레스키</b>는 아무도 풀지 못한 문제를 풀었습니다. 피렌체 대성당의 넓게 트인 교차부에 어떻게 지붕을 얹느냐는 문제였습니다. ${M.DOME.from}부터 ${M.DOME.to}까지 그의 일꾼들은 그림처럼 받쳐 주는 나무 틀 없이 고리를 하나씩 쌓아 돔을 지었습니다. 이 돔은 지금도 세계에서 가장 큰 벽돌 돔입니다.</p>`,
    cam: { target: [ST.dome - 1.2, 2.4, 0], az: -18, el: 18, dist: 34 }, lit: 'newring', look: { reform: 0, ex: 0 }, scene: 'dome',
    fig: "브루넬레스키의 돔, 1420–1436",
  },
  {
    kicker: '12.3', title: "인쇄기", sub: "많은 사람을 위한 책",
    body: `
      <p class="lede">인쇄술이 나오기 전에는 유럽의 모든 책을 손으로 베꼈기 때문에 책이 드물고 비쌌습니다.</p>
      <p>약 ${M.PRESS.year}에 독일 마인츠에서 <b>요하네스 구텐베르크</b>는 <b>활판</b>으로 찍는 인쇄기를 만들었습니다. 활판은 글자마다 하나씩 있는 작은 금속 조각으로, 줄로 맞추어 잉크를 묻히고 찍은 뒤 다시 쓸 수 있었습니다. 그림 같은 인쇄기는 하루에 수백 장을 찍을 수 있었습니다.</p>
      <p>약 ${M.PRESS.bible}에 완성된 구텐베르크 성경은 약 ${M.PRESS.copies}부가 인쇄되었습니다. 1500년까지 유럽 곳곳의 ${M.PRESS.towns}개가 넘는 도시에서 인쇄업자들이 일하고 있었습니다.</p>
      <ul class="rules">
        <li>책이 싸졌고, 글을 읽을 줄 아는 사람이 늘었습니다.</li>
        <li>새로운 생각, 지도, 발견이 전보다 빠르게 퍼졌고, 학자들은 서로의 연구를 확인할 수 있었습니다.</li>
        <li>라틴어만이 아니라 일상 언어로 쓴 책도 더 많이 인쇄되었습니다.</li>
      </ul>
      <p>(조각한 나무판으로 찍는 인쇄, 심지어 활판 인쇄도 훨씬 이전에 중국과 한국에서 발명되었습니다.)</p>`,
    cam: { target: [ST.press + 0.4, 2.0, 0], az: 18, el: 16, dist: 21 }, lit: 'type', look: { reform: 0, ex: 0 }, scene: 'press',
    fig: "잉크, 인쇄, 당기기",
  },
  {
    kicker: '12.4', title: "종교 개혁", sub: "루터, 칼뱅, 그리고 가톨릭의 대응",
    body: `
      <p class="lede">많은 기독교인은 교회 지도자들의 부와 <b>면죄부</b>의 판매에 불만이 많았습니다. 면죄부는 교회가 죽은 뒤 죄의 벌을 줄여 줄 수 있다고 말한 대가의 지불이었습니다.</p>
      <p>${M.THESES}에 독일의 수도사 <b>마르틴 루터</b>는 비텐베르크에서 이런 관행을 비판하는 <b>구십오 개조 반박문</b>을 썼습니다. 인쇄된 사본은 몇 주 만에 독일 전역에 퍼졌습니다. 루터는 사람이 선행이나 돈이 아니라 하느님을 믿는 믿음으로 구원받으며, 최종 권위는 교황이 아니라 성경에 있다고 가르쳤습니다. 그는 ${M.WORMS}에 자신의 말을 철회하기를 거부했고, 성경을 독일어로 번역했습니다.</p>
      <ul class="rules">
        <li>루터와 교회에서 떨어져 나온 다른 사람들의 추종자를 <b>프로테스탄트</b>라고 불렀습니다. ${red("루터교")} 교회는 독일 북부와 스칸디나비아로 퍼졌습니다.</li>
        <li>제네바에서 <b>장 칼뱅</b>은 엄격한 ${blue("개혁교")} 교회를 이끌었고, 이 교회는 스위스, 네덜란드, 스코틀랜드로 퍼졌습니다.</li>
        <li>잉글랜드에서는 헨리 팔세가 교황과 결별하고 ${M.SUPREMACY}에 스스로 영국 성공회의 수장이 되었습니다(회색).</li>
      </ul>
      <p>가톨릭 교회는 <b>가톨릭 개혁</b>이라는 자체 개혁으로 응답했습니다. 새로 생긴 예수회(${M.JESUITS})는 학교를 세우고 선교사를 세계 곳곳에 보냈으며, <b>트리엔트 공의회</b>(${M.TRENT[0]}–${M.TRENT[1]})는 가톨릭의 가르침은 지키면서 폐단을 없앴습니다. 남유럽은 가톨릭으로 남았고, 이어서 백 년 동안 종교 전쟁이 벌어졌습니다.</p>`,
    cam: { target: camAt('eu', 10, 52), az: 0, el: 62, dist: 54 }, lit: 'lutheran', look: { reform: 1, ex: 0 }, scene: 'reform',
    fig: "1600년경 유럽의 교회들",
  },
  {
    kicker: '12.5', title: "탐험 항해", sub: "세계를 도는 바닷길",
    body: `
      <p class="lede">아시아의 향신료, 비단 같은 물건은 여러 중개인을 거쳐 유럽에 닿았고, 그때마다 값이 올랐습니다. 포르투갈과 에스파냐는 아시아로 곧장 항해하고 싶어 했습니다.</p>
      <p>새로운 도구가 먼 항해를 가능하게 했습니다. 바람을 거슬러 갈 수 있는 작고 빠른 배인 <b>카라벨</b>, 자기 <b>나침반</b>, 해와 별로 위도를 알아내는 <b>아스트롤라베</b>입니다. 탐험가들은 금과 영광을 위해, 그리고 기독교를 퍼뜨리려고 항해했습니다.</p>
      <table class="data">
        <tr><th>누가</th><th>언제</th><th>어느 나라를 위해</th><th>무엇을</th></tr>
        ${M.VOY.map(v => `<tr><td>${v.who}</td><td>${v.years}</td><td>${v.flag}</td><td>${v.what}</td></tr>`).join('')}
      </table>
      <p>마젤란과 함께 떠난 약 ${M.MAGELLAN.crew[0]}명 가운데 마지막 배로 집에 돌아온 사람은 ${M.MAGELLAN.crew[1]}명뿐이었고, 마젤란 자신은 ${M.MAGELLAN.killed}에 필리핀에서 죽임을 당했습니다. 그보다 훨씬 전인 ${M.ZHENG[0]}부터 ${M.ZHENG[1]}까지 중국의 제독 <b>정화</b>가 거대한 함대를 이끌고 동아프리카까지 갔지만, 중국은 그 뒤 항해를 멈추었습니다.</p>`,
    cam: { target: camAt('world', 10, 5), az: 0, el: 62, dist: 66 }, lit: 'voyages', look: { reform: 0, ex: 0 }, scene: 'world',
    fig: "네 번의 항해, 1487–1522",
  },
  {
    kicker: '12.6', title: "콜럼버스 교환", sub: "하나로 이어진 두 세계",
    body: `
      <p class="lede">1492년 뒤로 식물, 동물, 사람, 질병이 대서양을 양쪽으로 건너다녔습니다. 역사가들은 이를 <b>콜럼버스 교환</b>이라고 부릅니다.</p>
      <table class="data">
        <tr><th>${red("아메리카로")}</th><td>${list(M.TO_AMERICAS)}</td></tr>
        <tr><th>${blue("유럽, 아프리카, 아시아로")}</th><td>${list(M.TO_EUROPE)}</td></tr>
      </table>
      <ul class="rules">
        <li>감자와 옥수수는 유럽, 아프리카, 아시아에서 늘어나는 인구를 먹여 살렸습니다.</li>
        <li>말과 소는 아메리카 대평원의 삶을 바꾸었습니다.</li>
        <li>아메리카 원주민이 면역을 갖지 못한 천연두 같은 질병은 아메리카 사람들의 아주 큰 부분을, 많은 곳에서는 대부분을 죽였습니다.</li>
        <li>유럽 사람들은 사탕수수 농장을 세우고 노예가 된 아프리카 사람들을 강제로 일하게 했으며, 이로써 대서양 노예 무역이 엄청난 규모로 시작되었습니다.</li>
      </ul>`,
    cam: { target: camAt('world', -40, 25), az: 0, el: 62, dist: 40 }, lit: 'exchange', look: { reform: 0, ex: 1 }, scene: 'exchange',
    fig: "대서양을 건너 양쪽으로",
  },
  {
    kicker: '12.7', title: "우주를 보는 새로운 눈", sub: "과학 혁명이 시작되다",
    body: `
      <p class="lede">몇 세기 동안 유럽 사람들 대부분은 지구가 우주의 중심에 가만히 있고 태양과 행성이 그 둘레를 돈다는 고대의 견해를 받아들였습니다.</p>
      <p>${M.COPERNICUS}에 폴란드의 천문학자 <b>니콜라우스 코페르니쿠스</b>는 ${red("태양")}이(가) 중심에 있고 ${blue('Earth')}은(는) 그 둘레를 도는 행성 가운데 하나라고 주장하는 책을 펴냈습니다.</p>
      <p>${M.GALILEO.telescope}에 이탈리아의 과학자 <b>갈릴레오 갈릴레이</b>는 망원경을 만들어 하늘로 향했습니다. ${M.GALILEO.moons}에 그는 목성 둘레를 도는 위성 네 개를 보았고, 이는 모든 것이 지구를 도는 것은 아니라는 증거였습니다. 그가 코페르니쿠스의 견해를 주장했기 때문에 교회는 ${M.GALILEO.trial}에 그를 재판에 세워 주장을 철회하게 했습니다.</p>
      <p>코페르니쿠스와 갈릴레오 같은 과학자들은 오래된 권위보다 관찰과 실험을 믿었습니다. 이런 접근, 곧 <b>과학적 방법</b>은 과학 혁명을 일으켰으며, 르네상스, 종교 개혁, 대항해와 함께 근대 세계의 시작을 알립니다.</p>`,
    cam: { target: [ST.sky, 0, 0], az: 0, el: 48, dist: 38 }, lit: 'sun', look: { reform: 0, ex: 0 }, scene: 'sky',
    fig: "태양이 중심",
  },
];

export const PLATES = {
  euland: { text: "르네상스와 종교 개혁 시대의 유럽.", facts: () => [] },
  italy: { text: "무역과 은행업으로 부유해진 이탈리아의 도시 국가들.", facts: () => [] },
  cities: { text: "이탈리아 르네상스의 큰 도시들.", facts: () => M.CITIES.map(c => [c.name, c.what]) },
  lutheran: { text: "비텐베르크에서 퍼져 나가는 루터교 교회.", facts: s => { const e = M.refEvent(s.c); return [['year', `${Math.round(M.refYear(s.c))}`], ['latest', e ? e[1] : "루터 이전"]]; } },
  reformed: { text: "제네바에서 퍼져 나가는 개혁파(칼뱅파) 교회.", facts: () => [["칼뱅이 제네바를 이끌다", `${M.CALVIN}`]] },
  anglican: { text: "헨리 팔세 이후 로마와 갈라선 영국 성공회.", facts: () => [["수장령", `${M.SUPREMACY}`]] },
  reformers: { text: "비텐베르크, 제네바, 트리엔트.", facts: () => [["구십오 개조 반박문", `${M.THESES}`], ["트리엔트 공의회", `${M.TRENT[0]}–${M.TRENT[1]}`]] },
  mainz: { text: "구텐베르크가 성경을 인쇄한 마인츠.", facts: () => [['press', `about ${M.PRESS.year}`]] },
  cathedral: { text: "피렌체 대성당. 가장 넓은 교차부는 수십 년 동안 지붕 없이 열려 있었다.", facts: () => [] },
  dome: { text: "브루넬레스키의 돔, 아래에 나무 틀 없이 고리를 하나씩 쌓아 지었다.", facts: s => [['year', `${Math.floor(M.domeYear(s.c))}`], ["쌓은 고리(모형)", `${Math.floor(M.ringsUp(s.c) + 1e-6)} of ${M.DOME.rings}`]] },
  newring: { text: "쌓고 있는 고리. 고리가 닫히면 저절로 서 있었다.", facts: s => [['year', `${Math.floor(M.domeYear(s.c))}`]] },
  lantern: { text: "돔이 완성된 뒤에 얹은 꼭대기의 랜턴.", facts: () => [] },
  frame: { text: "나무 나사 인쇄기: 막대를 돌리면 압반이 종이 위로 내려온다.", facts: () => [] },
  type: { text: "활판: 금속 글자를 줄로 맞추고 잉크를 묻혀 찍은 뒤 다시 쓴다.", facts: () => [] },
  sheets: { text: "인쇄한 종이는 쌓아 두었다가 접어서 제본했다.", facts: s => [["이번에 찍은 것", `${M.sheetsDone(s.c)} sheets`], ["구텐베르크 성경", `about ${M.PRESS.copies}`]] },
  worldland: { text: "항해로 이어진 세계.", facts: () => [] },
  voyages: { text: "진행 중인 항해.", facts: s => { const v = M.VOY[M.voyNow(s.c)]; return [['who', v.who], ['when', v.years], ['for', v.flag], ['what', v.what]]; } },
  oldroutes: { text: "이미 이루어진 항해들.", facts: () => [] },
  exchange: { text: "대서양을 건너는 콜럼버스 교환.", facts: () => [] },
  westward: { text: "아메리카로 실어 간 것.", facts: () => [['goods', M.TO_AMERICAS.join(', ')]] },
  eastward: { text: "아메리카에서 실어 온 것.", facts: () => [['goods', M.TO_EUROPE.join(', ')]] },
  sun: { text: "코페르니쿠스가 제안한 대로 중심에 있는 태양.", facts: () => [["코페르니쿠스의 책", `${M.COPERNICUS}`]] },
  orbits: { text: "행성이 태양을 도는 길(축척은 실제와 다름).", facts: () => [] },
  planets: { text: "망원경 이전에 알려졌던 행성들.", facts: () => [['planets', M.PLANETS.map(p => p[0]).join(', ')]] },
  earth: { text: "지구: 다른 행성들과 같은 하나의 행성.", facts: () => [] },
  jupiter: { text: "갈릴레오가 본 목성의 가장 큰 위성 네 개.", facts: () => [['seen', `${M.GALILEO.moons}`]] },
};

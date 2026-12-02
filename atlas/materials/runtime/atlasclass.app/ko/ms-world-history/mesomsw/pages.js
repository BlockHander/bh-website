// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;

export const PAGES = [
  {
    kicker: "2장", title: "메소포타미아", sub: "두 강 사이의 땅",
    body: `
      <p class="lede">세계 최초의 도시들은 메소포타미아에서 자라났습니다. 메소포타미아는 그리스어로 “두 강 사이의 땅”이라는 뜻입니다. 두 강은 오늘날의 이라크에 있는 ${blue("티그리스강과 유프라테스강")}입니다.</p>
      <p>메소포타미아는 ${red("비옥한 초승달 지대")}의 동쪽 끝에 있습니다. 이곳은 페르시아만에서 지중해 해안까지 휘어진, 좋은 농경지의 호 모양 지대입니다. 농사는 이곳에서 시작되었고, 약 ${bce(-3500)}에는 남쪽의 농촌 마을들이 <b>수메르</b>라는 땅에서 도시로 자라났습니다.</p>
      <p>이 단원에서 배울 내용: 사람들이 건조한 땅에서 어떻게 농사를 지었는지, 수메르 도시의 생활은 어땠는지, 문자의 발명, 그 뒤에 이어진 제국과 법.</p>`,
    cam: { target: camAt(42, 32), az: 0, el: 62, dist: 54 }, lit: 'crescent', look: { emp: 0 }, scene: 'map',
    fig: "비옥한 초승달 지대",
  },
  {
    kicker: '2.1', title: "두 강 사이의 땅", sub: "범람, 침적토, 관개",
    body: `
      <p class="lede">메소포타미아 남부에는 비가 거의 오지 않습니다. 여름은 덥고 건조합니다. 그래도 이곳의 흙에서는 강 덕분에 엄청난 수확을 거둘 수 있었습니다.</p>
      <ul class="rules">
        <li>해마다 봄이면 북쪽 산에서 눈이 녹아 강이 <b>범람</b>했습니다. 범람은 <b>침적토</b>라는 기름진 진흙층을 남겼고, 이 덕분에 흙이 비옥해졌습니다.</li>
        <li>하지만 홍수는 예측하기 어려웠습니다. 어떤 해에는 너무 작았고, 어떤 해에는 밭과 마을을 휩쓸어 갔습니다.</li>
        <li>그래서 농부들은 홍수를 막으려고 <b>제방</b>(강을 따라 쌓은 흙벽)을 쌓았고, 필요할 때 밭에 물을 대려고 <b>관개 수로</b>를 팠습니다.</li>
      </ul>
      <p>수로를 만들려면 많은 사람이 함께 일해야 했고, 일을 계획하고 물을 둘러싼 다툼을 해결하고 수로의 침적토를 치우는 사람도 필요했습니다. 이런 필요가 지도자와 정부가 생겨나는 데 한몫했습니다.</p>
      <p>그림에서 강이 범람해 침적토를 남깁니다. 그다음 수문이 열리면 수로가 ${red('water')}을(를) 밭으로 나릅니다.</p>`,
    cam: { target: [ST.canal, 0, 0.8], az: -12, el: 36, dist: 38 }, lit: 'canals', look: { emp: 0 }, scene: 'canal',
    fig: "강에서 보내는 한 해",
  },
  {
    kicker: '2.2', title: "수메르의 도시 국가", sub: "성벽, 신전, 사회 계급",
    body: `
      <p class="lede">수메르는 하나의 나라였던 적이 없습니다. 여러 <b>도시 국가</b>의 모임이었습니다. 도시 국가는 도시와 그 둘레의 농경지로 이루어지며, 저마다 통치자와 군대, 자기만의 신이 있었습니다. 우루크, 우르 같은 도시들은 땅과 물을 두고 자주 싸웠습니다.</p>
      <ul class="rules">
        <li>두꺼운 진흙 벽돌 성벽이 각 도시를 지켰습니다. 우루크의 성벽은 길이가 약 ${M.URUK_WALL} km였습니다.</li>
        <li>중심에는 계단식 거대한 신전인 <b>지구라트</b>가 서 있었습니다. 수메르 사람들은 많은 신이 자연을 다스린다고 믿었고, 도시마다 꼭대기의 신전에서 자기 신을 섬겼습니다. 우르의 지구라트는 밑면이 약 ${M.ZIG.base[0]} × ${M.ZIG.base[1]} 미터였습니다.</li>
        <li>역사가들은 처음에 많은 도시를 사제들이 이끌었다고 봅니다. 나중에는 전쟁 지도자들이 왕이 되어, 신이 자신을 뽑았다고 말했습니다.</li>
      </ul>
      <table class="data">
        <tr><th>사회 계급</th><th>하는 일</th></tr>
        ${M.CLASSES.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.city + 1.5, 0.6, 0], az: -10, el: 34, dist: 30 }, lit: 'ziggurat', look: { emp: 0 }, scene: 'city',
    fig: "수메르의 도시 국가",
  },
  {
    kicker: '2.3', title: "문자와 발명", sub: "설형 문자, 바퀴 등",
    body: `
      <p class="lede">수메르 사람들은 약 ${bce(M.WRITING)}에 세계 최초의 문자 체계 가운데 하나를 발명했습니다. 처음에는 기록을 남기는 방법이었습니다. 곡식이 얼마인지, 양이 몇 마리인지, 누가 무엇을 빚졌는지 적었습니다.</p>
      <p><b>서기관</b>이라고 부르는 글쓴이들은 비스듬히 자른 갈대, 곧 첨필을 젖은 점토에 눌러 찍고 점토판을 단단하게 말렸습니다. 모든 글자가 쐐기 모양으로 이루어져 있어서 이 글자를 <b>설형 문자</b>라고 합니다. 라틴어로 “쐐기”라는 뜻의 말에서 왔습니다. 서기관들은 학교에서 여러 해 동안 훈련을 받았습니다. 시간이 지나면서 설형 문자는 법, 편지, 기도, 이야기를 기록했습니다. 우루크의 왕을 다룬 <i>길가메시 서사시</i>도 그중 하나입니다.</p>
      <table class="data">
        <tr><th>발명</th><th>하는 일</th></tr>
        ${M.INVENTIONS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.tablet - 1.4, 0.4, 1.2], az: 0, el: 40, dist: 20 }, lit: 'newwedge', look: { emp: 0 }, scene: 'tablet',
    fig: "점토에 눌러 새긴 쐐기",
  },
  {
    kicker: '2.4', title: "최초의 제국들", sub: "아카드의 사르곤과 바빌론의 함무라비",
    body: `
      <p class="lede"><b>제국</b>은 여러 민족과 지역이 한 통치자 아래 있는 땅입니다. 메소포타미아의 첫 제국은 힘으로 세워졌습니다.</p>
      <ul class="rules">
        <li>아카드의 왕 <b>사르곤</b>은 수메르의 도시 국가들과 북쪽 땅을 정복했습니다. 그는 약 ${bce(M.SARGON.from)}부터 ${bce(M.SARGON.to)}까지 다스렸습니다(이 연대는 전해 내려오는 것이며 확실하지 않습니다). 그의 아카드 제국은 세계 최초의 제국 가운데 하나였습니다.</li>
        <li>나중에 <b>바빌론</b> 도시가 일어났습니다. 바빌론의 왕 <b>함무라비</b>(재위 약 ${bce(M.HAMMURABI.from)}–${bce(M.HAMMURABI.to)})는 메소포타미아 대부분을 정복하고 바빌론을 무역의 큰 도시로 만들었습니다.</li>
      </ul>
      <p>군대를 막아 줄 자연 장벽이 거의 없는 이 탁 트인 평평한 땅에서 제국은 거듭 일어나고 무너졌습니다. 그림은 ${red('red')}에 제국들을 차례로 보여 줍니다. 먼저 수메르의 도시 국가들, 그다음 가장 컸을 때의 각 제국입니다(윤곽은 단순화했습니다).</p>`,
    cam: { target: camAt(41, 32), az: 0, el: 62, dist: 54 }, lit: 'empires', look: { emp: 1 }, scene: 'map',
    fig: "메소포타미아의 제국들",
  },
  {
    kicker: '2.5', title: "함무라비 법전", sub: "성문법",
    body: `
      <p class="lede">함무라비는 약 ${M.HAMMURABI.laws}개의 법을 돌기둥인 <b>비석</b>에 새겨 사람들이 볼 수 있게 세웠습니다. 이 비석은 ${M.HAMMURABI.found}에 발견되었고 지금은 파리의 루브르 박물관에 있습니다.</p>
      <p>법은 무역, 농사, 가정생활, 상해, 범죄를 다루었습니다. 오래된 번역에서 두 가지를 옮깁니다.</p>
      <blockquote>제${M.LAWS[0].n}조: “${M.LAWS[0].text}”<br>제${M.LAWS[2].n}조: “${M.LAWS[2].text}”</blockquote>
      <ul class="rules">
        <li>처벌은 흔히 가혹했고 범죄와 똑같은 만큼 갚게 했습니다. “눈에는 눈”입니다.</li>
        <li>하지만 모두에게 똑같지는 않았습니다. 귀족을 다치게 하면 평민이나 노예를 다치게 했을 때보다 더 큰 값을 치렀습니다.</li>
        <li>법을 글로 적어 모두가 볼 수 있게 했으므로 누구나 규칙을 알 수 있었고, 재판관도 그 법을 따라야 했습니다. 성문법으로 다스린다는 이 생각은 오늘날에도 중요합니다.</li>
      </ul>`,
    cam: { target: [ST.tablet + 4.6, 2.2, 0], az: -8, el: 14, dist: 14 }, lit: 'law', look: { emp: 0 }, scene: 'tablet',
    fig: "돌에 새긴 법",
  },
  {
    kicker: '2.6', title: "후대의 제국과 페니키아인", sub: "아시리아, 다시 바빌론, 그리고 알파벳",
    body: `
      <p class="lede">이후 천 년 동안 새로운 제국들이 메소포타미아를 차지했습니다.</p>
      <ul class="rules">
        <li>북쪽에서 온 <b>아시리아인</b>은 철제 무기, 전차, 공성 기계를 갖춘 두려운 군대를 만들었습니다. 수도 니네베에서 메소포타미아부터 이집트까지 다스렸고, 마침내 적들이 ${bce(M.NINEVEH)}에 니네베를 무너뜨렸습니다.</li>
        <li>바빌론이 다시 일어났습니다. 바빌론의 왕 <b>네부카드네자르 이세</b>(재위 ${bce(M.NEBU.from)}–${bce(M.NEBU.to)})는 푸른 유약을 바른 이슈타르 문으로 도시를 다시 지었습니다. ${bce(M.CYRUS)}에 키루스 대왕이 이끄는 페르시아인이 바빌론을 차지했습니다.</li>
      </ul>
      <p>지중해 해안에는 티레와 시돈 같은 도시에서 온 바다 상인 <b>페니키아인</b>이 살았습니다. ${blue("그들의 배")}이(가) 물건과 생각을 바다 건너로 실어 날랐습니다. 약 ${bce(M.ALPHABET.y)}에 그들은 글자 하나가 소리 하나를 나타내는 ${M.ALPHABET.letters}개 글자의 <b>알파벳</b>을 썼습니다. 수백 개의 기호가 있는 설형 문자보다 배우기가 훨씬 쉬웠습니다. 그리스인이 이것을 빌려 모음을 더했고, 여러분이 읽고 있는 알파벳은 그리스의 알파벳에서 자라났습니다.</p>`,
    cam: { target: camAt(40, 31.5), az: 0, el: 62, dist: 54 }, lit: 'phoenicians', look: { emp: 1 }, scene: 'map',
    fig: "아시리아, 바빌론, 그리고 바다 상인",
  },
];

export const PLATES = {
  land: { text: "서쪽에 지중해, 남동쪽에 페르시아만이 있는 서남아시아.", facts: () => [] },
  crescent: { text: "비옥한 초승달 지대: 강과 비로 물이 풍부해 농사가 시작된 휘어진 땅.", facts: () => [] },
  rivers: { text: "티그리스강과 유프라테스강: 둘 다 오늘날 튀르키예의 산에서 시작해 페르시아만으로 흐른다.", facts: () => [] },
  cities: { text: "메소포타미아의 큰 도시 몇 곳.", facts: () => M.CITIES.map(c => [c.name, c.what]) },
  empires: { text: "가장 컸을 때의 각 제국, 차례대로(윤곽은 단순화했다).", facts: s => { const e = M.EMPIRES[M.empIndex(s.c)]; return [['shown', e.name], ['dates', `약 ${bce(e.from)}–${bce(e.to)}세`]]; } },
  phoenicians: { text: "페니키아의 배들은 지중해를 건너 삼나무 목재, 자줏빛으로 물들인 천, 유리, 그리고 알파벳을 실어 날랐다.", facts: () => [['alphabet', `약 ${bce(M.ALPHABET.y)}까지 ${M.ALPHABET.letters}개 글자`]] },
  river: { text: "북쪽 산의 눈이 녹으면서 해마다 봄에 강물이 불어난다.", facts: s => [['now', M.yearStep(s.c)]] },
  canals: { text: "관개 수로: 수문이 강물을 큰 수로로 들이고, 작은 수로가 물을 각 밭으로 나른다.", facts: s => [['now', M.yearStep(s.c)]] },
  fields: { text: "수로로 물을 대는 보리와 밀밭.", facts: () => [] },
  silt: { text: "침적토: 홍수가 남기고 가는 곱고 기름진 진흙. 메소포타미아의 흙을 비옥하게 했다.", facts: () => [] },
  ziggurat: { text: "지구라트: 도시 한가운데에 있는 진흙 벽돌의 계단식 신전, 꼭대기에 도시의 신을 모신 신전이 있다.", facts: () => [["우르의 지구라트, 밑면", `약 ${M.ZIG.base[0]} × ${M.ZIG.base[1]} m`]] },
  citywall: { text: "두꺼운 진흙 벽돌 성벽이 약탈자와 경쟁하는 도시 국가를 막았다.", facts: () => [["우루크의 성벽", `길이 약 ${M.URUK_WALL} km`]] },
  homes: { text: "좁은 길을 따라 빽빽하게 들어선 진흙 벽돌 집과 작업장.", facts: () => [] },
  worshippers: { text: "사람들은 신전에 제물을 바쳤고, 신전은 곡식을 보관하고 작업장도 운영했다.", facts: () => [] },
  classes: { text: "수메르의 사회 계급, 위의 소수에서 농사짓는 다수까지.", facts: () => M.CLASSES.map(([a, b]) => [a, b]) },
  tablet: { text: "점토판: 젖은 점토에 쓴 뒤 햇볕에 말리거나 구워서 오래가게 했다.", facts: s => [["눌러 새긴 쐐기", `${Math.max(0, M.pressed(s.c))} of ${M.WEDGES}`]] },
  newwedge: { text: "서기관이 비스듬히 자른 갈대의 끝을 점토에 누른다. 한 번 누를 때마다 쐐기 하나가 생긴다.", facts: () => [["최초 사용", `약 ${bce(M.WRITING)}, 물건을 기록하는 데 쓰였다`]] },
  wheel: { text: `바퀴: 약 ${bce(M.WHEEL)}에는 메소포타미아에서 도자기와 수레에 쓰였다.`, facts: () => [] },
  stele: { text: "함무라비 비석: 위쪽에는 왕이 정의의 신 샤마시 앞에 서 있고, 그 아래에 법이 새겨져 있다.", facts: () => [['laws', `about ${M.HAMMURABI.laws}`], ['found', `${M.HAMMURABI.found}, 이란의 수사에서`]] },
  law: { text: "읽히는 법.", facts: s => { const L = M.lawNow(s.c); return [[`law ${L.n}`, L.text]]; } },
};

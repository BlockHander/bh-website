// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce, k = M.k;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "3장", title: "고대 이집트와 쿠시", sub: "나일강의 왕국들",
    body: `
      <p class="lede">이집트는 대부분 사막입니다. 하지만 ${blue("나일강")}이 이집트를 가로질러 흐르고, 강둑을 따라 좁은 띠 모양의 ${red("기름진 농지")}이 있습니다. 그 띠 위에서 세계에서 가장 오래 이어진 문명 가운데 하나가 자라났습니다.</p>
      <p>이집트의 왕인 <b>파라오</b>는 약 3,000년 동안 다스렸습니다. 이들은 지금도 서 있는 피라미드와 신전을 지었고, 서기관들은 <b>상형 문자</b>로 글을 썼습니다. 남쪽 강 위쪽의 누비아에서는 또 하나의 큰 왕국 <b>쿠시</b>가 일어났습니다. 쿠시는 이집트의 교역 상대이자 경쟁자였고, 한때는 이집트의 지배자였습니다.</p>`,
    cam: { target: camAt(32, 24), az: 0, el: 62, dist: 60 }, lit: 'upper', look: { unite: 0, kush: 0 }, scene: 'map',
    fig: "나일강과 그 유역",
  },
  {
    kicker: '3.1', title: "나일강의 선물", sub: "홍수, 검은 땅, 붉은 땅",
    body: `
      <p class="lede">나일강은 길이가 약 ${k(M.NILE_KM)}km로 지구에서 가장 긴 두 강 가운데 하나입니다. 동아프리카의 산에서 지중해까지 <b>북쪽</b>으로 흐릅니다.</p>
      <p>해마다 여름이면 멀리 남쪽에 내린 비로 강이 불어 둑을 넘었습니다. 물이 빠지면 검고 기름진 흙이 한 겹 남았습니다. 그리스의 역사가 헤로도토스는 이집트를 “강의 선물”이라고 불렀습니다.</p>
      ${rows(['season', "무슨 일이 있었나"], [["아케트", "홍수, 6월~9월"], ["페레트", "젖은 흙에 씨 뿌리고 기름"], ["셰무", "수확, 강물이 낮을 때"]])}
      <p>이집트 사람들은 농지를 흙의 색깔 때문에 “검은 땅”이라는 뜻의 <b>케메트</b>라고 불렀고, 그 둘레의 사막은 “붉은 땅”이라고 불렀습니다. 사막은 침략자로부터 이집트를 지켜 주기도 했습니다. 막대에 양동이를 단 도구인 <b>샤두프</b>는 건기에 강물을 밭으로 퍼 올렸습니다.</p>`,
    cam: { target: [ST.nile, 0.4, 0.4], az: 0, el: 30, dist: 26 }, lit: 'inundation', look: { unite: 0, kush: 0 }, scene: 'nile',
    fig: "나일강의 한 해",
  },
  {
    kicker: '3.2', title: "파라오와 통일된 이집트", sub: "상이집트와 하이집트가 하나가 됨",
    body: `
      <p class="lede">처음에는 왕국이 둘이었습니다. 남쪽의 긴 골짜기인 ${red("상이집트")}와 북쪽의 넓은 삼각주인 ${blue("하이집트")}입니다. (강을 기준으로 이름을 붙였습니다. 강 위쪽이 “상”입니다.) 약 ${bce(M.UNITE)}에 나르메르 또는 메네스로 기억되는 상이집트의 왕이 둘을 통일했습니다.</p>
      <p>그때부터 이집트의 왕들은 이중 왕관을 썼습니다. 나중에는 “큰 집”이라는 뜻의 <b>파라오</b>라고 불렸습니다. 이집트 사람들은 파라오가 지상의 신이며 질서를 지키고 나일강이 넘치게 한다고 믿었습니다. 한 가문에서 이어지는 통치자의 계보를 <b>왕조</b>라고 합니다.</p>
      ${rows(["위에서 본 모습", 'role'], M.CLASSES)}
      <p>대부분의 이집트 사람은 농부였습니다. 곡식으로 세금을 냈고, 강이 밭을 덮는 때에는 파라오의 공사에서 일했습니다.</p>`,
    cam: { target: camAt(31.5, 27.6), az: 0, el: 62, dist: 36 }, lit: 'lower', look: { unite: 1, kush: 0 }, scene: 'map',
    fig: "두 땅이 하나가 됨",
  },
  {
    kicker: '3.3', title: "종교와 저승", sub: "많은 신, 미라, 심장의 무게 재기",
    body: `
      <p class="lede">이집트 사람들은 많은 신을 섬겼고, 죽은 뒤에도 이집트와 아주 비슷한 저승에서 삶이 이어진다고 믿었습니다.</p>
      ${rows(['god', 'who'], M.GODS)}
      <ul class="rules">
        <li>계속 살려면 몸을 보존해야 했습니다. 사제들은 <b>미라</b>를 만들었습니다. 장기를 꺼내고, 나트론이라는 소금으로 몸을 말리고, 아마포로 감쌌습니다. 약 ${M.MUMMY_DAYS}일이 걸렸습니다.</li>
        <li>무덤에는 다음 삶에 쓸 음식, 가구, 보물을 가득 채웠고 기도와 주문을 그려 넣었습니다.</li>
        <li>저승에서 아누비스 신은 죽은 사람의 ${red('heart')}을 저울에 달았는데, 거기에는 그 사람의 행동이 담겨 있었고 진실의 여신 ${blue("마아트의 깃털")}의 깃털과 비교했습니다. 깃털보다 무겁지 않은 심장은 행복한 저승으로 나아갔습니다.</li>
      </ul>`,
    cam: { target: [ST.pyr + 9.5, 1.6, 0], az: 0, el: 14, dist: 13 }, lit: 'heart', look: { unite: 0, kush: 0 }, scene: 'pyr',
    fig: "심장의 무게 재기",
  },
  {
    kicker: '3.4', title: "피라미드", sub: "파라오의 무덤",
    body: `
      <p class="lede">피라미드는 고왕국 파라오의 무덤이었습니다. 첫 번째인 조세르 왕의 계단식 피라미드는 약 ${bce(M.DJOSER)}에 지어졌습니다.</p>
      <p>가장 큰 것은 기자에 있는 <b>대피라미드</b>로, 약 ${bce(M.KHUFU.y)}에 쿠푸를 위해 지어졌습니다. 높이는 약 ${M.KHUFU.h}m이고 밑변은 한 변이 약 ${M.KHUFU.base}m이며, 돌덩이 약 ${(M.KHUFU.blocks / 1e6).toFixed(1)}백만 개로 만들었습니다. 거의 4,000년 동안 사람이 지은 어떤 것도 이보다 높지 않았습니다.</p>
      <ul class="rules">
        <li>일꾼들은 돌덩이를 <b>단</b>이라는 층으로 쌓았고, 나무 썰매에 실어 경사로로 끌어 올렸습니다(그림은 200단이 넘는 실제 대신 ${M.BUILD.courses}단을 보여 줍니다).</li>
        <li>다 지은 뒤에는 매끈한 흰 덧돌이 계단을 덮었습니다.</li>
        <li>일꾼들은 사람들이 한때 생각했던 것처럼 노예가 아니었습니다. 전문가들은 빵과 맥주를 먹은 임금 받는 일꾼과 농부 ${k(M.KHUFU.workers[0])}명에서 ${k(M.KHUFU.workers[1])}명이 약 20년에 걸쳐 지었다고 추정합니다.</li>
      </ul>
      <p>이렇게 큰 공사는 파라오의 힘이 얼마나 컸는지 보여 줍니다. 계획을 세우고 일꾼을 먹이고 조직하려면 강한 정부가 필요했습니다.</p>`,
    cam: { target: [ST.pyr + 1, 1.4, 0.6], az: 24, el: 28, dist: 34 }, lit: 'course', look: { unite: 0, kush: 0 }, scene: 'pyr',
    fig: "한 층 한 층",
  },
  {
    kicker: '3.5', title: "상형 문자와 세 왕국", sub: "문자, 그리고 3,000년의 역사",
    body: `
      <p class="lede">이집트 서기관들은 돌과 나일강 갈대로 만든 종이인 <b>파피루스</b>에 수백 개의 그림 글자인 <b>상형 문자</b>로 글을 썼습니다.</p>
      <p>천 년이 넘도록 아무도 이 글자를 읽지 못했습니다. 그러다 ${M.ROSETTA.found}에 프랑스 군인들이 <b>로제타석</b>을 발견했습니다. ${M.ROSETTA.scripts.join(', ')}로 ${bce(M.ROSETTA.decree)}에 쓴 칙령 하나가 새겨져 있었습니다. 장프랑수아 샹폴리옹은 그리스어를 이용해 ${M.ROSETTA.read}에 상형 문자를 풀어냈습니다.</p>
      ${rows(['period', 'about', "유명한 것"], M.KINGDOMS.map(K => [K.name, `${bce(K.from)}–${bce(K.to)}`, K.what]))}
      <p>신왕국의 통치자로는 몇 안 되는 여성 파라오인 <b>하트셉수트</b>(약 ${bce(M.HATSHEPSUT.from)}–${bce(M.HATSHEPSUT.to)})와 아부심벨을 지은 <b>람세스 2세</b>(${bce(M.RAMSES.from)}–${bce(M.RAMSES.to)})가 있습니다.</p>`,
    cam: { target: [ST.time + 1.8, 1.2, 0], az: 0, el: 22, dist: 56 }, lit: 'rosetta', look: { unite: 0, kush: 0 }, scene: 'time',
    fig: "세 왕국과 하나의 돌",
  },
  {
    kicker: '3.6', title: "쿠시 왕국", sub: "나일강 위쪽의 누비아",
    body: `
      <p class="lede">이집트 남쪽, 폭포라고 부르는 급류 너머에 <b>누비아</b>가 있었습니다. 그곳에서 ${red("쿠시")} 왕국이 금, 상아, 흑단, 강을 따른 무역으로 부유해졌습니다.</p>
      <ul class="rules">
        <li>이집트와 쿠시는 수 세기 동안 교역하고 싸웠습니다. 신왕국 때 이집트가 쿠시를 정복했고, 쿠시 사람들은 이집트의 풍습과 신을 많이 받아들였습니다.</li>
        <li>그러다 형세가 뒤집혔습니다. 약 ${bce(M.KUSH.piye)}에 쿠시의 피예 왕이 북쪽으로 행군해 ${blue("이집트")}를 정복했습니다. 쿠시의 왕들은 제25왕조로 파라오가 되어 이집트를 다스리다가 600년대 BCE에 아시리아에 쫓겨 남쪽으로 갔습니다.</li>
        <li>쿠시는 수도를 철 만드는 중심지인 <b>메로에</b>로 남쪽에 옮겼습니다. 쿠시는 이집트보다 피라미드를 더 많이 지었고 자기만의 문자를 만들었습니다.</li>
      </ul>
      <p>쿠시는 이집트를 떠난 지 약 천 년 뒤인 약 ${M.KUSH.end} CE까지 이어졌습니다.</p>`,
    cam: { target: camAt(32, 23), az: 0, el: 62, dist: 56 }, lit: 'kush', look: { unite: 0, kush: 1 }, scene: 'map',
    fig: "쿠시가 이집트를 정복함",
  },
];

export const PLATES = {
  land: { text: "북동아프리카: 강 양쪽의 사막.", facts: () => [] },
  nile: { text: "지중해로 북쪽으로 흐르는 나일강.", facts: () => [['length', `약 ${k(M.NILE_KM)} km`]] },
  upper: { text: "상이집트: 강 위쪽인 남쪽의 길고 좁은 골짜기.", facts: () => [] },
  lower: { text: "하이집트: 바다 앞에서 강이 갈라지는 북쪽의 넓고 습한 삼각주.", facts: s => [['now', M.united(s.c) > 0.5 ? "상이집트와 통일됨" : "별개의 왕국"], ['united', `about ${bce(M.UNITE)}`]] },
  egypt: { text: "700년대 BCE에 쿠시가 정복한 이집트.", facts: () => [] },
  kush: { text: "이집트 남쪽 누비아의 쿠시: 금이 풍부했고 나중에는 철로 유명해졌음.", facts: () => [["이집트를 정복함", `about ${bce(M.KUSH.piye)}`], ["이어진 때", `약 ${M.KUSH.end} CE`]] },
  places: { text: "나일강의 대표적인 장소 몇 곳.", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  desert: { text: "붉은 땅: 비가 거의 내리지 않는 사막으로, 침략자로부터 이집트를 지켜 주었습니다.", facts: () => [] },
  blackland: { text: "검은 땅: 강을 따라 이어진 검은 농지인 케메트.", facts: () => [] },
  silt: { text: "침니(실트): 홍수가 남긴 진흙으로 해마다 땅을 새롭게 합니다.", facts: () => [] },
  river: { text: "평소 수위의 나일강.", facts: () => [] },
  inundation: { text: "홍수: 나일강은 해마다 여름에 불어나 밭을 덮었습니다.", facts: s => [['now', M.season(s.c)]] },
  crops: { text: "홍수가 빠질 때 젖은 흙에 심은 밀, 보리, 아마.", facts: () => [] },
  shaduf: { text: "샤두프: 기둥 위의 긴 막대로, 한쪽 끝에는 양동이, 다른 쪽 끝에는 추가 달려 물을 퍼 올립니다.", facts: () => [] },
  pyramid: { text: "기자에 있는 쿠푸의 대피라미드.", facts: () => [['built', `about ${bce(M.KHUFU.y)}`], ['height', `약 ${M.KHUFU.h} m`], ['base', `한 변이 약 ${M.KHUFU.base}m`], ['blocks', `약 ${(M.KHUFU.blocks / 1e6).toFixed(1)} million`]] },
  course: { text: "쌓고 있는 층: 돌덩이 한 겹을 놓은 뒤에 다음 겹을 놓습니다.", facts: s => [['course', `${M.BUILD.courses}단 중 ${Math.min(M.BUILD.courses, Math.floor(M.laid(s.c)) + 1)}단(그림)`]] },
  ramp: { text: "진흙 벽돌과 돌 부스러기로 만든 경사로로, 피라미드가 커지는 만큼 높였습니다. 여러 조가 돌덩이를 하나씩 썰매에 실어 끌어 올렸습니다.", facts: () => [] },
  scales: { text: "사자의 서에 나오는 심장의 무게 재기: 아누비스 신이 저울을 돌봅니다.", facts: () => [] },
  heart: { text: "이집트 사람들이 사람의 행동과 생각이 담겨 있다고 믿은 심장.", facts: () => [] },
  feather: { text: "마아트의 깃털: 진실, 정의, 올바른 질서.", facts: () => [] },
  timeline: { text: "이집트의 역사, 약 3200 BCE부터.", facts: s => [['year', bce(Math.round(M.tlYear(s.c) / 10) * 10)]] },
  kingdoms: { text: "고왕국, 중왕국, 신왕국: 강하고 통일된 통치가 오래 이어진 시기.", facts: () => M.KINGDOMS.map(K => [K.name, `약 ${bce(K.from)}–${bce(K.to)}세`]) },
  events: { text: "이집트 역사의 몇몇 사건.", facts: () => M.EVENTS.map(e => [`${e.c ? 'about ' : ''}${bce(e.y)}`, e.text]) },
  cursor: { text: "연표가 닿은 해.", facts: s => [['year', bce(Math.round(M.tlYear(s.c) / 10) * 10)]] },
  rosetta: { text: "로제타석: 상형 문자, 민중 문자(데모틱), 그리스 문자로 세 번 적은 하나의 칙령.", facts: () => [['decree', bce(M.ROSETTA.decree)], ['found', `${M.ROSETTA.found}`], ['deciphered', `${M.ROSETTA.read}, 샹폴리옹이 풀어냄`]] },
};

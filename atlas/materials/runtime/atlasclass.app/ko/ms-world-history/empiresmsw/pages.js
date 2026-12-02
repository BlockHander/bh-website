// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const ev = (es, y) => { let e = null; for (const x of es) if (x[0] <= y) e = x; return e; };

export const PAGES = [
  {
    kicker: "9장", title: "이슬람, 아프리카, 아메리카", sub: "c. 600–1500 CE",
    body: `
      <p class="lede">서로마 제국이 조각나 있는 동안 다른 곳에서 위대한 문명이 일어났습니다. 서남아시아의 새 종교와 제국, 서아프리카의 무역 제국, 아메리카의 돌 도시입니다.</p>
      <p>${M.MUHAMMAD.hijra} CE에 무함마드라는 상인이 추종자들과 함께 메카를 떠나 메디나로 갔습니다. 약 한 세기 안에 에스파냐에서 인도까지의 땅이 이슬람의 지배 아래 들어왔고, 그가 가르친 종교인 <b>이슬람교</b>가 그 땅에 퍼졌습니다. 서아프리카에서는 <b>가나</b>와 <b>말리</b>의 왕들이 사하라를 가로질러 나른 금으로 부유해졌습니다. 아메리카에서는 <b>마야</b>, <b>아즈텍</b>, <b>잉카</b>가 아프리카, 아시아, 유럽과 전혀 접촉하지 않고 도시, 도로, 달력을 만들었습니다.</p>
      <p>그림은 세월이 흐르면서 이슬람 지배 아래 있던 땅을 ${red('red')}으로 보여 줍니다. ${M.MUHAMMAD.died}의 아라비아에서 시작해 ${M.SPREAD[2].y}에는 에스파냐와 중앙아시아에 이릅니다.</p>`,
    cam: { target: camAt('islam', 30, 28), az: 0, el: 62, dist: 84 }, lit: 'rule', look: { mali: 0 }, scene: 'islam',
    fig: "아라비아에서 퍼져 나가는 이슬람 지배",
  },
  {
    kicker: '9.1', title: "이슬람교의 등장", sub: "무함마드와 다섯 기둥",
    body: `
      <p class="lede">무함마드는 아라비아의 무역 도시 메카에서 약 ${M.MUHAMMAD.born}에 태어났습니다. 무슬림은 약 ${M.MUHAMMAD.first}부터 신이 천사 가브리엘을 통해 그에게 메시지를 보냈다고 믿습니다. 이 메시지는 나중에 이슬람의 경전인 <b>꾸란</b>으로 기록되었습니다.</p>
      <p>무함마드는 신이 오직 한 분(알라, 신을 뜻하는 아랍어)이라고 가르쳤습니다. 도시의 여러 신을 찾는 순례자들로 돈을 벌던 메카의 많은 지도자가 그에게 등을 돌렸습니다. ${M.MUHAMMAD.hijra}에 그와 추종자들은 메디나로 옮겨 갔습니다. 이 여정인 <b>헤지라</b>는 이슬람력의 1년을 이룹니다. ${M.MUHAMMAD.mecca}에 무함마드는 메카로 돌아왔고, ${M.MUHAMMAD.died}에 세상을 떠났을 때 아라비아 대부분이 무슬림이었습니다.</p>
      <p>이슬람은 아브라함, 모세, 예수를 비롯해 유대교와 그리스도교와 많은 예언자를 공유합니다. 그 실천은 <b>오주</b>로 요약됩니다.</p>
      <table class="data">
        ${M.PILLARS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: camAt('islam', 40, 23), az: 0, el: 64, dist: 26 }, lit: 'hijra', look: { mali: 0 }, scene: 'islam',
    fig: "메카에서 메디나로, 622",
  },
  {
    kicker: '9.2', title: "칼리프 제국", sub: "많은 민족으로 이루어진 제국",
    body: `
      <p class="lede">무함마드가 죽은 뒤, 그의 추종자들은 <b>칼리프</b>(“후계자”)라는 지도자를 뽑았습니다. 아랍 군대는 약해진 비잔티움 제국과 페르시아 제국에서 시리아, 이라크, 이집트, 페르시아를 빠르게 차지했습니다.</p>
      <ul class="rules">
        <li>누가 지도자가 되어야 하는지를 두고 의견이 갈려, 이슬람교도는 오늘날 이슬람교의 두 큰 갈래인 <b>수니파</b>와 <b>시아파</b>로 나뉘었습니다.</li>
        <li><b>우마이야</b> 칼리프들은 다마스쿠스에서 나라를 다스렸습니다. ${M.SPREAD[2].y}년에는 이들의 제국이 에스파냐에서 인더스강까지 이르렀습니다.</li>
        <li>${M.ABBASID.from}년에 <b>아바스</b> 왕조가 권력을 잡고, ${M.ABBASID.baghdad}년에 새 수도 <b>바그다드</b>를 세웠습니다. 지혜의 집 같은 곳에서 학자들은 그리스, 페르시아, 인도의 책을 번역하고 거기에 새로운 내용을 더했습니다.</li>
        <li>수학자 ${M.KHWARIZMI}는 <b>대수학</b>(algebra)이라는 말이 생겨난 책을 썼고, 이슬람 학자들은 우리가 아라비아 숫자라고 부르는 인도의 숫자를 널리 퍼뜨렸습니다.</li>
      </ul>
      <p>정복당한 사람들 대부분은 자신의 종교를 지킬 수 있었습니다. 기독교인과 유대인은 “성서의 백성”으로서 군대에 가는 대신 특별한 세금을 냈습니다. 시간이 지나면서 많은 사람이 이슬람교로 개종했고, 아랍어는 학문의 언어가 되었습니다.</p>`,
    cam: { target: camAt('islam', 30, 28), az: 0, el: 62, dist: 84 }, lit: 'wisdom', look: { mali: 0 }, scene: 'islam',
    fig: "에스파냐에서 인더스강까지",
  },
  {
    kicker: '9.3', title: "금과 소금", sub: "사하라 사막을 가로지르는 무역",
    body: `
      <p class="lede">사하라는 세계에서 가장 큰 더운 사막입니다. 낙타 대상은 이 사막을 건너 북아프리카와 서아프리카 사이에서 교역했습니다.</p>
      <p>서아프리카에는 ${red('gold')}이(가) 있었지만 소금은 거의 없었습니다. 사하라에는 ${blue('salt')}이(가) 있었고, 더운 남쪽 사람들은 건강을 지키고 음식이 상하지 않게 하려고 이것이 필요했습니다. 상인들은 가운데에서 만났고, 그림처럼 소금이 남쪽으로 가는 동안 금은 북쪽으로 갔습니다.</p>
      <p><b>가나</b> 왕국(오늘날의 나라가 아님)은 이 교역에 세금을 매겨 부유해졌습니다. 왕들은 금 교역을 통제했고 들어오는 소금 한 짐마다 세금을 거두었습니다. 아랍 저술가들은 이곳을 “황금의 땅”이라고 불렀습니다.</p>
      <p>상인들은 사상도 실어 날랐습니다. 무슬림 상인들이 서아프리카의 교역 도시에 이슬람을 가져왔고, 많은 통치자와 도시 사람이 무슬림이 되었습니다.</p>`,
    cam: { target: camAt('sahara', -2, 22), az: 0, el: 62, dist: 52 }, lit: 'caravan', look: { mali: 0 }, scene: 'sahara',
    fig: "금은 북쪽으로, 소금은 남쪽으로",
  },
  {
    kicker: '9.4', title: "말리 제국", sub: "순디아타와 만사 무사",
    body: `
      <p class="lede">가나가 쇠퇴하자 니제르강을 따라 새로운 제국이 일어났습니다. ${M.MALI.from}년경 <b>순디아타</b>라는 지도자가 <b>말리</b> 제국을 세웠습니다. 말리는 금광과 무역 도시를 차지하여 가나보다 더 커졌습니다.</p>
      <p>말리의 가장 유명한 통치자 <b>만사 무사</b>는 이슬람교도였습니다. ${M.MUSA.hajj}년에 그는 수천 명의 사람과, 금을 실은 낙타들을 이끌고 메카 순례를 떠났습니다. 카이로에서 금을 너무 많이 나누어 주는 바람에 그곳의 금값이 몇 해 동안 떨어졌습니다. 유럽의 지도 제작자들은 지도에 말리를 그려 넣기 시작했습니다.</p>
      <p>만사 무사는 학자와 건축가를 데리고 돌아왔습니다. <b>팀북투</b>에 큰 모스크를 짓게 했고, 이 모스크는 ${M.MUSA.mosque}년경 완공되었습니다. 팀북투는 손으로 쓴 책을 모아 둔 도서관이 있는 이슬람 학문의 중심지가 되었습니다.</p>
      <p>그림에서는 ${red('red')} 말리가 중심 지역에서 퍼져 나가고, 이어서 만사 무사가 메카로 길을 떠납니다.</p>`,
    cam: { target: camAt('sahara', 10, 21), az: 0, el: 62, dist: 70 }, lit: 'musa', look: { mali: 1 }, scene: 'mali',
    fig: "말리, 그리고 메카로 가는 길",
  },
  {
    kicker: '9.5', title: "마야", sub: "열대 우림의 도시 국가",
    body: `
      <p class="lede">마야 사람들은 오늘날의 멕시코 남부와 과테말라에 살았습니다. 마야 도시는 <b>고전기</b>, 곧 ${M.MAYA.from}년경부터 ${M.MAYA.classicEnd}년경(CE)까지 가장 번성했습니다.</p>
      <ul class="rules">
        <li>마야는 하나의 제국이었던 적이 없습니다. 티칼 같은 도시 국가마다 자기 왕이 있었고, 도시끼리 자주 싸웠습니다.</li>
        <li>마야 사람들은 꼭대기에 신전이 있는 돌 <b>피라미드</b>와 구기장, 궁전을 지었습니다.</li>
        <li>옥수수, 콩, 호박을 길렀고, 숲을 개간해 밭을 만들었으며, 돋운 밭과 계단식 밭도 만들었습니다.</li>
        <li>마야의 사제들은 하늘을 연구했습니다. 정확한 <b>달력</b>을 만들었고 <b>0</b>을 나타내는 기호를 썼습니다.</li>
        <li>돌 기념물에 새기고 책에 그린 <b>문자(글리프)</b>로 이루어진 완전한 문자 체계가 있었습니다.</li>
      </ul>
      <p>${M.MAYA.classicEnd}년경 이후 사람들은 남쪽의 큰 도시를 떠났는데, 가뭄과 전쟁, 부족한 농지 때문이었을 수 있습니다. 북쪽의 마야 도시는 계속 이어졌고, 오늘날에도 그 지역에는 수백만 명의 마야 사람들이 살고 있습니다.</p>`,
    cam: { target: camAt('am', -92, 17), az: 0, el: 62, dist: 34 }, lit: 'maya', look: { mali: 0 }, scene: 'am',
    fig: "마야",
  },
  {
    kicker: '9.6', title: "아스테카", sub: "호수 위의 도시",
    body: `
      <p class="lede">나중에 아스테카라고 불린 메시카 사람들은 가난한 떠돌이로 멕시코 계곡에 왔습니다. ${M.AZTEC.founded}년경 텍스코코 호수의 섬에 <b>테노치티틀란</b>을 세웠습니다.</p>
      <p>이들은 <b>치남파</b>를 만들어 땅을 늘렸습니다. 치남파는 호수 바닥의 진흙을 울타리와 나무로 붙잡아 만든 땅으로, 그림에서 볼 수 있습니다. 이 밭은 매우 기름져서 1년에 여러 번 수확할 수 있었습니다. 둑길이 섬과 호숫가를 이었습니다.</p>
      <p>${M.AZTEC.alliance}년에 메시카는 다른 두 도시와 삼중 동맹을 맺고 이웃을 정복하기 시작했습니다. 정복당한 사람들은 음식, 천, 깃털, 금, 신에게 바칠 제물로서의 포로를 <b>공물</b>로 보내야 했습니다. ${M.AZTEC.height}년에 테노치티틀란은 세계에서 가장 큰 도시 가운데 하나였습니다.</p>
      <p>바로 그해에 에르난 코르테스가 이끄는 에스파냐 사람들이 도착했습니다. 아스테카의 지배를 미워하던 민족들의 도움과 천연두 같은 질병 덕분에, 에스파냐 사람들은 ${M.AZTEC.fall}년에 테노치티틀란을 차지했습니다.</p>`,
    cam: { target: [ST.city, 0, 0.6], az: 0, el: 44, dist: 30 }, lit: 'chinampas', look: { mali: 0 }, scene: 'city',
    fig: "테노치티틀란과 치남파",
  },
  {
    kicker: '9.7', title: "잉카", sub: "안데스의 제국",
    body: `
      <p class="lede">잉카는 안데스산맥 높은 곳의 <b>쿠스코</b> 둘레에 있던 작은 왕국에서 시작했습니다. ${M.INCA.pachacuti}부터 통치자 <b>파차쿠티</b>와 그의 아들, 손자가 남아메리카 서쪽을 따라 약 4,000 km에 걸친 제국을 정복했습니다.</p>
      <ul class="rules">
        <li>모두 합쳐 약 ${M.INCA.roadKm.toLocaleString('en-US')} km에 이르는 ${red('roads')}의 망이 산과 사막을 가로질렀고, 줄다리와 창고, 소식을 전하는 릴레이 주자들이 있었습니다.</li>
        <li>잉카에는 문자가 없었습니다. 관리들은 <b>키푸</b>, 곧 대부분 숫자를 나타내는 매듭이 있는 끈에 기록을 남겼습니다.</li>
        <li>농부들은 가파른 산비탈에 <b>계단식 밭</b>을 깎아 감자와 옥수수를 길렀습니다.</li>
        <li>돈으로 내는 세금 대신 사람들은 나라에 <b>미타</b>라는 노동을 해야 했습니다. 길을 닦고, 나라의 땅을 일구고, 군대에서 복무하는 일입니다.</li>
      </ul>
      <p>${M.INCA.fall - 1}년에 프란시스코 피사로가 이끄는 에스파냐 사람들이 도착했을 때, 잉카는 왕위를 둘 다 주장하는 두 형제 사이에 내전이 벌어지고 있었습니다. ${M.INCA.fall}년까지 에스파냐 사람들은 잉카의 통치자를 붙잡아 죽이고 쿠스코를 차지했습니다.</p>`,
    cam: { target: camAt('am', -86, 0), az: 0, el: 62, dist: 82 }, lit: 'road', look: { mali: 0 }, scene: 'am',
    fig: "아메리카의 세 문명",
  },
];

export const PLATES = {
  islamland: { text: "서남아시아, 북아프리카, 남유럽. 최초의 칼리프 국가들이 다스린 곳입니다.", facts: () => [] },
  rule: { text: "표시된 해까지 이슬람교도가 다스린 땅입니다.", facts: s => { const e = M.islEvent(s.c); return [['year', `${Math.round(M.islYear(s.c))} CE`], ['latest', e ? e[1] : "무함마드가 첫 계시를 받기 전"]]; } },
  hijra: { text: "헤지라: 무함마드와 추종자들이 메카에서 메디나로 옮겨 갑니다. 이슬람 달력이 여기서 시작됩니다.", facts: () => [['year', `${M.MUHAMMAD.hijra} CE`]] },
  cities: { text: "이슬람교의 성지 메카와 메디나, 칼리프의 수도 다마스쿠스와 바그다드, 이슬람교도가 다스린 에스파냐의 코르도바입니다.", facts: () => [["바그다드 건설", `${M.ABBASID.baghdad} CE`]] },
  wisdom: { text: "바그다드의 책: 학자들은 그리스, 페르시아, 인도의 과학책을 번역하고 새로운 책을 썼습니다.", facts: () => [["아바스 왕조, 시작", `${M.ABBASID.from} CE`]] },
  saharaland: { text: "북아프리카와 서아프리카, 그 사이의 사하라 사막.", facts: () => [] },
  ghana: { text: "가나: 금과 소금 무역에 세금을 매겨 부유해진 제국.", facts: () => [['capital', "아마도 쿰비 살레"]] },
  mali: { text: "말리: 순디아타가 세웠고, 금광과 니제르강의 무역 도시를 다스렸습니다.", facts: s => [['year', `${Math.round(M.maliYear(s.c))} CE`]] },
  caravan: { text: "사하라를 가로지르는 대상의 길. 시질마사에서 타가자의 소금 광산을 지나 팀북투까지 이어집니다.", facts: () => [] },
  gold: { text: "서아프리카 광산의 금. 북아프리카로, 다시 유럽으로 실려 갑니다.", facts: () => [] },
  salt: { text: "타가자의 소금. 소금이 귀하고 꼭 필요한 남쪽으로 실려 갑니다.", facts: () => [] },
  places: { text: "대상 길의 양쪽 끝에 있는 도시들.", facts: () => [] },
  musa: { text: "만사 무사의 메카 순례, 카이로를 거쳐 갑니다.", facts: () => [['year', `${M.MUSA.hajj}`], ['reign', `약 ${M.MUSA.reign[0]}–${M.MUSA.reign[1]}년`]] },
  amland: { text: "메소아메리카와 남아메리카.", facts: () => [] },
  maya: { text: "마야의 도시 국가들.", facts: () => [["고전기", `${M.MAYA.from}–${M.MAYA.classicEnd}년경 CE`]] },
  aztec: { text: "테노치티틀란에서 다스린 아스테카 제국.", facts: () => [["삼국 동맹", `${M.AZTEC.alliance}`], ['fell', `${M.AZTEC.fall}`]] },
  inca: { text: "쿠스코에서 다스린 잉카 제국.", facts: () => [["정복 시작", `${M.INCA.pachacuti}`], ['fell', `${M.INCA.fall}`]] },
  road: { text: "안데스를 따라 난 잉카의 길. 훨씬 더 큰 도로망의 중심 줄기입니다.", facts: () => [["도로 전체", `약 ${M.INCA.roadKm.toLocaleString('en-US')} km`]] },
  amcities: { text: "세 곳의 수도: 티칼, 테노치티틀란, 쿠스코.", facts: s => { const e = ev(M.AM_EVENTS, M.amYear(s.c)); return [['year', `${Math.round(M.amYear(s.c))} CE`], ['latest', e ? e[1] : '']]; } },
  lake: { text: "텍스코코 호수, 테노치티틀란을 둘러싼 얕은 호수.", facts: () => [] },
  island: { text: "둑길로 호숫가와 이어진 테노치티틀란.", facts: () => [['founded', `about ${M.AZTEC.founded}`]] },
  templo: { text: "도시 한가운데의 대신전: 꼭대기에 사당이 둘 있는 피라미드.", facts: () => [] },
  chinampas: { text: "치남파: 호수 쪽으로 쌓아 낸 기름진 진흙 밭. 옥수수, 콩, 호박을 길렀습니다.", facts: s => [['now', M.cityStep(s.c)]] },
};

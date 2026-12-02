// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const MAP = { target: NP(-97, 38), az: 0, el: 58, dist: 78 };

export const PAGES = [
  {
    kicker: "7장", title: "서부 팽창과 개혁", sub: '1820–1860',
    body: `
      <p class="lede">1783년부터 1853년 사이에 미국은 대서양에서 태평양까지 커졌습니다.</p>
      <p>지도를 보세요. 새로 더해진 땅은 빨갛게 솟아올랐다가 나머지와 함께 파란색이 됩니다.</p>
      <table class="data"><tr><th>연도</th><th>땅</th><th>방법</th></tr>${M.ACQ.map(([, n, y, h]) => row(y, n, h)).join('')}</table>
      <p>이 성장에는 대가가 따랐습니다. 원주민 부족은 땅에서 쫓겨났고, 멕시코와 전쟁도 벌어졌습니다. 같은 때 미국 사람들은 운하, 공장, 철도를 세웠고, 개혁가들은 미국 사회 자체를 바꾸려고 애썼습니다.</p>`,
    cam: MAP, lit: 'louisiana', look: {}, scene: 'grow',
    fig: "커져 가는 미국, 1783–1853",
  },
  {
    kicker: '7.1', title: "잭슨과 인디언 강제 이주", sub: "눈물의 길",
    body: `
      <p class="lede">1828년에 뽑힌 앤드루 잭슨은 서부 출신의 첫 대통령으로, 평범한 백인 농민과 노동자에게는 영웅이었습니다. 남동부의 아메리카 원주민 부족에게는 재앙이었습니다.</p>
      <p>체로키, 크리크, 촉토, 치커소, 세미놀 부족은 정착민과 면화 농장주가 탐내는 땅을 가지고 있었습니다. 체로키족은 문자와 신문과 헌법이 있었고 법원에 호소했습니다. <b>우스터 대 조지아</b>(${M.REMOVAL.worcester}) 판결에서 대법원은 조지아의 법이 체로키 부족에게는 효력이 없다고 판결했습니다. 잭슨은 이 판결을 집행하지 않았습니다.</p>
      <p><b>인디언 이주법</b>(${M.REMOVAL.act})은 대통령이 서부의 땅을 부족들의 고향 땅과 바꿀 수 있게 했습니다. ${M.REMOVAL.trail}에 군인들은 체로키족 약 ${k(M.REMOVAL.removed)}명을 집에서 쫓아내 수용소로 보냈다가 서쪽의 <b>인디언 준주</b>, 지금의 오클라호마로 보냈습니다. 역사학자들은 약 ${k(M.REMOVAL.died)}명이 병, 추위, 굶주림으로 죽었다고 추정합니다. 체로키족은 이를 <b>눈물의 길</b>이라고 부릅니다.</p>`,
    cam: { target: NP(-89, 36), az: 0, el: 58, dist: 46 }, lit: 'trail', look: { trail: 1 }, scene: 'grow',
    fig: "눈물의 길, 1838–1839",
  },
  {
    kicker: '7.2', title: "명백한 운명", sub: "텍사스와 오리건",
    body: `
      <p class="lede">1845년에 신문 편집자 존 오설리번은 대륙 전체로 퍼지는 것이 미국의 “명백한 운명”이라고 썼습니다. 많은 미국 사람이 그렇게 믿었습니다.</p>
      <p><b>텍사스.</b> 미국 사람들은 멕시코령 텍사스에 정착했고, 많은 사람이 노예를 데려왔습니다. ${M.WAR.alamo}에 그들은 반란을 일으켰고, 알라모에서 진 뒤 샌재신토에서 독립을 얻었습니다. 텍사스 공화국은 1845년에 미국에 들어왔습니다.</p>
      <p><b>오리건.</b> 수천 가족이 북서부에서 농사를 지으려고 마차로 약 다섯 달이 걸리는 <b>오리건 길</b>을 걸었습니다. 영국과 미국은 오리건 지역을 함께 쓰다가 1846년에 북위 49도선에서 나누었습니다.</p>
      <p>믿는 사람들에게 명백한 운명은 민주주의를 퍼뜨리는 일이었습니다. 멕시코 사람들과 원주민 부족에게는 땅을 잃는 일이었습니다.</p>`,
    cam: MAP, lit: 'texas', look: { tx: 1, or: 1 }, scene: 'grow',
    fig: "텍사스(1845년)와 오리건(1846년)",
  },
  {
    kicker: '7.3', title: "멕시코와의 전쟁, 그리고 금", sub: `${M.WAR.from}–${M.WAR.ca}`,
    body: `
      <p class="lede">멕시코는 텍사스의 독립을 인정한 적이 없었고, 두 나라는 국경을 두고 의견이 달랐습니다.</p>
      <p>${M.WAR.from}에 리오그란데강을 따라 전투가 벌어진 뒤 미국은 전쟁을 선포했습니다. 미국 군대는 캘리포니아와 뉴멕시코를 차지하고 멕시코시티를 점령했습니다. 젊은 에이브러햄 링컨처럼 일부 미국 사람들은 이 전쟁이 땅을 빼앗기 위한 구실이라며 반대했습니다.</p>
      <p><b>과달루페 이달고 조약</b>(${M.WAR.treaty})에서 멕시코는 캘리포니아, 네바다, 유타와 다른 네 개 주의 일부로 이루어진 <b>멕시코 할양지</b>를 내놓았습니다. 미국은 $${M.WAR.paid}백만을 냈습니다. 텍사스까지 합치면 멕시코는 땅의 절반쯤을 잃었습니다. 1853년에 미국은 애리조나 남부와 뉴멕시코의 좁은 땅인 <b>개즈던 매입지</b>를 $${M.WAR.gadsden}백만에 샀습니다.</p>
      <p>조약이 맺어지기 며칠 전인 ${M.WAR.gold}에 캘리포니아의 서터스 밀에서 금이 발견되었습니다. 1849년의 <b>골드러시</b> 때는 전 세계에서 수만 명이 몰려왔습니다. 캘리포니아는 ${M.WAR.ca}에 주가 되었고, 나라를 갈라놓을 질문이 생겼습니다. 새 땅에서는 노예제를 허용할 것인가?</p>`,
    cam: MAP, lit: 'cession', look: { mc: 1 }, scene: 'grow',
    fig: "멕시코 할양지와 개즈던 매입지",
  },
  {
    kicker: '7.4', title: "운하, 공장, 철도", sub: "시장 경제",
    body: `
      <p class="lede">물건을 옮기고 만드는 새로운 방법이 미국 사람들이 살고 일하는 방식을 바꾸었습니다.</p>
      <p><b>이리 운하</b>는 ${M.ERIE.opened}에 문을 열었습니다. 뉴욕을 가로질러 허드슨강에서 이리호까지 ${M.ERIE.miles}마일이었고, 갑문 ${M.ERIE.locks}개로 약 ${M.ERIE.rise}피트를 올라갔으며, 갑문 하나에 약 ${M.perLock().toFixed(1)}피트였습니다. 오대호와 뉴욕시 사이의 운송비가 크게 떨어졌고, 뉴욕은 나라에서 가장 큰 항구가 되었습니다. 그림은 갑문이 어떻게 작동하는지 보여 줍니다. 배가 들어오고, 문이 닫히고, 갑문에 물이 차고, 배가 다음 높이로 올라갑니다.</p>
      <p><b>공장.</b> 매사추세츠의 로웰에서는 방직 공장이 농가 출신의 젊은 여성인 “공장 소녀”를 고용해 실 잣는 기계와 베 짜는 기계를 돌렸습니다. 북부에서는 임금을 받고 일하는 사람이 늘었습니다.</p>
      <p><b>철도</b>는 빠르게 퍼졌습니다. 1860년까지 미국에는 약 ${k(M.RAIL.miles1860)}마일의 선로가 있었고 대부분 북부에 있었습니다.</p>
      <p><b>이민자</b>들이 새 일자리를 채웠습니다. 많은 사람이 1840년대 말의 대기근을 피해 온 아일랜드 사람과 어려운 시절과 실패한 혁명을 피해 온 독일 사람이었습니다.</p>`,
    cam: { target: [ST.canal, 2.0, 0.5], az: 0, el: 16, dist: 50 }, lit: 'boat', look: {}, scene: 'canal',
    fig: "이리 운하의 갑문",
  },
  {
    kicker: '7.5', title: "개혁의 시대", sub: "노예제 폐지, 여성의 권리 등",
    body: `
      <p class="lede">종교 부흥 운동인 <b>제2차 대각성 운동</b>은 사람이 자신과 사회를 더 낫게 만들 수 있다고 가르쳤습니다. 많은 미국 사람이 잘못되었다고 본 것을 바로잡으러 나섰습니다.</p>
      <table class="data"><tr><th>개혁</th><th>지도자와 목표</th></tr>${M.REFORMS.map(([a, b]) => row(a, b)).join('')}</table>
      <p><b>노예제 폐지론자</b>들은 노예제를 끝내라고 요구했습니다. ${M.LIBERATOR}에 윌리엄 로이드 개리슨이 신문 <i>해방자</i>를 시작했습니다. 노예 상태에서 도망친 프레더릭 더글러스는 가장 강력한 연설가가 되었습니다. 해리엇 터브먼은 지하 철도를 통해 노예가 된 사람들을 자유로 이끌었습니다.</p>
      <p>노예제 폐지 운동을 한 여성들은 자신들에게도 권리가 없다는 것을 깨달았습니다. ${M.SENECA.dates}에 약 300명이 뉴욕의 <b>세니커폴스</b>에 모였습니다. 엘리자베스 케이디 스탠턴은 독립 선언서를 본뜬 <b>감정 선언문</b>을 썼습니다.</p>
      <blockquote>“${M.SENTIMENTS}.”</blockquote>
      <p>이 선언문은 투표권을 포함한 여성의 권리를 요구했습니다. ${M.SIGNERS}명이 서명했는데, 여성 ${M.SENECA.women}명과 남성 ${M.SENECA.men}명이었고, 그중에는 프레더릭 더글러스도 있었습니다.</p>`,
    cam: { target: [ST.seneca, 3.2, 0], az: 0, el: 8, dist: 44 }, lit: 'women', look: {}, scene: 'seneca',
    fig: "감정 선언문, 1848년",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const acq = ([key, name, year, how]) => [key, { text: `${name} (${year}): ${how}.`, facts: () => [['added', `${year}`]] }];
export const PLATES = {
  land: { text: "종이 부조로 만든 북아메리카, 오늘날의 주 경계로 그렸습니다.", facts: s => [['year', `${Math.floor(M.growYear(s.c))}`]] },
  ...Object.fromEntries(M.ACQ.map(acq)),
  territory: { text: "인디언 준주, 오늘날의 오클라호마: 쫓겨난 부족들이 보내진 곳.", facts: () => [] },
  trail: { text: "눈물의 길: 1838–1839년에 서쪽으로 강제 이주당한 체로키족.", facts: s => [['removed', `about ${k(M.REMOVAL.removed)}`], ['died', `about ${k(M.REMOVAL.died)}`], ['now', M.stepOfTrail(s.c)]] },
  canal: { text: "허드슨강에서 이리호까지 이어진 이리 운하.", facts: () => [['opened', M.ERIE.opened], ['length', `${M.ERIE.miles} miles`], ['locks', `${M.ERIE.locks}`], ['rise', `약 ${M.ERIE.rise}피트`]] },
  locks: { text: "갑문: 양 끝에 문이 있는 방. 물이 차면 배가 올라가고, 물이 빠지면 배가 내려갑니다.", facts: () => [["갑문 하나가 올리는 높이", `약 ${M.perLock().toFixed(1)}피트`]] },
  boat: { text: "예선로를 따라 걷는 노새나 말이 끄는 운하 배.", facts: s => [['lock', `${M.STEPS_DRAWN} 중 ${Math.min(M.STEPS_DRAWN, Math.floor(M.boatAt(s.c)) + 1)} 그려짐`]] },
  sentiments: { text: "주로 엘리자베스 케이디 스탠턴이 쓴 감정 선언문.", facts: () => [['signed', M.SENECA.dates]] },
  women: { text: "감정 선언문에 서명한 여성들.", facts: s => [["지금까지 서명한 사람", `${Math.min(M.signedN(s.c), M.SENECA.women)} of ${M.SENECA.women}`]] },
  men: { text: "따로 적힌 서명한 남성들, 그중에 프레더릭 더글러스도 있음.", facts: s => [["지금까지 서명한 사람", `${Math.max(0, M.signedN(s.c) - M.SENECA.women)} of ${M.SENECA.men}`]] },
};

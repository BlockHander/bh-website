// A growing nation, page by page: text on the left; for the figure the camera, the one lit thing and which scene's
// readout shows. Every date, number and place comes from model.js.
import * as M from './model.js';
import { mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const fmt = n => n.toLocaleString('en-US');
const cam = (which, lon = -96, lat = 37) => ({ target: at(which, lon, lat), az: 0, el: 56, dist: 70 });

export const PAGES = [
  {
    kicker: "8장", title: "성장하는 나라", sub: "서쪽으로 태평양까지, 그리고 먼 곳에서 온 사람들",
    body: `
      <p class="lede">1783년에 미국은 서쪽으로 미시시피강까지밖에 닿지 않았습니다. 1853년에는 태평양까지 뻗었습니다.</p>
      <p>그림은 땅을 하나씩 차례로 더합니다.</p>
      ${rows(['year', 'land', 'from'], M.ACQ.map(([y, n, f]) => [y, n, f]))}
      <p>이 땅의 많은 곳은 이미 원주민 부족들의 고향이었습니다. 나라가 커지면서 그들은 땅 대부분을 잃었습니다.</p>`,
    cam: cam('grow'), lit: 'land', look: { route: 0, lp: 0 }, scene: 'grow',
    fig: "커져 가는 미국, 1783–1853",
  },
  {
    kicker: "8.1 · 5학년", title: "루이지애나 매입", sub: "나라의 크기가 두 배가 되다",
    body: `
      <p class="lede">${M.LOUISIANA.year}년에 ${M.LOUISIANA.president} 대통령이 ${M.LOUISIANA.from}에게서 루이지애나 지역을 ${M.LOUISIANA.price}백만 달러에 샀습니다.</p>
      <p>이 땅은 미시시피강에서 로키산맥까지 뻗었습니다. 넓이는 약 ${fmt(M.LOUISIANA.mi2)}제곱마일로, 그전의 나라 전체(${fmt(M.LOUISIANA.before)})와 거의 비슷해서 미국은 크기가 약 두 배가 되었습니다.</p>
      <p>이 매입으로 나라는 뉴올리언스 항구를 얻었고, 농부들은 곡식을 미시시피강을 따라 바다로 실어 보낼 수 있었습니다.</p>`,
    cam: cam('grow'), lit: 'purchase', look: { route: 0, lp: 1 }, scene: 'grow',
    fig: "루이지애나 매입, 1803",
  },
  {
    kicker: "8.2 · 5학년", title: "루이스와 클라크", sub: "서부 탐험, 1804–1806",
    body: `
      <p class="lede">제퍼슨은 메리웨더 루이스와 윌리엄 클라크를 보내 새 땅을 탐험하고 태평양으로 가는 길을 찾게 했습니다.</p>
      <p>그들의 무리인 <b>탐험대</b>(Corps of Discovery)는 ${M.LC.left}에 세인트루이스 근처에서 출발했습니다. 미주리강을 거슬러 올라가 로키산맥을 넘었습니다.</p>
      <p>레미 쇼쇼니족 여성인 <b>사카가위아</b>가 함께 여행했습니다. 그는 쇼쇼니족과 말이 통하게 도와 주었고, 산을 넘을 말도 구하게 해 주었습니다.</p>
      <p>그들은 ${M.LC.pacific}에 태평양에 닿았고 ${M.LC.back}에 세인트루이스로 돌아왔습니다. 땅, 식물, 동물, 만난 부족들에 대한 지도와 기록을 가져왔습니다.</p>`,
    cam: cam('routes', -106, 43), lit: 'lewis', look: { route: 0, lp: 0 }, scene: 'routes',
    fig: "루이스와 클라크의 경로",
  },
  {
    kicker: "8.3 · 5학년", title: "서쪽으로 가는 길과 골드러시", sub: "포장마차와 포티나이너스",
    body: `
      <p class="lede">1840년대에 수천 가족이 <b>포장마차</b>에 짐을 싣고 <b>오리건 트레일</b>을 따라 서쪽으로 떠났습니다.</p>
      <p>이 길은 미주리주 인디펜던스에서 오리건까지 약 ${fmt(M.TRAIL.miles)}마일이었습니다. 여행에는 ${M.TRAIL.months}개월이 걸렸습니다. 사람들은 비옥한 농지를 찾아 왔습니다.</p>
      <p>${M.TRAIL.gold}에 캘리포니아의 서터스 밀에서 금이 발견되었습니다. ${M.TRAIL.rush}에는 너무 많은 사람이 몰려들어서 그들을 <b>포티나이너스</b>라고 불렀습니다. 캘리포니아는 빠르게 커져서 1850년에 주가 되었습니다.</p>`,
    cam: cam('routes', -106, 41.5), lit: 'oregon', look: { route: 1, lp: 0 }, scene: 'routes',
    fig: "오리건 트레일, 그리고 캘리포니아의 금",
  },
  {
    kicker: "8.4 · 5학년", title: "서쪽으로 쫓겨난 원주민 부족들", sub: "눈물의 길",
    body: `
      <p class="lede">정착민이 더 많은 땅을 원하자, 정부는 원주민 부족들을 그들의 땅에서 몰아냈습니다.</p>
      <p>앤드루 잭슨 대통령이 서명한 ${M.REMOVAL.act}년의 <b>인디언 이주법</b>(Indian Removal Act)으로, ${M.REMOVAL.nations.slice(0, -1).join(', ')}와(과) ${M.REMOVAL.nations.at(-1)} 부족은 남동부에서 지금의 오클라호마인 인디언 보호구역으로 강제로 옮겨졌습니다.</p>
      <p>${M.REMOVAL.march}년에 군인들이 체로키족을 겨울 내내 서쪽으로 걷게 했습니다. 체로키족 약 ${fmt(M.REMOVAL.died)}명이 죽었습니다. 이 여정을 <b>눈물의 길</b>(Trail of Tears)이라고 합니다.</p>
      <p>체로키 부족은 오클라호마에서 정부를 다시 세웠고, 지금도 그곳에 수도가 있습니다.</p>`,
    cam: cam('routes', -89, 36), lit: 'tears', look: { route: 2, lp: 0 }, scene: 'routes',
    fig: "눈물의 길, 1838–39",
  },
  {
    kicker: "8.5 · 5학년", title: "철도와 이민자", sub: "나라를 하나로 묶다",
    body: `
      <p class="lede">${M.RAIL.act}년에 의회는 나라를 가로지르는 철도를 놓으라고 두 회사에 돈을 주었습니다. 센트럴 퍼시픽은 새크라멘토에서 동쪽으로, 유니언 퍼시픽은 오마하에서 서쪽으로 놓았습니다.</p>
      <p>수천 명의 중국인 노동자가 가파른 시에라네바다산맥을 지나며 센트럴 퍼시픽 철도 대부분을 놓았습니다. 많은 아일랜드인 노동자는 유니언 퍼시픽 철도를 놓았습니다. 두 철도는 ${M.RAIL.met}에 ${M.RAIL.place}에서 만났습니다. 나라를 가로지르는 데 몇 달 걸리던 길이 이제 약 일주일이면 되었습니다.</p>
      <p>수백만 명의 <b>이민자</b>가 일자리와 자유를 찾아 미국에 왔습니다. ${M.ELLIS.open}년부터 ${M.ELLIS.close}년까지 그중 ${M.ELLIS.millions}백만 명이 넘는 사람이 뉴욕항의 <b>엘리스섬</b>에 처음 발을 디뎠습니다.</p>`,
    cam: cam('routes', -96, 40), lit: 'rail', look: { route: 3, lp: 0 }, scene: 'routes',
    fig: "대륙 횡단 철도와 엘리스섬",
  },
];

const c = s => s.c;
export const PLATES = {
  namap: { text: "미국이 서쪽으로 커지면서 변하는 북아메리카.", facts: () => [['from', '1783'], ['to', '1853']] },
  land: { text: "미국이 가진 땅. 가장 새로 얻은 땅은 빨간색으로 솟아 있습니다.", facts: s => { const a = M.acqAt(M.coverYear(c(s))); return a ? [['year', String(a[0])], ['latest', a[1]], ['from', a[2]]] : [['year', "1783년 이전"]]; } },
  purchase: { text: "루이지애나 매입: 미시시피강에서 로키산맥까지.", facts: () => [['year', String(M.LOUISIANA.year)], ['price', `$${M.LOUISIANA.price} million`], ['size', `약 ${fmt(M.LOUISIANA.mi2)}제곱마일`]] },
  routemap: { text: "오늘날의 미국과 그 위에 그린 1800년대의 길.", facts: () => [['routes', String(M.ROUTES.length)]] },
  lewis: { text: "탐험대: 미주리강을 거슬러 올라가 로키산맥을 넘고 컬럼비아강을 따라 태평양으로.", facts: () => [['left', M.LC.left], ["태평양에 닿음", M.LC.pacific], ['back', M.LC.back]] },
  oregon: { text: "포장마차 곁에서 걸어간 오리건 트레일.", facts: () => [['length', `약 ${fmt(M.TRAIL.miles)}마일`], ['time', `${M.TRAIL.months} months`], ["금 발견", M.TRAIL.gold]] },
  tears: { text: "눈물의 길: 고향에서 인디언 보호구역으로 쫓겨난 체로키족.", facts: () => [['when', M.REMOVAL.march], ['died', `about ${fmt(M.REMOVAL.died)}`]] },
  rail: { text: "서로를 향해 놓아 마침내 만난 두 철도.", facts: () => [['met', M.RAIL.met], ['where', M.RAIL.place], ["엘리스 섬", `${M.ELLIS.open}–${M.ELLIS.close}`]] },
};

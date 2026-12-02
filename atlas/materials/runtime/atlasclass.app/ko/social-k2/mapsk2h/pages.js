// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, name and step comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.4, dz = 0, az = 0, el = 40 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: "3장", title: "지도와 지구본", sub: "지도 범례, 방위, 땅과 물",
    body: `
      <p class="lede"><b>지구본</b>은 지구의 모형입니다. 지구처럼 둥글습니다.</p>
      <p>파란색은 물이고, 흰색은 땅입니다. 빨간 핀은 미국에 꽂혀 있습니다.</p>
      <p>지구의 대부분은 물로 덮여 있습니다. 100 중 약 ${M.WATER}만큼입니다.</p>`,
    cam: cam('open', 24, { dy: 0, el: 10 }), lit: 'here0', look: {}, scene: 'open',
    fig: "지구본으로 본 지구",
  },
  {
    kicker: '3.1', title: "위에서 본 그림", sub: "지도란 무엇인가",
    body: `
      <p class="lede"><b>지도</b>는 어떤 장소를 위에서 내려다본 그림입니다.</p>
      <p>새가 마을 위를 날아간다고 생각해 보세요. 새는 집 지붕, 나무, 길을 봅니다.</p>
      <p>마을이 납작해지는 것을 보세요. 이제 마을은 지도입니다. 내 방이나 우리 학교의 지도도 만들 수 있습니다.</p>`,
    cam: cam('above', 28, { el: 52 }), lit: 'school1', look: {}, scene: 'above',
    fig: "마을, 그리고 그 지도",
  },
  {
    kicker: '3.2', title: "지도 범례", sub: "기호의 뜻",
    body: `
      <p class="lede">지도는 <b>기호</b>를 씁니다. 기호는 실제 것을 나타내는 작은 모양입니다.</p>
      <p><b>범례</b>는 각 기호가 무슨 뜻인지 알려 줍니다.</p>
      <table class="data"><tr><th>기호</th><th>뜻</th></tr>${M.KEY2.map(([k, s]) => `<tr><td>${s}</td><td>${k}</td></tr>`).join('')}</table>
      <p>범례에서 기호를 찾으세요. 그다음 지도에서 그 기호를 찾으세요.</p>`,
    cam: cam('key', 28, { el: 72, dx: 0.5 }), lit: 'key2', look: {}, scene: 'key',
    fig: "지도와 범례",
  },
  {
    kicker: '3.3', title: "어느 쪽일까?", sub: "북, 남, 동, 서",
    body: `
      <p class="lede">기본 <b>방위</b>는 북, 남, 동, 서 네 가지입니다.</p>
      <p>대부분의 지도에서 북쪽은 위에 있습니다. 남쪽은 아래, 동쪽은 오른쪽, 서쪽은 왼쪽입니다.</p>
      <p><b>나침반 장미</b>는 방위를 보여 줍니다.</p>
      <p>공원에 가려면 북쪽으로 ${M.NORTH3}블록 걸으세요. 그다음 동쪽으로 ${M.EAST3}블록 걸으세요.</p>`,
    cam: cam('compass', 27, { el: 74, dx: 0.6 }), lit: 'walker3', look: {}, scene: 'compass',
    fig: "공원까지 걷기",
  },
  {
    kicker: '3.4', title: "땅과 물", sub: "지형과 물의 모양",
    body: `
      <p class="lede">지구에는 여러 종류의 땅과 물이 있습니다.</p>
      <ul class="rules">${M.FORMS4.map(([k, what]) => `<li><b>${k}</b>은(는) ${what}입니다.</li>`).join('')}</ul>`,
    cam: cam('land', 26, { el: 42 }), lit: 'pin4', look: {}, scene: 'land',
    fig: "땅과 물",
  },
  {
    kicker: '3.5', title: "대륙과 대양", sub: "가장 큰 땅과 가장 큰 물",
    body: `
      <p class="lede">가장 큰 땅덩어리를 <b>대륙</b>이라고 합니다. 대륙은 ${M.CONTINENTS.length}개 있습니다.</p>
      <p>${M.CONTINENTS.map(([n]) => n).join(', ')}.</p>
      <p>가장 큰 물을 <b>대양</b>이라고 합니다. 대양은 ${M.OCEANS.length}개 있습니다.</p>
      <p>${M.OCEANS.map(([n]) => n.replace(' Ocean', '')).join(', ')}.</p>
      <p>미국은 북아메리카 대륙에 있습니다.</p>`,
    cam: cam('world', 24, { dy: 0, el: 10 }), lit: 'world5', look: {}, scene: 'world',
    fig: "지구본이 돕니다",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  earth0: { text: "지구본은 지구를 작고 둥글게 만든 모형입니다.", facts: () => [['water', `100 중 약 ${M.WATER}`], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
  here0: { text: "북아메리카에 있는 미국.", facts: () => [['continent', "북아메리카"]] },
  town1: { text: "집, 나무, 길이 있는 마을.", facts: s => [["보이는 모습:", M.flat1(s.c) > 0.5 ? "지도" : "마을"]] },
  school1: { text: "위에서 보면 학교는 모양 하나일 뿐입니다.", facts: s => [['height', M.flat1(s.c) > 0.5 ? 'flat' : 'tall']] },
  map2: { text: "지도가 된 마을.", facts: () => [["보는 방향", 'above']] },
  school2: { text: "기호로 나타낸 학교.", facts: () => [['symbol', "빨간 네모"]] },
  key2: { text: "범례는 각 기호가 무슨 뜻인지 알려 줍니다.", facts: s => [[M.KEY2[M.key2(s.c)][1], M.KEY2[M.key2(s.c)][0]]] },
  grid3: { text: "거리가 만나서 블록이 됩니다.", facts: () => [["걸은 블록", `${M.NORTH3 + M.EAST3}`]] },
  home3: { text: "걷기는 집에서 시작합니다.", facts: () => [['start', 'home']] },
  park3: { text: "걷기는 공원에서 끝납니다.", facts: () => [['north', `${M.NORTH3} blocks`], ['east', `${M.EAST3} blocks`]] },
  compass3: { text: "지도의 위쪽이 북쪽입니다.", facts: () => [['up', 'north'], ['down', 'south'], ['right', 'east'], ['left', 'west']] },
  walker3: { text: "먼저 북쪽, 그다음 동쪽.", facts: s => [['now', M.dir3(s.c)]] },
  land4: { text: "산, 언덕, 평야, 섬.", facts: () => M.FORMS4.filter(([k]) => ['mountain', 'hill', 'plain', 'island'].includes(k)).map(([k, w]) => [k, w]) },
  water4: { text: "강, 호수, 바다예요.", facts: () => M.FORMS4.filter(([k]) => ['river', 'lake', 'ocean'].includes(k)).map(([k, w]) => [k, w]) },
  pin4: { text: "지금 이름이 불린 것.", facts: s => [[M.FORMS4[M.form4(s.c)][0], M.FORMS4[M.form4(s.c)][1]]] },
  world5: { text: "지구가 날마다 도는 것처럼 지구본이 돕니다.", facts: s => [["마주 보는 쪽", M.facing(s.c)], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/mapsk2h.mjs

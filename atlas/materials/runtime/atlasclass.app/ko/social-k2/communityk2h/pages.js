// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, helper and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 36 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "4장", title: "우리 동네", sub: "장소, 도우미, 이동하기",
    body: `
      <p class="lede"><b>동네</b>(지역 사회)는 사람들이 함께 살고, 일하고, 노는 곳입니다.</p>
      <p>집, 학교, 가게가 동네입니다. 무엇보다도 동네는 <b>사람들</b>입니다.</p>
      <p>이웃은 서로 돕습니다.</p>`,
    cam: cam('open', 29), lit: 'people0', look: {}, scene: 'open',
    fig: "우리 거리",
  },
  {
    kicker: '4.1', title: "동네의 장소들", sub: "사람들이 살고, 배우고, 일하고, 노는 곳",
    body: `
      <p class="lede">동네의 모든 장소에는 맡은 일이 있습니다.</p>
      <ul class="rules">${M.PLACES1.map(([k, what]) => `<li><b>${k}</b>은(는) ${what}입니다.</li>`).join('')}</ul>`,
    cam: cam('places', 29, { el: 42 }), lit: 'here1', look: {}, scene: 'places',
    fig: "마을의 장소들",
  },
  {
    kicker: '4.2', title: "동네 도우미", sub: "우리 모두를 돕는 일을 하는 사람들",
    body: `
      <p class="lede">많은 사람이 동네 전체를 돕는 일을 합니다.</p>
      <ul class="rules">${M.HELPERS2.map(([who, what]) => `<li><b>${who}</b>은(는) ${what}.</li>`).join('')}</ul>
      <p>여러분도 도울 수 있어요. 친절하게 대하고 규칙을 지키세요.</p>`,
    cam: cam('helpers', 29, { dz: 0.6 }), lit: 'truck2', look: {}, scene: 'helpers',
    fig: "소방차가 출동합니다",
  },
  {
    kicker: '4.3', title: "도시, 교외, 농촌", sub: "세 가지 종류의 동네",
    body: `
      <p class="lede">동네는 모두 똑같지 않습니다.</p>
      <ul class="rules">${M.KINDS3.map(([k, what]) => `<li><b>${cap(k)}:</b> ${what}.</li>`).join('')}</ul>
      <p>농촌의 농장들은 도시 사람들이 먹는 음식의 많은 부분을 길러 냅니다.</p>`,
    cam: cam('kinds', 37, { el: 30, dy: 0.9 }), lit: 'car3', look: {}, scene: 'kinds',
    fig: "도시에서 농촌까지",
  },
  {
    kicker: '4.4', title: "이동하기", sub: "사람과 물건이 이곳에서 저곳으로 움직입니다",
    body: `
      <p class="lede">사람들은 이곳에서 저곳으로 가야 합니다.</p>
      <p>걷기도 하고, 자전거를 타기도 하고, 자동차를 운전하기도 하고, 버스나 기차를 타기도 합니다.</p>
      <p>버스는 한 번에 많은 사람을 태웁니다. 버스 정류장에 섭니다. 여기서는 ${M.WAITING4.join(', then ')}명이 탑니다. 모두 ${M.RIDERS4}명이 탔습니다.</p>
      <p>트럭, 기차, 배, 비행기는 음식과 장난감 같은 <b>물건</b>도 나릅니다.</p>`,
    cam: cam('bus', 27, { el: 52 }), lit: 'bus4', look: {}, scene: 'bus',
    fig: "버스 노선",
  },
  {
    kicker: '4.5', title: "더 좋게 만들기", sub: "우리 동네를 위해 함께 일하기",
    body: `
      <p class="lede">사람들은 자기 동네를 더 좋은 곳으로 만들 수 있습니다.</p>
      <p>여기서는 이웃들이 공원을 청소합니다. 쓰레기 ${M.TRASH5}개를 줍습니다. 그러고 나서 새 나무 ${M.TREES5}그루를 심습니다.</p>
      <p>우리가 함께 일하면 큰일도 해냅니다.</p>`,
    cam: cam('park', 25, { el: 40 }), lit: 'trees5', look: {}, scene: 'park',
    fig: "공원 청소",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  street0: { text: "한 거리에 있는 집, 학교, 가게.", facts: () => [['places', '5']] },
  people0: { text: "여기에 살고 일하는 사람들.", facts: () => [['people', `${M.WALKERS0}`]] },
  town1: { text: "장소마다 맡은 일이 있습니다.", facts: () => [['places', `${M.PLACES1.length}`]] },
  here1: { text: "지금 이름이 불린 장소.", facts: s => [[M.PLACES1[M.place1(s.c)][0], M.PLACES1[M.place1(s.c)][1]]] },
  station2: { text: "소방차는 여기서 기다립니다.", facts: () => [['helpers', 'firefighters']] },
  house2: { text: "여기 누군가가 도움이 필요합니다.", facts: () => [['called', "소방서"]] },
  truck2: { text: "소방관들이 도우러 차를 몰고 갑니다.", facts: s => [['truck', M.where2(s.c)]] },
  crew2: { text: "소방관은 사람들을 안전하게 지킵니다.", facts: () => [['job', M.HELPERS2[0][1]]] },
  others2: { text: "동네의 다른 도우미들.", facts: () => M.HELPERS2.slice(1, 4).map(([w, j]) => [w, j]) },
  city3: { text: `도시: ${M.KINDS3[0][1]}.`, facts: () => [['kind', 'city']] },
  suburb3: { text: `교외: ${M.KINDS3[1][1]}.`, facts: () => [['kind', 'suburb']] },
  rural3: { text: `농촌: ${M.KINDS3[2][1]}.`, facts: () => [['kind', 'rural']] },
  car3: { text: "자동차가 도시에서 농촌으로 달립니다.", facts: s => [["지금 있는 곳", M.kind3(s.c)]] },
  route4: { text: "버스는 같은 길을 계속 돕니다.", facts: () => [['stops', `${M.STOPS4}`]] },
  stops4: { text: "사람들이 정류장에서 기다립니다.", facts: () => M.WAITING4.map((n, k) => [`stop ${k + 1}`, `${n} waiting`]) },
  bus4: { text: "버스 한 대가 많은 사람을 태웁니다.", facts: s => [['riders', `${M.aboard4(s.c)}`]] },
  park5: { text: "공원은 모두를 위한 곳입니다.", facts: () => [["함께 쓰는 사람들", "동네 사람들"]] },
  bin5: { text: "쓰레기는 쓰레기통에 넣습니다.", facts: s => [["묻은 것", `${M.picked5(s.c)} of ${M.TRASH5}`]] },
  trash5: { text: "풀밭 위의 쓰레기.", facts: s => [['left', `${M.TRASH5 - M.picked5(s.c)}`]] },
  helpers5: { text: "함께 일하는 이웃들.", facts: () => [['neighbors', '3']] },
  trees5: { text: "공원에 새로 심은 나무들.", facts: () => [['trees', `${M.TREES5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/communityk2h.mjs

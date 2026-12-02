// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const cap = s => s[0].toUpperCase() + s.slice(1);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "10장", title: "지구의 권역과 물", sub: "땅, 물, 공기, 생물이 함께 있어요",
    body: `
      <p class="lede">지구에는 <b>권</b>이라고 부르는 네 가지 큰 부분이 있어요. 땅, 물, 공기, 생물이에요.</p>
      <p>이들은 서로 떨어져 있지 않아요. 비는 공기에서 땅으로 내려요. 식물은 흙에서 자라며 물을 마셔요. 물고기는 바다에서 헤엄쳐요. 각 권은 늘 다른 권을 변화시켜요.</p>`,
    cam: { target: [ST.spheres, 1.2, 0], az: -10, el: 12, dist: 46 }, lit: 'hydro1', look: {}, scene: 'spheres',
    fig: "지구의 단면",
  },
  {
    kicker: "10.1 · 5학년", title: "지구의 네 가지 권", sub: "바위, 물, 공기, 생물",
    body: `
      <p class="lede">과학자들은 지구를 네 가지 권으로 나눠요.</p>
      ${rows(['sphere', "정의"], M.SPHERES.map(([n, d]) => [`<b>${cap(n)}</b>`, d]))}
      <p>구름은 작은 물방울로 이루어져 있어서 수권의 일부예요. 나무는 생물권의 일부예요. 나무가 자라는 흙은 지권의 일부예요.</p>`,
    cam: { target: [ST.spheres, 1.2, 0], az: 14, el: 14, dist: 44 }, lit: 'geo1', look: {}, scene: 'spheres',
    fig: "네 가지 권",
  },
  {
    kicker: "10.2 · 5학년", title: "여러 권이 함께 일해요", sub: "각 권이 다른 권을 변화시켜요",
    body: `
      <p class="lede">여러 권은 서로에게 영향을 줘요. 몇 가지 예를 볼까요.</p>
      <ul class="rules">${M.LINKS.map(([a, b, d]) => `<li><b>${cap(a)} · ${b}:</b> ${d}.</li>`).join('')}</ul>
      <p>그림에서는 비가 언덕을 따라 흘러내리면서 모래(빨간색)를 아래로 실어 날라 쌓아 놓아요. 나무의 뿌리는 틈으로 자라 들어가 바위를 천천히 둘로 쪼개요.</p>`,
    cam: { target: [ST.interact - 1, 2, 0], az: 8, el: 12, dist: 42 }, lit: 'sand2', look: {}, scene: 'interact',
    fig: "비, 모래, 뿌리",
  },
  {
    kicker: "10.3 · 5학년", title: "지구의 물이 있는 곳", sub: "거의 전부가 짜다",
    body: `
      <p class="lede">지구 물의 약 ${M.SALTY_PCT}%는 짠물이에요. 민물은 ${M.ALL[2][1]}%뿐이고, 그중 대부분은 얼어 있어요.</p>
      ${rows(["지구의 모든 물", 'share'], M.ALL.map(([n, p]) => [cap(n), `${p}%`]))}
      ${rows(["담수", 'share'], M.FRESH.map(([n, p]) => [cap(n), `${p}%`]))}
      <p>지구의 모든 물을 ${M.BOTTLE / 1000}리터짜리 병(${M.BOTTLE} mL)에 담았다고 상상해 보세요. 민물은 ${M.FRESH_ML} mL뿐이고, 그중 약 ${M.ICE_ML} mL는 얼음이에요. 호수, 강, 늪, 젖은 흙, 공기, 얼어붙은 땅을 모두 합친 물은 약 ${M.SURFACE_ML} mL로, 몇 방울이에요.</p>
      <p class="small">비율은 미국 지질조사국(USGS) 물 과학 학교 자료이며, Gleick(1996)을 따랐어요.</p>`,
    cam: { target: [ST.water, 0.4, 0], az: 0, el: 6, dist: 44 }, lit: 'fresh3', look: {}, scene: 'water',
    fig: "모든 물, 그리고 담수",
  },
  {
    kicker: "10.4 · 5학년", title: "지구의 자원 지키기", sub: "사람들과 마을이 할 수 있는 일",
    body: `
      <p class="lede">사람들은 날마다 땅, 물, 공기를 써요. 지역 사회는 과학을 이용해 이것들을 지켜요.</p>
      <ul class="rules">${M.ACTIONS.map(([a, d]) => `<li><b>${cap(a)}:</b> ${d}.</li>`).join('')}</ul>
      <p>작은 변화도 모이면 커져요. 샤워할 때 1분에 물을 ${M.SHOWER.perMin}리터 쓴다고 해 봐요(지어낸 수). ${M.SHOWER.long}분 샤워는 ${M.LONG_L}리터를 써요. ${M.SHOWER.short}분 샤워는 ${M.SHORT_L}리터를 써서 ${M.SAVED_L}리터를 아껴요. 일주일 동안 날마다 하면 ${M.SAVED_WEEK}리터예요.</p>`,
    cam: { target: [ST.protect + 1, 2, 0], az: -10, el: 12, dist: 38 }, lit: 'short4', look: {}, scene: 'protect',
    fig: "두 샤워에 쓰는 물",
  },
];

export const PLATES = {
  geo1: { text: "지권: 바위, 흙, 모래, 그리고 지구의 뜨거운 중심까지예요.", facts: () => [] },
  hydro1: { text: "수권: 바다와 모든 강, 호수, 구름, 빙하, 지하수 한 방울까지예요.", facts: () => [['salty', `${M.SALTY_PCT}%`], ['fresh', `${M.ALL[2][1]}%`]] },
  atmo1: { text: "대기권: 지구를 둘러싼 공기로, 날씨와 구름이 생기는 곳이에요.", facts: () => [] },
  bio1: { text: "생물권: 나무와 사람부터 바닷속 물고기까지 모든 생물이에요.", facts: () => [] },
  hill2: { text: "비가 올 때마다 조금씩 깎이는 바위와 흙의 언덕이에요.", facts: () => [] },
  rain2: { text: "공기에서 내린 비가 시냇물이 되어 언덕 아래로 흘러요. 물이 땅의 모양을 바꿔요.", facts: s => [['raining', M.raining(s.c) > 0.3 ? 'yes' : 'no']] },
  sand2: { text: "물이 실어 나른 모래예요. 물이 느려지는 곳에 내려놓아 쌓여요.", facts: () => [] },
  rock2: { text: "자라는 뿌리에 쪼개진 바위예요. 생물도 땅을 바꿔요.", facts: s => [['split', `${Math.round(M.crack(s.c) * 100)}% 도달`]] },
  tree2: { text: "뿌리가 바위의 틈으로 자라 들어가는 나무예요.", facts: () => [] },
  ocean3: { text: "바다: 짜서 마실 수 없는 물이에요.", facts: () => [['share', `${M.ALL[0][1]}%`]] },
  salty3: { text: "짠 지하수와 소금 호수예요.", facts: () => [['share', `${M.ALL[1][1]}%`]] },
  fresh3: { text: "지구의 모든 담수: 전체의 아주 얇은 조각.", facts: () => [['share', `${M.ALL[2][1]}%`], ["1 L 병에 담으면", `${M.FRESH_ML} mL`]] },
  ice3: { text: "빙모와 빙하: 민물이지만 얼어 있어요.", facts: () => [["민물의 비율", `${M.FRESH[0][1]}%`], ["병 속에서", `약 ${M.ICE_ML} mL`]] },
  ground3: { text: "땅속의 민물 지하수예요. 우물이 여기까지 닿아요.", facts: () => [["민물의 비율", `${M.FRESH[1][1]}%`]] },
  surface3: { text: "호수, 강, 늪, 젖은 흙, 공기, 얼어붙은 땅: 얼음도 지하수도 아닌 민물이에요.", facts: () => [["민물의 비율", `${M.FRESH[2][1]}%`], ["병 속에서", `약 ${M.SURFACE_ML} mL`]] },
  zoom3: { text: 'The right column is the fresh-water sliver, stretched to full height.', facts: () => [] },
  floor4: { text: "가족이 물을 얼마나 쓸지 정하는 집이에요.", facts: () => [] },
  long4: { text: `${M.SHOWER.long}분 샤워(지어낸 수)예요.`, facts: () => [["쓴 물", `${M.LONG_L} L`]] },
  short4: { text: `${M.SHOWER.short}분 샤워: 같은 샤워를 절반 길이로 해요.`, facts: () => [["쓴 물", `${M.SHORT_L} L`]] },
  saved4: { text: "더 짧은 샤워로 아낀 물이에요.", facts: () => [["샤워 한 번에", `${M.SAVED_L} L`], ["일주일 동안", `${M.SAVED_WEEK} L`]] },
  more4: { text: "재활용하고 공원을 지키는 것도 도움이 돼요. 쓰레기가 줄고, 식물과 동물이 살 곳이 생겨요.", facts: () => [] },
};

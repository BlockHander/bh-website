// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every age, day and event comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [G, P, C] = M.FAMILY0;

export const PAGES = [
  {
    kicker: "2장", title: "예전과 지금의 가족", sub: "과거, 현재, 연표",
    body: `
      <p class="lede">모든 가족에게는 이야기가 있습니다. 어떤 이야기는 아주 오래전에 있었던 일입니다.</p>
      <p>한 가족을 만나 봅시다. ${G[0]}은(는) ${G[1]}살입니다. ${P[0]}은(는) ${P[1]}살입니다. ${C[0]}? 나는 ${C[1]}살입니다.</p>
      <p>${G[0]}은(는) 엄마가 태어나기 훨씬 전에 어린이였습니다. 할머니는 그때의 삶이 어땠는지 기억합니다.</p>`,
    cam: cam('open', 23, { dy: 0.9 }), lit: 'me0', look: {}, scene: 'open',
    fig: "세 사람, 한 가족",
  },
  {
    kicker: '2.1', title: "세대", sub: "조부모, 부모, 자녀",
    body: `
      <p class="lede"><b>세대</b>는 한 가족 안에서 비슷한 때에 태어난 모든 사람입니다.</p>
      <ul class="rules">${M.GEN1.map(([g]) => `<li>${g}</li>`).join('')}</ul>
      <p>가장 나이 많은 세대가 먼저 왔습니다. 조부모는 우리 부모님의 부모님입니다. 나는 지금까지는 가장 마지막입니다.</p>
      <p>가족은 모두 다릅니다. 큰 가족도 있고 작은 가족도 있습니다. 조부모와 함께 사는 가족도 있고, 그렇지 않은 가족도 있습니다.</p>`,
    cam: cam('tree', 32, { dy: 0.9 }), lit: 'gen1c', look: {}, scene: 'tree',
    fig: "가계도",
  },
  {
    kicker: '2.2', title: "과거, 현재, 미래", sub: "어제, 오늘, 내일",
    body: `
      <p class="lede">시간은 한 방향으로 갑니다. 과거에서 지금으로, 그리고 미래로.</p>
      <ul class="rules">
        <li><b>과거</b>는 이미 일어난 일입니다. 어제는 과거입니다.</li>
        <li><b>현재</b>는 지금입니다. 오늘은 현재입니다.</li>
        <li><b>미래</b>는 아직 일어나지 않은 일입니다. 내일은 미래입니다.</li>
      </ul>
      <p>일주일은 ${M.DAYS2.length}일입니다. 오늘이 움직이는 것을 보세요. 오늘 뒤에 있는 날들은 과거가 됩니다.</p>`,
    cam: cam('week', 31, { dy: 0.4 }), lit: 'today2', look: {}, scene: 'week',
    fig: "일주일, 하루씩",
  },
  {
    kicker: '2.3', title: "나의 연표", sub: "일어난 순서대로 놓은 일들",
    body: `
      <p class="lede"><b>연표</b>는 일들을 처음부터 마지막까지 순서대로 놓은 것입니다.</p>
      <p>한 어린이의 연표입니다. 태어났을 때부터 ${M.AGE3}살까지입니다.</p>
      <ul class="rules">${M.EVENTS3.map(([a, t]) => `<li><b>${a === 0 ? "태어났을 때" : `${a}살`}:</b> ${t}.</li>`).join('')}</ul>
      <p>왼쪽에 있는 일이 먼저 일어났습니다.</p>`,
    cam: cam('line', 31, { dy: 0 }), lit: 'now3', look: {}, scene: 'line',
    fig: `태어났을 때부터 ${M.AGE3}살까지`,
  },
  {
    kicker: '2.4', title: "그때와 지금", sub: "일상생활이 어떻게 바뀌었나",
    body: `
      <p class="lede">옛날 사람들도 우리와 같은 것이 필요했습니다. 다만 다른 방법으로 했습니다.</p>
      <table class="data"><tr><th>필요한 것</th><th>옛날</th><th>오늘날</th></tr>${M.PAIRS4.map(([w, t, n]) => `<tr><td>${w}</td><td>${t}</td><td>${n}</td></tr>`).join('')}</table>
      <p>어떤 것은 변하고, 어떤 것은 그대로입니다. 가족은 지금도 함께 밥을 먹고 이야기를 나눕니다.</p>`,
    cam: cam('then', 30, { dy: 0.6 }), lit: 'link4', look: {}, scene: 'then',
    fig: "옛날과 오늘",
  },
  {
    kicker: '2.5', title: "과거의 단서", sub: "아주 오래전을 알아내는 방법",
    body: `
      <p class="lede">우리는 <b>단서</b>로 과거를 배웁니다.</p>
      <ul class="rules">${M.CLUES5.map(([k, what]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}</b> ${what}.</li>`).join('')}</ul>
      <p>잘 살펴보세요. 이렇게 물어보세요. 누가 만들었을까? 언제? 나에게 무엇을 알려 줄까?</p>`,
    cam: cam('clues', 23, { dy: 0.5, el: 14 }), lit: 'glass5', look: {}, scene: 'clues',
    fig: "네 가지 단서",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  grandma0: { text: "이 가족에서 가장 나이 많은 사람.", facts: () => [['age', `${G[1]}`]] },
  mom0: { text: "할머니의 딸, 그리고 우리 엄마.", facts: () => [['age', `${P[1]}`]] },
  me0: { text: "가장 어린 사람: 나.", facts: () => [['age', `${C[1]}`]] },
  gen1a: { text: "가장 나이 많은 세대.", facts: () => [['people', `${M.GEN1[0][1]}`]] },
  gen1b: { text: "우리 부모님 세대.", facts: () => [['people', `${M.GEN1[1][1]}`]] },
  gen1c: { text: "가장 어린 세대: 나와 내 형제.", facts: () => [['people', `${M.GEN1[2][1]}`]] },
  links1: { text: "선 하나는 부모와 자녀를 이어 줍니다.", facts: s => [["표시된 세대", `${M.gen1(s.c)}`]] },
  week2: { text: "일주일은 7일입니다.", facts: s => [['past', `${M.day2(s.c)} days`], ['future', `${M.DAYS2.length - 1 - M.day2(s.c)} days`]] },
  today2: { text: "오늘은 현재입니다.", facts: s => [['today', M.DAYS2[M.day2(s.c)]]] },
  line3: { text: "한 어린이의 삶을 순서대로.", facts: () => [['from', 'birth'], ['to', `age ${M.AGE3}`]] },
  events3: { text: "점 하나하나는 있었던 일입니다.", facts: s => [['shown', `${M.seen3(s.c)} of ${M.EVENTS3.length}`]] },
  now3: { text: "표시는 지금까지의 나이를 보여 줍니다.", facts: s => [['age', `${Math.floor(M.age3(s.c))}`]] },
  then4: { text: "옛날.", facts: () => M.PAIRS4.map(([w, t]) => [w, t]) },
  now4: { text: "오늘날.", facts: () => M.PAIRS4.map(([w, , n]) => [w, n]) },
  link4: { text: "같은 필요, 옛날과 오늘.", facts: s => [['need', M.PAIRS4[M.pair4(s.c)][0]]] },
  table5: { text: "단서는 아주 오래전을 알아내도록 도와줍니다.", facts: () => [['clues', `${M.CLUES5.length}`]] },
  clues5: { text: "단서마다 이야기의 다른 부분을 알려 줍니다.", facts: () => M.CLUES5.map(([k]) => [k, "단서"]) },
  glass5: { text: "단서를 하나하나 잘 살펴보세요.", facts: s => [["보고 있는 것", M.CLUES5[M.clue5(s.c)][0]]] },
};
export const PRACTICE = {};   // the paid questions are in problems/familyk2h.mjs

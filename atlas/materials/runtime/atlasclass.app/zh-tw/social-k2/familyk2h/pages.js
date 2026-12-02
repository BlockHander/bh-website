// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every age, day and event comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [G, P, C] = M.FAMILY0;

export const PAGES = [
  {
    kicker: "第2章", title: "過去與現在的家庭", sub: "過去、現在和時間軸",
    body: `
      <p class="lede">每個家庭都有一個故事。有些事發生在很久以前。</p>
      <p>來認識一個家庭。${G[0]}是${G[1]}。${P[0]}是${P[1]}。${C[0]}呢？我是${C[1]}。</p>
      <p>${G[0]}小時候，媽媽還沒出生。她記得那時候的生活是什麼樣子。</p>`,
    cam: cam('open', 23, { dy: 0.9 }), lit: 'me0', look: {}, scene: 'open',
    fig: "三個人，一個家庭",
  },
  {
    kicker: '2.1', title: "世代", sub: "祖父母、父母、孩子",
    body: `
      <p class="lede"><b>世代</b>是一個家庭裡大約同一時間出生的所有人。</p>
      <ul class="rules">${M.GEN1.map(([g]) => `<li>${g}</li>`).join('')}</ul>
      <p>最年長的世代最先出現。我的祖父母是我爸媽的爸媽。到目前為止，我是最後一個。</p>
      <p>每個家庭都不一樣。有些很大。有些很小。有些和祖父母住在一起，有些沒有。</p>`,
    cam: cam('tree', 32, { dy: 0.9 }), lit: 'gen1c', look: {}, scene: 'tree',
    fig: "一棵家族樹",
  },
  {
    kicker: '2.2', title: "過去、現在、未來", sub: "昨天、今天、明天",
    body: `
      <p class="lede">時間只往一個方向走：從過去，到現在，再到未來。</p>
      <ul class="rules">
        <li><b>過去</b>已經發生了。昨天是過去。</li>
        <li><b>現在</b>就是此刻。今天是現在。</li>
        <li><b>未來</b>還沒有發生。明天是未來。</li>
      </ul>
      <p>一星期有 ${M.DAYS2.length} 天。看看今天怎麼移動。它後面的日子就變成過去。</p>`,
    cam: cam('week', 31, { dy: 0.4 }), lit: 'today2', look: {}, scene: 'week',
    fig: "一星期，一次一天",
  },
  {
    kicker: '2.3', title: "我的時間軸", sub: "依事情發生的順序排好",
    body: `
      <p class="lede"><b>時間軸</b>把事情依順序排好，從最先到最後。</p>
      <p>這是一個孩子的時間軸，從出生到 ${M.AGE3} 歲：</p>
      <ul class="rules">${M.EVENTS3.map(([a, t]) => `<li><b>${a === 0 ? "出生時" : `${a} 歲`}:</b> ${t}.</li>`).join('')}</ul>
      <p>左邊的事情最先發生。</p>`,
    cam: cam('line', 31, { dy: 0 }), lit: 'now3', look: {}, scene: 'line',
    fig: `出生到 ${M.AGE3} 歲`,
  },
  {
    kicker: '2.4', title: "過去與現在", sub: "日常生活有什麼改變",
    body: `
      <p class="lede">很久以前，人們需要的東西和我們一樣。他們用不同的方法做到。</p>
      <table class="data"><tr><th>要有</th><th>很久以前</th><th>今天</th></tr>${M.PAIRS4.map(([w, t, n]) => `<tr><td>${w}</td><td>${t}</td><td>${n}</td></tr>`).join('')}</table>
      <p>有些事會改變。有些事不變：家人還是一起吃飯，一起說故事。</p>`,
    cam: cam('then', 30, { dy: 0.6 }), lit: 'link4', look: {}, scene: 'then',
    fig: "很久以前和今天",
  },
  {
    kicker: '2.5', title: "來自過去的線索", sub: "我們怎麼知道很久以前的事",
    body: `
      <p class="lede">我們從<b>線索</b>認識過去。</p>
      <ul class="rules">${M.CLUES5.map(([k, what]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}</b> ${what}.</li>`).join('')}</ul>
      <p>仔細看。問問看：是誰做的？什麼時候？它告訴我什麼？</p>`,
    cam: cam('clues', 23, { dy: 0.5, el: 14 }), lit: 'glass5', look: {}, scene: 'clues',
    fig: "四種線索",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  grandma0: { text: "這個家庭裡最年長的人。", facts: () => [['age', `${G[1]}`]] },
  mom0: { text: "奶奶的女兒，也是我的媽媽。", facts: () => [['age', `${P[1]}`]] },
  me0: { text: "最年幼的：我。", facts: () => [['age', `${C[1]}`]] },
  gen1a: { text: "最年長的世代。", facts: () => [['people', `${M.GEN1[0][1]}`]] },
  gen1b: { text: "我爸媽的世代。", facts: () => [['people', `${M.GEN1[1][1]}`]] },
  gen1c: { text: "最年幼的世代：我和我的弟弟。", facts: () => [['people', `${M.GEN1[2][1]}`]] },
  links1: { text: "每一條線把一位父母和一個孩子連起來。", facts: s => [["顯示的世代", `${M.gen1(s.c)}`]] },
  week2: { text: "一星期有 7 天。", facts: s => [['past', `${M.day2(s.c)} days`], ['future', `${M.DAYS2.length - 1 - M.day2(s.c)} days`]] },
  today2: { text: "今天是現在。", facts: s => [['today', M.DAYS2[M.day2(s.c)]]] },
  line3: { text: "一個孩子的一生，依順序排好。", facts: () => [['from', 'birth'], ['to', `age ${M.AGE3}`]] },
  events3: { text: "每個圓點是發生過的一件事。", facts: s => [['shown', `${M.seen3(s.c)} of ${M.EVENTS3.length}`]] },
  now3: { text: "標記顯示到目前為止的年齡。", facts: s => [['age', `${Math.floor(M.age3(s.c))}`]] },
  then4: { text: "很久以前。", facts: () => M.PAIRS4.map(([w, t]) => [w, t]) },
  now4: { text: "今天。", facts: () => M.PAIRS4.map(([w, , n]) => [w, n]) },
  link4: { text: "同樣的需要，過去和現在。", facts: s => [['need', M.PAIRS4[M.pair4(s.c)][0]]] },
  table5: { text: "線索幫助我們認識很久以前的事。", facts: () => [['clues', `${M.CLUES5.length}`]] },
  clues5: { text: "每條線索說出故事的不同部分。", facts: () => M.CLUES5.map(([k]) => [k, "一條線索"]) },
  glass5: { text: "仔細看每一條線索。", facts: s => [["觀察的是", M.CLUES5[M.clue5(s.c)][0]]] },
};
export const PRACTICE = {};   // the paid questions are in problems/familyk2h.mjs

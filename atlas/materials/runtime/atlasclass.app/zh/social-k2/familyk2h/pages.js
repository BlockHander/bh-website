// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every age, day and event comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [G, P, C] = M.FAMILY0;

export const PAGES = [
  {
    kicker: "第 2 章", title: "过去和现在的家庭", sub: "过去、现在和时间线",
    body: `
      <p class="lede">每个家庭都有一个故事。其中一些发生在很久以前。</p>
      <p>来认识一个家庭。${G[0]}的年龄是 ${G[1]}。${P[0]}的年龄是 ${P[1]}。${C[0]}呢？我的年龄是 ${C[1]}。</p>
      <p>${G[0]}小时候，妈妈还没出生呢。她记得那时的生活是什么样的。</p>`,
    cam: cam('open', 23, { dy: 0.9 }), lit: 'me0', look: {}, scene: 'open',
    fig: "3 个人，一个家庭",
  },
  {
    kicker: '2.1', title: "世代", sub: "祖父母、父母、孩子",
    body: `
      <p class="lede"><b>一代</b>是指一个家庭里出生在差不多同一时期的所有人。</p>
      <ul class="rules">${M.GEN1.map(([g]) => `<li>${g}</li>`).join('')}</ul>
      <p>最年长的一代最先出生。我的祖父母是我父母的父母。到目前为止，我是最后一代。</p>
      <p>每个家庭都不一样。有的大，有的小。有的和祖父母住在一起，有的不是。</p>`,
    cam: cam('tree', 32, { dy: 0.9 }), lit: 'gen1c', look: {}, scene: 'tree',
    fig: "一棵家谱树",
  },
  {
    kicker: '2.2', title: "过去、现在、未来", sub: "昨天、今天、明天",
    body: `
      <p class="lede">时间只朝一个方向走：从过去，到现在，再到未来。</p>
      <ul class="rules">
        <li><b>过去</b>已经发生了。昨天属于过去。</li>
        <li><b>现在</b>就是此刻。今天是现在。</li>
        <li><b>未来</b>还没有发生。明天属于未来。</li>
      </ul>
      <p>一周有 ${M.DAYS2.length} 天。看今天往前移动。它身后的日子变成了过去。</p>`,
    cam: cam('week', 31, { dy: 0.4 }), lit: 'today2', look: {}, scene: 'week',
    fig: "一周，一次一天",
  },
  {
    kicker: '2.3', title: "我的时间线", sub: "事情按发生的先后顺序排好",
    body: `
      <p class="lede"><b>时间线</b>把事情按顺序排好，从最先到最后。</p>
      <p>这是一个孩子的时间线，从出生到 ${M.AGE3} 岁：</p>
      <ul class="rules">${M.EVENTS3.map(([a, t]) => `<li><b>${a === 0 ? "出生时" : `${a} 岁`}:</b> ${t}.</li>`).join('')}</ul>
      <p>左边的事情发生得最早。</p>`,
    cam: cam('line', 31, { dy: 0 }), lit: 'now3', look: {}, scene: 'line',
    fig: `从出生到 ${M.AGE3} 岁`,
  },
  {
    kicker: '2.4', title: "当年与现在", sub: "日常生活是怎样变化的",
    body: `
      <p class="lede">很久以前，人们需要的东西和我们一样。他们用别的办法来做到。</p>
      <table class="data"><tr><th>需要有的</th><th>很久以前</th><th>今天</th></tr>${M.PAIRS4.map(([w, t, n]) => `<tr><td>${w}</td><td>${t}</td><td>${n}</td></tr>`).join('')}</table>
      <p>有些事会变。有些事不变：一家人还是一起吃饭、讲故事。</p>`,
    cam: cam('then', 30, { dy: 0.6 }), lit: 'link4', look: {}, scene: 'then',
    fig: "很久以前和今天",
  },
  {
    kicker: '2.5', title: "来自过去的线索", sub: "我们怎样了解很久以前",
    body: `
      <p class="lede">我们从<b>线索</b>里了解过去。</p>
      <ul class="rules">${M.CLUES5.map(([k, what]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}</b> ${what}.</li>`).join('')}</ul>
      <p>仔细看。问一问：是谁做的？什么时候做的？它告诉我什么？</p>`,
    cam: cam('clues', 23, { dy: 0.5, el: 14 }), lit: 'glass5', look: {}, scene: 'clues',
    fig: "4 种线索",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  grandma0: { text: "这个家里年纪最大的人。", facts: () => [['age', `${G[1]}`]] },
  mom0: { text: "奶奶的女儿，也是我的妈妈。", facts: () => [['age', `${P[1]}`]] },
  me0: { text: "年纪最小的：我。", facts: () => [['age', `${C[1]}`]] },
  gen1a: { text: "最年长的一代。", facts: () => [['people', `${M.GEN1[0][1]}`]] },
  gen1b: { text: "我父母这一代。", facts: () => [['people', `${M.GEN1[1][1]}`]] },
  gen1c: { text: "最年轻的一代：我和我的弟弟。", facts: () => [['people', `${M.GEN1[2][1]}`]] },
  links1: { text: "每条线把一位家长和一个孩子连起来。", facts: s => [["已显示的几代人", `${M.gen1(s.c)}`]] },
  week2: { text: "一周有 7 天。", facts: s => [['past', `${M.day2(s.c)} days`], ['future', `${M.DAYS2.length - 1 - M.day2(s.c)} days`]] },
  today2: { text: "今天是现在。", facts: s => [['today', M.DAYS2[M.day2(s.c)]]] },
  line3: { text: "一个孩子的生活，按顺序排好。", facts: () => [['from', 'birth'], ['to', `age ${M.AGE3}`]] },
  events3: { text: "每个圆点是发生过的一件事。", facts: s => [['shown', `${M.seen3(s.c)} of ${M.EVENTS3.length}`]] },
  now3: { text: "标记显示到现在为止的年龄。", facts: s => [['age', `${Math.floor(M.age3(s.c))}`]] },
  then4: { text: "很久以前。", facts: () => M.PAIRS4.map(([w, t]) => [w, t]) },
  now4: { text: "今天。", facts: () => M.PAIRS4.map(([w, , n]) => [w, n]) },
  link4: { text: "同样的需要，过去和现在。", facts: s => [['need', M.PAIRS4[M.pair4(s.c)][0]]] },
  table5: { text: "线索帮助我们了解很久以前。", facts: () => [['clues', `${M.CLUES5.length}`]] },
  clues5: { text: "每条线索讲述故事的不同部分。", facts: () => M.CLUES5.map(([k]) => [k, "一条线索"]) },
  glass5: { text: "仔细看每一条线索。", facts: s => [["正在观察", M.CLUES5[M.clue5(s.c)][0]]] },
};
export const PRACTICE = {};   // the paid questions are in problems/familyk2h.mjs

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, helper and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 36 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第 4 章", title: "我的社区", sub: "地方、帮手和出行",
    body: `
      <p class="lede"><b>社区</b>是人们一起生活、工作和玩耍的地方。</p>
      <p>它有住宅、学校和商店。最重要的是，它有<b>人</b>。</p>
      <p>邻居们互相帮助。</p>`,
    cam: cam('open', 29), lit: 'people0', look: {}, scene: 'open',
    fig: "我们的街道",
  },
  {
    kicker: '4.1', title: "社区里的地方", sub: "人们生活、学习、工作和玩耍的地方",
    body: `
      <p class="lede">社区里的每个地方都有自己的作用。</p>
      <ul class="rules">${M.PLACES1.map(([k, what]) => `<li><b>${k}</b>是${what}。</li>`).join('')}</ul>`,
    cam: cam('places', 29, { el: 42 }), lit: 'here1', look: {}, scene: 'places',
    fig: "城镇里的地方",
  },
  {
    kicker: '4.2', title: "社区里的帮手", sub: "工作让我们大家受益的人",
    body: `
      <p class="lede">许多人工作，是为了帮助整个社区。</p>
      <ul class="rules">${M.HELPERS2.map(([who, what]) => `<li><b>${who}</b>${what}。</li>`).join('')}</ul>
      <p>你也可以帮忙：做个善良的人，遵守规则。</p>`,
    cam: cam('helpers', 29, { dz: 0.6 }), lit: 'truck2', look: {}, scene: 'helpers',
    fig: "消防车出动了",
  },
  {
    kicker: '4.3', title: "城市、郊区和乡村", sub: "3 种社区",
    body: `
      <p class="lede">社区并不都一样。</p>
      <ul class="rules">${M.KINDS3.map(([k, what]) => `<li><b>${cap(k)}:</b> ${what}.</li>`).join('')}</ul>
      <p>乡村的农场，种出了城里人吃的大部分食物。</p>`,
    cam: cam('kinds', 37, { el: 30, dy: 0.9 }), lit: 'car3', look: {}, scene: 'kinds',
    fig: "从城市到乡村",
  },
  {
    kicker: '4.4', title: "出行", sub: "人和东西从一个地方到另一个地方",
    body: `
      <p class="lede">人们需要从一个地方去另一个地方。</p>
      <p>他们步行、骑自行车、开汽车，或者坐公共汽车和火车。</p>
      <p>一辆公共汽车一次能载很多人。它在公交站停车。这里有 ${M.WAITING4.join(', then ')} 个人上车：一共 ${M.RIDERS4} 位乘客。</p>
      <p>卡车、火车、轮船和飞机也运送<b>货物</b>，比如食物和玩具。</p>`,
    cam: cam('bus', 27, { el: 52 }), lit: 'bus4', look: {}, scene: 'bus',
    fig: "公共汽车路线",
  },
  {
    kicker: '4.5', title: "让它变得更好", sub: "为我们的社区一起努力",
    body: `
      <p class="lede">人们可以让自己的社区变得更好。</p>
      <p>在这里，邻居们打扫公园。他们捡起 ${M.TRASH5} 件垃圾。然后种下 ${M.TREES5} 棵新树。</p>
      <p>大家一起做，大事就能做成。</p>`,
    cam: cam('park', 25, { el: 40 }), lit: 'trees5', look: {}, scene: 'park',
    fig: "打扫公园",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  street0: { text: "一条街上的住宅、一所学校和一家商店。", facts: () => [['places', '5']] },
  people0: { text: "住在这里、在这里工作的人。", facts: () => [['people', `${M.WALKERS0}`]] },
  town1: { text: "每个地方都有自己的作用。", facts: () => [['places', `${M.PLACES1.length}`]] },
  here1: { text: "现在说到的地方。", facts: s => [[M.PLACES1[M.place1(s.c)][0], M.PLACES1[M.place1(s.c)][1]]] },
  station2: { text: "消防车在这里等着。", facts: () => [['helpers', 'firefighters']] },
  house2: { text: "这里有人需要帮助。", facts: () => [['called', "消防站"]] },
  truck2: { text: "消防员开车去帮忙。", facts: s => [['truck', M.where2(s.c)]] },
  crew2: { text: "消防员保护大家的安全。", facts: () => [['job', M.HELPERS2[0][1]]] },
  others2: { text: "社区里还有更多的帮手。", facts: () => M.HELPERS2.slice(1, 4).map(([w, j]) => [w, j]) },
  city3: { text: `城市：${M.KINDS3[0][1]}。`, facts: () => [['kind', 'city']] },
  suburb3: { text: `郊区：${M.KINDS3[1][1]}。`, facts: () => [['kind', 'suburb']] },
  rural3: { text: `乡村：${M.KINDS3[2][1]}。`, facts: () => [['kind', 'rural']] },
  car3: { text: "汽车从城市开到乡村。", facts: s => [["现在在", M.kind3(s.c)]] },
  route4: { text: "公共汽车一圈又一圈，沿同一条环线行驶。", facts: () => [['stops', `${M.STOPS4}`]] },
  stops4: { text: "人们在站点等车。", facts: () => M.WAITING4.map((n, k) => [`stop ${k + 1}`, `${n} waiting`]) },
  bus4: { text: "一辆公共汽车载着很多人。", facts: s => [['riders', `${M.aboard4(s.c)}`]] },
  park5: { text: "公园是大家的。", facts: () => [["共同拥有的是", "社区"]] },
  bin5: { text: "垃圾要扔进垃圾桶。", facts: s => [["沾起的点数", `${M.picked5(s.c)} of ${M.TRASH5}`]] },
  trash5: { text: "草地上的垃圾。", facts: s => [['left', `${M.TRASH5 - M.picked5(s.c)}`]] },
  helpers5: { text: "邻居们一起努力。", facts: () => [['neighbors', '3']] },
  trees5: { text: "公园里的新树。", facts: () => [['trees', `${M.TREES5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/communityk2h.mjs

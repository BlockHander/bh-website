// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 34 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: "第 1 章", title: "我與我的學校", sub: "團體、規則和輪流",
    body: `
      <p class="lede">你是一個人,你也是班級的一份子。</p>
      <p>這個班級有 ${M.KIDS0} 位小朋友和 1 位老師。紅色的小朋友就是<b>我</b>。</p>
      <p>我想說話的時候,就舉手。</p>`,
    cam: cam('open', 22, { dz: 0.4 }), lit: 'me0', look: {}, scene: 'open',
    fig: "我的教室",
  },
  {
    kicker: '1.1', title: "我屬於很多團體", sub: "從我到我的社區",
    body: `
      <p class="lede"><b>團體</b>就是一些在一起的人。</p>
      <p>我在很多團體裡。每一個團體都比前一個更大。</p>
      <ul class="rules">${M.GROUPS1.map(g => `<li>${g}</li>`).join('')}</ul>
      <p>團體裡的每一個人都要幫忙,不只是帶頭的人。</p>`,
    cam: cam('groups', 27, { dz: -0.6, el: 46 }), lit: 'me1', look: {}, scene: 'groups',
    fig: "我,和我身邊的團體",
  },
  {
    kicker: '1.2', title: "為什麼要有規則", sub: "規則讓我們安全又公平",
    body: `
      <p class="lede"><b>規則</b>告訴我們該怎麼做。</p>
      <p>規則讓我們<b>安全</b>。規則讓事情變得<b>公平</b>。</p>
      <p>這裡的規則是:排成一列,一個一個走。這樣在門口就不會有人被推擠。</p>`,
    cam: cam('door', 25, { az: -20 }), lit: 'line2', look: {}, scene: 'door',
    fig: "一次一個",
  },
  {
    kicker: '1.3', title: "很多地方都有規則", sub: "在學校、在家裡、在街上",
    body: `
      <p class="lede">很多地方都有規則,不只是學校。</p>
      <ul class="rules">
        <li><b>在家裡:</b>把玩具收好。</li>
        <li><b>在公園:</b>輪流玩溜滑梯。</li>
        <li><b>在街上:</b>車子看到停止標誌要停下來。人要走斑馬線過馬路。</li>
      </ul>
      <p>整個城鎮或國家的規則,叫做<b>法律</b>。</p>`,
    cam: cam('street', 23, { el: 38 }), lit: 'stop3', look: {}, scene: 'street',
    fig: "先停,再過",
  },
  {
    kicker: '1.4', title: "負責的人", sub: "領導的人幫我們遵守規則",
    body: `
      <p class="lede">有些人是<b>負責的人</b>。他們有工作要做。</p>
      <ul class="rules">${M.LEADERS4.map(([who, where, job]) => `<li><b>${who}</b>負責${where}。${who}${job}。</li>`).join('')}</ul>
      <p>我們要聽他們的話。他們幫忙保護我們的安全。</p>`,
    cam: cam('charge', 26, { el: 30 }), lit: 'guard4', look: {}, scene: 'charge',
    fig: "誰負責什麼,在哪裡",
  },
  {
    kicker: '1.5', title: "輪流說話", sub: "先聽,再分享",
    body: `
      <p class="lede">在團體裡,我們<b>輪流</b>說話。</p>
      <p>一個小朋友拿著發言棒說話,其他人都聽。然後發言棒傳給下一個小朋友。</p>
      <p>朋友們可能有不同的想法。這沒關係。我們要傾聽,也要和善。</p>`,
    cam: cam('circle', 19, { el: 44 }), lit: 'stick5', look: {}, scene: 'circle',
    fig: "圍成一圈",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  room0: { text: "教室是一起學習的地方。", facts: () => [['children', `${M.KIDS0}`], ['teachers', '1']] },
  kids0: { text: "班上的每一個人。", facts: () => [['children', `${M.KIDS0}`], ['rows', `${M.ROWS0}`]] },
  me0: { text: "一個小朋友:我。我舉手才說話。", facts: s => [['hand', M.hand0(s.c) > 0.5 ? 'up' : 'down']] },
  teacher0: { text: "老師幫助全班學習。", facts: () => [["負責", "班級"]] },
  me1: { text: "最小的團體就只有我。", facts: () => [['people', '1']] },
  family1: { text: "我的家人:和我住在一起的人。", facts: () => [['group', 'family']] },
  class1: { text: "我的班級:我的同學和我的老師。", facts: () => [['group', 'class']] },
  school1: { text: "我的學校:所有的班級合在一起。", facts: () => [['group', 'school']] },
  town1: { text: "我的社區:住在我附近、在我附近工作的人。", facts: () => [['group', 'community']] },
  door2: { text: "一次只能通過一個小朋友。", facts: s => [['through', `${M.through2(s.c)} of ${M.LINE2}`]] },
  line2: { text: "規則:排成一列,一個一個走。", facts: s => [["排成一列", `${M.LINE2}`], ['through', `${M.through2(s.c)}`]] },
  road3: { text: "斑馬線告訴我們在哪裡過馬路。", facts: () => [["在哪裡過", "斑馬線"]] },
  stop3: { text: "停止標誌是給駕駛人的規則。", facts: () => [['drivers', 'stop']] },
  car3: { text: "車子停下來等待。", facts: s => [['car', M.stopped3(s.c) ? 'stopped' : 'moving']] },
  walkers3: { text: "左右看一看。車子停了再過。", facts: () => [['children', `${M.CROSSERS3}`]] },
  teacher4: { text: M.LEADERS4[0][2] + '.', facts: () => [["負責", M.LEADERS4[0][1]]] },
  principal4: { text: M.LEADERS4[1][2] + '.', facts: () => [["負責", M.LEADERS4[1][1]]] },
  guard4: { text: M.LEADERS4[2][2] + '.', facts: s => [['sign', M.paddle4(s.c) > 0.5 ? "上:停" : 'down']] },
  circle5: { text: "一個人說,其他人聽。", facts: () => [['children', `${M.CIRCLE5}`]] },
  stick5: { text: "發言棒在圈圈裡傳下去。", facts: s => [['turn', `${M.speaker5(s.c) + 1} of ${M.CIRCLE5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/schoolk2h.mjs

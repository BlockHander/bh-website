// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 34 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: "第1章", title: "我和我的学校", sub: "集体、规则和轮流",
    body: `
      <p class="lede">你是一个人。你也是班级的一员。</p>
      <p>这个班有 ${M.KIDS0} 个小朋友和一位老师。红色的小朋友是<b>我</b>。</p>
      <p>我想说话的时候，就举手。</p>`,
    cam: cam('open', 22, { dz: 0.4 }), lit: 'me0', look: {}, scene: 'open',
    fig: "我的教室",
  },
  {
    kicker: '1.1', title: "我属于很多集体", sub: "从我到我的社区",
    body: `
      <p class="lede"><b>集体</b>就是在一起的一些人。</p>
      <p>我在很多集体里。每一个都比前一个大。</p>
      <ul class="rules">${M.GROUPS1.map(g => `<li>${g}</li>`).join('')}</ul>
      <p>集体里的每个人都出一份力，不只是领头的人。</p>`,
    cam: cam('groups', 27, { dz: -0.6, el: 46 }), lit: 'me1', look: {}, scene: 'groups',
    fig: "我，和我身边的集体",
  },
  {
    kicker: '1.2', title: "为什么要有规则", sub: "规则让我们安全、公平",
    body: `
      <p class="lede"><b>规则</b>告诉我们该做什么。</p>
      <p>规则让我们<b>安全</b>。规则让事情<b>公平</b>。</p>
      <p>这里的规则是：排成一队走，一次一个人。这样在门口就没有人被推挤。</p>`,
    cam: cam('door', 25, { az: -20 }), lit: 'line2', look: {}, scene: 'door',
    fig: "一次一个",
  },
  {
    kicker: '1.3', title: "到处都有规则", sub: "在学校、在家里、在街上",
    body: `
      <p class="lede">不只是学校，很多地方都有规则。</p>
      <ul class="rules">
        <li><b>在家里：</b>把玩具收好。</li>
        <li><b>在公园里：</b>轮流玩滑梯。</li>
        <li><b>在街上：</b>汽车在停车标志前停下。人们走人行横道过马路。</li>
      </ul>
      <p>整个城镇或国家的规则叫作<b>法律</b>。</p>`,
    cam: cam('street', 23, { el: 38 }), lit: 'stop3', look: {}, scene: 'street',
    fig: "先停，再过",
  },
  {
    kicker: '1.4', title: "负责的人", sub: "领导者帮助我们遵守规则",
    body: `
      <p class="lede">有些人<b>负责</b>管事。他们有自己的工作要做。</p>
      <ul class="rules">${M.LEADERS4.map(([who, where, job]) => `<li><b>${who}</b>负责${where}。${who}${job}。</li>`).join('')}</ul>
      <p>我们要听他们的话。他们帮助我们保持安全。</p>`,
    cam: cam('charge', 26, { el: 30 }), lit: 'guard4', look: {}, scene: 'charge',
    fig: "谁在负责，负责哪里",
  },
  {
    kicker: '1.5', title: "轮流说话", sub: "先听，再说",
    body: `
      <p class="lede">在集体里，我们<b>轮流</b>说话。</p>
      <p>一个小朋友拿着发言棒说话，其他人都听着。然后发言棒传给下一个小朋友。</p>
      <p>朋友们可能有不同的想法。这没关系。我们认真听，也要友善。</p>`,
    cam: cam('circle', 19, { el: 44 }), lit: 'stick5', look: {}, scene: 'circle',
    fig: "围成一圈",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  room0: { text: "教室是我们一起学习的地方。", facts: () => [['children', `${M.KIDS0}`], ['teachers', '1']] },
  kids0: { text: "班里的每一个人。", facts: () => [['children', `${M.KIDS0}`], ['rows', `${M.ROWS0}`]] },
  me0: { text: "一个小朋友：我。我举手才说话。", facts: s => [['hand', M.hand0(s.c) > 0.5 ? 'up' : 'down']] },
  teacher0: { text: "老师帮助全班学习。", facts: () => [["负责", "班级"]] },
  me1: { text: "最小的集体就是我自己。", facts: () => [['people', '1']] },
  family1: { text: "我的家人：和我住在一起的人。", facts: () => [['group', 'family']] },
  class1: { text: "我的班级：我的同学和我的老师。", facts: () => [['group', 'class']] },
  school1: { text: "我的学校：所有的班级合在一起。", facts: () => [['group', 'school']] },
  town1: { text: "我的社区：住在我附近、在我附近工作的人。", facts: () => [['group', 'community']] },
  door2: { text: "一次只能过一个小朋友。", facts: s => [['through', `${M.through2(s.c)} of ${M.LINE2}`]] },
  line2: { text: "规则：排成一队走，一次一个人。", facts: s => [["排成一列", `${M.LINE2}`], ['through', `${M.through2(s.c)}`]] },
  road3: { text: "人行横道告诉我们在哪里过马路。", facts: () => [["过马路走", "人行横道"]] },
  stop3: { text: "停车标志是给司机的规则。", facts: () => [['drivers', 'stop']] },
  car3: { text: "汽车停下来等待。", facts: s => [['car', M.stopped3(s.c) ? 'stopped' : 'moving']] },
  walkers3: { text: "左右看一看。车停了再过。", facts: () => [['children', `${M.CROSSERS3}`]] },
  teacher4: { text: M.LEADERS4[0][2] + '.', facts: () => [["负责", M.LEADERS4[0][1]]] },
  principal4: { text: M.LEADERS4[1][2] + '.', facts: () => [["负责", M.LEADERS4[1][1]]] },
  guard4: { text: M.LEADERS4[2][2] + '.', facts: s => [['sign', M.paddle4(s.c) > 0.5 ? "举起：停" : 'down']] },
  circle5: { text: "一个人说，其他人听。", facts: () => [['children', `${M.CIRCLE5}`]] },
  stick5: { text: "发言棒在圈里一个接一个地传。", facts: s => [['turn', `${M.speaker5(s.c) + 1} of ${M.CIRCLE5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/schoolk2h.mjs

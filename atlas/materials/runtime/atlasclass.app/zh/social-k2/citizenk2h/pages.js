// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count and year comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.9, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const [A, B] = M.CHOICES2;

export const PAGES = [
  {
    kicker: "第 6 章", title: "做一个好公民", sub: "投票、领导人和象征",
    body: `
      <p class="lede"><b>公民</b>是社区或国家的一员。</p>
      <p>好公民遵守规则，帮助别人，爱护自己的社区。</p>
      <p>在许多学校，每天早上都要升旗。</p>`,
    cam: cam('open', 27, { dy: 1.8, dx: 0.8 }), lit: 'flag0', look: {}, scene: 'open',
    fig: "升旗了",
  },
  {
    kicker: '6.1', title: "一个好公民", sub: "诚实、公平、善良、乐于助人",
    body: `
      <p class="lede">好公民关心别人。</p>
      <ul class="rules">
        <li><b>诚实：</b>说真话。</li>
        <li><b>公平：</b>轮流来，学会分享。</li>
        <li><b>善良：</b>帮助需要帮助的人。</li>
        <li><b>负责任：</b>做好自己的事，爱护东西。</li>
      </ul>
      <p>一位同学掉了 ${M.BOOKS1} 本书。一个小帮手把书捡起来，还给了他。</p>`,
    cam: cam('help', 17, { dy: 0.5, el: 30 }), lit: 'helper1', look: {}, scene: 'help',
    fig: "伸出援手",
  },
  {
    kicker: '6.2', title: "投票", sub: "每人一票",
    body: `
      <p class="lede">一群人要做选择时，可以<b>投票</b>。</p>
      <p>每个人只有<b>一</b>票。每一票的分量都一样。</p>
      <p>这个班投票选班级宠物：${A}还是${B}。有 ${M.VOTERS2} 个孩子投票。${A}得到 ${M.VOTES2[0]} 票。${B}得到 ${M.VOTES2[1]} 票。</p>
      <p>得票最多的选项获胜：${M.CHOICES2[M.WINNER2]}。</p>`,
    cam: cam('vote', 22, { dy: 1.6 }), lit: 'hamster2', look: {}, scene: 'vote',
    fig: `${A}还是${B}？`,
  },
  {
    kicker: '6.3', title: "领导人和政府", sub: "城镇、州和国家",
    body: `
      <p class="lede"><b>政府</b>是制定法律、管理一个城镇、一个州或一个国家的一群人。</p>
      <ul class="rules">${M.LEVELS3.map(([lvl, who, where]) => `<li><b>${who}</b>领导${lvl}${lvl === 'country' ? '. The president works in the White House, in Washington, D.C.' : ''}${lvl === 'state' ? `. Our country has ${M.STATES3} states` : ''}。</li>`).join('')}</ul>
      <p>政府还提供服务：道路、学校、公园和消防员。</p>
      <p>成年的公民投票选出这些领导人。</p>`,
    cam: cam('leaders', 31, { dy: 0.6, el: 30 }), lit: 'pin3', look: {}, scene: 'leaders',
    fig: "谁领导哪里",
  },
  {
    kicker: '6.4', title: "我们国家的象征", sub: "国旗，还有别的",
    body: `
      <p class="lede"><b>象征</b>是代表别的东西的事物。</p>
      <p>美国国旗有 ${M.STRIPES4} 条条纹：${M.RED4} 条红色、${M.WHITE4} 条白色。它们代表变成最早几个州的 ${M.STRIPES4} 个殖民地。</p>
      <p>蓝色部分有 ${M.STARS4} 颗白色星星：每颗代表 ${M.STARS4} 个州中的一个州。</p>
      <p>其他象征还有：白头海雕、自由女神像和自由钟。</p>`,
    cam: cam('flag', 25, { dy: 2.7, el: 8 }), lit: 'flag4', look: {}, scene: 'flag',
    fig: `${M.STRIPES4} 条条纹，${M.STARS4} 颗星星`,
  },
  {
    kicker: '6.5', title: "独立日", sub: "我们国家的生日",
    body: `
      <p class="lede">美国有一个生日：<b>7 月 4 日</b>。</p>
      <p>${M.Y0} 年 7 月 4 日，${M.STRIPES4} 个殖民地的领导人宣布，他们脱离了大不列颠，获得自由。他们把这件事写进了<b>《独立宣言》</b>。</p>
      <p>从 ${M.Y0} 年到 ${M.Y1} 年是 ${M.YEARS5} 年。${M.Y1} 年，这个国家就 ${M.YEARS5} 岁了。</p>`,
    cam: cam('july', 29, { dx: -1, dy: 0.8, el: 8 }), lit: 'now5', look: {}, scene: 'july',
    fig: `${M.Y0}至${M.Y1}`,
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  school0: { text: "我们的学校。", facts: () => [['flag', "每天飘扬"]] },
  pole0: { text: "国旗升上旗杆。", facts: s => [['flag', M.raise0(s.c) > 0.95 ? "最高点" : "上行"]] },
  flag0: { text: "美国国旗。", facts: () => [['stripes', `${M.STRIPES4}`], ['stars', `${M.STARS4}`]] },
  friend1: { text: "一位需要帮助的同学。", facts: () => [['dropped', `${M.BOOKS1} books`]] },
  books1: { text: "掉在地上的书。", facts: s => [['books', M.give1(s.c) > 0.99 || M.drop1(s.c) < 0.01 ? "在手里" : "在地上"]] },
  helper1: { text: "好公民会帮忙。", facts: () => [['is', "善良、乐于助人"]] },
  votes2: { text: "每人一票。", facts: s => [["已投出的票", `${M.cast2(s.c)} of ${M.VOTERS2}`]] },
  fish2: { text: `投给${A}的票。`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[0]}`]] },
  hamster2: { text: `投给${B}的票。`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[1]}`]] },
  town3: { text: "市长领导一个城镇或城市。", facts: () => [["办公的地方", M.LEVELS3[0][2]]] },
  state3: { text: "州长领导一个州。", facts: () => [["办公的地方", M.LEVELS3[1][2]], ['states', `${M.STATES3}`]] },
  country3: { text: "总统领导整个国家。", facts: () => [["办公的地方", "白宫"]] },
  pin3: { text: "现在说到的那位领导人。", facts: s => [[M.LEVELS3[M.level3(s.c)][0], M.LEVELS3[M.level3(s.c)][1]]] },
  flag4: { text: "13 条条纹代表 13 个殖民地；星星代表 50 个州。", facts: s => [['stripes', `${M.stripes4(s.c)} of ${M.STRIPES4}`], ['stars', `${M.stars4(s.c)} of ${M.STARS4}`]] },
  line5: { text: `从 ${M.Y0} 年到 ${M.Y1} 年。`, facts: () => [['years', `${M.YEARS5}`]] },
  declaration5: { text: "《独立宣言》。", facts: () => [['adopted', `${M.Y0} 年 7 月 4 日`]] },
  now5: { text: "1776 年以来的年数。", facts: s => [['year', `${M.year5(s.c)}`], ["年，从那时算起", `${M.year5(s.c) - M.Y0}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/citizenk2h.mjs

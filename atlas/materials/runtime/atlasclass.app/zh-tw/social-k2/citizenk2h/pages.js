// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count and year comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.9, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const [A, B] = M.CHOICES2;

export const PAGES = [
  {
    kicker: "第 6 章", title: "做一個好公民", sub: "投票、領導人和象徵",
    body: `
      <p class="lede"><b>公民</b>是社區或國家的一分子。</p>
      <p>好公民遵守規則，幫助別人，照顧自己的社區。</p>
      <p>在很多學校，每天早上都會升旗。</p>`,
    cam: cam('open', 27, { dy: 1.8, dx: 0.8 }), lit: 'flag0', look: {}, scene: 'open',
    fig: "升旗了",
  },
  {
    kicker: '6.1', title: "一個好公民", sub: "誠實、公平、友善、肯幫忙",
    body: `
      <p class="lede">好公民關心別人。</p>
      <ul class="rules">
        <li><b>誠實：</b>說實話。</li>
        <li><b>公平：</b>輪流，也分享。</li>
        <li><b>友善：</b>幫助需要幫忙的人。</li>
        <li><b>負責任：</b>做好自己的工作，愛惜東西。</li>
      </ul>
      <p>一位同學掉了 ${M.BOOKS1} 本書。一位小幫手把書撿起來，還給他。</p>`,
    cam: cam('help', 17, { dy: 0.5, el: 30 }), lit: 'helper1', look: {}, scene: 'help',
    fig: "伸出援手",
  },
  {
    kicker: '6.2', title: "投票", sub: "一人一票",
    body: `
      <p class="lede">一群人要做選擇時，可以<b>投票</b>。</p>
      <p>每個人有<b>一</b>票。每一票的分量都一樣。</p>
      <p>這個班級要投票選班級寵物：${A}或${B}。有 ${M.VOTERS2} 位小朋友投票。${A}得到 ${M.VOTES2[0]} 票。${B}得到 ${M.VOTES2[1]} 票。</p>
      <p>得票最多的選項獲勝：${M.CHOICES2[M.WINNER2]}。</p>`,
    cam: cam('vote', 22, { dy: 1.6 }), lit: 'hamster2', look: {}, scene: 'vote',
    fig: `${A}還是${B}？`,
  },
  {
    kicker: '6.3', title: "領導人與政府", sub: "鎮、州和國家",
    body: `
      <p class="lede"><b>政府</b>是一群制定法律、管理鎮、州或國家的人。</p>
      <ul class="rules">${M.LEVELS3.map(([lvl, who, where]) => `<li><b>${who}</b>領導${lvl}${lvl === 'country' ? '. The president works in the White House, in Washington, D.C.' : ''}${lvl === 'state' ? `. Our country has ${M.STATES3} states` : ''}。</li>`).join('')}</ul>
      <p>政府也提供服務：道路、學校、公園和消防員。</p>
      <p>成年的公民投票選出這些領導人。</p>`,
    cam: cam('leaders', 31, { dy: 0.6, el: 30 }), lit: 'pin3', look: {}, scene: 'leaders',
    fig: "誰領導哪裡",
  },
  {
    kicker: '6.4', title: "我們國家的象徵", sub: "國旗，還有更多",
    body: `
      <p class="lede"><b>象徵</b>是代表另一樣東西的東西。</p>
      <p>美國國旗有 ${M.STRIPES4} 條條紋：${M.RED4} 條紅色，${M.WHITE4} 條白色。它們代表變成最初幾個州的 ${M.STRIPES4} 個殖民地。</p>
      <p>藍色的地方有 ${M.STARS4} 顆白色星星：每個州一顆，共 ${M.STARS4} 個州。</p>
      <p>其他象徵還有：白頭海鵰、自由女神像和自由鐘。</p>`,
    cam: cam('flag', 25, { dy: 2.7, el: 8 }), lit: 'flag4', look: {}, scene: 'flag',
    fig: `${M.STRIPES4} 條條紋，${M.STARS4} 顆星星`,
  },
  {
    kicker: '6.5', title: "獨立紀念日", sub: "我們國家的生日",
    body: `
      <p class="lede">美國有一個生日：<b>七月 4 日</b>。</p>
      <p>${M.Y0} 年七月 4 日，${M.STRIPES4} 個殖民地的領袖說，他們脫離大不列顛，自由了。他們把它寫在<b>獨立宣言</b>裡。</p>
      <p>從 ${M.Y0} 年到 ${M.Y1} 年是 ${M.YEARS5} 年。${M.Y1} 年，這個國家就滿 ${M.YEARS5} 歲了。</p>`,
    cam: cam('july', 29, { dx: -1, dy: 0.8, el: 8 }), lit: 'now5', look: {}, scene: 'july',
    fig: `${M.Y0} 至 ${M.Y1}`,
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  school0: { text: "我們的學校。", facts: () => [['flag', "每天飄揚"]] },
  pole0: { text: "國旗升上旗桿。", facts: s => [['flag', M.raise0(s.c) > 0.95 ? "在最高點" : "往上走"]] },
  flag0: { text: "美國國旗。", facts: () => [['stripes', `${M.STRIPES4}`], ['stars', `${M.STARS4}`]] },
  friend1: { text: "需要幫忙的同學。", facts: () => [['dropped', `${M.BOOKS1} books`]] },
  books1: { text: "掉在地上的書。", facts: s => [['books', M.give1(s.c) > 0.99 || M.drop1(s.c) < 0.01 ? "在手上" : "在地上"]] },
  helper1: { text: "好公民會幫忙。", facts: () => [['is', "友善又肯幫忙"]] },
  votes2: { text: "每人一票。", facts: s => [["已投的票", `${M.cast2(s.c)} of ${M.VOTERS2}`]] },
  fish2: { text: `投給${A}的票。`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[0]}`]] },
  hamster2: { text: `投給${B}的票。`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[1]}`]] },
  town3: { text: "市長領導一個鎮或城市。", facts: () => [["在這裡工作", M.LEVELS3[0][2]]] },
  state3: { text: "州長領導一個州。", facts: () => [["在這裡工作", M.LEVELS3[1][2]], ['states', `${M.STATES3}`]] },
  country3: { text: "總統領導國家。", facts: () => [["在這裡工作", "白宮"]] },
  pin3: { text: "現在說到的領導人。", facts: s => [[M.LEVELS3[M.level3(s.c)][0], M.LEVELS3[M.level3(s.c)][1]]] },
  flag4: { text: "條紋代表 13 個殖民地；星星代表 50 個州。", facts: s => [['stripes', `${M.stripes4(s.c)} of ${M.STRIPES4}`], ['stars', `${M.stars4(s.c)} of ${M.STARS4}`]] },
  line5: { text: `從 ${M.Y0} 到 ${M.Y1}。`, facts: () => [['years', `${M.YEARS5}`]] },
  declaration5: { text: "獨立宣言。", facts: () => [['adopted', `${M.Y0} 年七月 4 日`]] },
  now5: { text: "1776 年以來的年數。", facts: s => [['year', `${M.year5(s.c)}`], ["年，自從", `${M.year5(s.c) - M.Y0}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/citizenk2h.mjs

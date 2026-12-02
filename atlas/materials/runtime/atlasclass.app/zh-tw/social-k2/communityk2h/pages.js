// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, helper and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 36 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第 4 章", title: "我的社區", sub: "地點、幫手和交通",
    body: `
      <p class="lede"><b>社區</b>是人們一起生活、工作和玩的地方。</p>
      <p>它有住家、學校和商店。最重要的是，它有<b>人</b>。</p>
      <p>鄰居互相幫忙。</p>`,
    cam: cam('open', 29), lit: 'people0', look: {}, scene: 'open',
    fig: "我們的街",
  },
  {
    kicker: '4.1', title: "社區裡的地方", sub: "人們居住、學習、工作和玩的地方",
    body: `
      <p class="lede">社區裡每個地方都有它的工作。</p>
      <ul class="rules">${M.PLACES1.map(([k, what]) => `<li><b>${k}</b>是${what}。</li>`).join('')}</ul>`,
    cam: cam('places', 29, { el: 42 }), lit: 'here1', look: {}, scene: 'places',
    fig: "鎮上的地方",
  },
  {
    kicker: '4.2', title: "社區幫手", sub: "工作能幫助大家的人",
    body: `
      <p class="lede">有許多人工作，幫助整個社區。</p>
      <ul class="rules">${M.HELPERS2.map(([who, what]) => `<li><b>${who}</b>${what}。</li>`).join('')}</ul>
      <p>你也可以幫忙：要友善，也要遵守規則。</p>`,
    cam: cam('helpers', 29, { dz: 0.6 }), lit: 'truck2', look: {}, scene: 'helpers',
    fig: "消防車出動了",
  },
  {
    kicker: '4.3', title: "城市、郊區和鄉村", sub: "三種社區",
    body: `
      <p class="lede">社區並不都一樣。</p>
      <ul class="rules">${M.KINDS3.map(([k, what]) => `<li><b>${cap(k)}:</b> ${what}.</li>`).join('')}</ul>
      <p>鄉村的農場種出城市裡的人吃的許多食物。</p>`,
    cam: cam('kinds', 37, { el: 30, dy: 0.9 }), lit: 'car3', look: {}, scene: 'kinds',
    fig: "從城市到鄉村",
  },
  {
    kicker: '4.4', title: "到處移動", sub: "人和東西從一個地方移到另一個地方",
    body: `
      <p class="lede">人需要從一個地方到另一個地方。</p>
      <p>他們走路、騎腳踏車、開車，或搭公車或火車。</p>
      <p>一輛公車一次載很多人。它停在公車站。這裡有 ${M.WAITING4.join(', then ')} 個人上車：一共有 ${M.RIDERS4} 位乘客。</p>
      <p>卡車、火車、船和飛機也運送<b>貨物</b>，像食物和玩具。</p>`,
    cam: cam('bus', 27, { el: 52 }), lit: 'bus4', look: {}, scene: 'bus',
    fig: "公車路線",
  },
  {
    kicker: '4.5', title: "讓它變得更好", sub: "一起為我們的社區努力",
    body: `
      <p class="lede">人們可以讓自己的社區變成更好的地方。</p>
      <p>在這裡，鄰居一起打掃公園。他們撿起 ${M.TRASH5} 件垃圾。然後種下 ${M.TREES5} 棵新樹。</p>
      <p>我們一起努力，就能完成大工作。</p>`,
    cam: cam('park', 25, { el: 40 }), lit: 'trees5', look: {}, scene: 'park',
    fig: "公園大掃除",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  street0: { text: "一條街上有住家、一所學校和一間商店。", facts: () => [['places', '5']] },
  people0: { text: "住在這裡、在這裡工作的人。", facts: () => [['people', `${M.WALKERS0}`]] },
  town1: { text: "每個地方都有它的工作。", facts: () => [['places', `${M.PLACES1.length}`]] },
  here1: { text: "現在說到的地方。", facts: s => [[M.PLACES1[M.place1(s.c)][0], M.PLACES1[M.place1(s.c)][1]]] },
  station2: { text: "消防車在這裡等著。", facts: () => [['helpers', 'firefighters']] },
  house2: { text: "這裡有人需要幫忙。", facts: () => [['called', "消防局"]] },
  truck2: { text: "消防員開車去幫忙。", facts: s => [['truck', M.where2(s.c)]] },
  crew2: { text: "消防員讓大家平安。", facts: () => [['job', M.HELPERS2[0][1]]] },
  others2: { text: "社區裡還有更多幫手。", facts: () => M.HELPERS2.slice(1, 4).map(([w, j]) => [w, j]) },
  city3: { text: `城市：${M.KINDS3[0][1]}。`, facts: () => [['kind', 'city']] },
  suburb3: { text: `郊區：${M.KINDS3[1][1]}。`, facts: () => [['kind', 'suburb']] },
  rural3: { text: `鄉村：${M.KINDS3[2][1]}。`, facts: () => [['kind', 'rural']] },
  car3: { text: "汽車從城市開到鄉村。", facts: s => [["目前在", M.kind3(s.c)]] },
  route4: { text: "公車一圈又一圈地開同一條路線。", facts: () => [['stops', `${M.STOPS4}`]] },
  stops4: { text: "人們在站牌等車。", facts: () => M.WAITING4.map((n, k) => [`stop ${k + 1}`, `${n} waiting`]) },
  bus4: { text: "一輛公車載很多人。", facts: s => [['riders', `${M.aboard4(s.c)}`]] },
  park5: { text: "公園是大家的。", facts: () => [["共同使用的人是", "社區的大家"]] },
  bin5: { text: "垃圾要丟進垃圾桶。", facts: s => [["沾起的", `${M.picked5(s.c)} of ${M.TRASH5}`]] },
  trash5: { text: "草地上的垃圾。", facts: s => [['left', `${M.TRASH5 - M.picked5(s.c)}`]] },
  helpers5: { text: "鄰居一起努力。", facts: () => [['neighbors', '3']] },
  trees5: { text: "公園的新樹。", facts: () => [['trees', `${M.TREES5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/communityk2h.mjs

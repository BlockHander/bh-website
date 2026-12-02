// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, name and step comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.4, dz = 0, az = 0, el = 40 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: "第 3 章", title: "地圖與地球儀", sub: "圖例、方向、陸地和水",
    body: `
      <p class="lede"><b>地球儀</b>是地球的模型。它和地球一樣是圓的。</p>
      <p>藍色是水。白色是陸地。紅色圖釘在美國上。</p>
      <p>地球大部分被水覆蓋：每 100 份中大約有 ${M.WATER} 份。</p>`,
    cam: cam('open', 24, { dy: 0, el: 10 }), lit: 'here0', look: {}, scene: 'open',
    fig: "地球儀上的地球",
  },
  {
    kicker: '3.1', title: "從上面看的圖", sub: "地圖是什麼",
    body: `
      <p class="lede"><b>地圖</b>是從上面看一個地方所畫的圖。</p>
      <p>想像一隻鳥飛過小鎮。它看見房子的屋頂、樹和馬路。</p>
      <p>看小鎮被壓平。現在它是一張地圖了。你也可以畫你房間或學校的地圖。</p>`,
    cam: cam('above', 28, { el: 52 }), lit: 'school1', look: {}, scene: 'above',
    fig: "一個小鎮，然後是它的地圖",
  },
  {
    kicker: '3.2', title: "地圖圖例", sub: "符號是什麼意思",
    body: `
      <p class="lede">地圖使用<b>符號</b>：用小小的形狀代表真實的東西。</p>
      <p><b>圖例</b>說明每個符號的意思。</p>
      <table class="data"><tr><th>符號</th><th>意思</th></tr>${M.KEY2.map(([k, s]) => `<tr><td>${s}</td><td>${k}</td></tr>`).join('')}</table>
      <p>先在圖例裡找到一個符號。再到地圖上找它。</p>`,
    cam: cam('key', 28, { el: 72, dx: 0.5 }), lit: 'key2', look: {}, scene: 'key',
    fig: "一張地圖和它的圖例",
  },
  {
    kicker: '3.3', title: "往哪邊走？", sub: "北、南、東、西",
    body: `
      <p class="lede">有四個主要的<b>方向</b>：北、南、東和西。</p>
      <p>在大部分地圖上，北在上面。南在下面。東在右邊。西在左邊。</p>
      <p><b>指南針</b>顯示方向。</p>
      <p>要去公園，先往北走 ${M.NORTH3} 個街區。再往東走 ${M.EAST3} 個街區。</p>`,
    cam: cam('compass', 27, { el: 74, dx: 0.6 }), lit: 'walker3', look: {}, scene: 'compass',
    fig: "走路去公園",
  },
  {
    kicker: '3.4', title: "陸地與水域", sub: "地形和水體",
    body: `
      <p class="lede">地球上有很多種陸地和水。</p>
      <ul class="rules">${M.FORMS4.map(([k, what]) => `<li><b>${k}</b>是${what}。</li>`).join('')}</ul>`,
    cam: cam('land', 26, { el: 42 }), lit: 'pin4', look: {}, scene: 'land',
    fig: "陸地與水域",
  },
  {
    kicker: '3.5', title: "各大洲與各大洋", sub: "最大的陸地和最大的水",
    body: `
      <p class="lede">最大的陸地叫做<b>洲</b>。有 ${M.CONTINENTS.length} 個。</p>
      <p>${M.CONTINENTS.map(([n]) => n).join(', ')}。</p>
      <p>最大的水體叫做<b>洋</b>。有 ${M.OCEANS.length} 個。</p>
      <p>${M.OCEANS.map(([n]) => n.replace(' Ocean', '')).join(', ')}。</p>
      <p>美國在北美洲。</p>`,
    cam: cam('world', 24, { dy: 0, el: 10 }), lit: 'world5', look: {}, scene: 'world',
    fig: "地球儀在轉動",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  earth0: { text: "地球儀是地球小小的圓形模型。", facts: () => [['water', `每 100 份中大約有 ${M.WATER} 份`], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
  here0: { text: "美國，在北美洲。", facts: () => [['continent', "北美洲"]] },
  town1: { text: "一個有房子、樹和馬路的小鎮。", facts: s => [["被看成", M.flat1(s.c) > 0.5 ? "一張地圖" : "一個小鎮"]] },
  school1: { text: "從上面看，學校只是一個形狀。", facts: s => [['height', M.flat1(s.c) > 0.5 ? 'flat' : 'tall']] },
  map2: { text: "小鎮畫成地圖。", facts: () => [["觀看位置", 'above']] },
  school2: { text: "學校，畫成一個符號。", facts: () => [['symbol', "紅色方塊"]] },
  key2: { text: "圖例說明每個符號的意思。", facts: s => [[M.KEY2[M.key2(s.c)][1], M.KEY2[M.key2(s.c)][0]]] },
  grid3: { text: "街道交叉，形成街區。", facts: () => [["走過的街區", `${M.NORTH3 + M.EAST3}`]] },
  home3: { text: "路線從家開始。", facts: () => [['start', 'home']] },
  park3: { text: "路線在公園結束。", facts: () => [['north', `${M.NORTH3} blocks`], ['east', `${M.EAST3} blocks`]] },
  compass3: { text: "北在地圖的上面。", facts: () => [['up', 'north'], ['down', 'south'], ['right', 'east'], ['left', 'west']] },
  walker3: { text: "先往北，再往東。", facts: s => [['now', M.dir3(s.c)]] },
  land4: { text: "山、丘陵、平原和島。", facts: () => M.FORMS4.filter(([k]) => ['mountain', 'hill', 'plain', 'island'].includes(k)).map(([k, w]) => [k, w]) },
  water4: { text: "一條河、一座湖和海洋。", facts: () => M.FORMS4.filter(([k]) => ['river', 'lake', 'ocean'].includes(k)).map(([k, w]) => [k, w]) },
  pin4: { text: "現在說到的這一個。", facts: s => [[M.FORMS4[M.form4(s.c)][0], M.FORMS4[M.form4(s.c)][1]]] },
  world5: { text: "地球儀轉動，就像地球每天轉動一樣。", facts: s => [["面向你", M.facing(s.c)], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/mapsk2h.mjs

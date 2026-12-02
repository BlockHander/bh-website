// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第2章", title: "陽光、溫暖與天氣", sub: "太陽讓地面變暖",
    body: `
      <p class="lede">陽光讓東西變暖。</p>
      <p>全班把兩支溫度計放在外面。一支在陽光下。一支在陰影裡。</p>
      <p>早上,兩支都顯示 ${M.START0}°。中午,在太陽下的那一支顯示 ${M.SUN0}°。在陰影裡的那一支顯示 ${M.SHADE0}°。</p>
      <p>變<b>暖</b>的時候,紅色的線會往上升。</p>`,
    cam: cam('open', 27, { dy: 2.6 }), lit: 'inSun0', look: {}, scene: 'open',
    fig: "在太陽下和在陰影裡",
  },
  {
    kicker: "2.1 · 幼兒園", title: "太陽讓東西變暖", sub: "沙子、石頭和水",
    body: `
      <p class="lede">太陽照著沙子、一塊石頭和水。</p>
      <p>全班在早上量它們。三樣都是 ${M.START1}°。</p>
      <p>中午他們再量一次:</p>
      <table class="data"><tr><th>東西</th>${M.THINGS1.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>中午</th>${M.THINGS1.map(([, t]) => `<td>${t}°</td>`).join('')}</tr></table>
      <p>三樣東西在陽光下都變暖了。有些變得比別的暖。</p>`,
    cam: cam('warm', 28, { dy: 2.4 }), lit: 'sand1', look: {}, scene: 'warm',
    fig: "太陽下的沙子、石頭和水",
  },
  {
    kicker: '2.2 · Kindergarten', title: "做一個遮陽的地方", sub: "擋住陽光,保持涼爽",
    body: `
      <p class="lede">操場上有一個地方變得很熱。</p>
      <p>全班做了一個<b>遮陽棚</b>。它擋住陽光。</p>
      <p>在太陽下,那個地方是 ${M.OPEN2}°。在遮陽棚下是 ${M.UNDER2}°。</p>
      <p>一棵樹、一把傘或一個屋頂,都可以製造陰影。</p>`,
    cam: cam('shade', 27, { dy: 2.6 }), lit: 'shade2', look: {}, scene: 'shade',
    fig: "熱點上的遮陽棚",
  },
  {
    kicker: "2.3 · 幼兒園", title: "天氣是什麼?", sub: "抬頭看看,再看看溫度計",
    body: `
      <p class="lede"><b>天氣</b>就是今天天空和空氣的樣子。</p>
      <p>它可以是${M.KINDS3.slice(0, -1).join(", ")},也可以是${M.KINDS3.at(-1)}。也可以有風。</p>
      <p>我們看天空。我們讀溫度計,看有多暖。</p>
      <p>天氣每天都可能改變。</p>`,
    cam: cam('weather', 27, { dy: 2.6 }), lit: 'sky3', look: {}, scene: 'weather',
    fig: "四種天氣",
  },
  {
    kicker: "2.4 · 幼兒園", title: "天氣有規律", sub: "數一數有幾天",
    body: `
      <p class="lede">全班在 ${M.MONTH4} 每天都記下天氣。</p>
      <table class="data"><tr><th>天氣</th>${M.TALLY4.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>天數</th>${M.TALLY4.map(([, d]) => `<td>${d}</td>`).join('')}</tr></table>
      <p>${cap(M.most4)}的天數最多。${cap(M.least4)}的天數最少。</p>
      <p>有些規律每年都會再來。夏天暖。冬天冷。</p>`,
    cam: cam('chart', 26, { dy: 2.2 }), lit: 'most4', look: {}, scene: 'chart',
    fig: `我們在 ${M.MONTH4} 的天氣`,
  },
  {
    kicker: "2.5 · 幼兒園", title: "為暴風雨做好準備", sub: "天氣預報告訴我們什麼要來了",
    body: `
      <p class="lede"><b>天氣預報</b>告訴我們天氣會是什麼樣子。</p>
      <p>這一則說暴風雨要來了。暴風雨來之前,一家人先走進屋裡。</p>
      <p>暴風雨可能帶來強風、大雨和閃電。聽到打雷的時候,就要進屋裡。</p>`,
    cam: cam('storm', 29, { dy: 2.4 }), lit: 'forecast5', look: {}, scene: 'storm',
    fig: "暴風雨來了",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: "太陽的光讓地面變暖。", facts: () => [["照在", "空曠的地面"]] },
  inSun0: { text: "這一支放在陽光下。", facts: s => [['now', `${M.sun0(s.c)}°`], ["在中午", `${M.SUN0}°`]] },
  inShade0: { text: "這一支放在遮陽棚下。", facts: s => [['now', `${M.shade0(s.c)}°`], ["在中午", `${M.SHADE0}°`]] },
  sun1: { text: "太陽照著這三樣東西。", facts: () => [['morning', `每一樣 ${M.START1}°`]] },
  sand1: { text: "太陽下的沙子。", facts: s => [['now', `${M.temp1(0, s.c)}°`], ["在中午", `${M.THINGS1[0][1]}°`]] },
  rock1: { text: "太陽下的石頭。", facts: s => [['now', `${M.temp1(1, s.c)}°`], ["在中午", `${M.THINGS1[1][1]}°`]] },
  water1: { text: "太陽下的水。", facts: s => [['now', `${M.temp1(2, s.c)}°`], ["在中午", `${M.THINGS1[2][1]}°`]] },
  sun2: { text: "中午的太陽直直照下來。", facts: () => [["在空曠的地面上", `${M.OPEN2}°`]] },
  shade2: { text: "遮陽棚擋住陽光。", facts: s => [['spot', M.cover2(s.c) > 0.5 ? 'shaded' : "在太陽下"]] },
  spot2: { text: "遮陽棚下的地方比較涼。", facts: s => [['now', `${M.ground2(s.c)}°`], ["在太陽下", `${M.OPEN2}°`], ["在陰影中", `${M.UNDER2}°`]] },
  sky3: { text: "天空每天都不一樣。", facts: s => [['now', M.KINDS3[M.kind3(s.c)]]] },
  therm3: { text: "溫度計告訴我們有多暖。", facts: s => [['now', `${M.TEMP3[M.KINDS3[M.kind3(s.c)]]}°`]] },
  chart4: { text: `${M.MONTH4} 的每一天各畫一個記號。`, facts: () => M.TALLY4.map(([n, d]) => [n, `${d}`]) },
  most4: { text: `${cap(M.most4)}的天數最多。`, facts: () => [['days', `${M.TALLY4.find(([n]) => n === M.most4)[1]}`]] },
  house5: { text: "暴風雨的時候,屋裡是安全的地方。", facts: () => [["進去", "暴風雨之前"]] },
  family5: { text: "他們聽到天氣預報,就做好了準備。", facts: s => [['where', M.inside5(s.c) > 0.9 ? 'inside' : "走進去"]] },
  storm5: { text: "烏雲、下雨和閃電。", facts: s => [['now', M.stage5(s.c)]] },
  forecast5: { text: "天氣預報告訴我們接下來的天氣。", facts: s => [['says', M.stage5(s.c)]] },
};

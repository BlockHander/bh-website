// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every color name and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "第2章", title: "色彩", sub: "原色、二次色、暖色和冷色",
    body: `
      <p class="lede"><b>色相環</b>把顏色排成一個圓,順序和彩虹一樣。</p>
      <p>這個色相環有 ${M.WHEEL.length} 種顏色:${list(M.WHEEL)}。然後又回到紅色。</p>
      <p>色相環可以幫助畫家混合顏料,也能幫忙挑出合得來的顏色。這裡的每個扇形會依序向前走。</p>`,
    cam: cam('open', 26, { el: 8 }), lit: 'w_red', look: {}, scene: 'open',
    fig: "色相環",
  },
  {
    kicker: "2.1 · K–2 年級", title: "原色", sub: "紅、黃、藍",
    body: `
      <p class="lede">顏料的<b>原色</b>是${list(M.PRIMARY)}。</p>
      <p>你沒辦法用別的顏料混出它們。要從它們開始。</p>
      <p>用這 ${M.PRIMARY.length} 種顏色,你可以混出許多其他顏色。所以畫家叫它們原色:它們是最先有的。</p>`,
    cam: cam('primary', 26, { dy: 0.2, el: 16 }), lit: 'drop', look: {}, scene: 'primary',
    fig: "三罐顏料",
  },
  {
    kicker: "2.2 · K–2 年級", title: "混合二次色", sub: "兩個原色混出一個新顏色",
    body: `
      <p class="lede">把兩個原色混在一起,就得到一個<b>二次色</b>。</p>
      <ul class="rules">
        ${M.MIXES.map(([a, b, s]) => `<li>${a} + ${b} = <b>${s}</b></li>`).join('\n        ')}
      </ul>
      <p>在色相環上,每個二次色都位在調出它的兩個原色中間。</p>
      <p>用顏料試試看:多加一點某一種顏色,混出來的顏色就會改變。多加一點黃色,會得到黃橙色。</p>`,
    cam: cam('mix', 32), lit: 'mix_green', look: {}, scene: 'mix',
    fig: "兩個原色混成一個間色",
  },
  {
    kicker: "2.3 · 1–3 年級", title: "暖色與冷色", sub: "色相環的兩半",
    body: `
      <p class="lede">色相環可以分成兩半。</p>
      <p><b>暖色</b>是${list(M.WARM)}。它們讓我們想到火和太陽。</p>
      <p><b>冷色</b>是${list(M.COOL)}。它們讓我們想到水、天空和樹葉。</p>
      <p>暖色可以讓畫面感覺熱烈或興奮。冷色可以讓畫面感覺平靜或寒冷。暖色看起來也像是往前凸出,冷色則像是往後退。</p>`,
    cam: cam('temp', 28), lit: 'warm', look: {}, scene: 'temp',
    fig: "暖色與冷色",
  },
  {
    kicker: "2.4 · 3–5 年級", title: "淡色與暗色", sub: "更亮和更暗",
    body: `
      <p class="lede">你可以讓一個顏色變亮或變暗。</p>
      <p>在顏色裡加<b>白色</b>,就得到<b>淡色</b>。粉紅色是紅色的淡色。</p>
      <p>在顏色裡加<b>黑色</b>,就得到<b>暗色</b>。深紅色是紅色的暗色。</p>
      <p>一個顏色有多亮或多暗,就是它的<b>明度</b>。這裡有紅色的 ${M.STEPS} 個淡色和 ${M.STEPS} 個暗色。每一步多加一點白色或黑色。</p>`,
    cam: cam('value', 34), lit: 'pure', look: {}, scene: 'value',
    fig: "紅色的淡色與暗色",
  },
  {
    kicker: "2.5 · 3–5 年級", title: "互補色", sub: "色相環上相對的顏色",
    body: `
      <p class="lede"><b>互補色</b>在色相環上正好面對面。</p>
      <ul class="rules">
        ${M.PAIRS.map(([a, b]) => `<li>${a}和${b}</li>`).join('\n        ')}
      </ul>
      <p>放在一起時,互補色會讓彼此看起來更鮮豔。藝術家用它們來讓某樣東西顯眼,像綠葉中的一隻紅鳥。</p>
      <p>每一對都是一個原色,加上由另外兩個原色混出來的二次色。</p>`,
    cam: cam('comp', 26), lit: 'pair', look: {}, scene: 'comp',
    fig: "正好在色相環的對面",
  },
];

// breakdowns, one per assembly in world.js
const hue = h => M.PRIMARY.includes(h)
  ? { text: `${h[0].toUpperCase() + h.slice(1)}:原色。`, facts: () => [['kind', 'primary'], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] }
  : { text: `${h[0].toUpperCase() + h.slice(1)}:二次色。`, facts: () => [["混合自", M.MIXES.find(m => m[2] === h).slice(0, 2).join(' + ')], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] };
export const PLATES = {
  ...Object.fromEntries(M.WHEEL.flatMap(h => [[`w_${h}`, hue(h)], [`c_${h}`, hue(h)]])),
  jars: { text: "顏料的三個原色。", facts: () => [['primaries', M.PRIMARY.join(', ')]] },
  drop: { text: "原色無法用別的顏料混出來。", facts: () => [["人數", `${M.PRIMARY.length}`]] },
  mixpage: { text: "每一列混合兩個原色。", facts: () => [['mixes', `${M.MIXES.length}`]] },
  ...Object.fromEntries(M.MIXES.map(([a, b, s]) => [`mix_${s}`, { text: `${a} + ${b} = ${s}.`, facts: () => [['mix', `${a} + ${b}`], ['makes', s]] }])),
  warm: { text: "色相環的暖色半邊。", facts: () => [['warm', M.WARM.join(', ')]] },
  cool: { text: "色相環的冷色半邊。", facts: () => [['cool', M.COOL.join(', ')]] },
  tints: { text: "紅色加了白色。", facts: () => [['tints', `${M.STEPS}`], ["得到", 'lighter']] },
  shades: { text: "紅色加了黑色。", facts: () => [['shades', `${M.STEPS}`], ["得到", 'darker']] },
  pure: { text: "紅色,什麼都沒加。", facts: () => [['hue', 'red']] },
  ring: { text: "一次一步。", facts: s => { const v = M.valueAt(s.c); return [['step', v > 0 ? `tint ${v}` : v < 0 ? `shade ${-v}` : 'red']]; } },
  pair: { text: "互補色在色相環上正好面對面。", facts: s => [['pair', M.PAIRS[M.compAt(s.c).k].join(' and ')]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every color name and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "第 2 章", title: "色彩", sub: "原色、间色、暖色和冷色",
    body: `
      <p class="lede"><b>色轮</b>把颜色按彩虹的顺序排成一个圆。</p>
      <p>这个色轮有 ${M.WHEEL.length} 种颜色：${list(M.WHEEL)}。然后又回到红色。</p>
      <p>色轮能帮助画家调颜料，选出搭配得好的颜色。这里的每个扇形轮流向前走。</p>`,
    cam: cam('open', 26, { el: 8 }), lit: 'w_red', look: {}, scene: 'open',
    fig: "色相环",
  },
  {
    kicker: "2.1 · K–2年级", title: "原色", sub: "红、黄和蓝",
    body: `
      <p class="lede">颜料的<b>原色</b>是${list(M.PRIMARY)}。</p>
      <p>你不能用别的颜料调出它们。你要从它们开始。</p>
      <p>用这 ${M.PRIMARY.length} 种颜色，你可以调出许多别的颜色。所以画家叫它们原色：它们是最先有的。</p>`,
    cam: cam('primary', 26, { dy: 0.2, el: 16 }), lit: 'drop', look: {}, scene: 'primary',
    fig: "三罐颜料",
  },
  {
    kicker: "2.2 · K–2年级", title: "调出间色", sub: "两种原色调出一种新颜色",
    body: `
      <p class="lede">把两种原色混在一起，就得到一种<b>间色</b>。</p>
      <ul class="rules">
        ${M.MIXES.map(([a, b, s]) => `<li>${a} + ${b} = <b>${s}</b></li>`).join('\n        ')}
      </ul>
      <p>在色轮上，每种间色都在调出它的两种原色中间。</p>
      <p>用颜料试一试：多加一点其中一种颜色，混出的颜色就会变。黄色多一点，就调出偏黄的橙色。</p>`,
    cam: cam('mix', 32), lit: 'mix_green', look: {}, scene: 'mix',
    fig: "两种原色混出一种间色",
  },
  {
    kicker: "2.3 · 1–3年级", title: "暖色和冷色", sub: "色轮的两半",
    body: `
      <p class="lede">色轮分成两半。</p>
      <p><b>暖色</b>是${list(M.WARM)}。它们让我们想到火和太阳。</p>
      <p><b>冷色</b>是${list(M.COOL)}。它们让我们想到水、天空和树叶。</p>
      <p>暖色能让一幅画显得热烈或兴奋。冷色能让它显得平静或寒冷。暖色还好像向前凑过来，冷色好像向后退。</p>`,
    cam: cam('temp', 28), lit: 'warm', look: {}, scene: 'temp',
    fig: "暖色与冷色",
  },
  {
    kicker: "2.4 · 3–5年级", title: "淡色和暗色", sub: "更浅和更深",
    body: `
      <p class="lede">你可以把一种颜色变浅或变深。</p>
      <p>在一种颜色里加<b>白色</b>，就得到<b>淡色</b>。粉红是红色的淡色。</p>
      <p>在一种颜色里加<b>黑色</b>，就得到<b>暗色</b>。深红是红色的暗色。</p>
      <p>一种颜色有多浅或多深，就是它的<b>明度</b>。这里有红色的 ${M.STEPS} 个淡色和 ${M.STEPS} 个暗色。每一步多加一点白色或黑色。</p>`,
    cam: cam('value', 34), lit: 'pure', look: {}, scene: 'value',
    fig: "红色的淡色和暗色",
  },
  {
    kicker: "2.5 · 3–5年级", title: "互补色", sub: "色轮上相对的颜色",
    body: `
      <p class="lede"><b>互补色</b>在色轮上正好面对面。</p>
      <ul class="rules">
        ${M.PAIRS.map(([a, b]) => `<li>${a}和${b}</li>`).join('\n        ')}
      </ul>
      <p>并排放在一起时，互补色会让彼此看起来更鲜亮。画家用它们让某样东西突出，比如绿叶丛中的一只红鸟。</p>
      <p>每一对都是一种原色，和由另外两种原色调出的间色。</p>`,
    cam: cam('comp', 26), lit: 'pair', look: {}, scene: 'comp',
    fig: "正好在色轮对面",
  },
];

// breakdowns, one per assembly in world.js
const hue = h => M.PRIMARY.includes(h)
  ? { text: `${h[0].toUpperCase() + h.slice(1)}：一种原色。`, facts: () => [['kind', 'primary'], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] }
  : { text: `${h[0].toUpperCase() + h.slice(1)}：一种间色。`, facts: () => [["调自", M.MIXES.find(m => m[2] === h).slice(0, 2).join(' + ')], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] };
export const PLATES = {
  ...Object.fromEntries(M.WHEEL.flatMap(h => [[`w_${h}`, hue(h)], [`c_${h}`, hue(h)]])),
  jars: { text: "颜料的三种原色。", facts: () => [['primaries', M.PRIMARY.join(', ')]] },
  drop: { text: "原色不能用别的颜料调出来。", facts: () => [["多少人", `${M.PRIMARY.length}`]] },
  mixpage: { text: "每一行调两种原色。", facts: () => [['mixes', `${M.MIXES.length}`]] },
  ...Object.fromEntries(M.MIXES.map(([a, b, s]) => [`mix_${s}`, { text: `${a} + ${b} = ${s}.`, facts: () => [['mix', `${a} + ${b}`], ['makes', s]] }])),
  warm: { text: "色轮暖色的一半。", facts: () => [['warm', M.WARM.join(', ')]] },
  cool: { text: "色轮冷色的一半。", facts: () => [['cool', M.COOL.join(', ')]] },
  tints: { text: "红色加白色。", facts: () => [['tints', `${M.STEPS}`], ["得到", 'lighter']] },
  shades: { text: "红色加黑色。", facts: () => [['shades', `${M.STEPS}`], ["得到", 'darker']] },
  pure: { text: "红色，什么都没加。", facts: () => [['hue', 'red']] },
  ring: { text: "一次一步。", facts: s => { const v = M.valueAt(s.c); return [['step', v > 0 ? `tint ${v}` : v < 0 ? `shade ${-v}` : 'red']]; } },
  pair: { text: "互补色在色轮上正好面对面。", facts: s => [['pair', M.PAIRS[M.compAt(s.c).k].join(' and ')]] },
};

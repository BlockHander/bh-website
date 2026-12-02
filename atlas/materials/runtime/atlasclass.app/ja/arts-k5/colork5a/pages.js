// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every color name and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "第2章", title: "色彩", sub: "原色、二次色、暖色、寒色",
    body: `
      <p class="lede"><b>色相環</b>は、色を虹の順に円にならべたものです。</p>
      <p>この色相環には${M.WHEEL.length}つの色があります：${list(M.WHEEL)}。そして、また赤にもどります。</p>
      <p>色相環は、絵の具をまぜたり、合う色を選んだりするのに役立ちます。ここでは、くさび形が1つずつ前に出ます。</p>`,
    cam: cam('open', 26, { el: 8 }), lit: 'w_red', look: {}, scene: 'open',
    fig: "色相環",
  },
  {
    kicker: "2.1 · K〜2年生", title: "原色", sub: "赤、黄、青",
    body: `
      <p class="lede">絵の具の<b>原色</b>は、${list(M.PRIMARY)}です。</p>
      <p>ほかの絵の具をまぜても、つくれません。ここから始めます。</p>
      <p>この${M.PRIMARY.length}つから、たくさんの色をまぜてつくれます。だから画家は「原」色とよびます。いちばんはじめの色だからです。</p>`,
    cam: cam('primary', 26, { dy: 0.2, el: 16 }), lit: 'drop', look: {}, scene: 'primary',
    fig: "絵の具が入った3つのびん",
  },
  {
    kicker: "2.2 · K〜2年生", title: "二次色をまぜる", sub: "2つの原色で、新しい色ができる",
    body: `
      <p class="lede">2つの原色をまぜると、<b>二次色</b>ができます。</p>
      <ul class="rules">
        ${M.MIXES.map(([a, b, s]) => `<li>${a} + ${b} = <b>${s}</b></li>`).join('\n        ')}
      </ul>
      <p>色相環では、二次色は、それをつくる2つの原色のあいだにあります。</p>
      <p>絵の具でためしてみましょう。片方の色を少し多くすると、できる色がかわります。黄色を多くすると、黄だいだい色になります。</p>`,
    cam: cam('mix', 32), lit: 'mix_green', look: {}, scene: 'mix',
    fig: "2つの原色で二次色ができる",
  },
  {
    kicker: "2.3 · 1〜3年生", title: "暖色と寒色", sub: "色相環の2つの半分",
    body: `
      <p class="lede">色相環は、2つの半分にわかれます。</p>
      <p><b>暖色</b>は、${list(M.WARM)}です。火や太陽を思い出させます。</p>
      <p><b>寒色</b>は、${list(M.COOL)}です。水や空、葉を思い出させます。</p>
      <p>暖色を使うと、絵は熱く、わくわくした感じになります。寒色を使うと、落ち着いた感じや、冷たい感じになります。また、暖色は前に出てくるように見え、寒色はしりぞいて見えます。</p>`,
    cam: cam('temp', 28), lit: 'warm', look: {}, scene: 'temp',
    fig: "暖色と寒色",
  },
  {
    kicker: "2.4 · 3〜5年生", title: "ティントとシェード", sub: "明るくする、暗くする",
    body: `
      <p class="lede">色は、明るくも暗くもできます。</p>
      <p>色に<b>白</b>を足すと、<b>ティント</b>になります。ピンクは、赤のティントです。</p>
      <p>色に<b>黒</b>を足すと、<b>シェード</b>になります。こい赤は、赤のシェードです。</p>
      <p>色の明るさ、暗さを<b>明度</b>といいます。ここには、赤のティントが${M.STEPS}つ、シェードが${M.STEPS}つあります。1段ごとに、白や黒を少しずつ足しています。</p>`,
    cam: cam('value', 34), lit: 'pure', look: {}, scene: 'value',
    fig: "赤のティントとシェード",
  },
  {
    kicker: "2.5 · 3〜5年生", title: "補色", sub: "色相環で向かい合う色",
    body: `
      <p class="lede"><b>補色</b>は、色相環のまっすぐ向かい側にある色どうしです。</p>
      <ul class="rules">
        ${M.PAIRS.map(([a, b]) => `<li>${a}と${b}</li>`).join('\n        ')}
      </ul>
      <p>となりにならべると、補色どうしは、おたがいをより鮮やかに見せます。緑の葉の中の赤い鳥のように、画家は何かを目立たせたいときに使います。</p>
      <p>どのペアも、原色1つと、残りの2つの原色からできる二次色の組み合わせです。</p>`,
    cam: cam('comp', 26), lit: 'pair', look: {}, scene: 'comp',
    fig: "色相環のまっすぐ向かい側",
  },
];

// breakdowns, one per assembly in world.js
const hue = h => M.PRIMARY.includes(h)
  ? { text: `${h[0].toUpperCase() + h.slice(1)}：原色。`, facts: () => [['kind', 'primary'], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] }
  : { text: `${h[0].toUpperCase() + h.slice(1)}：二次色。`, facts: () => [["まぜてできる", M.MIXES.find(m => m[2] === h).slice(0, 2).join(' + ')], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] };
export const PLATES = {
  ...Object.fromEntries(M.WHEEL.flatMap(h => [[`w_${h}`, hue(h)], [`c_${h}`, hue(h)]])),
  jars: { text: "絵の具の3つの原色。", facts: () => [['primaries', M.PRIMARY.join(', ')]] },
  drop: { text: "原色は、ほかの絵の具をまぜてもつくれません。", facts: () => [["人数", `${M.PRIMARY.length}`]] },
  mixpage: { text: "どの行も、2つの原色をまぜます。", facts: () => [['mixes', `${M.MIXES.length}`]] },
  ...Object.fromEntries(M.MIXES.map(([a, b, s]) => [`mix_${s}`, { text: `${a} + ${b} = ${s}.`, facts: () => [['mix', `${a} + ${b}`], ['makes', s]] }])),
  warm: { text: "色相環の暖色の半分。", facts: () => [['warm', M.WARM.join(', ')]] },
  cool: { text: "色相環の寒色の半分。", facts: () => [['cool', M.COOL.join(', ')]] },
  tints: { text: "赤に白を足したもの。", facts: () => [['tints', `${M.STEPS}`], ["でできる", 'lighter']] },
  shades: { text: "赤に黒を足したもの。", facts: () => [['shades', `${M.STEPS}`], ["でできる", 'darker']] },
  pure: { text: "赤に、何も足していないもの。", facts: () => [['hue', 'red']] },
  ring: { text: "1段ずつ。", facts: s => { const v = M.valueAt(s.c); return [['step', v > 0 ? `tint ${v}` : v < 0 ? `shade ${-v}` : 'red']]; } },
  pair: { text: "補色は、色相環のまっすぐ向かい側にあります。", facts: s => [['pair', M.PAIRS[M.compAt(s.c).k].join(' and ')]] },
};

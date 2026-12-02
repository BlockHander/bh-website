// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every hue and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const names = is => is.map(i => M.HUES[i]).join(', ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 2 章", title: "色彩理论", sub: "色轮、明度、配色方案和色温",
    body: `
      <p class="lede"><b>色轮</b>把色相按彩虹的顺序排成一个圆，让你能看出它们之间的关系。</p>
      <p>这是画家用的 ${M.N} 种色相的色轮。它的三种<b>原色</b>是 ${names(M.PRIMARY)}：你不能用其他颜料把它们混出来，但几乎所有其他色相都可以由它们混出来。</p>
      <p>色彩理论是一套有目的地选择颜色的工具：哪些颜色可以混合，哪些颜色互相冲突，哪些颜色让人感到平静，哪些颜色向前跳出来。</p>
    `,
    cam: cam('open', 42, { dy: 2.6, el: 8 }), lit: 'primaries', look: {}, scene: 'open',
    fig: "十二色相的色轮",
  },
  {
    kicker: '2.1', title: "原色、间色和复色", sub: "什么混出什么",
    body: `
      <p class="lede">把两种原色混在一起，就得到<b>间色</b>，在色轮上位于它们正中间。</p>
      ${tbl(['mix', 'makes'], M.MIXES.map(([a, b, c]) => [`${M.HUES[a]} + ${M.HUES[b]}`, M.HUES[c]]))}
      <p>把一种原色和它旁边的间色混合，就得到<b>复色</b>。它的名称里原色在前：${names(M.TERTIARY)}。</p>
      <p>这样就有 ${M.PRIMARY.length} 种原色、${M.SECONDARY.length} 种间色和 ${M.TERTIARY.length} 种复色：一共 ${M.N} 种色相。</p>
      <p>颜料的混合方式和光不同。屏幕用红、绿、蓝混合光；打印机用青、品红和黄的墨。画家的红、黄、蓝色轮，是美术教室里混合颜料时用的那一个。</p>
    `,
    cam: cam('mix', 40, { dy: 0.8 }), lit: 'mixed', look: {}, scene: 'mix',
    fig: "两种原色混出一种间色",
  },
  {
    kicker: '2.2', title: "明度：浅色、深色和灰调色", sub: "更亮、更暗、更灰",
    body: `
      <p class="lede">每种颜色还有一个<b>明度</b>：它有多亮或多暗。</p>
      <ul class="rules"><li><b>浅色（tint）：</b>色相加白。粉红是红色的浅色。</li><li><b>深色（shade）：</b>色相加黑。栗色是红色的深色。</li><li><b>灰调色（tone）：</b>色相加灰。它更暗淡、更安静。</li></ul>
      <p>这张图给红色加了 ${M.LEVELS.map(x => `${x * 100}%`).join(', ')} 的白色、黑色或灰色。</p>
      <p>纯色相的明度也各不相同。在色轮上，${M.HUES[M.LIGHTEST]} 最亮，${M.HUES[M.DARKEST]} 最暗。把一幅画拍成黑白照片，你看到的就只有它的明度。</p>
    `,
    cam: cam('value', 44, { dy: 2.4 }), lit: 'tints', look: {}, scene: 'value',
    fig: "红色的浅色、深色和灰调色",
  },
  {
    kicker: '2.3', title: "配色方案", sub: "哪些颜色搭配在一起的计划",
    body: `
      <p class="lede"><b>配色方案</b>是从色轮上选择颜色的计划。这张图每次都从 ${M.HUES[M.BASE]} 出发。</p>
      ${tbl(['scheme', "它选出什么", `from ${M.HUES[M.BASE]}`], M.SCHEMES.map(([n, d, f]) => [n, d, names(f(M.BASE))]))}
      <p><b>互补色</b>彼此相对。并排放在一起，它们会让对方看起来更亮，所以球队和标志常用它们。混在一起，它们会相互抵消，变成暗淡的棕色或灰色。</p>
      <p><b>邻近色</b>给人平静、自然的感觉，像日落或森林。<b>单色</b>配色是所有方案中最统一的。</p>
    `,
    cam: cam('schemes', 42, { dy: 2.2, el: 8 }), lit: 'picked', look: {}, scene: 'schemes',
    fig: "从红色出发的五种配色方案",
  },
  {
    kicker: '2.4', title: "暖色与冷色", sub: "色温、情绪和深度",
    body: `
      <p class="lede">色轮的一半让人感觉<b>温暖</b>，像火和太阳：${names(M.WARM)}。另一半让人感觉<b>凉爽</b>，像水和阴影：${names(M.COOL)}。</p>
      <p>暖色看起来<b>向前</b>；冷色看起来<b>向后</b>沉。风景画家就利用这一点：远处的山画得更偏蓝，而温暖的红色谷仓会从绿色的田野里跳出来。</p>
      <p>色温还决定情绪。暖色让人觉得有活力或愤怒；冷色让人觉得平静或悲伤。${M.HUES[5][0].toUpperCase() + M.HUES[5].slice(1)} 和 ${M.HUES[11]} 介于两者之间，可以偏向任何一边。</p>
    `,
    cam: cam('temp', 42, { dy: 2.4, az: 28, el: 10 }), lit: 'warm', look: {}, scene: 'temp',
    fig: "暖色向前，冷色向后",
  },
];

export const PLATES = {
  primaries: { text: "颜料的三种原色。它们在色轮上均匀分布。", facts: () => [['hues', names(M.PRIMARY)], ['spacing', `每隔 ${M.N / 3} 种色相`]] },
  secondaries: { text: "每种间色位于两种原色正中间，由它们混合而成。", facts: () => M.MIXES.map(([a, b, c]) => [M.HUES[c], `${M.HUES[a]} + ${M.HUES[b]}`]) },
  tertiaries: { text: "六种复色：一种原色和它相邻的间色，原色在前命名。", facts: () => [['count', `${M.TERTIARY.length}`], ['example', M.HUES[1]]] },
  paints: { text: "两种原色颜料，即将混合。", facts: s => { const [a, b] = M.MIXES[M.mixAt(s).k]; return [['paints', `${M.HUES[a]} and ${M.HUES[b]}`]]; } },
  mixed: { text: "它们的混合：色轮上位于它们之间的间色。", facts: s => { const [, , c] = M.MIXES[M.mixAt(s).k]; return [['makes', M.HUES[c]], ['kind', 'secondary']]; } },
  pure: { text: "红色，刚从颜料管里挤出来。", facts: () => [['added', 'nothing']] },
  tints: { text: "浅色：红色加白。明度变亮。", facts: () => M.LEVELS.map(o => [`${o * 100}% 白`, 'tint']) },
  shades: { text: "深色：红色加黑。明度变暗。", facts: () => M.LEVELS.map(o => [`${o * 100}% 黑`, 'shade']) },
  tones: { text: "灰调色：红色加灰。更暗淡，明度变化较小。", facts: () => M.LEVELS.map(o => [`${o * 100}% 灰`, 'tone']) },
  wheel2: { text: "十二色相的色轮，用来选出一种配色方案。", facts: () => [['hues', `${M.N}`], ["出发点", M.HUES[M.BASE]]] },
  picked: { text: "这个方案选出的色相。", facts: s => { const [n, , f] = M.SCHEMES[M.schemeAt(s).k]; return [['scheme', n], ['hues', names(f(M.BASE))]]; } },
  warm: { text: "色轮的暖色一半：看起来向你靠近。", facts: () => [['hues', names(M.WARM)]] },
  cool: { text: "冷色一半：看起来向后沉去。", facts: () => [['hues', names(M.COOL)]] },
  between: { text: "处在暖色和冷色交界处的两种色相。", facts: () => [['hues', `${M.HUES[5]}, ${M.HUES[11]}`]] },
};

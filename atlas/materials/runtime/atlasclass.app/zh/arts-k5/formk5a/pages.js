// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "第 3 章", title: "形体、空间和质感", sub: "占据空间的形状，以及东西摸起来的感觉",
    body: `
      <p class="lede">图形是平的。<b>形体</b>会占据空间。</p>
      <p>看这个圆。它变厚、变圆，成了一个<b>球体</b>，像一个皮球。正方形长成了<b>立方体</b>，像一块积木。</p>
      <p>这一章会学：形体、雕塑、物体周围的空间、怎样在平平的纸上表现近和远，以及质感，也就是一个表面摸起来的感觉。</p>`,
    cam: cam('open', 30, { el: 8 }), lit: 'sphere0', look: {}, scene: 'open',
    fig: "从图形到形体",
  },
  {
    kicker: "3.1 · K–2年级", title: "图形和形体", sub: "是平的，还是占据空间",
    body: `
      <p class="lede"><b>图形</b>有 ${M.SHAPE_DIMS} 个维度：高和宽。<b>形体</b>有 ${M.FORM_DIMS} 个：高、宽和<b>深度</b>。</p>
      <p>你可以把图形画在纸上。你可以把形体拿在手里转一转。</p>
      <p>上面每个平面图形，都和它下面的一个形体对应：${list(M.PAIRS.map(([s, f]) => `${s} and ${f}`))}。</p>
      <p>从侧面看圆锥，你看到的是三角形。从侧面看一个罐头，你看到的是长方形。</p>`,
    cam: cam('pairs', 34, { dy: 0.2 }), lit: 'cube', look: {}, scene: 'pairs',
    fig: "图形和它们的形体",
  },
  {
    kicker: "3.2 · 1–3年级", title: "雕塑", sub: "由形体做成的艺术",
    body: `
      <p class="lede"><b>雕塑</b>是由形体做成的艺术。它可以雕刻、搭建，或用黏土捏出来。</p>
      <p><b>圆雕</b>是独立站着的。你可以绕着它走一整圈，从每一面看都不一样。这一座叠了 ${list(M.ROUND)}。</p>
      <p><b>浮雕</b>从平平的背景上凸出来，像硬币上的图案。你主要从正面看它。</p>`,
    cam: cam('sculpt', 32, { dy: -0.3 }), lit: 'round', look: {}, scene: 'sculpt',
    fig: "圆雕与浮雕",
  },
  {
    kicker: "3.3 · 2–4年级", title: "正空间和负空间", sub: "形状，以及它周围的空间",
    body: `
      <p class="lede"><b>正形</b>是图形或物体本身。<b>负形</b>是它周围和各部分之间的空间。</p>
      <p>这里从一张卡片上剪下一颗星星。星星是正形。它留下的洞，连同周围的卡片，是负形。</p>
      <p>艺术家两样都看。有时候，物体之间的空间自己就构成一个形状，比如杯子和杯柄之间的空隙。</p>`,
    cam: cam('space', 30, { dx: 0.4 }), lit: 'positive', look: {}, scene: 'space',
    fig: "一颗星星和它留下的洞",
  },
  {
    kicker: "3.4 · 3–5年级", title: "在平平的纸上表现空间", sub: "遮挡、大小和位置",
    body: `
      <p class="lede">纸是平的，但画面可以看起来很深。艺术家用 ${M.CUES.length} 个小窍门。</p>
      <ul class="rules">
        <li><b>遮挡：</b>前面的东西会挡住后面东西的一部分。</li>
        <li><b>大小：</b>远处的东西画得更小。</li>
        <li><b>位置：</b>远处的东西画在纸面更高的地方，更靠近地平线。</li>
      </ul>
      <p>看这棵红色的树往后退。它变得更小、更高，远处的树还挡住了它。</p>`,
    cam: cam('depth', 32), lit: 'moving', look: {}, scene: 'depth',
    fig: "一棵往后退的树",
  },
  {
    kicker: "3.5 · K–5年级", title: "肌理", sub: "一个表面摸起来的感觉，或者看起来像摸起来的感觉",
    body: `
      <p class="lede"><b>质感</b>是一个表面摸起来的感觉：凹凸不平、光滑、粗糙、柔软。</p>
      <p><b>真实质感</b>是真的。你可以用手指摸到它，比如树皮、海绵，或者雕塑上的凸起。</p>
      <p><b>视觉质感</b>是画出来的。它只是看起来粗糙或毛茸茸。一摸，纸还是光滑的。</p>
      <p>这里有两块方砖有真实质感。第三块上画着线条：那是视觉质感。</p>`,
    cam: cam('texture', 33, { dy: -0.2, el: 14 }), lit: 'touch', look: {}, scene: 'texture',
    fig: "真实质感和视觉质感",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sphere0: { text: "圆加上深度：成了球体。", facts: s => [['depth', M.depth(s.c) < 0.5 ? 'little' : 'full'], ['dimensions', M.depth(s.c) < 0.5 ? `${M.SHAPE_DIMS}` : `${M.FORM_DIMS}`]] },
  cube0: { text: "正方形加上深度：成了立方体。", facts: () => [['faces', '6']] },
  ...Object.fromEntries(M.PAIRS.flatMap(([s, f]) => [
    [s, { text: `${s}：是平的。`, facts: () => [['dimensions', `${M.SHAPE_DIMS}`], ['form', f]] }],
    [f, { text: `${f}：它占据空间。`, facts: () => [['dimensions', `${M.FORM_DIMS}`], ['shape', s]] }]])),
  round: { text: "独立站着：可以绕着它走。", facts: () => [['forms', M.ROUND.join(', ')]] },
  relief: { text: "从平板上凸起的形体。", facts: () => [["观看角度", "正面"]] },
  positive: { text: "星星本身。", facts: () => [['space', 'positive']] },
  negative: { text: "洞和它周围的卡片。", facts: () => [['space', 'negative']] },
  picture: { text: "一张表现近和远的平面。", facts: () => [['tricks', M.CUES.join(', ')]] },
  trees: { text: "近的又大又低；远的又小又高。", facts: () => [["远处的大小", `近处的 ${Math.round(M.FAR_SCALE * 100)}%`]] },
  moving: { text: "同一棵树，往后退。", facts: s => [['now', M.away(s.c) > 0.5 ? 'far' : 'near']] },
  bumpy: { text: "你能摸到的凸起。", facts: () => [['texture', 'actual'], ["横向的凸起", `${M.BUMPS}`]] },
  ridged: { text: "你能摸到的凸棱。", facts: () => [['texture', 'actual']] },
  drawn: { text: "只是看起来粗糙的线条。", facts: () => [['texture', 'implied']] },
  touch: { text: "一根指尖在凸起上移动。", facts: () => [['feels', 'bumpy']] },
};

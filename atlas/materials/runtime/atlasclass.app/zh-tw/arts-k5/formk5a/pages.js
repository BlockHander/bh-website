// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "第 3 章", title: "形體、空間與質感", sub: "佔據空間的形體,以及物體摸起來的感覺",
    body: `
      <p class="lede">形狀是平的。<b>形體</b>會佔據空間。</p>
      <p>看看這個圓形。它變厚、變圓,成了<b>球體</b>,像一顆球。正方形長成了<b>立方體</b>,像一塊積木。</p>
      <p>這一章會學:形體、雕塑、物體周圍的空間、怎麼在平面的紙上表現近和遠,以及質感,也就是物體表面摸起來的感覺。</p>`,
    cam: cam('open', 30, { el: 8 }), lit: 'sphere0', look: {}, scene: 'open',
    fig: "從形狀到形體",
  },
  {
    kicker: "3.1 · K–2 年級", title: "形狀與形體", sub: "平的,或是佔據空間的",
    body: `
      <p class="lede"><b>形狀</b>有 ${M.SHAPE_DIMS} 個維度:高和寬。<b>形體</b>有 ${M.FORM_DIMS} 個:高、寬和<b>深度</b>。</p>
      <p>你可以把形狀畫在紙上。你可以把形體拿在手裡轉一轉。</p>
      <p>上面每個平面形狀,都對應下面的一個形體:${list(M.PAIRS.map(([s, f]) => `${s} and ${f}`))}。</p>
      <p>從側面看一個圓錐,你會看到三角形。從側面看一個罐子,你會看到長方形。</p>`,
    cam: cam('pairs', 34, { dy: 0.2 }), lit: 'cube', look: {}, scene: 'pairs',
    fig: "形狀和它們的形體",
  },
  {
    kicker: "3.2 · 1–3 年級", title: "雕塑", sub: "用形體做成的藝術",
    body: `
      <p class="lede"><b>雕塑</b>是用形體做成的藝術。它可以雕刻、搭建,或用黏土塑造。</p>
      <p><b>圓雕</b>是獨立站著的。你可以繞著它走一圈,從每一面看都不一樣。這一件疊了 ${list(M.ROUND)}。</p>
      <p><b>浮雕</b>是從平面的背景上凸出來,像硬幣上的圖案。你大多從正面看它。</p>`,
    cam: cam('sculpt', 32, { dy: -0.3 }), lit: 'round', look: {}, scene: 'sculpt',
    fig: "圓雕與浮雕",
  },
  {
    kicker: "3.3 · 2–4 年級", title: "正空間與負空間", sub: "形狀,以及它周圍的空間",
    body: `
      <p class="lede"><b>正空間</b>是形狀或物體本身。<b>負空間</b>是它周圍,以及它各部分之間的空間。</p>
      <p>這裡從一張卡片上剪出一顆星星。星星是正空間。它留下的洞,連同周圍的卡片,就是負空間。</p>
      <p>藝術家兩者都會看。有時候物體之間的空間會自己形成一個形狀,像杯子和杯耳之間的空隙。</p>`,
    cam: cam('space', 30, { dx: 0.4 }), lit: 'positive', look: {}, scene: 'space',
    fig: "一顆星星和它留下的洞",
  },
  {
    kicker: "3.4 · 3–5 年級", title: "在平面的紙上表現空間", sub: "重疊、大小與位置",
    body: `
      <p class="lede">紙是平的,但畫可以看起來有深度。藝術家用 ${M.CUES.length} 個小技巧。</p>
      <ul class="rules">
        <li><b>重疊:</b>前面的東西會遮住後面東西的一部分。</li>
        <li><b>大小:</b>遠的東西畫得比較小。</li>
        <li><b>位置:</b>遠的東西畫在紙上比較高的地方,比較靠近地平線。</li>
      </ul>
      <p>看看紅色的樹往後退。它變得越來越小、越來越高,遠處的樹還和它重疊。</p>`,
    cam: cam('depth', 32), lit: 'moving', look: {}, scene: 'depth',
    fig: "一棵往後退的樹",
  },
  {
    kicker: "3.5 · K–5 年級", title: "質感", sub: "表面摸起來的感覺,或是看起來像什麼感覺",
    body: `
      <p class="lede"><b>質感</b>是表面摸起來的感覺:凹凸不平、光滑、粗糙、柔軟。</p>
      <p><b>實際質感</b>是真的。你可以用手指摸到,像樹皮、海綿,或雕塑上的凸起。</p>
      <p><b>視覺質感</b>是畫出來的。它只是看起來粗糙或毛茸茸。摸一摸,紙其實是光滑的。</p>
      <p>這裡有兩塊磚有實際質感。第三塊上面畫了線條:這是視覺質感。</p>`,
    cam: cam('texture', 33, { dy: -0.2, el: 14 }), lit: 'touch', look: {}, scene: 'texture',
    fig: "實際質感與視覺質感",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sphere0: { text: "圓形加上深度:球體。", facts: s => [['depth', M.depth(s.c) < 0.5 ? 'little' : 'full'], ['dimensions', M.depth(s.c) < 0.5 ? `${M.SHAPE_DIMS}` : `${M.FORM_DIMS}`]] },
  cube0: { text: "正方形加上深度:立方體。", facts: () => [['faces', '6']] },
  ...Object.fromEntries(M.PAIRS.flatMap(([s, f]) => [
    [s, { text: `${s}:平的。`, facts: () => [['dimensions', `${M.SHAPE_DIMS}`], ['form', f]] }],
    [f, { text: `${f}:會佔據空間。`, facts: () => [['dimensions', `${M.FORM_DIMS}`], ['shape', s]] }]])),
  round: { text: "獨立站著:可以繞著它走。", facts: () => [['forms', M.ROUND.join(', ')]] },
  relief: { text: "從平板上凸起的形體。", facts: () => [["觀看位置", "正面"]] },
  positive: { text: "星星本身。", facts: () => [['space', 'positive']] },
  negative: { text: "洞,以及它周圍的卡片。", facts: () => [['space', 'negative']] },
  picture: { text: "一張表現近與遠的平面紙。", facts: () => [['tricks', M.CUES.join(', ')]] },
  trees: { text: "近的又大又低;遠的又小又高。", facts: () => [["遠處的大小", `是近處的 ${Math.round(M.FAR_SCALE * 100)}%`]] },
  moving: { text: "同一棵樹,往後退。", facts: s => [['now', M.away(s.c) > 0.5 ? 'far' : 'near']] },
  bumpy: { text: "你可以摸到的凸起。", facts: () => [['texture', 'actual'], ["橫向的凸起", `${M.BUMPS}`]] },
  ridged: { text: "你可以摸到的突脊。", facts: () => [['texture', 'actual']] },
  drawn: { text: "只是看起來粗糙的線條。", facts: () => [['texture', 'implied']] },
  touch: { text: "指尖滑過凸起。", facts: () => [['feels', 'bumpy']] },
};

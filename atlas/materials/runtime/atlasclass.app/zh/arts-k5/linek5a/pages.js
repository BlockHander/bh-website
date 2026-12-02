// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "第1章", title: "线条和形状", sub: "艺术家画下的第一批笔迹",
    body: `
      <p class="lede"><b>线</b>是一个运动的点留下的路径。</p>
      <p>把铅笔放在纸上，动一动。笔尖的那个点出去散步了。它走过的地方就是一条线。</p>
      <p>艺术家用线条画边缘、做出形状，还表现感受。每一幅画都从这里开始。</p>`,
    cam: cam('open', 32, { el: 8 }), lit: 'dot', look: {}, scene: 'open',
    fig: "一个点去散步",
  },
  {
    kicker: "1.1 · K–2年级", title: "线条的种类", sub: "直线、曲线、锯齿线、波浪线、螺旋线、断线",
    body: `
      <p class="lede">线条有很多种。这里有 ${M.KINDS.length} 种。</p>
      <ul class="rules">
        <li><b>直</b>线从不弯。</li>
        <li><b>曲</b>线弯得很平滑。</li>
        <li><b>锯齿</b>线有尖尖的拐角。</li>
        <li><b>波浪</b>线一上一下地弯，一次又一次。</li>
        <li><b>螺旋</b>线绕着一个中心卷起来。</li>
        <li><b>断</b>线停一下，又开始。</li>
      </ul>
      <p>线条还可以粗或细、长或短。试着把每一种都画一画。</p>`,
    cam: cam('kinds', 36, { dx: 0.4 }), lit: 'zigzag', look: {}, scene: 'kinds',
    fig: "六种线条",
  },
  {
    kicker: "1.2 · 1–3年级", title: "有感受的线条", sub: "线条的走向会改变它给人的感觉",
    body: `
      <p class="lede">线条指向的方向，能让一幅画有某种感受。</p>
      <p><b>水平</b>线是躺着的，像地面或平静的湖。它们给人平静、安歇的感觉。</p>
      <p><b>垂直</b>线是站着的，像树和高楼。它们给人高大、有力的感觉。</p>
      <p><b>斜</b>线是倾斜的。它们看起来好像会倒下或跑起来，所以给人运动、忙碌的感觉。</p>`,
    cam: cam('feel', 36, { dy: -0.6 }), lit: 'diagonal', look: {}, scene: 'feel',
    fig: "水平线、垂直线、斜线",
  },
  {
    kicker: "1.3 · K–2年级", title: "线条组成形状", sub: "一条合上的线，就成了一个形状",
    body: `
      <p class="lede">一条线回到出发的地方，就围成了一个<b>形状</b>。</p>
      <p>形状是平的。它有高和宽。它有里面和外面。</p>
      <p>这里一条线合上了 ${M.SHAPES.length} 次：${list(M.SHAPES.map(s => s[0]))}。</p>
      <p>圆没有直边。三角形有 ${M.SHAPES[2][1]}。正方形和长方形各有 ${M.SHAPES[1][1]}。</p>`,
    cam: cam('geo', 36), lit: 'triangle', look: {}, scene: 'geo',
    fig: "四条合上的线",
  },
  {
    kicker: "1.4 · 2–4年级", title: "几何形状和有机形状", sub: "量出来的形状和自由的形状",
    body: `
      <p class="lede">形状分成两大家族。</p>
      <p><b>几何</b>形状准确、规整，像${list(M.GEOMETRIC)}。你可以用直尺或圆规画出来。</p>
      <p><b>有机</b>形状自由、不规整，像${list(M.ORGANIC)}。它们是我们在大自然里看到的形状。</p>
      <p>很多作品两种都用。一幅城市的画里可能到处是几何形状；一幅花园的画里，则到处是有机形状。</p>`,
    cam: cam('organic', 34, { dx: 0.4 }), lit: 'traced', look: {}, scene: 'organic',
    fig: "两个形状家族",
  },
  {
    kicker: "1.5 · 3–5年级", title: "轮廓线", sub: "画出一样东西的边缘",
    body: `
      <p class="lede"><b>轮廓线</b>沿着一样东西的边缘走。</p>
      <p>画轮廓时，看着物体的边缘。让你的眼睛沿着它慢慢移动。让铅笔也用同样的方式、同样的速度移动。</p>
      <p>多看物体，少看纸。线可能会抖。没关系：轮廓画显示的是你看得有多仔细。</p>
      <p>里面的线，比如袖子的褶，也可以是轮廓线。</p>`,
    cam: cam('contour', 30, { dx: 0.3 }), lit: 'drawing', look: {}, scene: 'contour',
    fig: "沿着花瓶的边缘走",
  },
];

// breakdowns, one per assembly in world.js
const kind = k => ({ text: `${k}线。`, facts: () => [['kind', k], ["其中之一", `${M.KINDS.length} kinds`]] });
export const PLATES = {
  page0: { text: "纸：画画发生的空间。", facts: () => [['shape', 'rectangle']] },
  walk: { text: "点到现在为止走过的路径。", facts: s => [['drawn', `${Math.round(M.walk(s.c) * 100)}%`]] },
  dot: { text: "一个会移动的点。它走过的地方就是线。", facts: () => [['makes', "一条线"]] },
  page1: { text: "六条线，一条在另一条下面。", facts: () => [['lines', `${M.KINDS.length}`]] },
  ...Object.fromEntries(M.KINDS.map(k => [k, kind(k)])),
  horizontal: { text: "躺着，像地面。", facts: () => [['feels', M.FEEL[0][1]]] },
  vertical: { text: "站着，像一棵树。", facts: () => [['feels', M.FEEL[1][1]]] },
  diagonal: { text: "倾斜着，好像要倒下或跑起来。", facts: () => [['feels', M.FEEL[2][1]]] },
  page3: { text: "四条合上的线。", facts: () => [['shapes', `${M.SHAPES.length}`]] },
  ...Object.fromEntries(M.SHAPES.map(([k, n]) => [k, { text: `${k}：一条合上的线。`, facts: () => [["直边", `${n}`]] }])),
  geometric: { text: "准确的形状，是量出来的。", facts: () => [['examples', M.GEOMETRIC.join(', ')]] },
  organic: { text: "自由的形状，像大自然里的那些。", facts: () => [['examples', M.ORGANIC.join(', ')]] },
  traced: { text: "有机形状的边缘弯来弯去。", facts: () => [["直边", '0']] },
  vase: { text: "正在画的东西。", facts: () => [['form', "一个立体"]] },
  eye: { text: "慢慢地看着边缘。", facts: () => [["看着", "宾语"]] },
  drawing: { text: "一条沿着边缘走的线。", facts: s => [['traced', `${Math.round(M.contour(s.c) * 100)}%`]] },
};

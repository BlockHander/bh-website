// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const f = (x, n = 1) => x.toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const glass = { text: "你和世界之间有一块玻璃。把你看到的描在上面，你就得到一幅透视画。", facts: () => [["眼睛到玻璃", `${M.D} ft`], ["眼睛的高度", `${M.EYE} ft`]] };
const eye = { text: "一只眼睛，保持不动。透视画假定你是从一个固定的点看。", facts: () => [['height', `${M.EYE} ft`]] };

export const PAGES = [
  {
    kicker: "第 3 章", title: "画出空间", sub: "让平面的纸页看起来有深度",
    body: `
      <p class="lede">画是平的，但世界是有深度的。艺术家用几个小窍门让眼睛相信有空间。</p>
      <p>弄清它怎么起作用的最古老办法：站着不动，透过窗户看一个方块。把方块描在玻璃上。每个角落在它到你眼睛的连线穿过玻璃的地方。这块玻璃叫作<b>画面</b>。</p>
      <p>在图中，方块从玻璃后面 ${M.NEAR} 英尺滑到 ${M.FAR} 英尺。尽管方块的大小从未改变，它描出来的画却从 ${f(M.BOX * M.scaleAt(-M.NEAR), 2)} 英尺宽缩小到 ${f(M.BOX * M.scaleAt(-M.FAR), 2)} 英尺宽。</p>
      <p>1400 年代的意大利艺术家总结出这些规则，称为<b>线性透视</b>。本章先讲较简单的线索，然后是一点透视和两点透视，最后讲空气的效果。</p>
    `,
    cam: cam('open', 46, { dy: 3.6, az: 38, el: 14 }), lit: 'drawing', look: {}, scene: 'open',
    fig: "在画面上描一个方块",
  },
  {
    kicker: '3.1', title: "重叠、大小和位置", sub: "三个不需要尺子的线索",
    body: `
      <p class="lede">三根柱子，每根高 ${M.POST} 英尺，立在玻璃后面 ${M.POSTS.join(', ')} 英尺处。描到玻璃上，它们的样子很不一样：</p>
      ${tbl(['distance', "画出的高度"], M.POSTS.map(d => [`${d} ft`, `${f(M.drawnHeight(d), 2)} ft`]))}
      <ul class="rules"><li><b>大小：</b>越远的东西画得越小。</li><li><b>位置：</b>越远的东西（在视平线以下）画得在纸上越高，越靠近地平线。</li><li><b>遮挡：</b>近处的东西盖住远处东西的一部分。这是所有线索中最强的一个。</li></ul>
      <p>三个线索一起用，即使是人群或森林的快速速写，也显得有深度。<b>尺度</b>也由此而来：一个人画在小小的房子旁边，会像个巨人，除非把房子放得很远。</p>
    `,
    cam: cam('cues', 46, { dy: 3.6, az: 40, el: 12 }), lit: 'drawn', look: {}, scene: 'cues',
    fig: "描在玻璃上的三根柱子",
  },
  {
    kicker: '3.2', title: "一点透视", sub: "地平线上的一个灭点",
    body: `
      <p class="lede"><b>地平线</b>是你的视平线，横画在画面上。其上的<b>灭点</b>是笔直远离你的平行线看起来相交的地方，就像铁轨。</p>
      <p>在<b>一点透视</b>中，方块的正面正对着你，所以画成真正的正方形。它的深度边线，叫作<b>正交线</b>，全都通向同一个灭点。</p>
      <ul class="rules"><li>在地平线以下，你看到方块的顶面。</li><li>在地平线以上，你看到它的底面。</li><li>横跨地平线时，两面都看不到。</li></ul>
      <p>用它画正面看到的场景：走廊、道路、房间。</p>
    `,
    cam: cam('one', 46, { dy: 3 }), lit: 'vp1', look: {}, scene: 'one',
    fig: "一点透视中的一个方块",
  },
  {
    kicker: '3.3', title: "两点透视", sub: "一个角朝向你，两个灭点",
    body: `
      <p class="lede">把方块转过来，让一个角指向你，它的两组侧边就都向远处延伸。现在有<b>两个灭点</b>，都在地平线上。</p>
      <p>从最近的竖直边开始。从它的顶端和底端向每个灭点画引导线。选好两侧在哪里结束，画出它们的竖直边，然后把后面的角连到对面的灭点。</p>
      <p>竖直的边保持竖直。图中方块上升时，它在视平线以下你看到它的顶面，升到视平线以上后你看到它的底面。</p>
      <p>用它画街角的建筑。让两个灭点离得远一些，否则方块会显得被拉长。</p>
    `,
    cam: cam('two', 54, { dy: 3 }), lit: 'vp2', look: {}, scene: 'two',
    fig: "两点透视中的一个方块",
  },
  {
    kicker: '3.4', title: "空气透视", sub: "空气让远处的东西变浅、变蓝",
    body: `
      <p class="lede">空气并不是完全透明的。你和一样东西之间的空气越多，它改变这样东西的样子就越多。</p>
      <ul class="rules"><li>远处的东西明度<b>更浅</b>，<b>对比更弱</b>。</li><li>远处的东西看起来<b>更蓝</b>。</li><li>远处的东西<b>细节更少</b>，边缘更柔和。</li></ul>
      <p>这张图画了 ${M.RIDGES} 道山脊，从最近到最远，强度为 ${M.INK.map(x => `${Math.round(x * 100)}%`).join(', ')}。同一棵树在往后走的时候逐渐变浅。</p>
      <p>画家也把它叫作<b>空气透视</b>。看任何一张山的照片：远处的山脉都向天空的颜色褪去。</p>
    `,
    cam: cam('air', 56, { dy: 4, el: 8 }), lit: 'tree', look: {}, scene: 'air',
    fig: "山脊随距离变淡",
  },
];

export const PLATES = {
  glass_0: glass, eye_0: eye, glass_40: glass, eye_40: eye,
  box0: { text: `一个每边 ${M.BOX} 英尺的方块。它的大小从不改变。`, facts: s => [["在玻璃后面", `${f(M.boxDepth(s))} ft`]] },
  rays: { text: "从方块的每个角到眼睛的线。", facts: () => [['rays', "8 条，每个角一条"]] },
  drawing: { text: "描出的方块：每条光线穿过玻璃的地方。", facts: s => [["画出的宽度", `${f(M.BOX * M.scaleAt(-M.boxDepth(s)), 2)} ft`]] },
  posts: { text: `两根柱子，每根高 ${M.POST} 英尺。`, facts: () => M.POSTS.slice(0, 2).map(d => [`在后面 ${d} ft`, `画出 ${f(M.drawnHeight(d), 2)} ft`]) },
  walkerPost: { text: "同一根柱子，走离玻璃，再走回来。", facts: s => [['distance', `${f(M.walker(s))} ft`], ["画出的高度", `${f(M.drawnHeight(M.walker(s)), 2)} ft`]] },
  rays1: { text: "从移动的柱子的顶端和底端到眼睛的光线。当它走远时，光线靠拢。", facts: () => [['to', "眼睛"]] },
  drawn: { text: "画在玻璃上的柱子：越远的越小、越高，并被近处的挡住。", facts: () => M.POSTS.map(d => [`在后面 ${d} ft`, `高 ${f(M.drawnHeight(d), 2)} ft`]) },
  horizon1: { text: "地平线：视平线。", facts: () => [['always', "在观者眼睛的高度"]] },
  vp1: { text: "唯一的灭点。", facts: () => [['on', "视平线"]] },
  box1: { text: "正面朝向观者的方块。", facts: s => { const y = M.box1(s).y; return [["你看到它的", y + 3.2 < 0 ? 'top' : y > 0 ? 'bottom' : "只有正面"]]; } },
  orth1: { text: "正交线：从前面各个角到灭点的引导线。", facts: () => [["交于", "灭点"]] },
  horizon2: { text: "地平线，两个灭点都在上面。", facts: () => [["灭点", '2']] },
  vp2: { text: "两个灭点，分别在地平线的两端。", facts: () => [["左边的边通向", "左边的点"], ["右边的边通向", "右边的点"]] },
  box2: { text: "最近的角朝向观者的方块。", facts: s => [["你看到它的", M.seen(M.box2y(s))]] },
  guides2: { text: "从最近的边到灭点的引导线。", facts: () => [['lines', '4']] },
  ridges: { text: "四道山脊，每一道都比前一道更远。", facts: () => M.INK.map((x, i) => [`ridge ${i + 1}`, `${Math.round(x * 100)}%`]) },
  tree: { text: "一棵树，往后移动时变浅。", facts: s => [['strength', `${Math.round(100 * M.inkAt(M.walkerAir(s)))}%`]] },
};

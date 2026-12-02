// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const shapes = unit => [...unit].map(k => M.SHAPE_OF[k]).join(', ');

export const PAGES = [
  {
    kicker: "第 4 章", title: "图案、平衡和欣赏艺术", sub: "艺术家怎样安排一幅画，以及我们怎样谈论它",
    body: `
      <p class="lede">艺术家决定东西放在哪里。他们让一些东西重复，让另一些东西平衡，再让某一样东西突出。</p>
      <p>这里一个<b>图案</b>在生长：圆、正方形、圆、正方形。最新的一块是红色的。</p>
      <p>这一章先学图案、平衡和强调，然后学怎样看一件艺术作品，并谈谈它。</p>`,
    cam: cam('open', 38, { el: 8 }), lit: 'row0', look: {}, scene: 'open',
    fig: "一个图案，一块一块地长",
  },
  {
    kicker: "4.1 · K–2年级", title: "模式", sub: "会重复的东西",
    body: `
      <p class="lede"><b>图案</b>是会重复的东西：一个形状、一种颜色或一条线，一遍又一遍。</p>
      <p>重复的那一部分叫<b>单元</b>。蓝色括号把它标了出来。</p>
      <ul class="rules">
        <li><b>AB：</b>${shapes('AB')}，然后再来一遍。</li>
        <li><b>ABB：</b>${shapes('ABB')}，然后再来一遍。</li>
        <li><b>ABC：</b>${shapes('ABC')}，然后再来一遍。</li>
      </ul>
      <p>要找出下一个是什么，先找出单元。单元一结束，就重新开始。所以每一行都接着出现 ${M.SHAPE_OF.A}。</p>`,
    cam: cam('pattern', 31, { dx: -1.1 }), lit: 'next', look: {}, scene: 'pattern',
    fig: "三个图案，以及接下来是什么",
  },
  {
    kicker: "4.2 · 1–3年级", title: "对称", sub: "吻合的两半",
    body: `
      <p class="lede">当一半是另一半的镜像时，这样东西就有<b>对称</b>。</p>
      <p>沿着<b>对称轴</b>折起来，两半刚好重合。蝴蝶、人脸和叶子都接近对称。</p>
      <p>看红色的翅膀展开。它和蓝色的翅膀形状相同、斑点相同，只是翻了个面。</p>
      <p>两半吻合的画面有<b>对称式平衡</b>。它让人觉得平静、稳当。</p>`,
    cam: cam('sym', 26), lit: 'mirror', look: {}, scene: 'sym',
    fig: "一片翅膀展开，与另一片吻合",
  },
  {
    kicker: "4.3 · 3–5年级", title: "不对称平衡和放射式平衡", sub: "两半不一样，也能平衡",
    body: `
      <p class="lede">即使两半不一样，一幅画也可以让人觉得平衡。</p>
      <p><b>不对称平衡</b>像跷跷板一样起作用。靠近中间的大东西，可以平衡远处的小东西。这里大块重 ${M.BIG.w}，离中间 ${M.BIG.d} 步。小块重 ${M.SMALL.w}。它滑到 ${M.BALANCE_D} 步远的地方时，就平衡了。</p>
      <p><b>放射式平衡</b>从一个中心向外展开，像车轮的辐条或花的花瓣。这里 ${M.PETALS} 片相同的花瓣围着一个中心。</p>`,
    cam: cam('balance', 38, { dx: 0.2, dy: -0.6 }), lit: 'small', look: {}, scene: 'balance',
    fig: "一个跷跷板和一朵花",
  },
  {
    kicker: "4.4 · 3–5年级", title: "强调", sub: "你的眼睛最先去的地方",
    body: `
      <p class="lede"><b>强调</b>让艺术作品的某一部分突出。那一部分就是<b>视觉焦点</b>。</p>
      <p>这里有 ${M.GRID[0] * M.GRID[1]} 个相同的圆盘。然后其中一个变了颜色，还变大了。你的眼睛一下就落到了它身上。</p>
      <p>艺术家让某一样东西<b>与众不同</b>，就做出了视觉焦点：更亮的颜色、更大的尺寸、不同的形状，或者线条指向的地方。</p>`,
    cam: cam('emph', 28), lit: 'focal', look: {}, scene: 'emph',
    fig: "那个不一样的",
  },
  {
    kicker: "4.5 · K–5年级", title: "看艺术品", sub: "描述、分析、解读、评价",
    body: `
      <p class="lede">谈论艺术需要 ${M.STEPS.length} 步，一次一步。</p>
      <ol>
        ${M.STEPS.map(([k, q]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}:</b> ${q}</li>`).join('\n        ')}
      </ol>
      <p><b>描述</b>只说任何人都能看到的：一个红圆、两座蓝色的山、一座小房子。<b>分析</b>各部分是怎么安排的：太阳在右边高处，山互相遮挡。<b>解读</b>它可能表示什么，或给人什么感受：乡下安静的早晨。</p>
      <p>最后是<b>评价</b>，并从作品本身给出理由：“它让人觉得平静，因为形状很简单，线条大多是水平的。”</p>`,
    cam: cam('look', 32, { dy: -0.3 }), lit: 'steps', look: {}, scene: 'look',
    fig: "看的四个步骤",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  row0: { text: "一个图案：同一个单元，一遍又一遍。", facts: s => [['pieces', `${M.openShown(s.c)}`], ['unit', "圆、正方形"]] },
  units: { text: "每一行重复的单元。", facts: () => M.PATTERNS.map(u => [u, `${u.length} pieces`]) },
  next: { text: "单元一结束，就重新开始。", facts: () => M.PATTERNS.map(u => [u, M.SHAPE_OF[M.nextOf(u)]]) },
  ...Object.fromEntries(M.PATTERNS.map(u => [u.toLowerCase(), { text: `${u}图案，出现 ${M.REPEATS} 次。`, facts: () => [['unit', shapes(u)]] }])),
  left: { text: "一个对称形状的一半。", facts: () => [['spots', '2']] },
  mirror: { text: "同样的一半，沿着线翻过去。", facts: () => [['spots', '2'], ['matches', 'yes']] },
  line: { text: "对称轴：从这里折。", facts: () => [['halves', '2']] },
  seesaw: { text: "两边平衡时，就是水平的。", facts: s => [['tilt', Math.abs(M.tilt(s.c)) < 0.01 ? 'level' : "向左倾"]] },
  big: { text: "重，靠近中间。", facts: () => [['weight', `${M.BIG.w}`], ["出发", `${M.BIG.d}`]] },
  small: { text: "轻，离得更远。", facts: s => [['weight', `${M.SMALL.w}`], ["出发", M.smallD(s.c).toFixed(1)]] },
  radial: { text: "围绕一个中心排列的各部分。", facts: () => [['petals', `${M.PETALS}`]] },
  crowd: { text: "许多都一样：没有一个突出。", facts: () => [['discs', `${M.GRID[0] * M.GRID[1] - 1}`]] },
  focal: { text: "颜色和大小都不同：视觉焦点。", facts: () => [["区别在于", "颜色、大小"]] },
  artwork: { text: "一幅可以看的风景画。", facts: () => [['parts', "山、房子、太阳"]] },
  steps: { text: "描述、分析、解读、评价。", facts: s => [['now', M.STEPS[Math.max(M.stepNow(s.c), 0)][0]]] },
};

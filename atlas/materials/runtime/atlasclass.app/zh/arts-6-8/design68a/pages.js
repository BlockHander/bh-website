// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const dl = xs => `<ul class="rules">${xs.map(([k, v]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}:</b> ${v}.</li>`).join('')}</ul>`;

export const PAGES = [
  {
    kicker: "第1章", title: "设计的要素与原则", sub: "一件艺术作品的各个部分，以及它们是怎样安排的",
    body: `
      <p class="lede">每件艺术作品，从洞穴壁画到电子游戏海报，都是由同样的几个部分构成的。艺术家把它们叫作<b>美术要素</b>。</p>
      ${dl(M.ELEMENTS)}
      <p><b>设计原则</b>是艺术家安排这些要素的方式：让什么突出，重复什么，把重量放在哪里。本章依次讲其中五个：强调、统一与变化、对比、平衡和比例。</p>
      <p>懂得这些词有两个用处。你创作艺术时，可以有目的地计划。你观看艺术时，可以解释你看到了什么，以及它为什么成功。</p>
    `,
    cam: cam('open', 44, { dy: 1.6, el: 10 }), lit: 'e_color', look: {}, scene: 'open',
    fig: "七个要素",
  },
  {
    kicker: '1.1', title: "强调", sub: "焦点：眼睛最先看到的东西",
    body: `
      <p class="lede"><b>强调</b>让作品的某一部分突出。那个部分就是<b>焦点</b>。</p>
      <p>眼睛最先看向<b>不一样</b>的东西。在这张图里，有 ${M.CELLS - 1} 个圆盘是一样的，还有一个不一样。它依次用三种方式变得不同：</p>
      ${dl(M.WAYS.map(([k, v]) => [`by ${k}`, v]))}
      <p>画家用光、色彩和位置来做同样的事。焦点常常放在稍微偏离中心的地方，大约在三分之一处，这比正中心显得不那么呆板。</p>
      <p>一个焦点是清楚的。五样东西都在争着引起注意，就没有哪一样能赢。</p>
    `,
    cam: cam('emph', 46, { dy: 3.2 }), lit: 'focal', look: {}, scene: 'emph',
    fig: "让一个圆盘成为焦点",
  },
  {
    kicker: '1.2', title: "统一与变化", sub: "属于一体，又保持趣味",
    body: `
      <p class="lede"><b>统一</b>是作品的所有部分属于一体的感觉。<b>变化</b>是用差异来保持趣味。</p>
      <p>这张图把一个图案，一个方块，重复了 ${M.MOTIFS} 次。全都相同时，它是统一的，却很乏味。然后方块改变大小、旋转，其中一个变了颜色。它们仍然像一家人，因为它们有共同的形状。</p>
      <p>建立统一的方法：重复一种形状、颜色或线条；使用有限的色调；把东西对齐。增加变化的方法：改变大小、方向、颜色或质感。</p>
      <p>统一太多就无聊；变化太多就混乱。大多数出色的作品介于两者之间。</p>
    `,
    cam: cam('unity', 50, { dy: 2.6 }), lit: 'variant', look: {}, scene: 'unity',
    fig: "一个图案，先相同，后有变化",
  },
  {
    kicker: '1.3', title: "对比", sub: "强烈的差异，并排放在一起",
    body: `
      <p class="lede"><b>对比</b>是并排放在一起的两样东西之间的强烈差异：明与暗、大与小、粗糙与光滑、暖与冷。</p>
      <p>明度对比是最强的一种。<b>明度尺</b>从白到黑分成若干级；这一把有 ${M.STEPS} 级。图中的黑方块始终是黑色，而它后面的背景从白一步步变到黑。</p>
      <p>在白色背景上，方块离背景 ${M.contrastOf(0, M.FIG_STEP)} 级，显得很突出。在黑色背景上，它离背景 ${M.contrastOf(M.FIG_STEP, M.FIG_STEP)} 级，就消失了。</p>
      <p>这就是艺术家先检查明度的原因：眯起眼睛看一幅画，对比最强的部分就是视线落下的地方。</p>
    `,
    cam: cam('contrast', 44, { dy: 3.2 }), lit: 'figure', look: {}, scene: 'contrast',
    fig: "变化背景上的黑方块",
  },
  {
    kicker: '1.4', title: "天平", sub: "对称与不对称",
    body: `
      <p class="lede"><b>平衡</b>是视觉重量在作品中怎样分布，让任何一边都不会觉得要翻倒。</p>
      <p><b>对称</b>平衡把一边镜像到另一边，像蝴蝶一样：两个重量相同的形状，离中间的距离相同。它给人平静、正式的感觉。</p>
      <p><b>不对称</b>平衡用不同的东西，却仍然给人均衡的感觉，像跷跷板。一个小而深的形状，视觉重量比它的大小显示的更多，所以只要它离中心更远，就能平衡一个大而浅的形状。在这张图里，一边是 ${M.ASYM.big.w} × ${M.ASYM.big.d}，另一边是 ${M.ASYM.small.w} × ${M.ASYM.small.d}，结果都是 ${M.torque(M.ASYM.big)}。</p>
      <p>深的明度、鲜艳的颜色、细节和孤立都会增加视觉重量。不对称平衡通常显得更有活力。</p>
    `,
    cam: cam('balance', 46, { dy: 3 }), lit: 'right', look: {}, scene: 'balance',
    fig: "视觉重量的跷跷板",
  },
  {
    kicker: '1.5', title: "比例与尺度", sub: "部分与部分相比，大小与世界相比",
    body: `
      <p class="lede"><b>比例</b>是一个部分与另一个部分或与整体相比的大小。<b>尺度</b>是一样东西与我们预期的大小，或与人体相比的大小。</p>
      <p>艺术家用人体自己的头来度量身体。成年人的身高约为 <b>${M.HEADS} 个头长</b>（真实的人大约在 7 到 8 个之间）。眼睛位于头部大约<b>一半</b>的高度，比大多数初学者画的位置要低。</p>
      <p>有意打破比例也是一种工具。卡通给角色一个巨大的头，让他显得年幼或有趣。把日常物品做成巨大的雕塑，比如像桥一样大的勺子，因为它的尺度而让我们吃惊。</p>
    `,
    cam: cam('prop', 34, { dy: 3.8 }), lit: 'heads', look: {}, scene: 'prop',
    fig: "一个 7½ 个头长高的人物",
  },
];

export const PLATES = {
  ...Object.fromEntries(M.ELEMENTS.map(([k, v]) => [`e_${k}`, { text: `${k[0].toUpperCase() + k.slice(1)}: ${v}.`, facts: () => [['kind', "美术要素"]] }])),
  grid: { text: `${M.CELLS - 1} 个圆盘，全都相同。正因为相同，才能让一个不同的圆盘突出出来。`, facts: () => [['discs', `${M.CELLS - 1}`], ['size', "相同"], ['value', 'dark']] },
  focal: { text: "焦点：那个不同的圆盘。", facts: s => [["靠什么变得不同", M.WAYS[M.emphAt(s).k][0]], ['place', "偏离中心"]] },
  motif: { text: `一个方块重复了 ${M.MOTIFS} 次。重复是建立统一最简单的方法。`, facts: () => [['shape', 'square'], ['repeats', `${M.MOTIFS}`]] },
  variant: { text: "一块方块变了颜色，形状不变：统一的一家人里的变化。", facts: () => [['changes', 'color'], ['keeps', 'shape']] },
  scale7: { text: `一把 ${M.STEPS} 级的明度尺，从白到黑。`, facts: () => [['steps', `${M.STEPS}`], ['ends', "白与黑"]] },
  ground: { text: "背景（底）从白一步步变到黑，再变回来。", facts: s => [["背景级数", `${M.groundAt(s)} of ${M.STEPS - 1}`]] },
  figure: { text: "一个黑方块。它有多突出，取决于它后面的背景。", facts: s => [["它的级数", `${M.FIG_STEP}`], ["级之差", `${M.contrastOf(M.groundAt(s), M.FIG_STEP)}`]] },
  beam: { text: "画面的中心，画成跷跷板的支点。", facts: () => [["水平,当且仅当", "重量 × 距离相等"]] },
  left: { text: "左边：在不对称的布局里，是靠近中间的一个大而浅的形状。", facts: () => [["重量 × 距离", `${M.ASYM.big.w} × ${M.ASYM.big.d} = ${M.torque(M.ASYM.big)}`]] },
  right: { text: "右边：离中间很远的一个小而深的形状。", facts: () => [["重量 × 距离", `${M.ASYM.small.w} × ${M.ASYM.small.d} = ${M.torque(M.ASYM.small)}`]] },
  figure7: { text: `一个站立的成年人，约 ${M.HEADS} 个头长高。`, facts: () => [['height', `${M.HEADS} heads`], ['eyes', "头部一半高度处"]] },
  heads: { text: "把头当作尺子：在人物旁边叠起头来，检查它的比例。", facts: s => [['counted', `${M.headsAt(s)} heads`]] },
};

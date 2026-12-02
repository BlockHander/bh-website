// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const k = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第 6 章", title: "身体结构与感官", sub: "帮助生物生存的各个部分",
    body: `
      <p class="lede">每个生物都是由各个部分构成的。每个部分都有一项工作,帮助它生活、生长和繁衍后代。</p>
      <p>图中,水从植物的根往上爬,经过茎,到达叶子。后面的几页会看动物的身体内部,跟着光进入眼睛,还会看一个孩子接球。</p>`,
    cam: { target: [ST.plant, 1.4, 0], az: -14, el: 10, dist: 26 }, lit: 'flower1', look: {}, scene: 'plant',
    fig: "一株开花的植物",
  },
  {
    kicker: "6.1 · 4年级", title: "植物的各部分和它们的工作", sub: "根、茎、叶、花和刺",
    body: `
      <p class="lede">植物的各个部分合作,让它活下去。每个部分都有自己的工作。</p>
      ${rows(['part', "职责"], M.PLANT.map(([a, b]) => [cap(a), b]))}
      <p>看那蓝色的水。它从根进入,沿着茎向上,再流向叶子。有些部分是<b>外部</b>结构,比如刺和花。另一些在<b>内部</b>,比如茎里输送水的细小管道。</p>`,
    cam: { target: [ST.plant, 0.8, 0], az: 12, el: 8, dist: 26 }, lit: 'stem1', look: {}, scene: 'plant',
    fig: "水在植物里往上爬",
  },
  {
    kicker: "6.2 · 4年级", title: "动物的内部和外部", sub: "让身体运转的器官",
    body: `
      <p class="lede">动物的身体里面和外面都有各个部分。每个部分都帮助动物生存。</p>
      ${rows(['inside', "职责"], M.ORGANS.map(([a, b]) => [cap(a), b]))}
      <p>图中,红色的心脏在跳动,蓝色的肺里充满了空气。休息时,成年人的心脏每分钟跳大约 ${M.HEART.lo} 到 ${M.HEART.hi} 次。</p>
      <p>外部的部分也有帮助:${M.OUTSIDE.map(([a, b]) => `${a} ${b}`).join('; ')}。</p>`,
    cam: { target: [ST.body, 3.6, 0], az: -10, el: 6, dist: 28 }, lit: 'heart2', look: {}, scene: 'body',
    fig: "身体里的器官",
  },
  {
    kicker: "6.3 · 4年级", title: "我们怎样看见东西", sub: "光从物体上反射,进入我们的眼睛",
    body: `
      <p class="lede">当光从一个物体上反射,进入你的眼睛,你就看见了这个物体。</p>
      <p>台灯自己会发光。苹果不会。台灯的光照到苹果上,又反射出去。其中一部分光进入眼睛,所以眼睛看见了苹果。</p>
      <p>然后灯关了。没有光从苹果上反射,所以眼睛什么也看不见。这就是你在黑暗的房间里看不见东西的原因。</p>
      <p>光的速度非常快。它每秒大约传播 ${k(M.LIGHT_KM_S)} 千米。</p>`,
    cam: { target: [ST.see + 0.3, 2.4, 0], az: 0, el: 10, dist: 32 }, lit: 'light3', look: {}, scene: 'see',
    fig: "台灯、苹果、眼睛",
  },
  {
    kicker: "6.4 · 4年级", title: "感觉、大脑和反应", sub: "感觉到,想一想,然后行动",
    body: `
      <p class="lede">你的感觉器官收集信息。你的大脑理解这些信息,并决定怎么做。</p>
      <p>五种感觉是 ${M.SENSES.map(([a, b]) => `${a} (${b})`).join(', ')}。</p>
      <p>图中,眼睛看见了一个球。信息传到大脑。大脑给手臂发出信息,双手就接住了球。这一切用不了一秒钟。</p>
      <p>大脑还会<b>记忆</b>。多练习,你接得更快。在一次编造的课堂测试中,每试一次,掉落的尺子在被接住前下落得更少:</p>
      ${rows(['try', ...M.TRIES.map((_, i) => i + 1)], [["尺子下落的距离(厘米)", ...M.TRIES]])}`,
    cam: { target: [ST.react + 0.5, 2.4, 0], az: -14, el: 8, dist: 24 }, lit: 'nerves4', look: {}, scene: 'react',
    fig: "看见一个球并接住它",
  },
];

export const PLATES = {
  soil1: { text: "土壤储存水分,也托住根。", facts: () => [] },
  roots1: { text: `根:${M.PLANT[0][1]}。`, facts: () => [] },
  stem1: { text: `茎${M.PLANT[1][1]}。`, facts: () => [] },
  thorns1: { text: `刺${M.PLANT[4][1]}。`, facts: () => [] },
  leaves1: { text: `叶子${M.PLANT[2][1]}。`, facts: () => [] },
  flower1: { text: `花${M.PLANT[3][1]}。`, facts: () => [] },
  water1: { text: "土壤里的水,从根进入,沿茎向上流到叶子。", facts: () => [] },
  skin2: { text: `皮肤:${M.OUTSIDE[0][1]}。`, facts: () => [] },
  brain2: { text: `大脑${M.ORGANS[0][1]}。`, facts: () => [] },
  lungs2: { text: `肺${M.ORGANS[2][1]}。`, facts: () => [["图中的呼吸", `每分钟${M.perMinute(M.BREATH)}`]] },
  heart2: { text: `心脏${M.ORGANS[1][1]}。`, facts: () => [["休息时的成年人", `每分钟 ${M.HEART.lo}–${M.HEART.hi} 次`], ["见图中", `每分钟${M.perMinute(M.BEAT)}`]] },
  stomach2: { text: `胃${M.ORGANS[3][1]}。`, facts: () => [] },
  table3: { text: "一张放苹果的桌子。", facts: () => [] },
  lamp3: { text: "台灯自己会发光。", facts: s => [['lamp', M.lampOn(s.c) ? 'on' : 'off']] },
  apple3: { text: "苹果自己不发光。我们是靠从它上面反射的光看见它的。", facts: () => [] },
  eye3: { text: "只有苹果发出的光进入眼睛时,眼睛才看见苹果。", facts: s => [["看见苹果", M.lampOn(s.c) ? 'yes' : 'no']] },
  light3: { text: "台灯的光,从苹果上反射,进入眼睛。", facts: () => [['speed', `每秒约 ${k(M.LIGHT_KM_S)} 千米`]] },
  dark3: { text: "灯关了,没有光从苹果上反射,所以什么也看不见。", facts: () => [] },
  kid4: { text: "一个孩子正要接球。", facts: s => [['now', M.STEP(s.c)]] },
  eyes4: { text: "眼睛感觉到球飞过来。", facts: () => [] },
  arms4: { text: "大脑给手臂和双手发出信息,它们就动起来。", facts: () => [] },
  ball4: { text: "一个朝孩子扔过来的球。", facts: () => [] },
  nerves4: { text: "信息:从眼睛传到大脑,再从大脑传到手臂。", facts: s => [['now', M.STEP(s.c)]] },
};

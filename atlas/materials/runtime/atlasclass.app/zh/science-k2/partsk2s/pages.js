// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "第 5 章", title: "植物和动物的各个部分", sub: "帮助它们生存的身体部分",
    body: `
      <p class="lede">植物有各个部分。动物也有各个部分。</p>
      <p>每个部分都有自己的作用。这些部分帮助它得到所需的东西，保护自己的安全。</p>
      <p>看着植物长大。找一找它的${M.PARTS.length}个部分：${M.PARTS.map(p => p.name.toLowerCase()).join(', ')}。</p>`,
    cam: cam('open', 23, { dy: 0.9 }), lit: 'plant0', look: {}, scene: 'open',
    fig: "一株植物和它的各个部分",
  },
  {
    kicker: '5.1 · Grade 1', title: "植物的各个部分", sub: "每个部分有什么作用",
    body: `
      <p class="lede">植物的每个部分都有自己的作用。</p>
      <ul class="rules">${M.PARTS.map(p => `<li><b>${p.name}</b> ${p.job}.</li>`).join('')}</ul>
      <p>看看水。它从根进去，沿着茎往上走，再到叶子里。</p>`,
    cam: cam('plant', 23, { dy: 0.9 }), lit: 'water1', look: {}, scene: 'plant',
    fig: "水在植物里向上走",
  },
  {
    kicker: '5.2 · Grade 1', title: "动物的各个部分", sub: "用来活动、感知、保护自己",
    body: `
      <p class="lede">动物有帮助它们生存的身体部分。</p>
      <p>兔子有有力的<b>腿</b>，能跳也能跑。它有<b>眼睛</b>来看，有长长的<b>耳朵</b>来听。</p>
      <p>乌龟有硬硬的<b>壳</b>。危险来了，它就把头缩进壳里。</p>
      <p>翅膀、鳍、爪子和毛能帮助别的动物。</p>`,
    cam: cam('animal', 26, { dy: 1.0 }), lit: 'turtle2', look: {}, scene: 'animal',
    fig: "一只兔子和一只乌龟",
  },
  {
    kicker: "5.3 · 1年级", title: "向大自然学习", sub: "来自植物和动物的好主意",
    body: `
      <p class="lede">刺果是长满小钩子的种子外壳。</p>
      <p>小钩子会钩住动物的毛。种子就是这样被带到很远的地方。</p>
      <p>${M.IDEA_YEAR3}年，一位名叫乔治·德·梅斯特拉尔的人带着狗散步回家。狗的毛上粘满了刺果。</p>
      <p>他做了一种带子，一面是小钩子，另一面是小环。我们叫它<b>魔术贴</b>。你的鞋上可能就有！</p>`,
    cam: cam('burr', 26, { dy: 0.8 }), lit: 'burr3', look: {}, scene: 'burr',
    fig: "刺果和魔术贴",
  },
  {
    kicker: "5.4 · 1年级", title: "父母帮助孩子", sub: "叫喊和喂食",
    body: `
      <p class="lede">小鸟还不会自己找食物。</p>
      <p>${M.CHICKS4}只雏鸟张开嘴叫。鸟妈妈听到了。它带着食物飞回巢里。</p>
      <p>许多父母会喂养孩子，给它们保暖，保护它们的安全。幼小的动物需要帮助时，会哭或者叫。</p>`,
    cam: cam('nest', 24, { dy: 2.2, dx: 0.4 }), lit: 'parent4', look: {}, scene: 'nest',
    fig: "鸟妈妈喂雏鸟",
  },
  {
    kicker: "5.5 · 1年级", title: "像它们的父母", sub: "很像，但不完全一样",
    body: `
      <p class="lede">幼小的动物看起来很像它们的父母。</p>
      <p>这${M.PUPS5}只幼崽和它们的妈妈形状一样。它们有四条腿、一条尾巴和两只耳朵。</p>
      <p>但它们并不完全一样。一只毛色深。一只耳朵垂着。它们也比较小。</p>
      <p>幼小的植物和它们的亲代植物也是这样相像。</p>`,
    cam: cam('family', 25, { dy: 1.0, dx: -0.4 }), lit: 'young5', look: {}, scene: 'family',
    fig: "一位家长和它的孩子",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  soil0: { text: "根向下长进土壤里。", facts: () => [['roots', M.PARTS[0].job]] },
  plant0: { text: "每个部分都有自己的作用。", facts: s => [['part', M.PARTS[M.showPart0(s.c)].name], ['job', M.PARTS[M.showPart0(s.c)].job]] },
  roots1: { text: "根从土壤里吸收水。", facts: () => [['job', M.PARTS[0].job]] },
  plant1: { text: "茎、叶和花。", facts: () => M.PARTS.slice(1).map(p => [p.name.toLowerCase(), p.job]) },
  water1: { text: "水从根向上走到叶子。", facts: () => [['path', "根、茎、叶"]] },
  animal2: { text: "腿用来活动。眼睛用来看。耳朵用来听。", facts: () => [['legs', '4'], ['ears', "2 只，很长"]] },
  turtle2: { text: "硬壳保护它的安全。", facts: s => [['head', M.hide2(s.c) > 0.5 ? 'inside' : 'out']] },
  fur3: { text: "软软的毛。小钩子会钩住它们。", facts: () => [] },
  burr3: { text: "长着小钩子的种子外壳。", facts: s => [['stuck?', M.stick3(s.c) > 0.9 ? 'yes' : 'no']] },
  tape3: { text: "一面是钩子，另一面是小环。", facts: () => [['idea', `${M.IDEA_YEAR3}，来自刺果`]] },
  nest4: { text: "雏鸟待在巢里。", facts: () => [['chicks', `${M.CHICKS4}`]] },
  chicks4: { text: "它们张着嘴叫。", facts: s => [['now', M.beg4(s.c) ? 'calling' : 'fed']] },
  parent4: { text: "鸟妈妈把食物带来。", facts: () => [['food', "一条虫子"]] },
  parent5: { text: "长大了的动物。", facts: () => [['size', 'big']] },
  young5: { text: "像妈妈，但不完全一样。", facts: () => M.LITTER5.map((p, i) => [`young ${i + 1}`, `毛色${p.coat === 'dark' ? 'dark' : 'light'}，耳朵${p.ears === 'up' ? 'up' : 'flopped'}`]) },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "第 5 章", title: "植物與動物的各個部分", sub: "幫助它們活下去的各個部分",
    body: `
      <p class="lede">植物有各個部分。動物也有各個部分。</p>
      <p>每個部分都有它的工作。這些部分幫助它得到所需要的東西,也保護自己平安。</p>
      <p>看著植物長大。找找它的 ${M.PARTS.length} 個部分:${M.PARTS.map(p => p.name.toLowerCase()).join(', ')}。</p>`,
    cam: cam('open', 23, { dy: 0.9 }), lit: 'plant0', look: {}, scene: 'open',
    fig: "一株植物和它的各個部分",
  },
  {
    kicker: '5.1 · Grade 1', title: "植物的各個部分", sub: "每個部分做什麼",
    body: `
      <p class="lede">植物的每個部分都有一份工作。</p>
      <ul class="rules">${M.PARTS.map(p => `<li><b>${p.name}</b> ${p.job}.</li>`).join('')}</ul>
      <p>看看水。它從根進去,往上走過莖,再到葉子。</p>`,
    cam: cam('plant', 23, { dy: 0.9 }), lit: 'water1', look: {}, scene: 'plant',
    fig: "水在植物裡往上走",
  },
  {
    kicker: '5.2 · Grade 1', title: "動物的各個部分", sub: "用來移動、感覺、保護自己",
    body: `
      <p class="lede">動物有幫助它們活下去的各個部分。</p>
      <p>兔子有強壯的<b>腿</b>來跳和跑。它有<b>眼睛</b>來看,有長長的<b>耳朵</b>來聽。</p>
      <p>烏龜有硬硬的<b>殼</b>。危險來的時候,它把頭縮進殼裡。</p>
      <p>翅膀、鰭、爪子和毛皮,也幫助其他動物。</p>`,
    cam: cam('animal', 26, { dy: 1.0 }), lit: 'turtle2', look: {}, scene: 'animal',
    fig: "一隻兔子和一隻烏龜",
  },
  {
    kicker: "5.3 · 1 年級", title: "模仿大自然", sub: "來自植物和動物的點子",
    body: `
      <p class="lede">毛刺是一個長滿小鉤子的種子外殼。</p>
      <p>鉤子會鉤住動物的毛。種子就是這樣被帶到很遠的地方。</p>
      <p>在 ${M.IDEA_YEAR3} 年,一個叫喬治·德梅斯特拉爾(George de Mestral)的人帶著狗散步回家。狗的毛上黏滿了毛刺。</p>
      <p>他做了一種膠帶,一面是小鉤子,另一面是小圈圈。我們叫它<b>魔鬼氈</b>。你的鞋子上可能就有!</p>`,
    cam: cam('burr', 26, { dy: 0.8 }), lit: 'burr3', look: {}, scene: 'burr',
    fig: "毛刺和魔鬼氈",
  },
  {
    kicker: "5.4 · 1 年級", title: "爸媽幫助牠們的孩子", sub: "呼叫和餵食",
    body: `
      <p class="lede">小鳥還不會自己找食物。</p>
      <p>${M.CHICKS4} 隻小鳥張開嘴巴叫。鳥爸媽聽到了。牠帶著食物飛回巢裡。</p>
      <p>很多爸媽會餵孩子吃東西、讓牠們保暖、保護牠們平安。小動物需要幫忙的時候,會哭或叫。</p>`,
    cam: cam('nest', 24, { dy: 2.2, dx: 0.4 }), lit: 'parent4', look: {}, scene: 'nest',
    fig: "鳥爸媽餵小鳥",
  },
  {
    kicker: "5.5 · 1 年級", title: "像牠們的爸媽", sub: "很像,但不是完全一樣",
    body: `
      <p class="lede">小動物看起來很像牠們的爸媽。</p>
      <p>這 ${M.PUPS5} 隻小動物和牠們的爸媽有一樣的形狀。牠們有四條腿、一條尾巴和兩隻耳朵。</p>
      <p>但牠們不是完全一樣。有一隻毛色很深。有一隻耳朵垂垂的。牠們也比較小。</p>
      <p>小植物和牠們的植物爸媽,也是這樣相像。</p>`,
    cam: cam('family', 25, { dy: 1.0, dx: -0.4 }), lit: 'young5', look: {}, scene: 'family',
    fig: "一隻爸媽和牠的孩子",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  soil0: { text: "根向下長進土裡。", facts: () => [['roots', M.PARTS[0].job]] },
  plant0: { text: "每個部分都有一份工作。", facts: s => [['part', M.PARTS[M.showPart0(s.c)].name], ['job', M.PARTS[M.showPart0(s.c)].job]] },
  roots1: { text: "根從土裡吸收水。", facts: () => [['job', M.PARTS[0].job]] },
  plant1: { text: "莖、葉和花。", facts: () => M.PARTS.slice(1).map(p => [p.name.toLowerCase(), p.job]) },
  water1: { text: "水從根往上走到葉子。", facts: () => [['path', "根、莖、葉"]] },
  animal2: { text: "腿用來移動。眼睛用來看。耳朵用來聽。", facts: () => [['legs', '4'], ['ears', "2 隻,長的"]] },
  turtle2: { text: "硬硬的殼保護它平安。", facts: s => [['head', M.hide2(s.c) > 0.5 ? 'inside' : 'out']] },
  fur3: { text: "柔軟的毛。鉤子會鉤住它們。", facts: () => [] },
  burr3: { text: "一個長著小鉤子的種子外殼。", facts: s => [['stuck?', M.stick3(s.c) > 0.9 ? 'yes' : 'no']] },
  tape3: { text: "一面是鉤子,另一面是圈圈。", facts: () => [['idea', `${M.IDEA_YEAR3},來自毛刺`]] },
  nest4: { text: "小鳥待在巢裡。", facts: () => [['chicks', `${M.CHICKS4}`]] },
  chicks4: { text: "牠們張開嘴巴叫。", facts: s => [['now', M.beg4(s.c) ? 'calling' : 'fed']] },
  parent4: { text: "鳥爸媽帶來食物。", facts: () => [['food', "一隻蟲"]] },
  parent5: { text: "長大了的動物。", facts: () => [['size', 'big']] },
  young5: { text: "像爸媽,但不是完全一樣。", facts: () => M.LITTER5.map((p, i) => [`young ${i + 1}`, `${p.coat === 'dark' ? 'dark' : 'light'}的毛色,耳朵${p.ears === 'up' ? 'up' : 'flopped'}`]) },
};

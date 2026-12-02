// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;

export const PAGES = [
  {
    kicker: "第 3 章", title: "生物需要什么", sub: "为了活下去、长大",
    body: `
      <p class="lede">植物和动物是<b>生物</b>。它们需要一些东西才能活着。</p>
      <p>植物需要${list(M.PLANT_NEEDS)}。</p>
      <p>动物需要${list(M.ANIMAL_NEEDS)}。</p>
      <p>这里，兔子去池塘边喝水。</p>`,
    cam: cam('open', 24, { dy: 1.2 }), lit: 'plant0', look: {}, scene: 'open',
    fig: "一株植物和一只兔子",
  },
  {
    kicker: "3.1 · 幼儿园", title: "植物需要什么", sub: "水和光",
    body: `
      <p class="lede">全班用${M.DAYS1}天来测试两株植物。</p>
      <p>两株都有光。两株一开始都是${M.START1} cm 高。只有一株有水。</p>
      <table class="data"><tr><th>植物</th><td>有水</td><td>没水</td></tr><tr><th>${M.DAYS1}天后</th><td>${M.TALL1} cm</td><td>${M.SHORT1} cm，蔫了</td></tr></table>
      <p>植物需要<b>水</b>和<b>光</b>才能长大。它们不像我们一样吃食物。它们用光来制造自己的食物。</p>`,
    cam: cam('plants', 20, { dy: 2.0 }), lit: 'wet1', look: {}, scene: 'plants',
    fig: "浇了水和没浇水",
  },
  {
    kicker: "3.2 · 幼儿园", title: "动物需要什么", sub: "食物、水、空气和住所",
    body: `
      <p class="lede">动物需要<b>食物</b>。有的吃植物。有的吃别的动物。</p>
      <p>它们需要<b>水</b>来喝，需要<b>空气</b>来呼吸。</p>
      <p>许多动物需要<b>住所</b>，也就是一个安全的休息地方。这只兔子在洞穴里休息。</p>`,
    cam: cam('animals', 25, { dy: 0.9 }), lit: 'rabbit2', look: {}, scene: 'animals',
    fig: "食物、水和住所",
  },
  {
    kicker: "3.3 · 幼儿园", title: "生物会改变地方", sub: "根会顶，动物会挖",
    body: `
      <p class="lede">植物和动物能改变身边的土地。</p>
      <p>一棵树的根在人行道下面长得很粗。它们把人行道顶起来，还把它顶裂了。</p>
      <p>松鼠挖洞藏坚果。河狸咬断树，在小溪上筑水坝。</p>`,
    cam: cam('change', 25, { dy: 1.2, dx: -0.6 }), lit: 'roots3', look: {}, scene: 'change',
    fig: "树根和挖洞的松鼠",
  },
  {
    kicker: "3.4 · 幼儿园", title: "住的地方", sub: "需要都能得到满足的地方",
    body: `
      <p class="lede">动物住在能找到所需东西的地方。</p>
      <p>这里，太阳给草光。池塘给水。草是兔子的食物。</p>
      <ul class="rules">${M.LINKS4.map(([a, b, w]) => `<li>${a}给${b}${w}</li>`).join('')}</ul>
      <p>植物、动物和这个地方，都是连在一起的。</p>`,
    cam: cam('system', 28, { dy: 2.0 }), lit: 'links4', look: {}, scene: 'system',
    fig: "太阳、草、池塘和兔子",
  },
  {
    kicker: "3.5 · 幼儿园", title: "人可以帮忙", sub: "爱护土地、水和空气",
    body: `
      <p class="lede">人也会改变土地。我们可以做有帮助的改变。</p>
      <p><b>回收</b>罐子、瓶子和盒子。它们会被做成新的东西。</p>
      <p>种树。全班种了${M.TREES5}。树给动物提供家和食物。</p>
      <p>少用一点。刷牙的时候关掉水龙头。</p>`,
    cam: cam('help', 26, { dy: 1.2, dx: 0.4 }), lit: 'trees5', look: {}, scene: 'help',
    fig: "回收和种树",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: "给植物的光。", facts: () => [['gives', 'light']] },
  plant0: { text: "植物需要水、光、空气和生长的空间。", facts: () => M.PLANT_NEEDS.map(n => ['needs', n]) },
  pond0: { text: "给生物的水。", facts: () => [['gives', 'water']] },
  rabbit0: { text: "兔子需要食物、水、空气和住所。", facts: () => M.ANIMAL_NEEDS.map(n => ['needs', n]) },
  sun1: { text: "两株植物得到同样的光。", facts: () => [['light', 'both']] },
  wet1: { text: "这株植物有水也有光。", facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.wet1(s.c)} cm`]] },
  dry1: { text: "这株植物有光，但没有水。", facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.dry1(s.c)} cm`]] },
  grass2: { text: "草是兔子的食物。", facts: () => [['need', 'food']] },
  pond2: { text: "兔子在这里喝水。", facts: () => [['need', 'water']] },
  burrow2: { text: "一个安全的休息地方。", facts: () => [['need', 'shelter']] },
  rabbit2: { text: "兔子去它需要的东西所在的地方。", facts: s => [['now', M.where2(s.c)]] },
  tree3: { text: "树长在人行道旁边。", facts: () => [['changes', "人行道"]] },
  roots3: { text: "长大的根把人行道顶起来。", facts: s => [['lifted', M.lift3(s.c) > 0.5 ? 'yes' : "一点点"]] },
  squirrel3: { text: "松鼠挖洞藏坚果。", facts: () => [['changes', "地面"]] },
  sun4: { text: "太阳给草光。", facts: () => [['gives', 'light']] },
  grass4: { text: "草需要光和水。它是食物。", facts: () => [['gets', "光、水"], ['gives', 'food']] },
  pond4: { text: "给草和兔子的水。", facts: () => [['gives', 'water']] },
  rabbit4: { text: "兔子住在能找到所需东西的地方。", facts: () => [['gets', "食物、水"]] },
  links4: { text: "每个箭头表示什么给了谁。", facts: s => { const [a, b, w] = M.LINKS4[M.link4(s.c)]; return [['now', `${w}：${a}至${b}`]]; } },
  bin5: { text: "罐子、瓶子和盒子会被做成新的东西。", facts: s => [["在桶里", `${M.inBin5(s.c)}`]] },
  trees5: { text: "新树：给动物提供家和食物。", facts: () => [['planted', `${M.TREES5}`]] },
};

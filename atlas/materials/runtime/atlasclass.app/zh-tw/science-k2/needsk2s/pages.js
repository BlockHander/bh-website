// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;

export const PAGES = [
  {
    kicker: "第 3 章", title: "生物需要什麼", sub: "為了活下去、長大",
    body: `
      <p class="lede">植物和動物都是<b>生物</b>。它們需要一些東西才能活。</p>
      <p>植物需要${list(M.PLANT_NEEDS)}。</p>
      <p>動物需要${list(M.ANIMAL_NEEDS)}。</p>
      <p>在這裡,兔子去池塘喝水。</p>`,
    cam: cam('open', 24, { dy: 1.2 }), lit: 'plant0', look: {}, scene: 'open',
    fig: "一株植物和一隻兔子",
  },
  {
    kicker: "3.1 · 幼兒園", title: "植物需要什麼", sub: "水和光",
    body: `
      <p class="lede">全班用 ${M.DAYS1} 天測試兩株植物。</p>
      <p>兩株都有光。兩株一開始都是 ${M.START1} cm 高。只有一株有澆水。</p>
      <table class="data"><tr><th>植物</th><td>有水</td><td>沒有水</td></tr><tr><th>過了 ${M.DAYS1} 天</th><td>${M.TALL1} cm</td><td>${M.SHORT1} cm,垂下來了</td></tr></table>
      <p>植物需要<b>水</b>和<b>光</b>才能長大。它們不像我們一樣吃東西。它們用光來製造自己的養分。</p>`,
    cam: cam('plants', 20, { dy: 2.0 }), lit: 'wet1', look: {}, scene: 'plants',
    fig: "有澆水和沒澆水",
  },
  {
    kicker: "3.2 · 幼兒園", title: "動物需要什麼", sub: "食物、水、空氣和棲身的地方",
    body: `
      <p class="lede">動物需要<b>食物</b>。有些吃植物。有些吃別的動物。</p>
      <p>它們需要<b>水</b>來喝,也需要<b>空氣</b>來呼吸。</p>
      <p>很多動物需要<b>棲身處</b>,一個安全的地方可以休息。這隻兔子在洞穴裡休息。</p>`,
    cam: cam('animals', 25, { dy: 0.9 }), lit: 'rabbit2', look: {}, scene: 'animals',
    fig: "食物、水和棲身處",
  },
  {
    kicker: "3.3 · 幼兒園", title: "生物會改變地方", sub: "根會推,動物會挖",
    body: `
      <p class="lede">植物和動物可以改變它們四周的土地。</p>
      <p>樹根在人行道底下長粗。它們把人行道頂起來,還讓它裂開。</p>
      <p>松鼠挖洞來藏堅果。河狸咬斷樹木,在小溪上築水壩。</p>`,
    cam: cam('change', 25, { dy: 1.2, dx: -0.6 }), lit: 'roots3', look: {}, scene: 'change',
    fig: "樹根和正在挖洞的松鼠",
  },
  {
    kicker: "3.4 · 幼兒園", title: "住的地方", sub: "需要都能得到滿足的地方",
    body: `
      <p class="lede">動物住在找得到它們所需要東西的地方。</p>
      <p>在這裡,太陽給草光。池塘給水。草是兔子的食物。</p>
      <ul class="rules">${M.LINKS4.map(([a, b, w]) => `<li>${a}給${b}${w}</li>`).join('')}</ul>
      <p>植物、動物和這個地方是連在一起的。</p>`,
    cam: cam('system', 28, { dy: 2.0 }), lit: 'links4', look: {}, scene: 'system',
    fig: "太陽、草、池塘和兔子",
  },
  {
    kicker: "3.5 · 幼兒園", title: "人可以幫忙", sub: "愛護土地、水和空氣",
    body: `
      <p class="lede">人也會改變土地。我們可以做有幫助的改變。</p>
      <p><b>回收</b>罐子、瓶子和盒子。它們會被做成新的東西。</p>
      <p>種樹。一個班級種了 ${M.TREES5}。樹給動物家和食物。</p>
      <p>少用一點。刷牙的時候把水關掉。</p>`,
    cam: cam('help', 26, { dy: 1.2, dx: 0.4 }), lit: 'trees5', look: {}, scene: 'help',
    fig: "回收和種樹",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: "給植物的光。", facts: () => [['gives', 'light']] },
  plant0: { text: "植物需要水、光、空氣和長大的空間。", facts: () => M.PLANT_NEEDS.map(n => ['needs', n]) },
  pond0: { text: "給生物的水。", facts: () => [['gives', 'water']] },
  rabbit0: { text: "兔子需要食物、水、空氣和棲身處。", facts: () => M.ANIMAL_NEEDS.map(n => ['needs', n]) },
  sun1: { text: "兩株植物得到一樣多的光。", facts: () => [['light', 'both']] },
  wet1: { text: "這株植物有水也有光。", facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.wet1(s.c)} cm`]] },
  dry1: { text: "這株植物有光,但沒有水。", facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.dry1(s.c)} cm`]] },
  grass2: { text: "草是兔子的食物。", facts: () => [['need', 'food']] },
  pond2: { text: "兔子在這裡喝水。", facts: () => [['need', 'water']] },
  burrow2: { text: "一個安全的休息處。", facts: () => [['need', 'shelter']] },
  rabbit2: { text: "兔子會去有它所需要東西的地方。", facts: s => [['now', M.where2(s.c)]] },
  tree3: { text: "樹長在人行道旁邊。", facts: () => [['changes', "人行道"]] },
  roots3: { text: "長大的根把人行道頂起來。", facts: s => [['lifted', M.lift3(s.c) > 0.5 ? 'yes' : "一點點"]] },
  squirrel3: { text: "松鼠挖洞來藏堅果。", facts: () => [['changes', "地面"]] },
  sun4: { text: "太陽給草光。", facts: () => [['gives', 'light']] },
  grass4: { text: "草需要光和水。它是食物。", facts: () => [['gets', "光、水"], ['gives', 'food']] },
  pond4: { text: "給草和兔子的水。", facts: () => [['gives', 'water']] },
  rabbit4: { text: "兔子住在找得到它所需要東西的地方。", facts: () => [['gets', "食物、水"]] },
  links4: { text: "每一支箭頭都表示什麼東西去了哪裡。", facts: s => { const [a, b, w] = M.LINKS4[M.link4(s.c)]; return [['now', `${w}:${a} 到 ${b}`]]; } },
  bin5: { text: "罐子、瓶子和盒子會被做成新的東西。", facts: s => [["在回收桶裡", `${M.inBin5(s.c)}`]] },
  trees5: { text: "新的樹:給動物的家和食物。", facts: () => [['planted', `${M.TREES5}`]] },
};

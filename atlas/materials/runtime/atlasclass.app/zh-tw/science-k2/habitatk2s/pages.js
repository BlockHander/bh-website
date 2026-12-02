// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [ok, dry, dark] = M.TEST1;

export const PAGES = [
  {
    kicker: "第 8 章", title: "棲息地、種子與傳粉者", sub: "植物和動物互相幫忙",
    body: `
      <p class="lede">蜜蜂飛到花上,喝甜甜的花蜜。</p>
      <p>一種細細的粉末叫做<b>花粉</b>,會黏在蜜蜂身上。蜜蜂把它帶到下一朵花。</p>
      <p>蜜蜂得到食物。花得到花粉,就能結出種子。植物和動物互相幫忙。</p>`,
    cam: cam('open', 24, { dy: 2.0 }), lit: 'bee0', look: {}, scene: 'open',
    fig: "一隻蜜蜂拜訪三朵花",
  },
  {
    kicker: "8.1 · 2 年級", title: "植物長大需要什麼", sub: "一個公平的測試",
    body: `
      <p class="lede">植物需要水和光嗎?一個班級測試 ${M.TEST1.length} 株植物,測了 ${M.DAYS1} 天。</p>
      <p>三株一開始都是 ${M.START_CM} 公分高。每一株只有一件事不一樣。</p>
      <table class="data"><tr><th>植物</th>${M.TEST1.map(p => `<td>${p.name.toLowerCase()}</td>`).join('')}</tr><tr><th>第 ${M.DAYS1} 天(公分)</th>${M.TEST1.map(p => `<td>${p.cm}</td>`).join('')}</tr></table>
      <p>有水又有光的那株長到 ${ok.cm} 公分。${dry.name.toLowerCase()}的那株垂了下來。${dark.name.toLowerCase()}的那株長得又細又弱。</p>
      <p>植物需要<b>水</b>和<b>光</b>,才能長得好。</p>`,
    cam: cam('test', 25, { dy: 2.0 }), lit: 'plants1', look: {}, scene: 'test',
    fig: "三株植物,兩個星期",
  },
  {
    kicker: "8.2 · 2 年級", title: "種子怎麼旅行", sub: "風、毛和水",
    body: `
      <p class="lede">植物不會走路。但它的種子可以旅行。</p>
      <ul class="rules">${M.WAYS2.map(w => `<li>有些種子,像<b>${w.seed}</b>,${w.how}。</li>`).join('')}</ul>
      <p>動物也會幫忙。有些動物吃了果實,把種子丟在很遠的地方。</p>`,
    cam: cam('seeds', 27, { dy: 1.6 }), lit: 'wind2', look: {}, scene: 'seeds',
    fig: "種子用三種方式旅行",
  },
  {
    kicker: "8.3 · 2 年級", title: "花粉讓花結出種子", sub: "傳粉者的工作",
    body: `
      <p class="lede">許多花需要另一朵花的花粉,才能結出種子。</p>
      <p>蜜蜂在第一朵花那裡沾到花粉。它把花粉帶到第二朵花。然後第二朵花就能結出種子。</p>
      <p>會帶著花粉走的動物叫做<b>傳粉者</b>。蜜蜂、蝴蝶、蛾,還有一些鳥和蝙蝠都是傳粉者。</p>`,
    cam: cam('pollen', 22, { dy: 2.2 }), lit: 'bee3', look: {}, scene: 'pollen',
    fig: "花粉從一朵花到另一朵花",
  },
  {
    kicker: "8.4 · 2 年級", title: "棲息地", sub: "一個地方有很多種生物",
    body: `
      <p class="lede"><b>棲息地</b>是植物或動物居住的地方。</p>
      <p>一個班級數看到了幾種生物。在池塘裡:${M.POND4.join(', ')}。那是 ${M.POND4.length} 種。</p>
      <p>在草地上:${M.FIELD4.join(', ')}。那是 ${M.FIELD4.length} 種。</p>
      <p>每個棲息地都有很多種生物。每一種在那裡都得到它需要的東西。</p>`,
    cam: cam('habitat', 24, { dy: 1.6, dx: 0.4 }), lit: 'pond4', look: {}, scene: 'habitat',
    fig: "一座池塘和一片草地",
  },
  {
    kicker: "8.5 · 幼兒園到 2 年級", title: "做一隻模型蜜蜂", sub: "測試它怎麼運作",
    body: `
      <p class="lede">你可以做一個傳粉者的<b>模型</b>。</p>
      <p>在紙花上放 ${M.DOTS5} 點粉末。用毛茸茸的棒子碰它一下。再去碰第二朵花。</p>
      <p>有一次,棒子沾起了 ${M.STUCK5} 點。它在第二朵花上留下 ${M.LEFT5} 點。它的作用就像蜜蜂一樣!</p>
      <p>也試試光滑的棒子。哪一種移動的粉末比較多?</p>`,
    cam: cam('model', 22, { dy: 2.0 }), lit: 'stick5', look: {}, scene: 'model',
    fig: "用毛茸茸的棒子當模型蜜蜂",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  flowers0: { text: "花會製造甜甜的花蜜。蜜蜂來喝它。", facts: () => [['flowers', `${M.FLOWERS}`]] },
  bee0: { text: "它把花粉從一朵花帶到另一朵花。", facts: s => [["目前在", `flower ${M.visit(s.c).from + 1}`]] },
  plants1: { text: "每株植物只有一件事不一樣。", facts: s => M.TEST1.map((p, i) => [p.name.toLowerCase(), `${Math.round(M.height1(s.c, i))} cm`]) },
  box1: { text: "它讓其中一株植物照不到光。", facts: () => [['plant', dark.name.toLowerCase()]] },
  water1: { text: "有兩株植物得到水。", facts: () => [['watered', `${M.TEST1.filter(p => p.water).length} of ${M.TEST1.length}`]] },
  wind2: { text: "又輕又蓬鬆的種子被吹走。", facts: () => [["運送方式", "風"]] },
  fur2: { text: "鉤子勾住毛。種子就跟著走。", facts: () => [["運送方式", "一隻動物"]] },
  water2: { text: "椰子漂過大海,漂得很遠。", facts: () => [["運送方式", "水"]] },
  flower3: { text: "第二朵花需要第一朵花的花粉。", facts: () => [] },
  seeds3: { text: "花粉到了以後,種子就形成了。", facts: () => [['seeds', '6']] },
  bee3: { text: "一個傳粉者。", facts: s => [["運送花粉", M.U(s.c) < 0.5 ? 'yes' : "還剩一些"]] },
  pond4: { text: "水中的棲息地。", facts: () => [['kinds', `${M.POND4.length}`], ["生物", M.POND4.join(', ')]] },
  field4: { text: "陸地上的棲息地。", facts: () => [['kinds', `${M.FIELD4.length}`], ["生物", M.FIELD4.join(', ')]] },
  flowers5: { text: "紙花。粉末代表花粉。", facts: () => [["一開始的點數", `${M.DOTS5}`]] },
  stick5: { text: "毛茸茸的,像蜜蜂一樣。粉末會黏在上面。", facts: () => [["沾起的", `${M.STUCK5}`], ["留在第 2 朵花上的", `${M.LEFT5}`]] },
};

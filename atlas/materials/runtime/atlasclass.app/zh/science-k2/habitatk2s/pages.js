// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [ok, dry, dark] = M.TEST1;

export const PAGES = [
  {
    kicker: "第8章", title: "栖息地、种子与传粉者", sub: "植物和动物互相帮助",
    body: `
      <p class="lede">蜜蜂来到花上,是为了喝甜甜的花蜜。</p>
      <p>一种细细的粉末,叫<b>花粉</b>,会粘在蜜蜂身上。蜜蜂把它带到下一朵花上。</p>
      <p>蜜蜂得到了食物。花得到了花粉,这样它们就能结种子。植物和动物互相帮助。</p>`,
    cam: cam('open', 24, { dy: 2.0 }), lit: 'bee0', look: {}, scene: 'open',
    fig: "一只蜜蜂访问三朵花",
  },
  {
    kicker: "8.1 · 2年级", title: "植物生长需要什么", sub: "一次公平的测试",
    body: `
      <p class="lede">植物需要水和光吗?一个班级测试 ${M.TEST1.length} 株植物,测了 ${M.DAYS1} 天。</p>
      <p>三株一开始都是 ${M.START_CM} 厘米高。每一株只有一样东西不同。</p>
      <table class="data"><tr><th>植物</th>${M.TEST1.map(p => `<td>${p.name.toLowerCase()}</td>`).join('')}</tr><tr><th>第 ${M.DAYS1} 天(厘米)</th>${M.TEST1.map(p => `<td>${p.cm}</td>`).join('')}</tr></table>
      <p>有水和光的那株长到了 ${ok.cm} 厘米。${dry.name.toLowerCase()}的那株蔫了。${dark.name.toLowerCase()}的那株长得又细又弱。</p>
      <p>植物需要<b>水</b>和<b>光</b>才能长得好。</p>`,
    cam: cam('test', 25, { dy: 2.0 }), lit: 'plants1', look: {}, scene: 'test',
    fig: "三株植物,两周",
  },
  {
    kicker: "8.2 · 2年级", title: "种子怎样旅行", sub: "风、毛和水",
    body: `
      <p class="lede">植物不会走路。但它的种子可以旅行。</p>
      <ul class="rules">${M.WAYS2.map(w => `<li>有些种子,比如<b>${w.seed}</b>,${w.how}。</li>`).join('')}</ul>
      <p>动物也会帮忙。有些动物吃了果实,把种子丢在很远的地方。</p>`,
    cam: cam('seeds', 27, { dy: 1.6 }), lit: 'wind2', look: {}, scene: 'seeds',
    fig: "种子旅行的三种方式",
  },
  {
    kicker: "8.3 · 2年级", title: "花粉让花结出种子", sub: "传粉者的工作",
    body: `
      <p class="lede">许多花需要另一朵花的花粉才能结出种子。</p>
      <p>蜜蜂在第一朵花上沾上花粉。它把花粉带到第二朵花上。这样第二朵花就能结出种子了。</p>
      <p>带着花粉的动物叫<b>传粉者</b>。蜜蜂、蝴蝶、飞蛾,还有一些鸟和蝙蝠,都是传粉者。</p>`,
    cam: cam('pollen', 22, { dy: 2.2 }), lit: 'bee3', look: {}, scene: 'pollen',
    fig: "花粉从一朵花到另一朵花",
  },
  {
    kicker: "8.4 · 2年级", title: "栖息地", sub: "同一个地方有许多种生命",
    body: `
      <p class="lede"><b>栖息地</b>是植物或动物生活的地方。</p>
      <p>一个班级数一数他们看到的生物种类。在池塘里:${M.POND4.join(', ')}。一共 ${M.POND4.length} 种。</p>
      <p>在田野里:${M.FIELD4.join(', ')}。一共 ${M.FIELD4.length} 种。</p>
      <p>每个栖息地都有许多种生物。每一种在那里都能得到它需要的东西。</p>`,
    cam: cam('habitat', 24, { dy: 1.6, dx: 0.4 }), lit: 'pond4', look: {}, scene: 'habitat',
    fig: "一个池塘和一片田野",
  },
  {
    kicker: "8.5 · 幼儿园至2年级", title: "做一只模型蜜蜂", sub: "试试它是怎么工作的",
    body: `
      <p class="lede">你可以做一个传粉者的<b>模型</b>。</p>
      <p>在一朵纸花上放 ${M.DOTS5} 点粉末。用一根毛茸茸的棒子碰一碰它。再去碰第二朵花。</p>
      <p>有一次,棒子沾起了 ${M.STUCK5} 点。它在第二朵花上留下了 ${M.LEFT5} 点。它就像蜜蜂一样!</p>
      <p>也试试光滑的棒子。哪一根带走的粉末更多?</p>`,
    cam: cam('model', 22, { dy: 2.0 }), lit: 'stick5', look: {}, scene: 'model',
    fig: "毛茸茸的棒子,当作模型蜜蜂",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  flowers0: { text: "花会产生甜甜的花蜜。蜜蜂来喝它。", facts: () => [['flowers', `${M.FLOWERS}`]] },
  bee0: { text: "它把花粉从一朵花带到另一朵花。", facts: s => [["当前：", `flower ${M.visit(s.c).from + 1}`]] },
  plants1: { text: "每株植物只有一样东西不同。", facts: s => M.TEST1.map((p, i) => [p.name.toLowerCase(), `${Math.round(M.height1(s.c, i))} cm`]) },
  box1: { text: "它把光挡在一株植物之外。", facts: () => [['plant', dark.name.toLowerCase()]] },
  water1: { text: "有两株植物得到了水。", facts: () => [['watered', `${M.TEST1.filter(p => p.water).length} of ${M.TEST1.length}`]] },
  wind2: { text: "轻轻的、蓬松的种子被风吹走。", facts: () => [["运载工具", "风"]] },
  fur2: { text: "钩子钩住毛。种子就搭了便车。", facts: () => [["运载工具", "动物"]] },
  water2: { text: "椰子漂过大海,漂得很远。", facts: () => [["运载工具", "水"]] },
  flower3: { text: "第二朵花需要第一朵花的花粉。", facts: () => [] },
  seeds3: { text: "花粉到达以后,种子就形成了。", facts: () => [['seeds', '6']] },
  bee3: { text: "一个传粉者。", facts: s => [["搬运花粉", M.U(s.c) < 0.5 ? 'yes' : "还剩一些"]] },
  pond4: { text: "水里的栖息地。", facts: () => [['kinds', `${M.POND4.length}`], ["生物", M.POND4.join(', ')]] },
  field4: { text: "陆地上的栖息地。", facts: () => [['kinds', `${M.FIELD4.length}`], ["生物", M.FIELD4.join(', ')]] },
  flowers5: { text: "纸花。粉末代替花粉。", facts: () => [["开始时的点数", `${M.DOTS5}`]] },
  stick5: { text: "毛茸茸的,像蜜蜂一样。粉末会粘在上面。", facts: () => [["沾起的点数", `${M.STUCK5}`], ["留在第 2 朵花上的点数", `${M.LEFT5}`]] },
};

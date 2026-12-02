// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const cap = s => s[0].toUpperCase() + s.slice(1);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 10 章", title: "地球圈层与水", sub: "陆地、水、空气和生命在一起",
    body: `
      <p class="lede">地球有四个大的部分,叫作<b>圈层</b>:陆地、水、空气和生物。</p>
      <p>它们不是各自分开的。雨从空气中落到陆地上。植物在土壤里生长,吸收水分。鱼在海洋里游。每个圈层都在不断地改变其他圈层。</p>`,
    cam: { target: [ST.spheres, 1.2, 0], az: -10, el: 12, dist: 46 }, lit: 'hydro1', look: {}, scene: 'spheres',
    fig: "地球的一个切片",
  },
  {
    kicker: "10.1 · 5年级", title: "地球的四个圈层", sub: "岩石、水、空气和生命",
    body: `
      <p class="lede">科学家把地球分成四个圈层:</p>
      ${rows(['sphere', "它是什么"], M.SPHERES.map(([n, d]) => [`<b>${cap(n)}</b>`, d]))}
      <p>云属于水圈,因为它由微小的水滴组成。树属于生物圈。它生长的土壤属于岩石圈。</p>`,
    cam: { target: [ST.spheres, 1.2, 0], az: 14, el: 14, dist: 44 }, lit: 'geo1', look: {}, scene: 'spheres',
    fig: "四个圈层",
  },
  {
    kicker: "10.2 · 5年级", title: "圈层一起发挥作用", sub: "每一个都会改变其他圈层",
    body: `
      <p class="lede">各个圈层互相影响。下面是一些例子:</p>
      <ul class="rules">${M.LINKS.map(([a, b, d]) => `<li><b>${cap(a)}和${b}:</b>${d}。</li>`).join('')}</ul>
      <p>图中,雨水沿着山坡流下,把沙子(红色)带到底部,堆积起来。一棵树的根长进裂缝,慢慢把岩石撑成两半。</p>`,
    cam: { target: [ST.interact - 1, 2, 0], az: 8, el: 12, dist: 42 }, lit: 'sand2', look: {}, scene: 'interact',
    fig: "雨、沙子和一条根",
  },
  {
    kicker: "10.3 · 5年级", title: "地球的水在哪里", sub: "几乎全是咸的",
    body: `
      <p class="lede">地球上大约 ${M.SALTY_PCT}% 的水是咸的。只有 ${M.ALL[2][1]}% 是淡水,而且其中大部分是冰冻的。</p>
      ${rows(["地球的全部水", 'share'], M.ALL.map(([n, p]) => [cap(n), `${p}%`]))}
      ${rows(["淡水", 'share'], M.FRESH.map(([n, p]) => [cap(n), `${p}%`]))}
      <p>想象把地球上所有的水装进一个 ${M.BOTTLE / 1000} 升(${M.BOTTLE} 毫升)的瓶子里。只有 ${M.FRESH_ML} 毫升是淡水,其中大约 ${M.ICE_ML} 毫升是冰。湖泊、河流、沼泽、湿润的土壤、空气和冻土加在一起大约是 ${M.SURFACE_ML} 毫升:只有几滴。</p>
      <p class="small">各部分所占比例来自美国地质调查局水科学学校,参照格莱克(1996)。</p>`,
    cam: { target: [ST.water, 0.4, 0], az: 0, el: 6, dist: 44 }, lit: 'fresh3', look: {}, scene: 'water',
    fig: "所有的水，再到淡水部分",
  },
  {
    kicker: "10.4 · 5年级", title: "保护地球的资源", sub: "人们和城镇能做什么",
    body: `
      <p class="lede">人们每天都在使用土地、水和空气。社区用科学来保护它们。</p>
      <ul class="rules">${M.ACTIONS.map(([a, d]) => `<li><b>${cap(a)}:</b> ${d}.</li>`).join('')}</ul>
      <p>小小的改变也能积少成多。假设淋浴每分钟用 ${M.SHOWER.perMin} 升水(编造的数字)。${M.SHOWER.long} 分钟的淋浴用 ${M.LONG_L} 升。${M.SHOWER.short} 分钟的淋浴用 ${M.SHORT_L} 升,节约 ${M.SAVED_L} 升。一周每天都这样,就是 ${M.SAVED_WEEK} 升。</p>`,
    cam: { target: [ST.protect + 1, 2, 0], az: -10, el: 12, dist: 38 }, lit: 'short4', look: {}, scene: 'protect',
    fig: "两次淋浴用的水",
  },
];

export const PLATES = {
  geo1: { text: "岩石圈:岩石、土壤和沙子,一直到地球炽热的中心。", facts: () => [] },
  hydro1: { text: "水圈:海洋,加上每一条河、每一个湖、每一朵云、每一座冰川和每一滴地下水。", facts: () => [['salty', `${M.SALTY_PCT}%`], ['fresh', `${M.ALL[2][1]}%`]] },
  atmo1: { text: "大气圈:包围着地球的空气,天气和云都发生在这里。", facts: () => [] },
  bio1: { text: "生物圈:每一个生物,从树和人到海里的鱼。", facts: () => [] },
  hill2: { text: "一座由岩石和土壤组成的山丘,每下一次雨就被磨损一点。", facts: () => [] },
  rain2: { text: "空气中落下的雨沿着山坡流成小溪。水塑造着陆地。", facts: s => [['raining', M.raining(s.c) > 0.3 ? 'yes' : 'no']] },
  sand2: { text: "被水带着走的沙子。水流变慢的地方,它就沉下来,堆积起来。", facts: () => [] },
  rock2: { text: "被一条正在生长的根撑裂的岩石。生物也会改变陆地。", facts: s => [['split', `已传播 ${Math.round(M.crack(s.c) * 100)}%`]] },
  tree2: { text: "一棵树,它的根长进了岩石的裂缝。", facts: () => [] },
  ocean3: { text: "海洋:是咸的,所以我们不能喝这种水。", facts: () => [['share', `${M.ALL[0][1]}%`]] },
  salty3: { text: "咸的地下水和咸水湖。", facts: () => [['share', `${M.ALL[1][1]}%`]] },
  fresh3: { text: "地球上所有的淡水：只占总量的一小片。", facts: () => [['share', `${M.ALL[2][1]}%`], ["在 1 L 的瓶子中", `${M.FRESH_ML} mL`]] },
  ice3: { text: "冰盖和冰川:是淡水,但是冰冻的。", facts: () => [["淡水所占的比例", `${M.FRESH[0][1]}%`], ["在瓶子里", `约 ${M.ICE_ML} mL`]] },
  ground3: { text: "淡的地下水,在地下。水井能打到它。", facts: () => [["淡水所占的比例", `${M.FRESH[1][1]}%`]] },
  surface3: { text: "湖泊、河流、沼泽、湿润的土壤、空气和冻土:不是冰也不是地下水的淡水。", facts: () => [["淡水所占的比例", `${M.FRESH[2][1]}%`], ["在瓶子里", `约 ${M.SURFACE_ML} mL`]] },
  zoom3: { text: 'The right column is the fresh-water sliver, stretched to full height.', facts: () => [] },
  floor4: { text: "一个家,一家人在这里决定用多少水。", facts: () => [] },
  long4: { text: `一次 ${M.SHOWER.long} 分钟的淋浴(编造的数字)。`, facts: () => [["用掉的水", `${M.LONG_L} L`]] },
  short4: { text: `一次 ${M.SHOWER.short} 分钟的淋浴:同样的淋浴,时间短了一半。`, facts: () => [["用掉的水", `${M.SHORT_L} L`]] },
  saved4: { text: "较短的淋浴节约下来的水。", facts: () => [["每次淋浴", `${M.SAVED_L} L`], ["一周内", `${M.SAVED_WEEK} L`]] },
  more4: { text: "回收利用和保护公园也有帮助:垃圾更少,植物和动物也有了家。", facts: () => [] },
};

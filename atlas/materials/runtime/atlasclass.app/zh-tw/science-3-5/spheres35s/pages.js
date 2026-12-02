// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const cap = s => s[0].toUpperCase() + s.slice(1);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 10 章", title: "地球圈層與水", sub: "陸地、水、空氣和生命在一起",
    body: `
      <p class="lede">地球有四個大部分,叫做<b>圈層</b>:陸地、水、空氣和生物。</p>
      <p>它們不是各自分開的。雨從空氣中落到陸地上。植物長在土壤裡,喝水。魚在海洋裡游。每個圈層隨時都在改變其他圈層。</p>`,
    cam: { target: [ST.spheres, 1.2, 0], az: -10, el: 12, dist: 46 }, lit: 'hydro1', look: {}, scene: 'spheres',
    fig: "地球的一片切面",
  },
  {
    kicker: "10.1 · 5 年級", title: "地球的四大圈層", sub: "岩石、水、空氣和生命",
    body: `
      <p class="lede">科學家把地球分成四個圈層:</p>
      ${rows(['sphere', "它是什麼"], M.SPHERES.map(([n, d]) => [`<b>${cap(n)}</b>`, d]))}
      <p>雲是水圈的一部分,因為它是由小小的水滴組成的。樹是生物圈的一部分。它生長的土壤是地圈的一部分。</p>`,
    cam: { target: [ST.spheres, 1.2, 0], az: 14, el: 14, dist: 44 }, lit: 'geo1', look: {}, scene: 'spheres',
    fig: "四大圈層",
  },
  {
    kicker: "10.2 · 5 年級", title: "各個圈層一起運作", sub: "每一個都會改變其他的",
    body: `
      <p class="lede">各個圈層會互相影響。這裡有一些例子:</p>
      <ul class="rules">${M.LINKS.map(([a, b, d]) => `<li><b>${cap(a)}和${b}:</b>${d}。</li>`).join('')}</ul>
      <p>圖中,雨水沿著山坡流下,把沙子(紅色)帶到山腳,在那裡堆積起來。一棵樹的根長進裂縫,慢慢把岩石撐成兩半。</p>`,
    cam: { target: [ST.interact - 1, 2, 0], az: 8, el: 12, dist: 42 }, lit: 'sand2', look: {}, scene: 'interact',
    fig: "雨、沙子和樹根",
  },
  {
    kicker: "10.3 · 5 年級", title: "地球的水在哪裡", sub: "幾乎全都是鹹的",
    body: `
      <p class="lede">地球上約有 ${M.SALTY_PCT}% 的水是鹹的。只有 ${M.ALL[2][1]}% 是淡水,而且大部分都結成了冰。</p>
      ${rows(["地球的全部水量", 'share'], M.ALL.map(([n, p]) => [cap(n), `${p}%`]))}
      ${rows(["淡水", 'share'], M.FRESH.map(([n, p]) => [cap(n), `${p}%`]))}
      <p>想像把地球所有的水裝進一個 ${M.BOTTLE / 1000} 公升的瓶子(${M.BOTTLE} 毫升)。其中只有 ${M.FRESH_ML} 毫升是淡水,而這些淡水裡約有 ${M.ICE_ML} 毫升是冰。湖泊、河流、沼澤、潮濕的土壤、空氣和冰凍的地面加起來約 ${M.SURFACE_ML} 毫升:只有幾滴。</p>
      <p class="small">比例來自美國地質調查局水科學學校,依據格萊克(Gleick,1996)。</p>`,
    cam: { target: [ST.water, 0.4, 0], az: 0, el: 6, dist: 44 }, lit: 'fresh3', look: {}, scene: 'water',
    fig: "全部的水，以及淡水的部分",
  },
  {
    kicker: "10.4 · 5 年級", title: "保護地球的資源", sub: "人們和城鎮可以做什麼",
    body: `
      <p class="lede">人們每天都在使用土地、水和空氣。社區運用科學來保護它們。</p>
      <ul class="rules">${M.ACTIONS.map(([a, d]) => `<li><b>${cap(a)}:</b> ${d}.</li>`).join('')}</ul>
      <p>小小的改變會累積起來。假設洗澡每分鐘用 ${M.SHOWER.perMin} 公升的水(虛構的數字)。洗 ${M.SHOWER.long} 分鐘的澡用掉 ${M.LONG_L} 公升。洗 ${M.SHOWER.short} 分鐘的澡用掉 ${M.SHORT_L} 公升,省下 ${M.SAVED_L} 公升。一個星期每天都這樣,就是 ${M.SAVED_WEEK} 公升。</p>`,
    cam: { target: [ST.protect + 1, 2, 0], az: -10, el: 12, dist: 38 }, lit: 'short4', look: {}, scene: 'protect',
    fig: "兩次洗澡用的水",
  },
];

export const PLATES = {
  geo1: { text: "地圈:岩石、土壤和沙子,一直到地球炙熱的中心。", facts: () => [] },
  hydro1: { text: "水圈:海洋,加上每一條河、每一個湖、每一朵雲、每一座冰川和每一滴地下水。", facts: () => [['salty', `${M.SALTY_PCT}%`], ['fresh', `${M.ALL[2][1]}%`]] },
  atmo1: { text: "大氣圈:包圍地球的空氣,天氣和雲都在這裡發生。", facts: () => [] },
  bio1: { text: "生物圈:每一種生物,從樹木和人類到海裡的魚。", facts: () => [] },
  hill2: { text: "一座由岩石和土壤組成的山丘,每次下雨都被磨掉一點。", facts: () => [] },
  rain2: { text: "空氣中落下的雨水,變成小溪流下山坡。水塑造了土地。", facts: s => [['raining', M.raining(s.c) > 0.3 ? 'yes' : 'no']] },
  sand2: { text: "被水帶著走的沙子。水流變慢的地方,沙子就沉下來,堆積起來。", facts: () => [] },
  rock2: { text: "被長大的樹根撐裂的岩石。生物也會改變土地。", facts: s => [['split', `已傳播 ${Math.round(M.crack(s.c) * 100)}%`]] },
  tree2: { text: "一棵樹,它的根長進岩石的裂縫裡。", facts: () => [] },
  ocean3: { text: "海洋:是鹹的,所以我們不能喝這些水。", facts: () => [['share', `${M.ALL[0][1]}%`]] },
  salty3: { text: "鹹的地下水和鹽湖。", facts: () => [['share', `${M.ALL[1][1]}%`]] },
  fresh3: { text: "地球上所有的淡水：只占總量薄薄的一小片。", facts: () => [['share', `${M.ALL[2][1]}%`], ["在 1 公升的瓶子中", `${M.FRESH_ML} mL`]] },
  ice3: { text: "冰帽和冰川:是淡水,但結成了冰。", facts: () => [["淡水的比例", `${M.FRESH[0][1]}%`], ["在瓶子裡", `約 ${M.ICE_ML} mL`]] },
  ground3: { text: "淡水的地下水,在地面之下。水井可以抽到它。", facts: () => [["淡水的比例", `${M.FRESH[1][1]}%`]] },
  surface3: { text: "湖泊、河流、沼澤、潮濕的土壤、空氣和冰凍的地面:不是冰也不是地下水的淡水。", facts: () => [["淡水的比例", `${M.FRESH[2][1]}%`], ["在瓶子裡", `約 ${M.SURFACE_ML} mL`]] },
  zoom3: { text: 'The right column is the fresh-water sliver, stretched to full height.', facts: () => [] },
  floor4: { text: "一個家,家人在這裡決定要用多少水。", facts: () => [] },
  long4: { text: `一次 ${M.SHOWER.long} 分鐘的淋浴(虛構的數字)。`, facts: () => [["用掉的水", `${M.LONG_L} L`]] },
  short4: { text: `一次 ${M.SHOWER.short} 分鐘的淋浴:同樣的淋浴,時間少了一半。`, facts: () => [["用掉的水", `${M.SHORT_L} L`]] },
  saved4: { text: "比較短的淋浴省下的水。", facts: () => [["每次洗澡", `${M.SAVED_L} L`], ["一個星期內", `${M.SAVED_WEEK} L`]] },
  more4: { text: "回收和保護公園也有幫助:垃圾變少,植物和動物也有家。", facts: () => [] },
};

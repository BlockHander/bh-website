// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第 9 章", title: "食物網與物質循環", sub: "植物、動物與分解者",
    body: `
      <p class="lede">每種生物都需要<b>物質</b>來建造身體,也需要<b>能量</b>來生活。</p>
      <p>植物用空氣、水和陽光製造食物。動物吃植物或其他動物,來獲得物質和能量。生物死亡後,分解者把它們分解,物質就回到土壤和空氣中,再次被使用。</p>`,
    cam: { target: [ST.web, 3.8, 0], az: 0, el: 6, dist: 38 }, lit: 'matter3', look: {}, scene: 'web',
    fig: "一張食物網",
  },
  {
    kicker: "9.1 · 5 年級", title: "植物是用空氣和水建造的", sub: "不是來自土壤",
    body: `
      <p class="lede">一棵樹的木頭是從哪裡來的?大部分來自<b>空氣</b>和<b>水</b>,而不是土壤。</p>
      <p>大約 400 年前,揚·巴普蒂斯塔·范·海爾蒙特把一棵 ${M.WILLOW.start} lb 的柳樹種在一個盆子裡,盆裡有 ${M.WILLOW.soil} lb 的乾土。他只給它澆雨水。${M.WILLOW.years} 年後,這棵樹重約 ${M.WILLOW.end} lb。土壤只少了約 ${M.WILLOW.lostOz} 盎司。</p>
      ${rows(['', "一開始", `經過 ${M.WILLOW.years} 年`], [['willow', `${M.WILLOW.start} lb`, `約 ${M.WILLOW.end} lb`], ['soil', `${M.WILLOW.soil} lb`, `少了 ${M.WILLOW.lostOz} oz`]])}
      <p>范·海爾蒙特以為那全是水變來的。現在我們知道,葉子還會吸收空氣中的一種氣體,叫<b>二氧化碳</b>。植物利用陽光,用二氧化碳和水來建造自己的身體。</p>`,
    cam: { target: [ST.willow, 2.4, 0], az: -8, el: 10, dist: 28 }, lit: 'air1', look: {}, scene: 'willow',
    fig: "范·海爾蒙特的柳樹",
  },
  {
    kicker: "9.2 · 5 年級", title: "來自太陽的能量", sub: "食物裡的能量,原本是陽光",
    body: `
      <p class="lede">植物捕捉陽光的能量,把它儲存在自己製造的食物裡。每種動物的食物裡的能量,原本都是來自太陽的能量。</p>
      <p><b>食物鏈</b>顯示誰吃誰:${M.CHAIN.join(' → ')}。箭頭指向能量前進的方向,從食物指向吃它的生物。</p>
      <p>動物吃進去的能量,大部分用來活動、成長和保持體溫。只有大約十分之一會傳給下一個吃它的生物(這是經驗法則;數量是假設的):</p>
      ${rows(['', 'energy'], M.CHAIN.slice(1).map((n, i) => [n, `${M.ENERGY[i]} units`]))}`,
    cam: { target: [ST.chain - 0.4, 2.2, 0], az: -6, el: 10, dist: 36 }, lit: 'energy2', look: {}, scene: 'chain',
    fig: "一條食物鏈",
  },
  {
    kicker: "9.3 · 5 年級", title: "食物網", sub: "許多食物鏈連在一起",
    body: `
      <p class="lede">大多數動物吃的食物不只一種。把許多條食物鏈連在一起,就成了<b>食物網</b>。</p>
      <ul class="rules">
        <li><b>生產者</b>自己製造食物:這裡有 ${Object.keys(M.NODES).filter(n => M.NODES[n] === 'producer').join(' and ')}。</li>
        <li><b>消費者</b>吃其他生物:兔子吃植物,狐狸和貓頭鷹吃其他動物。</li>
      </ul>
      <p>在這張網裡,老鼠會被 ${M.eatenBy('mouse').join(', the ')} 吃掉。如果老鼠消失了,這些動物的食物就會變少。</p>
      <p>紅點沿著一條路徑前進:${M.PATH3.join(' → ')}。</p>`,
    cam: { target: [ST.web, 3.8, 0], az: 8, el: 4, dist: 38 }, lit: 'links3', look: {}, scene: 'web',
    fig: "誰吃誰",
  },
  {
    kicker: "9.4 · 5 年級", title: "分解者與物質循環", sub: "沒有什麼被浪費",
    body: `
      <p class="lede"><b>分解者</b>,像蚯蚓、蘑菇和細菌,以死去的植物、死去的動物和糞便為食。</p>
      <p>它們把這些東西分解成很小的碎片。礦物質回到土壤,氣體回到空氣中。植物再把它們吸收進去。</p>
      <p>所以物質是繞著一個迴圈在走:${M.CYCLE.join(' → ')} → 又變成植物。</p>
      <p>如果沒有分解者,落葉會堆積起來,土壤也會缺少植物需要的東西。</p>`,
    cam: { target: [ST.cycle, 0.8, 0], az: 0, el: 40, dist: 30 }, lit: 'decomp4', look: {}, scene: 'cycle',
    fig: "物質的迴圈",
  },
];

const critter = n => ({ text: M.NODES[n] === 'producer' ? `${cap(n)}:一個生產者。它用空氣、水和陽光製造自己的食物。` : `${cap(n)}:一個消費者。`,
  facts: () => [['eats', M.foodOf(n).join(', ') || "沒有:它自己製造食物"], ["被誰吃", M.eatenBy(n).join(', ') || "這裡沒有"]] });
export const PLATES = {
  pot1: { text: "裝著乾土的盆子,在前後各秤一次重量。", facts: () => [["一開始的土壤", `${M.WILLOW.soil} lb`], ['lost', `約 ${M.WILLOW.lostOz} oz`]] },
  tree1: { text: "柳樹。它從一棵小樹苗長成一棵年輕的樹。", facts: s => [['year', String(M.year(s.c))], ["種下時", `${M.WILLOW.start} lb`], [`經過 ${M.WILLOW.years} 年`, `約 ${M.WILLOW.end} lb`]] },
  air1: { text: "空氣中的二氧化碳,被葉子吸進去。樹新增的物質大部分來自它。", facts: () => [["樹增加了", `約 ${M.GAIN} lb`]] },
  water1: { text: "雨水滲進土壤,根把水往上吸進樹裡。", facts: () => [] },
  bars1: { text: "秤重結果:樹增加了很多,土壤幾乎沒變。", facts: () => [['tree', `${M.WILLOW.start} lb → ${M.WILLOW.end} lb`], ['soil', `${M.WILLOW.soil} lb → 少了 ${M.WILLOW.lostOz} oz`]] },
  ground2: { text: "一片草地。", facts: () => [] },
  sun2: { text: "太陽:每條食物鏈裡能量的來源。", facts: () => [] },
  grass2: { text: "草捕捉陽光,把它的能量儲存在自己製造的食物裡。", facts: () => [['energy', `${M.ENERGY[0]} 單位(假設的)`]] },
  rabbit2: { text: "兔子吃草,得到它的一些能量。", facts: () => [['energy', `${M.ENERGY[1]} units`]] },
  fox2: { text: "狐狸吃兔子,得到它的一些能量。", facts: () => [['energy', `${M.ENERGY[2]} units`]] },
  arrows2: { text: "每個箭頭都從食物指向吃它的生物:也就是能量前進的方向。", facts: () => [] },
  energy2: { text: "來自太陽的能量沿著食物鏈傳下去。每一步傳下去的都比較少。", facts: () => [["每一步傳下去的量", `約 1/${M.TENTH}`]] },
  board3: { text: "一張食物網:許多食物鏈連在一起。", facts: () => [] },
  ...Object.fromEntries(Object.keys(M.NODES).map(n => [`${n}3`, critter(n)])),
  links3: { text: "每個箭頭都從食物指向吃它的生物。", facts: () => [['links', String(M.EATS.length)]] },
  matter3: { text: "食物在網中移動,帶著物質和能量。", facts: () => [['path', M.PATH3.join(' → ')]] },
  ground4: { text: "森林的地面,落葉在這裡掉下來並腐爛。", facts: () => [] },
  plant4: { text: "植物用空氣、水和土壤裡的礦物質建造自己的身體。", facts: () => [] },
  animal4: { text: "動物吃植物,植物的物質就變成牠的身體。", facts: () => [] },
  waste4: { text: "落葉、糞便和死去的身體:分解者的食物。", facts: () => [] },
  decomp4: { text: "分解者(蚯蚓、蘑菇、細菌)把剩下的東西分解,並把它們還給土壤和空氣。", facts: () => [] },
  soil4: { text: "土壤,裡面有分解者還回來的礦物質。", facts: () => [] },
  loop4: { text: "物質走的迴圈。", facts: s => [["目前在", M.stage4(s.c)]] },
  matter4: { text: "物質繞著圈走:同樣的物質一再被使用。", facts: s => [["目前在", M.stage4(s.c)]] },
};

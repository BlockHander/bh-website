// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const yn = b => b ? 'yes' : 'no';

export const PAGES = [
  {
    kicker: "第 8 章", title: "物質及其變化", sub: "粒子、性質與新物質",
    body: `
      <p class="lede"><b>物質</b>是任何有重量、會占空間的東西。水、糖、空氣和你都是物質。</p>
      <p>所有物質都是由小到看不見的<b>粒子</b>組成的。圖中,糖被攪進水裡。糖好像不見了,但秤告訴我們它還在:${M.WATER_G} 克的水和 ${M.SUGAR_G} 克的糖,合起來重 ${M.SOLUTION_G} 克。</p>`,
    cam: { target: [ST.dissolve, 1.4, 0], az: -12, el: 14, dist: 22 }, lit: 'sugar2', look: {}, scene: 'dissolve',
    fig: "秤上的糖水",
  },
  {
    kicker: "8.1 · 5 年級", title: "小到看不見的粒子", sub: "空氣也是物質",
    body: `
      <p class="lede">你看不見空氣,但它是由粒子組成的。把空氣打進氣球,粒子就會從裡面向外推擠氣球的外皮。氣球就變大了。</p>
      <p>空氣也有重量。每公升的空氣約 ${M.AIR_G_PER_L} 克。所以一個 ${M.BALLOON_L} 公升的氣球(虛構的大小)裡約有 ${M.BALLOON_AIR_G} 克的空氣。</p>
      <p>圖中每一顆紅球代表很多很多個真正的粒子。真正的粒子小到連用放大鏡也看不見。</p>`,
    cam: { target: [ST.air, 2.6, 0], az: -10, el: 10, dist: 26 }, lit: 'air1', look: {}, scene: 'air',
    fig: "正在充滿空氣的氣球",
  },
  {
    kicker: "8.2 · 5 年級", title: "溶解", sub: "糖還在那裡",
    body: `
      <p class="lede">糖<b>溶解</b>時,會分散成小到看不見的粒子。它們散開在水的粒子之間。</p>
      <p>你看不到糖了,但你嘗得到它。而且秤顯示它還在(虛構的數量):</p>
      ${rows(['', 'weight'], [['water', `${M.WATER_G} g`], ['sugar', `${M.SUGAR_G} g`], ["糖水", `${M.SOLUTION_G} g`]])}
      <p>讓水蒸乾,糖就會留在杯子裡。</p>`,
    cam: { target: [ST.dissolve, 1.4, 0], az: 8, el: 12, dist: 20 }, lit: 'scale2', look: {}, scene: 'dissolve',
    fig: "糖在水中散開",
  },
  {
    kicker: "8.3 · 5 年級", title: "改變形態,重量不變", sub: "融化、凝固與沸騰",
    body: `
      <p class="lede">物質可以改變形態:冰<b>融化</b>成水,水<b>凝固</b>成冰,水沸騰變成氣體。</p>
      <p>物質改變形態時,重量不會變。一塊 ${M.ICE_G} 克(虛構)的冰塊融化成 ${M.ICE_G} 克的水。沒有粒子被加進去,也沒有被拿走。它們只是移動的方式不同了。</p>
      <p>每一種變化都是這樣:物質的總重量是<b>守恆</b>的(保持不變)。</p>`,
    cam: { target: [ST.melt, 1, 0], az: -10, el: 16, dist: 18 }, lit: 'ice3', look: {}, scene: 'melt',
    fig: "秤上正在融化的冰塊",
  },
  {
    kicker: "8.4 · 5 年級", title: "材料的性質", sub: "如何分辨不同的材料",
    body: `
      <p class="lede"><b>性質</b>是你能觀察或測試材料得到的特點。性質能幫你認出它是什麼。</p>
      ${rows(['material', ...M.PROPS], M.OBJECTS.map(o => [o[1], ...o.slice(2).map(yn)]))}
      <p>圖中,磁鐵從每個物體上方經過。它只吸起鋼釘。銅和鋁也是金屬,但磁鐵不會吸它們。</p>
      <p>其他性質:顏色、硬度,以及材料是固體、液體還是氣體。</p>`,
    cam: { target: [ST.props, 1, 0], az: -6, el: 16, dist: 34 }, lit: 'magnet4', look: {}, scene: 'props',
    fig: "磁鐵經過六種材料",
  },
  {
    kicker: "8.5 · 5 年級", title: "混合出新東西", sub: "新的物質,重量不變",
    body: `
      <p class="lede">有時候,把兩種物質混合會產生有新性質的<b>新物質</b>。</p>
      <p>小蘇打(粉末)和醋(液體)混在一起會冒泡。它們會產生一種原本沒有的氣體:二氧化碳。在密封袋裡,氣體會把袋子撐鼓。</p>
      <p>沒有東西進出袋子,所以重量不變(虛構的數量):</p>
      ${rows(['', 'weight'], [["小蘇打", `${M.BAG.soda} g`], ['vinegar', `${M.BAG.vinegar} g`], ['bag', `${M.BAG.bag} g`], ["前後", `${M.BAG_G} g`]])}
      <p>不是每次混合都會產生新東西。沙子和鐵屑形成的是<b>混合物</b>。各自保有自己的性質,所以磁鐵可以把鐵屑吸出來。</p>`,
    cam: { target: [ST.react, 1.3, 0], az: 12, el: 14, dist: 20 }, lit: 'gas5', look: {}, scene: 'react',
    fig: "密封袋裡的小蘇打和醋",
  },
];

const obj = o => ({ text: `${o[1][0].toUpperCase() + o[1].slice(1)}.`, facts: () => M.PROPS.map((p, i) => [p, yn(o[2 + i])]) });
export const PLATES = {
  stand1: { text: "打氣筒把空氣打進氣球。", facts: () => [] },
  balloon1: { text: "氣球變大,是因為裡面的空氣占了空間。", facts: s => [['filled', `${Math.round(M.fillB(s.c) * 100)}%`]] },
  air1: { text: "空氣粒子:小到看不見,但會推擠氣球,也有重量。", facts: () => [["1 公升的空氣", `約 ${M.AIR_G_PER_L} 克`], [`${M.BALLOON_L} liters`, `約 ${M.BALLOON_AIR_G} 克`]] },
  scale2: { text: "糖溶解前後,秤的讀數一樣。", facts: () => [["水 + 糖", `${M.WATER_G} 克 + ${M.SUGAR_G} 克`], ["糖水", `${M.SOLUTION_G} g`]] },
  glass2: { text: "一杯水。水的粒子(藍色)一直在移動。", facts: () => [['water', `${M.WATER_G} g`]] },
  sugar2: { text: "糖粒子(紅色)散開在水的粒子之間。它們小到看不見,但還是在那裡。", facts: s => [['sugar', `${M.SUGAR_G} g`], ['looks', M.spread(s.c) > 0.5 ? 'dissolved' : "一塊"]] },
  scale3: { text: "冰融化的時候,秤的讀數不變。", facts: () => [['weight', `${M.ICE_G} g`]] },
  ice3: { text: "冰:固態的水。加熱後,它會融化成液體。", facts: s => [['melted', `${Math.round(M.melt(s.c) * 100)}%`]] },
  melt3: { text: "融化後的水:同樣的粒子,現在是液體。", facts: () => [['weight', `${M.ICE_G} g`]] },
  table4: { text: "六種材料做成的六個物體。", facts: () => [] },
  magnet4: { text: "一塊磁鐵。它會吸鐵和鋼,所以這六個物體裡,它只吸起釘子。", facts: () => [['pulled', M.MAGNETIC.join(', ')]] },
  nail4: obj(M.OBJECTS[0]), coin4: obj(M.OBJECTS[1]), foil4: obj(M.OBJECTS[2]), marble4: obj(M.OBJECTS[3]), spoon4: obj(M.OBJECTS[4]), salt4: obj(M.OBJECTS[5]),
  scale5: { text: "冒泡前後,秤的讀數一樣。", facts: () => [['weight', `${M.BAG_G} g`]] },
  bag5: { text: "一個密封袋:沒有東西能進出。", facts: s => [['bag', M.fizz(s.c) > 0.3 ? "鼓起來" : 'flat']] },
  vinegar5: { text: "醋,一種液體。", facts: () => [['weight', `${M.BAG.vinegar} g`]] },
  soda5: { text: "小蘇打,一種白色粉末。冒泡時,它變成新的物質。", facts: () => [['weight', `${M.BAG.soda} g`]] },
  gas5: { text: "二氧化碳氣體:混合後產生的新物質。", facts: () => [["總重量", `${M.BAG_G} 克,沒有改變`]] },
};

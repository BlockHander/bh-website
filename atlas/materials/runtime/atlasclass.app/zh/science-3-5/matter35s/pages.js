// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const yn = b => b ? 'yes' : 'no';

export const PAGES = [
  {
    kicker: "第8章", title: "物质及其变化", sub: "粒子、性质和新物质",
    body: `
      <p class="lede"><b>物质</b>是任何有重量、占据空间的东西。水、糖、空气和你自己都是物质。</p>
      <p>所有物质都由<b>粒子</b>组成,这些粒子小得根本看不见。图中,糖被搅进水里。糖好像消失了,但秤显示它还在:${M.WATER_G} 克水和 ${M.SUGAR_G} 克糖合在一起重 ${M.SOLUTION_G} 克。</p>`,
    cam: { target: [ST.dissolve, 1.4, 0], az: -12, el: 14, dist: 22 }, lit: 'sugar2', look: {}, scene: 'dissolve',
    fig: "秤上的糖水",
  },
  {
    kicker: "8.1 · 5年级", title: "小得看不见的粒子", sub: "空气也是物质",
    body: `
      <p class="lede">你看不见空气,但它是由粒子组成的。把空气打进气球,粒子就会从里面向外推气球的皮。气球就鼓起来了。</p>
      <p>空气也有重量。每升空气大约重 ${M.AIR_G_PER_L} 克。所以一个 ${M.BALLOON_L} 升的气球(编造的大小)里大约有 ${M.BALLOON_AIR_G} 克空气。</p>
      <p>图中的每个红球代表非常非常多的真实粒子。真实的粒子小得看不见,用放大镜也看不见。</p>`,
    cam: { target: [ST.air, 2.6, 0], az: -10, el: 10, dist: 26 }, lit: 'air1', look: {}, scene: 'air',
    fig: "气球里充满空气",
  },
  {
    kicker: "8.2 · 5年级", title: "溶解", sub: "糖还在那里",
    body: `
      <p class="lede">糖<b>溶解</b>时,会分散成小得看不见的粒子。它们散开在水的粒子之间。</p>
      <p>你再也看不见糖了,但能尝出来。而且秤显示它还在(编造的数量):</p>
      ${rows(['', 'weight'], [['water', `${M.WATER_G} g`], ['sugar', `${M.SUGAR_G} g`], ["糖水", `${M.SOLUTION_G} g`]])}
      <p>让水蒸发干,糖就会留在杯子里。</p>`,
    cam: { target: [ST.dissolve, 1.4, 0], az: 8, el: 12, dist: 20 }, lit: 'scale2', look: {}, scene: 'dissolve',
    fig: "糖在水中散开",
  },
  {
    kicker: "8.3 · 5年级", title: "改变形态,重量不变", sub: "熔化、凝固和沸腾",
    body: `
      <p class="lede">物质可以改变形态:冰<b>熔化</b>成水,水<b>凝固</b>成冰,水沸腾变成气体。</p>
      <p>物质改变形态时,重量保持不变。一块 ${M.ICE_G} 克的冰(编造的)融化成 ${M.ICE_G} 克水。没有粒子增加,也没有粒子减少。它们只是运动的方式不同了。</p>
      <p>每一种变化都是这样:物质的总重量是<b>守恒</b>的(保持不变)。</p>`,
    cam: { target: [ST.melt, 1, 0], az: -10, el: 16, dist: 18 }, lit: 'ice3', look: {}, scene: 'melt',
    fig: "秤上正在融化的冰块",
  },
  {
    kicker: "8.4 · 5年级", title: "材料的性质", sub: "怎样区分不同的材料",
    body: `
      <p class="lede"><b>性质</b>是你能观察到或测试出来的材料特点。性质能帮你认出它是什么。</p>
      ${rows(['material', ...M.PROPS], M.OBJECTS.map(o => [o[1], ...o.slice(2).map(yn)]))}
      <p>图中,磁铁从每个物体上方经过。它只吸起了钢钉。铜和铝也是金属,但磁铁不吸它们。</p>
      <p>其他性质:颜色、硬度,以及材料是固体、液体还是气体。</p>`,
    cam: { target: [ST.props, 1, 0], az: -6, el: 16, dist: 34 }, lit: 'magnet4', look: {}, scene: 'props',
    fig: "磁铁扫过六种材料",
  },
  {
    kicker: "8.5 · 5年级", title: "混合出新东西", sub: "新物质,重量不变",
    body: `
      <p class="lede">有时把两种物质混合,会产生有新性质的<b>新物质</b>。</p>
      <p>小苏打(粉末)和醋(液体)混合在一起会冒泡。它们产生了一种以前没有的气体,二氧化碳。在密封袋里,这种气体会把袋子撑鼓。</p>
      <p>没有任何东西进入或离开袋子,所以重量保持不变(编造的数量):</p>
      ${rows(['', 'weight'], [["小苏打", `${M.BAG.soda} g`], ['vinegar', `${M.BAG.vinegar} g`], ['bag', `${M.BAG.bag} g`], ["前后对比", `${M.BAG_G} g`]])}
      <p>不是每次混合都会产生新东西。沙子和铁屑混在一起是<b>混合物</b>。它们各自保持自己的性质,所以磁铁能把铁吸出来。</p>`,
    cam: { target: [ST.react, 1.3, 0], az: 12, el: 14, dist: 20 }, lit: 'gas5', look: {}, scene: 'react',
    fig: "密封袋里的小苏打和醋",
  },
];

const obj = o => ({ text: `${o[1][0].toUpperCase() + o[1].slice(1)}.`, facts: () => M.PROPS.map((p, i) => [p, yn(o[2 + i])]) });
export const PLATES = {
  stand1: { text: "一个泵把空气打进气球。", facts: () => [] },
  balloon1: { text: "气球鼓起来,是因为里面的空气占据了空间。", facts: s => [['filled', `${Math.round(M.fillB(s.c) * 100)}%`]] },
  air1: { text: "空气粒子:小得看不见,但它们会推气球,而且有重量。", facts: () => [["1 升空气", `约 ${M.AIR_G_PER_L} 克`], [`${M.BALLOON_L} liters`, `约 ${M.BALLOON_AIR_G} 克`]] },
  scale2: { text: "糖溶解前后,秤的读数相同。", facts: () => [["水 + 糖", `${M.WATER_G} 克 + ${M.SUGAR_G} 克`], ["糖水", `${M.SOLUTION_G} g`]] },
  glass2: { text: "一杯水。它的粒子(蓝色)一直在运动。", facts: () => [['water', `${M.WATER_G} g`]] },
  sugar2: { text: "糖粒子(红色)散开在水的粒子之间。它们小得看不见,但仍然在那里。", facts: s => [['sugar', `${M.SUGAR_G} g`], ['looks', M.spread(s.c) > 0.5 ? 'dissolved' : "一块"]] },
  scale3: { text: "冰融化时,秤的读数相同。", facts: () => [['weight', `${M.ICE_G} g`]] },
  ice3: { text: "冰:固态的水。受热后,它熔化成液体。", facts: s => [['melted', `${Math.round(M.melt(s.c) * 100)}%`]] },
  melt3: { text: "融化后的水:还是同样的粒子,现在是液体。", facts: () => [['weight', `${M.ICE_G} g`]] },
  table4: { text: "六个物体,由六种材料制成。", facts: () => [] },
  magnet4: { text: "一块磁铁。它吸引铁和钢,所以在这六样东西里只吸起了钢钉。", facts: () => [['pulled', M.MAGNETIC.join(', ')]] },
  nail4: obj(M.OBJECTS[0]), coin4: obj(M.OBJECTS[1]), foil4: obj(M.OBJECTS[2]), marble4: obj(M.OBJECTS[3]), spoon4: obj(M.OBJECTS[4]), salt4: obj(M.OBJECTS[5]),
  scale5: { text: "冒泡前后,秤的读数相同。", facts: () => [['weight', `${M.BAG_G} g`]] },
  bag5: { text: "一个密封袋:什么都进不去,也出不来。", facts: s => [['bag', M.fizz(s.c) > 0.3 ? "鼓起来了" : 'flat']] },
  vinegar5: { text: "醋,一种液体。", facts: () => [['weight', `${M.BAG.vinegar} g`]] },
  soda5: { text: "小苏打,一种白色粉末。冒泡时,它变成了新物质。", facts: () => [['weight', `${M.BAG.soda} g`]] },
  gas5: { text: "二氧化碳气体:混合产生的新物质。", facts: () => [["总重量", `${M.BAG_G} 克,没有变化`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第 9 章", title: "食物网与物质循环", sub: "植物、动物和分解者",
    body: `
      <p class="lede">每个生物都需要<b>物质</b>来构成身体，需要<b>能量</b>来生存。</p>
      <p>植物用空气、水和阳光制造食物。动物通过吃植物或其他动物来获得物质和能量。生物死后，分解者把它们分解，物质回到土壤和空气中，再次被利用。</p>`,
    cam: { target: [ST.web, 3.8, 0], az: 0, el: 6, dist: 38 }, lit: 'matter3', look: {}, scene: 'web',
    fig: "一张食物网",
  },
  {
    kicker: "9.1 · 5年级", title: "植物是用空气和水造出来的", sub: "而不是来自土壤",
    body: `
      <p class="lede">一棵树的木头从哪里来？主要来自<b>空气</b>和<b>水</b>，而不是土壤。</p>
      <p>大约 400 年前，扬·巴普蒂斯塔·范·海尔蒙特把一棵 ${M.WILLOW.start} lb 重的柳树种在一个花盆里，盆里有 ${M.WILLOW.soil} lb 烘干的土。他只给它浇雨水。${M.WILLOW.years} 年后，这棵树重约 ${M.WILLOW.end} lb。土壤只减少了约 ${M.WILLOW.lostOz} 盎司。</p>
      ${rows(['', "起初", `${M.WILLOW.years} 年后`], [['willow', `${M.WILLOW.start} lb`, `约 ${M.WILLOW.end} lb`], ['soil', `${M.WILLOW.soil} lb`, `少了 ${M.WILLOW.lostOz} oz`]])}
      <p>范·海尔蒙特以为这都是水变的。今天我们知道，叶子还会从空气中吸收一种气体，即<b>二氧化碳</b>。植物利用阳光，用二氧化碳和水构成自己的身体。</p>`,
    cam: { target: [ST.willow, 2.4, 0], az: -8, el: 10, dist: 28 }, lit: 'air1', look: {}, scene: 'willow',
    fig: "范·海尔蒙特的柳树",
  },
  {
    kicker: "9.2 · 5年级", title: "来自太阳的能量", sub: "食物中的能量原来是阳光",
    body: `
      <p class="lede">植物从阳光中获取能量，并把它储存在自己制造的食物里。每种动物的食物中的能量，原来都是来自太阳的能量。</p>
      <p><b>食物链</b>表示谁吃谁：${M.CHAIN.join(' → ')}。箭头指向能量去的方向，从食物指向吃它的生物。</p>
      <p>动物把吃进的大部分能量用来活动、生长和保暖。只有约十分之一会传给下一个吃它的生物（经验法则；虚构的数量）：</p>
      ${rows(['', 'energy'], M.CHAIN.slice(1).map((n, i) => [n, `${M.ENERGY[i]} units`]))}`,
    cam: { target: [ST.chain - 0.4, 2.2, 0], az: -6, el: 10, dist: 36 }, lit: 'energy2', look: {}, scene: 'chain',
    fig: "一条食物链",
  },
  {
    kicker: "9.3 · 5年级", title: "食物网", sub: "许多食物链连在一起",
    body: `
      <p class="lede">大多数动物不止吃一种食物。把许多食物链连在一起，就成了<b>食物网</b>。</p>
      <ul class="rules">
        <li><b>生产者</b>自己制造食物：这里是${Object.keys(M.NODES).filter(n => M.NODES[n] === 'producer').join(' and ')}。</li>
        <li><b>消费者</b>吃其他生物：兔子吃植物，狐狸和猫头鹰吃其他动物。</li>
      </ul>
      <p>在这张网中，老鼠被${M.eatenBy('mouse').join(', the ')}吃。如果老鼠消失了，这些动物的食物就会减少。</p>
      <p>红点沿着一条路径移动：${M.PATH3.join(' → ')}。</p>`,
    cam: { target: [ST.web, 3.8, 0], az: 8, el: 4, dist: 38 }, lit: 'links3', look: {}, scene: 'web',
    fig: "谁吃谁",
  },
  {
    kicker: "9.4 · 5年级", title: "分解者与物质循环", sub: "没有什么被浪费",
    body: `
      <p class="lede"><b>分解者</b>，如蚯蚓、蘑菇和细菌，以死去的植物、死去的动物和粪便为食。</p>
      <p>它们把这些东西分解成微小的碎片。矿物质回到土壤里，气体回到空气中。植物再把它们吸收进去。</p>
      <p>所以物质在一个循环里转圈：${M.CYCLE.join(' → ')} → 又变成植物。</p>
      <p>没有分解者，枯叶就会堆积起来，土壤里也会缺少植物需要的东西。</p>`,
    cam: { target: [ST.cycle, 0.8, 0], az: 0, el: 40, dist: 30 }, lit: 'decomp4', look: {}, scene: 'cycle',
    fig: "物质的循环",
  },
];

const critter = n => ({ text: M.NODES[n] === 'producer' ? `${cap(n)}：生产者。它用空气、水和阳光自己制造食物。` : `${cap(n)}：消费者。`,
  facts: () => [['eats', M.foodOf(n).join(', ') || "什么也不吃：它自己制造食物"], ["被谁吃", M.eatenBy(n).join(', ') || "这里没有"]] });
export const PLATES = {
  pot1: { text: "装着烘干土壤的花盆，前后各称一次重量。", facts: () => [["开始时的土壤", `${M.WILLOW.soil} lb`], ['lost', `约 ${M.WILLOW.lostOz} oz`]] },
  tree1: { text: "柳树。它从一棵小树苗长成了一棵幼树。", facts: s => [['year', String(M.year(s.c))], ["种下时", `${M.WILLOW.start} lb`], [`${M.WILLOW.years} 年后`, `约 ${M.WILLOW.end} lb`]] },
  air1: { text: "空气中的二氧化碳，被叶子吸收。树新增的物质大部分来自它。", facts: () => [["树增加了", `约 ${M.GAIN} lb`]] },
  water1: { text: "雨水渗入土壤，根把它吸到树里。", facts: () => [] },
  bars1: { text: "称重：树增加了很多，土壤几乎没有变化。", facts: () => [['tree', `${M.WILLOW.start} lb → ${M.WILLOW.end} lb`], ['soil', `${M.WILLOW.soil} lb → 少了 ${M.WILLOW.lostOz} oz`]] },
  ground2: { text: "一片草地。", facts: () => [] },
  sun2: { text: "太阳：每条食物链中能量的来源。", facts: () => [] },
  grass2: { text: "草捕获阳光，并把能量储存在自己制造的食物里。", facts: () => [['energy', `${M.ENERGY[0]} 个单位（虚构）`]] },
  rabbit2: { text: "兔子吃草，获得草的一部分能量。", facts: () => [['energy', `${M.ENERGY[1]} units`]] },
  fox2: { text: "狐狸吃兔子，获得兔子的一部分能量。", facts: () => [['energy', `${M.ENERGY[2]} units`]] },
  arrows2: { text: "每个箭头都从食物指向吃它的生物：也就是能量去的方向。", facts: () => [] },
  energy2: { text: "来自太阳的能量沿食物链传递。每一步传下去的都更少。", facts: () => [["每一步传下去的", `约 1/${M.TENTH}`]] },
  board3: { text: "食物网：许多食物链连在一起。", facts: () => [] },
  ...Object.fromEntries(Object.keys(M.NODES).map(n => [`${n}3`, critter(n)])),
  links3: { text: "每个箭头都从食物指向吃它的生物。", facts: () => [['links', String(M.EATS.length)]] },
  matter3: { text: "食物在网中移动，带着物质和能量。", facts: () => [['path', M.PATH3.join(' → ')]] },
  ground4: { text: "森林的地面，枯叶落在这里并腐烂。", facts: () => [] },
  plant4: { text: "植物用空气、水和土壤中的矿物质构成自己的身体。", facts: () => [] },
  animal4: { text: "动物吃植物，植物的物质变成它的身体。", facts: () => [] },
  waste4: { text: "落叶、粪便和死去的身体：分解者的食物。", facts: () => [] },
  decomp4: { text: "分解者（蚯蚓、蘑菇、细菌）把剩下的东西分解，并把它们还给土壤和空气。", facts: () => [] },
  soil4: { text: "土壤，里面有分解者还回来的矿物质。", facts: () => [] },
  loop4: { text: "物质所走的循环。", facts: s => [["当前：", M.stage4(s.c)]] },
  matter4: { text: "物质在循环：同样的物质被一次又一次地使用。", facts: s => [["当前：", M.stage4(s.c)]] },
};

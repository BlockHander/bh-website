// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const arrowList = l => l.join(' → ');

export const PAGES = [
  {
    kicker: "第 2 章", title: "生命周期与性状", sub: "生物如何生长、遗传和生存",
    body: `
      <p class="lede">每个生物都会出生、生长、繁殖后代,最后死去。这个循环就是它的<b>生命周期</b>。</p>
      <p>生物还会从父母那里得到<b>特征</b>,有些特征能帮助它们在居住的地方生存下来。这一章从一只蝴蝶走完它的生命周期开始。</p>`,
    cam: { target: [ST.cycle, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'now1', look: {}, scene: 'cycle',
    fig: "蝴蝶的生命周期",
  },
  {
    kicker: "2.1 · 3年级", title: "生命周期", sub: "出生、生长、繁殖、死亡",
    body: `
      <p class="lede">蝴蝶的一生有 ${M.BUTTERFLY.length} 个阶段:${arrowList(M.BUTTERFLY)}。</p>
      <ul class="rules">
        <li><b>卵:</b>成年蝴蝶把卵产在叶子上。</li>
        <li><b>毛毛虫</b>(幼虫):它孵化出来,吃叶子,长得很快。</li>
        <li><b>蛹:</b>在蛹里面,它的身体变成了蝴蝶。</li>
        <li><b>成虫:</b>蝴蝶会飞,会交配,还会产卵。循环又重新开始。</li>
      </ul>
      <p>其他生物的阶段不一样,但每个生命周期都有出生、生长、繁殖和死亡。</p>
      ${rows(['frog', "豆苗"], M.FROG.map((f, i) => [f, M.BEAN[i]]))}`,
    cam: { target: [ST.cycle, 0, 0], az: 14, el: 10, dist: 36 }, lit: 'pupa1', look: {}, scene: 'cycle',
    fig: "四个阶段,周而复始",
  },
  {
    kicker: "2.2 · 3年级", title: "来自父母的特征", sub: "相似,但不完全相同",
    body: `
      <p class="lede"><b>特征</b>是生物身上的某个方面,比如毛的颜色、眼睛的颜色或叶子的形状。</p>
      <p>许多特征是<b>遗传</b>的:它们从父母传给后代。图中,一只灰色的猫妈妈和一只白色的猫爸爸生了 ${M.KITTENS} 只小猫。有些小猫像妈妈,是灰色的;有些像爸爸,是白色的。</p>
      <p>后代和父母相像,但不完全一样。兄弟姐妹之间也各不相同。这些不同叫作<b>变异</b>。</p>
      <p>有些东西是学会的,不是遗传的。猫学会了食盆在哪里;人学会了骑自行车。</p>`,
    cam: { target: [ST.traits, 1.2, 0], az: -10, el: 16, dist: 26 }, lit: 'lines2', look: {}, scene: 'traits',
    fig: "一个猫家族",
  },
  {
    kicker: "2.3 · 3年级", title: "特征与环境", sub: "你生活的地方也会改变你",
    body: `
      <p class="lede"><b>环境</b>能改变生物的特征。</p>
      <p>两粒豆子来自同一包种子。它们放在同一个有阳光的窗边,用的是同样的土。一粒每天浇水,另一粒几乎不浇水。经过 ${M.WEEKS} 周后(编造的结果):</p>
      ${rows(['plant', 'height'], [["每天浇水", `${M.WET_CM} cm`], ["几乎不浇水", `${M.DRY_CM} cm`]])}
      <p>浇水的那株高了 ${M.GAP_CM} 厘米。只有水不一样,所以是水造成了差别。</p>
      <p>动物也会改变。一只吃得太多又不运动的狗会长得很胖。光照太少的植物会长得又细又苍白。</p>`,
    cam: { target: [ST.plants, 3.6, 0], az: 8, el: 8, dist: 28 }, lit: 'wet3', look: {}, scene: 'plants',
    fig: "两株豆苗,一株浇了水",
  },
  {
    kicker: "2.4 · 3年级", title: "群体生活", sub: "在一起更安全,也更强大",
    body: `
      <p class="lede">有些动物生活在<b>群体</b>里。待在群体里能帮助它们生存。</p>
      <ul class="rules">
        <li><b>保持安全:</b>鱼群一起游。猎食者很难只盯住一条鱼,而且很多双眼睛都在留意危险。</li>
        <li><b>找到食物:</b>狼成群捕猎,所以能捉到比一只狼大得多的动物。</li>
        <li><b>分工合作:</b>在蚁群或蜂巢里,每只昆虫都有自己的工作。</li>
        <li><b>保持温暖:</b>企鹅在寒冷中紧紧挤在一起。</li>
      </ul>`,
    cam: { target: [ST.school + 1.5, 0.6, 0], az: 0, el: 34, dist: 34 }, lit: 'school4', look: {}, scene: 'school',
    fig: "一群鱼和一只猎食者",
  },
  {
    kicker: "2.5 · 3年级", title: "有助于生存的差异", sub: "变异可以成为一种优势",
    body: `
      <p class="lede">同一种生物并不都一模一样。有时,一个差异能帮助它生存下来。</p>
      <p>蛾子停在深色树皮的树上。鸟会吃它们看得见的蛾子。夏天开始时,有 ${M.MOTHS.dark} 只深色蛾和 ${M.MOTHS.light} 只浅色蛾(编造的数字)。到夏天结束时:</p>
      ${rows(['moths', 'start', 'end'], [['dark', M.MOTHS.dark, M.LEFT.dark], ['light', M.MOTHS.light, M.LEFT.light]])}
      <p>深色蛾和树皮融为一体。这就是<b>伪装</b>,所以它们更多地活了下来,还会产卵。</p>
      <p>其他有用的差异:刺更长的植物被吃得更少;跑得更快的兔子更常能逃脱。</p>`,
    cam: { target: [ST.moths, 4.2, 0], az: 12, el: 8, dist: 38 }, lit: 'count5', look: {}, scene: 'moths',
    fig: "深色树皮上的蛾",
  },
  {
    kicker: "2.6 · 3年级", title: "化石与变化的栖息地", sub: "过去的线索,以及一个地方发生变化时会怎样",
    body: `
      <p class="lede"><b>化石</b>是很久以前的生物留在岩石里的遗迹。</p>
      <p>化石能告诉我们一个地方过去的样子。干燥山丘的岩石里有海贝壳,说明这里曾经被海洋覆盖。在南极洲发现的树木化石说明,那里曾经温暖得足以生长森林。</p>
      <p>在任何栖息地里,有些生物活得好,有些活得不太好,还有些完全无法生存。在炎热干燥的沙漠里:</p>
      ${rows(["生物", "在沙漠里"], M.DESERT.map(([a, b]) => [a, b]))}
      <p>当栖息地发生变化,比如池塘干涸了,有些生物会搬走,有些会死去,还会有新的种类搬进来。</p>`,
    cam: { target: [ST.fossils, 2.4, 0], az: -14, el: 12, dist: 34 }, lit: 'shells6', look: {}, scene: 'fossils',
    fig: "干燥山丘里的海贝壳",
  },
];

export const PLATES = {
  ring1: { text: "生命周期:四个阶段,然后重新开始。", facts: () => [['stages', String(M.BUTTERFLY.length)]] },
  egg1: { text: "一枚卵,产在小毛毛虫能吃的叶子上。", facts: () => [['stage', "4 处中的第 1 处"]] },
  larva1: { text: "毛毛虫,也叫幼虫:它吃东西,不断长大。", facts: () => [['stage', "4 处中的第 2 处"]] },
  pupa1: { text: "蛹:在里面,身体重新变成了蝴蝶。", facts: () => [['stage', "4 处中的第 3 处"]] },
  adult1: { text: "成年蝴蝶:它会交配,还会产卵。", facts: () => [['stage', "4 / 4"]] },
  now1: { text: "红色标记沿着循环一个阶段一个阶段地移动。", facts: s => [["现在的阶段", M.BUTTERFLY[M.stageAt(s.c)]]] },
  floor2: { text: "猫家族坐着的地面。", facts: () => [] },
  parents2: { text: "父母:一只灰色的妈妈和一只白色的爸爸。", facts: () => [] },
  kittens2: { text: `${M.KITTENS} 只小猫。每只在毛色上像其中一位家长,个头上又都有一点不同。`, facts: s => [["目前的小猫数", String(M.kitShown(s.c))]] },
  lines2: { text: "红线显示每只小猫的毛色来自哪位家长。", facts: () => [["灰色小猫", String(M.KIT_FUR.filter(p => p === 'dark').length)], ["白色小猫", String(M.KIT_FUR.filter(p => p === 'paper').length)]] },
  table3: { text: "阳光充足的窗台:两株植物得到同样的光。", facts: () => [] },
  wet3: { text: "每天浇水的植物(编造的结果)。", facts: s => [['week', String(M.weekAt(s.c))], ['height', `${Math.round(M.grow(s.c) * M.WET_CM)} cm`]] },
  dry3: { text: "几乎不浇水的植物(编造的结果)。", facts: s => [['week', String(M.weekAt(s.c))], ['height', `${Math.round(M.grow(s.c) * M.DRY_CM)} cm`]] },
  water3: { text: "水:唯一不同的地方。", facts: () => [] },
  sea4: { text: "开阔的水面,无处可躲。", facts: () => [] },
  school4: { text: "一群鱼像一个整体一样游动。猎食者没法盯住单独一条鱼。", facts: () => [['fish', String(M.FISH)]] },
  hunter4: { text: "一条大鱼在捕猎。它靠近了,然后放弃了。", facts: () => [] },
  tree5: { text: "一棵深色树皮的树,蛾子停在上面。", facts: () => [] },
  dark5: { text: "深色蛾:在深色树皮上,鸟很难看见。", facts: s => [['left', `${M.alive('dark', s.c)} of ${M.MOTHS.dark}`]] },
  light5: { text: "浅色蛾:鸟很容易发现。", facts: s => [['left', `${M.alive('light', s.c)} of ${M.MOTHS.light}`]] },
  count5: { text: "随着夏天过去,还剩下多少只蛾子(编造的数字)。", facts: s => [['dark', String(M.alive('dark', s.c))], ['light', String(M.alive('light', s.c))]] },
  rock6: { text: "一层层岩石。最下面的几层最古老。", facts: () => [] },
  shells6: { text: "海贝壳化石。它们说明这个地方曾经在海底。", facts: () => [] },
  sea6: { text: "很久以前覆盖这个地方的海。", facts: () => [] },
  land6: { text: "如今这里是旱地,上面长着草。", facts: () => [] },
};

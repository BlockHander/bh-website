// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第 7 章", title: "地球不断变化的表面", sub: "岩层、风化、侵蚀和灾害",
    body: `
      <p class="lede">地球的表面一直在变化。大多数变化非常缓慢,比如河流磨损岩石。有些变化很快,比如地震。</p>
      <p>图中,岩层经过很长的时间,一层压一层地堆积起来。这些岩层记录着陆地过去的样子。</p>`,
    cam: { target: [ST.layers + 1.5, 2, 0], az: -16, el: 12, dist: 36 }, lit: 'layers1', look: {}, scene: 'layers',
    fig: "岩层逐渐堆积",
  },
  {
    kicker: "7.1 · 4年级", title: "岩层和化石", sub: "读悬崖里的故事",
    body: `
      <p class="lede">沙子和泥一层一层平平地沉积下来,慢慢变硬成为岩石。新的岩层形成在旧岩层上面,所以<b>最老的一层在最底下</b>。</p>
      ${rows(['layer', 'rock', "形成于"], M.LAYERS.map(([r, f], i) => [String(i + 1), cap(r), f]))}
      <p class="small">图中的岩层是编造的,用来说明这个道理。</p>
      <p><b>化石</b>是生物留在岩石里的遗迹。某一层里有海贝壳,就说明那个地方在这一层形成时在水下,即使今天它是旱地或山。</p>`,
    cam: { target: [ST.layers + 1.5, 2, 0], az: 14, el: 10, dist: 34 }, lit: 'fossil1', look: {}, scene: 'layers',
    fig: "石灰岩里的一个贝壳化石",
  },
  {
    kicker: "7.2 · 4年级", title: "风化", sub: "把岩石破碎成更小的块",
    body: `
      <p class="lede"><b>风化</b>把岩石破碎成更小的块。水、冰、风和植物都能做到。</p>
      <p>图中,水灌满了岩石的一条裂缝。结冰时,体积会增大约 ${M.SWELL}%。冰把裂缝撑得更宽。冰融化,又灌满水,又结冰。一点一点地,岩石就裂开了。</p>
      <ul class="rules">
        <li><b>植物:</b>根长进裂缝,把裂缝撬开。</li>
        <li><b>风:</b>吹动的沙子把岩石刮掉一层。</li>
        <li><b>水:</b>流动的水让石头互相碰撞,磨圆它们。</li>
      </ul>`,
    cam: { target: [ST.weather, 1.4, 0], az: -12, el: 14, dist: 26 }, lit: 'ice2', look: {}, scene: 'weather',
    fig: "冰把岩石撑裂",
  },
  {
    kicker: "7.3 · 4年级", title: "侵蚀和沉积", sub: "搬走碎块,再把它们放下",
    body: `
      <p class="lede"><b>侵蚀</b>把破碎的岩石带走。大部分是流水、风和冰做的。</p>
      <p>图中,一条河把沙子和石头带走,把河道切得越来越深。到了入海的地方,水流变慢,把沙子放下。放下就叫<b>沉积</b>。时间一长,它会堆出新的陆地,叫作<b>三角洲</b>。</p>
      <p>侵蚀通常很慢。科罗拉多河大约用了最近 ${M.CANYON.myLo} 到 ${M.CANYON.myHi} 百万年切出大峡谷。如今,这个峡谷沿河道大约长 ${M.CANYON.miles} 英里,大约 ${M.CANYON.deepMi} 英里(${M.CANYON.deepKm} 千米)深。</p>
      <p class="small">大峡谷的数据来自美国国家公园管理局。</p>`,
    cam: { target: [ST.river + 2, 0.8, 0], az: -28, el: 48, dist: 40 }, lit: 'sand3', look: {}, scene: 'river',
    fig: "一条河切出峡谷",
  },
  {
    kicker: "7.4 · 4年级", title: "地图上的规律", sub: "山、火山和地震在哪里",
    body: `
      <p class="lede">地图显示地球上各种地貌在哪里。把它们放在同一张地图上,规律就出现了。</p>
      <p>地球的外壳破裂成巨大的块,叫作<b>板块</b>。板块相遇的地方,大地会因地震而摇晃,火山会形成,山脉会被推高。</p>
      <p>许多板块边缘环绕着太平洋。那里的火山和地震非常多,所以被称为<b>火环</b>。世界上约 ${M.RING_PCT}% 的最强烈地震发生在这条环带上。</p>
      <p class="small">地震所占比例来自美国地质调查局。</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 58, dist: 44 }, lit: 'volcanoes4', look: {}, scene: 'map',
    fig: "火环",
  },
  {
    kicker: "7.5 · 4年级", title: "远离灾害,保持安全", sub: "减少伤害的设计",
    body: `
      <p class="lede">我们无法阻止地震、洪水或火山喷发。但我们可以设计办法,减少它们造成的伤害。</p>
      ${rows(['hazard', "一个解"], M.SOLUTIONS.map(([a, b]) => [cap(a), b]))}
      <p>一个班级搭了几座塔,在桌子上摇晃了 ${M.TEST_SHAKES} 次(编造的结果):</p>
      ${rows(['design', "撑过的晃动次数", "成本(积木块数)"], M.DESIGNS.map(([d, n, c]) => [cap(d), String(n), String(c)]))}
      <p>${M.BEST}撑得最久。工程师会像这样比较不同的设计,然后选出性价比最好的一个。</p>`,
    cam: { target: [ST.shake, 2.2, 0], az: -10, el: 10, dist: 24 }, lit: 'braced5', look: {}, scene: 'shake',
    fig: "摇晃台上的两座塔",
  },
];

export const PLATES = {
  layers1: { text: "一层压一层的岩层。最下面的一层最古老。", facts: s => [["到目前为止的层数", String(M.layersDown(s.c))]] },
  fossil1: { text: `${M.LAYERS[M.FOSSIL][0]}里的一个贝壳化石。这个地方曾经是一片浅海。`, facts: () => [['layer', `${M.FOSSIL + 1} of ${M.LAYERS.length}`]] },
  sea1: { text: "页岩和石灰岩形成时,覆盖着这个地方的海。", facts: () => [] },
  ground2: { text: "岩石下面的地面。", facts: () => [] },
  rock2: { text: "一块有裂缝的巨石。每结一次冰,裂缝就被撑宽一点。", facts: () => [] },
  ice2: { text: `裂缝里的水。结冰后,它多占大约 ${M.SWELL}% 的空间,把岩石撑开。`, facts: s => [['now', M.freeze(s.c) > 0.5 ? 'ice' : 'water'], [`${M.ICE_L} 毫升水`, `约 ${M.ICE_AFTER} 毫升冰`]] },
  plateau3: { text: "陆地:河流向下切开的一层层岩石。", facts: () => [] },
  river3: { text: "河流:带走沙子和石头的流水。", facts: () => [] },
  sea3: { text: "大海。在这里,河流变慢,把带来的东西放下。", facts: () => [] },
  sand3: { text: "沙子和泥:被河流带走(侵蚀),在入海处放下(沉积),堆成三角洲。", facts: () => [["大峡谷的深度", `约${M.CANYON.deepKm}公里`], ["切出它所用的时间", `约 ${M.CANYON.myLo}–${M.CANYON.myHi} 百万年`]] },
  pacific4: { text: "太平洋,最大的大洋,周围大部分地方都有板块边缘。", facts: () => [] },
  land4: { text: "太平洋周围的陆地:西边是亚洲和澳大利亚,东边是美洲。", facts: () => [] },
  volcanoes4: { text: "围成一圈的太平洋火山:火环。", facts: () => [] },
  quakes4: { text: "地震,也在这条环带上,板块在这里互相挤压、错动。", facts: () => [["这里的最强烈地震", `约 ${M.RING_PCT}%`]] },
  table5: { text: "一张像地震时的地面一样晃动的桌子。", facts: s => [['shaking', Math.abs(M.shake(s.c)) > 0.01 ? 'yes' : 'no']] },
  plain5: { text: "一座普通的塔。它晃得很厉害。", facts: () => [['lasted', `${M.TEST_SHAKES} 次晃动中的 ${M.DESIGNS[0][1]} 次`]] },
  braced5: { text: "一座有红色交叉斜撑的塔。斜撑加固了每一层,所以它晃得更少。", facts: () => [['lasted', `${M.TEST_SHAKES} 次晃动中的 ${M.DESIGNS[1][1]} 次`]] },
};

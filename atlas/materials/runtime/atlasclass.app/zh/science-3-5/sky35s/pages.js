// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const k = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第11章", title: "太阳、恒星、引力与影子", sub: "地球的自转和公转让我们看到什么",
    body: `
      <p class="lede">每天,太阳好像划过天空,影子也跟着摆动,长度不断变化。到了晚上,星星出来了。</p>
      <p>太阳其实没有在天空中移动。是地球在自转。这一章会说明,地球的自转、绕太阳的公转和它的重力,怎样解释我们看到的现象。</p>`,
    cam: { target: [ST.shadow, 2.5, 0], az: 18, el: 22, dist: 58 }, lit: 'sun3', look: {}, scene: 'shadow',
    fig: "一天中杆子的影子",
  },
  {
    kicker: "11.1 · 5年级", title: "重力向下拉", sub: "向下就是朝向地心",
    body: `
      <p class="lede"><b>重力</b>是物体之间的拉力。地球的重力把一切都拉向地球的<b>中心</b>。</p>
      <p>地球是一个球,所以不同地方的“下”是不一样的。图中,有人站在地球的四面。每个人松开一个球,每个球都朝着中心落下,落到那个人脚下的地面上。</p>
      <p>这就是地球另一边的人不会掉下去的原因。对他们来说,下也是朝向地心。</p>`,
    cam: { target: [ST.gravity, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'pull1', look: {}, scene: 'gravity',
    fig: "下就是朝向地心",
  },
  {
    kicker: "11.2 · 5年级", title: "太阳是一颗恒星", sub: "它看起来更亮,是因为离我们更近",
    body: `
      <p class="lede">太阳是一颗<b>恒星</b>,和我们夜里看到的那些一样。它看起来大得多、亮得多,是因为它离我们近得多。</p>
      <p>太阳离我们约 ${M.SUN_MKM} 百万千米。它的光大约要走 ${M.SUN_LIGHT[0]} 分 ${M.SUN_LIGHT[1]} 秒才到达我们这里。离我们第二近的恒星比邻星,大约在 ${M.PROXIMA_SHOW} 光年之外:它的光要走 ${Math.floor(M.PROXIMA_SHOW)} 多年才能到这里。它的距离大约是太阳的 ${k(M.TIMES_FARTHER)} 倍。</p>
      <p>你可以用两盏一模一样的灯看到同样的道理(编造的例子)。一盏离你 ${M.LAMPS.near} 米,另一盏离你 ${M.LAMPS.far} 米。近的那盏看起来亮得多。</p>
      <p class="small">距离数据:天文单位(IAU)和盖亚卫星对比邻星的测量。</p>`,
    cam: { target: [ST.stars + 0.5, 1.6, 0], az: 0, el: 10, dist: 56 }, lit: 'sun2', look: {}, scene: 'stars',
    fig: "两颗恒星,一近一远",
  },
  {
    kicker: "11.3 · 5年级", title: "一天中的影子", sub: "它们的长度和方向会改变",
    body: `
      <p class="lede">物体挡住阳光的地方就形成<b>影子</b>。影子总是指向背离太阳的方向。</p>
      <p>早晨,太阳低低地在东边,所以杆子的影子又长又指向西。中午,太阳最高,所以影子最短。傍晚,太阳低低地在西边,影子又变长了,指向东。</p>
      <p>下面是一根 ${M.POST} 米高的杆子在一个编造的日子里的情况:</p>
      ${rows(['time', "太阳的高度", 'shadow', "影子指向"], M.TABLE_H.map(h => [M.clock(h), `${Math.round(M.sunAlt(h))}°`, `${M.r2(M.shadowLen(h)).toFixed(2)} m`, M.way(M.sunAz(h) + 180)]))}`,
    cam: { target: [ST.shadow, 2.5, 0], az: -20, el: 30, dist: 48 }, lit: 'shadow3', look: {}, scene: 'shadow',
    fig: "影子摆动并变短",
  },
  {
    kicker: "11.4 · 5年级", title: "昼夜", sub: "地球每天自转一圈",
    body: `
      <p class="lede">地球绕着它的<b>轴</b>自转,每 ${M.DAY_H} 小时转一圈。这就是一天。</p>
      <p>太阳只照亮地球面向它的那一半。那一半是<b>白天</b>。另一半是<b>黑夜</b>。地球转动时,每个地方都从白天被带进黑夜,再回到白天。</p>
      <p>地球每小时转 ${M.DEG_PER_H}°。因为它向东转,所以太阳看起来从东边升起,在西边落下。</p>`,
    cam: { target: [ST.spin - 2.5, 0, 0], az: 16, el: 20, dist: 38 }, lit: 'person4', look: {}, scene: 'spin',
    fig: "地球在阳光下转动",
  },
  {
    kicker: "11.5 · 5年级", title: "一年中的星星", sub: "地球的公转改变了夜空",
    body: `
      <p class="lede">地球还会绕着太阳运行。绕一圈,也就是一次<b>公转</b>,需要一年:大约 ${M.YEAR_D} 天。</p>
      <p>夜晚,我们从地球背向太阳的黑暗一面向外望。地球沿轨道运行时,夜晚这一面朝向不同的星星。所以有些星星组成的图案,叫作<b>星座</b>,只有在一年中的某些时候才能看到。</p>
      <p>在北半球,${M.SKY[0][0]}在 ${M.SKY[0][1]} 出现在傍晚的天空中。${M.SKY[1][0]}在 ${M.SKY[1][1]} 出现在傍晚的天空中。</p>`,
    cam: { target: [ST.orbit, 0, 0], az: 0, el: 28, dist: 62 }, lit: 'earth5', look: {}, scene: 'orbit',
    fig: "地球的公转轨道和两个星座",
  },
];

export const PLATES = {
  ground3: { text: "平坦的地面,标出了北、南、东、西。", facts: () => [] },
  post3: { text: `一根 ${M.POST} 米高的杆子。它挡住了身后的阳光。`, facts: () => [['height', `${M.POST} m`]] },
  shadow3: { text: "杆子的影子。它指向背离太阳的方向,太阳最高时最短。", facts: s => { const h = M.hourOf(s.c); return [['time', M.clock(h)], ['length', M.shadowText(h)], ['points', M.way(M.sunAz(h) + 180)]]; } },
  sun3: { text: "一个编造的日子里的太阳:东边升起,中午在南边最高,西边落下。", facts: s => { const h = M.hourOf(s.c); return [['time', M.clock(h)], ['height', `${Math.round(M.sunAlt(h))}°`]]; } },
  path3: { text: "太阳在天空中的路径。它是地球自转造成的。", facts: () => [['highest', `中午 ${M.NOON_ALT}°`]] },
  earth1: { text: "地球,一个球。它的重力拉向它的中心。", facts: () => [] },
  people1: { text: "站在地球四面的人。对每个人来说,下都是朝向中心。", facts: () => [] },
  balls1: { text: "每个人扔下的球都朝地心落下。", facts: () => [] },
  pull1: { text: "重力的拉力:每支箭头都指向地心。", facts: () => [["下落的球越落越快", `每秒增加 ${M.G} 米/秒`]] },
  earth2: { text: "地球,我们在这里看星星。", facts: () => [] },
  sun2: { text: "太阳:一颗恒星,也是离我们最近的一颗。", facts: () => [['distance', `约 ${M.SUN_MKM} 百万千米`], ["光需要", `${M.SUN_LIGHT[0]} 分 ${M.SUN_LIGHT[1]} 秒`]] },
  view2: { text: "每颗恒星在地球上看起来有多大:它的大小除以它的距离。", facts: () => [] },
  star2: { text: "一颗和太阳一样大的恒星,但远得多,所以看起来像一个暗淡的小点。", facts: () => [["比邻星", `${M.PROXIMA_SHOW} light-years`], ["倍于太阳的距离", `about ${k(M.TIMES_FARTHER)}`]] },
  light2: { text: "光向地球传播。遥远恒星的光要走很多年才能到达。", facts: () => [] },
  earth4: { text: "地球,一面被太阳照亮。", facts: () => [] },
  axis4: { text: "地轴,地球绕着它自转的那条线。", facts: () => [["转一圈", `${M.DAY_H} hours`]] },
  equator4: { text: "赤道,随地球一起转动。", facts: () => [['turns', `每小时 ${M.DEG_PER_H}°`]] },
  person4: { text: "一个被地球自转带着走的人,从白天进入黑夜。", facts: s => [["当地时间", M.clock(M.hourAt(s.c))]] },
  sun5: { text: "太阳,在地球公转轨道的中心。", facts: () => [] },
  orbit5: { text: "地球绕太阳的路径。走一圈是一年。", facts: () => [["绕一圈", `${M.YEAR_D} days`]] },
  earth5: { text: "地球。箭头显示它的夜晚一面朝向哪里。", facts: s => [["夜空显示", M.facing(s.c) < 0 ? "其他恒星" : M.SKY[M.facing(s.c)][0]]] },
  stars05: { text: `${M.SKY[0][0]},北半球冬季傍晚天空中的一个星座。`, facts: () => [] },
  stars15: { text: `${M.SKY[1][0]},北半球夏季傍晚天空中的一个星座。`, facts: () => [] },
};

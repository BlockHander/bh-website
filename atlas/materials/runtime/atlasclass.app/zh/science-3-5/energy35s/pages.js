// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const best = M.DESIGNS.find(d => d[0] === M.BEST);

export const PAGES = [
  {
    kicker: "第 4 章", title: "能量", sub: "运动、碰撞、电路和资源",
    body: `
      <p class="lede"><b>能量</b>能让东西运动、发光、变热和发出声音。它不会被用完：它从一个地方移到另一个地方，并改变形式。</p>
      <p>图中，两个小球从两个斜面滚下，撞向两个纸杯。从更高处放手的球在底部速度更快，所以它把杯子推得更远。</p>`,
    cam: { target: [ST.ramp - 3, 1.2, 0], az: -22, el: 18, dist: 34 }, lit: 'high1', look: {}, scene: 'ramp',
    fig: "两个球，两个斜面",
  },
  {
    kicker: "4.1 · 4年级", title: "速度与能量", sub: "运动得越快，能量越多",
    body: `
      <p class="lede">运动的物体具有<b>动能</b>。它运动得越快，能量就越多。</p>
      <p>从斜面更高处放手的球，到达底部时速度更快。它有更多能量可以给出，所以把杯子推得更远。一个班级做了测试（虚构的结果）：</p>
      ${rows(["放手的高度", "杯子滑动的距离"], M.RAMP_TEST.map(([h, d]) => [`高 ${h} 厘米`, `${d} cm`]))}
      <p>看看规律：每高 ${M.RAMP_TEST[1][0] - M.RAMP_TEST[0][0]} 厘米，杯子就多滑 ${M.PER10} 厘米。</p>`,
    cam: { target: [ST.ramp - 3, 1, 0], az: 0, el: 26, dist: 32 }, lit: 'cupHigh1', look: {}, scene: 'ramp',
    fig: "从 30 厘米和 10 厘米处放手",
  },
  {
    kicker: "4.2 · 4年级", title: "碰撞中的能量", sub: "物体相撞时，能量会转移并改变形式",
    body: `
      <p class="lede">两个物体<b>碰撞</b>时，能量从一个物体转移到另一个物体。</p>
      <p>红球滚过来撞上蓝球。红球停下了。蓝球滚走了：能量转移到了它身上。</p>
      <p>你还听到了“咔嗒”一声。一部分能量变成了<b>声音</b>，还有一小部分变成了<b>热</b>。柱状图用虚构的单位来计数：红球原来有 ${M.E_BEFORE}。撞击之后，蓝球有 ${M.E_AFTER}，${M.E_LOST} 变成了声音和热。没有一点能量消失。</p>`,
    cam: { target: [ST.crash - 1, 1, -1.2], az: -10, el: 22, dist: 30 }, lit: 'sound2', look: {}, scene: 'crash',
    fig: "一个球撞上静止的球",
  },
  {
    kicker: "4.3 · 4年级", title: "能量的传递", sub: "声音、光、热和电流",
    body: `
      <p class="lede">能量会从一个地方传到另一个地方。它可以以<b>声音</b>、<b>光</b>、<b>热</b>和<b>电流</b>的形式传递。</p>
      <p>图中是一个<b>电路</b>：电池、导线、开关和灯泡连成一个回路。开关闭合时，回路是完整的。电流把能量从电池带到灯泡，灯泡发出光和热。</p>
      <p>开关断开时，回路就断了。电流停止，灯泡熄灭。</p>
      <p>导线也是用同样的方式把能量从发电厂送到千家万户。</p>`,
    cam: { target: [ST.circuit, 0.6, 0], az: -14, el: 46, dist: 22 }, lit: 'current3', look: {}, scene: 'circuit',
    fig: "电池、开关和灯泡",
  },
  {
    kicker: "4.4 · 4年级", title: "改变能量", sub: "设计一个转换能量的装置",
    body: `
      <p class="lede">许多装置把能量从一种形式转换成另一种形式。风扇把电能转换成运动。台灯把电能转换成光。</p>
      <p>一个班级设计了一台靠阳光运转的风扇。<b>太阳能电池板</b>把光转换成电能，<b>电动机</b>再把电能转换成运动。他们的标准和限制条件（虚构的数字）：</p>
      <ul class="rules">
        <li>标准：风扇在阳光下每分钟至少转 ${M.NEED.turns} 圈。</li>
        <li>限制条件：电池板的价格不超过 $${M.NEED.cost}。</li>
      </ul>
      ${rows(['design', 'panel', "每分钟转的圈数", 'cost'], M.DESIGNS.map(([n, p, t, c]) => [n, p, String(t), `$${c}`]))}
      <p>只有设计 ${M.BEST} 同时满足标准和限制条件。</p>`,
    cam: { target: [ST.device - 1, 2, 0], az: -12, el: 12, dist: 24 }, lit: 'fan4', look: {}, scene: 'device',
    fig: "太阳能电池板带动风扇转动",
  },
  {
    kicker: '4.5 · Grade 4', title: "能源", sub: "可再生和不可再生",
    body: `
      <p class="lede">我们使用的能量来自<b>自然资源</b>。</p>
      <ul class="rules">
        <li><b>不可再生</b>资源会用完。石油、天然气和煤是<b>化石燃料</b>：它们是由远古的植物和动物经过数百万年形成的。核电站用的燃料是从岩石中开采出来的。</li>
        <li><b>可再生</b>资源能自然补充：阳光、风、流动的水，以及木材和其他植物。</li>
      </ul>
      ${rows(['source', "2023 年美国能源的份额"], M.SOURCES.map(S => [S.name, `${S.pct}%`]))}
      <p>化石燃料提供了这个国家所用能量的约 ${M.FOSSIL}%。燃烧它们会把烟和气体排进空气，开采它们会改变土地。可再生能源造成的污染较少，但在建设的地方也会改变土地。</p>
      <p class="small">份额来自美国能源信息署，已四舍五入，所以加起来不正好是 100%。</p>`,
    cam: { target: [ST.sources, 3, 0], az: 0, el: 8, dist: 32 }, lit: 'renew5', look: {}, scene: 'sources',
    fig: "2023 年美国能源的来源",
  },
];

export const PLATES = {
  floor1: { text: "一块平整的地面。杯子被撞后在上面滑动。", facts: () => [] },
  high1: { text: `这个球从 ${M.HIGH[0]} 厘米高处放手。它在底部速度更快。`, facts: s => [["当前速度", `${M.lane(s.c, M.HIGH[0] / 10, M.HIGH[1] / 5).v.toFixed(1)}（图中单位）`]] },
  low1: { text: `这个球从 ${M.LOW[0]} 厘米高处放手。它在底部速度更慢。`, facts: s => [["当前速度", `${M.lane(s.c, M.LOW[0] / 10, M.LOW[1] / 5).v.toFixed(1)}（图中单位）`]] },
  cupHigh1: { text: "被较快的球撞到的杯子。更多的能量把它推得更远。", facts: () => [['slid', `${M.HIGH[1]} cm`]] },
  cupLow1: { text: "被较慢的球撞到的杯子。它滑得较近。", facts: () => [['slid', `${M.LOW[1]} cm`]] },
  floor2: { text: "一块光滑的地面。球沿直线滚动。", facts: () => [] },
  ballA2: { text: "滚动的球。撞上之前，它具有动能。", facts: s => [['energy', `${M.bars2(s.c)[0]} units`]] },
  ballB2: { text: "被撞的球。能量转移到了它身上，它滚走了。", facts: s => [['energy', `${M.bars2(s.c)[1]} units`]] },
  sound2: { text: "“咔嗒”声。一部分能量变成了声音，还有一小部分变成了热。", facts: () => [["声音和热", `${M.E_LOST} unit`]] },
  bars2: { text: "用虚构单位表示的能量。撞击前后，总量保持不变。", facts: s => { const [a, b, l] = M.bars2(s.c); return [["滚动的球", String(a)], ["被撞的球", String(b)], ["声音和热", String(l)], ['total', String(a + b + l)]]; } },
  board3: { text: "托着电路的木板。", facts: () => [] },
  battery3: { text: "电池储存能量，并推动电流绕回路流动。", facts: () => [] },
  wires3: { text: "导线：电流的通路，绕一整圈。", facts: () => [] },
  switch3: { text: "开关使回路闭合或断开。", facts: s => [['switch', M.isOn(s.c) ? 'closed' : 'open']] },
  bulb3: { text: "灯泡。电流把它细细的灯丝加热到发光。", facts: s => [['bulb', M.isOn(s.c) ? 'on' : 'off']] },
  light3: { text: "光和热：离开灯泡的能量。", facts: () => [] },
  current3: { text: "只有回路闭合时，电流才会流动。", facts: s => [['current', M.isOn(s.c) ? 'flowing' : 'stopped']] },
  table4: { text: "全班测试风扇的桌子。", facts: () => [] },
  sun4: { text: "太阳，光能的来源。", facts: () => [] },
  rays4: { text: "阳光把能量带给电池板。", facts: () => [] },
  panel4: { text: "太阳能电池板把光能转换成电能。", facts: () => [['design', `${M.BEST}, ${best[1]}`]] },
  wire4: { text: "导线把电流送到电动机。", facts: () => [] },
  motor4: { text: "电动机把电能转换成运动。", facts: () => [] },
  fan4: { text: `正在旋转的风扇。设计 ${M.BEST} 每分钟转 ${best[2]} 圈。`, facts: () => [["每分钟转的圈数", String(best[2])], ['cost', `$${best[3]}`]] },
  base5: { text: "每根柱子表示一种来源占 2023 年美国所用全部能量的份额。", facts: () => [["来自化石燃料", `${M.FOSSIL}%`]] },
  ...Object.fromEntries(M.SOURCES.map(S => [`${S.key}5`, { text: `${S.name[0].toUpperCase() + S.name.slice(1)}: ${S.kind}.`, facts: () => [['share', `${S.pct}%`]] }])),
};

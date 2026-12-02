// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第1章", title: "力与磁铁", sub: "推、拉、平衡和磁铁",
    body: `
      <p class="lede"><b>力</b>就是推或拉。力能让物体开始运动、停下来、加快、减慢，也能让物体转向。</p>
      <p>图中，两队在拉一根绳子。双方的拉力相等时，绳子保持不动。当第五个孩子加入某一边时，绳子就向那一边移动。</p>`,
    cam: { target: [ST.tug, 1.4, 0], az: -14, el: 12, dist: 34 }, lit: 'rope1', look: {}, scene: 'tug',
    fig: "拔河",
  },
  {
    kicker: "1.1 · 3年级", title: "推和拉", sub: "每个力都有大小和方向",
    body: `
      <p class="lede">每个力都有<b>大小</b>和<b>方向</b>。我们把它画成一个箭头：箭头指向力的方向，箭头越长，力越大。</p>
      <p>球沿直线滚动。在侧面的推力到来之前，没有什么能让它转向。这一推改变了它的<b>方向</b>，它以大约 ${M.TURN}° 滚了出去。</p>
      <p>和球运动方向相同的推力会让它加快。和它运动方向相反的推力会让它减慢或停下。</p>`,
    cam: { target: [ST.push, 0.6, -1], az: -18, el: 42, dist: 30 }, lit: 'push2', look: {}, scene: 'push',
    fig: "一推让滚动的球转向",
  },
  {
    kicker: "1.2 · 3年级", title: "平衡力与不平衡力", sub: "相等的拉力互相抵消；不相等的拉力使物体运动",
    body: `
      <p class="lede">作用在物体上的力大小相等、方向相反时，它们是<b>平衡</b>的。物体不会开始运动。</p>
      <p>这里每个孩子拉得一样用力。${M.LEFT} 人向左拉，${M.RIGHT} 人向右拉：平衡了，旗子停在中线上方。</p>
      <p>然后第五个孩子加入右队。现在 ${M.RIGHT2} 人向右拉，只有 ${M.LEFT} 人向左拉。这些力是<b>不平衡</b>的，所以绳子向右移动。</p>
      <p>桌上的书受到的力也是平衡的：重力把它往下拉，桌子同样用力把它往上托。</p>`,
    cam: { target: [ST.tug, 1.6, 0], az: 0, el: 8, dist: 32 }, lit: 'forces1', look: {}, scene: 'tug',
    fig: "四对四，然后是四对五",
  },
  {
    kicker: '1.3 · Grade 3', title: "有规律的运动", sub: "运动重复出现时，你可以预测它",
    body: `
      <p class="lede">有些运动按<b>规律</b>重复。如果你能看出规律，就能预测接下来会发生什么。</p>
      <p>一架链条约 ${M.LEN} 米长的秋千，大约每 ${M.PERIOD} 秒来回一次。它在每一端慢下来，停一小会儿，再荡回来。</p>
      <p>所以你可以预测：${M.PREDICT_N} 次摆动大约需要 ${M.PREDICT_T} 秒。你还能预测其他规律：球滚下斜面、跷跷板上下运动、旋转的陀螺。</p>`,
    cam: { target: [ST.swing, 2.4, 0], az: 10, el: 6, dist: 26 }, lit: 'bob3', look: {}, scene: 'swing',
    fig: "秋千保持着自己的节拍",
  },
  {
    kicker: '1.4 · Grade 3', title: "磁铁与静电", sub: "不用接触就能起作用的力",
    body: `
      <p class="lede"><b>磁铁</b>不用接触就能吸引铁和钢。它不吸引木头、塑料、纸、玻璃或铝。</p>
      <p>每块磁铁都有一个<b>北极</b>和一个<b>南极</b>。异名磁极<b>相吸</b>（拉到一起）。同名磁极<b>相斥</b>（推开）。图中，可以自由滑动的磁铁滑过来，被转过身，然后被推开。</p>
      <p>磁铁靠得越近，力越强。一个班级测试了一块磁铁隔着几叠纸的情况（虚构的结果）：</p>
      ${rows(['gap', "吸住的回形针数量"], M.CLIPS.map(([cm, n]) => [`${cm} cm`, String(n)]))}
      <p><b>静电</b>也是不用接触就能起作用。用气球在头发上摩擦，气球就会把你的头发吸向它。</p>`,
    cam: { target: [ST.magnets + 1.6, 1, 0], az: -8, el: 18, dist: 28 }, lit: 'magB4', look: {}, scene: 'magnets',
    fig: "两根条形磁铁",
  },
  {
    kicker: "1.5 · 3年级", title: "用磁铁解决问题", sub: "标准、限制条件和测试",
    body: `
      <p class="lede">工程师解决问题。他们先列出<b>标准</b>（设计必须做到什么）和<b>限制条件</b>（限制，如成本或材料）。</p>
      <p>问题：一扇柜门总是摆动着打开。一个班级打算做一个磁铁门扣（虚构的数字）。</p>
      <ul class="rules">
        <li>标准：强到足以让门保持关闭（至少吸住 ${M.NEED.min} 个回形针），但小孩也容易打开（吸住的不超过 ${M.NEED.max} 个）。</li>
        <li>限制条件：价格不超过 $${M.NEED.cost}。</li>
      </ul>
      ${rows(['design', 'magnet', "吸住的回形针数量", 'cost'], M.DESIGNS.map(([n, m, k, c]) => [n, m, String(k), `$${c}`]))}
      <p>他们用同样的方法测试每一个设计。只有设计 ${M.BEST} 满足所有标准和限制条件。</p>`,
    cam: { target: [ST.latch + 0.6, 1.5, 0.8], az: 28, el: 18, dist: 24 }, lit: 'magnet5', look: {}, scene: 'latch',
    fig: "磁铁门扣",
  },
];

export const PLATES = {
  floor1: { text: "地面，上面有一条标出中间位置的线。", facts: () => [] },
  rope1: { text: "绳子。它上面的红旗显示它朝哪个方向移动。", facts: s => [['moved', `向右 ${M.shift(s.c).toFixed(1)} 米`]] },
  left1: { text: `${M.LEFT} 个孩子向左拉，每个人都一样用力。`, facts: () => [['pullers', String(M.LEFT)]] },
  right1: { text: "右队。红衣孩子在中途加入。", facts: s => [['pullers', String(M.pullsAt(s.c)[1])]] },
  forces1: { text: "用箭头表示的两个拉力。箭头相等就是平衡。当一边更强时，会出现一个红色箭头。", facts: s => { const [l, r] = M.pullsAt(s.c); return [['left', String(l)], ['right', String(r)], ['forces', l === r ? 'balanced' : 'unbalanced']]; } },
  floor2: { text: "一块平整的地面。上面没有东西能让球转向。", facts: () => [] },
  ball2: { text: "球一直沿直线滚动，直到有力改变它的运动。", facts: () => [["被推得转向", `${M.TURN}°`]] },
  path2: { text: "它的路径：一段直线，在受推处转向，然后是新的一段直线。", facts: () => [] },
  push2: { text: "来自侧面的推力。它的方向决定球转向哪边。", facts: () => [] },
  motion2: { text: "蓝色箭头显示球正朝哪个方向运动。", facts: () => [] },
  frame3: { text: "秋千架托着链条的顶端，使它保持不动。", facts: () => [] },
  bob3: { text: `一架链条长 ${M.LEN} 米的秋千。每次它都保持同样的节拍。`, facts: s => [["摆一次", `约 ${M.PERIOD} 秒`], ["已完成的摆动次数", String(M.swingsDone(s.c))]] },
  ends3: { text: "秋千的两端。它在每一端都停一小会儿。", facts: () => [["偏离正下方", `${M.AMP}°`]] },
  table4: { text: "一张光滑的桌子，磁铁可以滑动。", facts: () => [] },
  magA4: { text: "一根固定不动的条形磁铁。它的北极（红色）朝右。", facts: () => [] },
  magB4: { text: "一块可以自由滑动的磁铁。S 极对着 N 极：被吸过来。转过身，N 极对着 N 极：被推开。", facts: s => [["相对的磁极", M.attracts(s.c) ? "S 和 N" : "N 和 N"], ['force', M.attracts(s.c) ? 'attract' : 'repel']] },
  force4: { text: "自由磁铁受到的磁力。磁铁靠得越近，磁力越强。", facts: () => M.CLIPS.map(([cm, n]) => [`间隙 ${cm} 厘米`, `${n} clips`]) },
  cabinet5: { text: "一个柜门关不住的柜子。", facts: () => [] },
  magnet5: { text: `门扣磁铁，设计 ${M.BEST}：强到足以固定柜门，又容易打开。`, facts: () => { const d = M.DESIGNS.find(x => x[0] === M.BEST); return [["吸住的回形针数量", String(d[2])], ['cost', `$${d[3]}`]]; } },
  door5: { text: "柜门。边上的一块钢板被磁铁吸住。", facts: s => [['door', M.doorOpen(s.c) < 0.02 ? 'shut' : 'open']] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 1 章", title: "力與磁鐵", sub: "推、拉、平衡與磁鐵",
    body: `
      <p class="lede"><b>力</b>是推或拉。力可以讓東西開始移動、停下來、加速、減速和轉彎。</p>
      <p>在圖中,兩隊在拉一條繩子。只要兩邊的拉力一樣大,繩子就保持不動。當第五個孩子加入其中一邊時,繩子就往那一邊移動。</p>`,
    cam: { target: [ST.tug, 1.4, 0], az: -14, el: 12, dist: 34 }, lit: 'rope1', look: {}, scene: 'tug',
    fig: "一場拔河",
  },
  {
    kicker: "1.1 · 3 年級", title: "推與拉", sub: "每個力都有大小和方向",
    body: `
      <p class="lede">每個力都有<b>大小</b>和<b>方向</b>。我們用箭頭來畫它:箭頭指向力的方向,箭頭越長,力就越大。</p>
      <p>球沿著直線滾動。在側面有一個推力來之前,沒有東西讓它轉彎。這個推力改變了它的<b>方向</b>,於是它以大約 ${M.TURN}° 的角度滾走。</p>
      <p>如果在球移動的同一個方向推它,它就會加速。如果逆著它的運動方向推,它就會減速或停下來。</p>`,
    cam: { target: [ST.push, 0.6, -1], az: -18, el: 42, dist: 30 }, lit: 'push2', look: {}, scene: 'push',
    fig: "一個推力讓滾動的球轉彎",
  },
  {
    kicker: "1.2 · 3 年級", title: "平衡的力與不平衡的力", sub: "相等的拉力互相抵消;不相等的拉力會讓東西移動",
    body: `
      <p class="lede">當作用在物體上的力大小相等、方向相反時,它們是<b>平衡</b>的。物體不會開始移動。</p>
      <p>這裡每個孩子都用一樣大的力拉。${M.LEFT} 人往左拉,${M.RIGHT} 人往右拉:力是平衡的,旗子停在中線上方。</p>
      <p>然後第五個孩子加入右邊的隊伍。現在有 ${M.RIGHT2} 人往右拉,只有 ${M.LEFT} 人往左拉。這些力是<b>不平衡</b>的,所以繩子往右移動。</p>
      <p>桌上的一本書,受到的力也是平衡的:重力把它往下拉,桌子用一樣大的力把它往上推。</p>`,
    cam: { target: [ST.tug, 1.6, 0], az: 0, el: 8, dist: 32 }, lit: 'forces1', look: {}, scene: 'tug',
    fig: "四對四,然後變成四對五",
  },
  {
    kicker: '1.3 · Grade 3', title: "有規律的運動", sub: "運動重複出現時,你就能預測它",
    body: `
      <p class="lede">有些運動會依照<b>規律</b>重複出現。如果你看出規律,就能預測接下來會發生什麼。</p>
      <p>一個吊在約 ${M.LEN} 公尺長鏈子上的鞦韆,大約每 ${M.PERIOD} 秒會擺出去再擺回來一次。它在每一端都會變慢,停一下,再擺回來。</p>
      <p>所以你可以預測:擺 ${M.PREDICT_N} 次大約要 ${M.PREDICT_T} 秒。你還可以預測其他有規律的運動:球滾下斜坡、蹺蹺板上上下下、轉動的陀螺。</p>`,
    cam: { target: [ST.swing, 2.4, 0], az: 10, el: 6, dist: 26 }, lit: 'bob3', look: {}, scene: 'swing',
    fig: "一個保持節拍的鞦韆",
  },
  {
    kicker: '1.4 · Grade 3', title: "磁鐵與靜電", sub: "不用碰到也能作用的力",
    body: `
      <p class="lede"><b>磁鐵</b>不用碰到,就能吸引鐵和鋼。它不會吸引木頭、塑膠、紙、玻璃或鋁。</p>
      <p>每塊磁鐵都有<b>北極</b>和<b>南極</b>。不同的極會<b>相吸</b>(拉在一起)。相同的極會<b>相斥</b>(推開)。在圖中,可以自由移動的磁鐵滑過來,被轉個方向,然後被推開。</p>
      <p>磁鐵靠得越近,力就越強。一個班級用一塊磁鐵隔著一疊疊的紙來測試(結果是假設的):</p>
      ${rows(['gap', "吸住的迴紋針數"], M.CLIPS.map(([cm, n]) => [`${cm} cm`, String(n)]))}
      <p><b>靜電</b>也是不用碰到就能作用。把氣球在頭髮上摩擦,氣球就會把你的頭髮吸向它。</p>`,
    cam: { target: [ST.magnets + 1.6, 1, 0], az: -8, el: 18, dist: 28 }, lit: 'magB4', look: {}, scene: 'magnets',
    fig: "兩塊條形磁鐵",
  },
  {
    kicker: "1.5 · 3 年級", title: "用磁鐵解決問題", sub: "條件、限制與測試",
    body: `
      <p class="lede">工程師解決問題。首先他們列出<b>條件</b>(設計必須做到什麼)和<b>限制</b>(像是成本或材料這樣的限度)。</p>
      <p>問題:一扇櫃門一直自己打開。一個班級計畫做一個磁鐵門扣(數字是假設的)。</p>
      <ul class="rules">
        <li>條件:要夠強,能讓門保持關著(至少吸住 ${M.NEED.min} 個迴紋針),但小孩也要能輕鬆打開(吸住的不超過 ${M.NEED.max} 個)。</li>
        <li>限制:花費不超過 $${M.NEED.cost}。</li>
      </ul>
      ${rows(['design', 'magnet', "吸住的迴紋針數", 'cost'], M.DESIGNS.map(([n, m, k, c]) => [n, m, String(k), `$${c}`]))}
      <p>他們用同樣的方法測試每個設計。只有設計 ${M.BEST} 符合所有條件和限制。</p>`,
    cam: { target: [ST.latch + 0.6, 1.5, 0.8], az: 28, el: 18, dist: 24 }, lit: 'magnet5', look: {}, scene: 'latch',
    fig: "一個磁鐵門扣",
  },
];

export const PLATES = {
  floor1: { text: "地面,有一條線標出中間。", facts: () => [] },
  rope1: { text: "繩子。它的紅旗顯示它往哪個方向移動。", facts: s => [['moved', `向右 ${M.shift(s.c).toFixed(1)} 公尺`]] },
  left1: { text: `${M.LEFT} 個孩子往左拉,每個人都用一樣大的力。`, facts: () => [['pullers', String(M.LEFT)]] },
  right1: { text: "右邊的隊伍。紅衣服的孩子在中途加入。", facts: s => [['pullers', String(M.pullsAt(s.c)[1])]] },
  forces1: { text: "用箭頭表示的兩個拉力。箭頭一樣長就是平衡。當一邊比較強時,就會出現一個紅箭頭。", facts: s => { const [l, r] = M.pullsAt(s.c); return [['left', String(l)], ['right', String(r)], ['forces', l === r ? 'balanced' : 'unbalanced']]; } },
  floor2: { text: "一片平坦的地板。上面沒有東西讓球轉彎。", facts: () => [] },
  ball2: { text: "球會一直直直地滾,直到有力改變它的運動。", facts: () => [["被推力轉了彎", `${M.TURN}°`]] },
  path2: { text: "它的路徑:一條直線,在推力出現的地方轉彎,然後又是一條新的直線。", facts: () => [] },
  push2: { text: "來自側面的推力。它的方向決定球往哪個方向轉。", facts: () => [] },
  motion2: { text: "藍色箭頭顯示球正往哪個方向移動。", facts: () => [] },
  frame3: { text: "鞦韆架的框架讓鏈子的頂端保持不動。", facts: () => [] },
  bob3: { text: `吊在 ${M.LEN} 公尺長鏈子上的鞦韆。它每次都保持同樣的節拍。`, facts: s => [["擺一次", `約 ${M.PERIOD} 秒`], ["已完成的擺動次數", String(M.swingsDone(s.c))]] },
  ends3: { text: "鞦韆的兩端。它在每一端都會停一下。", facts: () => [["從正下方擺出去", `${M.AMP}°`]] },
  table4: { text: "一張光滑的桌子,磁鐵才能滑動。", facts: () => [] },
  magA4: { text: "一塊固定不動的條形磁鐵。它的北極(紅色)朝向右邊。", facts: () => [] },
  magB4: { text: "一塊可以自由滑動的磁鐵。S 極對著 N 極:被拉過去。轉個方向,N 極對著 N 極:被推開。", facts: s => [["相對的極", M.attracts(s.c) ? "S 和 N" : "N 和 N"], ['force', M.attracts(s.c) ? 'attract' : 'repel']] },
  force4: { text: "作用在自由磁鐵上的磁力。磁鐵靠得越近,力就越強。", facts: () => M.CLIPS.map(([cm, n]) => [`間隔 ${cm} 公分`, `${n} clips`]) },
  cabinet5: { text: "一個門關不住的櫃子。", facts: () => [] },
  magnet5: { text: `門扣磁鐵,設計 ${M.BEST}:夠強,能吸住門,又容易打開。`, facts: () => { const d = M.DESIGNS.find(x => x[0] === M.BEST); return [["吸住的迴紋針數", String(d[2])], ['cost', `$${d[3]}`]]; } },
  door5: { text: "門。邊緣上的一片鋼板被磁鐵吸住。", facts: s => [['door', M.doorOpen(s.c) < 0.02 ? 'shut' : 'open']] },
};

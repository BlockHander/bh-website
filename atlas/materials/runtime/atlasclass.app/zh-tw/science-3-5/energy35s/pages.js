// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const best = M.DESIGNS.find(d => d[0] === M.BEST);

export const PAGES = [
  {
    kicker: "第 4 章", title: "能量", sub: "運動、碰撞、電路與資源",
    body: `
      <p class="lede"><b>能量</b>是讓東西移動、發光、變熱和發出聲音的力量。它不會被用完:它會從一個地方移到另一個地方,也會改變形式。</p>
      <p>在圖中,兩顆球從兩個斜坡滾下,撞上兩個紙杯。從比較高的地方放開的球,到了底部跑得比較快,所以把杯子推得比較遠。</p>`,
    cam: { target: [ST.ramp - 3, 1.2, 0], az: -22, el: 18, dist: 34 }, lit: 'high1', look: {}, scene: 'ramp',
    fig: "兩顆球,兩個斜坡",
  },
  {
    kicker: "4.1 · 4 年級", title: "速度與能量", sub: "移動得越快,能量越多",
    body: `
      <p class="lede">移動中的物體有<b>運動能量</b>。它移動得越快,能量就越多。</p>
      <p>從斜坡較高處放開的球,到了底部時移動得比較快。它有更多能量可以傳出去,所以把杯子推得比較遠。一個班級做了這個實驗(以下是假設的結果):</p>
      ${rows(["放開的高度", "杯子滑了"], M.RAMP_TEST.map(([h, d]) => [`${h} 公分高`, `${d} cm`]))}
      <p>看出規律了嗎:每高 ${M.RAMP_TEST[1][0] - M.RAMP_TEST[0][0]} 公分,杯子就多滑 ${M.PER10} 公分。</p>`,
    cam: { target: [ST.ramp - 3, 1, 0], az: 0, el: 26, dist: 32 }, lit: 'cupHigh1', look: {}, scene: 'ramp',
    fig: "從 30 公分和 10 公分放開",
  },
  {
    kicker: "4.2 · 4 年級", title: "碰撞中的能量", sub: "物體相撞時,能量會移動和改變",
    body: `
      <p class="lede">兩個物體<b>碰撞</b>時,能量會從一個移到另一個。</p>
      <p>紅球滾過去,撞上藍球。紅球停下來。藍球滾走了:能量移進了它裡面。</p>
      <p>你也會聽到「喀」的一聲。有些能量變成了<b>聲音</b>,還有一點變成了<b>熱</b>。長條用假設的單位來計算:紅球有 ${M.E_BEFORE}。撞擊之後,藍球有 ${M.E_AFTER},有 ${M.E_LOST} 變成了聲音和熱。沒有一點能量消失。</p>`,
    cam: { target: [ST.crash - 1, 1, -1.2], az: -10, el: 22, dist: 30 }, lit: 'sound2', look: {}, scene: 'crash',
    fig: "一顆球撞上一顆靜止的球",
  },
  {
    kicker: "4.3 · 4 年級", title: "移動中的能量", sub: "聲音、光、熱和電流",
    body: `
      <p class="lede">能量會從一個地方移到另一個地方。它可以用<b>聲音</b>、<b>光</b>、<b>熱</b>和<b>電流</b>的方式傳送。</p>
      <p>圖中是一個<b>電路</b>:電池、電線、開關和燈泡連成一個迴路。開關關上時,迴路是完整的。電流把能量從電池帶到燈泡,燈泡就發出光和熱。</p>
      <p>開關打開時,迴路就斷了。電流停止,燈泡就暗了。</p>
      <p>電線也是用同樣的方式,把能量從發電廠送到家裡。</p>`,
    cam: { target: [ST.circuit, 0.6, 0], az: -14, el: 46, dist: 22 }, lit: 'current3', look: {}, scene: 'circuit',
    fig: "一個電池、一個開關和一個燈泡",
  },
  {
    kicker: "4.4 · 4 年級", title: "改變能量", sub: "設計一個能轉換能量的裝置",
    body: `
      <p class="lede">許多裝置會把能量從一種形式變成另一種形式。風扇把電能變成運動。檯燈把電能變成光。</p>
      <p>一個班級要設計一台靠陽光運轉的風扇。<b>太陽能板</b>把光變成電能,<b>馬達</b>再把電能變成運動。他們的條件和限制(假設的數字):</p>
      <ul class="rules">
        <li>條件:風扇在陽光下每分鐘至少轉 ${M.NEED.turns} 圈。</li>
        <li>限制:太陽能板的價錢不超過 $${M.NEED.cost}。</li>
      </ul>
      ${rows(['design', 'panel', "每分鐘轉的圈數", 'cost'], M.DESIGNS.map(([n, p, t, c]) => [n, p, String(t), `$${c}`]))}
      <p>只有設計 ${M.BEST} 同時符合條件和限制。</p>`,
    cam: { target: [ST.device - 1, 2, 0], az: -12, el: 12, dist: 24 }, lit: 'fan4', look: {}, scene: 'device',
    fig: "太陽能板讓風扇轉動",
  },
  {
    kicker: '4.5 · Grade 4', title: "能源", sub: "可再生與不可再生",
    body: `
      <p class="lede">我們用的能量來自<b>天然資源</b>。</p>
      <ul class="rules">
        <li><b>不可再生</b>的資源會用完。石油、天然氣和煤是<b>化石燃料</b>:它們是由遠古的植物和動物經過數百萬年形成的。核能發電廠用的燃料是從岩石中開採出來的。</li>
        <li><b>可再生</b>的資源會自然補充回來:陽光、風、流動的水,以及木材和其他植物。</li>
      </ul>
      ${rows(['source', "占美國能源的比例,2023"], M.SOURCES.map(S => [S.name, `${S.pct}%`]))}
      <p>化石燃料提供了這個國家所用能量的約 ${M.FOSSIL}%。燃燒它們會把煙和氣體排進空氣裡,開採它們也會改變土地。可再生能源造成的汙染比較少,但蓋設施的地方也會改變土地。</p>
      <p class="small">比例來自美國能源資訊署,經過四捨五入,所以加起來不會剛好是 100%。</p>`,
    cam: { target: [ST.sources, 3, 0], az: 0, el: 8, dist: 32 }, lit: 'renew5', look: {}, scene: 'sources',
    fig: "2023 年美國的能量來自哪裡",
  },
];

export const PLATES = {
  floor1: { text: "一片平坦的地板。杯子被撞後會沿著它滑動。", facts: () => [] },
  high1: { text: `從 ${M.HIGH[0]} 公分高放開的球。它到了底部移動得比較快。`, facts: s => [["現在的速度", `${M.lane(s.c, M.HIGH[0] / 10, M.HIGH[1] / 5).v.toFixed(1)}(圖中的單位)`]] },
  low1: { text: `從 ${M.LOW[0]} 公分高放開的球。它到了底部移動得比較慢。`, facts: s => [["現在的速度", `${M.lane(s.c, M.LOW[0] / 10, M.LOW[1] / 5).v.toFixed(1)}(圖中的單位)`]] },
  cupHigh1: { text: "被比較快的球撞到的杯子。比較多的能量把它推得比較遠。", facts: () => [['slid', `${M.HIGH[1]} cm`]] },
  cupLow1: { text: "被比較慢的球撞到的杯子。它滑得比較近。", facts: () => [['slid', `${M.LOW[1]} cm`]] },
  floor2: { text: "一片平滑的地板。球沿著直線滾動。", facts: () => [] },
  ballA2: { text: "滾動的球。在撞到之前,它有運動能量。", facts: s => [['energy', `${M.bars2(s.c)[0]} units`]] },
  ballB2: { text: "被撞的球。能量移進了它裡面,它就滾走了。", facts: s => [['energy', `${M.bars2(s.c)[1]} units`]] },
  sound2: { text: "那一聲「喀」。有些能量變成了聲音,還有一點變成了熱。", facts: () => [["聲音和熱", `${M.E_LOST} unit`]] },
  bars2: { text: "以假設單位表示的能量。撞擊前後的總量保持不變。", facts: s => { const [a, b, l] = M.bars2(s.c); return [["滾動的球", String(a)], ["被撞的球", String(b)], ["聲音和熱", String(l)], ['total', String(a + b + l)]]; } },
  board3: { text: "放電路的板子。", facts: () => [] },
  battery3: { text: "電池儲存能量,並把電流推過整個迴路。", facts: () => [] },
  wires3: { text: "電線:讓電流繞完一整圈的路。", facts: () => [] },
  switch3: { text: "開關能把迴路接通,也能把它切斷。", facts: s => [['switch', M.isOn(s.c) ? 'closed' : 'open']] },
  bulb3: { text: "燈泡。電流把它細細的線加熱,直到發光。", facts: s => [['bulb', M.isOn(s.c) ? 'on' : 'off']] },
  light3: { text: "光和熱:從燈泡離開的能量。", facts: () => [] },
  current3: { text: "只有迴路接通時,電流才會流動。", facts: s => [['current', M.isOn(s.c) ? 'flowing' : 'stopped']] },
  table4: { text: "班上測試風扇的桌子。", facts: () => [] },
  sun4: { text: "太陽,光能的來源。", facts: () => [] },
  rays4: { text: "陽光把能量帶到太陽能板。", facts: () => [] },
  panel4: { text: "太陽能板把光能變成電能。", facts: () => [['design', `${M.BEST}, ${best[1]}`]] },
  wire4: { text: "電線把電流送到馬達。", facts: () => [] },
  motor4: { text: "馬達把電能變成運動。", facts: () => [] },
  fan4: { text: `正在轉動的風扇。設計 ${M.BEST} 每分鐘轉 ${best[2]} 圈。`, facts: () => [["每分鐘轉的圈數", String(best[2])], ['cost', `$${best[3]}`]] },
  base5: { text: "每一條長條是一種能源占 2023 年美國使用的全部能量的比例。", facts: () => [["來自化石燃料", `${M.FOSSIL}%`]] },
  ...Object.fromEntries(M.SOURCES.map(S => [`${S.key}5`, { text: `${S.name[0].toUpperCase() + S.name.slice(1)}: ${S.kind}.`, facts: () => [['share', `${S.pct}%`]] }])),
};

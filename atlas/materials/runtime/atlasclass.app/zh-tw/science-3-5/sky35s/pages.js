// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const k = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第 11 章", title: "太陽、恆星、引力與影子", sub: "地球的自轉和公轉讓我們看到什麼",
    body: `
      <p class="lede">每一天,太陽好像都會越過天空,影子也會轉動並改變長度。到了晚上,星星出現了。</p>
      <p>太陽其實沒有在天空中移動。是地球在自轉。這一章說明地球的自轉、繞太陽的旅程和重力,如何解釋我們看到的現象。</p>`,
    cam: { target: [ST.shadow, 2.5, 0], az: 18, el: 22, dist: 58 }, lit: 'sun3', look: {}, scene: 'shadow',
    fig: "一根柱子的影子,在一天中的變化",
  },
  {
    kicker: "11.1 · 5 年級", title: "重力向下拉", sub: "而向下就是朝著地球的中心",
    body: `
      <p class="lede"><b>重力</b>是物體之間的拉力。地球的重力把所有東西拉向地球的<b>中心</b>。</p>
      <p>地球是一顆球,所以不同的地方,「向下」的方向也不同。圖中,人們站在地球的四邊。每個人都丟下一顆球,每顆球都落向中心,掉在那個人腳下的地面上。</p>
      <p>這就是為什麼世界另一邊的人不會掉下去。對他們來說,向下也是朝著地球的中心。</p>`,
    cam: { target: [ST.gravity, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'pull1', look: {}, scene: 'gravity',
    fig: "向下就是朝著地球的中心",
  },
  {
    kicker: "11.2 · 5 年級", title: "太陽是一顆恆星", sub: "它看起來比較亮,是因為它比較近",
    body: `
      <p class="lede">太陽是一顆<b>恆星</b>,和我們在夜晚看到的那些一樣。它看起來又大又亮,是因為它離我們近得多。</p>
      <p>太陽距離我們約 ${M.SUN_MKM} 百萬公里。它的光約要 ${M.SUN_LIGHT[0]} 分 ${M.SUN_LIGHT[1]} 秒才能到達我們這裡。離我們第二近的恆星比鄰星,約在 ${M.PROXIMA_SHOW} 光年之外:它的光要走超過 ${Math.floor(M.PROXIMA_SHOW)} 年才會到這裡。它的距離大約是太陽的 ${k(M.TIMES_FARTHER)} 倍。</p>
      <p>你可以用兩盞一模一樣的燈看出同樣的道理(虛構的例子)。一盞離你 ${M.LAMPS.near} 公尺,另一盞離你 ${M.LAMPS.far} 公尺。近的那盞看起來亮得多。</p>
      <p class="small">距離:天文單位(IAU)與蓋亞衛星對比鄰星的測量。</p>`,
    cam: { target: [ST.stars + 0.5, 1.6, 0], az: 0, el: 10, dist: 56 }, lit: 'sun2', look: {}, scene: 'stars',
    fig: "兩顆恆星,一近一遠",
  },
  {
    kicker: "11.3 · 5 年級", title: "一天中的影子", sub: "它們的長度和方向會改變",
    body: `
      <p class="lede">物體擋住陽光的地方就會形成<b>影子</b>。影子永遠指向遠離太陽的方向。</p>
      <p>早上,太陽低低地在東邊,所以柱子的影子很長,指向西邊。正午,太陽最高,所以影子最短。傍晚,太陽低低地在西邊,影子又變長,指向東邊。</p>
      <p>這是一根 ${M.POST} 公尺高的柱子,在一個虛構的日子裡:</p>
      ${rows(['time', "太陽高度", 'shadow', "影子指向"], M.TABLE_H.map(h => [M.clock(h), `${Math.round(M.sunAlt(h))}°`, `${M.r2(M.shadowLen(h)).toFixed(2)} m`, M.way(M.sunAz(h) + 180)]))}`,
    cam: { target: [ST.shadow, 2.5, 0], az: -20, el: 30, dist: 48 }, lit: 'shadow3', look: {}, scene: 'shadow',
    fig: "影子擺動並縮短",
  },
  {
    kicker: "11.4 · 5 年級", title: "晝與夜", sub: "地球一天自轉一圈",
    body: `
      <p class="lede">地球繞著它的<b>地軸</b>自轉,每 ${M.DAY_H} 小時轉一圈。這就是一天。</p>
      <p>太陽只照亮面向它的那半邊地球。那一半是<b>白天</b>。另一半是<b>夜晚</b>。隨著地球轉動,每個地方都會從白天被帶進夜晚,再回到白天。</p>
      <p>地球每小時轉 ${M.DEG_PER_H}°。因為它朝東邊轉,所以太陽看起來是從東邊升起、在西邊落下。</p>`,
    cam: { target: [ST.spin - 2.5, 0, 0], az: 16, el: 20, dist: 38 }, lit: 'person4', look: {}, scene: 'spin',
    fig: "在陽光下轉動的地球",
  },
  {
    kicker: "11.5 · 5 年級", title: "一年中的星星", sub: "地球的公轉改變了夜空",
    body: `
      <p class="lede">地球也會繞著太陽運行。繞一圈,也就是一次<b>公轉</b>,需要一年:約 ${M.YEAR_D} 天。</p>
      <p>晚上,我們從地球背對太陽的那一面往外看。地球沿著軌道移動時,夜晚的那一面會面向不同的星星。所以有些星星組成的圖案,叫做<b>星座</b>,只有在一年中的某些時候才看得到。</p>
      <p>在北半球,${M.SKY[0][0]}在 ${M.SKY[0][1]} 出現在傍晚的天空。${M.SKY[1][0]}在 ${M.SKY[1][1]} 出現在傍晚的天空。</p>`,
    cam: { target: [ST.orbit, 0, 0], az: 0, el: 28, dist: 62 }, lit: 'earth5', look: {}, scene: 'orbit',
    fig: "地球的軌道與兩個星座",
  },
];

export const PLATES = {
  ground3: { text: "平坦的地面,標出了北、南、東、西。", facts: () => [] },
  post3: { text: `一根 ${M.POST} 公尺高的柱子。它擋住後面的陽光。`, facts: () => [['height', `${M.POST} m`]] },
  shadow3: { text: "柱子的影子。它指向遠離太陽的方向,太陽最高時影子最短。", facts: s => { const h = M.hourOf(s.c); return [['time', M.clock(h)], ['length', M.shadowText(h)], ['points', M.way(M.sunAz(h) + 180)]]; } },
  sun3: { text: "一個虛構的日子裡的太陽:從東邊升起,正午在南邊最高,在西邊落下。", facts: s => { const h = M.hourOf(s.c); return [['time', M.clock(h)], ['height', `${Math.round(M.sunAlt(h))}°`]]; } },
  path3: { text: "太陽在天空中的路徑。它是由地球的自轉造成的。", facts: () => [['highest', `正午 ${M.NOON_ALT}°`]] },
  earth1: { text: "地球,一顆球。它的重力拉向它的中心。", facts: () => [] },
  people1: { text: "人們站在地球的四邊。對每個人來說,向下都是朝著中心。", facts: () => [] },
  balls1: { text: "每個人丟下的球都落向地球的中心。", facts: () => [] },
  pull1: { text: "重力的拉力:每個箭頭都指向地球的中心。", facts: () => [["落下的球會越來越快", `每秒增加 ${M.G} 公尺/秒`]] },
  earth2: { text: "地球,我們從這裡看星星。", facts: () => [] },
  sun2: { text: "太陽:一顆恆星,也是離我們最近的一顆。", facts: () => [['distance', `約 ${M.SUN_MKM} 百萬公里`], ["光要走", `${M.SUN_LIGHT[0]} 分 ${M.SUN_LIGHT[1]} 秒`]] },
  view2: { text: "每顆恆星從地球看起來有多大:它的大小除以它的距離。", facts: () => [] },
  star2: { text: "一顆和太陽一樣大的恆星,但遠得多,所以看起來只是一個暗暗的小點。", facts: () => [["比鄰星", `${M.PROXIMA_SHOW} light-years`], ["倍於太陽的距離", `about ${k(M.TIMES_FARTHER)}`]] },
  light2: { text: "光走向地球。遠方恆星的光要走好多年才會到達。", facts: () => [] },
  earth4: { text: "地球,一側被太陽照亮。", facts: () => [] },
  axis4: { text: "地軸,地球繞著轉的那條線。", facts: () => [["轉一圈", `${M.DAY_H} hours`]] },
  equator4: { text: "赤道,隨著地球一起轉動。", facts: () => [['turns', `每小時 ${M.DEG_PER_H}°`]] },
  person4: { text: "一個人被地球的自轉帶著,從白天進入夜晚。", facts: s => [["當地時間", M.clock(M.hourAt(s.c))]] },
  sun5: { text: "太陽,在地球軌道的中央。", facts: () => [] },
  orbit5: { text: "地球繞太陽的路徑。繞一圈是一年。", facts: () => [["繞一圈", `${M.YEAR_D} days`]] },
  earth5: { text: "地球。箭頭顯示它夜晚的那一面看向的方向。", facts: s => [["夜空顯示", M.facing(s.c) < 0 ? "其他恆星" : M.SKY[M.facing(s.c)][0]]] },
  stars05: { text: `${M.SKY[0][0]},北半球冬季傍晚天空的星座。`, facts: () => [] },
  stars15: { text: `${M.SKY[1][0]},北半球夏季傍晚天空的星座。`, facts: () => [] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第 7 章", title: "地球不斷變化的表面", sub: "岩層、風化、侵蝕與災害",
    body: `
      <p class="lede">地球的表面一直在改變。大部分的改變非常緩慢,像是河流把岩石磨掉。有些改變很快,像是地震。</p>
      <p>圖中,一層一層的岩石在很長的時間裡,一層疊在另一層上面。這些岩層記錄了土地過去的樣子。</p>`,
    cam: { target: [ST.layers + 1.5, 2, 0], az: -16, el: 12, dist: 36 }, lit: 'layers1', look: {}, scene: 'layers',
    fig: "岩層一層層堆起來",
  },
  {
    kicker: "7.1 · 4 年級", title: "岩層與化石", sub: "從懸崖上讀出故事",
    body: `
      <p class="lede">沙和泥一層一層平平地沉積下來,慢慢變硬成岩石。新的岩層形成在舊的岩層上面,所以<b>最老的岩層在最底下</b>。</p>
      ${rows(['layer', 'rock', "形成於"], M.LAYERS.map(([r, f], i) => [String(i + 1), cap(r), f]))}
      <p class="small">圖中的岩層是虛構的,用來說明這個道理。</p>
      <p><b>化石</b>是生物留在岩石裡的遺跡。某一層裡有海貝殼,就表示那層形成的時候,那個地方在水底下,即使今天那裡是乾燥的陸地或山。</p>`,
    cam: { target: [ST.layers + 1.5, 2, 0], az: 14, el: 10, dist: 34 }, lit: 'fossil1', look: {}, scene: 'layers',
    fig: "石灰岩裡的貝殼化石",
  },
  {
    kicker: "7.2 · 4 年級", title: "風化", sub: "把岩石打碎成更小的碎塊",
    body: `
      <p class="lede"><b>風化</b>會把岩石打碎成更小的碎塊。水、冰、風和植物都會造成風化。</p>
      <p>圖中,水填進岩石的裂縫。結冰時,體積會增加約 ${M.SWELL}%。冰把裂縫撐得更寬。冰融化,再灌滿,再結冰。一點一點地,岩石就裂開了。</p>
      <ul class="rules">
        <li><b>植物:</b>根長進裂縫,把裂縫撐開。</li>
        <li><b>風:</b>吹動的沙子把岩石刮掉。</li>
        <li><b>水:</b>流動的水讓石頭互相撞擊,並把它們磨圓。</li>
      </ul>`,
    cam: { target: [ST.weather, 1.4, 0], az: -12, el: 14, dist: 26 }, lit: 'ice2', look: {}, scene: 'weather',
    fig: "冰把岩石撐裂",
  },
  {
    kicker: "7.3 · 4 年級", title: "侵蝕與沉積", sub: "把碎塊搬走,再把它們放下",
    body: `
      <p class="lede"><b>侵蝕</b>會把破碎的岩石搬走。流動的水、風和冰造成大部分的侵蝕。</p>
      <p>圖中,一條河把沙子和石頭帶走,並把河道切得越來越深。河流到達大海的地方,水流變慢,把沙子放下來。放下來叫做<b>沉積</b>。久而久之,它會堆出一片新的土地,叫做<b>三角洲</b>。</p>
      <p>侵蝕通常很慢。科羅拉多河大約在最近 ${M.CANYON.myLo} 到 ${M.CANYON.myHi} 百萬年間切出了大峽谷。今天這個峽谷沿河約長 ${M.CANYON.miles} 英里,深約 ${M.CANYON.deepMi} 英里(${M.CANYON.deepKm} 公里)。</p>
      <p class="small">大峽谷的數字來自美國國家公園管理局。</p>`,
    cam: { target: [ST.river + 2, 0.8, 0], az: -28, el: 48, dist: 40 }, lit: 'sand3', look: {}, scene: 'river',
    fig: "一條河切出峽谷",
  },
  {
    kicker: "7.4 · 4 年級", title: "地圖上的規律", sub: "山、火山和地震在哪裡",
    body: `
      <p class="lede">地圖顯示地球上各種地形在哪裡。把它們放在同一張地圖上,就會出現規律。</p>
      <p>地球的外殼破裂成巨大的碎塊,叫做<b>板塊</b>。板塊相遇的地方,地面會因地震而搖晃,火山會形成,山脈也會被推高。</p>
      <p>許多板塊的邊緣環繞著太平洋。那裡有非常多的火山和地震,所以被稱為<b>環太平洋火山帶</b>。世界上約有 ${M.RING_PCT}% 的最大地震發生在這一帶。</p>
      <p class="small">地震的比例來自美國地質調查局。</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 58, dist: 44 }, lit: 'volcanoes4', look: {}, scene: 'map',
    fig: "環太平洋火山帶",
  },
  {
    kicker: "7.5 · 4 年級", title: "遠離災害,保持安全", sub: "減少傷害的設計",
    body: `
      <p class="lede">我們無法阻止地震、洪水或火山爆發。但我們可以設計方法,減少它們造成的傷害。</p>
      ${rows(['hazard', "一個解"], M.SOLUTIONS.map(([a, b]) => [cap(a), b]))}
      <p>一個班級蓋了幾座塔,在桌子上搖了 ${M.TEST_SHAKES} 次(虛構的結果):</p>
      ${rows(['design', "撐過的震動次數", "成本(積木)"], M.DESIGNS.map(([d, n, c]) => [cap(d), String(n), String(c)]))}
      <p>${M.BEST}撐得最久。工程師會像這樣比較各種設計,再選出成本最划算、效果最好的那一個。</p>`,
    cam: { target: [ST.shake, 2.2, 0], az: -10, el: 10, dist: 24 }, lit: 'braced5', look: {}, scene: 'shake',
    fig: "震動台上的兩座塔",
  },
];

export const PLATES = {
  layers1: { text: "一層一層疊起來的岩層。最底下那層最老。", facts: s => [["到目前為止的層數", String(M.layersDown(s.c))]] },
  fossil1: { text: `${M.LAYERS[M.FOSSIL][0]}裡的貝殼化石。這個地方曾經是一片淺海。`, facts: () => [['layer', `${M.FOSSIL + 1} of ${M.LAYERS.length}`]] },
  sea1: { text: "頁岩和石灰岩形成時,曾經覆蓋這個地方的海洋。", facts: () => [] },
  ground2: { text: "岩石下面的地面。", facts: () => [] },
  rock2: { text: "一塊有裂縫的大石頭。每次結冰,都把它撐得更寬一點。", facts: () => [] },
  ice2: { text: `裂縫裡的水。結冰後,它多占約 ${M.SWELL}% 的空間,把岩石撐開。`, facts: s => [['now', M.freeze(s.c) > 0.5 ? 'ice' : 'water'], [`${M.ICE_L} 毫升的水`, `約 ${M.ICE_AFTER} 毫升的冰`]] },
  plateau3: { text: "土地:河流向下切穿的一層層岩石。", facts: () => [] },
  river3: { text: "河:流動的水,把沙子和石頭帶走。", facts: () => [] },
  sea3: { text: "海。河流在這裡慢下來,把帶來的東西放下。", facts: () => [] },
  sand3: { text: "沙和泥:被河帶走(侵蝕),在海邊放下(沉積),堆出三角洲。", facts: () => [["大峽谷的深度", `約${M.CANYON.deepKm}公里`], ["切出它所需的時間", `約 ${M.CANYON.myLo}–${M.CANYON.myHi} 百萬年`]] },
  pacific4: { text: "太平洋,最大的海洋,周圍有許多板塊邊緣。", facts: () => [] },
  land4: { text: "太平洋周圍的陸地:西邊是亞洲和澳洲,東邊是美洲。", facts: () => [] },
  volcanoes4: { text: "環繞太平洋的火山:環太平洋火山帶。", facts: () => [] },
  quakes4: { text: "地震,也在這一圈上,板塊在這裡互相推擠、錯開。", facts: () => [["這裡的最大地震", `約 ${M.RING_PCT}%`]] },
  table5: { text: "一張像地震時地面那樣搖晃的桌子。", facts: s => [['shaking', Math.abs(M.shake(s.c)) > 0.01 ? 'yes' : 'no']] },
  plain5: { text: "一座普通的塔。它搖得很厲害。", facts: () => [['lasted', `${M.TEST_SHAKES} 次震動中撐過 ${M.DESIGNS[0][1]} 次`]] },
  braced5: { text: "一座有紅色交叉支撐的塔。支撐讓每一層更堅固,所以它搖得比較少。", facts: () => [['lasted', `${M.TEST_SHAKES} 次震動中撐過 ${M.DESIGNS[1][1]} 次`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const dl = xs => `<ul class="rules">${xs.map(([k, v]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}:</b> ${v}.</li>`).join('')}</ul>`;

export const PAGES = [
  {
    kicker: "第 1 章", title: "設計的元素與原則", sub: "一件藝術作品的各個部分，以及它們如何安排",
    body: `
      <p class="lede">每一件藝術作品，從洞穴壁畫到電玩海報，都是由同樣的少數幾個部分構成的。藝術家稱它們為<b>藝術的元素</b>。</p>
      ${dl(M.ELEMENTS)}
      <p><b>設計的原則</b>是藝術家安排這些元素的方式：要讓什麼突出、要重複什麼、重量放在哪裡。這一章依序介紹其中五個：強調、統一與變化、對比、平衡和比例。</p>
      <p>知道這些詞有兩個用處。你創作藝術時，可以有目的地計畫。你欣賞藝術時，可以說明你看到什麼，以及它為什麼有效。</p>`,
    cam: cam('open', 44, { dy: 1.6, el: 10 }), lit: 'e_color', look: {}, scene: 'open',
    fig: "七大元素",
  },
  {
    kicker: '1.1', title: "強調", sub: "焦點：眼睛最先看到的東西",
    body: `
      <p class="lede"><b>強調</b>讓一件藝術作品的某個部分突出。那個部分就是<b>焦點</b>。</p>
      <p>眼睛最先會看向任何<b>不一樣</b>的東西。圖中有 ${M.CELLS - 1} 個圓盤是一樣的，只有一個不一樣。它依序用三種方式變得不同：</p>
      ${dl(M.WAYS.map(([k, v]) => [`by ${k}`, v]))}
      <p>畫家用光、色彩和位置也做同樣的事。焦點常常被放在稍微偏離中央的地方，大約在三分之一處，這樣比正中央感覺不那麼僵硬。</p>
      <p>一個焦點很清楚。五樣東西都在大聲搶注意，就表示沒有一個能勝出。</p>`,
    cam: cam('emph', 46, { dy: 3.2 }), lit: 'focal', look: {}, scene: 'emph',
    fig: "一個被當作焦點的圓盤",
  },
  {
    kicker: '1.2', title: "統一與變化", sub: "屬於一體，又保持有趣",
    body: `
      <p class="lede"><b>統一</b>是藝術作品的所有部分屬於一體的感覺。<b>變化</b>是用差異讓它保持有趣。</p>
      <p>圖中把一個圖案，也就是正方形，重複了 ${M.MOTIFS} 次。全都一樣時，它很統一，但很乏味。接著正方形改變大小、轉動，其中一個還改了顏色。它們仍然看起來是同一家族，因為它們有共同的形狀。</p>
      <p>建立統一的方法：重複一個形狀、一種顏色或一條線；使用有限的色調；把東西對齊。增加變化的方法：改變大小、方向、顏色或質感。</p>
      <p>統一太多很無聊；變化太多就混亂。大多數優秀的作品都落在兩者之間。</p>`,
    cam: cam('unity', 50, { dy: 2.6 }), lit: 'variant', look: {}, scene: 'unity',
    fig: "一個圖案，先相同，再有變化",
  },
  {
    kicker: '1.3', title: "對比", sub: "強烈的差異，並排在一起",
    body: `
      <p class="lede"><b>對比</b>是兩樣放在一起的東西之間強烈的差異：亮與暗、大與小、粗糙與平滑、暖與冷。</p>
      <p>明度對比是最強的一種。<b>明度階</b>從白到黑分成一階一階；這一條有 ${M.STEPS}。圖中的黑色正方形一直保持黑色，它後面的底色卻從白一階一階變到黑。</p>
      <p>在白色底上，正方形和底色相差 ${M.contrastOf(0, M.FIG_STEP)} 階，跳了出來。在黑色底上，它們相差 ${M.contrastOf(M.FIG_STEP, M.FIG_STEP)} 階，正方形就消失了。</p>
      <p>這就是藝術家先檢查明度的原因：瞇起眼睛看一幅畫，對比最強的部分就是視線落下的地方。</p>`,
    cam: cam('contrast', 44, { dy: 3.2 }), lit: 'figure', look: {}, scene: 'contrast',
    fig: "一個黑色正方形放在變化的底色上",
  },
  {
    kicker: '1.4', title: "天平", sub: "對稱與不對稱",
    body: `
      <p class="lede"><b>平衡</b>是視覺重量如何分布在一件藝術作品中，讓任何一邊都不會顯得快要翻倒。</p>
      <p><b>對稱</b>平衡是把一邊鏡射到另一邊，像蝴蝶一樣：兩個重量相同的形狀，距離中間一樣遠。它給人平靜、正式的感覺。</p>
      <p><b>不對稱</b>平衡用不同的東西，卻仍然讓人覺得均衡，就像蹺蹺板。一個小而暗的形狀，視覺重量比它的大小讓人以為的還要大，所以只要它離中間比較遠，就可以平衡一個大而亮的形狀。圖中，一邊是 ${M.ASYM.big.w} × ${M.ASYM.big.d}，另一邊是 ${M.ASYM.small.w} × ${M.ASYM.small.d}，兩者都等於 ${M.torque(M.ASYM.big)}。</p>
      <p>暗的明度、亮的顏色、細節和孤立，都會增加視覺重量。不對稱平衡通常讓人覺得更有活力。</p>`,
    cam: cam('balance', 46, { dy: 3 }), lit: 'right', look: {}, scene: 'balance',
    fig: "視覺重量的蹺蹺板",
  },
  {
    kicker: '1.5', title: "比例與尺度", sub: "部分對部分，以及大小對世界",
    body: `
      <p class="lede"><b>比例</b>是一個部分與另一個部分，或與整體相比的大小。<b>尺度</b>是一樣東西與我們預期的大小，或與人體相比的大小。</p>
      <p>藝術家用身體自己的頭來量身體。一個成年人像大約是 <b>${M.HEADS} 個頭</b>高（真人大約在 7 到 8 個頭之間）。眼睛大約在頭的<b>一半</b>高度，比大多數初學者畫的位置還要低。</p>
      <p>刻意打破比例也是一種工具。卡通給角色一顆超大的頭，讓他看起來年幼或好笑。一個日常物品的巨型雕塑，例如像橋那麼大的湯匙，會因為它的尺度而讓我們驚訝。</p>`,
    cam: cam('prop', 34, { dy: 3.8 }), lit: 'heads', look: {}, scene: 'prop',
    fig: "一個 7½ 個頭長的人像",
  },
];

export const PLATES = {
  ...Object.fromEntries(M.ELEMENTS.map(([k, v]) => [`e_${k}`, { text: `${k[0].toUpperCase() + k.slice(1)}: ${v}.`, facts: () => [['kind', "藝術的元素"]] }])),
  grid: { text: `${M.CELLS - 1} 個圓盤，全都一樣。因為都一樣，才能讓一個不同的圓盤突出。`, facts: () => [['discs', `${M.CELLS - 1}`], ['size', "相同"], ['value', 'dark']] },
  focal: { text: "焦點：那個不一樣的圓盤。", facts: s => [["讓它不同的方式", M.WAYS[M.emphAt(s).k][0]], ['place', "偏離中央"]] },
  motif: { text: `一個正方形重複了 ${M.MOTIFS} 次。重複是建立統一最簡單的方法。`, facts: () => [['shape', 'square'], ['repeats', `${M.MOTIFS}`]] },
  variant: { text: "有一塊色磚改變了顏色，卻保持形狀：統一的家族裡有了變化。", facts: () => [['changes', 'color'], ['keeps', 'shape']] },
  scale7: { text: `一條有 ${M.STEPS} 階的明度階，從白到黑。`, facts: () => [['steps', `${M.STEPS}`], ['ends', "白與黑"]] },
  ground: { text: "底色（背景）從白一階一階變到黑，再變回來。", facts: s => [["底色階", `${M.groundAt(s)} of ${M.STEPS - 1}`]] },
  figure: { text: "一個黑色正方形。它有多突出，取決於它後面的底色。", facts: s => [["它的階", `${M.FIG_STEP}`], ["階之差", `${M.contrastOf(M.groundAt(s), M.FIG_STEP)}`]] },
  beam: { text: "畫面的中間，畫成蹺蹺板的支點。", facts: () => [["水平的條件", "重量 × 距離相等"]] },
  left: { text: "左邊：在不對稱的配置中，是靠近中間的一個大而亮的形狀。", facts: () => [["重量 × 距離", `${M.ASYM.big.w} × ${M.ASYM.big.d} = ${M.torque(M.ASYM.big)}`]] },
  right: { text: "右邊：離中間很遠的一個小而暗的形狀。", facts: () => [["重量 × 距離", `${M.ASYM.small.w} × ${M.ASYM.small.d} = ${M.torque(M.ASYM.small)}`]] },
  figure7: { text: `一個站立的成年人像，大約 ${M.HEADS} 個頭高。`, facts: () => [['height', `${M.HEADS} heads`], ['eyes', "在頭的一半高度"]] },
  heads: { text: "把頭當作尺：在人像旁邊疊上一個個頭，來檢查它的比例。", facts: s => [['counted', `${M.headsAt(s)} heads`]] },
};

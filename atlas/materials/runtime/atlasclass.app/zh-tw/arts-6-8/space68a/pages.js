// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const f = (x, n = 1) => x.toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const glass = { text: "你和世界之間有一片玻璃。把你看到的描在上面，你就得到一幅透視畫。", facts: () => [["眼睛到玻璃", `${M.D} ft`], ["眼睛高度", `${M.EYE} ft`]] };
const eye = { text: "一隻眼睛，保持不動。透視畫假設你是從一個固定的點在看。", facts: () => [['height', `${M.EYE} ft`]] };

export const PAGES = [
  {
    kicker: "第 3 章", title: "描繪空間", sub: "讓平面的紙看起來有深度",
    body: `
      <p class="lede">畫是平面的，但世界是有深度的。藝術家用幾個小技巧，讓眼睛相信有空間。</p>
      <p>看出它如何運作的最古老方法：站著不動，隔著窗戶看一個方盒。把方盒描在玻璃上。每個角會落在從它到你眼睛的那條線穿過玻璃的地方。這片玻璃稱為<b>畫面</b>。</p>
      <p>圖中，盒子從玻璃後方 ${M.NEAR} 英尺滑到 ${M.FAR} 英尺。它描出來的圖從 ${f(M.BOX * M.scaleAt(-M.NEAR), 2)} 英尺寬縮小到 ${f(M.BOX * M.scaleAt(-M.FAR), 2)} 英尺寬，但盒子的大小一直沒有變。</p>
      <p>1400 年代的義大利藝術家整理出這些規則，稱為<b>線性透視</b>。這一章先介紹比較簡單的線索，再介紹一點和兩點透視，最後是空氣的效果。</p>`,
    cam: cam('open', 46, { dy: 3.6, az: 38, el: 14 }), lit: 'drawing', look: {}, scene: 'open',
    fig: "在畫面上描出一個方盒",
  },
  {
    kicker: '3.1', title: "重疊、大小與位置", sub: "三個不需要尺的線索",
    body: `
      <p class="lede">三根柱子，每根高 ${M.POST} 英尺，站在玻璃後方 ${M.POSTS.join(', ')} 英尺。在玻璃上，它們的樣子很不一樣：</p>
      ${tbl(['distance', "畫出的高度"], M.POSTS.map(d => [`${d} ft`, `${f(M.drawnHeight(d), 2)} ft`]))}
      <ul class="rules"><li><b>大小：</b>越遠的東西畫得越小。</li><li><b>位置：</b>越遠的東西（在視平線以下）在紙上畫得越高，越靠近地平線。</li><li><b>重疊：</b>近的東西會蓋住遠的東西的一部分。這是所有線索中最強的。</li></ul>
      <p>三個一起用，就算只是一幅人群或森林的快速素描，也會看起來有深度。<b>尺度</b>也由此而來：一個人畫在一間很小的房子旁邊，看起來就像巨人，除非把房子放得很遠。</p>`,
    cam: cam('cues', 46, { dy: 3.6, az: 40, el: 12 }), lit: 'drawn', look: {}, scene: 'cues',
    fig: "描在玻璃上的三根柱子",
  },
  {
    kicker: '3.2', title: "一點透視", sub: "地平線上的一個消失點",
    body: `
      <p class="lede"><b>地平線</b>就是你的視平線，橫畫過畫面。上面的<b>消失點</b>是筆直遠離你的平行線看起來交會的地方，就像鐵軌一樣。</p>
      <p>在<b>一點透視</b>中，方盒的正面正對著你，所以畫成真正的正方形。它的深度邊，稱為<b>正交線</b>，全部通向同一個消失點。</p>
      <ul class="rules"><li>在地平線下方，你看到盒子的頂面。</li><li>在地平線上方，你看到它的底面。</li><li>橫跨地平線時，兩個都看不到。</li></ul>
      <p>用它來畫正面看過去的場景：走廊、道路、房間。</p>`,
    cam: cam('one', 46, { dy: 3 }), lit: 'vp1', look: {}, scene: 'one',
    fig: "一點透視的方盒",
  },
  {
    kicker: '3.3', title: "兩點透視", sub: "一個角朝向你，兩個消失點",
    body: `
      <p class="lede">把方盒轉過來，讓一個角指向你，它的兩組側邊就都會往遠處延伸。現在有<b>兩個消失點</b>，都在地平線上。</p>
      <p>從最近的那條垂直邊開始。從它的頂端和底端，往每個消失點畫輔助線。決定兩個側面在哪裡結束，畫出它們的垂直邊，再把後面的角連到對面的消失點。</p>
      <p>垂直的邊仍然保持垂直。圖中的方盒上升時，它在視平線以下時你看到它的頂面，升到視平線以上後你就看到它的底面。</p>
      <p>用它來畫街角的建築物。要讓兩個消失點離得遠一點，否則方盒看起來會被拉長。</p>`,
    cam: cam('two', 54, { dy: 3 }), lit: 'vp2', look: {}, scene: 'two',
    fig: "兩點透視的方盒",
  },
  {
    kicker: '3.4', title: "空氣遠近法", sub: "空氣讓遠處的東西變淡、變藍",
    body: `
      <p class="lede">空氣並不是完全透明的。你和一樣東西之間的空氣越多，它就越會改變那樣東西的樣子。</p>
      <ul class="rules"><li>遠處的東西明度<b>比較亮</b>，<b>對比比較小</b>。</li><li>遠處的東西看起來<b>比較藍</b>。</li><li>遠處的東西<b>細節比較少</b>，邊緣比較柔和。</li></ul>
      <p>圖中畫了 ${M.RIDGES} 道山稜，由近到遠，強度分別是 ${M.INK.map(x => `${Math.round(x * 100)}%`).join(', ')}。同一棵樹往後走時會變淡。</p>
      <p>畫家也稱它為<b>空氣透視</b>。看看任何一張山的照片：遠處的山脈會漸漸褪成天空的顏色。</p>`,
    cam: cam('air', 56, { dy: 4, el: 8 }), lit: 'tree', look: {}, scene: 'air',
    fig: "山稜隨著距離越遠而越淡",
  },
];

export const PLATES = {
  glass_0: glass, eye_0: eye, glass_40: glass, eye_40: eye,
  box0: { text: `一個每邊 ${M.BOX} 英尺的方盒。它的大小一直沒有改變。`, facts: s => [["在玻璃後方", `${f(M.boxDepth(s))} ft`]] },
  rays: { text: "從方盒每個角連到眼睛的線。", facts: () => [['rays', "8 條，每個角一條"]] },
  drawing: { text: "描出來的方盒：每條光線穿過玻璃的地方。", facts: s => [["畫出來的寬度", `${f(M.BOX * M.scaleAt(-M.boxDepth(s)), 2)} ft`]] },
  posts: { text: `兩根柱子，每根高 ${M.POST} 英尺。`, facts: () => M.POSTS.slice(0, 2).map(d => [`在後方 ${d} ft`, `畫出來是 ${f(M.drawnHeight(d), 2)} ft`]) },
  walkerPost: { text: "同一根柱子，走離玻璃又走回來。", facts: s => [['distance', `${f(M.walker(s))} ft`], ["畫出的高度", `${f(M.drawnHeight(M.walker(s)), 2)} ft`]] },
  rays1: { text: "從移動柱子的頂端和底部連到眼睛的光線。它走遠時，這兩條光線會靠在一起。", facts: () => [['to', "眼睛"]] },
  drawn: { text: "畫在玻璃上的柱子：越遠的越小、越高，並且被比較近的柱子蓋住。", facts: () => M.POSTS.map(d => [`在後方 ${d} ft`, `高 ${f(M.drawnHeight(d), 2)} ft`]) },
  horizon1: { text: "地平線：視平線。", facts: () => [['always', "在觀看者的眼睛高度"]] },
  vp1: { text: "唯一的消失點。", facts: () => [['on', "視平線"]] },
  box1: { text: "一個正面朝向觀看者的方盒。", facts: s => { const y = M.box1(s).y; return [["你看到它的", y + 3.2 < 0 ? 'top' : y > 0 ? 'bottom' : "只有正面"]]; } },
  orth1: { text: "正交線：從正面的角連到消失點的輔助線。", facts: () => [["交會於", "消失點"]] },
  horizon2: { text: "地平線，兩個消失點都在上面。", facts: () => [["消失點", '2']] },
  vp2: { text: "兩個消失點，分別在地平線的兩端。", facts: () => [["左邊的邊通向", "左邊的點"], ["右邊的邊通向", "右邊的點"]] },
  box2: { text: "一個最近的角朝向觀看者的方盒。", facts: s => [["你看到它的", M.seen(M.box2y(s))]] },
  guides2: { text: "從最近的邊連到兩個消失點的輔助線。", facts: () => [['lines', '4']] },
  ridges: { text: "四道山稜，每一道都比前一道更遠。", facts: () => M.INK.map((x, i) => [`ridge ${i + 1}`, `${Math.round(x * 100)}%`]) },
  tree: { text: "一棵樹，往後移時變得更淡。", facts: s => [['strength', `${Math.round(100 * M.inkAt(M.walkerAir(s)))}%`]] },
};

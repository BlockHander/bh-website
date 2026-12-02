// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every fact and date comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WORK;
const wave = { text: "浪：這幅版畫構圖的紙模型，經過簡化。", facts: () => [['color', "普魯士藍"], ['shape', "向前捲起的浪尖，有爪子般的浪花"]] };
const boats = { text: `${M.BOATS} 艘又長又窄的船，在浪裡用力划著。`, facts: () => [['boats', `${M.BOATS}`]] };
const fuji = { text: "富士山：整個系列的主題，卻是畫面中最小的東西。", facts: () => [["在畫面中的大小", 'small'], ['place', "中央，在捲浪的下方"]] };

export const PAGES = [
  {
    kicker: "第 4 章", title: "跨文化與跨時代的藝術", sub: "如何觀看、談論和評判任何一件藝術作品",
    body: `
      <p class="lede">每一種文化、每一個時代的人都創作過藝術。仔細觀看它，並把你看到的用語言說出來，是一項可以學會的技巧。</p>
      <p>藝術評論者常常分四個步驟進行，順序永遠不變：</p>
      ${tbl(['step', "問題", "你要做什麼"], M.STEPS.map(([k, q, d], i) => [`${i + 1}. ${k}`, q, d]))}
      <p>順序很重要。如果你先下判斷（「我不喜歡」），你就不再仔細看了。先描述和分析，你就有了證據，所以你的判斷不只是一種感覺。</p>
      <p>這一章會用日本一幅著名的版畫走完全部四個步驟，然後把它和其他地方、其他時代的藝術放在一起比較。</p>`,
    cam: cam('steps', 46, { dy: 4, el: 8 }), lit: 'step_describe', look: {}, scene: 'steps',
    fig: "四個步驟",
  },
  {
    kicker: '4.1', title: "描述", sub: "那裡有什麼，只說那些",
    body: `
      <p class="lede">這件作品：<b>${W.title}</b>，常被稱為<b>${W.nick}</b>，作者是${W.artist}，${W.date}。</p>
      <p>要<b>描述</b>，就只列出任何人都看得見的東西。先不要加意見。</p>
      ${tbl(["你看到的", 'details'], M.SEE)}
      <p>注意它的尺寸：約 ${W.cm[0]} × ${W.cm[1]} cm，比一張筆記本的紙還大。它是為了能印很多份、便宜賣出去而製作的，不是為了單獨掛在博物館裡。</p>
      <p>圖中是這幅版畫構圖的簡化紙模型，不是版畫本身。</p>`,
    cam: cam('wave', 40, { dy: 3, el: 6 }), lit: 'wave1', look: {}, scene: 'wave',
    fig: "《神奈川沖浪裡》的紙模型",
  },
  {
    kicker: '4.2', title: "分析", sub: "元素與原則是怎麼被運用的",
    body: `
      <p class="lede">要<b>分析</b>，就用第 1 章的詞彙來說明這件作品是怎麼組織的。</p>
      <ul class="rules"><li><b>動勢：</b>視線沿著浪往上走，繞過爪子般的捲浪，再落到富士山。</li><li><b>比例與對比：</b>巨大的浪對上小小的船和小小的山。</li><li><b>強調：</b>富士山很小，但它位在接近中央的地方，被框在捲浪下方的凹處。</li><li><b>重複：</b>前方的小浪有一個形狀像富士山的尖峰，這個呼應把兩者連在一起。</li><li><b>色彩：</b>有限的藍色調，讓整幅畫統一。</li></ul>
      <p>每一點都說出一個元素或原則，並指出它在哪裡。這才叫分析，而不只是喜歡或不喜歡。</p>`,
    cam: cam('path', 40, { dy: 3, el: 6 }), lit: 'eyepath', look: {}, scene: 'path',
    fig: "視線跟隨的路徑",
  },
  {
    kicker: '4.3', title: "詮釋", sub: "意義，以及能解釋它的背景脈絡",
    body: `
      <p class="lede">要<b>詮釋</b>，就說出這件作品代表什麼或給人什麼感覺，並用前兩個步驟得到的證據來支持。</p>
      <p>一種詮釋是：海洋巨大又危險，船裡的人渺小又在奮力掙扎，而富士山在這一切之外，平靜安穩地坐著。自然的力量，對上持久不變的東西。</p>
      <p><b>背景脈絡</b>，也就是關於它是何時、何地、為什麼被創作的事實，可以加強一種詮釋。但只有一些事實是<b>相關的</b>：</p>
      ${tbl(['fact', "有助於解釋它嗎？"], M.CONTEXT.map(([t, r]) => [t, r ? 'yes' : 'no']))}
      <p>北齋創作這幅作品時大約 ${M.AGE[0]} 歲，住在${W.place}。</p>`,
    cam: cam('context', 48, { dy: 3, el: 10 }), lit: 'cards', look: {}, scene: 'context',
    fig: "把相關的背景脈絡分類",
  },
  {
    kicker: '4.4', title: "評判", sub: "以標準為依據的判斷",
    body: `
      <p class="lede">要<b>評判</b>，就決定這件作品是否成功，並說明原因。好的判斷會用<b>標準</b>：你拿來衡量的準則。</p>
      ${tbl(['criterion', "問題"], [['composition', "各部分是否合作引導視線？"], ['craftsmanship', "它是用技巧和用心做出來的嗎？"], ['expression', "它讓你有所感受或思考嗎？"], ['originality', "它是新鮮的想法，或是呈現想法的新鮮方式嗎？"]])}
      <p>這些長條顯示一位觀看者的評分，滿分是 ${M.MAXR}，只是一個例子；另一位觀看者可能會有不同的看重之處。讓一個判斷站得住腳的不是分數，而是每個評分都能指回證據。</p>
      <p>你也可以用同樣的方法評判自己的作品，藝術家就是這樣修改作品的。</p>`,
    cam: cam('judge', 36, { dy: 2.6 }), lit: 'ratings', look: {}, scene: 'judge',
    fig: "四項標準，附上評分",
  },
  {
    kicker: '4.5', title: "跨文化與跨時代", sub: "藝術告訴我們創作它的人是什麼樣的人",
    body: `
      <p class="lede">藝術顯示人們怎麼生活、重視什麼。同樣的四個步驟，適用於任何地方、任何時代的藝術。</p>
      ${tbl(['work', 'where', 'when'], M.TIMELINE.map(([, n, p, d]) => [n, p, d]))}
      <p>時間線把它們依序排好，最老的在最前面。它沒有按比例畫：光是從拉斯科到金字塔，就相隔超過 12,000 年。</p>
      <p>每件作品回應不同的需要：為統治者建的陵墓、為女神建的神殿、人人都買得起的版畫。問「這是誰做的？是為誰做的？」是詮釋它的一部分。藝術也會旅行：像${W.nick}這樣的日本版畫在 1800 年代後期被歐洲畫家收藏，文森·梵谷還臨摹了其中幾幅。</p>`,
    cam: cam('time', 70, { dy: 2.6, el: 8 }), lit: 'works', look: {}, scene: 'time',
    fig: "作品的時間線",
  },
];

export const PLATES = {
  ...Object.fromEntries(M.STEPS.map(([k, q, d], i) => [`step_${k}`, { text: `步驟 ${i + 1}，${k}：${q}`, facts: () => [['you', d]] }])),
  wave1: wave, wave2: wave, boats1: boats, boats2: boats, fuji1: fuji, fuji2: fuji,
  eyepath: { text: "視線跟隨的路徑，由浪的曲線決定。", facts: () => [['from', "浪的左腳"], ['to', "富士山"]] },
  frame: { text: "捲浪下方的凹處，像一個框，框住富士山。", facts: () => [['frames', "富士山"]] },
  trays: { text: "兩個托盤：有助於解釋意義的背景脈絡，和沒有幫助的背景脈絡。", facts: () => [['relevant', `${M.CONTEXT.filter(x => x[1]).length}`], ["不相關", `${M.CONTEXT.filter(x => !x[1]).length}`]] },
  cards: { text: "關於這件作品的事實，一次分類一個。", facts: s => { const [t, r] = M.CONTEXT[M.contextAt(s).k]; return [['fact', t], ['relevant', r ? 'yes' : 'no']]; } },
  criteria: { text: `四項標準，每項是一把滿分 ${M.MAXR} 的尺。`, facts: () => M.CRITERIA.map(([n]) => [n, `滿分 ${M.MAXR}`]) },
  ratings: { text: "一位觀看者的評分，作為有標準的判斷的例子。", facts: () => M.CRITERIA.map(([n, v]) => [n, `${v}`]) },
  timeline: { text: "一條從約 17,000 年前到 1889 年的時間線，依序排列，但沒有按比例。", facts: () => [['works', `${M.TIMELINE.length}`]] },
  works: { text: "來自六種文化的六件作品。", facts: s => { const [, n, p, d] = M.TIMELINE[M.timeAt(s).k]; return [['work', n], ['where', p], ['when', d]]; } },
};

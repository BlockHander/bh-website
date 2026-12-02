// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every model sentence and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第 6 章", title: "寫入", sub: "意見、事實和故事",
    body: `
      <p class="lede">寫作的人把想法放進句子裡。</p>
      <p>每個句子都用<b>大寫字母</b>開頭,用<b>句點</b>、問號或驚嘆號結尾。</p>
      <p>我們寫作,是為了說出自己的想法、教別人事實,和說故事。</p>`,
    cam: cam('open', 22, { dy: 0.3, el: 8 }), lit: 'write0', look: {}, scene: 'open',
    fig: "一頁寫作",
  },
  {
    kicker: "6.1 · 幼兒園和 1 年級", title: "我的想法", sub: "意見寫作",
    body: `
      <p class="lede"><b>意見</b>就是你的想法,或你喜歡的事。</p>
      <ul class="rules">${M.OPIN1.map(([r, s]) => `<li><b>${cap(r)}:</b> ${s}</li>`).join('')}</ul>
      <p>說出你的意見,給出理由,然後把它結束。</p>`,
    cam: cam('opinion', 24, { dy: 0.2 }), lit: 'opinion1', look: {}, scene: 'opinion',
    fig: "一個意見和它的理由",
  },
  {
    kicker: "6.2 · 2 年級", title: "連接詞", sub: "because, and, also",
    body: `
      <p class="lede"><b>連接詞</b>能把你的想法連起來。</p>
      <p><b>Because</b> 把意見和理由連在一起:${M.LINK2[0].join(' ')}</p>
      <p><b>Also</b> 再加上一個理由:${M.LINK2[1].join(' ')}</p>`,
    cam: cam('linking', 24, { dy: 0.2 }), lit: 'link20', look: {}, scene: 'linking',
    fig: "連接想法",
  },
  {
    kicker: "6.3 · 幼兒園到 2 年級", title: "寫文章來教別人", sub: "主題和事實",
    body: `
      <p class="lede">有些文章是用來教人的。它說出關於一個<b>主題</b>的<b>事實</b>。</p>
      <p>先說出主題,再寫出和它有關的事實,最後用一個結尾句收尾。</p>
      <p>這裡的主題是 ${M.TOPIC3.toLowerCase()}。有 ${M.INFO3.filter(([r]) => r === 'fact').length} 個事實。</p>`,
    cam: cam('inform', 27, { dx: -0.6, dy: 0 }), lit: 'topic3', look: {}, scene: 'inform',
    fig: "一個主題和它的事實",
  },
  {
    kicker: "6.4 · 幼兒園到 2 年級", title: "講一個故事", sub: "first, next, then, last",
    body: `
      <p class="lede">故事會<b>照順序</b>說出發生了什麼事。</p>
      <ul class="rules">${M.STORY4.map(([w, s]) => `<li><b>${w}</b>, ${s[0].toLowerCase()}${s.slice(1)}</li>`).join('')}</ul>
      <p>像 first、next、then 和 last 這樣的時間詞,能顯示順序。</p>`,
    cam: cam('narrate', 30, { dy: 0 }), lit: 'now4', look: {}, scene: 'narrate',
    fig: "分四步說的故事",
  },
  {
    kicker: "6.5 · 1 年級和 2 年級", title: "讓它更好", sub: "加上細節",
    body: `
      <p class="lede">會寫作的人會再讀一遍自己寫的東西,把它改得更好。</p>
      <p>第一次寫的:<b>${M.BEFORE5.join(' ')}</b></p>
      <p>是什麼樣的狗?在哪裡?加上細節:<b>${M.AFTER5.join(' ')}</b></p>
      <p>${M.BEFORE5.length} 個字變成了 ${M.AFTER5.length} 個字。現在讀的人就能在腦中看見畫面了。</p>`,
    cam: cam('revise', 28, { dy: 0.2 }), lit: 'added5', look: {}, scene: 'revise',
    fig: "加上細節",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  page0: { text: "一頁句子。", facts: () => [['sentences', `${M.PAGE0.length}`]] },
  write0: { text: "這一頁的第一個句子。", facts: () => [["開頭是", "大寫字母"], ["結尾是", "句點"]] },
  ...each(M.OPIN1, ([r, s], i) => [[['opinion1', 'reason1a', 'reason1b', 'ending1'][i], { text: s, facts: () => [['part', r]] }]]),
  ...each(M.LINK2, ([a, w, b], r) => [[`chunks2${r}`, { text: `${a} ${w} ${b}`, facts: () => [["連接詞", w]] }], [`link2${r}`, { text: `“${w}”把兩個部分連起來。`, facts: () => [['word', w]] }]]),
  topic3: { text: `主題是 ${M.TOPIC3.toLowerCase()}。`, facts: () => [['topic', M.TOPIC3.toLowerCase()]] },
  facts3: { text: "一個主題句,再接著寫事實。", facts: () => M.INFO3.slice(0, -1).map(([r, s]) => [r, s]) },
  ending3: { text: "結尾讓文章收尾。", facts: () => [['ending', M.INFO3.at(-1)[1]]] },
  ...each(M.STORY4, ([w, s], i) => [[`panel4${i}`, { text: `${w}, ${s[0].toLowerCase()}${s.slice(1)}`, facts: () => [['step', `${i + 1} of ${M.STORY4.length}`]] }]]),
  order4: { text: "步驟要照順序。", facts: () => [["時間詞", M.STORY4.map(([w]) => w.toLowerCase()).join(', ')]] },
  now4: { text: "我們正在說的步驟。", facts: s => { const [w, st] = M.STORY4[Math.max(M.s4(s.c), 1) - 1]; return [[w, st]]; } },
  draft5: { text: "第一次寫的字。", facts: () => [["第一次寫的", M.BEFORE5.join(' ')]] },
  added5: { text: "細節說明是什麼樣的、在哪裡。", facts: () => [['added', `${M.ADDED5.length} words`], ['words', `${M.BEFORE5.length} → ${M.AFTER5.length}`]] },
};

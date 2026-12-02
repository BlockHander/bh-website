// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The sample essay comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const essay = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "論點寫作", sub: "意見、理由和事實",
    body: `
      <p class="lede">在 <b>opinion</b>(意見)文章裡,你要說出自己的想法,並努力讓讀者同意。好的意見寫作就像蓋房子一樣,要一層一層建起來。</p>
      ${essay(M.OPINION)}
      <p>在圖裡,先鋪好事實,理由站在事實上面,意見再放在最上方。如果拿走事實,整座房子就會搖搖晃晃。</p>`,
    cam: cam('pillars', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'plOpinion', look: {}, scene: 'pillars',
    fig: "以理由建起來的意見",
  },
  {
    kicker: "5.1 · 3–4 年級", title: "事實或意見", sub: "哪些可以查證,哪些只是別人的想法",
    body: `
      <p class="lede"><b>Fact</b>(事實)可以證明是真的或假的。<b>Opinion</b>(意見)是某個人的想法或感受,別人可以不同意。</p>
      ${rows(['statement', "事實或意見"], M.SORT)}
      <p>像 <i>${M.OPINION_WORDS.join('</i>, <i>')}</i> 這樣的詞,常常是在提示這是一個意見。</p>
      <p>意見文章一開始會有一個 <b>opinion statement</b>(意見陳述):用一個清楚的句子說出你的想法。“${M.OPINION}”</p>`,
    cam: cam('sort', 11, { az: 6, el: 6, dy: 0.2 }), lit: 'srStatements', look: {}, scene: 'sort',
    fig: "分好類的事實和意見",
  },
  {
    kicker: "5.2 · 3–5 年級", title: "理由和事實", sub: "你為什麼這樣想,又怎麼知道",
    body: `
      <p class="lede"><b>Reason</b>(理由)說明你<i>為什麼</i>持有這個意見。每個理由都需要<b>事實和細節</b>來支持。</p>
      ${rows(['reason', "事實和細節"], M.REASONS.map(r => [r.reason, r.fact]))}
      <p>兩三個有力的理由,比很多薄弱的理由更好。把它們排成合理的順序,例如把最有力的留到最後。</p>
      <p>事實可以來自書本、文章、訪問,或是你自己測量到的結果。(這裡的數字是一所虛構學校的。)</p>`,
    cam: cam('pillars', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'plFacts', look: {}, scene: 'pillars',
    fig: "理由底下的事實",
  },
  {
    kicker: "5.3 · 3–4 年級", title: "開頭、本文和結尾", sub: "一篇意見文章的樣子",
    body: `
      <p class="lede">一篇意見文章有開頭、中間和結尾。</p>
      ${rows(['part', "作用"], M.PARTS)}
      <p><b>Introduction</b>(開頭)先用一個吸引人的開場抓住讀者,再說出你的意見:</p>
      ${essay(`${M.HOOK} ${M.OPINION}`)}
      <p>每一個 <b>body</b>(本文)段落提出一個理由和它的事實。<b>Conclusion</b>(結尾)用新的說法再說一次你的意見:</p>
      ${essay(M.CONCLUSION)}`,
    cam: cam('stack', 11, { az: -6, el: 4, dx: 1.6 }), lit: 'skParts', look: {}, scene: 'stack',
    fig: "各個部分,依順序排列",
  },
  {
    kicker: "5.4 · 3–5 年級", title: "連接詞", sub: "把意見和理由連起來",
    body: `
      <p class="lede"><b>Linking words</b>(連接詞)把你的意見、理由和例子連起來,讓讀者能跟上你的思路。</p>
      ${essay("Our school should start a recycling club <b>because</b> it would cut our trash. <b>For example</b>, the cafeteria fills six bags a day.")}
      ${rows(["連接詞", 'job'], M.LINKS.map(([w, j]) => [w, j]))}
      <p>3 年級的寫作者會用 <i>because</i>、<i>therefore</i>、<i>since</i> 和 <i>for example</i>。4 年級再加上 <i>for instance</i>、<i>in order to</i> 和 <i>in addition</i>;5 年級再加上 <i>consequently</i> 和 <i>specifically</i>。</p>`,
    cam: cam('links', 20, { az: 6, el: 6, dy: 0.6 }), lit: 'lkWords', look: {}, scene: 'links',
    fig: "連接詞,把想法連在一起",
  },
  {
    kicker: "5.5 · 3–5 年級", title: "修改和校訂", sub: "把草稿變得更好",
    body: `
      <p class="lede">初稿只是開始。<b>Revising</b>(修改)讓想法更清楚、更有力。<b>Editing</b>(校訂)則是改正錯誤。</p>
      <p>修改時可以這樣問:我的意見清楚嗎?每個理由都有事實嗎?我有沒有用到模糊的詞,像是 <i>good</i>、<i>stuff</i> 和 <i>fun</i>?</p>
      ${rows(['draft', 'revised'], M.DRAFT.map((d, i) => [d, M.REVISED[i]]).slice(1))}
      <p>接著用 <b>CUPS</b> 來校訂:</p>
      ${rows(['', 'check'], M.CUPS)}
      <p>把你的文章大聲唸出來,或是和同伴交換來看。錯誤用聽的,比用看的更容易發現。</p>`,
    cam: cam('revise', 11, { az: -6, el: 4 }), lit: 'rvLines', look: {}, scene: 'revise',
    fig: "把弱的句子換成有力的句子",
  },
];

export const PLATES = {
  plFacts: { text: "事實和細節:地基。", facts: () => M.REASONS.map((r, i) => [`fact ${i + 1}`, r.fact]) },
  plReasons: { text: "各個理由,各自站在它的事實上。", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  plOpinion: { text: "意見,站在這些理由上面。", facts: () => [['opinion', M.OPINION]] },
  srBins: { text: "事實可以查證;意見是某個人的想法。", facts: () => [['facts', String(M.SORT.filter(s => s[1] === 'fact').length)], ['opinions', String(M.SORT.filter(s => s[1] === 'opinion').length)]] },
  srStatements: { text: "每一個陳述都掉進它的箱子裡。", facts: () => M.SORT.map(([t, k]) => [k, t]) },
  skParts: { text: "一篇意見文章,一個部分一個部分來看。", facts: () => M.PARTS },
  lkIdeas: { text: "連接詞所連起來的想法。", facts: () => [['opinion', M.LINKED[0]], ['reason', M.LINKED[2]], ['example', M.LINKED[4]]] },
  lkWords: { text: "連接詞。", facts: () => [['because', "提出一個理由"], ["例如", "舉出一個例子"]] },
  rvPage: { text: "初稿。", facts: () => M.DRAFT.map((d, i) => [`line ${i + 1}`, d]) },
  rvLines: { text: "修改後的句子:更具體,也有事實。", facts: () => M.REVISED.slice(1).map((d, i) => [`line ${i + 2}`, d]) },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The sample essay comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const essay = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "观点写作", sub: "一个观点、理由和事实",
    body: `
      <p class="lede">在<b>观点</b>（opinion）类文章里，你说出自己的想法，并设法让读者同意。好的观点写作就像盖房子一样搭起来。</p>
      ${essay(M.OPINION)}
      <p>在图里，先铺事实，理由立在事实上，观点放在最上面。把事实拿走，整座房子就会摇晃。</p>`,
    cam: cam('pillars', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'plOpinion', look: {}, scene: 'pillars',
    fig: "一个建立在理由上的观点",
  },
  {
    kicker: "5.1 · 3–4年级", title: "事实还是观点", sub: "哪些可以查证，哪些只是某人的想法",
    body: `
      <p class="lede"><b>事实</b>（fact）可以证明是真还是假。<b>观点</b>（opinion）是某人的想法或感受。人们可以有不同的看法。</p>
      ${rows(['statement', "事实还是观点"], M.SORT)}
      <p>像 <i>${M.OPINION_WORDS.join('</i>, <i>')}</i> 这样的词，常常是观点的信号。</p>
      <p>观点类文章以一句<b>观点陈述</b>开头：用一句清楚的话说出你的想法。“${M.OPINION}”</p>`,
    cam: cam('sort', 11, { az: 6, el: 6, dy: 0.2 }), lit: 'srStatements', look: {}, scene: 'sort',
    fig: "分好类的事实和观点",
  },
  {
    kicker: "5.2 · 3–5年级", title: "理由和事实", sub: "你为什么这样想，又是怎么知道的",
    body: `
      <p class="lede"><b>理由</b>（reason）说明你<i>为什么</i>持这个观点。每个理由都需要<b>事实和细节</b>来支撑。</p>
      ${rows(['reason', "事实和细节"], M.REASONS.map(r => [r.reason, r.fact]))}
      <p>两三个有力的理由，胜过许多薄弱的理由。把它们按合理的顺序排好，比如把最有力的留到最后。</p>
      <p>事实可以来自书、文章、采访，或者你自己测量的结果。（这里的数字属于一所虚构的学校。）</p>`,
    cam: cam('pillars', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'plFacts', look: {}, scene: 'pillars',
    fig: "理由下面的事实",
  },
  {
    kicker: "5.3 · 3–4年级", title: "引言、正文和结论", sub: "一篇观点文章的结构",
    body: `
      <p class="lede">一篇观点文章有开头、中间和结尾。</p>
      ${rows(['part', "作用"], M.PARTS)}
      <p><b>引言</b>先用一个开头吸引读者，再说出观点：</p>
      ${essay(`${M.HOOK} ${M.OPINION}`)}
      <p>每个<b>正文</b>段落给出一个理由和相关的事实。<b>结论</b>用新的话重述观点：</p>
      ${essay(M.CONCLUSION)}`,
    cam: cam('stack', 11, { az: -6, el: 4, dx: 1.6 }), lit: 'skParts', look: {}, scene: 'stack',
    fig: "各个部分，按顺序排列",
  },
  {
    kicker: "5.4 · 3–5年级", title: "连接词", sub: "把观点和理由连起来",
    body: `
      <p class="lede"><b>连接词</b>（linking words）把你的观点、理由和例子连在一起，让读者能跟上你的思路。</p>
      ${essay("Our school should start a recycling club <b>because</b> it would cut our trash. <b>For example</b>, the cafeteria fills six bags a day.")}
      ${rows(["连接词", 'job'], M.LINKS.map(([w, j]) => [w, j]))}
      <p>3年级的小作者用 <i>because</i>、<i>therefore</i>、<i>since</i> 和 <i>for example</i>。4年级再加上 <i>for instance</i>、<i>in order to</i> 和 <i>in addition</i>；5年级再加上 <i>consequently</i> 和 <i>specifically</i>。</p>`,
    cam: cam('links', 20, { az: 6, el: 6, dy: 0.6 }), lit: 'lkWords', look: {}, scene: 'links',
    fig: "连接词把想法连起来",
  },
  {
    kicker: "5.5 · 3–5年级", title: "修改与编辑", sub: "把草稿改得更好",
    body: `
      <p class="lede">初稿只是一个开始。<b>修改</b>（revising）让想法更清楚、更有力。<b>编辑</b>（editing）改正错误。</p>
      <p>修改时可以问自己：我的观点清楚吗？每个理由都有事实吗？我是不是用了含糊的词，比如 <i>good</i>、<i>stuff</i> 和 <i>fun</i>？</p>
      ${rows(['draft', 'revised'], M.DRAFT.map((d, i) => [d, M.REVISED[i]]).slice(1))}
      <p>然后用 <b>CUPS</b> 来编辑：</p>
      ${rows(['', 'check'], M.CUPS)}
      <p>大声朗读你的作品，或者和同伴交换着读。错误听起来比看起来更容易发现。</p>`,
    cam: cam('revise', 11, { az: -6, el: 4 }), lit: 'rvLines', look: {}, scene: 'revise',
    fig: "把较弱的句子换成更有力的句子",
  },
];

export const PLATES = {
  plFacts: { text: "事实和细节：地基。", facts: () => M.REASONS.map((r, i) => [`fact ${i + 1}`, r.fact]) },
  plReasons: { text: "各个理由，每个都立在自己的事实上。", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  plOpinion: { text: "观点，放在理由之上。", facts: () => [['opinion', M.OPINION]] },
  srBins: { text: "事实可以查证；观点是某人的想法。", facts: () => [['facts', String(M.SORT.filter(s => s[1] === 'fact').length)], ['opinions', String(M.SORT.filter(s => s[1] === 'opinion').length)]] },
  srStatements: { text: "每条陈述落进自己的箱子。", facts: () => M.SORT.map(([t, k]) => [k, t]) },
  skParts: { text: "一篇观点文章，一部分一部分来看。", facts: () => M.PARTS },
  lkIdeas: { text: "连接词所连接的想法。", facts: () => [['opinion', M.LINKED[0]], ['reason', M.LINKED[2]], ['example', M.LINKED[4]]] },
  lkWords: { text: "连接词。", facts: () => [['because', "给出一个理由"], ["例如", "给出一个例子"]] },
  rvPage: { text: "初稿。", facts: () => M.DRAFT.map((d, i) => [`line ${i + 1}`, d]) },
  rvLines: { text: "修改后的句子：更具体，有事实。", facts: () => M.REVISED.slice(1).map((d, i) => [`line ${i + 2}`, d]) },
};

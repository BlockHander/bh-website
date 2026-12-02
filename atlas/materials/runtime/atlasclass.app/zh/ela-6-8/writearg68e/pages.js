// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: "第 6 章", title: "写论证文", sub: "一个论点、它的支持，以及另一方",
    body: `
      <p class="lede">在第 5 章里，你检验了别人的论证。现在你要自己构建一个。</p>
      <p>议论文提出一个<b>论点</b>，用<b>理由</b>和<b>证据</b>支持它，回应另一方，最后提醒读者这个论点为什么重要。这一章就写一篇，题目是每个学生都有看法的问题：学校应该几点上课？</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: 0, el: 8, dist: 57 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: "一个话题，收窄成一个论点",
  },
  {
    kicker: "6.1 · 6年级", title: "一个可以论证的论点", sub: "从话题到中心论点",
    body: `
      <p class="lede">有力的论点是<b>可论证的</b>（有人可能不同意）、<b>具体的</b>，并且带有一条<b>理由</b>。</p>
      <p>先从一个话题开始，把它收窄：${M.FUNNEL.slice(0, 3).join(' → ')} → 一个论点：</p>
      ${q(M.CLAIM)}
      <p>有些句子看起来像论点，其实不是。${M.TESTS.map(t => `“${t.not}”是${t.why}。`).join(' ')}</p>
      <p>你的论点通常放在引言的末尾，前面用一两句话让读者明白这个问题为什么重要。</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: -8, el: 8, dist: 55 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: "收窄成一个论点",
  },
  {
    kicker: "6.2 · 6年级", title: "正文段落", sub: "一个论点、证据和一段解释",
    body: `
      <p class="lede">每个正文段落证明一条理由。一个可靠的模式：提出一个<b>论点</b>，给出<b>证据</b>，再<b>解释</b>这些证据怎样证明了这个论点。</p>
      ${M.BODY.map(b => q(`<b>${b.part}:</b> ${b.text}`)).join('')}
      <p>解释是作者最常跳过的部分，却最重要：证据不会自己说话。要说明它显示了什么，以及它怎样与你的论点联系起来。要注明资料来源（“The American Academy of Pediatrics recommended…”），读者才能信任它们。</p>`,
    cam: { target: [ST.body, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'writing', look: {}, scene: 'body',
    fig: "论点、证据、解释",
  },
  {
    kicker: "6.3 · 7年级", title: "反方观点与反驳", sub: "回应另一方",
    body: `
      <p class="lede"><b>反方观点</b>是另一方最有力的一点。<b>反驳</b>则是对它的回应。</p>
      ${q(M.COUNTER)}${q(M.REBUT)}
      <p>说出另一方并不会削弱你的论证，反而会加强它。它表明你把这个问题想透了，也在读者的疑虑变得顽固之前就回应了它们。要公平地陈述反方观点，然后说明你的论点为什么仍然成立。</p>`,
    cam: { target: [ST.counter, -0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'rebuttal', look: {}, scene: 'counter',
    fig: "一推，一顶",
  },
  {
    kicker: "6.4 · 6年级", title: "过渡", sub: "把各部分连起来的词",
    body: `
      <p class="lede"><b>过渡词</b>表明一篇文章的每一部分怎样与下一部分相连。</p>
      <table class="data"><tr><th>过渡词</th><th>它表示</th></tr>${M.JOINS.map((j, i) => `<tr><td><i>${j}</i></td><td>${M.JOIN_KIND[i]}</td></tr>`).join('')}</table>
      <p>没有它们，文章读起来像一串各自独立的想法。有了它们，读者总能知道论证往哪里走。要选能说出真实关系的过渡词：转折用 <i>however</i>，结果用 <i>as a result</i>，举例用 <i>for example</i>。</p>`,
    cam: { target: [ST.transitions, -0.2, 0], az: 0, el: 6, dist: 52 }, lit: 'joins', look: {}, scene: 'transitions',
    fig: "6 个部分，5 处连接",
  },
  {
    kicker: "6.5 · 7年级", title: "正式文体与结论", sub: "听起来像一个值得认真对待的人",
    body: `
      <p class="lede">论证要用<b>正式文体</b>：不用俚语，用词准确，语气平静，也不说“you know what I mean”。</p>
      ${M.STYLES.map(s => q(`<b>${s.level}:</b> ${s.text}`)).join('')}
      <p><b>结论</b>从论证中自然得出。用新的话重述论点，总结各条理由，并让读者记住它为什么重要：“A later start would let students arrive rested and ready to learn, which is the whole point of school.”</p>`,
    cam: { target: [ST.style, -1, 0], az: 0, el: 8, dist: 52 }, lit: 'version', look: {}, scene: 'style',
    fig: "从随意到正式",
  },
];

export const PLATES = {
  topics: { text: "话题，一步步收窄。", facts: () => M.FUNNEL.slice(0, 3).map((t, i) => [`step ${i + 1}`, t]) },
  claim: { text: "论点：可论证、具体，并带有理由。", facts: () => [['claim', M.CLAIM]] },
  idea: { text: "作者的想法，一边下落一边收窄。", facts: s => [['step', `${Math.min(4, Math.floor(M.funnelAt(M.U(s, 'funnel'))) + 1)} / 4`]] },
  paragraph: { text: "一个分为 3 部分的正文段落。", facts: () => M.BODY.map(b => [b.part, b.text]) },
  writing: { text: "现在正在写的部分。", facts: s => [['part', M.BODY[Math.min(2, Math.floor(M.bodyAt(M.U(s, 'body'))))].part]] },
  link: { text: "解释把证据和论点重新联系起来。", facts: () => [] },
  own: { text: "你的论点，守住阵地。", facts: () => [] },
  counterclaim: { text: "反方观点：另一方最有力的一点。", facts: () => [['counterclaim', M.COUNTER]] },
  rebuttal: { text: "反驳：你对反方观点的回应。", facts: () => [['rebuttal', M.REBUT]] },
  parts: { text: "议论文的各个部分，按顺序排列。", facts: () => M.PARTS.map((p, i) => [`${i + 1}`, p]) },
  joins: { text: "把每个部分与下一部分连起来的过渡词。", facts: () => M.JOINS.map((j, i) => [j, M.JOIN_KIND[i]]) },
  steps: { text: "同一个意思，从随意到正式。", facts: () => M.STYLES.map(s => [s.level, s.text]) },
  version: { text: "你的句子，一步步升到正式文体。", facts: s => [['now', M.STYLES[Math.min(2, Math.round(M.climb(M.U(s, 'style'))))].level]] },
};

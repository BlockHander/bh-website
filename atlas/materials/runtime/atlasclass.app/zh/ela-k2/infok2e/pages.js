// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The fact text and every part of it come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const text = `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p><b>${M.HEADING}</b></p><p>${M.TEXT.join(' ')}</p></blockquote>`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "通过阅读来学习", sub: "讲事实的书",
    body: `
      <p class="lede">有些书讲故事。另一些书教我们关于真实事物的<b>事实</b>。</p>
      ${text}
      <p>这一章讲怎样从这样的书里学到东西。</p>`,
    cam: cam('open', 22, { dy: 0.2, el: 8 }), lit: 'book0', look: {}, scene: 'open',
    fig: "教我们知识的书",
  },
  {
    kicker: "5.1 · 幼儿园到 2年级", title: "问和答", sub: "谁、什么、什么时候、在哪里",
    body: `
      <p class="lede">读的时候，要提出问题。然后在文字里找答案。</p>
      <p><b>${M.SENT1.join(' ')}</b></p>
      <ul class="rules">${M.ASK1.map(a => `<li>${a[0]} <b>${M.answer1(a)}</b></li>`).join('')}</ul>`,
    cam: cam('ask', 28, { dy: 0.4 }), lit: 'answer1', look: {}, scene: 'ask',
    fig: "问题和答案",
  },
  {
    kicker: "5.2 · 幼儿园和 1年级", title: "主要话题", sub: "和关键细节",
    body: `
      <p class="lede"><b>主要话题</b>是一篇文章主要讲的内容。</p>
      <p>这里的主要话题是 <b>${M.TOPIC2.toLowerCase()}</b>。</p>
      <p><b>关键细节</b>是进一步说明这个话题的事实：</p>
      <ul class="rules">${M.DETAILS2.map(d => `<li>${d}</li>`).join('')}</ul>`,
    cam: cam('topic', 27, { dy: 0 }), lit: 'topic2', look: {}, scene: 'topic',
    fig: "一个话题和它的细节",
  },
  {
    kicker: "5.3 · 1年级和 2年级", title: "一页书的各个部分", sub: "文本特征",
    body: `
      <p class="lede">教我们知识的书，有一些帮助你的部分。</p>
      <ul class="rules">${M.FEATURES3.map(([n, d]) => `<li><b>${n}</b>${d}。</li>`).join('')}</ul>
      <p>读之前，先看看这些部分。</p>`,
    cam: cam('features', 24, { dy: 0.3 }), lit: 'now3', look: {}, scene: 'features',
    fig: "标题、图片、图注、粗体词",
  },
  {
    kicker: "5.4 · 1年级和 2年级", title: "能教我们知识的图片", sub: "一幅示意图",
    body: `
      <p class="lede"><b>示意图</b>是带有标注的图片。它能显示单靠文字说不清的东西。</p>
      <p>这幅示意图显示青蛙怎样长大：${M.CYCLE4.map(s => s[0]).join(', ')}。</p>
      <p>箭头表示顺序。它们绕成一个圈，因为青蛙会再次产卵。</p>`,
    cam: cam('cycle', 24, { dy: 0 }), lit: 'now4', look: {}, scene: 'cycle',
    fig: "青蛙的生命周期",
  },
  {
    kicker: "5.5 · 2年级", title: "按顺序的步骤", sub: "first, next, then, last",
    body: `
      <p class="lede">有些文章讲怎样做一件事。步骤是按顺序排的。</p>
      <ul class="rules">${M.STEPS5.map(([w, s]) => `<li><b>${w}:</b> ${s}</li>`).join('')}</ul>
      <p>像 first、next、then 和 last 这样的词，表示先后顺序。</p>`,
    cam: cam('steps', 30, { dy: 0 }), lit: 'now5', look: {}, scene: 'steps',
    fig: "种一颗种子",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  shelf0: { text: "讲事实的书。", facts: () => [['books', M.BOOKS0.join(', ')]] },
  book0: { text: `我们读的书：${M.HEADING}。`, facts: () => [['topic', M.BOOKS0[0].toLowerCase()]] },
  sent1: { text: "书里的一个句子。", facts: () => [['words', `${M.SENT1.length}`]] },
  asks1: { text: "读的时候要问的问题。", facts: () => M.ASK1.map(a => [a[0], M.answer1(a)]) },
  answer1: { text: "回答问题的词。", facts: s => { const a = M.ASK1[Math.max(M.q1(s.c), 1) - 1]; return [[a[0], M.answer1(a)]]; } },
  topic2: { text: "这篇文章主要讲什么。", facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  details2: { text: "关于这个话题的事实。", facts: () => [['details', `${M.DETAILS2.length}`]] },
  links2: { text: "每个细节都说明这个话题。", facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  page3: { text: "一本教知识的书中的一页。", facts: () => [['parts', `${M.FEATURES3.length}`]] },
  heading3: { text: "标题说明这一页讲什么。", facts: () => [['heading', M.HEADING]] },
  picture3: { text: "图片显示的是一只蝌蚪。", facts: () => [['shows', "a tadpole"]] },
  caption3: { text: "图注说明这幅图的内容。", facts: () => [['caption', M.CAPTION3]] },
  print3: { text: "这一页的文字。", facts: () => [['lines', '4']] },
  bold3: { text: "粗体词很重要。", facts: () => [['word', M.BOLD3]] },
  now3: { text: "我们正在看的这一部分。", facts: s => { const [n, d] = M.FEATURES3[Math.max(M.f3(s.c), 1) - 1]; return [[n, d]]; } },
  ...each(M.CYCLE4, ([n, d], i) => [[`stage4${i}`, { text: `${n}:${d}。`, facts: () => [['stage', `${i + 1} of ${M.CYCLE4.length}`]] }]]),
  arrows4: { text: "箭头表示顺序。", facts: () => [['stages', `${M.CYCLE4.length}`]] },
  now4: { text: "我们正在看的这个阶段。", facts: s => [['stage', M.CYCLE4[Math.max(M.s4(s.c), 1) - 1][0]]] },
  ...each(M.STEPS5, ([w, st], i) => [[`step5${i}`, { text: `${w}: ${st}`, facts: () => [['step', `${i + 1} of ${M.STEPS5.length}`]] }]]),
  now5: { text: "我们做到的这一步。", facts: s => { const [w, st] = M.STEPS5[Math.max(M.s5(s.c), 1) - 1]; return [[w, st]]; } },
};

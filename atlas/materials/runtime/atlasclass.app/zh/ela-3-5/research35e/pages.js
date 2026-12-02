// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The project comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ex = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "第8章", title: "研究和展示", sub: "问题、笔记、资料来源和发言",
    body: `
      <p class="lede">研究（research）就是为一个真正的问题找出答案，然后把你学到的分享出来。</p>
      ${ex(M.QUESTION)}
      <p>图中是研究循环。红色的牌就是你的研究项目，一圈一圈地转：提问、查找、记笔记、分享。答案常常会带出新的问题，循环又从头开始。</p>`,
    cam: cam('cycle', 9, { az: -6, el: 6 }), lit: 'cyProject', look: {}, scene: 'cycle',
    fig: "研究循环",
  },
  {
    kicker: "8.1 · 3–5年级", title: "一个简短的研究项目", sub: "从问题到答案",
    body: `
      <p class="lede">一个简短的研究项目，从一个你真心想知道答案的问题开始，到你能回答它时结束。</p>
      ${rows(['step', "你要做的事"], M.CYCLE)}
      <p>好的研究问题不能太大（“What are birds?”），也不能太小（“What color is a hummingbird?”）。它需要好几个事实才能回答。</p>
      <p>要用好几个资料来源，这样你就能核对它们说的是否一致。</p>`,
    cam: cam('cycle', 9, { az: 6, el: 4 }), lit: 'cyStations', look: {}, scene: 'cycle',
    fig: "提问、查找、记笔记、分享",
  },
  {
    kicker: "8.2 · 3–5年级", title: "记笔记", sub: "收集事实并分类",
    body: `
      <p class="lede">笔记要简短：只记你需要的事实，用几个词就行。边记边把它们分成几组。</p>
      ${rows(['note', 'group'], M.NOTES)}
      <p>写下每个事实来自哪里。最后，列出你的<b>资料来源</b>（sources）：</p>
      <ul class="rules">${M.SOURCES.map(([, s]) => `<li>${s}</li>`).join('')}</ul>
      <p>检查一个来源是否可信。是谁做的？他们了解这个主题吗？内容是最新的吗？</p>`,
    cam: cam('notes', 11.5, { az: -6, el: 4, dx: -1 }), lit: 'ntCards', look: {}, scene: 'notes',
    fig: "分好类的资料笔记",
  },
  {
    kicker: "8.3 · 4–5年级", title: "转述还是引用", sub: "诚实地使用资料中的想法",
    body: `
      <p class="lede">当你用到一个来源里说的内容时，要么用自己的话说出来，要么原样引用。无论哪种，都要说明来源。</p>
      ${ex(M.SOURCE3.join(' '))}
      <p><b>转述</b>（paraphrase）保留事实，但换了词语：<i>${M.PARA3.join(' ')}</i></p>
      <p><b>引用</b>（quotation）使用原来的词语，放在引号里：</p>
      ${ex(M.QUOTE3)}
      <p>抄别人的话，还当成自己的，叫作<b>剽窃</b>（plagiarism）。这是一种作弊。</p>`,
    cam: cam('para', 15, { az: 6, el: 4, dy: 0.2 }), lit: 'paNew', look: {}, scene: 'para',
    fig: "同一个事实，用新的话说",
  },
  {
    kicker: "8.4 · 3–5年级", title: "讨论", sub: "在小组里说和听",
    body: `
      <p class="lede">在一场好的讨论里，每个人都有发言的机会，每个人都在别人说的基础上继续说。</p>
      <ul class="rules">${M.RULES4.map(r => `<li>${r}</li>`).join('')}</ul>
      <p>句子开头会有帮助：</p>
      <ul class="rules">${M.STEMS.map(s => `<li><i>${s}</i></li>`).join('')}</ul>
      <p>最后，总结小组做了什么决定，还有哪些问题仍想弄明白。</p>`,
    cam: cam('circle', 8, { az: 6, el: 18, dy: 0.2 }), lit: 'dsToken', look: {}, scene: 'circle',
    fig: "轮流发言",
  },
  {
    kicker: "8.5 · 3–5年级", title: "展示", sub: "面对一群人讲话，配上图示",
    body: `
      <p class="lede">展示就是分享你学到的东西。按顺序讲，配上事实和细节，并帮助听众看明白。</p>
      ${rows(["要做的事", 'how'], M.TIPS)}
      <p><b>图示</b>（visual display），比如海报、示意图或短视频，应该让主要想法更清楚，而不只是装饰。在图中，发言者讲到哪一块，哪一块就亮起来。</p>
      <p>先大声练习。给自己计时。</p>`,
    cam: cam('present', 11.5, { az: 10, el: 8, dx: 0.6, dy: 0.4 }), lit: 'prSpeaker', look: {}, scene: 'present',
    fig: "一位发言者、一张海报、一群听众",
  },
  {
    kicker: "8.6 · 3–5年级", title: "听力", sub: "听出发言者的理由和证据",
    body: `
      <p class="lede">好的听众不只是听到。他们会把发言者说的话分成<b>理由</b>（reasons）和支持理由的<b>证据</b>（evidence）。</p>
      ${rows(['heard', "它就是"], M.TALK.map(([k, t]) => [t, k]))}
      <p>然后针对你听到的内容提一个问题：“Where did you find that?” 或 “Can you give an example?”</p>
      <p>留意后面没有证据的理由。那就是该提问的地方。</p>`,
    cam: cam('listen', 12.5, { az: -6, el: 6, dx: 0.8, dy: 0.4 }), lit: 'lsPoints', look: {}, scene: 'listen',
    fig: "分好类的理由和证据",
  },
];

export const PLATES = {
  cyStations: { text: "一个研究项目的四个步骤。", facts: () => M.CYCLE },
  cyProject: { text: "项目绕着循环转。", facts: s => [['now', M.CYCLE[Math.floor(M.lap1(s.c)) % M.CYCLE.length][0]], ['question', M.QUESTION]] },
  ntSources: { text: "事实从哪里来。", facts: () => M.SOURCES },
  ntCards: { text: "每张卡片上一个事实，分成几组。", facts: () => M.NOTES },
  paSource: { text: "来源的原话。", facts: () => [['source', M.SOURCE3.join(' ')]] },
  paNew: { text: "同一个事实，用新的话说。只保留蓝色的词。", facts: () => [['paraphrase', M.PARA3.join(' ')], ['kept', M.KEPT.join(', ')]] },
  dsTable: { text: "讨论小组。", facts: () => [['students', String(M.N4)]] },
  dsToken: { text: "发言牌：谁拿着，谁发言。", facts: s => [['speaker', `student ${M.talk4(s.c) + 1}`]] },
  prSpeaker: { text: "发言者。", facts: () => M.TIPS.slice(0, 3) },
  prPoster: { text: "图示，一块一块地看。", facts: s => [['panel', M.PANELS[M.panel5(s.c)]]] },
  prAudience: { text: "听众。", facts: () => [['listeners', '8']] },
  lsSpeaker: { text: "发言者在做一个简短的发言。", facts: () => [['reasons', '2'], ['evidence', '2']] },
  lsListener: { text: "听众，在整理所听到的内容。", facts: () => [["分成", "理由、证据"]] },
  lsPoints: { text: "发言者说的话，分好了类。", facts: () => M.TALK.map(([k, t]) => [k, t]) },
};

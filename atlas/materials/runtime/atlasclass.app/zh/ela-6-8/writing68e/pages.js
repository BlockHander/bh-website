// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay plan, the story and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: "第 7 章", title: "说明文和记叙文写作", sub: "把事情讲清楚，把故事讲好",
    body: `
      <p class="lede">说明文把一个话题讲清楚，让读者理解。记叙文讲一个故事，让读者仿佛亲身经历。</p>
      <p>两者都靠顺序。说明文把事实分到各个部分；故事把事件排成先后次序，并决定哪些时刻值得多花笔墨。图一开始，是把关于${M.TOPIC.toLowerCase()}的事实分进一篇文章的各个部分。</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: 0, el: 8, dist: 57 }, lit: 'topic', look: {}, scene: 'organize',
    fig: "把事实分进各个部分",
  },
  {
    kicker: "7.1 · 6年级", title: "组织一篇说明文", sub: "引言、各个部分、结论",
    body: `
      <p class="lede">说明文先引入话题，把相关的信息归成几个部分，最后写一个结论。</p>
      <p>话题${M.TOPIC.toLowerCase()}分成 3 个部分：${M.SECTIONS.join(', ')}。${M.SECTIONS.map((sct, i) => `${sct}之下：${M.FACTS.filter(f => f.sec === i).map(f => f.text).join('; ')}。`).join(' ')}</p>
      <p>每个部分写成一个段落，用一个主题句告诉读者它讲什么。篇幅较长的报告里，可以加小标题。结论把各个部分收拢起来：这些事实为什么重要？</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: -8, el: 10, dist: 52 }, lit: 'facts', look: {}, scene: 'organize',
    fig: "3 个部分",
  },
  {
    kicker: "7.2 · 7年级", title: "展开话题", sub: "事实、定义、细节、例子、引文",
    body: `
      <p class="lede">要用各种<b>相关的</b>支持材料来展开一个话题。</p>
      <table class="data"><tr><th>种类</th><th>关于海龟</th></tr>${M.SUPPORT.map(s => `<tr><td>${s.kind}</td><td>${s.ex}</td></tr>`).join('')}</table>
      <p>要用<b>精确的语言</b>：用 <i>hatchling</i>，而不是“baby turtle thing”。要给读者可能不认识的词下定义。还要保持正式文体：说明文是解释，不是聊天。</p>`,
    cam: { target: [ST.support, -0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'adding', look: {}, scene: 'support',
    fig: "5 种支持材料",
  },
  {
    kicker: "7.3 · 6年级", title: "按顺序讲一个故事", sub: "叙述者、人物、顺序",
    body: `
      <p class="lede">记叙文先交代情境和叙述者，再按清楚的顺序推进事件。</p>
      <p>故事：${M.STORY.map((t, i) => `(${i + 1}) ${t}`).join('; ')}。</p>
      <p>叙述者是${M.NARRATOR}。每个事件都引出下一个：牌子把 Maya 送到 Alder Lane；缺少的门牌号把她送到一位邻居那里；邻居又把她送到 Birch Street。因果清楚的故事，让人觉得它在向前走。</p>`,
    cam: { target: [ST.sequence - 1, 0.6, 0], az: 0, el: 6, dist: 52 }, lit: 'narrator', look: {}, scene: 'sequence',
    fig: "5 个事件，按顺序",
  },
  {
    kicker: "7.4 · 7年级", title: "节奏、对话与描写", sub: "在重要的地方放慢",
    body: `
      <p class="lede"><b>节奏</b>是故事推进的快慢。好作者对平常的事一笔带过，对重要的时刻则放慢笔调。</p>
      <p>寻找的经过几句话就能讲完。门口那一刻值得写一整页：${M.SLOW.join(', ')}。具体的<b>描写</b>（看到的、听到的、感受到的）和<b>对话</b>会让时间慢下来，读者就像 Maya 一样感受那个时刻。</p>
      ${q("“Scout?” the girl whispered. The dog’s whole body was shaking, and then he was in her arms, rain and all.")}
      <p>对每个场景都要问：这是该匆匆带过的时刻，还是该细细体会的时刻？</p>`,
    cam: { target: [ST.pacing, 0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'moment', look: {}, scene: 'pacing',
    fig: "被拉长的关键时刻",
  },
  {
    kicker: "7.5 · 8年级", title: "时间的转换与结尾", sub: "带着读者移动的过渡",
    body: `
      <p class="lede">当故事在时间或地点上跳转时，要用<b>过渡</b>告诉读者。向回跳就是<b>倒叙</b>。</p>
      ${M.SHIFTS.map(s => q(s.words)).join('')}
      <p>“Four years earlier”把读者带进过去；“Now”又把他们带回来。倒叙解释了为什么走失的狗对 Maya 这么重要：她自己也丢过宠物。</p>
      <p>记叙文的<b>结论</b>要对发生的事进行反思。不能只写“and then I went home”，而要写 Maya 明白了什么：“I never found Pepper. But I knew exactly what that girl felt, and I was glad I had knocked.”</p>`,
    cam: { target: [ST.shift, 0.2, 0], az: 0, el: 6, dist: 49 }, lit: 'bridges', look: {}, scene: 'shift',
    fig: "进入过去，再回来",
  },
];

export const PLATES = {
  topic: { text: "文章的话题。", facts: () => [['topic', M.TOPIC]] },
  sections: { text: "各个部分：话题的每个方面各一个。", facts: () => M.SECTIONS.map((s, i) => [`section ${i + 1}`, s]) },
  facts: { text: "事实，每一条放进它所属的部分。", facts: () => [['facts', `${M.FACTS.length}`]] },
  subject: { text: "话题，位于它的各种支持材料中央。", facts: () => [['topic', M.TOPIC]] },
  kinds: { text: "5 种支持材料。", facts: () => M.SUPPORT.map(s => [s.kind, s.ex]) },
  adding: { text: "现在正在加入的支持材料。", facts: s => { const k = M.SUPPORT[M.supportAt(M.U(s, 'support'))]; return [['kind', k.kind], ['example', k.ex]]; } },
  line: { text: "故事的事件，按顺序。", facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: "每个事件，都引出下一个。", facts: () => M.STORY.map((t, i) => [`${i + 1}`, t]) },
  narrator: { text: "Maya，叙述者。", facts: () => [["视角", M.NARRATOR]] },
  summarized: { text: "被概括着快速讲完的事件。", facts: () => [] },
  moment: { text: "关键时刻，被放慢了。", facts: () => M.SLOW.map((t, i) => [`detail ${i + 1}`, t]) },
  now: { text: "故事的现在。", facts: () => M.SHIFTS.filter(s => s.when === 'now').map(s => [s.at, s.words]) },
  past: { text: "过去：一段倒叙。", facts: () => M.SHIFTS.filter(s => s.when === 'past').map(s => [s.at, s.words]) },
  bridges: { text: "带着读者在不同时间之间移动的过渡。", facts: () => [['back', "“Four years earlier”"], ['forward', '“Now”']] },
  reader: { text: "故事此刻在哪里，一个时刻接一个时刻。", facts: s => [["现在在", M.SHIFTS[Math.min(2, Math.floor(M.shiftU(M.U(s, 'shift'))))].at]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The story and every line quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const story = M.PARTS.map(p => q(p.lines.map(i => M.STORY[i]).join(' '))).join('');

export const PAGES = [
  {
    kicker: "第 2 章", title: "主题和叙述视角", sub: "故事的含义，以及是谁在讲述",
    body: `
      <p class="lede">故事讲的不只是发生了什么。在事件下面有一个<b>主题</b>，每个故事也都从某个<b>叙述视角</b>来讲。</p>
      <p>这一章读一篇很短的小说“The Seed Jars”：</p>
      ${story}`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: 0, el: 6, dist: 60 }, lit: 'theme', look: {}, scene: 'theme',
    fig: "细节汇聚成主题",
  },
  {
    kicker: "2.1 · 6年级", title: "话题与主题", sub: "一个词，或一条信息",
    body: `
      <p class="lede"><b>话题</b>是故事讲的是什么，用一两个词说出来。<b>主题</b>是故事对这个话题说了什么，要用一个完整的句子。</p>
      <p>“The Seed Jars”的话题是${M.TOPIC}。它的主题是关于慷慨的一句话：“${M.THEME}”</p>
      <p>故事很少直接说出主题。你要从细节中推断，尤其是从什么变了、冲突怎样结束来推断。在这里，${M.DETAILS.filter(d => d.theme).map(d => d.text).join(', ')}。像“${M.DETAILS.find(d => !d.theme).text}”这样的细节停留在主题之下，这正是关键：并不是每个细节都承载主题。</p>
      <p>主题不是一个单独的词（“generosity”），也不是情节的概述（“a man lends seeds”）。检验一下：它适用于这个故事之外的生活吗？</p>`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: -8, el: 8, dist: 54 }, lit: 'theme', look: {}, scene: 'theme',
    fig: "4 个细节承载主题",
  },
  {
    kicker: "2.2 · 7年级", title: "主题怎样发展", sub: "开头、中间和结尾各有贡献",
    body: `
      <p class="lede">主题是在整篇文本的过程中逐步构建起来的。每个部分都有自己的作用。</p>
      <p>${M.DEVELOP.map(d => `<b>${d.part}</b>${d.adds}。`).join(' ')}</p>
      <p>要分析一个主题怎样发展，就看故事从哪里开始，什么考验了人物，冲突又是怎样解决的。结尾常常印证或推翻开头：先前嘲笑的邻居，正是把种子送来的人。</p>`,
    cam: { target: [ST.develop, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'growth', look: {}, scene: 'develop',
    fig: "主题，一部分一部分来看",
  },
  {
    kicker: "2.3 · 6年级", title: "客观概述", sub: "关键事件，按顺序，不带观点",
    body: `
      <p class="lede"><b>概述</b>是用你自己的话，按顺序简要复述主要事件。<b>客观</b>概述不放进你的观点。</p>
      <p>图中每条陈述都被分了类。关键事件放进去：${M.SORT.filter(d => d.keep).map(d => d.text).join('; ')}。观点（“${M.SORT.filter(d => d.why === 'an opinion').map(d => d.text).join('”, “')}”）和次要细节（“${M.SORT.find(d => d.why === 'a minor detail').text}”）则被删去。</p>
      <p>判断是不是观点：有人是否可以合理地不同意它？判断是不是次要细节：没有它，故事还说得通吗？</p>`,
    cam: { target: [ST.summary, 0.4, 0], az: 0, el: 8, dist: 52 }, lit: 'sumtray', look: {}, scene: 'summary',
    fig: "给概述分类",
  },
  {
    kicker: "2.4 · 6年级", title: "Point of view", sub: "谁在讲故事，他知道多少",
    body: `
      <p class="lede"><b>叙述视角</b>是讲述故事时所站的位置。</p>
      <p>在<b>第一人称</b>中，故事里的一个人物用“I”来讲述：${M.SAMPLES.first}我们只知道这个人物知道的和想到的。</p>
      <p>在<b>第三人称有限视角</b>中，故事之外的叙述者用“he”“she”和“they”，但只跟随一个人物的想法：${M.SAMPLES.limited}</p>
      <p>在<b>第三人称全知视角</b>中，叙述者知道每个人物的想法，甚至知道未来：${M.SAMPLES.omni}</p>
      <p>叙述视角决定了读者能了解到什么。第一人称的叙述者可能误解别人，因为我们只能从外面看他们。</p>`,
    cam: { target: [ST.pov - 1, 1.2, 0], az: 0, el: 10, dist: 50 }, lit: 'narrator', look: {}, scene: 'pov',
    fig: "3 种叙述视角",
  },
  {
    kicker: "2.5 · 8年级", title: "戏剧性反讽", sub: "读者比人物知道得更多的时候",
    body: `
      <p class="lede"><b>戏剧性反讽</b>是人物所知道的和读者所知道的之间的落差。</p>
      <p>想象把“The Seed Jars”换一种讲法：到了秋天，读者看到${M.IRONY.secret}，而${M.IRONY.thinks}。他所有担忧的场景现在读起来都不一样了，因为我们知道他不知道的事。</p>
      <p>这种落差可以制造<b>悬念</b>（他会及时发现吗？），也可以制造<b>幽默</b>（一个人物很自信地弄错了）。看到它时，要问：作者让读者知道这个秘密，得到了什么？</p>`,
    cam: { target: [ST.irony, 0.6, 0], az: 24, el: 14, dist: 46 }, lit: 'secret', look: {}, scene: 'irony',
    fig: "隔着墙看",
  },
];

export const PLATES = {
  story: { text: "“The Seed Jars”，逐行来看。细节都出自这里。", facts: () => [['lines', `${M.STORY.length}`]] },
  theme: { text: "主题：故事对它的话题所说的话，写成一句话。", facts: () => [['topic', M.TOPIC], ['theme', M.THEME]] },
  details: { text: "来自故事的细节。4 个承载主题，1 个不承载。", facts: () => [["承载它", `${M.DETAILS.filter(d => d.theme).length} of ${M.DETAILS.length}`]] },
  parts: { text: "故事的开头、中间和结尾。", facts: () => [['parts', M.PARTS.map(p => p.name).join(', ')]] },
  growth: { text: "每个部分之后，主题表达得有多充分（一种解读）。", facts: s => { const p = M.developAt(M.U(s, 'develop')); const d = M.DEVELOP[Math.min(2, Math.floor(p))]; return [['part', d.part], ['adds', d.adds]]; } },
  sumtray: { text: "概述：只有关键事件，按顺序。", facts: () => [['kept', `${M.SORT.filter(d => d.keep).length}`]] },
  cutbin: { text: "客观概述所删去的内容。", facts: () => [['cut', `${M.SORT.filter(d => !d.keep).length}`]] },
  items: { text: "关于故事的陈述，逐条分类。", facts: s => { const d = M.SORT[M.sortAt(M.U(s, 'summary'))]; return [["这一条", d.text], ['is', d.why]]; } },
  cast: { text: "故事中的人物。", facts: () => [['characters', M.CAST.join(', ')]] },
  narrator: { text: "叙述者：讲故事的声音。", facts: s => [["视角", M.POVS[M.povAt(M.U(s, 'pov'))].name]] },
  view: { text: "叙述者能看到的：讲述能进入的内心。", facts: s => { const P = M.POVS[M.povAt(M.U(s, 'pov'))]; return [["进入的内心", P.sees.map(i => M.CAST[i]).join(', ')]]; } },
  wall: { text: "横在人物和真相之间的东西。", facts: () => [] },
  secret: { text: "读者知道而人物不知道的事。", facts: () => [['secret', M.IRONY.secret]] },
  character: { text: "Abara 先生，在墙的近侧。", facts: () => [['thinks', M.IRONY.thinks.replace('Mr. Abara thinks ', '')]] },
  reader: { text: "读者，能看到墙的另一边。", facts: () => [] },
};

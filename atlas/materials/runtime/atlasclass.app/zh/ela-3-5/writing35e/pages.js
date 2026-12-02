// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The report and the story come from model.js. Kickers name the Common Core standards.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sample = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "第 6 章", title: "说明文和记叙文写作", sub: "把事实分好组，把故事按顺序讲",
    body: `
      <p class="lede">说明文（informative writing）让读者了解一个主题。记叙文（narrative writing）讲一个故事。两者都需要先有计划。</p>
      <p>在写一篇关于${M.TOPIC.toLowerCase()}的报告之前，先把你的事实分类。图中每个事实都落进它所属子主题的盒子：${M.GROUPS.join(', ')}。</p>
      <p>每个盒子变成一个段落。就这一步，把一堆笔记变成了一篇报告。</p>`,
    cam: cam('sortbox', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'gbFacts', look: {}, scene: 'sortbox',
    fig: "事实按子主题分好类",
  },
  {
    kicker: "6.1 · 3–5年级", title: "引入并分组", sub: "一篇报告的结构",
    body: `
      <p class="lede">说明文一开始先<b>引入主题</b>，然后把<b>相关的信息</b>归在一起。</p>
      ${rows(['subtopic', 'facts'], M.GROUPS.map((g, i) => [g, M.FACTS.filter(f => f[1] === i).map(f => f[0]).join('; ')]))}
      <p>每一组有自己的段落，常常还有自己的<b>小标题</b>。图片、示意图和图表也有助于说明。</p>
      ${sample("Octopuses are some of the strangest animals in the sea. They have amazing bodies, clever ways to catch food, and even cleverer ways to hide.")}
      <p>这段引言点出了主题，并预告了三个组。</p>`,
    cam: cam('sortbox', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'gbBoxes', look: {}, scene: 'sortbox',
    fig: "三个子主题，三个段落",
  },
  {
    kicker: "6.2 · 4–5年级", title: "展开主题", sub: "事实、定义、例子和引语",
    body: `
      <p class="lede">当你用不同种类的信息来<b>展开</b>一个段落的想法时，这个段落就会变得有力。</p>
      ${rows(['kind', 'example'], M.KINDS)}
      <p>把几种混着用。定义能帮读者理解新词；例子让事实容易想象；专家的引语会增加分量。</p>
      <p>最后用一句<b>结束语</b>总结主题：“Octopuses survive by being clever.”</p>`,
    cam: cam('develop', 9.5, { az: -6, el: 6, dx: -0.6, dy: 0.6 }), lit: 'dvPieces', look: {}, scene: 'develop',
    fig: "一个逐步充实起来的主题",
  },
  {
    kicker: "6.3 · 4–5年级", title: "精确的词", sub: "用确切的词，而不是差不多的词",
    body: `
      <p class="lede"><b>精确</b>（precise）的词恰好说出你的意思。它们帮助读者看见、听见和理解。</p>
      ${rows(['vague', 'precise'], M.PRECISE)}
      <p>说明文还会用到<b>领域专用词汇</b>（domain-specific vocabulary），也就是这个学科的词：${M.DOMAIN.map(w => `<i>${w}</i>`).join(', ')}。每个词在第一次用的时候都要加以解释。</p>
      <p>在故事里，有力的动词和感官词也起同样的作用：不写“the dog went”，而写“the dog bolted”。</p>`,
    cam: cam('precise', 9.5, { az: 6, el: 4, dx: -1.2, dy: 0 }), lit: 'prPrecise', look: {}, scene: 'precise',
    fig: "含糊的词，被换掉",
  },
  {
    kicker: "6.4 · 3–5年级", title: "写一个故事", sub: "一个叙述者、人物和按顺序发生的事件",
    body: `
      <p class="lede"><b>记叙文</b>（narrative）讲述真实或想象的事件。先交代<b>情境</b>：谁、在哪里、发生了什么。</p>
      ${rows(['part', 'event'], M.STORY)}
      <p>尽早介绍叙述者和人物。然后让事件按说得通的顺序展开，使每个事件都引出下一个。</p>
      <p>最好的故事围绕一个<b>问题</b>展开。这里的问题就是 Maya 害怕跳台。</p>`,
    cam: cam('timeline', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'tlMaya', look: {}, scene: 'timeline',
    fig: "一个故事，一个事件一个事件地展开",
  },
  {
    kicker: "6.5 · 3–5年级", title: "展示，而不是直说", sub: "对白和描写",
    body: `
      <p class="lede">不要直接告诉读者人物有什么感受，而要用动作、对白和细节把它<b>展示</b>出来。</p>
      ${sample(M.TELL)}
      <p>这是在直说。下面这样才是展示：</p>
      ${sample("Maya’s knees shook on the ladder. She counted the steps out loud. At the top, her toes curled over the edge. “Is it always this high?” she whispered.")}
      <p>读者自己推断出 Maya 很紧张，并和她一起感受到了。<b>对白</b>（dialogue，人物说的话）和<b>描写</b>（description，他们做了什么，以及你能看到、听到或感觉到什么）完成了这种展示。</p>`,
    cam: cam('show', 10, { az: 6, el: 4, dy: 0.4 }), lit: 'swShow', look: {}, scene: 'show',
    fig: "围绕一个人物展示细节",
  },
  {
    kicker: "6.6 · 3–5年级", title: "转折词和结尾", sub: "随时间推进，并好好收尾",
    body: `
      <p class="lede"><b>转折词</b>（transitions）告诉读者事情什么时候发生，还帮助故事在不同的地点和人物之间转换。</p>
      ${rows(["用来展示", 'transitions'], M.TRANSITIONS)}
      <p>图中，Maya 的故事在一条线上，她爸爸的故事在另一条线上。<i>Meanwhile</i> 和 <i>at the same moment</i> 在两条线之间跳转。</p>
      <p>用一个<b>结尾</b>（conclusion）收束，它要顺着事件自然得出，并给人一种圆满的感觉：</p>
      ${sample(M.ENDING)}`,
    cam: cam('tracks', 11, { az: -6, el: 6 }), lit: 'trToken', look: {}, scene: 'tracks',
    fig: "两条事件线，由转折词连在一起",
  },
];

export const PLATES = {
  gbBoxes: { text: "每个子主题一个盒子：每个盒子变成一个段落。", facts: () => M.GROUPS.map((g, i) => [g, `${M.FACTS.filter(f => f[1] === i).length} facts`]) },
  gbFacts: { text: "这些事实，各自分进它的子主题。", facts: () => M.FACTS.map(([t, g]) => [M.GROUPS[g], t]) },
  dvTopic: { text: "这个段落所展开的主题。", facts: () => [['topic', "章鱼怎样隐藏自己"]] },
  dvPieces: { text: "每一种信息都为主题增添内容。", facts: () => M.KINDS.map(([k]) => [k, 'added']) },
  prVague: { text: "含糊的词：差不多对。", facts: () => M.PRECISE.map(p => [p[0], '→ ' + p[1]]) },
  prPrecise: { text: "精确的词：恰好对。", facts: () => M.PRECISE.map(p => [p[1], "不用 " + p[0]]) },
  tlEvents: { text: "这些事件，按顺序排列。", facts: () => M.STORY.map(([p, t]) => [p, t]) },
  tlMaya: { text: "Maya 在故事里一路走过。", facts: s => [['now', M.STORY[Math.round(M.walk4(s.c))][1]]] },
  swTell: { text: "一个直说的句子。", facts: () => [['telling', M.TELL]] },
  swMaya: { text: "Maya，在梯子的顶端。", facts: () => [['feeling', "紧张（展示出来，而不是直说）"]] },
  swShow: { text: "显示她感受的细节。", facts: () => M.SHOW.map((t, i) => [`detail ${i + 1}`, t]) },
  trTracks: { text: "同时发生的两条事件线。", facts: () => M.TRACKS.map((t, r) => [r ? "Dad" : "玛雅", t.join(' → ')]) },
  trToken: { text: "故事现在进行到哪里，以及把它带到那里的转折词。", facts: s => [['transition', M.HOPS[M.hop6(s.c)][0]]] },
};

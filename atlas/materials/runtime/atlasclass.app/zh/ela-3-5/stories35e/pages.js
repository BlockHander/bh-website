// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The stories come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const story = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const FABLE = story(M.FABLE, "“The Ant and the Grasshopper”，伊索寓言，为 Atlas 改写");

export const PAGES = [
  {
    kicker: "第 2 章", title: "阅读故事", sub: "人物、情节、主题和叙述视角",
    body: `
      <p class="lede">一个故事有人物、一个问题，以及一路推向转折点的事件。在这一切之下，是一个关于生活的道理：主题。</p>
      ${FABLE}
      <p>图中是这个故事的<b>情节</b>（plot），画成一座山。每个方块是一个部分，方块越高，故事在那里就越紧张。</p>`,
    cam: cam('mountain', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'mtClimax', look: {}, scene: 'mountain',
    fig: "一座故事山",
  },
  {
    kicker: "2.1 · 3–5年级", title: "人物", sub: "他们做的和说的，显示出他们是什么样的人",
    body: `
      <p class="lede">人物的<b>特点</b>（traits）是他们内在的样子：勇敢、自私、好奇。作者很少直接告诉你，而是让你自己看出来。</p>
      <p>看三种证据：人物<b>做</b>了什么，<b>说</b>了什么，<b>想或感觉</b>到了什么。</p>
      ${rows(['evidence', "来自故事"], M.TRAIT.evidence)}
      <p>这三种证据指向同一个方向：Ant 是<b>${M.TRAIT.trait}</b>。Grasshopper ${M.OTHER.evidence[0]}，并问：${M.OTHER.evidence[1]} 他是<b>${M.OTHER.trait}</b>。</p>
      <p>然后问问人物<b>为什么</b>这样做（他的动机），以及他的行动怎样推动故事向前。Grasshopper 选择整个夏天都唱歌，这正是他到了冬天挨饿的原因。</p>`,
    cam: cam('traits', 10.5, { az: 6, el: 6, dx: -0.8 }), lit: 'chAnt', look: {}, scene: 'traits',
    fig: "证据塑造出一个人物",
  },
  {
    kicker: "2.2 · 3–5年级", title: "情节", sub: "事件是怎样一步步推进的",
    body: `
      <p class="lede"><b>情节</b>（plot）是故事里的一连串事件。每个事件都会引出下一个。</p>
      ${rows(['part', "在这则寓言里"], M.PLOT.map(([a, b]) => [a, b]))}
      <p><b>高潮</b>（climax）是转折点，是最紧张的时刻。这里就是冬天，Grasshopper 没有东西可吃的时候。高潮之后，故事逐渐平缓，来到<b>结局</b>（resolution），问题得到解决。</p>
      <p>较长的故事会分成<b>章</b>。每一章都建立在前面几章的基础上，就像每个方块都建立在前一个方块上一样。</p>`,
    cam: cam('mountain', 11, { az: 8, el: 6, dy: 0.4 }), lit: 'mtEvents', look: {}, scene: 'mountain',
    fig: "情节，一部分一部分来看",
  },
  {
    kicker: "2.3 · 3–5年级", title: "主题和概要", sub: "事件之下的道理",
    body: `
      <p class="lede"><b>主题</b>（theme）是一个故事所传达的关于生活的道理。<b>话题</b>（topic）只是它讲的是什么。</p>
      <p>这里的话题是${M.TOPIC}。主题是一个完整的句子：<b>${M.THEME}</b></p>
      <p>要找出主题，就看关键细节，问问它们合起来说明了什么道理。在图中，三个细节像柱子一样托起主题：</p>
      <ul class="rules">${M.DETAILS.map(d => `<li>${d}</li>`).join('')}</ul>
      <p><b>概要</b>（summary）用几句话、按顺序、用你自己的话讲出最重要的事件，不加入你的看法：</p>
      <p><i>${M.SUMMARY}</i></p>`,
    cam: cam('theme', 11, { az: -6, el: 6, dy: 0.4 }), lit: 'thTheme', look: {}, scene: 'theme',
    fig: "由细节托起的主题",
  },
  {
    kicker: "2.4 · 3–5年级", title: "Point of view", sub: "谁在讲这个故事",
    body: `
      <p class="lede"><b>叙述者</b>（narrator）是讲故事的声音。叙述者的<b>视角</b>（point of view）决定了你能了解到什么。</p>
      <ul class="rules">
        <li><b>第一人称</b>：叙述者是故事里的一个人物，说 <i>I</i> 和 <i>me</i>。你只能知道这个人物知道的和感受到的。</li>
        <li><b>第三人称</b>：叙述者在故事之外，说 <i>he</i>、<i>she</i> 和 <i>they</i>。叙述者可以展示许多人物。</li>
      </ul>
      ${story([M.THIRD], "第三人称")}
      ${story([M.FIRST], "同一个时刻改用第一人称，由 Grasshopper 来讲（为 Atlas 而写）")}
      <p>由 Grasshopper 来讲，他的选择听起来就很合理。所以读者必须问：这是谁的看法？你自己的视角可能和叙述者或人物的不一样。</p>`,
    cam: cam('pov', 9.5, { az: 10, el: 10, dy: 0.2 }), lit: 'pvNarrator', look: {}, scene: 'pov',
    fig: "叙述者先在故事外，再到故事里",
  },
  {
    kicker: "2.5 · 3–5年级", title: "推断和证据", sub: "读出字里行间的意思",
    body: `
      <p class="lede"><b>推断</b>（inference）是一种聪明的猜测。你根据文中的线索，再加上你已经知道的东西来做出推断。</p>
      ${story([M.INFER.text], "为 Atlas 编写")}
      <p>文中从来没说狗走丢了。但线索（${M.INFER.clues.join(', ')}）加上你已知的内容（${M.INFER.know}）合起来说明：<b>${M.INFER.then}</b></p>
      <p>回答关于故事的问题时，要有依据。用引号<b>引用</b>原话，或者指出那个细节，并解释它怎样支持你的答案。</p>`,
    cam: cam('infer', 13, { az: -6, el: 4, dx: 0.6 }), lit: 'inInference', look: {}, scene: 'infer',
    fig: "线索加上你已知的内容",
  },
  {
    kicker: "2.6 · 3–5年级", title: "比较故事", sub: "相同和不同",
    body: `
      <p class="lede">两个很不一样的故事，可以有同一个主题。比较它们，就能看出每个故事各自用了什么独特的方式。</p>
      ${story(M.SNOW, "“The Snow Day Plan”，为 Atlas 而写")}
      <p>图中用韦恩图（Venn diagram）把两个故事分类。重叠的部分放的是两个故事共有的东西。</p>
      ${rows(['', "这则寓言", "The Snow Day Plan"], [['characters', "Ant and Grasshopper", "Ava and Max"], ['setting', "一片田野，从夏天到冬天", "一座房子，一个暴风雨的夜晚"], ["故事类型", "寓言（会说话的动物）", "现实主义小说"], ['theme', M.THEME, M.THEME]])}
      <p>可以从人物、场景、情节和主题来比较故事。来自许多文化的寓言、神话和民间故事，常常讲同样的道理。</p>`,
    cam: cam('compare', 10, { az: 6, el: 4 }), lit: 'cmShared', look: {}, scene: 'compare',
    fig: "两个故事，一个主题",
  },
];

export const PLATES = {
  mtEvents: { text: "每个方块是情节的一部分；它的高度表示故事在那里有多紧张。", facts: () => M.PLOT.map(([a, b]) => [a, b]) },
  mtClimax: { text: "转折点：最高的方块。", facts: () => [['climax', M.PLOT[M.CLIMAX][1]]] },
  mtReader: { text: "读者按顺序走过这些事件。", facts: s => [["当前：", M.PLOT[Math.round(M.walk2(s.c))][0]]] },
  chText: { text: "故事中显示 Ant 的特点的那些句子。", facts: () => M.TRAIT.evidence },
  chAnt: { text: `${M.TRAIT.who}: ${M.TRAIT.trait}.`, facts: () => [['trait', M.TRAIT.trait], ["由以下显示", "行动和话语"]] },
  chOther: { text: `${M.OTHER.who}: ${M.OTHER.trait}.`, facts: () => [['trait', M.OTHER.trait], ["由以下显示", M.OTHER.evidence[0]]] },
  chEvidence: { text: "每条证据把特点的一部分带给这个人物。", facts: () => [['kinds', "做了、说了、想了或感觉到了"]] },
  thDetails: { text: "这个故事的关键细节。", facts: () => M.DETAILS.map((d, i) => [`detail ${i + 1}`, d]) },
  thTheme: { text: "这些细节合起来说明的道理。", facts: () => [['theme', M.THEME], ['topic', M.TOPIC]] },
  pvStory: { text: "故事的世界和它的人物。", facts: () => [['characters', "Ant, Grasshopper"]] },
  pvNarrator: { text: "讲故事的声音。", facts: s => [["视角", M.pov4(s.c) > 0.5 ? "第一人称（I）" : "第三人称（he, she）"]] },
  inClues: { text: "文章告诉你的内容。", facts: () => M.INFER.clues.map((c, i) => [`clue ${i + 1}`, c]) },
  inKnow: { text: "你从生活中已经知道的内容。", facts: () => [["我知道", M.INFER.know]] },
  inInference: { text: "线索加上你已知的内容。", facts: () => [['inference', M.INFER.then]] },
  cmFable: { text: "这则寓言。", facts: () => M.VENN.a.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmSnow: { text: "这个现实主义故事。", facts: () => M.VENN.b.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmShared: { text: "两个故事共有的东西。", facts: () => M.VENN.both.map((t, i) => [`shared ${i + 1}`, t]) },
};

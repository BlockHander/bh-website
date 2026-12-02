// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The article and every sentence quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const article = M.ARTICLE.map(p => q(p.join(' '))).join('');
const S = i => M.SENTENCES[i];

export const PAGES = [
  {
    kicker: "第 4 章", title: "阅读说明性文章", sub: "中心思想、证据与结构",
    body: `
      <p class="lede">说明性文章讲解世界是怎样运转的。读好这类文章，要找出主要观点、支持它的事实，以及作者安排它们的方式。</p>
      <p>这一章读一篇短文《${M.TITLE}》：</p>
      ${article}`,
    cam: { target: [ST.dance + 0.2, 0, 0], az: -10, el: 12, dist: 50 }, lit: 'waggle', look: {}, scene: 'dance',
    fig: "The waggle dance, and the flight it points to",
  },
  {
    kicker: "4.1 · 6年级", title: "中心思想与支撑细节", sub: "文章主要讲什么",
    body: `
      <p class="lede"><b>中心思想</b>（也叫主旨）是一篇文章最重要的观点。<b>支撑细节</b>是展开这个观点的事实、例子和解释。</p>
      <p>这篇文章的中心思想：“${M.CENTRAL}”后面每一段都在支撑它：${M.DETAILS.map(d => d.text).join('; ')}。</p>
      <p>要找中心思想，就问每一段有什么共同点。第一段常常会指向它（“She has told them where to go with a dance”）。然后检查：每个细节都有助于解释它吗？如果某个细节没有帮助，它就不属于这个中心思想。</p>`,
    cam: { target: [ST.central, 0.2, 0], az: -6, el: 8, dist: 40 }, lit: 'idea', look: {}, scene: 'central',
    fig: "1 个中心思想，4 个支撑",
  },
  {
    kicker: "4.2 · 7年级", title: "引用文本证据", sub: "最有力的支持，原文引用",
    body: `
      <p class="lede">对一篇文章提出观点，需要<b>证据</b>：文中能证明它成立的原话。有些证据比别的更有力。</p>
      <p>观点：“${M.CLAIM}”图中依次试了 3 个句子。</p>
      <p>“${S(M.EVIDENCE[0].s)}”是<b>最有力</b>的：${M.EVIDENCE[0].why}。“${S(M.EVIDENCE[1].s)}”提供了<b>一些</b>支持：${M.EVIDENCE[1].why}。“${S(M.EVIDENCE[2].s)}”则<b>离题</b>了：${M.EVIDENCE[2].why}。</p>
      <p>引用证据时，要把原话放在引号里，并说明它怎样支持你的观点。一条不够时，就多用几条。</p>`,
    cam: { target: [ST.cite + 1.6, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'evidence', look: {}, scene: 'cite',
    fig: "3 个句子，1 个观点",
  },
  {
    kicker: "4.3 · 6年级", title: "文章结构", sub: "作者怎样组织信息",
    body: `
      <p class="lede"><b>文本结构</b>是作者组织想法的模式。常见的有 5 种。</p>
      <table class="data"><tr><th>结构</th><th>标志词</th></tr>${M.STRUCTURES.map(s => `<tr><td>${s.name}</td><td><i>${s.signal}</i></td></tr>`).join('')}</table>
      <p>《${M.TITLE}》主要是<b>描述</b>：它描述这支舞，以及每个部分的含义。在其中，第二段用了<b>顺序</b>（“Then she circles back”）。作者常常混用几种结构；要说出组织得最多的那一种。</p>
      <p>知道了结构，就能帮你做笔记：顺序可以记成编号列表，比较可以记成两栏表格。</p>`,
    cam: { target: [ST.structures, 0, 0], az: 0, el: 8, dist: 48 }, lit: 'pointer', look: {}, scene: 'structures',
    fig: "5 种结构",
  },
  {
    kicker: "4.4 · 8年级", title: "段落怎样构建一个观点", sub: "每个句子都有各自的作用",
    body: `
      <p class="lede">在一个结构良好的段落里，每个句子都在为展开同一个关键观点出力。</p>
      ${q(M.ARTICLE[M.PARA].join(' '))}
      <p>${M.ARTICLE[M.PARA].map((t, i) => `${M.ROLES[i].role}“${t}”，${M.ROLES[i].does}。`).join(' ')}</p>
      <p>分析一个段落时，要说出每个句子增加了什么：是提出观点、解释术语、举例，还是说明原因？拿掉其中一句，看看段落少了什么。</p>`,
    cam: { target: [ST.para, 0.2, 0], az: 0, el: 8, dist: 44 }, lit: 'topic', look: {}, scene: 'para',
    fig: "3 个句子，层层叠起",
  },
  {
    kicker: "4.5 · 6年级", title: "文字与图示相配合", sub: "图示能说出文字说不出的",
    body: `
      <p class="lede">说明性文章常常加上<b>文本特征</b>：标题、照片、图注、地图和图表。每一种都提供单靠文字没有的信息。</p>
      <p>图是这篇文章的示意图。左边是蜂巢：蜜蜂的摇摆跑向正上方偏右 ${M.ANGLE}°。右边是从上往下看的地面：花丛在太阳右侧 ${M.ANGLE}° 处。文字说这两个角度相等；图让你亲眼看到。</p>
      <p>使用图示时，要和文字对照着读：每个部分代表什么，它解释的是哪一句话？这里的图示说明的是一句话：“${S(8)}”</p>
      <p>文章最后写到了弄清这件事的科学家卡尔·冯·弗里施，他在 ${M.NOBEL.prize} 年与 ${M.NOBEL.with.join(' and ')} 共同获得${M.NOBEL.year}诺贝尔奖。</p>`,
    cam: { target: [ST.dance + 0.2, 0, 0], az: -18, el: 16, dist: 44 }, lit: 'flight', look: {}, scene: 'dance',
    fig: "舞蹈示意图",
  },
];

export const PLATES = {
  comb: { text: "蜂巢：黑暗蜂箱里竖直的一面墙。在它上面，正上方代表太阳。", facts: () => [] },
  waggle: { text: "摇摆跑：它与正上方的夹角，就是飞行方向与太阳方向的夹角。", facts: () => [['angle', `正上方偏右 ${M.ANGLE}°`]] },
  bee: { text: "跳舞的蜜蜂，在直线段上摇摆，再绕回来。", facts: s => { const b = M.bee(M.U(s, 'dance')); return [['now', b.run ? "摇摆跑" : `回环，${b.side < 0 ? 'left' : 'right'}`]]; } },
  field: { text: "外面，从上往下看：蜂箱、太阳的方向和花丛。", facts: () => [['flowers', `太阳右侧 ${M.ANGLE}°`]] },
  flight: { text: "这支舞所说的飞行路线。", facts: () => [['direction', `太阳右侧 ${M.ANGLE}°`], ['distance', "由摇摆跑的长度表示"]] },
  pillars: { text: "支撑细节，后面每一段各一个。", facts: () => M.DETAILS.map(d => [`paragraph ${d.para + 1}`, d.text]) },
  idea: { text: "整篇文章的中心思想。", facts: () => [['idea', M.CENTRAL]] },
  article: { text: "这篇文章，每个句子一根条。", facts: () => [['sentences', `${M.SENTENCES.length}`], ['paragraphs', `${M.ARTICLE.length}`]] },
  claim: { text: "一个需要证据的、关于文章的观点。", facts: () => [['claim', M.CLAIM]] },
  evidence: { text: "作为证据的句子，从最有力到离题。", facts: s => { const e = M.EVIDENCE[M.citeAt(M.U(s, 'cite'))]; return [["这一条", e.strength]]; } },
  shapes: { text: "5 种文本结构，每一种都画成各部分的形状。", facts: () => [] },
  pointer: { text: "正在展示的结构。", facts: s => { const st = M.STRUCTURES[M.structAt(M.U(s, 'structures'))]; return [['structure', st.name], ["信号词", st.signal]]; } },
  paragraph: { text: "第三段，它的句子依次叠起。", facts: () => [['sentences', `${M.ARTICLE[M.PARA].length}`]] },
  topic: { text: "主题句：这一段所展开的观点。", facts: () => [['sentence', M.ARTICLE[M.PARA][0]]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The articles come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const text = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${[].concat(paras).map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;

export const PAGES = [
  {
    kicker: "第 4 章", title: "阅读说明性文章", sub: "中心思想、结构、证据和叙述",
    body: `
      <p class="lede">说明性文章讲的是关于真实世界的事实：文章、课本、网站、操作指南。</p>
      ${text(M.BEES.join(' '), "《The Busy Hive》，为 Atlas 而写")}
      <p>每一篇好文章都围绕一个<b>中心思想</b>来写，由<b>关键细节</b>撑起来，就像桌面立在桌腿上。这就是图。</p>`,
    cam: cam('table', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'mnIdea', look: {}, scene: 'table',
    fig: "一个中心思想，立在它的关键细节上",
  },
  {
    kicker: "4.1 · 3–5年级", title: "中心思想和关键细节", sub: "它主要讲的是什么",
    body: `
      <p class="lede"><b>中心思想</b>是一篇文章对它的主题所说的最重要的一点。<b>关键细节</b>支撑它。</p>
      <p>“The Busy Hive”的主题是蜜蜂。中心思想是：<b>${M.MAIN}</b></p>
      <ul class="rules">${M.KEY.map(k => `<li>${k}</li>`).join('')}</ul>
      <p>并不是每个细节都是关键的。“${M.BEES[4]}”很有趣，但把它拿掉，中心思想仍然成立。在图里，它飘走了。</p>
      <p>要找中心思想，问问自己：大多数句子告诉了我关于这个主题的什么？看看标题、第一句和最后一句。</p>`,
    cam: cam('table', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'mnDetails', look: {}, scene: 'table',
    fig: "关键细节撑起这个想法",
  },
  {
    kicker: "4.2 · 3–4年级", title: "文本特征", sub: "在文字之外帮到你",
    body: `
      <p class="lede"><b>文本特征</b>是一页上帮你查找和理解信息的部分。</p>
      ${rows(['feature', "作用"], [...M.FEATURES, ...M.MORE_FEATURES])}
      <p>读之前，先浏览这些特征，看看文章会讲什么。读完之后，用它们很快找到一个事实。</p>
      <p>图片、图解、地图和图表提供文字没有的信息。要像读句子一样仔细地读它们。</p>`,
    cam: cam('features', 10.5, { az: -6, el: 4, dx: 1.2 }), lit: 'ftFeatures', look: {}, scene: 'features',
    fig: "一页的各种特征",
  },
  {
    kicker: "4.3 · 4–5年级", title: "文章结构", sub: "一篇文章是怎样组织的",
    body: `
      <p class="lede">作者把信息组织成一些模式，叫作<b>文章结构</b>。<b>信号词</b>会暴露每一种结构。</p>
      ${rows(['structure', "它表明", "信号词"], M.STRUCT)}
      <p>“The Busy Hive”是描述：它讲的是关于一个主题的事实。一份食谱是顺序。一篇讲河流为什么泛滥的文章是因果。</p>
      <p>知道结构，有助于你做笔记。顺序用编号列表；比较用韦恩图。</p>`,
    cam: cam('structure', 17, { az: 6, el: 6, dy: 0.2 }), lit: 'srShapes', look: {}, scene: 'structure',
    fig: "五种组织方式",
  },
  {
    kicker: "4.4 · 3–5年级", title: "因与果", sub: "解释怎么发生和为什么发生",
    body: `
      <p class="lede"><b>原因</b>是某件事为什么发生。<b>结果</b>是发生了什么。常常每个结果又成为下一个的原因。</p>
      ${text("The sun heats the water in a lake, so some of it evaporates and becomes vapor. The vapor rises and cools. As a result, it condenses into tiny drops that form clouds. When the drops grow too heavy, they fall as rain.", "《Where Rain Comes From》，为 Atlas 而写")}
      <p>图像多米诺骨牌一样，把各个步骤依次推倒：</p>
      <ul class="rules">${M.CHAIN.map((t, i) => `<li>${i + 1}. ${t}</li>`).join('')}</ul>
      <p>解释一个科学过程或历史上的一段时期时，用 <i>because</i>、<i>so</i> 和 <i>as a result</i> 这些词，来表示是什么造成了什么。</p>`,
    cam: cam('domino', 12, { az: -10, el: 8, dy: 0.6 }), lit: 'dmChain', look: {}, scene: 'domino',
    fig: "每个结果引起下一个",
  },
  {
    kicker: "4.5 · 3–5年级", title: "理由和证据", sub: "作者怎样支持一个观点",
    body: `
      <p class="lede">作者提出<b>观点</b>，并用<b>理由</b>来支持。好的理由建立在<b>证据</b>上：事实、数字、例子。</p>
      <p>观点：<b>${M.POINT}</b></p>
      ${rows(['reason', 'evidence'], M.REASONS.map(r => [r.reason, r.evidence ?? "<i>没有给出</i>"]))}
      <p>第三条理由没有证据，所以它很弱。在图里，它的柱子在摇晃。</p>
      <p>读的时候，问问：作者给出了哪些理由，每一条背后有什么证据？没有事实支撑的理由，只是一种意见。</p>`,
    cam: cam('support', 11.5, { az: 6, el: 6, dy: 0.4 }), lit: 'spEvidence', look: {}, scene: 'support',
    fig: "一个观点，立在理由和证据上",
  },
  {
    kicker: "4.6 · 4–5年级", title: "第一手叙述和第二手叙述", sub: "谁当时在场",
    body: `
      <p class="lede"><b>第一手叙述</b>是由当时在场的人写的。<b>第二手叙述</b>是由后来才了解这件事的人写的。</p>
      ${text(M.FIRST, "第一手：一篇日记，为 Atlas 而写")}
      ${text(M.SECOND, "第二手：一篇新闻报道，为 Atlas 而写")}
      ${rows(['', 'firsthand', 'secondhand'], [['uses', "<i>I</i>、<i>we</i>", "<i>he</i>、<i>she</i>、<i>they</i>"], ['gives', "感受和感官", "事实、数字、日期"], ['from', "当时在场的记忆", "记录、采访、调查研究"]])}
      <p>两篇都读，才能看到全貌。只有那个女孩告诉你当时的感受；只有记者告诉你花了多少钱。把两篇文章放在一起，你写或讲这个主题时就会知道得更多。</p>`,
    cam: cam('accounts', 11, { az: 8, el: 8, dx: 1, dy: 0.4 }), lit: 'acFirst', look: {}, scene: 'accounts',
    fig: "一个当时在场，一个不在场",
  },
];

export const PLATES = {
  mnIdea: { text: "中心思想：整篇文章主要讲的是什么。", facts: () => [["主要观点", M.MAIN]] },
  mnDetails: { text: "撑起中心思想的关键细节。", facts: () => M.KEY.map((k, i) => [`detail ${i + 1}`, k]) },
  mnExtra: { text: "有趣，但没有它，中心思想也成立。", facts: () => [['detail', M.EXTRA]] },
  ftPage: { text: "一篇文章的一页：这些线条就是它的文字。", facts: () => [['features', String(M.FEATURES.length)]] },
  ftFeatures: { text: "这一页的各个特征，一次点亮一个。", facts: s => [['feature', M.FEATURES[M.feat2(s.c)][0]], ['does', M.FEATURES[M.feat2(s.c)][1]]] },
  srShapes: { text: "五种结构，各有一种形状：描述、顺序、比较与对比、因果、问题与解决。", facts: s => [['structure', M.STRUCT[M.struct3(s.c)][0]], ["信号词", M.STRUCT[M.struct3(s.c)][2]]] },
  dmChain: { text: "每块多米诺骨牌是一个步骤；每一块倒下，都会引起下一块。", facts: () => M.CHAIN.map((t, i) => [`step ${i + 1}`, t]) },
  spPoint: { text: "作者的观点。", facts: () => [['point', M.POINT]] },
  spReasons: { text: "支持观点的理由。", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  spEvidence: { text: "理由下面的事实。", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ?? "没有证据"]) },
  acEvent: { text: "发生了什么：桥开通了。", facts: () => [['event', "河滨大桥开通"]] },
  acFirst: { text: "目击者：她当时在场。", facts: () => [['account', 'firsthand'], ['writer', M.ACCOUNTS.first]] },
  acSecond: { text: "记者：事后才听说。", facts: () => [['account', 'secondhand'], ['writer', M.ACCOUNTS.second]] },
};

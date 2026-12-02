// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The argument, its facts and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [r1, r2, r3] = M.REASONS;

export const PAGES = [
  {
    kicker: "第 5 章", title: "评价论证", sub: "这个观点有充分的支持吗？",
    body: `
      <p class="lede"><b>论证</b>（argument）想让你相信一个观点是真的。在接受它之前，先检验它搭得好不好。</p>
      <p>这一章权衡一个论证，它出自一位学生写给学校董事会的信：“${M.CLAIM}” 图中把它搭成一座建筑：观点在最上面，理由托着它，证据在最下面。</p>`,
    cam: { target: [ST.build, -0.4, 0], az: 0, el: 8, dist: 53 }, lit: 'claim', look: {}, scene: 'build',
    fig: "论证，搭建而成",
  },
  {
    kicker: "5.1 · 6年级", title: "观点、理由和证据", sub: "论证的三个部分",
    body: `
      <p class="lede"><b>观点</b>（claim）是作者想让你相信的内容。<b>理由</b>（reasons）说明它为什么是真的。<b>证据</b>（evidence，包括事实、数字、例子、专家的陈述）表明每个理由都是真的。</p>
      <p>这封信给出了三个理由。“${r1.reason}”：它的证据是${r1.evidence}。“${r2.reason}”：${r2.evidence}。</p>
      <p>第三个理由“${r3.reason}”完全没有证据，而且对每个人来说也并不都成立。在图中，它下面什么都没有，所以歪向一边。分析一个论证时，要检查每个理由有没有证据；没有证据的理由，托不住观点。</p>`,
    cam: { target: [ST.build, -0.4, 0], az: -10, el: 10, dist: 48 }, lit: 'reasons', look: {}, scene: 'build',
    fig: "一个下面空空的理由",
  },
  {
    kicker: "5.2 · 8年级", title: "相关且充分的证据", sub: "它对得上吗？够不够多？",
    body: `
      <p class="lede">好的证据是<b>相关的</b>（relevant）：它说的正是它所支持的那个理由。它还是<b>充分的</b>（sufficient）：数量足够，有说服力。</p>
      <p>对于理由“${r1.reason}”，提供了三条证据。${M.OFFERED.map(o => `“${o.text}”是${o.relevant ? 'relevant' : 'irrelevant'}。`).join(' ')}</p>
      <p>一条相关的事实有帮助；来自不同类型来源的两条（一项专家发现和一次本地调查）能使论证强得多。不相关的证据，不管多真实，都没有任何作用：在图中，它掉了下去。读论证时要留意它，因为它会让论证看起来比实际更长、更有力。</p>`,
    cam: { target: [ST.relevant + 1.4, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'offered', look: {}, scene: 'relevant',
    fig: "对得上的证据，和掉下去的证据",
  },
  {
    kicker: "5.3 · 6年级", title: "事实和观点", sub: "哪些可以查证，哪些可以争论",
    body: `
      <p class="lede"><b>事实</b>（fact）可以查证，能证明是真还是假。<b>观点</b>（opinion）是人们可以有不同看法的信念或判断。</p>
      <p>${M.STATEMENTS.map(s => `“${s.text}” ${s.fact ? "是事实" : "是观点"}.`).join(' ')}</p>
      <p>观点词会泄露它：<i>best, worst, should, amazing</i>。论证两者都需要：观点通常是一个意见，而证据应该是事实。如果一个论证的“证据”又是一些意见，它就很薄弱。</p>`,
    cam: { target: [ST.factop, 0, 0], az: 0, el: 8, dist: 53 }, lit: 'facts', look: {}, scene: 'factop',
    fig: "把事实和观点分开",
  },
  {
    kicker: "5.4 · 7年级", title: "立场和偏见", sub: "作者漏掉了什么",
    body: `
      <p class="lede">每个论证都有一个<b>立场</b>（point of view）。当它不公平地只呈现一方时，就是有<b>偏见</b>（biased）：漏掉另一方，或者使用带感情色彩的词。</p>
      <p>支持晚一点上学的理由：${M.FOR.join('; ')}。反对的理由：${M.AGAINST.join('; ')}。公平的作者会权衡双方，仍然为其中一方辩护。有偏见的作者则把另一方漏掉，天平就倾斜了。</p>
      <p><b>带感情色彩的语言</b>（loaded language）是因为感情强烈而被选中的词：${M.LOADED.map(w => `用“${w.loaded}”代替“${w.plain}”`).join(', ')}。问问作者的目的是什么，漏掉了什么，用的词是否公平。</p>`,
    cam: { target: [ST.bias, 0.6, 0], az: 0, el: 6, dist: 48 }, lit: 'kept', look: {}, scene: 'bias',
    fig: "一架倾斜的天平",
  },
  {
    kicker: "5.5 · 8年级", title: "谬误", sub: "只是看起来像支持的推理",
    body: `
      <p class="lede"><b>谬误</b>（fallacy）是推理中的错误。它可能听起来很有说服力，却不能证明观点。</p>
      <table class="data"><tr><th>谬误</th><th>例子</th><th>错在哪里</th></tr>${M.FALLACIES.map(f => `<tr><td>${f.name}</td><td>“${f.example}”</td><td>${f.flaw}</td></tr>`).join('')}</table>
      <p>每一种看起来都像观点下面的一根柱子，但没有一根能承重。发现一种谬误时，说出它的名字，并解释错在哪里。</p>`,
    cam: { target: [ST.fallacy, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'tested', look: {}, scene: 'fallacy',
    fig: "五根撑不住的柱子",
  },
];

export const PLATES = {
  evidence: { text: "证据：每个理由下面的事实。", facts: () => M.REASONS.filter(r => r.evidence).map(r => [r.reason, r.evidence]) },
  reasons: { text: "理由：观点为什么是真的。其中一个下面没有证据。", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ? 'supported' : "没有证据"]) },
  claim: { text: "观点：这封信想让董事会相信的内容。", facts: () => [['claim', M.CLAIM]] },
  reason: { text: "一个等待支持的理由。", facts: () => [['reason', M.REASONS[0].reason]] },
  offered: { text: "为这个理由提供的证据，一次一条。", facts: s => { const o = M.OFFERED[M.offerAt(M.U(s, 'relevant'))]; return [["这一条", o.relevant ? 'relevant' : 'irrelevant']]; } },
  facts: { text: "事实：可以查证的陈述。", facts: () => [['facts', `${M.STATEMENTS.filter(s => s.fact).length}`]] },
  opinions: { text: "观点：人们可以不同意的判断。", facts: () => [['opinions', `${M.STATEMENTS.filter(s => !s.fact).length}`]] },
  statements: { text: "关于上学时间的几封信里的陈述。", facts: s => { const d = M.STATEMENTS[M.sortAt(M.U(s, 'factop'))]; return [["这一条", d.fact ? 'fact' : 'opinion']]; } },
  stand: { text: "天平的支点。", facts: () => [] },
  beam: { text: "横梁：双方都权衡时保持水平。", facts: s => [['tipped', M.omitU(M.U(s, 'bias')) > 0.5 ? 'yes' : 'no']] },
  kept: { text: "作者保留的一方。", facts: () => M.FOR.map((t, i) => [`point ${i + 1}`, t]) },
  omitted: { text: "有偏见的作者漏掉的一方。", facts: () => M.AGAINST.map((t, i) => [`point ${i + 1}`, t]) },
  fclaim: { text: "观点，靠在看起来像支持的东西上。", facts: () => [] },
  fallacies: { text: "五种常见的谬误。", facts: () => M.FALLACIES.map(f => [f.name, f.flaw]) },
  tested: { text: "正在被检验的谬误：它撑不住了。", facts: s => { const f = M.FALLACIES[M.fallAt(M.U(s, 'fallacy'))]; return [['fallacy', f.name], ['flaw', f.flaw]]; } },
};

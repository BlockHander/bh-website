// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const of = k => M.WORDS1.filter(([, x]) => x === k).map(([w]) => w).join(', ');

export const PAGES = [
  {
    kicker: "第 7 章", title: "语法和单词", sub: "词怎样一起发挥作用",
    body: `
      <p class="lede">词就像积木。我们把它们拼在一起，做成句子。</p>
      <p>在 <b>${M.SENT0.map(w => w[0]).join(' ').replace(' .', '.')}</b> 里，frog 这个词说的是谁。jumps 这个词说的是青蛙做什么。</p>
      <p>这一章讲词有哪几类，以及怎样造好句子。</p>`,
    cam: cam('open', 18, { dy: 0.3, el: 8 }), lit: 'verb0', look: {}, scene: 'open',
    fig: "用积木搭成的句子",
  },
  {
    kicker: "7.1 · 幼儿园和 1年级", title: "名词和动词", sub: "表示名称的词和表示动作的词",
    body: `
      <p class="lede"><b>名词</b>是人、地方或事物的名称：${of('noun')}。</p>
      <p><b>动词</b>表示动作，是你做的事：${of('verb')}。</p>
      <p>看看每个词落进它的托盘。</p>`,
    cam: cam('sort', 24, { dy: 0.2 }), lit: 'verbs1', look: {}, scene: 'sort',
    fig: "给名词和动词分类",
  },
  {
    kicker: "7.2 · 幼儿园和 1年级", title: "不止一门", sub: "加 -s 或 -es",
    body: `
      <p class="lede">要表示不止一个，我们通常加 <b>-s</b>：${M.PL2.filter(([, e]) => e === 's').map(([w]) => `${w}, ${w}s`).join('; ')}。</p>
      <p>当词以 s、x、ch 或 sh 结尾时，加 <b>-es</b>：${M.PL2.filter(([, e]) => e === 'es').map(([w]) => `${w}, ${w}es`).join('; ')}。</p>
      <p>读一读 boxes。你能在结尾听到多出来的那一部分。</p>`,
    cam: cam('plural', 22, { dy: 0.1 }), lit: 'end22', look: {}, scene: 'plural',
    fig: "一个和不止一个",
  },
  {
    kicker: "7.3 · 幼儿园和 1年级", title: "大写字母和句末标点", sub: "改正一个句子",
    body: `
      <p class="lede">这些地方要用<b>大写字母</b>：</p>
      <ul class="rules">
        <li>句子的第一个词</li>
        <li>人的名字，比如 Sam</li>
        <li>星期几，比如 Monday</li>
        <li>单词 I</li>
      </ul>
      <p>陈述句要用<b>句号</b>结尾：<b>${M.FIXED3.join(' ')}${M.END3}</b></p>`,
    cam: cam('caps', 24, { dy: 0.2 }), lit: 'end3', look: {}, scene: 'caps',
    fig: "改正大写字母和句末标点",
  },
  {
    kicker: "7.4 · 1年级和 2年级", title: "完整的句子", sub: "一个主语部分和一个谓语部分",
    body: `
      <p class="lede">一个完整的句子有两个部分。</p>
      <p><b>主语部分</b>说是谁或是什么。<b>谓语部分</b>说他们做什么。</p>
      <ul class="rules">${M.SENT4.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ul>
      <p>单独一个“${M.SENT4[0][0]}”不是句子。这只鸟做了什么？</p>`,
    cam: cam('sentences', 24, { dy: 0.2 }), lit: 'telling40', look: {}, scene: 'sentences',
    fig: "造句子",
  },
  {
    kicker: "7.5 · 1年级和 2年级", title: "词的构成部分", sub: "用旧词造新词",
    body: `
      <p class="lede"><b>前缀</b>放在词的开头。它会改变词的意思。</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => M.PREFIX5.includes(p)).map(([p, w, m]) => `<li><b>${p}</b> + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>
      <p>两个小词也可以合成一个新词，叫<b>合成词</b>：</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => !M.PREFIX5.includes(p)).map(([p, w, m]) => `<li>${p} + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>`,
    cam: cam('wordparts', 26, { dx: 1.2, dy: 0.2 }), lit: 'part50', look: {}, scene: 'wordparts',
    fig: "前缀和合成词",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  the0: { text: "“The”放在名词前面。", facts: () => [['kind', "一个小词"]] },
  noun0: { text: "“frog”是名词：句子讲的是谁。", facts: () => [['kind', 'noun']] },
  verb0: { text: "“jumps”是动词：青蛙做什么。", facts: () => [['kind', 'verb']] },
  end0: { text: "句号结束句子。", facts: () => [['mark', '.']] },
  nouns1: { text: "名词是人、地方或事物的名称。", facts: () => [['nouns', of('noun')]] },
  verbs1: { text: "动词表示动作。", facts: () => [['verbs', of('verb')]] },
  words1: { text: "要分类的词。", facts: s => [['sorted', `${M.sort1(s.c)} of ${M.WORDS1.length}`]] },
  ...each(M.PL2, ([w, e], r) => [[`word2${r}`, { text: `1 个 ${w}。`, facts: () => [['one', w], ['more', `${w}${e}`]] }], [`end2${r}`, { text: `多于 1 个时，加 -${e}。`, facts: () => [['ending', `-${e}`]] }]]),
  sent3: { text: "改好的句子。", facts: () => M.CAPS3.map(j => [M.FIXED3[j].replace(',', ''), M.WHY3[j]]) },
  end3: { text: "句号结束陈述句。", facts: () => [["句末标点", M.END3]] },
  ...each(M.SENT4, ([a, b], r) => [[`naming4${r}`, { text: `${a}：主语部分。`, facts: () => [['tells', "是谁或是什么"]] }], [`telling4${r}`, { text: `${b.replace('.', '')}：谓语部分。`, facts: () => [['tells', "他们做什么"]] }]]),
  ...each(M.PARTS5, ([p, w, m], r) => [[`base5${r}`, { text: `单词 ${w}。`, facts: () => [['word', w]] }], [`part5${r}`, { text: `${p}${w}: ${m}.`, facts: () => [["新词", `${p}${w}`]] }]]),
};

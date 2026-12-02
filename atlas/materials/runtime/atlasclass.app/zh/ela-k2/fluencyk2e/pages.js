// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = w => `“${w}”`;

export const PAGES = [
  {
    kicker: "第 3 章", title: "常见词和流利阅读", sub: "牢牢记住的词，以及流畅地读",
    body: `
      <p class="lede">有些词会一遍又一遍地出现。</p>
      <p>${M.CARDS0.slice(0, 4).map(q).join(', ')} 和 ${q(M.CARDS0[4])} 几乎每本书里都有。</p>
      <p>把它们牢牢记住。这样你一眼就能读出来，不用一个个拼读。</p>`,
    cam: cam('open', 23, { dy: 0.2, el: 8 }), lit: 'top0', look: {}, scene: 'open',
    fig: "词卡",
  },
  {
    kicker: "3.1 · 幼儿园", title: "认读词", sub: "快速认出它们",
    body: `
      <p class="lede">${q(M.TARGET1)} 是我们见得最多的词。</p>
      <p>看看这个句子：<b>${M.WORDS1.join(' ')}</b></p>
      <p>${q(M.TARGET1)} 在这句话里出现了 ${M.COUNT1} 次。第一个是大写 T 开头。它还是同一个词。</p>`,
    cam: cam('sight', 23, { dy: -0.3 }), lit: 'found1', look: {}, scene: 'sight',
    fig: `找出 ${q(M.TARGET1)}`,
  },
  {
    kicker: "3.2 · 1年级和 2年级", title: "难词", sub: "把其中一部分牢牢记住",
    body: `
      <p class="lede">大多数词，字母读什么，词就读什么。有几个词有一个难的部分。</p>
      <ul class="rules">${M.HEART2.map(h => `<li>在 <b>${h.w}</b> 里，${h.pieces[h.odd]} 读 /${h.says}/。</li>`).join('')}</ul>
      <p>把词的其余部分拼读出来。把红色的那一部分牢牢记住。</p>`,
    cam: cam('tricky', 21, { dy: 0 }), lit: 'heart20', look: {}, scene: 'tricky',
    fig: "难的部分",
  },
  {
    kicker: "3.3 · 1年级和 2年级", title: "流畅地读", sub: "成组的词",
    body: `
      <p class="lede">读得好，听起来就像说话。</p>
      <p>不要每读一个词就停一下。把在一起的词当作一组来读。</p>
      <p>${M.PHR3.map(p => p.join(' ')).join(' / ')}</p>
      <p>这是 ${M.PHR3.length} 组，不是停 ${M.PHR3.flat().length} 次。</p>`,
    cam: cam('phrases', 33, { dy: 0.2 }), lit: 'phrase3', look: {}, scene: 'phrases',
    fig: "成组的词",
  },
  {
    kicker: "3.4 · 1年级和 2年级", title: "有感情地读", sub: "句末标点告诉你的声音怎么读",
    body: `
      <p class="lede">看看句子末尾的标点。它告诉你的声音该怎么做。</p>
      <ul class="rules">
        <li><b>句号</b>（.）：声音往下降，然后停住。</li>
        <li><b>问号</b>（?）：声音往上扬。</li>
        <li><b>感叹号</b>（!）：读得有力。</li>
      </ul>`,
    cam: cam('expression', 22, { dy: 0.4 }), lit: 'voice41', look: {}, scene: 'expression',
    fig: "3 种句末标点",
  },
  {
    kicker: "3.5 · 1年级和 2年级", title: "检查并改正", sub: "说得通吗？",
    body: `
      <p class="lede">会读的人会检查。说得通吗？</p>
      <p>这里有个人读成了“${M.SENT5.slice(0, M.AT5).join(' ')} ${M.MISS5}。”这说不通。</p>
      <p>于是他停下来，再看一看那个词，然后重读：<b>${M.SENT5.join(' ')}</b></p>`,
    cam: cam('fix', 22, { dy: 0.5 }), lit: 'fix5', look: {}, scene: 'fix',
    fig: "重读来改正一个词",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  cards0: { text: "要牢牢记住的词。", facts: () => [['cards', `${M.CARDS0.length}`]] },
  top0: { text: "现在正在读的词。", facts: s => [['word', M.CARDS0[Math.max(M.card0(s.c), 1) - 1]]] },
  sent1: { text: "一个里面有认读词的句子。", facts: () => [['words', `${M.WORDS1.length}`]] },
  scan1: { text: "我们现在正在读的词。", facts: s => [['word', M.WORDS1[Math.max(M.scan1(s.c), 1) - 1]]] },
  found1: { text: `我们找到的每一个 ${q(M.TARGET1)}。`, facts: s => [['found', `${M.found1(s.c)} of ${M.COUNT1}`]] },
  ...each(M.HEART2, (h, r) => [[`heart2${r}`, { text: `${h.w}：${h.pieces[h.odd]} 是难的部分。`, facts: () => [['sounds', `${h.pieces.length}`], ["难的部分", `${h.pieces[h.odd]} 读 /${h.says}/`]] }]]),
  words3: { text: "句子里的词。", facts: () => [['words', `${M.PHR3.flat().length}`]] },
  phrase3: { text: "一起读的一组词。", facts: s => [['group', `${Math.max(M.p3(s.c), 1)} of ${M.PHR3.length}`], ['words', M.PHR3[Math.max(M.p3(s.c), 1) - 1].join(' ')]] },
  ...each(M.SENT4, (t, r) => [[`sent4${r}`, { text: `${t.words.join(' ')}${t.end}`, facts: () => [["句末标点", t.end]] }],
    [`voice4${r}`, { text: `声音${t.voice}。`, facts: () => [["句末标点", t.end]] }]]),
  sent5: { text: "要读的句子。", facts: () => [['words', `${M.SENT5.length}`]] },
  fix5: { text: `${q(M.MISS5)} 说不通。${q(M.RIGHT5)} 说得通。`, facts: () => [['misread', M.MISS5], ['fixed', M.RIGHT5]] },
  read5: { text: "读到哪里了。", facts: s => [['word', `${Math.max(M.read5(s.c), 1)} of ${M.SENT5.length}`]] },
};

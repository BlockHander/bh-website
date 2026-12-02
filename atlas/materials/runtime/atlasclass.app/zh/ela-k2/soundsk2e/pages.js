// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');
const snd = xs => xs.map(s => `/${s}/`).join(' ');

export const PAGES = [
  {
    kicker: "第1章", title: "字母和读音", sub: "字母表、印刷文字和单词里的音",
    body: `
      <p class="lede">字母表里有 ${M.ABC.length} 个字母。</p>
      <p>每个字母都有一个<b>名字</b>,还代表一个<b>读音</b>。把读音拼在一起,就成了单词。</p>
      <p>跟着红色字母牌,把字母念一遍:a, b, c,一直念到 z。</p>`,
    cam: cam('open', 31, { el: 8 }), lit: 'said', look: {}, scene: 'open',
    fig: "字母表",
  },
  {
    kicker: "1.1 · 幼儿园", title: "怎样读一页书", sub: "从左到右,从上到下",
    body: `
      <p class="lede">我们<b>从左往右</b>读。</p>
      <p>读到一行的末尾,就往<b>下</b>到下一行,再从左边开始。</p>
      <p>两个词之间有一个<b>空格</b>。这一页有 ${M.LINES1.length} 行,${M.WORDS1} 个词。</p>
      <p>红线指出我们读到哪个词了。</p>`,
    cam: cam('print', 27, { dy: 0.3 }), lit: 'finger1', look: {}, scene: 'print',
    fig: "读一页书",
  },
  {
    kicker: "1.2 · 幼儿园", title: "大写字母和小写字母", sub: "大写字母和小写字母",
    body: `
      <p class="lede">每个字母有两种写法:<b>大写</b>字母和<b>小写</b>字母。</p>
      <p>${list(M.PAIRS2.map(([C, s]) => `${C} and ${s}`))} 是一对一对的。每一对的名字相同,读音也相同。</p>
      <p>看每个小写字母怎样移到它的大写字母下面。</p>`,
    cam: cam('cases', 20, { dy: -0.3 }), lit: 'match2', look: {}, scene: 'cases',
    fig: "给大写字母和小写字母配对",
  },
  {
    kicker: "1.3 · 幼儿园", title: "押韵的词", sub: "结尾的音相同",
    body: `
      <p class="lede">结尾的音相同,词就<b>押韵</b>。</p>
      <p>蓝色字母牌写着 -at,它们不动,只有第一个字母在变。</p>
      <p>${list(M.RHYMES3)}:它们都押韵。</p>`,
    cam: cam('rhyme', 23, { dy: 0.1 }), lit: 'onset3', look: {}, scene: 'rhyme',
    fig: "以 -at 结尾的词",
  },
  {
    kicker: "1.4 · 幼儿园", title: "拍手数音节", sub: 'syllables',
    body: `
      <p class="lede">有的词只有一个部分,有的词有好几个部分。这些部分叫<b>音节</b>。</p>
      <p>每个部分拍一下手。</p>
      <ul class="rules">${M.WORDS4.map(p => `<li><b>${p.join('·')}</b>: ${p.length} ${p.length === 1 ? 'clap' : 'claps'}</li>`).join('')}</ul>`,
    cam: cam('syllables', 21, { dy: 0 }), lit: 'butterfly4', look: {}, scene: 'syllables',
    fig: "拍手数音节",
  },
  {
    kicker: "1.5 · 幼儿园和1年级", title: "单词里的音", sub: "每个音放一个音块",
    body: `
      <p class="lede">慢慢地说一个词,听一听每个音。</p>
      <p>听到一个音,就往格子里推一个音块。</p>
      <p><b>${M.WORDS5[0].w}</b> 有 ${M.WORDS5[0].sounds.length} 个音:${snd(M.WORDS5[0].sounds)}。</p>
      <p><b>${M.WORDS5[1].w}</b> 有 ${M.WORDS5[1].sounds.length} 个音:${snd(M.WORDS5[1].sounds)}。</p>`,
    cam: cam('sounds', 21, { dy: 0.2 }), lit: 'chips50', look: {}, scene: 'sounds',
    fig: "读音格",
  },
];

// breakdowns, one per assembly in world.js
const parts4 = Object.fromEntries(M.WORDS4.map((p, i) => [['dog4', 'rabbit4', 'picnic4', 'butterfly4'][i], { text: `${p.join('·')}: ${p.length} ${p.length === 1 ? 'part' : 'parts'}.`, facts: () => [['claps', `${p.length}`]] }]));
export const PLATES = {
  abc: { text: "字母表里的 26 个字母,按顺序排列。", facts: () => [['letters', `${M.ABC.length}`], ['first', 'a'], ['last', 'z']] },
  said: { text: "我们现在念到的字母。", facts: s => [['letter', M.ABC[Math.max(M.said0(s.c), 1) - 1]], ['number', `${Math.max(M.said0(s.c), 1)} of ${M.ABC.length}`]] },
  page1: { text: "一页书,有三行字。", facts: () => [['lines', `${M.LINES1.length}`], ['words', `${M.WORDS1}`]] },
  finger1: { text: "我们现在正在读的词。", facts: s => { const [l, k] = M.where1(Math.max(M.read1(s.c), 1)); return [['line', `${l + 1}`], ['word', M.LINES1[l][k]]]; } },
  caps2: { text: "大写字母,在最上面一排。", facts: () => [['capitals', M.PAIRS2.map(p => p[0]).join(' ')]] },
  small2: { text: "小写字母,正往上移到它们的大写字母那里。", facts: () => [['small', M.PAIRS2.map(p => p[1]).join(' ')]] },
  match2: { text: "一个大写字母和它的小写字母。", facts: s => { const n = Math.max(M.matched2(s.c), 1); return [['pair', M.PAIRS2[n - 1].join(' and ')]]; } },
  rime3: { text: "结尾 -at 不变。", facts: () => [['ending', '-at']] },
  onset3: { text: "第一个字母让词变了样。", facts: s => [['word', M.RHYMES3[Math.max(M.on3(s.c), 1) - 1]]] },
  list3: { text: "这些词都押韵。", facts: () => [['words', `${M.RHYMES3.length}`]] },
  ...parts4,
  word50: { text: `${M.WORDS5[0].w}:每个音对应一个字母。`, facts: () => [['letters', `${M.WORDS5[0].w.length}`], ['sounds', `${M.WORDS5[0].sounds.length}`]] },
  chips50: { text: "每个音一个音片。", facts: () => [['sounds', snd(M.WORDS5[0].sounds)]] },
  word51: { text: `${M.WORDS5[1].w}:每个音对应一个字母。`, facts: () => [['letters', `${M.WORDS5[1].w.length}`], ['sounds', `${M.WORDS5[1].sounds.length}`]] },
  chips51: { text: "每个音一个音片。", facts: () => [['sounds', snd(M.WORDS5[1].sounds)]] },
};

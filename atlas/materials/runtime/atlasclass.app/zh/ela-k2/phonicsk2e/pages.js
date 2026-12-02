// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');

export const PAGES = [
  {
    kicker: "第 2 章", title: "拼读", sub: "把词拼读出来",
    body: `
      <p class="lede">要读一个新词，就说出每个字母的音。</p>
      <p>然后把这些音推到一起。这叫<b>拼合</b>。</p>
      <p>${M.BLEND0.join(', ')}。越说越快：<b>${M.BLEND0.join('')}</b>！</p>`,
    cam: cam('open', 20, { dy: 0.3, el: 8 }), lit: 'word0', look: {}, scene: 'open',
    fig: "拼合 c、a、t",
  },
  {
    kicker: "2.1 · 幼儿园", title: "短元音", sub: "a, e, i, o, u",
    body: `
      <p class="lede">${list(M.VOWELS)} 是<b>元音</b>。其他字母是辅音。</p>
      <p>这里第一个字母是 ${M.FRAME1[0]}，最后一个是 ${M.FRAME1[1]}。只有中间的元音在变。</p>
      <p>每换一个新元音，就得到一个新词：${list(M.WORDS1)}。</p>`,
    cam: cam('vowels', 22, { dy: 0.4 }), lit: 'slot1', look: {}, scene: 'vowels',
    fig: "1 个框架，5 个元音",
  },
  {
    kicker: "2.2 · 1年级", title: "两个字母，一个音", sub: "sh, ch, ck",
    body: `
      <p class="lede">有时两个字母合起来发<b>一个音</b>。</p>
      <p>ship 里的 <b>sh</b>、chin 里的 <b>ch</b> 和 duck 里的 <b>ck</b>，各发 1 个音。</p>
      <p>所以 ${M.DIG2[0].w} 有 ${M.DIG2[0].w.length} 个字母，却只有 ${M.DIG2[0].pieces.length} 个音。数音片，不要数字母。</p>`,
    cam: cam('digraphs', 22, { dy: 0.1 }), lit: 'dig20', look: {}, scene: 'digraphs',
    fig: "两个字母放在一个格子里",
  },
  {
    kicker: "2.3 · 1年级", title: "不发音的 e", sub: "cap 和 cape",
    body: `
      <p class="lede">在 ${M.PAIRS3[0][0]} 的末尾加上 <b>e</b>，它就读作 <b>${M.PAIRS3[0][1]}</b>。</p>
      <p>你听不到这个 e。但它让前面的元音读出自己的<b>字母名</b>。这就是<b>长元音</b>。</p>
      <ul class="rules">${M.PAIRS3.map(([a, b]) => `<li>${a} → <b>${b}</b></li>`).join('')}</ul>`,
    cam: cam('silente', 22, { dy: 0.1 }), lit: 'e30', look: {}, scene: 'silente',
    fig: "末尾的一个 e",
  },
  {
    kicker: "2.4 · 1年级和 2年级", title: "元音组合", sub: "两个元音，一个长音",
    body: `
      <p class="lede">两个元音可以像一个<b>小组</b>一样一起工作。</p>
      <p>它们合起来发一个长元音。</p>
      <ul class="rules">${M.TEAMS4.map(t => `<li>${t.w} 里的 <b>${t.team}</b> 读长音 ${t.says}</li>`).join('')}</ul>`,
    cam: cam('teams', 20, { dy: 0 }), lit: 'team40', look: {}, scene: 'teams',
    fig: "元音组合",
  },
  {
    kicker: "2.5 · 1年级和 2年级", title: "把长单词分成几部分", sub: "每一部分有一个元音音",
    body: `
      <p class="lede">长单词分成几部分来读会更容易。</p>
      <p>每一部分都有一个<b>元音</b>。当中间有两个辅音时，就在它们之间把词分开。</p>
      <p>${list(M.WORDS5.map(p => `${p.join('·')}`))}。先读每一部分，再把它们合起来。</p>`,
    cam: cam('parts', 22, { dy: 0 }), lit: 'long51', look: {}, scene: 'parts',
    fig: "拆分长单词",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  sounds0: { text: "把每个音单独说出来。", facts: s => [['said', `${M.said0(s.c)} of ${M.BLEND0.length}`]] },
  word0: { text: "这些音，拼合成一个词。", facts: () => [['word', M.BLEND0.join('')], ['sounds', `${M.BLEND0.length}`]] },
  frame1: { text: "这两个字母保持不变。", facts: () => [['first', M.FRAME1[0]], ['last', M.FRAME1[1]]] },
  slot1: { text: "中间的短元音。", facts: s => [['word', M.WORDS1[Math.max(M.v1(s.c), 1) - 1]]] },
  vowels1: { text: "5 个元音。", facts: () => [['vowels', M.VOWELS.join(' ')]] },
  words1: { text: "1 个框架，5 个词。", facts: () => [['words', `${M.WORDS1.length}`]] },
  ...each(M.DIG2, ({ w, pieces }, r) => [[`dig2${r}`, { text: `${w}：两个字母发一个音。`, facts: () => [['letters', `${w.length}`], ['sounds', `${pieces.length}`]] }],
    [`chips2${r}`, { text: "每个音一个音片。", facts: () => [['chips', `${pieces.length}`]] }]]),
  ...each(M.PAIRS3, ([a, b], r) => [[`word3${r}`, { text: `${a} 里是短元音。${b} 里是长元音。`, facts: () => [['short', a], ['long', b]] }],
    [`e3${r}`, { text: "这个 e 不发音。它让元音读出自己的字母名。", facts: () => [['vowel', a[1]], ['says', `它的字母名，${a[1]}`]] }]]),
  ...each(M.TEAMS4, (t, r) => [[`team4${r}`, { text: `${t.team} 是一个元音组合。`, facts: () => [['word', t.w], ['sound', `long ${t.says}`]] }]]),
  ...each(M.WORDS5, (p, r) => [[`long5${r}`, { text: `${p.join('·')}：每一部分里有一个元音。`, facts: () => [['parts', `${p.length}`], ['vowels', `${M.vowelsIn(p.join(''))}`]] }]]),
};

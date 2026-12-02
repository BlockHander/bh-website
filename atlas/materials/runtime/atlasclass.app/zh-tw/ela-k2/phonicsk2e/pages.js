// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');

export const PAGES = [
  {
    kicker: "第2章", title: "拼讀", sub: "把字拼音唸出來",
    body: `
      <p class="lede">要讀一個新字,就唸出每個字母的音。</p>
      <p>然後把這些音推在一起。這叫做<b>拼合</b>。</p>
      <p>${M.BLEND0.join(', ')}。唸得越來越快:<b>${M.BLEND0.join('')}</b>!</p>`,
    cam: cam('open', 20, { dy: 0.3, el: 8 }), lit: 'word0', look: {}, scene: 'open',
    fig: "拼合 c、a、t",
  },
  {
    kicker: "2.1 · 幼兒園", title: "短母音", sub: "a, e, i, o, u",
    body: `
      <p class="lede">${list(M.VOWELS)} 是<b>母音</b>。其他的字母是子音。</p>
      <p>這裡第一個字母是 ${M.FRAME1[0]},最後一個是 ${M.FRAME1[1]}。只有中間的母音會變。</p>
      <p>每換一個母音,就變成一個新的字:${list(M.WORDS1)}。</p>`,
    cam: cam('vowels', 22, { dy: 0.4 }), lit: 'slot1', look: {}, scene: 'vowels',
    fig: "一個框架,五個母音",
  },
  {
    kicker: "2.2 · 1 年級", title: "兩個字母,一個音", sub: "sh, ch, ck",
    body: `
      <p class="lede">有時候,兩個字母只發<b>一個音</b>。</p>
      <p><b>sh</b> 在 ship 裡、<b>ch</b> 在 chin 裡、<b>ck</b> 在 duck 裡,各發一個音。</p>
      <p>所以 ${M.DIG2[0].w} 有 ${M.DIG2[0].w.length} 個字母,卻只有 ${M.DIG2[0].pieces.length} 個音。要數籌碼,不要數字母。</p>`,
    cam: cam('digraphs', 22, { dy: 0.1 }), lit: 'dig20', look: {}, scene: 'digraphs',
    fig: "一個格子裡有兩個字母",
  },
  {
    kicker: "2.3 · 1 年級", title: "不發音的 e", sub: "cap 和 cape",
    body: `
      <p class="lede">在 ${M.PAIRS3[0][0]} 的結尾加一個 <b>e</b>,它就唸成 <b>${M.PAIRS3[0][1]}</b>。</p>
      <p>你聽不到這個 e。但它讓前面的母音唸出它自己的<b>名字</b>。這就是<b>長母音</b>。</p>
      <ul class="rules">${M.PAIRS3.map(([a, b]) => `<li>${a} → <b>${b}</b></li>`).join('')}</ul>`,
    cam: cam('silente', 22, { dy: 0.1 }), lit: 'e30', look: {}, scene: 'silente',
    fig: "結尾的一個 e",
  },
  {
    kicker: "2.4 · 1、2 年級", title: "母音組合", sub: "兩個母音,一個長音",
    body: `
      <p class="lede">兩個母音可以合作成一個<b>組合</b>。</p>
      <p>它們一起發出一個長母音。</p>
      <ul class="rules">${M.TEAMS4.map(t => `<li><b>${t.team}</b> 在 ${t.w} 裡唸長音 ${t.says}</li>`).join('')}</ul>`,
    cam: cam('teams', 20, { dy: 0 }), lit: 'team40', look: {}, scene: 'teams',
    fig: "母音組合",
  },
  {
    kicker: "2.5 · 1、2 年級", title: "把長字分成幾個部分", sub: "每個部分有一個母音音",
    body: `
      <p class="lede">長的字分成幾個部分會比較容易。</p>
      <p>每個部分都有一個<b>母音</b>。當中間有兩個子音時,就在它們之間把字切開。</p>
      <p>${list(M.WORDS5.map(p => `${p.join('·')}`))}。先讀每個部分,再把它們放在一起。</p>`,
    cam: cam('parts', 22, { dy: 0 }), lit: 'long51', look: {}, scene: 'parts',
    fig: "切開長字",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  sounds0: { text: "把每個音單獨唸出來。", facts: s => [['said', `${M.said0(s.c)} of ${M.BLEND0.length}`]] },
  word0: { text: "這些音,拼合成一個字。", facts: () => [['word', M.BLEND0.join('')], ['sounds', `${M.BLEND0.length}`]] },
  frame1: { text: "這兩個字母保持不變。", facts: () => [['first', M.FRAME1[0]], ['last', M.FRAME1[1]]] },
  slot1: { text: "中間的短母音。", facts: s => [['word', M.WORDS1[Math.max(M.v1(s.c), 1) - 1]]] },
  vowels1: { text: "五個母音。", facts: () => [['vowels', M.VOWELS.join(' ')]] },
  words1: { text: "一個框架,五個字。", facts: () => [['words', `${M.WORDS1.length}`]] },
  ...each(M.DIG2, ({ w, pieces }, r) => [[`dig2${r}`, { text: `${w}:兩個字母發一個音。`, facts: () => [['letters', `${w.length}`], ['sounds', `${pieces.length}`]] }],
    [`chips2${r}`, { text: "每個音一個籌碼。", facts: () => [['chips', `${pieces.length}`]] }]]),
  ...each(M.PAIRS3, ([a, b], r) => [[`word3${r}`, { text: `${a} 有短母音。${b} 有長母音。`, facts: () => [['short', a], ['long', b]] }],
    [`e3${r}`, { text: "這個 e 不發音。它讓母音唸出它的名字。", facts: () => [['vowel', a[1]], ['says', `它的名字 ${a[1]}`]] }]]),
  ...each(M.TEAMS4, (t, r) => [[`team4${r}`, { text: `${t.team} 是一個母音組合。`, facts: () => [['word', t.w], ['sound', `long ${t.says}`]] }]]),
  ...each(M.WORDS5, (p, r) => [[`long5${r}`, { text: `${p.join('·')}:每個部分都有一個母音。`, facts: () => [['parts', `${p.length}`], ['vowels', `${M.vowelsIn(p.join(''))}`]] }]]),
};

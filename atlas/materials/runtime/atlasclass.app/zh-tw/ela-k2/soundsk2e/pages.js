// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');
const snd = xs => xs.map(s => `/${s}/`).join(' ');

export const PAGES = [
  {
    kicker: "第 1 章", title: "字母與發音", sub: "字母表、印刷字,和字裡的發音",
    body: `
      <p class="lede">字母表裡有 ${M.ABC.length} 個字母。</p>
      <p>每個字母都有一個<b>名字</b>,也代表一個<b>發音</b>。我們把這些音合在一起,就變成字。</p>
      <p>跟著紅色方塊唸字母:a, b, c,一直唸到 z。</p>`,
    cam: cam('open', 31, { el: 8 }), lit: 'said', look: {}, scene: 'open',
    fig: "字母表",
  },
  {
    kicker: "1.1 · 幼兒園", title: "我們怎麼讀一頁", sub: "由左到右,由上到下",
    body: `
      <p class="lede">我們<b>由左到右</b>閱讀。</p>
      <p>讀到一行的結尾,就<b>往下</b>到下一行,再從左邊開始。</p>
      <p>兩個字中間有一個<b>空格</b>。這一頁有 ${M.LINES1.length} 行、${M.WORDS1} 個字。</p>
      <p>紅線標出我們讀到哪一個字。</p>`,
    cam: cam('print', 27, { dy: 0.3 }), lit: 'finger1', look: {}, scene: 'print',
    fig: "讀一頁",
  },
  {
    kicker: "1.2 · 幼兒園", title: "大寫和小寫字母", sub: "大寫字母和小寫字母",
    body: `
      <p class="lede">每個字母都有兩種樣子:<b>大寫</b>字母和<b>小寫</b>字母。</p>
      <p>${list(M.PAIRS2.map(([C, s]) => `${C} and ${s}`))} 是一對一對的。每一對的名字相同,發音也相同。</p>
      <p>看每個小寫字母滑到它的大寫字母下面。</p>`,
    cam: cam('cases', 20, { dy: -0.3 }), lit: 'match2', look: {}, scene: 'cases',
    fig: "配對大寫和小寫字母",
  },
  {
    kicker: "1.3 · 幼兒園", title: "押韻的字", sub: "相同的結尾音",
    body: `
      <p class="lede">字的結尾音相同,就是<b>押韻</b>。</p>
      <p>藍色方塊是 -at。它們不動,只有第一個字母會變。</p>
      <p>${list(M.RHYMES3)}:它們都押韻。</p>`,
    cam: cam('rhyme', 23, { dy: 0.1 }), lit: 'onset3', look: {}, scene: 'rhyme',
    fig: "以 -at 結尾的字",
  },
  {
    kicker: "1.4 · 幼兒園", title: "拍手數一數", sub: 'syllables',
    body: `
      <p class="lede">有些字只有一個部分,有些字有好幾個部分。這些部分叫做<b>音節</b>。</p>
      <p>每一個部分,拍手一下。</p>
      <ul class="rules">${M.WORDS4.map(p => `<li><b>${p.join('·')}</b>: ${p.length} ${p.length === 1 ? 'clap' : 'claps'}</li>`).join('')}</ul>`,
    cam: cam('syllables', 21, { dy: 0 }), lit: 'butterfly4', look: {}, scene: 'syllables',
    fig: "拍手數音節",
  },
  {
    kicker: "1.5 · 幼兒園和 1 年級", title: "字裡的音", sub: "每個音一顆籌碼",
    body: `
      <p class="lede">把一個字慢慢唸出來,聽聽每一個音。</p>
      <p>每聽到一個音,就把一顆籌碼推進一個格子。</p>
      <p><b>${M.WORDS5[0].w}</b> 有 ${M.WORDS5[0].sounds.length} 個音:${snd(M.WORDS5[0].sounds)}。</p>
      <p><b>${M.WORDS5[1].w}</b> 有 ${M.WORDS5[1].sounds.length} 個音:${snd(M.WORDS5[1].sounds)}。</p>`,
    cam: cam('sounds', 21, { dy: 0.2 }), lit: 'chips50', look: {}, scene: 'sounds',
    fig: "發音格",
  },
];

// breakdowns, one per assembly in world.js
const parts4 = Object.fromEntries(M.WORDS4.map((p, i) => [['dog4', 'rabbit4', 'picnic4', 'butterfly4'][i], { text: `${p.join('·')}: ${p.length} ${p.length === 1 ? 'part' : 'parts'}.`, facts: () => [['claps', `${p.length}`]] }]));
export const PLATES = {
  abc: { text: "26 個字母,依照順序排列。", facts: () => [['letters', `${M.ABC.length}`], ['first', 'a'], ['last', 'z']] },
  said: { text: "我們現在正在唸的字母。", facts: s => [['letter', M.ABC[Math.max(M.said0(s.c), 1) - 1]], ['number', `${Math.max(M.said0(s.c), 1)} of ${M.ABC.length}`]] },
  page1: { text: "一頁有三行字。", facts: () => [['lines', `${M.LINES1.length}`], ['words', `${M.WORDS1}`]] },
  finger1: { text: "我們現在讀的字。", facts: s => { const [l, k] = M.where1(Math.max(M.read1(s.c), 1)); return [['line', `${l + 1}`], ['word', M.LINES1[l][k]]]; } },
  caps2: { text: "大寫字母,排在最上面一排。", facts: () => [['capitals', M.PAIRS2.map(p => p[0]).join(' ')]] },
  small2: { text: "小寫字母,往上移到它們的大寫字母旁。", facts: () => [['small', M.PAIRS2.map(p => p[1]).join(' ')]] },
  match2: { text: "一個大寫字母和它的小寫字母。", facts: s => { const n = Math.max(M.matched2(s.c), 1); return [['pair', M.PAIRS2[n - 1].join(' and ')]]; } },
  rime3: { text: "結尾 -at 保持不變。", facts: () => [['ending', '-at']] },
  onset3: { text: "第一個字母讓字變了。", facts: s => [['word', M.RHYMES3[Math.max(M.on3(s.c), 1) - 1]]] },
  list3: { text: "這些字都押韻。", facts: () => [['words', `${M.RHYMES3.length}`]] },
  ...parts4,
  word50: { text: `${M.WORDS5[0].w}:每個音配一個字母。`, facts: () => [['letters', `${M.WORDS5[0].w.length}`], ['sounds', `${M.WORDS5[0].sounds.length}`]] },
  chips50: { text: "每個音一個籌碼。", facts: () => [['sounds', snd(M.WORDS5[0].sounds)]] },
  word51: { text: `${M.WORDS5[1].w}:每個音配一個字母。`, facts: () => [['letters', `${M.WORDS5[1].w.length}`], ['sounds', `${M.WORDS5[1].sounds.length}`]] },
  chips51: { text: "每個音一個籌碼。", facts: () => [['sounds', snd(M.WORDS5[1].sounds)]] },
};

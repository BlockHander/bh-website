// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = w => `“${w}”`;

export const PAGES = [
  {
    kicker: "第 3 章", title: "常見字與流暢度", sub: "背起來的字,以及流暢地閱讀",
    body: `
      <p class="lede">有些字會一再出現。</p>
      <p>${M.CARDS0.slice(0, 4).map(q).join(', ')} 和 ${q(M.CARDS0[4])} 幾乎每本書裡都有。</p>
      <p>把它們背起來。這樣你一眼就能讀出來,不用再一個音一個音拼。</p>`,
    cam: cam('open', 23, { dy: 0.2, el: 8 }), lit: 'top0', look: {}, scene: 'open',
    fig: "字卡",
  },
  {
    kicker: "3.1 · 幼兒園", title: "常見字", sub: "很快就能認出來",
    body: `
      <p class="lede">${q(M.TARGET1)} 是我們最常看到的字。</p>
      <p>看看這個句子:<b>${M.WORDS1.join(' ')}</b></p>
      <p>句子裡有 ${M.COUNT1} 個 ${q(M.TARGET1)}。第一個是用大寫 T 開頭的。它還是同一個字。</p>`,
    cam: cam('sight', 23, { dy: -0.3 }), lit: 'found1', look: {}, scene: 'sight',
    fig: `找 ${q(M.TARGET1)}`,
  },
  {
    kicker: "3.2 · 1、2 年級", title: "難字", sub: "把其中一個部分背起來",
    body: `
      <p class="lede">大部分的字,字母怎麼唸,字就怎麼唸。有少數字有一個難的部分。</p>
      <ul class="rules">${M.HEART2.map(h => `<li>在 <b>${h.w}</b> 裡,${h.pieces[h.odd]} 唸 /${h.says}/。</li>`).join('')}</ul>
      <p>字的其餘部分用拼音唸出來。紅色的部分要背起來。</p>`,
    cam: cam('tricky', 21, { dy: 0 }), lit: 'heart20', look: {}, scene: 'tricky',
    fig: "難的部分",
  },
  {
    kicker: "3.3 · 1、2 年級", title: "流暢地閱讀", sub: "把字分成一組一組",
    body: `
      <p class="lede">好的朗讀聽起來像說話。</p>
      <p>不要每個字都停一下。把連在一起的字當成一組來讀。</p>
      <p>${M.PHR3.map(p => p.join(' ')).join(' / ')}</p>
      <p>這是 ${M.PHR3.length} 組,不是 ${M.PHR3.flat().length} 次停頓。</p>`,
    cam: cam('phrases', 33, { dy: 0.2 }), lit: 'phrase3', look: {}, scene: 'phrases',
    fig: "一組一組的字",
  },
  {
    kicker: "3.4 · 1、2 年級", title: "帶著感情朗讀", sub: "句末標點告訴你的聲音怎麼讀",
    body: `
      <p class="lede">看看句尾的標點。它會告訴你的聲音該怎麼做。</p>
      <ul class="rules">
        <li><b>句號</b>(.):聲音往下降,然後停住。</li>
        <li><b>問號</b>(?):聲音往上揚。</li>
        <li><b>驚嘆號</b>(!):要說得有力。</li>
      </ul>`,
    cam: cam('expression', 22, { dy: 0.4 }), lit: 'voice41', look: {}, scene: 'expression',
    fig: "三種句末標點",
  },
  {
    kicker: "3.5 · 1、2 年級", title: "檢查並改正", sub: "通順嗎?",
    body: `
      <p class="lede">好的讀者會檢查。通順嗎?</p>
      <p>這裡有個讀者唸成 “${M.SENT5.slice(0, M.AT5).join(' ')} ${M.MISS5}。”這樣不通順。</p>
      <p>所以讀者停下來,再看一次那個字,然後重讀:<b>${M.SENT5.join(' ')}</b></p>`,
    cam: cam('fix', 22, { dy: 0.5 }), lit: 'fix5', look: {}, scene: 'fix',
    fig: "重讀來改正一個字",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  cards0: { text: "要背起來的字。", facts: () => [['cards', `${M.CARDS0.length}`]] },
  top0: { text: "現在正在讀的字。", facts: s => [['word', M.CARDS0[Math.max(M.card0(s.c), 1) - 1]]] },
  sent1: { text: "一個有常見字的句子。", facts: () => [['words', `${M.WORDS1.length}`]] },
  scan1: { text: "我們現在讀的字。", facts: s => [['word', M.WORDS1[Math.max(M.scan1(s.c), 1) - 1]]] },
  found1: { text: `我們找到的每一個 ${q(M.TARGET1)}。`, facts: s => [['found', `${M.found1(s.c)} of ${M.COUNT1}`]] },
  ...each(M.HEART2, (h, r) => [[`heart2${r}`, { text: `${h.w}:${h.pieces[h.odd]} 是難的部分。`, facts: () => [['sounds', `${h.pieces.length}`], ["難的部分", `${h.pieces[h.odd]} 唸 /${h.says}/`]] }]]),
  words3: { text: "句子裡的字。", facts: () => [['words', `${M.PHR3.flat().length}`]] },
  phrase3: { text: "一起讀的一組字。", facts: s => [['group', `${Math.max(M.p3(s.c), 1)} of ${M.PHR3.length}`], ['words', M.PHR3[Math.max(M.p3(s.c), 1) - 1].join(' ')]] },
  ...each(M.SENT4, (t, r) => [[`sent4${r}`, { text: `${t.words.join(' ')}${t.end}`, facts: () => [["句末標點", t.end]] }],
    [`voice4${r}`, { text: `聲音${t.voice}。`, facts: () => [["句末標點", t.end]] }]]),
  sent5: { text: "要讀的句子。", facts: () => [['words', `${M.SENT5.length}`]] },
  fix5: { text: `${q(M.MISS5)} 不通順。${q(M.RIGHT5)} 通順。`, facts: () => [['misread', M.MISS5], ['fixed', M.RIGHT5]] },
  read5: { text: "讀者讀到的位置。", facts: s => [['word', `${Math.max(M.read5(s.c), 1)} of ${M.SENT5.length}`]] },
};

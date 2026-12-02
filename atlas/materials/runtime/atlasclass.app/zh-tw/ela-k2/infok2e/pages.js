// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The fact text and every part of it come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const text = `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p><b>${M.HEADING}</b></p><p>${M.TEXT.join(' ')}</p></blockquote>`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "邊讀邊學", sub: "提供事實的書",
    body: `
      <p class="lede">有些書講故事。另一些書教你真實事物的<b>事實</b>。</p>
      ${text}
      <p>這一章要說明怎麼從這樣的書中學東西。</p>`,
    cam: cam('open', 22, { dy: 0.2, el: 8 }), lit: 'book0', look: {}, scene: 'open',
    fig: "教你知識的書",
  },
  {
    kicker: "5.1 · 幼兒園到 2 年級", title: "發問與回答", sub: "誰、什麼、何時、何地",
    body: `
      <p class="lede">一邊讀,一邊提問。然後在文字裡找答案。</p>
      <p><b>${M.SENT1.join(' ')}</b></p>
      <ul class="rules">${M.ASK1.map(a => `<li>${a[0]} <b>${M.answer1(a)}</b></li>`).join('')}</ul>`,
    cam: cam('ask', 28, { dy: 0.4 }), lit: 'answer1', look: {}, scene: 'ask',
    fig: "問題與答案",
  },
  {
    kicker: "5.2 · 幼兒園和 1 年級", title: "主要主題", sub: "以及重要細節",
    body: `
      <p class="lede"><b>主要主題</b>是一篇文章最主要在談的事。</p>
      <p>這裡的主要主題是 <b>${M.TOPIC2.toLowerCase()}</b>。</p>
      <p><b>重要細節</b>是告訴你更多主題內容的事實:</p>
      <ul class="rules">${M.DETAILS2.map(d => `<li>${d}</li>`).join('')}</ul>`,
    cam: cam('topic', 27, { dy: 0 }), lit: 'topic2', look: {}, scene: 'topic',
    fig: "一個主題和它的細節",
  },
  {
    kicker: "5.3 · 1、2 年級", title: "一頁的各個部分", sub: "文本特徵",
    body: `
      <p class="lede">教你知識的書,有一些部分能幫助你。</p>
      <ul class="rules">${M.FEATURES3.map(([n, d]) => `<li><b>${n}</b> ${d}。</li>`).join('')}</ul>
      <p>讀之前,先看看這些部分。</p>`,
    cam: cam('features', 24, { dy: 0.3 }), lit: 'now3', look: {}, scene: 'features',
    fig: "標題、圖片、圖說、粗體字",
  },
  {
    kicker: "5.4 · 1、2 年級", title: "能教你知識的圖片", sub: "一張圖解",
    body: `
      <p class="lede"><b>圖解</b>是一張有標示的圖片。它能顯示單靠文字說不清楚的事。</p>
      <p>這張圖解顯示青蛙如何長大:${M.CYCLE4.map(s => s[0]).join(', ')}。</p>
      <p>箭頭顯示順序。它們繞成一個圓圈,因為青蛙會再次產卵。</p>`,
    cam: cam('cycle', 24, { dy: 0 }), lit: 'now4', look: {}, scene: 'cycle',
    fig: "青蛙的生命週期",
  },
  {
    kicker: "5.5 · 2 年級", title: "按順序的步驟", sub: "first, next, then, last",
    body: `
      <p class="lede">有些文章會告訴你怎麼做一件事。步驟要照順序。</p>
      <ul class="rules">${M.STEPS5.map(([w, s]) => `<li><b>${w}:</b> ${s}</li>`).join('')}</ul>
      <p>像 first、next、then 和 last 這些字,會顯示順序。</p>`,
    cam: cam('steps', 30, { dy: 0 }), lit: 'now5', look: {}, scene: 'steps',
    fig: "種一顆種子",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  shelf0: { text: "教你事實的書。", facts: () => [['books', M.BOOKS0.join(', ')]] },
  book0: { text: `我們讀的書:${M.HEADING}。`, facts: () => [['topic', M.BOOKS0[0].toLowerCase()]] },
  sent1: { text: "書裡的一個句子。", facts: () => [['words', `${M.SENT1.length}`]] },
  asks1: { text: "閱讀時要問的問題。", facts: () => M.ASK1.map(a => [a[0], M.answer1(a)]) },
  answer1: { text: "回答這個問題的字。", facts: s => { const a = M.ASK1[Math.max(M.q1(s.c), 1) - 1]; return [[a[0], M.answer1(a)]]; } },
  topic2: { text: "這篇文章最主要在談什麼。", facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  details2: { text: "關於這個主題的事實。", facts: () => [['details', `${M.DETAILS2.length}`]] },
  links2: { text: "每個細節都在說明這個主題。", facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  page3: { text: "一本教你知識的書中的一頁。", facts: () => [['parts', `${M.FEATURES3.length}`]] },
  heading3: { text: "標題告訴你這一頁在談什麼。", facts: () => [['heading', M.HEADING]] },
  picture3: { text: "圖片顯示一隻蝌蚪。", facts: () => [['shows', "a tadpole"]] },
  caption3: { text: "圖說說明這張圖片。", facts: () => [['caption', M.CAPTION3]] },
  print3: { text: "這一頁的文字。", facts: () => [['lines', '4']] },
  bold3: { text: "粗體字很重要。", facts: () => [['word', M.BOLD3]] },
  now3: { text: "我們正在看的這一頁的部分。", facts: s => { const [n, d] = M.FEATURES3[Math.max(M.f3(s.c), 1) - 1]; return [[n, d]]; } },
  ...each(M.CYCLE4, ([n, d], i) => [[`stage4${i}`, { text: `${n}:${d}。`, facts: () => [['stage', `${i + 1} of ${M.CYCLE4.length}`]] }]]),
  arrows4: { text: "箭頭顯示順序。", facts: () => [['stages', `${M.CYCLE4.length}`]] },
  now4: { text: "我們正在看的階段。", facts: s => [['stage', M.CYCLE4[Math.max(M.s4(s.c), 1) - 1][0]]] },
  ...each(M.STEPS5, ([w, st], i) => [[`step5${i}`, { text: `${w}: ${st}`, facts: () => [['step', `${i + 1} of ${M.STEPS5.length}`]] }]]),
  now5: { text: "我們進行到的步驟。", facts: s => { const [w, st] = M.STEPS5[Math.max(M.s5(s.c), 1) - 1]; return [[w, st]]; } },
};

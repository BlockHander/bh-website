// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The fact text and every part of it come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const text = `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p><b>${M.HEADING}</b></p><p>${M.TEXT.join(' ')}</p></blockquote>`;

export const PAGES = [
  {
    kicker: "第5章", title: "読んで学ぶ", sub: "事実を教えてくれる本",
    body: `
      <p class="lede">物語を語る本があります。ほかに、本当にあるものについて<b>事実</b>を教えてくれる本があります。</p>
      ${text}
      <p>この章では、こうした本から学ぶ方法を見ます。</p>`,
    cam: cam('open', 22, { dy: 0.2, el: 8 }), lit: 'book0', look: {}, scene: 'open',
    fig: "教えてくれる本",
  },
  {
    kicker: "5.1 · 幼稚園〜2年生", title: "たずねて、答える", sub: "だれ、なに、いつ、どこ",
    body: `
      <p class="lede">読みながら、質問をしましょう。それから、ことばの中に答えを見つけます。</p>
      <p><b>${M.SENT1.join(' ')}</b></p>
      <ul class="rules">${M.ASK1.map(a => `<li>${a[0]} <b>${M.answer1(a)}</b></li>`).join('')}</ul>`,
    cam: cam('ask', 28, { dy: 0.4 }), lit: 'answer1', look: {}, scene: 'ask',
    fig: "質問と答え",
  },
  {
    kicker: "5.2 · 幼稚園と1年生", title: "おもな話題", sub: "と大事な細部",
    body: `
      <p class="lede"><b>おもな話題</b>は、文章がおもに何についてかです。</p>
      <p>ここでは、おもな話題は<b>${M.TOPIC2.toLowerCase()}</b>です。</p>
      <p><b>大事な細部</b>は、話題についてもっと教えてくれる事実です：</p>
      <ul class="rules">${M.DETAILS2.map(d => `<li>${d}</li>`).join('')}</ul>`,
    cam: cam('topic', 27, { dy: 0 }), lit: 'topic2', look: {}, scene: 'topic',
    fig: "話題と、その細部",
  },
  {
    kicker: "5.3 · 1・2年生", title: "ページの部分", sub: "文章の工夫",
    body: `
      <p class="lede">教えてくれる本には、あなたを助ける部分があります。</p>
      <ul class="rules">${M.FEATURES3.map(([n, d]) => `<li><b>${n}</b>は${d}。</li>`).join('')}</ul>
      <p>読む前に、これらの部分を見ましょう。</p>`,
    cam: cam('features', 24, { dy: 0.3 }), lit: 'now3', look: {}, scene: 'features',
    fig: "見出し、絵、キャプション、太字のことば",
  },
  {
    kicker: "5.4 · 1・2年生", title: "教えてくれる絵", sub: "図",
    body: `
      <p class="lede"><b>図</b>（diagram）は、ラベルのついた絵です。ことばだけでは伝えられないことを見せられます。</p>
      <p>この図は、カエルがどう育つかを示しています：${M.CYCLE4.map(s => s[0]).join(', ')}。</p>
      <p>矢印は、順番を示しています。矢印は、ぐるっと円をえがきます。カエルが、また卵を産むからです。</p>`,
    cam: cam('cycle', 24, { dy: 0 }), lit: 'now4', look: {}, scene: 'cycle',
    fig: "カエルの一生",
  },
  {
    kicker: "5.5 · 2年生", title: "順に並んだ手順", sub: "はじめに、つぎに、それから、さいごに",
    body: `
      <p class="lede">何かのやり方を教える文章があります。手順は、順番に並んでいます。</p>
      <ul class="rules">${M.STEPS5.map(([w, s]) => `<li><b>${w}:</b> ${s}</li>`).join('')}</ul>
      <p>first、next、then、last のようなことばが、順番を示します。</p>`,
    cam: cam('steps', 30, { dy: 0 }), lit: 'now5', look: {}, scene: 'steps',
    fig: "種をうえる",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  shelf0: { text: "事実を教えてくれる本。", facts: () => [['books', M.BOOKS0.join(', ')]] },
  book0: { text: `読む本：${M.HEADING}。`, facts: () => [['topic', M.BOOKS0[0].toLowerCase()]] },
  sent1: { text: "本の中の1つの文。", facts: () => [['words', `${M.SENT1.length}`]] },
  asks1: { text: "読みながらたずねる質問。", facts: () => M.ASK1.map(a => [a[0], M.answer1(a)]) },
  answer1: { text: "質問に答えることば。", facts: s => { const a = M.ASK1[Math.max(M.q1(s.c), 1) - 1]; return [[a[0], M.answer1(a)]]; } },
  topic2: { text: "文章がおもに何についてか。", facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  details2: { text: "話題についての事実。", facts: () => [['details', `${M.DETAILS2.length}`]] },
  links2: { text: "どの細部も、話題について教えてくれる。", facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  page3: { text: "教えてくれる本の1ページ。", facts: () => [['parts', `${M.FEATURES3.length}`]] },
  heading3: { text: "見出しは、そのページが何についてかを教えてくれる。", facts: () => [['heading', M.HEADING]] },
  picture3: { text: "絵は、オタマジャクシを見せている。", facts: () => [['shows', "a tadpole"]] },
  caption3: { text: "キャプションは、絵について教えてくれる。", facts: () => [['caption', M.CAPTION3]] },
  print3: { text: "ページの文。", facts: () => [['lines', '4']] },
  bold3: { text: "太字のことばは大事なことば。", facts: () => [['word', M.BOLD3]] },
  now3: { text: "いま見ているページの部分。", facts: s => { const [n, d] = M.FEATURES3[Math.max(M.f3(s.c), 1) - 1]; return [[n, d]]; } },
  ...each(M.CYCLE4, ([n, d], i) => [[`stage4${i}`, { text: `${n}：${d}。`, facts: () => [['stage', `${i + 1} of ${M.CYCLE4.length}`]] }]]),
  arrows4: { text: "矢印は、順番を示す。", facts: () => [['stages', `${M.CYCLE4.length}`]] },
  now4: { text: "いま見ている段階。", facts: s => [['stage', M.CYCLE4[Math.max(M.s4(s.c), 1) - 1][0]]] },
  ...each(M.STEPS5, ([w, st], i) => [[`step5${i}`, { text: `${w}: ${st}`, facts: () => [['step', `${i + 1} of ${M.STEPS5.length}`]] }]]),
  now5: { text: "いまの手順。", facts: s => { const [w, st] = M.STEPS5[Math.max(M.s5(s.c), 1) - 1]; return [[w, st]]; } },
};

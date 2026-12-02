// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');

export const PAGES = [
  {
    kicker: "第2章", title: "フォニックス", sub: "音を出して読む",
    body: `
      <p class="lede">新しいことばを読むには、1文字ずつの音を言います。</p>
      <p>それから、音をくっつけます。これを<b>ブレンディング</b>（blending）といいます。</p>
      <p>${M.BLEND0.join(', ')}。だんだん速く言ってみましょう：<b>${M.BLEND0.join('')}</b>！</p>`,
    cam: cam('open', 20, { dy: 0.3, el: 8 }), lit: 'word0', look: {}, scene: 'open',
    fig: "c、a、t をつなぐ",
  },
  {
    kicker: "2.1 · 幼稚園", title: "短い母音", sub: "a, e, i, o, u",
    body: `
      <p class="lede">${list(M.VOWELS)}は<b>母音</b>です。ほかの文字は子音です。</p>
      <p>ここでは、はじめの文字は${M.FRAME1[0]}で、さいごは${M.FRAME1[1]}です。まん中の母音だけが変わります。</p>
      <p>母音が変わるたびに、新しいことばになります：${list(M.WORDS1)}。</p>`,
    cam: cam('vowels', 22, { dy: 0.4 }), lit: 'slot1', look: {}, scene: 'vowels',
    fig: "1つのわく、5つの母音",
  },
  {
    kicker: "2.2 · 1年生", title: "2文字で、1つの音", sub: "sh, ch, ck",
    body: `
      <p class="lede">2つの文字で<b>1つの音</b>になることがあります。</p>
      <p>ship の <b>sh</b>、chin の <b>ch</b>、duck の <b>ck</b> は、どれも1つの音です。</p>
      <p>だから、${M.DIG2[0].w}は文字が${M.DIG2[0].w.length}つですが、音は${M.DIG2[0].pieces.length}つだけです。文字ではなく、音のコマを数えましょう。</p>`,
    cam: cam('digraphs', 22, { dy: 0.1 }), lit: 'dig20', look: {}, scene: 'digraphs',
    fig: "1つのマスに2文字",
  },
  {
    kicker: "2.3 · 1年生", title: "はたらかない e", sub: "cap と cape",
    body: `
      <p class="lede">${M.PAIRS3[0][0]}の終わりに <b>e</b> をつけると、<b>${M.PAIRS3[0][1]}</b>と読みます。</p>
      <p>e の音は聞こえません。でも、その前の母音が、自分の<b>名前</b>を言うようになります。これが<b>長い母音</b>です。</p>
      <ul class="rules">${M.PAIRS3.map(([a, b]) => `<li>${a} → <b>${b}</b></li>`).join('')}</ul>`,
    cam: cam('silente', 22, { dy: 0.1 }), lit: 'e30', look: {}, scene: 'silente',
    fig: "終わりの e",
  },
  {
    kicker: "2.4 · 1・2年生", title: "母音のチーム", sub: "2つの母音で、1つの長い音",
    body: `
      <p class="lede">2つの母音が、<b>チーム</b>としてはたらくことがあります。</p>
      <p>いっしょになって、1つの長い母音の音をつくります。</p>
      <ul class="rules">${M.TEAMS4.map(t => `<li>${t.w}の <b>${t.team}</b> は、長い${t.says}と読みます</li>`).join('')}</ul>`,
    cam: cam('teams', 20, { dy: 0 }), lit: 'team40', look: {}, scene: 'teams',
    fig: "母音のチーム",
  },
  {
    kicker: "2.5 · 1・2年生", title: "長いことばを部分に分ける", sub: "どの部分にも、母音の音が1つ",
    body: `
      <p class="lede">長いことばは、部分に分けると読みやすくなります。</p>
      <p>どの部分にも、<b>母音</b>があります。まん中に子音が2つ並ぶときは、その間でことばを分けます。</p>
      <p>${list(M.WORDS5.map(p => `${p.join('·')}`))}。部分ごとに読んで、それから、くっつけます。</p>`,
    cam: cam('parts', 22, { dy: 0 }), lit: 'long51', look: {}, scene: 'parts',
    fig: "長いことばを分ける",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  sounds0: { text: "1つ1つの音を、別々に言う。", facts: s => [['said', `${M.said0(s.c)} of ${M.BLEND0.length}`]] },
  word0: { text: "ことばにつながった音。", facts: () => [['word', M.BLEND0.join('')], ['sounds', `${M.BLEND0.length}`]] },
  frame1: { text: "この2文字は、そのまま。", facts: () => [['first', M.FRAME1[0]], ['last', M.FRAME1[1]]] },
  slot1: { text: "まん中の短い母音。", facts: s => [['word', M.WORDS1[Math.max(M.v1(s.c), 1) - 1]]] },
  vowels1: { text: "5つの母音。", facts: () => [['vowels', M.VOWELS.join(' ')]] },
  words1: { text: "1つのわく、5つのことば。", facts: () => [['words', `${M.WORDS1.length}`]] },
  ...each(M.DIG2, ({ w, pieces }, r) => [[`dig2${r}`, { text: `${w}：2文字で1つの音。`, facts: () => [['letters', `${w.length}`], ['sounds', `${pieces.length}`]] }],
    [`chips2${r}`, { text: "音1つにつき、コマ1つ。", facts: () => [['chips', `${pieces.length}`]] }]]),
  ...each(M.PAIRS3, ([a, b], r) => [[`word3${r}`, { text: `${a}は短い母音。${b}は長い母音。`, facts: () => [['short', a], ['long', b]] }],
    [`e3${r}`, { text: "e は音を出さない。母音に、自分の名前を言わせる。", facts: () => [['vowel', a[1]], ['says', `その名前、${a[1]}`]] }]]),
  ...each(M.TEAMS4, (t, r) => [[`team4${r}`, { text: `${t.team}は母音のチーム。`, facts: () => [['word', t.w], ['sound', `long ${t.says}`]] }]]),
  ...each(M.WORDS5, (p, r) => [[`long5${r}`, { text: `${p.join('·')}：どの部分にも母音がある。`, facts: () => [['parts', `${p.length}`], ['vowels', `${M.vowelsIn(p.join(''))}`]] }]]),
};

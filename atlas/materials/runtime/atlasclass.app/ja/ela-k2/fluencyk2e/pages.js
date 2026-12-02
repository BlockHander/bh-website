// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = w => `“${w}”`;

export const PAGES = [
  {
    kicker: "第3章", title: "よく出る単語とすらすら読むこと", sub: "覚えていることばと、なめらかに読むこと",
    body: `
      <p class="lede">何度も出てくることばがあります。</p>
      <p>${M.CARDS0.slice(0, 4).map(q).join(', ')}と${q(M.CARDS0[4])}は、ほとんどどの本にも出てきます。</p>
      <p>覚えてしまいましょう。そうすれば、音を出して読まなくても、ひと目で読めます。</p>`,
    cam: cam('open', 23, { dy: 0.2, el: 8 }), lit: 'top0', look: {}, scene: 'open',
    fig: "ことばカード",
  },
  {
    kicker: "3.1 · 幼稚園", title: "サイトワード", sub: "すばやく見つける",
    body: `
      <p class="lede">${q(M.TARGET1)}は、いちばんよく見ることばです。</p>
      <p>この文を見てみましょう。<b>${M.WORDS1.join(' ')}</b></p>
      <p>${q(M.TARGET1)}は、この中に${M.COUNT1}回あります。最初の1つは、大文字の T で始まります。それでも、同じことばです。</p>`,
    cam: cam('sight', 23, { dy: -0.3 }), lit: 'found1', look: {}, scene: 'sight',
    fig: `${q(M.TARGET1)}を見つける`,
  },
  {
    kicker: "3.2 · 1・2年生", title: "ややこしいことば", sub: "1つの部分を覚える",
    body: `
      <p class="lede">ほとんどのことばは、文字が表す音のとおりに読みます。いくつかのことばには、ややこしい部分があります。</p>
      <ul class="rules">${M.HEART2.map(h => `<li><b>${h.w}</b>では、${h.pieces[h.odd]}は /${h.says}/ と読みます。</li>`).join('')}</ul>
      <p>ことばの残りは、音を出して読みます。赤い部分は、覚えてしまいましょう。</p>`,
    cam: cam('tricky', 21, { dy: 0 }), lit: 'heart20', look: {}, scene: 'tricky',
    fig: "ややこしい部分",
  },
  {
    kicker: "3.3 · 1・2年生", title: "なめらかに読む", sub: "ことばをまとまりで",
    body: `
      <p class="lede">上手な読み方は、話すように聞こえます。</p>
      <p>ことばごとに止まらないようにしましょう。いっしょになることばは、1つのまとまりとして読みます。</p>
      <p>${M.PHR3.map(p => p.join(' ')).join(' / ')}</p>
      <p>つまり、${M.PHR3.flat().length}回止まるのではなく、${M.PHR3.length}つのまとまりです。</p>`,
    cam: cam('phrases', 33, { dy: 0.2 }), lit: 'phrase3', look: {}, scene: 'phrases',
    fig: "まとまりになったことば",
  },
  {
    kicker: "3.4 · 1・2年生", title: "気持ちをこめて読む", sub: "文末の記号が、声に教えてくれる",
    body: `
      <p class="lede">文の終わりの記号を見ましょう。声がどうするかを教えてくれます。</p>
      <ul class="rules">
        <li><b>ピリオド</b>（.）：声が下がって止まります。</li>
        <li><b>はてなマーク</b>（?）：声が上がります。</li>
        <li><b>びっくりマーク</b>（!）：強く言います。</li>
      </ul>`,
    cam: cam('expression', 22, { dy: 0.4 }), lit: 'voice41', look: {}, scene: 'expression',
    fig: "3つの文末の記号",
  },
  {
    kicker: "3.5 · 1・2年生", title: "確かめて、直す", sub: "意味が通っているかな？",
    body: `
      <p class="lede">上手な読み手は、確かめます。意味が通っているかな？</p>
      <p>ここで、読み手は「${M.SENT5.slice(0, M.AT5).join(' ')} ${M.MISS5}」と言いました。これでは意味が通りません。</p>
      <p>そこで読み手は、止まって、そのことばをもう一度見て、読み直します：<b>${M.SENT5.join(' ')}</b></p>`,
    cam: cam('fix', 22, { dy: 0.5 }), lit: 'fix5', look: {}, scene: 'fix',
    fig: "読み直して、ことばを直す",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  cards0: { text: "覚えることば。", facts: () => [['cards', `${M.CARDS0.length}`]] },
  top0: { text: "いま読んでいることば。", facts: s => [['word', M.CARDS0[Math.max(M.card0(s.c), 1) - 1]]] },
  sent1: { text: "サイトワードが入っている文。", facts: () => [['words', `${M.WORDS1.length}`]] },
  scan1: { text: "いま読んでいることば。", facts: s => [['word', M.WORDS1[Math.max(M.scan1(s.c), 1) - 1]]] },
  found1: { text: `見つけた ${q(M.TARGET1)} の1つ1つ。`, facts: s => [['found', `${M.found1(s.c)} of ${M.COUNT1}`]] },
  ...each(M.HEART2, (h, r) => [[`heart2${r}`, { text: `${h.w}：${h.pieces[h.odd]}がややこしい部分。`, facts: () => [['sounds', `${h.pieces.length}`], ["ややこしい部分", `${h.pieces[h.odd]}は /${h.says}/ と読む`]] }]]),
  words3: { text: "文のことば。", facts: () => [['words', `${M.PHR3.flat().length}`]] },
  phrase3: { text: "いっしょに読む、ことばのまとまり。", facts: s => [['group', `${Math.max(M.p3(s.c), 1)} of ${M.PHR3.length}`], ['words', M.PHR3[Math.max(M.p3(s.c), 1) - 1].join(' ')]] },
  ...each(M.SENT4, (t, r) => [[`sent4${r}`, { text: `${t.words.join(' ')}${t.end}`, facts: () => [["文末の記号", t.end]] }],
    [`voice4${r}`, { text: `声は${t.voice}。`, facts: () => [["文末の記号", t.end]] }]]),
  sent5: { text: "読む文。", facts: () => [['words', `${M.SENT5.length}`]] },
  fix5: { text: `${q(M.MISS5)}は意味が通りません。${q(M.RIGHT5)}は意味が通ります。`, facts: () => [['misread', M.MISS5], ['fixed', M.RIGHT5]] },
  read5: { text: "読み手がいる場所。", facts: s => [['word', `${Math.max(M.read5(s.c), 1)} of ${M.SENT5.length}`]] },
};

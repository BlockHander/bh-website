// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');
const snd = xs => xs.map(s => `/${s}/`).join(' ');

export const PAGES = [
  {
    kicker: "第1章", title: "文字と音", sub: "アルファベット、文字、ことばの中の音",
    body: `
      <p class="lede">アルファベットは ${M.ABC.length} 文字あります。</p>
      <p>どの文字にも <b>名前</b> があります。どの文字も、ひとつの <b>音</b> をあらわします。音をつなげて、ことばを作ります。</p>
      <p>赤いタイルといっしょに、文字を言ってみよう: a, b, c, …, z まで。</p>`,
    cam: cam('open', 31, { el: 8 }), lit: 'said', look: {}, scene: 'open',
    fig: "アルファベット",
  },
  {
    kicker: "1.1 · 幼稚園", title: "ページの読み方", sub: "左から右へ、上から下へ",
    body: `
      <p class="lede">文は <b>左から右へ</b> 読みます。</p>
      <p>行のおわりまで来たら、つぎの行へ <b>下がります</b>。そして、また左から読みはじめます。</p>
      <p>ことばとことばの間には <b>あき</b> があります。このページには ${M.LINES1.length} 行、${M.WORDS1} ことばあります。</p>
      <p>赤い線は、いま読んでいることばを示します。</p>`,
    cam: cam('print', 27, { dy: 0.3 }), lit: 'finger1', look: {}, scene: 'print',
    fig: "ページを読む",
  },
  {
    kicker: "1.2 · 幼稚園", title: "大文字と小文字", sub: "大文字と小文字",
    body: `
      <p class="lede">どの文字にも、2つのかたちがあります: <b>大文字</b> と <b>小文字</b> です。</p>
      <p>${list(M.PAIRS2.map(([C, s]) => `${C} and ${s}`))} は、ペアです。ペアは、名前も音も同じです。</p>
      <p>小文字が、大文字の下に動くようすを見てみよう。</p>`,
    cam: cam('cases', 20, { dy: -0.3 }), lit: 'match2', look: {}, scene: 'cases',
    fig: "大文字と小文字を合わせる",
  },
  {
    kicker: "1.3 · 幼稚園", title: "韻をふむことば", sub: "おわりの音が同じ",
    body: `
      <p class="lede">おわりの音が同じとき、ことばは <b>韻をふむ</b> といいます。</p>
      <p>青いタイルは -at と読みます。ここは動きません。かわるのは、はじめの文字だけです。</p>
      <p>${list(M.RHYMES3)}: ぜんぶ 韻をふんでいます。</p>`,
    cam: cam('rhyme', 23, { dy: 0.1 }), lit: 'onset3', look: {}, scene: 'rhyme',
    fig: "-at でおわることば",
  },
  {
    kicker: "1.4 · 幼稚園", title: "ぶぶんで手をたたこう", sub: 'syllables',
    body: `
      <p class="lede">ひとつのぶぶんでできたことばも、いくつかのぶぶんでできたことばもあります。そのぶぶんを <b>音節</b> といいます。</p>
      <p>ぶぶんごとに、1回手をたたこう。</p>
      <ul class="rules">${M.WORDS4.map(p => `<li><b>${p.join('·')}</b>: ${p.length} ${p.length === 1 ? 'clap' : 'claps'}</li>`).join('')}</ul>`,
    cam: cam('syllables', 21, { dy: 0 }), lit: 'butterfly4', look: {}, scene: 'syllables',
    fig: "音節で手をたたく",
  },
  {
    kicker: "1.5 · 幼稚園と1年生", title: "ことばの中の音", sub: "音ひとつにチップひとつ",
    body: `
      <p class="lede">ことばを、ゆっくり言ってみよう。音をひとつずつ聞きとろう。</p>
      <p>聞こえた音ごとに、チップを1つ、はこに入れよう。</p>
      <p><b>${M.WORDS5[0].w}</b> には ${M.WORDS5[0].sounds.length} つの音があります: ${snd(M.WORDS5[0].sounds)}。</p>
      <p><b>${M.WORDS5[1].w}</b> には ${M.WORDS5[1].sounds.length} つの音があります: ${snd(M.WORDS5[1].sounds)}。</p>`,
    cam: cam('sounds', 21, { dy: 0.2 }), lit: 'chips50', look: {}, scene: 'sounds',
    fig: "音のボックス",
  },
];

// breakdowns, one per assembly in world.js
const parts4 = Object.fromEntries(M.WORDS4.map((p, i) => [['dog4', 'rabbit4', 'picnic4', 'butterfly4'][i], { text: `${p.join('·')}: ${p.length} ${p.length === 1 ? 'part' : 'parts'}.`, facts: () => [['claps', `${p.length}`]] }]));
export const PLATES = {
  abc: { text: "アルファベット26文字を、じゅんばんに。", facts: () => [['letters', `${M.ABC.length}`], ['first', 'a'], ['last', 'z']] },
  said: { text: "いま言っている文字。", facts: s => [['letter', M.ABC[Math.max(M.said0(s.c), 1) - 1]], ['number', `${Math.max(M.said0(s.c), 1)} of ${M.ABC.length}`]] },
  page1: { text: "3行のことばがならんだページ。", facts: () => [['lines', `${M.LINES1.length}`], ['words', `${M.WORDS1}`]] },
  finger1: { text: "いま読んでいることば。", facts: s => { const [l, k] = M.where1(Math.max(M.read1(s.c), 1)); return [['line', `${l + 1}`], ['word', M.LINES1[l][k]]]; } },
  caps2: { text: "大文字。いちばん上のれつ。", facts: () => [['capitals', M.PAIRS2.map(p => p[0]).join(' ')]] },
  small2: { text: "小文字。大文字のところへ上がっていく。", facts: () => [['small', M.PAIRS2.map(p => p[1]).join(' ')]] },
  match2: { text: "大文字と、その小文字。", facts: s => { const n = Math.max(M.matched2(s.c), 1); return [['pair', M.PAIRS2[n - 1].join(' and ')]]; } },
  rime3: { text: "おわりの -at は、かわらない。", facts: () => [['ending', '-at']] },
  onset3: { text: "はじめの文字で、ことばがかわる。", facts: s => [['word', M.RHYMES3[Math.max(M.on3(s.c), 1) - 1]]] },
  list3: { text: "これらのことばは、ぜんぶ韻をふむ。", facts: () => [['words', `${M.RHYMES3.length}`]] },
  ...parts4,
  word50: { text: `${M.WORDS5[0].w}: 音ひとつに文字ひとつ。`, facts: () => [['letters', `${M.WORDS5[0].w.length}`], ['sounds', `${M.WORDS5[0].sounds.length}`]] },
  chips50: { text: "音1つにつき、コマ1つ。", facts: () => [['sounds', snd(M.WORDS5[0].sounds)]] },
  word51: { text: `${M.WORDS5[1].w}: 音ひとつに文字ひとつ。`, facts: () => [['letters', `${M.WORDS5[1].w.length}`], ['sounds', `${M.WORDS5[1].sounds.length}`]] },
  chips51: { text: "音1つにつき、コマ1つ。", facts: () => [['sounds', snd(M.WORDS5[1].sounds)]] },
};

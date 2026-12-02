// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every model sentence and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第6章", title: "書き込み", sub: "意見、事実、お話",
    body: `
      <p class="lede">書く人は、考えを文にします。</p>
      <p>文は、<b>大文字</b>ではじまります。おわりには、<b>ピリオド</b>、はてなマーク、またはびっくりマークをつけます。</p>
      <p>わたしたちは、自分の考えを伝えるため、事実を教えるため、お話を語るために書きます。</p>`,
    cam: cam('open', 22, { dy: 0.3, el: 8 }), lit: 'write0', look: {}, scene: 'open',
    fig: "作文のページ",
  },
  {
    kicker: "6.1 · 幼稚園と1年生", title: "わたしの考え", sub: "意見の作文",
    body: `
      <p class="lede"><b>意見</b>は、あなたが思うことや好きなことです。</p>
      <ul class="rules">${M.OPIN1.map(([r, s]) => `<li><b>${cap(r)}:</b> ${s}</li>`).join('')}</ul>
      <p>意見を言います。理由をそえます。そして、おわりにします。</p>`,
    cam: cam('opinion', 24, { dy: 0.2 }), lit: 'opinion1', look: {}, scene: 'opinion',
    fig: "意見と理由",
  },
  {
    kicker: "6.2 · 2年生", title: "つなぎ言葉", sub: "because, and, also",
    body: `
      <p class="lede"><b>つなぎことば</b>は、考えをつなぎます。</p>
      <p><b>Because</b> は、意見と理由をつなぎます: ${M.LINK2[0].join(' ')}</p>
      <p><b>Also</b> は、もうひとつの理由をつけくわえます: ${M.LINK2[1].join(' ')}</p>`,
    cam: cam('linking', 24, { dy: 0.2 }), lit: 'link20', look: {}, scene: 'linking',
    fig: "考えをつなぐ",
  },
  {
    kicker: "6.3 · 幼稚園から2年生", title: "教えるために書く", sub: "ことがらと事実",
    body: `
      <p class="lede">教えるための作文もあります。<b>ことがら</b>について、<b>事実</b>を書きます。</p>
      <p>まず、ことがらの名前を書きます。つぎに、それについての事実を書きます。さいごに、まとめの文で終わります。</p>
      <p>ここでのことがらは ${M.TOPIC3.toLowerCase()} です。事実は ${M.INFO3.filter(([r]) => r === 'fact').length} つあります。</p>`,
    cam: cam('inform', 27, { dx: -0.6, dy: 0 }), lit: 'topic3', look: {}, scene: 'inform',
    fig: "ことがらと事実",
  },
  {
    kicker: "6.4 · 幼稚園から2年生", title: "物語を語る", sub: "はじめに、つぎに、それから、さいごに",
    body: `
      <p class="lede">お話は、起こったことを<b>じゅんばんに</b>話します。</p>
      <ul class="rules">${M.STORY4.map(([w, s]) => `<li><b>${w}</b>, ${s[0].toLowerCase()}${s.slice(1)}</li>`).join('')}</ul>
      <p>first, next, then, last のような時のことばが、じゅんばんを示します。</p>`,
    cam: cam('narrate', 30, { dy: 0 }), lit: 'now4', look: {}, scene: 'narrate',
    fig: "4つのステップのお話",
  },
  {
    kicker: "6.5 · 1年生と2年生", title: "もっとよくする", sub: "くわしくする",
    body: `
      <p class="lede">じょうずな書き手は、自分の作文をもういちど読んで、よりよくします。</p>
      <p>さいしょに書いたもの: <b>${M.BEFORE5.join(' ')}</b></p>
      <p>どんな犬? どこで? くわしく書くと: <b>${M.AFTER5.join(' ')}</b></p>
      <p>${M.BEFORE5.length} ことばが ${M.AFTER5.length} ことばになりました。これで、読む人が思いうかべられます。</p>`,
    cam: cam('revise', 28, { dy: 0.2 }), lit: 'added5', look: {}, scene: 'revise',
    fig: "くわしくする",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  page0: { text: "文のならんだページ。", facts: () => [['sentences', `${M.PAGE0.length}`]] },
  write0: { text: "ページのさいしょの文。", facts: () => [["はじまり", "大文字"], ["おわり", "ピリオド"]] },
  ...each(M.OPIN1, ([r, s], i) => [[['opinion1', 'reason1a', 'reason1b', 'ending1'][i], { text: s, facts: () => [['part', r]] }]]),
  ...each(M.LINK2, ([a, w, b], r) => [[`chunks2${r}`, { text: `${a} ${w} ${b}`, facts: () => [["つなぎことば", w]] }], [`link2${r}`, { text: `「${w}」が、2つのぶぶんをつなぐ。`, facts: () => [['word', w]] }]]),
  topic3: { text: `ことがらは ${M.TOPIC3.toLowerCase()}。`, facts: () => [['topic', M.TOPIC3.toLowerCase()]] },
  facts3: { text: "ことがらの文、そして事実。", facts: () => M.INFO3.slice(0, -1).map(([r, s]) => [r, s]) },
  ending3: { text: "おわりが、作文をしめくくる。", facts: () => [['ending', M.INFO3.at(-1)[1]]] },
  ...each(M.STORY4, ([w, s], i) => [[`panel4${i}`, { text: `${w}, ${s[0].toLowerCase()}${s.slice(1)}`, facts: () => [['step', `${i + 1} of ${M.STORY4.length}`]] }]]),
  order4: { text: "ステップは、じゅんばんにならぶ。", facts: () => [["時のことば", M.STORY4.map(([w]) => w.toLowerCase()).join(', ')]] },
  now4: { text: "いま話しているステップ。", facts: s => { const [w, st] = M.STORY4[Math.max(M.s4(s.c), 1) - 1]; return [[w, st]]; } },
  draft5: { text: "さいしょに書いたもののことば。", facts: () => [["さいしょに書いたもの", M.BEFORE5.join(' ')]] },
  added5: { text: "くわしく書くと、どんなものか、どこかがわかる。", facts: () => [['added', `${M.ADDED5.length} words`], ['words', `${M.BEFORE5.length} → ${M.AFTER5.length}`]] },
};

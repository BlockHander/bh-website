// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The sample essay comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const essay = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "第5章", title: "意見文を書く", sub: "意見、理由、事実",
    body: `
      <p class="lede"><b>意見</b>の文章では、自分が思うことを書いて、読む人にさんせいしてもらおうとします。よい意見文は、建てもののように組み立てます。</p>
      ${essay(M.OPINION)}
      <p>図では、まず事実をしき、その上に理由を立て、いちばん上に意見をのせます。事実がなければ、全体がぐらぐらします。</p>`,
    cam: cam('pillars', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'plOpinion', look: {}, scene: 'pillars',
    fig: "理由の上に建てる意見",
  },
  {
    kicker: "5.1 · 3–4年生", title: "事実か意見か", sub: "たしかめられることと、人が思うこと",
    body: `
      <p class="lede"><b>事実</b>は、本当かうそかをたしかめられます。<b>意見</b>は、人が思ったり感じたりしたことです。人によって、ちがう意見になることがあります。</p>
      ${rows(['statement', "事実か意見か"], M.SORT)}
      <p><i>${M.OPINION_WORDS.join('</i>, <i>')}</i>のような言葉は、意見の合図になることが多いです。</p>
      <p>意見文は<b>意見の文</b>で始まります。自分の考えをつたえる、はっきりした1つの文です。“${M.OPINION}”</p>`,
    cam: cam('sort', 11, { az: 6, el: 6, dy: 0.2 }), lit: 'srStatements', look: {}, scene: 'sort',
    fig: "事実と意見を分ける",
  },
  {
    kicker: "5.2 · 3–5年生", title: "理由と事実", sub: "なぜそう思うか、どうして分かるか",
    body: `
      <p class="lede"><b>理由</b>は、<i>なぜ</i>その意見をもつのかを話します。どの理由にも、それをささえる<b>事実やくわしいこと</b>が必要です。</p>
      ${rows(['reason', "事実とくわしいこと"], M.REASONS.map(r => [r.reason, r.fact]))}
      <p>弱い理由がたくさんあるより、強い理由が2つか3つあるほうがよいです。いちばん強い理由を最後にするなど、じゅんじょをくふうしましょう。</p>
      <p>事実は、本、記事、インタビュー、自分ではかったことからえられます。（ここの数は、作り話の学校のものです。）</p>`,
    cam: cam('pillars', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'plFacts', look: {}, scene: 'pillars',
    fig: "理由の下の事実",
  },
  {
    kicker: "5.3 · 3–4年生", title: "はじめ、中、おわり", sub: "意見文の形",
    body: `
      <p class="lede">意見文には、はじめと中とおわりがあります。</p>
      ${rows(['part', "働き"], M.PARTS)}
      <p><b>はじめ</b>では、読む人の心をつかむ一言のあとで、意見をのべます。</p>
      ${essay(`${M.HOOK} ${M.OPINION}`)}
      <p><b>中</b>の段落は、1つの理由とその事実を書きます。<b>おわり</b>では、意見を新しい言葉でもう一度言います。</p>
      ${essay(M.CONCLUSION)}`,
    cam: cam('stack', 11, { az: -6, el: 4, dx: 1.6 }), lit: 'skParts', look: {}, scene: 'stack',
    fig: "じゅんばんに見る部分",
  },
  {
    kicker: "5.4 · 3–5年生", title: "つなぎ言葉", sub: "意見と理由をむすぶ",
    body: `
      <p class="lede"><b>つなぎ言葉</b>は、意見、理由、例をむすびます。読む人が考えの流れをたどれるようになります。</p>
      ${essay("Our school should start a recycling club <b>because</b> it would cut our trash. <b>For example</b>, the cafeteria fills six bags a day.")}
      ${rows(["つなぎ言葉", 'job'], M.LINKS.map(([w, j]) => [w, j]))}
      <p>3年生は<i>because</i>、<i>therefore</i>、<i>since</i>、<i>for example</i>を使います。4年生は<i>for instance</i>、<i>in order to</i>、<i>in addition</i>、5年生は<i>consequently</i>、<i>specifically</i>もくわえます。</p>`,
    cam: cam('links', 20, { az: 6, el: 6, dy: 0.6 }), lit: 'lkWords', look: {}, scene: 'links',
    fig: "考えをむすぶつなぎ言葉",
  },
  {
    kicker: "5.5 · 3–5年生", title: "見直しとなおし", sub: "下書きをよくする",
    body: `
      <p class="lede">さいしょの下書きは、はじまりにすぎません。<b>見直し</b>で、考えをもっとはっきり、強くします。<b>なおし</b>で、まちがいを直します。</p>
      <p>見直しでは、こう自分にたずねます。意見ははっきりしているか。どの理由にも事実があるか。<i>good</i>、<i>stuff</i>、<i>fun</i>のようなあいまいな言葉を使っていないか。</p>
      ${rows(['draft', 'revised'], M.DRAFT.map((d, i) => [d, M.REVISED[i]]).slice(1))}
      <p>それから、<b>CUPS</b>でなおします。</p>
      ${rows(['', 'check'], M.CUPS)}
      <p>書いたものを声に出して読むか、友だちとこうかんしましょう。まちがいは、見るより聞くほうが見つけやすいです。</p>`,
    cam: cam('revise', 11, { az: -6, el: 4 }), lit: 'rvLines', look: {}, scene: 'revise',
    fig: "弱い文を強い文に取りかえる",
  },
];

export const PLATES = {
  plFacts: { text: "事実とくわしいこと。土台の石。", facts: () => M.REASONS.map((r, i) => [`fact ${i + 1}`, r.fact]) },
  plReasons: { text: "理由。それぞれ事実の上にある。", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  plOpinion: { text: "意見。理由の上にのっている。", facts: () => [['opinion', M.OPINION]] },
  srBins: { text: "事実はたしかめられる。意見は人が思うこと。", facts: () => [['facts', String(M.SORT.filter(s => s[1] === 'fact').length)], ['opinions', String(M.SORT.filter(s => s[1] === 'opinion').length)]] },
  srStatements: { text: "1つ1つの文が、箱に入る。", facts: () => M.SORT.map(([t, k]) => [k, t]) },
  skParts: { text: "意見文を、部分ごとに見る。", facts: () => M.PARTS },
  lkIdeas: { text: "つなぎ言葉がむすぶ考え。", facts: () => [['opinion', M.LINKED[0]], ['reason', M.LINKED[2]], ['example', M.LINKED[4]]] },
  lkWords: { text: "つなぎ言葉。", facts: () => [['because', "理由をのべる"], ["例", "例をあげる"]] },
  rvPage: { text: "さいしょの下書き。", facts: () => M.DRAFT.map((d, i) => [`line ${i + 1}`, d]) },
  rvLines: { text: "直した文。くわしく、事実がある。", facts: () => M.REVISED.slice(1).map((d, i) => [`line ${i + 2}`, d]) },
};

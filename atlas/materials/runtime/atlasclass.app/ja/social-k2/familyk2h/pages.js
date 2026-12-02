// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every age, day and event comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [G, P, C] = M.FAMILY0;

export const PAGES = [
  {
    kicker: "第2章", title: "むかしといまの家族", sub: "むかし、今、年表",
    body: `
      <p class="lede">どの家族にも、物語があります。そのなかには、ずっとむかしのこともあります。</p>
      <p>ある家族に会ってみましょう。${G[0]}は${G[1]}歳。${P[0]}は${P[1]}歳。${C[0]}？わたしは${C[1]}歳。</p>
      <p>${G[0]}は、お母さんが生まれるずっと前に子どもでした。そのころの暮らしをおぼえています。</p>`,
    cam: cam('open', 23, { dy: 0.9 }), lit: 'me0', look: {}, scene: 'open',
    fig: "3人、ひとつの家族",
  },
  {
    kicker: '2.1', title: "世代", sub: "祖父母、親、子ども",
    body: `
      <p class="lede"><b>世代</b>とは、家族のなかで、同じころに生まれた人たち全員のことです。</p>
      <ul class="rules">${M.GEN1.map(([g]) => `<li>${g}</li>`).join('')}</ul>
      <p>いちばん年上の世代が、はじめにいました。祖父母は、親の親です。わたしは、今のところ、いちばん最後です。</p>
      <p>家族は、みんなちがいます。大きい家族も、小さい家族もあります。祖父母といっしょに住む家族もいれば、住まない家族もいます。</p>`,
    cam: cam('tree', 32, { dy: 0.9 }), lit: 'gen1c', look: {}, scene: 'tree',
    fig: "家系図",
  },
  {
    kicker: '2.2', title: "過去、現在、未来", sub: "きのう、きょう、あした",
    body: `
      <p class="lede">時間は、一方向に進みます。過去から、今へ、そして未来へ。</p>
      <ul class="rules">
        <li><b>過去</b>は、もう起きたことです。きのうは過去です。</li>
        <li><b>現在</b>は、今です。きょうは現在です。</li>
        <li><b>未来</b>は、まだ起きていないことです。あしたは未来です。</li>
      </ul>
      <p>1週間は${M.DAYS2.length}日です。きょうが動くのを見てみましょう。その後ろの日は、過去になります。</p>`,
    cam: cam('week', 31, { dy: 0.4 }), lit: 'today2', look: {}, scene: 'week',
    fig: "1週間を、1日ずつ",
  },
  {
    kicker: '2.3', title: "わたしの年表", sub: "起きた順にならべたもの",
    body: `
      <p class="lede"><b>年表</b>は、ものごとを、はじめから終わりへ順にならべます。</p>
      <p>これは、ひとりの子どもの年表で、生まれてから${M.AGE3}歳までです。</p>
      <ul class="rules">${M.EVENTS3.map(([a, t]) => `<li><b>${a === 0 ? "生まれたとき" : `${a}歳`}:</b> ${t}.</li>`).join('')}</ul>
      <p>左にあることが、先に起きました。</p>`,
    cam: cam('line', 31, { dy: 0 }), lit: 'now3', look: {}, scene: 'line',
    fig: `生まれてから${M.AGE3}歳まで`,
  },
  {
    kicker: '2.4', title: "当時と今", sub: "毎日の暮らしがどう変わったか",
    body: `
      <p class="lede">むかしの人も、わたしたちと同じものが必要でした。やりかたがちがっただけです。</p>
      <table class="data"><tr><th>もつもの</th><th>むかし</th><th>今</th></tr>${M.PAIRS4.map(([w, t, n]) => `<tr><td>${w}</td><td>${t}</td><td>${n}</td></tr>`).join('')}</table>
      <p>変わるものもあれば、変わらないものもあります。家族は今も、いっしょに食べて、話をします。</p>`,
    cam: cam('then', 30, { dy: 0.6 }), lit: 'link4', look: {}, scene: 'then',
    fig: "むかしと今",
  },
  {
    kicker: '2.5', title: "むかしのてがかり", sub: "むかしのことを、どうやって知るか",
    body: `
      <p class="lede">わたしたちは、<b>てがかり</b>から、過去のことを学びます。</p>
      <ul class="rules">${M.CLUES5.map(([k, what]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}</b> ${what}.</li>`).join('')}</ul>
      <p>よく見てみましょう。だれがつくった？ いつ？ なにがわかる？</p>`,
    cam: cam('clues', 23, { dy: 0.5, el: 14 }), lit: 'glass5', look: {}, scene: 'clues',
    fig: "4つのてがかり",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  grandma0: { text: "この家族でいちばん年上の人。", facts: () => [['age', `${G[1]}`]] },
  mom0: { text: "おばあちゃんの娘で、わたしのお母さん。", facts: () => [['age', `${P[1]}`]] },
  me0: { text: "いちばん年下：わたし。", facts: () => [['age', `${C[1]}`]] },
  gen1a: { text: "いちばん年上の世代。", facts: () => [['people', `${M.GEN1[0][1]}`]] },
  gen1b: { text: "親の世代。", facts: () => [['people', `${M.GEN1[1][1]}`]] },
  gen1c: { text: "いちばん年下の世代：わたしと弟。", facts: () => [['people', `${M.GEN1[2][1]}`]] },
  links1: { text: "それぞれの線は、親と子をつなぎます。", facts: s => [["示した世代", `${M.gen1(s.c)}`]] },
  week2: { text: "1週間は7日です。", facts: s => [['past', `${M.day2(s.c)} days`], ['future', `${M.DAYS2.length - 1 - M.day2(s.c)} days`]] },
  today2: { text: "きょうは現在です。", facts: s => [['today', M.DAYS2[M.day2(s.c)]]] },
  line3: { text: "ひとりの子の人生を、順番に。", facts: () => [['from', 'birth'], ['to', `age ${M.AGE3}`]] },
  events3: { text: "それぞれの点が、起きたことです。", facts: s => [['shown', `${M.seen3(s.c)} of ${M.EVENTS3.length}`]] },
  now3: { text: "目じるしは、ここまでの年れいを示します。", facts: s => [['age', `${Math.floor(M.age3(s.c))}`]] },
  then4: { text: "むかし。", facts: () => M.PAIRS4.map(([w, t]) => [w, t]) },
  now4: { text: "今。", facts: () => M.PAIRS4.map(([w, , n]) => [w, n]) },
  link4: { text: "同じ必要なものを、むかしと今で。", facts: s => [['need', M.PAIRS4[M.pair4(s.c)][0]]] },
  table5: { text: "てがかりは、むかしのことを学ぶ助けになります。", facts: () => [['clues', `${M.CLUES5.length}`]] },
  clues5: { text: "それぞれのてがかりが、物語のちがう部分を教えてくれます。", facts: () => M.CLUES5.map(([k]) => [k, "てがかり"]) },
  glass5: { text: "それぞれのてがかりを、よく見てみよう。", facts: s => [["見ているもの", M.CLUES5[M.clue5(s.c)][0]]] },
};
export const PRACTICE = {};   // the paid questions are in problems/familyk2h.mjs

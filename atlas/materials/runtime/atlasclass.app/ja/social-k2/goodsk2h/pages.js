// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every price and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.8, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const $ = M.money;

export const PAGES = [
  {
    kicker: "第5章", title: "必要・欲しいもの・商品とサービス", sub: "お金、えらぶこと、ためること",
    body: `
      <p class="lede">人は、<b>お金</b>でものを買います。</p>
      <p>ここでは、りんごが${$(M.PRICE0)}です。買い手は、売り手にクォーター硬貨をわたします。売り手は、買い手にりんごをわたします。</p>
      <p>ねだんとは、ものにかかるお金のことです。（この章のねだんは、つくったものです。）</p>`,
    cam: cam('open', 20), lit: 'apple0', look: {}, scene: 'open',
    fig: `りんご1個が${$(M.PRICE0)}`,
  },
  {
    kicker: '5.1', title: "ひつようなものとほしいもの", sub: "どうしてももっていなければならないものと、あったらいいもの",
    body: `
      <p class="lede"><b>ひつようなもの</b>とは、生きるためにどうしてももっていなければならないものです。</p>
      <p>食べ物、水、服、家は、ひつようなものです。</p>
      <p class="lede"><b>ほしいもの</b>とは、あったらいいなと思うものです。なくても生きられます。</p>
      <p>おもちゃやテレビゲームは、ほしいものです。</p>
      <p>まず、ひつようなものを大切にします。そのあとで、ほしいものを考えます。</p>`,
    cam: cam('needs', 26, { el: 34 }), lit: 'wants1', look: {}, scene: 'needs',
    fig: "ひつようなものとほしいものを分ける",
  },
  {
    kicker: '5.2', title: "財とサービス", sub: "買うものと、人がしてくれる仕事",
    body: `
      <p class="lede"><b>品物</b>とは、さわって使えるものです。パン、りんご、くつは品物です。</p>
      <p class="lede"><b>サービス</b>とは、人があなたのためにしてくれる仕事です。柵をぬること、髪を切ること、教えることは、サービスです。</p>
      <p><b>生産者</b>は、品物をつくったり、サービスをしたりする人です。<b>消費者</b>は、それを買って使う人です。あなたは消費者です！</p>`,
    cam: cam('goods', 27), lit: 'fence2', look: {}, scene: 'goods',
    fig: "パン屋とペンキ屋",
  },
  {
    kicker: '5.3', title: "えらぶこと", sub: "すべてを買えるだけのお金はない",
    body: `
      <p class="lede">ほしいものをすべてもつことはできません。だから、<b>えらぶ</b>ことになります。</p>
      <p>わたしは${$(M.HAVE3)}もっています。ボールは${$(M.BALL3)}です。本は${$(M.BOOK3)}です。</p>
      <p>${$(M.HAVE3)}では、どちらか1つならたりますが、両方はたりません。ボールを買うなら、本はあきらめます。</p>
      <p>どんなえらびかたにも、なにかをあきらめることがついてきます。</p>`,
    cam: cam('choice', 19), lit: 'ball3', look: {}, scene: 'choice',
    fig: "ボールか本か",
  },
  {
    kicker: '5.4', title: "お金をかせぐ", sub: "人は、収入を得るために働く",
    body: `
      <p class="lede">人は、お金をかせぐために仕事で<b>はたらき</b>ます。かせいだお金は<b>収入</b>とよばれます。</p>
      <p>この作業員は、箱を店に運びます。1箱につき${$(M.PAY4)}がはらわれます。${M.BOXES4}箱で、作業員は${$(M.BOXES4 * M.PAY4)}をかせぎました。</p>
      <p>人は、収入で、ひつようなものやほしいものを買います。</p>`,
    cam: cam('earn', 27), lit: 'pay4', look: {}, scene: 'earn',
    fig: `箱${M.BOXES4}個、${$(M.BOXES4 * M.PAY4)}`,
  },
  {
    kicker: '5.5', title: "貯蓄", sub: "あとで使うためにお金をとっておく",
    body: `
      <p class="lede"><b>ためる</b>とは、あとで使うためにお金をとっておくことです。</p>
      <p>たこは${$(M.KITE5)}です。毎週${$(M.SAVE5)}をびんに入れます。${M.WEEKS5}週間後には${$(M.KITE5)}になります。たこが買えるだけあります。</p>
      <p>人は、<b>銀行</b>にもお金をためます。銀行は、お金を安全にあずかります。</p>`,
    cam: cam('save', 20, { dy: 1.0 }), lit: 'coins5', look: {}, scene: 'save',
    fig: "たこのためにためる",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  stand0: { text: "売り手が、りんごを売る。", facts: () => [['price', `${$(M.PRICE0)} each`]] },
  buyer0: { text: "買い手が、品物にお金をはらう。", facts: () => [['pays', $(M.PRICE0)]] },
  apple0: { text: "りんごは品物です。", facts: () => [['price', $(M.PRICE0)]] },
  coin0: { text: "クォーター硬貨1枚。", facts: () => [['worth', `${M.VALUE.quarter}¢`]] },
  needs1: { text: "ひつようなもの：生きるために、どうしても必要。", facts: () => M.NEEDS1.map(n => [n, 'need']) },
  wants1: { text: "ほしいもの：あったらうれしい。", facts: () => M.WANTS1.map(n => [n, 'want']) },
  baker2: { text: "パン屋は、品物の生産者です。", facts: s => [['loaves', `${M.loaves2(s.c)}`]] },
  bread2: { text: "パンは品物です。", facts: s => [['made', `${M.loaves2(s.c)} of ${M.LOAVES2}`]] },
  painter2: { text: "ペンキ屋は、サービスをします。", facts: s => [["ぬった板", `${M.painted2(s.c)}`]] },
  fence2: { text: "柵をぬることは、サービスです。", facts: s => [['painted', `${M.painted2(s.c)} of ${M.BOARDS2}`]] },
  shelf3: { text: "わたしがほしい2つのもの。", facts: () => [['ball', $(M.BALL3)], ['book', $(M.BOOK3)]] },
  ball3: { text: "わたしのえらびかた。", facts: () => [['costs', $(M.BALL3)]] },
  book3: { text: "あきらめるもの。", facts: () => [['costs', $(M.BOOK3)]] },
  money3: { text: "1つ分なら、たりる。", facts: () => [["もっているお金", $(M.HAVE3)], ["両方で", $(M.BALL3 + M.BOOK3)]] },
  work4: { text: "仕事：箱を運ぶ。", facts: s => [["運んだ箱", `${M.moved4(s.c)} of ${M.BOXES4}`]] },
  worker4: { text: "作業員は、収入を得ます。", facts: s => [['earned', $(M.earned4(s.c))]] },
  pay4: { text: `1箱につき${$(M.PAY4)}。`, facts: s => [['earned', $(M.earned4(s.c))]] },
  jar5: { text: "ためるびん。", facts: s => [['saved', $(M.saved5(s.c))]] },
  coins5: { text: "毎週、クォーター硬貨1枚。", facts: s => [['week', `${M.week5(s.c)}`], ['saved', $(M.saved5(s.c))]] },
  kite5: { text: "ゴール。", facts: () => [['costs', $(M.KITE5)]] },
  bank5: { text: "銀行は、お金を安全にあずかります。", facts: () => [['money', "安全にあずかる"]] },
};
export const PRACTICE = {};   // the paid questions are in problems/goodsk2h.mjs

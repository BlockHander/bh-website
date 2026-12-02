// Economics, page by page: text on the left; for the figure the camera, the one lit thing and which scene's readout
// shows. Every number comes from model.js; the people and prices are made up.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, dist = 40, el = 36) => ({ target: [ST[k], 0.7, 0.2], az: 0, el, dist: dist * 0.72 });

export const PAGES = [
  {
    kicker: "第7章", title: "経済学", sub: "生産者、消費者、選択、取り引き",
    body: `
      <p class="lede"><b>経済</b>とは、人々が、自分のもっているものをつかって、必要なものやほしいものを手に入れるしくみのこと。</p>
      <p>この通りでは、パン屋さんがパンを作り、1こ$${M.PRICE}で売っている。お客さんは列にならび、お金をはらって、パンを1こ持ち帰る。となりでは、理髪師が髪を切っている。</p>
      <p>毎日、人々は、何を作るか、何を買うか、何を貯金するかを決めている。この章では、そうした選択を見ていく。</p>`,
    cam: cam('market', 44), lit: 'bakery', look: {}, scene: 'market',
    fig: "市場の通り",
  },
  {
    kicker: "7.1 · 3年生", title: "財とサービス", sub: "生産者が作り、消費者が使う",
    body: `
      <p class="lede"><b>財</b>（もの）は、さわることができるもの。たとえば、パン1こ。<b>サービス</b>は、だれかがあなたのためにしてくれる仕事。たとえば、散髪。</p>
      <ul class="rules">
        <li><b>生産者</b>は、財を作ったり、サービスを提供したりする人：パン屋さん、理髪師。</li>
        <li><b>消費者</b>は、それを買って使う人：お客さん。</li>
      </ul>
      <p>たいていの人は、どちらでもある。パン屋さんは、仕事では生産者で、理髪店では消費者だ。</p>`,
    cam: cam('market', 44), lit: 'barber', look: {}, scene: 'market',
    fig: "財とサービス",
  },
  {
    kicker: "7.2 · 3年生", title: "資源", sub: "ものを作るのに必要なもの",
    body: `
      <p class="lede">財を作ったり、サービスを提供したりするために、生産者は<b>資源</b>をつかう。資源には3つの種類がある：</p>
      ${rows(['kind', "それは何か", "テーブルを作る"], M.RESOURCES)}
      <p>図では、1本の丸太が、森から作業場をへて、できあがったテーブルになるまでを見ていく。</p>`,
    cam: cam('res', 42), lit: 'human', look: {}, scene: 'res',
    fig: "木からテーブルへ",
  },
  {
    kicker: "7.3 · 3年生", title: "希少性と選択", sub: "ほしいものを全部は手に入れられない",
    body: `
      <p class="lede">人は、手に入れられる以上に、たくさんのものをほしがる。お金も、時間も、資源も、かぎりがある。これを<b>希少性</b>という。</p>
      <p>だから、人は<b>選択</b>をしなければならない。マヤは$${M.MONEY}もっている。本は$${M.BOOK}で、たこは$${M.KITE}。どちらか1つしか買えない。</p>
      <p>マヤは本をえらぶ。たこは、あきらめたもの。それが彼女の<b>機会費用</b>、つまり、えらんだときにあきらめる、次にいいもののこと。</p>`,
    cam: cam('choice', 34, 34), lit: 'kite', look: {}, scene: 'choice',
    fig: "1つの選択と、あきらめたもの",
  },
  {
    kicker: "7.4 · 4年生", title: "特化と取り引き", sub: "いちばん得意なことをして、こうかんする",
    body: `
      <p class="lede">アナとベンは、ブレスレットとカードを作る。2人とも、どちらか1つのほうが作るのがはやい：</p>
      ${rows(["1時間で", 'bracelets', 'cards'], [["アナ", M.ANA.bracelets, M.ANA.cards], ["ベン", M.BEN.bracelets, M.BEN.cards]])}
      <p>それぞれが、どちらにも半時間ずつ使うと、合わせてブレスレット${M.HALF.bracelets}こ、カード${M.HALF.cards}まいができる。</p>
      <p>それぞれが、1時間まるごと、いちばん得意なことに使うと、ブレスレット${M.SPEC.bracelets}こ、カード${M.SPEC.cards}まいができる。そして<b>取り引き</b>をする：ブレスレット${M.TRADE}こと、カード${M.TRADE}まいをこうかんする。2人とも、前より多く持てる。</p>
      <p>1つの仕事をじょうずにすることを<b>特化</b>という。地域や国も、特化して取り引きをする。</p>`,
    cam: cam('trade', 38), lit: 'bracelets', look: {}, scene: 'trade',
    fig: "特化して、取り引きする",
  },
  {
    kicker: "7.5 · 4年生", title: "お金と貯金", sub: "取り引きがかんたんになる、そして先のためにとっておく",
    body: `
      <p class="lede">むかしの人は、<b>物々交換</b>をした。ものとものをこうかんしたのだ。でも、くつがほしいパン屋さんは、パンがほしいくつ屋さんを見つけなければならなかった。</p>
      <p><b>お金</b>があると、取り引きがかんたんになる。だれもが受けとってくれるので、ある人に売って、べつの人から買うことができる。</p>
      <p>今つかわないお金が<b>貯金</b>。1週間に$${M.WEEKLY}ずつ${M.WEEKS}週間貯金すると、${M.WEEKS} × $${M.WEEKLY} = $${M.SAVED}になる。</p>
      <p><b>銀行</b>は、貯金を安全にあずかる。少しだけ多くはらってくれる。それを<b>利子</b>といい、そのお金を、人や会社にかす。</p>`,
    cam: cam('money', 32, 30), lit: 'saved', look: {}, scene: 'money',
    fig: "週ごとの貯金",
  },
];

const c = s => s.c;
export const PLATES = {
  street: { text: "お店の通り：生産者が、消費者に売っている。", facts: () => [['shops', '2']] },
  bakery: { text: "パン屋さんは、財を作る：パン。", facts: s => [['price', `1こ$${M.PRICE}`], ['sold', `${M.sold(c(s))} of ${M.BUYERS}`], ["受けとった", `$${M.PRICE * M.sold(c(s))}`]] },
  barber: { text: "理髪師は、サービスを提供する：散髪。", facts: () => [['kind', 'service']] },
  workshop: { text: "テーブルを作る作業場。", facts: () => [["資源の種類", String(M.RESOURCES.length)]] },
  natural: { text: "天然資源は、自然からくる：木、水、土。", facts: () => [['here', "木"]] },
  human: { text: "人的資源は、人の仕事と技能。", facts: () => [['here', "大工"]] },
  capital: { text: "資本財は、ほかのものを作るために作られたもの：道具、機械、建物。", facts: () => [['here', "のこぎりと作業場"]] },
  table: { text: "資源が作った財。", facts: s => [['made', `${Math.round(100 * M.made(c(s)))}%`]] },
  wallet: { text: `マヤのお金：$${M.MONEY}。`, facts: () => [['money', `$${M.MONEY}`]] },
  book: { text: "本：彼女がえらんだもの。", facts: () => [['price', `$${M.BOOK}`]] },
  kite: { text: "たこ：次にいい選択で、あきらめたもの。これが機会費用。", facts: () => [['price', `$${M.KITE}`]] },
  tables: { text: "アナとベン。それぞれが、いちばん得意なものを作る。", facts: () => [["アナ、1時間", `ブレスレット${M.ANA.bracelets}こ、またはカード${M.ANA.cards}まい`], ["ベン、1時間", `ブレスレット${M.BEN.bracelets}こ、またはカード${M.BEN.cards}まい`]] },
  bracelets: { text: `アナは1時間をブレスレットに使う：${M.SPEC.bracelets}こ。${M.TRADE}こをベンとこうかんする。`, facts: () => [['made', String(M.SPEC.bracelets)], ['traded', String(M.TRADE)]] },
  cards: { text: `ベンは1時間をカードに使う：${M.SPEC.cards}まい。${M.TRADE}まいをアナとこうかんする。`, facts: () => [['made', String(M.SPEC.cards)], ['traded', String(M.TRADE)]] },
  jar: { text: "貯金びん。", facts: () => [["毎週", `$${M.WEEKLY}`]] },
  saved: { text: "ここまでに貯金したお金。", facts: s => [['week', String(M.week(c(s)))], ['saved', `$${M.week(c(s)) * M.WEEKLY}`]] },
  bank: { text: "銀行は、お金を安全にあずかり、貯金に利子をはらい、お金をかす。", facts: () => [['pays', 'interest']] },
};

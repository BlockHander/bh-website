// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The articles come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const text = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${[].concat(paras).map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;

export const PAGES = [
  {
    kicker: "第4章", title: "説明文を読む", sub: "中心の考え、構成、根拠、記述",
    body: `
      <p class="lede">説明文は、現実の世界についての事実を教えてくれます：記事、教科書、ウェブサイト、やり方の説明などです。</p>
      ${text(M.BEES.join(' '), "「The Busy Hive」、Atlas のために書かれた文章")}
      <p>よい記事は、どれも1つの<b>中心の考え</b>のまわりにつくられ、<b>大事な詳細</b>が、机の天板をささえる脚のように、それをささえています。それが、この図です。</p>`,
    cam: cam('table', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'mnIdea', look: {}, scene: 'table',
    fig: "大事な詳細の上にのった、中心の考え",
  },
  {
    kicker: "4.1 · 3〜5年生", title: "中心の考えと大事な詳細", sub: "おもに何についてか",
    body: `
      <p class="lede"><b>中心の考え</b>は、文章が、その話題について述べる、いちばん大事な点です。<b>大事な詳細</b>は、それをささえます。</p>
      <p>「The Busy Hive」の話題は、ミツバチです。中心の考えは：<b>${M.MAIN}</b></p>
      <ul class="rules">${M.KEY.map(k => `<li>${k}</li>`).join('')}</ul>
      <p>すべての詳細が大事というわけではありません。「${M.BEES[4]}」はおもしろいですが、なくても中心の考えは成り立ちます。図では、これがはなれていきます。</p>
      <p>中心の考えを見つけるには、こう聞きましょう：ほとんどの文は、話題について何を教えてくれる？ 題名、最初の文、最後の文を確かめましょう。</p>`,
    cam: cam('table', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'mnDetails', look: {}, scene: 'table',
    fig: "大事な詳細が、考えをささえる",
  },
  {
    kicker: "4.2 · 3〜4年生", title: "文章の特徴", sub: "ことば以外の助け",
    body: `
      <p class="lede"><b>文章の特徴</b>は、ページの中の、情報を見つけたり理解したりするのに役立つ部分です。</p>
      ${rows(['feature', "働き"], [...M.FEATURES, ...M.MORE_FEATURES])}
      <p>読む前に、特徴を見わたして、文章が何をあつかうかを確かめましょう。読んだあとは、特徴を使って、事実をすばやく見つけます。</p>
      <p>写真、図、地図、グラフは、ことばにない情報をくれます。文と同じように、ていねいに読みましょう。</p>`,
    cam: cam('features', 10.5, { az: -6, el: 4, dx: 1.2 }), lit: 'ftFeatures', look: {}, scene: 'features',
    fig: "ページの特徴",
  },
  {
    kicker: "4.3 · 4〜5年生", title: "文章の構成", sub: "文章がどう整理されているか",
    body: `
      <p class="lede">書き手は、<b>文章の構成</b>とよばれるパターンで、情報を整理します。それぞれの構成は、<b>合図のことば</b>でわかります。</p>
      ${rows(['structure', "それが示すもの", "合図のことば"], M.STRUCT)}
      <p>「The Busy Hive」は説明です：1つの話題についての事実を述べています。レシピは順序です。川がなぜあふれるかの記事は、原因と結果です。</p>
      <p>構成を知ると、ノートをとりやすくなります。順序は番号つきのリストに、比較はベン図に入れます。</p>`,
    cam: cam('structure', 17, { az: 6, el: 6, dy: 0.2 }), lit: 'srShapes', look: {}, scene: 'structure',
    fig: "整理する5つの方法",
  },
  {
    kicker: "4.4 · 3〜5年生", title: "原因と結果", sub: "どのように、なぜを説明する",
    body: `
      <p class="lede"><b>原因</b>は、何かが起こるわけです。<b>結果</b>は、起こることです。1つの結果が、次の原因になることもよくあります。</p>
      ${text("The sun heats the water in a lake, so some of it evaporates and becomes vapor. The vapor rises and cools. As a result, it condenses into tiny drops that form clouds. When the drops grow too heavy, they fall as rain.", "「Where Rain Comes From」、Atlas のために書かれた文章")}
      <p>図は、ドミノのように、順番にたおれていきます：</p>
      <ul class="rules">${M.CHAIN.map((t, i) => `<li>${i + 1}. ${t}</li>`).join('')}</ul>
      <p>理科のしくみや、歴史の中の出来事を説明するときは、<i>because</i>、<i>so</i>、<i>as a result</i> のことばを使って、何が何を起こしたかを示しましょう。</p>`,
    cam: cam('domino', 12, { az: -10, el: 8, dy: 0.6 }), lit: 'dmChain', look: {}, scene: 'domino',
    fig: "1つの結果が、次の原因になる",
  },
  {
    kicker: "4.5 · 3〜5年生", title: "理由と根拠", sub: "書き手が、主張をどうささえるか",
    body: `
      <p class="lede">書き手は<b>主張</b>をして、それを<b>理由</b>でささえます。よい理由は、<b>根拠</b>の上に立ちます：事実、数字、例です。</p>
      <p>主張：<b>${M.POINT}</b></p>
      ${rows(['reason', 'evidence'], M.REASONS.map(r => [r.reason, r.evidence ?? "<i>なし</i>"]))}
      <p>3つめの理由には根拠がないので、弱いです。図では、その柱がぐらつきます。</p>
      <p>読むときは、こう聞きましょう：書き手はどんな理由をあげている？ それぞれを、どんな根拠がささえている？ 事実のない理由は、ただの意見です。</p>`,
    cam: cam('support', 11.5, { az: 6, el: 6, dy: 0.4 }), lit: 'spEvidence', look: {}, scene: 'support',
    fig: "理由と根拠にささえられた主張",
  },
  {
    kicker: "4.6 · 4〜5年生", title: "一次の記述と二次の記述", sub: "その場にいたのはだれか",
    body: `
      <p class="lede"><b>一次の記述</b>は、その場にいた人が書いたものです。<b>二次の記述</b>は、あとでそのことを知った人が書いたものです。</p>
      ${text(M.FIRST, "一次：日記の一節（Atlas のために書かれたもの）")}
      ${text(M.SECOND, "二次：ニュース記事（Atlas のために書かれたもの）")}
      ${rows(['', 'firsthand', 'secondhand'], [['uses', "<i>I</i>, <i>we</i>", "<i>he</i>, <i>she</i>, <i>they</i>"], ['gives', "気持ちと感覚", "事実、数字、日付"], ['from', "その場にいた記憶", "記録、インタビュー、調べたこと"]])}
      <p>両方を読むと、全体の姿がわかります。どんな気持ちだったかは、女の子だけが教えてくれます。いくらかかったかは、記者だけが教えてくれます。2つの文章を合わせると、話題について、より多くの知識をもって、書いたり話したりできます。</p>`,
    cam: cam('accounts', 11, { az: 8, el: 8, dx: 1, dy: 0.4 }), lit: 'acFirst', look: {}, scene: 'accounts',
    fig: "その場にいた人と、いなかった人",
  },
];

export const PLATES = {
  mnIdea: { text: "中心の考え：文章全体が、おもに何についてか。", facts: () => [["主旨", M.MAIN]] },
  mnDetails: { text: "中心の考えをささえる、大事な詳細。", facts: () => M.KEY.map((k, i) => [`detail ${i + 1}`, k]) },
  mnExtra: { text: "おもしろいが、なくても中心の考えは成り立つ。", facts: () => [['detail', M.EXTRA]] },
  ftPage: { text: "記事の1ページ。線は文字をあらわしています。", facts: () => [['features', String(M.FEATURES.length)]] },
  ftFeatures: { text: "ページのとくちょうを、1つずつ光らせます。", facts: s => [['feature', M.FEATURES[M.feat2(s.c)][0]], ['does', M.FEATURES[M.feat2(s.c)][1]]] },
  srShapes: { text: "5つの組み立て方を、それぞれ形にしました。せつめい、じゅんじょ、くらべ方、げんいんと結果、問題とかいけつです。", facts: s => [['structure', M.STRUCT[M.struct3(s.c)][0]], ["合図のことば", M.STRUCT[M.struct3(s.c)][2]]] },
  dmChain: { text: "ドミノの1つ1つが1つのステップです。たおれると、次がたおれます。", facts: () => M.CHAIN.map((t, i) => [`step ${i + 1}`, t]) },
  spPoint: { text: "書き手の考え。", facts: () => [['point', M.POINT]] },
  spReasons: { text: "考えをささえる理由。", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  spEvidence: { text: "理由の下にある事実。", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ?? "しょうこなし"]) },
  acEvent: { text: "何があったか。橋が開通した。", facts: () => [['event', "the Riverside Bridge opens"]] },
  acFirst: { text: "目げき者。その場にいた人。", facts: () => [['account', 'firsthand'], ['writer', M.ACCOUNTS.first]] },
  acSecond: { text: "記者。あとから知った人。", facts: () => [['account', 'secondhand'], ['writer', M.ACCOUNTS.second]] },
};

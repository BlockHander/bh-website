// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The stories come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const story = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const FABLE = story(M.FABLE, "“The Ant and the Grasshopper”、イソップの寓話を Atlas のために語り直したもの");

export const PAGES = [
  {
    kicker: "第2章", title: "物語を読む", sub: "人物、あらすじ、テーマ、視点",
    body: `
      <p class="lede">物語には、人物と、問題と、転換点へむかって積み上がる出来事があります。その下には、人生についてのメッセージがあります。それがテーマです。</p>
      ${FABLE}
      <p>図は、この物語の<b>あらすじ</b>（プロット）を、山の形にかいたものです。ブロックの1つ1つが1つの部分で、ブロックが高いほど、そこで物語の緊張が高まります。</p>`,
    cam: cam('mountain', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'mtClimax', look: {}, scene: 'mountain',
    fig: "物語の山",
  },
  {
    kicker: "2.1 · 3–5年生", title: "人物", sub: "することと言うことが、その人を見せる",
    body: `
      <p class="lede">人物の<b>せいかく</b>（トレイト）は、心の中がどんなふうかということです。勇かん、わがまま、好奇心が強い、などです。書き手は、めったにそれを言いません。見せるのです。</p>
      <p>3つのしょうこを見ましょう。人物が<b>すること</b>、<b>言うこと</b>、<b>思うことや感じること</b>です。</p>
      ${rows(['evidence', "物語から"], M.TRAIT.evidence)}
      <p>3つとも、同じ方向をさしています。Ant は<b>${M.TRAIT.trait}</b>です。Grasshopper は${M.OTHER.evidence[0]}、こうたずねます。${M.OTHER.evidence[1]} Grasshopper は<b>${M.OTHER.trait}</b>です。</p>
      <p>つぎに、人物が<b>なぜ</b>そうするのか（どうき）と、その行動が物語をどう進めるかを考えます。Grasshopper が夏じゅう歌うことにしたせいで、冬におなかをすかせます。</p>`,
    cam: cam('traits', 10.5, { az: 6, el: 6, dx: -0.8 }), lit: 'chAnt', look: {}, scene: 'traits',
    fig: "しょうこが人物をつくる",
  },
  {
    kicker: "2.2 · 3–5年生", title: "あらすじ（プロット）", sub: "出来事がどう積み上がるか",
    body: `
      <p class="lede"><b>あらすじ</b>（プロット）は、物語の出来事のつながりです。1つの出来事が、次の出来事につながります。</p>
      ${rows(['part', "寓話の中で"], M.PLOT.map(([a, b]) => [a, b]))}
      <p><b>クライマックス</b>は、転換点で、いちばん緊張が高まるときです。ここでは、Grasshopper が食べるものがない冬です。そのあと物語はしずまっていき、問題が片づく<b>結末</b>にたどりつきます。</p>
      <p>長い物語は<b>章</b>に分かれます。ブロックが前のブロックの上に積み上がるように、章も前の章の上に積み上がります。</p>`,
    cam: cam('mountain', 11, { az: 8, el: 6, dy: 0.4 }), lit: 'mtEvents', look: {}, scene: 'mountain',
    fig: "あらすじを、部分ごとに",
  },
  {
    kicker: "2.3 · 3–5年生", title: "テーマと要約", sub: "出来事の下にある教え",
    body: `
      <p class="lede"><b>テーマ</b>は、物語が教える、人生についてのメッセージです。<b>話題</b>は、何についての話かということだけです。</p>
      <p>ここでの話題は${M.TOPIC}です。テーマは1つの文になります。<b>${M.THEME}</b></p>
      <p>テーマを見つけるには、大事なくわしいことを見て、どんな教えになるかを考えます。図では、3つのくわしいことが、柱のようにテーマをささえています。</p>
      <ul class="rules">${M.DETAILS.map(d => `<li>${d}</li>`).join('')}</ul>
      <p><b>要約</b>は、いちばん大事な出来事を、じゅんばんに、自分の言葉で、自分の意見を入れずに、少ない文で話すことです。</p>
      <p><i>${M.SUMMARY}</i></p>`,
    cam: cam('theme', 11, { az: -6, el: 6, dy: 0.4 }), lit: 'thTheme', look: {}, scene: 'theme',
    fig: "くわしいことにささえられたテーマ",
  },
  {
    kicker: "2.4 · 3〜5年生", title: "Point of view", sub: "だれが物語を語っているか",
    body: `
      <p class="lede"><b>語り手</b>（ナレーター）は、物語を語る声です。語り手の<b>視点</b>によって、わかることがかわります。</p>
      <ul class="rules">
        <li><b>一人称</b>は、語り手が物語の登場人物で、<i>I</i>や<i>me</i>と言います。その人物が知っていることや感じることしか、わかりません。</li>
        <li><b>三人称</b>は、語り手が物語の外にいて、<i>he</i>、<i>she</i>、<i>they</i>と言います。語り手は、たくさんの人物を見せられます。</li>
      </ul>
      ${story([M.THIRD], "三人称")}
      ${story([M.FIRST], "同じ場面を、Grasshopper が語る一人称で（Atlasのために書いたもの）")}
      <p>Grasshopper が語ると、その選びがもっともらしく聞こえます。だから読む人は、これはだれの見方かとたずねなければなりません。あなた自身の視点は、語り手や人物の視点とちがうかもしれません。</p>`,
    cam: cam('pov', 9.5, { az: 10, el: 10, dy: 0.2 }), lit: 'pvNarrator', look: {}, scene: 'pov',
    fig: "外にいる語り手、そして中にいる語り手",
  },
  {
    kicker: "2.5 · 3〜5年生", title: "すい論としょうこ", sub: "行間を読む",
    body: `
      <p class="lede"><b>すい論</b>は、かしこい予想です。文章の中の手がかりと、すでに知っていることから考えます。</p>
      ${story([M.INFER.text], "Atlas用に作成")}
      <p>文章には、犬がいなくなったとは書かれていません。でも、手がかり（${M.INFER.clues.join(', ')}）と知っていること（${M.INFER.know}）をたすと、こうなります。<b>${M.INFER.then}</b></p>
      <p>物語についての問いに答えるときは、しょうこをそえましょう。元の言葉を引用符に入れて<b>引用</b>するか、くわしいことを指して、それが答えをどうささえるかを説明します。</p>`,
    cam: cam('infer', 13, { az: -6, el: 4, dx: 0.6 }), lit: 'inInference', look: {}, scene: 'infer',
    fig: "手がかりと、知っていること",
  },
  {
    kicker: "2.6 · 3–5年生", title: "物語をくらべる", sub: "にているところとちがうところ",
    body: `
      <p class="lede">まったくちがう2つの物語が、同じテーマをもつことがあります。くらべると、それぞれの物語が自分のやり方でしていることがわかります。</p>
      ${story(M.SNOW, "“The Snow Day Plan”、Atlasのために書いたもの")}
      <p>図は、2つの物語をベン図に分けます。重なりには、両方に共通することが入ります。</p>
      ${rows(['', "寓話", "The Snow Day Plan"], [['characters', "Ant and Grasshopper", "Ava and Max"], ['setting', "野原、夏から冬まで", "家、あらしの夜"], ["物語の種類", "寓話（話す動物）", "現実の世界の物語"], ['theme', M.THEME, M.THEME]])}
      <p>物語は、人物、場所、あらすじ、テーマでくらべます。いろいろな文化の寓話、神話、昔話は、同じ教えをもつことがよくあります。</p>`,
    cam: cam('compare', 10, { az: 6, el: 4 }), lit: 'cmShared', look: {}, scene: 'compare',
    fig: "2つの物語、1つのテーマ",
  },
];

export const PLATES = {
  mtEvents: { text: "ブロックの1つ1つがあらすじの1つの部分で、高さはそこでの物語の緊張の高さです。", facts: () => M.PLOT.map(([a, b]) => [a, b]) },
  mtClimax: { text: "転換点。いちばん高いブロック。", facts: () => [['climax', M.PLOT[M.CLIMAX][1]]] },
  mtReader: { text: "読む人は、出来事をじゅんばんにたどる。", facts: s => [["現在地", M.PLOT[Math.round(M.walk2(s.c))][0]]] },
  chText: { text: "Ant のせいかくを見せる、物語の行。", facts: () => M.TRAIT.evidence },
  chAnt: { text: `${M.TRAIT.who}: ${M.TRAIT.trait}.`, facts: () => [['trait', M.TRAIT.trait], ["によって示される", "行動と言葉"]] },
  chOther: { text: `${M.OTHER.who}: ${M.OTHER.trait}.`, facts: () => [['trait', M.OTHER.trait], ["によって示される", M.OTHER.evidence[0]]] },
  chEvidence: { text: "1つ1つのしょうこが、せいかくの一部を人物にはこぶ。", facts: () => [['kinds', "すること、言うこと、思うこと、感じること"]] },
  thDetails: { text: "物語の大事なくわしいこと。", facts: () => M.DETAILS.map((d, i) => [`detail ${i + 1}`, d]) },
  thTheme: { text: "くわしいことをたすと見えてくる教え。", facts: () => [['theme', M.THEME], ['topic', M.TOPIC]] },
  pvStory: { text: "物語の世界と人物。", facts: () => [['characters', "Ant, Grasshopper"]] },
  pvNarrator: { text: "物語を語る声。", facts: s => [["視点", M.pov4(s.c) > 0.5 ? "一人称（I）" : "三人称（he, she）"]] },
  inClues: { text: "文章が教えること。", facts: () => M.INFER.clues.map((c, i) => [`clue ${i + 1}`, c]) },
  inKnow: { text: "生活の中で、すでに知っていること。", facts: () => [["知っていること", M.INFER.know]] },
  inInference: { text: "手がかりと、知っていること。", facts: () => [['inference', M.INFER.then]] },
  cmFable: { text: "寓話。", facts: () => M.VENN.a.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmSnow: { text: "現実の世界の物語。", facts: () => M.VENN.b.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmShared: { text: "2つの物語に共通すること。", facts: () => M.VENN.both.map((t, i) => [`shared ${i + 1}`, t]) },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const B = M.BUILD, R = M.ROOT;

export const PAGES = [
  {
    kicker: "第1章", title: "単語の学習", sub: "接頭辞、接尾辞、語根、長い言葉",
    body: `
      <p class="lede">長い言葉の多くは、小さな部分から作られています。部分を知っていれば、言葉の意味を考えられることがよくあります。</p>
      <p>図では、接頭辞<b>${B.pre}</b>と接尾辞<b>${B.suf}</b>が、もとの語<b>${B.root}</b>にすべりこみます。いっしょになって<b>${B.word}</b>ができます。意味は、${B.means}。</p>
      <p>この章では、言葉の部分、長い言葉を音節に分けるしかた、新しい言葉のまわりの言葉が意味を知る助けになることを見ます。</p>`,
    cam: cam('build', 8, { az: -8, el: 6, dy: 0.4 }), lit: 'bdWord', look: {}, scene: 'build',
    fig: "3つの部分でできた言葉",
  },
  {
    kicker: "1.1 · 3年生", title: "接頭語", sub: "言葉の前につける部分",
    body: `
      <p class="lede"><b>接頭辞</b>（プレフィックス）は、もとの語の前につける言葉の部分です。言葉の意味をかえます。</p>
      <p>もとの語は、<b>heat</b>のように、それだけで言葉になるものです。「前に」という意味の<b>pre</b>をつけると、<b>preheat</b>（前もって熱する）になります。</p>
      ${rows(['prefix', 'meaning', 'example'], M.PREFIX.map(p => [p.pre, p.means, `${p.base} → <b>${p.word}</b>`]))}
      <p>接頭辞のついた新しい言葉を読むには、接頭辞をかくして、もとの語を読み、それから接頭辞の意味を前につけます。</p>`,
    cam: cam('prefix', 10, { az: 8, el: 5, dx: 0.6, dy: -0.2 }), lit: 'pfRows', look: {}, scene: 'prefix',
    fig: "もとの語にくっつく接頭辞",
  },
  {
    kicker: "1.2 · 3年生", title: "接尾辞", sub: "言葉のあとにつける部分",
    body: `
      <p class="lede"><b>接尾辞</b>（サフィックス）は、もとの語の後ろにつける言葉の部分です。意味をかえ、言葉の種類もかえることがよくあります。</p>
      ${rows(['suffix', 'meaning', 'example', "言葉の種類"], M.SUFFIX.map(s => [s.suf, s.means, `${s.base} → <b>${s.word}</b>`, s.kind]))}
      <p><b>Careful</b>と<b>careless</b>は、同じもとの語で、反対の意味です。接尾辞がちがいを作ります。</p>
      <p>接頭辞と接尾辞は、同じ言葉につけることもできます。<b>agree</b>、<b>agreeable</b>、<b>disagreeable</b>。</p>`,
    cam: cam('suffix', 10, { az: -8, el: 5, dx: 1.6, dy: -0.2 }), lit: 'sfRows', look: {}, scene: 'suffix',
    fig: "もとの語にくっつく接尾辞",
  },
  {
    kicker: "1.3 · 4–5年生", title: "ギリシャ語とラテン語の語根", sub: "1つの語根から、たくさんの言葉",
    body: `
      <p class="lede"><b>語根</b>は、言葉の中心になる部分ですが、たいていそれだけでは言葉になりません。英語の語根の多くは、ギリシャ語とラテン語から来ています。</p>
      <p>${R.from}の語根<b>${R.root}</b>は、“${R.means}”という意味です。中心のまわりの言葉には、どれにも入っています。</p>
      ${rows(['word', 'parts', 'meaning'], M.GRAPH.map(w => [`<b>${w.word}</b>`, `${w.part} (${w.partMeans}) + graph`, w.means]))}
      <p>知っておきたい語根をもっと。</p>
      ${rows(['root', 'meaning', 'words'], M.MORE_ROOTS)}
      <p>新しい言葉に出会ったら、知っている語根をさがしましょう。<b>Company</b>と<b>companion</b>は語根が同じなので、一方を知っていると、もう一方がわかります。</p>`,
    cam: cam('roots', 11, { az: 6, el: 6, dy: -0.4 }), lit: 'rtWords', look: {}, scene: 'roots',
    fig: "語根 graph と、その言葉",
  },
  {
    kicker: "1.4 · 3–4年生", title: "長い言葉の音節", sub: "言える部分に分ける",
    body: `
      <p class="lede"><b>音節</b>（シラブル）は、母音が1つある言葉の部分です。長い言葉を音節に分けて、1つずつ読みましょう。</p>
      <p>図では、言葉がそれぞれ分かれ、音節の上に、母音の音を表す赤い点が1つずつあがります: ${M.SYLL.map(s => `<b>${s.join('·')}</b>`).join(', ')}。</p>
      <ul class="rules">
        <li>言葉に合わせて手をたたくか、あごの下に手をあてます。ひと拍が1つの音節です。</li>
        <li>母音と母音のあいだに子音が2つあると、たいてい分かれます: <b>rab·bit</b>、<b>fan·tas·tic</b>。</li>
        <li><b>とじた</b>音節は、子音でおわり、母音は短い音です: <b>${M.TYPES4.closed[0]}</b>。<b>開いた</b>音節は、母音でおわり、母音は長い音です: <b>${M.TYPES4.open[0]}</b>。<b>ro·bot</b>の例です。</li>
        <li>接頭辞や接尾辞は、それだけで音節になることがよくあります: <b>re·fill</b>、<b>care·ful</b>。</li>
      </ul>`,
    cam: cam('syll', 11, { az: -6, el: 5, dx: 0.4, dy: 0 }), lit: 'syWords', look: {}, scene: 'syll',
    fig: "音節に分かれる言葉",
  },
  {
    kicker: "1.5 · 4–5年生", title: "前後の手がかり", sub: "知らない言葉のまわりの言葉",
    body: `
      <p class="lede"><b>文脈</b>（コンテキスト）は、言葉のまわりの言葉や文です。新しい言葉の意味の手がかりになることがよくあります。</p>
      <p>“${M.CTX.words.join(' ')}” <b>treacherous</b>はどんな意味でしょう。手がかりの言葉が教えてくれます。loose rocks（ゆるんだ岩）とslippery ice（すべりやすい氷）です。だから、<b>treacherous</b>は<b>${M.CTX.means}</b>という意味です。</p>
      <p>手がかりには、いろいろな種類があります。</p>
      ${rows(['clue', 'sentence'], M.CTX_KINDS)}
      <p>予想をたしかめましょう。その言葉のかわりに自分が考えた意味を入れて、文を読み直します。意味が通れば、たぶん合っています。</p>`,
    cam: cam('context', 17, { az: 6, el: 6, dy: 0.6 }), lit: 'cxClues', look: {}, scene: 'context',
    fig: "新しい言葉をさす手がかりの言葉",
  },
  {
    kicker: "1.6 · 3–5年生", title: "意味のこまかなちがい", sub: "近いけれど同じではない言葉",
    body: `
      <p class="lede">ほとんど同じ意味の言葉があります。どちらをえらぶかで、文の言うことがかわります。</p>
      <p>この4つの言葉は、その人がどれくらい自信があるかをあらわします。自信がいちばん少ないものから、いちばん多いものへ上がっていきます: <b>${M.SURE.join('</b>, <b>')}</b>。</p>
      <p>“Sam <b>wondered</b> if the dog took the sock”は、Sam がまったく自信がないという意味です。“Sam <b>knew</b> the dog took the sock”は、たしかだという意味です。</p>
      <ul class="rules">
        <li><b>類義語</b>は、意味が近い言葉です: <i>${M.SIZE6[0]}</i>と<i>${M.SIZE6[1]}</i>。ぴったり同じことはめったにありません。tinyはsmallより小さいです。</li>
        <li><b>対義語</b>は、意味が反対の言葉です: <i>careful</i>と<i>careless</i>。</li>
        <li><b>同形異義語</b>は、つづりが同じで、意味がちがう言葉です: 空をとぶ<i>bat</i>（コウモリ）と、野球の<i>bat</i>（バット）。</li>
      </ul>`,
    cam: cam('shades', 11, { az: -8, el: 8, dy: 0.2 }), lit: 'shToken', look: {}, scene: 'shades',
    fig: "wondered から knew まで",
  },
];

export const PLATES = {
  bdWord: { text: `${B.pre} + ${B.root} + ${B.suf} = ${B.word}: ${B.means}.`, facts: () => [['prefix', B.pre], ["もとの語", B.root], ['suffix', B.suf]] },
  pfRows: { text: "どの接頭辞も、もとの語にくっついて、意味をかえる。", facts: () => M.PREFIX.map(p => [p.pre, p.means]) },
  sfRows: { text: "どの接尾辞も、もとの語の後ろにくっつく。", facts: () => M.SUFFIX.map(s => [s.suf, s.means]) },
  rtRoot: { text: `${R.root}: ${R.from}で「${R.means}」という意味。`, facts: () => [['root', R.root], ['means', R.means]] },
  rtWords: { text: "スポークの上の言葉は、どれも同じ語根をもつ。", facts: s => { const w = M.GRAPH[M.spoke(s.c)]; return [['word', w.word], ['parts', `${w.part} + graph`], ['means', w.means]]; } },
  syWords: { text: "どの音節にも母音の音が1つ。赤い点が1つ。", facts: () => M.SYLL.map(p => [p.join(''), p.join('·')]) },
  cxSentence: { text: "赤い言葉が新しい言葉。青い言葉が手がかり。", facts: () => [["新しい言葉", M.CTX.words[M.CTX.unknown].replace(',', '')], ['clues', M.CTX.clues.map(k => M.CTX.words[k].replace('.', '')).join(', ')]] },
  cxClues: { text: "Loose rocks and slippery ice: 道がきけんだ。", facts: () => [['meaning', M.CTX.means]] },
  shSteps: { text: "1段ごとに、話す人の自信が強くなる。", facts: () => M.SURE.map((w, i) => [`step ${i + 1}`, w]) },
  shToken: { text: "えらんだ言葉が、Sam がどれくらい自信があるかを読む人に教える。", facts: s => [['word', M.SURE[M.step6(s.c)]]] },
};

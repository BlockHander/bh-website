// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The sentences come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ex = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;
const SENT = M.SENT.map(s => s[0]).join(' ');

export const PAGES = [
  {
    kicker: "第7章", title: "文法と決まり", sub: "品詞、時制、コンマ、引用符",
    body: `
      <p class="lede">文法は、単語が文の中でどう組み合わさるかです。表記のきまりは、大文字、句読点、つづりについての、みんなで決めたルールです。</p>
      ${ex(SENT)}
      <p>図では、この文の単語それぞれに、役割があります。名詞がいっしょにもち上がり、次に動詞、次に説明する単語がもち上がるのを見てください。</p>
      <p>役割を知ると、わかりやすくて正しい文を書けるようになります。</p>`,
    cam: cam('parts', 17, { az: -6, el: 6, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: "文を、単語ごとに",
  },
  {
    kicker: "7.1 · 3〜5年生", title: "品詞", sub: "単語それぞれの役割",
    body: `
      <p class="lede">文の中の単語は、どれも<b>品詞</b>です。品詞は、それぞれの役割をもつ、単語の種類です。</p>
      ${rows(["品詞", 'job', 'examples'], M.POS)}
      <p>「${SENT}」では、名詞は <i>dog</i>、<i>ball</i>、<i>yard</i>、動詞は <i>chased</i>、<i>quickly</i> は副詞、<i>across the yard</i> は<b>前置詞句</b>です。</p>
      <p><i>A</i>、<i>an</i>、<i>the</i> は<b>冠詞</b>で、形容詞の小さな仲間です。</p>`,
    cam: cam('parts', 17, { az: 6, el: 4, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: "役割ごとにもち上がる単語",
  },
  {
    kicker: "7.2 · 3〜5年生", title: "動詞の時制", sub: "動作がいつ起こるか",
    body: `
      <p class="lede">動詞の<b>時制</b>は、動作がいつ起こるかを示します：過去、現在、未来です。</p>
      ${rows(['', ...M.TIMES], M.TENSES)}
      <ul class="rules">
        <li><b>進行形</b>は、動作が続いていることを示します：“I was walking when it started to rain.”</li>
        <li><b>完了形</b>は、ある時までに動作が終わっていることを示します：“By noon, I had walked two miles.”</li>
      </ul>
      <p>よく使う動詞の多くは<b>不規則</b>です。過去形が <i>-ed</i> で終わりません。${M.IRREG.map(([a, b]) => `${a} → ${b}`).join(', ')}。</p>
      <p>時制は一定にしましょう。時間が本当にかわるときでなければ、物語の途中で、過去から現在にかえないようにします。</p>`,
    cam: cam('tense', 13, { az: -6, el: 4, dx: -1.2 }), lit: 'tnVerb', look: {}, scene: 'tense',
    fig: "walk、過去から未来へ",
  },
  {
    kicker: "7.3 · 3年生", title: "格・数・性の一致", sub: "主語と動詞、代名詞と、それがさす名詞",
    body: `
      <p class="lede">動詞は、主語に<b>一致</b>させなければなりません。主語が1つなら単数の動詞、2つ以上なら複数の動詞を使います。</p>
      ${rows(['subject', 'verb', "人数"], M.AGREE)}
      <p>コツ：現在形では、単数の主語の動詞は、たいてい <i>-s</i> で終わります。“The dog run<b>s</b>.” “The dog<b>s</b> run.”</p>
      <p><b>代名詞</b>も一致させます。代名詞は、それがさす名詞に合わせます：</p>
      ${M.PRONOUN.map(ex).join('')}
      <p><i>Her</i> は Maya（女の子1人）をさし、<i>their</i> は the kids（2人以上）をさします。</p>`,
    cam: cam('agree', 10, { az: 6, el: 4, dx: -0.4, dy: 0.4 }), lit: 'agVerb', look: {}, scene: 'agree',
    fig: "一致している主語と動詞",
  },
  {
    kicker: "7.4 · 3〜4年生", title: "重文と複文", sub: "考えをつなぐ、そして、ランオン文を避ける",
    body: `
      <p class="lede"><b>単文</b>には、主語が1つ、動詞が1つあります。<b>重文</b>は、コンマと接続詞で、2つの単文をつなぎます。</p>
      ${ex(`${M.A4}${M.JOIN4} ${M.B4}.`)}
      <p>つなぐことばは、<b>等位接続詞</b>です：${M.FANBOYS.join(', ')}。</p>
      <p><b>複文</b>は、<i>because</i>、<i>when</i>、<i>although</i> のようなことばで、1つだけでは成り立たない考えをつなぎます：</p>
      ${ex(M.COMPLEX)}
      <ul class="rules">
        <li><b>ランオン文</b>は、2つの文を、何もつなぐものなしにくっつけたものです：<i>${M.RUNON}</i></li>
        <li><b>断片</b>は、文の一部を、文全体のように書いたものです：<i>${M.FRAG}</i></li>
      </ul>`,
    cam: cam('compound', 11, { az: -6, el: 4, dy: 0.6 }), lit: 'cpJoin', look: {}, scene: 'compound',
    fig: "つながれた2つの文",
  },
  {
    kicker: "7.5 · 3〜5年生", title: "コンマ", sub: "読む人が間をとる場所",
    body: `
      <p class="lede"><b>コンマ</b>は、読む人にどこで間をとるかを伝え、考えがくっついてしまわないようにします。</p>
      ${rows(["コンマを使う", 'example'], M.COMMAS)}
      <p>リストの最後の <i>and</i> の前のコンマは、よくシリアル・コンマとよばれます。最後の2つの項目をはなすために、多くの書き手が使います。</p>`,
    cam: cam('commas', 11, { az: 6, el: 4, dy: 0.6 }), lit: 'cmCommas', look: {}, scene: 'commas',
    fig: "リストの中のコンマ",
  },
  {
    kicker: "7.6 · 3〜4年生", title: "引用符", sub: "言ったことを、そのまま示す",
    body: `
      <p class="lede"><b>引用符</b>は、話した人のことばを、そのまま囲みます。2つで1組です：1つは開き、1つはとじます。</p>
      ${rows(["発言者を示す部分が来る位置", 'example'], M.QUOTES)}
      <ul class="rules">
        <li>コンマとピリオドは、とじる引用符の<b>内がわ</b>に置きます。話した人のことばにふくまれる疑問符やびっくりマークも、同じです。</li>
        <li>引用は、大文字で始めます。</li>
        <li>ちがう人が話すたびに、新しい段落を始めます。</li>
      </ul>
      <p>短い作品（歌、詩、物語）の題名も、引用符に入れます。</p>`,
    cam: cam('quotes', 12, { az: -6, el: 4, dx: 0.4, dy: 0.4 }), lit: 'qtMarks', look: {}, scene: 'quotes',
    fig: "話したことばを囲む引用符",
  },
  {
    kicker: "7.7 · 3〜4年生", title: "まちがえやすい単語、大文字、所有格", sub: "読む人が気づく小さなこと",
    body: `
      <p class="lede">発音は同じでも、つづりがちがい、意味もちがう単語があります。意味で選びましょう。</p>
      ${rows(['word', 'means', 'example'], M.MIXED)}
      ${rows(['words', 'examples'], M.MORE_MIXED)}
      <ul class="rules">
        <li><b>大文字</b>は、文や名前の最初、そして題名の中の大事な単語に使います：<i>The Cat in the Hat</i>。</li>
        <li><b>所有格</b>は、だれのものかを示します：女の子1人の自転車は（<i>girl’s</i>）、2人の女の子の自転車は（<i>girls’</i>）。</li>
      </ul>`,
    cam: cam('mixed', 10.5, { az: 6, el: 4, dx: -0.4 }), lit: 'mxWords', look: {}, scene: 'mixed',
    fig: "There, their, they’re",
  },
];

export const PLATES = {
  psSentence: { text: "文：もち上がった単語は、同じ品詞。", facts: s => { const p = M.pos1(s.c); return [["今表示中", `${p}s`], ['words', M.SENT.filter(w => w[1] === p).map(w => w[0].replace('.', '')).join(', ')]]; } },
  tnLine: { text: "時間、過去から未来へ。", facts: () => M.TIMES.map((t, i) => [t, M.TENSES[0][i + 1]]) },
  tnVerb: { text: "動詞 walk の、それぞれの時制。", facts: s => { const [r, k] = M.tense2(s.c); return [['tense', `${M.TENSES[r][0]} ${M.TIMES[k]}`], ['verb', M.TENSES[r][k + 1]]]; } },
  agSubject: { text: "主語：文が、だれ、または何についてかを示す。", facts: s => [['subject', M.AGREE[M.agree3(s.c)][0]], ["人数", M.AGREE[M.agree3(s.c)][2]]] },
  agVerb: { text: "動詞は、主語に合わせてかわる。", facts: s => [['verb', M.AGREE[M.agree3(s.c)][1]]] },
  cpA: { text: "単文。", facts: () => [['sentence', M.A4]] },
  cpB: { text: "もう1つの単文。", facts: () => [['sentence', M.B4]] },
  cpJoin: { text: "コンマと接続詞が、2つをつなぐ。", facts: () => [["つなぎのことば", M.JOIN4.trim()], ['conjunctions', M.FANBOYS.join(', ')]] },
  cmList: { text: "3つのもののリスト。", facts: () => [['items', "apples, grapes, cheese"]] },
  cmCommas: { text: "リストの項目のあいだのコンマ。", facts: () => [['rule', M.COMMAS[0][0]]] },
  qtSpoken: { text: "話した人のことばそのまま。", facts: () => [['spoken', M.SPOKEN.join(' ')]] },
  qtMarks: { text: "引用符が、前後で開いてとじる。", facts: () => [['sentence', M.QUOTES[0][1]]] },
  mxSlots: { text: "3つの文。それぞれ、1つの単語が足りない。", facts: () => M.MIXED.map(([w, , e]) => [w, e]) },
  mxWords: { text: "発音が似た3つの単語。", facts: () => M.MIXED.map(([w, m]) => [w, m]) },
};

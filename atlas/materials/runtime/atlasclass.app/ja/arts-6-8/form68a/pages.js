// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Sections, chords and dates come from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第8章", title: "音楽のスタイルと形式", sub: "曲がどうつくられているか、そのスタイルはどこから来たか",
    body: `
      <p class="lede"><b>形式</b>は、曲の設計図です。曲の各部分と、それが出てくる順番のことです。</p>
      <p>音楽家は、各部分を文字でよびます。同じ音楽には同じ文字、新しい音楽には次の文字をつけます。「きらきら星」には3つの部分があります。</p>
      ${tbl(['section', 'words'], M.TW_FORM.map(l => [l, M.TW_WORDS[l]]))}
      <p>だから、その形式は<b>${M.TW_FORM.join(' ')}</b>です。最後にAがもどってくることで、曲が完結した感じになります。</p>
      ${listen(M.tokens(M.TW_FORM), { bpm: 140, text: "A B A" })}
      <p>形式を聞きとるとは、<b>くり返し</b>（何かがもどってくる）と<b>対照</b>（何か新しいものが出てくる）を聞きとることです。この章では、短い形式から曲全体へ、そして歴史の中の音楽のスタイルへと進みます。</p>
    `,
    cam: cam('open', 52, { dy: 2.4 }), lit: 'twinkleForm', look: {}, scene: 'open',
    fig: "A B Aとしての「きらきら星」",
  },
  {
    kicker: '8.1', title: "二部形式と三部形式", sub: "A B、そしてA B A",
    body: `
      <p class="lede">いちばん単純な2つの形式には、2つまたは3つの部分があります。</p>
      ${tbl(['form', 'letters', "何が起こるか"], M.FORMS.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p><b>二部</b>形式は、問いと答えのように感じられます。各部分はよくくり返されます：A A B B。</p>
      <p><b>三部</b>形式は、サンドイッチのようです。対照的なBが、2枚のAのあいだにあります。多くの子守歌、メヌエット、ポップスのバラードが三部形式です。</p>
      <p>区別するには、終わりに耳をすませましょう。最初の音楽はもどってきますか。</p>
    `,
    cam: cam('binary', 40, { dy: 3.2 }), lit: 'f_ternary', look: {}, scene: 'binary',
    fig: "二部と三部",
  },
  {
    kicker: '8.2', title: "ロンドと、主題と変奏", sub: "もどってくる主題、変わっていく主題",
    body: `
      <p class="lede">より長い2つの形式は、1つの主な主題を中心にできています。</p>
      ${tbl(['form', 'letters', "何が起こるか"], M.LONG.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p><b>ロンド</b>では、Aがコーラスのような主題で、何度ももどってきます。BとCは寄り道です。</p>
      <p><b>主題と変奏</b>では、主題が示され、そのあと変化を加えてくり返されます。新しいリズム、装飾、短調、新しい楽器。その下にある旋律は、それでも聞き分けられます。モーツァルトは、「きらきら星」の旋律による12の変奏曲（K. 265、1781〜82年ごろ）を書きました。</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.TW.A.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: "主題、最初の1行" })}
      ${score({ clef: 'treble', time: '4/4', notes: `${M.VARIATION.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: "8分音符による変奏（この本のために書いたもの）" })}
    `,
    cam: cam('rondo', 56, { dy: 3.2 }), lit: 'variations', look: {}, scene: 'rondo',
    fig: "ロンドと、1組の変奏",
  },
  {
    kicker: '8.3', title: "ヴァースとコーラス", sub: "ほとんどのポピュラー音楽の形式",
    body: `
      <p class="lede">ほとんどのポップ、ロック、カントリー、ヒップホップの曲は、<b>ヴァース・コーラス形式</b>を使います。</p>
      ${tbl(['section', "それは何か"], Object.entries(M.KINDS).map(([, d]) => d.split(': ')))}
      <p>典型的な順番：${M.SONG.map(s => s[0]).join(', ')}。コーラスは ${M.choruses} 回出てくるので、みんなが覚えて、いっしょに歌う部分になります。</p>
      <p>ヴァースは音楽を共有しながら、新しい言葉で物語を語ります。ブリッジが対照をもたらすので、最後のコーラスが新鮮に感じられます。イントロとアウトロをのぞくと、この曲は文字で ${M.SONG.map(s => s[1] === 'V' ? 'A' : s[1] === 'C' ? 'B' : s[1] === 'B' ? 'C' : '').filter(Boolean).join(' ')} です。</p>
    `,
    cam: cam('song', 66, { dy: 2.6 }), lit: 'songForm', look: {}, scene: 'song',
    fig: "ヴァース・コーラスの曲",
  },
  {
    kicker: '8.4', title: "12小節のブルース", sub: "何千もの曲の背後にある1つのコード進行",
    body: `
      <p class="lede"><b>ブルース</b>は、1800年代後半から1900年代前半のアメリカ南部で、アフリカ系アメリカ人の労働歌とスピリチュアルから生まれました。最も有名な形式は、<b>12小節ブルース</b>で、たった3つのコードでできた12の小節（バー）です。</p>
      ${tbl(['line', 'bars', 'chords'], [0, 1, 2].map(r => [`${r + 1}`, `${r * 4 + 1}–${r * 4 + 4}`, M.BLUES.slice(r * 4, r * 4 + 4).join(' ')]))}
      <p>${M.BLUES.length} 小節のうち、Iが ${M.bars('I')}、IVが ${M.bars('IV')}、Vが ${M.bars('V')} をしめます。歌詞も、行にそっていることが多く、1行が歌われ、くり返され、それに答えます。</p>
      <p>ジャズ、ロックンロール、リズム・アンド・ブルースは、すべてここから育ちました。初期のロックンロールの曲は、この12小節の型を何度も使いました。</p>
      ${listen(M.bluesTokens(), { bpm: 160, text: "ハ長調の12小節ブルース" })}
    `,
    cam: cam('blues', 54, { dy: 4.6 }), lit: 'blues', look: {}, scene: 'blues',
    fig: "12小節、3つのコード",
  },
  {
    kicker: '8.5', title: "時代をこえたスタイル", sub: "時代とジャンル",
    body: `
      <p class="lede"><b>スタイル</b>や<b>ジャンル</b>は、楽器、リズム、形式、そしてそれがつくられた対象の人びとといった特徴を共有する、音楽の仲間です。</p>
      ${tbl(["西洋クラシック音楽の時代", 'about', 'composers'], M.ERAS.map(([n, a, b, w]) => [n, `${a}–${b === 2000 ? 'today' : b}`, w]))}
      ${tbl(["ポピュラー音楽のスタイル", "生まれた時期", 'where'], M.GENRES.map(([n, y, p]) => [n, n === 'the blues' ? "1800年代後半〜1900年代前半" : n === 'jazz' ? "1900年代前半" : `${Math.floor(y / 10) * 10}s`, p]))}
      <p>どの文化にも、それぞれの伝統があります。インドネシアのドラのガムラン楽団、メキシコのマリアッチ、西アフリカのトーキング・ドラム。知らない音楽に出会ったら、たずねてみましょう。だれがつくったのか、どんな機会のためか、どんな楽器、リズム、形式を使っているのか。</p>
    `,
    cam: cam('eras', 76, { dy: 2.2 }), lit: 'genres', look: {}, scene: 'eras',
    fig: "時代とジャンル",
  },
];

export const PLATES = {
  twinkleForm: { text: "区分けされた「きらきら星」。", facts: () => [['form', M.TW_FORM.join(' ')], ['sections', `${M.TW_FORM.length}`]] },
  ...Object.fromEntries(M.FORMS.map(([n, ls, d]) => [`f_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)}形式：${d}。`, facts: () => [['letters', ls.join(' ')]] }])),
  rondoForm: { text: "ロンド形式：新しい部分のあいだに、Aの主題がもどってくる。", facts: () => [['letters', M.RONDO.join(' ')], ["Aが聞こえる回数", `${M.RONDO.filter(l => l === 'A').length}`]] },
  variations: { text: "主題と変奏：主題と、それを変えた版。", facts: () => [['letters', M.VARS.join(' ')], ['variations', `${M.VARS.length - 1}`]] },
  songForm: { text: "ヴァース・コーラスの曲。各部分は、続く長さに合わせて描かれている。", facts: s => { const [n, k] = M.SONG[M.songAt(s).k]; return [['now', n], ['is', M.KINDS[k].split(': ')[1]]]; } },
  blues: { text: "12小節ブルース：4小節の3つの行。", facts: s => { const k = M.barAt(s).k; return [['bar', `${k + 1} of ${M.BLUES.length}`], ['chord', M.BLUES[k]]]; } },
  eras: { text: "西洋クラシック音楽の時代。年代は区切りのよい数字にしてある。", facts: () => M.ERAS.map(([n, a, b]) => [n, `${a}–${b === 2000 ? 'today' : b}`]) },
  genres: { text: "4つのポピュラー音楽のスタイルと、それぞれが生まれた大体の時期。", facts: () => M.GENRES.map(([n, , p]) => [n, p]) },
};

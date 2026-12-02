// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes and counts come from model.js (and ../theory.js); every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T, sh } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const bar = tune => { let b = 0; return tune.map(([n, d], i) => { const t = (b > 0 && b % 4 === 0 ? '| ' : '') + n + { 0.5: 'e', 1: 'q', 1.5: 'q.', 2: 'h' }[d]; b += d; return t; }).join(' '); };

export const PAGES = [
  {
    kicker: "第7章", title: "旋律・和声・テクスチュア", sub: "旋律、その下にあるもの、そして層の積み重なり方",
    body: `
      <p class="lede"><b>旋律</b>は、1つずつの音の線を、続けて聞いて曲として感じるものです。口ずさむ部分です。</p>
      <p>これは、ベートーヴェンの交響曲第9番（1824年）の「歓喜の歌」の主題です。その音をなぞって線を引くと、<b>輪郭</b>、つまりその形が見えます。のぼり、下り、またのぼって、落ち着きます。</p>
      ${score({ clef: 'treble', time: '4/4', notes: bar(M.ODE), play: true, bpm: 110, label: "ハ長調の「歓喜の歌」" })}
      <p>旋律は、音楽の文にあたる<b>フレーズ</b>にまとめられます。これは ${M.beats(M.ODE) / 4} 小節の1つのフレーズで、息つぎをするように、${sh(M.ODE.at(-1)[0])} で休んで終わります。</p>
      <p>この章は、旋律と、それをむすぶものについてです。<b>和声</b>（旋律の下の和音）、<b>テクスチュア</b>（同時に鳴る層の数）、<b>音色</b>（それぞれの音の色）です。</p>
    `,
    cam: cam('melody', 72, { dx: 0, dy: 3 }), lit: 'contour', look: {}, scene: 'melody',
    fig: "「歓喜の歌」の輪郭",
  },
  {
    kicker: '7.1', title: "順次進行と跳躍", sub: "旋律の動き方",
    body: `
      <p class="lede">旋律は、1つの音から次の音へ、<b>くり返す</b>か、<b>順次進行</b>（次の音名へ）で動くか、<b>跳躍</b>（1つ以上をとばす）するかです。</p>
      ${tbl(['tune', 'repeats', 'steps', 'leaps'], [["「歓喜の歌」", M.countOf(M.ODE, 'repeat'), M.countOf(M.ODE, 'step'), M.countOf(M.ODE, 'leap')], ["「きらきら星」", M.countOf(M.TWINKLE, 'repeat'), M.countOf(M.TWINKLE, 'step'), M.countOf(M.TWINKLE, 'leap')]])}
      <p>ほとんど順次進行で動く旋律は<b>順次進行的</b>とよばれ、なめらかで歌いやすいです。跳躍が多い旋律は<b>跳躍進行的</b>で、はずむようで劇的です。</p>
      <p>「きらきら星」は、${sh(M.TWINKLE[1][0])} から ${sh(M.TWINKLE[2][0])} への ${M.biggestLeap(M.TWINKLE)}度の跳躍で始まり、そのあと順次進行で歩いて下りてきます。跳躍のあとには、反対向きの順次進行がくることが多く、旋律のつり合いをとります。</p>
      ${listen(M.tokens(M.TWINKLE), { bpm: 110, text: "「きらきら星」" })}
    `,
    cam: cam('steps', 52, { dy: 3.2 }), lit: 'twinkle', look: {}, scene: 'steps',
    fig: "順次進行と跳躍",
  },
  {
    kicker: '7.2', title: "和声", sub: "旋律の下の和音",
    body: `
      <p class="lede"><b>和声</b>は、2つ以上の音が同時に鳴ることと、旋律の下で和音がどう動くかです。</p>
      <p>「きらきら星」は、第6章の3つの主要和音、I、IV、Vだけで和声づけできます。どの旋律の音も、その下の和音に属しています。</p>
      ${tbl(['chord', 'notes'], Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]))}
      <p>なめらかにとけ合う音は<b>協和</b>です。ぶつかって、先へ進みたがる音は<b>不協和</b>です。不協和は悪いものではありません。緊張を生み、協和への<b>解決</b>は、たどり着いたように感じられます。</p>
      ${listen(`${M.tokens(M.TWINKLE)} ||| ${M.harmonyTokens()}`, { bpm: 100, text: "旋律と和音をいっしょに" })}
    `,
    cam: cam('harmony', 50, { dx: 0.5, dy: 3 }), lit: 'chords', look: {}, scene: 'harmony',
    fig: "「きらきら星」の下の和音",
  },
  {
    kicker: '7.3', title: "質感", sub: "いくつの層か、そしてそれらがどう関係するか",
    body: `
      <p class="lede">音楽で<b>テクスチュア</b>とは、音の層がどう組み合わさっているかです。主な種類は3つあります。</p>
      ${tbl(['texture', "聞こえるもの", 'example'], M.TEXTURES.map(([n, d], i) => [n, d, ["1人で歌う", "ギターで和音をかき鳴らしながら歌う歌い手", "輪唱：どの声も、それぞれが自分の線"][i]]))}
      <p>輪唱の「Row, Row, Row Your Boat」では、${M.ROUND_VOICES} つのグループが同じ旋律を歌い、それぞれが前のグループより ${M.ROUND_WAIT} 小節おくれて始まります。どの声も完全な旋律なので、テクスチュアはポリフォニーです。</p>
      ${listen(M.ROW, { bpm: 150, text: "1つの声" })} ${listen(M.round(), { bpm: 150, text: `${M.ROUND_VOICES} 声部の輪唱` })}
      <p>うすいテクスチュアは、すっきり単純に聞こえ、あついテクスチュアは、豊かでにぎやかに聞こえます。作曲家は、新しい部分の目印として、よくテクスチュアを変えます。</p>
    `,
    cam: cam('texture', 58, { dx: 3, dy: 4 }), lit: 'tex_polyphonic', look: {}, scene: 'texture',
    fig: "1層、2層、3層",
  },
  {
    kicker: '7.4', title: "音色", sub: "音の色",
    body: `
      <p class="lede"><b>音色</b>（英語では timbre）は、同じ音を同じ大きさで演奏しても、フルートとトランペットがちがって聞こえる理由です。</p>
      <p>オーケストラの楽器は、音の出し方によって、4つの仲間に分かれます。</p>
      ${tbl(['family', "音の出し方", 'instruments'], M.FAMILIES.map(([n, eg], i) => [n, ["弓や指で弦をふるわせる", "穴や、リード（ふるえる薄い板）に空気をふきこむ", "奏者のくちびるが、カップ形のマウスピースの中でふるえる", "たたく、ふる、こする"][i], eg]))}
      <p>この図は、それぞれの単純化した波を描きます。なめらかな波は、澄んでやわらかく聞こえ、するどいギザギザの多い波は、明るくビリビリと聞こえます。</p>
      ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'flute', text: "フルート" })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'trumpet', text: "トランペット" })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'strings', text: "糸" })}
    `,
    cam: cam('timbre', 50, { dy: 3.4 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: "4つの楽器グループ、4つの波",
  },
];

export const PLATES = {
  staff7: { text: "ト音記号の五線譜。", facts: () => [['lines', '5']] },
  ode: { text: "「歓喜の歌」の主題、ハ長調。", facts: () => [['notes', `${M.ODE.length}`], ['beats', `${M.beats(M.ODE)}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`]] },
  contour: { text: "輪郭（コンター）：音をつなぐ線で、旋律の形を示す。", facts: () => { const [lo, hi] = M.range(M.ODE); return [['lowest', T.show(M.ODE.find(([n]) => T.midi(n) === lo)[0])], ['highest', T.show(M.ODE.find(([n]) => T.midi(n) === hi)[0])]]; } },
  odeSteps: { text: "「歓喜の歌」を、音の高さと時間で表したもの。", facts: () => [['steps', `${M.countOf(M.ODE, 'step')}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`], ['repeats', `${M.countOf(M.ODE, 'repeat')}`]] },
  twinkle: { text: "「きらきら星」を、音の高さと時間で表したもの。", facts: () => [['steps', `${M.countOf(M.TWINKLE, 'step')}`], ['leaps', `${M.countOf(M.TWINKLE, 'leap')}`], ["最大の跳躍", `${M.biggestLeap(M.TWINKLE)}度`]] },
  tune: { text: "旋律。音1つにつきブロック1つ、高いブロックほど高い音。", facts: () => [['notes', `${M.TWINKLE.length}`]] },
  chords: { text: "旋律の下の和音：I、IV、V。", facts: () => Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]) },
  ...Object.fromEntries(M.TEXTURES.map(([n, d, l]) => [`tex_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)}: ${d}.`, facts: () => [["図の中の層", `${l}`]] }])),
  ...Object.fromEntries(M.FAMILIES.map(([n, eg]) => [`fam_${n}`, { text: `${n}。`, facts: () => [['includes', eg]] }])),
  wave: { text: "各楽器グループの音の波を単純にしたもの：フルートはなめらか、金管はするどい。", facts: s => [['family', M.FAMILIES[M.famAt(s).k][0]]] },
};

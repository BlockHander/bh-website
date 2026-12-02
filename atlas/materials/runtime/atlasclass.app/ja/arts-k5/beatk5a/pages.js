// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every beat, value and tempo comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const beats = n => `${n} beat${n === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;
const BUNS_SCORE = "E4q D4q C4h | E4q D4q C4h | C4e C4e C4e C4e D4e D4e D4e D4e | E4q D4q C4h";
const BUNS_WORDS = ["温", 'cross', 'buns,', 'hot', 'cross', 'buns,', "1 個", 'a', 'pen-', 'ny,', 'two', 'a', 'pen-', 'ny,', 'hot', 'cross', 'buns'];

export const PAGES = [
  {
    kicker: "第5章", title: "拍とリズム", sub: "一定の拍と、その上にのる長い音・短い音",
    body: `
      <p class="lede">音楽は時間の中を進みます。ほとんどの曲の下には、一定の<b>拍</b>があります。</p>
      <p>聞いてみましょう。太鼓は、1拍ごとに1回たたきます。1分間に${M.BPM}回です。いっしょにひざをたたいてみましょう。</p>
      ${listen(Array(8).fill('C5q').join(' '), { bpm: M.BPM, text: "拍をならす" })}
      <p>この章では、拍、リズム、音符と休符の読み方、拍のまとまり、速い・おそいを学びます。</p>`,
    cam: cam('open', 34, { dx: 0.6, dy: 0.2, el: 8 }), lit: 'beats', look: {}, scene: 'open',
    fig: "一定の拍",
  },
  {
    kicker: "5.1 · K〜2年生", title: "拍", sub: "心臓の鼓動のように一定",
    body: `
      <p class="lede"><b>拍</b>は、音楽の中で感じる一定のリズムです。</p>
      <p>拍は、同じ間かくでずっと続きます。心臓の鼓動や、時計のカチカチと同じです。手をたたいたり、たたいたり、行進したりできます。</p>
      <p><b>メトロノーム</b>は、一定の拍をきざみます。1拍ごとに1回ふれます。ここでは1分間に${M.BPM}拍にしてあります。</p>
      <p>拍は、よく4つずつ数えます：1、2、3、4、1、2、3、4。</p>`,
    cam: cam('beat', 32, { dx: -0.4, dy: 0.2 }), lit: 'steady', look: {}, scene: 'beat',
    fig: "メトロノームと拍",
  },
  {
    kicker: "5.2 · K〜2年生", title: "リズム", sub: "拍の上にのる長い音と短い音",
    body: `
      <p class="lede"><b>リズム</b>は、音楽の中の長い音と短い音のならび方です。</p>
      <p>拍に合わせて「Hot cross buns」と言ってみましょう。「Hot」と「cross」は、それぞれ1拍です。「Buns」はもっと長く、${beats(M.VAL.h)}続きます。</p>
      <p>拍は一定です（青）。リズムは かわります（赤）。ぜんぶで${M.total(M.BUNS)}拍になります。</p>
      ${score({ clef: 'treble', time: '4/4', notes: BUNS_SCORE, under: BUNS_WORDS, play: true, bpm: 100, label: "「Hot Cross Buns」：E D C、E D C、そのあと速い音が8つ、そしてE D C" })}
      <p>歌のことばは、たいていリズムにそっています。ことばに合わせて手をたたくと、リズムをたたいていることになります。</p>`,
    cam: cam('rhythm', 30, { dy: 0.2 }), lit: 'words', look: {}, scene: 'rhythm',
    fig: "拍の上の「Hot cross buns」",
  },
  {
    kicker: "5.3 · 1〜3年生", title: "音符と休符", sub: "それぞれの音の長さ",
    body: `
      <p class="lede">音符の形は、音の長さをあらわします。</p>
      <ul class="rules">
        <li><b>4分音符</b>は${beats(M.VAL.q)}の長さです。「ta」と言います。</li>
        <li>2つの<b>8分音符</b>で1拍を分けます。1つは半拍の長さです。「ti-ti」と言います。</li>
        <li><b>2分音符</b>は${beats(M.VAL.h)}の長さです。</li>
        <li><b>全音符</b>は${beats(M.VAL.w)}の長さです。</li>
        <li><b>4分休符</b>は、${beats(1)}の無音です。</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q C5e C5e C5h | C5q rq C5h | C5w", play: true, bpm: M.BPM, label: "4分音符、8分音符2つ、2分音符；4分音符、4分休符、2分音符；全音符" })}
      <p>休符もリズムの一部です。だれも演奏していなくても、拍は進み続けています。</p>`,
    cam: cam('notes', 30, { dy: 0.4 }), lit: 'eighths', look: {}, scene: 'notes',
    fig: "5つの音符、それぞれの拍の上に",
  },
  {
    kicker: "5.4 · 2〜4年生", title: "拍のまとまり", sub: "小節、小節線、拍子",
    body: `
      <p class="lede">拍はまとまりになっています。まとまりの最初の拍が<b>強い</b>拍です。</p>
      <p>楽譜では、<b>小節線</b>が音楽を<b>小節</b>に区切ります。1つの小節に、1つのまとまりが入ります。</p>
      <p><b>4/4</b>拍子では、1小節に${M.METERS[0][0]}拍あります：強、弱、弱、弱。行進曲は4拍子が多いです。</p>
      <p><b>3/4</b>拍子では、${M.METERS[1][0]}です：強、弱、弱。ワルツは3拍子です。</p>
      ${listen(Array.from({ length: 8 }, (_, i) => i % 4 ? 'C5q' : "C5q>").join(' '), { bpm: 120, text: "4/4をならす" })}
      ${listen(Array.from({ length: 9 }, (_, i) => i % 3 ? 'C5q' : "C5q>").join(' '), { bpm: 120, text: "3/4をならす" })}
      <p>拍子記号の上の数字は、1小節に何拍あるかをあらわします。</p>`,
    cam: cam('meter', 32, { dy: -0.4 }), lit: 'three', look: {}, scene: 'meter',
    fig: "4つのまとまりと3つのまとまり",
  },
  {
    kicker: "5.5 · K〜3年生", title: "速い、おそい", sub: 'tempo',
    body: `
      <p class="lede"><b>テンポ</b>は、拍の速さ、おそさのことです。</p>
      <p>音楽家は、テンポを1分間の拍数で数えます。数が大きいほど、拍は速くなります。</p>
      <ul class="rules">${M.TEMPI.map(([t, m, b]) => `<li><b><i>${t[0].toUpperCase() + t.slice(1)}</i></b>：${m}、1分間に約${b}拍</li>`).join('')}</ul>
      <p>${M.RUN}秒間に、おそいメトロノームは${M.beatsIn(M.TEMPI[0][2], M.RUN)}回、速いメトロノームは${M.beatsIn(M.TEMPI[2][2], M.RUN)}回ふれます。</p>
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 60, text: "「Hot cross buns」、おそく" })}
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 160, text: "「Hot cross buns」、速く" })}
      <p>同じ曲を、速くもおそくもできます。速いテンポは、楽しくも、いそがしくも感じます。おそいテンポは、おだやかにも、悲しくも感じます。</p>`,
    cam: cam('tempo', 30, { dy: -0.6 }), lit: 'allegro', look: {}, scene: 'tempo',
    fig: "Largo、andante、allegro",
  },
];

// breakdowns, one per assembly in world.js
const val = (v, more) => ({ text: more, facts: () => [['lasts', v === 'e' ? "1つにつき半拍" : v === 'r' ? "1拍ぶんの休み" : beats(M.VAL[v])]] });
export const PLATES = {
  drum: { text: "1拍ごとに1回たたきます。", facts: () => [["1分間の拍数", `${M.BPM}`]] },
  beats: { text: "ブロック1つが1拍です。赤いブロックが今の拍です。", facts: s => [['beat', `8つのうち${M.beatAt(s.c).b % 8 + 1}`]] },
  metronome: { text: "1拍ごとに1回ふれます。", facts: () => [["1分間の拍数", `${M.BPM}`], ["1拍", `${M.BEAT} s`]] },
  steady: { text: "一定：どの拍も、同じ間かくです。", facts: s => [['count', `${M.beatAt(s.c).b % 4 + 1}`]] },
  beatRow: { text: "拍は、ことばの下で一定に続きます。", facts: () => [['beats', `${M.total(M.BUNS)}`]] },
  words: { text: "長い音と短い音：ことばのリズム。", facts: () => [["短い（1拍）", `${M.BUNS.filter(b => b[1] === 'q').length}`], ["長い（2拍）", `${M.BUNS.filter(b => b[1] === 'h').length}`]] },
  playhead: { text: "歌の今のところ。", facts: s => [['beat', `${M.beatAt(s.c).b % M.total(M.BUNS) + 1}`]] },
  quarter: val('q', "4分音符：「ta」。"),
  eighths: val('e', "1拍の中に8分音符が2つ：「ti-ti」。"),
  half: val('h', "2分音符：2拍のばします。"),
  rest: val('r', "4分休符：1拍の休み。"),
  whole: val('w', "全音符：4拍のばします。"),
  playhead2: { text: "1拍ずつ、いっしょに数えます。", facts: () => [["ぜんぶで何拍か", `${M.READ_BEATS}`]] },
  four: { text: "4/4：1小節に4拍。", facts: () => [['strong', "1拍め"], ['weak', "2、3、4拍め"]] },
  three: { text: "3/4：1小節に3拍。", facts: () => [['strong', "1拍め"], ['weak', "2、3拍め"]] },
  ...Object.fromEntries(M.TEMPI.map(([t, m, b]) => [t, { text: `${t[0].toUpperCase() + t.slice(1)}: ${m}.`, facts: () => [["1分間の拍数", `${b}`], [`${M.RUN}秒間の拍数`, `${M.beatsIn(b, M.RUN)}`]] }])),
};

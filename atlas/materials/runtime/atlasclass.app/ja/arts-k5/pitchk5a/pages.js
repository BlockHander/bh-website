// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every tune and note comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const sh = n => T.show(n, false);
// a tune as score tokens, with a bar line every 4 beats
const bars = tn => tn.map(o => o.n + o.d + ((o.t + o.len) % 4 === 0 && o.t + o.len < 16 ? ' |' : '')).join(' ');
const q = ns => ns.map(n => n + 'q').join(' ');

export const PAGES = [
  {
    kicker: "第6章", title: "音の高さと旋律", sub: "高い、低い、上がる、下がる、ステップとジャンプ",
    body: `
      <p class="lede">どんな音楽の音にも、<b>音の高さ</b>があります。どれくらい高いか、低いかです。</p>
      <p><b>旋律</b>は、音の高さが、1つずつならんだものです。歌ったり、ハミングしたりする、曲の部分です。</p>
      <p>図は、「Twinkle, Twinkle, Little Star」を点でえがいています。高い点ほど、高い音です。赤い線が、点をむすびます。</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.TWINKLE), under: M.TWINKLE_WORDS, play: true, bpm: 100, label: "Twinkle, Twinkle, Little Star：C C G G A A G、F F E E D D C" })}`,
    cam: cam('open', 32, { dy: -0.2, el: 8 }), lit: 'tuneLine', look: {}, scene: 'open',
    fig: "点であらわした旋律",
  },
  {
    kicker: "6.1 · K〜1年生", title: "高い音と低い音", sub: 'pitch',
    body: `
      <p class="lede"><b>音の高さ</b>は、音がどれくらい高いか、低いかです。</p>
      <p>鳥のさえずりは高い音です。大きな太鼓のドンという音は低い音です。</p>
      <p>木琴では、<b>短い</b>音板は<b>高い</b>音、<b>長い</b>音板は<b>低い</b>音です。ここには、${M.BARS.length}つの音板があります。${sh(M.BARS[0])}から、次の${sh(M.BARS.at(-1))}まで、のぼっていきます。</p>
      ${listen(q(M.STRIKES), { bpm: 120, text: "音板を上がって、また下がる" })}
      <p>大きい楽器は、たいてい、小さい楽器より低い音が出ます：チューバはトランペットより低く、チェロはバイオリンより低い音です。</p>`,
    cam: cam('high', 30, { dy: 0.2, el: 10 }), lit: 'xylo', look: {}, scene: 'high',
    fig: "短い音板ほど、高い音",
  },
  {
    kicker: "6.2 · 1〜2年生", title: "旋律は動く", sub: "上がる、下がる、同じ",
    body: `
      <p class="lede">旋律は、1つの音から次の音へ、<b>上がる</b>か、<b>下がる</b>か、<b>同じ</b>かです。</p>
      <p>「Mary Had a Little Lamb」を歌ってみましょう。はじめは下がります：${M.MARY.slice(0, 3).map(o => sh(o.n)).join(', ')}。そのあと、また上がります。そのあと、1つの音をくり返します：${M.MARY.slice(4, 7).map(o => sh(o.n)).join(', ')}。</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.MARY), under: M.MARY_WORDS, play: true, bpm: 100, label: "Mary Had a Little Lamb：E D C D E E E、D D D、E G G" })}
      <p>音が上がったり下がったりしてつくる形が、旋律の<b>輪郭</b>です。赤い線がそれをえがきます。</p>
      <p>輪郭は、手でも見せられます。高い音は手を高く、低い音は手を低くします。</p>`,
    cam: cam('contour', 34, { dy: 0.2 }), lit: 'contour', look: {}, scene: 'contour',
    fig: "曲の輪郭",
  },
  {
    kicker: "6.3 · 2〜3年生", title: "五線", sub: "5本の線、4つの間",
    body: `
      <p class="lede">音楽は、<b>五線</b>にかきます。五線は、${M.LINES.length}本の線と、${M.SPACES.length}つの間でできています。</p>
      <p>音符は、<b>線の上</b>（線が音符を通る）か、<b>間</b>（2本の線のあいだ）にあります。五線の高いところにあるほど、音は高くなります。</p>
      <p>はじめにある<b>ト音記号</b>が、音の名前を教えてくれます。下から：</p>
      <ul class="rules">
        <li>線：<b>${M.LINES.map(sh).join(' ')}</b>、「Every Good Boy Does Fine」。</li>
        <li>間：<b>${M.SPACES.map(sh).join(' ')}</b>、FACE（顔）とつづります。</li>
      </ul>
      ${score({ clef: 'treble', notes: q(M.LINES) + ' | ' + q(M.SPACES), under: M.WALK.map(sh), play: true, bpm: 90, label: "線の音 E G B D F、そして間の音 F A C E" })}
      <p>音楽は、AからGまでの7つの文字を使い、そのあと、また始まります。</p>`,
    cam: cam('staff', 30, { dy: 0.2 }), lit: 'walker', look: {}, scene: 'staff',
    fig: "線と間",
  },
  {
    kicker: "6.4 · 2〜4年生", title: "ステップ、スキップ、ジャンプ", sub: "旋律がどれだけ動くか",
    body: `
      <p class="lede">旋律は、少しだけ動くことも、大きく動くこともあります。</p>
      <ul class="rules">
        <li><b>ステップ</b>は、すぐとなりの音へ進みます：線から間、または間から線。${sh(M.MOVES[0][1])}から${sh(M.MOVES[0][2])}は、ステップです。</li>
        <li><b>スキップ</b>は、1つの音をとびこえます：線から線、または間から間。${sh(M.MOVES[1][1])}から${sh(M.MOVES[1][2])}は、スキップです。</li>
        <li><b>ジャンプ</b>は、もっと遠くへとびます。${sh(M.MOVES[2][1])}から${sh(M.MOVES[2][2])}へ上がるのは、ジャンプです。</li>
      </ul>
      ${score({ clef: 'treble', notes: M.MOVES.map(([, a, b]) => `${a}h ${b}h`).join(' | '), under: M.MOVES.flatMap(([k]) => [k, '']), play: true, bpm: 90, label: "ステップ：EからF、スキップ：EからG、ジャンプ：EからC" })}
      <p>多くの曲は、ほとんどステップで動き、ところどころのスキップやジャンプが、おどろきをつくります。</p>`,
    cam: cam('steps', 32, { dy: 0.2 }), lit: 'skip', look: {}, scene: 'steps',
    fig: "ステップ、スキップ、ジャンプ",
  },
  {
    kicker: "6.5 · 3〜5年生", title: "目盛り", sub: "ドレミ",
    body: `
      <p class="lede"><b>音階</b>は、階段のように、順番にならんだ音のセットです。</p>
      <p>これは、ハ長調の音階です：${M.SCALE.map(sh).join(' ')}。歌うときは、それぞれの段を<b>${M.SOLFA.join(' ')}</b>とよびます。</p>
      ${score({ clef: 'treble', notes: q(M.SCALE), under: M.SOLFA, play: true, bpm: 100, label: "ハ長調の音階：do re mi fa sol la ti do" })}
      <p>最初の音<b>ド（do）</b>は、家のように感じられます。多くの旋律は、ここで終わります。「Twinkle」も「Mary Had a Little Lamb」も、最後まで歌うと、どちらも${sh(M.SCALE[0])}、つまりドで終わります。</p>
      <p>音階の最後の音は、また「ド」で、${M.SOLFA.length - 1}段高いところにあります：同じ文字で、<b>オクターブ</b>上です。</p>`,
    cam: cam('scale', 26, { dy: -0.4, el: 14 }), lit: 'climber', look: {}, scene: 'scale',
    fig: "ドからドへ",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  melody: { text: "旋律：音が、1つずつ続く。", facts: () => [['notes', `${M.TWINKLE.length}`], ['lowest', sh('C4')], ['highest', sh('A4')]] },
  tuneLine: { text: "線が音をむすぶ：上がる、下がる、上がる。", facts: s => { const k = M.at(M.TWINKLE, s.c); return [['now', sh(M.TWINKLE[Math.max(k, 0)].n)]]; } },
  xylo: { text: "短い音板は高い音、長い音板は低い音。", facts: () => [['bars', `${M.BARS.length}`], ['from', sh(M.BARS[0])], ['to', sh(M.BARS.at(-1))]] },
  mallet: { text: "1拍ごとに1回たたく。", facts: s => [['struck', sh(M.STRIKES[M.strikeAt(s.c)])]] },
  staff62: { text: "五線の高いところほど、高い音。", facts: () => [['lines', '5'], ['spaces', '4']] },
  mary: { text: "「Mary Had a Little Lamb」：下がる、上がる、そして同じ。", facts: () => [['notes', `${M.MARY.length}`], ['beats', '16']] },
  contour: { text: "輪郭：旋律がつくる形。", facts: s => { const k = M.at(M.MARY, s.c); return [['now', sh(M.MARY[Math.max(k, 0)].n)], ['move', k > 0 ? M.way(M.move(M.MARY[k - 1].n, M.MARY[k].n)) : 'start']]; } },
  staff63: { text: "5本の線と4つの間。", facts: () => [['lines', M.LINES.map(sh).join(' ')], ['spaces', M.SPACES.map(sh).join(' ')]] },
  walker: { text: "1つの音が、線を上がり、そして間を上がる。", facts: s => { const n = M.WALK[M.walkAt(s.c)]; return [['note', sh(n)], ['on', M.LINES.includes(n) ? "1本の線" : "間"]]; } },
  staff64: { text: "どの動きも、いちばん下の線、Eから始まる。", facts: () => [['start', sh('E4')]] },
  ...Object.fromEntries(M.MOVES.map(([k, a, b]) => [k, { text: `${k}：${sh(a)}から${sh(b)}。`, facts: () => [["進んだ音名の数", `${M.move(a, b)}`]] }])),
  keys: { text: "CからCまでの白い鍵盤。", facts: () => [['keys', `${M.SCALE.length}`]] },
  stairs: { text: "音階：音の階段。", facts: () => [["上がる段数", `${M.SCALE.length - 1}`]] },
  climber: { text: "ドからドへ上がって、家にもどる。", facts: s => { const k = M.climbAt(s.c); return [['now', `${M.SOLFA[k]} (${sh(M.SCALE[k])})`]]; } },
};

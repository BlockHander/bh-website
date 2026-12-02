// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every song and section comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
// a melody written as measures of four beats: barlines put back between the model's notes
const bars = src => { const out = []; let t = 0; for (const tok of src.split(' ')) { if (t && t % 4 === 0) out.push('|'); out.push(tok); t += { w: 4, h: 2, q: 1, e: 0.5 }[tok.at(-1)]; } return out.join(' '); };
const TW = M.PHRASES.map(p => p.play).join(' ');

export const PAGES = [
  {
    kicker: "第8章", title: "音楽の形式", sub: "同じと、ちがう：くり返し、AB、ABA、輪唱",
    body: `
      <p class="lede"><b>形式</b>は、1つの曲の計画です。どの部分が同じで、どの部分がちがうかをあらわします。</p>
      <p>部分には、文字で名前をつけます。最初の部分は<b>A</b>です。新しいものは<b>B</b>です。最初の部分がもどってくると、また<b>A</b>です。</p>
      <p>何がもどってくるか、耳をすませましょう。知っている部分が聞こえると、友だちにまた会えたような気持ちになります。</p>
      <p>${listen(TW, { bpm: 140, text: "「Twinkle, Twinkle, Little Star」：A、B、A" })}</p>`,
    cam: cam('open', 32, { dy: 0.2, el: 8 }), lit: 'openA2', look: {}, scene: 'open',
    fig: "A、B、A",
  },
  {
    kicker: "8.1 · K〜2年生", title: "同じと、ちがう", sub: "フレーズ：音楽の文",
    body: `
      <p class="lede"><b>フレーズ</b>は、音楽の文のようなものです。息つぎをするところで終わります。</p>
      <p>「Twinkle, Twinkle, Little Star」には、${M.PHRASES.length}つのフレーズがあります。<b>同じ</b>ものも、<b>ちがう</b>ものもあります。</p>
      ${[0, 2, 4].map(i => score({ clef: 'treble', time: i ? null : '4/4', notes: bars(M.PHRASES[i].play + ' ' + M.PHRASES[i + 1].play), under: [M.PHRASES[i].kind, ...Array(6).fill(null), M.PHRASES[i + 1].kind, ...Array(6).fill(null)], play: true, bpm: 140, label: `フレーズ ${i + 1} と ${i + 2}、記号は ${M.PHRASES[i].kind} と ${M.PHRASES[i + 1].kind}` })).join('')}
      <p>フレーズ${M.PHRASES.findIndex(p => p.kind === 'c') + 1}と${M.PHRASES.findLastIndex(p => p.kind === 'c') + 1}は、おたがいに同じです。最後の2つのフレーズは、最初の2つと同じです。</p>
      <p>図では、同じフレーズは、同じ色のビーズでできています。高いビーズほど、高い音です。</p>`,
    cam: cam('same', 36, { dy: -0.3 }), lit: 'phrase4', look: {}, scene: 'same',
    fig: "「Twinkle, Twinkle」の6つのフレーズ",
  },
  {
    kicker: "8.2 · 2〜3年生", title: "反復記号", sub: "もう一度演奏する",
    body: `
      <p class="lede"><b>反復記号</b>は、ある部分をもう一度演奏するという意味です。</p>
      <p>太い線と細い線に、2つの点がついています。点は、くり返す音楽のほうを向いています。終わりの反復記号まで演奏したら、始まりの反復記号にもどって、その部分をもう1回演奏します。</p>
      <p>図では、「Hot Cross Buns」の最初の1小節が、反復記号にはさまれています。楽譜には3小節かいてありますが、演奏するのは4小節です。</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.HOT.m1} | ${M.HOT.m1} | ${M.HOT.m2} | ${M.HOT.m3}`, play: true, bpm: 110, label: "「Hot Cross Buns」をぜんぶかいたもの：最初の1小節を2回、そのあとに2小節" })}
      <p>反復記号を使うと、同じ音楽を2回かかなくてすみます。</p>`,
    cam: cam('repeat', 44, { dy: 0.4 }), lit: 'repeats', look: {}, scene: 'repeat',
    fig: "1小節めを2回",
  },
  {
    kicker: "8.3 · 2〜4年生", title: "AB形式", sub: "2つのちがう部分",
    body: `
      <p class="lede"><b>AB形式</b>の曲は、2つの部分があり、その2つはちがいます。2を意味することばから、<b>二部</b>形式ともよばれます。</p>
      <p>これは、このページのためにつくった短い曲です。</p>
      <p>${listen(M.AB.A, { bpm: 110, text: 'A' })} ${listen(M.AB.B, { bpm: 110, text: 'B' })} ${listen(`${M.AB.A} ${M.AB.B}`, { bpm: 110, text: "Aのあと、B" })}</p>
      <p>部分Aは、同じ3つの音を上がったり下がったりして、一定の拍でなめらかに進みます。部分Bはちがいます。速い音が、より高くのぼっていきます。</p>
      <p>変わるところに耳をすませましょう。新しい部分には、新しい音、新しいリズム、新しい感じがあるかもしれません。</p>`,
    cam: cam('ab', 30), lit: 'sectionB', look: {}, scene: 'ab',
    fig: "A、そしてB",
  },
  {
    kicker: "8.4 · 2〜4年生", title: "ABA形式", sub: "はなれて、また家へ",
    body: `
      <p class="lede"><b>ABA形式</b>では、最初の部分が最後にもどってきます。3を意味することばから、<b>三部</b>形式ともよばれます。</p>
      <p>「Twinkle, Twinkle, Little Star」は、ABA形式です。</p>
      <ul class="rules">
        <li><b>A</b>：「Twinkle, twinkle, little star, how I wonder what you are!」</li>
        <li><b>B</b>：「Up above the world so high, like a diamond in the sky.」</li>
        <li><b>A</b>：「Twinkle, twinkle, little star, how I wonder what you are!」</li>
      </ul>
      <p>${M.SECTIONS.map(([L, s], i) => listen(s, { bpm: 140, text: `${i + 1}: ${L}` })).join(' ')}</p>
      <p>ABAは、旅のようなものです。家を出て、新しい場所へ行き、また家にもどってきます。</p>`,
    cam: cam('aba', 32, { dy: -0.5 }), lit: 'home', look: {}, scene: 'aba',
    fig: "Twinkle, Twinkle：A、B、A",
  },
  {
    kicker: "8.5 · 3〜5年生", title: "輪唱", sub: "1つの旋律を、ちがう時にスタートする",
    body: `
      <p class="lede"><b>輪唱</b>では、みんなが同じ旋律を歌いますが、始まる時がちがいます。</p>
      <p>「Frère Jacques」（「Are You Sleeping?」）では、${M.ENTRY}小節ごとに、新しい声部が始まります。あるグループが「Brother John」を歌っているとき、次のグループは「Are you sleeping?」を歌いはじめます。</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FRERE.slice(0, 4).join(' | ') }] }, { clef: 'treble', voices: [{ notes: `rw | rw | ${M.FRERE.slice(0, 2).join(' | ')}` }] }], time: '4/4', label: "「Frère Jacques」の最初の4小節を輪唱にしたもの：2つめの声部は2小節休んでから始まる" })}
      <p>${listen(M.FRERE.join(' '), { bpm: 120, text: "1つの声" })} ${listen([`${M.FRERE.join(' ')} rw rw`, `rw rw ${M.FRERE.join(' ')}`], { bpm: 120, text: "2つの声部の輪唱" })}</p>
      <p>旋律は、重なったときに、それぞれの部分がぴったり合うようにかかれています。声部が${M.VOICES}つだと、曲は${M.FRERE.length}小節ではなく、${M.MEASURES}小節になります。</p>
      <p>「Row, Row, Row Your Boat」も、輪唱です。</p>`,
    cam: cam('round', 38, { dx: -0.6, dy: 0.3 }), lit: 'roundhead', look: {}, scene: 'round',
    fig: "3つの声部の「Frère Jacques」",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  openA: { text: "最初の部分。", facts: () => [['letter', 'A']] },
  openB: { text: "新しいもの。", facts: () => [['letter', 'B']] },
  openA2: { text: "最初の部分が、もどってくる。", facts: () => [['letter', 'A'], ['form', 'ABA']] },
  ...Object.fromEntries(M.PHRASES.map((p, i) => [`phrase${i + 1}`, { text: `“${p.words}”`, facts: () => [['phrase', `${i + 1} of ${M.PHRASES.length}`], ["同じ", M.PHRASES.map((q, j) => j !== i && q.kind === p.kind ? `${j + 1}` : null).filter(Boolean).join(', ') || 'none']] }])),
  staff: { text: "「Hot Cross Buns」。最初の1小節が、反復記号の中にある。", facts: () => [['written', "3小節"], ['played', "4小節"]] },
  notes: { text: "音が鳴るとき、その音符が赤くなる。", facts: s => [['beat', `${Math.min(Math.floor(M.beatNow(s.c)) + 1, M.PLAYED_BEATS)} of ${M.PLAYED_BEATS}`]] },
  repeats: { text: "始まりと終わりの反復記号：点は、くり返す音楽のほうを向いている。", facts: () => [['repeat', "1小節目"]] },
  playhead: { text: "奏者が今いるところ。", facts: s => { const w = M.whereHot(M.beatNow(s.c)); return [['measure', `${w.m}`], ["何回めの演奏か", `${w.pass}`]]; } },
  sectionA: { text: "最初のアイデア。", facts: () => [['beats', `${M.beats(M.AB.A)}`]] },
  sectionB: { text: "ちがうアイデア。", facts: () => [['beats', `${M.beats(M.AB.B)}`]] },
  playhead3: { text: "音楽が今いるところ。", facts: s => [['in', M.abAt(s.c) * (M.beats(M.AB.A) + M.beats(M.AB.B)) < M.beats(M.AB.A) ? 'A' : 'B']] },
  abaA: { text: "A：最初の部分。", facts: () => [['phrases', "1と2"]] },
  abaB: { text: "B：まん中の部分。ちがう。", facts: () => [['phrases', "3と4"]] },
  abaA2: { text: "またA：最初の部分と同じ。", facts: () => [['phrases', "5と6"]] },
  home: { text: "最初の部分が、最後にもどってくる。", facts: () => [['form', 'ABA'], ["別名", 'ternary']] },
  ...Object.fromEntries(Array.from({ length: M.VOICES }, (_, v) => [`voice${v + 1}`, { text: `声部 ${v + 1}。`, facts: s => { const m = M.voiceMeasure(v, M.roundAt(s.c)); return [["始まる小節", `${M.ENTRY * v + 1}`], ['singing', m < 0 ? "まだ" : m >= M.FRERE.length ? 'done' : `measure ${m + 1}`]]; } }])),
  roundhead: { text: "同じ時に、ちがうことばを歌っても、ぴったり合う。", facts: s => [['measure', `${Math.min(Math.floor(M.roundAt(s.c)) + 1, M.MEASURES)} of ${M.MEASURES}`]] },
};

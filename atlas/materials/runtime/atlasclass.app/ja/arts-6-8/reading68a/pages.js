// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes and counts come from model.js (and ../theory.js); every score is drawn by
// ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const L = ns => ns.map(M.letter).join(' ');
const beatsW = b => `${b} beat${b === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;

export const PAGES = [
  {
    kicker: "第5章", title: "楽譜を読む", sub: "紙の上の音の高さとリズム",
    body: `
      <p class="lede">楽譜はグラフです。ページの<b>上</b>へいくほど音は高く、<b>左から右</b>へ時間が進みます。</p>
      <p>この図は、ハ長調の音階を演奏します。音符は1つずつ五線譜の上を高くなり、そのキーは鍵盤の右どなりの白鍵です。</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${q(M.C_SCALE.slice(0, 4))} | ${q(M.C_SCALE.slice(4))}`, under: M.C_SCALE.map(M.letter), play: true, bpm: 100, label: "C 長調の音階、C4 から C5、四分音符で" })}
      <p>音楽が使う音名は7つだけ、${T.LETTERS.split('').join(' ')} で、そのあとまた最初にもどります。音階の8番目の音は、もう一度C、1つ高い<b>オクターブ</b>のCです。</p>
      <p>この章では、五線譜と音部記号、音符の長さ、拍子、シャープとフラット、速さと強さをあらわす言葉を扱います。<b>再生</b>を押すと、どの例も聞けます。図の一部を開いてもかまいません。</p>
    `,
    cam: cam('open', 52, { dx: 0.4, dy: 2.4, az: -6, el: 16 }), lit: 'cscale', look: {}, scene: 'open',
    fig: "五線を上り、鍵盤を上る",
  },
  {
    kicker: '5.1', title: "五線譜と音部記号", sub: "線、間、ト音記号、ヘ音記号",
    body: `
      <p class="lede"><b>五線譜</b>には、5本の線と4つの間があります。線や間は、それぞれ1つの音名にあたります。どの音名かは、最初の<b>音部記号</b>が教えます。</p>
      ${tbl(['clef', "線（下から上へ）", "間（下から上へ）"], [['treble', `${L(M.LINES.treble)}: “${M.SAYINGS.treble[0]}”`, `${L(M.SPACES.treble)}: “${M.SAYINGS.treble[1]}”`], ['bass', `${L(M.LINES.bass)}: “${M.SAYINGS.bass[0]}”`, `${L(M.SPACES.bass)}: “${M.SAYINGS.bass[1]}”`]])}
      <p><b>ト音記号</b>は高い音のためのものです。フルート、バイオリン、歌い手の旋律、ピアノの右手。<b>ヘ音記号</b>は低い音のためのものです。チューバ、チェロ、ピアノの左手。2つを合わせると<b>大譜表</b>になります。</p>
      <p><b>中央のド（Middle C）</b>は、ト音記号の五線のすぐ下、ヘ音記号の五線のすぐ上にある、短い補助線、つまり<b>加線</b>の上にあります。</p>
    `,
    cam: cam('staff', 42, { dy: 3.4, el: 6 }), lit: 'walker', look: {}, scene: 'staff',
    fig: "2つの音部記号の線と間",
  },
  {
    kicker: '5.2', title: "音符の長さ", sub: "それぞれの音符が続く長さ",
    body: `
      <p class="lede">音符の形は、その音が続く長さをしめし、<b>拍</b>で数えます。4分音符が1拍のとき：</p>
      ${tbl(['note', 'beats', "全音符を満たす数"], M.VALUES.map(v => [v.name, `${v.beats}`, `${M.count(v)}`]))}
      <p>それぞれの長さは、1つ前の半分です。音符の後ろの<b>点</b>は、その音符の長さの半分をもう一度加えます。付点2分音符は ${M.dotted(2)} 拍続きます。</p>
      <p>どの音符にも、同じ長さの無音である<b>休符</b>があります。</p>
      ${listen('C5w', { bpm: 90, text: "全音符1つ" })} ${listen('C5q C5q C5q C5q', { bpm: 90, text: "4分音符4つ" })} ${listen('C5e C5e C5e C5e C5e C5e C5e C5e', { bpm: 90, text: "8分音符8つ" })}
    `,
    cam: cam('values', 48, { dx: -1.5, dy: 3.6, el: 6 }), lit: 'v_q', look: {}, scene: 'values',
    fig: "分けられた全音符",
  },
  {
    kicker: '5.3', title: "拍子と拍子記号", sub: "小節にまとめられた拍",
    body: `
      <p class="lede">拍は<b>小節</b>とよばれるまとまりになり、縦線で区切られます。最初の<b>拍子記号</b>が、そのまとめ方をしめします。</p>
      <ul class="rules"><li><b>上の数字：</b>各小節に拍がいくつあるか。</li><li><b>下の数字：</b>どの音符を1拍とするか（4は4分音符）。</li></ul>
      ${tbl(["拍子記号", "1小節の拍の数", "感じ"], [['2/4', '2', "行進曲：強 弱"], ['3/4', '3', "ワルツ：強 弱 弱"], ['4/4', '4', "ほとんどのポップスの曲：強 弱 中 弱"]])}
      <p>各小節の最初の拍、<b>強拍</b>がいちばん強い拍です。この図では、${M.BEATS_RUN} 拍で、2/4、3/4、4/4拍子の小節が ${M.MEASURES.join(', ')} 個できます。</p>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q", play: true, bpm: 120, label: "3/4拍子の2小節、強拍にアクセント" })}
    `,
    cam: cam('meter', 46, { dx: -2.5, dy: 3.2, el: 6 }), lit: 'm_3', look: {}, scene: 'meter',
    fig: "2拍、3拍、4拍の小節",
  },
  {
    kicker: '5.4', title: "シャープ、フラット、調号", sub: "音符を半音動かす",
    body: `
      <p class="lede"><b>半音</b>は、鍵盤で、黒鍵でも白鍵でも、1つのキーからそのすぐとなりのキーまでの距離です。</p>
      <ul class="rules"><li><b>シャープ（♯）：</b>音を半音上げる。F♯は、Fのすぐ右にある黒鍵です。</li><li><b>フラット（♭）：</b>音を半音下げる。B♭は、Bのすぐ左にある黒鍵です。</li><li><b>ナチュラル（♮）：</b>シャープやフラットを打ち消す。</li></ul>
      <p>音符のとなりに書かれたシャープやフラットは<b>臨時記号</b>で、その小節の終わりまで続きます。</p>
      <p><b>調号</b>は、かわりに各段の最初にシャープやフラットを置くので、曲全体にあてはまります。</p>
      ${tbl(['key', "調号"], M.SIGS.map(k => [T.keyName(k), M.sigText(k)]))}
    `,
    cam: cam('acc', 50, { dy: 3, el: 8 }), lit: 'changed', look: {}, scene: 'acc',
    fig: "臨時記号と調号",
  },
  {
    kicker: '5.5', title: "テンポと強弱", sub: "どれだけ速く、どれだけ大きく",
    body: `
      <p class="lede"><b>テンポ</b>は、拍の速さです。作曲家は、イタリア語の言葉か、1分間の拍数で書きます。</p>
      ${tbl(['word', 'means', "例"], M.TEMPOS.map(([w, d, b]) => [w, d, `1分間に ${b} 拍`]))}
      <p><b>強弱（ダイナミクス）</b>は、どれだけ大きく、または小さく演奏するかです。</p>
      ${tbl(['sign', "イタリア語", 'means'], M.DYN)}
      <p><b>クレッシェンド</b>は少しずつ大きくすること、<b>デクレッシェンド</b>（ディミヌエンド）は少しずつ小さくすることです。</p>
      ${listen('{p} C5q {mp} D5q {mf} E5q {f} F5q {f} G5q {mf} F5q {mp} E5q {p} D5q', { bpm: 90, text: "クレッシェンドのあとデクレッシェンド" })}
    `,
    cam: cam('expr', 50, { dy: 3, el: 6 }), lit: 'dynamics', look: {}, scene: 'expr',
    fig: "テンポと強弱",
  },
];

export const PLATES = {
  keyboard: { text: "1オクターブに7つの白鍵（AからGの名前）と、そのあいだの5つの黒鍵。", facts: () => [["1オクターブの白鍵の数", '7'], ["1オクターブの黒鍵の数", '5']] },
  staff0: { text: "ト音記号の五線譜。", facts: () => [['lines', '5'], ['spaces', '4']] },
  cscale: { text: "CからCまでのハ長調の音階。", facts: s => { const a = M.openAt(s); return [['notes', `${M.C_SCALE.length}`], ['now', a.k >= 0 ? T.show(M.C_SCALE[a.k]) : '—']]; } },
  treble: { text: "ト音記号：高い音のため。", facts: () => [['lines', L(M.LINES.treble)], ['spaces', L(M.SPACES.treble)]] },
  bass: { text: "ヘ音記号：低い音のため。", facts: () => [['lines', L(M.LINES.bass)], ['spaces', L(M.SPACES.bass)]] },
  walker: { text: "五線譜の上の音符：線や間が音名をあらわす。", facts: s => { const [c, n, kind] = M.WALK[M.walkAt(s).k]; return [['clef', c], ["on a", kind], ['letter', M.letter(n)]]; } },
  ...Object.fromEntries(M.VALUES.map(v => [`v_${v.d}`, { text: `${v.name[0].toUpperCase() + v.name.slice(1)}：全音符を ${M.count(v)} 個で満たす。`, facts: () => [["拍ずつ", `${v.beats}`], ["全音符あたり", `${M.count(v)}`]] }])),
  ...Object.fromEntries(M.METERS.map((m, i) => [`m_${m.beats}`, { text: `${m.ts}：各小節に ${m.beats} 拍、最初が強い。`, facts: s => [['now', `${M.beatAt(s).b % m.beats + 1} / ${m.beats} 拍目`], ["図の中の小節", `${M.MEASURES[i]}`]] }])),
  staff4: { text: "ト音記号の五線譜。", facts: () => [['clef', 'treble']] },
  kb4: { text: "CからCまでの1オクターブのキー。各キーは、となりから半音はなれている。", facts: () => [["1オクターブの半音の数", '12']] },
  changed: { text: "臨時記号で変わった音。", facts: s => { const [n, d] = M.ACC[M.accAt(s).k]; return [['note', T.show(n)], ['why', d]]; } },
  ...Object.fromEntries(M.SIGS.map(k => [`sig_${k}`, { text: `${T.keyName(k)}の調号。`, facts: () => [['signature', M.sigText(k)]] }])),
  tempo: { text: "3つのテンポでの3拍。", facts: () => M.TEMPOS.map(([w, , b]) => [w, `毎分${b}`]) },
  dynamics: { text: "だんだん大きく、そして小さくなる8つの音。", facts: () => [['from', 'p'], ['to', 'f'], ["もどる先", 'p']] },
};

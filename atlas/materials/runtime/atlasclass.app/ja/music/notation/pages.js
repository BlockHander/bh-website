// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, intervals and counts come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const q = s => s.split(' ').map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const SIG = k => { const n = T.count(k); return n ? `${Math.abs(n)} ${n > 0 ? 'sharp' : 'flat'}${Math.abs(n) > 1 ? 's' : ''}` : 'none'; };

export const PAGES = [
  {
    kicker: "第1章", title: "音楽の基礎 I", sub: "音高、長音階と調、リズム、拍子、そして表現",
    body: `
      <p class="lede">音楽は二つの次元で整えられた音です。音高（高いか低いか）と時間（いつ、どれだけの長さか）です。記譜法は、この二つを同時に書き表します。</p>
      <p>この図は C 長調の音階を鳴らします。音が一つ進むごとに五線の上で一段上がり、それに合わせて鍵盤のキーが沈みます。紙面で上にあるほど音は高く、右にあるほど時間は後です。</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${q(M.C_SCALE.slice(0, 4).join(' '))} | ${q(M.C_SCALE.slice(4).join(' '))}`, under: M.C_SCALE.map(n => sh(n)), play: true, bpm: 100, label: "C 長調の音階、C4 から C5、四分音符で" })}
      <p>この章では、このあとのコース全体の土台になる基礎を扱います。五線の音高の読み方、半音と全音、長音階と調号、音価、拍子と拍子記号、リズム・パターン、そしてテンポ、強弱、アーティキュレーションの表現記号です。</p>
      <p>AP 試験の約半分は聴音です。音楽を聞いて、聞こえたものを答えたり書き取ったりします。この本の例はすべて音が鳴ります。<b>再生</b>を押して、図の中の分解を開くと聞けます。</p>`,
    cam: { target: [ST.keys + 0.4, 2.4, 0], az: -6, el: 16, dist: 54 }, lit: 'cscale', look: {}, scene: 'keys',
    fig: "五線を上り、鍵盤を上る",
  },
  {
    kicker: '1.1', title: "音高と五線", sub: "音名、音部記号、大譜表",
    body: `
      <p class="lede">音高とは、決まった周波数をもつ音のことです。五線では、線と間のどこにあるかで音高を示し、音部記号がそれぞれの線がどの音名にあたるかを決めます。</p>
      <p>音高には七つの音名、<b>A B C D E F G</b> を使い、そのあとは繰り返します。ある音から次の同じ音名の音までの隔たりが<b>オクターブ</b>で、高いほうは周波数が2倍です（A4 は ${M.A4_HZ} Hz、A5 は ${2 * M.A4_HZ} Hz）。</p>
      <ul>
        <li><b>ト音記号</b>（G 音部記号）：渦巻きが第2線の G4 を囲みます。下から数えた線は ${M.LINES.treble.map(sh).join(' ')}、間は ${M.SPACES.treble.map(sh).join(' ')}。</li>
        <li><b>ヘ音記号</b>（F 音部記号）：二つの点が第4線の F3 をはさみます。線は ${M.LINES.bass.map(sh).join(' ')}、間は ${M.SPACES.bass.map(sh).join(' ')}。</li>
      </ul>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: q(M.LINES.treble.join(' ')) }] }], under: M.LINES.treble.map(sh), play: true, label: "ト音譜表の5本の線：E G B D F" })}
      ${score({ staves: [{ clef: 'bass', voices: [{ notes: q(M.LINES.bass.join(' ')) }] }], under: M.LINES.bass.map(sh), play: true, label: "ヘ音譜表の5本の線：G B D F A" })}
      <p>五線の外の音は短い<b>加線</b>に置きます。中央の C、つまり C4 は、ト音譜表の下に加線1本、またはヘ音譜表の上に加線1本で書きます。どちらも同じ音高で、同じ鍵です。二つの譜表を括弧でつないだものが、ピアノ音楽の<b>大譜表</b>です。</p>
      <p>この図では、一つの音がト音譜表を上り、ヘ音譜表を下ります。ラベルには、科学的音名表記による名前が出ます。音名、臨時記号、そして C ごとに一つ上がるオクターブ番号です（B3 は C4 のすぐ下）。</p>`,
    cam: { target: [ST.clefs + 2.6, 0.6, 0], az: -4, el: 10, dist: 60 }, lit: 'walker', look: {}, scene: 'clefs',
    fig: "一つの音高、二つの音部記号",
  },
  {
    kicker: '1.1', title: "臨時記号と C 音部記号", sub: "シャープ、フラット、ナチュラル、異名同音、アルト記号とテノール記号",
    body: `
      <p class="lede">臨時記号は、音名の音高を上げたり下げたりします。<b>シャープ</b>（♯）は半音上げ、<b>フラット</b>（♭）は半音下げ、<b>ナチュラル</b>（♮）はそのどちらも取り消します。</p>
      <p>臨時記号は、同じ線または間にある音符の頭の<b>左</b>に書きますが、読むときは音名のあとに言います（F♯、B♭）。効力はその線または間で、小節線まで続きます。</p>
      ${score({ clef: 'treble', time: '4/4', notes: "F4q F#4q F#4q Fn4q | Bb4q B4q Bb4h", play: true, label: "F、嬰ヘ、嬰ヘ、ナチュラルのヘ、変ロ、ロ、変ロ" })}
      <p><b>異名同音</b>とは、一つの音高を二通りに綴ったものです。C♯ と D♭、F♯ と G♭、E♯ と F がそうです。どちらの綴りが正しいかは文脈（調、音階、和音）で決まります。</p>
      <p><b>C 音部記号</b>は中央の C を基準にします。<b>アルト記号</b>は C4 を第3線（中央の線）に置きます（ヴィオラの楽譜）。<b>テノール記号</b>は第4線に置きます（チェロの高音域、ファゴット、トロンボーンのパート）。図では、アルト譜表の青い全音符が中央の C で、ト音譜表とヘ音譜表のあいだの加線の C と同じ音高です。</p>
      ${score({ clef: 'alto', notes: q(M.LINES.alto.join(' ')), under: M.LINES.alto.map(sh), play: true, timbre: 'strings', label: "アルト譜表の5本の線：F A C E G" })}
      <p>試験では、音は音名（と臨時記号）で呼び、正しいオクターブに書きます。旋律を1オクターブ高く書くと、別の音高になります。</p>`,
    cam: { target: [ST.clefs + 10.5, 3.2, 0], az: 4, el: 8, dist: 24 }, lit: 'alto', look: {}, scene: 'clefs',
    fig: "三つの音部記号での中央の C",
  },
  {
    kicker: '1.2', title: "音価", sub: "音符と休符、付点とタイ",
    body: `
      <p class="lede">音符の形が長さを表します。それぞれの音価は一つ前の半分です。全音符1つは、二分音符2つ、四分音符4つ、八分音符8つ、十六分音符16個と同じ長さです。</p>
      ${tbl(['note', "全音符を基準とした長さ", "4/4 での拍数"], M.VALUES.map(v => [v.name, v.n === 1 ? '1' : `1/${v.n}`, `${v.beats}`]))}
      <p>全音符は白抜きの頭、二分音符はそれに棒がつき、四分音符は頭が黒く塗られ、八分音符は旗が1本、十六分音符は2本つきます。隣り合う音符の旗は<b>連桁</b>でつながります。どの音価にも対応する<b>休符</b>があり、同じ長さの無音です。</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5w | C5h C5h | C5q C5q C5q C5q | C5e C5e C5e C5e C5e C5e C5e C5e", play: true, bpm: 72, label: "全音符、二分音符、四分音符、八分音符を1小節ずつ" })}
      <p>音を長くする方法は二つあります。</p>
      <ul>
        <li><b>付点</b>は、その音符自身の音価の半分を加えます。付点二分音符は 2 + 1 = ${M.dotted('h')} 拍、付点四分音符は ${M.dotted('q')} 拍です。<b>複付点</b>は半分とさらにその半分を加えます。複付点二分音符は ${M.doubleDotted('h')} 拍です。</li>
        <li><b>タイ</b>は、同じ高さの二つの音を結び、両方を合わせた長さの一つの音にします。付点とは違い、小節線をまたげます。</li>
      </ul>
      ${score({ clef: 'treble', time: '3/4', notes: "G4h. | G4q. A4e B4q | C5h_ C5e B4e | A4h. ", play: true, bpm: 88, label: "付点二分音符、付点四分音符と八分音符、そしてタイ" })}`,
    cam: { target: [ST.values - 1.0, 2.6, 0], az: -2, el: 6, dist: 50 }, lit: 'quarter', look: {}, scene: 'values',
    fig: "分割された一つの全音符",
  },
  {
    kicker: '1.3', title: "半音と全音", sub: "西洋音楽で最も小さい隔たり",
    body: `
      <p class="lede"><b>半音</b>（セミトーン）は、二つの音高の間の最小の隔たりです。鍵盤の任意の鍵から、黒鍵でも白鍵でも、すぐ隣の鍵までです。<b>全音</b>（ホールトーン）は半音2つ分です。</p>
      <p>隣り合う白鍵の多くは間に黒鍵があるので、全音離れています（C–D、F–G）。そうでない組が二つあります。<b>E–F</b> と <b>B–C</b> は間に黒鍵がなく、半音です。黒鍵はどれも、両側の白鍵から半音ずつ離れています。</p>
      ${score({ clef: 'treble', notes: "E4h F4h | B4h C5h | C4h D4h | F#4h G#4h", play: true, under: ['half', '', 'half', '', 'whole', '', 'whole', ''], label: "半音は E–F と B–C、全音は C–D と 嬰ヘ–嬰ト" })}
      <p>この図は、一つずつ順に隔たりを見せます。半音は赤い弧、全音は青い弧です。E から F♯ は黒鍵を使いますが全音です。その間に半音が二つ（E–F、F–F♯）あるからです。</p>
      <p>半音は、二つの音名で書くことも（E–F、<b>全音階的</b>）、一つの音名と臨時記号で書くことも（F–F♯、<b>半音階的</b>）できます。どちらも同じ響きです。</p>`,
    cam: { target: [ST.steps + 0.5, 1.8, 0], az: -4, el: 26, dist: 30 }, lit: 'step', look: {}, scene: 'steps',
    fig: "半音、全音",
  },
  {
    kicker: '1.4', title: "長音階", sub: "全音、全音、半音、全音、全音、全音、半音",
    body: `
      <p class="lede">長音階は、主音からそのオクターブ上までの8つの音です。各音名を1回ずつ使い、第3音と第4音の間、第7音と第8音の間を除いて、すべて全音で進みます。</p>
      ${tex(M.PATTERN.join('\\;'))}
      <p>C では、このパターンは白鍵だけで収まります。ほかの音から始めると、半音の位置を保つためにシャープやフラットが必要です。図は D 長調を組み立てます。D–E は全音、E–F♯ も全音（だから F を上げる必要がある）、F♯–G は半音、続いて G–A、A–B、B–C♯ が全音（だから C を上げる必要がある）、C♯–D が半音です。</p>
      ${score({ clef: 'treble', notes: q(M.SCALE.join(' ')), under: M.PATTERN.map(w => w === 'H' ? 'half' : 'whole').concat(['']).map((w, i) => i ? M.PATTERN[i - 1] === 'H' ? 'H' : 'W' : ''), play: true, bpm: 120, label: "全音と半音を示した D 長調の音階" })}
      <p>どの主音でも長音階を綴るには、七つの音名を順に書き、すべての隔たりがパターンに合うまでシャープかフラットを加えます。各音名は1回ずつ現れるので、一つの音階に G♭ と G が混ざることはありません。</p>`,
    cam: { target: [ST.scale + 2.2, 2.0, -0.6], az: -4, el: 22, dist: 46 }, lit: 'pattern', look: {}, scene: 'scale',
    fig: "D 長調を一歩ずつ",
  },
  {
    kicker: '1.4', title: "音階の音", sub: "主音、上主音、中音、下属音、属音、下中音、導音",
    body: `
      <p class="lede">音階のどの音にも、<b>主音</b>（音楽が帰ってくる中心の音高）の上での位置を表す番号と名前があります。</p>
      ${tbl(['degree', 'name', "D長調"], T.DEGREES.map((d, i) => [deg(i + 1), d, sh(M.SCALE[i])]))}
      <p>名前は、各音がどこにあるかを表しています。<b>属音</b>（${deg(5)}）は主音の5度上、<b>下属音</b>（${deg(4)}）は5度下です。<b>中音</b>（${deg(3)}）は主音から属音までの中間、<b>下中音</b>（${deg(6)}）は主音から下属音までの中間にあたります。<b>導音</b>（${deg(7)}）は主音の半音下にあり、主音へ引っぱられます。</p>
      ${score({ clef: 'treble', notes: `${q(M.SCALE.slice(0, 7).join(' '))} D5h`, under: ['1', '2', '3', '4', '5', '6', '7', '1'], play: true, bpm: 100, label: "音階の音の番号つきの D 長調" })}
      <p>${deg(7)} が、自然短音階（次の章）のように主音の全音下にあるときは、代わりに<b>下主音</b>と呼びます。</p>
      <p>引っぱる力を聞いてみましょう。音階を鳴らして ${deg(7)} で止めます。導音は、主音が続くまで未完のままに聞こえます。</p>
      ${listen(`${q(M.SCALE.slice(0, 7).join(' '))} rh`, { bpm: 100, text: "導音で止めて再生" })}`,
    cam: { target: [ST.scale + 2.2, 1.4, 0.2], az: 2, el: 26, dist: 40 }, lit: 'dscale', look: {}, scene: 'scale',
    fig: "七つの音、一つの主音",
  },
  {
    kicker: '1.5', title: "長調と調号", sub: "シャープとフラットの順序、五度圏",
    body: `
      <p class="lede">長音階でできた音楽は<b>その調</b>です。そのたびにすべてのシャープやフラットを書く代わりに、楽譜では各譜表の最初に一度だけ<b>調号</b>として示します。</p>
      <p>シャープはいつも <b>${T.SHARPS.join(' ')}</b> の順に、フラットはその逆の <b>${T.FLATS.join(' ')}</b> の順に加わります。シャープが三つの調には、最初の三つ、F♯、C♯、G♯ がつきます。</p>
      ${score({ clef: 'treble', key: 'E', notes: q(T.scale('E4').join(' ')), play: true, bpm: 120, label: "E 長調：調号にシャープ四つ、そしてその音階" })}
      <p>調号の読み方は次のとおりです。</p>
      <ul>
        <li><b>シャープ</b>：長調は、最後のシャープの半音上です。最後のシャープが G♯ なら A 長調（${SIG('A')}）。</li>
        <li><b>フラット</b>：長調は、最後から2番目のフラットです。B♭ E♭ A♭ なら E♭ 長調。フラット一つは F 長調です。</li>
      </ul>
      <p>調に含まれる音は<b>全音階的</b>、含まれず楽譜で臨時記号が必要な音は<b>半音階的</b>です。</p>
      <p><b>五度圏</b>は、時計回りに一つ進むごとに5度高くなり、シャープが一つ増える（またはフラットが一つ減る）ように調を並べたものです。隣り合う調は一音を除いてすべての音を共有します。それだけ近い関係にあるということです。下の位置では、F♯ と G♭（シャープ6つとフラット6つ）は異名同音で、ピアノでは同じ調です。</p>
      ${tbl(['sharps', ...[1, 2, 3, 4, 5, 6, 7].map(String)], [["長調", ...[1, 2, 3, 4, 5, 6, 7].map(n => sh(T.fromCount(n)))]])}
      ${tbl(['flats', ...[1, 2, 3, 4, 5, 6, 7].map(String)], [["長調", ...[1, 2, 3, 4, 5, 6, 7].map(n => sh(T.fromCount(-n)))]])}`,
    cam: { target: [ST.circle, 0.3, 0], az: 0, el: 4, dist: 48 }, lit: 'circle', look: {}, scene: 'circle',
    fig: "五度圏",
  },
  {
    kicker: '1.6', title: "単純な拍の分割と複合の拍の分割", sub: "拍を二つに、拍を三つに",
    body: `
      <p class="lede"><b>拍</b>は、足でとる脈拍です。速い脈拍は拍を分割し、遅い脈拍は拍をまとめます。この全体が<b>拍子</b>で、分割、拍、小節という三つの速さの脈拍が同時に動きます。</p>
      <ul>
        <li><b>単純</b>拍子：各拍が<b>二つ</b>に分かれます。2/4 では拍は四分音符で、八分音符二つに分かれます。</li>
        <li><b>複合</b>拍子：各拍が<b>三つ</b>に分かれます。6/8 では拍は付点四分音符で、八分音符三つに分かれます。</li>
      </ul>
      <p>図の二つの段は拍（赤）が同じで、分割（青）だけが違います。声に出して数えてみましょう。「ワン・アンド、ツー・アンド」と「ワン・アンド・ア、ツー・アンド・ア」です。</p>
      ${score({ clef: 'treble', time: '2/4', notes: "C5e C5e G4e G4e | C5q G4q", play: true, bpm: 72, label: "単純2拍子：拍を二つに分割" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e C5e C5e G4e G4e G4e | C5q. G4q.", play: true, bpm: 72, label: "複合2拍子：拍を三つに分割" })}
      <p>試験では、抜粋を聞いて、その拍が二つに分かれるか三つに分かれるかを答えます。旋律のリズムの奥にある、一定の分割を聞き取りましょう。</p>`,
    cam: { target: [ST.division, 0.6, 0], az: -2, el: 6, dist: 40 }, lit: 'compound', look: {}, scene: 'division',
    fig: "1拍に二つ、1拍に三つ",
  },
  {
    kicker: '1.7', title: "拍子と拍子記号", sub: "2拍子、3拍子、4拍子、二つの数字の意味",
    body: `
      <p class="lede">拍は小節にまとまり、各小節の最初の拍である<b>強拍</b>（ダウンビート）が最も強くなります。1小節に2拍なら<b>2拍子</b>、3拍なら<b>3拍子</b>、4拍なら<b>4拍子</b>です。</p>
      <p>拍子には二つの呼び名があります。単純か複合か（拍の分かれ方）と、2拍子か3拍子か4拍子か（拍のまとまり方）です。3/4 は単純3拍子、6/8 は複合2拍子です。</p>
      <p><b>拍子記号</b>はその両方を表します。</p>
      <ul>
        <li>上の数字が <b>2、3、4</b>：単純拍子で、拍の数を表します。下の数字は1拍にあたる音符です（4 は四分音符、8 は八分音符、2 は二分音符）。</li>
        <li>上の数字が <b>6、9、12</b>：複合拍子です。3で割ると拍の数になります（2、3、4）。下の数字は<i>分割</i>の音符で、1拍はその三つ分、つまり付点音符です。</li>
      </ul>
      ${tbl(["拍子記号", 'meter', "1小節の拍数", "拍"], M.METERS.map(m => [m.ts, `${m.kind} ${m.type}`, `${m.beats}`, m.kind === 'compound' ? (m.d === 8 ? "付点四分音符" : m.d === 4 ? "付点二分音符" : "付点八分音符") : (m.d === 4 ? 'quarter' : m.d === 8 ? 'eighth' : 'half')]))}
      <p><b>C</b>（共通拍子）は 4/4 を意味し、C に縦線を引いた<b>カット・タイム</b>は 2/2 を意味します。</p>
      <p>図では、ブロックの高さが各拍の強さです。強拍が最も強く、4/4 では第3拍が第2拍や第4拍より少し強くなります。</p>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q", play: true, bpm: 100, label: "4分の3拍子：強、弱、弱" })}`,
    cam: { target: [ST.meter - 0.6, 0.8, 0], az: -2, el: 8, dist: 38 }, lit: 'meter', look: {}, scene: 'meter',
    fig: "強拍と弱拍",
  },
  {
    kicker: '1.8', title: "リズム・パターン", sub: "1拍の埋め方、拍が見える連桁、スウィング",
    body: `
      <p class="lede">1拍の埋め方は、そう多くありません。見て、聞いて覚えれば、リズムの読み書きはパターンの認識になります。</p>
      <p>単純拍子で、1拍が四分音符の場合は次のとおりです。四分音符1つ、八分音符2つ、十六分音符4つ、八分音符1つと十六分音符2つ（または十六分音符2つと八分音符1つ）、そして<b>付点のリズム</b>、つまり付点八分音符と十六分音符（長・短）です。</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q C5e C5e C5s C5s C5s C5s C5e. C5s | C5e C5s C5s C5s C5s C5e C5s C5e. C5q", play: true, bpm: 72, label: "単純拍子の拍のパターン" })}
      <p>複合拍子で、1拍が付点四分音符の場合は次のとおりです。付点四分音符1つ、四分音符と八分音符、八分音符と四分音符、八分音符3つ、そして付点八分音符、十六分音符、八分音符です。</p>
      ${score({ clef: 'treble', time: '6/8', notes: "C5q. C5q C5e | C5e C5q C5e C5e C5e | C5e. C5s C5e C5q.", play: true, bpm: 66, label: "複合拍子の拍のパターン" })}
      <p>リズムを書くときは、すべての拍が見えるように連桁でまとめます。連桁は拍の中でつなぎ、拍をまたがないようにし、4/4 の小節では中央（第2拍と第3拍の間）をまたいでもいけません。</p>
      <p><b>スウィング</b>は、記譜から外れる演奏スタイルです。均等に書かれた八分音符2つを「長・短」で演奏し、二つ目を遅らせます。図の下の段では、書かれた組は均等で、スウィングした組は拍のおよそ3分の2と3分の1に近くなります。</p>
      ${listen('C5e C5e C5e C5e C5e C5e C5e C5e', { bpm: 120, text: "均等な八分音符" })} ${listen('C5q3 C5e3 C5q3 C5e3 C5q3 C5e3 C5q3 C5e3', { bpm: 120, text: "スウィングした八分音符" })}`,
    cam: { target: [ST.patterns, 0.6, 0], az: -2, el: 6, dist: 40 }, lit: 'beats8', look: {}, scene: 'patterns',
    fig: "1拍の埋め方",
  },
  {
    kicker: '1.9', title: "テンポ", sub: "イタリア語の用語、メトロノーム記号、速さの変化",
    body: `
      <p class="lede">テンポは拍の速さです。言葉、メトロノームの数字、またはその両方で示し、たいてい曲や楽節の最初に置かれます。</p>
      ${tbl(['speed', 'terms'], M.TEMPOS.map(t => [t.group, t.terms.map(x => `<i>${x}</i>`).join(', ')]))}
      <p><b>メトロノーム記号</b>は、拍にあたる音符と1分あたりの拍数を示します。「四分音符 = 88」は1分に88拍です。図は、同じ${M.RUN.tempo}秒間に三つの記号を刻みます：${M.TEMPO_SHOW.map(t => `${t.bpm}で${M.tempoBeats(t.bpm)}拍`).join(', ')}。</p>
      <p>テンポの変化は次のとおりです。</p>
      <ul>${M.CHANGES.map(([it, en]) => `<li><i>${it}</i>: ${en}</li>`).join('')}</ul>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q D5q E5q F5q | G5h G5h", play: true, bpm: 52, label: "遅いテンポの旋律" })}
      ${listen('C5q D5q E5q F5q G5h G5h', { bpm: 152, text: "同じ旋律をアレグロで" })}`,
    cam: { target: [ST.tempo - 1.2, 0.4, 0], az: -2, el: 6, dist: 40 }, lit: 'andante', look: {}, scene: 'tempo',
    fig: "三つのテンポ、12秒",
  },
  {
    kicker: '1.10', title: "強弱とアーティキュレーション", sub: "どれだけ強いか、各音がどう始まりどう終わるか",
    body: `
      <p class="lede"><b>強弱</b>は、音の大きさ、つまり強いか弱いかを表します。常に周りの音楽との比較で決まります。</p>
      ${tbl(['mark', "イタリア語", 'meaning'], M.DYNAMICS.map(([m, it, en]) => [`<b><i>${m}</i></b>`, `<i>${it}</i>`, en]))}
      <ul>
        <li>少しずつの変化：<i>クレシェンド</i>（だんだん強く）と<i>デクレシェンド</i>または<i>ディミヌエンド</i>（だんだん弱く）。言葉、略語（<i>cresc.</i>、<i>dim.</i>）、またはヘアピン（&lt; &gt;）で書きます。</li>
        <li>急な変化：<i>subito</i>（「急に」）、たとえば <i>subito p</i>。<b>テラス状の強弱</b>は、バロック音楽の多くのように、少しずつ変えずに強い部分と弱い部分の間を跳ぶ強弱です。</li>
        <li>一つの音への<b>強弱のアクセント</b>：<i>sf</i> または <i>sfz</i>（<i>sforzando</i>）。</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', notes: "{pp} C5q D5q E5q F5q | {f} G5q A5q G5q F5q | {p} E5w", play: true, bpm: 96, label: "ピアニッシモ、次にフォルテ、次にピアノと記されたフレーズ" })}
      <p><b>アーティキュレーション</b>は、音の始まり方（アタック）と終わり方、そして隣り合う音のつなぎ方のことです。<b>スラー</b>や<b>レガート</b>はなめらかにつなぎ、<b>スタッカート</b>の点は短く切り離し、<b>テヌート</b>の線は各音をたっぷり保ち、<b>アクセント</b>（&gt;）とさらに強い<b>マルカート</b>（^）は音をより強く始めます。<b>トレモロ</b>は、一つの音高を速く繰り返すことです。</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q' D5q' E5q' F5q' | G5q> F5q> E5q- D5q- | C5w", play: true, bpm: 100, label: "スタッカート、アクセント、テヌートの四分音符" })}
      <p>図では、各ブロックの幅が音の鳴る長さ、高さが音の始まりの強さです。</p>`,
    cam: { target: [ST.dynamics, 1.0, 0], az: -2, el: 6, dist: 46 }, lit: 'dyn', look: {}, scene: 'dynamics',
    fig: "大きい音、小さい音、そして音の始まり方",
  },
];

const f1 = x => x.toFixed(1);
export const PLATES = {
  keyboard: { text: "どの鍵も一つの音高です。白鍵は七つの音名にあたり、黒鍵は全音離れた二つの白鍵の間にあって、両方の名前で呼ばれます（C♯ または D♭）。黒鍵が二つ、三つと並ぶパターンは、オクターブごとに繰り返されます。", facts: () => [["1オクターブの鍵の数", "12（白鍵7、黒鍵5）"], ['shown', "C3 から C6"]] },
  staff: { text: "五本の線と四つの間。線と間はそれぞれ音階の一段にあたり、音部記号がどこにどの音名があるかを決めます。", facts: () => [['lines', '5'], ['spaces', '4'], ['clef', "ト音記号（G 音部記号）"]] },
  cscale: { text: "C 長調は白鍵だけを使います。半音は、白鍵の間に黒鍵がない場所、E–F と B–C にあります。", facts: s => { const a = M.openAt(s); return [['now', a.k >= 0 ? T.show(M.C_SCALE[a.k]) : 'rest'], ['frequency', a.k >= 0 ? `${f1(T.freq(M.C_SCALE[a.k]))} Hz` : '–']]; } },
  treble: { text: "ト音記号（G 音部記号）は様式化された G で、その渦巻きが名前の由来となる線、つまり中央の C の上の G である G4 を囲みます。高い声や楽器（ソプラノ、ヴァイオリン、フルート、ピアノの右手）に使われます。", facts: () => [['names', "G4（第2線）"], ['lines', M.LINES.treble.map(sh).join(' ')]] },
  bass: { text: "ヘ音記号（F 音部記号）は様式化された F で、二つの点が中央の C の下の F である F3 をはさみます。低い声や楽器（バス、チェロ、チューバ、ピアノの左手）に使われます。", facts: () => [['names', "F3（第4線）"], ['lines', M.LINES.bass.map(sh).join(' ')]] },
  alto: { text: "C 音部記号は、二つの曲線が出会うところが中央の C を示します。アルト記号では中央の線にあり、ヴィオラの音部記号です。第4線に移すとテノール記号になります。", facts: () => [["アルト：中央の線", 'C4'], ["テノール：第4線", 'C4'], ["アルト記号の線", M.LINES.alto.map(sh).join(' ')]] },
  walker: { text: "一つの音高を三通りに読む：五線上の位置、科学的音名表記での名前（音名、臨時記号、オクターブ）、そして周波数。オクターブ番号は C ごとに一つ上がります。", facts: s => { const a = M.walkAt(s); return [['note', T.show(a.n)], ['frequency', `${f1(M.hz(a.n))} Hz`], ['staff', T.parse(a.n).dia >= T.parse('C4').dia && a.k < 5 ? 'treble' : 'bass']]; } },
  kb11: { text: "同じ音高を鍵として。中央の C はピアノの鍵盤のほぼ中央にあり、C4 です。", facts: () => [["中央の C", `C4、${f1(T.freq('C4'))} Hz`], ['A4', `${M.A4_HZ} Hz`]] },
  ...Object.fromEntries(M.VALUES.map(v => [v.d === 'w' ? 'whole' : v.d === 'h' ? 'half' : v.d === 'q' ? 'quarter' : v.d === 'e' ? 'eighth' : 'sixteenth',
    { text: `${v.name}は${v.n === 1 ? "四分音符の拍で4拍" : `全音符の 1/${v.n}`}の長さです。その休符は同じ長さの無音です。`, facts: () => [["全音符の中の個数", `${v.n}`], ["拍（四分音符が1拍）", `${v.beats}`], ['dotted', `${v.beats * 1.5} beats`]] }])),
  kb13: { text: "半音12個で1オクターブです。E と F の間、B と C の間には黒鍵がなく、この白鍵どうしが半音離れています。", facts: () => [["1オクターブの半音の数", '12'], ["白鍵どうしの半音", "E–F、B–C"]] },
  step: { text: "半音：ある鍵からすぐ次の鍵へ。全音：半音2つ分で、鍵を一つ飛ばします。", facts: s => { const p = M.STEPS[M.stepAt(s).k]; return [['from', T.show(p.a)], ['to', T.show(p.b)], ["半音", `${M.semis(p.a, p.b)}`], ['so', `${p.kind}の音程`]]; } },
  kb14: { text: "D 長調は、第3音–第4音と第7音–第8音の間の半音を保つために、F♯ と C♯ の二つの黒鍵を必要とします。", facts: () => [['sharps', "F♯、C♯"]] },
  dscale: { text: "D 長調：D から D まで、各音名を1回ずつ、長調の音程のパターンで。二つのシャープが調号です。", facts: s => { const a = M.scaleAt(s); return [['note', T.show(M.SCALE[a.k])], ['degree', `${a.k % 7 + 1} (${T.DEGREES[a.k % 7]})`]]; } },
  pattern: { text: "長音階の音程：全 全 半 全 全 全 半。半音は第3音と第4音の間、第7音と第8音の間。", facts: () => [['pattern', M.PATTERN.join(' ')], ["半音", `${M.PATTERN.filter(x => x === 'H').length}`], ["全音", `${M.PATTERN.filter(x => x === 'W').length}`]] },
  circle: { text: "時計回りに進むごとに、前の調の完全5度上になり、シャープが一つ増えます。反時計回りでは5度下になり、フラットが一つ増えます。隣り合う調は臨時記号一つの違いです。", facts: s => { const k = M.CIRCLE[M.circleAt(s).k]; return [['key', T.keyName(k)], ['signature', SIG(k)], ["5度上", T.keyName(M.CIRCLE[(M.CIRCLE.indexOf(k) + 1) % 12])]]; } },
  sig: { text: "調号は、シャープを F C G D A E B の順に、フラットを B E A D G C F の順に、音部記号の中でそれぞれが置かれる線と間に並べます。", facts: s => { const k = M.CIRCLE[M.circleAt(s).k]; return [['key', T.keyName(k)], ['accidentals', T.signature(k).map(a => sh(a + '4')).join(' ') || 'none']]; } },
  simple: { text: "単純拍子：拍が等しい二つに分かれます。2/4、3/4、4/4。", facts: () => [['example', '2/4'], ['beat', 'quarter'], ['division', "八分音符2つ"]] },
  compound: { text: "複合拍子：拍が三つに分かれます。拍は付点音符です。6/8、9/8、12/8。", facts: () => [['example', '6/8'], ['beat', "付点四分音符"], ['division', "八分音符3つ"]] },
  meter: { text: "拍子：分割、拍、小節が一緒に脈打ちます。強拍が最も強い。", facts: s => { const m = M.meterAt(s).m; return [["拍子記号", m.ts], ['meter', `${m.kind} ${m.type}`], ['beats', `${m.beats}`]]; } },
  beats8: { text: "四分音符の拍の、よくある4つの埋め方。どれも合計すると1拍になります。", facts: () => M.PATTERNS.simple.slice(0, 4).map(p => [p.map(v => (v.endsWith('.') ? 'dotted ' : '') + M.VALUES.find(x => x.d === v[0]).name).join(' + '), `${M.patternLen(p)} beat`]) },
  swing: { text: "スウィング：均等に書かれた八分音符を、長・短で演奏します。正確な比率はスタイルとテンポによって変わります。", facts: () => [['written', "拍の ½ + ½"], ["スウィング（約）", "拍の ⅔ + ⅓"]] },
  ...Object.fromEntries(M.TEMPO_SHOW.map(t => [t.it, { text: `${t.it[0].toUpperCase() + t.it.slice(1)}、四分音符 = ${t.bpm}：1分に${t.bpm}拍、${(60 / t.bpm).toFixed(2)}秒に1拍。`, facts: () => [["1分間の拍数", `${t.bpm}`], [`${M.RUN.tempo}秒間の拍数`, `${M.tempoBeats(t.bpm)}`]] }])),
  dyn: { text: "時間による音量の変化：ピアニッシモ、フォルティッシモへのクレシェンド、急な（subito）ピアノ、そしてピアニッシモに戻るディミヌエンド。高さは相対的なもので、デシベルではありません。", facts: s => [['now', M.dynWord(M.U(s, 'dynamics'))]] },
  artic: { text: "アーティキュレーションは一つ一つの音の形を決めます。レガートはつなぎ、テヌートは十分な長さを保ち、スタッカートは短くし、アクセントとマルカートはより強く打ちます。", facts: () => M.ARTIC.map(a => [a.name, a.len >= 0.95 ? "十分な長さ" : a.len < 0.5 ? 'short' : "少し切り離して"]) },
};

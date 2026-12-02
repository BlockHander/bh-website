// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Chords and spellings come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T, rn, spell } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const kn = k => T.keyName(k);
// a four-voice score: soprano and alto on the treble staff, tenor and bass on the bass staff, numerals under
const satb = (chords, nums, { key, d = 'h', label, bpm = 66, marks = [] } = {}) => score({
  key, play: true, bpm, label, under: nums,
  staves: [{ clef: 'treble', voices: [0, 1].map(v => ({ notes: chords.map((c, i) => c[v] + d + (marks[i]?.[v] ?? '')).join(' '), stem: v ? 'down' : 'up' })) },
    { clef: 'bass', voices: [2, 3].map(v => ({ notes: chords.map((c, i) => c[v] + d + (marks[i]?.[v] ?? '')).join(' '), stem: v === 2 ? 'up' : 'down' })) }],
});
// chords in one staff, one per half note: pairs of applied chord and target
const pairs = (k, nums, { clef = 'treble', label, oct = 4 } = {}) => score({
  clef, key: k, play: true, bpm: 72, label, under: nums,
  notes: nums.map(n => M.tok(T.roman(k, n).notes.map(x => T.note({ ...T.parse(x), oct: T.parse(x).oct - T.parse(T.roman(k, n).notes[0]).oct + oct })), 'h')).join(' '),
});

const { G_PHRASE } = M;
const G_PLAIN = G_PHRASE.satb.map(c => c.map(n => (n === 'C#5' ? 'C5' : n)));
const LAD = M.LADDER;

export const PAGES = [
  {
    kicker: "第7章", title: "副次機能", sub: "副属和音と副導音和音、そしてその書き方",
    body: `
      <p class="lede">トニック以外の和音も、ほんの一瞬、トニックのように響かせることができます。その和音自身のドミナントを、その和音の調から借りて前に置くのです。</p>
      <p>この図は C 長調のフレーズを鳴らします。3番目の和音 D–F♯–A–C は調に含まれません。F♯ は半音階的な音です。これは G の属七の和音なので、V7 が I へ引かれるように G へ引かれ、その瞬間 G が家のように響きます。そのあと、フレーズは C へ戻ります。</p>
      ${satb(M.OPEN.satb, M.OPEN.nums, { label: "C 長調：I、IV、V の V の 6/5、V、I を四声で。低音は F、F♯、G と上行" })}
      <p>これが<b>トニック化</b>で、それを行う和音には<b>副次機能</b>があります。<b>副属和音</b>（アプライド・ドミナント、V/x または V7/x）か、<b>副導音和音</b>（vii°/x、vii°7/x または viiø7/x）です。スラッシュのあとのローマ数字が、トニック化される和音を表します。V<sup>6</sup><sub>5</sub>/V は「V の V の 6/5」と読みます。</p>
      <p>この章では、どの調でも副次和音を綴ること、音楽の中でそれを聞き取って見つけること、トニック化と転調を区別すること、そして四声で声部を書くことを扱います。</p>`,
    cam: { target: [ST.open + 0.2, -0.9, 0.6], az: -3, el: 10, dist: 50 }, lit: 'applied', look: { lt: 0 }, scene: 'open',
    fig: "副属和音とその目標",
  },
  {
    kicker: '7.1', title: "トニック化", sub: "変化させた音階の音で作る一時的なトニック",
    body: `
      <p class="lede">作品が始まり、終わる調が<b>主</b>調（原調）です。ほかの和音を、一時的なトニックであるかのように響かせることができます。その過程が<b>トニック化</b>です。</p>
      <p>C 長調の中で G をトニックのように響かせるには、F の代わりに G の導音 F♯ が必要です。その変化した音階の音（${deg(4)}が♯${deg(4)}に上がる）は楽譜に臨時記号で示され、最初に目にし、耳にするのがそれです。図では、F が F♯ へ滑り、G が一時的なトニックとして上がります。</p>
      <p>トニック化は<b>局所的で短い</b>ものです。続くのは和音一つか二つで、新しい調での明確な終止はなく、主調は変わりません。音楽はまだ C 長調で、分析も C のままで、借りた和音をスラッシュつきの数字で示します。</p>
      <p>${kn('G')}の二つのフレーズを比べましょう。最初は全音階的です。I、IV、ii、V。二つ目では一つの音が C から C♯ に変わり、ii が V/V になります。V での半終止が、トニックへのささやかな到達のように響きます。</p>
      ${listen(M.prog(G_PLAIN), { bpm: 66, text: "全音階的：I IV ii V" })}
      ${satb(G_PHRASE.satb, G_PHRASE.nums, { key: 'G', label: "G 長調：I、IV、V の V、V を四声で。ソプラノは B、C、C♯、D と上行" })}`,
    cam: { target: [ST.tonic + 0.2, 0.9, 0], az: -4, el: 22, dist: 26 }, lit: 'tmp', look: { lt: 0 }, scene: 'tonic',
    fig: "F が F♯ になり、G がトニックになる",
  },
  {
    kicker: '7.1', title: "副属和音", sub: "V/x と V7/x：長三和音または短三和音のドミナント",
    body: `
      <p class="lede">和音をトニック化するいちばん一般的な方法は、その和音自身のドミナントを前に置くことです。これが<b>副</b>（<b>アプライド</b>）<b>属和音</b>です。V/V（「V の V」）は、ドミナントのドミナントです。</p>
      <p>C 長調で V は G–B–D です。そのドミナントは D–F♯–A（V/V）で、7度を加えると D–F♯–A–C（V7/V）です。これは、V が I へ解決するのとまったく同じように V へ解決し、ドミナントからトニックへの進行の強さを使って、新しい一時的なトニックを主張します。</p>
      <p>いちばんよくトニック化される和音は V ですが、<b>長三和音でも短三和音でも</b>トニック化できます。V/ii は ii へ、V/IV は IV へ、V/vi は vi へ解決します。減三和音は、一瞬でもトニックにはなれないので、長調の vii°（短調では ii°）がトニック化されることはありません。図は、C 長調の五つの目標を、それぞれの上に V7 を載せて順に見せます。</p>
      ${tbl(['target', 'V/x', 'V7/x'], LAD.map(l => [`${rn(l.t)} (${spell(M.KEY, l.t)})`, `${rn('V/' + l.t)}: ${spell(M.KEY, 'V/' + l.t)}`, `${rn('V7/' + l.t)}: ${spell(M.KEY, 'V7/' + l.t)}`]))}
      ${pairs(M.KEY, LAD.flatMap(l => [`V7/${l.t}`, l.t]), { label: "C 長調：各副属七の和音と、それに続く目標の ii、iii、IV、V、vi" })}
      <p>長調の V/IV はトニックの三和音そのものです。7度（C では B♭）があって初めて副属和音として響きます。副属和音はほぼいつも臨時記号が必要で、三和音または属七の和音として、文脈に合うどんな転回形でも現れます。V<sup>6</sup>/V、V<sup>6</sup><sub>5</sub>/V、V<sup>4</sup><sub>2</sub>/IV。</p>`,
    cam: { target: [ST.ladder, -0.2, 0], az: 0, el: 6, dist: 66 }, lit: 'diatonic', look: { lt: 0 }, scene: 'ladder',
    fig: "各目標とそのドミナント",
  },
  {
    kicker: '7.1', title: "副属和音を綴る", sub: "5度上、長三和音、短7度",
    body: `
      <p class="lede">V7/x を綴るには、目標の和音 x の根音を見つけ、完全5度上へ進み、そこに属七の和音（長三和音と短7度）を作ります。臨時記号は、必要な場所につけます。</p>
      <ol>
        <li>目標を見つけます。${kn("Eb")}では、V は ${spell("Eb", 'V')} です。</li>
        <li>その根音から完全5度上へ進みます：${sh(T.roman("Eb", 'V').notes[0])} → ${sh(T.roman("Eb", 'V7/V').notes[0])}。</li>
        <li>長三和音と短7度を作ります：${spell("Eb", 'V7/V')}。</li>
      </ol>
      <p>変化には二種類あります。</p>
      <ul>
        <li>和音の第3音が<b>一時的な導音</b>で、目標の根音の半音下にあります。たいていは上げた音です。シャープ、またはフラットの調では<b>ナチュラル</b>になります（E♭ 長調の V7/V の A♮、V7/vi の B♮）。</li>
        <li>7度は、下げた音が必要になることもあります。C の V7/IV は ${spell('C', 'V7/IV')} で、B♭（フラット、またはシャープの調ではナチュラル）があります。</li>
      </ul>
      ${pairs("Eb", ['V7/V', 'V', 'V7/vi', 'vi', 'V7/ii', 'ii'], { label: "E♭ 長調：V の V7 から V、vi の V7 から vi、ii の V7 から ii。ナチュラルとフラットがつく" })}
      <p>短調の目標は、長三和音と短三和音の III、iv、V、VI、VII です（ii° は減三和音）。${kn('g')}では：${['V7/III', 'V7/iv', 'V7/VI'].map(n => `${rn(n)} = ${spell('g', n)}`).join('; ')}。</p>
      <p>転回形は低音に従います。一時的な導音が低音にあれば V<sup>6</sup>/x または V<sup>6</sup><sub>5</sub>/x、7度が低音にあれば V<sup>4</sup><sub>2</sub>/x です。</p>`,
    cam: { target: [ST.ladder + 2, 0.4, 0], az: -2, el: 6, dist: 52 }, lit: 'vx', look: { lt: 0 }, scene: 'ladder',
    fig: "各目標の上に綴った V7/x",
  },
  {
    kicker: '7.1', title: "トニック化か、転調か", sub: "副属和音を聞き取り、見つける",
    body: `
      <p class="lede">トニック化は一瞬です。和音一つか二つで、新しい調での明確な終止はありません。新しい調が終止で確認され、音楽がそこにとどまれば、調が変わったのです。それが<b>転調</b>です。</p>
      <p>図の二つの段は、同じように始まります。最初の段では G が二つの和音のあいだトニック化され、フレーズは C での終止で閉じます。調は変わっていません。二つ目の段では、音楽は G に落ち着き、G での完全正格終止でそれを確認します。</p>
      ${listen(M.prog(M.MODUL.tonic.nums.map((n, i) => M.voiced(M.MODUL.tonic.keys[i], n)), 'q'), { bpm: 84, text: "トニック化：C に戻る" })}
      ${listen(M.prog(M.MODUL.modul.nums.map((n, i) => M.voiced(M.MODUL.modul.keys[i], n)), 'q'), { bpm: 84, text: "転調：G での終止" })}
      <p>副属和音の見つけ方です。</p>
      <ul>
        <li><b>楽譜では</b>、調号にない臨時記号（短調の上げた${deg(6)}と${deg(7)}を除く）を探します。半音上がるシャープやナチュラルは、たいてい一時的な導音です。それが導く和音を見つけましょう。</li>
        <li><b>耳では</b>、半音上へ引かれる半音階的な音（しばしば低音で、V<sup>6</sup>/V → V の下での ♯${deg(4)} → ${deg(5)}）と、短和音が期待される場所の長和音（ii が V/V に、iii が V/vi に変わる）を聞き取ります。</li>
        <li>そのうえで目標を答えます。副和音が解決する先の和音です。副次和音は、その和音の V または V7 です。</li>
      </ul>`,
    cam: { target: [ST.modul, -0.3, 0], az: 0, el: 6, dist: 62 }, lit: 'tonicrow', look: { lt: 0 }, scene: 'modul',
    fig: "G の和音が二つか、曲の残り全部",
  },
  {
    kicker: '7.2', title: "副属和音の声部書法", sub: "一時的な導音は上行し、7度は下行する",
    body: `
      <p class="lede">副属和音は、ほかのドミナントと同じ方法で声部を書きます。V と V7 に関する重複と声部進行のすべての規則が、トニック化される和音を基準にして当てはまります。</p>
      <ul>
        <li><b>一時的な導音</b>（V/x の第3音）は目標の根音へ<b>半音上行</b>して解決し、<b>決して重複しません</b>。</li>
        <li>V7/x の<b>和音の7度</b>は<b>順次下行</b>して解決します。</li>
        <li>V7 → I と同じく、完全な V7/x は不完全な目標（根音が3つ、5度の音を省略）へ、不完全な V7/x（5度の音を省略、根音を重複）は完全な目標へ解決します。</li>
        <li>いつもどおり、平行5度と平行8度を避けます。F と F♯ が隣り合う和音の別々の声部に現れる（対斜）のではなく、ナチュラルの形をもっていた声部の中で半音階的な音を保ってください（ある声部で F、次に同じ声部で F♯）。</li>
      </ul>
      ${satb(M.SATB72.satb, M.SATB72.nums, { label: "C 長調：I、V の V7、V、I を四声で。F♯ は G へ上行し、C は B へ下行", marks: [[], ['~', '!', '', ''], ['~', '!', '', '']] })}
      <p>図では、各声部が音高を通る線です。アルトの F♯（赤）は G へ半音上がり、ソプラノの C は7度（青）で B へ下がります。ほかの声部は最も近い音をとります。</p>`,
    cam: { target: [ST.satb, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'lt72', look: { lt: 0 }, scene: 'satb',
    fig: "四声での V7/V → V",
  },
  {
    kicker: '7.2', title: "副属和音を暗示する", sub: "♯4̂ → 5̂ の下の低音線",
    body: `
      <p class="lede">与えられた旋律の下に低音線を書くとき、二つの線が和音を暗示します。旋律の中の半音階的な音は、トニック化を暗示することがあります。</p>
      <p>いちばん多いのは、♯${deg(4)}が${deg(5)}へ上がる場合です。C 長調の F♯ から G は、G の導音がそのトニックへ進むことなので、V/V（または V7/V）から V への進行を暗示します。F♯ には D の低音（根音位置の V/V）で和声をつけ、低音にも F♯ を置くことは決してしません。一時的な導音が重複してしまうからです。</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.BASS72.sop.map((n, i) => n + 'q' + (i === 4 ? '!' : '')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.BASS72.bass.map(n => n + 'q').join(' ') }] }],
        time: '3/4', under: M.BASS72.nums, play: true, bpm: 76, label: "C 長調。低音 C B C F D G の上に、ソプラノ E D C A F♯ G：I、V6、I、IV、V の V、V" })}
      <p>同じ考え方は低音でも使えます。低音線の${deg(4)}、♯${deg(4)}、${deg(5)}（F、F♯、G）は、この章の冒頭のフレーズのように、一時的な導音を低音に置いて V<sup>6</sup>/V または V<sup>6</sup><sub>5</sub>/V になります。ほかの半音階的な音は、ほかの目標を指します。♯${deg(1)} → ${deg(2)} は V/ii、♯${deg(5)} → ${deg(6)} は V/vi、♭${deg(7)} → ${deg(6)} は V7/IV の7度を暗示します。</p>
      <p>暗示される和声には、ローマ数字とアラビア数字でラベルをつけ、副和音にはスラッシュを書きます（V/V、V<sup>6</sup>/V）。</p>`,
    cam: { target: [ST.bass, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'sharp4', look: { lt: 0 }, scene: 'bass',
    fig: "低音の上の ♯4̂ → 5̂",
  },
  {
    kicker: '7.3', title: "副導音和音", sub: "vii°/x、vii°7/x、viiø7/x",
    body: `
      <p class="lede">和音は、それ自身の導音和音によってもトニック化できます。<b>副</b>（アプライド）<b>導音和音</b>で、副減七の和音とも呼ばれます。その根音は、トニック化される和音の導音です。</p>
      <p>C 長調の vii°7/V は G をトニック化します。根音は G の導音 F♯（C の♯${deg(4)}）で、短3度を三つ重ねたものです：${spell(M.KEY, 'viio7/V')}。vii°7/ii は ii（D 短調）をトニック化し、C♯、つまり♯${deg(1)}の上に作られます。</p>
      <ul>
        <li><b>減七の和音</b>（vii°7/x、短3度三つ）は、<b>どんな</b>長三和音や短三和音もトニック化できます。</li>
        <li><b>半減七の和音</b>（viiø7/x、一番上が長3度）は、長調でしか自然には現れないので、トニック化できるのは<b>長</b>三和音だけです。viiø7/V（${spell(M.KEY, 'viiø7/V')}）と viiø7/IV はよいですが、viiø7/ii は決してありません。</li>
        <li>三和音の vii°/x は、全音階の vii° と同じように使います。<b>第1転回形</b>だけで、vii°<sup>6</sup>/x です。7の和音は、文脈が必要とするどの転回形でもかまいません。</li>
      </ul>
      ${pairs(M.KEY, ['viio7/V', 'V', 'viiø7/V', 'V', 'viio6/ii', 'ii'], { label: "C 長調：V の vii 減七から V、V の vii 半減七から V、ii の vii°6 から ii" })}
      <p>耳で聞くと、減七の和音は張りつめた、対称的な響きがします。どの3度も同じ大きさだからです。その緊張が、根音が和音の根音の半音上にある長三和音か短三和音へ解決するのを聞き取りましょう。</p>`,
    cam: { target: [ST.lt - 2.6, 1.2, 0], az: -4, el: 14, dist: 44 }, lit: 'dim7', look: { lt: 0 }, scene: 'lt',
    fig: "F♯ の上の短3度三つ",
  },
  {
    kicker: '7.3', title: "副導音和音を綴る", sub: "半音下がって、3度を積む",
    body: `
      <p class="lede">vii°7/x を綴るには、目標の根音を見つけ、短2度下の導音へ進み、短3度を三つ積みます。viiø7/x では、最後の3度を長3度にします。</p>
      <p>導音はいつも目標の根音の半音下で、一つ下の音名で書きます。E♭ の導音は D です（C♯ ではありません）。その上の減7度は、5度の音の短3度上になり、フラットになることが多いです。C の vii°7/V の E♭、vii°7/IV の D♭ がそうです。</p>
      ${tbl(['target', 'vii°7/x', "viiø7/x（長三和音の目標のみ）"], LAD.map(l => [rn(l.t), spell(M.KEY, 'viio7/' + l.t), l.tgt.quality === 'M' ? spell(M.KEY, 'viiø7/' + l.t) : '—']))}
      <p>${kn(M.MINOR)}では、減七の形がどの目標にも使えます：${M.minorTargets(M.MINOR).map(n => `${rn('viio7/' + n)} = ${spell(M.MINOR, 'viio7/' + n)}`).join('; ')}。</p>
      ${pairs(M.MINOR, ['viio7/iv', 'iv', 'viio7/V', 'V'], { label: "A 短調：iv の vii 減七から iv、V の vii 減七から V", oct: 4 })}
      <p>図では、各目標の上に vii°7/x を載せています。これは V7/x と三つの音を共有します。vii°7/V（F♯ A C E♭）は、V7/V（D F♯ A C）から根音を除き、上に E♭ を加えたものです。どちらも同じ一時的な導音を通って、同じ目標へ導きます。</p>`,
    cam: { target: [ST.ladder + 2, 0.4, 0], az: 2, el: 6, dist: 52 }, lit: 'viix', look: { lt: 1 }, scene: 'ladder',
    fig: "各目標の上に綴った vii°7/x",
  },
  {
    kicker: '7.4', title: "副導音和音の声部書法", sub: "どの声部も順次進行",
    body: `
      <p class="lede">副導音和音は、目標を基準にして、全音階の vii° や vii°7 と同じように声部を書きます。同じ重複と解決が当てはまります。</p>
      <ul>
        <li>根音の<b>一時的な導音</b>は、目標の根音へ半音上行します。重複しないでください。</li>
        <li><b>7度</b>は<b>順次下行</b>して解決します（C の vii°7/V では E♭ から D へ）。</li>
        <li>5度の音はたいてい順次下行し、第3音は上行も下行もできます（ここでは A が G へ下がるので、C の導音 B は V で重複されません）。</li>
        <li>三和音の vii°<sup>6</sup>/x は、vii°<sup>6</sup> と同じく、第3音（低音）を重複します。</li>
      </ul>
      ${satb(M.SATB74.satb, M.SATB74.nums, { label: "C 長調：IV、V の vii 減七、V、I を四声で。F♯ は G へ上行し、E♭ は D へ下行", marks: [[], ['', '', '~', '!'], ['', '', '~', '!']] })}
      <p>図では、vii°7/V のどの声部も V へ順次進行します。F♯（低音）は G へ上行、E♭（テノール）は D へ下行、C（ソプラノ）は B へ下行、A（アルト）は G へ下行します。</p>`,
    cam: { target: [ST.ltvl, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'lt74', look: { lt: 0 }, scene: 'ltvl',
    fig: "四声での vii°7/V → V",
  },
  {
    kicker: '7.4', title: "副次和音での誤り", sub: "解決されない傾向音、重複、平行",
    body: `
      <p class="lede">副和音での誤りの多くは、その変化音が傾向音であることを忘れることから生まれます。</p>
      <ul>
        <li><b>一時的な導音が上行しない</b>（ここでは F♯ が D へ下がる）か、重複されている。</li>
        <li><b>7度が下行しない</b>：跳躍するか上行する（ここでは E♭ が G へ跳び上がる）。</li>
        <li><b>平行5度や平行8度</b>。とくに V/x とその目標がどちらも根音位置で、根音が5度離れているとき。</li>
        <li><b>誤った綴り</b>：導音が異名同音で書かれている（F♯ の代わりに G♭）、または和音が誤った音の上に作られている。</li>
      </ul>
      ${satb(M.ERRORS.wrong, M.ERRORS.nums, { d: 'w', label: "誤り：V の vii 減七から V で、7度が跳躍して上行し、導音が下行している", marks: [['', '', '!', '!'], ['', '', '!', '!']] })}
      ${satb(M.ERRORS.right, M.ERRORS.nums, { d: 'w', label: "正しい：7度は D へ下行し、導音は G へ上行する", marks: [['', '', '~', '!'], ['', '', '~', '!']] })}
      <p>上の二つの版は同じ和音を使っています。試験では、副和音を一つずつ確認しましょう。導音は次の和音の根音の半音下にあり、そこへ進んでいるか。7度は順次下行しているか。</p>`,
    cam: { target: [ST.errors - 1.4, 2.4, 0], az: -2, el: 8, dist: 54 }, lit: 'wrong', look: { lt: 0 }, scene: 'errors',
    fig: "正しい例と誤った例",
  },
];

const ladderNum = s => M.LADDER[M.ladderAt(s).k];
export const PLATES = {
  prog: { text: "V を一瞬トニック化する C 長調のフレーズ：IV、次に低音が F♯ の V⁶₅/V、そして V。低音は F、F♯、G と半音ずつ上がります。", facts: s => { const n = M.OPEN.nums[M.openAt(s).k]; return [['key', "C 長調"], ['now', n ? rn(n) : 'rest'], ["半音階的な音", 'F♯']]; } },
  applied: { text: "V⁶₅/V は G の属七の和音の第1転回形です。その第3音 F♯ は G の導音で、7度の C は B へ下がります。", facts: () => [['notes', spell(M.KEY, 'V65/V')], ['bass', "F♯（第3音）"], ["解決先", `V: ${spell(M.KEY, 'V')}`]] },
  target: { text: "トニック化される和音 V。自身のドミナントが前にあると、一瞬トニックのように響き、次の和音 I が C を元に戻します。", facts: () => [['notes', spell(M.KEY, 'V')], ['quality', 'major']] },
  kbo: { text: "フレーズの各和音を鍵盤に示したもの。副和音の鍵は赤、その目標の鍵は青です。", facts: s => { const n = M.OPEN.nums[M.openAt(s).k]; return [['chord', n ? rn(n) : 'rest'], ['keys', n ? M.OPEN.satb[M.openAt(s).k].map(x => T.show(x)).join(' ') : '–']]; } },
  kbt: { text: "C 長調は白鍵だけを使います。C 長調の黒鍵は半音階的な音、つまり変化させた音階の音です。", facts: () => [["C 長調", T.keyScale(M.KEY).slice(0, 7).map(sh).join(' ')]] },
  ckey: { text: "主調：曲が始まり、終わるトニック。トニック化はそれを変えません。", facts: () => [['tonic', 'C'], ['signature', "シャープもフラットもなし"]] },
  tmp: { text: "F が F♯ に上がると、G のまわりの音は G 長調のものになり、G がトニックのように響きます。この F♯ は C では ♯4̂、G では導音です。", facts: s => [["変化させた音", `${M.TON_ALTER.from} → ${sh(M.TON_ALTER.to + '4')}`], ["一時的なトニック", M.TON_LOCAL], ['now', M.tonicAt(s).g > 0.5 ? "トニック化された G" : "C 長調"]] },
  diatonic: { text: "C 長調の七つの三和音。そのうち長三和音と短三和音の五つはトニック化できます。I はすでにトニックで、vii° は減三和音なのでできません。", facts: s => [["今の目標", rn(ladderNum(s).t)], ['tonicizable', M.TARGETS.map(rn).join(' ')], ['not', "vii°（減三和音）"]] },
  vx: { text: "V7/x：根音が目標の根音の完全5度上にある属七の和音。第3音が一時的な導音です（臨時記号が必要なとき赤）。", facts: s => { const l = ladderNum(s); return [['chord', rn('V7/' + l.t)], ['notes', spell(M.KEY, 'V7/' + l.t)], ["解決先", `${rn(l.t)}: ${spell(M.KEY, l.t)}`]]; } },
  viix: { text: "vii°7/x：根音が目標の導音、つまりその根音の半音下にある減七の和音。", facts: s => { const l = ladderNum(s); return [['chord', rn('viio7/' + l.t)], ['notes', spell(M.KEY, 'viio7/' + l.t)], ["解決先", `${rn(l.t)}: ${spell(M.KEY, l.t)}`]]; } },
  tonicrow: { text: "トニック化：C での V7/V と V。G は和音二つのあいだトニックのように響きますが、G での終止はなく、フレーズは C での V7–I で終わります。", facts: () => [['key', "全体を通して C 長調"], ['tonicized', "V（G）"], ['cadence', "C 内"]] },
  modrow: { text: "転調：V7/V のあと音楽は G にとどまり、G での完全正格終止でそれを確認します。調が変わりました。", facts: () => [['from', "C 長調"], ['to', "G 長調"], ['cadence', "G での V7–I"]] },
  satb72: { text: "I、V7/V、V、I を四声で。完全な V7/V は、完全な V7 が I へ解決するときと同じように、不完全な V（根音が3つ）へ解決します。", facts: () => [['V7/V', spell(M.KEY, 'V7/V')], ["errors (vlErrors)", `${T.vlErrors(M.SATB72.satb, M.KEY).length}`]] },
  lt72: { text: "一時的な導音 F♯ は、V の根音である G へ半音上行します。決して重複しません。", facts: () => [['from', "F♯4（アルト）"], ['to', 'G4'], ['interval', T.interval('F#4', 'G4').long]] },
  sev72: { text: "C は V7/V の7度で、順次下行して V の第3音である B になります。", facts: () => [['from', "C5（ソプラノ）"], ['to', 'B4'], ['interval', T.interval('C5', 'B4').long]] },
  twovoice: { text: "I、V⁶、I、IV、V/V、V を暗示するソプラノと低音の線：トニック化された V での半終止。", facts: () => [['soprano', M.BASS72.sop.map(x => T.show(x)).join(' ')], ['bass', M.BASS72.bass.map(x => T.show(x)).join(' ')]] },
  sharp4: { text: "♯4̂ → 5̂：C 長調の F♯ から G。旋律が G の導音を借りていて、V/V → V を暗示します。", facts: () => [['♯4̂', 'F♯'], ['5̂', 'G'], ['implied', "V/V → V"]] },
  kblt: { text: "鍵盤上の副導音和音、そして V。F♯ と E♭ はどちらも C 長調の外にあります。", facts: s => [['now', M.ltAt(s).half ? rn('viiø7/V') : rn('viio7/V')]] },
  stack: { text: "下の三つの音 F♯ A C は減三和音です。G の導音の上の短3度二つです。", facts: () => [['root', 'F♯'], ['thirds', "m3 + m3"], ["外側の音程", "減5度"]] },
  dim7: { text: "vii°7/V：短3度三つ、F♯ A C E♭。7度の E♭ は根音の上の減7度です。", facts: () => [['notes', spell(M.KEY, 'viio7/V')], ['quality', "減七の和音"], ['tonicizes', "V（長）、または任意の短三和音"]] },
  half7: { text: "viiø7/V：F♯ A C E、一番上が長3度。半減七の副和音がトニック化するのは長三和音だけです。", facts: () => [['notes', spell(M.KEY, 'viiø7/V')], ['quality', "半減七の和音"], ['tonicizes', "長三和音のみ"]] },
  satb74: { text: "IV、vii°7/V、V、I を四声で。副和音のどの声部も順次進行します。", facts: () => [['vii°7/V', spell(M.KEY, 'viio7/V')], ["errors (vlErrors)", `${T.vlErrors(M.SATB74.satb, M.KEY).length}`]] },
  lt74: { text: "低音の F♯ は、G へ半音上行します。V の根音への一時的な導音です。", facts: () => [['from', 'F♯3'], ['to', 'G3']] },
  sev74: { text: "E♭ は vii°7/V の7度で、V の5度の音である D へ半音下行します。", facts: () => [['from', "E♭4（テノール）"], ['to', 'D4'], ['interval', T.interval('Eb4', 'D4').long]] },
  right: { text: "正しい：F♯ は G へ上行、E♭ は D へ下行、C は B へ下行、A は G へ下行。", facts: () => [["導音", "F♯ → G"], ['seventh', "E♭ → D"]] },
  wrong: { text: "誤り：一時的な導音 F♯ が3度下行して D になり、7度の E♭ が G へ跳躍して上行しています。二つの傾向音がどちらも解決されていません。", facts: () => [["導音", "F♯ → D（G へ上行すべき）"], ['seventh', "E♭ → G（D へ下行すべき）"]] },
};

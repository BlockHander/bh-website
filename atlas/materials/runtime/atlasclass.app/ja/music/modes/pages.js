// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Scales, steps, altered degrees, cadences and letters come from model.js (and ../theory.js); every score is
// drawn by ../score.js and plays. The examples are written for this book.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen, parseVoice } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const N = M.NAME;
// a scale with its altered degrees marked red (the ! mark)
const marked = (tonic, m) => { const alt = new Set(M.altered(m).map(a => a.deg)); return T.scale(tonic, m).map((n, i) => `${n}w${alt.has(i % 7 + 1) ? '!' : ''}`).join(' '); };
const altWords = m => M.altered(m).map(a => `${a.dir > 0 ? 'raised' : 'lowered'} ${deg(a.deg)}`).join(' and ');
// phrases on a grand staff: melody over bass, the chords under each half-note onset, letters and cadences over the phrase
function phrases(ks, label, { bpm = 100 } = {}) {
  const mel = ks.map(k => M.PHRASES[k].mel).join(' | '), bass = ks.map(k => M.PHRASES[k].bass).join(' | '), ls = M.letters(ks);
  const on = src => { let t = 0; return parseVoice(src).filter(e => !e.bar).map(e => { const o = t; t += e.dur; return o; }); };
  const cols = [...new Set([...on(mel), ...on(bass)])].sort((a, b) => a - b), P = M.PHRASE_LEN;
  const chords = ks.flatMap(k => M.PHRASES[k].chords);
  const under = cols.map(t => t % 2 === 0 ? chords[t / 2] : '');
  const over = cols.map((t, i) => t % P === 0 ? ls[t / P] : (cols[i + 1] ?? Infinity) % P === 0 || i === cols.length - 1 ? M.cadence(ks[Math.floor(t / P)]) : '');
  return score({ key: M.KEY, time: '4/4', staves: [{ clef: 'treble', voices: [{ notes: mel }] }, { clef: 'bass', voices: [{ notes: bass }] }], under, over, play: true, bpm, label });
}

export const PAGES = [
  {
    kicker: "第8章", title: "旋法と形式", sub: "7つの旋法、フレーズ、楽節、曲の各部分",
    body: `
      <p class="lede">CからCまでの白鍵を弾くと、長音階が聞こえます。同じ鍵をDからDまで弾くと、別のものが聞こえます。半音の位置が動いたので、音階の形が変わり、響きも変わります。</p>
      <p>白鍵のそれぞれから始まるこれら7つの音階が<b>旋法</b>です。図では主音が白鍵を上っていきます。半音(青)はEとF、BとCのあいだにとどまりますが、旋法ごとに異なる度のあいだにきます。</p>
      ${score({ clef: 'treble', notes: q(M.whiteScale('ionian')), under: ['1', '2', '3', '4', '5', '6', '7', '8'], play: true, bpm: 120, label: "白鍵上のCからC: Cイオニア旋法、長音階" })}
      ${score({ clef: 'treble', notes: q(M.whiteScale('dorian')), under: ['1', '2', '3', '4', '5', '6', '7', '8'], play: true, bpm: 120, label: "白鍵上のDからD: Dドリア旋法" })}
      <p>この章の後半は<b>形式</b>を扱います。フレーズどうしの関係(記号a、a′、b)、2つのフレーズが<b>楽節</b>をつくる仕組み、導入からコーダまでの曲全体の部分の名前です。</p>
      <p>試験では、聴いた音楽と楽譜の音楽の両方でこれが問われます。どの例でも<b>再生</b>を押し、図の分解を開いて音を聴いてください。</p>`,
    cam: { target: [ST.ladder - 0.6, 2.2, 0.6], az: -4, el: 20, dist: 66 }, lit: 'ladder', look: {}, scene: 'ladder',
    fig: "7つの主音、1組の鍵",
  },
  {
    kicker: '8.1', title: "7つの旋法", sub: "イオニア、ドリア、フリギア、リディア、ミクソリディア、エオリア、ロクリア",
    body: `
      <p class="lede"><b>旋法</b>とは、全音と半音の独自の並びを持つ7音の音階です。7つの旋法は、白鍵の音階を始める7通りの方法です。</p>
      ${tbl(['mode', "白鍵", 'steps', 'third'], M.MODES.map(m => [N(m), `${M.WHITE[M.MODES.indexOf(m)]} to ${M.WHITE[M.MODES.indexOf(m)]}`, M.steps(M.whiteScale(m)).join(' '), M.family(m)]))}
      <p>2つはなじみのあるものです。<b>イオニア</b>は長音階、<b>エオリア</b>は自然的短音階です。どの旋法も半音はちょうど2つで、変わるのは、それがどの度のあいだにくるかです。</p>
      <p>白鍵の旋法を順番に聴いてみましょう。</p>
      <p>${M.MODES.map(m => listen(q(M.whiteScale(m)), { bpm: 150, text: N(m) })).join(' ')}</p>
      <p>どの旋法も、どの高さからでも始められます。別の主音の旋法は、同じ度にあたる長音階の音を使います。ドリアは長調の${deg(2)}から始まる音階なので、GドリアはB♭を使う${sh(M.parentMajor('G4', 'dorian') + '4')}長調(フラット1つ)の音を持ち、Eミクソリディアは${deg(5)}から始まる音階で、${sh(M.parentMajor('E4', 'mixolydian') + '4')}長調の音を使います。</p>
      ${score({ clef: 'treble', notes: q(M.modeScale('G4', 'dorian')), play: true, bpm: 120, label: "Gドリア: G A B♭ C D E F G" })}
      <p>だから調号だけでは旋法がわかりません。フラット1つは、F長調、D短調、Gドリア、そのほかのどれでもありえます。主音が決め手です。</p>`,
    cam: { target: [ST.ladder - 0.2, 1.0, 2.6], az: 0, el: 34, dist: 50 }, lit: 'whitekeys', look: {}, scene: 'ladder',
    fig: "主音は上り、半音はとどまる",
  },
  {
    kicker: '8.1', title: "長3度をもつ旋法", sub: "イオニア、リディア、ミクソリディアを長音階と比べる",
    body: `
      <p class="lede">3つの旋法は主音の上に長3度があるので、長調のように響きます。どれも、長音階から多くても1つの度だけを変えたものとして覚えるのがいちばん簡単です。</p>
      ${tbl(['mode', "長調と比べて", `on ${sh(M.BRIGHT.tonic)}`], M.BRIGHT.modes.map(m => [N(m), M.altered(m).length ? altWords(m) : "変わらない", T.scale(M.BRIGHT.tonic, m).slice(0, 7).map(sh).join(' ')]))}
      <p><b>リディア</b>は${deg(4)}を上げます。主音から${deg(4)}までが増4度になり、明るく浮かぶような響きになります。</p>
      ${score({ clef: 'treble', notes: marked(M.BRIGHT.tonic, 'lydian'), play: true, bpm: 120, label: "第4度のF♯が上げられたCリディア。赤で示す" })}
      <p><b>ミクソリディア</b>は${deg(7)}を下げます。導音がなく、下げられた7度の和音(♭VII)はしばしばそのままIへ進み、フォークやロックによくある響きです。</p>
      ${score({ clef: 'treble', notes: marked(M.BRIGHT.tonic, 'mixolydian'), play: true, bpm: 120, label: "第7度のB♭が下げられたCミクソリディア。赤で示す" })}
      <p>Gミクソリディアの旋律: G長調ならF♯があるところにF♮が来るのを聴き取ってください。</p>
      ${score({ clef: 'treble', time: '4/4', notes: "G4q B4q D5q B4q | C5q E5q D5q B4q | A4q F4q! G4q A4q | F4q! D4q G4h", play: true, bpm: 104, label: "Gミクソリディアの旋律。ナチュラルのFが赤" })}
      <p>図では、上の五線がC長調で、下が旋法です。異なる度は赤で、それが置き換える音は青で示されます。</p>`,
    cam: { target: [ST.bright - 0.8, 1.0, 0], az: -2, el: 6, dist: 62 }, lit: 'brightMode', look: {}, scene: 'bright',
    fig: "長調と比べたリディアとミクソリディア",
  },
  {
    kicker: '8.1', title: "短3度をもつ旋法", sub: "エオリア、ドリア、フリギア、ロクリアを自然的短音階と比べる",
    body: `
      <p class="lede">4つの旋法は主音の上に短3度があり、短調のように響きます。それぞれを、同じ主音の自然的短音階(エオリア)と比べてください。</p>
      ${tbl(['mode', "自然的短音階と比べて", `on ${sh(M.DARK.tonic)}`], M.DARK.modes.map(m => [N(m), M.altered(m).length ? altWords(m) : "変わらない", T.scale(M.DARK.tonic, m).slice(0, 7).map(sh).join(' ')]))}
      <p><b>ドリア</b>は${deg(6)}を上げます。長6度をもつ短音階で、自然的短音階より明るい響きです。</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'dorian'), play: true, bpm: 120, label: "第6度のF♯が上げられたAドリア。赤で示す" })}
      <p><b>フリギア</b>は${deg(2)}を下げます。主音のすぐ上に半音があり、スペイン音楽やフラメンコの多くで聞かれる暗い響きです。</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'phrygian'), play: true, bpm: 120, label: "第2度のB♭が下げられたAフリギア。赤で示す" })}
      <p><b>ロクリア</b>は${deg(2)}と${deg(5)}の両方を下げます。主三和音が減三和音なので、もっとも不安定な旋法で、実際の音楽ではもっとも少なく使われます。</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'locrian'), play: true, bpm: 120, label: "第2度と第5度のB♭とE♭が下げられたAロクリア。赤で示す" })}
      <p>もっとも明るいものから暗いものへ並べると、旋法ごとに下がる度が1つずつ増えます: ${M.BY_BRIGHT.map(N).join(', ')}。</p>`,
    cam: { target: [ST.dark - 0.8, 1.0, 0], az: -2, el: 6, dist: 62 }, lit: 'darkMode', look: {}, scene: 'dark',
    fig: "ドリア、フリギア、ロクリアを短調と比べる",
  },
  {
    kicker: '8.1', title: "旋律の旋法を言い当てる", sub: "主音、第3音、決め手になる度",
    body: `
      <p class="lede">聴いたものでも書かれたものでも、楽節の旋法を言い当てるには、3つのことを順に見つけます。</p>
      <ol>
        <li><b>主音。</b>旋律が落ち着く音。たいていは最後の音で、最初の音のこともあり、旋律が何度も戻ってくる音です。</li>
        <li><b>第3音。</b>主音の上に長3度があればイオニア、リディア、ミクソリディア、短3度ならエオリア、ドリア、フリギア、ロクリアです。</li>
        <li><b>決め手になる度。</b>同主の長調または自然的短音階と比べます。上げられた${deg(4)}ならリディア、下げられた${deg(7)}ならミクソリディア、上げられた${deg(6)}ならドリア、下げられた${deg(2)}ならフリギアです。</li>
      </ol>
      ${score({ clef: 'treble', time: '4/4', notes: M.FIND.notes.split(' ').map(t => t === '|' ? t : M.degOf(parseVoice(t)[0].notes[0], M.FIND.tonic) === 6 ? t + '!' : t).join(' '), under: M.FIND_NOTES.map(n => `${M.degOf(n, M.FIND.tonic)}`), play: true, bpm: 100, label: "ナチュラルのBが赤で示されたDの旋律" })}
      <p>この旋律はDで始まりDで終わり、D–Fは短3度なので、短調の旋法です。D自然的短音階ならB♭ですが、ここではBがすべてナチュラル(赤)で、上げられた${deg(6)}です。旋法はD${N(M.FIND_MODE[0])}です。</p>
      <p>調号に注意してください。旋法の音楽は、使う音の長音階の調号で書かれることも、主音のふつうの長調・短調の調号と臨時記号で書かれることもあります。どちらにしても、決め手は主音と各度であり、調号ではありません。</p>
      ${score({ clef: 'treble', key: 'F', time: '3/4', notes: "G4q A4q Bb4q | D5h C5q | Bb4q A4q F4q | G4h.", play: true, bpm: 96, label: "フラット1つでGを中心とする旋律: Gドリア" })}
      <p>フラットは1つですが、旋律はGを中心にしてGで終わり、B♭(短3度)とE♮(G短調に対して上げられた${deg(6)})があります。Gドリアです。</p>`,
    cam: { target: [ST.find + 0.4, 1.6, 0], az: -2, el: 6, dist: 70 }, lit: 'melody', look: {}, scene: 'find',
    fig: "終止音を探し、次に決め手の音を探す",
  },
  {
    kicker: '8.2', title: "フレーズと記号", sub: "a a、a a′、a b",
    body: `
      <p class="lede"><b>フレーズ</b>とは、終止で終わる音楽的なひとまとまりです。似て聞こえるフレーズは音楽に統一感を与え、覚えやすくします。違うフレーズは変化と対照を与えます。</p>
      <p>フレーズは旋律で比べられ、小文字の記号が付けられます。</p>
      <ul>
        <li><b>a a</b>: フレーズと、その文字どおりの反復。</li>
        <li><b>a a′</b>(「aプライム」): フレーズと、その変化をつけた反復。たいてい出だしは同じで、終わりが変わります。</li>
        <li><b>a b</b>: 旋律が対照的な2つのフレーズ。</li>
      </ul>
      ${phrases(M.ROW.slice(0, 2), "フレーズa、続いてaプライム: 最初の小節は同じで、終わりが新しい")}
      ${phrases(M.ROW.slice(2), "フレーズb、続いてもう一度a")}
      <p>図の4つのフレーズには${M.ROW_L.map(l => `<i>${l}</i>`).join(' ')}と記号が付いています。フレーズ2はフレーズ1と同じように始まりますが終わりが違うので<i>a′</i>、フレーズ3は新しい旋律なので<i>b</i>、フレーズ4はフレーズ1とまったく同じなので、また<i>a</i>です。</p>
      <p>記号は旋律を表します。2つのフレーズが旋律を共有しながら違う終止で終わることもあり(a a′)、終止を共有しながらa bであることもあります。</p>`,
    cam: { target: [ST.letters, 0.6, 0], az: -2, el: 6, dist: 84 }, lit: 'ph1', look: {}, scene: 'letters',
    fig: "a、a′、b、a",
  },
  {
    kicker: '8.2', title: "楽節", sub: "前楽節と後楽節",
    body: `
      <p class="lede">2つのフレーズが組み合わさって<b>楽節</b>になることがあります。最初の<b>前楽節</b>は不完全な終止で終わり、2番目の<b>後楽節</b>が完全な終止で答えます。</p>
      <p>問いと答えのように、前楽節は未完の響きで止まり(ほとんどの場合Vの<b>半終止</b>)、後楽節は正格終止(ほとんどの場合<b>完全正格終止</b>)で落ち着きます。</p>
      ${phrases(M.PARALLEL, "C長調の楽節: 前楽節はVの半終止で終わり、後楽節はV7からIの完全正格終止で終わる")}
      <p>ここでは前楽節がV(${M.PHRASES.a.chords.slice(-2).join('–')})で終わります。${M.CAD_NAME[M.cadence('a')]}です。後楽節は旋律に${deg(1)}を置いて${M.PHRASES.a2.chords.slice(-2).join('–')}終わります。${M.CAD_NAME[M.cadence('a2')]}です。2番目の終止は1番目より強いので、2つのフレーズは1つの楽節になります。</p>
      <p>試金石は終止です。両方のフレーズが完全に終わるか、2番目が1番目より弱く終わるなら、2つのフレーズは楽節ではありません。</p>
      <p>図では各フレーズが終止を載せています。不完全は青、完全は赤です。</p>`,
    cam: { target: [ST.period, 4.0, 0], az: -2, el: 6, dist: 58 }, lit: 'parallel', look: {}, scene: 'period',
    fig: "問い、そして答え",
  },
  {
    kicker: '8.2', title: "平行楽節と対照楽節", sub: "出だしを比べる",
    body: `
      <p class="lede">楽節は、2つのフレーズの旋律が似ていれば<b>平行</b>、違っていれば<b>対照</b>です。</p>
      <ul>
        <li><b>平行楽節</b>では、後楽節が前楽節と同じように始まり、そのあとより強い終止に至るために変化します: <i>a a′</i>。</li>
        <li><b>対照楽節</b>では、後楽節が違う旋律です: <i>a b</i>。</li>
      </ul>
      ${phrases(M.CONTRAST, "対照楽節: 後楽節は新しい旋律で始まり、完全正格終止で終わる")}
      <p>この後楽節はAで始まって下行します。前楽節がEからCへ上行したのとは違う、新しい旋律なので、この楽節は${M.periodKind(M.CONTRAST)}です。終止は平行楽節と同じです: ${M.cadence('a')}、続いて${M.cadence('b')}。</p>
      <p>各フレーズの最初の1、2小節を聴いてください。後楽節が前楽節の旋律で始まれば、その楽節は平行です。終わりはどちらでも違います。終止が違わなければならないからです。</p>`,
    cam: { target: [ST.period, -0.6, 0], az: -2, el: 6, dist: 70 }, lit: 'contrasting', look: {}, scene: 'period',
    fig: "上は平行、下は対照",
  },
  {
    kicker: '8.2', title: "フレーズ群と二重楽節", sub: "フレーズがまとまっていても、1つの楽節ではない場合",
    body: `
      <p class="lede">フレーズの組や集まりがすべて楽節になるわけではありません。大きなまとまりも、終止の強さという同じ試金石で名づけます。</p>
      <ul>
        <li><b>フレーズ群</b>は、3つ以上のフレーズがまとまりをなしていても、前楽節と後楽節としては対にならないもの。多くは、最後に完全な終止が1つ来る前に、不完全な終止がいくつかあります。</li>
        <li><b>二重楽節</b>は、2組に分かれた4つのフレーズで、2番目のフレーズの終止が4番目の終止より弱いものです。全体は、2つのフレーズの半分ずつでできた楽節です。</li>
        <li>両方とも完全に終わる2つのフレーズは<b>フレーズの対</b>であり、楽節ではありません。最初のフレーズが問いを立てていないからです。</li>
      </ul>
      ${phrases(M.GROUP, "3つのフレーズ: 半終止、半終止、完全正格終止")}
      <p>この3つのフレーズは${M.GROUP.map(k => M.cadence(k)).join(', ')}で終わります。不完全な終わりが2つ、そのあとに完全な終止が1つです。${M.GROUP_L.map(l => `<i>${l}</i>`).join(' ')}と記号が付き、合わせてフレーズ群になります。</p>
      <p>これらの名前は教科書によって違うものもあります。試験で求められるのは、楽節(平行と対照)と記号a、a′、bを見分けることです。</p>`,
    cam: { target: [ST.group, 0.6, 0], az: -2, el: 6, dist: 74 }, lit: 'group', look: {}, scene: 'group',
    fig: "3つのフレーズ、1つの結び",
  },
  {
    kicker: '8.3', title: "歌の部分", sub: "導入、ヴァース、コーラス、リフレイン、間奏、ブリッジ",
    body: `
      <p class="lede">長い曲は部分からできていて、よく使われるものには名前があります。試験では、これらの名前は抜粋のなかの場所を指します(「ブリッジでは…」)。部分に自分で名前をつけることは求められません。</p>
      <ul>
        <li><b>導入</b>: 主要な素材の前の冒頭の楽節で、調、テンポ、雰囲気を決めます。</li>
        <li><b>ヴァース</b>: 音楽は戻ってくるが、そのたびに新しい歌詞がつく部分。</li>
        <li><b>コーラス</b>: 同じ音楽と同じ歌詞で戻ってくる部分で、ふつう歌の主要な着想です。</li>
        <li><b>リフレイン</b>: 各ヴァースの終わりに戻ってくる、1行か2行の歌詞と音楽。コーラス全体を指して使うこともあります。</li>
        <li><b>間奏</b>: 主要な部分のあいだの楽節で、器楽のことが多い。</li>
        <li><b>ブリッジ</b>: 対照的な部分で、ふつう1回だけ聞かれ、なじみの素材に戻る道を開きます。</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', key: 'G', notes: "D4q G4q G4q A4q | B4q A4q G4q E4q | D4q E4q G4q A4q | B4h A4h | B4q D5q D5q B4q | G4w", over: ['verse', ...Array(13).fill(''), 'refrain'], play: true, bpm: 104, label: "2小節のリフレインで終わるヴァース" })}
      <p>図の歌には、ヴァースが${M.count(M.SONG, 'verse')}つ、コーラスが${M.count(M.SONG, 'chorus')}つ(青: 戻ってくる部分)、間奏、ブリッジ、コーダがあり、全部で${M.bars(M.SONG)}小節です。赤いブロックが鳴っている部分です。</p>`,
    cam: { target: [ST.form, 2.0, 0], az: -2, el: 6, dist: 82 }, lit: 'song', look: {}, scene: 'form',
    fig: "歌を部分ごとに",
  },
  {
    kicker: '8.3', title: "コーダとコデッタ", sub: "部分の終わりと曲の終わり",
    body: `
      <p class="lede">2つの部分が全体を締めくくります。<b>コーダ</b>(イタリア語で「しっぽ」)は曲または楽章全体を終わらせ、<b>コデッタ</b>(「小さなしっぽ」)はそのなかの1つの部分を終わらせます。</p>
      <ul>
        <li><b>コデッタ</b>は部分の最後の終止のあとに来てそれを確認するもので、終止を繰り返したり主音を保ったりして、次の部分または反復の前に置かれます。</li>
        <li><b>コーダ</b>は最後の主要な部分と、曲の最後の構造的な終止のあとに来ます。数個の和音のことも長い楽節のこともありますが、新しい主要な部分は加えません。</li>
      </ul>
      ${score({ key: M.KEY, time: '4/4', staves: [{ clef: 'treble', voices: [{ notes: `${M.PHRASES.a2.mel} | B4h C5h | B4h C5h | C5w` }] }, { clef: 'bass', voices: [{ notes: `${M.PHRASES.a2.bass} | G2h C3h | G2h C3h | C3w` }] }],
        under: ['I', '', '', '', 'V7', '', 'I', 'V', 'I', 'V', 'I', 'I'], over: ['', '', '', '', '', '', 'PAC', 'codetta'], play: true, bpm: 100, label: "完全正格終止で終わるフレーズ、続いてVからIを繰り返すコデッタ" })}
      <p>フレーズは完全正格終止で閉じます。そのあとの3小節は何も新しいことを加えず、V–Iを繰り返して主音に落ち着くだけです。コデッタです。</p>
      <p>図の下の時間軸は2つの部分からなる曲で、${M.PIECE.map(([n]) => n).join(', ')}です。最初のA部分はコデッタで終わり、Aが戻ったあとにコーダが続き、全部で${M.bars(M.PIECE)}小節です。</p>`,
    cam: { target: [ST.form, -2.6, 0], az: -2, el: 6, dist: 74 }, lit: 'piece', look: {}, scene: 'form',
    fig: "コデッタは部分を終わらせ、コーダは曲を終わらせる",
  },
];

const cmp = key => s => { const a = M.cmpAt(s, key); return [['mode', `${sh(a.C.tonic)} ${N(a.m)}`], ["比較対象", M.refName(a.m)], ["異なる度", M.altText(a.m) || "なし"], ['notes', T.scale(a.C.tonic, a.m).slice(0, 7).map(sh).join(' ')]]; };
const ph = (ks, ls) => () => [...ks.map((k, i) => [`フレーズ${i + 1}(${ls[i]})`, M.CAD_NAME[M.cadence(k)]])];
export const PLATES = {
  whitekeys: { text: "白鍵の2つの半音は、EとF、BとCという決まった場所にある。どの鍵を主音と呼んでも、その半音は動かないので、始まりの鍵ごとに音程の並びが違い、旋法が異なる。", facts: () => [["半音", "E–F、B–C"], ["1オクターブの白鍵の数", '7']] },
  ladder: { text: "各主音から8つの白鍵: Cイオニア、Dドリア、Eフリギア、Fリディア、Gミクソリディア、Aエオリア、Bロクリア。半音が違う度にくるので、音程の並びが変わる。", facts: s => { const a = M.ladderAt(s); return [['mode', `${sh(a.sc[0])} ${N(a.m)}`], ['steps', M.steps(a.sc).join(' ')], ['third', a.m && M.family(a.m)]]; } },
  brightRef: { text: "C長調、長3度をもつ旋法の基準: イオニアは同一、リディアは4̂を上げ、ミクソリディアは7̂を下げる。", facts: () => [['notes', T.scale(M.BRIGHT.tonic, 'major').slice(0, 7).map(sh).join(' ')]] },
  brightMode: { text: "C上の長3度をもつ旋法。C長調と異なる度は赤。", facts: cmp('bright') },
  darkRef: { text: "A自然的短音階(エオリア)、短3度をもつ旋法の基準: ドリアは6̂を上げ、フリギアは2̂を下げ、ロクリアは2̂と5̂を下げる。", facts: () => [['notes', T.scale(M.DARK.tonic, 'natural').slice(0, 7).map(sh).join(' ')]] },
  darkMode: { text: "A上の短3度をもつ旋法。A自然的短音階と異なる度は赤。", facts: cmp('dark') },
  melody: { text: "旋律はDで始まりDで終わり(青)、第3音はF(短)で、Bはナチュラル(赤)、D短調に対して上げられた6̂。Dドリア。", facts: () => [['final', sh(M.FIND.tonic)], ['third', T.interval(M.FIND.tonic, 'F4').long], ["決め手になる度", "B♮、上げられた6̂"], ['mode', `D ${N(M.FIND_MODE[0])}`]] },
  ...Object.fromEntries(M.ROW.map((k, i) => [`ph${i}`, { text: "旋律を線(高いほど高い音)で、終止を最後のタグとして示したフレーズ。記号は、その旋律をほかと比べたもの。", facts: () => [['letter', M.ROW_L[i]], ['cadence', M.CAD_NAME[M.cadence(k)]], ['chords', M.PHRASES[k].chords.join(' ')]] }])),
  parallel: { text: "平行楽節: 前楽節は半終止で終わり、後楽節は同じように始まって完全正格終止で終わる。", facts: ph(M.PARALLEL, M.letters(M.PARALLEL)) },
  contrasting: { text: "対照楽節: 終止は同じだが、後楽節は新しい旋律。", facts: ph(M.CONTRAST, M.letters(M.CONTRAST)) },
  group: { text: "まとまりをなす3つのフレーズ。最後の終止だけが完全: フレーズ群であり、楽節ではない。", facts: ph(M.GROUP, M.GROUP_L) },
  song: { text: "歌の形式: 導入、ヴァースとコーラスが2回(間に間奏)、ブリッジ、最後のコーラス、コーダ。コーラス(青)は同じ歌詞と音楽で戻ってくる。", facts: s => { const a = M.sectionAt(M.SONG, M.U(s, 'form')); return [['now', M.SONG[a.i][0]], ['measures', `${M.SONG[a.i][1]}`], ['total', `${M.bars(M.SONG)} measures`]]; } },
  piece: { text: "2つの部分からなる曲: Aはコデッタで閉じ、対照的なB、再びAは曲を終わらせるコーダで閉じる。", facts: s => { const a = M.sectionAt(M.PIECE, M.U(s, 'form')); return [['now', M.PIECE[a.i][0]], ['measures', `${M.PIECE[a.i][1]}`], ['total', `${M.bars(M.PIECE)} measures`]]; } },
};

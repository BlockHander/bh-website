// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Chords, numerals and figures come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T, sh } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ch = (ns, d = 'w') => `[${ns.join(' ')}]${d}`;
const names = ns => ns.map(n => sh(n)).join(' ');
// a Roman numeral for reading: 'V65' → V⁶₅, 'viio7' → vii°⁷
export const rn = num => { const m = /^(.*?)(7|65|43|42|64|6)?$/.exec(num), base = m[1].replace(/o/g, '°'), f = T.figParts(m[2] ?? '');
  return base + (f.length === 2 ? `<sup>${f[0]}</sup><sub>${f[1]}</sub>` : f.length ? `<sup>${f[0]}</sup>` : ''); };
const QN = T.QUALITY_NAMES;
const fig = f => f.join('/');

// the examples the pages play
const G7 = M.STACK, CTRI = T.chord('C4', 'M');
const INV = M.positions(M.INV_TRIAD), INV_NUM = ['i', 'i6', 'i64'];             // E minor as i in E minor
const SEVPOS = M.sevPos;
const DIM43 = { bass: 'F3', q: 'ø7', inv: 2 };                                // spell: a half-diminished 4/3 chord over F
const DIM43_ROOT = T.transpose(DIM43.bass, '-d5'), DIM43_NOTES = T.chord(DIM43_ROOT, DIM43.q);   // F is the fifth: root a d5 below
const DIM43_NUM = T.analyze('C', [DIM43.bass, ...DIM43_NOTES.filter(n => T.name(n) !== T.name(DIM43.bass)).map(n => T.transpose(n, 'P8'))]);

export const PAGES = [
  {
    kicker: "第3章", title: "三和音と七の和音", sub: "和音の種類、ローマ数字、転回形、数字付き低音",
    body: `
      <p class="lede">和音とは、3つ以上の音が同時に聞こえるものです。このコースで学ぶ音楽では、和音は3度を積み重ねてつくられ、4つの記号でどの和音も表せます。根音、種類、調のなかでの音階上の度数、そして低音にどの音があるかです。</p>
      <p>この図ではC長調の4つの和音を鳴らします。どれも五線上の積み重ね(各音は直前の音の1つ上の線または間)と、鍵盤上の鍵の組で示され、根音は赤です。</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${ch(M.OPEN[0].notes, 'h')} ${ch(M.OPEN[1].notes, 'h')} | ${ch(M.OPEN[2].notes, 'h')} ${ch(M.OPEN[3].notes, 'h')} | ${ch(M.OPEN[0].notes)}`, under: [...M.OPEN_PROG, 'I'], play: true, bpm: 72, label: "C長調のI、vi、IV、V7、Iを、積み重ねた全音符と二分音符とローマ数字で示す" })}
      <p>この章では和音を3通りの方法で呼びます。<b>種類</b>(長、短、減、増。七の和音は5種類)は、積み重ねの音程を表します。<b>ローマ数字</b>は根音の音階上の度数を示し、大文字か小文字か、そして付く記号で種類も示します。<b>アラビア数字</b>はバロックの略記法である数字付き低音に由来し、和音のどの構成音が低音にあるかを示します。</p>
      <p>試験ではこの3つすべてが、楽譜と聴音の両方で問われます。選択問題の約半分は聴いて答えるもので、和声聴音と数字付き低音の問題はローマ数字と数字で答えます。</p>`,
    cam: { target: [ST.open + 0.2, 1.4, 0], az: -4, el: 18, dist: 56 }, lit: 'progression', look: {}, scene: 'open',
    fig: "3度で積み重ねた4つの和音",
  },
  {
    kicker: '3.1', title: "和音とは何か", sub: "3度の積み重ね。根音、第3音、第5音、第7音",
    body: `
      <p class="lede"><b>和音</b>とは、3つ以上の音が一緒に鳴るものです。1つずつ続けて聞こえても、耳がひとまとまりに聞き取る音もそう呼ばれ、いちばん多いのは<b>アルペジオ</b>(和音を1音ずつ弾くこと)です。</p>
      <p>西洋音楽には基本の種類が2つあり、どちらも<b>3度の積み重ね</b>、つまり五線の隣り合う線どうし、または隣り合う間どうしの音でできています。</p>
      <ul>
        <li><b>三和音</b>は3つの異なる音からなり、3度と3度を重ねたものです。</li>
        <li><b>七の和音</b>は4つの音からなり、3度がもう1つ上に重なります。</li>
      </ul>
      <p>こう積み重ねると、それぞれの<b>構成音</b>に名前がつきます。和音の土台となる最低の音が<b>根音</b>で、その上に<b>第3音</b>、<b>第5音</b>、七の和音では<b>第7音</b>が来ます。これらは根音からの音程にちなんだ名前です。図では、${names(G7)}が${sh(G7[0])}から積み上がっています: ${M.STACK_IVL.slice(1).map((iv, i) => `${sh(G7[i + 1])}の${M.ROLES[i + 1]}は、その上の${iv.long}`).join(', ')}。</p>
      ${score({ clef: 'treble', notes: `${CTRI.map(n => n + 'q').join(' ')} ${ch(CTRI, 'h')} | ${G7.map(n => n + 'q').join(' ')} ${ch(G7)}`, under: ['root', 'third', 'fifth', 'triad', 'root', 'third', 'fifth', 'seventh', "七の和音"], play: true, bpm: 88, label: "Cの長三和音とGの七の和音を、それぞれアルペジオで弾いてから同時に鳴らす" })}
      <p>和音をどう広げても並べ替えても、構成音の名前は音についたままです。${sh(G7[0])}は、どのオクターブのどの声部にあっても、この和音の根音です。同じ音名が2回出てくる重複音は、構成音を増やしません。</p>`,
    cam: { target: [ST.stack + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'members', look: {}, scene: 'stack',
    fig: "根音、第3音、第5音、第7音",
  },
  {
    kicker: '3.1', title: "三和音の種類", sub: "長、短、減、増",
    body: `
      <p class="lede">三和音の2つの3度は、それぞれ長(半音4つ)にも短(半音3つ)にもなります。この4通りの組み合わせが三和音の4つの<b>種類</b>で、それぞれ独自の響きがあります。</p>
      ${tbl(['quality', 'symbol', "下の3度", "上の3度", 'fifth', "C上"], M.TRIADS.map(t => [t.name, { M: 'M', m: 'm', d: "d または °", A: "A または +" }[t.q], t.thirds[0].name, t.thirds[1].name, t.fifth.name, names(t.notes)]))}
      <p>長三和音と短三和音は完全5度が共通で、違いは第3音にあります。長三和音は下に長3度、短三和音は下に短3度があります。減三和音は短3度を2つ重ねるので5度が減5度になり、増三和音は長3度を2つ重ねるので5度が増5度になります。この図では根音をCに固定し、3度だけを変えます。3度は五線の横でブロックの大きさとして伸び縮みします。</p>
      ${score({ clef: 'treble', notes: M.TRIADS.map(t => ch(t.notes, 'h')).join(' '), under: M.TRIADS.map(t => t.name), play: true, bpm: 60, label: "C上の長・短・減・増三和音" })}
      <p>耳で聞くと、長三和音は明るく安定しています。短三和音はもっと暗いのに、やはり安定しています。減三和音は不協和な5度のせいで緊張感があります。増三和音は不安定で、いくつもの方向に進めそうに聞こえます。</p>
      <p>リードシートでは、三和音を根音の音名と種類の略号で表します: ${M.TRIADS.map(t => `<b>${M.leadSym('C', t.q)}</b>(C ${t.name})`).join(', ')}。減三和音はC°、増三和音はCaugとも書きます。</p>
      ${listen(M.TRIADS.map(t => ch(t.notes, 'h')).reverse().join(' '), { bpm: 60, text: "同じ4つを逆の順番で" })}`,
    cam: { target: [ST.quality - 1.0, 1.2, 0], az: -4, el: 16, dist: 50 }, lit: 'thirds', look: {}, scene: 'quality',
    fig: "2つの3度、4つの種類",
  },
  {
    kicker: '3.2', title: "長調の全音階上の三和音", sub: "各音階音上の三和音、ローマ数字",
    body: `
      <p class="lede">調の音階の各度の上に、その調の音だけを使って作った三和音を<b>全音階的</b>三和音といいます。1つの調に7つあり、<b>ローマ数字</b>がそれぞれを根音の度数で呼びます。</p>
      <p>大文字か小文字かで種類がわかります。<b>大文字</b>は長三和音、<b>小文字</b>は短三和音で、°の付いた小文字は減三和音、+の付いた大文字は増三和音です。どの長調でも並び方は同じです。</p>
      ${tbl(['degree', ...M.MAJOR.map(c => deg(c.d))], [['triad', ...M.MAJOR.map(c => rn(c.num))], ['quality', ...M.MAJOR.map(c => c.q)], ["D長調", ...M.MAJOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MAJ_KEY, notes: M.MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MAJOR.map(c => c.num), play: true, bpm: 80, label: "D長調の7つの全音階的三和音とそのローマ数字" })}
      <p>長三和音が3つ(I、IV、V)、短三和音が3つ(ii、iii、vi)、減三和音が1つ(vii°)です。種類は調ではなく、音階の半音がどこにあるかで決まります。C長調なら白鍵だけで同じ並びになります。</p>
      <p>和音は根音の音階上の度数でも呼ばれます。<b>主</b>和音(I)、<b>上主</b>和音(ii)、<b>中</b>和音(iii)、<b>下属</b>和音(IV)、<b>属</b>和音(V)、<b>下中</b>和音(vi)、<b>導</b>和音(vii°)です。</p>`,
    cam: { target: [ST.major - 0.2, 1.6, 0], az: -3, el: 16, dist: 62 }, lit: 'majorTriads', look: {}, scene: 'major',
    fig: "D長調の三和音",
  },
  {
    kicker: '3.2', title: "短調の全音階的三和音", sub: "上げられた導音によって、Vは長三和音、vii°は減三和音になる",
    body: `
      <p class="lede">短調の音階には複数の形があります。${deg(5)}と${deg(7)}の上の和音は、ふつう和声的短音階の<b>上げられた導音</b>を使い、残りは自然的短音階からとります。</p>
      ${tbl(['degree', ...M.MINOR.map(c => deg(c.d))], [['triad', ...M.MINOR.map(c => rn(c.num))], ['quality', ...M.MINOR.map(c => c.q)], ["D短調", ...M.MINOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MIN_KEY, notes: M.MINOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MINOR.map(c => c.num), play: true, bpm: 80, label: "D短調の7つの全音階的三和音。Vとvii°にはC♯が入る" })}
      <p>D短調では導音は${sh(M.LT_MINOR)}で、調号にはないので臨時記号で書かれます。これによって属和音が<b>長</b>三和音(${names(T.roman(M.MIN_KEY, 'V').notes)})になり、長調のVと同じように主和音へ引き寄せます。${deg(7)}の上の三和音は<b>減</b>三和音(${names(T.roman(M.MIN_KEY, 'viio').notes)})、つまり導三和音になります。</p>
      <p>上げた音がなければ、自然的短音階では短三和音の<b>v</b>(${names(M.NATURAL_V.notes)})と、下主音${sh(M.SUBTONIC)}の上の長三和音の<b>VII</b>(${names(M.NATURAL_VII.notes)})になります。どちらも使われますが、頻度は低めです。短三和音のvには導音がなく、VIIはふつうIIIへ進みます。</p>
      ${listen(`${ch(M.NATURAL_V.notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'V').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')}`, { bpm: 72, text: "v–i、続いてV–i" })}
      <p>中音の和音は長三和音(III)のままです。ふつう自然的な${deg(7)}を使うからで、上げた音を使うと増三和音(${names(M.III_AUG)})になりますが、これはまれです。つまり短調では、i、ii°、III、iv、V、VI、vii°となります。</p>`,
    cam: { target: [ST.minor - 0.2, 1.8, 0], az: -3, el: 16, dist: 62 }, lit: 'minorTriads', look: {}, scene: 'minor',
    fig: "D短調の三和音",
  },
  {
    kicker: '3.3', title: "転回形", sub: "基本形、第1転回形、第2転回形",
    body: `
      <p class="lede">和音の音は、どんな順序や間隔で並べてもかまいません。大切なのは最低音である<b>低音</b>で、これが和音の<b>形</b>を決めます。</p>
      <ul>
        <li><b>基本形</b>: 根音が低音にある。</li>
        <li><b>第1転回形</b>: 第3音が低音にある。</li>
        <li><b>第2転回形</b>: 第5音が低音にある。</li>
      </ul>
      <p>この図では、E短三和音の最低音を1オクターブ上げて転回します: ${INV.map((p, i) => `${p.slice().sort((a, b) => T.midi(a) - T.midi(b)).map(sh).join('–')} (${M.INV_NAMES[i]})`).join(', then ')}。和音はそのつどE短三和音のままで、変わるのは低音だけです。</p>
      ${score({ clef: 'treble', notes: INV.map(p => ch(p, 'h')).join(' '), under: INV_NUM, play: true, bpm: 72, label: "E短三和音の基本形、第1転回形、第2転回形" })}
      <p>数えるのは低音だけです。上の音はどんな順序やオクターブでも、和音の形は変わりません。</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B4', 'E5'], 'h')} ${ch(['E4', 'B4', 'G5'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "G2h G3h" }] }], under: ['i6', 'i6'], play: true, bpm: 72, label: "低音にGがあるE短三和音を2通りの配置で。どちらも第1転回形" })}
      <p>転回形は基本形より軽く響き、とくに第2転回形はもっとも不安定です。形を調べるには、和音を3度で綴って根音を見つけ、どの構成音がいちばん低いかを確かめます。</p>`,
    cam: { target: [ST.inversion + 0.4, 1.6, 0], az: -4, el: 18, dist: 46 }, lit: 'inv', look: {}, scene: 'inversion',
    fig: "1つの三和音、3つの低音",
  },
  {
    kicker: '3.3', title: "数字付き低音", sub: "アラビア数字: 低音からの音程",
    body: `
      <p class="lede">バロックの作曲家は、低音の旋律とその下の数字だけを書き、鍵盤奏者が和音を補いました。この数字(<b>数字</b>)は低音からの音程で、いまも転回形を表すのに使います。</p>
      <p>それぞれの数字は、低音からある構成音までの音程を音名で数えたものです。オクターブは関係ありません。10度は3、12度は5と数えます(オクターブ違いならどれでも構いません)。図では、3つの音${names(M.FIG_UP)}はそのままで低音だけが動き、その上の音程が数字になります。</p>
      ${tbl(['bass', ...M.FIG_UP.map(n => `${sh(n)}まで`), 'figure', 'position'], M.FIGS.map((f, i) => [sh(f.bass), ...f.each.map(e => `${e.iv.name} → ${e.fig}`), fig(f.figs), M.INV_NAMES[i]]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FIG_BASS.map(() => ch(M.FIG_UP, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.FIG_BASS.map(b => b + 'h').join(' ') }] }], under: M.FIGS.map(f => fig(f.figs)), play: true, bpm: 66, label: "GのあとB、そのあとDを低音にした上のD、G、B: 数字は5/3、6/3、6/4" })}
      <p>完全な数字は要点だけに縮め、ローマ数字のあとに書きます。</p>
      ${tbl(['position', "完全な数字", 'written', "Gの上のG長三和音"], [["基本形", '5/3', 'none', rn('I')], ["第1転回形", '6/3', '6', rn('I6')], ["第2転回形", '6/4', '6/4', rn('I64')]])}
      <p>つまり1つの記号にすべてが入っています。Cのなかの V<sup>6</sup> は、第3音のBが低音にあるGの長三和音(V)です。ローマ数字と数字で、根音の音階上の度数、種類、低音の音がわかります。</p>`,
    cam: { target: [ST.figures - 1.0, 0.8, 0], az: -3, el: 8, dist: 40 }, lit: 'figs', look: {}, scene: 'figures',
    fig: "低音からの音程",
  },
  {
    kicker: '3.3', title: "数字付き低音の実施", sub: "数字内の臨時記号、リードシート記号",
    body: `
      <p class="lede">数字付き低音を<b>実施する</b>とは、それが示す和音を1つずつ組み立てることです。数字を各低音の上の音程として読み、調に合わせて綴り、和音にローマ数字をつけます。</p>
      <p>調号から音を変える記号が2つあります。</p>
      <ul>
        <li><b>斜線</b>または<b>プラス</b>の付いた数字(6+)は、その音を半音上げます。</li>
        <li>数字のない<b>臨時記号だけ</b>は、低音の上の<b>第3音</b>に適用されます。Aの下の♯はC♯を意味します。</li>
      </ul>
      <p>この図では、D短調(フラット1つ)のこの低音を、和音ごとに実施します。</p>
      ${score({ clef: 'bass', key: M.REAL_KEY, notes: M.REAL.map(c => c.bass + 'h').join(' '), under: M.REAL.map(c => c.fig === '' ? '' : c.fig), play: true, bpm: 80, label: "D短調の数字付き低音: D、6が上げられたE、6のF、G、シャープ付きのA、D" })}
      ${tbl(['bass', 'figure', 'means', 'chord', 'numeral'], M.REAL.map(c => [sh(c.bass), c.fig || "なし(5/3)", c.fig === '6+' ? "3度と上げられた6度" : c.fig === '♯' ? "上げられた3度と5度" : c.fig === '6' ? "3度と6度" : "3度と5度", names(c.pcs.map(n => n + '4')), rn(c.num)]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.REAL.map(c => ch(c.up, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.REAL.map(c => c.bass + 'h').join(' ') }] }], key: M.REAL_KEY, under: M.REAL.map(c => c.num), over: M.REAL.map(c => c.sym), play: true, bpm: 80, label: "D短調での実施: i、vii減6、i6、iv、V、i。上にリードシート記号" })}
      <p>上げられた音は導音${sh(M.LT_MINOR)}です。和声的短音階が必要とし、調号に欠けているものを、数字が補っています。</p>
      <p><b>リードシート記号</b>はポピュラー音楽やジャズで旋律の上に書かれ、調とは関係なく、根音の音名と種類で和音を呼びます。DmはD短調、AはAの長三和音です。根音以外が低音のときはスラッシュで低音を足します。Dm/FはFの上のD短三和音で、D短調のi<sup>6</sup>と同じ和音です。</p>`,
    cam: { target: [ST.realize + 0.2, 0.8, 0], az: -2, el: 6, dist: 60 }, lit: 'realization', look: {}, scene: 'realize',
    fig: "実施された数字付き低音",
  },
  {
    kicker: '3.4', title: "七の和音の種類", sub: "長七、属七、短七、半減七、減七の和音",
    body: `
      <p class="lede">七の和音は、三和音の上に3度をもう1つ重ねたもので、根音の7度上に音があります。種類は、三和音の種類と7度の大きさの両方で決まります。</p>
      ${tbl(['name', 'symbol', 'triad', 'seventh', "E上"], M.SEVENTHS.map(c => [c.name, `${M.SEV_ABBR[c.q]}`, QN[c.triad], c.seventh.name, names(c.notes)]))}
      <p>2語の名前も同じように読みます。最初が三和音、次が7度です。<b>長長</b>(MM7、またはM7)は、長三和音と長7度。<b>長短</b>(Mm7)は、長三和音と短7度で、${deg(5)}の上に作られて属和音として働くものを<b>属七の和音</b>といいます。<b>短短</b>(mm7、またはm7)。<b>半減七</b>(ø7、減短)は、減三和音と短7度。<b>減七</b>(°7、減減)は、減三和音と減7度で、短3度が3つ積み重なっています。</p>
      ${score({ clef: 'treble', notes: M.SEVENTHS.map(c => ch(c.notes, 'h')).join(' '), under: M.SEVENTHS.map(c => M.SEV_ABBR[c.q]), play: true, bpm: 60, label: "E上の5種類の七の和音" })}
      <p>耳で聞くときは、まず7度に注意します。長7度はオクターブの半音下にある、鋭く近い不協和音で、短7度はやわらかい響きです。そのうえで、下にある三和音を聞き取ります。等しい短3度でできた減七の和音は、すべてのなかでもっとも緊張感が強く、対称的です。</p>`,
    cam: { target: [ST.sevenths - 1.0, 1.0, 0], az: -4, el: 16, dist: 52 }, lit: 'thirds7', look: {}, scene: 'sevenths',
    fig: "3つの3度、5つの種類",
  },
  {
    kicker: '3.4', title: "全音階的七の和音", sub: "属七の和音、不協和音としての7度",
    body: `
      <p class="lede">音階の各度の上に七の和音を作ると、その調の全音階的七の和音になります。三和音と同じように呼び、ローマ数字のあとに7をつけます。</p>
      ${tbl(['', ...[1, 2, 3, 4, 5, 6, 7].map(deg)], [['major', ...M.SEV_MAJOR.map(c => rn(c.num))], ['quality', ...M.SEV_MAJOR.map(c => M.SEV_ABBR[c.q])], ['minor', ...M.SEV_MINOR.map(c => rn(c.num))], ['quality', ...M.SEV_MINOR.map(c => M.SEV_ABBR[c.q])]])}
      ${score({ clef: 'treble', notes: M.SEV_MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.SEV_MAJOR.map(c => c.num), play: true, bpm: 72, label: "C長調の全音階的七の和音" })}
      <p>長調でも(上げられた導音を使う)短調でも、${deg(5)}の上の和音は長短七の和音で、<b>属七の和音</b> V<sup>7</sup> です。導七の和音は、長調では半減七(vii<sup>ø7</sup>)、短調では減七(vii<sup>°7</sup>)です。上主音の七の和音は、長調では短七(ii<sup>7</sup>)、短調では半減七(ii<sup>ø7</sup>)です。</p>
      <p>根音の7度上の音は不協和音なので、和音の7度は<b>和音の不協和音</b>です。自然に<b>解決</b>へ向かう構成音で、ふつうは順次下行します。Cの V<sup>7</sup>–I(図)では、7度の${sh(M.RES_SEVENTH)}は${sh(T.transpose(M.RES_SEVENTH, '-m2'))}に下がり、導音の${sh(M.RES_LT)}はCに上がります。</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(M.RES_FROM.up, 'h')} ${ch(M.RES_TO.up, 'h')}` }] }, { clef: 'bass', voices: [{ notes: `${M.RES_FROM.bass}h ${M.RES_TO.bass}h` }] }], under: ['V7', 'I'], play: true, bpm: 60, label: "C長調のV7からI: FはEに下がり、BはCに上がる" })}`,
    cam: { target: [ST.resolve - 1.0, 0.6, 0], az: -3, el: 8, dist: 38 }, lit: 'chordal7', look: {}, scene: 'resolve',
    fig: "7度は下行する",
  },
  {
    kicker: '3.5', title: "七の和音の転回形と数字", sub: '7, 6/5, 4/3, 4/2',
    body: `
      <p class="lede">七の和音は構成音が4つあるので、三和音より形が1つ多くなります。7度が低音にある<b>第3転回形</b>です。</p>
      ${tbl(['bass', 'position', "完全な数字", 'written', "Cの中のG7"], SEVPOS.map((p, i) => [M.ROLES[i], M.INV_NAMES[i], ['7/5/3', '6/5/3', '6/4/3', '6/4/2'][i], T.figParts(T.SEVENTH_FIGS[i]).join('/'), rn(M.SEV_INV_NUMS[i])]))}
      <p>書かれる数字は、根音と7度の位置を示す音程を残したものです。第1転回形では、7度は低音の<b>5</b>上、根音は<b>6</b>上です。第2転回形では、7度が<b>3</b>、根音が<b>4</b>。第3転回形では、根音が低音の<b>2</b>上(7度そのもの)で、第3音が<b>4</b>上です。</p>
      ${score({ clef: 'bass', notes: SEVPOS.map(p => ch(p, 'h')).join(' '), under: M.SEV_INV_NUMS, play: true, bpm: 66, label: "低音部の五線上のG7。基本形、第1転回形、第2転回形、第3転回形" })}
      <p>図はG7を4つの形に回します。低音は赤です。どの転回形にも2度(GとFのあいだ)が現れることに注目してください。7度をひっくり返すと2度になります。</p>
      <p>7度は下行しなければならないので、V<sup>4</sup><sub>2</sub>(7度が低音)はI<sup>6</sup>に解決し、低音は主和音の第3音へ下りていきます。</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'G4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "F2h E2h" }] }], under: ['V42', 'I6'], play: true, bpm: 60, label: "CのV4/2からI6への解決: 低音のFはEに下がる" })}`,
    cam: { target: [ST.seventhinv + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'sevInv', look: {}, scene: 'seventhinv',
    fig: "G7、4つの低音",
  },
  {
    kicker: '3.5', title: "どんな和音にも名前をつける", sub: "根音、種類、音階上の度数、低音を、楽譜でも耳でも",
    body: `
      <p class="lede">この章のラベルはどれも、同じ問いに答えています。根音は何か、種類は何か、根音は調の何度にあたるか、低音にはどの構成音があるか、です。</p>
      <p>音からラベルへ:</p>
      <ol>
        <li>音を3度の積み重ね(音名が線または間1つ分ずつ離れた音)に並べ替えます。積み重ねの最下部が<b>根音</b>です。</li>
        <li>3度(と7度)を測って<b>種類</b>を調べます。</li>
        <li>調のなかでの根音の度数を見つけ、種類に合わせて大文字小文字を選んで<b>ローマ数字</b>にします。</li>
        <li>どの構成音がいちばん低いかを見て、<b>数字</b>を決めます。</li>
      </ol>
      <p>ラベルから音へは、逆にたどります。${sh(DIM43.bass)}の上にある4/3の形の半減七の和音を考えます。4/3では低音が第5音なので、根音は減5度下の${sh(DIM43_ROOT)}です。${names(DIM43_NOTES)}を積み重ね、${sh(DIM43.bass)}を最下部に置きます。C長調では${rn(DIM43_NUM)}になります。</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'A4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "F3h E3h" }] }], under: [DIM43_NUM, 'I6'], play: true, bpm: 60, label: "C長調で、Fを低音とするvii半減4/3から、I6へ進む" })}
      <p>耳では、低音を追いかけます。各和音の最低音を歌い、それが根音かどうかを判断します。次に種類を判断します。長か短か、7度があるかないかです。進行のなかでは文脈が選択肢を絞ります。長調で長三和音なら、I、IV、Vのどれかです。</p>
      ${listen(`${ch(['C3', 'E4', 'G4', 'C5'], 'h')} ${ch(['F3', 'A4', 'C5', 'D5'], 'h')} ${ch(['G3', 'B3', 'D4', 'F4'], 'h')} ${ch(['C3', 'C4', 'E4', 'G4'], 'h')}`, { bpm: 60, text: "再生: C長調のI、ii⁶₅、V⁷、I" })}`,
    cam: { target: [ST.seventhinv + 0.4, 0.2, 0.6], az: 8, el: 26, dist: 42 }, lit: 'keysSI', look: {}, scene: 'seventhinv',
    fig: "根音、種類、低音",
  },
];

export const PLATES = {
  progression: { text: "C長調の4つの和音を、それぞれ3度の積み重ねとして書いたもの。基本形では根音が最低音なので、各和音の名前は積み重ねの最下部にある。", facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['chord', rn(c.num)], ['notes', names(c.notes)], ['quality', QN[c.quality]]]; } },
  keys0: { text: "鳴っている和音の押された鍵。根音は赤。3度の積み重ねは毎回、音名を1つ飛ばす。C、E、GはDとFを飛ばしている。", facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['keys', names(c.notes)]]; } },
  members: { text: "根音から3度ずつ積み重ねた和音の構成音。どのオクターブや声部にあっても、根音からの音程にちなんで呼ばれる。", facts: () => M.STACK.map((n, i) => [M.ROLES[i], `${sh(n)}${i ? ` (${M.STACK_IVL[i].name})` : ''}`]) },
  keysStack: { text: "鍵盤上では、3度の積み重ねは1つおきの音名を使う。G、B、D、FはA、C、Eを飛ばす。", facts: () => [['letters', M.STACK.map(n => T.name(n)).join(' ')]] },
  triad: { text: "根音はC1つ。動くのは第3音と第5音だけ。種類ごとに3度の組み合わせが違う。", facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [['quality', c.name], ['notes', names(c.notes)], ["リードシート", M.leadSym('C', c.q)]]; } },
  thirds: { text: "三和音の2つの3度をブロックで表し、高さはそれぞれの半音の数。長3度は4、短3度は3。合わせて5度になる。完全5度は半音7つ、減5度は6、増5度は8。", facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [["下の3度", `${c.thirds[0].name} (${c.thirds[0].semis})`], ["上の3度", `${c.thirds[1].name} (${c.thirds[1].semis})`], ['fifth', `${c.fifth.name} (${c.fifth.semis})`]]; } },
  keysQ: { text: "長三和音と短三和音は鍵1つ分だけ違う。第3音が半音離れている。", facts: s => [['keys', names(M.TRIADS[M.qualityAt(s).k].notes)]] },
  majorTriads: { text: "D長調の7つの三和音。1度から7度の上にあり、すべての音が調の音。大文字のローマ数字は長、小文字は短、°は減。", facts: s => { const c = M.MAJOR[M.diatAt(s, 'major').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MAJOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMaj: { text: "鍵盤上のD長調の三和音。F♯とC♯は調号による。", facts: s => [['keys', names(M.MAJOR[M.diatAt(s, 'major').k].notes)]] },
  minorTriads: { text: "D短調の7つの三和音。Vとvii°は和声的短音階の上げられた導音C♯(青)を使い、残りは自然的短音階を使う。", facts: s => { const c = M.MINOR[M.diatAt(s, 'minor').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MINOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMin: { text: "D短調。B♭は調号から、C♯はVとvii°で臨時記号として加えたもの。", facts: s => [['keys', names(M.MINOR[M.diatAt(s, 'minor').k].notes)]] },
  inv: { text: "同じE短三和音の3つの形。低音(赤)にある構成音が形の名前になる。", facts: s => { const a = M.inversionAt(s, 'inversion', M.INV_TRIAD); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)}(${M.ROLES[a.k]})`], ['figure', ['5/3', '6', '6/4'][a.k]]]; } },
  keysInv: { text: "低音(押された最低音の鍵)は赤、和音の残りは青。", facts: s => [['keys', names(M.inversionAt(s, 'inversion', M.INV_TRIAD).now)]] },
  upper: { text: "G長三和音の3つの音。低音が変わるあいだも、その場所にとどまる。", facts: () => [['notes', names(M.FIG_UP)]] },
  fbass: { text: "低音がG長三和音の構成音を順にとる。根音、第3音、第5音。", facts: s => { const k = M.figAt(s).k; return [['bass', sh(M.FIG_BASS[k])], ['member', M.ROLES[k]]]; } },
  figs: { text: "上の各音を、低音から音名で数えた音程。オクターブは省くので、10度は3、12度は5になる。図は残ったものを並べている。", facts: s => { const f = M.FIGS[M.figAt(s).k]; return [...f.each.map(e => [`${sh(f.bass)}から${sh(e.n)}まで`, `${e.iv.long} → ${e.fig}`]), ['figure', fig(f.figs)]]; } },
  fbline: { text: "与えられたもの: D短調の低音と、その下の数字。数字がなければ5/3の和音を表す。6+は6度を上げ、♯だけは第3音を上げる。", facts: () => M.REAL.map(c => [sh(c.bass), c.fig || '(5/3)']) },
  realization: { text: "低音と数字から組み立てた各和音を、3つの上声で表す。上げられた音(青)は導音のC♯。", facts: s => { const c = M.REAL[M.realAt(s).k]; return [["低音、数字", `${sh(c.bass)}, ${c.fig || '5/3'}`], ['chord', names(c.pcs.map(n => n + '4'))], ['numeral', rn(c.num)], ["リードシート", c.sym]]; } },
  seventh: { text: "E上の七の和音。三和音と、根音の上の7度。根音は1つで種類は5つ。", facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['quality', `${c.name} (${M.SEV_ABBR[c.q]})`], ['notes', names(c.notes)], ['triad', QN[c.triad]], ['seventh', c.seventh.long]]; } },
  thirds7: { text: "和音の3つの3度をブロックで表す。赤は長(半音4つ)、青は短(半音3つ)。その横の棒は7度で、半音11、10、9のいずれか。", facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['thirds', c.thirds.map(t => t.name).join(' + ')], ['seventh', `${c.seventh.name}(半音${c.seventh.semis}つ)`]]; } },
  keysS: { text: "鍵盤上の5つの種類。上の音が半音ずつ下がっていく。", facts: s => [['keys', names(M.SEVENTHS[M.seventhAt(s).k].notes)]] },
  v7: { text: "C長調のV7からI。7度(赤)は順次下行し、導音(青)は主音へ上行し、低音はGからCへ跳躍する。", facts: () => [['V7', names([M.RES_FROM.bass, ...M.RES_FROM.up])], ['I', names([M.RES_TO.bass, ...M.RES_TO.up])]] },
  chordal7: { text: "和音の7度は、その和音に属する不協和音。解決が期待され、ほとんど必ず順次下行する。", facts: () => [["V7の7度", sh(M.RES_SEVENTH)], ["解決先", sh(T.transpose(M.RES_SEVENTH, '-m2'))], ["Gの上の音程", T.interval(M.RES_FROM.bass, M.RES_SEVENTH).long]] },
  sevInv: { text: "4つの形のG7。転回するたびに最低音が1オクターブ上がる。低音(赤)が形と数字を決める。", facts: s => { const a = M.inversionAt(s, 'seventhinv', M.SEV_INV); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)}(${M.ROLES[a.k]})`], ['numeral', rn(M.SEV_INV_NUMS[a.k])]]; } },
  keysSI: { text: "低音の鍵は赤。G、B、D、そしてV⁴₂のための和音の7度F。", facts: s => [['keys', names(M.inversionAt(s, 'seventhinv', M.SEV_INV).now)]] },
};

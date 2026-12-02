// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, intervals, keys and rhythms come from model.js (and ../theory.js); every score is drawn by ../score.js
// and plays. Melodies are our own unless named.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const degs = ns => ns.map(deg).join(', ');
const q = (ns, d = 'q') => ns.map(n => n + d).join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const kn = k => T.keyName(k);
const ws = ns => M.steps(ns).map(x => x === 1 ? 'H' : x === 2 ? 'W' : 'W+H');
const nat = T.scale(M.MINOR_TONIC, 'natural'), harm = T.scale(M.MINOR_TONIC, 'harmonic'), mel = T.scale(M.MINOR_TONIC, 'melodic');
const dMaj = T.scale('D4', 'major');
const lowered = dMaj.map((n, i) => n !== nat[i] ? i + 1 : 0).filter(Boolean);       // 3, 6, 7
const IV = M.IVL_SHOW;
const ivRow = v => [`${sh(M.IVL_LOW)}–${sh(v.hi)}`, `<b>${v.iv}</b>`, M.longIv(v.iv), `${M.letters(M.IVL_LOW, v.hi)}`, `${M.halfSteps(M.IVL_LOW, v.hi)}`];
const cl = M.TRANSPOSERS[0];

export const PAGES = [
  {
    kicker: "第2章", title: "音楽の基礎 II", sub: "短調、音程、旋律、音色、テクスチュア、リズムの技法",
    body: `
      <p class="lede">第1章では、全音と半音から長音階をつくりました。この章では短調を加え、任意の2つの音の距離を正確に測り、そのうえで音楽がどうできているかを聴きます。旋律、楽器、重なり、そして拍子にさからうリズムです。</p>
      <p>図はD短調の短い旋律を鳴らします。ある音から次の音への動きはそれぞれ<b>音程</b>で、大きさと種類で呼ばれます: ${M.OPEN_IV.slice(0, 3).map(iv => `${iv} (${M.longIv(iv)})`).join(', ')}などです。</p>
      ${score({ clef: 'treble', key: M.MINOR_KEY, time: '4/4', notes: `${q(M.OPEN_MEL.slice(0, 4))} | ${q(M.OPEN_MEL.slice(4, 8))} | ${M.OPEN_MEL[8]}h ${M.OPEN_MEL[9]}h`, over: ['', ...M.OPEN_IV], play: true, bpm: 96, label: "D短調の旋律。音と音のあいだの音程が上に書かれている" })}
      <p>この章で扱うのは、短音階と短調、調どうしの関係、そのほかの音階、音程とその転回、移調楽器、音色、旋律、テクスチュア、そしてシンコペーションやヘミオラなどのリズムの技法です。試験ではこれらを読むだけでなく聴き取ることも求められるので、例はすべて鳴らせます。</p>`,
    cam: { target: [ST.open + 0.4, 2.2, 0], az: -6, el: 16, dist: 56 }, lit: 'omel', look: {}, scene: 'open',
    fig: "旋律を音程ごとに",
  },
  {
    kicker: '2.1', title: "自然的短音階", sub: "W H W W H W W、短調の調号",
    body: `
      <p class="lede">短音階は、主音からそのオクターブまでの8つの音で、長音階と同じように各音名を1回ずつ使いますが、音程の並び方が違います。基本の形が<b>自然的短音階</b>です。</p>
      ${tex(ws(nat).join('\\;'))}
      <p>半音は、${deg(2)}と${deg(3)}のあいだ、そして${deg(5)}と${deg(6)}のあいだにあります。同じ主音の長音階と比べると、自然的短音階では${degs(lowered)}が半音下がります。D長調は${dMaj.map(sh).join(' ')}、D短調は${nat.map(sh).join(' ')}です。</p>
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(nat), under: nat.map((_, i) => `${i % 7 + 1}`), play: true, bpm: 120, label: "D自然的短音階。調号にフラット1つ" })}
      <p>音階の各度の名前(主音、上主音、中音…)はそのままですが、1つだけ変わります。自然的短音階では${deg(7)}が主音の全音下にあるので、導音ではなく<b>下主音</b>です。</p>
      <p>短調はそれぞれ、自然的短音階が必要とする調号を使います。D短調は${M.sigText('d')}(B♭)、C短調は${M.sigText('c')}、E短調は${M.sigText('e')}。下げられた${deg(3)}がどんな違いを生むか聴いてください。</p>
      ${listen(`${q(dMaj.slice(0, 5))} D4h`, { bpm: 110, text: "D長調: 1 2 3 4 5 1" })} ${listen(`${q(nat.slice(0, 5))} D4h`, { bpm: 110, text: "D短調: 1 2 3 4 5 1" })}`,
    cam: { target: [ST.minor, 1.8, 0], az: -4, el: 16, dist: 66 }, lit: 'mscale', look: {}, scene: 'minor',
    fig: "D短調、3つの形",
  },
  {
    kicker: '2.1', title: "和声的短音階と旋律的短音階", sub: "導音のために7̂を、または6̂と7̂を上げる",
    body: `
      <p class="lede">短調の音楽は、長音階の導音を借りることがよくあります。自然的短音階の2つの変形がこれを行い、旋律は3つの形すべてを使います。</p>
      <ul>
        <li><b>和声的短音階</b>は${deg(7)}を半音上げます(D短調ではCがC♯に)。上げられた${deg(7)}は導音で、主音の${M.longIv(M.LT('harmonic'))}下にあります。${deg(6)}と${deg(7)}のあいだには<b>増2度</b>(B♭–C♯、半音${M.halfSteps('Bb4', 'C#5')}つ)が残り、これがこの音階の特徴的な響きです。</li>
        <li><b>旋律的短音階</b>は、上行で${deg(6)}と${deg(7)}の両方を上げ(B♮とC♯)、増2度をなめらかにします。下行では自然的短音階に戻り(C♮、B♭)、下行する旋律線には導音の必要がないからです。</li>
      </ul>
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(harm), under: ws(harm).concat('').map((w, i) => i ? ws(harm)[i - 1] : ''), play: true, bpm: 120, label: "Dの和声的短音階と各音程。B♭とC♯のあいだに増2度" })}
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(M.formNotes('melodic')), play: true, bpm: 132, label: "Dの旋律的短音階。上行はB♮とC♯、下行はC♮とB♭" })}
      <p>上げられた音は楽譜では臨時記号で書かれ、調号は自然的短音階のままです。図はD短調を各形で上行・下行に鳴らし、上げられた音は青で示します。</p>
      ${tbl(['form', 'up', 'down'], [['natural', T.scale(M.MINOR_TONIC, 'natural').map(sh).join(' '), "変わらない"], ['harmonic', harm.map(sh).join(' '), "変わらない"], ['melodic', mel.map(sh).join(' '), nat.slice().reverse().map(sh).join(' ')]])}`,
    cam: { target: [ST.minor + 0.6, 1.2, 0.6], az: 6, el: 24, dist: 58 }, lit: 'mkb', look: {}, scene: 'minor',
    fig: "自然的、和声的、旋律的",
  },
  {
    kicker: '2.2', title: "平行調", sub: "1つの調号、長調と短調",
    body: `
      <p class="lede">どの調号も2つの調に使われます。長調と、その<b>平行短調</b>です。7つの音はすべて共通で、主音が違います。D長調とB短調はどちらもシャープ2つで、主音はDとBです。</p>
      <p>平行短調の主音は長音階の${deg(6)}で、長調の主音の短3度下にあります。図はG長調に続いてE短調を鳴らします。同じ7つの鍵とシャープ1つで、ホームの音が違います。</p>
      ${score({ clef: 'treble', key: M.REL_MAJOR, time: '4/4', notes: "G4q B4q D5q B4q | C5q A4q F#4q A4q | G4h. rq", play: true, bpm: 100, label: "G長調のフレーズ: シャープ1つ、Gで終わる" })}
      ${score({ clef: 'treble', key: M.REL_MINOR, time: '4/4', notes: "E4q G4q B4q G4q | A4q F#4q D#4q F#4q | E4h. rq", play: true, bpm: 100, label: "E短調のフレーズ: 同じシャープ1つ、上げられたD♯、Eで終わる" })}
      <p>つまり調号だけでは調はわかりません。音楽がどこに落ち着くか、とくに最初と最後の音と和音を見て、さらに短調の上げられた${deg(7)}を探します。シャープ1つの曲にD♯があれば、E短調を指しています。</p>
      ${tbl(['signature', ...[0, 1, 2, 3, 4].map(n => n ? `${n}♯` : 'none'), ...[1, 2, 3, 4].map(n => `${n}♭`)], [['major', ...[0, 1, 2, 3, 4, -1, -2, -3, -4].map(n => sh(T.fromCount(n) + '4'))], ["平行短調", ...[0, 1, 2, 3, 4, -1, -2, -3, -4].map(n => sh(T.key(T.fromCount(n, 'minor')).tonic + '4').toLowerCase())]])}
      <p>短調の調号は、その平行長調とまったく同じように書かれます。C短調はフラット3つ、F♯短調はシャープ3つです。</p>
      ${score({ clef: 'bass', key: 'c', notes: q(T.keyScale('c', 'natural', 2).slice(0, 5)) + ' C3h', play: true, bpm: 110, label: "ヘ音記号のC短調: フラット3つ" })}
      <p>長調と短調は調の2つの<b>旋法</b>です。G長調からG短調へ移るのは<b>旋法の変化</b>で、平行短調へ移るのは調の変化です。試験の聴音では、音楽が長調からその平行短調へ移るかどうかを問われることはありますが、調名を答えることはありません。</p>`,
    cam: { target: [ST.relative - 0.4, 1.4, 0], az: -4, el: 12, dist: 56 }, lit: 'rmin', look: {}, scene: 'relative',
    fig: "2つの調、1つの調号",
  },
  {
    kicker: '2.3', title: "調の関係", sub: "同主調、近親調、遠隔調",
    body: `
      <p class="lede">音楽が新しい調へ移るとき、新しい調と元の調の関係が、どれだけ遠くへ旅したように感じられるかを決めます。調号がそれを教えてくれます。</p>
      <ul>
        <li><b>同主調</b>は主音が同じで調号が違います。D長調(${M.sigText('D')})とD短調(${M.sigText('d')})です。</li>
        <li><b>近親調</b>は、調号が元の調から臨時記号1つ以内です。D長調では${M.closeOf('D').map(kn).join(', ')}です。音楽が最もよく移る調で、平行調は必ずこのなかに入ります。</li>
        <li><b>遠隔調</b>は、臨時記号が2つ以上違います。同主調は必ず遠隔調です。D長調からD短調は、臨時記号3つ分です。</li>
      </ul>
      <p>近親調を見つけるもう1つの方法は、その主三和音が元の調の長三和音・短三和音になっている調を探すことです。D長調では、${M.CLOSE_DEG.map(c => `${deg(c.d)} (${kn(c.key)})`).join(', ')}の上にあるものです。</p>
      ${tbl(["D長調から", 'signature', 'difference', 'relationship'], M.TARGETS.map(t => { const r = M.relation(M.HOME, t); return [kn(t), M.sigText(t), `${r.d}`, `${r.kind ? r.kind + ', ' : ''}${r.close ? 'closely' : 'distantly'} related`]; }))}
      <p>図では、長調が調号順に上に並び、その下に平行短調が並びます。D長調は青で、影付きの帯にはそこから臨時記号1つ以内のすべての調が入ります。短調も同じ要領で、A短調の近親調は${M.closeOf('a').map(kn).join(', ')}です。</p>
      ${listen(`D4q F#4q A4q D5q A4q F#4q D4h ${q(['D4', 'F4', 'A4', 'D5', 'A4', 'F4'])} D4h`, { bpm: 120, text: "D長調、続いてD短調: 旋法の変化" })}`,
    cam: { target: [ST.related - 0.6, 0.0, 0], az: -2, el: 6, dist: 54 }, lit: 'rtiles', look: {}, scene: 'related',
    fig: "D長調のまわりの調",
  },
  {
    kicker: '2.4', title: "そのほかの音階", sub: "半音階、全音音階、五音音階",
    body: `
      <p class="lede">長調と短調のほかに、3つの音階が旋律によく使われます。</p>
      <ul>
        <li><b>半音階</b>は12のすべての音を持ち、どれも次の音と半音離れています。ふつう上行ではシャープ、下行ではフラットで綴ります。</li>
        <li><b>全音音階</b>は6つの音を持ち、どれも次の音と全音離れています。半音がないので、主音のように聞こえる音がなく、音楽が漂うように感じられます。</li>
        <li><b>五音音階</b>は、長音階または短音階から取った5つの音です。<b>長五音音階</b>は長音階の${degs([1, 2, 3, 5, 6])}、<b>短五音音階</b>は自然的短音階の${degs([1, 3, 4, 5, 7])}です。半音がなく、多くの民謡の音階です。ピアノの黒鍵もその1つです: ${T.scale('Gb4', 'pentatonic').slice(0, 5).map(sh).join(' ')}。</li>
      </ul>
      ${M.OTHER.map(o => score({ clef: 'treble', notes: q(o.notes, 'e'), beam: false, play: true, bpm: 132, label: `C上の${o.title.toLowerCase()}音階` }) + `<p style="margin-top:-6px"><b>${o.title}</b> on C: ${o.notes.slice(0, -1).map(sh).join(' ')} (${ws(o.notes).join(' ')})</p>`).join('')}`,
    cam: { target: [ST.scales - 0.2, 1.8, 0], az: -4, el: 16, dist: 50 }, lit: 'oscale', look: {}, scene: 'scales',
    fig: "C上のさらに4つの音階",
  },
  {
    kicker: '2.5', title: "音程の度数と種類", sub: "音名を数える、半音を数える",
    body: `
      <p class="lede"><b>音程</b>とは2つの音の距離で、<b>度数</b>(2度、3度、5度…)と<b>種類</b>(完全、長、短、増、減)で呼ばれます。長2度、減7度などです。</p>
      <p><b>度数</b>: 低い音から高い音まで、両端を含めて音名を数えます。CからEはC、D、Eで3度で、臨時記号は関係ありません。図では、青い点が線と間を数えます。</p>
      <p><b>種類</b>: 半音を数えます。1度、4度、5度、8度は<b>完全</b>で、2度、3度、6度、7度は<b>長</b>または<b>短</b>です(短は半音1つ小さい)。完全または長より半音1つ大きければ<b>増</b>、完全または短より半音1つ小さければ<b>減</b>です。</p>
      ${tbl(['notes', 'interval', 'name', 'letters', "半音"], IV.map(ivRow))}
      <p>近道があります。低い音の上にある長音階の各音は、その音の上の長または完全音程になります(Cから${T.scale('C4').slice(1).map(sh).join(', ')}: ${M.MAJOR_ABOVE.slice(1).join(', ')})。上の音を音階と比べて、調整します。</p>
      ${score({ clef: 'treble', notes: IV.map(v => `[${M.IVL_LOW} ${v.hi}]h`).join(' '), over: IV.map(v => v.iv), play: true, bpm: 100, label: "中央Cの上の13の音程。短2度からオクターブまで" })}
      <p>独自の名前を持つ音程もあります。2つの音が同じ高さにある<b>同度</b>(プリマ)と、半音6つの<b>三全音</b>(増4度または減5度)です。この2つは<b>異名同音の音程</b>です。響きは同じですが、綴りが違います。DからG♯は${M.longIv(M.ivName('D4', 'G#4'))}、DからA♭は${M.longIv(M.ivName('D4', 'Ab4'))}です。</p>`,
    cam: { target: [ST.ivl - 0.4, 1.2, 0], az: -4, el: 14, dist: 46 }, lit: 'istaff', look: {}, scene: 'ivl',
    fig: "Cの上の度数と種類",
  },
  {
    kicker: '2.5', title: "和声的音程と旋律的音程、協和", sub: "同時か順番か、順次進行と跳躍、安定と不安定",
    body: `
      <p class="lede"><b>和声的音程</b>は2つの音を同時に鳴らし、<b>旋律的音程</b>は2つの音を続けて鳴らします。</p>
      ${score({ clef: 'treble', notes: "C4h E4h [C4 E4]w", under: ['melodic', '', 'harmonic'], play: true, bpm: 80, label: "長3度、旋律的、続いて和声的" })}
      <p>旋律的音程には2種類あります。<b>順次進行</b>は隣の音名へ動くもの(CからD)、<b>跳躍</b>はそれより大きいもの(CからE)です。</p>
      <p><b>協和</b>音程は安定していて、動こうとする自然な傾向がありません。<b>不協和</b>音程は不安定で、動こうとし、より安定した響きへ<b>解決</b>します。</p>
      ${tbl(['', 'intervals'], [["完全協和音程", "1度、完全5度、8度"], ["不完全協和音程", "長3度・短3度と長6度・短6度"], ['dissonances', "2度、7度、増音程と減音程(三全音)"], ['depends', "完全4度: 低音の上では不協和、上声どうしでは協和"]])}
      <p>三全音は不協和音が引き寄せる力を示します。図では、減5度(${M.RESOLVE[0].from.map(sh).join('–')})が<b>内側へ</b>、それぞれ半音ずつ動いて3度(${M.RESOLVE[0].to.map(sh).join('–')})に解決します。その転回である増4度(${M.RESOLVE[1].from.map(sh).join('–')})は<b>外側へ</b>解決して6度(${M.RESOLVE[1].to.map(sh).join('–')})になります。</p>
      ${score({ clef: 'treble', notes: M.RESOLVE.flatMap(r => [`[${r.from.join(' ')}]h!`, `[${r.to.join(' ')}]h~`]).join(' '), under: M.RESOLVE.flatMap(r => [M.ivName(...r.from), M.ivName(...r.to)]), play: true, bpm: 60, label: "減5度は内側へ解決して長3度に、増4度は外側へ解決して短6度になる" })}`,
    cam: { target: [ST.conso, 1.0, 0], az: -4, el: 14, dist: 52 }, lit: 'cdis', look: {}, scene: 'conso',
    fig: "三全音は解決する",
  },
  {
    kicker: '2.6', title: "音程の転回と複合音程", sub: "足して9になる度数、オクターブを超える音程",
    body: `
      <p class="lede">音程を<b>転回</b>するには、下の音を1オクターブ上げます(または上の音を1オクターブ下げます)。音程とその転回を合わせると、ちょうど完全8度になります。</p>
      <ul>
        <li>度数は必ず足して<b>9</b>になります。2度は7度に、3度は6度に、4度は5度に転回します。</li>
        <li>種類は入れ替わります: ${M.INV_RULES.map(([a, b]) => a === b ? `<b>${a}</b>は${b}のまま` : `<b>${a}</b>は${b}になる`).join(', ')}。</li>
      </ul>
      ${tbl(['interval', 'inversion', 'sizes'], M.INV_STAGES.filter(g => g.kind === 'invert').map(g => [`${sh(g.lo)}–${sh(g.hi)}: ${M.longIv(g.iv)}`, `${sh(g.hi)}–${sh(g.lo)}: ${M.longIv(g.inv)}`, `${T.ivl(g.iv).size} + ${T.ivl(g.inv).size} = 9`]))}
      ${score({ clef: 'treble', notes: M.INV_STAGES.filter(g => g.kind === 'invert').map(g => `[${g.lo} ${g.hi}]h [${g.hi} ${T.transpose(g.lo, 'P8')}]h`).join(' | '), over: M.INV_STAGES.filter(g => g.kind === 'invert').flatMap(g => [g.iv, g.inv]), play: true, bpm: 80, label: "中央Cの上の4つの音程とその転回" })}
      <p>転回は、大きな音程に名前をつける近道です。CからAは数えにくいですが、転回したAからCは短3度なので、C–Aは長6度です。</p>
      <p>オクターブまでの音程は<b>単音程</b>です。オクターブを足すと<b>複合音程</b>になり、度数は7増え、種類は変わりません。長3度にオクターブを足すと<b>${M.longIv(M.INV_STAGES[4].inv)}</b>、完全5度にオクターブを足すと${M.longIv(T.interval('C4', 'G5').name)}、長2度にオクターブを足すと${M.longIv(T.interval('C4', 'D5').name)}です。複合音程は単音程と同じ音名を、別のオクターブで含んでいるので、2つは似た響きになります。</p>
      ${score({ clef: 'treble', notes: `[${M.COMPOUND.lo} ${M.COMPOUND.hi}]h [${M.COMPOUND.lo} ${T.transpose(M.COMPOUND.hi, 'P8')}]h`, over: [M.INV_STAGES[4].iv, M.INV_STAGES[4].inv], play: true, bpm: 70, label: "中央Cの上の長3度と長10度" })}`,
    cam: { target: [ST.invert, 3.6, 0], az: -3, el: 8, dist: 50 }, lit: 'inv', look: {}, scene: 'invert',
    fig: "1オクターブ上へ",
  },
  {
    kicker: '2.7', title: "移調楽器", sub: "記譜音と実音(コンサート・ピッチ)",
    body: `
      <p class="lede"><b>移調楽器</b>は、パート譜に書かれた音とは違う高さの音を出します。吹奏楽や管弦楽のスコアには複数の移調楽器が入っていることが多く、和声を分析する前に、その音を<b>コンサート・ピッチ</b>に直さなければなりません。</p>
      <p>${cl.name.replace('Clarinet', 'clarinet')}は、書かれた音の${M.longIv(cl.iv)}下の音を出します。記譜${T.show(M.WRITTEN)}は実音${T.show(cl.sounds)}で鳴ります。コンサート・ピッチを求めるには、書かれた各音を移調の分だけ下げます。コンサート・ピッチからパート譜を書くには、各音を上げます。調号も一緒に動きます。</p>
      ${tbl(['instrument', 'sounds', "記譜C5の実音"], [...M.TRANSPOSERS.map(t => [`${t.name}(別名 ${t.also})`, `${M.longIv(t.iv)}低く`, T.show(t.sounds)])])}
      <p>楽器の名前は、書かれたCの実音の高さです。オクターブだけ移調する楽器もあります: ${M.OCTAVE_T.slice(0, 3).map(([i, d]) => `${i} sounds ${d}`).join(', ')}。</p>
      <p>B♭管のクラリネットは、このコンサート・ピッチのC長調の旋律を、長2度高い${kn(T.name(M.toWrite('C4', cl.iv)))}で読みます。</p>
      ${score({ clef: 'treble', key: 'C', time: '4/4', notes: M.MT_TUNE, play: true, bpm: 110, timbre: 'clarinet', label: "コンサート・ピッチのC長調の旋律" })}
      ${score({ clef: 'treble', key: T.name(M.toWrite('C4', cl.iv)), time: '4/4', notes: M.transTokens(M.MT_TUNE, cl.iv), label: "同じ旋律を、B♭管のクラリネット用に長2度高く、D長調で書いたもの" })}
      ${listen(M.MT_TUNE, { bpm: 110, timbre: 'clarinet', text: "クラリネットのパート、実際に鳴る音" })}
      <p>書かれたパートとコンサート・ピッチの旋律は同じ響きです。試験では移調がいつも示されます(たとえば「B♭管のクラリネット、記譜より長2度低く鳴る」)。暗記する必要はなく、適用するだけです。ただし、オクターブで移調する楽器(コントラバスなど)は記されないこともあります。</p>`,
    cam: { target: [ST.transpose, 1.6, 0], az: -3, el: 12, dist: 58 }, lit: 'tsound', look: {}, scene: 'transpose',
    fig: "記譜C、3つの実音",
  },
  {
    kicker: '2.8', title: "音色", sub: "音の色合い、楽器の族と編成",
    body: `
      <p class="lede"><b>音色</b>は、同じ高さの音でもフルートとトランペットが違って聞こえる性質です。音の出し方から生まれます。弓で弾く弦、振動するリード、振動させる唇、打たれる弦などです。</p>
      <p>高さのある音はどれも、基音とそれより高い<b>部分音</b>の混合で、その混合と、音の立ち上がり方と減衰の仕方が音色を作ります。図は、この教科書のシンセサイザーが6つの音色に使うレシピを示します。これは<b>合成による近似</b>で、録音ではありません。音色が違うことは聞き分けられますが、本物のオーケストラの響きではありません。</p>
      <p>${M.TIMBRES.map(tb => listen(M.TIMBRE_TUNE, { bpm: 96, timbre: tb.key, text: tb.name })).join(' ')}</p>
      ${tbl(['family', 'members'], M.FAMILIES.map(([f, m]) => [f, m]))}
      <p><b>管楽器</b>は木管楽器と金管楽器をあわせたものです。<b>リズム・セクション</b>(ジャズ編成の中核)は、ピアノやギターなどの和声楽器、低音楽器(ふつうコントラバス)、そしてたいていドラムセットからなります。バロックの<b>通奏低音</b>では、和声楽器(たいていチェンバロ)と低音楽器(チェロなど)が響きの中核をなします。声にも音色があり、高い方からソプラノ、アルト、テノール、バスです。</p>
      <p>標準的な<b>演奏形態</b>には、弦楽合奏、弦楽四重奏(ヴァイオリン2、ヴィオラ、チェロ)、SATB合唱、金管五重奏、ジャズ・トリオ、ピアノ独奏があります。</p>
      <p>音色は<b>音域</b>、つまり使われる楽器の音域の部分によっても変わります。もっとも楽に出せる音域は<b>テッシトゥーラ</b>で、作曲家は効果を狙ってときどき極端な音域まで使います。</p>
      ${listen(M.transTokens(M.TIMBRE_TUNE, '-P8'), { bpm: 96, timbre: 'clarinet', text: "クラリネット、低音域" })} ${listen(M.TIMBRE_TUNE, { bpm: 96, timbre: 'clarinet', text: "クラリネット、中音域" })}`,
    cam: { target: [ST.timbre, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'tclarinet', look: {}, scene: 'timbre',
    fig: "6つの音色、部分音ごとに",
  },
  {
    kicker: '2.9', title: "旋律の特徴", sub: "輪郭、順次進行と跳躍進行、音域と音域幅、動機、歌詞の付け方",
    body: `
      <p class="lede"><b>旋律</b>は音高とリズムが一緒になったもので、時間のなかで続く音高が音楽的な主張をつくります。旋律は音階や旋法から生まれ、たいてい動機とフレーズから組み立てられます。</p>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: M.MELODY.split(' | ').slice(0, 4).join(' | '), label: "G長調の自作の旋律、1から4小節" })}
      ${score({ clef: 'treble', key: M.MEL_KEY, notes: M.MELODY.split(' | ').slice(4).join(' | '), play: true, bpm: 110, label: "5から7小節。再生すると旋律全体が鳴る" }).replace(/data-play="[^"]*"/, `data-play="${M.MELODY}"`)}
      <ul>
        <li><b>輪郭</b>は旋律の形、音高の上がり下がりです。この旋律は、3小節目の最高点${T.show(M.MEL_HI)}まで上り、そのあと下がります。</li>
        <li><b>順次進行</b>は2度ずつ動き、<b>跳躍進行</b>は跳躍して動きます。この旋律はおもに順次進行で、順次進行${M.STEPS_N}回、跳躍${M.LEAPS_N}回です(図では青と赤)。</li>
        <li><b>音域</b>は旋律またはその一部が高いか低いかの位置で、<b>音域幅</b>は最低音から最高音までの幅です。ここでは${T.show(M.MEL_LO)}から${T.show(M.MEL_HI)}で、${M.longIv(M.MEL_RANGE)}です。</li>
        <li><b>動機</b>は、繰り返され発展する短い着想です。1小節目(${M.MOTIVE.map(sh).join(' ')})が、3小節目では4度高く(${M.MOTIVE_UP.map(sh).join(' ')})、5小節目でもう一度戻ってきます。動機は音高だけ、リズムだけ、あるいは両方で発展させられます。</li>
      </ul>
      <p>声楽では、歌詞が旋律に付けられます。1音節に1音なら<b>シラビック</b>、1音節に複数の音なら<b>メリスマ的</b>で、そのような楽節は<b>メリスマ</b>と呼ばれます。</p>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: "G4q A4q B4q G4q | D5h B4h", under: ["歌う", 'we', 'a', 'new', 'song', 'now'], play: true, bpm: 100, label: "シラビック: 1音節に1音" })}
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: "G4e A4e B4e C5e D5e C5e B4e A4e | B4h G4h", under: ['Glo—', '', '', '', '', '', '', '', 'ri-', 'a'], play: true, bpm: 100, label: "メリスマ的: 音節Gloに8つの音" })}`,
    cam: { target: [ST.melody + 1.0, 0.6, 0], az: -3, el: 4, dist: 62 }, lit: 'mel', look: {}, scene: 'melody',
    fig: "輪郭、順次進行と跳躍",
  },
  {
    kicker: '2.10', title: "旋律の移調", sub: "同じ曲を新しい高さで",
    body: `
      <p class="lede">旋律を<b>移調する</b>とは、音程とリズムを保ったまま、新しい高さへ動かすことです。同じ曲が高く、または低くなり、たいてい新しい調になります。</p>
      <p>C長調の旋律を全音(長2度)上に移調すると、D長調になります。</p>
      ${score({ clef: 'treble', key: M.MT_KEY, time: '4/4', notes: M.MT_TUNE, play: true, bpm: 110, label: "C長調の旋律" })}
      ${score({ clef: 'treble', key: M.MT_KEY2, time: '4/4', notes: M.MT_UP, play: true, bpm: 110, label: "同じ旋律を長2度上のD長調に移調したもの" })}
      <p>隣り合う音どうしの音程はすべて変わらない(${M.MT_IVS.join(', ')})ので、曲は同じものだとわかります。</p>
      <p>確実な方法です。</p>
      <ol>
        <li>新しい調号を書きます(Cから長2度上: ${kn(M.MT_KEY2)}、${M.sigText(M.MT_KEY2)})。</li>
        <li>すべての音を同じ数の音名だけ動かし(2度なら音名1つ上)、リズムは保ちます。</li>
        <li>臨時記号を確かめます。元の調で上げられた音は、写しでも上げられます。Cの${sh('F#4')}は、Dでは${sh(T.transpose('F#4', M.MT_IV))}になります。</li>
      </ol>
      <p>同じ旋律を短3度下げると${kn(T.name(T.transpose('C4', '-m3')))}になります。</p>
      ${score({ clef: 'treble', key: T.name(T.transpose('C4', '-m3')), time: '4/4', notes: M.transTokens(M.MT_TUNE, '-m3'), play: true, bpm: 110, label: "旋律を短3度下のA長調に移調したもの" })}`,
    cam: { target: [ST.mtrans + 0.6, 3.2, 0], az: -3, el: 8, dist: 54 }, lit: 'td', look: {}, scene: 'mtrans',
    fig: "全音上へ",
  },
  {
    kicker: '2.11', title: "テクスチュアの種類", sub: "モノフォニー、ホモフォニー、ポリフォニー、ヘテロフォニー",
    body: `
      <p class="lede"><b>テクスチュア</b>は、音楽の層がどう組み合わさって1つの響きになるかです。旋律線がいくつあるか、どんな種類の線か、どう組み合わさるかによって決まり、音色、音の密度と間隔、カバーする音域も影響します。</p>
      <ul>
        <li><b>モノフォニー</b>: 単一の旋律線。単独のもの、または同度やオクターブで重ねたもの。</li>
        <li><b>ホモフォニー</b>: 和音に支えられた1つの旋律。<b>和音的ホモフォニー</b>では賛美歌のようにすべての声部が同じリズムで動き、<b>伴奏付きの旋律</b>では和音が旋律の下で独自の型で動きます。</li>
        <li><b>ポリフォニー</b>: 2つ以上の独立した旋律線が同時に進むもの。線が順番に同じ着想を取り上げれば<b>模倣的</b>、そうでなければ<b>非模倣的</b>です。ポリフォニーを作曲すること、およびそこから生まれるテクスチュアが<b>対位法</b>(対位法的)です。</li>
        <li><b>ヘテロフォニー</b>: 2人以上の奏者が同じ旋律の異なる形を同時に演奏するもので、1つが装飾されていることもあります。</li>
      </ul>
      <p>これらの用語は名詞と形容詞になります。ホモフォニー、ホモフォニックな楽節。<b>カノン</b>は全体を通した厳格な模倣、<b>コール・アンド・レスポンス</b>は、リーダーのフレーズと集団の応答が交互に出てくるものです。</p>
      ${M.TEXTURES.map(x => score({ staves: x.voices.length === 3 ? [{ clef: 'treble', voices: [{ notes: x.voices[0], stem: 'up' }, { notes: x.voices[1], stem: 'down' }] }, { clef: 'bass', voices: [{ notes: x.voices[2] }] }] : [{ clef: 'treble', voices: x.voices.map((v, i) => ({ notes: v, stem: x.voices.length > 1 ? (i ? 'down' : 'up') : 'auto' })) }], time: '4/4', play: true, bpm: 100, label: `${x.name}: ${x.sub}` }) + `<p style="margin-top:-6px"><b>${x.name}</b>: ${x.sub}</p>`).join('')}`,
    cam: { target: [ST.texture - 0.6, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'xhomo', look: {}, scene: 'texture',
    fig: "1つの曲、4つのテクスチュア",
  },
  {
    kicker: '2.12', title: "テクスチュアの技法", sub: "アルベルティ・バス、ウォーキング・ベース、オスティナート、模倣など",
    body: `
      <p class="lede">種類のほかに、テクスチュアはそれを作る技法で説明されます。</p>
      <ul>
        <li><b>アルベルティ・バス</b>: 和音を低、高、中、高の型に分散する伴奏で、古典派の鍵盤音楽によく見られます。</li>
        <li><b>ウォーキング・ベース</b>: 一定で均等な音(ふつう四分音符)による、おもに順次進行の低音で、ジャズや多くのバロック音楽の特徴です。</li>
        <li><b>オスティナート</b>: 何度も繰り返される短い型で、低音にあることが多い。</li>
        <li><b>模倣</b>: ある声部が、別の声部が示したばかりの着想を繰り返すもの。<b>カノン</b>はそれを全体を通して続けます。<b>対旋律</b>は、主旋律に対置される第2の旋律です。</li>
        <li><b>重複</b>: 2つのパートが同度またはオクターブで同じ旋律線を演奏すること。<b>ソロ</b>は1人の奏者、<b>ソリ</b>は目立つ集団として一緒に演奏するセクション、<b>トゥッティ</b>は全員です。<b>伴奏</b>は旋律を支える素材です。</li>
      </ul>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[0].voices[0] }] }, { clef: 'treble', voices: [{ notes: M.DEVICES[0].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "アルベルティ・バス: 旋律の下のC G E G" })}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[1].voices[0] }] }, { clef: 'bass', voices: [{ notes: M.DEVICES[1].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "保続和音の下の四分音符によるウォーキング・ベース" })}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[2].voices[0] }] }, { clef: 'bass', voices: [{ notes: M.DEVICES[2].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "オスティナート: 同じ1小節の低音の型が2回" })}
      <p>フランスの民謡の輪唱<i>フレール・ジャック</i>はカノンです。2番目の声部が1小節遅れて同じ旋律で入ります。</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[3].voices[0] }] }, { clef: 'treble', voices: [{ notes: M.DEVICES[3].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "カノンとしてのフレール・ジャック: 2番目の声部が1小節遅れて、1オクターブ低く入る" })}`,
    cam: { target: [ST.devices - 0.6, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'dalb', look: {}, scene: 'devices',
    fig: "4つのテクスチュアの技法",
  },
  {
    kicker: '2.13', title: "シンコペーション、ヘミオラ、ポリリズム", sub: "拍子にさからうリズム",
    body: `
      <p class="lede">リズムの技法のなかには、拍子の規則性に挑んで音楽を活気づけるものがあります。</p>
      <p><b>シンコペーション</b>は、弱拍や拍の弱い部分にアクセントを置きます。</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5e G4q> G4q> G4q> C5e | C5q G4e> G4q> G4e> C5q", play: true, bpm: 96, label: "シンコペーション: 拍の外から始まるアクセント付きの音" })}
      <p><b>ヘミオラ</b>は、リズムと拍子を3対2の比にしたものすべてを指し、2つ分の時間に等しい音3つ、または3つ分の時間に2つです。よく次のように現れます。</p>
      <ul>
        <li>3拍子の2小節を、強弱弱、強弱弱ではなく、強弱、強弱、強弱とアクセントする(3/4拍子の2小節にわたる3つの二分音符。図の2段目)。終止の直前によく使われます。</li>
        <li>複合2拍子(6/8)の小節を、単純3拍子(3/4)のように聞こえる小節の隣に置く。八分音符の脈拍は変わりません。</li>
      </ul>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q | C5h> A4q_ | A4q F4h> | G4h.", play: true, bpm: 100, label: "3/4拍子の2小節、続いてヘミオラ: 2小節にわたる3つの二分音符" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e> G4e G4e C5e> G4e G4e | C5e> G4e C5e> G4e C5e> G4e", play: true, bpm: 180, label: "6つの八分音符を、3つずつ2組に、続いて2つずつ3組にまとめる" })}
      <p>続けて聴くのではなく同時に聴くと、2つのまとまりは<b>ポリリズム</b>(<b>クロス・リズム</b>)になります。互いから生まれたものではなく、同じ拍子に根ざしてもいない2つ以上のリズムが同時に鳴るものです。3対2が最もよくあります。</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: "C5q3 C5q3 C5q3 | C5q3 C5q3 C5q3" }] }, { clef: 'bass', voices: [{ notes: "C3q C3q | C3q C3q" }] }], time: '2/4', play: true, bpm: 72, label: "3対2: 四分音符の上に四分音符の3連符" })}`,
    cam: { target: [ST.hemiola - 0.6, -0.4, 0], az: -2, el: 4, dist: 56 }, lit: 'hhem', look: {}, scene: 'hemiola',
    fig: "拍子にさからうアクセント",
  },
  {
    kicker: '2.13', title: "アクセント、アウフタクト、フェルマータ、不規則なリズム", sub: "アゴーギク・アクセント、アナクルーシス、フェルマータ、借用された分割、非対称拍子と変拍子",
    body: `
      <p class="lede">リズムの感じ方を形づくる技法が、さらに3つあります。</p>
      <ul>
        <li><b>アゴーギク・アクセント</b>は、まわりの音より長いというだけで音が得る強調です。</li>
        <li><b>アナクルーシス</b>(アウフタクト)は、フレーズの最初の強拍より前にある1つまたは複数の音です。</li>
        <li>音符または休符の上の<b>フェルマータ</b>(𝄐)は、その音価より長く保つことを意味します。</li>
      </ul>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '3/4', notes: "D4q | G4q G4e A4e B4q | A4h. | B4e C5e D5h | G4h.^", play: true, bpm: 100, label: "1拍のアウフタクトで始まり、長い音がアゴーギク・アクセントになり、フェルマータで終わる旋律" })}
      <p>拍そのものも、不規則に分割したり、まとめたりできます。</p>
      <ul>
        <li><b>借用された分割</b>: 単純拍子のなかの複合の分割で、2つ分の時間に3つ(<b>3連符</b>)、または複合拍子のなかの単純な分割で、3つ分の時間に2つ(<b>2連符</b>)です。拍全体を借りることもできます。四分音符2つ分の時間に四分音符の3連符が3つ。拍を5つや7つなどに分けたものは<b>不規則な分割</b>です。</li>
        <li><b>対称拍子</b>では、アクセントがどの脈拍の層でも規則的に繰り返されます。<b>非対称</b>(不規則)拍子には長さの異なる拍があり、5/8拍子は八分音符を3 + 2または2 + 3にまとめます。</li>
        <li>3/4拍子の小節のあとに4/4拍子の小節が来るなど、拍子記号がしばしば変わるものが<b>変拍子</b>(混合拍子)をつくります。</li>
      </ul>
      ${score({ clef: 'treble', time: '2/4', notes: "C5e G4e C5e3 G4e3 G4e3 | C5e3 G4e3 G4e3 C5q", play: true, bpm: 72, label: "2/4拍子に借用された3連符" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e G4e G4e C5e. G4e. | C5q. C5q.", play: true, bpm: 150, label: "6/8拍子に借用された2連符: 八分音符3つ分の時間に付点八分音符が2つ" })}
      ${score({ clef: 'treble', time: '5/8', notes: "C5e> G4e G4e C5e> G4e | C5e> G4e G4e C5e> G4e", beam: false, play: true, bpm: 200, label: "5/8拍子、3 + 2にまとめる" })}`,
    cam: { target: [ST.irregular - 0.6, -0.4, 0], az: -2, el: 4, dist: 56 }, lit: 'q58', look: {}, scene: 'irregular',
    fig: "不規則な拍",
  },
];

export const PLATES = {
  okb: { text: "1オクターブに12の鍵。どの鍵も隣と半音離れているので、音程の半音は鍵ごとに数えられる。", facts: () => [["表示された音域", "C4からE5"], ["1オクターブの半音の数", '12']] },
  omel: { text: "和声的短音階の上げられた導音(C♯)を使った、D短調の自作の旋律。", facts: s => { const a = M.openAt(s); return [['now', a.k >= 0 ? T.show(M.OPEN_MEL[a.k]) : 'rest'], ['key', kn(M.MINOR_KEY)], ['signature', M.sigText(M.MINOR_KEY)]]; } },
  oiv: { text: "音程は、ある音から次の音までの距離を表す。度数は音名で、種類は半音で決まる。", facts: s => { const a = M.openAt(s); return a.k > 0 ? [['from', T.show(M.OPEN_MEL[a.k - 1])], ['to', T.show(M.OPEN_MEL[a.k])], ['interval', M.longIv(M.OPEN_IV[a.k - 1])], ["半音", `${Math.abs(M.halfSteps(M.OPEN_MEL[a.k - 1], M.OPEN_MEL[a.k]))}`]] : [['intervals', M.OPEN_IV.join(' ')]]; } },
  mscale: { text: "3つの形のD短調。自然的短音階は調号の音を保つ。和声的短音階は7̂(C♯)を上げる。旋律的短音階は上行で6̂と7̂(B♮、C♯)を上げ、下行では自然的になる。", facts: s => { const a = M.minorAt(s), f = M.MINOR_SHOW[a.f]; return [['form', M.FORMS[a.f]], ['note', a.k >= 0 ? T.show(f.notes[a.k]) : 'rest'], ["上行の6̂と7̂", M.sixSeven(M.FORMS[a.f]).map(sh).join(', ')], ["7̂から1̂", M.longIv(M.LT(M.FORMS[a.f]))]]; } },
  mkb: { text: "和声的短音階と旋律的短音階の上げられた音は青: B♮とC♯。上げられた7̂は導音で、主音の半音下。", facts: () => [["自然的6̂、7̂", M.sixSeven('natural').map(sh).join(', ')], ["上げられた6̂、7̂", M.sixSeven('melodic').map(sh).join(', ')], ["B♭からC♯", M.longIv(M.ivName('Bb4', 'C#5'))]] },
  rmaj: { text: "G長調: シャープ1つ、F♯。主音はG。", facts: () => [['scale', M.REL_SCALES[0].map(sh).join(' ')], ['signature', M.sigText(M.REL_MAJOR)]] },
  rmin: { text: "E短調、G長調の平行短調: 同じシャープ1つで、主音はEで、Gの短3度下。", facts: () => [['scale', M.REL_SCALES[1].map(sh).join(' ')], ['signature', M.sigText(M.REL_MINOR)], ["GからEへ下行", M.longIv(M.ivName('E4', 'G4'))]] },
  rkb: { text: "どちらの音階も同じ7つの鍵を使う。違うのは主音、つまり音楽が落ち着く場所だけ。", facts: s => { const a = M.relAt(s); return [['playing', kn(a.h ? M.REL_MINOR : M.REL_MAJOR)], ['note', a.k >= 0 ? T.show(M.REL_SCALES[a.h][a.k]) : 'rest']]; } },
  rband: { text: "調号がD長調から臨時記号1つ以内(シャープ1つ、2つ、3つ)のすべての調。D長調の楽節が最もよく移る調。", facts: () => [["近親調", M.CLOSE.map(kn).join(', ')]] },
  rtiles: { text: "調号順に並べた調。上に長調、下に平行短調。列に沿った距離は臨時記号の数の距離。", facts: s => { const t = M.TARGETS[M.relatedAt(s).k], r = M.relation(M.HOME, t); return [['key', kn(t)], ['signature', M.sigText(t)], ["D長調から離れて", `${r.d} accidental${r.d === 1 ? '' : 's'}`], ['so', `${r.close ? 'closely' : 'distantly'} related${r.kind ? ` (${r.kind})` : ''}`]]; } },
  rhome: { text: "D長調、主調: シャープ2つ。その同主短調のD短調はフラット1つ、平行短調のB短調はシャープ2つ。", facts: () => [['signature', M.sigText(M.HOME)], ['relative', kn(T.relative(M.HOME))], ['parallel', kn(T.parallel(M.HOME))]] },
  oscale: { text: "半音階: すべての半音。全音音階: すべての全音。五音音階: 長音階または短音階の5音、半音なし。", facts: s => { const o = M.OTHER[M.scalesAt(s).k]; return [['scale', o.title], ['notes', `${o.notes.length - 1}`], ['steps', ws(o.notes).join(' ')]]; } },
  skb: { text: "1オクターブ、CからC: 半音12個。", facts: () => [["半音", '12'], ["全音", '6']] },
  istaff: { text: "音程の度数は、両端を含めた音名の数。青い点がそれを示す。臨時記号は度数を変えない。", facts: s => { const v = IV[M.ivlAt(s).k]; return [['notes', `${T.show(M.IVL_LOW)}–${T.show(v.hi)}`], ['letters', `${M.letters(M.IVL_LOW, v.hi)}`], ['interval', M.longIv(v.iv)]]; } },
  ikb: { text: "種類は半音の数で決まる。低い音から高い音まで鍵を数える。", facts: s => { const v = IV[M.ivlAt(s).k]; return [["半音", `${M.halfSteps(M.IVL_LOW, v.hi)}`], ['interval', v.iv]]; } },
  cdis: { text: "三全音(増4度または減5度)は不協和音で、不安定で解決しようとする。それぞれの音が半音ずつ動く。", facts: () => M.RESOLVE.map(r => [`${r.from.map(sh).join('–')} (${M.ivName(...r.from)})`, `→ ${r.to.map(sh).join('–')} (${M.ivName(...r.to)})`]) },
  ccon: { text: "3度と6度は不完全協和音程。動く必要のない安定した響き。", facts: () => [['consonant', M.CONSO.join(', ')]] },
  ckb: { text: "各声部は半音で解決する。減5度からは内側へ、増4度からは外側へ。", facts: s => { const k = M.consoAt(s).k, d = M.RESOLVE.flatMap(r => [r.from, r.to])[k]; return [['now', d.map(sh).join('–')], ['interval', M.longIv(M.ivName(...d))]]; } },
  inv: { text: "転回: 下の音を1オクターブ上げる。完全は完全のまま、長と短、増と減が入れ替わり、度数は足して9になる。複合: オクターブを足すと、度数に7を足す。", facts: s => { const g = M.INV_STAGES[M.invAt(s).k]; return [['interval', M.longIv(g.iv)], [g.kind === 'invert' ? 'inversion' : "+ オクターブ", M.longIv(g.inv)], ["半音", `${T.interval(g.lo, g.hi).semis} → ${g.kind === 'invert' ? 12 - T.interval(g.lo, g.hi).semis : T.interval(g.lo, g.hi).semis + 12}`]]; } },
  twrit: { text: "パート譜は記譜音を示す。奏者が読んで運指するもの。", facts: () => [['written', T.show(M.WRITTEN)]] },
  tsound: { text: "コンサート・ピッチは実際に鳴る音。記譜の音を、楽器の移調の分だけ下げたもの。", facts: s => { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return [['instrument', t.name], ['written', T.show(M.WRITTEN)], ['sounds', T.show(t.sounds)], ['transposition', `${M.longIv(t.iv)} lower`]]; } },
  tkb: { text: "記譜の鍵は赤、実音の鍵は青で、移調の分だけ下にある。", facts: s => { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return [["半音下", `${M.halfSteps(t.sounds, M.WRITTEN)}`]]; } },
  ...Object.fromEntries(M.TIMBRES.map(tb => ['t' + tb.key, { text: `この教科書の合成された${tb.name.toLowerCase()}: 次の相対強度を持つ部分音${tb.p.length}個、${tb.decay ? "速い立ち上がりと減衰、打たれた弦のように" : "音が続くあいだ、最大の強さで保たれる"}。近似であり、録音ではない。`,
    facts: () => [['family', tb.family], ['partials', `${tb.p.length}`], ['strongest', `partial ${tb.p.indexOf(Math.max(...tb.p)) + 1}`], ['attack', `${(tb.a * 1000).toFixed(0)} ms`]] }])),
  mel: { text: "時間に対する音高として描いた旋律、つまり輪郭。青い線は順次進行(順次的)、赤い線は跳躍(跳躍的)。", facts: s => { const q = M.melodyAt(s), e = M.MEL.find(x => q >= x.t && q < x.t + x.d); return [['now', e ? T.show(e.n) : 'rest'], ['steps', `${M.STEPS_N}`], ['leaps', `${M.LEAPS_N}`], ['range', `${T.show(M.MEL_LO)}–${T.show(M.MEL_HI)}`]]; } },
  mrange: { text: "音域幅: 最低音から最高音までの幅。", facts: () => [['lowest', T.show(M.MEL_LO)], ['highest', T.show(M.MEL_HI)], ['span', M.longIv(M.MEL_RANGE)]] },
  mmotive: { text: "動機(4度の跳躍上行、続いて順次上行)が提示され、4度高く繰り返され、もう一度提示される。", facts: () => [["1小節目", M.MOTIVE.map(sh).join(' ')], ["3小節目", M.MOTIVE_UP.map(sh).join(' ')], ["動いた幅", M.longIv(M.ivName(M.MOTIVE[0], M.MOTIVE_UP[0]))]] },
  tc: { text: "C長調の曲。", facts: () => [['notes', M.MT_NOTES.map(sh).join(' ')]] },
  td: { text: "長2度上に移調: すべての音が音名1つ高く、調はD長調になり、音程もリズムも変わらない。", facts: s => { const a = M.mtransAt(s); return [['notes', M.MT_NOTES2.map(sh).join(' ')], ['intervals', M.MT_IVS.join(' ')], ['now', a.k >= 0 ? T.show((a.h ? M.MT_NOTES2 : M.MT_NOTES)[a.k]) : 'rest']]; } },
  ...Object.fromEntries([...M.TEXTURES, ...M.DEVICES].map(x => [x.key, { text: `${x.name}: ${x.sub}。赤は今鳴っている旋律、青はほかの声部。`, facts: () => [['voices', `${x.voices.length}`], ['notes', `${x.roll.notes.length}`]] }])),
  ...Object.fromEntries(M.HEMIOLA.map(h => [h.key, { text: `${h.name}: ${h.sub}。高いブロックはアクセントのある拍。`, facts: () => [['notes', `${h.cells.length}${h.cells2 ? ` against ${h.cells2.length}` : ''}`], ['span', "3/4拍子の2小節"]] }])),
  ...Object.fromEntries(M.IRREG.map(g => [g.key, { text: `${g.name}: ${g.sub}。上は拍、下はその分割。`, facts: () => [['beats', g.beats.map(b => +b.toFixed(2)).join(' + ') + ' eighths'], ['divisions', `${g.divs.length}`]] }])),
};

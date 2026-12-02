// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, chords and figures come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST, cellAt } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const rnHtml = r => r.replace(/o/, '°').replace(/(\d)(\d)$/, '<sup>$1</sup><sub>$2</sub>').replace(/(\d)$/, '<sup>$1</sup>');
// a grand-staff score from an upper voice, a bass and [onset, numeral] pairs (numerals under the columns they start on)
function grand({ up, lo, rn = [] }, label, o = {}) {
  const on = new Set([...M.voice(up), ...M.voice(lo)].map(e => e.t)), cols = [...on].sort((a, b) => a - b);
  const under = cols.map(t => rn.find(([t0]) => Math.abs(t0 - t) < 1e-6)?.[1] ?? '');
  return score({ staves: [{ clef: 'treble', voices: [{ notes: up }] }, { clef: 'bass', voices: [{ notes: lo }] }], time: o.time ?? '4/4', key: o.key, under: o.under ?? under, play: true, bpm: o.bpm ?? 66, label });
}
const ex = k => grand(M.G[k], `C長調の${M.G[k].title}: ${M.G[k].ncts.map(n => `${T.show(n.n)} ${n.name}`).join(', ') || "I、IV、V、Iの下で保持されるC"}`);
const n0 = k => M.G[k].ncts[0];
// one voice of the harmonic sequence, a bar to each pair
const hv = v => M.HSEQ.map((c, i) => c[v] + 'h' + (i % 2 && i < M.HSEQ.length - 1 ? ' |' : '')).join(' ');
const how = n => `進入 ${M.moveWord(n.in)}、離脱 ${M.moveWord(n.out)}`;
const cam = (k, dist = 20) => { const [x, y] = cellAt(M.G[k].at); return { target: [x, y + 0.2, 0], az: -3, el: 8, dist }; };
const pair = (a, b, dist = 30) => { const [x1, y1] = cellAt(M.G[a].at), [x2, y2] = cellAt(M.G[b].at); return { target: [(x1 + x2) / 2, (y1 + y2) / 2 + 1.4, 0], az: -3, el: 8, dist }; };
const SUS2 = k => { const S = M.SUS_TYPES.find(x => x.fig === k), [u, l] = [S.up, S.lo];
  const tokU = S.held === 'up' ? `${u[0]}h_ ${u[1]}q! ${u[2]}q` : `${u[0]}h ${u[1]}h`, tokL = S.held === 'up' ? `${l[0]}h ${l[1]}h` : `${l[0]}h_ ${l[1]}q! ${l[2]}q`;
  return grand({ up: tokU, lo: tokL, rn: [[0, S.rn[0]], [2, S.rn[1]]] }, `${S.fig}の掛留: 数字 ${S.figs.join(', ')}`, { under: S.held === 'up' ? [S.rn[0], `${S.rn[1]}  ${S.figs[1]}`, `${S.figs[2]}`] : [S.rn[0], `${S.figs[1]}`, `${S.rn[2]}  ${S.figs[2]}`] }); };

export const PAGES = [
  {
    kicker: "第6章", title: "装飾音と動機", sub: "非和声音、掛留、動機、反復進行",
    body: `
      <p class="lede">和声音だけで歌う旋律は、角を削った賛美歌の旋律のように聞こえるでしょう。作曲家は、和音に属さない音で和声音を飾ります。<b>装飾音</b>です。</p>
      <p>これは飾りのない旋律で、I–IV–V–Iの上に1拍ごとに和声音が1つあります。</p>
      ${grand({ up: M.OPEN_PLAIN, lo: M.OPEN.lo, rn: M.OPEN.rn }, "C長調のI、IV、V、Iの上にある、和声音だけの飾りのない旋律")}
      <p>そして、同じ旋律を装飾したものを、図が鳴らします。赤い音は、鳴っている和音に含まれません。</p>
      ${grand(M.OPEN, `装飾された旋律: ${M.OPEN.ncts.map(n => `${T.show(n.n)} ${n.name}`).join(', ')}`, { bpm: 60 })}
      <p>${sh(M.OPEN.ncts[0].n)}は和音より早く現れます(<b>先取音</b>)。${sh(M.OPEN.ncts[1].n)}は2つの和声音のすきまを埋めます(<b>経過音</b>)。${sh(M.OPEN.ncts[2].n)}は最後の主和音まで保持されてぶつかり、やがて落ち着きます(<b>${M.OPEN.ncts[2].fig}の掛留</b>)。</p>
      <p>この章では、よく使われる装飾音のすべてを、入り方と離れ方で名づけます。続いて、旋律の組み立て方に進みます。<b>動機</b>とその変形、そして<b>旋律的反復進行</b>と<b>和声的反復進行</b>です。</p>`,
    cam: { target: [ST.open + 0.4, 1.9, 0], az: -4, el: 8, dist: 44 }, lit: 'open', look: { rhythm: 0 }, scene: 'open',
    fig: "1つの旋律と3つの装飾",
  },
  {
    kicker: '6.1', title: "経過音", sub: "非和声音、2つの和声音のあいだの順次進行",
    body: `
      <p class="lede"><b>非和声音</b>(非和声音符)とは、一緒に鳴っている和音の外にある音です。多くは、(前の音から)どう<b>入る</b>か、(次の音へ)どう<b>解決する</b>か、そして拍のどこに当たるかで分類されます。</p>
      <p><b>経過音</b>(P)は、3度離れた2つの異なる和声音のあいだを埋めます。順次進行で入り、<b>同じ方向</b>に順次進行で離れます。上行でも下行でも通過できます。</p>
      ${ex('pt')}
      <p>上の${sh(n0('pt').n)}は拍の後半、拍と拍のあいだにあります。これは<b>アクセントのない</b>もっとも一般的な型です。これを${n0('apt').chord}の和音が始まる拍の上に動かすと<b>アクセントのある経過音</b>になります。不協和音が新しい和音とともに鳴り、半拍後にそこへ解決します。</p>
      ${ex('apt')}
      <p>関連する用語です。<b>装飾</b>または<b>装飾音</b>は音を飾るもので、(<b>トリル</b>は音とその上の音を速く交替させます)。<b>準備</b>は非和声音の前の音、<b>解決</b>はそれが進む先の和声音です。</p>
      <p>楽譜で非和声音を見つけるには、まず和音に名前をつけ、旋律の各音をそれと照らし合わせます。和音の外にある音が非和声音です。前後の音から種類を決めます。</p>`,
    cam: pair('pt', 'apt', 50), lit: 'pt', look: {}, scene: 'nct',
    fig: "アクセントのない経過音とアクセントのある経過音",
  },
  {
    kicker: '6.1', title: "隣接音", sub: "1音離れて、また戻る",
    body: `
      <p class="lede"><b>隣接音</b>(N)は、和声音から順次進行で離れ、すぐにそこへ戻ってきます。順次進行で入り、<b>反対方向</b>に順次進行で離れるので、同じ高さの音で始まり同じ高さの音で終わります。</p>
      <ul>
        <li><b>上方隣接音</b>(UN): 和声音の2度上。ここでは${sh(n0('nt').n)}が${sh(M.voice(M.G.nt.up)[0].notes[0])}を飾ります。</li>
        <li><b>下方隣接音</b>(LN): 2度下。ここでは${sh(M.G.nt.ncts[1].n)}です。</li>
      </ul>
      ${ex('nt')}
      <p>上の例はどちらもアクセントがなく(拍の後半)、これがふつうです。<b>アクセントのある隣接音</b>は拍の上で鳴り、そのあとに解決します。</p>
      <p>短調では、主音への下方隣接音はたいてい上げられた導音で(A短調ならGではなくG♯)、半音下です。</p>
      ${score({ clef: 'treble', key: 'G', time: '3/4', notes: "G4q A4e! G4e F#4e! G4e | B4q C5e! B4e A4q | G4h.", play: true, bpm: 80, label: "G長調: G4のまわりの上方・下方隣接音と、B4のまわりの上方隣接音" })}
      <p>経過音と隣接音はもっともよく出会う2つで、試験で自分の低音に書き込むよう求められるのもこの2つだけです。</p>`,
    cam: cam('nt', 30), lit: 'nt', look: {}, scene: 'nct',
    fig: "上方隣接音と下方隣接音",
  },
  {
    kicker: '6.2', title: "経過音と隣接音を書く", sub: "コラールの低音を八分音符で生き生きさせる",
    body: `
      <p class="lede">18世紀のコラール様式で低音を作曲するとき、骨組みは四分音符で、1拍に和音が1つです。<b>アクセントのない経過音や隣接音</b>として少しの八分音符を使うと、動きが保たれます。</p>
      <p>次の3つの場所でもっともよく響きます。</p>
      <ul>
        <li><b>保持されたソプラノ</b>に対して: ソプラノの四分音符1つの下に低音の八分音符が2つ。片方の声部が動き、もう片方が保持されます。</li>
        <li>ソプラノと<b>平行3度または6度</b>(10度)で、両方の声部が一緒に経過します。</li>
        <li><b>声部交換</b>で: ソプラノと低音が2つの和声音を入れ替え(I<sup>6</sup>からI)、それぞれが3度を経過音で埋めます。</li>
      </ul>
      ${grand(M.BASSLINE, "経過音のある低音。保持されたEの下で、続いてソプラノとの声部交換で", { bpm: 72 })}
      <p>図では、1小節目の低音は保持されたソプラノの${sh(M.voice(M.BASSLINE.up)[0].notes[0])}の下で${M.voice(M.BASSLINE.lo).slice(0, 5).map(e => sh(e.notes[0])).join('–')}と上行します。2小節目では低音が${M.voice(M.BASSLINE.lo).slice(5, 8).map(e => sh(e.notes[0])).join('–')}と下行し、ソプラノが${M.voice(M.BASSLINE.up).slice(2, 5).map(e => sh(e.notes[0])).join('–')}と上行します。声部交換です。</p>
      <p>平行10度では、経過音が10度離れたまま一緒に動きます。</p>
      ${grand({ up: "C5e B4e! A4q G4q G4q", lo: "A2e G2e! F2q E2q G2q", rn: [[0, 'vi'], [1, 'IV'], [2, 'I6'], [3, 'V']] }, "ソプラノと低音の平行10度による経過音", { bpm: 72 })}
      <p>拍の外でアクセントのない形にしておき、八分音符がソプラノと平行5度や平行8度にならないか、拍上の音と経過音の両方を数えて確かめます。</p>`,
    cam: { target: [ST.bass, 0.8, 0], az: -3, el: 8, dist: 42 }, lit: 'bassline', look: {}, scene: 'bass',
    fig: "経過する低音",
  },
  {
    kicker: '6.3', title: "倚音と逸音", sub: "跳躍1つと順次進行1つ、逆の順序",
    body: `
      <p class="lede">2つの非和声音が、跳躍と順次進行を組み合わせます。どちらが先に来るかで見分けます。</p>
      <p><b>倚音</b>(APP)は<b>跳躍</b>で入り、たいてい反対方向に<b>順次進行</b>で解決します。ふつうはアクセントがあり、拍の上で和音とぶつかって、解決へ寄りかかります。</p>
      ${ex('app')}
      <p>ここでは${sh(n0('app').n)}が${n0('app').chord}の和音の上に跳躍で入り、${sh(M.voice(M.G.app.up)[2].notes[0])}へ順次下行します。</p>
      <p><b>逸音</b>(ET、エシャペ)はその逆で、<b>順次進行</b>で入り、たいてい反対方向に<b>跳躍</b>で離れます。ふつうはアクセントがなく、旋律線からひょいと外れます。</p>
      ${ex('et')}
      <p>ここでは${sh(n0('et').n)}が${sh(M.voice(M.G.et.up)[0].notes[0])}から順次上行し、${sh(M.voice(M.G.et.up)[2].notes[0])}へ跳躍で下行します。終止で${deg(2)}–${deg(1)}を飾るよくある方法です。</p>
      <p>跳躍に耳を澄ませてください。不協和音へ入る跳躍(倚音)か、不協和音から出る跳躍(逸音)かです。</p>`,
    cam: pair('app', 'et', 50), lit: 'app', look: {}, scene: 'nct',
    fig: "跳躍で入るか、跳躍で出るか",
  },
  {
    kicker: '6.3', title: "先取音と保続音", sub: "早く着く、そして動かない",
    body: `
      <p class="lede"><b>先取音</b>(ANT)は、次の和音の音を、その和音が来る直前に早く鳴らします。(たいてい)順次進行で入り、和音が追いついたときに<b>同じ高さを繰り返して</b>離れます。</p>
      ${ex('ant')}
      <p>${sh(n0('ant').n)}は${n0('ant').chord}の上(不協和音になる)で鳴り、主和音が来ると繰り返されます。先取音はアクセントがなく、終止ではとてもよく、たいていは主音に現れます。</p>
      <p><b>保続音</b>(PED)は、上の和声が変わっていくあいだ保持(または反復)される音で、その一部の和音には含まれません。始まりと終わりでは協和し、途中では不協和になります。保続音はたいてい低音で、主音か属音に置かれます。</p>
      ${ex('ped')}
      <p>保持された${sh(M.PEDAL.n)}はIとIV(Cの上のF A C)には含まれますが、${M.PEDAL.against.join(' and ')}とはぶつかります。上声部の保続音は<b>転回保続音</b>といいます。</p>`,
    cam: pair('ant', 'ped', 50), lit: 'ant', look: {}, scene: 'nct',
    fig: "早く、そして保持される",
  },
  {
    kicker: '6.3', title: "非和声音を分類する", sub: "入り方、解決、アクセント",
    body: `
      <p class="lede">この章の非和声音はどれも、3つの問いで名前がつけられます。どう入るか、どう離れるか、拍の上にあるか、です。</p>
      ${tbl(["非和声音", "入り方", "離れ方", 'usually'], [
        ["経過音(P)", 'step', "順次進行、同じ方向", "アクセントなし(アクセントありもあり)"],
        ["隣接音(UN、LN)", 'step', "順次進行、同じ音へ戻る", 'unaccented'],
        ["倚音(APP)", 'leap', "順次進行、たいてい反対方向", 'accented'],
        ["逸音(ET)", 'step', "跳躍、たいてい反対方向", 'unaccented'],
        ["先取音(ANT)", "順次進行(または跳躍)", "同じ音", 'unaccented'],
        ["掛留(SUS)", "同じ音(保持)", "2度下行", 'accented'],
        ["遅延音(RET)", "同じ音(保持)", "2度上行", 'accented'],
        ["保続音(PED)", "同じ音(保持)", "同じ音", "複数の和音にわたって保持される"],
      ])}
      <p>図はそれらを並べて示します。それぞれで、青い弧が入り方と解決です。これらの和音の上でのC長調では:</p>
      ${tbl(['example', 'note', 'against', 'in', 'out', 'beat'], M.GALLERY.filter(g => !g.pedal).flatMap(g => M.G[g.key].ncts.map(n => [n.name, sh(n.n), n.chord, M.moveWord(n.in), M.moveWord(n.out), n.accented ? 'on' : 'off'])))}
      <p>試験ではまず和音を確かめます。和音に含まれる音は、どう動いていても非和声音ではありません。次に前後の動きを読み、最後に拍を見ます。</p>`,
    cam: { target: [ST.nct, 0.6, 0], az: -2, el: 6, dist: 88 }, lit: 'et', look: {}, scene: 'nct',
    fig: "9つの装飾音",
  },
  {
    kicker: '6.4', title: "掛留", sub: "準備、掛留、解決。4–3、7–6、9–8、2–3",
    body: `
      <p class="lede"><b>掛留</b>は、ある和音から次の和音へ音を持ち越します。そこで不協和音になり、そのあと順次下行で解決します。ほかの声部が動き、この声部がとどまることで不協和音が生まれます。</p>
      <ol>
        <li><b>準備</b>: 音は最初の和音のなかで協和音(和声音)として鳴ります。</li>
        <li><b>掛留</b>: 和音が変わるときにタイで結ばれるか保持されます。ここで不協和音になり、強拍の上にあります。</li>
        <li><b>解決</b>: 新しい和音の和声音へ2度下がります。</li>
      </ol>
      <p>掛留は、低音の上の2つの音程の数字、つまり不協和音とその解決で呼ばれます。よく使われる4つは:</p>
      ${tbl(['suspension', "数字(準備、掛留、解決)", "掛留される声部"], M.SUS_TYPES.map(S => [S.fig, S.figs.join(', '), S.held === 'up' ? "上声" : "低音"]))}
      ${SUS2('4–3')} ${SUS2('7–6')}
      ${SUS2('9–8')} ${SUS2('2–3')}
      <p><b>2–3</b>では、掛留されるのは低音の声部です。低音が保持されるあいだに上声が動いて2度を作り、そのあと低音が2度下がって3度を作ります。9–8は(2度ではなく)9度と数え、低音の上の8度に解決します。図は4つを順に回して見せます。</p>`,
    cam: { target: [ST.sus, 2.4, 0], az: -3, el: 8, dist: 38 }, lit: 'suspension', look: {}, scene: 'sus',
    fig: "保持され、ぶつかり、解決する",
  },
  {
    kicker: '6.4', title: "掛留を書く", sub: "数字付き低音、4声、再奏、連鎖",
    body: `
      <p class="lede">数字付き低音やローマ数字による進行では、アラビア数字が掛留を指示することがあります。低音の下の<b>4–3</b>は、その4度上の音が3度へ動く4–3の掛留を意味します。</p>
      ${score({ clef: 'bass', time: '4/4', notes: "C3h G2q G2q | C3w", under: ['', '4', '3', ''], play: true, bpm: 66, label: "数字付き低音: Gの下に4、続いて3" })}
      <p>4声で実施すると、ソプラノはIの上でCを準備し、低音がGに動くあいだそれを保持して、Vの上でBに解決します。</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.SUS_SATB.S, stem: 'up' }, { notes: M.SUS_SATB.A, stem: 'down' }] }, { clef: 'bass', voices: [{ notes: M.SUS_SATB.T, stem: 'up' }, { notes: M.SUS_SATB.B, stem: 'down' }] }],
        time: '4/4', under: ['I', "V  4", '3', 'I'], play: true, bpm: 66, label: "4声: I、ソプラノに4–3掛留のあるV、I" })}
      <p>書くときは:</p>
      <ul>
        <li>協和音として準備し、掛留と少なくとも同じ長さで、弱拍に置きます。</li>
        <li>掛留は強拍に置き、<b>順次下行で</b>解決します。</li>
        <li>解決する音を別の声部で重複させてはいけません(9–8の低音は例外)。掛留が解決する前に聞こえないようにするためです。</li>
      </ul>
      <p><b>再奏された掛留</b>は、保持された音をタイで結ばず、もう一度打ちます。それでも掛留です。準備も、高さも、解決も同じです。</p>
      ${grand({ up: M.CHAIN_REART, lo: M.CHAIN.lo, rn: M.CHAIN.rn }, "再奏された7–6掛留の連鎖", { bpm: 72 })}
      <p><b>掛留の連鎖</b>では、それぞれの解決が次の準備になります。図は、順次下行する低音の上で、7–6掛留を3つ続けて鳴らします: ${M.CHAIN.ncts.map(n => `${sh(n.n)} (${n.fig})`).join(', ')}。</p>`,
    cam: { target: [ST.chain, 0.8, 0], az: -3, el: 8, dist: 42 }, lit: 'chain', look: {}, scene: 'chain',
    fig: "7–6掛留の連鎖",
  },
  {
    kicker: '6.4', title: "遅延音", sub: "上行解決する掛留",
    body: `
      <p class="lede"><b>遅延音</b>(RET)は<b>上行解決する掛留</b>とも呼ばれ、掛留と同じく準備されて保持されますが、順次<b>上行</b>で解決します。</p>
      ${ex('ret')}
      <p>ここでは導音${sh(n0('ret').n)}がVからIまで保持され、新しい低音の${n0('ret').fig.split('–')[0]}度上で、そのあとやっと${sh(M.voice(M.G.ret.up)[2].notes[0])}へ上行します。${n0('ret').fig}の遅延音です。図では4–3掛留の下に置かれていて、3つの動きは同じで、最後だけが反対向きです。</p>
      <p>もっともよくある遅延音はまさにこれで、主音へ向かう途中で遅れる導音(7–8)か、下から遅れる和音の第3音(上声の2–3)です。</p>
      ${listen(M.playOf(M.G.sus.up, M.G.sus.lo), { bpm: 66, text: "掛留(下行解決)" })} ${listen(M.playOf(M.G.ret.up, M.G.ret.lo), { bpm: 66, text: "遅延音(上行解決)" })}
      <p>AP試験では、掛留は書きますが、遅延音は見分けるだけです。</p>`,
    cam: pair('sus', 'ret', 48), lit: 'ret', look: {}, scene: 'nct',
    fig: "下行解決と上行解決",
  },
  {
    kicker: '6.5', title: "動機", sub: "反復、移高、反行、逆行",
    body: `
      <p class="lede"><b>動機</b>とは、曲のなかで繰り返され、発展していく短い旋律またはリズムの着想です。フレーズは動機から組み立てられ、作曲家は<b>動機の</b>(または主題の)<b>変形</b>と呼ばれる手法でそれを変化させます。</p>
      <p>図の動機は、2度上行を2回と、下への跳躍です。</p>
      ${score({ clef: 'treble', time: '2/4', notes: M.MOTIVE, play: true, bpm: 80, label: "動機: C D E、そしてGへ下行" })}
      <p>音高だけを変える手法もあれば、音高とリズムの両方を変える手法もあります。</p>
      ${tbl(['procedure', "何が変わるか", "動機はこうなる"], M.PITCH_SET.map(k => [M.X[k].name, M.X[k].what, M.X[k].ns.map(x => sh(x.n)).join(' ')]))}
      ${score({ clef: 'treble', time: '2/4', notes: M.PITCH_SET.map(k => M.X[k].tokens).join(' | '), under: M.PITCH_SET.flatMap(k => M.X[k].ns.map((_, i) => i ? '' : M.X[k].name.toLowerCase())), play: true, bpm: 80, label: "動機の反復、移高、反行、逆行" })}
      <p><b>反復</b>はそのままです。<b>移高</b>はすべての音を同じ音程だけ動かします(ここでは調のなか。すぐに繰り返すと反復進行になります、6.6)。<b>旋律の反行</b>は各音程を上下逆にします。2度上行は2度下行になります。<b>逆行</b>は動機を、音高もリズムも後ろ向きに演奏します。</p>`,
    cam: { target: [ST.motive - 1, 0.3, 0], az: -3, el: 6, dist: 36 }, lit: 'transformed', look: { rhythm: 0 }, scene: 'motive',
    fig: "変形された動機",
  },
  {
    kicker: '6.5', title: "リズムの変形", sub: "拡大、縮小、断片化、拡張",
    body: `
      <p class="lede">2つの手法はリズムだけを変えます。<b>拡大</b>はすべての音価を長くし、たいてい2倍にします。<b>縮小</b>はすべての音価を短くし、たいてい半分にします。音高はそのままです。</p>
      ${score({ clef: 'treble', time: '2/4', notes: `${M.X.augmentation.tokens} | ${M.X.diminution.tokens} rq`, play: true, bpm: 80, label: "拡大された動機、続いて縮小された動機" })}
      <p>さらに2つは長さを変えます。<b>断片化</b>は動機の一部(断片)を取り出して、それだけを発展させ、しばしば繰り返します。<b>拡張</b>は音を足して動機を長くし、たいてい終わりに足します。</p>
      ${tbl(['procedure', "何が変わるか", "動機はこうなる"], M.RHYTHM_SET.map(k => [M.X[k].name, M.X[k].what, M.voice(M.X[k].tokens).map(e => `${sh(e.notes[0])}<sub>${e.d}</sub>`).join(' ')]))}
      ${score({ clef: 'treble', time: '2/4', notes: `${M.X.fragmentation.tokens} | ${M.X.extension.tokens}`, play: true, bpm: 80, label: "断片化、続いて動機の拡張" })}
      <p>上の音価: <sub>s</sub> 十六分音符、<sub>e</sub> 八分音符、<sub>q</sub> 四分音符、<sub>h</sub> 二分音符。試験では、動機と後の楽節を聴くか見るかして、手法の名前を答えます。まず音高(同じか、移したか、逆さか、後ろ向きか)を確かめ、次にリズム(長いか短いか)、最後に長さ(切ったか、伸ばしたか)を確かめます。</p>`,
    cam: { target: [ST.motive - 1, 0.3, 0], az: -3, el: 6, dist: 36 }, lit: 'transformed', look: { rhythm: 1 }, scene: 'motive',
    fig: "長く、短く、切って、伸ばす",
  },
  {
    kicker: '6.6', title: "旋律的反復進行", sub: "別の高さで繰り返される部分",
    body: `
      <p class="lede"><b>旋律的反復進行</b>は、旋律の一部分の直後に、その移高が1回以上続くものです。移高の音程はたいてい同じままで、2度下行する反復進行は、2度下行し続けます。</p>
      ${score({ clef: 'treble', time: '3/4', notes: M.SEQ_ALL, under: [...M.SEQ.flatMap((_, k) => M.voice(M.SEQ_SEG).map((e, i) => i ? '' : `${k + 1}`)), '', '', ''], play: true, bpm: 96, label: "G F E Cの部分、続いて同じものを2度低く2回、そして終止" })}
      <p>ここでは部分${M.voice(M.SEQ[0]).map(e => sh(e.notes[0])).join(' ')}のあとに${M.SEQ.slice(1).map(s => M.voice(s).map(e => sh(e.notes[0])).join(' ')).join(', then ')}が続き、どの提示も2度ずつ低くなります。</p>
      <ul>
        <li>ふつう反復進行は提示が2回か3回で、それより多いことはまれです。それを過ぎると機械的に聞こえ始めます。</li>
        <li>調のなかでは、音程は音階に合わせて調整されます(<b>全音階的</b>または調性的反復進行。長3度が短3度になることもあります)。臨時記号も含めてすべての音程をそのまま保てば<b>実音の</b>反復進行です。</li>
        <li>反復進行は反復ではありません。部分は新しい高さに動かなければなりません。</li>
      </ul>
      <p>旋律的反復進行は、次のページの和声的反復進行に乗っていることがよくあります。</p>`,
    cam: { target: [ST.mseq, 1.6, 0], az: -3, el: 6, dist: 54 }, lit: 'mseq', look: {}, scene: 'mseq',
    fig: "2度ずつ低く、2回",
  },
  {
    kicker: '6.7', title: "和声的反復進行", sub: "別の高さで繰り返される和音型。5度下行",
    body: `
      <p class="lede"><b>和声的反復進行</b>は、和音の部分のすぐあとに、その移高が1回以上続くもので、これもたいてい一定の音程です。</p>
      <p>もっとも一般的なのは<b>5度下行の反復進行</b>(循環進行)で、根音は次へ5度下行(または4度上行)します。C長調では、I–IVの組が2度ずつ下がり、3回繰り返されます。</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: hv(0), stem: 'up' }, { notes: hv(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: hv(2), stem: 'up' }, { notes: hv(3), stem: 'down' }] }],
        time: '2/2', under: M.HSEQ_RN, play: true, bpm: 88, label: `5度下行の反復進行: ${M.HSEQ_RN.join(' ')}` })}
      <p>根音: ${M.HSEQ.map(c => sh(M.rootOf(c))).join(' → ')}。最初の2つの和音の型は、声部も含めて、毎回2度低く繰り返されます。</p>
      <p>反復進行のなかでは、型がふだんの習慣より優先されることがあります。ここでvii°は基本形で現れ、厳格な配置ではその根音である導音を重複します。反復進行の論理が耳を導くので、どちらも認められます。</p>
      <p>ほかの和声的反復進行では、型を2度上へ動かしたり(たとえば基本形と第1転回形を交互にした上行5–6)、3度下へ動かしたりします。短い和音型が2度ずつ高くまたは低く再開し続けるのを聴き取ってください。ソプラノが同時に旋律的反復進行をつくることもよくあります。</p>`,
    cam: { target: [ST.hseq + 0.6, 1.2, 0], az: -3, el: 6, dist: 56 }, lit: 'hseq', look: {}, scene: 'hseq',
    fig: "5度下行",
  },
];

const nfacts = k => () => { const n = n0(k); return [['note', T.show(n.n)], ['against', `${n.chord} (${M.chordTones(n.chord).map(sh).join(' ')})`], ['approached', M.moveWord(n.in)], ['left', M.moveWord(n.out)], ['beat', n.accented ? "拍の上(アクセントあり)" : "拍と拍のあいだ(アクセントなし)"], ...n.fig ? [['figures', n.fig]] : []]; };
export const PLATES = {
  open: { text: "和声音による旋律の装飾。赤い音はどれも、属さない和音の上で鳴り、入り方と離れ方によって名づけられる。", facts: () => M.OPEN.ncts.map(n => [T.show(n.n), `${n.name}${n.fig ? ` ${n.fig}` : ''}, ${how(n)}`]) },
  pt: { text: "経過音は2つの和声音のあいだの3度を埋める。順次進行で入り、同じ方向へ順次進行で進む。拍と拍のあいだではアクセントがない。", facts: nfacts('pt') },
  apt: { text: "アクセントのある経過音は拍の上に来て、新しい和音とともに鳴ってから、その音へ順次進行する。", facts: nfacts('apt') },
  nt: { text: "隣接音は和声音から順次進行で離れ、すぐに戻る。上(上方)か下(下方)にある。", facts: () => M.G.nt.ncts.map(n => [n.name, `${T.show(n.n)}, ${how(n)}`]) },
  app: { text: "倚音は拍の上で不協和音へ跳躍して入り、順次進行で解決する。たいてい反対向きである。", facts: nfacts('app') },
  et: { text: "逸音は拍の外で和声音から順次進行で離れ、次の和音へ反対方向に跳躍する。", facts: nfacts('et') },
  sus: { text: "掛留: 和声音として準備され、低音が変わるあいだ保持され(いまは不協和音)、順次下行で解決する。", facts: nfacts('sus') },
  ant: { text: "先取音は次の和音の音を早く鳴らす。和音が来たとき、その音は繰り返される。", facts: nfacts('ant') },
  ped: { text: "保続音: 和声が変わるなかで保持される1つの音。上の和音の一部には属し、ほかとはぶつかる。", facts: () => [['held', T.show(M.PEDAL.n)], ["上の和音", M.G.ped.rn.map(([, r]) => r).join(' – ')], ["不協和になる相手", M.PEDAL.against.join(', ')]] },
  ret: { text: "遅延音は上行解決する掛留。ここでは主和音のなかへ保持された導音。", facts: nfacts('ret') },
  bassline: { text: "四分音符を八分音符の経過音で生き生きさせる。1小節目は保持されたソプラノの下で、2小節目は声部交換で。", facts: () => [["低音の経過音", M.BASSLINE.loN.map(n => T.show(n.n)).join(', ')], ["ソプラノの経過音", M.BASSLINE.upN.map(n => T.show(n.n)).join(', ')], ['all', "アクセントなし、順次進行–順次進行"]] },
  susstaff: { text: "掛留は低音を基準に測る。数字は低音の上の音程で、複合音程は単純化される(9–8の9を除く)。", facts: () => [["上の五線", 'treble'], ["下の五線", 'bass']] },
  suspension: { text: "準備(協和音)、掛留(保持された音。新しい低音に対して不協和になる)、解決(2度下行)。図は4つの種類を回して見せる。", facts: s => { const a = M.susAt(s); return [['type', a.T.fig], ['now', M.PHASE[a.ph]], ['figures', a.T.figs.join(', ')], ["保持される声部", a.T.held === 'up' ? 'upper' : 'bass']]; } },
  chain: { text: "掛留の連鎖。それぞれの解決が保持されて次の準備になる。低音は順次下行する。", facts: () => M.CHAIN.ncts.map(n => [T.show(n.n), `${n.fig} over ${n.chord}`]) },
  motive: { text: "動機: 繰り返され、発展する短い着想。2度上行を2回、そして6度の跳躍下行。", facts: () => [['notes', M.voice(M.MOTIVE).map(e => T.show(e.notes[0])).join(' ')], ['rhythm', "八分、八分、四分、四分"]] },
  transformed: { text: "変形された動機。各音は、動機での位置から、手法が置く位置へ滑っていく。", facts: s => { const a = M.motiveAt(s, false); return [['procedure', a.x.name], ["何が変わるか", a.x.what], ['notes', a.x.ns.map(x => T.show(x.n)).join(' ')]]; } },
  mseq: { text: "旋律的反復進行: 部分、続いて同じものを2度低く、もう一度。", facts: s => { const a = M.seqAt(s); return [['statement', a.k < M.SEQ.length ? `${a.k + 1} of ${M.SEQ.length}` : 'cadence'], ['interval', "毎回2度ずつ下がる"]]; } },
  statements: { text: "1つの部分の3つの提示。それぞれが全音階で2度ずつ低い。", facts: () => M.SEQ.map((s, k) => [`statement ${k + 1}`, M.voice(s).map(e => sh(e.notes[0])).join(' ')]) },
  hseq: { text: "5度下行の反復進行: I–IVの組と、その2度ずつ下がる移高。", facts: s => { const a = M.hseqAt(s), k = Math.min(a.k, M.HSEQ.length - 1); return [['chord', M.HSEQ_RN[k]], ['root', sh(M.rootOf(M.HSEQ[k]))], ['pair', `${Math.floor(k / 2) + 1} / 4`]]; } },
  roots: { text: "根音は5度下行と4度上行を交互にするので、どの和音の根音も次の和音の根音の5度上にある。", facts: () => [['roots', M.HSEQ.map(c => sh(M.rootOf(c))).join(' ')]] },
};

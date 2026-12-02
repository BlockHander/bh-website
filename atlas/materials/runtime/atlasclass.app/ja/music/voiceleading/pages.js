// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every voicing, numeral, interval and error comes from model.js (computed with ../theory.js); every score is
// drawn by ../score.js and plays. The voice-leading rules are the CED's (PIT-4, PIT-2, PIT-3, FOR-1) and the AP scoring
// guidelines' Definitions of Common Voice-Leading Errors (DCVLE).
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n);
const rn = M.rnHTML;
const prog = e => e.nums.map(rn).join('–');
// a four-voice (or soprano–bass) example on a grand staff: soprano and alto on the treble staff, tenor and bass on the
// bass staff; mark(v, i) → '!' (red) or '~' (blue) for voice v's note in chord i
function satb(e, { d = 'h', mark = () => '', under = e.nums, label, bpm = 60, time, over } = {}) {
  const n = e.chords[0].length, dur = i => e.durs?.[i] ?? d, bar = i => e.bars?.includes(i) ? ' |' : '';
  const line = v => e.chords.map((c, i) => c[v] + dur(i) + mark(v, i) + bar(i)).join(' ');
  const staves = n === 4 ? [{ clef: 'treble', voices: [{ notes: line(0), stem: 'up' }, { notes: line(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: line(2), stem: 'up' }, { notes: line(3), stem: 'down' }] }]
    : [{ clef: 'treble', voices: [{ notes: line(0) }] }, { clef: 'bass', voices: [{ notes: line(1) }] }];
  return score({ staves, key: e.key, time, under, over, play: true, bpm, label: label ?? `${e.keyName}の${prog(e).replace(/<[^>]+>/g, '')}、${n === 4 ? "四声" : "ソプラノと低音"}` });
}
const pairMark = (e, err) => { const vs = err.voices.split('').map(v => 'SATB'.indexOf(v)); return (v, i) => vs.includes(v) ? '!' : ''; };
const tendMark = e => (v, i) => { const t = e.tend.find(x => x.v === v && (x.at === i || x.at + 1 === i)); return t ? (t.kind === 'seventh' ? '!' : '~') : ''; };
const P = M.PHRASE, CP = M.CP, [EA0, , , , EA4] = M.ERRORS_A, [, EB1, EB2] = M.ERRORS_B;
const [PAC, IAC, IAC6, PIC] = M.CAD_A, [HC, PHC, PC, DC] = M.CAD_B, [S0, S1, S2] = M.SEVENTH, [I65, I43, I42] = M.INV_A, [LT7, LT43, LTH] = M.INV_B;
const cpE = { key: M.CP_KEY, keyName: T.keyName(M.CP_KEY), chords: CP.chords, nums: CP.nums };
const motE = { key: 'C', keyName: "C 長調", chords: M.MOTIONS.flatMap(m => m.chords), nums: M.MOTIONS.flatMap(m => [m.name, '']), bars: [1, 3, 5] };
const ivText = e => e.ivs ? e.ivs.map(i => `${i.gen}`) : null;

export const PAGES = [
  {
    kicker: "第4章", title: "和声機能、終止、フレーズ", sub: "対位法と四声の声部進行",
    body: `
      <p class="lede">コラールの和音は、同時に鳴る四つの旋律です。ソプラノ、アルト、テノール、バスです。<b>声部進行</b>とは、和声が変わるにつれて、それぞれの旋律が次の音へどう動くかのことです。</p>
      <p>図は${P.keyName}のフレーズを鳴らします：${prog(P)}。各声部は次の音高へ滑るように動き、音をあとに残します。棒が各声部の音を線につなぎ、ソプラノの線、つまり旋律は青です。</p>
      ${satb(P, { label: `${P.keyName}の四声のフレーズ：${P.nums.join(', ')}` })}
      <p>和音には役割があります。${rn('I')}は<b>トニック</b>、家です。${rn('IV')}は<b>プレドミナント</b>で、離れて導きます。${rn('V')}は<b>ドミナント</b>で、トニックへ引き戻します。フレーズは、根音位置の V–I で、ソプラノが${deg(1)}で終わります。最も強い終わり方である<b>完全正格終止</b>です。</p>
      <p>この章は、18世紀の声部書法（バッハのコラールの様式）の慣習に従います。まず二声、ソプラノと低音。次に四声と、その間隔、重複、動かし方の規則。それから和声の機能と、フレーズを閉じる終止。最後に、傾向音を解決しなければならない7の和音です。</p>
      <p>試験では、これらの技能が直接問われます。数字付き低音とローマ数字から四声を書くこと、旋律に低音線をつけること、聞いた進行のソプラノと低音を記譜すること、そして声部進行の誤りを見つけることです。誤りにはそれぞれ公表された減点があり、この章ではそのすべてを赤で示します。</p>`,
    cam: { target: [ST.phrase, 2.6, 0], az: -4, el: 8, dist: 58 }, lit: 'chorale', look: {}, scene: 'phrase',
    fig: "四つの声部、一つのフレーズ",
  },
  {
    kicker: '4.1', title: "声部進行と動き", sub: "平行、同方向、斜行、反行",
    body: `
      <p class="lede">声部進行は、各声部が一つの和音から次の和音へどう動くかを表します。すべての和音を正しく綴り、配置し、重複させ、各線をなめらかに保ち、声部の独立を保ち、様式が求めるとおりに傾向音を解決します（和音の7度は順次下行します）。</p>
      <p>どの二つの声部の間でも、一つの和音から次の和音への動きは、次の四種類のどれかです。</p>
      <ul>
        <li><b>平行</b>：両方の声部が同じ方向へ、同じ旋律的な音程で動く。</li>
        <li><b>同方向</b>：両方が同じ方向へ、異なる音程で動く。</li>
        <li><b>斜行</b>：一方の声部が音を保ち、もう一方が動く。</li>
        <li><b>反行</b>：声部が反対の方向へ動く。</li>
      </ul>
      ${satb(motE, { label: "C 長調のソプラノと低音：平行、同方向、斜行、反行" })}
      <p>図は、どれも同じ C 長調の響き（${sh(M.MOTIONS[0].b[0])}の上の${sh(M.MOTIONS[0].s[0])}、10度）から始め、両方の声部を動かします。矢印は、それぞれがどちらへ動いたかを示します。</p>
      <p>反行と斜行は、声部をいちばん独立して響かせます。平行の動きは3度、6度、10度ならかまいませんが、外声部の動きは変化をつけるべきです。平行3度や平行6度は、続けて三つまでです。平行の<i>完全</i>音程、つまり5度と8度は誤りです（4.2）。二つの声部が一つに溶け合ってしまうからです。</p>`,
    cam: { target: [ST.motion + 0.4, 2.8, 0], az: -4, el: 8, dist: 40 }, lit: 'motion', look: {}, scene: 'motion',
    fig: "四種類の動き",
  },
  {
    kicker: '4.1', title: "ソプラノと低音の対位法", sub: "まず良い外声部を二つ",
    body: `
      <p class="lede">ソプラノと低音は、聴き手にいちばんよく聞こえる声部です。上の旋律と、下の和声の土台です。声部書法は、強い外声部の組から始まります。</p>
      ${satb(cpE, { d: 'q', over: CP.ivs.map(i => `${i.gen}`), label: `${T.keyName(M.CP_KEY)}のソプラノと低音。各拍に低音の上の音程つき`, bpm: 72 })}
      <p>五線の上にあるのは、各拍での二つの声部の間の音程で、複合音程は単純音程に直してあります（10度は3度として数えます）。慣習は次のとおりです。</p>
      <ul>
        <li><b>旋律。</b>上声部は主に順次進行します。旋律的な音程は、長2度と短2度、長3度と短3度、完全4度、完全5度です。増音程も減音程もなく、5度より大きいものもありません。</li>
        <li><b>和声。</b>音対音で、外声部は協和音程を作ります。3度、6度、10度に、変化をつけるために完全5度と完全8度です。低音に対する4度が使えるのは、6–4 のパターン（カデンツ、刺繍、経過）の場合だけです。</li>
        <li><b>独立。</b>動きに変化をつけ、反行をたっぷり使います。完全5度や完全8度は、同じ声部の間で、平行でも反行でも、同じ音程へ動いてはいけません。</li>
        <li>ソプラノまたは低音の<b>導音</b>は決して重複せず、順次上行してトニックへ解決します。</li>
        <li><b>半音階的な音</b>は文脈のなかでは問題ありませんが、<b>対斜</b>は避けます。変化していない音（F）が一つの声部で鳴った直後に、その変化形（F♯）が別の声部で鳴ることです。</li>
      </ul>
      <p>この組の音程は${CP.ivs.map(i => i.gen).join(', ')}で、動きは${[...new Set(CP.motions)].join(', ')}です。終わりは${deg(5)}–${deg(1)}の上の${deg(2)}–${deg(1)}で、${CP.cad.name}終止です。</p>`,
    cam: { target: [ST.cp + 1.5, 2.6, 0], az: -3, el: 6, dist: 84 }, lit: 'cpsop', look: {}, scene: 'cp',
    fig: "二声、音程ごとに",
  },
  {
    kicker: '4.1', title: "低音線、暗示される和声、フレーズ", sub: "低音線が和音について語ること、フレーズの終わる場所",
    body: `
      <p class="lede">低音線は、とくに旋律の下では、和音全体を暗示します。ローマ数字が和音を示し、転回形はアラビア数字で表します。分析が正しいのは、書かれたすべての音が、示した和音で説明できる場合だけです。</p>
      ${satb(cpE, { d: 'q', label: `同じソプラノと低音と、それが暗示する和声`, bpm: 72 })}
      <p>上の組の下で、${CP.b.map((n, i) => `${T.show(n, false)} (${rn(CP.nums[i])})`).join(', ')}：各拍のソプラノの音は、低音が暗示する和音に属しています。暗示される進行を強く保つには、次のようにします。</p>
      <ul>
        <li>トニック、上主音、下属音、属音の三和音（${rn('I')}、${rn('ii')}、${rn('IV')}、${rn('V')}）で、十分に許容される進行になります。</li>
        <li>和音を同じ配置で繰り返すのは、強拍から弱拍へのときだけにします（フレーズは弱拍での反復で始めてもかまいません）。</li>
        <li>低音は上声部より多く跳躍します。許される跳躍は、3度、完全4度と完全5度、6度とオクターブ、そして解決する場合の下行の減5度です。オクターブの跳躍のあとは方向を変え、同じ方向への二つの跳躍は三和音を描かなければなりません。順次進行と跳躍、上行と下行のバランスをとります。</li>
        <li>低音の同音反復は強拍から始めます（フレーズの始まり、または掛留の場合を除く）。</li>
        <li>リズム：コラールでは、低音は主に四分音符で動き、二分音符と八分音符も少し混じります。4/4 で二分音符ばかりの低音は典型的ではありません。</li>
      </ul>
      <p>音楽は<b>フレーズ</b>、つまり<b>終止</b>で終わる完結した音楽的な考えからできています。終止は音楽に句読点を打つ休止点です。4小節や8小節のフレーズが標準です。低音線はフレーズの終わりごとに終止を暗示し、最後は完全正格終止でなければなりません（4.3）。</p>
      <p>和声の聴き取りでは、ソプラノは正確なオクターブで書きます。低音は1オクターブずれていても受け入れられます。書いたすべての音は、ローマ数字で説明されなければなりません。</p>
      ${listen(CP.b.map(n => n + 'q').join(' '), { bpm: 72, text: "低音線だけを再生" })}`,
    cam: { target: [ST.cp + 1.5, 1.6, 0], az: 3, el: 10, dist: 80 }, lit: 'cpbass', look: {}, scene: 'cp',
    fig: "低音が和音を暗示する",
  },
  {
    kicker: '4.2', title: "四声：SATB", sub: "音域、間隔、閉じた配置と開いた配置",
    body: `
      <p class="lede">声部は位置によって名づけられます。高いほうから<b>ソプラノ、アルト、テノール、バス</b>（SATB）です。コラールの和声づけや数字付き低音の課題は、この四声の音楽的な織物で書かれます。</p>
      <p>大譜表では、ソプラノとアルトがト音譜表を共有し（ソプラノの棒は上向き、アルトは下向き）、テノールとバスがヘ音譜表を共有します（テノールは上向き、バスは下向き）。各声部は自分の音域にとどまります。</p>
      ${tbl(['voice', 'range'], 'SATB'.split('').map(v => [M.VOICE_NAMES[v], M.RANGES[v].map(sh).join('–')]))}
      <p>その音域の中で、作曲家は和音の構成音を自由に配分でき、同じ和音にたくさんの<b>配置</b>が生まれます。二つの規則があります。</p>
      <ul>
        <li><b>間隔。</b>隣り合う上の声部（ソプラノ–アルト、アルト–テノール）は、1オクターブ以内にします。テノールとバスは、もっと離れてもかまいません。</li>
        <li><b>順序。</b>ソプラノがアルトの上、アルトがテノールの上、テノールがバスの上にあること：<b>声部の交差</b>がないようにします。</li>
      </ul>
      <p><b>閉じた配置</b>では、三つの上声部が和音の構成音の許すかぎり近くに集まり、隣り合う声部の間に入る構成音がありません。それ以外の間隔はすべて<b>開いた配置</b>です。図は C の${rn('I')}を両方の配置で示し、隣り合う上声部の間の空きを青で示します。</p>
      ${satb({ key: 'C', keyName: "C 長調", chords: M.SPACING.map(e => e.chords[0]), nums: ['I', 'I'] }, { under: M.SPACING.map(e => e.name), label: "C 長調の閉じた配置、続いて開いた配置" })}`,
    cam: { target: [ST.ranges + 0.6, 2.8, 0], az: -4, el: 8, dist: 56 }, lit: 'ranges', look: {}, scene: 'ranges',
    fig: "四つの音域、二つの間隔",
  },
  {
    kicker: '4.2', title: "綴りと重複", sub: "四声、三つの和音の構成音",
    body: `
      <p class="lede">三和音は三つの音、コラールは四つの声部なので、和音の構成音の一つを<b>重複</b>します。どれを重複するかは慣習の問題で、導音と和音の7度は決して重複しません。</p>
      <p>まず、すべての和音を必要な臨時記号つきで正しく綴ります。短調では${rn('V')}と${rn('viio')}に、調号にはない上げた導音が必要です。そのうえで重複します。</p>
      <ul>
        <li>三和音では、声部進行が許すかぎり<b>根音</b>を重複します。そのほうが進行がよくなるときは、第3音や第5音を重複してもかまいません。</li>
        <li>必ず<b>傾向音でない音</b>を重複します。導音も、和音の7度も、決して重複しません。</li>
        <li><b>6–4</b> の和音では、低音を重複します。</li>
        <li>根音位置の7の和音で第5音を省くときは、根音を重複します。</li>
        <li>完全な根音位置の V7 のあとでは、トニックは根音が3つと第3音で、第5音なしになることがあります。</li>
      </ul>
      <p>根音位置の三和音では、第5音を（第3音は決して）省いてもかまいません。転回形の和音は、すべて完全な形で綴ります。</p>
      ${satb({ key: 'C', keyName: "C 長調", chords: M.DOUBLING.map(e => e.chords[0]), nums: M.DOUBLING.map(e => e.nums[0]) }, { d: 'w', mark: (v, i) => M.tendency(M.DOUBLING[i], M.DOUBLING[i].chords[0][v]) ? '~' : M.DOUBLING[i].count[M.DOUBLING[i].members[v]] > 1 ? '!' : '', bpm: 50, label: "C 長調の六つの和音。重複した音は赤、傾向音は青" })}
      <p>図では、各声部が自分の歌う和音の構成音の箱に落ちます。二つの声部が入った箱（赤）が、重複された構成音です。青いコマは傾向音で、箱のなかに必ず一つだけ入ります。</p>
      ${tbl(['chord', "配置（S A T B）", 'members'], M.DOUBLING.map(e => [rn(e.nums[0]), e.chords[0].map(sh).join(' '), M.MEMBERS.map((m, i) => e.count[i] ? `${m}${e.count[i] > 1 ? ` ×${e.count[i]}` : ''}` : '').filter(Boolean).join(', ')]))}`,
    cam: { target: [ST.doubling + 0.6, 3.0, 0], az: -4, el: 10, dist: 52 }, lit: 'members', look: {}, scene: 'doubling',
    fig: "声部が和音の構成音へ",
  },
  {
    kicker: '4.2', title: "平行5度と平行8度", sub: "完全音程は、同じ声部の間で繰り返してはいけない",
    body: `
      <p class="lede">二つの声部が完全5度を作っているとき、次の完全5度以外の音程へ動かなければなりません。8度やユニゾンも同じです。完全協和音程が続くと、声部が一つのように聞こえ、線が失われます。</p>
      <p>この規則は三つの場合に当てはまり、試験ではどれも0点の接続です。</p>
      <ul>
        <li><b>平行5度と平行8度</b>：和音から和音へ同じ完全音程が続き、声部が同じ方向へ動く。</li>
        <li><b>反行による5度と8度</b>：反対方向へ動いて同じ音程に達する（5度から12度、8度から15度）。</li>
        <li><b>拍から拍への</b>5度と8度：間に和音が一つ挟まっていても、続く拍で起こるもの。</li>
      </ul>
      ${satb(EA0, { mark: pairMark(EA0, EA0.errors[0]), label: `テノールと低音の間に平行5度がある${EA0.nums.join(' to ')}` })}
      <p>上の${prog(EA0)}では、テノールと低音が二度5度になっています：${EA0.chords.map(c => `${T.show(c[2])} over ${T.show(c[3])}`).join(', then ')}。修正版（図の最後）では、ソプラノの共通音${T.show(EA4.chords[0][0], false)}を保ち、アルトとテノールを順次進行で新しい和音のいちばん近い音へ動かすので、テノールは5度ではなく低音の3度上に着きます。</p>
      ${satb(EA4, { label: `平行のない${EA4.nums.join(' to ')}` })}
      <p>ほとんどの平行は、次の三つの習慣で防げます。共通音を同じ声部に保つこと。上声部を順次進行でいちばん近い和音の構成音へ動かすこと。そして低音と反対の方向へ動かすこと。完全5度が減5度へ動くのはかまいませんし、どちらの声部も動かずに保たれた5度は平行ではありません。</p>
      <p>図は、この本のすべての配置を理論のコードが調べるのと同じ方法で、各例を確認します。両方の和音の、すべての声部の組を比べるのです。${M.ERRORS_A.filter(e => e.errors.length).map(e => `${e.name}: ${e.errors.map(M.errText).join(', ')}`).join('; ')}。</p>`,
    cam: { target: [ST.errorsA, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'errA', look: {}, scene: 'errorsA',
    fig: "平行を示したもの",
  },
  {
    kicker: '4.2', title: "隠伏5度、声部の重なり、交差、間隔", sub: "すべての接続に対するその他の確認",
    body: `
      <p class="lede">Beyond parallels, a handful of other errors cost points on the exam (each 1 of 2 points for the connection, unless otherwise noted).</p>
      <ul>
        <li><b>Hidden (direct) fifths and octaves.</b> The outer voices move in similar motion into a perfect fifth or octave. Acceptable when the soprano moves by step; an error when the soprano leaps.</li>
        <li><b>Unequal fifths.</b> A diminished fifth moving to a perfect fifth. Rising, it is allowed only between upper voices passing from I to I<sup>6</sup> (I–V<sup>4</sup><sub style="margin-left:-.55em">3</sub>–I<sup>6</sup>, I–vii°<sup>6</sup>–I<sup>6</sup>); falling, it is allowed between upper voices; with the bass, never. A perfect fifth may always move to a diminished one. The diminished fifth's natural resolution is inward, to a third.</li>
        <li><b>Overlapping voices.</b> A voice moves past where its neighbour just was: the lower voice above the upper voice's previous note, or the upper below the lower's.</li>
        <li><b>Crossed voices</b>, within one chord: a lower voice above a higher one.</li>
        <li><b>Spacing</b>: more than an octave between adjacent upper voices.</li>
        <li><b>Melodic leaps</b> that are augmented (an augmented second), a tritone, or larger than a fifth in an upper voice: 0 points.</li>
      </ul>
      ${satb(EB1, { mark: pairMark(EB1, EB1.errors[0]), label: `${EB1.nums.join(' to ')}：隠伏8度。ソプラノが低音とのオクターブへ跳躍して上行している` })}
      <p>Above, soprano and bass rise together into an octave, ${EB1.chords.map(c => `${T.show(c[0], false)}/${T.show(c[3], false)}`).join(' to ')}, the soprano by leap: hidden octaves. Below, the alto leaps up to ${T.show(EB2.chords[1][1])}, above the note the soprano just sang (${T.show(EB2.chords[0][0])}): overlapping voices.</p>
      ${satb(EB2, { mark: pairMark(EB2, EB2.errors[0]), label: `${EB2.nums.join(' to ')}：アルトがソプラノを越えて重なっている` })}
      <p>The figure runs five examples, each with exactly one error: ${M.ERRORS_B.map(e => e.name).join(', ')}.</p>`,
    cam: { target: [ST.errorsB, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'errB', look: {}, scene: 'errorsB',
    fig: "隠伏5度、重なり、交差",
  },
  {
    kicker: '4.3', title: "和声進行と機能", sub: "トニック、プレドミナント、ドミナント。和声のリズム",
    body: `
      <p class="lede">音楽が<b>調性的</b>であるとは、その音高が中心の音高であるトニックのまわりに整えられ、ほかのすべての音高がそれと決まった階層で関係していることです。これは1650年ごろから1900年ごろまでの西洋音楽の体系で、<b>共通習慣期</b>と呼ばれ、それ以降の多くのポピュラー、フォーク、ジャズにも見られます。</p>
      <p><b>和声進行</b>は、一つの箇所の下にある和音の連なりで、ローマ数字（転回形はアラビア数字）で書きます。調性音楽では、各和音に進行のなかでの役割である<b>機能</b>があります。</p>
      ${tbl(['function', "和音（長調）", 'role'], [["トニック（T）", M.FN_TILES.T.map(rn).join(', '), "安定、家"], ["プレドミナント（PD）", M.FN_TILES.PD.map(rn).join(', '), "ドミナントへ導く"], ["ドミナント（D）", M.FN_TILES.D.map(rn).join(', '), "トニックへ解決する緊張"]])}
      <p>調を確立するいちばん基本的な進行は、<b>トニック–ドミナント–トニック</b>です。プレドミナントを加えると、フレーズのモデル T–PD–D–T になります。図のコマは${M.FN_PATH.map(rn).join('–')}を跳んで進みます。</p>
      <p>共通習慣期の進行は、これらの規範に従います。V から IV へのように規範に逆らう動き（一部のポピュラー音楽ではよくある）は<b>逆行</b>と呼ばれ、避けられます。</p>
      <p><b>和声のリズム</b>は、和音が変わる速さのことです。下の例では、和音は1小節に1回変わり、3小節目では2回変わります。和声のリズムは、よくあるように、終止に向かって速くなります。</p>
      ${satb(M.HR, { time: '4/4', label: `C 長調の${M.HR.nums.join(', ')}：1小節に和音一つ、そのあと二つ` })}`,
    cam: { target: [ST.function, 0.4, 0], az: -3, el: 8, dist: 56 }, lit: 'fnpath', look: {}, scene: 'function',
    fig: "トニック、プレドミナント、ドミナント",
  },
  {
    kicker: '4.3', title: "正格終止", sub: "V から I：完全と不完全",
    body: `
      <p class="lede"><b>終止</b>は、フレーズを終わらせる休止点で、いくつかの標準的な和音の型でつくられます。終止は<b>終止感のある</b>もの（完全正格、変格）と、<b>終止感のない</b>もの（半終止、不完全正格、偽終止）に分かれます。</p>
      <ul>
        <li><b>完全正格終止</b>（PAC）：V（または V7）から I へ、どちらも根音位置で、終わりのソプラノに${deg(1)}。いちばん強い終わり方で、曲の最後の終止はこれでなければなりません。</li>
        <li><b>不完全正格終止</b>（IAC）：同じく V から I ですが、和音の一つが転回形か、ソプラノが${deg(3)}または${deg(5)}で終わります。</li>
      </ul>
      ${satb(PAC, { mark: (v, i) => i === 1 && v === 0 ? '~' : '', label: `${PAC.keyName}の完全正格終止` })}
      ${satb(IAC, { mark: (v, i) => i === 1 && v === 0 ? '~' : '', label: `${IAC.keyName}の不完全正格終止。ソプラノは音階の第${IAC.sopDeg}音で終わる` })}
      <p>二つ目は上が${deg(IAC.sopDeg)}で終わり、図の三つ目の${prog(IAC6)}は、ドミナントを第1転回形に置いています。どちらも不完全です。どれほど終止感が弱く聞こえるかを聞いてみましょう。</p>
      <p>短調の曲は、長調のトニックで終わることがあります。上げた第3音（${PIC.keyName}の${T.show(PIC.chords[1][1], false)}）が最後の和音を持ち上げる<b>ピカルディの3度</b>です。</p>
      ${satb(PIC, { mark: (v, i) => i === 1 && v === 1 ? '!' : '', label: `${PIC.keyName}のピカルディの3度：V から長調の I へ` })}`,
    cam: { target: [ST.cadA, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'cadA', look: {}, scene: 'cadA',
    fig: "V から I",
  },
  {
    kicker: '4.3', title: "半終止、変格終止、偽終止", sub: "V で終わる、IV から I、V から vi",
    body: `
      <p class="lede">ほかの終止は、トニックの手前で止まるか、別の道でトニックに着きます。</p>
      <ul>
        <li><b>半終止</b>（HC）：フレーズが V で終わり、どの和音（${rn('I')}、${rn('IV')}、${rn('ii6')}…）からでも到達します。問いかけのように響きます。</li>
        <li><b>フリギア半終止</b>：短調の${rn('iv6')}–${rn('V')}。低音が半音下がり（${deg(6)}から${deg(5)}）、ソプラノは上行します。</li>
        <li><b>変格終止</b>（PC）：${rn('IV')}–${rn('I')}（短調では${rn('iv')}–${rn('i')}）。完全正格終止のあとに付け加えられることが多く、賛美歌の「アーメン」の終わりです。終止感があります。</li>
        <li><b>偽終止</b>（DC）：${rn('V')}が${rn('I')}の代わりに${rn('vi')}（短調では${rn('VI')}）へ進みます。導音は依然としてトニックへ上行し、そのトニックは${rn('vi')}の第3音になるので、その第3音が重複されます。ほかの上声部は下行します。</li>
      </ul>
      ${satb(HC, { mark: (v, i) => i === 1 ? '!' : '', label: `${HC.keyName}の半終止` })}
      ${satb(PHC, { mark: (v, i) => v === 3 ? '~' : '', label: `${PHC.keyName}のフリギア半終止` })}
      ${satb(PC, { label: `${PC.keyName}の変格終止` })}
      ${satb(DC, { mark: (v, i) => i === 1 && v === 1 ? '~' : '', label: `${DC.keyName}の偽終止` })}
      <p>六つの中で、終止感があるのは完全正格終止と変格終止だけです。終止はフレーズの終わりを示し、フレーズの終わり方が曲の形式を決めます。</p>`,
    cam: { target: [ST.cadB, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'cadB', look: {}, scene: 'cadB',
    fig: "半、変格、偽",
  },
  {
    kicker: '4.4', title: "四声の7の和音", sub: "V7：綴り、重複、省かれる第5音",
    body: `
      <p class="lede">7の和音は四つの音をもつので、四声ならどれも重複する必要はありません。例外は第5音を省くときです。</p>
      <ul>
        <li>根音位置の属七の和音の<b>第5音</b>は、声部進行に役立つなら省いてもかまいません。そのときは根音を重複します。第3音と7度は決して省きません。</li>
        <li>転回形の7の和音は、いつも完全な形です（4.5）。</li>
        <li>傾向音（導音と和音の7度）は決して重複しません。</li>
      </ul>
      <p>根音位置の V7 から I には、避けられないトレードオフがあります。7度が${deg(3)}へ下行し、導音が${deg(1)}へ上行するとき、<b>完全な</b> V7 は<b>不完全な</b> I（根音が3つと第3音）へ進み、<b>不完全な</b> V7（根音を重複、第5音なし）は完全な I へ進みます。</p>
      ${satb(S0, { mark: tendMark(S0), label: `${S0.keyName}の${S0.nums.join(', ')}：不完全な V7 から完全な I へ` })}
      ${satb(S1, { mark: tendMark(S1), label: `${S1.keyName}の${S1.nums.join(', ')}：完全な V7 から不完全な I へ` })}
      <p>これらの楽譜と図では、7度とその解決が赤、導音とその解決が青です。${S0.tend.map(t => `${t.kind}の${T.show(t.from, false)}は${T.show(t.to, false)}へ進む`).join('; ')}。</p>`,
    cam: { target: [ST.seventh, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'v7', look: {}, scene: 'seventh',
    fig: "V7 から I",
  },
  {
    kicker: '4.4', title: "7度への到達と解決", sub: "共通音または順次進行で入り、順次下行で出る",
    body: `
      <p class="lede">和音の7度は不協和音で、様式はその両側を慎重に扱います。声部がそこへどう到達するか、そしてそのあとどこへ行くかです。</p>
      <ul>
        <li>7度へは、共通音（前の和音から音が保持される、準備された7度）または順次進行で<b>到達</b>します。どちらも無理なら、上行の跳躍は可能で、まれに3度の下行跳躍もあります。4度以上の下行跳躍で7度に入ると減点です。</li>
        <li>7度は順次下行で<b>解決</b>します。解決されない7度や、ほかの方法で解決される7度は、0点の接続です。</li>
        <li>例外が二つあります。${rn('I')}–${rn('V43')}–${rn('I6')}では、7度が低音との平行10度で順次上行してもかまいません。また7度は、下がる前に次の和音へ保持されてもかまいません（${rn('ii7')}からカデンツの 6–4 へのように）。</li>
      </ul>
      ${satb(S2, { mark: tendMark(S2), label: `${S2.keyName}の${S2.nums.join(', ')}：7度は共通音として準備される` })}
      <p>上の例では、${rn('V7')}の7度の${T.show(S2.sevenths[0].from, false)}が、すでに${rn('IV')}（${M.VOICE_NAMES['SATB'[S2.sevenths[0].v]]}）で鳴っていて、${T.show(S2.sevenths[0].to, false)}へ下がります。</p>
      <p>外声部の導音は、トニックへ上行しなければなりません。内声部では、トニックの和音を完全にするために${deg(5)}へ下がってもかまいません。</p>
      ${satb(M.V43_UP, { mark: tendMark(M.V43_UP), label: `${M.V43_UP.keyName}の${M.V43_UP.nums.join(', ')}：7度がソプラノで上行する` })}
      <p>例外：低音の${M.V43_UP.chords.map(c => T.show(c[3], false)).join('–')}の上のソプラノの${M.V43_UP.chords.map(c => T.show(c[0], false)).join('–')}で、7度が二つのトニックの和音のあいだで上行します。</p>`,
    cam: { target: [ST.seventh + 0.4, 3.4, 0], az: 4, el: 10, dist: 44 }, lit: 'v7', look: {}, scene: 'seventh',
    fig: "7度は下行する",
  },
  {
    kicker: '4.5', title: "転回した属七の和音", sub: "V65、V43、V42：順次進行する低音",
    body: `
      <p class="lede">転回形の7の和音を使うと、低音が和音から和音へ順次進行できるので、長い進行によく現れます。それらへの、またそこからの声部進行はなめらかで、跳躍はほとんどありません。</p>
      ${tbl(['figure', 'bass', "ふつうの解決"], [[rn('V65'), `第3音、${deg(7)}（導音）`, `${deg(1)}へ上行：${rn('I')}`], [rn('V43'), `第5音、${deg(2)}`, `${deg(1)}または${deg(3)}へ：${rn('I')}または${rn('I6')}`], [rn('V42'), `7度、${deg(4)}`, `${deg(3)}へ下行：${rn('I6')}`]])}
      <p>転回形の7の和音は、四つの音すべてを含む完全な形で綴ります。傾向音はそれぞれ一度だけ現れ、決して重複せず、傾向どおりに解決します。7度は順次下行、導音は上行です。</p>
      ${satb(I65, { mark: tendMark(I65), label: `${I65.keyName}の${I65.nums.join(', ')}` })}
      ${satb(I43, { mark: tendMark(I43), label: `${I43.keyName}の${I43.nums.join(', ')}` })}
      ${satb(I42, { mark: tendMark(I42), label: `${I42.keyName}の${I42.nums.join(', ')}` })}
      <p>${rn('V42')}では7度が低音にあるので、低音が下がらなければなりません。${T.show(I42.chords[1][3], false)}から${T.show(I42.chords[2][3], false)}へ、そのため${rn('V42')}が${rn('I6')}へ進みます。${rn('V65')}では導音が外声部である低音にあるので、低音がトニックへ上がらなければなりません。</p>`,
    cam: { target: [ST.invA, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'inv', look: {}, scene: 'invA',
    fig: "V7 の三つの転回形",
  },
  {
    kicker: '4.5', title: "導音上の7の和音", sub: "vii°7 と viiø7",
    body: `
      <p class="lede">導音の上に作る7の和音には、<b>減七</b>（${rn('viio7')}）と<b>半減七</b>（${rn('viiø7')}）の二つの形があります。短調では上げた導音によって減七に、長調では半減七になります（長調の減七は、短調から${tex.inline('\\flat\\hat{6}')}を借りたものです）。</p>
      ${tbl(['key', 'chord', 'notes', 'quality'], [[LT7.keyName, rn('viio7'), T.roman(LT7.key, 'viio7').names.map(n => T.show(n + '4', false)).join(' '), T.QUALITY_NAMES[T.roman(LT7.key, 'viio7').quality]], [LTH.keyName, rn('viiø7'), T.roman(LTH.key, 'viiø7').names.map(n => T.show(n + '4', false)).join(' '), T.QUALITY_NAMES[T.roman(LTH.key, 'viiø7').quality]]])}
      <p>これには二つの機能があります。</p>
      <ul>
        <li><b>ドミナント</b>：V または V7 の代わりに立ちます。根音のない V7 です。${LT7.keyName}では、${T.roman(LT7.key, 'viio7').names.map(n => T.show(n + '4', false)).join(' ')}は V7（${T.roman(LT7.key, 'V7').names.map(n => T.show(n + '4', false)).join(' ')}）と三つの音を共有します。</li>
        <li><b>トニックの延長</b>：二つのトニックの和音のあいだで、順次進行の声部進行により、${rn('i')}–${rn('viio43')}–${rn('i6')}のように使います。</li>
      </ul>
      ${satb(LT7, { mark: tendMark(LT7), label: `${LT7.keyName}の${LT7.nums.join(', ')}` })}
      ${satb(LT43, { mark: tendMark(LT43), label: `${LT43.keyName}の${LT43.nums.join(', ')}` })}
      <p>ドミナントと同じように解決します。根音（導音）はトニックへ上行し、7度は順次下行し、減5度は内側へ狭まって3度になります。すべての転回形は完全な形で綴り、傾向音は重複しません。</p>
      <p>${rn('viiø7')}–${rn('I')}では、${deg(2)}と${deg(6)}に注意してください。${deg(6)}が${deg(2)}の5度上にあって、どちらも${deg(5)}と${deg(1)}へ下がると、平行5度になります。代わりに${deg(2)}を${deg(3)}へ上げましょう。</p>
      ${satb(LTH, { mark: tendMark(LTH), label: `${LTH.keyName}の${LTH.nums.join(', ')}` })}`,
    cam: { target: [ST.invB, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'ltsev', look: {}, scene: 'invB',
    fig: "導音上の7の和音",
  },
];

const names = e => e.chords.map(c => c.map(n => T.show(n, false)).join(' ')).join(' → ');
export const PLATES = {
  chorale: { text: `${P.keyName}の${prog(P)}を通る四声。各声部は次の和音のいちばん近い音へ動き、ソプラノは${P.chords.map(c => T.show(c[0], false)).join('–')}上行してトニックに着きます。`, facts: () => [['progression', P.nums.join(' – ')], ['functions', P.fns.join(' – ')], ['cadence', P.cad.name], ['errors', `${P.errors.length}`]] },
  motion: { text: "二つの声部が一つの和音から次へ動く：平行（同じ方向、同じ音程）、同方向（同じ方向）、斜行（一方が保持）、反行（反対方向）。", facts: s => { const m = M.pick(s, 'motion', M.MOTIONS).ex; return [['motion', m.name], ['soprano', m.s.map(n => T.show(n)).join(' → ')], ['bass', m.b.map(n => T.show(n)).join(' → ')], ['intervals', m.ivs.map(i => i.long).join(' → ')]]; } },
  cpsop: { text: "ソプラノ：主に順次進行で、3度や4度の跳躍が少しあり、2̂–1̂ で終わる。", facts: () => [['notes', CP.s.map(n => T.show(n)).join(' ')], ["低音の上の音程", CP.ivs.map(i => i.gen).join(' ')]] },
  cpbass: { text: "低音線：ソプラノより跳躍が多く（ここでは4度）、各音は暗示される和音の根音か低音である。", facts: () => [['notes', CP.b.map(n => T.show(n)).join(' ')], ['implies', CP.nums.join(' ')], ['cadence', CP.cad.name]] },
  voicing: { text: "同じトニックの和音の、閉じた配置（上声部ができるだけ近い）と開いた配置。", facts: () => M.SPACING.map(e => [e.name, e.chords[0].map(n => T.show(n)).join(' ')]) },
  ranges: { text: "各声部は自分の音域にとどまり、上声部は隣の声部と1オクターブ以内にある。", facts: () => 'SATB'.split('').map(v => [M.VOICE_NAMES[v], M.RANGES[v].map(n => T.show(n)).join('–')]) },
  dchord: { text: "五線上の和音。重複された構成音は赤、傾向音は青。", facts: s => { const e = M.pick(s, 'doubling', M.DOUBLING).ex; return [['chord', `C 内の${e.nums[0]}`], ["S A T B", e.chords[0].map(n => T.show(n)).join(' ')]]; } },
  members: { text: "各声部が、自分の歌う構成音の箱に落ちる。一つの箱に二つ入れば重複、傾向音（青）は決して重複しない。", facts: s => { const e = M.pick(s, 'doubling', M.DOUBLING).ex; return [['rule', e.name], ...M.MEMBERS.map((m, i) => [m, `${e.count[i]}`]).filter(r => r[1] !== '0')]; } },
  errA: { text: "すべての声部の組を、両方の和音で比べる。声部が動いたあとで、同じ完全5度や完全8度が、同じ方向でも反対方向でも二度続けば誤りである。", facts: s => { const e = M.pick(s, 'errorsA', M.ERRORS_A).ex; return [['example', e.name], ['chords', names(e)], ['found', e.errors.map(M.errText).join('; ') || 'none']]; } },
  errB: { text: "その他の確認：外声部の隠伏5度と隠伏8度、重なり、交差、間隔。", facts: s => { const e = M.pick(s, 'errorsB', M.ERRORS_B).ex; return [['example', e.name], ['chords', names(e)], ['found', e.errors.map(M.errText).join('; ')]]; } },
  fnT: { text: "トニック機能：I と、その音を共有する和音（vi、iii）。安定。", facts: () => [['chords', M.FN_TILES.T.join(', ')]] },
  fnPD: { text: "プレドミナント機能：IV と ii、ドミナントへ導く。", facts: () => [['chords', M.FN_TILES.PD.join(', ')]] },
  fnD: { text: "ドミナント機能：V、V7、vii°。どれも導音をもち、導音がトニックへ引かれる。", facts: () => [['chords', M.FN_TILES.D.join(', ')]] },
  fnpath: { text: "機能を通るフレーズ：トニック、プレドミナント、ドミナント、トニック。D から PD へ戻る（V から IV）のは逆行である。", facts: s => { const f = M.fnAt(s), n = M.FN_PATH[f.k]; return [['chord', n], ['function', M.FN_NAMES[M.fnOf(n)]], ['path', M.FN_PATH.map(M.fnOf).join(' ')]]; } },
  cadA: { text: "正格終止：V から I。両方が根音位置でソプラノが 1̂ で終われば完全、そうでなければ不完全。", facts: s => { const e = M.pick(s, 'cadA', M.CAD_A).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['cadence', e.name], ["ソプラノの終わりの音", `${e.sopDeg}̂`]]; } },
  cadB: { text: "半終止（V で終わる）、フリギア半終止（短調の iv6–V）、変格終止（IV–I）、偽終止（V–vi）。", facts: s => { const e = M.pick(s, 'cadB', M.CAD_B).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['cadence', e.name], ['conclusive', e.cad.conclusive ? 'yes' : 'no']]; } },
  v7: { text: "属七の和音の解決：7度は順次下行、導音はトニックへ上行する。", facts: s => { const e = M.pick(s, 'seventh', M.SEVENTH).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
  inv: { text: "V65、V43、V42：完全な形で、どれも低音が順次進行する。", facts: s => { const e = M.pick(s, 'invA', M.INV_A).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['bass', e.chords.map(c => T.show(c[3])).join(' → ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
  ltsev: { text: "導音上の7の和音：ドミナントの代わり（またはトニックの延長）。根音は上行、7度は下行。", facts: s => { const e = M.pick(s, 'invB', M.INV_B).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
};

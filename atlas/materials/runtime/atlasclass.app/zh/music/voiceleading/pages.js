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
  return score({ staves, key: e.key, time, under, over, play: true, bpm, label: label ?? `${e.keyName}中的${prog(e).replace(/<[^>]+>/g, '')}，${n === 4 ? "四个声部" : "高音与低音"}` });
}
const pairMark = (e, err) => { const vs = err.voices.split('').map(v => 'SATB'.indexOf(v)); return (v, i) => vs.includes(v) ? '!' : ''; };
const tendMark = e => (v, i) => { const t = e.tend.find(x => x.v === v && (x.at === i || x.at + 1 === i)); return t ? (t.kind === 'seventh' ? '!' : '~') : ''; };
const P = M.PHRASE, CP = M.CP, [EA0, , , , EA4] = M.ERRORS_A, [, EB1, EB2] = M.ERRORS_B;
const [PAC, IAC, IAC6, PIC] = M.CAD_A, [HC, PHC, PC, DC] = M.CAD_B, [S0, S1, S2] = M.SEVENTH, [I65, I43, I42] = M.INV_A, [LT7, LT43, LTH] = M.INV_B;
const cpE = { key: M.CP_KEY, keyName: T.keyName(M.CP_KEY), chords: CP.chords, nums: CP.nums };
const motE = { key: 'C', keyName: "C 大调", chords: M.MOTIONS.flatMap(m => m.chords), nums: M.MOTIONS.flatMap(m => [m.name, '']), bars: [1, 3, 5] };
const ivText = e => e.ivs ? e.ivs.map(i => `${i.gen}`) : null;

export const PAGES = [
  {
    kicker: "第 4 章", title: "和弦功能、终止式与乐句", sub: "对位与四声部声部进行",
    body: `
      <p class="lede">众赞歌中的一个和弦是同时发声的四条旋律：高音、中音、次中音和低音。<b>声部进行</b>（voice leading）就是这几条旋律在和声变化时，各自如何进行到下一个音。</p>
      <p>图中播放的是${P.keyName}中的一个乐句：${prog(P)}。每个声部滑向它的下一个音高，并留下它的音；连杆把每个声部的音连成一条线，高音声部的线，即旋律，是蓝色的。</p>
      ${satb(P, { label: `${P.keyName}中的四声部乐句：${P.nums.join(', ')}` })}
      <p>这些和弦各有职责。${rn('I')}是<b>主和弦</b>，是家；${rn('IV')}是<b>下属功能和弦</b>，把音乐引开；${rn('V')}是<b>属和弦</b>，把音乐拉回主和弦。乐句以原位的 V–I 结束，高音声部是${deg(1)}：这是<b>完满正格终止</b>，是最强的结束方式。</p>
      <p>本章遵循 18 世纪声部写作的惯例（巴赫众赞歌的风格）：先是两个声部，高音对低音；然后是四个声部，以及关于间距、重复和进行的规则；再是和声功能和结束乐句的终止式；最后是七和弦，其倾向音必须解决。</p>
      <p>考试中直接考查这些技能：根据数字低音和罗马数字写出四个声部，为旋律添加低音线，记下你听到的和弦进行的高音与低音，以及找出声部进行的错误。每个错误都有公布的扣分，本章用红色标出每一个。</p>`,
    cam: { target: [ST.phrase, 2.6, 0], az: -4, el: 8, dist: 58 }, lit: 'chorale', look: {}, scene: 'phrase',
    fig: "四个声部，一个乐句",
  },
  {
    kicker: '4.1', title: "声部进行与运动", sub: "平行、同向、斜向、反向",
    body: `
      <p class="lede">声部进行描述每个声部如何从一个和弦进行到下一个和弦。它应当正确地拼写、排列并重复每个和弦，让每条线流畅，让各声部保持独立，并按风格的期望解决倾向音（和弦七音级进下行）。</p>
      <p>在任意两个声部之间，从一个和弦到下一个和弦的这一步，属于四种进行之一：</p>
      <ul>
        <li><b>平行进行</b>：两个声部按相同的旋律音程向同一方向进行。</li>
        <li><b>同向进行</b>：两个声部向同一方向进行，但音程不同。</li>
        <li><b>斜向进行</b>：一个声部保持它的音，另一个声部进行。</li>
        <li><b>反向进行</b>：两个声部向相反方向进行。</li>
      </ul>
      ${satb(motE, { label: "从 C 大调出发的高音与低音：平行、同向、斜向和反向进行" })}
      <p>图中每一种都从同一个 C 大调的声音开始（${sh(M.MOTIONS[0].b[0])}之上的${sh(M.MOTIONS[0].s[0])}，十度），并让两个声部进行；箭头显示各自去了哪个方向。</p>
      <p>反向进行和斜向进行使声部听起来最独立。三度、六度和十度的平行进行没问题，但外声部之间的进行应当有变化：平行三度或平行六度连续不要超过三个。平行的<i>完全</i>音程，即五度和八度，是错误（4.2）：两个声部会融合为一个。</p>`,
    cam: { target: [ST.motion + 0.4, 2.8, 0], az: -4, el: 8, dist: 40 }, lit: 'motion', look: {}, scene: 'motion',
    fig: "四种进行",
  },
  {
    kicker: '4.1', title: "高音-低音对位", sub: "先要有一对好的外声部",
    body: `
      <p class="lede">高音和低音是听众听得最清楚的声部：上面是旋律，下面是和声的基础。声部写作从一对强有力的外声部开始。</p>
      ${satb(cpE, { d: 'q', over: CP.ivs.map(i => `${i.gen}`), label: `${T.keyName(M.CP_KEY)}中的高音与低音，每一拍都标出低音之上的音程`, bpm: 72 })}
      <p>谱表上方是两个声部在每一拍上的音程，复合音程化为单纯音程（十度算作 3 度）。惯例如下：</p>
      <ul>
        <li><b>旋律。</b>上方声部多数级进。它们的旋律音程是大二度、小二度、大三度、小三度、纯四度和纯五度：没有增音程或减音程，没有比五度更大的音程。</li>
        <li><b>和声。</b>音对音，外声部构成协和音程：三度、六度和十度，间或用纯五度和八度来增添变化。低音之上的四度只在四六模式中可用（终止、辅助或经过）。</li>
        <li><b>独立性。</b>变化进行方式，多用反向进行。同样两个声部之间，一个纯五度或八度不得进行到同样的另一个，无论是平行还是反向进行。</li>
        <li>高音或低音中的<b>导音</b>绝不重复，并级进上行解决到主音。</li>
        <li><b>半音阶音</b>在上下文中是可以的，但要避免<b>对斜</b>：一个声部中的未变化音（F）紧接在另一个声部中它的变化形式（F♯）之前。</li>
      </ul>
      <p>这一对声部的音程是${CP.ivs.map(i => i.gen).join(', ')}，进行方式是${[...new Set(CP.motions)].join(', ')}。它以${deg(5)}–${deg(1)}之上的${deg(2)}–${deg(1)}结束：这是${CP.cad.name}终止。</p>`,
    cam: { target: [ST.cp + 1.5, 2.6, 0], az: -3, el: 6, dist: 84 }, lit: 'cpsop', look: {}, scene: 'cp',
    fig: "两个声部，一个音程接一个音程",
  },
  {
    kicker: '4.1', title: "低音线、暗示的和声与乐句", sub: "低音线对和弦说明了什么；乐句在哪里结束",
    body: `
      <p class="lede">低音线，尤其是在旋律之下的低音线，暗示完整的和弦。罗马数字给它们命名，阿拉伯数字表示转位；只有每个音都能被它所命名的和弦解释，分析才是正确的。</p>
      ${satb(cpE, { d: 'q', label: `同一对高音与低音，以及它们暗示的和声`, bpm: 72 })}
      <p>在上面这一对声部之下，${CP.b.map((n, i) => `${T.show(n, false)} (${rn(CP.nums[i])})`).join(', ')}：每一拍上的高音声部的音都属于低音所暗示的和弦。为了保持暗示的和弦进行有力：</p>
      <ul>
        <li>主、上主、下属和属三和弦（${rn('I')}、${rn('ii')}、${rn('IV')}、${rn('V')}）已足以构成一个可接受的和弦进行。</li>
        <li>只有在从强拍到弱拍时，才以相同的位置重复一个和弦（乐句可以从弱拍上的重复开始）。</li>
        <li>低音的跳进比上方声部多。允许的跳进：三度、纯四度、纯五度、六度和八度，以及下行减五度（如果它得到解决）。八度跳进之后要改变方向；同向的两个跳进必须勾勒出一个三和弦。要平衡级进与跳进、上行与下行。</li>
        <li>重复的低音从强拍开始（除非在乐句开头，或用于挂留）。</li>
        <li>节奏：在众赞歌中，低音多数以四分音符进行，间有二分音符和八分音符。4/4 拍的低音全是二分音符是不典型的。</li>
      </ul>
      <p>音乐由<b>乐句</b>组成，乐句是完整的音乐思想，以<b>终止式</b>结束，终止式是给音乐断句的休止点。四小节和八小节的乐句是常态。低音线在每个乐句的结尾暗示一个终止式，最后一个必须是完满正格终止（4.3）。</p>
      <p>做和声听写时，高音声部要写在准确的八度；低音写错一个八度是可以接受的。你写的每个音都必须在你的罗马数字中得到解释。</p>
      ${listen(CP.b.map(n => n + 'q').join(' '), { bpm: 72, text: "单独播放低音线" })}`,
    cam: { target: [ST.cp + 1.5, 1.6, 0], az: 3, el: 10, dist: 80 }, lit: 'cpbass', look: {}, scene: 'cp',
    fig: "低音暗示和弦",
  },
  {
    kicker: '4.2', title: "四个声部：SATB", sub: "音域、间距、密集排列与开放排列",
    body: `
      <p class="lede">各条线按它们所处的位置命名：从高到低是<b>高音、中音、次中音和低音</b>（SATB）。众赞歌配和声和数字低音练习就写成这种四声部织体。</p>
      <p>在大谱表上，高音和中音共用高音谱表（高音符干朝上，中音朝下），次中音和低音共用低音谱表（次中音朝上，低音朝下）。每个声部都保持在自己的音域内：</p>
      ${tbl(['voice', 'range'], 'SATB'.split('').map(v => [M.VOICE_NAMES[v], M.RANGES[v].map(sh).join('–')]))}
      <p>在这些音域之内，作曲家可以自由分配和弦音，这使同一个和弦有许多种<b>排列法</b>。有两条规则支配它们：</p>
      <ul>
        <li><b>间距。</b>相邻的上方声部（高音-中音、中音-次中音）相距不超过一个八度。次中音与低音可以相距更远。</li>
        <li><b>次序。</b>保持高音在中音之上，中音在次中音之上，次中音在低音之上：不要有<b>声部交错</b>。</li>
      </ul>
      <p>在<b>密集排列</b>中，三个上方声部尽可能靠近，和弦音所允许的范围内，相邻声部之间放不进任何和弦音。其他任何间距都是<b>开放排列</b>。图中用两种方式展示 C 调中的${rn('I')}，相邻上方声部之间的间隔用蓝色表示。</p>
      ${satb({ key: 'C', keyName: "C 大调", chords: M.SPACING.map(e => e.chords[0]), nums: ['I', 'I'] }, { under: M.SPACING.map(e => e.name), label: "C 大调的密集排列，然后是开放排列" })}`,
    cam: { target: [ST.ranges + 0.6, 2.8, 0], az: -4, el: 8, dist: 56 }, lit: 'ranges', look: {}, scene: 'ranges',
    fig: "四个音域，两种间距",
  },
  {
    kicker: '4.2', title: "拼写与重复", sub: "四个声部，三个和弦音",
    body: `
      <p class="lede">三和弦有三个音，而众赞歌有四个声部，所以要有一个和弦成员被<b>重复</b>。重复哪一个是惯例问题，而导音和和弦七音永远不能被重复。</p>
      <p>首先正确拼写每个和弦，加上它需要的任何临时记号：在小调中，${rn('V')}和${rn('viio')}需要升高的导音，而调号并没有给出。然后重复：</p>
      <ul>
        <li>在三和弦中，只要声部进行允许，就重复<b>根音</b>。当这样做进行得更好时，可以重复三音或五音。</li>
        <li>总是重复<b>非倾向音</b>：绝不重复导音，绝不重复和弦七音。</li>
        <li>在<b>四六和弦</b>中，重复低音。</li>
        <li>如果原位七和弦省略了五音，就重复根音。</li>
        <li>在完整的原位 V7 之后，主和弦可以有三个根音和一个三音，没有五音。</li>
      </ul>
      <p>原位三和弦可以省略五音（绝不能省略三音）。每个转位和弦都拼写完整。</p>
      ${satb({ key: 'C', keyName: "C 大调", chords: M.DOUBLING.map(e => e.chords[0]), nums: M.DOUBLING.map(e => e.nums[0]) }, { d: 'w', mark: (v, i) => M.tendency(M.DOUBLING[i], M.DOUBLING[i].chords[0][v]) ? '~' : M.DOUBLING[i].count[M.DOUBLING[i].members[v]] > 1 ? '!' : '', bpm: 50, label: "C 大调中的六个和弦，重复的音为红色，倾向音为蓝色" })}
      <p>图中，每个声部落入它所唱的和弦成员的格子里。容纳两个声部的格子（红色）就是被重复的成员；蓝色标记是倾向音，总是单独在自己的格子里。</p>
      ${tbl(['chord', "排列法（S A T B）", 'members'], M.DOUBLING.map(e => [rn(e.nums[0]), e.chords[0].map(sh).join(' '), M.MEMBERS.map((m, i) => e.count[i] ? `${m}${e.count[i] > 1 ? ` ×${e.count[i]}` : ''}` : '').filter(Boolean).join(', ')]))}`,
    cam: { target: [ST.doubling + 0.6, 3.0, 0], az: -4, el: 10, dist: 52 }, lit: 'members', look: {}, scene: 'doubling',
    fig: "声部落入和弦成员",
  },
  {
    kicker: '4.2', title: "平行五度和八度", sub: "完全音程不得在同样两个声部之间重复",
    body: `
      <p class="lede">如果两个声部构成纯五度，它们就必须进行到纯五度以外的某个音程；八度或同度也一样。连续两个完全协和音程会使声部听起来像一个，这条线就丢失了。</p>
      <p>这条规则涵盖三种情况，每一种在考试中都是 0 分的连接：</p>
      <ul>
        <li><b>平行五度和八度</b>：同样的完全音程，一个和弦接着一个和弦，声部向同一方向进行。</li>
        <li><b>反向进行的五度和八度</b>：通过向相反方向进行而达到的同一音程（五度到十二度，八度到十五度）。</li>
        <li><b>逐拍</b>的五度和八度：出现在相继的拍上，即使中间隔着一个和弦。</li>
      </ul>
      ${satb(EA0, { mark: pairMark(EA0, EA0.errors[0]), label: `${EA0.nums.join(' to ')}，次中音与低音之间有平行五度` })}
      <p>在上面，${prog(EA0)}中次中音与低音两次成五度，${EA0.chords.map(c => `${T.show(c[2])} over ${T.show(c[3])}`).join(', then ')}。修正方式（图中最后一个）是把共同音${T.show(EA4.chords[0][0], false)}保持在高音声部，并让中音和次中音级进到新和弦最近的音，这样次中音到达低音上方的三度而不是五度：</p>
      ${satb(EA4, { label: `${EA4.nums.join(' to ')}，没有平行进行` })}
      <p>三个习惯可以防止大多数平行进行：让共同音留在同一个声部；让上方声部级进到最近的和弦音；让它们与低音反向进行。纯五度可以进行到减五度，而两个声部都不动、保持的五度不算平行。</p>
      <p>图中按理论代码检查本书每个排列法的方式检查每个例子：比较两个和弦中每一对声部。${M.ERRORS_A.filter(e => e.errors.length).map(e => `${e.name}: ${e.errors.map(M.errText).join(', ')}`).join('; ')}。</p>`,
    cam: { target: [ST.errorsA, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'errA', look: {}, scene: 'errorsA',
    fig: "平行进行，已标出",
  },
  {
    kicker: '4.2', title: "隐伏五度、交叠、交错与间距", sub: "对每个连接的其他检查",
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
      ${satb(EB1, { mark: pairMark(EB1, EB1.errors[0]), label: `${EB1.nums.join(' to ')}：隐伏八度，高音声部跳进到与低音成八度` })}
      <p>Above, soprano and bass rise together into an octave, ${EB1.chords.map(c => `${T.show(c[0], false)}/${T.show(c[3], false)}`).join(' to ')}, the soprano by leap: hidden octaves. Below, the alto leaps up to ${T.show(EB2.chords[1][1])}, above the note the soprano just sang (${T.show(EB2.chords[0][0])}): overlapping voices.</p>
      ${satb(EB2, { mark: pairMark(EB2, EB2.errors[0]), label: `${EB2.nums.join(' to ')}：中音声部与高音声部交叠` })}
      <p>The figure runs five examples, each with exactly one error: ${M.ERRORS_B.map(e => e.name).join(', ')}.</p>`,
    cam: { target: [ST.errorsB, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'errB', look: {}, scene: 'errorsB',
    fig: "隐伏五度、交叠、交错",
  },
  {
    kicker: '4.3', title: "和声进行与功能", sub: "主功能、下属功能、属功能；和声节奏",
    body: `
      <p class="lede">当音乐的音高围绕一个中心音高即主音来组织，并且其他每个音高都以固定的层级与它相关时，这种音乐就是<b>调性的</b>。这是大约 1650 年至 1900 年西方音乐的体系，即<b>通用实践时期</b>（common practice），也是此后许多流行、民间和爵士音乐的体系。</p>
      <p><b>和声进行</b>是一个乐段之下和弦的序列，用罗马数字书写（用阿拉伯数字表示转位）。在调性音乐中，每个和弦都有一个<b>功能</b>，即它在进行中的作用：</p>
      ${tbl(['function', "和弦（大调）", 'role'], [["主功能（T）", M.FN_TILES.T.map(rn).join(', '), "稳定，家"], ["下属功能（PD）", M.FN_TILES.PD.map(rn).join(', '), "通向属和弦"], ["属功能（D）", M.FN_TILES.D.map(rn).join(', '), "解决到主音的紧张"]])}
      <p>最基本的进行，也就是确立一个调的进行，是<b>主-属-主</b>。加上下属功能和弦，就得到乐句模型 T–PD–D–T。图中的标记依次跳过${M.FN_PATH.map(rn).join('–')}。</p>
      <p>通用实践时期的和弦进行遵循这些规范。违背它们，如 V 到 IV（在一些流行音乐中很常见），称为<b>逆行进行</b>，应当避免。</p>
      <p><b>和声节奏</b>是和弦变化的速率。下面，和弦每小节变化一次，然后在第三小节变化两次：和声节奏向终止式加快，这很常见。</p>
      ${satb(M.HR, { time: '4/4', label: `C 大调中的${M.HR.nums.join(', ')}：每小节一个和弦，然后两个` })}`,
    cam: { target: [ST.function, 0.4, 0], az: -3, el: 8, dist: 56 }, lit: 'fnpath', look: {}, scene: 'function',
    fig: "主功能、下属功能、属功能",
  },
  {
    kicker: '4.3', title: "正格终止", sub: "V 到 I：完满与不完满",
    body: `
      <p class="lede"><b>终止式</b>是结束一个乐句的休止点，由几种标准的和弦公式构成。终止式有<b>结论性的</b>（完满正格、变格）和<b>非结论性的</b>（半终止、不完满正格、阻碍终止）之分。</p>
      <ul>
        <li><b>完满正格终止</b>（PAC）：V（或 V7）到 I，两者都是原位，结尾时高音声部是${deg(1)}。最强的结束；乐曲的最后一个终止式必须是它。</li>
        <li><b>不完满正格终止</b>（IAC）：也是 V 到 I，但有一个和弦转位了，或者高音声部结束在${deg(3)}或${deg(5)}上。</li>
      </ul>
      ${satb(PAC, { mark: (v, i) => i === 1 && v === 0 ? '~' : '', label: `${PAC.keyName}中的完满正格终止` })}
      ${satb(IAC, { mark: (v, i) => i === 1 && v === 0 ? '~' : '', label: `${IAC.keyName}中的不完满正格终止，高音声部结束在音级${IAC.sopDeg}上` })}
      <p>第二个以${deg(IAC.sopDeg)}在上方结束，而图中的第三个${prog(IAC6)}把属和弦放在第一转位：两者都是不完满的。听听它们听起来多么不那么有结束感。</p>
      <p>小调乐曲可以以大三和弦的主和弦结束：<b>皮卡第三度</b>，升高的三度音（${PIC.keyName}中的${T.show(PIC.chords[1][1], false)}）提亮了最后的和弦。</p>
      ${satb(PIC, { mark: (v, i) => i === 1 && v === 1 ? '!' : '', label: `${PIC.keyName}中的皮卡第三度：V 到大三和弦的 I` })}`,
    cam: { target: [ST.cadA, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'cadA', look: {}, scene: 'cadA',
    fig: "V 到 I",
  },
  {
    kicker: '4.3', title: "半终止、变格终止与阻碍终止", sub: "结束在 V 上；IV 到 I；V 到 vi",
    body: `
      <p class="lede">其他终止式要么在主音之前停住，要么以另一种方式到达它。</p>
      <ul>
        <li><b>半终止</b>（HC）：乐句结束在 V 上，可以从任何和弦进入（${rn('I')}、${rn('IV')}、${rn('ii6')}……）。它听起来像一个问句。</li>
        <li><b>弗里吉亚半终止</b>：在小调中，${rn('iv6')}–${rn('V')}。低音下行半音，${deg(6)}到${deg(5)}，而高音声部上行。</li>
        <li><b>变格终止</b>（PC）：${rn('IV')}–${rn('I')}（小调中为${rn('iv')}–${rn('i')}），常加在完满正格终止之后：赞美诗的“阿门”式结尾。它是结论性的。</li>
        <li><b>阻碍终止</b>（DC）：${rn('V')}进行到${rn('vi')}（小调中为${rn('VI')}）而不是${rn('I')}。导音仍然上行到主音，这里主音是${rn('vi')}的三音，所以这个三音被重复；其他上方声部下行。</li>
      </ul>
      ${satb(HC, { mark: (v, i) => i === 1 ? '!' : '', label: `${HC.keyName}中的半终止` })}
      ${satb(PHC, { mark: (v, i) => v === 3 ? '~' : '', label: `${PHC.keyName}中的弗里吉亚半终止` })}
      ${satb(PC, { label: `${PC.keyName}中的变格终止` })}
      ${satb(DC, { mark: (v, i) => i === 1 && v === 1 ? '~' : '', label: `${DC.keyName}中的阻碍终止` })}
      <p>在这六种终止式中，只有完满正格终止和变格终止是结论性的。终止式标记乐句的结尾，而乐句结尾的方式塑造了乐曲的曲式。</p>`,
    cam: { target: [ST.cadB, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'cadB', look: {}, scene: 'cadB',
    fig: "半终止、变格终止、阻碍终止",
  },
  {
    kicker: '4.4', title: "四声部的七和弦", sub: "V7：拼写、重复、省略的五音",
    body: `
      <p class="lede">七和弦有四个音对应四个声部，所以不需要重复任何音，除非省略了五音。</p>
      <ul>
        <li>原位属七和弦的<b>五音</b>在有助于声部进行时可以省略；这时要重复根音。绝不要省略三音或七音。</li>
        <li>转位的七和弦总是完整的（4.5）。</li>
        <li>绝不重复倾向音：导音或和弦七音。</li>
      </ul>
      <p>原位的 V7 到 I 有一个内在的取舍。当七音下行到${deg(3)}、导音上行到${deg(1)}时，<b>完整的</b> V7 通向<b>不完整的</b> I（三个根音和一个三音），而<b>不完整的</b> V7（根音重复，无五音）通向完整的 I。</p>
      ${satb(S0, { mark: tendMark(S0), label: `${S0.keyName}中的${S0.nums.join(', ')}：不完整的 V7 到完整的 I` })}
      ${satb(S1, { mark: tendMark(S1), label: `${S1.keyName}中的${S1.nums.join(', ')}：完整的 V7 到不完整的 I` })}
      <p>在这些乐谱和图中，七音及其解决为红色，导音及其解决为蓝色。${S0.tend.map(t => `${t.kind}${T.show(t.from, false)}进行到${T.show(t.to, false)}`).join('; ')}。</p>`,
    cam: { target: [ST.seventh, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'v7', look: {}, scene: 'seventh',
    fig: "V7 到 I",
  },
  {
    kicker: '4.4', title: "七音的进入与解决", sub: "以共同音或级进进入；级进下行离开",
    body: `
      <p class="lede">和弦七音是不协和音，风格上在它的两侧都小心处理：声部如何到达它，以及它接下来去哪里。</p>
      <ul>
        <li>用共同音（该音从前一个和弦保持而来，即经过准备的七音）或级进来<b>进入</b>它。如果两者都不行，上行跳进也可以，或者偶尔用下行三度跳进。下行四度或更大的跳进进入七音要扣一分。</li>
        <li>让它<b>级进下行</b>解决。未解决的七音，或以其他任何方式解决的七音，是 0 分的连接。</li>
        <li>两个例外：在${rn('I')}–${rn('V43')}–${rn('I6')}中，七音可以级进上行，与低音成平行十度；七音还可以保持进入下一个和弦，然后才下行（如从${rn('ii7')}到终止四六和弦）。</li>
      </ul>
      ${satb(S2, { mark: tendMark(S2), label: `${S2.keyName}中的${S2.nums.join(', ')}：七音作为共同音被准备` })}
      <p>在上面，${rn('V7')}的七音${T.show(S2.sevenths[0].from, false)}已经在${rn('IV')}中发声（在${M.VOICE_NAMES['SATB'[S2.sevenths[0].v]]}中），并下行到${T.show(S2.sevenths[0].to, false)}。</p>
      <p>外声部中的导音必须上行到主音。在内声部中，它可以改为下降到${deg(5)}，使主和弦完整。</p>
      ${satb(M.V43_UP, { mark: tendMark(M.V43_UP), label: `${M.V43_UP.keyName}中的${M.V43_UP.nums.join(', ')}：七音在高音声部上行` })}
      <p>例外：高音声部是${M.V43_UP.chords.map(c => T.show(c[0], false)).join('–')}，低音是${M.V43_UP.chords.map(c => T.show(c[3], false)).join('–')}，七音在两个主和弦之间上行。</p>`,
    cam: { target: [ST.seventh + 0.4, 3.4, 0], az: 4, el: 10, dist: 44 }, lit: 'v7', look: {}, scene: 'seventh',
    fig: "七音下行",
  },
  {
    kicker: '4.5', title: "转位的属七和弦", sub: "V65、V43、V42：低音级进",
    body: `
      <p class="lede">转位的七和弦让低音在和弦之间级进，所以它们出现在较长的和弦进行中。进入和离开它们的声部进行很平滑，几乎没有或完全没有跳进。</p>
      ${tbl(['figure', 'bass', "通常的解决"], [[rn('V65'), `三音，${deg(7)}（导音）`, `上行到${deg(1)}：${rn('I')}`], [rn('V43'), `五音，${deg(2)}`, `到${deg(1)}或${deg(3)}：${rn('I')}或${rn('I6')}`], [rn('V42'), `七音，${deg(4)}`, `下行到${deg(3)}：${rn('I6')}`]])}
      <p>转位的七和弦拼写完整，四个音都有。它们的倾向音各出现一次，绝不重复，并按倾向解决：七音下行一级，导音上行。</p>
      ${satb(I65, { mark: tendMark(I65), label: `${I65.keyName}中的${I65.nums.join(', ')}` })}
      ${satb(I43, { mark: tendMark(I43), label: `${I43.keyName}中的${I43.nums.join(', ')}` })}
      ${satb(I42, { mark: tendMark(I42), label: `${I42.keyName}中的${I42.nums.join(', ')}` })}
      <p>在${rn('V42')}中，七音在低音，所以低音必须下行：${T.show(I42.chords[1][3], false)}到${T.show(I42.chords[2][3], false)}，这就是为什么${rn('V42')}进行到${rn('I6')}。在${rn('V65')}中，导音在低音，这是外声部，所以低音必须上行到主音。</p>`,
    cam: { target: [ST.invA, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'inv', look: {}, scene: 'invA',
    fig: "V7 的三个转位",
  },
  {
    kicker: '4.5', title: "导七和弦", sub: "vii°7 和 viiø7",
    body: `
      <p class="lede">建立在导音上的七和弦有两种形式：<b>减七和弦</b>（${rn('viio7')}）和<b>半减七和弦</b>（${rn('viiø7')}）。在小调中，由于导音升高，它是减七和弦；在大调中它是半减七和弦（大调中的减七和弦是从小调借来的${tex.inline('\\flat\\hat{6}')}）。</p>
      ${tbl(['key', 'chord', 'notes', 'quality'], [[LT7.keyName, rn('viio7'), T.roman(LT7.key, 'viio7').names.map(n => T.show(n + '4', false)).join(' '), T.QUALITY_NAMES[T.roman(LT7.key, 'viio7').quality]], [LTH.keyName, rn('viiø7'), T.roman(LTH.key, 'viiø7').names.map(n => T.show(n + '4', false)).join(' '), T.QUALITY_NAMES[T.roman(LTH.key, 'viiø7').quality]]])}
      <p>它有两种功能：</p>
      <ul>
        <li><b>属功能</b>：它代替 V 或 V7。它是没有根音的 V7：在${LT7.keyName}中，${T.roman(LT7.key, 'viio7').names.map(n => T.show(n + '4', false)).join(' ')}与 V7 共有三个音（${T.roman(LT7.key, 'V7').names.map(n => T.show(n + '4', false)).join(' ')}）。</li>
        <li><b>主功能的延长</b>：在两个主和弦之间，以级进的声部进行，如${rn('i')}–${rn('viio43')}–${rn('i6')}。</li>
      </ul>
      ${satb(LT7, { mark: tendMark(LT7), label: `${LT7.keyName}中的${LT7.nums.join(', ')}` })}
      ${satb(LT43, { mark: tendMark(LT43), label: `${LT43.keyName}中的${LT43.nums.join(', ')}` })}
      <p>像属和弦一样解决它：根音（导音）上行到主音，七音级进下行，它的减五度向内解决为三度。所有转位都拼写完整，倾向音不重复。</p>
      <p>在${rn('viiø7')}–${rn('I')}中，留意${deg(2)}和${deg(6)}：如果${deg(6)}在${deg(2)}上方五度，并且两者都下行，到${deg(5)}和${deg(1)}，就会形成平行五度。应当改为把${deg(2)}上行到${deg(3)}。</p>
      ${satb(LTH, { mark: tendMark(LTH), label: `${LTH.keyName}中的${LTH.nums.join(', ')}` })}`,
    cam: { target: [ST.invB, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'ltsev', look: {}, scene: 'invB',
    fig: "导七和弦",
  },
];

const names = e => e.chords.map(c => c.map(n => T.show(n, false)).join(' ')).join(' → ');
export const PLATES = {
  chorale: { text: `四个声部经过${P.keyName}中的${prog(P)}。每个声部进行到下一个和弦最近的音；高音声部上行${P.chords.map(c => T.show(c[0], false)).join('–')}到主音。`, facts: () => [['progression', P.nums.join(' – ')], ['functions', P.fns.join(' – ')], ['cadence', P.cad.name], ['errors', `${P.errors.length}`]] },
  motion: { text: "两个声部从一个和弦进行到下一个和弦：平行（同方向，同音程）、同向（同方向）、斜向（一个保持）、反向（相反方向）。", facts: s => { const m = M.pick(s, 'motion', M.MOTIONS).ex; return [['motion', m.name], ['soprano', m.s.map(n => T.show(n)).join(' → ')], ['bass', m.b.map(n => T.show(n)).join(' → ')], ['intervals', m.ivs.map(i => i.long).join(' → ')]]; } },
  cpsop: { text: "高音声部：多数级进，偶有三度或四度跳进，以 2̂–1̂ 结束。", facts: () => [['notes', CP.s.map(n => T.show(n)).join(' ')], ["低音之上的音程", CP.ivs.map(i => i.gen).join(' ')]] },
  cpbass: { text: "低音线：跳进比高音声部多（这里是四度），每个音都是所暗示和弦的根音或低音。", facts: () => [['notes', CP.b.map(n => T.show(n)).join(' ')], ['implies', CP.nums.join(' ')], ['cadence', CP.cad.name]] },
  voicing: { text: "同一个主和弦的密集排列（上方声部尽可能靠近）和开放排列。", facts: () => M.SPACING.map(e => [e.name, e.chords[0].map(n => T.show(n)).join(' ')]) },
  ranges: { text: "每个声部保持在自己的音域内；上方声部与相邻声部保持在一个八度之内。", facts: () => 'SATB'.split('').map(v => [M.VOICE_NAMES[v], M.RANGES[v].map(n => T.show(n)).join('–')]) },
  dchord: { text: "谱表上的和弦，其被重复的成员为红色，任何倾向音为蓝色。", facts: s => { const e = M.pick(s, 'doubling', M.DOUBLING).ex; return [['chord', `C 调中的${e.nums[0]}`], ["S A T B", e.chords[0].map(n => T.show(n)).join(' ')]]; } },
  members: { text: "每个声部落入它所唱成员的格子里。一个格子里有两个就是重复；倾向音（蓝色）绝不重复。", facts: s => { const e = M.pick(s, 'doubling', M.DOUBLING).ex; return [['rule', e.name], ...M.MEMBERS.map((m, i) => [m, `${e.count[i]}`]).filter(r => r[1] !== '0')]; } },
  errA: { text: "每一对声部都在两个和弦中比较。同一个纯五度或八度出现两次，而声部已经移动，无论方向相同还是相反，都是错误。", facts: s => { const e = M.pick(s, 'errorsA', M.ERRORS_A).ex; return [['example', e.name], ['chords', names(e)], ['found', e.errors.map(M.errText).join('; ') || 'none']]; } },
  errB: { text: "其他检查：外声部的隐伏五度和八度、交叠、交错、间距。", facts: s => { const e = M.pick(s, 'errorsB', M.ERRORS_B).ex; return [['example', e.name], ['chords', names(e)], ['found', e.errors.map(M.errText).join('; ')]]; } },
  fnT: { text: "主功能：I，以及与它共有音的和弦（vi、iii）。稳定。", facts: () => [['chords', M.FN_TILES.T.join(', ')]] },
  fnPD: { text: "下属功能：IV 和 ii，通向属和弦。", facts: () => [['chords', M.FN_TILES.PD.join(', ')]] },
  fnD: { text: "属功能：V、V7 和 vii°，都含有导音，导音拉向主音。", facts: () => [['chords', M.FN_TILES.D.join(', ')]] },
  fnpath: { text: "一个经过各功能的乐句：主功能、下属功能、属功能、主功能。从 D 退回到 PD（V 到 IV）是逆行进行。", facts: s => { const f = M.fnAt(s), n = M.FN_PATH[f.k]; return [['chord', n], ['function', M.FN_NAMES[M.fnOf(n)]], ['path', M.FN_PATH.map(M.fnOf).join(' ')]]; } },
  cadA: { text: "正格终止：V 到 I。当两者都是原位且高音声部结束在 1̂ 上时是完满的；否则是不完满的。", facts: s => { const e = M.pick(s, 'cadA', M.CAD_A).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['cadence', e.name], ["高音声部结束在", `${e.sopDeg}̂`]]; } },
  cadB: { text: "半终止（结束在 V）、弗里吉亚半终止（小调中的 iv6–V）、变格终止（IV–I）和阻碍终止（V–vi）。", facts: s => { const e = M.pick(s, 'cadB', M.CAD_B).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['cadence', e.name], ['conclusive', e.cad.conclusive ? 'yes' : 'no']]; } },
  v7: { text: "属七和弦的解决：它的七音级进下行，它的导音上行到主音。", facts: s => { const e = M.pick(s, 'seventh', M.SEVENTH).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
  inv: { text: "V65、V43 和 V42：完整，每个的低音都级进。", facts: s => { const e = M.pick(s, 'invA', M.INV_A).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['bass', e.chords.map(c => T.show(c[3])).join(' → ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
  ltsev: { text: "导七和弦：属功能的替代（或主功能的延长）。根音上行，七音下行。", facts: s => { const e = M.pick(s, 'invB', M.INV_B).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
};

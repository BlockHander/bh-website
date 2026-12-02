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
    kicker: "第1章", title: "音乐基础 I", sub: "音高、大调音阶与调、节奏、节拍和表情",
    body: `
      <p class="lede">音乐是在两个维度上组织起来的声音：音高（高低）和时间（何时开始、持续多久）。记谱法把这两者同时写下来。</p>
      <p>图中演奏的是 C 大调音阶。每个音符在谱表上上升一级，同时它的琴键在键盘上被按下：在谱面上位置越高，音高越高；越靠右，时间越晚。</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${q(M.C_SCALE.slice(0, 4).join(' '))} | ${q(M.C_SCALE.slice(4).join(' '))}`, under: M.C_SCALE.map(n => sh(n)), play: true, bpm: 100, label: "C 大调音阶，C4 到 C5，用四分音符" })}
      <p>本章讲的是整门课的基础：读谱表上的音高、半音和全音、大调音阶和调号、音符时值、节拍和拍号、节奏型，以及表示速度、力度和奏法的表情记号。</p>
      <p>AP 考试大约有一半是听力：你听一段音乐，辨认或写下你听到的内容。本书的每个例子都能播放。按下<b>播放</b>，再在图中打开拆解，就能听到它。</p>`,
    cam: { target: [ST.keys + 0.4, 2.4, 0], az: -6, el: 16, dist: 54 }, lit: 'cscale', look: {}, scene: 'keys',
    fig: "沿谱表上行，沿键盘上行",
  },
  {
    kicker: '1.1', title: "音高与谱表", sub: "字母名、谱号、大谱表",
    body: `
      <p class="lede">音高是具有特定频率的音。在谱表上，它的位置（在线上或间里）表示音高，谱号则说明每一条线代表哪个字母。</p>
      <p>音高使用七个字母名，<b>A B C D E F G</b>，然后循环。从一个音到下一个同名音的距离是<b>八度</b>；高的那个频率是低的两倍（A4 是 ${M.A4_HZ} Hz，A5 是 ${2 * M.A4_HZ} Hz）。</p>
      <ul>
        <li><b>高音谱号</b>（G 谱号）：它的卷曲部分绕着第二线，也就是 G4。从下往上，线是：${M.LINES.treble.map(sh).join(' ')}；间是：${M.SPACES.treble.map(sh).join(' ')}。</li>
        <li><b>低音谱号</b>（F 谱号）：它的两个点夹着第四线，也就是 F3。线是：${M.LINES.bass.map(sh).join(' ')}；间是：${M.SPACES.bass.map(sh).join(' ')}。</li>
      </ul>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: q(M.LINES.treble.join(' ')) }] }], under: M.LINES.treble.map(sh), play: true, label: "高音谱表的五条线：E G B D F" })}
      ${score({ staves: [{ clef: 'bass', voices: [{ notes: q(M.LINES.bass.join(' ')) }] }], under: M.LINES.bass.map(sh), play: true, label: "低音谱表的五条线：G B D F A" })}
      <p>谱表之外的音写在短短的<b>加线</b>上。中央 C，即 C4，在高音谱表下方要加一条线，或在低音谱表上方加一条线：它是同一个音高，同一个琴键。两个谱表用大括号连在一起，就是钢琴谱的<b>大谱表</b>。</p>
      <p>图中的一个音符沿高音谱表上行、沿低音谱表下行。它的标签给出它按科学音高记谱法的名称：字母、任何临时记号，以及八度编号，编号在每个 C 处加一（B3 就在 C4 的下面）。</p>`,
    cam: { target: [ST.clefs + 2.6, 0.6, 0], az: -4, el: 10, dist: 60 }, lit: 'walker', look: {}, scene: 'clefs',
    fig: "同一个音高，两种谱号",
  },
  {
    kicker: '1.1', title: "临时记号与 C 谱号", sub: "升号、降号、还原号、等音；中音谱号和次中音谱号",
    body: `
      <p class="lede">临时记号可以升高或降低一个字母的音高：<b>升号</b>（♯）使它升高半音，<b>降号</b>（♭）使它降低半音，<b>还原号</b>（♮）取消其中任何一个。</p>
      <p>临时记号写在符头的<b>左边</b>，在同一条线或同一个间上，不过我们读的时候把它放在字母后面（F♯、B♭）。它在这条线或这个间上一直有效，直到小节线为止。</p>
      ${score({ clef: 'treble', time: '4/4', notes: "F4q F#4q F#4q Fn4q | Bb4q B4q Bb4h", play: true, label: "F，升 F，升 F，还原 F；降 B，还原 B，降 B" })}
      <p><b>等音</b>是同一个音高的两种写法：C♯ 和 D♭，F♯ 和 G♭，E♯ 和 F。哪种写法正确，取决于上下文（调、音阶、和弦）。</p>
      <p><b>C 谱号</b>以中央 C 为中心。<b>中音谱号</b>把 C4 放在中间一线上（中提琴谱）；<b>次中音谱号</b>把它放在第四线上（大提琴高音区、大管和长号的谱）。图中，中音谱表上的蓝色全音符就是中央 C，与高音谱表和低音谱表之间那个加线上的 C 是同一个音高。</p>
      ${score({ clef: 'alto', notes: q(M.LINES.alto.join(' ')), under: M.LINES.alto.map(sh), play: true, timbre: 'strings', label: "中音谱表的五条线：F A C E G" })}
      <p>考试中，音符要用字母（和临时记号）命名，并放在正确的八度：把旋律写高一个八度就是另一个音高了。</p>`,
    cam: { target: [ST.clefs + 10.5, 3.2, 0], az: 4, el: 8, dist: 24 }, lit: 'alto', look: {}, scene: 'clefs',
    fig: "中央 C，用三种谱号",
  },
  {
    kicker: '1.2', title: "节奏时值", sub: "音符与休止符、附点与连音线",
    body: `
      <p class="lede">音符的形状表示它的时值。每个时值是前一个的一半：一个全音符的长度等于两个二分音符、四个四分音符、八个八分音符或十六个十六分音符。</p>
      ${tbl(['note', "相对于全音符", "4/4 拍中的拍数"], M.VALUES.map(v => [v.name, v.n === 1 ? '1' : `1/${v.n}`, `${v.beats}`]))}
      <p>全音符是空心符头；二分音符加一根符干；四分音符符头涂实；八分音符加一条符尾，十六分音符加两条。相邻音符的符尾连成<b>符杠</b>。每个时值都有对应的<b>休止符</b>，也就是同样长度的静默。</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5w | C5h C5h | C5q C5q C5q C5q | C5e C5e C5e C5e C5e C5e C5e C5e", play: true, bpm: 72, label: "全音符、二分音符、四分音符和八分音符各一小节" })}
      <p>让音符变长有两种方法：</p>
      <ul>
        <li><b>附点</b>增加音符自身时值的一半：附点二分音符是 2 + 1 = ${M.dotted('h')} 拍；附点四分音符是 ${M.dotted('q')}。<b>复附点</b>先加一半，再加四分之一：复附点二分音符是 ${M.doubleDotted('h')} 拍。</li>
        <li><b>连音线</b>把两个同音高的音符连成一个声音，长度是两者之和，而且可以跨越小节线，附点则不行。</li>
      </ul>
      ${score({ clef: 'treble', time: '3/4', notes: "G4h. | G4q. A4e B4q | C5h_ C5e B4e | A4h. ", play: true, bpm: 88, label: "附点二分音符、附点四分音符加八分音符，以及连音线" })}`,
    cam: { target: [ST.values - 1.0, 2.6, 0], az: -2, el: 6, dist: 50 }, lit: 'quarter', look: {}, scene: 'values',
    fig: "一个被分割的全音符",
  },
  {
    kicker: '1.3', title: "半音与全音", sub: "西方音乐中最小的距离",
    body: `
      <p class="lede"><b>半音</b>（semitone）是两个音高之间最小的距离：从键盘上任意一个键到紧挨着的下一个键，无论黑白。<b>全音</b>（whole tone）是两个半音。</p>
      <p>大多数相邻的白键之间有一个黑键，所以它们相距一个全音：C–D、F–G。有两对例外：<b>E–F</b> 和 <b>B–C</b> 是半音，它们之间没有黑键。每个黑键与两边的白键都相距半音。</p>
      ${score({ clef: 'treble', notes: "E4h F4h | B4h C5h | C4h D4h | F#4h G#4h", play: true, under: ['half', '', 'half', '', 'whole', '', 'whole', ''], label: "半音 E–F 和 B–C；全音 C–D 和升 F–升 G" })}
      <p>图中依次显示各个音程：红色弧线表示半音，蓝色表示全音。注意，E 到 F♯ 是全音，尽管用到了黑键，因为其中包含两个半音（E–F、F–F♯）。</p>
      <p>半音可以用两个字母来写（E–F，称为<b>自然半音</b>），也可以用一个字母加临时记号来写（F–F♯，称为<b>变化半音</b>）。两者听起来一样。</p>`,
    cam: { target: [ST.steps + 0.5, 1.8, 0], az: -4, el: 26, dist: 30 }, lit: 'step', look: {}, scene: 'steps',
    fig: "半音，全音",
  },
  {
    kicker: '1.4', title: "大调音阶", sub: "全、全、半、全、全、全、半",
    body: `
      <p class="lede">大调音阶是从主音向上到它的八度的八个音，每个字母用一次，除了第 3 与第 4 音之间、第 7 与第 8 音之间是半音，其余都是全音。</p>
      ${tex(M.PATTERN.join('\\;'))}
      <p>在 C 上，这个模式恰好落在白键上。从其他任何音开始，都需要升号或降号来保持半音的位置。图中构建的是 D 大调：D–E 是全音，E–F♯ 是全音（所以 F 必须升高），F♯–G 是半音，然后 G–A、A–B、B–C♯ 是全音（所以 C 必须升高），C♯–D 是半音。</p>
      ${score({ clef: 'treble', notes: q(M.SCALE.join(' ')), under: M.PATTERN.map(w => w === 'H' ? 'half' : 'whole').concat(['']).map((w, i) => i ? M.PATTERN[i - 1] === 'H' ? 'H' : 'W' : ''), play: true, bpm: 120, label: "D 大调音阶及其全音和半音" })}
      <p>要写出任何主音上的大调音阶：先按顺序写下七个字母，再加升号或降号，直到每一步都符合这个模式。每个字母只出现一次，所以同一个音阶里不会同时有 G♭ 和 G。</p>`,
    cam: { target: [ST.scale + 2.2, 2.0, -0.6], az: -4, el: 22, dist: 46 }, lit: 'pattern', look: {}, scene: 'scale',
    fig: "D 大调，一步一步",
  },
  {
    kicker: '1.4', title: "音级", sub: "主音、上主音、中音、下属音、属音、下中音、导音",
    body: `
      <p class="lede">音阶中的每个音都有一个编号和一个名称，表示它在<b>主音</b>之上的位置；主音是音乐回归的中心音高。</p>
      ${tbl(['degree', 'name', "D 大调中"], T.DEGREES.map((d, i) => [deg(i + 1), d, sh(M.SCALE[i])]))}
      <p>这些名称描述了每个音级的位置。<b>属音</b>（${deg(5)}）在主音上方五度，<b>下属音</b>（${deg(4)}）在主音下方五度；<b>中音</b>（${deg(3)}）在主音与属音的正中间，<b>下中音</b>（${deg(6)}）在主音与下属音的正中间。<b>导音</b>（${deg(7)}）在主音下方半音，倾向于上行解决到主音。</p>
      ${score({ clef: 'treble', notes: `${q(M.SCALE.slice(0, 7).join(' '))} D5h`, under: ['1', '2', '3', '4', '5', '6', '7', '1'], play: true, bpm: 100, label: "带音级编号的 D 大调" })}
      <p>当 ${deg(7)} 在主音下方一个全音时，例如在自然小调中（下一章），它就叫<b>下主音</b>。</p>
      <p>来听听这种倾向：播放音阶并停在 ${deg(7)} 上。导音听起来没有结束，直到主音接上。</p>
      ${listen(`${q(M.SCALE.slice(0, 7).join(' '))} rh`, { bpm: 100, text: "播放，停在导音上" })}`,
    cam: { target: [ST.scale + 2.2, 1.4, 0.2], az: 2, el: 26, dist: 40 }, lit: 'dscale', look: {}, scene: 'scale',
    fig: "七个音级，一个主音",
  },
  {
    kicker: '1.5', title: "大调与调号", sub: "升降号的顺序；五度圈",
    body: `
      <p class="lede">建立在大调音阶上的音乐就是<b>在那个调上</b>。乐谱不必每次都写出每个升号或降号，而是在每行谱表的开头一次写好，称为<b>调号</b>。</p>
      <p>升号总是按<b>${T.SHARPS.join(' ')}</b>的顺序添加，降号则按相反的顺序，<b>${T.FLATS.join(' ')}</b>。有三个升号的调就有前三个：F♯、C♯、G♯。</p>
      ${score({ clef: 'treble', key: 'E', notes: q(T.scale('E4').join(' ')), play: true, bpm: 120, label: "E 大调：调号中有四个升号，及其音阶" })}
      <p>如何读调号：</p>
      <ul>
        <li><b>升号</b>：大调的主音比最后一个升号高半音。最后一个升号是 G♯ → A 大调（${SIG('A')}）。</li>
        <li><b>降号</b>：大调的主音是倒数第二个降号。降号 B♭ E♭ A♭ → E♭ 大调。一个降号是 F 大调。</li>
      </ul>
      <p>调内的音是<b>自然音</b>（diatonic）；调外的音，在乐谱中需要临时记号，是<b>半音阶音</b>（chromatic）。</p>
      <p><b>五度圈</b>这样排列各个调：顺时针每一个都高五度，并多一个升号（或少一个降号）。相邻的调除了一个音以外都共有，这就是它们关系的亲近程度。在底部，F♯ 和 G♭（六个升号、六个降号）是等音：在钢琴上是同样的键。</p>
      ${tbl(['sharps', ...[1, 2, 3, 4, 5, 6, 7].map(String)], [["大调", ...[1, 2, 3, 4, 5, 6, 7].map(n => sh(T.fromCount(n)))]])}
      ${tbl(['flats', ...[1, 2, 3, 4, 5, 6, 7].map(String)], [["大调", ...[1, 2, 3, 4, 5, 6, 7].map(n => sh(T.fromCount(-n)))]])}`,
    cam: { target: [ST.circle, 0.3, 0], az: 0, el: 4, dist: 48 }, lit: 'circle', look: {}, scene: 'circle',
    fig: "五度圈",
  },
  {
    kicker: '1.6', title: "单纯拍子与复合拍子的拍子分割", sub: "一拍分两份，一拍分三份",
    body: `
      <p class="lede"><b>拍</b>是你用脚打的脉动。较快的脉动把它分割，较慢的脉动把它组合。它们合起来就是<b>节拍</b>：同时存在三种脉动速度，即分割、拍和小节。</p>
      <ul>
        <li><b>单纯</b>拍子：每拍分成<b>两</b>份。在 2/4 中，一拍是四分音符，分成两个八分音符。</li>
        <li><b>复合</b>拍子：每拍分成<b>三</b>份。在 6/8 中，一拍是附点四分音符，分成三个八分音符。</li>
      </ul>
      <p>图中两行的拍相同（红色）；只有分割不同（蓝色）。大声数一数：“一-和，二-和”对“一-和-啊，二-和-啊”。</p>
      ${score({ clef: 'treble', time: '2/4', notes: "C5e C5e G4e G4e | C5q G4q", play: true, bpm: 72, label: "单纯二拍子：拍分成两份" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e C5e C5e G4e G4e G4e | C5q. G4q.", play: true, bpm: 72, label: "复合二拍子：拍分成三份" })}
      <p>考试时你会听一段乐曲，并说出它的拍是分成两份还是三份。要越过旋律的节奏，去听下面稳定的分割。</p>`,
    cam: { target: [ST.division, 0.6, 0], az: -2, el: 6, dist: 40 }, lit: 'compound', look: {}, scene: 'division',
    fig: "一拍两个，一拍三个",
  },
  {
    kicker: '1.7', title: "节拍与拍号", sub: "二拍子、三拍子、四拍子；两个数字的含义",
    body: `
      <p class="lede">拍组合成小节，每小节的第一拍，即<b>强拍</b>（downbeat），是最强的。每小节两拍是<b>二拍子</b>，三拍是<b>三拍子</b>，四拍是<b>四拍子</b>。</p>
      <p>一个节拍有两个名称：单纯或复合（拍如何分割），以及二拍子、三拍子或四拍子（拍如何组合）。3/4 是单纯三拍子；6/8 是复合二拍子。</p>
      <p><b>拍号</b>同时编码了这两点：</p>
      <ul>
        <li>上面的数字是 <b>2、3 或 4</b>：单纯拍子，它数的是拍数。下面的数字是得一拍的音符（4 是四分音符，8 是八分音符，2 是二分音符）。</li>
        <li>上面的数字是 <b>6、9 或 12</b>：复合拍子。除以三得到拍数（2、3、4）。下面的数字是<i>分割</i>音符；一拍是其中三个，也就是一个附点音符。</li>
      </ul>
      ${tbl(["拍号", 'meter', "每小节拍数", "拍"], M.METERS.map(m => [m.ts, `${m.kind} ${m.type}`, `${m.beats}`, m.kind === 'compound' ? (m.d === 8 ? "附点四分音符" : m.d === 4 ? "附点二分音符" : "附点八分音符") : (m.d === 4 ? 'quarter' : m.d === 8 ? 'eighth' : 'half')]))}
      <p><b>C</b>（common time，常见拍号）表示 4/4；<b>cut time</b>（截拍），即带一竖线的 C，表示 2/2。</p>
      <p>图中，方块的高度表示每一拍的强弱：强拍最强，在 4/4 中第 3 拍比第 2、4 拍略强。</p>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q", play: true, bpm: 100, label: "四三拍：强、弱、弱" })}`,
    cam: { target: [ST.meter - 0.6, 0.8, 0], az: -2, el: 8, dist: 38 }, lit: 'meter', look: {}, scene: 'meter',
    fig: "强拍与弱拍",
  },
  {
    kicker: '1.8', title: "节奏型", sub: "填满一拍；用符杠显示拍；摇摆",
    body: `
      <p class="lede">填满一拍只有几种方式。凭眼睛和耳朵把它们学会，读写节奏就变成了辨认节奏型。</p>
      <p>在单纯拍子中，以四分音符为一拍：一个四分音符；两个八分音符；四个十六分音符；一个八分音符加两个十六分音符（或两个十六分音符加一个八分音符）；还有<b>附点节奏</b>，即附点八分音符加十六分音符（长、短）。</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q C5e C5e C5s C5s C5s C5s C5e. C5s | C5e C5s C5s C5s C5s C5e C5s C5e. C5q", play: true, bpm: 72, label: "单纯拍子的拍内节奏型" })}
      <p>在复合拍子中，以附点四分音符为一拍：一个附点四分音符；四分音符加八分音符；八分音符加四分音符；三个八分音符；还有附点八分音符、十六分音符加八分音符。</p>
      ${score({ clef: 'treble', time: '6/8', notes: "C5q. C5q C5e | C5e C5q C5e C5e C5e | C5e. C5s C5e C5q.", play: true, bpm: 66, label: "复合拍子的拍内节奏型" })}
      <p>写节奏时，要用符杠和分组让每一拍都能看清：符杠连在一拍之内，不跨拍，而且在 4/4 小节中绝不跨过小节中央（第 2 拍和第 3 拍之间）。</p>
      <p><b>摇摆</b>（swing）是一种偏离记谱的演奏风格：写成均匀的两个八分音符被演奏成长-短，第二个偏晚。在图中下面几行，写出的一对是均匀的，摇摆的一对则接近一拍的三分之二和三分之一。</p>
      ${listen('C5e C5e C5e C5e C5e C5e C5e C5e', { bpm: 120, text: "均匀的八分音符" })} ${listen('C5q3 C5e3 C5q3 C5e3 C5q3 C5e3 C5q3 C5e3', { bpm: 120, text: "摇摆的八分音符" })}`,
    cam: { target: [ST.patterns, 0.6, 0], az: -2, el: 6, dist: 40 }, lit: 'beats8', look: {}, scene: 'patterns',
    fig: "填满一拍的方式",
  },
  {
    kicker: '1.9', title: "速度", sub: "意大利语术语、节拍器标记、速度的变化",
    body: `
      <p class="lede">速度（tempo）是拍的快慢。它用一个词、一个节拍器数字或两者一起标出，通常在乐曲或段落的开头。</p>
      ${tbl(['speed', 'terms'], M.TEMPOS.map(t => [t.group, t.terms.map(x => `<i>${x}</i>`).join(', ')]))}
      <p><b>节拍器标记</b>写明拍的音符和每分钟多少拍：“四分音符 = 88”就是每分钟 88 拍。图中在同样的 ${M.RUN.tempo} 秒里按三种标记打拍：${M.TEMPO_SHOW.map(t => `${t.bpm}速度下的 ${M.tempoBeats(t.bpm)} 拍`).join(', ')}。</p>
      <p>速度的变化：</p>
      <ul>${M.CHANGES.map(([it, en]) => `<li><i>${it}</i>: ${en}</li>`).join('')}</ul>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q D5q E5q F5q | G5h G5h", play: true, bpm: 52, label: "慢速旋律" })}
      ${listen('C5q D5q E5q F5q G5h G5h', { bpm: 152, text: "同一旋律用 allegro 速度" })}`,
    cam: { target: [ST.tempo - 1.2, 0.4, 0], az: -2, el: 6, dist: 40 }, lit: 'andante', look: {}, scene: 'tempo',
    fig: "三种速度，十二秒",
  },
  {
    kicker: '1.10', title: "力度与奏法", sub: "多强多弱；每个音如何开始和结束",
    body: `
      <p class="lede"><b>力度</b>表示声音的强弱，总是相对于周围的音乐而言。</p>
      ${tbl(['mark', "意大利语", 'meaning'], M.DYNAMICS.map(([m, it, en]) => [`<b><i>${m}</i></b>`, `<i>${it}</i>`, en]))}
      <ul>
        <li>渐变：<i>crescendo</i>（渐强）和 <i>decrescendo</i> 或 <i>diminuendo</i>（渐弱），可以写成文字、缩写（<i>cresc.</i>、<i>dim.</i>）或渐强渐弱线（&lt; &gt;）。</li>
        <li>突变：<i>subito</i>（“突然”），如 <i>subito p</i>。<b>阶梯式力度</b>在强弱段落之间直接跳变，没有渐变，常见于许多巴洛克音乐。</li>
        <li>单个音上的<b>力度重音</b>：<i>sf</i> 或 <i>sfz</i>（<i>sforzando</i>）。</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', notes: "{pp} C5q D5q E5q F5q | {f} G5q A5q G5q F5q | {p} E5w", play: true, bpm: 96, label: "一个乐句，先标 pianissimo，再 forte，再 piano" })}
      <p><b>奏法</b>（articulation）是一个音如何开始（起音）和结束，以及相邻音之间连接的程度：<b>连音线</b>或 <b>legato</b> 把它们平滑地连在一起；<b>staccato</b> 点使它们短促而断开；<b>tenuto</b> 线使每个音保持它的全部时值；<b>重音</b>（&gt;）和更强的 <b>marcato</b>（^）使它们起音更重。<b>tremolo</b> 是同一音高的快速重复。</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q' D5q' E5q' F5q' | G5q> F5q> E5q- D5q- | C5w", play: true, bpm: 100, label: "staccato、重音和 tenuto 的四分音符" })}
      <p>图中，每个方块的宽度表示音持续多久，高度表示起音有多重。</p>`,
    cam: { target: [ST.dynamics, 1.0, 0], az: -2, el: 6, dist: 46 }, lit: 'dyn', look: {}, scene: 'dynamics',
    fig: "强、弱，以及音如何开始",
  },
];

const f1 = x => x.toFixed(1);
export const PLATES = {
  keyboard: { text: "每个键都是一个音高。白键是七个字母名；每个黑键位于两个相距一个全音的白键之间，并以两者命名（C♯ 或 D♭）。两个黑键和三个黑键的模式每个八度重复一次。", facts: () => [["每个八度的键数", "12（7 个白键，5 个黑键）"], ['shown', "C3 到 C6"]] },
  staff: { text: "五条线和四个间。每条线和每个间都是音阶的一级；谱号确定哪个字母在哪里。", facts: () => [['lines', '5'], ['spaces', '4'], ['clef', "高音谱号（G 谱号）"]] },
  cscale: { text: "C 大调只用白键。它的半音落在白键之间没有黑键的地方：E–F 和 B–C。", facts: s => { const a = M.openAt(s); return [['now', a.k >= 0 ? T.show(M.C_SCALE[a.k]) : 'rest'], ['frequency', a.k >= 0 ? `${f1(T.freq(M.C_SCALE[a.k]))} Hz` : '–']]; } },
  treble: { text: "高音谱号即 G 谱号，是一个风格化的 G，其卷曲部分绕着它所指的那条线：G4，即中央 C 上方的 G。用于较高的声部和乐器（女高音、小提琴、长笛、钢琴的右手）。", facts: () => [['names', "G4（第二线）"], ['lines', M.LINES.treble.map(sh).join(' ')]] },
  bass: { text: "低音谱号即 F 谱号，是一个风格化的 F，其两个点夹着 F3，即中央 C 下方的 F。用于较低的声部和乐器（男低音、大提琴、大号、钢琴的左手）。", facts: () => [['names', "F3（第四线）"], ['lines', M.LINES.bass.map(sh).join(' ')]] },
  alto: { text: "C 谱号把中央 C 标在它两条曲线相交之处。作为中音谱号，它位于中间一线上，是中提琴的谱号；移到第四线上就是次中音谱号。", facts: () => [["中音谱号：中间一线", 'C4'], ["次中音谱号：第四线", 'C4'], ["中音谱表的线", M.LINES.alto.map(sh).join(' ')]] },
  walker: { text: "一个音高，三种读法：它在谱表上的位置、它按科学音高记谱法的名称（字母、临时记号、八度），以及它的频率。八度编号在每个 C 处加一。", facts: s => { const a = M.walkAt(s); return [['note', T.show(a.n)], ['frequency', `${f1(M.hz(a.n))} Hz`], ['staff', T.parse(a.n).dia >= T.parse('C4').dia && a.k < 5 ? 'treble' : 'bass']]; } },
  kb11: { text: "同一个音高作为琴键。中央 C 位于钢琴键盘的中部附近；它是 C4。", facts: () => [["中央 C", `C4，${f1(T.freq('C4'))} Hz`], ['A4', `${M.A4_HZ} Hz`]] },
  ...Object.fromEntries(M.VALUES.map(v => [v.d === 'w' ? 'whole' : v.d === 'h' ? 'half' : v.d === 'q' ? 'quarter' : v.d === 'e' ? 'eighth' : 'sixteenth',
    { text: `${v.name}持续${v.n === 1 ? "四个四分音符的拍" : `全音符的 1/${v.n}`}。它的休止符是同样长度的静默。`, facts: () => [["在一个全音符中", `${v.n}`], ["拍（以四分音符为一拍）", `${v.beats}`], ['dotted', `${v.beats * 1.5} beats`]] }])),
  kb13: { text: "十二个半音构成一个八度。E 与 F 之间、B 与 C 之间没有黑键：这些白键相距一个半音。", facts: () => [["每个八度的半音数", '12'], ["白键之间的半音", "E–F，B–C"]] },
  step: { text: "半音：从一个键到紧挨着的下一个键。全音：两个半音，跳过一个键。", facts: s => { const p = M.STEPS[M.stepAt(s).k]; return [['from', T.show(p.a)], ['to', T.show(p.b)], ["半音", `${M.semis(p.a, p.b)}`], ['so', `${p.kind}音`]]; } },
  kb14: { text: "D 大调需要两个黑键 F♯ 和 C♯，以便把半音保持在第 3–4 级和第 7–8 级之间。", facts: () => [['sharps', "F♯、C♯"]] },
  dscale: { text: "D 大调：从 D 到 D，每个字母用一次，音程按大调的模式排列。它的两个升号就是它的调号。", facts: s => { const a = M.scaleAt(s); return [['note', T.show(M.SCALE[a.k])], ['degree', `${a.k % 7 + 1} (${T.DEGREES[a.k % 7]})`]]; } },
  pattern: { text: "大调音阶的音程：全 全 半 全 全 全 半。半音在第 3 与第 4 音之间，以及第 7 与第 8 音之间。", facts: () => [['pattern', M.PATTERN.join(' ')], ["半音", `${M.PATTERN.filter(x => x === 'H').length}`], ["全音", `${M.PATTERN.filter(x => x === 'W').length}`]] },
  circle: { text: "顺时针方向，每个调比前一个高纯五度并多一个升号；逆时针方向，低五度并多一个降号。相邻的调相差一个临时记号。", facts: s => { const k = M.CIRCLE[M.circleAt(s).k]; return [['key', T.keyName(k)], ['signature', SIG(k)], ["上五度", T.keyName(M.CIRCLE[(M.CIRCLE.indexOf(k) + 1) % 12])]]; } },
  sig: { text: "调号按 F C G D A E B 的顺序列出升号，或按 B E A D G C F 的顺序列出降号，写在它们在该谱号中所在的线和间上。", facts: s => { const k = M.CIRCLE[M.circleAt(s).k]; return [['key', T.keyName(k)], ['accidentals', T.signature(k).map(a => sh(a + '4')).join(' ') || 'none']]; } },
  simple: { text: "单纯拍子：拍分成两个相等的部分。2/4、3/4、4/4。", facts: () => [['example', '2/4'], ['beat', 'quarter'], ['division', "两个八分音符"]] },
  compound: { text: "复合拍子：拍分成三份。拍是一个附点音符。6/8、9/8、12/8。", facts: () => [['example', '6/8'], ['beat', "附点四分音符"], ['division', "三个八分音符"]] },
  meter: { text: "节拍：分割、拍和小节一起脉动。强拍最强。", facts: s => { const m = M.meterAt(s).m; return [["拍号", m.ts], ['meter', `${m.kind} ${m.type}`], ['beats', `${m.beats}`]]; } },
  beats8: { text: "填满四分音符一拍的四种常见方式。每一种加起来都是一拍。", facts: () => M.PATTERNS.simple.slice(0, 4).map(p => [p.map(v => (v.endsWith('.') ? 'dotted ' : '') + M.VALUES.find(x => x.d === v[0]).name).join(' + '), `${M.patternLen(p)} beat`]) },
  swing: { text: "摇摆：写成均匀的八分音符，演奏成长-短。具体比例取决于风格和速度。", facts: () => [['written', "一拍的 ½ + ½"], ["摇摆（大约）", "一拍的 ⅔ + ⅓"]] },
  ...Object.fromEntries(M.TEMPO_SHOW.map(t => [t.it, { text: `${t.it[0].toUpperCase() + t.it.slice(1)}，四分音符 = ${t.bpm}：每分钟 ${t.bpm} 拍，每 ${(60 / t.bpm).toFixed(2)} 秒一拍。`, facts: () => [["每分钟心跳次数", `${t.bpm}`], [`${M.RUN.tempo} 秒内的拍数`, `${M.tempoBeats(t.bpm)}`]] }])),
  dyn: { text: "响度随时间变化：pianissimo，渐强到 fortissimo，突然（subito）piano，再渐弱回到 pianissimo。高度是相对的，不是分贝。", facts: s => [['now', M.dynWord(M.U(s, 'dynamics'))]] },
  artic: { text: "奏法塑造每个音：legato 连接，tenuto 保持全部时值，staccato 缩短，重音和 marcato 起音更重。", facts: () => M.ARTIC.map(a => [a.name, a.len >= 0.95 ? "全部时值" : a.len < 0.5 ? 'short' : "略微分开"]) },
};

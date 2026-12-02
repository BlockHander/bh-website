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
    kicker: "第 7 章", title: "副功能", sub: "副属和弦与副导和弦，以及如何写作它们",
    body: `
      <p class="lede">主和弦以外的和弦，可以在片刻之间听起来像主和弦。做法是把它自己的属和弦放在它前面，这个属和弦借自该和弦所在的调。</p>
      <p>图中播放的是一个 C 大调乐句。它的第三个和弦 D–F♯–A–C 不在调内：F♯ 是半音阶音。它是 G 的属七和弦，所以它像 V7 拉向 I 那样拉向 G，在那一刻 G 听起来像家。然后乐句回到 C。</p>
      ${satb(M.OPEN.satb, M.OPEN.nums, { label: "C 大调：I、IV、V 六五 of V、V、I，四个声部，低音上行 F、升 F、G" })}
      <p>这就是<b>主音化</b>（tonicization），而起这个作用的和弦具有<b>副功能</b>：<b>副属和弦</b>（应用属和弦，V/x 或 V7/x）或<b>副导和弦</b>（vii°/x、vii°7/x 或 viiø7/x）。斜线后面的罗马数字指明被主音化的和弦：V<sup>6</sup><sub>5</sub>/V 读作“五的五六五”。</p>
      <p>本章内容包括：在任何调中拼写副和弦，在音乐中听出并找到它们，区分主音化与转调，以及用四个声部写作它们。</p>`,
    cam: { target: [ST.open + 0.2, -0.9, 0.6], az: -3, el: 10, dist: 50 }, lit: 'applied', look: { lt: 0 }, scene: 'open',
    fig: "副属和弦及其目标",
  },
  {
    kicker: '7.1', title: "主音化", sub: "临时主音，由变化音级造成",
    body: `
      <p class="lede">一部作品开始和结束的调是它的<b>主</b>调（原调）。其他和弦也可以被造成听起来像临时的主音：这个过程就是<b>主音化</b>。</p>
      <p>要在 C 大调中让 G 听起来像主音，音乐需要用 G 的导音 F♯ 来代替 F。这个变化音级（${deg(4)}升高为 ♯${deg(4)}）在乐谱中用临时记号表示，也是你最先看到和听到的。图中，F 滑向 F♯，G 作为临时主音上升。</p>
      <p>主音化是<b>局部而短暂的</b>：它持续一两个和弦，在新调中没有明确的终止式，原调也不改变。音乐仍在 C 大调中，分析仍留在 C，用斜线数字标出借来的和弦。</p>
      <p>比较${kn('G')}中的两个乐句。第一个是自然音的：I、IV、ii、V。在第二个中，一个音变了，C 变为 C♯，ii 变成 V/V：落在 V 上的半终止现在听起来像是到达了一个小小的主音。</p>
      ${listen(M.prog(G_PLAIN), { bpm: 66, text: "自然音的：I IV ii V" })}
      ${satb(G_PHRASE.satb, G_PHRASE.nums, { key: 'G', label: "G 大调：I、IV、V of V、V，四个声部，高音声部上行 B、C、升 C、D" })}`,
    cam: { target: [ST.tonic + 0.2, 0.9, 0], az: -4, el: 22, dist: 26 }, lit: 'tmp', look: { lt: 0 }, scene: 'tonic',
    fig: "F 变成 F♯；G 成为主音",
  },
  {
    kicker: '7.1', title: "副属和弦", sub: "V/x 和 V7/x：大三和弦或小三和弦的属和弦",
    body: `
      <p class="lede">主音化一个和弦最常见的方法，是在它前面放上它自己的属和弦：<b>副</b>（或<b>应用</b>）<b>属和弦</b>。V/V（“五的五”）是属和弦的属和弦。</p>
      <p>在 C 大调中，V 是 G–B–D。它自己的属和弦是 D–F♯–A（V/V），加上七音就是 D–F♯–A–C（V7/V）。它解决到 V，恰如 V 解决到 I，利用属到主的进行的力量来确立一个新的临时主音。</p>
      <p>V 是最常被主音化的和弦，但<b>任何大三和弦或小三和弦</b>都可以：V/ii 解决到 ii，V/IV 解决到 IV，V/vi 解决到 vi。减三和弦不能成为主音，哪怕只是片刻，所以大调中的 vii°（和小调中的 ii°）从不被主音化。图中走过 C 大调中的五个目标，每个目标上方带着它的 V7。</p>
      ${tbl(['target', 'V/x', 'V7/x'], LAD.map(l => [`${rn(l.t)} (${spell(M.KEY, l.t)})`, `${rn('V/' + l.t)}: ${spell(M.KEY, 'V/' + l.t)}`, `${rn('V7/' + l.t)}: ${spell(M.KEY, 'V7/' + l.t)}`]))}
      ${pairs(M.KEY, LAD.flatMap(l => [`V7/${l.t}`, l.t]), { label: "C 大调：每个应用属七和弦后面跟着它的目标，ii、iii、IV、V、vi" })}
      <p>大调中的 V/IV 本身就是主三和弦；只有七音（C 调中的 B♭）使它听起来是应用和弦。副属和弦几乎总是需要临时记号，它们以三和弦或属七和弦的形式出现，可以采用适合上下文的任何转位：V<sup>6</sup>/V、V<sup>6</sup><sub>5</sub>/V、V<sup>4</sup><sub>2</sub>/IV。</p>`,
    cam: { target: [ST.ladder, -0.2, 0], az: 0, el: 6, dist: 66 }, lit: 'diatonic', look: { lt: 0 }, scene: 'ladder',
    fig: "每个目标及其属和弦",
  },
  {
    kicker: '7.1', title: "拼写副属和弦", sub: "上五度，大三和弦，小七度",
    body: `
      <p class="lede">拼写 V7/x：找出目标和弦 x 的根音，上行纯五度，在那里构成一个属七和弦（大三和弦加小七度）。临时记号该落在哪里就落在哪里。</p>
      <ol>
        <li>找出目标：在${kn("Eb")}中，V 是${spell("Eb", 'V')}。</li>
        <li>从它的根音上行纯五度：${sh(T.roman("Eb", 'V').notes[0])} → ${sh(T.roman("Eb", 'V7/V').notes[0])}。</li>
        <li>构成一个大三和弦和一个小七度：${spell("Eb", 'V7/V')}。</li>
      </ol>
      <p>会出现两种变化：</p>
      <ul>
        <li>和弦的三音是<b>临时导音</b>，比目标的根音低半音。它通常是升高的音：升号，或在降号调中是<b>还原号</b>（降 E 大调的 V7/V 中的 A♮，V7/vi 中的 B♮）。</li>
        <li>七音有时需要降低：C 调中的 V7/IV 是${spell('C', 'V7/IV')}，其中有 B♭（降号，或在升号调中是还原号）。</li>
      </ul>
      ${pairs("Eb", ['V7/V', 'V', 'V7/vi', 'vi', 'V7/ii', 'ii'], { label: "降 E 大调：V7 of V 到 V，V7 of vi 到 vi，V7 of ii 到 ii，带有还原号和降号" })}
      <p>在小调中，目标是大三和弦和小三和弦 III、iv、V、VI 和 VII（ii° 是减三和弦）。在${kn('g')}中：${['V7/III', 'V7/iv', 'V7/VI'].map(n => `${rn(n)} = ${spell('g', n)}`).join('; ')}。</p>
      <p>转位跟随低音：临时导音在低音时是 V<sup>6</sup>/x 或 V<sup>6</sup><sub>5</sub>/x；七音在低音时是 V<sup>4</sup><sub>2</sub>/x。</p>`,
    cam: { target: [ST.ladder + 2, 0.4, 0], az: -2, el: 6, dist: 52 }, lit: 'vx', look: { lt: 0 }, scene: 'ladder',
    fig: "V7/x，拼写在每个目标之上",
  },
  {
    kicker: '7.1', title: "主音化还是转调？", sub: "听出并找到副属和弦",
    body: `
      <p class="lede">主音化是转瞬即逝的：一两个和弦，在新调中没有明确的终止式。当一个新调被终止式确认，而音乐停留在那里时，调就改变了：这是<b>转调</b>（modulation）。</p>
      <p>图中的两行开头相同。在第一行中，G 被主音化了两个和弦，乐句以 C 调的终止式结束：调从未改变。在第二行中，音乐安定在 G 上，并用 G 调的完满正格终止确认了它。</p>
      ${listen(M.prog(M.MODUL.tonic.nums.map((n, i) => M.voiced(M.MODUL.tonic.keys[i], n)), 'q'), { bpm: 84, text: "主音化：回到 C" })}
      ${listen(M.prog(M.MODUL.modul.nums.map((n, i) => M.voiced(M.MODUL.modul.keys[i], n)), 'q'), { bpm: 84, text: "转调：G 调的终止式" })}
      <p>找出副属和弦：</p>
      <ul>
        <li><b>在乐谱中</b>，寻找不在调号中的临时记号（也不是小调中升高的${deg(6)}和${deg(7)}）。上行半音的升号或还原号通常是临时导音；找出它通向的和弦。</li>
        <li><b>用耳朵听</b>，留意向上拉半音的半音阶音，常出现在低音中（V<sup>6</sup>/V → V 之下的 ♯${deg(4)} → ${deg(5)}），以及在应当是小和弦的地方出现大和弦（ii 变成 V/V，iii 变成 V/vi）。</li>
        <li>然后说出目标：应用和弦所解决到的和弦。副和弦就是它的 V 或 V7。</li>
      </ul>`,
    cam: { target: [ST.modul, -0.3, 0], az: 0, el: 6, dist: 62 }, lit: 'tonicrow', look: { lt: 0 }, scene: 'modul',
    fig: "G 调中的两个和弦，或乐曲的其余部分",
  },
  {
    kicker: '7.2', title: "副属和弦的声部写作", sub: "临时导音上行；七音下行",
    body: `
      <p class="lede">副属和弦的声部写作与任何属和弦一样：V 和 V7 的所有重复音规则和声部进行规则都适用，只是以被主音化的和弦为基准。</p>
      <ul>
        <li><b>临时导音</b>（V/x 的三音）<b>上行半音</b>解决到目标的根音，并且<b>绝不重复</b>。</li>
        <li>V7/x 的<b>和弦七音</b><b>下行级进</b>解决。</li>
        <li>与 V7 → I 一样，完整的 V7/x 解决到不完整的目标（根音三倍，省略五音），不完整的 V7/x（省略五音，重复根音）解决到完整的目标。</li>
        <li>一如既往，避免平行五度和八度。让半音阶音留在原来有自然音形式的那个声部（一个声部里 F，下一个和弦里同一个声部是 F♯），而不要让 F 和 F♯ 出现在相邻和弦的不同声部中（对斜）。</li>
      </ul>
      ${satb(M.SATB72.satb, M.SATB72.nums, { label: "C 大调：I、V7 of V、V、I，四个声部；升 F 上行到 G，C 下行到 B", marks: [[], ['~', '!', '', ''], ['~', '!', '', '']] })}
      <p>图中，每个声部是一条穿过音高的线。中音声部的 F♯（红色）上行半音到 G；高音声部的 C 是七音（蓝色），下行到 B。其他声部取最近的音。</p>`,
    cam: { target: [ST.satb, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'lt72', look: { lt: 0 }, scene: 'satb',
    fig: "四个声部中的 V7/V → V",
  },
  {
    kicker: '7.2', title: "暗示副属和弦", sub: "♯4̂ → 5̂ 之下的低音线",
    body: `
      <p class="lede">当你在给定的旋律下写低音线时，两条线暗示和弦。旋律中的半音阶音可以暗示主音化。</p>
      <p>最常见的是：♯${deg(4)}上行到${deg(5)}。C 大调中的 F♯ 到 G，是 G 的导音进行到它的主音，因此暗示 V/V（或 V7/V）进行到 V。用 D 的低音（原位的 V/V）为 F♯ 配和声，绝不要低音也用 F♯：那会重复临时导音。</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.BASS72.sop.map((n, i) => n + 'q' + (i === 4 ? '!' : '')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.BASS72.bass.map(n => n + 'q').join(' ') }] }],
        time: '3/4', under: M.BASS72.nums, play: true, bpm: 76, label: "C 大调，高音声部 E D C A 升 F G，低音 C B C F D G：I、V6、I、IV、V of V、V" })}
      <p>同样的思路也适用于低音：低音线${deg(4)}、♯${deg(4)}、${deg(5)}（F、F♯、G）把临时导音放在低音，即 V<sup>6</sup>/V 或 V<sup>6</sup><sub>5</sub>/V，如本章开头的乐句。其他半音阶音指向其他目标：♯${deg(1)} → ${deg(2)}暗示 V/ii，♯${deg(5)} → ${deg(6)}暗示 V/vi，♭${deg(7)} → ${deg(6)}是 V7/IV 的七音。</p>
      <p>用罗马数字和阿拉伯数字标出暗示的和声，应用和弦写成斜线（V/V、V<sup>6</sup>/V）。</p>`,
    cam: { target: [ST.bass, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'sharp4', look: { lt: 0 }, scene: 'bass',
    fig: "低音之上的 ♯4̂ → 5̂",
  },
  {
    kicker: '7.3', title: "副导和弦", sub: "vii°/x、vii°7/x 和 viiø7/x",
    body: `
      <p class="lede">一个和弦也可以由它自己的导和弦来主音化：<b>副</b>（应用）<b>导和弦</b>，也叫副减七和弦。它的根音是被主音化的和弦的导音。</p>
      <p>C 大调中的 vii°7/V 主音化 G：它的根音是 G 的导音 F♯（C 的 ♯${deg(4)}），它叠置三个小三度，${spell(M.KEY, 'viio7/V')}。vii°7/ii 主音化 ii（D 小调），建立在 C♯，即 ♯${deg(1)}上。</p>
      <ul>
        <li><b>减七和弦</b>（vii°7/x，三个小三度）可以主音化<b>任何</b>大三和弦或小三和弦。</li>
        <li><b>半减七和弦</b>（viiø7/x，顶部是大三度）只在大调式中自然出现，所以只能主音化<b>大</b>三和弦：viiø7/V（${spell(M.KEY, 'viiø7/V')}）和 viiø7/IV，绝不能是 viiø7/ii。</li>
        <li>三和弦 vii°/x 的用法与自然音的 vii° 相同：只用<b>第一转位</b>，vii°<sup>6</sup>/x。七和弦可以采用上下文需要的任何转位。</li>
      </ul>
      ${pairs(M.KEY, ['viio7/V', 'V', 'viiø7/V', 'V', 'viio6/ii', 'ii'], { label: "C 大调：vii 减七 of V 到 V，vii 半减七 of V 到 V，vii 减六 of ii 到 ii" })}
      <p>用耳朵听，减七和弦有一种紧张、对称的声音：每个三度大小相同。留意这种紧张解决到一个大三和弦或小三和弦，其根音比该和弦的根音高半音。</p>`,
    cam: { target: [ST.lt - 2.6, 1.2, 0], az: -4, el: 14, dist: 44 }, lit: 'dim7', look: { lt: 0 }, scene: 'lt',
    fig: "升 F 上的三个小三度",
  },
  {
    kicker: '7.3', title: "拼写副导和弦", sub: "下行半音，然后叠置三度",
    body: `
      <p class="lede">拼写 vii°7/x：找出目标的根音，下行小二度到它的导音，然后叠置三个小三度。对于 viiø7/x，把最后一个三度改成大三度。</p>
      <p>导音总是比目标的根音低半音，用下一个字母写出：对 E♭ 来说，导音是 D（不是 C♯）。其上的减七度则是五音上方的小三度，常常是降号：C 调的 vii°7/V 中是 E♭，vii°7/IV 中是 D♭。</p>
      ${tbl(['target', 'vii°7/x', "viiø7/x（只用于大调目标）"], LAD.map(l => [rn(l.t), spell(M.KEY, 'viio7/' + l.t), l.tgt.quality === 'M' ? spell(M.KEY, 'viiø7/' + l.t) : '—']))}
      <p>在${kn(M.MINOR)}中，减七和弦的形式适用于每个目标：${M.minorTargets(M.MINOR).map(n => `${rn('viio7/' + n)} = ${spell(M.MINOR, 'viio7/' + n)}`).join('; ')}。</p>
      ${pairs(M.MINOR, ['viio7/iv', 'iv', 'viio7/V', 'V'], { label: "A 小调：vii 减七 of iv 到 iv，vii 减七 of V 到 V", oct: 4 })}
      <p>图中现在在每个目标之上带着 vii°7/x。它与 V7/x 共有三个音：vii°7/V（F♯ A C E♭）就是去掉根音的 V7/V（D F♯ A C），再在上方加上 E♭。两者通过同一个临时导音通向同一个目标。</p>`,
    cam: { target: [ST.ladder + 2, 0.4, 0], az: 2, el: 6, dist: 52 }, lit: 'viix', look: { lt: 1 }, scene: 'ladder',
    fig: "vii°7/x，拼写在每个目标之上",
  },
  {
    kicker: '7.4', title: "副导和弦的声部写作", sub: "每个声部都级进",
    body: `
      <p class="lede">副导和弦的声部写作与自然音的 vii° 和 vii°7 一样，只是以目标为基准：同样的重复音和解决方式都适用。</p>
      <ul>
        <li>根音，即<b>临时导音</b>，上行半音到目标的根音。不要重复它。</li>
        <li><b>七音</b><b>下行级进</b>解决（C 调的 vii°7/V 中，E♭ 到 D）。</li>
        <li>五音通常级进下行；三音可以上行或下行（这里 A 下行到 G，所以 C 的导音 B 不会在 V 中被重复）。</li>
        <li>三和弦 vii°<sup>6</sup>/x 重复它的三音（低音），如 vii°<sup>6</sup> 那样。</li>
      </ul>
      ${satb(M.SATB74.satb, M.SATB74.nums, { label: "C 大调：IV、vii 减七 of V、V、I，四个声部；升 F 上行到 G，降 E 下行到 D", marks: [[], ['', '', '~', '!'], ['', '', '~', '!']] })}
      <p>图中，vii°7/V 的每个声部都级进到 V：F♯（低音）上行到 G，E♭（次中音）下行到 D，C（高音）下行到 B，A（中音）下行到 G。</p>`,
    cam: { target: [ST.ltvl, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'lt74', look: { lt: 0 }, scene: 'ltvl',
    fig: "四个声部中的 vii°7/V → V",
  },
  {
    kicker: '7.4', title: "副和弦的错误", sub: "未解决的倾向音、重复音、平行进行",
    body: `
      <p class="lede">应用和弦的大多数错误，来自忘记了它们的变化音是倾向音。</p>
      <ul>
        <li><b>临时导音没有上行</b>（这里 F♯ 下行到 D），或者被重复了。</li>
        <li><b>七音没有下行</b>：它跳进或上行（这里 E♭ 上跳到 G）。</li>
        <li><b>平行五度或八度</b>，尤其是 V/x 和它的目标都是原位、根音相距五度时。</li>
        <li><b>拼写错误</b>：导音写成了等音（用 G♭ 代替 F♯），或者和弦建立在错误的音上。</li>
      </ul>
      ${satb(M.ERRORS.wrong, M.ERRORS.nums, { d: 'w', label: "错误：vii 减七 of V 到 V，七音上跳，导音下行", marks: [['', '', '!', '!'], ['', '', '!', '!']] })}
      ${satb(M.ERRORS.right, M.ERRORS.nums, { d: 'w', label: "正确：七音下行到 D，导音上行到 G", marks: [['', '', '~', '!'], ['', '', '~', '!']] })}
      <p>上面的两个版本使用相同的和弦。在考试中，检查每个应用和弦：它的导音是否比下一个和弦的根音低半音，并且是否进行到那里？它的七音是否级进下行？</p>`,
    cam: { target: [ST.errors - 1.4, 2.4, 0], az: -2, el: 8, dist: 54 }, lit: 'wrong', look: { lt: 0 }, scene: 'errors',
    fig: "对与错",
  },
];

const ladderNum = s => M.LADDER[M.ladderAt(s).k];
export const PLATES = {
  prog: { text: "C 大调中一个短暂主音化 V 的乐句：IV，然后是低音为升 F 的 V⁶₅/V，然后是 V。低音以半音爬升 F、升 F、G。", facts: s => { const n = M.OPEN.nums[M.openAt(s).k]; return [['key', "C 大调"], ['now', n ? rn(n) : 'rest'], ["半音阶音", 'F♯']]; } },
  applied: { text: "V⁶₅/V 是 G 的属七和弦的第一转位。它的三音 F♯ 是 G 的导音；它的七音 C 下行到 B。", facts: () => [['notes', spell(M.KEY, 'V65/V')], ['bass', "F♯（三音）"], ["解决到", `V: ${spell(M.KEY, 'V')}`]] },
  target: { text: "V，被主音化的和弦。有自己的属和弦在前，它在片刻之间听起来像主音；下一个和弦 I 把 C 放回原位。", facts: () => [['notes', spell(M.KEY, 'V')], ['quality', 'major']] },
  kbo: { text: "键盘上乐句的每个和弦。应用和弦的键是红色，它的目标的键是蓝色。", facts: s => { const n = M.OPEN.nums[M.openAt(s).k]; return [['chord', n ? rn(n) : 'rest'], ['keys', n ? M.OPEN.satb[M.openAt(s).k].map(x => T.show(x)).join(' ') : '–']]; } },
  kbt: { text: "C 大调只用白键。C 大调中的黑键是半音阶音：一个变化音级。", facts: () => [["C 大调", T.keyScale(M.KEY).slice(0, 7).map(sh).join(' ')]] },
  ckey: { text: "原调：乐曲开始和结束的主音。主音化并不改变它。", facts: () => [['tonic', 'C'], ['signature', "没有升号或降号"]] },
  tmp: { text: "F 升高为 F♯ 后，G 周围的音属于 G 大调，G 听起来像主音。F♯ 在 C 调中是 ♯4̂，在 G 调中是导音。", facts: s => [["变化音级", `${M.TON_ALTER.from} → ${sh(M.TON_ALTER.to + '4')}`], ["临时主音", M.TON_LOCAL], ['now', M.tonicAt(s).g > 0.5 ? "G 被主音化" : "C 大调"]] },
  diatonic: { text: "C 大调的七个三和弦。其中五个，即大三和弦和小三和弦，可以被主音化；I 已经是主音，而 vii° 是减三和弦，不能被主音化。", facts: s => [["现在的目标", rn(ladderNum(s).t)], ['tonicizable', M.TARGETS.map(rn).join(' ')], ['not', "vii°（减）"]] },
  vx: { text: "V7/x：一个属七和弦，其根音比目标的根音高纯五度。它的三音是临时导音（需要临时记号时为红色）。", facts: s => { const l = ladderNum(s); return [['chord', rn('V7/' + l.t)], ['notes', spell(M.KEY, 'V7/' + l.t)], ["解决到", `${rn(l.t)}: ${spell(M.KEY, l.t)}`]]; } },
  viix: { text: "vii°7/x：一个减七和弦，其根音是目标的导音，比目标的根音低半音。", facts: s => { const l = ladderNum(s); return [['chord', rn('viio7/' + l.t)], ['notes', spell(M.KEY, 'viio7/' + l.t)], ["解决到", `${rn(l.t)}: ${spell(M.KEY, l.t)}`]]; } },
  tonicrow: { text: "主音化：C 调中的 V7/V 和 V。G 在两个和弦内听起来像主音，但 G 调中没有终止；乐句以 C 调的 V7–I 结束。", facts: () => [['key', "始终是 C 大调"], ['tonicized', "V（G）"], ['cadence', "在 C 调中"]] },
  modrow: { text: "转调：在 V7/V 之后，音乐停留在 G，并用 G 调的完满正格终止确认了它。调已经改变。", facts: () => [['from', "C 大调"], ['to', "G 大调"], ['cadence', "G 调中的 V7–I"]] },
  satb72: { text: "四个声部中的 I、V7/V、V、I。完整的 V7/V 解决到不完整的 V（根音三倍），如同完整的 V7 解决到 I。", facts: () => [['V7/V', spell(M.KEY, 'V7/V')], ["错误 (vlErrors)", `${T.vlErrors(M.SATB72.satb, M.KEY).length}`]] },
  lt72: { text: "F♯ 是临时导音，上行半音到 G，即 V 的根音。绝不要重复它。", facts: () => [['from', "F♯4（中音）"], ['to', 'G4'], ['interval', T.interval('F#4', 'G4').long]] },
  sev72: { text: "C 是 V7/V 的七音，级进下行到 B，即 V 的三音。", facts: () => [['from', "C5（高音）"], ['to', 'B4'], ['interval', T.interval('C5', 'B4').long]] },
  twovoice: { text: "一条高音线和一条低音线暗示 I、V⁶、I、IV、V/V、V：落在被主音化的 V 上的半终止。", facts: () => [['soprano', M.BASS72.sop.map(x => T.show(x)).join(' ')], ['bass', M.BASS72.bass.map(x => T.show(x)).join(' ')]] },
  sharp4: { text: "♯4̂ → 5̂：在 C 大调中是 F♯ 到 G。旋律借用了 G 的导音，这暗示 V/V → V。", facts: () => [['♯4̂', 'F♯'], ['5̂', 'G'], ['implied', "V/V → V"]] },
  kblt: { text: "键盘上的应用导和弦，然后是 V。F♯ 和 E♭ 都在 C 大调之外。", facts: s => [['now', M.ltAt(s).half ? rn('viiø7/V') : rn('viio7/V')]] },
  stack: { text: "下方的三个音 F♯ A C 是一个减三和弦：G 的导音上的两个小三度。", facts: () => [['root', 'F♯'], ['thirds', "m3 + m3"], ["外音程", "减五度"]] },
  dim7: { text: "vii°7/V：三个小三度，F♯ A C E♭。七音 E♭ 是根音上方的减七度。", facts: () => [['notes', spell(M.KEY, 'viio7/V')], ['quality', "减七"], ['tonicizes', "V（大）或任何小三和弦"]] },
  half7: { text: "viiø7/V：F♯ A C E，顶部是大三度。半减七的应用和弦只主音化大三和弦。", facts: () => [['notes', spell(M.KEY, 'viiø7/V')], ['quality', "半减七"], ['tonicizes', "只有大三和弦"]] },
  satb74: { text: "四个声部中的 IV、vii°7/V、V、I。应用和弦的每个声部都级进。", facts: () => [['vii°7/V', spell(M.KEY, 'viio7/V')], ["错误 (vlErrors)", `${T.vlErrors(M.SATB74.satb, M.KEY).length}`]] },
  lt74: { text: "低音中的 F♯ 上行半音到 G：从临时导音到 V 的根音。", facts: () => [['from', 'F♯3'], ['to', 'G3']] },
  sev74: { text: "E♭ 是 vii°7/V 的七音，下行半音到 D，即 V 的五音。", facts: () => [['from', "E♭4（次中音）"], ['to', 'D4'], ['interval', T.interval('Eb4', 'D4').long]] },
  right: { text: "正确：F♯ 上行到 G，E♭ 下行到 D，C 下行到 B，A 下行到 G。", facts: () => [["导音", "F♯ → G"], ['seventh', "E♭ → D"]] },
  wrong: { text: "错误：临时导音 F♯ 下行三度到 D，七音 E♭ 上跳到 G。两个倾向音都没有解决。", facts: () => [["导音", "F♯ → D（应当上行到 G）"], ['seventh', "E♭ → G（应当下行到 D）"]] },
};

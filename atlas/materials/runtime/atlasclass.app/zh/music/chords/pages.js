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
    kicker: "第 3 章", title: "三和弦与七和弦", sub: "和弦性质、罗马数字、转位与数字低音",
    body: `
      <p class="lede">和弦是同时听到的三个或更多音高。在本课程所学的音乐中，和弦由三度叠置而成，四个记号即可命名任何一个和弦：它的根音、性质、它在调中的音级，以及低音是哪个音。</p>
      <p>图中在 C 大调里奏出四个和弦。每个和弦都是五线谱上的一叠音（每个音在上一个音的上方一条线或一个间），以及键盘上的一组琴键，根音为红色。</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${ch(M.OPEN[0].notes, 'h')} ${ch(M.OPEN[1].notes, 'h')} | ${ch(M.OPEN[2].notes, 'h')} ${ch(M.OPEN[3].notes, 'h')} | ${ch(M.OPEN[0].notes)}`, under: [...M.OPEN_PROG, 'I'], play: true, bpm: 72, label: "C 大调中的 I、vi、IV、V7 和 I，以叠置的全音符和二分音符写出，并标注罗马数字" })}
      <p>本章用三种方式给和弦命名。<b>性质</b>（大、小、减、增；七和弦有五种）描述叠置中的音程。<b>罗马数字</b>给出根音的音级，并通过大小写和符号表示性质。<b>阿拉伯数字</b>来自巴洛克时期称为数字低音的速记，标明和弦的哪个成员在低音。</p>
      <p>考试三种都会考，既考记谱也考听辨：约一半的选择题要听音作答，和声听写与数字低音题则用罗马数字和数字作答。</p>`,
    cam: { target: [ST.open + 0.2, 1.4, 0], az: -4, el: 18, dist: 56 }, lit: 'progression', look: {}, scene: 'open',
    fig: "四个和弦，按三度叠置",
  },
  {
    kicker: '3.1', title: "什么是和弦", sub: "叠置的三度；根音、三音、五音与七音",
    body: `
      <p class="lede"><b>和弦</b>是同时发声的三个或更多音高。这一术语也包括先后听到、但耳朵把它们归为一体的音高，最常见的是<b>琶音</b>（逐个音奏出的和弦）。</p>
      <p>西方音乐使用两种基本和弦，都由<b>叠置的三度</b>构成：即五线谱上相邻的线，或相邻的间上的音。</p>
      <ul>
        <li><b>三和弦</b>有三个不同的音高：一个三度再加一个三度。</li>
        <li><b>七和弦</b>有四个：在上面再加一个三度。</li>
      </ul>
      <p>这样叠置之后，每个<b>和弦成员</b>都有名称。最下面的音是和弦的基础，称为<b>根音</b>；其上依次是<b>三音</b>、<b>五音</b>，七和弦中还有<b>七音</b>，它们按与根音的音程命名。图中，${names(G7)}从${sh(G7[0])}向上构成：${M.STACK_IVL.slice(1).map((iv, i) => `${M.ROLES[i + 1]} ${sh(G7[i + 1])} 在它之上是${iv.long}`).join(', ')}。</p>
      ${score({ clef: 'treble', notes: `${CTRI.map(n => n + 'q').join(' ')} ${ch(CTRI, 'h')} | ${G7.map(n => n + 'q').join(' ')} ${ch(G7)}`, under: ['root', 'third', 'fifth', 'triad', 'root', 'third', 'fifth', 'seventh', "七和弦"], play: true, bpm: 88, label: "一个 C 大三和弦与一个 G 七和弦，各自先分解奏出，再一起奏响" })}
      <p>无论和弦如何排开或重新排列，成员的名称都跟着音走：${sh(G7[0])}在任何八度、任何声部中都是这个和弦的根音。重复的音（同一字母出现两次）不会增加成员。</p>`,
    cam: { target: [ST.stack + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'members', look: {}, scene: 'stack',
    fig: "根音、三音、五音、七音",
  },
  {
    kicker: '3.1', title: "三和弦的性质", sub: "大、小、减、增",
    body: `
      <p class="lede">三和弦的两个三度各可以是大三度（四个半音）或小三度（三个半音）。这四种组合就是三和弦的四种<b>性质</b>，每一种都有自己的声音。</p>
      ${tbl(['quality', 'symbol', "下方三度", "上方三度", 'fifth', "以 C 为根音"], M.TRIADS.map(t => [t.name, { M: 'M', m: 'm', d: "d 或 °", A: "A 或 +" }[t.q], t.thirds[0].name, t.thirds[1].name, t.fifth.name, names(t.notes)]))}
      <p>大三和弦与小三和弦共有纯五度，区别在三音：大三和弦下方是大三度，小三和弦下方是小三度。减三和弦叠置两个小三度，所以它的五度是减五度；增三和弦叠置两个大三度，所以它的五度是增五度。图中根音保持在 C，只改变三度，它们在五线谱旁以方块的形式变长变短。</p>
      ${score({ clef: 'treble', notes: M.TRIADS.map(t => ch(t.notes, 'h')).join(' '), under: M.TRIADS.map(t => t.name), play: true, bpm: 60, label: "以 C 为根音的大、小、减、增三和弦" })}
      <p>听感上：大三和弦明亮而稳定；小三和弦较暗但仍然稳定；减三和弦因不协和的五度而紧张；增三和弦不安定，仿佛可以走向多个方向。</p>
      <p>和弦谱（lead sheet）用根音的字母加上性质的缩写来命名三和弦：${M.TRIADS.map(t => `<b>${M.leadSym('C', t.q)}</b>（C ${t.name}）`).join(', ')}。减三和弦也写作 C°，增三和弦写作 Caug。</p>
      ${listen(M.TRIADS.map(t => ch(t.notes, 'h')).reverse().join(' '), { bpm: 60, text: "同样四个，倒序排列" })}`,
    cam: { target: [ST.quality - 1.0, 1.2, 0], az: -4, el: 16, dist: 50 }, lit: 'thirds', look: {}, scene: 'quality',
    fig: "两个三度，四种性质",
  },
  {
    kicker: '3.2', title: "大调中的自然三和弦", sub: "每个音级上各有一个三和弦；罗马数字",
    body: `
      <p class="lede">在调的音阶每个音级上只用该调内的音构成的三和弦，称为<b>自然</b>三和弦。一个调有七个，<b>罗马数字</b>按根音的音级为每个命名。</p>
      <p>大小写表示性质：<b>大写</b>表示大三和弦，<b>小写</b>表示小三和弦；小写加 ° 为减三和弦，大写加 + 为增三和弦。在每个大调中，规律都相同：</p>
      ${tbl(['degree', ...M.MAJOR.map(c => deg(c.d))], [['triad', ...M.MAJOR.map(c => rn(c.num))], ['quality', ...M.MAJOR.map(c => c.q)], ["D 大调中", ...M.MAJOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MAJ_KEY, notes: M.MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MAJOR.map(c => c.num), play: true, bpm: 80, label: "D 大调的七个自然三和弦及其罗马数字" })}
      <p>三个大三和弦（I、IV、V），三个小三和弦（ii、iii、vi），一个减三和弦（vii°）。性质取决于音阶中半音的位置，而不是调：C 大调只用白键就得到同样的规律。</p>
      <p>和弦也按根音的音级命名：<b>主</b>和弦（I）、<b>上主</b>和弦（ii）、<b>中</b>和弦（iii）、<b>下属</b>和弦（IV）、<b>属</b>和弦（V）、<b>下中</b>和弦（vi）和<b>导音</b>和弦（vii°）。</p>`,
    cam: { target: [ST.major - 0.2, 1.6, 0], az: -3, el: 16, dist: 62 }, lit: 'majorTriads', look: {}, scene: 'major',
    fig: "D 大调的三和弦",
  },
  {
    kicker: '3.2', title: "小调中的自然三和弦", sub: "升高的导音使 V 成为大三和弦、vii° 成为减三和弦",
    body: `
      <p class="lede">小调使用不止一种形式的音阶。${deg(5)}和${deg(7)}上的和弦通常采用和声小调<b>升高的导音</b>；其余的来自自然小调。</p>
      ${tbl(['degree', ...M.MINOR.map(c => deg(c.d))], [['triad', ...M.MINOR.map(c => rn(c.num))], ['quality', ...M.MINOR.map(c => c.q)], ["D 小调中", ...M.MINOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MIN_KEY, notes: M.MINOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MINOR.map(c => c.num), play: true, bpm: 80, label: "D 小调的七个自然三和弦，V 和 vii 减和弦含有升 C 音" })}
      <p>在 D 小调中，导音是${sh(M.LT_MINOR)}，由于它不在调号内，需要写成临时记号。它使属和弦成为<b>大</b>三和弦（${names(T.roman(M.MIN_KEY, 'V').notes)}），因此像大调中的 V 一样倾向于解决到主和弦；${deg(7)}上的三和弦则是<b>减</b>三和弦（${names(T.roman(M.MIN_KEY, 'viio').notes)}），即导音三和弦。</p>
      <p>不升高这个音，自然小调在下主音${sh(M.SUBTONIC)}上给出小三和弦 <b>v</b>（${names(M.NATURAL_V.notes)}）和大三和弦 <b>VII</b>（${names(M.NATURAL_VII.notes)}）。两者都会出现，但较少见：小调的 v 没有导音，VII 通常进行到 III。</p>
      ${listen(`${ch(M.NATURAL_V.notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'V').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')}`, { bpm: 72, text: "v–i，然后 V–i" })}
      <p>中音和弦保持为大三和弦（III），因为它通常使用自然的${deg(7)}；用升高的音则会成为增三和弦（${names(M.III_AUG)}），这很少见。所以小调中是：i、ii°、III、iv、V、VI、vii°。</p>`,
    cam: { target: [ST.minor - 0.2, 1.8, 0], az: -3, el: 16, dist: 62 }, lit: 'minorTriads', look: {}, scene: 'minor',
    fig: "D 小调的三和弦",
  },
  {
    kicker: '3.3', title: "转位", sub: "原位、第一转位、第二转位",
    body: `
      <p class="lede">和弦的音可以按任意次序和间距排列。关键在于<b>低音</b>，即最低的音：它决定和弦的<b>位置</b>。</p>
      <ul>
        <li><b>原位</b>：根音在低音。</li>
        <li><b>第一转位</b>：三音在低音。</li>
        <li><b>第二转位</b>：五音在低音。</li>
      </ul>
      <p>图中把 E 小三和弦最低的音升高一个八度来转位：${INV.map((p, i) => `${p.slice().sort((a, b) => T.midi(a) - T.midi(b)).map(sh).join('–')} (${M.INV_NAMES[i]})`).join(', then ')}。每一次都是同一个和弦，E 小三和弦；变的只是低音。</p>
      ${score({ clef: 'treble', notes: INV.map(p => ch(p, 'h')).join(' '), under: INV_NUM, play: true, bpm: 72, label: "E 小三和弦的原位、第一转位和第二转位" })}
      <p>只有低音起作用。上方的音可以按任意次序、任意八度排列，和弦的位置不变：</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B4', 'E5'], 'h')} ${ch(['E4', 'B4', 'G5'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "G2h G3h" }] }], under: ['i6', 'i6'], play: true, bpm: 72, label: "低音为 G 的 E 小三和弦，两种排列法：都是第一转位" })}
      <p>转位听起来比原位轻，第二转位是所有位置中最不稳定的。要判断位置，先把和弦按三度拼出以找到根音，再看哪个成员最低。</p>`,
    cam: { target: [ST.inversion + 0.4, 1.6, 0], az: -4, el: 18, dist: 46 }, lit: 'inv', look: {}, scene: 'inversion',
    fig: "一个三和弦，三种低音",
  },
  {
    kicker: '3.3', title: "数字低音", sub: "阿拉伯数字：低音之上的音程",
    body: `
      <p class="lede">巴洛克作曲家只写一条低音线，下面标上数字，由键盘演奏者填出和弦。这些数字叫<b>数字标记</b>（figures），是低音之上的音程，我们至今仍用它们来标记转位。</p>
      <p>每个数字按字母数出从低音到某个和弦成员的音程。八度不影响结果：十度算作 3，十二度算作 5（任何同度的八度等价音都可以）。图中，三个音${names(M.FIG_UP)}保持不动，而低音移动，它们在低音之上形成的音程就成为数字标记：</p>
      ${tbl(['bass', ...M.FIG_UP.map(n => `上至 ${sh(n)}`), 'figure', 'position'], M.FIGS.map((f, i) => [sh(f.bass), ...f.each.map(e => `${e.iv.name} → ${e.fig}`), fig(f.figs), M.INV_NAMES[i]]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FIG_BASS.map(() => ch(M.FIG_UP, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.FIG_BASS.map(b => b + 'h').join(' ') }] }], under: M.FIGS.map(f => fig(f.figs)), play: true, bpm: 66, label: "G 之上的 D、G 和 B，低音依次为 G、B、D：数字标记 5/3、6/3 和 6/4" })}
      <p>完整的数字标记被简化为要点，写在罗马数字之后：</p>
      ${tbl(['position', "完整标记", 'written', "G 调中的 G 大三和弦"], [["原位", '5/3', 'none', rn('I')], ["第一转位", '6/3', '6', rn('I6')], ["第二转位", '6/4', '6/4', rn('I64')]])}
      <p>因此一个罗马数字就包含了全部信息：C 大调中的 V<sup>6</sup> 是 G 大三和弦（V），其三音 B 在低音。罗马数字和数字标记合起来，说明了根音的音级、和弦性质和低音音。</p>`,
    cam: { target: [ST.figures - 1.0, 0.8, 0], az: -3, el: 8, dist: 40 }, lit: 'figs', look: {}, scene: 'figures',
    fig: "低音之上的音程",
  },
  {
    kicker: '3.3', title: "配出数字低音", sub: "数字标记中的临时记号；和弦谱记号",
    body: `
      <p class="lede"><b>配出</b>数字低音，就是构建它所暗示的每个和弦：把数字标记读作每个低音音之上的音程，按调内拼写，并给和弦标上罗马数字。</p>
      <p>有两种记号会使某个音偏离调号：</p>
      <ul>
        <li>带<b>斜线</b>或<b>加号</b>的数字（6+）把该音升高半音。</li>
        <li><b>单独的临时记号</b>、不带数字，作用于低音之上的<b>三音</b>：A 下面的 ♯ 表示 C♯。</li>
      </ul>
      <p>图中逐个和弦配出了这条 D 小调（一个降号）的低音线：</p>
      ${score({ clef: 'bass', key: M.REAL_KEY, notes: M.REAL.map(c => c.bass + 'h').join(' '), under: M.REAL.map(c => c.fig === '' ? '' : c.fig), play: true, bpm: 80, label: "D 小调的一条数字低音：D，带升高 6 的 E，带 6 的 F，G，带升号的 A，D" })}
      ${tbl(['bass', 'figure', 'means', 'chord', 'numeral'], M.REAL.map(c => [sh(c.bass), c.fig || "无（5/3）", c.fig === '6+' ? "3 度和升高的 6 度" : c.fig === '♯' ? "升高的 3 度和 5 度" : c.fig === '6' ? "3 度和 6 度" : "3 度和 5 度", names(c.pcs.map(n => n + '4')), rn(c.num)]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.REAL.map(c => ch(c.up, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.REAL.map(c => c.bass + 'h').join(' ') }] }], key: M.REAL_KEY, under: M.REAL.map(c => c.num), over: M.REAL.map(c => c.sym), play: true, bpm: 80, label: "D 小调中的配出：i、vii 减 6、i6、iv、V、i，上方标有和弦谱记号" })}
      <p>升高的音是导音${sh(M.LT_MINOR)}：数字标记补上了和声小调所需、而调号所缺的音。</p>
      <p><b>和弦谱记号</b>印在流行音乐和爵士乐的旋律之上，用根音的字母和性质命名和弦，与调无关：Dm 是 D 小三和弦，A 是 A 大三和弦。当低音不是根音时，用斜线加上低音：Dm/F 是 F 之上的 D 小三和弦，与 D 小调中的 i<sup>6</sup> 是同一个和弦。</p>`,
    cam: { target: [ST.realize + 0.2, 0.8, 0], az: -2, el: 6, dist: 60 }, lit: 'realization', look: {}, scene: 'realize',
    fig: "配出的数字低音",
  },
  {
    kicker: '3.4', title: "七和弦的性质", sub: "大七、属七、小七、半减七和减七和弦",
    body: `
      <p class="lede">七和弦是在三和弦上方再叠一个三度，即根音之上的七度。它的性质取决于两者：三和弦的性质和七度的大小。</p>
      ${tbl(['name', 'symbol', 'triad', 'seventh', "E 上"], M.SEVENTHS.map(c => [c.name, `${M.SEV_ABBR[c.q]}`, QN[c.triad], c.seventh.name, names(c.notes)]))}
      <p>两个字母的名称读法相同：第一个字母是三和弦，第二个是七度。<b>大大</b>（MM7，或 M7）：大三和弦加大七度。<b>大小</b>（Mm7）：大三和弦加小七度，建立在${deg(5)}上并起属功能时称为<b>属七和弦</b>。<b>小小</b>（mm7，或 m7）。<b>半减</b>（ø7，减小）：减三和弦加小七度。<b>全减</b>（°7，减减）：减三和弦加减七度，由三个小三度叠成。</p>
      ${score({ clef: 'treble', notes: M.SEVENTHS.map(c => ch(c.notes, 'h')).join(' '), under: M.SEVENTHS.map(c => M.SEV_ABBR[c.q]), play: true, bpm: 60, label: "E 上的五种七和弦性质" })}
      <p>听辨时，先听七度：大七度是比八度低半音的尖锐而紧密的不协和音，小七度则柔和些。然后再听下面的三和弦。由等距小三度构成的减七和弦，是所有和弦中最紧张、也最对称的。</p>`,
    cam: { target: [ST.sevenths - 1.0, 1.0, 0], az: -4, el: 16, dist: 52 }, lit: 'thirds7', look: {}, scene: 'sevenths',
    fig: "三个三度，五种性质",
  },
  {
    kicker: '3.4', title: "自然七和弦", sub: "属七和弦；作为不协和音的七度",
    body: `
      <p class="lede">在音阶的每个音级上建立七和弦，就得到该调的自然七和弦。它们的命名与三和弦相似，只是在数字后加上 7。</p>
      ${tbl(['', ...[1, 2, 3, 4, 5, 6, 7].map(deg)], [['major', ...M.SEV_MAJOR.map(c => rn(c.num))], ['quality', ...M.SEV_MAJOR.map(c => M.SEV_ABBR[c.q])], ['minor', ...M.SEV_MINOR.map(c => rn(c.num))], ['quality', ...M.SEV_MINOR.map(c => M.SEV_ABBR[c.q])]])}
      ${score({ clef: 'treble', notes: M.SEV_MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.SEV_MAJOR.map(c => c.num), play: true, bpm: 72, label: "C 大调的自然七和弦" })}
      <p>无论大调还是小调（采用升高的导音），${deg(5)}上的和弦都是大小七和弦：即<b>属七和弦</b>，V<sup>7</sup>。导音七和弦在大调中是半减七和弦（vii<sup>ø7</sup>），在小调中是减七和弦（vii<sup>°7</sup>）。上主音七和弦在大调中是小七和弦（ii<sup>7</sup>），在小调中是半减七和弦（ii<sup>ø7</sup>）。</p>
      <p>根音之上的七度是不协和音，所以和弦的七音是一个<b>和弦内的不协和音</b>：这个成员天然倾向于<b>解决</b>，通常是级进下行。在 C 大调的 V<sup>7</sup>–I（见图）中，七音${sh(M.RES_SEVENTH)}下行到${sh(T.transpose(M.RES_SEVENTH, '-m2'))}，而导音${sh(M.RES_LT)}上行到 C。</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(M.RES_FROM.up, 'h')} ${ch(M.RES_TO.up, 'h')}` }] }, { clef: 'bass', voices: [{ notes: `${M.RES_FROM.bass}h ${M.RES_TO.bass}h` }] }], under: ['V7', 'I'], play: true, bpm: 60, label: "C 大调中 V7 到 I：F 下行到 E，B 上行到 C" })}`,
    cam: { target: [ST.resolve - 1.0, 0.6, 0], az: -3, el: 8, dist: 38 }, lit: 'chordal7', look: {}, scene: 'resolve',
    fig: "七音下行",
  },
  {
    kicker: '3.5', title: "七和弦的转位与数字标记", sub: '7, 6/5, 4/3, 4/2',
    body: `
      <p class="lede">七和弦有四个成员，比三和弦多一个位置：七音在低音的<b>第三转位</b>。</p>
      ${tbl(['bass', 'position', "完整标记", 'written', "C 调中的 G7"], SEVPOS.map((p, i) => [M.ROLES[i], M.INV_NAMES[i], ['7/5/3', '6/5/3', '6/4/3', '6/4/2'][i], T.figParts(T.SEVENTH_FIGS[i]).join('/'), rn(M.SEV_INV_NUMS[i])]))}
      <p>写出的数字标记保留了能确定根音和七音位置的音程。第一转位中，七音在低音之上是 <b>5</b> 度，根音是 <b>6</b> 度；第二转位中，七音是 <b>3</b> 度，根音是 <b>4</b> 度；第三转位中，根音在低音之上是 <b>2</b> 度（即七音本身），三音是 <b>4</b> 度。</p>
      ${score({ clef: 'bass', notes: SEVPOS.map(p => ch(p, 'h')).join(' '), under: M.SEV_INV_NUMS, play: true, bpm: 66, label: "低音谱表上 G7 的原位、第一、第二和第三转位" })}
      <p>图中 G7 依次经过它的四个位置，低音为红色。请注意每个转位中都会出现的二度（F 对 G）：七度倒转后就是二度。</p>
      <p>因为七音必须下行，V<sup>4</sup><sub>2</sub>（七音在低音）解决到 I<sup>6</sup>，低音级进下行到主和弦的三音：</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'G4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "F2h E2h" }] }], under: ['V42', 'I6'], play: true, bpm: 60, label: "C 调中 V4/2 解决到 I6：低音 F 下行到 E" })}`,
    cam: { target: [ST.seventhinv + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'sevInv', look: {}, scene: 'seventhinv',
    fig: "G7，四种低音",
  },
  {
    kicker: '3.5', title: "给任何和弦命名", sub: "根音、性质、音级与低音，在谱面上和听觉上",
    body: `
      <p class="lede">本章的每个标记都回答同样的问题：根音是什么，性质是什么，根音在调的哪个音级上，哪个成员在低音？</p>
      <p>从音到标记：</p>
      <ol>
        <li>把这些音重新排成三度叠置（字母相隔一条线或一个间）。叠置的最下面是<b>根音</b>。</li>
        <li>量出各个三度（和七度），确定<b>性质</b>。</li>
        <li>在调中找出根音的音级，写出<b>罗马数字</b>，大小写按性质而定。</li>
        <li>看哪个成员最低，写出<b>数字标记</b>。</li>
      </ol>
      <p>从标记到音，则反过来推。${sh(DIM43.bass)}之上的半减七和弦 4/3 位置：在 4/3 中低音是五音，所以根音在它下方一个减五度，即${sh(DIM43_ROOT)}。叠置${names(DIM43_NOTES)}，并把${sh(DIM43.bass)}放在最底部：在 C 大调中就是${rn(DIM43_NUM)}。</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'A4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "F3h E3h" }] }], under: [DIM43_NUM, 'I6'], play: true, bpm: 60, label: "C 大调中 vii 半减 4/3，在 F 之上，进行到 I6" })}
      <p>听辨时，低音是要跟随的线条：唱出每个和弦最低的音，判断它是否是根音。然后判断性质：大或小，有没有七度。在和弦进行中，上下文会缩小选择范围：在大调里，大三和弦就是 I、IV 或 V。</p>
      ${listen(`${ch(['C3', 'E4', 'G4', 'C5'], 'h')} ${ch(['F3', 'A4', 'C5', 'D5'], 'h')} ${ch(['G3', 'B3', 'D4', 'F4'], 'h')} ${ch(['C3', 'C4', 'E4', 'G4'], 'h')}`, { bpm: 60, text: "播放：C 大调中的 I、ii⁶₅、V⁷、I" })}`,
    cam: { target: [ST.seventhinv + 0.4, 0.2, 0.6], az: 8, el: 26, dist: 42 }, lit: 'keysSI', look: {}, scene: 'seventhinv',
    fig: "根音、性质、低音",
  },
];

export const PLATES = {
  progression: { text: "C 大调的四个和弦，各自写成三度叠置。原位：根音是最低音，所以每个和弦的名称在其叠置的最底部。", facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['chord', rn(c.num)], ['notes', names(c.notes)], ['quality', QN[c.quality]]]; } },
  keys0: { text: "正在发声的和弦，琴键被按下：根音为红色。三度叠置每次跳过一个键名字母：C、E、G 略去了 D 和 F。", facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['keys', names(c.notes)]]; } },
  members: { text: "和弦的成员，从根音起按三度叠置。每个成员按其与根音的音程命名，不论它在哪个八度或声部。", facts: () => M.STACK.map((n, i) => [M.ROLES[i], `${sh(n)}${i ? ` (${M.STACK_IVL[i].name})` : ''}`]) },
  keysStack: { text: "在键盘上，三度叠置每隔一个字母取一个音：G、B、D、F 跳过了 A、C 和 E。", facts: () => [['letters', M.STACK.map(n => T.name(n)).join(' ')]] },
  triad: { text: "根音都是 C；只有三音和五音在变。每种性质是一对不同的三度。", facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [['quality', c.name], ['notes', names(c.notes)], ["和弦谱", M.leadSym('C', c.q)]]; } },
  thirds: { text: "三和弦的两个三度以方块表示，高度为各自包含的半音数：大三度是 4，小三度是 3。两者合起来构成五度：纯五度为 7 个半音，减五度为 6，增五度为 8。", facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [["下方三度", `${c.thirds[0].name} (${c.thirds[0].semis})`], ["上方三度", `${c.thirds[1].name} (${c.thirds[1].semis})`], ['fifth', `${c.fifth.name} (${c.fifth.semis})`]]; } },
  keysQ: { text: "大三和弦与小三和弦相差一个键：三音，相隔半音。", facts: s => [['keys', names(M.TRIADS[M.qualityAt(s).k].notes)]] },
  majorTriads: { text: "D 大调的七个三和弦，建在 1 至 7 级上，每个音都来自该调。大写数字是大三和弦，小写是小三和弦，° 是减三和弦。", facts: s => { const c = M.MAJOR[M.diatAt(s, 'major').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MAJOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMaj: { text: "键盘上的 D 大调三和弦：F♯ 和 C♯ 来自调号。", facts: s => [['keys', names(M.MAJOR[M.diatAt(s, 'major').k].notes)]] },
  minorTriads: { text: "D 小调的七个三和弦。V 和 vii° 采用来自和声小调的升高导音 C♯（蓝色）；其余使用自然小调。", facts: s => { const c = M.MINOR[M.diatAt(s, 'minor').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MINOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMin: { text: "D 小调：B♭ 来自调号，C♯ 在 V 和 vii° 中作为临时记号加入。", facts: s => [['keys', names(M.MINOR[M.diatAt(s, 'minor').k].notes)]] },
  inv: { text: "同一个 E 小三和弦的三种位置。低音（红色）上的成员决定和弦的位置。", facts: s => { const a = M.inversionAt(s, 'inversion', M.INV_TRIAD); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)}（${M.ROLES[a.k]}）`], ['figure', ['5/3', '6', '6/4'][a.k]]]; } },
  keysInv: { text: "低音是被按下的最低的键，为红色；和弦的其余部分为蓝色。", facts: s => [['keys', names(M.inversionAt(s, 'inversion', M.INV_TRIAD).now)]] },
  upper: { text: "G 大三和弦中的三个音保持不动，而低音在它们之下变化。", facts: () => [['notes', names(M.FIG_UP)]] },
  fbass: { text: "低音依次取 G 大三和弦的每个成员：根音、三音、五音。", facts: s => { const k = M.figAt(s).k; return [['bass', sh(M.FIG_BASS[k])], ['member', M.ROLES[k]]]; } },
  figs: { text: "每个上方的音从低音起按字母量出；八度略去，所以十度是 3，十二度是 5。数字标记列出剩下的部分。", facts: s => { const f = M.FIGS[M.figAt(s).k]; return [...f.each.map(e => [`${sh(f.bass)} 上至 ${sh(e.n)}`, `${e.iv.long} → ${e.fig}`]), ['figure', fig(f.figs)]]; } },
  fbline: { text: "已知：D 小调的一条低音线，下方标有数字标记。没有数字表示 5/3 和弦；6+ 升高六度；单独的 ♯ 升高三度。", facts: () => M.REAL.map(c => [sh(c.bass), c.fig || '(5/3)']) },
  realization: { text: "每个和弦由其低音和数字标记构建，用三个上方声部。升高的音（蓝色）是导音 C♯。", facts: s => { const c = M.REAL[M.realAt(s).k]; return [["低音，数字标记", `${sh(c.bass)}, ${c.fig || '5/3'}`], ['chord', names(c.pcs.map(n => n + '4'))], ['numeral', rn(c.num)], ["和弦谱", c.sym]]; } },
  seventh: { text: "E 上的七和弦：根音之上一个三和弦加一个七度。五种性质，一个根音。", facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['quality', `${c.name} (${M.SEV_ABBR[c.q]})`], ['notes', names(c.notes)], ['triad', QN[c.triad]], ['seventh', c.seventh.long]]; } },
  thirds7: { text: "和弦的三个三度以方块表示：红色为大三度（4 个半音），蓝色为小三度（3 个半音）。旁边的杆是七度，为 11、10 或 9 个半音。", facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['thirds', c.thirds.map(t => t.name).join(' + ')], ['seventh', `${c.seventh.name}（${c.seventh.semis} 个半音）`]]; } },
  keysS: { text: "五种性质在琴键上的表现：上方的音一次下滑半音。", facts: s => [['keys', names(M.SEVENTHS[M.seventhAt(s).k].notes)]] },
  v7: { text: "C 大调中 V7 到 I。七音（红色）级进下行，导音（蓝色）上行到主音，低音由 G 跳进到 C。", facts: () => [['V7', names([M.RES_FROM.bass, ...M.RES_FROM.up])], ['I', names([M.RES_TO.bass, ...M.RES_TO.up])]] },
  chordal7: { text: "和弦的七音是属于该和弦的不协和音。它预期要解决，几乎总是级进下行。", facts: () => [["V7 的七音", sh(M.RES_SEVENTH)], ["解决到", sh(T.transpose(M.RES_SEVENTH, '-m2'))], ["G 之上的音程", T.interval(M.RES_FROM.bass, M.RES_SEVENTH).long]] },
  sevInv: { text: "G7 的四个位置。每次转位把最低音升高一个八度；低音（红色）决定位置和数字标记。", facts: s => { const a = M.inversionAt(s, 'seventhinv', M.SEV_INV); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)}（${M.ROLES[a.k]}）`], ['numeral', rn(M.SEV_INV_NUMS[a.k])]]; } },
  keysSI: { text: "红色的低音琴键：G、B、D，然后是 F，即和弦的七音，用于 V⁴₂。", facts: s => [['keys', names(M.inversionAt(s, 'seventhinv', M.SEV_INV).now)]] },
};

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
    kicker: "第8章", title: "调式与曲式", sub: "七种调式；乐句、乐段与乐曲的各个部分",
    body: `
      <p class="lede">弹奏从 C 到 C 的白键，你听到的是大调音阶。弹奏从 D 到 D 的同样的键，你听到的则是别的东西：半音的位置变了，所以音阶有了不同的形状和不同的音响。</p>
      <p>这七种音阶，从每个白键各起一个，就是<b>调式</b>。图中让主音沿白键向上走：半音（蓝色）始终位于 E–F 和 B–C 之间，但它们落在每种调式的不同音级之间。</p>
      ${score({ clef: 'treble', notes: q(M.whiteScale('ionian')), under: ['1', '2', '3', '4', '5', '6', '7', '8'], play: true, bpm: 120, label: "白键上的 C 到 C：C 伊奥尼亚，即大调音阶" })}
      ${score({ clef: 'treble', notes: q(M.whiteScale('dorian')), under: ['1', '2', '3', '4', '5', '6', '7', '8'], play: true, bpm: 120, label: "白键上的 D 到 D：D 多利亚" })}
      <p>本章的后半部分讲<b>曲式</b>：乐句之间如何相互关联（字母 a、a′、b），两个乐句如何构成<b>乐段</b>，以及从引子到尾声的整首乐曲各部分的名称。</p>
      <p>考试在听到的和写出的音乐两方面都会考到。请在每个例子上按<b>播放</b>，并在图中打开拆解来聆听。</p>`,
    cam: { target: [ST.ladder - 0.6, 2.2, 0.6], az: -4, el: 20, dist: 66 }, lit: 'ladder', look: {}, scene: 'ladder',
    fig: "七个主音，同一组键",
  },
  {
    kicker: '8.1', title: "七种调式", sub: "伊奥尼亚、多利亚、弗里吉亚、利底亚、混合利底亚、爱奥利亚、洛克里亚",
    body: `
      <p class="lede"><b>调式</b>是有自己的全音与半音模式的七声音阶。七种调式就是从白键音阶的七个位置开始的七种方式。</p>
      ${tbl(['mode', "白键", 'steps', 'third'], M.MODES.map(m => [N(m), `${M.WHITE[M.MODES.indexOf(m)]} to ${M.WHITE[M.MODES.indexOf(m)]}`, M.steps(M.whiteScale(m)).join(' '), M.family(m)]))}
      <p>其中两种很熟悉：<b>伊奥尼亚</b>就是大调音阶，<b>爱奥利亚</b>就是自然小调。每种调式都恰好有两个半音；变化的是它们落在哪些音级之间。</p>
      <p>依次听听这些白键调式：</p>
      <p>${M.MODES.map(m => listen(q(M.whiteScale(m)), { bpm: 150, text: N(m) })).join(' ')}</p>
      <p>任何调式都可以从任何音高开始。建立在另一个主音上的调式，使用的是以它为同一音级的那个大调音阶的音：多利亚是某个大调从${deg(2)}开始的音阶，所以 G 多利亚用的是${sh(M.parentMajor('G4', 'dorian') + '4')}大调的音（一个降号），E 混合利底亚是从${deg(5)}开始的音阶，用的是${sh(M.parentMajor('E4', 'mixolydian') + '4')}大调的音。</p>
      ${score({ clef: 'treble', notes: q(M.modeScale('G4', 'dorian')), play: true, bpm: 120, label: "G 多利亚：G A B 降 C D E F G" })}
      <p>所以仅凭调号不能确定调式：一个降号可以是 F 大调、D 小调、G 多利亚或其他任何一种。由主音决定。</p>`,
    cam: { target: [ST.ladder - 0.2, 1.0, 2.6], az: 0, el: 34, dist: 50 }, lit: 'whitekeys', look: {}, scene: 'ladder',
    fig: "主音上移；半音不变",
  },
  {
    kicker: '8.1', title: "带大三度的调式", sub: "伊奥尼亚、利底亚、混合利底亚，与大调音阶比较",
    body: `
      <p class="lede">有三种调式在主音之上是大三度，所以听起来是大调式。把每一种当作至多改变一个音级的大调音阶来学，最容易。</p>
      ${tbl(['mode', "与大调比较", `on ${sh(M.BRIGHT.tonic)}`], M.BRIGHT.modes.map(m => [N(m), M.altered(m).length ? altWords(m) : "相同", T.scale(M.BRIGHT.tonic, m).slice(0, 7).map(sh).join(' ')]))}
      <p><b>利底亚</b>升高${deg(4)}：从主音到${deg(4)}是增四度，音响明亮而飘浮。</p>
      ${score({ clef: 'treble', notes: marked(M.BRIGHT.tonic, 'lydian'), play: true, bpm: 120, label: "C 利底亚，升高的四级音 F 升用红色标出" })}
      <p><b>混合利底亚</b>降低${deg(7)}：没有导音，建立在降低的七级上的和弦（♭VII）常常直接进行到 I，这是民谣和摇滚中常见的音响。</p>
      ${score({ clef: 'treble', notes: marked(M.BRIGHT.tonic, 'mixolydian'), play: true, bpm: 120, label: "C 混合利底亚，降低的七级音 B 降用红色标出" })}
      <p>一段 G 混合利底亚旋律：听听 G 大调中应是 F♯ 的地方出现的 F♮。</p>
      ${score({ clef: 'treble', time: '4/4', notes: "G4q B4q D5q B4q | C5q E5q D5q B4q | A4q F4q! G4q A4q | F4q! D4q G4h", play: true, bpm: 104, label: "一段 G 混合利底亚旋律；其中的 F 还原音为红色" })}
      <p>图中上方的谱表是 C 大调，下方的是该调式；不同的音级为红色，被它替换的音为蓝色。</p>`,
    cam: { target: [ST.bright - 0.8, 1.0, 0], az: -2, el: 6, dist: 62 }, lit: 'brightMode', look: {}, scene: 'bright',
    fig: "利底亚和混合利底亚与大调的比较",
  },
  {
    kicker: '8.1', title: "带小三度的调式", sub: "爱奥利亚、多利亚、弗里吉亚、洛克里亚，与自然小调比较",
    body: `
      <p class="lede">有四种调式在主音之上是小三度，听起来是小调式。把每一种与同主音的自然小调音阶（爱奥利亚）比较。</p>
      ${tbl(['mode', "与自然小调比较", `on ${sh(M.DARK.tonic)}`], M.DARK.modes.map(m => [N(m), M.altered(m).length ? altWords(m) : "相同", T.scale(M.DARK.tonic, m).slice(0, 7).map(sh).join(' ')]))}
      <p><b>多利亚</b>升高${deg(6)}：一种带大六度的小调音阶，比自然小调更明亮。</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'dorian'), play: true, bpm: 120, label: "A 多利亚，升高的六级音 F 升用红色标出" })}
      <p><b>弗里吉亚</b>降低${deg(2)}：主音之上正好是一个半音，音响暗沉，常见于许多西班牙音乐和弗拉门戈音乐。</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'phrygian'), play: true, bpm: 120, label: "A 弗里吉亚，降低的二级音 B 降用红色标出" })}
      <p><b>洛克里亚</b>同时降低${deg(2)}和${deg(5)}。它的主和弦是减三和弦，所以是最不稳定的调式，在实际音乐中也最罕见。</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'locrian'), play: true, bpm: 120, label: "A 洛克里亚，降低的二级和五级音 B 降和 E 降用红色标出" })}
      <p>从最明亮到最暗沉，每种调式比前一种多降低一个音级：${M.BY_BRIGHT.map(N).join(', ')}。</p>`,
    cam: { target: [ST.dark - 0.8, 1.0, 0], az: -2, el: 6, dist: 62 }, lit: 'darkMode', look: {}, scene: 'dark',
    fig: "多利亚、弗里吉亚、洛克里亚与小调的比较",
  },
  {
    kicker: '8.1', title: "为旋律确定调式", sub: "主音、三音、起决定作用的音级",
    body: `
      <p class="lede">要确定一段乐句（听到的或写出的）的调式，依次找出三样东西。</p>
      <ol>
        <li><b>主音。</b>旋律落定的音高：通常是它的最后一个音，常常也是第一个音，也是它不断回到的音。</li>
        <li><b>三音。</b>主音之上是大三度，就是伊奥尼亚、利底亚或混合利底亚；是小三度，就是爱奥利亚、多利亚、弗里吉亚或洛克里亚。</li>
        <li><b>起决定作用的音级。</b>与同主音的大调或自然小调比较：升高的${deg(4)}是利底亚，降低的${deg(7)}是混合利底亚，升高的${deg(6)}是多利亚，降低的${deg(2)}是弗里吉亚。</li>
      </ol>
      ${score({ clef: 'treble', time: '4/4', notes: M.FIND.notes.split(' ').map(t => t === '|' ? t : M.degOf(parseVoice(t)[0].notes[0], M.FIND.tonic) === 6 ? t + '!' : t).join(' '), under: M.FIND_NOTES.map(n => `${M.degOf(n, M.FIND.tonic)}`), play: true, bpm: 100, label: "一段以 D 为中心的旋律，其中的 B 还原音为红色" })}
      <p>这段旋律以 D 开始并结束，D–F 是小三度：这是小调式。D 自然小调应有 B♭；这里每个 B 都是还原的（红色），即升高的${deg(6)}。调式是 D ${N(M.FIND_MODE[0])}。</p>
      <p>注意调号：调式音乐常常用它所用音的那个大调音阶的调号来写，或者用主音通常的大调或小调调号加临时记号。无论哪种，都由主音和音级决定，而不是调号。</p>
      ${score({ clef: 'treble', key: 'F', time: '3/4', notes: "G4q A4q Bb4q | D5h C5q | Bb4q A4q F4q | G4h.", play: true, bpm: 96, label: "一段带一个降号、以 G 为中心的旋律：G 多利亚" })}
      <p>一个降号，但旋律以 G 为中心并结束于此，带有 B♭（小三度）和 E♮（相对 G 小调升高的${deg(6)}）：G 多利亚。</p>`,
    cam: { target: [ST.find + 0.4, 1.6, 0], az: -2, el: 6, dist: 70 }, lit: 'melody', look: {}, scene: 'find',
    fig: "先找终止音，再找起决定作用的音",
  },
  {
    kicker: '8.2', title: "乐句及其字母", sub: "a a，a a′，a b",
    body: `
      <p class="lede"><b>乐句</b>是以终止式结束的一个音乐思想。听起来相似的乐句使音乐统一而易于记忆；不同的乐句则带来变化与对比。</p>
      <p>乐句按旋律相互比较，用小写字母标记：</p>
      <ul>
        <li><b>a a</b>：一个乐句及其原样重复。</li>
        <li><b>a a′</b>（“a 撇”）：一个乐句及其变化的重复，通常开头相同而结尾有变化。</li>
        <li><b>a b</b>：两个旋律对比的乐句。</li>
      </ul>
      ${phrases(M.ROW.slice(0, 2), "乐句 a，然后是 a 撇：第一小节相同，结尾是新的")}
      ${phrases(M.ROW.slice(2), "乐句 b，然后又是 a")}
      <p>图中的四个乐句标为${M.ROW_L.map(l => `<i>${l}</i>`).join(' ')}。第 2 个乐句开头与第 1 个相同但结尾不同，所以是 <i>a′</i>；第 3 个乐句有新的旋律，是 <i>b</i>；第 4 个乐句与第 1 个完全相同，所以又是 <i>a</i>。</p>
      <p>字母描述的是旋律。两个乐句可以旋律相同但终止式不同（a a′），也可以终止式相同而仍是 a b。</p>`,
    cam: { target: [ST.letters, 0.6, 0], az: -2, el: 6, dist: 84 }, lit: 'ph1', look: {}, scene: 'letters',
    fig: "a、a′、b、a",
  },
  {
    kicker: '8.2', title: "乐段", sub: "前句与后句",
    body: `
      <p class="lede">两个乐句可以结合成一个<b>乐段</b>：第一个乐句是<b>前句</b>，以不完满的终止式结束；第二个是<b>后句</b>，以完满的终止式作答。</p>
      <p>就像问题与回答，前句停在一个未完成的音响上，最常见的是 V 上的<b>半终止</b>，后句则以真终止落定，最常见的是<b>完全真终止</b>。</p>
      ${phrases(M.PARALLEL, "C 大调的一个乐段：前句结束于 V，半终止；后句以 V7 到 I 结束，完全真终止")}
      <p>这里前句结束于 V（${M.PHRASES.a.chords.slice(-2).join('–')}）：一个${M.CAD_NAME[M.cadence('a')]}。后句结束于${M.PHRASES.a2.chords.slice(-2).join('–')}，旋律中是${deg(1)}：一个${M.CAD_NAME[M.cadence('a2')]}。第二个终止式比第一个更强，所以两个乐句构成一个乐段。</p>
      <p>判断标准是终止式。如果两个乐句都以完满的方式结束，或第二个比第一个更弱，这两个乐句就不是乐段。</p>
      <p>图中每个乐句都带有它的终止式：蓝色表示不完满，红色表示完满。</p>`,
    cam: { target: [ST.period, 4.0, 0], az: -2, el: 6, dist: 58 }, lit: 'parallel', look: {}, scene: 'period',
    fig: "先问，后答",
  },
  {
    kicker: '8.2', title: "平行乐段与对比乐段", sub: "比较开头",
    body: `
      <p class="lede">乐段的两个乐句旋律相似时是<b>平行</b>乐段，旋律不同时是<b>对比</b>乐段。</p>
      <ul>
        <li>在<b>平行乐段</b>中，后句开头与前句相同，然后有所变化以到达更强的终止式：<i>a a′</i>。</li>
        <li>在<b>对比乐段</b>中，后句有不同的旋律：<i>a b</i>。</li>
      </ul>
      ${phrases(M.CONTRAST, "一个对比乐段：后句以新的旋律开始，以完全真终止结束")}
      <p>这个后句从 A 开始并下行，而前句是从 E 上行到 C：这是新的旋律，所以该乐段是${M.periodKind(M.CONTRAST)}。它的终止式与平行乐段相同：${M.cadence('a')}，然后是${M.cadence('b')}。</p>
      <p>听每个乐句的第一两小节：如果后句以前句的曲调开始，该乐段就是平行的。无论哪种，结尾都会不同，因为终止式必须不同。</p>`,
    cam: { target: [ST.period, -0.6, 0], az: -2, el: 6, dist: 70 }, lit: 'contrasting', look: {}, scene: 'period',
    fig: "上为平行，下为对比",
  },
  {
    kicker: '8.2', title: "乐句组与双乐段", sub: "乐句彼此相属但不构成一个乐段",
    body: `
      <p class="lede">并非每一对或每一组乐句都是乐段。更大的组合用同样的标准来命名，即终止式的强弱。</p>
      <ul>
        <li><b>乐句组</b>是三个或更多彼此相属、但不配成前句与后句的乐句：常常是先有几个不完满的终止式，最后才有一个完满的终止式。</li>
        <li><b>双乐段</b>是分成两对的四个乐句，其中结束第二个乐句的终止式比结束第四个乐句的更弱：整体是由两个双乐句的半段构成的乐段。</li>
        <li>两个都以完满方式结束的乐句是<b>乐句对</b>，不是乐段：第一个没有提出问题。</li>
      </ul>
      ${phrases(M.GROUP, "三个乐句：半终止、半终止、完全真终止")}
      <p>这三个乐句以${M.GROUP.map(k => M.cadence(k)).join(', ')}结束：两个不完满的结尾，然后是唯一的一个完满终止式。它们标为${M.GROUP_L.map(l => `<i>${l}</i>`).join(' ')}，合起来构成一个乐句组。</p>
      <p>各教科书对其中一些名称的叫法不同；考试要求你辨认乐段（平行与对比）以及字母 a、a′、b。</p>`,
    cam: { target: [ST.group, 0.6, 0], az: -2, el: 6, dist: 74 }, lit: 'group', look: {}, scene: 'group',
    fig: "三个乐句，一个结论",
  },
  {
    kicker: '8.3', title: "歌曲的段落", sub: "引子、主歌、副歌、叠句、间奏、桥段",
    body: `
      <p class="lede">较长的作品由段落构成，常见的段落都有名称。考试中，这些名称用来指向选段中的某个位置（“在桥段中……”）；不会要求你自己标出段落。</p>
      <ul>
        <li><b>引子</b>：主要材料之前的开头乐段，确定调、速度和情绪。</li>
        <li><b>主歌</b>（verse）：音乐每次回来时配上新歌词的段落。</li>
        <li><b>副歌</b>（chorus）：以相同的音乐和相同的歌词回来的段落，通常是歌曲的主要想法。</li>
        <li><b>叠句</b>（refrain）：在每段主歌结尾处回来的一两行歌词和音乐；这个词也用于整段副歌。</li>
        <li><b>间奏</b>：主要段落之间的一段，常常是器乐的。</li>
        <li><b>桥段</b>：一个对比的段落，通常只出现一次，引回熟悉的材料。</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', key: 'G', notes: "D4q G4q G4q A4q | B4q A4q G4q E4q | D4q E4q G4q A4q | B4h A4h | B4q D5q D5q B4q | G4w", over: ['verse', ...Array(13).fill(''), 'refrain'], play: true, bpm: 104, label: "一段以两小节叠句结束的主歌" })}
      <p>图中的歌曲有${M.count(M.SONG, 'verse')}段主歌、${M.count(M.SONG, 'chorus')}段副歌（蓝色：回来的段落）、一段间奏、一段桥段和一段尾声，共${M.bars(M.SONG)}小节；红色方块是正在播放的段落。</p>`,
    cam: { target: [ST.form, 2.0, 0], az: -2, el: 6, dist: 82 }, lit: 'song', look: {}, scene: 'form',
    fig: "一首歌曲，逐段来看",
  },
  {
    kicker: '8.3', title: "尾声与小尾声", sub: "一个段落的结尾与整首乐曲的结尾",
    body: `
      <p class="lede">有两种段落负责收束。<b>尾声</b>（coda，意大利语，“尾巴”）结束整首乐曲或整个乐章；<b>小尾声</b>（codetta，“小尾巴”）结束其中的一个段落。</p>
      <ul>
        <li><b>小尾声</b>出现在一个段落的最后终止式之后并加以确认，常常通过重复终止式或保持主音，然后进入下一个段落或反复。</li>
        <li><b>尾声</b>出现在最后一个主要段落和乐曲最后的结构性终止式之后。它可以只有几个和弦，也可以是长长的一段，但不增加新的主要段落。</li>
      </ul>
      ${score({ key: M.KEY, time: '4/4', staves: [{ clef: 'treble', voices: [{ notes: `${M.PHRASES.a2.mel} | B4h C5h | B4h C5h | C5w` }] }, { clef: 'bass', voices: [{ notes: `${M.PHRASES.a2.bass} | G2h C3h | G2h C3h | C3w` }] }],
        under: ['I', '', '', '', 'V7', '', 'I', 'V', 'I', 'V', 'I', 'I'], over: ['', '', '', '', '', '', 'PAC', 'codetta'], play: true, bpm: 100, label: "一个以完全真终止结束的乐句，然后是重复 V 到 I 的小尾声" })}
      <p>乐句以完全真终止结束；其后的三小节没有增加任何新东西，只是重复 V–I 并落定在主音上：这是小尾声。</p>
      <p>图中下方的时间线是一首两段式乐曲，${M.PIECE.map(([n]) => n).join(', ')}：它的第一个 A 段以小尾声结束，A 再现之后是尾声，共${M.bars(M.PIECE)}小节。</p>`,
    cam: { target: [ST.form, -2.6, 0], az: -2, el: 6, dist: 74 }, lit: 'piece', look: {}, scene: 'form',
    fig: "小尾声结束一个段落；尾声结束整首乐曲",
  },
];

const cmp = key => s => { const a = M.cmpAt(s, key); return [['mode', `${sh(a.C.tonic)} ${N(a.m)}`], ["与……比较", M.refName(a.m)], ["不同之处在于", M.altText(a.m) || "无音级"], ['notes', T.scale(a.C.tonic, a.m).slice(0, 7).map(sh).join(' ')]]; };
const ph = (ks, ls) => () => [...ks.map((k, i) => [`乐句 ${i + 1}（${ls[i]}）`, M.CAD_NAME[M.cadence(k)]])];
export const PLATES = {
  whitekeys: { text: "白键的两个半音位于固定的位置，E–F 和 B–C。无论你把哪个键称为主音，这些半音都不会移动，所以每个起始键给出不同的级进模式：不同的调式。", facts: () => [["半音", "E–F，B–C"], ["每个八度的白键数", '7']] },
  ladder: { text: "从每个主音起的八个白键：C 伊奥尼亚、D 多利亚、E 弗里吉亚、F 利底亚、G 混合利底亚、A 爱奥利亚、B 洛克里亚。级进之所以变化，是因为半音落在不同的音级。", facts: s => { const a = M.ladderAt(s); return [['mode', `${sh(a.sc[0])} ${N(a.m)}`], ['steps', M.steps(a.sc).join(' ')], ['third', a.m && M.family(a.m)]]; } },
  brightRef: { text: "C 大调，带大三度的调式的参照：伊奥尼亚与之相同，利底亚升高 4̂，混合利底亚降低 7̂。", facts: () => [['notes', T.scale(M.BRIGHT.tonic, 'major').slice(0, 7).map(sh).join(' ')]] },
  brightMode: { text: "C 上带大三度的调式，与 C 大调不同的音级为红色。", facts: cmp('bright') },
  darkRef: { text: "A 自然小调（爱奥利亚），带小三度的调式的参照：多利亚升高 6̂，弗里吉亚降低 2̂，洛克里亚降低 2̂ 和 5̂。", facts: () => [['notes', T.scale(M.DARK.tonic, 'natural').slice(0, 7).map(sh).join(' ')]] },
  darkMode: { text: "A 上带小三度的调式，与 A 自然小调不同的音级为红色。", facts: cmp('dark') },
  melody: { text: "旋律以 D 开始并结束（蓝色），它的三音是 F（小），它的 B 是还原的（红色），即相对 D 小调升高的 6̂：D 多利亚。", facts: () => [['final', sh(M.FIND.tonic)], ['third', T.interval(M.FIND.tonic, 'F4').long], ["起决定作用的音级", "B♮，升高的 6̂"], ['mode', `D ${N(M.FIND_MODE[0])}`]] },
  ...Object.fromEntries(M.ROW.map((k, i) => [`ph${i}`, { text: "一个乐句，其旋律画成一条线（越高表示音高越高），其终止式是末尾的标签。它的字母把它的旋律与其他乐句相比较。", facts: () => [['letter', M.ROW_L[i]], ['cadence', M.CAD_NAME[M.cadence(k)]], ['chords', M.PHRASES[k].chords.join(' ')]] }])),
  parallel: { text: "一个平行乐段：前句以半终止结束，后句以同样的方式开始，以完全真终止结束。", facts: ph(M.PARALLEL, M.letters(M.PARALLEL)) },
  contrasting: { text: "一个对比乐段：终止式相同，但后句有新的旋律。", facts: ph(M.CONTRAST, M.letters(M.CONTRAST)) },
  group: { text: "三个彼此相属的乐句，只有最后一个终止式是完满的：这是乐句组，不是乐段。", facts: ph(M.GROUP, M.GROUP_L) },
  song: { text: "一种歌曲曲式：引子、主歌和副歌各两次（中间有间奏）、桥段、最后一次副歌和尾声。副歌（蓝色）以相同的歌词和音乐回来。", facts: s => { const a = M.sectionAt(M.SONG, M.U(s, 'form')); return [['now', M.SONG[a.i][0]], ['measures', `${M.SONG[a.i][1]}`], ['total', `${M.bars(M.SONG)} measures`]]; } },
  piece: { text: "一首两段式乐曲：A，以小尾声收束；一个对比的 B；再现 A，以结束全曲的尾声收束。", facts: s => { const a = M.sectionAt(M.PIECE, M.U(s, 'form')); return [['now', M.PIECE[a.i][0]], ['measures', `${M.PIECE[a.i][1]}`], ['total', `${M.bars(M.PIECE)} measures`]]; } },
};

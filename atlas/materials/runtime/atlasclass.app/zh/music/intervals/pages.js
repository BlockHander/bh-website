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
    kicker: "第 2 章", title: "音乐基础 II", sub: "小调、音程、旋律、音色、织体与节奏手法",
    body: `
      <p class="lede">第 1 章用全音和半音构建了大调音阶。本章加入小调式，精确地量出任意两个音高之间的距离，然后去听音乐是如何构成的：它的旋律、乐器、层次，以及与节拍相抗衡的节奏。</p>
      <p>图中奏出一段短小的 D 小调旋律。从一个音到下一个音的每一次移动都是一个<b>音程</b>，以它的度数和性质命名：${M.OPEN_IV.slice(0, 3).map(iv => `${iv} (${M.longIv(iv)})`).join(', ')}等等。</p>
      ${score({ clef: 'treble', key: M.MINOR_KEY, time: '4/4', notes: `${q(M.OPEN_MEL.slice(0, 4))} | ${q(M.OPEN_MEL.slice(4, 8))} | ${M.OPEN_MEL[8]}h ${M.OPEN_MEL[9]}h`, over: ['', ...M.OPEN_IV], play: true, bpm: 96, label: "一段 D 小调旋律，每对音之间的音程写在上方" })}
      <p>本章涵盖小调音阶与调、调与调之间的关系、其他音阶、音程及其转位、移调乐器、音色、旋律、织体，以及切分和赫米奥拉等节奏手法。考试既要你读，也要你听辨这些内容，所以每个例子都会播放。</p>`,
    cam: { target: [ST.open + 0.4, 2.2, 0], az: -6, el: 16, dist: 56 }, lit: 'omel', look: {}, scene: 'open',
    fig: "一段旋律，逐个音程来看",
  },
  {
    kicker: '2.1', title: "自然小调音阶", sub: "W H W W H W W；小调的调号",
    body: `
      <p class="lede">小调音阶从主音到其八度共八个音，像大调音阶一样每个字母用一次，但级进的模式不同。它的基本形式是<b>自然小调</b>音阶。</p>
      ${tex(ws(nat).join('\\;'))}
      <p>它的半音位于${deg(2)}与${deg(3)}之间，以及${deg(5)}与${deg(6)}之间。与同主音的大调音阶相比，自然小调把${degs(lowered)}降低半音：D 大调有${dMaj.map(sh).join(' ')}；D 小调有${nat.map(sh).join(' ')}。</p>
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(nat), under: nat.map((_, i) => `${i % 7 + 1}`), play: true, bpm: 120, label: "D 自然小调音阶，调号中有一个降号" })}
      <p>音级保持原来的名称（主音、上主音、中音……），只有一处改变：在自然小调中，${deg(7)}在主音下方一个全音，所以它是<b>下主音</b>，不是导音。</p>
      <p>每个小调使用其自然小调音阶所需的调号：D 小调有${M.sigText('d')}（B♭），C 小调有${M.sigText('c')}，E 小调有${M.sigText('e')}。来听听降低的${deg(3)}带来的差别：</p>
      ${listen(`${q(dMaj.slice(0, 5))} D4h`, { bpm: 110, text: "D 大调：1 2 3 4 5 1" })} ${listen(`${q(nat.slice(0, 5))} D4h`, { bpm: 110, text: "D 小调：1 2 3 4 5 1" })}`,
    cam: { target: [ST.minor, 1.8, 0], az: -4, el: 16, dist: 66 }, lit: 'mscale', look: {}, scene: 'minor',
    fig: "D 小调的三种形式",
  },
  {
    kicker: '2.1', title: "和声小调与旋律小调", sub: "升高 7̂，以及 6̂ 和 7̂，以得到导音",
    body: `
      <p class="lede">小调的音乐常常借用大调音阶的导音。自然小调的两种变化形式就是这样做的，旋律会用到全部三种形式。</p>
      <ul>
        <li><b>和声小调</b>把${deg(7)}升高半音（D 小调中，C 变为 C♯）。升高后的${deg(7)}是导音，在主音下方${M.longIv(M.LT('harmonic'))}。在${deg(6)}与${deg(7)}之间它留下一个<b>增二度</b>（B♭–C♯，${M.halfSteps('Bb4', 'C#5')} 个半音），这是该音阶的特有音响。</li>
        <li><b>旋律小调</b>上行时同时升高${deg(6)}和${deg(7)}（B♮ 和 C♯），抹平增二度；下行时回到自然小调（C♮、B♭），因为下行的线条不需要导音。</li>
      </ul>
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(harm), under: ws(harm).concat('').map((w, i) => i ? ws(harm)[i - 1] : ''), play: true, bpm: 120, label: "D 和声小调及其音程；B 降与 C 升之间有一个增二度" })}
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(M.formNotes('melodic')), play: true, bpm: 132, label: "D 旋律小调：上行用 B 还原和 C 升，下行用 C 还原和 B 降" })}
      <p>升高的音在乐谱中写成临时记号；调号仍是自然小调的调号。图中以三种形式上行、下行地演奏 D 小调，升高的音为蓝色。</p>
      ${tbl(['form', 'up', 'down'], [['natural', T.scale(M.MINOR_TONIC, 'natural').map(sh).join(' '), "相同"], ['harmonic', harm.map(sh).join(' '), "相同"], ['melodic', mel.map(sh).join(' '), nat.slice().reverse().map(sh).join(' ')]])}`,
    cam: { target: [ST.minor + 0.6, 1.2, 0.6], az: 6, el: 24, dist: 58 }, lit: 'mkb', look: {}, scene: 'minor',
    fig: "自然、和声、旋律",
  },
  {
    kicker: '2.2', title: "关系大小调", sub: "一个调号，一个大调和一个小调",
    body: `
      <p class="lede">每个调号对应两个调：一个大调和它的<b>关系小调</b>。它们共享全部七个音，但主音不同。D 大调和 B 小调都有两个升号；它们的主音分别是 D 和 B。</p>
      <p>关系小调的主音是大调音阶的${deg(6)}，在大调主音下方一个小三度。图中先奏 G 大调，再奏 E 小调：同样的七个键，一个升号，但主音不同。</p>
      ${score({ clef: 'treble', key: M.REL_MAJOR, time: '4/4', notes: "G4q B4q D5q B4q | C5q A4q F#4q A4q | G4h. rq", play: true, bpm: 100, label: "G 大调的一个乐句：一个升号，结束于 G" })}
      ${score({ clef: 'treble', key: M.REL_MINOR, time: '4/4', notes: "E4q G4q B4q G4q | A4q F#4q D#4q F#4q | E4h. rq", play: true, bpm: 100, label: "E 小调的一个乐句：同样的一个升号，升高的 D 升，结束于 E" })}
      <p>因此仅凭调号不能确定调。要看音乐在哪里落定，尤其是第一个和最后一个音与和弦，并留意小调中升高的${deg(7)}：在只有一个升号的乐曲中出现 D♯，说明是 E 小调。</p>
      ${tbl(['signature', ...[0, 1, 2, 3, 4].map(n => n ? `${n}♯` : 'none'), ...[1, 2, 3, 4].map(n => `${n}♭`)], [['major', ...[0, 1, 2, 3, 4, -1, -2, -3, -4].map(n => sh(T.fromCount(n) + '4'))], ["关系小调", ...[0, 1, 2, 3, 4, -1, -2, -3, -4].map(n => sh(T.key(T.fromCount(n, 'minor')).tonic + '4').toLowerCase())]])}
      <p>小调的调号写法与其关系大调完全相同：C 小调有三个降号，F♯ 小调有三个升号。</p>
      ${score({ clef: 'bass', key: 'c', notes: q(T.keyScale('c', 'natural', 2).slice(0, 5)) + ' C3h', play: true, bpm: 110, label: "低音谱号中的 C 小调：三个降号" })}
      <p>大调和小调是一个调的两种<b>调式</b>。从 G 大调到 G 小调是<b>调式变换</b>；转到关系小调则是转调。在考试的听辨部分，可能会问音乐是否从大调转到了它的关系小调，但不会要求说出调名。</p>`,
    cam: { target: [ST.relative - 0.4, 1.4, 0], az: -4, el: 12, dist: 56 }, lit: 'rmin', look: {}, scene: 'relative',
    fig: "两个调，一个调号",
  },
  {
    kicker: '2.3', title: "调的关系", sub: "同主音调、近关系调、远关系调",
    body: `
      <p class="lede">音乐转入新调时，新调与原调的关系决定它显得走了多远。调号会告诉你。</p>
      <ul>
        <li><b>同主音调</b>（平行调）主音相同但调号不同：D 大调（${M.sigText('D')}）和 D 小调（${M.sigText('d')}）。</li>
        <li><b>近关系调</b>的调号与原调相差不超过一个变音记号。D 大调的是：${M.closeOf('D').map(kn).join(', ')}。这些是音乐最常转入的调。关系调总是其中之一。</li>
        <li><b>远关系调</b>相差超过一个变音记号。同主音调总是远关系调：D 大调到 D 小调相差三个变音记号。</li>
      </ul>
      <p>找出近关系调的第二种方法：它们是主和弦为原调的大三和弦与小三和弦的那些调。在 D 大调中，它们建立在${M.CLOSE_DEG.map(c => `${deg(c.d)} (${kn(c.key)})`).join(', ')}上。</p>
      ${tbl(["从 D 大调到", 'signature', 'difference', 'relationship'], M.TARGETS.map(t => { const r = M.relation(M.HOME, t); return [kn(t), M.sigText(t), `${r.d}`, `${r.kind ? r.kind + ', ' : ''}${r.close ? 'closely' : 'distantly'} related`]; }))}
      <p>图中，大调按调号顺序排在上面，关系小调在下面；D 大调为蓝色，阴影带中是与之相差不超过一个变音记号的所有调。小调的方法相同：A 小调的近关系调是${M.closeOf('a').map(kn).join(', ')}。</p>
      ${listen(`D4q F#4q A4q D5q A4q F#4q D4h ${q(['D4', 'F4', 'A4', 'D5', 'A4', 'F4'])} D4h`, { bpm: 120, text: "先 D 大调，后 D 小调：调式变换" })}`,
    cam: { target: [ST.related - 0.6, 0.0, 0], az: -2, el: 6, dist: 54 }, lit: 'rtiles', look: {}, scene: 'related',
    fig: "D 大调周围的调",
  },
  {
    kicker: '2.4', title: "其他音阶", sub: "半音阶、全音阶、五声音阶",
    body: `
      <p class="lede">除了大调和小调，还有三种音阶常常用于旋律。</p>
      <ul>
        <li><b>半音阶</b>有全部 12 个音高，每个与下一个相隔半音。上行通常用升号拼写，下行用降号拼写。</li>
        <li><b>全音阶</b>有 6 个音，每个与下一个相隔一个全音。没有半音，没有哪个音听起来像主音，所以音乐显得飘浮。</li>
        <li><b>五声音阶</b>有 5 个音高，取自大调或小调音阶。<b>大调五声音阶</b>是大调音阶的${degs([1, 2, 3, 5, 6])}；<b>小调五声音阶</b>是自然小调的${degs([1, 3, 4, 5, 7])}。没有半音，它是许多民间曲调所用的音阶。钢琴的黑键就是其中一种：${T.scale('Gb4', 'pentatonic').slice(0, 5).map(sh).join(' ')}。</li>
      </ul>
      ${M.OTHER.map(o => score({ clef: 'treble', notes: q(o.notes, 'e'), beam: false, play: true, bpm: 132, label: `C 上的${o.title.toLowerCase()}音阶` }) + `<p style="margin-top:-6px"><b>${o.title}</b> on C: ${o.notes.slice(0, -1).map(sh).join(' ')} (${ws(o.notes).join(' ')})</p>`).join('')}`,
    cam: { target: [ST.scales - 0.2, 1.8, 0], az: -4, el: 16, dist: 50 }, lit: 'oscale', look: {}, scene: 'scales',
    fig: "C 上的另外四种音阶",
  },
  {
    kicker: '2.5', title: "音程的度数与性质", sub: "数字母；数半音",
    body: `
      <p class="lede"><b>音程</b>是两个音高之间的距离，以它的<b>度数</b>（二度、三度、五度……）和<b>性质</b>（纯、大、小、增或减）命名：大二度，减七度。</p>
      <p><b>度数</b>：从下方的音到上方的音数字母名称，两端都算。C 到 E 是 C、D、E：三度，不管有什么变音记号。图中的蓝点数出了线和间。</p>
      <p><b>性质</b>：数半音。同度、四度、五度和八度是<b>纯</b>音程；二度、三度、六度和七度是<b>大</b>或<b>小</b>音程（小的比大的少半音）。比纯或大音程多半音的是<b>增</b>音程；比纯或小音程少半音的是<b>减</b>音程。</p>
      ${tbl(['notes', 'interval', 'name', 'letters', "半音"], IV.map(ivRow))}
      <p>一个捷径：下方音所在大调音阶的每个音，到下方音都是大或纯音程（C 到${T.scale('C4').slice(1).map(sh).join(', ')}：${M.MAJOR_ABOVE.slice(1).join(', ')}）。把上方的音与音阶比较，再作调整。</p>
      ${score({ clef: 'treble', notes: IV.map(v => `[${M.IVL_LOW} ${v.hi}]h`).join(' '), over: IV.map(v => v.iv), play: true, bpm: 100, label: "中央 C 之上的 13 个音程，从小二度到八度" })}
      <p>有些音程有自己的名称：<b>同度</b>（或一度），两个音在同一音高；以及<b>三全音</b>，6 个半音，即增四度或减五度。这两个是<b>等音程</b>：听起来相同但拼写不同。D 到 G♯ 是${M.longIv(M.ivName('D4', 'G#4'))}；D 到 A♭ 是${M.longIv(M.ivName('D4', 'Ab4'))}。</p>`,
    cam: { target: [ST.ivl - 0.4, 1.2, 0], az: -4, el: 14, dist: 46 }, lit: 'istaff', look: {}, scene: 'ivl',
    fig: "C 之上的度数与性质",
  },
  {
    kicker: '2.5', title: "和声音程与旋律音程；协和", sub: "同时或依次；级进与跳进；稳定与不稳定",
    body: `
      <p class="lede"><b>和声音程</b>把两个音同时奏响；<b>旋律音程</b>把它们一个接一个奏响。</p>
      ${score({ clef: 'treble', notes: "C4h E4h [C4 E4]w", under: ['melodic', '', 'harmonic'], play: true, bpm: 80, label: "一个大三度，先旋律后和声" })}
      <p>旋律音程有两种：<b>级进</b>移到下一个字母名称（C 上行到 D），<b>跳进</b>则是更大的移动（C 上行到 E）。</p>
      <p><b>协和</b>音程是稳定的：没有自然的运动倾向。<b>不协和</b>音程不稳定，倾向于运动，即<b>解决</b>到更稳定的音响。</p>
      ${tbl(['', 'intervals'], [["纯协和音程", "同度、纯五度、八度"], ["不完全协和音程", "大三度、小三度与大六度、小六度"], ['dissonances', "二度、七度、增音程和减音程（三全音）"], ['depends', "纯四度：在低音之上是不协和的，在上方声部之间是协和的"]])}
      <p>三全音显示了不协和音的牵引力。图中，减五度（${M.RESOLVE[0].from.map(sh).join('–')}）<b>向内</b>解决，每个音移动半音，成为三度（${M.RESOLVE[0].to.map(sh).join('–')}）；它的转位增四度（${M.RESOLVE[1].from.map(sh).join('–')}）则<b>向外</b>解决为六度（${M.RESOLVE[1].to.map(sh).join('–')}）。</p>
      ${score({ clef: 'treble', notes: M.RESOLVE.flatMap(r => [`[${r.from.join(' ')}]h!`, `[${r.to.join(' ')}]h~`]).join(' '), under: M.RESOLVE.flatMap(r => [M.ivName(...r.from), M.ivName(...r.to)]), play: true, bpm: 60, label: "减五度向内解决为大三度；增四度向外解决为小六度" })}`,
    cam: { target: [ST.conso, 1.0, 0], az: -4, el: 14, dist: 52 }, lit: 'cdis', look: {}, scene: 'conso',
    fig: "三全音的解决",
  },
  {
    kicker: '2.6', title: "音程的转位与复合音程", sub: "相加为九的度数；超过八度的音程",
    body: `
      <p class="lede">要把音程<b>转位</b>，就把它的下方音升高一个八度（或把上方音降低一个八度）。音程与它的转位合起来构成一个纯八度。</p>
      <ul>
        <li>度数相加总是<b>九</b>：二度转位成七度，三度成六度，四度成五度。</li>
        <li>性质互换：${M.INV_RULES.map(([a, b]) => a === b ? `<b>${a}</b>仍是${b}` : `<b>${a}</b>变为${b}`).join(', ')}。</li>
      </ul>
      ${tbl(['interval', 'inversion', 'sizes'], M.INV_STAGES.filter(g => g.kind === 'invert').map(g => [`${sh(g.lo)}–${sh(g.hi)}: ${M.longIv(g.iv)}`, `${sh(g.hi)}–${sh(g.lo)}: ${M.longIv(g.inv)}`, `${T.ivl(g.iv).size} + ${T.ivl(g.inv).size} = 9`]))}
      ${score({ clef: 'treble', notes: M.INV_STAGES.filter(g => g.kind === 'invert').map(g => `[${g.lo} ${g.hi}]h [${g.hi} ${T.transpose(g.lo, 'P8')}]h`).join(' | '), over: M.INV_STAGES.filter(g => g.kind === 'invert').flatMap(g => [g.iv, g.inv]), play: true, bpm: 80, label: "中央 C 之上的四个音程及其转位" })}
      <p>转位是为大音程命名的快捷方法：C 到 A 不好数，但它的转位 A 到 C 是小三度，所以 C–A 是大六度。</p>
      <p>不超过一个八度的音程是<b>单音程</b>。再加一个八度，音程就成为<b>复合音程</b>：度数增加七，性质不变。大三度加八度是<b>${M.longIv(M.INV_STAGES[4].inv)}</b>；纯五度加八度是${M.longIv(T.interval('C4', 'G5').name)}；大二度加八度是${M.longIv(T.interval('C4', 'D5').name)}。复合音程含有与其单音程相同的音级，只是在不同的八度，所以两者听起来很相似。</p>
      ${score({ clef: 'treble', notes: `[${M.COMPOUND.lo} ${M.COMPOUND.hi}]h [${M.COMPOUND.lo} ${T.transpose(M.COMPOUND.hi, 'P8')}]h`, over: [M.INV_STAGES[4].iv, M.INV_STAGES[4].inv], play: true, bpm: 70, label: "中央 C 之上的大三度和大十度" })}`,
    cam: { target: [ST.invert, 3.6, 0], az: -3, el: 8, dist: 50 }, lit: 'inv', look: {}, scene: 'invert',
    fig: "升高一个八度",
  },
  {
    kicker: '2.7', title: "移调乐器", sub: "记谱音高与实际发声（音乐会）音高",
    body: `
      <p class="lede"><b>移调乐器</b>发出的音高与分谱上所写的不同。乐队和管弦乐的总谱中常含有好几种，所以在分析和声之前，必须先把它们的音换算为<b>实际音高</b>（concert pitch）。</p>
      <p>${cl.name.replace('Clarinet', 'clarinet')}发出的音比所写的音低${M.longIv(cl.iv)}：写成${T.show(M.WRITTEN)}，发声为${T.show(cl.sounds)}。要得到实际音高，把每个记谱音按移调的幅度下移；要根据实际音高写出分谱，则把每个音上移。调号也随之移动。</p>
      ${tbl(['instrument', 'sounds', "所写的 C5 发声为"], [...M.TRANSPOSERS.map(t => [`${t.name}（也作${t.also}）`, `低${M.longIv(t.iv)}`, T.show(t.sounds)])])}
      <p>乐器的名称就是它所写 C 的实际音高。有些乐器只按八度移调：${M.OCTAVE_T.slice(0, 3).map(([i, d]) => `${i} sounds ${d}`).join(', ')}。</p>
      <p>降B调单簧管演奏这段实际音高为 C 大调的旋律时，记谱要高一个大二度，写成${kn(T.name(M.toWrite('C4', cl.iv)))}：</p>
      ${score({ clef: 'treble', key: 'C', time: '4/4', notes: M.MT_TUNE, play: true, bpm: 110, timbre: 'clarinet', label: "C 大调实际音高的一段旋律" })}
      ${score({ clef: 'treble', key: T.name(M.toWrite('C4', cl.iv)), time: '4/4', notes: M.transTokens(M.MT_TUNE, cl.iv), label: "同一段旋律为降B调单簧管所写，高一个大二度，在 D 大调中" })}
      ${listen(M.MT_TUNE, { bpm: 110, timbre: 'clarinet', text: "单簧管分谱，按实际发声" })}
      <p>写出的分谱与实际音高的旋律听起来是一样的。考试中总会注明移调关系（例如“降B调单簧管，实际音高比记谱低一个大二度”）；你不必背下来，只需运用，不过按八度移调的乐器（如低音提琴）可能不会标明。</p>`,
    cam: { target: [ST.transpose, 1.6, 0], az: -3, el: 12, dist: 58 }, lit: 'tsound', look: {}, scene: 'transpose',
    fig: "所写的 C，三种发声",
  },
  {
    kicker: '2.8', title: "音色", sub: "声音的色彩；乐器族与合奏形式",
    body: `
      <p class="lede"><b>音色</b>是使长笛和小号在同一音高上听起来不同的特质。它来自声音产生的方式：拉弦、振动的簧片、嗡鸣的嘴唇、被敲击的弦。</p>
      <p>每个有音高的声音都是基音和更高的<b>泛音</b>的混合；这种混合，以及声音如何开始和衰减，构成了音色。图中展示了本书合成器为六种音色所用的配方。它们是<b>合成的近似音色</b>，不是录音：足以听出音色有所不同，但并不是真正管弦乐队的声音。</p>
      <p>${M.TIMBRES.map(tb => listen(M.TIMBRE_TUNE, { bpm: 96, timbre: tb.key, text: tb.name })).join(' ')}</p>
      ${tbl(['family', 'members'], M.FAMILIES.map(([f, m]) => [f, m]))}
      <p><b>管乐器</b>是木管和铜管的合称。<b>节奏组</b>（爵士乐队的核心）由一件和声乐器（如钢琴或吉他）、一件低音乐器（通常是低音提琴）和通常一套鼓组成。在巴洛克时期的<b>通奏低音</b>中，一件和声乐器（常是羽管键琴）和一件低音乐器（如大提琴）提供声音的核心。人声也有音色：由高到低为女高音、女低音、男高音和男低音。</p>
      <p>一些标准的<b>演出形式</b>：弦乐队、弦乐四重奏（两把小提琴、中提琴、大提琴）、SATB 合唱团、铜管五重奏、爵士三重奏、钢琴独奏。</p>
      <p>音色也随<b>音区</b>而变化，音区就是所用的乐器音域部分。它最舒适的音区是它的<b>常用音域</b>（tessitura）；作曲家有时为了效果会用到极端音区。</p>
      ${listen(M.transTokens(M.TIMBRE_TUNE, '-P8'), { bpm: 96, timbre: 'clarinet', text: "单簧管，低音区" })} ${listen(M.TIMBRE_TUNE, { bpm: 96, timbre: 'clarinet', text: "单簧管，中音区" })}`,
    cam: { target: [ST.timbre, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'tclarinet', look: {}, scene: 'timbre',
    fig: "六种音色，逐个泛音来看",
  },
  {
    kicker: '2.9', title: "旋律特征", sub: "轮廓、级进与跳进、音区与音域、动机、歌词配置",
    body: `
      <p class="lede"><b>旋律</b>是音高与节奏的结合：时间中的一连串音高，构成一个音乐陈述。旋律来自音阶和调式，通常由动机和乐句构成。</p>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: M.MELODY.split(' | ').slice(0, 4).join(' | '), label: "G 大调的一段自编旋律，第 1 至 4 小节" })}
      ${score({ clef: 'treble', key: M.MEL_KEY, notes: M.MELODY.split(' | ').slice(4).join(' | '), play: true, bpm: 110, label: "第 5 至 7 小节；“播放”会奏出整段旋律" }).replace(/data-play="[^"]*"/, `data-play="${M.MELODY}"`)}
      <ul>
        <li><b>轮廓</b>是它的形状：音高的起伏。这段旋律在第 3 小节爬升到最高点${T.show(M.MEL_HI)}，然后回落。</li>
        <li><b>级进</b>进行是按级移动；<b>跳进</b>进行是按跳移动。这段旋律以级进为主：${M.STEPS_N}个级进和${M.LEAPS_N}个跳进（图中为蓝色和红色）。</li>
        <li><b>音区</b>指旋律（或其一部分）位置的高低；<b>音域</b>是从最低音到最高音的跨度：这里是${T.show(M.MEL_LO)}到${T.show(M.MEL_HI)}，即${M.longIv(M.MEL_RANGE)}。</li>
        <li><b>动机</b>是反复出现并得到发展的短小想法。第 1 小节（${M.MOTIVE.map(sh).join(' ')}）在第 3 小节高四度重现（${M.MOTIVE_UP.map(sh).join(' ')}），第 5 小节再次出现。动机可以只在音高上发展，只在节奏上发展，或两者都发展。</li>
      </ul>
      <p>声乐作品中，歌词配在旋律上。每个音节一个音是<b>音节式</b>；一个音节上有多个音是<b>花唱式</b>（melismatic），每一段这样的乐句称为<b>花腔</b>（melisma）。</p>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: "G4q A4q B4q G4q | D5h B4h", under: ["演唱", 'we', 'a', 'new', 'song', 'now'], play: true, bpm: 100, label: "音节式：每个音节一个音" })}
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: "G4e A4e B4e C5e D5e C5e B4e A4e | B4h G4h", under: ['Glo—', '', '', '', '', '', '', '', 'ri-', 'a'], play: true, bpm: 100, label: "花唱式：Glo 这个音节上有八个音" })}`,
    cam: { target: [ST.melody + 1.0, 0.6, 0], az: -3, el: 4, dist: 62 }, lit: 'mel', look: {}, scene: 'melody',
    fig: "轮廓、级进与跳进",
  },
  {
    kicker: '2.10', title: "旋律的移调", sub: "同一首曲调在新的音高层级上",
    body: `
      <p class="lede">把旋律<b>移调</b>，就是把它移到新的音高层级，同时保持音程和节奏不变。它是同一首曲调，更高或更低，通常在一个新的调上。</p>
      <p>把一段 C 大调旋律上移一个全音（大二度），就是 D 大调：</p>
      ${score({ clef: 'treble', key: M.MT_KEY, time: '4/4', notes: M.MT_TUNE, play: true, bpm: 110, label: "一段 C 大调旋律" })}
      ${score({ clef: 'treble', key: M.MT_KEY2, time: '4/4', notes: M.MT_UP, play: true, bpm: 110, label: "同一旋律上移大二度，移到 D 大调" })}
      <p>相邻音之间的每个音程都没有改变（${M.MT_IVS.join(', ')}），所以这首曲调仍能辨认出是同一首。</p>
      <p>一个可靠的方法：</p>
      <ol>
        <li>写出新的调号（从 C 上行大二度：${kn(M.MT_KEY2)}、${M.sigText(M.MT_KEY2)}）。</li>
        <li>把每个音移动相同数量的字母名称（二度：上移一个字母），保持节奏。</li>
        <li>检查每个变音记号：原曲中升高的音，在副本中也升高。C 调中的${sh('F#4')}在 D 调中变成${sh(T.transpose('F#4', M.MT_IV))}。</li>
      </ol>
      <p>同一旋律下移小三度，就是${kn(T.name(T.transpose('C4', '-m3')))}：</p>
      ${score({ clef: 'treble', key: T.name(T.transpose('C4', '-m3')), time: '4/4', notes: M.transTokens(M.MT_TUNE, '-m3'), play: true, bpm: 110, label: "旋律下移小三度，移到 A 大调" })}`,
    cam: { target: [ST.mtrans + 0.6, 3.2, 0], az: -3, el: 8, dist: 54 }, lit: 'td', look: {}, scene: 'mtrans',
    fig: "上移一个全音",
  },
  {
    kicker: '2.11', title: "织体的类型", sub: "单声部、主调、复调、支声",
    body: `
      <p class="lede"><b>织体</b>是音乐的各个层次如何结合成一个声音。它取决于有多少条线、是什么样的线，以及它们如何配合；音色、音符的疏密与间距，以及所涵盖的音域也影响织体。</p>
      <ul>
        <li><b>单声部音乐</b>：单独一条旋律线，独奏，或以同度或八度加倍。</li>
        <li><b>主调音乐</b>：一条旋律由和弦支撑。在<b>和弦式主调</b>中，每个声部以相同节奏运动，如圣咏；在<b>旋律加伴奏</b>中，和弦在曲调之下按自己的模式运动。</li>
        <li><b>复调音乐</b>：同时有两条或更多独立的旋律线。当各条线轮流采用同一个想法时是<b>模仿</b>的，否则是<b>非模仿</b>的。创作复调音乐，以及由此产生的织体，称为<b>对位</b>（contrapuntal）。</li>
        <li><b>支声音乐</b>：两位或更多演奏者同时演奏同一旋律的不同版本，其中一个可能加了装饰。</li>
      </ul>
      <p>这些术语有名词和形容词两种形式：homophony 是主调音乐，homophonic passage 是主调乐段。<b>卡农</b>是贯穿始终的严格模仿；<b>呼应</b>（call and response）是领唱者的乐句与群体的应答交替出现。</p>
      ${M.TEXTURES.map(x => score({ staves: x.voices.length === 3 ? [{ clef: 'treble', voices: [{ notes: x.voices[0], stem: 'up' }, { notes: x.voices[1], stem: 'down' }] }, { clef: 'bass', voices: [{ notes: x.voices[2] }] }] : [{ clef: 'treble', voices: x.voices.map((v, i) => ({ notes: v, stem: x.voices.length > 1 ? (i ? 'down' : 'up') : 'auto' })) }], time: '4/4', play: true, bpm: 100, label: `${x.name}: ${x.sub}` }) + `<p style="margin-top:-6px"><b>${x.name}</b>: ${x.sub}</p>`).join('')}`,
    cam: { target: [ST.texture - 0.6, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'xhomo', look: {}, scene: 'texture',
    fig: "一首曲调，四种织体",
  },
  {
    kicker: '2.12', title: "织体手法", sub: "阿尔贝蒂低音、行走低音、固定音型、模仿等",
    body: `
      <p class="lede">除了类型之外，织体还要用构成它的手法来描述。</p>
      <ul>
        <li><b>阿尔贝蒂低音</b>：把每个和弦分解成低、高、中、高的模式的伴奏，常见于古典时期的键盘音乐。</li>
        <li><b>行走低音</b>：由平稳、均匀的音符（通常是四分音符）构成的低音线，多为级进，典型见于爵士乐和许多巴洛克音乐。</li>
        <li><b>固定音型</b>：一个短小的模式反复出现，常在低音。</li>
        <li><b>模仿</b>：一个声部重复另一个声部刚陈述过的想法；<b>卡农</b>则一直保持下去。<b>对旋律</b>是与主旋律相对置的第二条旋律。</li>
        <li><b>加倍</b>：两个声部演奏同一条线，同度或八度。<b>Solo</b> 是一位演奏者；<b>soli</b> 是一个声部作为突出的组一起演奏；<b>tutti</b> 是全体。<b>伴奏</b>是支撑旋律的材料。</li>
      </ul>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[0].voices[0] }] }, { clef: 'treble', voices: [{ notes: M.DEVICES[0].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "阿尔贝蒂低音：旋律之下的 C G E G" })}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[1].voices[0] }] }, { clef: 'bass', voices: [{ notes: M.DEVICES[1].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "持续和弦之下四分音符的行走低音" })}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[2].voices[0] }] }, { clef: 'bass', voices: [{ notes: M.DEVICES[2].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "固定音型：同一个一小节的低音音型出现两次" })}
      <p>法国民歌轮唱曲<i>《雅克兄弟》</i>是一首卡农：第二声部晚一小节进入，唱同样的曲调。</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[3].voices[0] }] }, { clef: 'treble', voices: [{ notes: M.DEVICES[3].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "《雅克兄弟》作为卡农：第二声部晚一小节进入，低一个八度" })}`,
    cam: { target: [ST.devices - 0.6, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'dalb', look: {}, scene: 'devices',
    fig: "四种织体手法",
  },
  {
    kicker: '2.13', title: "切分、赫米奥拉与复节奏", sub: "与节拍相抗衡的节奏",
    body: `
      <p class="lede">有些节奏手法通过挑战节拍的规律性来使音乐生动。</p>
      <p><b>切分</b>把重音放在弱拍或拍子的弱的部分。</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5e G4q> G4q> G4q> C5e | C5q G4e> G4q> G4e> C5q", play: true, bpm: 96, label: "切分：从拍点之外开始的重音音符" })}
      <p><b>赫米奥拉</b>是节奏与节拍中任何 3 比 2 的安排：三个相等的音占两个音的时间，或两个音占三个音的时间。它通常表现为</p>
      <ul>
        <li>三拍子的两个小节，重音按强-弱、强-弱、强-弱，而不是强-弱-弱、强-弱-弱（横跨两小节 3/4 的三个二分音符：图中的第二行），常出现在终止之前；或</li>
        <li>复二拍子（6/8）的小节紧挨着听起来像单三拍子（3/4）的小节，八分音符的脉动保持不变。</li>
      </ul>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q | C5h> A4q_ | A4q F4h> | G4h.", play: true, bpm: 100, label: "两小节 3/4，然后是赫米奥拉：横跨两小节的三个二分音符" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e> G4e G4e C5e> G4e G4e | C5e> G4e C5e> G4e C5e> G4e", play: true, bpm: 180, label: "六个八分音符，先分成两组三个，再分成三组两个" })}
      <p>如果两种划分不是依次出现而是同时听到，就构成<b>复节奏</b>（或<b>交叉节奏</b>）：同时出现两种或更多互不衍生、也不植根于同一拍子的节奏。三对二是最常见的。</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: "C5q3 C5q3 C5q3 | C5q3 C5q3 C5q3" }] }, { clef: 'bass', voices: [{ notes: "C3q C3q | C3q C3q" }] }], time: '2/4', play: true, bpm: 72, label: "三对二：四分音符三连音对四分音符" })}`,
    cam: { target: [ST.hemiola - 0.6, -0.4, 0], az: -2, el: 4, dist: 56 }, lit: 'hhem', look: {}, scene: 'hemiola',
    fig: "与节拍相抗衡的重音",
  },
  {
    kicker: '2.13', title: "重音、弱起与延长记号；不规则节奏", sub: "时值重音、弱起、延长记号、借用划分、不对称与变换拍子",
    body: `
      <p class="lede">还有三种手法影响节奏的感觉。</p>
      <ul>
        <li><b>时值重音</b>（agogic accent）是一个音仅仅因为比周围的音更长而获得的强调。</li>
        <li><b>弱起</b>（anacrusis，pickup）是乐句第一个强拍之前的一个或几个音。</li>
        <li>音符或休止符上方的<b>延长记号</b>（𝄐）表示将它保持得比其时值更长。</li>
      </ul>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '3/4', notes: "D4q | G4q G4e A4e B4q | A4h. | B4e C5e D5h | G4h.^", play: true, bpm: 100, label: "一段以一拍弱起开始的旋律，长音作为时值重音，结束于延长记号" })}
      <p>拍子本身可以被不规则地划分或分组：</p>
      <ul>
        <li><b>借用划分</b>：在单拍子中使用复拍子的划分，三个音占两个音的时间（<b>三连音</b>）；或在复拍子中使用单拍子的划分，两个音占三个音的时间（<b>二连音</b>）。整拍也可以借用：三个四分音符三连音占两个四分音符的时间。把拍子分成五份、七份等称为<b>不规则划分</b>。</li>
        <li>在<b>对称拍子</b>中，重音在脉动的每一层级上有规律地重复。<b>不对称</b>（不规则）拍子的拍子长度不等：5/8 把它的八分音符分为 3 + 2 或 2 + 3。</li>
        <li>拍号经常变化，例如先是一个 3/4 小节，再是一个 4/4 小节，就构成<b>变换</b>（混合）拍子。</li>
      </ul>
      ${score({ clef: 'treble', time: '2/4', notes: "C5e G4e C5e3 G4e3 G4e3 | C5e3 G4e3 G4e3 C5q", play: true, bpm: 72, label: "借用到 2/4 中的三连音" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e G4e G4e C5e. G4e. | C5q. C5q.", play: true, bpm: 150, label: "借用到 6/8 中的二连音：两个附点八分音符占三个八分音符的时间" })}
      ${score({ clef: 'treble', time: '5/8', notes: "C5e> G4e G4e C5e> G4e | C5e> G4e G4e C5e> G4e", beam: false, play: true, bpm: 200, label: "五八拍，分为三加二" })}`,
    cam: { target: [ST.irregular - 0.6, -0.4, 0], az: -2, el: 4, dist: 56 }, lit: 'q58', look: {}, scene: 'irregular',
    fig: "不规则的拍子",
  },
];

export const PLATES = {
  okb: { text: "一个八度有 12 个键：每个键与相邻的键相隔半音，所以音程的半音数可以逐键数出。", facts: () => [["所示音域", "C4 至 E5"], ["每个八度的半音数", '12']] },
  omel: { text: "一段 D 小调的自编旋律，使用了和声小调升高的导音（C♯）。", facts: s => { const a = M.openAt(s); return [['now', a.k >= 0 ? T.show(M.OPEN_MEL[a.k]) : 'rest'], ['key', kn(M.MINOR_KEY)], ['signature', M.sigText(M.MINOR_KEY)]]; } },
  oiv: { text: "音程表示从一个音到下一个音的距离：度数由字母名称决定，性质由半音数决定。", facts: s => { const a = M.openAt(s); return a.k > 0 ? [['from', T.show(M.OPEN_MEL[a.k - 1])], ['to', T.show(M.OPEN_MEL[a.k])], ['interval', M.longIv(M.OPEN_IV[a.k - 1])], ["半音", `${Math.abs(M.halfSteps(M.OPEN_MEL[a.k - 1], M.OPEN_MEL[a.k]))}`]] : [['intervals', M.OPEN_IV.join(' ')]]; } },
  mscale: { text: "三种形式的 D 小调。自然小调保持调号中的音；和声小调升高 7̂（C♯）；旋律小调上行时升高 6̂ 和 7̂（B♮、C♯），下行时回到自然小调。", facts: s => { const a = M.minorAt(s), f = M.MINOR_SHOW[a.f]; return [['form', M.FORMS[a.f]], ['note', a.k >= 0 ? T.show(f.notes[a.k]) : 'rest'], ["上行的 6̂ 和 7̂", M.sixSeven(M.FORMS[a.f]).map(sh).join(', ')], ["7̂ 到 1̂", M.longIv(M.LT(M.FORMS[a.f]))]]; } },
  mkb: { text: "和声小调与旋律小调中升高的音为蓝色：B♮ 和 C♯。升高的 7̂ 是导音，在主音下方半音。", facts: () => [["自然 6̂、7̂", M.sixSeven('natural').map(sh).join(', ')], ["升高的 6̂、7̂", M.sixSeven('melodic').map(sh).join(', ')], ["B♭ 到 C♯", M.longIv(M.ivName('Bb4', 'C#5'))]] },
  rmaj: { text: "G 大调：一个升号，F♯；主音是 G。", facts: () => [['scale', M.REL_SCALES[0].map(sh).join(' ')], ['signature', M.sigText(M.REL_MAJOR)]] },
  rmin: { text: "E 小调，G 大调的关系小调：同样的一个升号，主音是 E，在 G 下方一个小三度。", facts: () => [['scale', M.REL_SCALES[1].map(sh).join(' ')], ['signature', M.sigText(M.REL_MINOR)], ["G 下行到 E", M.longIv(M.ivName('E4', 'G4'))]] },
  rkb: { text: "两个音阶使用同样的七个键；只有主音，即音乐停靠的位置，不同。", facts: s => { const a = M.relAt(s); return [['playing', kn(a.h ? M.REL_MINOR : M.REL_MAJOR)], ['note', a.k >= 0 ? T.show(M.REL_SCALES[a.h][a.k]) : 'rest']]; } },
  rband: { text: "所有调号与 D 大调相差不超过一个变音记号的调（一个、两个或三个升号），即 D 大调乐段最常转入的调。", facts: () => [["近关系", M.CLOSE.map(kn).join(', ')]] },
  rtiles: { text: "按调号排列的各个调：大调在上，关系小调在下。沿这一行的距离就是变音记号数的差。", facts: s => { const t = M.TARGETS[M.relatedAt(s).k], r = M.relation(M.HOME, t); return [['key', kn(t)], ['signature', M.sigText(t)], ["与 D 大调相差", `${r.d} accidental${r.d === 1 ? '' : 's'}`], ['so', `${r.close ? 'closely' : 'distantly'} related${r.kind ? ` (${r.kind})` : ''}`]]; } },
  rhome: { text: "D 大调，主调：两个升号。它的同主音小调 D 小调有一个降号；它的关系小调 B 小调有两个升号。", facts: () => [['signature', M.sigText(M.HOME)], ['relative', kn(T.relative(M.HOME))], ['parallel', kn(T.parallel(M.HOME))]] },
  oscale: { text: "半音阶：每个半音。全音阶：每个全音。五声音阶：取自大调或小调音阶的五个音，没有半音。", facts: s => { const o = M.OTHER[M.scalesAt(s).k]; return [['scale', o.title], ['notes', `${o.notes.length - 1}`], ['steps', ws(o.notes).join(' ')]]; } },
  skb: { text: "一个八度，C 到 C：12 个半音。", facts: () => [["半音", '12'], ["全音", '6']] },
  istaff: { text: "音程的度数就是字母名称的个数，两个音都算在内：蓝点。变音记号不改变度数。", facts: s => { const v = IV[M.ivlAt(s).k]; return [['notes', `${T.show(M.IVL_LOW)}–${T.show(v.hi)}`], ['letters', `${M.letters(M.IVL_LOW, v.hi)}`], ['interval', M.longIv(v.iv)]]; } },
  ikb: { text: "性质取决于半音数：从下方音到上方音数琴键。", facts: s => { const v = IV[M.ivlAt(s).k]; return [["半音", `${M.halfSteps(M.IVL_LOW, v.hi)}`], ['interval', v.iv]]; } },
  cdis: { text: "三全音（增四度或减五度）是不协和的：不稳定，倾向于解决。每个音移动半音。", facts: () => M.RESOLVE.map(r => [`${r.from.map(sh).join('–')} (${M.ivName(...r.from)})`, `→ ${r.to.map(sh).join('–')} (${M.ivName(...r.to)})`]) },
  ccon: { text: "三度和六度是不完全协和音程：是稳定的音响，不必运动。", facts: () => [['consonant', M.CONSO.join(', ')]] },
  ckb: { text: "每个声部都以半音解决：减五度向内，增四度向外。", facts: s => { const k = M.consoAt(s).k, d = M.RESOLVE.flatMap(r => [r.from, r.to])[k]; return [['now', d.map(sh).join('–')], ['interval', M.longIv(M.ivName(...d))]]; } },
  inv: { text: "转位：下方音升高一个八度。纯音程仍是纯音程，大与小互换，增与减互换，度数相加为九。复合：加一个八度，度数加七。", facts: s => { const g = M.INV_STAGES[M.invAt(s).k]; return [['interval', M.longIv(g.iv)], [g.kind === 'invert' ? 'inversion' : "加一个八度", M.longIv(g.inv)], ["半音", `${T.interval(g.lo, g.hi).semis} → ${g.kind === 'invert' ? 12 - T.interval(g.lo, g.hi).semis : T.interval(g.lo, g.hi).semis + 12}`]]; } },
  twrit: { text: "分谱显示的是记谱音高：演奏者读到并按下的音。", facts: () => [['written', T.show(M.WRITTEN)]] },
  tsound: { text: "实际音高是真正发出的声音：记谱音按乐器的移调幅度下移。", facts: s => { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return [['instrument', t.name], ['written', T.show(M.WRITTEN)], ['sounds', T.show(t.sounds)], ['transposition', `${M.longIv(t.iv)} lower`]]; } },
  tkb: { text: "记谱的键为红色；发声的键为蓝色，在它下方一个移调幅度。", facts: s => { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return [["下行半音数", `${M.halfSteps(t.sounds, M.WRITTEN)}`]]; } },
  ...Object.fromEntries(M.TIMBRES.map(tb => ['t' + tb.key, { text: `本书合成的${tb.name.toLowerCase()}：${tb.p.length}个泛音，相对强度如下，${tb.decay ? "快速起音然后衰减，像被敲击的弦" : "音符持续期间保持满强度"}。这是近似，不是录音。`,
    facts: () => [['family', tb.family], ['partials', `${tb.p.length}`], ['strongest', `partial ${tb.p.indexOf(Math.max(...tb.p)) + 1}`], ['attack', `${(tb.a * 1000).toFixed(0)} ms`]] }])),
  mel: { text: "以音高对时间画出的旋律：它的轮廓。蓝色连线是级进（conjunct），红色是跳进（disjunct）。", facts: s => { const q = M.melodyAt(s), e = M.MEL.find(x => q >= x.t && q < x.t + x.d); return [['now', e ? T.show(e.n) : 'rest'], ['steps', `${M.STEPS_N}`], ['leaps', `${M.LEAPS_N}`], ['range', `${T.show(M.MEL_LO)}–${T.show(M.MEL_HI)}`]]; } },
  mrange: { text: "音域：从最低音到最高音的跨度。", facts: () => [['lowest', T.show(M.MEL_LO)], ['highest', T.show(M.MEL_HI)], ['span', M.longIv(M.MEL_RANGE)]] },
  mmotive: { text: "动机（向上跳进一个四度，然后级进上行）被陈述，高四度重复，然后再陈述一次。", facts: () => [["第 1 小节", M.MOTIVE.map(sh).join(' ')], ["第 3 小节", M.MOTIVE_UP.map(sh).join(' ')], ["移动了", M.longIv(M.ivName(M.MOTIVE[0], M.MOTIVE_UP[0]))]] },
  tc: { text: "C 大调的曲调。", facts: () => [['notes', M.MT_NOTES.map(sh).join(' ')]] },
  td: { text: "上移大二度：每个音高一个字母，调现在是 D 大调，每个音程和节奏都不变。", facts: s => { const a = M.mtransAt(s); return [['notes', M.MT_NOTES2.map(sh).join(' ')], ['intervals', M.MT_IVS.join(' ')], ['now', a.k >= 0 ? T.show((a.h ? M.MT_NOTES2 : M.MT_NOTES)[a.k]) : 'rest']]; } },
  ...Object.fromEntries([...M.TEXTURES, ...M.DEVICES].map(x => [x.key, { text: `${x.name}：${x.sub}。红色是当前发声的旋律，蓝色是其他声部。`, facts: () => [['voices', `${x.voices.length}`], ['notes', `${x.roll.notes.length}`]] }])),
  ...Object.fromEntries(M.HEMIOLA.map(h => [h.key, { text: `${h.name}：${h.sub}。较高的方块是重音。`, facts: () => [['notes', `${h.cells.length}${h.cells2 ? ` against ${h.cells2.length}` : ''}`], ['span', "两小节 3/4"]] }])),
  ...Object.fromEntries(M.IRREG.map(g => [g.key, { text: `${g.name}：${g.sub}。上方：拍子；下方：它们的划分。`, facts: () => [['beats', g.beats.map(b => +b.toFixed(2)).join(' + ') + ' eighths'], ['divisions', `${g.divs.length}`]] }])),
};

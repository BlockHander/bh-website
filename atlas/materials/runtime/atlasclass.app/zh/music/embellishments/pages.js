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
const ex = k => grand(M.G[k], `C 大调中的 ${M.G[k].title}：${M.G[k].ncts.map(n => `${T.show(n.n)} ${n.name}`).join(', ') || "I、IV、V、I 之下持续的 C"}`);
const n0 = k => M.G[k].ncts[0];
// one voice of the harmonic sequence, a bar to each pair
const hv = v => M.HSEQ.map((c, i) => c[v] + 'h' + (i % 2 && i < M.HSEQ.length - 1 ? ' |' : '')).join(' ');
const how = n => `${M.moveWord(n.in)} 进，${M.moveWord(n.out)} 出`;
const cam = (k, dist = 20) => { const [x, y] = cellAt(M.G[k].at); return { target: [x, y + 0.2, 0], az: -3, el: 8, dist }; };
const pair = (a, b, dist = 30) => { const [x1, y1] = cellAt(M.G[a].at), [x2, y2] = cellAt(M.G[b].at); return { target: [(x1 + x2) / 2, (y1 + y2) / 2 + 1.4, 0], az: -3, el: 8, dist }; };
const SUS2 = k => { const S = M.SUS_TYPES.find(x => x.fig === k), [u, l] = [S.up, S.lo];
  const tokU = S.held === 'up' ? `${u[0]}h_ ${u[1]}q! ${u[2]}q` : `${u[0]}h ${u[1]}h`, tokL = S.held === 'up' ? `${l[0]}h ${l[1]}h` : `${l[0]}h_ ${l[1]}q! ${l[2]}q`;
  return grand({ up: tokU, lo: tokL, rn: [[0, S.rn[0]], [2, S.rn[1]]] }, `${S.fig} 挂留音：数字标记 ${S.figs.join(', ')}`, { under: S.held === 'up' ? [S.rn[0], `${S.rn[1]}  ${S.figs[1]}`, `${S.figs[2]}`] : [S.rn[0], `${S.figs[1]}`, `${S.rn[2]}  ${S.figs[2]}`] }); };

export const PAGES = [
  {
    kicker: "第 6 章", title: "装饰音与动机", sub: "和弦外音、挂留音、动机与模进",
    body: `
      <p class="lede">一段只唱和弦内音的旋律，听起来像是磨去了棱角的赞美诗曲调。作曲家用不属于和弦的音来装饰和弦内音：这就是<b>装饰音</b>。</p>
      <p>这里是一段朴素的旋律，在 I–IV–V–I 之上每拍一个和弦内音：</p>
      ${grand({ up: M.OPEN_PLAIN, lo: M.OPEN.lo, rn: M.OPEN.rn }, "C 大调 I、IV、V、I 之上由和弦内音构成的一段朴素旋律")}
      <p>下面是同一段旋律加了装饰，正如图中所奏。红色的音不属于与它同时发声的和弦：</p>
      ${grand(M.OPEN, `加了装饰的旋律：${M.OPEN.ncts.map(n => `${T.show(n.n)} ${n.name}`).join(', ')}`, { bpm: 60 })}
      <p>${sh(M.OPEN.ncts[0].n)}来得早，先于它的和弦出现（<b>先现音</b>）；${sh(M.OPEN.ncts[1].n)}填补两个和弦内音之间的空隙（<b>经过音</b>）；${sh(M.OPEN.ncts[2].n)}被保持到最后的主和弦中，与之冲突后才落定（<b>${M.OPEN.ncts[2].fig} 挂留音</b>）。</p>
      <p>本章按进入和离开的方式为每一种常见的装饰音命名，然后转向构成旋律的各种模式：<b>动机</b>及其变形，以及<b>旋律模进</b>和<b>和声模进</b>。</p>`,
    cam: { target: [ST.open + 0.4, 1.9, 0], az: -4, el: 8, dist: 44 }, lit: 'open', look: { rhythm: 0 }, scene: 'open',
    fig: "一段旋律，三种装饰",
  },
  {
    kicker: '6.1', title: "经过音", sub: "和弦外音；两个和弦内音之间的级进",
    body: `
      <p class="lede"><b>和弦外音</b>（或称非和声音）是与它同时发声的和弦之外的音。大多数按<b>进入</b>方式（来自前一个音）和<b>解决</b>方式（去往后一个音），以及它在节拍中的位置来分类。</p>
      <p><b>经过音</b>（P）填补相隔三度的两个不同和弦内音之间的空隙：级进进入，并<b>沿同一方向</b>级进离开。它可以上行经过，也可以下行经过。</p>
      ${ex('pt')}
      <p>上面的${sh(n0('pt').n)}落在拍子的后半，在两拍之间：它是<b>弱位</b>的，这是常见的类型。把它移到${n0('apt').chord}和弦开始的拍子上，它就成为<b>重拍经过音</b>：不协和音与新和弦同时发声，并在半拍之后解决到其中。</p>
      ${ex('apt')}
      <p>几个相关的词：<b>装饰</b>或<b>华彩</b>（ornament）用来修饰一个音（<b>颤音</b>是该音与其上方音快速交替）；<b>预备</b>是和弦外音之前的那个音，<b>解决</b>是它所去往的和弦内音。</p>
      <p>要在乐谱中找出和弦外音，先说出和弦，再把每个旋律音与它对照。和弦之外的音就是和弦外音；根据它两侧的音来为它命名。</p>`,
    cam: pair('pt', 'apt', 50), lit: 'pt', look: {}, scene: 'nct',
    fig: "经过音，弱位与重拍",
  },
  {
    kicker: '6.1', title: "邻音", sub: "级进离开，再级进回来",
    body: `
      <p class="lede"><b>邻音</b>（N）通过级进离开一个和弦内音，又直接回到它：级进进入，<b>沿相反方向</b>级进离开，因此起止于同一个音高。</p>
      <ul>
        <li><b>上邻音</b>（UN）：和弦内音上方一级。这里${sh(n0('nt').n)}装饰${sh(M.voice(M.G.nt.up)[0].notes[0])}。</li>
        <li><b>下邻音</b>（LN）：下方一级。这里${sh(M.G.nt.ncts[1].n)}。</li>
      </ul>
      ${ex('nt')}
      <p>上面两者都在弱位（拍子的后半），这是常见的情形。<b>重拍邻音</b>则在拍点上发声，并在其后解决。</p>
      <p>在小调中，主音的下邻音通常是升高的导音（A 小调中是 G♯ 而不是 G），在其下方半音。</p>
      ${score({ clef: 'treble', key: 'G', time: '3/4', notes: "G4q A4e! G4e F#4e! G4e | B4q C5e! B4e A4q | G4h.", play: true, bpm: 80, label: "G 大调：G4 周围的上邻音和下邻音，B4 周围的一个上邻音" })}
      <p>经过音和邻音是你会遇到最多的两种，也是考试要求你在自己写的低音线中写出的仅有两种。</p>`,
    cam: cam('nt', 30), lit: 'nt', look: {}, scene: 'nct',
    fig: "上邻音与下邻音",
  },
  {
    kicker: '6.2', title: "写经过音和邻音", sub: "用八分音符为圣咏式低音线增添活力",
    body: `
      <p class="lede">用 18 世纪圣咏风格写低音线时，骨架是四分音符，每拍一个和弦。少量八分音符用作<b>弱位经过音或邻音</b>，可以让它流动起来。</p>
      <p>它们在三个地方听起来最好：</p>
      <ul>
        <li>对着<b>持续的女高音</b>：一个女高音四分音符之下有两个低音八分音符，一个声部动，另一个声部保持。</li>
        <li>与女高音构成<b>平行三度或六度</b>（十度），两个声部一起经过。</li>
        <li>在<b>声部交换</b>中：女高音与低音交换两个和弦内音（I<sup>6</sup> 到 I），各自用经过音填补三度。</li>
      </ul>
      ${grand(M.BASSLINE, "带经过音的低音线：先在持续的 E 之下，然后与女高音声部交换", { bpm: 72 })}
      <p>图中，第 1 小节的低音在持续的女高音${sh(M.voice(M.BASSLINE.up)[0].notes[0])}之下上行${M.voice(M.BASSLINE.lo).slice(0, 5).map(e => sh(e.notes[0])).join('–')}；第 2 小节中低音下行${M.voice(M.BASSLINE.lo).slice(5, 8).map(e => sh(e.notes[0])).join('–')}，而女高音上行${M.voice(M.BASSLINE.up).slice(2, 5).map(e => sh(e.notes[0])).join('–')}：这是声部交换。</p>
      <p>平行十度：经过音一起移动，相隔十度。</p>
      ${grand({ up: "C5e B4e! A4q G4q G4q", lo: "A2e G2e! F2q E2q G2q", rn: [[0, 'vi'], [1, 'IV'], [2, 'I6'], [3, 'V']] }, "女高音与低音中平行十度的经过音", { bpm: 72 })}
      <p>让它们保持弱位（在拍点之外），并检查这些八分音符与女高音是否有平行五度和八度，数的时候要算上拍点上的音和经过音。</p>`,
    cam: { target: [ST.bass, 0.8, 0], az: -3, el: 8, dist: 42 }, lit: 'bassline', look: {}, scene: 'bass',
    fig: "带经过音的低音线",
  },
  {
    kicker: '6.3', title: "倚音与逸音", sub: "一个跳进和一个级进，次序相反",
    body: `
      <p class="lede">有两种和弦外音结合了一个跳进和一个级进。先后次序区分了它们。</p>
      <p><b>倚音</b>（APP）<b>跳进</b>进入，<b>级进</b>解决，通常方向相反。它一般在重拍：落在拍点上，与和弦相冲，并倚向它的解决音。</p>
      ${ex('app')}
      <p>这里${sh(n0('app').n)}在${n0('app').chord}和弦之上跳进，再级进下行到${sh(M.voice(M.G.app.up)[2].notes[0])}。</p>
      <p><b>逸音</b>（ET，或 échappée）正好相反：<b>级进</b>进入，<b>跳进</b>离开，通常方向相反。它一般在弱位，像是从旋律线上轻轻一弹而去。</p>
      ${ex('et')}
      <p>这里${sh(n0('et').n)}从${sh(M.voice(M.G.et.up)[0].notes[0])}级进上行，再跳进下行到${sh(M.voice(M.G.et.up)[2].notes[0])}，这是在终止处装饰${deg(2)}–${deg(1)}的常见方式。</p>
      <p>听那个跳进：是进入不协和音时跳进（倚音），还是离开它时跳进（逸音）。</p>`,
    cam: pair('app', 'et', 50), lit: 'app', look: {}, scene: 'nct',
    fig: "跳进进入或跳进离开",
  },
  {
    kicker: '6.3', title: "先现音与持续音", sub: "来得早；原地不动",
    body: `
      <p class="lede"><b>先现音</b>（ANT）在下一个和弦到来之前，提前奏出该和弦中的一个音。它（通常）级进进入，当和弦赶上来时，以<b>重复同一音高</b>的方式离开。</p>
      ${ex('ant')}
      <p>${sh(n0('ant').n)}在${n0('ant').chord}之上发声（此时它是不协和的），然后在主和弦到来时重复。先现音是弱位的，在终止处非常常见，常常落在主音上。</p>
      <p><b>持续音</b>（PED）是在上方和声变化时保持（或重复）的一个音，其中有些和声并不含有它。它在开始和结束处协和，在中间不协和。持续音最常在低音，落在主音或属音上。</p>
      ${ex('ped')}
      <p>被保持的${sh(M.PEDAL.n)}属于 I 和 IV（C 之上的 F A C），但与${M.PEDAL.against.join(' and ')}冲突。位于上方声部的持续音称为<b>倒持续音</b>。</p>`,
    cam: pair('ant', 'ped', 50), lit: 'ant', look: {}, scene: 'nct',
    fig: "来得早，并被保持",
  },
  {
    kicker: '6.3', title: "和弦外音的分类", sub: "进入、解决、重拍",
    body: `
      <p class="lede">本章的每个和弦外音都可以用三个问题来命名：它如何进入，如何离开，是否落在拍点上？</p>
      ${tbl(["和弦外音", "进入方式", "离开方式", 'usually'], [
        ["经过音（P）", 'step', "级进，方向相同", "弱位（也可能在重拍）"],
        ["邻音（UN、LN）", 'step', "级进，回到同一个音", 'unaccented'],
        ["倚音（APP）", 'leap', "级进，通常方向相反", 'accented'],
        ["逸音（ET）", 'step', "跳进，通常方向相反", 'unaccented'],
        ["先现音（ANT）", "级进（或跳进）", "同音", 'unaccented'],
        ["挂留音（SUS）", "同音（保持）", "级进下行", 'accented'],
        ["延留音（RET）", "同音（保持）", "级进上行", 'accented'],
        ["持续音（PED）", "同音（保持）", "同音", "保持经过多个和弦"],
      ])}
      <p>图中把它们并排摆开；每个例子里，蓝色弧线就是进入与解决。在这些和弦之上的 C 大调中：</p>
      ${tbl(['example', 'note', 'against', 'in', 'out', 'beat'], M.GALLERY.filter(g => !g.pedal).flatMap(g => M.G[g.key].ncts.map(n => [n.name, sh(n.n), n.chord, M.moveWord(n.in), M.moveWord(n.out), n.accented ? 'on' : 'off'])))}
      <p>考试时先看和弦：和弦中的音不是和弦外音，无论它怎样运动。然后看两侧的运动，再看拍点。</p>`,
    cam: { target: [ST.nct, 0.6, 0], az: -2, el: 6, dist: 88 }, lit: 'et', look: {}, scene: 'nct',
    fig: "九种装饰音",
  },
  {
    kicker: '6.4', title: "挂留音", sub: "预备、挂留、解决；4–3、7–6、9–8、2–3",
    body: `
      <p class="lede"><b>挂留音</b>把一个音从一个和弦保持到下一个和弦，在那里它是不协和的，然后级进下行解决。不协和来自另一个声部移动而这个声部不动。</p>
      <ol>
        <li><b>预备</b>：这个音在第一个和弦中作为协和音（和弦内音）发声。</li>
        <li><b>挂留</b>：和弦变化时它被连线或保持；此时它是不协和音，位于强拍。</li>
        <li><b>解决</b>：它级进下行到新和弦的和弦内音。</li>
      </ol>
      <p>挂留音以低音之上的两个音程数字命名：先是不协和音，再是它的解决。四种常见的是：</p>
      ${tbl(['suspension', "数字标记（预备、挂留、解决）", "被挂留的声部"], M.SUS_TYPES.map(S => [S.fig, S.figs.join(', '), S.held === 'up' ? "一个上方声部" : "低音"]))}
      ${SUS2('4–3')} ${SUS2('7–6')}
      ${SUS2('9–8')} ${SUS2('2–3')}
      <p>在 <b>2–3</b> 中，被挂留的是低音声部：低音保持不动，上方声部移动形成二度，然后低音级进下行形成三度。9–8 按九度计算（不是二度），并解决到低音之上的八度；图中依次演示这四种。</p>`,
    cam: { target: [ST.sus, 2.4, 0], az: -3, el: 8, dist: 38 }, lit: 'suspension', look: {}, scene: 'sus',
    fig: "保持、冲突、解决",
  },
  {
    kicker: '6.4', title: "写挂留音", sub: "数字低音、四声部、再击音与连续挂留",
    body: `
      <p class="lede">在数字低音或罗马数字和弦进行中，阿拉伯数字可以要求出现挂留音：低音音符下的 <b>4–3</b> 表示其上方的四度进行到三度，即 4–3 挂留音。</p>
      ${score({ clef: 'bass', time: '4/4', notes: "C3h G2q G2q | C3w", under: ['', '4', '3', ''], play: true, bpm: 66, label: "一条数字低音：G 之下，4 然后 3" })}
      <p>配成四声部后，女高音在 I 之上预备 C，在低音移到 G 时保持它，并在 V 之上解决到 B：</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.SUS_SATB.S, stem: 'up' }, { notes: M.SUS_SATB.A, stem: 'down' }] }, { clef: 'bass', voices: [{ notes: M.SUS_SATB.T, stem: 'up' }, { notes: M.SUS_SATB.B, stem: 'down' }] }],
        time: '4/4', under: ['I', "V  4", '3', 'I'], play: true, bpm: 66, label: "四声部：I，V 带女高音的 4–3 挂留音，I" })}
      <p>写的时候：</p>
      <ul>
        <li>把它作为协和音预备，时值至少与挂留音一样长，位于较弱的拍。</li>
        <li>把挂留音放在较强的拍；<b>级进下行</b>解决。</li>
        <li>不要在另一个声部重复解决音（9–8 中的低音除外），免得在挂留音解决之前就听到它。</li>
      </ul>
      <p><b>再击挂留音</b>把保持的音再次击响，而不是连线。它仍然是挂留音：同样的预备，同样的音高，同样的解决。</p>
      ${grand({ up: M.CHAIN_REART, lo: M.CHAIN.lo, rn: M.CHAIN.rn }, "一串再击的 7–6 挂留音", { bpm: 72 })}
      <p>在<b>连续挂留音</b>中，每一次解决都成为下一次的预备。图中在级进下行的低音之上连续奏出三个 7–6 挂留音：${M.CHAIN.ncts.map(n => `${sh(n.n)} (${n.fig})`).join(', ')}。</p>`,
    cam: { target: [ST.chain, 0.8, 0], az: -3, el: 8, dist: 42 }, lit: 'chain', look: {}, scene: 'chain',
    fig: "一串 7–6 挂留音",
  },
  {
    kicker: '6.4', title: "延留音", sub: "向上解决的挂留音",
    body: `
      <p class="lede"><b>延留音</b>（RET），也称<b>向上解决的挂留音</b>，像挂留音一样预备并保持，但级进<b>上行</b>解决。</p>
      ${ex('ret')}
      <p>这里导音${sh(n0('ret').n)}从 V 保持到 I，成为新低音之上的${n0('ret').fig.split('–')[0]}度，之后才上行到${sh(M.voice(M.G.ret.up)[2].notes[0])}：一个${n0('ret').fig}延留音。图中它位于 4–3 挂留音之下：同样的三步，最后一步方向相反。</p>
      <p>最常见的延留音正是这一种：导音在通往主音的路上被延迟（7–8），或者和弦的三音从下方被延迟（上方声部的 2–3）。</p>
      ${listen(M.playOf(M.G.sus.up, M.G.sus.lo), { bpm: 66, text: "挂留音（向下解决）" })} ${listen(M.playOf(M.G.ret.up, M.G.ret.lo), { bpm: 66, text: "延留音（向上解决）" })}
      <p>在 AP 考试中，你要写挂留音，但只需辨认延留音。</p>`,
    cam: pair('sus', 'ret', 48), lit: 'ret', look: {}, scene: 'nct',
    fig: "向下解决，向上解决",
  },
  {
    kicker: '6.5', title: "动机", sub: "重复、移位、倒影、逆行",
    body: `
      <p class="lede"><b>动机</b>是一个短小的旋律或节奏想法，在乐曲中反复出现并得到发展。乐句由动机构成；作曲家用称为<b>动机</b>（或主题）<b>变形</b>的手法来变化它们。</p>
      <p>图中的动机：两个级进上行和一个下行跳进：</p>
      ${score({ clef: 'treble', time: '2/4', notes: M.MOTIVE, play: true, bpm: 80, label: "动机：C D E，下行到 G" })}
      <p>有些手法只改变音高；有些则同时改变音高和节奏：</p>
      ${tbl(['procedure', "变化的内容", "动机变成"], M.PITCH_SET.map(k => [M.X[k].name, M.X[k].what, M.X[k].ns.map(x => sh(x.n)).join(' ')]))}
      ${score({ clef: 'treble', time: '2/4', notes: M.PITCH_SET.map(k => M.X[k].tokens).join(' | '), under: M.PITCH_SET.flatMap(k => M.X[k].ns.map((_, i) => i ? '' : M.X[k].name.toLowerCase())), play: true, bpm: 80, label: "动机的重复、移位、倒影和逆行" })}
      <p><b>重复</b>是原样再现。<b>移位</b>把每个音移动相同的音程（这里在调内；若立即重复，就形成模进，见 6.6）。<b>旋律倒影</b>把每个音程上下翻转：上行一级变成下行一级。<b>逆行</b>把动机倒着演奏，音高和节奏都倒过来。</p>`,
    cam: { target: [ST.motive - 1, 0.3, 0], az: -3, el: 6, dist: 36 }, lit: 'transformed', look: { rhythm: 0 }, scene: 'motive',
    fig: "变形的动机",
  },
  {
    kicker: '6.5', title: "节奏变形", sub: "增值、减值、片段化、扩展",
    body: `
      <p class="lede">有两种手法只改变节奏。<b>增值</b>拉长每个时值，通常加倍；<b>减值</b>缩短每个时值，通常减半。音高不变。</p>
      ${score({ clef: 'treble', time: '2/4', notes: `${M.X.augmentation.tokens} | ${M.X.diminution.tokens} rq`, play: true, bpm: 80, label: "增值的动机，然后是减值的动机" })}
      <p>另外两种改变它的长度。<b>片段化</b>取动机的一部分（片段）单独发展，常常加以重复；<b>扩展</b>通过添加音符来加长动机，常常加在末尾。</p>
      ${tbl(['procedure', "变化的内容", "动机变成"], M.RHYTHM_SET.map(k => [M.X[k].name, M.X[k].what, M.voice(M.X[k].tokens).map(e => `${sh(e.notes[0])}<sub>${e.d}</sub>`).join(' ')]))}
      ${score({ clef: 'treble', time: '2/4', notes: `${M.X.fragmentation.tokens} | ${M.X.extension.tokens}`, play: true, bpm: 80, label: "动机的片段化，然后是扩展" })}
      <p>上面的时值：<sub>s</sub> 十六分音符，<sub>e</sub> 八分音符，<sub>q</sub> 四分音符，<sub>h</sub> 二分音符。考试时，你会听到或看到一个动机和后面的一段乐句，要说出所用的手法。先查音高（相同、移位、上下颠倒、倒着来），再查节奏（更长、更短），最后查长度（截短、加长）。</p>`,
    cam: { target: [ST.motive - 1, 0.3, 0], az: -3, el: 6, dist: 36 }, lit: 'transformed', look: { rhythm: 1 }, scene: 'motive',
    fig: "更长、更短、截短、扩展",
  },
  {
    kicker: '6.6', title: "旋律模进", sub: "一个片段在另一个音高层级上重复",
    body: `
      <p class="lede"><b>旋律模进</b>是一个旋律片段，紧接着是它的一次或多次移位。移位的音程通常保持不变：下行一级的模进会继续下行一级。</p>
      ${score({ clef: 'treble', time: '3/4', notes: M.SEQ_ALL, under: [...M.SEQ.flatMap((_, k) => M.voice(M.SEQ_SEG).map((e, i) => i ? '' : `${k + 1}`)), '', '', ''], play: true, bpm: 96, label: "一个片段 G F E C，然后同样的片段低一级出现两次，再接一个终止" })}
      <p>这里片段${M.voice(M.SEQ[0]).map(e => sh(e.notes[0])).join(' ')}之后是${M.SEQ.slice(1).map(s => M.voice(s).map(e => sh(e.notes[0])).join(' ')).join(', then ')}：每次陈述都低一级。</p>
      <ul>
        <li>模进通常有两三次陈述，很少更多：再多就开始显得机械。</li>
        <li>在一个调内，音程会随音阶调整（<b>自然音</b>或调性模进：大三度可能变成小三度）。如果每个音程连同临时记号都完全保持，就是<b>真</b>模进。</li>
        <li>模进不是重复：片段必须移到新的音高层级。</li>
      </ul>
      <p>旋律模进常常伴随着和声模进，见下一页。</p>`,
    cam: { target: [ST.mseq, 1.6, 0], az: -3, el: 6, dist: 54 }, lit: 'mseq', look: {}, scene: 'mseq',
    fig: "低一级，两次",
  },
  {
    kicker: '6.7', title: "和声模进", sub: "一个和弦模式在另一个音高层级上重复；下行五度",
    body: `
      <p class="lede"><b>和声模进</b>是一段和弦，紧接着是它的一次或多次移位，同样通常是固定的音程。</p>
      <p>最常见的是<b>下行五度模进</b>（循环进行）：每个根音下行一个五度（或上行一个四度）到下一个。在 C 大调中，I–IV 这一对和弦向下移动一级，共三次：</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: hv(0), stem: 'up' }, { notes: hv(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: hv(2), stem: 'up' }, { notes: hv(3), stem: 'down' }] }],
        time: '2/2', under: M.HSEQ_RN, play: true, bpm: 88, label: `下行五度模进：${M.HSEQ_RN.join(' ')}` })}
      <p>根音：${M.HSEQ.map(c => sh(M.rootOf(c))).join(' → ')}。前两个和弦的模式，连同各声部，每次低一级重复。</p>
      <p>在模进之中，模式会压过一些通常的习惯：这里 vii° 处于原位，严格的配置还重复了它的根音，即导音。两者都被接受，因为模进的逻辑带着听觉往前走。</p>
      <p>其他和声模进把模式上移一级（例如交替使用原位与第一转位，即上行 5–6），或下移一个三度。要听的是一个短小的和弦模式不断以高一级或低一级重新开始；女高音常常同时形成旋律模进。</p>`,
    cam: { target: [ST.hseq + 0.6, 1.2, 0], az: -3, el: 6, dist: 56 }, lit: 'hseq', look: {}, scene: 'hseq',
    fig: "下行五度",
  },
];

const nfacts = k => () => { const n = n0(k); return [['note', T.show(n.n)], ['against', `${n.chord} (${M.chordTones(n.chord).map(sh).join(' ')})`], ['approached', M.moveWord(n.in)], ['left', M.moveWord(n.out)], ['beat', n.accented ? "在拍点上（重位）" : "在拍点之间（弱位）"], ...n.fig ? [['figures', n.fig]] : []]; };
export const PLATES = {
  open: { text: "一段由和弦内音构成并加了装饰的旋律：每个红色的音都与一个不属于它的和弦同时发声，并按其进入和离开的方式命名。", facts: () => M.OPEN.ncts.map(n => [T.show(n.n), `${n.name}${n.fig ? ` ${n.fig}` : ''}, ${how(n)}`]) },
  pt: { text: "经过音填补两个和弦内音之间的三度：级进进入，沿同一方向级进继续。在拍点之间时是弱位的。", facts: nfacts('pt') },
  apt: { text: "重拍经过音落在拍点上，与新和弦同时发声，然后级进进入其中。", facts: nfacts('apt') },
  nt: { text: "邻音从和弦内音级进离开又直接回来：在其上方（上邻音）或下方（下邻音）。", facts: () => M.G.nt.ncts.map(n => [n.name, `${T.show(n.n)}, ${how(n)}`]) },
  app: { text: "倚音在拍点上跳进不协和音，并级进解决，通常方向相反。", facts: nfacts('app') },
  et: { text: "逸音在拍点之外从和弦内音级进离开，然后向相反方向跳进到下一个和弦。", facts: nfacts('et') },
  sus: { text: "挂留音：作为和弦内音预备，在低音变化时保持（此时不协和），级进下行解决。", facts: nfacts('sus') },
  ant: { text: "先现音提前奏出下一个和弦的一个音；和弦到来时，该音再被重复。", facts: nfacts('ant') },
  ped: { text: "持续音：一个音在变化的和声之下被保持。它属于上方的一些和弦，与另一些冲突。", facts: () => [['held', T.show(M.PEDAL.n)], ["上方的和弦", M.G.ped.rn.map(([, r]) => r).join(' – ')], ["与之不协和", M.PEDAL.against.join(', ')]] },
  ret: { text: "延留音是向上解决的挂留音：这里是导音保持到主和弦中。", facts: nfacts('ret') },
  bassline: { text: "四分音符被八分音符经过音所装饰：第 1 小节在持续的女高音之下，第 2 小节为声部交换。", facts: () => [["低音经过音", M.BASSLINE.loN.map(n => T.show(n.n)).join(', ')], ["女高音经过音", M.BASSLINE.upN.map(n => T.show(n.n)).join(', ')], ['all', "弱位，级进–级进"]] },
  susstaff: { text: "挂留音以低音为参照来衡量：其数字是低音之上的音程，复合音程要化简（9–8 中的 9 除外）。", facts: () => [["上方谱表", 'treble'], ["下方谱表", 'bass']] },
  suspension: { text: "预备（协和音）、挂留（被保持的音，此时与新的低音不协和）、解决（下行一级）。图中依次转动四种类型。", facts: s => { const a = M.susAt(s); return [['type', a.T.fig], ['now', M.PHASE[a.ph]], ['figures', a.T.figs.join(', ')], ["被保持的声部", a.T.held === 'up' ? 'upper' : 'bass']]; } },
  chain: { text: "一串挂留音：每次解决的音都被保持下来，成为下一次的预备，在级进下行的低音之上。", facts: () => M.CHAIN.ncts.map(n => [T.show(n.n), `${n.fig} over ${n.chord}`]) },
  motive: { text: "动机：一个反复出现并得到发展的短小想法。两个级进上行，然后下行跳进一个六度。", facts: () => [['notes', M.voice(M.MOTIVE).map(e => T.show(e.notes[0])).join(' ')], ['rhythm', "八分、八分、四分、四分"]] },
  transformed: { text: "变形的动机。每个音从它在动机中的位置滑到手法所安排的位置。", facts: s => { const a = M.motiveAt(s, false); return [['procedure', a.x.name], ["变化的内容", a.x.what], ['notes', a.x.ns.map(x => T.show(x.n)).join(' ')]]; } },
  mseq: { text: "旋律模进：片段，然后同样的片段低一级，再一次。", facts: s => { const a = M.seqAt(s); return [['statement', a.k < M.SEQ.length ? `${a.k + 1} of ${M.SEQ.length}` : 'cadence'], ['interval', "每次下行一级"]]; } },
  statements: { text: "同一片段的三次陈述，每次低一个自然音级。", facts: () => M.SEQ.map((s, k) => [`statement ${k + 1}`, M.voice(s).map(e => sh(e.notes[0])).join(' ')]) },
  hseq: { text: "下行五度模进：I–IV 这一对和弦及其向下一级的移位。", facts: s => { const a = M.hseqAt(s), k = Math.min(a.k, M.HSEQ.length - 1); return [['chord', M.HSEQ_RN[k]], ['root', sh(M.rootOf(M.HSEQ[k]))], ['pair', `${Math.floor(k / 2) + 1} / 4`]]; } },
  roots: { text: "根音轮流下行五度、上行四度，所以每个和弦的根音都比下一个高五度。", facts: () => [['roots', M.HSEQ.map(c => sh(M.rootOf(c))).join(' ')]] },
};

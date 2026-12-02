// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes, steps and counts come from model.js (and ../theory.js); every score plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T, sh } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 14 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const L = ns => ns.map(sh).join(' ');
const sc = (ns, label) => score({ clef: 'treble', notes: `${q(ns.slice(0, 4))} | ${q(ns.slice(4))}`, under: ns.map(sh), play: true, bpm: 110, label });

export const PAGES = [
  {
    kicker: "第 6 章", title: "音阶、音程和和弦", sub: "旋律和和声的基本构件",
    body: `
      <p class="lede"><b>音阶</b>是按顺序向上爬的一组音，从一个起始音到上面同一字母的音，跨越一个八度。大多数旋律都是由某一个音阶构成的。</p>
      <p>音与音之间的距离有两种大小。<b>半音</b>（H）是从一个键到紧挨着的下一个键；<b>全音</b>（W）则跳过一个键。<b>大调音阶</b>总是使用同样的模式：</p>
      <p class="lede">${M.MAJOR.join(' ')}</p>
      ${sc(M.C_MAJ, "C 大调音阶")}
      <p>从 C 开始，这个模式只用白键。半音出现在中间没有黑键的地方：${sh(M.C_MAJ[2])}–${sh(M.C_MAJ[3])} 和 ${sh(M.C_MAJ[6])}–${sh(M.C_MAJ[7])}。</p>
    `,
    cam: cam('scale', 52, { dy: 2.6 }), lit: 'scale', look: {}, scene: 'scale',
    fig: "C 大调音阶，一步一步",
  },
  {
    kicker: '6.1', title: "其他调的大调音阶", sub: "同样的模式，新的起始音",
    body: `
      <p class="lede">从任何一个音开始用大调模式，它听起来仍然是“大调”，只是更高或更低。但它可能需要用到黑键。</p>
      <p>从 G 开始，模式 ${M.MAJOR.join(' ')} 得到 ${L(M.G_MAJ)}。第 7 个音必须是 <b>${sh(M.black(M.G_MAJ)[0])}</b>，而不是 F，才能在它前面保持一个全音，在它后面保持一个半音。</p>
      ${sc(M.G_MAJ, "G 大调音阶")}
      <p>这就是为什么 G 大调的调号里有一个升号。D 大调需要两个：${M.black(M.D_MAJ).map(sh).join(' and ')}。</p>
      <p>不管是什么调，第一个音，即<b>主音</b>，都给人回家的感觉：一段旋律停在它上面，听起来就结束了。</p>
    `,
    cam: cam('gmaj', 52, { dy: 2.6 }), lit: 'gmaj', look: {}, scene: 'gmaj',
    fig: "G 大调需要 F♯",
  },
  {
    kicker: '6.2', title: "小调音阶", sub: "不同的模式，更暗的声音",
    body: `
      <p class="lede"><b>自然小调音阶</b>使用不同的音距模式：</p>
      <p class="lede">${M.MINOR.join(' ')}</p>
      ${sc(M.A_MIN, "A 自然小调音阶")}
      <p>它的第三个音比大调低一个半音，这让小调有了自己的声音。许多听众觉得大调明亮，小调更暗或更悲伤，不过两种调的音乐都可以欢快，也都可以悲伤。</p>
      <p>A 小调用的音和 C 大调一样，只是从 ${sh(M.A_MIN[0])} 开始。像这样共用同一个调号的调叫作<b>关系调</b>：A 小调是 C 大调的关系小调。</p>
    `,
    cam: cam('minor', 52, { dy: 2.6 }), lit: 'minor', look: {}, scene: 'minor',
    fig: "A 自然小调",
  },
  {
    kicker: '6.3', title: "音程", sub: "两个音之间的距离",
    body: `
      <p class="lede"><b>音程</b>是两个音之间的距离。要给它命名，就从下面的音数到上面的音，数字母名，两头都算。</p>
      ${tbl(["从 C 向上到", "数到的字母数", 'interval', "半音"], M.IVL_TO.map(n => { const i = M.ivlOf(M.IVL_FROM, n); return [sh(n), `${i.size}`, M.NUMBER[i.size], `${i.semis}`]; }))}
      <p>从 C 向上到 E 经过 C、D、E：三个字母，所以是 3 度。两个音同时奏出，构成<b>和声</b>音程；一个接一个奏出，构成<b>旋律</b>音程。</p>
      <p>半音数能区分度数相同的音程：<b>大 3 度</b>跨 ${M.M3} 个半音，<b>小 3 度</b>跨 ${M.m3} 个半音。</p>
      ${listen(M.IVL_TO.map(n => `[${M.IVL_FROM} ${n}]h`).join(' '), { bpm: 70, text: "从 C 向上的每个音程" })}
    `,
    cam: cam('ivl', 44, { dy: 2.6 }), lit: 'top', look: {}, scene: 'ivl',
    fig: "从 C 向上的音程",
  },
  {
    kicker: '6.4', title: "三和弦", sub: "三个音按三度叠起来",
    body: `
      <p class="lede"><b>和弦</b>是三个或更多音同时发声。最基本的和弦是<b>三和弦</b>：一个<b>根音</b>，它上方 3 度的音，以及它上方 5 度的音。</p>
      <p>在谱表上，基本位置的三和弦看起来像个雪人：三个音在连续的三条线上，或者在三个间里。</p>
      ${tbl(['triad', 'notes', "三度，按半音数"], M.TRIADS.map(t => [M.triadName(t), L(t.notes), M.thirds(t).join(' + ')]))}
      <p><b>大</b>三和弦是在小 3 度下面叠一个大 3 度（${M.M3} + ${M.m3}）。<b>小</b>三和弦则相反（${M.m3} + ${M.M3}）。</p>
      ${listen(M.TRIADS.map(t => `[${t.notes.join(' ')}]h`).join(' '), { bpm: 80, text: "大三和弦与小三和弦" })}
    `,
    cam: cam('triad', 44, { dy: 2.6 }), lit: 'triads', look: {}, scene: 'triad',
    fig: "大三和弦与小三和弦",
  },
  {
    kicker: '6.5', title: "主要和弦", sub: "I、IV 和 V",
    body: `
      <p class="lede">在音阶的每个音上建一个三和弦，就得到这个调的和弦，用罗马数字按它们在音阶中的位置来命名。</p>
      <p>其中三个和弦承担了大部分工作。在 C 大调里它们是：</p>
      ${tbl(['chord', "建立在", 'notes'], M.PRIMARY.map(c => [c.num, `第 ${M.NUMBER[c.d] ?? '1st'} 个音，${sh(c.notes[0])}`, L(c.notes)]))}
      <p>这三个和弦合起来包含了音阶的每一个音（${M.covered.map(n => T.show(n + '4', false)).join(' ')}），所以它们几乎可以为这个调里任何简单的旋律配和声。无数民谣、摇滚和乡村歌曲只用 I、IV 和 V。</p>
      ${listen(M.PROG.map(i => `[${M.PRIMARY[i].notes.join(' ')}]h`).join(' '), { bpm: 80, text: "I – IV – V – I" })}
    `,
    cam: cam('prim', 40, { dy: 3.6, el: 10 }), lit: 'primary', look: {}, scene: 'prim',
    fig: "C 大调的 I、IV 和 V",
  },
];

const staffP = { text: "一个高音谱表。", facts: () => [['lines', '5']] };
const kbP = { text: "一个键盘：每个键与下一个键相差一个半音。", facts: () => [["一个八度里的半音数", '12']] };
export const PLATES = {
  ...Object.fromEntries(['scale', 'gmaj', 'minor', 'ivl', 'triad'].flatMap(k => [[`staff_${k}`, staffP], [`kb_${k}`, kbP]])), kb_prim: kbP,
  scale: { text: "C 大调音阶。", facts: () => [['notes', L(M.C_MAJ)], ['steps', M.MAJOR.join(' ')]] },
  gmaj: { text: "G 大调音阶。", facts: () => [['notes', L(M.G_MAJ)], ["黑键", M.black(M.G_MAJ).map(sh).join(', ')]] },
  minor: { text: "A 自然小调音阶。", facts: () => [['notes', L(M.A_MIN)], ['steps', M.MINOR.join(' ')]] },
  bottom: { text: "这里每个音程的下方音：C。", facts: () => [['note', T.show(M.IVL_FROM)]] },
  top: { text: "上方音，每次高一级。", facts: s => { const n = M.IVL_TO[M.ivlAt(s).k], i = M.ivlOf(M.IVL_FROM, n); return [["上方音", sh(n)], ['interval', M.NUMBER[i.size]], ["半音", `${i.semis}`]]; } },
  triads: { text: "一个三和弦：根音、三音和五音。", facts: s => { const t = M.TRIADS[M.triadAt(s).k]; return [['chord', M.triadName(t)], ['notes', L(t.notes)], ['thirds', M.thirds(t).join(' + ')]]; } },
  primary: { text: "C 大调的三个主要和弦。", facts: () => M.PRIMARY.map(c => [c.num, L(c.notes)]) },
};

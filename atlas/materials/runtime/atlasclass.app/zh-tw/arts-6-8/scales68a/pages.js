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
    kicker: "第 6 章", title: "音階、音程與和弦", sub: "旋律與和聲的基本積木",
    body: `
      <p class="lede"><b>音階</b>是一組依序往上爬的音，從一個起始音往上一個八度，到上方同樣字母的音。大多數旋律都是用一個音階建構出來的。</p>
      <p>音和音之間的距離有兩種大小。<b>半音</b>（H）是從一個琴鍵到緊鄰的下一個琴鍵；<b>全音</b>（W）則跳過一個琴鍵。<b>大調音階</b>永遠使用同樣的模式：</p>
      <p class="lede">${M.MAJOR.join(' ')}</p>
      ${sc(M.C_MAJ, "C 大調音階")}
      <p>從 C 開始，這個模式只用到白鍵。半音出現在兩個白鍵之間沒有黑鍵的地方：${sh(M.C_MAJ[2])}–${sh(M.C_MAJ[3])} 和 ${sh(M.C_MAJ[6])}–${sh(M.C_MAJ[7])}。</p>`,
    cam: cam('scale', 52, { dy: 2.6 }), lit: 'scale', look: {}, scene: 'scale',
    fig: "C 大調音階，一步一步來",
  },
  {
    kicker: '6.1', title: "其他調的大調音階", sub: "同樣的模式，不同的起始音",
    body: `
      <p class="lede">把大調的模式從任何一個音開始，聽起來仍然是「大調」，只是比較高或比較低。但它可能需要用到黑鍵。</p>
      <p>從 G 開始，模式 ${M.MAJOR.join(' ')} 得到 ${L(M.G_MAJ)}。第 7 個音必須是 <b>${sh(M.black(M.G_MAJ)[0])}</b>，不能是 F，這樣它前面才是全音，後面才是半音。</p>
      ${sc(M.G_MAJ, "G 大調音階")}
      <p>這就是為什麼 G 大調的調號有一個升記號。D 大調需要兩個：${M.black(M.D_MAJ).map(sh).join(' and ')}。</p>
      <p>不管是哪個調，第一個音，也就是<b>主音</b>，都像回到家一樣：旋律結束在它上面，聽起來就完整了。</p>`,
    cam: cam('gmaj', 52, { dy: 2.6 }), lit: 'gmaj', look: {}, scene: 'gmaj',
    fig: "G 大調需要 F♯",
  },
  {
    kicker: '6.2', title: "小調音階", sub: "不同的模式，比較暗的聲音",
    body: `
      <p class="lede"><b>自然小調音階</b>使用不同的音距模式：</p>
      <p class="lede">${M.MINOR.join(' ')}</p>
      ${sc(M.A_MIN, "A 自然小調音階")}
      <p>它的第三個音比大調低半音，這就是小調的聲音特色。許多聽眾覺得大調明亮、小調比較暗或比較悲傷，不過這兩種調的音樂都可能快樂或悲傷。</p>
      <p>A 小調用的音和 C 大調一樣，只是從 ${sh(M.A_MIN[0])} 開始。像這樣共用同一個調號的調，稱為<b>關係調</b>：A 小調是 C 大調的關係小調。</p>`,
    cam: cam('minor', 52, { dy: 2.6 }), lit: 'minor', look: {}, scene: 'minor',
    fig: "A 自然小調",
  },
  {
    kicker: '6.3', title: "音程", sub: "兩個音之間的距離",
    body: `
      <p class="lede"><b>音程</b>是兩個音之間的距離。要為它命名，就從下面的音數到上面的音，數字母名稱，兩端都要算進去。</p>
      ${tbl(["從 C 往上到", "數到的字母數", 'interval', "半音數"], M.IVL_TO.map(n => { const i = M.ivlOf(M.IVL_FROM, n); return [sh(n), `${i.size}`, M.NUMBER[i.size], `${i.semis}`]; }))}
      <p>C 往上到 E 涵蓋 C、D、E：三個字母，所以是 3 度。兩個音一起演奏形成<b>和聲</b>音程；一個接著一個演奏，則是<b>旋律</b>音程。</p>
      <p>用半音數可以分辨度數相同的音程：<b>大 3 度</b>跨 ${M.M3} 個半音，<b>小 3 度</b>跨 ${M.m3} 個半音。</p>
      ${listen(M.IVL_TO.map(n => `[${M.IVL_FROM} ${n}]h`).join(' '), { bpm: 70, text: "從 C 往上的每個音程" })}`,
    cam: cam('ivl', 44, { dy: 2.6 }), lit: 'top', look: {}, scene: 'ivl',
    fig: "從 C 往上的音程",
  },
  {
    kicker: '6.4', title: "三和弦", sub: "以三度疊起來的三個音",
    body: `
      <p class="lede"><b>和弦</b>是三個或更多個音同時發聲。最基本的和弦是<b>三和弦</b>：一個<b>根音</b>、它上方 3 度的音，以及它上方 5 度的音。</p>
      <p>在譜表上，基本位置的三和弦看起來像雪人：三個音連續落在三條線上，或三個間上。</p>
      ${tbl(['triad', 'notes', "三度，用半音數表示"], M.TRIADS.map(t => [M.triadName(t), L(t.notes), M.thirds(t).join(' + ')]))}
      <p><b>大</b>三和弦是在小 3 度下面疊一個大 3 度（${M.M3} + ${M.m3}）。<b>小</b>三和弦則反過來（${M.m3} + ${M.M3}）。</p>
      ${listen(M.TRIADS.map(t => `[${t.notes.join(' ')}]h`).join(' '), { bpm: 80, text: "大三和弦與小三和弦" })}`,
    cam: cam('triad', 44, { dy: 2.6 }), lit: 'triads', look: {}, scene: 'triad',
    fig: "大三和弦與小三和弦",
  },
  {
    kicker: '6.5', title: "主要和弦", sub: "I、IV 和 V",
    body: `
      <p class="lede">在音階的每個音上建一個三和弦，就得到這個調的和弦，並用羅馬數字依它們在音階中的位置來命名。</p>
      <p>其中三個和弦負責大部分的工作。在 C 大調中，它們是：</p>
      ${tbl(['chord', "建立在", 'notes'], M.PRIMARY.map(c => [c.num, `第 ${M.NUMBER[c.d] ?? '1st'} 個音，${sh(c.notes[0])}`, L(c.notes)]))}
      <p>這三個和弦合起來包含了音階的每一個音（${M.covered.map(n => T.show(n + '4', false)).join(' ')}），所以它們幾乎可以為這個調裡任何簡單的旋律配上和聲。無數的民謠、搖滾和鄉村歌曲只用 I、IV 和 V。</p>
      ${listen(M.PROG.map(i => `[${M.PRIMARY[i].notes.join(' ')}]h`).join(' '), { bpm: 80, text: "I – IV – V – I" })}`,
    cam: cam('prim', 40, { dy: 3.6, el: 10 }), lit: 'primary', look: {}, scene: 'prim',
    fig: "C 大調的 I、IV 和 V",
  },
];

const staffP = { text: "一個高音譜表。", facts: () => [['lines', '5']] };
const kbP = { text: "一個鍵盤：每個琴鍵和下一個相差半音。", facts: () => [["一個八度裡的半音數", '12']] };
export const PLATES = {
  ...Object.fromEntries(['scale', 'gmaj', 'minor', 'ivl', 'triad'].flatMap(k => [[`staff_${k}`, staffP], [`kb_${k}`, kbP]])), kb_prim: kbP,
  scale: { text: "C 大調音階。", facts: () => [['notes', L(M.C_MAJ)], ['steps', M.MAJOR.join(' ')]] },
  gmaj: { text: "G 大調音階。", facts: () => [['notes', L(M.G_MAJ)], ["黑鍵", M.black(M.G_MAJ).map(sh).join(', ')]] },
  minor: { text: "A 自然小調音階。", facts: () => [['notes', L(M.A_MIN)], ['steps', M.MINOR.join(' ')]] },
  bottom: { text: "這裡每個音程的下方音：C。", facts: () => [['note', T.show(M.IVL_FROM)]] },
  top: { text: "上方音，每次高一格。", facts: s => { const n = M.IVL_TO[M.ivlAt(s).k], i = M.ivlOf(M.IVL_FROM, n); return [["上方音", sh(n)], ['interval', M.NUMBER[i.size]], ["半音數", `${i.semis}`]]; } },
  triads: { text: "一個三和弦：根音、三音和五音。", facts: s => { const t = M.TRIADS[M.triadAt(s).k]; return [['chord', M.triadName(t)], ['notes', L(t.notes)], ['thirds', M.thirds(t).join(' + ')]]; } },
  primary: { text: "C 大調的三個主要和弦。", facts: () => M.PRIMARY.map(c => [c.num, L(c.notes)]) },
};

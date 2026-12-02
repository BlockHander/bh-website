// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes and counts come from model.js (and ../theory.js); every score is drawn by
// ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const L = ns => ns.map(M.letter).join(' ');
const beatsW = b => `${b} beat${b === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "识谱", sub: "纸上的音高和节奏",
    body: `
      <p class="lede">写下来的音乐是一张图：页面<b>向上</b>是音高更高，<b>从左到右</b>是时间。</p>
      <p>这张图演奏 C 大调音阶。每个音在谱表上高一级，它的琴键是键盘上右边的下一个白键。</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${q(M.C_SCALE.slice(0, 4))} | ${q(M.C_SCALE.slice(4))}`, under: M.C_SCALE.map(M.letter), play: true, bpm: 100, label: "C 大调音阶，C4 到 C5，用四分音符" })}
      <p>音乐只用七个字母名，${T.LETTERS.split('').join(' ')}，然后又重新开始。音阶的第八个音又是 C，高了一个<b>八度</b>。</p>
      <p>本章讲谱表和谱号、音符持续多久、拍号、升号和降号，以及表示速度和力度的词。按<b>播放</b>可以听任何一个例子，也可以打开图中的某个部分。</p>
    `,
    cam: cam('open', 52, { dx: 0.4, dy: 2.4, az: -6, el: 16 }), lit: 'cscale', look: {}, scene: 'open',
    fig: "沿谱表上行，沿键盘上行",
  },
  {
    kicker: '5.1', title: "谱表和谱号", sub: "线、间、高音谱号和低音谱号",
    body: `
      <p class="lede"><b>谱表</b>有五条线和四个间。每条线或每个间代表一个字母。开头的<b>谱号</b>说明是哪些字母。</p>
      ${tbl(['clef', "线（从下往上）", "间（从下往上）"], [['treble', `${L(M.LINES.treble)}: “${M.SAYINGS.treble[0]}”`, `${L(M.SPACES.treble)}: “${M.SAYINGS.treble[1]}”`], ['bass', `${L(M.LINES.bass)}: “${M.SAYINGS.bass[0]}”`, `${L(M.SPACES.bass)}: “${M.SAYINGS.bass[1]}”`]])}
      <p><b>高音谱号</b>用于较高的声音：长笛、小提琴、歌手的旋律、钢琴家的右手。<b>低音谱号</b>用于较低的声音：大号、大提琴、钢琴家的左手。它们合在一起组成<b>大谱表</b>。</p>
      <p><b>中央 C</b> 位于一条短短的额外线上，叫<b>加线</b>，就在高音谱表的下方、低音谱表的上方。</p>
    `,
    cam: cam('staff', 42, { dy: 3.4, el: 6 }), lit: 'walker', look: {}, scene: 'staff',
    fig: "两种谱号的线和间",
  },
  {
    kicker: '5.2', title: "音符时值", sub: "每个音符持续多久",
    body: `
      <p class="lede">音符的形状说明它持续多久，用<b>拍</b>来计算。当四分音符得一拍时：</p>
      ${tbl(['note', 'beats', "多少个合起来等于一个全音符"], M.VALUES.map(v => [v.name, `${v.beats}`, `${M.count(v)}`]))}
      <p>每个时值是前一个的一半。音符后面的<b>附点</b>会再加上它一半的时值：附点二分音符持续 ${M.dotted(2)} 拍。</p>
      <p>每个音符时值都有一个对应的<b>休止符</b>，也就是长度相同的静默。</p>
      ${listen('C5w', { bpm: 90, text: "一个全音符" })} ${listen('C5q C5q C5q C5q', { bpm: 90, text: "四个四分音符" })} ${listen('C5e C5e C5e C5e C5e C5e C5e C5e', { bpm: 90, text: "八个八分音符" })}
    `,
    cam: cam('values', 48, { dx: -1.5, dy: 3.6, el: 6 }), lit: 'v_q', look: {}, scene: 'values',
    fig: "一个全音符，被分开",
  },
  {
    kicker: '5.3', title: "节拍与拍号", sub: "拍被分组成小节",
    body: `
      <p class="lede">拍分成一组一组，叫作<b>小节</b>，用小节线隔开。开头的<b>拍号</b>说明它们是怎样分组的。</p>
      <ul class="rules"><li><b>上面的数字：</b>每小节有几拍。</li><li><b>下面的数字：</b>哪种音符得一拍（4 表示四分音符）。</li></ul>
      ${tbl(["拍号", "一小节里的拍数", "感觉像"], [['2/4', '2', "进行曲：强 弱"], ['3/4', '3', "华尔兹：强 弱 弱"], ['4/4', '4', "大多数流行歌曲：强 弱 次强 弱"]])}
      <p>每个小节的第一拍，即<b>强拍</b>，是最强的。在这张图里，${M.BEATS_RUN} 拍组成了 ${M.MEASURES.join(', ')} 个小节，分别是 2/4、3/4 和 4/4。</p>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q", play: true, bpm: 120, label: "两个 3/4 小节，强拍加了重音" })}
    `,
    cam: cam('meter', 46, { dx: -2.5, dy: 3.2, el: 6 }), lit: 'm_3', look: {}, scene: 'meter',
    fig: "2 拍、3 拍和 4 拍的小节",
  },
  {
    kicker: '5.4', title: "升号、降号和调号", sub: "让音符移动一个半音",
    body: `
      <p class="lede"><b>半音</b>是键盘上从一个键到紧挨着的下一个键的距离，不管是黑键还是白键。</p>
      <ul class="rules"><li><b>升号（♯）：</b>把音升高一个半音。F♯ 是 F 右边紧挨着的黑键。</li><li><b>降号（♭）：</b>把音降低一个半音。B♭ 是 B 左边紧挨着的黑键。</li><li><b>还原号（♮）：</b>取消升号或降号。</li></ul>
      <p>写在音符旁边的升号或降号叫<b>临时记号</b>；它持续到小节结束。</p>
      <p><b>调号</b>则把升号或降号写在每一行的开头，让它们适用于整首乐曲：</p>
      ${tbl(['key', "调号"], M.SIGS.map(k => [T.keyName(k), M.sigText(k)]))}
    `,
    cam: cam('acc', 50, { dy: 3, el: 8 }), lit: 'changed', look: {}, scene: 'acc',
    fig: "临时记号和调号",
  },
  {
    kicker: '5.5', title: "速度和力度", sub: "多快、多响",
    body: `
      <p class="lede"><b>速度</b>是拍子的快慢。作曲家用意大利语单词来写，或者用每分钟多少拍来写。</p>
      ${tbl(['word', 'means', "例如"], M.TEMPOS.map(([w, d, b]) => [w, d, `每分钟 ${b} 拍`]))}
      <p><b>力度</b>是演奏得多响或多轻：</p>
      ${tbl(['sign', "意大利语", 'means'], M.DYN)}
      <p><b>渐强（crescendo）</b>表示逐渐变响；<b>渐弱（decrescendo</b>，或 diminuendo）表示逐渐变轻。</p>
      ${listen('{p} C5q {mp} D5q {mf} E5q {f} F5q {f} G5q {mf} F5q {mp} E5q {p} D5q', { bpm: 90, text: "先渐强，再渐弱" })}
    `,
    cam: cam('expr', 50, { dy: 3, el: 6 }), lit: 'dynamics', look: {}, scene: 'expr',
    fig: "速度和力度",
  },
];

export const PLATES = {
  keyboard: { text: "一个八度有七个白键，名为 A 到 G，中间有五个黑键。", facts: () => [["每个八度的白键数", '7'], ["每个八度的黑键数", '5']] },
  staff0: { text: "高音谱表。", facts: () => [['lines', '5'], ['spaces', '4']] },
  cscale: { text: "C 大调音阶，从 C 到 C。", facts: s => { const a = M.openAt(s); return [['notes', `${M.C_SCALE.length}`], ['now', a.k >= 0 ? T.show(M.C_SCALE[a.k]) : '—']]; } },
  treble: { text: "高音谱号，用于较高的音。", facts: () => [['lines', L(M.LINES.treble)], ['spaces', L(M.SPACES.treble)]] },
  bass: { text: "低音谱号，用于较低的音。", facts: () => [['lines', L(M.LINES.bass)], ['spaces', L(M.SPACES.bass)]] },
  walker: { text: "谱表上的一个音：它所在的线或间决定它的字母。", facts: s => { const [c, n, kind] = M.WALK[M.walkAt(s).k]; return [['clef', c], ["on a", kind], ['letter', M.letter(n)]]; } },
  ...Object.fromEntries(M.VALUES.map(v => [`v_${v.d}`, { text: `${v.name[0].toUpperCase() + v.name.slice(1)}：${M.count(v)} 个合起来等于一个全音符。`, facts: () => [["每个的拍数", `${v.beats}`], ["对一个全音符", `${M.count(v)}`]] }])),
  ...Object.fromEntries(M.METERS.map((m, i) => [`m_${m.beats}`, { text: `${m.ts}：每小节 ${m.beats} 拍，第一拍是强拍。`, facts: s => [['now', `第 ${M.beatAt(s).b % m.beats + 1} 拍，共 ${m.beats} 拍`], ["图中的小节数", `${M.MEASURES[i]}`]] }])),
  staff4: { text: "一个高音谱表。", facts: () => [['clef', 'treble']] },
  kb4: { text: "一个八度的琴键，从 C 到 C。每个键与下一个键相差一个半音。", facts: () => [["一个八度里的半音数", '12']] },
  changed: { text: "被临时记号改变的音。", facts: s => { const [n, d] = M.ACC[M.accAt(s).k]; return [['note', T.show(n)], ['why', d]]; } },
  ...Object.fromEntries(M.SIGS.map(k => [`sig_${k}`, { text: `${T.keyName(k)} 的调号。`, facts: () => [['signature', M.sigText(k)]] }])),
  tempo: { text: "三种速度下的三拍。", facts: () => M.TEMPOS.map(([w, , b]) => [w, `每分钟${b}`]) },
  dynamics: { text: "八个音，先变响，再变轻。", facts: () => [['from', 'p'], ['to', 'f'], ["回到", 'p']] },
};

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
    kicker: "第 5 章", title: "讀譜", sub: "紙上的音高與節奏",
    body: `
      <p class="lede">寫下來的音樂是一張圖表：頁面<b>往上</b>是音高變高，<b>從左到右</b>是時間。</p>
      <p>圖中播放 C 大調音階。每個音符在譜表上都比前一個高一格，它對應的琴鍵是鍵盤上右邊下一個白鍵。</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${q(M.C_SCALE.slice(0, 4))} | ${q(M.C_SCALE.slice(4))}`, under: M.C_SCALE.map(M.letter), play: true, bpm: 100, label: "C 大調音階，C4 到 C5，以四分音符表示" })}
      <p>音樂只用七個字母名稱：${T.LETTERS.split('').join(' ')}，然後又重新開始。音階的第八個音又是 C，高了一個<b>八度</b>。</p>
      <p>這一章會介紹譜表與譜號、音符能持續多久、拍子、升記號與降記號，以及表示速度和音量的詞。按下<b>播放</b>可以聽到任何一個例子，或是打開圖的某一部分。</p>`,
    cam: cam('open', 52, { dx: 0.4, dy: 2.4, az: -6, el: 16 }), lit: 'cscale', look: {}, scene: 'open',
    fig: "沿譜表向上，沿鍵盤向上",
  },
  {
    kicker: '5.1', title: "譜表與譜號", sub: "線、間、高音與低音",
    body: `
      <p class="lede"><b>譜表</b>有五條線和四個間。每一條線或每一個間都是一個字母。開頭的<b>譜號</b>說明是哪些字母。</p>
      ${tbl(['clef', "線（由下往上）", "間（由下往上）"], [['treble', `${L(M.LINES.treble)}: “${M.SAYINGS.treble[0]}”`, `${L(M.SPACES.treble)}: “${M.SAYINGS.treble[1]}”`], ['bass', `${L(M.LINES.bass)}: “${M.SAYINGS.bass[0]}”`, `${L(M.SPACES.bass)}: “${M.SAYINGS.bass[1]}”`]])}
      <p><b>高音譜號</b>用在比較高的聲音：長笛、小提琴、歌手的旋律、鋼琴家的右手。<b>低音譜號</b>用在比較低的聲音：低音號、大提琴、鋼琴家的左手。兩個合起來就成了<b>大譜表</b>。</p>
      <p><b>中央 C</b>位在一條短短的額外線上，稱為<b>加線</b>，就在高音譜表的正下方、低音譜表的正上方。</p>`,
    cam: cam('staff', 42, { dy: 3.4, el: 6 }), lit: 'walker', look: {}, scene: 'staff',
    fig: "兩種譜號的線與間",
  },
  {
    kicker: '5.2', title: "音符的時值", sub: "每個音符能持續多久",
    body: `
      <p class="lede">音符的形狀說明它能持續多久，用<b>拍</b>來數。當四分音符得一拍時：</p>
      ${tbl(['note', 'beats', "要幾個才能填滿一個全音符"], M.VALUES.map(v => [v.name, `${v.beats}`, `${M.count(v)}`]))}
      <p>每一個時值都是前一個的一半。音符後面的<b>附點</b>會再加上它一半的時值：附點二分音符持續 ${M.dotted(2)} 拍。</p>
      <p>每個音符時值都有一個對應的<b>休止符</b>，也就是一段一樣長的靜默。</p>
      ${listen('C5w', { bpm: 90, text: "一個全音符" })} ${listen('C5q C5q C5q C5q', { bpm: 90, text: "四個四分音符" })} ${listen('C5e C5e C5e C5e C5e C5e C5e C5e', { bpm: 90, text: "八個八分音符" })}`,
    cam: cam('values', 48, { dx: -1.5, dy: 3.6, el: 6 }), lit: 'v_q', look: {}, scene: 'values',
    fig: "一個全音符，被分開",
  },
  {
    kicker: '5.3', title: "拍號與節拍", sub: "把拍子分組成小節",
    body: `
      <p class="lede">拍子以一組一組的形式出現，稱為<b>小節</b>，用小節線隔開。開頭的<b>拍號</b>說明它們如何分組。</p>
      <ul class="rules"><li><b>上面的數字：</b>每個小節有幾拍。</li><li><b>下面的數字：</b>哪一種音符得一拍（4 代表四分音符）。</li></ul>
      ${tbl(["拍號", "一個小節裡的拍數", "感覺像"], [['2/4', '2', "進行曲：強 弱"], ['3/4', '3', "圓舞曲：強 弱 弱"], ['4/4', '4', "大多數流行歌曲：強 弱 中 弱"]])}
      <p>每個小節的第一拍，也就是<b>強拍</b>，是最強的。圖中，${M.BEATS_RUN} 拍組成 ${M.MEASURES.join(', ')} 個 2/4、3/4 和 4/4 拍的小節。</p>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q", play: true, bpm: 120, label: "兩個 3/4 拍的小節，強拍加了重音" })}`,
    cam: cam('meter', 46, { dx: -2.5, dy: 3.2, el: 6 }), lit: 'm_3', look: {}, scene: 'meter',
    fig: "有 2、3 和 4 拍的小節",
  },
  {
    kicker: '5.4', title: "升記號、降記號與調號", sub: "把音符移動半音",
    body: `
      <p class="lede"><b>半音</b>是鍵盤上從一個琴鍵到緊鄰的下一個琴鍵的距離，不管是黑鍵或白鍵。</p>
      <ul class="rules"><li><b>升記號（♯）：</b>把音符升高半音。F♯ 是 F 右邊那個黑鍵。</li><li><b>降記號（♭）：</b>把音符降低半音。B♭ 是 B 左邊那個黑鍵。</li><li><b>還原記號（♮）：</b>取消升記號或降記號。</li></ul>
      <p>寫在音符旁邊的升記號或降記號稱為<b>臨時記號</b>；它的效力持續到這個小節結束。</p>
      <p><b>調號</b>則是把升記號或降記號寫在每一行的開頭，這樣它們就適用於整首樂曲：</p>
      ${tbl(['key', "調號"], M.SIGS.map(k => [T.keyName(k), M.sigText(k)]))}`,
    cam: cam('acc', 50, { dy: 3, el: 8 }), lit: 'changed', look: {}, scene: 'acc',
    fig: "臨時記號與調號",
  },
  {
    kicker: '5.5', title: "速度與力度", sub: "多快與多大聲",
    body: `
      <p class="lede"><b>速度</b>是拍子的快慢。作曲家用義大利文字，或用每分鐘幾拍來寫它。</p>
      ${tbl(['word', 'means', "例如"], M.TEMPOS.map(([w, d, b]) => [w, d, `每分鐘 ${b} 拍`]))}
      <p><b>力度</b>是演奏要多大聲或多小聲：</p>
      ${tbl(['sign', "義大利文", 'means'], M.DYN)}
      <p><b>漸強</b>表示逐漸變大聲；<b>漸弱</b>（或 diminuendo）表示逐漸變小聲。</p>
      ${listen('{p} C5q {mp} D5q {mf} E5q {f} F5q {f} G5q {mf} F5q {mp} E5q {p} D5q', { bpm: 90, text: "一個漸強，然後一個漸弱" })}`,
    cam: cam('expr', 50, { dy: 3, el: 6 }), lit: 'dynamics', look: {}, scene: 'expr',
    fig: "速度與力度",
  },
];

export const PLATES = {
  keyboard: { text: "一個八度有七個白鍵，名稱從 A 到 G，中間夾著五個黑鍵。", facts: () => [["每個八度的白鍵數", '7'], ["每個八度的黑鍵數", '5']] },
  staff0: { text: "高音譜表。", facts: () => [['lines', '5'], ['spaces', '4']] },
  cscale: { text: "C 大調音階，從 C 到 C。", facts: s => { const a = M.openAt(s); return [['notes', `${M.C_SCALE.length}`], ['now', a.k >= 0 ? T.show(M.C_SCALE[a.k]) : '—']]; } },
  treble: { text: "高音譜號，用在比較高的音。", facts: () => [['lines', L(M.LINES.treble)], ['spaces', L(M.SPACES.treble)]] },
  bass: { text: "低音譜號，用在比較低的音。", facts: () => [['lines', L(M.LINES.bass)], ['spaces', L(M.SPACES.bass)]] },
  walker: { text: "譜表上的一個音符：它所在的線或間決定它的字母。", facts: s => { const [c, n, kind] = M.WALK[M.walkAt(s).k]; return [['clef', c], ["on a", kind], ['letter', M.letter(n)]]; } },
  ...Object.fromEntries(M.VALUES.map(v => [`v_${v.d}`, { text: `${v.name[0].toUpperCase() + v.name.slice(1)}：${M.count(v)} 個填滿一個全音符。`, facts: () => [["拍，每個", `${v.beats}`], ["填滿一個全音符", `${M.count(v)}`]] }])),
  ...Object.fromEntries(M.METERS.map((m, i) => [`m_${m.beats}`, { text: `${m.ts}：每個小節有 ${m.beats} 拍，第一拍最強。`, facts: s => [['now', `第 ${M.beatAt(s).b % m.beats + 1} 拍，共 ${m.beats} 拍`], ["圖中的小節", `${M.MEASURES[i]}`]] }])),
  staff4: { text: "一個高音譜表。", facts: () => [['clef', 'treble']] },
  kb4: { text: "一個八度的琴鍵，從 C 到 C。每個琴鍵和下一個相差半音。", facts: () => [["一個八度裡的半音數", '12']] },
  changed: { text: "被臨時記號改變的音符。", facts: s => { const [n, d] = M.ACC[M.accAt(s).k]; return [['note', T.show(n)], ['why', d]]; } },
  ...Object.fromEntries(M.SIGS.map(k => [`sig_${k}`, { text: `${T.keyName(k)} 的調號。`, facts: () => [['signature', M.sigText(k)]] }])),
  tempo: { text: "三種速度下的三拍。", facts: () => M.TEMPOS.map(([w, , b]) => [w, `每分鐘 ${b}`]) },
  dynamics: { text: "八個音符，先變大聲，再變小聲。", facts: () => [['from', 'p'], ['to', 'f'], ["回到", 'p']] },
};

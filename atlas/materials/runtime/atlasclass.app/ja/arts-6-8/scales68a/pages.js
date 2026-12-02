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
    kicker: "第6章", title: "音階・音程・和音", sub: "旋律と和声の部品",
    body: `
      <p class="lede"><b>音階</b>は、はじめの音から、1オクターブ上の同じ音名の音まで、順にのぼっていく音の並びです。ほとんどの旋律は、1つの音階からできています。</p>
      <p>音と音のあいだのステップには、2つの大きさがあります。<b>半音</b>（H）は、1つのキーからそのすぐとなりまで、<b>全音</b>（W）は、1つのキーをとばします。<b>長音階</b>は、いつも同じ並びを使います。</p>
      <p class="lede">${M.MAJOR.join(' ')}</p>
      ${sc(M.C_MAJ, "C 長調の音階")}
      <p>Cから始めると、この並びは白鍵だけを使います。半音は、あいだに黒鍵がないところにあります：${sh(M.C_MAJ[2])}–${sh(M.C_MAJ[3])} と ${sh(M.C_MAJ[6])}–${sh(M.C_MAJ[7])}。</p>
    `,
    cam: cam('scale', 52, { dy: 2.6 }), lit: 'scale', look: {}, scene: 'scale',
    fig: "ステップごとに見るハ長調の音階",
  },
  {
    kicker: '6.1', title: "ほかの調の長音階", sub: "同じ並びで、はじまりの音がちがう",
    body: `
      <p class="lede">長音階の並びは、どの音から始めても、高いか低いかのちがいがあるだけで、やはり「長調」に聞こえます。ただし、黒鍵が必要になることがあります。</p>
      <p>Gから始めると、並び ${M.MAJOR.join(' ')} は ${L(M.G_MAJ)} になります。7番目の音は、その前が全音、後ろが半音になるように、Fではなく<b>${sh(M.black(M.G_MAJ)[0])}</b>でなければなりません。</p>
      ${sc(M.G_MAJ, "ト長調の音階")}
      <p>だから、ト長調の調号にはシャープが1つあります。ニ長調には2つ必要です：${M.black(M.D_MAJ).map(sh).join(' and ')}。</p>
      <p>どの調でも、最初の音、<b>主音</b>は家のように感じられます。その音で終わる旋律は、終わったように聞こえます。</p>
    `,
    cam: cam('gmaj', 52, { dy: 2.6 }), lit: 'gmaj', look: {}, scene: 'gmaj',
    fig: "ト長調にはF♯が必要",
  },
  {
    kicker: '6.2', title: "短音階", sub: "ちがう並びで、より暗い響き",
    body: `
      <p class="lede"><b>自然短音階</b>は、ちがうステップの並びを使います。</p>
      <p class="lede">${M.MINOR.join(' ')}</p>
      ${sc(M.A_MIN, "イ短調の自然短音階")}
      <p>3番目の音が長音階より半音低く、これが短調の響きをつくります。多くの人は、長調を明るく、短調をより暗く、または悲しく聞きますが、どちらの調の音楽でも、楽しくも悲しくもなれます。</p>
      <p>イ短調は、ハ長調と同じ音を使い、${sh(M.A_MIN[0])} から始まるだけです。このように調号を共有する調どうしを<b>平行調</b>といいます。イ短調は、ハ長調の平行短調です。</p>
    `,
    cam: cam('minor', 52, { dy: 2.6 }), lit: 'minor', look: {}, scene: 'minor',
    fig: "イ短調の自然短音階",
  },
  {
    kicker: '6.3', title: "音程", sub: "2つの音のあいだの距離",
    body: `
      <p class="lede"><b>音程</b>は、2つの音のあいだの距離です。名前をつけるには、下の音から上の音まで、両方をふくめて、音名の数を数えます。</p>
      ${tbl(["Cから上へ", "数えた音名", 'interval', "半音"], M.IVL_TO.map(n => { const i = M.ivlOf(M.IVL_FROM, n); return [sh(n), `${i.size}`, M.NUMBER[i.size], `${i.semis}`]; }))}
      <p>CからEまでは、C、D、E の3つの音名をふくむので、3度です。2つの音を同時にひくと<b>和声的</b>音程、1つずつひくと<b>旋律的</b>音程になります。</p>
      <p>半音の数は、同じ度数の音程を区別します。<b>長3度</b>は半音 ${M.M3} つ、<b>短3度</b>は ${M.m3} つ分です。</p>
      ${listen(M.IVL_TO.map(n => `[${M.IVL_FROM} ${n}]h`).join(' '), { bpm: 70, text: "Cから上へのすべての音程" })}
    `,
    cam: cam('ivl', 44, { dy: 2.6 }), lit: 'top', look: {}, scene: 'ivl',
    fig: "Cから上への音程",
  },
  {
    kicker: '6.4', title: "三和音", sub: "3度ずつ積まれた3つの音",
    body: `
      <p class="lede"><b>和音</b>は、3つ以上の音が同時に鳴ることです。基本の和音は<b>三和音</b>で、<b>根音</b>と、その3度上の音、5度上の音からできます。</p>
      <p>五線譜の上では、基本形の三和音は雪だるまのように見えます。3つの音が、3本の線の上、または3つの間に、1列にならびます。</p>
      ${tbl(['triad', 'notes', "3度。半音の数で"], M.TRIADS.map(t => [M.triadName(t), L(t.notes), M.thirds(t).join(' + ')]))}
      <p><b>長</b>三和音は、長3度の上に短3度を積みます（${M.M3} + ${M.m3}）。<b>短</b>三和音は、その逆です（${M.m3} + ${M.M3}）。</p>
      ${listen(M.TRIADS.map(t => `[${t.notes.join(' ')}]h`).join(' '), { bpm: 80, text: "長三和音と短三和音" })}
    `,
    cam: cam('triad', 44, { dy: 2.6 }), lit: 'triads', look: {}, scene: 'triad',
    fig: "長三和音と短三和音",
  },
  {
    kicker: '6.5', title: "主要三和音", sub: "I、IV、V",
    body: `
      <p class="lede">音階の各音の上に三和音をつくると、その調の和音ができます。音階のなかの位置をあらわすローマ数字でよびます。</p>
      <p>そのうち3つが、ほとんどの仕事をします。ハ長調では、次のものです。</p>
      ${tbl(['chord', "土台となる音", 'notes'], M.PRIMARY.map(c => [c.num, `${M.NUMBER[c.d] ?? '1st'} 番目の音、${sh(c.notes[0])}`, L(c.notes)]))}
      <p>この3つを合わせると、音階のすべての音（${M.covered.map(n => T.show(n + '4', false)).join(' ')}）がふくまれるので、その調のほとんどの単純な旋律に和声をつけられます。数えきれないほどのフォーク、ロック、カントリーの曲が、I、IV、Vだけを使っています。</p>
      ${listen(M.PROG.map(i => `[${M.PRIMARY[i].notes.join(' ')}]h`).join(' '), { bpm: 80, text: "I – IV – V – I" })}
    `,
    cam: cam('prim', 40, { dy: 3.6, el: 10 }), lit: 'primary', look: {}, scene: 'prim',
    fig: "ハ長調のI、IV、V",
  },
];

const staffP = { text: "ト音記号の五線譜。", facts: () => [['lines', '5']] };
const kbP = { text: "鍵盤：各キーは、となりから半音はなれている。", facts: () => [["1オクターブの半音の数", '12']] };
export const PLATES = {
  ...Object.fromEntries(['scale', 'gmaj', 'minor', 'ivl', 'triad'].flatMap(k => [[`staff_${k}`, staffP], [`kb_${k}`, kbP]])), kb_prim: kbP,
  scale: { text: "ハ長調の音階。", facts: () => [['notes', L(M.C_MAJ)], ['steps', M.MAJOR.join(' ')]] },
  gmaj: { text: "ト長調の音階。", facts: () => [['notes', L(M.G_MAJ)], ["黒鍵", M.black(M.G_MAJ).map(sh).join(', ')]] },
  minor: { text: "イ短調の自然短音階。", facts: () => [['notes', L(M.A_MIN)], ['steps', M.MINOR.join(' ')]] },
  bottom: { text: "ここのすべての音程の下の音：C。", facts: () => [['note', T.show(M.IVL_FROM)]] },
  top: { text: "上の音。毎回1つずつ高くなる。", facts: s => { const n = M.IVL_TO[M.ivlAt(s).k], i = M.ivlOf(M.IVL_FROM, n); return [["上の音", sh(n)], ['interval', M.NUMBER[i.size]], ["半音", `${i.semis}`]]; } },
  triads: { text: "三和音：根音、第3音、第5音。", facts: s => { const t = M.TRIADS[M.triadAt(s).k]; return [['chord', M.triadName(t)], ['notes', L(t.notes)], ['thirds', M.thirds(t).join(' + ')]]; } },
  primary: { text: "ハ長調の3つの主要和音。", facts: () => M.PRIMARY.map(c => [c.num, L(c.notes)]) },
};

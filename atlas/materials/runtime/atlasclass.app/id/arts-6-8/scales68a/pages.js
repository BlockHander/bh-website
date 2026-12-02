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
    kicker: "Bab 6", title: "Tangga nada, interval, dan akor", sub: "unsur pembangun melodi dan harmoni",
    body: `
      <p class="lede"><b>Tangga nada</b> adalah kumpulan not yang naik berurutan, satu oktaf dari not awal sampai huruf yang sama di atasnya. Kebanyakan melodi dibangun dari salah satunya.</p>
      <p>Langkah di antara not ada dua ukuran. <b>Langkah setengah</b> (H) adalah dari satu tuts ke tuts berikutnya; <b>langkah penuh</b> (W) melewati satu tuts. <b>Tangga nada mayor</b> selalu memakai pola yang sama:</p>
      <p class="lede">${M.MAJOR.join(' ')}</p>
      ${sc(M.C_MAJ, "Tangga nada C mayor")}
      <p>Bila dimulai dari C, pola itu hanya memakai tuts putih. Langkah setengah jatuh di tempat yang tidak ada tuts hitam di antaranya: ${sh(M.C_MAJ[2])}–${sh(M.C_MAJ[3])} dan ${sh(M.C_MAJ[6])}–${sh(M.C_MAJ[7])}.</p>`,
    cam: cam('scale', 52, { dy: 2.6 }), lit: 'scale', look: {}, scene: 'scale',
    fig: "Tangga nada C mayor, langkah demi langkah",
  },
  {
    kicker: '6.1', title: "Tangga nada mayor pada tangga nada dasar lain", sub: "pola yang sama, not awal yang baru",
    body: `
      <p class="lede">Mulailah pola mayor dari not mana pun dan bunyinya tetap “mayor”, hanya lebih tinggi atau lebih rendah. Tetapi mungkin diperlukan tuts hitam.</p>
      <p>Dari G, pola ${M.MAJOR.join(' ')} menghasilkan ${L(M.G_MAJ)}. Not ke-7 harus <b>${sh(M.black(M.G_MAJ)[0])}</b>, bukan F, agar ada langkah penuh sebelumnya dan langkah setengah sesudahnya.</p>
      ${sc(M.G_MAJ, "Tangga nada G mayor")}
      <p>Itulah sebabnya tangga nada dasar G mayor punya satu kres pada tanda kuncinya. D mayor memerlukan dua: ${M.black(M.D_MAJ).map(sh).join(' and ')}.</p>
      <p>Apa pun tangga nada dasarnya, not pertama, yaitu <b>tonika</b>, terasa seperti rumah: melodi yang berakhir di sana terdengar selesai.</p>`,
    cam: cam('gmaj', 52, { dy: 2.6 }), lit: 'gmaj', look: {}, scene: 'gmaj',
    fig: "G mayor memerlukan F♯",
  },
  {
    kicker: '6.2', title: "Tangga nada minor", sub: "pola yang berbeda, bunyi yang lebih gelap",
    body: `
      <p class="lede"><b>Tangga nada minor natural</b> memakai pola langkah yang berbeda:</p>
      <p class="lede">${M.MINOR.join(' ')}</p>
      ${sc(M.A_MIN, "Tangga nada A minor natural")}
      <p>Not ketiganya setengah langkah lebih rendah daripada pada mayor, dan itulah yang memberi minor bunyinya. Banyak pendengar merasa mayor cerah dan minor lebih gelap atau lebih sedih, walaupun musik dalam keduanya bisa gembira atau sedih.</p>
      <p>A minor memakai not yang sama dengan C mayor, hanya dimulai dari ${sh(M.A_MIN[0])}. Tangga nada dasar yang berbagi tanda kunci seperti ini disebut tangga nada <b>relatif</b>: A minor adalah minor relatif dari C mayor.</p>`,
    cam: cam('minor', 52, { dy: 2.6 }), lit: 'minor', look: {}, scene: 'minor',
    fig: "A minor natural",
  },
  {
    kicker: '6.3', title: "Interval", sub: "jarak antara dua not",
    body: `
      <p class="lede"><b>Interval</b> adalah jarak antara dua not. Untuk menamainya, hitung nama huruf dari not bawah sampai not atas, dengan menghitung keduanya.</p>
      ${tbl(["dari C naik ke", "huruf yang dihitung", 'interval', "nada setengah"], M.IVL_TO.map(n => { const i = M.ivlOf(M.IVL_FROM, n); return [sh(n), `${i.size}`, M.NUMBER[i.size], `${i.semis}`]; }))}
      <p>C naik ke E mencakup C, D, E: tiga huruf, jadi ini adalah interval 3 (terts). Dua not yang dimainkan bersamaan membentuk interval <b>harmonik</b>; satu demi satu, interval <b>melodik</b>.</p>
      <p>Jumlah langkah setengah membedakan interval yang bernomor sama: <b>interval 3 mayor</b> mencakup ${M.M3} langkah setengah, <b>interval 3 minor</b> ${M.m3}.</p>
      ${listen(M.IVL_TO.map(n => `[${M.IVL_FROM} ${n}]h`).join(' '), { bpm: 70, text: "Setiap interval naik dari C" })}`,
    cam: cam('ivl', 44, { dy: 2.6 }), lit: 'top', look: {}, scene: 'ivl',
    fig: "Interval naik dari C",
  },
  {
    kicker: '6.4', title: "Triad", sub: "tiga not yang disusun dalam terts",
    body: `
      <p class="lede"><b>Akor</b> adalah tiga not atau lebih yang berbunyi bersamaan. Akor dasarnya adalah <b>triad</b>: sebuah <b>nada dasar</b>, not interval 3 di atasnya, dan not interval 5 di atasnya.</p>
      <p>Pada paranada, triad dalam posisi dasar tampak seperti manusia salju: tiga not pada tiga garis berurutan, atau tiga spasi.</p>
      ${tbl(['triad', 'notes', "terts, dalam langkah setengah"], M.TRIADS.map(t => [M.triadName(t), L(t.notes), M.thirds(t).join(' + ')]))}
      <p>Triad <b>mayor</b> menumpuk interval 3 mayor di bawah interval 3 minor (${M.M3} + ${M.m3}). Triad <b>minor</b> kebalikannya (${M.m3} + ${M.M3}).</p>
      ${listen(M.TRIADS.map(t => `[${t.notes.join(' ')}]h`).join(' '), { bpm: 80, text: "Triad mayor dan minor" })}`,
    cam: cam('triad', 44, { dy: 2.6 }), lit: 'triads', look: {}, scene: 'triad',
    fig: "Triad mayor dan minor",
  },
  {
    kicker: '6.5', title: "Akor-akor utama", sub: "I, IV, dan V",
    body: `
      <p class="lede">Bangun sebuah triad pada setiap not tangga nada dan kamu mendapat akor-akor tangga nada dasar itu, dinamai dengan angka Romawi menurut tempatnya dalam tangga nada.</p>
      <p>Tiga di antaranya mengerjakan sebagian besar tugas. Dalam C mayor, ketiganya adalah:</p>
      ${tbl(['chord', "dibangun pada", 'notes'], M.PRIMARY.map(c => [c.num, `not ke-${M.NUMBER[c.d] ?? '1st'}, ${sh(c.notes[0])}`, L(c.notes)]))}
      <p>Ketiganya bersama memuat setiap not tangga nada (${M.covered.map(n => T.show(n + '4', false)).join(' ')}), sehingga dapat mengharmonisasi hampir semua melodi sederhana dalam tangga nada dasar itu. Tak terhitung lagu rakyat, rock, dan country yang hanya memakai I, IV, dan V.</p>
      ${listen(M.PROG.map(i => `[${M.PRIMARY[i].notes.join(' ')}]h`).join(' '), { bpm: 80, text: "I – IV – V – I" })}`,
    cam: cam('prim', 40, { dy: 3.6, el: 10 }), lit: 'primary', look: {}, scene: 'prim',
    fig: "I, IV, dan V dalam C mayor",
  },
];

const staffP = { text: "Sebuah paranada kunci G.", facts: () => [['lines', '5']] };
const kbP = { text: "Sebuah keyboard: setiap tuts berjarak setengah langkah dari tuts berikutnya.", facts: () => [["setengah langkah dalam satu oktaf", '12']] };
export const PLATES = {
  ...Object.fromEntries(['scale', 'gmaj', 'minor', 'ivl', 'triad'].flatMap(k => [[`staff_${k}`, staffP], [`kb_${k}`, kbP]])), kb_prim: kbP,
  scale: { text: "Tangga nada C mayor.", facts: () => [['notes', L(M.C_MAJ)], ['steps', M.MAJOR.join(' ')]] },
  gmaj: { text: "Tangga nada G mayor.", facts: () => [['notes', L(M.G_MAJ)], ["tuts hitam", M.black(M.G_MAJ).map(sh).join(', ')]] },
  minor: { text: "Tangga nada A minor natural.", facts: () => [['notes', L(M.A_MIN)], ['steps', M.MINOR.join(' ')]] },
  bottom: { text: "Not bawah setiap interval di sini: C.", facts: () => [['note', T.show(M.IVL_FROM)]] },
  top: { text: "Not atas, naik satu langkah setiap kali.", facts: s => { const n = M.IVL_TO[M.ivlAt(s).k], i = M.ivlOf(M.IVL_FROM, n); return [["not atas", sh(n)], ['interval', M.NUMBER[i.size]], ["nada setengah", `${i.semis}`]]; } },
  triads: { text: "Sebuah triad: nada dasar, terts, dan kuint.", facts: s => { const t = M.TRIADS[M.triadAt(s).k]; return [['chord', M.triadName(t)], ['notes', L(t.notes)], ['thirds', M.thirds(t).join(' + ')]]; } },
  primary: { text: "Tiga akor utama C mayor.", facts: () => M.PRIMARY.map(c => [c.num, L(c.notes)]) },
};

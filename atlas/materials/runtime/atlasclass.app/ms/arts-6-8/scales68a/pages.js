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
    kicker: "Bab 6", title: "Skala, selang dan kord", sub: "blok binaan melodi dan harmoni",
    body: `
      <p class="lede"><b>Skala</b> ialah set not yang mendaki mengikut tertib, satu oktaf dari not permulaan ke huruf yang sama di atas. Kebanyakan melodi dibina daripada satu skala.</p>
      <p>Langkah antara not ada dua saiz. <b>Separuh langkah</b> (H) ialah dari satu kekunci ke kekunci seterusnya; <b>langkah penuh</b> (W) melangkau satu kekunci. <b>Skala major</b> sentiasa menggunakan corak yang sama:</p>
      <p class="lede">${M.MAJOR.join(' ')}</p>
      ${sc(M.C_MAJ, "Skala C major")}
      <p>Bermula pada C, corak itu hanya menggunakan kekunci putih. Separuh langkah jatuh di tempat yang tiada kekunci hitam di antaranya: ${sh(M.C_MAJ[2])}–${sh(M.C_MAJ[3])} dan ${sh(M.C_MAJ[6])}–${sh(M.C_MAJ[7])}.</p>`,
    cam: cam('scale', 52, { dy: 2.6 }), lit: 'scale', look: {}, scene: 'scale',
    fig: "Skala C major, langkah demi langkah",
  },
  {
    kicker: '6.1', title: "Skala major dalam kunci lain", sub: "corak yang sama, not permulaan yang baharu",
    body: `
      <p class="lede">Mulakan corak major pada mana-mana not dan ia masih berbunyi “major”, cuma lebih tinggi atau lebih rendah. Tetapi ia mungkin memerlukan kekunci hitam.</p>
      <p>Dari G, corak ${M.MAJOR.join(' ')} menghasilkan ${L(M.G_MAJ)}. Not ke-7 mestilah <b>${sh(M.black(M.G_MAJ)[0])}</b>, bukan F, untuk mengekalkan langkah penuh sebelumnya dan separuh langkah selepasnya.</p>
      ${sc(M.G_MAJ, "Skala G major")}
      <p>Itulah sebabnya kunci G major mempunyai satu kres dalam isyarat kuncinya. D major memerlukan dua: ${M.black(M.D_MAJ).map(sh).join(' and ')}.</p>
      <p>Apa pun kuncinya, not pertama, <b>tonik</b>, terasa seperti rumah: melodi yang berakhir padanya kedengaran selesai.</p>`,
    cam: cam('gmaj', 52, { dy: 2.6 }), lit: 'gmaj', look: {}, scene: 'gmaj',
    fig: "G major memerlukan F♯",
  },
  {
    kicker: '6.2', title: "Skala minor", sub: "corak yang berbeza, bunyi yang lebih gelap",
    body: `
      <p class="lede"><b>Skala minor asli</b> menggunakan corak langkah yang berbeza:</p>
      <p class="lede">${M.MINOR.join(' ')}</p>
      ${sc(M.A_MIN, "Skala A minor asli")}
      <p>Not ketiganya separuh langkah lebih rendah daripada dalam major, dan itulah yang memberi minor bunyinya. Ramai pendengar mendengar major sebagai ceria dan minor sebagai lebih gelap atau sedih, walaupun muzik dalam kedua-duanya boleh gembira atau sedih.</p>
      <p>A minor menggunakan not yang sama seperti C major, cuma bermula dari ${sh(M.A_MIN[0])}. Kunci yang berkongsi isyarat kunci seperti ini dipanggil kunci <b>relatif</b>: A minor ialah minor relatif bagi C major.</p>`,
    cam: cam('minor', 52, { dy: 2.6 }), lit: 'minor', look: {}, scene: 'minor',
    fig: "A minor asli",
  },
  {
    kicker: '6.3', title: "Selang", sub: "jarak antara dua not",
    body: `
      <p class="lede"><b>Selang</b> ialah jarak antara dua not. Untuk menamakannya, kira nama huruf dari not bawah ke not atas, dengan mengira kedua-duanya.</p>
      ${tbl(["dari C naik ke", "huruf yang dikira", 'interval', "semiton"], M.IVL_TO.map(n => { const i = M.ivlOf(M.IVL_FROM, n); return [sh(n), `${i.size}`, M.NUMBER[i.size], `${i.semis}`]; }))}
      <p>C naik ke E merangkumi C, D, E: tiga huruf, jadi ia selang ke-3. Dua not yang dimainkan bersama membentuk selang <b>harmonik</b>; satu selepas yang lain, selang <b>melodik</b>.</p>
      <p>Separuh langkah membezakan selang yang bernombor sama: <b>ke-3 major</b> merangkumi ${M.M3} separuh langkah, <b>ke-3 minor</b> ${M.m3}.</p>
      ${listen(M.IVL_TO.map(n => `[${M.IVL_FROM} ${n}]h`).join(' '), { bpm: 70, text: "Setiap selang naik dari C" })}`,
    cam: cam('ivl', 44, { dy: 2.6 }), lit: 'top', look: {}, scene: 'ivl',
    fig: "Selang naik dari C",
  },
  {
    kicker: '6.4', title: "Triad", sub: "tiga not bertindan dalam sepertiga",
    body: `
      <p class="lede"><b>Kord</b> ialah tiga atau lebih not yang berbunyi bersama. Kord asas ialah <b>triad</b>: satu <b>akar</b>, not ke-3 di atasnya, dan not ke-5 di atasnya.</p>
      <p>Pada staf, triad dalam kedudukan asasnya kelihatan seperti manusia salji: tiga not pada tiga garisan berturut-turut, atau tiga ruang.</p>
      ${tbl(['triad', 'notes', "sepertiga, dalam separuh langkah"], M.TRIADS.map(t => [M.triadName(t), L(t.notes), M.thirds(t).join(' + ')]))}
      <p>Triad <b>major</b> menindan ke-3 major di bawah ke-3 minor (${M.M3} + ${M.m3}). Triad <b>minor</b> sebaliknya (${M.m3} + ${M.M3}).</p>
      ${listen(M.TRIADS.map(t => `[${t.notes.join(' ')}]h`).join(' '), { bpm: 80, text: "Triad major dan minor" })}`,
    cam: cam('triad', 44, { dy: 2.6 }), lit: 'triads', look: {}, scene: 'triad',
    fig: "Triad major dan minor",
  },
  {
    kicker: '6.5', title: "Kord utama", sub: "I, IV dan V",
    body: `
      <p class="lede">Bina triad pada setiap not skala dan anda mendapat kord kunci itu, dinamakan dengan angka Rom mengikut tempatnya dalam skala.</p>
      <p>Tiga daripadanya melakukan kebanyakan kerja. Dalam C major, ia ialah:</p>
      ${tbl(['chord', "dibina pada", 'notes'], M.PRIMARY.map(c => [c.num, `not ${M.NUMBER[c.d] ?? '1st'}, ${sh(c.notes[0])}`, L(c.notes)]))}
      <p>Bersama, ketiga-tiganya mengandungi setiap not skala (${M.covered.map(n => T.show(n + '4', false)).join(' ')}), jadi ia boleh mengharmonikan hampir mana-mana melodi mudah dalam kunci itu. Tidak terkira lagu rakyat, rock dan country menggunakan hanya I, IV dan V.</p>
      ${listen(M.PROG.map(i => `[${M.PRIMARY[i].notes.join(' ')}]h`).join(' '), { bpm: 80, text: "I – IV – V – I" })}`,
    cam: cam('prim', 40, { dy: 3.6, el: 10 }), lit: 'primary', look: {}, scene: 'prim',
    fig: "I, IV dan V dalam C major",
  },
];

const staffP = { text: "Satu staf treble.", facts: () => [['lines', '5']] };
const kbP = { text: "Papan kekunci: setiap kekunci berjarak separuh langkah daripada yang seterusnya.", facts: () => [["separuh langkah dalam satu oktaf", '12']] };
export const PLATES = {
  ...Object.fromEntries(['scale', 'gmaj', 'minor', 'ivl', 'triad'].flatMap(k => [[`staff_${k}`, staffP], [`kb_${k}`, kbP]])), kb_prim: kbP,
  scale: { text: "Skala C major.", facts: () => [['notes', L(M.C_MAJ)], ['steps', M.MAJOR.join(' ')]] },
  gmaj: { text: "Skala G major.", facts: () => [['notes', L(M.G_MAJ)], ["kekunci hitam", M.black(M.G_MAJ).map(sh).join(', ')]] },
  minor: { text: "Skala A minor asli.", facts: () => [['notes', L(M.A_MIN)], ['steps', M.MINOR.join(' ')]] },
  bottom: { text: "Not bawah bagi setiap selang di sini: C.", facts: () => [['note', T.show(M.IVL_FROM)]] },
  top: { text: "Not atas, satu langkah lebih tinggi setiap kali.", facts: s => { const n = M.IVL_TO[M.ivlAt(s).k], i = M.ivlOf(M.IVL_FROM, n); return [["not atas", sh(n)], ['interval', M.NUMBER[i.size]], ["semiton", `${i.semis}`]]; } },
  triads: { text: "Satu triad: akar, ke-3 dan ke-5.", facts: s => { const t = M.TRIADS[M.triadAt(s).k]; return [['chord', M.triadName(t)], ['notes', L(t.notes)], ['thirds', M.thirds(t).join(' + ')]]; } },
  primary: { text: "Tiga kord utama C major.", facts: () => M.PRIMARY.map(c => [c.num, L(c.notes)]) },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Sections, chords and dates come from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 8", title: "Gaya dan bentuk musik", sub: "bagaimana sebuah karya dibangun, dan dari mana gayanya berasal",
    body: `
      <p class="lede"><b>Bentuk</b> adalah rencana sebuah karya musik: bagian-bagiannya, dan urutan kemunculannya.</p>
      <p>Pemusik memberi label huruf pada bagian-bagian. Musik yang sama mendapat huruf yang sama; musik baru mendapat huruf berikutnya. “Twinkle, Twinkle” punya tiga bagian:</p>
      ${tbl(['section', 'words'], M.TW_FORM.map(l => [l, M.TW_WORDS[l]]))}
      <p>Jadi bentuknya <b>${M.TW_FORM.join(' ')}</b>. Kembalinya A di akhir membuatnya terasa lengkap.</p>
      ${listen(M.tokens(M.TW_FORM), { bpm: 140, text: "A B A" })}
      <p>Mendengarkan bentuk berarti mendengarkan <b>pengulangan</b> (ada yang kembali) dan <b>kontras</b> (ada yang baru). Bab ini bergerak dari bentuk pendek ke lagu utuh, lalu ke gaya musik sepanjang sejarah.</p>`,
    cam: cam('open', 52, { dy: 2.4 }), lit: 'twinkleForm', look: {}, scene: 'open',
    fig: "“Twinkle” sebagai A B A",
  },
  {
    kicker: '8.1', title: "Bentuk biner dan terner", sub: "A B, dan A B A",
    body: `
      <p class="lede">Dua bentuk yang paling sederhana punya dua atau tiga bagian.</p>
      ${tbl(['form', 'letters', "apa yang terjadi"], M.FORMS.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p>Bentuk <b>biner</b> terasa seperti pertanyaan dan jawaban. Setiap bagian sering diulang: A A B B.</p>
      <p>Bentuk <b>terner</b> seperti roti lapis: B yang kontras berada di antara dua lapis A. Banyak lagu pengantar tidur, menuet, dan balada pop berbentuk terner.</p>
      <p>Untuk membedakannya, dengarkan di bagian akhir: apakah musik pembukanya kembali?</p>`,
    cam: cam('binary', 40, { dy: 3.2 }), lit: 'f_ternary', look: {}, scene: 'binary',
    fig: "Biner dan terner",
  },
  {
    kicker: '8.2', title: "Rondo, serta tema dan variasi", sub: "tema yang kembali, tema yang berubah",
    body: `
      <p class="lede">Dua bentuk yang lebih panjang dibangun di sekitar satu tema utama.</p>
      ${tbl(['form', 'letters', "apa yang terjadi"], M.LONG.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p>Dalam <b>rondo</b>, A adalah tema seperti refrein yang selalu kamu datangi kembali; B dan C adalah perjalanan sampingan.</p>
      <p>Dalam <b>tema dan variasi</b>, tema dinyatakan, lalu diulang dengan perubahan: ritme baru, hiasan, tangga nada minor, alat musik baru. Kamu masih bisa mengenali lagu di baliknya. Mozart menulis dua belas variasi atas lagu “Twinkle, Twinkle” (K. 265, sekitar 1781–82).</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.TW.A.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: "Tema, baris pertama" })}
      ${score({ clef: 'treble', time: '4/4', notes: `${M.VARIATION.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: "Sebuah variasi dalam not seperdelapan (ditulis untuk buku ini)" })}`,
    cam: cam('rondo', 56, { dy: 3.2 }), lit: 'variations', look: {}, scene: 'rondo',
    fig: "Sebuah rondo dan serangkaian variasi",
  },
  {
    kicker: '8.3', title: "Bait dan refrein", sub: "bentuk kebanyakan lagu populer",
    body: `
      <p class="lede">Kebanyakan lagu pop, rock, country, dan hip-hop memakai <b>bentuk bait–refrein</b>.</p>
      ${tbl(['section', "apa itu"], Object.entries(M.KINDS).map(([, d]) => d.split(': ')))}
      <p>Urutan yang umum: ${M.SONG.map(s => s[0]).join(', ')}. Refrein muncul ${M.choruses} kali, sehingga itulah bagian yang diingat dan dinyanyikan bersama oleh semua orang.</p>
      <p>Bait-bait berbagi musiknya tetapi menceritakan kisah dengan kata-kata baru. Jembatan memberi kontras, sehingga refrein terakhir terasa segar. Dalam huruf, lagu ini adalah ${M.SONG.map(s => s[1] === 'V' ? 'A' : s[1] === 'C' ? 'B' : s[1] === 'B' ? 'C' : '').filter(Boolean).join(' ')}, tidak menghitung intro dan outro.</p>`,
    cam: cam('song', 66, { dy: 2.6 }), lit: 'songForm', look: {}, scene: 'song',
    fig: "Sebuah lagu bait–refrein",
  },
  {
    kicker: '8.4', title: "Blues 12 birama", sub: "satu pola akor di balik ribuan lagu",
    body: `
      <p class="lede"><b>Blues</b> tumbuh dari lagu kerja dan spiritual orang Afrika-Amerika di Amerika Serikat bagian selatan pada akhir 1800-an dan awal 1900-an. Bentuknya yang paling terkenal adalah <b>blues 12 birama</b>: dua belas birama hanya dengan tiga akor.</p>
      ${tbl(['line', 'bars', 'chords'], [0, 1, 2].map(r => [`${r + 1}`, `${r * 4 + 1}–${r * 4 + 4}`, M.BLUES.slice(r * 4, r * 4 + 4).join(' ')]))}
      <p>Dari ${M.BLUES.length} birama, I memakai ${M.bars('I')}, IV memakai ${M.bars('IV')}, dan V memakai ${M.bars('V')}. Kata-katanya sering mengikuti baris-barisnya juga: satu baris dinyanyikan, diulang, lalu dijawab.</p>
      <p>Jazz, rock and roll, dan rhythm and blues semuanya tumbuh darinya; lagu rock and roll awal memakai pola 12 birama berulang kali.</p>
      ${listen(M.bluesTokens(), { bpm: 160, text: "Blues 12 birama dalam C" })}`,
    cam: cam('blues', 54, { dy: 4.6 }), lit: 'blues', look: {}, scene: 'blues',
    fig: "Dua belas birama, tiga akor",
  },
  {
    kicker: '8.5', title: "Gaya sepanjang waktu", sub: "zaman dan genre",
    body: `
      <p class="lede"><b>Gaya</b> atau <b>genre</b> adalah keluarga musik yang berbagi ciri: alat musiknya, ritmenya, bentuknya, dan orang-orang yang menjadi tujuannya dibuat.</p>
      ${tbl(["zaman musik klasik Barat", 'about', 'composers'], M.ERAS.map(([n, a, b, w]) => [n, `${a}–${b === 2000 ? 'today' : b}`, w]))}
      ${tbl(["gaya populer", "terbentuk", 'where'], M.GENRES.map(([n, y, p]) => [n, n === 'the blues' ? "akhir 1800-an–awal 1900-an" : n === 'jazz' ? "awal 1900-an" : `${Math.floor(y / 10) * 10}s`, p]))}
      <p>Setiap budaya juga punya tradisinya sendiri: orkestra gamelan berisi gong di Indonesia, mariachi di Meksiko, drum bicara dari Afrika Barat. Ketika kamu bertemu musik yang belum dikenal, tanyakan: siapa yang membuatnya, untuk acara apa, dan alat musik, ritme, serta bentuk apa yang dipakainya?</p>`,
    cam: cam('eras', 76, { dy: 2.2 }), lit: 'genres', look: {}, scene: 'eras',
    fig: "Zaman dan genre",
  },
];

export const PLATES = {
  twinkleForm: { text: "“Twinkle, Twinkle” dalam bagian-bagian.", facts: () => [['form', M.TW_FORM.join(' ')], ['sections', `${M.TW_FORM.length}`]] },
  ...Object.fromEntries(M.FORMS.map(([n, ls, d]) => [`f_${n}`, { text: `Bentuk ${n[0].toUpperCase() + n.slice(1)}: ${d}.`, facts: () => [['letters', ls.join(' ')]] }])),
  rondoForm: { text: "Bentuk rondo: tema A kembali di antara bagian-bagian baru.", facts: () => [['letters', M.RONDO.join(' ')], ["kali A terdengar", `${M.RONDO.filter(l => l === 'A').length}`]] },
  variations: { text: "Tema dan variasi: temanya, lalu versi-versi yang diubah darinya.", facts: () => [['letters', M.VARS.join(' ')], ['variations', `${M.VARS.length - 1}`]] },
  songForm: { text: "Sebuah lagu bait–refrein, bagian-bagiannya digambar sepanjang durasinya.", facts: s => { const [n, k] = M.SONG[M.songAt(s).k]; return [['now', n], ['is', M.KINDS[k].split(': ')[1]]]; } },
  blues: { text: "Blues 12 birama: tiga baris yang masing-masing empat birama.", facts: s => { const k = M.barAt(s).k; return [['bar', `${k + 1} of ${M.BLUES.length}`], ['chord', M.BLUES[k]]]; } },
  eras: { text: "Zaman musik klasik Barat, dengan tahun yang dibulatkan.", facts: () => M.ERAS.map(([n, a, b]) => [n, `${a}–${b === 2000 ? 'today' : b}`]) },
  genres: { text: "Empat gaya populer, kira-kira pada saat masing-masing terbentuk.", facts: () => M.GENRES.map(([n, , p]) => [n, p]) },
};

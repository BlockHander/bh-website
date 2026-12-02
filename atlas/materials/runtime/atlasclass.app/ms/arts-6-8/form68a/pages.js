// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Sections, chords and dates come from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 8", title: "Gaya muzik dan bentuk", sub: "bagaimana sesebuah karya dibina, dan dari mana gayanya datang",
    body: `
      <p class="lede"><b>Bentuk</b> ialah pelan sesebuah karya muzik: bahagiannya, dan susunan kemunculannya.</p>
      <p>Pemuzik melabelkan bahagian dengan huruf. Muzik yang sama mendapat huruf yang sama; muzik baharu mendapat huruf seterusnya. “Twinkle, Twinkle” ada tiga bahagian:</p>
      ${tbl(['section', 'words'], M.TW_FORM.map(l => [l, M.TW_WORDS[l]]))}
      <p>Jadi bentuknya ialah <b>${M.TW_FORM.join(' ')}</b>. Kembalinya A di hujung menjadikannya terasa lengkap.</p>
      ${listen(M.tokens(M.TW_FORM), { bpm: 140, text: "A B A" })}
      <p>Mendengar bentuk bermaksud mendengar <b>pengulangan</b> (sesuatu kembali) dan <b>kontras</b> (sesuatu yang baharu). Bab ini bermula daripada bentuk pendek hingga keseluruhan lagu, kemudian kepada gaya muzik sepanjang sejarah.</p>`,
    cam: cam('open', 52, { dy: 2.4 }), lit: 'twinkleForm', look: {}, scene: 'open',
    fig: "“Twinkle” sebagai A B A",
  },
  {
    kicker: '8.1', title: "Bentuk binari dan ternari", sub: "A B, dan A B A",
    body: `
      <p class="lede">Dua bentuk paling mudah mempunyai dua atau tiga bahagian.</p>
      ${tbl(['form', 'letters', "apa yang berlaku"], M.FORMS.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p>Bentuk <b>binari</b> terasa seperti soalan dan jawapan. Setiap bahagian sering diulang: A A B B.</p>
      <p>Bentuk <b>ternari</b> seperti sandwic: B yang berkontras terletak di antara dua kepingan A. Banyak lagu dodoi, minuet dan balada pop ialah ternari.</p>
      <p>Untuk membezakannya, dengar di hujung: adakah muzik pembukaan kembali?</p>`,
    cam: cam('binary', 40, { dy: 3.2 }), lit: 'f_ternary', look: {}, scene: 'binary',
    fig: "Binari dan ternari",
  },
  {
    kicker: '8.2', title: "Rondo, serta tema dan variasi", sub: "tema yang kembali, tema yang berubah",
    body: `
      <p class="lede">Dua bentuk yang lebih panjang dibina sekitar satu tema utama.</p>
      ${tbl(['form', 'letters', "apa yang berlaku"], M.LONG.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p>Dalam <b>rondo</b>, A ialah tema seperti korus yang sentiasa anda pulang kepadanya; B dan C ialah lawatan sampingan.</p>
      <p>Dalam <b>tema dan variasi</b>, tema dinyatakan, kemudian diulang dengan perubahan: rentak baharu, hiasan, kunci minor, alat muzik baharu. Anda masih boleh mengenali melodi di bawahnya. Mozart menulis dua belas variasi atas melodi “Twinkle, Twinkle” (K. 265, kira-kira 1781–82).</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.TW.A.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: "Tema, baris pertama" })}
      ${score({ clef: 'treble', time: '4/4', notes: `${M.VARIATION.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: "Satu variasi dalam not kelapan (ditulis untuk buku ini)" })}`,
    cam: cam('rondo', 56, { dy: 3.2 }), lit: 'variations', look: {}, scene: 'rondo',
    fig: "Sebuah rondo dan satu set variasi",
  },
  {
    kicker: '8.3', title: "Rangkap dan korus", sub: "bentuk kebanyakan lagu popular",
    body: `
      <p class="lede">Kebanyakan lagu pop, rock, country dan hip-hop menggunakan <b>bentuk rangkap–korus</b>.</p>
      ${tbl(['section', "apa itu"], Object.entries(M.KINDS).map(([, d]) => d.split(': ')))}
      <p>Susunan lazim: ${M.SONG.map(s => s[0]).join(', ')}. Korus muncul ${M.choruses} kali, jadi ia bahagian yang diingati dan dinyanyikan bersama oleh semua orang.</p>
      <p>Rangkap berkongsi muziknya tetapi menceritakan kisah dengan perkataan baharu. Bridge memberi kontras, jadi korus terakhir terasa segar. Dalam huruf, lagu ini ialah ${M.SONG.map(s => s[1] === 'V' ? 'A' : s[1] === 'C' ? 'B' : s[1] === 'B' ? 'C' : '').filter(Boolean).join(' ')}, tidak termasuk intro dan outro.</p>`,
    cam: cam('song', 66, { dy: 2.6 }), lit: 'songForm', look: {}, scene: 'song',
    fig: "Lagu rangkap–korus",
  },
  {
    kicker: '8.4', title: "Blues 12 bar", sub: "satu corak kord di sebalik beribu-ribu lagu",
    body: `
      <p class="lede"><b>Blues</b> berkembang daripada lagu kerja dan spiritual Afrika Amerika di Selatan Amerika pada lewat 1800-an dan awal 1900-an. Bentuknya yang paling terkenal ialah <b>blues 12 bar</b>: dua belas ukuran (bar) pada hanya tiga kord.</p>
      ${tbl(['line', 'bars', 'chords'], [0, 1, 2].map(r => [`${r + 1}`, `${r * 4 + 1}–${r * 4 + 4}`, M.BLUES.slice(r * 4, r * 4 + 4).join(' ')]))}
      <p>Daripada ${M.BLUES.length} bar, I mengambil ${M.bars('I')}, IV mengambil ${M.bars('IV')} dan V mengambil ${M.bars('V')}. Perkataannya sering mengikut baris juga: satu baris dinyanyikan, diulang, kemudian dijawab.</p>
      <p>Jaz, rock and roll serta rhythm and blues semuanya berkembang daripadanya; lagu rock and roll awal menggunakan corak 12 bar berulang kali.</p>
      ${listen(M.bluesTokens(), { bpm: 160, text: "Blues 12 bar dalam C" })}`,
    cam: cam('blues', 54, { dy: 4.6 }), lit: 'blues', look: {}, scene: 'blues',
    fig: "Dua belas bar, tiga kord",
  },
  {
    kicker: '8.5', title: "Gaya sepanjang masa", sub: "zaman dan genre",
    body: `
      <p class="lede"><b>Gaya</b> atau <b>genre</b> ialah keluarga muzik yang berkongsi ciri: alat muziknya, rentak, bentuk dan orang yang untuknya ia dicipta.</p>
      ${tbl(["zaman muzik klasik Barat", 'about', 'composers'], M.ERAS.map(([n, a, b, w]) => [n, `${a}–${b === 2000 ? 'today' : b}`, w]))}
      ${tbl(["gaya popular", "mula terbentuk", 'where'], M.GENRES.map(([n, y, p]) => [n, n === 'the blues' ? "lewat 1800-an–awal 1900-an" : n === 'jazz' ? "awal 1900-an" : `${Math.floor(y / 10) * 10}s`, p]))}
      <p>Setiap budaya juga mempunyai tradisinya sendiri: orkestra gamelan gong di Indonesia, mariachi di Mexico, dram bercakap di Afrika Barat. Apabila anda bertemu muzik yang tidak dikenali, tanyalah: siapa yang mencipta, untuk majlis apa, dan alat muzik, rentak dan bentuk apa yang digunakannya?</p>`,
    cam: cam('eras', 76, { dy: 2.2 }), lit: 'genres', look: {}, scene: 'eras',
    fig: "Zaman dan genre",
  },
];

export const PLATES = {
  twinkleForm: { text: "“Twinkle, Twinkle” mengikut bahagian.", facts: () => [['form', M.TW_FORM.join(' ')], ['sections', `${M.TW_FORM.length}`]] },
  ...Object.fromEntries(M.FORMS.map(([n, ls, d]) => [`f_${n}`, { text: `Bentuk ${n[0].toUpperCase() + n.slice(1)}: ${d}.`, facts: () => [['letters', ls.join(' ')]] }])),
  rondoForm: { text: "Bentuk rondo: tema A kembali di antara bahagian baharu.", facts: () => [['letters', M.RONDO.join(' ')], ["kali A didengar", `${M.RONDO.filter(l => l === 'A').length}`]] },
  variations: { text: "Tema dan variasi: tema, kemudian versi yang diubah daripadanya.", facts: () => [['letters', M.VARS.join(' ')], ['variations', `${M.VARS.length - 1}`]] },
  songForm: { text: "Lagu rangkap–korus, bahagiannya dilukis sepanjang tempoh ia berlangsung.", facts: s => { const [n, k] = M.SONG[M.songAt(s).k]; return [['now', n], ['is', M.KINDS[k].split(': ')[1]]]; } },
  blues: { text: "Blues 12 bar: tiga baris, setiap satu empat bar.", facts: s => { const k = M.barAt(s).k; return [['bar', `${k + 1} of ${M.BLUES.length}`], ['chord', M.BLUES[k]]]; } },
  eras: { text: "Zaman muzik klasik Barat, dengan tarikh dibundarkan.", facts: () => M.ERAS.map(([n, a, b]) => [n, `${a}–${b === 2000 ? 'today' : b}`]) },
  genres: { text: "Empat gaya popular, pada kira-kira bila setiap satu terbentuk.", facts: () => M.GENRES.map(([n, , p]) => [n, p]) },
};

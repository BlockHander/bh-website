// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The article and every sentence quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const article = M.ARTICLE.map(p => q(p.join(' '))).join('');
const S = i => M.SENTENCES[i];

export const PAGES = [
  {
    kicker: "Bab 4", title: "Membaca teks informasi", sub: "gagasan utama, bukti, dan struktur",
    body: `
      <p class="lede">Teks informasi menjelaskan cara kerja dunia. Membacanya dengan baik berarti menemukan pokok pikiran, fakta yang mendukungnya, dan cara penulis menyusunnya.</p>
      <p>Bab ini membaca satu artikel pendek, “${M.TITLE}”:</p>
      ${article}`,
    cam: { target: [ST.dance + 0.2, 0, 0], az: -10, el: 12, dist: 50 }, lit: 'waggle', look: {}, scene: 'dance',
    fig: "The waggle dance, and the flight it points to",
  },
  {
    kicker: "4.1 · Kelas 6", title: "Gagasan utama dan detail pendukung", sub: "tentang apa teks ini sebagian besar",
    body: `
      <p class="lede"><b>Gagasan utama</b> (atau ide pokok) adalah hal terpenting dalam sebuah teks. <b>Detail pendukung</b> adalah fakta, contoh, dan penjelasan yang mengembangkannya.</p>
      <p>Gagasan utama artikel ini: “${M.CENTRAL}” Setiap paragraf berikutnya mendukungnya: ${M.DETAILS.map(d => d.text).join('; ')}.</p>
      <p>Untuk menemukan gagasan utama, tanyakan apa yang sama pada setiap paragraf. Paragraf pertama sering menunjuk ke arahnya (“She has told them where to go with a dance”). Lalu periksa: apakah setiap detail membantu menjelaskannya? Kalau tidak, detail itu bukan bagian dari gagasan utama.</p>`,
    cam: { target: [ST.central, 0.2, 0], az: -6, el: 8, dist: 40 }, lit: 'idea', look: {}, scene: 'central',
    fig: "Satu gagasan utama di atas empat penopang",
  },
  {
    kicker: "4.2 · Kelas 7", title: "Mengutip bukti dari teks", sub: "dukungan terkuat, dikutip",
    body: `
      <p class="lede">Pernyataan tentang sebuah teks membutuhkan <b>bukti</b>: kata-kata dari teks yang menunjukkan bahwa pernyataan itu benar. Sebagian bukti lebih kuat daripada bukti lain.</p>
      <p>Pernyataan: “${M.CLAIM}” Pada gambar, tiga kalimat dicoba satu per satu.</p>
      <p>“${S(M.EVIDENCE[0].s)}” adalah yang <b>paling kuat</b>: ${M.EVIDENCE[0].why}. “${S(M.EVIDENCE[1].s)}” memberi <b>sedikit</b> dukungan: ${M.EVIDENCE[1].why}. “${S(M.EVIDENCE[2].s)}” <b>tidak berkaitan</b>: ${M.EVIDENCE[2].why}.</p>
      <p>Kutip bukti dengan menulis kata-kata persisnya dalam tanda kutip, lalu jelaskan bagaimana kata-kata itu mendukung pernyataanmu. Pakai beberapa kutipan kalau satu tidak cukup.</p>`,
    cam: { target: [ST.cite + 1.6, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'evidence', look: {}, scene: 'cite',
    fig: "Tiga kalimat, satu pernyataan",
  },
  {
    kicker: "4.3 · Kelas 6", title: "Struktur teks", sub: "cara penulis menyusun informasi",
    body: `
      <p class="lede"><b>Struktur teks</b> adalah pola yang dipakai penulis untuk menyusun gagasan. Ada lima yang umum.</p>
      <table class="data"><tr><th>struktur</th><th>kata penanda</th></tr>${M.STRUCTURES.map(s => `<tr><td>${s.name}</td><td><i>${s.signal}</i></td></tr>`).join('')}</table>
      <p>“${M.TITLE}” sebagian besar berstruktur <b>deskripsi</b>: teks ini menggambarkan tarian itu dan arti tiap bagiannya. Di dalamnya, paragraf kedua memakai <b>urutan</b> (“Then she circles back”). Penulis sering mencampur struktur; sebutkan yang paling banyak menyusun teks.</p>
      <p>Mengenali struktur membantu kamu membuat catatan: urutan menjadi daftar bernomor, perbandingan menjadi bagan dua kolom.</p>`,
    cam: { target: [ST.structures, 0, 0], az: 0, el: 8, dist: 48 }, lit: 'pointer', look: {}, scene: 'structures',
    fig: "Lima struktur",
  },
  {
    kicker: "4.4 · Kelas 8", title: "Cara paragraf membangun gagasan", sub: "setiap kalimat punya tugas",
    body: `
      <p class="lede">Dalam paragraf yang tersusun baik, setiap kalimat berperan mengembangkan satu gagasan kunci.</p>
      ${q(M.ARTICLE[M.PARA].join(' '))}
      <p>${M.ARTICLE[M.PARA].map((t, i) => `${M.ROLES[i].role}, “${t}”, ${M.ROLES[i].does}.`).join(' ')}</p>
      <p>Saat menganalisis paragraf, katakan apa yang ditambahkan tiap kalimat: apakah ia menyatakan gagasan, mendefinisikan istilah, memberi contoh, atau menjelaskan sebab? Hapus satu kalimat dan lihat apa yang hilang dari paragraf itu.</p>`,
    cam: { target: [ST.para, 0.2, 0], az: 0, el: 8, dist: 44 }, lit: 'topic', look: {}, scene: 'para',
    fig: "Tiga kalimat, bertumpuk",
  },
  {
    kicker: "4.5 · Kelas 6", title: "Teks dan visual bersama-sama", sub: "diagram mengatakan apa yang tidak bisa dikatakan kata-kata",
    body: `
      <p class="lede">Teks informasi sering menambahkan <b>fitur teks</b>: judul bagian, foto, keterangan gambar, peta, dan diagram. Masing-masing menambah informasi yang tidak ada dalam kata-kata saja.</p>
      <p>Gambar ini adalah diagram untuk artikel tersebut. Di kiri, sarang lebah: jalur goyang lebah miring ${M.ANGLE}° ke kanan dari arah lurus ke atas. Di kanan, tanah dilihat dari atas: bunga-bunga berada ${M.ANGLE}° di sebelah kanan matahari. Kata-kata menyebut bahwa sudutnya sama; diagram membuatmu bisa melihatnya.</p>
      <p>Untuk memakai visual, bacalah bersama teks: apa arti tiap bagiannya, dan kalimat mana yang dijelaskannya? Di sini diagram menggambarkan satu kalimat: “${S(8)}”</p>
      <p>Artikel ditutup dengan ilmuwan yang menemukan hal ini, Karl von Frisch, yang berbagi Hadiah Nobel ${M.NOBEL.year} pada ${M.NOBEL.prize} dengan ${M.NOBEL.with.join(' and ')}.</p>`,
    cam: { target: [ST.dance + 0.2, 0, 0], az: -18, el: 16, dist: 44 }, lit: 'flight', look: {}, scene: 'dance',
    fig: "Diagram tarian itu",
  },
];

export const PLATES = {
  comb: { text: "Sarang lebah: dinding tegak di dalam sarang yang gelap. Di sana, lurus ke atas berarti matahari.", facts: () => [] },
  waggle: { text: "Jalur goyang: sudutnya dari arah lurus ke atas adalah sudut terbang dari matahari.", facts: () => [['angle', `${M.ANGLE}° ke kanan dari atas`]] },
  bee: { text: "Lebah yang menari, bergoyang di jalur lurus lalu berputar kembali.", facts: s => { const b = M.bee(M.U(s, 'dance')); return [['now', b.run ? "jalur goyang" : `lingkaran kembali, ${b.side < 0 ? 'left' : 'right'}`]]; } },
  field: { text: "Di luar, dilihat dari atas: sarang, arah matahari, dan bunga-bunga.", facts: () => [['flowers', `${M.ANGLE}° di sebelah kanan matahari`]] },
  flight: { text: "Penerbangan yang digambarkan oleh tarian itu.", facts: () => [['direction', `${M.ANGLE}° di sebelah kanan matahari`], ['distance', "ditunjukkan oleh panjang jalur"]] },
  pillars: { text: "Detail pendukung, satu dari tiap paragraf berikutnya.", facts: () => M.DETAILS.map(d => [`paragraph ${d.para + 1}`, d.text]) },
  idea: { text: "Gagasan utama seluruh artikel.", facts: () => [['idea', M.CENTRAL]] },
  article: { text: "Artikel, satu batang untuk tiap kalimat.", facts: () => [['sentences', `${M.SENTENCES.length}`], ['paragraphs', `${M.ARTICLE.length}`]] },
  claim: { text: "Pernyataan tentang artikel yang membutuhkan bukti.", facts: () => [['claim', M.CLAIM]] },
  evidence: { text: "Kalimat yang diajukan sebagai bukti, dari yang terkuat sampai yang tidak berkaitan.", facts: s => { const e = M.EVIDENCE[M.citeAt(M.U(s, 'cite'))]; return [["yang ini", e.strength]]; } },
  shapes: { text: "Lima struktur teks, masing-masing digambar sebagai bentuk bagian-bagiannya.", facts: () => [] },
  pointer: { text: "Struktur yang sedang ditampilkan.", facts: s => { const st = M.STRUCTURES[M.structAt(M.U(s, 'structures'))]; return [['structure', st.name], ["kata penanda", st.signal]]; } },
  paragraph: { text: "Paragraf ketiga, kalimat-kalimatnya bertumpuk berurutan.", facts: () => [['sentences', `${M.ARTICLE[M.PARA].length}`]] },
  topic: { text: "Kalimat topik: gagasan yang dikembangkan paragraf itu.", facts: () => [['sentence', M.ARTICLE[M.PARA][0]]] },
};

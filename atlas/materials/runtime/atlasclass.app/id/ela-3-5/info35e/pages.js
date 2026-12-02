// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The articles come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const text = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${[].concat(paras).map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Membaca teks informasi", sub: "gagasan utama, struktur, bukti, dan kisah",
    body: `
      <p class="lede">Teks informasi mengajarkan fakta tentang dunia nyata: artikel, buku pelajaran, situs web, panduan cara melakukan sesuatu.</p>
      ${text(M.BEES.join(' '), "“The Busy Hive,” ditulis untuk Atlas")}
      <p>Setiap artikel yang baik disusun di sekitar satu <b>gagasan utama</b> (main idea), yang ditopang oleh <b>detail penting</b> (key details), seperti papan meja di atas kaki-kakinya. Itulah gambarnya.</p>`,
    cam: cam('table', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'mnIdea', look: {}, scene: 'table',
    fig: "Sebuah gagasan utama di atas detail pentingnya",
  },
  {
    kicker: "4.1 · Kelas 3–5", title: "Gagasan utama dan detail penting", sub: "tentang apa teks ini sebagian besar",
    body: `
      <p class="lede"><b>Gagasan utama</b> adalah poin terpenting yang disampaikan sebuah teks tentang topiknya. <b>Detail penting</b> mendukungnya.</p>
      <p>Topik “The Busy Hive” adalah lebah madu. Gagasan utamanya: <b>${M.MAIN}</b></p>
      <ul class="rules">${M.KEY.map(k => `<li>${k}</li>`).join('')}</ul>
      <p>Tidak semua detail itu penting. “${M.BEES[4]}” menarik, tetapi jika dihilangkan, gagasan utamanya tetap berdiri. Pada gambar, detail ini melayang pergi.</p>
      <p>Untuk menemukan gagasan utama, tanyakan: apa yang dikatakan sebagian besar kalimat tentang topiknya? Periksa judul, kalimat pertama, dan kalimat terakhir.</p>`,
    cam: cam('table', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'mnDetails', look: {}, scene: 'table',
    fig: "Detail penting menopang gagasan",
  },
  {
    kicker: "4.2 · Kelas 3–4", title: "Fitur teks", sub: "membantu di luar kata-kata",
    body: `
      <p class="lede"><b>Fitur teks</b> (text features) adalah bagian-bagian halaman yang membantumu menemukan dan memahami informasi.</p>
      ${rows(['feature', "fungsinya"], [...M.FEATURES, ...M.MORE_FEATURES])}
      <p>Sebelum membaca, lihat fitur-fiturnya untuk mengetahui apa yang akan dibahas teks. Setelah membaca, pakailah untuk menemukan fakta dengan cepat.</p>
      <p>Gambar, diagram, peta, dan bagan memberi informasi yang tidak diberikan kata-kata. Bacalah dengan seksama seperti membaca kalimat.</p>`,
    cam: cam('features', 10.5, { az: -6, el: 4, dx: 1.2 }), lit: 'ftFeatures', look: {}, scene: 'features',
    fig: "Fitur-fitur sebuah halaman",
  },
  {
    kicker: "4.3 · Kelas 4–5", title: "Struktur teks", sub: "bagaimana sebuah teks diatur",
    body: `
      <p class="lede">Penulis mengatur informasi dalam pola yang disebut <b>struktur teks</b> (text structures). <b>Kata penanda</b> (signal words) menunjukkan setiap struktur.</p>
      ${rows(['structure', "ini menunjukkan", "kata penanda"], M.STRUCT)}
      <p>“The Busy Hive” adalah sebuah deskripsi: ia menyampaikan fakta tentang satu topik. Resep adalah urutan (sequence). Artikel tentang mengapa sungai banjir adalah sebab dan akibat (cause and effect).</p>
      <p>Mengetahui strukturnya membantumu membuat catatan. Urutan masuk dalam daftar bernomor; perbandingan masuk dalam diagram Venn.</p>`,
    cam: cam('structure', 17, { az: 6, el: 6, dy: 0.2 }), lit: 'srShapes', look: {}, scene: 'structure',
    fig: "Lima cara mengatur",
  },
  {
    kicker: "4.4 · Kelas 3–5", title: "Sebab dan akibat", sub: "menjelaskan bagaimana dan mengapa",
    body: `
      <p class="lede"><b>Sebab</b> (cause) adalah mengapa sesuatu terjadi. <b>Akibat</b> (effect) adalah apa yang terjadi. Sering kali setiap akibat menjadi sebab bagi yang berikutnya.</p>
      ${text("The sun heats the water in a lake, so some of it evaporates and becomes vapor. The vapor rises and cools. As a result, it condenses into tiny drops that form clouds. When the drops grow too heavy, they fall as rain.", "“Where Rain Comes From,” ditulis untuk Atlas")}
      <p>Gambar ini merobohkan langkah-langkahnya seperti domino:</p>
      <ul class="rules">${M.CHAIN.map((t, i) => `<li>${i + 1}. ${t}</li>`).join('')}</ul>
      <p>Saat menjelaskan proses sains atau suatu masa dalam sejarah, pakailah kata <i>because</i>, <i>so</i>, dan <i>as a result</i> untuk menunjukkan apa yang menyebabkan apa.</p>`,
    cam: cam('domino', 12, { az: -10, el: 8, dy: 0.6 }), lit: 'dmChain', look: {}, scene: 'domino',
    fig: "Setiap akibat menyebabkan yang berikutnya",
  },
  {
    kicker: "4.5 · Kelas 3–5", title: "Alasan dan bukti", sub: "bagaimana penulis mendukung sebuah pendapat",
    body: `
      <p class="lede">Penulis menyampaikan <b>pendapat</b> (points), dan mendukungnya dengan <b>alasan</b> (reasons). Alasan yang baik berdiri di atas <b>bukti</b> (evidence): fakta, angka, contoh.</p>
      <p>Pendapat: <b>${M.POINT}</b></p>
      ${rows(['reason', 'evidence'], M.REASONS.map(r => [r.reason, r.evidence ?? "<i>tidak ada</i>"]))}
      <p>Alasan ketiga tidak punya bukti, jadi lemah. Pada gambar, tiangnya bergoyang.</p>
      <p>Saat membaca, tanyakan: alasan apa yang diberikan penulis, dan bukti apa yang mendukung masing-masing? Alasan tanpa fakta di baliknya hanyalah opini.</p>`,
    cam: cam('support', 11.5, { az: 6, el: 6, dy: 0.4 }), lit: 'spEvidence', look: {}, scene: 'support',
    fig: "Sebuah pendapat di atas alasan dan bukti",
  },
  {
    kicker: "4.6 · Kelas 4–5", title: "Kisah firsthand dan secondhand", sub: "siapa yang ada di sana",
    body: `
      <p class="lede"><b>Kisah firsthand</b> (firsthand account) ditulis oleh orang yang ada di sana. <b>Kisah secondhand</b> (secondhand account) ditulis oleh orang yang mengetahuinya kemudian.</p>
      ${text(M.FIRST, "firsthand: catatan harian, ditulis untuk Atlas")}
      ${text(M.SECOND, "secondhand: artikel berita, ditulis untuk Atlas")}
      ${rows(['', 'firsthand', 'secondhand'], [['uses', "<i>I</i>, <i>we</i>", "<i>he</i>, <i>she</i>, <i>they</i>"], ['gives', "perasaan dan indra", "fakta, angka, tanggal"], ['from', "ingatan tentang berada di sana", "catatan, wawancara, penelitian"]])}
      <p>Bacalah keduanya untuk mendapat gambaran utuh. Hanya anak perempuan itu yang memberi tahu bagaimana rasanya; hanya reporter yang memberi tahu berapa biayanya. Menggabungkan dua teks memungkinkanmu menulis atau berbicara tentang suatu topik dengan pengetahuan yang lebih banyak.</p>`,
    cam: cam('accounts', 11, { az: 8, el: 8, dx: 1, dy: 0.4 }), lit: 'acFirst', look: {}, scene: 'accounts',
    fig: "Satu yang ada di sana, satu yang tidak",
  },
];

export const PLATES = {
  mnIdea: { text: "Gagasan utama: tentang apa seluruh teks ini sebagian besar.", facts: () => [["gagasan utama", M.MAIN]] },
  mnDetails: { text: "Detail penting yang menopang gagasan utama.", facts: () => M.KEY.map((k, i) => [`detail ${i + 1}`, k]) },
  mnExtra: { text: "Menarik, tetapi gagasan utama tetap berdiri tanpanya.", facts: () => [['detail', M.EXTRA]] },
  ftPage: { text: "Satu halaman artikel: garis-garisnya adalah tulisannya.", facts: () => [['features', String(M.FEATURES.length)]] },
  ftFeatures: { text: "Ciri-ciri halaman, dinyalakan satu per satu.", facts: s => [['feature', M.FEATURES[M.feat2(s.c)][0]], ['does', M.FEATURES[M.feat2(s.c)][1]]] },
  srShapes: { text: "Lima struktur, masing-masing berbentuk tertentu: deskripsi, urutan, perbandingan, sebab akibat, dan masalah dan solusi.", facts: s => [['structure', M.STRUCT[M.struct3(s.c)][0]], ["kata penanda", M.STRUCT[M.struct3(s.c)][2]]] },
  dmChain: { text: "Setiap domino adalah satu langkah; setiap yang jatuh menyebabkan yang berikutnya jatuh.", facts: () => M.CHAIN.map((t, i) => [`step ${i + 1}`, t]) },
  spPoint: { text: "Pendapat penulis.", facts: () => [['point', M.POINT]] },
  spReasons: { text: "Alasan yang mendukung pendapat itu.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  spEvidence: { text: "Fakta di bawah alasan-alasan itu.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ?? "tanpa bukti"]) },
  acEvent: { text: "Apa yang terjadi: jembatan dibuka.", facts: () => [['event', "the Riverside Bridge opens"]] },
  acFirst: { text: "Saksi: dia ada di sana.", facts: () => [['account', 'firsthand'], ['writer', M.ACCOUNTS.first]] },
  acSecond: { text: "Wartawan: tahu tentang kejadian itu belakangan.", facts: () => [['account', 'secondhand'], ['writer', M.ACCOUNTS.second]] },
};

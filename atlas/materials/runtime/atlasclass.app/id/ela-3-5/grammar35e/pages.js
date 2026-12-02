// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The sentences come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ex = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;
const SENT = M.SENT.map(s => s[0]).join(' ');

export const PAGES = [
  {
    kicker: "Bab 7", title: "Tata bahasa dan kaidah penulisan", sub: "jenis kata, waktu kata kerja (tense), koma, dan tanda kutip",
    body: `
      <p class="lede">Tata bahasa adalah cara kata-kata disusun menjadi kalimat. Konvensi adalah aturan yang disepakati untuk huruf kapital, tanda baca, dan ejaan.</p>
      ${ex(SENT)}
      <p>Pada gambar, setiap kata dalam kalimat ini punya tugas. Perhatikan kata benda naik bersama-sama, lalu kata kerja, lalu kata-kata yang menerangkan.</p>
      <p>Mengetahui tugas-tugas itu membantumu menulis kalimat yang jelas dan benar.</p>`,
    cam: cam('parts', 17, { az: -6, el: 6, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: "Sebuah kalimat, kata demi kata",
  },
  {
    kicker: "7.1 · Kelas 3–5", title: "Jenis kata", sub: "tugas yang dikerjakan setiap kata",
    body: `
      <p class="lede">Setiap kata dalam kalimat adalah sebuah <b>jenis kata</b> (part of speech): jenis kata dengan tugasnya sendiri.</p>
      ${rows(["jenis kata", 'job', 'examples'], M.POS)}
      <p>Dalam “${SENT}”, kata bendanya adalah <i>dog</i>, <i>ball</i>, dan <i>yard</i>; kata kerjanya <i>chased</i>; <i>quickly</i> adalah kata keterangan; <i>across the yard</i> adalah <b>frasa preposisi</b> (kata depan).</p>
      <p><i>A</i>, <i>an</i>, dan <i>the</i> adalah <b>artikel</b>, sejenis kata sifat yang kecil.</p>`,
    cam: cam('parts', 17, { az: 6, el: 4, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: "Kata-kata terangkat menurut tugasnya",
  },
  {
    kicker: "7.2 · Kelas 3–5", title: "Waktu kata kerja (tense)", sub: "kapan tindakan itu terjadi",
    body: `
      <p class="lede"><b>Tense</b> sebuah kata kerja menunjukkan kapan sebuah tindakan terjadi: di masa lalu, masa kini, atau masa depan.</p>
      ${rows(['', ...M.TIMES], M.TENSES)}
      <ul class="rules">
        <li>Tense <b>progressive</b> menunjukkan tindakan yang sedang berlangsung: “I was walking when it started to rain.”</li>
        <li>Tense <b>perfect</b> menunjukkan tindakan yang selesai sebelum waktu lain: “By noon, I had walked two miles.”</li>
      </ul>
      <p>Banyak kata kerja umum bersifat <b>tidak beraturan</b>: bentuk lampaunya tidak berakhiran <i>-ed</i>. ${M.IRREG.map(([a, b]) => `${a} → ${b}`).join(', ')}.</p>
      <p>Jaga agar tense tetap konsisten. Jangan beralih dari lampau ke kini di tengah cerita kecuali waktunya benar-benar berubah.</p>`,
    cam: cam('tense', 13, { az: -6, el: 4, dx: -1.2 }), lit: 'tnVerb', look: {}, scene: 'tense',
    fig: "Walk, dari lampau ke masa depan",
  },
  {
    kicker: "7.3 · Kelas 3", title: "Kesesuaian", sub: "subjek dan kata kerja, kata ganti dan kata benda yang digantikannya",
    body: `
      <p class="lede">Kata kerja harus <b>sesuai</b> (agree) dengan subjeknya. Satu subjek memakai kata kerja tunggal; lebih dari satu memakai kata kerja jamak.</p>
      ${rows(['subject', 'verb', "berapa banyak"], M.AGREE)}
      <p>Triknya: dalam present tense, kata kerja untuk subjek tunggal biasanya berakhiran <i>-s</i>. “The dog run<b>s</b>.” “The dog<b>s</b> run.”</p>
      <p><b>Kata ganti</b> (pronoun) juga harus sesuai. Kata ganti cocok dengan kata benda yang digantikannya:</p>
      ${M.PRONOUN.map(ex).join('')}
      <p><i>Her</i> menggantikan Maya (satu anak perempuan); <i>their</i> menggantikan the kids (lebih dari satu).</p>`,
    cam: cam('agree', 10, { az: 6, el: 4, dx: -0.4, dy: 0.4 }), lit: 'agVerb', look: {}, scene: 'agree',
    fig: "Sebuah subjek dan kata kerjanya, saling sesuai",
  },
  {
    kicker: "7.4 · Kelas 3–4", title: "Kalimat majemuk dan kalimat kompleks", sub: "menggabungkan gagasan, dan menghindari kalimat tanpa sambungan",
    body: `
      <p class="lede"><b>Kalimat sederhana</b> punya satu subjek dan satu kata kerja. <b>Kalimat majemuk</b> menggabungkan dua kalimat dengan koma dan kata hubung.</p>
      ${ex(`${M.A4}${M.JOIN4} ${M.B4}.`)}
      <p>Kata penggabungnya adalah <b>kata hubung koordinatif</b> (coordinating conjunctions): ${M.FANBOYS.join(', ')}.</p>
      <p><b>Kalimat kompleks</b> menggabungkan gagasan yang tidak bisa berdiri sendiri, memakai kata seperti <i>because</i>, <i>when</i>, dan <i>although</i>:</p>
      ${ex(M.COMPLEX)}
      <ul class="rules">
        <li><b>Run-on</b> menjejalkan dua kalimat menjadi satu tanpa apa pun yang menghubungkannya: <i>${M.RUNON}</i></li>
        <li><b>Fragmen</b> (fragment) adalah bagian dari kalimat yang ditulis seolah-olah utuh: <i>${M.FRAG}</i></li>
      </ul>`,
    cam: cam('compound', 11, { az: -6, el: 4, dy: 0.6 }), lit: 'cpJoin', look: {}, scene: 'compound',
    fig: "Dua kalimat yang digabung",
  },
  {
    kicker: "7.5 · Kelas 3–5", title: "Koma", sub: "tempat pembaca berhenti sejenak",
    body: `
      <p class="lede"><b>Koma</b> memberi tahu pembaca di mana harus berhenti sejenak, dan menjaga agar gagasan tidak menyatu.</p>
      ${rows(["pakai koma", 'example'], M.COMMAS)}
      <p>Koma sebelum <i>and</i> di akhir sebuah daftar sering disebut serial comma. Banyak penulis memakainya agar dua hal terakhir tetap terpisah.</p>`,
    cam: cam('commas', 11, { az: 6, el: 4, dy: 0.6 }), lit: 'cmCommas', look: {}, scene: 'commas',
    fig: "Koma dalam sebuah daftar",
  },
  {
    kicker: "7.6 · Kelas 3–4", title: "Tanda petik", sub: "menunjukkan persis apa yang dikatakan seseorang",
    body: `
      <p class="lede"><b>Tanda kutip</b> dipasang di sekeliling kata-kata persis seorang pembicara. Tanda kutip selalu berpasangan: satu untuk membuka, satu untuk menutup.</p>
      ${rows(["kapan keterangan pembicara muncul", 'example'], M.QUOTES)}
      <ul class="rules">
        <li>Koma dan titik diletakkan <b>di dalam</b> tanda kutip penutup. Begitu juga tanda tanya dan tanda seru yang termasuk dalam kata-kata pembicara.</li>
        <li>Mulailah kutipan dengan huruf kapital.</li>
        <li>Mulailah paragraf baru setiap kali orang yang berbicara berganti.</li>
      </ul>
      <p>Judul karya pendek (lagu, puisi, cerita) juga ditulis dalam tanda kutip.</p>`,
    cam: cam('quotes', 12, { az: -6, el: 4, dx: 0.4, dy: 0.4 }), lit: 'qtMarks', look: {}, scene: 'quotes',
    fig: "Tanda kutip di sekeliling kata yang diucapkan",
  },
  {
    kicker: "7.7 · Kelas 3–4", title: "Kata yang membingungkan, huruf kapital, dan kepemilikan", sub: "hal kecil yang diperhatikan pembaca",
    body: `
      <p class="lede">Beberapa kata terdengar sama tetapi ejaannya berbeda dan artinya berbeda. Pilihlah menurut artinya.</p>
      ${rows(['word', 'means', 'example'], M.MIXED)}
      ${rows(['words', 'examples'], M.MORE_MIXED)}
      <ul class="rules">
        <li><b>Huruf kapital</b> dipakai untuk memulai kalimat dan nama, serta kata-kata penting dalam judul: <i>The Cat in the Hat</i>.</li>
        <li><b>Kepemilikan</b> (possessive) menunjukkan siapa pemilik sesuatu: sepeda satu anak perempuan (<i>girl’s</i>), sepeda dua anak perempuan (<i>girls’</i>).</li>
      </ul>`,
    cam: cam('mixed', 10.5, { az: 6, el: 4, dx: -0.4 }), lit: 'mxWords', look: {}, scene: 'mixed',
    fig: "There, their, they’re",
  },
];

export const PLATES = {
  psSentence: { text: "Sebuah kalimat: kata-kata yang terangkat berjenis kata sama.", facts: s => { const p = M.pos1(s.c); return [["sedang ditampilkan", `${p}s`], ['words', M.SENT.filter(w => w[1] === p).map(w => w[0].replace('.', '')).join(', ')]]; } },
  tnLine: { text: "Waktu, dari lampau ke masa depan.", facts: () => M.TIMES.map((t, i) => [t, M.TENSES[0][i + 1]]) },
  tnVerb: { text: "Kata kerja walk, pada setiap tense.", facts: s => { const [r, k] = M.tense2(s.c); return [['tense', `${M.TENSES[r][0]} ${M.TIMES[k]}`], ['verb', M.TENSES[r][k + 1]]]; } },
  agSubject: { text: "Subjek: siapa atau apa yang dibicarakan kalimat itu.", facts: s => [['subject', M.AGREE[M.agree3(s.c)][0]], ["berapa banyak", M.AGREE[M.agree3(s.c)][2]]] },
  agVerb: { text: "Kata kerja berubah agar sesuai dengan subjek.", facts: s => [['verb', M.AGREE[M.agree3(s.c)][1]]] },
  cpA: { text: "Sebuah kalimat sederhana.", facts: () => [['sentence', M.A4]] },
  cpB: { text: "Kalimat sederhana yang lain.", facts: () => [['sentence', M.B4]] },
  cpJoin: { text: "Koma dan kata hubung menggabungkan keduanya.", facts: () => [["kata penggabung", M.JOIN4.trim()], ['conjunctions', M.FANBOYS.join(', ')]] },
  cmList: { text: "Daftar tiga hal.", facts: () => [['items', "apples, grapes, cheese"]] },
  cmCommas: { text: "Koma di antara butir-butir dalam daftar.", facts: () => [['rule', M.COMMAS[0][0]]] },
  qtSpoken: { text: "Kata-kata persis dari pembicara.", facts: () => [['spoken', M.SPOKEN.join(' ')]] },
  qtMarks: { text: "Tanda kutip membuka dan menutup di sekelilingnya.", facts: () => [['sentence', M.QUOTES[0][1]]] },
  mxSlots: { text: "Tiga kalimat, masing-masing kekurangan satu kata.", facts: () => M.MIXED.map(([w, , e]) => [w, e]) },
  mxWords: { text: "Tiga kata yang terdengar sama.", facts: () => M.MIXED.map(([w, m]) => [w, m]) },
};

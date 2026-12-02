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
    kicker: "Bab 7", title: "Tatabahasa dan konvensyen", sub: "kelas kata, kala, koma dan tanda petikan",
    body: `
      <p class="lede">Tatabahasa ialah cara perkataan disusun menjadi ayat. Konvensyen ialah peraturan yang dipersetujui untuk huruf besar, tanda baca dan ejaan.</p>
      ${ex(SENT)}
      <p>Dalam rajah, setiap perkataan dalam ayat ini mempunyai tugas. Perhatikan kata nama naik bersama, kemudian kata kerja, kemudian perkataan yang menerangkan.</p>
      <p>Mengetahui tugas-tugas itu membantu anda menulis ayat yang jelas dan betul.</p>`,
    cam: cam('parts', 17, { az: -6, el: 6, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: "Sebuah ayat, perkataan demi perkataan",
  },
  {
    kicker: "7.1 · Gred 3–5", title: "Kelas kata", sub: "tugas yang dilakukan oleh setiap perkataan",
    body: `
      <p class="lede">Setiap perkataan dalam ayat ialah <b>kelas kata</b>: jenis perkataan dengan tugasnya sendiri.</p>
      ${rows(["kelas kata", 'job', 'examples'], M.POS)}
      <p>Dalam “${SENT}” kata namanya ialah <i>dog</i>, <i>ball</i> dan <i>yard</i>; kata kerjanya ialah <i>chased</i>; <i>quickly</i> ialah kata keterangan; <i>across the yard</i> ialah <b>frasa sendi nama</b>.</p>
      <p><i>A</i>, <i>an</i> dan <i>the</i> ialah <b>artikel</b>, sejenis kata sifat yang kecil.</p>`,
    cam: cam('parts', 17, { az: 6, el: 4, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: "Perkataan diangkat mengikut tugasnya",
  },
  {
    kicker: "7.2 · Gred 3–5", title: "Kala kata kerja", sub: "bila perbuatan itu berlaku",
    body: `
      <p class="lede"><b>Kala</b> kata kerja menyatakan bila sesuatu perbuatan berlaku: pada masa lampau, masa kini atau masa depan.</p>
      ${rows(['', ...M.TIMES], M.TENSES)}
      <ul class="rules">
        <li>Kala <b>progresif</b> menunjukkan perbuatan yang sedang berlaku: “I was walking when it started to rain.”</li>
        <li>Kala <b>sempurna</b> menunjukkan perbuatan yang selesai sebelum satu masa lain: “By noon, I had walked two miles.”</li>
      </ul>
      <p>Banyak kata kerja biasa ialah <b>tak sekata</b>: kala lampaunya tidak berakhir dengan <i>-ed</i>. ${M.IRREG.map(([a, b]) => `${a} → ${b}`).join(', ')}.</p>
      <p>Kekalkan kala yang sama. Jangan bertukar daripada lampau kepada kini di tengah-tengah cerita kecuali masanya benar-benar berubah.</p>`,
    cam: cam('tense', 13, { az: -6, el: 4, dx: -1.2 }), lit: 'tnVerb', look: {}, scene: 'tense',
    fig: "Walk, dari lampau ke masa depan",
  },
  {
    kicker: "7.3 · Gred 3", title: "Persetujuan", sub: "subjek dan kata kerja, kata ganti nama dan kata nama yang digantikannya",
    body: `
      <p class="lede">Kata kerja mesti <b>sepadan</b> dengan subjeknya. Satu subjek menggunakan kata kerja tunggal; lebih daripada satu menggunakan kata kerja jamak.</p>
      ${rows(['subject', 'verb', "berapa ramai"], M.AGREE)}
      <p>Helahnya: dalam kala kini, kata kerja bagi subjek tunggal biasanya berakhir dengan <i>-s</i>. “The dog run<b>s</b>.” “The dog<b>s</b> run.”</p>
      <p><b>Kata ganti nama</b> juga mesti sepadan. Kata ganti nama sepadan dengan kata nama yang diwakilinya:</p>
      ${M.PRONOUN.map(ex).join('')}
      <p><i>Her</i> mewakili Maya (seorang budak perempuan); <i>their</i> mewakili budak-budak itu (lebih daripada seorang).</p>`,
    cam: cam('agree', 10, { az: 6, el: 4, dx: -0.4, dy: 0.4 }), lit: 'agVerb', look: {}, scene: 'agree',
    fig: "Sebuah subjek dan kata kerjanya, yang sepadan",
  },
  {
    kicker: "7.4 · Gred 3–4", title: "Ayat majmuk dan ayat kompleks", sub: "menggabungkan idea, dan mengelakkan ayat berlarutan",
    body: `
      <p class="lede"><b>Ayat mudah</b> mempunyai satu subjek dan satu kata kerja. <b>Ayat majmuk</b> menggabungkan dua ayat dengan koma dan kata hubung.</p>
      ${ex(`${M.A4}${M.JOIN4} ${M.B4}.`)}
      <p>Perkataan penghubungnya ialah <b>kata hubung gabungan</b>: ${M.FANBOYS.join(', ')}.</p>
      <p><b>Ayat kompleks</b> menggabungkan idea yang tidak boleh berdiri sendiri, menggunakan perkataan seperti <i>because</i>, <i>when</i> dan <i>although</i>:</p>
      ${ex(M.COMPLEX)}
      <ul class="rules">
        <li><b>Ayat berlarutan (run-on)</b> menyatukan dua ayat tanpa apa-apa yang menghubungkannya: <i>${M.RUNON}</i></li>
        <li><b>Serpihan ayat (fragment)</b> ialah sebahagian ayat yang ditulis seolah-olah ia lengkap: <i>${M.FRAG}</i></li>
      </ul>`,
    cam: cam('compound', 11, { az: -6, el: 4, dy: 0.6 }), lit: 'cpJoin', look: {}, scene: 'compound',
    fig: "Dua ayat digabungkan",
  },
  {
    kicker: "7.5 · Gred 3–5", title: "Koma", sub: "tempat pembaca berhenti seketika",
    body: `
      <p class="lede"><b>Koma</b> memberitahu pembaca di mana hendak berhenti seketika, dan mengelakkan idea bercampur aduk.</p>
      ${rows(["gunakan koma", 'example'], M.COMMAS)}
      <p>Koma sebelum <i>and</i> pada penghujung senarai sering dipanggil koma bersiri. Ramai penulis menggunakannya untuk memisahkan dua perkara terakhir.</p>`,
    cam: cam('commas', 11, { az: 6, el: 4, dy: 0.6 }), lit: 'cmCommas', look: {}, scene: 'commas',
    fig: "Koma dalam senarai",
  },
  {
    kicker: "7.6 · Gred 3–4", title: "Tanda petikan", sub: "menunjukkan dengan tepat apa yang dikatakan seseorang",
    body: `
      <p class="lede"><b>Tanda petikan</b> diletakkan di sekeliling kata-kata tepat seorang penutur. Ia datang berpasangan: satu untuk membuka, satu untuk menutup.</p>
      ${rows(["bila tag penutur datang", 'example'], M.QUOTES)}
      <ul class="rules">
        <li>Koma dan noktah diletakkan <b>di dalam</b> tanda petikan penutup. Begitu juga tanda soal dan tanda seru yang termasuk dalam kata-kata penutur.</li>
        <li>Mulakan petikan dengan huruf besar.</li>
        <li>Mulakan perenggan baharu setiap kali orang yang berbeza bercakap.</li>
      </ul>
      <p>Tajuk karya pendek (lagu, puisi, cerita) juga diletakkan dalam tanda petikan.</p>`,
    cam: cam('quotes', 12, { az: -6, el: 4, dx: 0.4, dy: 0.4 }), lit: 'qtMarks', look: {}, scene: 'quotes',
    fig: "Tanda petikan di sekeliling kata-kata yang dituturkan",
  },
  {
    kicker: "7.7 · Gred 3–4", title: "Perkataan mengelirukan, huruf besar dan kata milikan", sub: "perkara kecil yang disedari pembaca",
    body: `
      <p class="lede">Sesetengah perkataan berbunyi serupa tetapi dieja berbeza dan bermaksud perkara yang berbeza. Pilih mengikut maksud.</p>
      ${rows(['word', 'means', 'example'], M.MIXED)}
      ${rows(['words', 'examples'], M.MORE_MIXED)}
      <ul class="rules">
        <li><b>Huruf besar</b> memulakan ayat dan nama, serta perkataan penting dalam tajuk: <i>The Cat in the Hat</i>.</li>
        <li><b>Kata milikan</b> menunjukkan siapa yang memiliki sesuatu: basikal seorang budak perempuan (<i>girl’s</i>), basikal dua budak perempuan (<i>girls’</i>).</li>
      </ul>`,
    cam: cam('mixed', 10.5, { az: 6, el: 4, dx: -0.4 }), lit: 'mxWords', look: {}, scene: 'mixed',
    fig: "There, their, they’re",
  },
];

export const PLATES = {
  psSentence: { text: "Sebuah ayat: perkataan yang diangkat berkongsi kelas kata yang sama.", facts: s => { const p = M.pos1(s.c); return [["sedang ditunjukkan", `${p}s`], ['words', M.SENT.filter(w => w[1] === p).map(w => w[0].replace('.', '')).join(', ')]]; } },
  tnLine: { text: "Masa, dari lampau ke masa depan.", facts: () => M.TIMES.map((t, i) => [t, M.TENSES[0][i + 1]]) },
  tnVerb: { text: "Kata kerja walk, dalam setiap kala.", facts: s => { const [r, k] = M.tense2(s.c); return [['tense', `${M.TENSES[r][0]} ${M.TIMES[k]}`], ['verb', M.TENSES[r][k + 1]]]; } },
  agSubject: { text: "Subjek: siapa atau apa yang diperkatakan oleh ayat itu.", facts: s => [['subject', M.AGREE[M.agree3(s.c)][0]], ["berapa ramai", M.AGREE[M.agree3(s.c)][2]]] },
  agVerb: { text: "Kata kerja berubah untuk sepadan dengan subjek.", facts: s => [['verb', M.AGREE[M.agree3(s.c)][1]]] },
  cpA: { text: "Sebuah ayat mudah.", facts: () => [['sentence', M.A4]] },
  cpB: { text: "Satu lagi ayat mudah.", facts: () => [['sentence', M.B4]] },
  cpJoin: { text: "Koma dan kata hubung menggabungkan kedua-duanya.", facts: () => [["perkataan penghubung", M.JOIN4.trim()], ['conjunctions', M.FANBOYS.join(', ')]] },
  cmList: { text: "Senarai tiga benda.", facts: () => [['items', "apples, grapes, cheese"]] },
  cmCommas: { text: "Koma di antara perkara dalam senarai.", facts: () => [['rule', M.COMMAS[0][0]]] },
  qtSpoken: { text: "Kata-kata tepat penutur.", facts: () => [['spoken', M.SPOKEN.join(' ')]] },
  qtMarks: { text: "Tanda petikan dibuka dan ditutup di sekeliling kata-kata itu.", facts: () => [['sentence', M.QUOTES[0][1]]] },
  mxSlots: { text: "Tiga ayat, masing-masing kekurangan satu perkataan.", facts: () => M.MIXED.map(([w, , e]) => [w, e]) },
  mxWords: { text: "Tiga perkataan yang berbunyi serupa.", facts: () => M.MIXED.map(([w, m]) => [w, m]) },
};

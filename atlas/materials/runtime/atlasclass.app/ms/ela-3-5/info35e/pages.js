// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The articles come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const text = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${[].concat(paras).map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Membaca teks maklumat", sub: "idea utama, struktur, bukti dan catatan",
    body: `
      <p class="lede">Teks maklumat mengajar fakta tentang dunia sebenar: artikel, buku teks, laman web, panduan cara-cara.</p>
      ${text(M.BEES.join(' '), "“The Busy Hive,” ditulis untuk Atlas")}
      <p>Setiap artikel yang baik dibina di sekitar satu <b>idea utama</b>, yang disokong oleh <b>butiran penting</b>, seperti permukaan meja pada kakinya. Itulah rajahnya.</p>`,
    cam: cam('table', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'mnIdea', look: {}, scene: 'table',
    fig: "Satu idea utama pada butiran pentingnya",
  },
  {
    kicker: "4.1 · Gred 3–5", title: "Idea utama dan butiran penting", sub: "tentang apa sebahagian besarnya",
    body: `
      <p class="lede"><b>Idea utama</b> ialah perkara paling penting yang dinyatakan oleh sesebuah teks tentang topiknya. <b>Butiran penting</b> menyokongnya.</p>
      <p>Topik “The Busy Hive” ialah lebah madu. Idea utamanya ialah: <b>${M.MAIN}</b></p>
      <ul class="rules">${M.KEY.map(k => `<li>${k}</li>`).join('')}</ul>
      <p>Bukan setiap butiran itu penting. “${M.BEES[4]}” menarik, tetapi jika dibuang, idea utama masih berdiri. Dalam rajah, ia hanyut pergi.</p>
      <p>Untuk mencari idea utama, tanya: apakah yang kebanyakan ayat beritahu saya tentang topik itu? Periksa tajuk, ayat pertama dan ayat terakhir.</p>`,
    cam: cam('table', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'mnDetails', look: {}, scene: 'table',
    fig: "Butiran penting menyokong idea itu",
  },
  {
    kicker: "4.2 · Gred 3–4", title: "Ciri teks", sub: "membantu selain daripada perkataan",
    body: `
      <p class="lede"><b>Ciri teks</b> ialah bahagian halaman yang membantu anda mencari dan memahami maklumat.</p>
      ${rows(['feature', "apa yang dilakukannya"], [...M.FEATURES, ...M.MORE_FEATURES])}
      <p>Sebelum anda membaca, lihat ciri-cirinya untuk mengetahui apa yang akan dibincangkan oleh teks itu. Selepas anda membaca, gunakannya untuk mencari fakta dengan cepat.</p>
      <p>Gambar, gambar rajah, peta dan carta memberi maklumat yang tidak diberikan oleh perkataan. Bacalah dengan teliti seperti ayat-ayat.</p>`,
    cam: cam('features', 10.5, { az: -6, el: 4, dx: 1.2 }), lit: 'ftFeatures', look: {}, scene: 'features',
    fig: "Ciri-ciri sebuah halaman",
  },
  {
    kicker: "4.3 · Gred 4–5", title: "Struktur teks", sub: "bagaimana sesebuah teks disusun",
    body: `
      <p class="lede">Penulis menyusun maklumat dalam corak yang dipanggil <b>struktur teks</b>. <b>Kata isyarat</b> mendedahkan setiap satunya.</p>
      ${rows(['structure', "ia menunjukkan", "kata isyarat"], M.STRUCT)}
      <p>“The Busy Hive” ialah perihalan: ia menyatakan fakta tentang satu topik. Resipi ialah urutan. Artikel tentang mengapa sungai banjir ialah sebab dan akibat.</p>
      <p>Mengetahui strukturnya membantu anda mencatat nota. Urutan diletakkan dalam senarai bernombor; perbandingan diletakkan dalam gambar rajah Venn.</p>`,
    cam: cam('structure', 17, { az: 6, el: 6, dy: 0.2 }), lit: 'srShapes', look: {}, scene: 'structure',
    fig: "Lima cara menyusun",
  },
  {
    kicker: "4.4 · Gred 3–5", title: "Sebab dan akibat", sub: "menerangkan bagaimana dan mengapa",
    body: `
      <p class="lede"><b>Sebab</b> ialah mengapa sesuatu berlaku. <b>Akibat</b> ialah apa yang berlaku. Selalunya setiap akibat menjadi sebab bagi yang seterusnya.</p>
      ${text("The sun heats the water in a lake, so some of it evaporates and becomes vapor. The vapor rises and cools. As a result, it condenses into tiny drops that form clouds. When the drops grow too heavy, they fall as rain.", "“Where Rain Comes From,” ditulis untuk Atlas")}
      <p>Rajah menumbangkan langkah-langkah itu seperti domino:</p>
      <ul class="rules">${M.CHAIN.map((t, i) => `<li>${i + 1}. ${t}</li>`).join('')}</ul>
      <p>Apabila anda menerangkan proses sains atau satu zaman dalam sejarah, gunakan perkataan <i>because</i>, <i>so</i> dan <i>as a result</i> untuk menunjukkan apa yang menyebabkan apa.</p>`,
    cam: cam('domino', 12, { az: -10, el: 8, dy: 0.6 }), lit: 'dmChain', look: {}, scene: 'domino',
    fig: "Setiap akibat menyebabkan yang seterusnya",
  },
  {
    kicker: "4.5 · Gred 3–5", title: "Sebab dan bukti", sub: "bagaimana penulis menyokong sesuatu pendirian",
    body: `
      <p class="lede">Penulis membuat <b>pendirian</b>, dan menyokongnya dengan <b>sebab</b>. Sebab yang baik berdiri atas <b>bukti</b>: fakta, nombor, contoh.</p>
      <p>Pendirian: <b>${M.POINT}</b></p>
      ${rows(['reason', 'evidence'], M.REASONS.map(r => [r.reason, r.evidence ?? "<i>tiada diberikan</i>"]))}
      <p>Sebab ketiga tiada bukti, jadi ia lemah. Dalam rajah, tiangnya bergoyang.</p>
      <p>Apabila anda membaca, tanya: apakah sebab yang diberikan oleh penulis, dan apakah bukti yang menyokong setiap satunya? Sebab tanpa fakta di belakangnya hanyalah pendapat.</p>`,
    cam: cam('support', 11.5, { az: 6, el: 6, dy: 0.4 }), lit: 'spEvidence', look: {}, scene: 'support',
    fig: "Satu pendirian pada sebab dan bukti",
  },
  {
    kicker: "4.6 · Gred 4–5", title: "Catatan tangan pertama dan tangan kedua", sub: "siapa yang berada di situ",
    body: `
      <p class="lede"><b>Catatan tangan pertama</b> ditulis oleh seseorang yang berada di situ. <b>Catatan tangan kedua</b> ditulis oleh seseorang yang mengetahuinya kemudian.</p>
      ${text(M.FIRST, "tangan pertama: entri diari, ditulis untuk Atlas")}
      ${text(M.SECOND, "tangan kedua: artikel berita, ditulis untuk Atlas")}
      ${rows(['', 'firsthand', 'secondhand'], [['uses', "<i>I</i>, <i>we</i>", "<i>he</i>, <i>she</i>, <i>they</i>"], ['gives', "perasaan dan deria", "fakta, nombor, tarikh"], ['from', "ingatan tentang berada di situ", "rekod, temu bual, kajian"]])}
      <p>Baca kedua-duanya untuk mendapat gambaran penuh. Hanya budak perempuan itu yang memberitahu anda bagaimana perasaannya; hanya wartawan yang memberitahu anda berapa kosnya. Menggabungkan dua teks membolehkan anda menulis atau bercakap tentang sesuatu topik dengan pengetahuan yang lebih banyak.</p>`,
    cam: cam('accounts', 11, { az: 8, el: 8, dx: 1, dy: 0.4 }), lit: 'acFirst', look: {}, scene: 'accounts',
    fig: "Seorang yang berada di situ, seorang yang tidak",
  },
];

export const PLATES = {
  mnIdea: { text: "Idea utama: tentang apa sebahagian besar keseluruhan teks itu.", facts: () => [["idea utama", M.MAIN]] },
  mnDetails: { text: "Butiran penting yang menyokong idea utama.", facts: () => M.KEY.map((k, i) => [`detail ${i + 1}`, k]) },
  mnExtra: { text: "Menarik, tetapi idea utama masih berdiri tanpanya.", facts: () => [['detail', M.EXTRA]] },
  ftPage: { text: "Satu halaman artikel: barisnya ialah teksnya.", facts: () => [['features', String(M.FEATURES.length)]] },
  ftFeatures: { text: "Ciri-ciri halaman itu, diserlahkan satu demi satu.", facts: s => [['feature', M.FEATURES[M.feat2(s.c)][0]], ['does', M.FEATURES[M.feat2(s.c)][1]]] },
  srShapes: { text: "Lima struktur, masing-masing satu bentuk: pemerian, urutan, perbandingan dan pertentangan, sebab dan akibat, masalah dan penyelesaian.", facts: s => [['structure', M.STRUCT[M.struct3(s.c)][0]], ["kata isyarat", M.STRUCT[M.struct3(s.c)][2]]] },
  dmChain: { text: "Setiap domino ialah satu langkah; setiap kejatuhan menyebabkan yang berikutnya.", facts: () => M.CHAIN.map((t, i) => [`step ${i + 1}`, t]) },
  spPoint: { text: "Maksud penulis.", facts: () => [['point', M.POINT]] },
  spReasons: { text: "Sebab yang menyokong maksud itu.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  spEvidence: { text: "Fakta di bawah sebab-sebab itu.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ?? "tiada bukti"]) },
  acEvent: { text: "Apa yang berlaku: jambatan itu dibuka.", facts: () => [['event', "Jambatan Riverside dibuka"]] },
  acFirst: { text: "Saksi: dia berada di sana.", facts: () => [['account', 'firsthand'], ['writer', M.ACCOUNTS.first]] },
  acSecond: { text: "Wartawan: mengetahuinya kemudian.", facts: () => [['account', 'secondhand'], ['writer', M.ACCOUNTS.second]] },
};

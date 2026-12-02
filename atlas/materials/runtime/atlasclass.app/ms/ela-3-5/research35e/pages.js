// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The project comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ex = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "Bab 8", title: "Penyelidikan dan pembentangan", sub: "soalan, nota, sumber dan pertuturan",
    body: `
      <p class="lede">Penyelidikan bermaksud mencari jawapan kepada soalan yang sebenar, kemudian berkongsi apa yang anda pelajari.</p>
      ${ex(M.QUESTION)}
      <p>Rajah ini ialah kitaran penyelidikan. Token merah ialah projek itu, yang berputar: tanya, cari, ambil nota, kongsi. Selalunya jawapan itu menimbulkan soalan baharu, dan kitaran bermula semula.</p>`,
    cam: cam('cycle', 9, { az: -6, el: 6 }), lit: 'cyProject', look: {}, scene: 'cycle',
    fig: "Kitaran penyelidikan",
  },
  {
    kicker: "8.1 · Gred 3–5", title: "Projek penyelidikan yang ringkas", sub: "daripada soalan kepada jawapan",
    body: `
      <p class="lede">Projek penyelidikan yang ringkas bermula dengan soalan yang benar-benar anda mahu jawab, dan berakhir apabila anda dapat menjawabnya.</p>
      ${rows(['step', "apa yang anda lakukan"], M.CYCLE)}
      <p>Soalan penyelidikan yang baik tidak terlalu besar (“What are birds?”) dan tidak terlalu kecil (“What color is a hummingbird?”). Ia memerlukan beberapa fakta untuk dijawab.</p>
      <p>Gunakan beberapa sumber, supaya anda dapat menyemak sama ada sumber-sumber itu sepakat.</p>`,
    cam: cam('cycle', 9, { az: 6, el: 4 }), lit: 'cyStations', look: {}, scene: 'cycle',
    fig: "Tanya, cari, ambil nota, kongsi",
  },
  {
    kicker: "8.2 · Gred 3–5", title: "Mengambil nota", sub: "mengumpul fakta dan mengasingkannya",
    body: `
      <p class="lede">Nota itu pendek: hanya fakta yang anda perlukan, dalam beberapa perkataan. Asingkan nota kepada kumpulan semasa anda bekerja.</p>
      ${rows(['note', 'group'], M.NOTES)}
      <p>Tulis dari mana setiap fakta datang. Pada akhirnya, senaraikan <b>sumber</b> anda:</p>
      <ul class="rules">${M.SOURCES.map(([, s]) => `<li>${s}</li>`).join('')}</ul>
      <p>Semak sama ada sesuatu sumber boleh dipercayai. Siapa yang membuatnya? Adakah mereka tahu tentang perkara itu? Adakah ia terkini?</p>`,
    cam: cam('notes', 11.5, { az: -6, el: 4, dx: -1 }), lit: 'ntCards', look: {}, scene: 'notes',
    fig: "Nota daripada sumber, telah diasingkan",
  },
  {
    kicker: "8.3 · Gred 4–5", title: "Parafrasa atau petikan", sub: "menggunakan idea sesuatu sumber dengan jujur",
    body: `
      <p class="lede">Apabila anda menggunakan apa yang dikatakan oleh sesuatu sumber, sama ada tuliskan dengan perkataan anda sendiri atau petik dengan tepat. Dalam kedua-dua cara, sebutkan sumbernya.</p>
      ${ex(M.SOURCE3.join(' '))}
      <p><b>Parafrasa</b> mengekalkan fakta tetapi menukar perkataan: <i>${M.PARA3.join(' ')}</i></p>
      <p><b>Petikan</b> menggunakan perkataan yang tepat, di dalam tanda petikan:</p>
      ${ex(M.QUOTE3)}
      <p>Menyalin perkataan orang lain dan mengaku itu perkataan anda sendiri ialah <b>plagiarisme</b>. Ia sejenis penipuan.</p>`,
    cam: cam('para', 15, { az: 6, el: 4, dy: 0.2 }), lit: 'paNew', look: {}, scene: 'para',
    fig: "Fakta yang sama, dengan perkataan baharu",
  },
  {
    kicker: "8.4 · Gred 3–5", title: "Perbincangan", sub: "bercakap dan mendengar dalam kumpulan",
    body: `
      <p class="lede">Dalam perbincangan yang baik, setiap orang mendapat giliran, dan setiap orang membina atas apa yang dikatakan oleh orang lain.</p>
      <ul class="rules">${M.RULES4.map(r => `<li>${r}</li>`).join('')}</ul>
      <p>Permulaan ayat membantu:</p>
      <ul class="rules">${M.STEMS.map(s => `<li><i>${s}</i></li>`).join('')}</ul>
      <p>Pada akhirnya, rumuskan apa yang diputuskan oleh kumpulan dan apa yang masih dipersoalkannya.</p>`,
    cam: cam('circle', 8, { az: 6, el: 18, dy: 0.2 }), lit: 'dsToken', look: {}, scene: 'circle',
    fig: "Bergilir-gilir",
  },
  {
    kicker: "8.5 · Gred 3–5", title: "Membentang", sub: "bercakap kepada kumpulan, dengan paparan visual",
    body: `
      <p class="lede">Pembentangan berkongsi apa yang anda pelajari. Ceritakan mengikut turutan, dengan fakta dan butiran, dan bantu khalayak melihatnya.</p>
      ${rows(["perlu dibuat", 'how'], M.TIPS)}
      <p><b>Paparan visual</b>, seperti poster, gambar rajah atau video pendek, harus menjadikan idea utama lebih jelas, bukan sekadar menghias. Dalam rajah, setiap panel menyala apabila penutur sampai kepadanya.</p>
      <p>Berlatih dengan kuat dahulu. Catat masa anda.</p>`,
    cam: cam('present', 11.5, { az: 10, el: 8, dx: 0.6, dy: 0.4 }), lit: 'prSpeaker', look: {}, scene: 'present',
    fig: "Seorang penutur, sebuah poster, khalayak",
  },
  {
    kicker: "8.6 · Gred 3–5", title: "Mendengar", sub: "mendengar sebab dan bukti penutur",
    body: `
      <p class="lede">Pendengar yang baik bukan sekadar mendengar. Mereka mengasingkan apa yang dikatakan oleh penutur kepada <b>sebab</b> dan <b>bukti</b> untuknya.</p>
      ${rows(['heard', "ia ialah"], M.TALK.map(([k, t]) => [t, k]))}
      <p>Kemudian tanyakan soalan tentang apa yang anda dengar: “Where did you find that?” atau “Can you give an example?”</p>
      <p>Perhatikan sebab yang tiada bukti selepasnya. Di situlah tempat untuk bertanya.</p>`,
    cam: cam('listen', 12.5, { az: -6, el: 6, dx: 0.8, dy: 0.4 }), lit: 'lsPoints', look: {}, scene: 'listen',
    fig: "Sebab dan bukti, telah diasingkan",
  },
];

export const PLATES = {
  cyStations: { text: "Empat langkah projek penyelidikan.", facts: () => M.CYCLE },
  cyProject: { text: "Projek itu, berputar mengelilingi kitaran.", facts: s => [['now', M.CYCLE[Math.floor(M.lap1(s.c)) % M.CYCLE.length][0]], ['question', M.QUESTION]] },
  ntSources: { text: "Dari mana fakta datang.", facts: () => M.SOURCES },
  ntCards: { text: "Satu fakta pada setiap kad, diasingkan kepada kumpulan.", facts: () => M.NOTES },
  paSource: { text: "Perkataan tepat sumber itu.", facts: () => [['source', M.SOURCE3.join(' ')]] },
  paNew: { text: "Fakta yang sama dengan perkataan baharu. Hanya perkataan biru yang dikekalkan.", facts: () => [['paraphrase', M.PARA3.join(' ')], ['kept', M.KEPT.join(', ')]] },
  dsTable: { text: "Kumpulan perbincangan.", facts: () => [['students', String(M.N4)]] },
  dsToken: { text: "Token bercakap: sesiapa yang memegangnya bercakap.", facts: s => [['speaker', `student ${M.talk4(s.c) + 1}`]] },
  prSpeaker: { text: "Penutur.", facts: () => M.TIPS.slice(0, 3) },
  prPoster: { text: "Paparan visual itu, panel demi panel.", facts: s => [['panel', M.PANELS[M.panel5(s.c)]]] },
  prAudience: { text: "Khalayak.", facts: () => [['listeners', '8']] },
  lsSpeaker: { text: "Penutur yang memberi ucapan pendek.", facts: () => [['reasons', '2'], ['evidence', '2']] },
  lsListener: { text: "Pendengar, mengasingkan apa yang didengari.", facts: () => [["diasingkan kepada", "sebab, bukti"]] },
  lsPoints: { text: "Apa yang dikatakan oleh penutur, telah diasingkan.", facts: () => M.TALK.map(([k, t]) => [k, t]) },
};

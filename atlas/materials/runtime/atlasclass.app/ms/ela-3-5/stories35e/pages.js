// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The stories come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const story = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const FABLE = story(M.FABLE, "“The Ant and the Grasshopper,” sebuah fabel oleh Aesop, diceritakan semula untuk Atlas");

export const PAGES = [
  {
    kicker: "Bab 2", title: "Membaca cerita", sub: "watak, plot, tema dan sudut pandangan",
    body: `
      <p class="lede">Sesebuah cerita mempunyai watak, satu masalah, dan peristiwa yang memuncak kepada satu titik perubahan. Di bawah semuanya ada satu pesanan tentang kehidupan: tema.</p>
      ${FABLE}
      <p>Rajah ini ialah <b>plot</b> cerita ini, dilukis sebagai sebuah gunung. Setiap blok ialah satu bahagian, dan semakin tinggi blok itu, semakin tegang cerita itu di situ.</p>`,
    cam: cam('mountain', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'mtClimax', look: {}, scene: 'mountain',
    fig: "Sebuah gunung cerita",
  },
  {
    kicker: "2.1 · Gred 3–5", title: "Watak", sub: "apa yang mereka lakukan dan katakan menunjukkan siapa mereka",
    body: `
      <p class="lede"><b>Sifat</b> seorang watak ialah keadaan dalaman mereka: brave (berani), selfish (pentingkan diri), curious (ingin tahu). Penulis jarang memberitahu anda. Mereka menunjukkannya kepada anda.</p>
      <p>Lihat tiga jenis bukti: apa yang watak itu <b>lakukan</b>, apa yang dia <b>katakan</b>, dan apa yang dia <b>fikir atau rasa</b>.</p>
      ${rows(['evidence', "daripada cerita itu"], M.TRAIT.evidence)}
      <p>Ketiga-tiganya menunjuk ke arah yang sama: Ant ialah <b>${M.TRAIT.trait}</b>. Grasshopper ${M.OTHER.evidence[0]} dan bertanya, ${M.OTHER.evidence[1]} Dia ialah <b>${M.OTHER.trait}</b>.</p>
      <p>Kemudian tanyakan <b>mengapa</b> seorang watak bertindak (motifnya) dan bagaimana tindakannya menggerakkan cerita. Pilihan Grasshopper untuk menyanyi sepanjang musim panas itulah yang membuatkannya lapar pada musim sejuk.</p>`,
    cam: cam('traits', 10.5, { az: 6, el: 6, dx: -0.8 }), lit: 'chAnt', look: {}, scene: 'traits',
    fig: "Bukti membina seorang watak",
  },
  {
    kicker: "2.2 · Gred 3–5", title: "Plot", sub: "bagaimana peristiwa bertambah",
    body: `
      <p class="lede"><b>Plot</b> ialah rantaian peristiwa dalam sebuah cerita. Setiap peristiwa membawa kepada yang berikutnya.</p>
      ${rows(['part', "dalam fabel itu"], M.PLOT.map(([a, b]) => [a, b]))}
      <p><b>Klimaks</b> ialah titik perubahan, saat yang paling tegang. Di sini ialah musim sejuk, apabila Grasshopper tiada apa-apa untuk dimakan. Selepas itu, cerita menurun kepada <b>peleraian</b>, apabila masalah itu diselesaikan.</p>
      <p>Cerita yang lebih panjang dibahagikan kepada <b>bab</b>. Setiap bab membina atas bab sebelumnya, seperti setiap blok dibina atas blok yang terakhir.</p>`,
    cam: cam('mountain', 11, { az: 8, el: 6, dy: 0.4 }), lit: 'mtEvents', look: {}, scene: 'mountain',
    fig: "Plot, bahagian demi bahagian",
  },
  {
    kicker: "2.3 · Gred 3–5", title: "Tema dan ringkasan", sub: "pengajaran di bawah peristiwa itu",
    body: `
      <p class="lede"><b>Tema</b> ialah pesanan tentang kehidupan yang diajar oleh sebuah cerita. <b>Topik</b> hanyalah tentang apa cerita itu.</p>
      <p>Topik di sini ialah ${M.TOPIC}. Tema ialah satu ayat penuh: <b>${M.THEME}</b></p>
      <p>Untuk mencari tema, lihat butiran penting dan tanya pengajaran apa yang terhasil daripadanya. Dalam rajah, tiga butiran menyokong tema itu seperti tiang:</p>
      <ul class="rules">${M.DETAILS.map(d => `<li>${d}</li>`).join('')}</ul>
      <p><b>Ringkasan</b> menyatakan peristiwa yang paling penting dalam beberapa ayat, mengikut turutan, dengan perkataan anda sendiri, tanpa pendapat anda:</p>
      <p><i>${M.SUMMARY}</i></p>`,
    cam: cam('theme', 11, { az: -6, el: 6, dy: 0.4 }), lit: 'thTheme', look: {}, scene: 'theme',
    fig: "Satu tema yang disokong oleh butiran",
  },
  {
    kicker: "2.4 · Gred 3–5", title: "Sudut pandangan", sub: "siapa yang menceritakan cerita itu",
    body: `
      <p class="lede"><b>Pencerita</b> ialah suara yang menceritakan cerita itu. <b>Sudut pandangan</b> pencerita membentuk apa yang anda pelajari.</p>
      <ul class="rules">
        <li><b>Orang pertama</b>: pencerita ialah watak dalam cerita dan berkata <i>I</i> dan <i>me</i>. Anda hanya tahu apa yang diketahui dan dirasai oleh watak itu.</li>
        <li><b>Orang ketiga</b>: pencerita berada di luar cerita dan berkata <i>he</i>, <i>she</i> dan <i>they</i>. Pencerita boleh menunjukkan banyak watak.</li>
      </ul>
      ${story([M.THIRD], "orang ketiga")}
      ${story([M.FIRST], "saat yang sama dalam orang pertama, diceritakan oleh Grasshopper (ditulis untuk Atlas)")}
      <p>Apabila Grasshopper yang menceritakannya, pilihannya kedengaran munasabah. Itulah sebabnya pembaca mesti bertanya: pandangan siapakah ini? Sudut pandangan anda sendiri mungkin berbeza daripada sudut pandangan pencerita atau watak.</p>`,
    cam: cam('pov', 9.5, { az: 10, el: 10, dy: 0.2 }), lit: 'pvNarrator', look: {}, scene: 'pov',
    fig: "Pencerita di luar, kemudian di dalam",
  },
  {
    kicker: "2.5 · Gred 3–5", title: "Inferens dan bukti", sub: "membaca yang tersirat",
    body: `
      <p class="lede"><b>Inferens</b> ialah tekaan yang bijak. Anda membuatnya daripada petunjuk dalam teks ditambah apa yang anda sudah tahu.</p>
      ${story([M.INFER.text], "ditulis untuk Atlas")}
      <p>Teks itu tidak pernah mengatakan anjing itu hilang. Tetapi petunjuk (${M.INFER.clues.join(', ')}) ditambah apa yang anda tahu (${M.INFER.know}) membawa kepada: <b>${M.INFER.then}</b></p>
      <p>Apabila anda menjawab soalan tentang sebuah cerita, sokonglah jawapan anda. <b>Petik</b> perkataan yang tepat dalam tanda petikan, atau tunjuk butiran itu, dan terangkan bagaimana ia menyokong jawapan anda.</p>`,
    cam: cam('infer', 13, { az: -6, el: 4, dx: 0.6 }), lit: 'inInference', look: {}, scene: 'infer',
    fig: "Petunjuk ditambah apa yang anda tahu",
  },
  {
    kicker: "2.6 · Gred 3–5", title: "Membandingkan cerita", sub: "persamaan dan perbezaan",
    body: `
      <p class="lede">Dua cerita yang sangat berbeza boleh berkongsi tema yang sama. Membandingkannya menunjukkan apa yang dilakukan oleh setiap satu dengan caranya sendiri.</p>
      ${story(M.SNOW, "“The Snow Day Plan,” ditulis untuk Atlas")}
      <p>Rajah ini mengasingkan kedua-dua cerita dalam gambar rajah Venn. Bahagian yang bertindih mengandungi apa yang dikongsi oleh kedua-duanya.</p>
      ${rows(['', "fabel itu", "The Snow Day Plan"], [['characters', "Ant and Grasshopper", "Ava and Max"], ['setting', "sebuah padang, dari musim panas ke musim sejuk", "sebuah rumah, pada satu malam yang berribut"], ["jenis cerita", "fabel (haiwan yang bercakap)", "fiksyen realistik"], ['theme', M.THEME, M.THEME]])}
      <p>Bandingkan cerita mengikut watak, latar, plot dan temanya. Fabel, mitos dan cerita rakyat daripada banyak budaya selalunya mengajar pengajaran yang sama.</p>`,
    cam: cam('compare', 10, { az: 6, el: 4 }), lit: 'cmShared', look: {}, scene: 'compare',
    fig: "Dua cerita, satu tema",
  },
];

export const PLATES = {
  mtEvents: { text: "Setiap blok ialah satu bahagian plot; ketinggiannya ialah betapa tegangnya cerita itu di situ.", facts: () => M.PLOT.map(([a, b]) => [a, b]) },
  mtClimax: { text: "Titik perubahan: blok yang paling tinggi.", facts: () => [['climax', M.PLOT[M.CLIMAX][1]]] },
  mtReader: { text: "Pembaca bergerak melalui peristiwa mengikut turutan.", facts: s => [["kini di", M.PLOT[Math.round(M.walk2(s.c))][0]]] },
  chText: { text: "Baris cerita yang menunjukkan sifat Ant.", facts: () => M.TRAIT.evidence },
  chAnt: { text: `${M.TRAIT.who}: ${M.TRAIT.trait}.`, facts: () => [['trait', M.TRAIT.trait], ["ditunjukkan oleh", "perbuatan dan kata-kata"]] },
  chOther: { text: `${M.OTHER.who}: ${M.OTHER.trait}.`, facts: () => [['trait', M.OTHER.trait], ["ditunjukkan oleh", M.OTHER.evidence[0]]] },
  chEvidence: { text: "Setiap bukti membawa sebahagian sifat itu kepada watak.", facts: () => [['kinds', "melakukan, berkata, berfikir atau berasa"]] },
  thDetails: { text: "Butiran penting cerita itu.", facts: () => M.DETAILS.map((d, i) => [`detail ${i + 1}`, d]) },
  thTheme: { text: "Pengajaran yang terhasil daripada butiran itu.", facts: () => [['theme', M.THEME], ['topic', M.TOPIC]] },
  pvStory: { text: "Dunia cerita itu dan watak-wataknya.", facts: () => [['characters', "Ant, Grasshopper"]] },
  pvNarrator: { text: "Suara yang menceritakan cerita itu.", facts: s => [["sudut pandangan", M.pov4(s.c) > 0.5 ? "orang pertama (I)" : "orang ketiga (he, she)"]] },
  inClues: { text: "Apa yang teks beritahu anda.", facts: () => M.INFER.clues.map((c, i) => [`clue ${i + 1}`, c]) },
  inKnow: { text: "Apa yang anda sudah tahu daripada kehidupan.", facts: () => [["Saya tahu", M.INFER.know]] },
  inInference: { text: "Petunjuk ditambah apa yang anda tahu.", facts: () => [['inference', M.INFER.then]] },
  cmFable: { text: "Fabel itu.", facts: () => M.VENN.a.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmSnow: { text: "Cerita realistik itu.", facts: () => M.VENN.b.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmShared: { text: "Apa yang dikongsi oleh kedua-dua cerita.", facts: () => M.VENN.both.map((t, i) => [`shared ${i + 1}`, t]) },
};

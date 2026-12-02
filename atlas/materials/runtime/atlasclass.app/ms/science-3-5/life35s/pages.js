// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const arrowList = l => l.join(' → ');

export const PAGES = [
  {
    kicker: "Bab 2", title: "Kitar hidup dan sifat", sub: "bagaimana benda hidup membesar, mewarisi dan terus hidup",
    body: `
      <p class="lede">Setiap benda hidup dilahirkan, membesar, menghasilkan anak sendiri dan mati. Kitaran itu ialah <b>kitar hidup</b>nya.</p>
      <p>Benda hidup juga mendapat <b>ciri</b> daripada ibu bapanya, dan sesetengah ciri membantunya terus hidup di tempat tinggalnya. Bab ini bermula dengan seekor rama-rama yang melalui kitar hidupnya.</p>`,
    cam: { target: [ST.cycle, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'now1', look: {}, scene: 'cycle',
    fig: "Kitar hidup seekor rama-rama",
  },
  {
    kicker: "2.1 · Gred 3", title: "Kitar hidup", sub: "lahir, membesar, membiak, mati",
    body: `
      <p class="lede">Hidup seekor rama-rama ada ${M.BUTTERFLY.length} peringkat: ${arrowList(M.BUTTERFLY)}.</p>
      <ul class="rules">
        <li><b>Telur:</b> rama-rama dewasa bertelur di atas daun.</li>
        <li><b>Ulat</b> (larva): ia menetas, makan daun dan membesar dengan cepat.</li>
        <li><b>Kekrisalis</b> (pupa): di dalamnya, badannya berubah menjadi rama-rama.</li>
        <li><b>Dewasa:</b> rama-rama terbang, mengawan dan bertelur. Kitaran bermula semula.</li>
      </ul>
      <p>Benda hidup lain mempunyai peringkat yang berbeza, tetapi setiap kitar hidup ada kelahiran, pertumbuhan, pembiakan dan kematian.</p>
      ${rows(['frog', "pokok kacang"], M.FROG.map((f, i) => [f, M.BEAN[i]]))}`,
    cam: { target: [ST.cycle, 0, 0], az: 14, el: 10, dist: 36 }, lit: 'pupa1', look: {}, scene: 'cycle',
    fig: "Empat peringkat, berpusing-pusing",
  },
  {
    kicker: "2.2 · Gred 3", title: "Ciri daripada ibu bapa", sub: "serupa, tetapi tidak sama",
    body: `
      <p class="lede"><b>Ciri</b> ialah sesuatu tentang benda hidup, seperti warna bulu, warna mata atau bentuk daun.</p>
      <p>Banyak ciri <b>diwarisi</b>: ia diturunkan daripada ibu bapa kepada anaknya. Dalam rajah, seekor kucing betina kelabu dan seekor kucing jantan putih mempunyai ${M.KITTENS} ekor anak kucing. Ada anak kucing yang kelabu seperti ibunya, dan ada yang putih seperti bapanya.</p>
      <p>Anak kelihatan seperti ibu bapanya, tetapi tidak sama sepenuhnya. Adik-beradik juga berbeza antara satu sama lain. Perbezaan ini dipanggil <b>variasi</b>.</p>
      <p>Ada perkara yang dipelajari, bukan diwarisi. Seekor kucing belajar di mana mangkuk makanannya; seseorang belajar menunggang basikal.</p>`,
    cam: { target: [ST.traits, 1.2, 0], az: -10, el: 16, dist: 26 }, lit: 'lines2', look: {}, scene: 'traits',
    fig: "Keluarga kucing",
  },
  {
    kicker: "2.3 · Gred 3", title: "Ciri dan persekitaran", sub: "tempat anda tinggal turut mengubah anda",
    body: `
      <p class="lede"><b>Persekitaran</b> boleh mengubah ciri benda hidup.</p>
      <p>Dua biji benih kacang datang daripada bungkusan yang sama. Kedua-duanya diletakkan di tingkap yang cerah, dalam tanah yang sama. Satu disiram setiap hari; satu lagi hampir tidak disiram. Selepas ${M.WEEKS} minggu (keputusan rekaan):</p>
      ${rows(['plant', 'height'], [["disiram setiap hari", `${M.WET_CM} cm`], ["hampir tidak disiram", `${M.DRY_CM} cm`]])}
      <p>Pokok yang disiram lebih tinggi ${M.GAP_CM} cm. Hanya air yang berbeza, jadi air yang menyebabkan perbezaan itu.</p>
      <p>Haiwan juga berubah. Seekor anjing yang makan terlalu banyak dan tidak berlari menjadi berat. Tumbuhan yang kekurangan cahaya tumbuh kurus dan pucat.</p>`,
    cam: { target: [ST.plants, 3.6, 0], az: 8, el: 8, dist: 28 }, lit: 'wet3', look: {}, scene: 'plants',
    fig: "Dua pokok kacang, satu disiram",
  },
  {
    kicker: "2.4 · Gred 3", title: "Hidup berkumpulan", sub: "lebih selamat dan lebih kuat bersama",
    body: `
      <p class="lede">Sesetengah haiwan hidup dalam <b>kumpulan</b>. Berada dalam kumpulan membantu mereka terus hidup.</p>
      <ul class="rules">
        <li><b>Kekal selamat:</b> sekumpulan ikan berenang bersama. Pemburu sukar memilih seekor ikan sahaja, dan banyak mata mengawasi bahaya.</li>
        <li><b>Mencari makanan:</b> serigala memburu dalam kawanan, jadi mereka dapat menangkap haiwan yang lebih besar daripada seekor serigala.</li>
        <li><b>Berkongsi kerja:</b> dalam koloni semut atau sarang lebah, setiap serangga ada tugas.</li>
        <li><b>Kekal hangat:</b> penguin berhimpit rapat apabila sejuk.</li>
      </ul>`,
    cam: { target: [ST.school + 1.5, 0.6, 0], az: 0, el: 34, dist: 34 }, lit: 'school4', look: {}, scene: 'school',
    fig: "Sekumpulan ikan dan seekor pemburu",
  },
  {
    kicker: "2.5 · Gred 3", title: "Perbezaan yang membantu kemandirian", sub: "variasi boleh menjadi kelebihan",
    body: `
      <p class="lede">Benda hidup daripada satu jenis tidak semuanya sama. Kadang-kadang satu perbezaan membantunya terus hidup.</p>
      <p>Ama-ama hinggap pada pokok yang berkulit kayu gelap. Burung memakan ama-ama yang dapat dilihatnya. Pada awal musim panas ada ${M.MOTHS.dark} ekor ama-ama gelap dan ${M.MOTHS.light} ekor ama-ama cerah (nombor rekaan). Menjelang akhir musim:</p>
      ${rows(['moths', 'start', 'end'], [['dark', M.MOTHS.dark, M.LEFT.dark], ['light', M.MOTHS.light, M.LEFT.light]])}
      <p>Ama-ama gelap menyerupai kulit kayu itu. Ini ialah <b>penyamaran</b>, jadi lebih ramai daripadanya terus hidup dan bertelur.</p>
      <p>Perbezaan lain yang membantu: tumbuhan yang berduri lebih panjang kurang dimakan; arnab yang berlari lebih laju lebih kerap terlepas.</p>`,
    cam: { target: [ST.moths, 4.2, 0], az: 12, el: 8, dist: 38 }, lit: 'count5', look: {}, scene: 'moths',
    fig: "Rama-rama pada kulit kayu gelap",
  },
  {
    kicker: "2.6 · Gred 3", title: "Fosil dan habitat yang berubah", sub: "petunjuk tentang masa lalu, dan apa yang berlaku apabila sesuatu tempat berubah",
    body: `
      <p class="lede"><b>Fosil</b> ialah sisa benda hidup dari zaman dahulu, yang tersimpan dalam batuan.</p>
      <p>Fosil memberitahu kita bagaimana keadaan sesuatu tempat. Cangkerang laut dalam batuan sebuah bukit yang kering menunjukkan bahawa laut pernah menutupinya. Pokok fosil yang ditemui di Antartika menunjukkan bahawa tempat itu pernah cukup hangat untuk hutan.</p>
      <p>Dalam sesuatu habitat, ada benda hidup yang hidup dengan baik, ada yang kurang baik, dan ada yang langsung tidak dapat hidup. Di padang pasir yang panas dan kering:</p>
      ${rows(["benda hidup", "di padang pasir"], M.DESERT.map(([a, b]) => [a, b]))}
      <p>Apabila habitat berubah, seperti kolam yang kering, ada benda hidup yang berpindah, ada yang mati, dan jenis baharu berpindah masuk.</p>`,
    cam: { target: [ST.fossils, 2.4, 0], az: -14, el: 12, dist: 34 }, lit: 'shells6', look: {}, scene: 'fossils',
    fig: "Cangkerang laut di bukit yang kering",
  },
];

export const PLATES = {
  ring1: { text: "Kitar hidup: empat peringkat, dan kemudian bermula semula.", facts: () => [['stages', String(M.BUTTERFLY.length)]] },
  egg1: { text: "Telur, diletakkan pada daun yang boleh dimakan oleh ulat muda.", facts: () => [['stage', "1 daripada 4"]] },
  larva1: { text: "Ulat, atau larva: ia makan dan membesar.", facts: () => [['stage', "2 daripada 4"]] },
  pupa1: { text: "Kekrisalis, atau pupa: di dalamnya, badan dibina semula menjadi rama-rama.", facts: () => [['stage', "3 daripada 4"]] },
  adult1: { text: "Rama-rama dewasa: ia mengawan dan bertelur.", facts: () => [['stage', "4 daripada 4"]] },
  now1: { text: "Penanda merah bergerak mengelilingi kitaran, satu peringkat demi satu peringkat.", facts: s => [["peringkat sekarang", M.BUTTERFLY[M.stageAt(s.c)]]] },
  floor2: { text: "Lantai tempat keluarga kucing duduk.", facts: () => [] },
  parents2: { text: "Ibu bapa: seekor ibu kelabu dan seekor bapa putih.", facts: () => [] },
  kittens2: { text: `${M.KITTENS} ekor anak kucing. Setiap satu serupa dengan seorang ibu atau bapa pada warna bulu, dan setiap satu sedikit berbeza saiznya.`, facts: s => [["anak kucing setakat ini", String(M.kitShown(s.c))]] },
  lines2: { text: "Garis merah menunjukkan daripada ibu atau bapa yang mana setiap anak kucing mendapat warna bulunya.", facts: () => [["anak kucing kelabu", String(M.KIT_FUR.filter(p => p === 'dark').length)], ["anak kucing putih", String(M.KIT_FUR.filter(p => p === 'paper').length)]] },
  table3: { text: "Ambang tingkap yang cerah: kedua-dua pokok mendapat cahaya yang sama.", facts: () => [] },
  wet3: { text: "Pokok yang disiram setiap hari (keputusan rekaan).", facts: s => [['week', String(M.weekAt(s.c))], ['height', `${Math.round(M.grow(s.c) * M.WET_CM)} cm`]] },
  dry3: { text: "Pokok yang hampir tidak disiram (keputusan rekaan).", facts: s => [['week', String(M.weekAt(s.c))], ['height', `${Math.round(M.grow(s.c) * M.DRY_CM)} cm`]] },
  water3: { text: "Air: satu-satunya perkara yang berbeza.", facts: () => [] },
  sea4: { text: "Air terbuka, tanpa tempat bersembunyi.", facts: () => [] },
  school4: { text: "Sekumpulan ikan berenang bersama. Pemburu tidak dapat memilih seekor ikan sahaja.", facts: () => [['fish', String(M.FISH)]] },
  hunter4: { text: "Seekor ikan besar memburu. Ia menghampiri, kemudian mengalah.", facts: () => [] },
  tree5: { text: "Pokok berkulit kayu gelap, tempat ama-ama hinggap.", facts: () => [] },
  dark5: { text: "Ama-ama gelap: sukar dilihat oleh burung pada kulit kayu yang gelap.", facts: s => [['left', `${M.alive('dark', s.c)} of ${M.MOTHS.dark}`]] },
  light5: { text: "Ama-ama cerah: mudah dikesan oleh burung.", facts: s => [['left', `${M.alive('light', s.c)} of ${M.MOTHS.light}`]] },
  count5: { text: "Bilangan ama-ama yang tinggal apabila musim panas berlalu (nombor rekaan).", facts: s => [['dark', String(M.alive('dark', s.c))], ['light', String(M.alive('light', s.c))]] },
  rock6: { text: "Lapisan batuan. Lapisan paling bawah ialah yang paling tua.", facts: () => [] },
  shells6: { text: "Cangkerang laut fosil. Ia menunjukkan bahawa tempat ini pernah berada di bawah laut.", facts: () => [] },
  sea6: { text: "Laut yang menutupi tempat ini dahulu.", facts: () => [] },
  land6: { text: "Kini tempat ini daratan kering, dengan rumput di atasnya.", facts: () => [] },
};

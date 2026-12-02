// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Bab 7", title: "Permukaan Bumi yang berubah", sub: "lapisan, pelapukan, erosi, dan bahaya",
    body: `
      <p class="lede">Permukaan Bumi selalu berubah. Sebagian besar perubahan sangat lambat, seperti sungai yang mengikis batu. Sebagian lain cepat, seperti gempa bumi.</p>
      <p>Pada gambar, lapisan-lapisan batu diendapkan satu di atas yang lain, selama waktu yang sangat lama. Lapisan-lapisan itu menyimpan catatan tentang seperti apa daratan dahulu.</p>`,
    cam: { target: [ST.layers + 1.5, 2, 0], az: -16, el: 12, dist: 36 }, lit: 'layers1', look: {}, scene: 'layers',
    fig: "Lapisan batu yang menumpuk",
  },
  {
    kicker: "7.1 · Kelas 4", title: "Lapisan batu dan fosil", sub: "membaca kisah di dinding tebing",
    body: `
      <p class="lede">Pasir dan lumpur mengendap dalam lapisan-lapisan datar dan perlahan mengeras menjadi batu. Lapisan baru terbentuk di atas lapisan lama, jadi <b>lapisan tertua ada di bawah</b>.</p>
      ${rows(['layer', 'rock', "terbentuk di"], M.LAYERS.map(([r, f], i) => [String(i + 1), cap(r), f]))}
      <p class="small">Lapisan pada gambar dibuat-buat, untuk menunjukkan gagasannya.</p>
      <p><b>Fosil</b> adalah sisa makhluk hidup di dalam batu. Kerang laut di sebuah lapisan berarti tempat itu berada di bawah air ketika lapisan itu terbentuk, meskipun sekarang berupa daratan kering atau gunung.</p>`,
    cam: { target: [ST.layers + 1.5, 2, 0], az: 14, el: 10, dist: 34 }, lit: 'fossil1', look: {}, scene: 'layers',
    fig: "Fosil kerang di dalam batu kapur",
  },
  {
    kicker: "7.2 · Kelas 4", title: "Pelapukan", sub: "memecah batu menjadi potongan yang lebih kecil",
    body: `
      <p class="lede"><b>Pelapukan</b> memecah batu menjadi potongan yang lebih kecil. Air, es, angin, dan tumbuhan semuanya dapat melakukannya.</p>
      <p>Pada gambar, air mengisi retakan di sebuah batu. Ketika membeku, air itu mengembang sekitar ${M.SWELL}%. Es mendorong retakan makin lebar. Es mencair, mengisi lagi, dan membeku lagi. Sedikit demi sedikit, batu itu terbelah.</p>
      <ul class="rules">
        <li><b>Tumbuhan:</b> akar tumbuh ke dalam retakan dan mencungkilnya hingga terbuka.</li>
        <li><b>Angin:</b> pasir yang tertiup mengikis batu.</li>
        <li><b>Air:</b> air yang mengalir membenturkan batu-batu dan membuatnya bulat.</li>
      </ul>`,
    cam: { target: [ST.weather, 1.4, 0], az: -12, el: 14, dist: 26 }, lit: 'ice2', look: {}, scene: 'weather',
    fig: "Es membelah batu",
  },
  {
    kicker: "7.3 · Kelas 4", title: "Erosi dan pengendapan", sub: "memindahkan potongan-potongan itu, dan menjatuhkannya",
    body: `
      <p class="lede"><b>Erosi</b> membawa batu yang pecah pergi. Air yang mengalir, angin, dan es melakukan sebagian besar pekerjaan itu.</p>
      <p>Pada gambar, sebuah sungai membawa pergi pasir dan batu-batu dan memotong alurnya makin dalam. Di tempat sungai mencapai laut, air melambat dan menjatuhkan pasirnya. Penjatuhan itu disebut <b>pengendapan</b>. Lama-kelamaan pengendapan membangun daratan baru yang disebut <b>delta</b>.</p>
      <p>Erosi biasanya lambat. Sungai Colorado memotong Grand Canyon selama kira-kira ${M.CANYON.myLo} sampai ${M.CANYON.myHi} juta tahun terakhir. Sekarang ngarai itu panjangnya sekitar ${M.CANYON.miles} mil sungai dan dalamnya sekitar ${M.CANYON.deepMi} mil (${M.CANYON.deepKm} km).</p>
      <p class="small">Angka Grand Canyon dari National Park Service.</p>`,
    cam: { target: [ST.river + 2, 0.8, 0], az: -28, el: 48, dist: 40 }, lit: 'sand3', look: {}, scene: 'river',
    fig: "Sungai yang memotong ngarai",
  },
  {
    kicker: "7.4 · Kelas 4", title: "Pola pada peta", sub: "di mana gunung, gunung berapi, dan gempa bumi berada",
    body: `
      <p class="lede">Peta menunjukkan di mana ciri-ciri Bumi berada. Ketika kamu menaruhnya pada satu peta, pola-pola muncul.</p>
      <p>Kulit luar Bumi terpecah menjadi bongkahan raksasa yang disebut <b>lempeng</b>. Di tempat lempeng bertemu, tanah berguncang dalam gempa bumi, gunung berapi terbentuk, dan gunung-gunung terdorong naik.</p>
      <p>Banyak tepi lempeng mengelilingi Samudra Pasifik. Di sana ada begitu banyak gunung berapi dan gempa bumi sehingga tempat itu disebut <b>Cincin Api</b>. Sekitar ${M.RING_PCT}% gempa bumi terbesar di dunia terjadi di sepanjang cincin itu.</p>
      <p class="small">Persentase gempa bumi dari U.S. Geological Survey.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 58, dist: 44 }, lit: 'volcanoes4', look: {}, scene: 'map',
    fig: "Cincin Api",
  },
  {
    kicker: "7.5 · Kelas 4", title: "Tetap aman dari bahaya", sub: "rancangan yang mengurangi kerugian",
    body: `
      <p class="lede">Kita tidak dapat menghentikan gempa bumi, banjir, atau letusan. Tetapi kita dapat merancang cara untuk mengurangi kerugian yang ditimbulkannya.</p>
      ${rows(['hazard', "satu penyelesaian"], M.SOLUTIONS.map(([a, b]) => [cap(a), b]))}
      <p>Sebuah kelas membuat menara dan mengguncangnya di atas meja sebanyak ${M.TEST_SHAKES} kali (hasil rekaan):</p>
      ${rows(['design', "goncangan yang bertahan", "biaya (balok)"], M.DESIGNS.map(([d, n, c]) => [cap(d), String(n), String(c)]))}
      <p>${M.BEST} bertahan paling lama. Para insinyur membandingkan rancangan seperti ini, lalu memilih yang paling baik untuk biayanya.</p>`,
    cam: { target: [ST.shake, 2.2, 0], az: -10, el: 10, dist: 24 }, lit: 'braced5', look: {}, scene: 'shake',
    fig: "Dua menara di atas meja getar",
  },
];

export const PLATES = {
  layers1: { text: "Lapisan-lapisan batu, diendapkan satu di atas yang lain. Yang paling bawah adalah yang tertua.", facts: s => [["lapisan sejauh ini", String(M.layersDown(s.c))]] },
  fossil1: { text: `Fosil kerang di dalam ${M.LAYERS[M.FOSSIL][0]}. Tempat ini dahulu adalah laut dangkal.`, facts: () => [['layer', `${M.FOSSIL + 1} of ${M.LAYERS.length}`]] },
  sea1: { text: "Laut yang dahulu menutupi tempat ini ketika serpih dan batu kapur terbentuk.", facts: () => [] },
  ground2: { text: "Tanah di bawah batu.", facts: () => [] },
  rock2: { text: "Sebongkah batu besar yang retak. Setiap kali membeku, retakannya terbelah sedikit lebih lebar.", facts: () => [] },
  ice2: { text: `Air di dalam retakan. Ketika membeku, air itu memerlukan ruang sekitar ${M.SWELL}% lebih banyak dan mendorong batu hingga terpisah.`, facts: s => [['now', M.freeze(s.c) > 0.5 ? 'ice' : 'water'], [`${M.ICE_L} mL air`, `sekitar ${M.ICE_AFTER} mL es`]] },
  plateau3: { text: "Daratan: lapisan-lapisan batu yang dipotong sungai ke bawah.", facts: () => [] },
  river3: { text: "Sungai: air yang mengalir dan membawa pasir serta batu-batu pergi.", facts: () => [] },
  sea3: { text: "Laut. Di sini sungai melambat dan menjatuhkan muatannya.", facts: () => [] },
  sand3: { text: "Pasir dan lumpur: dibawa pergi oleh sungai (erosi), dijatuhkan di laut (pengendapan) untuk membangun delta.", facts: () => [["Kedalaman Grand Canyon", `sekitar ${M.CANYON.deepKm} km`], ["waktu untuk memotongnya", `sekitar ${M.CANYON.myLo}–${M.CANYON.myHi} juta tahun`]] },
  pacific4: { text: "Samudra Pasifik, samudra terbesar, dengan tepi-tepi lempeng di sebagian besar sekelilingnya.", facts: () => [] },
  land4: { text: "Daratan di sekeliling Pasifik: Asia dan Australia di barat, benua Amerika di timur.", facts: () => [] },
  volcanoes4: { text: "Gunung berapi yang membentuk cincin mengelilingi Pasifik: Cincin Api.", facts: () => [] },
  quakes4: { text: "Gempa bumi, juga di dalam cincin itu, tempat lempeng saling mendorong dan bergeser.", facts: () => [["gempa bumi terbesar di sini", `sekitar ${M.RING_PCT}%`]] },
  table5: { text: "Sebuah meja yang bergetar seperti tanah saat gempa bumi.", facts: s => [['shaking', Math.abs(M.shake(s.c)) > 0.01 ? 'yes' : 'no']] },
  plain5: { text: "Menara biasa. Menara itu bergoyang hebat.", facts: () => [['lasted', `${M.DESIGNS[0][1]} dari ${M.TEST_SHAKES} goncangan`]] },
  braced5: { text: "Menara dengan penyangga silang merah. Penyangga itu mengeraskan setiap lantai, sehingga menara bergoyang lebih sedikit.", facts: () => [['lasted', `${M.DESIGNS[1][1]} dari ${M.TEST_SHAKES} goncangan`]] },
};

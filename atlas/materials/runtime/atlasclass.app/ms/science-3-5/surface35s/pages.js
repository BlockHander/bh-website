// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Bab 7", title: "Permukaan Bumi yang berubah", sub: "lapisan, luluhawa, hakisan dan bencana",
    body: `
      <p class="lede">Permukaan Bumi sentiasa berubah. Kebanyakan perubahan sangat perlahan, seperti sungai yang menghakis batu. Ada yang cepat, seperti gempa bumi.</p>
      <p>Dalam rajah, lapisan batuan termendap satu di atas satu lagi, dalam tempoh yang sangat lama. Lapisan itu menyimpan catatan tentang keadaan daratan dahulu.</p>`,
    cam: { target: [ST.layers + 1.5, 2, 0], az: -16, el: 12, dist: 36 }, lit: 'layers1', look: {}, scene: 'layers',
    fig: "Lapisan batuan terbina",
  },
  {
    kicker: "7.1 · Gred 4", title: "Lapisan batuan dan fosil", sub: "membaca kisah dalam sebuah tebing",
    body: `
      <p class="lede">Pasir dan lumpur termendap dalam lapisan yang rata dan perlahan-lahan mengeras menjadi batu. Lapisan baharu terbentuk di atas lapisan lama, jadi <b>lapisan paling tua berada di bawah</b>.</p>
      ${rows(['layer', 'rock', "terbentuk dalam"], M.LAYERS.map(([r, f], i) => [String(i + 1), cap(r), f]))}
      <p class="small">Lapisan dalam rajah adalah rekaan, untuk menunjukkan idea itu.</p>
      <p><b>Fosil</b> ialah sisa benda hidup dalam batuan. Cangkerang laut dalam sesuatu lapisan bermaksud tempat itu berada di bawah air semasa lapisan itu terbentuk, walaupun hari ini ia daratan kering atau gunung.</p>`,
    cam: { target: [ST.layers + 1.5, 2, 0], az: 14, el: 10, dist: 34 }, lit: 'fossil1', look: {}, scene: 'layers',
    fig: "Fosil cangkerang dalam batu kapur",
  },
  {
    kicker: "7.2 · Gred 4", title: "Luluhawa", sub: "memecahkan batu kepada kepingan yang lebih kecil",
    body: `
      <p class="lede"><b>Luluhawa</b> memecahkan batu kepada kepingan yang lebih kecil. Air, ais, angin dan tumbuhan semuanya melakukannya.</p>
      <p>Dalam rajah, air memenuhi rekahan pada sebongkah batu. Apabila ia membeku, ia mengembang kira-kira ${M.SWELL}%. Ais menolak rekahan menjadi lebih lebar. Ia mencair, mengisi semula dan membeku semula. Sedikit demi sedikit, batu itu terbelah.</p>
      <ul class="rules">
        <li><b>Tumbuhan:</b> akar tumbuh ke dalam rekahan dan mencungkilnya terbuka.</li>
        <li><b>Angin:</b> pasir yang ditiup mengikis batu.</li>
        <li><b>Air:</b> air yang mengalir menghentak batu-batu antara satu sama lain dan membulatkannya.</li>
      </ul>`,
    cam: { target: [ST.weather, 1.4, 0], az: -12, el: 14, dist: 26 }, lit: 'ice2', look: {}, scene: 'weather',
    fig: "Ais membelah sebongkah batu",
  },
  {
    kicker: "7.3 · Gred 4", title: "Hakisan dan pemendapan", sub: "memindahkan kepingan, dan menjatuhkannya",
    body: `
      <p class="lede"><b>Hakisan</b> membawa batu yang pecah pergi. Air yang bergerak, angin dan ais melakukan kebanyakannya.</p>
      <p>Dalam rajah, sebatang sungai membawa pergi pasir dan batu serta memotong alurnya semakin dalam. Di tempat ia sampai ke laut, air menjadi perlahan dan menjatuhkan pasirnya. Menjatuhkan ini dipanggil <b>pemendapan</b>. Lama-kelamaan ia membina daratan baharu yang dipanggil <b>delta</b>.</p>
      <p>Hakisan biasanya perlahan. Sungai Colorado memotong Grand Canyon dalam tempoh kira-kira ${M.CANYON.myLo} hingga ${M.CANYON.myHi} juta tahun yang lalu. Hari ini ngarai itu kira-kira ${M.CANYON.miles} batu sungai panjangnya dan kira-kira ${M.CANYON.deepMi} batu (${M.CANYON.deepKm} km) dalamnya.</p>
      <p class="small">Angka Grand Canyon daripada National Park Service.</p>`,
    cam: { target: [ST.river + 2, 0.8, 0], az: -28, el: 48, dist: 40 }, lit: 'sand3', look: {}, scene: 'river',
    fig: "Sebatang sungai memotong ngarai",
  },
  {
    kicker: "7.4 · Gred 4", title: "Corak pada peta", sub: "di mana gunung, gunung berapi dan gempa bumi berada",
    body: `
      <p class="lede">Peta menunjukkan di mana ciri-ciri Bumi berada. Apabila anda meletakkannya pada satu peta, corak muncul.</p>
      <p>Kerak luar Bumi terpecah kepada kepingan besar yang dipanggil <b>plat</b>. Di tempat plat bertemu, tanah bergegar dalam gempa bumi, gunung berapi terbentuk, dan gunung ditolak naik.</p>
      <p>Banyak tepi plat mengelilingi Lautan Pasifik. Begitu banyak gunung berapi dan gempa bumi di sana sehingga ia dipanggil <b>Cincin Api</b>. Kira-kira ${M.RING_PCT}% gempa bumi terbesar di dunia berlaku di sepanjangnya.</p>
      <p class="small">Bahagian gempa bumi daripada U.S. Geological Survey.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 58, dist: 44 }, lit: 'volcanoes4', look: {}, scene: 'map',
    fig: "Cincin Api",
  },
  {
    kicker: "7.5 · Gred 4", title: "Selamat daripada bencana", sub: "reka bentuk yang mengurangkan kemudaratan",
    body: `
      <p class="lede">Kita tidak dapat menghentikan gempa bumi, banjir atau letusan. Tetapi kita boleh mereka bentuk cara untuk mengurangkan kemudaratan yang disebabkannya.</p>
      ${rows(['hazard', "satu penyelesaian"], M.SOLUTIONS.map(([a, b]) => [cap(a), b]))}
      <p>Sebuah kelas membina menara dan menggegarkannya di atas meja sebanyak ${M.TEST_SHAKES} kali (keputusan rekaan):</p>
      ${rows(['design', "gegaran yang ditahan", "kos (blok)"], M.DESIGNS.map(([d, n, c]) => [cap(d), String(n), String(c)]))}
      <p>${M.BEST} bertahan paling lama. Jurutera membandingkan reka bentuk seperti ini, kemudian memilih yang paling berkesan untuk kosnya.</p>`,
    cam: { target: [ST.shake, 2.2, 0], az: -10, el: 10, dist: 24 }, lit: 'braced5', look: {}, scene: 'shake',
    fig: "Dua menara di atas meja bergegar",
  },
];

export const PLATES = {
  layers1: { text: "Lapisan batuan, termendap satu di atas satu lagi. Yang paling bawah ialah yang paling tua.", facts: s => [["lapisan setakat ini", String(M.layersDown(s.c))]] },
  fossil1: { text: `Fosil cangkerang dalam ${M.LAYERS[M.FOSSIL][0]}. Tempat ini dahulu ialah laut cetek.`, facts: () => [['layer', `${M.FOSSIL + 1} of ${M.LAYERS.length}`]] },
  sea1: { text: "Laut yang pernah menutupi tempat ini semasa syal dan batu kapur terbentuk.", facts: () => [] },
  ground2: { text: "Tanah di bawah batuan.", facts: () => [] },
  rock2: { text: "Batu besar yang merekah. Setiap kali membeku, ia terbelah sedikit lebih lebar.", facts: () => [] },
  ice2: { text: `Air dalam rekahan. Apabila beku, ia memerlukan ruang kira-kira ${M.SWELL}% lebih banyak dan menolak batu itu terpisah.`, facts: s => [['now', M.freeze(s.c) > 0.5 ? 'ice' : 'water'], [`${M.ICE_L} mL air`, `kira-kira ${M.ICE_AFTER} mL ais`]] },
  plateau3: { text: "Daratan: lapisan batuan yang dipotong ke bawah oleh sungai.", facts: () => [] },
  river3: { text: "Sungai: air mengalir yang membawa pergi pasir dan batu.", facts: () => [] },
  sea3: { text: "Laut. Di sini sungai menjadi perlahan dan menjatuhkan muatannya.", facts: () => [] },
  sand3: { text: "Pasir dan lumpur: dibawa pergi oleh sungai (hakisan), dijatuhkan di laut (pemendapan) untuk membina delta.", facts: () => [["Kedalaman Grand Canyon", `kira-kira ${M.CANYON.deepKm} km`], ["masa untuk memotongnya", `kira-kira ${M.CANYON.myLo}–${M.CANYON.myHi} juta tahun`]] },
  pacific4: { text: "Lautan Pasifik, lautan terbesar, dengan tepi plat di sekelilingnya.", facts: () => [] },
  land4: { text: "Daratan di sekeliling Pasifik: Asia dan Australia di barat, benua Amerika di timur.", facts: () => [] },
  volcanoes4: { text: "Gunung berapi dalam bentuk cincin mengelilingi Pasifik: Cincin Api.", facts: () => [] },
  quakes4: { text: "Gempa bumi, juga dalam cincin itu, di tempat plat menolak dan menggelongsor melepasi satu sama lain.", facts: () => [["gempa bumi terbesar di sini", `kira-kira ${M.RING_PCT}%`]] },
  table5: { text: "Meja yang bergegar seperti tanah semasa gempa bumi.", facts: s => [['shaking', Math.abs(M.shake(s.c)) > 0.01 ? 'yes' : 'no']] },
  plain5: { text: "Menara biasa. Ia bergoyang banyak.", facts: () => [['lasted', `${M.DESIGNS[0][1]} daripada ${M.TEST_SHAKES} gegaran`]] },
  braced5: { text: "Menara dengan penyokong silang merah. Penyokong itu mengukuhkan setiap tingkat, jadi ia kurang bergoyang.", facts: () => [['lasted', `${M.DESIGNS[1][1]} daripada ${M.TEST_SHAKES} gegaran`]] },
};

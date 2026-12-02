// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const yn = b => b ? 'yes' : 'no';

export const PAGES = [
  {
    kicker: "Bab 8", title: "Materi dan perubahannya", sub: "partikel, sifat, dan zat baru",
    body: `
      <p class="lede"><b>Materi</b> adalah segala sesuatu yang memiliki berat dan menempati ruang. Air, gula, udara, dan kamu semuanya adalah materi.</p>
      <p>Semua materi tersusun dari <b>partikel</b> yang terlalu kecil untuk dilihat. Pada gambar, gula diaduk ke dalam air. Gula tampak menghilang, tetapi timbangan menunjukkan bahwa gula itu masih ada: ${M.WATER_G} g air dan ${M.SUGAR_G} g gula beratnya ${M.SOLUTION_G} g bersama-sama.</p>`,
    cam: { target: [ST.dissolve, 1.4, 0], az: -12, el: 14, dist: 22 }, lit: 'sugar2', look: {}, scene: 'dissolve',
    fig: "Gula dalam air, di atas timbangan",
  },
  {
    kicker: "8.1 · Kelas 5", title: "Partikel yang terlalu kecil untuk dilihat", sub: "udara juga materi",
    body: `
      <p class="lede">Kamu tidak bisa melihat udara, tetapi udara tersusun dari partikel. Pompa udara ke dalam balon, maka partikel-partikel itu mendorong kulit balon dari dalam. Balon pun membesar.</p>
      <p>Udara juga punya berat. Sekitar ${M.AIR_G_PER_L} g udara mengisi setiap liter. Jadi balon ${M.BALLOON_L} liter (ukuran rekaan) berisi sekitar ${M.BALLOON_AIR_G} g udara.</p>
      <p>Setiap bola merah pada gambar mewakili sangat banyak partikel sungguhan. Partikel sungguhan terlalu kecil untuk dilihat, bahkan dengan kaca pembesar.</p>`,
    cam: { target: [ST.air, 2.6, 0], az: -10, el: 10, dist: 26 }, lit: 'air1', look: {}, scene: 'air',
    fig: "Balon yang diisi udara",
  },
  {
    kicker: "8.2 · Kelas 5", title: "Melarut", sub: "gulanya masih ada",
    body: `
      <p class="lede">Ketika gula <b>melarut</b>, gula terurai menjadi partikel yang terlalu kecil untuk dilihat. Partikel-partikel itu menyebar di antara partikel air.</p>
      <p>Kamu tidak lagi bisa melihat gulanya, tetapi kamu bisa merasakannya. Dan timbangan menunjukkan bahwa gula itu masih ada (jumlah rekaan):</p>
      ${rows(['', 'weight'], [['water', `${M.WATER_G} g`], ['sugar', `${M.SUGAR_G} g`], ["air gula", `${M.SOLUTION_G} g`]])}
      <p>Biarkan airnya mengering, dan gulanya tertinggal di dalam gelas.</p>`,
    cam: { target: [ST.dissolve, 1.4, 0], az: 8, el: 12, dist: 20 }, lit: 'scale2', look: {}, scene: 'dissolve',
    fig: "Gula menyebar di dalam air",
  },
  {
    kicker: "8.3 · Kelas 5", title: "Berubah wujud, beratnya tetap", sub: "mencair, membeku, dan mendidih",
    body: `
      <p class="lede">Materi dapat berubah wujud: es <b>mencair</b> menjadi air, air <b>membeku</b> menjadi es, dan air mendidih menjadi gas.</p>
      <p>Ketika materi berubah wujud, beratnya tetap sama. Sebuah es batu seberat ${M.ICE_G} g (rekaan) mencair menjadi ${M.ICE_G} g air. Tidak ada partikel yang ditambahkan atau diambil. Partikel-partikel itu hanya bergerak dengan cara yang berbeda.</p>
      <p>Ini berlaku untuk setiap perubahan: berat total materi itu <b>kekal</b> (tetap sama).</p>`,
    cam: { target: [ST.melt, 1, 0], az: -10, el: 16, dist: 18 }, lit: 'ice3', look: {}, scene: 'melt',
    fig: "Es batu yang mencair di atas timbangan",
  },
  {
    kicker: "8.4 · Kelas 5", title: "Sifat bahan", sub: "cara membedakan satu bahan dari bahan lain",
    body: `
      <p class="lede"><b>Sifat</b> adalah sesuatu yang dapat kamu amati atau uji pada suatu bahan. Sifat membantumu mengenali bahan itu.</p>
      ${rows(['material', ...M.PROPS], M.OBJECTS.map(o => [o[1], ...o.slice(2).map(yn)]))}
      <p>Pada gambar, sebuah magnet melewati setiap benda. Magnet hanya mengangkat paku baja. Tembaga dan aluminium juga logam, tetapi magnet tidak menariknya.</p>
      <p>Sifat lain: warna, kekerasan, dan apakah suatu bahan berwujud padat, cair, atau gas.</p>`,
    cam: { target: [ST.props, 1, 0], az: -6, el: 16, dist: 34 }, lit: 'magnet4', look: {}, scene: 'props',
    fig: "Sebuah magnet di atas enam bahan",
  },
  {
    kicker: "8.5 · Kelas 5", title: "Mencampur untuk membuat sesuatu yang baru", sub: "zat baru, dan berat yang sama",
    body: `
      <p class="lede">Kadang mencampur dua zat menghasilkan <b>zat baru</b> dengan sifat baru.</p>
      <p>Soda kue (serbuk) dan cuka (cairan) yang dicampur akan berbuih. Keduanya menghasilkan gas, yaitu karbon dioksida, yang sebelumnya tidak ada. Di dalam kantong tertutup, gas itu menggembungkan kantong.</p>
      <p>Tidak ada yang masuk atau keluar dari kantong, jadi beratnya tetap sama (jumlah rekaan):</p>
      ${rows(['', 'weight'], [["soda kue", `${M.BAG.soda} g`], ['vinegar', `${M.BAG.vinegar} g`], ['bag', `${M.BAG.bag} g`], ["sebelum dan sesudah", `${M.BAG_G} g`]])}
      <p>Tidak semua campuran menghasilkan sesuatu yang baru. Pasir dan serbuk besi membentuk <b>campuran</b>. Masing-masing tetap memiliki sifatnya sendiri, sehingga magnet dapat menarik besinya keluar lagi.</p>`,
    cam: { target: [ST.react, 1.3, 0], az: 12, el: 14, dist: 20 }, lit: 'gas5', look: {}, scene: 'react',
    fig: "Soda kue dan cuka di dalam kantong tertutup",
  },
];

const obj = o => ({ text: `${o[1][0].toUpperCase() + o[1].slice(1)}.`, facts: () => M.PROPS.map((p, i) => [p, yn(o[2 + i])]) });
export const PLATES = {
  stand1: { text: "Sebuah pompa mendorong udara ke dalam balon.", facts: () => [] },
  balloon1: { text: "Balon membesar karena udara di dalamnya menempati ruang.", facts: s => [['filled', `${Math.round(M.fillB(s.c) * 100)}%`]] },
  air1: { text: "Partikel udara: terlalu kecil untuk dilihat, tetapi mereka mendorong balon dan punya berat.", facts: () => [["1 liter udara", `sekitar ${M.AIR_G_PER_L} g`], [`${M.BALLOON_L} liters`, `sekitar ${M.BALLOON_AIR_G} g`]] },
  scale2: { text: "Timbangan menunjukkan angka yang sama sebelum dan sesudah gula melarut.", facts: () => [["air + gula", `${M.WATER_G} g + ${M.SUGAR_G} g`], ["air gula", `${M.SOLUTION_G} g`]] },
  glass2: { text: "Segelas air. Partikelnya (biru) selalu bergerak.", facts: () => [['water', `${M.WATER_G} g`]] },
  sugar2: { text: "Partikel gula (merah) menyebar di antara partikel air. Partikel itu terlalu kecil untuk dilihat, tetapi masih ada.", facts: s => [['sugar', `${M.SUGAR_G} g`], ['looks', M.spread(s.c) > 0.5 ? 'dissolved' : "sebongkah"]] },
  scale3: { text: "Timbangan menunjukkan angka yang sama selama es mencair.", facts: () => [['weight', `${M.ICE_G} g`]] },
  ice3: { text: "Es: air padat. Jika dihangatkan, es mencair menjadi cairan.", facts: s => [['melted', `${Math.round(M.melt(s.c) * 100)}%`]] },
  melt3: { text: "Air lelehan: partikel yang sama, kini berwujud cair.", facts: () => [['weight', `${M.ICE_G} g`]] },
  table4: { text: "Enam benda yang terbuat dari enam bahan.", facts: () => [] },
  magnet4: { text: "Sebuah magnet. Magnet menarik besi dan baja, jadi dari keenam benda ini hanya paku yang terangkat.", facts: () => [['pulled', M.MAGNETIC.join(', ')]] },
  nail4: obj(M.OBJECTS[0]), coin4: obj(M.OBJECTS[1]), foil4: obj(M.OBJECTS[2]), marble4: obj(M.OBJECTS[3]), spoon4: obj(M.OBJECTS[4]), salt4: obj(M.OBJECTS[5]),
  scale5: { text: "Timbangan menunjukkan angka yang sama sebelum dan sesudah berbuih.", facts: () => [['weight', `${M.BAG_G} g`]] },
  bag5: { text: "Sebuah kantong tertutup: tidak ada yang bisa masuk atau keluar.", facts: s => [['bag', M.fizz(s.c) > 0.3 ? "menggembung" : 'flat']] },
  vinegar5: { text: "Cuka, sebuah cairan.", facts: () => [['weight', `${M.BAG.vinegar} g`]] },
  soda5: { text: "Soda kue, serbuk putih. Soda kue berubah menjadi zat baru saat berbuih.", facts: () => [['weight', `${M.BAG.soda} g`]] },
  gas5: { text: "Gas karbon dioksida: zat baru yang dihasilkan oleh pencampuran.", facts: () => [["berat total", `${M.BAG_G} g, tidak berubah`]] },
};

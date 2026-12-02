// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const yn = b => b ? 'yes' : 'no';

export const PAGES = [
  {
    kicker: "Bab 8", title: "Jirim dan perubahannya", sub: "zarah, sifat dan bahan baharu",
    body: `
      <p class="lede"><b>Jirim</b> ialah apa-apa yang mempunyai berat dan memenuhi ruang. Air, gula, udara dan anda semuanya jirim.</p>
      <p>Semua jirim terdiri daripada <b>zarah</b> yang terlalu kecil untuk dilihat. Dalam rajah, gula dikacau ke dalam air. Gula kelihatan hilang, tetapi penimbang menunjukkan ia masih ada: ${M.WATER_G} g air dan ${M.SUGAR_G} g gula beratnya ${M.SOLUTION_G} g bersama.</p>`,
    cam: { target: [ST.dissolve, 1.4, 0], az: -12, el: 14, dist: 22 }, lit: 'sugar2', look: {}, scene: 'dissolve',
    fig: "Gula dalam air, di atas penimbang",
  },
  {
    kicker: "8.1 · Gred 5", title: "Zarah yang terlalu kecil untuk dilihat", sub: "udara juga jirim",
    body: `
      <p class="lede">Anda tidak dapat melihat udara, tetapi ia terdiri daripada zarah. Pam udara ke dalam belon, dan zarah menolak kulit belon dari dalam. Belon itu membesar.</p>
      <p>Udara juga mempunyai berat. Kira-kira ${M.AIR_G_PER_L} g udara memenuhi setiap liter. Jadi belon ${M.BALLOON_L} liter (saiz rekaan) mengandungi kira-kira ${M.BALLOON_AIR_G} g udara.</p>
      <p>Setiap bola merah dalam rajah mewakili banyak sekali zarah sebenar. Zarah sebenar terlalu kecil untuk dilihat, walaupun dengan kanta pembesar.</p>`,
    cam: { target: [ST.air, 2.6, 0], az: -10, el: 10, dist: 26 }, lit: 'air1', look: {}, scene: 'air',
    fig: "Sebiji belon diisi udara",
  },
  {
    kicker: "8.2 · Gred 5", title: "Melarut", sub: "gula masih ada",
    body: `
      <p class="lede">Apabila gula <b>melarut</b>, ia berpecah menjadi zarah yang terlalu kecil untuk dilihat. Zarah itu tersebar di antara zarah air.</p>
      <p>Anda tidak dapat melihat gula lagi, tetapi anda boleh merasanya. Dan penimbang menunjukkan ia masih ada (jumlah rekaan):</p>
      ${rows(['', 'weight'], [['water', `${M.WATER_G} g`], ['sugar', `${M.SUGAR_G} g`], ["air gula", `${M.SOLUTION_G} g`]])}
      <p>Biarkan air itu kering, dan gula tertinggal di dalam gelas.</p>`,
    cam: { target: [ST.dissolve, 1.4, 0], az: 8, el: 12, dist: 20 }, lit: 'scale2', look: {}, scene: 'dissolve',
    fig: "Gula tersebar dalam air",
  },
  {
    kicker: "8.3 · Gred 5", title: "Berubah bentuk, berat kekal", sub: "pencairan, pembekuan dan pendidihan",
    body: `
      <p class="lede">Jirim boleh berubah bentuk: ais <b>mencair</b> menjadi air, air <b>membeku</b> menjadi ais, dan air mendidih menjadi gas.</p>
      <p>Apabila jirim berubah bentuk, beratnya kekal sama. Seketul ais seberat ${M.ICE_G} g (rekaan) mencair menjadi ${M.ICE_G} g air. Tiada zarah ditambah atau dikeluarkan. Zarah hanya bergerak dengan cara yang berbeza.</p>
      <p>Ini benar bagi setiap perubahan: jumlah berat jirim <b>terabadi</b> (kekal sama).</p>`,
    cam: { target: [ST.melt, 1, 0], az: -10, el: 16, dist: 18 }, lit: 'ice3', look: {}, scene: 'melt',
    fig: "Seketul ais mencair di atas penimbang",
  },
  {
    kicker: "8.4 · Gred 5", title: "Sifat bahan", sub: "cara membezakan satu bahan daripada bahan lain",
    body: `
      <p class="lede"><b>Sifat</b> ialah sesuatu yang boleh anda perhatikan atau uji tentang sesuatu bahan. Sifat membantu anda mengenal pasti bahan itu.</p>
      ${rows(['material', ...M.PROPS], M.OBJECTS.map(o => [o[1], ...o.slice(2).map(yn)]))}
      <p>Dalam rajah, sebuah magnet melintasi setiap objek. Ia hanya menarik naik paku keluli. Kuprum dan aluminium juga logam, tetapi magnet tidak menarik kedua-duanya.</p>
      <p>Sifat lain: warna, kekerasan dan sama ada sesuatu bahan itu pepejal, cecair atau gas.</p>`,
    cam: { target: [ST.props, 1, 0], az: -6, el: 16, dist: 34 }, lit: 'magnet4', look: {}, scene: 'props',
    fig: "Sebuah magnet di atas enam bahan",
  },
  {
    kicker: "8.5 · Gred 5", title: "Mencampur untuk menghasilkan sesuatu yang baharu", sub: "bahan baharu, dan berat yang sama",
    body: `
      <p class="lede">Kadang-kadang mencampurkan dua bahan menghasilkan <b>bahan baharu</b> dengan sifat baharu.</p>
      <p>Soda penaik (serbuk) dan cuka (cecair) yang dicampurkan akan berbuih. Ia menghasilkan gas, karbon dioksida, yang tidak ada sebelum ini. Dalam beg tertutup, gas itu mengembungkan beg.</p>
      <p>Tiada apa-apa yang masuk atau keluar daripada beg, jadi beratnya kekal sama (jumlah rekaan):</p>
      ${rows(['', 'weight'], [["soda penaik", `${M.BAG.soda} g`], ['vinegar', `${M.BAG.vinegar} g`], ['bag', `${M.BAG.bag} g`], ["sebelum dan selepas", `${M.BAG_G} g`]])}
      <p>Tidak semua campuran menghasilkan sesuatu yang baharu. Pasir dan serbuk besi membentuk <b>campuran</b>. Setiap satu mengekalkan sifatnya sendiri, jadi magnet boleh menarik keluar semula besi itu.</p>`,
    cam: { target: [ST.react, 1.3, 0], az: 12, el: 14, dist: 20 }, lit: 'gas5', look: {}, scene: 'react',
    fig: "Soda penaik dan cuka dalam beg tertutup",
  },
];

const obj = o => ({ text: `${o[1][0].toUpperCase() + o[1].slice(1)}.`, facts: () => M.PROPS.map((p, i) => [p, yn(o[2 + i])]) });
export const PLATES = {
  stand1: { text: "Sebuah pam menolak udara ke dalam belon.", facts: () => [] },
  balloon1: { text: "Belon itu membesar kerana udara di dalamnya memenuhi ruang.", facts: s => [['filled', `${Math.round(M.fillB(s.c) * 100)}%`]] },
  air1: { text: "Zarah udara: terlalu kecil untuk dilihat, tetapi ia menolak belon dan mempunyai berat.", facts: () => [["1 liter udara", `kira-kira ${M.AIR_G_PER_L} g`], [`${M.BALLOON_L} liters`, `kira-kira ${M.BALLOON_AIR_G} g`]] },
  scale2: { text: "Penimbang menunjukkan bacaan yang sama sebelum dan selepas gula melarut.", facts: () => [["air + gula", `${M.WATER_G} g + ${M.SUGAR_G} g`], ["air gula", `${M.SOLUTION_G} g`]] },
  glass2: { text: "Segelas air. Zarahnya (biru) sentiasa bergerak.", facts: () => [['water', `${M.WATER_G} g`]] },
  sugar2: { text: "Zarah gula (merah) tersebar di antara zarah air. Ia terlalu kecil untuk dilihat, tetapi masih ada.", facts: s => [['sugar', `${M.SUGAR_G} g`], ['looks', M.spread(s.c) > 0.5 ? 'dissolved' : "seketul"]] },
  scale3: { text: "Penimbang menunjukkan bacaan yang sama semasa ais mencair.", facts: () => [['weight', `${M.ICE_G} g`]] },
  ice3: { text: "Ais: air pepejal. Apabila dipanaskan, ia mencair menjadi cecair.", facts: s => [['melted', `${Math.round(M.melt(s.c) * 100)}%`]] },
  melt3: { text: "Air yang telah mencair: zarah yang sama, kini cecair.", facts: () => [['weight', `${M.ICE_G} g`]] },
  table4: { text: "Enam objek yang dibuat daripada enam bahan.", facts: () => [] },
  magnet4: { text: "Sebuah magnet. Ia menarik besi dan keluli, jadi daripada enam ini ia hanya memilih paku.", facts: () => [['pulled', M.MAGNETIC.join(', ')]] },
  nail4: obj(M.OBJECTS[0]), coin4: obj(M.OBJECTS[1]), foil4: obj(M.OBJECTS[2]), marble4: obj(M.OBJECTS[3]), spoon4: obj(M.OBJECTS[4]), salt4: obj(M.OBJECTS[5]),
  scale5: { text: "Penimbang menunjukkan bacaan yang sama sebelum dan selepas berbuih.", facts: () => [['weight', `${M.BAG_G} g`]] },
  bag5: { text: "Beg tertutup: tiada apa-apa yang boleh masuk atau keluar.", facts: s => [['bag', M.fizz(s.c) > 0.3 ? "kembung" : 'flat']] },
  vinegar5: { text: "Cuka, sejenis cecair.", facts: () => [['weight', `${M.BAG.vinegar} g`]] },
  soda5: { text: "Soda penaik, serbuk putih. Ia bertukar menjadi bahan baharu semasa berbuih.", facts: () => [['weight', `${M.BAG.soda} g`]] },
  gas5: { text: "Gas karbon dioksida: bahan baharu yang terhasil daripada percampuran.", facts: () => [["jumlah berat", `${M.BAG_G} g, tidak berubah`]] },
};

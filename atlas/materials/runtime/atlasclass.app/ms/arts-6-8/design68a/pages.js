// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const dl = xs => `<ul class="rules">${xs.map(([k, v]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}:</b> ${v}.</li>`).join('')}</ul>`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Unsur dan prinsip reka bentuk", sub: "bahagian sesebuah karya seni, dan bagaimana ia disusun",
    body: `
      <p class="lede">Setiap karya seni, daripada lukisan gua hingga poster permainan video, dibina daripada beberapa bahagian yang sama. Artis memanggilnya <b>unsur seni</b>.</p>
      ${dl(M.ELEMENTS)}
      <p><b>Prinsip reka bentuk</b> ialah cara artis menyusun unsur itu: apa yang hendak ditonjolkan, apa yang hendak diulang, di mana hendak meletakkan berat. Bab ini mengambil lima daripadanya satu demi satu: penekanan, kesatuan dan kepelbagaian, kontras, imbangan, dan perkadaran.</p>
      <p>Mengetahui perkataan itu melakukan dua tugas. Apabila anda mencipta seni, anda boleh merancang dengan sengaja. Apabila anda melihat seni, anda boleh menerangkan apa yang anda lihat dan mengapa ia berkesan.</p>`,
    cam: cam('open', 44, { dy: 1.6, el: 10 }), lit: 'e_color', look: {}, scene: 'open',
    fig: "Tujuh unsur",
  },
  {
    kicker: '1.1', title: "Penekanan", sub: "titik fokus: apa yang mata lihat dahulu",
    body: `
      <p class="lede"><b>Penekanan</b> menjadikan satu bahagian karya seni menonjol. Bahagian itu ialah <b>titik fokus</b>.</p>
      <p>Mata pergi dahulu kepada apa-apa yang <b>berbeza</b>. Dalam rajah ini, ${M.CELLS - 1} cakera adalah serupa, dan satu tidak. Ia dijadikan berbeza dengan tiga cara bergilir-gilir:</p>
      ${dl(M.WAYS.map(([k, v]) => [`by ${k}`, v]))}
      <p>Pelukis melakukan perkara yang sama dengan cahaya, warna dan kedudukan. Titik fokus sering diletakkan sedikit tidak di tengah, kira-kira satu pertiga ke dalam, yang terasa kurang kaku berbanding tepat di tengah.</p>
      <p>Satu titik fokus jelas. Lima benda yang semuanya menjerit meminta perhatian bermakna tiada satu pun yang menang.</p>`,
    cam: cam('emph', 46, { dy: 3.2 }), lit: 'focal', look: {}, scene: 'emph',
    fig: "Satu cakera dijadikan titik fokus",
  },
  {
    kicker: '1.2', title: "Kesatuan dan kepelbagaian", sub: "serasi bersama, dan kekal menarik",
    body: `
      <p class="lede"><b>Kesatuan</b> ialah perasaan bahawa semua bahagian karya seni serasi bersama. <b>Kepelbagaian</b> ialah penggunaan perbezaan untuk menjadikannya menarik.</p>
      <p>Rajah ini mengulang satu motif, segi empat sama, ${M.MOTIFS} kali. Semuanya serupa, ia bersatu tetapi membosankan. Kemudian segi empat sama itu berubah saiz, berpusing, dan satu berubah warna. Ia masih kelihatan sebagai satu keluarga, kerana ia berkongsi satu bentuk.</p>
      <p>Cara membina kesatuan: ulang bentuk, warna atau garisan; kekalkan palet yang terhad; sejajarkan benda. Cara menambah kepelbagaian: ubah saiz, arah, warna atau tekstur.</p>
      <p>Terlalu banyak kesatuan membosankan; terlalu banyak kepelbagaian menjadi kucar-kacir. Kebanyakan karya seni yang kukuh berada di antara.</p>`,
    cam: cam('unity', 50, { dy: 2.6 }), lit: 'variant', look: {}, scene: 'unity',
    fig: "Satu motif, serupa kemudian dipelbagaikan",
  },
  {
    kicker: '1.3', title: "Perbezaan", sub: "perbezaan yang kuat, bersebelahan",
    body: `
      <p class="lede"><b>Kontras</b> ialah perbezaan yang kuat antara dua benda yang diletakkan bersebelahan: cerah dan gelap, besar dan kecil, kasar dan licin, panas dan sejuk.</p>
      <p>Kontras nilai ialah jenis yang paling kuat. <b>Skala nilai</b> berjalan dari putih ke hitam dalam langkah; yang ini ada ${M.STEPS}. Segi empat sama hitam dalam rajah kekal hitam manakala latar di belakangnya berubah langkah demi langkah dari putih ke hitam.</p>
      <p>Pada latar putih, segi empat sama itu jauh ${M.contrastOf(0, M.FIG_STEP)} langkah dan menonjol. Pada latar hitam, ia jauh ${M.contrastOf(M.FIG_STEP, M.FIG_STEP)} langkah dan hilang.</p>
      <p>Itulah sebabnya artis menyemak nilai dahulu: kecilkan mata ke arah gambar, dan bahagian yang paling kontras ialah tempat mata hinggap.</p>`,
    cam: cam('contrast', 44, { dy: 3.2 }), lit: 'figure', look: {}, scene: 'contrast',
    fig: "Segi empat sama hitam pada latar yang berubah",
  },
  {
    kicker: '1.4', title: "Neraca", sub: "simetri dan tidak simetri",
    body: `
      <p class="lede"><b>Imbangan</b> ialah bagaimana berat visual diagihkan merentasi karya seni, supaya tiada sisi yang terasa seperti akan terbalik.</p>
      <p>Imbangan <b>simetri</b> mencerminkan satu sisi ke sisi lain, seperti rama-rama: dua bentuk yang sama berat, pada jarak yang sama dari tengah. Ia terasa tenang dan formal.</p>
      <p>Imbangan <b>tidak simetri</b> menggunakan benda berbeza yang masih terasa seimbang, seperti jongkang-jongket. Bentuk yang kecil dan gelap mempunyai berat visual lebih besar daripada saiznya, jadi ia boleh mengimbangi bentuk yang besar dan cerah jika ia terletak lebih jauh ke luar. Dalam rajah, ${M.ASYM.big.w} × ${M.ASYM.big.d} pada satu sisi dan ${M.ASYM.small.w} × ${M.ASYM.small.d} pada sisi yang lain kedua-duanya memberikan ${M.torque(M.ASYM.big)}.</p>
      <p>Nilai gelap, warna terang, perincian dan pengasingan semuanya menambah berat visual. Imbangan tidak simetri biasanya terasa lebih bersemangat.</p>`,
    cam: cam('balance', 46, { dy: 3 }), lit: 'right', look: {}, scene: 'balance',
    fig: "Jongkang-jongket berat visual",
  },
  {
    kicker: '1.5', title: "Perkadaran dan skala", sub: "bahagian berbanding bahagian, dan saiz berbanding dunia",
    body: `
      <p class="lede"><b>Perkadaran</b> ialah saiz satu bahagian berbanding bahagian lain, atau berbanding keseluruhan. <b>Skala</b> ialah saiz sesuatu berbanding apa yang kita jangka, atau berbanding tubuh manusia.</p>
      <p>Artis mengukur tubuh dengan kepalanya sendiri. Figura dewasa kira-kira <b>${M.HEADS} kepala</b> tinggi (orang sebenar berbeza dari kira-kira 7 hingga 8). Mata terletak kira-kira <b>separuh jalan</b> ke bawah kepala, lebih rendah daripada yang dilukis oleh kebanyakan pemula.</p>
      <p>Melanggar perkadaran dengan sengaja juga ialah satu alat. Kartun memberikan watak kepala yang besar supaya kelihatan muda atau lucu. Patung gergasi sebuah benda harian, seperti sudu sebesar jambatan, mengejutkan kita kerana skalanya.</p>`,
    cam: cam('prop', 34, { dy: 3.8 }), lit: 'heads', look: {}, scene: 'prop',
    fig: "Figura setinggi 7½ kepala",
  },
];

export const PLATES = {
  ...Object.fromEntries(M.ELEMENTS.map(([k, v]) => [`e_${k}`, { text: `${k[0].toUpperCase() + k.slice(1)}: ${v}.`, facts: () => [['kind', "unsur seni"]] }])),
  grid: { text: `${M.CELLS - 1} cakera, semuanya serupa. Keserupaan itulah yang membolehkan satu cakera yang berbeza menonjol.`, facts: () => [['discs', `${M.CELLS - 1}`], ['size', "sama"], ['value', 'dark']] },
  focal: { text: "Titik fokus: cakera yang berbeza.", facts: s => [["dijadikan berbeza melalui", M.WAYS[M.emphAt(s).k][0]], ['place', "tidak di tengah"]] },
  motif: { text: `Satu segi empat sama diulang ${M.MOTIFS} kali. Pengulangan ialah cara paling mudah untuk membina kesatuan.`, facts: () => [['shape', 'square'], ['repeats', `${M.MOTIFS}`]] },
  variant: { text: "Satu jubin berubah warna sambil mengekalkan bentuknya: kepelbagaian dalam keluarga yang bersatu.", facts: () => [['changes', 'color'], ['keeps', 'shape']] },
  scale7: { text: `Skala nilai ${M.STEPS} langkah, putih ke hitam.`, facts: () => [['steps', `${M.STEPS}`], ['ends', "putih dan hitam"]] },
  ground: { text: "Latar (latar belakang) berubah langkah dari putih ke hitam dan kembali.", facts: s => [["langkah latar", `${M.groundAt(s)} of ${M.STEPS - 1}`]] },
  figure: { text: "Segi empat sama hitam. Betapa ia menonjol bergantung pada latar di belakangnya.", facts: s => [["langkahnya", `${M.FIG_STEP}`], ["langkah berbeza", `${M.contrastOf(M.groundAt(s), M.FIG_STEP)}`]] },
  beam: { text: "Tengah gambar, dilukis sebagai pangsi jongkang-jongket.", facts: () => [["mendatar apabila", "berat × jarak sepadan"]] },
  left: { text: "Sisi kiri: dalam susun atur tidak simetri, bentuk besar dan cerah berhampiran tengah.", facts: () => [["berat × jarak", `${M.ASYM.big.w} × ${M.ASYM.big.d} = ${M.torque(M.ASYM.big)}`]] },
  right: { text: "Sisi kanan: bentuk kecil dan gelap jauh dari tengah.", facts: () => [["berat × jarak", `${M.ASYM.small.w} × ${M.ASYM.small.d} = ${M.torque(M.ASYM.small)}`]] },
  figure7: { text: `Figura dewasa yang berdiri, kira-kira ${M.HEADS} kepala tinggi.`, facts: () => [['height', `${M.HEADS} heads`], ['eyes', "separuh jalan ke bawah kepala"]] },
  heads: { text: "Kepala digunakan sebagai pembaris: susun kepala di sebelah figura untuk menyemak perkadarannya.", facts: s => [['counted', `${M.headsAt(s)} heads`]] },
};

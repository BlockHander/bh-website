// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const pct = M.pct;
const [HF, HA, HK] = M.HYD;

export const PAGES = [
  {
    kicker: "Bab 9", title: "Aldehida dan keton", sub: "nukleofil bertemu C=O",
    body: `
      <p class="lede">Gugus karbonil, C=O, adalah gugus fungsi terpenting dalam kimia organik. Karbonnya miskin elektron dan terbuka terhadap serangan dari atas atau bawah gugus yang datar itu.</p>
      <p>Gambar memperlihatkan langkah dasarnya: nukleofil, di sini hidrida, beradisi ke karbon aseton; elektron π C=O berpindah ke oksigen; asam kemudian menempatkan H pada O itu.</p>
      <p>Bab ini membahas gugus karbonil itu sendiri, adisi nukleofilik hidrida, organologam, dan sianida, adisi air dan alkohol yang reversibel, imina dari amina, dan reaksi Wittig yang mengubah C=O menjadi C=C.</p>`,
    cam: { target: [ST.attack, 0.4, 0], az: 0, el: 8, dist: 26 }, lit: 'nu', look: {}, scene: 'attack',
    fig: "Hidrida beradisi ke aseton",
  },
  {
    kicker: '9.1', title: "Gugus karbonil", sub: "polar, datar, dan terbuka terhadap serangan",
    body: `
      <p class="lede">Aldehida memiliki C=O di ujung rantai (RCHO); keton memilikinya di antara dua karbon (R<sub>2</sub>C=O).</p>
      <p>Karbon karbonil adalah sp², dengan tiga ikatan σ-nya pada satu bidang sekitar 120° dan ikatan π di atas dan di bawah. Oksigen menarik elektron ikatan ke arahnya: δ− pada O, δ+ pada C. Bentuk resonansi dengan C<sup>+</sup>–O<sup>−</sup> menyatakan hal yang sama.</p>
      <p>Jadi karbon itu adalah <b>elektrofil</b>, dan nukleofil beradisi ke sana. Oksigen, dengan dua pasangan elektron bebas, bersifat basa lemah: asam memprotonasinya, yang membuat karbon semakin elektrofilik.</p>
      <p><b>Aldehida bereaksi lebih cepat daripada keton</b>, karena dua alasan. Secara sterik, H lebih kecil daripada gugus alkil, sehingga karbon lebih mudah dijangkau. Secara elektronik, gugus alkil menyumbangkan rapatan elektron dan meredam δ+; aldehida memiliki satu, keton dua.</p>`,
    cam: { target: [ST.polar, 0.4, 0], az: 0, el: 8, dist: 20 }, lit: 'acetoneq', look: {}, scene: 'polar',
    fig: "C=O yang polar",
  },
  {
    kicker: '9.2', title: "Adisi nukleofilik", sub: "hidrida, pereaksi Grignard, sianida",
    body: `
      <p class="lede">Nukleofil mendekati karbon karbonil dari atas atau bawah bidang, dengan sudut sekitar ${M.ANGLE}° terhadap ikatan C=O, menuju orbital π* yang kosong. Saat berikatan, elektron π berpindah ke O. Karbon menjadi sp³: <b>alkoksida tetrahedral</b>. Asam kemudian memprotonasi O.</p>
      <ul>
        <li><b>Hidrida</b> (NaBH<sub>4</sub> atau LiAlH<sub>4</sub>) mereduksi aldehida menjadi alkohol primer dan keton menjadi alkohol sekunder.</li>
        <li><b>Pereaksi Grignard</b>, RMgBr, menambahkan rantai karbon: formaldehida menghasilkan alkohol primer, aldehida lain sekunder, keton tersier. Mereka basa kuat, sehingga air dan alkohol harus dijauhkan.</li>
        <li><b>Sianida</b> (HCN dengan sedikit basa) menghasilkan <b>sianohidrin</b>, OH dan CN pada satu karbon.</li>
      </ul>
      <p>Nukleofil yang sangat basa (H<sup>−</sup>, R<sup>−</sup>) beradisi secara tak terbalikkan. Yang lebih lemah (air, alkohol, CN<sup>−</sup>) beradisi secara reversibel, dan seberapa jauh kesetimbangan bergeser bergantung pada karbonilnya.</p>
      <p>Kedua sisi C=O yang datar sama-sama terbuka, di atas dan di bawah, sehingga stereosenter baru terbentuk sebagai campuran rasemat kecuali ada sesuatu yang kiral yang mengarahkannya.</p>`,
    cam: { target: [ST.attack, 0.4, 0], az: 0, el: 8, dist: 26 }, lit: 'hydride', look: {}, scene: 'attack',
    fig: "Adisi, lalu protonasi",
  },
  {
    kicker: '9.3', title: "Hidrat dan asetal", sub: "air dan alkohol beradisi secara reversibel",
    body: `
      <p class="lede">Air beradisi ke C=O menghasilkan <b>hidrat</b> (gem-diol, dua OH pada satu karbon), dikatalisis oleh asam atau basa. Tetapan kesetimbangan menunjukkan seberapa jauh reaksi berjalan:</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{hydrate}]}{[\text{carbonyl}]}`)}</div>
      <p>Formaldehida, K sekitar ${HF.K.toLocaleString('en-US')}: ${pct(HF.K)}% hidrat. Asetaldehida, K sekitar ${HA.K.toFixed(0)}: kira-kira setengahnya. Aseton, K sekitar ${HK.K}: ${pct(HK.K)}%. Urutannya adalah urutan kereaktifan, aldehida di atas keton.</p>
      <p><b>Alkohol</b> beradisi dengan cara yang sama. Satu alkohol menghasilkan hemiasetal, yang biasanya tidak stabil. Dengan asam dan alkohol kedua (atau diol), OH diprotonasi, pergi sebagai air, dan OR kedua beradisi: sebuah <b>asetal</b>, dua gugus OR pada satu karbon.</p>
      <p>Setiap langkah reversibel. Mengeluarkan air mendorong pembentukan asetal; menambahkan air dan asam membalikkannya. Asetal stabil terhadap basa, hidrida, dan pereaksi Grignard, sehingga keton yang diubah menjadi asetal <b>terlindungi</b> selagi bagian molekul lainnya bereaksi, lalu dibuka kembali dengan asam berair.</p>`,
    cam: { target: [ST.hydrate, 0.2, 0], az: 0, el: 6, dist: 32 }, lit: 'thisk', look: {}, scene: 'hydrate',
    fig: "Seberapa banyak air beradisi",
  },
  {
    kicker: '9.4', title: "Imina dan enamina", sub: "amina beradisi, lalu air pergi",
    body: `
      <p class="lede">Amina primer, RNH<sub>2</sub>, beradisi ke C=O, dan produk adisinya (karbinolamina) melepas air: sebuah <b>imina</b>, C=NR. Imina pada gambar berasal dari aseton dan metilamina.</p>
      <p>Lajunya bergantung pada pH, dan puncaknya mendekati pH ${M.BEST_PH}. Asam diperlukan untuk memprotonasi OH agar bisa pergi sebagai air. Tetapi terlalu banyak asam mengubah amina menjadi ion amonium, yang bukan nukleofil. Laju terbaik adalah kompromi itu (kurvanya skematik).</p>
      <p>Amina sekunder, R<sub>2</sub>NH, tidak memiliki H kedua pada N untuk dilepas, sehingga langkah terakhir mengambil H dari karbon tetangga: sebuah <b>enamina</b>, C=C–NR<sub>2</sub>.</p>
      <p>Imina adalah cara banyak enzim menggenggam senyawa karbonil: C=N ke rantai samping lisin menahan substrat di tempatnya.</p>`,
    cam: { target: [ST.imine, -1.2, 0], az: 0, el: 6, dist: 30 }, lit: 'rate', look: {}, scene: 'imine',
    fig: "Pembentukan imina dan pH",
  },
  {
    kicker: '9.5', title: "Reaksi Wittig", sub: "C=O menjadi C=C",
    body: `
      <p class="lede"><b>Ilida fosfor</b>, seperti Ph<sub>3</sub>P=CH<sub>2</sub>, memiliki karbon nukleofilik di samping fosfor yang positif. Ia beradisi ke aldehida atau keton, dan O berakhir berikatan dengan P.</p>
      <p>Cincin beranggota empat yang terbentuk (oksafosfetana) terpecah menjadi alkena dan trifenilfosfin oksida, Ph<sub>3</sub>P=O, yang ikatan P=O-nya sangat kuat mendorong reaksi.</p>
      <p>C=C terbentuk tepat di tempat C=O berada. Aseton dan Ph<sub>3</sub>P=CH<sub>2</sub> menghasilkan 2-metilpropena. Sikloheksanon hanya menghasilkan metilenasikloheksana, sedangkan menambahkan pereaksi Grignard lalu mengeliminasi air akan menghasilkan campuran alkena.</p>
      <p>Ilida berasal dari trifenilfosfin dan alkil halida (SN2), lalu basa kuat untuk melepas H di samping P.</p>`,
    cam: { target: [ST.wittig, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'swap', look: {}, scene: 'wittig',
    fig: "Reaksi Wittig",
  },
];

const pol = s => M.POLAR[M.plAt(M.tOf(s, 'polar')).i];
export const PLATES = {
  ...Object.fromEntries(M.POLAR.flatMap(p => [
    [p.key, { text: `${p.name[0].toUpperCase() + p.name.slice(1)}: ${p.kind}.`, facts: () => [["sudut C=O", "sekitar 120°, datar"]] }],
    [`${p.key}q`, { text: "Kepolaran ikatan: δ− pada oksigen (merah), δ+ pada karbon (biru).", facts: s => [['carbonyl', pol(s).name]] }],
    [`${p.key}p`, { text: "Orbital p ikatan π, di atas dan di bawah bidang: tempat nukleofil menyerang.", facts: () => [] }],
  ])),
  hydride: { text: "Aseton dan hidrida. H⁻ (merah) beradisi ke C karbonil (biru); O mengambil pasangan π.", facts: s => [['now', M.ADD.states[Math.round(M.addAt(M.tOf(s, 'attack')).u)]], ['approach', `sekitar ${M.ANGLE}°`]] },
  nu: { text: "Dua panah: pasangan elektron nukleofil ke C, pasangan π ke O.", facts: () => [] },
  logk: { text: "Tetapan hidrasi tiga karbonil, pada skala logaritmik.", facts: () => M.HYD.map(h => [h.name, `${pct(h.K)}% hidrat`]) },
  thisk: { text: "Tetapan hidrasi karbonil yang menyala di atas.", facts: s => { const h = M.HYD[M.hyAt(M.tOf(s, 'hydrate')).i]; return [['carbonyl', h.name], ['K', `${h.K}`]]; } },
  ...Object.fromEntries(M.HYD.map((h, k) => [`h${k}`, { text: `${h.name[0].toUpperCase() + h.name.slice(1)}.`, facts: () => [["hidrat pada kesetimbangan", `${pct(h.K)}%`]] }])),
  imine: { text: "N-Metil-2-propanimina: O pada aseton diganti N–CH₃ (N berwarna merah).", facts: () => [['bond', 'C=N']] },
  rate: { text: "Seberapa cepat imina terbentuk terhadap pH: skematik, puncak mendekati 4.5.", facts: () => [["pH terbaik", `${M.BEST_PH}`]] },
  ketone: { text: "Aseton. O-nya (merah) pergi bersama fosfor.", facts: () => [] },
  alkene: { text: "2-Metilpropena: CH₂ dari ilida (biru) di tempat O aseton berada.", facts: () => [] },
  swap: { text: "Reaksi Wittig: Ph₃P=CH₂ menukar CH₂-nya dengan O.", facts: () => [['by-product', 'Ph₃P=O']] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const pct = M.pct;
const [HF, HA, HK] = M.HYD;

export const PAGES = [
  {
    kicker: "Bab 9", title: "Aldehid dan keton", sub: "nukleofil bertemu C=O",
    body: `
      <p class="lede">Kumpulan karbonil, C=O, ialah kumpulan berfungsi yang paling penting dalam kimia organik. Karbonnya miskin elektron dan terbuka kepada serangan dari atas atau bawah kumpulan yang rata itu.</p>
      <p>Rajah menunjukkan gerakan asas: nukleofil, di sini hidrida, menambah kepada karbon aseton; elektron π C=O berpindah ke oksigen; asid kemudian meletakkan H pada O itu.</p>
      <p>Bab ini merangkumi kumpulan karbonil itu sendiri, penambahan nukleofilik hidrida, organologam dan sianida, penambahan air dan alkohol yang berbalik, imina daripada amina, dan tindak balas Wittig yang menukarkan C=O kepada C=C.</p>`,
    cam: { target: [ST.attack, 0.4, 0], az: 0, el: 8, dist: 26 }, lit: 'nu', look: {}, scene: 'attack',
    fig: "Hidrida menambah kepada aseton",
  },
  {
    kicker: '9.1', title: "Kumpulan karbonil", sub: "berkutub, rata dan terbuka kepada serangan",
    body: `
      <p class="lede">Aldehid mempunyai C=O di hujung rantai (RCHO); keton mempunyainya di antara dua karbon (R<sub>2</sub>C=O).</p>
      <p>Karbon karbonil ialah sp², dengan tiga ikatan σnya dalam satu satah pada kira-kira 120° dan satu ikatan π di atas dan di bawah. Oksigen menarik elektron ikatan ke arahnya: δ− pada O, δ+ pada C. Bentuk resonans dengan C<sup>+</sup>–O<sup>−</sup> menyatakan perkara yang sama.</p>
      <p>Jadi karbon itu ialah <b>elektrofil</b>, dan nukleofil menambah kepadanya. Oksigen, dengan dua pasangan elektron tunggal, bersifat bes yang lemah: asid memprotonkannya, yang menjadikan karbon lebih elektrofilik lagi.</p>
      <p><b>Aldehid bertindak balas lebih cepat daripada keton</b>, atas dua sebab. Dari segi sterik, H lebih kecil daripada kumpulan alkil, jadi karbon lebih mudah dicapai. Dari segi elektronik, kumpulan alkil menderma ketumpatan elektron dan menenangkan δ+; aldehid mempunyai satu, keton dua.</p>`,
    cam: { target: [ST.polar, 0.4, 0], az: 0, el: 8, dist: 20 }, lit: 'acetoneq', look: {}, scene: 'polar',
    fig: "C=O yang berkutub",
  },
  {
    kicker: '9.2', title: "Penambahan nukleofilik", sub: "hidrida, reagen Grignard, sianida",
    body: `
      <p class="lede">Nukleofil menghampiri karbon karbonil dari atas atau bawah satah, pada kira-kira ${M.ANGLE}° kepada ikatan C=O, masuk ke dalam orbital π* yang kosong. Apabila ia berikat, elektron π berpindah ke O. Karbon menjadi sp³: <b>alkoksida tetrahedral</b>. Asid kemudian memprotonkan O.</p>
      <ul>
        <li><b>Hidrida</b> (NaBH<sub>4</sub> atau LiAlH<sub>4</sub>) menurunkan aldehid kepada alkohol primer dan keton kepada alkohol sekunder.</li>
        <li><b>Reagen Grignard</b>, RMgBr, menambah rantai karbon: formaldehid menghasilkan alkohol primer, aldehid lain alkohol sekunder, keton alkohol tertier. Ia bes yang kuat, jadi air dan alkohol mesti dijauhkan.</li>
        <li><b>Sianida</b> (HCN dengan sedikit bes) menghasilkan <b>sianohidrin</b>, satu OH dan satu CN pada satu karbon.</li>
      </ul>
      <p>Nukleofil yang sangat bersifat bes (H<sup>−</sup>, R<sup>−</sup>) menambah secara tak berbalik. Yang lebih lemah (air, alkohol, CN<sup>−</sup>) menambah secara berbalik, dan sejauh mana keseimbangan berada bergantung pada karbonil itu.</p>
      <p>Muka C=O yang rata sama terbuka di atas dan di bawah, jadi pusat stereo baharu terbentuk sebagai campuran rasemik melainkan sesuatu yang kiral mengarahkannya.</p>`,
    cam: { target: [ST.attack, 0.4, 0], az: 0, el: 8, dist: 26 }, lit: 'hydride', look: {}, scene: 'attack',
    fig: "Penambahan, kemudian pemprotonan",
  },
  {
    kicker: '9.3', title: "Hidrat dan asetal", sub: "air dan alkohol menambah secara berbalik",
    body: `
      <p class="lede">Air menambah kepada C=O untuk menghasilkan <b>hidrat</b> (gem-diol, dua OH pada satu karbon), dimangkinkan oleh asid atau bes. Pemalar keseimbangan menunjukkan sejauh mana ia berlaku:</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{hydrate}]}{[\text{carbonyl}]}`)}</div>
      <p>Formaldehid, K kira-kira ${HF.K.toLocaleString('en-US')}: ${pct(HF.K)}% hidrat. Asetaldehid, K kira-kira ${HA.K.toFixed(0)}: lebih kurang separuh. Aseton, K kira-kira ${HK.K}: ${pct(HK.K)}%. Tertibnya ialah tertib kereaktifan, aldehid mengatasi keton.</p>
      <p><b>Alkohol</b> menambah dengan cara yang sama. Satu menghasilkan hemiasetal, biasanya tidak stabil. Dengan asid dan alkohol kedua (atau diol), OH diprotonkan, meninggalkan sebagai air, dan OR kedua menambah: <b>asetal</b>, dua kumpulan OR pada satu karbon.</p>
      <p>Setiap langkah boleh berbalik. Membuang air mendorong pembentukan asetal; menambah air dan asid membaliknya. Asetal stabil terhadap bes, hidrida dan reagen Grignard, jadi keton yang ditukar menjadi asetal <b>dilindungi</b> sementara bahagian lain molekul bertindak balas, kemudian didedahkan semula dengan asid akueus.</p>`,
    cam: { target: [ST.hydrate, 0.2, 0], az: 0, el: 6, dist: 32 }, lit: 'thisk', look: {}, scene: 'hydrate',
    fig: "Berapa banyak air menambah",
  },
  {
    kicker: '9.4', title: "Imina dan enamina", sub: "amina menambah, kemudian air meninggalkan",
    body: `
      <p class="lede">Amina primer, RNH<sub>2</sub>, menambah kepada C=O, dan hasil penambahan (karbinolamina) kehilangan air: <b>imina</b>, C=NR. Imina dalam rajah ialah daripada aseton dan metilamina.</p>
      <p>Kadar bergantung pada pH, dan memuncak berhampiran pH ${M.BEST_PH}. Asid diperlukan untuk memprotonkan OH supaya ia dapat meninggalkan sebagai air. Tetapi terlalu banyak asid menukarkan amina kepada ion ammoniumnya, yang bukan nukleofil. Kadar terbaik ialah kompromi itu (lengkung ini skema).</p>
      <p>Amina sekunder, R<sub>2</sub>NH, tidak mempunyai H kedua pada N untuk dilepaskan, jadi langkah terakhir mengambil H daripada karbon bersebelahan: <b>enamina</b>, C=C–NR<sub>2</sub>.</p>
      <p>Imina ialah cara banyak enzim memegang sebatian karbonil: C=N kepada rantai sisi lisina memegang substrat pada tempatnya.</p>`,
    cam: { target: [ST.imine, -1.2, 0], az: 0, el: 6, dist: 30 }, lit: 'rate', look: {}, scene: 'imine',
    fig: "Pembentukan imina dan pH",
  },
  {
    kicker: '9.5', title: "Tindak balas Wittig", sub: "C=O menjadi C=C",
    body: `
      <p class="lede"><b>Ilida fosforus</b>, seperti Ph<sub>3</sub>P=CH<sub>2</sub>, mempunyai karbon nukleofilik bersebelahan fosforus yang positif. Ia menambah kepada aldehid atau keton, dan O berakhir terikat kepada P.</p>
      <p>Gelang empat ahli yang terbentuk (oksafosfetana) berpecah menjadi alkena dan trifenilfosfina oksida, Ph<sub>3</sub>P=O, yang ikatan P=O-nya yang sangat kuat mendorong tindak balas.</p>
      <p>C=C terbentuk betul-betul di tempat C=O tadi. Aseton dan Ph<sub>3</sub>P=CH<sub>2</sub> menghasilkan 2-metilpropena. Sikloheksanon hanya menghasilkan metilenasikloheksana, manakala menambah reagen Grignard dan kemudian menyingkirkan air akan menghasilkan campuran alkena.</p>
      <p>Ilida datang daripada trifenilfosfina dan alkil halida (SN2), kemudian bes yang kuat untuk membuang H bersebelahan P.</p>`,
    cam: { target: [ST.wittig, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'swap', look: {}, scene: 'wittig',
    fig: "Satu tindak balas Wittig",
  },
];

const pol = s => M.POLAR[M.plAt(M.tOf(s, 'polar')).i];
export const PLATES = {
  ...Object.fromEntries(M.POLAR.flatMap(p => [
    [p.key, { text: `${p.name[0].toUpperCase() + p.name.slice(1)}: ${p.kind}.`, facts: () => [["sudut C=O", "kira-kira 120°, rata"]] }],
    [`${p.key}q`, { text: "Kekutuban ikatan: δ− pada oksigen (merah), δ+ pada karbon (biru).", facts: s => [['carbonyl', pol(s).name]] }],
    [`${p.key}p`, { text: "Orbital p bagi ikatan π, di atas dan di bawah satah: tempat nukleofil menyerang.", facts: () => [] }],
  ])),
  hydride: { text: "Aseton dan hidrida. H⁻ (merah) menambah kepada C karbonil (biru); O mengambil pasangan π.", facts: s => [['now', M.ADD.states[Math.round(M.addAt(M.tOf(s, 'attack')).u)]], ['approach', `kira-kira ${M.ANGLE}°`]] },
  nu: { text: "Dua anak panah: pasangan nukleofil masuk ke C, pasangan π ke O.", facts: () => [] },
  logk: { text: "Pemalar penghidratan bagi tiga karbonil, pada skala log.", facts: () => M.HYD.map(h => [h.name, `${pct(h.K)}% hidrat`]) },
  thisk: { text: "Pemalar penghidratan karbonil yang menyala di atas.", facts: s => { const h = M.HYD[M.hyAt(M.tOf(s, 'hydrate')).i]; return [['carbonyl', h.name], ['K', `${h.K}`]]; } },
  ...Object.fromEntries(M.HYD.map((h, k) => [`h${k}`, { text: `${h.name[0].toUpperCase() + h.name.slice(1)}.`, facts: () => [["hidrat pada keseimbangan", `${pct(h.K)}%`]] }])),
  imine: { text: "N-Metilpropan-2-imina: O aseton digantikan oleh N–CH₃ (N berwarna merah).", facts: () => [['bond', 'C=N']] },
  rate: { text: "Seberapa cepat imina terbentuk melawan pH: skema, memuncak berhampiran 4.5.", facts: () => [["pH terbaik", `${M.BEST_PH}`]] },
  ketone: { text: "Aseton. O-nya (merah) meninggalkan bersama fosforus.", facts: () => [] },
  alkene: { text: "2-Metilpropena: CH₂ ilida (biru) di tempat O aseton tadi.", facts: () => [] },
  swap: { text: "Tindak balas Wittig: Ph₃P=CH₂ menukar CH₂-nya dengan O.", facts: () => [['by-product', 'Ph₃P=O']] },
};

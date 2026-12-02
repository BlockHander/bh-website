// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const L = M.LADDER;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Bab 10", title: "Asam karboksilat dan turunannya", sub: "beradisi, lalu pergi",
    body: `
      <p class="lede">Asil klorida, anhidrida asam, ester, dan amida semuanya punya C=O yang mengikat gugus yang bisa pergi. Itu mengubah cara kerja nukleofil: ia beradisi, lalu C=O terbentuk kembali dan mendorong gugus itu keluar.</p>
      <p>Gambar memperlihatkannya: metoksida beradisi ke asetil klorida, zat antara tetrahedral terbentuk, dan klorida pergi. Produknya adalah ester, yaitu metil asetat.</p>
      <p>Bab ini membahas asam karboksilatnya sendiri, urutan kereaktifan, mekanisme adisi–eliminasi, pembuatan ester, serta amida dan nitril di dasar tangga kereaktifan.</p>`,
    cam: { target: [ST.tetra, -0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'arrows', look: {}, scene: 'tetra',
    fig: "Metoksida menggantikan klorida",
  },
  {
    kicker: '10.1', title: "Asam karboksilat", sub: "gugus OH pada C=O",
    body: `
      <p class="lede">Asam karboksilat, RCO<sub>2</sub>H, jauh lebih asam daripada alkohol: pKa asam asetat adalah ${M.ACID.pKa}, sedangkan etanol sekitar ${M.ACID.ethanolPKa}.</p>
      <p>Alasannya ada pada anionnya. Pada karboksilat, RCO<sub>2</sub><sup>−</sup>, muatan negatif dibagi sama rata oleh dua oksigen melalui resonansi; pada alkoksida, muatan itu berada pada satu oksigen.</p>
      <p>Pada pH 7, lebih dari 99% asam asetat terionisasi (${(100 * M.ionized(7)).toFixed(1)}%), itulah sebabnya asam dalam sel dinamai menurut anionnya: asetat, piruvat, laktat.</p>
      <p>Asam karboksilat berpasangan melalui <b>dua ikatan hidrogen</b>, masing-masing dari O–H ke C=O molekul lainnya. Itulah sebabnya asam asetat mendidih pada ${M.ACID.bp} °C, jauh lebih tinggi daripada yang diperkirakan dari massa molarnya saja.</p>`,
    cam: { target: [ST.dimer, -0.4, 0], az: 0, el: 6, dist: 24 }, lit: 'hbonds', look: {}, scene: 'dimer',
    fig: "Dimer asam asetat",
  },
  {
    kicker: '10.2', title: "Turunan asam karboksilat dan urutannya", sub: "makin baik gugus pergi, makin cepat",
    body: `
      <p class="lede">Setiap turunan berbentuk RC(=O)–Y. Makin lemah Y<sup>−</sup> sebagai basa, makin mudah ia pergi, dan makin rendah pKa asam konjugatnya.</p>
      <ul>
        ${L.map(l => `<li><b>${cap(l.cls)}</b> (${l.name}): pergi sebagai ${l.lg}; ${l.acid} memiliki pKa ${l.pKa}.</li>`).join('\n        ')}
      </ul>
      <p>Jadi asil klorida bereaksi paling cepat dan amida paling lambat. Turunan yang lebih reaktif dapat langsung diubah menjadi yang kurang reaktif, tetapi tidak sebaliknya: asil klorida dengan alkohol menghasilkan ester, dengan amonia menghasilkan amida.</p>`,
    cam: { target: [ST.ladder, -0.6, 0], az: 0, el: 6, dist: 40 }, lit: 'thisone', look: {}, scene: 'ladder',
    fig: "Tangga kereaktifan",
  },
  {
    kicker: '10.3', title: "Adisi, lalu eliminasi", sub: "substitusi asil nukleofilik",
    body: `
      <p class="lede">Nukleofil beradisi ke karbon karbonil, sama seperti pada keton: pasangan π berpindah ke O, dan karbon menjadi <b>zat antara tetrahedral</b>.</p>
      <p>Keton berhenti di situ. Di sini karbon mengikat gugus yang bisa pergi, sehingga O<sup>−</sup> mendorong pasangannya kembali ke bawah, C=O terbentuk lagi, dan Y<sup>−</sup> pergi: Nu menggantikan Y.</p>
      <div class="eq">${tex(String.raw`\text{RCOY} + \text{Nu}^- \to \text{RCONu} + \text{Y}^-`)}</div>
      <p>Dua langkah, dua bukit, dengan zat antara di antaranya. Beberapa versi yang umum:</p>
      <ul>
        <li><b>Hidrolisis:</b> air menghasilkan asam; ester memerlukan asam atau basa, amida memerlukan pemanasan lama.</li>
        <li><b>Saponifikasi:</b> NaOH mengubah ester menjadi karboksilat dan alkohol secara tak terbalikkan, karena asamnya langsung dideprotonasi.</li>
        <li><b>Reduksi:</b> LiAlH<sub>4</sub> mengubah ester menjadi alkohol primer dan amida menjadi amina.</li>
      </ul>`,
    cam: { target: [ST.tetra, -0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'profile', look: {}, scene: 'tetra',
    fig: "Dua langkah, satu zat antara",
  },
  {
    kicker: '10.4', title: "Esterifikasi Fischer", sub: "asam, alkohol, dan kesetimbangan",
    body: `
      <p class="lede">Asam karboksilat dan alkohol yang dipanaskan dengan katalis asam menghasilkan ester dan air. Katalis memprotonasi C=O sehingga nukleofil yang lemah dapat beradisi.</p>
      <p>Setiap langkahnya reversibel, dan tetapan kesetimbangannya mendekati ${M.FISCHER.K}. Dengan satu ekuivalen masing-masing, hanya sekitar ${(100 * M.esterYield(1)).toFixed(0)}% asam yang menjadi ester:</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{ester}][\text{H}_2\text{O}]}{[\text{acid}][\text{alcohol}]}`)}</div>
      <p>Untuk memperoleh lebih banyak, gunakan asas Le Chatelier: jalankan reaksi dengan alkohol berlebih, atau keluarkan air saat terbentuk. Dengan 10 ekuivalen alkohol, sekitar ${(100 * M.esterYield(10)).toFixed(0)}% menjadi ester. Grafik mengasumsikan K = ${M.FISCHER.K} tepat.</p>
      <p>Ester memberi buah-buahan aromanya. Kebalikannya, hidrolisis berkatalis asam, adalah mekanisme yang sama dijalankan mundur dengan banyak air.</p>`,
    cam: { target: [ST.fischer, -0.6, 0], az: 0, el: 6, dist: 32 }, lit: 'yield', look: {}, scene: 'fischer',
    fig: "Alkohol lebih banyak, ester lebih banyak",
  },
  {
    kicker: '10.5', title: "Amida dan nitril", sub: "yang paling tidak reaktif",
    body: `
      <p class="lede">Pada amida, pasangan elektron bebas N dibagi dengan C=O. Satu bentuk resonansi menempatkan ikatan rangkap dua antara C dan N serta muatan negatif pada O.</p>
      <p>Ada tiga akibatnya. Ikatan C–N memiliki sifat ikatan rangkap dua sebagian, sehingga gugusnya datar dan tidak berputar bebas. N tidak bersifat basa, karena pasangan elektronnya terpakai. Dan karbon karbonil adalah yang paling tidak elektrofilik di antara semua turunan.</p>
      <p>Kestabilan itulah sebabnya protein disatukan oleh ikatan amida (ikatan peptida): ikatan itu bertahan di dalam air selama bertahun-tahun tanpa enzim.</p>
      <p><b>Nitril</b>, R–C≡N, memiliki tingkat oksidasi yang sama dengan asam. Hidrolisis dengan asam atau basa menghasilkan asam karboksilat (melalui amida), dan LiAlH<sub>4</sub> mereduksinya menjadi amina primer.</p>`,
    cam: { target: [ST.amide, -0.4, 0], az: 0, el: 6, dist: 22 }, lit: 'share', look: {}, scene: 'amide',
    fig: "Pasangan elektron bersama pada asetamida",
  },
];

export const PLATES = {
  acyl: { text: "Asetil klorida dan metoksida. O metoksida (merah) beradisi; Cl (biru) pergi.", facts: s => [['now', M.AE.states[Math.round(M.aeAt(M.tOf(s, 'tetra')).u)]]] },
  arrows: { text: "Pertama pasangan elektron nukleofil masuk ke C dan pasangan π ke O; lalu pasangan O kembali ke bawah dan pasangan C–Cl keluar.", facts: () => [] },
  profile: { text: "Energi bebas sepanjang reaksi (skema): dua bukit, dengan zat antara tetrahedral di antaranya.", facts: () => [['steps', '2']] },
  dimer: { text: "Dua molekul asam asetat yang saling berhadapan.", facts: () => [["titik didih", `${M.ACID.bp} °C`]] },
  hbonds: { text: "Dua ikatan hidrogen (merah), masing-masing dari O–H ke C=O molekul lainnya.", facts: () => [["pKa asam asetat", `${M.ACID.pKa}`]] },
  ...Object.fromEntries(L.map(l => [l.key === 'acetylchloride' ? 'chloride' : l.key, { text: `${cap(l.name)}, ${/^[aeiou]/.test(l.cls) ? 'an' : 'a'} ${l.cls}. Gugus perginya berwarna biru.`, facts: () => [["pergi sebagai", l.lg], [`${l.acid} pKa`, `${l.pKa}`]] }])),
  pka: { text: "pKa asam konjugat setiap gugus pergi. Makin rendah berarti basa makin lemah dan gugus pergi makin baik.", facts: () => L.map(l => [l.acid, `${l.pKa}`]) },
  thisone: { text: "Turunan yang menyala di sebelah kiri.", facts: s => { const { i, j, u } = M.ldAt(M.tOf(s, 'ladder')), l = L[u < 0.5 ? i : j]; return [['derivative', l.name], ['pKa', `${l.pKa}`]]; } },
  ester: { text: "Etil asetat, ester dari asam asetat dan etanol.", facts: () => [] },
  yield: { text: `Fraksi asam yang menjadi ester pada kesetimbangan, K = ${M.FISCHER.K}, terhadap ekuivalen alkohol.`, facts: s => { const n = M.nAt(M.tOf(s, 'fischer')); return [['alcohol', `${n.toFixed(1)} equivalents`], ['ester', `${(100 * M.esterYield(n)).toFixed(0)}%`]]; } },
  amide: { text: "Asetamida: datar, dengan C–N sebagian rangkap dua.", facts: () => [] },
  share: { text: "Pasangan elektron bebas N (biru) bergerak menuju O (merah), selaras dengan resonansi.", facts: () => [['C–N', "sebagian rangkap dua"]] },
};

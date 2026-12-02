// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const L = M.LADDER;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Bab 10", title: "Asid karboksilik dan terbitannya", sub: "tambah, kemudian tinggalkan",
    body: `
      <p class="lede">Asid klorida, anhidrida, ester dan amida semuanya mempunyai C=O dengan satu kumpulan yang boleh meninggalkan. Itu mengubah apa yang dilakukan oleh nukleofil: ia menambah, kemudian C=O terbentuk semula dan menolak kumpulan itu keluar.</p>
      <p>Rajah menunjukkannya: metoksida menambah kepada asetil klorida, perantaraan tetrahedral terbentuk, dan klorida meninggalkan. Hasilnya ialah ester, metil asetat.</p>
      <p>Bab ini merangkumi asid itu sendiri, tertib kereaktifan, mekanisme penambahan–penyingkiran, penghasilan ester, serta amida dan nitril di bahagian bawah tangga.</p>`,
    cam: { target: [ST.tetra, -0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'arrows', look: {}, scene: 'tetra',
    fig: "Metoksida menggantikan klorida",
  },
  {
    kicker: '10.1', title: "Asid karboksilik", sub: "satu OH pada C=O",
    body: `
      <p class="lede">Asid karboksilik, RCO<sub>2</sub>H, jauh lebih berasid daripada alkohol: pKa asid asetik ialah ${M.ACID.pKa}, manakala etanol kira-kira ${M.ACID.ethanolPKa}.</p>
      <p>Sebabnya ialah anionnya. Dalam karboksilat, RCO<sub>2</sub><sup>−</sup>, cas negatif dikongsi sama rata oleh dua oksigen melalui resonans; dalam alkoksida, cas itu berada pada satu oksigen.</p>
      <p>Pada pH 7, lebih daripada 99% asid asetik terion (${(100 * M.ionized(7)).toFixed(1)}%), sebab itulah asid dalam sel dinamakan sebagai anionnya: asetat, piruvat, laktat.</p>
      <p>Asid karboksilik berpasangan melalui <b>dua ikatan hidrogen</b>, setiap O–H kepada C=O molekul yang satu lagi. Itulah sebabnya asid asetik mendidih pada ${M.ACID.bp} °C, jauh lebih tinggi daripada yang dicadangkan oleh jisim molarnya sahaja.</p>`,
    cam: { target: [ST.dimer, -0.4, 0], az: 0, el: 6, dist: 24 }, lit: 'hbonds', look: {}, scene: 'dimer',
    fig: "Dimer asid asetik",
  },
  {
    kicker: '10.2', title: "Terbitan dan tertibnya", sub: "semakin baik kumpulan penyingkir, semakin cepat",
    body: `
      <p class="lede">Setiap terbitan ialah RC(=O)–Y. Semakin lemah bes Y<sup>−</sup>, semakin mudah ia meninggalkan, dan semakin rendah pKa asid konjugatnya.</p>
      <ul>
        ${L.map(l => `<li><b>${cap(l.cls)}</b> (${l.name}): meninggalkan sebagai ${l.lg}; ${l.acid} mempunyai pKa ${l.pKa}.</li>`).join('\n        ')}
      </ul>
      <p>Jadi asid klorida bertindak balas paling cepat dan amida paling lambat. Terbitan yang lebih reaktif boleh ditukar terus kepada yang kurang reaktif, tetapi tidak sebaliknya: asid klorida dengan alkohol menghasilkan ester, dengan ammonia menghasilkan amida.</p>`,
    cam: { target: [ST.ladder, -0.6, 0], az: 0, el: 6, dist: 40 }, lit: 'thisone', look: {}, scene: 'ladder',
    fig: "Tangga kereaktifan",
  },
  {
    kicker: '10.3', title: "Penambahan, kemudian penyingkiran", sub: "penukargantian asil nukleofilik",
    body: `
      <p class="lede">Nukleofil menambah kepada karbon karbonil, sama seperti pada keton: pasangan π berpindah ke O, dan karbon menjadi <b>perantaraan tetrahedral</b>.</p>
      <p>Keton berhenti di situ. Di sini karbon membawa kumpulan yang boleh meninggalkan, jadi O<sup>−</sup> menolak pasangannya kembali ke bawah, C=O terbentuk semula, dan Y<sup>−</sup> pergi: Nu menggantikan Y.</p>
      <div class="eq">${tex(String.raw`\text{RCOY} + \text{Nu}^- \to \text{RCONu} + \text{Y}^-`)}</div>
      <p>Dua langkah, dua bukit, dengan perantaraan di antaranya. Versi biasa:</p>
      <ul>
        <li><b>Hidrolisis:</b> air menghasilkan asid; ester memerlukan asid atau bes, amida memerlukan pemanasan yang lama.</li>
        <li><b>Saponifikasi:</b> NaOH menukarkan ester kepada karboksilat dan alkohol, secara tak berbalik, kerana asid itu dinyahproton serta-merta.</li>
        <li><b>Penurunan:</b> LiAlH<sub>4</sub> menukarkan ester kepada alkohol primer dan amida kepada amina.</li>
      </ul>`,
    cam: { target: [ST.tetra, -0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'profile', look: {}, scene: 'tetra',
    fig: "Dua langkah, satu perantaraan",
  },
  {
    kicker: '10.4', title: "Pengesteran Fischer", sub: "asid, alkohol dan keseimbangan",
    body: `
      <p class="lede">Asid karboksilik dan alkohol, dipanaskan dengan mangkin asid, menghasilkan ester dan air. Mangkin memprotonkan C=O supaya nukleofil yang lemah dapat menambah.</p>
      <p>Setiap langkah boleh berbalik, dan pemalar keseimbangan hampir ${M.FISCHER.K}. Dengan satu setara bagi setiap satu, hanya kira-kira ${(100 * M.esterYield(1)).toFixed(0)}% asid menjadi ester:</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{ester}][\text{H}_2\text{O}]}{[\text{acid}][\text{alcohol}]}`)}</div>
      <p>Untuk mendapat lebih banyak, gunakan prinsip Le Chatelier: jalankan dalam alkohol yang sangat berlebihan, atau buang air semasa ia terbentuk. Dengan 10 setara alkohol, kira-kira ${(100 * M.esterYield(10)).toFixed(0)}% menjadi ester. Graf mengandaikan K = ${M.FISCHER.K} dengan tepat.</p>
      <p>Ester memberikan buah-buahan baunya. Tindak balas songsang, hidrolisis bermangkin asid, ialah mekanisme yang sama dijalankan ke belakang dengan banyak air.</p>`,
    cam: { target: [ST.fischer, -0.6, 0], az: 0, el: 6, dist: 32 }, lit: 'yield', look: {}, scene: 'fischer',
    fig: "Lebih banyak alkohol, lebih banyak ester",
  },
  {
    kicker: '10.5', title: "Amida dan nitril", sub: "paling kurang reaktif",
    body: `
      <p class="lede">Dalam amida, pasangan elektron tunggal N dikongsi dengan C=O. Satu bentuk resonans meletakkan ikatan ganda dua antara C dan N dan cas negatif pada O.</p>
      <p>Tiga akibatnya. Ikatan C–N mempunyai sifat separa ikatan ganda dua, jadi kumpulan itu rata dan tidak berputar bebas. N tidak bersifat bes, kerana pasangannya sedang digunakan. Dan karbon karbonil ialah yang paling kurang elektrofilik antara semua terbitan.</p>
      <p>Kestabilan itulah sebabnya protein disatukan oleh ikatan amida (ikatan peptida): ia kekal dalam air selama bertahun-tahun tanpa enzim.</p>
      <p><b>Nitril</b>, R–C≡N, mempunyai aras pengoksidaan yang sama seperti asid. Hidrolisis dengan asid atau bes menghasilkan asid karboksilik (melalui amida), dan LiAlH<sub>4</sub> menurunkannya kepada amina primer.</p>`,
    cam: { target: [ST.amide, -0.4, 0], az: 0, el: 6, dist: 22 }, lit: 'share', look: {}, scene: 'amide',
    fig: "Pasangan kongsian asetamida",
  },
];

export const PLATES = {
  acyl: { text: "Asetil klorida dan metoksida. O metoksida (merah) menambah; Cl (biru) meninggalkan.", facts: s => [['now', M.AE.states[Math.round(M.aeAt(M.tOf(s, 'tetra')).u)]]] },
  arrows: { text: "Mula-mula pasangan nukleofil masuk ke C dan pasangan π ke O; kemudian pasangan O kembali ke bawah dan pasangan C–Cl keluar.", facts: () => [] },
  profile: { text: "Tenaga bebas sepanjang tindak balas (skema): dua bukit, dengan perantaraan tetrahedral di antaranya.", facts: () => [['steps', '2']] },
  dimer: { text: "Dua molekul asid asetik berhadapan antara satu sama lain.", facts: () => [["takat didih", `${M.ACID.bp} °C`]] },
  hbonds: { text: "Dua ikatan hidrogen (merah), setiap O–H kepada C=O yang satu lagi.", facts: () => [["pKa asid asetik", `${M.ACID.pKa}`]] },
  ...Object.fromEntries(L.map(l => [l.key === 'acetylchloride' ? 'chloride' : l.key, { text: `${cap(l.name)}, ${/^[aeiou]/.test(l.cls) ? 'an' : 'a'} ${l.cls}. Kumpulan penyingkirnya berwarna biru.`, facts: () => [["meninggalkan sebagai", l.lg], [`${l.acid} pKa`, `${l.pKa}`]] }])),
  pka: { text: "pKa asid konjugat setiap kumpulan penyingkir. Lebih rendah bermakna bes lebih lemah dan kumpulan penyingkir lebih baik.", facts: () => L.map(l => [l.acid, `${l.pKa}`]) },
  thisone: { text: "Terbitan yang menyala di sebelah kiri.", facts: s => { const { i, j, u } = M.ldAt(M.tOf(s, 'ladder')), l = L[u < 0.5 ? i : j]; return [['derivative', l.name], ['pKa', `${l.pKa}`]]; } },
  ester: { text: "Etil asetat, ester bagi asid asetik dan etanol.", facts: () => [] },
  yield: { text: `Pecahan asid yang menjadi ester pada keseimbangan, K = ${M.FISCHER.K}, melawan setara alkohol.`, facts: s => { const n = M.nAt(M.tOf(s, 'fischer')); return [['alcohol', `${n.toFixed(1)} equivalents`], ['ester', `${(100 * M.esterYield(n)).toFixed(0)}%`]]; } },
  amide: { text: "Asetamida: rata, dengan C–N separa ganda dua.", facts: () => [] },
  share: { text: "Pasangan elektron tunggal N (biru) bergerak ke arah O (merah), selari dengan resonans.", facts: () => [['C–N', "separa ganda dua"]] },
};

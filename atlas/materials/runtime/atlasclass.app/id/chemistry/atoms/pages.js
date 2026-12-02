// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n - 1)}\\times10^{${e}}`; };
const { MASS: A } = M;
const pctH = 100 - M.PCT_C;
const ion = (el, q) => `${el}<sup>${Math.abs(q) > 1 ? Math.abs(q) : ''}${q > 0 ? '+' : '−'}</sup>`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Struktur dan sifat atom", sub: "mol, kulit, spektrum",
    body: `
      <p class="lede">Atom terlalu kecil untuk dihitung satu per satu. Kimia menghitungnya dengan menimbang, dan menjelaskan perilakunya dari letak elektronnya.</p>
      <p>Gambar ini adalah <b>model kulit</b> atom. Inti memuat proton (merah) dan neutron. Elektron berada di kulit-kulit di sekelilingnya, tertahan oleh tarikan inti. Saat gambar menambahkan satu proton dan satu elektron setiap kali, atom berjalan dari hidrogen, <i>Z</i> = 1, hingga kalsium, <i>Z</i> = 20.</p>
      <p>Elektron pada kulit terluar adalah <b>elektron valensi</b> (merah). Elektron inilah yang dilepas, diterima, atau dipakai bersama oleh atom, sehingga menentukan perilaku unsur.</p>
      <p>Bab ini menghitung atom dengan mol, membaca isotop dari spektrum massa, dan menentukan komposisi senyawa dan campuran. Lalu atom dibangun kulit demi kulit dengan hukum Coulomb, kulit diperiksa dengan spektrum fotoelektron, dan tren periodik serta muatan ion dijelaskan.</p>`,
    cam: { target: [ST.shell + 1.0, 0, 0], az: 16, el: 10, dist: 33 }, lit: 'valence', look: {}, scene: 'shell',
    fig: "Atom, dibangun satu elektron demi satu elektron",
  },
  {
    kicker: '1.1', title: "Menghitung atom dengan menimbang", sub: "mol dan massa molar",
    body: `
      <p class="lede">Setiap neraca menerima jumlah atom yang sama, karbon di kiri dan magnesium di kanan. Neraca magnesium selalu ${f(A.Mg / A.C)} kali lebih berat.</p>
      <p>Massa atom sangat kecil, sehingga diukur dalam <b>satuan massa atom</b> (sma): 1 sma = ${sci(M.AMU_G, 5)} g. Atom karbon rata-rata bermassa ${A.C} sma, dan atom magnesium rata-rata ${A.Mg} sma.</p>
      <p>Satu <b>mol</b> adalah ${sci(M.NA, 4)} partikel, yaitu <b>bilangan Avogadro</b> <i>N</i><sub>A</sub>. Nilainya dipilih agar massa satu mol atom dalam gram sama dengan massa satu atom dalam sma. Massa itu adalah <b>massa molar</b>: ${A.C} g/mol untuk karbon dan ${A.Mg} g/mol untuk magnesium.</p>
      <div class="eq">${tex(String.raw`n = \frac{m}{M} \qquad N = n\,N_\text{A}`)}</div>
      <p>Di sini <i>n</i> adalah jumlah zat dalam mol, <i>m</i> massa, <i>M</i> massa molar, dan <i>N</i> jumlah partikel. Berapa banyak atom dalam ${f(M.EX1.g)} g magnesium?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n &= \frac{${f(M.EX1.g)}\ \text{g}}{${A.Mg}\ \text{g/mol}} = ${M.EX1.mol.toFixed(4)}\ \text{mol} \\ N &= ${M.EX1.mol.toFixed(4)} \times ${sciT(M.NA, 4)} = ${sciT(M.EX1.atoms)}\end{aligned}`)}</div>
      <p>Massa molar senyawa adalah jumlah massa molar atom-atomnya: H<sub>2</sub>O adalah 2(${A.H}) + ${f(A.O)} = ${f(M.molar({ H: 2, O: 1 }))} g/mol.</p>`,
    cam: { target: [ST.mole, -0.2, 0], az: 10, el: 14, dist: 25 }, lit: 'pileMg', look: {}, scene: 'mole',
    fig: "Jumlah atom sama, massa berbeda",
  },
  {
    kicker: '1.2', title: "Isotop dan massa rata-rata", sub: "spektrum massa suatu unsur",
    body: `
      <p class="lede">Atom suatu unsur semuanya memiliki jumlah proton yang sama, tetapi jumlah neutronnya tidak selalu sama. Versi-versi ini disebut <b>isotop</b>, dan massanya berbeda.</p>
      <p><b>Spektrum massa</b> suatu unsur menunjukkan satu puncak untuk tiap isotop. Posisi puncak adalah massa isotop; tingginya adalah <b>kelimpahan relatif</b> isotop, yaitu persentase atom yang berupa isotop itu. Magnesium memiliki tiga:</p>
      <table class="data">
        <tr><th>isotop</th>${M.MG_ISO.map(i => `<td><sup>${i.A}</sup>Mg</td>`).join('')}</tr>
        <tr><th>massa (sma)</th>${M.MG_ISO.map(i => `<td>${i.m.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>kelimpahan (%)</th>${M.MG_ISO.map(i => `<td>${i.pct.toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p><b>Massa atom rata-rata</b> pada tabel periodik adalah rata-rata seluruh atom, sehingga tiap isotop dihitung menurut kelimpahannya:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${M.MG_ISO.map(i => `${i.m.toFixed(3)}(${(i.pct / 100).toFixed(4)})`).join(' \\ &+ ')} \\ &= ${M.MG_AVG.toFixed(2)}\ \text{amu}\end{aligned}`)}</div>
      <p>Pada gambar, atom dihitung satu per satu. Pada awalnya puncak dan rata-rata merah melompat-lompat; seiring bertambahnya hitungan, keduanya menetap pada spektrum sebenarnya dan pada ${M.MG_AVG.toFixed(2)} sma.</p>
      <p>Tidak ada satu pun atom magnesium yang bermassa ${M.MG_AVG.toFixed(2)} sma: itu adalah rata-rata. Rata-rata paling dekat dengan isotop yang paling melimpah. Klorin terdiri dari ${M.CL_ISO[0].pct}% <sup>35</sup>Cl dan ${M.CL_ISO[1].pct}% <sup>37</sup>Cl, sehingga rata-ratanya, ${M.CL_AVG.toFixed(2)} sma, jauh lebih dekat ke 35 daripada 37.</p>`,
    cam: { target: [ST.ms, 0.1, 0], az: -6, el: 4, dist: 25 }, lit: 'avg', look: {}, scene: 'ms',
    fig: "Spektrum massa magnesium",
  },
  {
    kicker: '1.3', title: "Komposisi tetap", sub: "persen massa dan rumus empiris",
    body: `
      <p class="lede">Senyawa murni memiliki komposisi yang sama pada setiap sampel: unsur yang sama dengan perbandingan massa yang sama. Inilah <b>hukum perbandingan tetap</b>.</p>
      <p><b>Persen massa</b> suatu unsur dalam senyawa adalah massa unsur itu dalam satu mol senyawa dibagi massa molar. Untuk etena, C<sub>2</sub>H<sub>4</sub>:</p>
      <div class="eq">${tex(String.raw`\%\,\text{C} = \frac{2(${A.C})}{${f(M.molar(M.ETHENE))}} \times 100 = ${M.PCT_C.toFixed(1)}\%`)}</div>
      <p><b>Rumus empiris</b> menyatakan perbandingan bilangan bulat paling sederhana dari atom-atomnya. Etena dan siklopropana, C<sub>3</sub>H<sub>6</sub>, keduanya terurai menjadi satuan CH<sub>2</sub>, sehingga keduanya memiliki rumus empiris CH<sub>2</sub> dan persen massa yang sama, ${M.PCT_C.toFixed(1)}% C dan ${pctH.toFixed(1)}% H. Data massa saja menghasilkan rumus empiris, bukan rumus molekul.</p>
      <p>Dari persen massa kembali ke rumus: ambil 100 g, sehingga tiap persen menjadi gram; ubah ke mol; bagi dengan yang terkecil. Suatu senyawa terdiri dari ${M.EX3.pct.C}% C, ${M.EX3.pct.H}% H, dan ${M.EX3.pct.O}% O:</p>
      <table class="data">
        <tr><th></th><th>gram</th><th>mol</th><th>÷ terkecil</th></tr>
        ${Object.entries(M.EX3.pct).map(([el, p]) => `<tr><th>${el}</th><td>${p}</td><td>${p} / ${A[el]} = ${M.EX3.mol[el].toFixed(3)}</td><td>${(M.EX3.mol[el] / M.EX3.min).toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>Perbandingannya 1 : 2 : 1, sehingga rumus empirisnya CH<sub>2</sub>O. Glukosa, C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>, memiliki komposisi ini.</p>`,
    cam: { target: [ST.comp + 0.6, 0.3, 0], az: 8, el: 8, dist: 26 }, lit: 'massbar', look: {}, scene: 'comp',
    fig: "Dua senyawa, satu rumus empiris",
  },
  {
    kicker: '1.4', title: "Campuran bervariasi", sub: "komposisi campuran",
    body: `
      <p class="lede"><b>Campuran</b> adalah dua zat atau lebih yang tidak bergabung secara kimia. Berbeda dengan senyawa murni, komposisinya dapat berbeda dari satu sampel ke sampel lain.</p>
      <p>Sampel pada gambar adalah campuran natrium klorida dan kalium klorida. Setiap garam murni memiliki persen massa klorin yang tetap:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{NaCl:}\ \frac{${A.Cl}}{${f(M.NACL)}} &= ${M.CL_NACL.toFixed(2)}\%\ \text{Cl} \\ \text{KCl:}\ \frac{${A.Cl}}{${f(M.KCL)}} &= ${M.CL_KCL.toFixed(2)}\%\ \text{Cl}\end{aligned}`)}</div>
      <p>Saat campuran berubah, persen klorin bergeser sepanjang garis lurus di antara kedua nilai itu. Jika <i>x</i> adalah fraksi massa NaCl:</p>
      <div class="eq">${tex(String.raw`\%\,\text{Cl} = ${M.CL_NACL.toFixed(2)}\,x + ${M.CL_KCL.toFixed(2)}\,(1 - x)`)}</div>
      <p>Analisis unsur menjalankannya secara terbalik. Sebuah sampel ternyata mengandung ${f(M.EX4.pctCl, 1)}% Cl menurut massa. Maka</p>
      <div class="eq">${tex(String.raw`x = \frac{${f(M.EX4.pctCl, 1)} - ${M.CL_KCL.toFixed(2)}}{${M.CL_NACL.toFixed(2)} - ${M.CL_KCL.toFixed(2)}} = ${M.EX4.x.toFixed(3)}`)}</div>
      <p>sehingga sampel itu mengandung ${f(100 * M.EX4.x, 1)}% NaCl menurut massa. Penalaran yang sama dipakai untuk mencari kemurnian sampel: jika suatu pengotor tidak mengandung unsur yang diukur, pengotor itu menurunkan persen massanya di bawah nilai senyawa murninya.</p>`,
    cam: { target: [ST.mix - 0.3, 0.2, 0], az: 0, el: 4, dist: 37 }, lit: 'clLine', look: {}, scene: 'mix',
    fig: "Campuran dengan komposisi yang berubah-ubah",
  },
  {
    kicker: '1.5', title: "Elektron dalam kulit", sub: "Hukum Coulomb dan konfigurasi elektron",
    body: `
      <p class="lede">Atom adalah inti kecil, padat, dan bermuatan positif yang dikelilingi elektron bermuatan negatif. Nomor atom <i>Z</i> adalah jumlah proton, dan pada atom netral juga sama dengan jumlah elektron.</p>
      <p>Yang menahan elektron adalah gaya tarik elektrostatiknya ke inti. <b>Hukum Coulomb</b> menyatakan bahwa gaya antara dua muatan bertambah besar seiring besar muatan dan berkurang seiring kuadrat jarak di antara keduanya:</p>
      <div class="eq">${tex(String.raw`F \propto \frac{q_1 q_2}{r^2}`)}</div>
      <p>Jadi elektron tertahan lebih kuat, dan perlu lebih banyak energi untuk melepaskannya, ketika inti memiliki lebih banyak proton atau ketika elektron lebih dekat ke inti.</p>
      <p>Elektron menempati <b>kulit</b> (<i>n</i> = 1, 2, 3, …) pada jarak yang makin jauh, dan setiap kulit memiliki <b>subkulit</b>: s menampung 2 elektron, p menampung 6. Elektron mengisi subkulit berenergi terendah lebih dahulu (<b>prinsip aufbau</b>), dengan urutan 1s, 2s, 2p, 3s, 3p, 4s. Diagram orbital di sebelah kanan menunjukkan setiap orbital sebagai kotak yang berisi paling banyak dua elektron dengan spin berlawanan. Hasilnya adalah <b>konfigurasi elektron</b>:</p>
      <table class="data">
        ${[7, 11, 17, 20].map(z => `<tr><th>${M.SYM[z]} (<i>Z</i> = ${z})</th><td>${M.configText(z)}</td></tr>`).join('')}
      </table>
      <p>Kulit dalam yang terisi penuh berisi <b>elektron inti</b>. Elektron ini berada di antara inti dan elektron valensi serta <b>menyaring</b> elektron valensi: satu elektron 3s pada natrium merasakan 11 protonnya sebagian dinetralkan oleh 10 elektron inti, sehingga tertahan longgar.</p>
      <p>Konfigurasi ion mengikuti jumlah elektronnya: Na<sup>+</sup> memiliki 10 elektron, 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup>, dan Cl<sup>−</sup> memiliki 18, yaitu konfigurasi argon.</p>`,
    cam: { target: [ST.shell + 1.1, 0, 0], az: 6, el: 6, dist: 33 }, lit: 'valence', look: {}, scene: 'shell',
    fig: "Pengisian kulit dan subkulit",
  },
  {
    kicker: '1.6', title: "Mengukur kulit", sub: "spektroskopi fotoelektron",
    body: `
      <p class="lede">Spektroskopi fotoelektron (PES) menguji model kulit secara langsung. Foton berenergi tinggi melepaskan elektron dari atom, lalu energi yang dibutuhkan tiap elektron untuk lepas diukur.</p>
      <p>Energi itu adalah <b>energi ikat</b> elektron. Energi foton diketahui, sehingga energi kinetik elektron saat meninggalkan atom memberikannya: energi ikat = energi foton − energi kinetik.</p>
      <p>Elektron dalam subkulit yang sama memiliki energi ikat yang sama, sehingga setiap subkulit menghasilkan satu puncak. <b>Posisi</b> puncak adalah energi ikatnya: seberapa kuat subkulit itu tertahan. <b>Tinggi</b> puncak sebanding dengan jumlah elektron di dalamnya. Silikon:</p>
      <table class="data">
        <tr><th>subkulit</th>${M.PES.Si.map(([l]) => `<td>${l}</td>`).join('')}</tr>
        <tr><th>energi ikat (MJ/mol)</th>${M.PES.Si.map(([, e]) => `<td>${e}</td>`).join('')}</tr>
        <tr><th>tinggi relatif</th>${M.PES.Si.map(([, , k]) => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>Energi ikat digambarkan meningkat ke kiri, dan pada gambar memakai skala logaritmik agar 178 dan 0.79 muat pada satu sumbu. Lima puncak berarti lima subkulit, 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>2</sup>; jumlah tinggi puncaknya adalah ${M.SI_ELECTRONS}, nomor atom silikon.</p>
      <p>Spektrum ini mengikuti hukum Coulomb. Elektron 1s paling dekat ke inti dan tidak tersaring, sehingga puncaknya jauh di kiri. Subkulit yang sama berada pada energi ikat lebih tinggi pada unsur dengan lebih banyak proton: 1s bernilai ${M.PES.Na[0][1]} MJ/mol pada natrium dan ${M.PES.Mg[0][1]} MJ/mol pada magnesium.</p>`,
    cam: { target: [ST.pes - 1.3, 0.1, 0], az: -4, el: 5, dist: 33 }, lit: 'spectrum', look: {}, scene: 'pes',
    fig: "Spektrum fotoelektron silikon",
  },
  {
    kicker: '1.7', title: "Tren periodik", sub: "ukuran, energi ionisasi, dan keelektronegatifan",
    body: `
      <p class="lede">Sepanjang periode, atom menjadi lebih kecil dan menahan elektronnya lebih kuat. Ke bawah dalam golongan, atom menjadi lebih besar dan menahan elektron kurang kuat. Hukum Coulomb dan model kulit menjelaskan keduanya.</p>
      <p><b>Sepanjang periode</b> setiap unsur memiliki satu proton lebih banyak, tetapi elektron barunya masuk ke kulit yang sama. Inti dalamnya tidak berubah, sehingga perisaian hampir tidak berubah, dan elektron valensi ditarik lebih kuat. <b>Ke bawah dalam golongan</b> setiap unsur menambah satu kulit: elektron valensi lebih jauh dan terperisai oleh lebih banyak elektron inti.</p>
      <table class="data">
        <tr><th>periode 3</th>${M.ROWS[1].map(s => `<td>${s}</td>`).join('')}</tr>
        <tr><th>jari-jari (pm)</th>${M.ROWS[1].map(s => `<td>${M.RADIUS[s]}</td>`).join('')}</tr>
        <tr><th><i>IE</i><sub>1</sub> (kJ/mol)</th>${M.ROWS[1].map(s => `<td>${M.IE1[M.zOf(s)]}</td>`).join('')}</tr>
      </table>
      <p><b>Jari-jari atom</b> mengecil sepanjang periode dan membesar ke bawah dalam golongan. <b>Energi ionisasi pertama</b>, energi untuk melepaskan satu elektron dari atom gas, berlaku sebaliknya: terendah pada logam alkali dan tertinggi pada gas mulia. Dua penurunan kecil, pada boron dan oksigen di periode 2 (aluminium dan belerang di periode 3), berasal dari struktur subkulit; pola keseluruhannya bersifat Coulomb.</p>
      <p><b>Keelektronegatifan</b>, tarikan atom pada elektron dalam ikatan yang dipakai bersama, mengikuti energi ionisasi: naik sepanjang periode dan turun ke bawah dalam golongan, sehingga fluorin adalah unsur paling elektronegatif. <b>Afinitas elektron</b>, perubahan energi saat atom menerima elektron, juga cenderung makin menguntungkan sepanjang periode.</p>
      <p>Ion berbeda ukuran dari atomnya: kation lebih kecil daripada atomnya karena kehilangan elektron terluar, dan anion lebih besar karena elektron tambahannya ditolak oleh elektron lainnya.</p>
    `,
    cam: { target: [ST.trend, -0.5, 0], az: 0, el: 3, dist: 38 }, lit: 'radii', look: {}, scene: 'trend',
    fig: "Jari-jari atom dan energi ionisasi pertama",
  },
  {
    kicker: '1.8', title: "Elektron valensi membentuk ion", sub: "muatan dan rumus senyawa ion",
    body: `
      <p class="lede">Natrium memiliki satu elektron valensi dan klorin memiliki tujuh. Saat bereaksi, natrium melepas elektronnya, klorin menerimanya, dan kedua ion saling tarik-menarik.</p>
      <p>Untuk unsur golongan utama, jumlah elektron valensi mengikuti golongannya, dan muatan khas ionnya mengikuti jumlah itu. Logam melepas elektron valensinya; nonlogam menerima elektron secukupnya untuk mengisi kulit valensi. Dengan cara apa pun, ion memiliki konfigurasi elektron gas mulia.</p>
      <table class="data">
        <tr><th>golongan</th><td>1</td><td>2</td><td>13</td><td>15</td><td>16</td><td>17</td></tr>
        <tr><th>elektron valensi</th><td>1</td><td>2</td><td>3</td><td>5</td><td>6</td><td>7</td></tr>
        <tr><th>ion</th><td>${ion("Na", 1)}</td><td>${ion("Mg", 2)}</td><td>${ion("Al", 3)}</td><td>${ion('N', -3)}</td><td>${ion('O', -2)}</td><td>${ion("Cl", -1)}</td></tr>
      </table>
      <p>Natrium berhenti pada +1 karena elektron berikutnya adalah elektron inti. Energi ionisasi pertamanya ${M.IE_NA[0]} kJ/mol, tetapi yang kedua ${M.IE_NA[1]} kJ/mol: elektron itu berada di kulit kedua, lebih dekat ke inti dan tidak tersaring oleh elektron 3s yang telah lepas.</p>
      <p>Tarik-menarik antarion lagi-lagi bersifat Coulomb, dan senyawa ionik tidak bermuatan neto, sehingga rumusnya menyeimbangkan muatan: NaCl, MgCl<sub>2</sub>, Na<sub>2</sub>O, Al<sub>2</sub>O<sub>3</sub>. Unsur dalam golongan yang sama membentuk ion bermuatan sama sehingga membentuk senyawa dengan rumus serupa: Na<sub>2</sub>O dan K<sub>2</sub>O, MgCl<sub>2</sub> dan CaCl<sub>2</sub>.</p>
      <p>Dalam padatan, ion-ion bermuatan berlawanan saling mengelilingi dalam suatu <b>kisi</b>: pada natrium klorida setiap Na<sup>+</sup> memiliki enam tetangga Cl<sup>−</sup>, dan setiap Cl<sup>−</sup> memiliki enam tetangga Na<sup>+</sup>.</p>`,
    cam: { target: [ST.ionic - 0.6, 0, 0], az: 4, el: 8, dist: 31 }, lit: 'transfer', look: {}, scene: 'ionic',
    fig: "Satu elektron berpindah; dua ion saling tarik-menarik",
  },
];

const F = (x, n = 2) => f(x, n);
const shellFacts = (s, pick) => { const z = M.shellZ(s.c), sh = M.shells(z), nv = sh.findLastIndex(k => k > 0); return pick(z, sh, nv); };
export const PLATES = {
  scales: { text: "Dua timbangan. Setiap piringan turun sebanding dengan massa tumpukannya, sehingga piringan magnesium selalu turun sekitar dua kali lebih jauh.", facts: s => { const n = M.moleN(s.c); return [["setiap tumpukan", `${F(n, 3)} mol`], ['carbon', `${F(n * A.C)} g`], ['magnesium', `${F(n * A.Mg)} g`]]; } },
  pileC: { text: `Atom karbon, massa rata-rata ${A.C} sma per atom. Satu mol atom karbon bermassa ${A.C} g. Setiap bola mewakili ${M.MOLE.per} mol.`, facts: s => { const n = M.moleN(s.c); return [['moles', F(n, 3)], ['atoms', n ? sci(n * M.NA) : '0'], ['mass', `${F(n * A.C)} g`]]; } },
  pileMg: { text: `Atom magnesium, massa rata-rata ${A.Mg} sma per atom, jadi ${A.Mg} g per mol. Jumlah atomnya sama dengan tumpukan karbon, dengan massa ${f(A.Mg / A.C)} kali lebih besar.`, facts: s => { const n = M.moleN(s.c); return [['moles', F(n, 3)], ['mass', `${F(n * A.Mg)} g`], ["rasio massa Mg : C", f(A.Mg / A.C)]]; } },
  peaks: { text: "Satu puncak untuk setiap isotop magnesium. Seiring makin banyak atom yang dihitung, tinggi puncak mendekati kelimpahan isotop.", facts: s => { const n = M.msCounts(s.c), t = n[0] + n[1] + n[2]; return M.MG_ISO.map((i, k) => [`${i.A}Mg (${i.m.toFixed(3)} sma)`, t ? `${n[k]} dari ${t} dihitung` : '—']); } },
  avg: { text: `Garis merah adalah massa rata-rata atom yang telah dihitung sejauh ini; garis biru tipis adalah massa atom relatif rata-rata, ${M.MG_AVG.toFixed(2)} sma. Rata-rata itu dibobot menurut kelimpahan, sehingga letaknya dekat ²⁴Mg.`, facts: s => { const n = M.msCounts(s.c), t = n[0] + n[1] + n[2]; return [["ion yang dihitung", `${t}`], ["rata-rata berjalan", t ? `${M.msAvg(n).toFixed(3)} amu` : '—'], ["massa atom rata-rata", `${M.MG_AVG.toFixed(3)} amu`]]; } },
  ethene: { text: "Etena, C₂H₄: dua karbon yang dihubungkan ikatan rangkap dua, dengan dua hidrogen pada masing-masing karbon. Molekul ini terpisah menjadi dua unit CH₂.", facts: () => [["massa molar", `${f(M.molar(M.ETHENE))} g/mol`], ["rumus empiris", 'CH₂'], ["% C", M.PCT_C.toFixed(1)]] },
  cyclo: { text: "Siklopropana, C₃H₆: cincin tiga karbon, dengan dua hidrogen pada masing-masing karbon. Tiga unit CH₂: molekul yang berbeda dengan komposisi yang sama seperti etena.", facts: () => [["massa molar", `${f(M.molar(M.CYCLO))} g/mol`], ["rumus empiris", 'CH₂'], ["% C", M.PCT_C.toFixed(1)]] },
  massbar: { text: "Massa senyawa CH₂, dibagi menurut unsur. Setiap sampel etena, dan setiap sampel siklopropana, memiliki pembagian ini: hukum perbandingan tetap.", facts: () => [['C', `${M.PCT_C.toFixed(1)} %`], ['H', `${pctH.toFixed(1)} %`], ['CH₂', `${f(M.molar({ C: 1, H: 2 }))} g/mol`]] },
  sample: { text: "Campuran satuan rumus NaCl (Na⁺ merah) dan KCl (K⁺ biru), masing-masing dengan Cl⁻-nya. Angkanya berubah-ubah: campuran tidak memiliki komposisi tetap.", facts: s => { const k = M.mixK(s.c); return [["unit NaCl", `${k}`], ["unit KCl", `${M.MIX.units - k}`], ["NaCl menurut massa", `${F(100 * M.massFracNaCl(k), 1)} %`]]; } },
  clLine: { text: `Persen Cl terhadap persen NaCl menurut massa: garis lurus dari KCl murni (${M.CL_KCL.toFixed(2)} %) ke NaCl murni (${M.CL_NACL.toFixed(2)} %). Titik merah adalah sampelnya.`, facts: s => { const x = M.massFracNaCl(M.mixK(s.c)); return [["NaCl menurut massa", `${F(100 * x, 1)} %`], ["Cl menurut massa", `${F(M.pctCl(x))} %`]]; } },
  nucleus: { text: "Proton (merah) dan neutron, terkemas dalam inti yang lebarnya sekitar 10⁻¹⁵ m, jauh lebih kecil daripada atom. Muatan proton itulah yang menahan elektron.", facts: s => { const z = M.shellZ(s.c); return [['element', M.SYM[z]], ['protons', `${z}`], ["neutron (isotop paling umum)", `${M.NEUTRONS[z]}`]]; } },
  core: { text: "Elektron inti mengisi kulit-kulit dalam. Elektron ini berada di antara inti atom dan elektron valensi, dan melindungi elektron valensi dari sebagian muatan inti.", facts: s => shellFacts(s, (z, sh, nv) => [["elektron inti", `${sh.slice(0, nv).reduce((a, b) => a + b, 0)}`], ["kulit terisi penuh", `${nv}`]]) },
  valence: { text: "Elektron valensi berada di kulit terluar yang terisi. Letaknya paling jauh dari inti dan terlindungi oleh elektron inti, sehingga paling mudah dilepas dan ikut berperan dalam ikatan.", facts: s => shellFacts(s, (z, sh, nv) => [['element', `${M.SYM[z]} (Z = ${z})`], ["kulit valensi", `n = ${nv + 1}`], ["elektron valensi", `${sh[nv]}`]]) },
  orbitals: { text: "Setiap kotak adalah satu orbital yang berisi dua elektron dengan spin berlawanan. Subkulit terisi menurut urutan energi; dalam subkulit p, elektron mengisi satu per kotak dahulu sebelum berpasangan.", facts: s => { const z = M.shellZ(s.c); return [['electrons', `${z}`], ['configuration', M.configText(z).replace(/<sup>(\d+)<\/sup>/g, (_, d) => d.replace(/\d/g, x => '⁰¹²³⁴⁵⁶⁷⁸⁹'[x]))]]; } },
  siatom: { text: "Atom silikon: 14 elektron dalam tiga kulit, 1s² 2s² 2p⁶ 3s² 3p². Setiap foton yang mengenainya melepaskan satu elektron.", facts: () => [['configuration', "1s² 2s² 2p⁶ 3s² 3p²"], ["elektron valensi", '4']] },
  photo: { text: "Foton dengan energi yang diketahui (merah) datang; elektron (biru) keluar. Setiap elektron keluar dengan energi foton dikurangi energi ikatnya, sehingga elektron yang lambat terikat kuat.", facts: s => { const n = M.pesCounts(s.c); return [["elektron terdeteksi", `${n.reduce((a, b) => a + b, 0)} of ${M.PES_SEQ.length}`]]; } },
  spectrum: { text: "Spektrum fotoelektron: satu puncak untuk tiap subkulit. Dari kiri ke kanan: 1s, 2s, 2p, 3s, 3p. Puncak 2p tiga kali lebih tinggi daripada yang lain: enam elektron berbanding dua.", facts: s => { const n = M.pesCounts(s.c); return M.PES.Si.map(([l, e], i) => [`${l}, ${e} MJ/mol`, F(n[i] / M.PES_RUN.atoms, 1)]); } },
  radii: { text: "Atom dengan skala jari-jari kovalen: periode 2 dan 3 di atas, kalium dan kalsium di bawah. Ukuran atom mengecil sepanjang periode dan membesar ke bawah dalam tiap golongan.", facts: s => { const e = M.WALK[M.trendI(s.c)]; return [['element', e], ['radius', `${M.RADIUS[e]} pm`], ["elektron valensi", `${M.valence(e)}`], ["kulit valensi", `n = ${M.ROW_OF(e)}`]]; } },
  ieplot: { text: "Energi ionisasi pertama terhadap nomor atom. Puncak pada gas mulia, lembah pada logam alkali, membentuk pola gigi gergaji yang naik sepanjang tiap periode.", facts: s => { const e = M.WALK[M.trendI(s.c)]; return [['element', e], ['IE₁', `${M.IE1[M.zOf(e)]} kJ/mol`]]; } },
  na: { text: `Natrium, 2, 8, 1. Ia melepas satu-satunya elektron 3s (${M.IE_NA[0]} kJ/mol) dan menjadi Na⁺, dengan konfigurasi neon dan satu kulit lebih sedikit, sehingga lebih kecil.`, facts: () => [["jari-jari atom", `${M.RADIUS.Na} pm`], ["jari-jari Na⁺", `${M.ION_R.Na} pm`]] },
  cl: { text: "Klorin, 2, 8, 7. Ia menerima satu elektron untuk memenuhi kulit ketiganya dan menjadi Cl⁻, dengan konfigurasi argon; elektron tambahan membuatnya lebih besar.", facts: () => [["jari-jari atom", `${M.RADIUS.Cl} pm`], ["jari-jari Cl⁻", `${M.ION_R.Cl} pm`]] },
  transfer: { text: "Elektron yang berpindah: elektron 3s natrium, yang terikat lemah. Elektron itu berakhir di kulit ketiga klorin, dan melengkapinya menjadi delapan.", facts: s => { const t = M.ionicT(s.c); return [['stage', t < 2 ? "pada natrium" : t < 4 ? 'crossing' : t < 5 ? "pada klorin" : "ion saling tarik-menarik"]]; } },
  lattice: { text: "Natrium klorida padat: Na⁺ (merah) dan Cl⁻ berselang-seling dalam tiga arah, tiap ion memiliki enam tetangga bermuatan berlawanan. Rumus NaCl menyatakan perbandingan 1 : 1.", facts: () => [['ratio', "Na⁺ : Cl⁻ = 1 : 1"], ["tetangga setiap ion", '6']] },
};
export const PRACTICE = {};   // the paid questions are in problems/atoms.mjs

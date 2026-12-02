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
    kicker: "Bab 1", title: "Struktur dan sifat atom", sub: "mol, petala, spektrum",
    body: `
      <p class="lede">Atom terlalu kecil untuk dikira satu demi satu. Kimia mengiranya dengan menimbang, dan menerangkan apa yang dilakukannya melalui kedudukan elektronnya.</p>
      <p>Rajah ini ialah <b>model petala</b> bagi atom. Nukleus mengandungi proton (merah) dan neutron. Elektron berada dalam petala di sekelilingnya, dipegang oleh tarikan kepada nukleus. Apabila rajah menambah satu proton dan satu elektron pada satu masa, ia bergerak daripada hidrogen, <i>Z</i> = 1, kepada kalsium, <i>Z</i> = 20.</p>
      <p>Elektron dalam petala paling luar ialah <b>elektron valens</b> (merah). Itulah elektron yang atom lepaskan, terima atau kongsi, jadi ia menentukan kelakuan sesuatu unsur.</p>
      <p>Bab ini mengira atom dengan mol, membaca isotop daripada spektrum jisim dan menentukan komposisi sebatian dan campuran. Kemudian ia membina atom petala demi petala dengan hukum Coulomb, menyemak petala dengan spektrum fotoelektron, dan menerangkan trend berkala serta cas ion.</p>`,
    cam: { target: [ST.shell + 1.0, 0, 0], az: 16, el: 10, dist: 33 }, lit: 'valence', look: {}, scene: 'shell',
    fig: "Atom, dibina satu elektron pada satu masa",
  },
  {
    kicker: '1.1', title: "Mengira atom dengan menimbang", sub: "mol dan jisim molar",
    body: `
      <p class="lede">Setiap dulang menerima bilangan atom yang sama, karbon di kiri dan magnesium di kanan. Dulang magnesium sentiasa ${f(A.Mg / A.C)} kali lebih berat.</p>
      <p>Atom berjisim sangat kecil, jadi ia diukur dalam <b>unit jisim atom</b> (amu): 1 amu = ${sci(M.AMU_G, 5)} g. Atom karbon purata berjisim ${A.C} amu, dan atom magnesium purata ${A.Mg} amu.</p>
      <p>Satu <b>mol</b> ialah ${sci(M.NA, 4)} zarah, iaitu <b>nombor Avogadro</b> <i>N</i><sub>A</sub>. Ia dipilih supaya satu mol atom mempunyai jisim dalam gram yang sama dengan jisim satu atom dalam amu. Jisim itu ialah <b>jisim molar</b>: ${A.C} g/mol bagi karbon dan ${A.Mg} g/mol bagi magnesium.</p>
      <div class="eq">${tex(String.raw`n = \frac{m}{M} \qquad N = n\,N_\text{A}`)}</div>
      <p>Di sini <i>n</i> ialah kuantiti dalam mol, <i>m</i> jisim, <i>M</i> jisim molar dan <i>N</i> bilangan zarah. Berapakah bilangan atom dalam ${f(M.EX1.g)} g magnesium?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n &= \frac{${f(M.EX1.g)}\ \text{g}}{${A.Mg}\ \text{g/mol}} = ${M.EX1.mol.toFixed(4)}\ \text{mol} \\ N &= ${M.EX1.mol.toFixed(4)} \times ${sciT(M.NA, 4)} = ${sciT(M.EX1.atoms)}\end{aligned}`)}</div>
      <p>Jisim molar sesuatu sebatian ialah hasil tambah jisim molar atomnya: H<sub>2</sub>O ialah 2(${A.H}) + ${f(A.O)} = ${f(M.molar({ H: 2, O: 1 }))} g/mol.</p>`,
    cam: { target: [ST.mole, -0.2, 0], az: 10, el: 14, dist: 25 }, lit: 'pileMg', look: {}, scene: 'mole',
    fig: "Bilangan atom sama, jisim berbeza",
  },
  {
    kicker: '1.2', title: "Isotop dan jisim purata", sub: "spektrum jisim bagi suatu unsur",
    body: `
      <p class="lede">Atom satu unsur semuanya mempunyai bilangan proton yang sama, tetapi tidak selalu bilangan neutron yang sama. Versi ini ialah <b>isotop</b>, dan jisimnya berbeza.</p>
      <p>Satu <b>spektrum jisim</b> bagi sesuatu unsur menunjukkan satu puncak bagi setiap isotop. Kedudukan puncak ialah jisim isotop; ketinggiannya ialah <b>kelimpahan relatif</b> isotop, iaitu peratusan atom yang merupakan isotop itu. Magnesium mempunyai tiga:</p>
      <table class="data">
        <tr><th>isotop</th>${M.MG_ISO.map(i => `<td><sup>${i.A}</sup>Mg</td>`).join('')}</tr>
        <tr><th>jisim (amu)</th>${M.MG_ISO.map(i => `<td>${i.m.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>kelimpahan (%)</th>${M.MG_ISO.map(i => `<td>${i.pct.toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p><b>Jisim atom relatif purata</b> pada jadual berkala ialah min bagi semua atom, jadi setiap isotop dikira mengikut kelimpahannya:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${M.MG_ISO.map(i => `${i.m.toFixed(3)}(${(i.pct / 100).toFixed(4)})`).join(' \\ &+ ')} \\ &= ${M.MG_AVG.toFixed(2)}\ \text{amu}\end{aligned}`)}</div>
      <p>Dalam rajah, atom dikira satu demi satu. Pada awalnya puncak dan purata merah melompat-lompat; apabila kiraan bertambah, ia menetap pada spektrum sebenar dan pada ${M.MG_AVG.toFixed(2)} amu.</p>
      <p>Tiada satu atom magnesium pun yang berjisim ${M.MG_AVG.toFixed(2)} amu: ia ialah purata. Purata itu paling hampir dengan isotop yang paling banyak. Klorin ialah ${M.CL_ISO[0].pct}% <sup>35</sup>Cl dan ${M.CL_ISO[1].pct}% <sup>37</sup>Cl, jadi puratanya, ${M.CL_AVG.toFixed(2)} amu, jauh lebih dekat dengan 35 daripada 37.</p>`,
    cam: { target: [ST.ms, 0.1, 0], az: -6, el: 4, dist: 25 }, lit: 'avg', look: {}, scene: 'ms',
    fig: "Spektrum jisim magnesium",
  },
  {
    kicker: '1.3', title: "Komposisi tetap", sub: "peratus jisim dan formula empirik",
    body: `
      <p class="lede">Sebatian tulen mempunyai komposisi yang sama dalam setiap sampel: unsur yang sama dalam nisbah jisim yang sama. Inilah <b>hukum perkadaran tetap</b>.</p>
      <p><b>Peratus jisim</b> sesuatu unsur dalam sebatian ialah jisim unsur itu dalam satu mol sebatian dibahagi jisim molar. Bagi etena, C<sub>2</sub>H<sub>4</sub>:</p>
      <div class="eq">${tex(String.raw`\%\,\text{C} = \frac{2(${A.C})}{${f(M.molar(M.ETHENE))}} \times 100 = ${M.PCT_C.toFixed(1)}\%`)}</div>
      <p><b>Formula empirik</b> memberikan nisbah bilangan bulat teringkas bagi atom. Etena dan siklopropana, C<sub>3</sub>H<sub>6</sub>, kedua-duanya terurai menjadi unit CH<sub>2</sub>, jadi kedua-duanya mempunyai formula empirik CH<sub>2</sub> dan peratus jisim yang sama, ${M.PCT_C.toFixed(1)}% C dan ${pctH.toFixed(1)}% H. Data jisim sahaja menemui formula empirik, bukan formula molekul.</p>
      <p>Daripada peratus jisim kembali kepada formula: ambil 100 g, jadi setiap peratus ialah gram; tukar kepada mol; bahagi dengan yang terkecil. Satu sebatian ialah ${M.EX3.pct.C}% C, ${M.EX3.pct.H}% H dan ${M.EX3.pct.O}% O:</p>
      <table class="data">
        <tr><th></th><th>gram</th><th>mol</th><th>÷ terkecil</th></tr>
        ${Object.entries(M.EX3.pct).map(([el, p]) => `<tr><th>${el}</th><td>${p}</td><td>${p} / ${A[el]} = ${M.EX3.mol[el].toFixed(3)}</td><td>${(M.EX3.mol[el] / M.EX3.min).toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>Nisbahnya ialah 1 : 2 : 1, jadi formula empiriknya ialah CH<sub>2</sub>O. Glukosa, C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>, mempunyai komposisi ini.</p>`,
    cam: { target: [ST.comp + 0.6, 0.3, 0], az: 8, el: 8, dist: 26 }, lit: 'massbar', look: {}, scene: 'comp',
    fig: "Dua sebatian, satu formula empirik",
  },
  {
    kicker: '1.4', title: "Campuran berbeza-beza", sub: "komposisi campuran",
    body: `
      <p class="lede"><b>Campuran</b> ialah dua atau lebih bahan yang tidak bergabung secara kimia. Tidak seperti sebatian tulen, komposisinya boleh berbeza antara satu sampel dengan sampel yang lain.</p>
      <p>Sampel dalam rajah ialah campuran natrium klorida dan kalium klorida. Setiap garam tulen mempunyai peratusan klorin mengikut jisim yang tetap:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{NaCl:}\ \frac{${A.Cl}}{${f(M.NACL)}} &= ${M.CL_NACL.toFixed(2)}\%\ \text{Cl} \\ \text{KCl:}\ \frac{${A.Cl}}{${f(M.KCL)}} &= ${M.CL_KCL.toFixed(2)}\%\ \text{Cl}\end{aligned}`)}</div>
      <p>Apabila campuran berubah, peratusan klorin bergerak sepanjang garis lurus antara kedua-dua nilai itu. Jika <i>x</i> ialah pecahan jisim NaCl:</p>
      <div class="eq">${tex(String.raw`\%\,\text{Cl} = ${M.CL_NACL.toFixed(2)}\,x + ${M.CL_KCL.toFixed(2)}\,(1 - x)`)}</div>
      <p>Analisis unsur menggunakan cara yang bertentangan. Sebuah sampel didapati mengandungi ${f(M.EX4.pctCl, 1)}% Cl mengikut jisim. Maka</p>
      <div class="eq">${tex(String.raw`x = \frac{${f(M.EX4.pctCl, 1)} - ${M.CL_KCL.toFixed(2)}}{${M.CL_NACL.toFixed(2)} - ${M.CL_KCL.toFixed(2)}} = ${M.EX4.x.toFixed(3)}`)}</div>
      <p>jadi sampel itu mengandungi ${f(100 * M.EX4.x, 1)}% NaCl mengikut jisim. Penaakulan yang sama digunakan untuk mencari kemurnian sampel: jika bendasing tidak mengandungi unsur yang diukur, bendasing itu menurunkan peratus jisim unsur tersebut kepada nilai di bawah nilai sebatian tulen.</p>`,
    cam: { target: [ST.mix - 0.3, 0.2, 0], az: 0, el: 4, dist: 37 }, lit: 'clLine', look: {}, scene: 'mix',
    fig: "Campuran yang komposisinya berubah",
  },
  {
    kicker: '1.5', title: "Elektron dalam petala", sub: "Hukum Coulomb dan konfigurasi elektron",
    body: `
      <p class="lede">Atom ialah nukleus positif yang kecil dan tumpat dengan elektron negatif di sekelilingnya. Nombor atom <i>Z</i> ialah bilangan proton, dan dalam atom neutral ia juga ialah bilangan elektron.</p>
      <p>Apa yang memegang elektron ialah tarikan elektrostatiknya kepada nukleus. <b>Hukum Coulomb</b> menyatakan bahawa daya antara dua cas bertambah dengan cas itu dan berkurang dengan kuasa dua jarak antara keduanya:</p>
      <div class="eq">${tex(String.raw`F \propto \frac{q_1 q_2}{r^2}`)}</div>
      <p>Jadi elektron dipegang lebih kuat, dan memerlukan lebih banyak tenaga untuk dikeluarkan, apabila nukleus mempunyai lebih banyak proton atau apabila elektron lebih dekat dengannya.</p>
      <p>Elektron menempati <b>petala</b> (<i>n</i> = 1, 2, 3, …) pada jarak yang semakin jauh, dan setiap petala mempunyai <b>subpetala</b>: s memuatkan 2 elektron, p memuatkan 6. Elektron mengisi subpetala bertenaga paling rendah dahulu (<b>prinsip aufbau</b>), mengikut urutan 1s, 2s, 2p, 3s, 3p, 4s. Gambar rajah orbital di sebelah kanan menunjukkan setiap orbital sebagai kotak yang memuatkan paling banyak dua elektron berspin bertentangan. Hasilnya ialah <b>konfigurasi elektron</b>:</p>
      <table class="data">
        ${[7, 11, 17, 20].map(z => `<tr><th>${M.SYM[z]} (<i>Z</i> = ${z})</th><td>${M.configText(z)}</td></tr>`).join('')}
      </table>
      <p>Petala dalam yang telah penuh ialah <b>elektron teras</b>. Ia terletak antara nukleus dan elektron valens serta <b>melindungi</b> elektron valens: satu elektron 3s natrium merasai 11 protonnya sebahagiannya dibatalkan oleh 10 elektron teras, jadi ia dipegang secara longgar.</p>
      <p>Konfigurasi sesuatu ion bergantung pada bilangan elektronnya: Na<sup>+</sup> mempunyai 10 elektron, 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup>, dan Cl<sup>−</sup> mempunyai 18, iaitu konfigurasi argon.</p>`,
    cam: { target: [ST.shell + 1.1, 0, 0], az: 6, el: 6, dist: 33 }, lit: 'valence', look: {}, scene: 'shell',
    fig: "Pengisian petala dan subpetala",
  },
  {
    kicker: '1.6', title: "Mengukur petala", sub: "spektroskopi fotoelektron",
    body: `
      <p class="lede">Spektroskopi fotoelektron (PES) menguji model petala secara langsung. Foton bertenaga tinggi menyebabkan elektron tercabut daripada atom, dan tenaga yang diperlukan oleh setiap elektron untuk terlepas diukur.</p>
      <p>Tenaga itu ialah <b>tenaga pengikat</b> elektron. Tenaga foton diketahui, jadi tenaga kinetik elektron semasa ia keluar memberikan tenaga pengikat: tenaga pengikat = tenaga foton − tenaga kinetik.</p>
      <p>Elektron dalam subpetala yang sama mempunyai tenaga pengikat yang sama, jadi setiap subpetala menghasilkan satu puncak. <b>Kedudukan</b> puncak ialah tenaga pengikatnya: sekuat mana subpetala itu dipegang. <b>Ketinggiannya</b> berkadar dengan bilangan elektron di dalamnya. Silikon:</p>
      <table class="data">
        <tr><th>subpetala</th>${M.PES.Si.map(([l]) => `<td>${l}</td>`).join('')}</tr>
        <tr><th>tenaga pengikat (MJ/mol)</th>${M.PES.Si.map(([, e]) => `<td>${e}</td>`).join('')}</tr>
        <tr><th>ketinggian relatif</th>${M.PES.Si.map(([, , k]) => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>Tenaga pengikat diplot bertambah ke kiri, dan dalam rajah pada skala log supaya 178 dan 0.79 muat pada satu paksi. Lima puncak ialah lima subpetala, 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>2</sup>; jumlah ketinggian ialah ${M.SI_ELECTRONS}, iaitu nombor atom silikon.</p>
      <p>Spektrum itu mengikut hukum Coulomb. Elektron 1s paling dekat dengan nukleus dan tidak terlindung, jadi puncaknya jauh ke kiri. Subpetala yang sama berada pada tenaga pengikat yang lebih tinggi dalam unsur yang mempunyai lebih banyak proton: 1s ialah ${M.PES.Na[0][1]} MJ/mol dalam natrium dan ${M.PES.Mg[0][1]} MJ/mol dalam magnesium.</p>`,
    cam: { target: [ST.pes - 1.3, 0.1, 0], az: -4, el: 5, dist: 33 }, lit: 'spectrum', look: {}, scene: 'pes',
    fig: "Spektrum fotoelektron silikon",
  },
  {
    kicker: '1.7', title: "Trend berkala", sub: "saiz, tenaga pengionan dan keelektronegatifan",
    body: `
      <p class="lede">Merentasi kala, atom menjadi lebih kecil dan memegang elektronnya dengan lebih kuat. Menuruni kumpulan, atom menjadi lebih besar dan memegangnya dengan kurang kuat. Hukum Coulomb dan model petala menerangkan kedua-duanya.</p>
      <p><b>Merentasi kala</b>, setiap unsur mempunyai satu proton lebih banyak, tetapi elektron baharu menyertai petala yang sama. Teras tidak berubah, jadi perisai hampir tidak berubah, dan elektron valens ditarik dengan lebih kuat. <b>Menuruni kumpulan</b>, setiap unsur menambah satu petala: elektron valens lebih jauh dan dilindungi oleh lebih banyak elektron teras.</p>
      <table class="data">
        <tr><th>kala 3</th>${M.ROWS[1].map(s => `<td>${s}</td>`).join('')}</tr>
        <tr><th>jejari (pm)</th>${M.ROWS[1].map(s => `<td>${M.RADIUS[s]}</td>`).join('')}</tr>
        <tr><th><i>IE</i><sub>1</sub> (kJ/mol)</th>${M.ROWS[1].map(s => `<td>${M.IE1[M.zOf(s)]}</td>`).join('')}</tr>
      </table>
      <p><b>Jejari atom</b> berkurang merentasi kala dan bertambah menuruni kumpulan. <b>Tenaga pengionan pertama</b>, iaitu tenaga untuk mengeluarkan satu elektron daripada atom berfasa gas, berlaku sebaliknya: ia paling rendah bagi logam alkali dan paling tinggi bagi gas adi. Dua lekukan kecil, pada boron dan oksigen dalam kala 2 (aluminium dan sulfur dalam kala 3), datang daripada struktur subpetala; corak keseluruhannya ialah corak Coulomb.</p>
      <p><b>Keelektronegatifan</b>, tarikan sesuatu atom terhadap elektron dalam ikatan yang dikongsinya, mengikut tenaga pengionan: ia meningkat merentasi kala dan berkurang menuruni kumpulan, jadi fluorin ialah unsur paling elektronegatif. <b>Afiniti elektron</b>, perubahan tenaga apabila atom memperoleh elektron, juga cenderung menjadi lebih menguntungkan merentasi kala.</p>
      <p>Ion berbeza saiznya daripada atomnya: kation lebih kecil daripada atomnya kerana telah kehilangan elektron luarnya, dan anion lebih besar kerana elektron tambahannya ditolak oleh elektron lain.</p>
      `,
    cam: { target: [ST.trend, -0.5, 0], az: 0, el: 3, dist: 38 }, lit: 'radii', look: {}, scene: 'trend',
    fig: "Jejari atom dan tenaga pengionan pertama",
  },
  {
    kicker: '1.8', title: "Elektron valens membentuk ion", sub: "cas dan formula sebatian ion",
    body: `
      <p class="lede">Natrium mempunyai satu elektron valens dan klorin mempunyai tujuh. Apabila bertindak balas, natrium kehilangan elektronnya, klorin memperolehnya, dan kedua-dua ion itu saling menarik.</p>
      <p>Bagi unsur kumpulan utama, bilangan elektron valens ditentukan oleh kumpulannya, dan cas tipikal ionnya ditentukan daripada itu. Logam kehilangan elektron valensnya; bukan logam memperoleh elektron yang cukup untuk memenuhi petala valensnya. Dalam kedua-dua keadaan, ion itu mempunyai konfigurasi elektron gas adi.</p>
      <table class="data">
        <tr><th>kumpulan</th><td>1</td><td>2</td><td>13</td><td>15</td><td>16</td><td>17</td></tr>
        <tr><th>elektron valens</th><td>1</td><td>2</td><td>3</td><td>5</td><td>6</td><td>7</td></tr>
        <tr><th>ion</th><td>${ion("Na", 1)}</td><td>${ion("Mg", 2)}</td><td>${ion("Al", 3)}</td><td>${ion('N', -3)}</td><td>${ion('O', -2)}</td><td>${ion("Cl", -1)}</td></tr>
      </table>
      <p>Natrium berhenti pada +1 kerana elektron seterusnya ialah elektron teras. Tenaga pengionan pertamanya ialah ${M.IE_NA[0]} kJ/mol, tetapi tenaga pengionan keduanya ialah ${M.IE_NA[1]} kJ/mol: elektron itu berada dalam petala kedua, lebih dekat dengan nukleus dan tidak dilindungi oleh elektron 3s yang telah pergi.</p>
      <p>Tarikan antara ion juga bersifat Coulomb, dan sebatian ion tidak mempunyai cas bersih, jadi formulanya mengimbangkan cas: NaCl, MgCl<sub>2</sub>, Na<sub>2</sub>O, Al<sub>2</sub>O<sub>3</sub>. Unsur dalam kumpulan yang sama membentuk ion yang bercas sama dan oleh itu sebatian yang berbentuk sama: Na<sub>2</sub>O dan K<sub>2</sub>O, MgCl<sub>2</sub> dan CaCl<sub>2</sub>.</p>
      <p>Dalam pepejal, ion yang bercas bertentangan mengelilingi satu sama lain dalam <b>kekisi</b>: dalam natrium klorida setiap Na<sup>+</sup> mempunyai enam jiran Cl<sup>−</sup>, dan setiap Cl<sup>−</sup> mempunyai enam jiran Na<sup>+</sup>.</p>`,
    cam: { target: [ST.ionic - 0.6, 0, 0], az: 4, el: 8, dist: 31 }, lit: 'transfer', look: {}, scene: 'ionic',
    fig: "Satu elektron berpindah; dua ion saling menarik",
  },
];

const F = (x, n = 2) => f(x, n);
const shellFacts = (s, pick) => { const z = M.shellZ(s.c), sh = M.shells(z), nv = sh.findLastIndex(k => k > 0); return pick(z, sh, nv); };
export const PLATES = {
  scales: { text: "Dua penimbang. Setiap dulang tenggelam berkadar dengan jisim longgokannya, jadi dulang magnesium sentiasa tenggelam kira-kira dua kali lebih jauh.", facts: s => { const n = M.moleN(s.c); return [["setiap longgokan", `${F(n, 3)} mol`], ['carbon', `${F(n * A.C)} g`], ['magnesium', `${F(n * A.Mg)} g`]]; } },
  pileC: { text: `Atom karbon, jisim purata ${A.C} amu setiap satu. Satu mol atom itu mempunyai jisim ${A.C} g. Setiap bebola mewakili ${M.MOLE.per} mol.`, facts: s => { const n = M.moleN(s.c); return [['moles', F(n, 3)], ['atoms', n ? sci(n * M.NA) : '0'], ['mass', `${F(n * A.C)} g`]]; } },
  pileMg: { text: `Atom magnesium, jisim purata ${A.Mg} amu setiap satu, jadi ${A.Mg} g setiap mol. Bilangan atom yang sama dengan longgokan karbon, ${f(A.Mg / A.C)} kali ganda jisimnya.`, facts: s => { const n = M.moleN(s.c); return [['moles', F(n, 3)], ['mass', `${F(n * A.Mg)} g`], ["nisbah jisim Mg : C", f(A.Mg / A.C)]]; } },
  peaks: { text: "Satu puncak bagi setiap isotop magnesium. Apabila lebih banyak atom dikira, ketinggian puncak menjadi stabil pada kelimpahan isotop.", facts: s => { const n = M.msCounts(s.c), t = n[0] + n[1] + n[2]; return M.MG_ISO.map((i, k) => [`${i.A}Mg (${i.m.toFixed(3)} amu)`, t ? `${n[k]} daripada ${t} telah dikira` : '—']); } },
  avg: { text: `Garis merah ialah jisim purata atom yang telah dikira setakat ini; garis biru yang nipis ialah jisim atom relatif purata, ${M.MG_AVG.toFixed(2)} amu. Purata itu dibebankan mengikut kelimpahan, jadi ia terletak dekat ²⁴Mg.`, facts: s => { const n = M.msCounts(s.c), t = n[0] + n[1] + n[2]; return [["ion dikira", `${t}`], ["purata berjalan", t ? `${M.msAvg(n).toFixed(3)} amu` : '—'], ["jisim atom purata", `${M.MG_AVG.toFixed(3)} amu`]]; } },
  ethene: { text: "Etena, C₂H₄: dua karbon yang dihubungkan oleh ikatan ganda dua, dua hidrogen pada setiap karbon. Ia terpisah menjadi dua unit CH₂.", facts: () => [["jisim molar", `${f(M.molar(M.ETHENE))} g/mol`], ["formula empirik", 'CH₂'], ["% C", M.PCT_C.toFixed(1)]] },
  cyclo: { text: "Siklopropana, C₃H₆: gelang tiga karbon, dua hidrogen pada setiap karbon. Tiga unit CH₂: molekul yang berbeza dengan komposisi yang sama seperti etena.", facts: () => [["jisim molar", `${f(M.molar(M.CYCLO))} g/mol`], ["formula empirik", 'CH₂'], ["% C", M.PCT_C.toFixed(1)]] },
  massbar: { text: "Jisim sebatian CH₂, dipecahkan mengikut unsur. Setiap sampel etena, dan setiap sampel siklopropana, mempunyai pecahan ini: hukum perkadaran tetap.", facts: () => [['C', `${M.PCT_C.toFixed(1)} %`], ['H', `${pctH.toFixed(1)} %`], ['CH₂', `${f(M.molar({ C: 1, H: 2 }))} g/mol`]] },
  sample: { text: "Campuran unit formula NaCl (Na⁺ merah) dan KCl (K⁺ biru), masing-masing dengan Cl⁻nya. Nombor berubah-ubah: campuran tidak mempunyai komposisi tetap.", facts: s => { const k = M.mixK(s.c); return [["unit NaCl", `${k}`], ["unit KCl", `${M.MIX.units - k}`], ["NaCl mengikut jisim", `${F(100 * M.massFracNaCl(k), 1)} %`]]; } },
  clLine: { text: `Peratus Cl melawan peratus NaCl mengikut jisim: garis lurus dari KCl tulen (${M.CL_KCL.toFixed(2)} %) ke NaCl tulen (${M.CL_NACL.toFixed(2)} %). Titik merah ialah sampel itu.`, facts: s => { const x = M.massFracNaCl(M.mixK(s.c)); return [["NaCl mengikut jisim", `${F(100 * x, 1)} %`], ["Cl mengikut jisim", `${F(M.pctCl(x))} %`]]; } },
  nucleus: { text: "Proton (merah) dan neutron, terkumpul dalam nukleus selebar kira-kira 10⁻¹⁵ m, jauh lebih kecil daripada atom. Cas proton itulah yang memegang elektron.", facts: s => { const z = M.shellZ(s.c); return [['element', M.SYM[z]], ['protons', `${z}`], ["neutron (isotop paling lazim)", `${M.NEUTRONS[z]}`]]; } },
  core: { text: "Elektron teras memenuhi petala dalam. Elektron ini terletak di antara nukleus dengan elektron valens dan melindungi elektron valens daripada sebahagian cas nukleus.", facts: s => shellFacts(s, (z, sh, nv) => [["elektron teras", `${sh.slice(0, nv).reduce((a, b) => a + b, 0)}`], ["petala terisi", `${nv}`]]) },
  valence: { text: "Elektron valens berada dalam petala terluar yang terisi. Elektron ini paling jauh dari nukleus dan dilindungi oleh teras, jadi paling mudah disingkirkan, dan terlibat dalam pengikatan.", facts: s => shellFacts(s, (z, sh, nv) => [['element', `${M.SYM[z]} (Z = ${z})`], ["petala valens", `n = ${nv + 1}`], ["elektron valens", `${sh[nv]}`]]) },
  orbitals: { text: "Setiap kotak ialah satu orbital yang memuatkan dua elektron berspin bertentangan. Subpetala diisi mengikut tertib tenaga; dalam subpetala p, elektron menyebar satu setiap kotak sebelum berpasangan.", facts: s => { const z = M.shellZ(s.c); return [['electrons', `${z}`], ['configuration', M.configText(z).replace(/<sup>(\d+)<\/sup>/g, (_, d) => d.replace(/\d/g, x => '⁰¹²³⁴⁵⁶⁷⁸⁹'[x]))]]; } },
  siatom: { text: "Satu atom silikon: 14 elektron dalam tiga petala, 1s² 2s² 2p⁶ 3s² 3p². Setiap foton yang menghentamnya menyingkirkan satu elektron.", facts: () => [['configuration', "1s² 2s² 2p⁶ 3s² 3p²"], ["elektron valens", '4']] },
  photo: { text: "Foton bertenaga diketahui (merah) masuk; elektron (biru) keluar. Setiap elektron keluar dengan tenaga foton tolak tenaga pengikatannya, jadi elektron yang perlahan terikat kuat.", facts: s => { const n = M.pesCounts(s.c); return [["elektron dikesan", `${n.reduce((a, b) => a + b, 0)} of ${M.PES_SEQ.length}`]]; } },
  spectrum: { text: "Spektrum fotoelektron: satu puncak bagi setiap subpetala. Dari kiri ke kanan: 1s, 2s, 2p, 3s, 3p. Puncak 2p ialah tiga kali ganda yang lain: enam elektron berbanding dua.", facts: s => { const n = M.pesCounts(s.c); return M.PES.Si.map(([l, e], i) => [`${l}, ${e} MJ/mol`, F(n[i] / M.PES_RUN.atoms, 1)]); } },
  radii: { text: "Atom mengikut skala jejari kovalen: kala 2 dan 3 merentas, kalium dan kalsium di bawah. Setiap atom mengecil merentasi barisnya dan membesar menuruni setiap lajur.", facts: s => { const e = M.WALK[M.trendI(s.c)]; return [['element', e], ['radius', `${M.RADIUS[e]} pm`], ["elektron valens", `${M.valence(e)}`], ["petala valens", `n = ${M.ROW_OF(e)}`]]; } },
  ieplot: { text: "Tenaga pengionan pertama melawan nombor atom. Puncak pada gas adi, lembah pada logam alkali, bentuk gigi gergaji yang meningkat merentasi setiap kala.", facts: s => { const e = M.WALK[M.trendI(s.c)]; return [['element', e], ['IE₁', `${M.IE1[M.zOf(e)]} kJ/mol`]]; } },
  na: { text: `Natrium, 2, 8, 1. Ia kehilangan satu elektron 3s (${M.IE_NA[0]} kJ/mol) dan menjadi Na⁺, dengan konfigurasi neon dan satu petala kurang, jadi lebih kecil.`, facts: () => [["jejari atom", `${M.RADIUS.Na} pm`], ["jejari Na⁺", `${M.ION_R.Na} pm`]] },
  cl: { text: "Klorin, 2, 8, 7. Ia menerima satu elektron untuk memenuhi petala ketiganya dan menjadi Cl⁻, dengan konfigurasi argon; elektron tambahan menjadikannya lebih besar.", facts: () => [["jejari atom", `${M.RADIUS.Cl} pm`], ["jejari Cl⁻", `${M.ION_R.Cl} pm`]] },
  transfer: { text: "Elektron yang berpindah: elektron 3s natrium, yang terikat longgar. Ia berakhir dalam petala ketiga klorin dan melengkapkannya kepada lapan.", facts: s => { const t = M.ionicT(s.c); return [['stage', t < 2 ? "pada natrium" : t < 4 ? 'crossing' : t < 5 ? "pada klorin" : "ion saling menarik"]]; } },
  lattice: { text: "Natrium klorida pepejal: Na⁺ (merah) dan Cl⁻ berselang-seli dalam tiga arah, setiap ion mempunyai enam jiran bercas bertentangan. Formula NaCl ialah nisbah 1 : 1.", facts: () => [['ratio', "Na⁺ : Cl⁻ = 1 : 1"], ["jiran bagi setiap ion", '6']] },
};
export const PRACTICE = {};   // the paid questions are in problems/atoms.mjs

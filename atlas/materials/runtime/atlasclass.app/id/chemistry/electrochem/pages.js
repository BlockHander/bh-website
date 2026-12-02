// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';
const sup = n => String(n).replace(/[0-9]/g, ch => '⁰¹²³⁴⁵⁶⁷⁸⁹'[ch]);   // plain-text exponent

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sg = (x, n = 1) => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const ts = (x, n = 1) => (x < 0 ? '-' : '+') + Math.abs(x).toFixed(n);
const C = M.CACO3, W = M.WATER;
const eHalf = h => `${h.ion} + ${h.n > 1 ? h.n : ''}e<sup>−</sup> → ${h.metal || h.key}`;

export const PAGES = [
  {
    kicker: "Bab 9", title: "Termodinamika dan elektrokimia", sub: "ke arah mana reaksi berjalan, dan kerja yang dapat dilakukannya",
    body: `
      <p class="lede">Ada reaksi yang berjalan dengan sendirinya dan ada yang tidak. Dua besaran menentukannya: energi yang dilepaskan reaksi sebagai kalor, dan seberapa besar reaksi menyebarkan materi dan energi.</p>
      <p>Pada gambar, seng memberikan elektron kepada ion tembaga. Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu berjalan dengan sendirinya, sehingga dapat dibagi dua: seng melepaskan elektron di satu gelas kimia, ion tembaga menerimanya di gelas lain, dan elektron (merah) dibuat mengalir melalui kawat. Di sana elektron dapat melakukan kerja: menyalakan lampu, menjalankan ponsel. Voltmeter menunjukkan dorongannya, ${f(M.E_ZNCU)} V.</p>
      <p>Bab ini mengukur penyebaran itu, yaitu <b>entropi</b>; menggabungkannya dengan entalpi menjadi <b>energi bebas Gibbs</b>, yang menyatakan apakah suatu proses spontan; menghubungkan energi bebas dengan tetapan kesetimbangan; lalu dengan tegangan sel, baik pada kondisi standar maupun tidak. Bab ini diakhiri dengan kebalikannya: mengalirkan arus untuk menjalankan reaksi yang tidak berjalan sendiri.</p>
    `,
    cam: { target: [ST.cell, 0.9, 0], az: 18, el: 10, dist: 31 }, lit: 'electrons', look: {}, scene: 'cell',
    fig: "Sel galvani seng–tembaga",
  },
  {
    kicker: '9.1', title: "Entropi", sub: "penyebaran materi dan energi",
    body: `
      <p class="lede"><b>Entropi</b>, <i>S</i>, mengukur seberapa tersebar materi dan energi suatu sistem: berapa banyak cara, yang disebut <b>mikrokeadaan</b>, partikel dan energinya dapat disusun dengan energi total yang sama.</p>
      <p>Biarkan ${M.NGAS} partikel gas di kiri bawah mengisi volume dua kali lipat. Setiap partikel kini memiliki dua kali lebih banyak tempat, sehingga ada 2<sup>${M.NGAS}</sup> = ${M.WAYS.toLocaleString('en-US')} kali lebih banyak susunan. Peluang menemukan seluruh ${M.NGAS} partikel kembali di separuh kiri pada suatu saat adalah 1 banding ${M.WAYS.toLocaleString('en-US')}. Gas menyebar karena susunan yang tersebar jauh lebih banyak daripada yang mengumpul.</p>
      <p>Entropi meningkat ketika</p>
      <table class="data">
        <tr><th>perubahan</th><th>alasan</th></tr>
        <tr><td>padat → cair → gas</td><td>partikel memperoleh kebebasan bergerak: <i>S</i>(s) &lt; <i>S</i>(l) &lt; <i>S</i>(g)</td></tr>
        <tr><td>gas memuai</td><td>volume untuk menyebar lebih besar</td></tr>
        <tr><td>suhu naik</td><td>energi kinetik partikel tersebar lebih lebar</td></tr>
        <tr><td>reaksi menghasilkan lebih banyak mol gas</td><td>partikel gas paling tersebar</td></tr>
      </table>
      <p>Jadi CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g) memiliki Δ<i>S</i> &gt; 0 (gas dari padatan), dan N<sub>2</sub>(g) + 3H<sub>2</sub>(g) → 2NH<sub>3</sub>(g) memiliki Δ<i>S</i> &lt; 0 (4 mol gas menjadi 2).</p>
    `,
    cam: { target: [ST.spread, -0.1, 0], az: 14, el: 10, dist: 27 }, lit: 'gasfull', look: {}, scene: 'spread',
    fig: "Ruang lebih luas, susunan lebih banyak",
  },
  {
    kicker: '9.2', title: "Entropi mutlak dan perubahan entropi", sub: "ΔS° = ΣS°(produk) − ΣS°(pereaksi)",
    body: `
      <p class="lede">Kristal sempurna pada 0 K memiliki satu susunan dan entropi nol. Setiap zat di atas 0 K memiliki <b>entropi molar standar</b> positif, <i>S</i>°, dalam J/(mol·K).</p>
      <p>Titik merah mengikuti air saat menghangat. <i>S</i>° naik tetap di dalam setiap fase dan melonjak pada setiap perubahan fase: sebesar Δ<i>S</i><sub>lebur</sub> = Δ<i>H</i><sub>lebur</sub>/<i>T</i> = ${(W.Hfus / 1000).toFixed(2)} kJ ÷ ${W.tm.toFixed(0)} K = ${M.dSfus.toFixed(1)} J/(mol·K) saat melebur, dan sebesar ${M.dSvap.toFixed(1)} J/(mol·K) saat mendidih. Pendidihan menyebarkan partikel jauh lebih banyak daripada peleburan.</p>
      <p>Tidak seperti Δ<i>H</i><sub>f</sub>°, <i>S</i>° suatu unsur tidak sama dengan nol. Dengan tabel ini, perubahan entropi reaksi adalah produk dikurangi reaktan, masing-masing dikali koefisiennya:</p>
      <table class="data">
        <tr><th></th><th>N<sub>2</sub>(g)</th><th>H<sub>2</sub>(g)</th><th>NH<sub>3</sub>(g)</th></tr>
        <tr><th><i>S</i>° (J/mol·K)</th><td>${M.S0.N2}</td><td>${M.S0.H2}</td><td>${M.S0.NH3}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta S^\circ &= 2(${M.S0.NH3}) \\ &\quad - [${M.S0.N2} + 3(${M.S0.H2})] \\ &= ${M.SP.toFixed(1)} - ${M.SR.toFixed(1)} \\ &= ${t(M.DS_NH3, 1)}\ \text{J/K}\end{aligned}`)}</div>
      <p>Negatif, seperti yang diperkirakan pada 9.1: empat mol gas menjadi dua.</p>
    `,
    cam: { target: [ST.abs + 0.3, -0.45, 0], az: -6, el: 4, dist: 39 }, lit: 'scurve', look: {}, scene: 'abs',
    fig: "Entropi air, 0 sampai 600 K",
  },
  {
    kicker: '9.3', title: "Energi bebas Gibbs", sub: "ΔG° = ΔH° − TΔS°",
    body: `
      <p class="lede">Suatu proses <b>berlangsung spontan secara termodinamika</b> jika Δ<i>G</i>° &lt; 0, dengan perubahan <b>energi bebas Gibbs</b> yang menggabungkan kedua pendorong:</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = \Delta H^\circ - T\,\Delta S^\circ`)}</div>
      <p>Pelepasan kalor (Δ<i>H</i>° &lt; 0) dan penyebaran (Δ<i>S</i>° &gt; 0) sama-sama membuat Δ<i>G</i>° negatif. Suhu menentukan seberapa besar pengaruh suku entropi:</p>
      <table class="data">
        <tr><th>Δ<i>H</i>°</th><th>Δ<i>S</i>°</th><th>spontan</th></tr>
        <tr><td>−</td><td>+</td><td>pada semua <i>T</i></td></tr>
        <tr><td>+</td><td>−</td><td>pada tidak ada <i>T</i></td></tr>
        <tr><td>−</td><td>−</td><td>pada <i>T</i> rendah</td></tr>
        <tr><td>+</td><td>+</td><td>pada <i>T</i> tinggi</td></tr>
      </table>
      <p><b>Contoh.</b> Batu kapur, CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g), memiliki Δ<i>H</i>° = ${sg(M.DH)} kJ dan Δ<i>S</i>° = ${sg(M.DS)} J/K. Ubah J ke kJ terlebih dahulu. Pada 298 K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= ${M.DH.toFixed(1)} - (298)(${(M.DS / 1000).toFixed(4)}) \\ &= ${ts(M.dG(298))}\ \text{kJ}\end{aligned}`)}</div><p>Positif: tidak spontan pada 298 K.</p>
      <p>Reaksi menjadi spontan di atas suhu saat Δ<i>G</i>° = 0, yaitu <i>T</i> = Δ<i>H</i>°/Δ<i>S</i>° = ${M.TX.toFixed(0)} K, dengan anggapan Δ<i>H</i>° dan Δ<i>S</i>° tidak banyak berubah terhadap <i>T</i>. Itulah sebabnya tungku kapur bekerja pada suhu tinggi. Δ<i>G</i>° juga dapat diperoleh dari tabel: Δ<i>G</i>°<sub>rxn</sub> = ΣΔ<i>G</i><sub>f</sub>°(produk) − ΣΔ<i>G</i><sub>f</sub>°(pereaksi).</p>`,
    cam: { target: [ST.gibbs, 0, 0], az: -6, el: 3, dist: 29 }, lit: 'dgline', look: {}, scene: 'gibbs',
    fig: "ΔG° terhadap suhu",
  },
  {
    kicker: '9.4', title: "Kendali termodinamika dan kinetika", sub: "berlangsung spontan tidak sama dengan cepat",
    body: `
      <p class="lede">Δ<i>G</i>° menunjukkan apakah suatu proses dapat berlangsung, bukan seberapa cepat. Proses yang spontan tetapi tidak terjadi pada laju yang terukur berada di bawah <b>kendali kinetik</b>: energi aktivasinya terlalu tinggi.</p>
      <p>Pada gambar, produk berada di bawah pereaksi, sehingga Δ<i>G</i>° &lt; 0. Namun pereaksi merah hanya bergoyang di lembahnya dan tidak pernah mencapai puncak penghalang: pada suhu ini hampir tidak ada tumbukan yang berenergi <i>E</i><sub>a</sub>. Pada lintasan berkatalis (biru), penghalangnya lebih rendah dan reaksi berjalan. Katalis hanya mengubah laju; Δ<i>G</i>° dan <i>K</i> sama pada kedua lintasan.</p>
      <p><b>Contoh.</b> Perubahan intan menjadi grafit memiliki Δ<i>G</i>° = ${f(M.DIAMOND.dG, 1)} kJ/mol, namun intan tetap awet. Campuran metana dan oksigen stabil selama bertahun-tahun, meskipun pembakaran sangat spontan, sampai percikan api memberikan energi aktivasi.</p>
      <p>Kebalikannya tidak berlaku: proses dengan Δ<i>G</i>° &gt; 0 tidak dapat dibuat berlangsung oleh katalis. Proses itu memerlukan energi dari luar (9.7).</p>`,
    cam: { target: [ST.kin, -0.95, 0], az: -6, el: 3, dist: 28 }, lit: 'uncat', look: {}, scene: 'kin',
    fig: "Spontan, tetapi tertahan",
  },
  {
    kicker: '9.5', title: "Energi bebas dan kesetimbangan", sub: "ΔG° = −RT ln K",
    body: `
      <p class="lede">Campuran reaksi bergerak menurun dalam <i>G</i> hingga mencapai minimum: campuran kesetimbangan. Δ<i>G</i>° menentukan letak minimum itu.</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = -RT \ln K`)}</div>
      <table class="data">
        <tr><th>Δ<i>G</i>°</th><th><i>K</i></th><th>pada kesetimbangan</th></tr>
        <tr><td>&lt; 0</td><td>&gt; 1</td><td>sebagian besar produk</td></tr>
        <tr><td>= 0</td><td>= 1</td><td>jumlah sebanding</td></tr>
        <tr><td>&gt; 0</td><td>&lt; 1</td><td>sebagian besar pereaksi</td></tr>
      </table>
      <p>Pada gambar, saat Δ<i>G</i>° untuk A ⇌ B diubah-ubah, minimum (hitam) bergeser antara semua A dan semua B. Pada 298 K, <i>RT</i> = ${(M.RT / 1000).toFixed(2)} kJ/mol, sehingga <i>K</i> berubah sepuluh kali lipat untuk setiap ${(M.RT * Math.LN10 / 1000).toFixed(1)} kJ/mol Δ<i>G</i>°. Δ<i>G</i>° beberapa kJ memberi <i>K</i> mendekati 1; puluhan kJ memberi <i>K</i> yang jauh dari 1.</p>
      <p><b>Contoh.</b> N<sub>2</sub>O<sub>4</sub>(g) ⇌ 2NO<sub>2</sub>(g), Δ<i>G</i>° = ${sg(M.N2O4.dG)} kJ/mol. Karena <i>R</i> dalam J, Δ<i>G</i>° harus dalam J:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K &= e^{-\Delta G^\circ/RT} = e^{-${(M.N2O4.dG * 1000).toFixed(0)}/(8.314)(298)} \\ &= ${M.K_N2O4.toFixed(3)}\end{aligned}`)}</div>
      <p>Δ<i>G</i>° menentukan <i>K</i>; Δ<i>G</i> (tanpa tanda derajat) bergantung pada keadaan campuran saat ini. Jika <i>Q</i> &lt; <i>K</i>, Δ<i>G</i> &lt; 0 dan reaksi maju berjalan; pada kesetimbangan, <i>Q</i> = <i>K</i> dan Δ<i>G</i> = 0.</p>`,
    cam: { target: [ST.equil, -0.9, 0], az: -6, el: 3, dist: 35 }, lit: 'gcurve', look: {}, scene: 'equil',
    fig: "Minimum G adalah kesetimbangan",
  },
  {
    kicker: '9.6', title: "Energi bebas pelarutan", sub: "mengapa sebagian garam larut dan sebagian tidak",
    body: `
      <p class="lede">Pelarutan adalah proses seperti yang lain: spontan jika Δ<i>G</i>° &lt; 0, dan entalpi serta entropi sama-sama berperan.</p>
      <p><b>Entalpi.</b> Memisahkan ion-ion kisi, dan mendorong molekul air saling menjauh, memerlukan energi. Molekul air yang berkumpul di sekitar setiap ion (tarikan ion–dipol) melepaskan energi. Keduanya hampir sama besar, sehingga Δ<i>H</i>° pelarutan bisa kecil dan bertanda apa saja, serta sulit diperkirakan.</p>
      <p><b>Entropi.</b> Ion yang meninggalkan kristal teratur menuju seluruh larutan menaikkan entropi. Tetapi setiap ion menahan kulit molekul air di tempatnya, yang menurunkan entropi, paling besar untuk ion kecil bermuatan tinggi. Δ<i>S</i>° bersihnya juga bisa bertanda apa saja.</p>
      <p><b>Contoh.</b> NaCl(s) → Na<sup>+</sup>(aq) + Cl<sup>−</sup>(aq):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= ${ts(M.NACL.dH)} - (298)(${(M.NACL.dS / 1000).toFixed(4)}) \\ &= ${ts(M.NACL.dH)} - ${M.NACL_TDS.toFixed(1)} = ${ts(M.NACL_DG)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Pelarutan garam sedikit endotermik; kenaikan entropi membuatnya spontan. Pada gambar, larutan jenuh: ion meninggalkan kisi dan kembali dengan laju yang sama.</p>`,
    cam: { target: [ST.diss, 0.0, 0], az: 18, el: 12, dist: 26 }, lit: 'hydrated', look: {}, scene: 'diss',
    fig: "Garam larut dalam air",
  },
  {
    kicker: '9.7', title: "Reaksi berpasangan", sub: "reaksi spontan dapat menggerakkan reaksi yang tidak spontan",
    body: `
      <p class="lede">Reaksi dengan Δ<i>G</i>° &gt; 0 dapat dibuat berlangsung dengan mengkopelkannya pada reaksi yang Δ<i>G</i>°-nya negatif lebih besar, melalui zat antara yang sama. Energi bebas reaksi-reaksi yang dijumlahkan ikut dijumlahkan.</p>
      <p>Tembaga dapat diekstraksi dari Cu<sub>2</sub>S, tetapi tidak hanya dengan memanaskannya:</p>
      <table class="data">
        <tr><th>reaksi</th><th>Δ<i>G</i>° (kJ)</th></tr>
        <tr><td>Cu<sub>2</sub>S(s) → 2Cu(s) + S(s)</td><td>${sg(M.COUPLE.up)}</td></tr>
        <tr><td>S(s) + O<sub>2</sub>(g) → SO<sub>2</sub>(g)</td><td>${sg(M.COUPLE.down)}</td></tr>
        <tr><th>Cu<sub>2</sub>S(s) + O<sub>2</sub>(g) → 2Cu(s) + SO<sub>2</sub>(g)</th><th>${sg(M.COUPLE_NET)}</th></tr>
      </table>
      <p>Belerang, yang dihasilkan pada langkah pertama dan dipakai pada langkah kedua, adalah zat antara yang sama; ia saling menghilangkan saat reaksi dijumlahkan. Reaksi keseluruhan bersifat spontan. Karena <i>K</i> = <i>e</i><sup>−Δ<i>G</i>°/<i>RT</i></sup>, menjumlahkan nilai Δ<i>G</i>° berarti mengalikan nilai <i>K</i>.</p>
      <p>Sel hidup mengkopel dengan cara yang sama: pembentukan glutamin dari glutamat (Δ<i>G</i>° ≈ ${sg(M.ATP.glu)} kJ/mol) dipasangkan dengan hidrolisis ATP (${sg(M.ATP.atp)}), sehingga totalnya ${sg(M.ATP.glu + M.ATP.atp)}. Sumber energi dari luar juga dapat menggerakkan proses yang tidak spontan: cahaya pada fotosintesis, arus listrik pada elektrolisis (9.11).</p>`,
    cam: { target: [ST.couple, -1.2, 0], az: -6, el: 3, dist: 28 }, lit: 'downhill', look: {}, scene: 'couple',
    fig: "Mendaki, dibayar oleh menurun",
  },
  {
    kicker: '9.8', title: "Sel galvani dan sel elektrolisis", sub: "reaksi redoks yang dipisah menjadi dua",
    body: `
      <p class="lede">Dalam sel elektrokimia, oksidasi dan reduksi terjadi pada elektrode yang terpisah, dan elektron berpindah di antara keduanya melalui kawat.</p>
      <p><b>Oksidasi</b> (pelepasan elektron) terjadi di <b>anode</b>; <b>reduksi</b> (penangkapan elektron) di <b>katode</b>. Pada kawat luar, elektron selalu mengalir dari anode ke katode.</p>
      <p>Pada sel <b>galvani</b> (volta) ini reaksinya spontan, sehingga berjalan dengan sendirinya dan menghasilkan kerja listrik:</p>
      <table class="data">
        <tr><td>anode (seng)</td><td>Zn(s) → Zn<sup>2+</sup>(aq) + 2e<sup>−</sup></td><td>elektrode kehilangan massa</td></tr>
        <tr><td>katode (tembaga)</td><td>Cu<sup>2+</sup>(aq) + 2e<sup>−</sup> → Cu(s)</td><td>tembaga mengendap; warna biru memudar</td></tr>
      </table>
      <p>Tanpa <b>jembatan garam</b>, muatan akan menumpuk (ion positif di gelas anode, terlalu sedikit di gelas katode) dan arus langsung berhenti. Ion-ion jembatan bergerak untuk menyeimbangkannya: anion (NO<sub>3</sub><sup>−</sup>) menuju anode, kation (K<sup>+</sup>) menuju katode.</p>
      <p>Pada sel <b>elektrolisis</b>, sumber luar memaksa reaksi yang tidak spontan berlangsung (9.11). Namanya tetap bermakna sama, oksidasi di anode, tetapi tandanya berbalik: pada sel galvani anode adalah elektrode negatif; pada sel elektrolisis anode dihubungkan ke kutub positif.</p>`,
    cam: { target: [ST.cell, 0.8, 0], az: 8, el: 8, dist: 30 }, lit: 'anode', look: {}, scene: 'cell',
    fig: "Oksidasi di sini, reduksi di sana",
  },
  {
    kicker: '9.9', title: "Potensial sel dan energi bebas", sub: "ΔG° = −nFE°",
    body: `
      <p class="lede">Potensial standar sel adalah seberapa kuat setengah reaksi katode menarik elektron, dikurangi seberapa kuat setengah reaksi anode menariknya:</p>
      <div class="eq">${tex(String.raw`E^\circ_\text{cell} = E^\circ_\text{cathode} - E^\circ_\text{anode}`)}</div>
      <p>Keduanya diambil dari tabel potensial <b>reduksi</b> standar. Yang lebih tinggi direduksi; yang lebih rendah menjadi anode, dan setengah reaksinya berjalan terbalik. Potensial tidak dikalikan ketika setengah reaksi dikalikan: potensial adalah sifat zat, bukan bergantung pada banyaknya zat.</p>
      <p><i>E</i>°<sub>sel</sub> yang positif berarti reaksi spontan, yaitu sel galvani:</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = -nFE^\circ`)}</div>
      <p>dengan <i>n</i> mol elektron yang berpindah dan <i>F</i> = ${M.F.toLocaleString('en-US')} C/mol e<sup>−</sup>, muatan satu mol elektron.</p>
      <p><b>Contoh.</b> Zn | Cu: <i>E</i>° = ${f(M.half('Cu').E)} − (${f(M.half('Zn').E)}) = ${f(M.E_ZNCU)} V, <i>n</i> = 2.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= -(2)(${M.F})(${f(M.E_ZNCU)}) \\ &= ${t(M.DG_ZNCU * 1000, 0)}\ \text{J} = ${t(M.DG_ZNCU, 0)}\ \text{kJ}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>E</i>°</th><th>Δ<i>G</i>°</th><th><i>K</i></th><th>sel</th></tr>
        <tr><td>&gt; 0</td><td>&lt; 0</td><td>&gt; 1</td><td>galvani</td></tr>
        <tr><td>&lt; 0</td><td>&gt; 0</td><td>&lt; 1</td><td>perlu sumber luar: elektrolisis</td></tr>
      </table>`,
    cam: { target: [ST.ladder + 0.2, -0.45, 0], az: -6, el: 3, dist: 30 }, lit: 'ecell', look: {}, scene: 'ladder',
    fig: "Potensial reduksi standar",
  },
  {
    kicker: '9.10', title: "Potensial sel pada kondisi tidak standar", sub: "baterai melemah",
    body: `
      <p class="lede"><i>E</i>° adalah potensial pada 1 M dan 1 atm. Di luar kondisi itu, potensial sel bergantung pada hasil bagi reaksi, menurut <b>persamaan Nernst</b>:</p>
      <div class="eq">${tex(String.raw`E = E^\circ - \frac{RT}{nF}\ln Q`)}</div>
      <p>Untuk Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu, <i>Q</i> = [Zn<sup>2+</sup>]/[Cu<sup>2+</sup>]. Gunakan asas Le Chatelier: lebih banyak pereaksi (<i>Q</i> &lt; 1) mendorong lebih kuat, <i>E</i> &gt; <i>E</i>°; lebih banyak produk (<i>Q</i> &gt; 1), <i>E</i> &lt; <i>E</i>°.</p>
      <p><b>Contoh.</b> [Zn<sup>2+</sup>] = ${M.NEX.zn.toFixed(2)} M, [Cu<sup>2+</sup>] = ${M.NEX.cu.toFixed(1)} M, sehingga <i>Q</i> = ${M.NEX.zn / M.NEX.cu}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= ${f(M.E_ZNCU)} - \frac{(8.314)(298)}{(2)(${M.F})}\ln ${M.NEX.zn / M.NEX.cu} \\ &= ${f(M.E_NEX, 3)}\ \text{V}\end{aligned}`)}</div>
      <p>Saat sel bekerja, Zn<sup>2+</sup> menumpuk dan Cu<sup>2+</sup> habis, sehingga <i>Q</i> naik dan <i>E</i> turun. Titik merah mengikuti sel yang dimulai dari [Zn<sup>2+</sup>] = ${M.NERNST.zn0} M. Ketika <i>Q</i> mencapai <i>K</i>, <i>E</i> = 0 dan Δ<i>G</i> = 0: sel berada pada kesetimbangan, yaitu baterai yang habis.</p>
      <p><b>Sel konsentrasi</b> memiliki setengah reaksi yang sama di kedua sisi, sehingga <i>E</i>° = 0, tetapi tetap menghasilkan tegangan jika konsentrasinya berbeda. Sisi yang encer adalah anode: oksidasi di sana membuat ion-ionnya lebih pekat, dan sel bekerja sampai kedua konsentrasi sama.</p>
    `,
    cam: { target: [ST.nernst - 0.4, -0.2, 0], az: -6, el: 3, dist: 29 }, lit: 'nline', look: {}, scene: 'nernst',
    fig: "E turun saat Q naik menuju K",
  },
  {
    kicker: '9.11', title: "Elektrolisis dan hukum Faraday", sub: "menghitung elektron dengan amperemeter dan jam",
    body: `
      <p class="lede">Pada <b>elektrolisis</b>, sumber listrik luar mendorong elektron melalui sel ke arah yang berlawanan dengan reaksinya, sehingga menjalankan reaksi dengan Δ<i>G</i>° &gt; 0. Sumber itu harus memberikan setidaknya sebesar <i>E</i>°<sub>sel</sub>, dalam praktiknya lebih.</p>
      <p>Pada gambar, baterai menarik elektron dari elektrode kiri, yaitu anode, tempat tembaga dioksidasi menjadi Cu<sup>2+</sup>, lalu mendorongnya ke elektrode kanan, yaitu katode, tempat Cu<sup>2+</sup> direduksi dan melapisi permukaan. Tembaga dimurnikan dan benda disepuh dengan cara ini.</p>
      <p>Muatan adalah arus kali waktu, <i>q</i> = <i>It</i>, dan setiap mol elektron membawa <i>F</i> coulomb. Kemudian koefisien setengah reaksi mengubah mol elektron menjadi mol produk.</p>
      <p><b>Contoh.</b> ${M.CU.I.toFixed(2)} A selama ${M.CU.min.toFixed(1)} menit melalui Cu<sup>2+</sup>(aq). Waktu dalam detik:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q &= (${M.CU.I.toFixed(2)})(${M.CU.min * 60}) = ${M.CU_Q}\ \text{C} \\ n_{e^-} &= ${M.CU_Q}/${M.F} = ${M.CU_MOLE.toFixed(4)}\ \text{mol} \\ n_\text{Cu} &= ${M.CU_MOLE.toFixed(4)}/2 = ${(M.CU_MOLE / 2).toFixed(4)}\ \text{mol} \\ m &= (${(M.CU_MOLE / 2).toFixed(4)})(${M.CU.M}) = ${M.CU_MASS.toFixed(2)}\ \text{g}\end{aligned}`)}</div>
      <p>Dua elektron per Cu<sup>2+</sup>; satu per Ag<sup>+</sup>. Arus yang sama mengendapkan mol perak dua kali lebih banyak daripada tembaga.</p>
    `,
    cam: { target: [ST.electro, 0.9, 0], az: 10, el: 8, dist: 26 }, lit: 'ecath', look: {}, scene: 'electro',
    fig: "Sel elektrolisis",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  anode: { text: "Anode seng. Setiap atom seng melepaskan dua elektron dan meninggalkan elektrode sebagai ion Zn²⁺, sehingga massa elektrode perlahan berkurang dan [Zn²⁺] naik.", facts: () => [['half-reaction', "Zn → Zn²⁺ + 2e⁻"], ["E° (sebagai reduksi)", `${f(M.half('Zn').E)} V`], ['sign', "elektrode negatif"]] },
  cathode: { text: "Katode tembaga. Ion Cu²⁺ dari larutan masing-masing menerima dua elektron dan mengendap sebagai logam tembaga: massa elektrode bertambah dan larutan biru memudar.", facts: () => [['half-reaction', "Cu²⁺ + 2e⁻ → Cu"], ['E°', `${f(M.half('Cu').E)} V`], ['sign', "elektrode positif"]] },
  electrons: { text: "Elektron meninggalkan seng, tempat elektron dilepaskan, dan bergerak melalui kawat dan meteran menuju tembaga, tempat elektron diterima. Ion, bukan elektron, yang membawa muatan melalui larutan.", facts: () => [['direction', "anode → katode"], ["per atom Zn", "2 e⁻"]] },
  meter: { text: "Voltmeter menunjukkan potensial sel. Dengan larutan 1 M pada 25 °C, yang terbaca adalah potensial standar.", facts: () => [['E°cell', `${f(M.E_ZNCU)} V`], ["ΔG° = −nFE°", `${f(M.DG_ZNCU, 0)} kJ`]] },
  bridge: { text: "Tabung berisi larutan KNO₃. Ion-ionnya menjaga kedua gelas kimia tetap netral: NO₃⁻ bergerak ke anode, tempat Zn²⁺ dibentuk; K⁺ ke katode, tempat Cu²⁺ terpakai.", facts: () => [["anion →", 'anode'], ["kation →", 'cathode']] },
  solid: { text: "Dalam zat padat, setiap partikel bergetar di sekitar posisi tetap dalam kisi: susunan sedikit, entropi rendah.", facts: () => [['entropy', 'lowest']] },
  liquid: { text: "Partikel cairan serapat partikel zat padat, tetapi saling bergeser, sehingga susunannya jauh lebih banyak.", facts: () => [['entropy', "lebih tinggi daripada padatan"]] },
  gashalf: { text: `${M.NGAS} partikel gas terkurung di setengah kotak oleh sebuah dinding.`, facts: () => [['particles', `${M.NGAS}`], ['volume', 'V']] },
  gasfull: { text: `${M.NGAS} partikel yang sama dalam volume dua kali lipat. Masing-masing punya ruang dua kali lebih luas, sehingga ada 2${sup(M.NGAS)} kali lebih banyak susunan: entropi lebih tinggi.`, facts: () => [['volume', '2V'], ["susunan ×", M.WAYS.toLocaleString('en-US')], ["semuanya di kiri", `1 dari ${M.WAYS.toLocaleString('en-US')}`]] },
  scurve: { text: "Entropi molar standar air sejak 0 K. Nilainya naik dalam setiap fase dan melonjak pada 273 K dan 373 K. (Segmen es digambar sebagai garis lurus; kurva sebenarnya dimulai lebih landai.)", facts: s => { const T = M.absT(s.c); return [['T', `${T.toFixed(0)} K`], ['phase', M.phase(T)], ['S°', `${M.Sw(T).toFixed(1)} J/(mol·K)`]]; } },
  dsbars: { text: "Total entropi standar tiap ruas N₂ + 3H₂ → 2NH₃, dengan koefisien. Produk memiliki entropi lebih kecil: ΔS° negatif.", facts: () => [["ΣS° pereaksi", `${M.SR.toFixed(1)} J/K`], ["ΣS° produk", `${M.SP.toFixed(1)} J/K`], ['ΔS°', `${f(M.DS_NH3, 1)} J/K`]] },
  dgline: { text: "ΔG° = ΔH° − TΔS° untuk penguraian batu kapur. Endotermik tetapi digerakkan oleh entropi: hanya spontan di atas suhu perpotongan.", facts: s => { const T = M.gibbsT(s.c), g = M.dG(T); return [['T', `${T.toFixed(0)} K`], ['ΔG°', `${f(g, 1)} kJ`], ['favoured', g < 0 ? 'yes' : 'no'], ['crossover', `${M.TX.toFixed(0)} K`]]; } },
  cases: { text: "Tiga kasus tanda lainnya, diberi label (ΔH°, ΔS°). (−, +) spontan pada semua T; (+, −) tidak pada suhu mana pun; (−, −) hanya di bawah suhu perpotongannya.", facts: () => [["gradien setiap garis", '−ΔS°'], ["nilai pada T = 0", 'ΔH°']] },
  uncat: { text: "Lintasan reaksi itu sendiri. Produk berenergi bebas lebih rendah, tetapi penghalangnya tinggi: pereaksi bergoyang dalam sumurnya dan hampir tidak pernah melewatinya. Reaksi berada di bawah kendali kinetik.", facts: () => [['ΔG°', '< 0'], ['Eₐ', 'large'], ['rate', "sangat lambat hingga tak terukur"]] },
  cat: { text: "Lintasan dengan katalis: penghalang lebih rendah, sehingga partikel sering melewatinya. Awal dan akhirnya sama, sehingga ΔG° dan K tidak berubah.", facts: () => [['ΔG°', 'unchanged'], ['Eₐ', 'lower'], ['rate', 'faster']] },
  gcurve: { text: "Energi bebas campuran A dan B, dari seluruhnya A (kiri) hingga seluruhnya B (kanan). Pencampuran menurunkan G, sehingga kurva memiliki minimum di antara kedua ujung: campuran kesetimbangan.", facts: s => { const g = M.eqG(s.c); return [['ΔG°', `${f(g, 1)} kJ/mol`], ['K', M.Kof(g).toPrecision(3)], ["fraksi B pada kesetimbangan", M.xiEq(g).toFixed(3)]]; } },
  klink: { text: "ΔG° terhadap log K pada 298 K: garis lurus yang melalui K = 1, ΔG° = 0. ΔG° negatif, K di atas 1.", facts: s => { const g = M.eqG(s.c); return [['ΔG°', `${f(g, 1)} kJ/mol`], ["log K", f(Math.log10(M.Kof(g)), 2)]]; } },
  lattice: { text: "Na⁺ dan Cl⁻ dalam kisi, masing-masing dikelilingi enam ion lawannya. Menarik ion keluar dari kisi membutuhkan energi.", facts: () => [['lattice', "endoterm untuk memutuskannya"]] },
  hydrated: { text: "Ion yang telah meninggalkan kisi, terbungkus kulit air: ujung O menghadap Na⁺, ujung H menghadap Cl⁻. Pembentukan kulit ini melepaskan energi tetapi menata air.", facts: () => [["ΔH°pelarutan (NaCl)", `${sg(M.NACL.dH)} kJ/mol`], ["TΔS° pada 298 K", `${sg(M.NACL_TDS)} kJ/mol`], ['ΔG°soln', `${sg(M.NACL_DG)} kJ/mol`]] },
  water: { text: "Molekul air, polar: O bermuatan negatif parsial dan dua H bermuatan positif parsial.", facts: () => [] },
  uphill: { text: "Cu₂S → 2Cu + S. Naik dalam energi bebas: tidak spontan sendiri.", facts: () => [['ΔG°', `${sg(M.COUPLE.up)} kJ`]] },
  downhill: { text: "S + O₂ → SO₂. Turun curam. Reaksi ini memakai belerang yang dihasilkan langkah pertama, sehingga keduanya saling terkait.", facts: () => [['ΔG°', `${sg(M.COUPLE.down)} kJ`]] },
  net: { text: "Jumlah kedua langkah. Zat antara S saling meniadakan; ΔG° adalah jumlah kedua nilai ΔG°.", facts: () => [["ΔG° netto", `${sg(M.COUPLE_NET)} kJ`], ['favoured', 'yes']] },
  ladder: { text: "Potensial reduksi standar, setengah reaksi ditulis sebagai reduksi. Makin tinggi berarti oksidator makin kuat di sisi kiri; makin rendah, reduktor makin kuat di sisi kanan. 2H⁺/H₂ adalah nolnya.", facts: () => M.HALF.map(h => [eHalf(h).replace(/<[^>]+>/g, ''), `${f(h.E)} V`]).map(([a, b]) => [a.replace('e−', 'e⁻'), b]) },
  ecell: { text: "Sel yang dibuat dari dua anak tangga: yang lebih tinggi direduksi (katode), yang lebih rendah dioksidasi (anode). E°sel adalah tinggi di antara keduanya, selalu positif untuk sel galvani.", facts: s => { const L = M.ladderAt(s.c), [a, c] = M.PAIRS[L.k]; return [["anode | katode", `${a} | ${c}`], ['E°cell', `${f(M.Ecell(a, c))} V`], ['n', `${M.nOf(a, c)}`], ['ΔG°', `${f(M.dGcell(a, c), 0)} kJ`]]; } },
  nline: { text: "Persamaan Nernst untuk sel seng–tembaga, terhadap log Q. E = E° pada Q = 1; E turun 0.030 V setiap Q naik sepuluh kali lipat, mencapai 0 pada Q = K.", facts: s => { const x = M.nernstLogQ(s.c), k = M.nernstConc(x); return [["log Q", f(x, 1)], ['[Cu²⁺]', `${k.cu.toPrecision(2)} M`], ['E', `${f(M.E_nernst(x), 3)} V`]]; } },
  ebath: { text: "Larutan tembaga(II) sulfat. Ion Cu²⁺ bergerak ke katode negatif; ion SO₄²⁻ ke anode positif.", facts: () => [['ions', "Cu²⁺, SO₄²⁻"]] },
  eanode: { text: "Anode, terhubung ke kutub +. Atom tembaga dioksidasi dan larut: elektrode menipis.", facts: () => [['half-reaction', "Cu → Cu²⁺ + 2e⁻"]] },
  ecath: { text: "Katode, terhubung ke kutub −. Ion Cu²⁺ menerima elektron dan mengendap sebagai tembaga: elektrode menebal.", facts: s => { const tm = M.plateMin(s.c), m = M.CU.I * tm * 60 / M.F / 2 * M.CU.M; return [['time', `${tm.toFixed(1)} min`], ['charge', `${(M.CU.I * tm * 60).toFixed(0)} C`], ["tembaga terlapis", `${m.toFixed(3)} g`]]; } },
  ewire: { text: "Baterai memompa elektron keluar dari anode dan masuk ke katode, melawan arah yang akan didorong reaksi dengan sendirinya.", facts: () => [['current', `${M.CU.I.toFixed(2)} A`], ['F', `${M.F} C/mol e⁻`]] },
  battery: { text: "Sumber luar. Sumber ini harus memberikan lebih dari besar E°sel untuk menjalankan reaksi yang tidak spontan.", facts: () => [['current', `${M.CU.I.toFixed(2)} A`]] },
};

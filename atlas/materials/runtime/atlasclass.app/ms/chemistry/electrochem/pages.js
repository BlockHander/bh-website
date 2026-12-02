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
    kicker: "Bab 9", title: "Termodinamik dan elektrokimia", sub: "arah tindak balas berlaku, dan kerja yang boleh dilakukannya",
    body: `
      <p class="lede">Sesetengah tindak balas berlaku dengan sendirinya dan sesetengah tidak. Dua kuantiti menentukannya: tenaga yang dibebaskan tindak balas sebagai haba, dan sejauh mana ia menyebarkan jirim dan tenaga.</p>
      <p>Dalam rajah, zink memberikan elektron kepada ion kuprum. Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu berlaku dengan sendirinya, jadi ia boleh dipisahkan kepada dua: zink kehilangan elektron dalam satu bikar, ion kuprum menerimanya dalam bikar yang lain, dan elektron (merah) dipaksa bergerak melalui wayar. Elektron boleh melakukan kerja di situ: menyalakan mentol, menghidupkan telefon. Voltmeter membaca dorongan itu, ${f(M.E_ZNCU)} V.</p>
      <p>Bab ini mengukur penyebaran, iaitu <b>entropi</b>; menggabungkannya dengan entalpi menjadi <b>tenaga bebas Gibbs</b>, yang menentukan sama ada sesuatu proses digemari; mengaitkan tenaga bebas dengan pemalar keseimbangan; kemudian dengan voltan sel, pada keadaan piawai dan bukan piawai. Bab ini diakhiri dengan keadaan sebaliknya: mengalirkan arus untuk menggerakkan tindak balas yang tidak berlaku dengan sendirinya.</p>
    `,
    cam: { target: [ST.cell, 0.9, 0], az: 18, el: 10, dist: 31 }, lit: 'electrons', look: {}, scene: 'cell',
    fig: "Sel galvani zink–kuprum",
  },
  {
    kicker: '9.1', title: "Entropi", sub: "penyebaran jirim dan tenaga",
    body: `
      <p class="lede"><b>Entropi</b>, <i>S</i>, mengukur sejauh mana jirim dan tenaga sesuatu sistem tersebar: berapa banyak cara, yang dipanggil <b>keadaan mikro</b>, zarah dan tenaganya boleh disusun dengan jumlah tenaga yang sama.</p>
      <p>Biarkan ${M.NGAS} zarah gas di kiri bawah masuk ke isi padu dua kali ganda. Setiap zarah kini mempunyai dua kali lebih banyak tempat, jadi terdapat 2<sup>${M.NGAS}</sup> = ${M.WAYS.toLocaleString('en-US')} kali lebih banyak susunan. Kebarangkalian mendapati kesemua ${M.NGAS} kembali dalam separuh kiri pada satu masa ialah 1 dalam ${M.WAYS.toLocaleString('en-US')}. Gas menyebar kerana susunan yang tersebar jauh lebih banyak daripada susunan yang berkumpul.</p>
      <p>Entropi bertambah apabila</p>
      <table class="data">
        <tr><th>perubahan</th><th>sebab</th></tr>
        <tr><td>pepejal → cecair → gas</td><td>zarah memperoleh kebebasan bergerak: <i>S</i>(p) &lt; <i>S</i>(c) &lt; <i>S</i>(g)</td></tr>
        <tr><td>gas mengembang</td><td>lebih banyak isi padu untuk disebar</td></tr>
        <tr><td>suhu meningkat</td><td>zarah mempunyai julat tenaga kinetik yang lebih luas</td></tr>
        <tr><td>tindak balas menghasilkan lebih banyak mol gas</td><td>zarah gas jauh paling tersebar</td></tr>
      </table>
      <p>Jadi CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g) mempunyai Δ<i>S</i> &gt; 0 (gas daripada pepejal), dan N<sub>2</sub>(g) + 3H<sub>2</sub>(g) → 2NH<sub>3</sub>(g) mempunyai Δ<i>S</i> &lt; 0 (4 mol gas menjadi 2).</p>
    `,
    cam: { target: [ST.spread, -0.1, 0], az: 14, el: 10, dist: 27 }, lit: 'gasfull', look: {}, scene: 'spread',
    fig: "Lebih banyak ruang, lebih banyak susunan",
  },
  {
    kicker: '9.2', title: "Entropi mutlak dan perubahan entropi", sub: "ΔS° = ΣS°(hasil) − ΣS°(bahan tindak balas)",
    body: `
      <p class="lede">Hablur sempurna pada 0 K mempunyai satu susunan dan entropi sifar. Setiap bahan di atas 0 K mempunyai <b>entropi molar piawai</b> positif, <i>S</i>°, dalam J/(mol·K).</p>
      <p>Titik merah mengikuti air ketika ia memanas. <i>S</i>° meningkat secara berterusan dalam setiap fasa dan melonjak pada setiap perubahan fasa: sebanyak Δ<i>S</i><sub>lakur</sub> = Δ<i>H</i><sub>lakur</sub>/<i>T</i> = ${(W.Hfus / 1000).toFixed(2)} kJ ÷ ${W.tm.toFixed(0)} K = ${M.dSfus.toFixed(1)} J/(mol·K) semasa peleburan, dan sebanyak ${M.dSvap.toFixed(1)} J/(mol·K) semasa pendidihan. Pendidihan menyebarkan zarah jauh lebih banyak daripada peleburan.</p>
      <p>Tidak seperti Δ<i>H</i><sub>f</sub>°, <i>S</i>° sesuatu unsur bukan sifar. Dengan jadual ini, perubahan entropi tindak balas ialah hasil tolak bahan tindak balas daripada hasil tindak balas, masing-masing didarab dengan pekaliannya:</p>
      <table class="data">
        <tr><th></th><th>N<sub>2</sub>(g)</th><th>H<sub>2</sub>(g)</th><th>NH<sub>3</sub>(g)</th></tr>
        <tr><th><i>S</i>° (J/mol·K)</th><td>${M.S0.N2}</td><td>${M.S0.H2}</td><td>${M.S0.NH3}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta S^\circ &= 2(${M.S0.NH3}) \\ &\quad - [${M.S0.N2} + 3(${M.S0.H2})] \\ &= ${M.SP.toFixed(1)} - ${M.SR.toFixed(1)} \\ &= ${t(M.DS_NH3, 1)}\ \text{J/K}\end{aligned}`)}</div>
      <p>Negatif, seperti yang diramalkan oleh 9.1: empat mol gas menjadi dua.</p>
    `,
    cam: { target: [ST.abs + 0.3, -0.45, 0], az: -6, el: 4, dist: 39 }, lit: 'scurve', look: {}, scene: 'abs',
    fig: "Entropi air, 0 hingga 600 K",
  },
  {
    kicker: '9.3', title: "Tenaga bebas Gibbs", sub: "ΔG° = ΔH° − TΔS°",
    body: `
      <p class="lede">Suatu proses <b>difavorkan secara termodinamik</b> apabila Δ<i>G</i>° &lt; 0, dengan perubahan <b>tenaga bebas Gibbs</b> menggabungkan kedua-dua pemacu:</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = \Delta H^\circ - T\,\Delta S^\circ`)}</div>
      <p>Pembebasan haba (Δ<i>H</i>° &lt; 0) dan penyebaran (Δ<i>S</i>° &gt; 0) kedua-duanya menjadikan Δ<i>G</i>° negatif. Suhu menentukan sejauh mana sebutan entropi memberi kesan:</p>
      <table class="data">
        <tr><th>Δ<i>H</i>°</th><th>Δ<i>S</i>°</th><th>difavorkan</th></tr>
        <tr><td>−</td><td>+</td><td>pada semua <i>T</i></td></tr>
        <tr><td>+</td><td>−</td><td>pada tiada <i>T</i></td></tr>
        <tr><td>−</td><td>−</td><td>pada <i>T</i> rendah</td></tr>
        <tr><td>+</td><td>+</td><td>pada <i>T</i> tinggi</td></tr>
      </table>
      <p><b>Contoh.</b> Batu kapur, CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g), mempunyai Δ<i>H</i>° = ${sg(M.DH)} kJ dan Δ<i>S</i>° = ${sg(M.DS)} J/K. Tukarkan J kepada kJ dahulu. Pada 298 K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= ${M.DH.toFixed(1)} - (298)(${(M.DS / 1000).toFixed(4)}) \\ &= ${ts(M.dG(298))}\ \text{kJ}\end{aligned}`)}</div><p>Positif: tidak difavorkan pada 298 K.</p>
      <p>Ia menjadi difavorkan di atas suhu yang menjadikan Δ<i>G</i>° = 0, <i>T</i> = Δ<i>H</i>°/Δ<i>S</i>° = ${M.TX.toFixed(0)} K, dengan andaian Δ<i>H</i>° dan Δ<i>S</i>° tidak banyak berubah dengan <i>T</i>. Itulah sebabnya tanur kapur beroperasi pada suhu tinggi. Δ<i>G</i>° juga boleh diperoleh daripada jadual: Δ<i>G</i>°<sub>rxn</sub> = ΣΔ<i>G</i><sub>f</sub>°(hasil) − ΣΔ<i>G</i><sub>f</sub>°(bahan tindak balas).</p>`,
    cam: { target: [ST.gibbs, 0, 0], az: -6, el: 3, dist: 29 }, lit: 'dgline', look: {}, scene: 'gibbs',
    fig: "ΔG° melawan suhu",
  },
  {
    kicker: '9.4', title: "Kawalan termodinamik dan kinetik", sub: "digemari tidak sama dengan cepat",
    body: `
      <p class="lede">Δ<i>G</i>° menunjukkan sama ada sesuatu proses boleh berlaku, bukan seberapa cepat. Proses yang difavorkan tetapi tidak berlaku pada kadar yang boleh diukur berada di bawah <b>kawalan kinetik</b>: tenaga pengaktifannya terlalu tinggi.</p>
      <p>Dalam rajah, hasil terletak di bawah bahan tindak balas, jadi Δ<i>G</i>° &lt; 0. Tetapi bahan tindak balas merah bergoyang dalam telaganya dan tidak pernah sampai ke puncak halangan: pada suhu ini hampir tiada perlanggaran yang bertenaga <i>E</i><sub>a</sub>. Pada laluan bermangkin (biru), halangan lebih rendah dan tindak balas berlaku. Mangkin hanya mengubah kadar; Δ<i>G</i>° dan <i>K</i> sama pada kedua-dua laluan.</p>
      <p><b>Contoh.</b> Berlian bertukar menjadi grafit mempunyai Δ<i>G</i>° = ${f(M.DIAMOND.dG, 1)} kJ/mol, namun berlian kekal tahan lama. Campuran metana dan oksigen stabil selama bertahun-tahun, walaupun pembakaran sangat difavorkan, sehingga percikan api membekalkan tenaga pengaktifan.</p>
      <p>Sebaliknya tidak benar: proses dengan Δ<i>G</i>° &gt; 0 tidak boleh dibuat berlaku oleh mangkin. Ia memerlukan tenaga luar (9.7).</p>`,
    cam: { target: [ST.kin, -0.95, 0], az: -6, el: 3, dist: 28 }, lit: 'uncat', look: {}, scene: 'kin',
    fig: "Digemari, tetapi tersekat",
  },
  {
    kicker: '9.5', title: "Tenaga bebas dan keseimbangan", sub: "ΔG° = −RT ln K",
    body: `
      <p class="lede">Campuran tindak balas bergerak menurun dalam <i>G</i> sehingga mencapai minimum: campuran keseimbangan. Δ<i>G</i>° menentukan kedudukan minimum itu.</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = -RT \ln K`)}</div>
      <table class="data">
        <tr><th>Δ<i>G</i>°</th><th><i>K</i></th><th>pada keseimbangan</th></tr>
        <tr><td>&lt; 0</td><td>&gt; 1</td><td>kebanyakannya hasil</td></tr>
        <tr><td>= 0</td><td>= 1</td><td>kuantiti yang setanding</td></tr>
        <tr><td>&gt; 0</td><td>&lt; 1</td><td>kebanyakannya bahan tindak balas</td></tr>
      </table>
      <p>Dalam rajah, apabila Δ<i>G</i>° bagi A ⇌ B diubah, minimum (hitam) bergerak antara semua-A dan semua-B. Pada 298 K, <i>RT</i> = ${(M.RT / 1000).toFixed(2)} kJ/mol, jadi <i>K</i> berubah sepuluh kali ganda bagi setiap ${(M.RT * Math.LN10 / 1000).toFixed(1)} kJ/mol Δ<i>G</i>°. Δ<i>G</i>° beberapa kJ memberikan <i>K</i> hampir 1; puluhan kJ memberikan <i>K</i> yang jauh daripada 1.</p>
      <p><b>Contoh.</b> N<sub>2</sub>O<sub>4</sub>(g) ⇌ 2NO<sub>2</sub>(g), Δ<i>G</i>° = ${sg(M.N2O4.dG)} kJ/mol. Dengan <i>R</i> dalam J, Δ<i>G</i>° mesti dalam J:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K &= e^{-\Delta G^\circ/RT} = e^{-${(M.N2O4.dG * 1000).toFixed(0)}/(8.314)(298)} \\ &= ${M.K_N2O4.toFixed(3)}\end{aligned}`)}</div>
      <p>Δ<i>G</i>° menentukan <i>K</i>; Δ<i>G</i> (tanpa tanda darjah) bergantung pada keadaan campuran sekarang. Jika <i>Q</i> &lt; <i>K</i>, Δ<i>G</i> &lt; 0 dan tindak balas ke hadapan berlaku; pada keseimbangan, <i>Q</i> = <i>K</i> dan Δ<i>G</i> = 0.</p>`,
    cam: { target: [ST.equil, -0.9, 0], az: -6, el: 3, dist: 35 }, lit: 'gcurve', look: {}, scene: 'equil',
    fig: "Minimum G ialah keseimbangan",
  },
  {
    kicker: '9.6', title: "Tenaga bebas pelarutan", sub: "mengapa sesetengah garam larut dan sesetengah tidak",
    body: `
      <p class="lede">Pelarutan ialah proses seperti yang lain: ia difavorkan apabila Δ<i>G</i>° &lt; 0, dan kedua-dua entalpi dan entropi memainkan peranan.</p>
      <p><b>Entalpi.</b> Memisahkan ion kekisi, dan menolak molekul air berjauhan, memerlukan tenaga. Molekul air yang berkumpul di sekeliling setiap ion (tarikan ion–dipol) membebaskan tenaga. Kedua-duanya hampir sama besar, jadi Δ<i>H</i>° pelarutan boleh kecil dan bertanda positif atau negatif, serta sukar diramalkan.</p>
      <p><b>Entropi.</b> Ion yang meninggalkan hablur tersusun untuk memasuki seluruh larutan meningkatkan entropi. Tetapi setiap ion menahan satu petala molekul air pada tempatnya, yang mengurangkan entropi, paling banyak bagi ion kecil yang bercas tinggi. Δ<i>S</i>° bersih juga boleh positif atau negatif.</p>
      <p><b>Contoh.</b> NaCl(s) → Na<sup>+</sup>(aq) + Cl<sup>−</sup>(aq):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= ${ts(M.NACL.dH)} - (298)(${(M.NACL.dS / 1000).toFixed(4)}) \\ &= ${ts(M.NACL.dH)} - ${M.NACL_TDS.toFixed(1)} = ${ts(M.NACL_DG)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Pelarutan garam sedikit endotermik; pertambahan entropi menjadikannya difavorkan. Dalam rajah, larutan itu tepu: ion meninggalkan kekisi dan kembali pada kadar yang sama.</p>`,
    cam: { target: [ST.diss, 0.0, 0], az: 18, el: 12, dist: 26 }, lit: 'hydrated', look: {}, scene: 'diss',
    fig: "Garam melarut dalam air",
  },
  {
    kicker: '9.7', title: "Tindak balas berganding", sub: "tindak balas yang difavorkan boleh memacu tindak balas yang tidak difavorkan",
    body: `
      <p class="lede">Tindak balas dengan Δ<i>G</i>° &gt; 0 boleh dibuat berlaku dengan menggandingkannya dengan tindak balas yang Δ<i>G</i>°-nya lebih negatif, melalui perantara yang dikongsi. Tenaga bebas tindak balas yang dijumlahkan, dijumlahkan juga.</p>
      <p>Kuprum boleh diekstrak daripada Cu<sub>2</sub>S, tetapi bukan dengan memanaskannya sahaja:</p>
      <table class="data">
        <tr><th>tindak balas</th><th>Δ<i>G</i>° (kJ)</th></tr>
        <tr><td>Cu<sub>2</sub>S(s) → 2Cu(s) + S(s)</td><td>${sg(M.COUPLE.up)}</td></tr>
        <tr><td>S(s) + O<sub>2</sub>(g) → SO<sub>2</sub>(g)</td><td>${sg(M.COUPLE.down)}</td></tr>
        <tr><th>Cu<sub>2</sub>S(s) + O<sub>2</sub>(g) → 2Cu(s) + SO<sub>2</sub>(g)</th><th>${sg(M.COUPLE_NET)}</th></tr>
      </table>
      <p>Sulfur, yang dihasilkan dalam langkah pertama dan digunakan dalam langkah kedua, ialah perantara sepunya; ia terbatal apabila tindak balas dijumlahkan. Tindak balas keseluruhan difavorkan. Oleh sebab <i>K</i> = <i>e</i><sup>−Δ<i>G</i>°/<i>RT</i></sup>, menambah nilai Δ<i>G</i>° bermaksud mendarab nilai <i>K</i>.</p>
      <p>Sel hidup menggandingkan dengan cara yang sama: pembentukan glutamina daripada glutamat (Δ<i>G</i>° ≈ ${sg(M.ATP.glu)} kJ/mol) dipasangkan dengan hidrolisis ATP (${sg(M.ATP.atp)}), memberikan ${sg(M.ATP.glu + M.ATP.atp)} secara keseluruhan. Sumber tenaga luar juga boleh memacu proses yang tidak difavorkan: cahaya dalam fotosintesis, arus elektrik dalam elektrolisis (9.11).</p>`,
    cam: { target: [ST.couple, -1.2, 0], az: -6, el: 3, dist: 28 }, lit: 'downhill', look: {}, scene: 'couple',
    fig: "Mendaki, dibayar oleh menurun",
  },
  {
    kicker: '9.8', title: "Sel galvani dan sel elektrolisis", sub: "tindak balas redoks dipisahkan kepada dua",
    body: `
      <p class="lede">Dalam sel elektrokimia, pengoksidaan dan penurunan berlaku pada elektrod yang berasingan, dan elektron mengalir antara kedua-duanya melalui wayar.</p>
      <p><b>Pengoksidaan</b> (kehilangan elektron) berlaku pada <b>anod</b>; <b>penurunan</b> (penerimaan elektron) pada <b>katod</b>. Dalam wayar luar, elektron sentiasa mengalir dari anod ke katod.</p>
      <p>Dalam sel <b>galvani</b> (volta) ini tindak balas difavorkan, jadi ia berlaku dengan sendirinya dan melakukan kerja elektrik:</p>
      <table class="data">
        <tr><td>anod (zink)</td><td>Zn(s) → Zn<sup>2+</sup>(aq) + 2e<sup>−</sup></td><td>elektrod kehilangan jisim</td></tr>
        <tr><td>katod (kuprum)</td><td>Cu<sup>2+</sup>(aq) + 2e<sup>−</sup> → Cu(s)</td><td>kuprum tersadur; warna biru semakin pudar</td></tr>
      </table>
      <p>Tanpa <b>titi garam</b>, cas akan terkumpul (ion positif dalam bikar anod, terlalu sedikit dalam bikar katod) dan arus akan terhenti serta-merta. Ion titi garam bergerak untuk mengimbanginya: anion (NO<sub>3</sub><sup>−</sup>) ke arah anod, kation (K<sup>+</sup>) ke arah katod.</p>
      <p>Dalam sel <b>elektrolitik</b>, sumber luar memaksa tindak balas yang tidak difavorkan berlaku (9.11). Nama-nama itu mengekalkan maknanya, pengoksidaan pada anod, tetapi tandanya terbalik: dalam sel galvani anod ialah elektrod negatif; dalam sel elektrolitik ia disambungkan ke terminal positif.</p>`,
    cam: { target: [ST.cell, 0.8, 0], az: 8, el: 8, dist: 30 }, lit: 'anode', look: {}, scene: 'cell',
    fig: "Pengoksidaan di sini, penurunan di sana",
  },
  {
    kicker: '9.9', title: "Keupayaan sel dan tenaga bebas", sub: "ΔG° = −nFE°",
    body: `
      <p class="lede">Keupayaan piawai sesuatu sel ialah kekuatan setengah tindak balas katod menarik elektron, ditolak kekuatan setengah tindak balas anod:</p>
      <div class="eq">${tex(String.raw`E^\circ_\text{cell} = E^\circ_\text{cathode} - E^\circ_\text{anode}`)}</div>
      <p>Kedua-duanya diambil daripada jadual keupayaan <b>penurunan</b> piawai. Yang lebih tinggi diturunkan; yang lebih rendah ialah anod, dan setengah tindak balasnya berlaku secara terbalik. Keupayaan tidak didarab apabila setengah tindak balas didarab: ia ialah sifat bahan, bukan bergantung pada kuantitinya.</p>
      <p><i>E</i>°<sub>sel</sub> yang positif bermaksud tindak balas difavorkan, iaitu sel galvani:</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = -nFE^\circ`)}</div>
      <p>dengan <i>n</i> ialah mol elektron yang dipindahkan dan <i>F</i> = ${M.F.toLocaleString('en-US')} C/mol e<sup>−</sup>, cas satu mol elektron.</p>
      <p><b>Contoh.</b> Zn | Cu: <i>E</i>° = ${f(M.half('Cu').E)} − (${f(M.half('Zn').E)}) = ${f(M.E_ZNCU)} V, <i>n</i> = 2.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= -(2)(${M.F})(${f(M.E_ZNCU)}) \\ &= ${t(M.DG_ZNCU * 1000, 0)}\ \text{J} = ${t(M.DG_ZNCU, 0)}\ \text{kJ}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>E</i>°</th><th>Δ<i>G</i>°</th><th><i>K</i></th><th>sel</th></tr>
        <tr><td>&gt; 0</td><td>&lt; 0</td><td>&gt; 1</td><td>galvani</td></tr>
        <tr><td>&lt; 0</td><td>&gt; 0</td><td>&lt; 1</td><td>memerlukan sumber: elektrolitik</td></tr>
      </table>`,
    cam: { target: [ST.ladder + 0.2, -0.45, 0], az: -6, el: 3, dist: 30 }, lit: 'ecell', look: {}, scene: 'ladder',
    fig: "Keupayaan penurunan piawai",
  },
  {
    kicker: '9.10', title: "Keupayaan sel di bawah keadaan tak piawai", sub: "bateri kehabisan kuasa",
    body: `
      <p class="lede"><i>E</i>° ialah keupayaan pada 1 M dan 1 atm. Apabila keadaan berbeza daripada itu, keupayaan sel bergantung pada hasil bahagi tindak balas, melalui <b>persamaan Nernst</b>:</p>
      <div class="eq">${tex(String.raw`E = E^\circ - \frac{RT}{nF}\ln Q`)}</div>
      <p>Bagi Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu, <i>Q</i> = [Zn<sup>2+</sup>]/[Cu<sup>2+</sup>]. Gunakan prinsip Le Chatelier: lebih banyak bahan tindak balas (<i>Q</i> &lt; 1) menolak dengan lebih kuat, <i>E</i> &gt; <i>E</i>°; lebih banyak hasil (<i>Q</i> &gt; 1), <i>E</i> &lt; <i>E</i>°.</p>
      <p><b>Contoh.</b> [Zn<sup>2+</sup>] = ${M.NEX.zn.toFixed(2)} M, [Cu<sup>2+</sup>] = ${M.NEX.cu.toFixed(1)} M, maka <i>Q</i> = ${M.NEX.zn / M.NEX.cu}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= ${f(M.E_ZNCU)} - \frac{(8.314)(298)}{(2)(${M.F})}\ln ${M.NEX.zn / M.NEX.cu} \\ &= ${f(M.E_NEX, 3)}\ \text{V}\end{aligned}`)}</div>
      <p>Semasa sel beroperasi, Zn<sup>2+</sup> bertambah dan Cu<sup>2+</sup> berkurang, maka <i>Q</i> meningkat dan <i>E</i> menurun. Titik merah mengikuti sel yang bermula pada [Zn<sup>2+</sup>] = ${M.NERNST.zn0} M. Apabila <i>Q</i> mencapai <i>K</i>, <i>E</i> = 0 dan Δ<i>G</i> = 0: sel berada dalam keseimbangan, bateri yang telah habis.</p>
      <p><b>Sel kepekatan</b> mempunyai setengah tindak balas yang sama pada kedua-dua belah, maka <i>E</i>° = 0, namun ia memberi voltan apabila kepekatan berbeza. Bahagian yang cair ialah anod: pengoksidaan di situ menjadikan ionnya lebih pekat, dan sel beroperasi sehingga kedua-duanya sama.</p>
    `,
    cam: { target: [ST.nernst - 0.4, -0.2, 0], az: -6, el: 3, dist: 29 }, lit: 'nline', look: {}, scene: 'nernst',
    fig: "E menurun apabila Q meningkat kepada K",
  },
  {
    kicker: '9.11', title: "Elektrolisis dan hukum Faraday", sub: "mengira elektron dengan ammeter dan jam",
    body: `
      <p class="lede">Dalam <b>elektrolisis</b>, sumber luaran menolak elektron melalui sel dengan arah yang bertentangan dengan tindak balas, lalu memacu tindak balas dengan Δ<i>G</i>° &gt; 0. Ia mesti membekalkan sekurang-kurangnya magnitud <i>E</i>°<sub>sel</sub>, dalam praktik lebih banyak.</p>
      <p>Dalam rajah, bateri menarik elektron keluar dari elektrod kiri, iaitu anod, tempat kuprum dioksidakan kepada Cu<sup>2+</sup>, dan menolaknya ke elektrod kanan, iaitu katod, tempat Cu<sup>2+</sup> diturunkan dan terenap. Kuprum ditulenkan dan objek disadur elektrik dengan cara ini.</p>
      <p>Cas ialah arus darab masa, <i>q</i> = <i>It</i>, dan setiap mol elektron membawa <i>F</i> coulomb. Kemudian pekali setengah tindak balas menukar mol elektron kepada mol hasil.</p>
      <p><b>Contoh.</b> ${M.CU.I.toFixed(2)} A selama ${M.CU.min.toFixed(1)} min melalui Cu<sup>2+</sup>(aq). Masa dalam saat:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q &= (${M.CU.I.toFixed(2)})(${M.CU.min * 60}) = ${M.CU_Q}\ \text{C} \\ n_{e^-} &= ${M.CU_Q}/${M.F} = ${M.CU_MOLE.toFixed(4)}\ \text{mol} \\ n_\text{Cu} &= ${M.CU_MOLE.toFixed(4)}/2 = ${(M.CU_MOLE / 2).toFixed(4)}\ \text{mol} \\ m &= (${(M.CU_MOLE / 2).toFixed(4)})(${M.CU.M}) = ${M.CU_MASS.toFixed(2)}\ \text{g}\end{aligned}`)}</div>
      <p>Dua elektron bagi setiap Cu<sup>2+</sup>; satu bagi setiap Ag<sup>+</sup>. Arus yang sama memendapkan mol perak dua kali ganda berbanding kuprum.</p>
    `,
    cam: { target: [ST.electro, 0.9, 0], az: 10, el: 8, dist: 26 }, lit: 'ecath', look: {}, scene: 'electro',
    fig: "Sel elektrolisis",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  anode: { text: "Anod zink. Setiap atom zink melepaskan dua elektron dan keluar sebagai ion Zn²⁺, maka elektrod perlahan-lahan kehilangan jisim dan [Zn²⁺] meningkat.", facts: () => [['half-reaction', "Zn → Zn²⁺ + 2e⁻"], ["E° (sebagai penurunan)", `${f(M.half('Zn').E)} V`], ['sign', "elektrod negatif"]] },
  cathode: { text: "Katod kuprum. Ion Cu²⁺ daripada larutan menerima dua elektron setiap satu dan terenap sebagai logam kuprum: elektrod bertambah jisim dan larutan biru menjadi pucat.", facts: () => [['half-reaction', "Cu²⁺ + 2e⁻ → Cu"], ['E°', `${f(M.half('Cu').E)} V`], ['sign', "elektrod positif"]] },
  electrons: { text: "Elektron meninggalkan zink, tempat ia dibebaskan, dan bergerak melalui wayar dan meter ke kuprum, tempat ia diterima. Ion, bukan elektron, membawa cas melalui larutan.", facts: () => [['direction', "anod → katod"], ["bagi setiap atom Zn", "2 e⁻"]] },
  meter: { text: "Voltmeter membaca keupayaan sel. Dengan larutan 1 M pada 25 °C, ia membaca keupayaan piawai.", facts: () => [['E°cell', `${f(M.E_ZNCU)} V`], ["ΔG° = −nFE°", `${f(M.DG_ZNCU, 0)} kJ`]] },
  bridge: { text: "Tiub larutan KNO₃. Ionnya mengekalkan kedua-dua bikar neutral: NO₃⁻ bergerak ke arah anod, tempat Zn²⁺ dihasilkan; K⁺ ke arah katod, tempat Cu²⁺ digunakan.", facts: () => [["anion →", 'anode'], ["kation →", 'cathode']] },
  solid: { text: "Dalam pepejal, setiap zarah bergetar di sekitar kedudukan tetap dalam kekisi: sedikit susunan, entropi rendah.", facts: () => [['entropy', 'lowest']] },
  liquid: { text: "Zarah cecair sama dekat dengan zarah pepejal tetapi menggelongsor melepasi satu sama lain, maka terdapat lebih banyak susunan.", facts: () => [['entropy', "lebih tinggi daripada pepejal"]] },
  gashalf: { text: `${M.NGAS} zarah gas terkurung dalam separuh kotak oleh dinding.`, facts: () => [['particles', `${M.NGAS}`], ['volume', 'V']] },
  gasfull: { text: `${M.NGAS} zarah yang sama dalam isi padu dua kali ganda. Setiap zarah mempunyai ruang dua kali ganda, maka terdapat 2${sup(M.NGAS)} kali lebih banyak susunan: entropi lebih tinggi.`, facts: () => [['volume', '2V'], ["susunan ×", M.WAYS.toLocaleString('en-US')], ["semuanya di sebelah kiri", `1 daripada ${M.WAYS.toLocaleString('en-US')}`]] },
  scurve: { text: "Entropi molar piawai air bermula dari 0 K. Ia meningkat dalam setiap fasa dan melonjak pada 273 K dan 373 K. (Segmen ais dilukis sebagai garis lurus; lengkung sebenar bermula lebih landai.)", facts: s => { const T = M.absT(s.c); return [['T', `${T.toFixed(0)} K`], ['phase', M.phase(T)], ['S°', `${M.Sw(T).toFixed(1)} J/(mol·K)`]]; } },
  dsbars: { text: "Jumlah entropi piawai bagi setiap belah N₂ + 3H₂ → 2NH₃, termasuk pekali. Hasil mempunyai kurang: ΔS° negatif.", facts: () => [["ΣS° bahan tindak balas", `${M.SR.toFixed(1)} J/K`], ["ΣS° hasil", `${M.SP.toFixed(1)} J/K`], ['ΔS°', `${f(M.DS_NH3, 1)} J/K`]] },
  dgline: { text: "ΔG° = ΔH° − TΔS° bagi penguraian batu kapur. Endotermik tetapi didorong entropi: digemari hanya di atas suhu persilangan.", facts: s => { const T = M.gibbsT(s.c), g = M.dG(T); return [['T', `${T.toFixed(0)} K`], ['ΔG°', `${f(g, 1)} kJ`], ['favoured', g < 0 ? 'yes' : 'no'], ['crossover', `${M.TX.toFixed(0)} K`]]; } },
  cases: { text: "Tiga kes tanda yang lain, dilabel (ΔH°, ΔS°). (−, +) digemari pada setiap T; (+, −) pada tiada; (−, −) hanya di bawah persilangannya.", facts: () => [["kecerunan setiap garis", '−ΔS°'], ["nilai pada T = 0", 'ΔH°']] },
  uncat: { text: "Lintasan tindak balas itu sendiri. Hasil lebih rendah dalam tenaga bebas, tetapi sawarnya tinggi: bahan tindak balas bergoyang dalam telaganya dan hampir tidak pernah melepasinya. Tindak balas berada di bawah kawalan kinetik.", facts: () => [['ΔG°', '< 0'], ['Eₐ', 'large'], ['rate', "terlalu perlahan untuk diukur"]] },
  cat: { text: "Lintasan dengan mangkin: sawar lebih rendah, maka zarah kerap melepasinya. Permulaan dan pengakhiran sama, maka ΔG° dan K tidak berubah.", facts: () => [['ΔG°', 'unchanged'], ['Eₐ', 'lower'], ['rate', 'faster']] },
  gcurve: { text: "Tenaga bebas campuran A dan B, daripada semua A (kiri) hingga semua B (kanan). Pencampuran merendahkan G, maka lengkung mempunyai minimum di antara kedua-dua hujung: campuran keseimbangan.", facts: s => { const g = M.eqG(s.c); return [['ΔG°', `${f(g, 1)} kJ/mol`], ['K', M.Kof(g).toPrecision(3)], ["pecahan B pada keseimbangan", M.xiEq(g).toFixed(3)]]; } },
  klink: { text: "ΔG° melawan log K pada 298 K: garis lurus melalui K = 1, ΔG° = 0. ΔG° negatif, K melebihi 1.", facts: s => { const g = M.eqG(s.c); return [['ΔG°', `${f(g, 1)} kJ/mol`], ["log K", f(Math.log10(M.Kof(g)), 2)]]; } },
  lattice: { text: "Na⁺ dan Cl⁻ dalam kekisi, setiap satu dikelilingi enam ion yang lain. Menarik ion keluar daripadanya memerlukan tenaga.", facts: () => [['lattice', "endotermik untuk memutuskan"]] },
  hydrated: { text: "Ion yang telah meninggalkan kekisi, dipegang dalam petala air: hujung O menghadap Na⁺, hujung H menghadap Cl⁻. Pembentukan petala membebaskan tenaga tetapi menyusun air.", facts: () => [["ΔH°pelarutan (NaCl)", `${sg(M.NACL.dH)} kJ/mol`], ["TΔS° pada 298 K", `${sg(M.NACL_TDS)} kJ/mol`], ['ΔG°soln', `${sg(M.NACL_DG)} kJ/mol`]] },
  water: { text: "Molekul air, berkutub: O separa negatif dan dua H separa positif.", facts: () => [] },
  uphill: { text: "Cu₂S → 2Cu + S. Menanjak dalam tenaga bebas: tidak digemari bersendirian.", facts: () => [['ΔG°', `${sg(M.COUPLE.up)} kJ`]] },
  downhill: { text: "S + O₂ → SO₂. Menurun curam. Ia menggunakan sulfur yang dihasilkan oleh langkah pertama, yang mengikat kedua-duanya.", facts: () => [['ΔG°', `${sg(M.COUPLE.down)} kJ`]] },
  net: { text: "Jumlah kedua-dua langkah. Perantaraan S dibatalkan; ΔG° ialah jumlah kedua-dua nilai ΔG°.", facts: () => [["ΔG° bersih", `${sg(M.COUPLE_NET)} kJ`], ['favoured', 'yes']] },
  ladder: { text: "Keupayaan penurunan piawai, setengah tindak balas ditulis sebagai penurunan. Lebih tinggi bermakna agen pengoksidaan yang lebih kuat di kiri; lebih rendah, agen penurunan yang lebih kuat di kanan. 2H⁺/H₂ ialah sifar.", facts: () => M.HALF.map(h => [eHalf(h).replace(/<[^>]+>/g, ''), `${f(h.E)} V`]).map(([a, b]) => [a.replace('e−', 'e⁻'), b]) },
  ecell: { text: "Sel yang dibuat daripada dua anak tangga: yang lebih tinggi diturunkan (katod), yang lebih rendah dioksidakan (anod). E°sel ialah ketinggian di antara keduanya, sentiasa positif bagi sel galvani.", facts: s => { const L = M.ladderAt(s.c), [a, c] = M.PAIRS[L.k]; return [["anod | katod", `${a} | ${c}`], ['E°cell', `${f(M.Ecell(a, c))} V`], ['n', `${M.nOf(a, c)}`], ['ΔG°', `${f(M.dGcell(a, c), 0)} kJ`]]; } },
  nline: { text: "Persamaan Nernst bagi sel zink–kuprum, melawan log Q. E = E° pada Q = 1; E menurun 0.030 V bagi setiap kenaikan sepuluh kali ganda Q, mencapai 0 pada Q = K.", facts: s => { const x = M.nernstLogQ(s.c), k = M.nernstConc(x); return [["log Q", f(x, 1)], ['[Cu²⁺]', `${k.cu.toPrecision(2)} M`], ['E', `${f(M.E_nernst(x), 3)} V`]]; } },
  ebath: { text: "Larutan kuprum(II) sulfat. Ion Cu²⁺ berhijrah ke katod negatif; ion SO₄²⁻ ke anod positif.", facts: () => [['ions', "Cu²⁺, SO₄²⁻"]] },
  eanode: { text: "Anod, disambung kepada terminal +. Atom kuprum dioksidakan dan larut: elektrod menipis.", facts: () => [['half-reaction', "Cu → Cu²⁺ + 2e⁻"]] },
  ecath: { text: "Katod, disambung kepada terminal −. Ion Cu²⁺ menerima elektron dan terenap sebagai kuprum: elektrod menebal.", facts: s => { const tm = M.plateMin(s.c), m = M.CU.I * tm * 60 / M.F / 2 * M.CU.M; return [['time', `${tm.toFixed(1)} min`], ['charge', `${(M.CU.I * tm * 60).toFixed(0)} C`], ["kuprum tersadur", `${m.toFixed(3)} g`]]; } },
  ewire: { text: "Bateri mengepam elektron keluar dari anod dan ke dalam katod, bertentangan dengan arah yang akan ditolak oleh tindak balas itu sendiri.", facts: () => [['current', `${M.CU.I.toFixed(2)} A`], ['F', `${M.F} C/mol e⁻`]] },
  battery: { text: "Sumber luaran. Ia mesti membekalkan lebih daripada magnitud E°sel untuk memacu tindak balas yang tidak digemari.", facts: () => [['current', `${M.CU.I.toFixed(2)} A`]] },
};

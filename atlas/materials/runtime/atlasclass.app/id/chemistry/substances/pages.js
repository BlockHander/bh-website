// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a × 10ⁿ in HTML, three significant figures
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const G = M.GAS, E4 = M.EX4, D = M.DALTON, E7 = M.EX7, CHR = M.CHROM, BE = M.BEER;
const [pA, pB] = CHR.spots.map(s => s.rf * CHR.front);
const zmin = (() => { let z = 9, p = 0; for (let P = 5; P <= 800; P += 5) { const v = M.zAtP(M.REAL.gases.CO2, P); if (v < z) { z = v; p = P; } } return [z, p]; })();
const lam = M.EX11.nm * 1e-9;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Sifat zat dan campuran", sub: "gaya antarpartikel",
    body: `
      <p class="lede">Air mendidih pada 100 °C; hidrogen sulfida, molekul yang lebih berat dengan bentuk yang sama, mendidih pada ${f(M.BP[4].bp, 0)} °C. Perbedaannya bukan pada ikatan di dalam molekul, melainkan pada gaya tarik antarmolekulnya.</p>
      <p>Gambar ini adalah air cair. Setiap molekul berputar; tautan merah adalah <b>ikatan hidrogen</b>, yang terbentuk dan putus saat hidrogen pada satu molekul berayun ke arah oksigen molekul berikutnya. Gaya tarik itulah yang menyatukan cairan.</p>
      <p>Bab ini menamai gaya-gaya antarpartikel dan mengurutkannya, lalu mengikutinya melalui sifat-sifat yang ditentukannya: apakah padatan meleleh pada 114 °C atau 3550 °C, bagaimana gas menekan wadahnya dan kapan ia tidak lagi mematuhi <i>PV</i> = <i>nRT</i>, apa yang larut dalam apa, dan bagaimana campuran dipisahkan. Bab ini diakhiri dengan cahaya: bagaimana molekul menyerapnya, dan bagaimana absorbansi mengukur konsentrasi.</p>`,
    cam: { target: [ST.ifm, 0, 0], az: 24, el: 16, dist: 17 }, lit: 'hbond', look: {}, scene: 'ifm',
    fig: "Air cair",
  },
  {
    kicker: '3.1', title: "Gaya antarmolekul", sub: "tarik-menarik antarmolekul",
    body: `
      <p class="lede"><b>Gaya antarmolekul</b> adalah tarik-menarik antara partikel-partikel yang terpisah. Semuanya bersifat Coulomb: muatan parsial atau penuh pada satu partikel menarik muatan berlawanan pada partikel lain. Gaya ini jauh lebih lemah daripada ikatan kovalen di dalam molekul, sehingga mendidihkan air menghasilkan uap, bukan hidrogen dan oksigen.</p>
      <p><b>Gaya dispersi London</b> bekerja antara semua molekul. Elektron berpindah sesaat, membentuk dipol sementara yang menginduksi dipol pada molekul tetangganya. Gaya ini bertambah besar seiring jumlah elektron (awan elektron yang lebih besar dan lebih mudah <b>terpolarisasi</b>) dan luas kontak antarmolekul.</p>
      <p><b>Gaya dipol–dipol</b> menambah gaya tersebut antara molekul polar: ujung δ+ satu molekul menarik ujung δ− molekul berikutnya. <b>Ikatan hidrogen</b> adalah kasus terkuat: H yang terikat pada N, O, atau F, tertarik pada pasangan elektron bebas pada N, O, atau F molekul lain. Ion menarik ujung molekul polar yang bermuatan berlawanan: gaya <b>ion–dipol</b>.</p>
      <table class="data">
        <tr><th></th><th>elektron</th><th>gaya terkuat</th><th>t.d. (°C)</th></tr>
        ${M.BP.map(r => `<tr><td>${r.f}</td><td>${r.e}</td><td>${r.force}</td><td>${f(r.bp, 1)}</td></tr>`).join('')}
      </table>
      <p>Sepanjang golongan halogen, hanya gaya dispersi yang bekerja, dan bertambah seiring jumlah elektron. Air memiliki elektron paling sedikit dalam tabel, tetapi mendidih ${f(M.BP[5].bp - M.BP[4].bp, 0)} °C di atas H<sub>2</sub>S: ikatan hidrogen. Isomer ${M.ISOMERS[0].f} (t.d. ${f(M.ISOMERS[0].bp, 0)} °C) dan ${M.ISOMERS[1].f} (${f(M.ISOMERS[1].bp, 1)} °C) memiliki jumlah elektron yang sama; hanya etanol yang memiliki O–H untuk membentuk ikatan hidrogen.</p>`,
    cam: { target: [ST.ifm, 0, 0], az: -12, el: 8, dist: 14 }, lit: 'dipole', look: {}, scene: 'ifm',
    fig: "Dipol dan ikatan hidrogen",
  },
  {
    kicker: '3.2', title: "Sifat zat padat", sub: "apa yang menahan partikel menentukan perilaku zat padat",
    body: `
      <p class="lede">Sifat zat padat bergantung pada jenis partikelnya dan apa yang menahannya di tempat.</p>
      <table class="data">
        <tr><th>zat padat</th><th>partikel</th><th>ditahan oleh</th><th>contoh, t.l.</th></tr>
        ${M.SOLIDS.map(s => `<tr><td>${s.name}</td><td>${s.particles}</td><td>${s.force}</td><td>${s.ex}, ${s.key === 'network' ? '≈' : ''}${s.mp} °C</td></tr>`).join('')}
      </table>
      <p><b>Zat padat ionik</b> keras dan rapuh: jika satu lapisan bergeser, muatan sejenis berdampingan dan saling tolak. Zat ini menghantarkan listrik hanya saat melebur atau terlarut, ketika ion dapat bergerak.</p>
      <p><b>Zat padat jaringan kovalen</b> (intan, SiO<sub>2</sub>) adalah satu molekul raksasa. Peleburan berarti memutus ikatan kovalen, sehingga titik lelehnya sangat tinggi. Grafit adalah pengecualian yang menghantarkan listrik: elektronnya terdelokalisasi dalam setiap lapisan.</p>
      <p><b>Zat padat molekuler</b> meleleh pada suhu rendah, karena peleburan hanya mengatasi gaya antarmolekul. <b>Zat padat logam</b> menghantarkan listrik dalam wujud padat dan dapat ditempa: elektron valensinya terdelokalisasi dan bebas bergerak, dan kation dapat bergeser tanpa memutus ikatan.</p>
      <p>Sebagian besar berupa <b>kristal</b>, dengan partikel dalam kisi yang berulang. Zat padat <b>amorf</b>, seperti kaca, tidak memiliki keteraturan jangka panjang.</p>`,
    cam: { target: [ST.solid, 0.2, 0], az: 0, el: 12, dist: 40 }, lit: 'electrons', look: {}, scene: 'solid',
    fig: "Empat jenis zat padat",
  },
  {
    kicker: '3.3', title: "Zat padat, cair, dan gas", sub: "partikel yang sama, ditahan lebih erat atau lebih longgar",
    body: `
      <p class="lede">Ketiga fase berbeda dalam seberapa dekat partikelnya dan seberapa bebas partikel itu bergerak. Gambar menunjukkan partikel yang sama dalam ketiga keadaan.</p>
      <p>Dalam <b>padatan</b>, partikel bersentuhan dan tetap pada posisinya, bergetar di sekitarnya. Dalam <b>cairan</b>, partikel masih bersentuhan, sehingga cairan kira-kira sepadat padatannya, tetapi partikel saling bergeser: cairan mengalir dan mengikuti bentuk wadahnya. Dalam <b>gas</b>, partikel berjauhan dan bergerak lurus di antara tumbukan, sehingga gas memenuhi wadahnya dan mudah dimampatkan.</p>
      <p>Fase suatu zat pada suhu tertentu bergantung pada perbandingan gaya antarmolekulnya dengan energi kinetik partikel. Peleburan dan pendidihan menambah energi untuk mengatasi gaya tarik; suhu tetap selama perubahan fase berlangsung.</p>
      <p>Makin lemah gayanya, makin mudah molekul lepas dari cairan: <b>tekanan uap</b> lebih tinggi dan titik didih lebih rendah. Itulah tabel di halaman terakhir yang dibaca dari sisi lain.</p>
    `,
    cam: { target: [ST.phase, 0.1, 0], az: 0, el: 14, dist: 34 }, lit: 'gasbox', look: {}, scene: 'phase',
    fig: "Padat, cair, gas",
  },
  {
    kicker: '3.4', title: "Hukum gas ideal", sub: "tekanan, volume, suhu, dan jumlah zat",
    body: `
      <p class="lede">Tekanan gas adalah gaya tumbukan partikelnya pada dinding, per satuan luas. Untuk gas ideal, tekanan bergantung pada jumlah zat, suhu, dan volume dalam satu persamaan:</p>
      <div class="eq">${tex(String.raw`PV = nRT,\qquad R = ${M.R}\ \tfrac{\text{L}\cdot\text{atm}}{\text{mol}\cdot\text{K}}`)}</div>
      <p><i>T</i> harus dalam kelvin. Pada gambar, ${G.n.toFixed(4)} mol gas berada di bawah piston. Jika volume dibagi dua pada suhu tetap, partikel menumbuk dinding dua kali lebih sering: tekanan menjadi dua kali lipat. Jika gas dipanaskan pada volume tetap, tumbukan lebih kuat dan lebih sering: <i>P</i> naik sebanding dengan <i>T</i>.</p>
      <p><b>Contoh.</b> ${E4.n.toFixed(3)} mol gas pada ${E4.t} °C dalam ${E4.V.toFixed(2)} L:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{nRT}{V} \\ &= \frac{(${E4.n.toFixed(3)})(${M.R})(${(E4.t + 273.15).toFixed(2)})}{${E4.V.toFixed(2)}} \\ &= ${M.EX4P.toFixed(3)}\ \text{atm}\end{aligned}`)}</div>
      <p>Dalam campuran, setiap gas berperilaku seolah-olah sendirian. <b>Hukum Dalton</b>: tekanan total adalah jumlah <b>tekanan parsial</b>, dan masing-masing sama dengan fraksi mol dikali tekanan total, <i>P</i><sub>A</sub> = <i>X</i><sub>A</sub><i>P</i><sub>total</sub>. Dengan ${D.gases.map(([g, n]) => `${n.toFixed(3)} mol ${g}`).join(', ')} pada tekanan total ${D.P.toFixed(2)} atm, <i>X</i><sub>N<sub>2</sub></sub> = ${(D.gases[0][1] / M.daltonN).toFixed(3)} dan <i>P</i><sub>N<sub>2</sub></sub> = ${(D.gases[0][1] / M.daltonN * D.P).toFixed(2)} atm.</p>`,
    cam: { target: [ST.piston, 0.3, 0], az: 18, el: 14, dist: 22 }, lit: 'gas', look: {}, scene: 'piston',
    fig: "Gas di bawah piston",
  },
  {
    kicker: '3.5', title: "Teori kinetik molekul", sub: "suhu adalah energi kinetik rata-rata",
    body: `
      <p class="lede"><b>Teori kinetik molekul</b> menjelaskan hukum-hukum gas dengan sebuah gambaran: partikel berukuran dapat diabaikan, bergerak acak terus-menerus, bertumbukan secara lenting sempurna, tanpa gaya tarik di antaranya.</p>
      <p>Partikel gas tidak memiliki satu kelajuan yang sama. <b>Distribusi Maxwell–Boltzmann</b> menunjukkan fraksi partikel untuk tiap kelajuan. Fakta pentingnya: energi kinetik rata-rata partikel sebanding dengan suhu dalam kelvin.</p>
      <div class="eq">${tex(String.raw`KE = \tfrac12 mv^2, \qquad \overline{KE} \propto T`)}</div>
      <p>Jika gas dipanaskan, kurva bergeser ke kanan dan mendatar: lebih banyak molekul cepat dan kelajuan paling mungkin lebih tinggi (merah: N<sub>2</sub> dari 300 K ke ${M.MB.T[1]} K, puncak bergeser dari ${M.vPeak(M.MB.M, 300).toFixed(0)} ke ${M.vPeak(M.MB.M, M.MB.T[1]).toFixed(0)} m/s). Luas di bawah tiap kurva tetap sama: itu adalah seluruh molekul.</p>
      <p>Pada satu suhu, semua gas memiliki energi kinetik rata-rata yang sama. Jadi partikel yang lebih ringan harus bergerak lebih cepat: He pada 300 K (biru) puncaknya ${M.vPeak(M.MB.He, 300).toFixed(0)} m/s, N<sub>2</sub> ${M.vPeak(M.MB.M, 300).toFixed(0)} m/s, dengan sebaran lebih lebar.</p>`,
    cam: { target: [ST.mb, 0.2, 0], az: -4, el: 4, dist: 28 }, lit: 'hot', look: {}, scene: 'mb',
    fig: "Laju dalam gas",
  },
  {
    kicker: '3.6', title: "Penyimpangan dari perilaku ideal", sub: "saat ukuran partikel dan gaya tarik berpengaruh",
    body: `
      <p class="lede">Partikel nyata menempati ruang dan saling tarik-menarik. Hukum gas ideal mengabaikan keduanya, dan berlaku baik saat keduanya tidak berpengaruh: pada tekanan rendah dan suhu tinggi.</p>
      <p>Gambar memplot <i>PV</i>/<i>nRT</i>, yang tepat sama dengan 1 untuk gas ideal. Dua efek menjauhkannya dari nilai itu:</p>
      <p><b>Gaya tarik</b>, pada tekanan sedang dan suhu rendah, ketika partikel cukup dekat dan lambat untuk saling menarik. Gaya ini melunakkan tumbukan dengan dinding, sehingga tekanan nyata <i>lebih kecil</i> daripada ideal dan <i>PV</i>/<i>nRT</i> turun di bawah 1. CO<sub>2</sub> pada ${M.REAL.T} K mencapai ${f(zmin[0])} di dekat ${zmin[1]} atm.</p>
      <p><b>Volume partikel</b>, pada tekanan tinggi, ketika partikel mengisi bagian wadah yang berarti. Ruang gerak yang tersisa kurang dari <i>V</i>, sehingga volume nyata <i>lebih besar</i> daripada ideal dan <i>PV</i>/<i>nRT</i> naik di atas 1.</p>
      <p>Gas dengan gaya antarmolekul lebih kuat (molekul lebih besar, lebih mudah terpolarisasi, atau polar) menyimpang lebih jauh. He, yang hampir tanpa gaya tarik, hanya menunjukkan efek volume.</p>
      <p>Kurva-kurva ini berasal dari persamaan van der Waals; ujian AP menanyakan penalarannya, bukan perhitungan itu.</p>`,
    cam: { target: [ST.real, 0.1, 0], az: -4, el: 4, dist: 28 }, lit: 'co2', look: {}, scene: 'real',
    fig: "Gas nyata: PV/nRT terhadap P",
  },
  {
    kicker: '3.7–3.8', title: "Larutan dan partikelnya", sub: "molaritas, dan bagaimana larutan tampak dari dekat",
    body: `
      <p class="lede"><b>Larutan</b> adalah campuran homogen: komposisinya sama di seluruh bagian, dan partikelnya terlalu kecil untuk mengendap atau disaring. Zat yang jumlahnya lebih banyak adalah <b>pelarut</b>; zat yang terlarut di dalamnya adalah <b>zat terlarut</b>.</p>
      <p><b>Molaritas</b> adalah mol zat terlarut per liter larutan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}M &= \frac{\text{mol solute}}{\text{L solution}} \\ &= \frac{${E7.g.toFixed(3)}\ \text{g} \div ${M.NACL.toFixed(2)}\ \text{g/mol}}{${(E7.mL / 1000).toFixed(4)}\ \text{L}} \\ &= ${M.EX7M.toFixed(3)}\ M\end{aligned}`)}</div>
      <p>NaCl terurai menjadi ion saat larut, sehingga larutan ini ${M.EX7M.toFixed(3)} <i>M</i> dalam Na<sup>+</sup> dan ${M.EX7M.toFixed(3)} <i>M</i> dalam Cl<sup>−</sup>. Pengenceran ${M.DIL.V1.toFixed(1)} mL larutan menjadi ${M.DIL.V2.toFixed(1)} mL mempertahankan mol zat terlarut: <i>M</i><sub>1</sub><i>V</i><sub>1</sub> = <i>M</i><sub>2</sub><i>V</i><sub>2</sub> memberikan ${M.DILM.toFixed(3)} <i>M</i>.</p>
      <p>Gambar partikel suatu larutan harus benar dalam dua hal. <b>Perbandingan</b>: CaCl<sub>2</sub>(<i>aq</i>) memiliki dua Cl<sup>−</sup> untuk tiap Ca<sup>2+</sup>, dan tidak ada satuan CaCl<sub>2</sub>. <b>Orientasi</b>: air mengarahkan oksigennya yang bermuatan negatif parsial ke kation dan hidrogennya yang bermuatan positif parsial ke anion. Tarik-menarik ion–dipol itulah yang menahan tiap ion dalam kulit airnya, seperti pada gambar.</p>`,
    cam: { target: [ST.soln, 0, 0], az: 10, el: 10, dist: 25 }, lit: 'cation', look: {}, scene: 'soln',
    fig: "NaCl dalam air",
  },
  {
    kicker: '3.9', title: "Pemisahan campuran", sub: "kromatografi dan distilasi",
    body: `
      <p class="lede">Bagian-bagian campuran dapat dipisahkan berdasarkan perbedaan gaya antarmolekulnya.</p>
      <p>Dalam <b>kromatografi kertas</b>, pelarut, yaitu <b>fase gerak</b>, naik pada kertas, yaitu <b>fase diam</b>, membawa campuran yang ditotolkan pada garis dasar. Tiap komponen sebagian waktu melekat pada kertas dan sebagian waktu bergerak bersama pelarut; komponen yang lebih kuat tertarik ke kertas bergerak lebih sedikit. Masing-masing diukur dengan <b>faktor retensi</b>:</p>
      <div class="eq">${tex(String.raw`R_f = \frac{\text{spot's distance}}{\text{solvent front's distance}}`)}</div>
      <p>Di sini pelarut telah bergerak ${CHR.front.toFixed(1)} cm, bercak A ${pA.toFixed(1)} cm dan bercak B ${pB.toFixed(1)} cm: <i>R</i><sub>f</sub> = ${(pA / CHR.front).toFixed(2)} dan ${(pB / CHR.front).toFixed(2)}. B ditahan lebih kuat oleh kertas. A murni, yang dijalankan berdampingan, naik sampai tinggi yang sama dengan A dalam campuran, sehingga A teridentifikasi. Kromatografi kolom bekerja dengan cara yang sama, dengan kolom berisi padatan sebagai pengganti kertas.</p>
      <p><b>Distilasi</b> memisahkan cairan berdasarkan titik didihnya. Bila dipanaskan, campuran ${M.DISTIL[0][0]} (t.d. ${M.DISTIL[0][1]} °C) dan ${M.DISTIL[1][0]} (t.d. ${M.DISTIL[1][1].toFixed(0)} °C) menghasilkan uap yang lebih kaya etanol, komponen dengan gaya antarmolekul yang lebih lemah; setelah dikondensasi, uap itu ditampung terpisah.</p>
      <p>Penyaringan tidak dapat memisahkan larutan: partikel zat terlarutnya melewati saringan apa pun.</p>
    `,
    cam: { target: [ST.chrom, 0.2, 0], az: 14, el: 6, dist: 36 }, lit: 'spotB', look: {}, scene: 'chrom',
    fig: "Kromatogram yang sedang berkembang",
  },
  {
    kicker: '3.10', title: "Kelarutan", sub: "sejenis melarutkan sejenis",
    body: `
      <p class="lede">Suatu zat larut dengan baik dalam pelarut jika tarikan yang dapat dibentuknya dengan pelarut sebanding dengan tarikan yang diputuskannya.</p>
      <p>Pelarutan memutuskan tarikan zat terlarut–zat terlarut dan pelarut–pelarut, lalu membentuk tarikan zat terlarut–pelarut. Jika tarikan yang baru jauh lebih lemah, zat terlarut tidak larut.</p>
      <p>Pada gambar, air dan heksana dikocok dengan iodin dan garam, lalu dibiarkan memisah. Air dan heksana tidak bercampur: molekul air saling terikat oleh ikatan hidrogen, dan heksana tidak dapat menggantikannya. Heksana, yang massa jenisnya lebih kecil, mengapung.</p>
      <p>I<sub>2</sub>, yang nonpolar, berakhir di heksana, tempat gaya dispersi dengan heksana menggantikan gaya dispersi yang tadinya terjadi dengan I<sub>2</sub> lain. Na<sup>+</sup> dan Cl<sup>−</sup> tetap di air, tempat gaya ion–dipol dapat "membayar" pemutusan kisi; heksana tidak memiliki dipol untuk diberikan kepada ion-ion itu.</p>
      <p>Aturannya: <b>sejenis melarutkan sejenis</b>. Zat terlarut polar dan ionik larut dalam pelarut polar, yang nonpolar larut dalam pelarut nonpolar. Etanol bercampur dengan air dalam semua perbandingan karena dapat membentuk ikatan hidrogen dengan air.</p>`,
    cam: { target: [ST.solub, -0.2, 0], az: 16, el: 12, dist: 20 }, lit: 'iodine', look: {}, scene: 'solub',
    fig: "Dikocok, lalu didiamkan",
  },
  {
    kicker: '3.11–3.12', title: "Cahaya, spektrum, dan foton", sub: "apa yang dilakukan tiap jenis cahaya pada molekul",
    body: `
      <p class="lede">Cahaya datang sebagai <b>foton</b>, masing-masing membawa energi yang ditentukan oleh frekuensinya. Molekul menyerap foton hanya jika energinya sesuai dengan perubahan yang dapat dialami molekul itu.</p>
      <table class="data">
        <tr><th>daerah</th><th>panjang gelombang</th><th>mengeksitasi</th></tr>
        <tr><td>gelombang mikro</td><td>1 mm–1 m</td><td>rotasi molekul</td></tr>
        <tr><td>inframerah</td><td>700 nm–1 mm</td><td>vibrasi molekul</td></tr>
        <tr><td>tampak, ultraviolet</td><td>10–700 nm</td><td>transisi elektronik</td></tr>
      </table>
      <p>Panjang gelombang dan frekuensi dihubungkan oleh laju cahaya, dan energi mengikuti frekuensi:</p>
      <div class="eq">${tex(String.raw`c = \lambda\nu,\qquad E = h\nu = \frac{hc}{\lambda}`)}</div>
      <p><b>Contoh.</b> Cahaya hijau, λ = ${M.EX11.nm} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\nu &= \frac{c}{\lambda} = \frac{${sciT(M.C, 4)}}{${sciT(lam)}} \\ &= ${sciT(M.nu(lam))}\ \text{s}^{-1}\\ E &= h\nu = (${sciT(M.H, 4)})(${sciT(M.nu(lam))}) \\ &= ${sciT(M.EX11E)}\ \text{J}\end{aligned}`)}</div>
      <p>Per mol foton, ${sci(M.EX11E)} J × ${sci(M.NA, 4)} mol<sup>−1</sup> = ${M.EX11kJ.toFixed(0)} kJ/mol, sebesar energi ikatan: itulah sebabnya sinar UV dapat memutuskan ikatan.</p>
      <p>Panjang gelombang yang lebih pendek berarti frekuensi lebih tinggi dan energi per foton lebih besar. Bahwa cahaya menyalurkan energi dalam paket, satu foton untuk satu elektron, ditunjukkan oleh <b>efek fotolistrik</b>: di bawah frekuensi ambang, tidak ada elektron yang lepas dari logam, seterang apa pun cahayanya.</p>`,
    cam: { target: [ST.spec + 0.6, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'wave', look: {}, scene: 'spec',
    fig: "Spektrum, dan apa yang dieksitasinya",
  },
  {
    kicker: '3.13', title: "Hukum Beer–Lambert", sub: "absorbansi mengukur konsentrasi",
    body: `
      <p class="lede">Sinari larutan dengan cahaya satu panjang gelombang, dan sebagian akan diserap. <b>Absorbans</b> <i>A</i> sebanding dengan konsentrasi spesi yang menyerap:</p>
      <div class="eq">${tex(String.raw`A = \varepsilon b c`)}</div>
      <p><i>b</i> adalah panjang lintasan melalui kuvet (cm), <i>c</i> konsentrasi molar, dan ε <b>absorptivitas molar</b> (M<sup>−1</sup> cm<sup>−1</sup>), sifat zat pada panjang gelombang itu. Panjang gelombang yang dipilih biasanya yang memberi absorbans maksimum, λ<sub>maks</sub>, tempat perubahan <i>c</i> mengubah <i>A</i> paling besar.</p>
      <p>Untuk menentukan konsentrasi yang tidak diketahui, ukur larutan standar dengan konsentrasi yang diketahui dan gambarkan <i>A</i> terhadap <i>c</i>: garis lurus melalui titik asal, dengan gradien ε<i>b</i>. Di sini ε = ${sci(BE.eps)} M<sup>−1</sup> cm<sup>−1</sup> dan <i>b</i> = ${BE.b.toFixed(2)} cm.</p>
      <table class="data">
        <tr><th><i>c</i> (10<sup>−5</sup> M)</th>${BE.stds.map(c => `<td>${(c * 1e5).toFixed(1)}</td>`).join('')}</tr>
        <tr><th><i>A</i></th>${BE.stds.map(c => `<td>${M.absorb(c).toFixed(3)}</td>`).join('')}</tr>
      </table>
      <p>Sampel yang tidak diketahui terbaca <i>A</i> = ${BE.unk.toFixed(3)}, sehingga <i>c</i> = ${BE.unk.toFixed(3)} ÷ (${sci(BE.eps)} × ${BE.b.toFixed(2)}) = ${sci(M.UNKC)} M.</p>
      <p>Apa pun yang menyerap atau menghamburkan cahaya, seperti sidik jari pada kuvet, menaikkan <i>A</i> dan karenanya konsentrasi yang dihitung darinya.</p>`,
    cam: { target: [ST.beer - 0.6, -0.2, 0], az: 4, el: 8, dist: 38 }, lit: 'calib', look: {}, scene: 'beer',
    fig: "Absorbansi terhadap konsentrasi",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const n0 = x => x.toFixed(0);
export const PLATES = {
  water: { text: "Molekul air: bengkok, dengan satu oksigen δ− dan dua hidrogen δ+. Dalam wujud cair, molekul-molekul itu berguling dan bergeser tetapi tetap bersentuhan.", facts: () => [["ikatan O–H", `${M.WATER.oh} Å`], ["sudut H–O–H", `${M.WATER.angle}°`], ['b.p.', "100.0 °C"]] },
  dipole: { text: "Satu molekul air. Oksigen lebih elektronegatif, sehingga rapatan elektron bergeser ke arahnya: δ− pada O, δ+ pada tiap H. Bentuk bengkok membuat dipol-dipolnya tidak saling meniadakan: molekul ini polar.", facts: () => [['δ−', "O, dengan dua pasangan elektron bebas"], ['δ+', "setiap H"]] },
  hbond: { text: "Ikatan hidrogen: H yang terikat pada O, tertarik ke pasangan elektron bebas pada O molekul lain. Masing-masing hanya bertahan sesaat dalam cairan; selalu ada banyak.", facts: s => [["ikatan hidrogen saat ini", `${M.hbonds(s.c).length / 3}`], ["digambar saat H···O <", `${M.WATER.cut} Å`]] },
  ionic: { text: "Natrium klorida: Na⁺ (biru) dan Cl⁻ (putih) berselang-seling dalam kisi kubus, tiap ion dikelilingi enam ion lawannya. Tarikan Coulomb yang kuat: titik leleh tinggi, rapuh.", facts: () => [['m.p.', "801 °C"], ['conducts', "hanya saat melebur atau terlarut"]] },
  network: { text: "Intan: tiap karbon terikat secara kovalen pada empat karbon lain, di seluruh kristal. Melelehkannya berarti memutuskan ikatan kovalen.", facts: () => [['m.p.', "≈ 3550 °C"], ['conducts', 'no']] },
  molecular: { text: "Iodin padat: molekul I₂ yang dipertahankan di tempatnya hanya oleh gaya dispersi. Ikatan I–I tidak terganggu saat meleleh.", facts: () => [['m.p.', "114 °C"], ['conducts', 'no']] },
  metallic: { text: "Tembaga: kisi kation. Lapisan-lapisannya dapat bergeser tanpa memutuskan ikatan, sehingga logam dapat ditempa dan ditarik.", facts: () => [['m.p.', "1085 °C"], ['conducts', "ya, dalam wujud padat"]] },
  electrons: { text: "Elektron valensi tidak dimiliki satu atom pun. Terdelokalisasi dan bebas bergerak, elektron itu menghantarkan arus dan menyatukan kation-kation.", facts: () => [['carriers', 'electrons'], ['bonding', 'metallic']] },
  solidbox: { text: "Zat padat: partikel saling bersentuhan dan tetap pada tempatnya, bergetar di sekitarnya. Bentuk tetap, volume tetap.", facts: () => [['spacing', 'touching'], ['motion', 'vibration']] },
  liquidbox: { text: "Zat cair: partikel masih bersentuhan, sedekat pada zat padat, tetapi bergerak saling melewati. Volume tetap, bentuk tidak tetap.", facts: () => [['spacing', 'touching'], ['motion', "menggelincir, berguling"]] },
  gasbox: { text: "Gas: partikel berjauhan, bergerak lurus sampai bertumbukan satu sama lain atau dengan dinding. Gas memenuhi kotak dan mudah dimampatkan.", facts: () => [['spacing', "berjauhan"], ['motion', "bergerak bebas"]] },
  cylinder: { text: `Silinder berisi ${G.n.toFixed(4)} mol gas: n tetap, sehingga P hanya bergantung pada T dan V.`, facts: () => [['n', `${G.n.toFixed(4)} mol`]] },
  piston: { text: "Piston menentukan volume. Mendorongnya masuk pada T tetap membuat partikel berdesakan: lebih banyak tumbukan per detik pada tiap sentimeter persegi.", facts: s => [['V', `${M.gasV(s.c).toFixed(3)} L`]] },
  gas: { text: "Gasnya. Tiap tumbukan pada dinding adalah dorongan kecil; tekanan adalah gaya totalnya per luas. Partikel bergerak makin cepat saat T naik.", facts: s => { const V_ = M.gasV(s.c), T = M.gasT(s.c); return [['V', `${V_.toFixed(3)} L`], ['T', `${n0(T)} K`], ["P = nRT/V", `${M.gasP(G.n, T, V_).toFixed(3)} atm`]]; } },
  cold: { text: "Nitrogen pada 300 K. Puncaknya adalah laju yang paling mungkin; ekor panjang di sisi kanan adalah sedikit molekul yang sangat cepat.", facts: () => [["laju paling mungkin", `${n0(M.vPeak(M.MB.M, 300))} m/s`], ["EK rata-rata", `${sci(M.keAvg(300))} J`]] },
  hot: { text: "Nitrogen yang sama, dipanaskan. Kurvanya mendatar dan bergeser ke kanan: lebih banyak molekul berlaju tinggi, energi kinetik rata-rata sebanding dengan T.", facts: s => { const T = M.mbT(s.c); return [['T', `${n0(T)} K`], ["laju paling mungkin", `${n0(M.vPeak(M.MB.M, T))} m/s`], ["EK rata-rata", `${sci(M.keAvg(T))} J`]]; } },
  light: { text: "Helium pada 300 K: energi kinetik rata-rata sama dengan nitrogen, dibawa oleh partikel yang tujuh kali lebih ringan, sehingga lebih cepat.", facts: () => [["massa molar", `${M.MB.He} g/mol`], ["laju paling mungkin", `${n0(M.vPeak(M.MB.He, 300))} m/s`]] },
  ideal: { text: "Gas ideal: PV/nRT = 1 pada setiap tekanan.", facts: () => [['PV/nRT', '1']] },
  co2: { text: "CO₂: mudah terpolarisasi, dengan gaya dispersi yang kuat. Tarikan menang lebih dulu dan Z turun; pada tekanan tinggi volume molekul itu sendiri yang menang dan Z naik.", facts: s => { const p = M.realP(s.c); return [['P', `${n0(p)} atm`], ['PV/nRT', f(M.zAtP(M.REAL.gases.CO2, p), 3)]]; } },
  he: { text: "Helium: dua elektron, hampir tanpa tarikan. Hanya volume atomnya yang terlihat, dan Z naik terus di atas 1.", facts: s => { const p = M.realP(s.c); return [['P', `${n0(p)} atm`], ['PV/nRT', f(M.zAtP(M.REAL.gases.He, p), 3)]]; } },
  cation: { text: "Ion natrium dalam air, dengan atom-atom oksigen menghadap ke arahnya: ujung δ− tiap molekul air ke ion positif. Tarikan ion–dipol.", facts: () => [['ion', 'Na⁺'], ["air menghadapkan ke sana", "O (δ−)"]] },
  anion: { text: "Ion klorida dalam air, tiap tetangga mengarahkan satu hidrogen kepadanya: ujung δ+ ke ion negatif.", facts: () => [['ion', 'Cl⁻'], ["air menghadapkan ke sana", "H (δ+)"]] },
  solvent: { text: `Pelarutnya. Dalam ${E7.mL.toFixed(1)} mL larutan yang mengandung ${M.EX7mol.toFixed(4)} mol NaCl, konsentrasinya ${M.EX7M.toFixed(3)} M.`, facts: () => [['[Na⁺]', `${M.EX7M.toFixed(3)} M`], ['[Cl⁻]', `${M.EX7M.toFixed(3)} M`]] },
  beaker: { text: "Fase gerak, naik secara kapilaritas. Garis depan pelarut menandai sejauh mana ia telah bergerak.", facts: s => [['front', `${M.chromFront(s.c).toFixed(2)} cm`]] },
  strip: { text: "Fase diam: kertas kromatografi, selulosa yang polar. Garis dasar pensil menandai tempat campuran ditotolkan.", facts: () => [['baseline', "di atas permukaan pelarut"]] },
  spotA: { text: "Komponen A: kurang kuat tertahan oleh kertas, sehingga mampu mengikuti pelarut.", facts: s => { const fr = M.chromFront(s.c); return [['moved', `${(M.CHROM.spots[0].rf * fr).toFixed(2)} cm`], ['R_f', '0.75']]; } },
  spotB: { text: "Komponen B: lebih kuat tertarik ke kertas, sehingga tertinggal.", facts: s => { const fr = M.chromFront(s.c); return [['moved', `${(M.CHROM.spots[1].rf * fr).toFixed(2)} cm`], ['R_f', '0.30']]; } },
  stdA: { text: "A murni pada jalurnya sendiri: R_f sama dengan bercak A pada campuran, jadi A ada dalam campuran.", facts: () => [['R_f', '0.75']] },
  waterlayer: { text: "Air: polar, berikatan hidrogen, massa jenis 1.00 g/mL. Air tetap terpisah dari heksana.", facts: () => [['IMFs', "ikatan H, dipol, dispersi"]] },
  hexane: { text: "Heksana, C₆H₁₄: nonpolar, massa jenis 0.66 g/mL, sehingga mengapung di atas air.", facts: () => [['IMFs', "dispersi saja"]] },
  iodine: { text: "I₂: nonpolar. Tarikan dispersi ke heksana serupa dengan yang dimilikinya dalam zat padat; ke air, tarikan itu tidak dapat menggantikan ikatan hidrogen air.", facts: s => [['settled', `${(100 * M.solubU(s.c)).toFixed(0)} %`]] },
  ions: { text: "Na⁺ dan Cl⁻: tertahan dalam air oleh gaya ion–dipol. Heksana, yang tanpa dipol, tidak dapat \"membayar\" penarikan ion-ion itu dari kisi.", facts: () => [['solvent', 'water']] },
  spectrum: { text: "Spektrum elektromagnetik pada skala logaritmik panjang gelombang. Tiap langkah ke kiri berarti frekuensi sepuluh kali lipat dan energi per foton sepuluh kali lipat.", facts: s => { const l = 10 ** M.specLog(s.c); return [['λ', `${sci(l)} m`], ['region', M.region(M.specLog(s.c)).name]]; } },
  wave: { text: "Cahayanya, dengan panjang gelombang yang menyapu seluruh spektrum (digambar dengan skala yang dimampatkan). E = hc/λ.", facts: s => { const l = 10 ** M.specLog(s.c); return [['λ', `${sci(l)} m`], ['ν', `${sci(M.nu(l))} s⁻¹`], ["E per foton", `${sci(M.Ephoton(l))} J`]]; } },
  molecule: { text: "HCl menanggapi cahaya: gelombang mikro membuatnya berotasi, inframerah membuat ikatannya bervibrasi, cahaya tampak dan UV mengeksitasi elektron.", facts: s => [['now', M.region(M.specLog(s.c)).does]] },
  cuvette: { text: `Larutan dalam kuvet, panjang lintasan ${BE.b.toFixed(2)} cm. Makin gelap berarti makin pekat, makin banyak cahaya yang diserap.`, facts: s => { const c = M.beerC(s.c); return [['c', `${sci(c)} M`], ['A', M.absorb(c).toFixed(3)]]; } },
  beam: { text: "Cahaya lampu masuk, cahaya yang diteruskan keluar. Fraksi yang diteruskan adalah 10^(−A).", facts: s => { const A = M.absorb(M.beerC(s.c)); return [['A', A.toFixed(3)], ["% yang diteruskan", `${(100 * M.transmit(A)).toFixed(1)} %`]]; } },
  calib: { text: "Lima larutan standar dan garis yang melalui titik-titiknya: A = εbc, garis lurus melalui titik asal dengan gradien εb.", facts: () => [["gradien εb", `${sci(BE.eps * BE.b)} M⁻¹`], ['standards', `${BE.stds.length}`]] },
  unknown: { text: "Nilai yang tidak diketahui: baca absorbansinya ke arah garis, lalu turun ke konsentrasi, atau bagi dengan εb.", facts: () => [['A', BE.unk.toFixed(3)], ['c', `${sci(M.UNKC)} M`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/substances.mjs

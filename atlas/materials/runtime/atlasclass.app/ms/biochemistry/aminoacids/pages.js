// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const G = M.GLY;
// worked examples: histidine and aspartate side chains at the pH of blood
const His = M.AMINO.find(a => a[0] === 'His'), Asp = M.AMINO.find(a => a[0] === 'Asp');
const hisRatio = 10 ** (M.PH_CELL - His[3]), hisProt = 100 / (1 + hisRatio);
const aspRatio = 10 ** (M.PH_CELL - Asp[3]);
const mass300 = 300 * M.RESIDUE / 1000;
const levY = 10 ** (M.levYears - Math.floor(M.levYears));
const byClass = k => M.AMINO.filter(a => a[2] === k);
const sci = (m, e) => `${m.toFixed(1)} × 10<sup>${e}</sup>`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Asid amino dan protein", sub: "dua puluh blok binaan, satu bentuk terlipat",
    body: `
      <p class="lede">Setiap protein dalam setiap organisma ialah rantai yang dibina daripada ${M.STANDARD} asid amino yang sama. Susunan asid amino itu menentukan bagaimana rantai terlipat, dan lipatan itu menentukan apa yang dilakukan oleh protein.</p>
      <p>Rajah menunjukkan alanina, asid amino kedua paling ringkas, di sebelah imej cerminnya. Kedua-duanya mempunyai <b>karbon α</b> di tengah yang membawa empat kumpulan berbeza: kumpulan amino (nitrogen biru), kumpulan karboksil (oksigen merah), satu hidrogen, dan rantai sisi, iaitu <b>kumpulan R</b> (karbon merah). Kumpulan R ialah satu-satunya bahagian yang berbeza antara satu asid amino dengan yang lain.</p>
      <p>Bab ini bermula daripada satu asid amino hingga protein terlipat: bagaimana asid amino memperoleh dan kehilangan proton, bagaimana sifat dua puluh rantai sisi itu, bagaimana ikatan peptida menyambungkannya menjadi tulang belakang yang tegar, dan bagaimana tulang belakang itu bergelung menjadi heliks dan kepingan serta terlipat menjadi bentuk yang berfungsi.</p>
      <p>Bab ini mengandaikan kimia am: asid dan bes, ikatan kovalen dan tak kovalen, serta tenaga bebas.</p>`,
    cam: { target: [ST.aa, 0, 0], az: 0, el: 8, dist: 36 }, lit: null, look: {}, scene: 'aa',
    fig: "Alanina dan imej cerminnya",
  },
  {
    kicker: '1.1', title: "Asid amino", sub: "karbon α dengan empat kumpulan berbeza",
    body: `
      <p class="lede">Asid α-amino mempunyai kumpulan amino dan kumpulan karboksil pada karbon yang sama, iaitu karbon α, bersama satu hidrogen dan kumpulan R.</p>
      <p>Dengan empat kumpulan berbeza di sekelilingnya, karbon α ialah <b>pusat kiral</b>: molekul dan imej cerminnya tidak boleh ditindihkan antara satu sama lain, sama seperti tangan kiri tidak boleh ditindihkan pada tangan kanan. Kedua-dua bentuk itu ialah <b>enantiomer</b>, bernama <b>L</b> dan <b>D</b>. Hanya glisina, yang kumpulan R-nya ialah hidrogen kedua, tidak mempunyai pusat kiral.</p>
      <p>Asid amino dalam protein semuanya <b>L</b>. Ribosom dan enzim yang memuatkan asid amino pada tRNA hanya mengecam bentuk L. Asid D-amino memang wujud dalam alam semula jadi, dalam dinding sel bakteria dan sesetengah antibiotik peptida, tetapi ia diletakkan di sana oleh enzim lain.</p>
      <p>Dalam air pada pH hampir 7, kedua-dua hujung tidak neutral. Kumpulan karboksil telah melepaskan protonnya (–COO<sup>−</sup>) dan kumpulan amino telah menerima satu (–NH<sub>3</sub><sup>+</sup>). Molekul yang mempunyai kedua-dua cas tanpa cas bersih ialah <b>zwitterion</b>, seperti yang dilukis dalam rajah.</p>
      <p>Apabila disambung dalam protein, asid amino dipanggil <b>residu</b>: apa yang tinggal selepas satu air disingkirkan untuk memaut setiap satu kepada yang berikutnya. Satu residu berjisim ${M.RESIDUE} dalton secara purata, jadi protein dengan 300 residu mempunyai jisim kira-kira 300 × ${M.RESIDUE} = ${mass300} kDa.</p>`,
    cam: { target: [ST.aa, 0, 0], az: 0, el: 10, dist: 32 }, lit: 'lAla', look: {}, scene: 'aa',
    fig: "L dan D: imej cermin",
  },
  {
    kicker: '1.2', title: "Asid amino sebagai asid dan bes", sub: "pKa, pentitratan dan titik isoelektrik",
    body: `
      <p class="lede">Asid amino membawa sekurang-kurangnya dua kumpulan yang boleh melepaskan proton. Kumpulan yang mana telah melakukannya bergantung pada pH, dan itu menentukan cas molekul.</p>
      <p><b>Persamaan Henderson–Hasselbalch</b> mengaitkan pH dengan nisbah dua bentuk sesuatu kumpulan:</p>
      <div class="eq">${tex(String.raw`\mathrm{pH} = \mathrm{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`)}</div>
      <p>Apabila pH = p<i>K</i><sub>a</sub>, kedua-dua bentuk adalah sama. Setiap satu unit pH di atas p<i>K</i><sub>a</sub> mendarabkan nisbah dengan sepuluh.</p>
      <p>Rajah menitratkan glisina, bermula dalam keadaan terprotonan sepenuhnya, dengan bes. Terdapat dua dataran, satu bagi setiap kumpulan. Berhampiran yang pertama, p<i>K</i><sub>a1</sub> = ${G.pKa1}, karboksil melepaskan protonnya; berhampiran yang kedua, p<i>K</i><sub>a2</sub> = ${G.pKa2}, kumpulan amino melepaskan protonnya. Setiap dataran ialah kawasan <b>penimbalan</b>: bes yang ditambah mengubah pH hanya sedikit kerana ia digunakan untuk menyingkirkan proton.</p>
      <p>Di antara kedua-duanya, pada <b>titik isoelektrik</b>, hampir setiap molekul ialah zwitterion, tanpa cas bersih. Bagi asid amino tanpa rantai sisi yang boleh mengion, pI ialah purata dua p<i>K</i><sub>a</sub>:</p>
      <div class="eq">${tex(String.raw`\mathrm{pI} = \tfrac{1}{2}(${G.pKa1} + ${G.pKa2}) = ${M.pI.toFixed(2)}`)}</div>
      <p><b>Contoh penyelesaian.</b> Rantai sisi histidina mempunyai p<i>K</i><sub>a</sub> ${His[3].toFixed(2)}. Pada pH ${M.PH_CELL}, [A<sup>−</sup>]/[HA] = 10<sup>${f1(M.PH_CELL - His[3])}</sup> = ${f1(hisRatio)}, jadi ${f1(hisProt)}% rantai sisi histidina membawa proton. Oleh sebab p<i>K</i><sub>a</sub>-nya hampir 7, histidina boleh memberi atau menerima proton pada pH sel, itulah sebabnya ia muncul dalam begitu banyak tapak aktif enzim. Rantai sisi aspartat (p<i>K</i><sub>a</sub> ${Asp[3]}) ternyahproton kira-kira ${Math.round(aspRatio).toLocaleString('en-US')} kepada 1.</p>`,
    cam: { target: [ST.titr, -0.6, 0], az: 0, el: 4, dist: 44 }, lit: 'curve', look: {}, scene: 'titr',
    fig: "Glisina dititrat dengan bes",
  },
  {
    kicker: '1.3', title: "Dua puluh rantai sisi", sub: "dikelompokkan mengikut cara ia bertemu air",
    body: `
      <p class="lede">Kumpulan R yang menjadikan dua puluh asid amino berbeza. Ia dikelompokkan mengikut kekutuban: sejauh mana kuat ia berinteraksi dengan air.</p>
      <table class="data">
        <tr><th>kelas</th><th>asid amino</th></tr>
        ${M.CLASSES.map(C => `<tr><td>${C.name}</td><td>${byClass(C.k).map(a => `${a[0]} (${a[1]})`).join(', ')}</td></tr>`).join('')}
      </table>
      <ul>
        <li>Rantai sisi <b>tak berkutub, alifatik</b> ialah hidrokarbon. Ia berkelompok bersama di dalam protein terlipat, jauh daripada air. Glisina yang terkecil dan paling fleksibel; rantai sisi prolina melengkung kembali ke kumpulan amino sendiri, membentuk bengkokan yang tegar.</li>
        <li>Rantai sisi <b>aromatik</b> membawa gelang. Tirosina dan triptofan menyerap cahaya ultraungu pada 280 nm, iaitu cara kepekatan protein biasanya diukur.</li>
        <li>Rantai sisi <b>berkutub, tak bercas</b> membentuk ikatan hidrogen dengan air. Dua sisteina boleh dioksidakan untuk membentuk <b>ikatan disulfida</b> kovalen, yang mengunci bahagian-bahagian protein bersama.</li>
        <li>Rantai sisi <b>bercas</b> terion sepenuhnya pada pH 7 (kecuali histidina, sebahagian): lisina dan arginina positif, aspartat dan glutamat negatif. Ia terletak di permukaan dan membentuk ikatan ion (<b>titian garam</b>).</li>
      </ul>
      <p>p<i>K</i><sub>a</sub> rantai sisi: ${M.AMINO.filter(a => a[3]).map(a => `${a[0]} ${a[3].toFixed(2)}`).join(', ')}.</p>`,
    cam: { target: [ST.side, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'cls0', look: {}, scene: 'side',
    fig: "Dua puluh itu, mengikut kelas",
  },
  {
    kicker: '1.4', title: "Ikatan peptida", sub: "tegar dan rata, dengan dua pusingan bagi setiap residu",
    body: `
      <p class="lede">Ikatan peptida menyambungkan karbon karboksil satu asid amino kepada nitrogen amino asid amino berikutnya, dengan membebaskan satu air. Resonans menjadikannya tegar.</p>
      <p>Pasangan elektron tunggal nitrogen dikongsi dengan karbonil, jadi ikatan C–N separa ganda dua. Panjangnya ${M.BOND.CN} Å: antara ikatan tunggal C–N (${M.BOND.single} Å) dengan ikatan ganda dua C=N (${M.BOND.double} Å). Ia tidak berputar. Enam atom di sekelilingnya, kedua-dua karbon α, C, O, N dan H-nya, terletak pada satu satah, iaitu <b>kumpulan peptida</b>, hampir selalu dalam susunan <i>trans</i>, dengan dua karbon α di sisi yang bertentangan.</p>
      <p>Jadi tulang belakang ialah rantai plat rata yang berengsel pada karbon α. Setiap residu hanya mempunyai dua ikatan yang boleh berputar: <b>φ</b> (phi), pada ikatan N–Cα, dan <b>ψ</b> (psi), pada ikatan Cα–C. Bentuk tulang belakang protein ialah senarai pasangan (φ, ψ)-nya.</p>
      <p>Kebanyakan pasangan akan menolak atom ke dalam satu sama lain. Pasangan yang dibenarkan diplot pada <b>plot Ramachandran</b>, dan ia berkelompok dalam dua kawasan: heliks α tangan kanan, berhampiran (${M.ANGLES.helix[0]}°, ${M.ANGLES.helix[1]}°), dan kepingan β, berhampiran (${M.ANGLES.sheet[0]}°, ${M.ANGLES.sheet[1]}°). Rajah berayun di antara kedua-duanya.</p>`,
    cam: { target: [ST.pep, 0, 0], az: 18, el: 14, dist: 30 }, lit: 'plane1', look: {}, scene: 'pep',
    fig: "Satah peptida berputar pada φ dan ψ",
  },
  {
    kicker: '1.5', title: "Heliks dan kepingan", sub: "struktur sekunder, dipegang oleh ikatan hidrogen tulang belakang",
    body: `
      <p class="lede">Struktur sekunder ialah bentuk tulang belakang yang tetap dan berulang, dipegang bersama oleh ikatan hidrogen antara kumpulan C=O dan N–H tulang belakang itu sendiri.</p>
      <p><b>Heliks α.</b> Tulang belakang melilit menjadi gelung tangan kanan dengan ${M.HELIX.perTurn} residu setiap lilitan. Setiap residu naik ${M.HELIX.rise} Å sepanjang paksi, jadi satu lilitan ialah ${M.HELIX.perTurn} × ${M.HELIX.rise} = ${M.pitch.toFixed(1)} Å. C=O residu <i>n</i> membentuk ikatan hidrogen dengan N–H residu <i>n</i> + ${M.HB_GAP}, jadi setiap C=O dan N–H tulang belakang di dalam heliks terikat, dengan ikatan itu hampir selari dengan paksi. Rantai sisi menghala ke luar.</p>
      <p><b>Kepingan β.</b> Tulang belakang hampir memanjang sepenuhnya, kira-kira ${M.SHEET.rise} Å bagi setiap residu, secara zigzag. Dua atau lebih untai terletak bersebelahan dan membentuk ikatan hidrogen merentasinya, <b>selari</b> (untai bergerak ke arah yang sama) atau <b>antiselari</b> (arah bertentangan, seperti yang dilukis). Rantai sisi menghala secara berselang-seli ke atas dan ke bawah kepingan.</p>
      <p>Sesetengah residu lebih cenderung kepada salah satu. Prolina memecahkan heliks (nitrogennya tidak mempunyai H untuk didermakan dan gelangnya menghalang lilitan); glisina, yang terlalu fleksibel, banyak terdapat dalam <b>belokan β</b> yang ketat yang menghubungkan untai.</p>
      <p><b>Contoh penyelesaian.</b> Heliks 36 residu membuat 36 / ${M.HELIX.perTurn} = ${36 / M.HELIX.perTurn} lilitan dan panjangnya 36 × ${M.HELIX.rise} = ${36 * M.HELIX.rise} Å; 36 residu yang sama sebagai untai β memanjang kira-kira 36 × ${M.SHEET.rise} = ${36 * M.SHEET.rise} Å.</p>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 8, dist: 38 }, lit: 'hbonds', look: {}, scene: 'helix',
    fig: "Heliks α dan kepingan β",
  },
  {
    kicker: '1.6', title: "Pelipatan", sub: "struktur tertier dan kuaterner, dan mengapa ia bertahan",
    body: `
      <p class="lede">Rantai terlipat menjadi struktur tertiernya kerana bentuk terlipat mempunyai tenaga bebas yang lebih rendah. Perbezaannya kecil, dan maklumatnya terdapat dalam jujukan.</p>
      <p><b>Struktur tertier</b> ialah susunan 3D seluruh rantai; <b>struktur kuaterner</b> ialah cara beberapa rantai bersesuaian bersama. Kedua-duanya dipegang kebanyakannya oleh interaksi lemah: <b>kesan hidrofobik</b> (rantai sisi tak berkutub tertanam, membebaskan air tersusun di sekelilingnya, satu keuntungan dalam entropi), ikatan hidrogen, titian garam, sentuhan van der Waals, dan, dalam sesetengah protein, ikatan disulfida.</p>
      <p>Pelipatan mengorbankan entropi rantai itu sendiri demi interaksi tersebut, dan kedua-duanya hampir saling membatalkan. Protein terlipat yang lazim lebih stabil daripada bentuk tak terlipatnya hanya sebanyak ${M.FOLD.dGlo}–${M.FOLD.dGhi} kJ/mol, iaitu tenaga beberapa ikatan hidrogen. Itulah sebabnya haba, pH yang ekstrem, detergen atau urea <b>menyahasli</b> protein dengan begitu mudah.</p>
      <p><b>Eksperimen Anfinsen.</b> Ribonuklease, dinyahasli dengan urea dan disulfidanya diturunkan, terlipat semula menjadi enzim aktif apabila urea disingkirkan secara perlahan-lahan. Jujukan sahaja menyimpan maklumat untuk lipatan itu.</p>
      <p><b>Paradoks Levinthal.</b> Rantai ${M.LEVINTHAL.n} residu, setiap satu boleh mengambil ${M.LEVINTHAL.states} bentuk, mempunyai ${M.LEVINTHAL.states}<sup>${M.LEVINTHAL.n}</sup> = 10<sup>${M.levCount}</sup> konformasi. Mengambil sampel satu setiap 10<sup>${Math.log10(M.LEVINTHAL.tryS)}</sup> s akan mengambil masa kira-kira ${sci(levY, Math.floor(M.levYears))} tahun. Protein sebenar terlipat dalam milisaat hingga saat, jadi pelipatan bukan pencarian rawak: rantai meluncur menuruni <b>corong lipatan</b>, setiap keadaan separa terlipat lebih rendah dan lebih padat daripada yang sebelumnya. Banyak protein dibantu oleh <b>pendamping</b> (chaperone), yang menghalang rantai separa terlipat daripada menggumpal.</p>`,
    cam: { target: [ST.fold, 0, 0], az: 0, el: 22, dist: 38 }, lit: 'chain', look: {}, scene: 'fold',
    fig: "Menuruni corong lipatan",
  },
];

export const PLATES = {
  lAla: { text: "L-Alanina, seperti yang terdapat dalam protein. Karbon α memegang empat kumpulan berbeza: amino, karboksil, hidrogen dan kumpulan R metil.", facts: () => [["pusat kiral", "karbon α"], ["cas bersih pada pH 7", "0 (zwitterion)"]] },
  dAla: { text: "D-Alanina: atom yang sama, terikat dengan cara yang sama, dipantulkan. Tiada putaran yang boleh menindihkannya pada bentuk L.", facts: () => [["dalam protein", 'never'], ["terdapat dalam", "dinding sel bakteria"]] },
  mirror: { text: "Cermin menukar dua kumpulan di sekeliling karbon α. Glisina, dengan dua hidrogen di situ, ialah imej cermin dirinya sendiri.", facts: () => [] },
  curve: { text: "pH melawan bes yang ditambah. Setiap bahagian mendatar ialah penimbal: satu kumpulan menukar protonnya.", facts: s => { const e = M.titrE(s.c); return [["OH⁻ ditambah", `${f2(e)} eq`], ['pH', f2(M.titrPH(e))]]; } },
  pka: { text: "Pada setiap pKa, separuh daripada kumpulan itu telah kehilangan protonnya. pI terletak di tengah-tengah antara kedua-duanya.", facts: () => [["pKa₁ (–COOH)", `${G.pKa1}`], ["pKa₂ (–NH₃⁺)", `${G.pKa2}`], ['pI', M.pI.toFixed(2)]] },
  forms: { text: "Bahagian glisina dalam setiap bentuk pada pH sekarang: kation, zwitterion, anion.", facts: s => { const F = M.glyForms(M.titrPH(M.titrE(s.c))); return [['cation', `${Math.round(F[0] * 100)}%`], ['zwitterion', `${Math.round(F[1] * 100)}%`], ['anion', `${Math.round(F[2] * 100)}%`]]; } },
  ...Object.fromEntries(M.CLASSES.map((C, k) => [`cls${k}`, { text: `Rantai sisi yang ${C.name}.`, facts: () => byClass(C.k).map(a => [`${a[0]} (${a[1]})`, a[3] ? `pKa rantai sisi ${a[3].toFixed(2)}` : '']) }])),
  plane1: { text: "Satu kumpulan peptida: enam atom pada satu satah. Ikatan peptida C–N yang merah separa ganda dua, jadi ia tidak boleh berputar.", facts: () => [['C–N', `${M.BOND.CN} Å`], ["tunggal, ganda dua", `${M.BOND.single}, ${M.BOND.double} Å`]] },
  plane2: { text: "Kumpulan peptida berikutnya. Sudutnya dengan yang pertama ditetapkan hanya oleh φ dan ψ pada karbon α di antara kedua-duanya.", facts: () => [['φ', `${Math.round(LIVE.phi)}°`], ['ψ', `${Math.round(LIVE.psi)}°`]] },
  rgroup: { text: "Rantai sisi residu 2, pada karbon α di antara dua satah. Rantai sisi yang besar menyingkirkan banyak pasangan (φ, ψ).", facts: () => [] },
  helix: { text: "Heliks α tangan kanan: tulang belakang bergelung, rantai sisi menghala ke luar. Setiap residu keempat ditandakan merah.", facts: () => [["residu setiap lilitan", `${M.HELIX.perTurn}`], ["kenaikan setiap residu", `${M.HELIX.rise} Å`], ['pitch', `${M.pitch.toFixed(1)} Å`]] },
  hbonds: { text: "Ikatan hidrogen tulang belakang: dalam heliks dari residu n ke n + 4; dalam kepingan terus merentasi antara untai.", facts: () => [["heliks, C=O n ke N–H", `n + ${M.HB_GAP}`]] },
  sheet: { text: "Dua untai memanjang bergerak dalam arah bertentangan, terikat hidrogen merentasinya.", facts: () => [["bagi setiap residu", `kira-kira ${M.SHEET.rise} Å`]] },
  funnel: { text: "Lakaran landskap tenaga. Bibirnya lebar (bentuk tak terlipat yang tidak terkira); dasarnya sempit (satu bentuk asli).", facts: () => [["kestabilan lipatan", `${M.FOLD.dGlo}–${M.FOLD.dGhi} kJ/mol`]] },
  chain: { text: "Rantai yang sedang terlipat: setiap langkah ke bawah lebih padat dan lebih rendah dalam tenaga bebas, sehingga mencapai keadaan asli.", facts: s => [['progress', `${Math.round(M.foldU(s.c) * 100)}%`]] },
  native: { text: "Keadaan asli: protein terlipat yang berfungsi. Jujukannya sahaja menentukan kedudukannya.", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/aminoacids.mjs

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
    kicker: "Bab 1", title: "Asam amino dan protein", sub: "dua puluh blok penyusun, satu bentuk terlipat",
    body: `
      <p class="lede">Setiap protein pada setiap organisme adalah rantai yang tersusun dari ${M.STANDARD} asam amino yang sama. Urutan asam amino itu menentukan bagaimana rantai melipat, dan lipatan itu menentukan apa yang dikerjakan protein.</p>
      <p>Gambar ini menunjukkan alanin, asam amino paling sederhana kedua, di samping bayangan cerminnya. Keduanya memiliki <b>karbon α</b> di tengah yang mengikat empat gugus berbeda: gugus amino (nitrogen biru), gugus karboksil (oksigen merah), sebuah hidrogen, dan rantai samping, yaitu <b>gugus R</b> (karbon merah). Gugus R adalah satu-satunya bagian yang berbeda dari satu asam amino ke asam amino lainnya.</p>
      <p>Bab ini bergerak dari satu asam amino menuju protein yang terlipat: bagaimana asam amino memperoleh dan melepas proton, seperti apa dua puluh rantai samping itu, bagaimana ikatan peptida menggabungkannya menjadi tulang punggung yang kaku, dan bagaimana tulang punggung itu menggulung menjadi heliks dan lembaran lalu melipat menjadi bentuk yang berfungsi.</p>
      <p>Bab ini mengandaikan pengetahuan kimia umum: asam dan basa, ikatan kovalen dan nonkovalen, serta energi bebas.</p>`,
    cam: { target: [ST.aa, 0, 0], az: 0, el: 8, dist: 36 }, lit: null, look: {}, scene: 'aa',
    fig: "Alanin dan bayangan cerminnya",
  },
  {
    kicker: '1.1', title: "Asam amino", sub: "karbon α dengan empat gugus berbeda",
    body: `
      <p class="lede">Asam α-amino memiliki gugus amino dan gugus karboksil pada karbon yang sama, yaitu karbon α, bersama sebuah hidrogen dan gugus R.</p>
      <p>Dengan empat gugus berbeda di sekelilingnya, karbon α adalah <b>pusat kiral</b>: molekul dan bayangan cerminnya tidak dapat saling ditumpukkan, sama seperti tangan kiri tidak dapat ditumpukkan pada tangan kanan. Kedua bentuk itu adalah <b>enantiomer</b>, yang dinamai <b>L</b> dan <b>D</b>. Hanya glisin, yang gugus R-nya berupa hidrogen kedua, tidak memiliki pusat kiral.</p>
      <p>Asam amino dalam protein semuanya berbentuk <b>L</b>. Ribosom dan enzim yang memasang asam amino pada tRNA hanya mengenali bentuk L. Asam D-amino memang ada di alam, pada dinding sel bakteri dan beberapa antibiotik peptida, tetapi dipasang di sana oleh enzim lain.</p>
      <p>Dalam air dengan pH sekitar 7, tidak ada ujung yang netral. Gugus karboksil telah melepas protonnya (–COO<sup>−</sup>) dan gugus amino telah menerima satu (–NH<sub>3</sub><sup>+</sup>). Molekul dengan kedua muatan tersebut dan tanpa muatan neto adalah <b>zwitterion</b>, seperti yang digambarkan pada gambar.</p>
      <p>Ketika bergabung dalam protein, asam amino disebut <b>residu</b>: sisa setelah satu molekul air dilepaskan untuk menghubungkan masing-masing dengan yang berikutnya. Sebuah residu rata-rata bermassa ${M.RESIDUE} dalton, sehingga protein dengan 300 residu memiliki massa sekitar 300 × ${M.RESIDUE} = ${mass300} kDa.</p>`,
    cam: { target: [ST.aa, 0, 0], az: 0, el: 10, dist: 32 }, lit: 'lAla', look: {}, scene: 'aa',
    fig: "L dan D: bayangan cermin",
  },
  {
    kicker: '1.2', title: "Asam amino sebagai asam dan basa", sub: "pKa, titrasi, dan titik isoelektrik",
    body: `
      <p class="lede">Asam amino membawa sedikitnya dua gugus yang dapat melepas proton. Gugus mana yang sudah melepasnya bergantung pada pH, dan itu menentukan muatan molekul.</p>
      <p><b>Persamaan Henderson–Hasselbalch</b> menghubungkan pH dengan perbandingan dua bentuk suatu gugus:</p>
      <div class="eq">${tex(String.raw`\mathrm{pH} = \mathrm{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`)}</div>
      <p>Ketika pH = p<i>K</i><sub>a</sub>, kedua bentuk sama banyak. Setiap kenaikan satu satuan pH di atas p<i>K</i><sub>a</sub> mengalikan perbandingan dengan sepuluh.</p>
      <p>Gambar ini menitrasi glisin, yang dimulai dalam keadaan terprotonasi penuh, dengan basa. Ada dua dataran, satu untuk setiap gugus. Di dekat yang pertama, p<i>K</i><sub>a1</sub> = ${G.pKa1}, karboksil melepas protonnya; di dekat yang kedua, p<i>K</i><sub>a2</sub> = ${G.pKa2}, gugus amino melepas protonnya. Setiap dataran adalah daerah <b>penyangga</b>: basa yang ditambahkan hanya sedikit mengubah pH karena terpakai untuk melepas proton.</p>
      <p>Di antara keduanya, pada <b>titik isoelektrik</b>, hampir setiap molekul berupa zwitterion, tanpa muatan neto. Untuk asam amino tanpa rantai samping yang dapat terionisasi, pI adalah rata-rata dari kedua p<i>K</i><sub>a</sub>:</p>
      <div class="eq">${tex(String.raw`\mathrm{pI} = \tfrac{1}{2}(${G.pKa1} + ${G.pKa2}) = ${M.pI.toFixed(2)}`)}</div>
      <p><b>Contoh soal.</b> Rantai samping histidin memiliki p<i>K</i><sub>a</sub> ${His[3].toFixed(2)}. Pada pH ${M.PH_CELL}, [A<sup>−</sup>]/[HA] = 10<sup>${f1(M.PH_CELL - His[3])}</sup> = ${f1(hisRatio)}, sehingga ${f1(hisProt)}% rantai samping histidin membawa proton. Karena p<i>K</i><sub>a</sub>-nya mendekati 7, histidin dapat memberi atau menerima proton pada pH sel, itulah sebabnya ia muncul di banyak sisi aktif enzim. Rantai samping aspartat (p<i>K</i><sub>a</sub> ${Asp[3]}) terdeprotonasi sekitar ${Math.round(aspRatio).toLocaleString('en-US')} banding 1.</p>`,
    cam: { target: [ST.titr, -0.6, 0], az: 0, el: 4, dist: 44 }, lit: 'curve', look: {}, scene: 'titr',
    fig: "Glisin dititrasi dengan basa",
  },
  {
    kicker: '1.3', title: "Dua puluh rantai samping", sub: "dikelompokkan menurut cara mereka berinteraksi dengan air",
    body: `
      <p class="lede">Gugus R membuat dua puluh asam amino berbeda satu sama lain. Gugus-gugus ini dikelompokkan menurut kepolaran: seberapa kuat mereka berinteraksi dengan air.</p>
      <table class="data">
        <tr><th>kelas</th><th>asam amino</th></tr>
        ${M.CLASSES.map(C => `<tr><td>${C.name}</td><td>${byClass(C.k).map(a => `${a[0]} (${a[1]})`).join(', ')}</td></tr>`).join('')}
      </table>
      <ul>
        <li>Rantai samping <b>nonpolar, alifatik</b> adalah hidrokarbon. Mereka berkumpul di bagian dalam protein yang terlipat, jauh dari air. Glisin paling kecil dan paling fleksibel; rantai samping prolin melengkung kembali ke gugus aminonya sendiri, sehingga membentuk tekukan yang kaku.</li>
        <li>Rantai samping <b>aromatik</b> membawa cincin. Tirosin dan triptofan menyerap sinar ultraviolet pada 280 nm, yang biasanya dipakai untuk mengukur konsentrasi protein.</li>
        <li>Rantai samping <b>polar, tak bermuatan</b> membentuk ikatan hidrogen dengan air. Dua sistein dapat dioksidasi membentuk <b>ikatan disulfida</b> kovalen, yang mengunci bagian-bagian protein.</li>
        <li>Rantai samping <b>bermuatan</b> terionisasi penuh pada pH 7 (kecuali histidin, sebagian): lisin dan arginin positif, aspartat dan glutamat negatif. Mereka berada di permukaan dan membentuk ikatan ion (<b>jembatan garam</b>).</li>
      </ul>
      <p>p<i>K</i><sub>a</sub> rantai samping: ${M.AMINO.filter(a => a[3]).map(a => `${a[0]} ${a[3].toFixed(2)}`).join(', ')}.</p>`,
    cam: { target: [ST.side, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'cls0', look: {}, scene: 'side',
    fig: "Kedua puluhnya, menurut kelas",
  },
  {
    kicker: '1.4', title: "Ikatan peptida", sub: "kaku dan datar, dengan dua putaran per residu",
    body: `
      <p class="lede">Ikatan peptida menghubungkan karbon karboksil dari satu asam amino dengan nitrogen amino dari asam amino berikutnya, sambil melepaskan satu molekul air. Resonansi membuatnya kaku.</p>
      <p>Pasangan elektron bebas nitrogen dibagi dengan karbonil, sehingga ikatan C–N sebagian berupa ikatan rangkap. Panjangnya ${M.BOND.CN} Å: di antara ikatan tunggal C–N (${M.BOND.single} Å) dan ikatan rangkap C=N (${M.BOND.double} Å). Ikatan ini tidak berputar. Keenam atom di sekitarnya, kedua karbon α, C, O, N, dan H-nya, terletak pada satu bidang, yaitu <b>gugus peptida</b>, hampir selalu dalam susunan <i>trans</i>, dengan kedua karbon α berada di sisi yang berlawanan.</p>
      <p>Jadi tulang punggung adalah rantai pelat datar yang berengsel pada karbon α. Setiap residu hanya memiliki dua ikatan yang dapat berputar: <b>φ</b> (phi), pada ikatan N–Cα, dan <b>ψ</b> (psi), pada ikatan Cα–C. Bentuk tulang punggung protein adalah daftar pasangan (φ, ψ)-nya.</p>
      <p>Sebagian besar pasangan akan membuat atom-atom saling bertabrakan. Pasangan yang diperbolehkan diplot pada <b>plot Ramachandran</b>, dan mengelompok di dua daerah: heliks α putar kanan, di dekat (${M.ANGLES.helix[0]}°, ${M.ANGLES.helix[1]}°), dan lembaran β, di dekat (${M.ANGLES.sheet[0]}°, ${M.ANGLES.sheet[1]}°). Gambar ini berayun di antara keduanya.</p>`,
    cam: { target: [ST.pep, 0, 0], az: 18, el: 14, dist: 30 }, lit: 'plane1', look: {}, scene: 'pep',
    fig: "Bidang peptida berputar pada φ dan ψ",
  },
  {
    kicker: '1.5', title: "Heliks dan lembaran", sub: "struktur sekunder, ditahan oleh ikatan hidrogen tulang punggung",
    body: `
      <p class="lede">Struktur sekunder adalah bentuk tulang punggung yang teratur dan berulang, ditahan oleh ikatan hidrogen antara gugus C=O dan N–H pada tulang punggung itu sendiri.</p>
      <p><b>Heliks α.</b> Tulang punggung melilit menjadi kumparan putar kanan dengan ${M.HELIX.perTurn} residu per putaran. Setiap residu naik ${M.HELIX.rise} Å sepanjang sumbu, sehingga satu putaran adalah ${M.HELIX.perTurn} × ${M.HELIX.rise} = ${M.pitch.toFixed(1)} Å. C=O residu <i>n</i> berikatan hidrogen dengan N–H residu <i>n</i> + ${M.HB_GAP}, sehingga setiap C=O dan N–H tulang punggung di dalam heliks terikat, dengan ikatan yang hampir sejajar sumbu. Rantai samping mengarah ke luar.</p>
      <p><b>Lembaran β.</b> Tulang punggung hampir terentang penuh, sekitar ${M.SHEET.rise} Å per residu, berbentuk zigzag. Dua untai atau lebih terletak berdampingan dan berikatan hidrogen secara menyilang, <b>paralel</b> (untai berjalan searah) atau <b>antiparalel</b> (berlawanan arah, seperti pada gambar). Rantai samping mengarah bergantian ke atas dan ke bawah lembaran.</p>
      <p>Beberapa residu lebih menyukai salah satunya. Prolin merusak heliks (nitrogennya tidak memiliki H untuk disumbangkan dan cincinnya menghalangi putaran); glisin, yang terlalu fleksibel, umum dijumpai pada <b>tikungan β</b> rapat yang menghubungkan untai.</p>
      <p><b>Contoh soal.</b> Heliks dengan 36 residu membuat 36 / ${M.HELIX.perTurn} = ${36 / M.HELIX.perTurn} putaran dan panjangnya 36 × ${M.HELIX.rise} = ${36 * M.HELIX.rise} Å; 36 residu yang sama sebagai untai β terentang sekitar 36 × ${M.SHEET.rise} = ${36 * M.SHEET.rise} Å.</p>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 8, dist: 38 }, lit: 'hbonds', look: {}, scene: 'helix',
    fig: "Heliks α dan lembaran β",
  },
  {
    kicker: '1.6', title: "Pelipatan", sub: "struktur tersier dan kuartener, dan mengapa bertahan",
    body: `
      <p class="lede">Rantai melipat menjadi struktur tersiernya karena bentuk terlipat memiliki energi bebas yang lebih rendah. Selisihnya kecil, dan informasinya ada pada urutan.</p>
      <p><b>Struktur tersier</b> adalah susunan 3D seluruh rantai; <b>struktur kuartener</b>, cara beberapa rantai saling menyatu. Keduanya ditahan terutama oleh interaksi lemah: <b>efek hidrofobik</b> (rantai samping nonpolar terpendam, membebaskan air yang tertata di sekelilingnya, sehingga entropi naik), ikatan hidrogen, jembatan garam, kontak van der Waals, dan, pada beberapa protein, ikatan disulfida.</p>
      <p>Pelipatan mengorbankan entropi rantai itu sendiri demi interaksi-interaksi tersebut, dan keduanya hampir saling meniadakan. Protein terlipat yang umum hanya lebih stabil daripada bentuk tak terlipatnya sebesar ${M.FOLD.dGlo}–${M.FOLD.dGhi} kJ/mol, energi beberapa ikatan hidrogen. Itulah sebabnya panas, pH ekstrem, deterjen, atau urea begitu mudah membuat protein <b>terdenaturasi</b>.</p>
      <p><b>Percobaan Anfinsen.</b> Ribonuklease, yang didenaturasi dengan urea dan disulfidanya direduksi, melipat kembali menjadi enzim aktif ketika urea dihilangkan perlahan. Urutan saja memuat informasi untuk lipatan itu.</p>
      <p><b>Paradoks Levinthal.</b> Rantai dengan ${M.LEVINTHAL.n} residu, masing-masing dapat mengambil ${M.LEVINTHAL.states} bentuk, memiliki ${M.LEVINTHAL.states}<sup>${M.LEVINTHAL.n}</sup> = 10<sup>${M.levCount}</sup> konformasi. Mengambil sampel satu konformasi setiap 10<sup>${Math.log10(M.LEVINTHAL.tryS)}</sup> s akan memakan waktu sekitar ${sci(levY, Math.floor(M.levYears))} tahun. Protein sebenarnya melipat dalam milidetik hingga detik, jadi pelipatan bukan pencarian acak: rantai meluncur menuruni <b>corong pelipatan</b>, setiap keadaan yang terlipat sebagian lebih rendah dan lebih padat daripada sebelumnya. Banyak protein dibantu oleh <b>chaperone</b>, yang mencegah rantai setengah terlipat menggumpal.</p>`,
    cam: { target: [ST.fold, 0, 0], az: 0, el: 22, dist: 38 }, lit: 'chain', look: {}, scene: 'fold',
    fig: "Menuruni corong pelipatan",
  },
];

export const PLATES = {
  lAla: { text: "L-Alanin, seperti yang dijumpai dalam protein. Karbon α mengikat empat gugus berbeda: amino, karboksil, hidrogen, dan gugus R metil.", facts: () => [["pusat kiral", "karbon α"], ["muatan neto pada pH 7", "0 (zwitterion)"]] },
  dAla: { text: "D-Alanin: atom yang sama, terikat dengan cara yang sama, dicerminkan. Tidak ada rotasi yang dapat menumpukkannya pada bentuk L.", facts: () => [["dalam protein", 'never'], ["ditemukan pada", "dinding sel bakteri"]] },
  mirror: { text: "Cermin menukar dua gugus di sekitar karbon α. Glisin, dengan dua hidrogen di sana, adalah bayangan cerminnya sendiri.", facts: () => [] },
  curve: { text: "pH terhadap basa yang ditambahkan. Setiap bagian datar adalah penyangga: satu gugus yang menukar protonnya.", facts: s => { const e = M.titrE(s.c); return [["OH⁻ yang ditambahkan", `${f2(e)} eq`], ['pH', f2(M.titrPH(e))]]; } },
  pka: { text: "Pada setiap pKa, setengah dari gugus itu telah kehilangan protonnya. pI terletak di tengah-tengah keduanya.", facts: () => [["pKa₁ (–COOH)", `${G.pKa1}`], ["pKa₂ (–NH₃⁺)", `${G.pKa2}`], ['pI', M.pI.toFixed(2)]] },
  forms: { text: "Bagian glisin dalam setiap bentuk pada pH saat ini: kation, zwitterion, anion.", facts: s => { const F = M.glyForms(M.titrPH(M.titrE(s.c))); return [['cation', `${Math.round(F[0] * 100)}%`], ['zwitterion', `${Math.round(F[1] * 100)}%`], ['anion', `${Math.round(F[2] * 100)}%`]]; } },
  ...Object.fromEntries(M.CLASSES.map((C, k) => [`cls${k}`, { text: `Rantai samping yang ${C.name}.`, facts: () => byClass(C.k).map(a => [`${a[0]} (${a[1]})`, a[3] ? `pKa rantai samping ${a[3].toFixed(2)}` : '']) }])),
  plane1: { text: "Satu gugus peptida: enam atom pada satu bidang. Ikatan peptida C–N yang merah sebagian berupa ikatan rangkap, sehingga tidak dapat berputar.", facts: () => [['C–N', `${M.BOND.CN} Å`], ["tunggal, rangkap", `${M.BOND.single}, ${M.BOND.double} Å`]] },
  plane2: { text: "Gugus peptida berikutnya. Sudutnya terhadap yang pertama ditentukan hanya oleh φ dan ψ pada karbon α di antara keduanya.", facts: () => [['φ', `${Math.round(LIVE.phi)}°`], ['ψ', `${Math.round(LIVE.psi)}°`]] },
  rgroup: { text: "Rantai samping residu 2, pada karbon α di antara kedua bidang. Rantai samping yang besar menyingkirkan banyak pasangan (φ, ψ).", facts: () => [] },
  helix: { text: "Heliks α putar kanan: tulang punggung menggulung, rantai samping mengarah ke luar. Setiap residu keempat ditandai merah.", facts: () => [["residu per putaran", `${M.HELIX.perTurn}`], ["kenaikan per residu", `${M.HELIX.rise} Å`], ['pitch', `${M.pitch.toFixed(1)} Å`]] },
  hbonds: { text: "Ikatan hidrogen tulang punggung: di dalam heliks dari residu n ke n + 4; pada lembaran lurus menyilang antar untai.", facts: () => [["heliks, C=O dari n ke N–H dari", `n + ${M.HB_GAP}`]] },
  sheet: { text: "Dua untai terentang yang berjalan berlawanan arah, berikatan hidrogen secara menyilang.", facts: () => [["per residu", `sekitar ${M.SHEET.rise} Å`]] },
  funnel: { text: "Sketsa lanskap energi. Tepinya lebar (tak terhitung bentuk tak terlipat); dasarnya sempit (satu bentuk asli).", facts: () => [["kestabilan lipatan", `${M.FOLD.dGlo}–${M.FOLD.dGhi} kJ/mol`]] },
  chain: { text: "Rantai yang melipat: setiap langkah turun lebih padat dan lebih rendah energi bebasnya, hingga mencapai keadaan asli.", facts: s => [['progress', `${Math.round(M.foldU(s.c) * 100)}%`]] },
  native: { text: "Keadaan asli: protein yang terlipat dan berfungsi. Urutannya saja yang menentukan posisinya.", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/aminoacids.mjs

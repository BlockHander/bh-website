// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const r0 = x => f(x, 0);
const C = M.CMP, Bd = M.BEND, I = M.ION;
const neg = x => (x < 0 ? '−' + -x : '' + x);

export const PAGES = [
  {
    kicker: "Bab 6", title: "Keramik, polimer, dan komposit", sub: "melampaui logam",
    body: `
      <p class="lede">Joran pancing terbuat dari kaca, tetapi bisa melengkung dua kali lipat tanpa patah. Rahasianya adalah komposit: serat kaca (merah) dalam plastik.</p>
      <p>Logam hanyalah salah satu kelas utama material. <b>Keramik</b> (oksida, nitrida, karbida, kaca) adalah senyawa logam dan nonlogam, yang ditahan oleh ikatan ion dan kovalen: keras, kaku, tahan panas, dan getas. <b>Polimer</b> (plastik dan karet) adalah rantai panjang atom karbon: ringan, mudah dibentuk, dan lunak dibandingkan dengan logam. <b>Komposit</b> menggabungkan dua material untuk mendapatkan sifat yang tidak dimiliki masing-masing.</p>
      <p>Bab ini membahas masing-masing secara bergiliran: bagaimana ion-ion tersusun dalam kristal keramik dan mengapa keramik patah dengan cara seperti itu; apa itu rantai polimer, bagaimana strukturnya menentukan apakah ia meleleh, dan bagaimana polimer berperilaku di bawah beban; serta bagaimana kekakuan komposit serat mengikuti dari bagian-bagiannya.</p>`,
    cam: { target: [SC.fibers - 0.7, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'fiber', look: {}, scene: 'fibers',
    fig: "Komposit serat kaca",
  },
  {
    kicker: '6.1', title: "Struktur kristal keramik", sub: "keseimbangan muatan dan rasio jari-jari",
    body: `
      <p class="lede">Kristal keramik dibangun dari ion: <b>kation</b> positif (biasanya logam, dan lebih kecil) dan <b>anion</b> negatif. Dua hal menentukan bagaimana ion-ion itu tersusun.</p>
      <p>Pertama, kristal harus netral secara listrik: NaCl punya satu Na<sup>+</sup> untuk setiap Cl<sup>−</sup>, CaF<sub>2</sub> satu Ca<sup>2+</sup> untuk dua F<sup>−</sup>. Kedua, ukuran. Kation stabil jika menyentuh semua anion di sekelilingnya, sehingga berapa banyak anion yang dapat mengelilinginya, yaitu <b>bilangan koordinasi</b>nya, bergantung pada rasio jari-jari <i>r</i><sub>C</sub>/<i>r</i><sub>A</sub>:</p>
      <table class="data"><tr><th><i>r</i><sub>C</sub>/<i>r</i><sub>A</sub></th><th>koordinasi</th><th>geometri</th></tr>
        ${M.CN_RULES.map(([a, b, n, g]) => `<tr><td>${a === 0 ? '< ' + b.toFixed(3) : a.toFixed(3) + '–' + b.toFixed(3)}</td><td>${n}</td><td>${g}</td></tr>`).join('')}</table>
      <p>Untuk natrium klorida, ${I['Na⁺']}/${I['Cl⁻']} = ${f(M.R_NACL, 3)}: setiap Na<sup>+</sup> berada dalam oktahedron enam Cl<sup>−</sup>, yaitu struktur <b>garam batu</b> (kiri pada gambar; MgO dan FeO memilikinya juga). Sesium lebih besar: ${I['Cs⁺']}/${I['Cl⁻']} = ${f(M.R_CSCL, 3)}, koordinasi 8, dan CsCl mengambil susunan kubik sederhana Cl<sup>−</sup> dengan Cs<sup>+</sup> di pusatnya (kanan).</p>
      <p>Massa jenis dapat dihitung dari selnya. Pada garam batu, ion-ion bersentuhan di sepanjang rusuk kubus, sehingga <i>a</i> = 2(<i>r</i><sub>Na</sub> + <i>r</i><sub>Cl</sub>) = ${f(M.NACL_A, 3)} nm, dan setiap sel berisi empat unit NaCl:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{n'(A_C + A_A)}{V_C N_A} = \frac{4(${M.A_NA} + ${M.A_CL})}{(${f(M.NACL_A, 3)}\times10^{-7}\ \text{cm})^3(6.022\times10^{23})} = ${f(M.NACL_RHO)}\ \text{g/cm}^3`)}</div>
      <p>Nilai terukurnya adalah ${M.NACL_RHO_MEAS} g/cm<sup>3</sup>.</p>`,
    cam: { target: [SC.ionic + 0.4, 0, 0], az: 24, el: 14, dist: 34 }, lit: 'naclcation', look: {}, scene: 'ionic',
    fig: "Garam batu dan sesium klorida",
  },
  {
    kicker: '6.2', title: "Perilaku mekanik keramik", sub: "kuat, kaku, dan getas",
    body: `
      <p class="lede">Pada suhu ruang, keramik hampir selalu patah sebelum berdeformasi plastis. Pada kristal ionik hanya sedikit sistem slip yang bekerja, karena slip akan mendorong ion-ion bermuatan sama saling berdekatan.</p>
      <p>Uji tarik pada keramik sulit dilakukan (keramik patah di penjepit, dan ketidaklurusan sekecil apa pun membengkokkannya), sehingga kekuatan diukur dengan <b>lentur</b>. Sebuah batang berpenampang persegi panjang bertumpu pada dua penumpu dan dibebani di tengah sampai patah. Permukaan bawahnya meregang (merah), dan retakan dimulai di sana, pada suatu cacat. <b>Kekuatan lentur</b> adalah</p>
      <div class="eq">${tex(String.raw`\sigma_{fs} = \frac{3F_fL}{2bd^2}`)}</div>
      <p><b>Contoh.</b> Sebuah batang alumina hipotetis, lebar <i>b</i> = ${Bd.b} mm dan tinggi <i>d</i> = ${Bd.d} mm, pada penumpu yang berjarak ${Bd.L} mm, patah pada ${Bd.F} N:</p>
      <div class="eq">${tex(String.raw`\sigma_{fs} = \frac{3(${Bd.F})(${Bd.L})}{2(${Bd.b})(${Bd.d})^2} = ${r0(M.BEND_S)}\ \text{MPa}`)}</div>
      <p>Kekuatan terukur tersebar luas, karena setiap spesimen patah pada cacat terburuknya sendiri. Keramik sekitar sepuluh kali lebih kuat saat ditekan daripada saat ditarik: tekanan menutup retakan, bukan membukanya.</p>
      <p>Pori juga merupakan cacat, dan menurunkan kekakuan. Untuk alumina (<i>E</i><sub>0</sub> = ${M.POR.E0} GPa) dengan fraksi pori <i>P</i> = ${M.POR.P}, <i>E</i> = <i>E</i><sub>0</sub>(1 − 1.9<i>P</i> + 0.9<i>P</i><sup>2</sup>) = ${r0(M.POR_E)} GPa.</p>`,
    cam: { target: [SC.flex, 0.6, 0], az: 14, el: 12, dist: 30 }, lit: 'tensionface', look: {}, scene: 'flex',
    fig: "Uji lentur tiga titik",
  },
  {
    kicker: '6.3', title: "Molekul polimer", sub: "unit berulang dan berat molekul",
    body: `
      <p class="lede">Polimer adalah molekul yang terdiri dari ribuan unit kecil identik dalam satu rantai. Polietilena, plastik yang paling umum, adalah etilena, C<sub>2</sub>H<sub>4</sub>, yang disambung ujung ke ujung.</p>
      <p>Setiap karbon berikatan kovalen dengan dua karbon dalam rantai dan dua hidrogen. Bagian terkecil rantai yang berulang adalah <b>unit berulang</b> (merah), —CH<sub>2</sub>—CH<sub>2</sub>— untuk polietilena. Ganti satu hidrogen dengan klorin dan rantainya menjadi poli(vinil klorida), PVC; ganti keempatnya dengan fluorin dan jadilah Teflon, PTFE.</p>
      <p>Rantai dalam sebuah sampel tidak semuanya sama panjang, jadi berat molekul adalah rata-rata. <b>Rata-rata jumlah</b> memberi bobot pada setiap rentang ukuran menurut banyaknya rantai di dalamnya; <b>rata-rata berat</b> menurut massa di dalamnya:</p>
      <div class="eq">${tex(String.raw`\bar M_n = \sum x_i M_i,\qquad \bar M_w = \sum w_i M_i`)}</div>
      <p>Untuk distribusi satu sampel dalam tujuh rentang, keduanya memberikan ${r0(M.MN)} dan ${r0(M.MWW)} g/mol. <b>Derajat polimerisasi</b> adalah jumlah rata-rata unit berulang dalam satu rantai:</p>
      <div class="eq">${tex(String.raw`DP = \frac{\bar M_n}{m}`)}</div>
      <p><b>Contoh.</b> Sebuah polietilena hipotetis dengan <i>M̄<sub>n</sub></i> = ${M.PE_MN.toLocaleString('en-US')} g/mol. Unit berulangnya adalah 2(${M.AW.C}) + 4(${M.AW.H}) = ${f(M.MER.polyethylene)} g/mol, sehingga <i>DP</i> = ${r0(M.PE_DP)}. Rantai yang lebih panjang lebih banyak kusut, yang menaikkan titik leleh dan kekuatan.</p>`,
    cam: { target: [SC.chain - 0.4, 0, 0], az: 0, el: 18, dist: 32 }, lit: 'mer', look: {}, scene: 'chain',
    fig: "Sebuah rantai polietilena",
  },
  {
    kicker: '6.4', title: "Struktur molekul", sub: "termoplastik dan termoset",
    body: `
      <p class="lede">Apa yang tersambung pada rantai sama pentingnya dengan apa bahan penyusun rantai itu.</p>
      <ul><li>Rantai <b>linear</b> hanya disambung ujung ke ujung. Rantai tetangga ditahan oleh gaya van der Waals yang lemah dan ikatan hidrogen, sehingga dapat bergeser (gambar mengguncangnya).</li>
        <li>Rantai <b>bercabang</b> punya rantai samping yang menjaga jarak antarrantai, sehingga massa jenis turun: polietilena massa jenis rendah bercabang, massa jenis tinggi hampir linear.</li>
        <li>Rantai <b>berikatan silang</b> terikat pada rantai tetangganya oleh ikatan kovalen (merah). Karet diikat silang dengan belerang ketika <b>divulkanisasi</b>.</li>
        <li>Polimer <b>jaringan</b> punya unit dengan tiga atau lebih ikatan aktif dan membentuk satu jaring 3D, seperti epoksi dan fenol-formaldehida.</li></ul>
      <p>Ini membagi polimer menurut responsnya terhadap panas. <b>Termoplastik</b> (linear atau bercabang) melunak saat dipanaskan dan mengeras saat didinginkan, berulang kali, sehingga dapat dicetak dan didaur ulang. <b>Termoset</b> (banyak berikatan silang atau jaringan) mengeras selamanya setelah curing: pemanasan tidak melunakkannya, dan panas yang berlebihan memutus ikatan dan mengarangkannya. Termoset umumnya lebih keras, lebih kuat, dan lebih stabil terhadap suhu.</p>`,
    cam: { target: [SC.structures, 0, 0], az: 0, el: 8, dist: 44 }, lit: 'crosslinked', look: {}, scene: 'structures',
    fig: "Linear, bercabang, berikatan silang, dan jaringan",
  },
  {
    kicker: '6.5', title: "Kristalinitas, pelelehan, dan transisi gelas", sub: "T_g dan T_m",
    body: `
      <p class="lede">Rantai polimer dapat berjajar dan terlipat menjadi kristal teratur, tetapi rantai panjang yang kusut jarang berhasil melakukannya di semua tempat. Sebagian besar polimer bersifat <b>semikristalin</b>: daerah kristalin dalam daerah amorf.</p>
      <p>Rantai linear dengan gugus samping yang kecil dan teratur paling mudah mengkristal; rantai bercabang, berikatan silang, atau tak beraturan paling sulit. Kristalinitas yang lebih tinggi berarti massa jenis, kekakuan, dan kekuatan yang lebih tinggi.</p>
      <p>Panaskan sebuah polimer dan amati <b>volume spesifik</b>nya (volume per gram). Kristal meleleh pada <b>suhu leleh</b> <i>T<sub>m</sub></i>, dengan lonjakan. Polimer amorf tidak punya lonjakan; pada <b>suhu transisi gelas</b> <i>T<sub>g</sub></i> kemiringannya berubah ketika ia berubah dari gelas kaku menjadi padatan seperti karet. Polimer semikristalin (merah) memperlihatkan keduanya. (Kurvanya hipotetis.)</p>
      <table class="data"><tr><th>polimer</th><th><i>T<sub>g</sub></i> (°C)</th><th><i>T<sub>m</sub></i> (°C)</th></tr>
        ${M.TGM.map(([n, g, m]) => `<tr><td>${n}</td><td>${neg(g)}</td><td>${m}</td></tr>`).join('')}</table>
      <p>Itulah sebabnya polietilena lentur pada suhu ruang (di atas <i>T<sub>g</sub></i>-nya) dan polistirena seperti kaca dan getas (di bawahnya). Rantai kaku, gugus samping yang besar, dan gugus polar menaikkan kedua suhu itu.</p>`,
    cam: { target: [SC.polyT, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'semi', look: {}, scene: 'polyT',
    fig: "Volume spesifik terhadap suhu",
  },
  {
    kicker: '6.6', title: "Perilaku mekanik polimer", sub: "getas, plastis, dan elastomer",
    body: `
      <p class="lede">Polimer diuji seperti logam, tetapi kurvanya punya tiga bentuk, dan semuanya berubah kuat menurut suhu dan seberapa cepat polimer ditarik.</p>
      <ul><li>Polimer <b>getas</b> (biru) berperilaku seperti keramik: hampir linear sampai patah.</li>
        <li>Polimer <b>plastis</b> (merah) luluh, lalu membentuk leher. Pada logam, leher terus menyempit; pada polimer, rantai di dalam leher berjajar dan menguat, sehingga leher menyebar di sepanjang spesimen, dan tegangan naik lagi sebelum patah.</li>
        <li><b>Elastomer</b> (hitam) adalah rantai yang sedikit berikatan silang di atas <i>T<sub>g</sub></i>-nya. Penarikan membuka gulungan rantai; ikatan silang menariknya kembali. Elastomer memanjang beberapa kali panjangnya dan pulih.</li></ul>
      <p>Modulus polimer berkisar dari sekitar 7 MPa sampai 4 GPa (logam: 48 sampai 410 GPa) dan kekuatan tariknya dari sekitar 10 sampai 100 MPa. Memanaskan polimer, atau menariknya lebih lambat, menurunkan modulus dan kekuatannya dan menaikkan keuletannya. (Ketiga kurvanya hipotetis.)</p>`,
    cam: { target: [SC.pss, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'plastic', look: {}, scene: 'pss',
    fig: "Tiga jenis kurva tegangan–regangan polimer",
  },
  {
    kicker: '6.7', title: "Komposit berpenguat serat", sub: "aturan campuran",
    body: `
      <p class="lede"><b>Komposit</b> adalah dua material atau lebih yang digabungkan: <b>matriks</b> yang kontinu dan <b>fase terdispersi</b> di dalamnya. Beton adalah kerikil dalam semen; fiberglass adalah serat kaca dalam polimer.</p>
      <p>Tarik komposit sepanjang serat kontinu yang searah, maka serat dan matriks meregang bersama (<b>isoregangan</b>). Masing-masing menanggung tegangan sebanding dengan modulusnya, dan modulus komposit adalah rata-rata berbobot volume, yaitu <b>aturan campuran</b>:</p>
      <div class="eq">${tex(String.raw`E_{cl} = E_mV_m + E_fV_f`)}</div>
      <p><b>Contoh.</b> Serat kaca (<i>E<sub>f</sub></i> = ${C.Ef} GPa) sebanyak ${C.Vf * 100} vol% dalam poliester (<i>E<sub>m</sub></i> = ${C.Em} GPa):</p>
      <div class="eq">${tex(String.raw`E_{cl} = (${C.Em})(${C.Vm.toFixed(1)}) + (${C.Ef})(${C.Vf}) = ${f(M.E_CL, 1)}\ \text{GPa},\qquad \frac{F_f}{F_m} = \frac{E_fV_f}{E_mV_m} = ${f(M.LOAD_RATIO, 1)}`)}</div>
      <p>Serat menanggung beban ${f(M.LOAD_RATIO, 1)} kali lipat beban yang ditanggung matriks. Jika ditarik tegak lurus serat, keduanya menanggung tegangan yang sama (<b>isotegangan</b>) dan modulusnya jauh lebih rendah:</p>
      <div class="eq">${tex(String.raw`E_{ct} = \frac{E_mE_f}{V_mE_f + V_fE_m} = ${f(M.E_CT)}\ \text{GPa}`)}</div>
      <p>Kedua garis pada grafik membatasi modulus untuk arah pembebanan mana pun. Komposit serat searah sangat kaku pada satu arah dan lemah pada arah lainnya, sehingga komponen dibuat dari lapisan-lapisan yang disusun pada sudut berbeda.</p>`,
    cam: { target: [SC.fibers - 0.7, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'upper', look: {}, scene: 'fibers',
    fig: "Modulus longitudinal dan transversal",
  },
  {
    kicker: '6.8', title: "Panjang serat dan matriks", sub: "mengapa serat harus cukup panjang",
    body: `
      <p class="lede">Beban masuk ke serat melalui matriks, oleh geser di sepanjang permukaan serat. Di dekat setiap ujung serat, panjangnya tidak cukup untuk membangun tegangan penuh.</p>
      <p>Serat mencapai kekuatan penuhnya hanya jika lebih panjang daripada <b>panjang kritis</b>:</p>
      <div class="eq">${tex(String.raw`l_c = \frac{\sigma_f^*d}{2\tau_c}`)}</div>
      <p>σ<sub><i>f</i></sub>* adalah kekuatan serat, <i>d</i> diameternya, dan τ<sub><i>c</i></sub> kekuatan geser ikatan antara serat dan matriks (atau matriks, jika lebih rendah). Untuk serat kaca hipotetis dengan σ<sub><i>f</i></sub>* = ${M.LC.sf} MPa dan <i>d</i> = ${M.LC.d * 1000} µm dalam matriks dengan τ<sub><i>c</i></sub> = ${M.LC.tau} MPa,</p>
      <div class="eq">${tex(String.raw`l_c = \frac{(${M.LC.sf})(${M.LC.d})}{2(${M.LC.tau})} = ${f(M.LC_L, 3)}\ \text{mm}`)}</div>
      <p>Serat yang jauh lebih panjang daripada <i>l<sub>c</sub></i> (lebih dari sekitar 15 kali) dianggap <b>kontinu</b> dan menanggung hampir seluruh bagiannya; serat yang jauh lebih pendek nyaris tidak memperkuat sama sekali. Dalam komposit, matriks juga mengikat serat, melindungi permukaannya dari goresan yang akan memulai retakan, dan mencegah retakan pada satu serat menjalar ke serat berikutnya.</p>
      <p>Memilih di antara semua kelas ini adalah pertukaran: logam untuk ketangguhan, keramik untuk kekerasan dan panas, polimer untuk keringanan dan kemudahan dibentuk, dan komposit untuk mendapatkan lebih dari satu.</p>`,
    cam: { target: [SC.fibers - 5.2, 0, 0], az: 30, el: 18, dist: 20 }, lit: 'matrix', look: {}, scene: 'fibers',
    fig: "Matriks menyalurkan beban ke serat",
  },
];

export const PLATES = {
  nacl: { text: "Garam batu: anion Cl⁻ (kertas) pada kisi kubik berpusat muka, Na⁺ di celah oktahedral di antaranya.", facts: () => [['a', `${f(M.NACL_A, 3)} nm`], ["NaCl per sel", '4'], ['ρ', `${f(M.NACL_RHO)} g/cm³`]] },
  naclcation: { text: "Ion natrium: masing-masing menyentuh enam ion klorida, di sudut-sudut sebuah oktahedron.", facts: () => [['r_Na⁺', `${I['Na⁺']} nm`], ['r_C/r_A', f(M.R_NACL, 3)], ['coordination', '6']] },
  cscl: { text: "Sesium klorida: Cl⁻ di sudut-sudut kubus, Cs⁺ di pusatnya. Ini bukan BCC: kedua posisi itu diisi ion yang berbeda.", facts: () => [['a', `${f(M.CSCL_A, 3)} nm`]] },
  csclcation: { text: "Ion sesium: cukup besar untuk menyentuh delapan ion klorida.", facts: () => [['r_Cs⁺', `${I['Cs⁺']} nm`], ['r_C/r_A', f(M.R_CSCL, 3)], ['coordination', '8']] },
  bar: { text: "Batang keramik persegi panjang, dibebani pada lentur tiga titik.", facts: () => [['b', `${Bd.b} mm`], ['d', `${Bd.d} mm`]] },
  supports: { text: "Dua rol di bawah batang, berjarak bentang L.", facts: () => [['L', `${Bd.L} mm`]] },
  bendload: { text: "Beban, ditekan ke bawah di tengah bentang.", facts: () => [["F saat patah", `${Bd.F} N`]] },
  tensionface: { text: "Permukaan bawah, dalam keadaan tarik. Tegangan paling tinggi di sini, di tengah bentang, dan retakan dimulai pada suatu cacat di permukaan ini.", facts: () => [['σ_fs', `${r0(M.BEND_S)} MPa`]] },
  carbons: { text: "Tulang punggung karbon, berbentuk zigzag: sudut C–C–C sekitar 109°.", facts: () => [['C', `${M.AW.C} g/mol`]] },
  hydrogens: { text: "Dua atom hidrogen pada setiap karbon.", facts: () => [['H', `${M.AW.H} g/mol`]] },
  mer: { text: "Satu unit berulang polietilena: dua karbon dan empat hidrogen.", facts: () => [['m', `${f(M.MER.polyethylene)} g/mol`], ["DP pada 100 000 g/mol", r0(M.PE_DP)]] },
  linear: { text: "Rantai linear: hanya ada gaya lemah di antaranya.", facts: () => [['examples', "HDPE, PVC, nilon"]] },
  branched: { text: "Rantai bercabang: cabang samping mencegahnya tersusun rapat.", facts: () => [['example', 'LDPE']] },
  crosslinked: { text: "Rantai berikatan silang: ikatan kovalen (merah) antar-tetangga mencegahnya bergeser.", facts: () => [['example', "karet tervulkanisasi"]] },
  network: { text: "Jaringan: setiap unit berikatan dalam tiga dimensi.", facts: () => [['examples', "epoksi, fenolik"]] },
  amorphous: { text: "Polimer amorf: tanpa lonjakan pelelehan, hanya perubahan kemiringan pada transisi gelas.", facts: () => [['T_g', `${M.SV.tg} °C`]] },
  semi: { text: "Polimer semikristalin: sebuah patahan pada T_g, lalu lonjakan bertahap di sekitar T_m ketika kristalnya meleleh. Hipotetis.", facts: s => { const t = M.polyTAt(M.U(s, 'polyT')); return [['T', `${r0(t)} °C`], ['v', `${f(M.vSemi(t), 3)} cm³/g`], ['state', t < M.SV.tg ? 'glassy' : t < M.SV.tm - 15 ? "seperti karet, sebagian kristalin" : t < M.SV.tm + 15 ? 'melting' : 'liquid']]; } },
  crystalline: { text: "Polimer kristalin penuh yang diidealkan: lonjakan tajam pada titik leleh.", facts: () => [['T_m', `${M.SV.tm} °C`]] },
  brittle: { text: "Polimer getas: kaku, hampir linear, patah pada regangan beberapa persen. Hipotetis.", facts: () => [['fracture', `${M.PSS.brittle.at(-1)[1]} MPa pada ${M.PSS.brittle.at(-1)[0] * 100}%`]] },
  plastic: { text: "Polimer plastis: luluh, membentuk leher, leher menyebar saat rantai menyearah, lalu patah. Hipotetis.", facts: () => [['yield', `${M.PSS.plastic[2][1]} MPa`], ["regangan patah", `${M.PSS.plastic.at(-1)[0] * 100}%`]] },
  elastomer: { text: "Elastomer: lunak dan lentur, pulih saat dilepas. Hipotetis.", facts: () => [["regangan patah", `${M.PSS.elastomer.at(-1)[0] * 100}%`]] },
  matrix: { text: "Matriks: menahan serat di tempatnya, menyalurkan beban ke serat melalui geser, dan melindunginya.", facts: () => [['E_m', `${C.Em} GPa`], ['V_m', C.Vm.toFixed(1)]] },
  fiber: { text: "Serat kaca kontinu yang searah: jauh lebih kaku dan lebih kuat daripada matriks.", facts: () => [['E_f', `${C.Ef} GPa`], ['V_f', `${C.Vf}`], ["l_c (6.8)", `${f(M.LC_L, 3)} mm`]] },
  fload: { text: "Beban, sepanjang serat lalu tegak lurus serat.", facts: s => [['now', M.fiberAt(M.U(s, 'fibers')).trans > 0.5 ? 'transverse' : 'longitudinal']] },
  upper: { text: "Modulus longitudinal: aturan campuran. Serat dan matriks berbagi regangan.", facts: () => [["E_cl pada V_f = 0.4", `${f(M.E_CL, 1)} GPa`], ['F_f/F_m', f(M.LOAD_RATIO, 1)]] },
  lower: { text: "Modulus transversal: serat dan matriks berbagi tegangan, dan matriks yang lunak mendominasi.", facts: () => [["E_ct pada V_f = 0.4", `${f(M.E_CT)} GPa`]] },
};

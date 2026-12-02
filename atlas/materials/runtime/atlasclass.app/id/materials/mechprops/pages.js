// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const E1 = M.EX1, E2 = M.EX2, S = M.ST, D = M.DES, H = M.HB;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Sifat mekanik", sub: "tegangan, regangan, dan uji tarik",
    body: `
      <p class="lede">Seberapa kaku sebuah material, seberapa besar beban sebelum ia melengkung permanen, seberapa besar sebelum ia patah, dan seberapa jauh ia meregang selama itu? Satu uji menjawab keempatnya.</p>
      <p>Pada <b>uji tarik</b>, batang bulat dijepit pada kedua ujungnya dan ditarik dengan laju tetap sementara mesin mencatat gaya dan pertambahan panjangnya. Gambar menjalankan satu uji: batang memanjang merata, lalu menyempit di satu titik, yaitu <b>leher</b>, dan putus di sana. Di sampingnya, catatan itu digambar sebagai <b>kurva tegangan–regangan</b> (merah).</p>
      <p>Bab ini mendefinisikan tegangan dan regangan, lalu membaca kurvanya: garis elastis dan modulusnya, penyempitan ke samping pada rasio Poisson, kekuatan luluh dan kekuatan tarik, keuletan, resiliensi dan ketangguhan, tegangan sejati, kekerasan, dan terakhir bagaimana perancang mengubah hasil uji yang tersebar menjadi tegangan kerja yang aman.</p>`,
    cam: { target: [SC.tensile + 1, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'sscurve', look: {}, scene: 'tensile',
    fig: "Uji tarik",
  },
  {
    kicker: '3.1', title: "Tegangan dan regangan", sub: "beban per luas, pertambahan panjang per panjang",
    body: `
      <p class="lede">Batang tebal menanggung lebih besar daripada batang tipis, dan batang panjang meregang lebih banyak daripada batang pendek di bawah beban yang sama. Membagi ukurannya menghasilkan sifat material itu sendiri.</p>
      <p><b>Tegangan teknik</b> adalah gaya dibagi penampang awal, dan <b>regangan teknik</b> adalah perubahan panjang dibagi panjang awal:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{F}{A_0},\qquad \varepsilon = \frac{l_i - l_0}{l_0} = \frac{\Delta l}{l_0}`)}</div>
      <p>Tegangan dinyatakan dalam pascal; 1 MPa = 10<sup>6</sup> N/m<sup>2</sup> = 1 N/mm<sup>2</sup>. Regangan tidak punya satuan; sering dinyatakan dalam persen.</p>
      <p>Gambar menunjukkan tiga cara membebani sebuah kubus. <b>Tarikan</b> meregangkannya; <b>tekanan</b> sama saja dengan gaya yang dibalik, yaitu tegangan negatif. Pada <b>geseran</b> (merah) gaya-gaya sejajar dengan permukaan: <b>tegangan geser</b> adalah τ = <i>F</i>/<i>A</i><sub>0</sub> pada permukaan tempat gaya bekerja, dan <b>regangan geser</b> γ = tan θ, tangen sudut kemiringan kubus. Memuntir sebuah poros (<b>torsi</b>) juga merupakan geseran.</p>`,
    cam: { target: [SC.loads, 0.4, 0], az: 8, el: 12, dist: 30 }, lit: 'shear', look: {}, scene: 'loads',
    fig: "Tarikan, tekanan, dan geseran",
  },
  {
    kicker: '3.2', title: "Deformasi elastis", sub: "Hukum Hooke dan modulus",
    body: `
      <p class="lede">Pada regangan kecil, kebanyakan logam mematuhi <b>hukum Hooke</b>: tegangan sebanding dengan regangan, dan batang kembali sepenuhnya ketika beban dilepas.</p>
      <div class="eq">${tex(String.raw`\sigma = E\varepsilon`)}</div>
      <p><i>E</i> adalah <b>modulus elastisitas</b>, atau modulus Young: kemiringan garis elastis, kekakuan material. Nilainya berasal dari ikatan: semakin curam kurva gaya–jarak pada <i>r</i><sub>0</sub> (Bab 1), semakin tinggi <i>E</i>.</p>
      <table class="data"><tr><th>logam</th><th><i>E</i> (GPa)</th><th><i>G</i> (GPa)</th><th>ν</th></tr>
        ${M.MODULI.map(([n, e, g, nu]) => `<tr><td>${n}</td><td>${e}</td><td>${g}</td><td>${nu.toFixed(2)}</td></tr>`).join('')}</table>
      <p>Gambar membebani batang baja, tembaga, dan aluminium dengan tegangan yang sama, ${M.ELAST.sigma} MPa: aluminium, dengan modulus sepertiga baja, meregang tiga kali lebih jauh.</p>
      <p><b>Contoh.</b> Sebuah batang tembaga sepanjang ${E1.L0} mm ditarik hingga ${E1.sigma} MPa, masih dalam rentang elastisnya. Pertambahan panjangnya:</p>
      <div class="eq">${tex(String.raw`\Delta l = \frac{\sigma l_0}{E} = \frac{(${E1.sigma}\ \text{MPa})(${E1.L0}\ \text{mm})}{${E1.E}\times10^{3}\ \text{MPa}} = ${f(M.EX1_DL)}\ \text{mm}`)}</div>`,
    cam: { target: [SC.elastic + 1.5, 0, 0], az: 0, el: 4, dist: 38 }, lit: 'e_aluminum', look: {}, scene: 'elastic',
    fig: "Tiga modulus di bawah satu tegangan",
  },
  {
    kicker: '3.3', title: "Rasio Poisson", sub: "ditarik memanjang, ia menjadi lebih tipis",
    body: `
      <p class="lede">Tarik sebuah batang dan ia menyempit. Perbandingan regangan ke samping terhadap regangan memanjang disebut <b>rasio Poisson</b>:</p>
      <div class="eq">${tex(String.raw`\nu = -\frac{\varepsilon_x}{\varepsilon_z}`)}</div>
      <p>Tanda minus membuat ν positif: ε<sub><i>x</i></sub> negatif pada tarikan. Kebanyakan logam memiliki ν antara sekitar 0.25 dan 0.35. Untuk material isotropik, modulus geser dapat diperoleh dari <i>E</i> dan ν:</p>
      <div class="eq">${tex(String.raw`G = \frac{E}{2(1+\nu)}`)}</div>
      <p><b>Contoh.</b> Sebuah silinder kuningan selebar ${E2.d0} mm ditarik sepanjang sumbunya sampai diameternya menyusut ${f(-E2.dd * 1000, 1)} µm. Kuningan: ν = ${E2.nu}, <i>E</i> = ${E2.E} GPa. Berapa gayanya?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\varepsilon_x &= \frac{${sciT(E2.dd, 2)}}{${E2.d0}} = ${sciT(E2.ex, 2)}\\ \varepsilon_z &= -\frac{\varepsilon_x}{\nu} = ${sciT(E2.ez, 3)}\\ \sigma &= E\varepsilon_z = (${E2.E}\times10^{3})(${sciT(E2.ez, 3)}) = ${f(E2.sigma, 1)}\ \text{MPa}\\ F &= \sigma\,\frac{\pi d_0^2}{4} = ${f(E2.F, 0)}\ \text{N}\end{aligned}`)}</div>
      <p>Gambar menggambar regangan 200 kali ukuran sebenarnya; pada skala sebenarnya perubahannya tak terlihat.</p>`,
    cam: { target: [SC.poisson, 0, 0], az: 16, el: 12, dist: 24 }, lit: 'lateral', look: {}, scene: 'poisson',
    fig: "Memanjang dan menyempit",
  },
  {
    kicker: '3.4', title: "Deformasi plastis", sub: "kekuatan luluh dan kekuatan tarik",
    body: `
      <p class="lede">Melewati suatu titik, batang tidak lagi kembali ke bentuk semula. Deformasi <b>plastis</b> yang permanen itu adalah atom-atom yang bergeser ke tetangga baru, dibawa oleh dislokasi (Bab 2).</p>
      <p>Peralihan dari elastis ke plastis berlangsung bertahap pada kebanyakan logam, sehingga <b>kekuatan luluh</b> σ<sub><i>y</i></sub> ditetapkan menurut kesepakatan: tarik garis berkemiringan <i>E</i> mulai dari ε = 0.002 (<b>offset 0.2%</b>, biru pada sisipan di kanan, yang memperbesar 1% regangan pertama) dan baca di mana garis itu memotong kurva. Untuk baja hipotetis ini, σ<sub><i>y</i></sub> = ${f(M.SY, 0)} MPa.</p>
      <p>Seiring regangan plastis bertambah, logam menjadi lebih kuat (<b>pengerasan regangan</b>, Bab 4), dan tegangan terus naik sampai maksimum, yaitu <b>kekuatan tarik</b>: di sini TS = ${f(M.SU, 0)} MPa pada ε = ${f(M.EU)}. Di sana batang mulai menyempit. Seluruh pertambahan panjang berikutnya terkonsentrasi di leher, beban yang dapat ditanggungnya turun, dan ia patah pada ε = ${f(S.ef)}.</p>
      <p>Perancangan memakai kekuatan luluh: komponen yang luluh sudah gagal menjalankan tugasnya. Kekuatan tarik adalah beban terbesar yang dapat ditanggung struktur sebelum mulai terurai.</p>`,
    cam: { target: [SC.curve + 2.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'yield', look: {}, scene: 'curve',
    fig: "Membaca kurva tegangan–regangan",
  },
  {
    kicker: '3.5', title: "Keuletan, resiliensi, dan ketangguhan", sub: "seberapa jauh, dan berapa banyak energi",
    body: `
      <p class="lede"><b>Keuletan</b> adalah seberapa besar deformasi plastis yang diterima material sebelum patah. Keuletan dilaporkan dengan dua cara:</p>
      <div class="eq">${tex(String.raw`\%\text{EL} = \frac{l_f - l_0}{l_0}\times100,\qquad \%\text{RA} = \frac{A_0 - A_f}{A_0}\times100`)}</div>
      <p>Untuk baja ini, %EL = ${f(M.PCT_EL, 0)}% (regangan plastis saat patah). Spesimen selebar ${M.RA.d0} mm yang patah dengan leher ${f(M.RA.df, 1)} mm memiliki %RA = ${f(M.PCT_RA, 0)}%. Material dengan perpanjangan di bawah sekitar 5% disebut <b>getas</b>.</p>
      <p><b>Resiliensi</b> (merah, pada sisipan) adalah energi yang diserap material secara elastis dan dikembalikan saat beban dilepas, yaitu luas di bawah bagian elastis:</p>
      <div class="eq">${tex(String.raw`U_r = \frac{\sigma_y^2}{2E} = \frac{(${f(M.SY, 0)})^2}{2(${S.E / 1000}\times10^{3})} = ${f(M.RESIL, 3)}\ \text{MJ/m}^3`)}</div>
      <p><b>Ketangguhan</b> (biru) adalah energi untuk mematahkan, yaitu seluruh luas di bawah kurva: ${f(M.TOUGH, 0)} MJ/m<sup>3</sup> untuk baja ini. Keramik hipotetis di sampingnya hampir sama kuatnya tetapi patah dengan luas yang nyaris tak ada di bawah garisnya: ${f(M.BRITTLE_TOUGH, 2)} MJ/m<sup>3</sup>. Material yang tangguh memerlukan kekuatan sekaligus keuletan.</p>`,
    cam: { target: [SC.areas + 2.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'tough', look: {}, scene: 'areas',
    fig: "Resiliensi dan ketangguhan sebagai luas",
  },
  {
    kicker: '3.6', title: "Tegangan dan regangan sejati", sub: "beban dibagi luas yang benar-benar ada",
    body: `
      <p class="lede">Tegangan teknik dibagi luas awal. Setelah penyempitan, luas sebenarnya jauh lebih kecil, sehingga kurva yang turun tidak berarti logam menjadi lebih lemah; itu karena leher menanggung beban pada logam yang makin sedikit.</p>
      <p><b>Tegangan sejati</b> memakai luas sesaat <i>A<sub>i</sub></i>; <b>regangan sejati</b> menjumlahkan setiap pertambahan kecil terhadap panjang saat itu. Sebelum penyempitan, dengan volume tetap,</p>
      <div class="eq">${tex(String.raw`\sigma_T = \frac{F}{A_i} = \sigma(1+\varepsilon),\qquad \varepsilon_T = \ln\frac{l_i}{l_0} = \ln(1+\varepsilon)`)}</div>
      <p>Kurva sejati (merah) terus naik sampai patah. Pada daerah plastis hingga penyempitan, kurva ini sering dicocokkan dengan <b>persamaan Hollomon</b>,</p>
      <div class="eq">${tex(String.raw`\sigma_T = K\varepsilon_T^{\,n}`)}</div>
      <p>dengan <i>n</i> adalah <b>eksponen pengerasan regangan</b>. Baja ini memiliki <i>K</i> = ${S.K} MPa dan <i>n</i> = ${S.n}. Penyempitan dimulai saat ε<sub><i>T</i></sub> = <i>n</i>: pada kekuatan tarik, tegangan sejatinya ${f(M.SUT, 0)} MPa dibandingkan ${f(M.SU, 0)} MPa pada tegangan teknik.</p>`,
    cam: { target: [SC.true, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'truecurve', look: {}, scene: 'true',
    fig: "Tegangan sejati dan tegangan teknik",
  },
  {
    kicker: '3.7', title: "Kekerasan", sub: "ketahanan terhadap lekukan kecil",
    body: `
      <p class="lede"><b>Kekerasan</b> mengukur ketahanan terhadap deformasi plastis lokal. Indentor keras ditekan ke permukaan dengan beban tertentu dan ukuran atau kedalaman lekukan diukur: semakin kecil lekukan, semakin keras material. Ujinya cepat, murah, dan hampir tidak merusak.</p>
      <p>Pada uji <b>Brinell</b>, bola ${H.D} mm ditekan masuk, biasanya dengan ${H.P} kg untuk baja, dan diameter lekukan <i>d</i> diukur:</p>
      <div class="eq">${tex(String.raw`\text{HB} = \frac{2P}{\pi D\left(D - \sqrt{D^2 - d^2}\right)}`)}</div>
      <p>dengan <i>P</i> dalam kilogram dan <i>D</i>, <i>d</i> dalam milimeter. Lekukan ${f(H.d, 1)} mm menghasilkan HB = ${f(M.HB_VAL, 0)}.</p>
      <p>Uji <b>Rockwell</b> membaca kedalaman dari beban kecil dan beban besar pada beberapa skala (HRB, HRC); uji mikrokekerasan <b>Vickers</b> dan <b>Knoop</b> memakai piramida berlian dan beban kecil, untuk lapisan tipis atau butir tunggal.</p>
      <p>Kekerasan mengikuti kekuatan. Untuk kebanyakan baja, TS (MPa) ≈ ${M.TS_HB} × HB, sehingga baja ini memiliki kekuatan tarik sekitar ${f(M.TS_HB * M.HB_VAL, 0)} MPa.</p>`,
    cam: { target: [SC.hardness, 1, 0], az: 18, el: 22, dist: 34 }, lit: 'dent', look: {}, scene: 'hardness',
    fig: "Uji kekerasan Brinell",
  },
  {
    kicker: '3.8', title: "Variabilitas dan perancangan", sub: "dari uji yang tersebar ke tegangan kerja yang aman",
    body: `
      <p class="lede">Dua puluh uji tarik pada satu baja tidak menghasilkan satu angka. Spesimen berbeda dalam hal-hal kecil, begitu pula pengaturan ujinya. Gambar memplot dua puluh hasil hipotetis: rata-rata ${f(M.TEST_MEAN, 0)} MPa, simpangan baku ${f(M.TEST_SD, 0)} MPa.</p>
      <p>Perancangan harus memperhitungkan sebaran itu, beban yang lebih besar dari perkiraan, dan akibat dari kegagalan. Caranya dengan <b>faktor keamanan</b> <i>N</i>, yang membagi kekuatan luluh untuk memperoleh <b>tegangan kerja</b>:</p>
      <div class="eq">${tex(String.raw`\sigma_w = \frac{\sigma_y}{N}`)}</div>
      <p><i>N</i> biasanya antara 1.2 dan 4: lebih kecil bila beban dan material sudah diketahui dengan baik dan bobot penting, lebih besar bila kegagalan akan mahal atau berbahaya.</p>
      <p><b>Contoh.</b> Sebuah batang baja dengan σ<sub><i>y</i></sub> = ${D.sy} MPa harus menanggung tarikan ${(D.F / 1000).toFixed(0)} kN dengan <i>N</i> = ${D.N}. Diameter minimumnya:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sigma_w &= \frac{${D.sy}}{${D.N}} = ${D.sw}\ \text{MPa}\\ d &= 2\sqrt{\frac{F}{\pi\sigma_w}} = 2\sqrt{\frac{${D.F}\ \text{N}}{\pi(${D.sw}\ \text{N/mm}^2)}} = ${f(D.d, 1)}\ \text{mm}\end{aligned}`)}</div>`,
    cam: { target: [SC.design, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'working', look: {}, scene: 'design',
    fig: "Sebaran uji dan tegangan kerja",
  },
];

const r0 = x => x.toFixed(0);
export const PLATES = {
  specimen: { text: "Spesimen tarik bulat: bagian ukur yang sempit di antara dua ujung tebal yang dijepit. Volumenya tetap sama saat meregang, sehingga ia menyempit.", facts: s => { const e = M.tensE(M.U(s, 'tensile')); return [['strain', f(e, 3)], ['necking', e > M.EU ? 'yes' : "belum"]]; } },
  pull: { text: "Gaya, menarik kedua penjepit hingga terpisah dengan laju tetap.", facts: s => { const u = M.U(s, 'tensile'), e = M.tensE(u); return [['σ', M.broken(u) ? 'broken' : `${r0(M.sigmaEng(e))} MPa`]]; } },
  sscurve: { text: "Catatan ujinya: tegangan teknik terhadap regangan teknik, digambar saat batang meregang.", facts: () => [['σ_y', `${r0(M.SY)} MPa`], ['TS', `${r0(M.SU)} MPa`], ["regangan patah", f(S.ef)]] },
  tension: { text: "Tarikan: gaya menarik sepanjang sumbu. Kubus memanjang dan, karena volumenya tetap, menyempit.", facts: () => [['σ', "F/A₀ > 0"]] },
  compression: { text: "Tekanan: gaya mendorong sepanjang sumbu. Tegangan dan regangan bernilai negatif.", facts: () => [['σ', "F/A₀ < 0"]] },
  shear: { text: "Geseran: gaya yang sama besar dan berlawanan arah sepanjang permukaan atas dan bawah. Kubus condong dengan sudut θ.", facts: () => [['τ', 'F/A₀'], ['γ', "tan θ"]] },
  ...Object.fromEntries(M.ELAST.metals.map(n => [`e_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)} di bawah ${M.ELAST.sigma} MPa. Regangan adalah tegangan dibagi modulus.`, facts: () => [['E', `${M.mod(n)[1]} GPa`], ['ε', `${(M.elastStrain(n) * 1000).toFixed(2)} × 10⁻³`], ["pertambahan panjang dari 1 m", `${(M.elastStrain(n) * 1000).toFixed(2)} mm`]] }])),
  cylinder: { text: "Silinder kuningan pada contoh. Bayangannya adalah bentuk aslinya.", facts: () => [['ν', `${E2.nu}`], ['E', `${E2.E} GPa`]] },
  axial: { text: "Regangan memanjang, searah tarikan.", facts: () => [['ε_z', `${(E2.ez * 1e4).toFixed(2)} × 10⁻⁴`]] },
  lateral: { text: "Regangan ke samping: diameter menyusut sebesar ν kali regangan aksial.", facts: () => [['ε_x', `${(E2.ex * 1e4).toFixed(2)} × 10⁻⁴`]] },
  fullcurve: { text: "Kurva tegangan–regangan teknik untuk baja karbon rendah anil hipotetis: elastis, lalu plastis dengan pengerasan regangan, lalu menyempit sampai patah.", facts: () => [['E', `${S.E / 1000} GPa`], ["K, n", `${S.K} MPa, ${S.n}`]] },
  yield: { text: "Konstruksi offset 0.2%, pada 1% regangan pertama: garis berkemiringan E dari ε = 0.002 memotong kurva pada kekuatan luluh.", facts: () => [['σ_y', `${r0(M.SY)} MPa`], ["pada ε", f(M.EY, 4)]] },
  uts: { text: "Kekuatan tarik: tegangan teknik tertinggi. Leher mulai terbentuk di sini.", facts: () => [['TS', `${r0(M.SU)} MPa`], ["pada ε", f(M.EU, 3)]] },
  fracture: { text: "Batang putus di leher.", facts: () => [['ε_f', f(S.ef)], ['%EL', `${r0(M.PCT_EL)}%`]] },
  tough: { text: "Ketangguhan: energi yang diserap per volume sampai patah, seluruh luas di bawah kurva.", facts: () => [['toughness', `${r0(M.TOUGH)} MJ/m³`]] },
  resil: { text: "Resiliensi: energi yang tersimpan secara elastis per volume, kembali saat beban dilepas.", facts: () => [['U_r', `${f(M.RESIL, 3)} MJ/m³`]] },
  brittle: { text: "Keramik getas hipotetis: kuat, kaku, dan elastis sampai patah.", facts: () => [['E', `${M.BRITTLE.E / 1000} GPa`], ['strength', `${M.BRITTLE.sf} MPa`], ['toughness', `${f(M.BRITTLE_TOUGH, 2)} MJ/m³`]] },
  eng: { text: "Tegangan teknik, F/A₀: turun setelah kekuatan tarik karena leher menanggung beban pada luas yang lebih kecil.", facts: () => [['max', `${r0(M.SU)} MPa`]] },
  truecurve: { text: "Tegangan sejati, F/Aᵢ, terhadap regangan sejati: naik terus. Setelah leher, ia digambar sebagai hukum Hollomon yang diteruskan.", facts: () => [['K', `${S.K} MPa`], ['n', `${S.n}`], ["σ_T saat penyempitan", `${r0(M.SUT)} MPa`]] },
  block: { text: "Benda uji: permukaannya harus rata dan halus agar lekukan dapat diukur.", facts: () => [] },
  indenter: { text: "Bola baja yang dikeraskan atau tungsten karbida, ditekan dengan beban tetap selama waktu tertentu.", facts: () => [['D', `${H.D} mm`], ['P', `${H.P} kg`]] },
  dent: { text: "Lekukan yang tertinggal, diukur melintang dengan mikroskop.", facts: () => [['d', `${H.d} mm`], ['HB', r0(M.HB_VAL)]] },
  tests: { text: "Dua puluh uji kekuatan luluh pada satu baja (hasil hipotetis), ditumpuk dalam rentang 10 MPa.", facts: () => [['mean', `${r0(M.TEST_MEAN)} MPa`], ["simp. baku", `${r0(M.TEST_SD)} MPa`]] },
  mean: { text: "Kekuatan luluh yang dipakai perancangan.", facts: () => [['σ_y', `${D.sy} MPa`]] },
  rod: { text: "Batang yang sedang ditentukan ukurannya.", facts: () => [['F', `${D.F / 1000} kN`], ['d', `${f(D.d, 1)} mm`]] },
  working: { text: "Tegangan kerja: kekuatan luluh dibagi faktor keamanan.", facts: () => [['N', `${D.N}`], ['σ_w', `${D.sw} MPa`]] },
};

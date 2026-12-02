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
    kicker: "Bab 3", title: "Sifat mekanik", sub: "tegasan, terikan dan ujian tegangan",
    body: `
      <p class="lede">Sejauh mana kaku sesuatu bahan, berapa banyak beban sebelum ia bengkok selama-lamanya, berapa banyak sebelum ia patah, dan sejauh mana ia meregang dalam perjalanannya? Satu ujian menjawab keempat-empatnya.</p>
      <p>Dalam <b>ujian tegangan</b>, rod bulat dicengkam pada kedua-dua hujung dan ditarik pada kadar tetap sementara mesin merekodkan daya dan regangan. Rajah ini menjalankan satu: rod memanjang secara sekata, kemudian menyempit pada satu tempat, iaitu <b>lekuk</b>, dan patah di situ. Di sebelahnya rekod itu dijejak sebagai <b>lengkung tegasan–terikan</b> (merah).</p>
      <p>Bab ini mentakrifkan tegasan dan terikan, kemudian membaca lengkung itu: garis kenyal dan modulusnya, pengecutan ke sisi dalam nisbah Poisson, kekuatan alah dan kekuatan tegangan, kemuluran, kebingkasan dan keliatan, tegasan benar, kekerasan, dan akhirnya bagaimana pereka menukar keputusan ujian yang bertaburan kepada tegasan kerja yang selamat.</p>
`,
    cam: { target: [SC.tensile + 1, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'sscurve', look: {}, scene: 'tensile',
    fig: "Ujian tegangan",
  },
  {
    kicker: '3.1', title: "Tegasan dan terikan", sub: "beban per luas, regangan per panjang",
    body: `
      <p class="lede">Rod yang tebal menanggung lebih daripada rod yang nipis, dan rod yang panjang meregang lebih daripada rod yang pendek di bawah beban yang sama. Membahagikan saiz itu memberikan sifat bahan itu sendiri.</p>
      <p><b>Tegasan kejuruteraan</b> ialah daya per keratan rentas asal, dan <b>terikan kejuruteraan</b> ialah perubahan panjang per panjang asal:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{F}{A_0},\qquad \varepsilon = \frac{l_i - l_0}{l_0} = \frac{\Delta l}{l_0}`)}</div>
      <p>Tegasan dalam pascal; 1 MPa = 10<sup>6</sup> N/m<sup>2</sup> = 1 N/mm<sup>2</sup>. Terikan tiada unit; ia sering diberikan sebagai peratus.</p>
      <p>Rajah menunjukkan tiga cara membebani kubus. <b>Tegangan</b> meregangkannya; <b>mampatan</b> ialah perkara yang sama dengan daya diterbalikkan, tegasan negatif. Dalam <b>ricihan</b> (merah) daya berjalan selari dengan permukaan: <b>tegasan ricih</b> ialah τ = <i>F</i>/<i>A</i><sub>0</sub> pada permukaan yang dikenakannya, dan <b>terikan ricih</b> ialah γ = tan θ, tangen sudut kubus condong. Memulas aci (<b>kilasan</b>) juga ricihan.</p>
`,
    cam: { target: [SC.loads, 0.4, 0], az: 8, el: 12, dist: 30 }, lit: 'shear', look: {}, scene: 'loads',
    fig: "Tegangan, mampatan dan ricihan",
  },
  {
    kicker: '3.2', title: "Ubah bentuk kenyal", sub: "Hukum Hooke dan modulus",
    body: `
      <p class="lede">Pada terikan kecil kebanyakan logam mematuhi <b>hukum Hooke</b>: tegasan berkadar dengan terikan, dan rod melantun semula sepenuhnya apabila beban dialihkan.</p>
      <div class="eq">${tex(String.raw`\sigma = E\varepsilon`)}</div>
      <p><i>E</i> ialah <b>modulus kekenyalan</b>, atau modulus Young: cerun garis kenyal, kekakuan bahan. Ia datang daripada ikatan: semakin curam lengkung daya–jarak pada <i>r</i><sub>0</sub> (Bab 1), semakin tinggi <i>E</i>.</p>
      <table class="data"><tr><th>logam</th><th><i>E</i> (GPa)</th><th><i>G</i> (GPa)</th><th>ν</th></tr>
        ${M.MODULI.map(([n, e, g, nu]) => `<tr><td>${n}</td><td>${e}</td><td>${g}</td><td>${nu.toFixed(2)}</td></tr>`).join('')}</table>
      <p>Rajah membebani rod keluli, kuprum dan aluminium kepada ${M.ELAST.sigma} MPa yang sama: aluminium, dengan modulus satu pertiga daripada keluli, meregang tiga kali lebih jauh.</p>
      <p><b>Contoh.</b> Rod kuprum sepanjang ${E1.L0} mm ditarik kepada ${E1.sigma} MPa, dalam julat kenyalnya. Regangannya:</p>
      <div class="eq">${tex(String.raw`\Delta l = \frac{\sigma l_0}{E} = \frac{(${E1.sigma}\ \text{MPa})(${E1.L0}\ \text{mm})}{${E1.E}\times10^{3}\ \text{MPa}} = ${f(M.EX1_DL)}\ \text{mm}`)}</div>
`,
    cam: { target: [SC.elastic + 1.5, 0, 0], az: 0, el: 4, dist: 38 }, lit: 'e_aluminum', look: {}, scene: 'elastic',
    fig: "Tiga modulus di bawah satu tegasan",
  },
  {
    kicker: '3.3', title: "Nisbah Poisson", sub: "ditarik lebih panjang, ia menjadi lebih nipis",
    body: `
      <p class="lede">Regangkan rod dan ia menyempit. Nisbah terikan sisi kepada terikan sepanjang rod ialah <b>nisbah Poisson</b>:</p>
      <div class="eq">${tex(String.raw`\nu = -\frac{\varepsilon_x}{\varepsilon_z}`)}</div>
      <p>Tanda tolak menjadikan ν positif: ε<sub><i>x</i></sub> negatif dalam tegangan. Kebanyakan logam mempunyai ν antara kira-kira 0.25 dengan 0.35. Bagi bahan isotropik, modulus ricih diperoleh daripada <i>E</i> dan ν:</p>
      <div class="eq">${tex(String.raw`G = \frac{E}{2(1+\nu)}`)}</div>
      <p><b>Contoh.</b> Silinder loyang berdiameter ${E2.d0} mm ditarik sepanjang paksinya sehingga diameternya mengecut sebanyak ${f(-E2.dd * 1000, 1)} µm. Loyang: ν = ${E2.nu}, <i>E</i> = ${E2.E} GPa. Berapakah dayanya?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\varepsilon_x &= \frac{${sciT(E2.dd, 2)}}{${E2.d0}} = ${sciT(E2.ex, 2)}\\ \varepsilon_z &= -\frac{\varepsilon_x}{\nu} = ${sciT(E2.ez, 3)}\\ \sigma &= E\varepsilon_z = (${E2.E}\times10^{3})(${sciT(E2.ez, 3)}) = ${f(E2.sigma, 1)}\ \text{MPa}\\ F &= \sigma\,\frac{\pi d_0^2}{4} = ${f(E2.F, 0)}\ \text{N}\end{aligned}`)}</div>
      <p>Rajah melukis terikan 200 kali saiz sebenar; pada skala sebenar perubahan itu tidak kelihatan.</p>
`,
    cam: { target: [SC.poisson, 0, 0], az: 16, el: 12, dist: 24 }, lit: 'lateral', look: {}, scene: 'poisson',
    fig: "Memanjang dan menyempit",
  },
  {
    kicker: '3.4', title: "Ubah bentuk plastik", sub: "kekuatan alah dan kekuatan tegangan",
    body: `
      <p class="lede">Melepasi satu titik, rod tidak lagi melantun semula. Ubah bentuk <b>plastik</b> yang kekal itu ialah atom menggelincir ke jiran baharu, dibawa oleh kehelan (Bab 2).</p>
      <p>Perubahan daripada kenyal kepada plastik berlaku beransur-ansur dalam kebanyakan logam, jadi <b>kekuatan alah</b> σ<sub><i>y</i></sub> ditakrifkan melalui konvensyen: lukis garis berkecerunan <i>E</i> bermula dari ε = 0.002 (<b>ofset 0.2%</b>, biru dalam sisipan di sebelah kanan, yang membesarkan 1% pertama terikan) dan baca tempat ia memotong lengkung. Bagi keluli hipotesis ini, σ<sub><i>y</i></sub> = ${f(M.SY, 0)} MPa.</p>
      <p>Apabila terikan plastik bertambah, logam menjadi lebih kuat (<b>pengerasan terikan</b>, Bab 4), dan tegasan terus meningkat sehingga maksimum, iaitu <b>kekuatan tegangan</b>: di sini TS = ${f(M.SU, 0)} MPa pada ε = ${f(M.EU)}. Di situ rod mula melekuk. Semua regangan selanjutnya tertumpu di lekuk, beban yang boleh ditanggungnya jatuh, dan ia patah pada ε = ${f(S.ef)}.</p>
      <p>Reka bentuk menggunakan kekuatan alah: komponen yang mengalah sudah gagal menjalankan tugasnya. Kekuatan tegangan ialah yang paling banyak boleh ditanggung struktur sebelum ia mula terurai.</p>
`,
    cam: { target: [SC.curve + 2.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'yield', look: {}, scene: 'curve',
    fig: "Membaca lengkung tegasan–terikan",
  },
  {
    kicker: '3.5', title: "Kemuluran, kebingkasan dan keliatan", sub: "sejauh mana, dan berapa banyak tenaga",
    body: `
      <p class="lede"><b>Kemuluran</b> ialah berapa banyak ubah bentuk plastik yang dapat ditanggung bahan sebelum patah. Ia dilaporkan dalam dua cara:</p>
      <div class="eq">${tex(String.raw`\%\text{EL} = \frac{l_f - l_0}{l_0}\times100,\qquad \%\text{RA} = \frac{A_0 - A_f}{A_0}\times100`)}</div>
      <p>Bagi keluli ini, %EL = ${f(M.PCT_EL, 0)}% (terikan plastik pada patah). Spesimen berdiameter ${M.RA.d0} mm yang patah dengan lekuk ${f(M.RA.df, 1)} mm mempunyai %RA = ${f(M.PCT_RA, 0)}%. Bahan dengan pemanjangan kurang daripada kira-kira 5% dipanggil <b>rapuh</b>.</p>
      <p><b>Kebingkasan</b> (merah, dalam sisipan) ialah tenaga yang diserap bahan secara kenyal dan dikembalikan apabila beban dialihkan, luas di bawah bahagian kenyal:</p>
      <div class="eq">${tex(String.raw`U_r = \frac{\sigma_y^2}{2E} = \frac{(${f(M.SY, 0)})^2}{2(${S.E / 1000}\times10^{3})} = ${f(M.RESIL, 3)}\ \text{MJ/m}^3`)}</div>
      <p><b>Keliatan</b> (biru) ialah tenaga untuk patah, seluruh luas di bawah lengkung: ${f(M.TOUGH, 0)} MJ/m<sup>3</sup> bagi keluli ini. Seramik hipotesis di sebelahnya hampir sekuat itu tetapi patah dengan hampir tiada luas di bawah garisnya: ${f(M.BRITTLE_TOUGH, 2)} MJ/m<sup>3</sup>. Bahan liat memerlukan kekuatan dan kemuluran.</p>
`,
    cam: { target: [SC.areas + 2.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'tough', look: {}, scene: 'areas',
    fig: "Kebingkasan dan keliatan sebagai luas",
  },
  {
    kicker: '3.6', title: "Tegasan dan terikan benar", sub: "beban per luas yang sebenarnya ada",
    body: `
      <p class="lede">Tegasan kejuruteraan membahagi dengan luas asal. Selepas lekuk terbentuk, luas sebenar jauh lebih kecil, jadi lengkung yang menurun tidak bermakna logam menjadi lebih lemah; lekuk itu menanggung beban pada logam yang semakin sedikit.</p>
      <p><b>Tegasan benar</b> menggunakan luas seketika <i>A<sub>i</sub></i>; <b>terikan benar</b> menjumlahkan setiap regangan kecil pada panjang semasa. Sebelum lekuk terbentuk, dengan isi padu terabadi,</p>
      <div class="eq">${tex(String.raw`\sigma_T = \frac{F}{A_i} = \sigma(1+\varepsilon),\qquad \varepsilon_T = \ln\frac{l_i}{l_0} = \ln(1+\varepsilon)`)}</div>
      <p>Lengkung benar (merah) terus meningkat sehingga patah. Dalam kawasan plastik sehingga lekuk terbentuk, ia sering dipadankan dengan <b>persamaan Hollomon</b>,</p>
      <div class="eq">${tex(String.raw`\sigma_T = K\varepsilon_T^{\,n}`)}</div>
      <p>dengan <i>n</i> ialah <b>eksponen pengerasan terikan</b>. Keluli ini mempunyai <i>K</i> = ${S.K} MPa dan <i>n</i> = ${S.n}. Lekuk bermula apabila ε<sub><i>T</i></sub> = <i>n</i>: pada kekuatan tegangan, tegasan benar ialah ${f(M.SUT, 0)} MPa berbanding tegasan kejuruteraan ${f(M.SU, 0)} MPa.</p>
`,
    cam: { target: [SC.true, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'truecurve', look: {}, scene: 'true',
    fig: "Tegasan benar dan tegasan kejuruteraan",
  },
  {
    kicker: '3.7', title: "Kekerasan", sub: "rintangan terhadap lekukan kecil",
    body: `
      <p class="lede"><b>Kekerasan</b> mengukur rintangan terhadap ubah bentuk plastik setempat. Penekan keras ditekan ke permukaan di bawah beban tertentu dan saiz atau kedalaman lekukan diukur: semakin kecil lekukan, semakin keras bahan itu. Ujian ini cepat, murah dan hampir tidak merosakkan.</p>
      <p>Dalam ujian <b>Brinell</b>, bola ${H.D} mm ditekan masuk, lazimnya di bawah ${H.P} kg bagi keluli, dan diameter lekukan <i>d</i> diukur:</p>
      <div class="eq">${tex(String.raw`\text{HB} = \frac{2P}{\pi D\left(D - \sqrt{D^2 - d^2}\right)}`)}</div>
      <p>dengan <i>P</i> dalam kilogram dan <i>D</i>, <i>d</i> dalam milimeter. Lekukan ${f(H.d, 1)} mm memberikan HB = ${f(M.HB_VAL, 0)}.</p>
      <p>Ujian <b>Rockwell</b> membaca kedalaman daripada beban kecil dan besar pada beberapa skala (HRB, HRC); ujian kekerasan mikro <b>Vickers</b> dan <b>Knoop</b> menggunakan piramid berlian dan beban kecil, untuk lapisan nipis atau butir tunggal.</p>
      <p>Kekerasan menjejaki kekuatan. Bagi kebanyakan keluli, TS (MPa) ≈ ${M.TS_HB} × HB, jadi keluli ini akan mempunyai kekuatan tegangan hampir ${f(M.TS_HB * M.HB_VAL, 0)} MPa.</p>
`,
    cam: { target: [SC.hardness, 1, 0], az: 18, el: 22, dist: 34 }, lit: 'dent', look: {}, scene: 'hardness',
    fig: "Ujian kekerasan Brinell",
  },
  {
    kicker: '3.8', title: "Kebolehubahan dan reka bentuk", sub: "daripada ujian bertaburan kepada tegasan kerja yang selamat",
    body: `
      <p class="lede">Dua puluh ujian tegangan satu keluli tidak memberikan satu nombor. Spesimen berbeza dalam cara yang amat kecil, begitu juga susunan ujian. Rajah memplot dua puluh keputusan hipotesis: min ${f(M.TEST_MEAN, 0)} MPa, sisihan piawai ${f(M.TEST_SD, 0)} MPa.</p>
      <p>Reka bentuk mesti mengambil kira serakan itu, beban yang lebih besar daripada jangkaan, dan akibat kegagalan. Ia melakukannya dengan <b>faktor keselamatan</b> <i>N</i>, membahagi kekuatan alah untuk mendapatkan <b>tegasan kerja</b>:</p>
      <div class="eq">${tex(String.raw`\sigma_w = \frac{\sigma_y}{N}`)}</div>
      <p><i>N</i> biasanya antara 1.2 dengan 4: lebih kecil apabila beban dan bahan diketahui dengan baik dan berat penting, lebih besar apabila kegagalan akan membawa kos tinggi atau bahaya.</p>
      <p><b>Contoh.</b> Rod keluli dengan σ<sub><i>y</i></sub> = ${D.sy} MPa mesti menanggung ${(D.F / 1000).toFixed(0)} kN dalam tegangan dengan <i>N</i> = ${D.N}. Diameter minimumnya:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sigma_w &= \frac{${D.sy}}{${D.N}} = ${D.sw}\ \text{MPa}\\ d &= 2\sqrt{\frac{F}{\pi\sigma_w}} = 2\sqrt{\frac{${D.F}\ \text{N}}{\pi(${D.sw}\ \text{N/mm}^2)}} = ${f(D.d, 1)}\ \text{mm}\end{aligned}`)}</div>
`,
    cam: { target: [SC.design, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'working', look: {}, scene: 'design',
    fig: "Serakan ujian dan tegasan kerja",
  },
];

const r0 = x => x.toFixed(0);
export const PLATES = {
  specimen: { text: "Spesimen tegangan bulat: bahagian tolok sempit di antara dua hujung tebal yang dipegang dalam cengkaman. Isi padunya kekal sama apabila ia meregang, jadi ia menyempit.", facts: s => { const e = M.tensE(M.U(s, 'tensile')); return [['strain', f(e, 3)], ['necking', e > M.EU ? 'yes' : "belum"]]; } },
  pull: { text: "Daya, menarik kedua-dua cengkaman terpisah pada kadar tetap.", facts: s => { const u = M.U(s, 'tensile'), e = M.tensE(u); return [['σ', M.broken(u) ? 'broken' : `${r0(M.sigmaEng(e))} MPa`]]; } },
  sscurve: { text: "Rekod ujian: tegasan kejuruteraan melawan terikan kejuruteraan, dijejak apabila rod meregang.", facts: () => [['σ_y', `${r0(M.SY)} MPa`], ['TS', `${r0(M.SU)} MPa`], ["terikan patah", f(S.ef)]] },
  tension: { text: "Tegangan: daya menarik sepanjang paksi. Kubus memanjang dan, dengan isi padu kekal, menyempit.", facts: () => [['σ', "F/A₀ > 0"]] },
  compression: { text: "Mampatan: daya menolak sepanjang paksi. Tegasan dan terikan negatif.", facts: () => [['σ', "F/A₀ < 0"]] },
  shear: { text: "Ricihan: daya sama dan bertentangan sepanjang permukaan atas dan bawah. Kubus condong dengan sudut θ.", facts: () => [['τ', 'F/A₀'], ['γ', "tan θ"]] },
  ...Object.fromEntries(M.ELAST.metals.map(n => [`e_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)} di bawah ${M.ELAST.sigma} MPa. Terikan ialah tegasan per modulus.`, facts: () => [['E', `${M.mod(n)[1]} GPa`], ['ε', `${(M.elastStrain(n) * 1000).toFixed(2)} × 10⁻³`], ["regangan 1 m", `${(M.elastStrain(n) * 1000).toFixed(2)} mm`]] }])),
  cylinder: { text: "Silinder loyang dalam contoh. Bayangan ialah bentuk asalnya.", facts: () => [['ν', `${E2.nu}`], ['E', `${E2.E} GPa`]] },
  axial: { text: "Terikan sepanjang rod, sepanjang tarikan.", facts: () => [['ε_z', `${(E2.ez * 1e4).toFixed(2)} × 10⁻⁴`]] },
  lateral: { text: "Terikan sisi: diameter mengecut sebanyak ν kali terikan paksi.", facts: () => [['ε_x', `${(E2.ex * 1e4).toFixed(2)} × 10⁻⁴`]] },
  fullcurve: { text: "Lengkung tegasan–terikan kejuruteraan bagi keluli karbon rendah tersepuh lindap hipotesis: kenyal, kemudian plastik dengan pengerasan terikan, kemudian lekuk sehingga patah.", facts: () => [['E', `${S.E / 1000} GPa`], ["K, n", `${S.K} MPa, ${S.n}`]] },
  yield: { text: "Binaan ofset 0.2%, dalam 1% pertama terikan: garis berkecerunan E dari ε = 0.002 memotong lengkung pada kekuatan alah.", facts: () => [['σ_y', `${r0(M.SY)} MPa`], ["pada ε", f(M.EY, 4)]] },
  uts: { text: "Kekuatan tegangan: tegasan kejuruteraan tertinggi. Lekuk bermula di sini.", facts: () => [['TS', `${r0(M.SU)} MPa`], ["pada ε", f(M.EU, 3)]] },
  fracture: { text: "Rod patah pada lekuk.", facts: () => [['ε_f', f(S.ef)], ['%EL', `${r0(M.PCT_EL)}%`]] },
  tough: { text: "Keliatan: tenaga diserap per isi padu sehingga patah, seluruh luas di bawah lengkung.", facts: () => [['toughness', `${r0(M.TOUGH)} MJ/m³`]] },
  resil: { text: "Kebingkasan: tenaga disimpan secara kenyal per isi padu, dipulihkan apabila beban dialihkan.", facts: () => [['U_r', `${f(M.RESIL, 3)} MJ/m³`]] },
  brittle: { text: "Seramik rapuh hipotesis: kuat, kaku, dan kenyal sehingga patah.", facts: () => [['E', `${M.BRITTLE.E / 1000} GPa`], ['strength', `${M.BRITTLE.sf} MPa`], ['toughness', `${f(M.BRITTLE_TOUGH, 2)} MJ/m³`]] },
  eng: { text: "Tegasan kejuruteraan, F/A₀: jatuh selepas kekuatan tegangan kerana lekuk menanggung beban pada luas yang lebih kecil.", facts: () => [['max', `${r0(M.SU)} MPa`]] },
  truecurve: { text: "Tegasan benar, F/Aᵢ, melawan terikan benar: terus meningkat. Selepas lekuk ia dilukis sebagai hukum Hollomon yang diteruskan.", facts: () => [['K', `${S.K} MPa`], ['n', `${S.n}`], ["σ_T pada lekuk", `${r0(M.SUT)} MPa`]] },
  block: { text: "Kepingan ujian: permukaannya mesti rata dan licin supaya lekukan dapat diukur.", facts: () => [] },
  indenter: { text: "Bola keluli terkeras atau tungsten karbida, ditekan di bawah beban tetap untuk masa tertentu.", facts: () => [['D', `${H.D} mm`], ['P', `${H.P} kg`]] },
  dent: { text: "Lekukan yang ditinggalkan, diukur melintang dengan mikroskop.", facts: () => [['d', `${H.d} mm`], ['HB', r0(M.HB_VAL)]] },
  tests: { text: "Dua puluh ujian kekuatan alah bagi satu keluli (keputusan hipotesis), disusun dalam selang 10 MPa.", facts: () => [['mean', `${r0(M.TEST_MEAN)} MPa`], ["sisihan piawai", `${r0(M.TEST_SD)} MPa`]] },
  mean: { text: "Kekuatan alah yang digunakan reka bentuk.", facts: () => [['σ_y', `${D.sy} MPa`]] },
  rod: { text: "Rod yang sedang ditentukan saiznya.", facts: () => [['F', `${D.F / 1000} kN`], ['d', `${f(D.d, 1)} mm`]] },
  working: { text: "Tegasan kerja: kekuatan alah dibahagi dengan faktor keselamatan.", facts: () => [['N', `${D.N}`], ['σ_w', `${D.sw} MPa`]] },
};

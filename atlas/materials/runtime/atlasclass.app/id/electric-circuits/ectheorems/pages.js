// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const { SP, ST, TH, DS } = M;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Teorema rangkaian", sub: "superposisi, Thévenin, Norton, dan daya maksimum",
    body: `
      <p class="lede">Sering kali hanya satu bagian rangkaian yang penting: beban di ujungnya, perangkat yang dipasang padanya. Teorema rangkaian memungkinkan kamu mengganti semua bagian lainnya dengan sesuatu yang jauh lebih sederhana yang berperilaku sama di terminal.</p>
      <p>Di kiri, sebuah sumber ${TH.Vs} V dan tiga resistor menggerakkan beban melalui terminal a dan b. Di kanan, sebuah sumber ${g(M.VTH)} V di belakang satu resistor ${g(M.RTH)} Ω. Hubungkan beban ${M.RL_EX} Ω yang sama ke salah satunya dan arusnya sama, ${g(M.iLoad(M.RL_EX))} A: dari terminalnya, keduanya tidak dapat dibedakan. Yang di kanan adalah <b>ekuivalen Thévenin</b> dari yang di kiri.</p>
      <p>Semua ini bertumpu pada <b>kelinearan</b>. Rangkaian yang tersusun dari resistor, sumber tak bebas linear, dan sumber bebas memiliki keluaran yang linear terhadap sumber-sumbernya, dan itu menghasilkan:</p>
      <ul class="rules">
        <li><b>superposisi</b>: cari pengaruh tiap sumber sendirian, lalu jumlahkan;</li>
        <li><b>transformasi sumber</b>: tukar sumber tegangan dan resistor seri dengan sumber arus dan resistor paralel;</li>
        <li><b>teorema Thévenin</b> dan <b>teorema Norton</b>: setiap jaringan dua terminal yang linear adalah satu sumber dan satu resistor;</li>
        <li><b>transfer daya maksimum</b>: beban yang menerima daya terbesar dari sebuah jaringan.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4 }), lit: 'opThev', look: {}, scene: 'open',
    fig: "Sebuah jaringan dan ekuivalennya",
  },
  {
    kicker: '4.1', title: "Superposisi", sub: "satu sumber setiap kali",
    body: `
      <p class="lede">Dalam rangkaian linear, setiap tegangan atau arus adalah jumlah kontribusi tiap sumber bebas yang bekerja sendirian.</p>
      <p>Agar satu sumber bekerja sendirian, <b>matikan</b> yang lain: sumber tegangan yang diatur ke 0 V menjadi <b>hubungan pendek</b>; sumber arus yang diatur ke 0 A menjadi <b>rangkaian terbuka</b>. Sumber tak bebas tidak pernah dimatikan; ia tetap ada, dikendalikan oleh apa pun yang menjadi penentunya.</p>
      <p>Rangkaian ini memiliki sumber ${SP.Vs} V dan sumber ${SP.Is} A. Untuk tegangan <i>v</i> pada ${SP.R2} Ω:</p>
      <ul class="rules">
        <li>${SP.Vs} V sendirian (sumber ${SP.Is} A dibuka): pembagi tegangan, <i>v</i>′ = ${SP.Vs} × ${SP.R2}/(${SP.R1} + ${SP.R2}) = ${g(M.V_VS)} V;</li>
        <li>${SP.Is} A sendirian (sumber ${SP.Vs} V dihubungpendekkan): ${SP.Is} A masuk ke ${SP.R1} ∥ ${SP.R2} = ${g(SP.R1 * SP.R2 / (SP.R1 + SP.R2))} Ω, sehingga <i>v</i>″ = ${g(M.V_IS)} V;</li>
        <li>bersama-sama: <i>v</i> = ${g(M.V_VS)} + ${g(M.V_IS)} = <b>${g(M.V_BOTH)} V</b>.</li>
      </ul>
      <p>Periksa dengan analisis simpul: ${tex.inline(String.raw`\frac{v - ${SP.Vs}}{${SP.R1}} + \frac{v}{${SP.R2}} = ${SP.Is}`)} memberi <i>v</i> = ${g(M.V_BOTH)} V.</p>
      <p><b>Daya tidak dapat disuperposisikan.</b> Daya sebanding dengan kuadrat tegangan atau arus. Resistor ${SP.R2} Ω menyerap ${g(M.V_BOTH)}²/${SP.R2} = ${g(M.P_BOTH, 1)} W, bukan ${g(M.V_VS)}²/${SP.R2} + ${g(M.V_IS)}²/${SP.R2} = ${g(M.P_PARTS, 1)} W. Jumlahkan dulu tegangan atau arusnya, baru cari dayanya.</p>
      <p>Superposisi sangat berguna ketika sumber-sumbernya berbeda jenis: bias dc ditambah sinyal kecil pada penguat, atau sumber dengan frekuensi berbeda (Bab 8).</p>`,
    cam: cam('superpos', 22, { az: 5 }), lit: 'spBoth', look: {}, scene: 'superpos',
    fig: "Tiap sumber sendirian, lalu keduanya",
  },
  {
    kicker: '4.2', title: "Transformasi sumber", sub: "sumber tegangan seri ⇄ sumber arus paralel",
    body: `
      <p class="lede">Sumber tegangan <i>v<sub>s</sub></i> yang seri dengan resistor <i>R</i> dapat diganti dengan sumber arus <i>i<sub>s</sub></i> = <i>v<sub>s</sub></i>/<i>R</i> yang paralel dengan <i>R</i> yang sama, dan sebaliknya. Dari luar, keduanya tidak dapat dibedakan.</p>
      <p>Alasannya: hubungkan beban <i>R<sub>L</sub></i> apa saja. Di kiri, tegangan beban berupa pembagi tegangan, ${tex.inline(String.raw`v_s\frac{R_L}{R + R_L}`)}. Di kanan, hasilnya ${tex.inline(String.raw`i_s\,(R \parallel R_L) = \frac{v_s}{R}\cdot\frac{RR_L}{R + R_L}`)}, yang sama saja. Pada gambar, ${ST.Vs} V di belakang ${ST.R} Ω menjadi ${g(M.ST_I)} A di samping ${ST.R} Ω; pada <i>R<sub>L</sub></i> = 3 Ω keduanya memberi ${g(M.vLoadV(3))} V.</p>
      <p>Hal yang perlu diperhatikan:</p>
      <ul class="rules">
        <li>panah sumber arus menunjuk ke terminal + sumber tegangan;</li>
        <li>kesetaraan ini berlaku untuk bagian luar; di dalam, keduanya menyerap daya yang berbeda (tanpa beban, rangkaian kiri tidak menyerap daya, sedangkan yang kanan menyerap ${g(M.ST_I ** 2 * ST.R)} W pada resistornya);</li>
        <li>sumber ideal tanpa resistor (<i>R</i> = 0 atau ∞) tidak dapat ditransformasikan.</li>
      </ul>
      <p>Transformasi berulang dapat menyederhanakan tangga sumber dan resistor menjadi satu sumber, sering kali lebih cepat daripada menuliskan persamaan simpul.</p>`,
    cam: cam('transform', 21, { az: -5 }), lit: 'stLoad', look: {}, scene: 'transform',
    fig: "Dua sumber yang ekuivalen",
  },
  {
    kicker: '4.3', title: "Teorema Thévenin", sub: "setiap jaringan linear adalah sumber di belakang sebuah resistor",
    body: `
      <p class="lede">Dilihat dari dua terminal, setiap jaringan linear ekuivalen dengan sumber tegangan <i>V</i><sub>Th</sub> yang seri dengan resistor <i>R</i><sub>Th</sub> (Léon Charles Thévenin, 1883).</p>
      <ul class="rules">
        <li><b><i>V</i><sub>Th</sub></b> adalah <b>tegangan rangkaian terbuka</b> pada terminal. Tanpa apa pun yang terhubung, tidak ada arus di ${TH.R3} Ω, sehingga <i>V</i><sub>Th</sub> adalah tegangan pembagi: ${TH.Vs} × ${TH.R2}/(${TH.R1} + ${TH.R2}) = <b>${g(M.VTH)} V</b>.</li>
        <li><b><i>R</i><sub>Th</sub></b> adalah hambatan yang terlihat dari terminal dengan semua sumber bebas dimatikan. Hubungpendekkan sumber ${TH.Vs} V: ${TH.R1} ∥ ${TH.R2} + ${TH.R3} = <b>${g(M.RTH_DIRECT)} Ω</b>.</li>
      </ul>
      <p>Pengukuran ketiga mengaitkan keduanya: hubungpendekkan terminal dan mengalirlah <b>arus hubung pendek</b> <i>i</i><sub>sc</sub> = ${g(M.ISC)} A, sehingga <i>R</i><sub>Th</sub> = <i>V</i><sub>Th</sub>/<i>i</i><sub>sc</sub> = ${g(M.VTH)}/${g(M.ISC)} = ${g(M.RTH)} Ω. Dua dari ketiganya menentukan yang ketiga.</p>
      <p>Grafik menunjukkan mengapa satu sumber dan satu resistor sudah cukup. Beban apa pun yang dipasang, tegangan dan arus terminal terletak pada satu garis lurus, ${tex.inline(String.raw`v_{ab} = ${g(M.VTH)} - ${g(M.RTH)}\,i`)}, dari titik rangkaian terbuka ke titik hubung pendek. Jaringan linear hanya dapat menghasilkan garis lurus, dan garis lurus memiliki dua bilangan: titik potongnya (<i>V</i><sub>Th</sub>) dan kemiringannya (−<i>R</i><sub>Th</sub>). Beban menentukan titik kerja, yaitu tempat garisnya sendiri <i>v</i> = <i>R<sub>L</sub>i</i> berpotongan.</p>
      <p>Dengan beban ${M.RL_EX} Ω: <i>i</i> = ${g(M.VTH)}/(${g(M.RTH)} + ${M.RL_EX}) = ${g(M.iLoad(M.RL_EX))} A, tanpa menyelesaikan jaringan itu lagi.</p>`,
    cam: cam('thevenin', 25, { az: 6 }), lit: 'thLine', look: {}, scene: 'thevenin',
    fig: "Sebuah jaringan dan garis terminalnya",
  },
  {
    kicker: '4.4', title: "Teorema Norton", sub: "atau sumber arus di samping sebuah resistor",
    body: `
      <p class="lede">Jaringan yang sama juga setara dengan sumber arus <i>i</i><sub>N</sub> yang paralel dengan resistor <i>R</i><sub>N</sub> (Edward Norton, 1926). Ini adalah transformasi sumber dari ekuivalen Thévenin:</p>
      <div class="eq">${tex(String.raw`i_N = i_{\text{sc}} = \frac{V_{\text{Th}}}{R_{\text{Th}}} = \frac{${g(M.VTH)}}{${g(M.RTH)}} = ${g(M.ISC)}\ \text{A} \qquad R_N = R_{\text{Th}} = ${g(M.RTH)}\ \Omega`)}</div>
      <p>Arus Norton adalah arus yang mengalir melalui hubungan pendek pada terminal. Pada gambar, hubungan pendek pada tiap bentuk mengalirkan ${g(M.ISC)} A. Pada bentuk Thévenin, arusnya dibatasi oleh resistor seri; pada bentuk Norton, hubungan pendek mengambil seluruh arus sumber, dan tidak ada yang melewati ${g(M.RTH)} Ω di sampingnya.</p>
      <p>Mana yang dipakai tergantung kemudahan. Thévenin cocok untuk beban seri dan cara berpikir sumber tegangan (baterai, keluaran penguat); Norton cocok untuk beban paralel dan cara berpikir sumber arus (kolektor transistor, fotodioda).</p>
      <p>Untuk mencari salah satunya, pakai dua dari <i>v</i><sub>oc</sub>, <i>i</i><sub>sc</sub>, dan <i>R</i><sub>Th</sub> yang paling mudah. Mematikan sumber hanya berhasil bila semua sumber bebas; halaman berikutnya membahas sumber tak bebas.</p>`,
    cam: cam('norton', 21, { az: -5 }), lit: 'noNorton', look: {}, scene: 'norton',
    fig: "Bentuk Thévenin dan Norton",
  },
  {
    kicker: '4.5', title: "Ekuivalen dengan sumber tak bebas", sub: "metode sumber uji",
    body: `
      <p class="lede">Sumber tak bebas tidak dapat dimatikan, karena nilainya terikat pada bagian rangkaian lainnya. Untuk mencari <i>R</i><sub>Th</sub>, matikan hanya sumber bebas, lalu gerakkan terminal dengan <b>sumber uji</b> dan ukur responsnya:</p>
      <div class="eq">${tex(String.raw`R_{\text{Th}} = \frac{v_T}{i_T}`)}</div>
      <p>Jaringan pada gambar adalah resistor ${DS.R} Ω dengan sumber arus yang dikendalikan arus di sampingnya, yang mengalirkan ${DS.beta}<i>i<sub>x</sub></i> kembali ke terminal a. Terapkan <i>v<sub>T</sub></i> = ${DS.vT} V:</p>
      <ul class="rules">
        <li>resistor menarik <i>i<sub>x</sub></i> = ${DS.vT}/${DS.R} = ${g(M.DS_IX, 3)} A;</li>
        <li>sumber tak bebas sendiri memasok ${DS.beta}<i>i<sub>x</sub></i> = ${g(DS.beta * M.DS_IX, 3)} A dari arus itu;</li>
        <li>sumber uji memasok sisanya: <i>i<sub>T</sub></i> = ${g(M.DS_IX, 3)} − ${g(DS.beta * M.DS_IX, 3)} = ${g(M.DS_IT, 3)} A.</li>
      </ul>
      <div class="eq">${tex(String.raw`R_{\text{Th}} = \frac{${DS.vT}}{${g(M.DS_IT, 3)}} = ${g(M.DS_RTH)}\ \Omega`)}</div>
      <p>Resistor ${DS.R} Ω tampak seperti ${g(M.DS_RTH)} Ω dari luar: sumber tak bebas mengerjakan separuh tugasnya. Umpan balik melalui sumber tak bebas dapat membuat hambatan tampak lebih besar, lebih kecil, atau bahkan negatif, dan begitulah penguat membentuk impedansi yang mereka hadirkan. Tanpa sumber bebas di dalamnya, <i>V</i><sub>Th</sub> = 0.</p>`,
    cam: cam('dependent', 15, { az: 6 }), lit: 'dsTest', look: {}, scene: 'dependent',
    fig: "Sumber uji pada jaringan dengan sumber tak bebas",
  },
  {
    kicker: '4.6', title: "Transfer daya maksimum", sub: "beban yang menerima paling banyak",
    body: `
      <p class="lede">Jaringan dengan ekuivalen Thévenin <i>V</i><sub>Th</sub>, <i>R</i><sub>Th</sub> memberikan kepada beban <i>R<sub>L</sub></i></p>
      <div class="eq">${tex(String.raw`p_L = i^2R_L = \left(\frac{V_{\text{Th}}}{R_{\text{Th}} + R_L}\right)^2 R_L`)}</div>
      <p>Beban yang sangat kecil mendapat arus besar tetapi tegangan kecil; beban yang sangat besar mendapat tegangan besar tetapi arus kecil. Di antara keduanya ada puncak. Menetapkan <i>dp<sub>L</sub></i>/<i>dR<sub>L</sub></i> = 0 memberikan</p>
      <div class="eq">${tex(String.raw`R_L = R_{\text{Th}} \qquad p_{\max} = \frac{V_{\text{Th}}^2}{4R_{\text{Th}}}`)}</div>
      <p>Untuk jaringan pada bab ini, beban yang menerima paling banyak adalah <b>${g(M.RTH)} Ω</b>, dan ia mendapat ${g(M.VTH)}²/(4 × ${g(M.RTH)}) = <b>${g(M.PMAX)} W</b>. Di kedua sisinya daya menurun: ${g(M.pLoad(2), 2)} W pada 2 Ω, ${g(M.pLoad(32), 2)} W pada 32 Ω.</p>
      <p>Pada puncaknya, beban dan <i>R</i><sub>Th</sub> dialiri arus yang sama dan memiliki hambatan yang sama, sehingga daya yang mereka terima sama: hanya <b>separuh</b> daya sumber yang sampai ke beban. Penyesuaian ini tepat ketika sinyalnya lemah dan setiap mikrowatt berarti (antena dan penerimanya, tingkat audio); tetapi salah untuk penyaluran daya. Jaringan listrik menjalankan bebannya pada hambatan yang jauh lebih tinggi daripada hambatan sumber, agar sebagian besar daya sampai (efisiensi <i>R<sub>L</sub></i>/(<i>R</i><sub>Th</sub> + <i>R<sub>L</sub></i>), ${g(100 * M.eff(32), 1)}% pada 32 Ω di sini).</p>`,
    cam: cam('maxpower', 23, { az: -5 }), lit: 'mpCurve', look: {}, scene: 'maxpower',
    fig: "Daya beban terhadap hambatan beban",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opNet: { text: "Jaringannya: sebuah sumber dan tiga resistor. Hanya terminal a dan b yang dapat dijangkau.", facts: () => [["v rangkaian terbuka", `${g(M.VTH)} V`], ["i hubung pendek", `${g(M.ISC)} A`]] },
  opThev: { text: "Satu sumber dan satu resistor, dengan perilaku terminal yang sama.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  opLoad: { text: "Beban yang sama pada masing-masing: arus yang sama mengalir.", facts: () => [['R_L', `${M.RL_EX} Ω`], ['i', `${g(M.iLoad(M.RL_EX))} A`]] },
  spBoth: { text: "Kedua sumber bekerja.", facts: () => [['v', `${g(M.V_BOTH)} V`]] },
  spVs: { text: "Sumber tegangan sendirian: sumber arus adalah rangkaian terbuka.", facts: () => [['v′', `${g(M.V_VS)} V`]] },
  spIs: { text: "Sumber arus sendirian: sumber tegangan adalah hubungan pendek.", facts: () => [['v″', `${g(M.V_IS)} V`]] },
  stSeries: { text: "Sumber tegangan di belakang resistor seri.", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadV(R))} V`]]; } },
  stParallel: { text: "Sumber hasil transformasi: v_s/R di samping R yang sama.", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadI(R))} V`]]; } },
  stLoad: { text: "Tegangan beban identik di kedua sisi pada setiap R_L.", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadV(R))} V`]]; } },
  thNet: { text: "Jaringan yang akan diganti.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  thLoad: { text: "Beban, divariasikan dari 0.6 sampai 60 Ω.", facts: s => { const R = M.loadTh(s.c); return [['R_L', `${r(R)} Ω`], ['i', `${r(M.iLoad(R))} A`]]; } },
  thLine: { text: "Setiap pasangan (i, v) terminal terletak pada garis ini. Titik potongnya V_Th, kemiringannya −R_Th.", facts: () => [["v pada i = 0", `${g(M.VTH)} V`], ["i pada v = 0", `${g(M.ISC)} A`]] },
  thOp: { text: "Garis beban bertemu dengan garis terminal di sini.", facts: s => { const R = M.loadTh(s.c), i = M.iLoad(R); return [['i', `${r(i)} A`], ['v', `${r(M.vTerm(i))} V`]]; } },
  noThev: { text: "Bentuk Thévenin.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  noNorton: { text: "Bentuk Norton: sumber arus sama dengan arus hubung pendek.", facts: () => [['i_N', `${g(M.ISC)} A`], ['R_N', `${g(M.RTH)} Ω`]] },
  noShort: { text: "Hubungan pendek pada terminal mengalirkan arus yang sama pada kedua bentuk.", facts: () => [['i_sc', `${g(M.ISC)} A`]] },
  dsNet: { text: "Sebuah resistor dan sumber arus yang dikendalikan arus, tanpa sumber bebas.", facts: () => [['R', `${DS.R} Ω`], ['gain', `${DS.beta}`]] },
  dsTest: { text: "Sumber uji 1 V: arus yang dipasoknya memberikan R_Th.", facts: () => [['v_T', `${DS.vT} V`], ['i_T', `${g(M.DS_IT, 3)} A`], ['R_Th', `${g(M.DS_RTH)} Ω`]] },
  dsIx: { text: "Arus pengendali, melalui resistor.", facts: () => [['i_x', `${g(M.DS_IX, 3)} A`]] },
  mpThev: { text: "Jaringan, disederhanakan menjadi ekuivalen Thévenin-nya.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  mpLoad: { text: "Hambatan beban, divariasikan.", facts: s => { const R = M.loadP(s.c); return [['R_L', `${r(R)} Ω`], ['p_L', `${r(M.pLoad(R))} W`], ['efficiency', `${r(100 * M.eff(R), 0)}%`]]; } },
  mpCurve: { text: "p_L terhadap R_L: kecil di kedua sisi, puncak ketika beban sama dengan R_Th.", facts: s => { const R = M.loadP(s.c); return [['R_L', `${r(R)} Ω`], ['p_L', `${r(M.pLoad(R))} W`]]; } },
  mpPeak: { text: "Maksimum: R_L = R_Th, dan separuh daya hilang di dalam sumber.", facts: () => [['R_L', `${g(M.RTH)} Ω`], ['p_max', `${g(M.PMAX)} W`], ['efficiency', '50%']] },
};

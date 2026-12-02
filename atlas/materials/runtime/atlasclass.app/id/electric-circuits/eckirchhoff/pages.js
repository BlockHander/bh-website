// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const L = M.LAD;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Hukum Kirchhoff", sub: "arus di simpul, tegangan mengelilingi loop",
    body: `
      <p class="lede">Hukum Ohm menjelaskan satu elemen. Dua hukum dari tahun 1845, karya Gustav Kirchhoff, menjelaskan bagaimana elemen-elemen terhubung: muatan tidak menumpuk di suatu persimpangan, dan energi tidak bertambah saat mengelilingi lintasan tertutup.</p>
      <p>Gambar ini adalah rangkaian yang terus dipakai dalam bab ini, sebuah <b>rangkaian tangga</b>: sumber ${L.V} V, lalu ${L.R1} Ω secara seri, lalu ${L.R2} Ω ke ground, ${L.R3} Ω melintang, dan ${L.R4} Ω ke bawah. Tegangan simpulnya, berwarna biru, adalah ${g(M.V1)}, ${g(M.V2)}, dan ${g(M.V3)} V. Sisa bab ini menunjukkan cara mencarinya.</p>
      <ul class="rules">
        <li><b>simpul, cabang, dan loop</b>: kosakatanya;</li>
        <li><b>hukum arus Kirchhoff</b> (KCL) dan <b>hukum tegangan</b> (KVL);</li>
        <li>resistor <b>seri</b> dan <b>paralel</b>, serta <b>pembagi tegangan</b> dan <b>pembagi arus</b>;</li>
        <li>menyederhanakan jaringan menjadi satu <b>hambatan ekuivalen</b>, dan transformasi <b>Δ–Y</b> untuk jaringan yang bukan seri maupun paralel.</li>
      </ul>`,
    cam: cam('open', 15, { az: -8, el: 4 }), lit: 'opLadder', look: {}, scene: 'open',
    fig: "Rangkaian tangga",
  },
  {
    kicker: '2.1', title: "Simpul, cabang, dan loop", sub: "istilah untuk cara rangkaian dihubungkan",
    body: `
      <p class="lede"><b>Cabang</b> adalah satu elemen dengan dua terminal. <b>Simpul</b> adalah titik tempat cabang-cabang bertemu; semua yang dihubungkan kabel ideal adalah satu simpul, sepanjang apa pun kabelnya. <b>Loop</b> adalah lintasan tertutup mana pun yang tidak melewati satu simpul dua kali.</p>
      <p>Rangkaian tangga ini punya <i>b</i> = ${M.COUNT.b} cabang (sumber dan empat resistor) dan <i>n</i> = ${M.COUNT.n} simpul: 1, 2, 3, dan kabel bawah, yang seluruhnya satu simpul. Simpul bawah dipilih sebagai <b>ground</b>, acuan pada 0 V.</p>
      <p>Tidak setiap loop memberi informasi baru. Banyaknya loop <b>bebas</b> adalah</p>
      <div class="eq">${tex(String.raw`l = b - n + 1 = ${M.COUNT.b} - ${M.COUNT.n} + 1 = ${M.LOOPS}`)}</div>
      <p>Pada rangkaian planar (rangkaian yang digambar tanpa kabel bersilangan), loop-loop bebas bisa diambil sebagai <b>mesh</b>, jendela-jendela kosong pada gambar: di sini dua loop biru. Loop luar yang mengelilingi seluruh tangga adalah loop ketiga, tetapi ia merupakan jumlah dari kedua mesh.</p>
      <p>Jadi rangkaian tangga ini punya ${M.COUNT.n - 1} persamaan simpul bebas (satu per simpul kecuali simpul acuan) dan ${M.LOOPS} persamaan loop bebas: seluruhnya ${M.COUNT.b}, satu untuk tiap dari ${M.COUNT.b} arus cabang yang tak diketahui.</p>`,
    cam: cam('nodes', 15, { az: 6 }), lit: 'ndNodes', look: {}, scene: 'nodes',
    fig: "Simpul, cabang, dan mesh-nya",
  },
  {
    kicker: '2.2', title: "Hukum arus Kirchhoff", sub: "yang mengalir masuk ke simpul akan mengalir keluar",
    body: `
      <p class="lede"><b>KCL:</b> jumlah aljabar arus yang meninggalkan suatu simpul sama dengan nol. Dengan kata lain, arus yang masuk sama dengan arus yang keluar.</p>
      <div class="eq">${tex(String.raw`\sum_{k} i_k = 0`)}</div>
      <p>Ini berlaku karena muatan kekal dan simpul tidak bisa menyimpannya. Dengan menghitung arus yang keluar sebagai positif dan yang masuk sebagai negatif, di simpul 2 rangkaian tangga:</p>
      <div class="eq">${tex(String.raw`-${g(M.I1)} + ${g(M.I2)} + ${g(M.I3)} = 0`)}</div>
      <p>Arus ${g(M.I1)} A yang datang melalui ${L.R1} Ω terbagi: ${g(M.I2)} A turun melalui ${L.R2} Ω dan ${g(M.I3)} A terus melalui ${L.R3} Ω. Pada gambar, aliran muatan bagian dalam melewati ${L.R2} Ω dan aliran luar melewati ${L.R3} dan ${L.R4} Ω; keduanya berbagi sumber dan ${L.R1} Ω.</p>
      <p>KCL juga berlaku untuk permukaan tertutup mana pun yang digambar mengelilingi sebagian rangkaian (sebuah <b>supersimpul</b>): apa pun yang melintasi batasnya berjumlah nol. Mengelilingi simpul 2 dan 3 sekaligus, ${g(M.I1)} A masuk dan ${g(M.I2)} + ${g(M.I3)} A keluar melalui ${L.R2} dan ${L.R4} Ω.</p>
      <p>Dua konsekuensi: elemen yang <b>seri</b> (berurutan, tanpa hal lain pada simpul di antaranya) dialiri arus yang sama; dan sumber arus tidak boleh dipasang seri dengan rangkaian terbuka.</p>`,
    cam: cam('kcl', 15, { az: -6 }), lit: 'kclNode', look: {}, scene: 'kcl',
    fig: "Arus-arus yang bertemu di simpul 2",
  },
  {
    kicker: '2.3', title: "Hukum tegangan Kirchhoff", sub: "mengelilingi loop mana pun, tegangannya berjumlah nol",
    body: `
      <p class="lede"><b>KVL:</b> jumlah aljabar tegangan di sekeliling loop tertutup mana pun sama dengan nol.</p>
      <div class="eq">${tex(String.raw`\sum_{k} v_k = 0`)}</div>
      <p>Ini berlaku karena tegangan adalah beda potensial: berjalanlah mengelilingi loop dan kamu berakhir di tempat mulai, pada potensial yang sama. Grafik melacak potensial saat pejalan biru bergerak searah jarum jam mengelilingi loop luar: naik ${L.V} V melalui sumber, lalu turun melalui tiap resistor.</p>
      <div class="eq">${tex(String.raw`-${L.V} + ${g(M.V1 - M.V2)} + ${g(M.V2 - M.V3)} + ${g(M.V3)} = 0`)}</div>
      <p>Penurunan tiap resistor adalah <i>iR</i>: ${g(M.I1)} A × ${L.R1} Ω = ${g(M.V1 - M.V2)} V, ${g(M.I3)} A × ${L.R3} Ω = ${g(M.V2 - M.V3)} V, dan ${g(M.I3)} A × ${L.R4} Ω = ${g(M.V3)} V. Kabel ideal tidak menambah apa-apa: grafiknya datar sepanjang kabel itu.</p>
      <p>Aturan tanda menjaga jumlahnya tetap benar: saat berkeliling, tambahkan tegangan ketika kamu masuk lewat terminal −nya dan keluar lewat +nya (kenaikan), dan kurangkan ketika kamu masuk lewat + lebih dulu (penurunan). Kedua arah mengelilingi loop memberi persamaan yang sama, dengan tanda berlawanan.</p>
      <p>Dua konsekuensi: elemen yang <b>paralel</b> (terhubung di antara dua simpul yang sama) memiliki tegangan yang sama; dan sumber tegangan tidak boleh dipasang pada hubungan singkat.</p>`,
    cam: cam('kvl', 24, { az: 6, dx: -0.2 }), lit: 'kvlCurve', look: {}, scene: 'kvl',
    fig: "Menelusuri loop luar",
  },
  {
    kicker: '2.4', title: "Resistor seri dan pembagi tegangan", sub: "satu arus, tegangan terbagi",
    body: `
      <p class="lede">Resistor yang disusun seri dialiri satu arus <i>i</i>, sehingga KVL memberi <i>v</i> = <i>iR</i><sub>1</sub> + <i>iR</i><sub>2</sub> + ⋯: keduanya berperilaku sebagai satu resistor sebesar</p>
      <div class="eq">${tex(String.raw`R_{\text{eq}} = R_1 + R_2 + \cdots + R_N`)}</div>
      <p>Tegangan sumber dibagi sebanding dengan hambatan. Pada <i>R</i><sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`v_{\text{out}} = \frac{R_2}{R_1 + R_2}\,v_s`)}</div>
      <p>Inilah <b>pembagi tegangan</b>, salah satu hasil yang paling sering dipakai dalam elektronika. Dengan <i>v<sub>s</sub></i> = ${M.DIV.V} V, <i>R</i><sub>1</sub> = ${M.DIV.R1} kΩ, dan <i>R</i><sub>2</sub> = ${M.DIV.R2} kΩ:</p>
      <div class="eq">${tex(String.raw`v_{\text{out}} = \frac{${M.DIV.R2}}{${M.DIV.R1} + ${M.DIV.R2}}(${M.DIV.V}) = ${g(M.VOUT)}\ \text{V}`)}</div>
      <p>Pada gambar <i>R</i><sub>2</sub> diubah dari ${g(0.25)} sampai 10 kΩ. <i>v</i><sub>out</sub> separuh tegangan sumber saat <i>R</i><sub>2</sub> = <i>R</i><sub>1</sub>, dan mendekati seluruhnya saat <i>R</i><sub>2</sub> membesar. Potensiometer (resistor dengan kontak geser) adalah pembagi yang perbandingannya diatur dengan tangan.</p>
      <p>Rumus ini mengasumsikan tidak ada yang menarik arus dari keluaran. Beban pada <i>R</i><sub>2</sub> terpasang paralel dengannya dan menurunkan <i>v</i><sub>out</sub>; Bab 4 menunjukkan cara memperhitungkannya.</p>`,
    cam: cam('divider', 23, { az: -6 }), lit: 'dvCurve', look: {}, scene: 'divider',
    fig: "Sebuah pembagi dan keluarannya",
  },
  {
    kicker: '2.5', title: "Resistor paralel dan pembagi arus", sub: "satu tegangan, arus terbagi",
    body: `
      <p class="lede">Resistor yang disusun paralel memiliki satu tegangan <i>v</i> yang sama, sehingga KCL memberi <i>i</i> = <i>v</i>/<i>R</i><sub>1</sub> + <i>v</i>/<i>R</i><sub>2</sub> + ⋯. Konduktansi dijumlahkan:</p>
      <div class="eq">${tex(String.raw`\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots \qquad R_1 \parallel R_2 = \frac{R_1R_2}{R_1 + R_2}`)}</div>
      <p>Hambatan ekuivalennya selalu lebih kecil daripada resistor terkecil dalam kelompok itu. Arus yang masuk dibagi sebanding dengan <b>konduktansi</b>, sehingga resistor yang lebih kecil mengambil bagian yang lebih besar. Untuk dua resistor:</p>
      <div class="eq">${tex(String.raw`i_1 = \frac{R_2}{R_1 + R_2}\,i \qquad i_2 = \frac{R_1}{R_1 + R_2}\,i`)}</div>
      <p>Perhatikan silangnya: <i>i</i><sub>1</sub> memuat <i>R</i><sub>2</sub> di pembilang. Pada gambar, ${M.CDIV.I} A memasuki ${M.CDIV.Ra} Ω ∥ ${M.CDIV.Rb} Ω = ${g(M.CDIV_REQ)} Ω, sehingga tegangannya ${g(M.CDIV_V)} V dan</p>
      <div class="eq">${tex(String.raw`i_{${M.CDIV.Ra}\Omega} = \frac{${M.CDIV.Rb}}{${M.CDIV.Ra} + ${M.CDIV.Rb}}(${M.CDIV.I}) = ${g(M.IA)}\ \text{A} \qquad i_{${M.CDIV.Rb}\Omega} = ${g(M.IB)}\ \text{A}`)}</div>
      <p>Konduktansi dua kali lipat, arus dua kali lipat: aliran muatan merah bergerak dua kali lebih cepat daripada yang biru.</p>`,
    cam: cam('cdivider', 15, { az: 6 }), lit: 'cdA', look: {}, scene: 'cdivider',
    fig: "Sebuah pembagi arus",
  },
  {
    kicker: '2.6', title: "Hambatan ekuivalen", sub: "menyederhanakan jaringan seri–paralel",
    body: `
      <p class="lede">Jaringan yang hanya tersusun dari kombinasi seri dan paralel bisa diciutkan, selangkah demi selangkah, menjadi satu resistor. Kerjakan dari ujung yang paling jauh dari sumber.</p>
      <ol class="rules">
        <li><i>R</i><sub>3</sub> dan <i>R</i><sub>4</sub> dialiri arus yang sama: seri, ${L.R3} + ${L.R4} = ${M.R34} Ω.</li>
        <li>${M.R34} Ω itu dan <i>R</i><sub>2</sub> berbagi simpul 2 dan ground: paralel, ${L.R2} ∥ ${M.R34} = ${g(M.R234)} Ω.</li>
        <li>Hasil itu dan <i>R</i><sub>1</sub>: seri, ${L.R1} + ${g(M.R234)} = <b>${g(M.REQ)} Ω</b>.</li>
      </ol>
      <p>Sumber melihat ${g(M.REQ)} Ω, sehingga ia menyuplai ${L.V}/${g(M.REQ)} = ${g(M.I1)} A. Sekarang kembangkan lagi, dengan pembagi-pembagi:</p>
      <ul class="rules">
        <li>simpul 2 berada pada ${g(M.I1)} × ${g(M.R234)} = ${g(M.V2)} V (atau dengan pembagi, ${L.V} × ${g(M.R234)}/${g(M.REQ)});</li>
        <li>pembagi arus membagi ${g(M.I1)} A menjadi ${g(M.I2)} A melalui ${L.R2} Ω dan ${g(M.I3)} A melalui ${L.R3} dan ${L.R4} Ω;</li>
        <li>simpul 3 berada pada ${g(M.I3)} × ${L.R4} = ${g(M.V3)} V.</li>
      </ul>
      <p>Itulah angka-angka yang diperiksa KCL dan KVL pada halaman sebelumnya. Jika jaringan tidak bisa disederhanakan dengan cara ini (misalnya jembatan), gunakan transformasi Δ–Y di halaman berikutnya, atau metode sistematis di Bab 3.</p>`,
    cam: cam('reduce', 26, { az: -4 }), lit: 'rdEq', look: {}, scene: 'reduce',
    fig: "Rangkaian tangga, disederhanakan dalam tiga langkah",
  },
  {
    kicker: '2.7', title: "Transformasi delta–wye", sub: "saat resistor tidak seri dan tidak paralel",
    body: `
      <p class="lede">Tiga resistor yang dihubungkan membentuk segitiga (<b>Δ</b>, atau pi) di antara simpul a, b, dan c bisa diganti dengan tiga resistor yang dihubungkan di satu titik pusat (<b>Y</b>, atau tee) tanpa mengubah apa pun yang terlihat dari simpul-simpul itu.</p>
      <p>Namai tiap resistor Δ menurut simpul yang dihadapinya: <i>R<sub>a</sub></i> berada di antara b dan c. Maka setiap lengan Y adalah hasil kali dua resistor Δ di samping simpulnya dibagi jumlah ketiganya:</p>
      <div class="eq">${tex(String.raw`R_1 = \frac{R_bR_c}{R_a + R_b + R_c} \quad R_2 = \frac{R_cR_a}{R_a + R_b + R_c} \quad R_3 = \frac{R_aR_b}{R_a + R_b + R_c}`)}</div>
      <p>Untuk Δ dengan ${M.DELTA.Ra}, ${M.DELTA.Rb}, dan ${M.DELTA.Rc} Ω (jumlah ${M.DELTA.Ra + M.DELTA.Rb + M.DELTA.Rc} Ω): <i>R</i><sub>1</sub> = ${g(M.Y.R1)}, <i>R</i><sub>2</sub> = ${g(M.Y.R2)}, <i>R</i><sub>3</sub> = ${g(M.Y.R3)} Ω.</p>
      <p>Periksa dari a dan b. Pada Δ, <i>R<sub>c</sub></i> paralel dengan <i>R<sub>a</sub></i> + <i>R<sub>b</sub></i>: ${M.DELTA.Rc} ∥ ${M.DELTA.Ra + M.DELTA.Rb} = ${g(M.RAB_DELTA)} Ω. Pada Y, <i>R</i><sub>1</sub> + <i>R</i><sub>2</sub> = ${g(M.RAB_Y)} Ω. Sama.</p>
      <p>Kebalikannya, Y ke Δ, membaginya dengan cara lain: setiap resistor Δ adalah jumlah hasil kali berpasangan lengan-lengan Y dibagi lengan Y yang berseberangan dengannya, ${tex.inline(String.raw`R_a = (R_1R_2 + R_2R_3 + R_3R_1)/R_1`)}. Jaringan seimbang paling sederhana: Δ dari tiga resistor <i>R</i> yang sama adalah Y dengan <i>R</i>/3 (${M.EQUAL.R} Ω menjadi ${M.EQUAL.Y} Ω).</p>
      <p>Transformasi ini membuka jalan bagi rangkaian jembatan, seperti jembatan Wheatstone yang dipakai untuk mengukur hambatan yang tak diketahui: ganti satu Δ di dalamnya dengan Y dan jaringan menjadi seri–paralel.</p>`,
    cam: cam('deltay', 23, { az: 5 }), lit: 'dyY', look: {}, scene: 'deltay',
    fig: "Sebuah Δ dan Y ekuivalennya",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opLadder: { text: "Satu sumber dan empat resistor. Biru: tegangan tiap simpul di atas ground.", facts: () => [["simpul 1", `${g(M.V1)} V`], ["simpul 2", `${g(M.V2)} V`], ["simpul 3", `${g(M.V3)} V`]] },
  ndBranches: { text: "Setiap elemen adalah cabang: sumber dan keempat resistor.", facts: () => [["cabang b", `${M.COUNT.b}`]] },
  ndNodes: { text: "Titik merah menandai simpul. Dua titik di bawah berada pada satu kabel, jadi keduanya satu simpul: ground.", facts: () => [["simpul n", `${M.COUNT.n}`], ["Persamaan KCL", `${M.COUNT.n - 1}`]] },
  ndLoops: { text: "Kedua mesh. Persamaan KVL-nya bebas; loop lain mana pun adalah jumlah keduanya.", facts: () => [["b − n + 1", `${M.LOOPS}`]] },
  kclLadder: { text: "Dua aliran muatan: bagian dalam melalui R₂, bagian luar melalui R₃ dan R₄.", facts: () => [["melalui R₁", `${g(M.I1)} A`]] },
  kclNode: { text: "Simpul 2. Yang tiba melalui R₁ keluar melalui R₂ dan R₃.", facts: () => [['in', `${g(M.I1)} A`], ['out', `${g(M.I2)} + ${g(M.I3)} A`], ["jumlah yang keluar", '0']] },
  kclArrows: { text: "Arah acuan untuk ketiga arus di simpul 2.", facts: () => [['i₁', `${g(M.I1)} A`], ['i₂', `${g(M.I2)} A`], ['i₃', `${g(M.I3)} A`]] },
  kvlLadder: { text: "Loop luar: melalui sumber, R₁, R₃, dan R₄.", facts: () => [['drops', `${g(M.V1 - M.V2)} + ${g(M.V2 - M.V3)} + ${g(M.V3)} V`], ['source', `${L.V} V`]] },
  kvlWalker: { text: "Pejalan bergerak searah jarum jam mengelilingi loop luar sekali untuk setiap putaran.", facts: s => [["potensial di sini", `${r(M.walkV(M.walkS(s.c)))} V`]] },
  kvlCurve: { text: "Potensial terhadap jarak yang ditempuh: naik melalui sumber, turun melalui tiap resistor, datar sepanjang kabel. Berakhir di tempat ia mulai.", facts: () => [['rise', `${L.V} V`], ["total penurunan", `${g(M.V1)} V`]] },
  kvlNow: { text: "Potensial pejalan, di atas ground.", facts: s => [['potential', `${r(M.walkV(M.walkS(s.c)))} V`]] },
  dvSrc: { text: "Sumber pada pasangan seri.", facts: () => [['v_s', `${M.DIV.V} V`]] },
  dvR1: { text: "Resistor tetap.", facts: () => [['R₁', `${M.DIV.R1} kΩ`]] },
  dvR2: { text: "Resistor yang diubah-ubah. Bagiannya dari 24 V adalah R₂/(R₁ + R₂).", facts: s => { const x = M.r2(s.c); return [['R₂', `${r(x)} kΩ`], ['v_out', `${r(M.vout(x))} V`]]; } },
  dvOut: { text: "Terminal keluaran, pada R₂. Tidak ada yang tersambung, sehingga tidak ada arus yang ditarik.", facts: s => [['v_out', `${r(M.vout(M.r2(s.c)))} V`]] },
  dvCurve: { text: "v_out terhadap R₂. Separuh sumber saat R₂ = R₁; tidak pernah mencapai 24 V.", facts: s => { const x = M.r2(s.c); return [['R₂', `${r(x)} kΩ`], ['v_out', `${r(M.vout(x))} V`]]; } },
  cdSrc: { text: "Sumber arus ideal: 6 A, berapa pun tegangannya.", facts: () => [['i', `${M.CDIV.I} A`], ["v pada sumber", `${g(M.CDIV_V)} V`]] },
  cdA: { text: "Resistor yang lebih kecil, jadi bagian yang lebih besar.", facts: () => [['R', `${M.CDIV.Ra} Ω`], ['i', `${g(M.IA)} A`]] },
  cdB: { text: "Hambatan dua kali lipat, arus separuh.", facts: () => [['R', `${M.CDIV.Rb} Ω`], ['i', `${g(M.IB)} A`]] },
  cdWires: { text: "Kedua resistor berada di antara dua simpul yang sama.", facts: () => [['v', `${g(M.CDIV_V)} V`], ['R_eq', `${g(M.CDIV_REQ)} Ω`]] },
  rdFull: { text: "Tahap 1: rangkaian tangga seperti semula.", facts: () => [["R₁ … R₄", `${L.R1}, ${L.R2}, ${L.R3}, ${L.R4} Ω`]] },
  rdSeries: { text: "Tahap 2: R₃ dan R₄ secara seri.", facts: () => [["R₃ + R₄", `${M.R34} Ω`]] },
  rdPar: { text: "Tahap 3: hasil itu paralel dengan R₂.", facts: () => [[`${L.R2} ∥ ${M.R34}`, `${g(M.R234)} Ω`]] },
  rdEq: { text: "Tahap 4: satu resistor. Sumber melihat R_eq dan menyuplai V/R_eq.", facts: () => [['R_eq', `${g(M.REQ)} Ω`], ['i', `${g(M.I1)} A`]] },
  dyDelta: { text: "Δ: setiap resistor dinamai menurut simpul yang berseberangan dengannya.", facts: () => [['R_a', `${M.DELTA.Ra} Ω`], ['R_b', `${M.DELTA.Rb} Ω`], ['R_c', `${M.DELTA.Rc} Ω`]] },
  dyY: { text: "Y ekuivalen. Setiap lengan adalah hasil kali dua resistor Δ di samping simpulnya, dibagi jumlah ketiganya.", facts: () => [['R₁', `${g(M.Y.R1)} Ω`], ['R₂', `${g(M.Y.R2)} Ω`], ['R₃', `${g(M.Y.R3)} Ω`]] },
  dyNodes: { text: "Ketiga terminal. Di antara dua terminal mana pun, Δ dan Y terukur sama.", facts: () => [["R_ab (Δ)", `${g(M.RAB_DELTA)} Ω`], ["R_ab (Y)", `${g(M.RAB_Y)} Ω`]] },
};

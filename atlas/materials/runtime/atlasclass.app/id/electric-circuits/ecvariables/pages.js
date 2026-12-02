// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' + -e : e}</sup>`; };

export const PAGES = [
  {
    kicker: "Bab 1", title: "Variabel dan elemen rangkaian", sub: "muatan, arus, tegangan, daya, dan komponen yang memakainya",
    body: `
      <p class="lede">Rangkaian adalah lintasan tertutup bagi muatan. Sumber mendorong muatan mengelilinginya; elemen lain memakai energi yang dibawa muatan. Analisis rangkaian meminta dua bilangan pada setiap elemen: <b>tegangan</b> di antara ujung-ujungnya dan <b>arus</b> yang melaluinya.</p>
      <p>Gambar ini adalah rangkaian yang paling sederhana: sebuah sumber ${M.OPEN.V} V dan sebuah resistor ${M.OPEN.R} Ω. Sumber menjaga terminal atasnya ${M.OPEN.V} V di atas terminal bawahnya. Resistor meloloskan ${M.OPEN.V} V ÷ ${M.OPEN.R} Ω = <b>${M.OPEN_I} A</b>, dan mengubah ${M.OPEN.V} V × ${M.OPEN_I} A = <b>${M.OPEN_P} W</b> menjadi kalor.</p>
      <p>Bab ini menyiapkan bahasa untuk sisa pelajaran:</p>
      <ul class="rules">
        <li><b>muatan dan arus</b>, dan ke arah mana arus dihitung;</li>
        <li><b>tegangan dan daya</b>, serta konvensi tanda yang menyatakan apakah suatu elemen menyerap atau menyalurkan daya;</li>
        <li><b>energi</b>, integral daya;</li>
        <li><b>sumber ideal</b>, bebas dan tak bebas;</li>
        <li><b>resistor</b> dan hukum Ohm;</li>
        <li><b>keseimbangan daya</b>: pada rangkaian mana pun, jumlah daya sama dengan nol.</li>
      </ul>
      <p>Mata kuliah ini adalah kelas rangkaian pertama pada program studi teknik elektro atau teknik komputer (sering disebut Analisis Rangkaian atau Rangkaian Listrik I), biasanya diambil bersama kalkulus dan persamaan diferensial.</p>`,
    cam: cam('open', 13.5, { az: -8, el: 4 }), lit: 'opFlow', look: {}, scene: 'open',
    fig: "Sebuah sumber, sebuah resistor, dan sebuah arus",
  },
  {
    kicker: '1.1', title: "Muatan dan arus", sub: "arus adalah laju aliran muatan",
    body: `
      <p class="lede"><b>Muatan</b> listrik <i>q</i> diukur dalam coulomb (C). Sebuah elektron membawa −<i>e</i>, dengan <i>e</i> = ${M.E_CHARGE.toExponential(9).replace('e-19', '')} × 10<sup>−19</sup> C tepat.</p>
      <p><b>Arus</b> adalah laju muatan melewati suatu titik, dalam ampere (A): 1 A = 1 C/s.</p>
      <div class="eq">${tex(String.raw`i = \frac{dq}{dt} \qquad q(t) = \int_{t_0}^{t} i\,d\tau + q(t_0)`)}</div>
      <p>Satu ampere adalah 1/<i>e</i> ≈ ${sci(M.PER_AMP)} elektron per detik. Kawat di kiri mengalirkan ${M.WIRE_I} A, sehingga sekitar ${sci(M.WIRE_N)} elektron melintasi irisan merah setiap detik.</p>
      <p>Pada logam, muatan yang bergerak adalah elektron, yang bergeser dari − ke +. Namun menurut konvensi, arus dihitung sebagai aliran muatan <b>positif</b>, yaitu berlawanan arah. Setiap panah berlabel <i>i</i> dalam pelajaran ini adalah <b>arah acuan</b>: jika arus sebenarnya mengalir ke arah lain, <i>i</i> bernilai negatif.</p>
      <p>Pada grafik, ${tex.inline(String.raw`q(t) = ${M.Q0}\,(1 - e^{-t/${M.TAU1}})`)} mC. Kemiringannya adalah arus, ${tex.inline(String.raw`i(t) = ${M.Q0 / M.TAU1}\,e^{-t/${M.TAU1}}`)} mA. Pada <i>t</i> = ${M.T1} s, <i>q</i> = ${f(M.q1(M.T1))} mC dan <i>i</i> = ${f(M.i1(M.T1))} mA: muatan terus bertambah, tetapi makin lama makin lambat.</p>`,
    cam: cam('current', 25, { az: 6, dx: -0.5 }), lit: 'cuTan', look: {}, scene: 'current',
    fig: "Muatan melalui kawat, dan lajunya",
  },
  {
    kicker: '1.2', title: "Tegangan dan daya", sub: "konvensi tanda pasif",
    body: `
      <p class="lede"><b>Tegangan</b> adalah energi per satuan muatan yang diperoleh atau hilang di antara dua titik, dalam volt (V): 1 V = 1 J/C. Tegangan selalu diukur <i>di antara</i> ujung-ujung elemen, dari terminal + ke terminal −.</p>
      <div class="eq">${tex(String.raw`v = \frac{dw}{dq} \qquad p = \frac{dw}{dt} = \frac{dw}{dq}\cdot\frac{dq}{dt} = v\,i`)}</div>
      <p><b>Daya</b> adalah laju pemakaian energi, dalam watt (W): 1 W = 1 J/s = 1 V·A. Apakah <i>vi</i> merupakan daya yang diserap atau disalurkan bergantung pada cara panah acuan dan tanda + dipasang, sehingga pelajaran ini menetapkan aturan.</p>
      <p><b>Konvensi tanda pasif.</b> Ketika arus acuan masuk ke terminal + elemen, <i>p</i> = <i>vi</i> adalah daya yang <b>diserap</b> elemen. Ketika masuk ke terminal −, pakai <i>p</i> = −<i>vi</i>.</p>
      <ul class="rules">
        <li>Elemen A: arus masuk di +, sehingga <i>p</i> = (${M.VA})(${M.IA}) = <b>+${M.PA} W</b>. Positif: ia menyerap daya, seperti resistor atau baterai yang sedang diisi.</li>
        <li>Elemen B: arus keluar dari +, sehingga <i>p</i> = −(${M.VA})(${M.IA}) = <b>${f(M.PB, 0)} W</b>. Daya serap yang negatif berarti daya yang <b>disalurkan</b>: B bertindak sebagai sumber.</li>
      </ul>
      <p>Elemen yang sama dapat melakukan keduanya. Baterai ponsel menyerap daya saat diisi dan menyalurkannya saat ponsel dipakai: hanya arah arusnya yang berubah.</p>`,
    cam: cam('power', 18, { az: -6 }), lit: 'pwB', look: {}, scene: 'power',
    fig: "Menyerap dan menyalurkan",
  },
  {
    kicker: '1.3', title: "Energi", sub: "luas di bawah kurva daya",
    body: `
      <p class="lede">Daya adalah laju energi; energi adalah daya yang terkumpul selama waktu tertentu.</p>
      <div class="eq">${tex(String.raw`w = \int_{t_0}^{t} p\,d\tau`)}</div>
      <p>Di kiri adalah daya yang ditarik pemanas (hipotetis): ${M.HI3} kW pada jam pertama, ${M.LO3} kW pada jam kedua. Luas merah di bawah <i>p</i> adalah energi yang terpakai; di kanan, <i>w</i>(<i>t</i>) naik dengan kemiringan <i>p</i>:</p>
      <div class="eq">${tex(String.raw`w = (${M.HI3}\ \text{kW})(1\ \text{h}) + (${M.LO3}\ \text{kW})(1\ \text{h}) = ${M.W3}\ \text{kWh}`)}</div>
      <p>Perusahaan listrik menagih dalam <b>kilowatt-jam</b>: 1 kWh = (1000 J/s)(3600 s) = 3.6 MJ, sehingga pemanas memakai ${g(M.MJ3, 1)} MJ. Pada harga $${M.PRICE3.toFixed(2)}/kWh (hipotetis), biayanya $${(M.W3 * M.PRICE3).toFixed(2)}.</p>
      <p>Ketika daya berubah mulus, integralkan. Elemen dengan <i>v</i> = ${M.V3B} V dan <i>i</i> = ${M.I3B}<i>e</i><sup>−<i>t</i></sup> A menyerap ${tex.inline(String.raw`p = ${M.V3B * M.I3B}e^{-t}`)} W, dan sepanjang waktu</p>
      <div class="eq">${tex(String.raw`w = \int_0^{\infty} ${M.W3B}e^{-t}\,dt = ${M.W3B}\ \text{J}`)}</div>`,
    cam: cam('energy', 22, { az: 6 }), lit: 'enArea', look: {}, scene: 'energy',
    fig: "Daya, dan energi yang dihasilkannya",
  },
  {
    kicker: '1.4', title: "Sumber ideal", sub: "bebas dan tak bebas",
    body: `
      <p class="lede"><b>Sumber tegangan ideal</b> menjaga tegangan tertentu di antara terminalnya berapa pun arus yang melaluinya. <b>Sumber arus ideal</b> mendorong arus tertentu berapa pun tegangan yang dibutuhkan.</p>
      <p>Pada grafik, masing-masing adalah garis pada bidang <i>i</i>–<i>v</i>. Sumber ${M.VS4} V (merah) mendatar: <i>v</i> = ${M.VS4} V untuk <i>i</i> berapa pun. Sumber ${M.IS4} A (biru) tegak lurus. Hubungkan resistor beban <i>R</i> dan rangkaian berada di titik pertemuan garis sumber dengan garis beban <i>v</i> = <i>Ri</i>. Saat <i>R</i> berubah, titik sumber tegangan bergeser di sepanjang garisnya (bebanlah yang menentukan arus) dan titik sumber arus bergeser naik-turun di sepanjang garisnya (bebanlah yang menentukan tegangan).</p>
      <p>Sumber <b>tak bebas</b> (terkendali), yang digambar sebagai belah ketupat, ditentukan oleh tegangan <i>v<sub>x</sub></i> atau arus <i>i<sub>x</sub></i> di tempat lain dalam rangkaian. Ada empat jenis:</p>
      <ul class="rules">
        <li>sumber tegangan yang dikendalikan tegangan: <i>v</i> = <i>μv<sub>x</sub></i> (<i>μ</i> dalam V/V);</li>
        <li>sumber tegangan yang dikendalikan arus: <i>v</i> = <i>ri<sub>x</sub></i> (<i>r</i> dalam Ω);</li>
        <li>sumber arus yang dikendalikan tegangan: <i>i</i> = <i>gv<sub>x</sub></i> (<i>g</i> dalam siemens, S = A/V);</li>
        <li>sumber arus yang dikendalikan arus: <i>i</i> = <i>βi<sub>x</sub></i> (<i>β</i> dalam A/A).</li>
      </ul>
      <p>Sumber tak bebas memodelkan transistor dan penguat. Transistor bipolar, misalnya, berperilaku seperti sumber arus yang dikendalikan arus dengan <i>β</i> sekitar ${M.DEP4.beta} sampai beberapa ratus.</p>
      <p>Dua sambungan tidak pernah diperbolehkan: sumber tegangan ideal dengan nilai berbeda yang dipasang paralel, dan sumber arus ideal dengan nilai berbeda yang dipasang seri. Masing-masing akan menyangkal dirinya sendiri.</p>`,
    cam: cam('sources', 24, { az: -6 }), lit: 'srcLoad', look: {}, scene: 'sources',
    fig: "Simbol sumber dan garisnya",
  },
  {
    kicker: '1.5', title: "Hambatan dan hukum Ohm", sub: "v = iR",
    body: `
      <p class="lede"><b>Resistor</b> melawan arus. Pada resistor ideal (linear), tegangan sebanding dengan arus, menurut <b>hukum Ohm</b>:</p>
      <div class="eq">${tex(String.raw`v = iR \qquad i = Gv,\quad G = \frac{1}{R}`)}</div>
      <p><i>R</i> dalam ohm (Ω = V/A); <b>konduktansi</b> <i>G</i> dalam siemens (S). Pada grafik, setiap resistor adalah garis lurus melalui titik asal dengan kemiringan <i>G</i>: garis ${M.RS5[0]} Ω paling curam, garis ${M.RS5[2]} Ω paling landai. Arus berbalik arah ketika tegangan berbalik.</p>
      <p>Dua kasus batas sering muncul: <b>hubungan pendek</b> (<i>R</i> = 0, sehingga <i>v</i> = 0 untuk arus berapa pun) dan <b>rangkaian terbuka</b> (<i>R</i> = ∞, sehingga <i>i</i> = 0 untuk tegangan berapa pun).</p>
      <p>Hambatan kawat bertambah dengan panjangnya <i>L</i> dan berkurang dengan luas penampangnya <i>A</i>: <i>R</i> = <i>ρL</i>/<i>A</i>. Resistivitas tembaga pada 20 °C adalah ${(M.RHO_CU * 1e8).toFixed(2)} × 10<sup>−8</sup> Ω·m, sehingga kawat berdiameter ${M.WIRE5.d * 1e3}.0 mm sepanjang ${M.WIRE5.L} m memiliki</p>
      <div class="eq">${tex(String.raw`R = \frac{(${(M.RHO_CU * 1e8).toFixed(2)}\times10^{-8})(${M.WIRE5.L})}{\pi(0.5\times10^{-3})^2} = ${g(M.R5, 3)}\ \Omega`)}</div>
      <p>Daya yang diserap resistor mengikuti <i>p</i> = <i>vi</i>:</p>
      <div class="eq">${tex(String.raw`p = vi = i^2R = \frac{v^2}{R}`)}</div>
      <p>Nilainya tidak pernah negatif: resistor hanya dapat menyerap daya dan mengubahnya menjadi kalor.</p>`,
    cam: cam('ohm', 17, { az: 5 }), lit: 'ohm4', look: {}, scene: 'ohm',
    fig: "Garis i–v tiga resistor",
  },
  {
    kicker: '1.6', title: "Keseimbangan daya", sub: "jumlah daya dalam rangkaian sama dengan nol",
    body: `
      <p class="lede">Energi kekal, sehingga pada setiap saat daya yang disalurkan dalam rangkaian sama dengan daya yang diserap. Dengan konvensi tanda pasif, hal itu menjadi satu persamaan:</p>
      <div class="eq">${tex(String.raw`\sum p = 0`)}</div>
      <p>Gambar ini memiliki sumber ${M.BAL.V} V dengan resistor ${M.BAL.R1} Ω dan ${M.BAL.R2} Ω. Kedua resistor terhubung di antara dua <b>simpul</b> yang sama, kawat atas dan kawat bawah, sehingga masing-masing mendapat penuh ${M.BAL.V} V:</p>
      <ul class="rules">
        <li>${M.BAL.R1} Ω: <i>i</i> = ${M.BAL.V}/${M.BAL.R1} = ${M.I61} A, <i>p</i> = ${M.BAL.V}(${M.I61}) = ${M.P61} W;</li>
        <li>${M.BAL.R2} Ω: <i>i</i> = ${M.BAL.V}/${M.BAL.R2} = ${M.I62} A, <i>p</i> = ${M.P62} W;</li>
        <li>sumber memasok keduanya: ${M.IS6} A keluar dari terminal +-nya. Arus acuannya yang masuk di + adalah −${M.IS6} A, sehingga <i>p</i> = (${M.BAL.V})(−${M.IS6}) = ${f(M.PS6, 0)} W.</li>
      </ul>
      <div class="eq">${tex(String.raw`${f(M.PS6, 0).replace('−', '-')} + ${M.P61} + ${M.P62} = 0`)}</div>
      <p>Memeriksa bahwa jumlah daya sama dengan nol adalah uji standar untuk analisis yang telah selesai: kesalahan tanda atau arus yang keliru hampir selalu merusak keseimbangannya.</p>`,
    cam: cam('balance', 23, { az: -5 }), lit: 'balBars', look: {}, scene: 'balance',
    fig: "Daya yang disalurkan dan diserap",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opSrc: { text: "Sumber tegangan ideal: sisi panjang lingkaran adalah +. Ia menjaga 12 V di antara terminalnya.", facts: () => [['v', `${M.OPEN.V} V`], ["i keluar dari +", `${M.OPEN_I} A`], ['delivers', `${M.OPEN_P} W`]] },
  opR: { text: "Hukum Ohm menentukan arus: i = v/R.", facts: () => [['R', `${M.OPEN.R} Ω`], ['i', `${M.OPEN_I} A`], ['absorbs', `${M.OPEN_P} W`]] },
  opFlow: { text: "Titik merah adalah muatan positif yang bergerak ke arah arus dihitung: keluar dari terminal + sumber, melalui resistor, kembali ke −.", facts: () => [['i', `${M.OPEN_I} A`]] },
  cuWire: { text: "Arus adalah banyaknya muatan yang melintasi irisan merah setiap detik.", facts: () => [['i', `${M.WIRE_I} A`], ['electrons/s', `${sci(M.WIRE_N)}`]] },
  cuElectrons: { text: "Setiap elektron membawa −1.602 × 10⁻¹⁹ C dan bergeser menuju ujung +, berlawanan dengan arus konvensional.", facts: () => [['charge', '−e']] },
  cuArrow: { text: "Arus konvensional: arah gerak muatan positif. Panah adalah acuan; nilai negatif berarti arah sebaliknya.", facts: () => [['i', `${M.WIRE_I} A`]] },
  cuQ: { text: `q(t) = ${M.Q0}(1 − e^(−t/${M.TAU1})) mC: total muatan yang telah lewat.`, facts: s => { const t = M.t1(s.c); return [['t', `${r(t, 1)} s`], ['q', `${r(M.q1(t))} mC`]]; } },
  cuI: { text: `i(t) = dq/dt = ${M.Q0 / M.TAU1}e^(−t/${M.TAU1}) mA.`, facts: s => { const t = M.t1(s.c); return [['t', `${r(t, 1)} s`], ['i', `${r(M.i1(t))} mA`]]; } },
  cuTan: { text: "Garis singgung q pada waktu yang bergerak. Kemiringannya, dalam mC/s, sama dengan arus dalam mA.", facts: s => { const t = M.t1(s.c); return [["kemiringan q", `${r(M.i1(t))} mC/s`], ['i', `${r(M.i1(t))} mA`]]; } },
  pwA: { text: "Arus acuan masuk ke terminal +: konvensi pasif, sehingga p = vi.", facts: () => [['v', `${M.VA} V`], ['i', `${M.IA} A`], ['p', `+${M.PA} W (menyerap)`]] },
  pwB: { text: "Arus acuan keluar dari terminal +, sehingga p = −vi: daya serap negatif, artinya B menyalurkan.", facts: () => [['v', `${M.VA} V`], ['i', `${M.IA} A`], ['p', `${f(M.PB, 0)} W (menyalurkan)`]] },
  enP: { text: "Daya pemanas: turun setelah jam pertama.", facts: () => [['high', `${M.HI3} kW`], ['low', `${M.LO3} kW`]] },
  enArea: { text: "Luas di bawah p dari 0 sampai t: energi yang terpakai sejauh ini.", facts: s => { const t = M.t3(s.c); return [['t', `${r(t)} h`], ['w', `${r(M.w3(t))} kWh`]]; } },
  enW: { text: "w(t) = ∫p dt. Kemiringannya adalah daya, lebih curam saat pemanas menyala tinggi.", facts: () => [['total', `${M.W3} kWh`], ["dalam joule", `${g(M.MJ3, 1)} MJ`]] },
  enNow: { text: "Saat ini pada kedua grafik.", facts: s => { const t = M.t3(s.c); return [['t', `${r(t)} h`], ['p', `${r(M.p3(t), 1)} kW`], ['w', `${r(M.w3(t))} kWh`]]; } },
  srcInd: { text: "Sumber bebas: nilainya ditetapkan oleh sumber itu sendiri.", facts: () => [["sumber tegangan", `${M.VS4} V`], ["sumber arus", `${M.IS4} A`]] },
  srcDep: { text: "Sumber tak bebas: nilainya adalah kelipatan tegangan atau arus di tempat lain.", facts: () => [['μ', `${M.DEP4.mu} V/V`], ['r', `${M.DEP4.r} Ω`], ['g', `${M.DEP4.g} S`], ['β', `${M.DEP4.beta} A/A`]] },
  srcVline: { text: "v = 6 V untuk setiap arus: karakteristik sumber tegangan.", facts: s => { const [i] = M.vsOp(M.load4(s.c)); return [['load', `${r(M.load4(s.c))} Ω`], ['i', `${r(i)} A`]]; } },
  srcIline: { text: "i = 2 A untuk setiap tegangan: karakteristik sumber arus.", facts: s => { const [, v] = M.isOp(M.load4(s.c)); return [['load', `${r(M.load4(s.c))} Ω`], ['v', `${r(v)} V`]]; } },
  srcLoad: { text: "Garis sebuah resistor, v = Ri. Rangkaian berada di tempat garis ini memotong garis sumber.", facts: s => { const R = M.load4(s.c); return [['R', `${r(R)} Ω`], ["dengan 6 V", `${r(M.VS4 / R)} A`], ["dengan 2 A", `${r(M.IS4 * R)} V`]]; } },
  ohm2: { text: "Garis paling curam: arus terbanyak untuk tegangan tertentu.", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 2)} A`]]; } },
  ohm4: { text: "i = v/4: seperempat ampere untuk setiap volt.", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 4)} A`], ['p', `${r(v * v / 4)} W`]]; } },
  ohm8: { text: "Garis paling landai: hambatan terbesar.", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 8)} A`]]; } },
  balSrc: { text: "Sumber menyalurkan daya yang dipakai kedua resistor.", facts: () => [["i keluar dari +", `${M.IS6} A`], ["p (diserap)", `${f(M.PS6, 0)} W`]] },
  balR1: { text: "12 V pada 4 Ω.", facts: () => [['i', `${M.I61} A`], ['p', `${M.P61} W`]] },
  balR2: { text: "12 V pada 6 Ω.", facts: () => [['i', `${M.I62} A`], ['p', `${M.P62} W`]] },
  balWires: { text: "Setiap kawat adalah satu simpul: semua yang dihubungkan kawat ideal berada pada satu tegangan.", facts: () => [["tegangan simpul", `${M.BAL.V} V`]] },
  balBars: { text: "Daya yang diserap setiap elemen. Batang sumber negatif: ia menyalurkan.", facts: () => [['source', `${f(M.PS6, 0)} W`], [`${M.BAL.R1} Ω`, `${M.P61} W`], [`${M.BAL.R2} Ω`, `${M.P62} W`], ['sum', "0 W"]] },
};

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
    kicker: "Bab 1", title: "Pemboleh ubah dan unsur litar", sub: "cas, arus, voltan, kuasa dan komponen yang menggunakannya",
    body: `
      <p class="lede">Litar ialah laluan tertutup bagi cas. Sumber menolak cas mengelilinginya; unsur lain menggunakan tenaga yang dibawa oleh cas. Analisis litar memerlukan dua nombor pada setiap unsur: <b>voltan</b> merentasinya dan <b>arus</b> melaluinya.</p>
      <p>Rajah ialah litar paling kecil yang ada: sumber ${M.OPEN.V} V dan perintang ${M.OPEN.R} Ω. Sumber memegang terminal atasnya ${M.OPEN.V} V lebih tinggi daripada terminal bawahnya. Perintang membenarkan ${M.OPEN.V} V ÷ ${M.OPEN.R} Ω = <b>${M.OPEN_I} A</b> lalu, dan ia menukarkan ${M.OPEN.V} V × ${M.OPEN_I} A = <b>${M.OPEN_P} W</b> menjadi haba.</p>
      <p>Bab ini menyediakan bahasa bagi seluruh kursus:</p>
      <ul class="rules">
        <li><b>cas dan arus</b>, dan arah mana arus dikira;</li>
        <li><b>voltan dan kuasa</b>, dan konvensyen tanda yang menentukan sama ada sesuatu unsur menyerap atau membekalkan kuasa;</li>
        <li><b>tenaga</b>, kamiran kuasa;</li>
        <li><b>sumber unggul</b>, tak bersandar dan bersandar;</li>
        <li><b>perintang</b> dan hukum Ohm;</li>
        <li><b>imbangan kuasa</b>: dalam mana-mana litar, kuasa-kuasanya berjumlah sifar.</li>
      </ul>
      <p>Kursus ini ialah kelas litar pertama dalam ijazah kejuruteraan elektrik atau komputer (selalu dipanggil Analisis Litar atau Litar Elektrik I), biasanya diambil bersama kalkulus dan persamaan pembezaan.</p>`,
    cam: cam('open', 13.5, { az: -8, el: 4 }), lit: 'opFlow', look: {}, scene: 'open',
    fig: "Sumber, perintang dan arus",
  },
  {
    kicker: '1.1', title: "Cas dan arus", sub: "arus ialah kadar cas mengalir",
    body: `
      <p class="lede"><b>Cas</b> elektrik <i>q</i> diukur dalam coulomb (C). Elektron membawa −<i>e</i>, dengan <i>e</i> = ${M.E_CHARGE.toExponential(9).replace('e-19', '')} × 10<sup>−19</sup> C tepat.</p>
      <p><b>Arus</b> ialah kadar cas melalui sesuatu titik, dalam ampere (A): 1 A = 1 C/s.</p>
      <div class="eq">${tex(String.raw`i = \frac{dq}{dt} \qquad q(t) = \int_{t_0}^{t} i\,d\tau + q(t_0)`)}</div>
      <p>Satu ampere ialah 1/<i>e</i> ≈ ${sci(M.PER_AMP)} elektron sesaat. Wayar di sebelah kiri membawa ${M.WIRE_I} A, jadi kira-kira ${sci(M.WIRE_N)} elektron melintasi hirisan merah setiap saat.</p>
      <p>Dalam logam, cas yang bergerak ialah elektron, yang hanyut dari − ke +. Namun, mengikut konvensyen, arus dikira sebagai aliran cas <b>positif</b>, arah yang bertentangan. Setiap anak panah berlabel <i>i</i> dalam kursus ini ialah <b>arah rujukan</b>: jika arus sebenarnya mengalir ke arah lain, <i>i</i> bernilai negatif.</p>
      <p>Pada graf, ${tex.inline(String.raw`q(t) = ${M.Q0}\,(1 - e^{-t/${M.TAU1}})`)} mC. Kecerunannya ialah arus, ${tex.inline(String.raw`i(t) = ${M.Q0 / M.TAU1}\,e^{-t/${M.TAU1}}`)} mA. Pada <i>t</i> = ${M.T1} s, <i>q</i> = ${f(M.q1(M.T1))} mC dan <i>i</i> = ${f(M.i1(M.T1))} mA: cas terus meningkat, tetapi semakin perlahan.</p>`,
    cam: cam('current', 25, { az: 6, dx: -0.5 }), lit: 'cuTan', look: {}, scene: 'current',
    fig: "Cas melalui wayar, dan kadarnya",
  },
  {
    kicker: '1.2', title: "Voltan dan kuasa", sub: "konvensyen tanda pasif",
    body: `
      <p class="lede"><b>Voltan</b> ialah tenaga per unit cas yang diperoleh atau hilang antara dua titik, dalam volt (V): 1 V = 1 J/C. Ia sentiasa diukur <i>merentasi</i> sesuatu unsur, dari terminal + ke terminal −nya.</p>
      <div class="eq">${tex(String.raw`v = \frac{dw}{dq} \qquad p = \frac{dw}{dt} = \frac{dw}{dq}\cdot\frac{dq}{dt} = v\,i`)}</div>
      <p><b>Kuasa</b> ialah kadar tenaga digunakan, dalam watt (W): 1 W = 1 J/s = 1 V·A. Sama ada <i>vi</i> ialah kuasa yang diserap atau dibekalkan bergantung pada cara anak panah rujukan dan tanda + diletakkan, jadi kursus ini menetapkan satu peraturan.</p>
      <p><b>Konvensyen tanda pasif.</b> Apabila arus rujukan memasuki terminal + unsur, <i>p</i> = <i>vi</i> ialah kuasa yang <b>diserap</b> oleh unsur. Apabila ia memasuki terminal −, gunakan <i>p</i> = −<i>vi</i>.</p>
      <ul class="rules">
        <li>Unsur A: arus memasuki +, jadi <i>p</i> = (${M.VA})(${M.IA}) = <b>+${M.PA} W</b>. Positif: ia menyerap kuasa, seperti perintang atau bateri yang dicas.</li>
        <li>Unsur B: arus keluar dari +, jadi <i>p</i> = −(${M.VA})(${M.IA}) = <b>${f(M.PB, 0)} W</b>. Kuasa terserap yang negatif ialah kuasa yang <b>dibekalkan</b>: B bertindak sebagai sumber.</li>
      </ul>
      <p>Unsur yang sama boleh melakukan kedua-duanya. Bateri telefon menyerap kuasa semasa dicas dan membekalkannya semasa telefon digunakan: hanya arah arus yang berubah.</p>`,
    cam: cam('power', 18, { az: -6 }), lit: 'pwB', look: {}, scene: 'power',
    fig: "Menyerap dan membekalkan",
  },
  {
    kicker: '1.3', title: "Tenaga", sub: "luas di bawah lengkung kuasa",
    body: `
      <p class="lede">Kuasa ialah kadar tenaga; tenaga ialah kuasa yang terkumpul dari semasa ke semasa.</p>
      <div class="eq">${tex(String.raw`w = \int_{t_0}^{t} p\,d\tau`)}</div>
      <p>Di sebelah kiri ialah kuasa yang diambil oleh pemanas (andaian): ${M.HI3} kW untuk jam pertama, ${M.LO3} kW untuk jam kedua. Kawasan merah di bawah <i>p</i> ialah tenaga yang digunakan; di sebelah kanan, <i>w</i>(<i>t</i>) meningkat dengan kecerunan <i>p</i>:</p>
      <div class="eq">${tex(String.raw`w = (${M.HI3}\ \text{kW})(1\ \text{h}) + (${M.LO3}\ \text{kW})(1\ \text{h}) = ${M.W3}\ \text{kWh}`)}</div>
      <p>Syarikat utiliti mengenakan bil dalam <b>kilowatt-jam</b>: 1 kWh = (1000 J/s)(3600 s) = 3.6 MJ, jadi pemanas itu menggunakan ${g(M.MJ3, 1)} MJ. Pada harga $${M.PRICE3.toFixed(2)}/kWh (andaian), itu ialah $${(M.W3 * M.PRICE3).toFixed(2)}.</p>
      <p>Apabila kuasa berubah dengan licin, gunakan pengamiran. Unsur dengan <i>v</i> = ${M.V3B} V dan <i>i</i> = ${M.I3B}<i>e</i><sup>−<i>t</i></sup> A menyerap ${tex.inline(String.raw`p = ${M.V3B * M.I3B}e^{-t}`)} W, dan sepanjang masa</p>
      <div class="eq">${tex(String.raw`w = \int_0^{\infty} ${M.W3B}e^{-t}\,dt = ${M.W3B}\ \text{J}`)}</div>`,
    cam: cam('energy', 22, { az: 6 }), lit: 'enArea', look: {}, scene: 'energy',
    fig: "Kuasa, dan tenaga yang dijumlahkannya",
  },
  {
    kicker: '1.4', title: "Sumber unggul", sub: "tak bersandar dan bersandar",
    body: `
      <p class="lede"><b>Sumber voltan unggul</b> mengekalkan voltan tetap merentasi terminalnya walau berapa pun arus yang mengalir melaluinya. <b>Sumber arus unggul</b> menolak arus tetap walau berapa pun voltan yang diperlukan.</p>
      <p>Pada graf, setiap satu ialah garis dalam satah <i>i</i>–<i>v</i>. Sumber ${M.VS4} V (merah) mengufuk: <i>v</i> = ${M.VS4} V untuk sebarang <i>i</i>. Sumber ${M.IS4} A (biru) mencancang. Sambungkan perintang beban <i>R</i> dan litar berada di tempat garis sumber bertemu garis beban <i>v</i> = <i>Ri</i>. Apabila <i>R</i> berubah, titik sumber voltan menggelongsor di sepanjang garisnya (beban memilih arus) dan titik sumber arus menggelongsor ke atas dan ke bawah garisnya (beban memilih voltan).</p>
      <p>Sumber <b>bersandar</b> (terkawal), dilukis sebagai berlian, ditetapkan oleh voltan <i>v<sub>x</sub></i> atau arus <i>i<sub>x</sub></i> di tempat lain dalam litar. Terdapat empat jenis:</p>
      <ul class="rules">
        <li>sumber voltan terkawal voltan: <i>v</i> = <i>μv<sub>x</sub></i> (<i>μ</i> dalam V/V);</li>
        <li>sumber voltan terkawal arus: <i>v</i> = <i>ri<sub>x</sub></i> (<i>r</i> dalam Ω);</li>
        <li>sumber arus terkawal voltan: <i>i</i> = <i>gv<sub>x</sub></i> (<i>g</i> dalam siemens, S = A/V);</li>
        <li>sumber arus terkawal arus: <i>i</i> = <i>βi<sub>x</sub></i> (<i>β</i> dalam A/A).</li>
      </ul>
      <p>Sumber bersandar memodelkan transistor dan penguat. Transistor dwikutub, misalnya, berkelakuan seperti sumber arus terkawal arus dengan <i>β</i> sekitar ${M.DEP4.beta} hingga beberapa ratus.</p>
      <p>Dua sambungan tidak pernah dibenarkan: sumber voltan unggul yang berlainan nilai secara selari, dan sumber arus unggul yang berlainan nilai secara siri. Setiap satu akan bercanggah dengan dirinya sendiri.</p>`,
    cam: cam('sources', 24, { az: -6 }), lit: 'srcLoad', look: {}, scene: 'sources',
    fig: "Simbol sumber dan garisnya",
  },
  {
    kicker: '1.5', title: "Rintangan dan hukum Ohm", sub: "v = iR",
    body: `
      <p class="lede"><b>Perintang</b> menentang arus. Dalam perintang unggul (linear), voltan berkadar dengan arus, menurut <b>hukum Ohm</b>:</p>
      <div class="eq">${tex(String.raw`v = iR \qquad i = Gv,\quad G = \frac{1}{R}`)}</div>
      <p><i>R</i> dalam ohm (Ω = V/A); <b>kekonduksian</b> <i>G</i> dalam siemens (S). Pada graf, setiap perintang ialah garis lurus melalui asalan dengan kecerunan <i>G</i>: garis ${M.RS5[0]} Ω paling curam, garis ${M.RS5[2]} Ω paling landai. Arus berbalik apabila voltan berbalik.</p>
      <p>Dua had kerap muncul: <b>litar pintas</b> (<i>R</i> = 0, jadi <i>v</i> = 0 untuk sebarang arus) dan <b>litar terbuka</b> (<i>R</i> = ∞, jadi <i>i</i> = 0 untuk sebarang voltan).</p>
      <p>Rintangan wayar bertambah dengan panjangnya <i>L</i> dan berkurang dengan keratan rentasnya <i>A</i>: <i>R</i> = <i>ρL</i>/<i>A</i>. Kerintangan kuprum pada 20 °C ialah ${(M.RHO_CU * 1e8).toFixed(2)} × 10<sup>−8</sup> Ω·m, jadi ${M.WIRE5.L} m wayar berdiameter ${M.WIRE5.d * 1e3}.0 mm mempunyai</p>
      <div class="eq">${tex(String.raw`R = \frac{(${(M.RHO_CU * 1e8).toFixed(2)}\times10^{-8})(${M.WIRE5.L})}{\pi(0.5\times10^{-3})^2} = ${g(M.R5, 3)}\ \Omega`)}</div>
      <p>Kuasa yang diserap perintang diperoleh daripada <i>p</i> = <i>vi</i>:</p>
      <div class="eq">${tex(String.raw`p = vi = i^2R = \frac{v^2}{R}`)}</div>
      <p>Ia tidak pernah negatif: perintang hanya boleh menyerap kuasa dan menukarkannya kepada haba.</p>`,
    cam: cam('ohm', 17, { az: 5 }), lit: 'ohm4', look: {}, scene: 'ohm',
    fig: "Garis i–v bagi tiga perintang",
  },
  {
    kicker: '1.6', title: "Imbangan kuasa", sub: "kuasa dalam litar berjumlah sifar",
    body: `
      <p class="lede">Tenaga adalah abadi, jadi pada setiap ketika kuasa yang dibekalkan dalam litar sama dengan kuasa yang diserap. Dengan konvensyen tanda pasif, ia menjadi satu persamaan:</p>
      <div class="eq">${tex(String.raw`\sum p = 0`)}</div>
      <p>Rajah mempunyai sumber ${M.BAL.V} V dengan perintang ${M.BAL.R1} Ω dan ${M.BAL.R2} Ω. Kedua-dua perintang disambungkan antara dua <b>nod</b> yang sama, wayar atas dan wayar bawah, jadi setiap satu mempunyai ${M.BAL.V} V penuh merentasinya:</p>
      <ul class="rules">
        <li>${M.BAL.R1} Ω: <i>i</i> = ${M.BAL.V}/${M.BAL.R1} = ${M.I61} A, <i>p</i> = ${M.BAL.V}(${M.I61}) = ${M.P61} W;</li>
        <li>${M.BAL.R2} Ω: <i>i</i> = ${M.BAL.V}/${M.BAL.R2} = ${M.I62} A, <i>p</i> = ${M.P62} W;</li>
        <li>sumber membekalkan kedua-duanya: ${M.IS6} A keluar dari terminal +nya. Arus rujukannya yang memasuki + ialah −${M.IS6} A, jadi <i>p</i> = (${M.BAL.V})(−${M.IS6}) = ${f(M.PS6, 0)} W.</li>
      </ul>
      <div class="eq">${tex(String.raw`${f(M.PS6, 0).replace('−', '-')} + ${M.P61} + ${M.P62} = 0`)}</div>
      <p>Menyemak bahawa kuasa berjumlah sifar ialah ujian piawai bagi analisis yang siap: ralat tanda atau arus yang salah hampir selalu merosakkan imbangan itu.</p>`,
    cam: cam('balance', 23, { az: -5 }), lit: 'balBars', look: {}, scene: 'balance',
    fig: "Kuasa yang dibekalkan dan diserap",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opSrc: { text: "Sumber voltan unggul: sisi panjang bulatan ialah +. Ia mengekalkan 12 V antara terminalnya.", facts: () => [['v', `${M.OPEN.V} V`], ["i keluar dari +", `${M.OPEN_I} A`], ['delivers', `${M.OPEN_P} W`]] },
  opR: { text: "Hukum Ohm menetapkan arus: i = v/R.", facts: () => [['R', `${M.OPEN.R} Ω`], ['i', `${M.OPEN_I} A`], ['absorbs', `${M.OPEN_P} W`]] },
  opFlow: { text: "Titik merah ialah cas positif yang bergerak ke arah arus dikira: keluar dari terminal + sumber, melalui perintang, kembali ke −.", facts: () => [['i', `${M.OPEN_I} A`]] },
  cuWire: { text: "Arus ialah jumlah cas yang melintasi hirisan merah setiap saat.", facts: () => [['i', `${M.WIRE_I} A`], ['electrons/s', `${sci(M.WIRE_N)}`]] },
  cuElectrons: { text: "Setiap elektron membawa −1.602 × 10⁻¹⁹ C dan hanyut ke arah hujung +, bertentangan dengan arus konvensional.", facts: () => [['charge', '−e']] },
  cuArrow: { text: "Arus konvensional: arah cas positif akan bergerak. Anak panah ialah rujukan; nilai negatif bermakna arah yang lain.", facts: () => [['i', `${M.WIRE_I} A`]] },
  cuQ: { text: `q(t) = ${M.Q0}(1 − e^(−t/${M.TAU1})) mC: jumlah cas yang telah melalui.`, facts: s => { const t = M.t1(s.c); return [['t', `${r(t, 1)} s`], ['q', `${r(M.q1(t))} mC`]]; } },
  cuI: { text: `i(t) = dq/dt = ${M.Q0 / M.TAU1}e^(−t/${M.TAU1}) mA.`, facts: s => { const t = M.t1(s.c); return [['t', `${r(t, 1)} s`], ['i', `${r(M.i1(t))} mA`]]; } },
  cuTan: { text: "Tangen kepada q pada masa yang bergerak. Kecerunannya, dalam mC/s, sama dengan arus dalam mA.", facts: s => { const t = M.t1(s.c); return [["kecerunan q", `${r(M.i1(t))} mC/s`], ['i', `${r(M.i1(t))} mA`]]; } },
  pwA: { text: "Arus rujukan memasuki terminal +: konvensyen pasif, jadi p = vi.", facts: () => [['v', `${M.VA} V`], ['i', `${M.IA} A`], ['p', `+${M.PA} W (menyerap)`]] },
  pwB: { text: "Arus rujukan keluar dari terminal +, jadi p = −vi: kuasa terserap negatif, bermakna B membekalkan.", facts: () => [['v', `${M.VA} V`], ['i', `${M.IA} A`], ['p', `${f(M.PB, 0)} W (membekalkan)`]] },
  enP: { text: "Kuasa pemanas: menurun selepas jam pertama.", facts: () => [['high', `${M.HI3} kW`], ['low', `${M.LO3} kW`]] },
  enArea: { text: "Luas di bawah p dari 0 hingga t: tenaga yang telah digunakan setakat ini.", facts: s => { const t = M.t3(s.c); return [['t', `${r(t)} h`], ['w', `${r(M.w3(t))} kWh`]]; } },
  enW: { text: "w(t) = ∫p dt. Kecerunannya ialah kuasa, lebih curam semasa pemanas pada tetapan tinggi.", facts: () => [['total', `${M.W3} kWh`], ["dalam joule", `${g(M.MJ3, 1)} MJ`]] },
  enNow: { text: "Saat semasa pada kedua-dua graf.", facts: s => { const t = M.t3(s.c); return [['t', `${r(t)} h`], ['p', `${r(M.p3(t), 1)} kW`], ['w', `${r(M.w3(t))} kWh`]]; } },
  srcInd: { text: "Sumber tak bersandar: nilainya ditetapkan oleh sumber itu sendiri.", facts: () => [["sumber voltan", `${M.VS4} V`], ["sumber arus", `${M.IS4} A`]] },
  srcDep: { text: "Sumber bersandar: nilainya gandaan voltan atau arus di tempat lain.", facts: () => [['μ', `${M.DEP4.mu} V/V`], ['r', `${M.DEP4.r} Ω`], ['g', `${M.DEP4.g} S`], ['β', `${M.DEP4.beta} A/A`]] },
  srcVline: { text: "v = 6 V untuk setiap arus: cirian sumber voltan.", facts: s => { const [i] = M.vsOp(M.load4(s.c)); return [['load', `${r(M.load4(s.c))} Ω`], ['i', `${r(i)} A`]]; } },
  srcIline: { text: "i = 2 A untuk setiap voltan: cirian sumber arus.", facts: s => { const [, v] = M.isOp(M.load4(s.c)); return [['load', `${r(M.load4(s.c))} Ω`], ['v', `${r(v)} V`]]; } },
  srcLoad: { text: "Garis perintang, v = Ri. Litar berada di tempat ia bersilang dengan garis sumber.", facts: s => { const R = M.load4(s.c); return [['R', `${r(R)} Ω`], ["dengan 6 V", `${r(M.VS4 / R)} A`], ["dengan 2 A", `${r(M.IS4 * R)} V`]]; } },
  ohm2: { text: "Garis paling curam: arus paling banyak bagi voltan tertentu.", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 2)} A`]]; } },
  ohm4: { text: "i = v/4: suku ampere bagi setiap volt.", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 4)} A`], ['p', `${r(v * v / 4)} W`]]; } },
  ohm8: { text: "Garis paling landai: rintangan paling besar.", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 8)} A`]]; } },
  balSrc: { text: "Sumber membekalkan kuasa yang digunakan oleh kedua-dua perintang.", facts: () => [["i keluar dari +", `${M.IS6} A`], ["p (diserap)", `${f(M.PS6, 0)} W`]] },
  balR1: { text: "12 V merentasi 4 Ω.", facts: () => [['i', `${M.I61} A`], ['p', `${M.P61} W`]] },
  balR2: { text: "12 V merentasi 6 Ω.", facts: () => [['i', `${M.I62} A`], ['p', `${M.P62} W`]] },
  balWires: { text: "Setiap wayar ialah satu nod: semua yang disambung dengan wayar unggul berada pada satu voltan.", facts: () => [["voltan nod", `${M.BAL.V} V`]] },
  balBars: { text: "Kuasa yang diserap oleh setiap unsur. Palang sumber negatif: ia membekalkan.", facts: () => [['source', `${f(M.PS6, 0)} W`], [`${M.BAL.R1} Ω`, `${M.P61} W`], [`${M.BAL.R2} Ω`, `${M.P62} W`], ['sum', "0 W"]] },
};

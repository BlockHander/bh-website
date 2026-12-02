// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { INV, SUM, NON, DIF } = M;
const bits = n => M.bitsOf(n).slice().reverse().join('');

export const PAGES = [
  {
    kicker: "Bab 5", title: "Penguat operasional", sub: "op amp ideal dan rangkaian-rangkaian yang dibangun darinya",
    body: `
      <p class="lede">Penguat operasional adalah chip dengan dua masukan dan satu keluaran yang menguatkan <i>selisih</i> kedua masukannya dengan faktor yang sangat besar. Sendirian, ia hampir tidak berguna. Dibungkus beberapa resistor yang mengembalikan sebagian keluaran ke masukan, ia menjadi penguat yang penguatannya ditentukan oleh resistor saja.</p>
      <p>Gambar ini adalah contoh yang paling umum, <b>penguat pembalik</b>: dengan resistor ${INV.Rs} kΩ dan ${INV.Rf} kΩ, keluarannya adalah masukan dikalikan ${g(M.G_INV)}, tepat, berapa pun penguatan chip itu sendiri.</p>
      <p>Namanya berasal dari komputer analog tahun 1940-an, tempat penguat-penguat ini melakukan <i>operasi</i> matematika: menjumlah, mengurang, menskalakan, mengintegralkan. Bab ini membahas:</p>
      <ul class="rules">
        <li>op amp itu sendiri dan kurva alihnya;</li>
        <li><b>op amp ideal</b> dan dua aturan yang memudahkan analisis;</li>
        <li>penguat <b>pembalik</b>, <b>penjumlah</b>, <b>tak membalik</b>, dan <b>selisih</b>;</li>
        <li>tempat model ideal gagal: <b>saturasi</b> dan penguatan terbatas.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opWaves', look: {}, scene: 'open',
    fig: "Penguat pembalik",
  },
  {
    kicker: '5.1', title: "Op amp", sub: "penguatan sangat besar di antara dua rel",
    body: `
      <p class="lede">Op amp memiliki <b>masukan pembalik</b> (−), <b>masukan tak membalik</b> (+), dan satu keluaran, ditambah dua terminal catu daya, di sini ±${M.VCC} V. Dalam batasnya, keluarannya adalah</p>
      <div class="eq">${tex(String.raw`v_o = A\,(v_+ - v_-) = A\,v_d`)}</div>
      <p>dengan <i>A</i>, yaitu <b>penguatan lingkar terbuka</b>, sangat besar: sekitar ${tex.inline(String.raw`2\times10^{5}`)} untuk op amp serba guna. Hambatan masukannya juga sangat besar (megaohm sampai teraohm) dan hambatan keluarannya kecil (puluhan ohm).</p>
      <p>Keluaran tidak bisa melampaui catu daya. Grafik memplot <i>v<sub>o</sub></i> terhadap selisih masukan <i>v<sub>d</sub></i>, dalam <b>mikrovolt</b>. Op amp hanya linear selama |<i>v<sub>d</sub></i>| &lt; ${M.VCC}/${tex.inline(String.raw`(2\times10^5)`)} = ${g(M.VD_LIN * 1e6)} µV. Di luar jendela itu ia <b>saturasi</b> pada salah satu rel (op amp nyata berhenti sedikit sebelum rel).</p>
      <p>Enam puluh mikrovolt lebih kecil daripada derau di sebagian besar rangkaian. Dipakai sendirian (<b>lingkar terbuka</b>), op amp hanya melompat dari satu rel ke rel lainnya: sebuah komparator. Karena itu setiap rangkaian op amp linear memakai <b>umpan balik negatif</b>, jalur dari keluaran kembali ke masukan −, yang menjaga <i>v<sub>d</sub></i> tetap dalam jendela kecil itu secara otomatis.</p>`,
    cam: cam('opamp', 25, { az: 6, dx: -0.2 }), lit: 'oaCurve', look: {}, scene: 'opamp',
    fig: "Simbol dan kurva alih",
  },
  {
    kicker: '5.2', title: "Op amp ideal", sub: "dua aturan",
    body: `
      <p class="lede"><b>Op amp ideal</b> mengambil nilai batas: penguatan tak hingga, hambatan masukan tak hingga, hambatan keluaran nol. Dua aturan mengikutinya, dan keduanya hampir seluruh analisis op amp.</p>
      <ol class="rules">
        <li><b>Tidak ada arus yang mengalir ke kedua masukan:</b> <i>i</i><sub>+</sub> = <i>i</i><sub>−</sub> = 0.</li>
        <li><b>Dengan umpan balik negatif, kedua masukan berada pada tegangan yang sama:</b> <i>v</i><sub>+</sub> = <i>v</i><sub>−</sub>. Keluaran melakukan apa pun yang diperlukan agar ini terjadi. (Keluaran terhingga dengan penguatan tak hingga memerlukan <i>v<sub>d</sub></i> = 0.) Inilah <b>hubungan singkat maya</b>: kedua masukan berada pada satu tegangan, padahal tidak ada arus yang lewat di antaranya.</li>
      </ol>
      <p>Gambar ini adalah rangkaian umpan balik paling sederhana, <b>pengikut tegangan</b>. Keluaran dihubungkan ke masukan −, sehingga <i>v</i><sub>−</sub> = <i>v<sub>o</sub></i>; sumber menggerakkan masukan +, sehingga <i>v</i><sub>+</sub> = <i>v<sub>s</sub></i>. Aturan 2 memberi <i>v<sub>o</sub></i> = <i>v<sub>s</sub></i>: penguatan 1.</p>
      <p>Penguatan 1 terdengar sia-sia, tetapi menurut aturan 1 pengikut <b>tidak menarik arus</b> dari sumber, sementara keluarannya bisa menyuplai apa pun yang dibutuhkan beban. Ia adalah <b>penyangga</b> (buffer): menyalin tegangan dari sumber yang tidak bisa menyuplai arus (sensor, pembagi) ke beban yang membutuhkannya, tanpa membebani sumber.</p>
      <p>Metode untuk setiap rangkaian pada halaman-halaman berikutnya: terapkan aturan 2 untuk mencari tegangan masukan, terapkan aturan 1 dengan KCL di masukan −, lalu selesaikan untuk <i>v<sub>o</sub></i>.</p>`,
    cam: cam('ideal', 15, { az: -6 }), lit: 'idShort', look: {}, scene: 'ideal',
    fig: "Pengikut tegangan dan dua aturan",
  },
  {
    kicker: '5.3', title: "Penguat pembalik", sub: "v_o = −(R_f/R_s)v_s",
    body: `
      <p class="lede">Masukan melewati <i>R<sub>s</sub></i> ke masukan −; <i>R<sub>f</sub></i> mengembalikan keluaran ke sana; masukan + di-ground-kan.</p>
      <p>Menurut aturan 2, <i>v</i><sub>−</sub> = <i>v</i><sub>+</sub> = 0: masukan − adalah <b>ground maya</b> (merah), pada 0 V tanpa terhubung ke ground. Menurut aturan 1, seluruh arus yang melalui <i>R<sub>s</sub></i> berlanjut melalui <i>R<sub>f</sub></i>. KCL di masukan −:</p>
      <div class="eq">${tex(String.raw`\frac{v_s - 0}{R_s} = \frac{0 - v_o}{R_f} \quad\Rightarrow\quad v_o = -\frac{R_f}{R_s}\,v_s`)}</div>
      <p>Dengan <i>R<sub>s</sub></i> = ${INV.Rs} kΩ dan <i>R<sub>f</sub></i> = ${INV.Rf} kΩ penguatannya <b>${g(M.G_INV)}</b>: sinus ${M.IN_AMP} V masuk menjadi sinus ${g(Math.abs(M.G_INV) * M.IN_AMP)} V keluar, terbalik. Penguatan apa pun bisa didapat dengan memilih dua resistor, dan tidak bergantung pada penguatan op amp itu sendiri (selama besar).</p>
      <p>Sumber melihat <b>hambatan masukan</b> sebesar <i>R<sub>s</sub></i> = ${M.R_IN_INV} kΩ, karena salah satu ujung <i>R<sub>s</sub></i> berada pada ground maya. Itulah kelemahan penguat pembalik: ia membebani sumbernya. Namun keluarannya bisa menggerakkan beban apa pun (dalam batas arus op amp) tanpa mengubah penguatan.</p>`,
    cam: cam('inverting', 25, { az: 6, dx: -0.2 }), lit: 'ivGround', look: {}, scene: 'inverting',
    fig: "Penguatan −5, ditentukan oleh dua resistor",
  },
  {
    kicker: '5.4', title: "Penguat penjumlah", sub: "menjumlahkan tegangan dengan bobot",
    body: `
      <p class="lede">Beri ground maya beberapa resistor masukan. Arus tiap masukan, <i>v<sub>k</sub></i>/<i>R<sub>k</sub></i>, mengalir ke simpul itu secara independen (simpul ditahan pada 0 V, sehingga masukan-masukan tidak saling memengaruhi), dan seluruhnya keluar melalui <i>R<sub>f</sub></i>:</p>
      <div class="eq">${tex(String.raw`v_o = -\left(\frac{R_f}{R_1}v_1 + \frac{R_f}{R_2}v_2 + \frac{R_f}{R_3}v_3\right)`)}</div>
      <p>Gambar ini memakainya sebagai <b>konverter digital-ke-analog 3 bit</b>. Tiap masukan adalah satu bit, 0 V atau 1 V, melalui ${SUM.R[0]}, ${SUM.R[1]}, dan ${SUM.R[2]} kΩ, dengan <i>R<sub>f</sub></i> = ${SUM.Rf} kΩ, sehingga bobotnya ${M.W.map(w => g(w)).join(', ')}: tiap bit bernilai dua kali bit sebelumnya, seperti dalam biner.</p>
      <p>Untuk kode ${bits(M.EX4)} (5):</p>
      <div class="eq">${tex(String.raw`v_o = -\left(\tfrac{${SUM.Rf}}{${SUM.R[2]}}(1) + \tfrac{${SUM.Rf}}{${SUM.R[1]}}(0) + \tfrac{${SUM.Rf}}{${SUM.R[0]}}(1)\right) = ${g(M.CODES[M.EX4]).replace('−', '-')}\ \text{V}`)}</div>
      ${rows(['code', ...Array.from({ length: 8 }, (_, n) => bits(n))], [["<i>v<sub>o</sub></i> (V)", ...M.CODES.map(v => g(v))]])}
      <p>Delapan kode, delapan keluaran dengan jarak sama, terpisah ${g(-M.CODES[1])} V. Konverter nyata memakai lebih banyak bit (dan biasanya tangga resistor yang sama, yang lebih mudah dibuat dengan akurat), tetapi gagasannya sama dengan ini. Dengan semua bobot sama, rangkaian yang sama adalah <b>mixer audio</b>.</p>`,
    cam: cam('summing', 25, { az: -6, dx: -0.2 }), lit: 'suSteps', look: {}, scene: 'summing',
    fig: "Konverter 3 bit",
  },
  {
    kicker: '5.5', title: "Penguat tak membalik", sub: "v_o = (1 + R_f/R_s)v_s",
    body: `
      <p class="lede">Tukar perannya: masukan menggerakkan terminal + secara langsung, dan pembagi umpan balik <i>R<sub>f</sub></i>, <i>R<sub>s</sub></i> terentang dari keluaran ke ground, dengan masukan − di tengahnya.</p>
      <p>Menurut aturan 2, <i>v</i><sub>−</sub> = <i>v</i><sub>+</sub> = <i>v<sub>s</sub></i>. Menurut aturan 1, pembagi tidak membawa arus lain, sehingga <i>v</i><sub>−</sub> adalah keluaran pembagi:</p>
      <div class="eq">${tex(String.raw`v_s = \frac{R_s}{R_s + R_f}\,v_o \quad\Rightarrow\quad v_o = \left(1 + \frac{R_f}{R_s}\right)v_s`)}</div>
      <p>Dengan <i>R<sub>s</sub></i> = ${NON.Rs} kΩ dan <i>R<sub>f</sub></i> = ${NON.Rf} kΩ penguatannya <b>${g(M.G_NON)}</b>, dan keluarannya <b>sefase</b> dengan masukan. Penguatannya paling kecil 1; dengan <i>R<sub>f</sub></i> = 0 (atau <i>R<sub>s</sub></i> dilepas) nilainya tepat 1, yaitu pengikut tegangan pada 5.2.</p>
      <p>Keunggulan besar dibandingkan penguat pembalik: sumber hanya terhubung ke masukan +, yang tidak menarik arus, sehingga <b>hambatan masukannya tak hingga</b> (dalam praktik, sangat besar). Penguat tak membalik menguatkan sumber lemah tanpa membebaninya.</p>
      ${rows(['', 'inverting', 'non-inverting'], [['gain', "−<i>R<sub>f</sub></i>/<i>R<sub>s</sub></i>", "1 + <i>R<sub>f</sub></i>/<i>R<sub>s</sub></i>"], ['phase', 'inverted', "sefase"], ["hambatan masukan", "<i>R<sub>s</sub></i>", '∞']])}`,
    cam: cam('noninv', 25, { az: 6, dx: -0.2 }), lit: 'niWaves', look: {}, scene: 'noninv',
    fig: "Penguatan 4, sefase",
  },
  {
    kicker: '5.6', title: "Penguat selisih", sub: "menguatkan v₂ − v₁, mengabaikan yang sama pada keduanya",
    body: `
      <p class="lede">Berikan satu masukan ke tiap terminal melalui pembagi yang serasi dan op amp menguatkan selisihnya. Dengan <i>R</i><sub>1</sub> di sisi −, <i>R</i><sub>2</sub> sebagai umpan baliknya, dan <i>R</i><sub>3</sub>, <i>R</i><sub>4</sub> sebagai pembagi di sisi +, superposisi memberi</p>
      <div class="eq">${tex(String.raw`v_o = \frac{R_4}{R_3 + R_4}\cdot\frac{R_1 + R_2}{R_1}\,v_2 - \frac{R_2}{R_1}\,v_1 \;\xrightarrow{\;R_2/R_1 = R_4/R_3\;}\; \frac{R_2}{R_1}(v_2 - v_1)`)}</div>
      <p>Dengan <i>R</i><sub>1</sub> = <i>R</i><sub>3</sub> = ${DIF.R1} kΩ dan <i>R</i><sub>2</sub> = <i>R</i><sub>4</sub> = ${DIF.R2} kΩ, penguatannya ${DIF.R2 / DIF.R1}. Masukan ${DIF.v1} V dan ${DIF.v2} V memberi ${DIF.R2 / DIF.R1}(${DIF.v2} − ${DIF.v1}) = <b>${g(M.DIF_OUT)} V</b>.</p>
      <p>Apa yang sama pada kedua masukan, tegangan <b>mode bersama</b>-nya, ditolak: ${g(5)} V pada kedua masukan menghasilkan ${g(M.DIF_CM)} V keluaran. Pada gambar, dua masukan biru bergeser naik turun bersama sementara selisih kecilnya berosilasi; keluaran merah hanya mengikuti selisihnya.</p>
      <p>Begitulah sinyal kecil sensor diambil dari derau yang ditangkap pada kedua kabelnya, seperti pada elektrokardiogram atau jembatan pengukur regangan. Penolakan ini bergantung pada kesesuaian rasio resistor; <b>penguat instrumentasi</b> terpadu mengemas resistor yang serasi dengan penyangga pada tiap masukan.</p>`,
    cam: cam('difference', 25, { az: -6, dx: -0.2 }), lit: 'dfWaves', look: {}, scene: 'difference',
    fig: "Penguat selisih",
  },
  {
    kicker: '5.7', title: "Saturasi dan penguatan terhingga", sub: "tempat model ideal berakhir",
    body: `
      <p class="lede">Aturan ideal hanya berlaku selama keluaran tetap di antara rel. Minta penguat berpenguatan ${g(M.G_INV)} untuk memberi lebih dari ±${M.VCC} V dan ia tidak sanggup: keluarannya <b>terpotong</b> (clipping), mendatar pada rel.</p>
      <p>Pemotongan dimulai ketika amplitudo masukan mencapai ${M.VCC}/${g(Math.abs(M.G_INV))} = <b>${g(M.CLIP_AT)} V</b>. Pada gambar, masukan membesar melewati nilai itu lalu kembali; kurva abu-abu adalah yang diminta penguatan, kurva merah adalah yang diberikan op amp. Sinus yang terpotong kaya akan harmonik, yaitu bunyi kasar penguat gitar yang kelebihan beban.</p>
      <p>Model ideal juga mengasumsikan penguatan tak hingga. Dengan penguatan lingkar terbuka <i>A</i> yang terhingga, KCL di masukan − (kini tidak tepat 0 V) memberi</p>
      <div class="eq">${tex(String.raw`\frac{v_o}{v_s} = \frac{-R_f/R_s}{1 + (1 + R_f/R_s)/A}`)}</div>
      ${rows(["<i>A</i>", ...M.AS7.map(a => a >= 1e4 ? `${a / 1e4 >= 10 ? '2 × 10⁵' : '10⁴'}` : String(a))], [['gain', ...M.AS7.map(a => g(M.gFinite(a), 4))]])}
      <p>Dengan <i>A</i> yang lazim, galatnya hanya beberapa bagian per seratus ribu, lebih kecil daripada toleransi resistor. Itulah kesepakatan umpan balik negatif: menukar penguatan op amp yang sangat besar tetapi tidak presisi dengan penguatan lebih kecil yang ditentukan oleh komponen pasif yang presisi. Batas-batas lain (arus keluaran, slew rate, penguatan yang turun pada frekuensi tinggi) dibahas dalam mata kuliah elektronika.</p>`,
    cam: cam('saturation', 17, { az: 5 }), lit: 'saOut', look: {}, scene: 'saturation',
    fig: "Keluaran yang terpotong pada rel",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opAmp: { text: "Op amp dengan dua resistor: R_s dari masukan, R_f dari keluaran kembali ke masukan −.", facts: () => [['gain', `${g(M.G_INV)}`]] },
  opWaves: { text: "Biru: masukan. Merah: keluaran, lima kali lebih besar dan terbalik.", facts: () => [['in', `${M.IN_AMP} V puncak`], ['out', `${g(Math.abs(M.G_INV) * M.IN_AMP)} V puncak`]] },
  oaSymbol: { text: "Simbol op amp. Catu daya sering tidak digambar, tetapi merekalah yang menentukan batas keluaran.", facts: () => [['rails', `±${M.VCC} V`], ['A', '2 × 10⁵']] },
  oaCurve: { text: "v_o terhadap v_d. Linear hanya dalam jendela mikrovolt; datar pada rel di luarnya.", facts: s => { const v = M.vd1(s.c); return [['v_d', `${r(v * 1e6, 1)} µV`], ['v_o', `${r(M.vOut(v))} V`]]; } },
  idFollower: { text: "Keluaran dihubungkan kembali ke masukan −: umpan balik negatif, penguatan 1.", facts: () => [['v_o', 'v_s']] },
  idCurrent: { text: "Aturan 1: kedua masukan tidak menarik arus.", facts: () => [['i₊', '0'], ['i₋', '0']] },
  idShort: { text: "Aturan 2: dengan umpan balik negatif, kedua masukan berada pada tegangan yang sama.", facts: () => [["v₊ − v₋", '0']] },
  ivCircuit: { text: "Penguat pembalik.", facts: () => [['R_s', `${INV.Rs} kΩ`], ['R_f', `${INV.Rf} kΩ`], ['gain', `${g(M.G_INV)}`]] },
  ivGround: { text: "Masukan −: ditahan pada 0 V oleh umpan balik, meski tidak terhubung ke ground.", facts: () => [['v₋', "0 V"], ["hambatan masukan", `${M.R_IN_INV} kΩ`]] },
  ivWaves: { text: "Masukan dan keluaran terhadap waktu.", facts: s => { const t = s.c; return [['v_s', `${r(M.vsT(t))} V`], ['v_o', `${r(M.G_INV * M.vsT(t))} V`]]; } },
  suCircuit: { text: "Tiga masukan berbobot ke satu ground maya.", facts: () => [['weights', M.W.map(w => g(w)).join(', ')]] },
  suBits: { text: "Bit-bit, menghitung dari 000 sampai 111. Titik terisi adalah 1 V.", facts: s => [['code', bits(M.code(s.c))]] },
  suSteps: { text: "Keluaran untuk setiap kode: langkah yang sama besar.", facts: s => { const n = M.code(s.c); return [['code', bits(n)], ['v_o', `${g(M.CODES[n])} V`]]; } },
  niCircuit: { text: "Penguat tak membalik.", facts: () => [['R_s', `${NON.Rs} kΩ`], ['R_f', `${NON.Rf} kΩ`], ['gain', `${g(M.G_NON)}`]] },
  niWaves: { text: "Sefase, empat kali lebih besar.", facts: s => { const v = M.NON_IN * M.vsT(s.c); return [['v_s', `${r(v)} V`], ['v_o', `${r(M.G_NON * v)} V`]]; } },
  dfCircuit: { text: "Penguat selisih, dengan rasio yang serasi.", facts: () => [['gain', `${DIF.R2 / DIF.R1}`], ["mode bersama keluar", `${g(M.DIF_CM)} V`]] },
  dfWaves: { text: "Dua masukan yang bergeser bersama (biru) dan keluaran (merah), yang hanya mengikuti selisihnya.", facts: s => { const d = M.dd6(s.c); return [["v₂ − v₁", `${r(d, 3)} V`], ['v_o', `${r(DIF.R2 / DIF.R1 * d)} V`]]; } },
  saRails: { text: "Keluaran tidak bisa melewati tegangan catu.", facts: () => [['rails', `±${M.VCC} V`]] },
  saIdeal: { text: "Penguatan kali masukan: yang diprediksi model ideal.", facts: s => [["puncak masukan", `${r(M.amp7(s.c))} V`], ["diminta", `${r(Math.abs(M.G_INV) * M.amp7(s.c))} V`]] },
  saOut: { text: "Keluaran sebenarnya: terpotong begitu masukan melewati 2.4 V.", facts: s => { const a = M.amp7(s.c); return [["puncak masukan", `${r(a)} V`], ['clipping', a > M.CLIP_AT ? 'yes' : 'no']]; } },
};

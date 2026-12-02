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
    kicker: "Bab 5", title: "Penguat kendalian", sub: "op amp unggul dan litar yang dibina daripadanya",
    body: `
      <p class="lede">Penguat kendalian ialah cip dengan dua input dan satu output yang menguatkan <i>beza</i> antara inputnya dengan faktor yang amat besar. Dengan sendirinya ia hampir tidak berguna. Apabila dibalut dengan beberapa perintang yang menyuap sebahagian output kembali ke input, ia menjadi penguat yang gainnya ditetapkan oleh perintang sahaja.</p>
      <p>Rajah ialah contoh yang paling biasa, <b>penguat menyongsang</b>: dengan perintang ${INV.Rs} kΩ dan ${INV.Rf} kΩ, output ialah input didarab ${g(M.G_INV)}, tepat, walau apa pun gain cip itu sendiri.</p>
      <p>Namanya datang daripada komputer analog tahun 1940-an, tempat penguat ini melaksanakan <i>operasi</i> matematik: menambah, menolak, menskala, mengamir. Bab ini merangkumi:</p>
      <ul class="rules">
        <li>op amp itu sendiri dan lengkung pindahnya;</li>
        <li><b>op amp unggul</b> dan dua peraturan yang memudahkan analisis;</li>
        <li>penguat <b>menyongsang</b>, <b>penjumlah</b>, <b>tak menyongsang</b> dan <b>beza</b>;</li>
        <li>tempat model unggul gagal: <b>ketepuan</b> dan gain terhingga.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opWaves', look: {}, scene: 'open',
    fig: "Penguat menyongsang",
  },
  {
    kicker: '5.1', title: "Op amp", sub: "gain yang amat besar antara dua landasan bekalan",
    body: `
      <p class="lede">Op amp mempunyai <b>input menyongsang</b> (−), <b>input tak menyongsang</b> (+) dan satu output, serta dua terminal bekalan kuasa, di sini ±${M.VCC} V. Dalam had-hadnya, outputnya ialah</p>
      <div class="eq">${tex(String.raw`v_o = A\,(v_+ - v_-) = A\,v_d`)}</div>
      <p>dengan <i>A</i>, <b>gain gelung terbuka</b>, sangat besar: sekitar ${tex.inline(String.raw`2\times10^{5}`)} bagi op amp tujuan am. Rintangan inputnya juga sangat besar (megohm hingga teraohm) dan rintangan outputnya kecil (puluhan ohm).</p>
      <p>Output tidak boleh melebihi bekalan. Graf memplot <i>v<sub>o</sub></i> terhadap beza input <i>v<sub>d</sub></i>, dalam <b>mikrovolt</b>. Op amp hanya linear selagi |<i>v<sub>d</sub></i>| &lt; ${M.VCC}/${tex.inline(String.raw`(2\times10^5)`)} = ${g(M.VD_LIN * 1e6)} µV. Di luar tetingkap itu ia <b>tepu</b> pada satu landasan (op amp sebenar berhenti sedikit sebelum landasan).</p>
      <p>Enam puluh mikrovolt kurang daripada hingar dalam kebanyakan litar. Digunakan bersendirian (<b>gelung terbuka</b>), op amp hanya melonjak dari satu landasan ke landasan yang lain: pembanding. Maka setiap litar op amp linear menggunakan <b>suapbalik negatif</b>, laluan daripada output kembali ke input −, yang menahan <i>v<sub>d</sub></i> dalam tetingkap kecil itu secara automatik.</p>`,
    cam: cam('opamp', 25, { az: 6, dx: -0.2 }), lit: 'oaCurve', look: {}, scene: 'opamp',
    fig: "Simbol dan lengkung pindah",
  },
  {
    kicker: '5.2', title: "Op amp unggul", sub: "dua peraturan",
    body: `
      <p class="lede"><b>Op amp unggul</b> mengambil had-had: gain tak terhingga, rintangan input tak terhingga, rintangan output sifar. Dua peraturan menyusul, dan ia hampir keseluruhan analisis op amp.</p>
      <ol class="rules">
        <li><b>Tiada arus mengalir ke dalam mana-mana input:</b> <i>i</i><sub>+</sub> = <i>i</i><sub>−</sub> = 0.</li>
        <li><b>Dengan suapbalik negatif, kedua-dua input berada pada voltan yang sama:</b> <i>v</i><sub>+</sub> = <i>v</i><sub>−</sub>. Output melakukan apa sahaja yang perlu untuk mencapainya. (Output terhingga dengan gain tak terhingga memerlukan <i>v<sub>d</sub></i> = 0.) Ini ialah <b>litar pintas maya</b>: kedua-dua input berada pada satu voltan, walaupun tiada arus melaluinya.</li>
      </ol>
      <p>Rajah ialah litar suapbalik yang paling mudah, <b>pengikut voltan</b>. Output disambung kepada input −, maka <i>v</i><sub>−</sub> = <i>v<sub>o</sub></i>; sumber memacu input +, maka <i>v</i><sub>+</sub> = <i>v<sub>s</sub></i>. Peraturan 2 memberikan <i>v<sub>o</sub></i> = <i>v<sub>s</sub></i>: gain 1.</p>
      <p>Gain 1 kedengaran tidak bermakna, tetapi mengikut peraturan 1 pengikut itu <b>tidak menarik arus</b> daripada sumber, sementara outputnya boleh membekalkan apa sahaja yang diperlukan beban. Ia ialah <b>penimbal</b>: ia menyalin voltan daripada sumber yang tidak boleh membekalkan arus (penderia, pembahagi) kepada beban yang memerlukannya, tanpa membebankan sumber.</p>
      <p>Kaedah untuk setiap litar pada halaman berikutnya: gunakan peraturan 2 untuk mencari voltan input, gunakan peraturan 1 dengan KCL pada input −, dan selesaikan untuk <i>v<sub>o</sub></i>.</p>`,
    cam: cam('ideal', 15, { az: -6 }), lit: 'idShort', look: {}, scene: 'ideal',
    fig: "Pengikut voltan dan dua peraturan",
  },
  {
    kicker: '5.3', title: "Penguat menyongsang", sub: "v_o = −(R_f/R_s)v_s",
    body: `
      <p class="lede">Input melalui <i>R<sub>s</sub></i> ke input −; <i>R<sub>f</sub></i> menyuap output kembali kepadanya; input + dibumikan.</p>
      <p>Mengikut peraturan 2, <i>v</i><sub>−</sub> = <i>v</i><sub>+</sub> = 0: input − ialah <b>bumi maya</b> (merah), pada 0 V tanpa disambung ke bumi. Mengikut peraturan 1, semua arus melalui <i>R<sub>s</sub></i> diteruskan melalui <i>R<sub>f</sub></i>. KCL pada input −:</p>
      <div class="eq">${tex(String.raw`\frac{v_s - 0}{R_s} = \frac{0 - v_o}{R_f} \quad\Rightarrow\quad v_o = -\frac{R_f}{R_s}\,v_s`)}</div>
      <p>Dengan <i>R<sub>s</sub></i> = ${INV.Rs} kΩ dan <i>R<sub>f</sub></i> = ${INV.Rf} kΩ gainnya ialah <b>${g(M.G_INV)}</b>: sinus ${M.IN_AMP} V masuk menjadi sinus ${g(Math.abs(M.G_INV) * M.IN_AMP)} V keluar, terbalik. Sebarang gain boleh diperoleh dengan memilih dua perintang, dan ia tidak bergantung pada gain op amp itu sendiri (selagi gain itu besar).</p>
      <p>Sumber melihat <b>rintangan input</b> sebanyak <i>R<sub>s</sub></i> = ${M.R_IN_INV} kΩ, kerana satu hujung <i>R<sub>s</sub></i> berada pada bumi maya. Itulah kelemahan penguat menyongsang: ia membebankan sumbernya. Walau bagaimanapun, outputnya boleh memacu sebarang beban (dalam had arus op amp) tanpa gain berubah.</p>`,
    cam: cam('inverting', 25, { az: 6, dx: -0.2 }), lit: 'ivGround', look: {}, scene: 'inverting',
    fig: "Gain −5, ditetapkan oleh dua perintang",
  },
  {
    kicker: '5.4', title: "Penguat penjumlah", sub: "menambah voltan dengan pemberat",
    body: `
      <p class="lede">Beri bumi maya beberapa perintang input. Arus setiap input, <i>v<sub>k</sub></i>/<i>R<sub>k</sub></i>, mengalir ke nod secara bebas (nod ditahan pada 0 V, maka input tidak saling mempengaruhi), dan semuanya meninggalkan melalui <i>R<sub>f</sub></i>:</p>
      <div class="eq">${tex(String.raw`v_o = -\left(\frac{R_f}{R_1}v_1 + \frac{R_f}{R_2}v_2 + \frac{R_f}{R_3}v_3\right)`)}</div>
      <p>Rajah menggunakannya sebagai <b>penukar digital-ke-analog 3 bit</b>. Setiap input ialah satu bit, 0 V atau 1 V, melalui ${SUM.R[0]}, ${SUM.R[1]} dan ${SUM.R[2]} kΩ, dengan <i>R<sub>f</sub></i> = ${SUM.Rf} kΩ, maka pemberatnya ialah ${M.W.map(w => g(w)).join(', ')}: setiap bit mengira dua kali ganda bit sebelumnya, seperti dalam binari.</p>
      <p>Bagi kod ${bits(M.EX4)} (5):</p>
      <div class="eq">${tex(String.raw`v_o = -\left(\tfrac{${SUM.Rf}}{${SUM.R[2]}}(1) + \tfrac{${SUM.Rf}}{${SUM.R[1]}}(0) + \tfrac{${SUM.Rf}}{${SUM.R[0]}}(1)\right) = ${g(M.CODES[M.EX4]).replace('−', '-')}\ \text{V}`)}</div>
      ${rows(['code', ...Array.from({ length: 8 }, (_, n) => bits(n))], [["<i>v<sub>o</sub></i> (V)", ...M.CODES.map(v => g(v))]])}
      <p>Lapan kod, lapan output berjarak sama, ${g(-M.CODES[1])} V antara satu sama lain. Penukar sebenar menggunakan lebih banyak bit (dan biasanya tangga perintang yang sama, yang lebih mudah dibuat dengan tepat), tetapi idea asasnya ialah yang ini. Apabila semua pemberat sama, litar yang sama ialah <b>pengadun audio</b>.</p>`,
    cam: cam('summing', 25, { az: -6, dx: -0.2 }), lit: 'suSteps', look: {}, scene: 'summing',
    fig: "Penukar 3 bit",
  },
  {
    kicker: '5.5', title: "Penguat tak menyongsang", sub: "v_o = (1 + R_f/R_s)v_s",
    body: `
      <p class="lede">Tukar peranan: input memacu terminal + secara terus, dan pembahagi suapbalik <i>R<sub>f</sub></i>, <i>R<sub>s</sub></i> pergi dari output ke bumi, dengan input − di tengahnya.</p>
      <p>Mengikut peraturan 2, <i>v</i><sub>−</sub> = <i>v</i><sub>+</sub> = <i>v<sub>s</sub></i>. Mengikut peraturan 1, pembahagi tidak membawa arus lain, maka <i>v</i><sub>−</sub> ialah output pembahagi:</p>
      <div class="eq">${tex(String.raw`v_s = \frac{R_s}{R_s + R_f}\,v_o \quad\Rightarrow\quad v_o = \left(1 + \frac{R_f}{R_s}\right)v_s`)}</div>
      <p>Dengan <i>R<sub>s</sub></i> = ${NON.Rs} kΩ dan <i>R<sub>f</sub></i> = ${NON.Rf} kΩ gainnya ialah <b>${g(M.G_NON)}</b>, dan output <b>sefasa</b> dengan input. Gainnya sekurang-kurangnya 1; dengan <i>R<sub>f</sub></i> = 0 (atau <i>R<sub>s</sub></i> dibuang) ia tepat 1, iaitu pengikut voltan dalam 5.2.</p>
      <p>Kelebihan besar berbanding penguat menyongsang: sumber hanya disambung ke input +, yang tidak menarik arus, maka <b>rintangan input tak terhingga</b> (dalam praktik, amat besar). Penguat tak menyongsang menguatkan sumber yang lemah tanpa membebankannya.</p>
      ${rows(['', 'inverting', 'non-inverting'], [['gain', "−<i>R<sub>f</sub></i>/<i>R<sub>s</sub></i>", "1 + <i>R<sub>f</sub></i>/<i>R<sub>s</sub></i>"], ['phase', 'inverted', "sefasa"], ["rintangan input", "<i>R<sub>s</sub></i>", '∞']])}`,
    cam: cam('noninv', 25, { az: 6, dx: -0.2 }), lit: 'niWaves', look: {}, scene: 'noninv',
    fig: "Gain 4, sefasa",
  },
  {
    kicker: '5.6', title: "Penguat beza", sub: "menguatkan v₂ − v₁, mengabaikan apa yang dikongsi",
    body: `
      <p class="lede">Suapkan satu input ke setiap terminal melalui pembahagi yang sepadan dan op amp menguatkan bezanya. Dengan <i>R</i><sub>1</sub> di sebelah −, <i>R</i><sub>2</sub> suapbaliknya, dan <i>R</i><sub>3</sub>, <i>R</i><sub>4</sub> pembahagi di sebelah +, superposisi memberikan</p>
      <div class="eq">${tex(String.raw`v_o = \frac{R_4}{R_3 + R_4}\cdot\frac{R_1 + R_2}{R_1}\,v_2 - \frac{R_2}{R_1}\,v_1 \;\xrightarrow{\;R_2/R_1 = R_4/R_3\;}\; \frac{R_2}{R_1}(v_2 - v_1)`)}</div>
      <p>Dengan <i>R</i><sub>1</sub> = <i>R</i><sub>3</sub> = ${DIF.R1} kΩ dan <i>R</i><sub>2</sub> = <i>R</i><sub>4</sub> = ${DIF.R2} kΩ, gainnya ialah ${DIF.R2 / DIF.R1}. Input ${DIF.v1} V dan ${DIF.v2} V memberikan ${DIF.R2 / DIF.R1}(${DIF.v2} − ${DIF.v1}) = <b>${g(M.DIF_OUT)} V</b>.</p>
      <p>Apa yang sama pada kedua-dua input, voltan <b>mod sepunya</b>nya, ditolak: ${g(5)} V pada kedua-dua input memberikan ${g(M.DIF_CM)} V keluar. Dalam rajah dua input biru hanyut naik dan turun bersama sementara beza kecilnya berayun; output merah hanya mengikut beza itu.</p>
      <p>Begitulah isyarat kecil penderia diasingkan daripada hingar yang dikesan pada kedua-dua dawainya, seperti dalam elektrokardiogram atau jambatan tolok terikan. Penolakan itu bergantung pada nisbah perintang yang sepadan; <b>penguat instrumentasi</b> bersepadu membungkus perintang sepadan dengan penimbal pada setiap input.</p>`,
    cam: cam('difference', 25, { az: -6, dx: -0.2 }), lit: 'dfWaves', look: {}, scene: 'difference',
    fig: "Penguat beza",
  },
  {
    kicker: '5.7', title: "Ketepuan dan gain terhingga", sub: "tempat model unggul berakhir",
    body: `
      <p class="lede">Peraturan unggul hanya berlaku selagi output kekal antara landasan bekalan. Minta penguat gain ${g(M.G_INV)} memberikan lebih daripada ±${M.VCC} V dan ia tidak mampu: output <b>terpangkas</b>, mendatar pada landasan bekalan.</p>
      <p>Pemangkasan bermula apabila amplitud input mencapai ${M.VCC}/${g(Math.abs(M.G_INV))} = <b>${g(M.CLIP_AT)} V</b>. Dalam rajah input membesar melepasi nilai itu dan kembali; lengkung kelabu ialah apa yang diminta gain, yang merah ialah apa yang diberikan op amp. Sinus yang terpangkas kaya dengan harmonik, iaitu bunyi kasar penguat gitar yang dipacu berlebihan.</p>
      <p>Model unggul juga menganggap gain tak terhingga. Dengan gain gelung terbuka <i>A</i> yang terhingga, KCL pada input − (kini tidak tepat 0 V) memberikan</p>
      <div class="eq">${tex(String.raw`\frac{v_o}{v_s} = \frac{-R_f/R_s}{1 + (1 + R_f/R_s)/A}`)}</div>
      ${rows(["<i>A</i>", ...M.AS7.map(a => a >= 1e4 ? `${a / 1e4 >= 10 ? '2 × 10⁵' : '10⁴'}` : String(a))], [['gain', ...M.AS7.map(a => g(M.gFinite(a), 4))]])}
      <p>Dengan <i>A</i> yang lazim, ralatnya beberapa bahagian per seratus ribu, lebih kecil daripada toleransi perintang. Itulah tukar ganti suapbalik negatif: menukar gain op amp yang besar dan tidak tepat dengan gain lebih kecil yang ditetapkan oleh komponen pasif yang tepat. Had lain (arus output, kadar pusing, gain jatuh pada frekuensi tinggi) dibincangkan dalam kursus elektronik.</p>`,
    cam: cam('saturation', 17, { az: 5 }), lit: 'saOut', look: {}, scene: 'saturation',
    fig: "Output terpangkas pada landasan bekalan",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opAmp: { text: "Op amp dengan dua perintang: R_s dari input, R_f dari output kembali ke input −.", facts: () => [['gain', `${g(M.G_INV)}`]] },
  opWaves: { text: "Biru: input. Merah: output, lima kali lebih besar dan disongsangkan.", facts: () => [['in', `${M.IN_AMP} V puncak`], ['out', `${g(Math.abs(M.G_INV) * M.IN_AMP)} V puncak`]] },
  oaSymbol: { text: "Simbol op amp. Bekalan sering ditinggalkan daripada lukisan, tetapi ia menetapkan had output.", facts: () => [['rails', `±${M.VCC} V`], ['A', '2 × 10⁵']] },
  oaCurve: { text: "v_o terhadap v_d. Linear hanya dalam tetingkap mikrovolt; mendatar pada landasan bekalan di luarnya.", facts: s => { const v = M.vd1(s.c); return [['v_d', `${r(v * 1e6, 1)} µV`], ['v_o', `${r(M.vOut(v))} V`]]; } },
  idFollower: { text: "Output disambung kembali ke input −: suapbalik negatif, gain 1.", facts: () => [['v_o', 'v_s']] },
  idCurrent: { text: "Peraturan 1: input tidak menarik arus.", facts: () => [['i₊', '0'], ['i₋', '0']] },
  idShort: { text: "Peraturan 2: dengan suapbalik negatif kedua-dua input berada pada voltan yang sama.", facts: () => [["v₊ − v₋", '0']] },
  ivCircuit: { text: "Penguat menyongsang.", facts: () => [['R_s', `${INV.Rs} kΩ`], ['R_f', `${INV.Rf} kΩ`], ['gain', `${g(M.G_INV)}`]] },
  ivGround: { text: "Input −: ditahan pada 0 V oleh suapbalik, walaupun tidak disambung ke bumi.", facts: () => [['v₋', "0 V"], ["rintangan input", `${M.R_IN_INV} kΩ`]] },
  ivWaves: { text: "Input dan output terhadap masa.", facts: s => { const t = s.c; return [['v_s', `${r(M.vsT(t))} V`], ['v_o', `${r(M.G_INV * M.vsT(t))} V`]]; } },
  suCircuit: { text: "Tiga input berpemberat ke dalam satu bumi maya.", facts: () => [['weights', M.W.map(w => g(w)).join(', ')]] },
  suBits: { text: "Bit, mengira daripada 000 hingga 111. Titik berisi ialah 1 V.", facts: s => [['code', bits(M.code(s.c))]] },
  suSteps: { text: "Output bagi setiap kod: langkah sama.", facts: s => { const n = M.code(s.c); return [['code', bits(n)], ['v_o', `${g(M.CODES[n])} V`]]; } },
  niCircuit: { text: "Penguat tak menyongsang.", facts: () => [['R_s', `${NON.Rs} kΩ`], ['R_f', `${NON.Rf} kΩ`], ['gain', `${g(M.G_NON)}`]] },
  niWaves: { text: "Sefasa, empat kali lebih besar.", facts: s => { const v = M.NON_IN * M.vsT(s.c); return [['v_s', `${r(v)} V`], ['v_o', `${r(M.G_NON * v)} V`]]; } },
  dfCircuit: { text: "Penguat beza, dengan nisbah yang sepadan.", facts: () => [['gain', `${DIF.R2 / DIF.R1}`], ["output mod sepunya", `${g(M.DIF_CM)} V`]] },
  dfWaves: { text: "Dua input hanyut bersama (biru) dan output (merah), yang hanya mengikut bezanya.", facts: s => { const d = M.dd6(s.c); return [["v₂ − v₁", `${r(d, 3)} V`], ['v_o', `${r(DIF.R2 / DIF.R1 * d)} V`]]; } },
  saRails: { text: "Output tidak boleh melepasi voltan bekalan.", facts: () => [['rails', `±${M.VCC} V`]] },
  saIdeal: { text: "Gain darab input: apa yang diramalkan oleh model unggul.", facts: s => [["puncak input", `${r(M.amp7(s.c))} V`], ["diminta", `${r(Math.abs(M.G_INV) * M.amp7(s.c))} V`]] },
  saOut: { text: "Output sebenar: terpangkas apabila input melepasi 2.4 V.", facts: s => { const a = M.amp7(s.c); return [["puncak input", `${r(a)} V`], ['clipping', a > M.CLIP_AT ? 'yes' : 'no']]; } },
};

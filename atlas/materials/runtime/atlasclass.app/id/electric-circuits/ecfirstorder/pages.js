// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { CAP, IND, RC, RL, ST, SQ } = M;
const [PA, PB] = M.PAIR;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Rangkaian orde pertama", sub: "kapasitor, induktor, dan fungsi eksponensial",
    body: `
      <p class="lede">Resistor merespons seketika: ubah tegangannya, arusnya langsung berubah. Kapasitor dan induktor tidak. Kapasitor menyimpan energi dalam medan listrik dan induktor dalam medan magnet, dan energi yang tersimpan tidak bisa berubah dalam waktu nol. Jadi ketika sakelar dihubungkan, rangkaian yang memuat salah satunya butuh waktu untuk mencapai keadaan tunak, dan caranya selalu berupa kurva yang sama: eksponensial.</p>
      <p>Gambar ini menutup sakelar yang menghubungkan ${ST.Vs} V, melalui ${ST.R / 1e3} kΩ, ke kapasitor ${ST.C * 1e6} µF yang menyimpan ${ST.V0} V. Tegangan kapasitor naik menuju ${ST.Vs} V, cepat pada awalnya lalu makin lambat, dan berada dalam 5% dari nilai akhirnya setelah ${g(3 * M.TAU_ST)} ms.</p>
      <p>Rangkaian dengan satu kapasitor atau satu induktor (setelah menggabungkan yang bisa digabungkan) dijelaskan oleh persamaan diferensial orde pertama: <b>rangkaian orde pertama</b>. Bab ini membahas:</p>
      <ul class="rules">
        <li><b>kapasitor</b> dan <b>induktor</b>, serta rangkaian seri dan paralelnya;</li>
        <li><b>respons alami</b> rangkaian RC dan RL, dan <b>konstanta waktu</b>;</li>
        <li><b>respons langkah</b>, dan jalan pintas yang menyelesaikan rangkaian orde pertama apa pun;</li>
        <li>kapasitor yang diberi <b>gelombang persegi</b>.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opCurve', look: {}, scene: 'open',
    fig: "Kapasitor yang diisi melalui resistor",
  },
  {
    kicker: '6.1', title: "Kapasitor", sub: "i = C dv/dt",
    body: `
      <p class="lede">Kapasitor adalah dua penghantar yang dipisahkan oleh isolator. Tegangan <i>v</i> di antara keduanya menaruh muatan +<i>q</i> pada satu pelat dan −<i>q</i> pada pelat lainnya, secara sebanding: <i>q</i> = <i>Cv</i>. Konstanta <i>C</i> adalah <b>kapasitansi</b>, dalam farad (F); nilai praktisnya berkisar dari pikofarad sampai milifarad.</p>
      <p>Arus adalah laju datangnya muatan, sehingga dengan menurunkan <i>q</i> = <i>Cv</i>:</p>
      <div class="eq">${tex(String.raw`i = C\,\frac{dv}{dt}`)}</div>
      <p>Pada gambar, sebuah sumber menggerakkan ${CAP.C * 1e6} µF dengan tegangan yang naik secara linear dari 0 ke ${CAP.Vp} V dalam ${CAP.T / 2} ms lalu turun kembali. Saat naik, <i>dv</i>/<i>dt</i> = ${CAP.Vp} V / ${CAP.T / 2} ms = ${g(CAP.Vp / (CAP.T / 2 / 1000))} V/s, sehingga <i>i</i> = ${tex.inline(String.raw`10^{-6}`)} × ${g(CAP.Vp / (CAP.T / 2 / 1000))} = ${g(M.CAP_I)} mA; saat turun, arusnya −${g(M.CAP_I)} mA. Arus bergantung pada seberapa cepat tegangan <i>berubah</i>, bukan pada tegangannya sendiri.</p>
      <p>Tiga konsekuensi:</p>
      <ul class="rules">
        <li>Tegangan konstan berarti tidak ada arus: <b>pada DC tunak, kapasitor adalah rangkaian terbuka</b>.</li>
        <li>Lonjakan tegangan mendadak akan memerlukan arus tak hingga, sehingga <b>tegangan kapasitor tidak bisa berubah seketika</b>.</li>
        <li>Energi yang tersimpan adalah ${tex.inline(String.raw`w = \tfrac12 Cv^2`)}: ${g(M.CAP_W)} µJ pada ${CAP.Vp} V. Kapasitor ideal menyimpan energi dan mengembalikannya; ia tidak pernah melepaskannya sebagai kalor.</li>
      </ul>`,
    cam: cam('capacitor', 25, { az: 6, dx: -0.2 }), lit: 'caWaves', look: {}, scene: 'capacitor',
    fig: "Kapasitor yang digerakkan oleh tegangan landai",
  },
  {
    kicker: '6.2', title: "Induktor", sub: "v = L di/dt",
    body: `
      <p class="lede">Induktor adalah kumparan kawat. Arus yang melaluinya menghasilkan medan magnet, dan medan yang berubah menginduksi tegangan pada kumparan (hukum Faraday) yang melawan perubahan itu:</p>
      <div class="eq">${tex(String.raw`v = L\,\frac{di}{dt}`)}</div>
      <p>Konstanta <i>L</i> adalah <b>induktansi</b>, dalam henry (H); nilai praktisnya berkisar dari nanohenry sampai henry. Segala hal tentang induktor mencerminkan kapasitor, dengan tegangan dan arus saling bertukar.</p>
      <p>Pada gambar, sebuah sumber mengalirkan arus melalui ${IND.L * 1e3} mH yang naik secara linear dari 0 ke ${IND.Ip} A dalam ${IND.T / 2} ms lalu turun kembali. Saat naik, <i>v</i> = ${IND.L} H × (${IND.Ip} A / ${IND.T / 2} ms) = ${g(M.IND_V)} V; saat turun, −${g(M.IND_V)} V.</p>
      <ul class="rules">
        <li>Arus konstan berarti tidak ada tegangan: <b>pada DC tunak, induktor adalah hubungan singkat</b>.</li>
        <li><b>Arus induktor tidak bisa berubah seketika</b>; itu akan memerlukan tegangan tak hingga. Putuskan rangkaian induktor secara tiba-tiba dan tegangan melonjak sampai sesuatu meloncatkan bunga api: percikan pada koil pengapian mobil, dan alasan relai memasang dioda pada koilnya.</li>
        <li>Energi yang tersimpan adalah ${tex.inline(String.raw`w = \tfrac12 Li^2`)}: ${g(M.IND_W)} mJ pada ${IND.Ip} A.</li>
      </ul>
      ${rows(['', 'capacitor', 'inductor'], [['law', "<i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i>", "<i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i>"], ['energy', "½<i>Cv</i>²", "½<i>Li</i>²"], ["pada DC tunak", "rangkaian terbuka", "hubungan singkat"], ["tidak bisa melonjak", 'voltage', 'current']])}`,
    cam: cam('inductor', 25, { az: -6, dx: -0.2 }), lit: 'inWaves', look: {}, scene: 'inductor',
    fig: "Induktor yang digerakkan oleh arus landai",
  },
  {
    kicker: '6.3', title: "Seri dan paralel", sub: "aturannya terbalik untuk kapasitor",
    body: `
      <p class="lede">Kapasitor yang disusun <b>paralel</b> memiliki satu tegangan yang sama, sehingga muatannya menjumlah: <i>q</i> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub>)<i>v</i>. Kapasitansi paralel dijumlahkan seperti resistor seri:</p>
      <div class="eq">${tex(String.raw`C_{eq} = C_1 + C_2 = ${PA} + ${PB} = ${M.SUMP}\ \mu\text{F}`)}</div>
      <p>Kapasitor yang disusun <b>seri</b> dialiri arus yang sama, sehingga menyimpan muatan yang sama, dan tegangannya menjumlah: <i>v</i> = <i>q</i>/<i>C</i><sub>1</sub> + <i>q</i>/<i>C</i><sub>2</sub>. Kebalikannya yang dijumlahkan, seperti resistor paralel:</p>
      <div class="eq">${tex(String.raw`\frac{1}{C_{eq}} = \frac{1}{C_1} + \frac{1}{C_2}, \qquad C_{eq} = \frac{${PA}\times${PB}}{${PA}+${PB}} = ${g(M.RECIP)}\ \mu\text{F}`)}</div>
      <p>Dua kapasitor seri selalu menghasilkan nilai yang lebih kecil daripada yang terkecil di antara keduanya. Induktor digabungkan seperti resistor, karena <i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i> sebanding dengan <i>L</i> sebagaimana <i>v</i> = <i>Ri</i> sebanding dengan <i>R</i>:</p>
      ${rows(['', 'series', 'parallel'], [["resistor, induktor", 'add', "kebalikannya dijumlahkan"], ['capacitors', "kebalikannya dijumlahkan", 'add'], [`${PA} dan ${PB} µF`, `${g(M.RECIP)} µF`, `${M.SUMP} µF`], [`${PA} dan ${PB} mH`, `${M.SUMP} mH`, `${g(M.RECIP)} mH`]])}
      <p>Setelah semua kapasitor (atau induktor) digabung menjadi satu, rangkaian dengan resistor, sumber, dan satu elemen itu berorde pertama.</p>`,
    cam: cam('combine', 21, { az: 4 }), lit: 'coSeries', look: {}, scene: 'combine',
    fig: "Kapasitor paralel dan seri",
  },
  {
    kicker: '6.4', title: "Respons alami RC", sub: "v = V₀e^(−t/τ)",
    body: `
      <p class="lede">Kapasitor yang diisi sampai ${RC.V0} V dihubungkan pada <i>t</i> = 0 ke sebuah resistor. Tanpa sumber, rangkaian berjalan dengan energi yang tersimpan; cara kerjanya itulah <b>respons alami</b>.</p>
      <p>KCL di simpul atas: arus kapasitor ditambah arus resistor sama dengan nol.</p>
      <div class="eq">${tex(String.raw`C\frac{dv}{dt} + \frac{v}{R} = 0 \quad\Rightarrow\quad v(t) = V_0\,e^{-t/\tau}, \qquad \tau = RC`)}</div>
      <p><b>Konstanta waktu</b> di sini adalah τ = ${RC.R / 1e3} kΩ × ${RC.C * 1e6} µF = ${g(M.TAU_RC)} ms. Artinya jelas: setelah tiap τ, tegangan dikalikan 1/<i>e</i> ≈ 0.368. Kemiringan awal, jika berlanjut, akan mencapai nol tepat setelah satu τ (biru).</p>
      ${rows(["<i>t</i>", 'τ', '2τ', '3τ', '4τ', '5τ'], [["<i>v</i>/<i>V</i><sub>0</sub>", ...M.FRACS.map(x => g(x, 4))], ["<i>v</i> (V)", ...M.FRACS.map(x => g(RC.V0 * x, 2))]])}
      <p>Eksponensial tidak pernah mencapai nol, tetapi setelah 5τ (${g(M.T4)} ms) nilainya di bawah 1% dari nilai awal, dan para insinyur menganggap transiennya selesai.</p>
      <p>Arusnya adalah <i>v</i>/<i>R</i>: ${g(M.iRC(0))} mA pada awalnya, meluruh dengan τ yang sama. Seluruh ${g(M.W_RC)} mJ yang tersimpan dalam kapasitor (½<i>CV</i><sub>0</sub>²) berakhir sebagai kalor di resistor. <i>R</i> atau <i>C</i> yang lebih besar berarti peluruhan yang lebih lambat.</p>`,
    cam: cam('rcnat', 25, { az: 6, dx: -0.2 }), lit: 'rnTau', look: {}, scene: 'rcnat',
    fig: "Kapasitor yang melepas muatan melalui resistor",
  },
  {
    kicker: '6.5', title: "Respons alami RL", sub: "i = I₀e^(−t/τ), τ = L/R",
    body: `
      <p class="lede">Induktor yang dialiri ${RL.I0} A dibiarkan pada <i>t</i> = 0 untuk mengalirkan arusnya melalui resistor ${RL.R} Ω. Arusnya tidak bisa melonjak, sehingga dimulai dari ${RL.I0} A lalu menghilang.</p>
      <p>KVL mengelilingi loop: tegangan induktor ditambah tegangan resistor sama dengan nol.</p>
      <div class="eq">${tex(String.raw`L\frac{di}{dt} + Ri = 0 \quad\Rightarrow\quad i(t) = I_0\,e^{-t/\tau}, \qquad \tau = \frac{L}{R}`)}</div>
      <p>Di sini τ = ${RL.L * 1e3} mH / ${RL.R} Ω = ${g(M.TAU_RL)} ms. Perhatikan bedanya dengan RC: hambatan yang <b>lebih besar</b> membuat peluruhan RL <b>lebih cepat</b>, karena ia menguras energi induktor lebih cepat untuk arus yang sama.</p>
      <p>Tegangan resistor, <i>Ri</i>, dimulai dari ${g(RL.R * RL.I0)} V. Tegangan induktor adalah negatifnya: induktor bertindak sebagai sumber, mendorong arusnya terus mengalir sementara medannya runtuh. Energi ${g(M.W_RL)} mJ yang tersimpan (½<i>LI</i><sub>0</sub>²) seluruhnya terdisipasi di resistor.</p>
      <p>Setiap respons alami rangkaian orde pertama berbentuk sama, ${tex.inline(String.raw`x(t) = x(0)\,e^{-t/\tau}`)}, dengan τ = <i>RC</i> atau <i>L</i>/<i>R</i>, dengan <i>R</i> adalah hambatan Thévenin yang dilihat kapasitor atau induktor.</p>`,
    cam: cam('rlnat', 25, { az: -6, dx: -0.2 }), lit: 'lnCurve', look: {}, scene: 'rlnat',
    fig: "Arus induktor yang meluruh melalui resistor",
  },
  {
    kicker: '6.6', title: "Respons langkah", sub: "awal, akhir, dan τ",
    body: `
      <p class="lede">Pada <i>t</i> = 0 sebuah sakelar menghubungkan sumber ${ST.Vs} V, melalui ${ST.R / 1e3} kΩ, ke kapasitor ${ST.C * 1e6} µF yang sudah menyimpan ${ST.V0} V. Pemberian sumber DC secara mendadak disebut <b>langkah</b> (step), dan hasilnya adalah <b>respons langkah</b>.</p>
      <p>Setiap rangkaian orde pertama dengan sumber DC punya solusi yang sama. Carilah tiga angka:</p>
      <ol class="rules">
        <li><b>Awal</b>, <i>v</i>(0). Tegangan kapasitor tidak bisa melonjak: <i>v</i>(0) = ${ST.V0} V.</li>
        <li><b>Akhir</b>, <i>v</i>(∞). Lama setelahnya, kapasitor adalah rangkaian terbuka, tidak ada arus mengalir, dan <i>v</i>(∞) = ${ST.Vs} V.</li>
        <li><b>Konstanta waktu</b>, dengan sumber dimatikan: τ = <i>RC</i> = ${g(M.TAU_ST)} ms.</li>
      </ol>
      <div class="eq">${tex(String.raw`v(t) = v(\infty) + \big[v(0) - v(\infty)\big]\,e^{-t/\tau} = ${ST.Vs} - ${ST.Vs - ST.V0}\,e^{-t/${g(M.TAU_ST)}\,\text{ms}}\ \text{V}`)}</div>
      <p>Responsnya bergerak dari awal ke akhir, menempuh 63.2% selisihnya dalam setiap τ. Arusnya adalah (${ST.Vs} − <i>v</i>)/<i>R</i>: ${g(M.iST(0))} mA pada awalnya, meluruh menjadi nol.</p>
      <p>Kapan <i>v</i> mencapai 6 V? Selesaikan ${ST.Vs} − ${ST.Vs - ST.V0}e<sup>−<i>t</i>/τ</sup> = 6: e<sup>−<i>t</i>/τ</sup> = ½, sehingga <i>t</i> = τ ln 2 = ${g(M.T_HALF, 1)} ms.</p>
      <p>Resep yang sama berlaku untuk arus induktor (awalnya tidak bisa melonjak; pada akhirnya ia hubungan singkat) dan untuk tegangan atau arus apa pun dalam rangkaian, karena semuanya berbagi satu τ yang sama.</p>`,
    cam: cam('step', 25, { az: 6, dx: -0.2 }), lit: 'stCurve', look: {}, scene: 'step',
    fig: "Respons langkah rangkaian RC",
  },
  {
    kicker: '6.7', title: "Gelombang persegi masuk ke RC", sub: "langkah demi langkah",
    body: `
      <p class="lede">Gelombang persegi adalah rangkaian langkah: ${SQ.V} V selama beberapa saat, lalu 0 V, lalu ${SQ.V} V lagi. Berikan ke rangkaian RC dan setiap separuhnya menjadi respons langkah, dimulai dari titik terakhir separuh sebelumnya.</p>
      <p>Di sini tiap separuh berlangsung ${SQ.half}τ. Itu tidak cukup lama untuk selesai (setelah 2τ hanya ${g((1 - Math.exp(-2)) * 100, 1)}% selisihnya yang ditempuh), sehingga kapasitor tidak pernah mencapai 0 V atau ${SQ.V} V. Setelah beberapa siklus pertama, tegangannya menetap pada ayunan tunak antara <i>V<sub>L</sub></i> yang rendah dan <i>V<sub>H</sub></i> yang tinggi. Tiap separuh harus membawa satu nilai ke nilai lainnya:</p>
      <div class="eq">${tex(String.raw`V_H = ${SQ.V} + (V_L - ${SQ.V})\,e^{-2}, \qquad V_L = V_H\,e^{-2}`)}</div>
      <div class="eq">${tex(String.raw`V_H = \frac{${SQ.V}}{1 + e^{-2}} = ${f(M.SQ_HI)}\ \text{V}, \qquad V_L = ${f(M.SQ_LO)}\ \text{V}`)}</div>
      <p>Bandingkan setengah periode dengan τ untuk membaca bentuknya:</p>
      <ul class="rules">
        <li><b>Setengah periode jauh lebih panjang daripada τ:</b> kapasitor mencapai tiap level; keluarannya gelombang persegi dengan sudut membulat.</li>
        <li><b>Setengah periode jauh lebih pendek daripada τ:</b> kapasitor nyaris tidak bergerak sebelum masukan berbalik; keluarannya segitiga kecil di sekitar rata-rata masukan, ${SQ.V / 2} V. Rangkaian telah menghaluskan masukan: <b>filter lolos rendah</b>, pokok bahasan Bab 9.</li>
      </ul>
      <p>Gagasan yang sama, konstanta waktu dibandingkan dengan pewaktuan masukan, mengatur sakelar yang di-debounce, pengisian lampu kilat kamera, dan tepi setiap sinyal digital pada papan sirkuit.</p>`,
    cam: cam('square', 25, { az: -6, dx: -0.2 }), lit: 'sqOut', look: {}, scene: 'square',
    fig: "Rangkaian RC yang diberi gelombang persegi",
  },
];

const r = (x, n = 2) => f(x, n);
const tRC = c => M.cursor(c, 50), tRL = c => M.cursor(c, 25), tST = c => M.cursor(c, 500);
export const PLATES = {
  opCircuit: { text: "Sumber, sakelar, resistor, dan kapasitor dalam satu loop.", facts: () => [['τ', `${g(M.TAU_ST)} ms`]] },
  opCurve: { text: "Tegangan kapasitor setelah sakelar ditutup: mendekati tegangan sumber secara eksponensial.", facts: s => { const t = tST(s.c); return [['t', `${r(t, 0)} ms`], ['v_C', `${r(M.vST(t))} V`]]; } },
  caCircuit: { text: "Sumber tegangan menggerakkan kapasitor. Titik merah: muatan yang masuk dan keluar dari pelat.", facts: () => [['C', `${CAP.C * 1e6} µF`]] },
  caWaves: { text: "Biru: tegangan, berbentuk segitiga. Merah: arus, berbentuk gelombang persegi. i mengikuti kemiringan v.", facts: s => { const t = M.scroll1(s.c); return [['v', `${r(M.triV(t))} V`], ['i', `${r(M.capI(t))} mA`]]; } },
  inCircuit: { text: "Sumber arus menggerakkan induktor.", facts: () => [['L', `${IND.L * 1e3} mH`]] },
  inWaves: { text: "Biru: arus, berbentuk segitiga. Merah: tegangan, berbentuk gelombang persegi. v mengikuti kemiringan i.", facts: s => { const t = M.scroll2(s.c); return [['i', `${r(M.triI(t))} A`], ['v', `${r(M.indV(t))} V`]]; } },
  coParallel: { text: "Kapasitor paralel: kapasitansinya dijumlahkan.", facts: () => [['C_eq', `${M.SUMP} µF`]] },
  coSeries: { text: "Kapasitor seri: kebalikannya dijumlahkan.", facts: () => [['C_eq', `${g(M.RECIP)} µF`]] },
  rnCircuit: { text: "Kapasitor bermuatan dihubungkan ke resistor. Titik-titik melambat seiring arus yang menghilang.", facts: () => [['V₀', `${RC.V0} V`], ["τ = RC", `${g(M.TAU_RC)} ms`]] },
  rnCurve: { text: "Tegangan kapasitor yang meluruh.", facts: s => { const t = tRC(s.c); return [['t', `${r(t, 1)} ms`], ['v', `${r(M.vRC(t))} V`], ['i', `${r(M.iRC(t))} mA`]]; } },
  rnTau: { text: "Satu konstanta waktu: tegangan turun menjadi 1/e dari awalnya, saat kemiringan awal akan mencapai nol.", facts: () => [['τ', `${g(M.TAU_RC)} ms`], ['v(τ)', `${r(M.vRC(M.TAU_RC))} V`]] },
  lnCircuit: { text: "Arus induktor dipaksa mengalir melalui resistor.", facts: () => [['I₀', `${RL.I0} A`], ["τ = L/R", `${g(M.TAU_RL)} ms`]] },
  lnCurve: { text: "Arus induktor yang meluruh.", facts: s => { const t = tRL(s.c); return [['t', `${r(t, 1)} ms`], ['i', `${r(M.iRL(t))} A`], ['v_L', `${r(M.vRL(t), 1)} V`]]; } },
  stCircuit: { text: "Sumber DC dihubungkan ke rangkaian RC.", facts: () => [['τ', `${g(M.TAU_ST)} ms`]] },
  stEnds: { text: "Awal (tegangan kapasitor sesaat sebelumnya) dan akhir (kapasitor menjadi rangkaian terbuka).", facts: () => [['v(0)', `${ST.V0} V`], ['v(∞)', `${ST.Vs} V`]] },
  stCurve: { text: "Respons langkah: dari awal ke akhir, 63% dari selisih yang tersisa setiap τ.", facts: s => { const t = tST(s.c); return [['t', `${r(t, 0)} ms`], ['v', `${r(M.vST(t))} V`], ['i', `${r(M.iST(t))} mA`]]; } },
  sqCircuit: { text: "Rangkaian RC yang digerakkan gelombang persegi.", facts: () => [["setengah periode", `${SQ.half}τ`]] },
  sqIn: { text: "Masukan: 10 V dan 0 V bergantian.", facts: s => [['v_in', `${M.sqIn(M.scroll7(s.c) + 1e-9)} V`]] },
  sqOut: { text: "Tegangan kapasitor: busur eksponensial di antara dua level yang akhirnya dicapainya.", facts: () => [['V_H', `${r(M.SQ_HI)} V`], ['V_L', `${r(M.SQ_LO)} V`]] },
};

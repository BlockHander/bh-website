// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const E5 = M.EULER, eu = h => M.euler(h).at(-1)[1];
const eRow = i => { const [x, y] = E5[i], s = M.F(x, y); return `<tr><td>${f(x, 1)}</td><td>${f(y, 3)}</td><td>${f(s, 3)}</td><td>${f(M.H * s, 3)}</td></tr>`; };

export const PAGES = [
  {
    kicker: "Bab 7", title: "Persamaan diferensial", sub: "bagaimana laju menentukan sebuah fungsi",
    body: `
      <p class="lede">Persamaan diferensial menyatakan seberapa cepat suatu besaran berubah dinyatakan dalam besaran itu sendiri. Menyelesaikannya berarti mencari fungsi yang berubah dengan cara tersebut.</p>
      <p>Gambar ini adalah persamaan untuk populasi ikan di sebuah danau:</p>
      <div class="eq">${tex(String.raw`\frac{dP}{dt} = ${M.KL}\,P\left(1 - \frac{P}{${M.L}}\right)`)}</div>
      <p>Di setiap titik (<i>t</i>, <i>P</i>) persamaan ini memberi kemiringan, digambar sebagai segmen pendek. Setiap solusi mengikuti segmen-segmen itu. Danau yang diisi ${M.COVER_P0.slice(0, 3).join(', ')} atau ${M.COVER_P0[3]} ikan semuanya berakhir pada ukuran yang sama, ${M.L}, tanpa ada yang perlu menyelesaikan apa pun.</p>
      <p>Bab ini menulis persamaan seperti itu dari kata-kata (7.1), memeriksa solusi yang diusulkan (7.2), menggambarkannya (7.3, 7.4), melangkah menyusurinya (7.5), menyelesaikannya secara eksak (7.6, 7.7), dan mempelajari dua model terpenting, pertumbuhan eksponensial dan logistik (7.8, 7.9).</p>`,
    cam: cam('cover', 19, { az: 24, el: 13, dx: 0.4 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "Solusi yang mengikuti medan kemiringan",
  },
  {
    kicker: '7.1', title: "Pemodelan dengan persamaan diferensial", sub: "kalimat tentang laju, ditulis sebagai persamaan",
    body: `
      <p class="lede">“Kopi mendingin dengan laju sebanding dengan seberapa panas kopi itu dibandingkan ruangan.” Kalimat itu adalah persamaan diferensial.</p>
      <p>Lajunya adalah <i>dT</i>/<i>dt</i>; seberapa panas adalah <i>T</i> − ${M.ROOM}; sebanding berarti kelipatan konstan, negatif karena kopi panas mendingin:</p>
      <div class="eq">${tex(String.raw`\frac{dT}{dt} = -k\,(T - ${M.ROOM})`)}</div>
      <p>Dengan <i>k</i> = ${M.KC} per menit, persamaan ini memberi laju pada suhu berapa pun, tanpa mengetahui <i>T</i>(<i>t</i>). Kemiringan garis singgung merah selalu −${M.KC} kali selisih biru.</p>
      <table class="data">
        <tr><th><i>T</i> (°C)</th>${[90, 55, 30, 20].map(T => `<td>${T}</td>`).join('')}</tr>
        <tr><th><i>dT</i>/<i>dt</i> (°C/menit)</th>${[90, 55, 30, 20].map(T => `<td>${f(M.coffeeRate(T), 1)}</td>`).join('')}</tr>
      </table>
      <p>Demikian pula “sebanding dengan √<i>y</i>” adalah <i>dy</i>/<i>dt</i> = <i>k</i>√<i>y</i>, dan “sebanding bersama dengan <i>y</i> dan 100 − <i>y</i>” adalah <i>ky</i>(100 − <i>y</i>).</p>`,
    cam: cam('coffee', 19, { az: -8 }), lit: 'tangent', look: {}, scene: 'coffee',
    fig: "dT/dt = −0.1(T − 20)",
  },
  {
    kicker: '7.2', title: "Memverifikasi solusi", sub: "substitusikan, dan kedua ruas harus sama",
    body: `
      <p class="lede">Suatu fungsi adalah solusi jika memasukkannya ke dalam persamaan membuat kedua ruas sama untuk setiap <i>x</i> dalam suatu interval. Satu titik saja tidak cukup.</p>
      <p>Uji <i>y</i> = <i>x</i> − 1 + 2<i>e</i><sup>−<i>x</i></sup> pada <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \frac{dy}{dx} &= 1 - 2e^{-x} \\ x - y &= x - (x - 1 + 2e^{-x}) \\ &= 1 - 2e^{-x} \end{aligned}`)}</div>
      <p>Keduanya cocok, jadi ini adalah solusi, dan <i>y</i>(0) = ${M.Y0} menentukannya. Sekarang <i>y</i> = <i>x</i> + 2<i>e</i><sup>−<i>x</i></sup>: turunannya sama, 1 − 2<i>e</i><sup>−<i>x</i></sup>, tetapi <i>x</i> − <i>y</i> = −2<i>e</i><sup>−<i>x</i></sup>. Keduanya berbeda 1 di mana-mana: bukan solusi.</p>
      <p>Pada gambar, setiap kurva membawa garis singgungnya (merah, kemiringan yang dimilikinya) dan sebuah segmen berkemiringan <i>x</i> − <i>y</i> (biru, kemiringan yang dituntut persamaan). Pada solusi, keduanya saling menumpuk.</p>
      <p>Turunan kedua bekerja dengan cara yang sama: <i>y</i> = sin 2<i>x</i> memberi <i>y</i>″ = −4 sin 2<i>x</i> = −4<i>y</i>, sehingga menyelesaikan <i>y</i>″ = −4<i>y</i>.</p>`,
    cam: cam('verify', 17.5, { az: -6 }), lit: 'deSlopes', look: {}, scene: 'verify',
    fig: "Apakah kemiringannya sama dengan x − y?",
  },
  {
    kicker: '7.3', title: "Membuat sketsa medan kemiringan", sub: "persamaan, digambar titik demi titik",
    body: `
      <p class="lede">Persamaan diferensial memberikan kemiringan di setiap titik. Gambarlah ruas garis pendek dengan kemiringan itu di setiap titik pada sebuah kisi: itulah medan kemiringan.</p>
      <p>Untuk <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i>, hitung di setiap titik:</p>
      <table class="data">
        <tr><th>(<i>x</i>, <i>y</i>)</th>${[[0, 0], [1, 0], [0, 1], [2, -1], [-1, 2]].map(([x, y]) => `<td>(${f(x, 0)}, ${f(y, 0)})</td>`).join('')}</tr>
        <tr><th>kemiringan</th>${[[0, 0], [1, 0], [0, 1], [2, -1], [-1, 2]].map(([x, y]) => `<td>${f(M.F(x, y), 0)}</td>`).join('')}</tr>
      </table>
      <p>Jalan pintas menghemat pekerjaan. Kemiringannya sama di sepanjang garis <i>x</i> − <i>y</i> = <i>c</i>: pada <i>y</i> = <i>x</i> setiap ruas garis mendatar (garis putus-putus); satu langkah ke kanan darinya, pada <i>y</i> = <i>x</i> − 1, setiap kemiringan bernilai 1. Bergerak ke kanan menaikkan kemiringan, bergerak ke atas menurunkannya, sehingga bagian kiri atas menurun curam dan bagian kanan bawah menanjak curam.</p>
      <p>Jika persamaan hanya melibatkan <i>x</i>, setiap kolom ruas garis sejajar; jika hanya <i>y</i>, setiap baris yang sejajar.</p>`,
    cam: cam('field', 17.5, { az: 8 }), lit: 'field', look: { trace: 0 }, scene: 'field',
    fig: "Medan kemiringan dari dy/dx = x − y",
  },
  {
    kicker: '7.4', title: "Bernalar dengan medan kemiringan", sub: "mengikuti segmen-segmennya",
    body: `
      <p class="lede">Kurva solusi menyinggung medan di mana pun ia lewat. Mulailah dari sebuah titik dan ikuti ruas-ruas garisnya.</p>
      <p>Dari (0, ${M.Y0}) kemiringannya −1, sehingga kurva turun. Kurva mendatar saat bertemu <i>y</i> = <i>x</i>, di (ln 2, ln 2) ≈ (${f(M.XMIN)}, ${f(M.YMIN)}), titik terendahnya, lalu naik.</p>
      <p>Kecekungan juga berasal dari persamaan. Turunkan kedua ruas terhadap <i>x</i>, ingat bahwa <i>y</i> bergantung pada <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = 1 - \frac{dy}{dx} = 1 - x + y`)}</div>
      <p>Di (0, ${M.Y0}) nilainya ${f(1 - 0 + M.Y0, 0)} &gt; 0: cekung ke atas. Nilainya positif di setiap titik di atas garis <i>y</i> = <i>x</i> − 1, jadi setiap solusi di atas garis itu cekung ke atas, dan setiap solusi di bawahnya cekung ke bawah.</p>
      <p>Garis itu sendiri (biru) adalah solusi, dan seiring <i>x</i> membesar setiap solusi lain, <i>y</i> = <i>x</i> − 1 + <i>Ce</i><sup>−<i>x</i></sup>, mendekatinya.</p>`,
    cam: cam('field', 17.5, { az: -8 }), lit: 'solution', look: { trace: 1 }, scene: 'trace',
    fig: "Solusi yang ditelusuri melalui medan",
  },
  {
    kicker: "7.5 · BC", title: "Metode Euler", sub: "melangkah di sepanjang garis singgung",
    body: `
      <p class="lede">Jika solusi tidak bisa ditemukan secara eksak, melangkahlah di sepanjangnya. Dari titik yang diketahui, bergeraklah sejauh pendek <i>h</i> menyusuri garis singgung, lalu hitung kemiringan lagi di tempat Anda mendarat. Dengan <i>x</i><sub><i>n</i>+1</sub> = <i>x</i><sub><i>n</i></sub> + <i>h</i>:</p>
      <div class="eq">${tex(String.raw`y_{n+1} = y_n + h \cdot f(x_n, y_n)`)}</div>
      <p>Untuk <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i> dari (0, ${M.Y0}) dengan <i>h</i> = ${M.H}:</p>
      <table class="data">
        <tr><th><i>x</i></th><th><i>y</i></th><th>kemiringan <i>x</i> − <i>y</i></th><th><i>h</i> · kemiringan</th></tr>
        ${[0, 1, 2, 3].map(eRow).join('')}
        <tr><td>${f(E5[4][0], 1)}</td><td>${f(E5[4][1], 3)}</td><td></td><td></td></tr>
      </table>
      <p>Jadi <i>y</i>(2) ≈ ${f(E5[4][1], 3)}. Nilai sebenarnya adalah 1 + 2<i>e</i><sup>−2</sup> = ${f(M.EXACT_E, 3)}. Taksirannya terlalu rendah karena solusinya cekung ke atas (7.4): setiap garis singgung berada di bawah kurva.</p>
      <p>Jika langkah dibagi dua menjadi ${M.HS[1]} hasilnya ${f(eu(M.HS[1]), 3)}; untuk ${M.HS[2]}, ${f(eu(M.HS[2]), 3)}. Setiap pengurangan setengah langkah kira-kira mengurangi galat setengahnya (biru).</p>`,
    cam: cam('euler', 17, { az: 6 }), lit: 'euler', look: {}, scene: 'euler',
    fig: "Metode Euler, h = 0.5, 0.25, 0.125",
  },
  {
    kicker: '7.6', title: "Pemisahan variabel", sub: "solusi umum",
    body: `
      <p class="lede">Jika <i>dy</i>/<i>dx</i> merupakan fungsi <i>x</i> dikali fungsi <i>y</i>, kumpulkan semua <i>y</i> beserta <i>dy</i> di satu ruas, semua <i>x</i> beserta <i>dx</i> di ruas lain, lalu integralkan kedua ruas.</p>
      <p>Selesaikan <i>dy</i>/<i>dx</i> = <i>y</i> cos <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int \frac{dy}{y} &= \int \cos x\,dx \\ \ln|y| &= \sin x + C \\ y &= Ae^{\sin x} \end{aligned}`)}</div>
      <p>Hanya satu konstanta yang diperlukan: konstanta dari kedua ruas bergabung menjadi satu. Dengan eksponensial diperoleh |<i>y</i>| = <i>e</i><sup><i>C</i></sup><i>e</i><sup>sin <i>x</i></sup>, dan ± serta <i>e</i><sup><i>C</i></sup> menyatu menjadi satu konstanta <i>A</i>.</p>
      <p>Pembagian dengan <i>y</i> mengandaikan <i>y</i> ≠ 0, jadi periksa <i>y</i> = 0 secara terpisah: itu juga solusi (<i>A</i> = 0).</p>
      <p>Periksa dengan menurunkan: <i>Ae</i><sup>sin <i>x</i></sup> · cos <i>x</i> = <i>y</i> cos <i>x</i>. Inilah <b>solusi umum</b>: keluarga kurva, satu untuk setiap <i>A</i>. Di sini <i>A</i> = <i>y</i>(0), karena sin 0 = 0.</p>`,
    cam: cam('sep', 18, { az: -6 }), lit: 'sepLive', look: {}, scene: 'sep',
    fig: "y = Ae^(sin x), untuk banyak nilai A",
  },
  {
    kicker: '7.7', title: "Solusi khusus", sub: "satu kurva, dan di mana ia berada",
    body: `
      <p class="lede">Syarat awal memilih satu kurva dari keluarganya. Carilah konstanta segera setelah mengintegralkan, sebelum menyelesaikan untuk <i>y</i>.</p>
      <p>Selesaikan <i>dy</i>/<i>dx</i> = 2<i>xy</i>² dengan <i>y</i>(0) = 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int y^{-2}\,dy &= \int 2x\,dx \\ -\frac{1}{y} &= x^2 + C \end{aligned}`)}</div>
      <p>Pada <i>x</i> = 0, <i>y</i> = 1: −1 = 0 + <i>C</i>, jadi <i>C</i> = ${M.DOM_C}. Maka −1/<i>y</i> = <i>x</i>² − 1, dan</p>
      <div class="eq">${tex(String.raw`y = \frac{1}{1 - x^2}, \qquad -1 < x < 1`)}</div>
      <p>Domain itu penting. Solusi harus terdiferensialkan pada sebuah <b>interval</b> yang memuat titik awal. Rumusnya tidak berlaku di <i>x</i> = ±1, sehingga solusi khususnya hanya bagian tengah. Bagian abu-abu juga memenuhi persamaan, tetapi asimtot memisahkannya dari (0, 1).</p>`,
    cam: cam('dom', 19.5, { az: 6 }), lit: 'domSol', look: {}, scene: 'dom',
    fig: "y = 1/(1 − x²), pada −1 < x < 1",
  },
  {
    kicker: '7.8', title: "Model eksponensial", sub: "dy/dt = ky",
    body: `
      <p class="lede">Ketika suatu besaran berubah dengan laju sebanding dengan dirinya sendiri, solusinya selalu eksponensial:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dt} = ky \quad\Rightarrow\quad y = y_0\,e^{kt}`)}</div>
      <p>(Pisahkan: ∫ <i>dy</i>/<i>y</i> = ∫ <i>k dt</i>, sehingga ln|<i>y</i>| = <i>kt</i> + <i>C</i>.) <i>k</i> &gt; 0 berarti pertumbuhan, <i>k</i> &lt; 0 peluruhan. Sebuah kultur berisi ${M.P0} bakteri berlipat dua setiap ${M.TD} jam:</p>
      <div class="eq">${tex(String.raw`e^{${M.TD}k} = 2 \;\Rightarrow\; k = \frac{\ln 2}{${M.TD}} \approx ${f(M.KG, 4)}`)}</div>
      <p>Setelah 10 jam, <i>P</i> = ${M.P0}<i>e</i><sup>10<i>k</i></sup> = ${M.P0} · 2<sup>2.5</sup> ≈ ${Math.round(M.grow(10))}. Ketika <i>P</i> = ${4 * M.P0}, ia tumbuh dengan laju <i>kP</i> = ${f(M.KG * 4 * M.P0, 1)} bakteri per jam: makin besar, makin cepat tumbuh.</p>
      <p>Kopi pada 7.1 juga sesuai: kelebihan suhunya <i>D</i> = <i>T</i> − ${M.ROOM} memenuhi <i>dD</i>/<i>dt</i> = −${M.KC}<i>D</i>, sehingga <i>T</i> = ${M.ROOM} + ${M.T0 - M.ROOM}<i>e</i><sup>−${M.KC}<i>t</i></sup>, yaitu ${f(M.coffee(10), 1)} °C setelah 10 menit.</p>`,
    cam: cam('exp', 18.5, { az: -6 }), lit: 'growTangent', look: {}, scene: 'exp',
    fig: "P = 500e^(kt), menjadi dua kali lipat setiap 4 jam",
  },
  {
    kicker: "7.9 · BC", title: "Model logistik", sub: "pertumbuhan dengan batas atas",
    body: `
      <p class="lede">Populasi nyata tidak bisa tumbuh secara eksponensial selamanya. Persamaan logistik memperlambat pertumbuhan saat <i>P</i> mendekati daya dukung <i>L</i>:</p>
      <div class="eq">${tex(String.raw`\frac{dP}{dt} = kP\left(1 - \frac{P}{L}\right)`)}</div>
      <p>Bacalah tanpa menyelesaikannya. Untuk <i>P</i> kecil nilainya hampir <i>kP</i>: eksponensial. Saat <i>P</i> → <i>L</i> lajunya → 0. Di atas <i>L</i> lajunya negatif, sehingga <i>P</i> turun kembali. <i>P</i> = 0 dan <i>P</i> = <i>L</i> adalah solusi konstan, dan untuk setiap <i>P</i>(0) &gt; 0, <i>P</i> → <i>L</i>.</p>
      <p>Sebagai fungsi <i>P</i>, lajunya berupa parabola (di bawah), tertinggi di tengah antara dua nolnya. Jadi pertumbuhan tercepat terjadi pada <b><i>P</i> = <i>L</i>/2</b>, tempat <i>P</i>(<i>t</i>) memiliki titik beloknya.</p>
      <p>Sebuah danau menampung paling banyak <i>L</i> = ${M.L} ikan; <i>k</i> = ${M.KL} per tahun; danau itu ditebari ${M.PL0}. Pertumbuhan tercepat terjadi pada ${M.L / 2} ikan, yaitu ${f(M.KL)} · ${M.L / 2}(1 − ½) = ${M.RMAX} ikan per tahun. Dengan solusi <i>P</i> = ${M.L}/(1 + ${M.AL}<i>e</i><sup>−${M.KL}<i>t</i></sup>), hal itu terjadi pada <i>t</i> = ln ${M.AL}/${M.KL} ≈ ${f(M.TH)} tahun.</p>`,
    cam: cam('logiP', 29, { az: -6, dy: -2.2 }), lit: 'rateNow', look: {}, scene: 'logi',
    fig: "dP/dt = 0.6P(1 − P/1200)",
  },
];

const ff = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = s => {
  const ep = M.eulerPhase(s.c), pts = M.euler(ep.h);
  return { ep, pts, x: M.verifyX(s.c), xt: M.traceX(s.c), tc: M.coffeeT(s.c), tg: M.growT(s.c), tl: M.logiT(s.c) };
};
export const PLATES = {
  coverField: { text: `Setiap ruas garis adalah kemiringan dP/dt di titiknya. Kemiringan hanya bergantung pada P, sehingga setiap baris ruas garis sejajar: mendatar pada P = 0 dan P = ${M.L}, paling curam pada P = ${M.L / 2}, dan mengarah ke bawah di atas ${M.L}.`,
    facts: () => [['equation', `dP/dt = ${M.KL}P(1 − P/${M.L})`], ["gradien di P = 600", `${M.RMAX} per satuan t`], ["gradien di P = 1400", ff(M.logiRate(1400), 1)]] },
  coverSols: { text: "Empat solusi, satu untuk setiap ukuran awal. Tidak ada yang saling memotong: melalui setiap titik hanya lewat satu solusi. Semuanya mendatar pada daya dukung.",
    facts: s => { const t = M.coverT(s.c); return [['t', ff(t)], ...M.COVER_P0.map(p => [`dari P(0) = ${p}`, ff(M.logi(t, p), 0)])]; } },
  coverL: { text: `Pada garis P = ${M.L} kemiringannya nol, sehingga populasi tepat ${M.L} tetap di sana: solusi kesetimbangan. Populasi di bawahnya naik menuju garis itu; di atasnya, turun menuju garis itu.`,
    facts: () => [["dP/dt di P = L", '0']] },
  coffeeCurve: { text: `Suhu kopi selama setengah jam. Ditemukan di 7.8: T = ${M.ROOM} + ${M.T0 - M.ROOM}e^(−${M.KC}t). Mendingin cepat pada awalnya, lebih lambat saat mendekati suhu ruangan.`,
    facts: s => { const t = at(s).tc; return [['t', `${ff(t, 1)} min`], ['T', `${ff(M.coffee(t), 1)} °C`]]; } },
  room: { text: `Pada T = ${M.ROOM} model memberikan dT/dt = 0: kopi yang bersuhu ruangan tetap di sana. Kurva mendekati garis ini tetapi tidak pernah mencapainya.`,
    facts: () => [['T', `${M.ROOM} °C`], ['dT/dt', '0']] },
  gap: { text: "T − 20, seberapa lebih panas daripada ruangan. Model menyatakan laju pendinginan adalah ini dikali 0.1, sehingga saat selisih mengecil pendinginan melambat.",
    facts: s => { const T = M.coffee(at(s).tc); return [["T − 20", `${ff(T - M.ROOM, 1)} °C`], ["× −0.1 = dT/dt", `${ff(M.coffeeRate(T))} °C/min`]]; } },
  tangent: { text: "Garis singgung pada saat ini. Kemiringannya adalah dT/dt, dan persamaan diferensial memberikannya hanya dari suhu.",
    facts: s => { const t = at(s).tc, T = M.coffee(t); return [['t', `${ff(t, 1)} min`], ['T', `${ff(T, 1)} °C`], ["dT/dt = −0.1(T − 20)", `${ff(M.coffeeRate(T))} °C/min`]]; } },
  good: { text: "Kemiringan kurva ini sama dengan x − y di setiap titik padanya, jadi kurva ini adalah solusi. Kurva ini juga melalui (0, 1).",
    facts: s => { const x = at(s).x, y = M.sol(x); return [['x', ff(x)], ['y', ff(y)], ['dy/dx', ff(M.dsol(x))], ["x − y", ff(M.F(x, y))]]; } },
  bad: { text: "Bentuknya sama, satu satuan lebih tinggi. Kemiringannya sama dengan kemiringan solusi, tetapi karena y lebih besar 1, x − y lebih kecil 1. Kedua ruas tidak pernah sama.",
    facts: s => { const x = at(s).x, y = M.wrong(x); return [['x', ff(x)], ['y', ff(y)], ['dy/dx', ff(M.dsol(x))], ["x − y", ff(M.F(x, y))], ['difference', "selalu 1"]]; } },
  tangents: { text: "Merah: garis singgung setiap kurva, kemiringan yang sebenarnya. Kedua kurva sejajar, sehingga kedua garis singgung memiliki kemiringan yang sama, 1 − 2e^(−x).",
    facts: s => { const x = at(s).x; return [['x', ff(x)], ["gradien keduanya", ff(M.dsol(x))]]; } },
  deSlopes: { text: "Biru: apa yang dituntut persamaan di titik-titik yang sama, yaitu kemiringan x − y. Pada solusi ia tersembunyi di dalam garis singgung merah; pada kurva lain ia mengarah ke arah yang salah.",
    facts: s => { const x = at(s).x; return [["pada solusi", ff(M.F(x, M.sol(x)))], ["pada kandidat", ff(M.F(x, M.wrong(x)))], ["gradien garis singgung", ff(M.dsol(x))]]; } },
  field: { text: "Empat puluh sembilan ruas garis, satu di setiap titik bilangan bulat dari −3 sampai 3. Masing-masing berkemiringan x − y. Di sepanjang garis diagonal x − y = c semuanya sejajar.",
    facts: s => { const n = M.sketchCount(s.c), i = Math.min(n, M.SKETCH_N - 1), x = M.GRID[i % 7], y = M.GRID[6 - Math.floor(i / 7)]; return [['drawn', `${n} of ${M.SKETCH_N}`], ['at', `(${ff(x, 0)}, ${ff(y, 0)})`], ["gradien x − y", ff(M.F(x, y), 0)]]; } },
  isocline: { text: "Setiap titik dengan y = x berkemiringan x − y = 0, sehingga solusi memotong garis ini hanya saat mendatar: titik-titik terendahnya.",
    facts: () => [["gradien padanya", '0']] },
  straight: { text: "Pada y = x − 1 kemiringan medan adalah x − (x − 1) = 1, dan garis itu sendiri berkemiringan 1. Jadi garis itu adalah solusi, yaitu yang dengan C = 0, dan setiap solusi lain mendekatinya.",
    facts: () => [['C', '0'], ['slope', "1 di mana-mana"], ['d²y/dx²', '0']] },
  family: { text: "Solusi dari titik awal lain: y = x − 1 + Ce^(−x) untuk C = 4 dan C = −1. Yang di atas garis biru cekung ke atas, yang di bawahnya cekung ke bawah.",
    facts: () => [["C = 4", "y(0) = 3"], ["C = −1", "y(0) = −2"]] },
  solution: { text: "Solusi yang melalui (0, 1), ditelusuri: menyinggung setiap ruas garis yang dilaluinya. Ia turun, mendatar pada y = x, lalu naik menuju y = x − 1.",
    facts: s => { const x = at(s).xt, y = M.sol(x); return [['x', ff(x)], ['y', ff(y)], ["dy/dx = x − y", ff(M.F(x, y))], ["d²y/dx² = 1 − x + y", ff(1 - x + y)]]; } },
  lowest: { text: "Di tempat solusi bertemu y = x kemiringannya 0. Turunan keduanya di sana adalah 1 − 0 = 1 > 0, jadi ini adalah minimum.",
    facts: () => [["x = ln 2", ff(M.XMIN, 4)], ['y', ff(M.YMIN, 4)], ['dy/dx', '0'], ['d²y/dx²', '1']] },
  eField: { text: "Medan yang sama seperti 7.3, samar-samar. Metode Euler membaca satu ruas garis pada setiap langkah, di titik yang telah dicapainya.",
    facts: () => [['equation', "dy/dx = x − y"]] },
  exact: { text: `Solusi sebenarnya y = x − 1 + 2e^(−x). Solusi ini cekung ke atas pada seluruh interval, sehingga setiap langkah garis singgung jatuh di bawahnya.`,
    facts: () => [['y(2)', ff(M.EXACT_E, 4)]] },
  euler: { text: "Setiap langkah merah berjalan sepanjang garis singgung di titik awalnya sejauh h, lalu kemiringan baru dibaca. Langkah yang lebih kecil mengikuti kurva dengan lebih tepat.",
    facts: s => { const { ep, pts } = at(s), k = Math.min(Math.floor(ep.shown), ep.n), [x, y] = pts[k]; return [['h', `${ep.h}`], ["langkah yang digambar", `${k} of ${ep.n}`], ['at', `(${ff(x, 3)}, ${ff(y, 3)})`], ["estimasi y(2)", ff(pts[ep.n][1], 4)]]; } },
  table: { text: "Empat langkah pada tabel, h = 0.5, ditampilkan dengan warna abu-abu. Sudut-sudutnya adalah barisnya: (0, 1), (0.5, 0.5), (1, 0.5), (1.5, 0.75), (2, 1.125).",
    facts: () => M.EULER.map(([x, y]) => [`x = ${x}`, `y ≈ ${y}`]) },
  error: { text: "Selisih di x = 2 antara nilai sebenarnya dan perkiraan. Selisih ini kira-kira menjadi separuh setiap kali h dibagi dua.",
    facts: s => { const { ep, pts } = at(s); return [['h', `${ep.h}`], ['estimate', ff(pts[ep.n][1], 4)], ['true', ff(M.EXACT_E, 4)], ['error', ff(M.EXACT_E - pts[ep.n][1], 4)]]; } },
  sepField: { text: "Medan kemiringan dari dy/dx = y cos x. Datar pada sumbu-x (y = 0) dan di mana pun cos x = 0, yaitu di x = ±π/2, 3π/2, …",
    facts: () => [["datar di", "y = 0, x = π/2 + nπ"]] },
  sepFamily: { text: "Solusi umum y = Ae^(sin x), digambar untuk A = ±0.5, ±1, ±1.5. Masing-masing adalah A kali gelombang yang sama; kurva-kurva itu tidak pernah berpotongan.",
    facts: () => [['A', '±0.5, ±1, ±1.5'], ['period', '2π']] },
  sepLive: { text: "Satu anggota dari keluarga kurva, dengan A bergerak melewati nilai-nilainya. Di titik potongnya dengan sumbu-y, y = A, karena sin 0 = 0. A = 0 memberikan solusi y = 0.",
    facts: s => { const A = M.sepC(s.c); return [["A = y(0)", ff(A)], ['highest', `${ff(A * Math.E)} di x = π/2`], ['lowest', `${ff(A / Math.E)} di x = −π/2`]]; } },
  domSol: { text: "Solusi khusus: bagian dari y = 1/(1 − x²) yang melalui (0, 1). Nilainya naik tanpa batas saat x mendekati ±1, sehingga tidak dapat dilanjutkan melewatinya.",
    facts: s => { const x = M.domX(s.c), y = M.domSol(x); return [['x', ff(x)], ['y', ff(y)], ["dy/dx = 2xy²", ff(2 * x * y * y)]]; } },
  outside: { text: "Untuk |x| > 1 rumus yang sama memenuhi dy/dx = 2xy², tetapi bagian-bagian ini tidak terhubung dengan titik awal, sehingga bukan bagian dari solusi ini.",
    facts: () => [["y di x = 2", ff(M.domSol(2), 3)], ["bagian dari solusi?", 'no']] },
  asymptotes: { text: "Di mana 1 − x² = 0 solusi tidak terdefinisi. Interval solusi khusus berhenti pada titik putus pertama di setiap sisi x = 0.",
    facts: () => [['at', "x = −1 dan x = 1"], ['domain', "−1 < x < 1"]] },
  start: { text: "Syarat awal y(0) = 1 menentukan konstanta: −1/1 = 0² + C, sehingga C = −1.",
    facts: () => [['x', '0'], ['y', '1'], ['C', `${M.DOM_C}`.replace('-', '−')]] },
  growCurve: { text: `P = ${M.P0}e^(kt) dengan k = ln 2/${M.TD}. Eksponensial: tumbuh dengan faktor yang sama dalam waktu yang sama.`,
    facts: s => { const t = at(s).tg; return [['t', `${ff(t, 1)} h`], ['P', ff(M.grow(t), 0)]]; } },
  doubling: { text: `Setiap ${M.TD} jam P menjadi dua kali lipat, berapa pun besarnya: ${M.P0}, ${2 * M.P0}, ${4 * M.P0}, ${8 * M.P0}. Waktu penggandaannya adalah ln 2/k.`,
    facts: () => [["waktu penggandaan", `${M.TD} h`], ["k = ln 2/4", ff(M.KG, 4)]] },
  growTangent: { text: "Kemiringan garis singgung adalah dP/dt = kP: sebanding dengan tinggi titik, sehingga kurva makin curam saat naik.",
    facts: s => { const t = at(s).tg, P = M.grow(t); return [['P', ff(P, 0)], ["dP/dt = kP", `${ff(M.KG * P, 1)} per jam`]]; } },
  logiCurve: { text: `Kurva logistik: lambat pada awalnya, tercepat di P = ${M.L / 2}, lalu melandai di ${M.L}. Bentuknya S, dengan titik beloknya di tengah-tengah ketinggian.`,
    facts: s => { const t = at(s).tl; return [['t', `${ff(t)} years`], ['P', ff(M.logi(t), 0)]]; } },
  carrying: { text: `Daya dukung. dP/dt = 0 saat P = ${M.L}, sehingga P mendekati garis ini saat t → ∞.`,
    facts: () => [['L', `${M.L}`], ["lim P(t)", `${M.L}`]] },
  half: { text: `Setengah daya dukung, ${M.L / 2} ikan. Kurva melewatinya di titik paling curam (biru), pada t = ln ${M.AL}/${M.KL}.`,
    facts: () => [['P', `${M.L / 2}`], ['t', `${ff(M.TH, 3)} years`], ['dP/dt', `${M.RMAX} fish/year`]] },
  logiTangent: { text: "Garis singgung pada saat ini. Kemiringannya kP(1 − P/L): kecil di kedua ujung, terbesar di L/2.",
    facts: s => { const P = M.logi(at(s).tl); return [['P', ff(P, 0)], ['dP/dt', `${ff(M.logiRate(P), 1)} fish/year`]]; } },
  rateCurve: { text: `dP/dt terhadap P: parabola 0.6P(1 − P/1200), bernilai nol di P = 0 dan P = ${M.L}, tertinggi di titik tengah, P = ${M.L / 2}.`,
    facts: () => [['zeros', `P = 0, ${M.L}`], ['max', `${M.RMAX} di P = ${M.L / 2}`]] },
  rateNow: { text: "Titik merah adalah populasi saat ini, dibaca pada parabola laju. Titik bergerak ke kanan saat P bertambah: naik di parabola selama P < 600, turun setelahnya.",
    facts: s => { const P = M.logi(at(s).tl); return [['P', ff(P, 0)], ['dP/dt', `${ff(M.logiRate(P), 1)} fish/year`], ["pertumbuhannya", P < M.L / 2 ? "bertambah cepat" : "melambat"]]; } },
};

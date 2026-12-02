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
    kicker: "Bab 7", title: "Persamaan pembezaan", sub: "bagaimana kadar menentukan fungsi",
    body: `
      <p class="lede">Persamaan pembezaan menyatakan seberapa cepat suatu kuantiti berubah dalam sebutan kuantiti itu sendiri. Menyelesaikannya bermaksud mencari fungsi yang berubah dengan cara itu.</p>
      <p>Rajah ini ialah persamaan bagi populasi ikan dalam sebuah tasik:</p>
      <div class="eq">${tex(String.raw`\frac{dP}{dt} = ${M.KL}\,P\left(1 - \frac{P}{${M.L}}\right)`)}</div>
      <p>Pada setiap titik (<i>t</i>, <i>P</i>) ia memberi satu kecerunan, dilukis sebagai tembereng pendek. Setiap penyelesaian mengikut tembereng itu. Tasik yang diisi dengan ${M.COVER_P0.slice(0, 3).join(', ')} atau ${M.COVER_P0[3]} ikan semuanya berakhir pada saiz yang sama, ${M.L}, tanpa sesiapa menyelesaikan apa-apa.</p>
      <p>Bab ini menulis persamaan sedemikian daripada perkataan (7.1), menyemak penyelesaian yang dicadangkan (7.2), menggambarkannya (7.3, 7.4), melangkah di sepanjangnya (7.5), menyelesaikannya dengan tepat (7.6, 7.7), dan mengkaji dua model terpenting, pertumbuhan eksponen dan logistik (7.8, 7.9).</p>`,
    cam: cam('cover', 19, { az: 24, el: 13, dx: 0.4 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "Penyelesaian mengikut medan kecerunan",
  },
  {
    kicker: '7.1', title: "Pemodelan dengan persamaan pembezaan", sub: "ayat tentang kadar, sebagai persamaan",
    body: `
      <p class="lede">“Kopi menyejuk pada kadar berkadar dengan seberapa panas ia berbanding bilik.” Ayat itu ialah persamaan pembezaan.</p>
      <p>Kadarnya ialah <i>dT</i>/<i>dt</i>; seberapa panas ialah <i>T</i> − ${M.ROOM}; berkadar bermaksud gandaan malar, negatif kerana kopi panas menyejuk:</p>
      <div class="eq">${tex(String.raw`\frac{dT}{dt} = -k\,(T - ${M.ROOM})`)}</div>
      <p>Dengan <i>k</i> = ${M.KC} per minit, ia memberi kadar pada sebarang suhu, tanpa mengetahui <i>T</i>(<i>t</i>). Kecerunan tangen merah sentiasa −${M.KC} kali jurang biru.</p>
      <table class="data">
        <tr><th><i>T</i> (°C)</th>${[90, 55, 30, 20].map(T => `<td>${T}</td>`).join('')}</tr>
        <tr><th><i>dT</i>/<i>dt</i> (°C/min)</th>${[90, 55, 30, 20].map(T => `<td>${f(M.coffeeRate(T), 1)}</td>`).join('')}</tr>
      </table>
      <p>Begitu juga “berkadar dengan √<i>y</i>” ialah <i>dy</i>/<i>dt</i> = <i>k</i>√<i>y</i>, dan “bersama dengan <i>y</i> dan 100 − <i>y</i>” ialah <i>ky</i>(100 − <i>y</i>).</p>`,
    cam: cam('coffee', 19, { az: -8 }), lit: 'tangent', look: {}, scene: 'coffee',
    fig: "dT/dt = −0.1(T − 20)",
  },
  {
    kicker: '7.2', title: "Mengesahkan penyelesaian", sub: "gantikan, dan kedua-dua belah mesti sama",
    body: `
      <p class="lede">Suatu fungsi ialah penyelesaian jika memasukkannya ke dalam persamaan menjadikan kedua-dua belah sama bagi setiap <i>x</i> dalam suatu sela. Satu titik sahaja tidak cukup.</p>
      <p>Uji <i>y</i> = <i>x</i> − 1 + 2<i>e</i><sup>−<i>x</i></sup> dalam <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \frac{dy}{dx} &= 1 - 2e^{-x} \\ x - y &= x - (x - 1 + 2e^{-x}) \\ &= 1 - 2e^{-x} \end{aligned}`)}</div>
      <p>Keduanya sepadan, jadi ia ialah penyelesaian, dan <i>y</i>(0) = ${M.Y0} memilihnya. Sekarang <i>y</i> = <i>x</i> + 2<i>e</i><sup>−<i>x</i></sup>: terbitannya sama, 1 − 2<i>e</i><sup>−<i>x</i></sup>, tetapi <i>x</i> − <i>y</i> = −2<i>e</i><sup>−<i>x</i></sup>. Keduanya berbeza sebanyak 1 di mana-mana: bukan penyelesaian.</p>
      <p>Dalam rajah, setiap lengkung membawa tangennya (merah, kecerunan yang dimilikinya) dan satu tembereng berkecerunan <i>x</i> − <i>y</i> (biru, kecerunan yang dituntut oleh persamaan). Pada penyelesaian, keduanya bertindih.</p>
      <p>Terbitan kedua berfungsi dengan cara yang sama: <i>y</i> = sin 2<i>x</i> memberi <i>y</i>″ = −4 sin 2<i>x</i> = −4<i>y</i>, jadi ia menyelesaikan <i>y</i>″ = −4<i>y</i>.</p>`,
    cam: cam('verify', 17.5, { az: -6 }), lit: 'deSlopes', look: {}, scene: 'verify',
    fig: "Adakah kecerunan sepadan dengan x − y?",
  },
  {
    kicker: '7.3', title: "Melakar medan kecerunan", sub: "persamaan, dilukis titik demi titik",
    body: `
      <p class="lede">Persamaan pembezaan memberikan kecerunan pada setiap titik. Lukis satu tembereng pendek dengan kecerunan itu pada setiap titik grid: itulah medan kecerunan.</p>
      <p>Bagi <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i>, nilaikan pada setiap titik:</p>
      <table class="data">
        <tr><th>(<i>x</i>, <i>y</i>)</th>${[[0, 0], [1, 0], [0, 1], [2, -1], [-1, 2]].map(([x, y]) => `<td>(${f(x, 0)}, ${f(y, 0)})</td>`).join('')}</tr>
        <tr><th>kecerunan</th>${[[0, 0], [1, 0], [0, 1], [2, -1], [-1, 2]].map(([x, y]) => `<td>${f(M.F(x, y), 0)}</td>`).join('')}</tr>
      </table>
      <p>Jalan pintas menjimatkan kerja. Kecerunan adalah sama di sepanjang mana-mana garis <i>x</i> − <i>y</i> = <i>c</i>: pada <i>y</i> = <i>x</i> setiap tembereng adalah mendatar (garis putus-putus); satu langkah ke kanan daripadanya, pada <i>y</i> = <i>x</i> − 1, setiap kecerunan ialah 1. Bergerak ke kanan menaikkan kecerunan, bergerak ke atas menurunkannya, jadi bahagian kiri atas curam menurun dan bahagian kanan bawah curam menaik.</p>
      <p>Jika persamaan itu hanya melibatkan <i>x</i>, setiap lajur tembereng adalah selari; jika hanya <i>y</i>, setiap baris yang selari.</p>`,
    cam: cam('field', 17.5, { az: 8 }), lit: 'field', look: { trace: 0 }, scene: 'field',
    fig: "Medan kecerunan bagi dy/dx = x − y",
  },
  {
    kicker: '7.4', title: "Menaakul menggunakan medan kecerunan", sub: "mengikut tembereng",
    body: `
      <p class="lede">Lengkung penyelesaian menyentuh medan di mana-mana ia lalu. Mulakan pada satu titik dan ikut tembereng.</p>
      <p>Dari (0, ${M.Y0}) kecerunan ialah −1, jadi lengkung menurun. Ia mendatar apabila bertemu <i>y</i> = <i>x</i>, pada (ln 2, ln 2) ≈ (${f(M.XMIN)}, ${f(M.YMIN)}), titik terendahnya, kemudian menaik.</p>
      <p>Kecekungan juga datang daripada persamaan. Bezakan kedua-dua belah terhadap <i>x</i>, dengan mengingati bahawa <i>y</i> bergantung pada <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = 1 - \frac{dy}{dx} = 1 - x + y`)}</div>
      <p>Pada (0, ${M.Y0}) nilainya ialah ${f(1 - 0 + M.Y0, 0)} &gt; 0: cekung ke atas. Ia positif pada setiap titik di atas garis <i>y</i> = <i>x</i> − 1, jadi setiap penyelesaian di atas garis itu cekung ke atas, dan setiap penyelesaian di bawahnya cekung ke bawah.</p>
      <p>Garis itu sendiri (biru) ialah satu penyelesaian, dan apabila <i>x</i> membesar setiap penyelesaian lain, <i>y</i> = <i>x</i> − 1 + <i>Ce</i><sup>−<i>x</i></sup>, menghampirinya.</p>`,
    cam: cam('field', 17.5, { az: -8 }), lit: 'solution', look: { trace: 1 }, scene: 'trace',
    fig: "Penyelesaian dijejak melalui medan",
  },
  {
    kicker: "7.5 · BC", title: "Kaedah Euler", sub: "melangkah di sepanjang garis tangen",
    body: `
      <p class="lede">Apabila penyelesaian tidak dapat dicari dengan tepat, melangkahlah di sepanjangnya. Dari satu titik yang diketahui, bergerak sejauh <i>h</i> yang pendek di sepanjang tangen, kemudian hitung semula kecerunan di tempat anda mendarat. Dengan <i>x</i><sub><i>n</i>+1</sub> = <i>x</i><sub><i>n</i></sub> + <i>h</i>:</p>
      <div class="eq">${tex(String.raw`y_{n+1} = y_n + h \cdot f(x_n, y_n)`)}</div>
      <p>Bagi <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i> dari (0, ${M.Y0}) dengan <i>h</i> = ${M.H}:</p>
      <table class="data">
        <tr><th><i>x</i></th><th><i>y</i></th><th>kecerunan <i>x</i> − <i>y</i></th><th><i>h</i> · kecerunan</th></tr>
        ${[0, 1, 2, 3].map(eRow).join('')}
        <tr><td>${f(E5[4][0], 1)}</td><td>${f(E5[4][1], 3)}</td><td></td><td></td></tr>
      </table>
      <p>Jadi <i>y</i>(2) ≈ ${f(E5[4][1], 3)}. Nilai sebenar ialah 1 + 2<i>e</i><sup>−2</sup> = ${f(M.EXACT_E, 3)}. Anggaran ini terlalu rendah kerana penyelesaian itu cekung ke atas (7.4): setiap garis tangen terletak di bawah lengkung.</p>
      <p>Jika langkah dikurangkan separuh kepada ${M.HS[1]} hasilnya ${f(eu(M.HS[1]), 3)}; kepada ${M.HS[2]}, ${f(eu(M.HS[2]), 3)}. Setiap pengurangan separuh kira-kira mengurangkan ralat separuh (biru).</p>`,
    cam: cam('euler', 17, { az: 6 }), lit: 'euler', look: {}, scene: 'euler',
    fig: "Kaedah Euler, h = 0.5, 0.25, 0.125",
  },
  {
    kicker: '7.6', title: "Pemisahan pemboleh ubah", sub: "penyelesaian am",
    body: `
      <p class="lede">Jika <i>dy</i>/<i>dx</i> ialah fungsi <i>x</i> darab fungsi <i>y</i>, kumpulkan setiap <i>y</i> bersama <i>dy</i> di satu belah, setiap <i>x</i> bersama <i>dx</i> di belah yang lain, dan kamirkan kedua-dua belah.</p>
      <p>Selesaikan <i>dy</i>/<i>dx</i> = <i>y</i> cos <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int \frac{dy}{y} &= \int \cos x\,dx \\ \ln|y| &= \sin x + C \\ y &= Ae^{\sin x} \end{aligned}`)}</div>
      <p>Hanya satu pemalar diperlukan: pemalar daripada kedua-dua belah bergabung menjadi satu. Dengan mengeksponenkan, kita dapat |<i>y</i>| = <i>e</i><sup><i>C</i></sup><i>e</i><sup>sin <i>x</i></sup>, dan ± serta <i>e</i><sup><i>C</i></sup> bergabung menjadi satu pemalar <i>A</i>.</p>
      <p>Membahagi dengan <i>y</i> mengandaikan <i>y</i> ≠ 0, jadi semak <i>y</i> = 0 secara berasingan: ia juga satu penyelesaian (<i>A</i> = 0).</p>
      <p>Semak dengan membezakan: <i>Ae</i><sup>sin <i>x</i></sup> · cos <i>x</i> = <i>y</i> cos <i>x</i>. Inilah <b>penyelesaian am</b>: satu keluarga lengkung, satu bagi setiap <i>A</i>. Di sini <i>A</i> = <i>y</i>(0), kerana sin 0 = 0.</p>`,
    cam: cam('sep', 18, { az: -6 }), lit: 'sepLive', look: {}, scene: 'sep',
    fig: "y = Ae^(sin x), untuk banyak A",
  },
  {
    kicker: '7.7', title: "Penyelesaian khusus", sub: "satu lengkung, dan di mana ia berada",
    body: `
      <p class="lede">Syarat awal memilih satu lengkung daripada keluarga itu. Cari pemalar sebaik sahaja anda selesai mengamir, sebelum menyelesaikan untuk <i>y</i>.</p>
      <p>Selesaikan <i>dy</i>/<i>dx</i> = 2<i>xy</i>² dengan <i>y</i>(0) = 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int y^{-2}\,dy &= \int 2x\,dx \\ -\frac{1}{y} &= x^2 + C \end{aligned}`)}</div>
      <p>Pada <i>x</i> = 0, <i>y</i> = 1: −1 = 0 + <i>C</i>, jadi <i>C</i> = ${M.DOM_C}. Maka −1/<i>y</i> = <i>x</i>² − 1, dan</p>
      <div class="eq">${tex(String.raw`y = \frac{1}{1 - x^2}, \qquad -1 < x < 1`)}</div>
      <p>Domain penting. Satu penyelesaian mesti terbezakan pada suatu <b>selang</b> yang mengandungi titik awal. Rumus itu gagal pada <i>x</i> = ±1, jadi penyelesaian khusus hanyalah bahagian tengah. Bahagian kelabu juga memenuhi persamaan, tetapi asimptot memisahkannya daripada (0, 1).</p>`,
    cam: cam('dom', 19.5, { az: 6 }), lit: 'domSol', look: {}, scene: 'dom',
    fig: "y = 1/(1 − x²), pada −1 < x < 1",
  },
  {
    kicker: '7.8', title: "Model eksponen", sub: "dy/dt = ky",
    body: `
      <p class="lede">Apabila suatu kuantiti berubah pada kadar berkadar dengan dirinya sendiri, penyelesaiannya sentiasa eksponen:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dt} = ky \quad\Rightarrow\quad y = y_0\,e^{kt}`)}</div>
      <p>(Pisahkan: ∫ <i>dy</i>/<i>y</i> = ∫ <i>k dt</i>, jadi ln|<i>y</i>| = <i>kt</i> + <i>C</i>.) <i>k</i> &gt; 0 ialah pertumbuhan, <i>k</i> &lt; 0 ialah pereputan. Satu kultur ${M.P0} bakteria berganda setiap ${M.TD} jam:</p>
      <div class="eq">${tex(String.raw`e^{${M.TD}k} = 2 \;\Rightarrow\; k = \frac{\ln 2}{${M.TD}} \approx ${f(M.KG, 4)}`)}</div>
      <p>Selepas 10 jam, <i>P</i> = ${M.P0}<i>e</i><sup>10<i>k</i></sup> = ${M.P0} · 2<sup>2.5</sup> ≈ ${Math.round(M.grow(10))}. Apabila <i>P</i> = ${4 * M.P0}, ia membesar pada <i>kP</i> = ${f(M.KG * 4 * M.P0, 1)} bakteria sejam: semakin besar, semakin cepat ia membesar.</p>
      <p>Kopi dalam 7.1 juga sesuai: lebihan suhunya <i>D</i> = <i>T</i> − ${M.ROOM} mematuhi <i>dD</i>/<i>dt</i> = −${M.KC}<i>D</i>, jadi <i>T</i> = ${M.ROOM} + ${M.T0 - M.ROOM}<i>e</i><sup>−${M.KC}<i>t</i></sup>, ${f(M.coffee(10), 1)} °C selepas 10 minit.</p>`,
    cam: cam('exp', 18.5, { az: -6 }), lit: 'growTangent', look: {}, scene: 'exp',
    fig: "P = 500e^(kt), berganda setiap 4 j",
  },
  {
    kicker: "7.9 · BC", title: "Model logistik", sub: "pertumbuhan dengan had atas",
    body: `
      <p class="lede">Populasi sebenar tidak boleh bertambah secara eksponen selama-lamanya. Persamaan logistik memperlahankan pertumbuhan apabila <i>P</i> menghampiri muatan tampung <i>L</i>:</p>
      <div class="eq">${tex(String.raw`\frac{dP}{dt} = kP\left(1 - \frac{P}{L}\right)`)}</div>
      <p>Bacalah tanpa menyelesaikannya. Untuk <i>P</i> kecil ia hampir <i>kP</i>: eksponen. Apabila <i>P</i> → <i>L</i> kadar → 0. Di atas <i>L</i> kadar negatif, jadi <i>P</i> jatuh semula. <i>P</i> = 0 dan <i>P</i> = <i>L</i> ialah penyelesaian malar, dan bagi sebarang <i>P</i>(0) &gt; 0, <i>P</i> → <i>L</i>.</p>
      <p>Sebagai fungsi <i>P</i>, kadar itu ialah parabola (di bawah), tertinggi di tengah-tengah antara puncanya. Jadi pertumbuhan paling cepat pada <b><i>P</i> = <i>L</i>/2</b>, di mana <i>P</i>(<i>t</i>) mempunyai titik lengkokan.</p>
      <p>Sebuah tasik menampung paling banyak <i>L</i> = ${M.L} ikan; <i>k</i> = ${M.KL} setahun; ia ditebar dengan ${M.PL0}. Pertumbuhan paling cepat pada ${M.L / 2} ikan, pada ${f(M.KL)} · ${M.L / 2}(1 − ½) = ${M.RMAX} ikan setahun. Dengan penyelesaian <i>P</i> = ${M.L}/(1 + ${M.AL}<i>e</i><sup>−${M.KL}<i>t</i></sup>), itu berlaku pada <i>t</i> = ln ${M.AL}/${M.KL} ≈ ${f(M.TH)} tahun.</p>`,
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
  coverField: { text: `Setiap tembereng ialah kecerunan dP/dt pada titiknya. Ia hanya bergantung pada P, jadi setiap baris tembereng adalah selari: mendatar pada P = 0 dan P = ${M.L}, paling curam pada P = ${M.L / 2}, dan menghala ke bawah di atas ${M.L}.`,
    facts: () => [['equation', `dP/dt = ${M.KL}P(1 − P/${M.L})`], ["kecerunan pada P = 600", `${M.RMAX} per unit t`], ["kecerunan pada P = 1400", ff(M.logiRate(1400), 1)]] },
  coverSols: { text: "Empat penyelesaian, satu bagi setiap saiz permulaan. Tiada yang bersilang dengan yang lain: melalui setiap titik hanya ada satu penyelesaian. Kesemuanya menjadi mendatar pada muatan tampung.",
    facts: s => { const t = M.coverT(s.c); return [['t', ff(t)], ...M.COVER_P0.map(p => [`dari P(0) = ${p}`, ff(M.logi(t, p), 0)])]; } },
  coverL: { text: `Pada garis P = ${M.L} kecerunan ialah sifar, jadi populasi tepat ${M.L} kekal di situ: satu penyelesaian keseimbangan. Populasi di bawahnya naik ke arahnya; di atasnya, ia jatuh ke arahnya.`,
    facts: () => [["dP/dt pada P = L", '0']] },
  coffeeCurve: { text: `Suhu kopi sepanjang setengah jam. Diperoleh dalam 7.8: T = ${M.ROOM} + ${M.T0 - M.ROOM}e^(−${M.KC}t). Penyejukan cepat pada mulanya, lebih perlahan apabila menghampiri suhu bilik.`,
    facts: s => { const t = at(s).tc; return [['t', `${ff(t, 1)} min`], ['T', `${ff(M.coffee(t), 1)} °C`]]; } },
  room: { text: `Pada T = ${M.ROOM} model memberikan dT/dt = 0: kopi pada suhu bilik kekal di situ. Lengkung menghampiri garis ini tetapi tidak pernah sampai kepadanya.`,
    facts: () => [['T', `${M.ROOM} °C`], ['dT/dt', '0']] },
  gap: { text: "T − 20, berapa panas lebihnya berbanding bilik. Model menyatakan kadar penyejukan ialah nilai ini darab 0.1, jadi apabila beza itu mengecil penyejukan menjadi perlahan.",
    facts: s => { const T = M.coffee(at(s).tc); return [["T − 20", `${ff(T - M.ROOM, 1)} °C`], ["× −0.1 = dT/dt", `${ff(M.coffeeRate(T))} °C/min`]]; } },
  tangent: { text: "Garis tangen pada saat semasa. Kecerunannya ialah dT/dt, dan persamaan pembezaan memberikannya daripada suhu sahaja.",
    facts: s => { const t = at(s).tc, T = M.coffee(t); return [['t', `${ff(t, 1)} min`], ['T', `${ff(T, 1)} °C`], ["dT/dt = −0.1(T − 20)", `${ff(M.coffeeRate(T))} °C/min`]]; } },
  good: { text: "Kecerunan lengkung ini sama dengan x − y pada setiap titik di atasnya, jadi ia ialah satu penyelesaian. Ia juga melalui (0, 1).",
    facts: s => { const x = at(s).x, y = M.sol(x); return [['x', ff(x)], ['y', ff(y)], ['dy/dx', ff(M.dsol(x))], ["x − y", ff(M.F(x, y))]]; } },
  bad: { text: "Bentuk sama, satu unit lebih tinggi. Kecerunannya sama dengan kecerunan penyelesaian, tetapi kerana y lebih besar 1, x − y lebih kecil 1. Kedua-dua belah tidak pernah sepadan.",
    facts: s => { const x = at(s).x, y = M.wrong(x); return [['x', ff(x)], ['y', ff(y)], ['dy/dx', ff(M.dsol(x))], ["x − y", ff(M.F(x, y))], ['difference', "1, sentiasa"]]; } },
  tangents: { text: "Merah: tangen kepada setiap lengkung, kecerunan yang sebenarnya dimilikinya. Kedua-dua lengkung adalah selari, jadi kedua-dua tangen mempunyai kecerunan yang sama, 1 − 2e^(−x).",
    facts: s => { const x = at(s).x; return [['x', ff(x)], ["kecerunan kedua-duanya", ff(M.dsol(x))]]; } },
  deSlopes: { text: "Biru: apa yang dituntut oleh persamaan pada titik yang sama, kecerunan x − y. Pada penyelesaian ia tersembunyi di dalam tangen merah; pada lengkung yang satu lagi ia menghala ke arah yang salah.",
    facts: s => { const x = at(s).x; return [["pada penyelesaian", ff(M.F(x, M.sol(x)))], ["pada calon", ff(M.F(x, M.wrong(x)))], ["kecerunan tangen", ff(M.dsol(x))]]; } },
  field: { text: "Empat puluh sembilan tembereng, satu pada setiap titik integer dari −3 hingga 3. Setiap satu berkecerunan x − y. Di sepanjang mana-mana garis pepenjuru x − y = c semuanya selari.",
    facts: s => { const n = M.sketchCount(s.c), i = Math.min(n, M.SKETCH_N - 1), x = M.GRID[i % 7], y = M.GRID[6 - Math.floor(i / 7)]; return [['drawn', `${n} of ${M.SKETCH_N}`], ['at', `(${ff(x, 0)}, ${ff(y, 0)})`], ["kecerunan x − y", ff(M.F(x, y), 0)]]; } },
  isocline: { text: "Setiap titik dengan y = x mempunyai kecerunan x − y = 0, jadi penyelesaian hanya merentasi garis ini apabila ia mendatar: titik terendahnya.",
    facts: () => [["kecerunan padanya", '0']] },
  straight: { text: "Pada y = x − 1 kecerunan medan ialah x − (x − 1) = 1, dan garis itu sendiri berkecerunan 1. Jadi garis itu ialah satu penyelesaian, iaitu yang dengan C = 0, dan setiap penyelesaian lain menghampirinya.",
    facts: () => [['C', '0'], ['slope', "1 di mana-mana"], ['d²y/dx²', '0']] },
  family: { text: "Penyelesaian daripada titik permulaan lain: y = x − 1 + Ce^(−x) untuk C = 4 dan C = −1. Yang di atas garis biru cekung ke atas, yang di bawah cekung ke bawah.",
    facts: () => [["C = 4", "y(0) = 3"], ["C = −1", "y(0) = −2"]] },
  solution: { text: "Penyelesaian yang melalui (0, 1), dijejak: menyentuh setiap tembereng yang ditemuinya. Ia menurun, mendatar pada y = x, dan naik ke arah y = x − 1.",
    facts: s => { const x = at(s).xt, y = M.sol(x); return [['x', ff(x)], ['y', ff(y)], ["dy/dx = x − y", ff(M.F(x, y))], ["d²y/dx² = 1 − x + y", ff(1 - x + y)]]; } },
  lowest: { text: "Di mana penyelesaian bertemu y = x, kecerunannya ialah 0. Terbitan kedua di situ ialah 1 − 0 = 1 > 0, jadi ini ialah minimum.",
    facts: () => [["x = ln 2", ff(M.XMIN, 4)], ['y', ff(M.YMIN, 4)], ['dy/dx', '0'], ['d²y/dx²', '1']] },
  eField: { text: "Medan yang sama seperti 7.3, secara samar. Kaedah Euler membaca satu tembereng pada setiap langkah, pada titik yang telah dicapainya.",
    facts: () => [['equation', "dy/dx = x − y"]] },
  exact: { text: `Penyelesaian sebenar y = x − 1 + 2e^(−x). Ia cekung ke atas pada seluruh selang, jadi setiap langkah tangen jatuh di bawahnya.`,
    facts: () => [['y(2)', ff(M.EXACT_E, 4)]] },
  euler: { text: "Setiap langkah merah bergerak sepanjang tangen pada permulaannya sejauh h, kemudian cerun baharu dibaca. Langkah yang lebih kecil mengikut lengkung dengan lebih rapat.",
    facts: s => { const { ep, pts } = at(s), k = Math.min(Math.floor(ep.shown), ep.n), [x, y] = pts[k]; return [['h', `${ep.h}`], ["langkah dilukis", `${k} of ${ep.n}`], ['at', `(${ff(x, 3)}, ${ff(y, 3)})`], ["anggaran y(2)", ff(pts[ep.n][1], 4)]]; } },
  table: { text: "Empat langkah dalam jadual, h = 0.5, dikekalkan dalam warna kelabu. Bucu-bucunya ialah baris jadual: (0, 1), (0.5, 0.5), (1, 0.5), (1.5, 0.75), (2, 1.125).",
    facts: () => M.EULER.map(([x, y]) => [`x = ${x}`, `y ≈ ${y}`]) },
  error: { text: "Jurang pada x = 2 antara nilai sebenar dengan anggaran. Jurang ini menjadi kira-kira separuh setiap kali h dibahagi dua.",
    facts: s => { const { ep, pts } = at(s); return [['h', `${ep.h}`], ['estimate', ff(pts[ep.n][1], 4)], ['true', ff(M.EXACT_E, 4)], ['error', ff(M.EXACT_E - pts[ep.n][1], 4)]]; } },
  sepField: { text: "Medan bagi dy/dx = y cos x. Mendatar pada paksi-x (y = 0) dan di mana-mana cos x = 0, iaitu pada x = ±π/2, 3π/2, …",
    facts: () => [["mendatar pada", "y = 0, x = π/2 + nπ"]] },
  sepFamily: { text: "Penyelesaian am y = Ae^(sin x), dilukis untuk A = ±0.5, ±1, ±1.5. Setiap satu ialah A kali gelombang yang sama; ia tidak pernah bersilang.",
    facts: () => [['A', '±0.5, ±1, ±1.5'], ['period', '2π']] },
  sepLive: { text: "Satu ahli keluarga lengkung, dengan A bergerak melalui nilai-nilainya. Di mana ia memotong paksi-y, y = A, kerana sin 0 = 0. A = 0 memberikan penyelesaian y = 0.",
    facts: s => { const A = M.sepC(s.c); return [["A = y(0)", ff(A)], ['highest', `${ff(A * Math.E)} pada x = π/2`], ['lowest', `${ff(A / Math.E)} pada x = −π/2`]]; } },
  domSol: { text: "Penyelesaian khusus: bahagian y = 1/(1 − x²) yang melalui (0, 1). Ia naik tanpa had apabila x menghampiri ±1, jadi ia tidak boleh disambung melepasinya.",
    facts: s => { const x = M.domX(s.c), y = M.domSol(x); return [['x', ff(x)], ['y', ff(y)], ["dy/dx = 2xy²", ff(2 * x * y * y)]]; } },
  outside: { text: "Untuk |x| > 1, rumus yang sama memenuhi dy/dx = 2xy², tetapi bahagian ini tidak bersambung dengan titik awal, jadi ia bukan sebahagian daripada penyelesaian ini.",
    facts: () => [["y pada x = 2", ff(M.domSol(2), 3)], ["bahagian daripada penyelesaian?", 'no']] },
  asymptotes: { text: "Di mana 1 − x² = 0, penyelesaian tidak tertakrif. Selang penyelesaian khusus berhenti pada putusan pertama di setiap sisi x = 0.",
    facts: () => [['at', "x = −1 dan x = 1"], ['domain', "−1 < x < 1"]] },
  start: { text: "Syarat awal y(0) = 1 menentukan pemalar: −1/1 = 0² + C, jadi C = −1.",
    facts: () => [['x', '0'], ['y', '1'], ['C', `${M.DOM_C}`.replace('-', '−')]] },
  growCurve: { text: `P = ${M.P0}e^(kt) dengan k = ln 2/${M.TD}. Eksponen: ia bertambah dengan faktor yang sama dalam masa yang sama.`,
    facts: s => { const t = at(s).tg; return [['t', `${ff(t, 1)} h`], ['P', ff(M.grow(t), 0)]]; } },
  doubling: { text: `Setiap ${M.TD} jam P menjadi dua kali ganda, walau apa pun saiznya: ${M.P0}, ${2 * M.P0}, ${4 * M.P0}, ${8 * M.P0}. Masa penggandaan ialah ln 2/k.`,
    facts: () => [["masa penggandaan", `${M.TD} h`], ["k = ln 2/4", ff(M.KG, 4)]] },
  growTangent: { text: "Cerun tangen ialah dP/dt = kP: berkadar dengan ketinggian titik, jadi lengkung semakin curam apabila naik.",
    facts: s => { const t = at(s).tg, P = M.grow(t); return [['P', ff(P, 0)], ["dP/dt = kP", `${ff(M.KG * P, 1)} sejam`]]; } },
  logiCurve: { text: `Lengkung logistik: perlahan pada mulanya, paling laju pada P = ${M.L / 2}, kemudian mendatar pada ${M.L}. Ia berbentuk S, dengan titik lengkok balas di pertengahan.`,
    facts: s => { const t = at(s).tl; return [['t', `${ff(t)} years`], ['P', ff(M.logi(t), 0)]]; } },
  carrying: { text: `Muatan tampung. dP/dt = 0 apabila P = ${M.L}, jadi P menghampiri garis ini apabila t → ∞.`,
    facts: () => [['L', `${M.L}`], ["had P(t)", `${M.L}`]] },
  half: { text: `Separuh muatan tampung, ${M.L / 2} ekor ikan. Lengkung melaluinya pada titik paling curam (biru), pada t = ln ${M.AL}/${M.KL}.`,
    facts: () => [['P', `${M.L / 2}`], ['t', `${ff(M.TH, 3)} years`], ['dP/dt', `${M.RMAX} fish/year`]] },
  logiTangent: { text: "Tangen pada saat semasa. Cerunnya kP(1 − P/L): kecil di kedua-dua hujung, terbesar pada L/2.",
    facts: s => { const P = M.logi(at(s).tl); return [['P', ff(P, 0)], ['dP/dt', `${ff(M.logiRate(P), 1)} fish/year`]]; } },
  rateCurve: { text: `dP/dt melawan P: parabola 0.6P(1 − P/1200), sifar pada P = 0 dan P = ${M.L}, tertinggi di titik tengah, P = ${M.L / 2}.`,
    facts: () => [['zeros', `P = 0, ${M.L}`], ['max', `${M.RMAX} pada P = ${M.L / 2}`]] },
  rateNow: { text: "Titik merah ialah populasi sekarang, dibaca pada parabola kadar. Ia bergerak ke kanan apabila P bertambah: naik di parabola semasa P < 600, turun selepas itu.",
    facts: s => { const P = M.logi(at(s).tl); return [['P', ff(P, 0)], ['dP/dt', `${ff(M.logiRate(P), 1)} fish/year`], ["pertumbuhan ialah", P < M.L / 2 ? "memecut" : "menyahpecut"]]; } },
};

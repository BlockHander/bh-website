// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex(s), ti = s => tex.inline(s);
const G = M.GEAR;
// worked numbers
const U0 = M.g(M.X0), GP0 = M.gp(M.X0), FP0 = M.fp(U0), HP0 = M.hp(M.X0);
const CS0 = M.circSlope(...M.P0), CY0 = M.circY2(...M.P0);
const FS0 = M.folSlope(...M.FOL_P);
const DINV = 1 / M.invp(M.IA);
const S06 = M.asinp(M.TX), T06 = M.atanp(M.TX);
const QP2 = M.qp(M.SX);
const sd = n => M.sd(n, M.HX);

export const PAGES = [
  {
    kicker: "Bab 3", title: "Fungsi komposisi, implisit, dan invers", sub: "aturan rantai dan kerabatnya",
    body: `
      <p class="lede">Kebanyakan fungsi dibangun dengan memasukkan satu fungsi ke fungsi lain. Turunannya berasal dari satu aturan: laju perubahan dikalikan sepanjang rantai.</p>
      <p>Putar roda gigi besar satu kali, dan roda gigi kecil pada poros tengah berputar ${M.DU_DX} kali; poros itu memutar roda gigi terakhir ${M.DY_DU} kali untuk setiap putarannya. Jadi roda gigi terakhir berputar ${M.DU_DX} × ${M.DY_DU} = ${M.DY_DX} kali lebih cepat daripada yang pertama.</p>
      <p>Itulah <b>aturan rantai</b>. Sisa bab ini memakainya untuk menurunkan kurva yang bukan fungsi sama sekali (<b>turunan implisit</b>), mencari kemiringan suatu <b>invers</b> tanpa rumusnya, dan mencari turunan dari turunan.</p>`,
    cam: { target: [ST.gears - 0.95, -0.35, 0], az: 24, el: 16, dist: 19 }, lit: 'gearX', look: {}, scene: 'gears',
    fig: "Rangkaian roda gigi: laju saling dikalikan",
  },
  {
    kicker: '3.1', title: "Aturan rantai", sub: "laju saling dikalikan",
    body: `
      <p class="lede">Jika <i>y</i> bergantung pada <i>u</i> dan <i>u</i> bergantung pada <i>x</i>, maka <i>y</i> berubah terhadap <i>x</i> sebesar hasil kali kedua laju itu.</p>
      <p>Hitung giginya. ${G.Nx} gigi roda <i>x</i> menggerakkan ${G.Nx} gigi dari pinion bergigi ${G.Nu}, jadi <i>du</i>/<i>dx</i> = ${G.Nx}/${G.Nu} = ${M.DU_DX}. Roda bergigi ${G.Nu2} pada poros <i>u</i> menggerakkan roda <i>y</i> bergigi ${G.Ny}: <i>dy</i>/<i>du</i> = ${M.DY_DU}.</p>
      <div class="eq">${t(String.raw`\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx} = ${M.DY_DU}\cdot ${M.DU_DX} = ${M.DY_DX}`)}</div>
      <p>Dalam notasi fungsi, untuk <i>y</i> = <i>f</i>(<i>g</i>(<i>x</i>)):</p>
      <div class="eq">${t(String.raw`\frac{d}{dx}\,f\big(g(x)\big) = f'\big(g(x)\big)\cdot g'(x)`)}</div>
      <p>Turunan fungsi luar, <b>dievaluasi di fungsi dalam</b>, dikali turunan fungsi dalam. Contohnya ${ti(String.raw`\frac{d}{dx}(x^2+1)^{5} = 5(x^2+1)^4\cdot 2x`)}.</p>
      <p>Roda gigi berputar dengan laju konstan; kebanyakan rantai tidak. Aturannya tetap berlaku pada setiap saat, dengan setiap laju diambil di tempat rantai berada pada saat itu.</p>`,
    cam: { target: [ST.gears - 0.95, -0.4, 0], az: -8, el: 6, dist: 20 }, lit: 'gearU', look: {}, scene: 'gears',
    fig: "du/dx = 3, dy/du = 2, dy/dx = 6",
  },
  {
    kicker: '3.2', title: "Aturan rantai pada grafik", sub: "satu kemiringan dari dua",
    body: `
      <p class="lede">Untuk <i>h</i>(<i>x</i>) = sin(<i>x</i>²), fungsi dalamnya <i>u</i> = <i>x</i>², fungsi luarnya sin <i>u</i>. Titik merah bergerak di ketiga grafik sekaligus.</p>
      <div class="eq">${t(String.raw`h'(x) = \cos(x^2)\cdot 2x`)}</div>
      <p>Pada <i>x</i> = ${M.X0}:</p>
      <table class="data">
        <tr><td>dalam, <i>u</i> = ${M.X0}² = ${U0}</td><td><i>g</i>′(${M.X0}) = 2(${M.X0}) = ${f(GP0)}</td></tr>
        <tr><td>luar, pada <i>u</i> = ${U0}</td><td><i>f</i>′(${U0}) = cos ${U0} = ${f(FP0, 3)}</td></tr>
        <tr><td>komposit</td><td><i>h</i>′(${M.X0}) = ${f(FP0, 3)} × ${f(GP0)} = ${f(HP0, 3)}</td></tr>
      </table>
      <p>Dua kesalahan yang perlu dihindari: <i>f</i>′ harus diambil di <i>g</i>(<i>x</i>), bukan di <i>x</i>; dan lupa faktor 2<i>x</i> menghasilkan cos(<i>x</i>²), kemiringan grafik tengah, bukan yang benar.</p>
      <p>Di mana <i>x</i>² = π/2, grafik tengah datar, jadi grafik kanan juga: <i>h</i> mencapai puncak di <i>x</i> = √(π/2) = ${f(Math.sqrt(Math.PI / 2), 3)}.</p>`,
    cam: { target: [ST.chain + 0.1, 0.25, 0], az: 0, el: 3, dist: 36 }, lit: 'comp', look: {}, scene: 'chain',
    fig: "u = x², y = sin u, y = sin(x²)",
  },
  {
    kicker: '3.3', title: "Diferensiasi implisit", sub: "kemiringan tanpa menyelesaikan y",
    body: `      <p class="lede">Lingkaran <i>x</i>² + <i>y</i>² = ${M.R * M.R} bukan grafik dari satu fungsi, tetapi memiliki garis singgung di setiap titik. Turunkan kedua ruas terhadap <i>x</i>, dengan memperlakukan <i>y</i> sebagai fungsi dari <i>x</i>.</p>
      <div class="eq">${t(String.raw`2x + 2y\,\frac{dy}{dx} = 0 \quad\Rightarrow\quad \frac{dy}{dx} = -\frac{x}{y}`)}</div>
      <p>Suku <i>y</i>² diturunkan menjadi 2<i>y</i> · <i>dy</i>/<i>dx</i>: aturan rantai, dengan <i>y</i> sebagai fungsi dalam. Lalu selesaikan untuk <i>dy</i>/<i>dx</i>.</p>
      <p>Di (${M.P0[0]}, ${M.P0[1]}) gradiennya −${M.P0[0]}/${M.P0[1]} = ${f(CS0)}, dan persamaan garis singgungnya adalah</p>
      <div class="eq">${t(String.raw`y - ${M.P0[1]} = -\tfrac{${M.P0[0]}}{${M.P0[1]}}\,(x - ${M.P0[0]})`)}</div>
      <p>Jari-jari ke titik itu memiliki gradien ${M.P0[1]}/${M.P0[0]}: garis singgung tegak lurus terhadapnya, sesuai dengan yang dikatakan geometri. Di titik <i>y</i> = 0, yaitu (±${M.R}, 0), rumus itu membagi dengan nol: garis singgung di sana vertikal.</p>`,
    cam: { target: [ST.circle, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'circPt', look: {}, scene: 'circle',
    fig: "x² + y² = 25",
  },
  {
    kicker: '3.4', title: "Kurva yang tak bisa diselesaikan dengan rumus", sub: "folium Descartes",
    body: `      <p class="lede">Kurva <i>x</i>³ + <i>y</i>³ = ${M.FOL.k}<i>xy</i> membentuk simpul yang berpotongan dengan dirinya sendiri. Menyelesaikan untuk <i>y</i> hampir mustahil; menurunkan secara implisit justru rutin.</p>
      <div class="eq">${t(String.raw`3x^2 + 3y^2\,y' = 6y + 6x\,y'`)}</div>
      <p>Aturan hasil kali pada 6<i>xy</i> menghasilkan dua suku. Kumpulkan suku-suku <i>y</i>′ di satu ruas lalu faktorkan:</p>
      <div class="eq">${t(String.raw`y' = \frac{2y - x^2}{y^2 - 2x}`)}</div>
      <p>Di (${M.FOL_P[0]}, ${M.FOL_P[1]}), yang terletak pada kurva karena 27 + 27 = 54: <i>y</i>′ = (6 − 9)/(9 − 6) = ${f(FS0, 0)}, sehingga garis singgungnya <i>y</i> = −<i>x</i> + 6.</p>
      <p>Garis singgung <b>horizontal</b> jika pembilangnya nol dan penyebutnya tidak: 2<i>y</i> = <i>x</i>², di (${f(M.FOL_H[0])}, ${f(M.FOL_H[1])}). Garis singgung <b>vertikal</b> jika penyebutnya nol: (${f(M.FOL_V[0])}, ${f(M.FOL_V[1])}). Di titik asal keduanya nol dan kurva memotong dirinya sendiri.</p>`,
    cam: { target: [ST.folium + 0.25, 0.25, 0], az: 0, el: 4, dist: 27 }, lit: 'folPt', look: {}, scene: 'folium',
    fig: "x³ + y³ = 6xy",
  },
  {
    kicker: '3.5', title: "Turunan fungsi invers", sub: "tinggi dan jarak mendatar bertukar tempat",
    body: `      <p class="lede">Grafik <i>f</i>⁻¹ adalah grafik <i>f</i> yang dicerminkan terhadap garis <i>y</i> = <i>x</i>. Pencerminan menukar setiap kenaikan dengan jalurnya, sehingga gradien menjadi kebalikannya.</p>
      <p>Jika <i>f</i>(<i>a</i>) = <i>b</i>, maka</p>
      <div class="eq">${t(String.raw`\big(f^{-1}\big)'(b) = \frac{1}{f'(a)} = \frac{1}{f'\big(f^{-1}(b)\big)}`)}</div>
      <p>Untuk <i>f</i>(<i>x</i>) = <i>x</i>³ + <i>x</i>, tentukan (<i>f</i>⁻¹)′(${M.IB}) tanpa rumus untuk <i>f</i>⁻¹:</p>
      <table class="data">
        <tr><td>1. <i>a</i> mana yang memenuhi <i>f</i>(<i>a</i>) = ${M.IB}?</td><td><i>a</i> = ${M.IA}</td></tr>
        <tr><td>2. gradien <i>f</i> di sana</td><td><i>f</i>′(${M.IA}) = 3(${M.IA})² + 1 = ${M.invp(M.IA)}</td></tr>
        <tr><td>3. ambil kebalikannya</td><td>(<i>f</i>⁻¹)′(${M.IB}) = 1/${M.invp(M.IA)} = ${f(DINV)}</td></tr>
      </table>
      <p>Jebakannya adalah 1/<i>f</i>′(${M.IB}) = 1/${M.invp(M.IB)}: <i>f</i>′ seharusnya dihitung di ${M.IA}, titik yang dicerminkan ke (${M.IB}, ${M.IA}). Jika <i>f</i>′(<i>a</i>) = 0, <i>f</i>⁻¹ memiliki garis singgung vertikal.</p>`,
    cam: { target: [ST.inverse + 0.85, 0.85, 0.3], az: -24, el: 18, dist: 25 }, lit: 'flip', look: {}, scene: 'inverse',
    fig: "f(x) = x³ + x, dicerminkan terhadap y = x",
  },
  {
    kicker: '3.6', title: "Fungsi trigonometri invers", sub: "kemiringan dari sebuah segitiga",
    body: `      <p class="lede">Misalkan <i>y</i> = arcsin <i>x</i>, sehingga sin <i>y</i> = <i>x</i> dengan −π/2 ≤ <i>y</i> ≤ π/2. Dengan penurunan implisit, cos <i>y</i> · <i>dy</i>/<i>dx</i> = 1:</p>
      <div class="eq">${t(String.raw`\frac{dy}{dx} = \frac{1}{\cos y} = \frac{1}{\sqrt{1-x^2}}`)}</div>
      <p>Segitiga mengubah cos <i>y</i> kembali menjadi <i>x</i>: sisi miring 1, sisi depan <i>x</i>, sisi samping √(1 − <i>x</i>²), positif karena |<i>y</i>| ≤ π/2. Langkah yang sama menghasilkan yang lain:</p>
      <table class="data">
        <tr><th>fungsi</th><th>turunan</th><th>di <i>x</i> = ${M.TX}</th></tr>
        <tr><td>arcsin <i>x</i></td><td>${ti(String.raw`\frac{1}{\sqrt{1-x^2}}`)}</td><td>1/${f(Math.sqrt(1 - M.TX ** 2), 1)} = ${f(S06)}</td></tr>
        <tr><td>arccos <i>x</i></td><td>${ti(String.raw`-\frac{1}{\sqrt{1-x^2}}`)}</td><td>${f(-S06)}</td></tr>
        <tr><td>arctan <i>x</i></td><td>${ti(String.raw`\frac{1}{1+x^2}`)}</td><td>1/${f(1 + M.TX ** 2)} = ${f(T06, 3)}</td></tr>
      </table>
      <p>Jika ada fungsi dalam, tambahkan aturan rantai: ${ti(String.raw`\frac{d}{dx}\arctan(3x) = \frac{3}{1+9x^2}`)}.</p>`,
    cam: { target: [ST.trig + 0.3, 0, 0], az: 0, el: 4, dist: 27 }, lit: 'arcsin', look: {}, scene: 'trig',
    fig: "arcsin x dan arctan x",
  },
  {
    kicker: '3.7', title: "Memilih prosedur", sub: "baca operasi yang paling luar",
    body: `      <p class="lede">Sebelum menurunkan, tanyakan apa operasi <b>terakhir</b> saat kamu menghitung nilai fungsi. Itu menentukan aturan yang dipakai lebih dulu.</p>
      <table class="data">
        <tr><th>fungsinya berupa</th><th>gunakan</th></tr>
        <tr><td>hasil kali <i>uv</i></td><td>aturan hasil kali</td></tr>
        <tr><td>hasil bagi <i>u</i>/<i>v</i></td><td>aturan hasil bagi</td></tr>
        <tr><td>fungsi dari fungsi</td><td>aturan rantai</td></tr>
      </table>
      <p>Sering ada dua cara. Untuk <i>q</i>(<i>x</i>) = <i>x</i>/(<i>x</i>² + 1): aturan hasil bagi, atau aturan hasil kali pada <i>x</i>(<i>x</i>² + 1)<sup>−1</sup>:</p>
      <div class="eq">${t(String.raw`q'(x) = \frac{(x^2+1) - 2x^2}{(x^2+1)^2}`)}</div>
      <div class="eq">${t(String.raw`q'(x) = \frac{1}{x^2+1} - \frac{2x^2}{(x^2+1)^2}`)}</div>
      <p>Keduanya menyederhana menjadi (1 − <i>x</i>²)/(<i>x</i>² + 1)², sehingga <i>q</i>′(${M.SX}) = −3/25 = ${f(QP2)}. <i>q</i>′ yang biru adalah gradien garis singgung merah: nol di ±1, tempat <i>q</i> berbalik arah.</p>`,
    cam: { target: [ST.select, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'q', look: {}, scene: 'select',
    fig: 'q(x) = x/(x² + 1) and q′(x)',
  },
  {
    kicker: '3.8', title: "Turunan tingkat tinggi", sub: "turunan dari turunan",
    body: `      <p class="lede">Turunan <i>f</i>′ memiliki turunan sendiri: <i>f</i>″, yaitu <b>turunan kedua</b>, atau <i>d</i>²<i>y</i>/<i>dx</i>². Ini mengukur seberapa cepat gradien berubah.</p>
      <p>Untuk <i>f</i>(<i>x</i>) = sin 2<i>x</i>, setiap langkah adalah aturan rantai dan memunculkan satu faktor ${M.W} lagi:</p>
      <div class="eq">${t(String.raw`f' = 2\cos 2x,\quad f'' = -4\sin 2x`)}</div>
      <div class="eq">${t(String.raw`f''' = -8\cos 2x,\quad f^{(4)} = 16\sin 2x`)}</div>
      <p>Jadi <i>f</i>″ = −4<i>f</i>, dan polanya berulang setiap empat langkah. Di <i>x</i> = π/12, saat 2<i>x</i> = π/6:</p>
      <table class="data">
        <tr><td><i>f</i> = sin(π/6) = ${f(sd(0), 3)}</td><td><i>f</i>′ = 2 cos(π/6) = ${f(sd(1), 3)}</td></tr>
        <tr><td><i>f</i>″ = −4 sin(π/6) = ${f(sd(2), 3)}</td><td><i>f</i>‴ = −8 cos(π/6) = ${f(sd(3), 3)}</td></tr>
      </table>
      <p>Pada setiap lembar, gradien garis singgung adalah tinggi pada lembar berikutnya.</p>`,
    cam: { target: [ST.high + 0.3, 0.2, -0.9], az: -14, el: 7, dist: 35 }, lit: 'high1', look: {}, scene: 'high',
    fig: "sin 2x, dan dua turunan",
  },
  {
    kicker: '3.9', title: "Turunan kedua secara implisit", sub: "turunkan kemiringan sekali lagi",
    body: `      <p class="lede">Untuk lingkaran, <i>dy</i>/<i>dx</i> = −<i>x</i>/<i>y</i>. Turunkan lagi dengan aturan hasil bagi, dengan ingat bahwa <i>y</i> bergantung pada <i>x</i>:</p>
      <div class="eq">${t(String.raw`\frac{d^2y}{dx^2} = -\frac{y - x\,y'}{y^2}`)}</div>
      <p>Substitusikan <i>y</i>′ = −<i>x</i>/<i>y</i>, kalikan pembilang dan penyebut dengan <i>y</i>, lalu gunakan <i>x</i>² + <i>y</i>² = ${M.R * M.R}:</p>
      <div class="eq">${t(String.raw`\frac{d^2y}{dx^2} = -\frac{x^2+y^2}{y^3} = -\frac{${M.R * M.R}}{y^3}`)}</div>
      <p>Di (${M.P0[0]}, ${M.P0[1]}): <i>d</i>²<i>y</i>/<i>dx</i>² = −${M.R * M.R}/${M.P0[1] ** 3} = ${f(CY0, 3)}. Negatif: cekung ke bawah.</p>
      <p>Tandanya hanya bergantung pada <i>y</i>: setengah lingkaran atas (merah) cekung ke bawah, bagian bawah (biru) cekung ke atas. Parabola hitam memiliki nilai, gradien, dan turunan kedua yang sama di titik itu, sehingga menempel pada lingkaran di sana; di dekat sisi-sisinya, saat <i>y</i> → 0, <i>y</i>″ membesar tanpa batas dan parabola menyempit.</p>`,
    cam: { target: [ST.circle, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'fit', look: { conc: 1 }, scene: 'circle',
    fig: "Kecekungan x² + y² = 25",
  },
];

// ---------- click a thing: what it is, and its live numbers ----------
const gearState = s => { const n = M.turns(s.c); return [n, n * M.DU_DX, n * M.DY_DX]; };
const circ = s => { const a = M.circAngle(s.c); return [M.R * Math.cos(a), M.R * Math.sin(a)]; };
const run = 0.5, rise = run * M.invp(M.IA);   // the slope triangle drawn on f (world.js)
const slopeTxt = v => Math.abs(v) > 200 ? 'vertical' : f(v, 3);
export const PLATES = {
  gearX: { text: `Masukan. Gigi ini berjumlah ${G.Nx}; setiap putaran mendorong ${G.Nx} gigi melewati titik tempat ia bertemu dengan roda gigi berikutnya.`,
    facts: s => [["putaran sejauh ini, x", f(gearState(s)[0])], ['teeth', `${G.Nx}`]] },
  gearU: { text: `Dua roda gigi pada satu poros, sehingga berputar bersama. Pinion bergigi ${G.Nu} digerakkan ${G.Nx}/${G.Nu} = ${M.DU_DX} kali lebih cepat daripada roda gigi x; roda gigi bergigi ${G.Nu2} meneruskannya.`,
    facts: s => [["putaran sejauh ini, u", f(gearState(s)[1])], ['du/dx', `${G.Nx}/${G.Nu} = ${M.DU_DX}`]] },
  gearY: { text: `Keluaran. Setiap putaran poros u mendorong ${G.Nu2} dari ${G.Ny} giginya: ${M.DY_DU} putaran. Terhadap roda gigi x: ${M.DY_DU} × ${M.DU_DX} = ${M.DY_DX}.`,
    facts: s => [["putaran sejauh ini, y", f(gearState(s)[2])], ['dy/du', `${M.DY_DU}`], ["dy/dx = dy/du · du/dx", `${M.DY_DX}`]] },
  inner: { text: "Fungsi dalam u = x². Gradien garis singgungnya, g′(x) = 2x, menunjukkan seberapa cepat u berubah saat x bergerak.",
    facts: s => { const x = M.chainX(s.c); return [['x', f(x, 3)], ["u = x²", f(M.g(x), 3)], ["g′(x) = 2x", f(M.gp(x), 3)]]; } },
  outer: { text: "Fungsi luar y = sin u. Gradiennya dibaca di u = g(x), bukan di x: di sini titiknya berada pada nilai u saat ini.",
    facts: s => { const x = M.chainX(s.c), u = M.g(x); return [['u', f(u, 3)], ["y = sin u", f(M.f(u), 3)], ["f′(u) = cos u", f(M.fp(u), 3)]]; } },
  comp: { text: "Fungsi komposit h(x) = sin(x²). Gradiennya adalah hasil kali kedua gradien lainnya: gradien fungsi luar di u, dikali gradien fungsi dalam di x.",
    facts: s => { const x = M.chainX(s.c), u = M.g(x); return [['x', f(x, 3)], ["f′(g(x)) · g′(x)", `${f(M.fp(u), 3)} × ${f(M.gp(x), 3)}`], ['h′(x)', f(M.hp(x), 3)]]; } },
  circle: { text: `x² + y² = ${M.R * M.R}: setiap titik berjarak ${M.R} dari titik asal. Kurva ini tidak lolos uji garis vertikal, jadi ia terdiri dari dua fungsi, y = ±√(25 − x²), tetapi penurunan implisit menangani keduanya sekaligus.`,
    facts: () => [['radius', `${M.R}`], ['dy/dx', '−x/y'], ['d²y/dx²', '−25/y³']] },
  halves: { text: "Tanda d²y/dx² = −25/y³ berlawanan dengan tanda y: negatif di bagian atas (cekung ke bawah), positif di bagian bawah (cekung ke atas).",
    facts: s => { const [, y] = circ(s); return [["y sekarang", f(y, 3)], ['d²y/dx²', Math.abs(y) < 0.05 ? 'undefined' : f(-25 / y ** 3, 3)], ['concave', y > 0 ? 'down' : 'up']]; } },
  circPt: { text: "Titik bergerak mengelilingi lingkaran. Garis singgungnya bergradien −x/y, negatif dari kebalikan gradien jari-jari y/x: garis singgung tegak lurus terhadap jari-jari.",
    facts: s => { const [x, y] = circ(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ["kemiringan jari-jari y/x", slopeTxt(y / x)], ["dy/dx = −x/y", slopeTxt(-x / y)]]; } },
  fit: { text: "Sebuah parabola dengan nilai, gradien, dan turunan kedua yang sama dengan lingkaran di titik itu. Saat y″ besar, parabola menyempit; ia tidak dapat mengikuti lingkaran di sekeliling sisi-sisinya.",
    facts: s => { const [x, y] = circ(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ['y′', slopeTxt(-x / y)], ["y″ = −25/y³", Math.abs(y) < 0.05 ? 'undefined' : f(-25 / y ** 3, 3)]]; } },
  folium: { text: `x³ + y³ = 6xy. Sebuah simpul di kuadran pertama dan dua lengan yang mendekati garis x + y = −2. Tidak ada uji garis vertikal, dan tidak ada bentuk rapi y = …; gradien implisit berlaku di mana-mana kecuali di titik asal.`,
    facts: () => [['dy/dx', "(2y − x²)/(y² − 2x)"], ['asymptote', "x + y = −2"]] },
  folFlat: { text: "Garis singgung horizontal: pembilang gradien 2y − x² bernilai nol. Garis singgung vertikal: penyebutnya y² − 2x bernilai nol. Keduanya juga harus terletak pada kurva.",
    facts: () => [["mendatar di", `(${f(M.FOL_H[0], 3)}, ${f(M.FOL_H[1], 3)})`], ["tegak di", `(${f(M.FOL_V[0], 3)}, ${f(M.FOL_V[1], 3)})`]] },
  folPt: { text: "Titik bergerak mengelilingi simpul. Gradien garis singgungnya diperoleh dari rumus implisit pada x dan y-nya; persamaan y = … tidak diperlukan.",
    facts: s => { const [x, y] = M.folAt(Math.tan(M.folTheta(s.c))); return [["(x, y)", `(${f(x)}, ${f(y)})`], ["2y − x²", f(2 * y - x * x, 3)], ["y² − 2x", f(y * y - 2 * x, 3)], ['dy/dx', slopeTxt(M.folSlope(x, y))]]; } },
  fcurve: { text: `f(x) = x³ + x, selalu naik (f′ = 3x² + 1 > 0), sehingga memiliki invers. Di (${M.IA}, ${M.IB}) garis singgungnya bergradien ${M.invp(M.IA)}.`,
    facts: () => [['f(1)', `${M.IB}`], ['f′(1)', `${M.invp(M.IA)}`]] },
  ginv: { text: `Fungsi invers. Grafiknya melalui (${M.IB}, ${M.IA}), dan garis singgungnya di sana bergradien 1/${M.invp(M.IA)}.`,
    facts: () => [['f⁻¹(2)', `${M.IA}`], ['(f⁻¹)′(2)', `1/${M.invp(M.IA)} = ${f(DINV)}`], ['f⁻¹(0.5)', f(M.finv(0.5), 3)]] },
  mirror: { text: "Pencerminan terhadap y = x mengubah setiap titik (x, y) menjadi (y, x). Putaran setengah lingkaran terhadap garis ini, keluar dari halaman lalu kembali, melakukan hal yang persis sama.",
    facts: () => [["(a, b) menjadi", "(b, a)"], ["kemiringan m menjadi", '1/m']] },
  flip: { text: `Salinan f beserta segitiga gradiennya (jalur ${f(run)}, kenaikan ${f(rise)}) berputar terhadap y = x dan mendarat pada f⁻¹. Jalur menjadi kenaikan: gradien ${M.invp(M.IA)} menjadi 1/${M.invp(M.IA)}.`,
    facts: s => [['turned', `${(M.flip(s.c) * 180 / Math.PI).toFixed(0)}°`], ["sebelum: tinggi/jarak mendatar", `${f(rise)}/${f(run)} = ${M.invp(M.IA)}`], ["sesudah: tinggi/jarak mendatar", `${f(run)}/${f(rise)} = ${f(DINV)}`]] },
  arcsin: { text: "y = arcsin x, terdefinisi pada [−1, 1], dengan nilai pada [−π/2, π/2]. Gradiennya tidak pernah kurang dari 1 dan membesar tanpa batas di ujung-ujungnya, tempat garis singgungnya vertikal.",
    facts: s => { const x = M.trigX(s.c); return [['x', f(x, 3)], ["arcsin x", f(M.asin(x), 3)], ["1/√(1 − x²)", f(M.asinp(x), 3)]]; } },
  arctan: { text: "y = arctan x, terdefinisi untuk setiap x, dengan nilai di antara −π/2 dan π/2. Gradiennya 1/(1 + x²) paling besar, yaitu 1, di x = 0.",
    facts: s => { const x = M.trigX(s.c); return [['x', f(x, 3)], ["arctan x", f(M.atan(x), 3)], ["1/(1 + x²)", f(M.atanp(x), 3)]]; } },
  triangle: { text: "Sudut y memiliki sin y = x: sisi depan x per sisi miring 1. Pythagoras memberikan sisi ketiga, sehingga cos y = √(1 − x²), dan dy/dx = 1/cos y.",
    facts: s => { const x = M.trigX(s.c), y = M.asin(x); return [["y = arcsin x", `${f(y, 3)} rad`], ["sisi depan = x", f(x, 3)], ["sisi samping = cos y", f(Math.cos(y), 3)]]; } },
  q: { text: "q(x) = x/(x² + 1): sebuah hasil bagi. Aturan hasil bagi dan aturan hasil kali dengan (x² + 1)⁻¹ menghasilkan turunan yang sama.",
    facts: s => { const x = M.selX(s.c); return [['x', f(x, 3)], ['q(x)', f(M.q(x), 3)], ["kemiringan garis singgung", f(M.qp(x), 3)]]; } },
  qp: { text: "q′(x) = (1 − x²)/(x² + 1)². Tingginya di setiap x sama dengan gradien q di sana: positif di antara −1 dan 1, tempat q naik.",
    facts: s => { const x = M.selX(s.c); return [['x', f(x, 3)], ['q′(x)', f(M.qp(x), 3)], ["q adalah", M.qp(x) > 0 ? 'increasing' : 'decreasing']]; } },
  high0: { text: "f(x) = sin 2x. Gradien garis singgungnya adalah tinggi lembar tengah.",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f(x)', f(M.sd(0, x), 3)], ['slope', f(M.sd(1, x), 3)]]; } },
  high1: { text: "f′(x) = 2 cos 2x: aturan rantai memunculkan angka 2. Gradiennya adalah tinggi lembar belakang.",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f′(x)', f(M.sd(1, x), 3)], ["kemiringan = f″(x)", f(M.sd(2, x), 3)]]; } },
  high2: { text: "f″(x) = −4 sin 2x = −4 f(x): saat f positif, gradiennya menurun (cekung ke bawah), dan sebaliknya.",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f″(x)', f(M.sd(2, x), 3)], ["−4 f(x)", f(-4 * M.sd(0, x), 3)]]; } },
};

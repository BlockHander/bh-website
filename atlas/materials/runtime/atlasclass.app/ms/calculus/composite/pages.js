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
    kicker: "Bab 3", title: "Fungsi gubahan, tersirat dan songsang", sub: "petua rantai dan yang sepertinya",
    body: `      <p class="lede">Kebanyakan fungsi dibina dengan memasukkan satu fungsi ke dalam fungsi lain. Terbitannya datang daripada satu petua: kadar perubahan didarab sepanjang rantai.</p>
      <p>Putarkan gear besar sekali dan gear kecil pada aci tengah berputar ${M.DU_DX} kali; aci itu memutarkan gear terakhir ${M.DY_DU} kali bagi setiap putarannya. Jadi gear terakhir berputar ${M.DU_DX} × ${M.DY_DU} = ${M.DY_DX} kali lebih laju daripada yang pertama.</p>
      <p>Itulah <b>petua rantai</b>. Baki bab ini menggunakannya untuk membezakan lengkung yang bukan fungsi langsung (<b>pembezaan tersirat</b>), untuk mencari kecerunan <b>songsangan</b> tanpa rumus baginya, dan untuk mengambil terbitan bagi terbitan.</p>`,
    cam: { target: [ST.gears - 0.95, -0.35, 0], az: 24, el: 16, dist: 19 }, lit: 'gearX', look: {}, scene: 'gears',
    fig: "Sistem gear: kadar bergandaan",
  },
  {
    kicker: '3.1', title: "Petua rantai", sub: "kadar bergandaan",
    body: `      <p class="lede">Jika <i>y</i> bergantung pada <i>u</i> dan <i>u</i> bergantung pada <i>x</i>, maka <i>y</i> berubah terhadap <i>x</i> pada hasil darab kedua-dua kadar.</p>
      <p>Kira gigi. ${G.Nx} gigi gear <i>x</i> menolak ${G.Nx} gigi pinion ${G.Nu} gigi, jadi <i>du</i>/<i>dx</i> = ${G.Nx}/${G.Nu} = ${M.DU_DX}. Gear ${G.Nu2} gigi pada aci <i>u</i> memacu gear <i>y</i> ${G.Ny} gigi: <i>dy</i>/<i>du</i> = ${M.DY_DU}.</p>
      <div class="eq">${t(String.raw`\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx} = ${M.DY_DU}\cdot ${M.DU_DX} = ${M.DY_DX}`)}</div>
      <p>Dalam tatatanda fungsi, bagi <i>y</i> = <i>f</i>(<i>g</i>(<i>x</i>)):</p>
      <div class="eq">${t(String.raw`\frac{d}{dx}\,f\big(g(x)\big) = f'\big(g(x)\big)\cdot g'(x)`)}</div>
      <p>Terbitan bahagian luar, <b>dinilai pada bahagian dalam</b>, didarab terbitan bahagian dalam. Contohnya ${ti(String.raw`\frac{d}{dx}(x^2+1)^{5} = 5(x^2+1)^4\cdot 2x`)}.</p>
      <p>Gear berputar pada kadar malar; kebanyakan rantai tidak begitu. Petua ini tetap benar pada setiap detik, dengan setiap kadar diambil pada kedudukan rantai ketika itu.</p>`,
    cam: { target: [ST.gears - 0.95, -0.4, 0], az: -8, el: 6, dist: 20 }, lit: 'gearU', look: {}, scene: 'gears',
    fig: "du/dx = 3, dy/du = 2, dy/dx = 6",
  },
  {
    kicker: '3.2', title: "Petua rantai pada graf", sub: "satu kecerunan daripada dua",
    body: `      <p class="lede">Bagi <i>h</i>(<i>x</i>) = sin(<i>x</i>²), bahagian dalam ialah <i>u</i> = <i>x</i>², bahagian luar ialah sin <i>u</i>. Titik merah bergerak di sepanjang ketiga-tiga graf serentak.</p>
      <div class="eq">${t(String.raw`h'(x) = \cos(x^2)\cdot 2x`)}</div>
      <p>Pada <i>x</i> = ${M.X0}:</p>
      <table class="data">
        <tr><td>dalam, <i>u</i> = ${M.X0}² = ${U0}</td><td><i>g</i>′(${M.X0}) = 2(${M.X0}) = ${f(GP0)}</td></tr>
        <tr><td>luar, pada <i>u</i> = ${U0}</td><td><i>f</i>′(${U0}) = kos ${U0} = ${f(FP0, 3)}</td></tr>
        <tr><td>gubahan</td><td><i>h</i>′(${M.X0}) = ${f(FP0, 3)} × ${f(GP0)} = ${f(HP0, 3)}</td></tr>
      </table>
      <p>Dua kesilapan yang perlu dielakkan: <i>f</i>′ mesti diambil pada <i>g</i>(<i>x</i>), bukan pada <i>x</i>; dan jika terlupa faktor 2<i>x</i>, anda mendapat kos(<i>x</i>²), kecerunan graf tengah, bukan yang betul.</p>
      <p>Apabila <i>x</i>² = π/2, graf tengah mendatar, jadi graf kanan juga: <i>h</i> mencapai puncak pada <i>x</i> = √(π/2) = ${f(Math.sqrt(Math.PI / 2), 3)}.</p>`,
    cam: { target: [ST.chain + 0.1, 0.25, 0], az: 0, el: 3, dist: 36 }, lit: 'comp', look: {}, scene: 'chain',
    fig: "u = x², y = sin u, y = sin(x²)",
  },
  {
    kicker: '3.3', title: "Pembezaan tersirat", sub: "kecerunan tanpa menyelesaikan y",
    body: `
      <p class="lede">Bulatan <i>x</i>² + <i>y</i>² = ${M.R * M.R} bukan graf bagi satu fungsi, tetapi ia mempunyai tangen pada setiap titik. Bezakan kedua-dua belah terhadap <i>x</i>, dengan menganggap <i>y</i> sebagai fungsi <i>x</i>.</p>
      <div class="eq">${t(String.raw`2x + 2y\,\frac{dy}{dx} = 0 \quad\Rightarrow\quad \frac{dy}{dx} = -\frac{x}{y}`)}</div>
      <p>Sebutan <i>y</i>² dibezakan menjadi 2<i>y</i> · <i>dy</i>/<i>dx</i>: petua rantai, dengan <i>y</i> sebagai fungsi dalam. Kemudian selesaikan untuk <i>dy</i>/<i>dx</i>.</p>
      <p>Pada (${M.P0[0]}, ${M.P0[1]}) kecerunannya ialah −${M.P0[0]}/${M.P0[1]} = ${f(CS0)}, dan garis tangen ialah</p>
      <div class="eq">${t(String.raw`y - ${M.P0[1]} = -\tfrac{${M.P0[0]}}{${M.P0[1]}}\,(x - ${M.P0[0]})`)}</div>
      <p>Jejari ke titik itu mempunyai kecerunan ${M.P0[1]}/${M.P0[0]}: tangen berserenjang dengannya, seperti yang geometri nyatakan. Apabila <i>y</i> = 0, pada (±${M.R}, 0), formula itu membahagi dengan sifar: tangen di situ adalah menegak.</p>`,
    cam: { target: [ST.circle, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'circPt', look: {}, scene: 'circle',
    fig: "x² + y² = 25",
  },
  {
    kicker: '3.4', title: "Lengkung yang tiada rumus boleh menyelesaikannya", sub: "folium Descartes",
    body: `
      <p class="lede">Lengkung <i>x</i>³ + <i>y</i>³ = ${M.FOL.k}<i>xy</i> berpintal kembali pada dirinya. Menyelesaikan untuk <i>y</i> adalah mustahil; pembezaan tersirat pula mudah.</p>
      <div class="eq">${t(String.raw`3x^2 + 3y^2\,y' = 6y + 6x\,y'`)}</div>
      <p>Petua hasil darab pada 6<i>xy</i> memberikan dua sebutan. Kumpulkan sebutan <i>y</i>′ pada satu sisi dan faktorkan:</p>
      <div class="eq">${t(String.raw`y' = \frac{2y - x^2}{y^2 - 2x}`)}</div>
      <p>Pada (${M.FOL_P[0]}, ${M.FOL_P[1]}), terletak pada lengkung kerana 27 + 27 = 54: <i>y</i>′ = (6 − 9)/(9 − 6) = ${f(FS0, 0)}, jadi tangen ialah <i>y</i> = −<i>x</i> + 6.</p>
      <p>Tangen adalah <b>mengufuk</b> apabila pengangka sifar dan penyebut bukan sifar: 2<i>y</i> = <i>x</i>², pada (${f(M.FOL_H[0])}, ${f(M.FOL_H[1])}). Ia <b>menegak</b> apabila penyebut sifar: (${f(M.FOL_V[0])}, ${f(M.FOL_V[1])}). Pada asalan kedua-duanya sifar dan lengkung itu bersilang dengan dirinya.</p>`,
    cam: { target: [ST.folium + 0.25, 0.25, 0], az: 0, el: 4, dist: 27 }, lit: 'folPt', look: {}, scene: 'folium',
    fig: "x³ + y³ = 6xy",
  },
  {
    kicker: '3.5', title: "Terbitan fungsi songsang", sub: "naik dan larian bertukar tempat",
    body: `
      <p class="lede">Graf <i>f</i>⁻¹ ialah graf <i>f</i> yang dipantulkan pada garis <i>y</i> = <i>x</i>. Pantulan menukar setiap naik dengan larinya, jadi kecerunan bertukar menjadi salingannya.</p>
      <p>Jika <i>f</i>(<i>a</i>) = <i>b</i>, maka</p>
      <div class="eq">${t(String.raw`\big(f^{-1}\big)'(b) = \frac{1}{f'(a)} = \frac{1}{f'\big(f^{-1}(b)\big)}`)}</div>
      <p>Bagi <i>f</i>(<i>x</i>) = <i>x</i>³ + <i>x</i>, cari (<i>f</i>⁻¹)′(${M.IB}) tanpa formula untuk <i>f</i>⁻¹:</p>
      <table class="data">
        <tr><td>1. <i>a</i> yang manakah mempunyai <i>f</i>(<i>a</i>) = ${M.IB}?</td><td><i>a</i> = ${M.IA}</td></tr>
        <tr><td>2. kecerunan <i>f</i> di situ</td><td><i>f</i>′(${M.IA}) = 3(${M.IA})² + 1 = ${M.invp(M.IA)}</td></tr>
        <tr><td>3. ambil salingan</td><td>(<i>f</i>⁻¹)′(${M.IB}) = 1/${M.invp(M.IA)} = ${f(DINV)}</td></tr>
      </table>
      <p>Perangkapnya ialah 1/<i>f</i>′(${M.IB}) = 1/${M.invp(M.IB)}: <i>f</i>′ sepatutnya diambil pada ${M.IA}, titik yang dipantulkan ke (${M.IB}, ${M.IA}). Apabila <i>f</i>′(<i>a</i>) = 0, <i>f</i>⁻¹ mempunyai tangen menegak.</p>`,
    cam: { target: [ST.inverse + 0.85, 0.85, 0.3], az: -24, el: 18, dist: 25 }, lit: 'flip', look: {}, scene: 'inverse',
    fig: "f(x) = x³ + x, dipantulkan pada y = x",
  },
  {
    kicker: '3.6', title: "Fungsi trigonometri songsang", sub: "kecerunan daripada segi tiga",
    body: `
      <p class="lede">Biar <i>y</i> = arcsin <i>x</i>, maka sin <i>y</i> = <i>x</i> dengan −π/2 ≤ <i>y</i> ≤ π/2. Dengan pembezaan tersirat, cos <i>y</i> · <i>dy</i>/<i>dx</i> = 1:</p>
      <div class="eq">${t(String.raw`\frac{dy}{dx} = \frac{1}{\cos y} = \frac{1}{\sqrt{1-x^2}}`)}</div>
      <p>Segi tiga itu menukar cos <i>y</i> kembali kepada <i>x</i>: hipotenus 1, sisi bertentangan <i>x</i>, sisi bersebelahan √(1 − <i>x</i>²), positif kerana |<i>y</i>| ≤ π/2. Langkah yang sama memberikan yang lain:</p>
      <table class="data">
        <tr><th>fungsi</th><th>terbitan</th><th>pada <i>x</i> = ${M.TX}</th></tr>
        <tr><td>arcsin <i>x</i></td><td>${ti(String.raw`\frac{1}{\sqrt{1-x^2}}`)}</td><td>1/${f(Math.sqrt(1 - M.TX ** 2), 1)} = ${f(S06)}</td></tr>
        <tr><td>arccos <i>x</i></td><td>${ti(String.raw`-\frac{1}{\sqrt{1-x^2}}`)}</td><td>${f(-S06)}</td></tr>
        <tr><td>arctan <i>x</i></td><td>${ti(String.raw`\frac{1}{1+x^2}`)}</td><td>1/${f(1 + M.TX ** 2)} = ${f(T06, 3)}</td></tr>
      </table>
      <p>Jika ada fungsi dalam, tambahkan petua rantai: ${ti(String.raw`\frac{d}{dx}\arctan(3x) = \frac{3}{1+9x^2}`)}.</p>`,
    cam: { target: [ST.trig + 0.3, 0, 0], az: 0, el: 4, dist: 27 }, lit: 'arcsin', look: {}, scene: 'trig',
    fig: "arcsin x dan arctan x",
  },
  {
    kicker: '3.7', title: "Memilih prosedur", sub: "baca operasi paling luar",
    body: `
      <p class="lede">Sebelum membezakan, tanya apakah operasi <b>terakhir</b> apabila anda menilai fungsi itu. Itu menentukan petua yang digunakan dahulu.</p>
      <table class="data">
        <tr><th>fungsi itu ialah</th><th>gunakan</th></tr>
        <tr><td>hasil darab <i>uv</i></td><td>petua hasil darab</td></tr>
        <tr><td>hasil bahagi <i>u</i>/<i>v</i></td><td>petua hasil bahagi</td></tr>
        <tr><td>fungsi bagi fungsi</td><td>petua rantai</td></tr>
      </table>
      <p>Selalunya dua kaedah boleh digunakan. Bagi <i>q</i>(<i>x</i>) = <i>x</i>/(<i>x</i>² + 1): petua hasil bahagi, atau petua hasil darab pada <i>x</i>(<i>x</i>² + 1)<sup>−1</sup>:</p>
      <div class="eq">${t(String.raw`q'(x) = \frac{(x^2+1) - 2x^2}{(x^2+1)^2}`)}</div>
      <div class="eq">${t(String.raw`q'(x) = \frac{1}{x^2+1} - \frac{2x^2}{(x^2+1)^2}`)}</div>
      <p>Kedua-duanya dipermudahkan kepada (1 − <i>x</i>²)/(<i>x</i>² + 1)², jadi <i>q</i>′(${M.SX}) = −3/25 = ${f(QP2)}. <i>q</i>′ yang biru ialah kecerunan tangen merah: sifar pada ±1, tempat <i>q</i> berpusing.</p>`,
    cam: { target: [ST.select, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'q', look: {}, scene: 'select',
    fig: 'q(x) = x/(x² + 1) and q′(x)',
  },
  {
    kicker: '3.8', title: "Terbitan peringkat tinggi", sub: "terbitan bagi terbitan",
    body: `
      <p class="lede">Terbitan <i>f</i>′ mempunyai terbitannya sendiri: <i>f</i>″, iaitu <b>terbitan kedua</b>, atau <i>d</i>²<i>y</i>/<i>dx</i>². Ia mengukur kelajuan kecerunan berubah.</p>
      <p>Bagi <i>f</i>(<i>x</i>) = sin 2<i>x</i>, setiap langkah ialah petua rantai dan mengeluarkan satu lagi faktor ${M.W}:</p>
      <div class="eq">${t(String.raw`f' = 2\cos 2x,\quad f'' = -4\sin 2x`)}</div>
      <div class="eq">${t(String.raw`f''' = -8\cos 2x,\quad f^{(4)} = 16\sin 2x`)}</div>
      <p>Jadi <i>f</i>″ = −4<i>f</i>, dan coraknya berulang setiap empat langkah. Pada <i>x</i> = π/12, dengan 2<i>x</i> = π/6:</p>
      <table class="data">
        <tr><td><i>f</i> = sin(π/6) = ${f(sd(0), 3)}</td><td><i>f</i>′ = 2 cos(π/6) = ${f(sd(1), 3)}</td></tr>
        <tr><td><i>f</i>″ = −4 sin(π/6) = ${f(sd(2), 3)}</td><td><i>f</i>‴ = −8 cos(π/6) = ${f(sd(3), 3)}</td></tr>
      </table>
      <p>Pada setiap lembaran, kecerunan tangen ialah ketinggian pada lembaran seterusnya.</p>`,
    cam: { target: [ST.high + 0.3, 0.2, -0.9], az: -14, el: 7, dist: 35 }, lit: 'high1', look: {}, scene: 'high',
    fig: "sin 2x, dan dua terbitan",
  },
  {
    kicker: '3.9', title: "Terbitan kedua secara tersirat", sub: "bezakan kecerunan sekali lagi",
    body: `
      <p class="lede">Bagi bulatan, <i>dy</i>/<i>dx</i> = −<i>x</i>/<i>y</i>. Bezakan ini dengan petua hasil bahagi, sambil ingat bahawa <i>y</i> bergantung pada <i>x</i>:</p>
      <div class="eq">${t(String.raw`\frac{d^2y}{dx^2} = -\frac{y - x\,y'}{y^2}`)}</div>
      <p>Gantikan <i>y</i>′ = −<i>x</i>/<i>y</i>, darabkan pengangka dan penyebut dengan <i>y</i>, dan gunakan <i>x</i>² + <i>y</i>² = ${M.R * M.R}:</p>
      <div class="eq">${t(String.raw`\frac{d^2y}{dx^2} = -\frac{x^2+y^2}{y^3} = -\frac{${M.R * M.R}}{y^3}`)}</div>
      <p>Pada (${M.P0[0]}, ${M.P0[1]}): <i>d</i>²<i>y</i>/<i>dx</i>² = −${M.R * M.R}/${M.P0[1] ** 3} = ${f(CY0, 3)}. Negatif: cekung ke bawah.</p>
      <p>Tandanya hanya bergantung pada <i>y</i>: separuh atas (merah) cekung ke bawah, separuh bawah (biru) cekung ke atas. Parabola hitam berkongsi nilai, kecerunan dan terbitan kedua titik itu, jadi ia melekap pada bulatan di situ; berhampiran sisi, tempat <i>y</i> → 0, <i>y</i>″ membesar tanpa had dan parabola menjadi sempit.</p>`,
    cam: { target: [ST.circle, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'fit', look: { conc: 1 }, scene: 'circle',
    fig: "Kecekungan bagi x² + y² = 25",
  },
];

// ---------- click a thing: what it is, and its live numbers ----------
const gearState = s => { const n = M.turns(s.c); return [n, n * M.DU_DX, n * M.DY_DX]; };
const circ = s => { const a = M.circAngle(s.c); return [M.R * Math.cos(a), M.R * Math.sin(a)]; };
const run = 0.5, rise = run * M.invp(M.IA);   // the slope triangle drawn on f (world.js)
const slopeTxt = v => Math.abs(v) > 200 ? 'vertical' : f(v, 3);
export const PLATES = {
  gearX: { text: `Input. Ia mempunyai ${G.Nx} gigi; setiap pusingan ia menolak ${G.Nx} gigi melepasi titik tempat ia bertemu gear seterusnya.`,
    facts: s => [["putaran setakat ini, x", f(gearState(s)[0])], ['teeth', `${G.Nx}`]] },
  gearU: { text: `Dua gear pada satu aci, jadi ia berputar bersama. Pinion ${G.Nu} gigi dipacu ${G.Nx}/${G.Nu} = ${M.DU_DX} kali selaju gear x; gear ${G.Nu2} gigi menyambungnya.`,
    facts: s => [["putaran setakat ini, u", f(gearState(s)[1])], ['du/dx', `${G.Nx}/${G.Nu} = ${M.DU_DX}`]] },
  gearY: { text: `Output. Setiap pusingan aci u menolak ${G.Nu2} daripada ${G.Ny} giginya: ${M.DY_DU} pusingan. Berbanding gear x: ${M.DY_DU} × ${M.DU_DX} = ${M.DY_DX}.`,
    facts: s => [["putaran setakat ini, y", f(gearState(s)[2])], ['dy/du', `${M.DY_DU}`], ["dy/dx = dy/du · du/dx", `${M.DY_DX}`]] },
  inner: { text: "Fungsi dalam u = x². Kecerunan tangennya, g′(x) = 2x, ialah kadar u berubah apabila x bergerak.",
    facts: s => { const x = M.chainX(s.c); return [['x', f(x, 3)], ["u = x²", f(M.g(x), 3)], ["g′(x) = 2x", f(M.gp(x), 3)]]; } },
  outer: { text: "Fungsi luar y = sin u. Kecerunannya dibaca pada u = g(x), bukan pada x: di sini titik itu berada pada nilai u semasa.",
    facts: s => { const x = M.chainX(s.c), u = M.g(x); return [['u', f(u, 3)], ["y = sin u", f(M.f(u), 3)], ["f′(u) = cos u", f(M.fp(u), 3)]]; } },
  comp: { text: "Fungsi gubahan h(x) = sin(x²). Kecerunannya ialah hasil darab dua kecerunan lain: kecerunan fungsi luar pada u, darab kecerunan fungsi dalam pada x.",
    facts: s => { const x = M.chainX(s.c), u = M.g(x); return [['x', f(x, 3)], ["f′(g(x)) · g′(x)", `${f(M.fp(u), 3)} × ${f(M.gp(x), 3)}`], ['h′(x)', f(M.hp(x), 3)]]; } },
  circle: { text: `x² + y² = ${M.R * M.R}: setiap titik berjarak ${M.R} daripada asalan. Ia gagal ujian garis menegak, jadi ia ialah dua fungsi, y = ±√(25 − x²), tetapi pembezaan tersirat mengendalikan kedua-duanya sekali gus.`,
    facts: () => [['radius', `${M.R}`], ['dy/dx', '−x/y'], ['d²y/dx²', '−25/y³']] },
  halves: { text: "Tanda d²y/dx² = −25/y³ bertentangan dengan tanda y: negatif di atas (cekung ke bawah), positif di bawah (cekung ke atas).",
    facts: s => { const [, y] = circ(s); return [["y sekarang", f(y, 3)], ['d²y/dx²', Math.abs(y) < 0.05 ? 'undefined' : f(-25 / y ** 3, 3)], ['concave', y > 0 ? 'down' : 'up']]; } },
  circPt: { text: "Titik itu bergerak mengelilingi bulatan. Tangennya mempunyai kecerunan −x/y, negatif salingan kecerunan jejari y/x: tangen berserenjang dengan jejari.",
    facts: s => { const [x, y] = circ(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ["kecerunan jejari y/x", slopeTxt(y / x)], ["dy/dx = −x/y", slopeTxt(-x / y)]]; } },
  fit: { text: "Parabola dengan nilai, kecerunan dan terbitan kedua yang sama dengan bulatan pada titik itu. Apabila y″ besar, parabola sempit; ia tidak dapat mengikuti bulatan di sekeliling sisi.",
    facts: s => { const [x, y] = circ(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ['y′', slopeTxt(-x / y)], ["y″ = −25/y³", Math.abs(y) < 0.05 ? 'undefined' : f(-25 / y ** 3, 3)]]; } },
  folium: { text: `x³ + y³ = 6xy. Satu gelung dalam sukuan pertama dan dua lengan yang menghampiri garis x + y = −2. Tiada ujian garis menegak, dan tiada y = … yang kemas; kecerunan tersirat berfungsi di mana-mana kecuali asalan.`,
    facts: () => [['dy/dx', "(2y − x²)/(y² − 2x)"], ['asymptote', "x + y = −2"]] },
  folFlat: { text: "Tangen mengufuk: pengangka kecerunan 2y − x² ialah sifar. Tangen menegak: penyebutnya y² − 2x ialah sifar. Setiap satu juga mesti terletak pada lengkung.",
    facts: () => [["mengufuk pada", `(${f(M.FOL_H[0], 3)}, ${f(M.FOL_H[1], 3)})`], ["menegak pada", `(${f(M.FOL_V[0], 3)}, ${f(M.FOL_V[1], 3)})`]] },
  folPt: { text: "Titik itu bergerak mengelilingi gelung. Kecerunan tangennya datang daripada formula tersirat pada x dan y-nya; tiada persamaan y = … diperlukan.",
    facts: s => { const [x, y] = M.folAt(Math.tan(M.folTheta(s.c))); return [["(x, y)", `(${f(x)}, ${f(y)})`], ["2y − x²", f(2 * y - x * x, 3)], ["y² − 2x", f(y * y - 2 * x, 3)], ['dy/dx', slopeTxt(M.folSlope(x, y))]]; } },
  fcurve: { text: `f(x) = x³ + x, sentiasa menokok (f′ = 3x² + 1 > 0), jadi ia mempunyai songsangan. Pada (${M.IA}, ${M.IB}) tangennya mempunyai kecerunan ${M.invp(M.IA)}.`,
    facts: () => [['f(1)', `${M.IB}`], ['f′(1)', `${M.invp(M.IA)}`]] },
  ginv: { text: `Songsangan. Ia melalui (${M.IB}, ${M.IA}), dan tangennya di situ mempunyai kecerunan 1/${M.invp(M.IA)}.`,
    facts: () => [['f⁻¹(2)', `${M.IA}`], ['(f⁻¹)′(2)', `1/${M.invp(M.IA)} = ${f(DINV)}`], ['f⁻¹(0.5)', f(M.finv(0.5), 3)]] },
  mirror: { text: "Pantulan pada y = x menghantar setiap titik (x, y) ke (y, x). Putaran setengah pusingan pada garis ini, keluar dari halaman dan kembali, melakukan perkara yang sama.",
    facts: () => [["(a, b) menjadi", "(b, a)"], ["kecerunan m menjadi", '1/m']] },
  flip: { text: `Satu salinan f dengan segi tiga kecerunannya (lari ${f(run)}, naik ${f(rise)}) berputar pada y = x dan mendarat pada f⁻¹. Lari menjadi naik: kecerunan ${M.invp(M.IA)} menjadi 1/${M.invp(M.IA)}.`,
    facts: s => [['turned', `${(M.flip(s.c) * 180 / Math.PI).toFixed(0)}°`], ["sebelum: naik/larian", `${f(rise)}/${f(run)} = ${M.invp(M.IA)}`], ["selepas: naik/larian", `${f(run)}/${f(rise)} = ${f(DINV)}`]] },
  arcsin: { text: "y = arcsin x, tertakrif pada [−1, 1], dengan nilai dalam [−π/2, π/2]. Kecerunannya tidak pernah kurang daripada 1 dan membesar tanpa had di hujung, tempat tangen menegak.",
    facts: s => { const x = M.trigX(s.c); return [['x', f(x, 3)], ["arcsin x", f(M.asin(x), 3)], ["1/√(1 − x²)", f(M.asinp(x), 3)]]; } },
  arctan: { text: "y = arctan x, tertakrif untuk setiap x, dengan nilai antara −π/2 dan π/2. Kecerunannya 1/(1 + x²) paling besar, iaitu 1, pada x = 0.",
    facts: s => { const x = M.trigX(s.c); return [['x', f(x, 3)], ["arctan x", f(M.atan(x), 3)], ["1/(1 + x²)", f(M.atanp(x), 3)]]; } },
  triangle: { text: "Sudut y mempunyai sin y = x: sisi bertentangan x per hipotenus 1. Pythagoras memberikan sisi ketiga, jadi cos y = √(1 − x²), dan dy/dx = 1/cos y.",
    facts: s => { const x = M.trigX(s.c), y = M.asin(x); return [["y = arcsin x", `${f(y, 3)} rad`], ["bertentangan = x", f(x, 3)], ["bersebelahan = cos y", f(Math.cos(y), 3)]]; } },
  q: { text: "q(x) = x/(x² + 1): satu hasil bahagi. Petua hasil bahagi dan petua hasil darab dengan (x² + 1)⁻¹ memberikan terbitan yang sama.",
    facts: s => { const x = M.selX(s.c); return [['x', f(x, 3)], ['q(x)', f(M.q(x), 3)], ["kecerunan tangen", f(M.qp(x), 3)]]; } },
  qp: { text: "q′(x) = (1 − x²)/(x² + 1)². Ketinggiannya pada setiap x sama dengan kecerunan q di situ: positif antara −1 dan 1, tempat q menaik.",
    facts: s => { const x = M.selX(s.c); return [['x', f(x, 3)], ['q′(x)', f(M.qp(x), 3)], ["q ialah", M.qp(x) > 0 ? 'increasing' : 'decreasing']]; } },
  high0: { text: "f(x) = sin 2x. Kecerunan tangennya ialah ketinggian lembaran tengah.",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f(x)', f(M.sd(0, x), 3)], ['slope', f(M.sd(1, x), 3)]]; } },
  high1: { text: "f′(x) = 2 cos 2x: petua rantai mengeluarkan 2. Kecerunannya ialah ketinggian lembaran belakang.",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f′(x)', f(M.sd(1, x), 3)], ["kecerunan = f″(x)", f(M.sd(2, x), 3)]]; } },
  high2: { text: "f″(x) = −4 sin 2x = −4 f(x): apabila f positif kecerunan sedang menurun (cekung ke bawah), dan sebaliknya.",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f″(x)', f(M.sd(2, x), 3)], ["−4 f(x)", f(-4 * M.sd(0, x), 3)]]; } },
};

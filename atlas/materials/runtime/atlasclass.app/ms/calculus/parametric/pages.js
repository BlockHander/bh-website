// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ang = th => ({ 0: '0', [Math.PI / 2]: 'π/2', [2 * Math.PI / 3]: '2π/3', [Math.PI]: 'π', [3 * Math.PI / 2]: '3π/2' })[th];
const WRONG_SQ = M.simpson(th => 0.5 * (M.R(th) - M.RC) ** 2, -M.THT, M.THT);   // ½∫(R − r)², the mistake

export const PAGES = [
  {
    kicker: "Bab 9", title: "Parametrik, kutub dan vektor", sub: "lengkung yang dijejak mengikut masa",
    body: `
      <p class="lede">Sehingga kini lengkung ialah graf, <i>y</i> sebagai fungsi <i>x</i>. Dalam bab ini satu titik bergerak, dan <i>x</i> serta <i>y</i>nya masing-masing ialah fungsi masa.</p>
      <p>Seluruh unit ini adalah untuk <b>BC sahaja</b>: AP Calculus BC Unit 9.</p>
      <p>Rajah ini mengangkat setiap titik pada lintasan <i>x</i> = <i>t</i>², <i>y</i> = <i>t</i>³ − 3<i>t</i> dari kertas mengikut masanya <i>t</i>. Lintasan pada kertas ialah bayang-bayang sebuah lengkung dalam ruang, dan ketinggian yang dilupakan oleh bayang-bayang itu ialah pemasaan.</p>
      <p>Tiga bahasa menjalar sepanjang bab ini: <b>persamaan parametrik</b> (<i>x</i> dan <i>y</i> dalam sebutan <i>t</i>), <b>vektor</b> (kedudukan, halaju dan pecutan sebagai anak panah) dan <b>koordinat kutub</b> (jarak <i>r</i> pada sudut θ). Soalannya yang lama (kecerunan, kecekungan, panjang, luas), ditanya dalam bahasa baharu.</p>`,
    cam: { target: [2, 0, 1.3], az: -40, el: 24, dist: 25 }, lit: 'lifted', look: {}, scene: 'lift',
    fig: "Satu laluan dan masanya",
  },
  {
    kicker: '9.1', title: "Persamaan parametrik", sub: "x dan y, masing-masing dikawal oleh t",
    body: `
      <p class="lede">Sepasang persamaan <i>x</i> = <i>f</i>(<i>t</i>), <i>y</i> = <i>g</i>(<i>t</i>) memberikan satu titik bagi setiap nilai parameter <i>t</i>. Apabila <i>t</i> berubah, titik itu menjejaki lengkung, dengan satu arah. Di sini −2 ≤ <i>t</i> ≤ 2:</p>
      <div class="eq">${tex(String.raw`x = t^2,\quad y = t^3 - 3t`)}</div>
      ${rows(["<i>t</i>", '−2', '−1', '0', '1', '2'], [["<i>x</i>", ...[-2, -1, 0, 1, 2].map(t => g(M.X(t)))], ["<i>y</i>", ...[-2, -1, 0, 1, 2].map(t => g(M.Y(t)))]])}
      <p>Titik bermula pada (4, −2), naik ke (1, 2), melalui asalan pada <i>t</i> = 0, turun ke (1, −2) dan naik semula ke (4, 2). Ia melalui (3, 0) dua kali, pada <i>t</i> = −√3 dan <i>t</i> = √3: lengkung parametrik boleh bersilang dengan dirinya, yang tidak mungkin bagi graf sebarang fungsi.</p>
      <p><b>Menghapuskan parameter</b>: <i>y</i> = <i>t</i>(<i>t</i>² − 3), jadi <i>y</i>² = <i>t</i>²(<i>t</i>² − 3)² = <i>x</i>(<i>x</i> − 3)². Persamaan itu mempunyai titik yang sama tetapi telah kehilangan arah dan pemasaan; kon pada kertas mengekalkan arah, dan lengkung yang diangkat mengekalkan pemasaan.</p>`,
    cam: { target: [2, 0, 1.1], az: -24, el: 14, dist: 22 }, lit: 'path', look: {}, scene: 'lift',
    fig: "x = t², y = t³ − 3t",
  },
  {
    kicker: '9.2', title: "Kecerunan lengkung parametrik", sub: "dy/dx = (dy/dt)/(dx/dt)",
    body: `
      <p class="lede">Dalam masa singkat <i>dt</i> titik bergerak <i>dx</i> melintang dan <i>dy</i> ke atas. Kecerunan ialah nisbah keduanya, dan <i>dt</i> saling batal:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}, \qquad \frac{dx}{dt} \ne 0`)}</div>
      <p>Bagi gelung itu, <i>dx</i>/<i>dt</i> = 2<i>t</i> dan <i>dy</i>/<i>dt</i> = 3<i>t</i>² − 3. Pada <i>t</i> = ${M.TS} titik itu berada di (${M.X(M.TS)}, ${M.Y(M.TS)}), dengan <i>dx</i>/<i>dt</i> = ${M.DX(M.TS)} dan <i>dy</i>/<i>dt</i> = ${M.DY(M.TS)}:</p>
      <div class="eq">${tex(String.raw`\left.\frac{dy}{dx}\right|_{t=${M.TS}} = \frac{${M.DY(M.TS)}}{${M.DX(M.TS)}} = ${g(M.slope(M.TS))}`)}</div>
      <p>Garis tangen: <i>y</i> − ${M.Y(M.TS)} = ${g(M.slope(M.TS))}(<i>x</i> − ${M.X(M.TS)}). Anak panah biru ialah larian <i>dx</i>/<i>dt</i> dan naikan <i>dy</i>/<i>dt</i> bagi setiap unit masa.</p>
      <p><b>Tangen mengufuk</b>: <i>dy</i>/<i>dt</i> = 0 dengan <i>dx</i>/<i>dt</i> ≠ 0, pada <i>t</i> = ±${M.TH}, iaitu titik (1, −2) dan (1, 2). <b>Tangen mencancang</b>: <i>dx</i>/<i>dt</i> = 0 dengan <i>dy</i>/<i>dt</i> ≠ 0, pada <i>t</i> = 0, iaitu asalan. Pada (3, 0) terdapat dua tangen, kecerunan ±√3 ≈ ±${f(M.slope(M.TC))}, satu bagi setiap laluan.</p>`,
    cam: { target: [16.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'sTangent', look: {}, scene: 'slope',
    fig: "Naik per larian, bagi setiap unit masa",
  },
  {
    kicker: '9.3', title: "Terbitan kedua", sub: "bezakan kecerunan, kemudian bahagi dengan dx/dt sekali lagi",
    body: `
      <p class="lede"><i>d</i>²<i>y</i>/<i>dx</i>² ialah kadar perubahan kecerunan bagi setiap unit <i>x</i>. Bezakan kecerunan terhadap <i>t</i>, kemudian bahagikan sekali lagi dengan <i>dx</i>/<i>dt</i>:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = \frac{\dfrac{d}{dt}\!\left(\dfrac{dy}{dx}\right)}{dx/dt}`)}</div>
      <p>Untuk gelung itu, ${tex.inline(String.raw`\frac{dy}{dx} = \frac{3t^2 - 3}{2t} = \tfrac32 t - \tfrac32 t^{-1}`)}, dengan terbitan terhadap <i>t</i> ${tex.inline(String.raw`\tfrac32 + \tfrac{3}{2t^2}`)}; bahagikan dengan 2<i>t</i>:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = \frac{3(t^2+1)}{4t^3}`)}</div>
      <p>Pada <i>t</i> = ${M.TS} nilainya 15/32 ≈ ${f(M.d2(M.TS), 3)}, positif: cekung ke atas. Tandanya sama dengan tanda <i>t</i>: separuh merah (<i>t</i> &gt; 0) melengkung ke atas, separuh biru (<i>t</i> &lt; 0) melengkung ke bawah.</p>
      <p><b>Perangkapnya</b>: (<i>d</i>²<i>y</i>/<i>dt</i>²)/(<i>d</i>²<i>x</i>/<i>dt</i>²) = 6<i>t</i>/2 = ${g(M.D2Y(M.TS) / M.D2X())} pada <i>t</i> = ${M.TS}. Itu bukan <i>d</i>²<i>y</i>/<i>dx</i>².</p>`,
    cam: { target: [30.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'cUp', look: {}, scene: 'concave',
    fig: "Melengkung ke atas, melengkung ke bawah",
  },
  {
    kicker: '9.4', title: "Panjang lengkok", sub: "menjumlahkan laju",
    body: `
      <p class="lede">Dalam masa <i>dt</i> titik itu bergerak sejauh ${tex.inline(String.raw`\sqrt{dx^2 + dy^2} = \sqrt{(dx/dt)^2 + (dy/dt)^2}\,dt`)}. Jumlahkannya:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt`)}</div>
      <p>Ini mengira lengkung sekali sahaja jika ia dijejak sekali apabila <i>t</i> bergerak dari <i>a</i> ke <i>b</i>. Gelung itu dijejak sekali untuk −√3 ≤ <i>t</i> ≤ √3:</p>
      <div class="eq">${tex(String.raw`L = \int_{-\sqrt3}^{\sqrt3} \sqrt{4t^2 + (3t^2 - 3)^2}\,dt`)}</div>
      <p>iaitu ${f(M.LOOP_L, 3)}. Tiada antiterbitan yang mudah: seperti kebanyakan panjang lengkok AP, ini ialah kamiran kalkulator. Kord merah menunjukkan asal rumus itu: setiap satu ialah ${tex.inline(String.raw`\sqrt{\Delta x^2 + \Delta y^2}`)}, hampir ${tex.inline(String.raw`\sqrt{x'^2 + y'^2}\,\Delta t`)}, dan jumlahnya menghampiri panjang dari bawah.</p>
      ${rows(['chords', ...[2, 4, 8, 24].map(String)], [['total', ...[2, 4, 8, 24].map(n => f(M.chordLen(n), 3))]])}`,
    cam: { target: [44.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'aChords', look: {}, scene: 'arc',
    fig: "Perentas, menghampiri panjang",
  },
  {
    kicker: '9.5', title: "Fungsi bernilai vektor", sub: "sesaran, halaju, pecutan",
    body: `
      <p class="lede">Tulis titik yang bergerak itu sebagai satu objek, vektor kedudukannya <b>r</b>(<i>t</i>) = ⟨<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)⟩. Terbitannya diambil komponen demi komponen:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf r(t) &= \langle t^2,\ t^3 - 3t\rangle \\ \mathbf v(t) = \mathbf r'(t) &= \langle 2t,\ 3t^2 - 3\rangle \\ \mathbf a(t) = \mathbf v'(t) &= \langle 2,\ 6t\rangle \end{aligned}`)}</div>
      <p>Pada <i>t</i> = ${M.TS}: <b>r</b> = ⟨${M.X(M.TS)}, ${M.Y(M.TS)}⟩, <b>v</b> = ⟨${M.DX(M.TS)}, ${M.DY(M.TS)}⟩, <b>a</b> = ⟨${M.D2X()}, ${M.D2Y(M.TS)}⟩. <b>Laju</b> ialah panjang halaju:</p>
      <div class="eq">${tex(String.raw`|\mathbf v(${M.TS})| = \sqrt{${M.DX(M.TS)}^2 + ${M.DY(M.TS)}^2} = \sqrt{${M.DX(M.TS) ** 2 + M.DY(M.TS) ** 2}} \approx ${f(M.speed(M.TS), 3)}`)}</div>
      <p>Halaju bersinggungan dengan lintasan dan menuju arah zarah bergerak; kecerunannya ${M.DY(M.TS)}/${M.DX(M.TS)} ialah <i>dy</i>/<i>dx</i> dalam 9.2. Pecutan menuju ke dalam lengkungan, ke sisi cekung; bahagiannya yang selari dengan <b>v</b> mengubah laju.</p>`,
    cam: { target: [58.3, 0.3, 0], az: -8, el: 6, dist: 23 }, lit: 'vVel', look: {}, scene: 'vec',
    fig: "r, v dan a",
  },
  {
    kicker: '9.6', title: "Mengamirkan fungsi vektor", sub: "dari halaju kembali kepada kedudukan",
    body: `
      <p class="lede">Fungsi vektor dikamirkan komponen demi komponen. Untuk kembali daripada halaju kepada kedudukan, kita juga perlu titik permulaan, yang berperanan seperti +<i>C</i>:</p>
      <div class="eq">${tex(String.raw`\mathbf r(b) = \mathbf r(a) + \int_a^b \mathbf v(t)\,dt`)}</div>
      <p>Satu titik pada pinggir roda yang bergolek mempunyai <b>v</b>(<i>t</i>) = ⟨1 − cos <i>t</i>, sin <i>t</i>⟩ dan bermula pada <b>r</b>(0) = ⟨0, 0⟩. Di manakah ia pada <i>t</i> = π?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x(\pi) &= 0 + \int_0^\pi (1 - \cos t)\,dt = \pi \\ y(\pi) &= 0 + \int_0^\pi \sin t\,dt = 2 \end{aligned}`)}</div>
      <p>Jadi <b>r</b>(π) = ⟨π, 2⟩, dan untuk sebarang <i>t</i>, <b>r</b>(<i>t</i>) = ⟨<i>t</i> − sin <i>t</i>, 1 − cos <i>t</i>⟩.</p>
      <p>Rajah ini melakukan kamiran yang sama sebagai hasil tambah: ${M.STEPS} langkah pendek <b>v</b>(<i>t</i><sub><i>k</i></sub>)Δ<i>t</i> disambung hujung ke pangkal. Selepas ${M.STEPS / 2} langkah hasil tambahnya ialah ⟨${f(M.sumPath(M.STEPS / 2)[M.STEPS / 2][0], 3)}, ${f(M.sumPath(M.STEPS / 2)[M.STEPS / 2][1], 3)}⟩ berbanding nilai tepat ⟨π, 2⟩; selepas ${M.STEPS} ia sampai ke ⟨2π, 0⟩. Permulaan lain akan menganjakkan seluruh lintasan: kamiran hanya memberi sesaran.</p>`,
    cam: { target: [73.3, 1.0, 0], az: -6, el: 6, dist: 17 }, lit: 'iSteps', look: {}, scene: 'integ',
    fig: "Halaju, dijumlahkan",
  },
  {
    kicker: '9.7', title: "Gerakan dalam satah", sub: "laju, jarak dan sesaran",
    body: `
      <p class="lede">Titik pinggir dalam 9.6 ialah zarah yang bergerak: roda berjejari 1 bergolek ke kanan pada satu radian sesaat, dan titik itu menjejak sikloid.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf v| &= \sqrt{(1 - \cos t)^2 + \sin^2 t} \\ &= \sqrt{2 - 2\cos t} = 2\left|\sin\tfrac t2\right| \end{aligned}`)}</div>
      <p>Lajunya 0 pada <i>t</i> = 0 dan 2π, apabila titik itu menyentuh tanah: ia berhenti seketika, kemudian naik tegak. Ia memuncak pada ${f(M.cspeed(M.CTM), 0)} di puncak, <i>t</i> = π, dua kali ganda laju pusat roda. Ia bergerak ke atas apabila <i>dy</i>/<i>dt</i> = sin <i>t</i> &gt; 0, dan tidak pernah ke kiri: <i>dx</i>/<i>dt</i> = 1 − cos <i>t</i> ≥ 0.</p>
      ${rows(["satu gerbang, 0 ≤ <i>t</i> ≤ 2π", "kamiran bagi", 'value'], [["jarak yang dilalui", "laju |<b>v</b>|", `∫ 2 sin(<i>t</i>/2) <i>dt</i> = ${f(M.ARCH, 0)}`], ['displacement', "halaju <b>v</b>", `⟨2π, 0⟩, panjang ${f(M.CT1, 3)}`]])}
      <p>Jarak ialah kamiran laju; sesaran ialah kamiran halaju. Pecutan <b>a</b> = ⟨sin <i>t</i>, cos <i>t</i>⟩ berpanjang 1 pada setiap saat dan menuju dari titik pinggir ke pusat roda.</p>`,
    cam: { target: [87.5, 1.0, 0.3], az: -10, el: 9, dist: 21 }, lit: 'wVel', look: {}, scene: 'wheel',
    fig: "Titik pada pinggir roda yang bergolek",
  },
  {
    kicker: '9.8', title: "Koordinat kutub", sub: "satu jarak pada satu sudut",
    body: `
      <p class="lede">Satu titik boleh dinamakan dengan jaraknya <i>r</i> dari kutub (asalan) dan sudut θ yang dibuat oleh sinarnya dengan paksi-<i>x</i> positif.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x = r\cos\theta,\quad y = r\sin\theta \\ r^2 = x^2 + y^2,\quad \tan\theta = \tfrac yx \end{gathered}`)}</div>
      <p>Lengkung kutub memberi <i>r</i> sebagai fungsi θ. Kardioid <i>r</i> = 2 + 2 cos θ:</p>
      ${rows(['θ', ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(ang)], [["<i>r</i>", ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(th => g(M.R(th)))], ["(<i>x</i>, <i>y</i>)", ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(th => `(${g(M.PX(th) + 0)}, ${g(M.PY(th) + 0)})`)]])}
      <p>Bacalah lengkung itu daripada graf <i>r</i> melawan θ di bawahnya: setiap ketinggian di situ ialah panjang sinar biru di atas. Apabila θ bergerak dari 0 ke π, <i>r</i> menyusut dari 4 ke 0 dan titik itu menyelinap ke kutub; dari π ke 2π ia bertambah semula ke 4, menjejak separuh bawah.</p>
      <p><i>r</i> negatif bermaksud melangkah ke belakang sepanjang sinar, ke sukuan bertentangan: (−2, π/3) ialah titik (−1, −√3). Kardioid ini tidak pernah mempunyainya.</p>`,
    cam: { target: [101.4, -2.3, 0], az: -5, el: 5, dist: 33 }, lit: 'pRay', look: {}, scene: 'polar',
    fig: "r = 2 + 2 cos θ",
  },
  {
    kicker: '9.9', title: "Kecerunan lengkung kutub", sub: "θ ialah parameter",
    body: `
      <p class="lede">Lengkung kutub ialah lengkung parametrik dalam θ: <i>x</i> = <i>r</i> cos θ, <i>y</i> = <i>r</i> sin θ. Jadi <i>dy</i>/<i>dx</i> = (<i>dy</i>/<i>d</i>θ)/(<i>dx</i>/<i>d</i>θ), setiap satu dengan petua hasil darab:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{\dfrac{dr}{d\theta}\sin\theta + r\cos\theta}{\dfrac{dr}{d\theta}\cos\theta - r\sin\theta}`)}</div>
      <p>Pada θ = π/2 pada kardioid, <i>r</i> = ${f(M.R(M.THS), 0)} dan <i>dr</i>/<i>d</i>θ = −2 sin θ = ${f(M.DR(M.THS), 0)}:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{(-2)(1) + (2)(0)}{(-2)(0) - (2)(1)} = ${f(M.pslope(M.THS), 0)}`)}</div>
      <p><b><i>dr</i>/<i>d</i>θ bukan kecerunan.</b> Tandanya menunjukkan sama ada titik itu bergerak menjauhi kutub (<i>dr</i>/<i>d</i>θ &gt; 0) atau menghampirinya (&lt; 0): anak panah biru pada sinar. Pada θ = π/2 ia menghampiri sebanyak 2 unit setiap radian.</p>
      <p>Tangen mengufuk memerlukan <i>dy</i>/<i>d</i>θ = 0. Pada θ = π/3, <i>r</i> = 3 dan <i>dr</i>/<i>d</i>θ = −√3, jadi <i>dy</i>/<i>d</i>θ = −√3·(√3/2) + 3·(1/2) = 0: bahagian atas kardioid, (${f(M.PX(M.THT), 1)}, ${f(M.PY(M.THT), 3)}).</p>`,
    cam: { target: [117.4, 0, 0], az: -6, el: 6, dist: 22 }, lit: 'qRay', look: {}, scene: 'pslope',
    fig: "Tangen, sinar dan dr/dθ",
  },
  {
    kicker: '9.10', title: "Luas dalam koordinat kutub", sub: "sektor, bukan segi empat tepat",
    body: `
      <p class="lede">Luas kutub dipotong kepada baji nipis dari kutub. Baji berjejari <i>r</i> dan bersudut Δθ ialah sektor bulatan, berluas ½<i>r</i>²Δθ. Jumlahkannya:</p>
      <div class="eq">${tex(String.raw`A = \frac12\int_\alpha^\beta r^2\,d\theta`)}</div>
      <p>Rantau sukuan pertama kardioid, 0 ≤ θ ≤ π/2, dengan (2 + 2 cos θ)² = 6 + 8 cos θ + 2 cos 2θ:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} A &= \tfrac12\int_0^{\pi/2}(2 + 2\cos\theta)^2\,d\theta \\ &= \tfrac12\Big[6\theta + 8\sin\theta + \sin 2\theta\Big]_0^{\pi/2} \\ &= \tfrac{3\pi}{2} + 4 \approx ${f(M.AQ, 3)} \end{aligned}`)}</div>
      ${rows(['wedges', ...M.WEDGE_NS.filter(n => n !== 16).map(String)], [["½Σ<i>r</i>²Δθ", ...M.WEDGE_NS.filter(n => n !== 16).map(n => f(M.wedgeSum(n), 3))]])}
      <p>Seluruh kardioid, 0 hingga 2π, berluas 6π ≈ ${f(M.AFULL)}. Had ialah sudut, dan ia mesti menyapu rantau itu tepat sekali: bulatan <i>r</i> = 3 cos θ dijejak sekali oleh 0 ≤ θ ≤ π, jadi 0 hingga 2π akan mengiranya dua kali.</p>`,
    cam: { target: [131.4, 0, 0], az: -6, el: 8, dist: 22 }, lit: 'rWedges', look: {}, scene: 'parea',
    fig: "Sektor memenuhi sukuan",
  },
  {
    kicker: '9.11', title: "Luas di antara lengkung kutub", sub: "luar kuasa dua tolak dalam kuasa dua",
    body: `
      <p class="lede">Antara dua lengkung kutub, setiap baji ialah sektor lengkung luar dengan sektor lengkung dalam dikeluarkan:</p>
      <div class="eq">${tex(String.raw`A = \frac12\int_\alpha^\beta \left(R^2 - r^2\right)d\theta`)}</div>
      <p>Ambil rantau di dalam kardioid <i>R</i> = 2 + 2 cos θ dan di luar bulatan <i>r</i> = 3. Kedua-duanya bertemu apabila 2 + 2 cos θ = 3, jadi cos θ = ½ dan θ = ±π/3:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} A &= \tfrac12\int_{-\pi/3}^{\pi/3}\left[(2 + 2\cos\theta)^2 - 9\right]d\theta \\ &= \tfrac12\Big[-3\theta + 8\sin\theta + \sin 2\theta\Big]_{-\pi/3}^{\pi/3} \\ &= \tfrac{9\sqrt3 - 2\pi}{2} \approx ${f(M.AB, 3)} \end{aligned}`)}</div>
      <p>Kuasa duakan dahulu, kemudian tolak. ½∫(<i>R</i> − <i>r</i>)² <i>d</i>θ memberi ${f(WRONG_SQ, 3)}, terlalu kecil: luas baji bertambah mengikut kuasa dua jejarinya. Setiap kali: lakar, selesaikan di mana lengkung bertemu, tentukan yang mana di luar, kemudian kamirkan.</p>`,
    cam: { target: [144.5, 0, 0], az: -6, el: 6, dist: 24 }, lit: 'bRegion', look: {}, scene: 'between',
    fig: "Di dalam satu, di luar yang satu lagi",
  },
];

const pt = (x, y) => `(${f(x)}, ${f(y)})`;
export const PLATES = {
  // lift
  path: { text: "Lintasan pada kertas: setiap titik (t², t³ − 3t) untuk −2 ≤ t ≤ 2. Kon menunjukkan arah perjalanan, yang tidak dapat ditunjukkan oleh persamaan Cartes.", facts: s => [['t', f(s.lift)], ["(x, y)", pt(M.X(s.lift), M.Y(s.lift))], ["Bentuk Cartes", "y² = x(x − 3)²"]] },
  lifted: { text: "Setiap titik diangkat dari kertas pada ketinggian berkadar dengan t. Dilihat dari atas, lengkung ruang ini ialah lintasan; dilihat dari sisi, ketinggiannya ialah jam. Tirai menghubungkan kedua-duanya.", facts: s => [['t', f(s.lift)], ['height', `${f((s.lift - M.T0) * 0.75)} (0.75 setiap unit t)`]] },
  particle: { text: "Titik yang bergerak, pada kertas dan pada lengkung yang diangkat. Ia melalui (3, 0) dua kali, pada t = ±√3, pada ketinggian berbeza: tempat yang sama pada dua masa berbeza.", facts: s => [['t', f(s.lift)], ["x = t²", f(M.X(s.lift))], ["y = t³ − 3t", f(M.Y(s.lift))]] },
  // slope
  sCurve: { text: "Gelung itu sekali lagi. Kecerunannya pada satu titik datang daripada kadar perubahan x dan y terhadap masa, bukan daripada rumus y = f(x), yang tidak dimiliki lengkung ini.", facts: s => [['t', f(s.slope)], ["(x, y)", pt(M.X(s.slope), M.Y(s.slope))]] },
  sTangent: { text: "Garis tangen pada titik yang bergerak. Kecerunannya ialah (dy/dt)/(dx/dt); ia mendatar apabila dy/dt = 0 dan tegak apabila dx/dt = 0.", facts: s => [['dy/dt', f(M.DY(s.slope))], ['dx/dt', f(M.DX(s.slope))], ['dy/dx', Math.abs(M.DX(s.slope)) < 1e-6 ? "tidak tertakrif (menegak)" : f(M.slope(s.slope))]] },
  sRates: { text: "Larian dx/dt dan naikan dy/dt, kedua-duanya setiap unit masa, dilukis mengikut skala. Nisbahnya ialah kecerunan; unit masa saling memansuhkan.", facts: s => [["dx/dt = 2t", f(M.DX(s.slope))], ["dy/dt = 3t² − 3", f(M.DY(s.slope))]] },
  sSpecial: { text: "Tangen mengufuk pada (1, 2) dan (1, −2), di mana dy/dt = 0 (t = ∓1) dan dx/dt ≠ 0. Tangen mencancang pada asalan, di mana dx/dt = 0 (t = 0) dan dy/dt = −3 ≠ 0.", facts: () => [["t = −1", "dy/dt = 0, dx/dt = −2"], ["t = 1", "dy/dt = 0, dx/dt = 2"], ["t = 0", "dx/dt = 0, dy/dt = −3"]] },
  // concave
  cUp: { text: "Separuh yang dijejak untuk 0 < t ≤ 2. Di sini d²y/dx² = 3(t² + 1)/(4t³) > 0: lengkung melengkung ke atas, terletak di atas garis tangennya.", facts: s => [['t', f(s.concave)], ['d²y/dx²', s.concave > 1e-3 ? f(M.d2(s.concave), 3) : "(titik pada separuh yang lain)"]] },
  cDown: { text: "Separuh yang dijejak untuk −2 ≤ t < 0, imej cermin separuh merah pada paksi-x. Di sini t³ < 0, jadi d²y/dx² < 0: cekung ke bawah.", facts: s => [['t', f(s.concave)], ['d²y/dx²', s.concave < -1e-3 ? f(M.d2(s.concave), 3) : "(titik pada separuh yang lain)"]] },
  cTangent: { text: "Tangen berputar apabila titik bergerak. d²y/dx² mengukur kadar perubahan kecerunannya bagi setiap unit x: kadar kecerunan terhadap t, dibahagi dengan dx/dt.", facts: s => [['t', f(s.concave)], ['dy/dx', Math.abs(s.concave) < 1e-6 ? 'undefined' : f(M.slope(s.concave))], ["d/dt (dy/dx)", f(1.5 + 1.5 / s.concave ** 2)], ['d²y/dx²', Math.abs(s.concave) < 1e-6 ? 'undefined' : f(M.d2(s.concave), 3)]] },
  // arc
  aLoop: { text: "Gelung dari t = −√3 hingga t = √3: ia bermula dan berakhir pada (3, 0) dan dijejak tepat sekali di antaranya. Panjangnya ialah kamiran kalkulator bagi laju.", facts: () => [['length', f(M.LOOP_L, 4)], ['integrand', "√(4t² + (3t² − 3)²)"]] },
  aChords: { text: "Kord lurus antara titik yang jaraknya sama dalam t. Setiap satu ialah √(Δx² + Δy²); garis lurus ialah laluan terpendek, jadi jumlahnya sentiasa sedikit di bawah panjang, dan menghampirinya apabila kord menjadi lebih pendek.", facts: s => [['chords', `${s.arc}`], ['total', f(M.chordLen(s.arc), 4)], ["kurang sebanyak", f(M.LOOP_L - M.chordLen(s.arc), 4)]] },
  // vec
  vCurve: { text: "Zarah yang bergerak sepanjang r(t) = ⟨t², t³ − 3t⟩ untuk −2 ≤ t ≤ 2.", facts: s => [['t', f(s.vec)], ['r(t)', `⟨${f(M.X(s.vec))}, ${f(M.Y(s.vec))}⟩`]] },
  vPos: { text: "Vektor kedudukan, dari asalan ke zarah. Komponennya ialah x(t) dan y(t).", facts: s => [['r', `⟨${f(M.X(s.vec))}, ${f(M.Y(s.vec))}⟩`], ["jarak dari asalan", f(Math.hypot(M.X(s.vec), M.Y(s.vec)))]] },
  vVel: { text: "Halaju r′(t), dilukis dari zarah. Sentiasa bersinggungan dengan lintasan; panjangnya ialah laju.", facts: s => [['v', `⟨${f(M.DX(s.vec))}, ${f(M.DY(s.vec))}⟩`], ["laju |v|", f(M.speed(s.vec))], ["kecerunan v", Math.abs(M.DX(s.vec)) < 1e-6 ? 'vertical' : f(M.slope(s.vec))]] },
  vAcc: { text: "Pecutan v′(t). Ia menuju ke dalam lengkungan lintasan. Apabila ia mempunyai bahagian sepanjang v (a · v > 0) zarah memecut; bertentangan dengan v, ia memperlahan.", facts: s => { const t = s.vec, dot = M.DX(t) * 2 + M.DY(t) * 6 * t; return [['a', `⟨2, ${f(M.D2Y(t))}⟩`], ["a · v", f(dot)], ["lajunya ialah", dot > 1e-6 ? 'increasing' : dot < -1e-6 ? 'decreasing' : "seketika malar"]]; } },
  // integ
  iPath: { text: "Kedudukan tepat r(t) = ⟨t − sin t, 1 − cos t⟩ = r(0) + ∫₀ᵗ v dt, dengan r(0) = ⟨0, 0⟩.", facts: () => [['r(π)', "⟨π, 2⟩ = ⟨3.142, 2⟩"], ['r(2π)', "⟨2π, 0⟩ = ⟨6.283, 0⟩"]] },
  iSteps: { text: `Setiap anak panah ialah v(tₖ)·Δt: halaju pada pertengahan satu langkah masa yang pendek didarab dengan langkah itu. Apabila disambung hujung ke pangkal, anak panah itu menjumlahkan sesaran, iaitu hasil tambah Riemann bagi setiap komponen serentak.`, facts: s => { const k = Math.min(Math.floor(s.integ), M.STEPS), [x, y] = M.sumPath(k)[k]; return [["langkah yang disusun", `${k} of ${M.STEPS}`], ['sum', `⟨${f(x, 3)}, ${f(y, 3)}⟩`], ["r(t) tepat", `⟨${f(M.CX(k * M.CT1 / M.STEPS), 3)}, ${f(M.CY(k * M.CT1 / M.STEPS), 3)}⟩`]]; } },
  iEnds: { text: "Titik mula r(0) ialah syarat awal: kamiran v hanya memberikan perubahan kedudukan. Bulatan kosong menandakan r(π) = ⟨π, 2⟩ dan r(2π) = ⟨2π, 0⟩.", facts: () => [['r(0)', '⟨0, 0⟩'], ["∫₀^π v dt", "⟨π, 2⟩"], ["∫₀^2π v dt", "⟨2π, 0⟩"]] },
  // wheel
  wWheel: { text: "Sebuah roda berjejari 1 yang bergolek tanpa tergelincir: pusatnya bergerak ke kanan pada 1 unit sesaat sementara ia berputar 1 radian sesaat. Pusat roda berada di (t, 1).", facts: s => [['t', f(s.wheel)], ['hub', pt(s.wheel, 1)]] },
  wTrace: { text: "Sikloid yang telah dilakarkan setakat ini. Satu gerbang, 0 ≤ t ≤ 2π, panjangnya 8, manakala kedua-dua hujungnya hanya berjarak 2π ≈ 6.283.", facts: s => [["jarak setakat ini", f(M.cdist(s.wheel), 3)], ["sesaran setakat ini", f(Math.hypot(M.CX(s.wheel), M.CY(s.wheel)), 3)]] },
  wPoint: { text: "Titik pada pinggir roda. Di tempat ia menyentuh tanah, halajunya sifar: bahagian bawah roda yang bergolek berada dalam keadaan rehat seketika.", facts: s => [['r(t)', `⟨${f(M.CX(s.wheel))}, ${f(M.CY(s.wheel))}⟩`], ['speed', f(M.cspeed(s.wheel))]] },
  wVel: { text: "Halaju ⟨1 − cos t, sin t⟩. Panjangnya, 2|sin(t/2)|, ialah 0 pada tanah dan 2 di puncak.", facts: s => [['v', `⟨${f(M.CVX(s.wheel))}, ${f(M.CVY(s.wheel))}⟩`], ['speed', f(M.cspeed(s.wheel))], ['moving', M.CVY(s.wheel) > 1e-3 ? "ke atas dan ke kanan" : M.CVY(s.wheel) < -1e-3 ? "ke bawah dan ke kanan" : M.cspeed(s.wheel) > 1e-3 ? "kanan, mendatar" : "pegun"]] },
  wAcc: { text: "Pecutan ⟨sin t, cos t⟩: panjangnya sentiasa 1, sentiasa menuju ke pusat roda. Dilukis pada tiga perempat skala halaju.", facts: s => [['a', `⟨${f(M.CAX(s.wheel))}, ${f(M.CAY(s.wheel))}⟩`], ['|a|', '1.00']] },
  // polar
  pCurve: { text: "Kardioid r = 2 + 2 cos θ, sedang dilakarkan apabila θ berubah dari 0 hingga 2π. Ia menyentuh kutub sekali sahaja, pada θ = π, iaitu r = 0.", facts: s => [['θ', f(s.polar)], ['r', f(M.R(s.polar))]] },
  pRay: { text: "Sinar pada sudut θ daripada paksi-x positif, dengan titik pada jarak r di sepanjangnya: x = r cos θ, y = r sin θ.", facts: s => [['θ', `${f(s.polar)} rad`], ['r', f(M.R(s.polar))], ["(x, y)", pt(M.PX(s.polar), M.PY(s.polar))]] },
  pGraph: { text: "Fungsi yang sama r = 2 + 2 cos θ pada paksi biasa: θ mendatar, r menegak. Setiap ketinggian ialah panjang sinar dalam gambar kutub.", facts: s => [['θ', f(s.polar)], ['r', f(M.R(s.polar))], ['dr/dθ', f(M.DR(s.polar))]] },
  // pslope
  qCurve: { text: "Kardioid, dengan x = (2 + 2 cos θ) cos θ dan y = (2 + 2 cos θ) sin θ: satu lengkung parametrik dalam θ.", facts: s => [['θ', f(s.pslope)], ["(x, y)", pt(M.PX(s.pslope), M.PY(s.pslope))]] },
  qTangent: { text: "Tangen pada titik yang bergerak, dengan kecerunan (dy/dθ)/(dx/dθ). Pada kutub (θ = π) kedua-duanya ialah 0: puncak itu tiada kecerunan tangen daripada rumus ini.", facts: s => [['dx/dθ', f(M.DXT(s.pslope))], ['dy/dθ', f(M.DYT(s.pslope))], ['dy/dx', Math.abs(M.DXT(s.pslope)) < 1e-6 ? 'undefined' : f(M.pslope(s.pslope))]] },
  qRay: { text: "Sinar ke titik itu, dan dr/dθ sebagai anak panah di sepanjangnya: ke luar apabila r bertambah, ke dalam apabila r berkurang. Ia tidak menunjukkan arah tangen.", facts: s => [['r', f(M.R(s.pslope))], ['dr/dθ', f(M.DR(s.pslope))], ["jadi titik itu", M.DR(s.pslope) > 1e-6 ? "bergerak menjauhi kutub" : M.DR(s.pslope) < -1e-6 ? "bergerak menghampiri kutub" : "seketika berada pada jarak yang tetap"]] },
  qSpecial: { text: "θ = π/3: r = 3, dy/dθ = 0, tangen mengufuk di bahagian atas. θ = π/2: r = 2, kecerunan (−2)/(−2) = 1.", facts: () => [["θ = π/3", `(${f(M.PX(M.THT), 1)}, ${f(M.PY(M.THT), 3)}), kecerunan 0`], ["θ = π/2", "(0, 2), kecerunan 1"]] },
  // parea
  rCurve: { text: "Seluruh kardioid: ½∫₀^2π (2 + 2 cos θ)² dθ = 6π.", facts: () => [['area', `6π ≈ ${f(M.AFULL, 3)}`]] },
  rRegion: { text: "Rantau yang disapu oleh sinar dari θ = 0 hingga θ = π/2, sehingga kardioid.", facts: () => [['area', `3π/2 + 4 ≈ ${f(M.AQ, 4)}`]] },
  rWedges: { text: "Setiap baji ialah sektor bulatan dengan jejari r pada sudut tengah hirisannya: luas ½r²Δθ. Jumlah baji ialah hasil tambah Riemann bagi ½∫r² dθ.", facts: s => { const n = M.WEDGE_NS[s.parea]; return [['wedges', `${n}`], ["Δθ", f(Math.PI / 2 / n, 4)], ['sum', f(M.wedgeSum(n), 4)], ['exact', f(M.AQ, 4)]]; } },
  // between
  bOuter: { text: "Kardioid ialah lengkung luar untuk −π/3 < θ < π/3, iaitu apabila 2 + 2 cos θ > 3.", facts: s => [['θ', f(s.between)], ['R', f(M.R(s.between))]] },
  bInner: { text: "Bulatan r = 3, sempadan dalam bagi rantau itu.", facts: () => [['r', '3']] },
  bMeet: { text: "Samakan kedua-duanya: 2 + 2 cos θ = 3, cos θ = ½, θ = ±π/3. Inilah had kamiran itu.", facts: () => [["θ = π/3", `(${f(M.PX(M.THT), 2)}, ${f(M.PY(M.THT), 3)})`], ["θ = −π/3", `(${f(M.PX(-M.THT), 2)}, ${f(M.PY(-M.THT), 3)})`]] },
  bRegion: { text: "Disapu oleh sinar dari θ = −π/3: setiap baji nipis ialah ½(R² − r²)Δθ, iaitu sektor luar tolak sektor dalam.", facts: s => [['θ', f(s.between)], ["R² − r²", f(M.R(s.between) ** 2 - 9)], ["luas setakat ini", f(M.abSoFar(s.between), 3)], ['total', `(9√3 − 2π)/2 ≈ ${f(M.AB, 3)}`]] },
};

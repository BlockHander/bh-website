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
    kicker: "Bab 9", title: "Parametrik, polar, dan vektor", sub: "kurva yang digambar menurut waktu",
    body: `
      <p class="lede">Sampai sekarang kurva adalah sebuah grafik, <i>y</i> sebagai fungsi dari <i>x</i>. Di bab ini sebuah titik bergerak, dan <i>x</i> serta <i>y</i>-nya masing-masing adalah fungsi waktu.</p>
      <p>Seluruh unit ini <b>hanya untuk BC</b>: Unit 9 AP Calculus BC.</p>
      <p>Gambar ini mengangkat setiap titik pada lintasan <i>x</i> = <i>t</i>², <i>y</i> = <i>t</i>³ − 3<i>t</i> dari kertas sesuai waktunya <i>t</i>. Lintasan di kertas adalah bayangan sebuah kurva di ruang, dan tinggi yang dilupakan bayangan itu adalah waktunya.</p>
      <p>Tiga bahasa berjalan sepanjang bab ini: <b>persamaan parametrik</b> (<i>x</i> dan <i>y</i> dalam <i>t</i>), <b>vektor</b> (posisi, kecepatan, dan percepatan sebagai anak panah) dan <b>koordinat polar</b> (jarak <i>r</i> pada sudut θ). Pertanyaannya adalah yang lama (kemiringan, kecekungan, panjang, luas), hanya diajukan dalam bahasa yang baru.</p>`,
    cam: { target: [2, 0, 1.3], az: -40, el: 24, dist: 25 }, lit: 'lifted', look: {}, scene: 'lift',
    fig: "Sebuah lintasan dan waktunya",
  },
  {
    kicker: '9.1', title: "Persamaan parametrik", sub: "x dan y, masing-masing digerakkan oleh t",
    body: `
      <p class="lede">Sepasang persamaan <i>x</i> = <i>f</i>(<i>t</i>), <i>y</i> = <i>g</i>(<i>t</i>) memberi satu titik untuk setiap nilai parameter <i>t</i>. Saat <i>t</i> berjalan, titik itu melukis kurva, dengan suatu arah. Di sini −2 ≤ <i>t</i> ≤ 2:</p>
      <div class="eq">${tex(String.raw`x = t^2,\quad y = t^3 - 3t`)}</div>
      ${rows(["<i>t</i>", '−2', '−1', '0', '1', '2'], [["<i>x</i>", ...[-2, -1, 0, 1, 2].map(t => g(M.X(t)))], ["<i>y</i>", ...[-2, -1, 0, 1, 2].map(t => g(M.Y(t)))]])}
      <p>Titik mulai di (4, −2), naik ke (1, 2), melewati titik asal saat <i>t</i> = 0, turun ke (1, −2), dan naik kembali ke (4, 2). Titik itu mengunjungi (3, 0) dua kali, pada <i>t</i> = −√3 dan <i>t</i> = √3: kurva parametrik bisa memotong dirinya sendiri, sesuatu yang tidak mungkin terjadi pada grafik fungsi.</p>
      <p><b>Mengeliminasi parameter</b>: <i>y</i> = <i>t</i>(<i>t</i>² − 3), sehingga <i>y</i>² = <i>t</i>²(<i>t</i>² − 3)² = <i>x</i>(<i>x</i> − 3)². Persamaan itu memiliki titik-titik yang sama tetapi kehilangan arah dan waktunya; kerucut pada kertas menyimpan arahnya, dan kurva yang terangkat menyimpan waktunya.</p>`,
    cam: { target: [2, 0, 1.1], az: -24, el: 14, dist: 22 }, lit: 'path', look: {}, scene: 'lift',
    fig: "x = t², y = t³ − 3t",
  },
  {
    kicker: '9.2', title: "Kemiringan kurva parametrik", sub: "dy/dx = (dy/dt)/(dx/dt)",
    body: `
      <p class="lede">Dalam waktu singkat <i>dt</i> titik bergerak <i>dx</i> ke samping dan <i>dy</i> ke atas. Kemiringannya adalah perbandingan keduanya, dan <i>dt</i> saling meniadakan:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}, \qquad \frac{dx}{dt} \ne 0`)}</div>
      <p>Untuk lengkungan ini, <i>dx</i>/<i>dt</i> = 2<i>t</i> dan <i>dy</i>/<i>dt</i> = 3<i>t</i>² − 3. Pada <i>t</i> = ${M.TS} titik berada di (${M.X(M.TS)}, ${M.Y(M.TS)}), dengan <i>dx</i>/<i>dt</i> = ${M.DX(M.TS)} dan <i>dy</i>/<i>dt</i> = ${M.DY(M.TS)}:</p>
      <div class="eq">${tex(String.raw`\left.\frac{dy}{dx}\right|_{t=${M.TS}} = \frac{${M.DY(M.TS)}}{${M.DX(M.TS)}} = ${g(M.slope(M.TS))}`)}</div>
      <p>Garis singgung: <i>y</i> − ${M.Y(M.TS)} = ${g(M.slope(M.TS))}(<i>x</i> − ${M.X(M.TS)}). Anak panah biru adalah pergeseran mendatar <i>dx</i>/<i>dt</i> dan kenaikan <i>dy</i>/<i>dt</i> per satuan waktu.</p>
      <p><b>Garis singgung mendatar</b>: <i>dy</i>/<i>dt</i> = 0 dengan <i>dx</i>/<i>dt</i> ≠ 0, pada <i>t</i> = ±${M.TH}, yaitu titik (1, −2) dan (1, 2). <b>Garis singgung tegak</b>: <i>dx</i>/<i>dt</i> = 0 dengan <i>dy</i>/<i>dt</i> ≠ 0, pada <i>t</i> = 0, yaitu titik asal. Di (3, 0) ada dua garis singgung, dengan kemiringan ±√3 ≈ ±${f(M.slope(M.TC))}, satu untuk setiap lintasan.</p>`,
    cam: { target: [16.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'sTangent', look: {}, scene: 'slope',
    fig: "Naik per datar, per satuan waktu",
  },
  {
    kicker: '9.3', title: "Turunan kedua", sub: "turunkan kemiringannya, lalu bagi dengan dx/dt sekali lagi",
    body: `
      <p class="lede"><i>d</i>²<i>y</i>/<i>dx</i>² adalah seberapa cepat kemiringan berubah per satuan <i>x</i>. Turunkan kemiringan terhadap <i>t</i>, lalu bagi dengan <i>dx</i>/<i>dt</i> sekali lagi:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = \frac{\dfrac{d}{dt}\!\left(\dfrac{dy}{dx}\right)}{dx/dt}`)}</div>
      <p>Untuk kurva berbentuk simpul, ${tex.inline(String.raw`\frac{dy}{dx} = \frac{3t^2 - 3}{2t} = \tfrac32 t - \tfrac32 t^{-1}`)}, dengan turunan terhadap <i>t</i> sebesar ${tex.inline(String.raw`\tfrac32 + \tfrac{3}{2t^2}`)}; bagi dengan 2<i>t</i>:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = \frac{3(t^2+1)}{4t^3}`)}</div>
      <p>Pada <i>t</i> = ${M.TS} nilainya 15/32 ≈ ${f(M.d2(M.TS), 3)}, positif: cekung ke atas. Tandanya sama dengan tanda <i>t</i>: setengah bagian merah (<i>t</i> &gt; 0) melengkung ke atas, setengah bagian biru (<i>t</i> &lt; 0) melengkung ke bawah.</p>
      <p><b>Jebakannya</b>: (<i>d</i>²<i>y</i>/<i>dt</i>²)/(<i>d</i>²<i>x</i>/<i>dt</i>²) = 6<i>t</i>/2 = ${g(M.D2Y(M.TS) / M.D2X())} pada <i>t</i> = ${M.TS}. Itu bukan <i>d</i>²<i>y</i>/<i>dx</i>².</p>`,
    cam: { target: [30.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'cUp', look: {}, scene: 'concave',
    fig: "Melengkung ke atas, melengkung ke bawah",
  },
  {
    kicker: '9.4', title: "Panjang busur", sub: "menjumlahkan kelajuan",
    body: `
      <p class="lede">Dalam selang waktu <i>dt</i> titik bergerak sejauh ${tex.inline(String.raw`\sqrt{dx^2 + dy^2} = \sqrt{(dx/dt)^2 + (dy/dt)^2}\,dt`)}. Jumlahkan semuanya:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt`)}</div>
      <p>Ini menghitung kurva tepat sekali hanya jika kurva dilintasi sekali saat <i>t</i> bergerak dari <i>a</i> ke <i>b</i>. Simpul dilintasi sekali untuk −√3 ≤ <i>t</i> ≤ √3:</p>
      <div class="eq">${tex(String.raw`L = \int_{-\sqrt3}^{\sqrt3} \sqrt{4t^2 + (3t^2 - 3)^2}\,dt`)}</div>
      <p>yaitu ${f(M.LOOP_L, 3)}. Tidak ada antiturunan yang tampak: seperti kebanyakan panjang busur di AP, ini adalah integral yang dihitung dengan kalkulator. Tali busur merah menunjukkan asal rumusnya: tiap tali busur panjangnya ${tex.inline(String.raw`\sqrt{\Delta x^2 + \Delta y^2}`)}, mendekati ${tex.inline(String.raw`\sqrt{x'^2 + y'^2}\,\Delta t`)}, dan jumlah totalnya naik mendekati panjang kurva dari bawah.</p>
      ${rows(['chords', ...[2, 4, 8, 24].map(String)], [['total', ...[2, 4, 8, 24].map(n => f(M.chordLen(n), 3))]])}`,
    cam: { target: [44.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'aChords', look: {}, scene: 'arc',
    fig: "Tali busur yang mendekati panjang kurva",
  },
  {
    kicker: '9.5', title: "Fungsi bernilai vektor", sub: "posisi, kecepatan, percepatan",
    body: `
      <p class="lede">Tuliskan titik yang bergerak sebagai satu objek, yaitu vektor posisinya <b>r</b>(<i>t</i>) = ⟨<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)⟩. Turunannya diambil komponen demi komponen:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf r(t) &= \langle t^2,\ t^3 - 3t\rangle \\ \mathbf v(t) = \mathbf r'(t) &= \langle 2t,\ 3t^2 - 3\rangle \\ \mathbf a(t) = \mathbf v'(t) &= \langle 2,\ 6t\rangle \end{aligned}`)}</div>
      <p>Pada <i>t</i> = ${M.TS}: <b>r</b> = ⟨${M.X(M.TS)}, ${M.Y(M.TS)}⟩, <b>v</b> = ⟨${M.DX(M.TS)}, ${M.DY(M.TS)}⟩, <b>a</b> = ⟨${M.D2X()}, ${M.D2Y(M.TS)}⟩. <b>Laju</b> adalah panjang vektor kecepatan:</p>
      <div class="eq">${tex(String.raw`|\mathbf v(${M.TS})| = \sqrt{${M.DX(M.TS)}^2 + ${M.DY(M.TS)}^2} = \sqrt{${M.DX(M.TS) ** 2 + M.DY(M.TS) ** 2}} \approx ${f(M.speed(M.TS), 3)}`)}</div>
      <p>Kecepatan menyinggung lintasan dan menunjuk arah gerak partikel; kemiringannya ${M.DY(M.TS)}/${M.DX(M.TS)} adalah <i>dy</i>/<i>dx</i> dari 9.2. Percepatan menunjuk ke dalam tikungan, ke sisi cekung; bagian percepatan yang searah <b>v</b> mengubah laju.</p>`,
    cam: { target: [58.3, 0.3, 0], az: -8, el: 6, dist: 23 }, lit: 'vVel', look: {}, scene: 'vec',
    fig: "r, v, dan a",
  },
  {
    kicker: '9.6', title: "Mengintegralkan fungsi vektor", sub: "dari kecepatan kembali ke posisi",
    body: `
      <p class="lede">Fungsi vektor diintegralkan komponen demi komponen. Untuk kembali dari kecepatan ke posisi, diperlukan juga titik awal, yang berperan seperti +<i>C</i>:</p>
      <div class="eq">${tex(String.raw`\mathbf r(b) = \mathbf r(a) + \int_a^b \mathbf v(t)\,dt`)}</div>
      <p>Sebuah titik di tepi roda yang menggelinding memiliki <b>v</b>(<i>t</i>) = ⟨1 − cos <i>t</i>, sin <i>t</i>⟩ dan mulai dari <b>r</b>(0) = ⟨0, 0⟩. Di mana titik itu pada <i>t</i> = π?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x(\pi) &= 0 + \int_0^\pi (1 - \cos t)\,dt = \pi \\ y(\pi) &= 0 + \int_0^\pi \sin t\,dt = 2 \end{aligned}`)}</div>
      <p>Jadi <b>r</b>(π) = ⟨π, 2⟩, dan untuk sembarang <i>t</i>, <b>r</b>(<i>t</i>) = ⟨<i>t</i> − sin <i>t</i>, 1 − cos <i>t</i>⟩.</p>
      <p>Gambar melakukan integral yang sama sebagai jumlah: ${M.STEPS} langkah pendek <b>v</b>(<i>t</i><sub><i>k</i></sub>)Δ<i>t</i> disusun ujung ke pangkal. Setelah ${M.STEPS / 2} langkah, jumlahnya ⟨${f(M.sumPath(M.STEPS / 2)[M.STEPS / 2][0], 3)}, ${f(M.sumPath(M.STEPS / 2)[M.STEPS / 2][1], 3)}⟩ dibandingkan nilai eksak ⟨π, 2⟩; setelah ${M.STEPS} langkah, jumlahnya mencapai ⟨2π, 0⟩. Titik awal lain akan menggeser seluruh lintasan: integral hanya memberikan perpindahan.</p>`,
    cam: { target: [73.3, 1.0, 0], az: -6, el: 6, dist: 17 }, lit: 'iSteps', look: {}, scene: 'integ',
    fig: "Kecepatan, dijumlahkan",
  },
  {
    kicker: '9.7', title: "Gerak pada bidang", sub: "kelajuan, jarak, dan perpindahan",
    body: `
      <p class="lede">Titik di tepi pada 9.6 adalah partikel yang bergerak: roda berjari-jari 1 menggelinding ke kanan dengan satu radian per detik, dan titik itu membentuk sikloid.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf v| &= \sqrt{(1 - \cos t)^2 + \sin^2 t} \\ &= \sqrt{2 - 2\cos t} = 2\left|\sin\tfrac t2\right| \end{aligned}`)}</div>
      <p>Lajunya 0 pada <i>t</i> = 0 dan 2π, saat titik menyentuh tanah: titik berhenti sesaat, lalu terangkat lurus ke atas. Lajunya mencapai puncak ${f(M.cspeed(M.CTM), 0)} di titik teratas, <i>t</i> = π, dua kali laju poros roda. Titik bergerak naik selama <i>dy</i>/<i>dt</i> = sin <i>t</i> &gt; 0, dan tidak pernah ke kiri: <i>dx</i>/<i>dt</i> = 1 − cos <i>t</i> ≥ 0.</p>
      ${rows(["satu lengkung, 0 ≤ <i>t</i> ≤ 2π", "integral dari", 'value'], [["jarak tempuh", "laju |<b>v</b>|", `∫ 2 sin(<i>t</i>/2) <i>dt</i> = ${f(M.ARCH, 0)}`], ['displacement', "kecepatan <b>v</b>", `⟨2π, 0⟩, panjang ${f(M.CT1, 3)}`]])}
      <p>Jarak adalah integral laju; perpindahan adalah integral kecepatan. Percepatan <b>a</b> = ⟨sin <i>t</i>, cos <i>t</i>⟩ panjangnya 1 pada setiap saat dan menunjuk dari titik tepi ke poros roda.</p>`,
    cam: { target: [87.5, 1.0, 0.3], az: -10, el: 9, dist: 21 }, lit: 'wVel', look: {}, scene: 'wheel',
    fig: "Titik di tepi roda yang menggelinding",
  },
  {
    kicker: '9.8', title: "Koordinat polar", sub: "jarak pada suatu sudut",
    body: `
      <p class="lede">Sebuah titik dapat dinyatakan dengan jaraknya <i>r</i> dari kutub (titik asal) dan sudut θ yang dibentuk sinarnya dengan sumbu <i>x</i> positif.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x = r\cos\theta,\quad y = r\sin\theta \\ r^2 = x^2 + y^2,\quad \tan\theta = \tfrac yx \end{gathered}`)}</div>
      <p>Kurva polar menyatakan <i>r</i> sebagai fungsi θ. Kardioid <i>r</i> = 2 + 2 cos θ:</p>
      ${rows(['θ', ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(ang)], [["<i>r</i>", ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(th => g(M.R(th)))], ["(<i>x</i>, <i>y</i>)", ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(th => `(${g(M.PX(th) + 0)}, ${g(M.PY(th) + 0)})`)]])}
      <p>Bacalah kurva dari grafik <i>r</i> terhadap θ di bawahnya: setiap tinggi di sana adalah panjang sinar biru di atasnya. Saat θ bergerak dari 0 ke π, <i>r</i> turun dari 4 ke 0 dan titik meluncur ke kutub; dari π ke 2π nilainya naik lagi ke 4, membentuk bagian bawah.</p>
      <p><i>r</i> negatif berarti melangkah mundur sepanjang sinar, ke kuadran yang berlawanan: (−2, π/3) adalah titik (−1, −√3). Kardioid ini tidak pernah memilikinya.</p>`,
    cam: { target: [101.4, -2.3, 0], az: -5, el: 5, dist: 33 }, lit: 'pRay', look: {}, scene: 'polar',
    fig: "r = 2 + 2 cos θ",
  },
  {
    kicker: '9.9', title: "Kemiringan kurva polar", sub: "θ adalah parameternya",
    body: `
      <p class="lede">Kurva polar adalah kurva parametrik dalam θ: <i>x</i> = <i>r</i> cos θ, <i>y</i> = <i>r</i> sin θ. Jadi <i>dy</i>/<i>dx</i> = (<i>dy</i>/<i>d</i>θ)/(<i>dx</i>/<i>d</i>θ), masing-masing dengan aturan hasil kali:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{\dfrac{dr}{d\theta}\sin\theta + r\cos\theta}{\dfrac{dr}{d\theta}\cos\theta - r\sin\theta}`)}</div>
      <p>Pada θ = π/2 di kardioid, <i>r</i> = ${f(M.R(M.THS), 0)} dan <i>dr</i>/<i>d</i>θ = −2 sin θ = ${f(M.DR(M.THS), 0)}:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{(-2)(1) + (2)(0)}{(-2)(0) - (2)(1)} = ${f(M.pslope(M.THS), 0)}`)}</div>
      <p><b><i>dr</i>/<i>d</i>θ bukanlah kemiringan.</b> Tandanya menunjukkan apakah titik bergerak menjauhi kutub (<i>dr</i>/<i>d</i>θ &gt; 0) atau mendekatinya (&lt; 0): panah biru pada sinar. Pada θ = π/2 titik mendekat dengan 2 satuan per radian.</p>
      <p>Garis singgung horizontal memerlukan <i>dy</i>/<i>d</i>θ = 0. Pada θ = π/3, <i>r</i> = 3 dan <i>dr</i>/<i>d</i>θ = −√3, sehingga <i>dy</i>/<i>d</i>θ = −√3·(√3/2) + 3·(1/2) = 0: puncak kardioid, (${f(M.PX(M.THT), 1)}, ${f(M.PY(M.THT), 3)}).</p>`,
    cam: { target: [117.4, 0, 0], az: -6, el: 6, dist: 22 }, lit: 'qRay', look: {}, scene: 'pslope',
    fig: "Garis singgung, sinar, dan dr/dθ",
  },
  {
    kicker: '9.10', title: "Luas dalam koordinat polar", sub: "juring, bukan persegi panjang",
    body: `
      <p class="lede">Luas dalam koordinat polar dipotong menjadi juring-juring tipis dari kutub. Juring dengan jari-jari <i>r</i> dan sudut Δθ adalah juring lingkaran dengan luas ½<i>r</i>²Δθ. Jumlahkan semuanya:</p>
      <div class="eq">${tex(String.raw`A = \frac12\int_\alpha^\beta r^2\,d\theta`)}</div>
      <p>Daerah kardioid pada kuadran pertama, 0 ≤ θ ≤ π/2, dengan (2 + 2 cos θ)² = 6 + 8 cos θ + 2 cos 2θ:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} A &= \tfrac12\int_0^{\pi/2}(2 + 2\cos\theta)^2\,d\theta \\ &= \tfrac12\Big[6\theta + 8\sin\theta + \sin 2\theta\Big]_0^{\pi/2} \\ &= \tfrac{3\pi}{2} + 4 \approx ${f(M.AQ, 3)} \end{aligned}`)}</div>
      ${rows(['wedges', ...M.WEDGE_NS.filter(n => n !== 16).map(String)], [["½Σ<i>r</i>²Δθ", ...M.WEDGE_NS.filter(n => n !== 16).map(n => f(M.wedgeSum(n), 3))]])}
      <p>Seluruh kardioid, 0 sampai 2π, memiliki luas 6π ≈ ${f(M.AFULL)}. Batasnya adalah sudut, dan harus menyapu daerah tepat satu kali: lingkaran <i>r</i> = 3 cos θ dilintasi sekali oleh 0 ≤ θ ≤ π, sehingga 0 sampai 2π akan menghitungnya dua kali.</p>`,
    cam: { target: [131.4, 0, 0], az: -6, el: 8, dist: 22 }, lit: 'rWedges', look: {}, scene: 'parea',
    fig: "Juring yang mengisi kuadran",
  },
  {
    kicker: '9.11', title: "Luas di antara kurva polar", sub: "luar kuadrat dikurangi dalam kuadrat",
    body: `
      <p class="lede">Di antara dua kurva polar, setiap juring adalah juring kurva luar dikurangi juring kurva dalam:</p>
      <div class="eq">${tex(String.raw`A = \frac12\int_\alpha^\beta \left(R^2 - r^2\right)d\theta`)}</div>
      <p>Ambil daerah di dalam kardioid <i>R</i> = 2 + 2 cos θ dan di luar lingkaran <i>r</i> = 3. Keduanya berpotongan di 2 + 2 cos θ = 3, jadi cos θ = ½ dan θ = ±π/3:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} A &= \tfrac12\int_{-\pi/3}^{\pi/3}\left[(2 + 2\cos\theta)^2 - 9\right]d\theta \\ &= \tfrac12\Big[-3\theta + 8\sin\theta + \sin 2\theta\Big]_{-\pi/3}^{\pi/3} \\ &= \tfrac{9\sqrt3 - 2\pi}{2} \approx ${f(M.AB, 3)} \end{aligned}`)}</div>
      <p>Kuadratkan dulu, baru kurangkan. ½∫(<i>R</i> − <i>r</i>)² <i>d</i>θ memberikan ${f(WRONG_SQ, 3)}, jauh terlalu kecil: luas juring bertambah dengan kuadrat jari-jarinya. Selalu lakukan ini: buat sketsa, cari titik potong kurva, tentukan mana yang di luar, lalu integralkan.</p>`,
    cam: { target: [144.5, 0, 0], az: -6, el: 6, dist: 24 }, lit: 'bRegion', look: {}, scene: 'between',
    fig: "Di dalam yang satu, di luar yang lain",
  },
];

const pt = (x, y) => `(${f(x)}, ${f(y)})`;
export const PLATES = {
  // lift
  path: { text: "Lintasan pada kertas: setiap titik (t², t³ − 3t) untuk −2 ≤ t ≤ 2. Kerucut menunjukkan arah gerak, yang tidak dapat ditunjukkan oleh persamaan Kartesius.", facts: s => [['t', f(s.lift)], ["(x, y)", pt(M.X(s.lift), M.Y(s.lift))], ["Bentuk kartesius", "y² = x(x − 3)²"]] },
  lifted: { text: "Setiap titik diangkat dari kertas setinggi yang sebanding dengan t-nya. Dilihat dari atas, kurva ruang ini adalah lintasannya; dilihat dari samping, tingginya adalah jam. Tirai menghubungkan keduanya.", facts: s => [['t', f(s.lift)], ['height', `${f((s.lift - M.T0) * 0.75)} (0.75 per satuan t)`]] },
  particle: { text: "Titik yang bergerak, pada kertas dan pada kurva yang terangkat. Titik melewati (3, 0) dua kali, pada t = ±√3, pada ketinggian berbeda: tempat yang sama pada dua waktu yang berbeda.", facts: s => [['t', f(s.lift)], ["x = t²", f(M.X(s.lift))], ["y = t³ − 3t", f(M.Y(s.lift))]] },
  // slope
  sCurve: { text: "Simpul itu lagi. Kemiringannya di suatu titik berasal dari seberapa cepat x dan y berubah terhadap waktu, bukan dari rumus y = f(x), yang tidak dimiliki kurva ini.", facts: s => [['t', f(s.slope)], ["(x, y)", pt(M.X(s.slope), M.Y(s.slope))]] },
  sTangent: { text: "Garis singgung di titik yang bergerak. Kemiringannya (dy/dt)/(dx/dt); garis mendatar saat dy/dt = 0 dan tegak saat dx/dt = 0.", facts: s => [['dy/dt', f(M.DY(s.slope))], ['dx/dt', f(M.DX(s.slope))], ['dy/dx', Math.abs(M.DX(s.slope)) < 1e-6 ? "tidak terdefinisi (vertikal)" : f(M.slope(s.slope))]] },
  sRates: { text: "Selisih mendatar dx/dt dan selisih tegak dy/dt, keduanya per satuan waktu, digambar sesuai skala. Rasio keduanya adalah kemiringan; satuan waktu saling meniadakan.", facts: s => [["dx/dt = 2t", f(M.DX(s.slope))], ["dy/dt = 3t² − 3", f(M.DY(s.slope))]] },
  sSpecial: { text: "Garis singgung horizontal di (1, 2) dan (1, −2), tempat dy/dt = 0 (t = ∓1) dan dx/dt ≠ 0. Garis singgung vertikal di titik asal, tempat dx/dt = 0 (t = 0) dan dy/dt = −3 ≠ 0.", facts: () => [["t = −1", "dy/dt = 0, dx/dt = −2"], ["t = 1", "dy/dt = 0, dx/dt = 2"], ["t = 0", "dx/dt = 0, dy/dt = −3"]] },
  // concave
  cUp: { text: "Setengah bagian yang dilintasi untuk 0 < t ≤ 2. Di sini d²y/dx² = 3(t² + 1)/(4t³) > 0: kurva melengkung ke atas, terletak di atas garis-garis singgungnya.", facts: s => [['t', f(s.concave)], ['d²y/dx²', s.concave > 1e-3 ? f(M.d2(s.concave), 3) : "(titik pada separuh yang lain)"]] },
  cDown: { text: "Setengah bagian yang dilintasi untuk −2 ≤ t < 0, bayangan cermin bagian merah terhadap sumbu x. Di sini t³ < 0, jadi d²y/dx² < 0: cekung ke bawah.", facts: s => [['t', f(s.concave)], ['d²y/dx²', s.concave < -1e-3 ? f(M.d2(s.concave), 3) : "(titik pada separuh yang lain)"]] },
  cTangent: { text: "Garis singgung berputar saat titik bergerak. d²y/dx² mengukur seberapa cepat kemiringannya berubah per satuan x: laju perubahan kemiringan terhadap t, dibagi dx/dt.", facts: s => [['t', f(s.concave)], ['dy/dx', Math.abs(s.concave) < 1e-6 ? 'undefined' : f(M.slope(s.concave))], ["d/dt (dy/dx)", f(1.5 + 1.5 / s.concave ** 2)], ['d²y/dx²', Math.abs(s.concave) < 1e-6 ? 'undefined' : f(M.d2(s.concave), 3)]] },
  // arc
  aLoop: { text: "Simpul dari t = −√3 sampai t = √3: dimulai dan berakhir di (3, 0) dan dilintasi tepat sekali di antaranya. Panjangnya adalah integral laju yang dihitung dengan kalkulator.", facts: () => [['length', f(M.LOOP_L, 4)], ['integrand', "√(4t² + (3t² − 3)²)"]] },
  aChords: { text: "Tali busur lurus di antara titik-titik yang berjarak sama dalam t. Panjang masing-masing √(Δx² + Δy²); garis lurus adalah jalur terpendek, jadi totalnya selalu sedikit di bawah panjang kurva, dan semakin mendekat saat tali busur makin pendek.", facts: s => [['chords', `${s.arc}`], ['total', f(M.chordLen(s.arc), 4)], ["kurang sebesar", f(M.LOOP_L - M.chordLen(s.arc), 4)]] },
  // vec
  vCurve: { text: "Partikel yang bergerak sepanjang r(t) = ⟨t², t³ − 3t⟩ untuk −2 ≤ t ≤ 2.", facts: s => [['t', f(s.vec)], ['r(t)', `⟨${f(M.X(s.vec))}, ${f(M.Y(s.vec))}⟩`]] },
  vPos: { text: "Vektor posisi, dari titik asal ke partikel. Komponennya adalah x(t) dan y(t).", facts: s => [['r', `⟨${f(M.X(s.vec))}, ${f(M.Y(s.vec))}⟩`], ["jarak dari titik asal", f(Math.hypot(M.X(s.vec), M.Y(s.vec)))]] },
  vVel: { text: "Kecepatan r′(t), digambar dari partikel. Selalu menyinggung lintasan; panjangnya adalah laju.", facts: s => [['v', `⟨${f(M.DX(s.vec))}, ${f(M.DY(s.vec))}⟩`], ["kelajuan |v|", f(M.speed(s.vec))], ["kemiringan v", Math.abs(M.DX(s.vec)) < 1e-6 ? 'vertical' : f(M.slope(s.vec))]] },
  vAcc: { text: "Percepatan v′(t). Menunjuk ke dalam tikungan lintasan. Jika memiliki bagian searah v (a · v > 0), partikel mempercepat; berlawanan dengan v, memperlambat.", facts: s => { const t = s.vec, dot = M.DX(t) * 2 + M.DY(t) * 6 * t; return [['a', `⟨2, ${f(M.D2Y(t))}⟩`], ["a · v", f(dot)], ["kelajuannya", dot > 1e-6 ? 'increasing' : dot < -1e-6 ? 'decreasing' : "sesaat tetap"]]; } },
  // integ
  iPath: { text: "Posisi eksak r(t) = ⟨t − sin t, 1 − cos t⟩ = r(0) + ∫₀ᵗ v dt, dengan r(0) = ⟨0, 0⟩.", facts: () => [['r(π)', "⟨π, 2⟩ = ⟨3.142, 2⟩"], ['r(2π)', "⟨2π, 0⟩ = ⟨6.283, 0⟩"]] },
  iSteps: { text: `Setiap panah adalah v(tₖ)·Δt: kecepatan di tengah suatu langkah waktu yang singkat dikali panjang langkahnya. Jika disambung ujung ke pangkal, panah-panah itu menjumlahkan perpindahan, yaitu jumlah Riemann untuk setiap komponen sekaligus.`, facts: s => { const k = Math.min(Math.floor(s.integ), M.STEPS), [x, y] = M.sumPath(k)[k]; return [["langkah yang disusun", `${k} of ${M.STEPS}`], ['sum', `⟨${f(x, 3)}, ${f(y, 3)}⟩`], ["r(t) eksak", `⟨${f(M.CX(k * M.CT1 / M.STEPS), 3)}, ${f(M.CY(k * M.CT1 / M.STEPS), 3)}⟩`]]; } },
  iEnds: { text: "Titik awal r(0) adalah syarat awal: integral v hanya memberikan perubahan posisi. Lingkaran kosong menandai r(π) = ⟨π, 2⟩ dan r(2π) = ⟨2π, 0⟩.", facts: () => [['r(0)', '⟨0, 0⟩'], ["∫₀^π v dt", "⟨π, 2⟩"], ["∫₀^2π v dt", "⟨2π, 0⟩"]] },
  // wheel
  wWheel: { text: "Sebuah roda berjari-jari 1 menggelinding tanpa selip: porosnya bergerak ke kanan dengan laju 1 satuan per detik sambil berputar 1 radian per detik. Porosnya berada di (t, 1).", facts: s => [['t', f(s.wheel)], ['hub', pt(s.wheel, 1)]] },
  wTrace: { text: "Sikloid yang sudah tergambar sejauh ini. Satu busur, 0 ≤ t ≤ 2π, panjangnya 8, sedangkan kedua ujungnya hanya terpisah 2π ≈ 6.283.", facts: s => [["jarak sejauh ini", f(M.cdist(s.wheel), 3)], ["perpindahan sejauh ini", f(Math.hypot(M.CX(s.wheel), M.CY(s.wheel)), 3)]] },
  wPoint: { text: "Titik pada tepi roda. Saat menyentuh tanah, kecepatannya nol: bagian bawah roda yang menggelinding sesaat diam.", facts: s => [['r(t)', `⟨${f(M.CX(s.wheel))}, ${f(M.CY(s.wheel))}⟩`], ['speed', f(M.cspeed(s.wheel))]] },
  wVel: { text: "Kecepatan ⟨1 − cos t, sin t⟩. Panjangnya, 2|sin(t/2)|, bernilai 0 di tanah dan 2 di puncak.", facts: s => [['v', `⟨${f(M.CVX(s.wheel))}, ${f(M.CVY(s.wheel))}⟩`], ['speed', f(M.cspeed(s.wheel))], ['moving', M.CVY(s.wheel) > 1e-3 ? "ke atas dan ke kanan" : M.CVY(s.wheel) < -1e-3 ? "ke bawah dan ke kanan" : M.cspeed(s.wheel) > 1e-3 ? "kanan, mendatar" : "diam"]] },
  wAcc: { text: "Percepatan ⟨sin t, cos t⟩: panjangnya selalu 1, selalu mengarah ke poros. Digambar dengan skala tiga perempat dari skala kecepatan.", facts: s => [['a', `⟨${f(M.CAX(s.wheel))}, ${f(M.CAY(s.wheel))}⟩`], ['|a|', '1.00']] },
  // polar
  pCurve: { text: "Kardioid r = 2 + 2 cos θ, sedang digambar saat θ bergerak dari 0 sampai 2π. Kurva ini menyentuh kutub satu kali, di θ = π, saat r = 0.", facts: s => [['θ', f(s.polar)], ['r', f(M.R(s.polar))]] },
  pRay: { text: "Sinar pada sudut θ dari sumbu x positif, dengan titik pada jarak r sepanjang sinar itu: x = r cos θ, y = r sin θ.", facts: s => [['θ', `${f(s.polar)} rad`], ['r', f(M.R(s.polar))], ["(x, y)", pt(M.PX(s.polar), M.PY(s.polar))]] },
  pGraph: { text: "Fungsi yang sama, r = 2 + 2 cos θ, pada sumbu biasa: θ mendatar, r tegak. Setiap tinggi adalah panjang sinar pada gambar polar.", facts: s => [['θ', f(s.polar)], ['r', f(M.R(s.polar))], ['dr/dθ', f(M.DR(s.polar))]] },
  // pslope
  qCurve: { text: "Kardioid dengan x = (2 + 2 cos θ) cos θ dan y = (2 + 2 cos θ) sin θ: kurva parametrik dalam θ.", facts: s => [['θ', f(s.pslope)], ["(x, y)", pt(M.PX(s.pslope), M.PY(s.pslope))]] },
  qTangent: { text: "Garis singgung di titik yang bergerak, dengan kemiringan (dy/dθ)/(dx/dθ). Di kutub (θ = π) keduanya bernilai 0: titik lancip itu tidak punya kemiringan garis singgung menurut rumus ini.", facts: s => [['dx/dθ', f(M.DXT(s.pslope))], ['dy/dθ', f(M.DYT(s.pslope))], ['dy/dx', Math.abs(M.DXT(s.pslope)) < 1e-6 ? 'undefined' : f(M.pslope(s.pslope))]] },
  qRay: { text: "Sinar menuju titik itu, dan dr/dθ sebagai panah di sepanjang sinar: ke luar saat r bertambah, ke dalam saat r berkurang. Panah ini tidak menunjukkan arah garis singgung.", facts: s => [['r', f(M.R(s.pslope))], ['dr/dθ', f(M.DR(s.pslope))], ["jadi titiknya", M.DR(s.pslope) > 1e-6 ? "bergerak menjauhi kutub" : M.DR(s.pslope) < -1e-6 ? "bergerak mendekati kutub" : "sesaat berada pada jarak tetap"]] },
  qSpecial: { text: "θ = π/3: r = 3, dy/dθ = 0, garis singgung mendatar di puncak. θ = π/2: r = 2, kemiringan (−2)/(−2) = 1.", facts: () => [["θ = π/3", `(${f(M.PX(M.THT), 1)}, ${f(M.PY(M.THT), 3)}), kemiringan 0`], ["θ = π/2", "(0, 2), kemiringan 1"]] },
  // parea
  rCurve: { text: "Seluruh kardioid: ½∫₀^2π (2 + 2 cos θ)² dθ = 6π.", facts: () => [['area', `6π ≈ ${f(M.AFULL, 3)}`]] },
  rRegion: { text: "Daerah yang disapu sinar dari θ = 0 sampai θ = π/2, hingga mencapai kardioid.", facts: () => [['area', `3π/2 + 4 ≈ ${f(M.AQ, 4)}`]] },
  rWedges: { text: "Setiap juring adalah sektor lingkaran dengan jari-jari r pada sudut tengah irisannya: luas ½r²Δθ. Jumlah juring-juring itu adalah jumlah Riemann untuk ½∫r² dθ.", facts: s => { const n = M.WEDGE_NS[s.parea]; return [['wedges', `${n}`], ["Δθ", f(Math.PI / 2 / n, 4)], ['sum', f(M.wedgeSum(n), 4)], ['exact', f(M.AQ, 4)]]; } },
  // between
  bOuter: { text: "Kardioid menjadi kurva terluar untuk −π/3 < θ < π/3, yaitu saat 2 + 2 cos θ > 3.", facts: s => [['θ', f(s.between)], ['R', f(M.R(s.between))]] },
  bInner: { text: "Lingkaran r = 3, batas dalam daerah itu.", facts: () => [['r', '3']] },
  bMeet: { text: "Samakan keduanya: 2 + 2 cos θ = 3, cos θ = ½, θ = ±π/3. Inilah batas-batas integralnya.", facts: () => [["θ = π/3", `(${f(M.PX(M.THT), 2)}, ${f(M.PY(M.THT), 3)})`], ["θ = −π/3", `(${f(M.PX(-M.THT), 2)}, ${f(M.PY(-M.THT), 3)})`]] },
  bRegion: { text: "Disapu oleh sinar dari θ = −π/3: setiap juring tipis bernilai ½(R² − r²)Δθ, yaitu sektor luar dikurangi sektor dalam.", facts: s => [['θ', f(s.between)], ["R² − r²", f(M.R(s.between) ** 2 - 9)], ["luas sejauh ini", f(M.abSoFar(s.between), 3)], ['total', `(9√3 − 2π)/2 ≈ ${f(M.AB, 3)}`]] },
};

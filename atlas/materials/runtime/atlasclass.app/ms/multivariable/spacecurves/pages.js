// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const v3 = (a, n = 2) => `⟨${a.map(x => f(x, n)).join(', ')}⟩`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 20, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Bab 2", title: "Lengkung dalam ruang", sub: "satu titik yang bergerak dalam tiga dimensi",
    body: `
      <p class="lede">Lengkung pada satah memerlukan dua fungsi <i>t</i>. Lengkung dalam ruang memerlukan tiga, satu bagi setiap koordinat, dan kalkulus bekerja pada setiap satu secara berasingan.</p>
      <p>Rajah ini melakar sebuah <b>heliks</b>, bentuk sebuah spring atau tangga lingkar. Ia mengelilingi satu bulatan sambil mendaki pada kadar yang tetap, jadi bayangnya di lantai ialah bulatan dan ketinggiannya ialah jam.</p>
      <p>Bab ini mengemukakan soalan yang penting bagi gerakan tentang lengkung ruang. Ke arah mana ia menuju? Berapa panjangnya? Sejauh mana ia membengkok dengan tajam? Dan bagi objek yang bergerak: apakah halaju dan pecutannya?</p>`,
    cam: cam('helix', [0, 0, 1.6], 135, 22, 19), lit: 'hCurve', look: {}, scene: 'helix',
    fig: "Heliks dan bayangnya",
  },
  {
    kicker: '2.1', title: "Fungsi bernilai vektor", sub: "tiga koordinat, satu parameter",
    body: `
      <p class="lede"><b>Fungsi bernilai vektor</b> memberikan satu vektor bagi setiap nilai <i>t</i>. Dilukis dari asalan, hujung vektor-vektor itu melakar <b>lengkung ruang</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf r(t) = \langle 2\cos t,\ 2\sin t,\ t/4\rangle`)}</div>
      <p>Dua komponen pertama sahaja memenuhi <i>x</i>² + <i>y</i>² = 4. Setiap titik oleh itu terletak pada silinder berjejari 2 mengelilingi paksi-<i>z</i>, dan bayang di lantai ialah bulatan itu. Komponen ketiga mendaki dengan tetap, naik π/2 ≈ ${f(M.PITCH, 3)} setiap pusingan.</p>
      <p>Had, kesinambungan, terbitan dan kamiran bagi <b>r</b>(<i>t</i>) kesemuanya diambil <b>komponen demi komponen</b>:</p>
      <div class="eq">${tex(String.raw`\lim_{t\to a}\mathbf r(t) = \left\langle \lim_{t\to a} x(t),\ \lim_{t\to a} y(t),\ \lim_{t\to a} z(t)\right\rangle`)}</div>
      <p>Jadi <b>r</b> selanjar di mana-mana ketiga-tiga komponen itu selanjar. Heliks itu selanjar bagi setiap <i>t</i>.</p>`,
    cam: cam('helix', [0, 0, 1.6], 145, 18, 18), lit: 'hShadow', look: {}, scene: 'helix',
    fig: "r(t) = ⟨2 cos t, 2 sin t, t/4⟩",
  },
  {
    kicker: '2.2', title: "Terbitan dan garis tangen", sub: "had bagi vektor sekan",
    body: `
      <p class="lede">Terbitan ialah had bagi vektor sekan, iaitu perentas dari <b>r</b>(<i>t</i>) ke <b>r</b>(<i>t</i> + <i>h</i>) dibahagi dengan <i>h</i>:</p>
      <div class="eq">${tex(String.raw`\mathbf r'(t) = \lim_{h\to0}\frac{\mathbf r(t+h) - \mathbf r(t)}{h} = \langle x'(t),\ y'(t),\ z'(t)\rangle`)}</div>
      <p>Bagi heliks, <b>r</b>′(<i>t</i>) = ⟨−2 sin <i>t</i>, 2 cos <i>t</i>, 1/4⟩. Pada <i>t</i> = π/3 titiknya ialah (1, √3, π/12) dan <b>r</b>′ = ⟨−√3, 1, 1/4⟩. Sekan biru, yang dilukis apabila <i>h</i> mengecil, berayun ke atas vektor tangen merah:</p>
      ${rows(["<i>h</i>", ...M.HS.map(String)], [["bahagian-<i>x</i>", ...M.HS.map(h => f(M.secant(M.TS, h)[0], 3))]])}
      <p>Hadnya ialah −√3 ≈ −1.732. <b>Garis tangen</b> pada titik itu berjalan di sepanjang <b>r</b>′: (1, √3, π/12) + <i>s</i>⟨−√3, 1, 1/4⟩. Bahagikan dengan panjang untuk mendapatkan <b>tangen unit</b>, <b>T</b> = <b>r</b>′/|<b>r</b>′|.</p>
      <p>Petua biasa masih berlaku, dengan dua hasil darab yang perlu diperhatikan: (<b>u</b> · <b>v</b>)′ = <b>u</b>′ · <b>v</b> + <b>u</b> · <b>v</b>′, dan corak yang sama bagi ×, dengan mengekalkan tertib.</p>`,
    cam: cam('tangent', [0.5, 1, 1], 120, 22, 16), lit: 'tSecant', look: {}, scene: 'tangent',
    fig: "Sekan menghampiri r′",
  },
  {
    kicker: '2.3', title: "Panjang lengkok", sub: "menjumlahkan laju",
    body: `
      <p class="lede">Dalam masa singkat <i>dt</i> titik itu bergerak sejauh |<b>r</b>′(<i>t</i>)| <i>dt</i>. Menjumlahkannya memberikan <b>panjang</b> lengkung:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b |\mathbf r'(t)|\,dt = \int_a^b \sqrt{x'^2 + y'^2 + z'^2}\,dt`)}</div>
      <p>Bagi heliks, lajunya tidak pernah berubah: |<b>r</b>′| = √(4 sin² <i>t</i> + 4 cos² <i>t</i> + 1/16) = √65/4 ≈ ${f(M.SPEED, 4)}. Satu pusingan oleh itu ialah</p>
      <div class="eq">${tex(String.raw`L = \int_0^{2\pi} \frac{\sqrt{65}}{4}\,dt = \frac{\pi\sqrt{65}}{2} \approx ${f(M.TURN, 3)}`)}</div>
      <p>Itu sedikit lebih daripada lilitan bulatan bayang, 4π ≈ ${f(4 * Math.PI, 3)}, kerana lengkung itu juga mendaki. Perentas merah menghampiri panjang itu dari bawah:</p>
      ${rows(['chords', ...[3, 6, 12, 24].map(String)], [['total', ...[3, 6, 12, 24].map(n => f(M.chordLen(n), 3))]])}
      <p>Mengukur di sepanjang lengkung memberikan <b>parameter panjang lengkok</b> <i>s</i> = (√65/4)<i>t</i>. Lengkung yang ditulis dalam sebutan <i>s</i> bergerak pada laju 1.</p>`,
    cam: cam('arc', [0, 0, 0.8], 140, 26, 16), lit: 'aChords', look: {}, scene: 'arc',
    fig: "Perentas, menghampiri satu pusingan",
  },
  {
    kicker: '2.4', title: "Kelengkungan", sub: "betapa tajam sesuatu lengkung membengkok",
    body: `
      <p class="lede"><b>Kelengkungan</b> κ ialah seberapa laju tangen unit berputar bagi setiap unit jarak di sepanjang lengkung. Garis lurus mempunyai κ = 0, dan bulatan berjejari <i>ρ</i> mempunyai κ = 1/<i>ρ</i>:</p>
      <div class="eq">${tex(String.raw`\kappa = \left|\frac{d\mathbf T}{ds}\right| = \frac{|\mathbf r'(t) \times \mathbf r''(t)|}{|\mathbf r'(t)|^3}`)}</div>
      <p>Bagi heliks, <b>r</b>″ = ⟨−2 cos <i>t</i>, −2 sin <i>t</i>, 0⟩, dan rumus itu memberikan pemalar:</p>
      <div class="eq">${tex(String.raw`\kappa = \frac{a}{a^2 + b^2} = \frac{2}{4 + \frac1{16}} = \frac{32}{65} \approx ${f(M.KAPPA, 4)}`)}</div>
      <p>Itu sedikit kurang daripada 1/2 bagi bayangnya yang berjejari 2. Pendakian meluruskan lengkung itu.</p>
      <p><b>Bulatan oskulasi</b> biru (bulatan “mencium”) mempunyai jejari 1/κ = 65/32 ≈ ${f(M.RHO, 3)} dan ialah bulatan yang paling sesuai dengan lengkung pada titik itu. Bagi graf <i>y</i> = <i>f</i>(<i>x</i>), κ = |<i>f</i>″|/(1 + <i>f</i>′²)<sup>3/2</sup>. Parabola <i>y</i> = <i>x</i>² mempunyai κ = 2 pada bucunya, dan kelengkungan berkurang ke arah 0 apabila parabola itu menjadi lurus.</p>`,
    cam: cam('curv', [0, 0, 1.6], 135, 18, 19), lit: 'kCircle', look: {}, scene: 'curv',
    fig: "Bulatan yang paling sesuai",
  },
  {
    kicker: '2.5', title: "Kerangka bergerak", sub: "T, N dan B",
    body: `
      <p class="lede">Pada setiap titik, tiga vektor unit yang berserenjang bergerak bersama lengkung:</p>
      <div class="eq">${tex(String.raw`\mathbf T = \frac{\mathbf r'}{|\mathbf r'|},\qquad \mathbf N = \frac{\mathbf T'}{|\mathbf T'|},\qquad \mathbf B = \mathbf T \times \mathbf N`)}</div>
      <p><b>T</b> menghala ke mana lengkung itu pergi. <b>N</b> menghala ke arah ia berpusing, ke pusat bulatan oskulasi. <b>B</b>, iaitu <b>binormal</b>, berserenjang dengan satah tempat lengkung itu membengkok.</p>
      <p>Bagi heliks, <b>N</b> = ⟨−cos <i>t</i>, −sin <i>t</i>, 0⟩ sentiasa menghala lurus ke dalam pada paksi, setara dengan lantai. Binormalnya ialah ⟨sin <i>t</i>, −cos <i>t</i>, 8⟩/√65, yang kekal condong ${f(Math.acos(8 / Math.sqrt(65)) * 180 / Math.PI, 1)}° daripada garis tegak dan berputar bersama heliks.</p>
      <p>Seberapa laju <b>B</b> berputar mengukur <b>kilasan</b>, iaitu puntiran keluar daripada satah. Lengkung rata mempunyai kilasan sifar. Heliks mempunyai kilasan malar 4/65.</p>`,
    cam: cam('frame', [0, 0, 1.6], 150, 20, 17), lit: 'fN', look: {}, scene: 'frame',
    fig: "T, N dan B menunggang heliks",
  },
  {
    kicker: '2.6', title: "Gerakan dalam ruang", sub: "halaju dan pecutan",
    body: `
      <p class="lede">Bagi objek yang bergerak, <b>r</b>′ ialah <b>halaju</b> <b>v</b>, |<b>v</b>| ialah <b>laju</b>, dan <b>v</b>′ ialah <b>pecutan</b> <b>a</b>. Pergi ke arah sebaliknya, kamirkan pecutan dan gunakan nilai permulaan.</p>
      <p>Sebiji bola meninggalkan tanah pada <b>v</b>(0) = ⟨3, 2, 8⟩ m/s, dan graviti memberikan <b>a</b> = ⟨0, 0, −9.8⟩ m/s². Mengamir dua kali dari <b>r</b>(0) = <b>0</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf v(t) &= \langle 3,\ 2,\ 8 - 9.8t\rangle \\ \mathbf r(t) &= \langle 3t,\ 2t,\ 8t - 4.9t^2\rangle \end{aligned}`)}</div>
      <p>Ia memuncak apabila <i>z</i>′ = 0, pada <i>t</i> = 8/9.8 ≈ ${f(M.TTOP, 3)} s dan ketinggian ${f(M.ZTOP, 3)} m. Ia mendarat pada <i>t</i> = 16/9.8 ≈ ${f(M.TLAND, 3)} s, ${f(M.RANGE, 2)} m daripada titik pelancaran di sepanjang tanah.</p>
      <p>Pecutan terbahagi kepada bahagian di sepanjang lintasan dan bahagian menyilang lintasan, <b>a</b> = <i>a</i><sub>T</sub><b>T</b> + <i>a</i><sub>N</sub><b>N</b>:</p>
      <div class="eq">${tex(String.raw`a_T = \frac{\mathbf v \cdot \mathbf a}{|\mathbf v|}, \qquad a_N = \frac{|\mathbf v \times \mathbf a|}{|\mathbf v|} = \kappa|\mathbf v|^2`)}</div>
      <p>Pada pelancaran <i>a</i><sub>T</sub> ≈ ${f(M.aT(0), 2)} m/s², jadi bola itu sedang perlahan. Di puncak <i>a</i><sub>T</sub> = 0 dan keseluruhan 9.8 m/s² membelokkan lintasan.</p>`,
    cam: cam('motion', [2.4, 1.6, 1.5], 38, 14, 18), lit: 'mAcc', look: {}, scene: 'motion',
    fig: "Sebuah projektil dalam ruang",
  },
];

export const PLATES = {
  hCurve: { text: "Heliks r(t) = ⟨2 cos t, 2 sin t, t/4⟩ bagi 0 ≤ t ≤ 4π: dua pusingan mengelilingi paksi-z, mendaki π/2 setiap pusingan.", facts: s => [['t', f(s.helix)], ['r(t)', v3(M.R(s.helix))]] },
  hShadow: { text: "Jatuhkan setiap titik ke lantai dan heliks menjadi bulatan x² + y² = 4. Ketinggian yang dilupakannya ialah t/4.", facts: s => [['shadow', `(${f(M.R(s.helix)[0])}, ${f(M.R(s.helix)[1])}, 0)`], ["ketinggian hilang", f(M.R(s.helix)[2])]] },
  hPoint: { text: "Titik pada hujung vektor kedudukan r(t), dilukis dari asalan.", facts: s => [['|r(t)|', f(M.len(M.R(s.helix)), 3)], ['speed', `√65/4 ≈ ${f(M.SPEED, 3)}`]] },
  tCurve: { text: "Heliks, dan titik tempat t = π/3: (2 cos π/3, 2 sin π/3, π/12) = (1, √3, π/12).", facts: () => [['r(π/3)', v3(M.R(M.TS), 3)]] },
  tSecant: { text: "Perentas ke r(t + h), dibahagi dengan h. Apabila h mengecil, ia berayun ke atas tangen dan panjangnya menghampiri laju.", facts: s => [['h', `${s.tangent}`], ['secant', v3(M.secant(M.TS, s.tangent), 3)], ['length', f(M.len(M.secant(M.TS, s.tangent)), 3)]] },
  tDeriv: { text: "Terbitan r′(π/3) = ⟨−√3, 1, 1/4⟩, dilukis dari titik itu, dan garis tangen melaluinya.", facts: () => [['r′(π/3)', v3(M.R1(M.TS), 3)], ['|r′|', f(M.SPEED, 4)], ['T', v3(M.Tv(M.TS), 3)]] },
  aCurve: { text: "Satu pusingan heliks, 0 ≤ t ≤ 2π. Lajunya malar, jadi panjangnya ialah laju × masa.", facts: () => [['length', `π√65/2 ≈ ${f(M.TURN, 4)}`], ["bulatan bayang", `4π ≈ ${f(4 * Math.PI, 4)}`]] },
  aChords: { text: "Perentas lurus antara titik yang berjarak sama dalam t. Setiap satu lebih pendek daripada lengkok yang dipotongnya, jadi jumlahnya naik menghampiri panjang dari bawah.", facts: s => [['chords', `${s.arc}`], ['total', f(M.chordLen(s.arc), 4)], ["kurang sebanyak", f(M.TURN - M.chordLen(s.arc), 4)]] },
  kCurve: { text: "Setiap titik pada heliks serupa dengan setiap titik yang lain, jadi kelengkungannya sama di mana-mana.", facts: () => [['κ', `32/65 ≈ ${f(M.KAPPA, 4)}`], ["κ bulatan bayang", '1/2']] },
  kCircle: { text: "Bulatan oskulasi terletak pada satah T dan N, berjejari 1/κ, dan berpusat pada jarak 1/κ di sepanjang N. Ia sepadan dengan kedudukan, arah dan lenturan lengkung pada titik itu.", facts: s => [['radius', f(M.RHO, 4)], ['center', v3(M.add(M.R(s.curv), M.mul(M.RHO, M.Nv(s.curv))))]] },
  kPoint: { text: "Titik tempat bulatan itu menyentuh. Pusatnya terletak sedikit melepasi paksi-z, 65/32 − 2 = 1/32 di sebalik paksi itu.", facts: s => [['r(t)', v3(M.R(s.curv))]] },
  fCurve: { text: "Heliks, dengan kerangka dilukis di tempat titik itu berada sekarang.", facts: s => [['t', f(s.frame)]] },
  fT: { text: "Tangen unit T = r′/|r′|. Ia mendaki pada sudut yang sama di mana-mana: bahagian z-nya sentiasa 1/√65 ≈ 0.124.", facts: s => [['T', v3(M.Tv(s.frame), 3)]] },
  fN: { text: "Normal utama N = T′/|T′|, menghala ke pusat kelengkungan. Bagi heliks, ia menghala mengufuk dan lurus ke dalam pada paksi.", facts: s => [['N', v3(M.Nv(s.frame), 3)], ["T · N", '0']] },
  fB: { text: "Binormal B = T × N, berserenjang dengan satah lenturan. Bagi heliks, ia condong sama banyak pada setiap titik dan berputar bersamanya.", facts: s => [['B', v3(M.Bv(s.frame), 3)], ["sudut daripada garis tegak", `${f(Math.acos(8 / Math.sqrt(65)) * 180 / Math.PI, 1)}°`]] },
  mPath: { text: "Lintasan bola, parabola dalam satah menegak melalui titik pelancaran di sepanjang ⟨3, 2⟩. Garis samar di bawahnya ialah bayangnya.", facts: () => [['top', `${f(M.ZTOP, 3)} m pada ${f(M.TTOP, 3)} s`], ['range', `${f(M.RANGE, 3)} m`]] },
  mBall: { text: "Bola pada masa t, dan bayangnya di tanah bergerak pada √13 ≈ 3.606 m/s yang tetap.", facts: s => [['t', `${f(s.motion)} s`], ['r', `${v3(M.P(s.motion))} m`]] },
  mVel: { text: "Halaju, tangen kepada lintasan, dilukis pada 0.25 m per m/s. Hanya bahagian z-nya berubah.", facts: s => [['v', `${v3(M.PV(s.motion))} m/s`], ['speed', `${f(M.len(M.PV(s.motion)))} m/s`]] },
  mAcc: { text: "Pecutan graviti, 9.8 m/s² lurus ke bawah pada setiap saat, dilukis pada 0.1 m per m/s². Bahagiannya di sepanjang v memperlahankan bola ketika naik dan melajukannya ketika turun.", facts: s => [['a_T', `${f(M.aT(s.motion))} m/s²`], ['a_N', `${f(M.aN(s.motion))} m/s²`]] },
};

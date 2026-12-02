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
    kicker: "Bab 2", title: "Kurva di ruang", sub: "sebuah titik yang bergerak dalam tiga dimensi",
    body: `
      <p class="lede">Kurva pada bidang memerlukan dua fungsi dari <i>t</i>. Kurva di ruang memerlukan tiga, satu untuk setiap koordinat, dan kalkulus bekerja pada masing-masing secara terpisah.</p>
      <p>Gambar menelusuri sebuah <b>heliks</b>, bentuk pegas atau tangga spiral. Heliks mengelilingi lingkaran sambil naik dengan laju tetap, sehingga bayangannya di lantai adalah lingkaran dan tingginya adalah sebuah jam.</p>
      <p>Bab ini mengajukan kepada kurva ruang pertanyaan-pertanyaan yang penting untuk gerak. Ke mana arahnya? Berapa panjangnya? Seberapa tajam ia menekuk? Dan untuk benda yang bergerak: berapa kecepatan dan percepatannya?</p>`,
    cam: cam('helix', [0, 0, 1.6], 135, 22, 19), lit: 'hCurve', look: {}, scene: 'helix',
    fig: "Heliks dan bayangannya",
  },
  {
    kicker: '2.1', title: "Fungsi bernilai vektor", sub: "tiga koordinat, satu parameter",
    body: `
      <p class="lede"><b>Fungsi bernilai vektor</b> memberikan sebuah vektor untuk setiap nilai <i>t</i>. Digambar dari titik asal, ujung-ujung vektor menelusuri <b>kurva ruang</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf r(t) = \langle 2\cos t,\ 2\sin t,\ t/4\rangle`)}</div>
      <p>Dua komponen pertama saja memenuhi <i>x</i>² + <i>y</i>² = 4. Maka setiap titik terletak pada tabung berjari-jari 2 mengelilingi sumbu-<i>z</i>, dan bayangan di lantai adalah lingkaran itu. Komponen ketiga naik dengan stabil, naik π/2 ≈ ${f(M.PITCH, 3)} per putaran.</p>
      <p>Limit, kekontinuan, turunan, dan integral <b>r</b>(<i>t</i>) semuanya diambil <b>komponen demi komponen</b>:</p>
      <div class="eq">${tex(String.raw`\lim_{t\to a}\mathbf r(t) = \left\langle \lim_{t\to a} x(t),\ \lim_{t\to a} y(t),\ \lim_{t\to a} z(t)\right\rangle`)}</div>
      <p>Jadi <b>r</b> kontinu di mana pun ketiga komponennya kontinu. Heliks kontinu untuk setiap <i>t</i>.</p>`,
    cam: cam('helix', [0, 0, 1.6], 145, 18, 18), lit: 'hShadow', look: {}, scene: 'helix',
    fig: "r(t) = ⟨2 cos t, 2 sin t, t/4⟩",
  },
  {
    kicker: '2.2', title: "Turunan dan garis singgung", sub: "limit vektor sekan",
    body: `
      <p class="lede">Turunan adalah limit vektor sekan, tali busur dari <b>r</b>(<i>t</i>) ke <b>r</b>(<i>t</i> + <i>h</i>) dibagi <i>h</i>:</p>
      <div class="eq">${tex(String.raw`\mathbf r'(t) = \lim_{h\to0}\frac{\mathbf r(t+h) - \mathbf r(t)}{h} = \langle x'(t),\ y'(t),\ z'(t)\rangle`)}</div>
      <p>Untuk heliks, <b>r</b>′(<i>t</i>) = ⟨−2 sin <i>t</i>, 2 cos <i>t</i>, 1/4⟩. Pada <i>t</i> = π/3 titiknya (1, √3, π/12) dan <b>r</b>′ = ⟨−√3, 1, 1/4⟩. Sekan biru, yang digambar saat <i>h</i> mengecil, berayun ke vektor singgung merah:</p>
      ${rows(["<i>h</i>", ...M.HS.map(String)], [["bagian <i>x</i>", ...M.HS.map(h => f(M.secant(M.TS, h)[0], 3))]])}
      <p>Limitnya −√3 ≈ −1.732. <b>Garis singgung</b> di titik itu berjalan sepanjang <b>r</b>′: (1, √3, π/12) + <i>s</i>⟨−√3, 1, 1/4⟩. Bagi dengan panjangnya untuk mendapatkan <b>vektor singgung satuan</b>, <b>T</b> = <b>r</b>′/|<b>r</b>′|.</p>
      <p>Aturan yang biasa tetap berlaku, dengan dua hasil kali yang perlu diperhatikan: (<b>u</b> · <b>v</b>)′ = <b>u</b>′ · <b>v</b> + <b>u</b> · <b>v</b>′, dan pola yang sama untuk ×, dengan urutan dipertahankan.</p>`,
    cam: cam('tangent', [0.5, 1, 1], 120, 22, 16), lit: 'tSecant', look: {}, scene: 'tangent',
    fig: "Sekan yang mendekati r′",
  },
  {
    kicker: '2.3', title: "Panjang busur", sub: "menjumlahkan kelajuan",
    body: `
      <p class="lede">Dalam waktu singkat <i>dt</i> titik bergerak sejauh |<b>r</b>′(<i>t</i>)| <i>dt</i>. Menjumlahkan semuanya memberikan <b>panjang</b> kurva:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b |\mathbf r'(t)|\,dt = \int_a^b \sqrt{x'^2 + y'^2 + z'^2}\,dt`)}</div>
      <p>Untuk heliks, lajunya tidak pernah berubah: |<b>r</b>′| = √(4 sin² <i>t</i> + 4 cos² <i>t</i> + 1/16) = √65/4 ≈ ${f(M.SPEED, 4)}. Satu putaran karenanya</p>
      <div class="eq">${tex(String.raw`L = \int_0^{2\pi} \frac{\sqrt{65}}{4}\,dt = \frac{\pi\sqrt{65}}{2} \approx ${f(M.TURN, 3)}`)}</div>
      <p>Itu sedikit lebih panjang daripada keliling bayangannya, 4π ≈ ${f(4 * Math.PI, 3)}, karena kurva juga naik. Tali busur merah mendekati panjang itu dari bawah:</p>
      ${rows(['chords', ...[3, 6, 12, 24].map(String)], [['total', ...[3, 6, 12, 24].map(n => f(M.chordLen(n), 3))]])}
      <p>Mengukur sepanjang kurva memberikan <b>parameter panjang busur</b> <i>s</i> = (√65/4)<i>t</i>. Kurva yang ditulis dalam <i>s</i> bergerak dengan laju 1.</p>`,
    cam: cam('arc', [0, 0, 0.8], 140, 26, 16), lit: 'aChords', look: {}, scene: 'arc',
    fig: "Tali busur, mendekati satu putaran",
  },
  {
    kicker: '2.4', title: "Kelengkungan", sub: "seberapa tajam kurva menekuk",
    body: `
      <p class="lede"><b>Kelengkungan</b> κ adalah seberapa cepat vektor singgung satuan berputar per satuan jarak sepanjang kurva. Garis lurus memiliki κ = 0, dan lingkaran berjari-jari <i>ρ</i> memiliki κ = 1/<i>ρ</i>:</p>
      <div class="eq">${tex(String.raw`\kappa = \left|\frac{d\mathbf T}{ds}\right| = \frac{|\mathbf r'(t) \times \mathbf r''(t)|}{|\mathbf r'(t)|^3}`)}</div>
      <p>Untuk heliks, <b>r</b>″ = ⟨−2 cos <i>t</i>, −2 sin <i>t</i>, 0⟩, dan rumusnya memberikan konstanta:</p>
      <div class="eq">${tex(String.raw`\kappa = \frac{a}{a^2 + b^2} = \frac{2}{4 + \frac1{16}} = \frac{32}{65} \approx ${f(M.KAPPA, 4)}`)}</div>
      <p>Itu sedikit kurang dari 1/2 milik bayangannya yang berjari-jari 2. Pendakian meluruskan kurva.</p>
      <p><b>Lingkaran oskulasi</b> biru (lingkaran “pencium”) berjari-jari 1/κ = 65/32 ≈ ${f(M.RHO, 3)} dan merupakan lingkaran yang paling pas dengan kurva di titik itu. Untuk grafik <i>y</i> = <i>f</i>(<i>x</i>), κ = |<i>f</i>″|/(1 + <i>f</i>′²)<sup>3/2</sup>. Parabola <i>y</i> = <i>x</i>² memiliki κ = 2 di puncaknya, dan kelengkungannya menurun menuju 0 saat parabola makin lurus.</p>`,
    cam: cam('curv', [0, 0, 1.6], 135, 18, 19), lit: 'kCircle', look: {}, scene: 'curv',
    fig: "Lingkaran yang paling pas",
  },
  {
    kicker: '2.5', title: "Kerangka yang bergerak", sub: "T, N, dan B",
    body: `
      <p class="lede">Di setiap titik, tiga vektor satuan yang saling tegak lurus bergerak bersama kurva:</p>
      <div class="eq">${tex(String.raw`\mathbf T = \frac{\mathbf r'}{|\mathbf r'|},\qquad \mathbf N = \frac{\mathbf T'}{|\mathbf T'|},\qquad \mathbf B = \mathbf T \times \mathbf N`)}</div>
      <p><b>T</b> menunjuk ke arah kurva berjalan. <b>N</b> menunjuk ke arah kurva berbelok, menuju pusat lingkaran oskulasi. <b>B</b>, <b>binormal</b>, tegak lurus terhadap bidang tempat kurva menekuk.</p>
      <p>Untuk heliks, <b>N</b> = ⟨−cos <i>t</i>, −sin <i>t</i>, 0⟩ selalu menunjuk lurus ke sumbu, sejajar lantai. Binormalnya ⟨sin <i>t</i>, −cos <i>t</i>, 8⟩/√65, yang tetap miring ${f(Math.acos(8 / Math.sqrt(65)) * 180 / Math.PI, 1)}° dari vertikal dan berputar bersama heliks.</p>
      <p>Seberapa cepat <b>B</b> berputar mengukur <b>torsi</b>, yaitu puntiran keluar dari bidang. Kurva datar memiliki torsi nol. Heliks memiliki torsi konstan 4/65.</p>`,
    cam: cam('frame', [0, 0, 1.6], 150, 20, 17), lit: 'fN', look: {}, scene: 'frame',
    fig: "T, N, dan B menunggangi heliks",
  },
  {
    kicker: '2.6', title: "Gerak di ruang", sub: "kecepatan dan percepatan",
    body: `
      <p class="lede">Untuk benda yang bergerak, <b>r</b>′ adalah <b>kecepatan</b> <b>v</b>, |<b>v</b>| adalah <b>laju</b>, dan <b>v</b>′ adalah <b>percepatan</b> <b>a</b>. Untuk arah sebaliknya, integralkan percepatan dan pakai nilai awal.</p>
      <p>Sebuah bola meninggalkan tanah dengan <b>v</b>(0) = ⟨3, 2, 8⟩ m/s, dan gravitasi memberikan <b>a</b> = ⟨0, 0, −9.8⟩ m/s². Mengintegralkan dua kali dari <b>r</b>(0) = <b>0</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf v(t) &= \langle 3,\ 2,\ 8 - 9.8t\rangle \\ \mathbf r(t) &= \langle 3t,\ 2t,\ 8t - 4.9t^2\rangle \end{aligned}`)}</div>
      <p>Bola mencapai puncak ketika <i>z</i>′ = 0, pada <i>t</i> = 8/9.8 ≈ ${f(M.TTOP, 3)} s dan ketinggian ${f(M.ZTOP, 3)} m. Bola mendarat pada <i>t</i> = 16/9.8 ≈ ${f(M.TLAND, 3)} s, sejauh ${f(M.RANGE, 2)} m dari titik peluncuran sepanjang tanah.</p>
      <p>Percepatan terurai menjadi bagian sepanjang lintasan dan bagian yang memotongnya, <b>a</b> = <i>a</i><sub>T</sub><b>T</b> + <i>a</i><sub>N</sub><b>N</b>:</p>
      <div class="eq">${tex(String.raw`a_T = \frac{\mathbf v \cdot \mathbf a}{|\mathbf v|}, \qquad a_N = \frac{|\mathbf v \times \mathbf a|}{|\mathbf v|} = \kappa|\mathbf v|^2`)}</div>
      <p>Saat peluncuran <i>a</i><sub>T</sub> ≈ ${f(M.aT(0), 2)} m/s², sehingga bola melambat. Di puncak <i>a</i><sub>T</sub> = 0 dan seluruh 9.8 m/s² membelokkan lintasan.</p>`,
    cam: cam('motion', [2.4, 1.6, 1.5], 38, 14, 18), lit: 'mAcc', look: {}, scene: 'motion',
    fig: "Proyektil di ruang",
  },
];

export const PLATES = {
  hCurve: { text: "Heliks r(t) = ⟨2 cos t, 2 sin t, t/4⟩ untuk 0 ≤ t ≤ 4π: dua putaran mengelilingi sumbu-z, naik π/2 per putaran.", facts: s => [['t', f(s.helix)], ['r(t)', v3(M.R(s.helix))]] },
  hShadow: { text: "Jatuhkan setiap titik ke lantai dan heliks menjadi lingkaran x² + y² = 4. Tinggi yang dilupakannya adalah t/4.", facts: s => [['shadow', `(${f(M.R(s.helix)[0])}, ${f(M.R(s.helix)[1])}, 0)`], ["tinggi yang hilang", f(M.R(s.helix)[2])]] },
  hPoint: { text: "Titik di ujung vektor posisi r(t), digambar dari titik asal.", facts: s => [['|r(t)|', f(M.len(M.R(s.helix)), 3)], ['speed', `√65/4 ≈ ${f(M.SPEED, 3)}`]] },
  tCurve: { text: "Heliks, dan titik tempat t = π/3: (2 cos π/3, 2 sin π/3, π/12) = (1, √3, π/12).", facts: () => [['r(π/3)', v3(M.R(M.TS), 3)]] },
  tSecant: { text: "Tali busur ke r(t + h), dibagi h. Saat h mengecil, ia berayun ke garis singgung dan panjangnya mendekati laju.", facts: s => [['h', `${s.tangent}`], ['secant', v3(M.secant(M.TS, s.tangent), 3)], ['length', f(M.len(M.secant(M.TS, s.tangent)), 3)]] },
  tDeriv: { text: "Turunan r′(π/3) = ⟨−√3, 1, 1/4⟩, digambar dari titik itu, dan garis singgung yang melaluinya.", facts: () => [['r′(π/3)', v3(M.R1(M.TS), 3)], ['|r′|', f(M.SPEED, 4)], ['T', v3(M.Tv(M.TS), 3)]] },
  aCurve: { text: "Satu putaran heliks, 0 ≤ t ≤ 2π. Lajunya konstan, sehingga panjangnya adalah laju × waktu.", facts: () => [['length', `π√65/2 ≈ ${f(M.TURN, 4)}`], ["lingkaran bayangan", `4π ≈ ${f(4 * Math.PI, 4)}`]] },
  aChords: { text: "Tali busur lurus di antara titik-titik yang berjarak sama dalam t. Masing-masing lebih pendek daripada busur yang dipotongnya, sehingga totalnya naik menuju panjang itu dari bawah.", facts: s => [['chords', `${s.arc}`], ['total', f(M.chordLen(s.arc), 4)], ["kurang sebesar", f(M.TURN - M.chordLen(s.arc), 4)]] },
  kCurve: { text: "Setiap titik pada heliks sama dengan titik lainnya, sehingga kelengkungannya sama di mana-mana.", facts: () => [['κ', `32/65 ≈ ${f(M.KAPPA, 4)}`], ["κ lingkaran bayangan", '1/2']] },
  kCircle: { text: "Lingkaran oskulasi terletak pada bidang T dan N, berjari-jari 1/κ, dan berpusat pada jarak 1/κ sepanjang N. Ia cocok dengan posisi, arah, dan tekukan kurva di titik itu.", facts: s => [['radius', f(M.RHO, 4)], ['center', v3(M.add(M.R(s.curv), M.mul(M.RHO, M.Nv(s.curv))))]] },
  kPoint: { text: "Titik tempat lingkaran menyentuh. Pusatnya berada tepat melewati sumbu-z, 65/32 − 2 = 1/32 di luarnya.", facts: s => [['r(t)', v3(M.R(s.curv))]] },
  fCurve: { text: "Heliks, dengan kerangka digambar di tempat titik berada sekarang.", facts: s => [['t', f(s.frame)]] },
  fT: { text: "Vektor singgung satuan T = r′/|r′|. Ia mendaki dengan sudut yang sama di mana-mana: bagian z-nya selalu 1/√65 ≈ 0.124.", facts: s => [['T', v3(M.Tv(s.frame), 3)]] },
  fN: { text: "Normal utama N = T′/|T′|, menuju pusat kelengkungan. Pada heliks ia menunjuk mendatar dan lurus ke sumbu.", facts: s => [['N', v3(M.Nv(s.frame), 3)], ["T · N", '0']] },
  fB: { text: "Binormal B = T × N, tegak lurus terhadap bidang tekukan. Pada heliks ia miring dengan besar yang sama di setiap titik dan berputar bersamanya.", facts: s => [['B', v3(M.Bv(s.frame), 3)], ["sudut dari vertikal", `${f(Math.acos(8 / Math.sqrt(65)) * 180 / Math.PI, 1)}°`]] },
  mPath: { text: "Lintasan bola, sebuah parabola pada bidang vertikal melalui titik peluncuran sepanjang ⟨3, 2⟩. Garis samar di bawahnya adalah bayangannya.", facts: () => [['top', `${f(M.ZTOP, 3)} m pada ${f(M.TTOP, 3)} s`], ['range', `${f(M.RANGE, 3)} m`]] },
  mBall: { text: "Bola pada waktu t, dan bayangannya di tanah bergerak dengan laju tetap √13 ≈ 3.606 m/s.", facts: s => [['t', `${f(s.motion)} s`], ['r', `${v3(M.P(s.motion))} m`]] },
  mVel: { text: "Kecepatan, menyinggung lintasan, digambar dengan 0.25 m per m/s. Hanya bagian z-nya yang berubah.", facts: s => [['v', `${v3(M.PV(s.motion))} m/s`], ['speed', `${f(M.len(M.PV(s.motion)))} m/s`]] },
  mAcc: { text: "Percepatan gravitasi, 9.8 m/s² lurus ke bawah pada setiap saat, digambar dengan 0.1 m per m/s². Bagiannya sepanjang v memperlambat bola saat naik dan mempercepatnya saat turun.", facts: s => [['a_T', `${f(M.aT(s.motion))} m/s²`], ['a_N', `${f(M.aN(s.motion))} m/s²`]] },
};

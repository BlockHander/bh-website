// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);
const us = x => (x * 1e6).toFixed(2);
const fx = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "Bab 2", title: "Ruang-waktu", sub: "peristiwa, garis dunia, dan transformasi Lorentz",
    body: `
      <p class="lede">Setiap kejadian memiliki tempat dan waktu: sebuah <b>peristiwa</b>. Bab 1 menemukan bahwa pengamat yang bergerak relatif berbeda pendapat tentang keduanya. Bab ini menemukan aturan pasti yang membawa koordinat satu pengamat ke koordinat pengamat lain, dan satu hal yang disepakati semuanya.</p>
      <p>Gambar ini adalah <b>diagram ruang-waktu</b>: posisi <i>x</i> ke samping, waktu ke atas, diukur sebagai <i>ct</i> sehingga keduanya dalam kilometer dan cahaya merambat pada 45°. Titik merah adalah satu peristiwa. Saat kerangka acuan kedua melaju hingga ${M.EV.beta}<i>c</i>, sumbu-sumbunya (biru) miring menuju garis cahaya seperti gunting yang menutup, dan peristiwa itu mendapat koordinat baru di dalamnya.</p>
      <p>Dari satu gambar ini muncul transformasi Lorentz, selang invarian, cara kecepatan dijumlahkan tanpa pernah melewati <i>c</i>, pergeseran Doppler cahaya, dan penyelesaian paradoks kembar.</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'primed', look: {}, scene: 'diagram',
    fig: "Satu peristiwa dalam dua kerangka acuan",
  },
  {
    kicker: '2.1', title: "Transformasi Lorentz", sub: "dari koordinat satu kerangka acuan ke koordinat kerangka acuan lain",
    body: `
      <p class="lede">Kerangka acuan S′ bergerak dengan kecepatan <i>v</i> sepanjang sumbu-<i>x</i> kerangka acuan S, dan titik asal keduanya berimpit pada <i>t</i> = <i>t</i>′ = 0. Sebuah peristiwa di (<i>x</i>, <i>t</i>) dalam S berada di</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x' &= \gamma\,(x - vt) \\ t' &= \gamma\left(t - \frac{vx}{c^2}\right)\end{aligned}`)}</div>
      <p>dan <i>y</i>′ = <i>y</i>, <i>z</i>′ = <i>z</i>. Untuk kembali, tukar tanda aksennya dan ubah tanda <i>v</i>. Pada laju rendah γ ≈ 1 dan <i>vx</i>/<i>c</i><sup>2</sup> sangat kecil, sehingga tersisa <i>x</i>′ = <i>x</i> − <i>vt</i>, <i>t</i>′ = <i>t</i> milik Galileo.</p>
      <p>Dilatasi waktu, kontraksi panjang, dan relativitas kesimultanan semuanya muncul dari kedua baris ini. Suku <i>vx</i>/<i>c</i><sup>2</sup> adalah kesimultanan: peristiwa pada <i>t</i> yang sama tetapi <i>x</i> berbeda mendapat <i>t</i>′ yang berbeda.</p>
      <p><b>Contoh.</b> Dalam S sebuah peristiwa terjadi pada <i>x</i> = ${M.EV.x} m, <i>t</i> = ${f(M.EV.t * 1e6, 2)} μs. S′ bergerak dengan laju ${M.EV.beta}<i>c</i>, sehingga γ = ${f(M.EV_G, 2)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x' &= ${M.EV_G.toFixed(2)}\left[${M.EV.x} - (${M.EV.beta})(${(M.C / 1e8).toFixed(3)}\times 10^8)(${t(M.EV.t * 1e6, 2)}\times 10^{-6})\right] \\ &= ${M.EV_XP.toFixed(0)}\ \text{m} \\ t' &= ${M.EV_G.toFixed(2)}\left[${t(M.EV.t * 1e6, 2)}\times 10^{-6} - \frac{(${M.EV.beta})(${M.EV.x})}{${(M.C / 1e8).toFixed(3)}\times 10^8}\right] \\ &= ${us(M.EV_TP)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>Pada gambar, koordinat S peristiwa itu dibaca sejajar dengan kisi (abu-abu); koordinat S′-nya, sejajar dengan sumbu-sumbu yang miring (biru).</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'event', look: {}, scene: 'diagram',
    fig: "Koordinat peristiwa dalam S dan S′",
  },
  {
    kicker: '2.2', title: "Diagram ruang-waktu", sub: "garis dunia, garis cahaya, dan sumbu miring",
    body: `
      <p class="lede">Pada diagram ruang-waktu, sebuah benda menelusuri <b>garis dunia</b>. Benda yang diam adalah garis vertikal; benda yang bergerak dengan laju tetap adalah garis lurus yang miring dari vertikal; cahaya adalah garis pada 45°. Karena tidak ada yang bergerak lebih cepat daripada cahaya, setiap garis dunia lebih curam daripada 45°.</p>
      <p>Sumbu waktu kerangka acuan yang bergerak (<i>ct</i>′, tempat <i>x</i>′ = 0) adalah garis dunia titik asalnya: garis <i>x</i> = <i>vt</i>, miring dari vertikal dengan sudut yang tangennya β = <i>v</i>/<i>c</i>. Sumbu ruangnya (<i>x</i>′, tempat <i>t</i>′ = 0) adalah garis <i>ct</i> = β<i>x</i>, miring dari horizontal dengan sudut yang sama. Keduanya menutup menuju garis cahaya, yang tetap pada 45° di setiap kerangka acuan: postulat kedua, yang digambar.</p>
      <p>Garis-garis sejajar sumbu <i>x</i>′ adalah garis "sekarang" milik S′. Garis-garis itu tidak horizontal, yang merupakan relativitas kesimultanan dalam sebuah gambar: peristiwa pada satu garis horizontal (simultan dalam S) berada pada garis "sekarang" yang berbeda dalam S′.</p>
      <p>Satuan pada sumbu-sumbu beraksen diregangkan: manik-manik menandai <i>ct</i>′ dan <i>x</i>′ sebesar 0.5 dan 1 km, pada (<i>x</i>, <i>ct</i>) = (γβ, γ) × 0.5 km dan seterusnya. Panjang pada halaman tidak dapat dibandingkan langsung antara kedua kerangka acuan, hanya peristiwa yang dapat.</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'primed', look: {}, scene: 'diagram',
    fig: "Sumbu-sumbu kerangka acuan yang bergerak menutup menuju garis cahaya",
  },
  {
    kicker: '2.3', title: "Selang ruang-waktu", sub: "satu-satunya pemisahan yang disepakati oleh setiap kerangka acuan",
    body: `
      <p class="lede">Para pengamat berbeda pendapat tentang Δ<i>x</i> dan Δ<i>t</i> antara dua peristiwa, tetapi semuanya sepakat tentang <b>selang ruang-waktu</b>:</p>
      <div class="eq">${tex(String.raw`s^2 = (c\,\Delta t)^2 - (\Delta x)^2`)}</div>
      <p>(dengan menambahkan −Δ<i>y</i><sup>2</sup> − Δ<i>z</i><sup>2</sup> dalam tiga dimensi). Substitusikan transformasi Lorentz dan hasilnya tidak berubah.</p>
      <p><b>Contoh.</b> Untuk titik asal dan peristiwa pada subbab 2.1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{in S:}\quad s^2 &= ${M.EV_CT.toFixed(0)}^2 - ${M.EV.x}^2 = ${(M.S2 / 1e5).toFixed(2)}\times 10^{5}\ \text{m}^2 \\ \text{in S}':\quad s^2 &= ${M.EV_CTP.toFixed(0)}^2 - ${M.EV_XP.toFixed(0)}^2 = ${(M.S2P / 1e5).toFixed(2)}\times 10^{5}\ \text{m}^2\end{aligned}`)}</div>
      <p>Selang ini menggolongkan pasangan peristiwa menjadi tiga jenis:</p>
      <ul>
        <li><b>Mirip-waktu</b> (<i>s</i><sup>2</sup> &gt; 0): satu peristiwa berada di dalam kerucut cahaya peristiwa lain. Sebuah benda dapat berada di keduanya, sehingga semua kerangka acuan sepakat tentang urutannya, dan jam yang dibawa di antara keduanya menunjukkan waktu wajar <i>s</i>/<i>c</i>: di sini ${us(M.TAU_EV)} μs, dalam kerangka acuan yang bergerak dengan laju ${(M.REST_B).toFixed(3)}<i>c</i> tempat keduanya terjadi di satu tempat.</li>
        <li><b>Mirip-cahaya</b> (<i>s</i><sup>2</sup> = 0): hanya cahaya yang dapat menghubungkan keduanya.</li>
        <li><b>Mirip-ruang</b> (<i>s</i><sup>2</sup> &lt; 0): terlalu berjauhan untuk sinyal apa pun. Peristiwa yang berjarak ${M.SP.x} m dan ${f(M.SP.t * 1e6, 2)} μs bersifat mirip-ruang, karena cahaya hanya menempuh ${(M.C * M.SP.t).toFixed(0)} m dalam waktu itu. Kerangka acuan yang berbeda dapat melihatnya dalam urutan mana pun, sehingga yang satu tidak dapat menyebabkan yang lain.</li>
      </ul>
      <p>Pada gambar, saat laju kerangka acuan menyapu dari ${f(M.INT.lo)}<i>c</i> hingga ${M.INT.hi}<i>c</i>, peristiwa meluncur sepanjang hiperbolanya (<i>ct</i>)<sup>2</sup> − <i>x</i><sup>2</sup> = <i>s</i><sup>2</sup>, tanpa pernah meninggalkannya.</p>`,
    cam: { target: [ST.interval - 3.2, 0.2, 0], az: 0, el: 4, dist: 30 }, lit: 'hyper', look: {}, scene: 'interval',
    fig: "Setiap kerangka acuan menempatkan peristiwa pada hiperbola yang sama",
  },
  {
    kicker: '2.4', title: "Penjumlahan kecepatan", sub: "tidak ada yang melampaui laju cahaya",
    body: `
      <p class="lede">Sebuah roket bergerak dengan laju <i>v</i> relatif terhadap tanah dan menembakkan probe ke depan dengan laju <i>u</i>′ relatif terhadap roket. Galileo akan menjumlahkan: <i>u</i> = <i>u</i>′ + <i>v</i>. Transformasi Lorentz justru memberikan</p>
      <div class="eq">${tex(String.raw`u = \frac{u' + v}{1 + u'v/c^2}`)}</div>
      <p><b>Contoh.</b> <i>v</i> = <i>u</i>′ = ${M.ADD.v}<i>c</i>:</p>
      <div class="eq">${tex(String.raw`u = \frac{${M.ADD.u}c + ${M.ADD.v}c}{1 + (${M.ADD.u})(${M.ADD.v})} = \frac{1.2c}{1.36} = ${M.ADD_U.toFixed(3)}c`)}</div>
      <p>bukan 1.2<i>c</i>. Bahkan ${M.EX4.u}<i>c</i> ditambah ${M.EX4.v}<i>c</i> jumlahnya ${M.EX4_U.toFixed(4)}<i>c</i>. Jika probe adalah pulsa cahaya, <i>u</i>′ = <i>c</i>, dan</p>
      <div class="eq">${tex(String.raw`u = \frac{c + v}{1 + v/c} = c`)}</div>
      <p>untuk <i>v</i> berapa pun: postulat kedua sekali lagi. Pada laju sehari-hari, penyebutnya begitu dekat dengan 1 sehingga penjumlahan Galileo benar hingga banyak angka desimal.</p>
      <p>Pada gambar, probe (merah) meninggalkan roket dengan laju ${M.ADD_U.toFixed(3)}<i>c</i> relatif terhadap tanah, sedikit di belakang pulsa cahaya yang ditembakkan bersamanya. Probe dengan 1.2<i>c</i> menurut Galileo (abu-abu) akan mendahului cahaya. Grafik menunjukkan jumlah untuk setiap <i>u</i>′: kurvanya melengkung dan tidak pernah melewati <i>c</i>.</p>`,
    cam: { target: [ST.addition - 0.4, -0.6, 0], az: 0, el: 4, dist: 31 }, lit: 'addcurve', look: {}, scene: 'addition',
    fig: "0.6c ditambah 0.6c adalah 0.882c",
  },
  {
    kicker: '2.5', title: "Efek Doppler relativistik", sub: "cahaya dari sumber yang bergerak bergeser frekuensinya",
    body: `
      <p class="lede">Sebuah sumber bergerak menuju pengamat dengan laju <i>v</i>, memancarkan cahaya berfrekuensi <i>f</i><sub>s</sub> dalam kerangka acuannya sendiri. Dua efek bergabung: setiap puncak dipancarkan lebih dekat ke pengamat daripada puncak sebelumnya, yang membuat puncak-puncak menumpuk, dan jam sumber berjalan lambat sebesar γ. Bersama-sama:</p>
      <div class="eq">${tex(String.raw`f_\text{obs} = f_s\sqrt{\frac{1 + \beta}{1 - \beta}} \qquad (\beta = v/c,\ \text{approaching})`)}</div>
      <p>Untuk sumber yang menjauh, ubah tanda β. Tidak seperti bunyi, hasilnya hanya bergantung pada kecepatan relatif: tidak ada medium yang menjadi acuan diam.</p>
      <p>Pada gambar, sumber bergerak dengan laju ${M.DOP.beta}<i>c</i>. Di depan, frekuensi dikalikan √(1.5/0.5) = ${M.DOP_UP.toFixed(2)} (<b>pergeseran biru</b>); di belakang, dikalikan ${M.DOP_DN.toFixed(3)} (<b>pergeseran merah</b>).</p>
      <p><b>Contoh.</b> Garis merah hidrogen adalah ${M.HA.lam} nm. Galaksi yang menjauh dengan laju ${M.HA.beta.toFixed(3)}<i>c</i> memperlihatkannya pada</p>
      <div class="eq">${tex(String.raw`\lambda_\text{obs} = \lambda_s\sqrt{\frac{1 + \beta}{1 - \beta}} = (${M.HA.lam})\sqrt{\frac{1.100}{0.900}} = ${M.HA_OBS.toFixed(1)}\ \text{nm}`)}</div>
      <p>(panjang gelombang berbanding 1/<i>f</i>, sehingga faktornya terbalik). Pada laju rendah, pergeserannya mendekati β: λ(1 + β) = ${M.HA_CLASS.toFixed(1)} nm. Pergeseran merah galaksi yang terukur adalah cara pengembangan alam semesta ditemukan.</p>`,
    cam: { target: [ST.doppler, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'crests', look: {}, scene: 'doppler',
    fig: "Puncak-puncak menumpuk di depan sumber yang bergerak",
  },
  {
    kicker: '2.6', title: "Paradoks kembar", sub: "sang pengembara pulang lebih muda",
    body: `
      <p class="lede">Satu anak kembar tinggal di Bumi. Yang lain terbang ke sebuah bintang yang berjarak ${M.TW.d} tahun cahaya dengan laju ${M.TW.beta}<i>c</i> (γ = ${f(M.TW_G, 3)}) dan langsung kembali.</p>
      <p>Menurut jam di Bumi, perjalanan memerlukan 2 × ${M.TW.d}/${M.TW.beta} = ${f(M.TW_EARTH)} tahun. Jam sang pengembara berjalan lambat sebesar γ, sehingga ia menua ${f(M.TW_EARTH)}/${f(M.TW_G, 3)} = ${f(M.TW_TRIP)} tahun. Dalam kerangka acuannya, jaraknya menyusut menjadi ${f(M.TW_LC)} tahun cahaya sekali jalan, yang pada ${M.TW.beta}<i>c</i> memerlukan ${f(M.TW_TRIP / 2)} tahun: jawaban yang sama.</p>
      <p>Paradoksnya: selama penerbangan, setiap anak kembar melihat jam yang lain berjalan lambat. Mengapa keadaannya tidak simetris? Karena sang pengembara berbalik arah. Kembar di Bumi tetap dalam satu kerangka acuan inersia; sang pengembara memakai dua, dan berpindah di antaranya. Diagramnya menunjukkan efeknya. Garis "sekarang" miliknya pada perjalanan pergi bertemu garis dunia Bumi pada ${f(M.TW_OUT)} tahun saat berbalik arah; pada perjalanan pulang, pada ${f(M.TW_IN)} tahun. ${f(M.TW_IN - M.TW_OUT)} tahun di antaranya adalah tahun Bumi yang ia lewati dengan berganti kerangka acuan.</p>
      <p>Pada diagram ruang-waktu, waktu wajar sepanjang sebuah garis dunia paling panjang untuk garis yang lurus: gerak tanpa percepatan di antara dua peristiwa memaksimalkan penuaan. Jam-jam yang diterbangkan mengelilingi dunia dengan pesawat penumpang (Hafele dan Keating, 1971) dan jam satelit GPS membenarkan efek ini.</p>`,
    cam: { target: [ST.twins, 0.4, 0], az: 0, el: 4, dist: 32 }, lit: 'traveler', look: {}, scene: 'twins',
    fig: "Sepuluh tahun bagi satu kembar, enam bagi yang lain",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  light: { text: "Garis dunia cahaya: x = ±ct. Garis-garis itu berada pada 45° pada diagram setiap kerangka acuan, karena laju cahaya sama di semuanya.", facts: () => [['slope', '1 (45°)']] },
  primed: { text: "Sumbu-sumbu kerangka acuan S′, yang bergerak dengan laju βc. Sumbu waktunya adalah garis dunia titik asalnya; sumbu ruangnya, garis \"sekarang\" miliknya pada t′ = 0. Keduanya miring menuju garis cahaya dengan sudut yang tangennya β.", facts: s => { const b = M.diaBeta(s.c); return [['β', b.toFixed(2)], ['tilt', `${(Math.atan(b) * 180 / Math.PI).toFixed(1)}°`], ['γ', M.gamma(b).toFixed(3)]]; } },
  event: { text: "Satu peristiwa, dengan koordinatnya di setiap kerangka acuan.", facts: s => { const b = M.diaBeta(s.c), [x, ct] = M.boost(b, M.EV.x, M.EV_CT); return [["x, t dalam S", `${M.EV.x} m, ${us(M.EV.t)} μs`], ["β dari S′", b.toFixed(2)], ['x′', `${x.toFixed(0)} m`], ['t′', `${us(ct / M.C)} μs`]]; } },
  cone: { text: "Kerucut cahaya dari peristiwa titik asal. Peristiwa di dalamnya (rona merah) dapat dicapai dari titik asal oleh sesuatu yang lebih lambat daripada cahaya; di luarnya, tidak oleh apa pun.", facts: () => [] },
  hyper: { text: "Semua titik dengan (ct)² − x² sama dengan s² peristiwa ini. Kerangka acuan apa pun yang dipakai, koordinat peristiwa berada di atasnya.", facts: () => [['s', `${M.S.toFixed(0)} m`], ["waktu wajar s/c", `${us(M.TAU_EV)} μs`]] },
  evframe: { text: "Peristiwa yang diplot dengan koordinatnya dalam kerangka acuan yang bergerak dengan β. Nilai x dan ct-nya berubah menurut kerangka acuan; selangnya dari titik asal tidak.", facts: s => { const b = M.intBeta(s.c), [x, ct] = M.intAt(b); return [['β', fx(b)], ['x′', `${(x * 1000).toFixed(0)} m`], ['ct′', `${(ct * 1000).toFixed(0)} m`], ["(ct′)² − x′²", `${((ct * ct - x * x) * 1e6 / 1e5).toFixed(2)} × 10⁵ m²`]]; } },
  spacelike: { text: "Peristiwa di luar kerucut cahaya titik asal: Δx lebih besar daripada cΔt. Kerangka-kerangka acuan berbeda pendapat tentang urutan peristiwa seperti itu, sehingga yang satu tidak dapat menyebabkan yang lain.", facts: () => [["Δx", `${M.SP.x} m`], ['cΔt', `${(M.C * M.SP.t).toFixed(0)} m`], ['s²', `${(M.SP_S2 / 1e6).toFixed(2)} km² (negatif)`]] },
  rocket: { text: "Sebuah roket yang bergerak dengan laju 0.6c relatif terhadap tanah.", facts: () => [['v', `${M.ADD.v}c`]] },
  probe: { text: "Probe yang ditembakkan ke depan dengan laju 0.6c relatif terhadap roket. Relatif terhadap tanah ia bergerak dengan laju (0.6 + 0.6)/(1 + 0.36) dari c.", facts: () => [['u′', `${M.ADD.u}c`], ['u', `${M.ADD_U.toFixed(3)}c`]] },
  galileo: { text: "Tempat probe seandainya laju-laju begitu saja dijumlahkan: 1.2c, mendahului cahaya. Tidak ada yang begitu.", facts: () => [["u′ + v", `${M.ADD_GAL.toFixed(1)}c`]] },
  lightp: { text: "Pulsa cahaya yang ditembakkan ke depan dari roket. Ia bergerak dengan laju c relatif terhadap roket dan terhadap tanah.", facts: () => [['u', 'c']] },
  addcurve: { text: "Laju terhadap tanah u untuk setiap laju peluncuran u′ dari roket pada 0.6c: penjumlahan relativistik (tinta) melengkung hingga bertemu c pada u′ = c; garis lurus Galileo (abu-abu) melewatinya.", facts: () => [["pada u′ = 0.6c", `${M.ADD_U.toFixed(3)}c`], ["pada u′ = c", 'c']] },
  source: { text: "Sumber cahaya yang bergerak dengan laju 0.5c, memancarkan puncak pada selang waktu yang sama menurut waktunya sendiri (yang terdilatasi).", facts: () => [['β', `${M.DOP.beta}`], ['γ', M.gamma(M.DOP.beta).toFixed(3)]] },
  crests: { text: "Setiap puncak menyebar dengan laju c dari tempat sumber berada saat puncak itu dipancarkan. Di depan, puncak-puncak berdesakan; di belakang, puncak-puncak merenggang.", facts: () => [['ahead', `f × ${M.DOP_UP.toFixed(2)}`], ['behind', `f × ${M.DOP_DN.toFixed(3)}`]] },
  observers: { text: "Pengamat di depan melihat frekuensi yang lebih tinggi (pergeseran biru), pengamat di belakang melihat frekuensi yang lebih rendah (pergeseran merah).", facts: () => [['√((1+β)/(1−β))', M.DOP_UP.toFixed(3)]] },
  earthtwin: { text: "Kembar di Bumi: satu kerangka acuan inersia sepanjang waktu, garis dunia yang lurus. Setiap manik abu-abu adalah satu tahun pada jamnya.", facts: s => [["Tahun Bumi", M.twT(s.c).toFixed(1)]] },
  traveler: { text: `Kembar yang bepergian: pergi dengan laju ${M.TW.beta}c, berbalik, pulang dengan laju ${M.TW.beta}c. Setiap manik biru adalah satu tahun pada jamnya, berjarak γ = ${M.TW_G.toFixed(3)} tahun Bumi.`, facts: s => [["tahun-tahunnya", M.twTau(M.twT(s.c)).toFixed(1)], ['trip', `${M.TW_TRIP.toFixed(1)} yr`]] },
  nows: { text: "Garis kesimultanan sang pengembara, sesaat sebelum dan sesudah ia berbalik arah. Berganti kerangka acuan mengayunkannya, melewati tahun-tahun Bumi di antaranya.", facts: () => [["\"sekarang\" saat pergi di Bumi", `${M.TW_OUT.toFixed(1)} yr`], ['inbound', `${M.TW_IN.toFixed(1)} yr`]] },
};

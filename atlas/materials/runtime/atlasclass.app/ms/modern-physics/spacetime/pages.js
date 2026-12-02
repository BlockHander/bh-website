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
    kicker: "Bab 2", title: "Ruang-masa", sub: "peristiwa, garis dunia dan penjelmaan Lorentz",
    body: `
      <p class="lede">Setiap kejadian mempunyai tempat dan masa: satu <b>peristiwa</b>. Bab 1 mendapati bahawa pemerhati dalam gerakan relatif tidak bersetuju tentang kedua-duanya. Bab ini mencari peraturan tepat yang membawa koordinat seorang pemerhati kepada koordinat pemerhati lain, dan satu perkara yang mereka semua setujui.</p>
      <p>Rajah ini ialah <b>rajah ruang-masa</b>: kedudukan <i>x</i> melintang, masa menegak, diukur sebagai <i>ct</i> supaya kedua-duanya dalam kilometer dan cahaya bergerak pada 45°. Titik merah ialah satu peristiwa. Apabila kerangka kedua bertambah laju hingga ${M.EV.beta}<i>c</i>, paksinya (biru) condong ke arah garis cahaya seperti gunting yang menutup, dan peristiwa itu mendapat koordinat baharu di dalamnya.</p>
      <p>Daripada satu gambar ini datang penjelmaan Lorentz, sela tak varian, cara halaju ditambah tanpa pernah melepasi <i>c</i>, anjakan Doppler cahaya, dan penyelesaian paradoks kembar.</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'primed', look: {}, scene: 'diagram',
    fig: "Satu peristiwa dalam dua kerangka",
  },
  {
    kicker: '2.1', title: "Penjelmaan Lorentz", sub: "daripada koordinat satu kerangka kepada kerangka lain",
    body: `
      <p class="lede">Kerangka S′ bergerak pada halaju <i>v</i> sepanjang paksi-<i>x</i> kerangka S, dan asalnya bertepatan pada <i>t</i> = <i>t</i>′ = 0. Peristiwa pada (<i>x</i>, <i>t</i>) dalam S berada pada</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x' &= \gamma\,(x - vt) \\ t' &= \gamma\left(t - \frac{vx}{c^2}\right)\end{aligned}`)}</div>
      <p>dan <i>y</i>′ = <i>y</i>, <i>z</i>′ = <i>z</i>. Untuk kembali, tukar tanda prima dan ubah tanda <i>v</i>. Pada laju rendah γ ≈ 1 dan <i>vx</i>/<i>c</i><sup>2</sup> sangat kecil, meninggalkan <i>x</i>′ = <i>x</i> − <i>vt</i>, <i>t</i>′ = <i>t</i> Galileo.</p>
      <p>Pemanjangan masa, pengecutan panjang dan kerelatifan keserentakan semuanya terhasil daripada dua baris ini. Sebutan <i>vx</i>/<i>c</i><sup>2</sup> ialah keserentakan: peristiwa pada <i>t</i> yang sama tetapi <i>x</i> berbeza mendapat <i>t</i>′ berbeza.</p>
      <p><b>Contoh.</b> Dalam S satu peristiwa berlaku pada <i>x</i> = ${M.EV.x} m, <i>t</i> = ${f(M.EV.t * 1e6, 2)} μs. S′ bergerak pada ${M.EV.beta}<i>c</i>, jadi γ = ${f(M.EV_G, 2)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x' &= ${M.EV_G.toFixed(2)}\left[${M.EV.x} - (${M.EV.beta})(${(M.C / 1e8).toFixed(3)}\times 10^8)(${t(M.EV.t * 1e6, 2)}\times 10^{-6})\right] \\ &= ${M.EV_XP.toFixed(0)}\ \text{m} \\ t' &= ${M.EV_G.toFixed(2)}\left[${t(M.EV.t * 1e6, 2)}\times 10^{-6} - \frac{(${M.EV.beta})(${M.EV.x})}{${(M.C / 1e8).toFixed(3)}\times 10^8}\right] \\ &= ${us(M.EV_TP)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>Dalam rajah, koordinat S peristiwa dibaca selari dengan grid (kelabu); koordinat S′nya, selari dengan paksi condong (biru).</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'event', look: {}, scene: 'diagram',
    fig: "Koordinat peristiwa dalam S dan S′",
  },
  {
    kicker: '2.2', title: "Rajah ruang-masa", sub: "garis dunia, garis cahaya dan paksi condong",
    body: `
      <p class="lede">Pada rajah ruang-masa, sesuatu jasad menjejak <b>garis dunia</b>. Jasad pegun ialah garis menegak; yang bergerak pada laju malar, garis lurus condong daripada garis tegak; cahaya, garis pada 45°. Oleh kerana tiada apa bergerak lebih laju daripada cahaya, setiap garis dunia lebih curam daripada 45°.</p>
      <p>Paksi masa kerangka bergerak (<i>ct</i>′, tempat <i>x</i>′ = 0) ialah garis dunia asalnya: garis <i>x</i> = <i>vt</i>, condong daripada garis tegak dengan sudut yang tangennya β = <i>v</i>/<i>c</i>. Paksi ruangnya (<i>x</i>′, tempat <i>t</i>′ = 0) ialah garis <i>ct</i> = β<i>x</i>, condong daripada garis mengufuk dengan sudut yang sama. Kedua-duanya menghampiri garis cahaya, yang kekal pada 45° dalam setiap kerangka: postulat kedua, dilukis.</p>
      <p>Garis selari dengan paksi <i>x</i>′ ialah garis “kini” bagi S′. Ia tidak mengufuk, itulah kerelatifan keserentakan dalam bentuk gambar: peristiwa pada satu garis mengufuk (serentak dalam S) terletak pada garis “kini” berbeza dalam S′.</p>
      <p>Unit paksi berbintik diregangkan: manik menandakan <i>ct</i>′ dan <i>x</i>′ sebanyak 0.5 dan 1 km, pada (<i>x</i>, <i>ct</i>) = (γβ, γ) × 0.5 km dan seterusnya. Panjang pada halaman tidak boleh dibandingkan terus antara kedua-dua kerangka, hanya peristiwa yang boleh.</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'primed', look: {}, scene: 'diagram',
    fig: "Paksi kerangka bergerak menghampiri garis cahaya",
  },
  {
    kicker: '2.3', title: "Sela ruang-masa", sub: "satu-satunya pemisahan yang disetujui oleh setiap kerangka",
    body: `
      <p class="lede">Pemerhati tidak bersetuju tentang Δ<i>x</i> dan Δ<i>t</i> antara dua peristiwa, tetapi mereka semua bersetuju tentang <b>sela ruang-masa</b>:</p>
      <div class="eq">${tex(String.raw`s^2 = (c\,\Delta t)^2 - (\Delta x)^2`)}</div>
      <p>(menambah −Δ<i>y</i><sup>2</sup> − Δ<i>z</i><sup>2</sup> dalam tiga dimensi). Gantikan penjelmaan Lorentz dan ia keluar tidak berubah.</p>
      <p><b>Contoh.</b> Bagi asalan dan peristiwa bahagian 2.1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{in S:}\quad s^2 &= ${M.EV_CT.toFixed(0)}^2 - ${M.EV.x}^2 = ${(M.S2 / 1e5).toFixed(2)}\times 10^{5}\ \text{m}^2 \\ \text{in S}':\quad s^2 &= ${M.EV_CTP.toFixed(0)}^2 - ${M.EV_XP.toFixed(0)}^2 = ${(M.S2P / 1e5).toFixed(2)}\times 10^{5}\ \text{m}^2\end{aligned}`)}</div>
      <p>Sela itu mengelaskan pasangan peristiwa kepada tiga jenis:</p>
      <ul>
        <li><b>Seperti masa</b> (<i>s</i><sup>2</sup> &gt; 0): satu peristiwa berada di dalam kon cahaya yang lain. Jasad boleh berada di kedua-duanya, jadi semua kerangka bersetuju tentang turutannya, dan jam yang dibawa antara keduanya membaca masa wajar <i>s</i>/<i>c</i>: di sini ${us(M.TAU_EV)} μs, dalam kerangka yang bergerak pada ${(M.REST_B).toFixed(3)}<i>c</i> tempat kedua-duanya berlaku di satu tempat.</li>
        <li><b>Seperti cahaya</b> (<i>s</i><sup>2</sup> = 0): hanya cahaya boleh menghubungkannya.</li>
        <li><b>Seperti ruang</b> (<i>s</i><sup>2</sup> &lt; 0): terlalu jauh untuk sebarang isyarat. Peristiwa berjarak ${M.SP.x} m dan ${f(M.SP.t * 1e6, 2)} μs adalah seperti ruang, kerana cahaya hanya melalui ${(M.C * M.SP.t).toFixed(0)} m dalam masa itu. Kerangka berbeza boleh melihatnya dalam turutan mana-mana, jadi tiada satu pun boleh menyebabkan yang lain.</li>
      </ul>
      <p>Dalam rajah, apabila laju kerangka beralih dari ${f(M.INT.lo)}<i>c</i> ke ${M.INT.hi}<i>c</i>, peristiwa itu menggelongsor sepanjang hiperbolanya (<i>ct</i>)<sup>2</sup> − <i>x</i><sup>2</sup> = <i>s</i><sup>2</sup>, tidak pernah meninggalkannya.</p>`,
    cam: { target: [ST.interval - 3.2, 0.2, 0], az: 0, el: 4, dist: 30 }, lit: 'hyper', look: {}, scene: 'interval',
    fig: "Setiap kerangka meletakkan peristiwa pada hiperbola yang sama",
  },
  {
    kicker: '2.4', title: "Menambah halaju", sub: "tiada apa melepasi laju cahaya",
    body: `
      <p class="lede">Roket bergerak pada <i>v</i> relatif kepada darat dan melepaskan prob ke hadapan pada <i>u</i>′ relatif kepada roket. Galileo akan menambah: <i>u</i> = <i>u</i>′ + <i>v</i>. Penjelmaan Lorentz memberikan</p>
      <div class="eq">${tex(String.raw`u = \frac{u' + v}{1 + u'v/c^2}`)}</div>
      <p><b>Contoh.</b> <i>v</i> = <i>u</i>′ = ${M.ADD.v}<i>c</i>:</p>
      <div class="eq">${tex(String.raw`u = \frac{${M.ADD.u}c + ${M.ADD.v}c}{1 + (${M.ADD.u})(${M.ADD.v})} = \frac{1.2c}{1.36} = ${M.ADD_U.toFixed(3)}c`)}</div>
      <p>bukan 1.2<i>c</i>. Walaupun ${M.EX4.u}<i>c</i> tambah ${M.EX4.v}<i>c</i> jumlahnya ialah ${M.EX4_U.toFixed(4)}<i>c</i>. Jika prob itu denyut cahaya, <i>u</i>′ = <i>c</i>, dan</p>
      <div class="eq">${tex(String.raw`u = \frac{c + v}{1 + v/c} = c`)}</div>
      <p>bagi sebarang <i>v</i>: postulat kedua sekali lagi. Pada laju seharian penyebut begitu hampir dengan 1 sehingga jumlah Galileo betul hingga banyak tempat perpuluhan.</p>
      <p>Dalam rajah, prob (merah) meninggalkan roket pada ${M.ADD_U.toFixed(3)}<i>c</i> relatif kepada darat, sedikit di belakang denyut cahaya yang dilepaskan bersamanya. Prob pada 1.2<i>c</i> Galileo (kelabu) akan mendahului cahaya. Graf menunjukkan jumlah bagi setiap <i>u</i>′: ia melengkung dan tidak pernah melintasi <i>c</i>.</p>`,
    cam: { target: [ST.addition - 0.4, -0.6, 0], az: 0, el: 4, dist: 31 }, lit: 'addcurve', look: {}, scene: 'addition',
    fig: "0.6c tambah 0.6c ialah 0.882c",
  },
  {
    kicker: '2.5', title: "Kesan Doppler relativistik", sub: "cahaya daripada sumber bergerak beralih frekuensinya",
    body: `
      <p class="lede">Sumber bergerak ke arah pemerhati pada laju <i>v</i>, memancarkan cahaya berfrekuensi <i>f</i><sub>s</sub> dalam kerangkanya sendiri. Dua kesan bergabung: setiap puncak dipancarkan lebih dekat kepada pemerhati daripada yang sebelumnya, yang merapatkan puncak, dan jam sumber berjalan perlahan sebanyak γ. Bersama-sama:</p>
      <div class="eq">${tex(String.raw`f_\text{obs} = f_s\sqrt{\frac{1 + \beta}{1 - \beta}} \qquad (\beta = v/c,\ \text{approaching})`)}</div>
      <p>Bagi sumber yang menjauh, tukar tanda β. Tidak seperti bunyi, hasilnya hanya bergantung pada halaju relatif: tiada medium untuk menjadi pegun di dalamnya.</p>
      <p>Dalam rajah sumber bergerak pada ${M.DOP.beta}<i>c</i>. Di hadapan frekuensi didarab dengan √(1.5/0.5) = ${M.DOP_UP.toFixed(2)} (<b>anjakan biru</b>); di belakang, dengan ${M.DOP_DN.toFixed(3)} (<b>anjakan merah</b>).</p>
      <p><b>Contoh.</b> Garis merah hidrogen ialah ${M.HA.lam} nm. Galaksi yang menjauh pada ${M.HA.beta.toFixed(3)}<i>c</i> menunjukkannya pada</p>
      <div class="eq">${tex(String.raw`\lambda_\text{obs} = \lambda_s\sqrt{\frac{1 + \beta}{1 - \beta}} = (${M.HA.lam})\sqrt{\frac{1.100}{0.900}} = ${M.HA_OBS.toFixed(1)}\ \text{nm}`)}</div>
      <p>(panjang gelombang berkadar 1/<i>f</i>, jadi faktornya terbalik). Pada laju rendah anjakannya hampir dengan β: λ(1 + β) = ${M.HA_CLASS.toFixed(1)} nm. Anjakan merah galaksi yang diukur ialah cara pengembangan alam semesta ditemui.</p>`,
    cam: { target: [ST.doppler, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'crests', look: {}, scene: 'doppler',
    fig: "Puncak merapat di hadapan sumber yang bergerak",
  },
  {
    kicker: '2.6', title: "Paradoks kembar", sub: "musafir pulang lebih muda",
    body: `
      <p class="lede">Seorang kembar tinggal di Bumi. Seorang lagi terbang ke bintang sejauh ${M.TW.d} tahun cahaya pada ${M.TW.beta}<i>c</i> (γ = ${f(M.TW_G, 3)}) dan terus pulang.</p>
      <p>Menurut jam Bumi perjalanan mengambil 2 × ${M.TW.d}/${M.TW.beta} = ${f(M.TW_EARTH)} tahun. Jam musafir berjalan perlahan sebanyak γ, jadi dia menua ${f(M.TW_EARTH)}/${f(M.TW_G, 3)} = ${f(M.TW_TRIP)} tahun. Dalam kerangkanya jarak mengecut kepada ${f(M.TW_LC)} ly setiap hala, yang pada ${M.TW.beta}<i>c</i> mengambil ${f(M.TW_TRIP / 2)} tahun: jawapan yang sama.</p>
      <p>Paradoksnya: semasa penerbangan setiap kembar melihat jam yang lain berjalan perlahan. Mengapa keadaannya tidak simetri? Kerana musafir berpatah balik. Kembar di Bumi kekal dalam satu kerangka inersia; musafir menggunakan dua, dan bertukar antaranya. Rajah menunjukkan kesannya. Garis “kini” musafir semasa pergi bertemu garis dunia Bumi pada ${f(M.TW_OUT)} tahun ketika berpatah balik; semasa pulang, pada ${f(M.TW_IN)} tahun. ${f(M.TW_IN - M.TW_OUT)} tahun di antaranya ialah tahun Bumi yang dilangkaunya dengan menukar kerangka.</p>
      <p>Pada rajah ruang-masa, masa wajar sepanjang garis dunia paling panjang bagi yang lurus: gerakan tanpa pecutan antara dua peristiwa memaksimumkan penuaan. Jam yang diterbangkan mengelilingi dunia dengan pesawat penumpang (Hafele dan Keating, 1971) dan jam satelit GPS mengesahkan kesan itu.</p>`,
    cam: { target: [ST.twins, 0.4, 0], az: 0, el: 4, dist: 32 }, lit: 'traveler', look: {}, scene: 'twins',
    fig: "Sepuluh tahun bagi seorang kembar, enam bagi seorang lagi",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  light: { text: "Garis dunia cahaya: x = ±ct. Ia berada pada 45° pada rajah setiap kerangka, kerana laju cahaya sama dalam semuanya.", facts: () => [['slope', '1 (45°)']] },
  primed: { text: "Paksi kerangka S′, bergerak pada βc. Paksi masanya ialah garis dunia asalnya; paksi ruangnya, garis “kini”nya pada t′ = 0. Kedua-duanya condong ke arah garis cahaya dengan sudut yang tangennya β.", facts: s => { const b = M.diaBeta(s.c); return [['β', b.toFixed(2)], ['tilt', `${(Math.atan(b) * 180 / Math.PI).toFixed(1)}°`], ['γ', M.gamma(b).toFixed(3)]]; } },
  event: { text: "Satu peristiwa, dengan koordinatnya dalam setiap kerangka.", facts: s => { const b = M.diaBeta(s.c), [x, ct] = M.boost(b, M.EV.x, M.EV_CT); return [["x, t dalam S", `${M.EV.x} m, ${us(M.EV.t)} μs`], ["β bagi S′", b.toFixed(2)], ['x′', `${x.toFixed(0)} m`], ['t′', `${us(ct / M.C)} μs`]]; } },
  cone: { text: "Kon cahaya peristiwa asalan. Peristiwa di dalamnya (rona merah) boleh dicapai dari asalan oleh sesuatu yang lebih perlahan daripada cahaya; di luar, oleh tiada apa-apa.", facts: () => [] },
  hyper: { text: "Semua titik dengan (ct)² − x² sama dengan s² peristiwa ini. Kerangka mana pun yang digunakan, koordinat peristiwa terletak di atasnya.", facts: () => [['s', `${M.S.toFixed(0)} m`], ["masa wajar s/c", `${us(M.TAU_EV)} μs`]] },
  evframe: { text: "Peristiwa diplot dengan koordinatnya dalam kerangka yang bergerak pada β. x dan ct-nya berubah dengan kerangka; selanya daripada asalan tidak.", facts: s => { const b = M.intBeta(s.c), [x, ct] = M.intAt(b); return [['β', fx(b)], ['x′', `${(x * 1000).toFixed(0)} m`], ['ct′', `${(ct * 1000).toFixed(0)} m`], ["(ct′)² − x′²", `${((ct * ct - x * x) * 1e6 / 1e5).toFixed(2)} × 10⁵ m²`]]; } },
  spacelike: { text: "Peristiwa di luar kon cahaya asalan: Δx lebih besar daripada cΔt. Kerangka tidak bersetuju tentang turutan peristiwa sebegitu, jadi tiada satu pun boleh menyebabkan yang lain.", facts: () => [["Δx", `${M.SP.x} m`], ['cΔt', `${(M.C * M.SP.t).toFixed(0)} m`], ['s²', `${(M.SP_S2 / 1e6).toFixed(2)} km² (negatif)`]] },
  rocket: { text: "Roket yang bergerak pada 0.6c relatif kepada darat.", facts: () => [['v', `${M.ADD.v}c`]] },
  probe: { text: "Prob yang dilepaskan ke hadapan pada 0.6c relatif kepada roket. Relatif kepada darat ia bergerak pada (0.6 + 0.6)/(1 + 0.36) daripada c.", facts: () => [['u′', `${M.ADD.u}c`], ['u', `${M.ADD_U.toFixed(3)}c`]] },
  galileo: { text: "Tempat prob jika laju hanya bertambah: 1.2c, di hadapan cahaya. Tiada apa berlaku begini.", facts: () => [["u′ + v", `${M.ADD_GAL.toFixed(1)}c`]] },
  lightp: { text: "Denyut cahaya yang dilepaskan ke hadapan dari roket. Ia bergerak pada c relatif kepada roket dan kepada darat.", facts: () => [['u', 'c']] },
  addcurve: { text: "Laju darat u bagi setiap laju lancar u′ dari roket pada 0.6c: jumlah relativistik (dakwat) melengkung menemui c pada u′ = c; garis lurus Galileo (kelabu) melepasinya.", facts: () => [["pada u′ = 0.6c", `${M.ADD_U.toFixed(3)}c`], ["pada u′ = c", 'c']] },
  source: { text: "Sumber cahaya yang bergerak pada 0.5c, memancarkan puncak pada sela sama bagi masanya sendiri (yang memanjang).", facts: () => [['β', `${M.DOP.beta}`], ['γ', M.gamma(M.DOP.beta).toFixed(3)]] },
  crests: { text: "Setiap puncak merebak pada c dari tempat sumber ketika ia dipancarkan. Di hadapan ia berhimpit; di belakang, ia merenggang.", facts: () => [['ahead', `f × ${M.DOP_UP.toFixed(2)}`], ['behind', `f × ${M.DOP_DN.toFixed(3)}`]] },
  observers: { text: "Pemerhati di hadapan melihat frekuensi lebih tinggi (anjakan biru), yang di belakang frekuensi lebih rendah (anjakan merah).", facts: () => [['√((1+β)/(1−β))', M.DOP_UP.toFixed(3)]] },
  earthtwin: { text: "Kembar di Bumi: satu kerangka inersia sepanjang masa, garis dunia lurus. Setiap manik kelabu ialah setahun pada jamnya.", facts: s => [["Tahun Bumi", M.twT(s.c).toFixed(1)]] },
  traveler: { text: `Kembar yang mengembara: pergi pada ${M.TW.beta}c, berpatah balik, pulang pada ${M.TW.beta}c. Setiap manik biru ialah setahun pada jamnya, berjarak γ = ${M.TW_G.toFixed(3)} tahun Bumi.`, facts: s => [["tahunnya", M.twTau(M.twT(s.c)).toFixed(1)], ['trip', `${M.TW_TRIP.toFixed(1)} yr`]] },
  nows: { text: "Garis keserentakan musafir, sejurus sebelum dan sejurus selepas dia berpatah balik. Menukar kerangka mengayunkannya, melangkau tahun Bumi di antaranya.", facts: () => [["“kini” keluar di Bumi", `${M.TW_OUT.toFixed(1)} yr`], ['inbound', `${M.TW_IN.toFixed(1)} yr`]] },
};

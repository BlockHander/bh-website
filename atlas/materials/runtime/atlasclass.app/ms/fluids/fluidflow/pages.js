// Chapter 4, page by page: fluid in motion, described as a field, held together by conservation of mass, and
// traded between pressure, speed and height by Bernoulli. Text on the left page; on the right, the camera, the one
// lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const B = M.BERN, N = M.NOZ, J = M.JET, E = M.EGL;
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Medan aliran dan Bernoulli", sub: "bendalir bergerak",
    body: `
      <p class="lede">Bendalir yang bergerak bukan satu objek dengan satu halaju. Setiap titik di dalamnya mempunyai halajunya sendiri, jadi mekanik bendalir memerihalkan aliran sebagai <b>medan halaju</b>: halaju pada setiap titik dan setiap ketika.</p>
      <div class="eq">${tex(String.raw`\mathbf V(x, y, z, t) = u\,\hat{\mathbf i} + v\,\hat{\mathbf j} + w\,\hat{\mathbf k}`)}</div>
      <p>Rajah ini ialah air yang mengalir lurus ke arah dinding lalu membelok ke sisi: <i>u</i> = <i>kx</i>, <i>v</i> = −<i>ky</i>, dengan <i>k</i> = ${M.K} s⁻¹. Pada asalan halaju ialah sifar, satu <b>titik genangan</b>. Tiada apa di sini bergantung pada masa, jadi aliran itu <b>mantap</b>.</p>
      <p><b>Garis arus</b> ialah garis yang bersinggungan dengan halaju di mana-mana. Sepanjang satu garis arus, d<i>y</i>/d<i>x</i> = <i>v</i>/<i>u</i> = −<i>y</i>/<i>x</i>, yang apabila dikamirkan menjadi</p>
      <div class="eq">${tex(String.raw`xy = \text{constant}`)}</div>
      <p>satu keluarga hiperbola. Dalam aliran mantap, garis arus juga ialah lintasan yang diikuti zarah: titik biru menungganginya masuk, memperlahan berhampiran dinding, dan meluru ke sisi.</p>`,
    cam: cam('field', 2.2, { dy: 2.1, el: 4, az: -6 }), lit: 'flow', look: {}, scene: 'field',
    fig: "Aliran ke arah dinding",
  },
  {
    kicker: '4.1', title: "Mengikuti satu zarah", sub: "Pandangan Lagrange dan Euler",
    body: `
      <p class="lede">Ada dua cara untuk memerhati aliran. Ikuti satu zarah dan rekodkan apa yang berlaku padanya (pandangan <b>Lagrange</b>), atau berdiri pada satu titik dan rekodkan apa yang melaluinya (pandangan <b>Euler</b>). Mekanik bendalir kebanyakannya menggunakan yang kedua, kerana medan ialah apa yang boleh diukur.</p>
      <p>Prob pada (2, 1) membaca halaju yang sama selama-lamanya: aliran itu mantap. Namun zarah yang dilepaskan pada (${M.P41.x0}, ${M.P41.y0}) memperlahan daripada ${f(Math.hypot(...M.vel(M.P41.x0, M.P41.y0)), 2)} m/s, membelok dan memecut semula. Ia memecut kerana ia <i>bergerak</i> ke tempat yang halajunya berbeza. Pecutan sebuah zarah ialah <b>terbitan bahan</b> bagi medan itu:</p>
      <div class="eq">${tex(String.raw`\mathbf a = \underbrace{\frac{\partial \mathbf V}{\partial t}}_{\text{local}} + \underbrace{u\frac{\partial \mathbf V}{\partial x} + v\frac{\partial \mathbf V}{\partial y} + w\frac{\partial \mathbf V}{\partial z}}_{\text{convective}}`)}</div>
      <p>Di sini bahagian setempat ialah sifar dan bahagian perolakan bukan sifar:</p>
      <div class="eq">${tex(String.raw`a_x = u\frac{\partial u}{\partial x} = k^2x`)}</div>
      <div class="eq">${tex(String.raw`a_y = v\frac{\partial v}{\partial y} = k^2y`)}</div>
      <p>Pada prob, |<b>a</b>| = <i>k</i>²√5 = ${f(Math.hypot(...M.accelAt(2, 1)), 3)} m/s². Aliran mantap tidak bermakna aliran tanpa pecutan.</p>`,
    cam: cam('accel', 1.9, { dx: 0.2, dy: 2.1, el: 4, az: -8 }), lit: 'particle', look: {}, scene: 'accel',
    fig: "Satu zarah dan satu prob",
  },
  {
    kicker: '4.2', title: "Keabadian jisim", sub: "apa yang masuk akan keluar",
    body: `
      <p class="lede">Jisim tidak dicipta dan tidak dimusnahkan, jadi dalam aliran mantap melalui paip, jisim yang melalui setiap keratan setiap saat adalah sama. Bagi cecair, yang ketumpatannya tidak berubah, kadar isi padu juga sama:</p>
      <div class="eq">${tex(String.raw`\dot m = \rho A_1V_1 = \rho A_2V_2`)}</div>
      <div class="eq">${tex(String.raw`Q = A_1V_1 = A_2V_2`)}</div>
      <p>dengan <i>V</i> ialah halaju purata merentasi keratan itu. Air memasuki muncung pada ${f(N.V1, 0)} m/s melalui paip ${f(N.D1 * 100, 0)} cm:</p>
      <div class="eq">${tex(String.raw`Q = \tfrac{\pi}{4}(${N.D1})^2(${f(N.V1, 0)}) = ${f(M.nozQ() * 1000, 2)}\ \text{L/s}`)}</div>
      <div class="eq">${tex(String.raw`V_2 = V_1\left(\frac{D_1}{D_2}\right)^2 = ${f(M.nozV2(), 0)}\ \text{m/s}`)}</div>
      <p>Mengurangkan diameter separuh menjadikan luas satu perempat, jadi air mesti bergerak empat kali lebih laju. Kadar aliran jisim ialah ρ<i>Q</i> = ${f(M.nozMdot(), 1)} kg/s, melalui setiap keratan.</p>
      <p>Perhatikan titik-titik itu: setiap hirisan air di antara dua titik mengandungi isi padu yang sama, jadi hirisan itu memanjang apabila memasuki hujung yang sempit. Itulah sebabnya ibu jari di atas hos membuat air memancut.</p>`,
    cam: cam('continuity', 1.25, { dy: 0.9, el: 10, az: -14 }), lit: 'nozzle', look: {}, scene: 'continuity',
    fig: "Air melalui muncung",
  },
  {
    kicker: '4.3', title: "Persamaan Bernoulli", sub: "tekanan, laju dan ketinggian, saling bertukar",
    body: `
      <p class="lede">Gunakan hukum kedua Newton pada zarah yang bergerak sepanjang garis arus, tanpa geseran: satu-satunya daya ialah tekanan dan berat. Kamirkan sepanjang garis arus, dan untuk aliran mantap tak boleh mampat,</p>
      <div class="eq">${tex(String.raw`p + \tfrac12\rho V^2 + \gamma z = \text{constant}`)}</div>
      <p>sepanjang garis arus. Dibahagi dengan γ, setiap sebutan ialah ketinggian, satu <b>turus</b>: turus tekanan <i>p</i>/γ, turus halaju <i>V</i>²/2<i>g</i> dan ketinggian <i>z</i>. Hasil tambahnya, turus jumlah, kekal sama.</p>
      <p>Paip menyempit daripada ${f(B.D1 * 100, 0)} cm kepada ${f(B.D2 * 100, 0)} cm sambil menaik ${B.z2} m. Pada 1, <i>p</i> = ${kPa(B.p1, 0)} dan <i>V</i> = ${B.V1} m/s; keselanjaran memberikan <i>V</i><sub>2</sub> = ${f(M.bernV2(), 0)} m/s, dan Bernoulli memberikan</p>
      <div class="eq">${tex(String.raw`p_2 = p_1 + \tfrac12\rho\,(V_1^2 - V_2^2) - \gamma\,\Delta z`)}</div>
      <p>yang bernilai ${kPa(M.bernP2(), 1)}. Dalam turus:</p>
      ${rows(['', 'z', 'p/γ', 'V²/2g', 'total'], [[1, 0, B.p1, B.V1], [2, B.z2, M.bernP2(), M.bernV2()]].map(([i, z, p, V]) => [`station ${i}`, `${f(z, 2)} m`, `${f(p / M.GAMMA, 2)} m`, `${f(V * V / (2 * M.G), 2)} m`, `${f(M.head(p, V, z), 2)} m`]))}
      <p>Daripada ${f((B.p1 - M.bernP2()) / 1000, 1)} kPa tekanan yang jatuh, ${f(M.GAMMA * B.z2 / 1000, 1)} kPa membayar untuk kenaikan dan ${f(M.RHO * (M.bernV2() ** 2 - B.V1 ** 2) / 2000, 1)} kPa untuk laju. Bernoulli hanya sebaik andaiannya: mantap, tak boleh mampat, tanpa geseran, sepanjang satu garis arus.</p>`,
    cam: cam('bernoulli', 2.1, { dx: 0.2, dy: 2.0, el: 6, az: -14 }), lit: 'heads', look: {}, scene: 'bernoulli',
    fig: "Paip yang menyempit sambil menaik",
  },
  {
    kicker: '4.4', title: "Tekanan statik, dinamik dan genangan", sub: "mengukur laju dengan tiub",
    body: `
      <p class="lede">Apabila garis arus bertemu hidung sesuatu jasad, bendalir berhenti. Bernoulli antara satu titik di hulu dan titik genangan itu, pada ketinggian yang sama, memberikan</p>
      <div class="eq">${tex(String.raw`\underbrace{p_3}_{\text{stagnation}} = \underbrace{p}_{\text{static}} + \underbrace{\tfrac12\rho V^2}_{\text{dynamic}}`)}</div>
      <p><b>Tiub Pitot-statik</b> mengukur kedua-duanya: lubang 3 pada hidungnya menghadap aliran dan merasai tekanan genangan; lubang 4 di sisinya selari dengan aliran dan merasai tekanan statik. Perbezaannya memberikan laju:</p>
      <div class="eq">${tex(String.raw`V = \sqrt{\frac{2(p_3 - p_4)}{\rho}}`)}</div>
      <p>Dalam udara pada ${M.PITOT.V} m/s (ρ = ${M.RHO_AIR} kg/m³), ½ρ<i>V</i>² = ${f(M.dynP(M.PITOT.V), 0)} Pa, yang menaikkan manometer air ${f(M.manoH(M.PITOT.V) * 1000, 1)} mm. Bacaan itu berubah mengikut <i>V</i>²: pada ${f(M.PITOT.V / 2, 1)} m/s ia setinggi satu perempat. Setiap pesawat penumpang membawa tiub Pitot untuk laju udaranya.</p>
      ${rows(['airspeed', '½ρV²', "turus air"], [10, 20, 30].map(v => [`${v} m/s`, `${f(M.dynP(v), 0)} Pa`, `${f(M.manoH(v) * 1000, 1)} mm`]))}`,
    cam: cam('pitot', 1.15, { dx: 0.1, dy: 1.45, el: 6, az: -14 }), lit: 'pitot', look: {}, scene: 'pitot',
    fig: "Tiub Pitot-statik dalam aliran udara",
  },
  {
    kicker: '4.5', title: "Pancutan bebas", sub: "Torricelli dan vena contracta",
    body: `
      <p class="lede">Air meninggalkan tangki melalui lubang kecil, ${J.h} m di bawah permukaan: ambil garis arus dari permukaan (pegun, atmosfera) ke pancutan (atmosfera). Tekanan tersingkir dan ketinggian menjadi laju:</p>
      <div class="eq">${tex(String.raw`V = \sqrt{2gh} = ${f(M.jetV(), 2)}\ \text{m/s}`)}</div>
      <p>iaitu laju batu yang dijatuhkan dari ketinggian yang sama (Torricelli, 1643). Setelah keluar, pancutan berada pada tekanan atmosfera di mana-mana, jadi setiap titisan ialah satu projektil. Dari ketinggian ${J.yh} m ia jatuh selama ${f(M.jetFlight(), 3)} s dan mendarat ${f(M.jetRange(), 2)} m jauhnya: 2√(<i>hy</i>).</p>
      <p>Kadar aliran bukan sekadar luas lubang darab <i>V</i>. Garis arus tidak boleh membelok tajam pada lubang bertepi tajam, jadi pancutan terus menyempit sedikit di luarnya, hingga ke <b>vena contracta</b>, kira-kira ${f(J.Cc * 100, 0)}% daripada luas lubang. Dengan <i>A</i>√(2<i>gh</i>) = ${f(M.jetQideal() * 1000, 2)} L/s dan <i>C<sub>c</sub></i> = ${J.Cc},</p>
      <div class="eq">${tex(String.raw`Q = C_c\,A\sqrt{2gh} = ${f(M.jetQ() * 1000, 2)}\ \text{L/s}`)}</div>`,
    cam: cam('jet', 1.9, { dx: 0.9, dy: 1.5, el: 6, az: -10 }), lit: 'jet', look: {}, scene: 'jet',
    fig: "Pancutan dari tangki",
  },
  {
    kicker: '4.6', title: "Meter aliran", sub: "meter Venturi",
    body: `
      <p class="lede">Picit paip dengan licin hingga ke leher dan buka semula. Air bertambah laju di leher, jadi tekanannya jatuh. Ukur kejatuhan itu, dan keselanjaran serta Bernoulli memberikan kadar aliran, dengan β = <i>D</i><sub>2</sub>/<i>D</i><sub>1</sub>:</p>
      <div class="eq">${tex(String.raw`Q = A_2\sqrt{\frac{2(p_1 - p_2)}{\rho\,(1 - \beta^4)}}`)}</div>
      <p>Meter ini berubah daripada ${f(M.VEN.D1 * 100, 0)} cm kepada leher ${f(M.VEN.D2 * 100, 1)} cm (β = ${f(M.beta(), 1)}). Kejatuhan ${kPa(M.VEN.dp, 0)} bermakna</p>
      <div class="eq">${tex(String.raw`V_2 = \sqrt{\frac{2(${big(M.VEN.dp)})}{${M.RHO}(${f(1 - M.beta() ** 4, 4)})}} = ${f(M.venQ() / M.area(M.VEN.D2), 2)}\ \text{m/s}`)}</div>
      <p>di leher, jadi <i>Q</i> = <i>A</i><sub>2</sub><i>V</i><sub>2</sub> = ${f(M.venQ() * 1000, 1)} L/s. Tiub-U merkuri merentasi meter menunjukkan kejatuhan itu sebagai Δ<i>h</i> = (<i>p</i><sub>1</sub> − <i>p</i><sub>2</sub>)/[γ(SG<sub>Hg</sub> − 1)] = ${f(M.venHg(M.VEN.dp) * 1000, 0)} mm. Kejatuhan tekanan berubah mengikut <i>Q</i>², jadi separuh aliran membaca satu perempat kejatuhan.</p>
      <p>Meter sebenar membaca sedikit lebih tinggi, kerana geseran diabaikan; pekali discas hampir 0.98 membetulkannya. Pembesar yang licin selepas leher memulihkan kebanyakan tekanan, itulah sebabnya Venturi membazirkan jauh lebih sedikit tenaga berbanding plat orifis biasa.</p>`,
    cam: cam('venturi', 1.4, { dy: 1.05, el: 8, az: -12 }), lit: 'venturi', look: {}, scene: 'venturi',
    fig: "Meter Venturi dengan tiub-U merkuri",
  },
  {
    kicker: '4.7', title: "Garis gred tenaga dan hidraulik", sub: "Bernoulli dilukis sebagai gambar",
    body: `
      <p class="lede">Plotkan turus jumlah sepanjang paip dan anda mendapat <b>garis gred tenaga</b> (EGL). Tinggalkan turus halaju dan anda mendapat <b>garis gred hidraulik</b> (HGL): ketinggian yang akan dicapai air dalam tiub yang disambung ke paip.</p>
      <div class="eq">${tex(String.raw`\text{EGL} = \frac p\gamma + \frac{V^2}{2g} + z`)}</div>
      <div class="eq">${tex(String.raw`\text{HGL} = \frac p\gamma + z`)}</div>
      <p>Tanpa geseran EGL rata pada permukaan takungan, ${E.H} m. Muncung ${f(E.H - E.z, 0)} m di bawahnya menentukan laju: <i>V</i><sub>jet</sub> = √(2<i>g</i>·${f(E.H - E.z, 0)}) = ${f(M.eglVexit(), 2)} m/s, jadi dalam paip ${f(E.D * 100, 0)} cm <i>V</i> = ${f(M.eglVpipe(), 2)} m/s dan</p>
      <div class="eq">${tex(String.raw`\text{HGL} = ${E.H} - \frac{${f(M.eglVpipe(), 3)}^2}{2(9.81)} = ${f(M.hglPipe(), 2)}\ \text{m}`)}</div>
      <p>Tiub di sepanjang paip semuanya terisi hingga garis itu. Pada keluaran muncung tekanan ialah atmosfera, jadi HGL jatuh ke pancutan itu sendiri.</p>
      <p>Apabila paip naik melepasi HGL, tekanan di dalamnya di bawah atmosfera. Naik cukup tinggi dan ia mencapai tekanan wap (${f(M.PV / 1000, 2)} kPa pada 20 °C): air mendidih, iaitu <b>kavitasi</b>. Di sini ia memerlukan bonggol ${f(M.liftLimit(), 1)} m di atas datum, ${f(M.liftLimit() - M.hglPipe(), 1)} m di atas HGL. Bab 6 menambah geseran, yang mencondongkan kedua-dua garis ke bawah.</p>`,
    cam: cam('egl', 1.9, { dx: -0.2, dy: 1.4, el: 6, az: -12 }), lit: 'lines', look: {}, scene: 'egl',
    fig: "Takungan yang mengalir melalui muncung",
  },
];

export const PLATES = {
  flow: { text: "Garis arus bagi u = kx, v = −ky: hiperbola xy = C. Apabila ia berhimpun, aliran laju; berhampiran titik genangan ia merenggang dan aliran memperlahan.", facts: () => [['k', `${M.K} s⁻¹`], ["laju pada (2, 1)", `${f(Math.hypot(...M.vel(2, 1)), 3)} m/s`], ["laju pada (0, 0)", "0 (genangan)"]] },
  vfield: { text: "Anak panah pada setiap titik medan: arahnya ialah arah halaju, panjangnya ialah laju. Medan itu, bukan mana-mana satu zarah, ialah perihalannya.", facts: () => [['u', 'kx'], ['v', '−ky'], ['speed', "k√(x² + y²)"]] },
  particle: { text: "Halaju (biru) dan pecutan (merah) zarah itu. Lintasannya ialah garis arus, kerana aliran itu mantap.", facts: s => { const [x, y] = M.path(M.P41.x0, M.P41.y0, M.p41t(ph('accel', s))); return [['position', `(${f(x, 2)}, ${f(y, 2)})`], ['speed', `${f(Math.hypot(...M.vel(x, y)), 3)} m/s`], ['acceleration', `${f(Math.hypot(...M.accelAt(x, y)), 3)} m/s²`]]; } },
  probe: { text: "Satu titik tetap dalam medan. Apa yang melaluinya berubah zarah demi zarah, tetapi bacaan halajunya tidak pernah berubah: ∂V/∂t = 0.", facts: () => [['velocity', `(${f(M.vel(2, 1)[0], 2)}, ${f(M.vel(2, 1)[1], 2)}) m/s`], ['∂V/∂t', '0'], ["a bagi apa yang melalui", `${f(Math.hypot(...M.accelAt(2, 1)), 3)} m/s²`]] },
  nozzle: { text: "Isi padu yang sama setiap saat melalui setiap keratan, jadi laju berubah mengikut 1/D². Rajah dilukis 6 kali saiz sebenar.", facts: () => [['Q', `${f(M.nozQ() * 1000, 2)} L/s`], ['V₁', `${f(N.V1, 1)} m/s`], ['V₂', `${f(M.nozV2(), 1)} m/s`], ['ṁ', `${f(M.nozMdot(), 2)} kg/s`]] },
  bpipe: { text: "Paip menaik 3 m (dilukis sebenar) manakala diameternya (dilukis 3 kali) menjadi separuh. Laju naik 4 kali; tekanan jatuh untuk membayar kedua-duanya.", facts: () => [['V₁', `${B.V1} m/s`], ['V₂', `${f(M.bernV2(), 1)} m/s`], ['p₁', kPa(B.p1, 0)], ['p₂', kPa(M.bernP2(), 1)]] },
  heads: { text: "Setiap palang menyusun ketinggian (gelap), turus tekanan (kertas) dan turus halaju (biru). Palang itu berbeza, tetapi puncaknya terletak pada satu garis merah.", facts: () => [["turus jumlah pada 1", `${f(M.head(B.p1, B.V1, 0), 2)} m`], ["turus jumlah pada 2", `${f(M.head(M.bernP2(), M.bernV2(), B.z2), 2)} m`], ["V²/2g pada 2", `${f(M.bernV2() ** 2 / (2 * M.G), 2)} m`]] },
  pitot: { text: "Udara berhenti pada hidung (merah): tekanannya ialah tekanan statik tambah ½ρV². Lubang sisi melihat udara menggelongsor lalu, pada tekanan statik.", facts: s => { const V = M.pitotSpeedAt(ph('pitot', s)); return [['airspeed', `${f(V, 1)} m/s`], ['½ρV²', `${f(M.dynP(V), 0)} Pa`], ["ρ udara", `${M.RHO_AIR} kg/m³`]]; } },
  pmano: { text: "Manometer disambung ke lubang 3 dan 4. Airnya berdiri h lebih tinggi pada sisi statik, dengan γh = p₃ − p₄. Turus itu dilukis 5 kali.", facts: s => { const V = M.pitotSpeedAt(ph('pitot', s)); return [["p₃ − p₄", `${f(M.dynP(V), 0)} Pa`], ['h', `${f(M.manoH(V) * 1000, 1)} mm`], ["V = √(2Δp/ρ)", `${f(M.speedFromDp(M.dynP(V)), 1)} m/s`]]; } },
  tankj: { text: "Permukaan itu pegun dan berada pada tekanan atmosfera. Turus jumlahnya, h di atas lubang, semuanya bertukar menjadi laju pada lubang.", facts: () => [["turus h", `${J.h} m`], ['hole', `${f(J.d * 100, 0)} cm`], ["ketinggian lubang", `${J.yh} m`]] },
  jet: { text: "Pancutan bebas: tekanan atmosfera di dalam dan di luar, jadi graviti sahaja bertindak pada setiap titisan dan pancutan itu ialah parabola.", facts: () => [['V', `${f(M.jetV(), 2)} m/s`], ["masa penerbangan", `${f(M.jetFlight(), 3)} s`], ['range', `${f(M.jetRange(), 2)} m`], ["Q (C_c = 0.61)", `${f(M.jetQ() * 1000, 2)} L/s`]] },
  venturi: { text: "Penguncupan licin ke leher dan pengembangan perlahan semula. Aliran bertambah laju 4 kali di leher (β = 0.5); tekanan di situ jatuh.", facts: s => { const Q = M.venQAt(ph('venturi', s)); return [['Q', `${f(Q * 1000, 1)} L/s`], ['V₁', `${f(Q / M.area(M.VEN.D1), 2)} m/s`], ['V₂', `${f(Q / M.area(M.VEN.D2), 2)} m/s`], ["p₁ − p₂", kPa(M.venDp(Q), 1)]]; } },
  vmano: { text: "Merkuri (gelap) di bawah air: kaki di leher berdiri lebih tinggi, kerana tekanan leher lebih rendah. Ketinggiannya dilukis 3 kali.", facts: s => { const Q = M.venQAt(ph('venturi', s)); return [["p₁ − p₂", kPa(M.venDp(Q), 1)], ["Δh merkuri", `${f(M.venHg(M.venDp(Q)) * 1000, 0)} mm`], ["SG merkuri", f(M.RHO_HG / M.RHO, 2)]]; } },
  epipe: { text: `Paip ${f(E.D * 100, 0)} cm berakhir dengan muncung ${f(E.d * 100, 0)} cm. Tiub yang disambung kepadanya ialah piezometer: setiap satu terisi hingga turus tekanan paip.`, facts: () => [["V dalam paip", `${f(M.eglVpipe(), 2)} m/s`], ["V pada muncung", `${f(M.eglVexit(), 2)} m/s`], ['Q', `${f(M.eglQ() * 1000, 1)} L/s`]] },
  lines: { text: "EGL (merah) ialah turus jumlah; HGL (biru) terletak V²/2g di bawahnya. Apabila paip bertambah laju, jurang di antara keduanya membesar.", facts: () => [['EGL', `${E.H} m`], ["HGL dalam paip", `${f(M.hglPipe(), 2)} m`], ["turus tekanan dalam paip", `${f(M.hglPipe() - E.z, 2)} m`], ["kavitasi di atas", `${f(M.liftLimit(), 1)} m`]] },
};

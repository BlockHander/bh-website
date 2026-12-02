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
    kicker: "Bab 4", title: "Medan aliran dan Bernoulli ", sub: "fluida yang bergerak ",
    body: `
      <p class="lede">Fluida yang bergerak bukanlah satu benda dengan satu kecepatan. Setiap titik di dalamnya punya kecepatannya sendiri, sehingga mekanika fluida menggambarkan aliran sebagai <b>medan kecepatan</b>: sebuah kecepatan di setiap titik dan setiap saat.</p>
      <div class="eq">${tex(String.raw`\mathbf V(x, y, z, t) = u\,\hat{\mathbf i} + v\,\hat{\mathbf j} + w\,\hat{\mathbf k}`)}</div>
      <p>Gambar ini menunjukkan air yang mengalir lurus ke arah dinding lalu berbelok ke samping: <i>u</i> = <i>kx</i>, <i>v</i> = −<i>ky</i>, dengan <i>k</i> = ${M.K} s⁻¹. Di titik asal kecepatannya nol, yaitu <b>titik stagnasi</b>. Tidak ada yang bergantung pada waktu, sehingga aliran ini <b>tunak</b>.</p>
      <p><b>Garis arus</b> adalah garis yang di setiap titiknya menyinggung kecepatan. Sepanjang garis arus, d<i>y</i>/d<i>x</i> = <i>v</i>/<i>u</i> = −<i>y</i>/<i>x</i>, yang jika diintegralkan menjadi</p>
      <div class="eq">${tex(String.raw`xy = \text{constant}`)}</div>
      <p>sebuah keluarga hiperbola. Pada aliran tunak, garis arus juga merupakan lintasan yang diikuti partikel: titik-titik biru menyusurinya, melambat di dekat dinding, lalu melaju ke samping.</p> `,
    cam: cam('field', 2.2, { dy: 2.1, el: 4, az: -6 }), lit: 'flow', look: {}, scene: 'field',
    fig: "Aliran menuju dinding ",
  },
  {
    kicker: '4.1', title: "Mengikuti sebuah partikel ", sub: "Pandangan Lagrange dan Euler ",
    body: `
      <p class="lede">Ada dua cara mengamati aliran. Ikuti satu partikel dan catat apa yang terjadi padanya (pandangan <b>Lagrange</b>), atau berdiri di satu titik dan catat apa yang lewat (pandangan <b>Euler</b>). Mekanika fluida sebagian besar memakai yang kedua, karena medanlah yang dapat diukur.</p>
      <p>Probe di (2, 1) membaca kecepatan yang sama selamanya: aliran itu tunak. Namun partikel yang dilepas di (${M.P41.x0}, ${M.P41.y0}) melambat dari ${f(Math.hypot(...M.vel(M.P41.x0, M.P41.y0)), 2)} m/s, berbelok, lalu mempercepat. Ia dipercepat karena <i>berpindah</i> ke tempat yang kecepatannya berbeda. Percepatan sebuah partikel adalah <b>turunan material</b> dari medan itu:</p>
      <div class="eq">${tex(String.raw`\mathbf a = \underbrace{\frac{\partial \mathbf V}{\partial t}}_{\text{local}} + \underbrace{u\frac{\partial \mathbf V}{\partial x} + v\frac{\partial \mathbf V}{\partial y} + w\frac{\partial \mathbf V}{\partial z}}_{\text{convective}}`)}</div>
      <p>Di sini bagian lokalnya nol dan bagian konvektifnya tidak:</p>
      <div class="eq">${tex(String.raw`a_x = u\frac{\partial u}{\partial x} = k^2x`)}</div>
      <div class="eq">${tex(String.raw`a_y = v\frac{\partial v}{\partial y} = k^2y`)}</div>
      <p>Di probe, |<b>a</b>| = <i>k</i>²√5 = ${f(Math.hypot(...M.accelAt(2, 1)), 3)} m/s². Aliran tunak tidak berarti aliran tanpa percepatan.</p> `,
    cam: cam('accel', 1.9, { dx: 0.2, dy: 2.1, el: 4, az: -8 }), lit: 'particle', look: {}, scene: 'accel',
    fig: "Satu partikel dan sebuah probe ",
  },
  {
    kicker: '4.2', title: "Kekekalan massa ", sub: "yang masuk akan keluar",
    body: `
      <p class="lede">Massa tidak tercipta maupun musnah, sehingga pada aliran tunak dalam pipa, massa yang melewati setiap penampang tiap detik adalah sama. Untuk zat cair, yang massa jenisnya tidak berubah, laju volumenya juga sama:</p>
      <div class="eq">${tex(String.raw`\dot m = \rho A_1V_1 = \rho A_2V_2`)}</div>
      <div class="eq">${tex(String.raw`Q = A_1V_1 = A_2V_2`)}</div>
      <p>dengan <i>V</i> adalah kecepatan rata-rata pada penampang. Air memasuki nosel dengan kelajuan ${f(N.V1, 0)} m/s melalui pipa berdiameter ${f(N.D1 * 100, 0)} cm:</p>
      <div class="eq">${tex(String.raw`Q = \tfrac{\pi}{4}(${N.D1})^2(${f(N.V1, 0)}) = ${f(M.nozQ() * 1000, 2)}\ \text{L/s}`)}</div>
      <div class="eq">${tex(String.raw`V_2 = V_1\left(\frac{D_1}{D_2}\right)^2 = ${f(M.nozV2(), 0)}\ \text{m/s}`)}</div>
      <p>Diameter yang dibagi dua membuat luas menjadi seperempatnya, sehingga air harus melaju empat kali lebih cepat. Laju aliran massa adalah ρ<i>Q</i> = ${f(M.nozMdot(), 1)} kg/s, pada setiap penampang.</p>
      <p>Perhatikan titik-titik itu: setiap irisan air di antara dua titik memuat volume yang sama, sehingga irisan itu memanjang saat memasuki ujung yang sempit. Itulah sebabnya ibu jari di atas selang membuat air menyembur.</p> `,
    cam: cam('continuity', 1.25, { dy: 0.9, el: 10, az: -14 }), lit: 'nozzle', look: {}, scene: 'continuity',
    fig: "Air melalui nosel ",
  },
  {
    kicker: '4.3', title: "Persamaan Bernoulli ", sub: "tekanan, kelajuan, dan ketinggian saling bertukar ",
    body: `
      <p class="lede">Terapkan hukum kedua Newton pada partikel yang bergerak sepanjang garis arus, tanpa gesekan: satu-satunya gaya adalah tekanan dan berat. Integralkan sepanjang garis arus, dan untuk aliran tunak tak termampatkan,</p>
      <div class="eq">${tex(String.raw`p + \tfrac12\rho V^2 + \gamma z = \text{constant}`)}</div>
      <p>sepanjang garis arus. Dibagi dengan γ, setiap suku menjadi sebuah tinggi, yaitu <b>tinggi tekan</b> (head): tinggi tekanan <i>p</i>/γ, tinggi kecepatan <i>V</i>²/2<i>g</i>, dan ketinggian <i>z</i>. Jumlahnya, tinggi tekan total, tetap sama.</p>
      <p>Pipa menyempit dari ${f(B.D1 * 100, 0)} cm menjadi ${f(B.D2 * 100, 0)} cm sambil naik ${B.z2} m. Di titik 1, <i>p</i> = ${kPa(B.p1, 0)} dan <i>V</i> = ${B.V1} m/s; kontinuitas memberikan <i>V</i><sub>2</sub> = ${f(M.bernV2(), 0)} m/s, dan Bernoulli memberikan</p>
      <div class="eq">${tex(String.raw`p_2 = p_1 + \tfrac12\rho\,(V_1^2 - V_2^2) - \gamma\,\Delta z`)}</div>
      <p>yang bernilai ${kPa(M.bernP2(), 1)}. Dalam tinggi tekan:</p>
      ${rows(['', 'z', 'p/γ', 'V²/2g', 'total'], [[1, 0, B.p1, B.V1], [2, B.z2, M.bernP2(), M.bernV2()]].map(([i, z, p, V]) => [`station ${i}`, `${f(z, 2)} m`, `${f(p / M.GAMMA, 2)} m`, `${f(V * V / (2 * M.G), 2)} m`, `${f(M.head(p, V, z), 2)} m`]))}
      <p>Dari penurunan tekanan sebesar ${f((B.p1 - M.bernP2()) / 1000, 1)} kPa, ${f(M.GAMMA * B.z2 / 1000, 1)} kPa membayar kenaikan ketinggian dan ${f(M.RHO * (M.bernV2() ** 2 - B.V1 ** 2) / 2000, 1)} kPa membayar kelajuan. Bernoulli hanya sebaik asumsinya: tunak, tak termampatkan, tanpa gesekan, sepanjang satu garis arus.</p> `,
    cam: cam('bernoulli', 2.1, { dx: 0.2, dy: 2.0, el: 6, az: -14 }), lit: 'heads', look: {}, scene: 'bernoulli',
    fig: "Pipa yang menyempit sambil naik ",
  },
  {
    kicker: '4.4', title: "Tekanan statis, dinamis, dan stagnasi ", sub: "mengukur kelajuan dengan sebuah tabung ",
    body: `
      <p class="lede">Di tempat garis arus bertemu ujung depan sebuah benda, fluida berhenti. Bernoulli antara sebuah titik di hulu dan titik stagnasi itu, pada ketinggian yang sama, memberikan</p>
      <div class="eq">${tex(String.raw`\underbrace{p_3}_{\text{stagnation}} = \underbrace{p}_{\text{static}} + \underbrace{\tfrac12\rho V^2}_{\text{dynamic}}`)}</div>
      <p><b>Tabung Pitot statis</b> mengukur keduanya: lubang 3 di ujungnya menghadap aliran dan merasakan tekanan stagnasi; lubang-lubang 4 di sisinya sejajar aliran dan merasakan tekanan statis. Selisihnya memberikan kelajuan:</p>
      <div class="eq">${tex(String.raw`V = \sqrt{\frac{2(p_3 - p_4)}{\rho}}`)}</div>
      <p>Pada udara dengan kelajuan ${M.PITOT.V} m/s (ρ = ${M.RHO_AIR} kg/m³), ½ρ<i>V</i>² = ${f(M.dynP(M.PITOT.V), 0)} Pa, yang menaikkan manometer air setinggi ${f(M.manoH(M.PITOT.V) * 1000, 1)} mm. Pembacaannya sebanding dengan <i>V</i>²: pada ${f(M.PITOT.V / 2, 1)} m/s tingginya seperempatnya. Setiap pesawat penumpang membawa tabung Pitot untuk mengukur kelajuan udaranya.</p>
      ${rows(['airspeed', '½ρV²', "kolom air "], [10, 20, 30].map(v => [`${v} m/s`, `${f(M.dynP(v), 0)} Pa `, `${f(M.manoH(v) * 1000, 1)} mm`]))} `,
    cam: cam('pitot', 1.15, { dx: 0.1, dy: 1.45, el: 6, az: -14 }), lit: 'pitot', look: {}, scene: 'pitot',
    fig: "Tabung Pitot statis dalam aliran udara ",
  },
  {
    kicker: '4.5', title: "Pancaran bebas ", sub: "Torricelli dan vena contracta ",
    body: `
      <p class="lede">Air keluar dari tangki melalui lubang kecil, ${J.h} m di bawah permukaan: ambil garis arus dari permukaan (diam, tekanan atmosfer) ke pancaran (tekanan atmosfer). Tekanan hilang dan ketinggian menjadi kelajuan:</p>
      <div class="eq">${tex(String.raw`V = \sqrt{2gh} = ${f(M.jetV(), 2)}\ \text{m/s}`)}</div>
      <p>yaitu kelajuan batu yang dijatuhkan dari ketinggian yang sama (Torricelli, 1643). Setelah keluar, pancaran bertekanan atmosfer di mana-mana, sehingga setiap tetesnya adalah sebuah proyektil. Dari ketinggian ${J.yh} m, tetes itu jatuh selama ${f(M.jetFlight(), 3)} s dan mendarat sejauh ${f(M.jetRange(), 2)} m: 2√(<i>hy</i>).</p>
      <p>Laju aliran tidak sekadar luas lubang dikali <i>V</i>. Garis arus tidak dapat berbelok tajam pada lubang bertepi tajam, sehingga pancaran terus menyempit tepat di luarnya, sampai <b>vena contracta</b>, sekitar ${f(J.Cc * 100, 0)}% dari luas lubang. Dengan <i>A</i>√(2<i>gh</i>) = ${f(M.jetQideal() * 1000, 2)} L/s dan <i>C<sub>c</sub></i> = ${J.Cc},</p>
      <div class="eq">${tex(String.raw`Q = C_c\,A\sqrt{2gh} = ${f(M.jetQ() * 1000, 2)}\ \text{L/s}`)}</div> `,
    cam: cam('jet', 1.9, { dx: 0.9, dy: 1.5, el: 6, az: -10 }), lit: 'jet', look: {}, scene: 'jet',
    fig: "Pancaran dari tangki ",
  },
  {
    kicker: '4.6', title: "Alat ukur aliran ", sub: "venturimeter ",
    body: `
      <p class="lede">Persempit pipa secara halus menjadi leher, lalu lebarkan lagi. Air melaju di leher, sehingga tekanannya turun. Ukur penurunannya, dan kontinuitas ditambah Bernoulli memberikan laju aliran, dengan β = <i>D</i><sub>2</sub>/<i>D</i><sub>1</sub>:</p>
      <div class="eq">${tex(String.raw`Q = A_2\sqrt{\frac{2(p_1 - p_2)}{\rho\,(1 - \beta^4)}}`)}</div>
      <p>Alat ukur ini berubah dari ${f(M.VEN.D1 * 100, 0)} cm menjadi leher ${f(M.VEN.D2 * 100, 1)} cm (β = ${f(M.beta(), 1)}). Penurunan sebesar ${kPa(M.VEN.dp, 0)} berarti</p>
      <div class="eq">${tex(String.raw`V_2 = \sqrt{\frac{2(${big(M.VEN.dp)})}{${M.RHO}(${f(1 - M.beta() ** 4, 4)})}} = ${f(M.venQ() / M.area(M.VEN.D2), 2)}\ \text{m/s}`)}</div>
      <p>di leher, sehingga <i>Q</i> = <i>A</i><sub>2</sub><i>V</i><sub>2</sub> = ${f(M.venQ() * 1000, 1)} L/s. Pipa-U raksa di seberang alat ukur menunjukkan penurunan itu sebagai Δ<i>h</i> = (<i>p</i><sub>1</sub> − <i>p</i><sub>2</sub>)/[γ(SG<sub>Hg</sub> − 1)] = ${f(M.venHg(M.VEN.dp) * 1000, 0)} mm. Penurunan tekanan sebanding dengan <i>Q</i>², sehingga setengah aliran terbaca seperempat penurunan.</p>
      <p>Alat ukur sungguhan membaca sedikit terlalu tinggi, karena gesekan diabaikan; koefisien debit sekitar 0.98 mengoreksinya. Difuser halus setelah leher memulihkan sebagian besar tekanan, itulah sebabnya venturimeter membuang energi jauh lebih sedikit daripada pelat orifis biasa.</p> `,
    cam: cam('venturi', 1.4, { dy: 1.05, el: 8, az: -12 }), lit: 'venturi', look: {}, scene: 'venturi',
    fig: "Venturimeter dengan pipa-U raksa ",
  },
  {
    kicker: '4.7', title: "Garis energi dan garis tinggi tekan hidraulik ", sub: "Bernoulli yang digambar ",
    body: `
      <p class="lede">Gambarkan tinggi tekan total di sepanjang pipa dan Anda mendapatkan <b>garis energi</b> (EGL). Tanpa tinggi kecepatan, Anda mendapatkan <b>garis tinggi tekan hidraulik</b> (HGL): ketinggian yang dicapai air dalam tabung yang disambungkan ke pipa.</p>
      <div class="eq">${tex(String.raw`\text{EGL} = \frac p\gamma + \frac{V^2}{2g} + z`)}</div>
      <div class="eq">${tex(String.raw`\text{HGL} = \frac p\gamma + z`)}</div>
      <p>Tanpa gesekan, EGL datar pada permukaan waduk, ${E.H} m. Nosel yang berada ${f(E.H - E.z, 0)} m di bawahnya menentukan kelajuan: <i>V</i><sub>jet</sub> = √(2<i>g</i>·${f(E.H - E.z, 0)}) = ${f(M.eglVexit(), 2)} m/s, sehingga pada pipa ${f(E.D * 100, 0)} cm <i>V</i> = ${f(M.eglVpipe(), 2)} m/s dan</p>
      <div class="eq">${tex(String.raw`\text{HGL} = ${E.H} - \frac{${f(M.eglVpipe(), 3)}^2}{2(9.81)} = ${f(M.hglPipe(), 2)}\ \text{m}`)}</div>
      <p>Semua tabung di sepanjang pipa terisi sampai garis itu. Pada ujung keluar nosel tekanannya atmosfer, sehingga HGL turun sampai ke pancaran itu sendiri.</p>
      <p>Di tempat pipa naik di atas HGL, tekanan di dalamnya di bawah tekanan atmosfer. Jika cukup tinggi, tekanan mencapai tekanan uap (${f(M.PV / 1000, 2)} kPa pada 20 °C): air mendidih, yaitu <b>kavitasi</b>. Di sini itu membutuhkan punuk setinggi ${f(M.liftLimit(), 1)} m di atas datum, ${f(M.liftLimit() - M.hglPipe(), 1)} m di atas HGL. Bab 6 menambahkan gesekan, yang memiringkan kedua garis itu ke bawah.</p> `,
    cam: cam('egl', 1.9, { dx: -0.2, dy: 1.4, el: 6, az: -12 }), lit: 'lines', look: {}, scene: 'egl',
    fig: "Waduk yang mengalir melalui nosel ",
  },
];

export const PLATES = {
  flow: { text: "Garis arus u = kx, v = −ky: hiperbola xy = C. Di tempat garis-garis itu berdesakan, aliran cepat; di dekat titik stagnasi garis-garis itu merenggang dan aliran melambat. ", facts: () => [['k', `${M.K} s⁻¹`], ["kelajuan di (2, 1) ", `${f(Math.hypot(...M.vel(2, 1)), 3)} m/s`], ["kelajuan di (0, 0) ", "0 (stagnasi) "]] },
  vfield: { text: "Sebuah panah di setiap titik medan: arahnya adalah arah kecepatan, panjangnya adalah kelajuan. Medan, bukan satu partikel mana pun, adalah gambarannya. ", facts: () => [['u', 'kx'], ['v', '−ky'], ['speed', "k√(x² + y²) "]] },
  particle: { text: "Kecepatan partikel (biru) dan percepatannya (merah). Lintasannya adalah garis arus, karena aliran itu tunak. ", facts: s => { const [x, y] = M.path(M.P41.x0, M.P41.y0, M.p41t(ph('accel', s))); return [['position', `(${f(x, 2)}, ${f(y, 2)})`], ['speed', `${f(Math.hypot(...M.vel(x, y)), 3)} m/s`], ['acceleration', `${f(Math.hypot(...M.accelAt(x, y)), 3)} m/s²`]]; } },
  probe: { text: "Titik tetap dalam medan. Apa yang melewatinya berganti dari partikel ke partikel, tetapi bacaan kecepatannya tidak pernah berubah: ∂V/∂t = 0. ", facts: () => [['velocity', `(${f(M.vel(2, 1)[0], 2)}, ${f(M.vel(2, 1)[1], 2)}) m/s `], ['∂V/∂t', '0'], ["a dari yang lewat ", `${f(Math.hypot(...M.accelAt(2, 1)), 3)} m/s²`]] },
  nozzle: { text: "Volume per detik yang sama melalui setiap penampang, sehingga kelajuan sebanding dengan 1/D². Gambar ini digambar 6 kali ukuran sebenarnya. ", facts: () => [['Q', `${f(M.nozQ() * 1000, 2)} L/s`], ['V₁', `${f(N.V1, 1)} m/s`], ['V₂', `${f(M.nozV2(), 1)} m/s`], ['ṁ', `${f(M.nozMdot(), 2)} kg/s`]] },
  bpipe: { text: "Pipa naik 3 m (digambar sebenarnya) sementara diameternya (digambar 3 kali) menjadi setengah. Kelajuan naik 4 kali; tekanan turun untuk membayar keduanya. ", facts: () => [['V₁', `${B.V1} m/s`], ['V₂', `${f(M.bernV2(), 1)} m/s`], ['p₁', kPa(B.p1, 0)], ['p₂', kPa(M.bernP2(), 1)]] },
  heads: { text: "Setiap batang menumpuk ketinggian (gelap), tinggi tekanan (kertas), dan tinggi kecepatan (biru). Batang-batangnya berbeda, tetapi puncaknya berada pada satu garis merah. ", facts: () => [["tinggi tekan total di 1 ", `${f(M.head(B.p1, B.V1, 0), 2)} m`], ["tinggi tekan total di 2 ", `${f(M.head(M.bernP2(), M.bernV2(), B.z2), 2)} m`], ["V²/2g di 2 ", `${f(M.bernV2() ** 2 / (2 * M.G), 2)} m`]] },
  pitot: { text: "Udara berhenti di ujung depan (merah): tekanannya adalah tekanan statis ditambah ½ρV². Lubang-lubang samping merasakan udara yang meluncur lewat, pada tekanan statis. ", facts: s => { const V = M.pitotSpeedAt(ph('pitot', s)); return [['airspeed', `${f(V, 1)} m/s`], ['½ρV²', `${f(M.dynP(V), 0)} Pa `], ["ρ udara ", `${M.RHO_AIR} kg/m³`]]; } },
  pmano: { text: "Manometer dihubungkan ke lubang 3 dan 4. Airnya berdiri h lebih tinggi di sisi statis, dengan γh = p₃ − p₄. Kolomnya digambar 5 kali. ", facts: s => { const V = M.pitotSpeedAt(ph('pitot', s)); return [["p₃ − p₄ ", `${f(M.dynP(V), 0)} Pa `], ['h', `${f(M.manoH(V) * 1000, 1)} mm`], ["V = √(2Δp/ρ) ", `${f(M.speedFromDp(M.dynP(V)), 1)} m/s`]]; } },
  tankj: { text: "Permukaan diam dan bertekanan atmosfer. Seluruh tinggi tekan totalnya, h di atas lubang, berubah menjadi kelajuan di lubang. ", facts: () => [["tinggi tekan h ", `${J.h} m`], ['hole', `${f(J.d * 100, 0)} cm`], ["tinggi lubang ", `${J.yh} m`]] },
  jet: { text: "Pancaran bebas: tekanan atmosfer di dalam dan di luar, sehingga hanya gravitasi yang bekerja pada setiap tetes dan pancaran itu berbentuk parabola. ", facts: () => [['V', `${f(M.jetV(), 2)} m/s`], ["waktu terbang", `${f(M.jetFlight(), 3)} s`], ['range', `${f(M.jetRange(), 2)} m`], ["Q (C_c = 0.61) ", `${f(M.jetQ() * 1000, 2)} L/s`]] },
  venturi: { text: "Penyempitan halus menuju leher dan pelebaran perlahan kembali. Aliran melaju 4 kali di leher (β = 0.5); tekanan di sana turun. ", facts: s => { const Q = M.venQAt(ph('venturi', s)); return [['Q', `${f(Q * 1000, 1)} L/s`], ['V₁', `${f(Q / M.area(M.VEN.D1), 2)} m/s`], ['V₂', `${f(Q / M.area(M.VEN.D2), 2)} m/s`], ["p₁ − p₂ ", kPa(M.venDp(Q), 1)]]; } },
  vmano: { text: "Raksa (gelap) di bawah air: kaki pipa di leher berdiri lebih tinggi, karena tekanan di leher lebih rendah. Tingginya digambar 3 kali. ", facts: s => { const Q = M.venQAt(ph('venturi', s)); return [["p₁ − p₂ ", kPa(M.venDp(Q), 1)], ["Δh raksa ", `${f(M.venHg(M.venDp(Q)) * 1000, 0)} mm`], ["SG raksa ", f(M.RHO_HG / M.RHO, 2)]]; } },
  epipe: { text: `Pipa ${f(E.D * 100, 0)} cm yang berakhir pada nosel ${f(E.d * 100, 0)} cm. Tabung-tabung yang disambungkan ke pipa adalah piezometer: masing-masing terisi sampai tinggi tekanan pipa. `, facts: () => [["V di dalam pipa ", `${f(M.eglVpipe(), 2)} m/s`], ["V di nosel ", `${f(M.eglVexit(), 2)} m/s`], ['Q', `${f(M.eglQ() * 1000, 1)} L/s`]] },
  lines: { text: "EGL (merah) adalah tinggi tekan total; HGL (biru) berada V²/2g di bawahnya. Di tempat pipa mempercepat aliran, jarak di antara keduanya bertambah. ", facts: () => [['EGL', `${E.H} m`], ["HGL di dalam pipa ", `${f(M.hglPipe(), 2)} m`], ["tinggi tekanan di dalam pipa ", `${f(M.hglPipe() - E.z, 2)} m`], ["kavitasi di atas ", `${f(M.liftLimit(), 1)} m`]] },
};

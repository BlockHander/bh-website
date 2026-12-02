// Chapter 6, page by page: dimensionless groups, models, and flow in pipes, laminar and turbulent, with the losses
// an engineer designs around. Text on the left page; on the right, the camera, the one lit thing and the readout.
// Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, sci, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const S = M.SHIP, P = M.POI, T = M.TURB, N = M.MINOR;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Analisis dimensi dan aliran dalam pipa ", sub: "laminar atau turbulen ",
    body: `
      <p class="lede">Pada 1883 Osborne Reynolds mengalirkan air dari sebuah tangki melalui pipa kaca dan memasukkan garis tipis zat warna ke dalamnya. Pada kelajuan rendah, garis itu lurus sepanjang pipa seperti benang. Lebih cepat, garis itu bergoyang. Lebih cepat lagi, garis itu pecah dan seluruh pipa berwarna.</p>
      <p>Ia menemukan bahwa yang menentukannya bukan kelajuan saja, melainkan satu kelompok tak berdimensi, yang kini disebut <b>bilangan Reynolds</b>:</p>
      <div class="eq">${tex(String.raw`\text{Re} = \frac{\rho V D}{\mu} = \frac{VD}{\nu}`)}</div>
      <p>yaitu perbandingan gaya inersia terhadap gaya kental. Dalam pipa bundar aliran biasanya</p>
      <ul>
        <li><b>laminar</b> di bawah Re ≈ ${big(M.DYE.lam)}: lapisan-lapisan halus yang saling meluncur;</li>
        <li><b>transisi</b> dari ${big(M.DYE.lam)} sampai ${big(M.DYE.turb)}: letupan turbulensi yang datang dan pergi;</li>
        <li><b>turbulen</b> di atas Re ≈ ${big(M.DYE.turb)}: pusaran kacau yang mencampur segalanya.</li>
      </ul>
      <p>Untuk air dalam pipa ${f(M.DYE.D * 100, 0)} cm ini, Re = ${big(M.DYE.lam)} pada hanya ${f(M.dyeV(M.DYE.lam) * 100, 1)} cm/s. Hampir semua aliran air dan udara dalam rekayasa bersifat turbulen.</p> `,
    cam: cam('reynolds', 1.7, { dx: -0.3, dy: 0.9, el: 8, az: -16 }), lit: 'dye', look: {}, scene: 'reynolds',
    fig: "Percobaan zat warna Reynolds ",
  },
  {
    kicker: '6.1', title: "Analisis dimensi ", sub: "teorema Pi Buckingham ",
    body: `
      <p class="lede">Penurunan tekanan sepanjang pipa bergantung pada enam hal: diameter <i>D</i>, panjang ℓ, kekasaran dinding ε, kelajuan rata-rata <i>V</i>, serta ρ dan μ fluida. Memetakan Δ<i>p</i> terhadap keenamnya lewat percobaan akan memerlukan jutaan kali percobaan.</p>
      <p><b>Teorema Pi Buckingham</b> mempersingkatnya. Persamaan di antara <i>k</i> variabel yang dibangun dari <i>r</i> dimensi dasar dapat ditulis ulang di antara <i>k</i> − <i>r</i> kelompok tak berdimensi. Di sini <i>k</i> = ${M.PI.vars} (Δ<i>p</i> dan keenam lainnya) dan <i>r</i> = ${M.PI.dims} (massa, panjang, waktu), sehingga ada ${M.piGroups()} kelompok:</p>
      <div class="eq">${tex(String.raw`\frac{\Delta p}{\rho V^2} = \phi\!\left(\frac{\rho V D}{\mu},\ \frac{\ell}{D},\ \frac{\varepsilon}{D}\right)`)}</div>
      ${rows(['variable', 'dimensions'], [["Δp", "M L⁻¹ T⁻² "], ["D, ℓ, ε ", 'L'], ['V', "L T⁻¹ "], ['ρ', "M L⁻³ "], ['μ', "M L⁻¹ T⁻¹ "]])}
      <p>Untuk menemukan sebuah kelompok, pilih <i>r</i> variabel pengulang (di sini ρ, <i>V</i>, <i>D</i>) dan kalikan setiap variabel lain dengan pangkat-pangkatnya sampai semua dimensi saling meniadakan. Δ<i>p</i> menjadi Δ<i>p</i>/ρ<i>V</i>², μ menjadi Re, dan panjang-panjang menjadi rasio. Dan karena Δ<i>p</i> harus bertambah sebanding dengan ℓ dalam pipa panjang, ini menyusut menjadi satu fungsi dari dua kelompok: faktor gesekan <i>f</i>(Re, ε/<i>D</i>), yang dicari pada sisa bab ini.</p> `,
    cam: cam('pi', 1.45, { dy: 1.1, el: 8, az: -14 }), lit: 'vars', look: {}, scene: 'pi',
    fig: "Sebuah pipa dan apa yang memengaruhi Δp ",
  },
  {
    kicker: '6.2', title: "Model dan kesebangunan ", sub: "menguji kapal dalam tangki ",
    body: `
      <p class="lede">Kelompok-kelompok itulah yang memungkinkan uji model. Jika setiap kelompok Pi model sama dengan prototipenya, hasilnya dapat diskalakan dengan tepat: <b>kesebangunan</b> (similitude). Itu memerlukan bentuk yang sama (kesebangunan geometris) dan bilangan tak berdimensi yang sama.</p>
      <p>Pada kapal, gelombang yang dibuatnya paling penting, dan gelombang itu diatur oleh <b>bilangan Froude</b>, perbandingan inersia terhadap gravitasi:</p>
      <div class="eq">${tex(String.raw`\text{Fr} = \frac{V}{\sqrt{g\ell}}`)}</div>
      <p>Kapal ${S.L} m pada ${S.V} m/s memiliki Fr = ${f(M.Fr(S.V, S.L), 3)}. Model 1:${S.scale} sepanjang ${f(M.modelL(), 0)} m menyamainya pada <i>V</i> = ${S.V}/√${S.scale} = ${f(M.modelVFr(), 2)} m/s. Jika digambar berukuran sama, keduanya membuat pola gelombang yang sama: panjang gelombangnya ${f(M.waveL(S.V), 0)} m dan ${f(M.waveL(M.modelVFr()), 1)} m, dengan rasio yang sama, 1:${S.scale}.</p>
      <p>Tetapi bilangan Reynolds tidak cocok: ${sci(M.shipRe(), 1)} untuk kapal, ${sci(M.modelRe(), 1)} untuk model. Menyamakan Re di dalam air memerlukan model pada ${f(M.modelVRe(), 0)} m/s. Keduanya tidak dapat dipenuhi sekaligus, sehingga perancang kapal menyamakan Fr dan mengoreksi hambatan gesekan secara terpisah. Kebanyakan uji model hidup dengan kompromi seperti itu.</p> `,
    cam: cam('model', 1.55, { dy: 0.8, el: 22, az: -22 }), lit: 'shipmodel', look: {}, scene: 'model',
    fig: "Kapal dan modelnya, digambar berukuran sama ",
  },
  {
    kicker: '6.3', title: "Daerah masuk ", sub: "sampai aliran berkembang penuh ",
    body: `
      <p class="lede">Air memasuki pipa dari tangki dengan kelajuan hampir sama di seluruh penampang. Di dinding air harus berhenti (tanpa slip), sehingga <b>lapisan batas</b> fluida yang melambat tumbuh ke dalam dari dinding. Bagian inti mempercepat diri agar <i>Q</i> tetap sama.</p>
      <p>Di tempat lapisan batas bertemu di tengah, profil berhenti berubah: aliran <b>berkembang penuh</b>. Jarak yang diperlukan, <b>panjang masuk</b>, bergantung pada Re:</p>
      <div class="eq">${tex(String.raw`\text{laminar:}\ \ \frac{\ell_e}{D} \approx 0.06\,\text{Re}`)}</div>
      <div class="eq">${tex(String.raw`\text{turbulent:}\ \ \frac{\ell_e}{D} \approx 4.4\,\text{Re}^{1/6}`)}</div>
      ${rows(["Re ", 'flow', "ℓ_e / D "], [[1000, 'laminar'], [2000, 'laminar'], [1e4, 'turbulent'], [1e5, 'turbulent'], [1e6, 'turbulent']].map(([r, k]) => [big(r), k, f(k === 'laminar' ? M.entLam(r) : M.entTurb(r), 0)]))}
      <p>Daerah masuk laminar dapat sepanjang lebih dari seratus diameter. Yang turbulen sepanjang 20 sampai 45 diameter, dan nyaris tidak bertambah dengan Re. Sesudahnya, dalam pipa lurus, profil dan gradien tekanan tetap sama: kasus yang dikerjakan pada halaman-halaman berikutnya.</p> `,
    cam: cam('entrance', 1.5, { dx: -0.1, dy: 1.0, el: 6, az: -10 }), lit: 'profiles', look: {}, scene: 'entrance',
    fig: "Aliran yang berkembang dari jalan masuk pipa ",
  },
  {
    kicker: '6.4', title: "Aliran laminar dalam pipa ", sub: "Hagen–Poiseuille ",
    body: `
      <p class="lede">Pada aliran laminar yang berkembang penuh, setiap lapisan meluncur dengan kelajuan tetapnya sendiri. Seimbangkan tekanan pada silinder fluida dengan geseran pada sisinya, dan profilnya berbentuk parabola:</p>
      <div class="eq">${tex(String.raw`u(r) = 2V\left(1 - \frac{r^2}{R^2}\right)`)}</div>
      <p>Pusat bergerak dengan dua kali kelajuan rata-rata. Pengintegralan memberikan laju aliran, hukum <b>Hagen–Poiseuille</b>, dan bersamanya faktor gesekan:</p>
      <div class="eq">${tex(String.raw`Q = \frac{\pi D^4\,\Delta p}{128\,\mu\,\ell}`)}</div>
      <div class="eq">${tex(String.raw`f = \frac{64}{\text{Re}}`)}</div>
      <p><i>Q</i> sebanding dengan <i>D</i>⁴: bagi dua diameter tabung dan, pada penurunan tekanan yang sama, yang mengalir tinggal seperenam belasnya. Itulah sebabnya arteri yang menyempit sangat berbahaya.</p>
      <p>Oli SAE 30 pada ${P.V} m/s melalui tabung ${f(P.D * 100, 0)} cm sepanjang ${P.L} m: Re = ${f(M.poiRe(), 1)}, laminar. Maka <i>f</i> = 64/Re = ${f(M.poiF(), 3)} dan Δ<i>p</i> = 32μℓ<i>V</i>/<i>D</i>² = ${f(M.poiDp() / 1000, 0)} kPa, atau kehilangan tinggi tekan ${f(M.poiHL(), 1)} m oli.</p> `,
    cam: cam('poiseuille', 1.45, { dy: 1.0, el: 8, az: -16 }), lit: 'sheet', look: {}, scene: 'poiseuille',
    fig: "Aliran laminar dalam tabung ",
  },
  {
    kicker: '6.5', title: "Aliran turbulen dalam pipa ", sub: "persamaan Darcy–Weisbach ",
    body: `
      <p class="lede">Pada aliran turbulen, pusaran membawa fluida cepat ke arah dinding dan fluida lambat menjauhinya. Dirata-ratakan terhadap waktu, profilnya jauh lebih datar daripada parabola, dengan penurunan curam pada lapisan tipis di dinding. Kecocokan yang baik adalah hukum pangkat sepertujuh, <i>u</i> ∝ (1 − <i>r</i>/<i>R</i>)<sup>1/7</sup>, yang kelajuan pusatnya hanya ${f(M.uTurb(0), 2)} <i>V</i>.</p>
      <p>Gradien dinding yang curam berarti geseran tinggi dan kehilangan besar. Apa pun rezim alirannya, kehilangan tinggi tekan dalam pipa lurus ditulis dengan <b>faktor gesekan Darcy</b> <i>f</i>:</p>
      <div class="eq">${tex(String.raw`h_L = f\,\frac{\ell}{D}\,\frac{V^2}{2g}`)}</div>
      <p>Air pada ${T.V} m/s dalam pipa baja komersial ${f(T.D * 100, 0)} cm (ε = ${f(T.eps * 1000, 3)} mm): Re = ${big(M.turbRe(), 0)}, ε/<i>D</i> = ${sci(T.eps / T.D, 1)}, dan persamaan Colebrook (halaman berikutnya) memberikan <i>f</i> = ${f(M.turbF(), 4)}. Sepanjang ${T.L} m,</p>
      <div class="eq">${tex(String.raw`h_L = ${f(M.turbF(), 4)}\cdot\frac{${T.L}}{${T.D}}\cdot\frac{${T.V}^2}{2(9.81)} = ${f(M.turbHL(), 2)}\ \text{m}`)}</div>
      <p>penurunan tekanan sebesar ${f(M.turbDp() / 1000, 1)} kPa. Pada aliran turbulen, <i>h<sub>L</sub></i> bertambah hampir sebagai <i>V</i>²; pada aliran laminar, hanya sebagai <i>V</i>.</p> `,
    cam: cam('turbulent', 1.45, { dy: 1.0, el: 8, az: -16 }), lit: 'tprof', look: {}, scene: 'turbulent',
    fig: "Aliran turbulen dalam pipa ",
  },
  {
    kicker: '6.6', title: "Diagram Moody ", sub: "faktor gesekan dari Re dan kekasaran ",
    body: `
      <p class="lede">Untuk aliran turbulen tidak ada rumus eksak untuk <i>f</i>. Kecocokan baku terhadap percobaan, oleh Colebrook (1939), adalah</p>
      <div class="eq">${tex(String.raw`\frac{1}{\sqrt f} = -2.0\log_{10}\!\left(\frac{\varepsilon/D}{3.7} + \frac{2.51}{\text{Re}\sqrt f}\right)`)}</div>
      <p>Persamaan ini memuat <i>f</i> di kedua ruas, sehingga diselesaikan dengan iterasi, atau dibaca dari grafiknya, yaitu <b>diagram Moody</b> (1944). Rumus Haaland memberikan <i>f</i> secara langsung, dengan galat sekitar 2%: untuk pipa baja pada 6.5 rumus itu memberikan ${f(M.haaland(M.turbRe(), T.eps / T.D), 4)} dibandingkan ${f(M.turbF(), 4)}.</p>
      <p>Diagram itu menunjukkan tiga hal. Pada Re rendah, garis laminar <i>f</i> = 64/Re. Pada aliran turbulen, setiap kurva turun dengan Re, selagi tonjolan dinding terkubur dalam lapisan kental yang tipis. Pada Re tinggi lapisan itu menipis hingga di bawah tonjolan, dan <i>f</i> mendatar menjadi konstanta yang hanya ditentukan oleh ε/<i>D</i>: aliran <b>kasar sepenuhnya</b>.</p>
      ${rows(['pipe', "ε (mm) "], M.ROUGH.map(([n, e]) => [n, f(e * 1000, 4).replace(/0+$/, '').replace(/\.$/, '')]))} `,
    cam: cam('moody', 1.75, { dx: 0.2, dy: 2.0, el: 2, az: -4 }), lit: 'curves', look: {}, scene: 'moody',
    fig: "Diagram Moody ",
  },
  {
    kicker: '6.7', title: "Kehilangan minor ", sub: "jalan masuk, belokan, katup, dan jalan keluar ",
    body: `
      <p class="lede">Setiap sambungan mengaduk aliran dan membuang sebagian energi, ditulis sebagai <b>koefisien kehilangan</b> <i>K</i> kali tinggi kecepatan:</p>
      <div class="eq">${tex(String.raw`h_L = K\,\frac{V^2}{2g}`)}</div>
      ${rows(['fitting', 'K'], N.K.filter(([n], i) => N.K.findIndex(x => x[0] === n) === i).map(([n, k]) => [n, f(k, 2)]))}
      <p>Jalan keluar kehilangan satu tinggi kecepatan penuh: energi kinetik pancaran diaduk habis dalam tangki. Air pada ${N.V} m/s (<i>V</i>²/2<i>g</i> = ${f(M.minorVh(), 3)} m) melalui ${N.L} m pipa baja ${f(N.D * 100, 0)} cm (<i>f</i> = ${f(M.minorF(), 4)}):</p>
      <div class="eq">${tex(String.raw`h_L = \left(f\frac{\ell}{D} + \sum K\right)\frac{V^2}{2g}`)}</div>
      <div class="eq">${tex(String.raw`h_L = (${f(M.minorF() * N.L / N.D, 2)} + ${f(M.minorK(), 2)})(${f(M.minorVh(), 3)}) = ${f(M.minorTotal(), 2)}\ \text{m}`)}</div>
      <p>Sambungan-sambungan itu menghabiskan ${f(M.minorMinor(), 2)} m, ${f(M.minorMinor() / M.minorTotal() * 100, 0)}% dari total. Kehilangan "minor" hanya minor pada pipa panjang; pada lintasan pendek yang penuh sambungan, seperti di dalam gedung, kehilangan itu bisa mendominasi. Agar gravitasi dapat mengalirkan ${f(M.minorQ() * 1000, 1)} L/s di sini, permukaan tangki atas harus ${f(M.minorTotal(), 2)} m di atas permukaan tangki bawah.</p> `,
    cam: cam('minor', 1.7, { dy: 1.2, el: 6, az: -10 }), lit: 'egl6', look: {}, scene: 'minor',
    fig: "Pipa di antara dua tangki ",
  },
];

export const PLATES = {
  glass: { text: "Alat Reynolds: air dari tangki yang tenang ke pipa kaca, kelajuannya diatur oleh katup di hilir. ", facts: () => [['D', `${f(M.DYE.D * 100, 0)} cm`], ["ν (air, 20 °C) ", `${sci(M.NU, 3)} m²/s`]] },
  dye: { text: "Garis zat warna menunjukkan rezim aliran: benang lurus saat laminar, benang bergoyang saat transisi, awan saat turbulen. ", facts: s => { const re = M.dyeRe(ph('reynolds', s)); return [["Re ", big(re, 0)], ['V', `${f(M.dyeV(re) * 100, 1)} cm/s`], ['regime', M.regime(re)]]; } },
  vars: { text: "Semua yang dapat memengaruhi penurunan tekanan: D, ℓ, dan ε pipa; V aliran; ρ dan μ fluida. ", facts: () => [["variabel (dengan Δp) ", `${M.PI.vars}`], ['dimensions', `${M.PI.dims}: M, L, T `], ["Kelompok Pi ", `${M.piGroups()}`]] },
  taps: { text: "Dua piezometer berjarak ℓ: selisih tinggi air keduanya adalah tinggi tekan yang hilang di antara keduanya. ", facts: () => [['Δp/ρV²', "φ(Re, ℓ/D, ε/D) "], ['h_L', "f (ℓ/D) V²/2g "]] },
  ship: { text: `Kapal ukuran penuh, digambar dengan skala 1:${f(S.L / 2.4, 0)}. `, facts: () => [['length', `${S.L} m`], ['speed', `${S.V} m/s`], ["Fr ", f(M.Fr(S.V, S.L), 3)], ["Re ", sci(M.shipRe(), 1)]] },
  shipmodel: { text: "Model, digambar dengan skala 1:2 agar sesuai dengan gambar kapal. Fr sama, gelombang sama; air di sekitarnya juga bergerak √20 kali lebih cepat dalam gambar ini, sehingga filmnya diperlambat √20 kali agar tampak benar. ", facts: () => [['length', `${f(M.modelL(), 0)} m`], ["kelajuan (Fr disamakan) ", `${f(M.modelVFr(), 2)} m/s`], ["Re ", sci(M.modelRe(), 1)], ["kelajuan untuk Re yang sama ", `${f(M.modelVRe(), 0)} m/s`]] },
  epipe: { text: "Pipa yang dialiri dari tangki: aliran masuk dengan profil datar dan berkembang sepanjang pipa. ", facts: () => [["Re ", big(M.ENT.Re)], ['ℓ_e', `${M.entLam(M.ENT.Re)} D`]] },
  bl: { text: "Tepi lapisan batas (merah): di dalamnya hambatan dinding telah memperlambat aliran. Keduanya bertemu pada panjang masuk. ", facts: () => [["ℓ_e/D laminar ", "0.06 Re "], ["ℓ_e/D turbulen ", "4.4 Re^(1/6) "]] },
  profiles: { text: "Profil kecepatan sepanjang pipa (skematis): datar di jalan masuk, lalu lapisan lambat yang tumbuh di dekat dinding, lalu parabola. ", facts: () => [["di jalan masuk ", 'flat'], ["berkembang penuh ", "u_max = 2V "]] },
  lpipe: { text: "Oli SAE 30 dalam tabung 2 cm: cukup kental untuk tetap laminar. ", facts: () => [["Re ", f(M.poiRe(), 1)], ['Q', `${f(M.poiQ() * 1e6, 0)} cm³/s`], ["Δp sepanjang 10 m ", `${f(M.poiDp() / 1000, 0)} kPa`]] },
  lprof: { text: "Parabola: nol di dinding, dua kali rata-rata di pusat. ", facts: s => { const Vm = M.poiVAt(ph('poiseuille', s)); return [['V', `${f(Vm, 2)} m/s`], ['u_max', `${f(2 * Vm, 2)} m/s`]]; } },
  sheet: { text: "Selembar datar zat warna, dibawa oleh profil parabola: pusat melaju ke depan, tepi tetap di tempat. ", facts: () => [["f = 64/Re ", f(M.poiF(), 3)], ['h_L', `${f(M.poiHL(), 1)} m oli `]] },
  tpipe: { text: "Air pada 2 m/s dalam pipa baja komersial 10 cm: jelas turbulen. ", facts: () => [["Re ", big(M.turbRe(), 0)], ['ε/D', sci(T.eps / T.D, 1)], ['f', f(M.turbF(), 4)]] },
  tprof: { text: "Profil turbulen rata-rata waktu (biru), lebih datar daripada parabola laminar (abu-abu) dengan kelajuan rata-rata yang sama. ", facts: () => [["u_max / V (hukum 1/7) ", f(M.uTurb(0), 3)], ["u_max / V (laminar) ", '2']] },
  ghost: { text: "Parabola laminar dengan kelajuan rata-rata yang sama, sebagai pembanding. ", facts: () => [["u_max / V ", '2']] },
  tdye: { text: "Selembar zat warna dalam aliran turbulen: terbawa hampir datar, tepinya dirobek pusaran sehingga compang-camping dan tercampur di seluruh pipa. ", facts: () => [["h_L sepanjang 100 m ", `${f(M.turbHL(), 2)} m`], ["Δp", `${f(M.turbDp() / 1000, 1)} kPa`]] },
  curves: { text: "f terhadap Re (skala log) untuk pipa mulus dan untuk ε/D dari 0.0001 sampai 0.05, dari Colebrook; garis laminar di sebelah kiri. ", facts: () => [["mulus, Re = 10⁵ ", f(M.colebrook(1e5, 0), 4)], ["ε/D = 0.001, Re = 10⁶ ", f(M.colebrook(1e6, 1e-3), 4)], ["ε/D = 0.05, kasar sepenuhnya ", f(M.colebrook(1e8, 0.05), 4)]] },
  point: { text: "Pipa dengan ε/D = 0.001: mula-mula laminar, lalu turbulen, f turun sampai aliran kasar sepenuhnya. ", facts: s => { const re = M.moodyRe(ph('moody', s)); return [["Re ", sci(re, 2)], ['f', f(M.colebrook(re, 1e-3), 4)]]; } },
  tanks: { text: "Selisih antara kedua permukaan adalah tinggi tekan total yang hilang di antara keduanya. ", facts: () => [["Δz ", `${f(M.minorTotal(), 2)} m`], ['Q', `${f(M.minorQ() * 1000, 1)} L/s`]] },
  fittings: { text: "Jalan masuk tajam (K = 0.5), dua belokan (masing-masing 0.3), katup gerbang terbuka (0.15), dan jalan keluar (1.0). ", facts: () => [['ΣK', f(M.minorK(), 2)], ['V²/2g', `${f(M.minorVh(), 3)} m`], ["kehilangan minor ", `${f(M.minorMinor(), 2)} m`]] },
  egl6: { text: "EGL turun bertahap pada setiap sambungan dan miring turun sepanjang pipa karena gesekan (digambar dengan skala 0.6). ", facts: () => [['friction', `${f(M.minorMajor(), 2)} m`], ['fittings', `${f(M.minorMinor(), 2)} m`], ['total', `${f(M.minorTotal(), 2)} m`]] },
};

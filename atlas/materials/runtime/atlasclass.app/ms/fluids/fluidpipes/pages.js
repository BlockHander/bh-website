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
    kicker: "Bab 6", title: "Analisis dimensi dan aliran paip", sub: "lamina atau gelora",
    body: `
      <p class="lede">Pada 1883 Osborne Reynolds mengalirkan air dari tangki melalui paip kaca dan memasukkan jalur nipis pewarna ke dalamnya. Pada laju rendah jalur itu lurus sepanjang paip seperti benang. Lebih laju, ia bergoyang. Lebih laju lagi, ia berpecah dan seluruh paip menjadi berwarna.</p>
      <p>Beliau mendapati bahawa yang menentukannya bukan laju sahaja tetapi satu kumpulan tak berdimensi, yang kini dipanggil <b>nombor Reynolds</b>:</p>
      <div class="eq">${tex(String.raw`\text{Re} = \frac{\rho V D}{\mu} = \frac{VD}{\nu}`)}</div>
      <p>nisbah daya inersia kepada daya likat. Dalam paip bulat aliran biasanya</p>
      <ul>
        <li><b>lamina</b> di bawah Re ≈ ${big(M.DYE.lam)}: lapisan licin yang menggelongsor melepasi satu sama lain;</li>
        <li><b>peralihan</b> dari ${big(M.DYE.lam)} hingga ${big(M.DYE.turb)}: letusan gelora yang datang dan pergi;</li>
        <li><b>gelora</b> di atas Re ≈ ${big(M.DYE.turb)}: pusaran kacau yang mencampurkan segalanya.</li>
      </ul>
      <p>Bagi air dalam paip ${f(M.DYE.D * 100, 0)} cm ini, Re = ${big(M.DYE.lam)} pada hanya ${f(M.dyeV(M.DYE.lam) * 100, 1)} cm/s. Hampir semua aliran air dan udara dalam kejuruteraan ialah gelora.</p>`,
    cam: cam('reynolds', 1.7, { dx: -0.3, dy: 0.9, el: 8, az: -16 }), lit: 'dye', look: {}, scene: 'reynolds',
    fig: "Eksperimen pewarna Reynolds",
  },
  {
    kicker: '6.1', title: "Analisis dimensi", sub: "teorem Pi Buckingham",
    body: `
      <p class="lede">Kejatuhan tekanan sepanjang paip bergantung pada enam perkara: diameter <i>D</i>, panjang ℓ, kekasaran dinding ε, laju min <i>V</i>, serta ρ dan μ bendalir. Memetakan Δ<i>p</i> terhadap kesemua enam melalui eksperimen akan memerlukan berjuta-juta larian.</p>
      <p><b>Teorem Pi Buckingham</b> mengurangkannya. Persamaan antara <i>k</i> pemboleh ubah yang dibina daripada <i>r</i> dimensi asas boleh ditulis semula antara <i>k</i> − <i>r</i> kumpulan tak berdimensi. Di sini <i>k</i> = ${M.PI.vars} (Δ<i>p</i> dan enam yang lain) dan <i>r</i> = ${M.PI.dims} (jisim, panjang, masa), jadi ${M.piGroups()} kumpulan:</p>
      <div class="eq">${tex(String.raw`\frac{\Delta p}{\rho V^2} = \phi\!\left(\frac{\rho V D}{\mu},\ \frac{\ell}{D},\ \frac{\varepsilon}{D}\right)`)}</div>
      ${rows(['variable', 'dimensions'], [["Δp", "M L⁻¹ T⁻²"], ["D, ℓ, ε", 'L'], ['V', "L T⁻¹"], ['ρ', "M L⁻³"], ['μ', "M L⁻¹ T⁻¹"]])}
      <p>Untuk mencari kumpulan, pilih <i>r</i> pemboleh ubah berulang (di sini ρ, <i>V</i>, <i>D</i>) dan darabkan setiap pemboleh ubah lain dengan kuasanya sehingga setiap dimensi terbatal. Δ<i>p</i> menjadi Δ<i>p</i>/ρ<i>V</i>², μ menjadi Re, dan panjang menjadi nisbah. Dan memandangkan Δ<i>p</i> mesti bertambah berkadar dengan ℓ dalam paip yang panjang, ini dikurangkan kepada satu fungsi dua kumpulan: faktor geseran <i>f</i>(Re, ε/<i>D</i>), yang dicari oleh bahagian bab yang lain.</p>`,
    cam: cam('pi', 1.45, { dy: 1.1, el: 8, az: -14 }), lit: 'vars', look: {}, scene: 'pi',
    fig: "Paip dan apa yang Δp bergantung kepadanya",
  },
  {
    kicker: '6.2', title: "Model dan keserupaan", sub: "menguji kapal dalam tangki",
    body: `
      <p class="lede">Kumpulan itulah yang membolehkan ujian model. Jika setiap kumpulan Pi model sama dengan prototaip, keputusannya diskalakan dengan tepat: <b>keserupaan</b>. Itu memerlukan bentuk yang sama (keserupaan geometri) dan nombor tak berdimensi yang sama.</p>
      <p>Bagi kapal, ombak yang dihasilkannya paling penting, dan ia dikawal oleh <b>nombor Froude</b>, nisbah inersia kepada graviti:</p>
      <div class="eq">${tex(String.raw`\text{Fr} = \frac{V}{\sqrt{g\ell}}`)}</div>
      <p>Kapal ${S.L} m pada ${S.V} m/s mempunyai Fr = ${f(M.Fr(S.V, S.L), 3)}. Model 1:${S.scale}, panjang ${f(M.modelL(), 0)} m, sepadan dengannya pada <i>V</i> = ${S.V}/√${S.scale} = ${f(M.modelVFr(), 2)} m/s. Dilukis pada saiz yang sama, kedua-duanya menghasilkan corak ombak yang sama: panjang ombak ialah ${f(M.waveL(S.V), 0)} m dan ${f(M.waveL(M.modelVFr()), 1)} m, dalam nisbah yang sama, 1:${S.scale}.</p>
      <p>Tetapi nombor Reynolds tidak sepadan: ${sci(M.shipRe(), 1)} untuk kapal, ${sci(M.modelRe(), 1)} untuk model. Memadankan Re dalam air memerlukan model pada ${f(M.modelVRe(), 0)} m/s. Kedua-duanya tidak boleh dipenuhi serentak, jadi arkitek tentera laut memadankan Fr dan membetulkan seretan geseran secara berasingan. Kebanyakan ujian model terpaksa menerima kompromi sebegini.</p>`,
    cam: cam('model', 1.55, { dy: 0.8, el: 22, az: -22 }), lit: 'shipmodel', look: {}, scene: 'model',
    fig: "Kapal dan modelnya, dilukis pada saiz yang sama",
  },
  {
    kicker: '6.3', title: "Kawasan masukan", sub: "sehingga aliran terbentuk sepenuhnya",
    body: `
      <p class="lede">Air memasuki paip dari tangki dengan laju yang hampir sama di seluruh keratan. Di dinding ia mesti berhenti (tanpa gelinciran), jadi <b>lapisan sempadan</b> bendalir yang diperlahankan tumbuh ke dalam dari dinding. Teras bertambah laju untuk mengekalkan <i>Q</i> yang sama.</p>
      <p>Apabila lapisan sempadan bertemu di tengah, profil berhenti berubah: aliran itu <b>terbentuk sepenuhnya</b>. Jarak yang diambil, <b>panjang masukan</b>, bergantung pada Re:</p>
      <div class="eq">${tex(String.raw`\text{laminar:}\ \ \frac{\ell_e}{D} \approx 0.06\,\text{Re}`)}</div>
      <div class="eq">${tex(String.raw`\text{turbulent:}\ \ \frac{\ell_e}{D} \approx 4.4\,\text{Re}^{1/6}`)}</div>
      ${rows(["Re", 'flow', "ℓ_e / D"], [[1000, 'laminar'], [2000, 'laminar'], [1e4, 'turbulent'], [1e5, 'turbulent'], [1e6, 'turbulent']].map(([r, k]) => [big(r), k, f(k === 'laminar' ? M.entLam(r) : M.entTurb(r), 0)]))}
      <p>Masukan lamina boleh melebihi seratus diameter panjangnya. Masukan gelora ialah 20 hingga 45 diameter, dan hampir tidak bertambah dengan Re. Selepasnya, dalam paip lurus, profil dan kecerunan tekanan kekal sama: kes yang diselesaikan dalam halaman seterusnya.</p>`,
    cam: cam('entrance', 1.5, { dx: -0.1, dy: 1.0, el: 6, az: -10 }), lit: 'profiles', look: {}, scene: 'entrance',
    fig: "Aliran yang berkembang dari masukan paip",
  },
  {
    kicker: '6.4', title: "Aliran lamina dalam paip", sub: "Hagen–Poiseuille",
    body: `
      <p class="lede">Dalam aliran lamina yang terbentuk sepenuhnya setiap lapisan menggelongsor pada lajunya yang mantap sendiri. Imbangkan tekanan pada silinder bendalir dengan ricihan pada sisinya, dan profilnya ialah parabola:</p>
      <div class="eq">${tex(String.raw`u(r) = 2V\left(1 - \frac{r^2}{R^2}\right)`)}</div>
      <p>Bahagian tengah bergerak pada dua kali laju min. Pengamiran memberikan kadar aliran, hukum <b>Hagen–Poiseuille</b>, dan bersamanya faktor geseran:</p>
      <div class="eq">${tex(String.raw`Q = \frac{\pi D^4\,\Delta p}{128\,\mu\,\ell}`)}</div>
      <div class="eq">${tex(String.raw`f = \frac{64}{\text{Re}}`)}</div>
      <p><i>Q</i> berubah mengikut <i>D</i>⁴: kurangkan diameter tiub separuh dan, pada kejatuhan tekanan yang sama, seperenam belas sahaja yang mengalir. Itulah sebabnya arteri yang menyempit sangat penting.</p>
      <p>Minyak SAE 30 pada ${P.V} m/s melalui tiub ${f(P.D * 100, 0)} cm sepanjang ${P.L} m: Re = ${f(M.poiRe(), 1)}, lamina. Maka <i>f</i> = 64/Re = ${f(M.poiF(), 3)} dan Δ<i>p</i> = 32μℓ<i>V</i>/<i>D</i>² = ${f(M.poiDp() / 1000, 0)} kPa, atau kehilangan turus ${f(M.poiHL(), 1)} m minyak.</p>`,
    cam: cam('poiseuille', 1.45, { dy: 1.0, el: 8, az: -16 }), lit: 'sheet', look: {}, scene: 'poiseuille',
    fig: "Aliran lamina dalam tiub",
  },
  {
    kicker: '6.5', title: "Aliran gelora dalam paip", sub: "persamaan Darcy–Weisbach",
    body: `
      <p class="lede">Dalam aliran gelora, pusaran membawa bendalir laju ke arah dinding dan bendalir perlahan menjauhinya. Dipuratakan mengikut masa, profilnya jauh lebih rata daripada parabola, dengan kejatuhan curam dalam lapisan nipis di dinding. Penyuaian yang baik ialah hukum kuasa satu per tujuh, <i>u</i> ∝ (1 − <i>r</i>/<i>R</i>)<sup>1/7</sup>, yang laju tengahnya hanya ${f(M.uTurb(0), 2)} <i>V</i>.</p>
      <p>Kecerunan dinding yang curam bermakna ricihan tinggi dan kehilangan tinggi. Apa pun rejimnya, kehilangan turus dalam paip lurus ditulis dengan <b>faktor geseran Darcy</b> <i>f</i>:</p>
      <div class="eq">${tex(String.raw`h_L = f\,\frac{\ell}{D}\,\frac{V^2}{2g}`)}</div>
      <p>Air pada ${T.V} m/s dalam paip keluli komersial ${f(T.D * 100, 0)} cm (ε = ${f(T.eps * 1000, 3)} mm): Re = ${big(M.turbRe(), 0)}, ε/<i>D</i> = ${sci(T.eps / T.D, 1)}, dan persamaan Colebrook (halaman seterusnya) memberikan <i>f</i> = ${f(M.turbF(), 4)}. Sepanjang ${T.L} m,</p>
      <div class="eq">${tex(String.raw`h_L = ${f(M.turbF(), 4)}\cdot\frac{${T.L}}{${T.D}}\cdot\frac{${T.V}^2}{2(9.81)} = ${f(M.turbHL(), 2)}\ \text{m}`)}</div>
      <p>kejatuhan tekanan ${f(M.turbDp() / 1000, 1)} kPa. Dalam aliran gelora, <i>h<sub>L</sub></i> bertambah hampir seperti <i>V</i>²; dalam lamina, hanya seperti <i>V</i>.</p>`,
    cam: cam('turbulent', 1.45, { dy: 1.0, el: 8, az: -16 }), lit: 'tprof', look: {}, scene: 'turbulent',
    fig: "Aliran gelora dalam paip",
  },
  {
    kicker: '6.6', title: "Carta Moody", sub: "faktor geseran daripada Re dan kekasaran",
    body: `
      <p class="lede">Untuk aliran gelora tiada rumus tepat bagi <i>f</i>. Penyuaian piawai kepada eksperimen, oleh Colebrook (1939), ialah</p>
      <div class="eq">${tex(String.raw`\frac{1}{\sqrt f} = -2.0\log_{10}\!\left(\frac{\varepsilon/D}{3.7} + \frac{2.51}{\text{Re}\sqrt f}\right)`)}</div>
      <p>Ia mempunyai <i>f</i> pada kedua-dua belah, jadi ia diselesaikan secara lelaran, atau dibaca daripada plotnya, <b>carta Moody</b> (1944). Rumus Haaland memberikan <i>f</i> terus, dalam lingkungan 2%: untuk paip keluli dalam 6.5 ia memberikan ${f(M.haaland(M.turbRe(), T.eps / T.D), 4)} berbanding ${f(M.turbF(), 4)}.</p>
      <p>Carta itu menunjukkan tiga perkara. Pada Re rendah, garis lamina <i>f</i> = 64/Re. Dalam aliran gelora, setiap lengkung menurun dengan Re, sementara bonjolan dinding terbenam dalam lapisan likat yang nipis. Pada Re tinggi lapisan itu menipis di bawah bonjolan, dan <i>f</i> mendatar kepada nilai malar yang ditentukan oleh ε/<i>D</i> sahaja: aliran <b>kasar sepenuhnya</b>.</p>
      ${rows(['pipe', "ε (mm)"], M.ROUGH.map(([n, e]) => [n, f(e * 1000, 4).replace(/0+$/, '').replace(/\.$/, '')]))}`,
    cam: cam('moody', 1.75, { dx: 0.2, dy: 2.0, el: 2, az: -4 }), lit: 'curves', look: {}, scene: 'moody',
    fig: "Carta Moody",
  },
  {
    kicker: '6.7', title: "Kehilangan kecil", sub: "masukan, selekoh, injap dan keluaran",
    body: `
      <p class="lede">Setiap sambungan mengacau aliran dan membazirkan sedikit tenaga, ditulis sebagai <b>pekali kehilangan</b> <i>K</i> darab turus halaju:</p>
      <div class="eq">${tex(String.raw`h_L = K\,\frac{V^2}{2g}`)}</div>
      ${rows(['fitting', 'K'], N.K.filter(([n], i) => N.K.findIndex(x => x[0] === n) === i).map(([n, k]) => [n, f(k, 2)]))}
      <p>Keluaran kehilangan satu turus halaju penuh: tenaga kinetik pancutan dikacau habis dalam tangki. Air pada ${N.V} m/s (<i>V</i>²/2<i>g</i> = ${f(M.minorVh(), 3)} m) melalui ${N.L} m paip keluli ${f(N.D * 100, 0)} cm (<i>f</i> = ${f(M.minorF(), 4)}):</p>
      <div class="eq">${tex(String.raw`h_L = \left(f\frac{\ell}{D} + \sum K\right)\frac{V^2}{2g}`)}</div>
      <div class="eq">${tex(String.raw`h_L = (${f(M.minorF() * N.L / N.D, 2)} + ${f(M.minorK(), 2)})(${f(M.minorVh(), 3)}) = ${f(M.minorTotal(), 2)}\ \text{m}`)}</div>
      <p>Sambungan menelan ${f(M.minorMinor(), 2)} m, ${f(M.minorMinor() / M.minorTotal() * 100, 0)}% daripada jumlah. Kehilangan "kecil" hanya kecil dalam paip yang panjang; dalam laluan pendek penuh sambungan, seperti dalam bangunan, ia boleh mendominasi. Untuk graviti memacu ${f(M.minorQ() * 1000, 1)} L/s di sini, permukaan tangki atas mesti berada ${f(M.minorTotal(), 2)} m di atas permukaan tangki bawah.</p>`,
    cam: cam('minor', 1.7, { dy: 1.2, el: 6, az: -10 }), lit: 'egl6', look: {}, scene: 'minor',
    fig: "Paip di antara dua tangki",
  },
];

export const PLATES = {
  glass: { text: "Radas Reynolds: air dari tangki pegun masuk ke paip kaca, lajunya ditetapkan oleh injap di hilir.", facts: () => [['D', `${f(M.DYE.D * 100, 0)} cm`], ["ν (air, 20 °C)", `${sci(M.NU, 3)} m²/s`]] },
  dye: { text: "Jalur pewarna menunjukkan rejim: benang lurus apabila lamina, benang bergoyang dalam peralihan, awan apabila gelora.", facts: s => { const re = M.dyeRe(ph('reynolds', s)); return [["Re", big(re, 0)], ['V', `${f(M.dyeV(re) * 100, 1)} cm/s`], ['regime', M.regime(re)]]; } },
  vars: { text: "Semua yang boleh mempengaruhi kejatuhan tekanan: D, ℓ dan ε paip; V aliran; ρ dan μ bendalir.", facts: () => [["pemboleh ubah (dengan Δp)", `${M.PI.vars}`], ['dimensions', `${M.PI.dims}: M, L, T`], ["Kumpulan Pi", `${M.piGroups()}`]] },
  taps: { text: "Dua piezometer berjarak ℓ: perbezaan paras air keduanya ialah turus yang hilang di antaranya.", facts: () => [['Δp/ρV²', "φ(Re, ℓ/D, ε/D)"], ['h_L', "f (ℓ/D) V²/2g"]] },
  ship: { text: `Kapal bersaiz penuh, dilukis pada 1:${f(S.L / 2.4, 0)}.`, facts: () => [['length', `${S.L} m`], ['speed', `${S.V} m/s`], ["Fr", f(M.Fr(S.V, S.L), 3)], ["Re", sci(M.shipRe(), 1)]] },
  shipmodel: { text: "Model, dilukis pada 1:2 supaya sepadan dengan lukisan kapal. Fr sama, ombak sama; airnya juga bergerak melepasinya √20 kali lebih laju dalam lukisan ini, jadi filem tentangnya diperlahankan √20 supaya kelihatan betul.", facts: () => [['length', `${f(M.modelL(), 0)} m`], ["laju (Fr dipadankan)", `${f(M.modelVFr(), 2)} m/s`], ["Re", sci(M.modelRe(), 1)], ["laju untuk Re yang sama", `${f(M.modelVRe(), 0)} m/s`]] },
  epipe: { text: "Paip yang dibekalkan dari tangki: aliran masuk dengan profil rata dan berkembang sepanjang paip.", facts: () => [["Re", big(M.ENT.Re)], ['ℓ_e', `${M.entLam(M.ENT.Re)} D`]] },
  bl: { text: "Tepi lapisan sempadan (merah): di dalamnya seretan dinding telah memperlahankan aliran. Ia bertemu pada panjang masukan.", facts: () => [["ℓ_e/D lamina", "0.06 Re"], ["ℓ_e/D gelora", "4.4 Re^(1/6)"]] },
  profiles: { text: "Profil halaju sepanjang paip (skema): rata pada masukan, kemudian lapisan perlahan yang membesar berhampiran dinding, kemudian parabola.", facts: () => [["pada masukan", 'flat'], ["terbentuk sepenuhnya", "u_max = 2V"]] },
  lpipe: { text: "Minyak SAE 30 dalam tiub 2 cm: cukup likat untuk kekal lamina.", facts: () => [["Re", f(M.poiRe(), 1)], ['Q', `${f(M.poiQ() * 1e6, 0)} cm³/s`], ["Δp sepanjang 10 m", `${f(M.poiDp() / 1000, 0)} kPa`]] },
  lprof: { text: "Parabola: sifar pada dinding, dua kali min di tengah.", facts: s => { const Vm = M.poiVAt(ph('poiseuille', s)); return [['V', `${f(Vm, 2)} m/s`], ['u_max', `${f(2 * Vm, 2)} m/s`]]; } },
  sheet: { text: "Helaian pewarna yang rata, dibawa oleh profil parabola: tengah meluru ke hadapan, tepi kekal di tempatnya.", facts: () => [["f = 64/Re", f(M.poiF(), 3)], ['h_L', `${f(M.poiHL(), 1)} m minyak`]] },
  tpipe: { text: "Air pada 2 m/s dalam paip keluli komersial 10 cm: gelora sepenuhnya.", facts: () => [["Re", big(M.turbRe(), 0)], ['ε/D', sci(T.eps / T.D, 1)], ['f', f(M.turbF(), 4)]] },
  tprof: { text: "Profil gelora purata masa (biru), lebih rata daripada parabola lamina (kelabu) dengan laju min yang sama.", facts: () => [["u_max / V (hukum 1/7)", f(M.uTurb(0), 3)], ["u_max / V (lamina)", '2']] },
  ghost: { text: "Parabola lamina dengan laju min yang sama, sebagai perbandingan.", facts: () => [["u_max / V", '2']] },
  tdye: { text: "Helaian pewarna dalam aliran gelora: dibawa hampir rata, tepinya dikoyak kasar oleh pusaran yang mencampurkannya merentasi paip.", facts: () => [["h_L sepanjang 100 m", `${f(M.turbHL(), 2)} m`], ["Δp", `${f(M.turbDp() / 1000, 1)} kPa`]] },
  curves: { text: "f melawan Re (skala log) untuk paip licin dan untuk ε/D dari 0.0001 hingga 0.05, daripada Colebrook; garis lamina di sebelah kiri.", facts: () => [["licin, Re = 10⁵", f(M.colebrook(1e5, 0), 4)], ["ε/D = 0.001, Re = 10⁶", f(M.colebrook(1e6, 1e-3), 4)], ["ε/D = 0.05, kasar sepenuhnya", f(M.colebrook(1e8, 0.05), 4)]] },
  point: { text: "Paip dengan ε/D = 0.001: lamina pada mulanya, kemudian gelora, f menurun sehingga aliran kasar sepenuhnya.", facts: s => { const re = M.moodyRe(ph('moody', s)); return [["Re", sci(re, 2)], ['f', f(M.colebrook(re, 1e-3), 4)]]; } },
  tanks: { text: "Perbezaan antara permukaan itu ialah jumlah turus yang hilang di antaranya.", facts: () => [["Δz", `${f(M.minorTotal(), 2)} m`], ['Q', `${f(M.minorQ() * 1000, 1)} L/s`]] },
  fittings: { text: "Masukan tajam (K = 0.5), dua selekoh (0.3 setiap satu), injap pintu terbuka (0.15) dan keluaran (1.0).", facts: () => [['ΣK', f(M.minorK(), 2)], ['V²/2g', `${f(M.minorVh(), 3)} m`], ["kehilangan kecil", `${f(M.minorMinor(), 2)} m`]] },
  egl6: { text: "EGL menurun pada setiap sambungan dan melerek ke bawah sepanjang paip kerana geseran (dilukis pada skala 0.6).", facts: () => [['friction', `${f(M.minorMajor(), 2)} m`], ['fittings', `${f(M.minorMinor(), 2)} m`], ['total', `${f(M.minorTotal(), 2)} m`]] },
};

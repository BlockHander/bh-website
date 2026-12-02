// Chapter 1, page by page: what a fluid is and the properties that describe one. Text and charts on the left page;
// on the right, the camera, the one lit thing and which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, sci, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 3.0 });
const flat = (k, dist, dy = 1.7) => ({ target: [SPOT[k], dy, 0], az: 0, el: 3, dist: dist * 3.0 });
const C = M.COUETTE, W20 = M.muWater(20), A20 = M.muAir(20);
const ph = (k, s) => M.phase(k, s);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Sifat-sifat fluida ", sub: "apa yang membuat fluida disebut fluida ",
    body: `
      <p class="lede">Dorong bagian atas balok gel ke samping, dan balok itu miring sampai suatu sudut lalu berhenti. Dorong lapisan air dengan cara yang sama, dan ia tidak pernah berhenti: ia terus berubah bentuk selama kamu mendorongnya. Itulah definisinya. <b>Fluida</b> adalah zat yang berubah bentuk secara kontinu di bawah tegangan geser, sekecil apa pun.</p>
      <p>Zat cair dan gas keduanya adalah fluida. Zat cair mempertahankan volumenya dan membentuk permukaan bebas; gas mengembang memenuhi wadahnya. Keduanya tidak dapat menahan geseran dengan diam di tempat, itulah sebabnya fluida yang diam sama sekali tidak memiliki tegangan geser di dalamnya, hanya tekanan.</p>
      <p>Mekanika fluida memperlakukan fluida sebagai <b>kontinum</b>: medan massa jenis, tekanan, dan kecepatan yang mulus dan terdefinisi di setiap titik, meskipun fluida terdiri dari molekul. Satu mikrometer kubik udara memuat sekitar 2.5 × 10<sup>7</sup> molekul, sehingga rata-ratanya stabil pada skala apa pun yang menjadi perhatian insinyur.</p>
      <p>Bab ini adalah lembar data fluida: seberapa berat (massa jenis), seberapa sulit digeser (viskositas), seberapa sulit ditekan (modulus bulk), bagaimana permukaannya menarik (tegangan permukaan), dan kapan mendidih (tekanan uap).</p> `,
    cam: cam('shear', 3.4, { dy: 0.25, el: 12 }), lit: 'fluid', look: {}, scene: 'shear',
    fig: "Geseran yang sama pada benda padat dan fluida ",
  },
  {
    kicker: '1.1', title: "Massa jenis dan berat jenis ", sub: "massa dan berat per volume ",
    body: `
      <p class="lede"><b>Massa jenis</b> fluida adalah massanya per volume, ρ = <i>m</i>/<i>V</i>. <b>Berat jenis</b>nya adalah beratnya per volume, dan <b>gravitasi jenis</b> (specific gravity) membandingkan massa jenisnya dengan massa jenis air pada 4 °C:</p>
      <div class="eq">${tex(String.raw`\gamma = \rho g \qquad SG = \frac{\rho}{\rho_{\text{water, 4 °C}}}`)}</div>
      ${rows(["20 °C ", "ρ (kg/m³) ", "γ (N/m³) ", 'SG'], M.FLUIDS.map(x => [x.name, big(x.rho, x.rho < 10 ? 3 : 0), big(x.gamma, x.gamma < 100 ? 1 : 0), f(x.SG, x.SG < 0.01 ? 4 : 3)]))}
      <p>Satu liter raksa bermassa ${f(M.fluid('mercury').mass, 2)} kg; satu liter udara, ${f(M.fluid('air').mass * 1000, 2)} g. Massa jenis zat cair nyaris tidak berubah terhadap tekanan, sehingga pada kebanyakan soal zat cair ρ adalah konstanta. Massa jenis gas mengikuti hukum gas ideal, ρ = <i>p</i>/(<i>RT</i>), dengan <i>R</i> = ${M.R_AIR} J/(kg·K) untuk udara.</p>
      <p>Berat jenis adalah besaran yang dipakai hidrostatika: tekanan di bawah kolom fluida bertambah sebesar γ untuk setiap meter kedalaman.</p> `,
    cam: cam('density', 1.3, { dy: 0.12, el: 14 }), lit: 'cubes', look: {}, scene: 'density',
    fig: "Masing-masing satu liter dari enam fluida ",
  },
  {
    kicker: '1.2', title: "Viskositas ", sub: "hambatan terhadap geseran ",
    body: `
      <p class="lede">Oli mengisi celah ${f(C.h * 1000, 0)} mm di antara pelat diam dan pelat yang ditarik dengan <i>U</i> = ${f(C.U, 1)} m/s. Oli yang menyentuh setiap pelat bergerak bersamanya (<b>syarat tanpa slip</b>), dan di antaranya kelajuan bertambah secara linear, <i>u</i> = <i>Uy</i>/<i>h</i>.</p>
      <p>Gaya yang diperlukan sebanding dengan laju oli digeser, <i>du</i>/<i>dy</i>. Konstantanya adalah <b>viskositas dinamik</b> μ (Pa·s):</p>
      <div class="eq">${tex(String.raw`\tau = \mu \frac{du}{dy} = \mu \frac{U}{h}`)}</div>
      <p>Untuk oli SAE 30 pada 20 °C, μ = ${f(C.mu, 2)} Pa·s, sehingga τ = ${f(C.mu, 2)} × ${f(C.U, 1)} / ${f(C.h, 3)} = ${f(M.couetteTau(), 0)} Pa. Pada pelat ${f(C.A, 1)} m², itu adalah gaya sebesar ${f(M.couetteF(), 1)} N, dan menarik pada ${f(C.U, 1)} m/s mengubah ${f(M.couettePower(), 0)} W menjadi kalor dalam oli.</p>
      <p>Garis zat warna merah yang digambar lurus melintasi celah itu miring, dan terus miring: sudut oli bertambah sebesar <i>U</i>/<i>h</i> per detik. Viskositas menentukan tegangan untuk suatu laju deformasi, bukan untuk besar deformasi.</p> `,
    cam: cam('couette', 4.0, { dy: 0.45, el: 12 }), lit: 'profile', look: {}, scene: 'couette',
    fig: "Oli yang digeser di antara dua pelat ",
  },
  {
    kicker: '1.3', title: "Viskositas dan suhu ", sub: "zat cair mengencer; gas mengental ",
    body: `
      <p class="lede">Panaskan air dari 0 sampai 100 °C dan viskositasnya turun dengan faktor ${f(M.muWater(0) / M.muWater(100), 1)}. Panaskan udara dengan cara yang sama dan viskositasnya naik ${f((M.muAir(100) / M.muAir(0) - 1) * 100, 0)}%. Penyebab keduanya berbeda.</p>
      <p>Pada zat cair, molekul-molekul tersusun rapat dan kohesi di antaranya menghambat peluncuran; kalor melonggarkannya. Pada gas, hambatan datang dari molekul yang membawa momentum dari satu lapisan ke lapisan berikutnya; kalor membuat molekul bergerak lebih cepat dan membawa lebih banyak.</p>
      ${rows(["T (°C) ", "μ air (Pa·s) ", "μ udara (Pa·s) ", "ν air (m²/s) ", "ν udara (m²/s) "], [0, 20, 60, 100].map(T => [T, sci(M.muWater(T)), sci(M.muAir(T)), sci(M.nuWater(T)), sci(M.nuAir(T))]))}
      <p>Perbandingan μ/ρ begitu sering muncul sehingga punya nama sendiri, <b>viskositas kinematik</b> ν (m²/s). μ udara sekitar 55 kali lebih kecil daripada air, tetapi massa jenisnya sekitar 830 kali lebih kecil, sehingga ν udara sekitar 15 kali <i>lebih besar</i>.</p>
      <p class="hintline">Air dari persamaan Vogel dan udara dari hukum Sutherland, keduanya dalam kisaran 2% dari tabel.</p> `,
    cam: flat('temp', 6.0), lit: 'muW', look: {}, scene: 'temp',
    fig: "μ terhadap suhu, diskalakan ke 20 °C ",
  },
  {
    kicker: '1.4', title: "Fluida Newtonian dan non-Newtonian ", sub: "saat viskositas bukan konstanta ",
    body: `
      <p class="lede"><b>Fluida Newtonian</b> memiliki satu viskositas: laju geser dua kali lipat, tegangan dua kali lipat. Air, udara, bensin, dan oli bersifat Newtonian, dan setiap hasil dalam buku ini mengandaikannya.</p>
      <p>Banyak fluida sehari-hari tidak demikian. <b>Viskositas semu</b>nya, τ dibagi <i>du</i>/<i>dy</i> (kemiringan garis merah dari titik asal), berubah menurut laju:</p>
      <ul>
        <li><b>Mengencer saat digeser</b>: makin encer bila makin cepat digeser. Cat, saus tomat, darah.</li>
        <li><b>Mengental saat digeser</b>: makin kental bila makin cepat digeser. Tepung maizena dalam air.</li>
        <li><b>Plastik Bingham</b>: sama sekali tidak mengalir sampai tegangan melewati tegangan luluh τ<sub>y</sub>, lalu mengalir seperti fluida Newtonian. Pasta gigi, mayones.</li>
      </ul>
      <p>Model umum untuk dua yang pertama adalah hukum pangkat τ = <i>K</i>(<i>du</i>/<i>dy</i>)<sup><i>n</i></sup>: <i>n</i> &lt; 1 mengencer, <i>n</i> &gt; 1 mengental, <i>n</i> = 1 adalah Newtonian dengan μ = <i>K</i>.</p>
      <p class="hintline">Keempat kurva itu hipotetis, dengan konstanta berangka bulat.</p> `,
    cam: flat('rheo', 6.0), lit: 'nonnewton', look: {}, scene: 'rheo',
    fig: "Tegangan geser terhadap laju geser ",
  },
  {
    kicker: '1.5', title: "Kompresibilitas ", sub: "seberapa sulit ditekan ",
    body: `
      <p class="lede">Tekan kolom fluida dengan tekanan tambahan <i>dp</i> dan volumenya menyusut sebesar <i>dV</i>. <b>Modulus bulk</b> adalah tekanan yang diperlukan per perubahan volume pecahan:</p>
      <div class="eq">${tex(String.raw`E_v = -\frac{dp}{dV/V}`)}</div>
      <p>Modulus bulk air adalah ${f(M.EV_WATER / 1e9, 1)} GPa. Tambahan satu atmosfer (${f(M.BULK.dp / 1000, 1)} kPa) menyusutkannya sebesar ${f(M.waterStrain() * 1e6, 0)} bagian per juta. Dorongan yang sama pada udara (dijaga pada suhu tetap) membuat volumenya menjadi setengah: untuk gas ideal pada suhu tetap, <i>E<sub>v</sub></i> = <i>p</i>.</p>
      <p>Itulah sebabnya zat cair dianggap <b>tak termampatkan</b>. Gas pun bisa, asalkan bergerak lambat dibandingkan bunyi: di bawah bilangan Mach sekitar 0.3 massa jenisnya berubah kurang dari sekitar 5%.</p>
      <p>Modulus bulk juga menentukan laju bunyi, ${tex.inline(String.raw`c = \sqrt{E_v/\rho}`)}: ${f(M.cWater(), 0)} m/s dalam air. Untuk gas ideal nilainya ${tex.inline(String.raw`c = \sqrt{kRT}`)}, ${f(M.cAir(20), 0)} m/s dalam udara pada 20 °C (<i>k</i> = ${M.K_AIR}).</p> `,
    cam: cam('bulk', 2.8, { dy: 0.6, el: 10 }), lit: 'acol', look: {}, scene: 'bulk',
    fig: "Dorongan yang sama pada air dan pada udara ",
  },
  {
    kicker: '1.6', title: "Tegangan permukaan ", sub: "tarikan sepanjang permukaan zat cair ",
    body: `
      <p class="lede">Molekul di permukaan zat cair hanya memiliki tetangga di satu sisi, sehingga permukaan berperilaku seperti kulit yang teregang. Tarikan sepanjangnya, per panjang tepi, adalah <b>tegangan permukaan</b> σ (N/m): ${M.SIGMA_W} N/m untuk air terhadap udara pada 20 °C.</p>
      <p>Tegangan itu menaikkan tekanan di dalam tetesan sebesar Δ<i>p</i> = 2σ/<i>R</i> (${f(M.dropDp(0.001), 0)} Pa pada tetes hujan 1 mm), dan mengangkat air naik dalam tabung kaca sempit. Seimbangkan tarikan permukaan di sekeliling bibir tabung, 2π<i>R</i>σ cos θ, dengan berat kolom yang terangkat, γπ<i>R</i>²<i>h</i>:</p>
      <div class="eq">${tex(String.raw`h = \frac{2\sigma\cos\theta}{\gamma R}`)}</div>
      ${rows(["jari-jari tabung ", "0.5 mm ", "1 mm ", "2 mm "], [["air naik ", ...M.RADII.map(R => `${f(M.rise(R) * 1000, 1)} mm`)]])}
      <p>Bagi dua jari-jarinya dan kenaikannya menjadi dua kali lipat. Air membasahi kaca bersih (sudut kontak θ ≈ 0°). Raksa tidak (θ ≈ ${M.THETA_HG}°), sehingga cos θ negatif dan raksa terdorong ${f(-M.hgRise(0.001) * 1000, 1)} mm <i>turun</i> dalam tabung 1 mm.</p>
      <p class="hintline">Tidak berskala: jari-jari digambar 60 kali, tinggi 40 kali.</p> `,
    cam: cam('capillary', 3.2, { dy: 0.9, dx: -0.1, el: 8 }), lit: 'tubes', look: {}, scene: 'capillary',
    fig: "Kenaikan kapiler pada tiga tabung",
  },
  {
    kicker: '1.7', title: "Tekanan uap ", sub: "mendidih, dan kavitasi ",
    body: `
      <p class="lede">Molekul lepas dari permukaan zat cair sampai uap di atasnya menekan balik sekuat molekul yang lepas. Tekanan itu adalah <b>tekanan uap</b> <i>p<sub>v</sub></i>, dan naik tajam terhadap suhu: ${f(M.pVap(20) / 1000, 2)} kPa untuk air pada 20 °C, ${f(M.pVap(60) / 1000, 1)} kPa pada 60 °C, ${f(M.pVap(100) / 1000, 1)} kPa pada 100 °C.</p>
      <p>Zat cair <b>mendidih</b> ketika tekanan padanya turun sampai tekanan uapnya. Pada permukaan laut itu terjadi pada 100 °C. Pada ketinggian sekitar 1600 m, tempat tekanan udara sekitar ${f(M.DENVER / 1000, 0)} kPa, air mendidih pada ${f(M.boilAt(M.DENVER), 0)} °C.</p>
      <p>Mendidih tidak memerlukan kalor, hanya tekanan rendah. Dalam aliran cepat tekanan dapat turun di bawah <i>p<sub>v</sub></i> (Bab 4 menunjukkan sebabnya), dan gelembung uap terbentuk dalam air dingin lalu pecah dengan dahsyat di tempat tekanan pulih. Itulah <b>kavitasi</b>: ia melubangi baling-baling kapal dan impeler pompa, dan membatasi seberapa rendah tekanan mana pun dalam aliran zat cair dapat turun.</p>
      <div class="charts">${chart({ x0: 0, x1: 100, y0: 0.5, y1: 120, logy: true, xlabel: "T (°C) ", ylabel: "p_v (kPa), skala log ", label: "Tekanan uap air pada skala log terhadap suhu: hampir berupa garis lurus ", h: 140,
        series: [{ pts: sample(T => M.pVap(T) / 1000, 0, 100) }], ticksY: [[1, '1'], [10, '10'], [100, '100']], ticksX: [[0, '0'], [50, '50'], [100, '100']] })}</div>
      <p class="hintline">Dari persamaan Antoine untuk air, dalam kisaran 0.5% dari tabel uap untuk 1 sampai 100 °C.</p> `,
    cam: flat('vapor', 6.0), lit: 'pv', look: {}, scene: 'vapor',
    fig: "Tekanan uap air terhadap suhu ",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  solid: { text: "Balok gel lunak yang direkatkan pada dua pelat. Tegangan geser τ memiringkannya sampai sudut γ = τ/G, dengan G adalah modulus gesernya, dan balok itu berhenti di sana. Lepaskan dorongan dan balok itu melenting kembali. ", facts: () => [["tegangan geser τ ", `${M.SHEAR.tau} Pa `], ["modulus geser G ", `${M.SHEAR.Gs} Pa `], ['angle', `${f(M.solidAngle() * 180 / Math.PI, 1)}°, bertahan `]] },
  fluid: { text: "Lapisan fluida di bawah tegangan yang sama. Pelat terus bergerak, dan garis zat warna terus miring: fluida berubah bentuk menurut suatu laju, bukan sebesar suatu jumlah. Lepaskan dorongan dan zat warna tetap di tempat yang telah dicapainya. ", facts: s => { const t = M.shearTime(ph('shear', s)); return [["waktu digeser ", `${f(t, 1)} s`], ["bagian atas bergeser ", `${f(M.SHEAR.U * t * 100, 0)} cm`], ['angle', `${f(M.fluidAngle(t) * 180 / Math.PI, 0)}°, bertambah `]]; } },
  cubes: { text: "Setiap kubus adalah satu liter, sisinya 10 cm. Massanya dalam kilogram adalah massa jenisnya dalam kg/m³ dibagi 1000; beratnya adalah γ × 0.001 m³. ", facts: () => M.FLUIDS.map(x => [x.name, `${x.mass < 0.01 ? `${f(x.mass * 1000, 2)} g` : `${f(x.mass, 3)} kg`} · ${f(x.mass * M.G, 2)} N `]) },
  plates: { text: "Pelat-pelat. Masing-masing menyeret oli, dan oli menyeret balik dengan τ = μU/h. Tarikan F pada pelat atas menyeimbangkan seretan itu, sehingga pelat bergerak dengan kelajuan tetap. ", facts: () => [['U', `${f(C.U, 1)} m/s`], ["celah h ", `${f(C.h * 1000, 0)} mm`], ["τ = μU/h ", `${f(M.couetteTau(), 0)} Pa `], ["F = τA ", `${f(M.couetteF(), 1)} N`]] },
  profile: { text: "Oli. Tanpa slip pada kedua pelat, sehingga kelajuan bertambah dari 0 di bawah sampai U di atas secara linear. Setiap lapisan digeser dengan laju yang sama, du/dy = U/h. ", facts: () => [["du/dy = U/h ", `${f(C.U / C.h, 0)} s⁻¹`], ["μ (SAE 30, 20 °C) ", `${C.mu} Pa·s`], ["u di tengah celah ", `${f(M.couetteU(C.h / 2), 1)} m/s`]] },
  muW: { text: "Viskositas air turun sekitar 2% untuk setiap derajat di sekitar suhu ruang, dan dengan faktor enam dari titik beku sampai titik didih. ", facts: s => { const T = M.tempAt(ph('temp', s)); return [['T', `${f(T, 0)} °C`], ['μ', `${sci(M.muWater(T))} Pa·s`], ["μ/μ(20 °C) ", f(M.muWater(T) / W20, 2)]]; } },
  muA: { text: "Viskositas udara naik dengan suhu, kira-kira sebagai akar kuadrat suhu mutlak pada suhu tinggi (hukum Sutherland). ", facts: s => { const T = M.tempAt(ph('temp', s)); return [['T', `${f(T, 0)} °C`], ['μ', `${sci(M.muAir(T))} Pa·s`], ["μ/μ(20 °C) ", f(M.muAir(T) / A20, 2)]]; } },
  newton: { text: "Fluida Newtonian: garis lurus melalui titik asal. Kemiringannya adalah viskositas, sama pada setiap laju geser. ", facts: s => { const r = M.rateAt(ph('rheo', s)); return [['du/dy', `${f(r, 1)} s⁻¹`], ['τ', `${f(M.tauNewton(r), 1)} Pa `], ['μ', `${M.RHEO.newton} Pa·s`]]; } },
  nonnewton: { text: "Kurva non-Newtonian. Garis merah dari titik asal ke titik mengencer-saat-digeser memiliki viskositas semu sebagai kemiringannya; perhatikan ia turun saat lajunya bertambah. ", facts: s => { const r = Math.max(M.rateAt(ph('rheo', s)), 0.1); return [['du/dy', `${f(r, 1)} s⁻¹`], ["mengencer: τ/(du/dy) ", `${f(M.apparent(M.tauThin, r), 2)} Pa·s`], ["mengental: τ/(du/dy) ", `${f(M.apparent(M.tauThick, r), 2)} Pa·s`], ["Tegangan luluh Bingham τ_y ", `${M.RHEO.bingham.ty} Pa `]]; } },
  wcol: { text: "Satu meter air. Tekanan tambahan memendekkannya sebesar ΔV/V = Δp/E_v, beberapa perseratus milimeter: jauh terlalu kecil untuk terlihat. ", facts: s => { const p = M.pushAt(ph('bulk', s)); return [["tekanan tambahan ", `${f(p / 1000, 1)} kPa`], ['ΔV/V', `${f(M.waterStrain(p) * 1e6, 1)} × 10⁻⁶`], ["memendek sebesar ", `${f(M.waterStrain(p) * 1000, 3)} mm`]]; } },
  acol: { text: "Satu meter udara pada 1 atm. Pada suhu tetap, pV konstan, sehingga tekanan dua kali lipat membuat volume menjadi setengah. ", facts: s => { const p = M.pushAt(ph('bulk', s)); return [["tekanan tambahan ", `${f(p / 1000, 1)} kPa`], ["V/V₀ = p₀/p ", f(M.airRatio(p), 3)], ["E_v = p ", `${f((M.P_ATM + p) / 1000, 0)} kPa`]]; } },
  tubes: { text: "Tiga tabung kaca bersih dalam air. Permukaan menarik naik di sekeliling bibir tabung dengan 2πRσ; kolom berhenti di tempat beratnya γπR²h mengimbanginya, sehingga h ∝ 1/R. ", facts: () => M.RADII.map(R => [`R = ${f(R * 1000, 1)} mm `, `${f(M.rise(R) * 1000, 1)} mm`]) },
  hg: { text: `Raksa dalam tabung kaca 1 mm. Sudut kontaknya sekitar ${M.THETA_HG}°, sehingga permukaan menarik ke bawah dan kolom berada di bawah permukaan di luar. `, facts: () => [['σ', `${M.SIGMA_HG} N/m`], ['γ', `${big(M.RHO_HG * M.G)} N/m³`], ['h', `${f(M.hgRise(0.001) * 1000, 1)} mm`]] },
  pv: { text: "Kurva itu adalah tempat air dan uapnya hidup berdampingan. Di bawahnya (tekanan lebih tinggi) air tetap cair; turunkan tekanan sampai kurva dan air mendidih. ", facts: s => { const T = M.vapTempAt(ph('vapor', s)); return [['T', `${f(T, 0)} °C`], ['p_v', `${f(M.pVap(T) / 1000, 2)} kPa`], ["mendidih pada 84 kPa ", `${f(M.boilAt(M.DENVER), 1)} °C`]]; } },
};

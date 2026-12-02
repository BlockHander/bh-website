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
    kicker: "Bab 1", title: "Sifat bendalir", sub: "apa yang menjadikan bendalir itu bendalir",
    body: `
      <p class="lede">Tolak ke sisi bahagian atas blok gel dan ia condong ke satu sudut lalu berhenti. Tolak dengan cara yang sama pada lapisan air dan ia tidak pernah berhenti: ia terus berubah bentuk selagi anda menolak. Itulah takrifannya. <b>Bendalir</b> ialah bahan yang berubah bentuk secara berterusan di bawah tegasan ricih, betapa kecil pun.</p>
      <p>Cecair dan gas kedua-duanya bendalir. Cecair mengekalkan isi padunya dan membentuk permukaan bebas; gas mengembang untuk memenuhi bekasnya. Tiada satu pun boleh menahan ricihan dengan berdiam diri, itulah sebabnya bendalir pegun tidak mempunyai tegasan ricih sama sekali di dalamnya, hanya tekanan.</p>
      <p>Mekanik bendalir menganggap bendalir sebagai <b>kontinum</b>: medan ketumpatan, tekanan dan halaju yang licin ditakrifkan pada setiap titik, walaupun bendalir terdiri daripada molekul. Satu mikrometer padu udara mengandungi kira-kira 2.5 × 10<sup>7</sup> molekul, jadi purata adalah stabil pada sebarang skala yang diambil berat oleh jurutera.</p>
      <p>Bab ini ialah helaian data bendalir: betapa beratnya (ketumpatan), betapa sukarnya diricih (kelikatan), betapa sukarnya dimampatkan (modulus pukal), bagaimana permukaannya menarik (tegangan permukaan) dan bila ia mendidih (tekanan wap).</p>`,
    cam: cam('shear', 3.4, { dy: 0.25, el: 12 }), lit: 'fluid', look: {}, scene: 'shear',
    fig: "Ricihan yang sama pada pepejal dan bendalir",
  },
  {
    kicker: '1.1', title: "Ketumpatan dan berat tentu", sub: "jisim dan berat setiap isi padu",
    body: `
      <p class="lede"><b>Ketumpatan</b> bendalir ialah jisimnya setiap isi padu, ρ = <i>m</i>/<i>V</i>. <b>Berat tentu</b>nya ialah beratnya setiap isi padu, dan <b>graviti tentu</b>nya membandingkan ketumpatannya dengan ketumpatan air pada 4 °C:</p>
      <div class="eq">${tex(String.raw`\gamma = \rho g \qquad SG = \frac{\rho}{\rho_{\text{water, 4 °C}}}`)}</div>
      ${rows(["20 °C", "ρ (kg/m³)", "γ (N/m³)", 'SG'], M.FLUIDS.map(x => [x.name, big(x.rho, x.rho < 10 ? 3 : 0), big(x.gamma, x.gamma < 100 ? 1 : 0), f(x.SG, x.SG < 0.01 ? 4 : 3)]))}
      <p>Seliter merkuri berjisim ${f(M.fluid('mercury').mass, 2)} kg; seliter udara, ${f(M.fluid('air').mass * 1000, 2)} g. Cecair hampir tidak berubah ketumpatan dengan tekanan, jadi dalam kebanyakan masalah cecair ρ ialah pemalar. Ketumpatan gas mengikut hukum gas unggul, ρ = <i>p</i>/(<i>RT</i>), dengan <i>R</i> = ${M.R_AIR} J/(kg·K) untuk udara.</p>
      <p>Berat tentu ialah nombor yang menjadi asas hidrostatik: tekanan di bawah turus bendalir bertambah sebanyak γ bagi setiap meter kedalaman.</p>`,
    cam: cam('density', 1.3, { dy: 0.12, el: 14 }), lit: 'cubes', look: {}, scene: 'density',
    fig: "Seliter bagi setiap enam bendalir",
  },
  {
    kicker: '1.2', title: "Kelikatan", sub: "rintangan terhadap ricihan",
    body: `
      <p class="lede">Minyak mengisi jurang ${f(C.h * 1000, 0)} mm di antara plat tetap dan plat yang ditarik pada <i>U</i> = ${f(C.U, 1)} m/s. Minyak yang menyentuh setiap plat bergerak bersamanya (<b>syarat tanpa gelinciran</b>), dan di antaranya laju bertambah secara garis lurus, <i>u</i> = <i>Uy</i>/<i>h</i>.</p>
      <p>Daya yang diperlukan berkadar dengan kadar minyak diricih, <i>du</i>/<i>dy</i>. Pemalarnya ialah <b>kelikatan dinamik</b> μ (Pa·s):</p>
      <div class="eq">${tex(String.raw`\tau = \mu \frac{du}{dy} = \mu \frac{U}{h}`)}</div>
      <p>Untuk minyak SAE 30 pada 20 °C, μ = ${f(C.mu, 2)} Pa·s, jadi τ = ${f(C.mu, 2)} × ${f(C.U, 1)} / ${f(C.h, 3)} = ${f(M.couetteTau(), 0)} Pa. Pada plat ${f(C.A, 1)} m², itu ialah daya ${f(M.couetteF(), 1)} N, dan menarik pada ${f(C.U, 1)} m/s menukarkan ${f(M.couettePower(), 0)} W menjadi haba dalam minyak.</p>
      <p>Garis pewarna merah yang dilukis lurus merentasi jurang menjadi senget, dan terus senget: sudut minyak bertambah pada <i>U</i>/<i>h</i> setiap saat. Kelikatan menentukan tegasan untuk satu kadar ubah bentuk, bukan untuk satu jumlah ubah bentuk.</p>`,
    cam: cam('couette', 4.0, { dy: 0.45, el: 12 }), lit: 'profile', look: {}, scene: 'couette',
    fig: "Minyak yang diricih di antara dua plat",
  },
  {
    kicker: '1.3', title: "Kelikatan dan suhu", sub: "cecair menjadi nipis; gas menjadi pekat",
    body: `
      <p class="lede">Panaskan air dari 0 hingga 100 °C dan kelikatannya jatuh sebanyak faktor ${f(M.muWater(0) / M.muWater(100), 1)}. Panaskan udara dengan cara yang sama dan kelikatannya naik ${f((M.muAir(100) / M.muAir(0) - 1) * 100, 0)}%. Kedua-duanya mempunyai sebab yang berbeza.</p>
      <p>Dalam cecair, molekul padat bersama dan kejelekitan di antaranya menentang gelinciran; haba melonggarkannya. Dalam gas, rintangan datang daripada molekul yang membawa momentum dari satu lapisan ke lapisan seterusnya; haba menjadikannya bergerak lebih laju dan membawa lebih banyak.</p>
      ${rows(["T (°C)", "μ air (Pa·s)", "μ udara (Pa·s)", "ν air (m²/s)", "ν udara (m²/s)"], [0, 20, 60, 100].map(T => [T, sci(M.muWater(T)), sci(M.muAir(T)), sci(M.nuWater(T)), sci(M.nuAir(T))]))}
      <p>Nisbah μ/ρ muncul begitu kerap sehingga ia mempunyai namanya sendiri, <b>kelikatan kinematik</b> ν (m²/s). μ udara kira-kira 55 kali lebih kecil daripada air, tetapi ia kira-kira 830 kali kurang tumpat, jadi ν udara kira-kira 15 kali <i>lebih besar</i>.</p>
      <p class="hintline">Air daripada persamaan Vogel dan udara daripada hukum Sutherland, kedua-duanya dalam lingkungan 2% daripada jadual.</p>`,
    cam: flat('temp', 6.0), lit: 'muW', look: {}, scene: 'temp',
    fig: "μ melawan suhu, diskalakan kepada 20 °C",
  },
  {
    kicker: '1.4', title: "Bendalir Newton dan bukan Newton", sub: "apabila kelikatan bukan pemalar",
    body: `
      <p class="lede"><b>Bendalir Newton</b> mempunyai satu kelikatan: gandakan kadar ricihan dan tegasan berganda. Air, udara, petrol dan minyak ialah bendalir Newton, dan setiap keputusan dalam buku ini mengandaikannya.</p>
      <p>Banyak bendalir harian bukan begitu. <b>Kelikatan ketara</b>nya, τ dibahagi <i>du</i>/<i>dy</i> (cerun garis merah dari asalan), berubah mengikut kadar:</p>
      <ul>
        <li><b>Penipisan ricih</b>: lebih nipis apabila lebih laju diricih. Cat, sos tomato, darah.</li>
        <li><b>Penebalan ricih</b>: lebih pekat apabila lebih laju diricih. Kanji jagung dalam air.</li>
        <li><b>Plastik Bingham</b>: tidak mengalir langsung sehingga tegasan melepasi tegasan alah τ<sub>y</sub>, kemudian mengalir seperti bendalir Newton. Ubat gigi, mayonis.</li>
      </ul>
      <p>Model biasa untuk dua yang pertama ialah hukum kuasa τ = <i>K</i>(<i>du</i>/<i>dy</i>)<sup><i>n</i></sup>: <i>n</i> &lt; 1 menipis, <i>n</i> &gt; 1 menebal, <i>n</i> = 1 ialah Newton dengan μ = <i>K</i>.</p>
      <p class="hintline">Keempat-empat lengkung itu hipotetikal, dengan pemalar nombor bulat.</p>`,
    cam: flat('rheo', 6.0), lit: 'nonnewton', look: {}, scene: 'rheo',
    fig: "Tegasan ricih melawan kadar ricihan",
  },
  {
    kicker: '1.5', title: "Kebolehmampatan", sub: "betapa sukarnya dimampatkan",
    body: `
      <p class="lede">Tekan turus bendalir dengan tekanan tambahan <i>dp</i> dan isi padunya mengecut sebanyak <i>dV</i>. <b>Modulus pukal</b> ialah tekanan yang diperlukan bagi setiap perubahan pecahan isi padu:</p>
      <div class="eq">${tex(String.raw`E_v = -\frac{dp}{dV/V}`)}</div>
      <p>Modulus air ialah ${f(M.EV_WATER / 1e9, 1)} GPa. Satu atmosfera tambahan (${f(M.BULK.dp / 1000, 1)} kPa) mengecutkannya sebanyak ${f(M.waterStrain() * 1e6, 0)} bahagian per juta. Tekanan yang sama pada udara (pada suhu malar) menjadikan isi padunya separuh: untuk gas unggul pada suhu malar, <i>E<sub>v</sub></i> = <i>p</i>.</p>
      <p>Itulah sebabnya cecair dianggap <b>tak boleh mampat</b>. Gas juga boleh, selagi ia bergerak perlahan berbanding bunyi: di bawah nombor Mach kira-kira 0.3 ketumpatannya berubah kurang daripada kira-kira 5%.</p>
      <p>Modulus pukal juga menentukan laju bunyi, ${tex.inline(String.raw`c = \sqrt{E_v/\rho}`)}: ${f(M.cWater(), 0)} m/s dalam air. Untuk gas unggul ia ialah ${tex.inline(String.raw`c = \sqrt{kRT}`)}, ${f(M.cAir(20), 0)} m/s dalam udara pada 20 °C (<i>k</i> = ${M.K_AIR}).</p>`,
    cam: cam('bulk', 2.8, { dy: 0.6, el: 10 }), lit: 'acol', look: {}, scene: 'bulk',
    fig: "Tekanan yang sama pada air dan udara",
  },
  {
    kicker: '1.6', title: "Tegangan permukaan", sub: "tarikan sepanjang permukaan cecair",
    body: `
      <p class="lede">Molekul pada permukaan cecair hanya mempunyai jiran di satu sisi, jadi permukaan berkelakuan seperti kulit yang diregangkan. Tarikan sepanjangnya, bagi setiap panjang tepi, ialah <b>tegangan permukaan</b> σ (N/m): ${M.SIGMA_W} N/m untuk air melawan udara pada 20 °C.</p>
      <p>Ia menaikkan tekanan dalam titisan sebanyak Δ<i>p</i> = 2σ/<i>R</i> (${f(M.dropDp(0.001), 0)} Pa dalam titisan hujan 1 mm), dan ia mengangkat air naik tiub kaca yang sempit. Imbangkan tarikan permukaan sekeliling bibir, 2π<i>R</i>σ cos θ, dengan berat turus yang naik, γπ<i>R</i>²<i>h</i>:</p>
      <div class="eq">${tex(String.raw`h = \frac{2\sigma\cos\theta}{\gamma R}`)}</div>
      ${rows(["jejari tiub", "0.5 mm", "1 mm", "2 mm"], [["air naik", ...M.RADII.map(R => `${f(M.rise(R) * 1000, 1)} mm`)]])}
      <p>Kurangkan jejari separuh dan kenaikan berganda. Air membasahi kaca bersih (sudut sentuh θ ≈ 0°). Merkuri tidak (θ ≈ ${M.THETA_HG}°), jadi cos θ negatif dan merkuri ditolak ${f(-M.hgRise(0.001) * 1000, 1)} mm <i>ke bawah</i> dalam tiub 1 mm.</p>
      <p class="hintline">Bukan skala sebenar: jejari dilukis 60 kali, ketinggian 40 kali.</p>`,
    cam: cam('capillary', 3.2, { dy: 0.9, dx: -0.1, el: 8 }), lit: 'tubes', look: {}, scene: 'capillary',
    fig: "Kenaikan rerambut dalam tiga tiub",
  },
  {
    kicker: '1.7', title: "Tekanan wap", sub: "pendidihan dan kavitasi",
    body: `
      <p class="lede">Molekul terlepas dari permukaan cecair sehingga wap di atasnya menolak balik sekuat mereka keluar. Tekanan itu ialah <b>tekanan wap</b> <i>p<sub>v</sub></i>, dan ia naik dengan curam mengikut suhu: ${f(M.pVap(20) / 1000, 2)} kPa untuk air pada 20 °C, ${f(M.pVap(60) / 1000, 1)} kPa pada 60 °C, ${f(M.pVap(100) / 1000, 1)} kPa pada 100 °C.</p>
      <p>Cecair <b>mendidih</b> apabila tekanan padanya jatuh kepada tekanan wapnya. Pada aras laut itu ialah 100 °C. Pada kira-kira 1600 m, apabila tekanan udara kira-kira ${f(M.DENVER / 1000, 0)} kPa, air mendidih pada ${f(M.boilAt(M.DENVER), 0)} °C.</p>
      <p>Pendidihan tidak memerlukan haba, hanya tekanan rendah. Dalam aliran laju tekanan boleh jatuh di bawah <i>p<sub>v</sub></i> (Bab 4 menunjukkan sebabnya), dan gelembung wap terbentuk dalam air sejuk lalu runtuh dengan ganas di tempat tekanan pulih. Itulah <b>kavitasi</b>: ia menebuk kipas kapal dan pendesak pam, dan ia mengehadkan betapa rendah mana-mana tekanan dalam aliran cecair boleh pergi.</p>
      <div class="charts">${chart({ x0: 0, x1: 100, y0: 0.5, y1: 120, logy: true, xlabel: "T (°C)", ylabel: "p_v (kPa), skala log", label: "Tekanan wap air pada skala log melawan suhu: hampir garis lurus", h: 140,
        series: [{ pts: sample(T => M.pVap(T) / 1000, 0, 100) }], ticksY: [[1, '1'], [10, '10'], [100, '100']], ticksX: [[0, '0'], [50, '50'], [100, '100']] })}</div>
      <p class="hintline">Daripada persamaan Antoine untuk air, dalam lingkungan 0.5% daripada jadual stim dari 1 hingga 100 °C.</p>`,
    cam: flat('vapor', 6.0), lit: 'pv', look: {}, scene: 'vapor',
    fig: "Tekanan wap air melawan suhu",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  solid: { text: "Blok gel lembut yang dilekatkan pada dua plat. Tegasan ricih τ mencondongkannya ke sudut γ = τ/G, dengan G ialah modulus ricihnya, dan ia berhenti di situ. Alihkan tolakan dan ia melantun kembali.", facts: () => [["tegasan ricih τ", `${M.SHEAR.tau} Pa`], ["modulus ricih G", `${M.SHEAR.Gs} Pa`], ['angle', `${f(M.solidAngle() * 180 / Math.PI, 1)}°, bertahan`]] },
  fluid: { text: "Lapisan bendalir di bawah tegasan yang sama. Plat terus bergerak, dan garis pewarna terus senget: bendalir berubah bentuk pada suatu kadar, bukan sebanyak suatu jumlah. Alihkan tolakan dan pewarna kekal di tempat ia sampai.", facts: s => { const t = M.shearTime(ph('shear', s)); return [["masa diricih", `${f(t, 1)} s`], ["bahagian atas bergerak", `${f(M.SHEAR.U * t * 100, 0)} cm`], ['angle', `${f(M.fluidAngle(t) * 180 / Math.PI, 0)}°, bertambah`]]; } },
  cubes: { text: "Setiap kubus ialah satu liter, 10 cm bagi setiap sisi. Jisimnya dalam kilogram ialah ketumpatannya dalam kg/m³ dibahagi 1000; beratnya ialah γ × 0.001 m³.", facts: () => M.FLUIDS.map(x => [x.name, `${x.mass < 0.01 ? `${f(x.mass * 1000, 2)} g` : `${f(x.mass, 3)} kg`} · ${f(x.mass * M.G, 2)} N`]) },
  plates: { text: "Plat. Setiap satu menyeret minyak, dan minyak menyeret balik padanya dengan τ = μU/h. Tarikan F pada plat atas mengimbangi seretan itu, jadi plat bergerak pada laju mantap.", facts: () => [['U', `${f(C.U, 1)} m/s`], ["jurang h", `${f(C.h * 1000, 0)} mm`], ["τ = μU/h", `${f(M.couetteTau(), 0)} Pa`], ["F = τA", `${f(M.couetteF(), 1)} N`]] },
  profile: { text: "Minyak. Tanpa gelinciran pada kedua-dua plat, jadi laju berubah dari 0 di bawah kepada U di atas secara garis lurus. Setiap lapisan diricih pada kadar yang sama, du/dy = U/h.", facts: () => [["du/dy = U/h", `${f(C.U / C.h, 0)} s⁻¹`], ["μ (SAE 30, 20 °C)", `${C.mu} Pa·s`], ["u pada pertengahan jurang", `${f(M.couetteU(C.h / 2), 1)} m/s`]] },
  muW: { text: "Kelikatan air jatuh kira-kira 2% bagi setiap darjah berhampiran suhu bilik, dan sebanyak faktor enam dari takat beku ke takat didih.", facts: s => { const T = M.tempAt(ph('temp', s)); return [['T', `${f(T, 0)} °C`], ['μ', `${sci(M.muWater(T))} Pa·s`], ["μ/μ(20 °C)", f(M.muWater(T) / W20, 2)]]; } },
  muA: { text: "Kelikatan udara naik dengan suhu, kira-kira seperti punca kuasa dua suhu mutlak pada suhu tinggi (hukum Sutherland).", facts: s => { const T = M.tempAt(ph('temp', s)); return [['T', `${f(T, 0)} °C`], ['μ', `${sci(M.muAir(T))} Pa·s`], ["μ/μ(20 °C)", f(M.muAir(T) / A20, 2)]]; } },
  newton: { text: "Bendalir Newton: garis lurus melalui asalan. Cerunnya ialah kelikatan, sama pada setiap kadar ricihan.", facts: s => { const r = M.rateAt(ph('rheo', s)); return [['du/dy', `${f(r, 1)} s⁻¹`], ['τ', `${f(M.tauNewton(r), 1)} Pa`], ['μ', `${M.RHEO.newton} Pa·s`]]; } },
  nonnewton: { text: "Lengkung bukan Newton. Garis merah dari asalan ke titik penipisan ricih mempunyai kelikatan ketara sebagai cerunnya; perhatikan ia jatuh apabila kadar meningkat.", facts: s => { const r = Math.max(M.rateAt(ph('rheo', s)), 0.1); return [['du/dy', `${f(r, 1)} s⁻¹`], ["penipisan: τ/(du/dy)", `${f(M.apparent(M.tauThin, r), 2)} Pa·s`], ["penebalan: τ/(du/dy)", `${f(M.apparent(M.tauThick, r), 2)} Pa·s`], ["Alah Bingham τ_y", `${M.RHEO.bingham.ty} Pa`]]; } },
  wcol: { text: "Satu meter air. Tekanan tambahan memendekkannya sebanyak ΔV/V = Δp/E_v, beberapa persepuluh milimeter: terlalu kecil untuk dilihat.", facts: s => { const p = M.pushAt(ph('bulk', s)); return [["tekanan tambahan", `${f(p / 1000, 1)} kPa`], ['ΔV/V', `${f(M.waterStrain(p) * 1e6, 1)} × 10⁻⁶`], ["lebih pendek sebanyak", `${f(M.waterStrain(p) * 1000, 3)} mm`]]; } },
  acol: { text: "Satu meter udara pada 1 atm. Pada suhu malar, pV malar, jadi menggandakan tekanan menjadikan isi padu separuh.", facts: s => { const p = M.pushAt(ph('bulk', s)); return [["tekanan tambahan", `${f(p / 1000, 1)} kPa`], ["V/V₀ = p₀/p", f(M.airRatio(p), 3)], ["E_v = p", `${f((M.P_ATM + p) / 1000, 0)} kPa`]]; } },
  tubes: { text: "Tiga tiub kaca bersih dalam air. Permukaan menarik ke atas sekeliling bibir dengan 2πRσ; turus berhenti di tempat beratnya γπR²h menyamainya, jadi h ∝ 1/R.", facts: () => M.RADII.map(R => [`R = ${f(R * 1000, 1)} mm`, `${f(M.rise(R) * 1000, 1)} mm`]) },
  hg: { text: `Merkuri dalam tiub kaca 1 mm. Sudut sentuhnya kira-kira ${M.THETA_HG}°, jadi permukaan menarik ke bawah dan turus berada di bawah paras di luar.`, facts: () => [['σ', `${M.SIGMA_HG} N/m`], ['γ', `${big(M.RHO_HG * M.G)} N/m³`], ['h', `${f(M.hgRise(0.001) * 1000, 1)} mm`]] },
  pv: { text: "Lengkung ialah tempat air dan wapnya wujud bersama. Di bawahnya (tekanan lebih tinggi) air kekal cecair; turunkan tekanan ke lengkung dan ia mendidih.", facts: s => { const T = M.vapTempAt(ph('vapor', s)); return [['T', `${f(T, 0)} °C`], ['p_v', `${f(M.pVap(T) / 1000, 2)} kPa`], ["mendidih pada 84 kPa", `${f(M.boilAt(M.DENVER), 1)} °C`]]; } },
};

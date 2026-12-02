// Chapter 5, page by page: the control volume, and the three conservation laws written for it: mass, momentum
// and energy. Text on the left page; on the right, the camera, the one lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const T = M.TANK, J = M.JET, N = M.NOZ, P = M.PUMP, TU = M.TURB;
const kW = (w, n = 1) => `${f(w / 1000, n)} kW`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Volume atur ", sub: "hukum-hukum kekekalan untuk fluida yang mengalir ",
    body: `
      <p class="lede">Hukum Newton ditulis untuk sebuah <b>sistem</b>: sekumpulan materi yang tetap. Namun air tidak diam di tempat. Pada pompa, nosel, atau mesin jet, fluida mengalir masuk dan keluar, dan yang ingin diketahui insinyur adalah gaya pada perangkatnya atau daya yang diperlukan.</p>
      <p>Jadi gambarlah sebuah <b>volume atur</b>: daerah yang tetap di ruang, dengan perangkat di dalamnya. Air di dalamnya berubah dari saat ke saat. <b>Teorema transpor Reynolds</b> mengubah hukum untuk sistem menjadi hukum untuk volume atur. Untuk besaran <i>B</i> apa pun yang dibawa fluida, dengan <i>b</i> = <i>B</i> per satuan massa,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{dB_\text{sys}}{dt} &= \frac{\partial}{\partial t}\int_\text{CV} \rho\, b\, dV \\ &\quad + \int_\text{CS} \rho\, b\, \mathbf V\cdot\hat{\mathbf n}\, dA\end{aligned}`)}</div>
      <p>Perubahan pada sistem sama dengan perubahan yang tersimpan di dalam kotak ditambah jumlah bersih yang terbawa keluar melalui permukaannya. Pada gambar, air merah, yaitu sistem, mula-mula tepat memenuhi kotak; sesaat kemudian sebagian telah keluar melalui sisi kanan, dan air baru masuk melalui sisi kiri.</p>
      <p>Dengan <i>B</i> sebagai massa, momentum, dan energi, diperoleh tiga persamaan dalam bab ini.</p> `,
    cam: cam('rtt', 1.6, { dy: 0.9, el: 10, az: -16 }), lit: 'system', look: {}, scene: 'rtt',
    fig: "Sistem dan volume atur ",
  },
  {
    kicker: '5.1', title: "Kekekalan massa ", sub: "apa yang masuk, tinggal, atau keluar ",
    body: `
      <p class="lede">Dengan <i>B</i> = massa, <i>dm</i><sub>sys</sub>/<i>dt</i> = 0, dan teorema itu menyatakan bahwa massa yang tersimpan dalam volume atur hanya berubah oleh apa yang melintasi permukaannya:</p>
      <div class="eq">${tex(String.raw`\frac{d}{dt}\int_\text{CV}\rho\,dV = \sum \dot m_\text{in} - \sum \dot m_\text{out}`)}</div>
      <p>Nosel pada Bab 4 adalah kasus tunak: tidak ada yang tersimpan, jadi masuk = keluar. Tangki yang terisi adalah kasus tak tunak. Volume aturnya adalah tangki, dengan ${f(T.Qin * 1000, 0)} L/s masuk dan ${f(T.Qout * 1000, 0)} L/s keluar, pada dasar seluas ${T.A} m²:</p>
      <div class="eq">${tex(String.raw`A\frac{dh}{dt} = Q_\text{in} - Q_\text{out}`)}</div>
      <div class="eq">${tex(String.raw`\frac{dh}{dt} = \frac{${f(T.Qin, 3)} - ${f(T.Qout, 3)}}{${T.A}} = ${f(M.dhdt() * 100, 1)}\ \text{cm/s}`)}</div>
      <p>Dalam ${T.T} s permukaan air naik ${f(M.dhdt() * T.T, 2)} m, dari ${f(T.h0, 1)} menjadi ${f(M.tankH(1), 1)} m. Tukar angkanya dan tangki mengosong; samakan keduanya dan permukaan air bertahan, sebanyak apa pun yang mengalir lewat.</p> `,
    cam: cam('tank', 1.15, { dx: 0.05, dy: 0.95, el: 10, az: -16 }), lit: 'tankc', look: {}, scene: 'tank',
    fig: "Tangki yang terisi ",
  },
  {
    kicker: '5.2', title: "Persamaan momentum ", sub: "gaya dari perubahan aliran momentum ",
    body: `
      <p class="lede">Dengan <i>B</i> = momentum, hukum kedua Newton menjadi: gaya-gaya pada isi volume atur sama dengan laju momentum yang keluar darinya, dikurangi laju momentum yang masuk (ditambah perubahan yang tersimpan, nol pada aliran tunak):</p>
      <div class="eq">${tex(String.raw`\sum \mathbf F = \sum \dot m\,\mathbf V_\text{out} - \sum \dot m\,\mathbf V_\text{in}`)}</div>
      <p>Gaya-gaya itu mencakup tekanan pada permukaan dan dorongan benda padat apa pun yang dipotong oleh permukaan. Ini adalah persamaan vektor; kerjakan satu arah demi satu arah.</p>
      <p>Pancaran berdiameter ${f(J.D * 100, 0)} cm dengan kelajuan ${J.V} m/s membawa ṁ = ρ<i>AV</i> = ${f(M.jetMdot(), 1)} kg/s. Pancaran itu mengenai pelat datar secara tegak lurus dan menyebar ke samping, sehingga meninggalkan pelat tanpa kecepatan arah <i>x</i> sama sekali. Pancaran bebas bertekanan atmosfer di mana-mana, sehingga satu-satunya gaya arah <i>x</i> pada air adalah gaya dari pelat:</p>
      <div class="eq">${tex(String.raw`F = \dot m V = \rho A V^2 = ${f(M.plateF(), 0)}\ \text{N}`)}</div>
      <p>Gaya itu sebanding dengan <i>V</i>²: ketika pancaran pada gambar dipercepat dari 6 ke 12 m/s, gayanya tumbuh dari ${f(M.plateF(6), 0)} menjadi ${f(M.plateF(12), 0)} N.</p> `,
    cam: cam('plate', 1.35, { dx: -0.2, dy: 0.9, el: 8, az: -24 }), lit: 'plate', look: {}, scene: 'plate',
    fig: "Pancaran pada pelat datar ",
  },
  {
    kicker: '5.3', title: "Membelokkan pancaran ", sub: "sudu dan bilah ",
    body: `
      <p class="lede">Sudu melengkung yang halus membelokkan pancaran tanpa memperlambatnya (abaikan gesekan; Bernoulli pada tekanan atmosfer menjaga kelajuannya). Sudu hanya mengubah arah, dan itu membutuhkan gaya.</p>
      <p>Pancaran datang sepanjang sumbu <i>x</i> dan pergi dengan sudut θ. Persamaan momentum pada tiap arah memberikan gaya pada sudu:</p>
      <div class="eq">${tex(String.raw`F_x = \dot m V(1 - \cos\theta)`)}</div>
      <div class="eq">${tex(String.raw`F_y = \dot m V\sin\theta`)}</div>
      ${rows(['θ', 'F_x', 'F_y', 'total'], [60, 90, 180].map(t => [`${t}°`, `${f(M.vaneFx(t), 0)} N`, `${f(M.vaneFy(t), 0)} N`, `${f(M.vaneF(t), 0)} N`]))}
      <p>Membelokkan pancaran lurus ke belakang (θ = 180°) menggandakan gaya pada pelat datar: momentumnya tidak hanya dihentikan, tetapi dibalik. Inilah gagasan di balik setiap bilah turbin, dan di balik mangkuk-mangkuk terbelah pada roda Pelton.</p> `,
    cam: cam('vane', 1.3, { dx: -0.2, dy: 0.95, el: 8, az: -14 }), lit: 'vane', look: {}, scene: 'vane',
    fig: "Pancaran dibelokkan sudu ",
  },
  {
    kicker: '5.4', title: "Sudu yang bergerak ", sub: "daya dari pancaran ",
    body: `
      <p class="lede">Untuk mengambil daya dari pancaran, sudu harus bergerak: gaya pada benda yang diam tidak melakukan usaha. Pasang sudu pada kereta yang menjauhi pancaran dengan kelajuan <i>U</i>, dan bekerjalah dalam kerangka kereta, tempat aliran itu tunak.</p>
      <p>Relatif terhadap kereta, air tiba dengan kelajuan <i>V</i> − <i>U</i>, dan lebih sedikit air yang mengenai sudu tiap detik: ρ<i>A</i>(<i>V</i> − <i>U</i>). Jadi</p>
      <div class="eq">${tex(String.raw`F = \rho A (V - U)^2 (1 - \cos\theta)`)}</div>
      <div class="eq">${tex(String.raw`P = FU`)}</div>
      <p>Pada <i>U</i> = 0 ada gaya tetapi tidak ada daya; pada <i>U</i> = <i>V</i> pancaran tidak pernah mengejar. Di antaranya, <i>dP</i>/<i>dU</i> = 0 memberikan kelajuan terbaik, <i>U</i> = <i>V</i>/3 = ${f(M.MOV_U, 2)} m/s: ${f(M.movF(M.MOV_U), 0)} N dan ${f(M.movP(M.MOV_U), 0)} W, yaitu ${f(M.movP(M.MOV_U) / M.jetPower() * 100, 0)}% dari daya pancaran sebesar ${f(M.jetPower(), 0)} W.</p>
      <div class="charts">${chart({ x0: 0, x1: J.V, y0: 0, y1: 1000, xlabel: "U (m/s) ", ylabel: "daya (W) ", label: "Daya terhadap kelajuan sudu: satu sudu mencapai puncak pada sepertiga kelajuan pancaran, roda bermangkuk pada setengahnya ", h: 150,
        series: [{ pts: sample(U => M.movP(U), 0, J.V), tag: [1.2, M.movP(1.2) + 20, "satu sudu "] }, { pts: sample(U => M.peltonP(U), 0, J.V), cls: 'trend', tag: [6.8, M.peltonP(6.8) + 40, "satu roda "] }],
        marks: [[M.MOV_U, M.movP(M.MOV_U), 'V/3'], [J.V / 2, M.peltonP(J.V / 2), 'V/2', 6, 16]], ticksX: [[0, '0'], [5, '5'], [10, '10']], ticksY: [[500, '500'], [1000, '1000']] })}</div>
      <p><b>Roda Pelton</b> bekerja lebih baik: mangkuk demi mangkuk bertemu pancaran, sehingga seluruh pancaran tertangkap, ṁ = ρ<i>AV</i>. Kelajuan terbaiknya adalah <i>V</i>/2, saat air meninggalkan mangkuk dalam keadaan diam dan seluruh ${f(M.jetPower(), 0)} W terambil (abaikan gesekan).</p> `,
    cam: cam('moving', 1.45, { dx: -0.4, dy: 0.8, el: 8, az: -14 }), lit: 'cart', look: {}, scene: 'moving',
    fig: "Sudu pada kereta ",
  },
  {
    kicker: '5.5', title: "Gaya pada pipa dan nosel ", sub: "tekanan juga berperan ",
    body: `
      <p class="lede">Nosel di ujung pipa mempercepat air, sehingga air harus didorong ke depan. Gambarlah volume atur di sekitar air di dalam nosel dan jumlahkan gaya-gaya arah <i>x</i>: tekanan <i>p</i><sub>1</sub> pada sisi masuk, dorongan nosel <i>F<sub>x</sub></i>, dan tekanan atmosfer (nol terukur) pada ujung keluar.</p>
      <div class="eq">${tex(String.raw`p_1A_1 + F_x = \dot m\,(V_2 - V_1)`)}</div>
      <p>Dengan nosel Bab 4 (${f(N.D1 * 100, 0)} menjadi ${f(N.D2 * 100, 0)} cm, ${f(N.V1, 0)} menjadi ${f(M.nozV2(), 0)} m/s), Bernoulli sampai ke pancaran bebas memberikan <i>p</i><sub>1</sub> = ½ρ(<i>V</i><sub>2</sub>² − <i>V</i><sub>1</sub>²) = ${f(M.nozP1() / 1000, 2)} kPa. Perubahan momentumnya adalah ṁ(<i>V</i><sub>2</sub> − <i>V</i><sub>1</sub>) = ${f(M.nozMdot(), 2)} × ${f(M.nozV2() - N.V1, 0)} N dan gaya tekanannya <i>p</i><sub>1</sub><i>A</i><sub>1</sub> = ${big(M.nozP1())} × ${f(M.area(N.D1), 5)} N, sehingga</p>
      <div class="eq">${tex(String.raw`F_x = ${f(M.nozMdot() * (M.nozV2() - N.V1), 1)} - ${f(M.nozP1() * M.area(N.D1), 1)} = ${f(M.nozFonWater(), 1)}\ \text{N}`)}</div>
      <p>Tandanya mengejutkan: nosel mendorong air <i>ke belakang</i>. Tekanan di belakang air lebih besar daripada yang diperlukan untuk mempercepatnya. Sebagai balasannya, air mendorong nosel sebesar ${f(M.nozBolts(), 0)} N ke arah hilir, dan baut flensa harus menahannya dalam tarikan. Selang pemadam kebakaran menyentak karena alasan yang sama.</p> `,
    cam: cam('nozzle', 1.45, { dx: -0.3, dy: 1.0, el: 10, az: -16 }), lit: 'bolts', look: {}, scene: 'nozzle',
    fig: "Nosel yang dibaut pada pipa ",
  },
  {
    kicker: '5.6', title: "Persamaan energi ", sub: "pompa dan kehilangan tinggi tekan ",
    body: `
      <p class="lede">Dengan <i>B</i> = energi, hukum pertama termodinamika untuk aliran tunak antara sisi masuk 1 dan sisi keluar 2, ditulis dalam tinggi tekan, adalah Bernoulli ditambah dua suku baru:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{p_1}{\gamma} + \frac{V_1^2}{2g} + z_1 + h_p \\ &\quad = \frac{p_2}{\gamma} + \frac{V_2^2}{2g} + z_2 + h_T + h_L\end{aligned}`)}</div>
      <p><i>h<sub>p</sub></i> adalah tinggi tekan yang ditambahkan pompa, <i>h<sub>T</sub></i> tinggi tekan yang diambil turbin, dan <i>h<sub>L</sub></i> tinggi tekan yang hilang akibat gesekan, berubah menjadi kalor. Bab 6 menghitung <i>h<sub>L</sub></i>.</p>
      <p>Pompa mengalirkan ${f(P.Q * 1000, 0)} L/s di antara dua waduk yang berselisih tinggi ${P.dz} m, dengan kehilangan ${P.hL} m akibat gesekan. Dari permukaan ke permukaan, <i>p</i> = 0 dan <i>V</i> ≈ 0, sehingga</p>
      <div class="eq">${tex(String.raw`h_p = (z_2 - z_1) + h_L = ${M.pumpHead()}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`\dot W = \gamma Q h_p = ${f(M.pumpPower() / 1000, 2)}\ \text{kW}`)}</div>
      <p>Itulah daya yang diterima air. Pada efisiensi ${f(P.eta * 100, 0)}%, motor harus memasok ${kW(M.pumpShaft(), 1)}. EGL menunjukkan pembukuannya: datar di waduk, melonjak sebesar <i>h<sub>p</sub></i> di pompa, lalu menurun saat gesekan mengambil ${P.hL} m.</p> `,
    cam: cam('pump', 1.75, { dx: 0.1, dy: 1.15, el: 8, az: -12 }), lit: 'pline', look: {}, scene: 'pump',
    fig: "Pompa mengangkat air ke atas bukit ",
  },
  {
    kicker: '5.7', title: "Turbin ", sub: "mengambil daya dari air yang jatuh ",
    body: `
      <p class="lede">Turbin menjalankan persamaan energi dengan arah sebaliknya: air melepaskan tinggi tekan, dan turbin mengubahnya menjadi kerja poros.</p>
      <p>Air jatuh ${TU.dz} m dari waduk ke sungai di bawah bendungan, sebanyak ${f(TU.Q, 0)} m³/s, dengan kehilangan ${TU.hL} m akibat gesekan di pipa pesat. Dari permukaan ke permukaan,</p>
      <div class="eq">${tex(String.raw`h_T = (z_1 - z_2) - h_L = ${M.turbHead()}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`\dot W = \gamma Q h_T = ${f(M.turbPower() / 1000, 0)}\ \text{kW}`)}</div>
      ${rows(['', 'power'], [["jika tidak ada yang hilang: γQ Δz ", kW(M.turbIdeal(), 0)], ["ke turbin: γQ h_T ", kW(M.turbPower(), 0)], [`ke poros (η = ${TU.eta}) `, kW(M.turbShaft(), 0)]])}
      <p>Daya adalah γ<i>Q</i> kali tinggi tekan, sehingga pembangkit listrik tenaga air membutuhkan air yang sangat banyak atau ketinggian yang besar: pembangkit aliran sungai di sungai besar, atau pembangkit pegunungan dengan jatuhan yang panjang. Efisiensi turbin, di atas 90% pada pembangkit besar, termasuk yang tertinggi di antara semua mesin.</p> `,
    cam: cam('turbine', 1.75, { dx: 0.1, dy: 1.2, el: 8, az: -12 }), lit: 'turb', look: {}, scene: 'turbine',
    fig: "Turbin di bawah bendungan ",
  },
];

export const PLATES = {
  cv: { text: "Volume atur: kotak yang tetap di ruang. Air mengalir masuk melalui sisi kirinya dan keluar melalui sisi kanannya. Isinya berubah; kotaknya tidak. ", facts: () => [['length', `${f(M.RTT.cv[1] - M.RTT.cv[0], 1)} m`], ["aliran masuk = aliran keluar ", "aliran tunak "]] },
  system: { text: "Sistem: air yang memenuhi kotak pada satu saat, diikuti ke mana pun ia bergerak. Hukum Newton berlaku untuknya. ", facts: s => [["telah pergi ", `${f(M.rttShift(ph('rtt', s)), 2)} m`], ["masih di dalam kotak ", `${f(M.rttInside(ph('rtt', s)) * 100, 0)}%`]] },
  tankc: { text: "Volume atur adalah seluruh tangki. Massa di dalamnya bertambah sebesar ρ(Q_in − Q_out). ", facts: s => { const u = ph('tank', s); return [['t', `${f(M.tankT(u), 0)} s`], ['h', `${f(M.tankH(u), 2)} m`], ['dh/dt', `${f(M.dhdt() * 100, 1)} cm/s`]]; } },
  flows: { text: "Dua tempat air melintasi permukaan tangki. Hanya selisihnya yang memengaruhi tinggi permukaan air. ", facts: () => [['Q_in', `${f(T.Qin * 1000, 0)} L/s`], ['Q_out', `${f(T.Qout * 1000, 0)} L/s`], ['net', `${f((T.Qin - T.Qout) * 1000, 0)} L/s masuk `]] },
  jetp: { text: "Pancaran bebas: tekanan atmosfer di dalamnya, sehingga tidak ada gaya tekanan yang bekerja padanya sepanjang x. Ia membawa momentum sebesar ṁV. ", facts: s => { const V = M.plateV(ph('plate', s)); return [['V', `${f(V, 1)} m/s`], ["ṁ = ρAV ", `${f(M.RHO * M.jetA() * V, 1)} kg/s`], ['ṁV', `${f(M.plateF(V), 0)} N`]]; } },
  plate: { text: "Pelat menghentikan momentum-x pancaran. Gaya yang dirasakannya adalah aliran momentum yang dihilangkannya, ρAV². ", facts: s => { const V = M.plateV(ph('plate', s)); return [['F', `${f(M.plateF(V), 0)} N`], ["pada 10 m/s ", `${f(M.plateF(), 0)} N`]]; } },
  vjet: { text: "Pancaran masuk ke sudu, dan keluar darinya: kelajuan sama, arah baru. ", facts: () => [['ṁ', `${f(M.jetMdot(), 1)} kg/s`], ['V', `${J.V} m/s`]] },
  vane: { text: "Gaya pada sudu: sepanjang pancaran, ṁV(1 − cos θ); melintang terhadapnya, ṁV sin θ, ke sisi tempat pancaran berasal. ", facts: s => { const t = M.vaneTheta(ph('vane', s)); return [['θ', `${f(t, 0)}°`], ['F_x', `${f(M.vaneFx(t), 0)} N`], ['F_y', `${f(M.vaneFy(t), 0)} N`], ['total', `${f(M.vaneF(t), 0)} N`]]; } },
  mjet: { text: "Nosel yang tetap. Air mengenai kereta dengan kelajuan V − U relatif terhadapnya, dan meninggalkan sudu dengan kelajuan V − U ke belakang, relatif terhadap kereta. ", facts: () => [['V', `${J.V} m/s`], ["V − U ", `${f(J.V - M.MOV_U, 2)} m/s`], ["pergi, dilihat dari tanah ", `${f(J.V - 2 * M.MOV_U, 2)} m/s ke belakang`]] },
  cart: { text: "Sudu membelokkan air 180° dan terdorong maju oleh F = ρA(V − U)²(1 − cos θ). Pada U = V/3 daya FU paling besar. ", facts: () => [['U', `${f(M.MOV_U, 2)} m/s`], ['F', `${f(M.movF(M.MOV_U), 0)} N`], ["P = FU ", `${f(M.movP(M.MOV_U), 0)} W`], ["daya pancaran ", `${f(M.jetPower(), 0)} W`]] },
  noz: { text: "Volume atur memuat air di dalam nosel. Tekanan mendorongnya masuk di sisi masuk; air keluar lebih cepat melalui ujung keluar. ", facts: () => [['p₁', `${f(M.nozP1() / 1000, 2)} kPa`], ['p₁A₁', `${f(M.nozP1() * M.area(N.D1), 1)} N`], ["ṁ(V₂ − V₁) ", `${f(M.nozMdot() * (M.nozV2() - N.V1), 1)} N`]] },
  bolts: { text: "Air mendorong nosel ke arah hilir; enam baut menahannya, dalam tarikan. ", facts: () => [["gaya pada nosel ", `${f(M.nozBolts(), 1)} N`], ["per baut ", `${f(M.nozBolts() / 6, 1)} N`]] },
  res: { text: "Kedua permukaan bertekanan atmosfer dan hampir diam, sehingga tinggi tekannya hanyalah ketinggiannya. ", facts: () => [["Δz ", `${P.dz} m`], ['Q', `${f(P.Q * 1000, 0)} L/s`]] },
  pumpu: { text: "Impeler berputar dan melemparkan air ke luar, menaikkan tekanannya: h_p meter tinggi tekan. ", facts: () => [['h_p', `${M.pumpHead()} m`], ["ke air ", kW(M.pumpPower(), 2)], [`poros (η = ${P.eta}) `, kW(M.pumpShaft(), 2)]] },
  pline: { text: "EGL: datar di waduk bawah, naik h_p di pompa, turun h_L sepanjang pipa hingga permukaan waduk atas. ", facts: () => [['h_p', `${M.pumpHead()} m`], ['h_L', `${P.hL} m`], ["Δz ", `${P.dz} m`]] },
  dam: { text: `Permukaan waduk dan air hilir berselisih ${TU.dz} m, keduanya bertekanan atmosfer.`, facts: () => [["Δz ", `${TU.dz} m`], ['Q', `${f(TU.Q, 0)} m³/s`]] },
  turb: { text: "Runner berputar saat air melewatinya, menggerakkan generator di atasnya. Air keluar dengan tinggi tekan lebih rendah sebesar h_T. ", facts: () => [['h_T', `${M.turbHead()} m`], ["menuju turbin", kW(M.turbPower(), 0)], [`ke poros (η = ${TU.eta}) `, kW(M.turbShaft(), 0)]] },
  tline: { text: "EGL menurun sebesar h_L di pipa pesat, lalu turun sebesar h_T di turbin, sampai ke air hilir. ", facts: () => [['h_L', `${TU.hL} m`], ['h_T', `${M.turbHead()} m`]] },
};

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
    kicker: "Bab 5", title: "Isi padu kawalan", sub: "hukum keabadian untuk bendalir mengalir",
    body: `
      <p class="lede">Hukum Newton ditulis untuk sebuah <b>sistem</b>: seketul jirim yang tetap. Tetapi air tidak kekal di tempatnya. Pam, muncung atau enjin jet mempunyai bendalir yang mengalir masuk dan keluar, dan yang jurutera mahu ketahui ialah daya pada perkakasan itu atau kuasa yang diperlukan.</p>
      <p>Jadi lukis sebuah <b>isi padu kawalan</b>: kawasan yang tetap dalam ruang, dengan perkakasan di dalamnya. Air di dalamnya berubah dari saat ke saat. <b>Teorem pengangkutan Reynolds</b> menukarkan hukum untuk sistem menjadi hukum untuk isi padu kawalan. Bagi sebarang kuantiti <i>B</i> yang dibawa oleh bendalir, dengan <i>b</i> = <i>B</i> per unit jisim,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{dB_\text{sys}}{dt} &= \frac{\partial}{\partial t}\int_\text{CV} \rho\, b\, dV \\ &\quad + \int_\text{CS} \rho\, b\, \mathbf V\cdot\hat{\mathbf n}\, dA\end{aligned}`)}</div>
      <p>Perubahan bagi sistem sama dengan perubahan yang tersimpan di dalam kotak ditambah jumlah bersih yang dibawa keluar melalui permukaannya. Dalam rajah, air merah, iaitu sistem, pada mulanya mengisi kotak itu dengan tepat; seketika kemudian sebahagiannya telah keluar melalui muka kanan, dan air baharu telah masuk melalui muka kiri.</p>
      <p>Dengan <i>B</i> sebagai jisim, momentum dan tenaga, ini memberikan tiga persamaan bab ini.</p>`,
    cam: cam('rtt', 1.6, { dy: 0.9, el: 10, az: -16 }), lit: 'system', look: {}, scene: 'rtt',
    fig: "Sistem dan isi padu kawalan",
  },
  {
    kicker: '5.1', title: "Keabadian jisim", sub: "apa yang masuk, tinggal atau keluar",
    body: `
      <p class="lede">Dengan <i>B</i> = jisim, <i>dm</i><sub>sys</sub>/<i>dt</i> = 0, dan teorem itu menyatakan bahawa jisim yang tersimpan dalam isi padu kawalan hanya berubah mengikut apa yang merentasi permukaannya:</p>
      <div class="eq">${tex(String.raw`\frac{d}{dt}\int_\text{CV}\rho\,dV = \sum \dot m_\text{in} - \sum \dot m_\text{out}`)}</div>
      <p>Muncung dalam Bab 4 ialah kes mantap: tiada yang tersimpan, jadi masuk = keluar. Tangki yang sedang diisi ialah kes tak mantap. Isi padu kawalannya ialah tangki itu, dengan ${f(T.Qin * 1000, 0)} L/s masuk dan ${f(T.Qout * 1000, 0)} L/s keluar, pada lantai seluas ${T.A} m²:</p>
      <div class="eq">${tex(String.raw`A\frac{dh}{dt} = Q_\text{in} - Q_\text{out}`)}</div>
      <div class="eq">${tex(String.raw`\frac{dh}{dt} = \frac{${f(T.Qin, 3)} - ${f(T.Qout, 3)}}{${T.A}} = ${f(M.dhdt() * 100, 1)}\ \text{cm/s}`)}</div>
      <p>Dalam ${T.T} s paras air naik ${f(M.dhdt() * T.T, 2)} m, daripada ${f(T.h0, 1)} kepada ${f(M.tankH(1), 1)} m. Tukar nombor itu dan tangki menjadi kosong; jadikan keduanya sama dan paras air kekal, walau berapa banyak yang mengalir melaluinya.</p>`,
    cam: cam('tank', 1.15, { dx: 0.05, dy: 0.95, el: 10, az: -16 }), lit: 'tankc', look: {}, scene: 'tank',
    fig: "Tangki yang sedang diisi",
  },
  {
    kicker: '5.2', title: "Persamaan momentum", sub: "daya daripada perubahan aliran momentum",
    body: `
      <p class="lede">Dengan <i>B</i> = momentum, hukum kedua Newton menjadi: daya pada apa yang berada di dalam isi padu kawalan sama dengan kadar momentum meninggalkannya, tolak kadar momentum masuk (ditambah sebarang perubahan tersimpan, sifar dalam aliran mantap):</p>
      <div class="eq">${tex(String.raw`\sum \mathbf F = \sum \dot m\,\mathbf V_\text{out} - \sum \dot m\,\mathbf V_\text{in}`)}</div>
      <p>Daya itu termasuk tekanan pada permukaan dan tolakan sebarang pepejal yang dipotong oleh permukaan itu. Ini ialah persamaan vektor; selesaikan satu arah pada satu masa.</p>
      <p>Pancutan ${f(J.D * 100, 0)} cm pada ${J.V} m/s membawa ṁ = ρ<i>AV</i> = ${f(M.jetMdot(), 1)} kg/s. Ia menghentam plat rata secara tepat dan terbentang ke sisi, meninggalkan plat tanpa sebarang halaju-<i>x</i>. Pancutan bebas berada pada tekanan atmosfera di mana-mana, jadi satu-satunya daya-<i>x</i> pada air ialah daya daripada plat:</p>
      <div class="eq">${tex(String.raw`F = \dot m V = \rho A V^2 = ${f(M.plateF(), 0)}\ \text{N}`)}</div>
      <p>Daya itu berubah mengikut <i>V</i>²: apabila pancutan dalam rajah bertambah laju daripada 6 kepada 12 m/s, daya meningkat daripada ${f(M.plateF(6), 0)} kepada ${f(M.plateF(12), 0)} N.</p>`,
    cam: cam('plate', 1.35, { dx: -0.2, dy: 0.9, el: 8, az: -24 }), lit: 'plate', look: {}, scene: 'plate',
    fig: "Pancutan pada plat rata",
  },
  {
    kicker: '5.3', title: "Membelokkan pancutan", sub: "bilah dan bilah turbin",
    body: `
      <p class="lede">Bilah melengkung yang licin membelokkan pancutan tanpa memperlahankannya (mengabaikan geseran, Bernoulli pada tekanan atmosfera mengekalkan lajunya). Ia hanya mengubah arah, dan itu memerlukan daya.</p>
      <p>Pancutan masuk sepanjang <i>x</i> dan keluar pada sudut θ. Persamaan momentum dalam setiap arah memberikan daya pada bilah:</p>
      <div class="eq">${tex(String.raw`F_x = \dot m V(1 - \cos\theta)`)}</div>
      <div class="eq">${tex(String.raw`F_y = \dot m V\sin\theta`)}</div>
      ${rows(['θ', 'F_x', 'F_y', 'total'], [60, 90, 180].map(t => [`${t}°`, `${f(M.vaneFx(t), 0)} N`, `${f(M.vaneFy(t), 0)} N`, `${f(M.vaneF(t), 0)} N`]))}
      <p>Membelokkan pancutan terus ke belakang (θ = 180°) menggandakan daya plat rata: momentum bukan sahaja dihentikan tetapi dibalikkan. Inilah idea di sebalik setiap bilah turbin, dan di sebalik baldi terbelah roda Pelton.</p>`,
    cam: cam('vane', 1.3, { dx: -0.2, dy: 0.95, el: 8, az: -14 }), lit: 'vane', look: {}, scene: 'vane',
    fig: "Pancutan yang dibelokkan oleh bilah",
  },
  {
    kicker: '5.4', title: "Bilah yang bergerak", sub: "kuasa daripada pancutan",
    body: `
      <p class="lede">Untuk mengambil kuasa daripada pancutan, bilah mesti bergerak: daya pada sesuatu yang diam tidak melakukan kerja. Letakkan bilah pada troli yang bergerak menjauhi pancutan pada <i>U</i>, dan bekerja dalam kerangka troli, yang aliran di dalamnya mantap.</p>
      <p>Relatif kepada troli, air tiba pada <i>V</i> − <i>U</i>, dan kurang air yang mengenai bilah setiap saat: ρ<i>A</i>(<i>V</i> − <i>U</i>). Jadi</p>
      <div class="eq">${tex(String.raw`F = \rho A (V - U)^2 (1 - \cos\theta)`)}</div>
      <div class="eq">${tex(String.raw`P = FU`)}</div>
      <p>Pada <i>U</i> = 0 ada daya tetapi tiada kuasa; pada <i>U</i> = <i>V</i> pancutan tidak pernah mengejar. Di antaranya, <i>dP</i>/<i>dU</i> = 0 memberikan laju terbaik, <i>U</i> = <i>V</i>/3 = ${f(M.MOV_U, 2)} m/s: ${f(M.movF(M.MOV_U), 0)} N dan ${f(M.movP(M.MOV_U), 0)} W, iaitu ${f(M.movP(M.MOV_U) / M.jetPower() * 100, 0)}% daripada ${f(M.jetPower(), 0)} W kuasa pancutan.</p>
      <div class="charts">${chart({ x0: 0, x1: J.V, y0: 0, y1: 1000, xlabel: "U (m/s)", ylabel: "kuasa (W)", label: "Kuasa melawan laju bilah: satu bilah mencapai puncak pada satu pertiga laju pancutan, roda baldi pada separuh", h: 150,
        series: [{ pts: sample(U => M.movP(U), 0, J.V), tag: [1.2, M.movP(1.2) + 20, "satu bilah"] }, { pts: sample(U => M.peltonP(U), 0, J.V), cls: 'trend', tag: [6.8, M.peltonP(6.8) + 40, "satu roda"] }],
        marks: [[M.MOV_U, M.movP(M.MOV_U), 'V/3'], [J.V / 2, M.peltonP(J.V / 2), 'V/2', 6, 16]], ticksX: [[0, '0'], [5, '5'], [10, '10']], ticksY: [[500, '500'], [1000, '1000']] })}</div>
      <p><b>Roda Pelton</b> lebih baik: satu baldi demi satu baldi bertemu pancutan, jadi semuanya ditangkap, ṁ = ρ<i>AV</i>. Laju terbaiknya ialah <i>V</i>/2, apabila air meninggalkan baldi dalam keadaan pegun dan semua ${f(M.jetPower(), 0)} W diambil (mengabaikan geseran).</p>`,
    cam: cam('moving', 1.45, { dx: -0.4, dy: 0.8, el: 8, az: -14 }), lit: 'cart', look: {}, scene: 'moving',
    fig: "Bilah pada troli",
  },
  {
    kicker: '5.5', title: "Daya pada paip dan muncung", sub: "tekanan juga diambil kira",
    body: `
      <p class="lede">Muncung di hujung paip melajukan air, jadi air mesti ditolak ke hadapan. Lukis isi padu kawalan mengelilingi air di dalam muncung dan jumlahkan daya-<i>x</i>: tekanan <i>p</i><sub>1</sub> pada muka masuk, tolakan muncung <i>F<sub>x</sub></i>, dan tekanan atmosfera (sifar tolok) pada keluaran.</p>
      <div class="eq">${tex(String.raw`p_1A_1 + F_x = \dot m\,(V_2 - V_1)`)}</div>
      <p>Menggunakan muncung Bab 4 (${f(N.D1 * 100, 0)} kepada ${f(N.D2 * 100, 0)} cm, ${f(N.V1, 0)} kepada ${f(M.nozV2(), 0)} m/s), Bernoulli hingga pancutan bebas memberikan <i>p</i><sub>1</sub> = ½ρ(<i>V</i><sub>2</sub>² − <i>V</i><sub>1</sub>²) = ${f(M.nozP1() / 1000, 2)} kPa. Perubahan momentum ialah ṁ(<i>V</i><sub>2</sub> − <i>V</i><sub>1</sub>) = ${f(M.nozMdot(), 2)} × ${f(M.nozV2() - N.V1, 0)} N dan daya tekanan <i>p</i><sub>1</sub><i>A</i><sub>1</sub> = ${big(M.nozP1())} × ${f(M.area(N.D1), 5)} N, jadi</p>
      <div class="eq">${tex(String.raw`F_x = ${f(M.nozMdot() * (M.nozV2() - N.V1), 1)} - ${f(M.nozP1() * M.area(N.D1), 1)} = ${f(M.nozFonWater(), 1)}\ \text{N}`)}</div>
      <p>Tandanya memeranjatkan: muncung menolak air <i>ke belakang</i>. Tekanan di belakang air lebih daripada yang diperlukan untuk melajukannya. Sebagai balasan, air menolak muncung ${f(M.nozBolts(), 0)} N ke hilir, dan bolt bebibir mesti menahannya dalam tegangan. Hos bomba menyentak atas sebab yang sama.</p>`,
    cam: cam('nozzle', 1.45, { dx: -0.3, dy: 1.0, el: 10, az: -16 }), lit: 'bolts', look: {}, scene: 'nozzle',
    fig: "Muncung yang dibolt pada paip",
  },
  {
    kicker: '5.6', title: "Persamaan tenaga", sub: "pam dan kehilangan turus",
    body: `
      <p class="lede">Dengan <i>B</i> = tenaga, hukum pertama termodinamik untuk aliran mantap antara masukan 1 dan keluaran 2, ditulis dalam turus, ialah Bernoulli ditambah dua sebutan baharu:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{p_1}{\gamma} + \frac{V_1^2}{2g} + z_1 + h_p \\ &\quad = \frac{p_2}{\gamma} + \frac{V_2^2}{2g} + z_2 + h_T + h_L\end{aligned}`)}</div>
      <p><i>h<sub>p</sub></i> ialah turus yang ditambah oleh pam, <i>h<sub>T</sub></i> turus yang diambil oleh turbin, dan <i>h<sub>L</sub></i> turus yang hilang akibat geseran, bertukar menjadi haba. Bab 6 mengira <i>h<sub>L</sub></i>.</p>
      <p>Pam ${f(P.Q * 1000, 0)} L/s antara dua takungan yang berjarak ${P.dz} m, kehilangan ${P.hL} m akibat geseran. Dari permukaan ke permukaan, <i>p</i> = 0 dan <i>V</i> ≈ 0, jadi</p>
      <div class="eq">${tex(String.raw`h_p = (z_2 - z_1) + h_L = ${M.pumpHead()}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`\dot W = \gamma Q h_p = ${f(M.pumpPower() / 1000, 2)}\ \text{kW}`)}</div>
      <p>Itulah kuasa yang diterima oleh air. Pada kecekapan ${f(P.eta * 100, 0)}%, motor mesti membekalkan ${kW(M.pumpShaft(), 1)}. EGL menunjukkan pengiraannya: rata dalam takungan, lonjakan <i>h<sub>p</sub></i> pada pam, kemudian cerun menurun apabila geseran mengambil ${P.hL} m.</p>`,
    cam: cam('pump', 1.75, { dx: 0.1, dy: 1.15, el: 8, az: -12 }), lit: 'pline', look: {}, scene: 'pump',
    fig: "Pam yang mengangkat air ke atas bukit",
  },
  {
    kicker: '5.7', title: "Turbin", sub: "mengambil kuasa daripada air yang jatuh",
    body: `
      <p class="lede">Turbin menjalankan persamaan tenaga ke arah sebaliknya: air melepaskan turus, dan turbin menukarkannya menjadi kerja aci.</p>
      <p>Air jatuh ${TU.dz} m dari takungan ke sungai di bawah empangan, sebanyak ${f(TU.Q, 0)} m³/s, kehilangan ${TU.hL} m akibat geseran dalam penstok. Dari permukaan ke permukaan,</p>
      <div class="eq">${tex(String.raw`h_T = (z_1 - z_2) - h_L = ${M.turbHead()}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`\dot W = \gamma Q h_T = ${f(M.turbPower() / 1000, 0)}\ \text{kW}`)}</div>
      ${rows(['', 'power'], [["jika tiada yang hilang: γQ Δz", kW(M.turbIdeal(), 0)], ["kepada turbin: γQ h_T", kW(M.turbPower(), 0)], [`kepada aci (η = ${TU.eta})`, kW(M.turbShaft(), 0)]])}
      <p>Kuasa ialah γ<i>Q</i> kali turus, jadi loji hidro memerlukan sama ada air yang sangat banyak atau ketinggian yang besar: loji aliran sungai pada sungai besar, atau loji gunung dengan jatuhan yang panjang. Kecekapan turbin, melebihi 90% dalam loji besar, antara yang tertinggi bagi mana-mana mesin.</p>`,
    cam: cam('turbine', 1.75, { dx: 0.1, dy: 1.2, el: 8, az: -12 }), lit: 'turb', look: {}, scene: 'turbine',
    fig: "Turbin di bawah empangan",
  },
];

export const PLATES = {
  cv: { text: "Isi padu kawalan: kotak yang tetap dalam ruang. Air mengalir masuk melalui muka kirinya dan keluar melalui muka kanannya. Kandungannya berubah; kotak itu tidak.", facts: () => [['length', `${f(M.RTT.cv[1] - M.RTT.cv[0], 1)} m`], ["aliran masuk = aliran keluar", "aliran mantap"]] },
  system: { text: "Sistem: air yang mengisi kotak pada satu ketika, diikuti ke mana-mana ia bergerak. Hukum Newton terpakai padanya.", facts: s => [["telah bergerak", `${f(M.rttShift(ph('rtt', s)), 2)} m`], ["masih dalam kotak", `${f(M.rttInside(ph('rtt', s)) * 100, 0)}%`]] },
  tankc: { text: "Isi padu kawalan ialah seluruh tangki. Jisim di dalamnya bertambah pada ρ(Q_in − Q_out).", facts: s => { const u = ph('tank', s); return [['t', `${f(M.tankT(u), 0)} s`], ['h', `${f(M.tankH(u), 2)} m`], ['dh/dt', `${f(M.dhdt() * 100, 1)} cm/s`]]; } },
  flows: { text: "Dua tempat air merentasi permukaan tangki. Hanya bezanya yang penting untuk paras air.", facts: () => [['Q_in', `${f(T.Qin * 1000, 0)} L/s`], ['Q_out', `${f(T.Qout * 1000, 0)} L/s`], ['net', `${f((T.Qin - T.Qout) * 1000, 0)} L/s masuk`]] },
  jetp: { text: "Pancutan bebas: tekanan atmosfera di dalamnya, jadi tiada daya tekanan bertindak padanya sepanjang x. Ia membawa momentum pada ṁV.", facts: s => { const V = M.plateV(ph('plate', s)); return [['V', `${f(V, 1)} m/s`], ["ṁ = ρAV", `${f(M.RHO * M.jetA() * V, 1)} kg/s`], ['ṁV', `${f(M.plateF(V), 0)} N`]]; } },
  plate: { text: "Plat menghentikan momentum-x pancutan. Daya yang dirasainya ialah aliran momentum yang disingkirkannya, ρAV².", facts: s => { const V = M.plateV(ph('plate', s)); return [['F', `${f(M.plateF(V), 0)} N`], ["pada 10 m/s", `${f(M.plateF(), 0)} N`]]; } },
  vjet: { text: "Pancutan masuk ke bilah, dan keluar daripadanya: laju yang sama, arah yang baharu.", facts: () => [['ṁ', `${f(M.jetMdot(), 1)} kg/s`], ['V', `${J.V} m/s`]] },
  vane: { text: "Daya pada bilah: sepanjang pancutan, ṁV(1 − cos θ); melintangnya, ṁV sin θ, ke arah sisi tempat pancutan itu datang.", facts: s => { const t = M.vaneTheta(ph('vane', s)); return [['θ', `${f(t, 0)}°`], ['F_x', `${f(M.vaneFx(t), 0)} N`], ['F_y', `${f(M.vaneFy(t), 0)} N`], ['total', `${f(M.vaneF(t), 0)} N`]]; } },
  mjet: { text: "Muncung tetap. Air menangkap troli pada V − U relatif kepadanya, dan meninggalkan bilah pada V − U ke belakang, relatif kepada troli.", facts: () => [['V', `${J.V} m/s`], ["V − U", `${f(J.V - M.MOV_U, 2)} m/s`], ["keluar, dari tanah", `${f(J.V - 2 * M.MOV_U, 2)} m/s ke belakang`]] },
  cart: { text: "Bilah membelokkan air 180° dan ditolak ke hadapan oleh F = ρA(V − U)²(1 − cos θ). Pada U = V/3 kuasa FU paling besar.", facts: () => [['U', `${f(M.MOV_U, 2)} m/s`], ['F', `${f(M.movF(M.MOV_U), 0)} N`], ["P = FU", `${f(M.movP(M.MOV_U), 0)} W`], ["kuasa pancutan", `${f(M.jetPower(), 0)} W`]] },
  noz: { text: "Isi padu kawalan memegang air dalam muncung. Tekanan menolaknya masuk pada masukan; ia keluar lebih laju melalui keluaran.", facts: () => [['p₁', `${f(M.nozP1() / 1000, 2)} kPa`], ['p₁A₁', `${f(M.nozP1() * M.area(N.D1), 1)} N`], ["ṁ(V₂ − V₁)", `${f(M.nozMdot() * (M.nozV2() - N.V1), 1)} N`]] },
  bolts: { text: "Air menolak muncung ke hilir; enam bolt menahannya, dalam tegangan.", facts: () => [["daya pada muncung", `${f(M.nozBolts(), 1)} N`], ["setiap bolt", `${f(M.nozBolts() / 6, 1)} N`]] },
  res: { text: "Kedua-dua permukaan berada pada tekanan atmosfera dan hampir pegun, jadi turus keduanya hanyalah ketinggian masing-masing.", facts: () => [["Δz", `${P.dz} m`], ['Q', `${f(P.Q * 1000, 0)} L/s`]] },
  pumpu: { text: "Pendesak berputar dan melontarkan air ke luar, menaikkan tekanannya: h_p meter turus.", facts: () => [['h_p', `${M.pumpHead()} m`], ["kepada air", kW(M.pumpPower(), 2)], [`aci (η = ${P.eta})`, kW(M.pumpShaft(), 2)]] },
  pline: { text: "EGL: rata dalam takungan bawah, naik h_p pada pam, turun h_L sepanjang paip ke permukaan takungan atas.", facts: () => [['h_p', `${M.pumpHead()} m`], ['h_L', `${P.hL} m`], ["Δz", `${P.dz} m`]] },
  dam: { text: `Permukaan takungan dan air hilir berjarak ${TU.dz} m, kedua-duanya pada tekanan atmosfera.`, facts: () => [["Δz", `${TU.dz} m`], ['Q', `${f(TU.Q, 0)} m³/s`]] },
  turb: { text: "Pelari berputar apabila air melepasinya, memacu penjana di atas. Air keluar dengan turus h_T lebih rendah.", facts: () => [['h_T', `${M.turbHead()} m`], ["ke turbin", kW(M.turbPower(), 0)], [`kepada aci (η = ${TU.eta})`, kW(M.turbShaft(), 0)]] },
  tline: { text: "EGL menurun sebanyak h_L dalam penstok, kemudian jatuh sebanyak h_T pada turbin, hingga ke air hilir.", facts: () => [['h_L', `${TU.hL} m`], ['h_T', `${M.turbHead()} m`]] },
};

// Chapter 7, page by page (after the AP Physics 1 organizer, Unit 8, with the AP Physics C additions). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, V_SCALE, A_SCALE, F_LIGHT, F_HEAVY, F_SHAPES, RACE_V, F_PAX, F_WRENCH, F_SLIP, P_SCALE, LP_SCALE } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const dg = r => (r * 180 / Math.PI).toFixed(1);
const cm = s => `${(s * 100).toFixed(s * 100 < 1 ? 1 : 0)} cm`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
const sx = (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, zero = false }) {
  const X = x => sx(x, x0, x1), Y = y => sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${X(s.tag[0]) + 4}" y="${Y(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${X(x)}" cy="${Y(y)}" r="3.5"/><text class="ax" x="${X(x) + dx}" y="${Y(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${Y(0)}" y2="${Y(0)}"/>` : ''}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${Y(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${Y(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
export const CH = { sx, sy };
const curvePts = (fn, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// race: where the energy goes, a stacked bar per racer
function energyBars() {
  const bw = W - 150 - P.r, rowH = 30, top = 22, mgh = M.RACE.m * M.G * M.RACE.h;
  const rows = M.RACE.list.map((o, i) => {
    const kt = 1 / (1 + o.f), y = top + i * rowH;
    return `<text class="ax" x="${140}" y="${y + 14}" text-anchor="end">${o.name}</text>
      <rect class="bar" x="150" y="${y}" width="${(bw * kt).toFixed(1)}" height="18"/>
      <rect x="${(150 + bw * kt).toFixed(1)}" y="${y}" width="${(bw * (1 - kt)).toFixed(1)}" height="18" fill="${COLOR.mid}"/>
      <text class="ax" x="${155}" y="${y + 13}">${Math.round(kt * 100)}%</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${top + 4 * rowH + 22}" role="img" aria-label="Porsi energi kinetik translasi dan rotasi untuk setiap benda yang berlomba">
    <text class="lab" x="150" y="14">mgh = ${f(mgh)} J di dasar →</text>${rows}
    <rect class="bar" x="150" y="${top + 4 * rowH + 4}" width="12" height="10"/><text class="ax" x="168" y="${top + 4 * rowH + 13}">½mv² (bergerak maju)</text>
    <rect x="290" y="${top + 4 * rowH + 4}" width="12" height="10" fill="${COLOR.mid}"/><text class="ax" x="308" y="${top + 4 * rowH + 13}">½Iω² (berputar)</text>
  </svg>`;
}

const at = (k, dy = 0.5) => [STATIONS[k], dy, 0];
const R0 = M.ROD, PX = M.PAX.list, WR = M.WRENCH, B = M.BOWL, IM = M.IMP.list, HT = M.HIT;
const D = M.DOOR.cases, [ring, discS, sphere] = M.SHAPES.list, sk0 = M.skater(0.2), sk1 = M.skater(4);

export const PAGES = [
  {
    kicker: "Bab 7", title: "Rotasi", sub: "berputar, dalam bahasa gerak",
    body: `
      <p class="lede">Setiap titik pada roda yang berputar menempuh <b>sudut</b> θ (dalam radian) yang sama dalam waktu yang sama. Jadi kita menggambarkan seluruh roda dengan sudut: ${tex.inline(String.raw`\omega = \frac{\Delta\theta}{\Delta t}`)} dalam rad/s, ${tex.inline(String.raw`\alpha = \frac{\Delta\omega}{\Delta t}`)} dalam rad/s².</p>
      <p>Berlawanan arah jarum jam bernilai positif. Roda ini dipercepat dengan ${f(M.WHEEL.alpha, 1)} rad/s², lalu direm dengan laju yang sama. Saat dipercepat, ω dan α memiliki <b>tanda yang sama</b>; saat diperlambat, tandanya <b>berlawanan</b>. Persamaan kinematika tetap berlaku dengan x → θ, v → ω, a → α:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\omega = \omega_0 + \alpha t`)}</td><td>tanpa Δθ</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta\theta = \omega_0 t + \tfrac12\alpha t^2`)}</td><td>tanpa ω</td></tr>
        <tr><td>${tex.inline(String.raw`\omega^2 = \omega_0^2 + 2\alpha\Delta\theta`)}</td><td>tanpa t</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 4.8, y0: 0, y1: 4, xlabel: "waktu (s)", ylabel: "ω (rad/s)", cursors: ['wheelW'], label: "Kecepatan sudut terhadap waktu: naik, lalu turun",
        series: [{ pts: curvePts(t => M.wheel(t).w, 0, M.WHEEL.run, 48), tag: [0.5, 1.6, "α > 0"] }, { cls: 'trend', pts: [], tag: [3.5, 2.4, "α < 0"] }] })}</div>
      <p class="hintline">Klik roda untuk melihat sudut yang telah ditempuhnya.</p>`,
    cam: { target: [STATIONS.wheel, 1.15, 0], az: -14, el: 6, dist: 7.2 }, lit: 'wheel', scene: 'wheel', look: {},
    fig: "Roda yang dipercepat, lalu direm",
  },
  {
    kicker: '7.1', title: "Dua penunggang", sub: "v = rω",
    body: `
      <p class="lede">Pada komidi putar, kedua penumpang memiliki ω yang sama. Penumpang di tepi menempuh lingkaran yang lebih besar dalam waktu yang sama, sehingga lajunya lebih besar: jari-jari dua kali lipat, laju dua kali lipat.</p>
      <table class="data">
        <tr><th></th><th>linear</th><th>sudut</th><th>hubungan</th></tr>
        <tr><td>perpindahan</td><td>Δx</td><td>Δθ</td><td>${tex.inline(String.raw`s = r\Delta\theta`)}</td></tr>
        <tr><td>kecepatan</td><td>v</td><td>ω</td><td>${tex.inline(String.raw`v = r\omega`)}</td></tr>
        <tr><td>percepatan</td><td>a<sub>t</sub></td><td>α</td><td>${tex.inline(String.raw`a_t = r\alpha`)}</td></tr>
      </table>
      <p>Setiap penumpang juga mengalami percepatan sentripetal a<sub>c</sub> = rω² menuju pusat, akibat perubahan arah.</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 2.5, xlabel: "waktu (s)", ylabel: "laju v (m/s)", cursors: ['disc1', 'disc2'], label: "Laju kedua penunggang terhadap waktu",
        series: [{ pts: curvePts(t => M.DISC.r2 * M.disc(t).w, 0, M.DISC.run, 50), tag: [3.3, 1.75, `r = ${M.DISC.r2} m`] }, { pts: curvePts(t => M.DISC.r1 * M.disc(t).w, 0, M.DISC.run, 50), tag: [3.75, 0.12, `r = ${M.DISC.r1} m`] }] })}</div>
      <p class="hintline">Klik untuk menguraikan percepatan tiap penumpang. v: ${cm(V_SCALE)} per m/s; a: ${cm(A_SCALE)} per m/s².</p>`,
    cam: { target: [STATIONS.disc, 0.7, 0], az: -10, el: 42, dist: 10.5 }, lit: 'disc', scene: 'disc', look: {},
    fig: "Dua penunggang, satu ω",
  },
  {
    kicker: '7.2', title: "Torsi", sub: "yang membuat benda berputar",
    body: `
      <p class="lede">Dorongan mengayunkan pintu hanya jika arahnya menjauhi engsel, bukan lurus ke arah engsel. Efek putarnya disebut <b>torsi</b>, dalam N·m:</p>
      <div class="eq">${tex(String.raw`\tau = rF\sin\phi = F \times \text{lever arm}`)}</div>
      <p>r diukur dari engsel ke titik dorong, φ adalah sudut antara r dan F. Hanya F sin φ, bagian yang tegak lurus pintu, yang memutarnya.</p>
      <table class="data">
        <tr><th>dorongan ${f(M.DOOR.F, 0)} N yang sama</th><th>τ (N·m)</th></tr>
        ${D.map(c => `<tr><td>${c.name}</td><td>${f(c.tau)}</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 180, y0: 0, y1: 10, xlabel: "sudut φ antara r dan F (°)", ylabel: "τ (N·m)", label: "Torsi terhadap sudut dorongan pada dua jarak",
        series: [{ pts: curvePts(p => M.torque(0.85, M.DOOR.F, p), 0, 180), tag: [122, 7.6, "r = 0.85 m"] }, { pts: curvePts(p => M.torque(0.425, M.DOOR.F, p), 0, 180), tag: [118, 1.4, "r = 0.425 m"] }],
        marks: [[90, D[0].tau, '', 0, 0], [90, D[1].tau, '', 0, 0], [30, D[2].tau, '30°', -26, -6]] })}</div>
      <p class="hintline">Klik pintu untuk menggambar tiap lengan gaya. Anak panah ${cm(F_LIGHT)} per newton.</p>`,
    cam: { target: [STATIONS.doors + 0.05, 0.6, -0.4], az: -14, el: 48, dist: 14.5 }, lit: 'doors', scene: 'doors', look: {},
    fig: "Dorongan sama, tiga torsi",
  },
  {
    kicker: '7.3', title: "Kesetimbangan", sub: "tanpa dorongan, tidak berputar",
    body: `
      <p class="lede">Sebuah jembatan papan, dan peti ${M.PLANK.m} kg yang digeser perlahan melintasinya. Agar tetap diam, Σ<i>F</i> = 0 <i>dan</i> Στ = 0.</p>
      <p>Ambil torsi terhadap titik dengan paling banyak besaran tak diketahui: tumpuan A, tempat <i>F</i><sub>A</sub> tidak memiliki lengan gaya. Berlawanan arah jarum jam +, searah jarum jam −:</p>
      <div class="eq">${tex(String.raw`L \cdot F_B - \frac{L}{2} \cdot Mg - x \cdot mg = 0`)}</div>
      <p>Lalu Σ<i>F</i> = 0 memberikan <i>F</i><sub>A</sub> = (M + m)g − <i>F</i><sub>B</sub>. Semakin dekat peti ke sebuah tumpuan, semakin besar beban yang ditanggung tumpuan itu.</p>
      <div class="charts">${chart({ x0: 0, x1: 4, y0: 0, y1: 400, xlabel: "posisi peti x dari A (m)", ylabel: "gaya tumpu (N)", cursors: ['plankA', 'plankB'], label: "Gaya tumpu terhadap posisi peti",
        series: [{ pts: curvePts(x => M.plank(x).FA, 0, 4, 4), tag: [3.55, M.plank(3.55).FA + 4, "F<tspan baseline-shift=\"sub\" font-size=\"8\">A</tspan>"] }, { pts: curvePts(x => M.plank(x).FB, 0, 4, 4), tag: [3.55, M.plank(3.55).FB - 60, "F<tspan baseline-shift=\"sub\" font-size=\"8\">B</tspan>"] }] })}</div>
      <p class="hintline">Klik papan untuk melihat torsi terhadap A. Anak panah ${cm(F_HEAVY)} per newton.</p>`,
    cam: { target: [STATIONS.plank, 1.3, 0], az: -14, el: 10, dist: 13 }, lit: 'plank', scene: 'plank', look: {},
    fig: `Papan ${M.PLANK.M} kg, peti ${M.PLANK.m} kg`,
  },
  {
    kicker: '7.4', title: "Tangga", sub: "seberapa rendah ia boleh bersandar?",
    body: `
      <p class="lede">Tangga ${M.LADDER.m} kg di lantai kasar bersandar pada dinding licin, yang hanya dapat mendorong lurus ke luar.</p>
      <p>Gaya: <i>F</i><sub>N</sub> = mg dan <i>f</i><sub>s</sub> = <i>F</i><sub>w</sub>. Torsi terhadap kaki tangga O, tempat dua gaya tidak berpengaruh:</p>
      <div class="eq">${tex(String.raw`(L\sin\theta) \cdot F_w = \left(\tfrac12 L\cos\theta\right) \cdot mg`)}</div>
      <p>Semakin rendah tangga, semakin besar gesekan yang dibutuhkan kakinya. Gesekan paling besar μ<sub>s</sub>mg, sehingga tangga tergelincir di bawah ${tex.inline(String.raw`\tan\theta_\text{min} = \frac{1}{2\mu_s}`)}: ${dg(M.LADDER.thMin)}° untuk μ<sub>s</sub> = ${f(M.LADDER.muS)}, berapa pun massa atau panjangnya.</p>
      <div class="charts">${chart({ x0: 40, x1: 85, y0: 0, y1: 120, xlabel: "sudut tangga θ (°)", ylabel: "gesekan yang diperlukan (N)", cursors: ['ladder'], label: "Gesekan yang diperlukan terhadap sudut tangga",
        series: [{ pts: curvePts(d => Math.min(M.ladder(d * Math.PI / 180).f, 120), 41.2, 85) }, { cls: 'trend', pts: [[40, M.LADDER.muS * M.LADDER.W], [85, M.LADDER.muS * M.LADDER.W]], tag: [64, M.LADDER.muS * M.LADDER.W + 4, "gesekan maksimum yang dapat diberikan"] }],
        marks: [[dg(M.LADDER.thMin), M.LADDER.muS * M.LADDER.W, `θ<tspan baseline-shift="sub" font-size="8">min</tspan> = ${dg(M.LADDER.thMin)}°`, -62, 22]] })}</div>
      <p class="hintline">Klik tangga untuk melihat lengan gaya terhadap O. Anak panah ${cm(F_HEAVY)} per newton.</p>`,
    cam: { target: [STATIONS.ladder + 0.15, 1.45, 0], az: -18, el: 8, dist: 11.5 }, lit: 'ladder', scene: 'ladder', look: {},
    fig: "Tangga di lantai kasar",
  },
  {
    kicker: '7.5', title: "Momen inersia", sub: "Στ = Iα",
    body: `
      <p class="lede">Hukum kedua Newton untuk gerak putar adalah Στ = Iα. <b>Momen inersia</b> ${tex.inline(String.raw`I = \sum mr^2`)} berperan seperti massa, dan massa yang jauh dari sumbu paling berpengaruh.</p>
      <p>Setiap bentuk bermassa ${f(M.SHAPES.M, 1)} kg, berjari-jari ${f(M.SHAPES.R, 1)} m, dan ditarik dengan gaya ${f(M.SHAPES.F, 1)} N yang sama oleh tali di tepinya: τ = ${f(M.SHAPES.tau)} N·m.</p>
      <table class="data">
        <tr><th></th><th>${tex.inline(String.raw`I = fMR^2`)}</th><th>${tex.inline(String.raw`\alpha = \tau/I`)}</th></tr>
        ${M.SHAPES.list.map(s => `<tr><td>${s.key}</td><td>${tex.inline(String.raw`${{ '½': String.raw`\tfrac12`, '⅖': String.raw`\tfrac25` }[s.frac] ?? ''}MR^2`)}</td><td>${f(s.alpha)} rad/s²</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 8, xlabel: "waktu (s)", ylabel: "ω (rad/s)", cursors: ['sh0', 'sh1', 'sh2'], label: "Kecepatan sudut cincin, cakram, dan bola",
        series: M.SHAPES.list.map(s => ({ pts: [[0, 0], [2.4, s.alpha * 2.4]], tag: [1.75, s.alpha * 1.75 + (s.key === 'sphere' ? 0.5 : s.key === 'disc' ? -0.3 : 0), s.key] })) })}</div>
      <p class="hintline">Klik bentuk-bentuk itu untuk memotong cakram menjadi cincin. Anak panah ${cm(F_SHAPES)} per newton.</p>`,
    cam: { target: [STATIONS.inertia, 1.15, 0], az: -10, el: 22, dist: 10.2 }, lit: 'inertia', scene: 'inertia', look: {},
    fig: "Torsi sama, tiga bentuk",
  },
  {
    kicker: "7.6 · AP Physics C", title: "Menjumlahkan I", sub: "I = ∫ r² dm",
    body: `
      <p class="lede">Potong sebuah benda menjadi potongan kecil dm dan jumlahkan r² dm untuk semuanya: ${tex.inline(String.raw`I = \int r^2\,dm`)}. Hasilnya bergantung pada letak sumbu.</p>
      <p>Batang homogen (${f(R0.M, 1)} kg, ${f(R0.L, 1)} m) memiliki ${tex.inline(String.raw`\lambda = \frac{M}{L}`)}, sehingga irisan dx memiliki dm = λ dx. Cakram terdiri dari cincin tipis, masing-masing dengan dm = σ·2πr dr (${tex.inline(String.raw`\sigma = \frac{M}{\pi R^2}`)}):</p>
      <table class="data">
        <tr><td>batang, sumbu di pusat</td><td>${tex.inline(String.raw`\int_{-L/2}^{L/2} \lambda x^2\,dx`)}</td><td>${tex.inline(String.raw`\tfrac{1}{12}ML^2`)}</td></tr>
        <tr><td>batang, sumbu di ujung</td><td>${tex.inline(String.raw`\int_0^L \lambda x^2\,dx`)}</td><td>${tex.inline(String.raw`\tfrac13 ML^2`)}</td></tr>
        <tr><td>cakram, sumbu di pusat</td><td>${tex.inline(String.raw`\int_0^R r^2 \cdot \sigma 2\pi r\,dr`)}</td><td>${tex.inline(String.raw`\tfrac12 MR^2`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 1.8, xlabel: "jarak r dari sumbu (m)", ylabel: "dI/dr = λr² (kg·m)", cursors: ['integE', 'integC'], label: "Kontribusi terhadap I per meter batang terhadap jarak dari sumbu",
        series: [{ cls: 'bar', pts: [[0, 0], ...curvePts(r => R0.lam * r * r, 0, 1.2, 40), [1.2, 0]] }, { pts: curvePts(r => R0.lam * r * r, 0, 1.2, 40), tag: [0.25, 1.0, `ujung: luas 0→L = ${f(R0.Iend, 2)}`] }, { cls: 'trend', pts: [[0.6, 0], [0.6, 1.8]], tag: [0.62, 0.15, `pusat: 2 × (0→L/2) = ${f(R0.Icm, 2)}`] }] })}</div>
      <p class="hintline">Klik untuk memisahkan irisan dan cincin, lalu bandingkan jumlahnya dengan integralnya.</p>`,
    cam: { target: [STATIONS.integ - 0.3, 1.0, 0], az: -10, el: 22, dist: 14.5 }, lit: 'integ', scene: 'integ', look: {},
    fig: "Irisan dan cincin",
  },
  {
    kicker: "7.7 · AP Physics C", title: "Sumbu sejajar", sub: "I = I<sub>cm</sub> + Md²",
    body: `
      <p class="lede">Geser sumbu sejauh d dari pusat massa, dan I bertambah sebesar Md²:</p>
      <div class="eq">${tex(String.raw`I = I_\text{cm} + Md^2`)}</div>
      <p>Jika dipasak di ujungnya, ${tex.inline(String.raw`d = \frac{L}{2}`)}: ${tex.inline(String.raw`\tfrac{1}{12}ML^2 + M(L/2)^2 = \tfrac13 ML^2`)} (pintu pada engselnya: ⅓MW²). Jadi τ = ${f(M.PAX.tau)} N·m yang sama membuatnya berputar empat kali lebih lambat.</p>
      <table class="data">
        <tr><th>dipasak di</th><th>I<sub>cm</sub></th><th>${tex.inline(String.raw`Md^2`)}</th><th>I</th><th>${tex.inline(String.raw`\alpha = \tau/I`)}</th></tr>
        ${PX.map(p => `<tr><td>${p.key}</td><td>${f(R0.Icm)}</td><td>${f(R0.M * p.d * p.d)}</td><td>${f(p.I)}</td><td>${f(p.alpha)}</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 4.5, xlabel: "waktu (s)", ylabel: "ω (rad/s)", cursors: ['pax0', 'pax1'], label: "Kecepatan sudut kedua batang terhadap waktu",
        series: PX.map((p, i) => ({ pts: [[0, 0], [2.4, p.alpha * 2.4]], tag: i ? [1.25, p.alpha * 1.25 + 0.15, "dipasak di ujung"] : [0.75, 2.2, "di pusat"] })) })}</div>
      <p class="hintline">Klik batang untuk melihat jarak d. Anak panah ${cm(F_PAX)} per newton.</p>`,
    cam: { target: [STATIONS.parallel - 0.45, 0.8, 0.15], az: -10, el: 55, dist: 11 }, lit: 'parallel', scene: 'parallel', look: {},
    fig: "Dorongan sama, dua sumbu",
  },
  {
    kicker: '7.8', title: "Usaha dan daya", sub: "W = τΔθ, P = τω",
    body: `
      <p class="lede">Dorongan ${f(WR.F, 0)} N pada kunci inggris sepanjang ${f(WR.r, 2)} m memutar sebuah mur. Tangan bergerak sepanjang busur s = rΔθ, sehingga usaha yang dilakukannya adalah</p>
      <div class="eq">${tex(String.raw`W = F \cdot s = F \cdot r\Delta\theta = \tau\Delta\theta`)}</div>
      <p>kembaran rotasi dari W = Fd. Laju melakukan usaha adalah daya, kembaran dari P = Fv:</p>
      <div class="eq">${tex(String.raw`P = \tau\omega`)}</div>
      <p>Di sini τ = ${f(WR.tau, 0)} N·m pada ${f(WR.w, 1)} rad/s yang tetap: P = ${f(WR.P, 0)} W, dan satu ayunan 120° memerlukan ${f(M.wrench(9).W, 1)} J. Gesekan ulir menjaga ω tetap, sehingga usaha ini menjadi kalor, bukan putaran. Tanpa gesekan, usaha ini akan menjadi ½Iω².</p>
      <div class="charts">${chart({ x0: 0, x1: 2.2, y0: 0, y1: 45, xlabel: "sudut putar Δθ (rad)", ylabel: "usaha W (J)", cursors: ['wrench'], label: "Usaha terhadap sudut putar: garis lurus dengan kemiringan τ",
        series: [{ pts: [[0, 0], [WR.stroke, WR.tau * WR.stroke]], tag: [0.95, WR.tau * 0.95 + 2, `kemiringan = τ = ${f(WR.tau, 0)} N·m`] }],
        marks: [[WR.stroke, WR.tau * WR.stroke, '120°', -36, 4]] })}</div>
      <p class="hintline">Klik kunci inggris untuk melihat jari-jari dan busurnya. Panah ${cm(F_WRENCH)} per newton.</p>`,
    cam: { target: [STATIONS.wrench + 0.08, 0.15, 0.12], az: -14, el: 48, dist: 3.6 }, lit: 'wrench', scene: 'wrench', look: {},
    fig: "Kunci pas pada sebuah mur",
  },
  {
    kicker: '7.9', title: "Menggelinding", sub: "balapan menuruni bidang miring",
    body: `
      <p class="lede">Sebuah bola, cakram, dan cincin menggelinding dari diam menuruni bidang miring ${dg(M.RACE.theta)}°, di samping sebuah kotak yang meluncur di atas es. Benda yang menggelinding harus menggunakan sebagian energinya untuk berputar:</p>
      <div class="eq">${tex(String.raw`mgh = \tfrac12 mv^2 + \tfrac12 I\omega^2`)}</div>
      <p>Dengan I = fmR² dan ${tex.inline(String.raw`\omega = \frac{v}{R}`)}, ${tex.inline(String.raw`v^2 = \frac{2gh}{1 + f}`)}. Massa dan jari-jari saling meniadakan; makin kecil faktor bentuk f, makin cepat. Kotak menang, lalu bola, cakram, cincin. Saat menggelinding <i>naik</i> bukit, energi putar memberi ketinggian tambahan.</p>
      <div class="charts">${energyBars()}</div>
      <p class="hintline">Klik para pembalap untuk melihat gerak cakram yang menggelinding. Panah ${cm(RACE_V)} per m/s.</p>`,
    cam: { target: [STATIONS.race + 0.15, 0.6, 0], az: -14, el: 36, dist: 12.5 }, lit: 'race', scene: 'race', look: {},
    fig: "Kotak, bola, cakram, cincin",
  },
  {
    kicker: "7.10 · AP Physics C", title: "Menggelincir, lalu menggelinding", sub: "bola boling",
    body: `
      <p class="lede">Sebuah bola boling lepas dari tangan dengan laju ${f(B.v0, 1)} m/s tanpa putaran. Bagian bawahnya tergelincir, sehingga gesekan kinetik μ<sub>k</sub>mg bekerja ke belakang: gaya ini memperlambat bola dan, karena bekerja di R, memutarnya.</p>
      <table class="data cols">
        <tr><th>bergerak lurus: ${tex.inline(String.raw`\Sigma F = ma`)}</th><th>berputar: ${tex.inline(String.raw`\Sigma\tau = I\alpha,\ I = \tfrac25 mR^2`)}</th></tr>
        <tr><td>${tex.inline(String.raw`v = v_0 - \mu_k g t`)}</td><td>${tex.inline(String.raw`\omega = \frac{5\mu_k g}{2R}\,t`)}</td></tr>
      </table>
      <p>Bola menggelinding setelah v = Rω:</p>
      <div class="eq">${tex(String.raw`t^* = \frac{2v_0}{7\mu_k g}, \quad v = \tfrac57 v_0`)}</div>
      <p>Dengan μ<sub>k</sub> = ${f(B.muK, 1)}: t* = ${f(B.tStar)} s dan ${f(B.xStar)} m, lalu bola menggelinding pada ${f(B.vf)} m/s. ${f(0.5 * B.m * B.v0 ** 2 - M.bowl(9).K, 1)} J menjadi kalor.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.1, y0: 0, y1: 2.6, xlabel: "waktu (s)", ylabel: "laju (m/s)", cursors: ['slipV', 'slipW'], label: "Laju bola v dan laju tepi R omega terhadap waktu, bertemu pada t bintang",
        series: [{ pts: curvePts(t => M.bowl(t).v, 0, 1.1, 50), tag: [0.22, 2.0, 'v'] }, { pts: curvePts(t => B.R * M.bowl(t).w, 0, 1.1, 50), tag: [0.24, 0.15, "Rω"] }],
        marks: [[B.tStar, B.vf, 't*', 4, 18]] })}</div>
      <p class="hintline">Klik bola untuk melihat seberapa cepat bagian bawahnya tergelincir. v: ${cm(RACE_V)} per m/s; f: ${cm(F_SLIP)} per newton.</p>`,
    cam: { target: [STATIONS.slip, 0.15, 0], az: -8, el: 18, dist: 7.2 }, lit: 'slip', scene: 'slip', look: {},
    fig: "Diluncurkan sambil menggelincir",
  },
  {
    kicker: '7.11', title: "Sumur", sub: "gaya dan torsi bersama-sama",
    body: `
      <p class="lede">Sebuah ember ${f(M.WELL.m, 1)} kg pada tali yang dililitkan pada drum ${f(M.WELL.M, 1)} kg, sebuah silinder pejal. Lepaskan: ember jatuh dan drum berputar makin cepat.</p>
      <table class="data cols">
        <tr><th>ember: ${tex.inline(String.raw`\Sigma F = ma`)}</th><th>drum: ${tex.inline(String.raw`\Sigma\tau = I\alpha,\ a = r\alpha`)}</th></tr>
        <tr><td>${tex.inline(String.raw`mg - T = ma`)}</td><td>${tex.inline(String.raw`rT = \tfrac12 Mr^2 \cdot \frac{a}{r}`)}, jadi ${tex.inline(String.raw`T = \tfrac12 Ma`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`a = \frac{mg}{m + \tfrac12 M} = ${f(M.WELL.a)}\ \text{m/s}^2`)}</div>
      <p>T = ${f(M.WELL.T)} N, lebih kecil daripada berat. Drum yang lebih berat membuat ember jatuh lebih lambat.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 8, xlabel: "waktu (s)", ylabel: "laju ember (m/s)", cursors: ['well'], label: "Laju ember terhadap waktu, dibandingkan dengan jatuh bebas",
        series: [{ pts: [[0, 0], [M.WELL.run, M.WELL.a * M.WELL.run]], tag: [0.78, M.WELL.a * 0.78 - 1.6, "pada drum"] }, { cls: 'trend', pts: [[0, 0], [0.64, M.G * 0.64]], tag: [0.5, M.G * 0.5 + 0.6, "jatuh bebas"] }] })}</div>
      <p class="hintline">Klik sumur untuk membandingkan dengan jatuh bebas. Panah ${cm(F_LIGHT)} per newton.</p>`,
    cam: { target: [STATIONS.well + 0.25, 2.05, 0], az: 22, el: 8, dist: 14 }, lit: 'well', scene: 'well', look: {},
    fig: "Ember dan drum penggulung",
  },
  {
    kicker: '7.12', title: "Impuls sudut", sub: "τΔt = ΔL",
    body: `
      <p class="lede">Benda yang berputar memiliki <b>momentum sudut</b> L = Iω. Torsi mengubahnya, seperti gaya mengubah p:</p>
      <div class="eq">${tex(String.raw`\Sigma\tau = \frac{\Delta L}{\Delta t}, \quad \text{so} \quad \tau\Delta t = \Delta L`)}</div>
      <p>τΔt adalah <b>impuls sudut</b>, luas di bawah grafik τ–t. Dua komidi putar yang sama (I = ½MR² = ${f(M.IMP.I, 0)} kg·m²) mendapat dua dorongan di tepinya: A keras dan singkat, B lembut dan lama. Luasnya sama, sehingga keduanya berakhir dengan L yang sama dan ω yang sama = ${f(IM[0].wf)} rad/s.</p>
      <div class="charts">${chart({ x0: 0, x1: 3, y0: 0, y1: 300, xlabel: "waktu (s)", ylabel: "torsi τ (N·m)", cursors: ['impT0', 'impT1'], label: "Torsi terhadap waktu untuk kedua dorongan: luasnya sama",
        series: [{ cls: 'bar', pts: [[0, 0], [0, IM[1].tau], [IM[1].dt, IM[1].tau], [IM[1].dt, 0]], tag: [1.55, IM[1].tau - 30, `B: ${IM[1].tau} × ${IM[1].dt} = ${IM[1].J}`] }, { pts: [[0, 0], [0, IM[0].tau], [IM[0].dt, IM[0].tau], [IM[0].dt, 0], [3, 0]], tag: [0.65, IM[0].tau - 50, `A: ${IM[0].tau} × ${IM[0].dt} = ${IM[0].J}`] }] })}</div>
      <p class="hintline">Klik komidi putar untuk melihat lengan gayanya. Panah ${cm(F_HEAVY)} per newton.</p>`,
    cam: { target: [STATIONS.impulse, 0.5, 0.2], az: -10, el: 36, dist: 16.5 }, lit: 'impulse', scene: 'impulse', look: {},
    fig: "Kuat dan singkat, lembut dan lama",
  },
  {
    kicker: '7.13', title: "Putaran", sub: "momentum sudut, L = Iω",
    body: `
      <p class="lede">Tanpa torsi luar, <b>momentum sudut</b> L = Iω tidak dapat berubah: I<sub>0</sub>ω<sub>0</sub> = I<sub>f</sub>ω<sub>f</sub>.</p>
      <p>Seorang pemain seluncur berputar sambil merentangkan beban ${f(M.SKATE.m, 1)} kg, lalu mengangkatnya ke atas kepala. Es hampir tidak memberi torsi. Menarik massa ke dalam memperkecil I, sehingga ω membesar. L tetap, tetapi K<sub>r</sub> naik: lengannya melakukan usaha.</p>
      <table class="data">
        <tr><th></th><th>lengan terentang</th><th>lengan ke atas</th></tr>
        <tr><td>I (kg·m²)</td><td>${f(sk0.I)}</td><td>${f(sk1.I)}</td></tr>
        <tr><td>ω (rad/s)</td><td>${f(sk0.w)}</td><td>${f(sk1.w)}</td></tr>
        <tr><td>${tex.inline(String.raw`L = I\omega`)}</td><td>${f(sk0.L)}</td><td>${f(sk1.L)}</td></tr>
        <tr><td>${tex.inline(String.raw`K_\text{r} = \tfrac12 I\omega^2`)} (J)</td><td>${f(sk0.K)}</td><td>${f(sk1.K)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: +M.SKATE.run.toFixed(1), y0: 0, y1: 5, xlabel: "waktu (s)", ylabel: "ω (rad/s)", cursors: ['skater'], label: "Kecepatan sudut pemain seluncur terhadap waktu",
        series: [{ pts: curvePts(t => M.skater(t).w, 0, M.SKATE.run, 120) }] })}</div>
      <p class="hintline">Klik pemain seluncur untuk melihat posisi awal bebannya.</p>`,
    cam: { target: [STATIONS.skater, 1.3, 0], az: -16, el: 16, dist: 9.6 }, lit: 'skater', scene: 'skater', look: {},
    fig: "Lengan merapat, putaran makin cepat",
  },
  {
    kicker: "7.14 · AP Physics C", title: "L sebuah partikel", sub: "L = r × p",
    body: `
      <p class="lede">Bola yang meluncur pada garis lurus memiliki momentum sudut terhadap titik O:</p>
      <div class="eq">${tex(String.raw`\vec{L} = \vec{r} \times \vec{p}, \quad |\vec{L}| = mvr\sin\phi = mvr_\perp`)}</div>
      <p>r<sub>⊥</sub> = d adalah jarak dari O ke garis geraknya. Saat bola meluncur, r dan φ berubah tetapi r sin φ tetap d: <b>L konstan</b> sepanjang garis lurus. Lalu bola menumbuk batang ${f(HT.M, 1)} kg yang dipasak di O. Pasak tidak memberi torsi terhadap O, sehingga L terhadap O kekal:</p>
      <div class="eq">${tex(String.raw`mv_0 d = -mv_f d + \tfrac13 ML^2\omega`)}</div>
      <p>Lenting: bola ${f(HT.m, 1)} kg memantul pada ${f(-HT.v1)} m/s; batang berputar pada ${f(HT.w)} rad/s.</p>
      <div class="charts">${chart({ x0: 0, x1: 2.1, y0: -0.4, y1: 1.4, zero: true, xlabel: "waktu (s)", ylabel: "L terhadap O (kg·m²/s)", cursors: ['hitB', 'hitR', 'hitL'], label: "Momentum sudut bola, batang, dan totalnya terhadap waktu",
        series: [{ pts: [[0, M.hit(0).Lb], [HT.tHit, M.hit(0).Lb], [HT.tHit, M.hit(9).Lb], [2.1, M.hit(9).Lb]], tag: [1.5, M.hit(9).Lb + 0.01, 'ball'] }, { cls: 'trend', pts: [[0, 0], [HT.tHit, 0], [HT.tHit, HT.I * HT.w], [2.1, HT.I * HT.w]], tag: [1.3, HT.I * HT.w + 0.02, 'rod'] }, { cls: 'curve total', pts: [[0, M.hit(0).L], [2.1, M.hit(0).L]], tag: [0.15, M.hit(0).L - 0.22, 'total'] }] })}</div>
      <p class="hintline">Klik untuk menggambar L sebagai vektor. p: ${cm(P_SCALE)} per kg·m/s.</p>`,
    cam: { target: [STATIONS.particle - 0.4, 0.15, 0.15], az: -14, el: 52, dist: 8.5 }, lit: 'particle', scene: 'particle', look: {},
    fig: "Sebuah bola, sebuah pasak, dan sebuah batang",
  },
];

// ---------- click a scene: what it breaks into ----------
const turns = th => (th / (2 * Math.PI));
export const PLATES = {
  wheel: { text: `Garis putus-putus adalah posisi awal jari-jari yang ditandai; busur abu-abu adalah sudut yang telah ditempuhnya sejak itu, θ, dibaca dalam radian. Katup menempuh busur s = rθ di sepanjang tepi. Setiap titik pada roda berputar melalui θ yang sama, tetapi titik yang lebih jauh menempuh jarak lebih jauh. Satu putaran penuh adalah 2π rad perpindahan sudut, meskipun katup kembali ke tempat semula (perpindahan linear nol).`,
    facts: s => { const q = M.wheel(s.wheel.t); return [['θ', `${f(q.th)} rad = ${f(turns(q.th))} putaran`], ["panjang busur s = rθ", `${f(M.WHEEL.R * q.th)} m`], ['ω', `${f(q.w)} rad/s`], ['α', `${f(q.a)} rad/s²`], ["laju tepi v = rω", `${f(M.WHEEL.R * q.w)} m/s`]]; } },
  disc: { text: `Percepatan tiap penumpang terbagi dua. a<sub>t</sub> (sepanjang lintasan) mengubah lajunya; arahnya ke depan saat wahana makin cepat dan ke belakang saat melambat. a<sub>c</sub> (menuju pusat) membelokkannya mengitari lingkaran dan membesar bersama ω². Panah merah adalah jumlah keduanya, ${tex.inline(String.raw`a = r\sqrt{\omega^4 + \alpha^2}`)}. Keduanya berlipat dua pada jari-jari dua kali lipat.`,
    facts: s => { const q = M.disc(s.disc.t), p1 = M.pointAt(M.DISC.r1, q), p2 = M.pointAt(M.DISC.r2, q); return [["ω, α (sama)", `${f(q.w)} rad/s, ${f(q.a)} rad/s²`], [`r = ${M.DISC.r1} m: v, a<sub>t</sub>, a<sub>c</sub>`, `${f(p1.v)}, ${f(p1.at)}, ${f(p1.ac)}`], [`r = ${M.DISC.r2} m: v, a<sub>t</sub>, a<sub>c</sub>`, `${f(p2.v)}, ${f(p2.at)}, ${f(p2.ac)}`]]; } },
  doors: { text: `Perpanjang tiap gaya sepanjang <b>garis kerjanya</b> (putus-putus). <b>Lengan gaya</b> r<sub>⊥</sub> adalah jarak terpendek dari engsel ke garis itu, yang memotongnya secara tegak lurus. τ = F·r<sub>⊥</sub>. Pada pintu sebelah kanan, dorongan terbagi menjadi F<sub>⊥</sub>, yang memutar pintu, dan F<sub>∥</sub>, yang mendorong sepanjang pintu ke arah engsel dan tidak membantu memutar. Kurangi r setengahnya, atau miringkan dorongan ke 30° (sin 30° = ½), dan torsinya menjadi setengah.`,
    facts: () => D.map(c => [c.name, `r⊥ = ${f(c.arm, 3)} m → τ = ${f(c.tau)} N·m`]) },
  plank: { text: `Torsi terhadap A. Tiap gaya memutar papan sebesar (jaraknya dari A) × (gaya). Berat papan bekerja di tengahnya, L/2; berat peti di x; F<sub>B</sub> di L. F<sub>A</sub> bekerja di poros, sehingga tidak memiliki torsi. Berat memutarnya searah jarum jam (−), F<sub>B</sub> berlawanan arah jarum jam (+), dan keduanya saling meniadakan.`,
    facts: s => { const x = M.crateX(s.clock * M.SLOW), q = M.plank(x); return [["τ dari F<sub>B</sub> (+)", `${f(M.PLANK.L)} × ${f(q.FB, 1)} = ${f(M.PLANK.L * q.FB, 0)} N·m`], ["τ papan Mg (−)", `${f(M.PLANK.L / 2)} × ${f(M.PLANK.Wp, 1)} = ${f(M.PLANK.L / 2 * M.PLANK.Wp, 0)} N·m`], ["τ peti mg (−)", `${f(x)} × ${f(M.PLANK.Wc, 1)} = ${f(x * M.PLANK.Wc, 0)} N·m`], ["Στ terhadap A", "0 N·m"], ["F<sub>A</sub>, F<sub>B</sub>", `${f(q.FA, 1)} N, ${f(q.FB, 1)} N`]]; } },
  ladder: { text: `Terhadap kaki O, hanya dua gaya yang memiliki torsi. Gaya dinding horizontal, jadi perpanjang ke samping: lengan gayanya adalah tinggi ujung atas, L sin θ. Berat vertikal, jadi perpanjang ke bawah: lengan gayanya adalah jarak mendatar ke tengah, ½L cos θ. F<sub>N</sub> dan f<sub>s</sub> bekerja di O sendiri, sehingga tidak berpengaruh.`,
    facts: s => { const th = M.ladderAngle(s.clock * M.SLOW), q = M.ladder(th); return [['θ', `${dg(th)}°`], ["F<sub>w</sub> × L sin θ", `${f(q.Fw * M.LADDER.L * Math.sin(th), 1)} N·m`], ["mg × ½L cos θ", `${f(M.LADDER.W * M.LADDER.L / 2 * Math.cos(th), 1)} N·m`], ["gesekan yang diperlukan", `${f(q.f, 1)} N`], ["maksimum yang tersedia μ<sub>s</sub>F<sub>N</sub>", `${f(q.fMax, 1)} N`]]; } },
  inertia: { text: `Cakram diurai menjadi empat cincin tipis dengan lebar sama. Setiap cincin memiliki seluruh massanya pada sekitar satu jari-jari, sehingga I-nya sekitar mr². Cincin luar memiliki massa lebih besar <i>dan</i> berada lebih jauh, sehingga paling dominan. Menjumlahkannya menghasilkan ½MR², separuh dari cincin dengan seluruh massa di tepi. Bola pejal memiliki lebih banyak massa di dekat sumbu: ⅖MR².`,
    facts: () => M.discAsRings(4).map((r, k) => [`cincin ${k + 1}: ${f(r.r0, 1)}–${f(r.r1, 1)} m, ${f(r.m, 3)} kg`, `I = ${f(r.I, 4)} kg·m²`]).concat([['sum', `${f(M.discAsRings(4).reduce((a, r) => a + r.I, 0), 4)} = ½MR²`]]) },
  race: { text: `Pada gerak menggelinding tanpa selip, titik yang menyentuh bidang miring sesaat diam. Pusat bergerak pada v dan puncak pada 2v: seluruh cakram berputar terhadap titik kontak. Itulah sebabnya ${tex.inline(String.raw`\omega = \frac{v}{R}`)}. Kotak yang meluncur di atas es tidak punya putaran yang harus dibayar dan tiba lebih dulu. Pembagian energinya sama untuk massa atau ukuran apa pun: bola menyimpan ${tex.inline(String.raw`\frac{1}{1 + \frac25}`)} = 71% sebagai ½mv².`,
    facts: s => M.RACE.list.map(o => { const q = M.race(o, s.race.t), e = M.energy(o, q.v); return [o.name, `½mv² ${f(e.Kt)} J + ½Iω² ${f(e.Kr)} J`]; }) },
  well: { text: `Bayangan adalah ember yang jatuh bebas: tanpa sesuatu untuk diputar, ember jatuh dengan g. Tali menarik tepi drum, berjarak r dari poros dan tegak lurus terhadapnya, sehingga torsinya rT. Torsi itu harus memutar drum, jadi T tetap di bawah mg dan ember jatuh hanya dengan ${f(M.WELL.a)} m/s². Dua massa pada katrol berat (mesin Atwood) bekerja dengan cara yang sama: ${tex.inline(String.raw`a = \frac{(m_1 - m_2)g}{m_1 + m_2 + \frac12 M}`)}.`,
    facts: s => { const q = M.well(s.well.t); return [["ember jatuh", `${f(q.y)} m pada ${f(q.v)} m/s`], ["jatuh bebas akan menghasilkan", `${f(Math.min(0.5 * M.G * s.well.t ** 2, M.WELL.h))} m`], ["torsi rT", `${f(M.WELL.R * M.WELL.T)} N·m`], ["ω drum", `${f(q.w)} rad/s`]]; } },
  skater: { text: `Bola bayangan menandai posisi beban saat lengan terentang. Memindahkannya ke dalam dari r = ${f(M.SKATE.rOut)} m mengurangi 2mr² dari ${f(2 * M.SKATE.m * M.SKATE.rOut ** 2)} menjadi ${f(2 * M.SKATE.m * M.SKATE.rIn ** 2, 3)} kg·m². L = Iω tidak berubah, sehingga ω naik dengan faktor yang sama dengan penurunan I.`,
    facts: s => { const q = M.skater(s.skater.t); return [['r', `${f(q.r)} m`], ['I', `${f(q.I)} kg·m²`], ['ω', `${f(q.w)} rad/s`], ["L = Iω", `${f(q.L, 3)} kg·m²/s`], ["K<sub>r</sub>", `${f(q.K)} J`]]; } },
  integ: { text: `Irisan-irisan bergeser terpisah dan cincin-cincin terangkat. Setiap irisan memiliki massa yang sama dm = λΔx, tetapi bagiannya dalam I adalah r²dm, sehingga irisan yang jauh paling berpengaruh: pada batang yang dipasak di ujung, irisan terakhir 19 kali lebih jauh daripada yang pertama, sehingga pengaruhnya 19² = 361 kali lebih besar. Jumlahkan irisan-irisan itu, ${tex.inline(String.raw`\sum r^2\Delta m`)}, dan jumlahnya mendekati integral saat irisan makin tipis. Cincin bekerja dengan cara yang sama, tetapi massa tiap cincin juga bertambah bersama r (dm = σ2πr dr), sehingga ${tex.inline(String.raw`I = \int \sigma 2\pi r^3\,dr`)}.`,
    facts: () => [[`${R0.N} irisan, sumbu di tengah`, `Σr²Δm = ${f(M.rodSum(R0.N, 0), 4)} kg·m²`], ["integral ML²/12", `${f(R0.Icm, 4)} kg·m²`], [`${R0.N} irisan, sumbu di ujung`, `Σr²Δm = ${f(M.rodSum(R0.N, -R0.L / 2), 4)} kg·m²`], ["integral ML²/3", `${f(R0.Iend, 4)} kg·m²`], ["100 irisan, pusat", `${f(M.rodSum(100, 0), 5)} kg·m²`]] },
  parallel: { text: `Garis putus-putus adalah sumbu kedua yang melalui pusat massa batang yang dipasak di ujungnya, sejajar dengan pasak. Terhadap sumbu itu batang memiliki ${tex.inline(String.raw`I_\text{cm} = \frac{ML^2}{12}`)}, sama seperti batang yang lain. Diukur dari pasak, setiap bagian berada pada posisinya dari pusat massa ditambah ${tex.inline(String.raw`d = \frac{L}{2}`)}. Kuadratkan dan jumlahkan: suku silang saling meniadakan (terhadap pusat massa, bagian-bagiannya seimbang), sehingga tersisa I<sub>cm</sub> + Md². Teorema ini hanya berlaku dari sumbu pusat massa: I paling kecil di sana.`,
    facts: s => PX.map(p => [`dipasak di ${p.key}: I<sub>cm</sub> + Md²`, `${f(R0.Icm)} + ${f(R0.M * p.d * p.d)} = ${f(p.I)} kg·m²`]).concat(PX.map(p => [`${p.key}: ω`, `${f(M.paxSpin(p, s.parallel.t).w)} rad/s`])) },
  wrench: { text: `Garis abu-abu adalah posisi awal ayunan. Lintasan tangan adalah busur abu-abu, s = rΔθ, dan dorongan selalu searah busur, tegak lurus gagang. Jadi W = Fs = F·rΔθ = τΔθ: usaha adalah torsi kali sudut (dalam radian). Kunci pas dua kali lebih panjang membutuhkan dorongan setengahnya untuk τ yang sama, tetapi tangan bergerak dua kali lebih jauh: usahanya sama.`,
    facts: s => { const q = M.wrench(s.wrench.t); return [["Δθ", `${f(q.th)} rad = ${dg(q.th)}°`], ["busur s = rΔθ", `${f(q.s, 3)} m`], ['F·s', `${f(WR.F * q.s, 1)} J`], ['τΔθ', `${f(q.W, 1)} J`], ["P = τω", `${f(q.P, 0)} W`]]; } },
  slip: { text: `Bagian bawah bola bergerak dengan laju v − Rω (abu-abu, di lantai). Selama nilainya tidak nol, bola tergelincir dan gaya gesek kinetik berlawanan arah dengannya. v berkurang dan Rω bertambah (panah abu-abu di atas) sampai keduanya sama; lalu bagian bawah diam, gesekan berhenti, dan bola menggelinding. Terhadap garis kontak, gaya gesek tidak memiliki torsi, sehingga mvR + Iω tetap: ${tex.inline(String.raw`mv_0R = mvR + \tfrac25 mR^2\left(\frac{v}{R}\right)`)} memberi ${tex.inline(String.raw`v = \frac{5v_0}{7}`)} lagi.`,
    facts: s => { const q = M.bowl(s.slip.t); return [['v', `${f(q.v)} m/s`], ['ω', `${f(q.w, 1)} rad/s`], ["bagian bawah menggelincir dengan v − Rω", `${f(q.vSlip)} m/s`], ['friction', q.slip ? `${f(B.f, 1)} N ke belakang` : "tidak ada: menggelinding"], ['K', `${f(q.K, 1)} J dari ${f(0.5 * B.m * B.v0 ** 2, 1)} J`]]; } },
  impulse: { text: `Setiap dorongan bekerja di tepi, tegak lurus jari-jari, sehingga lengan gayanya adalah jari-jari penuh R = ${f(M.IMP.R, 1)} m dan τ = FR. Dorongan keras memberi τ besar dalam waktu singkat, dorongan lembut memberi τ kecil dalam waktu lebih lama. Yang menentukan putaran akhir adalah τΔt, yaitu luasnya. Setelah dorongan tidak ada torsi (bantalannya licin), sehingga L tetap.`,
    facts: s => IM.map(p => { const q = M.imp(p, s.impulse.t); return [`${p.key}: τΔt = ${p.tau} × ${p.dt}`, `${p.J} kg·m²/s → L sekarang ${f(q.L, 0)}, ω ${f(q.w)} rad/s`]; }) },
  particle: { text: `L terhadap O digambar sebagai vektor, ke atas untuk arah berlawanan jarum jam jika dilihat dari atas (kaidah tangan kanan). Sebelum tumbukan, hanya bola yang memiliki L, yaitu mv<sub>0</sub>d. Setelah tumbukan, L bola mengarah ke bawah (bola bergerak ke arah sebaliknya) dan L batang mengarah ke atas. Total biru tidak berubah: pasak mendorong batang tepat di O, sehingga tidak ada torsi terhadap O. Momentum linear <i>tidak</i> kekal di sini: pasak memberi dorongan.`,
    facts: s => { const q = M.hit(s.particle.t); return [["r (O ke bola)", `${f(q.r)} m`], ["r sin φ = r<sub>⊥</sub>", `${f(HT.d)} m`], ["L bola = mv r<sub>⊥</sub>", `${f(q.Lb, 3)} kg·m²/s`], ["L batang = Iω", `${f(q.Lr, 3)} kg·m²/s`], ['total', `${f(q.L, 3)} kg·m²/s`]]; } },
};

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
  return `<svg class="chart" viewBox="0 0 ${W} ${top + 4 * rowH + 22}" role="img" aria-label="Bahagian tenaga kinetik yang translasi dan putaran bagi setiap pelumba">
    <text class="lab" x="150" y="14">mgh = ${f(mgh)} J di bawah →</text>${rows}
    <rect class="bar" x="150" y="${top + 4 * rowH + 4}" width="12" height="10"/><text class="ax" x="168" y="${top + 4 * rowH + 13}">½mv² (bergerak ke hadapan)</text>
    <rect x="290" y="${top + 4 * rowH + 4}" width="12" height="10" fill="${COLOR.mid}"/><text class="ax" x="308" y="${top + 4 * rowH + 13}">½Iω² (berputar)</text>
  </svg>`;
}

const at = (k, dy = 0.5) => [STATIONS[k], dy, 0];
const R0 = M.ROD, PX = M.PAX.list, WR = M.WRENCH, B = M.BOWL, IM = M.IMP.list, HT = M.HIT;
const D = M.DOOR.cases, [ring, discS, sphere] = M.SHAPES.list, sk0 = M.skater(0.2), sk1 = M.skater(4);

export const PAGES = [
  {
    kicker: "Bab 7", title: "Putaran", sub: "berputar, dalam bahasa gerakan",
    body: `
      <p class="lede">Setiap titik pada roda yang berputar berputar melalui <b>sudut</b> θ (dalam radian) yang sama dalam masa yang sama. Maka kita memerihalkan seluruh roda dengan sudut: ${tex.inline(String.raw`\omega = \frac{\Delta\theta}{\Delta t}`)} dalam rad/s, ${tex.inline(String.raw`\alpha = \frac{\Delta\omega}{\Delta t}`)} dalam rad/s².</p>
      <p>Lawan arah jam ialah positif. Roda ini memecut pada ${f(M.WHEEL.alpha, 1)} rad/s², kemudian membrek pada kadar yang sama. Semasa memecut, ω dan α mempunyai <b>tanda yang sama</b>; semasa menyahpecut, tanda <b>bertentangan</b>. Persamaan kinematik terpakai dengan x → θ, v → ω, a → α:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\omega = \omega_0 + \alpha t`)}</td><td>tiada Δθ</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta\theta = \omega_0 t + \tfrac12\alpha t^2`)}</td><td>tiada ω</td></tr>
        <tr><td>${tex.inline(String.raw`\omega^2 = \omega_0^2 + 2\alpha\Delta\theta`)}</td><td>tiada t</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 4.8, y0: 0, y1: 4, xlabel: "masa (s)", ylabel: "ω (rad/s)", cursors: ['wheelW'], label: "Halaju sudut melawan masa: naik, kemudian turun",
        series: [{ pts: curvePts(t => M.wheel(t).w, 0, M.WHEEL.run, 48), tag: [0.5, 1.6, "α > 0"] }, { cls: 'trend', pts: [], tag: [3.5, 2.4, "α < 0"] }] })}</div>
      <p class="hintline">Klik roda untuk melihat sudut yang telah dilaluinya.</p>`,
    cam: { target: [STATIONS.wheel, 1.15, 0], az: -14, el: 6, dist: 7.2 }, lit: 'wheel', scene: 'wheel', look: {},
    fig: "Roda yang semakin laju, kemudian membrek",
  },
  {
    kicker: '7.1', title: "Dua penunggang", sub: "v = rω",
    body: `
      <p class="lede">Pada karusel, kedua-dua penunggang berkongsi satu ω. Yang di tepi bergerak mengelilingi bulatan yang lebih besar dalam masa yang sama, jadi dia bergerak lebih laju: jejari dua kali ganda, laju dua kali ganda.</p>
      <table class="data">
        <tr><th></th><th>linear</th><th>sudut</th><th>hubungan</th></tr>
        <tr><td>sesaran</td><td>Δx</td><td>Δθ</td><td>${tex.inline(String.raw`s = r\Delta\theta`)}</td></tr>
        <tr><td>halaju</td><td>v</td><td>ω</td><td>${tex.inline(String.raw`v = r\omega`)}</td></tr>
        <tr><td>pecutan</td><td>a<sub>t</sub></td><td>α</td><td>${tex.inline(String.raw`a_t = r\alpha`)}</td></tr>
      </table>
      <p>Setiap penunggang juga mempunyai pecutan memusat a<sub>c</sub> = rω² ke arah pusat, akibat perubahan arah.</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 2.5, xlabel: "masa (s)", ylabel: "laju v (m/s)", cursors: ['disc1', 'disc2'], label: "Laju dua penunggang melawan masa",
        series: [{ pts: curvePts(t => M.DISC.r2 * M.disc(t).w, 0, M.DISC.run, 50), tag: [3.3, 1.75, `r = ${M.DISC.r2} m`] }, { pts: curvePts(t => M.DISC.r1 * M.disc(t).w, 0, M.DISC.run, 50), tag: [3.75, 0.12, `r = ${M.DISC.r1} m`] }] })}</div>
      <p class="hintline">Klik untuk membahagikan pecutan setiap penunggang. v: ${cm(V_SCALE)} setiap m/s; a: ${cm(A_SCALE)} setiap m/s².</p>`,
    cam: { target: [STATIONS.disc, 0.7, 0], az: -10, el: 42, dist: 10.5 }, lit: 'disc', scene: 'disc', look: {},
    fig: "Dua penunggang, satu ω",
  },
  {
    kicker: '7.2', title: "Tork", sub: "apa yang membuat benda berputar",
    body: `
      <p class="lede">Satu tolakan menggerakkan pintu hanya jika ia bertindak menjauhi engsel dan bukan terus ke arahnya. Kesan putarannya ialah <b>tork</b>, dalam N·m:</p>
      <div class="eq">${tex(String.raw`\tau = rF\sin\phi = F \times \text{lever arm}`)}</div>
      <p>r dari engsel ke tempat tolakan, φ ialah sudut antara r dan F. Hanya F sin φ, bahagian yang berserenjang dengan pintu, yang memutarnya.</p>
      <table class="data">
        <tr><th>tolakan ${f(M.DOOR.F, 0)} N yang sama</th><th>τ (N·m)</th></tr>
        ${D.map(c => `<tr><td>${c.name}</td><td>${f(c.tau)}</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 180, y0: 0, y1: 10, xlabel: "sudut φ antara r dan F (°)", ylabel: "τ (N·m)", label: "Tork melawan sudut tolakan pada dua jarak",
        series: [{ pts: curvePts(p => M.torque(0.85, M.DOOR.F, p), 0, 180), tag: [122, 7.6, "r = 0.85 m"] }, { pts: curvePts(p => M.torque(0.425, M.DOOR.F, p), 0, 180), tag: [118, 1.4, "r = 0.425 m"] }],
        marks: [[90, D[0].tau, '', 0, 0], [90, D[1].tau, '', 0, 0], [30, D[2].tau, '30°', -26, -6]] })}</div>
      <p class="hintline">Klik pintu untuk melukis setiap lengan tuas. Anak panah ${cm(F_LIGHT)} setiap newton.</p>`,
    cam: { target: [STATIONS.doors + 0.05, 0.6, -0.4], az: -14, el: 48, dist: 14.5 }, lit: 'doors', scene: 'doors', look: {},
    fig: "Tolakan sama, tiga tork",
  },
  {
    kicker: '7.3', title: "Keseimbangan", sub: "tiada tolakan, tiada putaran",
    body: `
      <p class="lede">Sebuah jambatan papan, dan peti ${M.PLANK.m} kg yang digelongsorkan perlahan-lahan merentasinya. Supaya kekal pegun, Σ<i>F</i> = 0 <i>dan</i> Στ = 0.</p>
      <p>Ambil tork pada titik dengan paling banyak yang tidak diketahui: penyokong A, di mana <i>F</i><sub>A</sub> tiada lengan tuas. Lawan arah jam +, ikut arah jam −:</p>
      <div class="eq">${tex(String.raw`L \cdot F_B - \frac{L}{2} \cdot Mg - x \cdot mg = 0`)}</div>
      <p>Kemudian Σ<i>F</i> = 0 memberikan <i>F</i><sub>A</sub> = (M + m)g − <i>F</i><sub>B</sub>. Semakin dekat peti kepada sesuatu penyokong, semakin banyak penyokong itu menanggung.</p>
      <div class="charts">${chart({ x0: 0, x1: 4, y0: 0, y1: 400, xlabel: "kedudukan peti x dari A (m)", ylabel: "daya sokongan (N)", cursors: ['plankA', 'plankB'], label: "Daya sokongan melawan kedudukan peti",
        series: [{ pts: curvePts(x => M.plank(x).FA, 0, 4, 4), tag: [3.55, M.plank(3.55).FA + 4, "F<tspan baseline-shift=\"sub\" font-size=\"8\">A</tspan>"] }, { pts: curvePts(x => M.plank(x).FB, 0, 4, 4), tag: [3.55, M.plank(3.55).FB - 60, "F<tspan baseline-shift=\"sub\" font-size=\"8\">B</tspan>"] }] })}</div>
      <p class="hintline">Klik papan untuk melihat tork pada A. Anak panah ${cm(F_HEAVY)} setiap newton.</p>`,
    cam: { target: [STATIONS.plank, 1.3, 0], az: -14, el: 10, dist: 13 }, lit: 'plank', scene: 'plank', look: {},
    fig: `Papan ${M.PLANK.M} kg, peti ${M.PLANK.m} kg`,
  },
  {
    kicker: '7.4', title: "Tangga", sub: "setara mana ia boleh condong?",
    body: `
      <p class="lede">Sebuah tangga ${M.LADDER.m} kg di atas lantai kasar bersandar pada dinding licin, yang hanya boleh menolak terus ke luar.</p>
      <p>Daya: <i>F</i><sub>N</sub> = mg dan <i>f</i><sub>s</sub> = <i>F</i><sub>w</sub>. Tork pada kaki O, di mana dua daya tersingkir:</p>
      <div class="eq">${tex(String.raw`(L\sin\theta) \cdot F_w = \left(\tfrac12 L\cos\theta\right) \cdot mg`)}</div>
      <p>Semakin rendah tangga, semakin besar geseran yang diperlukan oleh kaki. Geseran paling banyak μ<sub>s</sub>mg, jadi tangga tergelincir di bawah ${tex.inline(String.raw`\tan\theta_\text{min} = \frac{1}{2\mu_s}`)}: ${dg(M.LADDER.thMin)}° untuk μ<sub>s</sub> = ${f(M.LADDER.muS)}, walau apa pun jisim atau panjangnya.</p>
      <div class="charts">${chart({ x0: 40, x1: 85, y0: 0, y1: 120, xlabel: "sudut tangga θ (°)", ylabel: "geseran diperlukan (N)", cursors: ['ladder'], label: "Geseran diperlukan melawan sudut tangga",
        series: [{ pts: curvePts(d => Math.min(M.ladder(d * Math.PI / 180).f, 120), 41.2, 85) }, { cls: 'trend', pts: [[40, M.LADDER.muS * M.LADDER.W], [85, M.LADDER.muS * M.LADDER.W]], tag: [64, M.LADDER.muS * M.LADDER.W + 4, "geseran maksimum yang boleh diberi"] }],
        marks: [[dg(M.LADDER.thMin), M.LADDER.muS * M.LADDER.W, `θ<tspan baseline-shift="sub" font-size="8">min</tspan> = ${dg(M.LADDER.thMin)}°`, -62, 22]] })}</div>
      <p class="hintline">Klik tangga untuk melihat lengan tuas pada O. Anak panah ${cm(F_HEAVY)} setiap newton.</p>`,
    cam: { target: [STATIONS.ladder + 0.15, 1.45, 0], az: -18, el: 8, dist: 11.5 }, lit: 'ladder', scene: 'ladder', look: {},
    fig: "Tangga pada lantai kasar",
  },
  {
    kicker: '7.5', title: "Momen inersia", sub: "Στ = Iα",
    body: `
      <p class="lede">Hukum kedua Newton bagi putaran ialah Στ = Iα. <b>Momen inersia</b> ${tex.inline(String.raw`I = \sum mr^2`)} memainkan peranan jisim, dan jisim yang jauh daripada paksi paling banyak mempengaruhinya.</p>
      <p>Setiap bentuk mempunyai ${f(M.SHAPES.M, 1)} kg, jejari ${f(M.SHAPES.R, 1)} m dan tarikan ${f(M.SHAPES.F, 1)} N yang sama pada tali di sekeliling tepinya: τ = ${f(M.SHAPES.tau)} N·m.</p>
      <table class="data">
        <tr><th></th><th>${tex.inline(String.raw`I = fMR^2`)}</th><th>${tex.inline(String.raw`\alpha = \tau/I`)}</th></tr>
        ${M.SHAPES.list.map(s => `<tr><td>${s.key}</td><td>${tex.inline(String.raw`${{ '½': String.raw`\tfrac12`, '⅖': String.raw`\tfrac25` }[s.frac] ?? ''}MR^2`)}</td><td>${f(s.alpha)} rad/s²</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 8, xlabel: "masa (s)", ylabel: "ω (rad/s)", cursors: ['sh0', 'sh1', 'sh2'], label: "Halaju sudut gelang, cakera dan sfera",
        series: M.SHAPES.list.map(s => ({ pts: [[0, 0], [2.4, s.alpha * 2.4]], tag: [1.75, s.alpha * 1.75 + (s.key === 'sphere' ? 0.5 : s.key === 'disc' ? -0.3 : 0), s.key] })) })}</div>
      <p class="hintline">Klik bentuk untuk memotong cakera menjadi gelang. Anak panah ${cm(F_SHAPES)} setiap newton.</p>`,
    cam: { target: [STATIONS.inertia, 1.15, 0], az: -10, el: 22, dist: 10.2 }, lit: 'inertia', scene: 'inertia', look: {},
    fig: "Tork sama, tiga bentuk",
  },
  {
    kicker: "7.6 · AP Physics C", title: "Menjumlahkan I", sub: "I = ∫ r² dm",
    body: `
      <p class="lede">Potong jasad kepada kepingan kecil dm dan tambah r² dm bagi setiap satu: ${tex.inline(String.raw`I = \int r^2\,dm`)}. Jawapannya bergantung pada kedudukan paksi.</p>
      <p>Rod seragam (${f(R0.M, 1)} kg, ${f(R0.L, 1)} m) mempunyai ${tex.inline(String.raw`\lambda = \frac{M}{L}`)}, jadi hirisan dx mempunyai dm = λ dx. Cakera ialah gelang nipis, setiap satu dengan dm = σ·2πr dr (${tex.inline(String.raw`\sigma = \frac{M}{\pi R^2}`)}):</p>
      <table class="data">
        <tr><td>rod, paksi di tengah</td><td>${tex.inline(String.raw`\int_{-L/2}^{L/2} \lambda x^2\,dx`)}</td><td>${tex.inline(String.raw`\tfrac{1}{12}ML^2`)}</td></tr>
        <tr><td>rod, paksi di hujung</td><td>${tex.inline(String.raw`\int_0^L \lambda x^2\,dx`)}</td><td>${tex.inline(String.raw`\tfrac13 ML^2`)}</td></tr>
        <tr><td>cakera, paksi di tengah</td><td>${tex.inline(String.raw`\int_0^R r^2 \cdot \sigma 2\pi r\,dr`)}</td><td>${tex.inline(String.raw`\tfrac12 MR^2`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 1.8, xlabel: "jarak r dari paksi (m)", ylabel: "dI/dr = λr² (kg·m)", cursors: ['integE', 'integC'], label: "Sumbangan kepada I setiap meter rod melawan jarak dari paksi",
        series: [{ cls: 'bar', pts: [[0, 0], ...curvePts(r => R0.lam * r * r, 0, 1.2, 40), [1.2, 0]] }, { pts: curvePts(r => R0.lam * r * r, 0, 1.2, 40), tag: [0.25, 1.0, `hujung: luas 0→L = ${f(R0.Iend, 2)}`] }, { cls: 'trend', pts: [[0.6, 0], [0.6, 1.8]], tag: [0.62, 0.15, `tengah: 2 × (0→L/2) = ${f(R0.Icm, 2)}`] }] })}</div>
      <p class="hintline">Klik untuk mengasingkan hirisan dan gelang serta bandingkan hasil tambah dengan kamiran.</p>`,
    cam: { target: [STATIONS.integ - 0.3, 1.0, 0], az: -10, el: 22, dist: 14.5 }, lit: 'integ', scene: 'integ', look: {},
    fig: "Hirisan dan cincin",
  },
  {
    kicker: "7.7 · AP Physics C", title: "Paksi selari", sub: "I = I<sub>cm</sub> + Md²",
    body: `
      <p class="lede">Alihkan paksi sejauh d dari pusat jisim dan I bertambah sebanyak Md²:</p>
      <div class="eq">${tex(String.raw`I = I_\text{cm} + Md^2`)}</div>
      <p>Dipasak pada hujungnya, ${tex.inline(String.raw`d = \frac{L}{2}`)}: ${tex.inline(String.raw`\tfrac{1}{12}ML^2 + M(L/2)^2 = \tfrac13 ML^2`)} (pintu pada engselnya: ⅓MW²). Jadi τ = ${f(M.PAX.tau)} N·m yang sama memutarkannya empat kali lebih perlahan.</p>
      <table class="data">
        <tr><th>dipasak pada</th><th>I<sub>cm</sub></th><th>${tex.inline(String.raw`Md^2`)}</th><th>I</th><th>${tex.inline(String.raw`\alpha = \tau/I`)}</th></tr>
        ${PX.map(p => `<tr><td>${p.key}</td><td>${f(R0.Icm)}</td><td>${f(R0.M * p.d * p.d)}</td><td>${f(p.I)}</td><td>${f(p.alpha)}</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 4.5, xlabel: "masa (s)", ylabel: "ω (rad/s)", cursors: ['pax0', 'pax1'], label: "Halaju sudut kedua-dua rod melawan masa",
        series: PX.map((p, i) => ({ pts: [[0, 0], [2.4, p.alpha * 2.4]], tag: i ? [1.25, p.alpha * 1.25 + 0.15, "dipasak pada hujung"] : [0.75, 2.2, "di pusat"] })) })}</div>
      <p class="hintline">Klik rod untuk melihat jarak d. Anak panah ${cm(F_PAX)} setiap newton.</p>`,
    cam: { target: [STATIONS.parallel - 0.45, 0.8, 0.15], az: -10, el: 55, dist: 11 }, lit: 'parallel', scene: 'parallel', look: {},
    fig: "Tolakan sama, dua paksi",
  },
  {
    kicker: '7.8', title: "Kerja dan kuasa", sub: "W = τΔθ, P = τω",
    body: `
      <p class="lede">Tolakan ${f(WR.F, 0)} N pada sebuah sepana sepanjang ${f(WR.r, 2)} m memutar sebiji nat. Tangan bergerak sepanjang suatu lengkok s = rΔθ, jadi kerja yang dilakukannya ialah</p>
      <div class="eq">${tex(String.raw`W = F \cdot s = F \cdot r\Delta\theta = \tau\Delta\theta`)}</div>
      <p>kembar putaran bagi W = Fd. Kadar melakukan kerja ialah kuasa, kembar bagi P = Fv:</p>
      <div class="eq">${tex(String.raw`P = \tau\omega`)}</div>
      <p>Di sini τ = ${f(WR.tau, 0)} N·m pada ${f(WR.w, 1)} rad/s yang tetap: P = ${f(WR.P, 0)} W, dan satu hayunan 120° memerlukan ${f(M.wrench(9).W, 1)} J. Geseran ulir mengekalkan ω tetap, jadi kerja ini menjadi haba, bukan putaran. Tanpa geseran, kerja itu akan menjadi ½Iω².</p>
      <div class="charts">${chart({ x0: 0, x1: 2.2, y0: 0, y1: 45, xlabel: "sudut berputar Δθ (rad)", ylabel: "kerja W (J)", cursors: ['wrench'], label: "Kerja melawan sudut yang diputar: garis lurus berkecerunan τ",
        series: [{ pts: [[0, 0], [WR.stroke, WR.tau * WR.stroke]], tag: [0.95, WR.tau * 0.95 + 2, `kecerunan = τ = ${f(WR.tau, 0)} N·m`] }],
        marks: [[WR.stroke, WR.tau * WR.stroke, '120°', -36, 4]] })}</div>
      <p class="hintline">Klik sepana untuk melihat jejari dan lengkok. Anak panah ${cm(F_WRENCH)} per newton.</p>`,
    cam: { target: [STATIONS.wrench + 0.08, 0.15, 0.12], az: -14, el: 48, dist: 3.6 }, lit: 'wrench', scene: 'wrench', look: {},
    fig: "Sepana pada nat",
  },
  {
    kicker: '7.9', title: "Penggelekan", sub: "perlumbaan menuruni cerun",
    body: `
      <p class="lede">Sebiji sfera, sebuah cakera dan sebuah gelang bergolek dari rehat menuruni cerun ${dg(M.RACE.theta)}°, bersebelahan sebuah kotak yang menggelongsor di atas ais. Benda yang bergolek mesti menggunakan sebahagian tenaga untuk putaran:</p>
      <div class="eq">${tex(String.raw`mgh = \tfrac12 mv^2 + \tfrac12 I\omega^2`)}</div>
      <p>Dengan I = fmR² dan ${tex.inline(String.raw`\omega = \frac{v}{R}`)}, ${tex.inline(String.raw`v^2 = \frac{2gh}{1 + f}`)}. Jisim dan jejari terbatal; semakin kecil faktor bentuk f, semakin laju. Kotak menang, kemudian sfera, cakera, gelang. Apabila bergolek <i>naik</i> bukit, tenaga putaran memberi ketinggian tambahan.</p>
      <div class="charts">${energyBars()}</div>
      <p class="hintline">Klik pelumba untuk melihat gerakan cakera yang bergolek. Anak panah ${cm(RACE_V)} per m/s.</p>`,
    cam: { target: [STATIONS.race + 0.15, 0.6, 0], az: -14, el: 36, dist: 12.5 }, lit: 'race', scene: 'race', look: {},
    fig: "Kotak, sfera, cakera, cincin",
  },
  {
    kicker: "7.10 · AP Physics C", title: "Gelongsor, kemudian bergolek", sub: "sebiji bola boling",
    body: `
      <p class="lede">Sebiji bola boling meninggalkan tangan pada ${f(B.v0, 1)} m/s tanpa putaran. Bahagian bawahnya tergelincir, jadi geseran kinetik μ<sub>k</sub>mg bertindak ke belakang: ia memperlahankan bola dan, bertindak pada R, memutarkannya.</p>
      <table class="data cols">
        <tr><th>bergerak lurus: ${tex.inline(String.raw`\Sigma F = ma`)}</th><th>berputar: ${tex.inline(String.raw`\Sigma\tau = I\alpha,\ I = \tfrac25 mR^2`)}</th></tr>
        <tr><td>${tex.inline(String.raw`v = v_0 - \mu_k g t`)}</td><td>${tex.inline(String.raw`\omega = \frac{5\mu_k g}{2R}\,t`)}</td></tr>
      </table>
      <p>Ia bergolek apabila v = Rω:</p>
      <div class="eq">${tex(String.raw`t^* = \frac{2v_0}{7\mu_k g}, \quad v = \tfrac57 v_0`)}</div>
      <p>Dengan μ<sub>k</sub> = ${f(B.muK, 1)}: t* = ${f(B.tStar)} s dan ${f(B.xStar)} m, kemudian ia bergolek pada ${f(B.vf)} m/s. ${f(0.5 * B.m * B.v0 ** 2 - M.bowl(9).K, 1)} J menjadi haba.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.1, y0: 0, y1: 2.6, xlabel: "masa (s)", ylabel: "laju (m/s)", cursors: ['slipV', 'slipW'], label: "Laju bola v dan laju pinggir R omega melawan masa, bertemu pada t bintang",
        series: [{ pts: curvePts(t => M.bowl(t).v, 0, 1.1, 50), tag: [0.22, 2.0, 'v'] }, { pts: curvePts(t => B.R * M.bowl(t).w, 0, 1.1, 50), tag: [0.24, 0.15, "Rω"] }],
        marks: [[B.tStar, B.vf, 't*', 4, 18]] })}</div>
      <p class="hintline">Klik bola untuk melihat betapa lajunya bahagian bawahnya tergelincir. v: ${cm(RACE_V)} per m/s; f: ${cm(F_SLIP)} per newton.</p>`,
    cam: { target: [STATIONS.slip, 0.15, 0], az: -8, el: 18, dist: 7.2 }, lit: 'slip', scene: 'slip', look: {},
    fig: "Dilancarkan secara menggelongsor",
  },
  {
    kicker: '7.11', title: "Perigi", sub: "daya dan tork bersama",
    body: `
      <p class="lede">Sebuah baldi ${f(M.WELL.m, 1)} kg pada tali yang dililit pada dram ${f(M.WELL.M, 1)} kg, sebuah silinder pepejal. Lepaskan: baldi jatuh dan dram mula berputar.</p>
      <table class="data cols">
        <tr><th>baldi: ${tex.inline(String.raw`\Sigma F = ma`)}</th><th>dram: ${tex.inline(String.raw`\Sigma\tau = I\alpha,\ a = r\alpha`)}</th></tr>
        <tr><td>${tex.inline(String.raw`mg - T = ma`)}</td><td>${tex.inline(String.raw`rT = \tfrac12 Mr^2 \cdot \frac{a}{r}`)}, jadi ${tex.inline(String.raw`T = \tfrac12 Ma`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`a = \frac{mg}{m + \tfrac12 M} = ${f(M.WELL.a)}\ \text{m/s}^2`)}</div>
      <p>T = ${f(M.WELL.T)} N, kurang daripada berat. Dram yang lebih berat bermakna jatuhan yang lebih perlahan.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 8, xlabel: "masa (s)", ylabel: "laju baldi (m/s)", cursors: ['well'], label: "Laju baldi melawan masa, dibandingkan dengan jatuh bebas",
        series: [{ pts: [[0, 0], [M.WELL.run, M.WELL.a * M.WELL.run]], tag: [0.78, M.WELL.a * 0.78 - 1.6, "pada dram"] }, { cls: 'trend', pts: [[0, 0], [0.64, M.G * 0.64]], tag: [0.5, M.G * 0.5 + 0.6, "jatuh bebas"] }] })}</div>
      <p class="hintline">Klik perigi untuk membandingkan dengan jatuh bebas. Anak panah ${cm(F_LIGHT)} per newton.</p>`,
    cam: { target: [STATIONS.well + 0.25, 2.05, 0], az: 22, el: 8, dist: 14 }, lit: 'well', scene: 'well', look: {},
    fig: "Sebuah baldi dan dram penggulung",
  },
  {
    kicker: '7.12', title: "Impuls sudut", sub: "τΔt = ΔL",
    body: `
      <p class="lede">Benda yang berputar mempunyai <b>momentum sudut</b> L = Iω. Suatu tork mengubahnya, sama seperti daya mengubah p:</p>
      <div class="eq">${tex(String.raw`\Sigma\tau = \frac{\Delta L}{\Delta t}, \quad \text{so} \quad \tau\Delta t = \Delta L`)}</div>
      <p>τΔt ialah <b>impuls sudut</b>, luas di bawah graf τ–t. Dua alat permainan berputar yang serupa (I = ½MR² = ${f(M.IMP.I, 0)} kg·m²) menerima dua tolakan pada pinggir: A kuat dan singkat, B lembut dan lama. Luasnya sama, jadi kedua-duanya berakhir dengan L yang sama dan ω yang sama = ${f(IM[0].wf)} rad/s.</p>
      <div class="charts">${chart({ x0: 0, x1: 3, y0: 0, y1: 300, xlabel: "masa (s)", ylabel: "tork τ (N·m)", cursors: ['impT0', 'impT1'], label: "Tork melawan masa bagi dua tolakan: luas yang sama",
        series: [{ cls: 'bar', pts: [[0, 0], [0, IM[1].tau], [IM[1].dt, IM[1].tau], [IM[1].dt, 0]], tag: [1.55, IM[1].tau - 30, `B: ${IM[1].tau} × ${IM[1].dt} = ${IM[1].J}`] }, { pts: [[0, 0], [0, IM[0].tau], [IM[0].dt, IM[0].tau], [IM[0].dt, 0], [3, 0]], tag: [0.65, IM[0].tau - 50, `A: ${IM[0].tau} × ${IM[0].dt} = ${IM[0].J}`] }] })}</div>
      <p class="hintline">Klik sebuah alat permainan berputar untuk melihat lengan tuasnya. Anak panah ${cm(F_HEAVY)} per newton.</p>`,
    cam: { target: [STATIONS.impulse, 0.5, 0.2], az: -10, el: 36, dist: 16.5 }, lit: 'impulse', scene: 'impulse', look: {},
    fig: "Kuat dan singkat, lembut dan lama",
  },
  {
    kicker: '7.13', title: "Putaran", sub: "momentum sudut, L = Iω",
    body: `
      <p class="lede">Tanpa tork luar, <b>momentum sudut</b> L = Iω tidak boleh berubah: I<sub>0</sub>ω<sub>0</sub> = I<sub>f</sub>ω<sub>f</sub>.</p>
      <p>Seorang pemain luncur berputar sambil memegang pemberat ${f(M.SKATE.m, 1)} kg di luar, kemudian mengangkatnya ke atas kepala. Ais hampir tidak memberikan tork. Menarik jisim ke dalam mengecilkan I, jadi ω bertambah. L kekal, tetapi K<sub>r</sub> meningkat: lengannya melakukan kerja.</p>
      <table class="data">
        <tr><th></th><th>lengan di luar</th><th>lengan di atas</th></tr>
        <tr><td>I (kg·m²)</td><td>${f(sk0.I)}</td><td>${f(sk1.I)}</td></tr>
        <tr><td>ω (rad/s)</td><td>${f(sk0.w)}</td><td>${f(sk1.w)}</td></tr>
        <tr><td>${tex.inline(String.raw`L = I\omega`)}</td><td>${f(sk0.L)}</td><td>${f(sk1.L)}</td></tr>
        <tr><td>${tex.inline(String.raw`K_\text{r} = \tfrac12 I\omega^2`)} (J)</td><td>${f(sk0.K)}</td><td>${f(sk1.K)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: +M.SKATE.run.toFixed(1), y0: 0, y1: 5, xlabel: "masa (s)", ylabel: "ω (rad/s)", cursors: ['skater'], label: "Halaju sudut peluncur ais melawan masa",
        series: [{ pts: curvePts(t => M.skater(t).w, 0, M.SKATE.run, 120) }] })}</div>
      <p class="hintline">Klik pemain luncur untuk melihat kedudukan awal pemberat.</p>`,
    cam: { target: [STATIONS.skater, 1.3, 0], az: -16, el: 16, dist: 9.6 }, lit: 'skater', scene: 'skater', look: {},
    fig: "Tangan dirapatkan, putaran bertambah laju",
  },
  {
    kicker: "7.14 · AP Physics C", title: "L bagi satu zarah", sub: "L = r × p",
    body: `
      <p class="lede">Sebiji bola yang menggelongsor pada garis lurus mempunyai momentum sudut tentang titik O:</p>
      <div class="eq">${tex(String.raw`\vec{L} = \vec{r} \times \vec{p}, \quad |\vec{L}| = mvr\sin\phi = mvr_\perp`)}</div>
      <p>r<sub>⊥</sub> = d ialah jarak dari O ke garis gerakan. Semasa bola menggelongsor, r dan φ berubah tetapi r sin φ kekal d: <b>L adalah malar</b> sepanjang garis lurus. Kemudian ia mengenai sebatang rod ${f(HT.M, 1)} kg yang dipasak pada O. Pasak tidak mempunyai tork tentang O, jadi L tentang O adalah kekal:</p>
      <div class="eq">${tex(String.raw`mv_0 d = -mv_f d + \tfrac13 ML^2\omega`)}</div>
      <p>Kenyal: bola ${f(HT.m, 1)} kg melantun balik pada ${f(-HT.v1)} m/s; rod berputar pada ${f(HT.w)} rad/s.</p>
      <div class="charts">${chart({ x0: 0, x1: 2.1, y0: -0.4, y1: 1.4, zero: true, xlabel: "masa (s)", ylabel: "L pada O (kg·m²/s)", cursors: ['hitB', 'hitR', 'hitL'], label: "Momentum sudut bola, rod dan jumlahnya melawan masa",
        series: [{ pts: [[0, M.hit(0).Lb], [HT.tHit, M.hit(0).Lb], [HT.tHit, M.hit(9).Lb], [2.1, M.hit(9).Lb]], tag: [1.5, M.hit(9).Lb + 0.01, 'ball'] }, { cls: 'trend', pts: [[0, 0], [HT.tHit, 0], [HT.tHit, HT.I * HT.w], [2.1, HT.I * HT.w]], tag: [1.3, HT.I * HT.w + 0.02, 'rod'] }, { cls: 'curve total', pts: [[0, M.hit(0).L], [2.1, M.hit(0).L]], tag: [0.15, M.hit(0).L - 0.22, 'total'] }] })}</div>
      <p class="hintline">Klik untuk melukis L sebagai vektor. p: ${cm(P_SCALE)} per kg·m/s.</p>`,
    cam: { target: [STATIONS.particle - 0.4, 0.15, 0.15], az: -14, el: 52, dist: 8.5 }, lit: 'particle', scene: 'particle', look: {},
    fig: "Sebiji bola, sebatang pin dan sebatang rod",
  },
];

// ---------- click a scene: what it breaks into ----------
const turns = th => (th / (2 * Math.PI));
export const PLATES = {
  wheel: { text: `Garis putus-putus ialah kedudukan awal jejari yang ditanda; lengkok kelabu ialah sudut yang telah dilaluinya sejak itu, θ, dibaca dalam radian. Injap telah bergerak sepanjang lengkok s = rθ di sisi roda. Setiap titik pada roda berputar melalui θ yang sama, tetapi titik yang lebih jauh bergerak lebih jauh. Satu putaran penuh ialah 2π rad sesaran sudut, walaupun injap kembali ke tempat asalnya (sesaran linear sifar).`,
    facts: s => { const q = M.wheel(s.wheel.t); return [['θ', `${f(q.th)} rad = ${f(turns(q.th))} putaran`], ["panjang lengkok s = rθ", `${f(M.WHEEL.R * q.th)} m`], ['ω', `${f(q.w)} rad/s`], ['α', `${f(q.a)} rad/s²`], ["laju tepi v = rω", `${f(M.WHEEL.R * q.w)} m/s`]]; } },
  disc: { text: `Pecutan setiap penunggang terbahagi kepada dua. a<sub>t</sub> (sepanjang lintasan) mengubah lajunya; ia menghala ke hadapan semasa tunggangan memecut dan ke belakang semasa memperlahan. a<sub>c</sub> (ke arah pusat) memutarkannya mengelilingi bulatan dan bertambah dengan ω². Anak panah merah ialah hasil tambah keduanya, ${tex.inline(String.raw`a = r\sqrt{\omega^4 + \alpha^2}`)}. Kedua-duanya berganda pada jejari dua kali ganda.`,
    facts: s => { const q = M.disc(s.disc.t), p1 = M.pointAt(M.DISC.r1, q), p2 = M.pointAt(M.DISC.r2, q); return [["ω, α (dikongsi)", `${f(q.w)} rad/s, ${f(q.a)} rad/s²`], [`r = ${M.DISC.r1} m: v, a<sub>t</sub>, a<sub>c</sub>`, `${f(p1.v)}, ${f(p1.at)}, ${f(p1.ac)}`], [`r = ${M.DISC.r2} m: v, a<sub>t</sub>, a<sub>c</sub>`, `${f(p2.v)}, ${f(p2.at)}, ${f(p2.ac)}`]]; } },
  doors: { text: `Panjangkan setiap daya sepanjang <b>garis tindakannya</b> (putus-putus). <b>Lengan tuas</b> r<sub>⊥</sub> ialah jarak terpendek dari engsel ke garis itu, bertemu secara serenjang. τ = F·r<sub>⊥</sub>. Pada pintu di sebelah kanan, tolakan terbahagi kepada F<sub>⊥</sub>, yang memutar pintu, dan F<sub>∥</sub>, yang menolak sepanjang pintu ke arah engsel dan tidak membantu putaran. Separuhkan r, atau condongkan tolakan kepada 30° (sin 30° = ½), dan tork menjadi separuh.`,
    facts: () => D.map(c => [c.name, `r⊥ = ${f(c.arm, 3)} m → τ = ${f(c.tau)} N·m`]) },
  plank: { text: `Tork tentang A. Setiap daya memutar papan dengan (jaraknya dari A) × (daya). Berat papan bertindak di tengahnya, L/2; berat peti di x; F<sub>B</sub> di L. F<sub>A</sub> bertindak pada pivot, jadi ia tiada tork. Berat memutar ikut arah jam (−), F<sub>B</sub> melawan arah jam (+), dan keduanya saling membatalkan.`,
    facts: s => { const x = M.crateX(s.clock * M.SLOW), q = M.plank(x); return [["τ bagi F<sub>B</sub> (+)", `${f(M.PLANK.L)} × ${f(q.FB, 1)} = ${f(M.PLANK.L * q.FB, 0)} N·m`], ["τ papan Mg (−)", `${f(M.PLANK.L / 2)} × ${f(M.PLANK.Wp, 1)} = ${f(M.PLANK.L / 2 * M.PLANK.Wp, 0)} N·m`], ["τ peti mg (−)", `${f(x)} × ${f(M.PLANK.Wc, 1)} = ${f(x * M.PLANK.Wc, 0)} N·m`], ["Στ pada A", "0 N·m"], ["F<sub>A</sub>, F<sub>B</sub>", `${f(q.FA, 1)} N, ${f(q.FB, 1)} N`]]; } },
  ladder: { text: `Tentang kaki O, hanya dua daya yang mempunyai tork. Daya dinding adalah mengufuk, jadi panjangkan ke sisi: lengan tuasnya ialah ketinggian puncak, L sin θ. Berat adalah mencancang, jadi panjangkan ke bawah: lengan tuasnya ialah jarak mengufuk ke tengah, ½L cos θ. F<sub>N</sub> dan f<sub>s</sub> bertindak pada O sendiri dan tersingkir.`,
    facts: s => { const th = M.ladderAngle(s.clock * M.SLOW), q = M.ladder(th); return [['θ', `${dg(th)}°`], ["F<sub>w</sub> × L sin θ", `${f(q.Fw * M.LADDER.L * Math.sin(th), 1)} N·m`], ["mg × ½L cos θ", `${f(M.LADDER.W * M.LADDER.L / 2 * Math.cos(th), 1)} N·m`], ["geseran yang diperlukan", `${f(q.f, 1)} N`], ["μ<sub>s</sub>F<sub>N</sub> maksimum yang ada", `${f(q.fMax, 1)} N`]]; } },
  inertia: { text: `Cakera terpisah kepada empat gelang nipis yang sama lebar. Setiap gelang mempunyai semua jisimnya pada kira-kira satu jejari, jadi I-nya kira-kira mr². Gelang luar mempunyai lebih jisim <i>dan</i> terletak lebih jauh, jadi ia mendominasi. Menjumlahkannya memberi ½MR², separuh daripada gelang yang semua jisimnya di pinggir. Sfera pepejal mempunyai lebih banyak jisim berhampiran paksi: ⅖MR².`,
    facts: () => M.discAsRings(4).map((r, k) => [`gelang ${k + 1}: ${f(r.r0, 1)}–${f(r.r1, 1)} m, ${f(r.m, 3)} kg`, `I = ${f(r.I, 4)} kg·m²`]).concat([['sum', `${f(M.discAsRings(4).reduce((a, r) => a + r.I, 0), 4)} = ½MR²`]]) },
  race: { text: `Apabila bergolek tanpa tergelincir, titik yang menyentuh cerun berada seketika dalam keadaan rehat. Pusat bergerak pada v dan bahagian atas pada 2v: seluruh cakera berputar tentang titik sentuhan. Itulah sebabnya ${tex.inline(String.raw`\omega = \frac{v}{R}`)}. Kotak, yang menggelongsor di atas ais, tiada putaran untuk dibayar dan tiba dahulu. Pembahagian tenaga adalah sama untuk sebarang jisim atau saiz: sfera mengekalkan ${tex.inline(String.raw`\frac{1}{1 + \frac25}`)} = 71% sebagai ½mv².`,
    facts: s => M.RACE.list.map(o => { const q = M.race(o, s.race.t), e = M.energy(o, q.v); return [o.name, `½mv² ${f(e.Kt)} J + ½Iω² ${f(e.Kr)} J`]; }) },
  well: { text: `Bayang itu ialah sebuah baldi dalam jatuh bebas: tanpa apa-apa untuk diputar, ia akan jatuh pada g. Tali menarik pada tepi dram, pada jarak r dari gandar dan serenjang dengannya, jadi torknya ialah rT. Tork itu mesti memutarkan dram, jadi T kekal di bawah mg dan baldi jatuh pada hanya ${f(M.WELL.a)} m/s². Dua jisim pada takal yang berat (mesin Atwood) berfungsi dengan cara yang sama: ${tex.inline(String.raw`a = \frac{(m_1 - m_2)g}{m_1 + m_2 + \frac12 M}`)}.`,
    facts: s => { const q = M.well(s.well.t); return [["baldi jatuh", `${f(q.y)} m pada ${f(q.v)} m/s`], ["jatuh bebas ialah", `${f(Math.min(0.5 * M.G * s.well.t ** 2, M.WELL.h))} m`], ["tork rT", `${f(M.WELL.R * M.WELL.T)} N·m`], ["ω dram", `${f(q.w)} rad/s`]]; } },
  skater: { text: `Sfera bayang menandakan kedudukan pemberat semasa lengan di luar. Menggerakkannya ke dalam dari r = ${f(M.SKATE.rOut)} m mengurangkan 2mr² daripada ${f(2 * M.SKATE.m * M.SKATE.rOut ** 2)} kepada ${f(2 * M.SKATE.m * M.SKATE.rIn ** 2, 3)} kg·m². L = Iω tidak berubah, jadi ω meningkat dengan faktor yang sama I menurun.`,
    facts: s => { const q = M.skater(s.skater.t); return [['r', `${f(q.r)} m`], ['I', `${f(q.I)} kg·m²`], ['ω', `${f(q.w)} rad/s`], ["L = Iω", `${f(q.L, 3)} kg·m²/s`], ["K<sub>r</sub>", `${f(q.K)} J`]]; } },
  integ: { text: `Kepingan-kepingan itu menggelongsor berpisah dan gelang-gelang terangkat. Setiap kepingan mempunyai jisim yang sama dm = λΔx, tetapi sumbangannya kepada I ialah r²dm, jadi kepingan yang jauh paling berpengaruh: pada rod yang dipasak di hujung, kepingan terakhir 19 kali lebih jauh daripada yang pertama, jadi ia menyumbang 19² = 361 kali ganda. Jumlahkan kepingan-kepingan itu, ${tex.inline(String.raw`\sum r^2\Delta m`)}, dan hasil tambahnya menghampiri kamiran apabila kepingan menjadi lebih nipis. Gelang-gelang berfungsi dengan cara yang sama, tetapi jisim setiap gelang juga bertambah dengan r (dm = σ2πr dr), jadi ${tex.inline(String.raw`I = \int \sigma 2\pi r^3\,dr`)}.`,
    facts: () => [[`${R0.N} kepingan, paksi di tengah`, `Σr²Δm = ${f(M.rodSum(R0.N, 0), 4)} kg·m²`], ["kamiran ML²/12", `${f(R0.Icm, 4)} kg·m²`], [`${R0.N} kepingan, paksi di hujung`, `Σr²Δm = ${f(M.rodSum(R0.N, -R0.L / 2), 4)} kg·m²`], ["kamiran ML²/3", `${f(R0.Iend, 4)} kg·m²`], ["100 hirisan, pusat", `${f(M.rodSum(100, 0), 5)} kg·m²`]] },
  parallel: { text: `Garis putus-putus ialah paksi kedua yang melalui pusat jisim rod yang dipin pada hujungnya, selari dengan pin. Pada paksi itu rod mempunyai ${tex.inline(String.raw`I_\text{cm} = \frac{ML^2}{12}`)}, sama seperti rod yang satu lagi. Diukur dari pin, setiap bahagian berada pada kedudukannya dari pusat jisim ditambah ${tex.inline(String.raw`d = \frac{L}{2}`)}. Kuasa duakan dan tambah: sebutan silang terbatal (pada pusat jisim, bahagian-bahagian itu seimbang), meninggalkan I<sub>cm</sub> + Md². Teorem ini hanya berfungsi dari paksi pusat jisim: I paling kecil di situ.`,
    facts: s => PX.map(p => [`dipin pada ${p.key}: I<sub>cm</sub> + Md²`, `${f(R0.Icm)} + ${f(R0.M * p.d * p.d)} = ${f(p.I)} kg·m²`]).concat(PX.map(p => [`${p.key}: ω`, `${f(M.paxSpin(p, s.parallel.t).w)} rad/s`])) },
  wrench: { text: `Garis kelabu ialah tempat hayunan bermula. Lintasan tangan ialah lengkok kelabu, s = rΔθ, dan tolakan sentiasa sepanjang lintasan itu, serenjang dengan pemegang. Maka W = Fs = F·rΔθ = τΔθ: kerja ialah tork darab sudut (dalam radian). Sepana yang dua kali lebih panjang memerlukan separuh tolakan untuk τ yang sama, tetapi tangan bergerak dua kali lebih jauh: kerja yang sama.`,
    facts: s => { const q = M.wrench(s.wrench.t); return [["Δθ", `${f(q.th)} rad = ${dg(q.th)}°`], ["lengkok s = rΔθ", `${f(q.s, 3)} m`], ['F·s', `${f(WR.F * q.s, 1)} J`], ['τΔθ', `${f(q.W, 1)} J`], ["P = τω", `${f(q.P, 0)} W`]]; } },
  slip: { text: `Bahagian bawah bola bergerak pada v − Rω (kelabu, di lantai). Selagi ia tidak sifar, bola menggelongsor dan geseran kinetik bertindak melawannya. v berkurang dan Rω bertambah (anak panah kelabu di atas) sehingga kedua-duanya sama; kemudian bahagian bawah pegun, geseran berhenti dan bola bergolek. Pada garis sentuhan, geseran tiada tork, jadi mvR + Iω kekal sama: ${tex.inline(String.raw`mv_0R = mvR + \tfrac25 mR^2\left(\frac{v}{R}\right)`)} memberi ${tex.inline(String.raw`v = \frac{5v_0}{7}`)} semula.`,
    facts: s => { const q = M.bowl(s.slip.t); return [['v', `${f(q.v)} m/s`], ['ω', `${f(q.w, 1)} rad/s`], ["bahagian bawah menggelongsor pada v − Rω", `${f(q.vSlip)} m/s`], ['friction', q.slip ? `${f(B.f, 1)} N ke belakang` : "tiada: bergolek"], ['K', `${f(q.K, 1)} J daripada ${f(0.5 * B.m * B.v0 ** 2, 1)} J`]]; } },
  impulse: { text: `Setiap tolakan bertindak pada pinggir, serenjang dengan jejari, jadi lengan tuas ialah jejari penuh R = ${f(M.IMP.R, 1)} m dan τ = FR. Tolakan kuat memberi τ besar untuk masa yang singkat, tolakan lembut memberi τ kecil untuk masa lebih lama. Yang menentukan putaran akhir ialah τΔt, iaitu luas. Selepas tolakan tiada tork (galas licin), jadi L kekal.`,
    facts: s => IM.map(p => { const q = M.imp(p, s.impulse.t); return [`${p.key}: τΔt = ${p.tau} × ${p.dt}`, `${p.J} kg·m²/s → L kini ${f(q.L, 0)}, ω ${f(q.w)} rad/s`]; }) },
  particle: { text: `L pada O dilukis sebagai vektor, ke atas untuk lawan arah jam dilihat dari atas (petua tangan kanan). Sebelum perlanggaran, hanya bola mempunyai L, mv<sub>0</sub>d. Selepasnya, L bola menghala ke bawah (ia bergerak ke arah sebaliknya) dan L rod menghala ke atas. Jumlah biru tidak berubah: pin menolak rod pada O sendiri, jadi ia tiada tork pada O. Momentum linear <i>tidak</i> kekal di sini: pin menolak.`,
    facts: s => { const q = M.hit(s.particle.t); return [["r (O ke bola)", `${f(q.r)} m`], ["r sin φ = r<sub>⊥</sub>", `${f(HT.d)} m`], ["L bola = mv r<sub>⊥</sub>", `${f(q.Lb, 3)} kg·m²/s`], ["L rod = Iω", `${f(q.Lr, 3)} kg·m²/s`], ['total', `${f(q.L, 3)} kg·m²/s`]]; } },
};

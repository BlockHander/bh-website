// Chapter 15, page by page (after the AP Physics C E&M organizer, Unit 8). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS as ST } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const GREY = COLOR.mid;

// ---------- small SVG charts for the left page: two quantities, one axis each side ----------
const W = 420, HH = 160, P = { l: 44, r: 44, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (HH - P.t - P.b) };
function chart({ L, Rt, series, xlabel, ylabel, rlabel, marks = [], cursors = [], label, under = '' }) {
  const { x0, x1 } = L, sx = x => CH.sx(x, x0, x1), sy = (y, a = L) => CH.sy(y, a.y0, a.y1);
  const paths = series.map(s => { const a = s.r ? Rt : L, c = s.r ? GREY : null;
    return `<path class="curve"${c ? ` style="stroke:${c}"` : ''} d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y, a).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1], a) - 6}"${c ? ` style="fill:${c}"` : ''}>${s.tag[2]}</text>` : ''); }).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = L.y0 < 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${HH}" role="img" aria-label="${label}">
    ${under}<rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${HH - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(L.y1) + 4}" text-anchor="end">${L.y1}</text><text class="ax" x="${P.l - 6}" y="${sy(L.y0) + 4}" text-anchor="end">${L.y0}</text>
    <text class="ax" x="${W - P.r + 6}" y="${sy(Rt.y1, Rt) + 4}" style="fill:${GREY}">${Rt.y1}</text><text class="ax" x="${W - P.r + 6}" y="${sy(Rt.y0, Rt) + 4}" style="fill:${GREY}">${Rt.y0}</text>
    <text class="ax" x="${P.l}" y="${HH - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${HH - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="lab" x="${W - P.r - 6}" y="${P.t + 13}" text-anchor="end" style="fill:${GREY}">${rlabel}</text>
    <text class="ax" x="${(P.l + W - P.r) / 2}" y="${HH - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, r]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${r ? ` style="fill:${GREY}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// chart ranges (left and right axes), shared with the live cursors in main.js
export const R = {
  phi0: { x0: 0, x1: 6, y0: -40, y1: 40 }, emf0: { x0: 0, x1: 6, y0: -45, y1: 45 },
  i1: { x0: 0, x1: 6, y0: -2, y1: 2 }, emf2: { x0: 0, x1: 6, y0: -0.3, y1: 0.3 },
  phiW: { x0: 0, x1: 3, y0: 0, y1: 1.5 }, emfW: { x0: 0, x1: 3, y0: 0, y1: 2 },
  phiX: { x0: 0, x1: 2, y0: -40, y1: 40 }, emfX: { x0: 0, x1: 2, y0: -60, y1: 60 },
  v: { x0: 0, x1: 5, y0: 0, y1: 1 }, pw: { x0: 0, x1: 5, y0: 0, y1: 0.2 },
  iS: { x0: 0, x1: 4, y0: -2, y1: 2 }, eS: { x0: 0, x1: 4, y0: -6, y1: 6 },
  iRL: { x0: 0, x1: 8, y0: -3, y1: 3 }, vRL: { x0: 0, x1: 8, y0: -12, y1: 12 },
  qLC: { x0: 0, x1: +(2 * M.LC.T * 1e3).toFixed(2), y0: -100, y1: 100 }, iLC: { x0: 0, x1: +(2 * M.LC.T * 1e3).toFixed(2), y0: -100, y1: 100 },
};
// live energy bars (the LC circuit): heights set in main.js, full height = the total Q²/2C
export const BARS = { x: 90, w: 56, gap: 50, base: 112, top: 16 };
const barChart = (key, items, top) => `<svg class="chart" viewBox="0 0 ${W} ${BARS.base + 26}" role="img" aria-label="Energy bar chart, live">
  <line class="zero" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap) - BARS.gap + 20}" y1="${BARS.base}" y2="${BARS.base}"/>
  <line class="grid" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap) - BARS.gap + 20}" y1="${BARS.top}" y2="${BARS.top}" style="stroke:${COLOR.faint};stroke-dasharray:3 3"/>
  <text class="ax" x="${BARS.x - 26}" y="${BARS.top + 4}" text-anchor="end">${top}</text><text class="ax" x="${BARS.x - 26}" y="${BARS.base + 4}" text-anchor="end">0</text>
  ${items.map(([k, name, color], i) => `<rect data-bar="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap)}" width="${BARS.w}" y="${BARS.base}" height="0" style="fill:${color};stroke:${COLOR.axis};stroke-width:.8"/>
    <text class="lab" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base + 18}" text-anchor="middle">${name}</text>
    <text class="ax" data-val="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base - 6}" text-anchor="middle"></text>`).join('')}
</svg>`;
const sq = k => `satu petak grid = ${k}`;
const two = (l, r, o) => `<div class="charts">${chart({ L: R[l], Rt: R[r], cursors: [[l], [r, 1]], ...o })}</div>`;

// Lenz's four cases, from the model at mid-run
const lenzRows = M.CASES.map(c => {
  const r = M.lenzCase(c, M.LENZ.run * 0.6), Bdir = r.Bx < 0 ? '←' : '→', grows = c.move === 'in';
  return `<tr><td>${c.name}</td><td>${Bdir} ${grows ? 'growing' : 'shrinking'}</td><td>${f(r.emf * 1e6, 1)} µV</td><td>${r.emf > 0 ? '←' : '→'}</td></tr>`;
}).join('');
const steps = rows => `<table class="data eqs">${rows.map(([e, n]) => `<tr><td>${e}</td><td>${n}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 15", title: "Aruhan", sub: "fluks yang berubah menghasilkan d.g.e.",
    body: `
      <p class="lede">Arus menghasilkan medan magnet. Faraday mendapati sebaliknya: fluks magnet yang <b>berubah</b> melalui gelung memacu arus mengelilinginya.</p>
      <div class="eq">${tex(String.raw`\Phi_B = \int \vec{B}\cdot d\vec{A}\qquad \mathcal{E} = -\frac{d\Phi_B}{dt}`)}</div>
      <p>Fluks ialah medan yang dijumlahkan pada permukaan yang merentangi gelung, dalam weber (T·m²); <i>N</i> lilitan memberikan ${tex.inline(String.raw`\mathcal{E} = -N\frac{d\Phi}{dt}`)}. Dgme ialah ${tex.inline(String.raw`\oint \vec{E}\cdot d\vec{s}`)} bagi <b>medan elektrik aruhan</b> yang tiada permulaan atau penghujung: ia tidak konservatif. Di sini magnet menghampiri gelung dan menjauhinya; ε ialah negatif kecerunan Φ.</p>
      ${two('phi0', 'emf0', { xlabel: "t (s)", ylabel: "Φ (µWb)", rlabel: "ε (µV)", label: "Fluks melalui gelung dan dgme, melawan masa",
        series: [{ pts: samples(160, 0, 6, t => M.fluxScene(t).Phi * 1e6) }, { r: 1, pts: samples(160, 0, 6, t => M.fluxScene(t).emf * 1e6) }] })}
      <p class="hintline">Klik gelung untuk B·dA petak demi petak. 1 m = 10 petak; ${sq("5 mA")}.</p>`,
    cam: { target: [ST.flux + 1.0, 1.7, 0], az: 30, el: 12, dist: 13 }, lit: 'flux', scene: 'flux', look: {},
    fig: "Sebuah magnet masuk dan keluar daripada gelung",
  },
  {
    kicker: '15.1', title: "Hukum Lenz", sub: "arus menentang perubahan itu",
    body: `
      <p class="lede">Tanda negatif: arus aruhan menghasilkan medan <i>B</i><sub>ind</sub> yang <b>menentang perubahan</b> fluks, bukan fluks itu sendiri.</p>
      <table class="data"><tr><th>kes</th><th>B pada gelung</th><th>ε</th><th>B<sub>ind</sub></th></tr>${lenzRows}</table>
      <ul class="rules">
        <li>fluks bertambah: <i>B</i><sub>ind</sub> menuju melawan <i>B</i>;</li>
        <li>fluks berkurang: <i>B</i><sub>ind</sub> menuju searah <i>B</i>;</li>
        <li>petua tangan kanan menukar <i>B</i><sub>ind</sub> kepada <i>I</i>.</li>
      </ul>
      <p>Ini ialah keabadian tenaga: gelung menolak kutub yang menghampiri dan menarik kembali kutub yang menjauh, jadi menghasilkan arus memerlukan kerja. Dalam logam pepejal, brek yang sama menghasilkan <b>arus pusar</b>, yang memanaskannya. Vektor luas ke kiri: Φ > 0 apabila <i>B</i> menuju ke kiri.</p>
      <p class="hintline">Klik gelung untuk medannya sendiri, bergaris putus. <i>I</i> dan anak panah putus-putus hanya menunjukkan arah; ${sq("10 mT")}.</p>`,
    cam: { target: [ST.lenz - 0.35, 2.1, 0], az: 26, el: 8, dist: 21 }, lit: 'nIn', scene: 'lenz', look: {},
    fig: "Kutub U atau S, menghampiri atau menjauhi",
  },
  {
    kicker: '15.2', title: "Aruhan bersama", sub: "satu arus, d.g.e. yang lain",
    body: `
      <p class="lede">Arus yang berubah dalam gegelung 1 mengubah medannya melalui gegelung 2. Fluks itu berkadar dengan <i>I</i><sub>1</sub>, jadi</p>
      <div class="eq">${tex(String.raw`\mathcal{E}_2 = -N_2\frac{d\Phi_2}{dt} = -M\frac{dI_1}{dt}`)}</div>
      <p><b>Kearuhan saling</b> <i>M</i> ialah geometri: ${f(M.COILS.M * 1e6, 0)} µH untuk gegelung 100 lilitan ini. Pada <b>teras besi</b>, besi membawa fluks melalui kedua-dua belitan, μ<sub>r</sub> ≈ ${M.CORE.muR} kali lebih kuat: <i>M</i> = ${f(M.CORE.M * 1e3, 0)} mH. Apabila <i>I</i>(<i>t</i>) meningkat, <i>B</i>(<i>t</i>) bertambah ke kiri dan <i>B</i><sub>ind</sub> menuju ke kanan.</p>
      ${two('i1', 'emf2', { xlabel: "t (s)", ylabel: "I₁ (A)", rlabel: "ε₂ (mV)", label: "Arus dalam gegelung 1 dan dgme dalam gegelung 2 melawan masa",
        series: [{ pts: samples(120, 0, 6, t => M.coilsScene(t).I1) }, { r: 1, pts: samples(120, 0, 6, t => M.coilsScene(t).emf * 1e3) }] })}
      <p class="hintline">Klik mana-mana. ${sq("4 A")} dalam gegelung 1, 0.5 mA dalam gegelung 2, 0.25 T dalam besi.</p>`,
    cam: { target: [ST.mutual, 1.95, 0], az: 26, el: 10, dist: 13.5 }, lit: 'mutual', scene: 'mutual', look: {},
    fig: "Dua gegelung; teras besi",
  },
  {
    kicker: '15.3', title: "Menjauhi dawai", sub: "ke medan yang lebih lemah",
    body: `
      <p class="lede">Gelung ${M.WIRE.b * 100} × ${M.WIRE.a * 100} cm bergerak menjauhi wayar yang membawa ${M.WIRE.I} A pada ${M.WIRE.v * 100} cm/s. ${tex.inline(String.raw`B = \frac{\mu_0 I}{2\pi r}`)} berubah, jadi jumlahkan dalam jalur:</p>
      ${steps([
        [tex.inline(String.raw`\Phi = \int_r^{r+a} \frac{\mu_0 I}{2\pi s}\,b\,ds`), 'strips'],
        [tex.inline(String.raw`\quad = \frac{\mu_0 Ib}{2\pi}\ln\left(\frac{r + a}{r}\right)`), ''],
        [tex.inline(String.raw`\mathcal{E} = \frac{\mu_0 Iabv}{2\pi r(r + a)}`), tex.inline(String.raw`-\frac{d\Phi}{dt}`)],
      ])}
      <p>Di bawah wayar, <i>B</i> menuju ke dalam halaman dan mengecil, jadi arus mengalir ikut arah jam, menambah medan ke dalam halaman.</p>
      ${two('phiW', 'emfW', { xlabel: "t (s)", ylabel: "Φ (µWb)", rlabel: "ε (µV)", label: "Fluks dan d.g.e. melawan masa",
        series: [{ pts: samples(90, 0, 3, t => M.wireScene(t).Phi * 1e6) }, { r: 1, pts: samples(90, 0, 2.999, t => M.wireScene(t).emf * 1e6) }] })}
      <p class="hintline">Klik gelung untuk jalurnya. ⊗ luas ∝ <i>B</i>. ${sq("0.4 mA")}.</p>`,
    cam: { target: [ST.wire - 0.3, 2.2, 0], az: 6, el: 6, dist: 17 }, lit: 'wire', scene: 'wire', look: {},
    fig: "Dawai panjang, gelung bergerak menjauh",
  },
  {
    kicker: '15.4', title: "D.g.e. gerakan", sub: "sebatang bar bergerak melalui medan",
    body: `
      <p class="lede">Bar logam bergerak pada <i>v</i> melalui <i>B</i>. Setiap cas di dalamnya turut bergerak, dan mengalami <i>F</i> = <i>qv</i>×<i>B</i> sepanjang bar.</p>
      <p>Cas bebas bergerak sehingga + terkumpul di satu hujung dan − di hujung yang lain. Medan <i>E</i> mereka menolak balik; cas berhenti bergerak apabila</p>
      <div class="eq">${tex(String.raw`qE = qvB\quad\Rightarrow\quad \mathcal{E} = EL = BLv`)}</div>
      <table class="data">
        <tr><td><i>B</i>, <i>L</i>, <i>v</i></td><td>${M.BAR.B} T, ${M.BAR.L * 100} cm, ${M.BAR.v} m/s</td></tr>
        <tr><td>${tex.inline(String.raw`E = vB`)}</td><td>${f(M.BAR.E, 2)} V/m</td></tr>
        <tr><td>${tex.inline(String.raw`\mathcal{E} = BLv`)}</td><td>${f(M.BAR.emf, 2)} V</td></tr>
      </table>
      <p>Tiada apa yang melengkapkan litar, jadi setelah cas terpisah <b>tiada arus mengalir</b>. Hentikan bar dan cas tersebar semula.</p>
      <p class="hintline">Klik bar untuk dua daya pada satu cas. 1 m = 4 petak; ${sq("0.25 V/m")}.</p>`,
    cam: { target: [ST.bar, 1.75, 0], az: 8, el: 6, dist: 15 }, lit: 'bar', scene: 'bar', look: {},
    fig: "Sebatang bar pada 0.5 m/s melalui 0.4 T",
  },
  {
    kicker: '15.5', title: "Melalui medan", sub: "hanya tepi yang dikira",
    body: `
      <p class="lede">Gelung ${M.CROSS.w * 100} × ${M.CROSS.h * 100} cm melintasi kawasan ${M.CROSS.W * 100} cm bermedan ${M.CROSS.B} T pada ${M.CROSS.v} m/s.</p>
      <table class="data">
        <tr><th>peringkat</th><th>Φ</th><th>ε</th></tr>
        <tr><td>memasuki</td><td>bertambah</td><td>${tex.inline(String.raw`-Bhv = -${f(M.CROSS.B * M.CROSS.h * M.CROSS.v * 1e3, 0)}\ \text{mV}`)}</td></tr>
        <tr><td>semua di dalam</td><td>malar ${tex.inline(String.raw`Bhw`)}</td><td>0</td></tr>
        <tr><td>keluar</td><td>berkurang</td><td>+${f(M.CROSS.B * M.CROSS.h * M.CROSS.v * 1e3, 0)} mV</td></tr>
      </table>
      <p>Dalam medan seragam, kedua-dua sisi tegak membawa <i>BLv</i>, menolak ke arah yang sama; mengelilingi gelung, ia saling membatalkan. Arus mengalir hanya apabila satu sisi di dalam dan satu lagi di luar: ${f(M.CROSS.B * M.CROSS.h * M.CROSS.v / M.CROSS.R * 1e3, 0)} mA melalui ${M.CROSS.R} Ω.</p>
      ${two('phiX', 'emfX', { xlabel: "t (s)", ylabel: "Φ (mWb)", rlabel: "ε (mV)", label: "Fluks dan d.g.e. melawan masa",
        series: [{ pts: samples(200, 0, 2, t => M.crossScene(t).Phi * 1e3) }, { r: 1, pts: samples(400, 0, 1.999, t => M.crossScene(t).emf * 1e3) }] })}
      <p class="hintline">Klik gelung untuk tolakan setiap sisi. ${sq("0.2 A")}.</p>`,
    cam: { target: [ST.crossing, 1.75, 0], az: 6, el: 6, dist: 15 }, lit: 'crossing', scene: 'crossing', look: {},
    fig: "Masuk, melalui, keluar",
  },
  {
    kicker: '15.6', title: "Sebatang bar pada landasan", sub: "d.g.e. gerakan dengan litar",
    body: `
      <p class="lede">Rel yang disambung oleh perintang melengkapkan litar. Bar diberi ${M.RAIL.v0} m/s dan dilepaskan.</p>
      ${steps([
        [tex.inline(String.raw`\Phi = BLx,\quad \mathcal{E} = BLv,\quad I = \frac{BLv}{R}`), 'counterclockwise'],
        [tex.inline(String.raw`F = ILB = \frac{B^2L^2v}{R}`), 'backward'],
        [tex.inline(String.raw`v = v_0e^{-t/\tau},\quad \tau = \frac{mR}{B^2L^2}`), `${f(M.RAIL.tau, 1)} s`],
      ])}
      <p>Brek bertambah dengan laju, jadi bar menjadi perlahan secara eksponen dan menggelongsor ${f(M.RAIL.v0 * M.RAIL.tau * 100, 0)} cm. Kuasa yang diambilnya, <i>Fv</i>, tepat sama dengan <i>I</i><sup>2</sup><i>R</i>: seluruh ${f(0.5 * M.RAIL.m * M.RAIL.v0 ** 2 * 1e3, 0)} mJ tenaga kinetik berakhir sebagai haba.</p>
      ${two('v', 'pw', { xlabel: "t (s)", ylabel: "v (m/s)", rlabel: "P = I²R (W)", label: "Laju bar dan kuasa yang terlesap melawan masa; kawasan berlorek ialah haba",
        under: `<path data-area="pw" style="fill:${COLOR.grid}"/>`, series: [{ pts: samples(100, 0, 5, t => M.railScene(t).v) }, { r: 1, pts: samples(100, 0, 5, t => M.railScene(t).P) }], marks: [[M.RAIL.tau, M.RAIL.v0 / Math.E, "v₀/e pada τ"]] })}
      <p class="live" id="raillive"></p>
      <p class="hintline">Klik litar. ${sq("2 A")}, atau 0.25 N.</p>`,
    cam: { target: [ST.rails, 1.7, 0], az: 6, el: 7, dist: 15.5 }, lit: 'rails', scene: 'rails', look: {},
    fig: "Diperlahankan oleh arusnya sendiri",
  },
  {
    kicker: '15.7', title: "Kearuhan", sub: "gegelung melawan perubahannya sendiri",
    body: `
      <p class="lede">Arus gegelung menghasilkan fluks melalui lilitannya sendiri. Ubah arus dan fluks berubah, mengaruh <b>dgme balik</b> yang menentang perubahan itu.</p>
      ${steps([
        [tex.inline(String.raw`L = \frac{N\Phi}{I},\quad \mathcal{E}_L = -L\frac{dI}{dt}`), "henry, H"],
        [tex.inline(String.raw`B = \mu_0 nI\quad\Rightarrow\quad L = \frac{\mu_0 N^2 A}{\ell}`), `${f(M.SOL.L * 1e3, 2)} mH`],
        [tex.inline(String.raw`U = \tfrac12 LI^2,\quad u = \frac{B^2}{2\mu_0}`), 'stored'],
      ])}
      <p>${M.SOL.N} lilitan pada ${M.SOL.len * 100} cm, jejari ${M.SOL.r * 100} cm (μ<sub>0</sub><i>nI</i> tinggi ${f((1 - M.solCentreB(1) / (M.MU0 * M.SOL.n)) * 100, 0)} % untuk gegelung sependek ini). Menaikkan 0 → ${M.SOL.Imax} A dalam ${M.SOL.ramp} s memberikan ε<sub><i>L</i></sub> = ${f(-M.SOL.L * M.SOL.Imax / M.SOL.ramp * 1e3, 2)} mV; arus yang mantap, tiada. Induktor melicinkan lonjakan mendadak.</p>
      ${two('iS', 'eS', { xlabel: "t (s)", ylabel: "I (A)", rlabel: "ε_L (mV)", label: "Arus dan d.g.e. balik melawan masa",
        series: [{ pts: samples(200, 0, 4, t => M.solCurrent(t).I) }, { r: 1, pts: samples(400, 0, 3.999, t => M.solScene(t).emfL * 1e3) }] })}
      <p class="hintline">25 daripada 400 lilitan dilukis. Klik untuk fluks satu lilitan. ${sq("5 mT")}.</p>`,
    cam: { target: [ST.solenoid, 1.85, 0], az: 22, el: 12, dist: 11.5 }, lit: 'solenoid', scene: 'solenoid', look: {},
    fig: "Sebuah solenoid, arus dinaikkan secara linear",
  },
  {
    kicker: '15.8', title: "Litar RL", sub: "pertumbuhan dan pereputan, τ = L/R",
    body: `
      <p class="lede">${M.RL.E} V, ${M.RL.R} Ω, ${M.RL.L} H. Mengelilingi gelung ${tex.inline(String.raw`\mathcal{E} - IR - L\frac{dI}{dt} = 0`)}, jadi</p>
      <div class="eq">${tex(String.raw`I = \frac{\mathcal{E}}{R}\left(1 - e^{-t/\tau}\right),\quad \tau = \frac{L}{R}`)}</div>
      <p>Pada mulanya induktor ialah <b>suis terbuka</b>: <i>I</i> = 0, seluruh ${M.RL.E} V merentasinya. Kemudian ia menjadi <b>wayar biasa</b>: ${tex.inline(String.raw`I = \frac{\mathcal{E}}{R} = ${f(M.RL.Imax, 0)}\ \text{A}`)}. Keluarkan bateri dan ia mengekalkan arus, <i>I</i><sub>0</sub><i>e</i><sup>−<i>t</i>/τ</sup>, manakala ${tex.inline(String.raw`\tfrac12 LI^2 = ${f(0.5 * M.RL.L * M.RL.Imax ** 2, 0)}\ \text{J}`)} menjadi haba. τ = ${f(M.RL.tau, 1)} s.</p>
      ${two('iRL', 'vRL', { xlabel: "t (s)", ylabel: "I (A)", rlabel: "ΔV (V)", label: "Arus dan voltan induktor melawan masa, pertumbuhan kemudian susutan",
        series: [{ pts: samples(320, 0, 7.999, t => M.rlScene(t).I) }, { r: 1, pts: samples(320, 0, 7.999, t => M.rlScene(t).VL), tag: [4.6, -8.5, "L dI/dt"] }],
        marks: [[M.RL.tau, M.rlScene(M.RL.tau).I, '63 %'], [M.RL.phase + M.RL.tau, M.rlScene(M.RL.phase + M.RL.tau).I, '37 %']] })}
      <p class="hintline">Hitam: <i>I</i>, dan <i>IR</i> pada skala kanan. Klik litar untuk setiap ΔV. ${sq("4 A")}.</p>`,
    cam: { target: [ST.rl - 0.15, 1.75, 0], az: 8, el: 8, dist: 14 }, lit: 'rl', scene: 'rl', look: {},
    fig: "12 V, 4 Ω, 2 H",
  },
  {
    kicker: '15.9', title: "Ayunan LC", sub: "cas berayun melalui gegelung",
    body: `      <p class="lede">Caskan kapasitor ${f(M.LC.C * 1e6, 0)} µF kepada ${f(M.LC.Q * 1e6, 0)} µC dan sambungkannya kepada gegelung ${f(M.LC.L * 1e3, 0)} mH. Cas mengalir keluar melalui gegelung, melampaui, mengecas plat ke arah bertentangan, dan mengalir kembali.</p>
      ${steps([
        [tex.inline(String.raw`\frac{q}{C} + L\frac{dI}{dt} = 0`), "hukum gelung"],
        [tex.inline(String.raw`L\frac{d^2q}{dt^2} + \frac{q}{C} = 0`), tex.inline(String.raw`I = \frac{dq}{dt}`)],
        [tex.inline(String.raw`q = Q\cos\omega t,\quad I = -\omega Q\sin\omega t`), tex.inline(String.raw`\omega = \frac{1}{\sqrt{LC}} = ${f(M.LC.w, 0)}\ \text{rad/s}`)],
      ])}
      <p>Tempohnya ialah ${tex.inline(String.raw`T = 2\pi\sqrt{LC} = ${f(M.LC.T * 1e3, 2)}\ \text{ms}`)} (${f(M.LC.f, 0)} Hz); rajah ini berjalan ${Math.round(M.LC.slow / 10) * 10}× lebih perlahan. Arus mencapai puncak, ω<i>Q</i> = ${f(M.LC.Imax * 1e3, 0)} mA, apabila <i>q</i> melalui 0, dan sifar apabila plat penuh: berbeza suku tempoh. Daya gerak elektrik balik gegelung yang membawa arus melepasi <i>q</i> = 0.</p>
      ${two('qLC', 'iLC', { xlabel: "t (ms)", ylabel: "q (µC)", rlabel: "I (mA)", label: "Cas pada plat atas dan arus melawan masa",
        series: [{ pts: samples(200, 0, 2 * M.LC.T * 1e3, t => M.lcScene(t * 1e-3).q * 1e6) }, { r: 1, pts: samples(200, 0, 2 * M.LC.T * 1e3, t => M.lcScene(t * 1e-3).I * 1e3) }],
        marks: [[M.LC.T * 1e3, 100, 'T', 6, 14]] })}
      <div class="eq">${tex(String.raw`\frac{q^2}{2C} + \tfrac12 LI^2 = \frac{Q^2}{2C} = ${f(M.LC.U * 1e3, 2)}\ \text{mJ}`)}</div>
      <div class="charts">${barChart('lc', [['UE', "U_E = q²/2C", COLOR.blueLo], ['UB', "U_B = ½LI²", COLOR.lo], ['U', 'total', COLOR.board]], `${f(M.LC.U * 1e3, 2)} mJ`)}</div>
      <table class="data"><tr><th>jisim pada spring</th><th>litar LC</th></tr>
        <tr><td>${tex.inline(String.raw`x,\quad v`)}</td><td>${tex.inline(String.raw`q,\quad I`)}</td></tr>
        <tr><td>${tex.inline(String.raw`m,\quad k`)}</td><td>${tex.inline(String.raw`L,\quad 1/C`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 kx^2,\quad \tfrac12 mv^2`)}</td><td>${tex.inline(String.raw`q^2/2C,\quad \tfrac12 LI^2`)}</td></tr></table>
      <p class="hintline">Klik plat atau gegelung untuk melihat tenaga yang disimpan oleh setiap satu. ${sq("10 kV/m (E), 2 mT (B), 100 mA (I)")}.</p>`,
    cam: { target: [ST.lc + 0.3, 1.8, 0], az: 8, el: 8, dist: 12.5 }, lit: 'lcCap', scene: 'lc', look: {},
    fig: "25 µF, 40 mH, 100 µC",
  },
];

// ---------- click a scene: what it breaks into ----------
const lenzPlate = c => ({
  text: c.move === 'in'
    ? `Kutub ${c.pole} menghampiri, jadi lebih banyak medannya menembusi gelung. Gelung membalas dengan arus yang medannya sendiri (garis putus-putus) menuju arah bertentangan melaluinya, dan muka dekatnya juga menjadi kutub ${c.pole}: kutub sama, jadi magnet ditolak balik.`
    : `Kutub ${c.pole} bergerak menjauh, jadi kurang medannya menembusi gelung. Arus kini menghasilkan medan (garis putus-putus) yang menuju arah yang sama melalui gelung, untuk menggantikan kehilangan itu; muka dekatnya menjadi kutub ${c.pole === 'N' ? 'S' : 'N'} dan menarik magnet kembali.`,
  facts: s => { const r = M.lenzCase(c, s.lenz.t); return [['distance', `${f(r.d * 100, 1)} cm`], ["B di pusat", `${f(Math.abs(r.Bx) * 1e3, 2)} mT ${r.Bx < 0 ? '←' : '→'}`], ["Φ (vektor luas ←)", `${f(r.Phi * 1e6, 2)} µWb`], ["ε = −dΦ/dt", `${f(r.emf * 1e6, 2)} µV`], ["I = ε/R (R = 10 mΩ)", `${f(r.I * 1e3, 2)} mA`]]; },
});
export const PLATES = {
  flux: { text: `Bentangkan permukaan rata merentasi gelung dan bahagikannya kepada tompok kecil dA. Pada setiap tompok, B·dA ialah medan yang menembusi terus didarab luas tompok (anak panah kelabu: komponen sepanjang paksi gelung). Jumlahkan semuanya dan anda dapat Φ. Berhampiran magnet anak panah panjang; apabila ia menjauh, anak panah mengecil hampir kepada tiada.`,
    facts: s => { const r = M.fluxScene(s.flux.t); return [["jarak magnet", `${f(r.d * 100, 1)} cm`], ["B di pusat", `${f(r.Bc * 1e3, 2)} mT`], ["Φ = ∫B·dA", `${f(r.Phi * 1e6, 2)} µWb`], ["ε = −dΦ/dt", `${f(r.emf * 1e6, 1)} µV`], ["I = ε/R (R = 10 mΩ)", `${f(r.I * 1e3, 2)} mA`]]; } },
  ...Object.fromEntries(M.CASES.map(c => [c.key, lenzPlate(c)])),
  mutual: { text: `Garis medan gegelung 1 (ia pudar bersama arusnya) menembusi gegelung 2. Fluks melalui setiap lilitan gegelung 2 ialah ${tex.inline(String.raw`\frac{MI_1}{N_2}`)}. Semasa I₁ meningkat, arus gegelung 2 menghasilkan medan yang menentangnya (garis putus-putus); semasa I₁ menurun, medan itu searah dengannya.`,
    facts: s => { const r = M.coilsScene(s.coil.t); return [['I₁', `${f(r.I1, 2)} A`], ['dI₁/dt', `${f(r.dI1, 2)} A/s`], ['M', `${f(M.COILS.M * 1e6, 0)} µH`], ["ε₂ = −M dI₁/dt", `${f(r.emf * 1e3, 3)} mV`], ["I₂ (R = 1 Ω)", `${f(r.I2 * 1e3, 3)} mA`]]; } },
  core: { text: `Dengan gegelung sekunder diangkat: besi memandu fluks, jadi Φ = BA yang sama melalui setiap lilitan kedua-dua belitan. Daya gerak elektrik sekunder ialah N₂ kali satu lilitan, dan ${tex.inline(String.raw`\frac{\mathcal{E}_2}{\mathcal{E}_1} = \frac{N_2}{N_1}`)}, itulah cara transformer menukar voltan.`,
    facts: s => { const r = M.coreScene(s.coil.t); return [['I₁', `${f(r.I1, 3)} A`], ["B = μᵣμ₀N₁I₁/ℓ", `${f(r.B, 3)} T`], ["tanpa besi", `${f(r.Bair * 1e3, 3)} mT`], ["Φ setiap lilitan", `${f(r.Phi * 1e6, 1)} µWb`], ["ε₂ = −N₂ dΦ/dt", `${f(r.emf2 * 1e3, 2)} mV`], ['ε₂/ε₁', `${f(r.emf2 / (r.emf1 || 1e-30), 2)}`]]; } },
  wire: { text: `B berubah merentasi gelung tetapi tidak sepanjang wayar, maka potong gelung kepada jalur selari dengan wayar, setiap satu selebar b dan setinggi dr (berlorek mengikut medannya). Setiap jalur mengandungi fluks B(r)·b dr; kamiran memberikan logaritma. Setara dengan itu, sisi dekat memotong medan pada B_near bv, sisi jauh pada B_far bv, dan bezanya ialah ε.`,
    facts: s => { const r = M.wireScene(s.wire.t); return [["r (bahagian dekat)", `${f(r.r * 100, 1)} cm`], ["B dekat", `${f(r.Bnear * 1e6, 0)} µT`], ["B jauh", `${f(r.Bfar * 1e6, 0)} µT`], ['Φ', `${f(r.Phi * 1e6, 3)} µWb`], ["ε = (B_dekat − B_jauh)bv", `${f(r.emf * 1e6, 3)} µV`], ["I (R = 10 mΩ)", `${f(r.I * 1e3, 3)} mA`]]; } },
  bar: { text: `Satu cas + dalam bar. Daya magnet qv×B menolaknya ke atas sepanjang bar; medan E daripada cas yang sudah terkumpul di hujung menolaknya ke bawah dengan qE. Apabila seimbang, ia hanya bergerak bersama bar. Kerja per cas sepanjang bar ialah vB·L = ε.`,
    facts: s => { const r = M.barScene(s.bar.t, s.bar.resting); return [['v', `${f(r.v, 2)} m/s`], ["qvB (cas satu proton)", `${(r.Fmag).toExponential(2)} N`], ['qE', `${(M.E_CHARGE * r.E).toExponential(2)} N`], ["E = vB", `${f(r.E, 2)} V/m`], ["ε = BLv", `${f(r.emf, 3)} V`], ['current', '0']]; } },
  crossing: { text: `Pada setiap sisi tegak yang berada dalam medan, v×B menolak cas ke atas sisi itu dengan d.g.e. BLv. Apabila hanya satu sisi berada dalam medan, tolakan itu menggerakkan arus mengelilingi gelung. Apabila kedua-duanya berada dalam medan, tolakan bertemu secara bertentangan mengelilingi gelung dan saling membatalkan: ε = 0, walaupun gelung bergerak melalui medan.`,
    facts: s => { const r = M.crossScene(s.cross.t); return [["sisi hadapan", r.inLead ? "dalam medan" : 'outside'], ["sisi belakang", r.inTrail ? "dalam medan" : 'outside'], ["setiap sisi BLv", `${f(r.sideEmf * 1e3, 0)} mV`], ['Φ', `${f(r.Phi * 1e3, 1)} mWb`], ["ε mengelilingi gelung", `${f(r.emf * 1e3, 0)} mV`], ["I = ε/R", `${f(r.I * 1e3, 0)} mA`]]; } },
  rails: { text: `Kawasan berlorek Lx ialah gelung yang dilalui fluks, bertambah apabila bar bergerak. Arus teraruh mengalir ke atas bar, dan ILB pada arus itu menuju ke belakang (merah: satu-satunya daya mengufuk, daya bersih). Kuasa brek Fv ialah yang memanaskan perintang.`,
    facts: s => { const r = M.railScene(s.rail.t); return [['v', `${f(r.v, 3)} m/s`], ["ε = BLv", `${f(r.emf, 3)} V`], ["I = ε/R", `${f(r.I, 3)} A`], ["F = ILB", `${f(r.F, 3)} N`], ["Fv", `${f(r.F * r.v, 4)} W`], ['I²R', `${f(r.P, 4)} W`], ["haba setakat ini", `${f(r.heat * 1e3, 1)} mJ`]]; } },
  solenoid: { text: `Di dalam gegelung panjang B = μ₀nI adalah seragam, jadi setiap lilitan mengandungi Φ = BA (lilitan berlorek). Semua N lilitan bersama-sama mengandungi NΦ, dan ${tex.inline(String.raw`\frac{N\Phi}{I}`)} ialah kearuhan. Apabila I berubah, NΦ berubah, dan d.g.e. balik ${tex.inline(String.raw`-L\frac{dI}{dt}`)} menentangnya: + di tempat arus masuk semasa ia meningkat.`,
    facts: s => { const r = M.solScene(s.sol.t); return [['I', `${f(r.I, 2)} A`], ["B = μ₀nI", `${f(r.B * 1e3, 2)} mT`], ["Φ setiap lilitan = BA", `${f(r.Phi * 1e6, 2)} µWb`], ["NΦ = LI", `${f(r.NPhi * 1e3, 3)} mWb`], ["ε_L = −L dI/dt", `${f(r.emfL * 1e3, 2)} mV`], ["U = ½LI²", `${f(r.U * 1e3, 2)} mJ`]]; } },
  rl: { text: `Susuri gelung mengikut arus: ke atas melalui bateri (+ε, semasa ia dalam litar), ke bawah melalui perintang (−IR), ke bawah melalui induktor (${tex.inline(String.raw`-L\frac{dI}{dt}`)}). Jumlahnya sentiasa sifar. Semasa arus bertambah, induktor mengambil apa yang perintang tidak ambil; semasa susut, ia menjadi sumber.`,
    facts: s => { const r = M.rlScene(s.rl.t); return [[r.growing ? "menaik, t" : "mereput, t", `${f(r.s, 2)} s`], ['I', `${f(r.I, 3)} A`], ["ε (bateri)", `${f(r.emfBat, 1)} V`], ['IR', `${f(r.VR, 2)} V`], ["L dI/dt", `${f(r.VL, 2)} V`], ["U = ½LI²", `${f(r.U, 2)} J`], ["kadar haba I²R", `${f(r.P, 2)} W`]]; } },
  lcCap: { text: `Tenaga berada dalam medan di antara plat (berlorek: lebih gelap jika lebih banyak). ${tex.inline(String.raw`\Delta V = \frac{q}{C}`)}, dan ${tex.inline(String.raw`U_E = \frac{q^2}{2C} = \tfrac12 C\,\Delta V^2`)}. Apabila plat dikosongkan melalui gegelung, lorek memudar; ia kembali apabila plat dicas ke arah bertentangan, E terbalik.`,
    facts: s => { const r = M.lcScene(s.lc.t); return [["t (sebenar)", `${f(s.lc.t * 1e3, 2)} ms`], ["q (plat atas)", `${f(r.q * 1e6, 1)} µC`], ["ΔV = q/C", `${f(r.V, 2)} V`], ["E = ΔV/d (d = 1 mm)", `${f(r.E / 1e3, 2)} kV/m`], ["U_E = q²/2C", `${f(r.UE * 1e3, 3)} mJ`], ["U_E + U_B", `${f((r.UE + r.UB) * 1e3, 3)} mJ`]]; } },
  lcCoil: { text: `Tenaga berada dalam medan magnet gegelung (berlorek). ${tex.inline(String.raw`U_B = \tfrac12 LI^2`)} paling besar apabila q melalui 0. D.g.e. balik gegelung sama dengan ΔV kapasitor pada setiap saat, jadi ${tex.inline(String.raw`L\frac{dI}{dt} = -\frac{q}{C}`)}: ia memperlahankan arus semasa plat terisi, dan mengekalkannya semasa plat dikosongkan.`,
    facts: s => { const r = M.lcScene(s.lc.t); return [["I = dq/dt", `${f(r.I * 1e3, 1)} mA`], ["dI/dt = −q/LC", `${f(r.dI, 0)} A/s`], ["L dI/dt", `${f(M.LC.L * r.dI, 2)} V`], ["B = LI/NA (1600 lilitan)", `${f(r.B * 1e3, 3)} mT`], ["U_B = ½LI²", `${f(r.UB * 1e3, 3)} mJ`], ["U_E + U_B", `${f((r.UE + r.UB) * 1e3, 3)} mJ`]]; } },
};

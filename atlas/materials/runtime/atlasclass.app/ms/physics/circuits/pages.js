// Chapter 13, page by page (after the AP Physics C E&M organizer, Units 5 and 6). Text and a chart
// on the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, HS, MAG, SPEEDUP, LEN_SCALE, K_DOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const heightNote = `Ketinggian: satu petak grid bagi setiap ${f(1 / HS, 0)} V.`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], cursors = [], label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x)}" y="${H - 9}" text-anchor="middle">${t}</text>`).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const cs = cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2 + 40}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cs}
  </svg>`;
}
const curve = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// chart ranges, shared with main.js for the live cursors
export const R = {
  drude: { x0: 0, x1: 4, y0: 0, y1: 2.4 },
  res: { x0: 0, x1: 2, y0: 0, y1: 12 },
  energy: { x0: 0, x1: M.BULB.run, y0: 0, y1: 60 },
  term: { x0: 0, x1: 6, y0: 0, y1: 12 },
  pload: { x0: 0, x1: 8, y0: 0, y1: 20 },
  rc: { x0: 0, x1: M.RC.cycle, y0: -100, y1: 100 },
};

const { CU, RC } = M;
const ohmI = M.OHM.E / M.OHM.R, bulbI = M.BULB.E / M.BULB.R, bulbP = bulbI * M.BULB.E;
const kr = M.solve(M.KIRCH.edges, 'bl'), kI = n => M.edgeI(M.KIRCH, kr, n), kd = M.solve(M.kirchEdges(false), 'bl');

export const PAGES = [
  {
    kicker: "Bab 13", title: "Arus", sub: "cas yang bergerak",
    body: `
      <p class="lede">Bateri mengekalkan dua terminal pada beza keupayaan yang tetap. Sambungkan keduanya dengan wayar dan medan di dalam logam menolak cas bebasnya: satu <b>arus</b>.</p>
      <div class="eq">${tex(String.raw`I = \frac{dq}{dt} = nqAv_d,\quad J = \frac{I}{A} = nqv_d = \sigma E`)}</div>
      <p>1 A = 1 C/s, dikira seolah-olah cas <i>positif</i> yang bergerak; elektron hanyut ke arah bertentangan. Satu hirisan sepanjang Δ<i>x</i> = <i>v</i><sub>d</sub>Δ<i>t</i> mengandungi <i>nqA</i>Δ<i>x</i>, yang semuanya melintasi <i>A</i> dalam Δ<i>t</i>. Secara am ${tex.inline(String.raw`I = \int \vec{J}\cdot d\vec{A}`)}.</p>
      <table class="data">
        <tr><td>1 A dalam 1 mm² kuprum: <i>n</i></td><td>${sci(CU.n, 1)} m⁻³</td></tr>
        <tr><td>laju hanyut <i>v</i><sub>d</sub></td><td>${f(CU.vd * 1e3, 3)} mm/s</td></tr>
      </table>
      <p>Setiap elektron memecut, berlanggar dengan ion, berhenti, dan bermula semula (model Drude), dengan purata <i>v</i><sub>d</sub>: ${f(CU.hours, 1)} j bagi setiap meter. Lampu tetap menyala serta-merta, kerana medan meluru sepanjang wayar.</p>
      <div class="charts">${chart({ ...R.drude, xlabel: "masa (perlanggaran)", ylabel: "laju satu elektron / v_d", cursors: ['drude'], label: "Laju bergigi gergaji bagi satu elektron, dengan purata laju hanyut",
        series: [{ pts: curve(t => M.drudeV(t, 1, 1), 0, 3.999, 400) }, { cls: 'trend', pts: [[0, 1], [4, 1]], tag: [3.25, 1, 'v_d'] }] })}</div>
      <p class="hintline">Klik wayar untuk melihat hirisan yang melintasi <i>A</i>. Dilukis ${MAG}× saiz sebenar; hanyut ${SPEEDUP}× lebih laju daripada sebenar.</p>`,
    cam: { target: [STATIONS.wire, 0.95, 0], az: -16, el: 14, dist: 21 }, lit: 'wire', scene: 'wire', look: {},
    fig: "Elektron hanyut berlawanan arah dengan arus",
  },
  {
    kicker: '13.1', title: "Rintangan", sub: "panjang dan nipis lebih merintang",
    body: `
      <p class="lede"><b>Rintangan</b> ${tex.inline(String.raw`R = \frac{\Delta V}{I}`)}, dalam ohm (V/A), ialah tahap kesukaran menolak arus melalui sesuatu.</p>
      <div class="eq">${tex(String.raw`R = \frac{\rho L}{A} = \frac{L}{\sigma A}`)}</div>
      <p>Bahan menentukan <b>kerintangan</b> ${tex.inline(String.raw`\rho = \frac{1}{\sigma}`)} (kuprum ${sci(M.RHO.copper, 2)}, nikrom ${sci(M.RHO.nichrome, 2)} Ω·m); bentuk menentukan <i>L</i>/<i>A</i>. Dua kali lebih panjang: dua keping secara siri, <i>R</i> dua kali ganda. Diameter dua kali ganda: empat helai bersebelahan, suku daripada <i>R</i>.</p>
      <p>Wayar nikrom ${f(M.RES.dThin * 1e3, 1)} dan ${f(M.RES.dThick * 1e3, 1)} mm lebar, 1.5 V pada setiap satu. Pembawa hanyut sama laju dalam kedua-duanya (sama ${tex.inline(String.raw`E = \frac{\Delta V}{L}`)}); yang tebal mempunyai empat kali lebih banyak.</p>
      <div class="charts">${chart({ ...R.res, xlabel: "panjang L (m)", ylabel: "R (Ω)", cursors: ['thin', 'thick'], label: "Rintangan melawan panjang bagi dua diameter",
        series: [{ pts: curve(M.rThin, 0, 2, 4), tag: [1.15, M.rThin(1.15), 'd'] }, { pts: curve(M.rThick, 0, 2, 4), tag: [1.5, M.rThick(1.5), '2d'] }] })}</div>
      <p class="hintline">Klik untuk membahagikan wayar tebal kepada empat. Panjang ${LEN_SCALE * 100} cm bagi setiap meter; ketebalan dibesarkan.</p>`,
    cam: { target: [STATIONS.resist - 0.5, 0.35, 0], az: -14, el: 30, dist: 15 }, lit: 'wires', scene: 'wires', look: {},
    fig: "1.5 V yang sama, bentuk berbeza",
  },
  {
    kicker: '13.2', title: "Hukum Ohm", sub: "V = IR",
    body: `
      <p class="lede">Bagi konduktor ohm, arus berkadar terus dengan voltan merentasinya; nisbahnya ialah rintangan.</p>
      <p>Mulakan daripada hukum Ohm dalam logam, <i>J</i> = σ<i>E</i>, dengan ${tex.inline(String.raw`E = \frac{\Delta V}{L}`)} di sepanjang wayar:</p>
      <div class="eq">${tex(String.raw`I = JA = \frac{\sigma A\,\Delta V}{L}\quad\Rightarrow\quad \Delta V = IR`)}</div>
      <p>${M.OHM.E} V merentasi ${M.OHM.R} Ω menggerakkan ${f(ohmI, 1)} A. Setiap titik dilukis pada ketinggian keupayaannya: bateri menaikkan cas sebanyak ${M.OHM.E} V, wayar unggul kekal mendatar, dan perintang ialah cerun menurun. Apabila mengikut arus melalui perintang, anda <i>kehilangan</i> keupayaan.</p>
      <div class="charts">${chart({ x0: 0, x1: 9, y0: 0, y1: 3, xlabel: "ΔV (V)", ylabel: "I (A)", label: "Arus melawan voltan bagi perintang 3 ohm: garis lurus",
        series: [{ pts: [[0, 0], [9, 3]], tag: [6.6, 2.15, "kecerunan 1/R"] }], marks: [[M.OHM.E, ohmI, `${M.OHM.E} V, ${f(ohmI, 1)} A`, 8, 14]] })}</div>
      <p class="hintline">Klik untuk melihat medan dalam perintang. ${heightNote}</p>`,
    cam: { target: [STATIONS.ohm, 0.8, 0.1], az: -34, el: 16, dist: 14 }, lit: 'ohm', scene: 'ohm', look: { ohm: 1 },
    fig: "Naik melalui bateri, turun melalui perintang",
  },
  {
    kicker: '13.3', title: "Kuasa", sub: "P = IΔV",
    body: `
      <p class="lede">Setiap coulomb memperoleh Δ<i>V</i> joule dalam bateri dan melepaskannya dalam perintang sebagai haba dan, dalam mentol, cahaya.</p>
      <div class="eq">${tex(String.raw`P = \frac{dU}{dt} = I\,\Delta V = I^2R = \frac{\Delta V^2}{R}`)}</div>
      <p>Dua yang terakhir menggunakan Δ<i>V</i> = <i>IR</i>: <i>I</i>²<i>R</i> apabila anda tahu arus (siri), ${tex.inline(String.raw`\frac{\Delta V^2}{R}`)} apabila anda tahu voltan (selari). Unit: watt, J/s.</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`I\Delta V`)}</td><td>${tex.inline(String.raw`${f(bulbI, 2)}\ \text{A} \times ${M.BULB.E}\ \text{V} = ${f(bulbP, 1)}\ \text{W}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`I^2R`)}</td><td>${tex.inline(String.raw`(${f(bulbI, 2)}\ \text{A})^2 \times ${M.BULB.R}\ \Omega = ${f(bulbI ** 2 * M.BULB.R, 1)}\ \text{W}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V^2/R`)}</td><td>${tex.inline(String.raw`(${M.BULB.E}\ \text{V})^2 / ${M.BULB.R}\ \Omega = ${f(M.BULB.E ** 2 / M.BULB.R, 1)}\ \text{W}`)}</td></tr>
      </table>
      <p>Tenaga <i>E</i> = <i>Pt</i>: ${f(bulbP * M.BULB.run, 0)} J setiap ${M.BULB.run} s.</p>
      <div class="charts">${chart({ ...R.energy, xlabel: "masa (s)", ylabel: "tenaga (J)", cursors: ['energy'], label: "Tenaga yang dibekalkan melawan masa: garis lurus berkecerunan P", series: [{ pts: [[0, 0], [M.BULB.run, bulbP * M.BULB.run]], tag: [5.2, 25, "kecerunan P = 6 W"] }] })}</div>
      <p class="hintline">Klik mentol untuk mengangkat kacanya.</p>`,
    cam: { target: [STATIONS.power, 0.25, 0.05], az: -14, el: 42, dist: 12.5 }, lit: 'bulb', scene: 'bulb', look: {},
    fig: "Enam watt haba dan cahaya",
  },
  {
    kicker: '13.4', title: "Dge", sub: "bateri sebenar",
    body: `
      <p class="lede"><b>d.g.e.</b> ℰ ialah tenaga yang diberikan oleh kimia bateri kepada setiap coulomb. Bukan daya, walaupun namanya begitu.</p>
      <p>Bateri sebenar mempunyai <b>rintangan dalam</b> <i>r</i>, dan arus kehilangan <i>Ir</i> di dalamnya:</p>
      <div class="eq">${tex(String.raw`\Delta V_\text{terminal} = \mathcal{E} - Ir,\quad I = \frac{\mathcal{E}}{R + r}`)}</div>
      <p>Di sini ℰ = ${M.CELL.E} V, <i>r</i> = ${M.CELL.r} Ω, dan <i>R</i> mentol berubah daripada ${M.CELL.Rmin} hingga ${M.CELL.Rmax} Ω. Arus lebih besar, voltan terminal lebih rendah, dan <i>I</i>²<i>r</i> memanaskan bateri. Mentol mendapat ${tex.inline(String.raw`\frac{\mathcal{E}^2 R}{(R + r)^2}`)}; ${tex.inline(String.raw`\frac{dP}{dR} = 0`)} pada <i>R</i> = <i>r</i>, apabila ia paling terang: ${tex.inline(String.raw`\frac{\mathcal{E}^2}{4r} = ${f(M.CELL.E ** 2 / (4 * M.CELL.r), 0)}\ \text{W}`)}.</p>
      <div class="charts">${chart({ ...R.pload, xlabel: "beban R (Ω)", ylabel: "kuasa ke mentol (W)", cursors: ['pload'], vlines: [[M.CELL.r, 'r']], label: "Kuasa beban melawan rintangan beban, memuncak pada R = r",
        series: [{ pts: curve(M.loadP, 0, 8) }] })}</div>
      <p class="hintline">Klik bateri untuk membukanya. ${heightNote}</p>`,
    cam: { target: [STATIONS.cell, 0.2, 0.05], az: -14, el: 42, dist: 14 }, lit: 'cell', scene: 'cell', look: {},
    fig: "Dge 12 V, rintangan dalam 2 Ω",
  },
  {
    kicker: '13.5', title: "Siri dan selari", sub: "satu laluan, atau bersebelahan",
    body: `
      <p class="lede">Dalam <b>siri</b> arus mempunyai satu laluan, jadi ia sama melalui setiap perintang dan voltan bertambah. Dalam <b>selari</b> setiap cabang merentasi dua titik yang sama, jadi voltan sama dan arus bertambah.</p>
      <div class="eq">${tex(String.raw`R_s = R_1 + R_2,\quad \frac{1}{R_p} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots`)}</div>
      <table class="data cols">
        <tr><th>siri, 9 V</th><th>selari, 9 V</th></tr>
        <tr><td>${tex.inline(String.raw`R_\text{eq} = 2 + 4 = 6\ \Omega`)}</td><td>${tex.inline(String.raw`R_\text{eq} = ${f(M.parallelR([2, 4, 6]), 3)}\ \Omega`)}</td></tr>
        <tr><td>${tex.inline(String.raw`I = 9/6 = 1.5\ \text{A}`)}</td><td>${tex.inline(String.raw`I_1 = 9/2 = 4.5\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V_1 = 1.5 \times 2 = 3\ \text{V}`)}</td><td>${tex.inline(String.raw`I_2 = 9/4 = 2.25\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V_2 = 1.5 \times 4 = 6\ \text{V}`)}</td><td>${tex.inline(String.raw`I_3 = 9/6 = 1.5\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`3 + 6 = 9\ \text{V}`)} ✓</td><td>${tex.inline(String.raw`I = 8.25\ \text{A}`)} ✓</td></tr>
      </table>
      <p>Lebih banyak dalam siri menaikkan <i>R</i><sub>eq</sub>; lebih banyak dalam selari menurunkannya, di bawah cabang terkecil. Dalam selari, titik-titik bergerak lebih laju di sepanjang rel, tempat arus cabang berkumpul.</p>
      <p class="hintline">Klik mana-mana litar untuk mengangkatnya. Laju titik ∝ arus (${f(K_DOT.parallel / K_DOT.series, 1)}× lebih laju bagi setiap amp dalam selari).</p>`,
    cam: { target: [STATIONS.sp + 0.07, 0.1, 0.1], az: -5, el: 50, dist: 20.5 }, lit: null, scene: 'sp', look: {},
    fig: "2 Ω dan 4 Ω; 2, 4 dan 6 Ω",
  },
  {
    kicker: '13.6', title: "Gabungan", sub: "ringkaskan, kemudian kerjakan semula",
    body: `
      <p class="lede">Litar yang terdiri daripada bahagian siri dan selari dapat dipermudahkan, langkah demi langkah, kepada satu perintang setara. Kemudian kerjakan ke belakang untuk setiap voltan dan arus.</p>
      <ol class="rules">
        <li>R<sub>2</sub>, R<sub>4</sub>, R<sub>5</sub> membawa satu arus: dalam siri, 4 + 2 + 2 = ${M.COMBO.R245} Ω.</li>
        <li>R<sub>3</sub> dan ${M.COMBO.R245} Ω itu merentasi dua titik yang sama: dalam selari, ${tex.inline(String.raw`\frac{1}{\frac12 + \frac18} = ${f(M.COMBO.R2345, 1)}\ \Omega`)}.</li>
        <li>R<sub>1</sub> bersiri dengannya: <i>R</i><sub>eq</sub> = 2 + ${f(M.COMBO.R2345, 1)} = ${f(M.COMBO.Req, 1)} Ω, jadi <i>I</i> = 9/${f(M.COMBO.Req, 1)} = ${f(9 / M.COMBO.Req, 1)} A.</li>
      </ol>
      <table class="data">
        <tr><th>kerja ke belakang</th><th>Δ<i>V</i></th><th><i>I</i></th></tr>
        <tr><td>R<sub>1</sub></td><td>${tex.inline(String.raw`2.5 \times 2 = 5\ \text{V}`)}</td><td>2.5 A</td></tr>
        <tr><td>R<sub>3</sub> (bahagian selari)</td><td>${tex.inline(String.raw`9 - 5 = 4\ \text{V}`)}</td><td>${tex.inline(String.raw`4/2 = 2.0\ \text{A}`)}</td></tr>
        <tr><td>R<sub>2</sub>, R<sub>4</sub>, R<sub>5</sub></td><td>2, 1, 1 V</td><td>${tex.inline(String.raw`4/8 = 0.5\ \text{A}`)}</td></tr>
      </table>
      <p>Setiap peringkat mengambil 2.5 A yang sama: itulah maksud “setara”. (Penyusun menulis R<sub>245</sub> = 10 Ω dan 3.667 Ω; seperti yang dilabel, 4 + 2 + 2 = 8 Ω.)</p>
      <p class="hintline">Klik litar penuh (1) untuk mengangkatnya.</p>`,
    cam: { target: [STATIONS.combo, 0.1, 0.15], az: -4, el: 56, dist: 27 }, lit: 'combo', scene: 'combo', look: {},
    fig: "Lima perintang menjadi satu",
  },
  {
    kicker: '13.7', title: "Hukum Kirchhoff", sub: "cas dan tenaga, kekal",
    body: `
      <p class="lede">Dua bateri dalam cabang berbeza tidak dapat dipermudahkan kepada satu perintang. Dua petua Kirchhoff sentiasa berfungsi.</p>
      <ul class="rules"><li><b>Petua simpang</b> (cas kekal): masuk = keluar. Di A, <i>I</i><sub>1</sub> = <i>I</i><sub>2</sub> + <i>I</i><sub>3</sub>.</li>
        <li><b>Petua gelung</b> (tenaga kekal): ${tex.inline(String.raw`\sum \Delta V = 0`)} mengelilingi mana-mana gelung. Dengan arus melalui perintang, −<i>IR</i>; melalui bateri dari − ke +, +ℰ.</li></ul>
      <div class="eq">${tex(String.raw`\text{1:}\quad -10I_1 - 5I_2 - 10I_1 + 12 = 0`)}</div>
      <div class="eq">${tex(String.raw`\text{2:}\quad -20I_3 + 6 - 20I_3 + 5I_2 = 0`)}</div>
      <p>Jadi <i>I</i><sub>1</sub> = ${f(kI('R1'), 2)} A, <i>I</i><sub>2</sub> = ${f(kI('R5'), 2)} A, <i>I</i><sub>3</sub> = ${f(kI('R3'), 2)} A, jawapan penyusun. Ia memerlukan hujung + bateri 6 V di bahagian bawah, seperti yang dilukis di sini. Lembaran penyusun melukis + di atas: maka gelung 2 mempunyai −6 dan <i>I</i><sub>3</sub> = ${f(kd.I[2], 3)} A, arus ke arah bertentangan.</p>
      <p class="hintline">Klik untuk mengangkatnya dan lalui setiap gelung. ${heightNote}</p>`,
    cam: { target: [STATIONS.kirch, 0.3, 0.1], az: -8, el: 46, dist: 16 }, lit: 'kirch', scene: 'kirch', look: {},
    fig: "I₁ = I₂ + I₃; ΣΔV = 0 mengelilingi setiap gelung",
  },
  {
    kicker: '13.8', title: "Litar RC", sub: "pengecasan dan nyahcas",
    body: `
      <p class="lede">Pada <b>a</b> bateri mengecas kapasitor melalui <i>R</i>; pada <b>b</b> kapasitor menolak arus kembali melalui <i>R</i> sehingga ia kosong.</p>
      <div class="eq">${tex(String.raw`\mathcal{E} - IR - \frac{q}{C} = 0,\quad I = \frac{dq}{dt}`)}</div><div class="eq">${tex(String.raw`q = \mathcal{E}C\left(1 - e^{-t/RC}\right)`)}</div>
      <p>(Berasingan: ${tex.inline(String.raw`\int \frac{dq}{\mathcal{E}C - q} = \int \frac{dt}{RC}`)}.) ${tex.inline(String.raw`I = \frac{\mathcal{E}}{R}e^{-t/RC}`)}. τ = <i>RC</i> = ${f(RC.tau, 1)} s: selepas satu τ, <i>q</i> ialah 63.2% daripada ℰ<i>C</i> = ${f(RC.Qmax * 1e3, 1)} mC dan <i>I</i> ialah 36.8% daripada ℰ/<i>R</i> = ${f(RC.Imax * 1e3, 1)} mA. Semasa nyahcas, <i>q</i> = <i>Q</i><sub>max</sub>e<sup>−<i>t</i>/<i>RC</i></sup>.</p>
      <p>Apabila kosong, kapasitor bertindak sebagai wayar; apabila penuh, sebagai litar terputus. Daripada <i>Q</i>ℰ = ${f(RC.Qmax * RC.E * 1e3, 1)} mJ bateri, separuh disimpan, separuh menjadi haba.</p>
      <div class="charts">${chart({ ...R.rc, xlabel: "masa (s)", ylabel: "% daripada maks", cursors: ['rcq', 'rci'], vlines: [[RC.tau, 'τ'], [RC.Tch, 'b'], [RC.Tch + RC.tau, 'τ']],
        label: "Cas dan arus melawan masa semasa pengecasan dan penyahcasan",
        series: [{ cls: 'zero', pts: [[0, 0], [RC.cycle, 0]] }, { pts: curve(t => 100 * M.rc(t).Q / RC.Qmax, 0, RC.cycle - 1e-6, 400), tag: [3.5, 92, 'q'] },
          { cls: 'curve total', pts: curve(t => 100 * M.rc(t).I / RC.Imax, 0, RC.cycle - 1e-6, 400), tag: [3.4, 14, 'I'] }],
        marks: [[RC.tau, 63.2, '63.2%'], [RC.tau, 36.8, '36.8%', 6, -6]] })}</div>
      <p class="hintline">Klik untuk mengangkatnya: Δ<i>V</i><sub>R</sub> mengecil apabila Δ<i>V</i><sub>C</sub> membesar.</p>`,
    cam: { target: [STATIONS.rc, 0.25, 0.1], az: -10, el: 44, dist: 15 }, lit: 'rc', scene: 'rc', look: {},
    fig: "20 kΩ, 100 µF: τ = 2.0 s",
  },
];

// ---------- click a scene: what it breaks into ----------
const vC = n => n.toFixed(2);
export const PLATES = {
  wire: { text: `Papak biru ialah wayar antara <i>A</i> dan jarak Δ<i>x</i> = <i>v</i><sub>d</sub>Δ<i>t</i> di hulu. Setiap elektron di dalamnya melintasi <i>A</i> dalam masa Δ<i>t</i>, jadi cas yang melalui <i>A</i> ialah <i>nqA</i>Δ<i>x</i> dan arusnya ialah <i>nqAv</i><sub>d</sub>.`,
    facts: () => { const dx = 1.5 / MAG, dt = dx / CU.vd, Q = CU.n * M.E_CH * CU.A * dx; return [["panjang kepingan Δx", `${f(dx * 1e3, 2)} mm (dilukis 1.5 unit)`], ["masa untuk melintas Δt = Δx/v_d", `${f(dt, 1)} s`], ["cas di dalamnya nqAΔx", `${f(Q, 1)} C`], ["I = Q/Δt", `${f(Q / dt, 2)} A`], ["masa antara perlanggaran", `${f(CU.tauC * 1e15, 0)} fs`]]; } },
  wires: { text: `Wayar tebal terpecah kepada empat untai nipis, setiap satu sama seperti wayar nipis. Empat laluan sama berderet membawa arus empat kali ganda pada voltan yang sama: suku daripada rintangan.`,
    facts: s => { const L = M.resLength(s.clock); return [["panjang L", `${f(L)} m`], ["nipis: R = ρL/A", `${f(M.rThin(L))} Ω, I ${f(1.5 / M.rThin(L))} A`], ["tebal: R/4", `${f(M.rThick(L))} Ω, I ${f(1.5 / M.rThick(L))} A`], ["ρ (nikrom)", `${sci(M.RES.rho, 2)} Ω·m`]]; } },
  ohm: { text: `Anak panah biru: medan dalam perintang, menuju ke bawah cerun. Dalam wayar unggul tiada cerun, jadi tiada medan diperlukan: rintangan sifar, voltan sifar. Seluruh ${M.OHM.E} V digunakan merentasi perintang.`,
    facts: () => [["kenaikan bateri", `+${M.OHM.E} V`], ['wires', "0 V"], ["susut perintang IR", `−${f(ohmI * M.OHM.R, 1)} V`], ['current', `${f(ohmI, 1)} A`], ["mengelilingi gelung", "0 V"]] },
  bulb: { text: `Di bawah kaca ialah gelung wayar tungsten nipis: perintang yang menjadi cukup panas untuk berpijar. Mentol itu tidak lain hanyalah ${M.BULB.R} Ω dalam litar.`,
    facts: s => { const t = s.clock % M.BULB.run; return [["P = IΔV", `${f(bulbP, 1)} W`], ["P = I²R", `${f(bulbI ** 2 * M.BULB.R, 1)} W`], ["P = ΔV²/R", `${f(M.BULB.E ** 2 / M.BULB.R, 1)} W`], ["tenaga setakat ini E = Pt", `${f(bulbP * t, 1)} J`]]; } },
  cell: { text: `Di dalam: d.g.e. unggul ${M.CELL.E} V dan perintang ${M.CELL.r} Ω secara siri. Apabila diangkat, bateri menaikkan cas sebanyak ${M.CELL.E} V dan perintang dalam mengambil balik <i>Ir</i> sebelum terminal.`,
    facts: s => { const R = M.cellLoad(s.clock), I = M.cellI(R); return [["beban R", `${f(R)} Ω`], ["arus I = ℰ/(R + r)", `${f(I)} A`], ["hilang di dalam Ir", `${f(I * M.CELL.r)} V`], ["ΔV terminal = ℰ − Ir", `${f(M.terminalV(I))} V`], ["kuasa mentol", `${f(M.loadP(R))} W`], ["terbazir di dalam I²r", `${f(I * I * M.CELL.r)} W`]]; } },
  series: { text: `Apabila diangkat, bateri menaikkan 9 V dan arus menuruni dua cerun berturutan: 3 V menuruni 2 Ω, 6 V menuruni 4 Ω. Perintang lebih besar, bahagian voltan lebih besar.`,
    facts: () => [['R_eq', "6 Ω"], ["I (di mana-mana)", "1.5 A"], ['ΔV₁', "3.0 V"], ['ΔV₂', "6.0 V"], ['sum', "9.0 V"]] },
  parallel: { text: `Apabila diangkat, rel kiri berada pada 9 V dan rel kanan pada 0 V, jadi setiap cabang mengalami susut penuh 9 V. Setiap satu mengambil arusnya sendiri, ΔV/R; rel membawa jumlahnya.`,
    facts: () => [["ΔV pada setiap cabang", "9.0 V"], ["I₁ (2 Ω)", "4.50 A"], ["I₂ (4 Ω)", "2.25 A"], ["I₃ (6 Ω)", "1.50 A"], ['battery', "8.25 A"], ['R_eq', `${f(M.parallelR([2, 4, 6]), 3)} Ω`]] },
  combo: { text: `Diangkat: 5 V menuruni R<sub>1</sub>, kemudian baki 4 V dengan dua cara serentak: sekali gus menuruni R<sub>3</sub>, atau dalam tiga langkah 2, 1 dan 1 V menuruni R<sub>2</sub>, R<sub>4</sub>, R<sub>5</sub>.`,
    facts: () => [['R_eq', `${f(M.COMBO.Req, 1)} Ω`], ["arus bateri", "2.5 A"], ["merentasi R₁", "5.0 V"], ["merentasi R₃", "4.0 V, 2.0 A"], ["R₂, R₄, R₅", "2.0, 1.0, 1.0 V pada 0.5 A"]] },
  kirch: { text: `Apabila diangkat, setiap titik berada pada keupayaannya. Bola biru menyusuri gelung 1, kemudian gelung 2, menjumlahkan setiap kenaikan dan penurunan. Ia sentiasa kembali ke tempat mula: ΣΔV = 0.`,
    facts: s => [["V pada A", `${f(kr.V.a)} V`], ["V pada B", `${f(kr.V.b)} V`], ["I₁ = I₂ + I₃", `${f(kI('R1'), 3)} = ${f(kI('R5'), 3)} + ${f(kI('R3'), 3)} A`], ["menyusuri gelung", `${s.walk.loop}`], ["ΣΔV setakat ini", `${f(s.walk.sum)} V`]] },
  rc: { text: `Diangkat: bateri menaikkan 12 V; cerun perintang ialah <i>IR</i>, langkah kapasitor ialah <i>q</i>/<i>C</i>. Semasa pengecasan, bahagian perintang mengecil apabila bahagian kapasitor membesar; jumlahnya sentiasa 12 V. Semasa penyahcasan, bateri disingkirkan dan langkah kapasitor menggerakkan arus kembali.`,
    facts: s => { const r = s.rc; return [['switch', r.charging ? "a: pengecasan" : "b: nyahcas"], ["t sejak pensuisan", `${f(r.s, 1)} s = ${f(r.s / RC.tau, 2)} τ`], ['q', `${vC(r.Q * 1e3)} mC (${f(100 * r.Q / RC.Qmax, 1)}%)`], ['I', `${f(r.I * 1e3, 3)} mA`], ['ΔV_R', `${f(Math.abs(r.VR))} V`], ['ΔV_C', `${f(r.Vc)} V`], ["tersimpan q²/2C", `${f(r.Q ** 2 / (2 * RC.C) * 1e3)} mJ`]]; } },
};

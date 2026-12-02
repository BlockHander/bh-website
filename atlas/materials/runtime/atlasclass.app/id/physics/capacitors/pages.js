// Chapter 12, page by page (after the AP Physics C E&M organizer, Unit 4). Text and a chart on
// the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS as ST } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const pF = c => f(c * 1e12, 1);
const BLUE = COLOR.blue, GREY = COLOR.mid;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, under = '' }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}"${s.color ? ` style="stroke:${s.color}"` : ''} d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.color ? ` style="fill:${s.color}"` : ''}>${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    ${under}<rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, color]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${color ? ` style="fill:${color}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
const area = (R, pts) => `<path d="M${CH.sx(pts[0][0], R.x0, R.x1)},${CH.sy(0, R.y0, R.y1)}${pts.map(([x, y]) => `L${CH.sx(x, R.x0, R.x1).toFixed(1)},${CH.sy(y, R.y0, R.y1).toFixed(1)}`).join('')}L${CH.sx(pts[pts.length - 1][0], R.x0, R.x1)},${CH.sy(0, R.y0, R.y1)}Z" style="fill:${COLOR.blueLo};stroke:none"/>`;

// chart ranges, shared with the live cursors in main.js
export const R = {
  charge: { x0: 0, x1: 100, y0: 0, y1: 800 },
  gap: { x0: 0, x1: 10, y0: 0, y1: 20 },
  sph: { x0: 0, x1: 25, y0: 0, y1: 2500 },
  cyl: { x0: 0, x1: 10, y0: 0, y1: 5000 },
  fill: { x0: 0, x1: 800, y0: 0, y1: 120 },
  slab: { x0: 0, x1: 1, y0: 0, y1: 2500 },
  energy: { x0: 0, x1: 1, y0: 0, y1: 3.5 },
  probe: { x0: -28, x1: 28, y0: 0, y1: 3500 },
};
const RS = R.sph, RC = R.cyl;
const sphCurve = samples(120, 0, 25, r => M.sphE(r / 100)), cylCurve = samples(200, 0, 10, r => M.cylE(r / 100));
const S = M.SER, PA = M.PAR, u = x => (x * 1e6).toFixed(0);

// a bar chart of the charge on each capacitor, series against parallel
const qBars = (() => {
  const bars = [['C₁', S.Q1, 0], ['C₂', S.Q2, 1], ['C₁', PA.Q1, 3], ['C₂', PA.Q2, 4]], base = 140, top = 24, max = 40e-6, bw = 46, x0 = 70;
  return `<svg class="chart" viewBox="0 0 ${W} ${H + 10}" role="img" aria-label="Muatan pada tiap kapasitor, seri dan paralel">
    <line class="zero" x1="${x0 - 20}" x2="${x0 + 5.6 * (bw + 16)}" y1="${base}" y2="${base}"/>
    ${bars.map(([n, q, i]) => { const h = (base - top) * q / max, x = x0 + i * (bw + 16); return `<rect class="bar" x="${x}" y="${base - h}" width="${bw}" height="${h}"/><text class="ax" x="${x + bw / 2}" y="${base - h - 6}" text-anchor="middle">${u(q)} µC</text><text class="lab" x="${x + bw / 2}" y="${base + 16}" text-anchor="middle">${n}</text>`; }).join('')}
    <text class="ax" x="${x0 + (bw + 16) - 8}" y="${base + 32}" text-anchor="middle">seri: Q sama</text>
    <text class="ax" x="${x0 + 3.5 * (bw + 16) + bw / 2}" y="${base + 32}" text-anchor="middle">paralel: Q dijumlahkan</text>
  </svg>`;
})();

const dielTable = `<table class="data">${[0, 2, 4, 6].map(i => `<tr><td>${M.DIELECTRICS[i][0]}</td><td>${M.DIELECTRICS[i][1]}</td><td>${M.DIELECTRICS[i + 1][0]}</td><td>${M.DIELECTRICS[i + 1][1]}</td></tr>`).join('')}</table>`;
const full = { iso: M.slab(1, false), con: M.slab(1, true) };

const steps = rows => `<table class="data eqs">${rows.map(([e, n]) => `<tr><td>${e}</td><td>${n}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 12", title: "Kapasitor", sub: "muatan yang dipisahkan",
    body: `
      <p class="lede"><b>Kapasitor</b> adalah dua konduktor yang dipisahkan. Baterai memindahkan muatan dari satu ke yang lain, menyisakan +<i>Q</i> dan −<i>Q</i> dengan medan di antaranya.</p>
      <p>Gandakan tegangan, muatan pun menjadi dua kali. Rasionya, yaitu <b>kapasitansi</b>, tetap:</p>
      <div class="eq">${tex(String.raw`C = \frac{Q}{\Delta V}`)}</div>
      <p>Dalam farad (1 F = 1 C/V), tidak pernah negatif. Nilainya hanya bergantung pada <b>geometri</b> dan bahan di dalam celah. Pelat ini berbentuk persegi 20 cm, berjarak 5 cm: <i>C</i> = ${pF(M.C0)} pF.</p>
      <div class="charts">${chart({ ...R.charge, xlabel: "ΔV (V)", ylabel: "Q (pC)", cursors: [['charge']], label: "Muatan terhadap tegangan: garis lurus dengan kemiringan C",
        series: [{ pts: [[0, 0], [100, M.Q0 * 1e12]], tag: [58, M.C0 * 58e12 - 190, `kemiringan = C = ${pF(M.C0)} pF`] }] })}</div>
      <p class="hintline">Satu garis medan per pasangan ±. Klik pelatnya. Digambar sesuai skala.</p>`,
    cam: { target: [ST.plates, 1.4, 0], az: 24, el: 16, dist: 10.5 }, lit: 'plates', scene: 'plates', look: {},
    fig: "Baterai yang tegangannya dinaikkan dan diturunkan",
  },
  {
    kicker: '12.1', title: "Pelat sejajar", sub: "Hukum Gauss, lalu ΔV, lalu C",
    body: `
      <p class="lede">Tiga langkah, setiap kali: <i>E</i> dengan hukum Gauss, Δ<i>V</i> dengan integrasi, ${tex.inline(String.raw`C = Q/\Delta V`)}.</p>
      ${steps([
        [`${tex.inline(String.raw`EA = \sigma A/\varepsilon_0`)}`, 'pillbox'],
        [`${tex.inline(String.raw`E = \sigma/\varepsilon_0 = Q/\varepsilon_0 A`)}`, 'uniform'],
        [`${tex.inline(String.raw`\Delta V = -\int_d^0 E\,ds = Ed`)}`, "E konstan"],
        [`${tex.inline(String.raw`C = Q/\Delta V = \boldsymbol{\varepsilon_0 A/d}`)}`, "Q saling meniadakan"],
      ])}
      <p><i>Q</i> tetap sementara jarak berubah: <i>E</i> tetap ${f(M.E0, 0)} V/m, Δ<i>V</i> = <i>Ed</i> bertambah, <i>C</i> turun sebagai ${tex.inline(String.raw`1/d`)}.</p>
      <div class="charts">${chart({ ...R.gap, xlabel: "jarak d (cm)", ylabel: "C (pF)", cursors: [['gap']], label: "Kapasitansi terhadap jarak pelat",
        series: [{ pts: samples(80, 1.8, 10, d => M.cPlate(M.PLATE.A, d / 100) * 1e12) }] })}</div>
      <p class="hintline">Klik kotak pil untuk menariknya keluar.</p>`,
    cam: { target: [ST.pillbox, 1.45, 0], az: 24, el: 15, dist: 11 }, lit: 'pillbox', scene: 'gap', look: {},
    fig: "Muatan sama, jarak pelat berubah",
  },
  {
    kicker: '12.2', title: "Dua bola", sub: "bola di dalam kulit bola",
    body: `
      <p class="lede">Sebuah bola (<i>a</i> = ${M.SPH.a * 100} cm, +<i>Q</i>) di dalam kulit bola (<i>b</i> = ${M.SPH.b * 100} cm, −<i>Q</i>), dipotong menjadi dua.</p>
      ${steps([
        [`${tex.inline(String.raw`E\cdot 4\pi r^2 = Q/\varepsilon_0`)}`, `Gauss, ${tex.inline(String.raw`a < r < b`)}`],
        [`${tex.inline(String.raw`\Delta V = -\int_b^a Q\,dr/4\pi\varepsilon_0 r^2`)}`, tex.inline(String.raw`E\cdot ds = E\,dr`)],
        [`&nbsp;&nbsp;&nbsp;&nbsp;${tex.inline(String.raw`= Q(b - a)/4\pi\varepsilon_0 ab`)}`, ''],
        [`${tex.inline(String.raw`C = \boldsymbol{4\pi\varepsilon_0 ab/(b - a)}`)}`, `${pF(M.SPH.C)} pF`],
      ])}
      <p>Saat <i>b</i> → ∞, <i>C</i> → 4πε<sub>0</sub><i>a</i>, yaitu sebuah bola tunggal. Daerah yang diarsir: Δ<i>V</i> = ${M.V0} V.</p>
      <div class="charts">${chart({ ...RS, xlabel: "r (cm)", ylabel: "E (V/m)", cursors: [['sph']], label: "Medan terhadap jari-jari, nol di luar celah", under: area(RS, sphCurve.filter(([r]) => r >= 10 && r <= 20)), series: [{ pts: sphCurve }] })}</div>
      <p class="hintline">Klik untuk membuka kulit bola. Panah: 2 cm per kV/m.</p>`,
    cam: { target: [ST.sphere, 2.2, 0], az: 14, el: 12, dist: 17 }, lit: 'sphere', scene: 'sphere', look: {},
    fig: "E ∝ 1/r² di antara kedua kulit",
  },
  {
    kicker: '12.3', title: "Dua silinder", sub: "batang di dalam tabung",
    body: `
      <p class="lede">Sebuah batang (<i>a</i> = ${M.CYL.a * 100} cm) di dalam tabung (<i>b</i> = ${M.CYL.b * 100} cm), panjang <i>L</i> = ${M.CYL.L * 100} cm: kabel koaksial pendek.</p>
      ${steps([
        [`${tex.inline(String.raw`E\cdot 2\pi rL = Q/\varepsilon_0`)}`, "Gauss, hanya sisi selimut"],
        [`${tex.inline(String.raw`\Delta V = -\int_b^a Q\,dr/2\pi\varepsilon_0 rL`)}`, tex.inline(String.raw`E\cdot ds = E\,dr`)],
        [`&nbsp;&nbsp;&nbsp;&nbsp;${tex.inline(String.raw`= (Q/2\pi\varepsilon_0 L)\ln(b/a)`)}`, tex.inline(String.raw`\int dr/r = \ln r`)],
        [`${tex.inline(String.raw`C = \boldsymbol{2\pi\varepsilon_0 L/\ln(b/a)}`)}`, `${pF(M.CYL.C)} pF`],
      ])}
      <p><i>E</i> ∝ ${tex.inline(String.raw`1/r`)}, lebih landai daripada ${tex.inline(String.raw`1/r^{2}`)}, sehingga muncul logaritma. <i>C</i> ∝ panjang: ${f(M.CYL.C / M.CYL.L * 1e12, 0)} pF per meter.</p>
      <div class="charts">${chart({ ...RC, xlabel: "r (cm)", ylabel: "E (V/m)", cursors: [['cyl']], label: "Medan terhadap jari-jari untuk pasangan koaksial", under: area(RC, cylCurve.filter(([r]) => r >= 2 && r <= 8)), series: [{ pts: cylCurve }] })}</div>
      <p class="hintline">Klik untuk menggeser tabung ke samping. Panah: 1 cm per kV/m.</p>`,
    cam: { target: [ST.coax, 1.5, 0], az: 16, el: 14, dist: 14 }, lit: 'coax', scene: 'coax', look: {},
    fig: "E ∝ 1/r di dalam tabung",
  },
  {
    kicker: '12.4', title: "Energi tersimpan", sub: "usaha untuk mengisi muatan",
    body: `
      <p class="lede">Setiap bagian kecil <i>dq</i> dibawa dari − ke + melawan medan yang sudah ada, melalui ${tex.inline(String.raw`\Delta V = q/C`)}. Bagian pertama tanpa usaha; bagian terakhir memerlukan penuh ${M.V0} V.</p>
      <div class="eq">${tex(String.raw`U = \int_0^Q \frac{q}{C}\,dq = \frac{Q^2}{2C}`)}</div>
      <p>= ½<i>Q</i>Δ<i>V</i> = ½<i>C</i>Δ<i>V</i><sup>2</sup>: luas segitiga di bawah garis, di sini ${f(M.U0 * 1e9, 1)} nJ. Energi tersimpan dalam medan, dengan <b>rapat energi</b> (J/m³)</p>
      <div class="eq">${tex(String.raw`u = \tfrac12\varepsilon_0 E^2`)}</div>
      <div class="charts">${chart({ ...R.fill, xlabel: "muatan yang dipindahkan q (pC)", ylabel: "ΔV (V)", cursors: [['fill']], label: "Tegangan terhadap muatan yang dipindahkan; luas di bawahnya adalah energi tersimpan",
        under: `<path data-area="fill" style="fill:${COLOR.blueLo}"/>`, series: [{ pts: [[0, 0], [800, 800e-12 / M.C0]] }] })}</div>
      <p class="live" id="filllive"></p>
      <p class="hintline">Warna biru di celah makin gelap seiring u. Klik pelatnya.</p>`,
    cam: { target: [ST.energy + 0.4, 1.45, 0], az: 24, el: 14, dist: 12 }, lit: 'energy', scene: 'energy', look: {},
    fig: "Pengisian muatan, sedikit demi sedikit",
  },
  {
    kicker: '12.5', title: "Seri dan paralel", sub: "Q sama, atau ΔV sama",
    body: `
      <p class="lede">${M.CIRC.C1 * 1e6} µF dan ${M.CIRC.C2 * 1e6} µF pada ${M.CIRC.V} V. Luas pelat digambar ∝ <i>C</i>; satu tanda adalah 2 µC.</p>
      <table class="data cols">
        <tr><th>seri</th><th>paralel</th></tr>
        <tr><td><i>Q</i> sama pada masing-masing</td><td>Δ<i>V</i> sama pada masing-masing</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V = \Delta V_1 + \Delta V_2`)}</td><td>${tex.inline(String.raw`Q = Q_1 + Q_2`)}</td></tr>
        <tr><td>${tex.inline(String.raw`1/C_\text{eq} = 1/C_1 + 1/C_2`)}</td><td>${tex.inline(String.raw`C_\text{eq} = C_1 + C_2`)}</td></tr>
        <tr><td>${f(S.C * 1e6)} µF: ${f(S.V1, 0)} V + ${f(S.V2, 0)} V</td><td>${f(PA.C * 1e6, 0)} µF: ${u(PA.Q1)} + ${u(PA.Q2)} µC</td></tr>
      </table>
      <p>Pada susunan seri, kawat di antara keduanya adalah pulau netral: +<i>Q</i> di satu ujung berarti −<i>Q</i> di ujung lainnya. Kapasitor yang lebih kecil menerima tegangan lebih besar; pada susunan paralel, kapasitor yang lebih besar menerima muatan lebih banyak.</p>
      <div class="charts">${qBars}</div>
      <p class="hintline">Klik sebuah rangkaian untuk melihat muatan dan tegangannya.</p>`,
    cam: { target: [ST.circuits, 1.6, 0], az: 16, el: 9, dist: 19 }, lit: 'series', scene: 'circuits', look: {},
    fig: "2 µF dan 4 µF pada 9 V",
  },
  {
    kicker: '12.6', title: "Dielektrik", sub: "isolator di dalam celah",
    body: `
      <p class="lede">Isolator di dalam celah <b>terpolarisasi</b>: setiap dipol molekul mengalami τ = <i>p</i>×<i>E</i> = <i>pE</i> sin θ dan berputar menuju <i>U</i> = −<i>p</i>·<i>E</i>, energi terendahnya.</p>
      <p>Ujung-ujung yang sejajar meninggalkan <b>muatan terikat</b> pada permukaannya; medannya, <i>E</i><sub>ind</sub>, melawan medan pelat:</p>
      <div class="eq">${tex(String.raw`E = E_0 - E_\text{ind} = \frac{E_0}{\kappa}`)}</div>
      <p>Dengan <i>Q</i> tetap, Δ<i>V</i> turun sebesar faktor κ dan ${tex.inline(String.raw`C = \kappa\varepsilon_0A/d`)} naik sebesar faktor κ ≥ 1.</p>
      ${dielTable}
      <div class="charts">${chart({ ...R.slab, xlabel: "bagian celah yang terisi", ylabel: "E (V/m)", cursors: [['slab']], label: "Medan terhadap seberapa jauh keping masuk",
        series: [{ pts: samples(60, 0, 1, x => M.slab(x, false).E) }], marks: [[1, full.iso.E, `E₀/κ`, -46, -8]] })}</div>`,
    cam: { target: [ST.slab, 1.85, 0], az: 26, el: 13, dist: 11.5 }, lit: 'slab', scene: 'slab', look: {},
    fig: "Keping κ = 3, pelat terisolasi",
  },
  {
    kicker: '12.7', title: "Terhubung atau tidak", sub: "yang dijaga tetap oleh baterai",
    body: `
      <p class="lede">Jika baru sebagian masuk, keping dan udara di sampingnya adalah dua kapasitor paralel: <i>C</i> = <i>C</i><sub>0</sub>(1 + (κ − 1)<i>x</i>); jika setengah masuk, ${tex.inline(String.raw`C_0/2 \cdot (1 + \kappa)`)}.</p>
      <table class="data">
        <tr><th>keping masuk penuh</th><th>terhubung</th><th>terlepas</th></tr>
        <tr><td>dijaga tetap</td><td>Δ<i>V</i> = ${M.V0} V</td><td><i>Q</i> = ${f(M.Q0 * 1e12, 0)} pC</td></tr>
        <tr><td><i>Q</i></td><td>${tex.inline(String.raw`\kappa Q_0 = ${f(full.con.Q * 1e12, 0)}\ \text{pC}`)}</td><td><i>Q</i><sub>0</sub></td></tr>
        <tr><td>Δ<i>V</i>, <i>E</i></td><td>tidak berubah</td><td>÷ κ (${f(full.iso.V, 1)} V)</td></tr>
        <tr><td><i>U</i></td><td>× κ (${f(full.con.U * 1e9, 1)} nJ)</td><td>÷ κ (${f(full.iso.U * 1e9, 1)} nJ)</td></tr>
      </table>
      <p>Saat terhubung, muatan mengalir masuk ke bagian yang ada kepingnya; baterai melakukan usaha Δ<i>V</i>·Δ<i>Q</i>, dua kali kenaikan energi tersimpan. Dalam kedua kasus, pelat menarik keping masuk.</p>
      <div class="charts">${chart({ ...R.energy, xlabel: "bagian celah yang terisi", ylabel: "U / U₀", cursors: [['enA'], ['enB', GREY]], label: "Energi tersimpan terhadap bagian yang terisi, terhubung dan terlepas",
        series: [{ pts: samples(60, 0, 1, x => M.slab(x, true).U / M.U0), tag: [0.3, 1.75, 'connected'] }, { pts: samples(60, 0, 1, x => M.slab(x, false).U / M.U0), color: GREY, tag: [0.6, 0.55, 'disconnected'] }] })}</div>
      <p class="hintline">Klik salah satu kapasitor.</p>`,
    cam: { target: [ST.compare, 1.75, 0], az: 24, el: 11, dist: 16.5 }, lit: 'battery', scene: 'compare', look: {},
    fig: "Baterai terhubung (kiri), terlepas (kanan)",
  },
  {
    kicker: '12.8', title: "Konduktor", sub: "dalam keseimbangan elektrostatik",
    body: `
      <p class="lede">Bola logam netral dalam medan ${M.COND.E0} V/m. Elektron bebasnya bergeser sampai medannya sendiri meniadakan medan luar di dalam. Maka:</p>
      <ul class="rules">
        <li><i>E</i> = 0 di mana-mana di dalam logam;</li>
        <li>muatan apa pun berada di permukaan;</li>
        <li>tepat di luar, <i>E</i> ⊥ permukaan dan ${tex.inline(String.raw`E = \sigma/\varepsilon_0`)};</li>
        <li>seluruh konduktor memiliki satu potensial.</li>
      </ul>
      <p>Di sini σ = 3ε<sub>0</sub><i>E</i><sub>0</sub> cos θ, jumlahnya nol; di kutub <i>E</i> = 3<i>E</i><sub>0</sub>. Keping logam setebal <i>t</i> dalam kapasitor menyisakan dua celah yang tersusun seri: ${tex.inline(String.raw`C = \varepsilon_0A/(d - t)`)}.</p>
      <div class="charts">${chart({ ...R.probe, xlabel: "sepanjang sumbu (cm)", ylabel: "E (V/m)", cursors: [['probe']], label: "Medan sepanjang sumbu yang melewati bola",
        series: [{ pts: samples(160, -28, -10.0001, x => M.condAxisE(x / 100)) }, { pts: [[-10, 0], [10, 0]] }, { pts: samples(160, 10.0001, 28, x => M.condAxisE(x / 100)) }] })}</div>
      <p class="hintline">Klik bola untuk memotongnya. Garis medan digambar dari model.</p>`,
    cam: { target: [ST.conductor, 1.8, 0], az: 40, el: 10, dist: 19 }, lit: 'conductor', scene: 'conductor', look: {},
    fig: "Bola logam netral dalam medan",
  },
];

// ---------- click a scene: what it breaks into ----------
const sph = r => [["Jari-jari Gauss r", `${f(r * 100, 1)} cm`], ["E(r) = Q/4πε₀r²", `${f(M.sphE(r), 0)} V/m`], ["fluks E·4πr²", `${f(M.sphE(r) * 4 * Math.PI * r * r, 1)} V·m`], ['Q/ε₀', `${f(M.SPH.Q / M.EPS0, 1)} V·m`]];
export const PLATES = {
  plates: { text: `Setiap pelat sendiri menghasilkan medan σ/2ε₀ yang menjauhi + dan menuju − (abu-abu). Di antara kedua pelat, keduanya searah dan dijumlahkan menjadi σ/ε₀. Di luar, keduanya berlawanan arah dan saling meniadakan. Itulah sebabnya seluruh medan berada di dalam celah.`,
    facts: s => { const r = M.charging(s.charge.t); return [['ΔV', `${f(r.V, 1)} V`], ["Q = CΔV", `${f(r.Q * 1e12, 0)} pC`], ["tiap pelat σ/2ε₀", `${f(r.E / 2, 0)} V/m`], ["di antara: dijumlahkan", `${f(r.E, 0)} V/m`], ["di luar: selisih", "0 V/m"]]; } },
  pillbox: { text: `Kotak pil mengapit pelat +. Permukaan luarnya berada dalam medan nol dan sisinya sejajar medan, sehingga satu-satunya fluks melewati permukaan di celah: E·A. Di dalamnya ada muatan σA. Gauss: EA = σA/ε₀.`,
    facts: s => { const r = M.gapScene(s.gap.t), A = M.PILLBOX.A; return [["luas permukaan A", `${f(A * 1e4, 1)} cm²`], ["fluks E·A", `${f(r.E * A, 3)} V·m`], ['q_enc/ε₀', `${f(M.Q0 / M.PLATE.A * A / M.EPS0, 3)} V·m`], ["jarak d", `${f(r.d * 100, 1)} cm`], ["ΔV = Ed", `${f(r.V, 0)} V`], ["C = ε₀A/d", `${pF(r.C)} pF`]]; } },
  sphere: { text: `Saat dibuka, kulit bola memperlihatkan bola dan bola Gauss di antara keduanya. Berapa pun jari-jarinya, fluks yang menembusnya sama, yaitu Q/ε₀, sehingga E turun sebagai 1/r².`,
    facts: s => sph(M.gaussR(s.sweep.t, M.SPH.a, M.SPH.b)) },
  coax: { text: `Dengan tabung disisihkan, tampak batang dan silinder Gauss. Fluks keluar hanya melalui sisi selimut, luasnya 2πrL, sehingga E = Q/2πε₀rL turun sebagai 1/r.`,
    facts: s => { const r = M.gaussR(s.sweep.t, M.CYL.a, M.CYL.b); return [["Jari-jari Gauss r", `${f(r * 100, 1)} cm`], ['E(r)', `${f(M.cylE(r), 0)} V/m`], ["fluks E·2πrL", `${f(M.cylE(r) * 2 * Math.PI * r * M.CYL.L, 1)} V·m`], ['Q/ε₀', `${f(M.CYL.Q / M.EPS0, 1)} V·m`], ['C', `${pF(M.CYL.C)} pF`]]; } },
  energy: { text: `Energi tersebar di seluruh volume celah, A × d, dengan rapat u = ½ε₀E². Kalikan keduanya dan kamu mendapatkan kembali ½CΔV².`,
    facts: s => { const r = M.filling(s.fill.t), vol = M.PLATE.A * M.PLATE.d; return [['E', `${f(r.E, 0)} V/m`], ["u = ½ε₀E²", `${f(r.u * 1e6, 2)} µJ/m³`], ["volume Ad", `${f(vol * 1e6, 0)} cm³`], ['u·Ad', `${f(r.u * vol * 1e9, 2)} nJ`], ['Q²/2C', `${f(r.U * 1e9, 2)} nJ`]]; } },
  series: { text: `Baterai memindahkan ${u(S.Q)} µC mengelilingi rangkaian. Kedua pelat dalam dan kawat di antaranya adalah satu pulau netral: −${u(S.Q)} µC di satu sisi, +${u(S.Q)} µC di sisi lainnya. Tegangan tiap kapasitor adalah Q/C, dan jumlahnya ${M.CIRC.V} V.`,
    facts: () => [['C_eq', `${f(S.C * 1e6)} µF`], ["Q pada masing-masing", `${u(S.Q)} µC`], ["ΔV₁ = Q/C₁", `${f(S.V1, 1)} V`], ["ΔV₂ = Q/C₂", `${f(S.V2, 1)} V`], ["energi ½C_eqV²", `${f(S.U * 1e6, 0)} µJ`]] },
  parallel: { text: `Kedua kapasitor terhubung langsung ke baterai, sehingga masing-masing mendapat tegangan penuh ${M.CIRC.V} V. Masing-masing menyimpan Q = CΔV, dan baterai menyediakan jumlahnya.`,
    facts: () => [['C_eq', `${f(PA.C * 1e6, 0)} µF`], ["ΔV pada masing-masing", `${M.CIRC.V} V`], ["Q₁ = C₁ΔV", `${u(PA.Q1)} µC`], ["Q₂ = C₂ΔV", `${u(PA.Q2)} µC`], ["energi ½C_eqV²", `${f(PA.U * 1e6, 0)} µJ`]] },
  slab: { text: `Di dalam keping: muatan bebas pada pelat saja akan menghasilkan E₀ (abu-abu, kanan). Muatan terikat pada permukaan keping menghasilkan E_ind (abu-abu, kiri). Sisanya adalah E (biru), sama di dalam keping dan di udara di sampingnya, karena keduanya mencakup ΔV yang sama.`,
    facts: s => { const x = M.fillOf(s.slide.t), r = M.slab(x, false); return [["keping masuk", `${f(x * 100, 0)} %`], ["E₀ = σ_bebas/ε₀ (bagian keping)", `${f(r.Efree, 0)} V/m`], ["E_ind = σ_terikat/ε₀", `${f(r.Eind, 0)} V/m`], ["E = E₀ − E_ind", `${f(r.E, 0)} V/m`], ['ΔV', `${f(r.V, 1)} V`], ['C', `${pF(r.C)} pF`]]; } },
  battery: { text: `Baterai menjaga ΔV tetap ${M.V0} V, sehingga E = ΔV/d tidak dapat berubah. Saat keping masuk, muatan mengalir ke pelat yang berhadapan dengannya sampai jumlahnya κ kali lebih banyak.`,
    facts: s => { const r = M.slab(M.fillOf(s.slide.t), true); return [['C', `${pF(r.C)} pF`], ['Q', `${f(r.Q * 1e12, 0)} pC`], ['ΔV', `${f(r.V, 1)} V`], ['E', `${f(r.E, 0)} V/m`], ['U', `${f(r.U * 1e9, 1)} nJ`]]; } },
  isolated: { text: `Tidak ada muatan yang dapat masuk atau keluar, sehingga Q tetap. Muatan bergeser ke arah keping, medan di seluruh celah melemah, dan ΔV pun turun.`,
    facts: s => { const r = M.slab(M.fillOf(s.slide.t), false); return [['C', `${pF(r.C)} pF`], ['Q', `${f(r.Q * 1e12, 0)} pC`], ['ΔV', `${f(r.V, 1)} V`], ['E', `${f(r.E, 0)} V/m`], ['U', `${f(r.U * 1e9, 1)} nJ`]]; } },
  conductor: { text: `Setelah dipotong: tidak ada muatan dan tidak ada medan di dalam, hanya di permukaan. Permukaan Gauss di mana pun dalam logam memiliki E = 0 padanya, sehingga tidak melingkupi muatan. Hal yang sama berlaku untuk kulit berongga, itulah sebabnya kotak logam melindungi apa yang ada di dalamnya.`,
    facts: s => { const x = M.probeX(s.clock); return [["penyelidik di", `${f(x * 100, 1)} cm`], ["E di sana", `${f(M.condAxisE(x), 0)} V/m`], ["E di dalam", "0 V/m"], ["σ di kutub", `±${f(M.condSigma(0) * 1e9, 1)} nC/m²`], ["E di kutub = σ/ε₀", `${f(M.condSigma(0) / M.EPS0, 0)} V/m`]]; } },
};

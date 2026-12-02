// Chapter 8, page by page (AP Physics 1, Unit 8: fluids). Text and charts on the left page; on the
// right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, SC, PY6, PY7 } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;

// ---------- small SVG charts for the left page, with live cursors ----------
const W = 420, P = { l: 44, r: 14, t: 16, b: 30 };
export const CURSORS = {};       // key → (x, y) → [cx, cy]
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, h = 170, ylabels, xlabels }) {
  const H = h;
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  for (const c of cursors) CURSORS[c] = (x, y) => [sx(x), sy(y)];
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const [yt, yb] = ylabels || [y1, y0], [xl, xr] = xlabels || [x0, x1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${yt}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${yb}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${xl}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${xr}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
const sample = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// Bernoulli's energy per volume at the three points, as stacked bars
function bernBars() {
  const H = 150, top = 85, sy = v => P.t + (1 - v / top) * (H - P.t - P.b), bw = 60;
  const cols = M.BERN.pts.map((p, k) => {
    const x = P.l + 40 + k * 120; let y0 = 0, out = '';
    for (const [val, fill] of [[p.P, COLOR.grid], [p.K / 1000 * 1000, COLOR.blueLo], [p.U, COLOR.mid]]) {
      const v = val / 1000; if (v > 0.01) out += `<rect x="${x}" y="${sy(y0 + v)}" width="${bw}" height="${sy(y0) - sy(y0 + v)}" fill="${fill}" stroke="${COLOR.mid}" stroke-width=".8"/>`; y0 += v;
    }
    return out + `<text class="lab" x="${x + bw / 2}" y="${H - 9}" text-anchor="middle">titik ${k + 1}</text>`;
  }).join('');
  const tot = sy(M.BERN.E / 1000);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Energi per volume di tiga titik: bagian tekanan, kinetik, dan potensial selalu berjumlah sama">
    <line class="grid" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>${cols}
    <line class="trend" x1="${P.l}" x2="${W - P.r}" y1="${tot}" y2="${tot}"/><text class="lab" x="${W - P.r}" y="${tot - 6}" text-anchor="end">total ${f(M.BERN.E / 1000, 0)} kPa</text>
    <text class="ax" x="${P.l - 6}" y="${sy(top) + 4}" text-anchor="end">${top}</text><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">kPa = kJ/m³: P (pucat) + ½ρv² (biru) + ρgy (abu-abu)</text>
  </svg>`;
}

const at = (k, dx = 0, dy = 0.5, dz = 0) => [STATIONS[k] + dx, dy, dz];
const Bp = M.BERN.pts;

export const PAGES = [
  {
    kicker: "Bab 8", title: "Fluida", sub: 'density',
    body: `
      <p class="lede"><b>Fluida</b> adalah segala sesuatu yang mengalir: zat cair atau gas. Molekulnya tidak terkunci di tempat, sehingga fluida mengikuti bentuk wadahnya. Kita menggambarkannya dengan <b>massa jenis</b>, yaitu massa per volume:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m}{V}`)}</div>
      <p>Kelima kubus ini panjang sisinya 10 cm, masing-masing 1.0 L: volumenya sama, massanya sangat berbeda, dari ${f(M.MATERIALS[0].mass)} kg untuk gabus sampai ${f(M.MATERIALS[4].mass)} kg untuk besi. Pada grafik massa terhadap volume, setiap bahan berupa garis lurus yang kemiringannya adalah massa jenisnya.</p>
      <p>Massa jenis milik bahan, bukan benda: potong kubus menjadi dua, maka <i>m</i> dan <i>V</i> sama-sama menjadi setengah. <b>Fluida ideal</b> tidak dapat dimampatkan (massa jenisnya tidak pernah berubah) dan mengalir tanpa gesekan. Air hampir seperti itu.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3, xlabel: "volume (L)", ylabel: "massa (kg): gradien = ρ", label: "Massa terhadap volume untuk lima bahan: garis lurus yang kemiringannya adalah massa jenis", h: 150,
        series: M.MATERIALS.map(m => ({ pts: [[0, 0], [Math.min(1, 3 / m.mass), Math.min(m.mass, 3)]], tag: { cork: [0.78, 0.24, 'cork'], ice: [0.62, 0.95, "es, air"], water: null, al: [0.66, 1.8, 'aluminium'], iron: [0.4, 2.3, 'iron'] }[m.key] })) })}</div>
      <p class="hintline">Klik kubus untuk memotong masing-masing menjadi delapan.</p>`,
    cam: { target: at('density', 0, 0.06), az: -14, el: 16, dist: 3.4 }, lit: 'blocks', scene: 'density', look: {},
    fig: "Lima kubus 1 liter",
  },
  {
    kicker: '8.1', title: "Tekanan", sub: "gaya yang tersebar pada suatu luas",
    body: `
      <p class="lede"><b>Tekanan</b> adalah gaya yang menekan tegak lurus pada suatu permukaan, per luas:</p>
      <div class="eq">${tex(String.raw`P = \frac{F_\perp}{A}`)}</div>
      <p>Tekanan adalah skalar, diukur dalam pascal: 1 Pa = 1 N/m². Orang yang sama bermassa ${M.PERSON.m} kg (${f(M.PERSON.W, 0)} N) berdiri dua kali di atas salju:</p>
      <table class="data">
        <tr><th></th><th>luas</th><th>tekanan</th></tr>
        <tr><td>sepatu</td><td>${f(M.SHOE.A, 3)} m²</td><td>${kPa(M.P_SHOE)}</td></tr>
        <tr><td>sepatu salju</td><td>${f(M.SNOWSHOE.A, 2)} m²</td><td>${kPa(M.P_SNOW, 2)}</td></tr>
      </table>
      <p>Luas delapan kali lipat, tekanan seperdelapan, sehingga salju tetap kuat menahan. Paku bekerja sebaliknya: tekan kepalanya yang 1 cm² dengan ${M.NAIL.F} N, maka ujungnya yang 0.5 mm² menekan kayu sebesar ${f(M.NAIL.F / M.NAIL.tip / 1e6, 0)} MPa.</p>
      <div class="charts">${chart({ x0: 0, x1: 0.5, y0: 0, y1: 30, xlabel: "luas bidang sentuh (m²)", ylabel: "P = W/A (kPa)", label: "Tekanan terhadap luas bidang sentuh untuk berat yang sama: P turun sebagai 1/A", h: 118,
        series: [{ pts: sample(A => Math.min(M.PERSON.W / A / 1000, 30), 0.0229, 0.5) }], marks: [[M.SHOE.A, M.P_SHOE / 1000, 'shoes'], [M.SNOWSHOE.A, M.P_SNOW / 1000, 'snowshoes', -40, -10]] })}</div>
      <p class="hintline">Panah: dorongan pada salju, satu panah per 125 cm², ${f(SC.shoeP * 1e5, 1)} cm per kPa. Klik untuk mengangkat orangnya.</p>`,
    cam: { target: at('pressure', 0, 0.9), az: -18, el: 12, dist: 10.5 }, lit: 'feet', scene: 'pressure', look: {},
    fig: "Berat sama, luas lebih besar",
  },
  {
    kicker: '8.2', title: "Tekanan dan kedalaman", sub: "berat air di atasnya",
    body: `
      <p class="lede">Di bawah air, tekanan berasal dari berat air di atasnya. Kolom setinggi <i>h</i> dengan luas <i>A</i> beratnya ρ<i>Ah g</i>, sehingga menambah ρ<i>gh</i> pada tekanan di atasnya:</p>
      <div class="eq">${tex(String.raw`P = P_0 + \rho g h`)}</div>
      <p><i>P</i><sub>0</sub> = ${kPa(M.P0)} adalah atmosfer yang menekan permukaan. <i>P</i> adalah tekanan <b>mutlak</b>; ρ<i>gh</i> saja adalah tekanan <b>pengukur</b> (gauge), yaitu bagian di atas tekanan atmosfer. Setiap ${f(M.P0 / (M.RHO * M.G), 1)} m air menambah sekitar satu atmosfer lagi: pada 10 m penyelam merasakan ${kPa(M.pAt(10), 0)}.</p>
      <p>Pada satu kedalaman, tekanan sama ke segala arah, apa pun bentuk air di sekitarnya.</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 240, xlabel: "kedalaman h (m)", ylabel: "tekanan (kPa)", cursors: ['depth', 'gauge'], label: "Tekanan mutlak dan tekanan pengukur terhadap kedalaman: garis lurus yang sejajar", h: 150,
        series: [{ pts: [[0, M.P0 / 1000], [12, M.pAt(12) / 1000]], tag: [7.4, M.pAt(7.4) / 1000 + 4, 'absolute'] }, { cls: 'trend', pts: [[0, 0], [12, M.gauge(12) / 1000]], tag: [8.6, M.gauge(8.6) / 1000 - 32, "tekanan gauge ρgh"] }] })}</div>
      <p class="hintline">Panah ${f(SC.lakeP * 1e5, 1)} cm per kPa. Klik penyelam untuk melihat kolom air di atasnya.</p>`,
    cam: { target: at('depth', 0.2, 6.4), az: -12, el: 6, dist: 44 }, lit: 'diver', scene: 'depth', look: {},
    fig: "Seorang penyelam, 1 m sampai 10 m ke bawah",
  },
  {
    kicker: '8.3', title: "Prinsip Pascal", sub: "dorongan yang terasa di mana-mana",
    body: `
      <p class="lede">Tekan zat cair dalam wadah tertutup, maka tekanan tambahan itu sampai ke setiap bagiannya dan setiap dinding, tanpa berkurang. Itulah <b>prinsip Pascal</b>.</p>
      <p>Dorongan ${M.PASCAL.F1} N pada piston kecil menambah ${tex.inline(String.raw`\Delta P = \frac{F_1}{A_1}`)} = ${kPa(M.PASCAL.dP, 2)} di mana-mana. Di bawah piston besar, yang luasnya ${f(M.PASCAL.A2 / M.PASCAL.A1, 0)} kali lipat, Δ<i>P</i> yang sama menghasilkan ${f(M.PASCAL.F2, 0)} N, cukup untuk menahan ${f(M.PASCAL.load, 1)} kg:</p>
      <div class="eq">${tex(String.raw`\frac{F_1}{A_1} = \frac{F_2}{A_2}`)}</div>
      <p>Tidak ada yang gratis. Air tidak dapat dimampatkan, sehingga volume yang terdorong turun di kiri naik di kanan: <i>A</i><sub>1</sub><i>d</i><sub>1</sub> = <i>A</i><sub>2</sub><i>d</i><sub>2</sub>. Piston besar bergerak ${f(M.PASCAL.A2 / M.PASCAL.A1, 0)} kali lebih sedikit, sehingga usaha masuk sama dengan usaha keluar, <i>F</i><sub>1</sub><i>d</i><sub>1</sub> = <i>F</i><sub>2</sub><i>d</i><sub>2</sub>.</p>
      <table class="data">
        <tr><th></th><th>luas</th><th>gaya</th><th>bergerak</th></tr>
        <tr><td>piston kecil</td><td>${f(M.PASCAL.A1 * 1e4, 0)} cm²</td><td>${M.PASCAL.F1} N</td><td>${f(M.PASCAL.stroke * 100, 0)} cm</td></tr>
        <tr><td>piston besar</td><td>${f(M.PASCAL.A2 * 1e4, 0)} cm²</td><td>${f(M.PASCAL.F2, 0)} N</td><td>${f(M.PASCAL.stroke * 100 * M.PASCAL.A1 / M.PASCAL.A2, 0)} cm</td></tr>
      </table>
      <p class="hintline">Setiap panah kecil adalah Δ<i>P</i> pada satu bidang ${f(M.PASCAL.A1 * 1e4, 0)} cm²: satu di bawah piston kecil, enam belas di bawah piston besar. Klik untuk melihat Δ<i>P</i> pada setiap dinding.</p>`,
    cam: { target: at('pascal', -0.15, 0.8), az: -18, el: 14, dist: 7.2 }, lit: 'pascal', scene: 'pascal', look: {},
    fig: "ΔP sama, luas enam belas kali lipat",
  },
  {
    kicker: '8.4', title: "Gaya apung", sub: "Prinsip Archimedes",
    body: `
      <p class="lede">Air menekan setiap sisi benda yang tercelup, dan tekanannya lebih besar di bagian yang lebih dalam. Dorongan ke samping saling meniadakan; dorongan ke atas pada bagian bawah lebih besar daripada dorongan ke bawah pada bagian atas. Selisihnya adalah <b>gaya apung</b>.</p>
      <p>Untuk kubus bersisi <i>s</i>: (<i>P</i><sub>bawah</sub> − <i>P</i><sub>atas</sub>)<i>s</i>² = ρ<i>gs</i>·<i>s</i>² = ρ<i>Vg</i>, yaitu berat air yang dipindahkannya:</p>
      <div class="eq">${tex(String.raw`F_b = \rho_\text{fluid} V_\text{displaced}\, g`)}</div>
      <p>Gaya ini bertambah saat kubus masuk ke air, lalu tetap ${f(M.BUOY.Fb, 0)} N berapa pun kedalamannya. Tali menahan sisanya, yaitu <b>berat semu</b> <i>T</i> = <i>W</i> − <i>F</i><sub>b</sub> = ${f(M.BUOY.W - M.BUOY.Fb, 0)} N, bukan ${f(M.BUOY.W, 0)} N.</p>
      <div class="charts">${chart({ x0: -0.35, x1: 0.75, y0: 0, y1: 900, xlabel: "kedalaman bidang bawah (m)", ylabel: "gaya (N)", cursors: ['fb', 'T'], label: "Gaya apung dan tegangan tali terhadap kedalaman kubus", h: 140, xlabels: ['−0.35', '0.75'],
        series: [{ pts: sample(d => M.buoy(M.BUOY.L0 - d).Fb, -0.35, 0.75), tag: [0.45, M.BUOY.Fb + 10, 'F_b'] }, { pts: sample(d => M.buoy(M.BUOY.L0 - d).T, -0.35, 0.75), tag: [0.45, M.BUOY.W - M.BUOY.Fb + 10, "T = W − F_b"] }, { cls: 'trend', pts: [[-0.35, M.BUOY.W], [0.75, M.BUOY.W]], tag: [0.6, M.BUOY.W + 10, 'W'] }] })}</div>
      <p class="hintline">Tekanan gauge, ${f(SC.buoyP * 1e5, 1)} cm per kPa; gaya ${f(SC.buoyF * 1000, 1)} mm per N. Klik untuk melihat total dorongan pada tiap sisi.</p>`,
    cam: { target: at('buoy', 0, 0.95), az: -20, el: 8, dist: 6.8 }, lit: 'cube', scene: 'buoy', look: {},
    fig: `Kubus aluminium ${f(M.BUOY.s * 100, 0)} cm pada seutas tali`,
  },
  {
    kicker: '8.5', title: "Terapung atau tenggelam", sub: "bandingkan massa jenis",
    body: `
      <p class="lede">Jika massa jenis benda lebih kecil daripada air, benda tenggelam hanya sampai air yang dipindahkannya seberat benda itu: ρ<sub>fluida</sub><i>V</i><sub>tercelup</sub><i>g</i> = ρ<sub>benda</sub><i>Vg</i>, sehingga</p>
      <div class="eq">${tex(String.raw`\frac{V_\text{under}}{V} = \frac{\rho_\text{obj}}{\rho_\text{fluid}}`)}</div>
      <table class="data">
        <tr><th></th><th>ρ (kg/m³)</th><th>hasil</th></tr>
        <tr><td>balok kayu</td><td>${M.WOOD.rho}</td><td>mengapung, ${f(100 * M.WOOD.draft / M.WOOD.s, 0)}% tercelup</td></tr>
        <tr><td>es</td><td>${M.ICE.rho}</td><td>mengapung, ${f(100 * M.ICE.draft / M.ICE.s, 1)}% tercelup</td></tr>
        <tr><td>bola baja</td><td>${M.BALL.rho}</td><td>tenggelam</td></tr>
        <tr><td>kapal baja, rata-rata</td><td>${f(M.SHIP.avg, 0)}</td><td>mengapung, ${f(M.SHIP.draft * 100, 1)} cm dalamnya</td></tr>
      </table>
      <p>Gunung es di air laut tercelup ${f(100 * M.fractionUnder(917, M.RHO_SEA), 0)}%. <i>F</i><sub>b</sub> = ${f(M.BALL.Fb, 0)} N pada bola tidak dapat mengimbangi beratnya, ${f(M.BALL.W, 0)} N; lantai mendorong ke atas sisanya. Kapal adalah baja yang dibentuk untuk menyimpan udara.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.5, y0: 0, y1: 1.15, xlabel: "ρ_benda / ρ_air", ylabel: "bagian yang terendam", label: "Bagian yang tercelup terhadap rasio massa jenis: sama dengan rasio itu, sampai 1, dan di atasnya benda tenggelam", h: 104, ylabels: ['', '0'],
        series: [{ pts: [[0, 0], [1, 1], [1.5, 1]], tag: [1.02, 1.0, "tenggelam →"] }], marks: [[M.SHIP.avg / 1000, M.SHIP.avg / 1000, 'ship'], [0.6, 0.6, 'wood'], [0.917, 0.917, 'ice', -26, -8]] })}</div>
      <p class="hintline">Gaya ${f(SC.floatF * 1000, 1)} mm per N. Klik untuk mengangkat air yang dipindahkan.</p>`,
    cam: { target: at('float', 0.15, 0.55), az: -10, el: 9, dist: 12.5 }, lit: 'float', scene: 'float', look: {},
    fig: "Kayu, es, bola baja, kapal baja",
  },
  {
    kicker: '8.6', title: "Kontinuitas", sub: "yang masuk akan keluar",
    body: `
      <p class="lede">Air tidak dapat dimampatkan dan pipa tidak bocor, sehingga setiap detik volume yang sama melewati setiap penampang. Itulah <b>debit aliran</b>, <i>Q</i> = <i>Av</i>:</p>
      <div class="eq">${tex(String.raw`A_1 v_1 = A_2 v_2`)}</div>
      <p>Pipa menyempit menjadi setengah jari-jari, seperempat luas, sehingga air melaju empat kali lebih cepat: dari ${f(M.FLOW.v1, 1)} m/s menjadi ${f(M.FLOW.v2, 1)} m/s. <i>Q</i> = ${f(M.FLOW.Q * 1000, 0)} L/s di mana pun.</p>
      <p>Ikuti irisan air yang gelap: di bagian lebar irisan itu pendek dan gemuk; di bagian sempit volume yang sama menjadi panjang dan tipis. Ibu jari yang menutup selang melakukan hal yang sama.</p>
      <div class="charts">${chart({ x0: 0, x1: 0.3, y0: 0, y1: 3, xlabel: "luas penampang A (m²)", ylabel: "laju v = Q/A (m/s)", cursors: ['flow'], label: "Laju terhadap luas penampang: v menurun sebagai 1/A", h: 150,
        series: [{ pts: sample(A => Math.min(M.FLOW.Q / A, 3), M.FLOW.Q / 3, 0.3) }], marks: [[M.FLOW.A1, M.FLOW.v1, 'A₁', -6, -10], [M.FLOW.A2, M.FLOW.v2, 'A₂']] })}</div>
      <p class="hintline">Kecepatan ${f(SC.flowV * 100, 0)} cm per m/s. Klik pipa untuk menarik keluar kedua penampangnya.</p>`,
    cam: { target: at('continuity', 0, PY6 + 0.1), az: -12, el: 14, dist: 14 }, lit: 'pipe', scene: 'continuity', look: {},
    fig: "Luas seperempat, laju empat kali lipat",
  },
  {
    kicker: '8.7', title: "Bernoulli", sub: "kekekalan energi pada fluida",
    body: `
      <p class="lede">Ikuti sebagian air di sepanjang pipa. Di tempat air bergerak makin cepat, sesuatu harus mendorongnya ke depan: tekanan di belakangnya harus lebih tinggi daripada di depannya. Jadi <b>aliran cepat berarti tekanan rendah</b>.</p>
      <p>Energi per volume kekal di sepanjang aliran (fluida ideal, aliran tunak):</p>
      <div class="eq">${tex(String.raw`P + \tfrac12\rho v^2 + \rho g y = \text{constant}`)}</div>
      <table class="data">
        <tr><th></th><th><i>v</i></th><th><i>y</i></th><th><i>P</i> (gauge)</th></tr>
        ${Bp.map((p, k) => `<tr><td>${k + 1} ${["lebar, rendah", "sempit, rendah", "lebar, tinggi"][k]}</td><td>${f(p.v, 1)} m/s</td><td>${f(p.y, 1)} m</td><td>${kPa(p.P)}</td></tr>`).join('')}
      </table>
      <div class="charts">${bernBars()}</div>
      <p class="hintline">Setengah kecepatan. Tekanan ${f(SC.bernP * 1e5, 1)} cm per kPa. Klik untuk menempatkan batang-batang di samping pipa.</p>`,
    cam: { target: at('bernoulli', 0.8, PY7 + 0.6), az: -12, el: 10, dist: 24.5 }, lit: 'bernoulli', scene: 'bernoulli', look: {},
    fig: "Cepat di tempat sempit, lambat di tempat tinggi",
  },
  {
    kicker: '8.8', title: "Hukum Torricelli", sub: "semburan air dari sebuah lubang",
    body: `
      <p class="lede">Air keluar dari lubang sedalam <i>h</i> di bawah permukaan. Terapkan Bernoulli dari permukaan terbuka (tekanan atmosfer, hampir diam) ke pancaran (atmosfer lagi): suku tekanan saling meniadakan, sehingga ρ<i>gh</i> = ½ρ<i>v</i>², jadi</p>
      <div class="eq">${tex(String.raw`v = \sqrt{2gh}`)}</div>
      <p>Lajunya sama dengan benda yang jatuh bebas sejauh <i>h</i>. Di sini <i>h</i> mula-mula ${f(M.TANK.h0, 1)} m, sehingga <i>v</i> = ${f(M.torricelli(M.TANK.h0))} m/s. Saat tangki mengosong, <i>h</i> dan <i>v</i> turun bersama.</p>
      <p>Setelah keluar, setiap tetes adalah proyektil: <i>v</i> ke samping, jatuh ${f(M.TANK.yh, 2)} m dalam ${f(M.jetFlight, 3)} s. Jangkauannya ${tex.inline(String.raw`vt = 2\sqrt{h\,y_\text{hole}}`)}, yaitu ${f(M.jetRange(M.TANK.h0))} m saat tangki penuh.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 5, xlabel: "tinggi air di atas lubang h (m)", ylabel: "kelajuan semburan v (m/s)", cursors: ['tank'], label: "Laju pancaran terhadap tinggi air: akar dari 2gh", h: 150,
        series: [{ pts: sample(h => M.torricelli(h), 0, 1.2) }] })}</div>
      <p class="hintline">Kecepatan ${f(SC.jetV * 100, 0)} cm per m/s. Klik tangki untuk menguraikan kecepatan tetesan.</p>`,
    cam: { target: at('torricelli', -0.05, 1.15), az: -14, el: 10, dist: 10 }, lit: 'tank', scene: 'torricelli', look: {},
    fig: "Tangki yang mengosongkan air lewat sebuah lubang",
  },
];

// ---------- click a scene: what it breaks into ----------
const b4 = s => s.st4;
export const PLATES = {
  blocks: { text: `Setiap kubus terpecah menjadi delapan kubus yang lebih kecil. Setiap bagian memiliki seperdelapan massa dan seperdelapan volume, sehingga massa jenisnya sama. Massa jenis adalah sifat zatnya, bukan seberapa banyak yang kamu miliki.`,
    facts: () => M.MATERIALS.map(m => [`${m.name}: ${f(m.mass / 8, 3)} kg / 0.125 L`, `${m.rho} kg/m³`]) },
  feet: { text: `Kedua orang terangkat, meninggalkan bidang kontaknya di salju. Gaya totalnya sama, ${f(M.PERSON.W, 0)} N, untuk keduanya; sepatu salju menyebarkannya pada luas delapan kali lebih besar, sehingga setiap bidang kontak ditekan delapan kali lebih kecil.`,
    facts: () => [["berat W", `${f(M.PERSON.W, 0)} N`], ["sepatu: W / A", `${f(M.PERSON.W, 0)} / ${f(M.SHOE.A, 3)} = ${kPa(M.P_SHOE)}`], ["sepatu salju: W / A", `${f(M.PERSON.W, 0)} / ${f(M.SNOWSHOE.A, 2)} = ${kPa(M.P_SNOW, 2)}`], ['ratio', `${f(M.P_SHOE / M.P_SNOW, 0)}×`]] },
  diver: { text: `Kolom yang lebih gelap adalah air tepat di atas penyelam, selebar 1 m². Beratnya, yang tersebar pada 1 m² itu, adalah tekanan gauge ρgh. Tambahkan atmosfer di atasnya dan kamu mendapat tekanan mutlak. Panah dari bawah sedikit lebih panjang daripada dari atas: kaki penyelam lebih dalam daripada kepalanya.`,
    facts: s => { const d = M.diveDepth(s.clock); return [["kedalaman h", `${f(d, 2)} m`], ["berat kolom ρ(1 m²)h g", `${f(M.gauge(d) / 1000, 1)} kN`], ["tekanan gauge ρgh", kPa(M.gauge(d))], ["mutlak P₀ + ρgh", kPa(M.pAt(d))], ["dalam atmosfer", `${f(M.pAt(d) / M.P0, 2)} atm`]]; } },
  pascal: { text: `Tambahan tekanan dari dorongan itu sama pada setiap dinding dan kedua piston. Yang berbeda adalah luas tempat tekanan itu bekerja: enam belas kali lebih luas di bawah piston besar, sehingga gayanya enam belas kali lebih besar.`,
    facts: s => { const p = M.pascal(s.clock); return [["ΔP di mana-mana", kPa(M.PASCAL.dP, 2)], ["F₁ = ΔP·A₁", `${M.PASCAL.F1} N`], ["F₂ = ΔP·A₂", `${f(M.PASCAL.F2, 0)} N`], ["piston kecil turun d₁", `${f(p.d1 * 100, 1)} cm`], ["piston besar naik d₂", `${f(p.d2 * 100, 2)} cm`], ["usaha F₁d₁ = F₂d₂", `${f(M.PASCAL.F1 * p.d1, 2)} J`]]; } },
  cube: { text: `Panah pada setiap sisi diganti dengan total dorongan sisi itu, <i>P</i>·<i>A</i> di pusat sisi. Keempat sisi samping saling meniadakan berpasangan. Bawah dikurangi atas adalah gaya apung, sama dengan berat air yang dipindahkan kubus.`,
    facts: s => { const b = b4(s), A = M.BUOY.s ** 2, top = M.gaugeAtY(b.yb + M.BUOY.s, b.L) * A, bot = M.gaugeAtY(b.yb, b.L) * A;
      return [["ke atas pada bagian bawah", `${f(bot, 1)} N`], ["ke bawah pada bagian atas", `${f(top, 1)} N`], ["F_b = bawah − atas", `${f(bot - top, 1)} N`], ["ρ V_tercelup g", `${f(b.Fb, 1)} N`], ["tegangan tali T = W − F_b", `${f(b.T, 1)} N`], ["kenaikan permukaan air", `${f((b.L - M.BUOY.L0) * 1000, 1)} mm`]]; } },
  float: { text: `Setiap balok biru adalah air yang dipindahkan benda itu, yang diangkat keluar. Untuk benda yang mengapung, beratnya persis sama dengan berat benda. Bola baja memindahkan seluruh volumenya dan itu masih belum cukup.`,
    facts: () => [["kayu: W = F_b", `${f(M.WOOD.W, 0)} N`], ["es: W = F_b", `${f(M.ICE.W, 0)} N`], ["bola baja: W, F_b", `${f(M.BALL.W, 0)} N, ${f(M.BALL.Fb, 0)} N`], ["kapal: W = F_b", `${f(M.SHIP.W, 0)} N (${f(M.SHIP.m, 1)} kg baja)`]] },
  pipe: { text: `Kedua penampang bergeser keluar. Setiap detik ${f(M.FLOW.Q * 1000, 0)} L melewati keduanya: melalui ${f(M.FLOW.A1, 3)} m² dengan laju ${f(M.FLOW.v1, 1)} m/s, dan melalui ${f(M.FLOW.A2, 3)} m² dengan laju ${f(M.FLOW.v2, 1)} m/s.`,
    facts: s => { const A = M.PIPE1.area(s.slab6); return [['A₁v₁', `${f(M.FLOW.A1, 4)} × ${f(M.FLOW.v1, 1)} = ${f(M.FLOW.Q, 4)} m³/s`], ['A₂v₂', `${f(M.FLOW.A2, 4)} × ${f(M.FLOW.v2, 1)} = ${f(M.FLOW.Q, 4)} m³/s`], ["irisan gelap: A", `${f(A, 4)} m²`], ["lajunya Q/A", `${f(M.FLOW.Q / A, 2)} m/s`]]; } },
  bernoulli: { text: `Di belakang setiap titik terdapat energi per volumenya: tekanan (pucat), kinetik ½ρv² (biru), dan potensial ρgy (abu-abu). Bagian-bagian ini saling bertukar, tetapi tinggi tumpukannya selalu sama. Pertukaran yang sama mengangkat sayap: udara di atas permukaan lengkungnya bergerak lebih cepat, sehingga menekan lebih kecil dari atas daripada dari bawah.`,
    facts: () => Bp.map((p, k) => [`titik ${k + 1}: P + ½ρv² + ρgy`, `${f(p.P / 1000, 1)} + ${f(p.K / 1000, 1)} + ${f(p.U / 1000, 1)} = ${f((p.P + p.K + p.U) / 1000, 1)} kPa`]) },
  tank: { text: `Garis putus-putus adalah lintasan untuk laju saat ini. Tetesan yang ditampilkan 0.25 s setelah keluar memiliki kecepatan horizontal v yang sama dengan saat keluar (abu-abu, ke samping) dan telah mendapat g·t ke bawah (abu-abu, ke bawah).`,
    facts: s => { const h = s.h8, v = M.torricelli(h); return [['h', `${f(h)} m`], ["v = √(2gh)", `${f(v)} m/s`], ["½v² = gh", `${f(0.5 * v * v, 2)} = ${f(M.G * h, 2)} J/kg`], ["waktu jatuh", `${f(M.jetFlight, 3)} s`], ['range', `${f(M.jetRange(h))} m`]]; } },
};

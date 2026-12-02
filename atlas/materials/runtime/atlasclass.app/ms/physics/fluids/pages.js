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
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Tenaga per isi padu pada tiga titik: bahagian tekanan, kinetik dan keupayaan sentiasa menjumlahkan kepada jumlah yang sama">
    <line class="grid" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>${cols}
    <line class="trend" x1="${P.l}" x2="${W - P.r}" y1="${tot}" y2="${tot}"/><text class="lab" x="${W - P.r}" y="${tot - 6}" text-anchor="end">jumlah ${f(M.BERN.E / 1000, 0)} kPa</text>
    <text class="ax" x="${P.l - 6}" y="${sy(top) + 4}" text-anchor="end">${top}</text><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">kPa = kJ/m³: P (pucat) + ½ρv² (biru) + ρgy (kelabu)</text>
  </svg>`;
}

const at = (k, dx = 0, dy = 0.5, dz = 0) => [STATIONS[k] + dx, dy, dz];
const Bp = M.BERN.pts;

export const PAGES = [
  {
    kicker: "Bab 8", title: "Bendalir", sub: 'density',
    body: `
      <p class="lede"><b>Bendalir</b> ialah apa-apa yang mengalir: cecair atau gas. Molekulnya tidak terkunci pada tempatnya, jadi ia mengambil bentuk bekasnya. Kita memerihalkannya dengan <b>ketumpatan</b>, iaitu jisim per isi padu:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m}{V}`)}</div>
      <p>Lima kubus ini semuanya bersisi 10 cm, 1.0 L setiap satu: isi padu yang sama, jisim yang sangat berbeza, daripada ${f(M.MATERIALS[0].mass)} kg gabus hingga ${f(M.MATERIALS[4].mass)} kg besi. Pada graf jisim melawan isi padu, setiap bahan ialah garis lurus yang kecerunannya ialah ketumpatannya.</p>
      <p>Ketumpatan milik bahan, bukan objek: potong kubus separuh dan <i>m</i> serta <i>V</i> kedua-duanya menjadi separuh. <b>Bendalir unggul</b> tidak boleh dimampatkan (ketumpatannya tidak pernah berubah) dan mengalir tanpa geseran. Air hampir sama seperti itu.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3, xlabel: "isi padu (L)", ylabel: "jisim (kg): kecerunan = ρ", label: "Jisim melawan isi padu bagi lima bahan: garis lurus yang kecerunannya ialah ketumpatan", h: 150,
        series: M.MATERIALS.map(m => ({ pts: [[0, 0], [Math.min(1, 3 / m.mass), Math.min(m.mass, 3)]], tag: { cork: [0.78, 0.24, 'cork'], ice: [0.62, 0.95, "ais, air"], water: null, al: [0.66, 1.8, 'aluminium'], iron: [0.4, 2.3, 'iron'] }[m.key] })) })}</div>
      <p class="hintline">Klik kubus untuk memotong setiap satu kepada lapan.</p>`,
    cam: { target: at('density', 0, 0.06), az: -14, el: 16, dist: 3.4 }, lit: 'blocks', scene: 'density', look: {},
    fig: "Lima kubus 1 liter",
  },
  {
    kicker: '8.1', title: "Tekanan", sub: "daya yang tersebar pada suatu luas",
    body: `
      <p class="lede"><b>Tekanan</b> ialah daya yang menolak tegak lurus pada permukaan, per luas:</p>
      <div class="eq">${tex(String.raw`P = \frac{F_\perp}{A}`)}</div>
      <p>Ia ialah skalar, diukur dalam pascal: 1 Pa = 1 N/m². Orang yang sama berjisim ${M.PERSON.m} kg (${f(M.PERSON.W, 0)} N) berdiri di atas salji dua kali:</p>
      <table class="data">
        <tr><th></th><th>luas</th><th>tekanan</th></tr>
        <tr><td>kasut</td><td>${f(M.SHOE.A, 3)} m²</td><td>${kPa(M.P_SHOE)}</td></tr>
        <tr><td>kasut salji</td><td>${f(M.SNOWSHOE.A, 2)} m²</td><td>${kPa(M.P_SNOW, 2)}</td></tr>
      </table>
      <p>Luas lapan kali ganda, tekanan satu perlapan, jadi salji menahan. Paku bertindak sebaliknya: tolak kepalanya yang 1 cm² dengan ${M.NAIL.F} N dan hujungnya yang 0.5 mm² menekan kayu pada ${f(M.NAIL.F / M.NAIL.tip / 1e6, 0)} MPa.</p>
      <div class="charts">${chart({ x0: 0, x1: 0.5, y0: 0, y1: 30, xlabel: "luas sentuhan (m²)", ylabel: "P = W/A (kPa)", label: "Tekanan melawan luas sentuhan bagi berat yang sama: P menurun sebagai 1/A", h: 118,
        series: [{ pts: sample(A => Math.min(M.PERSON.W / A / 1000, 30), 0.0229, 0.5) }], marks: [[M.SHOE.A, M.P_SHOE / 1000, 'shoes'], [M.SNOWSHOE.A, M.P_SNOW / 1000, 'snowshoes', -40, -10]] })}</div>
      <p class="hintline">Anak panah: tolakan pada salji, satu bagi setiap 125 cm², ${f(SC.shoeP * 1e5, 1)} cm per kPa. Klik untuk mengangkat orang itu.</p>`,
    cam: { target: at('pressure', 0, 0.9), az: -18, el: 12, dist: 10.5 }, lit: 'feet', scene: 'pressure', look: {},
    fig: "Berat sama, luas lebih besar",
  },
  {
    kicker: '8.2', title: "Tekanan dan kedalaman", sub: "berat air di atas",
    body: `
      <p class="lede">Di bawah air, tekanan datang daripada berat air di atas. Lajur setinggi <i>h</i> dan luas <i>A</i> berberat ρ<i>Ah g</i>, jadi ia menambah ρ<i>gh</i> kepada tekanan di atas:</p>
      <div class="eq">${tex(String.raw`P = P_0 + \rho g h`)}</div>
      <p><i>P</i><sub>0</sub> = ${kPa(M.P0)} ialah atmosfera yang menekan permukaan. <i>P</i> ialah tekanan <b>mutlak</b>; ρ<i>gh</i> sahaja ialah tekanan <b>tolok</b>, bahagian di atas tekanan atmosfera. Setiap ${f(M.P0 / (M.RHO * M.G), 1)} m air menambah kira-kira satu atmosfera lagi: pada 10 m penyelam merasai ${kPa(M.pAt(10), 0)}.</p>
      <p>Pada satu kedalaman, tekanan sama dalam semua arah, apa pun bentuk air di sekelilingnya.</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 240, xlabel: "kedalaman h (m)", ylabel: "tekanan (kPa)", cursors: ['depth', 'gauge'], label: "Tekanan mutlak dan tolok melawan kedalaman: garis lurus selari", h: 150,
        series: [{ pts: [[0, M.P0 / 1000], [12, M.pAt(12) / 1000]], tag: [7.4, M.pAt(7.4) / 1000 + 4, 'absolute'] }, { cls: 'trend', pts: [[0, 0], [12, M.gauge(12) / 1000]], tag: [8.6, M.gauge(8.6) / 1000 - 32, "tekanan tolok ρgh"] }] })}</div>
      <p class="hintline">Anak panah ${f(SC.lakeP * 1e5, 1)} cm per kPa. Klik penyelam untuk melihat lajur air di atasnya.</p>`,
    cam: { target: at('depth', 0.2, 6.4), az: -12, el: 6, dist: 44 }, lit: 'diver', scene: 'depth', look: {},
    fig: "Seorang penyelam, 1 m hingga 10 m ke bawah",
  },
  {
    kicker: '8.3', title: "Prinsip Pascal", sub: "tolakan yang dirasai di semua tempat",
    body: `      <p class="lede">Tolak cecair yang terkurung dalam bekas dan tekanan tambahan sampai ke setiap bahagiannya, dan setiap dinding, tanpa berkurang. Itulah <b>prinsip Pascal</b>.</p>
      <p>Tolakan ${M.PASCAL.F1} N pada omboh kecil menambah ${tex.inline(String.raw`\Delta P = \frac{F_1}{A_1}`)} = ${kPa(M.PASCAL.dP, 2)} di mana-mana. Di bawah omboh besar, yang luasnya ${f(M.PASCAL.A2 / M.PASCAL.A1, 0)} kali ganda, Δ<i>P</i> yang sama memberikan ${f(M.PASCAL.F2, 0)} N, cukup untuk menahan ${f(M.PASCAL.load, 1)} kg:</p>
      <div class="eq">${tex(String.raw`\frac{F_1}{A_1} = \frac{F_2}{A_2}`)}</div>
      <p>Tiada yang percuma. Air tidak boleh dimampatkan, jadi isi padu yang ditolak ke bawah di sebelah kiri naik di sebelah kanan: <i>A</i><sub>1</sub><i>d</i><sub>1</sub> = <i>A</i><sub>2</sub><i>d</i><sub>2</sub>. Omboh besar bergerak ${f(M.PASCAL.A2 / M.PASCAL.A1, 0)} kali kurang, maka kerja masuk sama dengan kerja keluar, <i>F</i><sub>1</sub><i>d</i><sub>1</sub> = <i>F</i><sub>2</sub><i>d</i><sub>2</sub>.</p>
      <table class="data">
        <tr><th></th><th>luas</th><th>daya</th><th>bergerak</th></tr>
        <tr><td>omboh kecil</td><td>${f(M.PASCAL.A1 * 1e4, 0)} cm²</td><td>${M.PASCAL.F1} N</td><td>${f(M.PASCAL.stroke * 100, 0)} cm</td></tr>
        <tr><td>omboh besar</td><td>${f(M.PASCAL.A2 * 1e4, 0)} cm²</td><td>${f(M.PASCAL.F2, 0)} N</td><td>${f(M.PASCAL.stroke * 100 * M.PASCAL.A1 / M.PASCAL.A2, 0)} cm</td></tr>
      </table>
      <p class="hintline">Setiap anak panah kecil ialah Δ<i>P</i> pada satu tompok ${f(M.PASCAL.A1 * 1e4, 0)} cm²: satu di bawah omboh kecil, enam belas di bawah omboh besar. Klik untuk melihat Δ<i>P</i> pada setiap dinding.</p>`,
    cam: { target: at('pascal', -0.15, 0.8), az: -18, el: 14, dist: 7.2 }, lit: 'pascal', scene: 'pascal', look: {},
    fig: "ΔP sama, luas enam belas kali ganda",
  },
  {
    kicker: '8.4', title: "Keapungan", sub: "Prinsip Archimedes",
    body: `
      <p class="lede">Air menolak setiap permukaan objek yang tenggelam, dan tolakannya lebih kuat di bahagian yang lebih dalam. Tolakan sisi saling membatalkan; tolakan ke atas pada permukaan bawah mengatasi tolakan ke bawah pada permukaan atas. Bezanya ialah <b>daya apungan</b>.</p>
      <p>Bagi sebuah kubus bersisi <i>s</i>: (<i>P</i><sub>bawah</sub> − <i>P</i><sub>atas</sub>)<i>s</i>² = ρ<i>gs</i>·<i>s</i>² = ρ<i>Vg</i>, iaitu berat air yang ditolaknya ke tepi:</p>
      <div class="eq">${tex(String.raw`F_b = \rho_\text{fluid} V_\text{displaced}\, g`)}</div>
      <p>Daya ini bertambah apabila kubus masuk ke dalam air, kemudian kekal pada ${f(M.BUOY.Fb, 0)} N tidak kira sedalam mana. Tali menanggung bakinya, iaitu <b>berat ketara</b> <i>T</i> = <i>W</i> − <i>F</i><sub>b</sub> = ${f(M.BUOY.W - M.BUOY.Fb, 0)} N dan bukannya ${f(M.BUOY.W, 0)} N.</p>
      <div class="charts">${chart({ x0: -0.35, x1: 0.75, y0: 0, y1: 900, xlabel: "kedalaman muka bawah (m)", ylabel: "daya (N)", cursors: ['fb', 'T'], label: "Daya apungan dan tegangan tali melawan kedalaman kubus", h: 140, xlabels: ['−0.35', '0.75'],
        series: [{ pts: sample(d => M.buoy(M.BUOY.L0 - d).Fb, -0.35, 0.75), tag: [0.45, M.BUOY.Fb + 10, 'F_b'] }, { pts: sample(d => M.buoy(M.BUOY.L0 - d).T, -0.35, 0.75), tag: [0.45, M.BUOY.W - M.BUOY.Fb + 10, "T = W − F_b"] }, { cls: 'trend', pts: [[-0.35, M.BUOY.W], [0.75, M.BUOY.W]], tag: [0.6, M.BUOY.W + 10, 'W'] }] })}</div>
      <p class="hintline">Tekanan tolok, ${f(SC.buoyP * 1e5, 1)} cm setiap kPa; daya ${f(SC.buoyF * 1000, 1)} mm setiap N. Klik untuk melihat jumlah tolakan pada setiap permukaan.</p>`,
    cam: { target: at('buoy', 0, 0.95), az: -20, el: 8, dist: 6.8 }, lit: 'cube', scene: 'buoy', look: {},
    fig: `Kubus aluminium ${f(M.BUOY.s * 100, 0)} cm pada seutas tali`,
  },
  {
    kicker: '8.5', title: "Terapung atau tenggelam", sub: "bandingkan ketumpatan",
    body: `
      <p class="lede">Jika ketumpatan sesuatu objek kurang daripada air, objek itu hanya tenggelam sehingga berat air yang disesarkannya sama dengan beratnya sendiri: ρ<sub>bendalir</sub><i>V</i><sub>bawah</sub><i>g</i> = ρ<sub>objek</sub><i>Vg</i>, maka</p>
      <div class="eq">${tex(String.raw`\frac{V_\text{under}}{V} = \frac{\rho_\text{obj}}{\rho_\text{fluid}}`)}</div>
      <table class="data">
        <tr><th></th><th>ρ (kg/m³)</th><th>keputusan</th></tr>
        <tr><td>bongkah kayu</td><td>${M.WOOD.rho}</td><td>terapung, ${f(100 * M.WOOD.draft / M.WOOD.s, 0)}% di bawah</td></tr>
        <tr><td>ais</td><td>${M.ICE.rho}</td><td>terapung, ${f(100 * M.ICE.draft / M.ICE.s, 1)}% di bawah</td></tr>
        <tr><td>bola keluli</td><td>${M.BALL.rho}</td><td>tenggelam</td></tr>
        <tr><td>kapal keluli, purata</td><td>${f(M.SHIP.avg, 0)}</td><td>terapung, ${f(M.SHIP.draft * 100, 1)} cm dalam</td></tr>
      </table>
      <p>Gunung ais dalam air laut berada ${f(100 * M.fractionUnder(917, M.RHO_SEA), 0)}% di bawah permukaan. <i>F</i><sub>b</sub> = ${f(M.BALL.Fb, 0)} N pada bola tidak dapat menandingi ${f(M.BALL.W, 0)} N beratnya; lantai menolak bakinya ke atas. Kapal ialah keluli yang dibentuk untuk memerangkap udara.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.5, y0: 0, y1: 1.15, xlabel: "ρ_objek / ρ_air", ylabel: "pecahan di bawah air", label: "Pecahan tenggelam melawan nisbah ketumpatan: sama dengannya, sehingga 1, apabila objek tenggelam", h: 104, ylabels: ['', '0'],
        series: [{ pts: [[0, 0], [1, 1], [1.5, 1]], tag: [1.02, 1.0, "tenggelam →"] }], marks: [[M.SHIP.avg / 1000, M.SHIP.avg / 1000, 'ship'], [0.6, 0.6, 'wood'], [0.917, 0.917, 'ice', -26, -8]] })}</div>
      <p class="hintline">Daya ${f(SC.floatF * 1000, 1)} mm setiap N. Klik untuk mengangkat keluar air yang disesarkan.</p>`,
    cam: { target: at('float', 0.15, 0.55), az: -10, el: 9, dist: 12.5 }, lit: 'float', scene: 'float', look: {},
    fig: "Kayu, ais, bola keluli, kapal keluli",
  },
  {
    kicker: '8.6', title: "Keselanjutan", sub: "apa yang masuk akan keluar",
    body: `
      <p class="lede">Air tidak boleh dimampatkan dan paip tidak bocor, jadi setiap saat isi padu yang sama melalui setiap keratan rentas. Itulah <b>kadar alir isi padu</b>, <i>Q</i> = <i>Av</i>:</p>
      <div class="eq">${tex(String.raw`A_1 v_1 = A_2 v_2`)}</div>
      <p>Paip mengecil kepada separuh jejari, satu perempat luas, maka air memecut empat kali ganda: daripada ${f(M.FLOW.v1, 1)} m/s kepada ${f(M.FLOW.v2, 1)} m/s. <i>Q</i> = ${f(M.FLOW.Q * 1000, 0)} L/s di mana-mana.</p>
      <p>Ikuti hirisan air yang gelap: di bahagian lebar ia pendek dan gemuk; di bahagian sempit isi padu yang sama menjadi panjang dan nipis. Ibu jari di hujung hos melakukan perkara yang sama.</p>
      <div class="charts">${chart({ x0: 0, x1: 0.3, y0: 0, y1: 3, xlabel: "luas keratan rentas A (m²)", ylabel: "laju v = Q/A (m/s)", cursors: ['flow'], label: "Laju melawan luas keratan rentas: v berkurang sebagai 1/A", h: 150,
        series: [{ pts: sample(A => Math.min(M.FLOW.Q / A, 3), M.FLOW.Q / 3, 0.3) }], marks: [[M.FLOW.A1, M.FLOW.v1, 'A₁', -6, -10], [M.FLOW.A2, M.FLOW.v2, 'A₂']] })}</div>
      <p class="hintline">Halaju ${f(SC.flowV * 100, 0)} cm setiap m/s. Klik paip untuk menarik keluar dua keratan rentasnya.</p>`,
    cam: { target: at('continuity', 0, PY6 + 0.1), az: -12, el: 14, dist: 14 }, lit: 'pipe', scene: 'continuity', look: {},
    fig: "Suku luas, empat kali ganda laju",
  },
  {
    kicker: '8.7', title: "Bernoulli", sub: "keabadian tenaga bagi bendalir",
    body: `
      <p class="lede">Ikuti sedikit air di sepanjang paip. Di tempat ia memecut, sesuatu mesti menolaknya ke hadapan: tekanan di belakangnya mesti lebih tinggi daripada di hadapan. Jadi <b>aliran laju bermakna tekanan rendah</b>.</p>
      <p>Tenaga per isi padu adalah terabadi di sepanjang aliran (bendalir unggul, aliran mantap):</p>
      <div class="eq">${tex(String.raw`P + \tfrac12\rho v^2 + \rho g y = \text{constant}`)}</div>
      <table class="data">
        <tr><th></th><th><i>v</i></th><th><i>y</i></th><th><i>P</i> (tolok)</th></tr>
        ${Bp.map((p, k) => `<tr><td>${k + 1} ${["lebar, rendah", "sempit, rendah", "lebar, tinggi"][k]}</td><td>${f(p.v, 1)} m/s</td><td>${f(p.y, 1)} m</td><td>${kPa(p.P)}</td></tr>`).join('')}
      </table>
      <div class="charts">${bernBars()}</div>
      <p class="hintline">Separuh laju. Tekanan ${f(SC.bernP * 1e5, 1)} cm setiap kPa. Klik untuk menegakkan bar di sebelah paip.</p>`,
    cam: { target: at('bernoulli', 0.8, PY7 + 0.6), az: -12, el: 10, dist: 24.5 }, lit: 'bernoulli', scene: 'bernoulli', look: {},
    fig: "Laju di tempat sempit, perlahan di tempat tinggi",
  },
  {
    kicker: '8.8', title: "Hukum Torricelli", sub: "pancutan dari satu lubang",
    body: `
      <p class="lede">Air keluar daripada lubang sedalam <i>h</i> di bawah permukaan. Gunakan Bernoulli dari permukaan terbuka (atmosfera, hampir pegun) ke pancutan (atmosfera semula): sebutan tekanan terbatal, tinggal ρ<i>gh</i> = ½ρ<i>v</i>², maka</p>
      <div class="eq">${tex(String.raw`v = \sqrt{2gh}`)}</div>
      <p>Lajunya sama dengan setitik air yang jatuh bebas sejauh <i>h</i>. Di sini <i>h</i> bermula pada ${f(M.TANK.h0, 1)} m, maka <i>v</i> = ${f(M.torricelli(M.TANK.h0))} m/s. Apabila tangki surut, <i>h</i> dan <i>v</i> berkurang bersama.</p>
      <p>Setelah keluar, setiap titisan ialah satu projektil: <i>v</i> mendatar, jatuh ${f(M.TANK.yh, 2)} m dalam ${f(M.jetFlight, 3)} s. Julatnya ialah ${tex.inline(String.raw`vt = 2\sqrt{h\,y_\text{hole}}`)}, ${f(M.jetRange(M.TANK.h0))} m apabila penuh.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 5, xlabel: "ketinggian air di atas lubang h (m)", ylabel: "laju pancutan v (m/s)", cursors: ['tank'], label: "Laju pancutan melawan ketinggian air: punca kuasa dua 2gh", h: 150,
        series: [{ pts: sample(h => M.torricelli(h), 0, 1.2) }] })}</div>
      <p class="hintline">Halaju ${f(SC.jetV * 100, 0)} cm setiap m/s. Klik tangki untuk memecahkan halaju titisan.</p>`,
    cam: { target: at('torricelli', -0.05, 1.15), az: -14, el: 10, dist: 10 }, lit: 'tank', scene: 'torricelli', look: {},
    fig: "Tangki yang mengalir keluar melalui lubang",
  },
];

// ---------- click a scene: what it breaks into ----------
const b4 = s => s.st4;
export const PLATES = {
  blocks: { text: `Setiap kubus terpecah kepada lapan kubus yang lebih kecil. Setiap bahagian mempunyai satu perlapan jisim dan satu perlapan isi padu, jadi ketumpatannya sama. Ketumpatan ialah sifat bahan, bukan bergantung pada kuantitinya.`,
    facts: () => M.MATERIALS.map(m => [`${m.name}: ${f(m.mass / 8, 3)} kg / 0.125 L`, `${m.rho} kg/m³`]) },
  feet: { text: `Orang-orang itu diangkat pergi, meninggalkan tompok sentuhan mereka pada salji. Jumlah dayanya sama, iaitu ${f(M.PERSON.W, 0)} N, untuk kedua-duanya; kasut salji menyebarkannya ke atas luas lapan kali ganda, jadi setiap tompok ditolak lapan kali kurang kuat.`,
    facts: () => [["berat W", `${f(M.PERSON.W, 0)} N`], ["kasut: W / A", `${f(M.PERSON.W, 0)} / ${f(M.SHOE.A, 3)} = ${kPa(M.P_SHOE)}`], ["kasut salji: W / A", `${f(M.PERSON.W, 0)} / ${f(M.SNOWSHOE.A, 2)} = ${kPa(M.P_SNOW, 2)}`], ['ratio', `${f(M.P_SHOE / M.P_SNOW, 0)}×`]] },
  diver: { text: `Lajur yang lebih gelap ialah air tepat di atas penyelam, selebar 1 m². Beratnya, yang tersebar pada 1 m² itu, ialah tekanan tolok ρgh. Tambah atmosfera di atasnya dan anda mendapat tekanan mutlak. Anak panah dari bawah sedikit lebih panjang daripada dari atas: kaki penyelam lebih dalam daripada kepala.`,
    facts: s => { const d = M.diveDepth(s.clock); return [["kedalaman h", `${f(d, 2)} m`], ["berat turus ρ(1 m²)h g", `${f(M.gauge(d) / 1000, 1)} kN`], ["tekanan tolok ρgh", kPa(M.gauge(d))], ["mutlak P₀ + ρgh", kPa(M.pAt(d))], ["dalam atmosfera", `${f(M.pAt(d) / M.P0, 2)} atm`]]; } },
  pascal: { text: `Tekanan tambahan daripada tolakan itu sama pada setiap dinding dan kedua-dua omboh. Yang berbeza ialah luas tempat ia bertindak: enam belas kali ganda luas di bawah omboh besar, jadi enam belas kali ganda daya.`,
    facts: s => { const p = M.pascal(s.clock); return [["ΔP di mana-mana", kPa(M.PASCAL.dP, 2)], ["F₁ = ΔP·A₁", `${M.PASCAL.F1} N`], ["F₂ = ΔP·A₂", `${f(M.PASCAL.F2, 0)} N`], ["omboh kecil ke bawah d₁", `${f(p.d1 * 100, 1)} cm`], ["omboh besar ke atas d₂", `${f(p.d2 * 100, 2)} cm`], ["kerja F₁d₁ = F₂d₂", `${f(M.PASCAL.F1 * p.d1, 2)} J`]]; } },
  cube: { text: `Anak panah pada setiap permukaan digantikan dengan jumlah tolakan permukaan itu, <i>P</i>·<i>A</i> pada pusat permukaan. Keempat-empat sisi saling membatalkan secara berpasangan. Bawah tolak atas ialah daya apungan, sama dengan berat air yang ditolak ke tepi oleh kubus.`,
    facts: s => { const b = b4(s), A = M.BUOY.s ** 2, top = M.gaugeAtY(b.yb + M.BUOY.s, b.L) * A, bot = M.gaugeAtY(b.yb, b.L) * A;
      return [["ke atas pada bahagian bawah", `${f(bot, 1)} N`], ["ke bawah pada bahagian atas", `${f(top, 1)} N`], ["F_b = bawah − atas", `${f(bot - top, 1)} N`], ["ρ V_tenggelam g", `${f(b.Fb, 1)} N`], ["tegangan T = W − F_b", `${f(b.T, 1)} N`], ["kenaikan aras air", `${f((b.L - M.BUOY.L0) * 1000, 1)} mm`]]; } },
  float: { text: `Setiap blok biru ialah air yang disesarkan oleh objek itu, yang diangkat keluar. Bagi objek yang terapung, beratnya tepat sama dengan berat objek. Bola keluli menyesarkan keseluruhan isi padunya dan itu masih tidak mencukupi.`,
    facts: () => [["kayu: W = F_b", `${f(M.WOOD.W, 0)} N`], ["ais: W = F_b", `${f(M.ICE.W, 0)} N`], ["bola keluli: W, F_b", `${f(M.BALL.W, 0)} N, ${f(M.BALL.Fb, 0)} N`], ["kapal: W = F_b", `${f(M.SHIP.W, 0)} N (${f(M.SHIP.m, 1)} kg keluli)`]] },
  pipe: { text: `Kedua-dua keratan rentas ditarik keluar. Setiap saat ${f(M.FLOW.Q * 1000, 0)} L melalui kedua-duanya: melalui ${f(M.FLOW.A1, 3)} m² pada ${f(M.FLOW.v1, 1)} m/s, dan melalui ${f(M.FLOW.A2, 3)} m² pada ${f(M.FLOW.v2, 1)} m/s.`,
    facts: s => { const A = M.PIPE1.area(s.slab6); return [['A₁v₁', `${f(M.FLOW.A1, 4)} × ${f(M.FLOW.v1, 1)} = ${f(M.FLOW.Q, 4)} m³/s`], ['A₂v₂', `${f(M.FLOW.A2, 4)} × ${f(M.FLOW.v2, 1)} = ${f(M.FLOW.Q, 4)} m³/s`], ["kepingan gelap: A", `${f(A, 4)} m²`], ["lajunya Q/A", `${f(M.FLOW.Q / A, 2)} m/s`]]; } },
  bernoulli: { text: `Di belakang setiap titik berdiri tenaga per isi padunya: tekanan (pucat), tenaga kinetik ½ρv² (biru) dan tenaga keupayaan ρgy (kelabu). Bahagian-bahagian ini saling bertukar tetapi timbunannya sentiasa sama tinggi. Pertukaran yang sama mengangkat sayap: udara di atas permukaan melengkungnya bergerak lebih laju, jadi menekan lebih kurang dari atas berbanding dari bawah.`,
    facts: () => Bp.map((p, k) => [`titik ${k + 1}: P + ½ρv² + ρgy`, `${f(p.P / 1000, 1)} + ${f(p.K / 1000, 1)} + ${f(p.U / 1000, 1)} = ${f((p.P + p.K + p.U) / 1000, 1)} kPa`]) },
  tank: { text: `Garis putus-putus ialah lintasan untuk laju semasa. Titisan yang ditunjukkan 0.25 s selepas keluar mempunyai laju mengufuk v yang sama seperti ketika keluar (kelabu, mendatar) dan telah memperoleh g·t ke bawah (kelabu, ke bawah).`,
    facts: s => { const h = s.h8, v = M.torricelli(h); return [['h', `${f(h)} m`], ["v = √(2gh)", `${f(v)} m/s`], ["½v² = gh", `${f(0.5 * v * v, 2)} = ${f(M.G * h, 2)} J/kg`], ["masa jatuh", `${f(M.jetFlight, 3)} s`], ['range', `${f(M.jetRange(h))} m`]]; } },
};

// Chapter 6, page by page (after the AP Physics 1 organizer, Unit 7). Text and charts on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, P_SCALE, PAPER, TQ_ARC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const deg = r => (r / M.DEG).toFixed(0);

// ---------- small SVG charts for the left page, with live cursors ----------
const W = 420, P = { l: 44, r: 14, t: 16, b: 30 };
export const CURSORS = {};       // key → (x, y) → [cx, cy]
export const LIVE = {};          // key → (t) → path d, for a series that is redrawn every frame
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, h = 170, ylabels, xlabels }) {
  const H = h;
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  for (const c of cursors) CURSORS[c] = (x, y) => [sx(x), sy(y)];
  const toD = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('');
  for (const s of series) if (s.live) { LIVE[s.live] = t => toD(s.fn(t)); s.pts = s.fn(0); }
  const paths = series.map(s => `<path class="${s.cls || 'curve'}"${s.live ? ` data-live="${s.live}"` : ''} d="${toD(s.pts)}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const [yt, yb] = ylabels || [y1, y0], [xl, xr] = xlabels || [x0, x1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${yt}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${yb}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${xl}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${xr}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
const sample = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
const T2 = 2 * M.T0;

const at = (k, dx = 0, dy = 0.35) => [STATIONS[k] + dx, dy, 0];

export const PAGES = [
  {
    kicker: "Bab 6", title: "Osilasi", sub: "bolak-balik, dan kembali lagi",
    body: `
      <p class="lede"><b>Osilasi</b> adalah gerak bolak-balik di sekitar posisi <b>setimbang</b>. Gerak itu disebut <b>gerak harmonik sederhana</b> (GHS) bila <b>gaya pemulih</b> menariknya kembali ke posisi setimbang sebanding dengan simpangannya. Maka periodenya tidak pernah berubah.</p>
      <table class="data">
        <tr><td>amplitudo <i>A</i>: jarak terjauh dari posisi setimbang</td><td>${f(M.A)} m</td></tr>
        <tr><td>periode <i>T</i>: waktu untuk satu siklus penuh</td><td>${f(M.T0, 3)} s</td></tr>
        <tr><td>frekuensi ${tex.inline(String.raw`f = \frac{1}{T}`)}: jumlah siklus per detik</td><td>${f(M.F0, 3)} Hz</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -M.A, y1: M.A, ylabels: ['+A', '−A'], xlabel: 'time', ylabel: "posisi x", cursors: ['x0'], label: "Posisi terhadap waktu: fungsi kosinus", h: 140,
        series: [{ pts: sample(u => M.spring(u * T2).x, 0, 1) }], marks: [[0.5, M.A, 'T', -3, 16]] })}</div>
      <p class="hintline">Garis-garis luar adalah gambar stroboskopik pada selang waktu yang sama: rapat di ujung-ujung, tempat balok bergerak lambat. Klik balok untuk melihat v dan a.</p>`,
    cam: { target: at('spring', -0.25, 0.3), az: -20, el: 20, dist: 7.6 }, lit: 'spring', scene: 'spring', look: {},
    fig: "Balok pada pegas, lantai licin",
  },
  {
    kicker: '6.1', title: "hukum Hooke", sub: "gaya pemulih",
    body: `
      <p class="lede">Tarik atau tekan sebuah pegas, maka pegas mendorong balik sebanding dengan seberapa jauh ujungnya bergeser:</p>
      <div class="eq">${tex(String.raw`F_s = -k\Delta x`)}</div>
      <p><i>k</i> = ${M.K} N/m adalah <b>konstanta pegas</b>, yaitu kekakuannya. Tanda minus berarti gaya selalu <b>berlawanan arah</b> dengan simpangan. Gaya berat dan gaya normal saling meniadakan, sehingga <i>F</i><sub>s</sub> adalah gaya total dan ${tex.inline(String.raw`a = -\frac{k}{m}x`)} (merah).</p>
      <table class="data">
        <tr><th>posisi</th><th>gaya, percepatan</th><th>laju</th></tr>
        <tr><td>${tex.inline(String.raw`x = \pm A`)}</td><td>${f(M.FMAX, 1)} N, ${f(M.AMAX, 1)} m/s²: maks</td><td>0</td></tr>
        <tr><td>${tex.inline(String.raw`x = 0`)}</td><td>0</td><td>${f(M.VMAX, 1)} m/s: maks</td></tr>
      </table>
      <div class="charts">${chart({ x0: -M.A, x1: M.A, y0: -M.FMAX, y1: M.FMAX, xlabel: "simpangan x (m)", ylabel: "F (N)", cursors: ["Fx"], label: "Gaya pegas terhadap simpangan: garis lurus dengan kemiringan −k", h: 130,
        series: [{ pts: [[-M.A, M.FMAX], [M.A, -M.FMAX]], tag: [0.12, -2.4, "gradien −k"] }] })}</div>
      <p class="hintline">Klik balok untuk melihat diagram gaya benda bebasnya.</p>`,
    cam: { target: at('hooke', -0.2, 0.3), az: -16, el: 14, dist: 7.8 }, lit: 'hooke', scene: 'hooke', look: {},
    fig: "Gaya selalu menuju x = 0",
  },
  {
    kicker: '6.2', title: "x, v, dan a", sub: "fungsi kosinus dan gradiennya",
    body: `
      <p class="lede">Sehelai kertas bergeser keluar dari bawah balok, sehingga balok menggambar posisinya sendiri terhadap waktu: sebuah kosinus.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`x = A\cos 2\pi ft`)}</td><td>±<i>A</i> di kedua ujung</td></tr>
        <tr><td>${tex.inline(String.raw`v = -2\pi fA\sin 2\pi ft`)}</td><td>maks ${f(M.VMAX)} m/s di <i>x</i> = 0</td></tr>
        <tr><td>${tex.inline(String.raw`a = -4\pi^2 f^2 A\cos 2\pi ft`)}</td><td>maks ${f(M.AMAX)} m/s² di ±<i>A</i></td></tr>
      </table>
      <p>Setiap grafik adalah kemiringan grafik di atasnya: cos → −sin → −cos. Dan <i>a</i> adalah <i>x</i> yang dibalik dan diskalakan.</p>
      <div class="charts">
        ${chart({ x0: 0, x1: 1, xlabels: ['', ''], y0: -1, y1: 1, ylabels: ['+A', '−A'], xlabel: '', ylabel: 'x', cursors: ['tx'], label: "Posisi: kosinus", h: 78, series: [{ pts: sample(u => Math.cos(2 * Math.PI * 2 * u), 0, 1) }] })}
        ${chart({ x0: 0, x1: 1, xlabels: ['', ''], y0: -1, y1: 1, ylabels: ['+max', '−max'], xlabel: '', ylabel: 'v', cursors: ['tv'], label: "Kecepatan: negatif sinus", h: 78, series: [{ pts: sample(u => -Math.sin(2 * Math.PI * 2 * u), 0, 1) }] })}
        ${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -1, y1: 1, ylabels: ['+max', '−max'], xlabel: 'time', ylabel: 'a', cursors: ['ta'], label: "Percepatan: negatif kosinus", h: 88, series: [{ pts: sample(u => -Math.cos(2 * Math.PI * 2 * u), 0, 1) }] })}
      </div>
      <p class="hintline">Klik jejaknya untuk melihat kemiringan di ujung pena: kecepatan.</p>`,
    cam: { target: [STATIONS.trace - 0.1, 0, 1.45], az: -10, el: 52, dist: 11 }, lit: 'trace', scene: 'trace', look: {},
    fig: "Balok menggambar x terhadap t",
  },
  {
    kicker: '6.3', title: "Energi", sub: "saling bertukar, tidak pernah hilang",
    body: `
      <p class="lede">Tanpa gesekan, totalnya tetap. Energi hanya berpindah antara gerak balok dan pegas:</p>
      <div class="eq">${tex(String.raw`\tfrac12 kA^2 = \tfrac12 mv^2 + \tfrac12 kx^2`)}</div>
      <p>Di ±<i>A</i> semuanya ada di pegas, ${tex.inline(String.raw`\tfrac12 kA^2 = ${f(M.E)}\ \text{J}`)}. Di <i>x</i> = 0 semuanya energi kinetik, sehingga ${tex.inline(String.raw`\tfrac12 mv_\text{max}^2 = \tfrac12 kA^2`)} dan ${tex.inline(String.raw`v_\text{max} = \sqrt{\frac{k}{m}}\cdot A = ${f(M.VMAX)}\ \text{m/s}`)}. Bagiannya sama besar di ${tex.inline(String.raw`x = \frac{A\sqrt2}{2} = ${f(M.X_HALF, 3)}\ \text{m}`)}, bukan di tengah-tengah.</p>
      <div class="charts">${chart({ x0: -M.A, x1: M.A, y0: 0, y1: M.E, xlabel: "posisi x (m)", ylabel: "energi (J)", cursors: ['U', 'K'], label: "Energi kinetik dan energi pegas terhadap posisi", h: 140,
        series: [{ pts: sample(x => 0.5 * M.K * x * x, -M.A, M.A), tag: [0.27, 0.32, 'U'] }, { pts: sample(x => M.E - 0.5 * M.K * x * x, -M.A, M.A), tag: [-0.06, 1.72, 'K'] }],
        marks: [[M.X_HALF, M.E / 2, "K = U", 8, 4]] })}</div>
      <p>Energi pegas adalah usaha untuk meregangkannya: luas segitiga di bawah <i>F</i> = <i>kx</i>, ${tex.inline(String.raw`\tfrac12(kx)x`)}.</p>
      <p class="hintline">Klik untuk mengangkat bagian kinetik dari tumpukan.</p>`,
    cam: { target: at('energy', 0.95, 0.6), az: -10, el: 14, dist: 12 }, lit: 'energy', scene: 'energy', look: {},
    fig: "Energi kinetik dan energi pegas",
  },
  {
    kicker: '6.4', title: "Pegas tergantung", sub: "gravitasi menggeser titik tengah, bukan iramanya",
    body: `
      <p class="lede">Gantung balok yang sama pada pegas yang sama. Pegas melorot sampai menahan beratnya, <i>kd</i> = <i>mg</i>:</p>
      <div class="eq">${tex(String.raw`d = \frac{mg}{k} = ${f(M.D, 3)}\ \text{m}`)}</div>
      <p>Itulah kesetimbangan yang baru. Ukur <i>y</i> dari sana dan gravitasi hilang: <i>k</i>(<i>d</i> − <i>y</i>) − <i>mg</i> = −<i>ky</i>. Hukum Hooke lagi, jadi balok bergerak naik turun dengan periode yang sama seperti di lantai, ${f(M.T0, 3)} s.</p>
      <table class="data">
        <tr><th>posisi</th><th>pegas</th><th>berat</th><th>total (merah)</th></tr>
        <tr><td>atas</td><td>${f(M.K * (M.D - M.HANG.A))} N</td><td>${f(M.WEIGHT)} N</td><td>${f(M.K * M.HANG.A)} N ↓</td></tr>
        <tr><td>kesetimbangan</td><td>${f(M.WEIGHT)} N</td><td>${f(M.WEIGHT)} N</td><td>0</td></tr>
        <tr><td>bawah</td><td>${f(M.K * (M.D + M.HANG.A))} N</td><td>${f(M.WEIGHT)} N</td><td>${f(M.K * M.HANG.A)} N ↑</td></tr>
      </table>
      <p class="hintline">Klik balok untuk melihat diagram gaya benda bebasnya.</p>`,
    cam: { target: at('hang', 0.1, 1.9), az: -14, el: 6, dist: 9 }, lit: 'hang', scene: 'hang', look: {},
    fig: "Balok pada pegas vertikal",
  },
  {
    kicker: '6.5', title: "Bandul", sub: "GHS, jika ayunannya kecil",
    body: `
      <p class="lede">Tali menarik searah dirinya, sehingga hanya gravitasi yang menarik bandul kembali sepanjang busurnya:</p>
      <div class="eq">${tex(String.raw`F = -mg\sin\theta`)}</div>
      <p>Tidak persis sebanding dengan θ. Tetapi di bawah sekitar 10°, sin θ ≈ θ (dalam radian), sehingga <i>F</i> ≈ −<i>mg</i>θ dan geraknya GHS dengan</p>
      <div class="eq">${tex(String.raw`T = 2\pi\sqrt{\frac{L}{g}} = ${f(M.P_T, 3)}\ \text{s}`)}</div>
      <p>Pada ±${deg(M.PEND.th0)}°, periode sebenarnya hanya ${f(100 * (M.periodExact(M.PEND.L, M.PEND.th0) / M.P_T - 1), 2)}% lebih panjang. Di titik terendah tidak ada gaya pemulih dan bandul paling cepat: ${tex.inline(String.raw`\tfrac12 mv^2 = mg\Delta y`)} memberikan ${f(M.vmaxPendulum(M.PEND.L, M.PEND.th0), 3)} m/s.</p>
      <div class="charts">${chart({ x0: 0, x1: 60, y0: 0, y1: 1.05, ylabels: ['mg', '0'], xlabel: "sudut θ (°)", ylabel: "gaya pemulih", cursors: ['th'], label: "mg sin theta terhadap mg theta", h: 120,
        series: [{ pts: sample(d => Math.sin(d * M.DEG), 0, 60), tag: [46, Math.sin(46 * M.DEG) - 0.24, "mg sin θ"] }, { cls: 'trend', pts: sample(d => d * M.DEG, 0, 60), tag: [40, 40 * M.DEG + 0.04, 'mgθ'] }, { cls: 'grid', pts: [[10, 0], [10, 1.05]] }],
        marks: [[10, Math.sin(10 * M.DEG), '10°', 6, 16]] })}</div>
      <p class="hintline">Panah: ${(P_SCALE * 100).toFixed(0)} cm per newton. Klik bandul untuk menguraikan beratnya.</p>`,
    cam: { target: at('pendulum', 0, 2.05), az: -12, el: 5, dist: 9.5 }, lit: 'pendulum', scene: 'pendulum', look: {},
    fig: `Bandul ${M.PEND.L.toFixed(1)} m, ±${deg(M.PEND.th0)}°`,
  },
  {
    kicker: '6.6', title: "Periode dua kali lipat", sub: "perhatikan akar kuadratnya",
    body: `
      <p class="lede">Periode sebanding dengan <i>akar kuadrat</i> dari <i>m</i>, ${tex.inline(String.raw`\frac{1}{k}`)} atau <i>L</i>. Untuk menggandakannya, kalikan empat nilainya.</p>
      <table class="data cols">
        <tr><th>massa pada pegas</th><th>bandul</th></tr>
        <tr><td>${tex.inline(String.raw`T = 2\pi\sqrt{\frac{m}{k}}`)}</td><td>${tex.inline(String.raw`T = 2\pi\sqrt{\frac{L}{g}}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`2T`)}: ${tex.inline(String.raw`4m`)} atau ${tex.inline(String.raw`\tfrac14 k`)}</td><td>${tex.inline(String.raw`2T`)}: ${tex.inline(String.raw`4L`)}</td></tr>
        <tr><td>${f(M.periodSpring(M.DOUBLE.m, M.K))} s → ${f(M.periodSpring(M.DOUBLE.m4, M.K))} s</td><td>${f(M.periodPendulum(M.DOUBLE.L))} s → ${f(M.periodPendulum(M.DOUBLE.L4))} s</td></tr>
      </table>
      <p><b>Dengan angka.</b> 8 kg pada 2 N/m: ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{8}{2}} = 4\pi\ \text{s}`)}. Untuk 8π s, ${tex.inline(String.raw`8\pi = 2\pi\sqrt{\frac{m}{2}}`)} memberikan <i>m</i> = 32 kg: empat kali.</p>
      <p><b>Dengan perbandingan.</b> ${tex.inline(String.raw`T \propto \sqrt{m}`)}, jadi ${tex.inline(String.raw`2T \propto \sqrt{\underline{\;?\;}\,m}`)}: akar kuadrat dari berapa yang hasilnya 2? Empat. Dengan <i>k</i> di bawah garis pecahan, ${tex.inline(String.raw`2 = \sqrt{\frac{1}{x}}`)} memberikan ¼. Skalakan hanya yang kamu ubah; 2π dan ½ ikut saja.</p>
      <div class="charts">${chart({ x0: 0, x1: 4, y0: 0, y1: 3.5, xlabel: "massa pada pegas 16 N/m (kg)", ylabel: "periode (s)", label: "Periode terhadap massa: akar kuadrat", h: 120,
        series: [{ pts: sample(m => M.periodSpring(m, M.K), 0, 4) }], marks: [[1, M.periodSpring(1, M.K), "m: 1.57 s", 6, 14], [4, M.periodSpring(4, M.K), "4m: 3.14 s", -64, 16]] })}</div>
      <p class="hintline">Klik salah satu pasangan untuk menghitung siklusnya.</p>`,
    cam: { target: at('double', -0.45, 1.6), az: -12, el: 10, dist: 16.5 }, lit: 'springs4', scene: 'double', look: {},
    fig: "Massa 4×, panjang 4×: periode 2×",
  },
  {
    kicker: '6.7', title: "Yang tidak berpengaruh", sub: "amplitudo, dan massa bandul",
    body: `
      <p class="lede">Amplitudo <b>tidak</b> mengubah periode. Amplitudo tidak ada di kedua rumus.</p>
      <p>Balok yang jauh mulai dua kali lebih jauh. Gaya dua kali lipat, percepatan dua kali lipat, jarak tempuh dua kali lipat dalam waktu yang sama: keduanya tetap serempak.</p>
      <p><b>Massa</b> bandul juga tidak berpengaruh: <i>ma</i> = −<i>mg</i> sin θ, dan <i>m</i> saling meniadakan, seperti pada jatuh bebas. Bandul ${f(M.IGNORE.m2, 0)} kg berayun seirama dengan bandul ${f(M.IGNORE.m1, 0)} kg.</p>
      <table class="data">
        <tr><th>perubahan</th><th>periode</th></tr>
        <tr><td>massa pada pegas <i>m</i></td><td>${tex.inline(String.raw`T \propto \sqrt{m}`)}</td></tr>
        <tr><td>tetapan pegas <i>k</i></td><td>${tex.inline(String.raw`T \propto \frac{1}{\sqrt{k}}`)}</td></tr>
        <tr><td>panjang bandul <i>L</i></td><td>${tex.inline(String.raw`T \propto \sqrt{L}`)}</td></tr>
        <tr><td>massa bandul</td><td>tidak berubah</td></tr>
        <tr><td>amplitudo (kecil, untuk bandul)</td><td>tidak berubah</td></tr>
      </table>`,
    cam: { target: at('ignore', -0.6, 1.2), az: -12, el: 11, dist: 13.5 }, lit: 'amp', scene: 'ignore', look: {},
    fig: "Dua amplitudo, dua massa, satu periode masing-masing",
  },

  {
    kicker: "6.8 · AP Physics C", title: "Persamaan GHS", sub: "mengapa jawabannya berupa kosinus",
    body: `
      <p class="lede">Masukkan hukum Hooke ke dalam ${tex.inline(String.raw`\sum F = ma`)} dan kamu mendapat persamaan untuk <i>x</i>(<i>t</i>):</p>
      <div class="eq">${tex(String.raw`\frac{d^2x}{dt^2} = -\frac{k}{m}\,x`)}</div>
      <p>Coba <i>x</i> = <i>A</i> cos(ω<i>t</i> + φ): setelah diturunkan dua kali, hasilnya −<i>A</i>ω² cos(ω<i>t</i> + φ) = −ω²<i>x</i>. Ini cocok untuk sembarang <i>A</i> dan φ jika ${tex.inline(String.raw`\omega = \sqrt{\frac{k}{m}} = ${f(M.W, 1)}\ \text{rad/s}`)}. <i>A</i> dan φ ditentukan dari keadaan awal, <i>x</i><sub>0</sub> = <i>A</i> cos φ dan <i>v</i><sub>0</sub> = −<i>A</i>ω sin φ:</p>
      <div class="eq">${tex(String.raw`A = \sqrt{x_0^2 + \left(\frac{v_0}{\omega}\right)^2} \quad \tan\varphi = -\frac{v_0}{\omega x_0}`)}</div>
      <table class="data">
        <tr><th>awal</th><th><i>x</i><sub>0</sub>, <i>v</i><sub>0</sub></th><th><i>A</i></th><th>φ</th></tr>
        ${M.STARTS.map((st, i) => `<tr><td>${i ? 'pushed' : "lepaskan"}</td><td>${f(st.x0)} m, ${f(st.v0, 1)} m/s</td><td>${f(st.A)} m</td><td>${f(st.phi / M.DEG, 1)}°</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -0.55, y1: 0.55, ylabels: ["0.5 m", '−0.5'], xlabel: 'time', ylabel: 'x', cursors: ['st0', 'st1'], label: "Posisi terhadap waktu untuk kedua keadaan awal: periode sama, amplitudo dan fase berbeda", h: 112,
        series: [{ cls: 'trend', pts: sample(u => M.start(0, u * T2).x, 0, 1, 160) }, { pts: sample(u => M.start(1, u * T2).x, 0, 1, 160) }] })}</div>
      <p class="hintline">Putus-putus: dilepas. Garis penuh: didorong. Klik salah satu balok.</p>`,
    cam: { target: at('ode', 0.05, 0.45), az: -8, el: 16, dist: 16.5 }, lit: 'starts', scene: 'ode', look: {},
    fig: "Satu persamaan, dua keadaan awal",
  },
  {
    kicker: "6.9 · AP Physics C", title: "Bandul fisis", sub: "benda tegar pada poros",
    body: `
      <p class="lede">Berat benda tegar bekerja di pusat massanya, sejarak <i>d</i> di bawah poros, dan memutarnya kembali:</p>
      <div class="eq">${tex(String.raw`\tau = -mgd\sin\theta \approx -mgd\,\theta`)}</div>
      <p><i>I</i>α = τ memberikan ${tex.inline(String.raw`\frac{d^2\theta}{dt^2} = -\frac{mgd}{I}\,\theta`)}: GHS, dengan ${tex.inline(String.raw`\omega = \sqrt{\frac{mgd}{I}}`)} dan</p>
      <div class="eq">${tex(String.raw`T = 2\pi\sqrt{\frac{I}{mgd}}`)}</div>
      <p><i>I</i> dihitung terhadap poros: <i>I</i> = <i>I</i><sub>cm</sub> + <i>md</i>² (sumbu sejajar).</p>
      <table class="data">
        <tr><th></th><th><i>I</i></th><th><i>d</i></th><th><i>T</i></th></tr>
        <tr><td>bandul, tali <i>L</i></td><td>${tex.inline(String.raw`mL^2`)}</td><td><i>L</i></td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{L}{g}} = ${f(M.periodPendulum(M.ROD.L))}\ \text{s}`)}</td></tr>
        <tr><td>batang <i>L</i>, di ujungnya</td><td>${tex.inline(String.raw`\tfrac13 mL^2`)}</td><td>${tex.inline(String.raw`\frac{L}{2}`)}</td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{2L}{3g}} = ${f(M.ROD.T)}\ \text{s}`)}</td></tr>
        <tr><td>cincin pada paku</td><td>${tex.inline(String.raw`2mR^2`)}</td><td><i>R</i></td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{2R}{g}} = ${f(M.HOOP.T)}\ \text{s}`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: -5, x1: 0, xlabels: ["5 s lalu", 'now'], y0: -9, y1: 9, ylabels: ['+8°', '−8°'], xlabel: 'time', ylabel: 'θ', cursors: ['rodNow', 'strNow'], label: "Sudut terhadap waktu untuk batang dan bandul sederhana dengan panjang yang sama: batang memiliki periode yang lebih pendek", h: 104,
        series: [{ cls: 'trend', live: 'strTh', fn: t => sample(u => M.pendulum(t + u, M.ROD.L, M.ROD.th0).th / M.DEG, -5, 0, 160) }, { live: 'rodTh', fn: t => sample(u => M.physical(M.ROD, t + u).th / M.DEG, -5, 0, 160) }] })}</div>
      <p class="hintline">Garis penuh: batang. Putus-putus: tali. Klik batang.</p>`,
    cam: { target: at('physical', 0.1, 2.1), az: -8, el: 6, dist: 11.5 }, lit: 'rod', scene: 'physical', look: {},
    fig: "Tali, batang, dan cincin, masing-masing pada sebuah poros",
  },
  {
    kicker: "6.10 · AP Physics C", title: "Bandul torsi", sub: "terpuntir, lalu berputar kembali",
    body: `
      <p class="lede">Gantung sebuah cakram pada kawat lalu putar. Kawat memuntir balik sebanding dengan sudutnya, hukum Hooke untuk gerak berputar:</p>
      <div class="eq">${tex(String.raw`\tau = -\kappa\theta \quad\Rightarrow\quad T = 2\pi\sqrt{\frac{I}{\kappa}}`)}</div>
      <p>karena <i>I</i>α = −κθ adalah persamaan pegas dengan <i>m</i> → <i>I</i> dan <i>k</i> → κ, yaitu <b>konstanta torsi</b> kawat, ${M.TORS.kappa} N·m/rad. Cakram ${f(M.TORS.M, 1)} kg berjari-jari ${f(M.TORS.R)} m memiliki ${tex.inline(String.raw`I = \tfrac12 MR^2 = ${f(M.TORS.I, 3)}\ \text{kg}\cdot\text{m}^2`)}, sehingga <i>T</i> = ${f(M.TORS.T, 2)} s.</p>
      <p>Kali ini tidak ada pendekatan sudut kecil: torsi tetap sebanding dengan θ seberapa pun jauh kawat dipuntir (dalam batasnya). Pada ${(M.TORS.th0 / M.DEG).toFixed(0)}° atau pada 5°, periodenya sama.</p>
      <div class="charts">${chart({ x0: -60, x1: 60, y0: -0.3, y1: 0.3, ylabels: ["0.3 N·m", '−0.3'], xlabels: ['−60°', '60°'], xlabel: "puntiran θ", ylabel: 'τ', cursors: ['tq'], label: "Torsi terhadap sudut puntir: garis lurus dengan kemiringan minus kappa", h: 120,
        series: [{ pts: [[-60, M.TORS.kappa * 60 * M.DEG], [60, -M.TORS.kappa * 60 * M.DEG]], tag: [12, -0.08, "gradien −κ"] }] })}</div>
      <p class="hintline">Klik cakram untuk melihat torsi kawat padanya.</p>`,
    cam: { target: at('torsion', 0.1, 1.9), az: -14, el: 22, dist: 5.9 }, lit: 'disc', scene: 'torsion', look: {},
    fig: "Cakram berpuntir pada kawat",
  },
  {
    kicker: '6.11', title: "Osilator sehari-hari", sub: "mobil, ayunan",
    body: `
      <p class="lede">Apa pun yang memiliki gaya pemulih yang membesar seiring simpangan akan berosilasi.</p>
      <p><b>Mobil pada pegasnya.</b> ${M.CAR.m} kg pada empat pegas, ${(M.CAR.k / 1000).toFixed(0)} kN/m totalnya. Mobil melorot ${f(100 * M.CAR.d, 1)} cm karena beratnya; tekan ke bawah dan mobil memantul dengan ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{m}{k}} = ${f(M.CAR.T)}\ \text{s}`)}. (Peredam kejut sungguhan meredam ini dalam satu atau dua siklus; di sini peredamnya dimatikan.)</p>
      <p><b>Ayunan.</b> Seorang anak pada ayunan ${f(M.SWING.L, 1)} m adalah sebuah bandul: ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{L}{g}} = ${f(M.SWING.T)}\ \text{s}`)}, didorong pelan atau kuat, anak ringan atau berat. Itu sebabnya kamu mendorong dengan irama yang tepat.</p>
      <table class="data cols">
        <tr><th>massa pada pegas</th><th>bandul</th></tr>
        <tr><td>pemulih ${tex.inline(String.raw`-kx`)}</td><td>pemulih ${tex.inline(String.raw`-mg\sin\theta`)}</td></tr>
        <tr><td>selalu GHS</td><td>GHS untuk θ kecil</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 kA^2 = \tfrac12 mv_\text{max}^2`)}</td><td>${tex.inline(String.raw`mg\Delta y = \tfrac12 mv_\text{max}^2`)}</td></tr>
      </table>`,
    cam: { target: at('life', -1.4, 1.4), az: -12, el: 8, dist: 19.5 }, lit: 'car', scene: 'life', look: {},
    fig: "Mobil yang memantul, anak yang berayun",
  },
];

// ---------- click a scene: what it breaks into ----------
const phase = t => { const s = M.spring(t); return Math.abs(s.x) > 0.97 * M.A ? "di ujung: berhenti, gaya dan percepatan terbesar" : Math.abs(s.x) < 0.03 * M.A ? "di titik setimbang: tercepat, tanpa gaya" : s.x * s.v < 0 ? "menuju setimbang: makin cepat" : "menjauhi setimbang: makin lambat"; };
export const PLATES = {
  spring: { text: `Kecepatan (hitam) dan percepatan (merah) di atas gaya pemulih. Percepatan selalu mengarah ke tengah, seperti gaya. Kecepatan mengarah ke mana balok bergerak. Saat bergerak ke dalam, keduanya searah dan balok bertambah cepat; saat bergerak ke luar, keduanya berlawanan arah dan balok melambat.`,
    facts: s => { const r = M.spring(s.t); return [["posisi x", `${f(r.x)} m`], ["kecepatan v", `${f(r.v)} m/s`], ["percepatan a", `${f(r.a)} m/s²`], ['now', phase(s.t)]]; } },
  hooke: { text: `Balok mengecil menjadi sebuah titik: diagram benda bebasnya. Gaya berat dan gaya normal saling meniadakan. Gaya pegas adalah satu-satunya yang tersisa, jadi itulah gaya total, dan selalu mengarah kembali ke x = 0.`,
    facts: s => { const r = M.spring(s.t); return [["simpangan x", `${f(r.x)} m`], ["F<sub>s</sub> = −kx", `${f(r.F)} N`], ["a = F<sub>s</sub>/m", `${f(r.a)} m/s²`], ["berat, gaya normal", `masing-masing ${f(M.WEIGHT)} N, saling meniadakan`]]; } },
  trace: { text: `Garis merah adalah garis singgung pada jejak di ujung pena. Kertas bergerak ${PAPER} m tiap detik, jadi jarak yang ditempuh pena ke samping per detik, yaitu kemiringan, adalah kecepatan balok. Kemiringan paling curam saat pena melewati tengah dan datar di kedua ujung.`,
    facts: s => { const r = M.spring(s.t); return [['x', `${f(r.x)} m`], ["gradien = v", `${f(r.v)} m/s`], ['a', `${f(r.a)} m/s²`], ['t', `${f(s.t % M.T0)} s dari ${f(M.T0, 3)} s`]]; } },
  energy: { text: `Tumpukan terbagi menjadi dua bagiannya. Tinggi keduanya berubah setiap saat, tetapi jumlahnya selalu mencapai garis putus-putus: ½kA².`,
    facts: s => { const r = M.spring(s.t); return [["kinetik ½mv²", `${f(r.KE)} J`], ["pegas ½kx²", `${f(r.U)} J`], ['total', `${f(r.KE + r.U)} J`], ['x', `${f(r.x)} m`]]; } },
  hang: { text: `Diagram benda bebas. Pegas selalu menarik ke atas (di sini pegas selalu teregang); gaya berat menarik ke bawah. Selisih keduanya, gaya total merah, adalah −ky: nol di titik setimbang, terbesar di titik teratas dan terbawah.`,
    facts: s => { const r = M.hang(s.t); return [["y dari titik setimbang", `${f(r.y)} m`], ["pegas k(d − y)", `${f(r.Fs)} N ke atas`], ["gaya berat mg", `${f(M.WEIGHT)} N ke bawah`], ["resultan = −ky", `${f(r.net)} N`]]; } },
  pendulum: { text: `Gaya berat diganti dengan dua komponennya (abu-abu): sepanjang tali dan sepanjang busur. Sepanjang tali, mg cos θ dikalahkan oleh tegangan tali, yang juga membelokkan lintasan menjadi lingkaran. Sepanjang busur, mg sin θ adalah gaya pemulih: arahnya kembali ke titik terbawah.`,
    facts: s => { const p = M.pendulum(s.t); return [["sudut θ", `${f(p.th / M.DEG, 1)}°`], ["mg sin θ (pemulih)", `${f(Math.abs(p.restoring), 3)} N`], ["mg cos θ", `${f(p.along, 3)} N`], ["tegangan tali T", `${f(p.tension, 3)} N`], ['speed', `${f(Math.abs(p.v), 3)} m/s`]]; } },
  springs4: { text: `Balok 4.0 kg bermassa empat kali lipat pada pegas 16 N/m yang sama. Setiap kali balok ini menyelesaikan satu siklus, balok 1.0 kg menyelesaikan dua siklus.`,
    facts: s => [["1.0 kg: T", `${f(M.periodSpring(1, M.K), 3)} s`], ["4.0 kg: T", `${f(M.periodSpring(4, M.K), 3)} s`], ["siklus sejauh ini", `${f(s.t / M.periodSpring(1, M.K), 1)} and ${f(s.t / M.periodSpring(4, M.K), 1)}`]] },
  pend4: { text: `Bandul panjang itu empat kali panjang bandul pendek. Ia berayun satu kali untuk setiap dua ayunan bandul pendek.`,
    facts: s => [[`${f(M.DOUBLE.L)} m: T`, `${f(M.periodPendulum(M.DOUBLE.L), 3)} s`], [`${f(M.DOUBLE.L4, 1)} m: T`, `${f(M.periodPendulum(M.DOUBLE.L4), 3)} s`], ["ayunan sejauh ini", `${f(s.t / M.periodPendulum(M.DOUBLE.L), 1)} and ${f(s.t / M.periodPendulum(M.DOUBLE.L4), 1)}`]] },
  amp: { text: `Balok dan pegas sama, satu ditarik dua kali lebih jauh. Pada setiap saat, balok yang lebih jauh punya simpangan dua kali lipat, gaya dua kali lipat, dan laju dua kali lipat, sehingga keduanya tiba di ujung dan di tengah bersamaan.`,
    facts: s => [["kecil: x", `${f(M.spring(s.t, M.IGNORE.A1).x)} m`], ["besar: x", `${f(M.spring(s.t, M.IGNORE.A2).x)} m`], ['ratio', "2, selalu"], ["keduanya: T", `${f(M.T0, 3)} s`]] },
  bobs: { text: `Massa empat kali lipat berarti gaya pemulih empat kali lipat, dan kelembaman empat kali lipat untuk digerakkan. Keduanya saling meniadakan, dan kedua bandul berayun bersama.`,
    facts: s => [["1 kg: mg sin θ", `${f(Math.abs(M.pendulum(s.t, M.IGNORE.L, M.IGNORE.th0, 1).restoring), 3)} N`], ["4 kg: mg sin θ", `${f(Math.abs(M.pendulum(s.t, M.IGNORE.L, M.IGNORE.th0, 4).restoring), 3)} N`], ["keduanya: T", `${f(M.periodPendulum(M.IGNORE.L), 3)} s`]] },

  starts: { text: `Setiap balok adalah bayangan sebuah titik merah yang berputar pada lingkaran berjari-jari A dengan ω = √(k/m). Kedua titik berputar dengan laju yang sama; keduanya mulai dari sudut φ yang berbeda pada lingkaran yang ukurannya berbeda. Titik balok yang didorong mulai pada 53°, jadi baloknya sudah bergerak ke dalam.`,
    facts: s => [0, 1].map(i => { const r = M.start(i, s.t), st = M.STARTS[i]; return [i ? 'pushed' : "lepaskan", `x ${f(r.x)} m, A ${f(st.A)} m, φ ${f(st.phi / M.DEG, 0)}°`]; }).concat([["ω, keduanya", `${f(M.W, 1)} rad/s`], ["T, keduanya", `${f(M.T0, 3)} s`]]) },
  string: { text: `Bandul sederhana adalah bandul fisis dengan seluruh massanya di satu titik: I = mL² dan d = L, sehingga 2π√(I/mgd) = 2π√(L/g).`,
    facts: s => { const p = M.pendulum(s.t, M.ROD.L, M.ROD.th0); return [['angle', `${f(p.th / M.DEG, 1)}°`], ["I = mL²", `${f(M.ROD.m * M.ROD.L ** 2, 2)} kg·m²`], ['d', `${f(M.ROD.L, 2)} m`], ['T', `${f(M.periodPendulum(M.ROD.L), 3)} s`]]; } },
  rod: { text: `Gaya berat bekerja di pusat massa, d = L/2 di bawah poros. Komponennya yang tegak lurus batang (merah) memiliki lengan gaya d, sehingga τ = −mgd sin θ. Tanda merah di 2L/3 adalah pusat osilasi: bola pada tali sepanjang itu berayun selaras dengan batang.`,
    facts: s => { const r = M.physical(M.ROD, s.t); return [['angle', `${f(r.th / M.DEG, 1)}°`], ["τ = −mgd sin θ", `${f(r.torque, 3)} N·m`], ["I = ⅓mL²", `${f(M.ROD.I, 3)} kg·m²`], ["α = τ/I", `${f(r.torque / M.ROD.I, 3)} rad/s²`], ['T', `${f(M.ROD.T, 3)} s`]]; } },
  hoop: { text: `Seluruh massa gelang berjarak R dari pusatnya, jadi I_cm = mR². Paku juga berjarak R dari pusat, jadi teorema sumbu sejajar menambahkan mR² lagi: I = 2mR². Dengan d = R, T = 2π√(2R/g), seperti bandul sederhana yang panjangnya sama dengan lebar gelang.`,
    facts: s => { const h = M.physical(M.HOOP, s.t); return [['angle', `${f(h.th / M.DEG, 1)}°`], ["I = 2mR²", `${f(M.HOOP.I, 3)} kg·m²`], ["d = R", `${f(M.HOOP.d)} m`], ['τ', `${f(h.torque, 3)} N·m`], ['T', `${f(M.HOOP.T, 3)} s`]]; } },
  disc: { text: `Panah merah adalah torsi kawat pada cakram: selalu kembali ke θ = 0, dan makin besar makin jauh dipuntir (${TQ_ARC} rad busur per N·m). Di θ = 0 torsinya nol, dan cakram berputar paling cepat.`,
    facts: s => { const r = M.torsion(s.t); return [["puntiran θ", `${f(r.th / M.DEG, 1)}°`], ["τ = −κθ", `${f(r.torque, 3)} N·m`], ["α = τ/I", `${f(r.alpha, 2)} rad/s²`], ["kecepatan sudut", `${f(Math.abs(r.om), 2)} rad/s`], ['T', `${f(M.TORS.T, 3)} s`]]; } },
  car: { text: `Badan mobil bergerak naik turun pada keempat pegas seperti satu massa pada satu pegas dengan kekakuan gabungan. Percepatannya (merah) mengarah kembali ke ketinggian setimbang, terbesar di titik teratas dan terbawah tiap pantulan.`,
    facts: s => { const r = M.shm(M.CAR.A, Math.sqrt(M.CAR.k / M.CAR.m), s.t); return [["ketinggian dari keadaan diam", `${f(100 * r.x, 1)} cm`], ['acceleration', `${f(r.a)} m/s²`], ['period', `${f(M.CAR.T, 3)} s`], ['frequency', `${f(1 / M.CAR.T, 2)} Hz`]]; } },
  swing: { text: `Ayunan adalah bandul yang panjangnya dari dahan sampai pusat massa anak. Periodenya hanya bergantung pada panjang itu dan g.`,
    facts: s => { const p = M.pendulum(s.t, M.SWING.L, M.SWING.th0, M.SWING.m); return [['angle', `${f(p.th / M.DEG, 1)}°`], ['speed', `${f(Math.abs(p.v))} m/s`], ['period', `${f(M.SWING.T, 2)} s`], ["gaya pemulih", `${f(Math.abs(p.restoring), 1)} N`]]; } },
};

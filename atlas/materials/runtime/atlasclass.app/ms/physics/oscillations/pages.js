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
    kicker: "Bab 6", title: "Ayunan", sub: "berulang-alik, dan berulang lagi",
    body: `
      <p class="lede"><b>Ayunan</b> ialah gerakan ulang-alik di sekitar kedudukan <b>keseimbangan</b>. Ia ialah <b>gerakan harmonik ringkas</b> (GHR) apabila <b>daya pemulih</b> menariknya kembali ke arah keseimbangan secara berkadar dengan sesarannya. Maka tempohnya tidak pernah berubah.</p>
      <table class="data">
        <tr><td>amplitud <i>A</i>: jarak terjauh dari keseimbangan</td><td>${f(M.A)} m</td></tr>
        <tr><td>tempoh <i>T</i>: masa bagi satu kitaran penuh</td><td>${f(M.T0, 3)} s</td></tr>
        <tr><td>frekuensi ${tex.inline(String.raw`f = \frac{1}{T}`)}: kitaran sesaat</td><td>${f(M.F0, 3)} Hz</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -M.A, y1: M.A, ylabels: ['+A', '−A'], xlabel: 'time', ylabel: "kedudukan x", cursors: ['x0'], label: "Kedudukan melawan masa: kosinus", h: 140,
        series: [{ pts: sample(u => M.spring(u * T2).x, 0, 1) }], marks: [[0.5, M.A, 'T', -3, 16]] })}</div>
      <p class="hintline">Garis bentuk ialah imej strob pada masa yang sama jarak: berkumpul di hujung, tempat bongkah perlahan. Klik bongkah untuk melihat v dan a.</p>`,
    cam: { target: at('spring', -0.25, 0.3), az: -20, el: 20, dist: 7.6 }, lit: 'spring', scene: 'spring', look: {},
    fig: "Bongkah pada spring, lantai tanpa geseran",
  },
  {
    kicker: '6.1', title: "Hukum Hooke", sub: "daya pemulih",
    body: `
      <p class="lede">Regangkan atau mampatkan sebuah spring dan ia menolak balik, berkadar dengan sejauh mana hujungnya telah bergerak:</p>
      <div class="eq">${tex(String.raw`F_s = -k\Delta x`)}</div>
      <p><i>k</i> = ${M.K} N/m ialah <b>pemalar spring</b>, iaitu kekakuannya. Tanda tolak: daya sentiasa menuju <b>bertentangan</b> dengan sesaran. Berat dan daya normal saling membatalkan, jadi <i>F</i><sub>s</sub> ialah daya bersih dan ${tex.inline(String.raw`a = -\frac{k}{m}x`)} (merah).</p>
      <table class="data">
        <tr><th>kedudukan</th><th>daya, pecutan</th><th>laju</th></tr>
        <tr><td>${tex.inline(String.raw`x = \pm A`)}</td><td>${f(M.FMAX, 1)} N, ${f(M.AMAX, 1)} m/s²: maks.</td><td>0</td></tr>
        <tr><td>${tex.inline(String.raw`x = 0`)}</td><td>0</td><td>${f(M.VMAX, 1)} m/s: maks.</td></tr>
      </table>
      <div class="charts">${chart({ x0: -M.A, x1: M.A, y0: -M.FMAX, y1: M.FMAX, xlabel: "sesaran x (m)", ylabel: "F (N)", cursors: ["Fx"], label: "Daya spring melawan sesaran: garis lurus berkecerunan −k", h: 130,
        series: [{ pts: [[-M.A, M.FMAX], [M.A, -M.FMAX]], tag: [0.12, -2.4, "kecerunan −k"] }] })}</div>
      <p class="hintline">Klik bongkah untuk melihat gambar rajah jasad bebasnya.</p>`,
    cam: { target: at('hooke', -0.2, 0.3), az: -16, el: 14, dist: 7.8 }, lit: 'hooke', scene: 'hooke', look: {},
    fig: "Daya sentiasa menuju x = 0",
  },
  {
    kicker: '6.2', title: "x, v dan a", sub: "sebuah kosinus dan kecerunannya",
    body: `
      <p class="lede">Seutas jalur kertas tergelincir keluar dari bawah bongkah, jadi bongkah melukis kedudukannya sendiri melawan masa: sebuah kosinus.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`x = A\cos 2\pi ft`)}</td><td>±<i>A</i> di hujung</td></tr>
        <tr><td>${tex.inline(String.raw`v = -2\pi fA\sin 2\pi ft`)}</td><td>maks. ${f(M.VMAX)} m/s pada <i>x</i> = 0</td></tr>
        <tr><td>${tex.inline(String.raw`a = -4\pi^2 f^2 A\cos 2\pi ft`)}</td><td>maks. ${f(M.AMAX)} m/s² pada ±<i>A</i></td></tr>
      </table>
      <p>Setiap graf ialah kecerunan graf di atasnya: kos → −sin → −kos. Dan <i>a</i> ialah <i>x</i> yang dibalikkan dan diskalakan.</p>
      <div class="charts">
        ${chart({ x0: 0, x1: 1, xlabels: ['', ''], y0: -1, y1: 1, ylabels: ['+A', '−A'], xlabel: '', ylabel: 'x', cursors: ['tx'], label: "Kedudukan: kosinus", h: 78, series: [{ pts: sample(u => Math.cos(2 * Math.PI * 2 * u), 0, 1) }] })}
        ${chart({ x0: 0, x1: 1, xlabels: ['', ''], y0: -1, y1: 1, ylabels: ['+max', '−max'], xlabel: '', ylabel: 'v', cursors: ['tv'], label: "Halaju: sinus negatif", h: 78, series: [{ pts: sample(u => -Math.sin(2 * Math.PI * 2 * u), 0, 1) }] })}
        ${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -1, y1: 1, ylabels: ['+max', '−max'], xlabel: 'time', ylabel: 'a', cursors: ['ta'], label: "Pecutan: kosinus negatif", h: 88, series: [{ pts: sample(u => -Math.cos(2 * Math.PI * 2 * u), 0, 1) }] })}
      </div>
      <p class="hintline">Klik surihan untuk melihat kecerunannya pada pena: halaju.</p>`,
    cam: { target: [STATIONS.trace - 0.1, 0, 1.45], az: -10, el: 52, dist: 11 }, lit: 'trace', scene: 'trace', look: {},
    fig: "Bongkah melukis x melawan t",
  },
  {
    kicker: '6.3', title: "Tenaga", sub: "bertukar, tidak pernah hilang",
    body: `
      <p class="lede">Tanpa geseran, jumlahnya kekal. Ia hanya berpindah antara gerakan bongkah dan spring:</p>
      <div class="eq">${tex(String.raw`\tfrac12 kA^2 = \tfrac12 mv^2 + \tfrac12 kx^2`)}</div>
      <p>Pada ±<i>A</i> semuanya berada dalam spring, ${tex.inline(String.raw`\tfrac12 kA^2 = ${f(M.E)}\ \text{J}`)}. Pada <i>x</i> = 0 semuanya kinetik, jadi ${tex.inline(String.raw`\tfrac12 mv_\text{max}^2 = \tfrac12 kA^2`)} dan ${tex.inline(String.raw`v_\text{max} = \sqrt{\frac{k}{m}}\cdot A = ${f(M.VMAX)}\ \text{m/s}`)}. Bahagiannya sama pada ${tex.inline(String.raw`x = \frac{A\sqrt2}{2} = ${f(M.X_HALF, 3)}\ \text{m}`)}, bukan di pertengahan.</p>
      <div class="charts">${chart({ x0: -M.A, x1: M.A, y0: 0, y1: M.E, xlabel: "kedudukan x (m)", ylabel: "tenaga (J)", cursors: ['U', 'K'], label: "Tenaga kinetik dan tenaga spring melawan kedudukan", h: 140,
        series: [{ pts: sample(x => 0.5 * M.K * x * x, -M.A, M.A), tag: [0.27, 0.32, 'U'] }, { pts: sample(x => M.E - 0.5 * M.K * x * x, -M.A, M.A), tag: [-0.06, 1.72, 'K'] }],
        marks: [[M.X_HALF, M.E / 2, "K = U", 8, 4]] })}</div>
      <p>Tenaga spring ialah kerja yang dilakukan untuk meregangkannya: segi tiga di bawah <i>F</i> = <i>kx</i>, ${tex.inline(String.raw`\tfrac12(kx)x`)}.</p>
      <p class="hintline">Klik untuk mengangkat bahagian kinetik daripada tindanan.</p>`,
    cam: { target: at('energy', 0.95, 0.6), az: -10, el: 14, dist: 12 }, lit: 'energy', scene: 'energy', look: {},
    fig: "Tenaga kinetik dan tenaga spring",
  },
  {
    kicker: '6.4', title: "Spring tergantung", sub: "graviti mengubah kedudukan tengah, bukan kekerapan",
    body: `
      <p class="lede">Gantung bongkah yang sama pada spring yang sama. Ia melorot sehingga spring menanggung beratnya, <i>kd</i> = <i>mg</i>:</p>
      <div class="eq">${tex(String.raw`d = \frac{mg}{k} = ${f(M.D, 3)}\ \text{m}`)}</div>
      <p>Itulah keseimbangan baharu. Ukur <i>y</i> dari situ dan graviti tersingkir: <i>k</i>(<i>d</i> − <i>y</i>) − <i>mg</i> = −<i>ky</i>. Hukum Hooke sekali lagi, jadi ia berayun dengan tempoh yang sama seperti di atas lantai, ${f(M.T0, 3)} s.</p>
      <table class="data">
        <tr><th>kedudukan</th><th>spring</th><th>berat</th><th>bersih (merah)</th></tr>
        <tr><td>atas</td><td>${f(M.K * (M.D - M.HANG.A))} N</td><td>${f(M.WEIGHT)} N</td><td>${f(M.K * M.HANG.A)} N ↓</td></tr>
        <tr><td>keseimbangan</td><td>${f(M.WEIGHT)} N</td><td>${f(M.WEIGHT)} N</td><td>0</td></tr>
        <tr><td>bawah</td><td>${f(M.K * (M.D + M.HANG.A))} N</td><td>${f(M.WEIGHT)} N</td><td>${f(M.K * M.HANG.A)} N ↑</td></tr>
      </table>
      <p class="hintline">Klik bongkah untuk melihat gambar rajah jasad bebasnya.</p>`,
    cam: { target: at('hang', 0.1, 1.9), az: -14, el: 6, dist: 9 }, lit: 'hang', scene: 'hang', look: {},
    fig: "Bongkah pada spring tegak",
  },
  {
    kicker: '6.5', title: "Bandul", sub: "GHS, jika ayunan kecil",
    body: `
      <p class="lede">Tali menarik sepanjang dirinya, jadi hanya graviti yang menarik ladung kembali sepanjang lengkoknya:</p>
      <div class="eq">${tex(String.raw`F = -mg\sin\theta`)}</div>
      <p>Tidak betul-betul berkadar dengan θ. Tetapi di bawah kira-kira 10°, sin θ ≈ θ (dalam radian), jadi <i>F</i> ≈ −<i>mg</i>θ dan ia ialah GHS dengan</p>
      <div class="eq">${tex(String.raw`T = 2\pi\sqrt{\frac{L}{g}} = ${f(M.P_T, 3)}\ \text{s}`)}</div>
      <p>Pada ±${deg(M.PEND.th0)}° tempoh sebenar hanya ${f(100 * (M.periodExact(M.PEND.L, M.PEND.th0) / M.P_T - 1), 2)}% lebih panjang. Di bawah, tiada daya pemulih dan ladung paling laju: ${tex.inline(String.raw`\tfrac12 mv^2 = mg\Delta y`)} memberikan ${f(M.vmaxPendulum(M.PEND.L, M.PEND.th0), 3)} m/s.</p>
      <div class="charts">${chart({ x0: 0, x1: 60, y0: 0, y1: 1.05, ylabels: ['mg', '0'], xlabel: "sudut θ (°)", ylabel: "daya pemulih", cursors: ['th'], label: "mg sin theta melawan mg theta", h: 120,
        series: [{ pts: sample(d => Math.sin(d * M.DEG), 0, 60), tag: [46, Math.sin(46 * M.DEG) - 0.24, "mg sin θ"] }, { cls: 'trend', pts: sample(d => d * M.DEG, 0, 60), tag: [40, 40 * M.DEG + 0.04, 'mgθ'] }, { cls: 'grid', pts: [[10, 0], [10, 1.05]] }],
        marks: [[10, Math.sin(10 * M.DEG), '10°', 6, 16]] })}</div>
      <p class="hintline">Anak panah: ${(P_SCALE * 100).toFixed(0)} cm setiap newton. Klik ladung untuk membahagikan beratnya.</p>`,
    cam: { target: at('pendulum', 0, 2.05), az: -12, el: 5, dist: 9.5 }, lit: 'pendulum', scene: 'pendulum', look: {},
    fig: `Bandul ${M.PEND.L.toFixed(1)} m, ±${deg(M.PEND.th0)}°`,
  },
  {
    kicker: '6.6', title: "Gandakan tempoh", sub: "beri perhatian pada punca kuasa dua",
    body: `
      <p class="lede">Tempoh berkadar dengan <i>punca kuasa dua</i> bagi <i>m</i>, ${tex.inline(String.raw`\frac{1}{k}`)} atau <i>L</i>. Untuk menggandakannya, kuadrupkan nilainya.</p>
      <table class="data cols">
        <tr><th>jisim pada spring</th><th>bandul</th></tr>
        <tr><td>${tex.inline(String.raw`T = 2\pi\sqrt{\frac{m}{k}}`)}</td><td>${tex.inline(String.raw`T = 2\pi\sqrt{\frac{L}{g}}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`2T`)}: ${tex.inline(String.raw`4m`)} atau ${tex.inline(String.raw`\tfrac14 k`)}</td><td>${tex.inline(String.raw`2T`)}: ${tex.inline(String.raw`4L`)}</td></tr>
        <tr><td>${f(M.periodSpring(M.DOUBLE.m, M.K))} s → ${f(M.periodSpring(M.DOUBLE.m4, M.K))} s</td><td>${f(M.periodPendulum(M.DOUBLE.L))} s → ${f(M.periodPendulum(M.DOUBLE.L4))} s</td></tr>
      </table>
      <p><b>Dengan nombor.</b> 8 kg pada 2 N/m: ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{8}{2}} = 4\pi\ \text{s}`)}. Untuk 8π s, ${tex.inline(String.raw`8\pi = 2\pi\sqrt{\frac{m}{2}}`)} memberikan <i>m</i> = 32 kg: empat kali ganda.</p>
      <p><b>Dengan kadaran.</b> ${tex.inline(String.raw`T \propto \sqrt{m}`)}, jadi ${tex.inline(String.raw`2T \propto \sqrt{\underline{\;?\;}\,m}`)}: punca kuasa dua bagi apakah yang bernilai 2? Empat. Dengan <i>k</i> di bawah garis pecahan, ${tex.inline(String.raw`2 = \sqrt{\frac{1}{x}}`)} memberikan ¼. Skalakan hanya apa yang anda ubah; 2π dan ½ kekal.</p>
      <div class="charts">${chart({ x0: 0, x1: 4, y0: 0, y1: 3.5, xlabel: "jisim pada spring 16 N/m (kg)", ylabel: "tempoh (s)", label: "Tempoh melawan jisim: punca kuasa dua", h: 120,
        series: [{ pts: sample(m => M.periodSpring(m, M.K), 0, 4) }], marks: [[1, M.periodSpring(1, M.K), "m: 1.57 s", 6, 14], [4, M.periodSpring(4, M.K), "4m: 3.14 s", -64, 16]] })}</div>
      <p class="hintline">Klik mana-mana pasangan untuk mengira kitarannya.</p>`,
    cam: { target: at('double', -0.45, 1.6), az: -12, el: 10, dist: 16.5 }, lit: 'springs4', scene: 'double', look: {},
    fig: "jisim 4×, panjang 4×: tempoh 2×",
  },
  {
    kicker: '6.7', title: "Apa yang diabaikan", sub: "amplitud, dan jisim bandul",
    body: `
      <p class="lede">Amplitud <b>tidak</b> mengubah tempoh. Ia tiada dalam kedua-dua formula.</p>
      <p>Bongkah yang jauh bermula dua kali ganda lebih jauh. Daya dua kali ganda, pecutan dua kali ganda, jarak dua kali ganda dalam masa yang sama: kedua-duanya kekal seiring.</p>
      <p><b>Jisim</b> bandul juga tidak: <i>ma</i> = −<i>mg</i> sin θ, dan <i>m</i> terbatal, seperti dalam jatuh bebas. Ladung ${f(M.IGNORE.m2, 0)} kg menyamai masa ladung ${f(M.IGNORE.m1, 0)} kg.</p>
      <table class="data">
        <tr><th>perubahan</th><th>tempoh</th></tr>
        <tr><td>jisim pada spring <i>m</i></td><td>${tex.inline(String.raw`T \propto \sqrt{m}`)}</td></tr>
        <tr><td>pemalar spring <i>k</i></td><td>${tex.inline(String.raw`T \propto \frac{1}{\sqrt{k}}`)}</td></tr>
        <tr><td>panjang bandul <i>L</i></td><td>${tex.inline(String.raw`T \propto \sqrt{L}`)}</td></tr>
        <tr><td>jisim bandul</td><td>tiada perubahan</td></tr>
        <tr><td>amplitud (kecil, bagi bandul)</td><td>tiada perubahan</td></tr>
      </table>`,
    cam: { target: at('ignore', -0.6, 1.2), az: -12, el: 11, dist: 13.5 }, lit: 'amp', scene: 'ignore', look: {},
    fig: "Dua amplitud, dua jisim, satu tempoh bagi setiap satu",
  },

  {
    kicker: "6.8 · AP Physics C", title: "Persamaan GHS", sub: "mengapa jawapannya ialah kosinus",
    body: `
      <p class="lede">Masukkan hukum Hooke ke dalam ${tex.inline(String.raw`\sum F = ma`)} dan anda memperoleh persamaan untuk <i>x</i>(<i>t</i>):</p>
      <div class="eq">${tex(String.raw`\frac{d^2x}{dt^2} = -\frac{k}{m}\,x`)}</div>
      <p>Cuba <i>x</i> = <i>A</i> kos(ω<i>t</i> + φ): dibezakan dua kali, ia menjadi −<i>A</i>ω² kos(ω<i>t</i> + φ) = −ω²<i>x</i>. Itu sesuai untuk sebarang <i>A</i> dan φ jika ${tex.inline(String.raw`\omega = \sqrt{\frac{k}{m}} = ${f(M.W, 1)}\ \text{rad/s}`)}. <i>A</i> dan φ datang daripada keadaan awal, <i>x</i><sub>0</sub> = <i>A</i> kos φ dan <i>v</i><sub>0</sub> = −<i>A</i>ω sin φ:</p>
      <div class="eq">${tex(String.raw`A = \sqrt{x_0^2 + \left(\frac{v_0}{\omega}\right)^2} \quad \tan\varphi = -\frac{v_0}{\omega x_0}`)}</div>
      <table class="data">
        <tr><th>permulaan</th><th><i>x</i><sub>0</sub>, <i>v</i><sub>0</sub></th><th><i>A</i></th><th>φ</th></tr>
        ${M.STARTS.map((st, i) => `<tr><td>${i ? 'pushed' : "lepaskan"}</td><td>${f(st.x0)} m, ${f(st.v0, 1)} m/s</td><td>${f(st.A)} m</td><td>${f(st.phi / M.DEG, 1)}°</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -0.55, y1: 0.55, ylabels: ["0.5 m", '−0.5'], xlabel: 'time', ylabel: 'x', cursors: ['st0', 'st1'], label: "Kedudukan melawan masa bagi dua permulaan: tempoh sama, amplitud dan fasa berbeza", h: 112,
        series: [{ cls: 'trend', pts: sample(u => M.start(0, u * T2).x, 0, 1, 160) }, { pts: sample(u => M.start(1, u * T2).x, 0, 1, 160) }] })}</div>
      <p class="hintline">Putus-putus: dilepaskan. Padu: ditolak. Klik mana-mana bongkah.</p>`,
    cam: { target: at('ode', 0.05, 0.45), az: -8, el: 16, dist: 16.5 }, lit: 'starts', scene: 'ode', look: {},
    fig: "Satu persamaan, dua permulaan",
  },
  {
    kicker: "6.9 · AP Physics C", title: "Bandul fizikal", sub: "jasad tegar pada pivot",
    body: `
      <p class="lede">Berat jasad tegar bertindak pada pusat jisimnya, pada jarak <i>d</i> di bawah pivot, dan memutarnya kembali:</p>
      <div class="eq">${tex(String.raw`\tau = -mgd\sin\theta \approx -mgd\,\theta`)}</div>
      <p><i>I</i>α = τ memberikan ${tex.inline(String.raw`\frac{d^2\theta}{dt^2} = -\frac{mgd}{I}\,\theta`)}: GHS, dengan ${tex.inline(String.raw`\omega = \sqrt{\frac{mgd}{I}}`)} dan</p>
      <div class="eq">${tex(String.raw`T = 2\pi\sqrt{\frac{I}{mgd}}`)}</div>
      <p><i>I</i> diambil pada pivot: <i>I</i> = <i>I</i><sub>cm</sub> + <i>md</i>² (paksi selari).</p>
      <table class="data">
        <tr><th></th><th><i>I</i></th><th><i>d</i></th><th><i>T</i></th></tr>
        <tr><td>ladung, tali <i>L</i></td><td>${tex.inline(String.raw`mL^2`)}</td><td><i>L</i></td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{L}{g}} = ${f(M.periodPendulum(M.ROD.L))}\ \text{s}`)}</td></tr>
        <tr><td>rod <i>L</i>, pada hujungnya</td><td>${tex.inline(String.raw`\tfrac13 mL^2`)}</td><td>${tex.inline(String.raw`\frac{L}{2}`)}</td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{2L}{3g}} = ${f(M.ROD.T)}\ \text{s}`)}</td></tr>
        <tr><td>gelung pada paku</td><td>${tex.inline(String.raw`2mR^2`)}</td><td><i>R</i></td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{2R}{g}} = ${f(M.HOOP.T)}\ \text{s}`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: -5, x1: 0, xlabels: ["5 s yang lalu", 'now'], y0: -9, y1: 9, ylabels: ['+8°', '−8°'], xlabel: 'time', ylabel: 'θ', cursors: ['rodNow', 'strNow'], label: "Sudut melawan masa bagi rod dan bandul ringkas yang sama panjang: rod mempunyai tempoh lebih pendek", h: 104,
        series: [{ cls: 'trend', live: 'strTh', fn: t => sample(u => M.pendulum(t + u, M.ROD.L, M.ROD.th0).th / M.DEG, -5, 0, 160) }, { live: 'rodTh', fn: t => sample(u => M.physical(M.ROD, t + u).th / M.DEG, -5, 0, 160) }] })}</div>
      <p class="hintline">Padu: rod. Putus-putus: tali. Klik rod.</p>`,
    cam: { target: at('physical', 0.1, 2.1), az: -8, el: 6, dist: 11.5 }, lit: 'rod', scene: 'physical', look: {},
    fig: "Seutas tali, sebatang rod dan sebuah gelung, masing-masing pada pivot",
  },
  {
    kicker: "6.10 · AP Physics C", title: "Bandul kilasan", sub: "satu kilasan, dan kilasan balik",
    body: `
      <p class="lede">Gantung sebuah cakera pada seutas wayar dan putarkannya. Wayar memulas balik berkadar dengan sudut, hukum Hooke untuk putaran:</p>
      <div class="eq">${tex(String.raw`\tau = -\kappa\theta \quad\Rightarrow\quad T = 2\pi\sqrt{\frac{I}{\kappa}}`)}</div>
      <p>kerana <i>I</i>α = −κθ ialah persamaan spring dengan <i>m</i> → <i>I</i> dan <i>k</i> → κ, <b>pemalar kilasan</b> wayar, ${M.TORS.kappa} N·m/rad. Cakera ${f(M.TORS.M, 1)} kg berjejari ${f(M.TORS.R)} m mempunyai ${tex.inline(String.raw`I = \tfrac12 MR^2 = ${f(M.TORS.I, 3)}\ \text{kg}\cdot\text{m}^2`)}, jadi <i>T</i> = ${f(M.TORS.T, 2)} s.</p>
      <p>Kali ini tiada langkah sudut kecil: tork kekal berkadar dengan θ sejauh mana pun wayar dipulas (dalam had wayar). Pada ${(M.TORS.th0 / M.DEG).toFixed(0)}° atau pada 5°, tempohnya sama.</p>
      <div class="charts">${chart({ x0: -60, x1: 60, y0: -0.3, y1: 0.3, ylabels: ["0.3 N·m", '−0.3'], xlabels: ['−60°', '60°'], xlabel: "kilasan θ", ylabel: 'τ', cursors: ['tq'], label: "Tork melawan sudut pulasan: garis lurus berkecerunan tolak kappa", h: 120,
        series: [{ pts: [[-60, M.TORS.kappa * 60 * M.DEG], [60, -M.TORS.kappa * 60 * M.DEG]], tag: [12, -0.08, "kecerunan −κ"] }] })}</div>
      <p class="hintline">Klik cakera untuk melihat tork wayar padanya.</p>`,
    cam: { target: at('torsion', 0.1, 1.9), az: -14, el: 22, dist: 5.9 }, lit: 'disc', scene: 'torsion', look: {},
    fig: "Cakera berkilas pada dawai",
  },
  {
    kicker: '6.11', title: "Pengayun harian", sub: "sebuah kereta, sebuah buaian",
    body: `
      <p class="lede">Apa-apa yang mempunyai daya pemulih yang bertambah dengan sesaran akan berayun.</p>
      <p><b>Sebuah kereta pada springnya.</b> ${M.CAR.m} kg pada empat spring, ${(M.CAR.k / 1000).toFixed(0)} kN/m bersama. Ia melorot ${f(100 * M.CAR.d, 1)} cm di bawah beratnya; tekan ke bawah dan ia melantun dengan ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{m}{k}} = ${f(M.CAR.T)}\ \text{s}`)}. (Penyerap hentak sebenar meredamkan ini dalam satu atau dua kitaran; di sini ia dimatikan.)</p>
      <p><b>Sebuah buaian.</b> Seorang kanak-kanak pada buaian ${f(M.SWING.L, 1)} m ialah sebuah bandul: ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{L}{g}} = ${f(M.SWING.T)}\ \text{s}`)}, tolakan kecil atau besar, kanak-kanak ringan atau berat. Itulah sebabnya anda menolak mengikut rentak.</p>
      <table class="data cols">
        <tr><th>jisim pada spring</th><th>bandul</th></tr>
        <tr><td>pemulihan ${tex.inline(String.raw`-kx`)}</td><td>pemulihan ${tex.inline(String.raw`-mg\sin\theta`)}</td></tr>
        <tr><td>sentiasa GHS</td><td>GHS untuk θ kecil</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 kA^2 = \tfrac12 mv_\text{max}^2`)}</td><td>${tex.inline(String.raw`mg\Delta y = \tfrac12 mv_\text{max}^2`)}</td></tr>
      </table>`,
    cam: { target: at('life', -1.4, 1.4), az: -12, el: 8, dist: 19.5 }, lit: 'car', scene: 'life', look: {},
    fig: "Kereta melantun, kanak-kanak berbuai",
  },
];

// ---------- click a scene: what it breaks into ----------
const phase = t => { const s = M.spring(t); return Math.abs(s.x) > 0.97 * M.A ? "di hujung: berhenti, daya dan pecutan paling besar" : Math.abs(s.x) < 0.03 * M.A ? "di kedudukan keseimbangan: paling laju, tiada daya" : s.x * s.v < 0 ? "menuju ke dalam: semakin laju" : "menuju ke luar: semakin perlahan"; };
export const PLATES = {
  spring: { text: `Halaju (hitam) dan pecutan (merah) di atas daya pemulih. Pecutan sentiasa menuju ke tengah, sama seperti daya. Halaju menuju ke arah blok bergerak. Ketika bergerak masuk, kedua-duanya sama arah dan blok bertambah laju; ketika bergerak keluar, kedua-duanya berlawanan arah dan blok menjadi perlahan.`,
    facts: s => { const r = M.spring(s.t); return [["kedudukan x", `${f(r.x)} m`], ["halaju v", `${f(r.v)} m/s`], ["pecutan a", `${f(r.a)} m/s²`], ['now', phase(s.t)]]; } },
  hooke: { text: `Blok mengecil menjadi satu titik: gambar rajah jasad bebasnya. Berat dan daya normal saling membatalkan. Daya spring ialah satu-satunya daya yang tinggal, jadi ia ialah daya bersih, dan sentiasa menuju kembali ke x = 0.`,
    facts: s => { const r = M.spring(s.t); return [["sesaran x", `${f(r.x)} m`], ["F<sub>s</sub> = −kx", `${f(r.F)} N`], ["a = F<sub>s</sub>/m", `${f(r.a)} m/s²`], ["berat, normal", `${f(M.WEIGHT)} N setiap satu, saling membatalkan`]]; } },
  trace: { text: `Garis merah ialah tangen pada surihan di pen. Kertas bergerak ${PAPER} m setiap saat, jadi jarak pen bergerak ke sisi setiap saat, iaitu kecerunan, ialah halaju blok. Ia paling curam ketika pen melintasi tengah dan mendatar di hujung.`,
    facts: s => { const r = M.spring(s.t); return [['x', `${f(r.x)} m`], ["kecerunan = v", `${f(r.v)} m/s`], ['a', `${f(r.a)} m/s²`], ['t', `${f(s.t % M.T0)} s daripada ${f(M.T0, 3)} s`]]; } },
  energy: { text: `Tindanan itu berpecah kepada dua bahagiannya. Tinggi kedua-duanya berubah setiap saat, tetapi bersama-sama sentiasa mencapai garis putus-putus: ½kA².`,
    facts: s => { const r = M.spring(s.t); return [["kinetik ½mv²", `${f(r.KE)} J`], ["spring ½kx²", `${f(r.U)} J`], ['total', `${f(r.KE + r.U)} J`], ['x', `${f(r.x)} m`]]; } },
  hang: { text: `Gambar rajah jasad bebas. Spring sentiasa menarik ke atas (di sini ia sentiasa diregangkan); berat menarik ke bawah. Beza keduanya, daya bersih merah, ialah −ky: sifar pada keseimbangan, terbesar di atas dan di bawah.`,
    facts: s => { const r = M.hang(s.t); return [["y dari keseimbangan", `${f(r.y)} m`], ["spring k(d − y)", `${f(r.Fs)} N ke atas`], ["berat mg", `${f(M.WEIGHT)} N ke bawah`], ["bersih = −ky", `${f(r.net)} N`]]; } },
  pendulum: { text: `Berat digantikan dengan dua komponennya (kelabu): sepanjang tali dan sepanjang lengkok. Sepanjang tali, mg cos θ dilebihi oleh tegangan, yang juga membengkokkan lintasan menjadi bulatan. Sepanjang lengkok, mg sin θ ialah daya pemulih: ia menuju kembali ke bawah.`,
    facts: s => { const p = M.pendulum(s.t); return [["sudut θ", `${f(p.th / M.DEG, 1)}°`], ["mg sin θ (pemulih)", `${f(Math.abs(p.restoring), 3)} N`], ["mg cos θ", `${f(p.along, 3)} N`], ["tegangan T", `${f(p.tension, 3)} N`], ['speed', `${f(Math.abs(p.v), 3)} m/s`]]; } },
  springs4: { text: `Blok 4.0 kg mempunyai jisim empat kali ganda pada spring 16 N/m yang sama. Setiap kali ia melengkapkan satu kitaran, blok 1.0 kg melengkapkan dua.`,
    facts: s => [["1.0 kg: T", `${f(M.periodSpring(1, M.K), 3)} s`], ["4.0 kg: T", `${f(M.periodSpring(4, M.K), 3)} s`], ["kitaran setakat ini", `${f(s.t / M.periodSpring(1, M.K), 1)} and ${f(s.t / M.periodSpring(4, M.K), 1)}`]] },
  pend4: { text: `Bandul yang panjang ialah empat kali panjang bandul yang pendek. Ia berayun sekali bagi setiap dua ayunan bandul pendek.`,
    facts: s => [[`${f(M.DOUBLE.L)} m: T`, `${f(M.periodPendulum(M.DOUBLE.L), 3)} s`], [`${f(M.DOUBLE.L4, 1)} m: T`, `${f(M.periodPendulum(M.DOUBLE.L4), 3)} s`], ["ayunan setakat ini", `${f(s.t / M.periodPendulum(M.DOUBLE.L), 1)} and ${f(s.t / M.periodPendulum(M.DOUBLE.L4), 1)}`]] },
  amp: { text: `Blok dan spring yang sama, satu ditarik dua kali lebih jauh. Pada setiap saat, yang lebih jauh mempunyai sesaran dua kali ganda, daya dua kali ganda dan laju dua kali ganda, jadi kedua-duanya tiba di hujung dan di tengah serentak.`,
    facts: s => [["kecil: x", `${f(M.spring(s.t, M.IGNORE.A1).x)} m`], ["besar: x", `${f(M.spring(s.t, M.IGNORE.A2).x)} m`], ['ratio', "2, sentiasa"], ["kedua-duanya: T", `${f(M.T0, 3)} s`]] },
  bobs: { text: `Jisim empat kali ganda bermakna daya pemulih empat kali ganda, dan inersia empat kali ganda untuk digerakkan. Kesannya saling membatalkan, dan bandul-bandul itu berayun bersama.`,
    facts: s => [["1 kg: mg sin θ", `${f(Math.abs(M.pendulum(s.t, M.IGNORE.L, M.IGNORE.th0, 1).restoring), 3)} N`], ["4 kg: mg sin θ", `${f(Math.abs(M.pendulum(s.t, M.IGNORE.L, M.IGNORE.th0, 4).restoring), 3)} N`], ["kedua-duanya: T", `${f(M.periodPendulum(M.IGNORE.L), 3)} s`]] },

  starts: { text: `Setiap blok ialah bayang bagi titik merah yang bergerak mengelilingi bulatan berjejari A pada ω = √(k/m). Kedua-dua titik bergerak pada kadar yang sama; ia bermula pada sudut φ yang berbeza pada bulatan yang berlainan saiz. Titik blok yang ditolak bermula 53° ke depan, jadi bloknya sudah bergerak masuk.`,
    facts: s => [0, 1].map(i => { const r = M.start(i, s.t), st = M.STARTS[i]; return [i ? 'pushed' : "lepaskan", `x ${f(r.x)} m, A ${f(st.A)} m, φ ${f(st.phi / M.DEG, 0)}°`]; }).concat([["ω, kedua-duanya", `${f(M.W, 1)} rad/s`], ["T, kedua-duanya", `${f(M.T0, 3)} s`]]) },
  string: { text: `Bandul ringkas ialah bandul fizikal dengan seluruh jisimnya pada satu titik: I = mL² dan d = L, jadi 2π√(I/mgd) = 2π√(L/g).`,
    facts: s => { const p = M.pendulum(s.t, M.ROD.L, M.ROD.th0); return [['angle', `${f(p.th / M.DEG, 1)}°`], ["I = mL²", `${f(M.ROD.m * M.ROD.L ** 2, 2)} kg·m²`], ['d', `${f(M.ROD.L, 2)} m`], ['T', `${f(M.periodPendulum(M.ROD.L), 3)} s`]]; } },
  rod: { text: `Berat bertindak pada pusat jisim, d = L/2 di bawah pivot. Komponennya yang berserenjang dengan rod (merah) mempunyai lengan tuas d, jadi τ = −mgd sin θ. Tanda merah pada 2L/3 ialah pusat ayunan: ladung pada tali sepanjang itu berayun seiring dengan rod.`,
    facts: s => { const r = M.physical(M.ROD, s.t); return [['angle', `${f(r.th / M.DEG, 1)}°`], ["τ = −mgd sin θ", `${f(r.torque, 3)} N·m`], ["I = ⅓mL²", `${f(M.ROD.I, 3)} kg·m²`], ["α = τ/I", `${f(r.torque / M.ROD.I, 3)} rad/s²`], ['T', `${f(M.ROD.T, 3)} s`]]; } },
  hoop: { text: `Seluruh jisim gelung berada pada jarak R dari pusatnya, jadi I_cm = mR². Paku juga berjarak R dari pusat, jadi teorem paksi selari menambah mR² lagi: I = 2mR². Dengan d = R, T = 2π√(2R/g), iaitu bandul ringkas yang panjangnya sama dengan lebar gelung.`,
    facts: s => { const h = M.physical(M.HOOP, s.t); return [['angle', `${f(h.th / M.DEG, 1)}°`], ["I = 2mR²", `${f(M.HOOP.I, 3)} kg·m²`], ["d = R", `${f(M.HOOP.d)} m`], ['τ', `${f(h.torque, 3)} N·m`], ['T', `${f(M.HOOP.T, 3)} s`]]; } },
  disc: { text: `Anak panah merah ialah tork wayar pada cakera: sentiasa kembali ke θ = 0, dan semakin besar apabila semakin dipulas (${TQ_ARC} rad lengkok bagi setiap N·m). Pada θ = 0 tiada tork, dan cakera berputar paling laju.`,
    facts: s => { const r = M.torsion(s.t); return [["kilasan θ", `${f(r.th / M.DEG, 1)}°`], ["τ = −κθ", `${f(r.torque, 3)} N·m`], ["α = τ/I", `${f(r.alpha, 2)} rad/s²`], ["laju sudut", `${f(Math.abs(r.om), 2)} rad/s`], ['T', `${f(M.TORS.T, 3)} s`]]; } },
  car: { text: `Badan bergerak naik turun pada empat spring seperti satu jisim pada satu spring yang kekakuannya gabungan keempat-empatnya. Pecutannya (merah) menuju kembali ke ketinggian rehat, terbesar di atas dan di bawah setiap lantunan.`,
    facts: s => { const r = M.shm(M.CAR.A, Math.sqrt(M.CAR.k / M.CAR.m), s.t); return [["ketinggian dari keadaan rehat", `${f(100 * r.x, 1)} cm`], ['acceleration', `${f(r.a)} m/s²`], ['period', `${f(M.CAR.T, 3)} s`], ['frequency', `${f(1 / M.CAR.T, 2)} Hz`]]; } },
  swing: { text: `Buaian ialah bandul yang panjangnya dari dahan ke pusat jisim kanak-kanak. Tempohnya bergantung pada panjang itu dan g sahaja.`,
    facts: s => { const p = M.pendulum(s.t, M.SWING.L, M.SWING.th0, M.SWING.m); return [['angle', `${f(p.th / M.DEG, 1)}°`], ['speed', `${f(Math.abs(p.v))} m/s`], ['period', `${f(M.SWING.T, 2)} s`], ["daya pemulih", `${f(Math.abs(p.restoring), 1)} N`]]; } },
};

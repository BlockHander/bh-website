// The chapter, page by page: text on the left, and for the figure on the right the camera,
// the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, RAIN_V, RIV, PULLS } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const tau = M.STROBE;
const deg = r => (r * 180 / Math.PI).toFixed(1);

// ---------- small SVG charts for pages 1.7–1.10 (live parts are updated in main.js) ----------
const CW = 420, CH = 86, CP = { l: 40, r: 12, t: 9, b: 19 };
export const KR = {
  rain: { x0: 0, x1: 30, y0: 0, y1: 90 },
  map: { x0: -2, x1: 16, y0: 0, y1: 24 },
  pa: { x0: 0, x1: 5, y0: 0, y1: 6 }, pv: { x0: 0, x1: 5, y0: 0, y1: 12 }, px: { x0: 0, x1: 5, y0: 0, y1: 45 },
  cx: { x0: 0, x1: 2, y0: -3, y1: 3 }, cv: { x0: 0, x1: 2, y0: -3, y1: 9 }, ca: { x0: 0, x1: 2, y0: 0, y1: 12 },
};
export const KC = {
  sx: (x, R) => CP.l + (x - R.x0) / (R.x1 - R.x0) * (CW - CP.l - CP.r),
  sy: (y, R) => CP.t + (1 - (y - R.y0) / (R.y1 - R.y0)) * (CH - CP.t - CP.b),
};
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
function kchart(R, { series, xlabel, ylabel, label, live = '', marks = [] }) {
  const sx = x => KC.sx(x, R), sy = y => KC.sy(y, R);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = R.y0 < 0 ? `<line class="zero" x1="${CP.l}" x2="${CW - CP.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const fmt = v => (v < 0 ? '−' : '') + Math.abs(v);
  return `<svg class="chart" viewBox="0 0 ${CW} ${CH}" role="img" aria-label="${label}">
    <rect class="frame" x="${CP.l}" y="${CP.t}" width="${CW - CP.l - CP.r}" height="${CH - CP.t - CP.b}"/>${zero}${live}${paths}${mk}
    <text class="ax" x="${CP.l - 6}" y="${sy(R.y1) + 4}" text-anchor="end">${fmt(R.y1)}</text><text class="ax" x="${CP.l - 6}" y="${sy(R.y0) + 4}" text-anchor="end">${fmt(R.y0)}</text>
    <text class="ax" x="${CP.l}" y="${CH - 7}">${R.x0}</text><text class="ax" x="${CW - CP.r}" y="${CH - 7}" text-anchor="end">${R.x1}</text>
    <text class="lab" x="${CP.l + 6}" y="${CP.t + 13}">${ylabel}</text><text class="ax" x="${(CP.l + CW - CP.r) / 2}" y="${CH - 7}" text-anchor="middle">${xlabel}</text>
  </svg>`;
}
// live pieces: a shaded area (filled by main.js), a red tangent, a cursor
const AREA = k => `<path data-area="${k}" style="fill:rgba(229,72,77,.18);stroke:none"/>`;
const TAN = k => `<line data-tan="${k}" style="stroke:${COLOR.red};stroke-width:1.4"/>`;
const CUR = k => `<circle class="cursor" r="4.5" data-cursor="${k}"/>`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Kinematika", sub: "deskripsi gerak",
    body: `
      <p class="lede">Kinematika menggambarkan gerak dengan tiga besaran: di mana sesuatu berada, seberapa cepat ia bergerak, dan bagaimana hal itu berubah. Kinematika tidak menanyakan penyebabnya.</p>
      <p>Semua yang ada di bab ini berasal dari satu bola yang dilempar lurus ke atas dengan laju ${f(M.VY0)} m/s. Begitu lepas dari tangan, satu-satunya gaya yang bekerja padanya adalah gravitasi, sehingga bola berada dalam <b>jatuh bebas</b>. Itu berlaku saat naik maupun saat turun.</p>
      <p>Bola naik selama ${f(M.T / 2)} s, berhenti pada ketinggian ${f(M.H)} m, dan mendarat ${f(M.T)} s setelah dilempar. Gambar berjalan dengan kecepatan setengahnya.</p>`,
    cam: { target: [-1.0, 2.7, 0], az: 22, el: 7, dist: 21 }, lit: 'ball', look: { strobe: 1, level: 1 },
    fig: "Bola dilempar lurus ke atas",
  },
  {
    kicker: '1.1', title: "Posisi", sub: "perpindahan dan jarak",
    body: `
      <p class="lede"><b>Posisi</b> <i>y</i> adalah letak bola, diukur dari suatu titik asal. Di sini titik asalnya adalah titik lempar, dan arah ke atas bernilai positif.</p>
      <p><b>Perpindahan</b> Δ<i>y</i> = <i>y</i><sub>f</sub> − <i>y</i><sub>0</sub> adalah perubahan posisi bersih. Perpindahan adalah vektor: punya besar dan arah (panah hitam di samping sumbu).</p>
      <p><b>Jarak</b> adalah panjang total lintasan. Jarak adalah skalar dan tidak pernah negatif.</p>
      <table class="data">
        <tr><th></th><th>perpindahan</th><th>jarak</th></tr>
        <tr><td>lempar → puncak</td><td>+${f(M.H)} m</td><td>${f(M.H)} m</td></tr>
        <tr><td>lempar → mendarat</td><td>0.00 m</td><td>${f(2 * M.H)} m</td></tr>
      </table>`,
    cam: { target: [-0.3, 2.9, 0], az: -16, el: 6, dist: 15 }, lit: 'staff', look: { disp: 1 },
    fig: "Sumbu posisi",
  },
  {
    kicker: '1.2', title: "Kecepatan", sub: "dan laju, yang tidak sama",
    body: `
      <p class="lede"><b>Kecepatan</b> ${tex.inline(String.raw`v = \frac{\Delta y}{\Delta t}`)} adalah seberapa cepat posisi berubah, beserta arahnya. <b>Laju</b> adalah besarnya, tanpa arah.</p>
      <p>Panah itu adalah kecepatan. Ia mulai dari +${f(M.VY0)} m/s, mengecil sampai nol di puncak, lalu membesar menunjuk ke bawah sampai −${f(M.VY0)} m/s saat mendarat. Laju saat dilempar dan saat mendarat sama; kecepatannya tidak.</p>
      <p>Pembedaan yang sama berlaku untuk rata-rata selama seluruh penerbangan:</p>
      <table class="data">
        <tr><td>kecepatan rata-rata</td><td>${tex.inline(String.raw`\Delta y/\Delta t = 0 / ${f(M.T)} = 0\ \text{m/s}`)}</td></tr>
        <tr><td>laju rata-rata</td><td>${tex.inline(String.raw`\text{distance}/\Delta t = ${f(2 * M.H)} / ${f(M.T)} = ${f(2 * M.H / M.T)}\ \text{m/s}`)}</td></tr>
      </table>`,
    cam: { target: [0.1, 3.0, 0.2], az: 24, el: 8, dist: 18 }, lit: 'vArrow', look: {},
    fig: "Kecepatan",
  },
  {
    kicker: '1.3', title: "Percepatan", sub: "laju perubahan kecepatan",
    body: `
      <p class="lede"><b>Percepatan</b> ${tex.inline(String.raw`a = \frac{\Delta v}{\Delta t}`)}. Untuk bola ini nilainya −${f(M.G)} m/s² sepanjang waktu: saat naik, di puncak, dan saat turun. Panah merahnya tidak pernah berubah.</p>
      <p>Bola-bola samar adalah foto stroboskopik, satu setiap ${f(tau, 1)} s. Saat naik, jarak antarbola mengecil sebesar <i>g</i>τ² = ${f(M.G * tau * tau)} m setiap kali. Saat turun, bayangan bola mendarat tepat pada ketinggian yang sama.</p>
      <p><b>Dipercepat atau diperlambat?</b> Bandingkan tandanya. Saat <i>v</i> dan <i>a</i> berlawanan tanda, bola melambat (saat naik). Saat tandanya sama, bola bertambah cepat (saat turun). Keduanya adalah percepatan. Tidak ada “perlambatan” yang terpisah.</p>
      <p class="live" id="live-sign"></p>`,
    cam: { target: [0.1, 2.75, 0], az: -6, el: 5, dist: 15.5 }, lit: 'aArrow', look: { strobe: 1 },
    fig: "Stroboskop, setiap " + tau.toFixed(1) + ' s',
  },
  {
    kicker: '1.4', title: "Grafik gerak", sub: "gradien dan luas daerah",
    body: `
      <p class="lede">Ketiga grafik menggambarkan penerbangan yang sama. Grafik posisi digambar sesuai skala: tingginya adalah ketinggian bola yang sebenarnya.</p>
      <ul class="rules">
        <li>kemiringan <i>x</i>–<i>t</i> = kecepatan</li>
        <li>kemiringan <i>v</i>–<i>t</i> = percepatan</li>
        <li>luas di bawah <i>v</i>–<i>t</i> = perpindahan</li>
        <li>luas di bawah <i>a</i>–<i>t</i> = perubahan kecepatan</li>
      </ul>
      <p>Percepatan konstan menghasilkan garis <i>a</i>–<i>t</i> yang datar, garis <i>v</i>–<i>t</i> yang lurus, dan parabola untuk <i>x</i>–<i>t</i>. Setiap grafik berpangkat satu tingkat lebih rendah daripada grafik di atasnya.</p>
      <p class="hintline">Klik sebuah grafik untuk melihat kemiringan dan luasnya.</p>`,
    cam: { target: [-7.6, 3.0, -1.0], az: 0, el: 3, dist: 40 }, lit: 'boardX', look: { level: 1 },
    fig: "Posisi, kecepatan, dan percepatan terhadap waktu",
  },
  {
    kicker: '1.5', title: "Persamaan kinematika", sub: "hanya untuk percepatan konstan",
    body: `
      <p class="lede">Lima besaran menggambarkan gerak ini: Δ<i>y</i>, <i>v</i><sub>0</sub>, <i>v</i>, <i>a</i>, <i>t</i>. Setiap persamaan tidak memuat satu besaran, jadi pilih persamaan yang tidak memuat besaran yang tidak kamu ketahui dan tidak kamu perlukan.</p>
      <table class="data eqs">
        <tr><th>persamaan</th><th>tidak memuat</th></tr>
        <tr><td>${tex.inline(String.raw`v = v_0 + at`)}</td><td>Δ<i>y</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = v_0 t + \tfrac12 at^2`)}</td><td><i>v</i></td></tr>
        <tr><td>${tex.inline(String.raw`v^2 = v_0^2 + 2a\Delta y`)}</td><td><i>t</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = \tfrac12(v_0 + v)t`)}</td><td><i>a</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = vt - \tfrac12 at^2`)}</td><td><i>v</i><sub>0</sub></td></tr>
      </table>
      <p>Seberapa tinggi bola naik? Di puncak <i>v</i> = 0, dan <i>t</i> tidak diperlukan: 0 = ${f(M.VY0)}² + 2(−${f(M.G)})Δ<i>y</i>, sehingga Δ<i>y</i> = ${f(M.H)} m.</p>`,
    cam: { target: [-3.2, 3.1, -0.4], az: 20, el: 15, dist: 34 }, lit: 'ball', look: { level: 1 },
    fig: "Satu lintasan, lima besaran",
  },
  {
    kicker: '1.6', title: "Gerak parabola", sub: "dua gerak sekaligus",
    body: `
      <p class="lede">Bola kedua dilempar pada saat yang sama dengan kecepatan ke atas yang sama, ${f(M.VY0)} m/s, ditambah ${f(M.VX)} m/s ke samping.</p>
      <p>Bola ini selalu sejajar dengan bola pertama dan mendarat pada saat yang sama. Gerak vertikalnya adalah jatuh bebas, dan kecepatan ke samping tidak mengubahnya. Bayangannya di lantai bergerak dengan langkah sama besar, ${f(M.VX * tau)} m: gerak horizontalnya beraturan.</p>
      <table class="data cols">
        <tr><th>horizontal · beraturan</th><th>vertikal · jatuh bebas</th></tr>
        <tr><td><i>v</i><sub>x</sub> = ${f(M.VX)} m/s</td><td><i>v</i><sub>0</sub> = ${f(M.VY0)} m/s, <i>v</i> = −${f(M.VY0)} m/s</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta x = v_x t = ${f(M.RANGE, 1)}\ \text{m}`)}</td><td><i>a</i> = −${f(M.G)} m/s², Δ<i>y</i> = 0</td></tr>
        <tr><td><i>t</i> = ${f(M.T)} s</td><td><i>t</i> = ${f(M.T)} s</td></tr>
      </table>
      <p>Di puncak, hanya komponen vertikal <i>v</i><sub>y</sub> yang nol. Bola tetap bergerak ke samping dengan ${f(M.VX)} m/s.</p>`,
    cam: { target: [4.6, 2.7, 0.6], az: -16, el: 13, dist: 33 }, lit: 'projV', look: { proj: 1, comp: 1 },
    fig: "Ketinggian sama, setiap saat",
  },
  {
    kicker: '1.7', title: "Kerangka acuan", sub: "kecepatan bergantung pada pengamatnya",
    body: `
      <p class="lede">Setiap kecepatan diukur relatif terhadap sesuatu. Hujan jatuh ${f(M.RAIN.vr, 1)} m/s lurus ke bawah relatif terhadap jalan; dari mobil yang melaju ${f(M.RAIN.vc, 1)} m/s, hujan tampak miring dengan laju ${f(M.vlen(M.V_RC))} m/s.</p>
      <p>Tulis <i>v</i><sub>AB</sub> untuk “A relatif terhadap B” (R hujan, C mobil, G tanah). Kecepatan-kecepatan ini dirangkai, dengan huruf dalam yang sama:</p>
      <div class="eq">${tex(String.raw`v_\text{AC} = v_\text{AB} + v_\text{BC}`)}</div>
      <p>Jadi <i>v</i><sub>RC</sub> = <i>v</i><sub>RG</sub> + <i>v</i><sub>GC</sub>, dijumlahkan ujung ke pangkal. Menukar huruf membalik arah panah: dari mobil, jalan bergerak mundur, <i>v</i><sub>GC</sub> = −<i>v</i><sub>CG</sub>. Kedua komponen saling tegak lurus, sehingga ${tex.inline(String.raw`|v_\text{RC}| = \sqrt{${f(M.RAIN.vc, 1)}^2 + ${f(M.RAIN.vr, 1)}^2} = ${f(M.vlen(M.V_RC))}\ \text{m/s}`)}, pada ${tex.inline(String.raw`\tan\theta = \frac{${f(M.RAIN.vc, 1)}}{${f(M.RAIN.vr, 1)}}`)}, θ = ${f(M.RAIN_ANGLE, 1)}° dari vertikal. Makin cepat mobil, makin miring hujan:</p>
      <div class="charts">${kchart(KR.rain, { xlabel: "laju mobil (m/s)", ylabel: "kemiringan θ dari vertikal (°)", label: "Kemiringan hujan, dilihat dari mobil, terhadap kecepatan mobil",
        series: [{ pts: samples(60, 0, 30, M.rainAngleAt) }], marks: [[M.RAIN.vc, M.RAIN_ANGLE, `${f(M.RAIN_ANGLE, 1)}°`, 8, 16]] })}</div>
      <p class="hintline">Digambar 1:1. Panah ${(RAIN_V * 100).toFixed(0)} cm per m/s. ¼ kecepatan. Klik segitiga untuk melihat sudutnya.</p>`,
    cam: { target: [ST.rain + 11, 2.3, 0], az: -8, el: 10, dist: 60 }, lit: 'rainSum', look: {}, scene: 'rain',
    fig: "Hujan yang sama, dua kerangka",
  },
  {
    kicker: '1.8', title: "Menyeberangi sungai", sub: "dua kecepatan, dijumlahkan ujung ke pangkal",
    body: `
      <p class="lede">Kecepatan perahu relatif terhadap tepi sungai adalah kecepatannya terhadap air ditambah kecepatan air relatif terhadap tepi sungai:</p>
      <div class="eq">${tex(String.raw`v_\text{BS} = v_\text{BW} + v_\text{WS}`)}</div>
      <p>Kedua perahu melaju ${f(M.RIVER.vb, 1)} m/s terhadap air yang mengalir ${f(M.RIVER.vw, 1)} m/s, menyeberangi ${M.RIVER.w} m.</p>
      <table class="data">
        <tr><th>m/s, s, m</th><th>diarahkan lurus ke seberang</th><th>diarahkan ${deg(M.AIM_UP)}° ke hulu</th></tr>
        <tr><td>laju</td><td>${tex.inline(String.raw`\sqrt{${f(M.RIVER.vb, 1)}^2 + ${f(M.RIVER.vw, 1)}^2} = ${f(M.vlen(M.vBS(0)))}`)}</td><td>${tex.inline(String.raw`\sqrt{${f(M.RIVER.vb, 1)}^2 - ${f(M.RIVER.vw, 1)}^2} = ${f(M.vlen(M.vBS(M.AIM_UP)))}`)}</td></tr>
        <tr><td>waktu</td><td>${tex.inline(String.raw`${M.RIVER.w}/${f(M.RIVER.vb, 1)} = ${f(M.crossTime(0), 1)}\ \text{s}`)}</td><td>${tex.inline(String.raw`${M.RIVER.w}/${f(M.vBS(M.AIM_UP)[1], 1)} = ${f(M.crossTime(M.AIM_UP), 1)}\ \text{s}`)}</td></tr>
        <tr><td>hanyutan</td><td>${tex.inline(String.raw`${f(M.RIVER.vw, 1)} \times ${f(M.crossTime(0), 1)} = ${f(M.drift(0), 1)}\ \text{m}`)}</td><td>0 m</td></tr>
      </table>
      <p>Hanya komponen yang menyeberang yang membawa perahu sampai, jadi lurus ke seberang paling cepat; arus hanya membawanya ke hilir. Agar mendarat tepat di seberang, arahkan ke hulu sampai ${tex.inline(String.raw`\sin\theta = \frac{${f(M.RIVER.vw, 1)}}{${f(M.RIVER.vb, 1)}}`)}.</p>
      <div class="charts">${kchart(KR.map, { xlabel: "searah arus (m)", ylabel: "menyeberang (m)", label: "Lintasan kedua perahu dilihat dari atas",
        live: CUR('boatA') + CUR('boatB'), series: [{ pts: [[0, 0], [M.drift(0), M.RIVER.w]], tag: [8.6, 12.5, "lurus menyeberang"] }, { pts: [[0, 0], [0, M.RIVER.w]], tag: [0.3, 3, 'upstream'] }] })}</div>
      <p class="hintline">Digambar 1 m = ${(RIV.s * 100).toFixed(0)} cm. Panah ${(RIV.v * 100).toFixed(0)} cm per m/s. Ditampilkan dengan kecepatan ${M.RIVER.rate}×.</p>`,
    cam: { target: [ST.river - 1.7, 0, 0.3], az: -4, el: 44, dist: 40 }, lit: 'boatA', look: {}, scene: 'river',
    fig: "Diarahkan ke satu arah, terbawa ke arah lain",
  },
  {
    kicker: "1.9 · AP Physics C", title: "Kinematika dengan kalkulus", sub: "saat percepatan berubah",
    body: `
      <p class="lede">Persamaan pada 1.5 membutuhkan <i>a</i> konstan. Percepatan mobil ini, <i>a</i> = ${f(M.PULL.a0, 1)} − ${f(M.PULL.k, 1)}<i>t</i> m/s², menurun hingga nol pada <i>t</i><sub>1</sub> = ${f(M.T1)} s, jadi gunakan integral. Mobil mulai dari diam di garis start: <i>v</i><sub>0</sub> = 0, <i>x</i><sub>0</sub> = 0.</p>
      <div class="eq">${tex(String.raw`v = v_0 + \int a\,dt = ${f(M.PULL.a0, 1)}t - ${f(M.PULL.k / 2)}t^2 \quad\rightarrow\quad ${f(M.V1, 1)}\ \text{m/s}`)}</div>
      <div class="eq">${tex(String.raw`x = x_0 + \int v\,dt = ${f(M.PULL.a0 / 2, 1)}t^2 - ${f(M.PULL.k / 6)}t^3 \quad\rightarrow\quad ${f(M.X1, 1)}\ \text{m}`)}</div>
      <div class="charts">
        ${kchart(KR.pa, { xlabel: "t (s)", ylabel: "a (m/s²) · luas = Δv", label: "Percepatan terhadap waktu, luas diarsir", live: AREA('pa') + CUR('pa'), series: [{ pts: samples(100, 0, 5, M.pa) }] })}
        ${kchart(KR.pv, { xlabel: "t (s)", ylabel: "v (m/s) · luas = Δx, gradien = a", label: "Kecepatan terhadap waktu, luas diarsir", live: AREA('pv') + TAN('pv') + CUR('pv'), series: [{ pts: samples(100, 0, 5, M.pv) }] })}
        ${kchart(KR.px, { xlabel: "t (s)", ylabel: "x (m) · gradien = v", label: "Posisi terhadap waktu beserta garis singgungnya", live: TAN('px') + CUR('px'), series: [{ pts: samples(100, 0, 5, M.px) }] })}
      </div>
      <p class="hintline">Berarsir = integral, merah = turunan. 1 m digambar sebagai ${(PULLS.s * 100).toFixed(0)} cm.</p>`,
    cam: { target: [ST.pull + 4.4, 0.3, 0], az: -8, el: 24, dist: 22 }, lit: 'pull', look: {}, scene: 'pull',
    fig: "a = " + M.PULL.a0.toFixed(1) + ' − ' + M.PULL.k.toFixed(1) + 't',
  },
  {
    kicker: "1.10 · AP Physics C", title: "Gerak dari x(t)", sub: "turunkan ke bawah, integralkan ke atas",
    body: `
      <p class="lede">Jika <i>x</i>(<i>t</i>) diketahui, diferensialkan. Untuk <i>x</i> = <i>t</i>³ − 3<i>t</i>:</p>
      <div class="eq">${tex(String.raw`v = 3t^2 - 3 \qquad a = 6t`)}</div>
      <p>Partikel mulai ke kiri dengan ${f(-M.cv(0))} m/s dan berbalik pada <i>t</i> = ${f(M.T_TURN)} s, <i>x</i> = ${f(M.cx(M.T_TURN))} m. Selama 2 s: perpindahan ${f(M.cx(2))} m, jarak tempuh ${f(M.cdist(2))} m.</p>
      <p><b>Kembali ke atas</b> membutuhkan syarat awal: dari <i>a</i> = 6<i>t</i>, <i>v</i> = 3<i>t</i>² + <i>C</i><sub>1</sub> dan <i>x</i> = <i>t</i>³ + <i>C</i><sub>1</sub><i>t</i> + <i>C</i><sub>2</sub>; <i>v</i>(0) = −3 dan <i>x</i>(0) = 0 memberikan <i>C</i><sub>1</sub> = −3, <i>C</i><sub>2</sub> = 0.</p>
      <div class="charts">
        ${kchart(KR.cx, { xlabel: "t (s)", ylabel: "x (m) · gradien = v", label: "Posisi terhadap waktu", live: TAN('cx') + CUR('cx'), series: [{ pts: samples(100, 0, 2, M.cx) }] })}
        ${kchart(KR.cv, { xlabel: "t (s)", ylabel: "v (m/s) · luas = Δx", label: "Kecepatan terhadap waktu, luas bertanda diarsir", live: AREA('cv') + CUR('cv'), series: [{ pts: samples(100, 0, 2, M.cv) }] })}
        ${kchart(KR.ca, { xlabel: "t (s)", ylabel: "a (m/s²) · luas = Δv", label: "Percepatan terhadap waktu, luas diarsir", live: AREA('ca') + CUR('ca'), series: [{ pts: samples(100, 0, 2, M.ca) }] })}
      </div>
      <p class="hintline">Setiap 0.2 s; perjalanan kembali digambar di depan.</p>`,
    cam: { target: [ST.cube + 0.25, 0.25, 0], az: -6, el: 28, dist: 19.5 }, lit: 'bead', look: {}, scene: 'cube',
    fig: "x = t³ − 3t",
  },
];

// ---------- click a concept: what it breaks into ----------
const sign = v => v > 1e-9 ? '+' : v < -1e-9 ? '−' : '';
export const PLATES = {
  ball: { text: `Bola dalam jatuh bebas. Tidak ada yang mendorongnya ke atas setelah dilempar; bola naik hanya karena masih bergerak ke atas, dan gravitasi mengubah kecepatannya sebesar ${M.G.toFixed(2)} m/s setiap detik.`,
    facts: t => [['time', `${t.toFixed(2)} s`], ["posisi y", `${M.y(t).toFixed(2)} m`], ["kecepatan v", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["percepatan a", `−${M.G.toFixed(2)} m/s²`]] },
  staff: { text: `Garis vertikal adalah sumbu posisi. Nolnya adalah titik lemparan. Tanda pendek bergerak pada ketinggian bola; panah hitam adalah perpindahan dari nol, dan kembali menjadi nol saat bola mendarat, padahal bola telah menempuh jarak ${(2 * M.H).toFixed(2)} m.`,
    facts: t => [["posisi y", `${M.y(t).toFixed(2)} m`], ['displacement', `${sign(M.y(t))}${Math.abs(M.y(t)).toFixed(2)} m`], ["jarak sejauh ini", `${M.distance(t).toFixed(2)} m`]] },
  vArrow: { text: `Panjang panah adalah laju dan arahnya adalah tanda kecepatan. Panah digambar dengan skala tetap, jadi dua kali lebih cepat berarti dua kali lebih panjang.`,
    facts: t => [['velocity', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ['speed', `${Math.abs(M.vy(t)).toFixed(2)} m/s`], ['direction', M.vy(t) > 1e-9 ? 'up' : M.vy(t) < -1e-9 ? 'down' : "tidak ada, sesaat"]] },
  aArrow: { text: `Percepatannya sama pada setiap saat, jadi panah ini tidak pernah berubah. Apakah bola bertambah cepat atau melambat bergantung pada tanda kecepatan dibandingkan dengan percepatan.`,
    facts: t => [['acceleration', `−${M.G.toFixed(2)} m/s²`], ['velocity', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["jadi bola", M.vy(t) > 1e-9 ? "melambat" : M.vy(t) < -1e-9 ? "bertambah cepat" : "di puncak"]] },
  boardX: { text: `Garis merah adalah garis singgung pada saat ini. Kemiringannya (naik per jalan) adalah kecepatan: curam saat dilempar, datar di puncak, curam ke arah sebaliknya saat mendarat.`,
    facts: t => [["gradien = v", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`]] },
  boardV: { text: `Garis lurus, jadi kemiringannya (percepatan) konstan. Luas berarsir antara garis dan nol adalah perpindahan sejauh ini. Luas di bawah nol dihitung negatif, sehingga saat mendarat kedua bagian saling meniadakan.`,
    facts: t => [["gradien = a", `−${M.G.toFixed(2)} m/s²`], ["luas = Δy", `${sign(M.areaUnderV(t))}${Math.abs(M.areaUnderV(t)).toFixed(2)} m`]] },
  boardA: { text: `Garis datar: percepatan konstan. Luas berarsir adalah perubahan kecepatan sejauh ini, a·t.`,
    facts: t => [["luas = Δv", `${t > 0 ? '−' : ''}${(M.G * t).toFixed(2)} m/s`], ["v = v₀ + Δv", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`]] },
  proj: { text: `Dua gerak bebas sekaligus: beraturan ke samping, jatuh bebas naik dan turun. Masing-masing adalah soal satu dimensi dengan persamaannya sendiri. Keduanya hanya berbagi waktu.`,
    facts: t => [['x', `${M.x(t).toFixed(2)} m`], ['y', `${M.y(t).toFixed(2)} m`], ['time', `${t.toFixed(2)} s`]] },
  projV: { text: `Panah kecepatan terurai menjadi komponen horizontal yang tidak pernah berubah dan komponen vertikal yang berperilaku persis seperti kecepatan bola pertama. Jumlahkan ujung ke pangkal dan kamu mendapatkan kembali panah semula.`,
    facts: t => [['vₓ', `${M.VX.toFixed(2)} m/s`], ['v_y', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["laju √(vₓ² + v_y²)", `${Math.hypot(M.VX, M.vy(t)).toFixed(2)} m/s`]] },
  shadow: { text: `Cahaya dari tepat di atas meratakan gerak ke lantai. Yang tersisa adalah gerak horizontal: langkah sama besar dalam waktu yang sama, karena tidak ada yang bekerja ke samping.`,
    facts: t => [["Δx sejauh ini", `${M.x(t).toFixed(2)} m`], ["langkah tiap " + M.STROBE.toFixed(1) + ' s', `${(M.VX * M.STROBE).toFixed(2)} m`]] },
  rainRoad: { text: `Dari jalan, setiap tetes jatuh lurus ke bawah dengan ${M.RAIN.vr.toFixed(1)} m/s dan mobil melaju di bawahnya dengan ${M.RAIN.vc.toFixed(1)} m/s. Tidak ada yang miring di sini.`,
    facts: () => [["mobil, v_CG", `${M.RAIN.vc.toFixed(2)} m/s ke depan`], ["hujan, v_RG", `${M.RAIN.vr.toFixed(2)} m/s ke bawah`], ["lintasan setetes hujan", 'vertical']] },
  rainCar: { text: `Dari mobil, mobil dalam keadaan diam. Jalan mengalir mundur dengan ${M.RAIN.vc.toFixed(1)} m/s, dan setiap tetes tetap bergerak ke bawah sambil juga bergerak mundur bersama jalan, sehingga jejaknya miring.`,
    facts: () => [["hujan, v_RC", `${M.vlen(M.V_RC).toFixed(2)} m/s`], ["kemiringan dari vertikal", `${M.RAIN_ANGLE.toFixed(1)}°`], ["jalan, v_GC", `${M.RAIN.vc.toFixed(2)} m/s ke belakang`], ['car', "0 m/s"]] },
  rainSum: { text: `Ujung ke pangkal: mulai dari kecepatan hujan terhadap tanah, lalu tambahkan kecepatan tanah relatif terhadap mobil. Panah dari pangkal pertama ke ujung terakhir adalah hujan yang dilihat dari mobil.`,
    facts: () => [["bagian horizontal", `${M.V_RC[0].toFixed(2).replace('-', '−')} m/s`], ["bagian vertikal", `${M.V_RC[1].toFixed(2).replace('-', '−')} m/s`], ['|v_RC|', `${M.vlen(M.V_RC).toFixed(2)} m/s`], ["tan θ = 10.0 / 7.0", `θ = ${M.RAIN_ANGLE.toFixed(1)}°`]] },
  river: { text: `Air bergerak ${M.RIVER.vw.toFixed(1)} m/s relatif terhadap tepi sungai. Apa pun yang mengapung, seperti daun-daun ini atau perahu, terbawa dengan laju itu di samping geraknya sendiri terhadap air.`,
    facts: (t, s) => [["arus sungai, v_WS", `${M.RIVER.vw.toFixed(2)} m/s ke hilir`], ['width', `${M.RIVER.w} m`], ['time', `${s.river.t.toFixed(1)} s`]] },
  boatA: { text: `Diarahkan lurus ke seberang, perahu mencapai sisi seberang dalam w/v_b = ${M.crossTime(0).toFixed(1)} s, yang tercepat, tetapi arus membawanya ${M.drift(0).toFixed(1)} m ke hilir. Perahu menghadap ke satu arah dan bergerak ke arah lain.`,
    facts: (t, s) => boatFacts(0, s.river.t) },
  boatB: { text: `Diputar ${deg(M.AIM_UP)}° ke hulu, komponen hulunya (${M.RIVER.vb.toFixed(1)} sin θ = ${M.RIVER.vw.toFixed(1)} m/s) meniadakan arus. Perahu mendarat lurus ke seberang, tetapi hanya tersisa ${M.vBS(M.AIM_UP)[1].toFixed(1)} m/s untuk menyeberang, sehingga butuh ${M.crossTime(M.AIM_UP).toFixed(1)} s.`,
    facts: (t, s) => boatFacts(M.AIM_UP, s.river.t) },
  pull: { text: `Percepatannya tidak konstan, jadi persamaan kinematika pada 1.5 tidak berlaku. Kecepatannya adalah luas di bawah a–t sejauh ini, dan posisinya adalah luas di bawah v–t. Jarak antar garis tepi terus bertambah, tetapi makin kecil setiap kali, hingga sama besar saat a = 0.`,
    facts: (t, s) => { const u = s.pull.t; return [['time', `${u.toFixed(2)} s`], ["x = ∫v dt", `${M.px(u).toFixed(2)} m`], ["v = ∫a dt", `${M.pv(u).toFixed(2)} m/s`], ['a', `${M.pa(u).toFixed(2)} m/s²`]]; } },
  pullA: { text: `a = ${M.PULL.a0.toFixed(1)} − ${M.PULL.k.toFixed(1)}t: kemiringan grafik v–t, turun tetap hingga nol pada t₁ = ${M.T1.toFixed(2)} s. Laju perubahannya, da/dt = −${M.PULL.k.toFixed(1)} m/s³, disebut sentakan (jerk).`,
    facts: (t, s) => { const u = s.pull.t; return [["a = dv/dt", `${M.pa(u).toFixed(2)} m/s²`], ['da/dt', u < M.T1 ? `−${M.PULL.k.toFixed(2)} m/s³` : '0'], ["luas sejauh ini = v", `${M.pv(u).toFixed(2)} m/s`]]; } },
  bead: { text: `x = t³ − 3t. Diferensialkan sekali untuk kecepatan, dua kali untuk percepatan. Di titik balik, v = 0 tetapi a = ${M.ca(M.T_TURN).toFixed(1)} m/s²: kecepatan nol tidak berarti percepatan nol.`,
    facts: (t, s) => { const u = s.cube.t, v = M.cv(u), a = M.ca(u); return [['time', `${u.toFixed(2)} s`], ['x', `${f(M.cx(u))} m`], ["v = 3t² − 3", `${f(v)} m/s`], ["a = 6t", `${f(a)} m/s²`], ["jadi benda", Math.abs(v) < 0.02 ? "berbalik arah" : v * a > 0 ? "bertambah cepat" : a === 0 ? "a = 0, sesaat" : "melambat"]]; } },
  cubeLine: { text: `Panah hitam adalah perpindahan dari awal. Partikel bergerak 2 m ke kiri lalu 4 m ke kanan: perpindahan pada 2 s adalah +2 m, tetapi jarak tempuhnya 6 m.`,
    facts: (t, s) => { const u = s.cube.t; return [["posisi x", `${f(M.cx(u))} m`], ['displacement', `${f(M.cx(u))} m`], ["jarak sejauh ini", `${M.cdist(u).toFixed(2)} m`]]; } },
};
function boatFacts(phi, t) {
  const tt = Math.min(t, M.crossTime(phi)), [dx, dy] = M.boatPos(phi, t);
  return [['time', `${tt.toFixed(1)} s`], ['across', `${dy.toFixed(1)} dari ${M.RIVER.w} m`], ['downstream', `${Math.abs(dx) < 0.05 ? '0.0' : dx.toFixed(1)} m`], ["laju |v_BS|", `${M.vlen(M.vBS(phi)).toFixed(2)} m/s`], ['lands', `${M.crossTime(phi).toFixed(1)} s, ${Math.abs(M.drift(phi)) < 0.05 ? '0.0' : M.drift(phi).toFixed(1)} m ke bawah`]];
}


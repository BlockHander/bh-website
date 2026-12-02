// Chapter 9, page by page (after the AP Physics C: E&M organizer, Unit 1). Text and a chart on
// the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, S, E_SCALE, F_SCALE, PL } from './world.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const p = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** p; return `${m.toFixed(n)} × 10<sup>${p < 0 ? '−' + -p : p}</sup>`; };
const sciT = (x, n = 2) => { const p = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** p; return `${m.toFixed(n)} \\times 10^{${p < 0 ? '−' + -p : p}}`; };   // sci() as LaTeX
const cm = x => (x * 100).toFixed(0);
const kNC = x => (x / 1000).toFixed(2);

// ---------- small SVG charts for the left page ----------
const W = 420, H = 150, P = { l: 44, r: 14, t: 16, b: 30 };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursor, label }) {
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
const curve = (x0, x1, fn, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, fn(x)]; });
const clip = (y, y1) => Math.min(y, y1);
// chart ranges shared with main.js (live cursors)
export const RANGE = {
  induce: { x0: 0, x1: Math.ceil(M.INDUCE.run), y0: -1, y1: 4 },
  coulomb: { x0: 15, x1: 50, y0: 0, y1: 4 },
  line: { x0: 10, x1: 40, y0: -0.4, y1: 0.3 },
  field: { x0: 5, x1: 35, y0: 0, y1: 4 },
  dipole: { x0: 10, x1: 50, y0: 0, y1: 2 },
  rod: { x0: 0, x1: 40, y0: 0, y1: 4 },
  ring: { x0: 0, x1: 60, y0: 0, y1: 1.5 },
  plates: { x0: 0, x1: 12, y0: 0, y1: 14 },
};
const at = (k, x = 0, y = 0.4) => [STATIONS[k] + x, y, 0];
const R = RANGE;

const pairF = r => M.coulomb(M.PAIR.q1, M.PAIR.q2, r);
const inducedSeries = () => curve(0, M.INDUCE.run, t => M.induce(t).Qnet / M.nC, 200);

export const PAGES = [
  {
    kicker: "Bab 9", title: "Muatan listrik", sub: "dihitung dalam elektron",
    body: `
      <p class="lede">Atom tersusun dari bagian-bagian bermuatan: <b>proton</b> (+) di inti, <b>elektron</b> (−) di sekelilingnya, dan neutron yang netral. Muatan sejenis tolak-menolak; muatan berlawanan tarik-menarik.</p>
      <table class="data">
        <tr><th>partikel</th><th>muatan</th><th>massa</th></tr>
        <tr><td>proton</td><td>+<i>e</i></td><td>${sci(M.MP)} kg</td></tr>
        <tr><td>elektron</td><td>−<i>e</i></td><td>${sci(M.ME)} kg</td></tr>
        <tr><td>neutron</td><td>0</td><td>≈ <i>m</i><sub>p</sub></td></tr>
      </table>
      <div class="eq">${tex(String.raw`1\ e = ${sciT(M.QE)}\ \text{C}`)}</div>
      <p>Jumlah sama: <b>netral</b>. Elektron berlebih: <b>negatif</b>. Elektron kurang: <b>positif</b>. Saat memuati benda padat, hanya elektron yang berpindah, dan setiap muatan adalah kelipatan bulat dari <i>e</i>.</p>
      <p><b>Kekekalan muatan:</b> muatan tidak pernah dibuat atau dimusnahkan, hanya dipindahkan. Gosok sebatang batang dengan bulu, maka satu mendapat +<i>q</i>, yang lain −<i>q</i>.</p>
      <p class="hintline">Klik atom untuk menemukan elektron ekstra dan elektron yang hilang.</p>`,
    cam: { target: at('charge', 0, 0.3), az: -14, el: 10, dist: 25 }, lit: 'atoms', scene: 'atoms', look: {},
    fig: "Netral, negatif, positif",
  },
  {
    kicker: '9.1', title: "Memberi muatan pada benda", sub: "empat cara memindahkan elektron",
    body: `
      <p class="lede">Pemuatan tidak pernah membuat muatan. Ia memindahkan elektron ke, dari, atau melintasi sebuah benda.</p>
      <table class="data">
        <tr><td><b>gesekan</b></td><td>gosok bulu pada PVC: elektron berpindah</td></tr>
        <tr><td><b>konduksi</b></td><td>sentuh: menyebar pada logam, tetap di tempat pada isolator</td></tr>
        <tr><td><b>induksi</b></td><td>tanpa sentuhan: dorong elektron logam menjauh, lalu ardekan</td></tr>
        <tr><td><b>polarisasi</b></td><td>molekul isolator meregang menjadi dipol</td></tr>
      </table>
      <p>Batang ${f(M.ROD.Q / M.nC, 0)} nC mendekat hingga jarak ${cm(M.ROD.near)} cm. Elektron bebas bola berkumpul di sisi yang jauh; pengardean membuatnya bisa lepas. Bola tetap bermuatan <b>+${f(M.QG / M.nC)} nC</b>, berlawanan dengan batang.</p>
      <div class="charts">${chart({ ...R.induce, xlabel: "waktu (s)", ylabel: "muatan total bola (nC)", cursor: 'induce', label: "Muatan netto pada bola sepanjang siklus induksi",
        series: [{ pts: inducedSeries() }] })}</div>
      <p class="hintline">Ukuran manik menunjukkan muatan permukaan σ. Klik bola atau balon.</p>`,
    cam: { target: at('charging', -0.3, 0.4), az: -8, el: 8, dist: 32 }, lit: 'induce', scene: 'induce', look: {},
    fig: "Induksi dan polarisasi",
  },
  {
    kicker: '9.2', title: "Hukum Coulomb", sub: "kebalikan kuadrat",
    body: `
      <p class="lede">Gaya antara dua muatan titik bertambah besar seiring hasil kali muatan dan berkurang seiring kuadrat jarak.</p>
      <div class="eq">${tex(String.raw`F = \frac{k|q_1 q_2|}{r^2}`)}</div>
      <p>${tex.inline(String.raw`k = \frac{1}{4\pi\varepsilon_0}`)} = ${sci(M.K)} N·m²/C². Gunakan besar |<i>q</i>|; tanda hanya menunjukkan tarik-menarik atau tolak-menolak. Kedua gaya itu adalah pasangan hukum ketiga: sama besar, meskipun salah satu muatan dua kali muatan yang lain.</p>
      <div class="charts">${chart({ ...R.coulomb, xlabel: "jarak pisah r (cm)", ylabel: "gaya pada masing-masing (N)", cursor: 'coulomb', label: "Gaya terhadap jarak pisah, menurun sebagai satu per r kuadrat",
        series: [{ pts: curve(15, 50, x => clip(pairF(x / 100), 4)) }], marks: [[20, pairF(0.2), `${f(pairF(0.2))} N`], [40, pairF(0.4), `${f(pairF(0.4))} N`, -46, -8]] })}</div>
      <p><b>Seberapa kuat?</b> Beri dua orang bermassa ${M.PEOPLE.m} kg yang terpisah 1 m kelebihan proton 1% dibanding elektron: ${sci(M.PEOPLE.q)} C masing-masing, dan <i>F</i> = ${sci(M.PEOPLE.F)} N, cukup untuk mempercepat Bumi sebesar ${f(M.PEOPLE.a, 1)} m/s².</p>
      <p class="hintline">${S}× ukuran penuh; gaya ${cm(F_SCALE.coulomb)} cm per N. Klik untuk pasangan senama.</p>`,
    cam: { target: at('coulomb', 0, 0.1), az: -12, el: 8, dist: 13 }, lit: 'coulomb', scene: 'coulomb', look: {},
    fig: `+${M.PAIR.q1 / M.uC} μC dan −${-M.PAIR.q2 / M.uC} μC`,
  },
  {
    kicker: '9.3', title: "Gaya total", sub: "dan titik kesetimbangan",
    body: `
      <p class="lede">Dengan beberapa muatan, cari setiap gaya pada muatanmu, lalu jumlahkan sebagai vektor: <b>superposisi</b>.</p>
      <p>Muatan uji +${f(M.LINE.q0 / M.uC, 1)} μC berada di antara A (+${M.LINE.qA / M.uC} μC) dan B (+${M.LINE.qB / M.uC} μC) yang berjarak ${cm(M.LINE.D)} cm. Keduanya mendorongnya. Dorongan itu seimbang di tempat</p>
      <div class="eq sm">${tex(String.raw`\frac{kq_A}{x^2} = \frac{kq_B}{(d - x)^2} \quad\Rightarrow\quad x = ${cm(M.LINE.xEq)}\ \text{cm}`)}</div>
      <p>Titik seimbang selalu <b>lebih dekat ke muatan yang lebih kecil</b>. Titik itu tidak harus berada di antara keduanya: jika B dibuat negatif, titik itu bergeser keluar melewati B, ke ${cm(M.LINE.xEqUnlike)} cm.</p>
      <div class="charts">${chart({ ...R.line, xlabel: "posisi x (cm)", ylabel: "gaya total pada q₀ (N)", cursor: 'line', label: "Gaya total pada muatan uji terhadap posisi, memotong nol di titik kesetimbangan",
        series: [{ pts: curve(10, 40, x => Math.max(Math.min(M.lineForces(x / 100).net[0], 0.3), -0.4)) }], marks: [[M.LINE.xEq * 100, 0, `${cm(M.LINE.xEq)} cm`, 6, -8]] })}</div>
      <p class="hintline">Gaya ${f(F_SCALE.line, 0)} cm per 0.01 N. Klik untuk menempatkan muatan uji di titik seimbang.</p>`,
    cam: { target: at('line', 0, 0.3), az: -10, el: 8, dist: 15.5 }, lit: 'line', scene: 'line', look: {},
    fig: "Muatan uji di antara A dan B",
  },
  {
    kicker: '9.4', title: "Medan listrik", sub: "gaya per satuan muatan",
    body: `
      <p class="lede">Sebuah muatan mengubah ruang di sekitarnya. <b>Muatan uji</b> positif kecil <i>q</i><sub>0</sub> yang diletakkan di mana saja merasakan gaya; medan adalah gaya itu per coulomb.</p>
      <div class="eq">${tex(String.raw`\vec{E} = \frac{\vec{F}}{q_0} = \frac{kQ}{r^2}\,\hat{r}`)}</div>
      <p><b>r̂</b> menunjuk menjauhi <i>Q</i>. Untuk +<i>Q</i> medan mengarah keluar; untuk −<i>Q</i>, masuk. Satuannya N/C.</p>
      <table class="data">
        <tr><td><b>garis medan</b></td><td>arah, dan kuat medan dari seberapa rapat garisnya; mulai dari +, berakhir di −</td></tr>
        <tr><td><b>vektor medan</b></td><td>besarnya juga: ${f(M.pointMag(M.POINT.Q, 0.1), 0)}, ${f(M.pointMag(M.POINT.Q, 0.2), 0)}, ${f(M.pointMag(M.POINT.Q, 0.3), 0)} N/C pada 10, 20, 30 cm</td></tr>
      </table>
      <div class="charts">${chart({ ...R.field, xlabel: "jarak r (cm)", ylabel: "E (kN/C)", cursor: 'field', label: "Kuat medan terhadap jarak, menurun sebagai satu per r kuadrat",
        series: [{ cls: 'curve total', pts: curve(5, 35, x => clip(M.pointMag(M.POINT.Q, x / 100) / 1000, 4)) }] })}</div>
      <p class="hintline">Tiap muatan digambar sendiri, ${S}× ukuran penuh; E ${cm(E_SCALE.field * 100)} cm per 100 N/C. Gaya pada muatan uji +${f(M.POINT.q0 / M.nC, 1)} nC digambar sepanjang E. Klik untuk r̂.</p>`,
    cam: { target: at('field', 0, 0.4), az: -8, el: 8, dist: 35 }, lit: 'point', scene: 'point', look: {},
    fig: `+${M.POINT.Q / M.nC} nC dan −${M.POINT.Q / M.nC} nC`,
  },
  {
    kicker: '9.5', title: "Dipol listrik", sub: "medan dijumlahkan sebagai vektor",
    body: `
      <p class="lede">Dua muatan berlawanan ±<i>q</i>, berjarak 2<i>a</i>. <b>E</b> di P adalah jumlah vektor medan tiap muatan.</p>
      <p><b>Pada sumbu</b> kedua medan segaris dan muatan yang lebih dekat menang:</p>
      <div class="eq sm">${tex(String.raw`E = \frac{kq}{(x-a)^2} - \frac{kq}{(x+a)^2} = \frac{4kqax}{(x^2-a^2)^2}`)}</div>
      <p><b>Pada garis bagi</b> komponen <i>y</i> saling meniadakan dan komponen <i>x</i> bertambah:</p>
      <div class="eq sm">${tex(String.raw`E = 2 \cdot \frac{kq}{a^2+y^2} \cdot \cos\theta = \frac{2kqa}{(a^2+y^2)^{3/2}}`)}</div>
      <p>Di tempat jauh keduanya menjadi ${tex.inline(String.raw`4kqa/x^3`)} dan ${tex.inline(String.raw`2kqa/y^3`)}: kedua medan hampir saling meniadakan, sehingga E menurun sebagai <b>${tex.inline(String.raw`1/r^3`)}</b>.</p>
      <div class="charts">${chart({ ...R.dipole, xlabel: "jarak dari pusat (cm)", ylabel: "E (kN/C)", cursor: 'dipole', label: "Medan dipol pada sumbu dan pada garis bagi terhadap jarak, beserta hampiran medan jauhnya",
        series: [{ cls: 'curve total', pts: curve(20, 50, x => clip(M.dipoleAxis(x / 100) / 1000, 2)), tag: [27, 1.0, 'axis'] }, { cls: 'curve trend', pts: curve(20, 50, x => clip(4 * M.K * M.DIPOLE.q * M.DIPOLE.a / (x / 100) ** 3 / 1000, 2)) },
          { cls: 'curve total', pts: curve(10, 50, x => clip(M.dipoleBisector(x / 100) / 1000, 2)), tag: [15.5, 0.75, 'bisector'] }, { cls: 'curve trend', pts: curve(14, 50, x => clip(2 * M.K * M.DIPOLE.q * M.DIPOLE.a / (x / 100) ** 3 / 1000, 2)) }] })}</div>
      <p class="hintline">Putus-putus: 1/r³. ${S}× ukuran penuh; E ${cm(E_SCALE.dipole * 100)} cm per 100 N/C. Klik untuk memisahkan E menjadi E₊ dan E₋.</p>`,
    cam: { target: at('dipole', -0.6, 0.2), az: -10, el: 8, dist: 19 }, lit: 'dipole', scene: 'dipole', look: {},
    fig: `±${M.DIPOLE.q / M.nC} nC, berjarak ${cm(2 * M.DIPOLE.a)} cm`,
  },
  {
    kicker: '9.6', title: "Batang bermuatan", sub: "jumlahkan semua irisan",
    body: `
      <p class="lede">Potong batang menjadi irisan d<i>x</i>, masing-masing bermuatan d<i>q</i> = λ d<i>x</i> (${tex.inline(String.raw`\lambda = Q/L`)} = ${f(M.RODE.lambda / M.nC, 0)} nC/m). Tiap irisan adalah muatan titik; integralkan.</p>
      <p><b>Pada sumbu</b>, sejauh <i>a</i> dari ujung:</p>
      <div class="eq sm">${tex(String.raw`E = \int_a^{a+L} \frac{k\lambda\,dx}{x^2} = k\lambda\left[\frac{1}{a} - \frac{1}{a+L}\right] = \frac{kQ}{a(a+L)}`)}</div>
      <p><b>Pada garis bagi</b>, setinggi <i>a</i> di atas tengah, komponen <i>x</i> saling meniadakan:</p>
      <div class="eq sm">${tex(String.raw`E = \int \frac{k\lambda a\,dx}{(x^2+a^2)^{3/2}} = \frac{kQ}{a\sqrt{L^2/4 + a^2}}`)}</div>
      <p>Di tempat jauh (<i>a</i> ≫ <i>L</i>) keduanya menjadi ${tex.inline(String.raw`kQ/a^2`)}, seperti muatan titik. Dekat bagian tengah (<i>a</i> ≪ <i>L</i>) nilainya ${tex.inline(String.raw`2k\lambda/a`)}.</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "jarak a (cm)", ylabel: "E (kN/C)", cursor: 'rod', label: "Medan batang pada sumbu dan pada garis bagi terhadap jarak, beserta medan muatan titik",
        series: [{ cls: 'curve total', pts: curve(2, 40, x => clip(M.rodAxis(x / 100) / 1000, 4)), tag: [3.5, 1.5, 'axis'] }, { cls: 'curve total', pts: curve(3, 40, x => clip(M.rodBisector(x / 100) / 1000, 4)), tag: [13, 2.0, 'bisector'] },
          { cls: 'curve trend', pts: curve(10, 40, x => clip(M.K * M.RODE.Q / (x / 100) ** 2 / 1000, 4)), tag: [24, 0.75, 'kQ/a²'] }] })}</div>
      <p class="hintline">${S}× ukuran penuh; E ${cm(E_SCALE.rod * 100)} cm per 100 N/C. Klik untuk memotong batang menjadi ${M.RODE.slices} irisan.</p>`,
    cam: { target: at('rod', 0, 1.0), az: -10, el: 8, dist: 21 }, lit: 'rod', scene: 'rod', look: {},
    fig: `+${M.RODE.Q / M.nC} nC pada batang ${cm(M.RODE.L)} cm`,
  },
  {
    kicker: '9.7', title: "Cincin bermuatan", sub: "dan cakram",
    body: `
      <p class="lede">Setiap bagian cincin berjarak sama dari titik P pada sumbunya. Komponen sampingnya saling meniadakan; hanya ${tex.inline(String.raw`\cos\varphi = z/\sqrt{z^2+R^2}`)} dari tiap bagian yang tersisa.</p>
      <div class="eq sm">${tex(String.raw`E = \int_0^{2\pi} k\lambda R\,d\theta \cdot \frac{z}{(z^2+R^2)^{3/2}} = \frac{kQz}{(z^2+R^2)^{3/2}}`)}</div>
      <p>Nol di pusat, ${tex.inline(String.raw`kQ/z^2`)} di tempat jauh, dan ada puncak di antaranya, pada ${tex.inline(String.raw`z = R/\sqrt{2}`)} = ${f(M.RING_ZMAX * 100, 1)} cm.</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "jarak sepanjang sumbu z (cm)", ylabel: "E (kN/C)", cursor: 'ring', label: "Medan cincin sepanjang sumbu: nol di pusat, lalu puncak, kemudian menurun",
        series: [{ cls: 'curve total', pts: curve(0, 60, x => M.ringAxis(x / 100) / 1000) }, { cls: 'curve trend', pts: curve(31, 60, x => clip(M.K * M.RING.Q / (x / 100) ** 2 / 1000, 1.5)), tag: [44, 0.55, 'kQ/z²'] }], marks: [[M.RING_ZMAX * 100, M.ringAxis(M.RING_ZMAX) / 1000, 'R/√2', 6, -6]] })}</div>
      <p><b>Cakram</b> adalah tumpukan cincin, d<i>q</i> = σ 2π<i>r</i> d<i>r</i>:</p>
      <div class="eq sm">${tex(String.raw`E = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{z}{\sqrt{z^2+R^2}}\right)`)}</div>
      <p>Tepat di atas pusatnya nilainya ${tex.inline(String.raw`\sigma/2\varepsilon_0`)}, bukan nol: cakram memiliki muatan tepat di bawah P.</p>
      <p class="hintline">${S}× ukuran penuh; E ${cm(E_SCALE.ring * 100)} cm per 100 N/C, d<i>E</i> ×2. Klik untuk melihat bagian-bagiannya.</p>`,
    cam: { target: at('ring', -0.4, 0.5), az: -30, el: 12, dist: 20 }, lit: 'ring', scene: 'ring', look: {},
    fig: `+${(M.RING.Q / M.nC).toFixed(0)} nC pada cincin, R = ${cm(M.RING.R)} cm`,
  },
  {
    kicker: '9.8', title: "Medan seragam", sub: "gerak peluru, sekali lagi",
    body: `
      <p class="lede">Di antara dua pelat besar yang bermuatan berlawanan, medannya sama di mana-mana, dari + ke −. Muatan di sana mengalami gaya konstan dan bergerak seperti bola yang dilempar.</p>
      <div class="eq">${tex(String.raw`F = qE = ma`)}</div>
      <p>Sebuah elektron masuk dengan laju ${sci(M.PLATES.v0, 1)} m/s; <i>E</i> = ${M.PLATES.E} N/C. Gayanya berarah <i>berlawanan</i> dengan <b>E</b>, menuju pelat +.</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`a = eE/m_e`)}</td><td>${sci(M.PLATES.a)} m/s², ke atas</td></tr>
        <tr><td>${tex.inline(String.raw`t = L/v_0`)}</td><td>${f(M.PLATES.tCross * 1e9, 1)} ns di antara pelat sejauh ${cm(M.PLATES.L)} cm</td></tr>
        <tr><td>${tex.inline(String.raw`y = \tfrac12 at^2`)}</td><td>${f(M.PLATES.yExit * 1000, 2)} mm; keluar pada ${f(M.PLATES.angle, 1)}°</td></tr>
      </table>
      <p>Sebuah proton akan membelok ke arah sebaliknya, ${f(M.MP / M.ME, 0)}× lebih kecil: ${f(M.PLATES.yProton * 1e6, 1)} μm.</p>
      <div class="charts">${chart({ ...R.plates, xlabel: "x (cm)", ylabel: "y (mm)", cursor: 'plates', label: "Lintasan elektron: parabola di antara pelat, lalu garis lurus",
        series: [{ pts: curve(0, M.PLATES.run, t => [M.electron(t).x * 100, M.electron(t).y * 1000]).map(p => p[1]) }, { cls: 'curve trend', pts: [[M.PLATES.L * 100, 0], [M.PLATES.L * 100, 14]], tag: [M.PLATES.L * 100 - 3.6, 12, "ujung pelat"] }] })}</div>
      <p class="hintline">Diperlambat ~10⁹×; ${PL.S}× ukuran penuh; E ${f(PL.E * 100 * 1000, 0)} cm per kN/C. Klik untuk melihat v<sub>x</sub>, v<sub>y</sub>.</p>`,
    cam: { target: at('plates', -0.1, 0.5), az: -10, el: 5, dist: 17 }, lit: 'plates', scene: 'plates', look: {},
    fig: "Elektron di antara pelat bermuatan",
  },
];

// ---------- click a scene: what it breaks into ----------
const ind = s => s.induce;
export const PLATES = {
  atoms: { text: `Ketiganya memiliki inti yang sama: 6 proton, +6<i>e</i>. Ion negatif menerima satu elektron tambahan, yang ditarik keluar di sini. Ion positif kehilangan satu; garis tepi menandai tempat kosongnya. Muatan total selalu (proton − elektron) × <i>e</i>. (Hanya gambar kartun: atom sebenarnya sekitar 10⁻¹⁰ m lebarnya, intinya 100 000 kali lebih kecil, dan elektron tidak mengorbit seperti planet.)`,
    facts: () => M.ATOMS.map(a => [a.name, `${a.p} − ${a.e} = ${a.p - a.e >= 0 ? (a.p - a.e ? '+' : '') : '−'}${Math.abs(a.p - a.e)} e = ${a.p === a.e ? '0' : (a.p > a.e ? '+' : '−') + sci(M.QE)} C`]) },
  induce: { text: `Ukuran manik adalah rapat muatan permukaan σ pada bola. Dengan batang didekatkan dan tanpa sambungan apa pun, σ bernilai + di sisi dekat dan − di sisi jauh, tetapi jumlahnya tetap nol: elektron hanya berpindah. Pembumian membuat elektron di sisi jauh pergi. Yang tersisa ditahan oleh batang, dan tersebar merata setelah batang dijauhkan.`,
    facts: s => { const st = ind(s); return [['stage', st.stage], ["ujung batang ke pusat", st.rod ? `${cm(st.dTip)} cm` : 'gone'], ["muatan total bola", `${f(st.Qnet / M.nC)} nC`], ["setelah dibumikan", `−Σ q R/d = +${f(M.QG / M.nC)} nC`]]; } },
  balloon: { text: `Dinding adalah isolator, sehingga elektronnya tidak dapat meninggalkan molekulnya. Tiap molekul hanya meregang, ujung −nya menghadap balon +. Ujung − lebih dekat, sehingga tarikannya mengalahkan tolakan ujung +, dan balon tertarik. Regangan di sini bertambah seiring medan balon.`,
    facts: s => { const g = s.balloonGap, r = g + M.BALLOON.r; return [["muatan balon", `+${M.BALLOON.q / M.nC} nC`], ["jarak ke dinding", `${f(g * 100, 1)} cm`], ["medan balon di dinding", `${kNC(M.K * M.BALLOON.q / (r * r))} kN/C`]]; } },
  coulomb: { text: `Di bawahnya, pasangan senama pada jarak yang sama: tolak-menolak. Muatan +4 μC merasakan gaya yang sama besar dengan muatan yang lebih kecil pada kedua pasangan. Hasil kali q₁q₂ menentukan besar gaya, dan tanda menentukan tarik-menarik atau tolak-menolak.`,
    facts: s => { const r = s.pairR; return [['r', `${f(r * 100, 1)} cm`], ["F = k|q₁q₂|/r²", `${f(pairF(r))} N`], ["F pada 2r", `${f(pairF(2 * r))} N (¼)`], ["pasangan tak sejenis", 'attract'], ["pasangan sejenis", 'repel']]; } },
  line: { text: `Saat diletakkan di x<sub>eq</sub>, kedua dorongan sama besar dan berlawanan arah, sehingga gaya total merah menjadi nol. Geser sedikit ke arah mana pun dan muatan yang lebih dekat mendorongnya kembali: sepanjang garis ini titik itu stabil. Caranya: (1) tentukan di mana titik itu bisa seimbang, dari arah tiap gaya; (2) samakan kedua gaya dan selesaikan untuk jaraknya; (3) periksa bahwa titik itu lebih dekat ke muatan yang lebih kecil.`,
    facts: () => { const r = M.lineForces(M.LINE.xEq); return [["x<sub>eq</sub>", `${cm(M.LINE.xEq)} cm dari A`], ["F<sub>A</sub> di sana", `${f(r.FA[0], 3)} N →`], ["F<sub>B</sub> di sana", `${f(-r.FB[0], 3)} N ←`], ['net', `${f(Math.abs(r.net[0]), 3)} N`]]; } },
  point: { text: `Muatan uji berhenti di 20 cm. r̂ (abu-abu) adalah vektor satuan, panjangnya 1, menunjuk dari muatan keluar melewati muatan uji. Medannya adalah ${tex.inline(String.raw`kQ/r^2`)} kali r̂. Dengan −Q rumus yang sama memberi −r̂, sehingga gaya pada muatan uji positif mengarah ke dalam.`,
    facts: () => { const r = 0.2, E = M.pointMag(M.POINT.Q, r); return [['r', `${f(r * 100, 1)} cm`], ["E = kQ/r²", `${f(E, 0)} N/C`], ["F = q₀E", `${sci(M.POINT.q0 * E)} N`], ['r̂', `(cos 22.5°, sin 22.5°) = (${f(Math.cos(M.POINT.ang))}, ${f(Math.sin(M.POINT.ang))})`]]; } },
  dipole: { text: `Di tiap P, panah tipis adalah E₊ (dari +q, menjauh) dan E₋ (menuju −q). Pada sumbu keduanya berlawanan arah dan yang lebih dekat menang. Pada garis bagi keduanya sama besar: bagian y abu-abu saling meniadakan dan bagian x bertambah. Caranya untuk sembarang kumpulan muatan: (1) cari medan tiap muatan di P; (2) lihat komponen mana yang saling meniadakan karena simetri; (3) hitung sisanya dengan sin dan cos dari panjang sisi; (4) jumlahkan.`,
    facts: s => { const x = s.dipoleX, y = s.dipoleY, a = M.DIPOLE.a, k = M.K * M.DIPOLE.q; return [["sumbu: E₊ − E₋", `${f(k / (x - a) ** 2, 0)} − ${f(k / (x + a) ** 2, 0)} = ${f(M.dipoleAxis(x), 0)} N/C`], ["garis bagi: masing-masing", `${f(k / (a * a + y * y), 0)} N/C`], ["garis bagi: 2 E cos θ", `${f(M.dipoleBisector(y), 0)} N/C`]]; } },
  rod: { text: `Kedua P bergerak mendekat. Batang dipecah menjadi ${M.RODE.slices} irisan, masing-masing muatan titik Q/${M.RODE.slices}. Panah dE-nya di P atas menyebar simetris, sehingga komponen sampingnya saling meniadakan. Jumlah vektornya sudah mendekati integral; irisan yang lebih banyak dan lebih tipis membuatnya tepat. Pada garis bagi, integral memakai ${tex.inline(String.raw`\int \frac{x\,dx}{(x^2+a^2)^{3/2}} = -\frac{1}{(x^2+a^2)^{1/2}}`)}, yang memberi E<sub>x</sub> = 0 di antara batas simetris, dan ${tex.inline(String.raw`\int \frac{dx}{(x^2+a^2)^{3/2}} = \frac{x}{a^2(x^2+a^2)^{1/2}}`)} untuk E<sub>y</sub>.`,
    facts: () => { const b = M.RODE.b0, sum = M.sumE(M.rodSlices(M.RODE.slices), [0, b, 0])[1]; return [["a (garis bagi)", `${f(b * 100, 1)} cm`], [`jumlah ${M.RODE.slices} irisan`, `${f(sum, 0)} N/C`], ['integral', `${f(M.rodBisector(b), 0)} N/C`], ['sideways', "0, saling meniadakan"]]; } },
  ring: { text: `P berhenti di puncak, ${tex.inline(String.raw`z = R/\sqrt{2}`)}. Masing-masing dari ${M.RING.beads} bagian memberi dE sepanjang garisnya sendiri dari cincin (putus-putus). Mengelilingi cincin, komponen samping menunjuk ke segala arah dan saling meniadakan; komponen sepanjang sumbu semuanya bertambah. Tiap bagian memiliki <i>r</i> dan cos φ yang sama, sehingga integral terhadap θ hanya 2π: ${tex.inline(String.raw`E = \frac{2\pi k\lambda Rz}{(z^2+R^2)^{3/2}} = \frac{kQz}{(z^2+R^2)^{3/2}}`)}. Untuk cakram, integralkan cincin-cincin ini dari <i>r</i> = 0 sampai <i>R</i> dengan ${tex.inline(String.raw`\int \frac{r\,dr}{(z^2+r^2)^{3/2}} = -\frac{1}{(z^2+r^2)^{1/2}}`)}.`,

    facts: () => { const z = M.RING_ZMAX, dEm = M.K * M.RING.Q / M.RING.beads / (z * z + M.RING.R ** 2); return [['z', `${f(z * 100, 1)} cm`], ["masing-masing dE", `${f(dEm, 0)} N/C`], ["cos φ", f(z / Math.hypot(z, M.RING.R), 3)], ["E = Σ dE cos φ", `${f(M.ringAxis(z), 0)} N/C`]]; } },
  plates: { text: `Kedua komponen kecepatan, berwarna abu-abu. v<sub>x</sub> tidak pernah berubah; v<sub>y</sub> bertambah secara tetap selama elektron berada di antara pelat, lalu keduanya tetap. Ini gerak proyektil dengan medan berperan sebagai gravitasi. Garis tepi stroboskop berjarak waktu yang sama.`,
    facts: s => { const e = M.electron(s.plates.t); return [['t', `${f(s.plates.t * 1e9, 2)} ns`], ["v<sub>x</sub>", `${sci(e.vx)} m/s`], ["v<sub>y</sub>", `${sci(Math.max(e.vy, 1))} m/s`], ['y', `${f(e.y * 1000, 2)} mm`]]; } },
};

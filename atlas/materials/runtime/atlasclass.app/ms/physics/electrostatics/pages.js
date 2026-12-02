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
    kicker: "Bab 9", title: "Cas elektrik", sub: "dikira dalam bilangan elektron",
    body: `
      <p class="lede">Atom dibina daripada bahagian bercas: <b>proton</b> (+) dalam nukleus, <b>elektron</b> (−) mengelilinginya, dan neutron yang neutral. Cas sejenis menolak; cas berlawanan menarik.</p>
      <table class="data">
        <tr><th>zarah</th><th>cas</th><th>jisim</th></tr>
        <tr><td>proton</td><td>+<i>e</i></td><td>${sci(M.MP)} kg</td></tr>
        <tr><td>elektron</td><td>−<i>e</i></td><td>${sci(M.ME)} kg</td></tr>
        <tr><td>neutron</td><td>0</td><td>≈ <i>m</i><sub>p</sub></td></tr>
      </table>
      <div class="eq">${tex(String.raw`1\ e = ${sciT(M.QE)}\ \text{C}`)}</div>
      <p>Bilangan sama: <b>neutral</b>. Elektron berlebihan: <b>negatif</b>. Terlalu sedikit: <b>positif</b>. Dalam pengecasan pepejal, hanya elektron yang bergerak, dan setiap cas ialah gandaan nombor bulat bagi <i>e</i>.</p>
      <p><b>Keabadian cas:</b> cas tidak pernah dicipta atau dimusnahkan, hanya dipindahkan. Gosok sebatang rod dengan bulu, dan satu mendapat +<i>q</i>, satu lagi −<i>q</i>.</p>
      <p class="hintline">Klik atom untuk mencari elektron berlebihan dan yang hilang.</p>`,
    cam: { target: at('charge', 0, 0.3), az: -14, el: 10, dist: 25 }, lit: 'atoms', scene: 'atoms', look: {},
    fig: "Neutral, negatif, positif",
  },
  {
    kicker: '9.1', title: "Mengecas objek", sub: "empat cara memindahkan elektron",
    body: `
      <p class="lede">Pengecasan tidak pernah mencipta cas. Ia memindahkan elektron ke atas, keluar daripada, atau merentasi sesuatu objek.</p>
      <table class="data">
        <tr><td><b>geseran</b></td><td>gosok bulu pada PVC: elektron berpindah</td></tr>
        <tr><td><b>konduksi</b></td><td>sentuh: tersebar pada logam, kekal di tempatnya pada penebat</td></tr>
        <tr><td><b>aruhan</b></td><td>tanpa sentuhan: tolak elektron logam menjauh, bumikan</td></tr>
        <tr><td><b>pengutuban</b></td><td>molekul penebat teregang menjadi dwikutub</td></tr>
      </table>
      <p>Rod ${f(M.ROD.Q / M.nC, 0)} nC menghampiri sehingga ${cm(M.ROD.near)} cm. Elektron bebas sfera berkumpul di bahagian yang jauh; pembumian membolehkannya terlepas. Sfera itu kekal dengan <b>+${f(M.QG / M.nC)} nC</b>, berlawanan dengan rod.</p>
      <div class="charts">${chart({ ...R.induce, xlabel: "masa (s)", ylabel: "cas bersih pada sfera (nC)", cursor: 'induce', label: "Cas bersih pada sfera sepanjang kitar aruhan",
        series: [{ pts: inducedSeries() }] })}</div>
      <p class="hintline">Saiz manik ialah cas permukaan σ. Klik sfera atau belon.</p>`,
    cam: { target: at('charging', -0.3, 0.4), az: -8, el: 8, dist: 32 }, lit: 'induce', scene: 'induce', look: {},
    fig: "Aruhan dan pengutuban",
  },
  {
    kicker: '9.2', title: "Hukum Coulomb", sub: "songsangan kuasa dua",
    body: `
      <p class="lede">Daya antara dua cas titik bertambah dengan hasil darab cas-cas itu dan berkurang dengan kuasa dua jarak.</p>
      <div class="eq">${tex(String.raw`F = \frac{k|q_1 q_2|}{r^2}`)}</div>
      <p>${tex.inline(String.raw`k = \frac{1}{4\pi\varepsilon_0}`)} = ${sci(M.K)} N·m²/C². Gunakan magnitud |<i>q</i>|; tanda hanya menentukan tarikan atau tolakan. Kedua-dua daya ialah pasangan hukum ketiga: sama besar, walaupun satu cas dua kali ganda yang lain.</p>
      <div class="charts">${chart({ ...R.coulomb, xlabel: "jarak pemisahan r (cm)", ylabel: "daya pada setiap cas (N)", cursor: 'coulomb', label: "Daya melawan jarak pemisahan, menurun sebagai satu per r kuasa dua",
        series: [{ pts: curve(15, 50, x => clip(pairF(x / 100), 4)) }], marks: [[20, pairF(0.2), `${f(pairF(0.2))} N`], [40, pairF(0.4), `${f(pairF(0.4))} N`, -46, -8]] })}</div>
      <p><b>Sekuat mana?</b> Beri dua orang berjisim ${M.PEOPLE.m} kg, berjarak 1 m, 1% lebih banyak proton daripada elektron: ${sci(M.PEOPLE.q)} C setiap seorang, dan <i>F</i> = ${sci(M.PEOPLE.F)} N, cukup untuk memecut Bumi pada ${f(M.PEOPLE.a, 1)} m/s².</p>
      <p class="hintline">${S}× saiz penuh; daya ${cm(F_SCALE.coulomb)} cm per N. Klik untuk pasangan sejenis.</p>`,
    cam: { target: at('coulomb', 0, 0.1), az: -12, el: 8, dist: 13 }, lit: 'coulomb', scene: 'coulomb', look: {},
    fig: `+${M.PAIR.q1 / M.uC} μC dan −${-M.PAIR.q2 / M.uC} μC`,
  },
  {
    kicker: '9.3', title: "Daya bersih", sub: "dan titik keseimbangan",
    body: `
      <p class="lede">Dengan beberapa cas, cari setiap daya pada cas anda, kemudian tambahkannya sebagai vektor: <b>superposisi</b>.</p>
      <p>Satu cas ujian +${f(M.LINE.q0 / M.uC, 1)} μC terletak di antara A (+${M.LINE.qA / M.uC} μC) dan B (+${M.LINE.qB / M.uC} μC), berjarak ${cm(M.LINE.D)} cm. Kedua-duanya menolaknya. Tolakan itu seimbang pada</p>
      <div class="eq sm">${tex(String.raw`\frac{kq_A}{x^2} = \frac{kq_B}{(d - x)^2} \quad\Rightarrow\quad x = ${cm(M.LINE.xEq)}\ \text{cm}`)}</div>
      <p>Titik keseimbangan sentiasa <b>lebih dekat dengan cas yang lebih kecil</b>. Ia tidak semestinya terletak di antara keduanya: jadikan B negatif dan ia bergerak keluar melepasi B, ke ${cm(M.LINE.xEqUnlike)} cm.</p>
      <div class="charts">${chart({ ...R.line, xlabel: "kedudukan x (cm)", ylabel: "daya bersih pada q₀ (N)", cursor: 'line', label: "Daya bersih pada cas ujian melawan kedudukan, menyilang sifar pada titik keseimbangan",
        series: [{ pts: curve(10, 40, x => Math.max(Math.min(M.lineForces(x / 100).net[0], 0.3), -0.4)) }], marks: [[M.LINE.xEq * 100, 0, `${cm(M.LINE.xEq)} cm`, 6, -8]] })}</div>
      <p class="hintline">Daya ${f(F_SCALE.line, 0)} cm per 0.01 N. Klik untuk meletakkan cas ujian pada titik keseimbangan.</p>`,
    cam: { target: at('line', 0, 0.3), az: -10, el: 8, dist: 15.5 }, lit: 'line', scene: 'line', look: {},
    fig: "Cas ujian di antara A dan B",
  },
  {
    kicker: '9.4', title: "Medan elektrik", sub: "daya per unit cas",
    body: `
      <p class="lede">Satu cas mengubah ruang di sekelilingnya. Satu <b>cas ujian</b> positif kecil <i>q</i><sub>0</sub> yang diletakkan di mana-mana merasai daya; medan ialah daya itu per coulomb.</p>
      <div class="eq">${tex(String.raw`\vec{E} = \frac{\vec{F}}{q_0} = \frac{kQ}{r^2}\,\hat{r}`)}</div>
      <p><b>r̂</b> menuju menjauhi <i>Q</i>. Untuk +<i>Q</i> medan menuju keluar; untuk −<i>Q</i>, menuju ke dalam. Unit N/C.</p>
      <table class="data">
        <tr><td><b>garis medan</b></td><td>arah, dan kekuatan mengikut kepadatannya; bermula pada +, berakhir pada −</td></tr>
        <tr><td><b>vektor medan</b></td><td>saiz juga: ${f(M.pointMag(M.POINT.Q, 0.1), 0)}, ${f(M.pointMag(M.POINT.Q, 0.2), 0)}, ${f(M.pointMag(M.POINT.Q, 0.3), 0)} N/C pada 10, 20, 30 cm</td></tr>
      </table>
      <div class="charts">${chart({ ...R.field, xlabel: "jarak r (cm)", ylabel: "E (kN/C)", cursor: 'field', label: "Kekuatan medan melawan jarak, menurun sebagai satu per r kuasa dua",
        series: [{ cls: 'curve total', pts: curve(5, 35, x => clip(M.pointMag(M.POINT.Q, x / 100) / 1000, 4)) }] })}</div>
      <p class="hintline">Setiap cas dilukis bersendirian, ${S}× saiz penuh; E ${cm(E_SCALE.field * 100)} cm per 100 N/C. Daya pada cas ujian +${f(M.POINT.q0 / M.nC, 1)} nC dilukis sepanjang E. Klik untuk r̂.</p>`,
    cam: { target: at('field', 0, 0.4), az: -8, el: 8, dist: 35 }, lit: 'point', scene: 'point', look: {},
    fig: `+${M.POINT.Q / M.nC} nC dan −${M.POINT.Q / M.nC} nC`,
  },
  {
    kicker: '9.5', title: "Dwikutub elektrik", sub: "medan dijumlahkan secara vektor",
    body: `
      <p class="lede">Dua cas bertentangan ±<i>q</i>, berjarak 2<i>a</i>. <b>E</b> di P ialah hasil tambah vektor medan setiap cas.</p>
      <p><b>Pada paksi</b> kedua-dua medan berada sepanjang garis dan cas yang lebih dekat menang:</p>
      <div class="eq sm">${tex(String.raw`E = \frac{kq}{(x-a)^2} - \frac{kq}{(x+a)^2} = \frac{4kqax}{(x^2-a^2)^2}`)}</div>
      <p><b>Pada pembahagi dua sama</b> komponen <i>y</i> terbatal dan komponen <i>x</i> bertambah:</p>
      <div class="eq sm">${tex(String.raw`E = 2 \cdot \frac{kq}{a^2+y^2} \cdot \cos\theta = \frac{2kqa}{(a^2+y^2)^{3/2}}`)}</div>
      <p>Di tempat jauh ini menjadi ${tex.inline(String.raw`4kqa/x^3`)} dan ${tex.inline(String.raw`2kqa/y^3`)}: kedua-dua medan hampir terbatal, jadi E menurun sebagai <b>${tex.inline(String.raw`1/r^3`)}</b>.</p>
      <div class="charts">${chart({ ...R.dipole, xlabel: "jarak dari pusat (cm)", ylabel: "E (kN/C)", cursor: 'dipole', label: "Medan dwikutub pada paksi dan pada pembahagi dua sama melawan jarak, dengan hampiran medan jauh",
        series: [{ cls: 'curve total', pts: curve(20, 50, x => clip(M.dipoleAxis(x / 100) / 1000, 2)), tag: [27, 1.0, 'axis'] }, { cls: 'curve trend', pts: curve(20, 50, x => clip(4 * M.K * M.DIPOLE.q * M.DIPOLE.a / (x / 100) ** 3 / 1000, 2)) },
          { cls: 'curve total', pts: curve(10, 50, x => clip(M.dipoleBisector(x / 100) / 1000, 2)), tag: [15.5, 0.75, 'bisector'] }, { cls: 'curve trend', pts: curve(14, 50, x => clip(2 * M.K * M.DIPOLE.q * M.DIPOLE.a / (x / 100) ** 3 / 1000, 2)) }] })}</div>
      <p class="hintline">Putus-putus: 1/r³. ${S}× saiz penuh; E ${cm(E_SCALE.dipole * 100)} cm per 100 N/C. Klik untuk memisahkan E kepada E₊ dan E₋.</p>`,
    cam: { target: at('dipole', -0.6, 0.2), az: -10, el: 8, dist: 19 }, lit: 'dipole', scene: 'dipole', look: {},
    fig: `±${M.DIPOLE.q / M.nC} nC, berjarak ${cm(2 * M.DIPOLE.a)} cm`,
  },
  {
    kicker: '9.6', title: "Rod bercas", sub: "jumlahkan semua hirisan",
    body: `
      <p class="lede">Potong rod kepada hirisan d<i>x</i>, setiap satu mengandungi d<i>q</i> = λ d<i>x</i> (${tex.inline(String.raw`\lambda = Q/L`)} = ${f(M.RODE.lambda / M.nC, 0)} nC/m). Setiap hirisan ialah cas titik; kamirkan.</p>
      <p><b>Pada paksi</b>, <i>a</i> melepasi hujung:</p>
      <div class="eq sm">${tex(String.raw`E = \int_a^{a+L} \frac{k\lambda\,dx}{x^2} = k\lambda\left[\frac{1}{a} - \frac{1}{a+L}\right] = \frac{kQ}{a(a+L)}`)}</div>
      <p><b>Pada pembahagi dua sama</b>, <i>a</i> di atas bahagian tengah, komponen <i>x</i> terbatal:</p>
      <div class="eq sm">${tex(String.raw`E = \int \frac{k\lambda a\,dx}{(x^2+a^2)^{3/2}} = \frac{kQ}{a\sqrt{L^2/4 + a^2}}`)}</div>
      <p>Di tempat jauh (<i>a</i> ≫ <i>L</i>) kedua-duanya menjadi ${tex.inline(String.raw`kQ/a^2`)}, iaitu cas titik. Dekat bahagian tengah (<i>a</i> ≪ <i>L</i>) ia ialah ${tex.inline(String.raw`2k\lambda/a`)}.</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "jarak a (cm)", ylabel: "E (kN/C)", cursor: 'rod', label: "Medan rod pada paksi dan pada pembahagi dua sama melawan jarak, dengan medan cas titik",
        series: [{ cls: 'curve total', pts: curve(2, 40, x => clip(M.rodAxis(x / 100) / 1000, 4)), tag: [3.5, 1.5, 'axis'] }, { cls: 'curve total', pts: curve(3, 40, x => clip(M.rodBisector(x / 100) / 1000, 4)), tag: [13, 2.0, 'bisector'] },
          { cls: 'curve trend', pts: curve(10, 40, x => clip(M.K * M.RODE.Q / (x / 100) ** 2 / 1000, 4)), tag: [24, 0.75, 'kQ/a²'] }] })}</div>
      <p class="hintline">${S}× saiz penuh; E ${cm(E_SCALE.rod * 100)} cm per 100 N/C. Klik untuk memotong rod kepada ${M.RODE.slices} hirisan.</p>`,
    cam: { target: at('rod', 0, 1.0), az: -10, el: 8, dist: 21 }, lit: 'rod', scene: 'rod', look: {},
    fig: `+${M.RODE.Q / M.nC} nC pada rod ${cm(M.RODE.L)} cm`,
  },
  {
    kicker: '9.7', title: "Gelang bercas", sub: "dan cakera",
    body: `
      <p class="lede">Setiap bahagian gelang berjarak sama dari titik P pada paksinya. Komponen sisi terbatal; hanya ${tex.inline(String.raw`\cos\varphi = z/\sqrt{z^2+R^2}`)} bagi setiap satu yang kekal.</p>
      <div class="eq sm">${tex(String.raw`E = \int_0^{2\pi} k\lambda R\,d\theta \cdot \frac{z}{(z^2+R^2)^{3/2}} = \frac{kQz}{(z^2+R^2)^{3/2}}`)}</div>
      <p>Sifar di pusat, ${tex.inline(String.raw`kQ/z^2`)} di tempat jauh, dan satu puncak di antaranya, pada ${tex.inline(String.raw`z = R/\sqrt{2}`)} = ${f(M.RING_ZMAX * 100, 1)} cm.</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "jarak sepanjang paksi z (cm)", ylabel: "E (kN/C)", cursor: 'ring', label: "Medan gelang sepanjang paksi: sifar di pusat, satu puncak, kemudian menurun",
        series: [{ cls: 'curve total', pts: curve(0, 60, x => M.ringAxis(x / 100) / 1000) }, { cls: 'curve trend', pts: curve(31, 60, x => clip(M.K * M.RING.Q / (x / 100) ** 2 / 1000, 1.5)), tag: [44, 0.55, 'kQ/z²'] }], marks: [[M.RING_ZMAX * 100, M.ringAxis(M.RING_ZMAX) / 1000, 'R/√2', 6, -6]] })}</div>
      <p><b>Cakera</b> ialah timbunan gelang, d<i>q</i> = σ 2π<i>r</i> d<i>r</i>:</p>
      <div class="eq sm">${tex(String.raw`E = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{z}{\sqrt{z^2+R^2}}\right)`)}</div>
      <p>Tepat di atas pusatnya ia ialah ${tex.inline(String.raw`\sigma/2\varepsilon_0`)}, bukan sifar: cakera mempunyai cas tepat di bawah P.</p>
      <p class="hintline">${S}× saiz penuh; E ${cm(E_SCALE.ring * 100)} cm per 100 N/C, d<i>E</i> ×2. Klik untuk bahagian-bahagiannya.</p>`,
    cam: { target: at('ring', -0.4, 0.5), az: -30, el: 12, dist: 20 }, lit: 'ring', scene: 'ring', look: {},
    fig: `+${(M.RING.Q / M.nC).toFixed(0)} nC pada gelang, R = ${cm(M.RING.R)} cm`,
  },
  {
    kicker: '9.8', title: "Medan seragam", sub: "gerakan proyektil, sekali lagi",
    body: `
      <p class="lede">Di antara dua plat besar yang bercas bertentangan, medan sama di mana-mana, dari + ke −. Satu cas di situ merasai daya malar dan bergerak seperti bola yang dilontar.</p>
      <div class="eq">${tex(String.raw`F = qE = ma`)}</div>
      <p>Seorang elektron masuk pada ${sci(M.PLATES.v0, 1)} m/s; <i>E</i> = ${M.PLATES.E} N/C. Dayanya menuju <i>berlawanan</i> dengan <b>E</b>, ke arah plat +.</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`a = eE/m_e`)}</td><td>${sci(M.PLATES.a)} m/s², ke atas</td></tr>
        <tr><td>${tex.inline(String.raw`t = L/v_0`)}</td><td>${f(M.PLATES.tCross * 1e9, 1)} ns di antara plat ${cm(M.PLATES.L)} cm</td></tr>
        <tr><td>${tex.inline(String.raw`y = \tfrac12 at^2`)}</td><td>${f(M.PLATES.yExit * 1000, 2)} mm; keluar pada ${f(M.PLATES.angle, 1)}°</td></tr>
      </table>
      <p>Satu proton akan membengkok ke arah lain, ${f(M.MP / M.ME, 0)}× kurang: ${f(M.PLATES.yProton * 1e6, 1)} μm.</p>
      <div class="charts">${chart({ ...R.plates, xlabel: "x (cm)", ylabel: "y (mm)", cursor: 'plates', label: "Lintasan elektron: parabola di antara plat, kemudian garis lurus",
        series: [{ pts: curve(0, M.PLATES.run, t => [M.electron(t).x * 100, M.electron(t).y * 1000]).map(p => p[1]) }, { cls: 'curve trend', pts: [[M.PLATES.L * 100, 0], [M.PLATES.L * 100, 14]], tag: [M.PLATES.L * 100 - 3.6, 12, "hujung plat"] }] })}</div>
      <p class="hintline">Diperlahankan ~10⁹×; ${PL.S}× saiz penuh; E ${f(PL.E * 100 * 1000, 0)} cm per kN/C. Klik untuk v<sub>x</sub>, v<sub>y</sub>.</p>`,
    cam: { target: at('plates', -0.1, 0.5), az: -10, el: 5, dist: 17 }, lit: 'plates', scene: 'plates', look: {},
    fig: "Elektron di antara plat bercas",
  },
];

// ---------- click a scene: what it breaks into ----------
const ind = s => s.induce;
export const PLATES = {
  atoms: { text: `Ketiga-tiganya mempunyai nukleus yang sama: 6 proton, +6<i>e</i>. Ion negatif telah mendapat satu elektron tambahan, yang ditarik keluar di sini. Ion positif telah kehilangan satu; garis luar menandakan tempat kosongnya. Cas bersih sentiasa (proton − elektron) × <i>e</i>. (Kartun: atom sebenar kira-kira 10⁻¹⁰ m lebarnya, nukleusnya 100 000 kali lebih kecil, dan elektron tidak mengorbit seperti planet.)`,
    facts: () => M.ATOMS.map(a => [a.name, `${a.p} − ${a.e} = ${a.p - a.e >= 0 ? (a.p - a.e ? '+' : '') : '−'}${Math.abs(a.p - a.e)} e = ${a.p === a.e ? '0' : (a.p > a.e ? '+' : '−') + sci(M.QE)} C`]) },
  induce: { text: `Saiz manik ialah ketumpatan cas permukaan σ pada sfera. Dengan rod berdekatan dan tiada apa-apa disambung, σ ialah + di sisi dekat dan − di sisi jauh, tetapi jumlahnya tetap sifar: elektron hanya telah bergerak. Pembumian membenarkan elektron di sisi jauh pergi. Apa yang tinggal dipegang oleh rod, dan tersebar sekata selepas rod beredar.`,
    facts: s => { const st = ind(s); return [['stage', st.stage], ["hujung rod ke pusat", st.rod ? `${cm(st.dTip)} cm` : 'gone'], ["cas bersih pada sfera", `${f(st.Qnet / M.nC)} nC`], ["selepas pembumian", `−Σ q R/d = +${f(M.QG / M.nC)} nC`]]; } },
  balloon: { text: `Dinding ialah penebat, jadi elektronnya tidak dapat meninggalkan molekulnya. Setiap molekul hanya meregang, hujung − nya menghala ke belon +. Hujung − lebih dekat, jadi tarikannya mengatasi tolakan hujung +, dan belon ditarik masuk. Regangan di sini bertambah dengan medan belon.`,
    facts: s => { const g = s.balloonGap, r = g + M.BALLOON.r; return [["cas belon", `+${M.BALLOON.q / M.nC} nC`], ["jarak ke dinding", `${f(g * 100, 1)} cm`], ["medan belon pada dinding", `${kNC(M.K * M.BALLOON.q / (r * r))} kN/C`]]; } },
  coulomb: { text: `Di bawah, pasangan sejenis pada jarak yang sama: ia menolak. Cas +4 μC merasai daya yang sama besar seperti cas yang lebih kecil dalam kedua-dua pasangan. Hasil darab q₁q₂ menentukan saiz daya, dan tanda menentukan sama ada ia menarik atau menolak.`,
    facts: s => { const r = s.pairR; return [['r', `${f(r * 100, 1)} cm`], ["F = k|q₁q₂|/r²", `${f(pairF(r))} N`], ["F pada 2r", `${f(pairF(2 * r))} N (¼)`], ["pasangan tak sejenis", 'attract'], ["pasangan sejenis", 'repel']]; } },
  line: { text: `Apabila diletakkan pada x<sub>eq</sub>, kedua-dua tolakan sama besar dan bertentangan arah dan daya bersih merah lenyap. Gerakkan sedikit ke mana-mana arah dan cas yang lebih dekat menolaknya kembali: di sepanjang garis ini titik itu stabil. Kaedahnya: (1) tentukan di mana ia boleh seimbang, daripada arah setiap daya; (2) samakan daya dan selesaikan untuk jarak; (3) semak bahawa ia lebih dekat dengan cas yang lebih kecil.`,
    facts: () => { const r = M.lineForces(M.LINE.xEq); return [["x<sub>eq</sub>", `${cm(M.LINE.xEq)} cm dari A`], ["F<sub>A</sub> di situ", `${f(r.FA[0], 3)} N →`], ["F<sub>B</sub> di situ", `${f(-r.FB[0], 3)} N ←`], ['net', `${f(Math.abs(r.net[0]), 3)} N`]]; } },
  point: { text: `Cas ujian berhenti pada 20 cm. r̂ (kelabu) ialah vektor unit, panjang 1, menuju dari cas keluar melalui cas ujian. Medan ialah ${tex.inline(String.raw`kQ/r^2`)} kali r̂. Dengan −Q formula yang sama memberi −r̂, jadi daya pada cas ujian positif menuju ke dalam.`,
    facts: () => { const r = 0.2, E = M.pointMag(M.POINT.Q, r); return [['r', `${f(r * 100, 1)} cm`], ["E = kQ/r²", `${f(E, 0)} N/C`], ["F = q₀E", `${sci(M.POINT.q0 * E)} N`], ['r̂', `(cos 22.5°, sin 22.5°) = (${f(Math.cos(M.POINT.ang))}, ${f(Math.sin(M.POINT.ang))})`]]; } },
  dipole: { text: `Pada setiap P, anak panah nipis ialah E₊ (dari +q, menjauh) dan E₋ (menuju −q). Pada paksi, keduanya berlawanan arah dan yang lebih dekat menang. Pada pembahagi dua sama, keduanya sama besar: komponen y kelabu terbatal dan komponen x bertambah. Kaedah untuk sebarang set cas: (1) cari medan setiap cas di P; (2) lihat komponen mana yang terbatal melalui simetri; (3) kira yang selebihnya dengan sin dan cos daripada panjang sisi; (4) tambah.`,
    facts: s => { const x = s.dipoleX, y = s.dipoleY, a = M.DIPOLE.a, k = M.K * M.DIPOLE.q; return [["paksi: E₊ − E₋", `${f(k / (x - a) ** 2, 0)} − ${f(k / (x + a) ** 2, 0)} = ${f(M.dipoleAxis(x), 0)} N/C`], ["pembahagi dua sama: setiap satu", `${f(k / (a * a + y * y), 0)} N/C`], ["pembahagi dua sama: 2 E cos θ", `${f(M.dipoleBisector(y), 0)} N/C`]]; } },
  rod: { text: `Kedua-dua P bergerak dekat. Rod dipecahkan kepada ${M.RODE.slices} hirisan, setiap satu cas titik Q/${M.RODE.slices}. Anak panah dE mereka di P atas menyebar secara simetri, jadi komponen sisi terbatal. Hasil tambah vektornya sudah hampir dengan kamiran; lebih banyak hirisan yang lebih nipis menjadikannya tepat. Pada pembahagi dua sama, kamiran menggunakan ${tex.inline(String.raw`\int \frac{x\,dx}{(x^2+a^2)^{3/2}} = -\frac{1}{(x^2+a^2)^{1/2}}`)}, yang memberi E<sub>x</sub> = 0 antara had simetri, dan ${tex.inline(String.raw`\int \frac{dx}{(x^2+a^2)^{3/2}} = \frac{x}{a^2(x^2+a^2)^{1/2}}`)} untuk E<sub>y</sub>.`,
    facts: () => { const b = M.RODE.b0, sum = M.sumE(M.rodSlices(M.RODE.slices), [0, b, 0])[1]; return [["a (pembahagi dua sama)", `${f(b * 100, 1)} cm`], [`hasil tambah ${M.RODE.slices} hirisan`, `${f(sum, 0)} N/C`], ['integral', `${f(M.rodBisector(b), 0)} N/C`], ['sideways', "0, saling membatalkan"]]; } },
  ring: { text: `P berhenti pada puncak, ${tex.inline(String.raw`z = R/\sqrt{2}`)}. Setiap satu daripada ${M.RING.beads} bahagian memberi dE sepanjang garisnya sendiri dari gelang (putus-putus). Mengelilingi gelang, komponen sisi menuju ke semua arah dan terbatal; komponen sepanjang paksi semuanya bertambah. Setiap bahagian mempunyai <i>r</i> yang sama dan cos φ yang sama, jadi kamiran ke atas θ hanyalah 2π: ${tex.inline(String.raw`E = \frac{2\pi k\lambda Rz}{(z^2+R^2)^{3/2}} = \frac{kQz}{(z^2+R^2)^{3/2}}`)}. Untuk cakera, kamirkan gelang-gelang ini dari <i>r</i> = 0 hingga <i>R</i> dengan ${tex.inline(String.raw`\int \frac{r\,dr}{(z^2+r^2)^{3/2}} = -\frac{1}{(z^2+r^2)^{1/2}}`)}.`,

    facts: () => { const z = M.RING_ZMAX, dEm = M.K * M.RING.Q / M.RING.beads / (z * z + M.RING.R ** 2); return [['z', `${f(z * 100, 1)} cm`], ["setiap dE", `${f(dEm, 0)} N/C`], ["cos φ", f(z / Math.hypot(z, M.RING.R), 3)], ["E = Σ dE cos φ", `${f(M.ringAxis(z), 0)} N/C`]]; } },
  plates: { text: `Dua komponen halaju, kelabu. v<sub>x</sub> tidak pernah berubah; v<sub>y</sub> bertambah secara seragam semasa elektron berada di antara plat, kemudian kedua-duanya kekal tetap. Ia seperti projektil dengan medan sebagai graviti. Garis kerangka strob mempunyai sela masa yang sama.`,
    facts: s => { const e = M.electron(s.plates.t); return [['t', `${f(s.plates.t * 1e9, 2)} ns`], ["v<sub>x</sub>", `${sci(e.vx)} m/s`], ["v<sub>y</sub>", `${sci(Math.max(e.vy, 1))} m/s`], ['y', `${f(e.y * 1000, 2)} mm`]]; } },
};

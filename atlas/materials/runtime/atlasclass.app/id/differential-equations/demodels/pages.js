// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "Bab 2", title: "Persamaan otonom dan model", sub: "tempat suatu besaran menetap",
    body: `
      <p class="lede">Bila laju hanya bergantung pada besaran itu sendiri, ${t(String.raw`y' = f(y)`)}, persamaannya <b>otonom</b>. Perilaku jangka panjangnya bisa dibaca tanpa menyelesaikannya.</p>
      <div class="eq">${tex(String.raw`y' = -${M.KA}\,y\,(y - 2)(y - 6)`)}</div>
      <p>Di tempat <i>f</i>(<i>y</i>) = 0 (pada <i>y</i> = 0, 2, dan 6) lajunya nol, dan solusi yang mulai di sana tetap di sana. Di antaranya tanda <i>f</i> menunjukkan apakah <i>y</i> naik atau turun. Kolom panah di kiri, yaitu <b>garis fase</b>, memuat semuanya: mulai di bawah 2 dan kamu berakhir di 0; mulai di atas 2 dan kamu berakhir di 6.</p>
      <p>Bab ini membangun model dari laju (2.1), membaca garis fase (2.2) dan kestabilan (2.3), mengamati kesetimbangan lenyap saat parameter berubah (2.4), dan menyelesaikan satu model nonlinear secara eksak (2.5).</p>`,
    cam: cam('cover', 24, { az: 18, el: 9, dx: -0.6 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "Solusi dan garis fasenya",
  },
  {
    kicker: '2.1', title: "Membangun model", sub: "laju masuk dikurangi laju keluar",
    body: `
      <p class="lede">Banyak model berasal dari satu neraca: laju perubahan suatu besaran sama dengan laju masuknya dikurangi laju keluarnya.</p>
      <p>Sebuah tangki berisi ${M.VOL} L air. Air garam dengan ${M.CIN} kg garam per liter mengalir masuk pada ${M.FLOW} L/menit, dan campuran yang diaduk keluar pada ${M.FLOW} L/menit. Dengan <i>Q</i>(<i>t</i>) kg garam di dalam tangki:</p>
      <ul>
        <li>masuk: ${M.FLOW} L/menit × ${M.CIN} kg/L = ${M.RATE_IN} kg/menit;</li>
        <li>keluar: ${M.FLOW} L/menit × <i>Q</i>/${M.VOL} kg/L = <i>Q</i>/${M.TAU} kg/menit.</li>
      </ul>
      <div class="eq">${tex(String.raw`\frac{dQ}{dt} = ${M.RATE_IN} - \frac{Q}{${M.TAU}}, \qquad Q(0) = 0`)}</div>
      <p>Persamaan ini linear dan terpisahkan, dan solusinya adalah ${t(String.raw`Q = ${M.QMAX}\left(1 - e^{-t/${M.TAU}}\right)`)}. Setelah ${M.T_CHECK} menit tangki berisi ${f(M.Q_CHECK)} kg; ia mencapai setengah dari batas ${M.QMAX} kg pada ${t(String.raw`t = ${M.TAU}\ln 2`)} ≈ ${f(M.T_HALF)} menit.</p>
      <p>Batasnya tidak perlu diselesaikan: garam berhenti menumpuk saat masuk sama dengan keluar, ${t(String.raw`Q/${M.TAU} = ${M.RATE_IN}`)}. Itu adalah konsentrasi yang mengalir masuk, ${M.CIN} kg/L, dikali ${M.VOL} L.</p>`,
    cam: cam('tank', 29, { az: -6, dx: -2.6 }), lit: 'now', look: {}, scene: 'tank',
    fig: "Q′ = 1 − Q/20",
  },
  {
    kicker: '2.2', title: "Kesetimbangan dan garis fase", sub: "tanda f menunjukkan arahnya",
    body: `
      <p class="lede">Untuk ${t(String.raw`y' = f(y)`)}, gambarkan grafik <i>f</i> terhadap <i>y</i>. Nol-nolnya adalah <b>solusi kesetimbangan</b>, yaitu konstanta <i>y</i>* dengan <i>f</i>(<i>y</i>*) = 0.</p>
      <p>Di atas sumbu <i>f</i> &gt; 0, sehingga <i>y</i> bertambah: panah pada sumbu menunjuk ke kanan. Di bawahnya <i>y</i> berkurang: panah menunjuk ke kiri. Sumbu beserta panah dan kesetimbangannya adalah garis fase.</p>
      <table class="data">
        <tr><th><i>y</i></th><td>&lt; 0</td><td>0 sampai 2</td><td>2 sampai 6</td><td>&gt; 6</td></tr>
        <tr><th>tanda <i>f</i></th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? '+' : '−'}</td>`).join('')}</tr>
        <tr><th><i>y</i> bergerak</th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? 'up' : 'down'}</td>`).join('')}</tr>
      </table>
      <p>Solusi bergerak sepanjang garis sampai mendekati kesetimbangan, dan tidak pernah mencapai atau melewatinya: ketunggalan melarangnya, karena kesetimbangan itu sendiri adalah solusi. Titik merah adalah solusi yang mulai dari 2.05, naik menuju 6. Ia bergerak paling cepat di tempat |<i>f</i>| terbesar.</p>
      <p>Karena <i>f</i> tidak memuat <i>t</i>, menggeser solusi dalam waktu menghasilkan solusi lain. Itulah sebabnya setiap kolom medan kemiringan sama.</p>`,
    cam: cam('phase', 24), lit: 'phaseNow', look: { tan: 0 }, scene: 'phase',
    fig: "f(y) dan garis fase",
  },
  {
    kicker: '2.3', title: "Kestabilan ", sub: "kemiringan f di kesetimbangan",
    body: `
      <p class="lede">Kesetimbangan <b>stabil</b> bila solusi yang mulai di dekatnya tetap dekat dan mendekatinya, dan <b>tak stabil</b> bila solusi itu menjauh.</p>
      <p>Di dekat <i>y</i>*, gantikan <i>f</i> dengan garis singgungnya: ${t(String.raw`f(y) \approx f'(y^*)(y - y^*)`)}. Maka jarak dari kesetimbangan memenuhi</p>
      <div class="eq">${tex(String.raw`(y - y^*)' \approx f'(y^*)\,(y - y^*) \;\Rightarrow\; y - y^* \approx Ce^{f'(y^*)\,t}`)}</div>
      <p>Jarak itu mengecil bila ${t(String.raw`f'(y^*) < 0`)} dan membesar bila ${t(String.raw`f'(y^*) > 0`)}. Di sini ${t(String.raw`f'(y) = -${M.KA}(3y^2 - 16y + 12)`)}:</p>
      <table class="data">
        <tr><th><i>y</i>*</th>${M.EQ.map(y => `<td>${y}</td>`).join('')}</tr>
        <tr><th><i>f</i>′(<i>y</i>*)</th>${M.EQ.map(y => `<td>${f(M.df(y), 1)}</td>`).join('')}</tr>
        <tr><th></th>${M.STABLE.map(s => `<td>${s ? 'stable' : 'unstable'}</td>`).join('')}</tr>
      </table>
      <p>Di dekat 6, selisih menutup seperti ${t('e^{-1.2t}')}: ia menjadi setengahnya setiap ${f(Math.LN2 / 1.2)} satuan waktu. Di dekat 2, selisih menjadi dua kali lipat setiap ${f(Math.LN2 / 0.4)}.</p>
      <p>Bila ${t(String.raw`f'(y^*) = 0`)} ujinya tidak menyimpulkan apa-apa. Untuk ${t(String.raw`y' = (y - 1)^2`)}, <i>y</i> naik di kedua sisi 1: <b>semistabil</b>, menarik dari bawah dan menolak dari atas.</p>`,
    cam: cam('phase', 24, { az: 5 }), lit: 'tangents', look: { tan: 1 }, scene: 'stab',
    fig: "Kemiringan f′(y*)",
  },
  {
    kicker: '2.4', title: "Bifurkasi", sub: "memanen suatu populasi",
    body: `
      <p class="lede">Populasi ikan tumbuh secara logistik, dan perikanan mengambil <i>H</i> ikan per tahun:</p>
      <div class="eq">${tex(String.raw`P' = ${M.R_H}\,P\left(1 - \frac{P}{${M.K_H}}\right) - H`)}</div>
      <p>Kesetimbangannya menyelesaikan ${t(String.raw`${M.R_H}P(1 - P/${M.K_H}) = H`)}. Dengan rumus kuadrat,</p>
      <div class="eq">${tex(String.raw`P^* = 500\left(1 \pm \sqrt{1 - H/${M.HMAX}}\right)`)}</div>
      <p>Dengan <i>H</i> = ${M.H_ROUND} nilainya ${f(M.EQ_ROUND[0], 0)} dan ${f(M.EQ_ROUND[1], 0)}. Yang atas stabil, keadaan tunak perikanan. Yang bawah tak stabil: populasi yang terdorong di bawahnya runtuh.</p>
      <p>Saat <i>H</i> naik kedua kesetimbangan bergerak saling mendekat, dan pada ${t(String.raw`H = rK/4 = ${M.HMAX}`)}, puncak laju pertumbuhan, keduanya bertemu lalu lenyap. Untuk panen yang lebih besar, <i>P</i>′ &lt; 0 pada setiap <i>P</i>, dan populasi punah, sebesar apa pun awalnya.</p>
      <p>Perubahan mendadak pada kesetimbangan ketika suatu parameter melewati nilai tertentu disebut <b>bifurkasi</b>; jenis ini, dua kesetimbangan bergabung lalu menghilang, adalah bifurkasi saddle-node. Gambar memplot kesetimbangan terhadap <i>H</i>: cabang stabil dengan garis penuh, yang tak stabil dengan garis putus-putus.</p>`,
    cam: cam('harvest', 25, { az: -5 }), lit: 'harvestNow', look: {}, scene: 'harvest',
    fig: "Kesetimbangan terhadap panen H",
  },
  {
    kicker: '2.5', title: "Model nonlinear", sub: "jatuh melawan hambatan kuadratik",
    body: `
      <p class="lede">Pada kecepatan penerjun payung, hambatan udara membesar sebanding dengan kuadrat kecepatan. Untuk massa <i>m</i> = ${M.MASS} kg dan koefisien hambatan <i>c</i> = ${M.CD} kg/m:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{dt} = g - \frac{c}{m}v^2 = ${M.G} - \frac{v^2}{320}`)}</div>
      <p>Persamaan ini otonom, dan garis fasenya memiliki satu kesetimbangan untuk <i>v</i> &gt; 0: ${t(String.raw`v_T = \sqrt{mg/c} = \sqrt{3136} = ${M.VT}`)} m/s, stabil.</p>
      <p>Persamaan ini juga terpisahkan. Dengan pecahan parsial, ${t(String.raw`\int \frac{dv}{g - kv^2}`)} memberi</p>
      <div class="eq">${tex(String.raw`v(t) = v_T \tanh\!\left(\frac{g\,t}{v_T}\right) = ${M.VT}\tanh(${+(M.G / M.VT).toFixed(3)}\,t)`)}</div>
      <p>Untuk <i>t</i> kecil, tanh <i>x</i> ≈ <i>x</i>, sehingga <i>v</i> ≈ <i>gt</i>: pada awalnya jatuhnya bebas (garis putus-putus). Penerjun mencapai 90% kecepatan terminal saat ${t(String.raw`\tanh x = 0.9`)}, pada <i>t</i> ≈ ${f(M.T90)} s.</p>`,
    cam: cam('drag', 25, { az: 5 }), lit: 'dragNow', look: {}, scene: 'drag',
    fig: "v′ = g − (c/m)v²",
  },
];

const ff = (x, n = 2) => f(x, n);
export const PLATES = {
  coverField: { text: "Kemiringan hanya bergantung pada y, sehingga setiap kolom ruas sama.", facts: () => [['f(y)', "−0.05y(y − 2)(y − 6)"]] },
  coverEq: { text: "Solusi konstan y = 0, 2, 6, tempat kemiringannya nol.", facts: () => [['equilibria', M.EQ.join(', ')]] },
  coverSols: { text: "Enam solusi. Yang mulai di bawah 2 turun ke 0, yang di atasnya naik atau turun ke 6. Tidak ada yang melewati kesetimbangan.",
    facts: s => { const tc = M.grow(M.clk(s, 'cover'), M.T_END); return [['t', ff(tc, 1)], ...M.Y0S.map((y0, i) => [`from ${f(y0)}`, ff(M.sol(i, tc))])]; } },
  coverLine: { text: "Garis fase: sumbu y dengan panah untuk tanda f, titik terisi untuk kesetimbangan stabil, titik kosong untuk yang tak stabil.",
    facts: () => [['stable', '0, 6'], ['unstable', '2']] },
  tank: { text: `Tangki ${M.VOL} L yang diaduk rata. Aliran masuk dan keluar sama, sehingga volumenya tidak pernah berubah.`, facts: () => [['volume', `${M.VOL} L`]] },
  flows: { text: `Air garam ${M.CIN} kg/L masuk pada ${M.FLOW} L/menit; campuran keluar pada ${M.FLOW} L/menit, dengan konsentrasi tangki Q/${M.VOL}.`,
    facts: () => [["garam masuk", `${M.RATE_IN} kg/min`], ["garam keluar", `Q/${M.TAU} kg/menit`]] },
  salt: { text: "Garam yang larut di dalam tangki, menumpuk menuju konsentrasi aliran masuk.",
    facts: s => { const Q = M.tank(M.grow(M.clk(s, 'tank'), M.TANK_T)); return [['Q', `${ff(Q)} kg`], ['concentration', `${ff(Q / M.VOL, 3)} kg/L`]]; } },
  amount: { text: `Solusi Q = ${M.QMAX}(1 − e^(−t/${M.TAU})).`, facts: () => [[`Q(${M.T_CHECK})`, `${ff(M.Q_CHECK)} kg`], ["setengah batas pada", `${ff(M.T_HALF)} min`]] },
  now: { text: "Kemiringan garis singgung adalah laju yang diberikan persamaan: 1 − Q/20 kg/menit, makin kecil saat tangki terisi.",
    facts: s => { const t = M.grow(M.clk(s, 'tank'), M.TANK_T), Q = M.tank(t); return [['t', `${ff(t, 1)} min`], ['Q', `${ff(Q)} kg`], ['Q′', `${ff(M.tankRate(Q), 3)} kg/min`]]; } },
  tankLimit: { text: `Masuk sama dengan keluar bila Q/${M.TAU} = ${M.RATE_IN}, pada ${M.QMAX} kg.`, facts: () => [['limit', `${M.QMAX} kg`]] },
  fGraph: { text: "Ruas kanan persamaan, f(y) = −0.05y(y − 2)(y − 6), sebagai fungsi y. Nol-nolnya adalah kesetimbangan.",
    facts: () => [['zeros', '0, 2, 6']] },
  phaseLine: { text: "Panah pada sumbu y: ke kanan (y bertambah) di tempat grafik berada di atas sumbu, ke kiri di tempat ia di bawahnya.", facts: () => [["naik pada", '(−∞, 0), (2, 6)'], ["turun pada", '(0, 2), (6, ∞)']] },
  phaseEq: { text: "Terisi: stabil (panah menunjuk ke dalam di kedua sisi). Kosong: tak stabil (panah menjauh).", facts: () => [['0', 'stable'], ['2', 'unstable'], ['6', 'stable']] },
  phaseNow: { text: "Solusi yang mulai dari y = 2.05: nilainya pada sumbu, dan lajunya f(y) di atasnya.",
    facts: s => { const y = M.sol(M.PHASE_I, M.grow(M.clk(s, 'phase'), M.T_END)); return [['y', ff(y)], ['f(y)', ff(M.f(y), 3)]]; } },
  tangents: { text: "Garis singgung f di nol-nolnya. Menurun berarti stabil, menanjak berarti tak stabil.", facts: () => M.EQ.map(y => [`f′(${y})`, ff(M.df(y), 1)]) },
  upper: { text: "Kesetimbangan atas 500(1 + √(1 − H/125)): stabil, tempat populasi menetap.", facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[1], 0) : 'none']]; } },
  lower: { text: "Kesetimbangan bawah 500(1 − √(1 − H/125)): tak stabil, sebuah ambang.", facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[0], 0) : 'none']]; } },
  fold: { text: `Pada H = ${M.HMAX} kedua kesetimbangan bertemu di P = ${M.K_H / 2}, dan setelahnya tidak ada lagi.`, facts: () => [['H', `${M.HMAX}`], ['P', `${M.K_H / 2}`]] },
  harvestNow: { text: "Garis fase untuk panen saat ini, digambar vertikal: naik di antara kesetimbangan, turun di luarnya.",
    facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['equilibria', e.length ? e.map(p => ff(p, 0)).join(', ') : "tidak ada: runtuh"]]; } },
  dragCurve: { text: `v = ${M.VT} tanh(gt/${M.VT}), dari keadaan diam.`, facts: s => { const t = M.grow(M.clk(s, 'drag'), M.DRAG_T); return [['t', `${ff(t, 1)} s`], ['v', `${ff(M.drag(t), 1)} m/s`]]; } },
  freeFall: { text: "Tanpa udara, v = gt. Pada satu dua detik pertama penerjun mengikutinya dengan dekat.", facts: () => [['slope', `${M.G} m/s²`]] },
  dragTerminal: { text: `Berat dan hambatan seimbang pada v = √(mg/c). Titiknya adalah 90% darinya, ${ff(0.9 * M.VT, 1)} m/s.`, facts: () => [['terminal', `${M.VT} m/s`], ["90% pada", `${ff(M.T90)} s`]] },
  dragNow: { text: "Percepatan 9.8 − v²/320, kemiringan kurva.", facts: s => { const v = M.drag(M.grow(M.clk(s, 'drag'), M.DRAG_T)); return [['v', `${ff(v, 1)} m/s`], ['v′', `${ff(M.dragRate(v))} m/s²`]]; } },
};

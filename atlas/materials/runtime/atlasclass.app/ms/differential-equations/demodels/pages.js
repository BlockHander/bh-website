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
    kicker: "Bab 2", title: "Persamaan autonomus dan model", sub: "di mana suatu kuantiti menetap",
    body: `
      <p class="lede">Apabila kadar bergantung pada kuantiti sahaja, ${t(String.raw`y' = f(y)`)}, persamaan itu <b>autonomus</b>. Kelakuan jangka panjangnya boleh dibaca tanpa menyelesaikannya.</p>
      <div class="eq">${tex(String.raw`y' = -${M.KA}\,y\,(y - 2)(y - 6)`)}</div>
      <p>Di mana <i>f</i>(<i>y</i>) = 0 (pada <i>y</i> = 0, 2 dan 6) kadarnya sifar, dan penyelesaian yang bermula di situ kekal di situ. Di antaranya tanda <i>f</i> menyatakan sama ada <i>y</i> naik atau turun. Lajur anak panah di sebelah kiri, <b>garis fasa</b>, membawa semuanya: mulakan di bawah 2 dan anda berakhir pada 0; mulakan di atas 2 dan anda berakhir pada 6.</p>
      <p>Bab ini membina model daripada kadar (2.1), membaca garis fasa (2.2) dan kestabilan (2.3), memerhati keseimbangan lenyap apabila parameter berubah (2.4), dan menyelesaikan satu model tak linear dengan tepat (2.5).</p>
`,
    cam: cam('cover', 24, { az: 18, el: 9, dx: -0.6 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "Penyelesaian dan garis fasanya",
  },
  {
    kicker: '2.1', title: "Membina model", sub: "kadar masuk tolak kadar keluar",
    body: `
      <p class="lede">Banyak model datang daripada satu imbangan: kadar suatu kuantiti berubah sama dengan kadar ia masuk tolak kadar ia keluar.</p>
      <p>Sebuah tangki mengandungi ${M.VOL} L air. Air garam dengan ${M.CIN} kg garam seliter mengalir masuk pada ${M.FLOW} L/min, dan campuran yang dikacau mengalir keluar pada ${M.FLOW} L/min. Dengan <i>Q</i>(<i>t</i>) kg garam dalam tangki:</p>
      <ul>
        <li>masuk: ${M.FLOW} L/min × ${M.CIN} kg/L = ${M.RATE_IN} kg/min;</li>
        <li>keluar: ${M.FLOW} L/min × <i>Q</i>/${M.VOL} kg/L = <i>Q</i>/${M.TAU} kg/min.</li>
      </ul>
      <div class="eq">${tex(String.raw`\frac{dQ}{dt} = ${M.RATE_IN} - \frac{Q}{${M.TAU}}, \qquad Q(0) = 0`)}</div>
      <p>Persamaan ini linear dan terpisahkan, dan penyelesaiannya ialah ${t(String.raw`Q = ${M.QMAX}\left(1 - e^{-t/${M.TAU}}\right)`)}. Selepas ${M.T_CHECK} min tangki mengandungi ${f(M.Q_CHECK)} kg; ia mencapai separuh daripada had ${M.QMAX} kg pada ${t(String.raw`t = ${M.TAU}\ln 2`)} ≈ ${f(M.T_HALF)} min.</p>
      <p>Had itu tidak perlu diselesaikan: garam berhenti terkumpul apabila masuk sama dengan keluar, ${t(String.raw`Q/${M.TAU} = ${M.RATE_IN}`)}. Itulah kepekatan yang mengalir masuk, ${M.CIN} kg/L, kali ${M.VOL} L.</p>
`,
    cam: cam('tank', 29, { az: -6, dx: -2.6 }), lit: 'now', look: {}, scene: 'tank',
    fig: "Q′ = 1 − Q/20",
  },
  {
    kicker: '2.2', title: "Keseimbangan dan garis fasa", sub: "tanda f menyatakan arah",
    body: `
      <p class="lede">Bagi ${t(String.raw`y' = f(y)`)}, graf <i>f</i> terhadap <i>y</i>. Sifarnya ialah <b>penyelesaian keseimbangan</b>, pemalar <i>y</i>* dengan <i>f</i>(<i>y</i>*) = 0.</p>
      <p>Di atas paksi <i>f</i> &gt; 0, jadi <i>y</i> bertambah: anak panah pada paksi menghala ke kanan. Di bawahnya <i>y</i> berkurang: anak panah menghala ke kiri. Paksi itu, dengan anak panah dan keseimbangannya, ialah garis fasa.</p>
      <table class="data">
        <tr><th><i>y</i></th><td>&lt; 0</td><td>0 hingga 2</td><td>2 hingga 6</td><td>&gt; 6</td></tr>
        <tr><th>tanda <i>f</i></th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? '+' : '−'}</td>`).join('')}</tr>
        <tr><th><i>y</i> bergerak</th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? 'up' : 'down'}</td>`).join('')}</tr>
      </table>
      <p>Penyelesaian bergerak di sepanjang garis sehingga hampir dengan keseimbangan, dan tidak pernah sampai atau melintasinya: keunikan melarangnya, kerana keseimbangan itu sendiri ialah penyelesaian. Titik merah ialah penyelesaian yang bermula pada 2.05, mendaki menghampiri 6. Ia bergerak paling pantas di mana |<i>f</i>| paling besar.</p>
      <p>Oleh sebab <i>f</i> tidak melibatkan <i>t</i>, menganjakkan penyelesaian dalam masa memberikan penyelesaian lain. Itulah sebabnya setiap lajur medan cerun adalah sama.</p>
`,
    cam: cam('phase', 24), lit: 'phaseNow', look: { tan: 0 }, scene: 'phase',
    fig: "f(y) dan garis fasa",
  },
  {
    kicker: '2.3', title: "Kestabilan", sub: "cerun f pada keseimbangan",
    body: `
      <p class="lede">Keseimbangan <b>stabil</b> jika penyelesaian yang bermula berhampirannya kekal berhampiran dan menghampirinya, dan <b>tak stabil</b> jika ia bergerak menjauh.</p>
      <p>Berhampiran <i>y</i>*, gantikan <i>f</i> dengan garis tangennya: ${t(String.raw`f(y) \approx f'(y^*)(y - y^*)`)}. Maka jarak daripada keseimbangan mematuhi</p>
      <div class="eq">${tex(String.raw`(y - y^*)' \approx f'(y^*)\,(y - y^*) \;\Rightarrow\; y - y^* \approx Ce^{f'(y^*)\,t}`)}</div>
      <p>Ia mengecil jika ${t(String.raw`f'(y^*) < 0`)} dan membesar jika ${t(String.raw`f'(y^*) > 0`)}. Di sini ${t(String.raw`f'(y) = -${M.KA}(3y^2 - 16y + 12)`)}:</p>
      <table class="data">
        <tr><th><i>y</i>*</th>${M.EQ.map(y => `<td>${y}</td>`).join('')}</tr>
        <tr><th><i>f</i>′(<i>y</i>*)</th>${M.EQ.map(y => `<td>${f(M.df(y), 1)}</td>`).join('')}</tr>
        <tr><th></th>${M.STABLE.map(s => `<td>${s ? 'stable' : 'unstable'}</td>`).join('')}</tr>
      </table>
      <p>Berhampiran 6, jurang menutup seperti ${t('e^{-1.2t}')}: ia menjadi separuh setiap ${f(Math.LN2 / 1.2)} unit masa. Berhampiran 2, jurang menjadi dua kali ganda setiap ${f(Math.LN2 / 0.4)}.</p>
      <p>Jika ${t(String.raw`f'(y^*) = 0`)} ujian itu tidak menyatakan apa-apa. Bagi ${t(String.raw`y' = (y - 1)^2`)}, <i>y</i> naik pada kedua-dua sisi 1: <b>separa stabil</b>, menarik dari bawah dan menolak dari atas.</p>
`,
    cam: cam('phase', 24, { az: 5 }), lit: 'tangents', look: { tan: 1 }, scene: 'stab',
    fig: "Cerun f′(y*)",
  },
  {
    kicker: '2.4', title: "Bifurkasi", sub: "menuai populasi",
    body: `
      <p class="lede">Populasi ikan membesar secara logistik, dan perikanan mengambil <i>H</i> ekor ikan setahun:</p>
      <div class="eq">${tex(String.raw`P' = ${M.R_H}\,P\left(1 - \frac{P}{${M.K_H}}\right) - H`)}</div>
      <p>Keseimbangan menyelesaikan ${t(String.raw`${M.R_H}P(1 - P/${M.K_H}) = H`)}. Dengan rumus kuadratik,</p>
      <div class="eq">${tex(String.raw`P^* = 500\left(1 \pm \sqrt{1 - H/${M.HMAX}}\right)`)}</div>
      <p>Dengan <i>H</i> = ${M.H_ROUND} ia ialah ${f(M.EQ_ROUND[0], 0)} dan ${f(M.EQ_ROUND[1], 0)}. Yang atas stabil, keadaan mantap perikanan itu. Yang bawah tak stabil: populasi yang ditolak ke bawahnya runtuh.</p>
      <p>Apabila <i>H</i> meningkat kedua-duanya bergerak merapat, dan pada ${t(String.raw`H = rK/4 = ${M.HMAX}`)}, puncak kadar pertumbuhan, ia bertemu dan lenyap. Bagi sebarang tuaian yang lebih besar <i>P</i>′ &lt; 0 pada setiap <i>P</i>, dan populasi pupus, walau sebesar mana ia bermula.</p>
      <p>Perubahan mendadak pada keseimbangan apabila parameter melepasi suatu nilai ialah <b>bifurkasi</b>; jenis ini, dua keseimbangan bergabung dan hilang, ialah bifurkasi pelana-nod. Rajah memplot keseimbangan terhadap <i>H</i>: cabang stabil penuh, cabang tak stabil putus-putus.</p>
`,
    cam: cam('harvest', 25, { az: -5 }), lit: 'harvestNow', look: {}, scene: 'harvest',
    fig: "Keseimbangan terhadap tuaian H",
  },
  {
    kicker: '2.5', title: "Model tak linear", sub: "jatuh melawan seretan kuadratik",
    body: `
      <p class="lede">Pada laju penerjun udara, rintangan udara bertambah dengan kuasa dua laju. Untuk jisim <i>m</i> = ${M.MASS} kg dan pekali seretan <i>c</i> = ${M.CD} kg/m:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{dt} = g - \frac{c}{m}v^2 = ${M.G} - \frac{v^2}{320}`)}</div>
      <p>Ia autonomus, dan garis fasanya mempunyai satu keseimbangan untuk <i>v</i> &gt; 0: ${t(String.raw`v_T = \sqrt{mg/c} = \sqrt{3136} = ${M.VT}`)} m/s, stabil.</p>
      <p>Ia juga terpisahkan. Dengan pecahan separa, ${t(String.raw`\int \frac{dv}{g - kv^2}`)} memberikan</p>
      <div class="eq">${tex(String.raw`v(t) = v_T \tanh\!\left(\frac{g\,t}{v_T}\right) = ${M.VT}\tanh(${+(M.G / M.VT).toFixed(3)}\,t)`)}</div>
      <p>Untuk <i>t</i> yang kecil, tanh <i>x</i> ≈ <i>x</i>, jadi <i>v</i> ≈ <i>gt</i>: pada mulanya jatuhan itu bebas (garis putus-putus). Penerjun udara mencapai 90% laju terminal apabila ${t(String.raw`\tanh x = 0.9`)}, pada <i>t</i> ≈ ${f(M.T90)} s.</p>
`,
    cam: cam('drag', 25, { az: 5 }), lit: 'dragNow', look: {}, scene: 'drag',
    fig: "v′ = g − (c/m)v²",
  },
];

const ff = (x, n = 2) => f(x, n);
export const PLATES = {
  coverField: { text: "Cerun bergantung pada y sahaja, jadi setiap lajur tembereng adalah sama.", facts: () => [['f(y)', "−0.05y(y − 2)(y − 6)"]] },
  coverEq: { text: "Penyelesaian malar y = 0, 2, 6, di mana cerun ialah sifar.", facts: () => [['equilibria', M.EQ.join(', ')]] },
  coverSols: { text: "Enam penyelesaian. Yang bermula di bawah 2 tenggelam ke 0, yang di atas naik atau turun ke 6. Tiada yang melintasi keseimbangan.",
    facts: s => { const tc = M.grow(M.clk(s, 'cover'), M.T_END); return [['t', ff(tc, 1)], ...M.Y0S.map((y0, i) => [`from ${f(y0)}`, ff(M.sol(i, tc))])]; } },
  coverLine: { text: "Garis fasa: paksi-y dengan anak panah bagi tanda f, titik penuh untuk keseimbangan stabil, titik kosong untuk yang tak stabil.",
    facts: () => [['stable', '0, 6'], ['unstable', '2']] },
  tank: { text: `Tangki ${M.VOL} L yang dikacau rata. Aliran masuk dan keluar sama, jadi isi padu tidak pernah berubah.`, facts: () => [['volume', `${M.VOL} L`]] },
  flows: { text: `Air garam pada ${M.CIN} kg/L masuk pada ${M.FLOW} L/min; campuran keluar pada ${M.FLOW} L/min, pada kepekatan tangki Q/${M.VOL}.`,
    facts: () => [["garam masuk", `${M.RATE_IN} kg/min`], ["garam keluar", `Q/${M.TAU} kg/min`]] },
  salt: { text: "Garam yang terlarut dalam tangki, bertambah menghampiri kepekatan aliran masuk.",
    facts: s => { const Q = M.tank(M.grow(M.clk(s, 'tank'), M.TANK_T)); return [['Q', `${ff(Q)} kg`], ['concentration', `${ff(Q / M.VOL, 3)} kg/L`]]; } },
  amount: { text: `Penyelesaian Q = ${M.QMAX}(1 − e^(−t/${M.TAU})).`, facts: () => [[`Q(${M.T_CHECK})`, `${ff(M.Q_CHECK)} kg`], ["separuh had pada", `${ff(M.T_HALF)} min`]] },
  now: { text: "Cerun tangen ialah kadar yang diberikan oleh persamaan: 1 − Q/20 kg/min, semakin kecil apabila tangki terisi.",
    facts: s => { const t = M.grow(M.clk(s, 'tank'), M.TANK_T), Q = M.tank(t); return [['t', `${ff(t, 1)} min`], ['Q', `${ff(Q)} kg`], ['Q′', `${ff(M.tankRate(Q), 3)} kg/min`]]; } },
  tankLimit: { text: `Masuk sama dengan keluar apabila Q/${M.TAU} = ${M.RATE_IN}, pada ${M.QMAX} kg.`, facts: () => [['limit', `${M.QMAX} kg`]] },
  fGraph: { text: "Sebelah kanan persamaan, f(y) = −0.05y(y − 2)(y − 6), sebagai fungsi y. Sifarnya ialah keseimbangan.",
    facts: () => [['zeros', '0, 2, 6']] },
  phaseLine: { text: "Anak panah pada paksi-y: ke kanan (y bertambah) di mana graf di atas paksi, ke kiri di mana ia di bawah.", facts: () => [["naik pada", '(−∞, 0), (2, 6)'], ["turun pada", '(0, 2), (6, ∞)']] },
  phaseEq: { text: "Penuh: stabil (anak panah menghala masuk pada kedua-dua sisi). Kosong: tak stabil (anak panah menghala menjauh).", facts: () => [['0', 'stable'], ['2', 'unstable'], ['6', 'stable']] },
  phaseNow: { text: "Penyelesaian yang bermula pada y = 2.05: nilainya pada paksi, dan kadarnya f(y) di atasnya.",
    facts: s => { const y = M.sol(M.PHASE_I, M.grow(M.clk(s, 'phase'), M.T_END)); return [['y', ff(y)], ['f(y)', ff(M.f(y), 3)]]; } },
  tangents: { text: "Garis tangen kepada f pada sifarnya. Menurun bermaksud stabil, menaik bermaksud tak stabil.", facts: () => M.EQ.map(y => [`f′(${y})`, ff(M.df(y), 1)]) },
  upper: { text: "Keseimbangan atas 500(1 + √(1 − H/125)): stabil, tempat populasi menetap.", facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[1], 0) : 'none']]; } },
  lower: { text: "Keseimbangan bawah 500(1 − √(1 − H/125)): tak stabil, satu ambang.", facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[0], 0) : 'none']]; } },
  fold: { text: `Pada H = ${M.HMAX} kedua-dua keseimbangan bertemu pada P = ${M.K_H / 2}, dan selepasnya tiada lagi.`, facts: () => [['H', `${M.HMAX}`], ['P', `${M.K_H / 2}`]] },
  harvestNow: { text: "Garis fasa untuk tuaian semasa, dilukis menegak: naik di antara keseimbangan, turun di luarnya.",
    facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['equilibria', e.length ? e.map(p => ff(p, 0)).join(', ') : "tiada: runtuh"]]; } },
  dragCurve: { text: `v = ${M.VT} tanh(gt/${M.VT}), dari rehat.`, facts: s => { const t = M.grow(M.clk(s, 'drag'), M.DRAG_T); return [['t', `${ff(t, 1)} s`], ['v', `${ff(M.drag(t), 1)} m/s`]]; } },
  freeFall: { text: "Tanpa udara, v = gt. Untuk satu dua saat pertama penerjun udara mengikutinya dengan rapat.", facts: () => [['slope', `${M.G} m/s²`]] },
  dragTerminal: { text: `Berat dan seretan seimbang pada v = √(mg/c). Titik itu ialah 90% daripadanya, ${ff(0.9 * M.VT, 1)} m/s.`, facts: () => [['terminal', `${M.VT} m/s`], ["90% pada", `${ff(M.T90)} s`]] },
  dragNow: { text: "Pecutan 9.8 − v²/320, cerun lengkung.", facts: s => { const v = M.drag(M.grow(M.clk(s, 'drag'), M.DRAG_T)); return [['v', `${ff(v, 1)} m/s`], ['v′', `${ff(M.dragRate(v))} m/s²`]]; } },
};

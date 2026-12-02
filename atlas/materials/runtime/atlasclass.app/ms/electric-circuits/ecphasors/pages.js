// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const pol = (z, n = 2) => `${g(M.abs(z), n)}∠${g(M.deg(M.arg(z)), 2)}°`;
const { MAINS, PART } = M;
const XL = M.Z_L[1], XC = -M.Z_C[1];

export const PAGES = [
  {
    kicker: "Bab 8", title: "Sinusoid dan fasor", sub: "litar ac dengan nombor kompleks",
    body: `
      <p class="lede">Grid kuasa membekalkan sinusoid: di Amerika Syarikat, ${MAINS.Vrms} V pada ${MAINS.f} Hz. Radio, audio dan kebanyakan pemprosesan isyarat juga dibina daripada sinusoid. Dan litar linear yang dipacu oleh sinusoid bertindak balas, setelah fananya reda, dengan sinusoid berfrekuensi sama di mana-mana.</p>
      <p>Menyelesaikan litar sedemikian dengan terbitan adalah meletihkan. Helah bab ini ialah menganggap setiap sinusoid sebagai bayang anak panah yang berputar pada satah kompleks: <b>fasor</b>. Rajah menunjukkan voltan alur keluar dengan cara itu: anak panah sepanjang ${g(M.VM, 1)} V berputar ${MAINS.f} kali sesaat, yang bahagian nyatanya (biru) ialah voltan pada setiap detik.</p>
      <p>Dengan fasor, kapasitor dan pearuh menjadi rintangan kompleks, terbitan menjadi pendaraban, dan setiap teknik dc daripada lima bab pertama berfungsi tanpa perubahan. Bab ini merangkumi:</p>
      <ul class="rules">
        <li><b>sinusoid</b>, nilai <b>rms</b> dan <b>fasor</b>;</li>
        <li><b>impedans</b> dan analisis litar fasor;</li>
        <li><b>kuasa</b> ac: purata, regangan dan ketara, serta <b>faktor kuasa</b>.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: 0.1 }), lit: 'opPhasor', look: {}, scene: 'open',
    fig: "Fasor berputar dan gelombang yang dilukisnya",
  },
  {
    kicker: '8.1', title: "Sinusoid", sub: "v = V_m cos(ωt + φ)",
    body: `
      <p class="lede">Voltan sinusoid ditulis</p>
      <div class="eq">${tex(String.raw`v(t) = V_m\cos(\omega t + \phi)`)}</div>
      <p>dengan tiga nombor: <b>amplitud</b> <i>V<sub>m</sub></i> (puncak), <b>frekuensi sudut</b> ω dalam rad/s, dan <b>fasa</b> φ, yang menganjakkan gelombang sepanjang masa.</p>
      <p>Gelombang berulang setiap <b>kala</b> <i>T</i> = 2π/ω; <b>frekuensi</b> <i>f</i> = 1/<i>T</i> dalam hertz (kitaran sesaat), maka ω = 2π<i>f</i>. Bagi bekalan elektrik AS:</p>
      ${rows(['', 'value'], [["frekuensi <i>f</i>", `${MAINS.f} Hz`], ["frekuensi sudut ω = 2π<i>f</i>", `${g(M.OMEGA, 1)} rad/s`], ["kala <i>T</i> = 1/<i>f</i>", `${g(M.T_MS, 2)} ms`], ["amplitud <i>V<sub>m</sub></i>", `${g(M.VM, 1)} V`]])}
      <p>Amplitud bukan ${MAINS.Vrms} V. ${MAINS.Vrms} V pada label ialah nilai <b>rms</b> (8.2); puncaknya √2 kali lebih besar, ${g(M.VM, 1)} V. Bekalan 230 V Eropah memuncak pada kira-kira 325 V.</p>
      <p>Apabila dua sinusoid berkongsi frekuensi, beza fasanya menyatakan yang mana datang dahulu. Jika <i>v</i> = cos(ω<i>t</i> + 30°) dan <i>i</i> = cos(ω<i>t</i> − 20°), <i>v</i> <b>mendahului</b> <i>i</i> sebanyak 50°: ia mencapai setiap puncak 50° kitaran lebih awal. Sinus ialah kosinus yang ketinggalan 90°: sin ω<i>t</i> = cos(ω<i>t</i> − 90°).</p>`,
    cam: cam('sinusoid', 16, { az: 5 }), lit: 'snParts', look: {}, scene: 'sinusoid',
    fig: "Voltan alur keluar dinding",
  },
  {
    kicker: '8.2', title: "Nilai RMS", sub: "setara dc",
    body: `
      <p class="lede">Sinusoid mempunyai purata sifar, maka puratanya tidak menyatakan apa-apa tentang seberapa banyak yang boleh dilakukannya. Yang penting untuk pemanasan ialah <i>kuasa</i> purata, yang berkadar dengan <i>kuasa dua</i> voltan.</p>
      <p>Sambungkan alur keluar kepada lampu ${M.LAMP} Ω. Kuasa <i>v</i>²/<i>R</i> (merah) berayun antara 0 dan ${g(M.P_PEAK, 1)} W dua kali setiap kitaran (cahaya berkelip pada ${2 * MAINS.f} Hz, terlalu pantas untuk dilihat). Oleh sebab purata cos² ialah ½, purata itu tepat separuh puncak: ${g(M.P_LAMP, 1)} W (biru).</p>
      <p>Nilai <b>punca min kuasa dua</b> ialah voltan dc yang akan memberikan purata kuasa yang sama itu: punca kuasa dua bagi min kuasa dua.</p>
      <div class="eq">${tex(String.raw`V_{rms} = \sqrt{\frac{1}{T}\int_0^T v^2\,dt} = \frac{V_m}{\sqrt 2}`)}</div>
      <p>√2 hanya berlaku untuk sinusoid; rms gelombang segi empat sama sama dengan puncaknya. Dengan nilai rms, rumus kuasa dc digunakan tanpa perubahan:</p>
      <div class="eq">${tex(String.raw`P = \frac{V_{rms}^2}{R} = \frac{${MAINS.Vrms}^2}{${M.LAMP}} = ${g(M.P_LAMP)}\ \text{W}`)}</div>
      <p>Meter, plat nama dan alur keluar dinding memberikan nilai rms kecuali dinyatakan sebaliknya. Lampu itu menarik ${g(MAINS.Vrms / M.LAMP, 3)} A rms, ${g(MAINS.Vrms / M.LAMP * Math.SQRT2, 3)} A puncak.</p>`,
    cam: cam('rms', 16, { az: -5 }), lit: 'rmAverage', look: {}, scene: 'rms',
    fig: "Kuasa ke dalam lampu",
  },
  {
    kicker: '8.3', title: "Fasor", sub: "sinusoid sebagai nombor kompleks",
    body: `
      <p class="lede">Rumus Euler, <i>e<sup>jθ</sup></i> = cos θ + <i>j</i> sin θ, menjadikan kosinus bahagian nyata nombor kompleks yang berputar (jurutera menulis <i>j</i> bagi √−1, kerana <i>i</i> ialah arus):</p>
      <div class="eq">${tex(String.raw`V_m\cos(\omega t + \phi) = \operatorname{Re}\big\{V_m e^{j\phi}\,e^{j\omega t}\big\}`)}</div>
      <p>Setiap voltan dan arus dalam litar berkongsi faktor <i>e<sup>jωt</sup></i>, maka gugurkannya. Apa yang tinggal, satu nombor kompleks yang memegang amplitud dan fasa, ialah <b>fasor</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf V = V_m\angle\phi = V_m e^{j\phi}`)}</div>
      <p>Menambah sinusoid berfrekuensi sama menjadi menambah nombor kompleks. Ambil 3 cos ω<i>t</i> + 4 sin ω<i>t</i>. Sebagai fasor, 3∠0° + 4∠−90° = 3 − <i>j</i>4, yang panjangnya √(3² + 4²) = ${g(M.abs(M.SUM))} dan sudutnya ${g(M.deg(M.arg(M.SUM)), 2)}°:</p>
      <div class="eq">${tex(String.raw`3\cos\omega t + 4\sin\omega t = 5\cos(\omega t - ${g(-M.deg(M.arg(M.SUM)), 2)}^\circ)`)}</div>
      <p>Dalam rajah dua anak panah biru ditambah hujung ke pangkal dan berputar bersama; bayang hasil tambah merah ialah gelombang merah. (Di sini ω = 1000 rad/s, maka satu putaran mengambil 2π ms.)</p>
      <p>Pembezaan mendarab dengan <i>j</i>ω, kerana d/d<i>t</i> bagi <i>e<sup>jωt</sup></i> ialah <i>j</i>ω<i>e<sup>jωt</sup></i>: putaran 90° dan regangan sebanyak ω. Pengamiran membahagi dengan <i>j</i>ω. Itulah yang menukar persamaan pembezaan litar menjadi aljabar.</p>`,
    cam: cam('phasors', 25, { az: 6, dx: 0.1 }), lit: 'phSum', look: {}, scene: 'phasors',
    fig: "Dua fasor dan hasil tambahnya",
  },
  {
    kicker: '8.4', title: "Impedans", sub: "Z = V/I",
    body: `
      <p class="lede">Tulis hukum setiap unsur dengan fasor. Perintang: <b>V</b> = <i>R</i><b>I</b>. Pearuh: <i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i> menjadi <b>V</b> = <i>j</i>ω<i>L</i><b>I</b>. Kapasitor: <i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i> menjadi <b>I</b> = <i>j</i>ω<i>C</i><b>V</b>. Setiap satu ialah hukum Ohm dengan <b>impedans</b> kompleks <b>Z</b> = <b>V</b>/<b>I</b>, dalam ohm:</p>
      ${rows(['element', "<b>Z</b>", `pada ${M.W} rad/s`, "<i>i</i> relatif kepada <i>v</i>"], [[`<i>R</i> = ${PART.R} Ω`, "<i>R</i>", `${g(M.Z_R[0])} Ω`, "sefasa"], [`<i>L</i> = ${PART.L * 1e3} mH`, "<i>j</i>ω<i>L</i>", `<i>j</i>${g(XL)} Ω`, "ketinggalan 90°"], [`<i>C</i> = ${PART.C * 1e6} µF`, "1/<i>j</i>ω<i>C</i> = −<i>j</i>/ω<i>C</i>", `−<i>j</i>${g(XC)} Ω`, "mendahului 90°"]])}
      <p>Bahagian khayalan impedans ialah <b>regangan</b>nya <i>X</i>. Regangan pearuh ω<i>L</i> bertambah dengan frekuensi: pada dc ia litar pintas, pada frekuensi yang sangat tinggi ia litar terbuka. Regangan kapasitor, 1/ω<i>C</i>, berkurang dengan frekuensi: terbuka pada dc, litar pintas pada frekuensi tinggi. Kedua-duanya sepadan dengan peraturan dc dalam Bab 6.</p>
      <p>Graf menunjukkan pearuh: arusnya (merah) memuncak suku kitaran selepas voltannya (biru). Ingatan mudah: <b>ELI the ICE man</b>. Dalam pearuh (L), voltan (E) mendahului arus (I); dalam kapasitor (C), arus mendahului voltan.</p>
      <p>Impedans bergabung sama seperti rintangan: secara siri ia bertambah, secara selari salingannya (<b>admitans</b> <b>Y</b> = 1/<b>Z</b>) bertambah.</p>`,
    cam: cam('impedance', 25, { az: -6, dx: 0.1 }), lit: 'imL', look: {}, scene: 'impedance',
    fig: "Impedans pada satah kompleks",
  },
  {
    kicker: '8.5', title: "Analisis litar fasor", sub: "kaedah dc, nombor kompleks",
    body: `
      <p class="lede">Untuk menyelesaikan litar ac dalam keadaan mantap: tukar setiap sumber kepada fasor dan setiap unsur kepada impedans, selesaikan dengan mana-mana kaedah dc (KVL, KCL, pembahagi, nod, mesh, Thévenin), kemudian tukar fasor kembali kepada sinusoid.</p>
      <p>Rajah memacu ${PART.R} Ω dan ${PART.L * 1e3} mH secara siri dengan <i>v</i> = ${M.VS} cos(${M.W}<i>t</i>) V. Impedans pearuh ialah <i>j</i>(${M.W})(${PART.L}) = <i>j</i>${g(XL)} Ω, maka</p>
      <div class="eq">${tex(String.raw`\mathbf Z = ${PART.R} + j${g(XL)} = ${g(M.abs(M.Z_RL))}\angle ${g(M.deg(M.THETA), 2)}^\circ\ \Omega, \qquad \mathbf I = \frac{\mathbf V}{\mathbf Z} = \frac{${M.VS}\angle 0^\circ}{${g(M.abs(M.Z_RL))}\angle ${g(M.deg(M.THETA), 2)}^\circ} = ${g(M.abs(M.I5))}\angle {-${g(M.deg(M.THETA), 2)}^\circ}\ \text{A}`)}</div>
      <p>Membahagi nombor kompleks dalam bentuk kutub membahagi panjang dan menolak sudut. Kembali ke domain masa: <i>i</i> = ${g(M.abs(M.I5))} cos(${M.W}<i>t</i> − ${g(M.deg(M.THETA), 2)}°) A. Arus ketinggalan daripada sumber sebanyak ${g(M.deg(M.THETA), 2)}°.</p>
      <p>Voltan unsur: <b>V</b><sub><i>R</i></sub> = <i>R</i><b>I</b> = ${pol(M.VR5)} V dan <b>V</b><sub><i>L</i></sub> = <i>j</i>${g(XL)}<b>I</b> = ${pol(M.VL5)} V. Puncaknya berjumlah ${g(M.abs(M.VR5) + M.abs(M.VL5))} V, lebih daripada ${M.VS} V sumber, namun KVL berlaku: puncak datang pada masa yang berbeza. Sebagai anak panah, hujung ke pangkal, ia menambah tepat kepada ${M.VS}∠0° (merah).</p>`,
    cam: cam('analysis', 25, { az: 6, dx: -0.1 }), lit: 'anSum', look: {}, scene: 'analysis',
    fig: "Voltan litar RL siri sebagai fasor",
  },
  {
    kicker: '8.6', title: "Kuasa AC", sub: "P, Q, S dan faktor kuasa",
    body: `
      <p class="lede">Kuasa seketika ke dalam beban RL yang sama ialah <i>p</i> = <i>vi</i>. Dengan arus ketinggalan, ia berayun antara ${g(M.P_AVG - M.S_APP)} W dan ${g(M.P_AVG + M.S_APP)} W pada dua kali frekuensi sumber. Ia menjadi <i>negatif</i> untuk sebahagian setiap kitaran: pearuh memulangkan tenaga tersimpan kepada sumber.</p>
      <p>Puratanya ialah <b>kuasa</b> (nyata) <b>purata</b>, bahagian yang melakukan kerja dan menghasilkan haba:</p>
      <div class="eq">${tex(String.raw`P = V_{rms}I_{rms}\cos\theta = ${g(M.VRMS)}\times${g(M.IRMS, 4)}\times${g(M.PF)} = ${g(M.P_AVG)}\ \text{W}`)}</div>
      <p>dengan θ, sudut antara voltan dan arus, ialah sudut impedans beban. Semak: semuanya masuk ke dalam perintang, <i>I</i><sub>rms</sub>²<i>R</i> = ${g(M.IRMS ** 2, 3)} × ${PART.R} = ${g(M.IRMS ** 2 * PART.R)} W.</p>
      <p>Dua kuantiti lagi melengkapkan <b>segi tiga kuasa</b>:</p>
      ${rows(['', 'formula', 'here', 'unit'], [["kuasa ketara <i>S</i>", "<i>V</i><sub>rms</sub><i>I</i><sub>rms</sub>", g(M.S_APP), 'VA'], ["kuasa nyata <i>P</i>", "<i>S</i> cos θ", g(M.P_AVG), 'W'], ["kuasa regangan <i>Q</i>", "<i>S</i> sin θ", g(M.Q), 'var'], ["faktor kuasa", "cos θ", g(M.PF), 'lagging']])}
      <p><i>Q</i> mengukur tenaga yang berulang-alik setiap kitaran tanpa digunakan. <b>Faktor kuasa</b> <i>P</i>/<i>S</i> = cos θ menyatakan berapa banyak arus yang melakukan kerja berguna: di sini ${g(M.PF * 100, 0)}%. Perintang tulen mempunyai faktor kuasa 1; pearuh atau kapasitor tulen, 0.</p>`,
    cam: cam('power', 25, { az: -6, dx: 0.1 }), lit: 'pwTriangle', look: {}, scene: 'power',
    fig: "Kuasa seketika dan segi tiga kuasa",
  },
  {
    kicker: '8.7', title: "Pembetulan faktor kuasa", sub: "membatalkan arus regangan",
    body: `
      <p class="lede">Sumber mesti membekalkan arus penuh, ${g(M.abs(M.I5))} A puncak, tetapi hanya sebahagiannya melakukan kerja. Selebihnya masih memanaskan dawai dan membebankan penjana, maka syarikat utiliti mengenakan caj kepada pelanggan besar (kilang yang penuh dengan motor, yang bersifat aruhan) untuk faktor kuasa yang rendah.</p>
      <p>Penawarnya ialah kapasitor merentasi beban. Arus kapasitor mendahului sebanyak 90°, bertentangan dengan bahagian ketinggalan pearuh, maka keduanya saling membatalkan. Untuk membatalkan <i>Q</i> = ${g(M.Q)} var:</p>
      <div class="eq">${tex(String.raw`C = \frac{Q}{\omega V_{rms}^2} = \frac{${g(M.Q)}}{${M.W}\times ${g(M.VRMS)}^2} = ${g(M.C_PF * 1e6)}\ \mu\text{F}`)}</div>
      <p>Rajah memasangnya secara beransur-ansur. Arus beban tidak berubah, ${pol(M.I5)} A (biru); kapasitor menambah ${pol(M.IC7)} A, lurus ke atas; arus sumber (merah) ialah hasil tambahnya, KCL dengan fasor. Dengan kapasitor dipasang sepenuhnya ia ialah ${pol(M.I7)} A: sefasa dengan voltan, faktor kuasa 1.</p>
      ${rows(['', 'before', 'after'], [["arus sumber (puncak)", `${g(M.abs(M.I5))} A`, `${g(M.abs(M.I7))} A`], ["faktor kuasa", g(M.PF), '1'], ["kuasa nyata", `${g(M.P_AVG)} W`, `${g(M.P_AVG)} W`], ["kuasa ketara", `${g(M.S_APP)} VA`, `${g(M.P_AVG)} VA`]])}
      <p>Beban mendapat ${g(M.P_AVG)} W yang sama, dan sumber membekalkan arus ${g((1 - M.abs(M.I7) / M.abs(M.I5)) * 100, 0)}% kurang. Kehilangan pendawaian, yang berkadar dengan kuasa dua arus, berkurang ${g((1 - (M.abs(M.I7) / M.abs(M.I5)) ** 2) * 100, 0)}%.</p>`,
    cam: cam('pfc', 25, { az: 6, dx: -0.1 }), lit: 'pfSource', look: {}, scene: 'pfc',
    fig: "Kapasitor membatalkan arus regangan",
  },
];

const r = (x, n = 2) => f(x, n);
const ang = (z, n = 1) => `${r(M.abs(z), 2)}∠${r(M.deg(M.arg(z)), n)}°`;
export const PLATES = {
  opPhasor: { text: "Fasor: anak panah yang berputar pada ω. Bahagian nyatanya (biru) ialah voltan sekarang.", facts: s => [['angle', `${r(M.deg(M.thM(s.c)) % 360, 0)}°`], ['v', `${r(M.vMains(M.scrollM(s.c)), 1)} V`]] },
  opWave: { text: "Voltan alur keluar terhadap masa.", facts: () => [['peak', `${r(M.VM, 1)} V`], ['rms', `${MAINS.Vrms} V`], ['f', `${MAINS.f} Hz`]] },
  snWave: { text: "Sinusoid: amplitud, frekuensi dan fasa.", facts: s => [['t', `${r(M.scrollM(s.c), 2)} ms`], ['v', `${r(M.vMains(M.scrollM(s.c)), 1)} V`]] },
  snParts: { text: "Amplitud, dari paksi ke puncak, dan kala, dari puncak ke puncak.", facts: () => [['V_m', `${r(M.VM, 1)} V`], ['T', `${r(M.T_MS)} ms`]] },
  rmPower: { text: "Kuasa ke dalam lampu 144 Ω: sentiasa positif, memuncak dua kali setiap kitaran.", facts: s => [['p', `${r(M.pLamp(M.scrollM(s.c)), 1)} W`]] },
  rmAverage: { text: "Kuasa purata: separuh puncak, bagi sinusoid.", facts: () => [['P', `${r(M.P_LAMP, 0)} W`], ['V_rms', `${MAINS.Vrms} V`]] },
  phParts: { text: "Dua fasor, ditambah hujung ke pangkal, dan gelombang yang diwakilinya.", facts: () => [['first', '3∠0°'], ['second', '4∠−90°']] },
  phSum: { text: "Hasil tambah: satu fasor, satu sinusoid.", facts: () => [['sum', ang(M.SUM, 2)]] },
  imR: { text: "Impedans perintang: nyata.", facts: () => [['Z_R', `${PART.R} Ω`]] },
  imC: { text: "Impedans kapasitor: khayalan negatif.", facts: () => [['Z_C', `−j${r(XC, 0)} Ω`]] },
  imL: { text: "Impedans pearuh: khayalan positif.", facts: () => [['Z_L', `j${r(XL, 0)} Ω`]] },
  imWaves: { text: "Voltan dan arus pearuh: arus ketinggalan suku kitaran.", facts: () => [['phase', "i ketinggalan daripada v sebanyak 90°"]] },
  anCircuit: { text: "Litar RL siri dipacu pada 1000 rad/s.", facts: () => [['Z', ang(M.Z_RL, 2) + ' Ω'], ['I', ang(M.I5, 2) + ' A']] },
  anParts: { text: "Voltan perintang dan pearuh, pada sudut tepat.", facts: () => [['V_R', ang(M.VR5) + ' V'], ['V_L', ang(M.VL5) + ' V']] },
  anSum: { text: "Hasil tambah fasornya: voltan sumber.", facts: () => [['V_s', `${M.VS}∠0° V`]] },
  pwCurve: { text: "Kuasa seketika, negatif untuk sebahagian setiap kitaran.", facts: s => [['p', `${r(M.p6(M.scrollW(s.c)), 1)} W`]] },
  pwAverage: { text: "Puratanya: kuasa nyata.", facts: () => [['P', `${r(M.P_AVG, 0)} W`]] },
  pwTriangle: { text: "Segi tiga kuasa: kuasa nyata mengufuk, kuasa regangan menegak, kuasa ketara hipotenus.", facts: () => [['S', `${r(M.S_APP, 0)} VA`], ['P', `${r(M.P_AVG, 0)} W`], ['Q', `${r(M.Q, 0)} var`], ['pf', r(M.PF)]] },
  pfCircuit: { text: "Beban RL dengan kapasitor merentasinya.", facts: () => [['C', `${r(M.C_PF * 1e6)} µF`]] },
  pfCap: { text: "Arus kapasitor: 90° mendahului voltan.", facts: s => [['I_C', `${r(M.abs(M.IC7) * M.pfK(s.c))} A`]] },
  pfLoad: { text: "Arus beban, sama dengan atau tanpa kapasitor.", facts: () => [['I', ang(M.I5) + ' A']] },
  pfSource: { text: "Arus yang dibekalkan sumber: beban tambah kapasitor.", facts: s => { const I = M.iSrc(M.pfK(s.c)); return [['I', ang(I) + ' A'], ['pf', r(Math.cos(M.arg(I)))]]; } },
};

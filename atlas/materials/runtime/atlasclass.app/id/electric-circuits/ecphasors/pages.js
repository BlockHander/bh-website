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
    kicker: "Bab 8", title: "Sinusoida dan fasor", sub: "rangkaian AC dengan bilangan kompleks",
    body: `
      <p class="lede">Jaringan listrik menyalurkan sinusoida: di Amerika Serikat, ${MAINS.Vrms} V pada ${MAINS.f} Hz. Radio, audio, dan sebagian besar pengolahan sinyal juga dibangun dari sinusoida. Dan rangkaian linear yang digerakkan sinusoida, setelah transiennya hilang, merespons dengan sinusoida berfrekuensi sama di mana-mana.</p>
      <p>Menyelesaikan rangkaian seperti itu dengan turunan itu melelahkan. Trik bab ini adalah memperlakukan setiap sinusoida sebagai bayangan sebuah panah yang berputar pada bidang kompleks: sebuah <b>fasor</b>. Gambar ini menunjukkan tegangan stopkontak dengan cara itu: panah sepanjang ${g(M.VM, 1)} V yang berputar ${MAINS.f} kali per detik, dengan bagian riilnya (biru) adalah tegangan pada setiap saat.</p>
      <p>Dengan fasor, kapasitor dan induktor menjadi hambatan kompleks, turunan menjadi perkalian, dan setiap teknik DC dari lima bab pertama bekerja tanpa perubahan. Bab ini membahas:</p>
      <ul class="rules">
        <li><b>sinusoida</b>, nilai <b>rms</b>, dan <b>fasor</b>;</li>
        <li><b>impedansi</b> dan analisis rangkaian dengan fasor;</li>
        <li><b>daya</b> AC: rata-rata, reaktif, dan semu, serta <b>faktor daya</b>.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: 0.1 }), lit: 'opPhasor', look: {}, scene: 'open',
    fig: "Fasor yang berputar dan gelombang yang digambarnya",
  },
  {
    kicker: '8.1', title: "Sinusoida", sub: "v = V_m cos(ωt + φ)",
    body: `
      <p class="lede">Tegangan sinusoidal ditulis</p>
      <div class="eq">${tex(String.raw`v(t) = V_m\cos(\omega t + \phi)`)}</div>
      <p>dengan tiga angka: <b>amplitudo</b> <i>V<sub>m</sub></i> (puncak), <b>frekuensi sudut</b> ω dalam rad/s, dan <b>fase</b> φ, yang menggeser gelombang sepanjang waktu.</p>
      <p>Gelombang berulang setiap <b>periode</b> <i>T</i> = 2π/ω; <b>frekuensi</b> <i>f</i> = 1/<i>T</i> dalam hertz (siklus per detik), sehingga ω = 2π<i>f</i>. Untuk listrik jaringan AS:</p>
      ${rows(['', 'value'], [["frekuensi <i>f</i>", `${MAINS.f} Hz`], ["frekuensi sudut ω = 2π<i>f</i>", `${g(M.OMEGA, 1)} rad/s`], ["periode <i>T</i> = 1/<i>f</i>", `${g(M.T_MS, 2)} ms`], ["amplitudo <i>V<sub>m</sub></i>", `${g(M.VM, 1)} V`]])}
      <p>Amplitudonya bukan ${MAINS.Vrms} V. ${MAINS.Vrms} V pada label adalah nilai <b>rms</b> (8.2); puncaknya √2 kali lebih besar, ${g(M.VM, 1)} V. Listrik jaringan 230 V di Eropa memuncak sekitar 325 V.</p>
      <p>Jika dua sinusoida berfrekuensi sama, selisih fasenya menunjukkan mana yang lebih dulu. Jika <i>v</i> = cos(ω<i>t</i> + 30°) dan <i>i</i> = cos(ω<i>t</i> − 20°), <i>v</i> <b>mendahului</b> <i>i</i> sebesar 50°: ia mencapai tiap puncak 50° dari satu siklus lebih awal. Sinus adalah kosinus yang tertinggal 90°: sin ω<i>t</i> = cos(ω<i>t</i> − 90°).</p>`,
    cam: cam('sinusoid', 16, { az: 5 }), lit: 'snParts', look: {}, scene: 'sinusoid',
    fig: "Tegangan stopkontak dinding",
  },
  {
    kicker: '8.2', title: "Nilai RMS", sub: "setara DC",
    body: `
      <p class="lede">Sinusoida rata-ratanya nol, sehingga rata-ratanya tidak menyatakan seberapa besar kemampuannya. Yang penting untuk pemanasan adalah <i>daya</i> rata-rata, yang sebanding dengan <i>kuadrat</i> tegangan.</p>
      <p>Hubungkan stopkontak ke lampu ${M.LAMP} Ω. Daya <i>v</i>²/<i>R</i> (merah) berayun antara 0 dan ${g(M.P_PEAK, 1)} W dua kali setiap siklus (cahaya berkedip pada ${2 * MAINS.f} Hz, terlalu cepat untuk terlihat). Karena rata-rata cos² adalah ½, rata-ratanya tepat separuh puncak: ${g(M.P_LAMP, 1)} W (biru).</p>
      <p>Nilai <b>akar kuadrat rata-rata</b> (root-mean-square) adalah tegangan DC yang akan menyalurkan daya rata-rata yang sama: akar kuadrat dari rata-rata kuadrat.</p>
      <div class="eq">${tex(String.raw`V_{rms} = \sqrt{\frac{1}{T}\int_0^T v^2\,dt} = \frac{V_m}{\sqrt 2}`)}</div>
      <p>Faktor √2 hanya berlaku untuk sinusoida; rms gelombang persegi sama dengan puncaknya. Dengan nilai rms, rumus daya DC berlaku tanpa perubahan:</p>
      <div class="eq">${tex(String.raw`P = \frac{V_{rms}^2}{R} = \frac{${MAINS.Vrms}^2}{${M.LAMP}} = ${g(M.P_LAMP)}\ \text{W}`)}</div>
      <p>Alat ukur, label spesifikasi, dan stopkontak memberi nilai rms kecuali dinyatakan lain. Lampu menarik ${g(MAINS.Vrms / M.LAMP, 3)} A rms, ${g(MAINS.Vrms / M.LAMP * Math.SQRT2, 3)} A puncak.</p>`,
    cam: cam('rms', 16, { az: -5 }), lit: 'rmAverage', look: {}, scene: 'rms',
    fig: "Daya ke lampu",
  },
  {
    kicker: '8.3', title: "Fasor", sub: "sinusoida sebagai bilangan kompleks",
    body: `
      <p class="lede">Rumus Euler, <i>e<sup>jθ</sup></i> = cos θ + <i>j</i> sin θ, menjadikan kosinus sebagai bagian riil dari bilangan kompleks yang berputar (para insinyur menulis <i>j</i> untuk √−1, karena <i>i</i> adalah arus):</p>
      <div class="eq">${tex(String.raw`V_m\cos(\omega t + \phi) = \operatorname{Re}\big\{V_m e^{j\phi}\,e^{j\omega t}\big\}`)}</div>
      <p>Setiap tegangan dan arus dalam rangkaian memiliki faktor <i>e<sup>jωt</sup></i> yang sama, jadi buang saja. Yang tersisa, satu bilangan kompleks yang memuat amplitudo dan fase, adalah <b>fasor</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf V = V_m\angle\phi = V_m e^{j\phi}`)}</div>
      <p>Menjumlahkan sinusoida berfrekuensi sama menjadi menjumlahkan bilangan kompleks. Ambil 3 cos ω<i>t</i> + 4 sin ω<i>t</i>. Sebagai fasor, 3∠0° + 4∠−90° = 3 − <i>j</i>4, yang panjangnya √(3² + 4²) = ${g(M.abs(M.SUM))} dan sudutnya ${g(M.deg(M.arg(M.SUM)), 2)}°:</p>
      <div class="eq">${tex(String.raw`3\cos\omega t + 4\sin\omega t = 5\cos(\omega t - ${g(-M.deg(M.arg(M.SUM)), 2)}^\circ)`)}</div>
      <p>Pada gambar, dua panah biru dijumlahkan ujung ke pangkal dan berputar bersama; bayangan jumlah merah adalah gelombang merah. (Di sini ω = 1000 rad/s, jadi satu putaran memakan waktu 2π ms.)</p>
      <p>Menurunkan berarti mengalikan dengan <i>j</i>ω, karena d/d<i>t</i> dari <i>e<sup>jωt</sup></i> adalah <i>j</i>ω<i>e<sup>jωt</sup></i>: putaran 90° dan peregangan sebesar ω. Mengintegralkan berarti membagi dengan <i>j</i>ω. Itulah yang mengubah persamaan diferensial rangkaian menjadi aljabar.</p>`,
    cam: cam('phasors', 25, { az: 6, dx: 0.1 }), lit: 'phSum', look: {}, scene: 'phasors',
    fig: "Dua fasor dan jumlahnya",
  },
  {
    kicker: '8.4', title: "Impedansi", sub: "Z = V/I",
    body: `
      <p class="lede">Tuliskan hukum tiap elemen dengan fasor. Resistor: <b>V</b> = <i>R</i><b>I</b>. Induktor: <i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i> menjadi <b>V</b> = <i>j</i>ω<i>L</i><b>I</b>. Kapasitor: <i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i> menjadi <b>I</b> = <i>j</i>ω<i>C</i><b>V</b>. Masing-masing adalah hukum Ohm dengan <b>impedansi</b> kompleks <b>Z</b> = <b>V</b>/<b>I</b>, dalam ohm:</p>
      ${rows(['element', "<b>Z</b>", `pada ${M.W} rad/s`, "<i>i</i> relatif terhadap <i>v</i>"], [[`<i>R</i> = ${PART.R} Ω`, "<i>R</i>", `${g(M.Z_R[0])} Ω`, "sefase"], [`<i>L</i> = ${PART.L * 1e3} mH`, "<i>j</i>ω<i>L</i>", `<i>j</i>${g(XL)} Ω`, "tertinggal 90°"], [`<i>C</i> = ${PART.C * 1e6} µF`, "1/<i>j</i>ω<i>C</i> = −<i>j</i>/ω<i>C</i>", `−<i>j</i>${g(XC)} Ω`, "mendahului 90°"]])}
      <p>Bagian imajiner impedansi adalah <b>reaktansi</b> <i>X</i>-nya. Reaktansi induktor ω<i>L</i> membesar seiring frekuensi: pada dc ia hubungan singkat, pada frekuensi sangat tinggi rangkaian terbuka. Reaktansi kapasitor, 1/ω<i>C</i>, mengecil seiring frekuensi: terbuka pada dc, hubungan singkat pada frekuensi tinggi. Keduanya sesuai dengan aturan dc di Bab 6.</p>
      <p>Grafik menunjukkan induktor: arusnya (merah) memuncak seperempat siklus setelah tegangannya (biru). Jembatan keledai: <b>ELI the ICE man</b>. Pada induktor (L), tegangan (E) mendahului arus (I); pada kapasitor (C), arus mendahului tegangan.</p>
      <p>Impedansi digabungkan persis seperti hambatan: secara seri dijumlahkan, secara paralel kebalikannya (<b>admitansi</b> <b>Y</b> = 1/<b>Z</b>) yang dijumlahkan.</p>`,
    cam: cam('impedance', 25, { az: -6, dx: 0.1 }), lit: 'imL', look: {}, scene: 'impedance',
    fig: "Impedansi pada bidang kompleks",
  },
  {
    kicker: '8.5', title: "Analisis rangkaian dengan fasor", sub: "metode dc, bilangan kompleks",
    body: `
      <p class="lede">Untuk menyelesaikan rangkaian AC pada keadaan tunak: ubah tiap sumber menjadi fasor dan tiap elemen menjadi impedansi, selesaikan dengan metode dc apa pun (KVL, KCL, pembagi, nodal, mesh, Thévenin), lalu ubah fasor kembali menjadi sinusoida.</p>
      <p>Gambar ini menggerakkan ${PART.R} Ω dan ${PART.L * 1e3} mH secara seri dengan <i>v</i> = ${M.VS} cos(${M.W}<i>t</i>) V. Impedansi induktor adalah <i>j</i>(${M.W})(${PART.L}) = <i>j</i>${g(XL)} Ω, sehingga</p>
      <div class="eq">${tex(String.raw`\mathbf Z = ${PART.R} + j${g(XL)} = ${g(M.abs(M.Z_RL))}\angle ${g(M.deg(M.THETA), 2)}^\circ\ \Omega, \qquad \mathbf I = \frac{\mathbf V}{\mathbf Z} = \frac{${M.VS}\angle 0^\circ}{${g(M.abs(M.Z_RL))}\angle ${g(M.deg(M.THETA), 2)}^\circ} = ${g(M.abs(M.I5))}\angle {-${g(M.deg(M.THETA), 2)}^\circ}\ \text{A}`)}</div>
      <p>Membagi bilangan kompleks dalam bentuk polar berarti membagi panjangnya dan mengurangi sudutnya. Kembali ke domain waktu: <i>i</i> = ${g(M.abs(M.I5))} cos(${M.W}<i>t</i> − ${g(M.deg(M.THETA), 2)}°) A. Arus tertinggal dari sumber sebesar ${g(M.deg(M.THETA), 2)}°.</p>
      <p>Tegangan elemen: <b>V</b><sub><i>R</i></sub> = <i>R</i><b>I</b> = ${pol(M.VR5)} V dan <b>V</b><sub><i>L</i></sub> = <i>j</i>${g(XL)}<b>I</b> = ${pol(M.VL5)} V. Puncak keduanya berjumlah ${g(M.abs(M.VR5) + M.abs(M.VL5))} V, lebih besar daripada ${M.VS} V milik sumber, namun KVL tetap berlaku: puncaknya terjadi pada waktu berbeda. Sebagai panah, ujung ke pangkal, keduanya berjumlah tepat ${M.VS}∠0° (merah).</p>`,
    cam: cam('analysis', 25, { az: 6, dx: -0.1 }), lit: 'anSum', look: {}, scene: 'analysis',
    fig: "Tegangan rangkaian RL seri sebagai fasor",
  },
  {
    kicker: '8.6', title: "Daya AC", sub: "P, Q, S, dan faktor daya",
    body: `
      <p class="lede">Daya sesaat ke beban RL yang sama adalah <i>p</i> = <i>vi</i>. Dengan arus tertinggal, ia berayun antara ${g(M.P_AVG - M.S_APP)} W dan ${g(M.P_AVG + M.S_APP)} W pada dua kali frekuensi sumber. Ia menjadi <i>negatif</i> pada sebagian tiap siklus: induktor mengembalikan energi tersimpan ke sumber.</p>
      <p>Rata-ratanya adalah <b>daya rata-rata</b> (<b>nyata</b>), bagian yang melakukan kerja dan menghasilkan kalor:</p>
      <div class="eq">${tex(String.raw`P = V_{rms}I_{rms}\cos\theta = ${g(M.VRMS)}\times${g(M.IRMS, 4)}\times${g(M.PF)} = ${g(M.P_AVG)}\ \text{W}`)}</div>
      <p>dengan θ, sudut antara tegangan dan arus, adalah sudut impedansi beban. Periksa: seluruhnya masuk ke resistor, <i>I</i><sub>rms</sub>²<i>R</i> = ${g(M.IRMS ** 2, 3)} × ${PART.R} = ${g(M.IRMS ** 2 * PART.R)} W.</p>
      <p>Dua besaran lagi melengkapi <b>segitiga daya</b>:</p>
      ${rows(['', 'formula', 'here', 'unit'], [["daya semu <i>S</i>", "<i>V</i><sub>rms</sub><i>I</i><sub>rms</sub>", g(M.S_APP), 'VA'], ["daya nyata <i>P</i>", "<i>S</i> cos θ", g(M.P_AVG), 'W'], ["daya reaktif <i>Q</i>", "<i>S</i> sin θ", g(M.Q), 'var'], ["faktor daya", "cos θ", g(M.PF), 'lagging']])}
      <p><i>Q</i> mengukur energi yang bolak-balik setiap siklus tanpa terpakai. <b>Faktor daya</b> <i>P</i>/<i>S</i> = cos θ menyatakan seberapa banyak arus yang melakukan kerja berguna: di sini ${g(M.PF * 100, 0)}%. Resistor murni punya faktor daya 1; induktor atau kapasitor murni, 0.</p>`,
    cam: cam('power', 25, { az: -6, dx: 0.1 }), lit: 'pwTriangle', look: {}, scene: 'power',
    fig: "Daya sesaat dan segitiga daya",
  },
  {
    kicker: '8.7', title: "Koreksi faktor daya", sub: "meniadakan arus reaktif",
    body: `
      <p class="lede">Sumber harus menyuplai seluruh arus, ${g(M.abs(M.I5))} A puncak, tetapi hanya sebagian yang melakukan kerja. Sisanya tetap memanaskan kabel dan membebani generator, sehingga perusahaan listrik mengenakan biaya pada pelanggan besar (pabrik penuh motor, yang bersifat induktif) untuk faktor daya yang buruk.</p>
      <p>Obatnya adalah kapasitor yang dipasang pada beban. Arus kapasitor mendahului 90°, berlawanan dengan bagian induktor yang tertinggal, sehingga keduanya saling meniadakan. Untuk meniadakan <i>Q</i> = ${g(M.Q)} var:</p>
      <div class="eq">${tex(String.raw`C = \frac{Q}{\omega V_{rms}^2} = \frac{${g(M.Q)}}{${M.W}\times ${g(M.VRMS)}^2} = ${g(M.C_PF * 1e6)}\ \mu\text{F}`)}</div>
      <p>Gambar ini memasangnya secara bertahap. Arus beban tidak berubah, ${pol(M.I5)} A (biru); kapasitor menambah ${pol(M.IC7)} A, lurus ke atas; arus sumber (merah) adalah jumlahnya, KCL dengan fasor. Dengan kapasitor terpasang sepenuhnya, arusnya ${pol(M.I7)} A: sefase dengan tegangan, faktor daya 1.</p>
      ${rows(['', 'before', 'after'], [["arus sumber (puncak)", `${g(M.abs(M.I5))} A`, `${g(M.abs(M.I7))} A`], ["faktor daya", g(M.PF), '1'], ["daya nyata", `${g(M.P_AVG)} W`, `${g(M.P_AVG)} W`], ["daya semu", `${g(M.S_APP)} VA`, `${g(M.P_AVG)} VA`]])}
      <p>Beban mendapat ${g(M.P_AVG)} W yang sama, dan sumber menyuplai arus ${g((1 - M.abs(M.I7) / M.abs(M.I5)) * 100, 0)}% lebih sedikit. Rugi-rugi kabel, yang sebanding dengan kuadrat arus, turun ${g((1 - (M.abs(M.I7) / M.abs(M.I5)) ** 2) * 100, 0)}%.</p>`,
    cam: cam('pfc', 25, { az: 6, dx: -0.1 }), lit: 'pfSource', look: {}, scene: 'pfc',
    fig: "Kapasitor yang meniadakan arus reaktif",
  },
];

const r = (x, n = 2) => f(x, n);
const ang = (z, n = 1) => `${r(M.abs(z), 2)}∠${r(M.deg(M.arg(z)), n)}°`;
export const PLATES = {
  opPhasor: { text: "Fasor: panah yang berputar pada ω. Bagian riilnya (biru) adalah tegangan saat ini.", facts: s => [['angle', `${r(M.deg(M.thM(s.c)) % 360, 0)}°`], ['v', `${r(M.vMains(M.scrollM(s.c)), 1)} V`]] },
  opWave: { text: "Tegangan stopkontak terhadap waktu.", facts: () => [['peak', `${r(M.VM, 1)} V`], ['rms', `${MAINS.Vrms} V`], ['f', `${MAINS.f} Hz`]] },
  snWave: { text: "Sinusoida: amplitudo, frekuensi, dan fase.", facts: s => [['t', `${r(M.scrollM(s.c), 2)} ms`], ['v', `${r(M.vMains(M.scrollM(s.c)), 1)} V`]] },
  snParts: { text: "Amplitudo, dari sumbu ke puncak, dan periode, dari puncak ke puncak.", facts: () => [['V_m', `${r(M.VM, 1)} V`], ['T', `${r(M.T_MS)} ms`]] },
  rmPower: { text: "Daya ke lampu 144 Ω: selalu positif, memuncak dua kali per siklus.", facts: s => [['p', `${r(M.pLamp(M.scrollM(s.c)), 1)} W`]] },
  rmAverage: { text: "Daya rata-rata: separuh puncak, untuk sinusoida.", facts: () => [['P', `${r(M.P_LAMP, 0)} W`], ['V_rms', `${MAINS.Vrms} V`]] },
  phParts: { text: "Dua fasor, dijumlahkan ujung ke pangkal, dan gelombang yang diwakilinya.", facts: () => [['first', '3∠0°'], ['second', '4∠−90°']] },
  phSum: { text: "Jumlahnya: satu fasor, satu sinusoida.", facts: () => [['sum', ang(M.SUM, 2)]] },
  imR: { text: "Impedansi resistor: riil.", facts: () => [['Z_R', `${PART.R} Ω`]] },
  imC: { text: "Impedansi kapasitor: imajiner negatif.", facts: () => [['Z_C', `−j${r(XC, 0)} Ω`]] },
  imL: { text: "Impedansi induktor: imajiner positif.", facts: () => [['Z_L', `j${r(XL, 0)} Ω`]] },
  imWaves: { text: "Tegangan dan arus induktor: arus tertinggal seperempat siklus.", facts: () => [['phase', "i tertinggal dari v sebesar 90°"]] },
  anCircuit: { text: "Rangkaian RL seri yang digerakkan pada 1000 rad/s.", facts: () => [['Z', ang(M.Z_RL, 2) + ' Ω'], ['I', ang(M.I5, 2) + ' A']] },
  anParts: { text: "Tegangan resistor dan induktor, saling tegak lurus.", facts: () => [['V_R', ang(M.VR5) + ' V'], ['V_L', ang(M.VL5) + ' V']] },
  anSum: { text: "Jumlah fasornya: tegangan sumber.", facts: () => [['V_s', `${M.VS}∠0° V`]] },
  pwCurve: { text: "Daya sesaat, negatif pada sebagian tiap siklus.", facts: s => [['p', `${r(M.p6(M.scrollW(s.c)), 1)} W`]] },
  pwAverage: { text: "Rata-ratanya: daya nyata.", facts: () => [['P', `${r(M.P_AVG, 0)} W`]] },
  pwTriangle: { text: "Segitiga daya: daya nyata mendatar, daya reaktif ke atas, daya semu sebagai sisi miring.", facts: () => [['S', `${r(M.S_APP, 0)} VA`], ['P', `${r(M.P_AVG, 0)} W`], ['Q', `${r(M.Q, 0)} var`], ['pf', r(M.PF)]] },
  pfCircuit: { text: "Beban RL dengan kapasitor terpasang padanya.", facts: () => [['C', `${r(M.C_PF * 1e6)} µF`]] },
  pfCap: { text: "Arus kapasitor: 90° mendahului tegangan.", facts: s => [['I_C', `${r(M.abs(M.IC7) * M.pfK(s.c))} A`]] },
  pfLoad: { text: "Arus beban, sama dengan atau tanpa kapasitor.", facts: () => [['I', ang(M.I5) + ' A']] },
  pfSource: { text: "Arus yang disuplai sumber: beban ditambah kapasitor.", facts: s => { const I = M.iSrc(M.pfK(s.c)); return [['I', ang(I) + ' A'], ['pf', r(Math.cos(M.arg(I)))]]; } },
};

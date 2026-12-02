// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };

export const PAGES = [
  {
    kicker: "Bab 4", title: "Cahaya sebagai zarah", sub: "jasad hitam, fotoelektron, sinar-X dan Compton",
    body: `
      <p class="lede">Menjelang 1900 cahaya ialah gelombang: ia mengalami pembelauan, berinterferens, dan mematuhi persamaan Maxwell. Kemudian beberapa eksperimen enggan akur. Setiap satunya diterangkan oleh satu idea aneh: tenaga cahaya datang dalam ketulan, <b>foton</b>, masing-masing membawa</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}, \qquad p = \frac{h}{\lambda}`)}</div>
      <p>dengan pemalar Planck <i>h</i> = 6.626 × 10<sup>−34</sup> J·s. Dalam unit atom, <i>hc</i> = ${M.HC.toFixed(0)} eV·nm: foton ungu ${M.EX2.lam} nm membawa ${f(M.EX2_E, 2)} eV.</p>
      <p>Rajah ini mengikuti bukti mengikut urutan: bara objek panas, elektron yang disingkirkan daripada logam, sinar-X dan potongan tajamnya, sinar-X melantun pada elektron seperti bola biliard, dan foton bertukar menjadi jirim.</p>`,
    cam: { target: [ST.photo + 0.4, 0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'photons', look: {}, scene: 'photo',
    fig: "Cahaya menyingkirkan elektron daripada logam",
  },
  {
    kicker: '4.1', title: "Sinaran jasad hitam", sub: "Kuanta Planck",
    body: `
      <p class="lede">Setiap objek bercahaya dengan spektrum yang ditentukan oleh suhunya. Penyerap sempurna, iaitu <b>jasad hitam</b>, bercahaya dengan lengkung sejagat. Jasad yang lebih panas lebih cerah pada setiap panjang gelombang, dan puncaknya beralih ke panjang gelombang yang lebih pendek: <b>hukum Wien</b>,</p>
      <div class="eq">${tex(String.raw`\lambda_{\max}T = 2.898\times 10^{-3}\ \text{m}\cdot\text{K}`)}</div>
      <p>Jumlah kuasa per luas meningkat sebagai <i>σT</i><sup>4</sup> (Stefan–Boltzmann, σ = 5.670 × 10<sup>−8</sup> W/m<sup>2</sup>·K<sup>4</sup>).</p>
      <p><b>Contoh.</b> Permukaan Matahari berada pada ${M.SUN_T} K, jadi puncaknya pada ${f(M.SUN_PEAK, 0)} nm, dalam biru-hijau, dan ia memancarkan ${sci(M.SUN_FLUX)} W daripada setiap meter persegi. Kulit anda, pada ${M.BODY_T} K, memuncak pada ${f(M.BODY_PEAK, 2)} μm, dalam inframerah, iaitu apa yang dilihat oleh kamera haba.</p>
      <p>Fizik klasik membahagikan tenaga sama rata antara semua mod cahaya dalam rongga panas. Panjang gelombang pendek mempunyai mod yang tidak terhingga banyaknya, jadi ia meramalkan kecerahan yang meningkat tanpa had ke arah ultraungu (lengkung kelabu): <b>malapetaka ultraungu</b>. Pada 1900 Planck menemui lengkung yang betul dengan menganggap tenaga dipertukarkan hanya dalam kuanta <i>hf</i>. Kuantum panjang gelombang pendek memerlukan lebih daripada tenaga haba <i>kT</i> yang ada, jadi mod itu hampir tidak teruja, dan lengkung itu menurun.</p>`,
    cam: { target: [ST.blackbody - 0.4, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'planck', look: {}, scene: 'blackbody',
    fig: "Lengkung Planck dan malapetaka ultraungu",
  },
  {
    kicker: '4.2', title: "Kesan fotoelektrik", sub: "Kmax = hf − φ",
    body: `
      <p class="lede">Cahaya yang menyinari logam bersih menyingkirkan elektron. Tiga fakta mengalahkan gambaran gelombang: di bawah <b>frekuensi ambang</b> tiada elektron keluar, walau seterang mana pun cahayanya; tenaga tertinggi elektron bergantung pada frekuensi, bukan kecerahan; dan elektron keluar serta-merta, walaupun dalam cahaya malap.</p>
      <p>Penjelasan Einstein pada 1905: setiap foton memberikan seluruh tenaganya <i>hf</i> kepada satu elektron, yang mesti membelanjakan sekurang-kurangnya <b>fungsi kerja</b> φ untuk melepaskan diri:</p>
      <div class="eq">${tex(String.raw`K_{\max} = hf - \phi = eV_{\text{stop}}`)}</div>
      <p>Cahaya lebih terang bermakna lebih banyak foton, maka lebih banyak elektron, tetapi bukan yang lebih laju. Voltan henti <i>V</i><sub>stop</sub> yang menghentikan elektron paling laju mengukur <i>K</i><sub>max</sub>. Apabila diplot melawan <i>f</i>, ia ialah garis lurus berkecerunan <i>h</i> bagi setiap logam: pengukuran <i>h</i> oleh Millikan pada 1916.</p>
      <p><b>Contoh.</b> Natrium mempunyai φ = ${M.NA.phi} eV. Ambangnya ialah <i>f</i><sub>0</sub> = φ/<i>h</i> = ${sci(M.F0)} Hz, atau λ = ${f(M.L0, 0)} nm. Cahaya ungu pada ${M.EX2.lam} nm:</p>
      <div class="eq">${tex(String.raw`E = \frac{${M.HC.toFixed(0)}\ \text{eV}\cdot\text{nm}}{${M.EX2.lam}\ \text{nm}} = ${M.EX2_E.toFixed(2)}\ \text{eV}, \qquad K_{\max} = ${M.EX2_E.toFixed(2)} - ${M.NA.phi} = ${M.EX2_K.toFixed(2)}\ \text{eV}`)}</div>
      <p>Voltan henti ialah ${f(M.EX2_K, 2)} V, dan elektron paling laju meninggalkan pada ${sci(M.EX2_V, 1)} m/s. Cahaya merah pada 650 nm (1.91 eV) tidak membebaskan sebarang elektron.</p>`,
    cam: { target: [ST.photo + 0.4, 0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'kline', look: {}, scene: 'photo',
    fig: "Kmax meningkat dengan frekuensi, bukan kecerahan",
  },
  {
    kicker: '4.3', title: "Sinar-X", sub: "kesan fotoelektrik secara songsang",
    body: `
      <p class="lede">Dalam tiub sinar-X, elektron yang dipecutkan melalui voltan <i>V</i> menghentam sasaran logam. Apabila ia diperlahankan, ia memancarkan sinar-X, spektrum licin yang dipanggil <i>bremsstrahlung</i>, “sinaran brek”, dengan garis tajam daripada atom sasaran di atasnya.</p>
      <p>Spektrum itu berhenti serta-merta pada panjang gelombang terpendek. Itulah tempat satu elektron memberikan seluruh tenaga kinetiknya <i>eV</i> kepada satu foton:</p>
      <div class="eq">${tex(String.raw`\lambda_{\min} = \frac{hc}{eV}`)}</div>
      <p><b>Contoh.</b> Pada ${M.EX3.kv} kV, λ<sub>min</sub> = ${M.HC.toFixed(0)} eV·nm / ${M.EX3.kv * 1000} eV = ${f(M.EX3_L, 4)} nm, atau ${f(M.EX3_L * 1000, 1)} pm. Naikkan voltan dan potongan itu beralih ke panjang gelombang lebih pendek; garis kuprum (K<sub>α</sub> pada ${M.CU.ka} nm) kekal, kerana ia milik atom.</p>
      <p>Panjang gelombang sinar-X sepadan dengan jarak antara atom, jadi hablur bertindak sebagai parutan pembelauan. Sinar yang memantul daripada satah berturut-turut, berjarak <i>d</i>, bergerak tambahan 2<i>d</i> sin θ, dan menokok apabila itu ialah nombor bulat panjang gelombang: <b>hukum Bragg</b>,</p>
      <div class="eq">${tex(String.raw`2d\sin\theta = n\lambda`)}</div>
      <p>K<sub>α</sub> kuprum pada garam batu (<i>d</i> = ${M.NACL.d} nm) memantul pada θ = ${f(M.BRAGG, 1)}° dalam peringkat pertama dan ${f(M.BRAGG2, 1)}° dalam peringkat kedua.</p>`,
    cam: { target: [ST.xray - 1.0, -0.6, 0], az: 0, el: 4, dist: 38 }, lit: 'cutoff', look: {}, scene: 'xray',
    fig: "Potongan tajam pada hc/eV",
  },
  {
    kicker: '4.4', title: "Kesan Compton", sub: "foton membawa momentum",
    body: `
      <p class="lede">Pada 1923 Arthur Compton menyerakkan sinar-X daripada elektron terikat longgar dalam grafit dan mendapati sinar-X terserak mempunyai panjang gelombang lebih panjang, dengan jumlah yang bergantung hanya pada sudut. Gelombang tidak berbuat begitu. Bola biliard berbuat begitu.</p>
      <p>Anggap sinar-X sebagai foton bermomentum <i>h</i>/λ yang berlanggar dengan elektron pegun, dan abadikan tenaga serta momentum kerelatifan (bab 3). Hasilnya:</p>
      <div class="eq">${tex(String.raw`\lambda' - \lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad \frac{h}{m_e c} = ${M.LC}\ \text{pm}`)}</div>
      <p><b>Contoh.</b> Sinar-X molibdenum pada λ = ${M.EX4.lam} pm yang diserakkan melalui ${M.EX4.th}° keluar pada ${f(M.EX4_L2, 1)} pm. Tenaganya jatuh daripada ${f(M.EX4_E, 2)} keV kepada ${f(M.EX4_E2, 2)} keV; elektron tersentak dengan baki ${f(M.EX4_K, 2)} keV.</p>
      <p>Anjakan itu tidak pernah melebihi 2<i>h</i>/<i>m<sub>e</sub>c</i> = ${f(2 * M.LC, 2)} pm, sebab itu ia tidak kelihatan bagi cahaya: berbanding panjang gelombang 500 nm ia ialah satu per 100,000. (Rajah melukis perubahan panjang gelombang jauh lebih besar daripada sebenar.)</p>`,
    cam: { target: [ST.compton - 0.3, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'scattered', look: {}, scene: 'compton',
    fig: "Foton melantun daripada elektron",
  },
  {
    kicker: '4.5', title: "Penghasilan dan penghapusan pasangan", sub: "cahaya menjadi jirim, dan kembali",
    body: `
      <p class="lede">Sinar gama yang bertenaga cukup, apabila melalui berhampiran nukleus, boleh lenyap dan meninggalkan elektron dan antizarahnya, <b>positron</b>, sebagai gantinya. Positron mempunyai jisim elektron dan cas bertentangan, jadi dalam medan magnet kedua-duanya melengkung ke arah bertentangan (Anderson menemuinya dengan cara ini pada 1932).</p>
      <p>Foton mesti membekalkan kedua-dua tenaga rehat, jadi ambangnya ialah</p>
      <div class="eq">${tex(String.raw`E_\gamma \ge 2m_ec^2 = ${M.THRESH.toFixed(3)}\ \text{MeV}`)}</div>
      <p><b>Contoh.</b> Sinar gama ${f(M.EX5.E, 2)} MeV menghasilkan pasangan dengan tenaga kinetik ${f(M.EX5.E, 2)} − ${M.THRESH.toFixed(3)} = ${f(M.EX5_K, 3)} MeV di antara keduanya.</p>
      <p>Nukleus diperlukan. Foton mempunyai <i>E</i> = <i>pc</i>, tetapi mana-mana pasangan zarah berjisim mempunyai <i>E</i> &gt; <i>pc</i>: dalam ruang kosong tenaga dan momentum tidak boleh kedua-duanya dikekalkan. Nukleus menyerap momentum lebihan, dan tenaga yang begitu sedikit sehingga boleh diabaikan.</p>
      <p>Sebaliknya juga berlaku. Positron perlahan bertemu elektron dan kedua-duanya lenyap menjadi dua sinar gama sebanyak ${f(M.ANN_E, 0)} keV setiap satu, terbang berpisah bertentangan arah supaya jumlah momentum kekal sifar. Pengimbas PET mengesan penyurih dengan mengesan pasangan foton ini.</p>`,
    cam: { target: [ST.pair, 0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'pairs', look: {}, scene: 'pair',
    fig: "Sinar gama menjadi elektron dan positron",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  visible: { text: "Jalur nampak, 0.38 hingga 0.75 μm. Bintang berhampiran 6000 K memuncak di dalamnya.", facts: () => [['violet', "0.38 μm"], ['red', "0.75 μm"]] },
  fixed: { text: "Lengkung Planck pada 4000, 5000 dan 6000 K. Setiap satu berada di atas yang lebih sejuk pada setiap panjang gelombang.", facts: () => [["puncak, 4000 K", `${M.peakUm(4000).toFixed(3)} μm`], ["puncak, 6000 K", `${M.peakUm(6000).toFixed(3)} μm`]] },
  planck: { text: "Hukum Planck pada suhu semasa, diskalakan supaya puncak 6000 K ialah 1.", facts: s => { const T = M.bbT(s.c); return [['T', `${T.toFixed(0)} K`], ['λmax', `${M.peakUm(T).toFixed(3)} μm`], ['σT⁴', `${sci(M.SIGMA * T ** 4)} W/m²`]]; } },
  rj: { text: "Hukum Rayleigh–Jeans, jawapan fizik klasik. Betul pada panjang gelombang panjang, tidak masuk akal pada yang pendek: ia meningkat tanpa had.", facts: () => [["meningkat sebagai", '1/λ⁴']] },
  wien: { text: "Laluan yang dijejak oleh puncak apabila suhu berubah: λmax T = 2.898 × 10⁻³ m·K.", facts: () => [["Matahari", `${f(M.SUN_PEAK, 0)} nm`], ['skin', `${f(M.BODY_PEAK, 2)} μm`]] },
  plate: { text: "Permukaan natrium yang bersih. Elektron memerlukan fungsi kerja untuk melepaskan diri.", facts: () => [['φ', `${M.NA.phi} eV`], ['threshold', `${f(M.L0, 0)} nm`]] },
  photons: { text: "Foton pada frekuensi semasa. Tenaganya hf, walau apa pun kecerahannya.", facts: s => { const fq = M.peF(s.c); return [['f', `${(fq / 1e14).toFixed(2)} × 10¹⁴ Hz`], ['λ', `${(M.C / fq * 1e9).toFixed(0)} nm`], ['hf', `${(M.H_EV * fq).toFixed(2)} eV`]]; } },
  electrons: { text: "Fotoelektron, satu bagi setiap foton yang diserap. Yang paling laju mempunyai Kmax = hf − φ.", facts: s => { const k = M.kmax(M.peF(s.c)); return [["Kmax", k > 0 ? `${k.toFixed(2)} eV` : "tiada yang dipancarkan"]]; } },
  kline: { text: "Kmax melawan frekuensi: garis lurus berkecerunan h, memotong sifar pada ambang f₀ dan dilanjutkan ke −φ.", facts: () => [['slope', "4.14 × 10⁻¹⁵ eV/Hz"], ['f₀', `${(M.F0 / 1e14).toFixed(2)} × 10¹⁴ Hz`]] },
  spectrum: { text: "Spektrum tiub bersasaran kuprum: bremsstrahlung, serta garis Kα dan Kβ kuprum.", facts: s => [['V', `${M.xrV(s.c).toFixed(1)} kV`], ["Kα", `${M.CU.ka} nm`], ["Kβ", `${M.CU.kb} nm`]] },
  cutoff: { text: "Panjang gelombang terpendek yang boleh dihasilkan tiub: seluruh tenaga kinetik satu elektron eV dalam satu foton.", facts: s => { const kv = M.xrV(s.c); return [['V', `${kv.toFixed(1)} kV`], ['λmin', `${(M.lmin(kv) * 1000).toFixed(1)} pm`]]; } },
  crystal: { text: "Garam batu: ion natrium dan klorida dalam satah berjarak 0.282 nm.", facts: () => [['d', `${M.NACL.d} nm`]] },
  bragg: { text: "Dua sinar memantul daripada satah bersebelahan. Yang bawah bergerak 2d sin θ lebih jauh (biru), dan keduanya menokok apabila itu ialah nombor bulat panjang gelombang.", facts: () => [['λ', `${M.CU.ka} nm`], ["θ, peringkat pertama", `${f(M.BRAGG, 1)}°`], ["θ, peringkat kedua", `${f(M.BRAGG2, 1)}°`]] },
  incoming: { text: "Foton sinar-X masuk.", facts: () => [['λ', `${M.EX4.lam} pm`], ['E', `${f(M.EX4_E, 2)} keV`]] },
  scattered: { text: "Foton terserak, panjang gelombangnya lebih panjang (perubahan dilukis jauh lebih besar daripada sebenar).", facts: s => { const a = M.coAngle(s.c), l = M.EX4.lam + M.dLam(a); return [['θ', `${a}°`], ['λ′', `${l.toFixed(2)} pm`], ['E′', `${(M.HC / l).toFixed(2)} keV`]]; } },
  electron: { text: "Elektron, tersentak dengan momentum dan tenaga yang hilang daripada foton.", facts: s => { const a = M.coAngle(s.c), l = M.EX4.lam + M.dLam(a); return [['K', `${(M.EX4_E - M.HC / l).toFixed(3)} keV`]]; } },
  shift: { text: "Anjakan Compton melawan sudut: sifar ke hadapan, 2.43 pm pada 90°, 4.85 pm terus ke belakang.", facts: s => { const a = M.coAngle(s.c); return [['θ', `${a}°`], ["Δλ", `${M.dLam(a).toFixed(2)} pm`]]; } },
  nucleus: { text: "Nukleus berat. Ia menyerap momentum yang tidak dapat diberikan oleh foton tunggal kepada pasangan, dan hampir tiada tenaga.", facts: () => [] },
  gamma: { text: "Foton sinar gama, di atas ambang pasangan.", facts: () => [['E', `${M.EX5.E.toFixed(2)} MeV`], ['threshold', `${M.THRESH.toFixed(3)} MeV`]] },
  pairs: { text: "Elektron (biru) dan positron (merah), melengkung ke arah bertentangan dalam medan magnet masuk ke dalam halaman, dan berlingkar ke dalam apabila kehilangan tenaga.", facts: () => [["tenaga rehat, setiap satu", `${M.ME} MeV`], ["K dikongsi", `${M.EX5_K.toFixed(3)} MeV`]] },
  annihilation: { text: "Positron perlahan bertemu elektron. Kedua-duanya lenyap menjadi dua foton, bertentangan arah.", facts: () => [["setiap foton", `${f(M.ANN_E, 0)} keV`], ['λ', `${M.ANN_L.toFixed(2)} pm`]] },
};

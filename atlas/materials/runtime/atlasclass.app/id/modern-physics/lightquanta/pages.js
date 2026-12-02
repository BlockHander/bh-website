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
    kicker: "Bab 4", title: "Cahaya sebagai partikel", sub: "benda hitam, fotoelektron, sinar-X, dan Compton",
    body: `
      <p class="lede">Pada 1900 cahaya adalah gelombang: ia berdifraksi, berinterferensi, dan mematuhi persamaan Maxwell. Lalu beberapa eksperimen menolak untuk cocok. Masing-masing dijelaskan oleh satu gagasan aneh: energi cahaya datang dalam paket-paket, yaitu <b>foton</b>, yang masing-masing membawa</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}, \qquad p = \frac{h}{\lambda}`)}</div>
      <p>dengan tetapan Planck <i>h</i> = 6.626 × 10<sup>−34</sup> J·s. Dalam satuan atomik, <i>hc</i> = ${M.HC.toFixed(0)} eV·nm: sebuah foton ungu ${M.EX2.lam} nm membawa ${f(M.EX2_E, 2)} eV.</p>
      <p>Gambar ini mengikuti bukti-buktinya secara berurutan: pijar benda panas, elektron yang terlepas dari logam, sinar-X dan batas tajamnya, sinar-X yang memantul dari elektron seperti bola biliar, dan foton yang berubah menjadi materi.</p>`,
    cam: { target: [ST.photo + 0.4, 0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'photons', look: {}, scene: 'photo',
    fig: "Cahaya melepaskan elektron dari sebuah logam",
  },
  {
    kicker: '4.1', title: "Radiasi benda hitam", sub: "Kuanta Planck",
    body: `
      <p class="lede">Setiap benda berpijar dengan spektrum yang ditentukan oleh suhunya. Penyerap sempurna, yaitu <b>benda hitam</b>, berpijar dengan kurva yang universal. Benda yang lebih panas lebih terang pada setiap panjang gelombang, dan puncaknya bergeser ke panjang gelombang yang lebih pendek: <b>hukum Wien</b>,</p>
      <div class="eq">${tex(String.raw`\lambda_{\max}T = 2.898\times 10^{-3}\ \text{m}\cdot\text{K}`)}</div>
      <p>Daya total per satuan luas bertambah sebagai <i>σT</i><sup>4</sup> (Stefan–Boltzmann, σ = 5.670 × 10<sup>−8</sup> W/m<sup>2</sup>·K<sup>4</sup>).</p>
      <p><b>Contoh.</b> Permukaan Matahari bersuhu ${M.SUN_T} K, sehingga puncaknya pada ${f(M.SUN_PEAK, 0)} nm, di daerah biru-hijau, dan memancarkan ${sci(M.SUN_FLUX)} W dari setiap meter persegi. Kulitmu, pada ${M.BODY_T} K, memuncak pada ${f(M.BODY_PEAK, 2)} μm, di inframerah, yang dilihat oleh kamera termal.</p>
      <p>Fisika klasik membagi energi sama rata ke semua mode cahaya dalam rongga panas. Panjang gelombang pendek memiliki mode yang tak terhingga banyaknya, sehingga fisika klasik memprediksi kecerahan yang naik tanpa batas menuju ultraviolet (kurva abu-abu): <b>bencana ultraviolet</b>. Pada 1900 Planck menemukan kurva yang benar dengan mengandaikan bahwa energi dipertukarkan hanya dalam kuanta <i>hf</i>. Kuantum berpanjang gelombang pendek lebih mahal daripada energi termal <i>kT</i> yang tersedia, sehingga mode-mode itu hampir tidak tereksitasi, dan kurvanya berbalik turun.</p>`,
    cam: { target: [ST.blackbody - 0.4, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'planck', look: {}, scene: 'blackbody',
    fig: "Kurva Planck dan bencana ultraviolet",
  },
  {
    kicker: '4.2', title: "Efek fotolistrik", sub: "Kmax = hf − φ",
    body: `
      <p class="lede">Cahaya yang menyinari logam bersih melepaskan elektron. Tiga fakta menjatuhkan gambaran gelombang: di bawah <b>frekuensi ambang</b> tidak ada elektron yang keluar, seterang apa pun cahayanya; energi tertinggi elektron bergantung pada frekuensi, bukan kecerahan; dan elektron keluar seketika, bahkan pada cahaya redup.</p>
      <p>Penjelasan Einstein pada 1905: setiap foton memberikan seluruh energinya <i>hf</i> kepada satu elektron, yang harus mengeluarkan paling sedikit <b>fungsi kerja</b> φ untuk lepas:</p>
      <div class="eq">${tex(String.raw`K_{\max} = hf - \phi = eV_{\text{stop}}`)}</div>
      <p>Cahaya yang lebih terang berarti lebih banyak foton, jadi lebih banyak elektron, tetapi tidak lebih cepat. Tegangan penghenti <i>V</i><sub>stop</sub> yang menghentikan elektron tercepat mengukur <i>K</i><sub>max</sub>. Jika diplot terhadap <i>f</i>, ia berupa garis lurus dengan kemiringan <i>h</i> untuk setiap logam: pengukuran <i>h</i> oleh Millikan pada 1916.</p>
      <p><b>Contoh.</b> Natrium memiliki φ = ${M.NA.phi} eV. Ambangnya adalah <i>f</i><sub>0</sub> = φ/<i>h</i> = ${sci(M.F0)} Hz, atau λ = ${f(M.L0, 0)} nm. Cahaya ungu pada ${M.EX2.lam} nm:</p>
      <div class="eq">${tex(String.raw`E = \frac{${M.HC.toFixed(0)}\ \text{eV}\cdot\text{nm}}{${M.EX2.lam}\ \text{nm}} = ${M.EX2_E.toFixed(2)}\ \text{eV}, \qquad K_{\max} = ${M.EX2_E.toFixed(2)} - ${M.NA.phi} = ${M.EX2_K.toFixed(2)}\ \text{eV}`)}</div>
      <p>Tegangan penghentinya ${f(M.EX2_K, 2)} V, dan elektron tercepat meninggalkan logam pada ${sci(M.EX2_V, 1)} m/s. Cahaya merah pada 650 nm (1.91 eV) tidak melepaskan satu pun.</p>`,
    cam: { target: [ST.photo + 0.4, 0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'kline', look: {}, scene: 'photo',
    fig: "Kmax naik terhadap frekuensi, bukan kecerahan",
  },
  {
    kicker: '4.3', title: "Sinar-X", sub: "efek fotolistrik yang dibalik",
    body: `
      <p class="lede">Dalam tabung sinar-X, elektron yang dipercepat melalui tegangan <i>V</i> menghantam target logam. Saat melambat, elektron memancarkan sinar-X, spektrum mulus yang disebut <i>bremsstrahlung</i>, "radiasi pengereman", dengan garis-garis tajam dari atom target di atasnya.</p>
      <p>Spektrum berhenti mendadak pada panjang gelombang terpendek. Di situlah satu elektron memberikan seluruh energi kinetiknya <i>eV</i> kepada satu foton:</p>
      <div class="eq">${tex(String.raw`\lambda_{\min} = \frac{hc}{eV}`)}</div>
      <p><b>Contoh.</b> Pada ${M.EX3.kv} kV, λ<sub>min</sub> = ${M.HC.toFixed(0)} eV·nm / ${M.EX3.kv * 1000} eV = ${f(M.EX3_L, 4)} nm, atau ${f(M.EX3_L * 1000, 1)} pm. Naikkan tegangan dan batasnya bergeser ke panjang gelombang yang lebih pendek; garis tembaga (K<sub>α</sub> pada ${M.CU.ka} nm) tetap di tempatnya, karena garis itu milik atom.</p>
      <p>Panjang gelombang sinar-X sebanding dengan jarak antaratom, sehingga kristal berfungsi sebagai kisi difraksi. Sinar yang dipantulkan dari bidang-bidang berurutan, berjarak <i>d</i>, menempuh lintasan tambahan 2<i>d</i> sin θ, dan saling menguatkan bila itu sama dengan bilangan bulat panjang gelombang: <b>hukum Bragg</b>,</p>
      <div class="eq">${tex(String.raw`2d\sin\theta = n\lambda`)}</div>
      <p>K<sub>α</sub> tembaga pada garam batu (<i>d</i> = ${M.NACL.d} nm) dipantulkan pada θ = ${f(M.BRAGG, 1)}° pada orde pertama dan ${f(M.BRAGG2, 1)}° pada orde kedua.</p>`,
    cam: { target: [ST.xray - 1.0, -0.6, 0], az: 0, el: 4, dist: 38 }, lit: 'cutoff', look: {}, scene: 'xray',
    fig: "Batas tajam pada hc/eV",
  },
  {
    kicker: '4.4', title: "Efek Compton", sub: "foton membawa momentum",
    body: `
      <p class="lede">Pada 1923 Arthur Compton menghamburkan sinar-X pada elektron yang terikat longgar di grafit dan menemukan bahwa sinar-X terhambur memiliki panjang gelombang lebih panjang, dengan selisih yang hanya bergantung pada sudut. Gelombang tidak berperilaku begitu. Bola biliar berperilaku begitu.</p>
      <p>Perlakukan sinar-X sebagai foton bermomentum <i>h</i>/λ yang menumbuk elektron yang diam, lalu terapkan kekekalan energi dan momentum relativistik (bab 3). Hasilnya:</p>
      <div class="eq">${tex(String.raw`\lambda' - \lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad \frac{h}{m_e c} = ${M.LC}\ \text{pm}`)}</div>
      <p><b>Contoh.</b> Sinar-X molibdenum pada λ = ${M.EX4.lam} pm yang dihamburkan sebesar ${M.EX4.th}° keluar pada ${f(M.EX4_L2, 1)} pm. Energinya turun dari ${f(M.EX4_E, 2)} keV menjadi ${f(M.EX4_E2, 2)} keV; elektron terpental dengan sisa ${f(M.EX4_K, 2)} keV.</p>
      <p>Pergeserannya tidak pernah lebih dari 2<i>h</i>/<i>m<sub>e</sub>c</i> = ${f(2 * M.LC, 2)} pm, sehingga tidak terlihat pada cahaya: dibandingkan panjang gelombang 500 nm, ia hanya satu bagian dalam 100,000. (Gambar menggambar perubahan panjang gelombang jauh lebih besar dari aslinya.)</p>`,
    cam: { target: [ST.compton - 0.3, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'scattered', look: {}, scene: 'compton',
    fig: "Sebuah foton terpantul dari elektron",
  },
  {
    kicker: '4.5', title: "Produksi pasangan dan anihilasi", sub: "cahaya menjadi materi, dan kembali",
    body: `
      <p class="lede">Sinar gamma dengan energi cukup, yang lewat di dekat inti, dapat lenyap dan meninggalkan sebuah elektron dan antipartikelnya, <b>positron</b>, sebagai gantinya. Positron bermassa sama dengan elektron dan bermuatan berlawanan, sehingga dalam medan magnet keduanya melengkung ke arah berlawanan (Anderson menemukannya dengan cara ini pada 1932).</p>
      <p>Foton harus menyediakan kedua energi diam itu, sehingga ambangnya adalah</p>
      <div class="eq">${tex(String.raw`E_\gamma \ge 2m_ec^2 = ${M.THRESH.toFixed(3)}\ \text{MeV}`)}</div>
      <p><b>Contoh.</b> Sinar gamma ${f(M.EX5.E, 2)} MeV menghasilkan sepasang partikel dengan energi kinetik ${f(M.EX5.E, 2)} − ${M.THRESH.toFixed(3)} = ${f(M.EX5_K, 3)} MeV di antara keduanya.</p>
      <p>Inti diperlukan. Foton memiliki <i>E</i> = <i>pc</i>, tetapi setiap pasangan partikel bermassa memiliki <i>E</i> &gt; <i>pc</i>: di ruang hampa, energi dan momentum tidak dapat kekal sekaligus. Inti menyerap kelebihan momentum, dan energi yang diserapnya begitu kecil sehingga dapat diabaikan.</p>
      <p>Kebalikannya juga terjadi. Positron yang lambat bertemu elektron, lalu keduanya lenyap menjadi dua sinar gamma masing-masing ${f(M.ANN_E, 0)} keV, yang terbang berlawanan arah sehingga momentum total tetap nol. Pemindai PET menentukan lokasi zat pelacak dengan mendeteksi pasangan foton ini.</p>`,
    cam: { target: [ST.pair, 0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'pairs', look: {}, scene: 'pair',
    fig: "Sinar gamma menjadi sebuah elektron dan sebuah positron",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  visible: { text: "Pita cahaya tampak, 0.38 hingga 0.75 μm. Bintang sekitar 6000 K memuncak di dalamnya.", facts: () => [['violet', "0.38 μm"], ['red', "0.75 μm"]] },
  fixed: { text: "Kurva Planck pada 4000, 5000, dan 6000 K. Masing-masing berada di atas kurva yang lebih dingin pada setiap panjang gelombang.", facts: () => [["puncak, 4000 K", `${M.peakUm(4000).toFixed(3)} μm`], ["puncak, 6000 K", `${M.peakUm(6000).toFixed(3)} μm`]] },
  planck: { text: "Hukum Planck pada suhu saat ini, diskalakan sehingga puncak 6000 K bernilai 1.", facts: s => { const T = M.bbT(s.c); return [['T', `${T.toFixed(0)} K`], ['λmax', `${M.peakUm(T).toFixed(3)} μm`], ['σT⁴', `${sci(M.SIGMA * T ** 4)} W/m²`]]; } },
  rj: { text: "Hukum Rayleigh–Jeans, jawaban fisika klasik. Benar pada panjang gelombang panjang, tidak masuk akal pada panjang gelombang pendek: ia naik tanpa batas.", facts: () => [["bertambah sebagai", '1/λ⁴']] },
  wien: { text: "Jalur yang dilalui puncak saat suhu berubah: λmax T = 2.898 × 10⁻³ m·K.", facts: () => [["Matahari", `${f(M.SUN_PEAK, 0)} nm`], ['skin', `${f(M.BODY_PEAK, 2)} μm`]] },
  plate: { text: "Permukaan natrium yang bersih. Sebuah elektron memerlukan fungsi kerja untuk lepas.", facts: () => [['φ', `${M.NA.phi} eV`], ['threshold', `${f(M.L0, 0)} nm`]] },
  photons: { text: "Foton pada frekuensi saat ini. Energinya hf, berapa pun kecerahannya.", facts: s => { const fq = M.peF(s.c); return [['f', `${(fq / 1e14).toFixed(2)} × 10¹⁴ Hz`], ['λ', `${(M.C / fq * 1e9).toFixed(0)} nm`], ['hf', `${(M.H_EV * fq).toFixed(2)} eV`]]; } },
  electrons: { text: "Fotoelektron, satu untuk setiap foton yang diserap. Yang tercepat memiliki Kmax = hf − φ.", facts: s => { const k = M.kmax(M.peF(s.c)); return [["Kmax", k > 0 ? `${k.toFixed(2)} eV` : "tidak ada yang dipancarkan"]]; } },
  kline: { text: "Kmax terhadap frekuensi: garis lurus dengan kemiringan h, memotong nol di ambang f₀ dan diperpanjang ke −φ.", facts: () => [['slope', "4.14 × 10⁻¹⁵ eV/Hz"], ['f₀', `${(M.F0 / 1e14).toFixed(2)} × 10¹⁴ Hz`]] },
  spectrum: { text: "Spektrum tabung bertarget tembaga: bremsstrahlung, ditambah garis Kα dan Kβ tembaga.", facts: s => [['V', `${M.xrV(s.c).toFixed(1)} kV`], ["Kα", `${M.CU.ka} nm`], ["Kβ", `${M.CU.kb} nm`]] },
  cutoff: { text: "Panjang gelombang terpendek yang dapat dihasilkan tabung: seluruh energi kinetik satu elektron eV dalam satu foton.", facts: s => { const kv = M.xrV(s.c); return [['V', `${kv.toFixed(1)} kV`], ['λmin', `${(M.lmin(kv) * 1000).toFixed(1)} pm`]]; } },
  crystal: { text: "Garam batu: ion natrium dan klorida pada bidang-bidang berjarak 0.282 nm.", facts: () => [['d', `${M.NACL.d} nm`]] },
  bragg: { text: "Dua sinar yang dipantulkan dari bidang-bidang yang berdekatan. Sinar bawah menempuh jarak 2d sin θ lebih jauh (biru), dan keduanya saling menguatkan bila itu sama dengan bilangan bulat panjang gelombang.", facts: () => [['λ', `${M.CU.ka} nm`], ["θ, orde pertama", `${f(M.BRAGG, 1)}°`], ["θ, orde kedua", `${f(M.BRAGG2, 1)}°`]] },
  incoming: { text: "Sebuah foton sinar-X yang datang.", facts: () => [['λ', `${M.EX4.lam} pm`], ['E', `${f(M.EX4_E, 2)} keV`]] },
  scattered: { text: "Foton terhambur, panjang gelombangnya lebih panjang (perubahannya digambar jauh lebih besar dari aslinya).", facts: s => { const a = M.coAngle(s.c), l = M.EX4.lam + M.dLam(a); return [['θ', `${a}°`], ['λ′', `${l.toFixed(2)} pm`], ['E′', `${(M.HC / l).toFixed(2)} keV`]]; } },
  electron: { text: "Elektron, terpental dengan momentum dan energi yang hilang dari foton.", facts: s => { const a = M.coAngle(s.c), l = M.EX4.lam + M.dLam(a); return [['K', `${(M.EX4_E - M.HC / l).toFixed(3)} keV`]]; } },
  shift: { text: "Pergeseran Compton terhadap sudut: nol lurus ke depan, 2.43 pm pada 90°, 4.85 pm lurus ke belakang.", facts: s => { const a = M.coAngle(s.c); return [['θ', `${a}°`], ["Δλ", `${M.dLam(a).toFixed(2)} pm`]]; } },
  nucleus: { text: "Inti yang berat. Ia menyerap momentum yang tidak dapat diberikan oleh sebuah foton tunggal kepada sepasang partikel, dan hampir tidak menyerap energi.", facts: () => [] },
  gamma: { text: "Sebuah foton sinar gamma, di atas ambang pembentukan pasangan.", facts: () => [['E', `${M.EX5.E.toFixed(2)} MeV`], ['threshold', `${M.THRESH.toFixed(3)} MeV`]] },
  pairs: { text: "Elektron (biru) dan positron (merah), melengkung ke arah berlawanan dalam medan magnet yang masuk ke halaman, dan berspiral ke dalam saat kehilangan energi.", facts: () => [["energi diam, masing-masing", `${M.ME} MeV`], ["K terbagi", `${M.EX5_K.toFixed(3)} MeV`]] },
  annihilation: { text: "Sebuah positron lambat bertemu elektron. Keduanya lenyap menjadi dua foton yang saling membelakangi.", facts: () => [["setiap foton", `${f(M.ANN_E, 0)} keV`], ['λ', `${M.ANN_L.toFixed(2)} pm`]] },
};

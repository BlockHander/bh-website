// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const eV = (x, n = 2) => `${f(x, n)} eV`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Gagasan kuantum", sub: "energi dalam bentuk paket, partikel sebagai gelombang",
    body: `
      <p class="lede">Tembakkan elektron ke dua celah satu per satu. Masing-masing mendarat di satu titik, seperti seharusnya partikel. Namun setelah ribuan kali, titik-titik itu menumpuk menjadi garis-garis: pola interferensi gelombang yang melewati kedua celah sekaligus.</p>
      <p>Tidak ada gambaran dari kehidupan sehari-hari yang cocok dengan itu. Fisika klasik membagi dunia menjadi partikel, yang memiliki posisi, dan gelombang, yang menyebar dan berinterferensi. Antara 1900 dan 1927, serangkaian percobaan menunjukkan bahwa cahaya dan materi sama-sama keduanya, dan bukan salah satunya: keduanya merambat seperti gelombang dan terdeteksi seperti partikel.</p>
      <p>Bab ini mengikuti rangkaian itu: paket energi Planck, foton Einstein, gelombang materi de Broglie, dua celah yang memaksa kita menjumlahkan <i>amplitudo</i> dan bukan probabilitas, serta prinsip ketidakpastian yang menyertai penggambaran partikel dengan gelombang.</p>`,
    cam: { target: [ST.slits - 0.6, -0.4, 0], az: 6, el: 6, dist: 32 }, lit: 'pattern', look: {}, scene: 'slits',
    fig: "Elektron satu per satu membentuk garis-garis",
  },
  {
    kicker: '1.1', title: "Kuantum Planck", sub: "spektrum benda hitam dan E = nhf",
    body: `
      <p class="lede">Benda panas berpijar dengan spektrum yang hanya bergantung pada suhunya. Sekitar 1900, fisika klasik tidak dapat menghasilkan kurva itu.</p>
      <p>Perlakukan radiasi dalam rongga panas sebagai gelombang berdiri, atau mode. Banyaknya mode per satuan panjang gelombang bertambah sebagai 1/λ<sup>4</sup>, dan statistik klasik memberi setiap mode energi rata-rata <i>kT</i>. Bersama-sama keduanya memberikan <b>hukum Rayleigh–Jeans</b>, yang cocok pada panjang gelombang panjang dan melonjak ke tak hingga pada panjang gelombang pendek, yaitu “bencana ultraviolet” (biru pada gambar).</p>
      <p>Pada 1900 Max Planck menemukan kurva yang cocok (merah) dengan mengandaikan bahwa mode berfrekuensi <i>f</i> hanya dapat menampung energi dalam paket utuh:</p>
      <div class="eq">${tex(String.raw`E_n = nhf, \quad n = 0, 1, 2, \dots`)}</div>
      <p>Dengan membobot setiap <i>n</i> memakai faktor Boltzmann <i>e</i><sup>−<i>E</i><sub><i>n</i></sub>/<i>kT</i></sup>, energi rata-rata mode menjadi</p>
      <div class="eq">${tex(String.raw`\langle E\rangle = \frac{hf}{e^{hf/kT} - 1}`)}</div>
      <p>Untuk <i>f</i> rendah, paketnya kecil dibandingkan <i>kT</i> dan ⟨<i>E</i>⟩ → <i>kT</i>, jawaban klasik. Untuk <i>f</i> tinggi, satu paket memerlukan lebih dari yang biasanya dapat disediakan oleh panas, sehingga mode hampir kosong dan kurva turun.</p>
      <p><b>Contoh.</b> Permukaan Matahari bersuhu sekitar ${M.SUN.T} K. Ambil mode pada ${M.SUN.lam} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}hf &= \frac{hc}{\lambda} = \frac{${M.HC.toFixed(1)}}{${M.SUN.lam}} = ${M.SUN_HF.toFixed(2)}\ \text{eV}, \quad kT = ${M.SUN_KT.toFixed(3)}\ \text{eV} \\ \langle E\rangle &= \frac{${M.SUN_HF.toFixed(2)}}{e^{${M.SUN_X.toFixed(2)}} - 1} = ${M.SUN_AVG.toFixed(4)}\ \text{eV}\end{aligned}`)}</div>
      <p>Fisika klasik akan memberi mode itu ${M.SUN_KT.toFixed(2)} eV, sekitar ${f(M.SUN_RATIO, 0)} kali terlalu besar. Puncaknya berada pada λ<sub>maks</sub> = <i>b</i>/<i>T</i> = ${f(M.SUN_PEAK, 0)} nm (hukum Wien, <i>b</i> = ${sci(M.WIEN, 3)} m·K), di tengah pita cahaya tampak.</p>
      <p><i>h</i> = ${sci(M.H, 4)} J·s adalah <b>tetapan Planck</b>. Sejak 2019 nilainya eksak menurut definisi: kilogram kini didefinisikan darinya.</p>`,
    cam: { target: [ST.bb, -0.1, 0], az: 0, el: 4, dist: 29 }, lit: 'rj', look: {}, scene: 'bb',
    fig: "Kurva Planck, dan kurva klasik",
  },
  {
    kicker: '1.2', title: "Foton", sub: "cahaya diserap satu kuantum pada satu waktu",
    body: `
      <p class="lede">Pada 1905 Einstein melangkah lebih jauh daripada Planck: cahaya itu sendiri datang dalam kuanta, yang kemudian disebut <b>foton</b>, masing-masing dengan</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}, \qquad p = \frac{h}{\lambda}`)}</div>
      <p><b>Efek fotolistrik</b> menunjukkannya. Cahaya membebaskan elektron dari logam hanya di atas frekuensi ambang, seterang apa pun cahayanya; di atasnya, energi elektron tercepat naik menurut frekuensi dan bukan menurut kecerahan. Satu foton memberikan seluruh energinya kepada satu elektron, yang memerlukan <b>fungsi kerja</b> φ untuk lepas:</p>
      <div class="eq">${tex(String.raw`K_\text{max} = hf - \phi`)}</div>
      <p><b>Contoh.</b> Logam dengan φ = ${eV(M.PE.phi)} pada cahaya ${M.PE.lam} nm: <i>hf</i> = ${M.HC.toFixed(1)}/${M.PE.lam} = ${eV(M.PE_E)}, sehingga <i>K</i><sub>maks</sub> = ${eV(M.PE_K)} dan elektron tercepat keluar dengan laju ${sci(M.PE_V)} m/s. Ambangnya adalah <i>f</i><sub>0</sub> = φ/<i>h</i> = ${sci(M.PE_F0)} Hz, atau λ = ${f(M.PE_LAM0, 0)} nm. Pengukuran Millikan (1916) membenarkan bahwa kemiringan garis itu adalah <i>h</i>, untuk setiap logam.</p>
      <p>Foton juga membawa momentum. Compton (1923) menghamburkan sinar-X pada elektron dan mendapati panjang gelombang hamburan lebih panjang sebesar</p>
      <div class="eq">${tex(String.raw`\Delta\lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad \frac{h}{m_e c} = ${M.COMPTON.toFixed(3)}\ \text{pm}`)}</div>
      <p>yang persis sama dengan hasil tumbukan bola biliar bila foton membawa <i>p</i> = <i>h</i>/λ. Pada θ = ${M.CO.th}° pergeserannya ${M.CO_SHIFT.toFixed(2)} pm: besar untuk sinar-X 0.07 nm, tak terlihat untuk cahaya 500 nm.</p>`,
    cam: { target: [ST.photo - 0.3, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'kgraph', look: {}, scene: 'photo',
    fig: "Tidak ada elektron di bawah ambang",
  },
  {
    kicker: '1.3', title: "Gelombang materi", sub: "λ = h/p juga untuk elektron",
    body: `
      <p class="lede">Pada 1924 Louis de Broglie mengusulkan kebalikannya: bila gelombang cahaya membawa momentum <i>p</i> = <i>h</i>/λ, maka partikel dengan momentum <i>p</i> memiliki panjang gelombang</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>Elektron yang dipercepat dari keadaan diam melalui tegangan <i>V</i> memiliki <i>p</i> = √(2<i>m</i><sub>e</sub><i>eV</i>), sehingga λ = <i>h</i>/√(2<i>m</i><sub>e</sub><i>eV</i>) ≈ 1.226/√<i>V</i> nm (<i>V</i> dalam volt).</p>
      <p>Pada 1927 Clinton Davisson dan Lester Germer, di Bell Labs, mengarahkan elektron ${M.DG.V} eV ke kristal nikel dan menghitungnya pada setiap sudut. Cacahannya memuncak pada ${M.DG.th}°. Baris-baris atom nikel di permukaan berjarak ${M.DG.d} nm, dan kisi berjarak <i>d</i> mengirim puncak pertamanya ke tempat <i>d</i> sin θ = λ:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{1.226}{\sqrt{${M.DG.V}}} = ${M.DG_LAM.toFixed(3)}\ \text{nm} \\ d\sin\theta &= ${M.DG.d}\sin ${M.DG.th}^\circ \\ &= ${M.DG_BRAGG.toFixed(3)}\ \text{nm}\end{aligned}`)}</div>
      <p>Keduanya sesuai hingga ${f(100 * M.DG_ERR, 1)}%. Pada tahun yang sama G. P. Thomson mengirim elektron melewati lapisan logam tipis dan melihat cincin difraksi. Davisson dan Thomson berbagi Hadiah Nobel 1937.</p>
      <p>Mengapa kita tidak melihatnya dalam kehidupan sehari-hari? Bola bisbol ${M.BALL.m} kg pada ${M.BALL.v} m/s memiliki λ = ${sci(M.BALL_LAM)} m, sekitar 10<sup>19</sup> kali lebih kecil daripada proton. Efek gelombang penting hanya bila λ sebanding dengan ukuran di sekitarnya: untuk elektron dalam atom, efek itu adalah segalanya.</p>`,
    cam: { target: [ST.dg - 1.0, 0.6, 0], az: 0, el: 6, dist: 30 }, lit: 'polar', look: {}, scene: 'dg',
    fig: "Elektron berdifraksi pada kristal",
  },
  {
    kicker: '1.4', title: "Dua celah, satu elektron", sub: "jumlahkan amplitudo, lalu kuadratkan",
    body: `
      <p class="lede">Tembakkan elektron ke dua celah dengan sangat lambat sehingga hanya satu elektron yang ada di dalam peralatan. Masing-masing mendarat di satu titik. Namun titik-titik itu membentuk pita terang dan gelap. Claus Jönsson pertama kali melakukannya dengan elektron melalui celah sungguhan pada 1961; pada 1989 tim Hitachi yang dipimpin Akira Tonomura merekam pita itu terbentuk satu elektron demi satu elektron.</p>
      <p>Bila setiap elektron melewati satu celah atau celah lainnya, pola yang terbentuk adalah jumlah kedua pola satu celah, |ψ<sub>1</sub>|<sup>2</sup> + |ψ<sub>2</sub>|<sup>2</sup>, tanpa pita gelap (biru). Sebaliknya, mekanika kuantum memberi setiap lintasan sebuah <b>amplitudo</b>, bilangan kompleks, menjumlahkan amplitudo-amplitudo itu, dan baru kemudian mengkuadratkan:</p>
      <div class="eq">${tex(String.raw`P = |\psi_1 + \psi_2|^2 = |\psi_1|^2 + |\psi_2|^2 + 2\,\text{Re}(\psi_1^*\psi_2)`)}</div>
      <p>Suku terakhir adalah interferensi: di tempat kedua amplitudo tiba tidak sefase, suku itu meniadakan yang lain, dan tak ada elektron yang pernah mendarat.</p>
      <p><b>Contoh.</b> Elektron ${M.SL.V} eV memiliki λ = 1.226/√${M.SL.V} = ${M.SL_LAM.toFixed(4)} nm. Dengan celah berjarak ${f(M.SL.d * 1e6, 1)} μm dan layar sejauh ${f(M.SL.D, 1)} m, pita terang berjarak</p>
      <div class="eq">${tex(String.raw`\Delta y = \frac{\lambda D}{d} = \frac{(${ts(M.SL_LAM * 1e-9, 3)})(${M.SL.D.toFixed(1)})}{${ts(M.SL.d, 1)}} = ${M.SL_DY.toFixed(1)}\ \mu\text{m}`)}</div>
      <p>Letakkan detektor di celah untuk mengetahui jalan mana yang ditempuh setiap elektron, dan pita lenyap: polanya menjadi |ψ<sub>1</sub>|<sup>2</sup> + |ψ<sub>2</sub>|<sup>2</sup>. Mengetahui lintasan menghilangkan salah satu amplitudo dari jumlah itu.</p>`,
    cam: { target: [ST.slits - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'pattern', look: {}, scene: 'slits',
    fig: "Amplitudo dijumlahkan; probabilitas tidak",
  },
  {
    kicker: '1.5', title: "Prinsip ketidakpastian", sub: "paket sempit memerlukan banyak panjang gelombang",
    body: `
      <p class="lede">Satu gelombang dengan bilangan gelombang <i>k</i> memiliki momentum tepat <i>p</i> = ħ<i>k</i> (ħ = <i>h</i>/2π) dan tersebar di seluruh ruang. Untuk membuat partikel yang berada di suatu tempat, jumlahkan gelombang dengan <i>k</i> berbeda: gelombang-gelombang itu saling menguatkan di satu daerah dan saling meniadakan di tempat lain, menghasilkan <b>paket gelombang</b>.</p>
      <p>Semakin sempit paketnya, semakin lebar rentang <i>k</i> yang diperlukannya (gambar memampatkan dan melonggarkannya). Untuk paket Gaussian, kedua sebaran (simpangan baku) berkali tepat ½: σ<sub><i>x</i></sub>σ<sub><i>k</i></sub> = ½. Bentuk lain mana pun lebih buruk. Karena <i>p</i> = ħ<i>k</i>, inilah <b>prinsip ketidakpastian</b> Heisenberg (1927; Kennard membuktikan bentuk eksak ini pada tahun yang sama):</p>
      <div class="eq">${tex(String.raw`\sigma_x\,\sigma_p \ge \frac{\hbar}{2}, \qquad \hbar = ${ts(M.HBAR, 4)}\ \text{J}\cdot\text{s}`)}</div>
      <p>Ini bukan batas pada alat ukur kita. Partikel dengan posisi pasti dan momentum pasti tidak ada, sebagaimana gelombang tidak bisa memiliki satu panjang gelombang sekaligus berada di satu tempat.</p>
      <p><b>Contoh.</b> Elektron yang dikurung dalam σ<sub><i>x</i></sub> = ${M.UN.dx} nm, sekitar ukuran atom:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sigma_p &\ge \frac{\hbar}{2\sigma_x} = ${ts(M.UN_DP)}\ \text{kg}\cdot\text{m/s} \\ \sigma_v &= \frac{\sigma_p}{m_e} \ge ${ts(M.UN_DV)}\ \text{m/s} \\ \frac{\sigma_p^2}{2m_e} &\ge ${M.UN_KE.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>Pengurungan saja memerlukan sekitar satu elektronvolt energi kinetik: skala kimia. Inilah sebabnya elektron tidak dapat jatuh ke dalam inti. Menekannya lebih dekat menaikkan energi kinetiknya lebih cepat daripada menurunkan energi potensialnya.</p>`,
    cam: { target: [ST.packet, -0.6, 0], az: 0, el: 4, dist: 29 }, lit: 'widths', look: {}, scene: 'packet',
    fig: "Sempit dalam x, lebar dalam k",
  },
];

const nm = x => `${f(x, 0)} nm`;
export const PLATES = {
  source: { text: `Senapan elektron: elektron dipercepat melalui ${M.SL.V} V, dikirim dengan sangat lambat sehingga hanya satu yang sedang dalam perjalanan.`, facts: () => [["λ = h/p", `${M.SL_LAM.toFixed(4)} nm`]] },
  slits: { text: "Dua celah. Masing-masing memberi elektron satu lintasan ke layar, dan setiap lintasan memiliki amplitudonya sendiri.", facts: () => [["jarak d", `${f(M.SL.d * 1e6, 1)} μm`], ["jarak antarpita", `${M.SL_DY.toFixed(1)} μm pada ${M.SL.D.toFixed(1)} m`]] },
  screen: { text: "Layar, dilihat dari depan. Setiap elektron mendarat di satu titik; tempat mendaratnya acak, dengan probabilitas |ψ₁ + ψ₂|².", facts: s => [["elektron sejauh ini", `${M.dualN(s.c)}`]] },
  pattern: { text: "Merah: |ψ₁ + ψ₂|², pola yang dibentuk elektron, dengan pita gelap di tempat amplitudo saling meniadakan. Biru: |ψ₁|² + |ψ₂|², yang akan diberikan partikel yang melewati satu celah atau celah lainnya.", facts: () => [["suku interferensi", "2 Re(ψ₁*ψ₂)"]] },
  band: { text: "Pita tampak, 400 sampai 700 nm. Di bawah sekitar 4000 K sebagian besar cahaya benda hitam adalah inframerah.", facts: () => [] },
  planck: { text: "Hukum Planck: setiap mode menampung kuanta utuh hf. Mode berfrekuensi tinggi memerlukan lebih dari yang dapat disediakan panas, sehingga kurva turun. Abu-abu: hal yang sama pada 4000 K.", facts: s => [['T', `${M.bbT(s.c).toFixed(0)} K`], ["λmaks = b/T", nm(M.WIEN / M.bbT(s.c) * 1e9)]] },
  rj: { text: "Hukum Rayleigh–Jeans: setiap mode mendapat kT dan banyaknya mode bertambah sebagai 1/λ⁴, sehingga meramalkan daya tak terbatas pada panjang gelombang pendek.", facts: () => [["rata-rata per mode", 'kT'], ["pada 500 nm, 5800 K", `${M.SUN_RATIO.toFixed(0)} × Planck`]] },
  peak: { text: "Puncaknya, pada λmaks = b/T: bergeser ke panjang gelombang yang lebih pendek saat suhu naik.", facts: s => [['λmax', nm(M.WIEN / M.bbT(s.c) * 1e9)]] },
  metal: { text: `Logam bersih dengan fungsi kerja φ = ${M.PE.phi.toFixed(2)} eV, energi terkecil yang membebaskan salah satu elektronnya.`, facts: () => [["ambang f₀", `${sci(M.PE_F0)} Hz`], ["λ terpanjang", nm(M.PE_LAM0)]] },
  light: { text: "Cahaya tiba sebagai foton, masing-masing berenergi hf. Berkas yang lebih terang membawa lebih banyak foton, bukan foton yang lebih besar.", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['hf', eV(M.H_EV * M.peF(s.c))]] },
  pelec: { text: "Elektron dibebaskan satu per foton, dengan energi kinetik hingga hf − φ. Di bawah ambang, tidak ada.", facts: s => { const k = M.kmax(M.peF(s.c)); return [['K_max', k > 0 ? eV(k) : "tidak ada yang bebas"]]; } },
  kgraph: { text: "K_maks terhadap frekuensi: garis lurus dengan kemiringan h, sama untuk setiap logam. Garis ini memotong sumbu di f₀ dan, bila diperpanjang, bertemu sumbu K di −φ.", facts: () => [["kemiringan h", `${sci(M.H_EV, 3)} eV·s`], ['f₀', `${sci(M.PE_F0)} Hz`]] },
  crystal: { text: `Kristal nikel. Baris-baris atom di permukaannya, berjarak ${M.DG.d} nm, bertindak sebagai kisi bagi gelombang dengan panjang gelombang sebesar itu.`, facts: () => [["jarak baris d", `${M.DG.d} nm`]] },
  beam: { text: `Elektron dipercepat melalui ${M.DG.V} V, menumbuk kristal secara tegak lurus.`, facts: () => [["λ = h/√(2meV)", `${M.DG_LAM.toFixed(3)} nm`]] },
  polar: { text: "Berapa banyak elektron yang keluar pada setiap sudut (skematis; jarak dari titik tumbukan adalah cacahannya). Puncak pada 50°, tempat gelombang dari baris-baris bersebelahan tiba sefase.", facts: () => [["puncak pada", `${M.DG.th}°`], ["d sin θ", `${M.DG_BRAGG.toFixed(3)} nm`], ["λ de Broglie", `${M.DG_LAM.toFixed(3)} nm`]] },
  detector: { text: "Detektor, diayunkan dari sudut ke sudut untuk mencacah elektron yang terhambur.", facts: s => [['angle', `${M.dgTh(s.c).toFixed(0)}°`]] },
  psi: { text: "Paket: bagian real ψ (merah) di dalam selubungnya |ψ| (abu-abu). Paket ini adalah jumlah gelombang-gelombang di bawahnya.", facts: s => [['σx', M.pkS(s.c).toFixed(2)]] },
  phik: { text: "Gelombang-gelombang pembentuk paket, satu batang per gelombang: amplitudonya terhadap bilangan gelombangnya k = p/ħ.", facts: s => [["pusat k₀", `${M.PK.k0}`], ['σk', M.pkSk(M.pkS(s.c)).toFixed(2)]] },
  widths: { text: "Sebaran paket dalam posisi dan sebarannya dalam bilangan gelombang. Mampatkan yang satu dan yang lain melebar: hasil kalinya tetap ½.", facts: s => [['σx', M.pkS(s.c).toFixed(2)], ['σk', M.pkSk(M.pkS(s.c)).toFixed(2)], ['σx·σk', (M.pkS(s.c) * M.pkSk(M.pkS(s.c))).toFixed(2)]] },
};

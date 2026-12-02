// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const Y = M.YOUNG;
const pct = x => `${(x * 100).toFixed(2)}%`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Interferensi", sub: "dua gelombang, pita interferensi, dan lapisan tipis",
    body: `
      <p class="lede">Arahkan satu laser melalui dua celah sempit dan cahaya pada layar di baliknya bukan dua garis terang, melainkan deretan garis terang dan gelap. Di tempat gelombang dari kedua celah tiba sefase, mereka saling menguatkan; di tempat mereka tiba berbeda setengah panjang gelombang, mereka saling meniadakan.</p>
      <p>Pada gambar, puncak-puncak gelombang menyebar dari tiap celah sebagai setengah lingkaran, merah dari satu celah dan biru dari yang lain. Sebuah titik bergeser sepanjang layar sementara kedua panjang lintasannya dibandingkan: terang jika selisihnya bilangan bulat panjang gelombang, gelap tepat di tengah-tengahnya.</p>
      <p>Sinar tidak dapat menjelaskan ini; ia memerlukan cahaya sebagai gelombang. Bab ini menjelaskan kapan gelombang menjumlah dan meniadakan, lalu mengikuti aturan yang satu itu melalui celah Young, lapisan tipis dan pelapis, interferometer Michelson, dan cincin Newton.</p>
    `,
    cam: { target: [ST.young + 5, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'paths', look: {}, scene: 'young',
    fig: "Dua celah",
  },
  {
    kicker: '5.1', title: "Superposisi dan koherensi", sub: "gelombang menjumlah; intensitas belum tentu",
    body: `
      <p class="lede">Di tempat dua gelombang cahaya bertumpang tindih, medan listriknya menjumlah. Itulah <b>prinsip superposisi</b>, dan ia berlaku karena persamaan Maxwell bersifat linear.</p>
      <p>Dua gelombang beramplitudo sama <i>A</i> dan berfrekuensi sama, berbeda fase δ, menjumlah menjadi gelombang beramplitudo 2<i>A</i>|cos(δ/2)|. Intensitas sebanding dengan kuadrat amplitudo, jadi</p>
      <div class="eq">${tex(String.raw`I = 4 I_0 \cos^2\frac{\delta}{2}`)}</div>
      <p>dengan <i>I</i><sub>0</sub> adalah intensitas satu gelombang saja. Saat sefase (δ = 0, 2π, …) intensitasnya 4<i>I</i><sub>0</sub>, bukan 2<i>I</i><sub>0</sub>: interferensi <b>konstruktif</b>. Berbeda setengah siklus (δ = π, 3π, …) intensitasnya nol: <b>destruktif</b>. Energinya tidak hilang tetapi dipindahkan: dirata-ratakan terhadap δ, intensitasnya 2<i>I</i><sub>0</sub>. Pada gambar, δ berputar satu kali penuh dan jumlahnya membesar lalu lenyap.</p>
      <p>Selisih lintasan Δ antara kedua gelombang memberikan beda fase</p>
      <div class="eq">${tex(String.raw`\delta = 2\pi\,\frac{\Delta}{\lambda}`)}</div>
      <p>jadi terang memerlukan Δ = <i>m</i>λ dan gelap Δ = (<i>m</i> + ½)λ. Ini hanya tampak jika fase di antara kedua gelombang tetap stabil: gelombang harus <b>koheren</b>. Dua lampu yang terpisah tidak koheren; fasenya berubah-ubah berkali-kali dalam satu nanodetik dan pita-pitanya memudar. Percobaan interferensi membelah satu berkas menjadi dua. Bahkan begitu, selisih lintasan harus tetap dalam <b>panjang koherensi</b> cahaya: sekitar satu mikrometer untuk cahaya putih, itulah sebabnya selaput sabun hanya tampak berwarna saat tipis, dan sampai ratusan meter untuk laser yang distabilkan.</p>
    `,
    cam: { target: [ST.superpose + 6, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'sum', look: {}, scene: 'superpose',
    fig: "Dua gelombang dan jumlahnya",
  },
  {
    kicker: '5.2', title: "Celah ganda Young", sub: "terang di tempat lintasan berbeda bilangan bulat panjang gelombang",
    body: `
      <p class="lede">Percobaan Thomas Young, dari tahun-tahun pertama 1800-an, adalah bukti meyakinkan pertama bahwa cahaya adalah gelombang. Cahaya dari satu sumber melewati dua celah yang berjarak <i>d</i>; kedua celah bekerja sebagai dua sumber koheren.</p>
      <p>Untuk sebuah titik pada layar jauh pada sudut θ, lintasan dari satu celah lebih panjang sebesar <i>d</i> sin θ. Pita terang dan gelap jatuh pada</p>
      <div class="eq">${tex(String.raw`d\sin\theta = m\lambda \ \ \text{(bright)}, \qquad d\sin\theta = \left(m + \tfrac{1}{2}\right)\lambda \ \ \text{(dark)}`)}</div>
      <p>Pada layar sejauh <i>L</i>, untuk sudut kecil (sin θ ≈ tan θ = <i>y</i>/<i>L</i>), pita-pita terang berjarak sama:</p>
      <div class="eq">${tex(String.raw`\Delta y = \frac{\lambda L}{d}`)}</div>
      <p>Laser helium-neon (λ = ${Y.lam} nm) melalui celah yang berjarak ${Y.d} mm ke layar sejauh ${Y.L.toFixed(2)} m menghasilkan pita yang berjarak ${M.Y_DY.toFixed(2)} mm; pita terang pertama hanya ${M.Y_TH1.toFixed(3)}° dari pusat. Mengukur Δ<i>y</i>, <i>L</i>, dan <i>d</i> berarti mengukur λ, begitulah cara Young pertama kali menemukan panjang gelombang cahaya.</p>
      <p>Pada gambar, yang digambar dalam satuan panjang gelombang, celahnya berjarak ${M.YF.d}λ dan layar sejauh ${M.YF.L}λ, sehingga pitanya berjarak sekitar ${M.YF_DY}λ. Kurva di samping layar adalah intensitas, cos²(πΔ/λ). (Celah nyata juga memiliki lebar; Bab 6 menunjukkan bagaimana itu meredupkan pita luar.)</p>
    `,
    cam: { target: [ST.young + 5, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'screen', look: {}, scene: 'young',
    fig: "Celah ganda Young",
  },
  {
    kicker: '5.3', title: "Lapisan tipis", sub: "gelembung sabun dan lensa berlapis",
    body: `
      <p class="lede">Lapisan tipis memantulkan cahaya dari kedua permukaannya. Kedua pantulan itu bertumpang tindih, dan ketebalan lapisan menentukan selisih lintasan di antaranya.</p>
      <p>Pantulan kedua menempuh jarak 2<i>t</i> lebih jauh melalui lapisan berindeks <i>n</i>, sehingga lintasan optik tambahannya 2<i>nt</i> (pada datang hampir tegak lurus). Satu aturan lagi: pantulan dari medium berindeks <b>lebih tinggi</b> membalik fase gelombang sebesar π (setengah panjang gelombang); pantulan dari indeks yang lebih rendah tidak.</p>
      <p><b>Lapisan antipantul</b> dari MgF<sub>2</sub> (<i>n</i> = ${M.N_MGF2}) pada kaca (<i>n</i> = ${M.N_GLASS}): kedua pantulan berasal dari indeks yang lebih tinggi, jadi keduanya terbalik, dan hanya 2<i>nt</i> yang berpengaruh. Keduanya saling meniadakan ketika 2<i>nt</i> = λ/2, yaitu lapisan seperempat panjang gelombang:</p>
      <div class="eq">${tex(String.raw`t = \frac{\lambda}{4n} = \frac{${M.AR.lam}\ \text{nm}}{4(${M.N_MGF2})} = ${M.AR_T.toFixed(1)}\ \text{nm}`)}</div>
      <p>Kaca tanpa lapisan memantulkan ((<i>n</i> − 1)/(<i>n</i> + 1))² = ${pct(M.R_BARE)} cahaya pada setiap permukaan; lapisan ini menurunkannya menjadi sekitar ${pct(M.R_COATED)} pada ${M.AR.lam} nm. Peniadaannya tidak sempurna karena kedua pantulan tidak sama besar, dan ia memudar ke arah ujung-ujung spektrum, itulah sebabnya lensa berlapis tampak agak ungu. Pada gambar, lapisan menebal dari ${M.FILM.lo} ke ${M.FILM.hi} nm dan lekukan reflektansi bergeser melintasi spektrum, berada pada λ = 4<i>nt</i>.</p>
      <p><b>Selaput sabun</b> di udara hanya mengalami satu pembalikan (di muka depannya), sehingga ia memantulkan suatu panjang gelombang paling kuat ketika 2<i>nt</i> = (<i>m</i> + ½)λ. Selaput paling tipis yang memantulkan ${M.AR.lam} nm dengan kuat tebalnya ${M.SOAP_T.toFixed(0)} nm. Ketika selaput menipis hingga kurang dari sekitar seperempat panjang gelombang tampak terpendek, setiap warna saling meniadakan dan selaput menjadi hitam sesaat sebelum pecah.</p>
    `,
    cam: { target: [ST.film - 1, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'coatRefl', look: {}, scene: 'film',
    fig: "Lapisan antipantul",
  },
  {
    kicker: '5.4', title: "Interferometer Michelson", sub: "mengukur dengan panjang gelombang",
    body: `
      <p class="lede">Interferometer Albert Michelson (1881) membelah satu berkas menjadi dua dengan cermin setengah perak, mengirim kedua bagian melalui dua lengan menuju cermin, dan mempertemukannya kembali pada sebuah detektor.</p>
      <p>Menggeser satu cermin sejauh <i>d</i> memperpanjang lintasan pergi-pulang berkas itu sebesar 2<i>d</i>. Setiap kali 2<i>d</i> bertambah satu panjang gelombang, detektor melalui satu siklus terang-gelap, yaitu satu pita:</p>
      <div class="eq">${tex(String.raw`2d = N\lambda`)}</div>
      <p>Menghitung ${M.MICH.N} pita cahaya helium-neon (${M.MICH.lam} nm) berarti cermin telah bergeser sejauh</p>
      <div class="eq">${tex(String.raw`d = \frac{${M.MICH.N} \times ${M.MICH.lam}\ \text{nm}}{2} = ${M.MICH_D.toFixed(4)}\ \text{mm}`)}</div>
      <p>Pada gambar, cermin bergerak ${M.MF.hi} panjang gelombang (digambar jauh diperbesar) lalu kembali, dan kecerahan detektor naik turun ${2 * M.MF.hi} kali pada tiap arah.</p>
      <p>Michelson dan Morley memakainya pada 1887 untuk mencari gerak Bumi melalui eter pembawa cahaya, dan tidak menemukannya. Tata letak yang sama, dengan lengan sepanjang ${M.LIGO.arm} km, adalah LIGO, yang pertama kali mendeteksi gelombang gravitasi pada 2015: gelombang regangan sekitar 10<sup>−21</sup> yang lewat mengubah panjang lengan sekitar ${(M.LIGO_DL / 1e-18).toFixed(0)} × 10<sup>−18</sup> m, kira-kira 1/400 lebar sebuah proton.</p>
    `,
    cam: { target: [ST.michelson + 0.4, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'mirror2', look: {}, scene: 'michelson',
    fig: "Interferometer Michelson",
  },
  {
    kicker: '5.5', title: "Cincin Newton", sub: "menguji lensa dengan pantulannya sendiri",
    body: `
      <p class="lede">Letakkan lensa yang agak melengkung di atas pelat kaca datar. Di antaranya terdapat baji udara, tebalnya nol di pusat dan menebal ke luar sebagai <i>t</i> = <i>r</i>²/2<i>R</i> untuk permukaan lensa berjari-jari <i>R</i>.</p>
      <p>Cahaya dipantulkan dari dasar lensa dan dari puncak pelat. Pantulan kedua (dari kaca, dari arah udara) terbalik; yang pertama tidak. Jadi keduanya saling meniadakan di tempat lintasan tambahan 2<i>t</i> adalah bilangan bulat panjang gelombang, termasuk di pusat, yang gelap. Cincin gelap jatuh pada</p>
      <div class="eq">${tex(String.raw`2t = m\lambda \quad\Rightarrow\quad r_m = \sqrt{m\lambda R}`)}</div>
      <p>Untuk cahaya natrium (${M.NR.lam} nm) dan <i>R</i> = ${M.NR.R.toFixed(2)} m, tiga cincin gelap pertama berjari-jari ${[1, 2, 3].map(m => M.ringR(m).toFixed(3)).join(', ')} mm. Cincin-cincin itu makin rapat ke arah luar, karena <i>r</i> hanya bertambah sebagai √<i>m</i>, dan ia bertambah sebagai √λ: pada gambar, panjang gelombang bergerak dari ${M.NR.lo} ke ${M.NR.hi} nm dan cincin-cincinnya mengembang dan mengerut.</p>
      <p>Newton menjelaskan cincin-cincin ini dalam <i>Opticks</i>-nya (1704) tanpa menerima bahwa cahaya adalah gelombang. Para ahli optik masih memakai gejala ini: lensa yang diletakkan pada permukaan induk dengan bentuk yang tepat menunjukkan beberapa cincin yang rata, atau tidak ada, bila lensa itu baik, dan cincin yang miring di tempat yang tidak baik.</p>
    `,
    cam: { target: [ST.rings, -0.8, 0], az: 0, el: 6, dist: 48 }, lit: 'ringsTop', look: {}, scene: 'rings',
    fig: "Cincin Newton",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const pi = d => `${(d / Math.PI).toFixed(2)}π`;
export const PLATES = {
  wave1: { text: "Satu gelombang, amplitudo 1.", facts: () => [['amplitude', '1'], ['intensity', 'I₀']] },
  wave2: { text: "Gelombang kedua dengan frekuensi dan amplitudo yang sama, bergeser oleh fase δ.", facts: s => fx(s, 'superpose', c => [['δ', pi(M.deltaOf(c))]]) },
  sum: { text: "Kedua gelombang dijumlahkan titik demi titik. Amplitudonya 2|cos(δ/2)|, intensitasnya 4 cos²(δ/2) kali intensitas satu gelombang.", facts: s => fx(s, 'superpose', c => { const d = M.deltaOf(c); return [['δ', pi(d)], ['amplitude', M.ampOf(d).toFixed(2)], ['intensity', `${M.intensity(d).toFixed(2)} I₀`]]; }) },
  slits: { text: "Penghalang dengan dua celah sempit. Cahaya dari satu sumber melewati keduanya, sehingga keduanya bekerja sebagai sumber koheren.", facts: () => [["d (digambar)", `${M.YF.d} λ`]] },
  screen: { text: "Layar, dengan intensitas digambar di sampingnya: terang di tempat kedua lintasan berbeda bilangan bulat panjang gelombang.", facts: () => [["L (digambar)", `${M.YF.L} λ`], ["jarak pita ≈ λL/d", `${M.YF_DY} λ`]] },
  waves: { text: "Puncak-puncak, berjarak satu panjang gelombang: gelombang datar tiba dari kiri, setengah lingkaran menyebar dari tiap celah. Di tempat puncak bertemu puncak, cahaya terang.", facts: () => [] },
  paths: { text: "Dua lintasan menuju satu titik pada layar. Selisihnya Δ, dalam panjang gelombang, menentukan seberapa terang titik itu.", facts: s => fx(s, 'young', c => { const y = M.probeY(c); return [['height', `${y.toFixed(2)} λ`], ['Δ', `${Math.abs(M.pathDiff(y)).toFixed(2)} λ`], ['brightness', `${(M.youngI(y) * 100).toFixed(0)}%`]]; }) },
  coatGlass: { text: `Kaca, indeks ${M.N_GLASS}. Tanpa lapisan, ia memantulkan ${pct(M.R_BARE)} cahaya pada datang tegak lurus.`, facts: () => [['n', `${M.N_GLASS}`]] },
  coat: { text: `Lapisan magnesium fluorida, indeks ${M.N_MGF2}, di antara udara dan kaca.`, facts: s => fx(s, 'film', c => [['t', `${M.filmT(c).toFixed(0)} nm`], ["seperempat panjang gelombang pada 550 nm", `${M.AR_T.toFixed(1)} nm`]]) },
  coatIn: { text: "Cahaya yang tiba hampir tegak lurus ke bawah (digambar miring agar sinar pantulnya dapat dibedakan).", facts: () => [] },
  coatRefl: { text: "Pantulan dari puncak lapisan (merah) dan pantulan dari kaca di bawahnya (biru). Keduanya membalik fase; yang biru menempuh jarak 2nt lebih jauh.", facts: s => fx(s, 'film', c => { const th = M.filmT(c); return [['2nt', `${(2 * M.N_MGF2 * th).toFixed(0)} nm`], ["saling meniadakan paling baik pada", `${M.filmMin(th).toFixed(0)} nm`]]; }) },
  coatPlot: { text: "Reflektansi permukaan berlapis sepanjang spektrum tampak, dibandingkan dengan kaca tanpa lapisan (garis abu-abu).", facts: s => fx(s, 'film', c => { const th = M.filmT(c), lm = M.filmMin(th); return [["terkecil pada", `${lm.toFixed(0)} nm`], ["R pada 550 nm", pct(M.filmR(th, 550))]]; }) },
  splitter: { text: "Cermin setengah perak pada 45°: ia meneruskan setengah cahaya dan memantulkan setengahnya.", facts: () => [] },
  mirror1: { text: "Cermin tetap, di ujung salah satu lengan.", facts: () => [] },
  mirror2: { text: "Cermin yang bergerak. Setiap λ/2 yang ditempuhnya menambah λ pada lintasan pergi-pulang dan melewatkan satu pita melintasi detektor.", facts: s => fx(s, 'michelson', c => { const d = M.michD(c); return [['moved', `${d.toFixed(2)} λ`], ["pita yang lewat", (2 * d).toFixed(2)]]; }) },
  laser: { text: `Laser helium-neon, ${M.MICH.lam} nm: koheren jauh melebihi selisih panjang kedua lengan.`, facts: () => [['λ', `${M.MICH.lam} nm`]] },
  detector: { text: "Detektor, tempat kedua berkas bergabung kembali. Kecerahannya cos²(2πd/λ).", facts: s => fx(s, 'michelson', c => [['brightness', `${(M.michI(M.michD(c)) * 100).toFixed(0)}%`]]) },
  beams: { text: "Berkas laser, dibelah menjadi dua lengan dan digabungkan kembali.", facts: () => [] },
  ringsTop: { text: "Cincin dilihat dari atas, pada cahaya pantul. Gelap di pusat, tempat lensa menyentuh pelat.", facts: s => fx(s, 'rings', c => { const l = M.ringLam(c); return [['λ', `${l.toFixed(0)} nm`], ['r₁', `${M.ringR(1, l).toFixed(3)} mm`], ['r₂', `${M.ringR(2, l).toFixed(3)} mm`]]; }) },
  ringsPlot: { text: "Kecerahan pantul sepanjang diameter: sin²(2πt/λ), nol di mana pun celahnya kelipatan λ/2.", facts: () => [] },
  gapPlot: { text: `Tebal celah udara di bawah permukaan lensa berjari-jari ${M.NR.R.toFixed(2)} m: t = r²/2R, beberapa ratus nanometer pada cincin-cincin itu.`, facts: () => [["t pada r = 1 mm", `${M.gap(1).toFixed(0)} nm`]] },
};

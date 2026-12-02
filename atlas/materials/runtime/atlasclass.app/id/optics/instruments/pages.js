// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const O = M.MIC, T = M.TEL;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Alat optik", sub: "mata, kaca pembesar, mikroskop, dan teleskop",
    body: `
      <p class="lede">Alat optik adalah beberapa lensa yang disusun agar bayangan terakhir jatuh di tempat yang dapat dimanfaatkan mata: lebih besar, atau lebih terang, atau keduanya.</p>
      <p>Pada gambar, sebuah teleskop mengambil cahaya sejajar dari bintang melalui lensa objektif berfokus panjang, mengumpulkannya ke satu titik, lalu mengirimnya keluar melalui lensa okuler berfokus pendek, sejajar lagi tetapi miring ${Math.abs(M.TEL_M)} kali lebih besar. Saat bintang bergeser melintasi langit, bayangannya bergerak delapan kali lebih jauh.</p>
      <p>Bab ini dimulai dari alat yang dilayani semua yang lain, yaitu mata, lalu menyusun kaca pembesar, mikroskop majemuk, dan teleskop dari lensa-lensa pada Bab 3, dan diakhiri dengan apa yang membatasi semuanya: seberapa banyak cahaya yang masuk, dan seberapa tajam lensa nyata dapat memfokuskannya.</p>
    `,
    cam: { target: [ST.telescope + 6.8, 0, 0], az: 0, el: 6, dist: 54 }, lit: 'telOut', look: {}, scene: 'telescope',
    fig: "Teleskop bias",
  },
  {
    kicker: '4.1', title: "Mata", sub: "lensa yang dapat mengubah dayanya",
    body: `
      <p class="lede">Mata memfokuskan cahaya dengan dua unsur: kornea yang melengkung, yang melakukan sekitar dua pertiga pembiasan, dan lensa di belakangnya. Jika dianggap sebagai satu lensa tipis dengan retina ${M.RETINA} cm di belakangnya (<b>mata tereduksi</b>), mata yang rileks dan terfokus di tak hingga memiliki daya</p>
      <div class="eq">${tex(String.raw`P = \frac{1}{${(M.RETINA / 100).toFixed(4)}\ \text{m}} = ${M.P_RELAXED.toFixed(1)}\ \text{D}`)}</div>
      <p>Jarak bayangan tetap, jadi untuk memfokuskan benda yang lebih dekat, mata harus membuat lensanya lebih kuat. Otot-otot membuat lensa menjadi lebih cembung: inilah <b>akomodasi</b>. Untuk memfokuskan pada <b>titik dekat</b> standar ${M.NEAR} cm, daya harus naik sebesar 1/${(M.NEAR / 100).toFixed(2)} m = ${M.ACCOMMODATION.toFixed(1)} D, menjadi ${M.P_NEAR.toFixed(1)} D. Pada gambar, benda datang dari jauh hingga ${M.NEAR} cm dan lensa menjadi lebih tebal agar bayangan tetap jatuh di retina.</p>
      <p>Rentang ini menyusut seiring usia, menjadi sekitar 1 D pada usia 60, itulah sebabnya kacamata baca diperlukan di usia paruh baya (<b>presbiopi</b>).</p>
      <p>Mata <b>rabun jauh (miopi)</b> terlalu kuat untuk panjangnya: ia tidak dapat memfokuskan di luar <b>titik jauhnya</b>. Dengan titik jauh ${M.MYOPE.far} cm, lensa divergen harus membuat benda jauh tampak berada ${M.MYOPE.far} cm darinya, sehingga <i>f</i> = ${f(M.MYOPE_F, 0)} cm dan <i>P</i> = ${f(M.MYOPE_P, 1)} D. Mata <b>rabun dekat (hipermetropi)</b> dengan titik dekat ${M.HYPER.near} cm memerlukan lensa konvergen yang membentuk bayangan halaman buku sejauh ${M.NEAR} cm pada jarak ${M.HYPER.near} cm:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = \frac{1}{${M.NEAR}} - \frac{1}{${M.HYPER.near}} \;\Rightarrow\; f = ${M.HYPER_F.toFixed(1)}\ \text{cm},\ P = +${M.HYPER_P.toFixed(1)}\ \text{D}`)}</div>
    `,
    cam: { target: [ST.eye - 1.7, 0, 0], az: 0, el: 6, dist: 42 }, lit: 'eyeLens', look: {}, scene: 'eye',
    fig: "Mata berakomodasi",
  },
  {
    kicker: '4.2', title: "Kaca pembesar", sub: "sudut lebih besar, bukan ukuran lebih besar",
    body: `
      <p class="lede">Yang menentukan seberapa besar sesuatu tampak adalah sudut yang diisinya pada mata. Mendekatkannya membuat sudut makin besar, tetapi mata tidak dapat memfokuskan lebih dekat dari ${M.NEAR} cm. Lensa konvergen memungkinkannya mendekat juga.</p>
      <p>Letakkan benda di titik fokus lensa dan sinar-sinar keluar sejajar: mata yang rileks melihat bayangan maya di tak hingga, yang mengisi sudut <i>h</i>/<i>f</i> sebagai ganti <i>h</i>/${M.NEAR} cm. <b>Pembesaran sudut</b> adalah</p>
      <div class="eq">${tex(String.raw`m_\theta = \frac{${M.NEAR}\ \text{cm}}{f} = \frac{${M.NEAR}}{${M.MAG.f}} = ${M.MAG_INF}`)}</div>
      <p>Geser benda sedikit ke dalam <i>F</i>, ke ${M.MAG_SO_NEAR.toFixed(2)} cm, dan bayangan maya mendekat hingga ${M.NEAR} cm, yang terdekat yang dapat difokuskan mata; pembesarannya naik menjadi 1 + ${M.NEAR}/<i>f</i> = ${M.MAG_NEAR}. Pada gambar, benda bergeser antara ${M.MAG_SO_NEAR.toFixed(2)} dan ${M.MAG.far} cm, dan sinar-sinar putus-putus ditelusuri mundur ke bayangan tegak yang besar antara ${M.NEAR} dan ${f(-M.imageAt(M.MAG.f, M.MAG.far), 0)} cm dari lensa, di sisi benda. Dorong benda keluar ke <i>F</i> dan bayangan itu menjauh ke tak hingga.</p>
      <p>Jarak fokus yang lebih pendek membesarkan lebih banyak, tetapi lensa tunggal yang kuat sangat menyimpangkan bayangan; kaca pembesar praktis berhenti pada sekitar 10×. Lebih dari itu, dua lensa bekerja lebih baik.</p>
    `,
    cam: { target: [ST.magnifier - 6.3, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'magImage', look: {}, scene: 'magnifier',
    fig: "Kaca pembesar",
  },
  {
    kicker: '4.3', title: "Mikroskop majemuk", sub: "dua tahap pembesaran",
    body: `
      <p class="lede"><b>Objektif</b> mikroskop, lensa berfokus pendek, membentuk bayangan nyata, terbalik, dan diperbesar dari spesimen yang diletakkan sedikit di luar titik fokusnya. <b>Okuler</b>, sebuah kaca pembesar, kemudian memperbesar bayangan itu sekali lagi.</p>
      <p>Pada gambar, objektif memiliki <i>f</i> = ${O.fo} cm dan spesimen berada pada ${O.so} cm, sehingga bayangan pertama terbentuk pada</p>
      <div class="eq">${tex(String.raw`s_i = \frac{1}{1/${O.fo} - 1/${O.so}} = ${M.MIC_SI.toFixed(0)}\ \text{cm}, \qquad m_o = -\frac{${M.MIC_SI.toFixed(0)}}{${O.so}} = ${f(M.MIC_MO, 0)}`)}</div>
      <p>Okuler (<i>f</i> = ${O.fe} cm) diletakkan dengan bayangan itu di titik fokusnya, ${M.MIC_X.toFixed(1)} cm dari objektif, sehingga cahaya keluar sejajar dan okuler menambah ${M.NEAR}/${O.fe} = ${M.MIC_ME}×. Totalnya adalah hasil kali, ${f(M.MIC_M, 0)}.</p>
      <p>Pada alat nyata, bayangan pertama berada sejauh <b>panjang tabung</b> standar <i>L</i> di luar titik fokus objektif, sehingga</p>
      <div class="eq">${tex(String.raw`M = -\frac{L}{f_o}\cdot\frac{${M.NEAR}\ \text{cm}}{f_e} = -\frac{${M.LAB.L}}{${M.LAB.fo}}\cdot\frac{${M.NEAR}}{${M.LAB.fe}} = ${f(M.LAB_M, 0).replace('−', '-')}`)}</div>
      <p>untuk tabung ${M.LAB.L * 10} mm, objektif ${M.LAB.fo * 10} mm (bertanda 40×), dan okuler ${M.LAB.fe * 10} mm (10×). Pembesaran lebih dari sekitar 1000× tidak menampakkan detail lagi: difraksi (Bab 6) mengaburkan apa pun yang lebih halus dari kira-kira setengah panjang gelombang cahaya.</p>
    `,
    cam: { target: [ST.microscope + 7.2, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'micRays', look: {}, scene: 'microscope',
    fig: "Mikroskop majemuk",
  },
  {
    kicker: '4.4', title: "Teleskop", sub: "membesarkan sudut",
    body: `
      <p class="lede">Bintang praktis berada di tak hingga: cahayanya tiba sebagai sinar sejajar, miring sebesar sudut bintang θ. Lensa objektif teleskop mengumpulkannya ke satu titik pada bidang fokusnya, sejauh <i>f</i><sub>o</sub> tan θ dari sumbu.</p>
      <p>Okuler berbagi bidang fokus yang sama (panjang tabungnya <i>f</i><sub>o</sub> + <i>f</i><sub>e</sub>), sehingga cahaya keluar darinya sejajar lagi pada sudut baru θ′ dengan tan θ′ = (<i>f</i><sub>o</sub>/<i>f</i><sub>e</sub>) tan θ. Pembesaran sudutnya adalah</p>
      <div class="eq">${tex(String.raw`M = -\frac{f_o}{f_e} = -\frac{${T.fo}}{${T.fe}} = ${f(M.TEL_M, 0).replace('−', '-')}`)}</div>
      <p>Tanda minus: teleskop <b>Kepler</b>, dengan dua lensa konvergen, menampilkan langit terbalik. Pada gambar, bintang bergeser antara ${f(T.lo)}° dan ${f(T.hi)}°, dan cahaya yang keluar berayun antara ${f(M.telOut(T.hi))}° dan ${f(M.telOut(T.lo))}°. Teleskop <b>Galileo</b> memakai okuler divergen yang diletakkan sebelum titik fokus, sehingga pandangannya tegak, seperti pada teropong opera.</p>
      <p>Teleskop bias kecil dengan objektif ${M.SCOPE.fo} mm dan okuler ${M.SCOPE.fe} mm memperbesar ${M.SCOPE_M}×: bulan purnama, selebar sekitar ${M.MOON}°, mengisi ${(M.MOON * M.SCOPE_M).toFixed(0)}° bidang pandang. Namun pembesaran bukan yang terpenting. Tugas teleskop yang lebih besar adalah mengumpulkan cahaya, yang bertambah dengan luas objektifnya, dan menguraikan detail, yang bertambah dengan diameternya (Bab 6).</p>
    `,
    cam: { target: [ST.telescope + 6.8, 0, 0], az: 0, el: 6, dist: 54 }, lit: 'telImage', look: {}, scene: 'telescope',
    fig: "Teleskop bias",
  },
  {
    kicker: '4.5', title: "Bukaan dan aberasi", sub: "bilangan f, dan mengapa satu lensa tidak cukup",
    body: `
      <p class="lede"><b>Diafragma bukaan</b>, yaitu iris lensa kamera atau pupil mata, membatasi berkas sinar yang diterima lensa. Diameternya <i>D</i> menentukan <b>bilangan f</b>:</p>
      <div class="eq">${tex(String.raw`N = \frac{f}{D}`)}</div>
      <p>Cahaya yang mencapai tiap titik bayangan sebanding dengan luas diafragma dibagi luas bayangan, jadi sebanding dengan <i>D</i>²/<i>f</i>², yaitu 1/<i>N</i>². Tingkat bukaan kamera naik dengan faktor √2: ${M.STOPS.map(n => `<i>f</i>/${n}`).join(', ')}. Setiap tingkat mengurangi cahaya setengahnya; dari <i>f</i>/2.8 ke <i>f</i>/4 mengurangi cahaya dengan faktor (4/2.8)² = ${M.lightRatio(2.8, 4).toFixed(2)}. Bukaan yang lebih kecil juga memberi kedalaman medan yang lebih besar, karena kerucut cahayanya lebih sempit.</p>
      <p>Lensa nyata memiliki <b>aberasi</b>. Sinar tepinya terfokus lebih dekat daripada sinar tengahnya (aberasi bola, seperti pada cermin di Bab 2), dan ia menguraikan cahaya. Satu lensa dari kaca flinta seperti di Bab 1, dengan <i>f</i> = ${M.AP.f} cm pada cahaya kuning, memfokuskan cahaya biru pada</p>
      <div class="eq">${tex(String.raw`f_F = f_d\,\frac{n_d - 1}{n_F - 1} = ${M.F_BLUE.toFixed(2)}\ \text{cm}`)}</div>
      <p>dan merah pada ${M.F_RED.toFixed(2)} cm, terpisah ${(M.LCA * 10).toFixed(1)} mm: <b>aberasi kromatik</b>, pinggiran berwarna di sekeliling setiap tepi. Pada gambar, diafragma membuka dan menutup; fokus berwarna tetap di tempatnya tetapi keburaman di antaranya membesar bersama <i>D</i>. Obatnya adalah <b>doublet akromatik</b>, lensa konvergen dari kaca kron yang direkatkan pada lensa divergen kaca flinta yang lebih lemah, sehingga dispersinya saling meniadakan pada dua panjang gelombang. Chester Moor Hall membuat yang pertama pada 1730-an; John Dollond mematenkannya pada 1758.</p>
    `,
    cam: { target: [ST.aperture + 6, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'stop', look: {}, scene: 'aperture',
    fig: "Diafragma bukaan dan aberasi kromatik",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`, deg = x => `${f(x, 2)}°`;
const fx = (s, k, fn) => fn(M.T(s, k));
export const PLATES = {
  globe: { text: `Mata, digambar sebagai mata tereduksi: satu lensa dengan retina ${M.RETINA} cm di belakangnya.`, facts: () => [["lensa ke retina", cm(M.RETINA)]] },
  retina: { text: "Retina, lapisan peka cahaya di belakang mata. Bayangan harus jatuh di sana agar tajam.", facts: () => [["jarak bayangan", cm(M.RETINA)]] },
  eyeLens: { text: "Daya fokus mata, kornea dan lensa bersama-sama. Ototnya membuat lensa lebih cembung untuk menambah daya bagi benda dekat.", facts: s => fx(s, 'eye', c => { const V = M.eyeV(c); return [['object', Number.isFinite(M.eyeS(V)) ? cm(M.eyeS(V)) : "jauh sekali"], ['power', `${(M.P_RELAXED + V).toFixed(1)} D`]]; }) },
  eyeRays: { text: "Sinar-sinar dari sebuah titik tepat di depan. Makin dekat titiknya, makin menyebar sinar saat tiba, dan makin besar lensa harus membiaskannya.", facts: s => fx(s, 'eye', c => [["penyebaran (vergensi)", `${M.eyeV(c).toFixed(2)} D`]]) },
  magLens: { text: `Kaca pembesar, f = +${M.MAG.f} cm.`, facts: () => [['f', cm(M.MAG.f)], ["bayangan di ∞", `${M.MAG_INF}×`], ["bayangan pada 25 cm", `${M.MAG_NEAR}×`]] },
  magObject: { text: `Benda setinggi ${M.MAG.h} cm, bergeser antara F dan ${M.MAG_SO_NEAR.toFixed(2)} cm.`, facts: s => fx(s, 'magnifier', c => [["<i>s</i><sub>o</sub>", cm(M.magSo(c))]]) },
  magImage: { text: "Bayangan maya: tegak, diperbesar, dan cukup jauh sehingga mata dapat memfokuskannya.", facts: s => fx(s, 'magnifier', c => { const so = M.magSo(c), si = M.imageAt(M.MAG.f, so); return [["<i>s</i><sub>i</sub>", Math.abs(si) > 1e4 ? '∞' : cm(si)], ["pembesaran sudut", `${(M.NEAR / M.MAG.f + (Math.abs(si) > 1e4 ? 0 : M.NEAR / Math.abs(si))).toFixed(2)}×`]]; }) },
  magRays: { text: "Dua sinar dari ujung benda: satu sejajar sumbu, keluar melalui F yang jauh; satu melalui pusat, lurus terus. Jika ditelusuri mundur, keduanya bertemu di bayangan maya.", facts: () => [] },
  objective: { text: `Objektif, f = ${O.fo} cm. Ia membentuk bayangan nyata, terbalik, dan diperbesar dari spesimen.`, facts: () => [["<i>f</i><sub>o</sub>", cm(O.fo)], ["<i>m</i><sub>o</sub>", f(M.MIC_MO, 0)]] },
  eyepiece: { text: `Okuler, f = ${O.fe} cm, berjarak ${M.MIC_X.toFixed(1)} cm dari objektif: kaca pembesar untuk bayangan pertama.`, facts: () => [["<i>f</i><sub>e</sub>", cm(O.fe)], ["<i>m</i><sub>e</sub>", `${M.MIC_ME}×`]] },
  specimen: { text: `Spesimen, ${O.so} cm di depan objektif, sedikit di luar titik fokusnya.`, facts: () => [["<i>s</i><sub>o</sub>", cm(O.so)]] },
  micImage: { text: "Bayangan pertama yang nyata, di titik fokus okuler.", facts: () => [['at', cm(M.MIC_SI)], ['size', `${Math.abs(M.MIC_MO)}× spesimen, terbalik`]] },
  micRays: { text: "Tiga sinar dari puncak spesimen. Mereka berpotongan di bayangan pertama dan keluar dari okuler sejajar, untuk mata yang rileks.", facts: () => [['total', `${f(M.MIC_M, 0)}×`]] },
  telObjective: { text: `Objektif, f = ${T.fo} cm.`, facts: () => [["<i>f</i><sub>o</sub>", cm(T.fo)]] },
  telEyepiece: { text: `Okuler, f = ${T.fe} cm, ${T.fo + T.fe} cm di belakang objektif.`, facts: () => [["<i>f</i><sub>e</sub>", cm(T.fe)], ['M', f(M.TEL_M, 0)]] },
  telImage: { text: "Bayangan bintang, sebuah titik pada bidang fokus yang dipakai bersama kedua lensa.", facts: s => fx(s, 'telescope', c => [['height', cm(T.fo * Math.tan(M.telA(c) * Math.PI / 180))]]) },
  telIn: { text: "Cahaya sejajar dari bintang jauh, tiba pada sudut kecil.", facts: s => fx(s, 'telescope', c => [['θ', deg(M.telA(c))]]) },
  telOut: { text: "Cahaya yang keluar dari okuler, sejajar lagi pada sudut yang lebih besar di sisi lain sumbu: pandangannya terbalik.", facts: s => fx(s, 'telescope', c => [['θ′', deg(-M.telOut(M.telA(c)))], ["tan θ′ / tan θ", f(M.TEL_M, 0)]]) },
  apLens: { text: `Satu lensa dari kaca flinta padat, f = ${M.AP.f} cm pada cahaya kuning.`, facts: () => [["f (biru)", cm(M.F_BLUE)], ["f (merah)", cm(M.F_RED)]] },
  stop: { text: "Diafragma bukaan. Membukanya sampai diameter D memasukkan cahaya sebanding dengan D², jadi sebanding dengan 1/N².", facts: s => fx(s, 'aperture', c => { const D = M.apD(c); return [['D', cm(D)], ['N', `f/${M.fNumber(D).toFixed(1)}`]]; }) },
  apRed: { text: "Cahaya merah. Kaca membiaskannya paling kecil, sehingga terfokus paling jauh.", facts: () => [['focus', cm(M.F_RED)]] },
  apBlue: { text: "Cahaya biru. Kaca membiaskannya paling besar, sehingga terfokus paling dekat.", facts: () => [['focus', cm(M.F_BLUE)], ["merah − biru", cm(M.LCA)]] },
};

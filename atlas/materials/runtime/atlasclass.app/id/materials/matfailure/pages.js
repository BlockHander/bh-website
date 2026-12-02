// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const r0 = x => f(x, 0);
const S = M.SCH, G = M.GRIF, K = M.KX, CH = M.CHARPY, FT = M.FAT;
const hp100 = M.hallPetch(M.HP_D[0]), hp10 = M.hallPetch(M.HP_D[1]);
const steelKnee = M.lifeAt(M.SN.steel.limit, 'steel');

export const PAGES = [
  {
    kicker: "Bab 4", title: "Penguatan dan kegagalan", sub: "slip, patah, kelelahan, dan rangkak",
    body: `
      <p class="lede">Retakan sepanjang satu milimeter dapat meruntuhkan pelat yang dirancang untuk beban berkali-kali lipat dari yang ia tanggung. Mengapa?</p>
      <p>Garis-garis gaya mengalir melalui pelat yang dibebani seperti air melalui saluran. Retakan adalah celah yang tidak dapat mereka seberangi, sehingga mereka berdesakan di ujung-ujungnya (merah), dan tegangan di sana melonjak jauh di atas tegangan yang ditanggung pelat secara keseluruhan. Gambar menarik sebuah pelat yang memiliki retakan tajam.</p>
      <p>Bab ini terdiri atas dua bagian. Bagian pertama membahas bagaimana logam berdeformasi plastis melalui slip, dan cara insinyur membuat slip lebih sulit: butir yang lebih kecil, pemaduan, pengerjaan dingin, dan bagaimana panas membatalkan pengerjaan dingin. Bagian kedua membahas bagaimana material patah: patahan dan tegangan pada retakan, ketangguhan patah, uji impak dan transisi liat ke getas, kelelahan akibat beban berulang, dan rangkak pada suhu tinggi.</p>`,
    cam: { target: [SC.crack, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'flow', look: {}, scene: 'crack',
    fig: "Garis gaya di sekitar retakan",
  },
  {
    kicker: '4.1', title: "Sistem slip", sub: "bidang dan arah tempat dislokasi bergerak",
    body: `
      <p class="lede">Logam berdeformasi plastis melalui <b>slip</b>: seluruh bidang atom bergeser di atas satu sama lain, satu dislokasi demi satu dislokasi (Bab 2). Gambar menarik sebuah kristal tunggal dan irisan-irisannya meluncur sepanjang bidang yang miring.</p>
      <p>Slip tidak terjadi pada sembarang bidang. Slip lebih suka terjadi pada bidang yang paling rapat atomnya, dan di dalamnya pada arah yang paling rapat, tempat atom hanya perlu melangkah paling pendek. Sebuah bidang beserta satu arah di dalamnya disebut <b>sistem slip</b>.</p>
      <table class="data"><tr><th>struktur</th><th>contoh</th><th>bidang</th><th>arah</th><th>sistem</th></tr>
        ${M.SLIP.map(([s, ex, p, d, n]) => `<tr><td>${s}</td><td>${ex}</td><td>${p}</td><td>${d}</td><td>${n}</td></tr>`).join('')}</table>
      <p>Logam FCC dan BCC memiliki 12 sistem slip atau lebih (BCC juga bergeser pada bidang lain), sehingga butir dengan orientasi hampir apa pun punya satu sistem yang siap bergeser: logam ini umumnya liat. Logam HCP bergeser dengan mudah hanya pada bidang basal, dengan 3 sistem, dan cenderung lebih getas.</p>`,
    cam: { target: [SC.slip, 0, 0], az: 18, el: 10, dist: 30 }, lit: 'slipband', look: {}, scene: 'slip',
    fig: "Kristal tunggal yang mengalami slip",
  },
  {
    kicker: '4.2', title: "Tegangan geser terurai", sub: "hanya bagian beban sepanjang sistem slip yang mendorong",
    body: `
      <p class="lede">Dislokasi bergerak akibat geseran, tetapi uji tarik menarik lurus sepanjang batang. Bagian tarikan itu yang bekerja sebagai geseran pada sebuah sistem slip disebut <b>tegangan geser terurai</b>:</p>
      <div class="eq">${tex(String.raw`\tau_R = \sigma\cos\varphi\cos\lambda`)}</div>
      <p>φ adalah sudut antara beban dan normal bidang slip (merah), λ sudut antara beban dan arah slip (biru). Hasil kali cos φ cos λ adalah <b>faktor Schmid</b>; nilai terbesarnya yang mungkin adalah ${f(M.SCHMID_MAX, 1)}, pada φ = λ = 45°. Slip dimulai ketika τ<sub><i>R</i></sub> pada suatu sistem mencapai <b>tegangan geser terurai kritis</b> τ<sub>crss</sub>, sebuah sifat logam.</p>
      <p><b>Contoh.</b> Sebuah kristal besi BCC ditarik sepanjang [010] dengan σ = ${S.sigma} MPa. Slip terjadi pada bidang (110) dalam arah [1̄11], dan τ<sub>crss</sub> = ${S.crss} MPa.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\cos\varphi &= \frac{(0,1,0)\cdot(1,1,0)}{1\cdot\sqrt2} = ${f(M.COS_PHI, 3)}\quad(\varphi = ${r0(M.PHI)}^\circ)\\ \cos\lambda &= \frac{(0,1,0)\cdot(-1,1,1)}{1\cdot\sqrt3} = ${f(M.COS_LAM, 3)}\quad(\lambda = ${f(M.LAM, 1)}^\circ)\\ \tau_R &= (${S.sigma})(${f(M.COS_PHI, 3)})(${f(M.COS_LAM, 3)}) = ${f(M.TAU_R, 1)}\ \text{MPa}\end{aligned}`)}</div>
      <p>Nilai itu di bawah τ<sub>crss</sub>, sehingga beban ini tidak membuat kristal tergelincir. Slip dimulai ketika σ mencapai τ<sub>crss</sub>/(cos φ cos λ) = ${f(M.SIGMA_Y, 1)} MPa, yaitu kekuatan luluh kristal ini.</p>`,
    cam: { target: [SC.slip + 0.6, 0.4, 0], az: 0, el: 6, dist: 27 }, lit: 'angles', look: { angles: 1 }, scene: 'slip',
    fig: "Sudut Schmid φ dan λ",
  },
  {
    kicker: '4.3', title: "Penguatan melalui ukuran butir", sub: "batas butir menahan dislokasi",
    body: `
      <p class="lede">Aturan insinyur untuk membuat logam lebih kuat: buat dislokasi lebih sulit bergerak. Cara pertama adalah butir yang lebih kecil.</p>
      <p>Dislokasi yang mencapai batas butir bertemu kristal yang berputar ke arah lain: bidang slipnya tidak berlanjut menyeberang. Dislokasi menumpuk di batas itu, dan semakin banyak batas per volume, semakin tinggi tegangan yang dibutuhkan agar aliran plastis terus berlangsung. Banyak logam mengikuti <b>persamaan Hall–Petch</b>:</p>
      <div class="eq">${tex(String.raw`\sigma_y = \sigma_0 + k_y\,d^{-1/2}`)}</div>
      <p><i>d</i> adalah diameter butir rata-rata, dan σ<sub>0</sub>, <i>k<sub>y</sub></i> adalah konstanta logam. Untuk kuningan hipotetis dengan σ<sub>0</sub> = ${M.HP.s0} MPa dan <i>k<sub>y</sub></i> = ${M.HP.ky} MPa·m<sup>½</sup>, memperhalus butir dari ${M.HP_D[0] * 1e6} µm menjadi ${M.HP_D[1] * 1e6} µm menaikkan kekuatan luluh dari ${r0(hp100)} menjadi ${r0(hp10)} MPa (titik biru).</p>
      <p>Berbeda dengan kebanyakan metode penguatan lain, penghalusan butir sering kali juga meningkatkan ketangguhan. Penghalusan dilakukan dengan mengendalikan kecepatan pembekuan dan dengan deformasi plastis yang diikuti perlakuan panas (4.5).</p>`,
    cam: { target: [SC.hp, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'hpline', look: {}, scene: 'hp',
    fig: "Kekuatan luluh terhadap ukuran butir",
  },
  {
    kicker: '4.4', title: "Penguatan larutan padat dan pengerasan regangan", sub: "pemaduan, dan pengerjaan dingin",
    body: `
      <p class="lede">Dua cara lagi untuk menghalangi dislokasi: letakkan atom asing di jalurnya, atau penuhi logam dengan begitu banyak dislokasi sehingga mereka saling menghalangi.</p>
      <p><b>Penguatan larutan padat.</b> Atom terlarut yang ukurannya berbeda meregangkan kisi di sekitarnya (Bab 2). Medan regangan dislokasi berpasangan dengan medan regangan atom terlarut sehingga energinya turun, jadi atom terlarut berkumpul di dislokasi dan menahannya. Logam murni hampir selalu lebih lunak daripada paduannya: menambahkan nikel pada tembaga menaikkan kekuatan luluh dan kekuatan tariknya.</p>
      <p><b>Pengerasan regangan</b> (pengerjaan dingin) adalah penguatan yang ditunjukkan uji tarik: deformasi plastis pada suhu jauh di bawah titik leleh. Deformasi memperbanyak dislokasi, dari sekitar 10<sup>${Math.log10(M.RHO.annealed)}</sup> mm garis dislokasi per mm<sup>3</sup> pada logam yang dianil hingga sekitar 10<sup>${Math.log10(M.RHO.worked)}</sup> pada logam yang dikerjakan berat, dan dislokasi itu saling kusut (merah, setelah rol). Seberapa banyak pengerjaan dingin diukur dari perubahan luas penampang:</p>
      <div class="eq">${tex(String.raw`\%\text{CW} = \frac{A_0 - A_d}{A_0}\times100`)}</div>
      <p><b>Contoh.</b> Sebuah batang tembaga selebar ${M.CW.d0} mm ditarik menjadi ${M.CW.dd} mm. Untuk penampang bulat, luas sebanding dengan kuadrat diameter:</p>
      <div class="eq">${tex(String.raw`\%\text{CW} = \frac{${M.CW.d0}^2 - ${M.CW.dd}^2}{${M.CW.d0}^2}\times100 = ${f(M.CW_PCT, 1)}\%`)}</div>
      <p>Pengerjaan dingin menambah kekuatan dan kekerasan dengan mengorbankan keuletan.</p>`,
    cam: { target: [SC.cold, 0, 0], az: 18, el: 16, dist: 34 }, lit: 'disloc', look: {}, scene: 'cold',
    fig: "Pengerolan dingin memperbanyak dislokasi",
  },
  {
    kicker: '4.5', title: "Pemulihan, rekristalisasi, dan pertumbuhan butir", sub: "panas membatalkan pengerjaan dingin",
    body: `
      <p class="lede">Panaskan logam yang telah dikerjakan dingin, dan energi regangan yang tersimpan di dalamnya dilepaskan dalam tiga tahap.</p>
      <p><b>Pemulihan.</b> Atom berdifusi lebih mudah, dislokasi menyusun diri menjadi susunan berenergi lebih rendah, dan sebagian tegangan dalam mengendur. Butirnya tampak sama; konduktivitas listrik dan kalor kembali.</p>
      <p><b>Rekristalisasi.</b> Butir baru yang bebas regangan berintikan di dalam butir yang terdeformasi (merah pada gambar) dan tumbuh sampai menggantikannya. Kekuatan dan kekerasan turun kembali mendekati nilai logam yang dianil dan keuletan pulih. <b>Suhu rekristalisasi</b> adalah suhu saat proses ini selesai dalam sekitar satu jam, biasanya sepertiga hingga setengah titik leleh dalam kelvin (sekitar 0.3 untuk logam murni, hingga 0.7 untuk beberapa paduan):</p>
      <table class="data"><tr><th>logam</th><th><i>T<sub>R</sub></i> (°C)</th><th><i>T<sub>m</sub></i> (°C)</th></tr>
        ${M.TRX.map(([n, tr, tm]) => `<tr><td>${n}</td><td>${tr < 0 ? '−' + -tr : tr}</td><td>${tm}</td></tr>`).join('')}</table>
      <p>Timbal berekristalisasi di bawah suhu ruang, sehingga sama sekali tidak dapat dikerjakan dingin pada suhu ruang. Mendeformasi di atas <i>T<sub>R</sub></i> disebut <b>pengerjaan panas</b>: logam tetap lunak dan liat sepanjang proses.</p>
      <p><b>Pertumbuhan butir.</b> Jika ditahan panas lebih lama, butir besar tumbuh dengan mengorbankan butir kecil, untuk mengurangi total luas batas butir. Butir yang lebih besar berarti logam yang lebih lemah (4.3), sehingga waktu anil dikendalikan.</p>`,
    cam: { target: [SC.anneal, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'newgrains', look: {}, scene: 'anneal',
    fig: "Butir baru menggantikan butir yang dikerjakan",
  },
  {
    kicker: '4.6', title: "Rekahan", sub: "liat dan getas, dan tegangan pada retakan",
    body: `
      <p class="lede"><b>Patahan</b> adalah terpisahnya benda menjadi beberapa bagian akibat tegangan. Ada dua jenis: <b>liat</b>, dengan deformasi plastis besar dan retakan yang tumbuh lambat, dan <b>getas</b>, dengan deformasi kecil dan retakan yang merambat cepat.</p>
      <p>Patah liat memberi peringatan, dan menyerap energi jauh lebih banyak. Logam liat mengalami penyempitan (necking), rongga-rongga kecil terbuka di dalam leher itu lalu menyatu menjadi retakan, dan cincin logam terakhir tergeser pada sekitar 45°: patahan <b>cawan-dan-kerucut</b>. Patah getas menembus butir (transgranular, sepanjang bidang belah) atau menyusuri batas butir (intergranular), dengan permukaan yang rata.</p>
      <p>Kekuatan patah material getas yang terukur jauh di bawah yang seharusnya diizinkan ikatan atom, karena setiap material nyata memiliki cacat kecil. Pada ujung retakan elips dengan panjang <i>a</i> (retakan permukaan, atau setengah retakan dalam) dan jari-jari ujung ρ<sub><i>t</i></sub>, tegangan naik menjadi</p>
      <div class="eq">${tex(String.raw`\sigma_m = 2\sigma_0\left(\frac{a}{\rho_t}\right)^{1/2}`)}</div>
      <p>dengan σ<sub>0</sub> adalah tegangan yang diberikan. Untuk retakan permukaan hipotetis sedalam ${G.a} mm dengan jari-jari ujung ${G.rho * 1000} µm di bawah ${G.s0} MPa, <b>faktor konsentrasi tegangan</b> adalah <i>K<sub>t</sub></i> = σ<sub><i>m</i></sub>/σ<sub>0</sub> = ${r0(M.KT)}: ujungnya merasakan ${r0(M.SIGMA_TIP)} MPa. Pada logam liat, ujung retakan luluh dan menumpul, sehingga konsentrasinya turun; pada material getas hal itu tidak terjadi.</p>`,
    cam: { target: [SC.crack, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'tips', look: {}, scene: 'crack',
    fig: "Tegangan terkonsentrasi di ujung-ujung retakan",
  },
  {
    kicker: '4.7', title: "Ketangguhan patah", sub: "seberapa besar retakan yang dapat ditoleransi material",
    body: `
      <p class="lede">Setiap struktur punya retakan. Pertanyaannya, apakah retakan yang ada akan tumbuh. <b>Ketangguhan patah</b> menjawabnya.</p>
      <p>Retakan tumbuh ketika tegangan di dekat ujungnya melewati tingkat kritis, yang memberikan kombinasi kritis antara tegangan dan panjang retakan:</p>
      <div class="eq">${tex(String.raw`K_c = Y\sigma_c\sqrt{\pi a}`)}</div>
      <p><i>Y</i> adalah bilangan mendekati 1 yang bergantung pada geometri retakan dan komponen. Untuk pelat yang cukup tebal sehingga material di ujung retakan tidak dapat menyusut ke samping (<b>regangan bidang</b>), <i>K<sub>c</sub></i> mencapai nilai terendah, yaitu <b>ketangguhan patah regangan bidang</b> <i>K</i><sub>Ic</sub>, sebuah sifat material:</p>
      <table class="data"><tr><th>material</th><th><i>K</i><sub>Ic</sub> (MPa√m)</th></tr>
        ${M.KIC.map(([n, k]) => `<tr><td>${n}</td><td>${k}</td></tr>`).join('')}</table>
      <p><b>Contoh.</b> Sebuah pelat lebar dari paduan aluminium hipotetis dengan <i>K</i><sub>Ic</sub> = ${K.Kic} MPa√m dan σ<sub><i>y</i></sub> = ${K.sy} MPa dirancang untuk menanggung ${r0(K.frac * 100)}% dari kekuatan luluhnya, yaitu ${f(K.s, 1)} MPa, dengan <i>Y</i> = ${K.Y}. Retakan permukaan terpanjang yang masih ditoleransi:</p>
      <div class="eq">${tex(String.raw`a_c = \frac{1}{\pi}\left(\frac{K_{Ic}}{Y\sigma}\right)^2 = \frac{1}{\pi}\left(\frac{${K.Kic}}{${f(K.s, 1)}}\right)^2 = ${f(M.KX_A * 1000, 1)}\ \text{mm}`)}</div>
      <p>Pada grafik, retakan di sebelah kiri <i>a<sub>c</sub></i> aman pada tegangan rancangan (biru); yang lebih panjang akan tumbuh. Inspeksi harus menemukan setiap retakan yang lebih pendek dari itu.</p>`,
    cam: { target: [SC.kic, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'critical', look: {}, scene: 'kic',
    fig: "Panjang retakan kritis",
  },
  {
    kicker: '4.8', title: "Uji impak", sub: "uji Charpy dan transisi liat ke getas",
    body: `
      <p class="lede">Sebagian baja yang melengkung dalam uji tarik justru pecah berkeping-keping ketika dipukul pada hari yang dingin. Uji impak dapat mengungkapkannya.</p>
      <p>Pada <b>uji Charpy</b>, sebuah bandul berat dilepas dari ketinggian <i>h</i><sub>0</sub>, berayun turun, dan mematahkan batang bertakik di dasar lintasannya. Energi yang diserap batang sama dengan energi yang hilang dari bandul: bandul hanya naik sampai <i>h<sub>f</sub></i>.</p>
      <div class="eq">${tex(String.raw`E = mg(h_0 - h_f)`)}</div>
      <p>Untuk palu hipotetis ${CH.m} kg yang dijatuhkan dari ${CH.h0} m dan naik hingga ${M.CH_HF} m setelah mematahkan batang, <i>E</i> = (${CH.m})(${CH.g})(${f(CH.h0 - M.CH_HF, 1)}) = ${r0(M.CH_E)} J.</p>
      <p>Mengulang uji pada banyak suhu menghasilkan kurva di sebelah kanan. Logam BCC, termasuk baja berkekuatan rendah, menunjukkan <b>transisi liat ke getas</b>: tangguh di atas rentang suhu tertentu, getas di bawahnya. Logam FCC seperti aluminium dan paduan tembaga tetap liat dan tidak menunjukkan transisi. Kapal baja las patah menjadi dua di air dingin pada Perang Dunia II karena bajanya berada di bawah suhu transisinya. Struktur harus bekerja di atas suhu itu.</p>`,
    cam: { target: [SC.charpy + 1.2, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'dbtt', look: {}, scene: 'charpy',
    fig: "Bandul Charpy dan kurva transisi",
  },
  {
    kicker: '4.9', title: "Kelelahan", sub: "kegagalan akibat beban berulang",
    body: `
      <p class="lede">Tekuk klip kertas bolak-balik dan ia patah pada beban yang sebenarnya mudah ditanggungnya sekali saja. Itulah <b>kelelahan</b> (fatigue), penyebab sekitar 90% kegagalan logam, sering kali tanpa peringatan.</p>
      <p>Tegangan yang berfluktuasi dijelaskan dengan nilai maksimum dan minimumnya, yang darinya diperoleh <b>tegangan rata-rata</b>, <b>rentang</b>, <b>amplitudo</b>, dan <b>rasio tegangan</b>:</p>
      <div class="eq">${tex(String.raw`\sigma_m = \frac{\sigma_{max} + \sigma_{min}}{2},\quad \sigma_r = \sigma_{max} - \sigma_{min},\quad \sigma_a = \frac{\sigma_r}{2},\quad R = \frac{\sigma_{min}}{\sigma_{max}}`)}</div>
      <p>Untuk siklus hipotetis pada gambar, σ<sub><i>max</i></sub> = ${FT.smax} MPa dan σ<sub><i>min</i></sub> = ${FT.smin < 0 ? '−' + -FT.smin : FT.smin} MPa: σ<sub><i>m</i></sub> = ${FT.sm} MPa, σ<sub><i>r</i></sub> = ${FT.sr} MPa, σ<sub><i>a</i></sub> = ${FT.sa} MPa, <i>R</i> = ${f(FT.R, 1)}.</p>
      <p>Uji pada banyak amplitudo menghasilkan <b>kurva S–N</b>: amplitudo tegangan terhadap jumlah siklus sampai gagal, pada skala logaritmik. Baja dan titanium mendatar pada <b>batas kelelahan</b> (di sini ${M.SN.steel.limit} MPa, dicapai sekitar ${f(steelKnee / 1e6, 1)} juta siklus): di bawahnya mereka tidak pernah gagal akibat kelelahan. Paduan aluminium dan tembaga tidak memilikinya, sehingga dinyatakan dengan <b>kekuatan lelah</b> pada umur tertentu, di sini ${r0(M.AL_S)} MPa pada 10<sup>8</sup> siklus. (Kedua kurva bersifat hipotetis.)</p>
      <p>Retakan lelah dimulai dari cacat permukaan atau pemusat tegangan, tumbuh sedikit pada setiap siklus dan meninggalkan tanda pantai dan striasi, lalu penampang yang tersisa patah dengan cepat. Permukaan halus, sudut membulat, dan tegangan tekan pada permukaan (shot peening) semuanya memperpanjang umur lelah.</p>`,
    cam: { target: [SC.fatigue - 1.2, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'snsteel', look: {}, scene: 'fatigue',
    fig: "Siklus tegangan dan dua kurva S–N",
  },
  {
    kicker: '4.10', title: "Rangkak", sub: "meregang perlahan di bawah beban tetap saat panas",
    body: `
      <p class="lede">Bilah turbin, pipa uap, dan komponen boiler menanggung beban tetap pada suhu tinggi, dan perlahan memanjang. Deformasi yang bergantung waktu itu disebut <b>rangkak</b> (creep). Untuk logam, rangkak berpengaruh di atas sekitar 0.4 titik leleh dalam kelvin.</p>
      <p>Tahan batang panas di bawah beban konstan dan plot regangannya terhadap waktu: itulah <b>kurva rangkak</b>. Setelah peregangan elastis seketika, datang tiga tahap:</p>
      <p>Rangkak <b>primer</b>: lajunya menurun, karena pengerasan regangan lebih cepat daripada pemulihan. Rangkak <b>sekunder</b> (keadaan tunak): pengerasan dan pemulihan seimbang sehingga lajunya konstan; ini tahap terpanjang dan kemiringannya, yaitu <b>laju rangkak tunak</b>, adalah angka rancangan utama untuk komponen berumur panjang. Rangkak <b>tersier</b>: lajunya naik ketika rongga terbuka, batas butir terpisah, atau batang menyempit, berakhir dengan <b>putus</b>.</p>
      <p>Untuk paduan hipotetis pada gambar, laju tunaknya ${f(M.CREEP.rate * 1e4, 1)} × 10<sup>−4</sup> per jam, dan ia putus setelah sekitar ${r0(M.CREEP_TF)} jam. Menaikkan tegangan atau suhu menaikkan laju tunak dan memperpendek umur sampai putus. Paduan tahan rangkak menggunakan titik leleh tinggi, larutan padat, endapan halus, dan butir besar atau kristal tunggal (lebih sedikit batas butir yang dapat bergeser).</p>`,
    cam: { target: [SC.creep - 0.3, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'creepcurve', look: {}, scene: 'creep',
    fig: "Uji rangkak dan kurvanya",
  },
];

export const PLATES = {
  plate: { text: "Sebuah pelat ditarik dari kedua ujungnya. Jauh dari retakan, tegangannya adalah beban dibagi luas.", facts: () => [["tegangan yang diberikan", 'σ₀']] },
  crackline: { text: "Retakan dalam yang tajam melintang terhadap beban, sepanjang 2a. Ujung-ujungnya adalah tempat tegangan terkumpul.", facts: () => [['length', '2a'], ["jari-jari ujung", 'ρ_t']] },
  flow: { text: "Garis gaya yang tadinya melewati retakan harus mengitarinya, berdesakan di ujung-ujungnya.", facts: () => [["K_t (4.6)", r0(M.KT)]] },
  far: { text: "Garis gaya yang jauh dari retakan, berjarak merata: tegangan di sana hanyalah tegangan yang diberikan.", facts: () => [['stress', 'σ₀']] },
  load: { text: "Beban tarik pada pelat.", facts: s => [['now', `${f(0.5 + 0.5 * M.sweep(M.U(s, 'crack'), 0, 1), 2)} × beban penuh`]] },
  tips: { text: "Ujung-ujung retakan, tempat tegangan paling tinggi. Untuk retakan pada 4.6 nilainya 2(a/ρ_t)^½ kali tegangan yang diberikan.", facts: () => [['a', `${G.a} mm`], ['ρ_t', `${G.rho * 1000} µm`], ["σ_m pada σ₀ = " + G.s0 + ' MPa', `${r0(M.SIGMA_TIP)} MPa`]] },
  crystal: { text: "Kristal tunggal ditarik sepanjang sumbunya. Ia berdeformasi karena irisan-irisannya meluncur di atas satu sama lain pada satu set bidang slip.", facts: s => [['slip', `${f(M.slipAt(M.U(s, 'slip')), 2)} dari penuh`]] },
  slipband: { text: "Arah slip: setiap irisan bergerak ke arah ini sepanjang bidang slipnya, dalam arah rapat.", facts: () => [['FCC', '{111}⟨110⟩'], ['BCC', '{110}⟨111⟩'], ['HCP', '{0001}⟨112̄0⟩']] },
  tension: { text: "Beban tarik sepanjang sumbu kristal.", facts: () => [["σ (4.2)", `${S.sigma} MPa`]] },
  angles: { text: "Sumbu beban (hitam), normal bidang slip (merah) pada φ terhadapnya, dan arah slip (biru) pada λ.", facts: () => [['φ', `${r0(M.PHI)}°`], ['λ', `${f(M.LAM, 1)}°`], ["Faktor Schmid", f(M.SCHMID, 3)], ['τ_R', `${f(M.TAU_R, 1)} MPa`]] },
  hpline: { text: "Garis Hall–Petch untuk kuningan hipotetis: kekuatan luluh naik seiring akar kuadrat terbalik ukuran butir.", facts: s => { const x = M.hpDinv(M.U(s, 'hp')); return [['σ₀', `${M.HP.s0} MPa`], ['k_y', `${M.HP.ky} MPa·m^½`], ["d sekarang", `${r0(1e6 / x ** 2)} µm`], ["σ_y sekarang", `${r0(M.HP.s0 + M.HP.ky * x)} MPa`]]; } },
  hpmark: { text: "Dua ukuran butir dari kuningan yang sama.", facts: () => [["100 µm", `${r0(hp100)} MPa`], ["10 µm", `${r0(hp10)} MPa`]] },
  rolls: { text: "Dua rol menekan lempengan menjadi lebih tipis pada suhu ruang: pengerolan dingin.", facts: () => [] },
  slab: { text: "Lempengan sebelum dan sesudah rol. Volumenya tetap sama, jadi ia bertambah panjang saat menipis.", facts: () => [["%CW pada contoh batang", `${f(M.CW_PCT, 1)}%`]] },
  disloc: { text: "Dislokasi, sedikit pada logam yang dianil dan banyak setelah pengerolan. Mereka saling menghalangi, sehingga logam yang dikerjakan lebih sulit dideformasi lagi.", facts: () => [['annealed', "~10⁵ mm/mm³"], ["dikerjakan berat", "~10¹⁰ mm/mm³"]] },
  worked: { text: "Butir yang dikerjakan dingin, pipih oleh pengerolan dan penuh dislokasi.", facts: () => [] },
  newgrains: { text: "Butir baru yang bebas regangan berintikan di dalam logam yang dikerjakan dan tumbuh sampai menggantikannya. Jika ditahan lebih lama, butir itu membesar.", facts: s => { const a = M.annealAt(M.U(s, 'anneal')); return [['stage', a.grow > 0.05 ? "pertumbuhan butir" : a.recrys > 0.98 ? 'recrystallized' : a.recrys > 0.02 ? 'recrystallizing' : 'cold-worked']]; } },
  kcurve: { text: "Tegangan saat retakan dengan tiap panjang tumbuh, untuk pelat hipotetis pada 4.7.", facts: s => { const a = M.kicA(M.U(s, 'kic')); return [['K_Ic', `${K.Kic} MPa√m`], ["a sekarang", `${f(a * 1000, 1)} mm`], ["σ_c sekarang", `${r0(M.sigmaC(K.Kic, K.Y, a))} MPa`]]; } },
  design: { text: "Tegangan rancangan, sebagian dari kekuatan luluh.", facts: () => [['σ_y', `${K.sy} MPa`], ['σ', `${f(K.s, 1)} MPa`]] },
  critical: { text: "Panjang retakan kritis: pada tegangan rancangan, retakan sepanjang ini tumbuh.", facts: () => [['a_c', `${f(M.KX_A * 1000, 1)} mm`]] },
  pendulum: { text: "Bandul: dilepas dari h₀, ia mematahkan spesimen lalu berayun naik sampai h_f. Energi yang hilang digunakan untuk mematahkannya.", facts: () => [['m', `${CH.m} kg`], ['h₀', `${CH.h0} m`], ['h_f', `${M.CH_HF} m`], ['E', `${r0(M.CH_E)} J`]] },
  specimen: { text: "Batang persegi dengan takik-V, diletakkan pada dua penumpu dan dipukul pada sisi yang berlawanan dengan takik.", facts: () => [] },
  dbtt: { text: "Energi impak terhadap suhu untuk baja BCC hipotetis: tinggi dan liat saat hangat, rendah dan getas saat dingin.", facts: s => { const tc = M.sweep(M.U(s, 'charpy'), -90, 90); return [["T sekarang", `${r0(tc)} °C`], ['energy', `${r0(M.dbtt(tc))} J`]]; } },
  fcc: { text: "Paduan aluminium FCC hipotetis: menyerap energi sedang pada setiap suhu, tanpa transisi.", facts: () => [] },
  snsteel: { text: "Amplitudo tegangan terhadap jumlah siklus sampai gagal untuk baja hipotetis. Di bawah batas kelelahan, ia tidak pernah gagal akibat kelelahan.", facts: () => [["batas kelelahan", `${M.SN.steel.limit} MPa`], ["tercapai pada", `${f(steelKnee / 1e6, 1)} × 10⁶ siklus`]] },
  snal: { text: "Paduan aluminium hipotetis: kurvanya terus turun, sehingga akhirnya gagal pada amplitudo tegangan berapa pun.", facts: () => [["pada 10⁸ siklus", `${r0(M.AL_S)} MPa`]] },
  cycle: { text: "Tegangan selama tiga siklus, antara maksimum tarik dan minimum tekan.", facts: () => [['σ_m', `${FT.sm} MPa`], ['σ_a', `${FT.sa} MPa`], ['R', f(FT.R, 1)]] },
  creepbar: { text: "Batang yang ditahan pada suhu tinggi dengan beban tergantung. Ia terus memanjang pada beban konstan.", facts: s => [['strain', f(M.creepE(M.creepT(M.U(s, 'creep'))), 3)]] },
  creepcurve: { text: "Regangan terhadap waktu untuk paduan hipotetis: tahap primer yang cepat, tahap sekunder lurus yang panjang, tahap tersier, lalu putus.", facts: s => { const t = M.creepT(M.U(s, 'creep')); return [['t', `${r0(t)} h`], ['ε', f(M.creepE(t), 3)], ['rupture', `${r0(M.CREEP_TF)} h`]]; } },
  rate: { text: "Laju rangkak tunak, kemiringan tahap sekunder.", facts: () => [['ε̇_s', `${f(M.CREEP.rate * 1e4, 1)} × 10⁻⁴ per jam`]] },
};

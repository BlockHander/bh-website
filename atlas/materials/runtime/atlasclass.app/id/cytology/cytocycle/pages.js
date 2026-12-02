// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Bab 6", title: "Siklus sel, kematian sel, dan kanker", sub: "siklin, titik periksa, mitosis, dan apoptosis",
    body: `
      <p class="lede">Manusia dewasa membuat jutaan sel baru setiap detik, dan kehilangan sel sebanyak itu pula. Keduanya diatur ketat, dan kanker terjadi ketika pengendali pembentukan sel rusak.</p>
      <p>Bab ini mengikuti satu siklus pembelahan: fase-fasenya, mesin siklin–Cdk yang menggerakkannya, titik periksa yang dapat menghentikannya, dan mitosis itu sendiri. Lalu bab ini beralih ke cara sel membunuh dirinya dengan sengaja, dan ke cara mutasi yang membuka kunci siklus menumpuk menjadi kanker.</p>`,
    cam: { target: [ST.clock, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'cycle', look: {}, scene: 'clock',
    fig: "Siklus sel sebagai jam",
  },
  {
    kicker: '6.1', title: "Fase-fase siklus", sub: "G1, S, G2, M",
    body: `
      <p class="lede">Sel yang membelah punya dua tugas: menyalin DNA-nya tepat satu kali, lalu membagi salinannya secara merata. Keduanya terjadi pada fase yang terpisah, dengan jeda di antaranya.</p>
      <table class="data">
        <tr><th>fase</th><th>jam (umumnya, sel manusia yang dikultur)</th><th>yang terjadi</th></tr>
        <tr><td>G1</td><td>${M.PHASES[0][1]}</td><td>pertumbuhan; keputusan untuk membelah</td></tr>
        <tr><td>S</td><td>${M.PHASES[1][1]}</td><td>replikasi DNA</td></tr>
        <tr><td>G2</td><td>${M.PHASES[2][1]}</td><td>pertumbuhan; memeriksa salinan</td></tr>
        <tr><td>M</td><td>${M.PHASES[3][1]}</td><td>mitosis dan sitokinesis</td></tr>
      </table>
      <p>G1, S, dan G2 bersama-sama disebut <b>interfase</b>: ${M.HOURS - M.PHASES[3][1]} dari ${M.HOURS} jam. Gambar memplot DNA per sel, dalam satuan jumlah haploid C: 2C pada G1, naik selama S, 4C pada G2 dan M, kembali ke 2C pada setiap sel anak. Sitometri alir mengukur persis hal ini, sel demi sel, dengan zat warna pengikat DNA.</p>
      <p>Dalam populasi yang sedang tumbuh, fraksi sel pada suatu fase kira-kira sama dengan bagian fase itu dari seluruh siklus. <b>Indeks mitosis</b>, yaitu fraksi sel pada fase M, kira-kira</p>
      <div class="eq">${tex(String.raw`\frac{${M.PHASES[3][1]}\ \text{h}}{${M.HOURS}\ \text{h}} \approx ${f(M.MITOTIC_INDEX * 100)}\%`)}</div>
      <p>Sel yang berhenti membelah meninggalkan G1 menuju keadaan istirahat, <b>G0</b>: neuron dan sel otot jantung untuk selamanya, sel hati sampai hati rusak. Embrio awal melewati jeda dan berputar dalam siklus kurang dari satu jam.</p>`,
    cam: { target: [ST.clock, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'dna', look: {}, scene: 'clock',
    fig: "Fase, dan DNA per sel",
  },
  {
    kicker: '6.2', title: "Siklin dan Cdk", sub: "mesin siklus",
    body: `
      <p class="lede">Siklus digerakkan oleh <b>kinase bergantung siklin</b> (Cdk), enzim yang memfosforilasi protein target. Cdk selalu ada tetapi tidak aktif dengan sendirinya; ia bekerja hanya ketika terikat pada <b>siklin</b>, dan kadar siklin naik dan turun.</p>
      <table class="data">
        <tr><th>siklin</th><th>mitra</th><th>memicu</th></tr>
        <tr><td>siklin G1/S (siklin E)</td><td>Cdk2</td><td>komitmen untuk membelah; awal fase S</td></tr>
        <tr><td>siklin S (siklin A)</td><td>Cdk2, Cdk1</td><td>replikasi DNA, hanya sekali</td></tr>
        <tr><td>siklin M (siklin B)</td><td>Cdk1</td><td>mitosis: pemadatan, pecahnya selubung inti, gelendong</td></tr>
      </table>
      <p>Setiap siklin dibuat, menumpuk, lalu dihancurkan secara mendadak melalui ubikuitilasi dan proteasom. Penghancuran siklin M adalah yang paling tajam: <b>kompleks pemicu anafase</b> (APC/C) menandainya pada akhir metafase, aktivitas Cdk1 anjlok, dan sel meninggalkan mitosis. Proses ini tidak dapat berjalan mundur, karena siklinnya sudah hilang.</p>
      <p>Aktivitas Cdk juga diatur oleh fosfat. Kinase pengaktif (CAK) menambahkan satu fosfat; Wee1 menambahkan fosfat penghambat yang dilepas oleh Cdc25. Karena Cdk1 aktif mengaktifkan Cdc25 dan menghambat Wee1, M-Cdk menyala sekaligus, seperti sakelar. Protein penghambat seperti p21 dan p27 mengikat dan menghalangi kompleks siklin–Cdk.</p>
      <p>Leland Hartwell (gen <i>cdc</i> ragi), Paul Nurse (Cdk1, cdc2 pada ragi fisi), dan Tim Hunt (siklin, yang terlihat naik dan lenyap pada telur bulu babi) bersama-sama menerima Hadiah Nobel Fisiologi atau Kedokteran 2001.</p>`,
    cam: { target: [ST.cyclin, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'cycB', look: {}, scene: 'cyclin',
    fig: "Kadar siklin sepanjang satu siklus",
  },
  {
    kicker: '6.3', title: "Mitosis dan titik periksa", sub: "membelah dengan tepat",
    body: `
      <p class="lede">Mitosis memisahkan dua salinan setiap kromosom. Sel memeriksa sebelum setiap langkah yang tidak dapat dibalik, dan menunggu jika ada yang salah.</p>
      <table class="data">
        <tr><th>tahap</th><th>yang terjadi</th></tr>
        <tr><td>profase</td><td>kromosom memadat; kedua sentrosom bergerak saling menjauh dan membentuk gelendong</td></tr>
        <tr><td>prometafase</td><td>selubung inti pecah; mikrotubulus menangkap kinetokor</td></tr>
        <tr><td>metafase</td><td>setiap pasang kromatid saudara ditarik dari kedua kutub dan berbaris di tengah</td></tr>
        <tr><td>anafase</td><td>kohesin dipotong; kromatid saudara bergerak ke kutub yang berlawanan</td></tr>
        <tr><td>telofase, sitokinesis</td><td>inti terbentuk kembali; cincin aktin–miosin menjepit sel menjadi dua</td></tr>
      </table>
      <p>Tiga <b>titik periksa</b> yang paling penting:</p>
      <table class="data">
        <tr><th>titik periksa</th><th>bertanya</th><th>cara menghentikan siklus</th></tr>
        <tr><td>G1 (Start, titik restriksi)</td><td>apakah ada sinyal pertumbuhan? apakah DNA utuh?</td><td>Rb menahan E2F dari gen fase S sampai Cdk G1 memfosforilasinya</td></tr>
        <tr><td>G2/M dan pada G1</td><td>apakah DNA rusak?</td><td>p53 distabilkan dan membuat p21, yang menghalangi kompleks siklin–Cdk</td></tr>
        <tr><td>perakitan gelendong</td><td>apakah setiap kinetokor sudah terpasang?</td><td>Mad2 pada kinetokor yang belum terpasang menghambat APC/C</td></tr>
      </table>
      <p>Pada gambar, satu pasang ditangkap terlambat. Sampai kinetokor keduanya terpasang, titik periksa gelendong menjaga APC/C tetap mati, sehingga kohesin tetap utuh dan tidak ada kromatid saudara yang berpisah. Satu kinetokor yang belum terpasang saja sudah cukup. Begitu semuanya terpasang, APC/C menghancurkan sekurin, sehingga <b>separase</b> bebas memotong kohesin, dan anafase dimulai pada semua pasang sekaligus.</p>
      <p>Ketika titik periksa gagal, sel anak mendapat jumlah kromosom yang salah (aneuploidi), yang umum pada sel kanker.</p>`,
    cam: { target: [ST.spindle, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'chromosomes', look: {}, scene: 'spindle',
    fig: "Mitosis menunggu kromosom yang terakhir",
  },
  {
    kicker: '6.4', title: "Apoptosis", sub: "kematian sel terprogram",
    body: `
      <p class="lede">Sel juga mati dengan sengaja, secara rapi. Pada <b>apoptosis</b>, sel menyusut, kromatinnya memadat dan DNA-nya dipotong-potong, sel pecah menjadi serpihan berselubung membran, dan serpihan ini dimakan sebelum ada yang bocor keluar. Tidak ada peradangan, berbeda dengan <b>nekrosis</b>, ketika sel yang terluka membengkak dan pecah.</p>
      <p>Manusia dewasa kehilangan sekitar ${M.APO.perDay} sel per hari dengan cara ini. Pada perkembangan, apoptosis memahat jari dari tangan yang berbentuk dayung dan menyingkirkan sebagian besar neuron yang pertama kali dibuat. Pada cacing <i>C. elegans</i>, tepat ${M.APO.worm.die} dari ${big(M.APO.worm.made)} sel somatik yang dibuat pada hermafrodit mati, menyisakan ${M.WORM_LEFT}; Sydney Brenner, Robert Horvitz, dan John Sulston bersama-sama menerima Hadiah Nobel 2002 karena menelusurinya dan menemukan gen-gen yang terlibat.</p>
      <p>Pelaksananya adalah <b>kaspase</b>, protease yang dibuat sebagai prokaspase yang tidak aktif. Kaspase inisiator mengaktifkan kaspase eksekutor (kaspase-3, -7), yang memotong ratusan protein: lamin, sehingga inti runtuh, dan sebuah penghambat yang membebaskan DNase. Setiap kaspase aktif mengaktifkan lebih banyak lagi, sehingga keputusan, begitu diambil, berjalan cepat dan tuntas.</p>
      <table class="data">
        <tr><th>jalur</th><th>pemicu</th><th>inisiator</th></tr>
        <tr><td>intrinsik</td><td>kerusakan DNA, stres: Bax dan Bak membuka membran luar mitokondria; sitokrom c membentuk apoptosom bersama Apaf1</td><td>kaspase-9</td></tr>
        <tr><td>ekstrinsik</td><td>sinyal kematian seperti ligan Fas mengikat reseptor kematian di permukaan</td><td>kaspase-8</td></tr>
      </table>
      <p>Bcl-2, gen semacam itu yang pertama ditemukan pada limfoma, menghalangi Bax dan Bak sehingga menjaga sel yang rusak tetap hidup. Sel yang sekarat membalik <b>fosfatidilserin</b> ke daun luar membrannya, sinyal “makan aku” bagi makrofag.</p>`,
    cam: { target: [ST.apop, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'dyingCell', look: {}, scene: 'apop',
    fig: "Sel yang mati dengan bersih",
  },
  {
    kicker: '6.5', title: "Kanker", sub: "banyak serangan pada satu garis sel",
    body: `
      <p class="lede">Kanker adalah klon sel yang lolos dari pengendali pembelahan dan kematian. Tidak ada satu mutasi pun yang menyebabkannya: dibutuhkan beberapa mutasi, yang dikumpulkan satu demi satu pada garis sel yang sama.</p>
      <p>Gen yang bermutasi terbagi menjadi dua jenis. <b>Proto-onkogen</b> mendorong siklus maju (Ras, Myc, siklin D, reseptor faktor pertumbuhan); mutasi yang membuatnya terlalu aktif, sebuah <b>onkogen</b>, bertindak sebagai peningkatan fungsi yang dominan. <b>Penekan tumor</b> menahan siklus atau memperbaiki kerusakan (Rb, p53, BRCA1); kedua salinannya harus hilang.</p>
      <p>Jumlah langkah ini tampak dalam statistik. Jika dibutuhkan <i>k</i> serangan yang saling bebas, masing-masing terjadi dengan laju kecil yang tetap, peluang sebuah sel telah mengalami semua <i>k</i> pada usia <i>t</i> tumbuh sebagai <i>t</i><sup><i>k</i></sup>, sehingga laju kasus baru tumbuh sebagai <i>t</i><sup><i>k</i>−1</sup> (Armitage dan Doll, 1954). Pada sumbu log–log itu berupa garis lurus dengan kemiringan <i>k</i> − 1. Banyak kanker umum naik kira-kira dengan pangkat kelima atau keenam dari usia, seolah-olah dibutuhkan lima sampai tujuh serangan. Dengan <i>k</i> = ${M.HITS.k}, dari usia 30 ke 60:</p>
      <div class="eq">${tex(String.raw`\left(\frac{60}{30}\right)^{${M.HITS.k} - 1} = 2^{${M.HITS.k - 1}} = ${M.RISE_30_60}\ \text{times the rate}`)}</div>
      <p>Alfred Knudson memakai penalaran yang sama pada <b>retinoblastoma</b> pada 1971. Anak yang mewarisi satu salinan gen <i>RB</i> yang rusak (sekitar ${f(M.RB.heritable * 100, 0)}% kasus) hanya butuh satu serangan lagi pada sel retina, sehingga tumornya muncul pada usia muda, sering di kedua mata; pada kasus lain kedua serangan harus terjadi pada sel yang sama, dan tumornya tunggal dan muncul lebih lambat. Itulah <b>hipotesis dua serangan</b>, dan itulah sebabnya penekan tumor bersifat resesif pada tingkat sel tetapi diturunkan dalam keluarga sebagai risiko dominan.</p>
      <p>Setiap mutasi penggerak membuat selnya tumbuh melampaui tetangganya, sehingga tumor berevolusi melalui seleksi alam di dalam tubuh: alasan mengapa kanker menjadi makin beragam, dan makin kebal terhadap pengobatan, seiring waktu.</p>`,
    cam: { target: [ST.hits, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'sixHits', look: {}, scene: 'hits',
    fig: "Kejadian terhadap usia",
  },
];

export const PLATES = {
  cycle: { text: "Satu siklus sel manusia yang dikultur, digambar sebagai jam 24 jam, dengan jarum yang bergerak satu jam per detik.", facts: s => { const h = M.hourAt(s.c); return [['hour', f(h)], ['phase', M.phaseAtHour(h)]]; } },
  dna: { text: "DNA per sel: 2C pada G1, berlipat ganda selama S, 4C sampai pembelahan.", facts: s => [["DNA sekarang", `${f(M.dnaAt(M.hourAt(s.c)), 2)} C`], ["indeks mitosis", `${f(M.MITOTIC_INDEX * 100)}%`]] },
  cycE: { text: "Siklin G1/S naik pada akhir G1 dan membuat sel berkomitmen untuk membelah; ia hilang pada awal S.", facts: s => [["tingkat sekarang", f(M.CYCLINS[0].at(M.hourAt(s.c)), 2)]] },
  cycA: { text: "Siklin S naik pada awal S dan bertahan sepanjang G2; ia memulai replikasi dan mencegahnya terulang.", facts: s => [["tingkat sekarang", f(M.CYCLINS[1].at(M.hourAt(s.c)), 2)]] },
  cycB: { text: "Siklin M menumpuk selama S dan G2, memicu mitosis, dan dihancurkan oleh APC/C pada anafase.", facts: s => [["tingkat sekarang", f(M.CYCLINS[2].at(M.hourAt(s.c)), 2)]] },
  nowLine: { text: "Jam dalam siklus, menyapu melintas.", facts: s => [['hour', f(M.hourAt(s.c))], ['phase', M.phaseAtHour(M.hourAt(s.c))]] },
  mcell: { text: "Sel memanjang pada anafase dan dijepit menjadi dua oleh cincin kontraktil aktin dan miosin II.", facts: s => [['stage', M.mitStep(s.c)]] },
  poles: { text: "Dua kutub gelendong, masing-masing diatur oleh sebuah sentrosom.", facts: () => [['centrosomes', "2, digandakan pada S"]] },
  chromosomes: { text: "Pasangan kromatid saudara (merah dan biru) yang dipegang oleh kohesin, berbaris lalu ditarik berpisah.", facts: s => [['stage', M.mitStep(s.c)], ["pasang ditampilkan", `${M.MIT.pairs}`]] },
  fibers: { text: "Mikrotubulus dari kutub yang berlawanan menempel pada kinetokor kedua kromatid saudara: ketegangan menunjukkan bahwa pelekatannya benar.", facts: () => [["menempel pada", 'kinetochores']] },
  checkpoint: { text: "Titik hitam menandai kinetokor yang belum terpasang: ia membuat sinyal Mad2 yang menahan APC/C.", facts: s => [['anaphase', M.mitStage(s.c) >= 4 ? 'started' : 'held']] },
  dyingCell: { text: "Sel menyusut, menggelembung, dan pecah menjadi badan apoptosis, dengan membran yang tetap utuh sepanjang proses.", facts: s => [['step', M.apoStep(s.c)]] },
  mitoApo: { text: "Mitokondria: Bax dan Bak membuat pori pada membran luar dalam jalur intrinsik.", facts: () => [["dihalangi oleh", 'Bcl-2']] },
  cytc: { text: "Sitokrom c (biru) biasanya membawa elektron antara kompleks III dan IV; di sitosol ia memicu kematian.", facts: () => [['builds', "apoptosom bersama Apaf1"], ['activates', 'caspase-9']] },
  macrophage: { text: "Makrofag mengenali fosfatidilserin pada serpihan dan menelannya.", facts: () => [['signal', "fosfatidilserin di luar"]] },
  sixHits: { text: "Jika dibutuhkan enam serangan, laju naik sebagai usia pangkat lima: kemiringan 5 pada sumbu log–log.", facts: s => { const a = M.ageAt(s.c); return [['age', `${Math.round(a)}`], ["laju terhadap usia 50", `${f(M.incidence(a), 2)} ×`]]; } },
  twoHits: { text: "Jika hanya satu serangan yang masih dibutuhkan (satu diwarisi), laju naik jauh lebih landai: kemiringan 1 untuk dua serangan.", facts: () => [['example', "retinoblastoma herediter"]] },
  hitCell: { text: "Satu garis sel yang mengumpulkan mutasi penggerak seiring berjalannya tahun.", facts: s => [["serangan sejauh ini", `${Math.min(M.HITS.k, Math.floor(M.HITS.k * M.phase(s.c, M.HITS.run) * 1.05))} of ${M.HITS.k}`]] },
};

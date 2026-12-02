// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const G = M.GENE, big = x => x.toLocaleString('en-US');
const cod = s => s.match(/.{3}/g).join(' ');

export const PAGES = [
  {
    kicker: "Bab 4", title: "Dari gen ke protein", sub: "transkripsi, pemrosesan, translasi",
    body: `
      <p class="lede">Urutan basa suatu gen menjadi urutan asam amino suatu protein dalam dua langkah: <b>transkripsi</b> menyalin DNA menjadi RNA, dan <b>translasi</b> membaca RNA tiga basa sekaligus.</p>
      <p>Crick menyebut aliran informasi ini, DNA → RNA → protein, dogma sentral. (Retrovirus dan telomerase menyalin RNA kembali menjadi DNA, tetapi tidak ada sel yang menerjemahkan protein kembali menjadi asam nukleat.)</p>
      <p>Bab ini dimulai dengan percobaan yang mengaitkan gen dengan enzim, lalu mengikuti sebuah gen melalui transkripsi, pemrosesan RNA, kode genetik, dan ribosom.</p>`,
    cam: { target: [ST.tl, 0.4, 0], az: -12, el: 8, dist: 23 }, lit: 'ribosome', look: {}, scene: 'tl',
    fig: "Ribosom membaca kodon",
  },
  {
    kicker: '4.1', title: "Satu gen, satu enzim", sub: "Beadle dan Tatum",
    body: `
      <p class="lede">Pada 1941 George Beadle dan Edward Tatum menyinari kapang roti <i>Neurospora</i> dengan sinar-X dan mengumpulkan mutan yang tidak lagi dapat tumbuh pada medium minimal, meskipun tumbuh jika diberi satu nutrien tertentu.</p>
      <p>Mahasiswa mereka, Adrian Srb dan Norman Horowitz, memilah mutan <i>Neurospora</i> yang membutuhkan arginin (1944). Semuanya tumbuh pada arginin; sebagian juga pada sitrulin; sebagian pada sitrulin atau ornitin. Tiga kelas, dengan pola di bawah ini:</p>
      <table class="data">
        <tr><th>mutan</th>${M.PATH.media.map(m => `<th>${m}</th>`).join('')}</tr>
        ${M.MUTANTS.map((mu, m) => `<tr><td>${mu.name}</td>${M.PATH.media.map((_, k) => `<td>${M.grows(m, k) ? 'grows' : '–'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>Pola itu sesuai dengan sebuah jalur, ${M.PATH.steps.join(' → ')}, dengan tiap kelas terhambat pada langkah yang berbeda: mutan tumbuh pada semua yang dibuat <i>setelah</i> hambatannya. Kelas III hanya tumbuh pada arginin, jadi terhambat pada langkah terakhir; kelas I tumbuh pada ornitin, jadi hambatannya sebelum ornitin.</p>
      <p>Setiap mutasi merusak satu gen dan melumpuhkan satu enzim: hipotesis <b>satu gen, satu enzim</b>, yang kemudian disempurnakan menjadi satu gen, satu polipeptida, sebab banyak protein tersusun dari beberapa polipeptida yang dibuat oleh gen berbeda, dan sebagian gen menghasilkan RNA yang tidak pernah diterjemahkan.</p>
      <p>Metode mereka, yaitu mengurutkan jalur berdasarkan senyawa antara mana yang menyelamatkan mutan mana, masih menjadi cara ahli genetika membedah suatu jalur.</p>`,
    cam: { target: [ST.path, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'plates', look: {}, scene: 'path',
    fig: "Mutan mana tumbuh pada apa",
  },
  {
    kicker: '4.2', title: "Transkripsi", sub: "RNA polimerase menyalin satu untai",
    body: `
      <p class="lede"><b>RNA polimerase</b> berikatan dengan <b>promotor</b>, membuka heliks ganda, dan membangun RNA yang komplementer dengan satu untai, yaitu <b>cetakan</b>, dengan menambahkan nukleotida pada ujung 3′ RNA.</p>
      <p>Jadi RNA itu memiliki urutan yang sama dengan untai yang lain, untai <b>pengkode</b> (bukan cetakan), dengan U sebagai pengganti T. Untuk gen pada bab ini:</p>
      <table class="data">
        <tr><td>untai pengkode</td><td>5′-${cod(G.coding)}-3′</td></tr>
        <tr><td>untai cetakan</td><td>3′-${cod(G.template)}-5′</td></tr>
        <tr><td>mRNA</td><td>5′-${cod(G.mrna)}-3′</td></tr>
      </table>
      <p>Berbeda dengan DNA polimerase, RNA polimerase tidak memerlukan primer. Pada <i>E. coli</i>, satu RNA polimerase, yang dipandu faktor σ, menemukan promotor melalui dua urutan pendek di hulu titik awal: kotak −35 (konsensus ${M.PROMOTER.m35}) dan kotak −10 (${M.PROMOTER.m10}), terpisah sekitar ${M.PROMOTER.spacer} pb. Semakin dekat suatu promotor dengan konsensus, semakin sering ia memulai transkripsi.</p>
      <p>Transkripsi berakhir pada <b>terminator</b>. Pada bakteri, yang umum adalah jepit rambut kaya GC pada RNA yang diikuti rangkaian U, yang melonggarkan hibrid RNA–DNA sampai terlepas.</p>
      <p>Eukariota memiliki tiga RNA polimerase inti: I (sebagian besar rRNA), II (mRNA), dan III (tRNA, rRNA 5S). Pol II tidak menemukan promotor sendirian: faktor transkripsi umum berkumpul lebih dulu, pada banyak promotor di sebuah kotak TATA (konsensus ${M.PROMOTER.tata}) sekitar 25–30 pb di hulu.</p>`,
    cam: { target: [ST.tx, 0.6, 0], az: 0, el: 3, dist: 25 }, lit: 'rnap', look: {}, scene: 'tx',
    fig: "RNA polimerase bergerak di sepanjang gen",
  },
  {
    kicker: '4.3', title: "Pemrosesan RNA", sub: "tudung, ekor, dan penyambungan",
    body: `
      <p class="lede">Transkrip pertama gen eukariota, yaitu pra-mRNA, diproses di nukleus sebelum diekspor dan diterjemahkan.</p>
      <p><b>Tudung 5′:</b> 7-metilguanosin yang dihubungkan pada nukleotida pertama oleh jembatan trifosfat 5′–5′ yang tidak biasa. Tudung melindungi ujung 5′ dan membantu ribosom menemukan mRNA.</p>
      <p><b>Ekor poli(A) 3′:</b> RNA dipotong setelah sinyal AAUAAA dan sekitar ${M.SPLICE.tail} A ditambahkan, tanpa cetakan. Ekor membantu ekspor dan menentukan berapa lama mRNA bertahan.</p>
      <p><b>Penyambungan (splicing):</b> gen terbagi menjadi <b>ekson</b>, yang dipertahankan, dan <b>intron</b>, yang dibuang. Spliceosom, yang tersusun dari RNA kecil dan protein, mengenali intron dari GU pada ujung 5′-nya, AG pada ujung 3′-nya, dan A titik cabang di antaranya, membentuk simpul lariat, lalu menyambung ekson.</p>
      <p>Pada gambar, pra-mRNA sepanjang ${big(M.PRE_NT)} nukleotida (ekson ${M.SPLICE.exons.join(', ')}; intron ${M.SPLICE.introns.join(', ')}) menjadi mRNA sepanjang ${M.EXON_NT} ditambah tudung dan ekor. Pada gen manusia, intron biasanya jauh lebih panjang daripada ekson.</p>
      <p><b>Penyambungan alternatif</b> menyambung ekson yang berbeda dari gen yang sama, sehingga satu gen dapat membuat beberapa protein. Lebih dari 90% gen manusia berekson banyak disambung lebih dari satu cara. Gen dengan <i>k</i> ekson opsional, masing-masing masuk atau keluar, memiliki 2<sup><i>k</i></sup> kemungkinan mRNA. Rekornya adalah <i>Dscam</i> pada lalat buah, dengan gugus yang terdiri dari ${M.DSCAM_CLUSTERS.join(', ')} ekson alternatif, satu dipilih dari tiap gugus: ${M.DSCAM_CLUSTERS.join(' × ')} = ${big(M.DSCAM)} kemungkinan protein.</p>
      <p>mRNA bakteri tidak memiliki tudung, intron jarang, dan translasi dapat dimulai saat RNA masih dibuat (4.6).</p>`,
    cam: { target: [ST.splice, 0.3, 0], az: 0, el: 3, dist: 22 }, lit: 'introns', look: {}, scene: 'splice',
    fig: "Intron keluar, ekson disambung",
  },
  {
    kicker: '4.4', title: "Kode genetik", sub: "tiga basa per asam amino",
    body: `
      <p class="lede">Empat basa harus mengeja dua puluh asam amino. Pasangan hanya memberi 4<sup>2</sup> = 16 kata; triplet memberi 4<sup>3</sup> = 64, cukup dengan sisa yang longgar.</p>
      <p>Pada 1961 Crick, Brenner, dan rekan-rekannya menunjukkan bahwa kode dibaca dalam triplet, dari titik awal yang tetap, tanpa jeda. Pada gen fag, penambahan atau penghapusan satu basa (pergeseran kerangka) merusaknya, tetapi tiga penambahan, atau tiga penghapusan, yang berdekatan sering memulihkannya.</p>
      <p>Pada tahun yang sama Marshall Nirenberg dan Heinrich Matthaei memasukkan RNA sintetis, poli(U), ke dalam sistem translasi bebas sel dan memperoleh polifenilalanin: UUU berarti Phe. Pada 1966 seluruh 64 kodon telah ditetapkan.</p>
      <table class="data">
        <tr><td>kodon</td><td>64</td></tr>
        <tr><td>kodon sense</td><td>${M.SENSE}, untuk 20 asam amino</td></tr>
        <tr><td>kodon stop</td><td>${M.STOPS.join(', ')}</td></tr>
        <tr><td>kodon start</td><td>AUG (Met)</td></tr>
      </table>
      <p>Kode ini bersifat <b>degenerat</b> (redundan): kebanyakan asam amino memiliki beberapa kodon, Leu, Ser, dan Arg masing-masing enam, Met dan Trp satu. Kodon sinonim biasanya berbeda pada basa ketiga. Kode ini <b>hampir universal</b>: mitokondria dan beberapa organisme membaca satu atau dua kodon secara berbeda.</p>
      <p>Setiap potongan RNA dapat dibaca dalam tiga <b>kerangka baca</b>; kodon start memilih salah satunya. Gambar membaca satu urutan dengan tiga cara:</p>
      <table class="data">
        ${M.FRAMES.map((fr, k) => `<tr><td>kerangka ${k + 1}</td><td>${fr.join('-')}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.code, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'codons', look: {}, scene: 'code',
    fig: "Satu urutan, tiga kerangka baca",
  },
  {
    kicker: '4.5', title: "Translasi", sub: "ribosom dan tRNA",
    body: `
      <p class="lede"><b>Ribosom</b> bergerak di sepanjang mRNA 5′ → 3′, satu kodon sekali waktu, dan menyambung asam amino yang dibawa oleh <b>RNA transfer</b>.</p>
      <p>Setiap tRNA memiliki <b>antikodon</b>, tiga basa yang berpasangan dengan kodon secara antiparalel, dan membawa asam amino yang sesuai pada ujung 3′-nya. Enzim yang disebut aminoasil-tRNA sintetase, satu untuk tiap asam amino, memasang asam amino yang tepat pada tRNA yang tepat: merekalah, bukan ribosom, yang melakukan penguraian kode.</p>
      <p>Sel memerlukan kurang dari 61 jenis tRNA, karena pemasangan pada basa ketiga kodon bersifat longgar, yaitu <b>goyangan</b> (wobble). G pada posisi pertama (5′) antikodon berpasangan dengan C atau U; inosin (I) di posisi itu berpasangan dengan U, C, atau A.</p>
      <p>Ribosom terdiri dari dua subunit rRNA dan protein: 30S dan 50S pada bakteri (bersama-sama 70S), 40S dan 60S pada eukariota (80S). Tiga situs tRNA berada di antara keduanya:</p>
      <table class="data">
        <tr><td>situs A</td><td>aminoasil-tRNA yang masuk</td></tr>
        <tr><td>situs P</td><td>tRNA yang memegang rantai yang memanjang</td></tr>
        <tr><td>situs E</td><td>tRNA kosong, dalam perjalanan keluar</td></tr>
      </table>
      <p><b>Inisiasi:</b> subunit kecil, tRNA inisiator (Met; formil-Met pada bakteri), dan kodon start berkumpul, lalu subunit besar bergabung. <b>Elongasi:</b> tRNA masuk ke situs A; rRNA subunit besar, sebuah ribozim, memindahkan rantai ke asam aminonya; ribosom bergeser satu kodon. <b>Terminasi:</b> faktor pelepas membaca kodon stop dan rantai dilepaskan.</p>
      <p>mRNA pada gambar, 5′-${cod(G.mrna)}-3′, menghasilkan ${G.protein.join('-')}. Setiap asam amino memerlukan ${M.TL.bondsPerAA} ikatan berenergi tinggi: 2 untuk memuati tRNA-nya, 1 GTP untuk membawanya masuk, 1 untuk bergeser. Ribosom bakteri menambahkan sekitar ${M.TL.rateBact.join('–')} asam amino per detik; ribosom eukariota, beberapa.</p>`,
    cam: { target: [ST.tl, 0.3, 0], az: 0, el: 3, dist: 21 }, lit: 'trnas', look: {}, scene: 'tl',
    fig: "Elongasi, kodon demi kodon",
  },
  {
    kicker: '4.6', title: "Banyak salinan sekaligus", sub: "transkripsi dan translasi yang berpasangan",
    body: `
      <p class="lede">Bakteri tidak memiliki nukleus, sehingga ribosom menempel pada mRNA saat RNA polimerase masih membuatnya.</p>
      <p>Pada 1970 Oscar Miller dan rekan-rekannya menyebarkan gen <i>E. coli</i> pada kisi mikroskop elektron dan melihat persis gambar pada figur: seuntai DNA dengan RNA polimerase di sepanjangnya, sebuah mRNA menggantung dari masing-masingnya, makin panjang makin jauh polimerase berjalan, dan setiap mRNA dipenuhi ribosom.</p>
      <p>Untaian ribosom pada satu mRNA disebut <b>poliribosom</b> (polisom). mRNA eukariota juga membawa polisom, di sitoplasma, setelah diproses dan diekspor.</p>
      <p>Keterpaduan ini memungkinkan bakteri mengatur sebuah gen melalui translasinya saat ditranskripsi, seperti pada atenuasi operon <i>trp</i> (bab 5). Artinya juga mRNA bakteri berumur pendek, sering hanya beberapa menit, sehingga protein yang dibuat sel mengikuti transkripsinya dengan dekat.</p>
      <table class="data">
        <tr><th></th><th>bakteri</th><th>eukariota</th></tr>
        <tr><td>tempat translasi</td><td>saat ditranskripsi</td><td>sitoplasma, setelah diekspor</td></tr>
        <tr><td>tudung dan ekor</td><td>tidak ada</td><td>ada</td></tr>
        <tr><td>intron</td><td>jarang</td><td>umum</td></tr>
        <tr><td>gen per mRNA</td><td>sering beberapa (operon)</td><td>biasanya satu</td></tr>
      </table>`,
    cam: { target: [ST.poly, -0.2, 0], az: 0, el: 3, dist: 24 }, lit: 'polysomes', look: {}, scene: 'poly',
    fig: "Polimerase diikuti ribosom",
  },
];

export const PLATES = {
  mrna: { text: "mRNA, dibaca 5′ → 3′ dalam kodon.", facts: () => [['mRNA', cod(G.mrna)], ['protein', G.protein.join('-')]] },
  ribosome: { text: "Ribosom: subunit kecil pada mRNA dan subunit besar di atasnya, dengan situs A, P, dan E untuk tRNA di antara keduanya.", facts: s => [["kodon di situs P", `${M.tlStep(s.c) + 1} of ${M.TL.codons}`], ['bacteria', "30S + 50S = 70S"], ['eukaryotes', "40S + 60S = 80S"]] },
  trnas: { text: "tRNA (biru). Yang datang cocok dengan kodon di situs A; yang di situs P memegang rantai; yang kosong keluar dari E.", facts: () => [["kodon sense", `${M.SENSE}`], ['pairing', "antikodon dengan kodon, antiparalel"]] },
  chain: { text: "Polipeptida, asam amino pertama (Met) berwarna gelap, memanjang satu asam amino per kodon.", facts: s => [["sejauh ini", G.protein.slice(0, Math.min(M.tlStep(s.c) + 1, G.protein.length)).join('-')]] },
  pathway: { text: "Jalur arginin: setiap panah adalah reaksi yang dikatalisis satu enzim, produk satu gen.", facts: () => [['steps', M.PATH.steps.join(' → ')]] },
  plates: { text: "Setiap kelas mutan pada setiap medium. Mutan tumbuh pada senyawa antara apa pun yang dibuat setelah langkahnya yang terhambat.", facts: () => M.MUTANTS.map((mu, m) => [mu.name, M.PATH.media.filter((_, k) => M.grows(m, k)).join(', ')]) },
  txDNA: { text: "Gen: untai pengkode di atas, untai cetakan di bawah. Hanya untai cetakan yang dibaca.", facts: () => [["pengkode 5′→3′", G.coding], ["cetakan 3′→5′", G.template]] },
  promoter: { text: "Promotor (biru), tempat polimerase berikatan dan DNA mulai terbuka, dan terminator (abu-abu), tempat polimerase melepaskan diri.", facts: () => [["kotak −35", M.PROMOTER.m35], ["kotak −10", M.PROMOTER.m10], ["kotak TATA", M.PROMOTER.tata]] },
  rnap: { text: "RNA polimerase menjaga gelembung DNA tak berpasangan tetap terbuka dan menambahkan ribonukleotida pada ujung 3′ RNA.", facts: s => [['transcribed', `${Math.round(100 * M.txU(s.c))}%`], ["memerlukan primer", 'no']] },
  txRNA: { text: "Transkrip, memanjang dari ujung 5′-nya keluar dari polimerase.", facts: () => [['mRNA', G.mrna]] },
  exons: { text: "Ekson (merah), dipertahankan dan disambung ujung ke ujung.", facts: () => [['exons', `${M.SPLICE.exons.join(' + ')} = ${M.EXON_NT} nt`]] },
  introns: { text: "Intron, membentuk simpul keluar dan dibuang oleh spliceosom. Masing-masing diawali GU dan diakhiri AG.", facts: () => [['introns', `${M.SPLICE.introns.join(' + ')} nt`], ['pre-mRNA', `${big(M.PRE_NT)} nt`]] },
  capTail: { text: "Tudung 5′ (bola biru) dan ekor poli(A) (untai biru), ditambahkan di nukleus.", facts: () => [['cap', "7-metilguanosin, 5′–5′"], ['tail', `≈ ${M.SPLICE.tail} A`]] },
  frameRNA: { text: "Sebuah mRNA pendek. Tidak ada tanda di dalamnya tentang di mana satu kodon berakhir dan kodon berikutnya dimulai.", facts: () => [['sequence', M.FRAME_SEQ]] },
  codons: { text: "Kodon pada kerangka yang dibaca, bergantian putih dan biru, dengan asam amino yang diartikannya di bawah.", facts: s => { const k = M.frameAt(s.c); return [['frame', `${k + 1}`], ['reads', M.FRAMES[k].join('-')]]; } },
  polyDNA: { text: "Sebuah gen bakteri, promotornya di kiri.", facts: () => [['nucleus', 'none']] },
  polymerases: { text: "RNA polimerase yang berurutan di sepanjang gen. Makin jauh posisinya, makin panjang mRNA di belakangnya.", facts: () => [["terlihat", `${M.POLY.rnas}`]] },
  polysomes: { text: "Ribosom (biru) menempel pada setiap mRNA yang memanjang: translasi dimulai sebelum transkripsi selesai.", facts: () => [['seen', "Miller, Hamkalo, dan Thomas, 1970"]] },
};

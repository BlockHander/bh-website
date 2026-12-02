// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The whole chapter is HL material.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const age = s => M.ageAt(s.c);

export const PAGES = [
  {
    kicker: "Bab 9 · IB Biology HL", title: "Asal-usul sel dan virus", sub: "bagaimana kehidupan mungkin bermula, dan partikel yang tidak sepenuhnya hidup",
    body: `
      <p class="lede">Setiap sel saat ini berasal dari sel lain. Jadi sel-sel pertama pasti muncul dengan cara lain: dari kimia tak hidup, di Bumi yang sangat berbeda, sekitar empat miliar tahun lalu.</p>
      <p>Tidak ada yang menyaksikannya terjadi, dan belum ada percobaan yang berhasil membuat sel hidup dari nol. Yang dapat dilakukan para ahli biologi adalah menguji setiap langkahnya: dapatkah molekul-molekul kehidupan terbentuk tanpa kehidupan? Dapatkah sebuah molekul menyalin dirinya sendiri? Dapatkah membran terbentuk dengan sendirinya dan menyatukan molekul-molekul semacam itu? Gambar memperlihatkan hal yang mereka bayangkan: sebuah <b>protosel</b>, gelembung membran yang menampung RNA (merah), yang tumbuh dan membelah.</p>
      <p>Separuh kedua bab ini membahas <b>virus</b>: kecil, sederhana, bukan sel, tidak dapat berbuat apa-apa di luar inang, namun termasuk makhluk yang paling banyak jumlahnya dan paling cepat berevolusi di Bumi.</p>`,
    cam: { target: [ST.open - 0.5, 0, 0], az: 8, el: 10, dist: 28 }, lit: 'protocell', look: {}, scene: 'open',
    fig: "Protosel yang tumbuh dan membelah",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "Bumi purba", sub: "empat setengah miliar tahun sebagai satu hari",
    body: `
      <p class="lede">Bumi terbentuk ${M.EARTH} miliar tahun lalu. Padatkan itu menjadi satu hari, dan bukti menunjukkan kehidupan muncul lebih awal, jauh sebelum sarapan.</p>
      <table class="data">
        <tr><th>peristiwa</th><th>miliar tahun lalu</th><th>pada jam</th></tr>
        ${M.EVENTS.map(([n, t]) => `<tr><td>${n}</td><td>${t < 0.01 ? '0.0003' : t}</td><td>${M.hhmm(M.clockOf(t))}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\text{time on the clock} = \frac{${M.EARTH} - t}{${M.EARTH}} \times 24\ \text{h}`)}</div>
      <p>Spesies kita sendiri hanya mengisi ${f(M.LAST_SECONDS, 0)} detik terakhir sebelum tengah malam.</p>
      <p>Bumi muda tidak ramah menurut ukuran sekarang: letusan gunung berapi dan tumbukan meteorit yang sering, petir, dan atmosfer berisi karbon dioksida, nitrogen, dan uap air, mungkin dengan sedikit metana, amonia, dan hidrogen, tetapi <b>hampir tanpa oksigen bebas</b>. Tanpa oksigen tidak ada lapisan ozon, sehingga sinar ultraviolet yang kuat mencapai permukaan. Sumber-sumber energi itu dapat menggerakkan reaksi kimia yang tidak terjadi sekarang, dan tanpa oksigen yang menguraikannya, molekul organik yang terbentuk dapat menumpuk.</p>
      <p>Sebuah sel pertama memerlukan empat hal yang berkumpul: molekul yang <b>mengkatalisis</b> reaksi, molekul yang <b>menyalin dirinya sendiri</b>, struktur yang <b>merakit dirinya sendiri</b>, dan sebuah <b>kompartemen</b> untuk menyatukan semuanya. Halaman-halaman berikutnya membahasnya satu per satu.</p>`,
    cam: { target: [ST.earth, 0.1, 0], az: 0, el: 4, dist: 30 }, lit: 'life', look: {}, scene: 'earth',
    fig: "Sejarah Bumi sebagai jam 24 jam",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "Percobaan Miller–Urey", sub: "molekul kehidupan tanpa kehidupan",
    body: `
      <p class="lede">Pada 1952 Stanley Miller dan Harold Urey bertanya apakah blok penyusun kehidupan dapat terbentuk dari gas sederhana dengan sumber energi. Ternyata bisa.</p>
      <ul>
        <li>Air dididihkan dalam satu labu, yaitu “lautan”.</li>
        <li>Uapnya bercampur dengan ${M.MU.gases.join(', ')}, perkiraan atmosfer awal, tanpa oksigen.</li>
        <li>Elektrode terus-menerus memercikkan bunga api melalui gas, menggantikan petir.</li>
        <li>Sebuah kondensor mendinginkan campuran, dan cairan yang terkumpul mengalir kembali ke labu, sehingga sistem bersirkulasi selama seminggu.</li>
      </ul>
      <p>Air berubah menjadi cokelat, dan di dalamnya terdapat <b>asam amino</b>, termasuk glisina dan alanina, serta senyawa organik lain. Analisis ulang pada 2008 terhadap sampel yang disimpan Miller menemukan sekurang-kurangnya ${M.MU_AMINO} asam amino yang berbeda.</p>
      <p><b>Apa yang ditunjukkannya</b>: molekul organik sederhana dapat terbentuk dari molekul anorganik dengan sumber energi. <b>Apa yang tidak ditunjukkannya</b>: ahli geologi kini berpendapat atmosfer awal sebagian besar karbon dioksida dan nitrogen, yang memberikan hasil lebih rendah; dan percobaan itu tidak menjelaskan bagaimana molekul kecil ini bergabung menjadi polimer, atau bagaimana sesuatu mulai menyalin dirinya. Molekul organik juga sampai ke Bumi melalui meteorit, dan mungkin terbentuk di ventilasi hidrotermal di dasar laut.</p>`,
    cam: { target: [ST.mu - 0.2, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'trap', look: {}, scene: 'mu',
    fig: "Perangkat Miller–Urey",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "Dunia RNA", sub: "molekul yang sekaligus gen dan enzim",
    body: `
      <p class="lede">Dalam sel saat ini, DNA menyimpan informasi dan protein mengkatalisis, dan masing-masing diperlukan untuk membuat yang lain. Mana yang lebih dahulu? Mungkin tidak keduanya: <b>RNA</b> dapat melakukan kedua tugas itu.</p>
      <ul>
        <li>RNA menyimpan informasi dalam urutan basanya, dan urutan itu dapat disalin melalui pasangan basa komplementer, A dengan U dan G dengan C, seperti pada gambar.</li>
        <li>Sebagian RNA adalah katalis: <b>ribozim</b>. Inti setiap ribosom, tempat ikatan peptida dibuat, adalah RNA, bukan protein.</li>
      </ul>
      <p>Hipotesis <b>dunia RNA</b> menyatakan bahwa kehidupan awal memakai RNA untuk keduanya: molekul RNA yang mengkatalisis penyalinan dirinya sendiri. Seleksi alam kemudian dapat bekerja pada molekul-molekul itu, karena RNA yang paling baik menyalin akan menjadi paling umum. DNA, yang lebih stabil, dan protein, katalis yang lebih baik, baru mengambil alih kemudian.</p>
      <p><b>Masalah ketelitian.</b> Tanpa pemeriksaan ulang, penyalinan membuat kesalahan. Jika sebuah replikator awal membuat satu kesalahan pada setiap ${1 / M.FID.err} basa, peluang menyalin RNA sepanjang ${M.FID.length} basa dengan sempurna adalah:</p>
      <div class="eq">${tex(String.raw`(1 - ${M.FID.err})^{${M.FID.length}} = ${f(M.P_PERFECT, 3)}`)}</div>
      <p>hanya sekitar ${Math.round(M.P_PERFECT * 100)}%. Kesalahan membatasi seberapa panjang molekul penyalin diri dapat dibuat, dan dengan demikian seberapa banyak informasi yang dapat dibawanya.</p>`,
    cam: { target: [ST.rna, 0.3, 0], az: 0, el: 6, dist: 27 }, lit: 'newstrand', look: {}, scene: 'rna',
    fig: "Cetakan RNA yang sedang disalin",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "Protosel", sub: "membran yang merakit dirinya sendiri",
    body: `
      <p class="lede">Sel memerlukan batas. Asam lemak membentuknya dengan sendirinya.</p>
      <p>Asam lemak bersifat <b>amfipatik</b>: kepala hidrofilik dan ekor hidrofobik. Dalam air, ekornya berkumpul menjauhi air. Kelompok kecil membentuk <b>misel</b>, bola dengan kepala di sebelah luar; pada konsentrasi lebih tinggi mereka membentuk <b>vesikel</b>, bola berongga dengan dinding <b>lapis ganda</b>, ekor saling berhadapan. Tidak ada yang perlu membangunnya: mereka terbentuk karena susunan itu berenergi paling rendah.</p>
      <p>Percobaan dengan vesikel asam lemak menunjukkan bahwa vesikel dapat:</p>
      <ul>
        <li>membiarkan molekul kecil seperti nukleotida masuk, sambil menahan polimer RNA di dalam;</li>
        <li>tumbuh dengan menyerap lebih banyak asam lemak, dan membelah ketika diregangkan atau diguncang;</li>
        <li>terbentuk lebih cepat pada partikel lempung, yang juga membantu nukleotida RNA bergabung menjadi rantai.</li>
      </ul>
      <p>Kompartemen menjaga RNA tetap bersama hasil buatannya, sehingga replikator yang lebih baik menguntungkan salinannya sendiri: seleksi dapat bekerja pada seluruh paket itu. Itulah sebuah <b>protosel</b>.</p>
      <p><b>Membran untuk pembelahan.</b> Ketika vesikel bulat terbelah menjadi dua sel anak dengan volume total yang sama, masing-masing berisi setengah volume, sehingga setiap jari-jari turun dengan faktor 2<sup>1/3</sup>. Luas total membran yang diperlukan naik:</p>
      <div class="eq">${tex(String.raw`\frac{2 \times 4\pi r_d^2}{4\pi r^2} = 2 \times 2^{-2/3} = 2^{1/3} = ${f(M.AREA_GAIN, 2)}`)}</div>
      <p>sehingga ia harus menambah membran sekitar ${Math.round((M.AREA_GAIN - 1) * 100)}% sebelum dapat membelah.</p>`,
    cam: { target: [ST.proto - 0.6, 0, 0], az: 0, el: 4, dist: 29 }, lit: 'bilayer', look: {}, scene: 'proto',
    fig: "Misel dan vesikel, dalam irisan",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "LUCA", sub: "leluhur bersama terakhir semua makhluk hidup",
    body: `
      <p class="lede">Semua kehidupan saat ini memiliki kesamaan ciri yang terlalu rinci untuk muncul secara terpisah, jadi semuanya berasal dari satu populasi sel: <b>LUCA</b>, leluhur bersama terakhir semua makhluk hidup.</p>
      <p>Dimiliki bersama oleh setiap sel hidup:</p>
      <ul>
        <li>DNA sebagai materi genetik, dengan gen yang disalin melalui pasangan basa komplementer;</li>
        <li>kode genetik yang sama (dengan sangat sedikit varian kecil);</li>
        <li>ribosom yang menerjemahkan mRNA menjadi protein dari 20 asam amino yang sama;</li>
        <li>ATP sebagai mata uang energi, dibuat oleh ATP sintase;</li>
        <li>membran lipid di sekeliling sel.</li>
      </ul>
      <p>LUCA bukan kehidupan pertama. Ada bentuk-bentuk yang lebih awal, dan mungkin garis keturunan lain yang hidup pada waktu yang sama, tetapi hanya keturunan LUCA yang bertahan. Dengan membandingkan gen yang ditemukan pada bakteri maupun arkea, sebuah penelitian pada 2016 melacak ${M.LUCA.families} famili protein hingga ke LUCA. Hasilnya menunjukkan bahwa ia hidup tanpa oksigen, memakai gas hidrogen dan karbon dioksida, dan tahan panas: sangat mirip mikroba yang ditemukan sekarang di <b>ventilasi hidrotermal</b> di dasar laut dalam. Perkiraan kapan ia hidup berkisar dari sekitar ${M.LUCA.age[0]} hingga ${M.LUCA.age[1]} miliar tahun lalu.</p>
      <p>Dari LUCA, pohon kehidupan bercabang menjadi <b>bakteri</b> dan <b>arkea</b>; <b>eukariota</b> muncul kemudian, dari penggabungan sel arkea dengan bakteri yang menjadi mitokondria.</p>`,
    cam: { target: [ST.luca + 0.2, 0.2, 0], az: 0, el: 4, dist: 29 }, lit: 'luca', look: {}, scene: 'luca',
    fig: "Pohon kehidupan dari LUCA",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "Bukti kehidupan awal", sub: "stromatolit dan jejak kimia",
    body: `
      <p class="lede">Kehidupan paling awal tidak meninggalkan tulang atau cangkang. Buktinya ada di dalam batuan: pada struktur yang dibangun mikroba, dan pada kimia karbon yang mereka tinggalkan.</p>
      <p><b>Stromatolit</b> adalah gundukan berlapis yang dibuat oleh tikar mikroba, kebanyakan sianobakteri. Tikar lengket itu memerangkap sedimen; mikroba tumbuh naik menembusnya untuk mencapai cahaya, dan lapisan di bawahnya menjadi batu, sehingga gundukan tumbuh lapis demi lapis, seperti pada gambar. Fosil stromatolit tertua yang diterima luas, di Australia Barat, berumur sekitar ${M.EVENTS[3][1]} miliar tahun. Yang hidup masih tumbuh sekarang, di beberapa teluk yang sangat asin.</p>
      <p>Stromatolit modern tumbuh sekitar ${M.STROM.mm} mm per tahun, sehingga gundukan setinggi satu meter mewakili:</p>
      <div class="eq">${tex(String.raw`\frac{1000\ \text{mm}}{${M.STROM.mm}\ \text{mm/year}} = ${big(M.YEARS_PER_M).replace(/,/g, '{,}')}\ \text{years}`)}</div>
      <p><b>Jejak kimia.</b> Enzim yang mengikat karbon menyerap isotop yang lebih ringan, karbon-12, sedikit lebih cepat daripada karbon-13, sehingga karbon yang pernah melewati makhluk hidup diperkaya karbon-12. Grafit dengan tanda ini ditemukan pada batuan berumur sekitar ${M.EVENTS[2][1]} miliar tahun. Sebagian peneliti mengklaim adanya fosil kecil berbentuk tabung dari batuan ventilasi hidrotermal yang mungkin lebih tua lagi, tetapi temuan ini diperdebatkan.</p>
      <p>Bukti yang setua ini selalu dapat diperdebatkan: batuan dipanaskan, ditekan, dan diubah, dan proses tak hidup dapat meniru sebagian tanda-tanda ini.</p>`,
    cam: { target: [ST.strom, -0.3, 0], az: 0, el: 10, dist: 28 }, lit: 'mat', look: {}, scene: 'strom',
    fig: "Stromatolit yang sedang tumbuh",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "Struktur virus", sub: "gen dalam selubung protein",
    body: `
      <p class="lede">Virus bukan sel. Di luar inang ia hanyalah partikel lembam; di dalam inang ia mengambil alih perangkat sel untuk membuat salinan dirinya.</p>
      <p>Ciri yang dimiliki semua virus:</p>
      <ul>
        <li><b>kecil</b>: kebanyakan berukuran 20–300 nm, jauh lebih kecil daripada bakteri;</li>
        <li><b>materi genetik</b>: DNA atau RNA, tidak pernah keduanya, dengan sedikit gen;</li>
        <li>sebuah <b>kapsid</b>, selubung yang dibuat dari banyak salinan satu atau beberapa protein (kapsomer);</li>
        <li>tanpa sitoplasma, tanpa ribosom, dan tanpa metabolisme: sedikit atau tanpa enzim sendiri;</li>
        <li>hanya bereproduksi di dalam sel inang: parasit intrasel <b>obligat</b>.</li>
      </ul>
      <p>Sebagian virus juga memiliki <b>selubung</b>, selapis membran yang diambil dari sel inang saat keluar, bertaburan glikoprotein virus yang mengikat sel inang berikutnya. Gambar memperlihatkan virus tanpa selubung (kiri) dan yang berselaubung (kanan), dipotong terbuka untuk menunjukkan genom di dalamnya.</p>
      <table class="data">
        <tr><th>partikel</th><th>ukuran (nm)</th><th>muat berjajar sepanjang E. coli (${big(M.ECOLI)} nm)</th></tr>
        ${M.SIZES.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td><td>${f(M.ECOLI / d, 1)}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.vstruct, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'capsid', look: {}, scene: 'vstruct',
    fig: "Dua virus, dipotong terbuka",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "Keanekaragaman virus", sub: "banyak bentuk, banyak genom",
    body: `
      <p class="lede">Selain ciri yang sama, virus berbeda dalam hampir segalanya: materi genetiknya, bentuk kapsid, ada tidaknya selubung, dan apa yang diinfeksinya.</p>
      <table class="data">
        <tr><th>virus</th><th>genom</th><th>kapsid</th><th>selubung</th><th>inang</th></tr>
        ${M.DIVERSITY.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
      </table>
      <ul>
        <li><b>Genom</b>: DNA atau RNA, untai tunggal atau ganda, dalam satu potong atau beberapa. Influenza membawa gennya pada 8 potongan RNA terpisah.</li>
        <li><b>Kapsid</b>: heliks (batang atau gulungan protein di sekeliling asam nukleat), ikosahedral (20 sisi segitiga), atau kompleks, seperti fag berkepala dan berekor.</li>
        <li><b>Inang</b>: setiap jenis organisme memiliki virus. Yang menginfeksi bakteri disebut <b>bakteriofag</b>.</li>
        <li>Sebagian membawa enzim: HIV membawa <b>transkriptase balik</b>, yang membuat DNA dari RNA-nya.</li>
      </ul>
      <p>Keanekaragaman ini adalah salah satu alasan sebagian besar ahli biologi berpikir bahwa virus tidak semuanya muncul sekali, dari satu leluhur, melainkan beberapa kali.</p>`,
    cam: { target: [ST.vdiv, 0.2, 0], az: 0, el: 8, dist: 28 }, lit: 't4', look: {}, scene: 'vdiv',
    fig: "Virus heliks, ikosahedral, dan kompleks",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "Siklus litik", sub: "menginfeksi, menyalin, pecah",
    body: `
      <p class="lede">Dalam siklus <b>litik</b>, virus masuk ke sel, memakainya untuk membuat virus baru, lalu membunuhnya.</p>
      <table class="data">
        <tr><th>langkah</th><th></th></tr>
        ${M.LYTIC_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Bakteriofag seperti lambda atau T4 mengikat reseptor pada dinding sel bakteri dan menyuntikkan DNA-nya; selubung proteinnya tetap di luar. Gen fag mengambil alih: enzim, ribosom, ATP, dan nukleotida inang kini membuat DNA fag dan protein fag. Fag baru dirakit, dan sebuah enzim fag memecah dinding sel dari dalam. Sel pecah (lisis).</p>
      <p>Untuk T4 pada suhu tubuh, siklus berlangsung sekitar ${M.LYTIC.minutes} menit, dan setiap sel melepaskan sekitar ${M.LYTIC.burst} fag baru (gambar menunjukkan ${M.LYTIC.shown}). Masing-masing dapat menginfeksi sel lain, sehingga setelah tiga putaran satu fag dapat menghasilkan:</p>
      <div class="eq">${tex(String.raw`${M.LYTIC.burst}^3 = ${big(M.LYTIC.burst ** 3).replace(/,/g, '{,}')}\ \text{phages}`)}</div>
      <p>dalam sekitar ${3 * M.LYTIC.minutes} menit, itulah sebabnya fag dapat membersihkan biakan bakteri dalam satu sore.</p>`,
    cam: { target: [ST.lytic, -0.2, 0], az: 0, el: 6, dist: 27 }, lit: 'newphages', look: {}, scene: 'lytic',
    fig: "Siklus litik sebuah fag",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "Siklus lisogenik", sub: "bersembunyi di kromosom inang",
    body: `
      <p class="lede">Sebagian fag, seperti lambda, memiliki pilihan kedua: alih-alih langsung membunuh sel, mereka menjadi bagian darinya.</p>
      <table class="data">
        <tr><th>langkah</th><th></th></tr>
        ${M.LYSO_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Setelah injeksi, DNA fag dipotong dan disambung ke kromosom inang pada tempat tertentu. Di sana ia menjadi <b>profag</b>: sebagian besar gennya dimatikan oleh protein represor yang dibuatnya. Setiap kali bakteri menyalin kromosomnya dan membelah, profag ikut tersalin, sehingga setelah n pembelahan ada 2<sup>n</sup> sel yang membawanya, tanpa satu pun fag baru dibuat.</p>
      <p>Ketika sel rusak, misalnya oleh sinar ultraviolet, profag dipotong keluar lagi dan memasuki siklus litik: fag meninggalkan inang yang mungkin akan mati juga.</p>
      <p>Profag dapat mengubah inangnya. Toksin yang membuat <i>Vibrio cholerae</i> menyebabkan kolera dikodekan oleh gen pada sebuah profag: galur tanpa profag itu tidak berbahaya.</p>`,
    cam: { target: [ST.lyso, 0, 0], az: 0, el: 6, dist: 26 }, lit: 'prophage', look: {}, scene: 'lyso',
    fig: "Siklus lisogenik sebuah fag",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "Asal-usul virus", sub: "tiga hipotesis",
    body: `
      <p class="lede">Virus tidak meninggalkan fosil, jadi asal-usulnya diperdebatkan berdasarkan gen dan strukturnya. Ada tiga gagasan utama.</p>
      <ul>
        <li><b>Lolos</b> (progresif): potongan DNA atau RNA sel, seperti plasmid atau transposon, menjadi mampu berpindah antarsel dan memperoleh selubung protein.</li>
        <li><b>Reduksi</b> (regresif): virus berasal dari sel kecil yang hidup sebagai parasit di dalam sel lain dan kehilangan gen yang tidak lagi diperlukan. <b>Virus raksasa</b> mendukung ini untuk sebagian kelompok: mimivirus berukuran sekitar ${M.MIMI.nm} nm dengan seratnya, lebih besar daripada sebagian bakteri, dengan sekitar ${big(M.MIMI.genes)} gen, termasuk beberapa untuk bagian perangkat pembuat protein.</li>
        <li><b>Virus lebih dahulu</b>: virus berasal dari molekul penyalin diri dunia RNA, yang lebih tua daripada sel.</li>
      </ul>
      <p>Dua fakta membingkai perdebatan ini. Virus memakai kode genetik yang sama dengan inangnya dan bergantung pada ribosom inang, yang menunjukkan bahwa virus, seperti yang kita kenal, berevolusi bersamaan dengan atau setelah sel. Dan virus begitu beragam, dengan hampir tidak ada gen yang dimiliki semuanya, sehingga mereka mungkin muncul lebih dari sekali: kelompok yang berbeda mungkin memiliki asal yang berbeda.</p>
      <p>Apa yang mereka miliki bersama bersifat <b>konvergen</b>: cara hidup yang sama, sebagai parasit obligat kecil, yang dicapai dari titik awal berbeda.</p>`,
    cam: { target: [ST.vorig + 0.1, 0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'escape', look: {}, scene: 'vorig',
    fig: "Lolos, reduksi, dan virus lebih dahulu",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "Evolusi cepat pada virus", sub: "influenza dan HIV",
    body: `
      <p class="lede">Virus berevolusi lebih cepat daripada apa pun yang kita kenal, karena tiga hal: populasi yang sangat besar, generasi yang sangat singkat, dan laju mutasi yang tinggi, sebab virus RNA menyalin gennya tanpa pemeriksaan ulang.</p>
      <p><b>HIV.</b> Transkriptase baliknya membuat sekitar ${f(M.HIVR.rate * 1e5, 0)} kesalahan per 100,000 nukleotida yang disalin. Dengan genom sekitar ${big(M.HIVR.genome)} nukleotida:</p>
      <div class="eq">${tex(String.raw`${big(M.HIVR.genome).replace(/,/g, '{,}')} \times ${f(M.HIVR.rate * 1e5, 0)} \times 10^{-5} \approx ${f(M.HIV_MUT, 2)}\ \text{new mutations per copy}`)}</div>
      <p>Infeksi yang tidak diobati menghasilkan sekitar 10<sup>10</sup> virus baru per hari, sehingga sekitar ${big(M.PER_SITE)} di antaranya membawa perubahan pada posisi tertentu. Mutan yang kebal terhadap obat, atau lolos dari antibodi orang itu, muncul dalam hitungan hari. Itulah sebabnya HIV diobati dengan kombinasi obat sekaligus: virus memerlukan beberapa mutasi langka sekaligus untuk kebal terhadap semuanya.</p>
      <p><b>Influenza.</b> Mutasi kecil pada gen untuk protein permukaan hemaglutinin dan neuraminidase mengubah antigen sedikit demi sedikit (<b>hanyutan antigenik</b>), sehingga sel memori dari infeksi atau vaksin sebelumnya mengenali galur baru dengan kurang baik. Gambar memperlihatkan varian baru yang menyebar melalui populasi saat lolos dari imunitas. Vaksin diperbarui setiap tahun. Sesekali dua galur menginfeksi sel yang sama, misalnya pada babi, dan bertukar potongan RNA utuh (<b>pergeseran antigenik</b>), menghasilkan virus dengan permukaan yang hampir tidak dikebalkan siapa pun: penyebab pandemi flu seperti pada 1957, 1968, dan 2009.</p>`,
    cam: { target: [ST.drift - 0.4, 0.1, 0], az: 0, el: 4, dist: 30 }, lit: 'newvar', look: {}, scene: 'drift',
    fig: "Varian antigen baru yang menyebar",
  },
];

export const PLATES = {
  protocell: { text: "Sebuah protosel: membran yang merakit dirinya sendiri di sekeliling molekul yang dapat menyalin dirinya. Ia tumbuh dengan menyerap asam lemak dan membelah.", facts: () => [["membran diperlukan untuk membelah", `×${f(M.AREA_GAIN, 2)}`]] },
  rna: { text: "RNA: menyimpan informasi dalam urutan basanya, dan sebagian RNA mengkatalisis reaksi, termasuk menyalin RNA.", facts: () => [] },
  dial: { text: `Seluruh sejarah Bumi, ${M.EARTH} miliar tahun, digambar sebagai satu hari 24 jam.`, facts: s => [["miliar tahun yang lalu", f(age(s), 2)], ["waktu jam", M.hhmm(M.clockOf(age(s)))]] },
  events: { text: "Peristiwa dalam sejarah Bumi, ditempatkan pada waktunya di jam.", facts: () => M.EVENTS.filter((_, k) => k !== 2 && k !== 3).map(([n, t]) => [n, M.hhmm(M.clockOf(t))]) },
  life: { text: "Bukti paling awal kehidupan: jejak kimia, lalu stromatolit. Keduanya jatuh pada seperempat pertama hari.", facts: () => [[M.EVENTS[2][0], M.hhmm(M.clockOf(M.EVENTS[2][1]))], [M.EVENTS[3][0], M.hhmm(M.clockOf(M.EVENTS[3][1]))]] },
  hand: { text: "Jarum jam: kini menyapu dari terbentuknya Bumi hingga hari ini.", facts: s => [["miliar tahun yang lalu", f(age(s), 2)], ["waktu jam", M.hhmm(M.clockOf(age(s)))]] },
  boil: { text: "Air mendidih, “lautan”: menyediakan uap air, dan produk yang terbentuk mengalir kembali ke dalamnya.", facts: () => [] },
  sparkflask: { text: "Gas-gas, “atmosfer”: metana, amonia, hidrogen, dan uap air, tanpa oksigen.", facts: () => [] },
  spark: { text: "Percikan listrik, menggantikan petir: energi yang memutus ikatan agar ikatan baru dapat terbentuk.", facts: () => [] },
  tubes: { text: "Pipa kaca: perangkat ini tertutup rapat, sehingga semua yang ditemukan berasal dari bahan awal.", facts: () => [] },
  condenser: { text: "Kondensor: air dingin mendinginkan uap sehingga mengembun, seperti hujan.", facts: () => [] },
  trap: { text: "Produk: asam amino dan molekul organik lain, terkumpul selama berhari-hari percobaan.", facts: s => [['day', `${f(M.muDay(s.c), 1)} of ${M.MU.days}`], ["asam amino (analisis ulang 2008)", `setidaknya ${M.MU_AMINO}`]] },
  flow: { text: "Sirkulasi: biru, gas dan uap; merah, molekul organik baru setelah percikan.", facts: () => [] },
  template: { text: "Untai cetakan: urutan basa. Setiap basa berpasangan dengan satu mitra: A dengan U, G dengan C.", facts: () => [['template', M.RNA.seq], ['copy', M.COPY]] },
  newstrand: { text: "Salinan, dibangun satu nukleotida demi satu melalui pasangan basa komplementer. Ia adalah komplemen cetakan, bukan duplikat.", facts: s => [["nukleotida yang ditambahkan", `${M.copied(s.c)} of ${M.RNA.seq.length}`]] },
  ribozyme: { text: "Ribozim: RNA terlipat yang bekerja sebagai enzim. Di sini ia menyambung nukleotida baru.", facts: () => [] },
  micelle: { text: "Misel: satu lapis asam lemak yang melingkar menjadi bola, kepala di luar, ekor tersembunyi di dalam.", facts: () => [] },
  bilayer: { text: "Vesikel: lapis ganda asam lemak yang membungkus air. Terbentuk dengan sendirinya dalam air.", facts: () => [] },
  freefa: { text: "Asam lemak bebas: masuk dan keluar dari membran; vesikel tumbuh ketika lebih banyak yang bergabung daripada yang keluar.", facts: () => [] },
  inside: { text: "Di dalam vesikel: RNA terlalu besar untuk bocor keluar, tetapi nukleotida dapat melintasi membran asam lemak yang bocor.", facts: () => [] },
  luca: { text: "LUCA: leluhur bersama terakhir semua kehidupan saat ini. Bukan kehidupan pertama, melainkan leluhur terakhir yang dimiliki bersama semua makhluk hidup.", facts: () => [["famili protein yang dilacak ke sana", `${M.LUCA.families}`], ['lived', `${M.LUCA.age[0]}–${M.LUCA.age[1]} miliar tahun lalu (perkiraan)`]] },
  bacteria: { text: "Bakteri: prokariota; satu dari dua cabang dari LUCA.", facts: () => [] },
  archaea: { text: "Arkea: prokariota, cabang yang lain. Eukariota muncul dari dalam kelompok ini.", facts: () => [] },
  eukarya: { text: "Eukariota: berasal dari sel arkea yang menelan bakteri, yang menjadi mitokondria.", facts: () => [] },
  mat: { text: "Tikar mikroba: sianobakteri tumbuh ke arah cahaya dan memerangkap sedimen.", facts: () => [['growth', `sekitar ${M.STROM.mm} mm per tahun`]] },
  layers: { text: "Lapisan: masing-masing pernah menjadi permukaan, lalu terkubur dan berubah menjadi batu.", facts: () => [["1 m memerlukan", `${big(M.YEARS_PER_M)} years`]] },
  sediment: { text: "Butir sedimen yang mengendap di atas tikar yang lengket.", facts: () => [] },
  rock: { text: "Batuan yang lebih tua di bawahnya.", facts: () => [] },
  capsid: { text: "Kapsid: selubung dari banyak subunit protein yang identik (kapsomer), sering dalam susunan ikosahedral.", facts: () => [] },
  genome: { text: "Genom: DNA atau RNA, tidak pernah keduanya, dengan beberapa hingga beberapa ratus gen.", facts: () => [] },
  envelope: { text: "Selubung: membran yang diambil dari inang saat virus keluar, dengan protein virus di dalamnya.", facts: () => [] },
  spikes: { text: "Protein paku: glikoprotein yang mengikat reseptor pada sel inang. Merekalah antigen yang menjadi sasaran antibodi.", facts: () => [] },
  scalebar: { text: "Skala: sebagian besar virus berukuran 20–300 nm, jauh di bawah resolusi mikroskop cahaya.", facts: () => M.SIZES.slice(0, 3).map(([n, d]) => [n, `${d} nm`]) },
  tmv: { text: "Virus mosaik tembakau: batang kapsomer berbentuk heliks di sekeliling RNA untai tunggal. Menginfeksi tumbuhan.", facts: () => [['length', "300 nm"]] },
  adeno: { text: "Adenovirus: kapsid ikosahedral dengan serat di sudut-sudutnya; DNA untai ganda. Menyebabkan pilek.", facts: () => [['size', "90 nm"]] },
  t4: { text: "Fag T4: kepala berisi DNA pada ekor yang menyuntikkannya ke E. coli. Tanpa selubung.", facts: () => [['size', "200 nm dengan ekor"]] },
  host: { text: "Bakteri inang: kromosomnya dipecah dan perangkatnya membuat bagian-bagian fag.", facts: s => [['now', M.lyticStep(s.c)]] },
  phage: { text: "Fag yang menginfeksi: mengikat dinding dan menyuntikkan DNA-nya; selubungnya tetap di luar.", facts: s => [['now', M.lyticStep(s.c)]] },
  phagedna: { text: "DNA fag, disalin berkali-kali oleh enzim inang.", facts: s => [['now', M.lyticStep(s.c)]] },
  newphages: { text: "Fag baru, dirakit di dalam sel dan dilepaskan ketika sel pecah.", facts: s => [['now', M.lyticStep(s.c)], ["per sel", `about ${M.LYTIC.burst}`], ['cycle', `sekitar ${M.LYTIC.minutes} menit`]] },
  lcell: { text: "Bakteri inang: tumbuh dan membelah seperti biasa, membawa profag.", facts: s => [['now', M.lysoStep(s.c)]] },
  prophage: { text: "Profag: DNA fag yang tergabung ke kromosom inang, disalin setiap kali sel membelah.", facts: s => [['now', M.lysoStep(s.c)]] },
  lphage: { text: "Fag: menyuntikkan DNA-nya, yang bergabung dengan kromosom alih-alih mengambil alih sel.", facts: () => [] },
  escape: { text: "Lolos: sepotong materi genetik sel meninggalkannya dan memperoleh selubung protein.", facts: () => [] },
  giant: { text: "Virus raksasa: sebesar bakteri kecil, dengan gen untuk sebagian perangkat pembuat protein. Bukti untuk reduksi.", facts: () => [['size', `sekitar ${M.MIMI.nm} nm`], ['genes', `about ${big(M.MIMI.genes)}`]] },
  smallbact: { text: "Mycoplasma, salah satu bakteri terkecil, dengan skala yang sama di samping virus raksasa.", facts: () => [['size', "sekitar 300 nm"]] },
  rnafirst: { text: "Virus lebih dahulu: RNA penyalin diri dari sebelum sel, yang kemudian menjadi parasit bagi sel.", facts: () => [] },
  oldvar: { text: "Partikel virus dengan antigen permukaan lama: sel memori orang mengenalinya, sehingga penyebarannya berkurang.", facts: s => [['share', f(1 - M.share(M.driftGen(s.c)))]] },
  newvar: { text: "Partikel virus dengan antigen baru, dari beberapa mutasi: lolos dari imunitas yang ada dan menyebar.", facts: s => [['generation', f(M.driftGen(s.c), 1)], ['share', f(M.share(M.driftGen(s.c)))]] },
  sharecurve: { text: "Bagian populasi dengan varian baru, menurut generasi (ilustrasi).", facts: s => [['generation', f(M.driftGen(s.c), 1)], ['share', f(M.share(M.driftGen(s.c)))]] },
};
export const PRACTICE = {};   // the paid questions are in problems/cellorigins.mjs

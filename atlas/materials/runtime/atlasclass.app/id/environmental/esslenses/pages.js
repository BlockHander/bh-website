// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.f, k = M.k, r0 = M.r0;
const D = M.DETER, K = M.MKT, Fi = M.FISH, Fm = M.FIRMS, C = M.CBA, W = M.WTP, Da = M.DAM, Fu = M.FUT, R = M.RAMSEY;
const [cites, montreal, paris] = M.TREATIES;
const pct = x => `${f(100 * x, 1)}%`;

export const PAGES = [
  {
    kicker: "Bab 11", title: "Hukum, ekonomi, dan etika", sub: "tiga lensa untuk masalah lingkungan",
    body: `
      <p class="lede">Sains dapat menyatakan apa yang terjadi pada lingkungan. Memutuskan apa yang harus dilakukan membutuhkan tiga lensa lagi: <b>hukum</b>, yang menetapkan aturan dan menegakkannya; <b>ekonomi</b>, yang menjelaskan mengapa pasar memakai alam secara berlebihan dan bagaimana harga dapat memperbaikinya; dan <b>etika</b>, yang bertanya apa yang menjadi kewajiban kita kepada alam, kepada satu sama lain, dan kepada orang yang belum lahir.</p>
      <p>Gambar ini menunjukkan satu alat dari masing-masing: satu harga karbon, yang ditetapkan oleh pajak atau pasar izin, yang membuat dua perusahaan dengan biaya berbeda memangkas ${Fm.cut} ribu ton karbon dioksida di antara keduanya dengan biaya total terendah.</p>
      <p>HL.a membahas hukum lingkungan, dari perjanjian sampai aturan setempat dan LSM yang mengawasinya; HL.b ekonomi lingkungan: eksternalitas, sumber daya bersama, penetapan harga karbon, penilaian alam, dan diskonto; HL.c etika lingkungan: jenis nilai, kerangka etika, keadilan, dan generasi mendatang.</p>
      <p>Bab ini ditulis untuk lensa tingkat lanjut (HL) IB Environmental Systems and Societies.</p>`,
    cam: { target: [ST.tax + 0.2, 2.8, 0], az: 10, el: 8, dist: 36 }, lit: 'price', look: {}, scene: 'tax',
    fig: "Satu harga karbon, dua perusahaan",
  },
  {
    kicker: "HL.a · IB ESS HL", title: "Perjanjian internasional", sub: "traktat antarnegara",
    body: `
      <p class="lede">Polusi dan satwa liar melintasi batas negara, sehingga banyak masalah lingkungan membutuhkan <b>hukum internasional</b>: perjanjian (konvensi, protokol, kesepakatan) yang ditandatangani negara lalu <b>diratifikasi</b>, sehingga mengikat dirinya. Tidak ada pemerintahan dunia yang menegakkan perjanjian; ia bekerja melalui pelaporan, tekanan sejawat, langkah perdagangan, dan pengadilan masing-masing negara.</p>
      <ul>
        <li><b>${cites.name}</b> (${cites.year}) mengendalikan ${cites.what}. Lampiran I melarang perdagangan komersial yang paling terancam punah (harimau, sebagian besar badak); Lampiran II mensyaratkan izin. Lebih dari 180 pihak dan lebih dari 40,000 spesies terdaftar.</li>
        <li><b>${montreal.name}</b> (${montreal.year}) ${montreal.what}. Ini adalah perjanjian pertama yang diratifikasi oleh setiap negara anggota PBB, pemakaian bahan kimia perusak ozonnya turun sekitar 99% (kurva biru, digambar secara skematis), dan lapisan ozon diperkirakan pulih antara sekitar 2040 dan 2066 (Antartika paling akhir). Amendemen Kigali 2016 menurunkan bertahap HFC, yang merupakan gas rumah kaca kuat.</li>
        <li><b>${paris.name}</b> (${paris.year}) ${paris.what}: <b>kontribusi yang ditetapkan secara nasional</b> (nationally determined contributions, NDC), diperbarui setiap lima tahun dan diperiksa dalam inventarisasi global. Perjanjian ini tidak menetapkan pemangkasan emisi yang mengikat, dan komitmen saat ini kurang dari sasaran 1.5 °C.</li>
      </ul>
      <p><b>Mengapa Montreal lebih berhasil daripada perjanjian iklim:</b> pengganti CFC tersedia, sedikit perusahaan yang membuatnya, kerugiannya (kanker kulit, lubang ozon) jelas, dan perjanjian itu memuat pembatasan perdagangan serta dana untuk membantu negara berkembang. Memangkas karbon dioksida menyentuh setiap bagian dari setiap ekonomi.</p>`,
    cam: { target: [ST.treaties, 3.6, 0], az: 0, el: 6, dist: 32 }, lit: 'montreal', look: {}, scene: 'treaties',
    fig: "Tiga perjanjian dan penurunan bahan kimia perusak ozon",
  },
  {
    kicker: "HL.a · IB ESS HL", title: "Hukum nasional dan lokal", sub: "LSM dan penegakan hukum",
    body: `
      <p class="lede">Perjanjian berlaku melalui <b>hukum nasional</b>: undang-undang parlemen atau kongres, dan peraturan oleh badan seperti US Environmental Protection Agency. <b>Hukum setempat</b> menerapkannya di lapangan: tata ruang, kode bangunan, izin pembuangan limbah pabrik.</p>
      <p>Alat hukum yang umum: batas emisi dan izin, analisis dampak lingkungan sebelum proyek baru, kawasan lindung, larangan (pada DDT, pada timbal dalam bensin), dan tanggung gugat, yang membuat pencemar membayar kerusakan. Sebagian negara memberi alam itu sendiri hak hukum: Ekuador dalam konstitusi 2008, dan Sungai Whanganui di Selandia Baru, badan hukum sejak 2017.</p>
      <p><b>LSM</b> (lembaga swadaya masyarakat seperti WWF, Greenpeace, dan kelompok sungai setempat) memantau, menerbitkan bukti, melobi, menjalankan kampanye, dan menggugat pemerintah serta perusahaan ke pengadilan. Mereka tidak dipilih dan tidak dapat membuat hukum, tetapi sering mengungkap masalah.</p>
      <p><b>Penegakan</b> menentukan apakah hukum berjalan. Perusahaan yang menimbang apakah akan melanggar aturan membandingkan keuntungannya dengan <b>denda yang diharapkan</b>, peluang tertangkap dikali denda.</p>
      <p><b>Gambar ini</b> (hipotetis). Membuang limbah menghemat $${k(D.gain)} bagi pabrik; inspeksi menangkap ${D.p * 100}% pelanggaran. Agar menjerakan, denda yang diharapkan harus melebihi keuntungan:</p>
      <div class="eq">${tex(String.raw`${D.p} \times F > ${D.gain} \;\Rightarrow\; F > \$${D.fmin}`)}</div>
      <p>Dibutuhkan denda $${k(D.fmin)}, empat kali keuntungan; melipatduakan inspeksi akan memangkasnya separuh. Hukuman yang lemah, inspektur yang sedikit, dan korupsi semuanya membuat polusi menguntungkan.</p>`,
    cam: { target: [ST.enforce - 0.2, 2.2, 0], az: 8, el: 14, dist: 42 }, lit: 'deter', look: {}, scene: 'enforce',
    fig: "Hukum, sebuah LSM, dan seorang inspektur",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Eksternalitas dan kegagalan pasar", sub: "biaya yang jatuh pada pihak lain",
    body: `
      <p class="lede"><b>Eksternalitas</b> adalah biaya (atau manfaat) suatu kegiatan yang jatuh pada orang di luar transaksi. Asap pabrik merugikan tetangga yang tidak membuat atau membeli produknya. Karena perusahaan tidak membayar biaya itu, ia membuat terlalu banyak: <b>kegagalan pasar</b>.</p>
      <p><b>Gambar ini</b> (hipotetis, Q dalam ribu unit). Permintaan adalah P = ${K.a} − Q; biaya pribadi perusahaan adalah P = ${K.c} + Q; setiap unit juga menimbulkan kerusakan polusi $${K.e}, sehingga biaya sosial adalah P = ${K.c + K.e} + Q.</p>
      <ul>
        <li>Pasar menyamakan permintaan dengan biaya pribadi: Q = ${K.q}, pada P = $${K.p}.</li>
        <li>Masyarakat paling baik di tempat permintaan bertemu biaya sosial: Q = ${K.qs}, pada P = $${K.ps}.</li>
        <li>${K.q - K.qs} ribu unit tambahan masing-masing membebani masyarakat lebih daripada nilainya; segitiga yang diarsir adalah <b>kerugian kesejahteraan</b>: ½ × ${K.q - K.qs} × ${K.e} = $${K.dwl} ribu.</li>
      </ul>
      <p><b>Pajak Pigou</b> sebesar kerusakan, $${K.e} per unit, mengangkat garis biaya perusahaan ke garis biaya sosial dan pasar sendiri bergerak ke Q = ${K.qs}: <b>pencemar membayar</b>. Regulasi (batas keluaran atau emisi) dan subsidi untuk metode yang lebih bersih adalah alternatifnya.</p>
      <p>Kegagalan pasar lain: barang publik (udara bersih, yang tidak dapat dikecualikan bagi siapa pun), pasar yang hilang (tidak ada yang menjual iklim yang stabil), dan kegagalan informasi (pembeli yang tidak dapat melihat biaya lingkungan suatu produk).</p>`,
    cam: { target: [ST.extern, 2.8, 0], az: 0, el: 4, dist: 30 }, lit: 'dwl', look: {}, scene: 'extern',
    fig: "Pasar yang mencemari",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Tragedi milik bersama", sub: "akses terbuka dan penangkalnya",
    body: `
      <p class="lede"><b>Sumber daya milik bersama</b> (common-pool resource) seperti perikanan laut digunakan bersama: tidak ada yang mudah dilarang, dan apa yang diambil satu pengguna tidak dapat diambil yang lain. Dengan <b>akses terbuka</b>, setiap pengguna mendapat seluruh manfaat dari menangkap lebih banyak tetapi hanya menanggung sebagian biaya stok yang mengecil, sehingga sumber daya dipakai berlebihan (Garrett Hardin, 1968).</p>
      <p><b>Gambar ini</b> (perikanan hipotetis, $ ribu per tahun). Dengan <i>E</i> kapal, armada memperoleh ${Fi.a}<i>E</i> − ${Fi.b}<i>E</i><sup>2</sup>: lebih banyak kapal menangkap lebih banyak pada mulanya, lalu menguras stok. Setiap kapal berbiaya $${Fi.c} ribu per tahun.</p>
      <ul>
        <li>Tangkapan terbesar, <b>hasil lestari maksimum</b> (maximum sustainable yield), pada ${Fi.msy} kapal.</li>
        <li>Laba perikanan secara keseluruhan terbesar pada ${Fi.best} kapal, ketika pendapatan tambahan dari satu kapal lagi sama dengan biayanya: sewa ekonomi $${Fi.rent} ribu per tahun.</li>
        <li>Pada akses terbuka, kapal terus bergabung selama masih ada laba, sampai pendapatan sama dengan biaya pada ${Fi.open} kapal: laba habis dan stok ditangkap di bawah tingkat paling produktifnya.</li>
      </ul>
      <p><b>Obatnya:</b> batasan pemerintah (lisensi, kuota, musim tutup), <b>kuota individu yang dapat dialihkan</b> yang memberi setiap nelayan bagian dari tangkapan tetap, kepemilikan swasta atau komunitas, dan, seperti yang ditunjukkan Elinor Ostrom, komunitas yang menetapkan dan menegakkan aturannya sendiri, dengan batas yang jelas, pemantauan, dan sanksi bertahap.</p>`,
    cam: { target: [ST.commons, 3.0, 0], az: 0, el: 10, dist: 30 }, lit: 'fleet', look: {}, scene: 'commons',
    fig: "Perikanan akses terbuka",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Pajak karbon dan cap-and-trade", sub: "dua cara menetapkan harga karbon",
    body: `
      <p class="lede">Karbon dioksida adalah eksternalitas terbesar dari semuanya. Menetapkan <b>harga karbon</b> membuat pengemisi membayar sebagian biayanya, dan membiarkan masing-masing memutuskan berapa banyak yang dipangkas.</p>
      <p><b>Pajak karbon</b> menetapkan harga; jumlah yang dipangkas mengikuti. <b>Cap-and-trade</b> menetapkan jumlah (batas total emisi, dibagi menjadi izin yang dapat dibeli dan dijual perusahaan); harga mengikuti dari perdagangan. EU Emissions Trading System, sejak 2005, adalah skema cap-and-trade terbesar.</p>
      <p><b>Gambar ini</b> (hipotetis). Biaya perusahaan A untuk memangkas satu ton lagi naik $${Fm.sa} untuk setiap seribu ton yang dipangkasnya; perusahaan B $${Fm.sb}. Bersama-sama mereka harus memangkas ${Fm.cut} ribu ton. Menghadapi harga <i>p</i>, masing-masing memangkas sampai ton berikutnya akan berbiaya lebih dari <i>p</i>:</p>
      <div class="eq">${tex(String.raw`\frac{p}{${Fm.sa}} + \frac{p}{${Fm.sb}} = ${Fm.cut} \;\Rightarrow\; p = \$${Fm.tax}\ \text{a tonne}`)}</div>
      <p>Perusahaan A memangkas ${Fm.qa} dan perusahaan B ${Fm.qb} ribu ton, dengan biaya total ½ × ${Fm.sa} × ${Fm.qa}² + ½ × ${Fm.sb} × ${Fm.qb}² = $${k(Fm.cost)} ribu. Memerintahkan masing-masing memangkas ${Fm.cut / 2} akan berbiaya $${k(Fm.even)} ribu: harga menghemat uang dengan membiarkan perusahaan yang lebih murah memangkas lebih banyak. Pajak $${Fm.tax}, atau batas yang izinnya diperdagangkan pada $${Fm.tax}, memberi hasil yang sama.</p>
      <p><b>Pajak:</b> harga yang pasti, sederhana, menghasilkan pendapatan; tetapi jumlah yang dipangkas tidak pasti. <b>Cap-and-trade:</b> jumlah yang pasti; tetapi harga dapat berayun, dan izin gratis yang murah hati atau offset melemahkannya. Keduanya dapat tidak adil bagi rumah tangga miskin kecuali pendapatannya dikembalikan, dan keduanya berisiko <b>kebocoran karbon</b> ke negara tanpa harga.</p>`,
    cam: { target: [ST.tax + 0.2, 2.8, 0], az: 0, el: 6, dist: 34 }, lit: 'firmA', look: {}, scene: 'tax',
    fig: "Satu harga karbon, dua perusahaan",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Menilai jasa ekosistem", sub: "nilai ekonomi total",
    body: `
      <p class="lede">Jasa alam gratis, sehingga pasar menganggapnya tidak bernilai dan keputusan mengabaikannya. <b>Menilainya</b> dalam uang memungkinkannya ditimbang terhadap keuntungan dari pembangunan.</p>
      <p><b>Nilai ekonomi total</b> menjumlahkan:</p>
      <ul>
        ${M.TEV.map(t => `<li><b>${t.name}</b> (${t.eg}): $${t.v} juta per tahun di sini, menurut ${t.how}.</li>`).join('')}
      </ul>
      <p>Tiga yang pertama adalah <b>nilai guna</b>; nilai keberadaan dan nilai warisan adalah <b>nilai bukan guna</b> (merah), yang dimiliki orang yang mungkin tidak pernah berkunjung.</p>
      <p><b>Metode.</b> Harga pasar untuk barang yang dijual; <b>biaya pengganti</b> (berapa biaya instalasi pengolahan untuk membersihkan air yang dibersihkan rawa); <b>biaya perjalanan</b> (apa yang dibelanjakan pengunjung untuk sampai ke sana); <b>penilaian kontingen</b>, survei <b>kesediaan membayar</b>. Survei pada gambar menemukan rata-rata $${W.mean} per rumah tangga per tahun di antara ${W.households} juta rumah tangga: $${W.total} juta, nilai bukan guna. Seluruhnya, $${M.TEV.total} juta per tahun (hipotetis).</p>
      <p><b>Batas.</b> Survei bergantung pada cara pertanyaan diajukan dan pada pendapatan orang; sebagian nilai (keberadaan suatu spesies, tempat sakral) mungkin sama sekali tidak dapat dimasukkan ke dalam uang; dan harga dapat menyiratkan bahwa alam boleh dihancurkan oleh siapa pun yang bersedia membayar.</p>`,
    cam: { target: [ST.value + 0.6, 2.4, 0], az: 10, el: 10, dist: 32 }, lit: 'existence', look: {}, scene: 'value',
    fig: "Nilai ekonomi total sebuah lahan basah",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Analisis biaya–manfaat", sub: "dan mendiskontokan masa depan",
    body: `
      <p class="lede"><b>Analisis biaya–manfaat</b> (cost–benefit analysis, CBA) mendaftar setiap biaya dan manfaat sebuah proyek dalam uang dan melanjutkan jika manfaat melebihi biaya. Karena manfaat sering datang kemudian, manfaat itu <b>didiskonto</b>: satu dolar dalam <i>t</i> tahun bernilai 1/(1 + <i>r</i>)<sup><i>t</i></sup> hari ini, pada tingkat diskonto <i>r</i>.</p>
      <p><b>Gambar ini</b> (hipotetis). Memulihkan lahan basah berbiaya $${C.cost} juta sekarang dan memberi perlindungan banjir $${C.b * 1000} ribu per tahun selama ${C.n} tahun. Setiap batang biru adalah manfaat satu tahun dalam uang hari ini; jumlahnya adalah nilai sekarang dari manfaat.</p>
      <div class="eq">${tex(String.raw`\text{NPV} = \sum_{t=1}^{${C.n}} \frac{${C.b}}{(1+r)^t} - ${C.cost}`)}</div>
      <p>Pada ${pct(C.lo)}, NPV-nya $${f(C.at3, 2)} juta: pulihkan. Pada ${pct(C.hi)}, NPV-nya −$${f(-C.at7, 2)} juta: tolak. Jawabannya berbalik pada ${pct(C.irr)}. Pilihan tingkat diskonto dapat menentukan proyek.</p>
      <p>Dalam waktu panjang pengaruhnya sangat besar: $1 dalam 50 tahun bernilai ${f(C.far, 2)} hari ini pada ${pct(C.lo)}. Tingkat tinggi membuat kerugian yang jauh, seperti kerusakan iklim atau akuifer yang menipis, tampak hampir gratis.</p>
      <p><b>Batas CBA:</b> ia membutuhkan nilai uang untuk segalanya (halaman sebelumnya), ia menjumlahkan untung dan rugi tanpa bertanya siapa yang menang dan siapa yang kalah, dan ia dapat menyembunyikan kerugian yang tidak dapat dipulihkan, seperti kepunahan, di dalam total yang positif.</p>`,
    cam: { target: [ST.cba, 2.2, 0], az: 0, el: 6, dist: 30 }, lit: 'benefits', look: {}, scene: 'cba',
    fig: "Manfaat didiskontokan tahun demi tahun",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "Nilai intrinsik dan instrumental", sub: "berapa nilai alam, dan bagi siapa?",
    body: `
      <p class="lede">Sesuatu punya <b>nilai instrumental</b> jika berharga sebagai sarana untuk suatu tujuan: hutan untuk kayunya, air bersih, penyimpanan karbon, atau pariwisata. Sesuatu punya <b>nilai intrinsik</b> jika berharga pada dirinya sendiri, apakah berguna bagi siapa pun atau tidak.</p>
      <p>Pandangan antroposentris memberi alam terutama nilai instrumental; penilaian ekonomi pada halaman sebelumnya mengukurnya. Pandangan ekosentris berpendapat bahwa spesies dan ekosistem punya nilai intrinsik: <b>etika lahan</b> (land ethic) Aldo Leopold (1949) menyebut sesuatu benar “when it tends to preserve the integrity, stability, and beauty of the biotic community.”</p>
      <p>Perbedaannya penting dalam praktik. Jika lahan basah hanya dinilai secara instrumental, ia mungkin dikeringkan ketika pusat perbelanjaan lebih bernilai. Jika ia punya nilai intrinsik, sebagian kerugian itu salah berapa pun keuntungannya. Undang-undang <b>hak alam</b> pada halaman sebelumnya, dan banyak pandangan dunia masyarakat adat yang melihat manusia sebagai bagian dari alam, bukan pemiliknya, bertumpu pada nilai intrinsik.</p>
      <p>Pada gambar, neraca berayun: sisi mana yang lebih berat bukanlah fakta yang diukur, tetapi bergantung pada sistem nilai siapa pun yang menimbangnya.</p>`,
    cam: { target: [ST.intrinsic, 2.6, 0], az: 0, el: 8, dist: 24 }, lit: 'intrinsic', look: {}, scene: 'intrinsic',
    fig: "Nilai instrumental dan intrinsik",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "Kerangka etika", sub: "etika utilitarian, berbasis hak, dan kebajikan",
    body: `
      <p class="lede">Etika menawarkan cara berbeda untuk menilai keputusan yang sama. Gambar ini melihat satu usulan bendungan melalui tiga cara.</p>
      <ul>
        <li><b>Utilitarian</b> (akibat): pilih yang memberi kebaikan total terbesar. Bendungan memberi ${k(Da.gainers)} orang keuntungan ${Da.gain} unit masing-masing dan membebani ${k(Da.losers)} penduduk desa ${Da.loss} masing-masing: bersih ${k(Da.gainers * Da.gain)} − ${k(Da.losers * Da.loss)} = +${k(Da.net)}. Bangun.</li>
        <li><b>Berbasis hak</b> (kewajiban): sebagian tindakan salah berapa pun totalnya. Menggenangi rumah orang tanpa persetujuan mereka melanggar hak mereka; keuntungan bagi orang lain tidak membenarkannya. Tidak seperti yang direncanakan.</li>
        <li><b>Etika kebajikan</b> (karakter): tanyakan apa yang akan dilakukan orang yang adil, peduli, dan bijaksana. Mungkin membangunnya hanya dengan persetujuan penduduk desa, kompensasi yang adil, dan waduk yang lebih kecil. Bergantung.</li>
      </ul>
      <p>Masing-masing punya kelemahan. Utilitarianisme dapat mengorbankan minoritas demi mayoritas, dan membutuhkan segalanya diukur pada satu skala; hak dapat bertentangan (hak atas air dan listrik melawan hak atas rumah); etika kebajikan memberi jawaban yang kurang tepat. Kebanyakan keputusan nyata memakai ketiganya.</p>
      <p>Kerangka-kerangka itu dapat diperluas untuk mencakup hewan, spesies, dan ekosistem sebagai makhluk yang kesejahteraan, hak, atau kemekarannya diperhitungkan.</p>`,
    cam: { target: [ST.frames, 2.4, 0.6], az: 8, el: 12, dist: 30 }, lit: 'rights', look: {}, scene: 'frames',
    fig: "Satu bendungan, tiga lensa",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "Keadilan lingkungan", sub: "siapa yang menanggung bebannya",
    body: `
      <p class="lede"><b>Keadilan lingkungan</b> adalah pembagian manfaat dan beban lingkungan yang adil, serta keterlibatan yang adil dalam keputusan yang menimbulkannya, tanpa memandang ras, pendapatan, atau kebangsaan.</p>
      <p>Beban jarang dibagi secara adil. Tempat pembuangan limbah, insinerator, dan pabrik pencemar lebih sering dibangun di dekat komunitas miskin dan minoritas, seperti ditunjukkan protes di Warren County, North Carolina (1982); “Cancer Alley” pabrik petrokimia di Louisiana adalah contoh lain. Secara global, limbah elektronik dan limbah plastik dikirim ke negara-negara yang lebih miskin.</p>
      <p><b>Gambar ini</b> (skematis, menurut Oxfam, 2015). Sepersepuluh orang terkaya di dunia menyebabkan sekitar ${M.RICH_TENTH}% emisi dari konsumsi; separuh termiskin, sekitar ${M.POOR_HALF}%. Namun yang termiskin paling terpapar kerugiannya: gagal panen, banjir, panas, dan naiknya laut, dengan uang paling sedikit untuk beradaptasi.</p>
      <p><b>Keadilan iklim</b> mengikuti: prinsip <b>tanggung jawab bersama tetapi berbeda</b> dalam perjanjian iklim; kesepakatan 2022 untuk membentuk dana kerugian dan kerusakan di negara rentan; dan seruan untuk transisi yang adil bagi pekerja di industri bahan bakar fosil.</p>`,
    cam: { target: [ST.justice, 2.2, 0], az: 0, el: 8, dist: 26 }, lit: 'richtenth', look: {}, scene: 'justice',
    fig: "Siapa yang mengemisi",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "Keadilan antargenerasi", sub: "apa yang kita berutang pada masa depan",
    body: `
      <p class="lede"><b>Keadilan antargenerasi</b> adalah keadilan antargenerasi: orang masa kini tidak boleh mewariskan planet yang lebih miskin kepada mereka yang datang sesudahnya. Ini adalah inti definisi Brundtland tentang pembangunan berkelanjutan.</p>
      <p>Orang masa depan tidak dapat memilih, membeli, atau memprotes. Kepentingan mereka masuk ke keputusan hari ini hanya melalui hukum, lembaga, dan tingkat diskonto. Sebagian negara telah memberi mereka suara: Komisioner Generasi Mendatang Wales (2015), dan pengadilan yang memutuskan bahwa kebijakan iklim pemerintah yang lemah melanggar hak anak muda.</p>
      <p><b>Gambar ini.</b> Kerusakan $${k(Fu.damage)} miliar seabad dari sekarang bernilai, hari ini:</p>
      <div class="eq">${tex(String.raw`\frac{${Fu.damage}}{1.014^{100}} = ${r0(Fu.atStern)} \qquad \frac{${Fu.damage}}{1.045^{100}} = ${f(Fu.atNord, 1)}\ \ (\$\text{billion})`)}</div>
      <p>Pada ${pct(Fu.stern)}, tingkat yang dipakai Stern Review (2006), ia dihitung $${r0(Fu.atStern)} miliar; pada ${pct(Fu.nordhaus)}, mendekati tingkat berbasis pasar William Nordhaus, hanya $${f(Fu.atNord, 1)} miliar: dua puluh kali lebih sedikit. Satu pilihan angka menentukan seberapa besar upaya yang harus dilakukan orang masa kini.</p>
      <p>Tingkat itu terbagi menjadi dua bagian (<b>aturan Ramsey</b>): <i>r</i> = δ + η<i>g</i>. Orang masa depan mungkin lebih kaya (pertumbuhan <i>g</i>), yang merupakan alasan yang wajar untuk mendiskonto. Tetapi δ, <b>preferensi waktu murni</b>, menghargai orang lebih rendah semata-mata karena mereka hidup lebih belakangan. Stern menetapkan δ pada ${pct(R.delta)}, dengan alasan bahwa tanggal kelahiran seseorang tidak membuat hidupnya bernilai lebih rendah; dengan η = ${R.eta} dan pertumbuhan ${pct(R.g)}, <i>r</i> = ${pct(R.r)}.</p>`,
    cam: { target: [ST.future, 2.4, 0], az: 0, el: 8, dist: 30 }, lit: 'pvnow', look: {}, scene: 'future',
    fig: "Kerusakan satu abad, didiskontokan ke masa kini",
  },
];

export const PLATES = {
  // HL.a
  ods: { text: "Pemakaian bahan kimia perusak ozon di seluruh dunia, sebagai indeks (1987 = 100), digambar secara skematis.", facts: s => { const y = M.yearAt(M.U(s, 'treaties')); return [['year', r0(y)], ['index', r0(M.odsIndex(y))]]; } },
  ...Object.fromEntries(M.TREATIES.map(t => [t.key, { text: `${t.name} (${t.year}): ${t.what}.`, facts: () => [['signed', `${t.year}`]] }])),
  tiers: { text: "Hukum internasional, nasional, dan lokal.", facts: () => [] },
  factory: { text: "Sebuah pabrik yang memutuskan apakah akan menaati aturan.", facts: () => [["keuntungan dari membuang limbah", `$${k(D.gain)}`]] },
  ngo: { text: "LSM: ia memantau, menerbitkan, melobi, dan menggugat, tetapi tidak dapat membuat hukum.", facts: () => [] },
  inspector: { text: "Penegakan: inspeksi, pengambilan sampel, dan denda.", facts: () => [["peluang tertangkap", `${D.p * 100}%`]] },
  deter: { text: "Efek jera: denda yang diharapkan dibandingkan keuntungan.", facts: s => { const F = M.fineAt(M.U(s, 'enforce')); return [['fine', `$${k(F)}`], ["denda yang diharapkan", `$${k(D.p * F)}`], ["menjera jika denda di atas", `$${k(D.fmin)}`]]; } },
  // HL.b
  demand: { text: "Permintaan: apa yang bersedia dibayar pembeli untuk setiap unit tambahan.", facts: () => [['market', `Q = ${K.q}, P = $${K.p}`]] },
  mpc: { text: "Biaya pribadi perusahaan untuk setiap unit tambahan.", facts: () => [] },
  msc: { text: "Biaya sosial: biaya pribadi ditambah kerusakan yang ditimbulkan pada orang lain.", facts: () => [["kerusakan per unit", `$${K.e}`], ['optimum', `Q = ${K.qs}, P = $${K.ps}`]] },
  dwl: { text: "Kerugian kesejahteraan akibat produksi berlebih.", facts: () => [['loss', `$${K.dwl} ribu`]] },
  ptax: { text: "Pajak Pigou, naik sampai sebesar kerusakan per unit.", facts: s => { const t = M.taxAt(M.U(s, 'extern')); return [['tax', `$${r0(t)}`], ['quantity', f(M.qWithTax(t), 1)]]; } },
  revenue: { text: "Total pendapatan armada dari tangkapannya.", facts: s => [['now', `$${r0(M.revenue(M.boatsAt(M.U(s, 'commons'))))} ribu`], ["hasil maksimum yang lestari", `${Fi.msy} boats`]] },
  cost: { text: "Biaya total armada.", facts: s => [['now', `$${r0(M.cost(M.boatsAt(M.U(s, 'commons'))))} ribu`]] },
  fleet: { text: "Armada di bawah akses terbuka.", facts: s => { const E = M.boatsAt(M.U(s, 'commons')); return [['boats', r0(E)], ['profit', `$${r0(M.revenue(E) - M.cost(E))} ribu`]]; } },
  firmA: { text: "Perusahaan A: murah untuk dibersihkan.", facts: s => [["dikurangi pada harga ini", `${r0(M.priceAt(M.U(s, 'tax')) / Fm.sa)} kt`]] },
  firmB: { text: "Perusahaan B: lebih mahal untuk dibersihkan.", facts: s => [["dikurangi pada harga ini", `${r0(M.priceAt(M.U(s, 'tax')) / Fm.sb)} kt`]] },
  price: { text: "Harga karbon: pajak, atau harga izin.", facts: s => { const p = M.priceAt(M.U(s, 'tax')); return [['price', `$${r0(p)} per ton`], ["total pengurangan", `${r0(p / Fm.sa + p / Fm.sb)} kt`]]; } },
  wetland: { text: "Lahan basah dan jasanya.", facts: () => [["nilai total", `$${M.TEV.total} juta per tahun`]] },
  ...Object.fromEntries(M.TEV.map(t => [t.key, { text: `${t.name}: ${t.eg}.`, facts: () => [['value', `$${t.v} juta per tahun`], ['method', t.how]] }])),
  benefits: { text: "Manfaat tiap tahun, dalam nilai uang hari ini.", facts: s => { const r = M.rateAt(M.U(s, 'cba')); return [["laju diskonto", pct(r)], ["manfaat tahun ke-30 pada nilai sekarang", `$${r0(1000 * M.pv(C.b, r, 30))} ribu`]]; } },
  upfront: { text: "Biaya, dibayar sekarang.", facts: () => [['cost', `$${C.cost} juta`]] },
  pvsum: { text: "Nilai kini dari semua manfaat.", facts: s => { const r = M.rateAt(M.U(s, 'cba')); return [["laju diskonto", pct(r)], ['NPV', `$${f(M.npv(r), 2)} juta`]]; } },
  // HL.c
  balance: { text: "Menimbang jenis-jenis nilai.", facts: () => [] },
  instrumental: { text: "Nilai instrumental: berguna bagi manusia.", facts: () => M.INSTR.map(([n]) => [n, "sebuah kegunaan"]) },
  intrinsic: { text: "Nilai intrinsik: bernilai pada dirinya sendiri.", facts: () => [] },
  dam: { text: "Bendungan yang diusulkan.", facts: () => [['gainers', k(Da.gainers)], ['displaced', k(Da.losers)]] },
  ...Object.fromEntries(M.FRAMES.map(fr => [fr.key, { text: `${fr.name}: ${fr.q}`, facts: () => [['verdict', fr.verdict === true ? "bangun" : fr.verdict === false ? "tidak seperti yang direncanakan" : "tergantung"]] }])),
  poorhalf: { text: "Separuh termiskin penduduk dunia.", facts: () => [["bagian emisi", `sekitar ${M.POOR_HALF}%`]] },
  middle: { text: "Empat persepuluh di tengah.", facts: () => [["bagian emisi", `sekitar ${100 - M.POOR_HALF - M.RICH_TENTH}%`]] },
  richtenth: { text: "Sepersepuluh terkaya.", facts: () => [["bagian emisi", `sekitar ${M.RICH_TENTH}%`]] },
  generations: { text: "Lima generasi sepanjang satu abad.", facts: () => [] },
  damage: { text: "Kerusakan seabad lagi, dalam uang tahun itu sendiri.", facts: () => [['damage', `$${k(Fu.damage)} miliar`]] },
  pvnow: { text: "Nilai kini dari kerusakan itu.", facts: s => { const r = M.futRateAt(M.U(s, 'future')); return [['rate', pct(r)], ["bernilai hari ini", `$${k(M.pv(Fu.damage, r, Fu.years))} miliar`]]; } },
};

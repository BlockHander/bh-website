// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the document's own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from a required document, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const S = M.STATES, NH = M.NINTH, F = M.FAC, FN = M.FAC_N;
const SMALL = F.small[0] / FN.small, LARGE = F.large[0] / FN.large;
const ratTable = `<table class="data"><tr><th></th><th>negara bagian</th><th>meratifikasi</th></tr>${S.map((s, i) => `<tr><td>${i + 1}</td><td>${s.name}</td><td>${M.dateStr(s.date)}</td></tr>`).join('')}</table>`;
const seats = `<table class="data"><tr>${S.slice().sort((a, b) => b.seats - a.seats).slice(0, 4).map(s => `<th>${s.ab}</th>`).join('')}<th>…</th><th>DE</th><th>RI</th></tr><tr>${S.slice().sort((a, b) => b.seats - a.seats).slice(0, 4).map(s => `<td>${s.seats}</td>`).join('')}<td></td><td>1</td><td>1</td></tr></table>`;
const ck = k => M.CHECKS.find(c => c.key === k);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Dasar-dasar demokrasi Amerika", sub: "Konstitusi dan federalisme",
    body: `
      <p class="lede">Konstitusi harus memecahkan dua masalah sekaligus: membuat pemerintah nasional cukup kuat untuk memerintah, dan mencegahnya menjadi cukup kuat untuk mengancam hak-hak rakyat.</p>
      <p>Gambar ini menunjukkan jawabannya dalam bentuk mini. Kekuasaan dibagi di antara tiga cabang, masing-masing berdiri di atas dasar yang sama, yaitu Konstitusi. Lalu setiap cabang diberi cara untuk menahan cabang lain: veto, pembatalan veto, pemungutan suara konfirmasi, peninjauan yudisial, pemakzulan. Perhatikan satu pengawasan bergerak pada satu waktu.</p>
      <p>Bab ini mengikuti argumen secara berurutan: gagasan di balik demokrasi Amerika (Deklarasi, Pidato Gettysburg), jenis-jenis demokrasi yang dipertimbangkan para perumus, kegagalan Articles of Confederation, kompromi-kompromi dan perdebatan soal ratifikasi, prinsip-prinsip yang tertanam dalam Konstitusi, dan <b>federalisme</b>: bagaimana kekuasaan dibagi antara pemerintah nasional dan negara bagian, dan bagaimana Mahkamah Agung menarik garis itu.</p>
      <p>Ujian AP memberi unit ini bobot 15–22%. Kamu diharapkan mengenal dokumen-dokumen wajib (Declaration of Independence, Gettysburg Address, Articles of Confederation, Constitution, Federalist 10, 39, dan 51, Brutus No. 1; Emancipation Proclamation, yang juga tercantum untuk unit ini, ada di Bab 3) dan dua kasus wajib (<i>McCulloch v. Maryland</i>, <i>United States v. Lopez</i>), serta menerapkannya pada skenario yang belum pernah kamu lihat.</p>`,
    cam: { target: [ST.checks - 0.4, 3.4, 0], az: -10, el: 12, dist: 54 }, lit: 'check', look: {}, scene: 'checks',
    fig: "Kekuasaan dibagi, dan diawasi",
  },
  {
    kicker: '1.1', title: "Cita-cita demokrasi", sub: "hak kodrati, persetujuan, dan hak untuk mengubah pemerintahan",
    body: `
      <p class="lede">Declaration of Independence (1776) menyatakan gagasan-gagasan yang menjadi dasar pemerintahan Amerika, dalam satu kalimat panjang.</p>
      ${q("We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness.–That to secure these rights, Governments are instituted among Men, deriving their just powers from the consent of the governed, –That whenever any Form of Government becomes destructive of these ends, it is the Right of the People to alter or to abolish it …", "Declaration of Independence")}
      <ul>
        <li><b>Hak kodrati</b>: hak yang dimiliki manusia sejak lahir, bukan karena izin pemerintah (hidup, kebebasan, harta milik menurut John Locke; pengejaran kebahagiaan dalam Deklarasi).</li>
        <li><b>Kontrak sosial</b>: orang setuju melepaskan sebagian kebebasan kepada pemerintah sebagai ganti perlindungan hak-hak mereka.</li>
        <li><b>Kedaulatan rakyat</b>: wewenang pemerintah berasal dari rakyat, yaitu persetujuan dari yang diperintah.</li>
      </ul>
      <p>Gambar ini menjalankan kontrak itu sebagai sebuah lingkaran. Persetujuan tiap warga (biru) naik dan pemerintahan (merah) terbentuk darinya. Ketika pemerintah berbalik melawan hak-hak yang seharusnya dilindunginya, rakyat menarik kembali persetujuan mereka, dan pemerintahan itu runtuh: pembenaran Deklarasi untuk kemerdekaan.</p>`,
    cam: { target: [ST.contract, 2.6, 0], az: -8, el: 12, dist: 38 }, lit: 'consent', look: {}, scene: 'contract',
    fig: "Pemerintahan berdasarkan persetujuan",
  },
  {
    kicker: '1.1', title: "Of the people, by the people, for the people", sub: "Pidato Gettysburg; republikanisme dan pemerintahan terbatas",
    body: `
      <p class="lede">Pidato Gettysburg Lincoln (19 November 1863) memandang Perang Saudara sebagai ujian bagi cita-cita Deklarasi.</p>
      ${q("Four score and seven years ago our fathers brought forth on this continent, a new nation, conceived in Liberty, and dedicated to the proposition that all men are created equal.", "Gettysburg Address, pembukaan")}
      ${q("… that this nation, under God, shall have a new birth of freedom—and that government of the people, by the people, for the people, shall not perish from the earth.", "Gettysburg Address, penutup")}
      <p>‘Four score and seven years’ (87) sebelum 1863 adalah 1776: Lincoln menghitung usia bangsa dari Deklarasi, bukan dari Konstitusi, dan menjadikan kesetaraan sebagai proposisi pendiriannya. ‘Of the people, by the people, for the people’ adalah kedaulatan rakyat dalam satu baris.</p>
      <p>Ujian menyebut empat cita-cita: hak kodrati, kontrak sosial, kedaulatan rakyat, dan satu lagi:</p>
      <ul>
        <li><b>Pemerintahan terbatas</b>: kekuasaan pemerintah tidak boleh mutlak; pemerintah hanya memiliki kekuasaan yang diberikan rakyat, dan sendiri harus menaati hukum (supremasi hukum).</li>
        <li>Empat prinsip menjaganya: pemisahan kekuasaan, checks and balances, federalisme, dan <b>republikanisme</b> (rakyat memerintah lewat wakil yang mereka pilih, bukan secara langsung).</li>
      </ul>
      <p>Pada ujian, hubungkan sebuah kutipan dengan cita-cita yang ditunjukkannya: persetujuan dari yang diperintah dan ‘of the people’ dengan kedaulatan rakyat; ‘unalienable rights’ dengan hak kodrati.</p>`,
    cam: { target: [ST.contract + 0.5, 3.2, 0], az: 8, el: 8, dist: 34 }, lit: 'gov', look: {}, scene: 'contract',
    fig: "Kekuasaan dari rakyat",
  },
  {
    kicker: '1.2', title: "Jenis-jenis demokrasi", sub: "partisipatoris, pluralis, dan elite",
    body: `
      <p class="lede">Tiga model menjelaskan siapa yang sebenarnya membentuk kebijakan dalam demokrasi perwakilan. Pemerintahan Amerika memperlihatkan ketiganya, dan ketiganya saling tarik-menarik.</p>
      <ul>
        <li><b>Demokrasi partisipatoris</b> menekankan partisipasi luas warga negara dalam politik dan masyarakat sipil. Pada gambar, pengaruh (merah) mengalir ke kebijakan dari setiap warga. Saat ini: inisiatif pemungutan suara dan referendum negara bagian, tempat pemilih membuat undang-undang secara langsung.</li>
        <li><b>Demokrasi pluralis</b> menekankan aktivisme berbasis kelompok: warga bergabung dengan kelompok yang bersaing memengaruhi kebijakan. Pengaruh mengalir dari kelompok-kelompok itu. Saat ini: kelompok kepentingan melobi Kongres; hak berkumpul dan mengajukan petisi dalam Amendemen Pertama melindunginya.</li>
        <li><b>Demokrasi elite</b> menekankan partisipasi terbatas: segelintir orang yang lebih terdidik atau lebih kaya memegang pengaruh. Hanya keempat orang di atas mimbar yang mengirimkannya. Dalam Konstitusi: Electoral College, dan senator yang dipilih oleh legislatif negara bagian sampai Amendemen Kedua Belas Tujuh (1913) membuat mereka ‘dipilih oleh rakyat’.</li>
      </ul>
      <p>Konstitusi disusun agar memungkinkan ketiganya, dan keseimbangannya telah bergeser: hak pilih meluas, pemilihan pendahuluan membuka pencalonan partai bagi pemilih, dan kelompok kepentingan makin banyak.</p>
      <p>Soal ujian menggambarkan sebuah skenario (surat suara usulan, koalisi kelompok advokasi, kebijakan yang dibentuk oleh para ahli) dan menanyakan model mana yang ditunjukkannya.</p>`,
    cam: { target: [ST.models, 2.6, 0], az: -4, el: 16, dist: 62 }, lit: 'plur', look: {}, scene: 'models',
    fig: "Siapa yang menyalurkan pengaruh ke kebijakan",
  },
  {
    kicker: '1.3', title: "Kekuasaan pemerintah dan hak individu", sub: "Federalist 10 dan Brutus No. 1",
    body: `
      <p class="lede">Seberapa besar sebuah republik bisa tetap melindungi hak? Madison berkata makin besar makin baik; Brutus berkata republik seluas Amerika Serikat tidak akan bertahan.</p>
      ${q("By a faction, I understand a number of citizens, whether amounting to a majority or a minority of the whole, who are united and actuated by some common impulse of passion, or of interest …", "Federalist No. 10 (Madison)")}
      <p>Madison (<b>Federalist No. 10</b>): sebab-sebab faksi terletak pada sifat manusia, ‘sumber faksi yang paling umum dan paling tahan lama ialah pembagian harta yang beragam dan tidak setara.’ Untuk menghilangkan sebab-sebabnya, kebebasan harus dihancurkan, sehingga ‘obatnya hanya dicari dengan mengendalikan AKIBAT-akibatnya.’ Obatnya ialah republik yang besar:</p>
      ${q("Extend the sphere, and you take in a greater variety of parties and interests; you make it less probable that a majority of the whole will have a common motive to invade the rights of other citizens …", "Federalist No. 10")}
      <p>Pada gambar (ilustrasi dengan angka rekaan), satu faksi berisi ${F.small[0]} orang adalah ${pc(SMALL)} dari republik kecil berpenduduk ${FN.small}: mayoritas yang dapat menindas sisanya. Perluas cakupannya menjadi ${FN.large} orang dalam ${F.large.length} faksi, dan ${F.large[0]} orang yang sama menjadi ${pc(LARGE)}.</p>
      <p><b>Brutus No. 1</b>, seorang Anti-Federalis, berpendapat sebaliknya: ‘Dalam sebuah republik, adat, perasaan, dan kepentingan rakyatnya haruslah serupa,’ dan ‘republik yang bebas tidak dapat berhasil di negeri yang begitu luas.’ Ia memperingatkan bahwa klausul necessary and proper dan klausul supremasi akan membuat pemerintah nasional menelan negara-negara bagian. Ia lebih memilih kekuasaan tetap berada pada pemerintah negara bagian yang lebih kecil dan lebih dekat.</p>`,
    cam: { target: [ST.fac - 0.4, 1.8, 0], az: -4, el: 22, dist: 48 }, lit: 'faction', look: {}, scene: 'fac',
    fig: "Perluas cakupannya",
  },
  {
    kicker: '1.4', title: "Tantangan Anggaran Dasar Konfederasi", sub: "ikatan persahabatan yang kokoh, dan terlalu lemah untuk memerintah",
    body: `
      <p class="lede">Pemerintah nasional pertama, di bawah Anggaran Dasar Konfederasi (berlaku sejak 1 Maret 1781), dibangun untuk menghindari kekuasaan pusat yang kuat. Ia menghindarinya terlalu berhasil.</p>
      ${q("Each state retains its sovereignty, freedom, and independence, and every power, jurisdiction, and right, which is not by this Confederation expressly delegated to the United States, in Congress assembled.", "Articles of Confederation, Pasal II")}
      <p>Negara-negara bagian hanya terikat dalam ‘ikatan persahabatan yang kokoh’. Pemerintah nasional hanyalah satu majelis Kongres, dengan satu suara per negara bagian. Pemerintah ini tidak dapat:</p>
      <ul>
        <li><b>memungut pajak</b>: hanya bisa meminta uang dari negara bagian, dan mereka sering tidak membayar;</li>
        <li><b>mengatur perdagangan</b> antarnegara bagian, yang saling mengenakan pajak atas barang satu sama lain;</li>
        <li>memegang <b>kekuasaan eksklusif mencetak uang</b>: negara bagian menerbitkan mata uangnya sendiri;</li>
        <li>menegakkan hukumnya: tidak ada <b>eksekutif</b> dan <b>sistem pengadilan nasional</b>;</li>
        <li>bertindak dengan mudah: undang-undang penting memerlukan <b>9 dari 13 negara bagian</b>, dan perubahan Anggaran Dasar memerlukan <b>seluruh 13</b>.</li>
      </ul>
      <p>Gambar ini memutar ulang kegagalan nyata. Pada 1781 Kongres meminta kewenangan memungut bea impor 5 persen. Sebagai perubahan atas Anggaran Dasar, usul ini memerlukan setiap negara bagian. Rhode Island menolak pada 1 November 1782 (Virginia kemudian menarik persetujuannya, dan Georgia tidak pernah menjawab), dan satu negara bagian sudah cukup untuk menggagalkannya. Gambar menyederhanakan: dua belas setuju, satu menolak.</p>
      <p><b>Pemberontakan Shays</b> (1786–87): petani berutang di Massachusetts barat, yang menghadapi pajak negara bagian yang berat dan kehilangan lahan, menutup pengadilan dan pada Januari 1787 berbaris menuju gudang senjata federal di Springfield. Kongres tidak punya tentara atau uang untuk menanggapi; negara bagian menumpasnya dengan milisi yang dibiayai swasta. Bagi banyak pemimpin, ini membuktikan bahwa pemerintah nasional terlalu lemah, dan ini membantu mendatangkan para delegasi ke Philadelphia pada Mei 1787.</p>`,
    cam: { target: [ST.articles, 1.8, 0], az: -4, el: 30, dist: 42 }, lit: 'votes', look: {}, scene: 'articles',
    fig: "Dua belas dari tiga belas tidak cukup",
  },
  {
    kicker: '1.5', title: "Konvensi Konstitusi", sub: "kompromi yang memungkinkannya terwujud",
    body: `
      <p class="lede">Para delegasi yang bertemu di Philadelphia dari Mei hingga September 1787 mengganti Anggaran Dasar, bukan merevisinya. Kesepakatan tercapai melalui kompromi.</p>
      <p><b>Keterwakilan.</b> Virginia Plan memberi negara bagian besar lebih banyak kursi di kedua majelis dari legislatif dua majelis, berdasarkan jumlah penduduk; New Jersey Plan mempertahankan satu majelis dengan satu suara per negara bagian. <b>Kompromi Besar (Connecticut)</b> mengambil keduanya: Dewan Perwakilan berdasarkan jumlah penduduk dan Senat dengan dua senator per negara bagian. Pada gambar, ${M.HOUSE0} kursi Dewan Perwakilan pertama sebagaimana ditetapkan Konstitusi (biru) dan ${M.SENATE0} senator (merah):</p>
      ${seats}
      <p><b>Kompromi Tiga Perlima.</b> Delegasi Selatan ingin orang yang diperbudak dihitung untuk keterwakilan; delegasi Utara tidak. Kursi dan pajak langsung akan dibagi dengan menambahkan ‘tiga perlima dari semua orang lainnya’ pada jumlah penduduk bebas (Pasal I, Bagian 2). Konvensi juga melarang Kongres menghentikan pemasukan orang yang diperbudak sebelum 1808 (Pasal I, Bagian 9).</p>
      <p><b>Electoral College.</b> Alih-alih dipilih oleh Kongres atau melalui suara rakyat nasional, setiap negara bagian menunjuk elektor sebanyak jumlah senator ditambah perwakilannya, yang memilih presiden.</p>
      <p><b>Amendemen.</b> Para perumus membuat Konstitusi dapat diubah, tetapi hanya dengan kesepakatan luas (Pasal V, halaman 1.6).</p>`,
    cam: { target: [ST.compromise, 2.0, 0], az: -14, el: 14, dist: 42 }, lit: 'senate', look: {}, scene: 'compromise',
    fig: "Dua majelis, dua aturan",
  },
  {
    kicker: '1.5', title: "Ratifikasi Konstitusi AS", sub: "Federalis, Anti-Federalis, dan sembilan negara bagian",
    body: `
      <p class="lede">Pasal VII menetapkan aturannya sendiri: ‘The Ratification of the Conventions of nine States, shall be sufficient for the Establishment of this Constitution between the States so ratifying the Same.’</p>
      <p>Sembilan, bukan tiga belas: aturan suara bulat dalam Articles dikesampingkan begitu saja, dan rakyat dimintai pendapat melalui konvensi khusus, bukan melalui legislatif negara bagian.</p>
      <p>Kaum <b>Federalis</b> (Hamilton, Madison, Jay, yang menulis sebagai ‘Publius’ dalam Federalist Papers) membela Konstitusi. Kaum <b>Anti-Federalis</b> (Brutus, Patrick Henry) khawatir akan pemerintah nasional yang jauh dan tanpa piagam hak. Pertarungannya ketat di negara bagian besar: Massachusetts ${S[5].vote}, Virginia ${S[9].vote}, New York ${S[10].vote}.</p>
      ${ratTable}
      <p>${NH.name} menjadi yang kesembilan, pada ${M.dateStr(NH.date)}, yang menetapkan berlakunya Konstitusi. Virginia dan New York, yang terlalu besar untuk ditinggalkan, menyusul dalam beberapa pekan. Pemerintahan baru dimulai pada 1789. North Carolina dan Rhode Island baru bergabung setelah pemerintahan berjalan, dan Rhode Island pada ${S[12].vote}.</p>
      <p>Beberapa negara bagian meratifikasi dengan pemahaman bahwa amendemen akan menyusul. Madison mengusulkannya di Kongres Pertama; sepuluh diratifikasi pada 15 Desember 1791: <b>Bill of Rights</b>, kemenangan abadi kaum Anti-Federalis.</p>
      <p>Kompromi-kompromi itu meninggalkan beberapa pertanyaan terbuka. Perdebatan lama tentang kekuasaan nasional, kekuasaan negara bagian, dan hak individu terus berlanjut dalam perdebatan seperti pengawasan pemerintah setelah serangan 9/11 dan peran pemerintah nasional dalam sekolah negeri.</p>
`,
    cam: { target: [ST.ratify - 0.6, 1.2, 0], az: -3, el: 4, dist: 50 }, lit: 'ratified', look: {}, scene: 'ratify',
    fig: "Sembilan untuk menjadikannya hukum",
  },
  {
    kicker: '1.6', title: "Prinsip-prinsip pemerintahan Amerika", sub: "pemisahan kekuasaan, checks and balances, Federalist 51",
    body: `
      <p class="lede"><b>Pemisahan kekuasaan</b> menyerahkan pembuatan, pelaksanaan, dan penghakiman hukum kepada tiga cabang yang berbeda. <b>Checks and balances</b> memberi setiap cabang cara untuk membatasi cabang lainnya.</p>
      ${q("Seandainya manusia adalah malaikat, pemerintahan tidak diperlukan. Seandainya malaikat memerintah manusia, tidak perlu ada kendali dari luar maupun dari dalam atas pemerintah. Dalam menyusun pemerintahan yang dijalankan oleh manusia atas manusia, kesulitan besarnya ada di sini: pertama-tama kamu harus membuat pemerintah mampu mengendalikan yang diperintah; lalu kamu harus mewajibkannya mengendalikan dirinya sendiri.", "Federalist No. 51 (Madison)")}
      <p>Metodenya: ‘Ambisi harus dibuat melawan ambisi.’ Beri setiap cabang sarana dan motif untuk melawan yang lain. Gambar mengirimkan pengawasan itu satu per satu:</p>
      <ul>${M.CHECKS.map(c => `<li><b>${c.name}</b>: ${c.text} <i>Membutuhkan</i>: ${c.vote}.</li>`).join('')}</ul>
      <p>Lainnya: Senat menyetujui perjanjian dengan dua pertiga suara; Kongres mengendalikan anggaran (kekuasaan dompet) dan menyatakan perang, sementara presiden adalah panglima tertinggi.</p>
      <p>Federalist 51 menambahkan federalisme pada rancangan ini: ‘kekuasaan yang diserahkan oleh rakyat mula-mula dibagi antara dua pemerintahan yang berbeda, lalu bagian yang diberikan kepada masing-masing dibagi lagi di antara departemen-departemen yang berbeda dan terpisah. Maka timbullah rangkap pengamanan bagi hak-hak rakyat.’</p>`,
    cam: { target: [ST.checks - 0.8, 3.6, 0], az: 12, el: 14, dist: 54 }, lit: 'check', look: {}, scene: 'checks',
    fig: "Ambisi melawan ambisi",
  },
  {
    kicker: '1.5', title: "Mengamendemen Konstitusi", sub: "Pasal V: dua cara mengusulkan, dua cara meratifikasi",
    body: `
      <p class="lede">Pasal V memungkinkan perubahan, tetapi hanya dengan dukungan supermayoritas pada dua tahap: pengusulan di tingkat nasional, ratifikasi oleh negara bagian.</p>
      ${q("Kongres, setiap kali dua pertiga dari kedua Majelis menganggapnya perlu, akan mengusulkan Amandemen atas Konstitusi ini, atau, atas Permohonan Badan Legislatif dari dua pertiga Negara Bagian, akan menyelenggarakan Konvensi untuk mengusulkan Amandemen, yang … akan berlaku … bila diratifikasi oleh Badan Legislatif dari tiga perempat Negara Bagian, atau oleh Konvensi di tiga perempat dari padanya …", "Konstitusi, Pasal V")}
      <table class="data"><tr><th>tahap</th><th>jalur</th><th>ambang batas</th></tr>
        <tr><td>mengusulkan</td><td>Kongres</td><td>dua pertiga dari kedua majelis</td></tr>
        <tr><td>mengusulkan</td><td>konvensi nasional</td><td>diadakan atas permintaan dua pertiga badan legislatif negara bagian</td></tr>
        <tr><td>meratifikasi</td><td>badan legislatif negara bagian</td><td>tiga perempat negara bagian</td></tr>
        <tr><td>meratifikasi</td><td>konvensi negara bagian</td><td>tiga perempat negara bagian</td></tr></table>
      <p>Dengan ${M.AMEND.states} negara bagian, tiga perempat adalah ${M.NEED_STATES}: pada gambar, amandemen yang diusulkan Kongres diteruskan ke badan legislatif negara bagian dan membutuhkan ${M.NEED_STATES} dari ${M.AMEND.states} kotak. Tiga belas negara bagian dapat menghalangi amandemen apa pun.</p>
      <p>Seluruh ${M.AMEND.ratified} amandemen diusulkan oleh Kongres; konvensi nasional belum pernah diadakan. Semuanya kecuali satu diratifikasi oleh badan legislatif negara bagian; Amandemen Kedua Puluh Satu (1933, yang mengakhiri Prohibisi) diserahkan kepada konvensi negara bagian.</p>
      <p>Prosesnya bersifat <b>federal</b> secara rancangan: negara bagian, bukan penduduk nasional, yang meratifikasi. Inilah sebabnya amandemen begitu sedikit.</p>`,
    cam: { target: [ST.amend + 0.2, 2.4, 0], az: -4, el: 8, dist: 56 }, lit: 'states50', look: {}, scene: 'amend',
    fig: "Dua pertiga, lalu tiga perempat",
  },
  {
    kicker: '1.7', title: "Negara bagian dan pemerintah federal", sub: "kekuasaan eksklusif, kekuasaan yang dicadangkan, dan kekuasaan konkuren; Federalist 39",
    body: `
      <p class="lede"><b>Federalisme</b> membagi kekuasaan antara pemerintah nasional dan pemerintah negara bagian, masing-masing dengan kekuasaannya sendiri atas rakyat yang sama.</p>
      <ul>
        <li>Kekuasaan <b>eksklusif</b> (yang didelegasikan, atau yang disebutkan secara tegas) hanya dimiliki pemerintah nasional: mencetak uang, menyatakan perang, membuat perjanjian, mengatur perdagangan antarnegara bagian dan luar negeri.</li>
        <li>Kekuasaan yang <b>dicadangkan</b> tetap berada pada negara bagian, menurut Amandemen Kesepuluh: ‘Kekuasaan yang tidak didelegasikan kepada Amerika Serikat oleh Konstitusi, dan tidak dilarang olehnya bagi Negara Bagian, dicadangkan bagi masing-masing Negara Bagian, atau bagi rakyat.’ Pemilu, pemerintah daerah, perdagangan di dalam satu negara bagian, dan <b>kekuasaan polisi</b> atas kesehatan, keselamatan, moral, dan pendidikan.</li>
        <li>Kekuasaan <b>konkuren</b> dimiliki keduanya: memungut pajak, meminjam uang, membuat dan menegakkan hukum, membentuk pengadilan. Pada gambar, kekuasaan ini mencakup kedua tingkat.</li>
      </ul>
      <p><b>Federalist No. 39</b> karya Madison menjawab tuduhan bahwa Konstitusi menciptakan pemerintah nasional yang ‘terkonsolidasi’:</p>
      ${q("Karena itu, Konstitusi yang diusulkan ini, secara tegas, bukan Konstitusi nasional maupun federal, melainkan perpaduan keduanya.", "Federalist No. 39 (Madison)")}
      <p>Nasional, karena bertindak langsung atas individu dan DPR (House) mewakili rakyat; federal, karena negara bagian meratifikasinya, Senat mewakili mereka, dan yurisdiksinya ‘hanya meluas pada hal-hal tertentu yang disebutkan, dan menyisakan bagi berbagai Negara Bagian kedaulatan sisa yang tak dapat diganggu gugat atas semua hal lain.’</p>`,
    cam: { target: [ST.levels, 2.6, 0], az: -14, el: 16, dist: 46 }, lit: 'powers', look: {}, scene: 'levels',
    fig: "Di mana setiap kekuasaan berada",
  },
  {
    kicker: '1.7', title: "Uang dan mandat", sub: "federalisme fiskal: hibah, persyaratan, dan mandat",
    body: `
      <p class="lede">Pemerintah nasional mengumpulkan sebagian besar uang pajak. <b>Federalisme fiskal</b> memakai uang itu (hibah bantuan) dan kewajiban (mandat) untuk mengarahkan apa yang dilakukan negara bagian.</p>
      <ul>
        <li><b>Bagi hasil pendapatan</b> memberikan uang dengan hampir tanpa batasan penggunaan; ini bentuk yang paling jarang dipakai (programnya pada 1972–86 berakhir).</li>
        <li><b>Hibah kategoris</b> membiayai tujuan yang sempit, dengan persyaratan (ikatan) tentang cara uang dibelanjakan. Sebagian besar bantuan federal datang dengan cara ini. Ikatan memberi Washington kendali.</li>
        <li><b>Hibah blok</b> membiayai bidang yang luas (pembangunan komunitas, layanan sosial) dan membiarkan negara bagian memutuskan caranya. Negara bagian lebih menyukainya. Reformasi kesejahteraan 1996 mengubah program bantuan tunai utama menjadi hibah blok, TANF.</li>
        <li><b>Mandat</b> adalah kewajiban. Mandat yang didanai disertai uang; <b>mandat tanpa dana</b> tidak, sehingga negara bagian membayar sendiri untuk mematuhinya. Americans with Disabilities Act (1990) adalah contoh yang umum. Kongres membatasi mandat baru dengan Unfunded Mandates Reform Act tahun 1995.</li>
      </ul>
      <p>Persyaratan dapat melampaui tujuan hibah. National Minimum Drinking Age Act (1984) menahan sebagian dana jalan raya federal suatu negara bagian kecuali negara bagian itu menetapkan usia minum 21 tahun. Dalam <i>South Dakota v. Dole</i> (1987, 7–2), Mahkamah mengesahkannya: kehilangan 5 persen dana adalah dorongan, bukan paksaan. Dalam <i>NFIB v. Sebelius</i> (2012), Mahkamah menilai batasnya terlampaui: mengancam seluruh dana Medicaid yang sudah ada milik negara bagian demi memaksa perluasan Medicaid dalam Affordable Care Act bersifat memaksa.</p>
      <p>Pada gambar: lima koin, masing-masing dengan talinya sendiri (kategoris), satu jumlah besar pada tali yang longgar (blok), dan sebuah perintah tanpa uang (mandat tanpa dana).</p>`,
    cam: { target: [ST.grants, 3.2, 0], az: -6, el: 8, dist: 42 }, lit: 'strings', look: {}, scene: 'grants',
    fig: "Uang dengan syarat",
  },
  {
    kicker: '1.8', title: "McCulloch v. Maryland (1819)", sub: "kekuasaan tersirat dan supremasi nasional",
    body: `
      <p class="lede">Konstitusi mendaftar kekuasaan Kongres, lalu menambahkan satu yang meregangkannya: klausul <b>perlu dan patut</b> (klausul elastis).</p>
      ${q("Untuk membuat segala Undang-Undang yang perlu dan patut guna melaksanakan Kekuasaan-kekuasaan di atas, dan segala Kekuasaan lain yang diberikan oleh Konstitusi ini kepada Pemerintah Amerika Serikat, atau kepada Departemen atau Pejabat mana pun di dalamnya.", "Pasal I, Bagian 8, klausul 18")}
      <p><b>Fakta.</b> Kongres mendirikan Second Bank of the United States pada 1816. Maryland memajaki uang kertas cabang bank itu di Baltimore; kasirnya, James McCulloch, menolak membayar.</p>
      <p><b>Putusan</b> (bulat, Ketua Mahkamah Marshall): (1) Kongres boleh mendirikan bank itu. Tidak ada klausul yang menyebut bank, tetapi bank adalah sarana untuk menjalankan kekuasaan yang disebutkan secara tegas (memungut pajak, meminjam, mengatur perdagangan, membentuk angkatan bersenjata): sebuah <b>kekuasaan tersirat</b>. ‘Biarlah tujuannya sah, biarlah berada dalam lingkup konstitusi, dan semua sarana yang sesuai, yang jelas cocok untuk tujuan itu, yang tidak dilarang, tetapi selaras dengan bunyi dan semangat konstitusi, adalah konstitusional.’ (2) Maryland tidak boleh memajakinya. Menurut <b>klausul supremasi</b> (Pasal VI), Konstitusi dan undang-undang federal ‘menjadi Hukum Tertinggi Negeri’, dan ‘kekuasaan memajaki mencakup kekuasaan menghancurkan’.</p>
      <p>Pada gambar: bank bertumpu pada pilar-pilar kekuasaan yang disebutkan; pajak Maryland ditolak di klausul supremasi.</p>
      <p><b>Mengapa penting:</b> pembacaan luas atas kekuasaan nasional, dan hukum nasional di atas hukum negara bagian. Jawaban kaum Federalis atas ketakutan Brutus, yang diselesaikan oleh Mahkamah.</p>`,
    cam: { target: [ST.implied + 1.4, 2.8, 0], az: -8, el: 10, dist: 52 }, lit: 'bank', look: {}, scene: 'implied',
    fig: "Kekuasaan tersirat, dan supremasi",
  },
  {
    kicker: '1.8', title: "Klausul perdagangan dan United States v. Lopez", sub: "sejauh mana kekuasaan nasional menjangkau",
    body: `
      <p class="lede">Kongres boleh ‘mengatur Perdagangan dengan Negara-negara asing, dan di antara berbagai Negara Bagian, dan dengan Suku-suku Indian’ (Pasal I, Bagian 8). Sejak 1930-an, Mahkamah menafsirkan ‘di antara berbagai Negara Bagian’ begitu luas sehingga mencakup hampir semua kegiatan.</p>
      <p><b><i>United States v. Lopez</i></b> (1995, 5–4, Ketua Mahkamah Rehnquist). Seorang siswa tingkat akhir SMA di Texas membawa pistol ke sekolah dan didakwa berdasarkan Gun-Free School Zones Act tahun 1990. Putusan: undang-undang itu melampaui kekuasaan perdagangan. Membawa pistol di dekat sekolah bukan kegiatan ekonomi yang, melalui pengulangan, berpengaruh besar pada perdagangan antarnegara bagian; itu urusan kekuasaan polisi negara bagian. Untuk pertama kalinya sejak 1930-an, Mahkamah membatalkan undang-undang federal karena melampaui klausul perdagangan, tanda adanya pembatasan baru atas kekuasaan federal.</p>
      <p>Bandingkan dengan <i>Gonzales v. Raich</i> (2005, 6–3): Controlled Substances Act boleh melarang mariyuana yang ditanam di rumah untuk keperluan medis menurut hukum California, karena menanamnya merupakan bagian dari satu golongan kegiatan ekonomi, yaitu pasar nasional, yang boleh diatur Kongres. Gambar menguji kedua undang-undang itu terhadap klausul tersebut: satu punya kaitan ekonomi (pasaknya) dan bertahan; satu tidak dan runtuh.</p>
      <p>Dua amandemen membingkai perselisihan ini. <b>Amandemen Kesepuluh</b> mencadangkan kekuasaan yang tidak didelegasikan bagi negara bagian (dasar bagi pembatasan seperti <i>Printz v. United States</i>, 1997: Kongres tidak boleh memerintahkan petugas negara bagian menjalankan pemeriksaan latar belakang federal). <b>Amandemen Keempat Belas</b> (1868) mengikat negara bagian: ‘tidak pula suatu Negara Bagian boleh merampas kehidupan, kebebasan, atau harta benda siapa pun tanpa proses hukum yang semestinya; tidak pula menolak perlindungan hukum yang setara bagi siapa pun dalam yurisdiksinya’, dan melaluinya pengadilan federal menerapkan sebagian besar Bill of Rights pada negara bagian (Bab 3).</p>`,
    cam: { target: [ST.commerce, 3.4, 0], az: -6, el: 8, dist: 30 }, lit: 'law', look: {}, scene: 'commerce',
    fig: "Apakah itu bertumpu pada perdagangan?",
  },
  {
    kicker: '1.9', title: "Federalisme dalam praktik", sub: "dari layer cake ke marble cake, lalu kembali ke arah negara bagian",
    body: `      <p class="lede">Keseimbangan antartingkat pemerintahan telah bergeser mengikuti zaman, dan federalisme membuat setiap perebutan kebijakan punya beberapa arena untuk dimenangkan.</p>
      <p><b>Federalisme dual</b> (kue lapis): masing-masing tingkat berdaulat di bidangnya sendiri, lapisan-lapisannya terpisah, pola yang berlaku sepanjang sebagian besar abad ke-1800-an. <b>Federalisme kooperatif</b> (kue marmer): tingkat-tingkat itu bercampur dalam program yang sama, dana dan aturan nasional mengalir melalui administrasi negara bagian, sejak New Deal tahun 1930-an dan Great Society tahun 1960-an. Gambar ini mencampurkan yang satu ke yang lain, lalu mengembalikannya.</p>
      <p><b>Devolusi</b> mengembalikan tanggung jawab kepada negara bagian: hibah blok, reformasi kesejahteraan 1996, dan putusan seperti <i>Lopez</i>.</p>
      <p>Federalisme dalam praktik:</p>
      <ul>
        <li><b>Banyak pintu akses.</b> Kelompok yang kalah di Kongres bisa mencoba legislatif negara bagian, gubernur, pengadilan negara bagian, atau pemungutan suara langsung (ballot measure).</li>
        <li><b>Negara bagian sebagai laboratorium</b>: kebijakan berbeda-beda, dan yang berhasil menyebar. Banyak negara bagian telah melegalkan mariyuana, padahal menurut hukum federal mariyuana tetap zat terkontrol; <i>Raich</i> berarti hukum federal tetap berlaku di sana.</li>
        <li><b>Krisis bersama.</b> Penanganan bencana, pandemi, dan sistem jalan raya membutuhkan kedua tingkat: siapa yang memimpin dan siapa yang membayar adalah persoalan federalisme.</li>
      </ul>
      <p>Soal ujian memberikan sebuah skenario dan menanyakan tingkat mana yang bertindak, berdasarkan klausul atau amendemen mana, dan apakah undang-undang federal itu akan bertahan menghadapi gugatan seperti <i>Lopez</i>.</p>`,
    cam: { target: [ST.cake, 2.6, 0], az: -12, el: 18, dist: 26 }, lit: 'cake', look: {}, scene: 'cake',
    fig: "Kue lapis, kue marmer",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const chk = s => M.CHECKS[M.checkAt(s).k];
const facW = s => M.facW(M.U(s, 'fac'));
const art = s => M.U(s, 'articles');
const rat = s => M.ratCount(M.U(s, 'ratify'));
export const PLATES = {
  charter: { text: "Konstitusi: setiap cabang kekuasaan ada karena Konstitusi memberinya kekuasaan, dan hanya sejauh yang diberikannya.", facts: () => [['signed', "17 September 1787"], ["berlaku", `${M.dateStr(NH.date)} (negara bagian kesembilan)`]] },
  congress: { text: "Pasal I: Kongres membuat undang-undang. Dua majelis, masing-masing mengawasi yang lain: sebuah rancangan undang-undang harus lolos di keduanya.", facts: () => [["DPR", "berdasarkan jumlah penduduk; masa jabatan dua tahun"], ["Senat", "dua per negara bagian; masa jabatan enam tahun"]] },
  pres: { text: "Pasal II: presiden melaksanakan undang-undang, memimpin angkatan bersenjata, membuat perjanjian, dan mencalonkan hakim, masing-masing dengan pengawasan yang menyertainya.", facts: () => [["mengawasi Kongres", 'veto'], ["diawasi oleh", "veto override, pemakzulan, persetujuan Senat"]] },
  court: { text: "Pasal III: pengadilan federal memutus perkara berdasarkan Konstitusi dan hukum federal. Para hakim menjabat selama berkelakuan baik, sehingga terlindung dari cabang-cabang lain.", facts: () => [['checks', "uji materi oleh pengadilan (judicial review) (Marbury v. Madison, 1803)"], ["diawasi oleh", "penunjukan, konfirmasi, pemakzulan"]] },
  check: { text: "Mekanisme pengawasan yang kini berpindah dari satu cabang ke cabang lain.", facts: s => { const c = chk(s); return [['check', c.name], ['needs', c.vote], ['', c.text]]; } },
  people: { text: "Rakyat: dalam kata-kata Deklarasi, ‘dianugerahi oleh Penciptanya hak-hak tertentu yang tak dapat dicabut’.", facts: () => [['rights', "hidup, kebebasan, pencarian kebahagiaan"]] },
  consent: { text: "Persetujuan dari yang diperintah: sumber ‘kekuasaan yang sah’ pemerintah, diberikan, dan dalam gambar ini ditarik kembali.", facts: s => [['now', M.contractStep(M.U(s, 'contract'))]] },
  gov: { text: "Pemerintah, dibentuk untuk menjamin hak-hak. Menurut Deklarasi, bila pemerintah merusak tujuan itu, rakyat berhak mengubah atau menghapusnya.", facts: s => [['now', M.contractStep(M.U(s, 'contract'))]] },
  part: { text: "Demokrasi partisipatif: partisipasi luas dalam politik dan masyarakat sipil; pengaruh datang dari semua orang.", facts: () => [['examples', "inisiatif pemungutan suara, referendum, pertemuan warga (town meeting)"]] },
  plur: { text: "Demokrasi pluralis: aktivisme berbasis kelompok; kelompok-kelompok bersaing, dan kebijakan adalah hasil persaingan mereka.", facts: () => [['examples', "kelompok kepentingan, lobi, koalisi"]] },
  elite: { text: "Demokrasi elite: partisipasi terbatas; segelintir orang yang lebih berpendidikan dan lebih kaya memegang pengaruh.", facts: () => [['examples', "Electoral College; senator dipilih oleh legislatif negara bagian sebelum 1913"]] },
  republic: { text: "Republik: cakupannya membesar dari kecil ke besar. Ilustrasi argumen Madison dengan jumlah rekaan.", facts: s => { const sz = M.facSizes(facW(s)); return [['people', `${sz.reduce((a, b) => a + b)}`], ['factions', `${sz.filter(n => n > 0).length}`]]; } },
  faction: { text: "Satu faksi, tetap 22 orang yang sama: mayoritas di republik kecil, minoritas kecil di republik besar.", facts: s => [["porsinya", pc(M.facShare(facW(s)))], ["mayoritas?", M.facShare(facW(s)) > 0.5 ? 'yes' : 'no']] },
  others: { text: "Faksi-faksi lain: di republik besar, banyak kepentingan, tak satu pun mampu menguasai mayoritas sendirian.", facts: s => { const sz = M.facSizes(facW(s)); return [["faksi lain", `${sz.filter(n => n > 0).length - 1}`]]; } },
  share: { text: "Bagian faksi itu dari seluruh penduduk, dibandingkan dengan 50% yang dibutuhkan untuk mayoritas.", facts: s => [['share', pc(M.facShare(facW(s)))], ["republik kecil", pc(SMALL)], ["republik besar", pc(LARGE)]] },
  states13: { text: "Tiga belas negara bagian, masing-masing berdaulat. Articles of Confederation adalah ‘liga persahabatan yang teguh’, bukan pemerintah atas individu.", facts: () => [["undang-undang penting", `${M.ART.laws} dari 13 negara bagian`], ['amendments', "semua 13"]] },
  confed: { text: "Kongres Konfederasi: satu majelis, satu suara per negara bagian. Kongres tidak dapat memungut pajak, mengatur perdagangan antarnegara bagian, atau menegakkan hukumnya.", facts: () => [['executive', 'none'], ["pengadilan nasional", 'none'], ["berlaku", "1 Maret 1781"]] },
  votes: { text: "Sebuah amendemen atas Articles (di sini, bea impor 1781, disederhanakan): dua belas setuju, Rhode Island menolak, dan amendemen gagal.", facts: s => [['voted', `${M.artVoted(art(s))} dari 13`], ['agree', `${M.artYes(art(s))}`], ['needed', `${M.ART.need}`]] },
  house: { text: "DPR (House), menurut jumlah penduduk: kursi DPR pertama sebagaimana ditetapkan Pasal I, Bagian 2, sampai sensus pertama.", facts: () => [['seats', `${M.HOUSE0}`], ['most', "Virginia, 10"], ['fewest', "Delaware dan Rhode Island, 1"]] },
  senate: { text: "Senat: dua per negara bagian, sehingga negara bagian kecil setara dengan yang besar di sini. Kompromi Besar (Connecticut).", facts: () => [['senators', `${M.SENATE0}`], ["dipilih oleh", "legislatif negara bagian sampai Amendemen Ketujuh Belas (1913)"]] },
  row13: { text: "Tiga belas negara bagian, dari utara ke selatan.", facts: () => [['states', '13']] },
  ratified: { text: "Setiap blok negara bagian turun pada hari konvensinya meratifikasi. Merah: sembilan yang mendirikannya; biru: empat sesudahnya.", facts: s => { const k = rat(s); return k ? [['ratified', `${k} dari 13`], ['latest', `${S[k - 1].name}, ${M.dateStr(S[k - 1].date)}`], ...(S[k - 1].vote ? [['vote', S[k - 1].vote]] : [])] : [['ratified', "0 dari 13"]]; } },
  nine: { text: "Pasal VII: sembilan konvensi negara bagian sudah cukup untuk memberlakukan Konstitusi di antara negara bagian yang meratifikasinya.", facts: () => [['ninth', `${NH.name}, ${M.dateStr(NH.date)}`], ['vote', NH.vote]] },
  propose: { text: "Tahap satu: pengusulan, oleh dua pertiga kedua majelis Kongres, atau oleh konvensi yang diadakan atas permintaan dua pertiga legislatif negara bagian (belum pernah dipakai).", facts: () => [["Kongres", "dua pertiga dari masing-masing majelis"], ['convention', "tidak pernah dipanggil"]] },
  ratify3: { text: "Tahap dua: ratifikasi oleh tiga perempat negara bagian, melalui legislatif atau konvensi khusus mereka. Kongres yang memilih.", facts: () => [["negara bagian yang dibutuhkan", `${M.NEED_STATES} of ${M.AMEND.states}`], ["melalui konvensi", "sekali: Amendemen Kedua Puluh Satu"]] },
  paths: { text: "Empat jalur melalui Pasal V. Setiap satu dari 27 amendemen melewati Kongres.", facts: () => [['amendments', `${M.AMEND.ratified}`]] },
  states50: { text: "Lima puluh negara bagian; tiga perempat di antaranya harus meratifikasi. Tiga belas dapat menghalangi.", facts: s => [['ratified', `${M.amendU(M.U(s, 'amend')).states}`], ['needed', `${M.NEED_STATES}`]] },
  national: { text: "Pemerintah nasional: kekuasaan yang didelegasikan Konstitusi, baik yang disebutkan (enumerated) maupun yang tersirat melalui klausul necessary and proper.", facts: () => [['exclusive', M.POWERS.exclusive.join('; ')]] },
  statelvl: { text: "Negara bagian: setiap kekuasaan yang tidak didelegasikan kepada pemerintah nasional dan tidak dilarang bagi mereka (Amendemen Kesepuluh), termasuk kekuasaan kepolisian (police powers).", facts: () => [['reserved', M.POWERS.reserved.join('; ')]] },
  powers: { text: "Setiap kekuasaan di tempatnya: eksklusif (merah, nasional), tersisa (biru, negara bagian), konkuren (merah dan biru, keduanya).", facts: () => [['concurrent', M.POWERS.concurrent.join('; ')]] },
  treasury: { text: "Pemerintah nasional, yang mengumpulkan sebagian besar pendapatan pajak dan menyalurkan sebagian ke negara bagian.", facts: () => [['tools', "hibah bantuan, mandat"]] },
  three: { text: "Tiga negara bagian, masing-masing menerima satu instrumen.", facts: s => [['now', M.GRANTS[M.grantAt(s).k].name]] },
  money: { text: "Hibah (grants-in-aid): uang dari pemerintah nasional kepada negara bagian.", facts: () => [['categorical', "tujuan sempit, syarat ketat"], ['block', "tujuan luas, kebijakan di tangan negara bagian"]] },
  strings: { text: "Syaratnya: banyak persyaratan pada hibah kategorial, satu yang longgar pada hibah blok, dan mandat tanpa dana yang isinya syarat semata tanpa uang.", facts: s => { const g = M.GRANTS[M.grantAt(s).k]; return [['now', g.name], ['', g.text]]; } },
  enumerated: { text: "Kekuasaan yang disebutkan (enumerated) dalam Pasal I, Bagian 8, yang menjadi dasar Marshall untuk membenarkan bank itu.", facts: () => [['pillars', M.MCC.pillars.join('; ')]] },
  bank: { text: "Second Bank of the United States: tidak ada klausul yang menyebutnya, tetapi bank itu sarana yang necessary and proper untuk tujuan-tujuan yang disebutkan, yaitu kekuasaan tersirat.", facts: () => [['case', "McCulloch v. Maryland (1819)"], ['vote', M.MCC.vote], ['opinion', "Ketua Mahkamah Agung Marshall"]] },
  maryland: { text: "Maryland, yang memajaki bank itu. Negara bagian tidak boleh memajaki instrumen pemerintah nasional.", facts: () => [['held', "‘kekuasaan memajaki mencakup kekuasaan menghancurkan’"]] },
  supremacy: { text: "Pasal VI: Konstitusi, undang-undang federal, dan perjanjian adalah ‘hukum tertinggi negeri ini’; hukum negara bagian mengalah bila bertentangan.", facts: () => [["digunakan dalam", "McCulloch, untuk membatalkan pajak Maryland"]] },
  commerceclause: { text: "Klausul perdagangan (commerce clause): Kongres boleh mengatur perdagangan antarnegara bagian. Jangkauannya menentukan seberapa jauh undang-undang federal boleh menjangkau.", facts: () => [['text', "Pasal I, Bagian 8, klausul 3"]] },
  law: { text: "Undang-undang federal diuji berdasarkan klausul perdagangan. Undang-undang yang mengatur kegiatan ekonomi yang berdampak besar pada perdagangan antarnegara bagian dipertahankan; yang tidak, dibatalkan.", facts: s => { const c = M.COM[M.comAt(s).k]; return [['law', c.name], ['case', `${c.case} (${c.year})`], ['vote', c.vote], ['held', c.holds ? "dalam kekuasaan perdagangan" : "di luar kekuasaan perdagangan"], ['why', c.why]]; } },
  cake: { text: "Merah nasional, biru negara bagian: lapisan terpisah dalam federalisme dual, bercampur seperti marmer dalam federalisme kooperatif.", facts: s => [['now', M.cakeW(M.U(s, 'cake')) < 0.5 ? "dual (kue lapis)" : "kooperatif (kue marmer)"]] },
  plate: { text: "Satu Konstitusi di bawah kedua tingkat pemerintahan.", facts: () => [['framework', "Konstitusi"]] },
};

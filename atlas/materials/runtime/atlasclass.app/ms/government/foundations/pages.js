// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the document's own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from a required document, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const S = M.STATES, NH = M.NINTH, F = M.FAC, FN = M.FAC_N;
const SMALL = F.small[0] / FN.small, LARGE = F.large[0] / FN.large;
const ratTable = `<table class="data"><tr><th></th><th>negeri</th><th>meratifikasi</th></tr>${S.map((s, i) => `<tr><td>${i + 1}</td><td>${s.name}</td><td>${M.dateStr(s.date)}</td></tr>`).join('')}</table>`;
const seats = `<table class="data"><tr>${S.slice().sort((a, b) => b.seats - a.seats).slice(0, 4).map(s => `<th>${s.ab}</th>`).join('')}<th>…</th><th>DE</th><th>RI</th></tr><tr>${S.slice().sort((a, b) => b.seats - a.seats).slice(0, 4).map(s => `<td>${s.seats}</td>`).join('')}<td></td><td>1</td><td>1</td></tr></table>`;
const ck = k => M.CHECKS.find(c => c.key === k);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Asas demokrasi Amerika", sub: "Perlembagaan dan federalisme",
    body: `
      <p class="lede">Perlembagaan perlu menyelesaikan dua masalah sekaligus: menjadikan kerajaan nasional cukup kuat untuk memerintah, dan menghalangnya daripada menjadi cukup kuat untuk mengancam hak rakyat.</p>
      <p>Rajah menunjukkan jawapannya secara ringkas. Kuasa dibahagikan antara tiga cabang, masing-masing berdiri di atas asas yang sama, iaitu Perlembagaan. Kemudian setiap cabang diberi cara untuk menghalang cabang lain: veto, penolakan veto, undi pengesahan, semakan kehakiman, pendakwaan. Perhatikan satu semak dan imbang bergerak pada satu masa.</p>
      <p>Bab ini mengikuti hujah secara berurutan: idea di sebalik demokrasi Amerika (Deklarasi, Ucapan Gettysburg), jenis demokrasi yang dipertimbangkan oleh para penggubal, kegagalan Articles of Confederation, kompromi dan pertikaian tentang ratifikasi, prinsip yang terkandung dalam Perlembagaan, dan <b>federalisme</b>: bagaimana kuasa dikongsi antara kerajaan nasional dan negeri, serta bagaimana Mahkamah Agung menetapkan garis itu.</p>
      <p>Peperiksaan AP memberikan unit ini wajaran 15–22%. Anda dijangka mengetahui dokumen yang diwajibkan (Declaration of Independence, Gettysburg Address, Articles of Confederation, Constitution, Federalist 10, 39 dan 51, Brutus No. 1; Emancipation Proclamation, yang turut disenaraikan untuk unit ini, terdapat dalam Bab 3) dan dua kes yang diwajibkan (<i>McCulloch v. Maryland</i>, <i>United States v. Lopez</i>), dan menggunakannya pada senario yang belum anda lihat.</p>
    `,
    cam: { target: [ST.checks - 0.4, 3.4, 0], az: -10, el: 12, dist: 54 }, lit: 'check', look: {}, scene: 'checks',
    fig: "Kuasa dibahagikan, dan disemak imbang",
  },
  {
    kicker: '1.1', title: "Cita-cita demokrasi", sub: "hak asasi semula jadi, persetujuan, dan hak untuk mengubah kerajaan",
    body: `
      <p class="lede">Declaration of Independence (1776) menyatakan idea yang menjadi asas kerajaan Amerika, dalam satu ayat yang panjang.</p>
      ${q("We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness.–That to secure these rights, Governments are instituted among Men, deriving their just powers from the consent of the governed, –That whenever any Form of Government becomes destructive of these ends, it is the Right of the People to alter or to abolish it …", "Declaration of Independence")}
      <ul>
        <li><b>Hak asasi semula jadi</b>: hak yang dimiliki manusia sejak lahir, bukan atas kebenaran sesebuah kerajaan (nyawa, kebebasan, harta dalam John Locke; mengejar kebahagiaan dalam Deklarasi).</li>
        <li><b>Kontrak sosial</b>: rakyat bersetuju melepaskan sebahagian kebebasan kepada kerajaan sebagai pertukaran untuk perlindungan hak mereka.</li>
        <li><b>Kedaulatan rakyat</b>: kuasa kerajaan datang daripada rakyat, iaitu persetujuan orang yang diperintah.</li>
      </ul>
      <p>Rajah menjalankan kontrak itu sebagai satu gelung. Persetujuan setiap warganegara (biru) meningkat dan kerajaan (merah) terbentuk daripadanya. Apabila kerajaan menentang hak yang sepatutnya dilindunginya, rakyat menarik balik persetujuan mereka, dan ia menurun: justifikasi Deklarasi untuk kemerdekaan.</p>
    `,
    cam: { target: [ST.contract, 2.6, 0], az: -8, el: 12, dist: 38 }, lit: 'consent', look: {}, scene: 'contract',
    fig: "Kerajaan melalui persetujuan",
  },
  {
    kicker: '1.1', title: "Of the people, by the people, for the people", sub: "Ucapan Gettysburg; republikanisme dan kerajaan terhad",
    body: `
      <p class="lede">Ucapan Gettysburg Lincoln (19 November 1863) menafsirkan Perang Saudara sebagai ujian terhadap cita-cita Deklarasi.</p>
      ${q("Four score and seven years ago our fathers brought forth on this continent, a new nation, conceived in Liberty, and dedicated to the proposition that all men are created equal.", "Gettysburg Address, pembukaan")}
      ${q("… that this nation, under God, shall have a new birth of freedom—and that government of the people, by the people, for the people, shall not perish from the earth.", "Gettysburg Address, penutup")}
      <p>‘Four score and seven years’ (87) sebelum 1863 ialah 1776: Lincoln menyatakan bangsa ini bermula daripada Deklarasi, bukan daripada Perlembagaan, dan menjadikan kesaksamaan sebagai gagasan asasnya. ‘Of the people, by the people, for the people’ ialah kedaulatan rakyat dalam satu baris.</p>
      <p>Peperiksaan menamakan empat cita-cita: hak asasi semula jadi, kontrak sosial, kedaulatan rakyat, dan satu lagi:</p>
      <ul>
        <li><b>Kerajaan terhad</b>: kuasa kerajaan tidak boleh mutlak; ia hanya mempunyai kuasa yang diberikan rakyat, dan mesti mematuhi undang-undang itu sendiri (kedaulatan undang-undang).</li>
        <li>Empat prinsip menjaminnya: pengasingan kuasa, semak dan imbang, federalisme dan <b>republikanisme</b> (rakyat memerintah melalui wakil yang mereka pilih, bukan secara langsung).</li>
      </ul>
      <p>Dalam peperiksaan, kaitkan sesuatu petikan dengan cita-cita yang ditunjukkannya: persetujuan orang yang diperintah dan ‘of the people’ dengan kedaulatan rakyat; ‘unalienable rights’ dengan hak asasi semula jadi.</p>
    `,
    cam: { target: [ST.contract + 0.5, 3.2, 0], az: 8, el: 8, dist: 34 }, lit: 'gov', look: {}, scene: 'contract',
    fig: "Kuasa daripada rakyat",
  },
  {
    kicker: '1.2', title: "Jenis demokrasi", sub: "penyertaan, pluralis dan elit",
    body: `
      <p class="lede">Tiga model menerangkan siapa yang sebenarnya membentuk dasar dalam demokrasi perwakilan. Kerajaan Amerika menunjukkan ketiga-tiganya, dan ketiganya saling bertentangan.</p>
      <ul>
        <li><b>Demokrasi penyertaan</b> menekankan penyertaan luas rakyat dalam politik dan masyarakat sivil. Dalam rajah, pengaruh (merah) bergerak ke dasar daripada setiap warganegara. Hari ini: inisiatif undi dan referendum negeri, apabila pengundi membuat undang-undang secara langsung.</li>
        <li><b>Demokrasi pluralis</b> menekankan aktivisme berasaskan kumpulan: warganegara menyertai kumpulan yang bersaing untuk mempengaruhi dasar. Pengaruh bergerak daripada kumpulan. Hari ini: kumpulan berkepentingan melobi Kongres; hak berhimpun dan membuat petisyen dalam Pindaan Pertama melindunginya.</li>
        <li><b>Demokrasi elit</b> menekankan penyertaan terhad: segelintir orang yang lebih berpendidikan atau lebih kaya memegang pengaruh. Hanya empat orang di atas pentas menghantarnya. Dalam Perlembagaan: Electoral College, dan senator yang dipilih oleh badan perundangan negeri sehingga Pindaan Ketujuh Belas (1913) menjadikan mereka ‘dipilih oleh rakyat’.</li>
      </ul>
      <p>Perlembagaan ditulis untuk membenarkan ketiga-tiganya, dan keseimbangan telah beralih: hak mengundi telah diperluas, pemilihan utama telah membuka pencalonan parti kepada pengundi, dan kumpulan berkepentingan telah bertambah banyak.</p>
      <p>Soalan peperiksaan memerihalkan satu senario (ukuran undi, gabungan kumpulan advokasi, dasar yang dibentuk oleh pakar) dan bertanya model mana yang ditunjukkannya.</p>
    `,
    cam: { target: [ST.models, 2.6, 0], az: -4, el: 16, dist: 62 }, lit: 'plur', look: {}, scene: 'models',
    fig: "Siapa yang menyalurkan pengaruh kepada dasar",
  },
  {
    kicker: '1.3', title: "Kuasa kerajaan dan hak individu", sub: "Federalist 10 dan Brutus No. 1",
    body: `
      <p class="lede">Seberapa besarkah sebuah republik boleh menjadi dan masih melindungi hak? Madison berkata semakin besar semakin baik; Brutus berkata republik sebesar Amerika Syarikat tidak dapat bertahan.</p>
      ${q("By a faction, I understand a number of citizens, whether amounting to a majority or a minority of the whole, who are united and actuated by some common impulse of passion, or of interest …", "Federalist No. 10 (Madison)")}
      <p>Madison (<b>Federalist No. 10</b>): punca puak terletak pada tabiat manusia, ‘the most common and durable source of factions has been the various and unequal distribution of property.’ Untuk menghapuskan puncanya, anda perlu memusnahkan kebebasan, maka ‘relief is only to be sought in the means of controlling its EFFECTS.’ Penawarnya ialah republik yang besar:</p>
      ${q("Extend the sphere, and you take in a greater variety of parties and interests; you make it less probable that a majority of the whole will have a common motive to invade the rights of other citizens …", "Federalist No. 10")}
      <p>Dalam rajah (ilustrasi dengan nombor rekaan), satu puak seramai ${F.small[0]} orang ialah ${pc(SMALL)} daripada republik kecil seramai ${FN.small}: majoriti yang boleh menindas yang lain. Luaskan lingkupnya kepada ${FN.large} orang dalam ${F.large.length} puak dan ${F.large[0]} yang sama menjadi ${pc(LARGE)}.</p>
      <p><b>Brutus No. 1</b>, seorang Anti-Federalis, berhujah sebaliknya: ‘In a republic, the manners, sentiments, and interests of the people should be similar,’ dan ‘a free republic cannot succeed over a country of such immense extent.’ Beliau memberi amaran bahawa klausa perlu dan wajar serta klausa ketuanan akan membolehkan kerajaan nasional menelan negeri-negeri. Beliau lebih suka kuasa disimpan dalam kerajaan negeri yang lebih kecil dan lebih dekat.</p>
    `,
    cam: { target: [ST.fac - 0.4, 1.8, 0], az: -4, el: 22, dist: 48 }, lit: 'faction', look: {}, scene: 'fac',
    fig: "Perluas skop",
  },
  {
    kicker: '1.4', title: "Cabaran Articles of Confederation", sub: "ikatan persahabatan yang kukuh, tetapi terlalu lemah untuk memerintah",
    body: `
      <p class="lede">Kerajaan nasional pertama, di bawah Artikel Konfederasi (berkuat kuasa mulai 1 Mac 1781), dibina untuk mengelakkan kuasa pusat yang kuat. Ia terlalu berjaya mengelakkannya.</p>
      ${q("Setiap negeri mengekalkan kedaulatan, kebebasan dan kemerdekaannya, serta setiap kuasa, bidang kuasa dan hak, yang tidak diwakilkan secara nyata oleh Konfederasi ini kepada Amerika Syarikat, dalam Kongres yang bersidang.", "Articles of Confederation, Perkara II")}
      <p>Negeri-negeri hanya terikat dalam ‘pakatan persahabatan yang teguh’. Kerajaan nasional terdiri daripada satu dewan Kongres, dengan satu undi bagi setiap negeri. Kerajaan ini tidak boleh:</p>
      <ul>
        <li><b>mengenakan cukai</b>: ia hanya boleh meminta wang daripada negeri-negeri, dan mereka sering tidak membayar;</li>
        <li><b>mengawal selia perdagangan</b> antara negeri, yang mengenakan cukai ke atas barangan satu sama lain;</li>
        <li>memegang <b>kuasa eksklusif untuk mencetak wang</b>: negeri-negeri mengeluarkan mata wang sendiri;</li>
        <li>menguatkuasakan undang-undangnya: tiada <b>eksekutif</b> dan <b>tiada sistem mahkamah nasional</b>;</li>
        <li>bertindak dengan mudah: undang-undang utama memerlukan <b>9 daripada 13 negeri</b>, dan pindaan Artikel memerlukan <b>kesemua 13</b>.</li>
      </ul>
      <p>Rajah ini mengulang semula kegagalan sebenar. Pada 1781 Kongres meminta kuasa untuk mengutip duti 5 peratus ke atas import. Sebagai pindaan kepada Artikel, ia memerlukan setiap negeri. Rhode Island menolak pada 1 November 1782 (Virginia kemudian menarik balik persetujuannya, dan Georgia tidak pernah menjawab), dan satu negeri sudah cukup untuk menggagalkannya. Rajah ini memudahkan keadaan: dua belas bersetuju, satu menolak.</p>
      <p><b>Pemberontakan Shays</b> (1786–87): petani yang berhutang di barat Massachusetts, yang menghadapi cukai negeri yang berat dan kehilangan ladang mereka, menutup mahkamah dan pada Januari 1787 berarak ke arsenal persekutuan di Springfield. Kongres tiada tentera atau wang untuk bertindak; negeri menumpaskannya dengan militia yang dibiayai secara persendirian. Bagi ramai pemimpin, ini membuktikan kerajaan nasional terlalu lemah, dan ia membantu membawa perwakilan ke Philadelphia pada Mei 1787.</p>`,
    cam: { target: [ST.articles, 1.8, 0], az: -4, el: 30, dist: 42 }, lit: 'votes', look: {}, scene: 'articles',
    fig: "Dua belas daripada tiga belas tidak mencukupi",
  },
  {
    kicker: '1.5', title: "Constitutional Convention", sub: "kompromi yang memungkinkannya",
    body: `
      <p class="lede">Perwakilan yang bertemu di Philadelphia dari Mei hingga September 1787 menggantikan Artikel itu dan bukannya menyemaknya. Persetujuan dicapai melalui kompromi.</p>
      <p><b>Perwakilan.</b> Pelan Virginia memberi negeri besar lebih banyak kerusi dalam kedua-dua dewan badan perundangan dua dewan, berdasarkan penduduk; Pelan New Jersey mengekalkan satu dewan dengan satu undi bagi setiap negeri. <b>Kompromi Besar (Connecticut)</b> mengambil kedua-duanya: Dewan Perwakilan berdasarkan penduduk dan Senat dengan dua senator bagi setiap negeri. Dalam rajah, ${M.HOUSE0} kerusi Dewan pertama seperti yang ditetapkan oleh Perlembagaan (biru) dan ${M.SENATE0} senator (merah):</p>
      ${seats}
      <p><b>Kompromi Tiga Perlima.</b> Perwakilan selatan mahu orang yang diperhambakan dikira untuk perwakilan; perwakilan utara tidak mahu. Kerusi dan cukai langsung akan diagihkan dengan menambah ‘tiga perlima daripada semua Orang lain’ kepada penduduk bebas (Perkara I, Seksyen 2). Konvensyen itu juga melarang Kongres daripada mengharamkan import orang yang diperhambakan sebelum 1808 (Perkara I, Seksyen 9).</p>
      <p><b>Kolej Pilihan Raya.</b> Dan bukannya pemilihan oleh Kongres atau undi popular nasional, setiap negeri melantik pemilih yang bilangannya sama dengan senator ditambah wakil rakyatnya, dan mereka memilih presiden.</p>
      <p><b>Pindaan.</b> Para penggubal menjadikan Perlembagaan boleh diubah, tetapi hanya dengan persetujuan yang luas (Perkara V, halaman 1.6).</p>`,
    cam: { target: [ST.compromise, 2.0, 0], az: -14, el: 14, dist: 42 }, lit: 'senate', look: {}, scene: 'compromise',
    fig: "Dua dewan, dua peraturan",
  },
  {
    kicker: '1.5', title: "Pengesahan Perlembagaan A.S.", sub: "Federalis, Anti-Federalis, dan sembilan negeri",
    body: `
      <p class="lede">Perkara VII menetapkan peraturannya sendiri: ‘Pengesahan oleh Konvensyen sembilan Negeri adalah mencukupi untuk Penubuhan Perlembagaan ini antara Negeri-negeri yang mengesahkannya.’</p>
      <p>Sembilan, bukan tiga belas: peraturan ssebulat suara dalam Artikel diketepikan begitu sahaja, dan rakyat dimintai pendapat melalui konvensyen khas dan bukannya badan perundangan negeri.</p>
      <p><b>Federalis</b> (Hamilton, Madison, Jay, yang menulis sebagai ‘Publius’ dalam Federalist Papers) menyokong Perlembagaan. <b>Anti-Federalis</b> (Brutus, Patrick Henry) bimbang akan kerajaan nasional yang jauh tanpa piagam hak. Pertandingan di negeri besar sangat sengit: Massachusetts ${S[5].vote}, Virginia ${S[9].vote}, New York ${S[10].vote}.</p>
      ${ratTable}
      <p>${NH.name} ialah yang kesembilan, pada ${M.dateStr(NH.date)}, yang mengukuhkan Perlembagaan. Virginia dan New York, yang terlalu besar untuk ditinggalkan, menyusul dalam beberapa minggu. Kerajaan baharu bermula pada 1789. North Carolina dan Rhode Island hanya menyertai selepas kerajaan berjalan, dan Rhode Island pada ${S[12].vote}.</p>
      <p>Beberapa negeri mengesahkan dengan pemahaman bahawa pindaan akan menyusul. Madison mencadangkannya dalam Kongres Pertama; sepuluh disahkan pada 15 Disember 1791: <b>Bill of Rights</b>, kemenangan berkekalan Anti-Federalis.</p>
      <p>Kompromi itu meninggalkan beberapa persoalan terbuka. Perbahasan lama tentang kuasa nasional, kuasa negeri dan hak individu berterusan dalam isu seperti pengawasan kerajaan selepas serangan 9/11 dan peranan kerajaan nasional dalam sekolah awam.</p>`,
    cam: { target: [ST.ratify - 0.6, 1.2, 0], az: -3, el: 4, dist: 50 }, lit: 'ratified', look: {}, scene: 'ratify',
    fig: "Sembilan untuk menjadikannya undang-undang",
  },
  {
    kicker: '1.6', title: "Prinsip kerajaan Amerika", sub: "pengasingan kuasa, semak dan imbang, Federalist 51",
    body: `
      <p class="lede"><b>Pengasingan kuasa</b> memberikan pembuatan, pelaksanaan dan penghakiman undang-undang kepada tiga cabang yang berbeza. <b>Semak dan imbang</b> memberi setiap cabang cara untuk mengehadkan cabang lain.</p>
      ${q("Jika manusia itu malaikat, tiada kerajaan diperlukan. Jika malaikat memerintah manusia, tiada kawalan luaran mahupun dalaman ke atas kerajaan diperlukan. Dalam membentuk kerajaan yang ditadbir oleh manusia ke atas manusia, kesukarannya terletak di sini: anda mesti terlebih dahulu membolehkan kerajaan mengawal yang diperintah; dan seterusnya mewajibkannya mengawal dirinya sendiri.", "Federalist No. 51 (Madison)")}
      <p>Kaedahnya: ‘Cita-cita mesti dibuat untuk menentang cita-cita.’ Beri setiap cabang cara dan motif untuk menentang yang lain. Rajah ini menghantar semakan itu satu demi satu:</p>
      <ul>${M.CHECKS.map(c => `<li><b>${c.name}</b>: ${c.text} <i>Memerlukan</i>: ${c.vote}.</li>`).join('')}</ul>
      <p>Yang lain: Senat meluluskan perjanjian dengan dua pertiga; Kongres mengawal perbelanjaan (kuasa dompet) dan mengisytiharkan perang, manakala presiden ialah panglima tertinggi.</p>
      <p>Federalist 51 menambah federalisme pada reka bentuk itu: ‘kuasa yang diserahkan oleh rakyat mula-mula dibahagikan antara dua kerajaan yang berbeza, dan kemudian bahagian yang diperuntukkan kepada setiap satu dibahagikan lagi antara jabatan yang berbeza dan berasingan. Maka timbullah perlindungan berganda bagi hak rakyat.’</p>`,
    cam: { target: [ST.checks - 0.8, 3.6, 0], az: 12, el: 14, dist: 54 }, lit: 'check', look: {}, scene: 'checks',
    fig: "Cita-cita melawan cita-cita",
  },
  {
    kicker: '1.5', title: "Meminda Perlembagaan", sub: "Perkara V: dua cara untuk mencadangkan, dua cara untuk mengesahkan",
    body: `
      <p class="lede">Perkara V membolehkan perubahan, tetapi hanya dengan majoriti besar pada dua peringkat: cadangan di peringkat nasional, pengesahan oleh negeri-negeri.</p>
      ${q("Kongres, apabila dua pertiga kedua-dua Dewan menganggapnya perlu, hendaklah mencadangkan Pindaan kepada Perlembagaan ini, atau, atas Permohonan Badan Perundangan dua pertiga daripada beberapa Negeri, hendaklah memanggil Konvensyen untuk mencadangkan Pindaan, yang … hendaklah sah … apabila disahkan oleh Badan Perundangan tiga perempat daripada beberapa Negeri, atau oleh Konvensyen dalam tiga perempat daripadanya …", "Perlembagaan, Perkara V")}
      <table class="data"><tr><th>peringkat</th><th>laluan</th><th>ambang</th></tr>
        <tr><td>mencadangkan</td><td>Kongres</td><td>dua pertiga kedua-dua dewan</td></tr>
        <tr><td>mencadangkan</td><td>konvensyen nasional</td><td>diadakan atas permohonan dua pertiga badan perundangan negeri</td></tr>
        <tr><td>mengesahkan</td><td>badan perundangan negeri</td><td>tiga perempat negeri</td></tr>
        <tr><td>mengesahkan</td><td>konvensyen negeri</td><td>tiga perempat negeri</td></tr></table>
      <p>Dengan ${M.AMEND.states} negeri, tiga perempat ialah ${M.NEED_STATES}: dalam rajah, pindaan yang dicadangkan oleh Kongres dihantar kepada badan perundangan negeri dan memerlukan ${M.NEED_STATES} daripada ${M.AMEND.states} petak. Tiga belas negeri boleh menyekat sebarang pindaan.</p>
      <p>Kesemua ${M.AMEND.ratified} pindaan dicadangkan oleh Kongres; konvensyen nasional tidak pernah diadakan. Semuanya kecuali satu disahkan oleh badan perundangan negeri; Pindaan Kedua Puluh Satu (1933, menamatkan Larangan) dihantar kepada konvensyen negeri.</p>
      <p>Prosesnya bersifat <b>persekutuan</b> mengikut reka bentuk: negeri-negeri, bukan penduduk nasional, yang mengesahkan. Itu juga sebabnya pindaan begitu sedikit.</p>`,
    cam: { target: [ST.amend + 0.2, 2.4, 0], az: -4, el: 8, dist: 56 }, lit: 'states50', look: {}, scene: 'amend',
    fig: "Dua pertiga, kemudian tiga perempat",
  },
  {
    kicker: '1.7', title: "Negeri dan kerajaan persekutuan", sub: "kuasa eksklusif, tersimpan dan serentak; Federalist 39",
    body: `
      <p class="lede"><b>Persekutuan</b> membahagikan kuasa antara kerajaan nasional dengan kerajaan negeri, masing-masing mempunyai kuasanya sendiri ke atas rakyat yang sama.</p>
      <ul>
        <li>Kuasa <b>eksklusif</b> (kuasa yang diwakilkan, atau yang disenaraikan) hanya dimiliki kerajaan nasional: mencetak wang, mengisytiharkan perang, membuat perjanjian, mengawal perdagangan antara negeri dan perdagangan luar negara.</li>
        <li>Kuasa <b>simpanan</b> kekal pada negeri-negeri, menurut Pindaan Kesepuluh: ‘Kuasa yang tidak diwakilkan kepada Amerika Syarikat oleh Perlembagaan, dan tidak dilarang olehnya kepada negeri-negeri, adalah terpelihara untuk negeri-negeri masing-masing, atau untuk rakyat.’ Pilihan raya, kerajaan tempatan, perdagangan dalam sesebuah negeri, dan <b>kuasa polis</b> dalam hal kesihatan, keselamatan, moral dan pendidikan.</li>
        <li>Kuasa <b>serentak</b> dipegang oleh kedua-duanya: mengenakan cukai, meminjam, membuat dan menguatkuasakan undang-undang, menubuhkan mahkamah. Dalam rajah, kuasa ini merentangi kedua-dua peringkat.</li>
      </ul>
      <p><b>Federalist No. 39</b> oleh Madison menjawab tuduhan bahawa Perlembagaan mewujudkan kerajaan nasional yang ‘disatukan’:</p>
      ${q("Oleh itu, Perlembagaan yang dicadangkan itu, dengan tepatnya, bukan Perlembagaan nasional dan bukan juga persekutuan, tetapi gabungan kedua-duanya.", "Federalist No. 39 (Madison)")}
      <p>Nasional, kerana ia bertindak terus ke atas individu dan Dewan Perwakilan mewakili rakyat; persekutuan, kerana negeri-negeri meratifikasinya, Senat mewakili negeri-negeri, dan bidang kuasanya ‘hanya meluas kepada beberapa perkara yang disenaraikan, dan menyerahkan kepada pelbagai negeri kedaulatan baki yang tidak boleh dicabuli ke atas semua perkara lain.’</p>`,
    cam: { target: [ST.levels, 2.6, 0], az: -14, el: 16, dist: 46 }, lit: 'powers', look: {}, scene: 'levels',
    fig: "Di mana setiap kuasa terletak",
  },
  {
    kicker: '1.7', title: "Wang dan mandat", sub: "federalisme fiskal: geran, syarat dan mandat",
    body: `
      <p class="lede">Kerajaan nasional mengutip kebanyakan wang cukai. <b>Federalisme fiskal</b> menggunakan wang itu (geran bantuan) dan keperluan (mandat) untuk mengarahkan tindakan negeri.</p>
      <ul>
        <li><b>Perkongsian hasil</b> memberi wang dengan hampir tiada sekatan penggunaan; ia bentuk yang paling kurang digunakan (program 1972–86 telah tamat).</li>
        <li><b>Geran kategori</b> membiayai tujuan yang sempit, dengan syarat (ikatan) tentang cara wang dibelanjakan. Kebanyakan bantuan persekutuan datang dengan cara ini. Syarat memberi Washington kawalan.</li>
        <li><b>Geran blok</b> membiayai bidang yang luas (pembangunan komuniti, perkhidmatan sosial) dan membiarkan negeri menentukan caranya. Negeri lebih suka geran ini. Pembaharuan kebajikan 1996 menukarkan program bantuan tunai utama menjadi geran blok, TANF.</li>
        <li><b>Mandat</b> ialah keperluan. Mandat berbiaya disertai wang; <b>mandat tanpa biaya</b> tidak, jadi negeri membayar untuk mematuhinya. Americans with Disabilities Act (1990) ialah contoh biasa. Kongres mengehadkan mandat baharu dengan Unfunded Mandates Reform Act of 1995.</li>
      </ul>
      <p>Syarat boleh melangkaui tujuan geran. National Minimum Drinking Age Act (1984) menahan sebahagian wang lebuh raya persekutuan sesebuah negeri melainkan negeri itu menetapkan umur minum minuman keras pada 21 tahun. Dalam <i>South Dakota v. Dole</i> (1987, 7–2), Mahkamah mengekalkannya: kehilangan 5 peratus dana ialah galakan, bukan paksaan. Dalam <i>NFIB v. Sebelius</i> (2012), Mahkamah mendapati garisnya telah dilanggar: mengancam seluruh wang Medicaid sedia ada sesebuah negeri untuk memaksa pengembangan Medicaid dalam Affordable Care Act ialah paksaan.</p>
      <p>Dalam rajah: lima syiling masing-masing pada talinya sendiri (kategori), satu jumlah besar pada tali yang longgar (blok), dan satu arahan tanpa wang (mandat tanpa biaya).</p>`,
    cam: { target: [ST.grants, 3.2, 0], az: -6, el: 8, dist: 42 }, lit: 'strings', look: {}, scene: 'grants',
    fig: "Wang dengan syarat",
  },
  {
    kicker: '1.8', title: "McCulloch v. Maryland (1819)", sub: "kuasa tersirat dan ketuanan negara",
    body: `
      <p class="lede">Perlembagaan menyenaraikan kuasa Kongres, kemudian menambah satu yang meluaskannya: klausa <b>perlu dan wajar</b> (klausa kenyal).</p>
      ${q("Untuk membuat semua Undang-undang yang perlu dan wajar bagi melaksanakan Kuasa-kuasa tersebut di atas, dan semua Kuasa lain yang diletakkan oleh Perlembagaan ini pada Kerajaan Amerika Syarikat, atau mana-mana Jabatan atau Pegawainya.", "Perkara I, Seksyen 8, fasal 18")}
      <p><b>Fakta.</b> Kongres mewujudkan Second Bank of the United States pada 1816. Maryland mengenakan cukai ke atas wang kertas cawangan bank itu di Baltimore; juruwangnya, James McCulloch, enggan membayar.</p>
      <p><b>Keputusan</b> (sebulat suara, Ketua Hakim Marshall): (1) Kongres boleh menubuhkan bank itu. Tiada klausa menyebut bank, tetapi ia satu cara untuk melaksanakan kuasa yang disenaraikan (mengenakan cukai, meminjam, mengawal perdagangan, mengerahkan tentera): <b>kuasa tersirat</b>. ‘Biarlah tujuannya sah, biarlah ia dalam skop perlembagaan, dan semua cara yang sesuai, yang jelas disesuaikan dengan tujuan itu, yang tidak dilarang, tetapi selaras dengan huruf dan semangat perlembagaan, adalah berperlembagaan.’ (2) Maryland tidak boleh mencukainya. Menurut <b>klausa ketuanan</b> (Perkara VI), Perlembagaan dan undang-undang persekutuan ‘hendaklah menjadi undang-undang tertinggi negara’, dan ‘kuasa mengenakan cukai melibatkan kuasa memusnahkan’.</p>
      <p>Dalam rajah: bank itu bersandar pada tiang kuasa yang disenaraikan; cukai Maryland ditolak balik pada klausa ketuanan.</p>
      <p><b>Mengapa penting:</b> pentafsiran luas terhadap kuasa nasional, dan undang-undang nasional di atas undang-undang negeri. Jawapan golongan Federalis kepada kebimbangan Brutus, diputuskan oleh Mahkamah.</p>`,
    cam: { target: [ST.implied + 1.4, 2.8, 0], az: -8, el: 10, dist: 52 }, lit: 'bank', look: {}, scene: 'implied',
    fig: "Kuasa tersirat dan ketuanan",
  },
  {
    kicker: '1.8', title: "Klausa perdagangan dan United States v. Lopez", sub: "sejauh mana kuasa negara menjangkau",
    body: `
      <p class="lede">Kongres boleh ‘mengawal Perdagangan dengan Negara asing, dan antara pelbagai Negeri, dan dengan Puak Orang Asli’ (Perkara I, Seksyen 8). Sejak 1930-an, Mahkamah mentafsirkan ‘antara pelbagai Negeri’ dengan begitu luas sehingga merangkumi hampir apa-apa aktiviti.</p>
      <p><b><i>United States v. Lopez</i></b> (1995, 5–4, Ketua Hakim Rehnquist). Seorang pelajar tingkatan akhir sekolah menengah di Texas membawa pistol ke sekolah dan didakwa di bawah Gun-Free School Zones Act of 1990 persekutuan. Keputusan: akta itu melampaui kuasa perdagangan. Membawa pistol berhampiran sekolah bukan aktiviti ekonomi yang, melalui pengulangan, memberi kesan besar kepada perdagangan antara negeri; ia hal bagi kuasa polis negeri. Buat pertama kali sejak 1930-an, Mahkamah membatalkan undang-undang persekutuan kerana melampaui klausa perdagangan, tanda pengehadan baharu ke atas kuasa persekutuan.</p>
      <p>Bandingkan <i>Gonzales v. Raich</i> (2005, 6–3): Controlled Substances Act boleh melarang ganja yang ditanam di rumah untuk kegunaan perubatan di bawah undang-undang California, kerana menanamnya ialah sebahagian daripada kelas aktiviti ekonomi, iaitu pasaran nasional, yang boleh dikawal oleh Kongres. Rajah menguji kedua-dua undang-undang itu berdasarkan klausa tersebut: satu mempunyai kaitan ekonomi (pasak) dan kekal; satu lagi tidak dan tumbang.</p>
      <p>Dua pindaan membentuk pertikaian ini. <b>Kesepuluh</b> menyimpan kuasa yang tidak diwakilkan kepada negeri (asas bagi had seperti <i>Printz v. United States</i>, 1997: Kongres tidak boleh mengarahkan pegawai negeri menjalankan semakan latar belakang persekutuan). <b>Keempat Belas</b> (1868) mengikat negeri: ‘dan tidak juga mana-mana Negeri boleh menafikan nyawa, kebebasan atau harta mana-mana orang tanpa proses undang-undang yang sewajarnya; dan tidak boleh menafikan perlindungan undang-undang yang sama rata kepada mana-mana orang dalam bidang kuasanya’, dan melaluinya mahkamah persekutuan menggunakan kebanyakan Bill of Rights ke atas negeri (Bab 3).</p>`,
    cam: { target: [ST.commerce, 3.4, 0], az: -6, el: 8, dist: 30 }, lit: 'law', look: {}, scene: 'commerce',
    fig: "Adakah ia bersandarkan perdagangan?",
  },
  {
    kicker: '1.9', title: "Federalisme dalam tindakan", sub: "dari kek berlapis ke kek marmar, dan kembali ke arah negeri",
    body: `
      <p class="lede">Keseimbangan antara peringkat-peringkat kerajaan telah berubah mengikut zaman, dan federalisme memberikan setiap pertikaian dasar beberapa tempat untuk dimenangi.</p>
      <p><b>Federalisme dwi</b> (kek berlapis): setiap peringkat berkuasa dalam bidangnya sendiri, lapisan-lapisan itu dikekalkan terpisah, corak yang wujud sepanjang sebahagian besar tahun 1800-an. <b>Federalisme kerjasama</b> (kek marmar): peringkat-peringkat itu bercampur dalam program yang sama, dengan wang dan peraturan negara mengalir melalui pentadbiran negeri, bermula dengan New Deal pada tahun 1930-an dan Great Society pada tahun 1960-an. Rajah ini mencampurkan yang satu ke dalam yang lain dan kembali semula.</p>
      <p><b>Devolusi</b> mengembalikan tanggungjawab kepada negeri: geran blok, pembaharuan kebajikan 1996, dan keputusan seperti <i>Lopez</i>.</p>
      <p>Federalisme dalam amalan:</p>
      <ul>
        <li><b>Pelbagai titik akses.</b> Kumpulan yang kalah di Kongres boleh mencuba badan perundangan negeri, gabenor, mahkamah negeri atau ukuran undi.</li>
        <li><b>Negeri sebagai makmal</b>: dasar berbeza-beza, dan yang berjaya merebak. Banyak negeri telah menghalalkan mariyuana, walaupun ia kekal sebagai bahan terkawal di bawah undang-undang persekutuan; <i>Raich</i> bermaksud undang-undang persekutuan masih terpakai di situ.</li>
        <li><b>Krisis bersama.</b> Tindak balas bencana, pandemik dan sistem lebuh raya memerlukan kedua-dua peringkat: siapa yang memimpin dan siapa yang membayar ialah soalan federalisme.</li>
      </ul>
      <p>Soalan peperiksaan memberikan satu senario dan bertanya peringkat mana yang bertindak, di bawah fasal atau pindaan mana, dan sama ada undang-undang persekutuan itu akan bertahan menghadapi cabaran seperti <i>Lopez</i>.</p>`,
    cam: { target: [ST.cake, 2.6, 0], az: -12, el: 18, dist: 26 }, lit: 'cake', look: {}, scene: 'cake',
    fig: "Kek berlapis, kek marmar",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const chk = s => M.CHECKS[M.checkAt(s).k];
const facW = s => M.facW(M.U(s, 'fac'));
const art = s => M.U(s, 'articles');
const rat = s => M.ratCount(M.U(s, 'ratify'));
export const PLATES = {
  charter: { text: "Perlembagaan: setiap cabang wujud kerana Perlembagaan memberi kuasa itu, dan hanya setakat yang diberikannya.", facts: () => [['signed', "17 September 1787"], ["berkuat kuasa", `${M.dateStr(NH.date)} (negeri kesembilan)`]] },
  congress: { text: "Perkara I: Kongres membuat undang-undang. Dua dewan, masing-masing menyemak yang lain: rang undang-undang mesti lulus di kedua-duanya.", facts: () => [["Dewan Perwakilan", "mengikut penduduk; penggal dua tahun"], ["Senat", "dua bagi setiap negeri; penggal enam tahun"]] },
  pres: { text: "Perkara II: presiden melaksanakan undang-undang, memerintah angkatan tentera, membuat perjanjian dan mencalonkan hakim, masing-masing dengan semakan yang disertakan.", facts: () => [["mengawal Kongres", 'veto'], ["dikawal oleh", "pembatalan veto, pendakwaan, kelulusan Senat"]] },
  court: { text: "Perkara III: mahkamah persekutuan memutuskan kes di bawah Perlembagaan dan undang-undang persekutuan. Hakim berkhidmat selagi berkelakuan baik, jadi mereka terlindung daripada cabang lain.", facts: () => [['checks', "semakan kehakiman (Marbury v. Madison, 1803)"], ["dikawal oleh", "pelantikan, pengesahan, pendakwaan"]] },
  check: { text: "Semakan yang kini bergerak dari satu cabang ke cabang lain.", facts: s => { const c = chk(s); return [['check', c.name], ['needs', c.vote], ['', c.text]]; } },
  people: { text: "Rakyat: dalam kata-kata Deklarasi, ‘dikurniakan oleh Pencipta mereka dengan Hak-hak tertentu yang tidak boleh dilucutkan’.", facts: () => [['rights', "hidup, kebebasan, pengejaran kebahagiaan"]] },
  consent: { text: "Persetujuan yang diperintah: sumber ‘kuasa yang adil’ kerajaan, diberikan, dan dalam rajah ditarik balik.", facts: s => [['now', M.contractStep(M.U(s, 'contract'))]] },
  gov: { text: "Kerajaan, ditubuhkan untuk menjamin hak. Apabila ia merosakkan tujuan itu, kata Deklarasi, rakyat boleh mengubah atau memansuhkannya.", facts: s => [['now', M.contractStep(M.U(s, 'contract'))]] },
  part: { text: "Demokrasi penyertaan: penyertaan yang luas dalam politik dan masyarakat sivil; pengaruh datang daripada semua orang.", facts: () => [['examples', "inisiatif undi, referendum, mesyuarat bandar"]] },
  plur: { text: "Demokrasi pluralis: aktivisme berasaskan kumpulan; kumpulan bersaing, dan dasar ialah hasil persaingan mereka.", facts: () => [['examples', "kumpulan berkepentingan, melobi, gabungan"]] },
  elite: { text: "Demokrasi elit: penyertaan terhad; segelintir orang yang lebih berpendidikan dan lebih kaya memegang pengaruh.", facts: () => [['examples', "Electoral College; senator dipilih oleh badan perundangan sebelum 1913"]] },
  republic: { text: "Republik: keluasannya bertambah daripada kecil kepada besar. Ilustrasi hujah Madison dengan bilangan rekaan.", facts: s => { const sz = M.facSizes(facW(s)); return [['people', `${sz.reduce((a, b) => a + b)}`], ['factions', `${sz.filter(n => n > 0).length}`]]; } },
  faction: { text: "Satu puak, 22 orang yang sama sepanjang masa: majoriti dalam republik kecil, minoriti kecil dalam republik besar.", facts: s => [["bahagiannya", pc(M.facShare(facW(s)))], ["majoriti?", M.facShare(facW(s)) > 0.5 ? 'yes' : 'no']] },
  others: { text: "Puak-puak lain: dalam republik besar, banyak kepentingan, tiada satu pun yang mampu menguasai majoriti sendirian.", facts: s => { const sz = M.facSizes(facW(s)); return [["puak lain", `${sz.filter(n => n > 0).length - 1}`]]; } },
  share: { text: "Bahagian puak itu daripada semua orang, berbanding 50% yang diperlukan untuk majoriti.", facts: s => [['share', pc(M.facShare(facW(s)))], ["republik kecil", pc(SMALL)], ["republik besar", pc(LARGE)]] },
  states13: { text: "Tiga belas negeri, masing-masing berdaulat. Artikel itu ialah ‘pakatan persahabatan yang kukuh’, bukan kerajaan ke atas individu.", facts: () => [["undang-undang utama", `${M.ART.laws} daripada 13 negeri`], ['amendments', "kesemua 13"]] },
  confed: { text: "Kongres Konfederasi: satu dewan, satu undi bagi setiap negeri. Ia tidak dapat mengenakan cukai, mengawal perdagangan antara negeri, atau menguatkuasakan undang-undangnya.", facts: () => [['executive', 'none'], ["mahkamah negara", 'none'], ["berkuat kuasa", "1 Mac 1781"]] },
  votes: { text: "Satu pindaan kepada Artikel (di sini, duti import 1781, dipermudahkan): dua belas bersetuju, Rhode Island menolak, dan ia gagal.", facts: s => [['voted', `${M.artVoted(art(s))} daripada 13`], ['agree', `${M.artYes(art(s))}`], ['needed', `${M.ART.need}`]] },
  house: { text: "Dewan Perwakilan, mengikut penduduk: kerusi Dewan pertama seperti yang ditetapkan oleh Artikel I, Seksyen 2, sehingga banci pertama.", facts: () => [['seats', `${M.HOUSE0}`], ['most', "Virginia, 10"], ['fewest', "Delaware dan Rhode Island, 1"]] },
  senate: { text: "Senat: dua bagi setiap negeri, jadi negeri kecil sama dengan negeri besar di sini. Kompromi Besar (Connecticut).", facts: () => [['senators', `${M.SENATE0}`], ["dipilih oleh", "badan perundangan negeri sehingga Pindaan Ketujuh Belas (1913)"]] },
  row13: { text: "Tiga belas negeri, dari utara ke selatan.", facts: () => [['states', '13']] },
  ratified: { text: "Setiap blok negeri jatuh masuk pada hari konvensyen negeri itu meratifikasinya. Merah: sembilan yang menubuhkannya; biru: empat selepas itu.", facts: s => { const k = rat(s); return k ? [['ratified', `${k} daripada 13`], ['latest', `${S[k - 1].name}, ${M.dateStr(S[k - 1].date)}`], ...(S[k - 1].vote ? [['vote', S[k - 1].vote]] : [])] : [['ratified', "0 daripada 13"]]; } },
  nine: { text: "Artikel VII: sembilan konvensyen negeri sudah memadai untuk menubuhkan Perlembagaan dalam kalangan negeri yang meratifikasinya.", facts: () => [['ninth', `${NH.name}, ${M.dateStr(NH.date)}`], ['vote', NH.vote]] },
  propose: { text: "Peringkat satu: cadangan, oleh dua pertiga daripada kedua-dua dewan Kongres, atau oleh konvensyen yang dipanggil atas permohonan dua pertiga badan perundangan negeri (tidak pernah digunakan).", facts: () => [["Kongres", "dua pertiga daripada setiap dewan"], ['convention', "tidak pernah dipanggil"]] },
  ratify3: { text: "Peringkat dua: ratifikasi oleh tiga perempat negeri, melalui badan perundangan atau konvensyen khas mereka. Kongres memilih yang mana.", facts: () => [["negeri diperlukan", `${M.NEED_STATES} of ${M.AMEND.states}`], ["oleh konvensyen", "sekali: yang Kedua Puluh Satu"]] },
  paths: { text: "Empat laluan melalui Artikel V. Kesemua 27 pindaan datang melalui Kongres.", facts: () => [['amendments', `${M.AMEND.ratified}`]] },
  states50: { text: "Lima puluh negeri; tiga perempat daripadanya mesti meratifikasi. Tiga belas boleh menyekat.", facts: s => [['ratified', `${M.amendU(M.U(s, 'amend')).states}`], ['needed', `${M.NEED_STATES}`]] },
  national: { text: "Kerajaan nasional: kuasa yang diwakilkan oleh Perlembagaan, yang disenaraikan (dinyatakan) atau tersirat melalui fasal perlu dan wajar.", facts: () => [['exclusive', M.POWERS.exclusive.join('; ')]] },
  statelvl: { text: "Negeri: setiap kuasa yang tidak diwakilkan atau dilarang kepada mereka (Pindaan Kesepuluh), termasuk kuasa polis.", facts: () => [['reserved', M.POWERS.reserved.join('; ')]] },
  powers: { text: "Setiap kuasa di tempatnya: eksklusif (merah, nasional), terpelihara (biru, negeri), serentak (merah dan biru, kedua-duanya).", facts: () => [['concurrent', M.POWERS.concurrent.join('; ')]] },
  treasury: { text: "Kerajaan nasional, yang mengutip kebanyakan hasil cukai dan menyalurkan sebahagiannya kepada negeri.", facts: () => [['tools', "geran bantuan, mandat"]] },
  three: { text: "Tiga negeri, masing-masing menerima satu alat.", facts: s => [['now', M.GRANTS[M.grantAt(s).k].name]] },
  money: { text: "Geran bantuan: wang daripada kerajaan nasional kepada negeri.", facts: () => [['categorical', "tujuan sempit, syarat ketat"], ['block', "tujuan luas, budi bicara negeri"]] },
  strings: { text: "Syarat-syaratnya: banyak ikatan pada geran kategori, satu yang longgar pada geran blok, dan mandat tanpa dana yang semuanya syarat tanpa wang.", facts: s => { const g = M.GRANTS[M.grantAt(s).k]; return [['now', g.name], ['', g.text]]; } },
  enumerated: { text: "Kuasa yang dinyatakan dalam Artikel I, Seksyen 8, yang menjadi asas Marshall untuk bank itu.", facts: () => [['pillars', M.MCC.pillars.join('; ')]] },
  bank: { text: "Bank Kedua Amerika Syarikat: tiada fasal menamakannya, tetapi ia cara yang perlu dan wajar untuk tujuan yang dinyatakan, satu kuasa tersirat.", facts: () => [['case', "McCulloch v. Maryland (1819)"], ['vote', M.MCC.vote], ['opinion', "Ketua Hakim Marshall"]] },
  maryland: { text: "Maryland, yang mengenakan cukai ke atas bank itu. Sesebuah negeri tidak boleh mengenakan cukai ke atas alat kerajaan nasional.", facts: () => [['held', "‘kuasa mengenakan cukai melibatkan kuasa memusnahkan’"]] },
  supremacy: { text: "Artikel VI: Perlembagaan, undang-undang persekutuan dan perjanjian ialah ‘undang-undang tertinggi negara’; undang-undang negeri mengalah apabila berlaku konflik.", facts: () => [["digunakan dalam", "McCulloch, untuk membatalkan cukai Maryland"]] },
  commerceclause: { text: "Fasal perdagangan: Kongres boleh mengawal perdagangan antara negeri. Jangkauannya menentukan sejauh mana undang-undang persekutuan boleh menyentuh.", facts: () => [['text', "Perkara I, Seksyen 8, fasal 3"]] },
  law: { text: "Undang-undang persekutuan yang diuji berdasarkan fasal perdagangan. Undang-undang yang mengawal aktiviti ekonomi yang memberi kesan besar kepada perdagangan antara negeri kekal sah; yang tidak, terbatal.", facts: s => { const c = M.COM[M.comAt(s).k]; return [['law', c.name], ['case', `${c.case} (${c.year})`], ['vote', c.vote], ['held', c.holds ? "dalam kuasa perdagangan" : "di luar kuasa perdagangan"], ['why', c.why]]; } },
  cake: { text: "Merah nasional, biru negeri: lapisan berasingan dalam persekutuan dwi, bercampur seperti marmar dalam persekutuan kerjasama.", facts: s => [['now', M.cakeW(M.U(s, 'cake')) < 0.5 ? "dwi (kek berlapis)" : "kerjasama (kek marmar)"]] },
  plate: { text: "Satu Perlembagaan di bawah kedua-dua peringkat.", facts: () => [['framework', "Perlembagaan"]] },
};

// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const n0 = n => n.toLocaleString('en-US');
const V = M.VVM, G = M.GATES, P = M.PAIK, S = M.SEEDS, B = M.BOOK;

export const PAGES = [
  {
    kicker: "Unit 10", title: "Kontemporari Global", sub: "1980 CE hingga kini",
    body: `
      <p class="lede">Unit terakhir ialah seni masa kini: ${M.UNIT.works} karya yang dihasilkan sejak sekitar 1980, oleh artis yang lahir di lima benua, dalam setiap medium daripada dakwat pada kertas kepada set televisyen, biji porselin dan rekahan pada lantai muzium.</p>
      <p>Pandangan CED ialah seni kontemporari kini merupakan bidang <b>global</b>. Berakhirnya empayar kolonial, kejatuhan Komunisme di Eropah Timur, kebangkitan China dan internet telah membentuk gambaran dunia yang saling berhubung dan bukan berpusat pada Eropah, dan artis dari Afrika, Asia, Oceania dan Bangsa Pertama kini mendapat perhatian sama banyak seperti artis Eropah dan benua Amerika. Banyak seni ini menjawab seni terdahulu atau sesuatu tradisi (selimut, kain kente, lukisan Rococo, percetakan Cina), jadi ia tidak dapat dibaca tanpa mengetahui apa yang dijawabnya.</p>
      <p>Rajah menjalankan jam dari ${M.MAP.from} hingga ${M.MAP.to}: setiap karya muncul di tempat kelahiran artisnya pada tahunnya, ${red('red')} bagi artis yang lahir di Afrika, Asia, Oceania, Amerika Latin dan Caribbean atau Bangsa Pertama, ${blue('blue')} bagi Eropah, Amerika Syarikat dan Kanada.</p>
      <table class="data">
        <tr><th>topik</th><th></th><th>karya</th></tr>
        <tr><td>10.1</td><td>Bahan, proses dan teknik</td><td>226, 228, 232, 238, 246</td></tr>
        <tr><td>10.2</td><td>Tujuan dan khalayak</td><td>225, 227, 229, 231, 234, 240, 241, 243, 248, 249, 250</td></tr>
        <tr><td>10.3</td><td>Interaksi dalam dan merentasi budaya</td><td>230, 233, 235, 236, 237, 242, 244, 245, 247</td></tr>
        <tr><td>10.4</td><td>Teori dan tafsiran</td><td>224, 239</td></tr>
      </table>
      <p>Unit 10 merangkumi kira-kira ${M.UNIT.share} daripada bahagian aneka pilihan, dan karyanya kerap muncul dalam esei, yang meminta anda menghubungkan rupa sesebuah karya, dan asal usulnya, dengan maknanya.</p>`,
    cam: { target: [ST.map - 0.5, 0, 0], az: 0, el: 72, dist: 108 }, lit: 'w250', look: {}, scene: 'map',
    fig: "Dua puluh tujuh karya, lima benua",
  },
  {
    kicker: '10.1', title: "Pemain Hon", sub: "Basquiat melukis dua wira jazz, dan perkataan",
    body: `
      ${plate(226)}
      <p class="lede">Jean-Michel Basquiat melukis pemain saksofon bebop <b>Charlie Parker</b> dan peniup trompet <b>Dizzy Gillespie</b> pada ${M.HORN.panels} panel kanvas yang dipasang pada kayu, ${M.HORN.in[0]} × ${M.HORN.in[1]} in keseluruhan, di atas latar yang kebanyakannya hitam.</p>
      <p>Parker, dengan saksofonnya, berdiri di kiri; Gillespie, pipi mengembung pada trompetnya, di kanan; di antara mereka kepala besar dengan gigi terdedah. Di sekeliling mereka terdapat perkataan dalam batang cat minyak: ORNITHOLOGY (lagu Parker), BIRD (nama gelarannya), DIZZY, PREE (anak perempuan Parker yang masih bayi) dan perkataan anatomi seperti EAR dan TEETH. Perkataan diulang, dan sebahagian dipangkah. Coretannya pantas dan kasar; figura dilukis, bukan dimodelkan.</p>
      <p>Basquiat, lahir di Brooklyn daripada bapa Haiti dan ibu berketurunan Puerto Rico, bermula sekitar 1978 sebagai separuh daripada tag grafiti SAMO, menulis pada dinding Manhattan bawah, dan dalam beberapa tahun mempamerkan karya di galeri. Dia menjadikan pemuzik dan atlet kulit hitam sebagai wira, meletakkan mereka dalam lukisan di tempat seni Eropah meletakkan santo dan rajanya. Dia meninggal dunia pada 1988 pada usia dua puluh tujuh tahun.</p>
      <p>Dalam peperiksaan: bagaimana <b>bahan dan teknik</b> membentuk makna (batang cat minyak seperti krayon dan perkataan yang dicoret serta dipangkah membawa tenaga dan improvisasi bebop), dan bagaimana grafiti dan seni jalanan memasuki galeri, salah satu <b>hierarki</b> yang dicabar yang dinamakan CED.</p>
      <p>Rajah: tiga panel, pemain dalam ${blue('blue')}, dan ${red('words')} yang ditulis dan dipangkah.</p>`,
    cam: { target: [ST.horn, 3.2, 0], az: 0, el: 6, dist: 26 }, lit: 'words', look: {}, scene: 'horn',
    fig: "Pemain dan perkataan",
  },
  {
    kicker: '10.1', title: "Androgyne III", sub: "badan berongga daripada guni dan resin",
    body: `
      ${plate(228)}
      <p class="lede">Magdalena Abakanowicz menekan guni yang direndam resin pada acuan untuk membuat cangkerang kosong batang tubuh tanpa kepala, dan meletakkannya pada pengusung rendah daripada kayu balak. Karya itu ${M.ANDRO.in[0]} × ${M.ANDRO.in[1]} × ${M.ANDRO.in[2]} in (Metropolitan Museum of Art).</p>
      <p>Kulitnya kasar dan berkedut, berwarna guni; dari satu sisi ia kelihatan seperti badan, dari sisi lain seperti sekam <b>berongga</b>. Tajuknya menggabungkan lelaki dan perempuan: figura itu bukan kedua-duanya. Penyokongnya, balak pada kaki pendek, mewakili kaki yang tidak dimilikinya, dan mengingatkan pengusung atau usungan jenazah.</p>
      <p>Abakanowicz (1930–2017) hidup melalui Perang Dunia Kedua dan dekad Komunis di Poland. Dia mula terkenal dengan arca gentian tenunan yang besar, dan pada 1970-an dan ’80-an beralih kepada siri badan dan belakang berongga yang hampir sama, figura yang dilucutkan identiti. Ia dibaca sebagai imej individu yang hilang dalam khalayak dan badan sebagai rapuh, usang, bertahan: tema <b>eksistensial</b>, salah satu tema luas yang disenaraikan CED.</p>
      <p>Dalam peperiksaan: bahan sederhana (guni, bahan karung) digunakan untuk arca, berbanding gangsa dan marmar tradisi, dan apa maksud pilihan itu.</p>
      <p>Rajah memusingkan batang tubuh pada balaknya, dipotong terbuka untuk menunjukkan ${red("bahagian dalam yang berongga")}.</p>`,
    cam: { target: [ST.andro, 0.8, 0], az: 20, el: 20, dist: 9 }, lit: 'torso', look: {}, scene: 'andro',
    fig: "Badan berongga pada balak",
  },
  {
    kicker: '10.1', title: "Menari di Louvre", sub: "selimut cerita",
    body: `
      ${plate(232)}
      <p class="lede">Yang pertama daripada ${M.LOUVRE.quilts} selimut cerita <i>The French Collection</i> karya Faith Ringgold: kanvas bercat dibingkai dengan teks tulisan tangan dan sempadan kain tampalan, ikat celup dan bercetak, ${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in.</p>
      <p>Dalam lukisan itu seorang wanita, Marcia, dan ${M.LOUVRE.daughters} anak perempuan kecilnya menari di Louvre di hadapan <b>Mona Lisa</b>, yang mereka abaikan. Teksnya, ditulis dengan tangan Ringgold, diceritakan oleh Willia Marie Simone, wanita muda kulit hitam rekaan yang pergi ke Paris pada 1920-an untuk menjadi artis, sebahagiannya diambil daripada Ringgold sendiri dan ibunya. Siri itu membawanya melalui dunia seni Eropah yang tiada tempat untuknya.</p>
      <p>Ringgold (1930–2024) mula membuat selimut pada ${M.LOUVRE.first} bersama ibunya, tukang jahit dan pereka fesyen Harlem. <b>Selimut cerita</b> menggabungkan dua tradisi: lukisan atas kanvas, seni tinggi muzium, dan membuat selimut, kraf yang diwarisi dalam kalangan wanita Afrika Amerika. Meletakkan yang kedua mengelilingi yang pertama, dengan perkataan, mencabar hierarki seni dan kraf yang dinamakan CED, dan keluarga yang menari riang melepasi lukisan paling terkenal di Barat secara senyap menuntut muzium itu.</p>
      <p>Rajah: ${blue("sempadan tampalan")} selimut, panel tulisannya, Mona Lisa, dan ${red('dancers')}.</p>`,
    cam: { target: [ST.louvre, 2.0, 0], az: 0, el: 8, dist: 14 }, lit: 'dancers', look: {}, scene: 'louvre',
    fig: "Menari melepasi Mona Lisa",
  },
  {
    kicker: '10.1', title: "Lebuh Raya Super Elektronik", sub: "Amerika Syarikat dalam set televisyen dan neon",
    body: `
      ${plate(238)}
      <p class="lede">Nam June Paik membina peta Amerika Syarikat daripada set televisyen, kira-kira ${P.tvs} daripadanya, setiap negeri digariskan dengan neon berwarna, kira-kira ${P.ft[0]} × ${P.ft[1]} × ${P.ft[2]} ft (Smithsonian American Art Museum).</p>
      <p>Skrin setiap negeri memainkan video tentangnya, klip pantas filem, berita dan imej yang berkaitan dengan tempat itu, supaya dinding berkelip dengan berpuluh-puluh program serentak. Alaska dan Hawaii berdiri berasingan, seperti pada peta. Di Washington, D.C., kamera litar tertutup meletakkan pemerhati di skrin. Ia ialah instalasi video ${P.channels} saluran.</p>
      <p>Paik (1932–2006), lahir di Seoul, bekerja dengan artis Fluxus dan digelar bapa seni video. Dia mencipta frasa “lebuh raya super elektronik” pada ${P.coined}, meramalkan rangkaian yang menghubungkan orang di mana-mana. Karya ini ialah potret negara yang dibuat daripada medianya dan gambaran zaman maklumat: televisyen sebagai landskap tempat orang Amerika hidup.</p>
      <p>Dalam peperiksaan: <b>teknologi</b> sebagai bahan (“perkembangan teknologi” CED), dan bagaimana karya ini meraikan dan mempersoalkan media yang membentuk sesebuah negara.</p>
      <p>Rajah: set bertindan dalam bentuk negara itu, ${blue('screens')}-nya berubah dalam ombak, ${red('neon')} di sekeliling tepi.</p>`,
    cam: { target: [ST.paik - 0.6, 1.0, 0], az: 0, el: 6, dist: 21 }, lit: 'neon', look: {}, scene: 'paik',
    fig: "Sebuah negara skrin",
  },
  {
    kicker: '10.1', title: "Stadia II", sub: "sebuah stadium, dilukis dan disapu",
    body: `
      ${plate(246)}
      <p class="lede">Kanvas Julie Mehretu, ${M.STADIA.in[0]} × ${M.STADIA.in[1]} in (Carnegie Museum of Art), ialah ribut garisan dan bentuk di atas lukisan seni bina sebuah stadium.</p>
      <p>Garisan dakwat halus melukis tingkat dan bumbung melengkung sebuah arena; di atasnya, dalam lapisan cat, berpusar bentuk berwarna: serpihan bendera, lambang, sepanduk dan lengkung, ditarik ke dalam pusaran di tengah. Lukisan garisan dan cat berlapis-lapis, supaya gambar mempunyai kedalaman tanpa satu sudut pandang. Ia salah satu daripada tiga lukisan <i>Stadia</i> 2004.</p>
      <p>Mehretu, lahir di Addis Ababa pada 1970 dan dibesarkan di Michigan, membina lukisan abstrak daripada gambar rajah bandar dan bangunan. Stadium mengumpulkan orang ramai untuk tontonan: sukan, negara bersaing di bawah bendera, dan, secara lanjutan, kuasa, perang dan tenaga khalayak global. Abstraksinya membawa makna itu tanpa bercerita.</p>
      <p>Dalam peperiksaan: bagaimana teknik (lukisan dan cat berlapis pada kanvas yang luas) membentuk makna, dan bagaimana abstraksi boleh membawa kandungan sosial.</p>
      <p>Rajah: ${blue('stadium')} dilukis dalam tingkat, dan ${red("bentuk berwarna")} berpusar ke dalamnya.</p>`,
    cam: { target: [ST.stadia, 2.0, 0], az: 0, el: 4, dist: 14 }, lit: 'shapes', look: {}, scene: 'stadia',
    fig: "Bendera dalam pusaran",
  },
  {
    kicker: '10.2', title: "Tugu Peringatan Veteran Vietnam", sub: "dinding nama, dipotong ke dalam tanah",
    body: `
      ${plate(225)}
      <p class="lede">Pada ${V.won} seorang pelajar Yale berusia ${V.age} tahun, Maya Lin, memenangi pertandingan kebangsaan dengan ${n0(V.entries)} penyertaan melalui reka bentuk paling ringkas: dua dinding granit hitam digilap, ditenggelamkan ke cerun Mall, bertemu pada sudut ${V.angle}°.</p>
      <p>Setiap dinding sepanjang ${V.len} ft (246 ft 9 in), setinggi ${V.hVertex} ft di tempat ia bertemu dan menirus kepada 8 in di hujung. Satu sayap menunjuk ke <b>Washington Monument</b>, yang lain ke <b>Lincoln Memorial</b>. Pada dinding itu terpahat nama orang yang mati dan hilang, kira-kira ${n0(V.names)} hari ini, mengikut susunan mereka hilang: dari ${V.from} di puncak keluar sepanjang dinding timur, kemudian dari hujung jauh dinding barat kembali ke puncak, berakhir pada ${V.to}. Perang bermula dan berakhir pada titik yang sama. Batu itu digilap supaya pengunjung melihat pantulan diri mereka di antara nama.</p>
      <p>Tiada bendera, tiada patung, tiada perkataan kemenangan. Sebahagian veteran mengecam reka bentuk itu sebagai luka hitam yang memalukan; sebagai kompromi tiang bendera dan patung gangsa tiga askar oleh Frederick Hart ditambah berdekatan (${V.soldiers}), dan kemudian Vietnam Women’s Memorial (${V.women}). Dinding itu sendiri menjadi salah satu tugu peringatan yang paling banyak dikunjungi di negara itu: orang menyentuh nama dan mengambil gosokan daripadanya.</p>
      <p>Dalam peperiksaan: <b>tujuan dan khalayak</b>. Tugu peringatan perang yang memecahbelahkan menghormati individu dan bukan tujuannya, dan penerimaannya berubah daripada kontroversi kepada ziarah.</p>
      <p>Rajah: dua dinding (ketinggiannya digandakan tiga kali supaya kelihatan, monumen dilukis jauh lebih dekat daripada hakikatnya); ${red('names')} memenuhinya mengikut susunan korban; ${blue('blue')} garisan ke dua monumen.</p>`,
    cam: { target: [ST.wall, 1.0, 1.0], az: 0, el: 24, dist: 72 }, lit: 'names', look: {}, scene: 'wall',
    fig: "Nama mengikut susunan kematian",
  },
  {
    kicker: '10.2', title: "Pokok Musim Panas", sub: "Dakwat Korea, diperbaharui",
    body: `
      ${plate(227)}
      <p class="lede">Song Su-nam meletakkan sapuan dakwat menegak yang lebar bersebelahan menuruni sehelai kertas, basah atas basah, supaya setiap satu meresap ke yang seterusnya: hitam baldu dan kelabu pucat yang kelihatan seperti rumpun pokok dalam kabus musim panas, atau tidak lain selain dakwat.</p>
      <p>Dakwat atas kertas ialah medium tertua lukisan Asia Timur, sapuan berus pelukis cendekiawan. Pada 1980-an Song, profesor di Universiti Hongik di Seoul, mengetuai gerakan <b>Sumukhwa</b> (lukisan dakwat), yang menggesa pelukis Korea kembali kepada dakwat dan kertas dan bukan menerima minyak Barat, sambil memperbaharuinya. Hasilnya kelihatan seperti abstraksi Barat, medan warna pelukis Amerika 1950-an, namun alat dan perasaannya terhadap berus dan kertas penyerap ialah Korea.</p>
      <p>Dalam peperiksaan: karya yang mengekalkan bahan <b>tradisi</b> tetapi mengubah rupanya, dan sebabnya: seni kebangsaan yang ditakrifkan berbanding Barat pada saat Korea memodenkan diri dengan pantas. CED mencadangkannya untuk membincangkan bagaimana bentuk dan bahan membentuk penerimaan.</p>
      <p>Rajah: ${red('ink')} diletakkan sapuan demi sapuan dan menyebar ke dalam kertas.</p>`,
    cam: { target: [ST.trees, 1.8, 0], az: 0, el: 4, dist: 13 }, lit: 'ink', look: {}, scene: 'trees',
    fig: "Dakwat meresap ke dalam kertas",
  },
  {
    kicker: '10.2', title: "Buku dari Langit", sub: "beribu aksara yang tiada siapa boleh baca",
    body: `
      ${plate(229)}
      <p class="lede">Xu Bing menghabiskan ${B.years} tahun mencipta kira-kira ${n0(B.chars)} aksara yang kelihatan seperti Cina tetapi tidak bermakna apa-apa, mengukir setiap satu sendiri dalam huruf cetak boleh alih kayu pir, dan mencetaknya sebagai buku dan gulungan panjang.</p>
      <p>Pencetakannya tradisional: huruf disusun dan halaman dicetak serta dijilid oleh salah satu bengkel lama yang terakhir, sebagai ${B.volumes} jilid ${B.pages} halaman. Apabila dipasang, karya itu memenuhi bilik: gulungan tergantung dalam lengkung besar dari siling, panel melapik dinding, dan buku terbuka terletak berderet di lantai, seperti perpustakaan atau kuil. Pembaca bahasa Cina mengenali setiap coretan dan tidak dapat membaca walau sepatah perkataan.</p>
      <p>Ia pertama kali dipamerkan di Beijing pada ${B.shown}. Selepas tindakan keras Dataran Tiananmen 1989 ia dikecam dalam akhbar rasmi, dan pada ${B.left} Xu berpindah ke Amerika Syarikat. Maknanya terbuka: komen tentang perkataan bertulis sebagai autoriti (klasik, bahasa rasmi, propaganda), tentang makna yang dikosongkan, atau tentang kerja keras dan keindahan buku demi dirinya sendiri.</p>
      <p>Dalam peperiksaan: <b>tujuan dan khalayak</b>. Karya yang sama dibaca secara berbeza oleh yang boleh membaca bahasa Cina dan yang tidak, dan di Beijing pada 1988 dan di luar negara selepas 1990.</p>
      <p>Rajah: bilik, ${blue('scrolls')} tergantung di atas kepala, dan blok ${red('type')} mencetak aksara rekaan.</p>`,
    cam: { target: [ST.book, 1.8, 0], az: 10, el: 16, dist: 24 }, lit: 'type', look: {}, scene: 'book',
    fig: "Huruf cetak, buku dan gulungan",
  },
  {
    kicker: '10.2', title: "Tanpa Tajuk &#35;228", sub: "Cindy Sherman sebagai Judith",
    body: `
      ${plate(231)}
      <p class="lede">Fotograf berwarna besar, ${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm: seorang wanita berjubah merah berdiri di hadapan tirai tebal, mengangkat kepala yang terpenggal. Wanita itu ialah Cindy Sherman, berkostum, berwig dan bersolek; kepala itu prostetik.</p>
      <p>Ia tergolong dalam <b>History Portraits</b>-nya (${M.SHERMAN.series[0]}–${M.SHERMAN.series[1]}), yang di dalamnya dia menghidupkan semula rupa potret Eropah dan lukisan sejarah Renaissance dan Baroque, sering dengan payudara, hidung dan topeng palsu yang jelas. Di sini dia ialah <b>Judith</b>, heroin dalam Bible yang memenggal jeneral Assyria Holofernes, subjek yang dilukis oleh Botticelli, Caravaggio dan Artemisia Gentileschi. CED mencatat bagaimana dia membuat hubungan itu: subjek Bible, merah jubah heroin dan tirai di belakang.</p>
      <p>Sherman tidak menyalin satu lukisan pun. Dia tinggal di Rom semasa membuat sebahagian siri itu tetapi, menurut ceritanya sendiri, bekerja daripada reproduksi dalam buku dan bukan karya asal. Jenaka dan maksudnya sama: karya agung lama sudah pun imej bagi imej, dan peranan (heroin, mangsa, subjek) ialah kostum. Pembacaan feminis melihat dia merampas kuasa pelukis lelaki untuk menggambarkan wanita.</p>
      <p>Dalam peperiksaan: <b>pengambilan semula</b> sejarah seni; fotografi sebagai persembahan; artis sebagai modelnya sendiri.</p>
      <p>Rajah: Judith dalam ${red("jubah merah")}-nya mengangkat kepala di hadapan ${blue('drapery')}.</p>`,
    cam: { target: [ST.sherman, 2.0, 0], az: 10, el: 6, dist: 13 }, lit: 'judith', look: {}, scene: 'sherman',
    fig: "Judith dengan kepala",
  },
  {
    kicker: '10.2', title: "Penciptaan Bumi", sub: "Tanah Emily Kame Kngwarreye, dalam titik",
    body: `
      ${plate(234)}
      <p class="lede">${M.EARTH.panels} panel linen dicantumkan menjadi satu gambar, ${M.EARTH.cm[0]} × ${M.EARTH.cm[1]} cm keseluruhan, ditutup dengan sapuan dan titik warna yang diletakkan bertindih: kuning, hijau, biru, putih, tanah selepas hujan.</p>
      <p>Emily Kame Kngwarreye ialah pemuka Anmatyerre di <b>Utopia</b>, di Northern Territory Australia. Dia mengambil batik bersama wanita masyarakatnya dari ${M.EARTH.batik} dan mula melukis atas kanvas hanya pada ${M.EARTH.began}, pada usia tujuh puluhan; dalam lapan tahun sebelum kematiannya pada 1996 dia menghasilkan beribu-ribu lukisan. Subjeknya ialah <b>Alhalkere</b>, tanahnya, dan tumbuhan serta musim dan kisah nenek moyang yang terikat dengannya.</p>
      <p>Bagi ramai pemerhati lukisan itu kelihatan seperti abstraksi Barat, Impresionis atau Abstract Expressionist. Ia datang daripada sumber berbeza: lukisan badan dan reka bentuk tanah upacara Orang Asli Australia, dan pengetahuan tentang tanah yang juga undang-undang dan agama. Karya ini membangkitkan soalan CED tentang bagaimana seni difahami merentasi budaya, dan tentang pasaran: pada ${M.EARTH.sold} ia dijual dengan harga A$${M.EARTH.price}, rekod ketika itu untuk artis wanita Australia dan untuk seni Orang Asli.</p>
      <p>Rajah: empat panel dibentangkan rata, titik dibina lapisan demi lapisan, ${blue('earlier')} kemudian ${red('later')}.</p>`,
    cam: { target: [ST.earth, 0, 1.4], az: 0, el: 55, dist: 20 }, lit: 'dots', look: {}, scene: 'earth',
    fig: "Lapisan titik",
  },
  {
    kicker: '10.2', title: "Muzium Guggenheim Bilbao", sub: "bangunan sebagai cap dagangan sebuah bandar",
    body: `
      ${plate(240)}
      <p class="lede">Muzium Frank Gehry di Sungai Nervión di Bilbao, dibuka pada ${M.BILBAO.opened}: sekumpulan bentuk melengkung disalut kira-kira ${n0(M.BILBAO.sheets)} kepingan nipis <b>titanium</b>, bersambung dengan blok bermuka batu kapur dan dinding kaca.</p>
      <p>Lengkungan itu diselesaikan dengan <b>CATIA</b>, perisian komputer yang dibuat untuk mereka bentuk pesawat, yang dapat menukar model Gehry kepada rangka keluli dan panel yang boleh dibina. Di dalam, atrium tinggi terbuka ke sungai dan galeri; galeri panjang menjalar di bawah jambatan La Salve, dan bangunan naik melepasinya dalam sebuah menara. Titanium, kurang setengah milimeter tebal, berkilauan dan berubah mengikut cuaca. Muzium itu meliputi kira-kira ${n0(M.BILBAO.m2)} m², dengan ${M.BILBAO.galleries} galeri mengelilingi atrium.</p>
      <p>Kerajaan Basque membayarnya untuk menghidupkan semula bandar perindustrian yang merosot; Guggenheim Foundation membekalkan koleksi dan nama. Ia berjaya: pelawat datang untuk bangunan itu sendiri, dan <b>kesan Bilbao</b>, muzium yang menakjubkan sebagai jenama bandar, disalin ke seluruh dunia. Itulah tepat maksud CED: <b>bangunan ikonik</b> menjadi cap dagangan yang dicari bagi bandar, dan reka bentuk berbantukan komputer membolehkan bentuk baharu.</p>
      <p>Rajah: bentuk ${red('titanium')} naik di sebelah blok batu, ${blue('river')} di hadapan, jambatan melintas di atas.</p>`,
    cam: { target: [ST.bilbao, 1.2, 0], az: 20, el: 28, dist: 36 }, lit: 'titanium', look: {}, scene: 'bilbao',
    fig: "Titanium di tepi sungai",
  },
  {
    kicker: '10.2', title: "Tanah Suci", sub: "dewi di atas laut, dibuat secara digital",
    body: `
      ${plate(241)}
      <p class="lede">Mariko Mori muncul sebagai Kichijōten, dewi tuah dan kecantikan Buddha, terapung di atas teratai di atas laut tenang dan memegang permata pemberi hajat, dikelilingi ${M.PURE.musicians} pemuzik kecil, bulat, seperti makhluk asing di atas awan: fotograf pada kaca ${M.PURE.in[0]} × ${M.PURE.in[1]} in (Los Angeles County Museum of Art).</p>
      <p>Dia merakam adegan itu di Laut Mati dan mengolahnya semula pada komputer, melicinkan kulitnya menjadi sinar seperti anak patung dan menambah pemuzik serta cahaya; formasi garam Laut Mati kelihatan di pantai. <b>Pure Land</b> ialah syurga Buddha Amida, matlamat Buddhisme Pure Land, lama dibayangkan di Jepun dengan pemuzik syurga di atas awan, seperti yang diukir mengelilingi Phoenix Hall di Byōdō-in; Mori meletakkan dirinya di tempat Buddha. Mori memakaikan subjek lama dengan rupa budaya pop Jepun: anime, cosplay, warna berkilat iklan.</p>
      <p>Ia salah satu daripada empat karya <i>Esoteric Cosmos</i>-nya, yang menggabungkan tradisi rohani dengan teknologi. Campuran itulah maksudnya: adakah ini imej transendensi atau fantasi pengguna tentangnya? CED menyenaraikannya untuk <b>tujuan dan khalayak</b> dan untuk campuran yang suci dan yang popular.</p>
      <p>Rajah: ${blue('sea')}, ${red('goddess')} di atas terataninya, pemuzik mengelilinginya.</p>`,
    cam: { target: [ST.pure, 1.5, 0], az: 0, el: 6, dist: 15 }, lit: 'goddess', look: {}, scene: 'pure',
    fig: "Dewi di atas teratai",
  },
  {
    kicker: '10.2', title: "Pemberontakan Darkytown", sub: "siluet, cahaya dan bayang pemerhati",
    body: `
      ${plate(243)}
      <p class="lede">Kara Walker menampal figura kertas hitam yang dipotong pada dinding sebuah bilik, kira-kira ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} ft, dan memancarkan cahaya berwarna ke atasnya daripada projektor atas kepala.</p>
      <p><b>Siluet</b> ialah bentuk potret yang halus pada abad kelapan belas. Walker menggunakannya untuk kekacauan keganasan di Selatan sebelum Perang Saudara: orang yang diperhambakan bangkit menentang tuan mereka, badan bertarung, melarikan diri, jatuh, banyak yang dilukis daripada karikatur perkauman zaman itu. Warna yang diunjurkan membasuh dinding dan siling, dan bayang pelawat sendiri jatuh di antara figura, supaya pemerhati menjadi sebahagian daripada adegan. Dia mengambil tajuk daripada lukisan landskap tanpa nama yang diterbitkan semula dalam katalog ${M.DARKY.catalogue} lukisan rakyat Amerika.</p>
      <p>Walker memenangi geran MacArthur pada ${M.DARKY.macarthur} pada usia dua puluh tujuh tahun. Pada tahun yang sama artis Betye Saar berkempen menentang penggunaan stereotaipnya, dengan menghujahkan bahawa ia mengulangi imej yang diserangnya. Perdebatan tentang siapa yang boleh menggunakan imej sebegitu, dan untuk tujuan apa, ialah sebahagian daripada sejarah karya itu.</p>
      <p>Dalam peperiksaan: <b>tujuan dan khalayak</b>; bagaimana medium (kraf sopan dan kuno) menjadikan keganasan lebih sukar dielakkan daripada pandangan, dan melibatkan pemerhati.</p>
      <p>Rajah: siluet kertas yang dipotong pada dinding dalam ${blue("cahaya berwarna")}, dan pemerhati berjalan melaluinya yang ${red('shadow')}-nya bergabung dengan mereka.</p>`,
    cam: { target: [ST.darky, 1.6, 0], az: 0, el: 10, dist: 24 }, lit: 'shadow', look: {}, scene: 'darky',
    fig: "Bayang pemerhati bergabung dengan mereka",
  },
  {
    kicker: '10.2', title: "Shibboleth", sub: "rekahan di lantai Tate Modern",
    body: `
      ${plate(248)}
      <p class="lede">Untuk Turbine Hall Tate Modern di London, ${M.SHIB.open} hingga ${M.SHIB.close}, Doris Salcedo membuat rekahan sepanjang ${M.SHIB.m} m yang menjalar sepanjang lantai konkrit, sempit di satu hujung dan melebar serta bercabang ke arah yang satu lagi.</p>
      <p>Pelawat berjalan di sepanjangnya, menjenguk ke dalam, melangkahinya. Salcedo, lahir di Bogotá pada 1958, berkata ia tentang sempadan dan pengalaman pendatang, pengasingan dan kebencian kaum: jurang antara dunia kaya dan miskin, Barat dan bekas tanah jajahannya. <b>Shibboleth</b> ialah perkataan yang digunakan untuk membezakan orang dalam daripada orang luar: dalam Kitab Hakim-hakim, orang Gilead membunuh mereka yang tidak dapat menyebutnya. Apabila pameran ditutup rekahan itu diisi, dan garisnya kekal di lantai sebagai parut.</p>
      <p>“Saya tidak melihat karya ini sebagai serangan, saya hanya fikir ia satu peringatan,” kata Salcedo (Tate). Karya ini <b>khusus tapak</b>, dibuat untuk satu bangunan, dan sebahagian besarnya <b>sementara</b>: yang kekal ialah parut, fotograf dan ingatan berdiri di atasnya.</p>
      <p>Dalam peperiksaan: tujuan dan khalayak, dan bagaimana bentuk karya (jurang di lantai muzium) membawa makna politik tanpa satu imej pun.</p>
      <p>Rajah: ${red('crack')} terbuka sepanjang dewan, kemudian diisi; ${blue('visitor')} sebagai skala (dilukis kira-kira dua kali ganda saiz sebenar).</p>`,
    cam: { target: [ST.shib, 0.9, 0], az: 10, el: 26, dist: 28 }, lit: 'crack', look: {}, scene: 'shib',
    fig: "Rekahan sepanjang dewan",
  },
  {
    kicker: '10.2', title: "MAXXI", sub: "muzium Zaha Hadid dengan galeri yang mengalir",
    body: `
      ${plate(249)}
      <p class="lede">Muzium Kebangsaan Seni Abad XXI di Rom, karya Zaha Hadid: galeri konkrit yang panjang yang melengkung, bertindih dan bersilang antara satu sama lain, di tapak bekas berek tentera di daerah Flaminio. Hadid memenangi pertandingan itu pada ${M.MAXXI.won}; muzium dibuka pada ${M.MAXXI.opened}.</p>
      <p>Tiada bilik dalam erti kata biasa: galeri ialah isi padu berterusan, seperti aliran yang bertemu dan berpisah, disambung oleh tanjakan dan tangga dalam atrium tinggi, di bawah bumbung kaca yang digantung dengan sirip konkrit. Dindingnya konkrit padat sendiri yang licin. Dengan keluasan kira-kira ${n0(M.MAXXI.m2)} m² semuanya, ia menempatkan dua muzium, seni dan seni bina, dan mengekalkan salah satu bangunan berek lama di tapak itu.</p>
      <p>Hadid, lahir di Baghdad pada 1950, ialah wanita pertama memenangi Hadiah Pritzker (${M.MAXXI.pritzker}); MAXXI memenangi Stirling Prize RIBA pada ${M.MAXXI.prize}. Bentuknya, yang dihasilkan dengan komputer, tergolong dalam seni bina <b>aspirasi dan berwawasan</b> dalam CED, dan bangunan ini bertujuan menjadikan Rom, bandar monumen purba, rumah bagi seni kontemporari juga.</p>
      <p>Rajah: ${red('galleries')} yang mengalir di atas dan di bawah satu sama lain, ${blue("berek lama")} yang dikekalkan di sebelahnya, laluan seorang pengunjung melaluinya.</p>`,
    cam: { target: [ST.maxxi, 1.5, 0], az: 25, el: 30, dist: 40 }, lit: 'streams', look: {}, scene: 'maxxi',
    fig: "Galeri sebagai aliran",
  },
  {
    kicker: '10.2', title: "Kui Hua Zi (Biji Bunga Matahari)", sub: "seratus juta biji porselin",
    body: `
      ${plate(250)}
      <p class="lede">Ai Weiwei menutup lantai Turbine Hall di Tate Modern dengan ${S.n / 1e6} juta biji bunga matahari, ${S.open} hingga ${S.close}. Setiap satu diperbuat daripada porselin, diukir dan dilukis dengan tangan.</p>
      <p>Lebih daripada ${n0(S.artisans)} orang di <b>Jingdezhen</b>, bandar yang menghasilkan porselin untuk maharaja China, bekerja selama kira-kira ${S.years} tahun untuknya, setiap biji melalui kira-kira tiga puluh langkah. Biji-biji itu terhampar sedalam kira-kira ${S.cm} cm di atas ${n0(S.m2)} m², kira-kira ${S.tonnes} tan kesemuanya. Pada mulanya pengunjung berjalan di atasnya; dalam beberapa hari kawasan itu ditali kerana debu porselin membahayakan kesihatan.</p>
      <p>Biji-biji itu membawa beberapa makna. Dalam poster propaganda Mao, pemimpin itu ialah matahari dan rakyat ialah bunga matahari yang berpaling kepadanya. Biji bunga matahari ialah snek yang dikongsi pada masa sukar. Seratus juta biji yang kelihatan serupa, namun setiap satu unik dan dibuat dengan tangan, menimbulkan hubungan individu dengan massa, dan pengeluaran besar-besaran “Made in China” dengan kraf. Pada April 2011, semasa pameran berlangsung, Ai ditahan oleh pihak berkuasa China dan ditahan selama kira-kira lapan puluh hari. Tate membeli kira-kira ${S.tate / 1e6} juta biji itu pada ${S.bought}.</p>
      <p>Dalam peperiksaan: tujuan dan khalayak; kraf dan bahan tradisional digunakan untuk karya konseptual; artis sebagai tokoh politik.</p>
      <p>Rajah: biji dicurahkan di atas lantai (setiap satu yang dilukis di sini mewakili ${n0(S.n / M.SEEDDRAW)}), dan ${red("satu biji")} yang dilukis dengan tangan.</p>`,
    cam: { target: [ST.seeds, 0.5, 0.5], az: 0, el: 35, dist: 28 }, lit: 'seed', look: {}, scene: 'seeds',
    fig: "Seratus juta biji",
  },
  {
    kicker: '10.3', title: "Pink Panther", sub: "gadis kalendar dan kartun, dalam porselin",
    body: `
      ${plate(230)}
      <p class="lede">Seorang gadis berambut perang yang berdada terdedah, sering dikenali sebagai bintang filem Jayne Mansfield, memeluk kartun Pink Panther, yang terkulai dalam pelukannya: porselin berkaca, ${M.PANTHER.in[0]} × ${M.PANTHER.in[1]} × ${M.PANTHER.in[2]} in, satu daripada edisi ${M.PANTHER.edition} (satu di Museum of Modern Art).</p>
      <p>Ia tergolong dalam siri <b>Banality</b> Jeff Koons, dipamerkan pada 1988: arca besar subjek kitsch (selebriti, watak kartun, haiwan comel) yang dibuat dengan bahan dan gaya patung porselin dan patung agama berukir. Koons tidak membuatnya dengan tangan; dia mereka bentuknya dan meminta tukang mahir di bengkel Eropah membuatnya.</p>
      <p>Karya ini menggabungkan dua imej budaya popular Amerika, gadis kalendar dan kartun televisyen, dan memberinya kilauan barang koleksi yang berharga. Penonton masih berbeza pendapat sama ada ia mengejek citarasa pasaran massa atau meraikannya.</p>
      <p>Dalam peperiksaan: <b>interaksi</b> antara seni tinggi dan budaya popular; <b>apropriasi</b> imej media massa; artis sebagai pereka dan bukan pembuat.</p>
      <p>Rajah memutar kumpulan itu: ${red('cartoon')}, ${blue('pin-up')} yang memegangnya.</p>`,
    cam: { target: [ST.panther, 1.4, 0], az: 15, el: 8, dist: 10 }, lit: 'cartoon', look: {}, scene: 'panther',
    fig: "Gadis kalendar dan kartun",
  },
  {
    kicker: '10.3', title: "Perdagangan (Hadiah untuk Menukar Tanah dengan Orang Kulit Putih)", sub: "kanu kosong dan seutas barang perhiasan murah",
    body: `
      ${plate(233)}
      <p class="lede">Kanvas ${M.TRADE.in[0]} × ${M.TRADE.in[1]} in (Chrysler Museum of Art), dilukis oleh Jaune Quick-to-See Smith pada ${work(233).y[0]}, ulang tahun kelima ratus pelayaran pertama Columbus, untuk siri yang dinamakannya <i>Bukan-Sambutan Quincentenary</i>. Di tengahnya ialah sebuah kanu kosong hampir saiz sebenar, dilukis di atas kolaj keratan akhbar.</p>
      <p>Di atas kanvas tergantung rantai yang dihiasi objek: cenderamata pasukan sukan yang bernama dan bermaskot Orang Asli Amerika (Washington Redskins, Atlanta Braves, Cleveland Indians), tomahawk mainan, hiasan kepala berbulu kanak-kanak, tali pinggang bermanik, anak patung “Indian” plastik. Tajuknya menjawab kisah lama, lebih legenda daripada fakta, tentang Manhattan yang dibeli dengan barangan bernilai beberapa dolar: inilah barangan yang ditawarkan sekarang, sebagai ganti sebuah benua.</p>
      <p>Smith (1940–2025) ialah ahli berdaftar Confederated Salish and Kootenai Nation di Montana. Lukisannya menggabungkan kaedah seni Barat moden (kolaj, sapuan berus ekspresif) dengan sejarah Orang Asli; keratan itu datang daripada <i>Char-Koosta</i>, akhbar bangsanya. Karya ini mengubah sambutan 1992 menjadi persoalan tentang siapa yang membayarnya, dan tentang bagaimana Orang Asli dijadikan imej komersial.</p>
      <p>Dalam peperiksaan: <b>interaksi merentasi budaya</b>; ironi dan apropriasi; kesinambungan dan perubahan dalam seni Orang Asli Amerika, yang di sini menggunakan bentuk arus perdana untuk bersuara menentangnya.</p>
      <p>Rajah: ${red('canoe')} di tengah, dan ${blue("barangan dagangan")} yang berayun pada rantai di atas.</p>`,
    cam: { target: [ST.trade, 1.8, 0], az: 0, el: 6, dist: 15 }, lit: 'canoe', look: {}, scene: 'trade',
    fig: "Sebuah kanu dan barangan dagangan",
  },
  {
    kicker: '10.3', title: "Rebellious Silence", sub: "wajah, senapang dan sebuah puisi",
    body: `
      ${plate(235)}
      <p class="lede">Gambar foto hitam putih Shirin Neshat dalam chador hitam. Laras senapang menegak di tengah wajahnya, membahagikannya; di seluruh wajah, dengan dakwat, dia menulis baris puisi Farsi dengan tangan.</p>
      <p>Ia daripada siri <b>Women of Allah</b> (1993–1997). Neshat meninggalkan Iran untuk belajar di Amerika Syarikat pada ${M.NESHAT.left} dan pertama kali pulang pada ${M.NESHAT.back}, selepas Revolusi Islam 1979, untuk mendapati sebuah negara yang telah berubah. Siri ini menggambarkan wanita sebagai syuhada dan pejuang Revolusi: tudung, senjata dan teks ialah tiga unsur dalam setiap imej. Puisinya karya penulis wanita Iran; di sini ia ialah “Allegiance with Wakefulness” oleh Tahereh Saffarzadeh, yang ditulis untuk wanita Revolusi.</p>
      <p>Foto ini menolak bacaan tunggal. Adakah wanita itu tertindas atau berkuasa, dibisukan atau bersenjata? Bagi penonton Barat yang tidak boleh membaca tulisan itu, ia hiasan; bagi pembaca Farsi, ia suara.</p>
      <p>Dalam peperiksaan: <b>interaksi merentasi budaya</b>; karya yang dibuat di Barat tentang Iran, dan dibaca secara berbeza oleh khalayak berbeza; kaligrafi, seni utama budaya Islam, digunakan pada fotografi.</p>
      <p>Rajah: wajah dalam chador, ${blue('rifle')}, dan ${red('script')} yang ditulis merentasinya dari kanan ke kiri.</p>`,
    cam: { target: [ST.neshat, 2.0, 0], az: 0, el: 4, dist: 12 }, lit: 'script', look: {}, scene: 'neshat',
    fig: "Tulisan merentasi wajah",
  },
  {
    kicker: '10.3', title: "En la Barberia no se Llora (Dilarang Menangis di Kedai Gunting Rambut)", sub: "kedai gunting rambut yang membuat lelaki menangis",
    body: `
      ${plate(236)}
      <p class="lede">Pepón Osorio, lahir di Santurce, Puerto Rico, membuat instalasi ini untuk Real Art Ways di Hartford, Connecticut, bandar dengan komuniti Puerto Rico yang besar, pada ${work(236).y[0]}; bengkel dan kerjasama dengan penduduk tempatan menjadi sebahagian daripadanya. Kini ia berada di Museo de Arte de Puerto Rico.</p>
      <p>Bilik itu sesak: kerusi tukang gunting rambut yang dihiasi alas renda dan ros, potret lelaki Latino pada dinding (yang terbesar ialah bapa artis), objek, dan monitor video, sebahagiannya menunjukkan lelaki menangis. Kedai gunting rambut ialah tempat lelaki berkumpul dan di mana, seperti kata tajuknya, menangis tidak dibenarkan. Osorio memenuhinya dengan apa yang <b>machismo</b> sembunyikan: kelembutan, dukacita, keperluan untuk didakap.</p>
      <p>Karya ini mempersoalkan apa maksudnya menjadi lelaki dalam budaya Puerto Rico, dan di Amerika Syarikat: hiasan yang melimpah ruah dalam bilik itu sama-sama sebahagian daripada gaya komuniti seperti peraturan yang dilanggarnya.</p>
      <p>Dalam peperiksaan: <b>amalan budaya</b> dan kritikannya; instalasi yang dibuat bersama dan untuk sebuah komuniti; hiasan berlebihan sebagai gaya tersendiri.</p>
      <p>Rajah: kerusi, ${blue('photographs')} pada dinding, dan ${red("monitor video")} yang menyala satu demi satu.</p>`,
    cam: { target: [ST.barber, 1.4, 0], az: 10, el: 14, dist: 23 }, lit: 'screens', look: {}, scene: 'barber',
    fig: "Sebuah kerusi, potret, monitor",
  },
  {
    kicker: '10.3', title: "Pisupo Lua Afe (Daging Kornet 2000)", sub: "seekor lembu jantan daripada tin",
    body: `
      ${plate(237)}
      <p class="lede">Michel Tuffery, lahir di Wellington, New Zealand, berketurunan Samoa, Tahiti dan Kepulauan Cook, membuat seekor lembu jantan saiz sebenar daripada tin daging lembu jeruk yang dipipihkan, disambung dengan berpuluh-puluh rivet, ${M.PISUPO.mm.join(' × ')} mm (Museum of New Zealand Te Papa Tongarewa). Ia mula dipamerkan di Wellington pada ${work(237).y[0]}.</p>
      <p><b>Pisupo</b> ialah perkataan Samoa untuk makanan tin, daripada “pea soup”; ia datang bermaksud semua makanan tin, dan kini kebanyakannya daging tin. Daging tin import menjadi makanan ruji dalam diet Pasifik dan hadiah berprestij pada kenduri, perkahwinan dan pengebumian. Kosnya tinggi: kebergantungan pada import, dan kesihatan buruk akibat diet berlemak.</p>
      <p>Tuffery mengubah sisa perdagangan itu kembali menjadi imej haiwan yang menjadi asalnya, dan lembu yang dibawa ke pulau-pulau itu. Lembu jantan itu lucu dan monumental sekali gus, ulasan tentang bagaimana perdagangan kolonial mengubah kehidupan Pasifik, dibuat daripada sisa perdagangan itu sendiri.</p>
      <p>Dalam peperiksaan: <b>interaksi merentasi budaya</b>; kesinambungan dan perubahan (pemberian hadiah diteruskan dengan hadiah baharu); <b>bahan yang ditemui dan dikitar semula</b>.</p>
      <p>Rajah: lembu jantan berputar, ${red('tins')} dilekatkan satu demi satu, diambil daripada ${blue('stack')} di sebelahnya.</p>`,
    cam: { target: [ST.pisupo - 0.6, 1.3, 0.5], az: 20, el: 14, dist: 17 }, lit: 'tins', look: {}, scene: 'pisupo',
    fig: "Seekor lembu jantan daripada tin",
  },
  {
    kicker: '10.3', title: "Berbaring dengan Serigala", sub: "seorang wanita, seekor serigala dan dongeng yang dipusingkan",
    body: `
      ${plate(242)}
      <p class="lede">Lukisan besar oleh Kiki Smith, ${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm, dengan dakwat dan grafit pada helaian kertas terpotong yang dicantumkan: seorang wanita bogel berbaring di sebelah seekor serigala, lengannya memeluknya, tangannya dalam bulunya.</p>
      <p>Sumber Smith ialah kisah tentang wanita dan serigala. Dalam <b>Gadis Bertudung Merah</b> serigala ialah bahaya yang mesti ditakuti gadis itu; di sini wanita dan haiwan itu berbaring bersama dalam keamanan. Centre Pompidou, yang memiliki lukisan itu, turut mengaitkannya dengan <b>Santa Genevieve</b>, santa penaung Paris, yang dikatakan menjinakkan serigala. Wanita itu tenang dan menguasai keadaan; liar ialah sesuatu untuk dipeluk, bukan dielakkan.</p>
      <p>Smith, lahir pada 1954, membuat arca, cetakan dan lukisan yang berpusat pada tubuh wanita dan hubungannya dengan dunia haiwan. Kertas lukisan itu yang bercantum, berkedut dan dikerjakan dengan tangan merupakan sebahagian daripada keakrabannya.</p>
      <p>Dalam peperiksaan: <b>interaksi</b> dengan kisah lama dan tradisi agama; olahan semula feminis bagi dongeng yang dikenali; bagaimana bahan dan skala membentuk makna.</p>
      <p>Rajah: ${red('woman')} dan ${blue('wolf')} yang berbaring bersama di atas helaian itu.</p>`,
    cam: { target: [ST.wolf, 2.1, 0], az: 0, el: 4, dist: 14 }, lit: 'sleeper', look: {}, scene: 'wolf',
    fig: "Seorang wanita dan seekor serigala",
  },
  {
    kicker: '10.3', title: "Buaian (mengikut Fragonard)", sub: "lukisan Rococo, dibuat semula dalam cetakan Afrika",
    body: `
      ${plate(244)}
      <p class="lede">Yinka Shonibare mementaskan semula lukisan Rococo Jean-Honoré Fragonard <i>Buaian</i> (${M.SWING.fragonard}) sebagai instalasi saiz sebenar: sebuah patung peraga tanpa kepala di atas buaian, berpakaian abad kelapan belas, menendang selipar yang tergantung di udara (Tate).</p>
      <p>Dalam lukisan Fragonard seorang gadis muda berbuai di antara seorang lelaki tua yang menolaknya dan seorang kekasih muda yang bersembunyi di semak, yang dapat melihat ke bawah skirtnya apabila dia menendang kasutnya: keseronokan dan kesembronoan bangsawan Perancis sebelum Revolusi. Shonibare membuang lelaki itu dan membiarkan wanita itu bersendirian. Pakaiannya dipotong daripada <b>kapas cetak lilin Belanda</b>, dan dia tidak mempunyai kepala.</p>
      <p>Kainnya ialah kuncinya. Firma Belanda dan Inggeris membuatnya pada abad kesembilan belas sebagai tiruan batik Indonesia; ia gagal terjual di Asia dan menemui pasarannya di Afrika Barat, tempat ia menjadi tanda identiti Afrika. Kain yang kelihatan Afrika tetapi hasil perdagangan kolonial mempersoalkan apa itu budaya “tulen”. Kepala yang hilang mengingatkan kepada guillotine Revolusi Perancis. Shonibare, lahir di London pada 1962 dan dibesarkan di Lagos, menyebut dirinya hibrid pascakolonial.</p>
      <p>Dalam peperiksaan: <b>apropriasi</b> karya agung Eropah; perdagangan dan kolonialisme; bagaimana bahan membawa sejarah.</p>
      <p>Rajah: ${red('dress')} cetakan lilin pada figura tanpa kepala, berbuai, dan ${blue('slipper')} di udara.</p>`,
    cam: { target: [ST.swing, 2.4, 0], az: 15, el: 8, dist: 15 }, lit: 'figure', look: {}, scene: 'swing',
    fig: "Figura tanpa kepala di atas buaian",
  },
  {
    kicker: '10.3', title: "Kain Orang Tua", sub: "kain daripada penutup botol",
    body: `
      ${plate(245)}
      <p class="lede">Gantungan besar, ${M.ANATSUI.size} (Harn Museum of Art), diperbuat daripada beribu-ribu penutup dan pembalut botol arak aluminium yang dipipihkan, disambung dengan dawai kuprum.</p>
      <p>Dari jauh ia kelihatan seperti kain: jalur emas dan hitam seperti <b>kente</b>, kain tenunan jalur orang Asante dan Ewe di Ghana. Dari dekat ia logam, dicantum oleh pembantu studio El Anatsui daripada penutup yang dikumpulkan berhampiran studionya di Nigeria. Oleh kerana kepingannya dipaut dengan dawai, karya ini lentur: ia dilipat, dijuntai dan digantung secara berbeza setiap kali dipasang, dan Anatsui menyerahkan pilihan itu kepada orang yang menggantungnya.</p>
      <p>Anatsui, lahir di Ghana pada 1944, mengajar selama beberapa dekad di University of Nigeria, Nsukka. Bapanya seorang penenun kente. Penutup botol membawa sejarahnya sendiri: arak datang ke Afrika Barat bersama perdagangan Eropah, termasuk perdagangan hamba, dan jenama pada penutup itu kini jenama tempatan. Bungkusan yang dibuang menjadi kain diraja; tajuknya mengisyaratkan jubah seorang tua.</p>
      <p>Dalam peperiksaan: <b>kesinambungan dan perubahan</b> dalam sesuatu tradisi (kain dan tenunan, dalam bahan baharu); <b>bahan kitar semula</b>; karya yang bentuknya tidak pernah tetap.</p>
      <p>Rajah: ${red('caps')} dalam jalur, ikatan ${blue('wire')}, dan gantungan mengambil set lipatan yang baharu.</p>`,
    cam: { target: [ST.cloth, 2.4, 0], az: 15, el: 6, dist: 13 }, lit: 'caps', look: {}, scene: 'cloth',
    fig: "Penutup digantung sebagai kain",
  },
  {
    kicker: '10.3', title: "Mantra Memangsa", sub: "tubuh yang dikolaj daripada majalah",
    body: `
      ${plate(247)}
      <p class="lede">Seorang wanita, separuh manusia, separuh haiwan dan mesin, berbaring di atas selimut bercorak. Wangechi Mutu membinanya daripada kepingan yang dipotong dari majalah, dilekatkan pada helaian Mylar dan dilukis di atasnya.</p>
      <p>Mutu, lahir di Nairobi pada 1972, bekerja di New York ketika membuatnya. <b>Kolaj</b>nya mengambil imej tubuh wanita daripada fesyen, pornografi dan majalah lain lalu menggabungkannya semula, dengan bahagian haiwan dan mesin, menjadi figura hibrid yang cantik dan mengganggu. Selimut itu mengingatkan kepada kain rafia bercorak orang Kuba di Afrika Tengah. Kaki yang bengkok mencadangkan belalang sembah, dan permainan kata dalam tajuk mencadangkan makhluk yang memangsa ketakutan dan keinginan penonton.</p>
      <p>Karya ini berbicara tentang bagaimana tubuh wanita Afrika dipandang: oleh antropologi kolonial, oleh fesyen dan oleh fantasi Barat, dan tentang identiti campuran budaya global.</p>
      <p>Dalam peperiksaan: <b>interaksi merentasi budaya</b>; kolaj dan <b>mash-up</b> sebagai kaedah; tubuh sebagai tapak makna politik.</p>
      <p>Rajah: ${red('pieces')} yang terbang masuk untuk membentuk figura, dan ${blue('blanket')} tempat dia berbaring.</p>`,
    cam: { target: [ST.mantra, 2.2, 0], az: 0, el: 4, dist: 13 }, lit: 'collage', look: {}, scene: 'mantra',
    fig: "Kepingan tubuh hibrid",
  },
  {
    kicker: '10.4', title: "Pintu Gerbang", sub: "kain kunyit di atas laluan Central Park",
    body: `
      ${plate(224)}
      <p class="lede">Selama ${G.days} hari pada Februari 2005, ${n0(G.n)} pintu gerbang berdiri di sepanjang ${G.miles} batu laluan Central Park di New York, masing-masing setinggi ${G.ft} ft, digantung dengan panel nilon berwarna kunyit yang bergerak ditiup angin.</p>
      <p>Christo dan Jeanne-Claude mencadangkannya pada ${G.proposed}; Jabatan Taman menolaknya pada ${G.rejected}; bandar meluluskannya pada ${G.approved}. Rangkanya vinil pada tapak keluli yang terletak di atas laluan, jadi tiada lubang digali. Kedua-dua artis membayar semuanya, kira-kira $${G.cost} juta mengikut kiraan mereka sendiri, dengan menjual lukisan persediaan dan kolaj Christo, dan segalanya dikitar semula selepas itu.</p>
      <p>Mereka berkeras bahawa karya ini tidak mempunyai mesej atau simbolisme selain sebagai seni. Pengkritik dan pengunjung tetap membacanya, ada yang melihat dalam barisan pintu gerbang itu torii kuil Shinto Jepun; dan ketahanannya yang singkat, dua minggu yang sejuk, merupakan sebahagian daripada maknanya. CED memasangkannya dengan <i>Pelintasan</i> untuk membandingkan niat yang dinyatakan artis dengan tafsiran pengkritik.</p>
      <p>Dalam peperiksaan: <b>teori dan tafsiran</b>; seni sementara dan khusus tapak; siapa yang menentukan makna sesebuah karya.</p>
      <p>Rajah: ${red("kain kunyit")} bergerak pada pintu gerbang di sepanjang laluan yang berliku, ${blue('walker')} lalu di bawahnya.</p>`,
    cam: { target: [ST.gates, 0.5, 0], az: 0, el: 30, dist: 32 }, lit: 'fabric', look: {}, scene: 'gates',
    fig: "Pintu gerbang kunyit di sepanjang laluan",
  },
  {
    kicker: '10.4', title: "Penyeberangan", sub: "air dan api, pada dua sisi satu skrin",
    body: `
      ${plate(239)}
      <p class="lede">Dalam bilik gelap, setinggi ${M.CROSSING.ft} ft, Bill Viola memproyeksikan dua video pada dua sisi satu skrin besar. Pada setiap sisi, seorang lelaki berjalan perlahan ke arah anda dari kegelapan sehingga dia memenuhi skrin; kemudian, pada satu sisi, air jatuh ke atasnya dari atas, titisan menjadi curahan; pada sisi lain, api bermula di kakinya dan menjadi marak. Apabila ia reda, dia sudah tiada.</p>
      <p>Video itu, panjangnya ${M.CROSSING.time}, dalam <b>gerakan perlahan</b>, dan bunyi air dan nyalaan api kuat. Karya ini berada di Solomon R. Guggenheim Museum. Penonton berjalan mengelilingi skrin untuk melihat kedua-duanya, dan tidak dapat melihat kedua-duanya serentak.</p>
      <p>Viola (1951–2024) mengambil daripada tradisi mistik beberapa agama: air dan api sebagai unsur penyucian dan perubahan, kematian dan kelahiran semula, diri yang larut. Pengkritik membacanya sebagai pembaptisan dan kesyahidan, sebagai renungan tentang kematian, atau sebagai tontonan semata-mata. Membandingkan kenyataan Viola sendiri dengan bacaan pengkritik ialah latihan CED untuk pasangan karya ini.</p>
      <p>Dalam peperiksaan: <b>teori dan tafsiran</b>; video dan bunyi sebagai seni halus; bagaimana pergerakan penonton melalui ruang merupakan sebahagian daripada karya.</p>
      <p>Rajah: skrin berputar untuk menunjukkan setiap sisi: ${blue('water')} pada satu sisi, ${red('fire')} pada sisi lain.</p>`,
    cam: { target: [ST.crossing, 2.4, 0], az: 25, el: 8, dist: 18 }, lit: 'water', look: {}, scene: 'crossing',
    fig: "Air, kemudian api",
  },
];

const workPlate = n => { const w = work(n); return { text: `${w.title}. ${w.artist}. ${w.date}. ${w.medium}.`, facts: () => [['born', `${M.BORN[n][1] >= 0 ? M.BORN[n][1] + "° U" : -M.BORN[n][1] + "° S"}, ${M.BORN[n][0] >= 0 ? M.BORN[n][0] + "° T" : -M.BORN[n][0] + "° B"}`], ['date', w.date]] }; };
const W = (n, text, facts = []) => ({ text, facts: () => [['date', work(n).date], ...facts] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.BORN).map(n => [`w${n}`, workPlate(+n)])),
  horn: W(226, "Horn Players: tiga panel kanvas pada sokongan kayu, dilukis dengan akrilik dan oilstick pada latar yang kebanyakannya hitam.", [['size', `${M.HORN.in[0]} × ${M.HORN.in[1]} in`]]),
  players: W(226, "Charlie Parker dengan saksofonnya (kiri) dan Dizzy Gillespie dengan trompetnya (kanan): pengasas bebop, dilukis dengan pantas dan rata."),
  words: W(226, "Perkataan dalam oilstick: ORNITHOLOGY, BIRD, DIZZY, PREE, EAR, TEETH; berulang, dan sebahagiannya dipangkah.", [['medium', 'oilstick']]),
  support: W(228, "Pelantar rendah daripada kayu balak: ia menggantikan kaki yang tidak dimiliki badan, dan mengingatkan kepada usungan jenazah."),
  torso: W(228, "Cengkerang torso daripada guni dan resin, ditekan di atas acuan: tanpa kepala, tanpa anggota dan berongga.", [['size', `${M.ANDRO.in.join(' × ')} in`]]),
  quilt: W(232, "Kanvas berlukis yang dibingkai dengan kain dan teks: selimut pertama The French Collection.", [['size', `${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in`]]),
  border: W(232, "Sempadan: segi empat sama kain celup ikat dan bercetak yang ditampal mengelilingi kanvas, kraf tukang selimut di sekeliling pelukis."),
  text: W(232, "Kisahnya, ditulis dengan tangan dalam suara Willia Marie Simone, seorang artis wanita kulit hitam rekaan di Paris pada 1920-an."),
  mona: W(232, "Mona Lisa pada dinding galeri: lukisan paling terkenal di Louvre, diabaikan oleh para penari."),
  dancers: W(232, `Marcia dan ${M.LOUVRE.daughters} anak perempuannya yang kecil, menari di galeri.`),
  tvs: W(238, `Set televisyen, kira-kira ${P.tvs}, disusun dalam bentuk negeri-negeri; skrin setiap negeri memainkan video tentangnya.`, [['size', `${P.ft.join(' × ')} ft`]]),
  neon: W(238, `Tiub neon melorek setiap negeri, kira-kira ${P.neonFt} ft kesemuanya.`, [['neon', `kira-kira ${P.neonFt} ft`]]),
  stadia: W(246, "Dakwat dan akrilik pada kanvas: lukisan seni bina, dilapisi cat.", [['size', `${M.STADIA.in[0]} × ${M.STADIA.in[1]} in`]]),
  stadium: W(246, "Stadium, dilukis dengan garisan halus: tingkat dan bumbung sebuah arena dilihat dari atas."),
  shapes: W(246, "Bentuk berwarna: serpihan bendera, lambang dan sepanduk yang ditarik ke dalam pusaran.", [['series', "Stadia I, II, III (2004)"]]),
  cut: W(225, "Dinding dipotong ke dalam tanah: di belakangnya rumput sama paras dengan puncaknya; di hadapan, sebuah laluan berjalan di sepanjang kakinya.", [['panels', `${V.panels} sebuah dinding`]]),
  walls: W(225, `Dua dinding granit hitam yang digilap, ${V.len} ft setiap satu, bertemu pada ${V.angle}°; ${V.hVertex} ft tinggi di bucu, 8 in di hujung.`, [['angle', `${V.angle}°`], ["ketinggian di bucu", `${V.hVertex} ft`]]),
  names: { text: `Nama orang yang mati dan hilang, kira-kira ${n0(V.names)} (${V.namesYear}), mengikut urutan korban dari ${V.from} hingga ${V.to}.`, facts: s => [["tahun dicapai", `${M.namesYear(M.U(s, 'wall'))}`], ['names', `about ${n0(V.names)}`]] },
  monuments: W(225, "Kedua-dua sayap menghala ke Washington Monument dan Lincoln Memorial, mengikat dinding itu dengan Mall."),
  paper: W(227, "Dakwat pada kertas, medium lukisan sarjana Asia Timur."),
  ink: W(227, "Sapuan menegak yang lebar, basah dalam basah, masing-masing meresap ke dalam yang seterusnya.", [['technique', "basah dalam basah"]]),
  wallsheets: W(229, "Helaian bercetak yang panjang ditampal pada dinding, dari lantai ke siling."),
  scrolls: W(229, "Gulungan bercetak digantung dalam lengkungan dari siling."),
  books: W(229, `Buku berjilid tangan dibentangkan terbuka di atas lantai: ${B.volumes} jilid, ${B.pages} halaman.`, [['copies', `${B.copies}`]]),
  type: W(229, `Huruf bergerak kayu pir, diukir oleh Xu Bing sendiri: kira-kira ${n0(B.chars)} aksara rekaan.`, [['characters', `about ${n0(B.chars)}`]]),
  photo: W(231, "Cetakan warna kromogenik: artis berpakaian kostum, difoto sendiri.", [['size', `${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm`]]),
  drapery: W(231, "Tirai tebal di belakang figura, seperti dalam lukisan sejarah Baroque."),
  judith: W(231, "Judith, heroin Bible, dilakonkan oleh Sherman dengan rambut palsu dan jubah merah."),
  head: W(231, "Kepala Holofernes: topeng prostetik."),
  canvas: W(234, `${M.EARTH.panels} kanvas, dilukis di atas tanah dan dipamerkan bersama.`),
  under: W(234, "Lapisan titik yang lebih awal, sebahagiannya ditutupi oleh yang diletakkan di atasnya."),
  dots: W(234, "Calitan dan titik cat polimer sintetik yang dibina lapisan demi lapisan.", [['sold', `A$${M.EARTH.price} (${M.EARTH.sold})`]]),
  over: W(234, "Titik pucat diletakkan di atas yang lain, seperti cahaya di atas tanah."),
  river: W(240, "Sungai Nervión: muzium terletak di sepanjang tebingnya."),
  bridge: W(240, "Jambatan La Salve: bangunan itu lalu di bawahnya dan naik melepasinya."),
  stone: W(240, "Blok bersalut batu kapur: bahagian bangunan yang berbentuk garis lurus."),
  titanium: { text: `Bentuk melengkung bersalut kira-kira ${n0(M.BILBAO.sheets)} kepingan titanium nipis, direka dengan perisian aeroangkasa CATIA.`, facts: () => [['opened', M.BILBAO.opened], ['cladding', 'titanium']] },
  glass: W(241, "Fotograf berwarna dipasang pada kaca, diolah semula secara digital."),
  sea: W(241, "Laut: dirakam di Laut Mati."),
  goddess: W(241, "Artis sebagai dewi yang terapung di atas teratai."),
  musicians: W(241, `${M.PURE.musicians} figura bulat kecil, memainkan muzik di sekelilingnya.`),
  light: W(243, "Cahaya berwarna dipancarkan ke dinding oleh projektor atas kepala."),
  silhouettes: W(243, `Siluet kertas hitam yang dipotong, ${M.DARKY.figures} daripadanya, tentang adegan pemberontakan hamba.`, [['size', `kira-kira ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} ft`]]),
  viewer: W(243, "Seorang pengunjung berjalan melalui cahaya yang diunjurkan."),
  shadow: W(243, "Bayang pengunjung, jatuh ke dinding di antara figura yang dipotong."),
  crack: { text: `Rekahan sepanjang ${M.SHIB.m} m, dipotong ke dalam lantai Turbine Hall; diisi apabila pameran ditutup, meninggalkan parut.`, facts: s => [['length', `${M.SHIB.m} m`], ['state', M.fillU(M.U(s, 'shib')) > 0.5 ? 'filled' : 'open']] },
  hall: W(248, "Dewan Turbin Tate Modern: bilik turbin sebuah stesen janakuasa, kini dewan masuk muzium.", [['size', `kira-kira ${M.SHIB.hall.join(' × ')} m`]]),
  visitor: W(248, "Seorang pengunjung, sebagai skala: Turbine Hall menjadikan semua orang di dalamnya kelihatan kerdil."),
  barracks: W(249, "Bangunan bekas berek tentera, dikekalkan di tapak itu."),
  streams: W(249, "Galeri: isi padu konkrit panjang yang melengkung, bertindih dan bersilang.", [['area', `kira-kira ${n0(M.MAXXI.m2)} m²`], ["Stirling Prize", `${M.MAXXI.prize}`]]),
  roof: W(249, "Sirip konkrit melintasi galeri dengan kaca di antaranya, supaya cahaya siang mengikuti setiap bilik yang melengkung."),
  route: W(249, "Laluan pengunjung sepanjang satu galeri dan seterusnya ke galeri berikutnya."),
  field: { text: `${S.n / 1e6} juta biji porselin, kira-kira ${S.tonnes} tan, kira-kira ${S.cm} cm dalam di atas ${n0(S.m2)} m².`, facts: () => [['seeds', `${S.n / 1e6} million`], ["setiap yang dilukis mewakili", n0(S.n / M.SEEDDRAW)]] },
  seed: W(250, "Satu biji, diarca, dibakar, dicat belang dengan tangan dan dibakar semula.", [['makers', `lebih daripada ${n0(S.artisans)}`]]),
  woman: W(230, "Gadis pin-up berambut perang berdada terdedah, memegang kartun itu."),
  cartoon: W(230, "Pink Panther, watak kartun televisyen, lemah dalam pelukannya.", [['edition', `${M.PANTHER.edition}`], ['size', `${M.PANTHER.in.join(' × ')} in`]]),
  trade: W(233, "Minyak dan kolaj pada kanvas: keratan akhbar, titisan cat."),
  canoe: W(233, "Sebuah kanu kosong di tengah kanvas."),
  goods: W(233, "Objek pada rantai: cenderamata sukan dengan maskot Orang Asli, kapak mainan, hiasan kepala, barang bermanik."),
  portrait: W(235, "Fotograf hitam putih artis dalam chador hitam."),
  script: W(235, "Puisi Farsi, ditulis dengan tangan menggunakan dakwat pada cetakan."),
  rifle: W(235, "Sepucuk senapang, larasnya membahagi wajah."),
  photos: W(236, "Potret lelaki Latino, yang terbesar ialah bapa artis."),
  chair: W(236, "Kerusi tukang gunting, dihiasi alas renda dan mawar."),
  screens: W(236, "Monitor video, sebahagian menunjukkan lelaki menangis."),
  bull: W(237, "Seekor lembu jantan bersaiz sebenar, badannya dibina di atas rangka."),
  tins: W(237, "Tin daging masin yang dipipihkan, dikeling bersama."),
  cans: W(237, "Tin yang belum dibuka: pisupo, makanan dalam tin, hadiah upacara di Samoa."),
  sheet: W(242, "Dakwat dan grafit pada helaian kertas yang dipotong, dicantumkan.", [['size', `${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm`]]),
  sleeper: W(242, "Seorang wanita bogel berbaring bersama serigala, lengannya memeluknya."),
  wolf: W(242, "Serigala: dalam dongeng ialah bahaya, di sini seorang teman."),
  branch: W(244, "Dahan tempat buaian digantung."),
  figure: W(244, "Patung tanpa kepala dalam gaun kapas bercetak lilin Belanda.", [['after', `Fragonard, Ayunan (${M.SWING.fragonard})`]]),
  shoe: W(244, "Selipar, ditendang dan tergantung di udara."),
  caps: W(245, "Penutup dan pembalut aluminium yang dipipihkan daripada botol minuman keras, dalam jalur seperti kente.", [['size', M.ANATSUI.size]]),
  wire: W(245, "Dawai kuprum menyambung kepingan, supaya keseluruhannya tergantung seperti kain."),
  mylar: W(247, "Helaian Mylar, sokongan untuk kolaj."),
  collage: W(247, "Kepingan yang dipotong daripada majalah (badan, fesyen, haiwan, mesin), digam dan dicat di atasnya."),
  blanket: W(247, "Selimut bercorak tempat dia berbaring, seperti kain Kuba."),
  gates: { text: `${n0(G.n)} pintu gerbang vinil pada tapak keluli, ${G.ft} ft tinggi, sepanjang ${G.miles} batu laluan.`, facts: () => [['gates', n0(G.n)], ['paths', `${G.miles} miles`]] },
  fabric: { text: "Panel nilon berwarna kunyit tergantung dari atas setiap pintu gerbang, bergerak ditiup angin.", facts: () => [['shown', `${G.days} hari, Februari 2005`]] },
  trees: W(224, "Central Park pada bulan Februari: pokok-pokok gondol, yang di hadapannya kain kuning kunyit bercahaya."),
  walker: W(224, "Seorang pengunjung berjalan di bawah pintu gerbang."),
  screen: W(239, "Satu skrin besar dalam bilik gelap, video diunjurkan pada setiap sisi."),
  water: W(239, "Air jatuh ke atas lelaki itu, titisan menjadi curahan."),
  fire: W(239, "Api di kaki lelaki itu, membesar menjadi marak."),
};

// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { CAM } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
// a work page's figure: its scene, its camera, its lit assembly (the scene's red one)
const S = (n, lit) => ({ scene: M.SCENE[n], cam: CAM[M.SCENE[n]], lit: lit || M.SCENE[n], look: {} });

export const PAGES = [
  {
    kicker: "Unit 4", title: "Eropa Lanjut dan Amerika", sub: "1750–1980 M",
    body: `
      <p class="lede">Dari Pencerahan sampai pascamodernisme: ${M.UNIT.works} karya wajib, unit terbesar dalam kursus ini, dibuat dalam dua abad revolusi, industri, kota, migrasi, dan perang dunia.</p>
      <p>Penyelidikan ilmiah dan kepercayaan pada kemajuan menjadi latarnya; <b>Romantisisme</b> menjawabnya dengan perasaan, alam, dan kritik terhadap industri. Seniman mengambil peran baru, dan gaya berlipat ganda menjadi deretan “isme”, yang pembuatnya paling berani disebut <b>avant-garde</b>. Salon, lalu galeri komersial dan museum, menggantikan gereja dan istana sebagai khalayak seni, dan seni menjadi komoditas. Bahan baru (rangka baja, beton bertulang) dan media baru (litografi, fotografi, cetak saring) mengubah apa yang bisa menjadi seni.</p>
      <table class="data">
        <tr><th>topik</th><th></th><th>karya</th></tr>
        ${M.TOPICS.map(T => `<tr><td>${T.t}</td><td>${T.name}</td><td>${T.works.join(', ')}</td></tr>`).join('')}
      </table>
      <p>Karya ${123} (Gauguin) tidak disarankan di bawah topik mana pun; ia ditempatkan di 4.1 bersama para Pasca-Impresionis lainnya. Unit 4 kira-kira ${M.UNIT.share} dari bagian pilihan ganda.</p>
      <p>Gambar ini memutar waktu dari ${M.TL.from} sampai ${M.TL.to}: tiap karya muncul, ${red('red')}, pada tahunnya, satu baris untuk tiap topik, dan aliran-aliran tampil di atas saat waktu mencapainya.</p>`,
    cam: CAM.cover, lit: 't1', look: {}, scene: 'cover',
    fig: "Lima puluh empat karya, 1750–1980",
  },
  // ---------- 4.1 ----------
  {
    kicker: '4.1', title: "Potret Sor Juana Inés de la Cruz", sub: "Miguel Cabrera: seorang biarawati sebagai cendekiawan di Spanyol Baru", ...S(99),
    body: `
      ${plate(99)}
      <p class="lede">Sor Juana (wafat ${M.SORJUANA.died}) adalah biarawati Hieronimit di Kota Meksiko, seorang penyair, dramawan, dan cendekiawan, penulis paling terkenal di Amerika Spanyol masa kolonial. Cabrera melukisnya sekitar ${M.SORJUANA.painted - M.SORJUANA.died} tahun setelah ia wafat, kemungkinan berdasarkan potret yang lebih awal.</p>
      <p>Ia duduk di perpustakaannya, satu tangan di atas buku yang terbuka, rak-rak di belakangnya penuh dengan jilid-jilid tentang teologi, sains, dan filsafat; sebuah tempat tinta dan pena bulu menunggu di meja. Di dadanya terpasang <b>escudo de monja</b>, lencana biarawati, yang dilukis dengan adegan Kabar Sukacita (Annunciation). Sebuah kartusi mencatat riwayat hidupnya. Cabrera, pelukis terkemuka Spanyol Baru abad ke-18, memberinya pose formal seperti potret seorang lelaki terpelajar.</p>
      <p>Konteks: potret ini merayakan seorang intelektual <b>criolla</b> (orang Spanyol kelahiran Amerika) pada saat elite Spanyol Baru bangga akan tokoh-tokoh terpelajar mereka sendiri. Potret ini memperlihatkan pertemuan iman dan ilmu yang akan ditekan oleh Pencerahan: Sor Juana membela hak perempuan untuk belajar, dan di akhir hidupnya melepaskan buku-bukunya.</p>
      <p>Dalam ujian: bagaimana potret menyampaikan identitas (jubah, lencana, buku), dan seni Amerika kolonial dalam tradisi Eropa.</p>
      <p>Gambar ini membangun lukisannya: ${blue('blue')} deretan buku, ${red('red')} lencana, buku yang terbuka, dan pena.</p>`,
    fig: "Seorang biarawati di antara buku-bukunya",
  },
  {
    kicker: '4.1', title: "Seorang Filsuf Memberi Kuliah tentang Orrery", sub: "Joseph Wright of Derby: sains sebagai keajaiban bercahaya lilin", ...S(100),
    body: `
      ${plate(100)}
      <p class="lede">Sebuah <b>orrery</b> adalah model tata surya bermesin jam. Di sini seorang pengajar memperagakannya di ruang gelap, dengan lampu sebagai pengganti Matahari, dan wajah-wajah di sekelilingnya diterangi dari tengah.</p>
      <p>Lampunya sendiri tersembunyi oleh seorang anak lelaki yang tampak sebagai siluet, sehingga cahaya seolah berasal dari sains itu sendiri. Tiap pendengar bereaksi berbeda: anak-anak mencondongkan badan dengan gembira, seorang lelaki mencatat, yang lain menatap. Wright memakai <b>chiaroscuro</b> yang kuat (kontras terang dan gelap), sebuah alat dari lukisan religius Caravaggio, untuk subjek dari zaman <b>Pencerahan</b>: pengetahuan dan pembuktian empiris menggantikan wahyu.</p>
      <p>Wright bekerja di wilayah Midlands yang industrial di Inggris, di antara para ilmuwan dan pengusaha Lunar Society; kuliah seperti ini adalah hiburan yang digemari. Ia memberi sebuah pemandangan modern sehari-hari skala dan kesungguhan sebuah lukisan sejarah.</p>
      <p>Dalam ujian: kepercayaan Pencerahan pada nalar, dan bagaimana gaya yang dibuat untuk subjek sakral diberikan kepada subjek sekuler.</p>
      <p>Gambar ini: ${red("lampu dan planet-planet")} yang berputar di tengah, ${blue("wajah-wajah")} di sekitarnya.</p>`,
    fig: "Sebuah lampu untuk Matahari",
  },
  {
    kicker: '4.1', title: "Ayunan", sub: "Jean-Honoré Fragonard: permainan Rokoko di taman", ...S(101),
    body: `
      ${plate(101)}
      <p class="lede">Seorang perempuan muda bergaun sutra merah muda terayun ke atas pada ayunan di taman yang rimbun. Di bawah, seorang pemuda yang bersembunyi di semak mengintip ke balik roknya; sandalnya terlempar ke arahnya; seorang lelaki tua di bayang-bayang menarik tali ayunan.</p>
      <p>Inilah <b>Rokoko</b>: warna-warna pastel, sapuan kuas yang ringan seperti bulu, garis melengkung, dan subjek erotis yang pribadi dan jenaka untuk seorang pelindung bangsawan. Patung Cupid menempelkan jari ke bibirnya: jaga rahasia. Dedaunan taman membingkai adegan ini seperti latar panggung.</p>
      <p>Menurut tradisi, lukisan ini dipesan oleh baron de Saint-Julien, yang meminta kekasihnya digambarkan di ayunan yang didorong seorang uskup, dengan dirinya sendiri menonton (pelukis lain telah menolak pesanan itu). Karya semacam ini, yang dibuat untuk ruang pribadi, kemudian menjadi lambang kefrivolan ancien régime; dalam satu generasi Neoklasikisme menolaknya demi keseriusan moral.</p>
      <p>Dalam ujian: Rokoko dibandingkan dengan Neoklasikisme (bandingkan ${work(103).title}), dan peran pelindung dalam penentuan subjek.</p>
      <p>Gambar ini berayun ${red("sang perempuan dan sandalnya")} melewati ${blue("kekasihnya yang bersembunyi")}.</p>`,
    fig: "Ke atas, dan sandal pun terlempar",
  },
  {
    kicker: '4.1', title: "Monticello", sub: "Rumah Thomas Jefferson: Roma dan Palladio di Virginia", ...S(102),
    body: `
      ${plate(102)}
      <p class="lede">Jefferson merancang rumahnya sendiri di puncak bukit dekat Charlottesville, mulai membangunnya pada ${M.MONTICELLO.begun}, dan membangun ulang serta memperluasnya dari ${M.MONTICELLO.remodel} sampai ${M.MONTICELLO.done}.</p>
      <p>Sisi baratnya memperlihatkan <b>portiko</b> bergaya kuil (${M.MONTICELLO.columns} kolom Doria dan sebuah pedimen) dan sebuah <b>kubah</b> di atas drum segi delapan, keduanya diambil dari arsitektur Romawi dan dari arsitek Renaisans <b>Andrea Palladio</b>, yang bukunya dimiliki Jefferson; rumah hasil renovasi itu juga mengingatkan pada rumah-rumah kota di Paris yang ia lihat sebagai menteri untuk Prancis. Rumah bata ini memiliki tiga lantai yang dibuat tampak seperti satu. Di dalamnya ada alat-alat yang ia rancang atau adaptasi: lift makanan (dumbwaiter), jam berwajah dua, dan poligraf untuk menyalin surat.</p>
      <p>Bentuk-bentuk klasik berarti Republik Romawi: sebuah republik baru mengenakan arsitektur republik lama. Monticello juga merupakan perkebunan yang dikerjakan oleh orang-orang yang diperbudak, yang tempat tinggal dan bengkelnya terletak di sepanjang Mulberry Row; maknanya hari ini mencakup mereka.</p>
      <p>Dalam ujian: arsitektur Neoklasik sebagai pernyataan politik, dan gaya-gaya kebangkitan pada masa itu.</p>
      <p>Gambar ini membangun rumahnya: blok bata, ${blue('portico')}, lalu ${red('dome')}.</p>`,
    fig: "Blok, portiko, kubah",
  },
  {
    kicker: '4.1', title: "Sumpah Horatii", sub: "Jacques-Louis David: kewajiban di atas keluarga", ...S(103),
    body: `
      ${plate(103)}
      <p class="lede">Tiga bersaudara bersumpah berperang untuk Roma, sampai mati, melawan tiga jagoan dari kota musuh; ayah mereka mengangkat pedang-pedang mereka. Di kanan, para perempuan keluarga itu runtuh dalam duka: salah satunya bertunangan dengan salah satu musuh.</p>
      <p><b>Neoklasikisme</b> David adalah gaya yang jernih: panggung dangkal, sosok-sosok berbaris seperti relief, tiga lengkung di belakang (masing-masing membingkai satu kelompok), garis tepi yang tegas, permukaan yang halus, dan cahaya yang sejuk. Komposisinya terbaca sebagai kontras: lengan para saudara yang lurus, tegang, dan terulur melawan tubuh para perempuan yang lembut, melengkung, dan terkulai, dengan ${M.HORATII.brothers} pedang di tengah.</p>
      <p>Subjeknya berasal dari sejarah awal Roma (Livy) melalui sebuah drama Prancis. Lukisan ini dipesan untuk Mahkota dan dipamerkan di Salon ${M.HORATII.salon}; temanya tentang pengorbanan demi negara segera dibaca sebagai seruan pada kebajikan sipil Revolusi Prancis, yang David ikuti.</p>
      <p>Dalam ujian: gaya Neoklasik dan tujuan moralnya; Salon sebagai khalayak; bandingkan ${work(101).title}.</p>
      <p>Gambar ini: ${red("para saudara, lengan mereka, dan pedang-pedang")}, ${blue("para perempuan")}, dalam tiga lengkung.</p>`,
    fig: "Lengan menuju pedang",
  },
  {
    kicker: '4.1', title: "George Washington", sub: "Jean-Antoine Houdon: seorang jenderal yang meletakkan pedangnya", ...S(104, 'fasces'),
    body: `
      ${plate(104)}
      <p class="lede">Majelis Umum Virginia memesan patung Washington pada ${M.HOUDON.asked}, dan pematung Prancis Houdon datang ke Mount Vernon pada ${M.HOUDON.visit} untuk membuat cetakan wajah dan mengukurnya. Patung marmer itu berdiri di Gedung Capitol Negara Bagian Virginia, yang dirancang Jefferson.</p>
      <p>Washington berdiri dalam <b>contrapposto</b>, seperti patung kuno, tetapi dengan seragamnya sendiri, bukan toga. Tangan kirinya bertumpu pada <b>fasces</b>, seikat batang Romawi berjumlah ${M.HOUDON.rods} batang, satu untuk tiap negara bagian asal; pedangnya tergantung padanya. Sebuah bajak berdiri di belakangnya; ia memegang tongkat jalan.</p>
      <p>Bajak itu merujuk pada <b>Cincinnatus</b>, orang Romawi yang meninggalkan ladangnya untuk memimpin lalu melepaskan kekuasaan untuk kembali ke sana: Washington mengundurkan diri dari komandonya setelah perang. Bentuk klasik yang digabung dengan pakaian modern menjadikan potret seorang warga yang masih hidup sebagai pernyataan tentang kebajikan republik.</p>
      <p>Dalam ujian: patung Neoklasik dan republik Amerika yang baru; bandingkan Monticello.</p>
      <p>Gambar ini memutar patungnya: ${red("fasces")}, ${blue("bajak")}.</p>`,
    fig: "Seorang warga dalam contrapposto",
  },
  {
    kicker: '4.1', title: "Potret Diri", sub: "Elisabeth Louise Vigée Le Brun: pelukis para ratu, dalam pengasingan", ...S(105),
    body: `
      ${plate(105)}
      <p class="lede">Potretis terkemuka Prancis sebelum Revolusi melukis dirinya sedang bekerja: palet di tangan, kuas terangkat, menatap kita, di depan easel yang memuat potret Ratu Marie Antoinette.</p>
      <p>Ia telah melukis sang ratu berkali-kali dan merupakan anggota Royal Academy, salah satu dari sedikit perempuan yang diterima. Ketika Revolusi datang ia meninggalkan Prancis (${M.VIGEE.fled}), dan ia melukis ini di Roma untuk koleksi potret diri seniman di Florence, kini Uffizi, sebuah kehormatan bagi pelukis mana pun.</p>
      <p>Potret ini adalah sebuah pernyataan: seorang perempuan sebagai seniman profesional, terampil dan sukses, pada masa ketika akses perempuan pada pelatihan (terutama studi tubuh telanjang) terbatas. Sang ratu di easel adalah pernyataan kesetiaan, dan pengingat akan ketenarannya, dibuat dalam pengasingan.</p>
      <p>Dalam ujian: perempuan seniman yang memperoleh pengakuan; potret diri sebagai penyajian diri.</p>
      <p>Gambar ini: ${red("tatapan dan kuasnya")}, ${blue("potret di easel")}.</p>`,
    fig: "Sang pelukis dan sang ratu",
  },
  {
    kicker: '4.1', title: "La Grande Odalisque", sub: "Jean-Auguste-Dominique Ingres: garis Neoklasik, fantasi Orientalis", ...S(107),
    body: `
      ${plate(107)}
      <p class="lede">Seorang <b>odalisque</b> adalah perempuan dari harem Turki. Ingres melukis seorang yang berbaring, terlihat dari belakang, menoleh menatap kita; ia dikelilingi kain sutra, kipas bulu merak, dan sebuah hookah.</p>
      <p>Ingres adalah murid David dan pembela garis, hasil akhir yang halus, dan bentuk ideal. Namun ia memanjangkan punggungnya, meratakan ruangnya, dan menempatkan anggota tubuhnya pada sudut yang mustahil demi lengkungan; setelah Salon ${M.ODALISQUE.salon} seorang kritikus berkelakar bahwa ia memiliki tiga ruas tulang belakang terlalu banyak.</p>
      <p>Lukisan ini termasuk dalam <b>Orientalisme</b>: citra Eropa tentang Afrika Utara dan Timur Tengah, yang dibuat terutama tanpa pengetahuan langsung, yang membayangkan “Timur” sebagai eksotis, sensual, dan tak lekang waktu. Ingres tidak pernah bepergian ke sana. Para ahli kini membaca citra-citra ini dalam konteks kolonialisme (Prancis menginvasi Aljazair pada 1830).</p>
      <p>Dalam ujian: gaya Neoklasik yang diterapkan pada subjek Romantik; tatapan (the gaze); pajanan kolonial pada budaya lain.</p>
      <p>Gambar ini menggambar ${blue("punggung dengan panjang biasa")}, lalu ${red("yang dilukis Ingres")}.</p>`,
    fig: "Punggung yang terlalu panjang",
  },
  {
    kicker: '4.1', title: "Kebebasan Memimpin Rakyat", sub: "Eugène Delacroix: Revolusi Juli sebagai alegori dan berita", ...S(108),
    body: `
      ${plate(108)}
      <p class="lede">${M.JULY.days} hari pertempuran jalanan di Paris pada Juli ${M.JULY.year} menggulingkan Raja Charles X. Delacroix menampilkan <b>Liberty</b> (Kebebasan), perempuan alegoris bertopi Frigia, memimpin rakyat melewati barikade dengan bendera trikolor di satu tangan dan senapan di tangan lainnya.</p>
      <p>Komposisinya berupa <b>piramida</b>: orang-orang mati di dasarnya, Liberty dan bendera di puncaknya. Di sekelilingnya ada golongan-golongan revolusi: lelaki bertopi tinggi (sering dibaca sebagai kaum borjuis), pekerja bersabel, anak lelaki dengan dua pistol. Menara Notre-Dame menjulang di antara asap: ini Paris, saat ini.</p>
      <p>Inilah <b>Romantisisme</b>: sapuan kuas yang longgar dan bertenaga, warna kuat, emosi, peristiwa hari itu yang digarap dengan skala lukisan sejarah. Liberty sekaligus dewi kuno dan perempuan sungguhan dari jalanan. Pemerintah baru membeli lukisan itu, lalu segera menyembunyikannya dari publik karena dianggap terlalu menghasut.</p>
      <p>Dalam ujian: Romantisisme dibandingkan dengan Neoklasikisme (warna dan emosi melawan garis dan nalar); seni dan revolusi politik.</p>
      <p>Gambar ini: ${red("Liberty dan piramida")}, ${blue("bendera dan Notre-Dame")}.</p>`,
    fig: "Piramida tubuh",
  },
  {
    kicker: '4.1', title: "Istana Westminster", sub: "Charles Barry dan A. W. N. Pugin: Parlemen berbusana Gotik", ...S(112),
    body: `
      ${plate(112)}
      <p class="lede">Istana lama terbakar pada ${M.WESTMINSTER.fire}. Sayembara untuk istana baru meminta rancangan Gotik atau Elizabethan; Charles Barry memenangkannya pada ${M.WESTMINSTER.won}, dengan A. W. N. Pugin menggambar detail Gotiknya.</p>
      <p>Bangunan ini adalah dua gagasan sekaligus. Denah Barry teratur dan simetris, mengelilingi Central Lobby, cara klasik menata bangunan. Pugin menutupinya, di dalam dan di luar, dengan ornamen <b>Kebangkitan Gotik</b>: penopang, puncak runcing, tracery, sampai ubin dan gagang pintu. Pugin konon menyebut hasilnya “all Grecian, sir; Tudor details on a classic body.” Dua menara menandai ujung-ujungnya: Menara Victoria dan Menara Jam, kini Menara Elizabeth, tempat Big Ben.</p>
      <p>Mengapa Gotik? Gaya itu dianggap sebagai gaya nasional Inggris, arsitektur kerajaan abad pertengahan tempat Parlemen bermula, dan (bagi Pugin) masyarakat Kristen. Ia termasuk <b>gaya kebangkitan</b> yang disebut dalam CED.</p>
      <p>Dalam ujian: kebangkitan sejarah dan identitas nasional; bandingkan kebangkitan klasik Monticello.</p>
      <p>Gambar ini: ${blue("denah simetris Barry")}, dan ${red("kulit Gotik Pugin")} menjulang di atasnya.</p>`,
    fig: "Tubuh klasik, kulit Gotik",
  },
  {
    kicker: '4.1', title: "Para Pemecah Batu", sub: "Gustave Courbet: kerja, seukuran asli", ...S(113),
    body: `
      ${plate(113)}
      <p class="lede">Seorang lelaki tua dan seorang anak lelaki memecah dan mengangkut batu untuk sebuah jalan. Pakaian mereka sobek, wajah mereka berpaling atau tersembunyi; bukit di belakang mereka menutup langit.</p>
      <p>Courbet melukis mereka seukuran asli, pada kanvas sebesar yang biasanya disediakan untuk lukisan sejarah, dan itulah provokasinya. <b>Realisme</b> hanya melukis apa yang dapat dilihat seniman: orang biasa dalam pekerjaan biasa, tanpa mengidealkan mereka atau menjadikan mereka lambang suatu kebajikan. Courbet melihat kedua lelaki itu di tepi jalan dan memintanya berpose di studionya. Kedua usia itu mengisyaratkan hukuman seumur hidup: sang anak akan menjadi sang tua.</p>
      <p>Dipamerkan di Salon 1850–51, setelah revolusi 1848, lukisan ini dibaca sebagai gambar politik tentang kemiskinan pedesaan; teman sosialis Courbet, Proudhon, memujinya. Lukisan itu dihancurkan pada ${M.STONE.lost} dekat Dresden, dalam Perang Dunia Kedua; ia dikenal dari foto-foto.</p>
      <p>Dalam ujian: subjek dan skala Realisme, dan sambutan Salon terhadap seni yang memutus tradisi.</p>
      <p>Gambar ini: ${red("lelaki tua dan palunya")}, ${blue("sang anak lelaki")}.</p>`,
    fig: "Dua usia kerja",
  },
  {
    kicker: '4.1', title: "Stasiun Saint-Lazare", sub: "Claude Monet: uap, besi, kaca, dan cahaya", ...S(116),
    body: `
      ${plate(116)}
      <p class="lede">Sebuah kereta masuk ke Gare Saint-Lazare di Paris di bawah atap besi dan kaca; uap dan asap memenuhi bangsal dan cahaya bergeser di dalamnya.</p>
      <p>Monet melukis sekitar ${M.LAZARE.canvases} kanvas tentang stasiun ini pada ${M.LAZARE.show}, dan memamerkan beberapa di pameran <b>Impresionis</b> ketiga tahun itu. Subjeknya adalah kehidupan modern (kereta api, kota, kecepatan) dan efek cahaya serta atmosfer pada satu saat: sapuan kuas cepat dan terputus, warna ditempatkan berdampingan, uap yang sama biru dan ungunya dengan abu-abunya.</p>
      <p>Para Impresionis memamerkan karya sendiri, di luar Salon, dan menjual melalui pedagang seni: sistem seni baru yang dijelaskan CED. Lukisan subjek yang sama pada waktu berbeda, sebuah seri, menjadi metode Monet.</p>
      <p>Dalam ujian: Impresionisme, industri, dan kota modern; pengaruh karya ini pada seniman berikutnya (CED menanyakan ke mana ia mengarah).</p>
      <p>Gambar ini: ${red("bangsal besi dan kaca")}, ${blue("uap")} yang naik dan berubah.</p>`,
    fig: "Uap di bawah besi dan kaca",
  },
  {
    kicker: '4.1', title: "Lembah Meksiko dari Lereng Santa Isabel", sub: "José María Velasco: lanskap sebuah bangsa", ...S(118),
    body: `
      ${plate(118)}
      <p class="lede">Dari lereng bukit di utara kota, Lembah Meksiko terbentang: dataran, Danau Texcoco, Mexico City, dan di cakrawala gunung berapi Popocatépetl dan Iztaccíhuatl.</p>
      <p>Velasco belajar di Academia de San Carlos di Mexico City pada pelukis lanskap Italia Eugenio Landesio, dan melukis lembah ini berulang kali. Pemandangannya cermat: geologi, tumbuhan, dan cahaya diamati seperti oleh seorang ilmuwan (ia juga seorang naturalis), lalu ditata sebagai <b>panorama</b> luas dari sudut pandang tinggi.</p>
      <p>Setelah kemerdekaan dan perang-perang abad kesembilan belas, lanskap Velasco memberi Meksiko sebuah citra tentang dirinya: lembah ibu kota Aztek dan ibu kota negara modern dalam satu pemandangan, dengan sejarahnya tertulis pada tanahnya. Karyanya dipamerkan di luar negeri, pada pameran internasional, sebagai seni Meksiko.</p>
      <p>Dalam ujian: lanskap dan identitas nasional (bandingkan ${work(109).title}); pelatihan akademis di Benua Amerika.</p>
      <p>Gambar: pandangan panjang dari bukit menuju ${red("kota")}, di samping ${blue("danau")}.</p>`,
    fig: "Sebuah lembah, sebuah kota, dua gunung berapi",
  },
  {
    kicker: '4.1', title: "Malam Berbintang", sub: "Vincent van Gogh: langit malam dari rumah sakit jiwa di Saint-Rémy", ...S(120),
    body: `
      ${plate(120)}
      <p class="lede">Langit yang berputar-putar, bintang-bintang ${M.STARRY.stars} dengan lingkaran cahaya, dan bulan sabit di atas sebuah desa kecil; sebatang pohon sipres menjulang seperti nyala api gelap di latar depan.</p>
      <p>Van Gogh melukisnya pada Juni 1889 di rumah sakit jiwa Saint-Rémy-de-Provence, tempat ia mendaftarkan diri sendiri. Lukisan ini berdasarkan pemandangan dari jendelanya, tetapi desa dan pohon sipres ditambahkan dan ditata ulang: lukisan itu dibuat pada siang hari, dari ingatan dan imajinasi.</p>
      <p>Inilah <b>Pasca-Impresionisme</b>: seperti para pelukis Impresionis ia memakai sapuan yang terlihat dan warna murni, tetapi untuk mengungkapkan perasaan, bukan merekam suatu efek. Sapuan kuasnya tebal dan berirama (<b>impasto</b>), dan garis-garis cat membawa gerakan melintasi langit. Pohon sipres, pohon pemakaman, menyatukan bumi dan langit; menara gereja mengingatkan pada Belanda masa mudanya.</p>
      <p>Dalam ujian: peralihan dari Impresionisme ke ekspresi; bagaimana gaya menyampaikan emosi; bandingkan ${work(122).title}.</p>
      <p>Gambar: ${red("pusaran, bintang-bintang, dan bulan")}, ${blue("pohon sipres dan menara gereja")}.</p>`,
    fig: "Pusaran, bintang, sipres",
  },
  {
    kicker: '4.1', title: "Penataan Rambut", sub: "Mary Cassatt: cetakan Jepang yang dibuat di Paris", ...S(121),
    body: `
      ${plate(121)}
      <p class="lede">Seorang perempuan, membelakangi kita, menata rambutnya di depan cermin: momen pribadi sehari-hari, digambar dengan beberapa garis bersih dan bidang warna datar.</p>
      <p>Cassatt, seorang Amerika yang bekerja bersama para pelukis Impresionis di Paris, membuat serangkaian ${M.CASSATT.set} cetakan berwarna setelah melihat pameran besar cetakan balok kayu <b>ukiyo-e</b> Jepang di École des Beaux-Arts pada ${M.CASSATT.show}. Ia meminjam warna datar, permukaan bermotif, sudut pandang yang terpotong dan miring, serta tema kehidupan sehari-hari perempuan.</p>
      <p>Namun ia tidak membuat cukilan kayu. Ia memakai teknik intaglio pada pelat tembaga: <b>drypoint</b>, garis yang digores langsung ke pelat dengan jarum, dan <b>akuatint</b>, lapisan resin yang menahan tinta dalam nada rata; warna ditintakan dengan tangan pada pelat. Hasilnya adalah perpaduan khas dari dua tradisi.</p>
      <p>Dalam ujian: <b>Japonisme</b> (pengaruh seni Jepang terhadap seni Barat), teknik grafis cetak, perupa perempuan.</p>
      <p>Gambar: ${red("garis drypoint")} lebih dulu, lalu ${blue("nada akuatint")}.</p>`,
    fig: "Garis, lalu nada",
  },
  {
    kicker: '4.1', title: "Teriakan", sub: "Edvard Munch: kecemasan yang dibuat terlihat", ...S(122),
    body: `
      ${plate(122)}
      <p class="lede">Di sebuah jembatan di atas fjord saat matahari terbenam, sosok berwajah seperti tengkorak memegangi kepalanya dan menjerit; langit dan pantai melengkung di sekitarnya dalam pita-pita merah, jingga, dan biru. Dua sosok lain terus berjalan, tak terpengaruh.</p>
      <p>Munch menulis bahwa, saat berjalan di waktu senja, ia merasakan jeritan tanpa akhir melintasi alam. Pagar jembatan meluncur ke belakang pada diagonal yang curam; tubuh sosok itu bergoyang seperti garis-garis lanskap, sehingga jeritan itu seakan memenuhi segalanya. Warna bukan gambaran, melainkan perasaan.</p>
      <p>Munch membuat beberapa versi (lukisan, pastel, dan litograf yang menyebarkan citra ini); versi ini memakai tempera dan krayon di atas karton, berada di Oslo. Karya ini termasuk <b>Simbolisme</b> dan mendahului <b>Ekspresionisme</b>: seni tentang keadaan batin, tentang kecemasan dan keterasingan modern, pada dasawarsa Freud.</p>
      <p>Dalam ujian: ekspresi dan emosi; bandingkan ${work(120).title}; penggandaan sebuah citra dalam cetakan.</p>
      <p>Gambar: ${red("sosok yang menjerit")}, ${blue("pita-pita langit")} bergerak di sekelilingnya.</p>`,
    fig: "Jeritan di langit",
  },
  {
    kicker: '4.1', title: "Dari Mana Kita Berasal? Siapakah Kita? Ke Mana Kita Pergi?", sub: "Paul Gauguin: pertanyaan sebesar mural, dilukis di Tahiti", ...S(123),
    body: `
      ${plate(123)}
      <p class="lede">A frieze about ${(M.GAUGUIN.w / 100).toFixed(1)} m long: Tahitian figures in a landscape, to be read from right to left, from a sleeping baby, through a figure reaching for fruit at the centre, to an old woman near death at the left.</p>
      <p>Gauguin left France for Tahiti looking for what he imagined as a purer, “primitive” life outside Europe. He painted this as his testament, saying he meant to die after it (he later wrote of attempting suicide). An idol stands at the back, the “Beyond”; the title is written in a yellow corner, as on a worn fresco.</p>
      <p>Style: flat areas of strong, unnatural colour, outlines, simplified forms (<b>Synthetism</b>), meant to carry ideas, not to record a scene: Post-Impressionism moving toward Symbolism. Its context is colonial: French Polynesia was a French colony, and Gauguin’s vision of it was a European fantasy, a point scholars now stress.</p>
      <p>On the exam: Post-Impressionism and colonialism; reading a large narrative composition.</p>
      <p>The figure: ${red("urutan membaca, dari kanan ke kiri")}, past ${blue("berhala")}.</p>`,
    fig: "Kelahiran, kehidupan, kematian, dari kanan ke kiri",
  },
  {
    kicker: '4.1', title: "Gunung Sainte-Victoire", sub: "Paul Cézanne: lanskap yang dibangun dari warna", ...S(125),
    body: `
      ${plate(125)}
      <p class="lede">Gunung dekat Aix-en-Provence, kampung halaman Cézanne, yang ia lukis lebih dari ${M.CEZANNE.times} kali dengan cat minyak dan cat air. Pada pemandangan akhir ini, lembah di bawahnya adalah mosaik bercak-bercak warna.</p>
      <p>Cézanne ingin menjadikan Impresionisme “sesuatu yang kokoh dan tahan lama, seperti seni di museum.” Ia membangun lanskap dari sapuan pendek yang sejajar, diletakkan sebagai <b>bidang</b> warna, hangat dan dingin, yang maju dan mundur sehingga menciptakan kedalaman tanpa garis atau perspektif tradisional. Yang dekat dan yang jauh terikat pada permukaan datar kanvas.</p>
      <p>Dalam sebuah surat tahun 1904 ia menyarankan agar alam diperlakukan “dengan silinder, bola, dan kerucut.” Picasso dan Braque menjadikan bidang-bidang dan banyak sudut pandangnya sebagai titik tolak <b>Kubisme</b>: Cézanne sering disebut jembatan dari abad kesembilan belas ke seni modern.</p>
      <p>Dalam ujian: Pasca-Impresionisme dan pengaruhnya pada Kubisme (bandingkan ${work(126).title} dan ${work(130).title}).</p>
      <p>Gambar ini meletakkan ${blue("bercak-bercak warna")}, lalu ${red("gunung")}.</p>`,
    fig: "Bidang warna, lalu gunung",
  },
  {
    kicker: '4.1', title: "Les Demoiselles d’Avignon", sub: "Pablo Picasso: lukisan yang memecahkan lukisan", ...S(126),
    body: `
      ${plate(126)}
      <p class="lede">${M.DEMOISELLES.figures} perempuan telanjang di sebuah rumah bordil (judulnya merujuk pada sebuah jalan di Barcelona) menatap penonton pada kanvas berukuran sekitar ${(M.DEMOISELLES.w / 100).toFixed(1)} m persegi. Tubuh mereka terpecah menjadi bidang-bidang datar yang tajam; ruangnya hancur.</p>
      <p>Picasso meninggalkan perspektif satu titik hilang dan pemodelan: sosok yang berjongkok menunjukkan punggung dan wajahnya sekaligus. Wajah ketiga sosok di kiri dan tengah mengingatkan pada patung <b>Iberia</b> kuno; kedua sosok di kanan berwajah seperti topeng Afrika, yang pernah dilihat Picasso di museum etnografi Trocadéro di Paris.</p>
      <p>Lukisan ini mengejutkan bahkan teman-temannya; baru dipamerkan kepada publik pada ${M.DEMOISELLES.shown}. Lukisan ini merupakan satu langkah menuju <b>Kubisme</b> dan kasus penting bagi tema CED tentang seniman yang terpengaruh oleh perjumpaan dengan budaya lain melalui kolonialisme: benda-benda Afrika tiba di Paris sebagai rampasan kolonial, dan Picasso menghargainya karena bentuk dan kekuatannya, bukan karena makna yang dimaksudkan para pembuatnya.</p>
      <p>Dalam ujian: awal mula Kubisme (dari Cézanne), primitivisme dan apropriasi, tatapan (the gaze).</p>
      <p>Gambar: ${red("wajah-wajah seperti topeng")}, ${blue("wajah-wajah Iberia")}, pada bidang-bidang yang bergeser.</p>`,
    fig: "Lima sosok, dipecah menjadi bidang-bidang",
  },
  {
    kicker: '4.1', title: "Ciuman (Klimt)", sub: "Gustav Klimt: lembaran emas di Wina", ...S(128),
    body: `
      ${plate(128)}
      <p class="lede">Sepasang kekasih berpelukan di tepi padang bunga, terbungkus satu jubah keemasan, pada kanvas persegi dengan sisi ${M.KLIMT.cm} cm; di belakang mereka terhampar bidang emas.</p>
      <p>Tubuh-tubuh itu nyaris lenyap ke dalam pola: jubah sang pria bermotif <b>persegi panjang</b> hitam dan putih, jubah sang perempuan bermotif <b>lingkaran</b> dan bunga. Hanya wajah, tangan, dan kaki yang dimodel. Klimt memakai <b>lembaran emas</b> sungguhan, mengingatkan pada latar emas mosaik Bizantium yang pernah ia lihat di Ravenna, dan keahlian ayahnya dalam mengukir emas.</p>
      <p>Klimt memimpin <b>Sezession Wina</b>, para seniman yang memisahkan diri dari akademi (“Bagi setiap zaman seninya, bagi seni kebebasannya” adalah semboyannya). Negara Austria membeli lukisan ini pada 1908, sebelum selesai. Karya ini termasuk sisi dekoratif dan Simbolis dari modernisme, <b>Art Nouveau</b> Wina.</p>
      <p>Dalam ujian: bandingkan dengan ${work(129).title} karya Brancusi, yang dibuat pada tahun-tahun yang sama: dua citra yang sangat berbeda tentang sepasang kekasih sebagai satu kesatuan.</p>
      <p>Gambar: ${red("persegi panjangnya")}, ${blue("lingkarannya")}, di atas emas.</p>`,
    fig: "Persegi panjang dan lingkaran",
  },
  {
    kicker: '4.1', title: "Si Portugis", sub: "Georges Braque: Kubisme analitik, dan huruf stensil", ...S(130),
    body: `
      ${plate(130)}
      <p class="lede">Seorang pemain gitar Portugis di sebuah bar di Le Havre, dipecah menjadi bidang-bidang kecil yang saling tumpang tindih dan tembus pandang berwarna cokelat dan abu-abu, sehingga sosok dan latar menyatu menjadi satu permukaan yang berkilau.</p>
      <p>Inilah <b>Kubisme analitik</b>, yang dikembangkan Braque dan Picasso berdampingan pada 1909–1912: objek dianalisis menjadi faset-faset yang dilihat dari beberapa sudut pandang sekaligus; warna dikurangi agar strukturnya tampak. Sebuah piramida bidang, lubang suara gitar, dan beberapa senar masih bisa ditemukan.</p>
      <p>Braque menempelkan huruf dan angka dengan stensil (“D BAL” di bagian atas, angka di bawahnya): tanda-tanda datar yang berada di permukaan lukisan sementara segalanya tampak surut ke belakang. Itu termasuk huruf stensil pertama dalam sebuah lukisan, teknik komersial yang mengarah ke kolase dan ke lukisan sebagai benda, bukan jendela.</p>
      <p>Dalam ujian: Kubisme dan utangnya pada Cézanne; bagaimana huruf-huruf mengubah ruang lukisan; bandingkan ${work(126).title}.</p>
      <p>Gambar: kisi faset, ${blue("piramida sang pemain gitar")}, dan ${red("huruf-huruf stensil")}.</p>`,
    fig: "Faset, dan huruf di atasnya",
  },
  {
    kicker: '4.1', title: "Ikan Mas", sub: "Henri Matisse: empat ikan merah dan warna-warna komplementernya", ...S(131),
    body: `
      ${plate(131)}
      <p class="lede">${M.GOLDFISH.fish} ikan mas merah-jingga berenang mengitari mangkuk kaca di atas meja bundar kecil, dikelilingi tanaman dan bunga.</p>
      <p>Matisse menempatkan warna-warna komplementer berdampingan: ikan merah-jingga di samping hijau daun, sehingga masing-masing tampak lebih intens. Ruangnya sengaja tidak konsisten: permukaan meja dilihat dari atas, miring ke arah kita, sedangkan mangkuk dan ikan dilihat dari samping. Ikan terlihat dua kali, lewat kaca dan terpantul di permukaan air.</p>
      <p>Matisse, pemimpin <b>Fauvis</b> (“binatang buas,” karena warna mereka), menginginkan seni yang seimbang dan tenang. Ia melukisnya pada 1912, setelah tinggal di Tangier, Maroko; ikan mas, lambang waktu senggang dan kontemplasi, muncul dalam banyak karyanya pada tahun-tahun itu. Kolektor Rusia Sergei Shchukin membelinya; lukisan ini ada di Moskow.</p>
      <p>Dalam ujian: warna sebagai ekspresi; sudut pandang ganda yang diratakan (bandingkan Cézanne); peran para kolektor.</p>
      <p>Gambar: ${red("ikan-ikan")}, ${blue("permukaan meja dan tanaman")}.</p>`,
    fig: "Ikan dari samping, meja dari atas",
  },
  {
    kicker: '4.1', title: "Improvisasi 28 (versi kedua)", sub: "Vassily Kandinsky: warna sebagai musik", ...S(132),
    body: `
      ${plate(132)}
      <p class="lede">Garis-garis hitam dan ledakan warna di atas bidang putih, dengan jejak benda-benda (meriam, perahu, sosok) di ambang dikenali: salah satu lukisan pertama yang mendekati <b>abstraksi</b> penuh.</p>
      <p>Kandinsky, seorang Rusia di Munich, menamai karyanya seperti musik: <b>Improvisasi</b> bersifat spontan, dari perasaan batin; Impresi berasal dari alam; Komposisi direncanakan. Dalam bukunya <i>Concerning the Spiritual in Art</i> (bertanggal 1912) ia berpendapat bahwa warna dan bentuk memengaruhi jiwa secara langsung, seperti bunyi: kuning itu keras, biru itu dalam.</p>
      <p>CED menyebut abstraksi di antara gerakan-gerakan modernisme. Bagi Kandinsky, itu tujuan spiritual: membebaskan lukisan dari dunia material. Ia salah satu pendiri kelompok <b>Der Blaue Reiter</b> (Penunggang Kuda Biru). Sebagian sarjana membaca kedua bagian namanya sebagai bencana dan harapan, sebuah kiamat dan pembaruan.</p>
      <p>Dalam ujian: abstraksi dan teori-teori spiritual dan musikalnya; bandingkan ${work(136).title}.</p>
      <p>Gambar: ${red("warna-warna hangat")} dan ${blue("warna-warna dingin")}, berdenyut seperti nada.</p>`,
    fig: "Nada-nada warna",
  },
  {
    kicker: '4.1', title: "Potret Diri sebagai Prajurit", sub: "Ernst Ludwig Kirchner: luka perang", ...S(133),
    body: `
      ${plate(133)}
      <p class="lede">Kirchner melukis dirinya berseragam, mata kosong, mengangkat tunggul tangan kanannya yang berdarah, tangan yang ia pakai untuk melukis. Di belakangnya berdiri seorang model telanjang dan sebuah kanvas.</p>
      <p>Ia tidak pernah kehilangan tangannya. Ia mendaftar sebagai sukarelawan tentara pada 1915 dan mengalami gangguan jiwa dalam latihan; amputasi itu adalah metafora: perang telah memotong kemampuannya melukis, kreativitasnya, kejantanannya. Model dan kanvas kosong adalah hal yang tak lagi dapat ia raih.</p>
      <p>Kirchner adalah salah satu pendiri <b>Die Brücke</b> (Jembatan), kelompok <b>Ekspresionis Jerman</b> yang dibentuk di Dresden pada 1905. Gayanya: warna keras dan tidak alami, bentuk yang diratakan dan bersudut, tubuh yang terdistorsi, dipengaruhi seni Afrika dan Oseania serta cukilan kayu Jerman. Di sini gaya itu membawa trauma.</p>
      <p>Dalam ujian: Ekspresionisme dan Perang Dunia I; seni sebagai tanggapan terhadap perang (bandingkan ${work(134).title}).</p>
      <p>Gambar: ${blue("seragam")}, ${red("tangan yang terpotong")}.</p>`,
    fig: "Tangan pelukis, hilang",
  },
  {
    kicker: '4.1', title: "Komposisi dengan Merah, Biru, dan Kuning", sub: "Piet Mondrian: kisi untuk harmoni universal", ...S(136),
    body: `
      ${plate(136)}
      <p class="lede">Sebuah persegi merah besar di kanan atas, persegi biru kecil di kiri bawah, secuil kuning di kanan bawah, bidang-bidang putih, dan garis hitam dengan ketebalan berbeda: tidak ada yang lain.</p>
      <p>Mondrian mereduksi lukisan menjadi unsur-unsurnya: garis lurus, sudut siku-siku, tiga warna primer, serta non-warna putih, abu-abu, dan hitam. Keseimbangan datang dari <b>asimetri</b>: bobot merah yang besar dijawab oleh biru dan kuning yang kecil dan intens serta oleh garis-garisnya.</p>
      <p>Ia menyebutnya <b>Neo-Plastisisme</b> dan tergabung dalam gerakan Belanda <b>De Stijl</b>, yang didirikan pada 1917. Dipengaruhi Teosofi, ia meyakini bahwa hubungan-hubungan murni semacam itu dapat mengungkapkan harmoni universal di balik tampilan lahiriah, dan bahwa seni seperti ini menunjuk pada masyarakat yang harmonis. Kisinya menyebar ke arsitektur, furnitur, dan desain grafis.</p>
      <p>Dalam ujian: abstraksi; bandingkan ${work(132).title} (spontan) dengan karya ini (tepat).</p>
      <p>Gambar menarik garis-garisnya, lalu ${red("yang merah")} dan ${blue("yang biru")} (dan kuningnya, dalam warna abu-abu).</p>`,
    fig: "Garis, lalu warna",
  },
  {
    kicker: '4.1', title: "Hutan Rimba", sub: "Wifredo Lam: modernisme Afro-Kuba", ...S(142),
    body: `
      ${plate(142)}
      <p class="lede">Batang-batang tebu yang tinggi, dan di antaranya sosok-sosok berwajah seperti topeng, berkaki-tangan panjang, dengan tubuh tumbuhan dan hewan, berdesakan dari tepi ke tepi.</p>
      <p>Lam, orang Kuba keturunan Tionghoa, Afrika, dan Eropa, bekerja di Paris bersama Picasso dan kaum Surealis, lalu kembali ke Kuba pada 1941. Ia memakai fragmentasi Kubisme dan bentuk hibrida Surealisme untuk melukis budaya Afro-Kuba dari dalam: sosok-sosok itu mengisyaratkan <b>orisha</b> Santería, dan tebu adalah tanaman perkebunan kolonial tempat orang Afrika yang diperbudak dipaksa bekerja.</p>
      <p>Jika Picasso meminjam topeng Afrika sebagai bentuk, Lam mengklaimnya sebagai warisannya sendiri, jawaban terhadap <b>primitivisme</b>; ia mengatakan ingin melukis drama negerinya. Karya ini dibuat dengan gouache di atas kertas, kemudian dipasang pada kanvas; MoMA membelinya pada 1945.</p>
      <p>Dalam ujian: interaksi budaya (bandingkan ${work(126).title}); kolonialisme dan warisannya; modernisme di luar Eropa.</p>
      <p>Gambar: ${blue("tebu")}, dan ${red("sosok-sosok berwajah topeng")} di dalamnya.</p>`,
    fig: "Sosok-sosok di antara tebu",
  },
  {
    kicker: '4.1', title: "Rumah di New Castle County", sub: "Venturi, Rauch, dan Scott Brown: sebuah rumah posmodern", ...S(152),
    body: `
      ${plate(152)}
      <p class="lede">Sebuah rumah di hutan Delaware untuk keluarga beranggotakan tiga orang yang gemar mengamati burung: sebuah gable lebar berpenutup sirap, dan di depannya layar datar berlubang lengkung, ditahan menjauh dari rumah seperti papan tanda.</p>
      <p>Layar itu tidak berfungsi struktural: ia hanya fasad, tempelan, lambang “rumah” dan sejarah, yang menurut Venturi berasal dari Barok Austria. Di belakang berdiri kolom-kolom pendek yang jenaka seperti kartun; di dalam, ruang musik berlangit-langit lengkung memiliki organ dan lengkungan yang dicat. Jendela-jendela besar membuka ruang sarapan ke arah burung-burung. Rangka kayu dan plesteran, bukan baja dan kaca.</p>
      <p>Inilah <b>posmodernisme</b>, yang menurut CED menantang Gaya Internasional. Venturi menjawab “less is more” dari Mies dengan “less is a bore” (dalam bukunya <i>Complexity and Contradiction in Architecture</i>, 1966); bersama Denise Scott Brown ia membela ornamen, simbol, kecerdikan, dan lanskap Amerika yang biasa.</p>
      <p>Dalam ujian: posmodernisme melawan modernisme (bandingkan ${work(146).title} dan ${work(135).title}); rujukan sejarah yang dipakai dengan ironi.</p>
      <p>Gambar: ${blue("rumah ber-gable")}, dan ${red("layar berlengkung")} yang meluncur dari mukanya.</p>`,
    fig: "Sebuah fasad, ditahan menjauh dari rumah",
  },
  // ---------- 4.2 ----------
  {
    kicker: '4.2', title: "Y no hai remedio (Dan Tak Ada yang Dapat Dilakukan)", sub: "Francisco de Goya, The Disasters of War, plat 15", ...S(106),
    body: `
      ${plate(106)}
      <p class="lede">Seorang pria terikat pada tiang, dengan mata tertutup, menghadapi senapan sebuah regu tembak yang larasnya menyembul dari tepi kanan; di belakangnya yang lain menunggu giliran; sesosok mayat tergeletak di kakinya.</p>
      <p>Tentara Napoleon menyerbu Spanyol pada 1808, dan Perang Semenanjung membawa kekejaman dari kedua pihak. Goya, pelukis istana raja Spanyol, mencatatnya dalam serangkaian cetakan, <b>Los Desastres de la Guerra</b>, yang dibuat sejak 1810 hingga 1820-an. Para prajurit tak berwajah; korbannya adalah seorang individu. Judul-judulnya adalah komentar getir: “dan tak ada yang dapat dilakukan.”</p>
      <p>Ia memakai <b>etsa</b> (garis yang digigit ke pelat tembaga dengan asam), drypoint, burin, dan pengilapan: seni grafis, medium untuk banyak salinan. Tetapi serial ini terlalu berbahaya untuk diterbitkan: baru terbit pada ${M.GOYA.published}, ${M.GOYA.published - M.GOYA.died} tahun setelah kematiannya, dalam edisi berisi ${M.GOYA.plates} plat.</p>
      <p>Dalam ujian: tujuan dan khalayak (karya yang dibuat untuk bersaksi, tak diterbitkan selama puluhan tahun); bandingkan lukisan Goya <i>Tiga Mei 1808</i>.</p>
      <p>Gambar: ${red("korban")}, dan ${blue("senapan-senapan")} yang masuk dari tepi.</p>`,
    fig: "Senapan dari tepi",
  },
  {
    kicker: '4.2', title: "The Oxbow", sub: "Thomas Cole: alam liar dan tanah yang dihuni", ...S(109),
    body: `
      ${plate(109)}
      <p class="lede">Dari Gunung Holyoke di Massachusetts, setelah badai petir: di kiri, hutan liar dan pohon yang tersambar di bawah awan badai; di kanan, lembah bermandikan matahari dengan ladang-ladang di sekitar kelokan besar Sungai Connecticut, oxbow itu.</p>
      <p>Sebuah diagonal membagi kanvas antara <b>alam liar</b> dan <b>budi daya</b>. Cole melukis dirinya di bagian bawah, sosok mungil di depan easel, menatap kita. Skala dan drama alam, badai yang berlalu, adalah <b>yang agung (sublime)</b> dalam Romantisisme; lembah yang damai adalah suasana pastoral.</p>
      <p>Cole mendirikan <b>Hudson River School</b>, gerakan lanskap Amerika yang pertama. Ia melukis ini untuk dipamerkan di National Academy of Design di New York, sebuah karya unggulan besar untuk membuktikan dirinya kepada publik. Sebagian sarjana membaca lereng bukit yang gundul di kejauhan sebagai huruf Ibrani (“Nuh,” atau, terbalik, “Yang Mahakuasa”), yang akan menjadikan tanah itu teks suci; pembacaan itu masih diperdebatkan. Apakah lukisan ini perayaan kemajuan Amerika atau peringatan terhadapnya? Kedua pembacaan itu diajukan.</p>
      <p>Dalam ujian: lanskap dan identitas nasional; Romantisisme di Amerika; bandingkan ${work(118).title}.</p>
      <p>Gambar: ${blue("alam liar dan badai")}, ${red("oxbow dan ladang-ladang")}.</p>`,
    fig: "Liar di satu sisi, dihuni di sisi lain",
  },
  {
    kicker: '4.2', title: "Kapal Budak", sub: "J. M. W. Turner: sebuah topan, dan sebuah kejahatan", ...S(111),
    body: `
      ${plate(111)}
      <p class="lede">Sebuah kapal berlayar menuju badai di bawah matahari terbenam semerah darah; di latar depan, di laut yang bergolak, kaki dan tangan yang terbelenggu tenggelam sementara ikan dan burung mendekat.</p>
      <p>Turner mengingat pembantaian di kapal <b>Zong</b> pada ${M.ZONG.year}, ketika kapten sebuah kapal budak Inggris melemparkan sekitar ${M.ZONG.dead} orang Afrika yang sakit dan sekarat ke laut agar para pemilik kapal dapat menagih asuransi. Lukisan ini dipamerkan di Royal Academy pada ${M.ZONG.ra}, saat Konvensi Anti-Perbudakan Dunia bersidang di London: Inggris telah menghapus perbudakan di koloni-koloninya, tetapi perdagangan itu berlanjut di tempat lain.</p>
      <p>Gaya Turner bercorak Romantik dan hampir abstrak: warna dan cahaya melarutkan bentuk menjadi pusaran, kekuatan alam yang <b>agung (sublime)</b> mencerminkan kekejaman manusia. Para kritikus terpecah; kritikus John Ruskin memilikinya dan menulis tentangnya dengan kagum.</p>
      <p>Dalam ujian: seni dengan tujuan moral dan politik; yang agung (the sublime); bagaimana sapuan yang longgar dan ekspresif membentuk makna.</p>
      <p>Gambar: ${blue("kapal itu")} terus berlayar, ${red("orang-orang yang tenggelam")} di ombak.</p>`,
    fig: "Kapal terus berlayar",
  },
  {
    kicker: '4.2', title: "Olympia", sub: "Édouard Manet: Venus yang balas menatap", ...S(115),
    body: `
      ${plate(115)}
      <p class="lede">Seorang perempuan telanjang berbaring di tempat tidur dan menatap lurus ke arah kita. Seorang pelayan membawakan buket bunga untuknya, dari seorang klien; seekor kucing hitam melengkungkan punggungnya di dekat kakinya.</p>
      <p>Manet mengambil pose itu dari <i>Venus dari Urbino</i> karya Titian (${M.OLYMPIA.titian}), tetapi menjadikan sang dewi seorang pelacur kelas atas Paris modern: nama Olympia lazim dipakai para pelacur, dan sandal, pita, gelang, serta anggrek yang dikenakannya adalah mode. Anjing tidur Titian, tanda kesetiaan, menjadi seekor kucing yang waspada. Modelnya adalah Victorine Meurent; pelayannya diperankan seorang perempuan bernama Laure.</p>
      <p>Cahaya datar dan keras dengan sedikit pemodelan, kontur yang tegas, dan tatapan yang lugas dan menantang: di Salon ${M.OLYMPIA.salon} para kritikus dan khalayak murka, dan penjaga harus melindunginya. Penonton ditempatkan sebagai sang klien. Para sarjana kemudian mempertanyakan peran sang pelayan, seorang perempuan kulit hitam yang diberi peran sebagai pembantu, sebagai bagian dari makna lukisan ini.</p>
      <p>Dalam ujian: khalayak yang memusuhi seni yang memutus tradisi; apropriasi karya seorang maestro lama; tatapan (the gaze).</p>
      <p>Gambar: ${red("tatapan Olympia")} keluar dari lukisan, ${blue("sang pelayan")} di belakang.</p>`,
    fig: "Tatapan, ke arah kita",
  },
  {
    kicker: '4.2', title: "Warga Kota Calais", sub: "Auguste Rodin: enam pria, sejajar dengan kita", ...S(119),
    body: `
      ${plate(119)}
      <p class="lede">Pada ${M.BURGHERS.siege}, selama Perang Seratus Tahun, Raja Edward III dari Inggris menawarkan untuk menyelamatkan Calais yang terkepung jika enam warga terkemukanya menyerahkan diri untuk dihukum mati. Enam orang menyatakan diri sukarela; permohonan sang ratu menyelamatkan mereka.</p>
      <p>Kota itu memesan sebuah monumen pada ${M.BURGHERS.asked}, dengan harapan mendapat satu sosok pahlawan. Rodin membuat ${M.BURGHERS.men} pria dari perunggu, lebih besar dari ukuran manusia, masing-masing sendirian dengan rasa takut dan tekadnya, bertelanjang kaki, berbusana kain karung, dengan tali di leher mereka, dan kunci kota di tangan salah seorang di antaranya. Tubuh mereka kasar, tangan dan kakinya diperbesar, permukaannya dimodel dengan bekas-bekas tanah liat.</p>
      <p>Rodin ingin patung-patung itu ditempatkan setinggi permukaan tanah, agar orang yang lewat bertemu dengan mereka sebagai sesama. Kota meresmikannya pada ${M.BURGHERS.unveiled} di atas alas yang tinggi. Karya ini memperlihatkan pemesan dan seniman yang saling bertarik ke arah berbeda soal sebuah monumen publik dan khalayaknya.</p>
      <p>Dalam ujian: tujuan, pemesan, dan khalayak; monumen yang menolak konvensi kepahlawanan.</p>
      <p>Gambar: ${red("keenam warga kota")} setinggi jalan, lalu ditinggikan di atas ${blue("alas patung")}.</p>`,
    fig: "Enam pria, diangkat lalu diturunkan",
  },
  {
    kicker: '4.2', title: "Lembar Peringatan untuk Karl Liebknecht", sub: "Käthe Kollwitz: duka dalam cukilan kayu", ...S(134),
    body: `
      ${plate(134)}
      <p class="lede">Para pekerja membungkuk di atas jenazah Karl Liebknecht, pemimpin gerakan Spartakis komunis Jerman, yang dibunuh di Berlin pada Januari ${M.KOLLWITZ.murdered}.</p>
      <p>Kollwitz diminta keluarganya untuk menggambarnya; ia membuat sketsanya di kamar jenazah. Ia bukan seorang komunis, tetapi ia bersimpati pada para pekerja yang berduka atasnya. Setelah mencoba etsa dan litografi, ia memotong gambar itu sebagai <b>cukilan kayu (woodcut)</b>, cetak relief: semua yang tercetak hitam dibiarkan menonjol, semua yang putih dicukil habis, sehingga menghasilkan bentuk yang tegas dan bergerigi. Inskripsinya berbunyi, kira-kira, “Yang hidup untuk yang mati. Untuk mengenang 15 Januari 1919.”</p>
      <p>Komposisinya mengingatkan pada Ratapan atas jenazah Kristus (Lamentation), dalam wujud sekuler: seorang martir yang diratapi rakyat. Cetakan dapat menjangkau banyak orang dengan murah; Kollwitz membuat seni untuk kelas pekerja dan tentang duka, perang, dan kemiskinan.</p>
      <p>Dalam ujian: tujuan dan khalayak; seni grafis dan distribusi massal; bandingkan ${work(133).title}.</p>
      <p>Gambar: ${red("Liebknecht")}, dan ${blue("para pelayat")} membungkuk di atasnya satu per satu.</p>`,
    fig: "Para pelayat membungkuk",
  },
  {
    kicker: '4.2', title: "Villa Savoye", sub: "Le Corbusier: mesin untuk tempat tinggal", ...S(135),
    body: `
      ${plate(135)}
      <p class="lede">Sebuah kotak putih di atas tiang-tiang ramping di padang rumput di luar Paris, rumah akhir pekan keluarga Savoye, dirancang untuk memperlihatkan <b>Lima Butir Arsitektur Baru</b> milik Le Corbusier.</p>
      <ol>${M.FIVE.map(p => `<li><b>${p}</b></li>`).join('')}</ol>
      <p><b>Pilotis</b> (tiang beton bertulang) mengangkat rumah dari tanah; karena rangka menanggung beban, dinding dapat diletakkan di mana saja (<b>denah bebas</b>) dan fasad bebas dari struktur (<b>fasad bebas</b>), sehingga <b>jendela pita</b> dapat membentang mengelilingi seluruh bangunan; dan atap datar menjadi <b>taman</b>. Lantai dasar berkaca lengkung mengikuti lingkaran putar sebuah mobil, yang masuk ke bawah rumah; sebuah ramp naik melewatinya.</p>
      <p>Le Corbusier menyebut rumah sebagai “mesin untuk tempat tinggal.” Vila ini adalah karya penting <b>Gaya Internasional</b>, dibuat untuk klien kaya tetapi dimaksudkan sebagai model bagi dunia modern. Atapnya bocor parah, dan keluarga itu mengeluh.</p>
      <p>Dalam ujian: bahan baru arsitektur modern dan tujuannya; bandingkan ${work(139).title} dan ${work(152).title}.</p>
      <p>Gambar membangun kelima butir itu satu per satu: ${red("pilotis")}, kotaknya, ${blue("jendela pita")}, taman atap.</p>`,
    fig: "Lima butir, satu per satu",
  },
  {
    kicker: '4.2', title: "Ilustrasi dari Hasil Rencana Lima Tahun Pertama", sub: "Varvara Stepanova: fotomontase untuk negara", ...S(137),
    body: `
      ${plate(137)}
      <p class="lede">Sebuah halaman dari buku propaganda Soviet: foto-foto yang digunting dan digabungkan, potret Lenin di atas, kerumunan dan pabrik di bawah, ditata dalam diagonal yang kuat.</p>
      <p>Rencana Lima Tahun Pertama Stalin (${M.PLAN.from}–${M.PLAN.to}) memaksa Uni Soviet memasuki industri berat dan pertanian kolektif, dengan korban jiwa yang mengerikan. Buku itu melaporkan hasil-hasilnya. <b>Fotomontase</b> menggabungkan potongan-potongan foto menjadi satu gambar: teknik ini meminjam otoritas kamera untuk menunjukkan sesuatu yang tidak bisa ditunjukkan satu foto saja, yaitu rakyat, pemimpin pendirinya, dan Rencana itu sebagai satu kesatuan.</p>
      <p>Stepanova adalah seorang <b>Konstruktivis</b> terkemuka: seniman Rusia yang menolak seni demi seni dan memilih desain yang melayani masyarakat baru (poster, buku, tekstil, teater). Di sini pengabdian itu menjadi propaganda di bawah kediktatoran yang tak lama kemudian hanya mengizinkan Realisme Sosialis.</p>
      <p>Dalam ujian: seni yang melayani negara; media baru (fotografi dan cetak); tujuan dan khalayak.</p>
      <p>Gambar menggeser masuk foto-foto yang digunting: ${red("Lenin")}, ${blue("para pekerja dan karya mereka")}.</p>`,
    fig: "Foto-foto gunting, ditata diagonal",
  },
  {
    kicker: '4.2', title: "Objek (Le Déjeuner en fourrure)", sub: "Meret Oppenheim: cangkir teh berbalut bulu", ...S(138),
    body: `
      ${plate(138)}
      <p class="lede">Sebuah cangkir teh, lepek, dan sendok yang dibeli di toko di Paris, dibalut bulu rusa gazel Tiongkok. Bayangkan minum darinya.</p>
      <p>Konon, ketika Oppenheim mengenakan gelang berbulu di sebuah kafe, Picasso berkata bahwa apa pun bisa dibalut bulu, “bahkan cangkir dan lepek ini.” Ia membuat benda itu untuk pameran <b>Surealis</b> pada 1936; André Breton memberinya judul “Luncheon in Fur” (“Makan Siang dalam Bulu”), yang mengingatkan pada <i>Le Déjeuner sur l’herbe</i> karya Manet dan novel <i>Venus in Furs</i>.</p>
      <p>Karya ini menyatukan hal-hal yang tidak semestinya bersama, seperti yang dilakukan Surealisme, untuk mengusik: cangkir, benda rumah tangga yang sopan, menjadi bersifat hewani dan sensual. Karya ini sering dibaca dengan kacamata Freud dan seksualitas; Oppenheim, seorang perempuan muda dalam gerakan yang dipimpin pria, menolak direduksi menjadi sekadar muse. MoMA membelinya pada tahun yang sama.</p>
      <p>Dalam ujian: Surealisme; objek temuan (found object); tanggapan khalayak; bandingkan ${work(144).title}.</p>
      <p>Gambar: ${blue("cangkir, lepek, dan sendok")}, dan ${red("bulunya")} yang menutupinya.</p>`,
    fig: "Bulu di atas porselen",
  },
  {
    kicker: '4.2', title: "Seri Migrasi, Panel 49", sub: "Jacob Lawrence: Migrasi Besar dalam enam puluh gambar", ...S(141),
    body: `
      ${plate(141)}
      <p class="lede">Pada panel ${M.MIGRATION.n}, seutas tali membagi sebuah ruang makan: di satu sisi para pengunjung kulit putih, di sisi lain yang berkulit hitam. Keterangannya: mereka menemukan diskriminasi di Utara juga, meskipun berbeda dari yang mereka kenal di Selatan.</p>
      <p>Lawrence, yang dibesarkan di Harlem oleh orang tua yang datang dari selatan, menceritakan kisah <b>Migrasi Besar (Great Migration)</b> (perpindahan jutaan orang Afrika-Amerika dari Selatan yang pedesaan ke kota-kota di Utara sejak sekitar 1910) dalam ${M.MIGRATION.panels} panel bertuliskan keterangan. Ia meneliti hal itu di perpustakaan dan dari ingatan komunitasnya.</p>
      <p>Ia melukis semua panel sekaligus, satu warna demi satu warna di seluruh panel, sehingga seri ini menyatu; bentuk datar dan warna tegas dalam <b>tempera kasein</b> di atas hardboard. Sebuah majalah mereproduksi banyak panel pada 1941, dan seri ini dibagi antara dua museum: nomor ganjil di Phillips Collection, nomor genap di Museum of Modern Art.</p>
      <p>Dalam ujian: seni yang menceritakan sejarah suatu bangsa, untuk khalayak luas; narasi dalam seri; Renaisans Harlem.</p>
      <p>Gambar: seluruh ${M.MIGRATION.panels} panel mengambil ${blue("setiap warna")} secara bergiliran, dan ${red(`panel ${M.MIGRATION.n}`)} dengan talinya.</p>`,
    fig: "Satu warna di enam puluh panel",
  },
  {
    kicker: '4.2', title: "Mimpi Sore Hari Minggu di Taman Alameda", sub: "Diego Rivera: sejarah Meksiko di dinding hotel", ...S(143),
    body: `
      ${plate(143)}
      <p class="lede">Sebuah <b>fresko</b> setinggi sekitar ${M.ALAMEDA.h} m dan sepanjang ${M.ALAMEDA.w} m, dilukis untuk ruang makan Hotel del Prado, menghadap Alameda, taman tertua di Mexico City. Tokoh-tokoh dari empat abad sejarah Meksiko berjalan-jalan bersama di sana pada hari Minggu.</p>
      <p>Sejarah mengalir kira-kira dari kiri ke kanan: Penaklukan dan era kolonial, Reforma dan kediktatoran Porfirio Díaz, lalu Revolusi. Di tengah ada <b>La Catrina</b>, kerangka berpakaian elegan ciptaan pegrafis José Guadalupe Posada, yang berdiri di sampingnya; ia menggandeng tangan Rivera sendiri semasa kecil, dan Frida Kahlo berdiri di belakangnya.</p>
      <p>Fresko dilukis pada plesteran basah, selapis tambalan per hari (<b>giornata</b>). Rivera adalah pemimpin <b>para pelukis mural Meksiko</b>, yang melukis dinding-dinding publik untuk memberi bangsa itu sejarahnya. Sebuah frasa dalam mural itu, “Dios no existe” (Tuhan tidak ada), menimbulkan kehebohan; frasa itu ditutup, dan Rivera kemudian menghapusnya. Setelah gempa bumi 1985, mural itu dipindahkan ke museumnya sendiri.</p>
      <p>Dalam ujian: seni publik dan khalayak; sejarah nasional; patronase dan kontroversi.</p>
      <p>Gambar menyusun dinding itu dalam ${'giornate'}, lalu ${red("La Catrina")} bersama ${blue("Rivera, Kahlo, dan Posada")}.</p>`,
    fig: "Plesteran sehari sekali",
  },
  {
    kicker: '4.2', title: "Fountain (versi kedua)", sub: "Marcel Duchamp: urinoir sebagai seni", ...S(144),
    body: `
      ${plate(144)}
      <p class="lede">Sebuah urinoar pria, dibeli dari pemasok perlengkapan pipa, diletakkan telentang dan ditandatangani “R. Mutt ${M.FOUNTAIN.first}.”</p>
      <p>Duchamp mengirimkannya pada ${M.FOUNTAIN.first} ke pameran Society of Independent Artists di New York, yang berjanji memamerkan apa pun yang dikirim dengan membayar biaya; karya itu tidak dipamerkan. Aslinya hilang, dikenal dari foto karya Alfred Stieglitz; versi ini berasal dari ${M.FOUNTAIN.second}, salah satu replika yang diizinkan Duchamp di akhir hidupnya.</p>
      <p>Karya ini adalah <b>readymade</b>: benda buatan pabrik biasa yang dipilih seniman dan diberi judul serta sudut pandang baru. Klaimnya adalah bahwa seni ditentukan oleh pilihan dan gagasan seniman, bukan oleh keterampilan atau keindahan. Sebuah pembelaan yang terbit pada masa itu berargumen bahwa apakah Tuan Mutt membuatnya dengan tangannya sendiri tidaklah penting: ia memilihnya. Karya ini termasuk <b>Dada</b>, gerakan anti-seni yang lahir dari Perang Dunia I, dan membuka jalan bagi seni konseptual.</p>
      <p>Dalam ujian: khalayak dan institusi (siapa yang memutuskan apa itu seni?); produksi massal dan apropriasi.</p>
      <p>Gambar memutarnya dari ${blue("dinding tempat benda itu dibuat")} ke posisi telentang, ${red('signed')}.</p>`,
    fig: "Dari dinding, ke posisi telentang",
  },
  {
    kicker: '4.2', title: "Woman, I", sub: "Willem de Kooning: sosok yang diperjuangkan dengan cat", ...S(145),
    body: `
      ${plate(145)}
      <p class="lede">Seorang perempuan raksasa yang duduk dengan mata melotot dan seringai bergigi, tubuhnya terpecah oleh sapuan warna yang menyabet.</p>
      <p>De Kooning mengerjakannya selama sekitar dua tahun, melukis, mengerok, dan melukis ulang, kadang menempelkan kertas koran pada cat yang basah; ia nyaris meninggalkannya. Hasilnya adalah <b>abstraksi gestural</b> (disebut juga action painting): kanvas merekam aktivitas fisik seniman, pergulatan untuk membuat lukisan itu.</p>
      <p>Ia kembali ke sosok perempuan ketika rekan-rekannya sesama <b>Ekspresionis Abstrak</b> telah meninggalkan sosok figur, dan menimba dari sejarah panjang citra dewi serta gambar pin-up dan iklan (dalam sebuah studi, seringai itu bermula dari senyum yang digunting dari iklan majalah). Para penonton menafsirkannya sebagai misoginis, sebagai berhala yang menakutkan, sebagai komik. MoMA membelinya pada 1953: New York telah menjadi pusat dunia seni setelah Perang Dunia II, seperti dicatat CED.</p>
      <p>Dalam ujian: Ekspresionisme Abstrak; tanggapan khalayak; pasar seni Amerika pascaperang.</p>
      <p>Gambar: ${red("seringai dan sabetan")}, ${blue("sapuan-sapuan")} dibubuhkan lalu dikerok.</p>`,
    fig: "Sapuan dibubuhkan dan dikerok",
  },
  {
    kicker: '4.2', title: "Lipstick (Ascending) on Caterpillar Tracks (Lipstik (Naik) di atas Roda Rantai)", sub: "Claes Oldenburg: monumen untuk sebuah protes", ...S(150),
    body: `
      ${plate(150)}
      <p class="lede">Sebuah lipstik raksasa yang menjulang dari rantai tank, setinggi sekitar ${M.LIPSTICK.ft} kaki, dikirim ke Beinecke Plaza Universitas Yale pada 15 Mei ${M.LIPSTICK.installed}.</p>
      <p>Mahasiswa pascasarjana arsitektur memesannya dari Oldenburg, alumnus Yale, tanpa meminta izin universitas, dan memasangnya di plaza, di antara gedung-gedung monumental universitas, sebagai panggung pidato menentang Perang Vietnam. Lipstik itu semula berujung vinil lembut yang dapat digembungkan dengan pompa; ujung itu melorot. Oldenburg membawanya pergi tahun berikutnya dan membuatnya kembali dari baja dan aluminium; Yale menerima versi baru itu pada ${M.LIPSTICK.remade}, dan kini lipstik itu berdiri di halaman sebuah residential college.</p>
      <p>Oldenburg adalah seniman <b>Pop</b> yang dikenal lewat benda-benda sehari-hari yang kolosal, lembut, atau diperbesar. Di sini sebuah kosmetik, tanda feminin dan erotis, menunggangi mesin perang: “make love, not war.”</p>
      <p>Dalam ujian: tujuan dan khalayak (monumen protes, hadiah tanpa izin); patung publik; Pop.</p>
      <p>Gambar: ${blue("rantai tank")}, dan ${red("lipstik")} yang menjulang.</p>`,
    fig: "Lipstik di atas tank",
  },
  // ---------- 4.3 ----------
  {
    kicker: '4.3', title: "Benda Mati di Studio", sub: "Louis-Jacques-Mandé Daguerre: daguerreotype awal", ...S(110),
    body: `
      ${plate(110)}
      <p class="lede">Plaster casts, a wicker-covered bottle, a framed picture: one of the first successful daguerreotypes, made in ${M.DAGUERRE.made}.</p>
      <p>A <b>daguerreotype</b> is a single, unique image on a silver-plated copper plate. The plate was made light-sensitive with iodine vapour and exposed in a camera; the invisible image was developed with mercury fumes and fixed with salt. It cannot be copied: there is no negative. The detail is astonishing; the surface is a mirror.</p>
      <p>Exposures then took minutes, so the subject had to hold still: plaster casts were ideal, and the arrangement of classical fragments imitates a painted still life, claiming a place in art’s tradition. The process was announced in 1839 and made public by the French state in August ${M.DAGUERRE.public}, as a gift to the world.</p>
      <p>On the exam: the new medium of photography; how a technique shapes subject and composition.</p>
      <p>The figure: light from ${blue("alam benda itu")} through the lens onto ${red("pelatnya")}, upside down.</p>`,
    fig: "Cahaya ke atas pelat perak",
  },
  {
    kicker: '4.3', title: "Nadar Mengangkat Fotografi ke Puncak Seni", sub: "Honoré Daumier: litograf yang menertawakan fotografi", ...S(114),
    body: `
      ${plate(114)}
      <p class="lede">Fotografer Nadar, di keranjang balon udara, mencengkeram topi dan kameranya di atas Paris, tempat setiap bangunan memasang papan bertuliskan “Photographie.”</p>
      <p>Nadar adalah fotografer potret paling terkenal di Paris, dan pada ${M.NADAR.aerial} ia membuat foto udara pertama, dari sebuah balon di dekat Paris. Keterangan Daumier bermain kata atas perdebatan saat itu: apakah fotografi seni, atau kerajinan mekanis? Mengangkatnya “ke ketinggian seni” adalah lelucon: fotografi memang naik, tetapi hanya dalam balon; sementara itu ia ada di mana-mana, sebuah bisnis.</p>
      <p>Daumier menggambarnya sebagai <b>litograf</b>: digambar dengan krayon berminyak di atas batu, yang dibasahi dan diberi tinta sehingga hanya goresan berminyak yang tercetak. Cara ini murah dan cepat, ideal untuk surat kabar satir tempat Daumier menerbitkan ribuan cetakan bagi khalayak massal.</p>
      <p>Dalam ujian: media baru (litografi, fotografi) dan penerimaan terhadap fotografi.</p>
      <p>Gambar: ${blue("balon udara")} naik di atas kota yang penuh ${red('“Photographie”')} papan nama.</p>`,
    fig: "Photographie di mana-mana",
  },
  {
    kicker: '4.3', title: "Kuda dalam Gerak", sub: "Eadweard Muybridge: dua belas kamera dan seekor kuda berderap", ...S(117, 'muybridge'),
    body: `
      ${plate(117)}
      <p class="lede">Pernahkah kuda yang berderap mengangkat keempat kakinya dari tanah sekaligus? Leland Stanford, mantan gubernur California dan pemilik kuda pacu, menyewa fotografer Muybridge untuk mencari tahu.</p>
      <p>Di peternakan Stanford di Palo Alto pada 1878, Muybridge memasang ${M.MUYBRIDGE.cameras} kamera di sepanjang lintasan, masing-masing dipicu oleh benang yang diputus kuda saat berlari lewat, dengan penyinaran sangat cepat di depan latar putih. Bingkai-bingkainya menunjukkan bahwa keempat kaki memang terangkat dari tanah, tetapi terkumpul di bawah tubuh, tidak terentang ke depan dan ke belakang seperti yang digambarkan para pelukis selama berabad-abad.</p>
      <p>Hasilnya diterbitkan sebagai kartu dan di majalah; Muybridge kemudian memproyeksikan rangkaiannya sebagai gambar bergerak, satu langkah menuju sinema. Fotografi di sini adalah bukti: ia mengungkap apa yang tak bisa dilihat mata, dan para pelukis harus mengubah cara mereka menggambar kuda.</p>
      <p>Dalam ujian: fotografi sebagai teknologi pengetahuan; seri dan urutan.</p>
      <p>Gambar: ${red("kuda itu")} berlari melewati ${blue(`${M.MUYBRIDGE.cameras} cameras`)}, tiap bingkai disinari saat ia melintas.</p>`,
    fig: "Dua belas bingkai sebuah derap",
  },
  {
    kicker: '4.3', title: "Gedung Carson, Pirie, Scott and Company", sub: "Louis Sullivan: rangka baja yang ditampilkan apa adanya", ...S(124),
    body: `
      ${plate(124)}
      <p class="lede">A department store in Chicago, ${M.CARSON.floors} stories in its extended form: a <b>steel frame</b> clad in white terra cotta, with wide windows, and a rounded corner tower over the entrance.</p>
      <p>Chicago rebuilt after its great fire of 1871 with a new building type: the steel-frame skyscraper, in which a skeleton carries the weight and walls hang on it. Sullivan let the frame show as a grid; each bay holds a <b>Chicago window</b>, a large fixed pane flanked by narrow sashes that open. He wrote that “form ever follows function.”</p>
      <p>The lower two floors, where shoppers walk past, carry lavish cast-iron <b>ornament</b> of plant forms, framing the display windows and the corner entrance like picture frames: to draw customers in. Above, the plain grid of offices and sales floors. Function shapes each part.</p>
      <p>On the exam: the steel frame and skyscrapers; ornament and function; compare ${work(146).title}.</p>
      <p>The figure raises ${red("rangkanya")} floor by floor, then the skin and windows, with ${blue("ornamennya")} at the base.</p>`,
    fig: "Rangka dulu, kulit kemudian",
  },
  {
    kicker: '4.3', title: "Dek Antara", sub: "Alfred Stieglitz: foto tentang bentuk-bentuk", ...S(127),
    body: `
      ${plate(127)}
      <p class="lede">Di sebuah kapal yang menyeberangi Atlantik, para penumpang kelas termurah, steerage, berdesakan di dek bawah; di atas mereka, di sebuah jembatan penghubung dan dek atas, orang-orang lain memandang ke bawah.</p>
      <p>Stieglitz memotretnya pada 1907 di atas kapal laut yang berlayar dari New York ke Eropa (jadi kebanyakan mereka adalah orang yang pulang, bukan imigran yang baru tiba). Ia kemudian mengatakan bahwa ia melihat sebuah gambar tentang bentuk-bentuk: diagonal jembatan penghubung, sebuah cerobong, tiang yang miring, topi jerami, tangga besi, dan perasaan orang-orang. Ia hanya punya satu pelat tersisa.</p>
      <p>Stieglitz memperjuangkan fotografi sebagai seni modern, di galerinya 291 dan jurnalnya <i>Camera Work</i>, tempat ia menerbitkan foto ini sebagai <b>fotogravir</b> (foto yang dicetak dengan tinta dari pelat yang dietsa) pada 1911. Detailnya yang tajam dan tanpa manipulasi serta struktur formalnya menandai peralihan dari Piktorialisme yang lembut fokus ke <b>fotografi lurus (straight photography)</b>.</p>
      <p>Dalam ujian: fotografi sebagai seni; pembacaan formal atas gambar dokumenter; pembagian kelas yang ditampilkan lewat bentuk.</p>
      <p>Gambar: ${red("jembatan penghubung dan garis-garisnya")} membelah kapal, ${blue("dek atas")} di atasnya.</p>`,
    fig: "Kapal terbelah dua",
  },
  {
    kicker: '4.3', title: "Ciuman (Brancusi)", sub: "Constantin Brancusi: dua sosok, satu balok", ...S(129),
    body: `
      ${plate(129)}
      <p class="lede">Dua sosok yang berpelukan, dibuat dari satu balok batu yang nyaris tak diubah: lengan mereka melingkarinya, mata dan bibir mereka bertemu di garis tengah.</p>
      <p>Brancusi, orang Rumania di Paris, sempat bekerja sebentar di studio Rodin lalu pergi (“tidak ada yang tumbuh di bawah pohon besar,” konon katanya). Berlawanan dengan pemodelan dalam tanah liat, ia mempraktikkan <b>pahat langsung (direct carving)</b>: memotong batu sendiri, menghormati bentuk balok dan materialnya. Bentuk-bentuknya disederhanakan hampir menjadi geometri, mendekati ukiran rakyat dan seni di luar Eropa yang sedang ditemukan para modernis.</p>
      <p>Ia membuat banyak versi tema ini selama puluhan tahun; salah satunya menandai sebuah makam di Paris. Dibandingkan dengan <i>Kiss</i> karya Rodin yang terkenal, yang sepenuhnya daging dan gairah, karya Brancusi adalah balok persatuan dan keabadian.</p>
      <p>Dalam ujian: bahan dan teknik (pahat langsung); abstraksi dalam seni patung; bandingkan ${work(128).title} karya Klimt, yang dibuat pada tahun-tahun yang sama.</p>
      <p>Gambar menyatukan kedua belahan: ${red("garis temu keduanya")}, ${blue("lengan-lengannya")} yang mengikat mereka.</p>`,
    fig: "Dua belahan dari satu balok",
  },
  {
    kicker: '4.3', title: "Fallingwater", sub: "Frank Lloyd Wright: rumah di atas air terjun", ...S(139),
    body: `
      ${plate(139)}
      <p class="lede">A weekend house for the Pittsburgh department-store owner Edgar J. Kaufmann and his family, built over a waterfall on Bear Run in the woods of western Pennsylvania.</p>
      <p>The Kaufmanns expected a house facing the falls; Wright put it on top of them. Broad terraces of <b>reinforced concrete</b> project over the stream as <b>cantilevers</b>, anchored at one end to the rock and to a core of local sandstone; the sound of water fills the house. Stone from the site, a boulder left as the hearth, bands of glass: <b>organic architecture</b>, the building growing from its place.</p>
      <p>The cantilever was a new structural possibility of steel and concrete. The long terraces echo the rock ledges; the horizontal lines recall Wright’s Prairie houses and the influence of Japanese architecture. The cantilevers sagged and later had to be reinforced.</p>
      <p>On the exam: technology and material; architecture and setting; compare ${work(135).title}.</p>
      <p>The figure: ${blue("aliran sungai dan air terjunnya")}, and ${red("teras-terasnya")} sliding out over them.</p>`,
    fig: "Teras di atas air terjun",
  },
  {
    kicker: '4.3', title: "Gedung Seagram", sub: "Ludwig Mies van der Rohe dan Philip Johnson: kotak kaca yang disempurnakan", ...S(146),
    body: `
      ${plate(146)}
      <p class="lede">Menara perkantoran ${M.SEAGRAM.floors} lantai di Park Avenue, New York, setinggi sekitar ${M.SEAGRAM.m} m, untuk perusahaan wiski Seagram: lempeng kaca berwarna perunggu yang mundur di belakang plaza terbuka.</p>
      <p>Rangka bajanya dibungkus <b>dinding tirai (curtain wall)</b> kaca yang tidak menanggung beban. Mies menambahkan <b>balok I</b> perunggu pada mukanya sebagai tiang jendela (mullion): balok itu mengungkapkan struktur di belakangnya, tetapi tidak bekerja secara struktural. Memundurkan menara sekitar ${M.SEAGRAM.back} m dari jalan memberi kota sebuah plaza granit dengan dua kolam, hadiah lahan yang murah hati di jalan termahal di dunia.</p>
      <p>Phyllis Lambert, putri pemimpin Seagram, mendorong agar Mies menjadi arsiteknya. Bangunan ini adalah klasik <b>Gaya Internasional</b>: “less is more,” proporsi, presisi, bahan mewah. Bangunan ini menjadi model menara korporat di seluruh dunia, patronase korporat seperti yang dijelaskan CED, dan sasaran kritik para kritikus pascamodern.</p>
      <p>Dalam ujian: rangka baja dan dinding tirai; patronase korporat; bandingkan ${work(124).title} dan ${work(152).title}.</p>
      <p>Gambar: ${blue("plazanya")} dan kemunduran bangunannya, serta menara yang menjulang dengan ${red("mullion perunggunya")}.</p>`,
    fig: "Menara kaca di belakang plaza",
  },
  {
    kicker: '4.3', title: "Diptik Marilyn", sub: "Andy Warhol: seorang bintang, lima puluh kali", ...S(147),
    body: `
      ${plate(147)}
      <p class="lede">Lima puluh gambar wajah Marilyn Monroe dari foto publisitas: ${M.MARILYN.per} berwarna cerah di panel kiri, ${M.MARILYN.per} hitam putih di panel kanan, memudar dan mengabur.</p>
      <p>Warhol membuatnya beberapa pekan setelah kematian Monroe pada Agustus 1962. Ia memakai <b>sablon (silkscreen)</b> (serigrafi): foto dipindahkan ke layar jaring halus, tempat tinta ditekan menembusnya ke kanvas, metode cetak komersial yang memungkinkannya mengulang gambar seperti sebuah produk. Warna dibubuhkan dalam blok-blok datar yang sedikit meleset dari register: bibir, perona mata, rambut.</p>
      <p>Ini adalah <b>seni Pop</b>: gambar yang diambil dari media massa dan iklan (gambar siap pakai yang menurut CED cepat diapropriasi para seniman). <b>Diptik</b> adalah karya dua panel, format altar Kristen: sang bintang sebagai ikon. Sisi kanan yang memudar telah dibaca sebagai kematian dan lenyapnya pribadi di balik selebritas.</p>
      <p>Dalam ujian: media baru dan produksi massal; apropriasi; bandingkan ${work(144).title}.</p>
      <p>Gambar: ${red("panel berwarna")}, dan ${blue("panel hitam putih")} yang memudar.</p>`,
    fig: "Warna, lalu memudar",
  },
  {
    kicker: '4.3', title: "Teluk", sub: "Helen Frankenthaler: soak-stain", ...S(149),
    body: `
      ${plate(149)}
      <p class="lede">Bidang biru yang luas, dengan hijau dan warna lain di tepinya, pada kanvas berukuran sekitar dua meter persegi: warna itu sendiri sebagai subjek.</p>
      <p>Frankenthaler membentangkan kanvas katun tanpa cat dasar di lantai dan menuangkan cat yang diencerkan ke atasnya, mengarahkannya dengan memiringkan kanvas dan dengan spons. Cat meresap ke dalam kain alih-alih menumpuk di atasnya: teknik <b>soak-stain</b>, yang ia ciptakan pada 1952 (dengan cat minyak yang diencerkan terpentin) dan di sini ia pakai dengan akrilik, yang tidak menodai kanvas menjadi cokelat. Warna dan kanvas menjadi satu, datar dan bercahaya.</p>
      <p>Karyanya melahirkan lukisan <b>Color Field</b>, generasi kedua setelah Ekspresionisme Abstrak; Morris Louis dan Kenneth Noland mengadopsi metodenya setelah melihat studionya. Judulnya menyiratkan lanskap, tetapi lukisan ini bukan lanskap.</p>
      <p>Dalam ujian: material dan proses (akrilik, kanvas tanpa cat dasar); seniman perempuan dalam seni Amerika pascaperang; bandingkan ${work(145).title}.</p>
      <p>Gambar: ${red("tuangannya")} ke kanvas mentah, dan ${blue("nodanya")} yang menyebar.</p>`,
    fig: "Cat meresap ke dalam kanvas",
  },
  // ---------- 4.4 ----------
  {
    kicker: '4.4', title: "Dua Frida", sub: "Frida Kahlo: diri yang terbelah", ...S(140),
    body: `
      ${plate(140)}
      <p class="lede">Two Fridas sit side by side holding hands under a stormy sky. One wears a white European dress; the other a <b>Tehuana</b> dress from Oaxaca. Their hearts are exposed and joined by a vein.</p>
      <p>The Mexican Frida holds a tiny portrait of Diego Rivera as a child, from which the vein runs; the European Frida’s heart is cut open, and she clamps the severed vein with surgical forceps, but blood drips onto her white dress. Kahlo painted it in 1939, the year she and Rivera divorced, and her life gives the picture its most common reading: the self Diego loved and the self he rejected.</p>
      <p>Other interpretations: her mixed heritage (a German father, a Mexican mother of Indigenous and Spanish descent); <b>Mexicanidad</b>, the pride in Mexican culture after the Revolution; her lifelong bodily pain. The Surrealists claimed her; she said she painted her own reality, not dreams. Readings based on her biography have been questioned too, as a way of reducing a woman artist to her life.</p>
      <p>On the exam: how interpretations are built from form, content and context.</p>
      <p>The figure: ${red("pembuluh darah bersama")} joining the two hearts, ${blue("potret Diego")}.</p>`,
    fig: "Dua jantung, satu pembuluh",
  },
  {
    kicker: '4.4', title: "Taman Narcissus", sub: "Yayoi Kusama: bola cermin untuk dijual", ...S(148),
    body: `
      ${plate(148)}
      <p class="lede">At the ${M.NARCISSUS.year} Venice Biennale, uninvited, Kusama laid ${M.NARCISSUS.balls.toLocaleString('en-US')} plastic mirror balls on the lawn outside the Italian Pavilion and, in a gold kimono, offered them for ${M.NARCISSUS.lire.toLocaleString('en-US')} lire each beside a sign: “Your Narcissism for Sale.”</p>
      <p>Every ball reflects the viewer and the others: the myth of Narcissus, who fell in love with his own reflection. Officials stopped the selling. The work was both an <b>installation</b> and a <b>performance</b>, and a critique: of the art market that turns art into a commodity, of the vanity of the art world, and of the attention an artist must win.</p>
      <p>Kusama, a Japanese artist then working in New York, was a woman and an outsider in a world of male stars. How the work is read has changed: at the time it was taken as publicity, a stunt; later as an early work of institutional critique; since, it has been remade many times, in stainless steel, in museums that now celebrate her, which adds its own irony.</p>
      <p>On the exam: performance and installation; changing interpretations; the art market.</p>
      <p>The figure: ${blue("hamparan bola cermin")}, ${red("sang seniman dan papan tandanya")}.</p>`,
    fig: "Bola cermin di halaman rumput",
  },
  {
    kicker: '4.4', title: "Spiral Jetty", sub: "Robert Smithson: gulungan batu di danau garam", ...S(151),
    body: `
      ${plate(151)}
      <p class="lede">From the shore at Rozel Point on the Great Salt Lake in Utah, a road of black basalt and earth runs out into the red-tinged water and curls counterclockwise into a coil about ${M.JETTY.ft.toLocaleString('en-US')} feet long and ${M.JETTY.wide} feet wide.</p>
      <p>Smithson built it in April ${M.JETTY.built} with dump trucks and a loader, moving about ${M.JETTY.tons.toLocaleString('en-US')} tons of rock: an <b>earthwork</b>, made with industrial machinery in the landscape itself, outside the gallery and the market. He also made a film and an essay about it, through which most people first knew it.</p>
      <p>He chose the site for its colour (salt-loving algae and bacteria turn the water red), its salt crystals, and a sense of time and decay (<b>entropy</b>), echoed in the spiral. The lake rose and drowned the jetty for most of the years after 1972; when drought brought it back, it was crusted white with salt. Its meaning changes with the water: the work keeps being remade by nature, as Smithson intended.</p>
      <p>On the exam: earth and environmental art; interpretations that change with the work’s condition.</p>
      <p>The figure: ${red("gulungannya")}, and ${blue("danau")} rising over it and falling away.</p>`,
    fig: "Danau menenggelamkannya dan mengembalikannya",
  },
];

// the plate (breakdown) for every assembly: the red one is the page's subject, the blue the thing set against it
const ofWork = n => [['date', work(n).date], ['medium', work(n).medium]];
const P = (n, text, facts) => ({ text, facts: facts || (() => ofWork(n)) });
export const PLATES = {
  ...Object.fromEntries(M.TOPICS.map((T, i) => [`t${i + 1}`, P(0, `Topik ${T.t}, ${T.name}: karya ${T.works.join(', ')}.`, s => [['year', `${Math.round(M.tlYear(M.U(s, 'cover')))}`], ['works', `${T.works.length}`]])])),
  sorjuana: P(99, "Sor Juana di mejanya: lencana biarawati dengan Kabar Sukacita (Annunciation) di dadanya, sebuah tangan di atas buku yang terbuka, tempat tinta dan pena bulu."),
  sorjuana2: P(99, "Perpustakaannya: rak-rak buku teologi, sains, dan filsafat, ilmu yang membuatnya terkenal.", () => [['died', `${M.SORJUANA.died}`]]),
  orrery: P(100, "Orrery: model tata surya pada lengan-lengan kuningan, dengan lampu sebagai Matahari yang tersembunyi di balik seorang anak lelaki.", s => [['turn', `${Math.round(100 * M.U(s, 'orrery'))}% dari satu putaran`]]),
  orrery2: P(100, "Para penonton: anak-anak, orang dewasa, seorang pencatat, setiap wajah disinari dari tengah, masing-masing bereaksi berbeda. Sang pembicara berdiri di belakang."),
  swing: P(101, "Perempuan bersutra merah muda, berayun ke atas; sandalnya terlempar ke arah patung Cupid."),
  swing2: P(101, "Pemuda di semak-semak, menengadah: rahasia yang dibungkam oleh Cupid."),
  monticello: P(102, "Kubah di atas tambur segi delapan, di atas fasad barat: bentuk Romawi, melalui Palladio.", () => [['begun', `${M.MONTICELLO.begun}`], ['remodelled', `${M.MONTICELLO.remodel}–${M.MONTICELLO.done}`]]),
  monticello2: P(102, `Portiko: ${M.MONTICELLO.columns} kolom Doric dan sebuah pedimen, fasad kuil untuk sebuah rumah republik.`),
  horatii: P(103, `Lengan ketiga bersaudara itu bertemu pada ${M.HORATII.brothers} pedang yang diangkat ayah mereka: sumpah untuk Roma.`, () => [["Salon", `${M.HORATII.salon}`], ['medium', work(103).medium]]),
  horatii2: P(103, "Para perempuan, melengkung dan lunglai: seorang adik yang bertunangan dengan musuh, seorang istri yang adalah saudari musuh. Perasaan, berhadapan dengan kewajiban."),
  washington: P(104, "Washington dengan seragamnya, dalam contrapposto, memegang tongkat: potret dari kehidupan nyata, diukur oleh Houdon di Mount Vernon.", () => [['commissioned', `${M.HOUDON.asked}`], ["Kunjungan Houdon", `${M.HOUDON.visit}`]]),
  fasces: P(104, `Fasces: ${M.HOUDON.rods} batang yang diikat bersama, tanda otoritas Romawi, satu batang untuk setiap negara bagian asli.`, () => [['rods', `${M.HOUDON.rods}`]]),
  washington2: P(104, "Bajak di belakangnya: Cincinnatus, orang Romawi yang kembali ke ladangnya setelah menyelamatkan negara."),
  vigee: P(105, "Sang pelukis sedang bekerja, kuas terangkat, menatap keluar: seorang perempuan yang menuntut peran sebagai seniman profesional.", () => [["meninggalkan Prancis", `${M.VIGEE.fled}`], ['medium', work(105).medium]]),
  vigee2: P(105, "Kanvas di atas easel: potret Marie Antoinette, yang telah ia lukis berkali-kali."),
  odalisque: P(107, "Punggung yang dilukis Ingres: dipanjangkan demi lengkungan.", () => [["Salon", `${M.ODALISQUE.salon}`], ['medium', work(107).medium]]),
  odalisque2: P(107, "Punggung berukuran biasa, sebagai pembanding, dan properti Orientalis: kipas dan hookah."),
  liberty: P(108, "Kebebasan: topi Frigia, dada telanjang, senapan bermata tombak; puncak sebuah piramida jasad.", () => [["Revolusi Juli", `${M.JULY.days} days, ${M.JULY.year}`]]),
  liberty2: P(108, "Tricolor dan menara Notre-Dame: ini Paris, pada Juli 1830."),
  westminster: P(112, "Detail Gotik Pugin: penopang, menara kecil, dan tracery di setiap permukaan.", s => [['fire', `${M.WESTMINSTER.fire}`], ["menang kompetisi", `${M.WESTMINSTER.won}`]]),
  westminster2: P(112, "Denah Barry: tapak yang teratur, simetris terhadap Central Lobby."),
  stonebreakers: P(113, "Lelaki tua, berlutut, memecah batu: seukuran manusia, wajahnya tersembunyi.", () => [['destroyed', `${M.STONE.lost}`]]),
  stonebreakers2: P(113, "Anak lelaki, membawa keranjang berisi batu: masa lalu si lelaki tua, atau masa depan si anak."),
  lazare: P(116, "Hanggar kereta: rangka baja dan kaca, arsitektur zaman kereta api.", () => [["kanvas-kanvas stasiun", `about ${M.LAZARE.canvases}`], ['year', `${M.LAZARE.show}`]]),
  lazare2: P(116, "Uap dan asap: biru, ungu, dan putih, dibubuhkan dengan sapuan cepat."),
  velasco: P(118, "Mexico City di lembahnya, dilihat dari ketinggian: ibu kota bangsa Aztek dan bangsa Meksiko."),
  velasco2: P(118, "Danau Texcoco, sisa danau tempat Tenochtitlan dibangun."),
  starry: P(120, `Langit: pusaran, ${M.STARRY.stars} bintang dengan lingkaran cahayanya, bulan sabit.`, () => [['stars', `${M.STARRY.stars}`], ['medium', work(120).medium]]),
  starry2: P(120, "Pohon sipres, nyala api gelap dari tanah ke langit, dan menara gereja desa."),
  coiffure: P(121, "Drypoint: garis-garis yang digores pada pelat tembaga dengan jarum, dengan burr yang lembut.", () => [['set', `${M.CASSATT.set} prints`], ["pameran Jepang", `${M.CASSATT.show}`]]),
  coiffure2: P(121, "Akuatint: resin tahan asam yang ditaburkan pada pelat menghasilkan nada merata; warnanya datar, seperti dalam ukiyo-e."),
  scream: P(122, "Sosok itu: tubuh yang bergoyang, wajah mirip tengkorak, tangan memegang kepala."),
  scream2: P(122, "Langit dan fyord, pita-pita warna yang berpusar membawa jeritan menembus alam."),
  gauguin: P(123, "Urutan bacanya, dari kanan ke kiri: seorang bayi, sesosok orang memetik buah, seorang perempuan tua yang hampir mati.", () => [['size', `sekitar ${M.GAUGUIN.h} × ${M.GAUGUIN.w} cm`]]),
  gauguin2: P(123, "Berhala itu, dewa biru dengan lengan terangkat: “Beyond.”"),
  victoire: P(125, "Mont Sainte-Victoire: gunung yang dilukis Cézanne berulang kali.", () => [['painted', `lebih dari ${M.CEZANNE.times} kali`]]),
  victoire2: P(125, "Bercak-bercak warna yang dibubuhkan sebagai bidang: yang hangat maju, yang dingin mundur."),
  demoiselles: P(126, "Wajah-wajah di kanan, seperti topeng Afrika yang dilihat di museum Trocadéro.", () => [['size', `${M.DEMOISELLES.h} × ${M.DEMOISELLES.w} cm`], ["pertama kali dipamerkan", `${M.DEMOISELLES.shown}`]]),
  demoiselles2: P(126, "Wajah-wajah di kiri dan tengah, mengikuti patung Iberia kuno."),
  klimt: P(128, "Jubah sang pria: persegi panjang hitam dan putih.", () => [['size', `${M.KLIMT.cm} × ${M.KLIMT.cm} cm`], ['medium', work(128).medium]]),
  klimt2: P(128, "Jubah sang perempuan: lingkaran dan bunga, saat ia berlutut di tepi padang rumput."),
  portuguese: P(130, "Huruf dan angka stensil: tanda datar di permukaan ruang yang hancur."),
  portuguese2: P(130, "Sang gitaris: piramida faset, lubang suara dan senar yang nyaris terlihat."),
  goldfish: P(131, `${M.GOLDFISH.fish} ikan mas, merah-oranye, dalam mangkuk yang dilihat dari samping.`, () => [['fish', `${M.GOLDFISH.fish}`]]),
  goldfish2: P(131, "Permukaan meja yang dilihat dari atas, dimiringkan ke arah kita, dan tanaman hijau: komplemen merah."),
  kandinsky: P(132, "Warna hangat: lantang, maju, seperti alat musik tiup logam."),
  kandinsky2: P(132, "Warna dingin: dalam, mundur, seperti selo."),
  kirchner: P(133, "Tunggul: tangan pelukis yang terpotong, metafora atas apa yang dilakukan perang kepadanya."),
  kirchner2: P(133, "Seragam: Kirchner mendaftar sukarela pada 1915 dan mengalami gangguan jiwa saat pelatihan."),
  mondrian: P(136, "Persegi merah besar di kanan atas."),
  mondrian2: P(136, "Persegi biru kecil dan irisan kuning: bidang kecil yang intens yang menyeimbangkan merah."),
  jungle: P(142, "Wajah seperti topeng pada tubuh hibrida: roh-roh Afro-Kuba di ladang tebu."),
  jungle2: P(142, "Tebu: tanaman perkebunan kolonial Kuba."),
  newcastle: P(152, "Layar berlengkung: bagian depan yang datar, dipisahkan dari rumah, tanda “rumah” dan sejarah."),
  newcastle2: P(152, "Rumah di belakangnya: gable lebar berpenutup sirap, rangka kayu dan stuko."),
  goya: P(106, "Sang korban, terikat dan ditutup matanya, hendak ditembak.", () => [['published', `${M.GOYA.published}`], ['plates', `${M.GOYA.plates}`]]),
  goya2: P(106, "Senapan regu tembak, mendesak masuk dari tepi, para pembawanya tak terlihat."),
  oxbow: P(109, "Lembah yang dihuni: lahan pertanian dan kelokan tapal kuda Sungai Connecticut, dalam cahaya matahari."),
  oxbow2: P(109, "Alam liar: hutan, pohon yang tersambar, badai yang menjauh."),
  slaveship: P(111, `Anggota badan terbelenggu di air: pembantaian Zong pada ${M.ZONG.year}, sekitar ${M.ZONG.dead} orang dilemparkan ke laut.`, () => [["Zong", `${M.ZONG.year}`], ['shown', `Royal Academy, ${M.ZONG.ra}`]]),
  slaveship2: P(111, "Kapal budak, terus berlayar menuju topan."),
  olympia: P(115, "Tatapan Olympia, lurus ke arah penonton: sang klien.", () => [["Salon", `${M.OLYMPIA.salon}`], ["mengikuti Titian", `${M.OLYMPIA.titian}`]]),
  olympia2: P(115, "Sang pelayan, membawakan bunga dari seorang klien."),
  burghers: P(119, `${M.BURGHERS.men} warga kota, masing-masing sendirian, dengan tali di leher.`, () => [['siege', `${M.BURGHERS.siege}`], ['unveiled', `${M.BURGHERS.unveiled}`]]),
  burghers2: P(119, `Alas tinggi yang dipakai kota pada ${M.BURGHERS.unveiled}; Rodin menginginkan sosok-sosok itu setinggi permukaan tanah.`),
  kollwitz: P(134, `Karl Liebknecht, terbaring tak bernyawa, Januari ${M.KOLLWITZ.murdered}.`),
  kollwitz2: P(134, "Para pelayat: pekerja yang membungkuk di atasnya, seperti dalam sebuah Lamentation."),
  savoye: P(135, "Pilotis: tiang beton bertulang tipis yang mengangkat rumah dan menopangnya.", s => [['point', M.FIVE[Math.min(4, Math.floor(M.U(s, 'savoye') / 0.18))]]]),
  savoye2: P(135, "Jendela pita: dimungkinkan karena fasad tidak menanggung beban."),
  stepanova: P(137, "Potret Lenin, digunting dan diletakkan di atas yang lain.", () => [['plan', `${M.PLAN.from}–${M.PLAN.to}`]]),
  stepanova2: P(137, "Foto kerumunan, pabrik, dan pekerja, digunting dan digabungkan: fotomontase."),
  fur: P(138, "Bulu rusa gazel Tiongkok, dilem pada cangkir, lepek, dan sendok."),
  fur2: P(138, "Cangkir, lepek, dan sendok biasa, dibeli di toko di Paris."),
  migration: P(141, `Panel ${M.MIGRATION.n}: seutas tali membagi ruang makan, diskriminasi di Utara.`, () => [['panels', `${M.MIGRATION.panels}`], ['panel', `${M.MIGRATION.n}`]]),
  migration2: P(141, `Seluruh ${M.MIGRATION.panels} panel, dilukis bersamaan satu warna demi satu warna.`, s => [['colour', `${Math.min(M.MIGRATION.colors, 1 + Math.floor(M.U(s, 'migration') * M.MIGRATION.colors))} dari ${M.MIGRATION.colors} (skematis)`]]),
  alameda: P(143, "La Catrina, kerangka ciptaan Posada berbusana indah, di tengah.", () => [['size', `sekitar ${M.ALAMEDA.h} × ${M.ALAMEDA.w} m`]]),
  alameda2: P(143, "Rivera semasa kecil, dengan Frida Kahlo di belakangnya dan Posada di samping La Catrina."),
  fountain: P(144, `Readymade, diletakkan telentang dan ditandatangani “R. Mutt ${M.FOUNTAIN.first}.”`, () => [['submitted', `${M.FOUNTAIN.first}`], ["versi ini", `${M.FOUNTAIN.second}`]]),
  fountain2: P(144, "Dinding tempat benda ini seharusnya dipasang: sebagai perlengkapan pipa, ia menghadap keluar dari dinding, bukan ke atas."),
  woman: P(145, "Seringai bergigi dan sabetan merah."),
  woman2: P(145, "Permukaan yang dikerjakan: dua tahun melukis, mengerok, dan melukis ulang."),
  lipstick: P(150, "Lipstik yang menjulang; ujung pertamanya adalah vinil yang dapat digembungkan dan melorot.", () => [['installed', `${M.LIPSTICK.installed}`], ['remade', `${M.LIPSTICK.remade}`]]),
  lipstick2: P(150, "Rantai tank: perang di bawah lipstik."),
  daguerre: P(110, "Kamera dan pelat tembaga berlapis perak: satu gambar unik, tanpa negatif.", () => [['made', `${M.DAGUERRE.made}`], ["dibuka untuk umum", `${M.DAGUERRE.public}`]]),
  daguerre2: P(110, "Alam benda: cetakan plester yang tetap diam selama penyinaran beberapa menit."),
  nadar: P(114, "Setiap bangunan di Paris diberi label “Photographie”: perdagangan baru, di mana-mana."),
  nadar2: P(114, `Balon Nadar: ia mengambil foto udara pertama pada ${M.NADAR.aerial}.`, () => [["foto udara", `${M.NADAR.aerial}`]]),
  muybridge: P(117, "Kuda berderap: keempat kakinya terangkat dari tanah, terkumpul di bawah tubuh."),
  muybridge2: P(117, `Ke-${M.MUYBRIDGE.cameras} kamera, masing-masing dipicu oleh benang saat kuda berlari lewat.`, () => [['cameras', `${M.MUYBRIDGE.cameras}`]]),
  carson: P(124, "Rangka baja: kolom dan balok yang menanggung beban, ditampilkan sebagai kisi.", () => [['stories', `${M.CARSON.floors}`]]),
  carson2: P(124, "Ornamen besi tuang di atas jendela toko dan pintu masuk sudut."),
  steerage: P(127, "Jembatan penghubung, tiang, dan tangga: bentuk-bentuk yang menurut Stieglitz ia lihat."),
  steerage2: P(127, "Dek atas, memandang ke bawah ke arah steerage."),
  brancusi: P(129, "Garis tempat kedua sosok bertemu: mata, bibir, balok yang tak terbagi."),
  brancusi2: P(129, "Lengan-lengannya, satu pita yang melingkari kedua sosok."),
  fallingwater: P(139, "Teras kantilever: beton bertulang yang ditambatkan di satu ujung, menjulur di atas aliran sungai."),
  fallingwater2: P(139, "Bear Run dan air terjunnya, di bawah rumah."),
  seagram: P(146, "Mullion balok I perunggu: memperlihatkan rangka di balik kaca tetapi tidak menanggung apa pun.", () => [['stories', `${M.SEAGRAM.floors}`], ['height', `sekitar ${M.SEAGRAM.m} m`]]),
  seagram2: P(146, `Plaza dan kolam-kolamnya: menara dimundurkan sekitar ${M.SEAGRAM.back} m dari Park Avenue.`, () => [['setback', `sekitar ${M.SEAGRAM.back} m`]]),
  marilyn: P(147, `${M.MARILYN.per} wajah berwarna, disablon, warna dalam blok datar.`),
  marilyn2: P(147, `${M.MARILYN.per} wajah hitam putih, memudar dan mengabur.`),
  bay: P(149, "Tuangan: akrilik yang diencerkan di atas kanvas tanpa cat dasar di lantai."),
  bay2: P(149, "Noda: warna meresap ke dalam anyaman, tidak berada di atasnya."),
  fridas: P(140, "Pembuluh yang menghubungkan jantung mereka, terpotong dan dijepit, menetes ke gaun putih."),
  fridas2: P(140, "Potret kecil Diego Rivera semasa kanak-kanak, dipegang oleh Frida yang Meksiko."),
  narcissus: P(148, `Kusama dan papan tandanya, “Your Narcissism for Sale”: ${M.NARCISSUS.lire.toLocaleString('en-US')} lira per bola.`, () => [['year', `${M.NARCISSUS.year}`]]),
  narcissus2: P(148, `${M.NARCISSUS.balls.toLocaleString('en-US')} bola cermin di halaman rumput, masing-masing memantulkan penonton.`, () => [['balls', M.NARCISSUS.balls.toLocaleString('en-US')]]),
  jetty: P(151, `Gulungan: panjang sekitar ${M.JETTY.ft.toLocaleString('en-US')} kaki, lebar ${M.JETTY.wide} kaki, ${M.JETTY.tons.toLocaleString('en-US')} ton basal dan tanah.`, () => [['length', `sekitar ${M.JETTY.ft.toLocaleString('en-US')} ft`], ['built', `April ${M.JETTY.built}`]]),
  jetty2: P(151, "Great Salt Lake, yang permukaannya menenggelamkan dermaga lalu mengembalikannya.", s => [['lake', M.lakeLevel(M.U(s, 'jetty')) > 0.6 ? 'high' : M.lakeLevel(M.U(s, 'jetty')) < 0.25 ? 'low' : 'changing']]),
};

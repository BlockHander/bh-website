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
    kicker: "Unit 4", title: "Eropah Kemudian dan Amerika", sub: "1750–1980 CE",
    body: `
      <p class="lede">Dari Pencerahan hingga pascamodenisme: ${M.UNIT.works} karya wajib, unit terbesar dalam kursus ini, dihasilkan dalam dua abad revolusi, perindustrian, bandar, penghijrahan dan perang dunia.</p>
      <p>Penyiasatan saintifik dan kepercayaan terhadap kemajuan menjadi latarnya; <b>Romantisisme</b> menjawabnya dengan perasaan, alam semula jadi dan kritikan terhadap perindustrian. Seniman memikul peranan baharu, dan aliran gaya bercambah menjadi pelbagai “isme”, yang pembuatnya paling berani digelar <b>avant-garde</b>. Salon, kemudian galeri komersial dan muzium, menggantikan gereja dan istana sebagai khalayak seni, dan seni menjadi komoditi. Bahan baharu (rangka keluli, konkrit bertetulang) dan media baharu (litografi, fotografi, cetakan skrin sutera) mengubah apa yang boleh dilakukan oleh seni.</p>
      <table class="data">
        <tr><th>topik</th><th></th><th>karya</th></tr>
        ${M.TOPICS.map(T => `<tr><td>${T.t}</td><td>${T.name}</td><td>${T.works.join(', ')}</td></tr>`).join('')}
      </table>
      <p>Karya ${123} (Gauguin) tidak dicadangkan di bawah mana-mana topik; ia diletakkan dalam 4.1 bersama pelukis Pasca-Impresionisme yang lain. Unit 4 merangkumi kira-kira ${M.UNIT.share} daripada bahagian soalan aneka pilihan.</p>
      <p>Rajah menggerakkan jam dari ${M.TL.from} hingga ${M.TL.to}: setiap karya naik, ${red('red')}, pada tahunnya, satu baris bagi setiap topik, dan gerakan seni muncul di atas apabila jam sampai kepadanya.</p>`,
    cam: CAM.cover, lit: 't1', look: {}, scene: 'cover',
    fig: "Lima puluh empat karya, 1750–1980",
  },
  // ---------- 4.1 ----------
  {
    kicker: '4.1', title: "Potret Sor Juana Inés de la Cruz", sub: "Miguel Cabrera: seorang rahib wanita sebagai sarjana di New Spain", ...S(99),
    body: `
      ${plate(99)}
      <p class="lede">Sor Juana (meninggal ${M.SORJUANA.died}) ialah seorang rahib wanita Hieronymite di Mexico City, penyair, penulis drama dan sarjana, penulis paling terkenal di Amerika Sepanyol zaman penjajahan. Cabrera melukisnya kira-kira ${M.SORJUANA.painted - M.SORJUANA.died} tahun selepas kematiannya, berkemungkinan berdasarkan potret yang lebih awal.</p>
      <p>Dia duduk di perpustakaannya, sebelah tangan di atas buku yang terbuka, rak di belakangnya penuh dengan jilid tentang teologi, sains dan falsafah; sebuah bekas dakwat dan pena bulu menunggu di atas meja. Di dadanya terdapat <b>escudo de monja</b>, lencana rahib, yang dilukis dengan Pemberitahuan Malaikat (Annunciation). Sebuah kartus mencatat riwayat hidupnya. Cabrera, pelukis terkemuka New Spain abad kelapan belas, memberinya pose rasmi potret seorang lelaki berilmu.</p>
      <p>Konteks: potret ini meraikan seorang intelektual <b>criolla</b> (orang Sepanyol kelahiran Amerika) pada saat golongan elit New Spain berbangga dengan tokoh berilmu mereka sendiri. Ia menunjukkan pertemuan iman dan ilmu yang akan ditekan oleh Pencerahan: Sor Juana mempertahankan hak wanita untuk belajar, dan pada penghujung hayatnya melepaskan buku-bukunya.</p>
      <p>Dalam peperiksaan: bagaimana potret menyampaikan identiti (pakaian rahib, lencana, buku), dan seni Amerika zaman penjajahan dalam tradisi Eropah.</p>
      <p>Rajah membina gambar itu: ${blue('blue')} baris buku, ${red('red')} lencana, buku yang terbuka dan pena.</p>`,
    fig: "Seorang rahib wanita di tengah bukunya",
  },
  {
    kicker: '4.1', title: "Seorang Ahli Falsafah Memberi Kuliah tentang Orrery", sub: "Joseph Wright of Derby: sains sebagai keajaiban bercahayakan lilin", ...S(100),
    body: `
      ${plate(100)}
      <p class="lede"><b>Orrery</b> ialah model jam mekanikal bagi sistem suria. Di sini seorang pensyarah mempamerkan satu dalam bilik gelap, sebuah lampu mewakili Matahari, dan wajah-wajah di sekelilingnya diterangi dari tengah.</p>
      <p>Lampu itu sendiri disembunyikan oleh seorang budak lelaki yang kelihatan sebagai siluet, sehingga cahaya seolah-olah datang daripada sains. Setiap pendengar bertindak balas secara berbeza: kanak-kanak mencondongkan badan dengan gembira, seorang lelaki mencatat nota, seorang lagi merenung. Wright menggunakan <b>chiaroscuro</b> yang kuat (kontras cahaya dan gelap), alat dalam lukisan keagamaan Caravaggio, untuk subjek daripada <b>Pencerahan</b>: pengetahuan dan demonstrasi empirik menggantikan wahyu.</p>
      <p>Wright bekerja di kawasan Midlands yang berindustri di England, di kalangan saintis dan pengilang Lunar Society; kuliah seperti ini ialah hiburan yang popular. Dia memberi adegan moden dan harian itu skala dan kesungguhan lukisan sejarah.</p>
      <p>Dalam peperiksaan: kepercayaan Pencerahan terhadap akal, dan bagaimana gaya yang dibuat untuk subjek suci diberikan kepada subjek sekular.</p>
      <p>Rajah: ${red("lampu dan planet")} berputar di tengah, ${blue("wajah-wajah")} di sekelilingnya.</p>`,
    fig: "Sebuah lampu untuk Matahari",
  },
  {
    kicker: '4.1', title: "Buaian", sub: "Jean-Honoré Fragonard: keriangan Rococo di taman", ...S(101),
    body: `
      ${plate(101)}
      <p class="lede">Seorang wanita muda berbaju sutera merah jambu terbang ke atas di atas buaian dalam taman yang rimbun. Di bawah, seorang lelaki muda yang bersembunyi di semak memandang ke atas ke dalam skirnya; seliparnya terbang ke arahnya; seorang lelaki tua di dalam bayang menarik tali.</p>
      <p>Inilah <b>Rococo</b>: warna pastel, sapuan berus seperti bulu, garis melengkung dan subjek erotik yang peribadi dan jenaka untuk penaung bangsawan. Sebuah patung Cupid meletakkan jari di bibirnya: simpan rahsia itu. Dedaunan taman membingkai adegan itu seperti set pentas.</p>
      <p>Lukisan ini secara tradisi dikatakan ditempah oleh baron de Saint-Julien, yang meminta kekasihnya di atas buaian yang ditolak oleh seorang biskop, dengan dirinya menonton (seorang pelukis lain telah menolak tempahan itu). Karya sedemikian, yang dibuat untuk bilik peribadi, menjadi lambang kelalaian ancien régime; dalam satu generasi Neoklasikisme menolaknya demi kesungguhan moral.</p>
      <p>Dalam peperiksaan: Rococo berbanding Neoklasikisme (bandingkan ${work(103).title}), dan peranan penaung dalam pemilihan subjek.</p>
      <p>Rajah mengayun ${red("wanita itu dan seliparnya")} melepasi ${blue("kekasihnya yang bersembunyi")}.</p>`,
    fig: "Ke atas, dan selipar terbang",
  },
  {
    kicker: '4.1', title: "Monticello", sub: "Rumah Thomas Jefferson: Rom dan Palladio di Virginia", ...S(102),
    body: `
      ${plate(102)}
      <p class="lede">Jefferson mereka bentuk rumahnya sendiri di puncak bukit berhampiran Charlottesville, mula membinanya pada ${M.MONTICELLO.begun}, dan membina semula serta mengembangkannya dari ${M.MONTICELLO.remodel} hingga ${M.MONTICELLO.done}.</p>
      <p>Bahagian hadapan barat menunjukkan <b>portiko</b> ala kuil (${M.MONTICELLO.columns} tiang Doric dan sebuah pedimen) dan <b>kubah</b> di atas dram berpenjuru lapan, kedua-duanya diambil daripada seni bina Rom dan daripada arkitek Renaissance <b>Andrea Palladio</b>, yang bukunya dimiliki Jefferson; rumah yang diubah suai itu juga mengingatkan rumah bandar Paris yang dilihatnya sebagai menteri ke Perancis. Rumah bata itu mempunyai tiga tingkat yang dibuat kelihatan seperti satu. Di dalamnya terdapat peranti yang direka atau disesuaikannya: dumbwaiter, jam dua muka, poligraf untuk menyalin surat.</p>
      <p>Bentuk klasik bermaksud Republik Rom: sebuah republik baharu berpakaian seni bina republik lama. Monticello juga ialah ladang yang diusahakan oleh orang yang diperhambakan, yang kuarters dan bengkelnya terletak di sepanjang Mulberry Row; maknanya hari ini termasuk mereka.</p>
      <p>Dalam peperiksaan: seni bina Neoklasik sebagai pernyataan politik, dan gaya kebangkitan pada zaman itu.</p>
      <p>Rajah mendirikan rumah itu: blok bata, ${blue('portico')}, kemudian ${red('dome')}.</p>`,
    fig: "Blok, portiko, kubah",
  },
  {
    kicker: '4.1', title: "Sumpah Horatii", sub: "Jacques-Louis David: tanggungjawab mendahului keluarga", ...S(103),
    body: `
      ${plate(103)}
      <p class="lede">Tiga beradik bersumpah untuk berperang demi Rom, hingga mati, menentang tiga juara sebuah kota musuh; bapa mereka mengangkat pedang mereka. Di sebelah kanan, wanita keluarga itu rebah dalam duka: salah seorang daripadanya bertunang dengan salah seorang musuh.</p>
      <p><b>Neoklasikisme</b> David ialah gaya yang jelas: pentas yang cetek, figura tersusun seperti relief, tiga gerbang di belakang (satu membingkai setiap kumpulan), garis luar yang tegas, permukaan yang licin dan cahaya yang sejuk. Gubahan ini dibaca sebagai kontras: lengan adik-beradik yang lurus, tegap dan terhulur berbanding tubuh wanita yang lembut, melengkung dan terkulai, dengan ${M.HORATII.brothers} pedang di tengah.</p>
      <p>Subjeknya datang daripada sejarah awal Rom (Livy) melalui sebuah drama Perancis. Lukisan itu ditempah untuk Mahkota dan dipamerkan di Salon ${M.HORATII.salon}; temanya tentang pengorbanan untuk negara tidak lama kemudian dibaca sebagai seruan kepada kebajikan sivik Revolusi Perancis, yang David turut serta di dalamnya.</p>
      <p>Dalam peperiksaan: gaya Neoklasik dan tujuan moralnya; Salon sebagai khalayak; bandingkan ${work(101).title}.</p>
      <p>Rajah: ${red("adik-beradik, lengan mereka dan pedang")}, ${blue("para wanita")}, dalam tiga gerbang.</p>`,
    fig: "Lengan ke arah pedang",
  },
  {
    kicker: '4.1', title: "George Washington", sub: "Jean-Antoine Houdon: seorang jeneral yang meletakkan pedangnya", ...S(104, 'fasces'),
    body: `
      ${plate(104)}
      <p class="lede">Dewan Am Virginia menempah patung Washington pada ${M.HOUDON.asked}, dan pengarca Perancis Houdon datang ke Mount Vernon pada ${M.HOUDON.visit} untuk membuat topeng muka dan mengukurnya. Marmar itu berdiri di Capitol Negeri Virginia, yang direka oleh Jefferson.</p>
      <p>Washington berdiri dalam <b>contrapposto</b>, seperti patung purba, tetapi berpakaian seragamnya sendiri, bukan toga. Tangan kirinya bersandar pada <b>fasces</b>, ikatan batang Rom sebanyak ${M.HOUDON.rods} batang, satu bagi setiap negeri asal; pedangnya tergantung padanya. Sebuah bajak berdiri di belakangnya; dia memegang tongkat berjalan.</p>
      <p>Bajak itu merujuk kepada <b>Cincinnatus</b>, orang Rom yang meninggalkan ladangnya untuk memimpin lalu melepaskan kuasa untuk kembali kepadanya: Washington meletakkan jawatan komandernya selepas perang. Bentuk klasik yang digabungkan dengan pakaian moden menjadikan potret seorang warganegara yang masih hidup sebagai pernyataan tentang kebajikan republik.</p>
      <p>Dalam peperiksaan: seni arca Neoklasik dan republik Amerika yang baharu; bandingkan Monticello.</p>
      <p>Rajah memutar patung itu: ${red("fasces")}, ${blue("bajak")}.</p>`,
    fig: "Seorang warganegara dalam contrapposto",
  },
  {
    kicker: '4.1', title: "Potret Diri", sub: "Elisabeth Louise Vigée Le Brun: pelukis permaisuri, dalam buangan", ...S(105),
    body: `
      ${plate(105)}
      <p class="lede">Pelukis potret terkemuka Perancis sebelum Revolusi melukis dirinya sedang bekerja: palet di tangan, berus terangkat, memandang ke arah kita, pada sebuah easel yang memegang potret Permaisuri Marie Antoinette.</p>
      <p>Dia telah melukis permaisuri itu berkali-kali dan menjadi ahli Royal Academy, salah seorang daripada sangat sedikit wanita yang diterima. Apabila Revolusi tiba, dia meninggalkan Perancis (${M.VIGEE.fled}), dan dia melukis ini di Rom untuk koleksi potret diri seniman di Florence, kini Uffizi, satu penghormatan bagi mana-mana pelukis.</p>
      <p>Potret ini ialah satu tuntutan: seorang wanita sebagai seniman profesional, berkemahiran dan berjaya, pada masa akses wanita kepada latihan (terutamanya kajian tubuh bogel) terhad. Permaisuri di atas easel itu ialah pernyataan taat setia, dan peringatan tentang kemasyhurannya, dibuat dalam buangan.</p>
      <p>Dalam peperiksaan: pengiktirafan terhadap seniman wanita; potret diri sebagai pengemukaan diri.</p>
      <p>Rajah: ${red("pandangan dan berusnya")}, ${blue("potret di atas easel")}.</p>`,
    fig: "Pelukis dan permaisuri",
  },
  {
    kicker: '4.1', title: "La Grande Odalisque", sub: "Jean-Auguste-Dominique Ingres: garis Neoklasik, fantasi Orientalis", ...S(107),
    body: `
      ${plate(107)}
      <p class="lede"><b>Odalisk</b> ialah seorang wanita harem Turki. Ingres melukis seorang yang berbaring, dilihat dari belakang, menoleh memandang kita; dia dikelilingi sutera, kipas bulu merak dan hukah.</p>
      <p>Ingres ialah murid David dan pejuang garis, kemasan licin dan bentuk ideal. Tetapi dia memanjangkan belakangnya, meratakan ruangnya dan meletakkan anggota badannya pada sudut yang mustahil demi lengkungan; selepas Salon ${M.ODALISQUE.salon} seorang pengkritik berseloroh bahawa dia mempunyai tiga ruas tulang belakang terlalu banyak.</p>
      <p>Lukisan ini tergolong dalam <b>Orientalisme</b>: imej Eropah tentang Afrika Utara dan Timur Tengah, dibuat sebahagian besarnya tanpa pengetahuan langsung, yang membayangkan “Timur” sebagai eksotik, sensual dan tidak lekang oleh masa. Ingres tidak pernah ke sana. Sarjana kini membaca imej ini dalam konteks kolonialisme (Perancis menyerang Algeria pada 1830).</p>
      <p>Dalam peperiksaan: gaya Neoklasik yang ditujukan kepada subjek Romantik; pandangan (gaze); pendedahan kolonial kepada budaya lain.</p>
      <p>Rajah melukis ${blue("belakang yang panjangnya biasa")}, kemudian ${red("yang dilukis oleh Ingres")}.</p>`,
    fig: "Belakang yang terlalu panjang",
  },
  {
    kicker: '4.1', title: "Kebebasan Memimpin Rakyat", sub: "Eugène Delacroix: Revolusi Julai sebagai alegori dan berita", ...S(108),
    body: `
      ${plate(108)}
      <p class="lede">${M.JULY.days} hari pertempuran jalanan di Paris pada Julai ${M.JULY.year} menggulingkan Raja Charles X. Delacroix menunjukkan <b>Liberty</b>, seorang wanita alegori berkopiah Phrygia, memimpin rakyat merentasi barikad dengan tricolor di sebelah tangan dan senapang di tangan yang lain.</p>
      <p>Gubahannya ialah <b>piramid</b>: yang mati di dasarnya, Liberty dan bendera di puncaknya. Di sekelilingnya terdapat golongan dalam revolusi itu: seorang lelaki bertopi tinggi (sering dibaca sebagai borjuasi), seorang pekerja bersabre, seorang budak lelaki dengan dua pistol. Menara Notre-Dame menjulang menembusi asap: ini Paris, sekarang.</p>
      <p>Inilah <b>Romantisisme</b>: sapuan berus yang bebas dan bertenaga, warna yang kuat, emosi, peristiwa semasa yang dilayan dengan skala lukisan sejarah. Liberty ialah dewi purba sekaligus wanita sebenar di jalanan. Kerajaan baharu membeli lukisan itu, kemudian tidak lama selepas itu menyimpannya daripada pandangan umum kerana terlalu menghasut.</p>
      <p>Dalam peperiksaan: Romantisisme berbanding Neoklasikisme (warna dan emosi berbanding garis dan akal); seni dan revolusi politik.</p>
      <p>Rajah: ${red("Liberty dan piramid")}, ${blue("bendera dan Notre-Dame")}.</p>`,
    fig: "Piramid jasad",
  },
  {
    kicker: '4.1', title: "Istana Westminster", sub: "Charles Barry dan A. W. N. Pugin: Parlimen berpakaian Gothic", ...S(112),
    body: `
      ${plate(112)}
      <p class="lede">Istana lama terbakar pada ${M.WESTMINSTER.fire}. Pertandingan untuk istana baharu meminta reka bentuk Gothic atau Elizabethan; Charles Barry memenanginya pada ${M.WESTMINSTER.won}, dengan A. W. N. Pugin melukis perincian Gothic.</p>
      <p>Bangunan itu ialah dua idea sekali gus. Pelan Barry teratur dan simetri, mengelilingi Central Lobby, cara klasik menyusun bangunan. Pugin menutupnya, di dalam dan di luar, dengan perhiasan <b>Kebangkitan Gothic</b>: buttres, pinakel, tracery, hingga ke jubin dan tombol pintu. Pugin dikatakan menyifatkan hasilnya sebagai “semuanya Grecian, tuan; perincian Tudor pada badan klasik.” Dua menara menandakan hujungnya: Victoria Tower dan Clock Tower, kini Elizabeth Tower, tempat Big Ben.</p>
      <p>Mengapa Gothic? Ia dianggap gaya kebangsaan England, seni bina kerajaan zaman pertengahan tempat Parlimen bermula, dan (bagi Pugin) masyarakat Kristian. Ia salah satu daripada <b>gaya kebangkitan</b> yang disebut dalam CED.</p>
      <p>Dalam peperiksaan: kebangkitan sejarah dan identiti kebangsaan; bandingkan kebangkitan klasik Monticello.</p>
      <p>Rajah: ${blue("pelan simetri Barry")}, dan ${red("kulit Gothic Pugin")} menjulang di atasnya.</p>`,
    fig: "Badan klasik, kulit Gothic",
  },
  {
    kicker: '4.1', title: "Pemecah Batu", sub: "Gustave Courbet: buruh, bersaiz sebenar", ...S(113),
    body: `
      ${plate(113)}
      <p class="lede">Seorang lelaki tua dan seorang budak lelaki memecah dan mengangkut batu untuk jalan. Pakaian mereka koyak, wajah mereka dipalingkan atau tersembunyi; bukit di belakang mereka menutup langit.</p>
      <p>Courbet melukis mereka bersaiz sebenar, di atas kanvas yang saiznya dikhaskan untuk lukisan sejarah, dan itulah provokasinya. <b>Realisme</b> hanya melukis apa yang dapat dilihat oleh seniman: orang biasa melakukan kerja biasa, tanpa mengidealkan mereka atau menjadikan mereka lambang sesuatu kebajikan. Courbet melihat dua lelaki itu di tepi jalan dan meminta mereka berpose di studionya. Dua peringkat umur itu mencadangkan hukuman seumur hidup: budak itu akan menjadi lelaki tua itu.</p>
      <p>Dipamerkan di Salon 1850–51, selepas revolusi 1848, ia dibaca sebagai gambar politik tentang kemiskinan luar bandar; sahabat sosialis Courbet, Proudhon, memujinya. Lukisan itu dimusnahkan pada ${M.STONE.lost} berhampiran Dresden, dalam Perang Dunia Kedua; ia diketahui daripada gambar foto.</p>
      <p>Dalam peperiksaan: subjek dan skala Realisme, dan sambutan Salon terhadap seni yang memutuskan hubungan dengan tradisi.</p>
      <p>Rajah: ${red("lelaki tua dan tukulnya")}, ${blue("budak lelaki itu")}.</p>`,
    fig: "Dua peringkat umur buruh",
  },
  {
    kicker: '4.1', title: "Stesen Saint-Lazare", sub: "Claude Monet: wap, besi, kaca dan cahaya", ...S(116),
    body: `
      ${plate(116)}
      <p class="lede">Sebuah kereta api memasuki Gare Saint-Lazare di Paris di bawah bumbung besi dan kaca; wap dan asap memenuhi bangsal dan cahaya berubah melaluinya.</p>
      <p>Monet melukis kira-kira ${M.LAZARE.canvases} kanvas tentang stesen itu pada ${M.LAZARE.show}, dan menunjukkan beberapa daripadanya pada pameran <b>Impresionis</b> yang ketiga pada tahun itu. Subjeknya ialah kehidupan moden (landasan kereta api, bandar, kelajuan) dan kesan cahaya serta atmosfera pada sesuatu saat: sapuan berus pantas dan terputus-putus, warna diletakkan bersebelahan, wap yang biru dan ungu sama seperti kelabu.</p>
      <p>Kaum Impresionis berpameran sendiri, di luar Salon, dan menjual melalui peniaga: sistem seni baharu yang diperihalkan dalam CED. Lukisan subjek yang sama pada masa yang berbeza, sebuah siri, menjadi kaedah Monet.</p>
      <p>Dalam peperiksaan: Impresionisme, perindustrian dan bandar moden; pengaruh karya ini terhadap seniman kemudian (CED bertanya apa yang dicetuskannya).</p>
      <p>Rajah: ${red("bangsal besi dan kaca")}, ${blue("wap")} naik dan berubah.</p>`,
    fig: "Wap di bawah besi dan kaca",
  },
  {
    kicker: '4.1', title: "Lembah Mexico dari Lereng Bukit Santa Isabel", sub: "José María Velasco: lanskap sebuah negara", ...S(118),
    body: `
      ${plate(118)}
      <p class="lede">Dari lereng bukit di utara bandar, Lembah Mexico terbentang: dataran, Tasik Texcoco, Mexico City, dan di kaki langit gunung berapi Popocatépetl dan Iztaccíhuatl.</p>
      <p>Velasco berlatih di Academia de San Carlos di Mexico City di bawah pelukis landskap Itali Eugenio Landesio, dan melukis lembah itu berulang kali. Pemandangannya tepat: geologi, tumbuhan dan cahaya dikaji seperti seorang saintis (dia juga seorang naturalis), dan disusun sebagai <b>panorama</b> luas dari sudut pandang yang tinggi.</p>
      <p>Selepas kemerdekaan dan peperangan abad kesembilan belas, landskap Velasco memberi Mexico imej tentang dirinya sendiri: lembah ibu kota Aztec dan ibu kota negara moden dalam satu pandangan, sejarahnya tertulis pada tanahnya. Karyanya dipamerkan di luar negara, di pameran antarabangsa, sebagai seni Mexico.</p>
      <p>Dalam peperiksaan: landskap dan identiti kebangsaan (bandingkan ${work(109).title}); latihan akademik di benua Amerika.</p>
      <p>Rajah: pandangan panjang dari bukit ke ${red("bandar itu")}, di sebelah ${blue("tasik")}.</p>`,
    fig: "Sebuah lembah, sebuah bandar, dua gunung berapi",
  },
  {
    kicker: '4.1', title: "Malam Berbintang", sub: "Vincent van Gogh: langit malam dari suaka di Saint-Rémy", ...S(120),
    body: `
      ${plate(120)}
      <p class="lede">Langit yang berpusar, ${M.STARRY.stars} bintang dalam lingkaran cahaya dan bulan sabit di atas sebuah kampung kecil; sebatang pokok sipres menjulang seperti api gelap di latar depan.</p>
      <p>Van Gogh melukisnya pada Jun 1889 di suaka Saint-Rémy-de-Provence, tempat dia memasukkan dirinya sendiri. Lukisan ini berdasarkan pemandangan dari tingkapnya, tetapi kampung dan pokok sipres itu ditambah dan disusun semula: ia dilukis pada siang hari, daripada ingatan dan khayalan.</p>
      <p>Inilah <b>Pasca-Impresionisme</b>: seperti pelukis Impresionis dia menggunakan sapuan yang kelihatan dan warna tulen, tetapi untuk meluahkan perasaan dan bukan merakam sesuatu kesan. Sapuan berusnya tebal dan berirama (<b>impasto</b>), dan garis cat membawa gerakan merentasi langit. Pokok sipres, pokok perkuburan, menyatukan bumi dan langit; menara gereja mengingatkan kepada Belanda zaman mudanya.</p>
      <p>Dalam peperiksaan: peralihan daripada Impresionisme kepada ekspresi; bagaimana gaya menyampaikan emosi; bandingkan ${work(122).title}.</p>
      <p>Rajah: ${red("pusaran, bintang dan bulan")}, ${blue("pokok sipres dan menara gereja")}.</p>`,
    fig: "Pusaran, bintang, pokok sipres",
  },
  {
    kicker: '4.1', title: "Penyisiran Rambut", sub: "Mary Cassatt: cetakan Jepun yang dibuat di Paris", ...S(121),
    body: `
      ${plate(121)}
      <p class="lede">Seorang wanita, membelakangi kita, menyikat rambutnya di hadapan cermin: detik peribadi yang biasa, dilukis dengan beberapa garis bersih dan kawasan warna yang rata.</p>
      <p>Cassatt, seorang Amerika yang bekerja dengan pelukis Impresionis di Paris, menghasilkan satu set ${M.CASSATT.set} cetakan berwarna selepas melihat pameran besar cetakan blok kayu <b>ukiyo-e</b> Jepun di École des Beaux-Arts pada ${M.CASSATT.show}. Dia meminjam warna rata, permukaan bercorak, pandangan yang dipangkas dan dicondongkan serta subjek kehidupan harian wanita daripada cetakan itu.</p>
      <p>Tetapi dia tidak membuat ukiran kayu. Dia menggunakan intaglio, pada plat kuprum: <b>drypoint</b>, garis yang digores terus ke dalam plat dengan jarum, dan <b>aquatint</b>, lapisan resin yang menahan dakwat dalam rona sekata; warna didakwatkan dengan tangan pada plat. Hasilnya ialah gabungan dua tradisi yang menjadi miliknya sendiri.</p>
      <p>Dalam peperiksaan: <b>Japonisme</b> (pengaruh seni Jepun terhadap seni Barat), teknik cetakan, pelukis wanita.</p>
      <p>Rajah: ${red("garis drypoint")} dahulu, kemudian ${blue("rona aquatint")}.</p>`,
    fig: "Garis, kemudian rona",
  },
  {
    kicker: '4.1', title: "Jeritan", sub: "Edvard Munch: kegelisahan yang dijadikan kelihatan", ...S(122),
    body: `
      ${plate(122)}
      <p class="lede">Di atas jambatan di atas fjord ketika matahari terbenam, sesosok tubuh berwajah seperti tengkorak memegang kepalanya dan menjerit; langit dan pantai melengkung mengelilinginya dalam jalur merah, jingga dan biru. Dua sosok berjalan terus, tidak terjejas.</p>
      <p>Munch menulis bahawa, ketika berjalan pada waktu matahari terbenam, dia merasakan jeritan tanpa penghujung melalui alam semula jadi. Palang jambatan menjunam ke belakang pada pepenjuru curam; badan sosok itu bergelombang seperti garis landskap, jadi jeritan itu seolah-olah memenuhi segala-galanya. Warna bukan huraian tetapi perasaan.</p>
      <p>Munch membuat beberapa versi (lukisan, pastel dan litograf yang menyebarkan imej itu); versi ini ialah tempera dan krayon pada kadbod, di Oslo. Ia tergolong dalam <b>Simbolisme</b> dan mendahului <b>Ekspresionisme</b>: seni keadaan dalaman, kegelisahan dan keterasingan moden, pada dekad-dekad Freud.</p>
      <p>Dalam peperiksaan: ekspresi dan emosi; bandingkan ${work(120).title}; pengeluaran semula imej dalam cetakan.</p>
      <p>Rajah: ${red("sosok yang menjerit")}, ${blue("jalur langit")} bergerak mengelilinginya.</p>`,
    fig: "Jeritan di langit",
  },
  {
    kicker: '4.1', title: "Dari Mana Kita Datang? Siapa Kita? Ke Mana Kita Pergi?", sub: "Paul Gauguin: soalan sebesar mural, dilukis di Tahiti", ...S(123),
    body: `
      ${plate(123)}
      <p class="lede">A frieze about ${(M.GAUGUIN.w / 100).toFixed(1)} m long: Tahitian figures in a landscape, to be read from right to left, from a sleeping baby, through a figure reaching for fruit at the centre, to an old woman near death at the left.</p>
      <p>Gauguin left France for Tahiti looking for what he imagined as a purer, “primitive” life outside Europe. He painted this as his testament, saying he meant to die after it (he later wrote of attempting suicide). An idol stands at the back, the “Beyond”; the title is written in a yellow corner, as on a worn fresco.</p>
      <p>Style: flat areas of strong, unnatural colour, outlines, simplified forms (<b>Synthetism</b>), meant to carry ideas, not to record a scene: Post-Impressionism moving toward Symbolism. Its context is colonial: French Polynesia was a French colony, and Gauguin’s vision of it was a European fantasy, a point scholars now stress.</p>
      <p>On the exam: Post-Impressionism and colonialism; reading a large narrative composition.</p>
      <p>The figure: ${red("bacaan, dari kanan ke kiri")}, past ${blue("berhala itu")}.</p>`,
    fig: "Kelahiran, kehidupan, kematian, dari kanan ke kiri",
  },
  {
    kicker: '4.1', title: "Mont Sainte-Victoire", sub: "Paul Cézanne: landskap yang dibina daripada warna", ...S(125),
    body: `
      ${plate(125)}
      <p class="lede">Gunung berhampiran Aix-en-Provence, kampung halaman Cézanne, yang dilukisnya lebih daripada ${M.CEZANNE.times} kali dalam minyak dan warna air. Dalam pemandangan lewat ini, lembah di bawah ialah mozek tompokan warna.</p>
      <p>Cézanne mahu menjadikan Impresionisme “sesuatu yang padat dan tahan lama, seperti seni di muzium.” Dia membina landskap daripada sapuan pendek yang selari, dilukis sebagai <b>satah</b> warna, hangat dan sejuk, yang maju dan surut untuk mewujudkan kedalaman tanpa garis atau perspektif tradisional. Yang dekat dan yang jauh diikat pada permukaan kanvas yang rata.</p>
      <p>Dalam surat 1904 dia menasihati agar alam semula jadi dilayan “dengan silinder, sfera, kon.” Picasso dan Braque menjadikan satahnya dan pelbagai sudut pandangnya sebagai titik permulaan <b>Kubisme</b>: Cézanne sering dipanggil jambatan dari abad kesembilan belas ke seni moden.</p>
      <p>Dalam peperiksaan: Pasca-Impresionisme dan pengaruhnya terhadap Kubisme (bandingkan ${work(126).title} dan ${work(130).title}).</p>
      <p>Rajah meletakkan ${blue("tompokan warna")}, kemudian ${red("gunung")}.</p>`,
    fig: "Satah warna, kemudian gunung",
  },
  {
    kicker: '4.1', title: "Les Demoiselles d’Avignon", sub: "Pablo Picasso: lukisan yang memecahkan lukisan", ...S(126),
    body: `
      ${plate(126)}
      <p class="lede">${M.DEMOISELLES.figures} wanita bogel di rumah pelacuran (tajuknya merujuk sebuah jalan di Barcelona) menentang pandangan penonton pada kanvas yang lebarnya kira-kira ${(M.DEMOISELLES.w / 100).toFixed(1)} m persegi. Tubuh mereka dipecahkan kepada satah yang tajam dan rata; ruang dihancurkan.</p>
      <p>Picasso meninggalkan perspektif satu titik dan pemodelan: sosok yang mencangkung menunjukkan belakang dan mukanya serentak. Wajah tiga sosok di kiri dan tengah mengingatkan arca <b>Iberia</b> purba; dua sosok di kanan berwajah seperti topeng Afrika, yang pernah dilihat Picasso di muzium etnografi di Trocadéro, Paris.</p>
      <p>Lukisan ini mengejutkan walaupun rakan-rakannya; ia tidak dipamerkan kepada umum sehingga ${M.DEMOISELLES.shown}. Ia ialah langkah ke arah <b>Kubisme</b> dan kes utama tema CED tentang seniman yang terkesan oleh pendedahan kepada budaya lain melalui kolonialisme: objek Afrika datang ke Paris sebagai cenderamata kolonial, dan Picasso menghargainya kerana bentuk dan kuasanya, bukan kerana makna yang diberikan oleh pembuatnya.</p>
      <p>Dalam peperiksaan: permulaan Kubisme (daripada Cézanne), primitivisme dan pengambilan tanpa izin, pandangan (gaze).</p>
      <p>Rajah: ${red("wajah seperti topeng")}, ${blue("wajah Iberia")}, pada satah yang berganjak.</p>`,
    fig: "Lima sosok, dipecahkan kepada satah",
  },
  {
    kicker: '4.1', title: "Ciuman (Klimt)", sub: "Gustav Klimt: kerajang emas di Vienna", ...S(128),
    body: `
      ${plate(128)}
      <p class="lede">Sepasang kekasih berpelukan di tepi padang rumput berbunga, berbalut satu jubah emas, pada kanvas persegi yang sisinya ${M.KLIMT.cm} cm; di belakang mereka terdapat medan emas.</p>
      <p>Tubuh mereka hampir hilang ke dalam corak: jubah lelaki itu membawa <b>segi empat tepat</b> hitam dan putih, jubah wanita itu <b>bulatan</b> dan bunga. Hanya wajah, tangan dan kaki yang dimodelkan. Klimt menggunakan <b>kerajang emas</b> sebenar, mengingatkan latar emas mozek Byzantine yang dilihatnya di Ravenna, dan kraf bapanya mengukir emas.</p>
      <p>Klimt mengetuai <b>Vienna Secession</b>, para seniman yang memisahkan diri daripada akademi (“Bagi setiap zaman seninya, bagi seni kebebasannya” ialah mottonya). Negara Austria membeli lukisan itu pada 1908, sebelum siap. Ia tergolong dalam sisi hiasan dan Simbolis modenisme, <b>Art Nouveau</b> Vienna.</p>
      <p>Dalam peperiksaan: bandingkan dengan ${work(129).title} oleh Brancusi, yang dibuat pada tahun-tahun yang sama: dua imej yang sangat berbeza tentang pasangan sebagai satu.</p>
      <p>Rajah: ${red("segi empat tepatnya")}, ${blue("bulatannya")}, pada emas itu.</p>`,
    fig: "Segi empat tepat dan bulatan",
  },
  {
    kicker: '4.1', title: "Orang Portugis", sub: "Georges Braque: Kubisme analitik, dan huruf stensil", ...S(130),
    body: `
      ${plate(130)}
      <p class="lede">Seorang pemain gitar Portugis di sebuah bar Le Havre, dipecahkan kepada satah kecil yang bertindih dan lut sinar berwarna perang dan kelabu, sehingga tokoh dan latar belakang bercantum menjadi satu permukaan yang berkilauan.</p>
      <p>Inilah <b>Kubisme analitik</b>, yang dikembangkan oleh Braque dan Picasso bersebelahan pada 1909–1912: subjek dianalisis menjadi faset yang dilihat dari beberapa sudut pandangan serentak; warna dikurangkan supaya struktur kelihatan. Sebuah piramid satah, lubang bunyi gitar dan beberapa tali masih dapat ditemui.</p>
      <p>Braque mengecat huruf dan nombor dengan stensil padanya (“D BAL” di atas, nombor di bawah): tanda rata yang terletak pada permukaan lukisan sementara segala yang lain seolah-olah surut. Itu antara huruf stensil pertama dalam sebuah lukisan, teknik komersial yang menuju ke kolaj dan ke lukisan sebagai objek, bukan tingkap.</p>
      <p>Dalam peperiksaan: Kubisme dan hutangnya kepada Cézanne; bagaimana huruf mengubah ruang lukisan; bandingkan ${work(126).title}.</p>
      <p>Rajah: grid faset, ${blue("piramid pemain gitar")}, dan ${red("huruf stensil")}.</p>`,
    fig: "Faset, dan huruf di atasnya",
  },
  {
    kicker: '4.1', title: "Ikan Emas", sub: "Henri Matisse: empat ikan merah dan warna pelengkapnya", ...S(131),
    body: `
      ${plate(131)}
      <p class="lede">${M.GOLDFISH.fish} ikan emas merah-jingga berenang berpusing dalam mangkuk kaca di atas meja bulat kecil, dikelilingi tumbuhan dan bunga.</p>
      <p>Matisse meletakkan warna pelengkap bersebelahan: ikan merah-jingga berhadapan dengan hijau daun, supaya masing-masing kelihatan lebih kuat. Ruangnya sengaja tidak konsisten: permukaan meja dilihat dari atas, dicondongkan ke arah kita, manakala mangkuk dan ikan dilihat dari sisi. Ikan dilihat dua kali, melalui kaca dan dipantulkan pada permukaan air.</p>
      <p>Matisse, ketua <b>Fauves</b> (“binatang buas,” kerana warnanya), mahukan seni yang seimbang dan tenang. Dia melukisnya pada 1912, selepas bermastautin di Tangier, Maghribi; ikan emas, lambang masa lapang dan renungan, muncul dalam banyak karyanya pada tahun-tahun ini. Pengumpul Rusia Sergei Shchukin membelinya; ia berada di Moscow.</p>
      <p>Dalam peperiksaan: warna sebagai ekspresi; pandangan berganda yang dipipihkan (bandingkan Cézanne); peranan pengumpul.</p>
      <p>Rajah: ${red("ikan-ikan itu")}, ${blue("permukaan meja dan tumbuhan")}.</p>`,
    fig: "Ikan dari sisi, meja dari atas",
  },
  {
    kicker: '4.1', title: "Improvisasi 28 (versi kedua)", sub: "Vassily Kandinsky: warna sebagai muzik", ...S(132),
    body: `
      ${plate(132)}
      <p class="lede">Garis hitam dan letusan warna merentasi medan putih, dengan kesan benda (meriam, perahu, tokoh) di ambang dikenali: salah satu lukisan pertama yang menghampiri <b>abstraksi</b> sepenuhnya.</p>
      <p>Kandinsky, seorang Rusia di Munich, menamakan karyanya seperti muzik: <b>Improvisasi</b> bersifat spontan, daripada perasaan dalaman; Impresi datang daripada alam semula jadi; Komposisi dirancang. Dalam bukunya <i>Concerning the Spiritual in Art</i> (bertarikh 1912) dia berhujah bahawa warna dan bentuk bertindak terus pada jiwa, seperti bunyi: kuning lantang, biru mendalam.</p>
      <p>CED menamakan abstraksi antara gerakan modenisme. Bagi Kandinsky ia ialah matlamat rohani: membebaskan lukisan daripada dunia material. Dia pengasas kumpulan <b>Der Blaue Reiter</b> (Penunggang Biru). Sesetengah sarjana membaca dua bahagiannya sebagai malapetaka dan harapan, kiamat dan pembaharuan.</p>
      <p>Dalam peperiksaan: abstraksi dan teori rohani dan muziknya; bandingkan ${work(136).title}.</p>
      <p>Rajah: ${red("warna-warna hangat")} dan ${blue("yang sejuk")}, berdenyut seperti not.</p>`,
    fig: "Not warna",
  },
  {
    kicker: '4.1', title: "Potret Diri sebagai Askar", sub: "Ernst Ludwig Kirchner: luka peperangan", ...S(133),
    body: `
      ${plate(133)}
      <p class="lede">Kirchner melukis dirinya berpakaian seragam, mata kosong, mengangkat tunggul tangan kanannya yang berdarah, tangan yang dia gunakan untuk melukis. Di belakangnya berdiri seorang model bogel dan sehelai kanvas.</p>
      <p>Dia tidak pernah kehilangan tangannya. Dia menjadi sukarelawan tentera pada 1915 dan mengalami keruntuhan mental semasa latihan; pemotongan itu ialah metafora: perang telah memutuskan keupayaannya untuk melukis, kreativitinya, kejantanannya. Model dan kanvas kosong itu ialah apa yang tidak lagi dapat dicapainya.</p>
      <p>Kirchner pengasas <b>Die Brücke</b> (Jambatan), kumpulan <b>Ekspresionis Jerman</b> yang ditubuhkan di Dresden pada 1905. Gayanya: warna keras yang tidak semula jadi, bentuk yang dipipihkan dan bersudut, tubuh yang diherotkan, dipengaruhi oleh seni Afrika dan Oceania serta ukiran kayu Jerman. Di sini gaya itu membawa trauma.</p>
      <p>Dalam peperiksaan: Ekspresionisme dan Perang Dunia Pertama; seni sebagai tindak balas terhadap perang (bandingkan ${work(134).title}).</p>
      <p>Rajah: ${blue("pakaian seragam")}, ${red("tangan yang terpotong")}.</p>`,
    fig: "Tangan melukis, hilang",
  },
  {
    kicker: '4.1', title: "Gubahan dengan Merah, Biru dan Kuning", sub: "Piet Mondrian: grid untuk keharmonian sejagat", ...S(136),
    body: `
      ${plate(136)}
      <p class="lede">Sebuah segi empat sama merah yang besar di kanan atas, sebuah yang kecil berwarna biru di kiri bawah, secebis kuning di kanan bawah, medan putih, dan garis hitam dengan ketebalan berbeza: tiada yang lain.</p>
      <p>Mondrian mengurangkan lukisan kepada unsurnya: garis lurus, sudut tegak, tiga warna primer dan bukan-warna putih, kelabu dan hitam. Keseimbangan datang daripada <b>asimetri</b>: berat merah yang besar dijawab oleh biru dan kuning yang kecil dan kuat serta oleh garis-garis itu.</p>
      <p>Dia menamakannya <b>Neo-Plastisisme</b> dan tergolong dalam gerakan <b>De Stijl</b> Belanda, yang ditubuhkan pada 1917. Dipengaruhi oleh Teosofi, dia percaya hubungan tulen sedemikian dapat menyatakan keharmonian sejagat di sebalik rupa luaran, dan bahawa seni seperti ini menuju ke arah masyarakat yang harmoni. Gridnya merebak ke seni bina, perabot dan reka bentuk grafik.</p>
      <p>Dalam peperiksaan: abstraksi; bandingkan ${work(132).title} (spontan) dengan ini (tepat).</p>
      <p>Rajah melukis garis, kemudian ${red("merah")} dan ${blue("biru")} (dan kuning, dalam kelabu).</p>`,
    fig: "Garis, kemudian warna",
  },
  {
    kicker: '4.1', title: "Belantara", sub: "Wifredo Lam: modenisme Afro-Cuba", ...S(142),
    body: `
      ${plate(142)}
      <p class="lede">Batang tebu yang tinggi, dan di celahnya tokoh berwajah seperti topeng, berkaki tangan panjang dan bertubuh tumbuhan serta haiwan, sesak dari tepi ke tepi.</p>
      <p>Lam, seorang Cuba berketurunan Cina, Afrika dan Eropah, bekerja di Paris bersama Picasso dan pelukis Surrealis, kemudian pulang ke Cuba pada 1941. Dia menggunakan pemecahan Kubis dan bentuk kacukan Surrealis untuk melukis budaya Afro-Cuba dari dalam: tokoh-tokoh itu mengisyaratkan <b>orisha</b> Santería, dan tebu ialah tanaman ladang penjajah tempat orang Afrika yang diperhamba dipaksa bekerja.</p>
      <p>Jika Picasso meminjam topeng Afrika sebagai bentuk, Lam menuntutnya sebagai warisannya sendiri, jawapan kepada <b>primitivisme</b>; dia berkata dia mahu melukis drama negaranya. Ia dilukis dalam gouache pada kertas, kemudian dilekatkan pada kanvas; MoMA membelinya pada 1945.</p>
      <p>Dalam peperiksaan: interaksi budaya (bandingkan ${work(126).title}); kolonialisme dan warisannya; modenisme di luar Eropah.</p>
      <p>Rajah: ${blue("tebu")}, dan ${red("tokoh berwajah topeng")} di dalamnya.</p>`,
    fig: "Tokoh dalam tebu",
  },
  {
    kicker: '4.1', title: "Rumah di Daerah New Castle", sub: "Venturi, Rauch dan Scott Brown: rumah pascamoden", ...S(152),
    body: `
      ${plate(152)}
      <p class="lede">Sebuah rumah di hutan Delaware untuk keluarga tiga orang yang gemar memerhati burung: bumbung bertebing lebar bersirap, dan di hadapannya sebuah skrin rata yang dipotong gerbang, dipegang jauh dari rumah seperti papan tanda.</p>
      <p>Skrin itu tidak berfungsi dari segi struktur: ia sebuah muka depan, ditampal, lambang “rumah” dan sejarah, yang dikesan oleh Venturi kepada Baroque Austria. Di belakang berdiri tiang rendah gempal yang kartun; di dalam, sebuah bilik muzik berkubah mempunyai organ dan gerbang yang dicat. Tingkap besar membuka bilik sarapan kepada burung. Rangka kayu dan stuko, bukan keluli dan kaca.</p>
      <p>Inilah <b>pascamodenisme</b>, yang menurut CED mencabar Gaya Antarabangsa. Venturi menjawab “kurang itu lebih” Mies dengan “kurang itu membosankan” (dalam bukunya <i>Complexity and Contradiction in Architecture</i>, 1966); bersama Denise Scott Brown dia berhujah untuk hiasan, simbol, kecindan dan landskap biasa Amerika.</p>
      <p>Dalam peperiksaan: pascamodenisme menentang modenisme (bandingkan ${work(146).title} dan ${work(135).title}); rujukan sejarah digunakan dengan ironi.</p>
      <p>Rajah: ${blue("rumah bertebing")}, dan ${red("skrin bergerbang")} menggelongsor dari mukanya.</p>`,
    fig: "Sebuah muka depan, dipegang jauh dari rumah",
  },
  // ---------- 4.2 ----------
  {
    kicker: '4.2', title: "Y no hai remedio (Dan Tiada Apa yang Boleh Dilakukan)", sub: "Francisco de Goya, Malapetaka Peperangan, plat 15", ...S(106),
    body: `
      ${plate(106)}
      <p class="lede">Seorang lelaki diikat pada tiang, bermata ditutup, menghadap senapang regu penembak yang lorongnya menjulur dari tepi kanan; di belakangnya yang lain menunggu giliran; sesosok mayat terbaring di kakinya.</p>
      <p>Tentera Napoleon menyerang Sepanyol pada 1808, dan Perang Semenanjung membawa kekejaman di kedua-dua pihak. Goya, pelukis istana raja Sepanyol, merakamnya dalam siri cetakan, <b>Los Desastres de la Guerra</b>, yang dibuat dari 1810 hingga 1820-an. Askar-askar itu tidak berwajah; mangsanya seorang individu. Tajuknya ialah komen pahit: “dan tiada apa yang boleh dilakukan.”</p>
      <p>Dia menggunakan <b>etsa</b> (garis yang dihakis ke dalam plat kuprum dengan asid), drypoint, burin dan penggilap: seni cetakan, medium untuk banyak salinan. Tetapi siri itu terlalu berbahaya untuk diterbitkan: ia hanya muncul pada ${M.GOYA.published}, ${M.GOYA.published - M.GOYA.died} tahun selepas kematiannya, dalam edisi ${M.GOYA.plates} plat.</p>
      <p>Dalam peperiksaan: tujuan dan khalayak (karya yang dibuat untuk memberi kesaksian, tidak diterbitkan selama beberapa dekad); bandingkan lukisan Goya <i>The Third of May, 1808</i>.</p>
      <p>Rajah: ${red("mangsa")}, dan ${blue("senapang")} masuk dari tepi.</p>`,
    fig: "Senapang dari tepi",
  },
  {
    kicker: '4.2', title: "Oxbow", sub: "Thomas Cole: hutan belantara dan tanah yang dihuni", ...S(109),
    body: `
      ${plate(109)}
      <p class="lede">Dari Gunung Holyoke di Massachusetts, selepas ribut petir: di kiri, hutan liar dan pokok yang disambar petir di bawah awan ribut; di kanan, lembah ladang yang disinari matahari di sekeliling gelung besar Sungai Connecticut, oxbow.</p>
      <p>Sebuah pepenjuru membahagikan kanvas antara <b>hutan belantara</b> dan <b>penanaman</b>. Cole melukis dirinya di bahagian bawah, sosok kecil di depan easelnya, memandang keluar kepada kita. Skala dan drama alam semula jadi, ribut yang berlalu, ialah <b>keagungan (sublime)</b> Romantisme; lembah yang aman ialah pastoral.</p>
      <p>Cole mengasaskan <b>Hudson River School</b>, gerakan landskap Amerika yang pertama. Dia melukis ini untuk dipamerkan di National Academy of Design di New York, karya pameran besar untuk membuktikan dirinya kepada orang ramai. Sesetengah sarjana membaca lereng bukit yang dibersihkan di kejauhan sebagai huruf Ibrani (“Nuh,” atau terbalik, “Yang Maha Kuasa”), yang menjadikan tanah itu teks suci; bacaan itu dipertikaikan. Adakah lukisan itu perayaan kemajuan Amerika atau amaran tentangnya? Kedua-dua bacaan dibuat.</p>
      <p>Dalam peperiksaan: landskap dan identiti kebangsaan; Romantisme di Amerika; bandingkan ${work(118).title}.</p>
      <p>Rajah: ${blue("hutan belantara dan ribut")}, ${red("oxbow dan ladang")}.</p>`,
    fig: "Liar di satu sisi, dihuni di sisi lain",
  },
  {
    kicker: '4.2', title: "Kapal Hamba", sub: "J. M. W. Turner: taufan, dan satu jenayah", ...S(111),
    body: `
      ${plate(111)}
      <p class="lede">Sebuah kapal belayar ke dalam ribut di bawah matahari terbenam semerah darah; di latar depan, dalam laut yang bergelora, kaki dan tangan berbelenggu tenggelam ketika ikan dan burung menghampiri.</p>
      <p>Turner mengingati pembunuhan beramai-ramai <b>Zong</b> pada ${M.ZONG.year}, apabila kapten sebuah kapal hamba British membuang kira-kira ${M.ZONG.dead} orang Afrika yang sakit dan nazak ke laut supaya pemilik dapat menuntut insurans. Lukisan itu dipamerkan di Royal Academy pada ${M.ZONG.ra}, ketika Konvensyen Antiperhambaan Sedunia bersidang di London: Britain telah memansuhkan perhambaan di tanah jajahannya, tetapi perdagangan itu diteruskan di tempat lain.</p>
      <p>Gaya Turner bersifat Romantik dan hampir abstrak: warna dan cahaya melarutkan bentuk menjadi pusaran, kuasa alam yang <b>sublim</b> mencerminkan kekejaman manusia. Pengkritik berbelah bahagi; pengkritik John Ruskin memilikinya dan menulis tentangnya dengan penuh kagum.</p>
      <p>Dalam peperiksaan: seni yang bertujuan moral dan politik; yang sublim; bagaimana penanganan yang bebas dan ekspresif membentuk makna.</p>
      <p>Rajah: ${blue("kapal")} terus belayar, ${red("yang tenggelam")} dalam ombak.</p>`,
    fig: "Kapal terus belayar",
  },
  {
    kicker: '4.2', title: "Olympia", sub: "Édouard Manet: Venus yang memandang balik", ...S(115),
    body: `
      ${plate(115)}
      <p class="lede">Seorang wanita bogel berbaring di atas katil dan memandang terus kepada kita. Seorang pembantu membawakan sejambak bunga kepadanya, daripada seorang pelanggan; seekor kucing hitam melengkungkan belakangnya di kakinya.</p>
      <p>Manet mengambil posenya daripada <i>Venus of Urbino</i> karya Titian (${M.OLYMPIA.titian}), tetapi menjadikan dewi itu seorang pelacur mewah Paris moden: nama Olympia lazim bagi pelacur, dan seliparnya, reben, gelang dan orkidnya ialah fesyen. Anjing tidur Titian, tanda kesetiaan, menjadi kucing yang berjaga. Modelnya ialah Victorine Meurent; pembantu itu bergaya sebagai seorang wanita bernama Laure.</p>
      <p>Cahaya rata dan keras dengan sedikit pemodelan, garis luar yang tegas dan pandangan yang berterus terang dan mencabar: di Salon ${M.OLYMPIA.salon} pengkritik dan orang ramai berang, dan pengawal terpaksa melindunginya. Penonton ditempatkan sebagai pelanggan. Sarjana kemudian bertanya tentang pembantu itu, seorang wanita kulit hitam yang diberi peranan hamba, sebagai sebahagian daripada makna lukisan itu.</p>
      <p>Dalam peperiksaan: khalayak yang memusuhi seni yang memutuskan hubungan dengan tradisi; pengambilan karya pelukis agung lama; pandangan (gaze).</p>
      <p>Rajah: ${red("pandangan Olympia")} keluar dari lukisan, ${blue("pembantu")} di belakang.</p>`,
    fig: "Pandangan itu, keluar menuju kita",
  },
  {
    kicker: '4.2', title: "Warga Kota Calais", sub: "Auguste Rodin: enam lelaki, setaraf dengan kita", ...S(119),
    body: `
      ${plate(119)}
      <p class="lede">Pada ${M.BURGHERS.siege}, semasa Perang Seratus Tahun, Raja Edward III dari England menawarkan untuk mengampuni Calais yang dikepung jika enam warga terkemukanya menyerahkan diri untuk dihukum mati. Enam orang menawarkan diri; rayuan permaisuri menyelamatkan mereka.</p>
      <p>Bandar itu menempah sebuah monumen pada ${M.BURGHERS.asked}, dengan mengharapkan satu figura kepahlawanan. Rodin membuat ${M.BURGHERS.men} lelaki dalam gangsa, lebih besar daripada saiz sebenar, masing-masing bersendirian dengan ketakutan dan tekadnya, berkaki ayam, berpakaian guni, dengan tali di leher, kunci bandar itu di tangan seorang lelaki. Tubuh mereka kasar, tangan dan kaki dibesarkan, permukaannya dimodel dengan kesan tanah liat.</p>
      <p>Rodin mahu mereka diletakkan di paras tanah, supaya orang yang lalu bertemu mereka sebagai orang yang setaraf. Bandar itu melancarkan mereka pada ${M.BURGHERS.unveiled} di atas alas yang tinggi. Karya ini menunjukkan penaung dan seniman menarik ke arah yang berbeza tentang monumen awam dan khalayaknya.</p>
      <p>Dalam peperiksaan: tujuan, penaung dan khalayak; monumen yang menolak konvensyen kepahlawanan.</p>
      <p>Rajah: ${red("enam burgher")} di paras jalan, kemudian diangkat ke atas ${blue("plinth")}.</p>`,
    fig: "Enam lelaki, diangkat dan diletakkan semula",
  },
  {
    kicker: '4.2', title: "Helaian Peringatan untuk Karl Liebknecht", sub: "Käthe Kollwitz: berkabung dalam ukiran kayu", ...S(134),
    body: `
      ${plate(134)}
      <p class="lede">Para pekerja membongkok di atas jenazah Karl Liebknecht, seorang pemimpin gerakan komunis Jerman Spartacist, yang dibunuh di Berlin pada Januari ${M.KOLLWITZ.murdered}.</p>
      <p>Kollwitz diminta oleh keluarganya untuk melukisnya; dia melakar jenazah itu di bilik mayat. Dia bukan seorang komunis, tetapi dia bersimpati dengan para pekerja yang berkabung untuknya. Selepas mencuba goresan asid (etching) dan litografi, dia mengukir imej itu sebagai <b>ukiran kayu</b> (woodcut), cetakan relief: semua yang dicetak hitam dibiarkan menonjol, semua yang putih dipotong, yang memberi bentuk yang suram dan berlekuk. Tulisan itu berbunyi, lebih kurang, “Yang hidup kepada yang mati. Mengenang 15 Januari 1919.”</p>
      <p>Gubahannya mengingatkan Ratapan atas jasad Kristus yang mati, dijadikan sekular: seorang syahid yang diratapi oleh rakyat. Cetakan dapat sampai kepada ramai orang dengan murah; Kollwitz membuat seni untuk kelas pekerja dan tentang kesedihan, peperangan dan kemiskinan.</p>
      <p>Dalam peperiksaan: tujuan dan khalayak; seni cetakan dan pengedaran beramai-ramai; bandingkan ${work(133).title}.</p>
      <p>Rajah: ${red("Liebknecht")}, dan ${blue("para pelayat")} membongkok di atasnya satu demi satu.</p>`,
    fig: "Pelayat yang membongkok",
  },
  {
    kicker: '4.2', title: "Villa Savoye", sub: "Le Corbusier: mesin untuk didiami", ...S(135),
    body: `
      ${plate(135)}
      <p class="lede">Sebuah kotak putih di atas tiang nipis di padang rumput di luar Paris, rumah percutian hujung minggu untuk keluarga Savoye, direka untuk menunjukkan <b>Lima Titik Seni Bina Baharu</b> Le Corbusier.</p>
      <ol>${M.FIVE.map(p => `<li><b>${p}</b></li>`).join('')}</ol>
      <p><b>Pilotis</b> (tiang konkrit bertetulang) mengangkat rumah itu dari tanah; kerana rangka menanggung beban, dinding boleh diletakkan di mana-mana (<b>pelan bebas</b>) dan fasad bebas daripada struktur (<b>fasad bebas</b>), supaya <b>tingkap berjalur</b> boleh memanjang mengelilingi rumah; dan bumbung rata menjadi <b>taman</b>. Tingkat bawah berkaca melengkung mengikut bulatan pusingan sebuah kereta, yang memandu di bawah rumah itu; sebuah tanjakan menuju ke atas melaluinya.</p>
      <p>Le Corbusier menggelar rumah sebagai “mesin untuk didiami.” Vila itu ialah karya penting <b>Gaya Antarabangsa</b>, dibuat untuk pelanggan kaya tetapi dimaksudkan sebagai model untuk dunia moden. Ia bocor teruk, dan keluarga itu mengadu.</p>
      <p>Dalam peperiksaan: bahan baharu seni bina moden dan tujuannya; bandingkan ${work(139).title} dan ${work(152).title}.</p>
      <p>Rajah membina lima titik satu demi satu: ${red("pilotis")}, kotak, ${blue("tingkap berjalur")}, taman bumbung.</p>`,
    fig: "Lima titik, satu demi satu",
  },
  {
    kicker: '4.2', title: "Ilustrasi daripada Hasil Rancangan Lima Tahun Pertama", sub: "Varvara Stepanova: fotomontaj untuk negara", ...S(137),
    body: `
      ${plate(137)}
      <p class="lede">Satu halaman daripada buku propaganda Soviet: gambar foto yang digunting dan digabungkan, potret Lenin di atas, orang ramai dan kilang di bawah, disusun pada pepenjuru yang kuat.</p>
      <p>Rancangan Lima Tahun Pertama Stalin (${M.PLAN.from}–${M.PLAN.to}) memaksa Kesatuan Soviet menuju perindustrian berat dan ladang kolektif, dengan kos nyawa yang dahsyat. Buku itu melaporkan hasilnya. <b>Fotomontaj</b> menggabungkan cebisan gambar foto menjadi satu imej: ia meminjam kewibawaan kamera untuk menunjukkan sesuatu yang tidak dapat ditunjukkan oleh satu gambar foto, iaitu rakyat, pemimpin pengasasnya dan Rancangan itu sebagai satu.</p>
      <p>Stepanova ialah seorang <b>Konstruktivis</b> terkemuka: seniman Rusia yang menolak seni untuk seni demi reka bentuk yang berkhidmat kepada masyarakat baharu (poster, buku, tekstil, teater). Di sini perkhidmatan itu menjadi propaganda di bawah pemerintahan diktator yang tidak lama lagi hanya membenarkan Realisme Sosialis.</p>
      <p>Dalam peperiksaan: seni yang berkhidmat kepada negara; media baharu (fotografi dan cetakan); tujuan dan khalayak.</p>
      <p>Rajah menggelongsorkan gambar foto yang digunting: ${red("Lenin")}, ${blue("para pekerja dan kerja mereka")}.</p>`,
    fig: "Gambar foto yang digunting, disusun pada pepenjuru",
  },
  {
    kicker: '4.2', title: "Objek (Le Déjeuner en fourrure)", sub: "Meret Oppenheim: cawan teh bersalut bulu", ...S(138),
    body: `
      ${plate(138)}
      <p class="lede">Sebuah cawan teh, piring dan sudu yang dibeli di sebuah kedai di Paris, disalut bulu kijang China. Bayangkan minum daripadanya.</p>
      <p>Menurut cerita, Oppenheim, yang memakai gelang bersalut bulu di sebuah kafe, diberitahu oleh Picasso bahawa apa-apa sahaja boleh disalut bulu, “malah cawan dan piring ini.” Dia membuat objek itu untuk pameran <b>Surrealis</b> pada 1936; André Breton memberinya tajuk, “Luncheon in Fur,” yang mengingatkan <i>Le Déjeuner sur l’herbe</i> karya Manet dan novel <i>Venus in Furs</i>.</p>
      <p>Karya ini menggabungkan benda yang tidak sepatutnya bersama, seperti yang dilakukan oleh Surrealisme, untuk mengganggu: cawan, objek rumah tangga yang sopan, menjadi haiwan dan sensual. Ia sering dibaca dari segi Freud dan seksualiti; Oppenheim, seorang wanita muda dalam gerakan yang diterajui lelaki, enggan dikecilkan sebagai muse. MoMA membelinya pada tahun yang sama.</p>
      <p>Dalam peperiksaan: Surrealisme; objek jumpaan (found object); sambutan khalayak; bandingkan ${work(144).title}.</p>
      <p>Rajah: ${blue("cawan, piring dan sudu")}, dan ${red("bulu")} menutupinya.</p>`,
    fig: "Bulu di atas porselin",
  },
  {
    kicker: '4.2', title: "Siri Penghijrahan, Panel 49", sub: "Jacob Lawrence: Penghijrahan Besar dalam enam puluh gambar", ...S(141),
    body: `
      ${plate(141)}
      <p class="lede">Dalam panel ${M.MIGRATION.n} seutas tali membahagikan sebuah ruang makan: di satu sisi pengunjung kulit putih, di sisi lain pengunjung kulit hitam. Kapsyennya: mereka mendapati diskriminasi di Utara juga, walaupun berbeza daripada yang mereka kenali di Selatan.</p>
      <p>Lawrence, yang dibesarkan di Harlem oleh ibu bapa yang berpindah ke utara, menceritakan kisah <b>Penghijrahan Besar</b> (perpindahan berjuta-juta orang Afrika Amerika dari Selatan luar bandar ke bandar-bandar Utara sejak kira-kira 1910) dalam ${M.MIGRATION.panels} panel dengan kapsyen. Dia menyelidikinya di perpustakaan dan daripada ingatan komunitinya.</p>
      <p>Dia melukis semua panel serentak, satu warna pada satu masa merentasi kesemuanya, supaya siri itu bersatu; bentuk rata dan warna berani dalam <b>tempera kasein</b> pada papan keras. Sebuah majalah menerbitkan semula banyak panel itu pada 1941, dan siri itu dibahagikan antara dua muzium: nombor ganjil di Phillips Collection, nombor genap di Museum of Modern Art.</p>
      <p>Dalam peperiksaan: seni yang menceritakan sejarah sesuatu bangsa, untuk khalayak luas; naratif dalam siri; Harlem Renaissance.</p>
      <p>Rajah: kesemua ${M.MIGRATION.panels} panel menerima ${blue("setiap warna")} secara bergilir, dan ${red(`panel ${M.MIGRATION.n}`)} dengan talinya.</p>`,
    fig: "Satu warna merentasi enam puluh panel",
  },
  {
    kicker: '4.2', title: "Impian Petang Ahad di Taman Alameda", sub: "Diego Rivera: sejarah Mexico di dinding hotel", ...S(143),
    body: `
      ${plate(143)}
      <p class="lede"><b>Fresko</b> setinggi kira-kira ${M.ALAMEDA.h} m dan sepanjang ${M.ALAMEDA.w} m, dilukis untuk ruang makan Hotel del Prado, menghadap Alameda, taman tertua di Mexico City. Tokoh daripada empat abad sejarah Mexico berjalan-jalan di sana bersama pada hari Ahad.</p>
      <p>Sejarah bergerak kira-kira dari kiri ke kanan: Penaklukan dan zaman penjajahan, Reforma dan kediktatoran Porfirio Díaz, kemudian Revolusi. Di tengah ialah <b>La Catrina</b>, rangka berpakaian anggun yang dicipta oleh pencetak José Guadalupe Posada, yang berdiri di sebelahnya; dia memegang tangan Rivera sendiri semasa kecil, dan Frida Kahlo berdiri di belakangnya.</p>
      <p>Fresko dilukis ke dalam plaster basah, satu tampalan sehari (<b>giornata</b>) pada satu masa. Rivera ialah pemimpin <b>pelukis mural Mexico</b>, yang melukis dinding awam untuk memberi bangsa itu sejarahnya. Satu frasa dalam mural itu, “Dios no existe” (Tuhan tidak wujud), mencetuskan bantahan; ia ditutup, dan Rivera kemudian membuangnya. Selepas gempa bumi 1985 mural itu dipindahkan ke muziumnya sendiri.</p>
      <p>Dalam peperiksaan: seni awam dan khalayak; sejarah negara; naungan dan kontroversi.</p>
      <p>Rajah meletakkan dinding itu dalam ${'giornate'}, kemudian ${red("La Catrina")} dengan ${blue("Rivera, Kahlo dan Posada")}.</p>`,
    fig: "Plaster sehari pada satu masa",
  },
  {
    kicker: '4.2', title: "Air Pancut (versi kedua)", sub: "Marcel Duchamp: sebuah urinal sebagai seni", ...S(144),
    body: `
      ${plate(144)}
      <p class="lede">Sebuah urinal lelaki, dibeli daripada pembekal paip, diterbalikkan ke belakangnya dan ditandatangani “R. Mutt ${M.FOUNTAIN.first}.”</p>
      <p>Duchamp menyerahkannya pada ${M.FOUNTAIN.first} kepada pameran Society of Independent Artists di New York, yang berjanji akan mempamerkan apa-apa sahaja yang diserahkan dengan bayaran; ia tidak dipamerkan. Yang asal hilang, diketahui daripada gambar foto oleh Alfred Stieglitz; versi ini bertarikh ${M.FOUNTAIN.second}, satu daripada beberapa replika yang Duchamp benarkan pada akhir hayatnya.</p>
      <p>Ia ialah <b>readymade</b>: objek buatan kilang biasa yang dipilih oleh seniman dan diberi tajuk serta sudut pandangan baharu. Dakwaannya ialah seni ditakrifkan oleh pilihan seniman dan idea, bukan oleh kemahiran atau keindahan. Pembelaan yang diterbitkan pada masa itu berhujah bahawa sama ada Encik Mutt membuatnya dengan tangannya sendiri tidak penting: dia memilihnya. Ia tergolong dalam <b>Dada</b>, gerakan antiseni yang lahir daripada Perang Dunia Pertama, dan ia menyediakan asas bagi seni konseptual.</p>
      <p>Dalam peperiksaan: khalayak dan institusi (siapa yang menentukan apa itu seni?); pengeluaran besar-besaran dan pengambilan semula (appropriation).</p>
      <p>Rajah memutarnya dari ${blue("dinding tempat ia dibuat")} ke atas belakangnya, ${red('signed')}.</p>`,
    fig: "Dari dinding, ke atas belakangnya",
  },
  {
    kicker: '4.2', title: "Wanita, I", sub: "Willem de Kooning: figura yang diperjuangkan dalam cat", ...S(145),
    body: `
      ${plate(145)}
      <p class="lede">Seorang wanita besar yang duduk dengan mata merenung dan sengihan bergigi, tubuhnya dipecahkan oleh sapuan warna yang menetak.</p>
      <p>De Kooning mengerjakannya selama kira-kira dua tahun, melukis, mengikis dan melukis semula, kadangkala meletakkan surat khabar pada cat yang basah; dia hampir meninggalkannya. Hasilnya ialah <b>abstraksi gestur</b> (juga dipanggil lukisan aksi): kanvas merakam aktiviti fizikal seniman, pergelutan untuk menghasilkan gambar itu.</p>
      <p>Dia kembali kepada figura wanita ketika rakan <b>Ekspresionis Abstrak</b>nya telah meninggalkan figura, dan memanfaatkan sejarah panjang imej dewi serta gambar pin-up dan iklan (dalam satu kajian, sengihan itu bermula sebagai senyuman yang digunting daripada iklan majalah). Penonton telah membacanya sebagai misoginis, sebagai berhala yang menakutkan, sebagai jenaka. MoMA membelinya pada 1953: New York telah menjadi pusat dunia seni selepas Perang Dunia Kedua, seperti yang dinyatakan dalam CED.</p>
      <p>Dalam peperiksaan: Ekspresionisme Abstrak; sambutan khalayak; pasaran seni Amerika selepas perang.</p>
      <p>Rajah: ${red("sengihan dan tetakan")}, ${blue("sapuan berus")} diletakkan dan dikikis.</p>`,
    fig: "Sapuan diletakkan dan dikikis",
  },
  {
    kicker: '4.2', title: "Gincu (Menaik) di atas Landasan Caterpillar", sub: "Claes Oldenburg: monumen untuk bantahan", ...S(150),
    body: `
      ${plate(150)}
      <p class="lede">Sebatang gincu gergasi yang naik dari trek sebuah kereta kebal, setinggi kira-kira ${M.LIPSTICK.ft} kaki, dihantar ke Beinecke Plaza Universiti Yale pada 15 Mei ${M.LIPSTICK.installed}.</p>
      <p>Pelajar siswazah seni bina menempahnya daripada Oldenburg, alumnus Yale, tanpa meminta kebenaran universiti, dan memasangnya di plaza, di tengah bangunan monumental universiti, sebagai pentas untuk ucapan menentang Perang Vietnam. Gincu itu pada asalnya mempunyai hujung vinil lembut yang boleh dikembungkan dan dimaksudkan untuk dipam; ia terkulai. Oldenburg mengambilnya pada tahun berikutnya dan membuatnya semula dalam keluli dan aluminium; Yale menerima versi baharu pada ${M.LIPSTICK.remade}, dan kini ia berdiri di halaman sebuah kolej kediaman.</p>
      <p>Oldenburg ialah seniman <b>Pop</b> yang terkenal dengan benda harian yang kolosal, lembut atau dibesarkan. Di sini sebuah alat solek, tanda feminin dan erotik, menunggang mesin perang: “make love, not war.”</p>
      <p>Dalam peperiksaan: tujuan dan khalayak (monumen bantahan, hadiah tanpa kebenaran); arca awam; Pop.</p>
      <p>Rajah: ${blue("trek ulat")}, dan ${red("gincu")} naik.</p>`,
    fig: "Gincu di atas kereta kebal",
  },
  // ---------- 4.3 ----------
  {
    kicker: '4.3', title: "Gambar Pegun di Studio", sub: "Louis-Jacques-Mandé Daguerre: daguerreotaip awal", ...S(110),
    body: `
      ${plate(110)}
      <p class="lede">Plaster casts, a wicker-covered bottle, a framed picture: one of the first successful daguerreotypes, made in ${M.DAGUERRE.made}.</p>
      <p>A <b>daguerreotype</b> is a single, unique image on a silver-plated copper plate. The plate was made light-sensitive with iodine vapour and exposed in a camera; the invisible image was developed with mercury fumes and fixed with salt. It cannot be copied: there is no negative. The detail is astonishing; the surface is a mirror.</p>
      <p>Exposures then took minutes, so the subject had to hold still: plaster casts were ideal, and the arrangement of classical fragments imitates a painted still life, claiming a place in art’s tradition. The process was announced in 1839 and made public by the French state in August ${M.DAGUERRE.public}, as a gift to the world.</p>
      <p>On the exam: the new medium of photography; how a technique shapes subject and composition.</p>
      <p>The figure: light from ${blue("alam benda")} through the lens onto ${red("plat")}, upside down.</p>`,
    fig: "Cahaya ke atas plat bersalut perak",
  },
  {
    kicker: '4.3', title: "Nadar Mengangkat Fotografi ke Puncak Seni", sub: "Honoré Daumier: litograf yang berjenaka tentang fotografi", ...S(114),
    body: `
      ${plate(114)}
      <p class="lede">Jurugambar Nadar, dalam bakul sebuah belon, menggenggam topi dan kameranya di atas Paris, tempat setiap bangunan mempunyai papan tanda “Photographie.”</p>
      <p>Nadar ialah jurugambar potret paling terkenal di Paris, dan pada ${M.NADAR.aerial} dia mengambil gambar foto udara pertama, dari sebuah belon berhampiran Paris. Kapsyen Daumier bermain kata tentang perdebatan zaman itu: adakah fotografi seni, atau perdagangan mekanikal? Mengangkatnya “ke ketinggian seni” ialah jenaka: fotografi telah naik, tetapi hanya dalam belon; sementara itu ia ada di mana-mana, sebuah perniagaan.</p>
      <p>Daumier melukisnya sebagai <b>litograf</b>: dilukis dengan krayon berminyak pada batu, yang dibasahkan dan didakwatkan supaya hanya tanda berminyak yang tercetak. Ia murah dan pantas, sesuai untuk akhbar satira tempat Daumier menerbitkan beribu-ribu cetakan untuk khalayak ramai.</p>
      <p>Dalam peperiksaan: media baharu (litografi, fotografi) dan sambutan terhadap fotografi.</p>
      <p>Rajah: ${blue("belon")} naik di atas bandar yang penuh papan tanda ${red('“Photographie”')}.</p>`,
    fig: "Photographie di mana-mana",
  },
  {
    kicker: '4.3', title: "Kuda dalam Gerakan", sub: "Eadweard Muybridge: dua belas kamera dan seekor kuda berlari", ...S(117, 'muybridge'),
    body: `
      ${plate(117)}
      <p class="lede">Adakah kuda yang berlari kencang pernah mengangkat keempat-empat kukunya dari tanah? Leland Stanford, bekas gabenor California dan pemilik kuda lumba, mengupah jurugambar Muybridge untuk mengetahuinya.</p>
      <p>Di ladang Stanford di Palo Alto pada 1878, Muybridge menyusun ${M.MUYBRIDGE.cameras} kamera di sepanjang trek, masing-masing dicetuskan oleh benang yang diputuskan kuda itu ketika berlari melepasinya, dengan pendedahan yang sangat pantas berlatarkan tabir putih. Bingkai-bingkai itu menunjukkan bahawa keempat-empat kuku memang meninggalkan tanah, tetapi terkumpul di bawah badan, bukan terhulur ke depan dan belakang seperti yang digambarkan pelukis selama berabad-abad.</p>
      <p>Hasilnya diterbitkan sebagai kad dan dalam majalah; Muybridge kemudian memproyeksikan urutannya sebagai imej bergerak, satu langkah ke arah sinema. Fotografi di sini ialah bukti: ia mendedahkan apa yang tidak dapat dilihat oleh mata, dan pelukis terpaksa mengubah cara mereka melukis kuda.</p>
      <p>Dalam peperiksaan: fotografi sebagai teknologi pengetahuan; siri dan urutan.</p>
      <p>Rajah: ${red("kuda")} berlari melepasi ${blue(`${M.MUYBRIDGE.cameras} cameras`)}, setiap bingkai didedahkan ketika ia lalu.</p>`,
    fig: "Dua belas bingkai seekor kuda berlari",
  },
  {
    kicker: '4.3', title: "Bangunan Carson, Pirie, Scott and Company", sub: "Louis Sullivan: rangka keluli, ditunjukkan dengan jujur", ...S(124),
    body: `
      ${plate(124)}
      <p class="lede">A department store in Chicago, ${M.CARSON.floors} stories in its extended form: a <b>steel frame</b> clad in white terra cotta, with wide windows, and a rounded corner tower over the entrance.</p>
      <p>Chicago rebuilt after its great fire of 1871 with a new building type: the steel-frame skyscraper, in which a skeleton carries the weight and walls hang on it. Sullivan let the frame show as a grid; each bay holds a <b>Chicago window</b>, a large fixed pane flanked by narrow sashes that open. He wrote that “form ever follows function.”</p>
      <p>The lower two floors, where shoppers walk past, carry lavish cast-iron <b>ornament</b> of plant forms, framing the display windows and the corner entrance like picture frames: to draw customers in. Above, the plain grid of offices and sales floors. Function shapes each part.</p>
      <p>On the exam: the steel frame and skyscrapers; ornament and function; compare ${work(146).title}.</p>
      <p>The figure raises ${red("rangka")} floor by floor, then the skin and windows, with ${blue("hiasan")} at the base.</p>`,
    fig: "Rangka dahulu, kulit kemudian",
  },
  {
    kicker: '4.3', title: "Geladak Kelas Tiga", sub: "Alfred Stieglitz: gambar foto tentang bentuk", ...S(127),
    body: `
      ${plate(127)}
      <p class="lede">Di atas kapal yang merentasi Atlantik, penumpang kelas termurah, steerage, berasak di dek bawah; di atas mereka, di atas tangga lalu dan dek atas, yang lain memandang ke bawah.</p>
      <p>Stieglitz mengambilnya pada 1907 di atas kapal penumpang yang belayar dari New York ke Eropah (jadi mereka kebanyakannya orang yang pulang, bukan pendatang yang tiba). Dia kemudian berkata dia melihat gambar tentang bentuk: pepenjuru tangga lalu, serombong asap, tiang condong, topi jerami, tangga besi, dan perasaan manusia. Dia hanya tinggal satu plat.</p>
      <p>Stieglitz memperjuangkan fotografi sebagai seni moden, di galerinya 291 dan jurnalnya <i>Camera Work</i>, tempat dia menerbitkan ini sebagai <b>fotogravur</b> (gambar foto yang dicetak dengan dakwat daripada plat yang digores asid) pada 1911. Perinciannya yang tajam dan tidak dimanipulasi serta struktur formalnya menandakan peralihan daripada Piktorialisme fokus lembut kepada <b>fotografi lurus</b>.</p>
      <p>Dalam peperiksaan: fotografi sebagai seni; bacaan formal imej dokumentari; pembahagian kelas yang ditunjukkan dalam bentuk.</p>
      <p>Rajah: ${red("tangga lalu dan garisnya")} membahagikan kapal, ${blue("dek atas")} di atas.</p>`,
    fig: "Kapal terbelah dua",
  },
  {
    kicker: '4.3', title: "Ciuman (Brancusi)", sub: "Constantin Brancusi: dua figura, satu blok", ...S(129),
    body: `
      ${plate(129)}
      <p class="lede">Dua sosok dalam pelukan, dibuat daripada sebongkah batu yang hampir tidak berubah: lengan mereka melingkarinya, mata dan bibir mereka bertemu di garis tengah.</p>
      <p>Brancusi, seorang Romania di Paris, pernah bekerja seketika di studio Rodin dan meninggalkannya (“tiada apa yang tumbuh di bawah pokok besar,” katanya dikatakan pernah berkata). Menentang pemodelan dalam tanah liat, dia mengamalkan <b>ukiran langsung</b>: memotong batu itu sendiri, menghormati bentuk bongkah dan bahannya. Bentuknya dipermudah hampir menjadi geometri, hampir dengan ukiran rakyat dan seni di luar Eropah yang sedang ditemui oleh kaum moden.</p>
      <p>Dia membuat banyak versi tema itu selama beberapa dekad; satu menandakan sebuah kubur di Paris. Berbanding <i>Ciuman</i> Rodin yang terkenal, yang penuh daging dan ghairah, karya Brancusi ialah bongkah kesatuan dan kekekalan.</p>
      <p>Dalam peperiksaan: bahan dan teknik (ukiran langsung); abstraksi dalam arca; bandingkan ${work(128).title} oleh Klimt, yang dibuat pada tahun-tahun yang sama.</p>
      <p>Rajah menyatukan dua bahagian: ${red("garis cantuman tempat mereka bertemu")}, ${blue("lengan")} yang mengikat mereka.</p>`,
    fig: "Dua bahagian satu bongkah",
  },
  {
    kicker: '4.3', title: "Fallingwater", sub: "Frank Lloyd Wright: rumah di atas air terjun", ...S(139),
    body: `
      ${plate(139)}
      <p class="lede">A weekend house for the Pittsburgh department-store owner Edgar J. Kaufmann and his family, built over a waterfall on Bear Run in the woods of western Pennsylvania.</p>
      <p>The Kaufmanns expected a house facing the falls; Wright put it on top of them. Broad terraces of <b>reinforced concrete</b> project over the stream as <b>cantilevers</b>, anchored at one end to the rock and to a core of local sandstone; the sound of water fills the house. Stone from the site, a boulder left as the hearth, bands of glass: <b>organic architecture</b>, the building growing from its place.</p>
      <p>The cantilever was a new structural possibility of steel and concrete. The long terraces echo the rock ledges; the horizontal lines recall Wright’s Prairie houses and the influence of Japanese architecture. The cantilevers sagged and later had to be reinforced.</p>
      <p>On the exam: technology and material; architecture and setting; compare ${work(135).title}.</p>
      <p>The figure: ${blue("sungai dan air terjun")}, and ${red("teres")} sliding out over them.</p>`,
    fig: "Teres di atas air terjun",
  },
  {
    kicker: '4.3', title: "Bangunan Seagram", sub: "Ludwig Mies van der Rohe dan Philip Johnson: kotak kaca yang disempurnakan", ...S(146),
    body: `
      ${plate(146)}
      <p class="lede">Menara pejabat ${M.SEAGRAM.floors} tingkat di Park Avenue, New York, setinggi kira-kira ${M.SEAGRAM.m} m, untuk syarikat wiski Seagram: papak kaca berwarna gangsa yang tegak, diundurkan di belakang sebuah plaza terbuka.</p>
      <p>Rangka keluli dibalut dengan <b>dinding tirai</b> kaca yang tidak menanggung beban. Mies menambah <b>rasuk-I</b> gangsa pada mukanya sebagai tiang tengah: ia menyatakan struktur di belakangnya, tetapi tidak melakukan kerja struktur. Mengundurkan menara kira-kira ${M.SEAGRAM.back} m dari jalan memberi bandar sebuah plaza granit dengan dua kolam, hadiah tanah yang murah hati di jalan termahal di dunia.</p>
      <p>Phyllis Lambert, anak perempuan ketua Seagram, mendesak agar Mies dipilih sebagai arkitek. Bangunan ini ialah klasik <b>Gaya Antarabangsa</b>: “kurang itu lebih,” perkadaran, ketepatan, bahan mewah. Ia menjadi model menara korporat di seluruh dunia, penaungan korporat yang diperihalkan CED, dan sasaran pengkritik pascamoden.</p>
      <p>Dalam peperiksaan: rangka keluli dan dinding tirai; penaungan korporat; bandingkan ${work(124).title} dan ${work(152).title}.</p>
      <p>Rajah: ${blue("plaza")} dan pengundurannya, dan menara yang menjulang bersama ${red("tiang tengah gangsanya")}.</p>`,
    fig: "Menara kaca di belakang plaza",
  },
  {
    kicker: '4.3', title: "Diptik Marilyn", sub: "Andy Warhol: seorang bintang, lima puluh kali", ...S(147),
    body: `
      ${plate(147)}
      <p class="lede">Lima puluh imej wajah Marilyn Monroe daripada sekeping gambar publisiti: ${M.MARILYN.per} berwarna terang pada panel kiri, ${M.MARILYN.per} hitam putih pada panel kanan, pudar dan comot.</p>
      <p>Warhol membuatnya dalam minggu-minggu selepas kematian Monroe pada Ogos 1962. Dia menggunakan <b>cetakan skrin sutera</b> (serigrafi): gambar dipindahkan ke skrin jaringan halus, yang melaluinya dakwat ditolak ke kanvas, kaedah cetakan komersial yang membolehkannya mengulang imej seperti produk. Warna dilapis dalam blok rata yang sedikit tidak sejajar: bibir, pembayang mata, rambut.</p>
      <p>Inilah <b>seni Pop</b>: imej yang diambil daripada media massa dan pengiklanan (imej sedia ada yang menurut CED cepat diambil alih oleh seniman). <b>Diptik</b> ialah karya dua panel, format altar Kristian: bintang sebagai ikon. Sisi kanan yang pudar telah ditafsirkan sebagai kematian dan lenyapnya insan di sebalik selebriti.</p>
      <p>Dalam peperiksaan: media baharu dan pengeluaran besar-besaran; pengambilalihan; bandingkan ${work(144).title}.</p>
      <p>Rajah: ${red("panel berwarna")}, dan ${blue("panel hitam putih")} memudar.</p>`,
    fig: "Warna, dan memudar",
  },
  {
    kicker: '4.3', title: "Teluk", sub: "Helen Frankenthaler: soak-stain", ...S(149),
    body: `
      ${plate(149)}
      <p class="lede">Medan biru yang besar, dengan hijau dan warna lain di tepinya, pada kanvas yang kira-kira dua meter persegi: warna itu sendiri sebagai subjek.</p>
      <p>Frankenthaler membentangkan kanvas kapas tanpa lapisan dasar di lantai dan menuang cat yang dicairkan ke atasnya, memandunya dengan memiringkan kanvas dan dengan span. Cat meresap ke dalam fabrik dan bukan terletak di atasnya: teknik <b>soak-stain</b>, yang dicipta pada 1952 (dengan minyak yang dicairkan dengan turpentin) dan di sini digunakan dengan akrilik, yang tidak mewarnakan kanvas menjadi perang. Warna dan kanvas menjadi satu, rata dan bercahaya.</p>
      <p>Karyanya membawa kepada lukisan <b>Color Field</b>, generasi kedua selepas Ekspresionisme Abstrak; Morris Louis dan Kenneth Noland mengambil kaedahnya selepas melihat studionya. Tajuknya mencadangkan landskap, tetapi lukisan itu bukan tentang landskap.</p>
      <p>Dalam peperiksaan: bahan dan proses (akrilik, kanvas tanpa lapisan dasar); pelukis wanita dalam seni Amerika selepas perang; bandingkan ${work(145).title}.</p>
      <p>Rajah: ${red("tuangan")} ke atas kanvas mentah, dan ${blue("kesan resapan")} merebak.</p>`,
    fig: "Cat ke dalam kanvas",
  },
  // ---------- 4.4 ----------
  {
    kicker: '4.4', title: "Dua Frida", sub: "Frida Kahlo: diri yang berbelah bahagi", ...S(140),
    body: `
      ${plate(140)}
      <p class="lede">Two Fridas sit side by side holding hands under a stormy sky. One wears a white European dress; the other a <b>Tehuana</b> dress from Oaxaca. Their hearts are exposed and joined by a vein.</p>
      <p>The Mexican Frida holds a tiny portrait of Diego Rivera as a child, from which the vein runs; the European Frida’s heart is cut open, and she clamps the severed vein with surgical forceps, but blood drips onto her white dress. Kahlo painted it in 1939, the year she and Rivera divorced, and her life gives the picture its most common reading: the self Diego loved and the self he rejected.</p>
      <p>Other interpretations: her mixed heritage (a German father, a Mexican mother of Indigenous and Spanish descent); <b>Mexicanidad</b>, the pride in Mexican culture after the Revolution; her lifelong bodily pain. The Surrealists claimed her; she said she painted her own reality, not dreams. Readings based on her biography have been questioned too, as a way of reducing a woman artist to her life.</p>
      <p>On the exam: how interpretations are built from form, content and context.</p>
      <p>The figure: ${red("urat yang dikongsi")} joining the two hearts, ${blue("potret Diego")}.</p>`,
    fig: "Dua hati, satu urat",
  },
  {
    kicker: '4.4', title: "Taman Narcissus", sub: "Yayoi Kusama: bola cermin untuk dijual", ...S(148),
    body: `
      ${plate(148)}
      <p class="lede">At the ${M.NARCISSUS.year} Venice Biennale, uninvited, Kusama laid ${M.NARCISSUS.balls.toLocaleString('en-US')} plastic mirror balls on the lawn outside the Italian Pavilion and, in a gold kimono, offered them for ${M.NARCISSUS.lire.toLocaleString('en-US')} lire each beside a sign: “Your Narcissism for Sale.”</p>
      <p>Every ball reflects the viewer and the others: the myth of Narcissus, who fell in love with his own reflection. Officials stopped the selling. The work was both an <b>installation</b> and a <b>performance</b>, and a critique: of the art market that turns art into a commodity, of the vanity of the art world, and of the attention an artist must win.</p>
      <p>Kusama, a Japanese artist then working in New York, was a woman and an outsider in a world of male stars. How the work is read has changed: at the time it was taken as publicity, a stunt; later as an early work of institutional critique; since, it has been remade many times, in stainless steel, in museums that now celebrate her, which adds its own irony.</p>
      <p>On the exam: performance and installation; changing interpretations; the art market.</p>
      <p>The figure: ${blue("padang bola cermin")}, ${red("seniman dan papan tandanya")}.</p>`,
    fig: "Bola cermin di padang rumput",
  },
  {
    kicker: '4.4', title: "Spiral Jetty", sub: "Robert Smithson: gelung batu di tasik garam", ...S(151),
    body: `
      ${plate(151)}
      <p class="lede">From the shore at Rozel Point on the Great Salt Lake in Utah, a road of black basalt and earth runs out into the red-tinged water and curls counterclockwise into a coil about ${M.JETTY.ft.toLocaleString('en-US')} feet long and ${M.JETTY.wide} feet wide.</p>
      <p>Smithson built it in April ${M.JETTY.built} with dump trucks and a loader, moving about ${M.JETTY.tons.toLocaleString('en-US')} tons of rock: an <b>earthwork</b>, made with industrial machinery in the landscape itself, outside the gallery and the market. He also made a film and an essay about it, through which most people first knew it.</p>
      <p>He chose the site for its colour (salt-loving algae and bacteria turn the water red), its salt crystals, and a sense of time and decay (<b>entropy</b>), echoed in the spiral. The lake rose and drowned the jetty for most of the years after 1972; when drought brought it back, it was crusted white with salt. Its meaning changes with the water: the work keeps being remade by nature, as Smithson intended.</p>
      <p>On the exam: earth and environmental art; interpretations that change with the work’s condition.</p>
      <p>The figure: ${red("gelung")}, and ${blue("tasik")} rising over it and falling away.</p>`,
    fig: "Tasik menenggelamkannya dan mengembalikannya",
  },
];

// the plate (breakdown) for every assembly: the red one is the page's subject, the blue the thing set against it
const ofWork = n => [['date', work(n).date], ['medium', work(n).medium]];
const P = (n, text, facts) => ({ text, facts: facts || (() => ofWork(n)) });
export const PLATES = {
  ...Object.fromEntries(M.TOPICS.map((T, i) => [`t${i + 1}`, P(0, `Topik ${T.t}, ${T.name}: karya ${T.works.join(', ')}.`, s => [['year', `${Math.round(M.tlYear(M.U(s, 'cover')))}`], ['works', `${T.works.length}`]])])),
  sorjuana: P(99, "Sor Juana di mejanya: lencana biarawati dengan Pemberitahuan Malaikat di dadanya, sebelah tangan pada buku yang terbuka, bekas dakwat dan pena bulu."),
  sorjuana2: P(99, "Perpustakaannya: rak buku tentang teologi, sains dan falsafah, ilmu yang menjadikannya terkenal.", () => [['died', `${M.SORJUANA.died}`]]),
  orrery: P(100, "Orrery: model sistem suria pada lengan loyang, dengan lampu sebagai Matahari yang tersembunyi di belakang seorang budak lelaki.", s => [['turn', `${Math.round(100 * M.U(s, 'orrery'))}% daripada satu gelung`]]),
  orrery2: P(100, "Khalayak: kanak-kanak, orang dewasa, seorang pencatat nota, setiap wajah disinari dari tengah, setiap satu bertindak balas secara berbeza. Penceramah berdiri di belakang."),
  swing: P(101, "Wanita bersutera merah jambu, berayun ke atas; seliparnya tercampak ke arah patung Cupid."),
  swing2: P(101, "Pemuda di semak, memandang ke atas: rahsia yang disenyapkan oleh Cupid."),
  monticello: P(102, "Kubah di atas dram segi lapannya, di atas muka barat: bentuk Rom, melalui Palladio.", () => [['begun', `${M.MONTICELLO.begun}`], ['remodelled', `${M.MONTICELLO.remodel}–${M.MONTICELLO.done}`]]),
  monticello2: P(102, `Portiko: ${M.MONTICELLO.columns} tiang Doric dan sebuah pedimen, muka depan kuil untuk rumah republik.`),
  horatii: P(103, `Lengan tiga beradik itu bertumpu pada ${M.HORATII.brothers} pedang yang diangkat bapa mereka: sumpah kepada Rom.`, () => [["Salon", `${M.HORATII.salon}`], ['medium', work(103).medium]]),
  horatii2: P(103, "Para wanita, melengkung dan rebah: seorang adik perempuan yang bertunang dengan musuh, seorang isteri yang merupakan adik perempuan musuh. Perasaan, berhadapan dengan tugas."),
  washington: P(104, "Washington berpakaian seragam, dalam contrapposto, memegang tongkat: potret dari hidup, diukur oleh Houdon di Mount Vernon.", () => [['commissioned', `${M.HOUDON.asked}`], ["Lawatan Houdon", `${M.HOUDON.visit}`]]),
  fasces: P(104, `Fasces: ${M.HOUDON.rods} batang rod diikat bersama, tanda kuasa Rom, satu rod bagi setiap negeri asal.`, () => [['rods', `${M.HOUDON.rods}`]]),
  washington2: P(104, "Tenggala di belakangnya: Cincinnatus, orang Rom yang kembali ke ladangnya selepas menyelamatkan negara."),
  vigee: P(105, "Pelukis sedang bekerja, berus diangkat, memandang keluar: seorang wanita yang menuntut peranan sebagai seniman profesional.", () => [["meninggalkan Perancis", `${M.VIGEE.fled}`], ['medium', work(105).medium]]),
  vigee2: P(105, "Kanvas di atas easel: potret Marie Antoinette, yang telah dilukisnya berkali-kali."),
  odalisque: P(107, "Belakang yang dilukis Ingres: dipanjangkan demi lengkungan.", () => [["Salon", `${M.ODALISQUE.salon}`], ['medium', work(107).medium]]),
  odalisque2: P(107, "Belakang yang panjangnya biasa, sebagai perbandingan, dan perkakas Orientalis: kipas dan hookah."),
  liberty: P(108, "Kebebasan: topi Phrygian, dada terdedah, senapang dengan bayonet; puncak piramid tubuh.", () => [["Revolusi Julai", `${M.JULY.days} days, ${M.JULY.year}`]]),
  liberty2: P(108, "Bendera tiga warna dan menara Notre-Dame: inilah Paris, pada Julai 1830."),
  westminster: P(112, "Butiran Gothic Pugin: penopang, puncak runcing dan tracery pada setiap permukaan.", s => [['fire', `${M.WESTMINSTER.fire}`], ["pertandingan dimenangi", `${M.WESTMINSTER.won}`]]),
  westminster2: P(112, "Pelan Barry: tapak yang teratur, simetri di sekitar Lobi Tengah."),
  stonebreakers: P(113, "Lelaki tua itu, melutut, memecahkan batu: bersaiz sebenar, wajahnya tersembunyi.", () => [['destroyed', `${M.STONE.lost}`]]),
  stonebreakers2: P(113, "Budak lelaki itu, membawa bakul batu: masa lalu lelaki tua itu, atau masa depan budak itu."),
  lazare: P(116, "Bangsal kereta api: kekuda besi dan kaca, seni bina zaman kereta api.", () => [["kanvas stesen itu", `about ${M.LAZARE.canvases}`], ['year', `${M.LAZARE.show}`]]),
  lazare2: P(116, "Wap dan asap: biru, ungu dan putih, dilapis dengan sapuan pantas."),
  velasco: P(118, "Mexico City di lembahnya, dilihat dari jauh di atas: ibu kota bangsa Aztec dan negara."),
  velasco2: P(118, "Tasik Texcoco, apa yang tinggal daripada tasik tempat Tenochtitlan dibina."),
  starry: P(120, `Langit: pusaran, ${M.STARRY.stars} bintang dalam lingkarannya, bulan sabit.`, () => [['stars', `${M.STARRY.stars}`], ['medium', work(120).medium]]),
  starry2: P(120, "Pokok sipres, api gelap dari bumi ke langit, dan menara gereja kampung."),
  coiffure: P(121, "Drypoint: garis yang digores ke dalam plat kuprum dengan jarum, dengan burr yang lembut.", () => [['set', `${M.CASSATT.set} prints`], ["Pameran Jepun", `${M.CASSATT.show}`]]),
  coiffure2: P(121, "Aquatint: resin kalis asid yang ditaburkan pada plat menghasilkan rona sekata; warnanya rata, seperti dalam ukiyo-e."),
  scream: P(122, "Sosok itu: badan yang bergoyang, wajah seperti tengkorak, tangan ke kepala."),
  scream2: P(122, "Langit dan fjord, jalur warna berpusar yang membawa jeritan melalui alam semula jadi."),
  gauguin: P(123, "Bacaan, dari kanan ke kiri: seorang bayi, sosok yang memetik buah, seorang wanita tua yang hampir mati.", () => [['size', `kira-kira ${M.GAUGUIN.h} × ${M.GAUGUIN.w} cm`]]),
  gauguin2: P(123, "Berhala itu, dewa biru dengan lengan terangkat: “Alam Seberang.”"),
  victoire: P(125, "Mont Sainte-Victoire: gunung yang dilukis Cézanne berulang kali.", () => [['painted', `lebih daripada ${M.CEZANNE.times} kali`]]),
  victoire2: P(125, "Tompokan warna dilapis sebagai satah: yang hangat maju, yang sejuk surut."),
  demoiselles: P(126, "Wajah di kanan, seperti topeng Afrika yang dilihat di muzium Trocadéro.", () => [['size', `${M.DEMOISELLES.h} × ${M.DEMOISELLES.w} cm`], ["mula dipamerkan", `${M.DEMOISELLES.shown}`]]),
  demoiselles2: P(126, "Wajah di kiri dan tengah, mengikut arca Iberia purba."),
  klimt: P(128, "Jubah lelaki itu: segi empat tepat hitam dan putih.", () => [['size', `${M.KLIMT.cm} × ${M.KLIMT.cm} cm`], ['medium', work(128).medium]]),
  klimt2: P(128, "Jubah wanita itu: bulatan dan bunga, sambil dia melutut di tepi padang rumput."),
  portuguese: P(130, "Huruf dan nombor stensil: tanda rata pada permukaan ruang yang hancur."),
  portuguese2: P(130, "Pemain gitar: piramid faset, lubang bunyi dan tali hampir tidak kelihatan."),
  goldfish: P(131, `${M.GOLDFISH.fish} ikan emas, merah-jingga, dalam mangkuk yang dilihat dari sisi.`, () => [['fish', `${M.GOLDFISH.fish}`]]),
  goldfish2: P(131, "Permukaan meja yang dilihat dari atas, dicondongkan ke arah kita, dan tumbuhan hijau: pelengkap merah."),
  kandinsky: P(132, "Warna hangat: lantang, maju, seperti tiupan loyang."),
  kandinsky2: P(132, "Warna sejuk: dalam, surut, seperti cello."),
  kirchner: P(133, "Tunggul: tangan melukis yang terputus, metafora tentang apa yang perang lakukan kepadanya."),
  kirchner2: P(133, "Pakaian seragam: Kirchner menjadi sukarelawan pada 1915 dan runtuh mentalnya semasa latihan."),
  mondrian: P(136, "Segi empat sama merah yang besar di kanan atas."),
  mondrian2: P(136, "Segi empat sama biru yang kecil dan secebis kuning: medan kecil yang kuat yang mengimbangi merah."),
  jungle: P(142, "Wajah seperti topeng pada tubuh kacukan: roh Afro-Cuba dalam tebu."),
  jungle2: P(142, "Tebu: tanaman ladang penjajah Cuba."),
  newcastle: P(152, "Skrin bergerbang: muka depan yang rata, dipegang jauh dari rumah, tanda “rumah” dan sejarah."),
  newcastle2: P(152, "Rumah di belakang: bumbung bertebing lebar bersirap, rangka kayu dan stuko."),
  goya: P(106, "Mangsa, diikat dan bermata ditutup, hampir ditembak.", () => [['published', `${M.GOYA.published}`], ['plates', `${M.GOYA.plates}`]]),
  goya2: P(106, "Senapang regu penembak, menjulur dari tepi, pembawanya tidak kelihatan."),
  oxbow: P(109, "Lembah yang dihuni: ladang dan gelung oxbow Sungai Connecticut, dalam cahaya matahari."),
  oxbow2: P(109, "Hutan belantara: hutan, pokok yang disambar petir, ribut yang beredar pergi."),
  slaveship: P(111, `Anggota badan yang dirantai dalam air: pembunuhan beramai-ramai Zong pada ${M.ZONG.year}, kira-kira ${M.ZONG.dead} orang dicampak ke laut.`, () => [["Zong", `${M.ZONG.year}`], ['shown', `Royal Academy, ${M.ZONG.ra}`]]),
  slaveship2: P(111, "Kapal hamba, terus belayar ke dalam taufan."),
  olympia: P(115, "Pandangan Olympia, terus kepada penonton: pelanggan.", () => [["Salon", `${M.OLYMPIA.salon}`], ["mengikut Titian", `${M.OLYMPIA.titian}`]]),
  olympia2: P(115, "Pembantu rumah, membawa bunga daripada pelanggan."),
  burghers: P(119, `${M.BURGHERS.men} warga kota, masing-masing bersendirian, tali di leher mereka.`, () => [['siege', `${M.BURGHERS.siege}`], ['unveiled', `${M.BURGHERS.unveiled}`]]),
  burghers2: P(119, `Alas tinggi yang digunakan bandar pada ${M.BURGHERS.unveiled}; Rodin mahu tokoh-tokoh itu setara dengan tanah.`),
  kollwitz: P(134, `Karl Liebknecht, dibaringkan mati, Januari ${M.KOLLWITZ.murdered}.`),
  kollwitz2: P(134, "Para pelayat: pekerja membongkok ke atasnya, seperti dalam Ratapan."),
  savoye: P(135, "Pilotis: tiang konkrit bertetulang yang nipis yang mengangkat rumah dan menanggungnya.", s => [['point', M.FIVE[Math.min(4, Math.floor(M.U(s, 'savoye') / 0.18))]]]),
  savoye2: P(135, "Tingkap berjalur: mungkin kerana fasad tidak menanggung beban."),
  stepanova: P(137, "Potret Lenin, digunting dan diletakkan di atas yang lain.", () => [['plan', `${M.PLAN.from}–${M.PLAN.to}`]]),
  stepanova2: P(137, "Gambar foto orang ramai, kilang dan pekerja, digunting dan digabungkan: fotomontaj."),
  fur: P(138, "Bulu kijang China, dilekatkan pada cawan, piring dan sudu."),
  fur2: P(138, "Cawan, piring dan sudu biasa, dibeli di sebuah kedai di Paris."),
  migration: P(141, `Panel ${M.MIGRATION.n}: tali yang membahagikan ruang makan, diskriminasi di Utara.`, () => [['panels', `${M.MIGRATION.panels}`], ['panel', `${M.MIGRATION.n}`]]),
  migration2: P(141, `Kesemua ${M.MIGRATION.panels} panel, dilukis bersama satu warna pada satu masa.`, s => [['colour', `${Math.min(M.MIGRATION.colors, 1 + Math.floor(M.U(s, 'migration') * M.MIGRATION.colors))} daripada ${M.MIGRATION.colors} (skema)`]]),
  alameda: P(143, "La Catrina, rangka berpakaian cantik ciptaan Posada, di tengah.", () => [['size', `kira-kira ${M.ALAMEDA.h} × ${M.ALAMEDA.w} m`]]),
  alameda2: P(143, "Rivera semasa kecil, dengan Frida Kahlo di belakangnya dan Posada di sebelah La Catrina."),
  fountain: P(144, `Readymade itu, diterbalikkan ke belakang dan ditandatangani “R. Mutt ${M.FOUNTAIN.first}.”`, () => [['submitted', `${M.FOUNTAIN.first}`], ["versi ini", `${M.FOUNTAIN.second}`]]),
  fountain2: P(144, "Dinding tempat ia dibuat untuk digantung: sebagai kelengkapan paip, ia menghadap keluar dari dinding, bukan ke atas."),
  woman: P(145, "Sengihan bergigi dan sapuan merah yang menetak."),
  woman2: P(145, "Permukaan yang dikerjakan: dua tahun melukis, mengikis dan melukis semula."),
  lipstick: P(150, "Gincu itu, naik; hujung pertamanya vinil yang boleh dikembungkan dan terkulai.", () => [['installed', `${M.LIPSTICK.installed}`], ['remade', `${M.LIPSTICK.remade}`]]),
  lipstick2: P(150, "Trek ulat sebuah kereta kebal: peperangan di bawah gincu itu."),
  daguerre: P(110, "Kamera dan plat kuprum bersalut perak: satu imej unik, tiada negatif.", () => [['made', `${M.DAGUERRE.made}`], ["didedahkan kepada umum", `${M.DAGUERRE.public}`]]),
  daguerre2: P(110, "Alam benda: acuan plaster yang kekal tidak bergerak sepanjang pendedahan beberapa minit."),
  nadar: P(114, "Setiap bangunan di Paris berlabel “Photographie”: perdagangan baharu, di mana-mana."),
  nadar2: P(114, `Belon Nadar: dia mengambil gambar foto udara pertama pada ${M.NADAR.aerial}.`, () => [["gambar foto udara", `${M.NADAR.aerial}`]]),
  muybridge: P(117, "Kuda berlari kencang: keempat-empat kuku meninggalkan tanah, terkumpul di bawah badan."),
  muybridge2: P(117, `${M.MUYBRIDGE.cameras} kamera, masing-masing dicetuskan oleh benang ketika kuda berlari melepasinya.`, () => [['cameras', `${M.MUYBRIDGE.cameras}`]]),
  carson: P(124, "Rangka keluli: tiang dan alang yang menanggung beban, ditunjukkan sebagai grid.", () => [['stories', `${M.CARSON.floors}`]]),
  carson2: P(124, "Hiasan besi tuang di atas tingkap kedai dan pintu masuk sudut."),
  steerage: P(127, "Tangga lalu, tiang dan tangga: bentuk yang Stieglitz katakan dilihatnya."),
  steerage2: P(127, "Dek atas, memandang ke bawah ke arah steerage."),
  brancusi: P(129, "Garisan tempat kedua-dua figura bertemu: mata, bibir, blok yang tidak terbahagi."),
  brancusi2: P(129, "Lengan, satu jalur yang membalut kedua-dua figura."),
  fallingwater: P(139, "Teres julur (cantilever): konkrit bertetulang yang disauh di satu hujung, menjulur keluar di atas sungai."),
  fallingwater2: P(139, "Bear Run dan air terjunnya, di bawah rumah."),
  seagram: P(146, "Mulion keluli I gangsa: ia menunjukkan rangka di sebalik kaca tetapi tidak menanggung apa-apa.", () => [['stories', `${M.SEAGRAM.floors}`], ['height', `kira-kira ${M.SEAGRAM.m} m`]]),
  seagram2: P(146, `Plaza dan kolamnya: menara itu berundur kira-kira ${M.SEAGRAM.back} m dari Park Avenue.`, () => [['setback', `kira-kira ${M.SEAGRAM.back} m`]]),
  marilyn: P(147, `${M.MARILYN.per} wajah berwarna, dicetak skrin sutera, warna dalam blok rata.`),
  marilyn2: P(147, `${M.MARILYN.per} wajah hitam putih, memudar dan tercalar.`),
  bay: P(149, "Tuangan: akrilik yang dicairkan ke atas kanvas tanpa lapisan dasar di atas lantai."),
  bay2: P(149, "Tompok: warna yang meresap ke dalam tenunan, bukan terletak di atasnya."),
  fridas: P(140, "Urat yang menyambung hati mereka, dipotong dan dikepit, menitis pada gaun putih."),
  fridas2: P(140, "Potret kecil Diego Rivera semasa kanak-kanak, dipegang oleh Frida orang Mexico."),
  narcissus: P(148, `Kusama dan tandanya, “Your Narcissism for Sale”: ${M.NARCISSUS.lire.toLocaleString('en-US')} lira sebiji.`, () => [['year', `${M.NARCISSUS.year}`]]),
  narcissus2: P(148, `${M.NARCISSUS.balls.toLocaleString('en-US')} bola cermin di atas rumput, masing-masing memantulkan penonton.`, () => [['balls', M.NARCISSUS.balls.toLocaleString('en-US')]]),
  jetty: P(151, `Lingkaran: kira-kira ${M.JETTY.ft.toLocaleString('en-US')} kaki panjang, ${M.JETTY.wide} kaki lebar, ${M.JETTY.tons.toLocaleString('en-US')} tan basalt dan tanah.`, () => [['length', `kira-kira ${M.JETTY.ft.toLocaleString('en-US')} ft`], ['built', `April ${M.JETTY.built}`]]),
  jetty2: P(151, "Great Salt Lake, yang paras airnya menenggelamkan jeti itu lalu memulangkannya.", s => [['lake', M.lakeLevel(M.U(s, 'jetty')) > 0.6 ? 'high' : M.lakeLevel(M.U(s, 'jetty')) < 0.25 ? 'low' : 'changing']]),
};

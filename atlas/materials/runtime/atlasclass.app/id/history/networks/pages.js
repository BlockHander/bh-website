// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const ev = s => M.EVENTS.find(e => e.short === s).y;
const n = x => x.toLocaleString('en-US');
const Z = M.ZHENG, MF = M.MON_FACTS;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;

export const PAGES = [
  {
    kicker: "Unit 2", title: "Jaringan pertukaran", sub: "c. 1200–1450",
    body: `
      <p class="lede">Antara sekitar ${M.PERIOD.from} dan ${M.PERIOD.to}, tiga jaringan besar membawa lebih banyak barang, orang, dan gagasan lebih jauh daripada sebelumnya: <b>Jalur Sutra</b> darat melintasi Asia Tengah, jalur laut <b>Samudra Hindia</b>, dan rute kafilah melintasi <b>Sahara</b>. Selama satu abad Kekaisaran Mongol menyatukan sebagian besar Eurasia di bawah satu pemerintahan.</p>
      <p>Unit ini memiliki tiga gagasan besar. Pertama, <b>teknologi transportasi dan praktik perdagangan yang membaik</b> (karavanserai, kredit dan uang kertas, kompas dan kapal yang lebih besar, pelana unta) meningkatkan volume perdagangan dan memperluas jangkauannya, dan <b>perluasan kekaisaran</b>, terutama Mongol, membuatnya lebih aman. Kedua, perdagangan membawa <b>konsekuensi</b>: negara menjadi kaya karenanya, pedagang bermukim di pelabuhan asing, dan agama, teknologi, tanaman, serta penyakit ikut bepergian bersama barang. Ketiga, jaringan-jaringan itu dapat <b>dibandingkan</b>: apa yang mereka bawa, bagaimana, dan siapa yang diuntungkan.</p>
      <p>Sebagian besar yang diperdagangkan adalah <b>barang mewah</b>, ringan dan cukup berharga untuk membayar perjalanan panjang: kain sutra dan katun, porselen, rempah, logam mulia dan permata, serta budak. Hanya sedikit pedagang yang menempuh seluruh rute; barang berpindah dari tangan ke tangan, dari pasar ke pasar.</p>
      <p>Gambar ini adalah Afro-Eurasia dengan tiga jaringan di atasnya: ${red('red')} Jalur Sutra, ${blue('blue')} Samudra Hindia, abu-abu rute trans-Sahara. Kafilah dan kapal pergi dan pulang di sepanjang tiap jalur; muatan merah seekor unta menuju barat atau utara (sutra, emas), muatan birunya menuju timur atau selatan (perak, garam).</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>2.1</td><td>Jalur Sutra</td></tr>
        <tr><td>2.2</td><td>Kekaisaran Mongol dan terbentuknya dunia modern</td></tr>
        <tr><td>2.3</td><td>Pertukaran di Samudra Hindia</td></tr>
        <tr><td>2.4</td><td>Rute perdagangan trans-Sahara</td></tr>
        <tr><td>2.5</td><td>Konsekuensi budaya dari keterhubungan</td></tr>
        <tr><td>2.6</td><td>Konsekuensi lingkungan dari keterhubungan</td></tr>
        <tr><td>2.7</td><td>Perbandingan pertukaran ekonomi</td></tr>
      </table>
      <p>Unit 2 mencakup sekitar 8–10% ujian AP.</p>`,
    cam: { target: camAt('net', 65, 13), az: 0, el: 64, dist: 86 }, lit: 'ocean', look: { silk: 0, trav: 0 }, scene: 'net',
    fig: "Tiga jaringan, c. 1200–1450",
  },
  {
    kicker: '2.1', title: "Jalur Sutra", sub: "kafilah melintasi Asia Tengah",
    body: `
      <p class="lede">Jalur Sutra bukanlah satu jalan, melainkan jaringan rute kafilah yang menghubungkan Tiongkok, Asia Tengah, Persia, dan Laut Tengah. Setelah 1200 jalur ini membawa lebih banyak daripada sebelumnya, karena <b>praktik perdagangan dan teknologi transportasi membaik</b> dan karena <b>permintaan akan barang mewah</b> meningkat di seluruh Afro-Eurasia.</p>
      <p><b>Teknologi dan praktik.</b> <b>Karavanserai</b>, penginapan berdinding yang berjarak sekitar sehari perjalanan (${M.SERAI.km} km), memberi kafilah air, makanan, tempat berteduh, dan pasar. Unta Baktria, yang mampu mengangkut sekitar ${M.MONEY.camelKg} kg (perkiraan beragam), melintasi gurun dan celah pegunungan. Para pedagang memercayai <b>bentuk-bentuk kredit</b>: “uang terbang” Tiongkok, surat deposito sejak ${M.MONEY.flying}; <b>surat wesel</b> dan cek (sakk) pedagang Muslim, yang dibayar di kota lain; dan <b>rumah perbankan</b> Italia. <b>Ekonomi uang</b> menyebar: Tiongkok Song menerbitkan <b>uang kertas</b> pemerintah pertama (sejak ${M.MONEY.jiaozi}), dan Yuan Mongol menjadikan uang kertas mata uangnya sejak ${M.MONEY.yuanChao}.</p>
      <p><b>Barang.</b> Permintaan akan barang mewah menentukan perdagangan. <b>Perajin dan pedagang Tiongkok, Persia, dan India memperluas produksi tekstil dan porselen untuk diekspor</b>, dan produksi <b>besi dan baja</b> Tiongkok Song bertambah. Barang ringan yang berharga membayar perjalanan; barang besar tidak.</p>
      <table class="data">
        <tr><th>ke barat</th><th>ke timur</th></tr>
        <tr><td>${M.SILK_GOODS.west.join(', ')}</td><td>${M.SILK_GOODS.east.join(', ')}</td></tr>
      </table>
      <p><b>Dampak.</b> Perdagangan membuat <b>kota-kota dagang</b> kaya: oasis seperti <b>Kashgar</b>, tempat rute-rute di sekitar gurun Taklamakan bertemu, serta <b>Samarkand</b> dan Bukhara di Asia Tengah. Ketika bangsa Mongol menguasai seluruh rute, dari 1250-an hingga 1350-an, pedagang melintasinya dengan lebih aman daripada sebelum dan sesudahnya, dan Jalur Sutra mencapai puncaknya. Rute yang digambar dari Chang’an ke Konstantinopel sekitar ${n(M.SILK_KM)} km; hanya sedikit pedagang yang menempuh seluruhnya. Pedagang Italia dari Venesia dan Genoa menemui kafilah di Laut Hitam dan Levant.</p>
      <p>Gambar ini mengikuti kafilah: ${red('red')} muatan ke barat, ${blue('blue')} ke timur, melewati karavanserai dan kota-kota dagang.</p>`,
    cam: { target: camAt('net', 64, 24), az: 0, el: 66, dist: 52 }, lit: 'silk', look: { silk: 1, trav: 0 }, scene: 'silk',
    fig: "Jalur Sutra",
  },
  {
    kicker: '2.2', title: "Kekaisaran Mongol dan terbentuknya dunia modern", sub: "penaklukan, lalu keterhubungan",
    body: `
      <p class="lede">Pada ${MF.chinggis} seorang kepala suku Mongol, Temüjin, dinyatakan sebagai <b>Jenghis Khan (Chinggis)</b>. Dalam sekitar tujuh puluh tahun, pasukannya dan pasukan para penerusnya membangun kekaisaran darat bersambung terbesar dalam sejarah, sekitar ${MF.area}, dan menyatukan Tiongkok, Asia Tengah, Persia, dan Rus’ di bawah pemerintahan satu keluarga.</p>
      <p><b>Cara mereka menaklukkan.</b> Pemanah berkuda, masing-masing dengan beberapa ekor kuda, bergerak lebih cepat daripada lawan mana pun. Pasukan diatur dalam satuan 10, 100, 1,000, dan 10,000, dinaikkan pangkat berdasarkan prestasi, dan dibekali intelijen tentang musuh. Insinyur dari Tiongkok dan Persia membuat mesin pengepungan. Kota yang menyerah biasanya dibiarkan; kota yang melawan, seperti Merv, Nishapur, dan Baghdad, dihancurkan sebagai peringatan.</p>
      <table class="data">
        <tr><th>tahun</th><th>penaklukan</th></tr>
        <tr><td>1209–1227</td><td>kerajaan Tangut Xi Xia</td></tr>
        <tr><td>1211–1234</td><td>Jin di Tiongkok utara (Zhongdu, Beijing, jatuh 1215)</td></tr>
        <tr><td>1219–1221</td><td>Khwarazm di Asia Tengah (Bukhara dan Samarkand, ${ev("Samarkand")})</td></tr>
        <tr><td>1236–1241</td><td>stepa dan Rus’ (Kiev, ${ev("Kiev")}); serbuan ke Polandia dan Hungaria (${MF.legnica})</td></tr>
        <tr><td>${ev("Baghdad")}</td><td>Baghdad dijarah oleh Hülegü: kekhalifahan Abbasiyah berakhir</td></tr>
        <tr><td>1268–${MF.song}</td><td>Song Selatan, oleh Kubilai Khan</td></tr>
      </table>
      <p><b>Batasnya.</b> Mamluk dari Mesir mengalahkan bangsa Mongol di <b>Ain Jalut</b> (${ev("Ain Jalut")}); serangan ke Jepang (1274 dan 1281) dihancurkan badai dan perlawanan; Đại Việt dan Kesultanan Delhi menahan mereka. Setelah ${M.MON.split}, perang suksesi memecah kekaisaran menjadi empat <b>khanat</b>:</p>
      <table class="data">
        <tr><th>khanat</th><th>memerintah</th><th>berakhir</th></tr>
        ${M.KHANATES.map(k => `<tr><td>${k.name}</td><td>${k.ruled}</td><td>${k.end}</td></tr>`).join('')}
      </table>
      <p><b>Terbentuknya dunia modern.</b> Pemerintahan Mongol (<b>Pax Mongolica</b>) melindungi pedagang, meminjamkan modal kepada mereka, dan menjalankan <b>yam</b>, pos estafet dengan kuda segar untuk para pembawa pesan; tanda logam, <b>paiza</b>, memberi jaminan perjalanan aman. Bangsa Mongol memindahkan perajin, cendekiawan, dan pejabat dari satu ujung kekaisaran ke ujung lain, dan <b>alih teknologi dan budaya</b> pun terjadi: bangsa Mongol menulis bahasanya dengan <b>aksara Uighur</b>; Hülegü mendirikan observatorium di Maragha (${MF.maragha}) tempat astronom Persia dan Tiongkok bekerja; pengetahuan medis Yunani dan Islam sampai ke Eropa barat; sistem bilangan, angka Hindu–Arab dengan nol, menyebar ke Eropa. Para penguasa menganut agama setempat: para Ilkhan menjadi Muslim (Ghazan, ${MF.ghazan}), Yuan mengutamakan Buddhisme Tibet.</p>
      <p><b>Biayanya</b> sangat besar: jutaan orang tewas, bangunan irigasi di Persia dan Irak hancur. Dan rute yang membawa sutra juga membawa wabah (2.6). Ilkhanat bubar setelah 1335, dan Ming mengusir Yuan dari Tiongkok pada ${MF.ming}.</p>
      <p>Gambar ini berjalan dari ${M.MON.y0} sampai ${M.MON.y1}: kekuasaan Mongol (${red('red')}) menyebar kampanye demi kampanye, lalu berdiri pada empat ketinggian, satu untuk tiap khanat; ${blue('blue')} negara-negara yang menahan bangsa Mongol.</p>`,
    cam: { target: camAt('mon', 80, 36), az: 0, el: 62, dist: 74 }, lit: 'mongols', look: { plague: 0 }, scene: 'mon',
    fig: "Kekaisaran Mongol, 1206–1294",
  },
  {
    kicker: '2.3', title: "Pertukaran di Samudra Hindia", sub: "menunggang angin muson",
    body: `
      <p class="lede">Samudra Hindia adalah jaringan terbesar dari semuanya. Para pelautnya mengenal <b>muson</b>: dari sekitar Juni sampai September angin bertiup dari barat daya, dari sekitar Desember sampai Maret dari timur laut. Sebuah kapal dapat berlayar ke India atau Tiongkok dengan satu muson dan pulang dengan muson berikutnya.</p>
      <p><b>Teknologi.</b> <b>Kompas magnetik</b>, dipakai untuk navigasi di Tiongkok Song sejak awal 1100-an; <b>astrolab</b>, disempurnakan oleh cendekiawan Muslim, untuk menentukan lintang; <b>dhow</b> Arab dengan layar segitiga dan papan yang dijahit; dan <b>jung</b> Tiongkok, kapal besar dengan beberapa tiang, kemudi buritan, dan ruang kedap air, yang dapat mengangkut muatan curah selain barang mewah.</p>
      <table class="data">
        <tr><th>dari</th><th>barang</th></tr>
        <tr><td>Afrika Timur</td><td>emas (dari Great Zimbabwe), gading, budak, kayu</td></tr>
        <tr><td>Arab, Persia</td><td>kuda, kemenyan, mutiara</td></tr>
        <tr><td>India</td><td>tekstil katun (Gujarat), lada (Malabar), permata</td></tr>
        <tr><td>Asia Tenggara</td><td>cengkeh, pala, dan rempah lain; timah</td></tr>
        <tr><td>Tiongkok</td><td>porselen, sutra, barang besi</td></tr>
      </table>
      <p><b>Komunitas diaspora.</b> Karena pedagang menunggu berbulan-bulan sampai angin berbalik, banyak yang menetap di rantau dan menikah dengan penduduk setempat: <b>pedagang Arab dan Persia di pelabuhan Afrika Timur</b>, <b>pedagang Tionghoa di Asia Tenggara</b>, pedagang Muslim di Quanzhou dan Calicut, orang Gujarat di Malaka, pedagang Yahudi dari Kairo hingga India. Mereka membawa agama dan adat mereka; Islam menyebar di sepanjang pesisir dengan cara ini.</p>
      <p><b>Negara yang tumbuh bersama perdagangan.</b> <b>Negara-kota Swahili</b> di pesisir Afrika Timur, Kilwa, Mombasa, Malindi, dan Mogadishu, menjadi kaya dengan mengekspor emas dan gading; bahasa mereka, Swahili, adalah bahasa Bantu dengan banyak kata Arab, dan para penguasanya Muslim. Di pedalaman, <b>Great Zimbabwe</b> (${M.STATES.zimbabwe}), kota bertembok batu yang mungkin berpenduduk ${M.STATES.zimPop} orang, mengirim emasnya ke pesisir. <b>Gujarat</b> menjual kain katun ke seberang samudra. <b>Kesultanan Malaka</b>, didirikan sekitar ${M.STATES.malacca}, menguasai selat antara Samudra Hindia dan Laut Tiongkok Selatan dan menjadi kaya dengan memungut pajak dari kapal yang lewat.</p>
      <p><b>Zheng He.</b> Kaisar Ming Yongle mengirim laksamana Zheng He, seorang kasim Muslim, dalam ${Z.voyages} pelayaran (${Z.y0}–${Z.y1}) ke Asia Tenggara, India, Teluk Persia, dan Afrika Timur. Armada pertama memiliki, menurut sejarah resmi, ${Z.ships} “kapal pusaka” besar dan sekitar ${n(Z.men)} orang. Pelayaran itu memamerkan kekuatan Ming dan memasukkan negara-negara ke dalam <b>sistem upeti</b> Tiongkok; tidak ada koloni yang didirikan. Setelah ${Z.y1} Ming, yang menghadapi bangsa Mongol di perbatasan utara dan mahalnya biaya, menghentikannya.</p>
      <p>Gambar ini berjalan sepanjang satu tahun: panah-panah muson berputar, kapal dagang (${red('red')}) berlayar ke timur laut dengan muson musim panas dan pulang dengan muson musim dingin; ${blue('blue')} armada Zheng He; abu-abu negara-negara yang tumbuh bersama perdagangan.</p>`,
    cam: { target: camAt('ind', 76, 4), az: 0, el: 62, dist: 64 }, lit: 'lanes', look: {}, scene: 'ind',
    fig: "Samudra Hindia sepanjang tahun",
  },
  {
    kicker: '2.4', title: "Rute perdagangan trans-Sahara", sub: "emas ke utara, garam ke selatan",
    body: `
      <p class="lede">Kafilah unta melintasi Sahara antara kota-kota Afrika Utara dan Sahel, padang rumput di tepi selatannya. Perdagangan ini membuat kerajaan-kerajaan Afrika Barat kaya, terutama <b>Kekaisaran Mali</b>.</p>
      <p><b>Teknologi.</b> <b>Unta</b>, yang tahan berhari-hari tanpa air, dan <b>pelana unta</b>, yang memungkinkan penunggang membawa beban berat dan bertempur dari atas punggungnya, membuat penyeberangan itu mungkin. Para pedagang bepergian dalam <b>kafilah</b>, sering kali ratusan unta, dipandu nomaden Berber dari oasis ke oasis.</p>
      <table class="data">
        <tr><th>ke utara melintasi Sahara</th><th>ke selatan melintasi Sahara</th></tr>
        <tr><td>${M.TRADE.north.join(', ')}</td><td>${M.TRADE.south.join(', ')}</td></tr>
      </table>
      <p>Afrika Barat punya emas, dari ladang Bambuk dan Bure, tetapi sedikit garam, yang dibutuhkan orang di iklim panas; gurun punya garam, ditambang berupa lempengan di <b>Taghaza</b>. Afrika Utara dan Eropa menginginkan emas untuk koin.</p>
      <p><b>Tumbuhnya Mali.</b> <b>Sundiata Keita</b> mengalahkan bangsa Sosso di Kirina (c. ${M.MALI.kirina}) dan mendirikan Mali. Para penguasanya (mansa) menguasai ladang emas dan kota dagang di Niger, Timbuktu, Djenné dan, sejak sekitar 1325, Gao, serta memungut pajak atas emas, garam, dan tembaga yang lewat. Para mansa beragama Islam, yang mengikat mereka dengan pedagang dan cendekiawan Afrika Utara; sebagian besar rakyat mereka mempertahankan kepercayaan lama.</p>
      <p><b>Mansa Musa</b> (memerintah ${M.MUSA.reign}; tahunnya beragam) menunaikan <b>haji</b> ke Mekah pada ${M.MUSA.hajj}–${M.MUSA.back} dengan kafilah raksasa. Di Kairo ia memberikan dan membelanjakan begitu banyak emas sehingga, tulis cendekiawan Arab al-Umari sekitar dua belas tahun kemudian, nilainya di sana belum pulih. Ia pulang membawa cendekiawan dan seorang arsitek; Masjid Djinguereber di Timbuktu berasal dari ${M.MUSA.mosque}, dan kota itu menjadi pusat ilmu Islam. Sebuah peta Eropa, Atlas Katalan (1375), menggambarkannya memegang bongkahan emas. Ibn Battuta mengunjungi Mali pada ${M.IBN_MALI.y}–${M.IBN_MALI.back}. Pada 1400-an Mali melemah, dan Songhai, yang berpusat di Gao, menggantikannya.</p>
      <p>Gambar ini berjalan mulai ${M.SAH.y0}: Mali (${red('red')}) menyebar dari Niani; kafilah membawa emas ke utara (${red('red')} muatan) dan garam ke selatan (${blue('blue')}); rute Mansa Musa ke Mekah tergambar saat tahun mencapai ${M.MUSA.hajj} (rute pastinya tidak diketahui).</p>`,
    cam: { target: camAt('sah', 10, 21), az: 0, el: 64, dist: 52 }, lit: 'caravans', look: {}, scene: 'sah',
    fig: "Melintasi Sahara",
  },
  {
    kicker: '2.5', title: "Konsekuensi budaya dari keterhubungan", sub: "agama, gagasan, dan pengembara",
    body: `
      <p class="lede">Bukan hanya barang yang berpindah. Pedagang, peziarah, misionaris, dan cendekiawan membawa <b>agama, teknologi, tradisi sastra dan seni</b> di rute yang sama, dan beberapa <b>kota</b> tumbuh kaya dan besar sebagai tempat pertemuan.</p>
      <p><b>Agama.</b> <b>Buddhisme</b> terus membentuk Asia Timur: Zen (Chan) berakar di Jepang sejak 1190-an. <b>Hindu dan Buddha</b> membentuk Asia Tenggara, tempat Angkor Wat dibangun sebagai candi Hindu pada 1100-an dan kemudian menjadi Buddha. <b>Islam</b> menyebar ke Afrika sub-Sahara (Mali, pesisir Swahili) dan Asia Tenggara (Sumatra pada 1290-an, Malaka pada 1400-an), dibawa oleh pedagang dan guru sufi lebih daripada oleh penaklukan.</p>
      <p><b>Sains dan teknologi.</b> Cendekiawan Muslim membangun di atas <b>matematika Yunani dan India</b>, termasuk angka India dan nol. <b>Sains dan filsafat Yunani kembali ke Eropa barat</b> melalui al-Andalus (Spanyol) yang Muslim, tempat naskah diterjemahkan ke bahasa Latin, seperti di Toledo. <b>Kertas, percetakan, dan mesiu</b> menyebar dari Asia Timur ke dunia Islam dan Eropa: resep mesiu muncul di Eropa pada 1267 dan gambar meriam pada 1326.</p>
      <p><b>Seni.</b> Di bawah bangsa Mongol, pelukis Persia mengambil gaya Tiongkok; pembuat tembikar Tiongkok di Jingdezhen melukis porselen dengan biru kobalt dari Persia, biru-putih yang kemudian dikirim kembali ke dunia Islam.</p>
      <table class="data">
        <tr><th>pengembara</th><th>perjalanan</th><th>peninggalan</th></tr>
        ${M.TRAV.map(t => `<tr><td>${t.who}, sejak ${t.from}</td><td>${t.years}</td><td>${t.book}</td></tr>`).join('')}
      </table>
      <p><b>Para pengembara</b> menunjukkan betapa terhubungnya dunia. <b>Ibn Battuta</b>, hakim Muslim dari Tangier, mengembara ${M.TRAV[0].km} melalui Dar al-Islam, dari Mali sampai Tiongkok, bekerja sebagai hakim di Delhi dan Maladewa: di mana-mana ia menemukan komunitas Muslim, hukum Islam, dan bahasa Arab. <b>Marco Polo</b>, orang Venesia, mengabdi kepada Kubilai Khan selama sekitar tujuh belas tahun; bukunya membuat orang Eropa penasaran akan kekayaan Asia (sebagian sejarawan meragukan beberapa bagiannya). <b>Margery Kempe</b>, mistikus Kristen Inggris, berziarah ke Yerusalem, Roma, dan Santiago de Compostela; bukunya sering disebut autobiografi pertama dalam bahasa Inggris.</p>
      <p>Gambar ini menggambarkan ketiga perjalanan secara bergantian: ${red('red')} Ibn Battuta, ${blue('blue')} Marco Polo, abu-abu Margery Kempe.</p>`,
    cam: { target: camAt('net', 64, 15), az: 0, el: 64, dist: 86 }, lit: 'ibn', look: { silk: 0, trav: 1 }, scene: 'trav',
    fig: "Tiga pengembara",
  },
  {
    kicker: '2.6', title: "Konsekuensi lingkungan dari keterhubungan", sub: "tanaman dan Wabah Hitam",
    body: `
      <p class="lede">Di sepanjang rute perdagangan bergerak <b>tanaman</b>, yang memungkinkan petani memberi makan lebih banyak orang, dan <b>patogen</b>, yang membunuh mereka. Keduanya mengubah ukuran seluruh populasi.</p>
      <p><b>Tanaman.</b> <b>Padi Champa</b>, dari Champa di wilayah Vietnam sekarang, cepat matang dan tahan kekeringan; kaisar Song ${M.CHAMPA.emperor} menyebarkan benihnya ke lembah Yangtze pada ${M.CHAMPA.y}. Dengan dua kali panen setahun di selatan, penduduk Tiongkok melampaui ${M.CHAMPA.chinaPop} (perkiraan beragam). <b>Pisang</b>, dari Asia Tenggara, telah menyeberangi Samudra Hindia ke Afrika Timur dan menyebar ke pedalaman, tempat ia memberi makan penduduk petani yang bertambah. <b>Jeruk</b>, jeruk asam, lemon, dan limau, dibawa ke barat oleh petani dan pedagang Muslim ke Sisilia dan al-Andalus, bagian dari penyebaran tanaman dan irigasi yang lebih luas di dunia Islam.</p>
      <p><b>Wabah Hitam.</b> Pes bubonik disebabkan oleh bakteri yang dibawa kutu pada hewan pengerat; di paru-paru, ia menular dari orang ke orang. DNA dari kuburan dekat Danau Issyk-Kul, di Kirgistan sekarang, bertarikh 1338–1339, menunjuk asal di Asia Tengah. Wabah bergerak ke barat melalui rute dagang Mongol sampai Gerombolan Emas, dan pada ${M.PLAGUE.caffa} tiba di Caffa, pelabuhan Genoa di Krimea. Kapal Genoa membawanya ke Konstantinopel, Sisilia, dan Mesir pada ${M.PLAGUE.messina}; pada 1353 ia telah melintasi Eropa sampai Moskow.</p>
      <table class="data">
        <tr><th>wilayah</th><th>tiba</th></tr>
        ${M.SPREAD.filter((_, i) => [0, 2, 3, 4, 5, 10, 13, 14].includes(i)).map(s => `<tr><td>${s.name}</td><td>${Math.floor(s.d0)}</td></tr>`).join('')}
      </table>
      <p><b>Korbannya.</b> Eropa kehilangan ${M.PLAGUE.europe} penduduknya antara 1347 dan 1351; Mesir dan Suriah mungkin ${M.PLAGUE.egypt} (perkiraan beragam). Wabah kembali setiap beberapa dekade. <b>Dampaknya:</b> dengan pekerja yang berkurang, upah naik dan petani menuntut lebih banyak, seperti dalam Jacquerie Prancis (1358) dan Pemberontakan Petani Inggris (1381); perbudakan tanah melemah di Eropa barat; orang Yahudi disalahkan dan dibantai di banyak kota; perdagangan merosot, dan khanat Mongol yang melemah terpecah-pecah.</p>
      <p>Gambar ini berjalan dari ${M.PLAGUE.y0} sampai ${M.PLAGUE.y1}: wabah (${red('red')}) menyebar wilayah demi wilayah, bertarikh saat tiba; ${blue('blue')} rute penyebaran padi Champa, pisang, dan jeruk.</p>`,
    cam: { target: camAt('mon', 62, 26), az: 0, el: 64, dist: 80 }, lit: 'plague', look: { plague: 1 }, scene: 'plague',
    fig: "Wabah Hitam, 1338–1353",
  },
  {
    kicker: '2.7', title: "Perbandingan pertukaran ekonomi", sub: "tiga jaringan berdampingan",
    body: `
      <p class="lede">Membandingkan berarti menyebutkan persamaan dan perbedaan lalu menjelaskannya. Ketiga jaringan 1200–1450 serupa dalam hal apa yang menggerakkannya dan berbeda dalam cara kerjanya.</p>
      <table class="data">
        <tr><th></th><th>Jalur Sutra</th><th>Samudra Hindia</th><th>trans-Sahara</th></tr>
        ${M.COMPARE.map(r => `<tr><td>${r.row}</td><td>${r.silk}</td><td>${r.ocean}</td><td>${r.sahara}</td></tr>`).join('')}
      </table>
      <p><b>Persamaan.</b> Ketiganya tumbuh karena <b>teknologi baru yang disesuaikan dengan lingkungannya</b> (pelana unta, karavanserai, kompas, dan muson) serta <b>praktik perdagangan baru</b> seperti kredit. Ketiganya membawa terutama <b>barang mewah</b> untuk kaum elite. Pedagang, bukan pemerintah, yang melakukan sebagian besar perdagangan, tetapi <b>negara menjadi kaya dengan melindungi dan memajaki perdagangan itu</b>: Mongol, Mali, Malaka, kota-kota Swahili. Ketiganya menyebarkan <b>Islam</b>, yang memberi pedagang hukum, bahasa, dan kepercayaan bersama dari Afrika Barat sampai Asia Tenggara, dan ketiganya membawa tanaman dan penyakit.</p>
      <p><b>Perbedaan.</b> <b>Volume:</b> satu kapal mengangkut jauh lebih banyak daripada satu kafilah, sehingga Samudra Hindia juga memindahkan barang curah (kain, kayu, beras) dan menjadi jaringan terbesar. <b>Ketergantungan pada kekaisaran:</b> Jalur Sutra berkembang di bawah satu kekuatan, Mongol, dan merosot ketika khanat-khanat terpecah dan wabah menyerang; tidak ada satu kekaisaran pun yang menguasai Samudra Hindia (pelayaran Zheng He adalah pengecualian singkat); perdagangan trans-Sahara terkait erat dengan satu negara, Mali, yang penguasanya memajaki emas dan garamnya. <b>Lingkungan:</b> stepa dan gurun dengan unta, laut terbuka dengan angin.</p>
      <p><b>Kesinambungan dan perubahan.</b> Sepanjang periode ini volume perdagangan dan jangkauan jaringan bertambah, dibawa oleh rute lama dan praktik baru. Setelah 1450 Utsmaniyah menduduki jalur darat, dan pada 1498 armada Portugis mencapai India dengan mengitari Afrika: Unit 4 dimulai di sana.</p>
      <p>Gambar ini adalah periode itu pada satu jalur: peristiwa muncul saat tahun mencapainya, peristiwa Mongol dan Jalur Sutra (${red('red')}) di atasnya, Samudra Hindia (${blue('blue')}), Sahara (abu-abu) dan perjalanan, wabah, serta gagasan (hitam) di bawahnya; batang-batangnya adalah Pax Mongolica, Mali, Wabah Hitam, dan pelayaran Zheng He.</p>`,
    cam: { target: [ST.time - 1.6, 1.2, 0], az: 0, el: 12, dist: 68 }, lit: 'timeline', look: {}, scene: 'time',
    fig: "Periode dalam satu strip",
  },
];

const cap = s => s[0].toUpperCase() + s.slice(1);
const mon = s => { const y = M.monYear(s.c), r = M.monNow(y); return [['year', `${Math.round(y)}`], ['latest', r ? r.name : '—']]; };
const trav = t => s => { const i = M.TRAV.indexOf(t), st = M.stopAt(t, M.travU(s.c, i)); return [['years', t.years], ['now', `${st[3]}, ${st[2]}`], ['distance', t.km || '—']]; };

export const PLATES = {
  silk: { text: `Jalur Sutra: rute kafilah dari Chang’an melintasi Asia Tengah ke Persia, Konstantinopel, dan Laut Hitam, dengan Venesia dan Genoa di ujung jauhnya. Sekitar ${n(M.SILK_KM)} km dari Chang’an ke Konstantinopel pada rute yang digambar.`, facts: s => [['westward', M.SILK_GOODS.west.join(', ')], ['eastward', M.SILK_GOODS.east.join(', ')], ["kafilah berangkat", `${Math.round(M.tripU(s.c, 0) * 100)}% dari jalan`]] },
  ocean: { text: "Samudra Hindia: jalur laut dari Afrika Timur dan Arab ke India, Malaka, dan Tiongkok, dilayari dengan angin muson. Jaringan terbesar dari ketiganya.", facts: () => [['ships', "dhow dan jung"], ['winds', "angin muson"], ['ports', "Kilwa, Aden, Hormuz, Calicut, Malaka, Quanzhou"]] },
  sahara: { text: "Rute trans-Sahara: kafilah unta antara Afrika Utara dan Sahel, emas ke utara dan garam ke selatan.", facts: () => [['north', M.TRADE.north.join(', ')], ['south', M.TRADE.south.join(', ')]] },
  serai: { text: `Karavanserai: penginapan berdinding dengan halaman untuk hewan dan kamar-kamar di sekelilingnya, berjarak sekitar sehari perjalanan (${M.SERAI.km} km), sering dibangun penguasa untuk menarik perdagangan.`, facts: () => [['gave', "air, makanan, tempat berteduh, pasar"], ['spacing', `sekitar ${M.SERAI.km} km`]] },
  cities: { text: "Kota dagang Jalur Sutra: oasis dan ibu kota tempat kafilah beristirahat, berdagang, dan berganti tangan.", facts: () => M.CITIES.slice(0, 6).map(c => [c.name, c.what]) },
  ...Object.fromEntries(M.TRAV.map(t => [t.key, { text: `${t.who}, ${t.years}, sejak ${t.from}. Meninggalkan ${t.book}. Rute yang digambar disederhanakan.`, facts: trav(t) }])),
  mongols: { text: `Kekaisaran Mongol, ditaklukkan wilayah demi wilayah sejak ${MF.chinggis}; setelah ${M.MON.split} terbagi menjadi empat khanat, digambar pada empat ketinggian. Wilayah dan tanggal hanya perkiraan: skema penguasaan, bukan peta survei.`, facts: s => [...mon(s), ["luas pada puncaknya", MF.area]] },
  armies: { text: "Pasukan Mongol: pemanah berkuda dalam satuan 10, 100, 1,000, dan 10,000, dengan insinyur pengepungan Tiongkok dan Persia. Tiap pasukan berdiri di tempat kampanye dilancarkan, selama kampanye berlangsung.", facts: s => { const y = M.monYear(s.c), a = M.MONGOL.filter(r => r.d0 <= y && y <= r.d1 + 1).map(r => r.name); return [['year', `${Math.round(y)}`], ['campaigns', a.length ? a.join('; ') : '—']]; } },
  resist: { text: "Negara yang menahan bangsa Mongol: Mamluk di Ain Jalut, Jepang, Đại Việt, dan Kesultanan Delhi.", facts: () => M.RESIST.map(r => [cap(r.name.replace(/^the /, '')), r.what]) },
  mplaces: { text: "Titik balik penaklukan, masing-masing muncul pada tahunnya: kemenangan Mongol merah, kekalahan Mongol biru.", facts: s => { const y = M.monYear(s.c), p = M.MPLACES.filter(q => q.y <= y).pop(); return [['year', `${Math.round(y)}`], ['latest', p ? `${p.name}: ${p.text}` : '—']]; } },
  plague: { text: `Wabah Hitam, wilayah demi wilayah dari Asia Tengah (${M.SPREAD[0].d0}) hingga Rus’ (1353). Tanggalnya adalah saat wabah tiba; penyebaran di dalam tiap wilayah hanya skema.`, facts: s => { const y = M.plagueYear(s.c), r = M.spreadNow(y); return [['year', `${Math.round(y)}`], ['reached', r ? r.name : '—'], ["Eropa kehilangan", M.PLAGUE.europe]]; } },
  ...Object.fromEntries(M.CROPS.map(c => [c.key, { text: `${cap(c.name)}: ${c.what}.`, facts: () => c.y ? [["menyebar di Tiongkok", `from ${c.y}`]] : [] }])),
  lanes: { text: "Kapal dagang, berlayar ke timur laut dengan muson barat daya dan pulang dengan muson timur laut: dhow di barat India, jung di timurnya. Tiap jalur adalah satu etape dari perdagangan yang lebih panjang.", facts: s => [['month', M.MONTHS[Math.floor(M.month(s.c))]], ['wind', M.windText(s.c)]] },
  monsoon: { text: "Angin muson: dari barat daya sekitar Juni sampai September, dari timur laut sekitar Desember sampai Maret. Para pelaut menentukan waktu pelayaran dengannya.", facts: s => [['month', M.MONTHS[Math.floor(M.month(s.c))]], ['wind', M.wind(s.c) > 0.35 ? "dari barat daya" : M.wind(s.c) < -0.35 ? "dari timur laut" : 'turning']] },
  zheng: { text: `${Z.voyages} pelayaran Zheng He, ${Z.y0}–${Z.y1}: armada Ming ke Asia Tenggara, India, Hormuz, dan Afrika Timur, untuk memamerkan kekuatan Ming dan mengumpulkan upeti. Rute disederhanakan.`, facts: () => [["armada pertama", `${Z.ships} kapal pusaka, sekitar ${n(Z.men)} orang (sejarah Ming)`], ['ended', `${Z.y1}`]] },
  ports: { text: "Kota pelabuhan Samudra Hindia, masing-masing dengan permukiman pedagang asingnya.", facts: () => M.PORTS.slice(0, 6).map(p => [p.name, p.what]) },
  swahili: { text: "Negara-kota Swahili: kota dagang Muslim yang merdeka di pesisir Afrika Timur, berbahasa Swahili, bahasa Bantu dengan kata serapan Arab.", facts: () => [['exports', "emas, gading, kayu, budak"], ['towns', "Kilwa, Mombasa, Malindi, Mogadishu"]] },
  gujarat: { text: "Gujarat, di pantai barat India: kain katun para penenunnya dijual ke seluruh samudra, dan pedagangnya menetap di Malaka dan Afrika Timur.", facts: () => [['port', "Cambay"], ["kesultanan sejak", `${M.STATES.gujarat}`]] },
  malacca: { text: "Kesultanan Malaka, di selat antara Samudra Hindia dan Laut Tiongkok Selatan: menjadi kaya dengan memajaki kapal yang lewat, dan para penguasanya menjadi Muslim.", facts: () => [['founded', `about ${M.STATES.malacca}`], ["direbut Portugal", '1511']] },
  mali: { text: `Kekaisaran Mali: didirikan oleh Sundiata Keita setelah Kirina (c. ${M.MALI.kirina}); pada puncaknya sekitar 1350 membentang dari Atlantik hingga melampaui tikungan Niger. Luas perkiraan.`, facts: s => [['year', `${Math.round(M.sahYear(s.c))}`], ['capital', "Niani (lokasinya diperdebatkan)"], ['wealth', "emas, dan pajak perdagangan"]] },
  caravans: { text: "Kafilah unta di rute utama trans-Sahara: emas menuju utara (muatan merah), garam menuju selatan (biru).", facts: () => [['north', M.TRADE.north.join(', ')], ['south', M.TRADE.south.join(', ')], ["dimungkinkan oleh", "unta dan pelana unta"]] },
  musa: { text: `Haji Mansa Musa, ${M.MUSA.hajj}–${M.MUSA.back}: dari Mali melalui Kairo ke Mekah. Pengeluaran emasnya menurunkan nilainya di Kairo selama bertahun-tahun. Rutenya perkiraan.`, facts: () => [['reigned', M.MUSA.reign], ["Masjid Djinguereber", `${M.MUSA.mosque}`]] },
  gold: { text: "Ladang emas Bambuk dan Bure, di hulu sungai Senegal dan Niger: sumber emas yang melintasi Sahara.", facts: () => [['went', "utara, ke Afrika Utara dan Eropa"]] },
  salt: { text: "Tambang garam Taghaza, di gurun: garam dipotong berupa lempengan dan dibawa ke selatan, tempat garam langka.", facts: () => [['went', "selatan, ke Sahel"]] },
  stowns: { text: "Kota-kota di ujung penyeberangan, tempat kafilah memuat dan membongkar muatan.", facts: () => M.STOWNS.slice(0, 5).map(t => [t.name, t.what]) },
  timeline: { text: "Periode itu pada satu jalur, 1200–1450. Pin: Mongol dan Jalur Sutra merah, Samudra Hindia biru, Sahara abu-abu, perjalanan, wabah, dan gagasan hitam.", facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.round(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};

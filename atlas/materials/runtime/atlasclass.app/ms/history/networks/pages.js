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
    kicker: "Unit 2", title: "Rangkaian pertukaran", sub: "c. 1200–1450",
    body: `
      <p class="lede">Antara kira-kira ${M.PERIOD.from} dan ${M.PERIOD.to}, tiga rangkaian besar membawa lebih banyak barang, orang dan idea lebih jauh daripada sebelumnya: <b>Jalan Sutera</b> di darat merentas Asia Tengah, laluan laut <b>Lautan Hindi</b>, dan laluan kafilah merentas <b>Sahara</b>. Selama seabad, Empayar Mongol menyatukan sebahagian besar Eurasia di bawah satu pemerintahan.</p>
      <p>Unit ini mempunyai tiga idea besar. Pertama, <b>teknologi pengangkutan dan amalan perdagangan yang lebih baik</b> (karavansarai, kredit dan wang kertas, kompas dan kapal yang lebih besar, pelana unta) meningkatkan jumlah perdagangan dan meluaskan jangkauannya, dan <b>perluasan empayar</b>, terutamanya Mongol, menjadikannya lebih selamat. Kedua, perdagangan mempunyai <b>akibat</b>: negara menjadi kaya daripadanya, pedagang menetap di pelabuhan asing, dan agama, teknologi, tanaman serta penyakit turut bergerak bersama barang. Ketiga, rangkaian ini boleh <b>dibandingkan</b>: apa yang dibawa, bagaimana, dan siapa yang beruntung.</p>
      <p>Kebanyakan yang diniagakan ialah <b>barang mewah</b>, ringan dan cukup bernilai untuk menampung perjalanan jauh: kain sutera dan kapas, porselin, rempah, logam dan permata berharga, serta hamba abdi. Hanya sedikit pedagang yang menempuh seluruh laluan; barang berpindah dari tangan ke tangan, dari pasar ke pasar.</p>
      <p>Rajah ini ialah Afro-Eurasia dengan tiga rangkaian di atasnya: ${red('red')} Jalan Sutera, ${blue('blue')} Lautan Hindi, kelabu laluan merentas Sahara. Kafilah dan kapal pergi dan balik di sepanjang setiap satu; muatan merah seekor unta menuju ke barat atau utara (sutera, emas), muatan birunya ke timur atau selatan (perak, garam).</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>2.1</td><td>Jalan Sutera</td></tr>
        <tr><td>2.2</td><td>Empayar Mongol dan pembentukan dunia moden</td></tr>
        <tr><td>2.3</td><td>Pertukaran di Lautan Hindi</td></tr>
        <tr><td>2.4</td><td>Laluan perdagangan merentas Sahara</td></tr>
        <tr><td>2.5</td><td>Akibat budaya daripada hubungan</td></tr>
        <tr><td>2.6</td><td>Akibat alam sekitar daripada hubungan</td></tr>
        <tr><td>2.7</td><td>Perbandingan pertukaran ekonomi</td></tr>
      </table>
      <p>Unit 2 merangkumi kira-kira 8–10% daripada peperiksaan AP.</p>`,
    cam: { target: camAt('net', 65, 13), az: 0, el: 64, dist: 86 }, lit: 'ocean', look: { silk: 0, trav: 0 }, scene: 'net',
    fig: "Tiga rangkaian, c. 1200–1450",
  },
  {
    kicker: '2.1', title: "Jalan Sutera", sub: "kafilah merentas Asia Tengah",
    body: `
      <p class="lede">Jalan Sutera bukan satu jalan tetapi jaringan laluan kafilah yang menghubungkan China, Asia Tengah, Parsi dan Mediterranean. Selepas 1200, ia membawa lebih banyak daripada sebelumnya, kerana <b>amalan perdagangan dan teknologi pengangkutan bertambah baik</b> dan kerana <b>permintaan terhadap barang mewah</b> meningkat di seluruh Afro-Eurasia.</p>
      <p><b>Teknologi dan amalan.</b> <b>Karavansarai</b>, rumah penginapan berdinding yang jaraknya kira-kira sehari perjalanan (${M.SERAI.km} km), memberi kafilah air, makanan, tempat berteduh dan pasar. Unta Bactria, yang membawa kira-kira ${M.MONEY.camelKg} kg (anggaran berbeza-beza), merentas gurun dan lintasan gunung. Pedagang mempercayai <b>bentuk kredit</b>: “wang terbang” China, sijil deposit dari ${M.MONEY.flying}; <b>bil pertukaran</b> dan cek (sakk) pedagang Islam, yang dibayar di bandar lain; dan <b>rumah perbankan</b> Itali. <b>Ekonomi wang</b> berkembang: China Song mengeluarkan <b>wang kertas</b> kerajaan yang pertama (dari ${M.MONEY.jiaozi}), dan Yuan Mongol menjadikan wang kertas mata wangnya dari ${M.MONEY.yuanChao}.</p>
      <p><b>Barang.</b> Permintaan terhadap barang mewah menentukan perdagangan. <b>Tukang dan pedagang China, Parsi dan India meningkatkan pengeluaran tekstil dan porselin untuk dieksport</b>, dan pengeluaran <b>besi dan keluli</b> China Song bertambah. Barang ringan yang bernilai menampung kos perjalanan; barang yang besar tidak.</p>
      <table class="data">
        <tr><th>ke barat</th><th>ke timur</th></tr>
        <tr><td>${M.SILK_GOODS.west.join(', ')}</td><td>${M.SILK_GOODS.east.join(', ')}</td></tr>
      </table>
      <p><b>Kesan.</b> Perdagangan menjadikan <b>bandar perdagangan</b> kaya: oasis seperti <b>Kashgar</b>, tempat laluan mengelilingi gurun Taklamakan bertemu, serta <b>Samarkand</b> dan Bukhara di Asia Tengah. Apabila orang Mongol memerintah seluruh laluan, dari 1250-an hingga 1350-an, pedagang merentasinya dengan lebih selamat berbanding sebelum dan selepasnya, dan Jalan Sutera mencapai kemuncak. Laluan yang dilukis dari Chang’an ke Constantinople sepanjang kira-kira ${n(M.SILK_KM)} km; sedikit pedagang yang menempuh seluruhnya. Pedagang Itali dari Venice dan Genoa bertemu kafilah di Laut Hitam dan Levant.</p>
      <p>Rajah ini mengikuti kafilah: ${red('red')} muatan ke barat, ${blue('blue')} ke timur, melepasi karavansarai dan bandar perdagangan.</p>`,
    cam: { target: camAt('net', 64, 24), az: 0, el: 66, dist: 52 }, lit: 'silk', look: { silk: 1, trav: 0 }, scene: 'silk',
    fig: "Jalan Sutera",
  },
  {
    kicker: '2.2', title: "Empayar Mongol dan pembentukan dunia moden", sub: "penaklukan, kemudian hubungan",
    body: `
      <p class="lede">Pada ${MF.chinggis}, seorang ketua Mongol, Temüjin, diisytiharkan <b>Genghis Khan</b>. Dalam kira-kira tujuh puluh tahun, tenteranya dan tentera pewarisnya membina empayar daratan berterusan yang terbesar dalam sejarah, kira-kira ${MF.area}, dan menyatukan China, Asia Tengah, Parsi dan Rus’ di bawah pemerintahan satu keluarga.</p>
      <p><b>Cara mereka menakluk.</b> Pemanah berkuda, masing-masing dengan beberapa ekor kuda, bergerak lebih pantas daripada mana-mana saingan. Tentera disusun dalam unit 10, 100, 1,000 dan 10,000, dinaikkan pangkat berdasarkan merit, dan disokong risikan tentang musuh. Jurutera dari China dan Parsi membina jentera kepung. Kota yang menyerah diri biasanya dibiarkan; kota yang menentang, seperti Merv, Nishapur dan Baghdad, dimusnahkan sebagai amaran.</p>
      <table class="data">
        <tr><th>tahun</th><th>penaklukan</th></tr>
        <tr><td>1209–1227</td><td>kerajaan Tangut Xi Xia</td></tr>
        <tr><td>1211–1234</td><td>Jin di utara China (Zhongdu, Beijing, jatuh 1215)</td></tr>
        <tr><td>1219–1221</td><td>Khwarazm di Asia Tengah (Bukhara dan Samarkand, ${ev("Samarkand")})</td></tr>
        <tr><td>1236–1241</td><td>padang rumput dan Rus’ (Kyiv, ${ev("Kyiv")}); serbuan ke Poland dan Hungary (${MF.legnica})</td></tr>
        <tr><td>${ev("Baghdad")}</td><td>Baghdad dijarah oleh Hülegü: khalifah Abbasiyah berakhir</td></tr>
        <tr><td>1268–${MF.song}</td><td>Song Selatan, oleh Kublai Khan</td></tr>
      </table>
      <p><b>Had.</b> Mamluk Mesir mengalahkan orang Mongol di <b>Ain Jalut</b> (${ev("Ain Jalut")}); serangan ke atas Jepun (1274 dan 1281) dimusnahkan oleh ribut dan penentangan; Đại Việt dan Kesultanan Delhi menahan mereka. Selepas ${M.MON.split}, perang pewarisan membahagikan empayar kepada empat <b>khanat</b>:</p>
      <table class="data">
        <tr><th>khanat</th><th>memerintah</th><th>berakhir</th></tr>
        ${M.KHANATES.map(k => `<tr><td>${k.name}</td><td>${k.ruled}</td><td>${k.end}</td></tr>`).join('')}
      </table>
      <p><b>Pembentukan dunia moden.</b> Pemerintahan Mongol (<b>Pax Mongolica</b>) melindungi pedagang, meminjamkan modal kepada mereka, dan mengendalikan <b>yam</b>, stesen perhentian dengan kuda segar untuk utusan; pas logam, <b>paiza</b>, memberi jaminan perjalanan selamat. Orang Mongol memindahkan tukang, cendekiawan dan pegawai dari hujung empayar ke hujung yang lain, dan <b>pemindahan teknologi dan budaya</b> menyusul: orang Mongol menulis bahasa mereka dalam <b>tulisan Uyghur</b>; Hülegü menubuhkan balai cerap di Maragha (${MF.maragha}) tempat ahli astronomi Parsi dan China bekerja; ilmu perubatan Yunani dan Islam sampai ke Eropah barat; sistem nombor, angka Hindu–Arab dengan sifar, tersebar ke Eropah. Pemerintah menerima agama tempatan: Ilkhan menjadi Islam (Ghazan, ${MF.ghazan}), Yuan menyokong Buddha Tibet.</p>
      <p><b>Kosnya</b> amat besar: berjuta terbunuh, sistem pengairan di Parsi dan Iraq dimusnahkan. Dan laluan yang membawa sutera juga membawa wabak (2.6). Ilkhanat berpecah selepas 1335, dan Ming menghalau Yuan keluar dari China pada ${MF.ming}.</p>
      <p>Rajah ini bergerak dari ${M.MON.y0} hingga ${M.MON.y1}: pemerintahan Mongol (${red('red')}) merebak kempen demi kempen, kemudian berdiri pada empat ketinggian, satu bagi setiap khanat; ${blue('blue')} negara yang menahan orang Mongol.</p>`,
    cam: { target: camAt('mon', 80, 36), az: 0, el: 62, dist: 74 }, lit: 'mongols', look: { plague: 0 }, scene: 'mon',
    fig: "Empayar Mongol, 1206–1294",
  },
  {
    kicker: '2.3', title: "Pertukaran di Lautan Hindi", sub: "menunggang monsun",
    body: `
      <p class="lede">Lautan Hindi ialah rangkaian terbesar sekali. Pelautnya mengenali <b>monsun</b>: dari kira-kira Jun hingga September angin bertiup dari barat daya, dari kira-kira Disember hingga Mac dari timur laut. Sebuah kapal boleh belayar ke India atau China dengan satu monsun dan pulang dengan monsun berikutnya.</p>
      <p><b>Teknologi.</b> <b>Kompas magnet</b>, digunakan untuk pelayaran di China Song menjelang awal 1100-an; <b>astrolab</b>, yang diperhalusi oleh cendekiawan Islam, untuk mencari garis lintang; <b>dau</b> Arab dengan layar lateen dan papan yang dijahit; dan <b>jong</b> China, kapal besar dengan beberapa tiang, kemudi di buritan dan petak kedap air, yang boleh membawa kargo pukal selain barang mewah.</p>
      <table class="data">
        <tr><th>dari</th><th>barang</th></tr>
        <tr><td>Afrika Timur</td><td>emas (dari Great Zimbabwe), gading, hamba abdi, kayu</td></tr>
        <tr><td>Arab, Parsi</td><td>kuda, kemenyan, mutiara</td></tr>
        <tr><td>India</td><td>tekstil kapas (Gujarat), lada (Malabar), permata</td></tr>
        <tr><td>Asia Tenggara</td><td>cengkih, buah pala dan rempah lain; timah</td></tr>
        <tr><td>China</td><td>porselin, sutera, barang besi</td></tr>
      </table>
      <p><b>Masyarakat diaspora.</b> Oleh sebab pedagang menunggu berbulan-bulan untuk angin bertukar, ramai yang menetap di luar negara dan berkahwin dengan penduduk tempatan: <b>pedagang Arab dan Parsi di pelabuhan Afrika Timur</b>, <b>pedagang China di Asia Tenggara</b>, pedagang Islam di Quanzhou dan Calicut, orang Gujarat di Melaka, pedagang Yahudi dari Kaherah hingga India. Mereka membawa agama dan adat bersama; Islam tersebar di sepanjang pantai dengan cara ini.</p>
      <p><b>Negara yang berkembang bersama perdagangan.</b> <b>Negara kota Swahili</b> di pantai Afrika Timur, Kilwa, Mombasa, Malindi dan Mogadishu, menjadi kaya mengeksport emas dan gading; bahasa mereka, Swahili, ialah bahasa Bantu dengan banyak kata Arab, dan pemerintah mereka beragama Islam. Di pedalaman, <b>Great Zimbabwe</b> (${M.STATES.zimbabwe}), bandar bertembok batu dengan mungkin ${M.STATES.zimPop} penduduk, menghantar emasnya ke pantai. <b>Gujarat</b> menjual kain kapas merentasi lautan. <b>Kesultanan Melaka</b>, ditubuhkan kira-kira ${M.STATES.malacca}, menguasai selat antara Lautan Hindi dengan Laut China Selatan dan menjadi kaya dengan mengenakan cukai ke atas kapal yang lalu.</p>
      <p><b>Zheng He.</b> Maharaja Ming Yongle menghantar laksamana Zheng He, seorang sida Islam, dalam ${Z.voyages} pelayaran (${Z.y0}–${Z.y1}) ke Asia Tenggara, India, Teluk Parsi dan Afrika Timur. Armada pertama mempunyai, menurut sejarah rasmi, ${Z.ships} “kapal harta” besar dan kira-kira ${n(Z.men)} orang. Pelayaran itu mempamerkan kuasa Ming dan memasukkan negara ke dalam <b>sistem ufti</b> China; tiada tanah jajahan ditubuhkan. Selepas ${Z.y1}, Ming, yang menghadapi orang Mongol di sempadan utara dan kos yang tinggi, menghentikannya.</p>
      <p>Rajah ini melalui setahun: anak panah monsun berputar, kapal dagang (${red('red')}) belayar ke timur laut dengan monsun musim panas dan pulang dengan monsun musim sejuk; ${blue('blue')} armada Zheng He; kelabu negara yang berkembang bersama perdagangan.</p>`,
    cam: { target: camAt('ind', 76, 4), az: 0, el: 62, dist: 64 }, lit: 'lanes', look: {}, scene: 'ind',
    fig: "Lautan Hindi sepanjang setahun",
  },
  {
    kicker: '2.4', title: "Laluan perdagangan merentas Sahara", sub: "emas ke utara, garam ke selatan",
    body: `
      <p class="lede">Kafilah unta merentas Sahara antara bandar Afrika Utara dengan Sahel, padang rumput di pinggir selatannya. Perdagangan ini menjadikan kerajaan Afrika Barat kaya, terutamanya <b>Empayar Mali</b>.</p>
      <p><b>Teknologi.</b> <b>Unta</b>, yang boleh bertahan berhari-hari tanpa air, dan <b>pelana unta</b>, yang membolehkan penunggang membawa muatan berat dan berperang dari belakangnya, menjadikan penyeberangan itu mungkin. Pedagang mengembara dalam <b>kafilah</b>, selalunya beratus-ratus ekor unta, dipandu oleh nomad Berber dari oasis ke oasis.</p>
      <table class="data">
        <tr><th>ke utara merentas Sahara</th><th>ke selatan merentas Sahara</th></tr>
        <tr><td>${M.TRADE.north.join(', ')}</td><td>${M.TRADE.south.join(', ')}</td></tr>
      </table>
      <p>Afrika Barat mempunyai emas, dari ladang Bambuk dan Bure, tetapi sedikit garam, yang diperlukan manusia dalam iklim panas; gurun mempunyai garam, dilombong sebagai papak di <b>Taghaza</b>. Afrika Utara dan Eropah mahukan emas untuk wang syiling.</p>
      <p><b>Pertumbuhan Mali.</b> <b>Sundiata Keita</b> mengalahkan orang Sosso di Kirina (c. ${M.MALI.kirina}) dan menubuhkan Mali. Pemerintahnya (mansa) menguasai ladang emas dan bandar perdagangan Niger, Timbuktu, Djenné dan, dari kira-kira 1325, Gao, serta mengenakan cukai ke atas emas, garam dan tembaga yang melalui wilayahnya. Para mansa beragama Islam, yang mengikat mereka dengan pedagang dan cendekiawan Afrika Utara; kebanyakan rakyat mereka mengekalkan kepercayaan lama.</p>
      <p><b>Mansa Musa</b> (memerintah ${M.MUSA.reign}; tarikh berbeza-beza) menunaikan <b>haji</b> ke Makkah pada ${M.MUSA.hajj}–${M.MUSA.back} dengan kafilah yang amat besar. Di Kaherah beliau memberi dan membelanjakan emas begitu banyak sehingga, tulis cendekiawan Arab al-Umari kira-kira dua belas tahun kemudian, nilainya di sana belum pulih. Beliau pulang bersama cendekiawan dan seorang arkitek; Masjid Djinguereber di Timbuktu bertarikh ${M.MUSA.mosque}, dan kota itu menjadi pusat pengajian Islam. Sebuah peta Eropah, Atlas Catalan (1375), menunjukkan beliau memegang seketul emas. Ibn Battuta melawat Mali pada ${M.IBN_MALI.y}–${M.IBN_MALI.back}. Pada abad ke-1400-an, Mali melemah, dan Songhai, berpusat di Gao, mengambil tempatnya.</p>
      <p>Rajah ini bermula dari ${M.SAH.y0}: Mali (${red('red')}) merebak dari Niani; kafilah membawa emas ke utara (${red('red')} muatan) dan garam ke selatan (${blue('blue')}); laluan Mansa Musa ke Makkah dilukis apabila tahun mencapai ${M.MUSA.hajj} (laluan tepatnya tidak diketahui).</p>`,
    cam: { target: camAt('sah', 10, 21), az: 0, el: 64, dist: 52 }, lit: 'caravans', look: {}, scene: 'sah',
    fig: "Merentas Sahara",
  },
  {
    kicker: '2.5', title: "Akibat budaya daripada hubungan", sub: "agama, idea dan pengembara",
    body: `
      <p class="lede">Bukan barang sahaja yang bergerak. Pedagang, jemaah haji, mubaligh dan cendekiawan membawa <b>agama, teknologi, tradisi sastera dan seni</b> di sepanjang laluan yang sama, dan beberapa <b>bandar</b> menjadi kaya dan besar sebagai tempat pertemuan.</p>
      <p><b>Agama.</b> <b>Buddha</b> terus membentuk Asia Timur: Zen (Chan) berakar di Jepun dari 1190-an. <b>Hindu dan Buddha</b> membentuk Asia Tenggara, tempat Angkor Wat dibina sebagai kuil Hindu pada 1100-an dan kemudian menjadi Buddha. <b>Islam</b> tersebar ke Afrika sub-Sahara (Mali, pantai Swahili) dan Asia Tenggara (Sumatera menjelang 1290-an, Melaka pada 1400-an), dibawa oleh pedagang dan guru sufi lebih daripada oleh penaklukan.</p>
      <p><b>Sains dan teknologi.</b> Cendekiawan Islam membina atas <b>matematik Yunani dan India</b>, termasuk angka India dan sifar. <b>Sains dan falsafah Yunani kembali ke Eropah barat</b> melalui al-Andalus Islam (Sepanyol), tempat teks diterjemahkan ke dalam bahasa Latin, seperti di Toledo. <b>Kertas, percetakan dan serbuk mesiu</b> tersebar dari Asia Timur ke dunia Islam dan Eropah: resipi serbuk mesiu muncul di Eropah menjelang 1267 dan gambar meriam menjelang 1326.</p>
      <p><b>Seni.</b> Di bawah orang Mongol, pelukis Parsi mengambil gaya China; tukang tembikar China di Jingdezhen melukis porselin dengan biru kobalt dari Parsi, biru-putih yang kemudian dihantar kembali ke dunia Islam.</p>
      <table class="data">
        <tr><th>pengembara</th><th>pengembaraan</th><th>meninggalkan kepada kita</th></tr>
        ${M.TRAV.map(t => `<tr><td>${t.who}, dari ${t.from}</td><td>${t.years}</td><td>${t.book}</td></tr>`).join('')}
      </table>
      <p><b>Pengembara</b> menunjukkan betapa terhubungnya dunia. <b>Ibn Battuta</b>, seorang hakim Islam dari Tangier, mengembara ${M.TRAV[0].km} melalui Dar al-Islam, dari Mali ke China, bekerja sebagai hakim di Delhi dan Maldives: di mana-mana beliau mendapati masyarakat Islam, undang-undang Islam dan bahasa Arab. <b>Marco Polo</b>, seorang Venice, berkhidmat kepada Kublai Khan selama kira-kira tujuh belas tahun; bukunya membuat orang Eropah ingin tahu tentang kekayaan Asia (sesetengah ahli sejarah meragui sebahagiannya). <b>Margery Kempe</b>, seorang mistik Kristian England, menunaikan ziarah ke Baitulmaqdis, Rom dan Santiago de Compostela; bukunya sering digelar autobiografi pertama dalam bahasa Inggeris.</p>
      <p>Rajah ini melukis tiga pengembaraan secara bergilir: ${red('red')} Ibn Battuta, ${blue('blue')} Marco Polo, kelabu Margery Kempe.</p>`,
    cam: { target: camAt('net', 64, 15), az: 0, el: 64, dist: 86 }, lit: 'ibn', look: { silk: 0, trav: 1 }, scene: 'trav',
    fig: "Tiga pengembara",
  },
  {
    kicker: '2.6', title: "Akibat alam sekitar daripada hubungan", sub: "tanaman dan Wabak Hitam",
    body: `
      <p class="lede">Di sepanjang laluan perdagangan bergerak <b>tanaman</b>, yang membolehkan petani memberi makan lebih ramai orang, dan <b>patogen</b>, yang membunuh mereka. Kedua-duanya mengubah saiz seluruh penduduk.</p>
      <p><b>Tanaman.</b> <b>Padi Champa</b>, dari Champa di Vietnam kini, masak dengan cepat dan tahan kemarau; maharaja Song ${M.CHAMPA.emperor} menyebarkan benihnya di lembah Yangtze pada ${M.CHAMPA.y}. Dengan dua tuaian setahun di selatan, penduduk China melepasi ${M.CHAMPA.chinaPop} (anggaran berbeza-beza). <b>Pisang</b>, dari Asia Tenggara, telah menyeberangi Lautan Hindi ke Afrika Timur dan tersebar ke pedalaman, tempat ia memberi makan penduduk petani yang meningkat. <b>Sitrus</b>, oren masam, lemon dan limau nipis, dibawa ke barat oleh petani dan pedagang Islam ke Sicily dan al-Andalus, sebahagian daripada penyebaran tanaman dan pengairan yang lebih luas di dunia Islam.</p>
      <p><b>Wabak Hitam.</b> Wabak bubonik disebabkan oleh bakteria yang dibawa oleh kutu pada tikus; di dalam paru-paru ia merebak dari orang ke orang. DNA daripada kubur berhampiran Tasik Issyk-Kul, di Kyrgyzstan kini, bertarikh 1338–1339, menunjukkan asal-usul di Asia Tengah. Ia bergerak ke barat di sepanjang laluan perdagangan Mongol ke Golden Horde, dan pada ${M.PLAGUE.caffa} sampai ke Caffa, pelabuhan Genoa di Crimea. Kapal Genoa membawanya ke Constantinople, Sicily dan Mesir pada ${M.PLAGUE.messina}; menjelang 1353 ia telah merentasi Eropah hingga ke Moscow.</p>
      <table class="data">
        <tr><th>wilayah</th><th>sampai</th></tr>
        ${M.SPREAD.filter((_, i) => [0, 2, 3, 4, 5, 10, 13, 14].includes(i)).map(s => `<tr><td>${s.name}</td><td>${Math.floor(s.d0)}</td></tr>`).join('')}
      </table>
      <p><b>Korban.</b> Eropah kehilangan ${M.PLAGUE.europe} penduduknya antara 1347 dan 1351; Mesir dan Syria mungkin ${M.PLAGUE.egypt} (anggaran berbeza-beza). Wabak kembali setiap beberapa dekad. <b>Kesan:</b> dengan pekerja yang berkurangan, upah naik dan petani menuntut lebih banyak, seperti dalam Jacquerie Perancis (1358) dan Pemberontakan Petani England (1381); perhambaan feudal melemah di Eropah barat; orang Yahudi dipersalahkan dan dibunuh beramai-ramai di banyak bandar; perdagangan merosot, dan khanat Mongol yang lemah berpecah.</p>
      <p>Rajah ini bergerak dari ${M.PLAGUE.y0} hingga ${M.PLAGUE.y1}: wabak (${red('red')}) merebak wilayah demi wilayah, bertarikh mengikut ketibaannya; ${blue('blue')} laluan penyebaran padi Champa, pisang dan sitrus.</p>`,
    cam: { target: camAt('mon', 62, 26), az: 0, el: 64, dist: 80 }, lit: 'plague', look: { plague: 1 }, scene: 'plague',
    fig: "Wabak Hitam, 1338–1353",
  },
  {
    kicker: '2.7', title: "Perbandingan pertukaran ekonomi", sub: "tiga rangkaian bersebelahan",
    body: `
      <p class="lede">Membandingkan bermaksud menyebut persamaan dan perbezaan serta menerangkannya. Tiga rangkaian pada 1200–1450 serupa dari segi apa yang menggerakkannya dan berbeza dari segi cara ia berfungsi.</p>
      <table class="data">
        <tr><th></th><th>Jalan Sutera</th><th>Lautan Hindi</th><th>merentas Sahara</th></tr>
        ${M.COMPARE.map(r => `<tr><td>${r.row}</td><td>${r.silk}</td><td>${r.ocean}</td><td>${r.sahara}</td></tr>`).join('')}
      </table>
      <p><b>Persamaan.</b> Ketiga-tiganya berkembang kerana <b>teknologi baharu yang disesuaikan dengan persekitaran masing-masing</b> (pelana unta, karavansarai, kompas dan monsun) dan <b>amalan perdagangan baharu</b> seperti kredit. Ketiga-tiganya membawa kebanyakannya <b>barang mewah</b> untuk golongan elit. Pedagang, bukan kerajaan, yang menjalankan kebanyakan perdagangan, tetapi <b>negara menjadi kaya dengan melindungi dan mencukai perdagangan itu</b>: Mongol, Mali, Melaka, kota Swahili. Semuanya menyebarkan <b>Islam</b>, yang memberi pedagang undang-undang, bahasa dan kepercayaan yang sama dari Afrika Barat hingga Asia Tenggara, dan semuanya membawa tanaman dan penyakit.</p>
      <p><b>Perbezaan.</b> <b>Isi padu:</b> sebuah kapal membawa jauh lebih banyak daripada sebuah kafilah, maka Lautan Hindi juga mengangkut barang pukal (kain, kayu, beras) dan merupakan rangkaian terbesar. <b>Pergantungan pada empayar:</b> Jalan Sutera berkembang di bawah satu kuasa, Mongol, dan merosot apabila khanat berpecah dan wabak melanda; tiada satu empayar pun menguasai Lautan Hindi (pelayaran Zheng He ialah pengecualian singkat); perdagangan merentas Sahara berkait dengan satu negara, Mali, yang pemerintahnya mencukai emas dan garamnya. <b>Persekitaran:</b> padang rumput dan gurun dengan unta, laut terbuka dengan angin.</p>
      <p><b>Kesinambungan dan perubahan.</b> Sepanjang zaman ini, isi padu perdagangan dan jangkauan rangkaian meningkat, dibawa oleh laluan lama dan amalan baharu. Selepas 1450, Uthmaniyah menduduki laluan darat, dan pada 1498 armada Portugal sampai ke India mengelilingi Afrika: Unit 4 bermula di situ.</p>
      <p>Rajah ini ialah zaman itu pada satu jalur: peristiwa muncul apabila tahun mencapainya, peristiwa Mongol dan Jalan Sutera (${red('red')}) di atas, peristiwa Lautan Hindi (${blue('blue')}), peristiwa Sahara (kelabu) dan peristiwa pengembaraan, wabak dan idea (hitam) di bawah; palang ialah Pax Mongolica, Mali, Wabak Hitam dan pelayaran Zheng He.</p>`,
    cam: { target: [ST.time - 1.6, 1.2, 0], az: 0, el: 12, dist: 68 }, lit: 'timeline', look: {}, scene: 'time',
    fig: "Tempoh itu pada satu jalur",
  },
];

const cap = s => s[0].toUpperCase() + s.slice(1);
const mon = s => { const y = M.monYear(s.c), r = M.monNow(y); return [['year', `${Math.round(y)}`], ['latest', r ? r.name : '—']]; };
const trav = t => s => { const i = M.TRAV.indexOf(t), st = M.stopAt(t, M.travU(s.c, i)); return [['years', t.years], ['now', `${st[3]}, ${st[2]}`], ['distance', t.km || '—']]; };

export const PLATES = {
  silk: { text: `Jalan Sutera: laluan kafilah dari Chang’an melalui Asia Tengah ke Parsi, Constantinople dan Laut Hitam, dengan Venice dan Genoa di hujung sana. Kira-kira ${n(M.SILK_KM)} km dari Chang’an ke Constantinople pada laluan yang dilukis.`, facts: s => [['westward', M.SILK_GOODS.west.join(', ')], ['eastward', M.SILK_GOODS.east.join(', ')], ["kafilah keluar", `${Math.round(M.tripU(s.c, 0) * 100)}% daripada perjalanan`]] },
  ocean: { text: "Lautan Hindi: laluan laut dari Afrika Timur dan Arab ke India, Melaka dan China, dilayari dengan angin monsun. Rangkaian terbesar antara ketiga-tiganya.", facts: () => [['ships', "dau dan jong"], ['winds', "monsun"], ['ports', "Kilwa, Aden, Hormuz, Calicut, Melaka, Quanzhou"]] },
  sahara: { text: "Laluan merentas Sahara: kafilah unta antara Afrika Utara dengan Sahel, emas ke utara dan garam ke selatan.", facts: () => [['north', M.TRADE.north.join(', ')], ['south', M.TRADE.south.join(', ')]] },
  serai: { text: `Karavansarai: rumah penginapan berdinding dengan halaman untuk haiwan dan bilik di sekelilingnya, berjarak kira-kira sehari perjalanan (${M.SERAI.km} km), selalunya dibina oleh pemerintah untuk menarik perdagangan.`, facts: () => [['gave', "air, makanan, tempat berteduh, pasar"], ['spacing', `kira-kira ${M.SERAI.km} km`]] },
  cities: { text: "Bandar perdagangan Jalan Sutera: oasis dan ibu negeri tempat kafilah berehat, berdagang dan bertukar tangan.", facts: () => M.CITIES.slice(0, 6).map(c => [c.name, c.what]) },
  ...Object.fromEntries(M.TRAV.map(t => [t.key, { text: `${t.who}, ${t.years}, dari ${t.from}. Meninggalkan kepada kita ${t.book}. Laluan yang dilukis dipermudahkan.`, facts: trav(t) }])),
  mongols: { text: `Empayar Mongol, ditakluki wilayah demi wilayah dari ${MF.chinggis}; selepas ${M.MON.split} berpecah kepada empat khanat, dilukis pada empat ketinggian. Wilayah dan tarikh adalah anggaran: gambaran kasar tentang kawalan, bukan tinjauan terperinci.`, facts: s => [...mon(s), ["luas pada kemuncaknya", MF.area]] },
  armies: { text: "Tentera Mongol: pemanah berkuda dalam unit 10, 100, 1,000 dan 10,000, dengan jurutera kepung China dan Parsi. Setiap tentera berdiri di tempat kempen berlaku, selama kempen itu berlangsung.", facts: s => { const y = M.monYear(s.c), a = M.MONGOL.filter(r => r.d0 <= y && y <= r.d1 + 1).map(r => r.name); return [['year', `${Math.round(y)}`], ['campaigns', a.length ? a.join('; ') : '—']]; } },
  resist: { text: "Negara yang menahan orang Mongol: Mamluk di Ain Jalut, Jepun, Đại Việt dan Kesultanan Delhi.", facts: () => M.RESIST.map(r => [cap(r.name.replace(/^the /, '')), r.what]) },
  mplaces: { text: "Titik perubahan penaklukan, masing-masing muncul pada tahunnya: kemenangan Mongol merah, kekalahan Mongol biru.", facts: s => { const y = M.monYear(s.c), p = M.MPLACES.filter(q => q.y <= y).pop(); return [['year', `${Math.round(y)}`], ['latest', p ? `${p.name}: ${p.text}` : '—']]; } },
  plague: { text: `Wabak Hitam, wilayah demi wilayah dari Asia Tengah (${M.SPREAD[0].d0}) ke Rus’ (1353). Tarikh ialah ketika ia tiba; penyebaran dalam setiap wilayah adalah gambaran kasar.`, facts: s => { const y = M.plagueYear(s.c), r = M.spreadNow(y); return [['year', `${Math.round(y)}`], ['reached', r ? r.name : '—'], ["Eropah kehilangan", M.PLAGUE.europe]]; } },
  ...Object.fromEntries(M.CROPS.map(c => [c.key, { text: `${cap(c.name)}: ${c.what}.`, facts: () => c.y ? [["merebak di China", `from ${c.y}`]] : [] }])),
  lanes: { text: "Kapal dagang, belayar ke timur laut dengan monsun barat daya dan pulang dengan monsun timur laut: dau di barat India, jong di timurnya. Setiap lorong ialah satu bahagian perdagangan yang lebih panjang.", facts: s => [['month', M.MONTHS[Math.floor(M.month(s.c))]], ['wind', M.windText(s.c)]] },
  monsoon: { text: "Angin monsun: dari barat daya kira-kira Jun hingga September, dari timur laut kira-kira Disember hingga Mac. Pelaut menentukan masa pelayaran mereka dengannya.", facts: s => [['month', M.MONTHS[Math.floor(M.month(s.c))]], ['wind', M.wind(s.c) > 0.35 ? "dari barat daya" : M.wind(s.c) < -0.35 ? "dari timur laut" : 'turning']] },
  zheng: { text: `${Z.voyages} pelayaran Zheng He, ${Z.y0}–${Z.y1}: armada Ming ke Asia Tenggara, India, Hormuz dan Afrika Timur, untuk menunjukkan kuasa Ming dan mengumpulkan ufti. Laluan dipermudahkan.`, facts: () => [["armada pertama", `${Z.ships} kapal harta, kira-kira ${n(Z.men)} orang (sejarah Ming)`], ['ended', `${Z.y1}`]] },
  ports: { text: "Bandar pelabuhan Lautan Hindi, masing-masing dengan kawasan pedagang asing.", facts: () => M.PORTS.slice(0, 6).map(p => [p.name, p.what]) },
  swahili: { text: "Negara kota Swahili: bandar perdagangan Islam yang merdeka di pantai Afrika Timur, bertutur bahasa Swahili, bahasa Bantu dengan kata pinjaman Arab.", facts: () => [['exports', "emas, gading, kayu, hamba abdi"], ['towns', "Kilwa, Mombasa, Malindi, Mogadishu"]] },
  gujarat: { text: "Gujarat, di pantai barat India: kain kapas tenunannya dijual di seluruh lautan, dan pedagangnya menetap di Melaka dan Afrika Timur.", facts: () => [['port', "Cambay"], ["kesultanan dari", `${M.STATES.gujarat}`]] },
  malacca: { text: "Kesultanan Melaka, di selat antara Lautan Hindi dengan Laut China Selatan: ia menjadi kaya dengan mencukai kapal yang lalu, dan pemerintahnya menjadi Islam.", facts: () => [['founded', `about ${M.STATES.malacca}`], ["ditawan oleh Portugal", '1511']] },
  mali: { text: `Empayar Mali: ditubuhkan oleh Sundiata Keita selepas Kirina (c. ${M.MALI.kirina}); pada kemuncaknya kira-kira 1350 ia terbentang dari Atlantik hingga melepasi lengkung Niger. Keluasan adalah anggaran.`, facts: s => [['year', `${Math.round(M.sahYear(s.c))}`], ['capital', "Niani (lokasi dipertikaikan)"], ['wealth', "emas, dan cukai perdagangan"]] },
  caravans: { text: "Kafilah unta di laluan utama merentas Sahara: emas ke utara (muatan merah), garam ke selatan (biru).", facts: () => [['north', M.TRADE.north.join(', ')], ['south', M.TRADE.south.join(', ')], ["dimungkinkan oleh", "unta dan pelana unta"]] },
  musa: { text: `Haji Mansa Musa, ${M.MUSA.hajj}–${M.MUSA.back}: dari Mali melalui Kaherah ke Makkah. Perbelanjaan emasnya menurunkan nilainya di Kaherah selama bertahun-tahun. Laluan adalah anggaran.`, facts: () => [['reigned', M.MUSA.reign], ["Masjid Djinguereber", `${M.MUSA.mosque}`]] },
  gold: { text: "Ladang emas Bambuk dan Bure, di hulu Sungai Senegal dan Niger: sumber emas yang merentasi Sahara.", facts: () => [['went', "utara, ke Afrika Utara dan Eropah"]] },
  salt: { text: "Lombong garam Taghaza, di gurun: garam dipotong menjadi papak dan dibawa ke selatan, tempat ia jarang.", facts: () => [['went', "selatan, ke Sahel"]] },
  stowns: { text: "Bandar di hujung laluan merentas gurun, tempat kafilah memuat dan memunggah.", facts: () => M.STOWNS.slice(0, 5).map(t => [t.name, t.what]) },
  timeline: { text: "Zaman itu pada satu jalur, 1200–1450. Pin: Mongol dan Jalan Sutera merah, Lautan Hindi biru, Sahara kelabu, pengembaraan, wabak dan idea hitam.", facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.round(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};

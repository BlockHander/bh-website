// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and list the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0) => ({ target: [X + dx, 0, 0.6], az: 0, el: 62, dist: 96 });
const EASEL = X => ({ target: [X + 0.5, 1.5, -2.4], az: 0, el: 54, dist: 100 });
const H = M.hearth, S = M.share, SP = Object.fromEntries(M.SPREAD.map(r => [r.to, r]));
const n = x => x.toLocaleString('en-US');
const list = xs => xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;
const D = M.diff, CO = M.COLONIAL, Q = M.QUEBEC, HS = M.HS;
const nIE = M.TOP.filter(r => r.fam === 'Indo-European').length;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Corak dan proses budaya", sub: "landskap, penyebaran, agama dan bahasa",
    body: `
      <p class="lede">Budaya ialah segala yang dipelajari dan dikongsi sesuatu kumpulan manusia: bahasa, agama, makanan, pakaian, muzik, bangunan dan kepercayaannya tentang apa yang betul. Ia tidak tersebar sama rata di muka bumi. Ia bermula di tempat tertentu, ia bergerak, dan di tempat ia menetap ia membentuk semula tanah.</p>
      <p>Geografi manusia bertanya <b>di mana</b> sesuatu budaya ditemui, <b>mengapa di situ</b>, dan <b>bagaimana ia sampai ke sana</b>. Unit ini mempunyai tiga idea besar. Pertama, budaya meninggalkan tanda yang kelihatan: <b>landskap budaya</b> berupa rumah, kuil, ladang dan susun atur jalan. Kedua, budaya tersusun dalam <b>corak wilayah</b> (bahasa, agama dan etnik) yang boleh mengekalkan sesebuah negara atau mencerai-beraikannya. Ketiga, budaya <b>tersebar</b>: dibawa oleh pendatang, merebak melalui hubungan, dipaksakan oleh empayar, disiarkan oleh telefon, dan diubah oleh tempat yang dicapainya.</p>
      <p>Rajah ialah idea ketiga itu pada peta dunia: dari ${red('red')} pusat asal, empat agama <b>universal</b> tersebar di sepanjang laluannya, masing-masing tiba pada tahunnya (Buddha ke Sri Lanka menjelang kira-kira ${M.yr(SP['Sri Lanka'].b)}, Kristian ke Rom dalam masa satu generasi selepas Isa, Islam ke Sepanyol menjelang ${SP['Spain'].b}); ${blue('blue')} pusat asal agama <b>etnik</b>, Hindu di Asia Selatan dan Yahudi di Levant, kekal sebahagian besarnya di tempat ia bermula.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>3.1</td><td>Pengenalan kepada budaya</td></tr>
        <tr><td>3.2</td><td>Landskap budaya</td></tr>
        <tr><td>3.3</td><td>Corak budaya</td></tr>
        <tr><td>3.4</td><td>Jenis penyebaran</td></tr>
        <tr><td>3.5</td><td>Punca sejarah penyebaran</td></tr>
        <tr><td>3.6</td><td>Punca kontemporari penyebaran</td></tr>
        <tr><td>3.7</td><td>Penyebaran agama dan bahasa</td></tr>
        <tr><td>3.8</td><td>Kesan penyebaran</td></tr>
      </table>
      <p>Unit 3 menyumbang kira-kira 12–17% daripada peperiksaan AP.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 70, dist: 96 }, lit: 'spread', look: {}, scene: 'cover',
    fig: "Pusat asal dan laluan agama-agama utama",
  },
  {
    kicker: '3.1', title: "Pengenalan kepada budaya", sub: "ciri, budaya rakyat dan popular, dan cara kita menilai orang lain",
    body: `
      <p class="lede">Budaya ialah amalan, teknologi, sikap dan tingkah laku bersama yang dipelajari dan diwariskan oleh sesebuah masyarakat. Ahli geografi mengkajinya bahagian demi bahagian dan tempat demi tempat.</p>
      <p><b>Ciri budaya</b> ialah unsur tunggal sesuatu budaya: makanan, pakaian, perayaan, perkataan. Ciri yang berkait membentuk <b>kompleks budaya</b> (ciri budaya Mexico, atau penternakan rusa kutub orang Sámi). <b>Pusat asal budaya</b> ialah tempat sesuatu ciri atau kompleks bermula. Sesuatu ciri boleh berupa benda material, <b>artifak</b> (rumah, alat); institusi sosial, <b>sosiofak</b> (struktur keluarga, sekolah); atau idea, <b>mentifak</b> (kepercayaan, nilai).</p>
      <p><b>Budaya rakyat</b> ialah budaya tradisional kumpulan kecil yang homogen, selalunya di luar bandar dan terpencil: dibuat dengan tangan, lambat berubah, diwariskan melalui lisan dan teladan, dan rapat dengan persekitaran setempat. Ia berbeza dari satu tempat ke satu tempat tetapi kurang berubah di satu tempat dari semasa ke semasa. <b>Budaya popular</b> ialah budaya masyarakat besar yang pelbagai, biasanya di bandar: dikeluarkan secara besar-besaran, cepat berubah, tersebar melalui media dan perdagangan, dan hampir sama dari satu tempat ke satu tempat. Apabila ia tersebar ia boleh menggantikan bentuk setempat, meninggalkan apa yang Edward Relph panggil <b>ketiadaan tempat</b> (placelessness): landskap yang kelihatan serupa di mana-mana sahaja.</p>
      <table class="data">
        <tr><th></th><th>budaya rakyat</th><th>budaya popular</th></tr>
        <tr><td>kumpulan</td><td>kecil, homogen, selalunya di luar bandar</td><td>besar, pelbagai, selalunya di bandar</td></tr>
        <tr><td>tersebar melalui</td><td>penempatan semula, perlahan</td><td>penyebaran hierarki dan berjangkit, pantas</td></tr>
        <tr><td>merentas ruang</td><td>berbeza dari tempat ke tempat</td><td>serupa dari tempat ke tempat</td></tr>
        <tr><td>merentas masa</td><td>berubah perlahan</td><td>berubah cepat (kegilaan)</td></tr>
        <tr><td>contoh</td><td>pakaian Amish, kain Kente, rumah tradisional</td><td>makanan segera, muzik strim, kasut sukan</td></tr>
      </table>
      <p><b>Rumah tradisional</b> ialah contoh klasik. Ahli geografi Fred Kniffen menjejak jenis rumah awal Amerika kepada tiga pusat asal di timur: ${list(M.FOLK.villages.map(v => `<b>${v.name}</b> (${v.house})`))}. Peneroka membawa setiap jenis ke barat di sepanjang laluan penghijrahan mereka, maka rumah itu memetakan penghijrahan. Selepas 1945, rumah pinggir bandar yang dibina secara besar-besaran, sama dari Maine ke California, tersebar di mana-mana.</p>
      <p><b>Pantang larang</b>, sekatan tingkah laku yang dikenakan oleh adat, juga ciri: kebanyakan penganut Hindu tidak makan daging lembu, dan orang Islam serta Yahudi tidak makan daging babi, yang membentuk pertanian dan kedai di seluruh wilayah.</p>
      <p><b>Menilai budaya lain.</b> <b>Etnosentrisme</b> ialah menilai budaya lain mengikut piawaian budaya sendiri, biasanya sebagai lebih rendah. <b>Relativisme budaya</b> ialah usaha memahami sesuatu budaya mengikut nilai dan persekitarannya sendiri. Ahli geografi mengamalkan relativisme sebagai kaedah: untuk menerangkan mengapa orang melakukan sesuatu di tempat mereka melakukannya, sebelum menilainya.</p>
      <p>Rajah: tiga kampung, satu di setiap pusat asal Kniffen, masing-masing dengan rumahnya sendiri; kemudian satu rumah perumahan berbumbung ${red('red')} menggantikan ${M.FOLK.swap[0].length} daripada ${M.FOLK.per} rumah di setiap kampung, dan tiga tempat itu mula kelihatan serupa. (Kampung itu hipotesis.)</p>`,
    cam: { target: [ST.folk + 1.0, 0.3, 0.4], az: 0, el: 38, dist: 44 }, lit: 'tract', look: {}, scene: 'folk',
    fig: "Rumah tradisional dan satu rumah perumahan",
  },
  {
    kicker: '3.2', title: "Landskap budaya", sub: "apa yang dibina orang, dan apa yang diceritakannya tentang mereka",
    body: `
      <p class="lede"><b>Landskap budaya</b> ialah kesan aktiviti manusia yang kelihatan pada tanah: ladang, pagar, rumah, tempat ibadat, jalan, papan tanda. Carl Sauer (1925) menyatakannya dengan mudah: budaya ialah agen, kawasan semula jadi ialah medium, landskap budaya ialah hasilnya. Membaca landskap memberitahu anda siapa yang tinggal di situ dan apa yang mereka hargai.</p>
      <p><b>Pendudukan berurutan.</b> Sesuatu tempat diduduki oleh satu kumpulan selepas satu kumpulan, dan setiap satu meninggalkan lapisan: Derwent Whittlesey (1929) menamakannya <b>pendudukan berurutan</b> (sequent occupance). <b>Hagia Sophia</b> di Istanbul ialah kes buku teks. Justinian membinanya sebagai gereja, siap pada ${HS.built}; tentera salib menjadikannya katedral Latin (${HS.latin.join('–')}); selepas penaklukan Uthmaniyah pada ${HS.mosque} ia menjadi masjid, dan empat menara menjulang di sekelilingnya; Republik Turki yang sekular menjadikannya muzium pada ${HS.museum}; pada ${HS.again} ia menjadi masjid semula. Setiap kegunaan meninggalkan tandanya: mozek Kristian di bawah plaster Uthmaniyah, medalion Arab di bawah kubah Byzantine.</p>
      <p><b>Seni bina tradisional dan pascamoden.</b> Seni bina <b>tradisional</b> menggunakan bahan dan reka bentuk setempat yang sesuai dengan iklim dan budaya: adobe di Barat Daya yang kering, rumah atas tiang di kawasan tropika yang banjir, rumah berlaman berdinding tebal di Timur Tengah. Seni bina <b>pascamoden</b>, dari akhir abad kedua puluh, mencampurkan gaya secara bermain-main, sementara <b>pencakar langit</b> kaca dan keluli menjadi tanda global kuasa ekonomi (Burj Khalifa di Dubai, 828 m, dibuka pada 2010). Gaya global boleh menghasilkan ketiadaan tempat; gaya setempat menyatakan identiti.</p>
      <p><b>Ruang suci</b> ialah tempat yang dianggap suci oleh sesuatu agama, dan ia menandai landskap: Mekah, tempat umat Islam menghadap ketika solat; Kota Lama Baitulmaqdis, suci bagi orang Yahudi (Tembok Barat), Kristian (Gereja Makam Suci) dan Islam (Kubah Batu dan Masjid al-Aqsa), dan telah lama dipertikaikan; Varanasi di Sungai Ganges bagi penganut Hindu; Bodh Gaya bagi penganut Buddha; Kuil Emas di Amritsar bagi penganut Sikh. Agama juga membentuk landskap harian: menara gereja, menara masjid, pagoda, tanah perkuburan, tokong tepi jalan.</p>
      <p><b>Corak guna tanah</b> juga membawa budaya. Peneroka Perancis membentuk <b>lot panjang</b>, jalur sempit memanjang ke belakang dari sungai, di Quebec dan Louisiana; koloni British asal menggunakan <b>metes and bounds</b>, petak tidak sekata yang dihadkan oleh pokok, anak sungai dan batu; Land Ordinance AS tahun 1785 mengenakan grid <b>township and range</b> batu persegi di seluruh Barat. Terbanglah di atas Midwest dan anda akan nampak grid itu.</p>
      <table class="data">
        <tr><th>Hagia Sophia</th><th>dari</th><th>di bawah</th></tr>
        ${M.HS_USE.map(r => `<tr><td>${r.use}</td><td>${r.from}</td><td>${r.who}</td></tr>`).join('')}
      </table>
      <p>Rajah: bangunan itu menjulang di atas lapisan kegunaannya, ${blue('blue')} gereja, ${red('red')} masjid (dan menaranya), kelabu muzium; garis masa di bawah bermula dari ${M.LAND.from} hingga hari ini.</p>`,
    cam: { target: [ST.land, 1.6, 1.8], az: -14, el: 20, dist: 44 }, lit: 'layers', look: {}, scene: 'land',
    fig: "Pendudukan berurutan: Hagia Sophia",
  },
  {
    kicker: '3.3', title: "Corak budaya", sub: "wilayah bahasa, agama dan etnik",
    body: `
      <p class="lede">Bahasa, agama dan etnik tersebar di muka bumi dalam <b>corak wilayah</b>, dan corak itu membentuk cara orang menggunakan ruang, siapa yang tergolong di mana, dan sama ada sesebuah negara kekal bersatu.</p>
      <p><b>Agama.</b> Kebanyakan negara mempunyai agama majoriti, dan wilayahnya jelas: Kristian di seluruh Amerika, Eropah, Rusia, selatan Afrika dan Oceania; Islam dari Afrika Utara melalui Timur Tengah dan Asia Tengah hingga Indonesia; Hindu di India dan Nepal; Buddha di tanah besar Asia Tenggara, Sri Lanka dan Mongolia. Di Asia Timur kebanyakan orang tidak menganut satu agama, atau mencampurkan agama rakyat, Buddha dan fahaman Konfusianisme atau Tao.</p>
      <table class="data">
        <tr><th>dunia, 2020</th><th>%</th><th>bilion</th></tr>
        ${M.SHARES.map(r => `<tr><td>${r.name}</td><td>${r.pct}</td><td>${r.bn < 0.1 ? "di bawah 0.1" : r.bn.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>(Pew Research Center, 2025. “Tidak berafiliasi” ialah mereka yang tidak menganut agama; kebanyakannya tinggal di China.)</p>
      <p><b>Bahasa dan etnik.</b> <b>Etnik</b> ialah identiti sesuatu kumpulan dengan keturunan, tradisi budaya bersama dan selalunya tanah air; bahasa dan agama sering menjadi penandanya. Dalam sesebuah negara, kumpulan etnik berkelompok: <b>enklaf etnik</b> seperti Chinatown, Little Havana di Miami atau kejiranan Arab Amerika di Dearborn membolehkan pendatang mengekalkan bahasa, makanan dan ibadat mereka, dan membentuk semula landskap dengan papan tanda, kedai dan kuil.</p>
      <p><b>Daya sentripetal dan sentrifugal.</b> Daya <b>sentripetal</b> menyatukan sesebuah negara: bahasa atau agama bersama, lagu kebangsaan dan hari kebesaran, pengangkutan yang baik, musuh bersama. Daya <b>sentrifugal</b> memecahbelahkannya. Di <b>Belgium</b>, utara Flemish berbahasa Belanda dan selatan Walloon berbahasa Perancis mempunyai parti dan kerajaan sendiri. <b>Quebec</b> yang berbahasa Perancis mengundi mengenai kemerdekaan pada ${Q.first} (${Q.first_yes}% setuju) dan ${Q.y}, apabila ia kalah tipis: ${Q.yes}% setuju berbanding ${Q.no}% tidak. Di <b>Sri Lanka</b> majoriti yang kebanyakannya beragama Buddha dan berbahasa Sinhala serta minoriti yang kebanyakannya beragama Hindu dan berbahasa Tamil berperang saudara dari 1983 hingga 2009. Ciri yang sama boleh berfungsi dua cara: bahasa bersama menyatukan; dua bahasa boleh memecahbelahkan.</p>
      <p><b>Etnik dan jantina dalam ruang.</b> Budaya memperuntukkan ruang kepada kumpulan. Pengasingan, melalui undang-undang (apartheid di Afrika Selatan) atau melalui adat dan pasaran perumahan, meletakkan kumpulan etnik di kejiranan berasingan. Jantina juga membentuk ruang: di banyak tempat akses wanita kepada ruang awam, sekolah dan pekerjaan terhad (Arab Saudi hanya membenarkan wanita memandu pada Jun 2018), dan rumah serta pasar ialah tempat yang dibezakan mengikut jantina. Sikap sebegini berubah dari semasa ke semasa dan berbeza dari tempat ke tempat.</p>
      <p>Rajah: agama majoriti setiap negara (anggaran Pew untuk 2010), ${red('red')} Kristian, ${blue('blue')} Islam, kelabu Hindu atau Buddha, putih tiada majoriti; di belakangnya, bahagian dunia pada 2020.</p>`,
    cam: EASEL(ST.pattern), lit: 'christian', look: {}, scene: 'pattern',
    fig: "Di mana setiap agama menjadi majoriti",
  },
  {
    kicker: '3.4', title: "Jenis penyebaran", sub: "bagaimana sesuatu ciri sampai dari pusat asalnya ke mana-mana",
    body: `
      <p class="lede"><b>Penyebaran</b> (difusi) ialah perebakan sesuatu ciri dari <b>pusat asalnya</b> ke tempat lain. Terdapat dua keluarga: dalam <b>penyebaran penempatan semula</b> orang berpindah dan membawa ciri itu bersama; dalam <b>penyebaran pengembangan</b> ciri itu merebak ke luar sambil kekal kuat di tempat asalnya.</p>
      <p><b>Penyebaran penempatan semula.</b> Pendatang membawa bahasa, agama dan makanan mereka ke tempat baharu, melangkau tempat di antaranya: pelarian Hmong dari Laos membawa budaya mereka ke Minnesota; Katolik Ireland membawa budaya mereka ke Boston; agama Kristian sampai ke Amerika bersama penjajah Sepanyol dan Portugis. Ciri itu tidak semestinya terus merebak dari tempat baharu.</p>
      <p><b>Penyebaran pengembangan</b> mempunyai tiga bentuk:</p>
      <ul>
        <li><b>Berjangkit</b>: dari orang ke orang dan tempat ke tempat, yang terdekat dahulu, seperti penyakit (COVID-19), khabar angin atau video tular. Jarak penting: semakin jauh dari pusat asal, semakin lewat dan lemah (<b>kesan jarak</b>, distance decay).</li>
        <li><b>Hierarki</b>: dari orang atau tempat yang paling penting kepada yang kurang penting, <b>hierarki bandar</b> dari bandar besar turun ke pekan, melangkau kawasan luar bandar di antaranya: fesyen dan teknologi baharu sampai ke New York, London dan Tokyo sebelum pekan kecil. Penyebaran <b>hierarki songsang</b> berjalan sebaliknya: Walmart dibuka di ${M.WALMART.y} pada ${M.WALMART.where}, dan tersebar melalui pekan kecil sebelum memasuki bandar besar; hip-hop naik dari kejiranan Bronx ke arus perdana.</li>
        <li><b>Rangsangan</b>: idea asas merebak, tetapi ciri itu sendiri berubah apabila diterima. Sequoyah, yang tidak boleh membaca bahasa Inggeris, melihat bahawa tulisan berfungsi dan pada ${M.SEQUOYAH} mencipta suku kata untuk bahasa Cherokee; McDonald’s di India tidak menjual daging lembu, Big Mac diubah menjadi burger ayam.</li>
      </ul>
      <p>Penyebaran sebenar mencampurkan jenis: lagu baharu boleh melompat antara bandar besar (hierarki), merebak dari kawan ke kawan (berjangkit), dan diadun semula di setiap negara (rangsangan). <b>Halangan</b> memperlahankannya: jarak, gunung dan lautan, bahasa, agama, dan kerajaan yang menapis atau melarang.</p>
      <p>Rajah: satu set ${M.TOWN_N} pekan hipotesis, bersaiz mengikut peraturan saiz-kedudukan, lima kali. Dalam setiap satu ciri ${red('red')} merebak dari pusat asal yang dibulatkan dalam urutan berbeza; dalam penyebaran rangsangan ia tiba dalam keadaan berubah (${blue('blue')}); dalam penyebaran penempatan semula pendatang membawanya merentas wilayah ke ${M.DIFF.find(d => d.key === 'relocation').t.filter(Number.isFinite).length - 1} pekan, dan ${M.RELOC.never} yang lain tidak pernah mendapatnya.</p>`,
    cam: { target: [ST.types + 1.2, 0, 0.8], az: 0, el: 62, dist: 72 }, lit: 'contagious', look: {}, scene: 'types',
    fig: "Lima cara sesuatu ciri merebak",
  },
  {
    kicker: '3.5', title: "Punca sejarah penyebaran", sub: "penjajahan, imperialisme dan perdagangan",
    body: `
      <p class="lede">Sebelum zaman komunikasi moden, budaya tersebar terutamanya ke tempat orang pergi: bersama <b>kolonialisme</b> (meneroka dan memerintah tanah lain), <b>imperialisme</b> (menguasai bangsa lain, dengan atau tanpa menetap) dan <b>perdagangan</b>.</p>
      <p><b>Kolonialisme dan imperialisme.</b> Dari 1490-an empayar Eropah membawa bahasa, agama dan adat mereka ke seluruh dunia, melalui penempatan semula (peneroka) dan dengan memaksakannya ke atas yang dijajah (sekolah, gereja, mahkamah dan pejabat yang beroperasi dalam bahasa penjajah). Hasilnya terdapat pada peta hari ini: pada peta ini bahasa Inggeris ialah bahasa rasmi di ${CO.english.length} negara, Sepanyol atau Portugis di ${CO.iberian.length}, dan Perancis di ${CO.french.length}. Misi Sepanyol menukar agama sebahagian besar Amerika kepada Katolik; pemerintahan British menjadikan bahasa Inggeris bahasa pentadbiran di India, Nigeria dan Kenya. Buruh kontrak yang dipindahkan British dari India ke Trinidad, Fiji dan Mauritius membawa agama Hindu bersama mereka.</p>
      <p><b>Perdagangan.</b> Pedagang menyebarkan idea selain barangan. Pedagang Islam membawa Islam di sepanjang Lautan Hindi ke pantai Swahili dan ke Indonesia, kini negara majoriti Islam terbesar; Laluan Sutera membawa agama Buddha ke China.</p>
      <p><b>Lingua franca.</b> Apabila orang yang berbeza bahasa mesti berurusan, mereka menggunakan <b>lingua franca</b>, bahasa bersama perdagangan dan diplomasi: <b>Swahili</b> di seluruh Afrika Timur, Latin di Eropah zaman pertengahan, Arab di seluruh dunia Islam, Rusia di Kesatuan Soviet, dan hari ini <b>bahasa Inggeris</b>, bahasa perniagaan, sains, penerbangan dan internet.</p>
      <p><b>Pidgin, kreol dan kreolisasi.</b> Di tempat penjajah, pedagang dan pekerja yang diperhambakan atau terikat kontrak bertemu, bahasa campuran ringkas, <b>pidgin</b>, tumbuh untuk komunikasi asas. Apabila kanak-kanak membesar bertutur dalam pidgin sebagai bahasa pertama mereka, ia menjadi <b>kreol</b> sepenuhnya: ${M.CREOLES.map(c => `${c.name} (berasaskan ${c.base}, ${c.where})`).join('; ')}. <b>Kreolisasi</b> ialah pencampuran budaya ini menjadi sesuatu yang baharu, dalam bahasa, muzik dan makanan.</p>
      <p>Rajah: laluan laut empayar dari London, Seville, Lisbon dan Paris; kemudian negara yang bahasa penjajahnya menjadi bahasa rasmi hari ini, ${red('red')} Inggeris, ${blue('blue')} Sepanyol atau Portugis, kelabu Perancis (jika ada dua, yang dituturkan lebih ramai orang; Perancis dikira jika kini bahasa “kerja”).</p>`,
    cam: MAP(ST.hist), lit: 'english', look: {}, scene: 'hist',
    fig: "Bahasa empayar",
  },
  {
    kicker: '3.6', title: "Punca kontemporari penyebaran", sub: "globalisasi, komunikasi dan dunia yang mengecil",
    body: `
      <p class="lede">Hari ini budaya tersebar kurang melalui kapal dan askar daripada melalui skrin. <b>Globalisasi</b>, saling hubungan ekonomi, politik dan budaya dunia yang semakin meningkat, telah menjadikan penyebaran lebih pantas dan lebih luas berbanding sebelum ini.</p>
      <p><b>Teknologi komunikasi.</b> Telefon, radio, televisyen, dan terutamanya <b>internet</b> dan <b>media sosial</b> membolehkan sesuatu ciri merentasi dunia dalam beberapa jam. Bahagian penduduk dunia dalam talian meningkat daripada ${M.val(M.INTERNET, 2005)}% pada 2005 kepada ${M.val(M.INTERNET, 2024)}% pada 2024 (ITU). Muzik pop Korea, anime Jepun dan filem Nigeria sampai terus kepada penonton global; bahasa Inggeris tersebar sebagai bahasa web.</p>
      <p><b>Pemampatan masa-ruang.</b> Apabila pengangkutan dan komunikasi bertambah pantas, tempat terasa lebih dekat: David Harvey menamakannya <b>pemampatan masa-ruang</b>, dan Donald Janelle mengukur <b>penumpuan masa-ruang</b>, pengecilan masa perjalanan antara tempat. Jarak relatif antara tempat mengecil walaupun jarak mutlak tidak. Satu akibatnya ialah <b>kesan jarak</b> yang lebih lemah: sesuatu tren boleh muncul di Seoul dan São Paulo serentak.</p>
      <table class="data">
        <tr><th>era</th><th>perjalanan biasa terpantas</th><th>kelajuan</th></tr>
        ${M.ERAS.map(r => `<tr><td>${r.era}</td><td>${r.how}</td><td>${r.text}</td></tr>`).join('')}
      </table>
      <p>(Harvey, 1989, mengikut McHale.)</p>
      <p><b>Pembandaran.</b> Bandar ialah tempat penyebaran berlaku paling pantas: padat, pelbagai, bersambung dengan bandar lain. Bahagian bandar dunia meningkat daripada kira-kira ${M.URBAN[1950]}% pada 1950 kepada ${M.URBAN[2018]}% pada 2018 dan diunjurkan mencapai ${M.URBAN[2050]}% menjelang 2050 (PBB). Pendatang ke bandar menukar budaya rakyat kepada budaya popular, dan membawa ciri mereka sendiri ke bandar.</p>
      <p><b>Hasilnya.</b> Globalisasi mendorong ke arah <b>penumpuan budaya</b>, budaya menjadi semakin serupa (jenama, rancangan dan fesyen yang sama di mana-mana), tetapi juga mencetuskan <b>perbezaan</b> dan penentangan: kerajaan melindungi bahasa dan media kebangsaan, dan masyarakat menghidupkan semula tradisi setempat. Global dan tempatan bercampur menjadi <b>glokalisasi</b>: produk global yang disesuaikan dengan budaya tempatan.</p>
      <p>Rajah: empat glob, masing-masing sebesar masa yang diambil untuk mengelilingi dunia pada eranya; dan bahagian ${red('red')} orang dalam talian, 2005–2024.</p>`,
    cam: { target: [ST.now - 1.4, 2.8, 0], az: 0, el: 8, dist: 64 }, lit: 'globes', look: {}, scene: 'now',
    fig: "Dunia yang mengecil",
  },
  {
    kicker: '3.7', title: "Penyebaran agama dan bahasa", sub: "keluarga, cabang, pusat asal dan laluan",
    body: `
      <p class="lede">Bahasa dan agama ialah ciri paling mendalam yang dibawa sesuatu budaya, dan peta mereka sekarang ialah rekod cara ia tersebar.</p>
      <p><b>Keluarga bahasa.</b> Bahasa dikelompokkan mengikut keturunan bersama: <b>keluarga</b> (Indo-Eropah), <b>cabang</b>nya (Germanik, Romawi), <b>kumpulan</b>nya (Germanik Barat), dan bahasa itu sendiri (Inggeris, Jerman). <b>Indo-Eropah</b> ialah keluarga terbesar mengikut penutur, dituturkan oleh hampir separuh manusia; kemudian <b>Sino-Tibet</b> (bahasa Cina, Tibet, Burma), kemudian Niger-Congo, Afro-Asia (Arab, Ibrani, Amharic), Austronesia (Indonesia, Melayu, Tagalog, Malagasi), Dravida (Tamil, Telugu) dan lain-lain.</p>
      <p><b>Pusat asal Indo-Eropah</b> dipertikaikan. <b>Hipotesis Kurgan</b> meletakkannya di stepa utara Laut Hitam dan Laut Kaspia kira-kira 4000–3000 SM, disebarkan oleh penternak berkuda, sebahagiannya melalui penaklukan. <b>Hipotesis Anatolia</b> meletakkannya di Anatolia (Turki) lebih awal, disebarkan secara aman bersama pertanian. Selepas 1492, penjajahan membawanya melalui penempatan semula ke Amerika, Siberia, Australia dan New Zealand.</p>
      <p><b>Bahasa Inggeris</b> ialah bahasa Germanik Barat yang dibawa ke Britain oleh orang Angle, Saxon dan Jute pada 400-an; penaklukan Norman pada 1066 menambah beribu-ribu perkataan Perancis. ${nIE} daripada sepuluh bahasa dengan penutur terbanyak ialah Indo-Eropah:</p>
      <table class="data">
        <tr><th>bahasa</th><th>keluarga</th><th>penutur (juta)</th></tr>
        ${M.TOP.map(r => `<tr><td>${r.lang}</td><td>${r.fam}</td><td>${n(r.m)}</td></tr>`).join('')}
      </table>
      <p>(Ethnologue, 2023, bahasa pertama dan kedua.)</p>
      <p><b>Agama universal dan etnik.</b> Agama <b>universal</b> mencari penganut baharu di mana-mana: <b>Kristian</b>, <b>Islam</b>, <b>Buddha</b> dan <b>Sikhisme</b>. Masing-masing mempunyai pengasas dan pusat asal, dan masing-masing tersebar melalui penempatan semula (mubaligh, pendatang) dan pengembangan (hierarki, apabila pemerintah memeluknya: raja Armenia pada ${SP['Armenia'].b}, Vladimir dari Kyiv pada ${SP['Kyiv'].b}; berjangkit, melalui perdagangan). Agama <b>etnik</b> terikat pada sesuatu bangsa dan tanah air dan jarang mencari penganut baharu: <b>Hindu</b> (kebanyakan penganutnya tinggal di India dan Nepal) dan <b>Yahudi</b> (tersebar di seluruh dunia melalui penempatan semula, diaspora, tetapi bukan melalui pertukaran agama).</p>
      <table class="data">
        <tr><th>agama</th><th>pusat asal</th><th>bermula</th><th>jenis</th></tr>
        ${M.HEARTHS.map(h => `<tr><td>${h.rel}</td><td>${h.place}</td><td>${h.when}</td><td>${h.kind}</td></tr>`).join('')}
      </table>
      <p><b>Cabang.</b> Kristian berpecah menjadi Ortodoks Timur dan Katolik Rom (1054) dan kemudian Protestan (dari 1517); Islam menjadi Sunni (kira-kira 87–90% umat Islam) dan Syiah (10–13%, kebanyakannya di Iran dan Iraq); Buddha menjadi Theravada (Sri Lanka dan tanah besar Asia Tenggara), Mahayana (Asia Timur) dan Vajrayana (Tibet).</p>
      <p>Rajah: Indo-Eropah (${red('red')}) tersebar dari pusat asal stepa merentas Eurasia, kemudian bersama penjajahan merentas lautan; ${blue('blue')} Sino-Tibet dan kelabu Afro-Asia; di belakang, pohon keluarga itu.</p>`,
    cam: EASEL(ST.lang), lit: 'ie', look: {}, scene: 'lang',
    fig: "Keluarga Indo-Eropah",
  },
  {
    kicker: '3.8', title: "Kesan penyebaran", sub: "asimilasi, akulturasi, sinkretisme dan multikulturalisme",
    body: `
      <p class="lede">Apabila budaya bertemu, melalui penghijrahan, penaklukan atau media, setiap satu boleh mengubah yang lain. Ahli geografi menamakan hasilnya mengikut berapa banyak setiap budaya yang kekal.</p>
      <ul>
        <li><b>Asimilasi</b>: sesuatu kumpulan melepaskan cirinya sendiri dan mengambil ciri budaya dominan sehingga tidak dapat dibezakan daripadanya. Selalunya dipaksa: dari 1879 Carlisle Indian Industrial School dan sekolah asrama yang mengikut modelnya mengambil kanak-kanak Orang Asli Amerika daripada keluarga mereka dan melarang bahasa dan agama mereka, menurut kata pengasasnya, Richard Henry Pratt, untuk “kill the Indian in him, and save the man.” Pendatang generasi ketiga yang hanya bertutur dalam bahasa Inggeris telah, dari segi bahasa, berasimilasi.</li>
        <li><b>Akulturasi</b>: sesuatu kumpulan menerima sebahagian ciri budaya lain sambil mengekalkan terasnya sendiri: pendatang yang belajar bahasa Inggeris dan berpakaian cara Amerika untuk bekerja tetapi mengekalkan agama, makanan dan perayaan mereka di rumah.</li>
        <li><b>Sinkretisme</b>: ciri dua budaya bercantum menjadi satu yang baharu. Santería di Cuba dan Vodou di Haiti mencampurkan agama Afrika Barat (Yoruba dan Fon) dengan Katolik; Día de los Muertos di Mexico menggabungkan upacara orang mati Mesoamerika dengan Hari Semua Roh Katolik; makanan Tex-Mex dan “Spanglish” juga bercampur.</li>
        <li><b>Multikulturalisme</b>: beberapa budaya hidup bersebelahan dalam satu masyarakat, masing-masing mengekalkan identitinya dalam kerangka sivik bersama. Kanada menjadikannya dasar kebangsaan pada ${M.CANADA.policy} dan undang-undang dalam Canadian Multiculturalism Act tahun ${M.CANADA.act}; bandar besar seperti Toronto, London dan New York bersifat multikultural dalam amalan.</li>
      </ul>
      <p><b>Penumpuan dan perbezaan.</b> <b>Penumpuan budaya</b> ialah budaya menjadi semakin serupa melalui hubungan dan penyebaran: jenama, muzik dan teknologi bersama dalam globalisasi. <b>Perbezaan budaya</b> ialah budaya menjauh antara satu sama lain, selalunya untuk melindungi identiti: orang Amish yang mengehadkan teknologi; Charter of the French Language Quebec (1977) yang mewajibkan bahasa Perancis pada papan tanda dan di sekolah; kuota Perancis untuk muzik berbahasa Perancis di radio.</p>
      <p>Hasilnya bukan peringkat yang tetap. Satu keluarga boleh berasimilasi dalam bahasa, berakulturasi dalam pakaian dan mengekalkan agamanya; dan budaya dominan juga berubah (bahasa Inggeris mengambil beribu-ribu perkataan daripada bangsa yang ditemuinya).</p>
      <p>Rajah: empat pertemuan bagi minoriti ${blue('blue')} dan majoriti ${red('red')} yang sama, setiap ciri sebuah blok (${M.TRAITS.join(', ')}). Dalam asimilasi semua ${M.OUTCOMES[0].swap.length} bertukar merah; dalam akulturasi hanya ${list(M.OUTCOMES[1].swap.map(j => M.TRAITS[j]))}; dalam sinkretisme ${list(M.OUTCOMES[2].blend.map(j => M.TRAITS[j]))} bercampur; dalam multikulturalisme tiada apa yang dilepaskan, dan kerangka sivik bersama terbentuk di bawah kedua-duanya. (Hipotesis.)</p>`,
    cam: { target: [ST.effects + 0.4, 1.2, 0.4], az: 0, el: 20, dist: 64 }, lit: 'syncretism', look: {}, scene: 'effects',
    fig: "Empat hasil hubungan budaya",
  },
];

const spreadFacts = s => { const y = M.coverYear(s.c), k = M.spreadNow(y); return [['year', M.yr(y)], ["ketibaan terkini", k ? `${H(k.rel).rel} ke ${k.to}, ${M.yr(k.b)}` : '—'], ["laluan dilukis", `${M.spreadCount(y)} of ${M.SPREAD.length}`]]; };
const diffPlate = d => ({ text: `Penyebaran ${d.name} (${d.kind}): ${d.rule}. Contohnya: ${d.ex}.`, facts: s => [['adopted', `${M.adopted(s.c, d)} daripada ${M.TOWN_N} pekan`], ['hearth', `pekan yang berada pada kedudukan ${d.hearth.rank} mengikut saiz`]] });
const outPlate = (o, k) => ({ text: `${o.name}: ${o.text}.`, facts: s => [["ciri berubah", `${M.effCount(s.c, k)} of ${M.TRAITS.length}`], ['kept', M.TRAITS.filter(t => ![...o.swap, ...o.blend].includes(M.TRAITS.indexOf(t))).join(', ') || 'none']] });
const langPlate = (k, text) => ({ text, facts: () => [["negara pada peta", `${CO[k].length}`], ["contohnya", CO[k].slice(0, 4).join(', ')]] });

export const PLATES = {
  spread: { text: "Agama universal tersebar dari pusat asalnya, setiap laluan dilukis hingga ketibaan bertarikhnya: melalui mubaligh, pedagang, penaklukan dan pertukaran agama pemerintah, dan selepas 1492 melalui penjajahan.", facts: spreadFacts },
  hearths: { text: "Pusat asal empat agama universal, masing-masing dengan pengasas: Buddha di Bodh Gaya, Kristian di Baitulmaqdis dan Galilee, Islam di Mekah, Sikhisme di Punjab.", facts: () => M.HEARTHS.filter(h => h.kind === 'universalizing').map(h => [h.rel, `${h.place}, ${h.when}`]) },
  ethnic: { text: "Agama etnik kebanyakannya kekal berhampiran pusat asalnya: Hindu di Asia Selatan (India dan Nepal ditunjukkan), Yahudi di Levant, dibawa ke luar negara oleh diaspora tetapi bukan dengan mencari penganut baharu.", facts: () => M.HEARTHS.filter(h => h.kind === 'ethnic').map(h => [h.rel, `${h.place}, ${h.when}`]) },
  ...Object.fromEntries(M.FOLK.villages.map((v, i) => [v.key, { text: `Rumah tradisional pusat asal ${v.name} (Kniffen, 1965): ${v.house}. Dibina dengan tangan daripada bahan setempat, ia berbeza daripada rumah pusat asal lain tetapi kurang berubah dari semasa ke semasa.`, facts: s => [["rumah setempat yang masih berdiri", `${M.FOLK.per - [0, 1, 2].filter(k => M.folkSwap(s.c, i, k) > 0.5).length} of ${M.FOLK.per}`]] }])),
  tract: { text: "Rumah budaya popular: satu reka bentuk yang dibina secara besar-besaran, sama di setiap wilayah, tersebar pantas dan menggantikan gaya setempat (ketiadaan tempat).", facts: s => { const k = M.folkCounts(s.c); return [["rumah perumahan", `${k.pop} of ${k.all}`], ["rumah tradisional", `${k.folk} of ${k.all}`]]; } },
  layers: { text: "Pendudukan berurutan (Whittlesey): setiap penghuni sesuatu tempat meninggalkan satu lapisan budayanya pada landskap, dibina di atas lapisan sebelumnya.", facts: s => { const y = M.landYear(s.c); return [['year', `${Math.round(y)}`], ['layers', `${M.HS_USE.filter(r => r.from <= y).length} of ${M.HS_USE.length}`]]; } },
  hagia: { text: `Hagia Sophia, Istanbul, dibina untuk Justinian dan siap pada ${HS.built}: sebuah gereja, kemudian (dari ${HS.mosque}) masjid, kemudian (dari ${HS.museum}) muzium, dan sejak ${HS.again} sebuah masjid semula.`, facts: s => { const k = M.hsUse(M.landYear(s.c)); return [['now', k ? k.use : '—'], ['under', k ? k.who : '—']]; } },
  minarets: { text: "Empat menara yang ditambah oleh Uthmaniyah selepas 1453, dua yang terakhir direka oleh Sinan: tanda masjid pada gereja Byzantine.", facts: () => [['added', "dari Mehmed II hingga Selim II"], ["penaklukan", `${HS.mosque}`]] },
  uses: { text: "Kegunaannya pada garis masa, 500 hingga hari ini: gereja (biru, dengan katedral Latin tentera salib di bawah), masjid (merah), muzium (kelabu), masjid semula.", facts: () => M.HS_USE.map(r => [`${r.from}`, r.use]) },
  christian: { text: "Negara yang lebih separuh penduduknya beragama Kristian (Pew, 2010): Amerika, Eropah, Rusia, kebanyakan Afrika di selatan Sahel, Oceania dan Filipina.", facts: () => [["negara pada peta", `${M.MAJ.christian.length}`], ["Penganut Kristian, dunia 2020", `${S('christian').pct}%`]] },
  muslim: { text: "Negara yang lebih separuh penduduknya beragama Islam (Pew, 2010): Afrika Utara dan Sahel, Timur Tengah, Asia Tengah, Pakistan, Bangladesh, Malaysia dan Indonesia.", facts: () => [["negara pada peta", `${M.MAJ.muslim.length}`], ["Umat Islam, dunia 2020", `${S('muslim').pct}%`]] },
  dharmic: { text: "India dan Nepal yang majoritinya Hindu, dan Myanmar, Thailand, Laos, Kemboja, Sri Lanka dan Mongolia yang majoritinya Buddha (Pew, 2010).", facts: () => [["Majoriti Hindu", list(M.MAJ.hindu)], ["Majoriti Buddha", `${M.MAJ.buddhist.length} countries`], ["Penganut Hindu, dunia 2020", `${S('hindu').pct}%`]] },
  shares: { text: "Penduduk dunia mengikut agama pada 2020 (Pew Research Center, 2025): penganut Kristian dan Islam bersama lebih separuh; yang tidak berafiliasi suku.", facts: () => M.SHARES.map(r => [r.name, `${r.pct}%`]) },
  ...Object.fromEntries(M.DIFF.map(d => [d.key, diffPlate(d)])),
  english: langPlate('english', "Bahasa Inggeris sebagai bahasa rasmi: warisan Empayar British (dan Amerika Syarikat di Filipina dan Liberia), dan koloni peneroka yang menjadi negara berbahasa Inggeris."),
  iberian: langPlate('iberian', "Bahasa Sepanyol atau Portugis sebagai bahasa rasmi: warisan empayar Sepanyol dan Portugal, dari 1490-an, di Amerika Latin serta di Angola dan Mozambique."),
  french: langPlate('french', "Bahasa Perancis sebagai bahasa rasmi atau bahasa kerja: empayar Perancis di Afrika Barat dan Tengah serta Lautan Hindi, dan empayar Belgium di Congo."),
  globes: { text: "Dunia yang mengecil (Harvey, 1989): saiz setiap glob adalah berkadar dengan masa perjalanan pada kelajuan purata terbaik erannya. Perjalanan yang lebih pantas menjadikan dunia terasa lebih kecil: pemampatan masa-ruang.", facts: s => { const k = M.eraNow(s.c); return k < 0 ? [['era', '—']] : [['era', M.ERAS[k].era], ['by', M.ERAS[k].how], ["saiz berbanding 1500–1840", `1/${Math.round(M.ERAS[k].mph / M.ERAS[0].mph)}`]]; } },
  online: { text: "Bahagian penduduk dunia yang menggunakan internet (ITU, melalui Bank Dunia): saluran penyebaran terbaharu.", facts: s => { const y = M.nowYear(s.c); return [['year', `${Math.floor(y)}`], ['online', `${M.at(M.INTERNET, y).toFixed(0)}%`]]; } },
  ie: { text: "Indo-Eropah, mengikut bahasa utama setiap negara: tersebar merentas Eurasia dari pusat asalnya (stepa, atau Anatolia), kemudian melalui penjajahan dan penempatan ke Amerika, Siberia dan Oceania.", facts: () => [["sepuluh bahasa teratas di dalamnya", `${nIE} daripada 10`], ['branches', M.IE_TREE.slice(0, 4).map(b => b.branch.split(' ')[0]).join(', ')]] },
  sino: { text: "Sino-Tibet, keluarga kedua terbesar: bahasa Cina (terutamanya Mandarin), Tibet dan Burma.", facts: () => [["Penutur Mandarin", `${n(M.TOP.find(r => r.id === 'cmn').m)} million`]] },
  afro: { text: "Afro-Asia: bahasa Semitik (Arab, Ibrani, Amharic), bahasa Berber dan Kushitik (Somali) dan Hausa.", facts: () => [["Penutur bahasa Arab standard", `${M.TOP.find(r => r.id === 'arb').m} million`]] },
  tree: { text: "Pohon keluarga Indo-Eropah: Proto-Indo-Eropah, dibina semula daripada keturunannya, dan cabang-cabangnya dengan beberapa bahasa setiap satu.", facts: () => M.IE_TREE.map(b => [b.branch, b.langs]) },
  ...Object.fromEntries(M.OUTCOMES.map((o, k) => [o.key, outPlate(o, k)])),
};

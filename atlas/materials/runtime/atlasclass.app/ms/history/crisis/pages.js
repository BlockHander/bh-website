// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const yr = y => Math.floor(y);
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const [CL, NO, TH] = M.ESTATES;
const rev = s => M.REV.find(e => e.short === s);
const war = k => M.WARS[k];
const N = M.NAPOLEON, H = M.HAITI, VI = M.VIENNA, SD = M.SAINT_DOMINGUE;
// the empire's map, in world units (europe map, 28 wide at ST.empire / ST.vienna): for the cameras
const geo = (X, lon, lat) => [X + (lon - 18) * 0.4667, 0, -(lat - 48.5) * 0.6975];
const gainOf = k => M.GAINS.find(g => g.key === k);
const minard = `about ${n(M.MARCH.out)}`;

export const PAGES = [
  {
    kicker: "Unit 5", title: "Konflik, Krisis dan Reaksi", sub: "pada akhir abad ke-18, c. 1648–1815",
    body: `
      <p class="lede">Selama satu abad selepas Perdamaian Westphalia (${M.PERIOD.from}), kuasa-kuasa besar Eropah berperang kerana pewarisan, sempadan dan perdagangan, dan kos peperangan itu membebankan kerajaan yang paling kaya sekalipun. Pada 1789 beban itu meruntuhkan Perancis: monarki yang muflis memanggil golongan-golongannya bersidang, dan Revolusi Perancis berazam membentuk semula kerajaan, masyarakat dan agama berdasarkan prinsip Pencerahan. Napoleon Bonaparte kemudian membawa gagasannya, dan pemerintahan Perancis, merentasi sebahagian besar benua, sehingga gabungan kuasa Eropah mengalahkannya dan bertemu di Vienna untuk menyusun semula susunan lama.</p>
      <p>Unit ini mempunyai empat gagasan besar. Pertama, <b>persaingan perdagangan dan empayar</b>, terutamanya antara Britain dengan Perancis, mencetuskan beberapa perang dunia yang berlaku di Eropah dan tanah jajahan, dan Britain muncul sebagai kuasa Eropah terbesar. Kedua, <b>Revolusi Perancis</b> mencabar asas susunan politik dan sosial Eropah: ia menamatkan keistimewaan warisan, menasionalisasikan gereja, menghukum mati seorang raja dan membangkitkan tentera besar-besaran. Ketiga, <b>Napoleon</b>, yang mendakwa mempertahankan cita-cita Revolusi, mengenakan kawalan Perancis ke atas sebahagian besar Eropah, yang akhirnya mencetuskan penentangan nasionalis. Keempat, zaman itu melahirkan <b>reaksi</b>nya sendiri: konservatisme, pemulihan Kongres Vienna, dan cabaran Romantisisme terhadap akal Pencerahan.</p>
      <p>Rajah itu ialah Eropah tahun demi tahun dari ${M.EMP.y0} hingga Waterloo: ${red('red')} Perancis dan tanah yang dianeksasi kepadanya, diperintah dari Paris; ${blue('blue')} negara bergantung yang ditubuhkannya (republik saudara, kerajaan di bawah adik-beradik dan marsyal Napoleon, Konfederasi Rhine, Kadipaten Warsaw); kelabu negara yang terikat kepada Perancis sebagai sekutu selepas kekalahan. Sempadan hari ini mewakili sempadan lama: gambaran skematik tentang siapa memegang apa dan bila.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>5.1</td><td>Meletakkan negara abad ke-18 dalam konteks</td></tr>
        <tr><td>5.2</td><td>Kebangkitan pasaran global</td></tr>
        <tr><td>5.3</td><td>Kebangkitan Britain</td></tr>
        <tr><td>5.4</td><td>Revolusi Perancis</td></tr>
        <tr><td>5.5</td><td>Kesan Revolusi Perancis</td></tr>
        <tr><td>5.6</td><td>Kebangkitan, penguasaan dan kekalahan Napoleon</td></tr>
        <tr><td>5.7</td><td>Kongres Vienna</td></tr>
        <tr><td>5.8</td><td>Romantisisme</td></tr>
        <tr><td>5.9</td><td>Kesinambungan dan perubahan dalam negara abad ke-18</td></tr>
      </table>
      <p>Unit 5 merangkumi ${M.PERIOD.examShare} peperiksaan AP.</p>`,
    cam: { target: geo(ST.empire, 10, 47.5), az: 0, el: 62, dist: 50 }, lit: 'empire', look: { nap: 0 }, scene: 'empire',
    fig: "Eropah Napoleon, 1789–1815",
  },
  {
    kicker: '5.1', title: "Meletakkan Negara Abad ke-18 dalam Konteks", sub: "perang, hutang dan masyarakat bergolongan",
    body: `
      <p class="lede">Krisis akhir 1700-an tercetus daripada sistem negara Eropah yang dibina selepas ${M.PERIOD.from}. Negara berdaulat, yang tidak bertanggungjawab kepada kuasa yang lebih tinggi, bersaing untuk wilayah, perdagangan dan maruah; <b>keseimbangan kuasa</b> bermakna apabila satu negara menjadi terlalu kuat, yang lain bergabung menentangnya. Untuk terus bersaing, tentera darat dan laut menjadi semakin besar, dan hutang semakin banyak.</p>
      <p><b>Dua model kedaulatan.</b> Raja mutlak seperti Louis XIV dari Perancis mendakwa memerintah dengan hak ilahi, tanpa persetujuan parlimen, dan membina tentera tetap serta birokrasi untuk berbuat demikian. Di Britain dan Republik Belanda pula, kerajaan berperlembagaan memberi parlimen atau golongan negara kawalan ke atas cukai, yang, dengan menenangkan pemberi pinjaman, membolehkan negara-negara itu berhutang dengan murah. Pemerintah mutlak yang tercerahkan, seperti Frederick II dari Prusia, Catherine II dari Rusia dan Joseph II dari Austria, menerima pembaharuan yang digesa oleh para philosophe sambil mengekalkan kuasa mereka sendiri.</p>
      <p><b>Perang tanpa akhir.</b> Kuasa-kuasa besar berperang tentang siapa yang akan mewarisi takhta (Sepanyol pada 1701, Austria pada 1740), tentang tanah jajahan dan perdagangan, dan tentang Poland, yang dipecah-pecahkan oleh Rusia, Prusia dan Austria hingga lenyap pada 1772, 1793 dan 1795. Perang antara Britain dengan Perancis, yang berlaku di beberapa benua, ialah yang paling mahal (5.2, 5.3).</p>
      <p><b>Masyarakat rejim lama.</b> Sebahagian besar Eropah masih disusun sebagai <b>masyarakat bergolongan</b>: orang tergolong sejak lahir dalam golongan yang ditakrifkan oleh undang-undang dengan hak dan kewajipan berbeza. Di Perancis paderi membentuk Golongan Pertama dan bangsawan Golongan Kedua; semua orang lain, daripada jurubank kaya hingga buruh tanpa tanah, membentuk Golongan Ketiga. Dua golongan pertama sebahagian besarnya dikecualikan daripada cukai langsung utama, taille, yang dikenakan ke atas Golongan Ketiga, terutamanya petani, yang juga berhutang bayaran kepada tuan tanah mereka dan persepuluhan kepada gereja.</p>
      <table class="data">
        <tr><th>Perancis, kira-kira 1789 (anggaran)</th><th>bahagian penduduk</th><th>bahagian tanah</th><th>wakil pada 1789</th></tr>
        ${M.ESTATES.map(e => `<tr><td>${e.name} (${e.who.split(':')[0]})</td><td>kira-kira ${e.pop}%</td><td>kira-kira ${e.land}%</td><td>kira-kira ${e.deputies}</td></tr>`).join('')}
      </table>
      <p>Perancis mempunyai kira-kira ${M.FRANCE_POP} juta penduduk. Angka ahli sejarah tentang golongan-golongan itu berbeza, tetapi setiap anggaran menunjukkan minoriti kecil yang beristimewa memegang bahagian tanah yang besar dan banyak kuasa.</p>
      <p><b>Idea baharu dan tekanan baharu.</b> Penulis Pencerahan mempersoalkan keistimewaan, hak ilahi dan kuasa gereja, dan khalayak pembaca yang semakin besar di salon, kedai kopi dan akhbar membahaskan idea mereka. Golongan borjuasi yang makmur membenci disisihkan daripada kehormatan dan jawatan yang dikhaskan untuk bangsawan. Sementara itu pertambahan penduduk menaikkan harga makanan. Tekanan jangka panjang ini, bersama krisis fiskal jangka pendek pada 1780-an, melahirkan Revolusi Perancis, dan revolusi, perang dan pemberontakan akan menunjukkan <b>kuasa emosi politik massa dan nasionalisme</b>.</p>
      <p>Rajah itu ialah Perancis menjelang 1789: satu buah catur bagi setiap setengah peratus penduduk (${blue('blue')} paderi, kelabu bangsawan, ${red('red')} Golongan Ketiga), tanah yang dimiliki setiap golongan, dan wakil mereka di Estates-General, tempat pengundian mengikut golongan memberi setiap golongan satu undi. Kemudian Golongan Ketiga, disertai ramai paderi, keluar untuk membentuk Dewan Kebangsaan.</p>`,
    cam: { target: [ST.estates, 0.6, 0.3], az: 0, el: 34, dist: 40 }, lit: 'third_people', look: {}, scene: 'estates',
    fig: "Tiga golongan Perancis, 1789",
  },
  {
    kicker: '5.2', title: "Kebangkitan Pasaran Global", sub: "gula, hamba, rempah dan kuasa laut",
    body: `
      <p class="lede">Pada 1600-an dan 1700-an, perkembangan perdagangan Eropah mengikat dunia menjadi satu rangkaian ekonomi. Kuasa laut, mula-mula Portugal dan Sepanyol, kemudian Republik Belanda, Britain dan Perancis, bersaing untuk keuntungan perdagangan jarak jauh, dan persaingan perdagangan mereka membentuk diplomasi dan peperangan mereka.</p>
      <p><b>Merkantilisme.</b> Negara percaya bahawa kekayaan dunia terhad dan sesebuah negara menjadi kaya dengan menjual lebih daripada membeli. Tanah jajahan harus membekalkan bahan mentah dan membeli barangan buatan negara induk; kapal asing harus ditutup. <b>Akta Navigasi</b> England pada ${M.BRITAIN.navAct} menghendaki barangan yang memasuki England atau tanah jajahannya dibawa dalam kapal Inggeris (atau kapal negara pengeluar), satu tamparan langsung kepada perdagangan pengangkutan Belanda, dan membawa kepada tiga <b>Perang Inggeris–Belanda</b> (1652–1654, 1665–1667, 1672–1674). Pada 1664 orang Inggeris merampas New Amsterdam, yang menjadi New York.</p>
      <p><b>Syarikat bercagar.</b> Pedagang mengumpulkan modal dalam syarikat saham bersama yang bercagar dan bermonopoli daripada raja atau negara: Syarikat Hindia Timur Inggeris (1600) dan Syarikat Hindia Timur Belanda (VOC, 1602), yang paling berkuasa, yang mempunyai armada dan tenteranya sendiri dan boleh berperang dan membuat perjanjian di Asia.</p>
      <p><b>Ekonomi Atlantik.</b> Tanah jajahan ladang di Caribbean dan Brazil menanam gula, dan kemudian tembakau, kopi, nila dan kapas, dengan buruh hamba Afrika. Kapal membawa barangan buatan Eropah dan senjata api ke Afrika Barat, orang yang diperhambakan merentasi Atlantik (Middle Passage), dan barangan ladang pulang ke Eropah: <b>perdagangan segi tiga</b>. Kira-kira ${M.SLAVE_TRADE.embarked} juta orang Afrika dipaksa menaiki kapal hamba antara ${M.SLAVE_TRADE.from} dengan ${M.SLAVE_TRADE.to}, dan 1700-an ialah abad paling sibuk perdagangan itu; Britain ialah pengangkut terbesarnya. Pada Perdamaian Utrecht (1713) Britain memperoleh <b>asiento</b>, hak membekalkan orang Afrika yang diperhambakan kepada tanah jajahan Sepanyol, selama ${M.BRITAIN.asientoYears} tahun. Saint-Domingue Perancis menjadi tanah jajahan terkaya di dunia.</p>
      <p><b>Persaingan di Asia.</b> Portugis datang dahulu, ke Goa dan Melaka; Belanda merampas Melaka (1641) dan Ceylon (1658) daripada mereka dan, dari Batavia di Jawa (diasaskan 1619), membina kawalan ke atas kepulauan rempah yang menjadi Hindia Timur Belanda. Syarikat Hindia Timur British dan Perancis bersaing di India; selepas kemenangan Robert Clive di Plassey (1757), syarikat British menguasai Bengal dan hasilnya (1765), dan menjelang awal 1800-an ia memerintah atau mendominasi sebahagian besar India. Persaingan Portugis, Belanda, Perancis dan British dengan itu berakhir dengan <b>penguasaan British di India dan kawalan Belanda ke atas Hindia Timur</b>.</p>
      <table class="data">
        <tr><th>perdagangan</th><th>laluan</th></tr>
        ${M.ROUTES.map(r => `<tr><td>${r.short}</td><td>${r.name.split(': ')[1] || r.name.split('Company: ')[1] || r.name}</td></tr>`).join('')}
      </table>
      <p><b>Pengguna dan modal.</b> Gula, teh, kopi, tembakau dan kain kapas India bertukar daripada barangan mewah menjadi barangan harian bagi ramai orang Eropah. Bandar pelabuhan seperti Liverpool, Nantes, Bordeaux dan Amsterdam menjadi kaya, dan keuntungan perdagangan membiayai perbankan dan, kemudian, perindustrian.</p>
      <p>Rajah itu ialah dunia dari ${M.GLOBE.y0} hingga ${M.GLOBE.y1}, tanah jajahan setiap kuasa laut naik apabila diperoleh dan tenggelam apabila hilang: ${red('red')} Britain, ${blue('blue')} Perancis, kelabu Belanda; laluan perdagangan merentasinya, sebuah kapal menaiki setiap satu.</p>`,
    cam: { target: [ST.globe - 1.5, 0, 0.6], az: 0, el: 70, dist: 80 }, lit: 'rt_tri_brit', look: { trade: 1, rival: 0 }, scene: 'globe',
    fig: "Perdagangan kuasa laut",
  },
  {
    kicker: '5.3', title: "Kebangkitan Britain", sub: "Perang Seratus Tahun kedua, 1689–1815",
    body: `
      <p class="lede">Dari ${M.BRITAIN.hundredYears[0]} hingga ${M.BRITAIN.hundredYears[1]} Britain dan Perancis berperang tujuh perang besar, begitu banyak sehingga ahli sejarah menyebut zaman itu “Perang Seratus Tahun kedua.” Persaingan mereka melahirkan perang dunia yang berlaku di Eropah dan di tanah jajahan, dan ia berakhir dengan Britain menggantikan Perancis sebagai kuasa Eropah terbesar.</p>
      <table class="data">
        <tr><th>perang</th><th>perdamaian</th><th>apa yang berubah</th></tr>
        ${M.WARS.map(w => `<tr><td>${w.name}, ${w.a}–${w.b}</td><td>${w.peace}</td><td>${w.moved}</td></tr>`).join('')}
      </table>
      <p><b>Perang Tujuh Tahun</b> (${war(3).a}–${war(3).b}) ialah pusingan penentu. Berlaku di Eropah (tempat Prusia, sekutu Britain, bertahan menentang Austria, Perancis dan Rusia), di Amerika Utara (tempat ia bermula sebagai Perang Perancis dan India) dan di India, ia berakhir dengan kemenangan Britain. Melalui Perjanjian Paris (1763) Perancis menyerahkan Kanada dan semua tanahnya di timur Mississippi kepada Britain dan Louisiana di baratnya kepada Sepanyol; di India ia hanya mengekalkan pos perdagangan tanpa kubu.</p>
      <p><b>Pembalasan Perancis, dan harganya.</b> Untuk melemahkan Britain, Perancis menyokong <b>Revolusi Amerika</b>, menyertai perang pada 1778; di Yorktown (1781) armada dan tentera Perancis membantu memaksa penyerahan British. Amerika Syarikat memenangi kemerdekaan (1783), tetapi Perancis memperoleh sedikit, dan perang itu menelan belanja ${M.CRISIS.americanWar}, dibiayai dengan pinjaman. Menjelang 1788 membayar hutang memakan ${M.CRISIS.debtShare} belanjawan diraja: krisis fiskal yang membawa terus kepada 1789.</p>
      <p><b>Mengapa Britain menang.</b></p>
      <table class="data">
        <tr><th>kelebihan</th><th>Britain</th><th>Perancis</th></tr>
        <tr><td>wang</td><td>“revolusi kewangan”: Bank of England (${M.BRITAIN.bank}) dan hutang negara yang disokong cukai Parlimen, jadi pinjaman murah</td><td>sistem cukai yang penuh pengecualian; mahkota berhutang dengan mahal dan mungkir</td></tr>
        <tr><td>laut</td><td>sebuah pulau, tidak memerlukan tentera darat yang besar; tentera laut yang terkuat</td><td>kuasa darat yang terpaksa berperang di sempadan dan di laut serentak</td></tr>
        <tr><td>perdagangan</td><td>perdagangan yang berkembang dan, dari akhir 1700-an, industri untuk dicukai</td><td>ekonomi yang besar, tetapi lebih banyak berasaskan tanah</td></tr>
        <tr><td>sekutu</td><td>membayar subsidi kepada sekutu di benua (Prusia, Austria) untuk memerangi Perancis di Eropah</td><td>sering berhadapan dengan gabungan</td></tr>
      </table>
      <p>Pada ${M.BRITAIN.union} England dan Scotland bersatu sebagai Great Britain (dan dengan Ireland pada ${M.BRITAIN.union2}). Dalam perang menentang Perancis Revolusi dan Napoleon, Britain ialah satu-satunya kuasa besar yang berperang hampir sepanjang masa; kemenangan Nelson di Nil (1798) dan Trafalgar (1805) mengekalkan penguasaan laut, dan wang British membiayai gabungan demi gabungan. Menjelang 1815 Britain memiliki empayar terbesar di dunia dan, dengan bermulanya Revolusi Perindustriannya, ekonomi terkuat.</p>
      <p>Rajah itu ialah peta dunia yang sama dengan pertempuran persaingan itu sebagai pin, masing-masing naik pada tahunnya: ${red('red')} kemenangan British, ${blue('blue')} kemenangan Perancis atau sekutunya. Perhatikan New France bertukar merah pada ${war(3).b}, dan tiga belas tanah jajahan meninggalkan peta pada 1783.</p>`,
    cam: { target: [ST.globe - 3, 0, -1.2], az: 0, el: 70, dist: 70 }, lit: 'col_brit', look: { trade: 0, rival: 1 }, scene: 'globe',
    fig: "Britain menentang Perancis, 1650–1815",
  },
  {
    kicker: '5.4', title: "Revolusi Perancis", sub: "daripada Estates-General hingga Brumaire, 1789–1799",
    body: `
      <p class="lede">Revolusi Perancis berpunca daripada sebab sosial dan politik jangka panjang serta idea Pencerahan, yang dicetuskan oleh krisis fiskal dan ekonomi jangka pendek. Dalam sepuluh tahun ia beralih daripada monarki berperlembagaan kepada republik radikal dan Zaman Keganasan, kemudian kembali kepada rejim yang lebih sempit yang berakhir dengan rampasan kuasa seorang jeneral.</p>
      <p><b>Punca.</b> Jangka panjang: masyarakat bergolongan istimewa (5.1), rungutan petani yang terbeban dengan cukai, bayaran dan persepuluhan, dan golongan borjuasi yang disisihkan daripada kehormatan; idea Pencerahan tentang hak asasi dan kedaulatan rakyat. Jangka pendek: hutang mahkota, yang membengkak akibat penglibatan Perancis dalam Revolusi Amerika; bangsawan yang enggan membayar cukai baharu (Perhimpunan Tokoh, ${M.CRISIS.notables}); dan tuaian buruk 1788, yang menaikkan harga roti ke paras tertinggi dalam beberapa dekad pada musim panas 1789.</p>
      <p><b>Fasa liberal (sederhana), 1789–1792.</b> Estates-General bersidang di Versailles pada 5 Mei 1789. Apabila golongan beristimewa berkeras mengundi mengikut golongan, Golongan Ketiga mengisytiharkan dirinya <b>Dewan Kebangsaan</b> (17 Jun) dan bersumpah dengan <b>Ikrar Gelanggang Tenis</b> untuk tidak bubar sehingga Perancis mempunyai perlembagaan. Penduduk Paris menyerbu Bastille (14 Julai); di luar bandar “Ketakutan Besar” menyebabkan petani membakar rekod manor. Pada malam 4 Ogos Dewan memansuhkan bayaran feudal dan keistimewaan warisan, dan pada 26 Ogos ia mengeluarkan <b>Perisytiharan Hak Manusia dan Warganegara</b>: kesamaan di sisi undang-undang, kedaulatan rakyat, kebebasan bersuara dan beragama. Kemudian ia merampas dan menjual tanah gereja, menasionalisasikan gereja melalui <b>Perlembagaan Sivil Paderi</b> (1790), yang menjadikan paderi pekerja kerajaan yang dipilih, menggantikan wilayah lama dengan ${M.DEPARTMENTS} <b>jabatan</b>, dan menulis <b>Perlembagaan 1791</b>: monarki berperlembagaan dengan Dewan Perundangan yang dipilih dan hak mengundi terhad kepada lelaki yang membayar jumlah cukai tertentu.</p>
      <p><b>Fasa radikal, 1792–1794.</b> Perang dengan Austria dan Prusia (April 1792) dan percubaan raja melarikan diri ke Varennes (1791) memusnahkan kepercayaan terhadap monarki. Orang ramai Paris menyerbu Tuileries (10 Ogos 1792); Konvensyen Kebangsaan yang baharu, dipilih oleh semua lelaki dewasa, mengisytiharkan republik, dan Louis XVI dihukum dengan guillotine (21 Januari 1793). Golongan <b>Jacobin</b>, diketuai Maximilien Robespierre bersama Georges Danton dan wartawan Jean-Paul Marat, menyingkirkan saingan mereka, golongan Girondin. <b>Jawatankuasa Keselamatan Awam</b> membalas perang di luar negara dan pemberontakan di dalam negara (Vendée, bandar-bandar federalis) dengan <b>Zaman Keganasan</b>: Undang-undang Orang Disyaki, tribunal revolusi, guillotine. Ia <b>menetapkan harga dan gaji</b> (Maksimum Am) dan melaksanakan <b>de-Kristianisasi</b>: kalendar baharu bermula dari republik, gereja ditutup, pemujaan Akal. <b>Levée en masse</b> (Ogos 1793) mewajibkan seluruh bangsa berkhidmat: setiap lelaki bujang berumur ${M.LEVEE.ages[0]} hingga ${M.LEVEE.ages[1]} dipanggil. Tentera besar-besaran ini berusaha membawa perubahan Revolusi ke seluruh Eropah. Pada Februari 1794 Konvensyen memansuhkan perhambaan di tanah jajahan.</p>
      <table class="data">
        <tr><th>${n(M.GREER.total)} hukuman mati Zaman Keganasan, mengikut kelas</th><th>%</th></tr>
        ${M.GREER.rows.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p>(Donald Greer, 1935; hanya hukuman rasmi, bukan mereka yang mati dalam penjara atau dalam perang saudara di Vendée. Selebihnya berkelas tidak diketahui.) Kebanyakan mangsa Zaman Keganasan ialah rakyat biasa, bukan bangsawan atau paderi.</p>
      <p><b>Thermidor dan Directory, 1794–1799.</b> Apabila Zaman Keganasan menyerang Danton dan penyokongnya sendiri, Konvensyen menumbangkan Robespierre pada 9 Thermidor (27 Julai 1794) dan menghukumnya dengan guillotine keesokan harinya. Perlembagaan baharu menubuhkan <b>Directory</b> (1795), pihak eksekutif lima orang dan badan perundangan yang dipilih oleh pemilik harta. Lemah, rasuah dan bergantung pada tentera, ia tumbang akibat rampasan kuasa Napoleon pada 18 Brumaire (9 November 1799).</p>
      <p><b>Wanita dalam Revolusi.</b> Wanita menyertai fasa awal dengan penuh semangat: wanita pasar mengetuai <b>Perarakan Oktober ke Versailles</b> (5–6 Oktober 1789) yang membawa keluarga diraja ke Paris. <b>Olympe de Gouges</b> menjawab Hak Manusia dengan Perisytiharan Hak Wanita dan Warganegara Wanita (1791). <b>Persatuan Wanita Republikan Revolusioner</b> (1793) menuntut hak menyandang senjata. Perceraian disahkan (1792) dan anak perempuan diberi hak pusaka yang sama; tetapi pada Oktober 1793 Konvensyen mengharamkan kelab politik wanita, de Gouges dihukum dengan guillotine, dan kewarganegaraan dalam republik dihadkan kepada lelaki.</p>
      <p>Rajah itu ialah dekad itu pada satu jalur: ${blue('blue')} fasa liberal, ${red('red')} republik radikal dan Zaman Keganasan, kelabu Thermidor dan Directory; tindakan dewan naik di atas garisan, orang ramai, wanita dan perang tergantung di bawahnya. Di sebelahnya bilah guillotine jatuh bersama setiap satu daripada empat hukuman mati: raja, permaisuri, Danton dan Robespierre.</p>`,
    cam: { target: [ST.terror + 0.6, 1.2, 0], az: 0, el: 12, dist: 66 }, lit: 'revstrip', look: {}, scene: 'terror',
    fig: "Revolusi, 1789–1799",
  },
  {
    kicker: '5.5', title: "Kesan Revolusi Perancis", sub: "Haiti, dan pertikaian tentang Revolusi",
    body: `
      <p class="lede">Cita-cita Revolusi merebak jauh melangkaui Perancis. Ramai terilham oleh penekanannya pada kesamaan dan hak asasi manusia; yang lain mengutuk keganasannya dan sikapnya yang tidak menghiraukan kuasa tradisional. Di Caribbean cita-citanya mengilhamkan pemberontakan hamba yang paling berjaya dalam sejarah.</p>
      <p><b>Haiti.</b> Saint-Domingue, tanah jajahan terkaya Perancis, menghasilkan sebahagian besar gula dan kopi Eropah. Pada 1789 ia mempunyai kira-kira ${n(SD.enslaved)} orang yang diperhambakan, kira-kira ${n(SD.white)} orang kulit putih dan kira-kira ${n(SD.free)} orang bebas berwarna (anggaran berbeza-beza). Orang bebas berwarna menuntut hak sama rata yang dijanjikan Hak Manusia; pada Ogos ${yr(H.revolt)} orang yang diperhambakan bangkit memberontak. <b>Toussaint L’Ouverture</b>, bekas hamba, menjadi jeneral utama revolusi itu; Perancis memansuhkan perhambaan di tanah jajahannya pada ${yr(H.abolition)}, dan Toussaint memerintah tanah jajahan itu. Apabila Napoleon menghantar tentera di bawah abang iparnya Leclerc (${yr(H.leclerc)}) untuk memulihkan kawalan Perancis, Toussaint ditangkap dan mati dalam penjara Perancis (${yr(H.toussaintDied)}); demam kuning dan penentangan yang dipimpin Jean-Jacques Dessalines memusnahkan tentera Perancis. Pada 1 Januari ${yr(H.independence)} Dessalines mengisytiharkan negara merdeka <b>Haiti</b>, negara pertama yang diasaskan oleh bekas hamba.</p>
      <p><b>Pertikaian dalam bentuk cetakan.</b> Revolusi mencetuskan perang buku yang mengasaskan ideologi politik moden:</p>
      <table class="data">
        <tr><th>tahun</th><th>pengarang, karya</th><th>hujah</th></tr>
        ${M.DEBATE.map(b => `<tr><td>${yr(b.y)}</td><td>${b.who}, <i>${b.title}</i></td><td>${b.side ? red('for') : blue('against')}: ${b.idea}</td></tr>`).join('')}
      </table>
      <p><b>Edmund Burke</b>, seorang Whig British yang pernah membela peneroka Amerika, memberi amaran dalam <i>Reflections</i> (1790), sebelum Zaman Keganasan, bahawa revolusi yang dibina atas hak abstrak dan penghinaan terhadap institusi warisan akan berakhir dengan keganasan dan kediktatoran. Masyarakat, hujahnya, ialah perkongsian antara yang telah mati, yang hidup dan yang belum lahir, dan patut diperbaiki perlahan-lahan, bukan dirobohkan. Bukunya menjadi teks pengasas <b>konservatisme</b> moden. <b>Thomas Paine</b> menjawab dalam <i>Rights of Man</i> bahawa tiada generasi boleh mengikat generasi seterusnya, dan <b>Mary Wollstonecraft</b> menjawab Burke dan kemudian melanjutkan hujah itu kepada wanita. Di benua, <b>Joseph de Maistre</b> melihat Revolusi sebagai hukuman ilahi dan menyeru supaya takhta dan mazbah dipulihkan.</p>
      <p><b>Ilham dan penindasan.</b> Golongan radikal di Britain, Ireland dan negeri-negeri Jerman dan Itali menubuhkan kelab dan berutus surat dengan Paris; United Irishmen bangkit pada 1798 dengan bantuan Perancis. Kerajaan membalas dengan penindasan: Britain menggantung habeas corpus (1794) dan mengharamkan perhimpunan penghasut (1795). Tentera Revolusi menubuhkan republik saudara di Belanda, Switzerland dan Itali, yang menyebarkan undang-undang dan cita-citanya, tetapi juga cukai dan rampasan hasilnya.</p>
      <p>Rajah itu ialah pertikaian sebagai dua timbunan buku, masing-masing jatuh pada tahunnya: ${red('red')} kawan Revolusi, ${blue('blue')} pengkritiknya, bendera tiga warna di antara mereka. Pada ${yr(H.flag)} bendera Haiti naik di belakangnya, mengikut tradisi bendera tiga warna dengan warna putihnya dikoyakkan.</p>`,
    cam: { target: [ST.debate, 1.4, 0], az: 0, el: 16, dist: 29 }, lit: 'burke', look: {}, scene: 'debate',
    fig: "Kawan dan pengkritik Revolusi",
  },
  {
    kicker: '5.6', title: "Kebangkitan, Penguasaan dan Kekalahan Napoleon", sub: "waris Revolusi, penguasa Eropah, dan kejatuhannya",
    body: `
      <p class="lede">Napoleon Bonaparte, seorang pegawai artileri Corsica yang naik dalam perang revolusi, merampas kuasa pada ${yr(N.brumaire)} dan memerintah Perancis sehingga 1815. Dia melaksanakan pembaharuan dalam negeri yang kekal sambil mengekang hak di sebalik tabir institusi perwakilan, dan tenteranya menyebarkan cita-cita Revolusi ke seluruh Eropah, sehingga empayarnya mencetuskan nasionalisme yang membantu meruntuhkannya.</p>
      <p><b>Kebangkitan.</b> Napoleon terkenal kerana menawan semula Toulon (1793), menakluki Itali utara (1796–1797) dan menyerang Mesir (1798). Dalam rampasan kuasa 18 Brumaire (9 November 1799) dia menjadikan dirinya Konsul Pertama; plebisit meluluskan perlembagaannya, menjadikannya konsul seumur hidup (${N.plebiscite}) dan maharaja: dia memahkotakan dirinya di Notre-Dame pada 2 Disember 1804.</p>
      <table class="data">
        <tr><th>pembaharuan</th><th>apa yang dilakukannya</th></tr>
        <tr><td>Kanun Sivil (${yr(N.code)})</td><td>satu undang-undang untuk seluruh Perancis: kesamaan di sisi undang-undang, hak milik, berakhirnya keistimewaan feudal, kebebasan beragama; juga kuasa suami ke atas isterinya dan kuasa bapa ke atas anak-anaknya</td></tr>
        <tr><td>Konkordat (${yr(N.concordat)})</td><td>damai dengan paus: Katolik diiktiraf sebagai agama kebanyakan orang Perancis; tanah gereja kekal terjual; negara melantik biskop</td></tr>
        <tr><td>kerjaya terbuka kepada bakat</td><td>kenaikan pangkat berdasarkan merit, bukan kelahiran, dalam tentera dan negara; Legion of Honor (1802)</td></tr>
        <tr><td>pendidikan</td><td>sekolah menengah negeri (lycée, 1802) untuk melatih pegawai tentera dan pegawai kerajaan</td></tr>
        <tr><td>birokrasi berpusat</td><td>prefek, dilantik di Paris, mentadbir setiap jabatan; Bank of France (1800) menstabilkan mata wang</td></tr>
      </table>
      <p><b>Hak dikekang.</b> Napoleon mengekalkan dewan yang dipilih tetapi berkuasa kecil dan memerintah melalui plebisit, yang memberi kediktatoran rupa persetujuan rakyat. <b>Polis rahsia</b> di bawah Joseph Fouché mengawasi penentang; <b>penapisan</b> menutup kebanyakan akhbar Paris dan mengawal selebihnya; Kanun itu <b>menghadkan hak wanita</b>, menjadikan isteri tunduk kepada suami di sisi undang-undang. Dia memulihkan perhambaan di tanah jajahan (1802).</p>
      <p><b>Penguasaan.</b> Kaedah ketenteraan baharu, tentera wajib militer yang besar dibahagi kepada kor yang serba lengkap, bergerak pantas dan berkumpul untuk bertempur, artileri yang dikerahkan dan kenaikan pangkat berdasarkan merit, membolehkannya menghancurkan gabungan demi gabungan: Austria dan Rusia di Austerlitz (1805), Prusia di Jena (1806), Rusia di Friedland (1807), Austria sekali lagi di Wagram (1809). Dia membubarkan Empayar Rom Suci (1806) dan menyusun negeri-negeri Jerman dalam Konfederasi Rhine, menempatkan adik-beradiknya di takhta Holland, Naples, Westphalia dan Sepanyol, dan menubuhkan Kadipaten Warsaw. Di mana-mana dia memerintah dia memansuhkan keistimewaan feudal dan memperkenalkan Kanun, menyebarkan cita-cita Revolusi ke seluruh Eropah. Tetapi di laut Britain menang di Trafalgar (1805), dan <b>Sistem Kontinental</b>nya (Dekri Berlin, ${yr(N.berlin)}), yang melarang barangan British dari Eropah, lebih menjejaskan perdagangan Eropah sendiri daripada perdagangan Britain.</p>
      <p><b>Reaksi nasionalis.</b> Pemerintahan, cukai dan kerahan tenaga Perancis mencetuskan penentangan. Di <b>Sepanyol</b>, bermula dengan pemberontakan Madrid pada 2 Mei 1808, perang gerila mengikat beratus-ratus ribu tentera Perancis, sementara tentera British di bawah Wellington berperang di Portugal dan Sepanyol. Di <b>negeri-negeri Jerman</b>, <i>Addresses to the German Nation</i> (1807–1808) karya Johann Gottlieb Fichte serta persatuan pelajar dan patriotik menyeru kepada sebuah bangsa Jerman; pembaharu Prusia membebaskan hamba tani (1807) dan membina semula tentera. Di <b>Rusia</b> (1812) tentera berundur dan tanah dimusnahkan di hadapan penceroboh (<b>dasar bumi hangus</b>); Moscow terbakar. Daripada ${minard} orang Grande Armée yang menyeberangi Niemen, kira-kira ${n(M.MARCH.moscow)} sampai ke Moscow dan kira-kira ${n(M.MARCH.home)} kembali menyeberanginya (angka Charles Minard).</p>
      <p><b>Kekalahan.</b> Gabungan Rusia, Prusia, Austria, Britain dan Sweden mengalahkan Napoleon di Leipzig, “Pertempuran Bangsa-Bangsa” (Oktober 1813), dan menawan Paris. Dia turun takhta (April 1814) dan dibuang negeri ke Elba, melarikan diri untuk <b>Seratus Hari</b>, dan dikalahkan di <b>Waterloo</b> (18 Jun 1815) oleh Wellington dan Blücher dari Prusia. Dia meninggal dunia sebagai tawanan di St. Helena pada ${N.died}.</p>
      <p>Rajah itu ialah peta empayar sekali lagi, kini dengan pertempuran Napoleon sebagai pin (${red('red')} kemenangannya, ${blue('blue')} kekalahannya) dan, pada 1812, perarakan ke Moscow dan kembali, tentera mengecil mengikut angka Minard.</p>`,
    cam: { target: geo(ST.empire, 17, 49), az: 0, el: 60, dist: 60 }, lit: 'battles', look: { nap: 1 }, scene: 'empire',
    fig: "Pertempuran Napoleon dan perarakan ke Moscow",
  },
  {
    kicker: '5.7', title: "Kongres Vienna", sub: "keseimbangan, kesahan dan pembendungan, 1814–1815",
    body: `
      <p class="lede">Selepas Napoleon dikalahkan oleh gabungan kuasa Eropah, Kongres Vienna (1814–1815) cuba memulihkan keseimbangan kuasa di Eropah dan membendung bahaya pergolakan revolusi atau nasionalis pada masa hadapan.</p>
      <p><b>Perunding damai.</b> Menteri luar Austria, Putera Klemens von <b>Metternich</b>, mempengerusikan; Britain menghantar Viscount <b>Castlereagh</b>, Tsar <b>Alexander I</b> dari Rusia datang sendiri, Prusia menghantar Putera Hardenberg, dan Perancis yang kalah diwakili oleh <b>Talleyrand</b>, yang berjaya mendapatkan kerusi bagi Perancis di kalangan kuasa-kuasa besar. Kongres bersidang dari September 1814; Akta Akhirnya ditandatangani pada 9 Jun 1815, sembilan hari sebelum Waterloo.</p>
      <p><b>Prinsip.</b> <b>Keseimbangan kuasa</b>: tiada satu negara pun patut menguasai benua itu lagi, jadi kuasa-kuasa besar diberi pampasan wilayah secara seimbang. <b>Pembendungan Perancis</b>: Perancis dikelilingi jiran yang lebih kuat, kerajaan Belanda di utara, Prusia di Rhine, Piedmont-Sardinia di tenggara. <b>Kesahan</b>: dinasti sah yang digulingkan oleh Revolusi dan Napoleon dipulihkan, Bourbon di Perancis, Sepanyol dan Naples, paus di Rom.</p>
      <table class="data">
        <tr><th>kuasa</th><th>perolehan</th></tr>
        ${M.GAINS.map(g => `<tr><td>${g.who}</td><td>${g.what}</td></tr>`).join('')}
        <tr><td>Britain</td><td>tiada tanah di Eropah, tetapi pangkalan: Malta, Kepulauan Ionia (naungan), Heligoland, Tanah Jajahan Cape, Ceylon</td></tr>
      </table>
      <p><b>Perancis</b> pada mulanya dilayan dengan lembut: Perjanjian Paris pertama (1814) membiarkannya dengan sempadan 1792. Selepas Seratus Hari, perjanjian kedua (November 1815) mengurangkannya kepada sempadan 1790, mengenakan ganti rugi ${VI.indemnity} juta franc dan pendudukan Pihak Berikat sehingga ${VI.occupationYears} tahun (ia berakhir pada ${VI.aixla}). Louis XVIII, adik Louis XVI, memerintah di bawah piagam yang mengekalkan parlimen dan banyak keuntungan sivil Revolusi.</p>
      <p>Empayar Rom Suci tidak dipulihkan: sebagai gantinya, sebuah <b>Konfederasi Jerman</b> yang terdiri daripada ${VI.confed} negeri, di bawah kepresidenan Austria, menghubungkan tanah-tanah Jerman secara longgar. Harapan nasionalis diabaikan: orang Poland dipecahkan sekali lagi, orang Itali dibiarkan di bawah pemerintahan atau pengaruh Austria, dan orang Belgium digabungkan dengan Belanda (mereka memberontak pada 1830).</p>
      <p><b>Konsert Eropah.</b> Untuk mengekalkan penyelesaian itu, Britain, Rusia, Austria dan Prusia memperbaharui pakatan mereka dalam <b>Pakatan Empat Kuasa</b> (20 November 1815) dan bersetuju bertemu dalam kongres; Perancis menyertai pada ${VI.aixla}. <b>Pakatan Suci</b> Alexander (September 1815) mengikat Rusia, Austria dan Prusia supaya memerintah mengikut prinsip Kristian. Dalam praktiknya kuasa konservatif menggunakan Konsert untuk menumpaskan gerakan liberal dan nasionalis, seperti yang dilakukan Metternich dengan Dekri Carlsbad (${VI.carlsbad}), yang menapis akhbar dan universiti Jerman. Britain menarik diri daripada campur tangan, dan sistem itu melemah; tetapi tiada perang Eropah umum tercetus selama seabad, dan tiada perang antara kuasa besar sehingga Perang Crimea (1853).</p>
      <p>Rajah itu ialah peta 1815 yang dibina keuntungan demi keuntungan: ${blue('blue')} Perancis dalam sempadan 1790nya, ${red('red')} apa yang diperoleh setiap pihak yang menang, kelabu tanah kuasa-kuasa besar sendiri; kemudian pangkalan Britain naik, dan akhir sekali ibu kota dinasti yang dipulihkan.</p>`,
    cam: { target: geo(ST.vienna, 12, 49), az: 0, el: 62, dist: 50 }, lit: 'g_prussia', look: {}, scene: 'vienna',
    fig: "Peta 1815",
  },
  {
    kicker: '5.8', title: "Romantisisme", sub: "perasaan melawan akal; iman dihidupkan semula",
    body: `
      <p class="lede">Sementara nilai Pencerahan menguasai idea dan budaya Eropah, nilai itu dicabar pada akhir 1700-an dan awal 1800-an oleh kebangkitan semula ungkapan emosi dan perasaan secara terbuka. Romantisisme muncul sebagai cabaran kepada rasionaliti Pencerahan, dan kebangkitan agama berkembang bersamanya.</p>
      <p><b>Rousseau</b> memimpin jalan. Sendiri seorang penulis Pencerahan, dia mempersoalkan pergantungan semata-mata pada akal dan menekankan peranan emosi, dan alam, dalam penambahbaikan moral diri dan masyarakat. Novelnya <i>Julie</i> (1761) menjadikan perasaan sebagai fesyen, dan <i>Émile</i> (1762) menggesa supaya kanak-kanak dididik melalui pengalaman alam dan bukan hafalan.</p>
      <p><b>Gerakan Romantik</b> menghargai:</p>
      <table class="data">
        <tr><th>Pencerahan</th><th>Romantisisme</th></tr>
        <tr><td>akal, logik, sains</td><td>emosi, gerak hati, imaginasi</td></tr>
        <tr><td>alam sebagai mesin yang teratur, untuk difahami</td><td>alam yang liar, agung, sumber perasaan rohani</td></tr>
        <tr><td>undang-undang sejagat untuk semua orang</td><td>individu yang unik, genius yang kreatif</td></tr>
        <tr><td>masa lalu klasik; kemajuan</td><td>Zaman Pertengahan, tradisi rakyat, masa lalu bangsa</td></tr>
        <tr><td>agama dinilai dengan akal (deisme, skeptisisme)</td><td>iman dan perasaan keagamaan</td></tr>
      </table>
      <table class="data">
        <tr><th>tahun</th><th>siapa</th><th>apa</th></tr>
        ${M.ROMANTIC.map(r => `<tr><td>${r.y}</td><td>${r.who}</td><td>${r.what}</td></tr>`).join('')}
      </table>
      <p><i>Werther</i> karya Goethe, kisah seorang pemuda yang dimusnahkan oleh keghairahan, melanda Eropah. Penyair Inggeris Wordsworth dan Coleridge menemui kebenaran dalam alam dan pertuturan biasa; penulis Jerman mengumpul cerita rakyat (Brothers Grimm, dari 1812) sebagai roh rakyat. Pelukis seperti Friedrich menunjukkan individu tunggal di hadapan alam yang menggentarkan; Goya melukis kengerian perang.</p>
      <p><b>Kebangkitan agama.</b> Selaras dengan Gerakan Romantik, kebangkitan agama melanda Eropah. Di England <b>John Wesley</b>, seorang paderi Anglikan, merasakan hatinya “dihangatkan dengan ajaib” dalam satu pertemuan di Aldersgate Street (${M.WESLEY.aldersgate}) dan dari ${M.WESLEY.fieldPreaching} berkhutbah di tempat terbuka kepada orang ramai pelombong dan buruh. <b>Methodisme</b>nya menekankan pertobatan peribadi, iman yang beremosi dan kehidupan yang berdisiplin, dan tersebar di kalangan golongan miskin yang bekerja; ia berpisah daripada Gereja England selepas kematiannya (${M.WESLEY.died}). Di tanah Jerman Pietisme menekankan ketakwaan dalaman; selepas Revolusi, kebangkitan Katolik menyusul, disuarakan oleh <i>Genius of Christianity</i> karya Chateaubriand.</p>
      <p><b>Kuasa emosi politik massa.</b> Revolusi, perang dan pemberontakan menunjukkan apa yang dapat digerakkan oleh perasaan: perayaan revolusi, <i>Marseillaise</i> (1792), levée en masse, dan pemberontakan patriotik menentang Napoleon di Sepanyol dan negeri-negeri Jerman. Penulis Romantik akan menjadikan bangsa, bahasa dan sejarahnya objek keghairahan, dan nasionalisme Romantik akan membentuk abad selepas 1815.</p>
      <p>Rajah itu mempertentangkan akal dengan perasaan: di satu sisi taman formal Pencerahan (${blue('blue')}), geometri yang dikenakan pada alam; di sisi lain yang agung, batu karang, kabus yang berlalu dan seorang pengembara tunggal (${red('red')}) di puncak tertinggi, runtuhan Gothic, dan orang ramai yang berkumpul mengelilingi seorang pendakwah padang.</p>`,
    cam: { target: [ST.roman - 0.3, 1.2, 0.3], az: 0, el: 22, dist: 42 }, lit: 'wanderer', look: {}, scene: 'roman',
    fig: "Akal dan perasaan",
  },
  {
    kicker: '5.9', title: "Kesinambungan dan Perubahan dalam Negara Abad ke-18", sub: "apa yang diubah oleh zaman revolusi, dan apa yang tidak",
    body: `
      <p class="lede">Antara ${M.PERIOD.from} dengan ${M.PERIOD.to}, perkembangan dan cabaran terhadap susunan politik membawa perubahan yang mendalam, tetapi banyak perkara daripada susunan lama masih bertahan, dan sebahagiannya sengaja dipulihkan.</p>
      <table class="data">
        <tr><th></th><th>berubah</th><th>berterusan</th></tr>
        <tr><td>kedaulatan</td><td>idea kedaulatan rakyat dan perlembagaan bertulis; republik di Perancis dan negara-negara saudaranya</td><td>monarki dipulihkan di Perancis, Sepanyol dan Naples; absolutisme di Rusia, Austria dan Prusia</td></tr>
        <tr><td>masyarakat</td><td>keistimewaan turun-temurun dan cukai feudal dimansuhkan di Perancis dan banyak wilayah yang diperintah Napoleon; jawatan terbuka kepada yang berbakat; kesaksamaan di sisi undang-undang (Kod Napoleon)</td><td>golongan bangsawan mengekalkan tanah dan kedudukan di seluruh Eropah; perhambaan tanah (serfdom) di Rusia; wanita masih dikecualikan daripada kewarganegaraan</td></tr>
        <tr><td>agama</td><td>tanah gereja dijual; toleransi agama; negara mengawal paderi (Konkordat)</td><td>Katolik kekal sebagai agama majoriti rakyat Perancis; kebangkitan semula agama (Methodisme, Pietisme, kebangkitan Katolik)</td></tr>
        <tr><td>sistem negara</td><td>Empayar Rom Suci lenyap; tentera besar daripada kerahan wajib; Konsert kuasa-kuasa besar</td><td>imbangan kuasa, dipulihkan di Vienna</td></tr>
        <tr><td>dunia</td><td>Britain menjadi kuasa utama; Haiti merdeka; pemerintahan British di India</td><td>perhambaan Atlantik di luar Haiti; empayar mercantil dan persaingan mereka</td></tr>
        <tr><td>idea</td><td>konservatisme (Burke), liberalisme dan nasionalisme sebagai kuasa politik; Romantisisme</td><td>kepercayaan Zaman Pencerahan terhadap akal dan hak masih dominan</td></tr>
      </table>
      <p><b>Sebab dan akibat.</b> Persaingan perdagangan mencetuskan peperangan (5.2, 5.3); kosnya, bersama ketidaksamaan rejim lama dan idea Pencerahan, mencetuskan Revolusi (5.1, 5.4); peperangan Revolusi melahirkan Napoleon, yang penaklukannya menyebarkan pembaharuannya dan menimbulkan nasionalisme (5.6); kekalahannya melahirkan penyelesaian Vienna (5.7). Setiap perkembangan mencetuskan reaksi: Burke menentang Revolusi, Konsert menentang revolusi secara umum, Romantisisme menentang pemerintahan akal.</p>
      <p><b>Menulis tentangnya.</b> Hujah yang kukuh menyatakan tahap perubahan: misalnya, “Walaupun Kongres Vienna memulihkan raja-raja yang sah dan imbangan kuasa, Revolusi Perancis mengubah politik Eropah secara kekal dengan menjadikan kedaulatan rakyat, kesaksamaan undang-undang dan nasionalisme sebagai kuasa yang dapat ditekan oleh susunan yang dipulihkan tetapi tidak dapat dihapuskan.” Sokonglah dengan bukti khusus: kelangsungan Kod Napoleon di bawah Louis XVIII, revolusi 1820 dan 1830, pemberontakan Belgium.</p>
      <p>Rajah ini ialah seluruh tempoh pada satu jalur: ${red('red')} perang dan revolusi di atas garisan, ${blue('blue')} perjanjian dan penyelesaian yang cuba membendungnya di bawah garisan.</p>`,
    cam: { target: [ST.long - 1.8, 0.8, 0], az: 0, el: 12, dist: 66 }, lit: 'longstrip', look: {}, scene: 'long',
    fig: "Krisis dan reaksi, 1648–1815",
  },
];

const debPlate = b => ({ text: `${b.who}, <i>${b.title}</i> (${yr(b.y)}): ${b.idea}.`, facts: () => [['published', `${yr(b.y)}`], ['side', b.side ? "menyokong Revolusi" : "menentangnya"]] });
const estPlate = (e, what) => ({ text: `${e.name}: ${e.who}. ${what}`, facts: () => [['people', `kira-kira ${e.pop}%`], ['land', `kira-kira ${e.land}%`], ["wakil rakyat, 1789", `about ${e.deputies}`]] });
const routePlate = r => ({ text: `${r.name}.`, facts: () => [['power', { brit: "Britain", fr: 'France', dutch: "Republik Belanda" }[r.kind]]] });
const colPlate = k => ({ text: { brit: "Britain dan tanah jajahannya, meningkat setiap kali satu diperoleh (Jamaica dan pulau-pulau Caribbean terlalu kecil untuk jubin peta).", fr: "Perancis dan tanah jajahannya: New France dan Louisiana hingga 1760-an, Saint-Domingue hingga 1804, Senegal, Guiana; India selatan di bawah pengaruh Dupleix, 1749–1761.", dutch: "Republik Belanda dan tanah jajahannya: Hindia Timur, Ceylon hingga 1796, Tanjung hingga 1806, Suriname, New Netherland hingga 1664." }[k],
  facts: s => { const y = M.globeYear(s.c), r = M.overNow(y); return [['year', `${yr(y)}`], ["perubahan terakhir", r ? `${yr(r.y)}: ${r.o.name} → ${r.k ? { brit: "Britain", fr: 'France', dutch: "Belanda" }[r.k] : 'lost'}` : '—']]; } });
const gainPlate = g => ({ text: `${g.who} memperoleh ${g.what}.`, facts: () => [['gainer', g.who]] });
const empFacts = k => s => { const y = M.empYear(s.c), e = M.empEvent(y); return [['year', `${yr(y)}`], ['latest', e ? e.text : '—']]; };

export const PLATES = {
  empire: { text: "Perancis dan wilayah yang dilampirkan kepadanya dan diperintah dari Paris: Belgium dan tebing kiri Sungai Rhine (1795–1797), Piedmont, Genoa, Tuscany dan Rom, Holland dan pesisir Laut Utara (1810), Illyria dan, mulai 1812, Catalonia.", facts: empFacts('emp') },
  satellites: { text: "Negara-negara bergantung: republik-republik saudara pada 1790-an (Batavia, Helvetia, Cisalpine, Liguria, Rom), kemudian kerajaan di bawah keluarga Napoleon (Holland, Naples, Westphalia, Sepanyol), Kerajaan Itali, Konfederasi Rhine dan Kadipaten Warsaw.", facts: empFacts('sat') },
  allies: { text: "Negara yang terikat dengan Perancis sebagai sekutu selepas kekalahan atau melalui perjanjian: Prusia selepas Tilsit (1807), Austria selepas Napoleon berkahwin dengan Marie-Louise (1810), Denmark-Norway selepas Britain mengebom Copenhagen (1807). Rusia sekutu Perancis dari Tilsit hingga 1812, ditunjukkan di sini seperti keadaannya yang kekal: tidak ditakluki.", facts: empFacts('ally') },
  battles: { text: "Pertempuran Napoleon, setiap pin naik pada tahunnya: merah kemenangan Perancis, biru kekalahan atau pemberontakan menentang Perancis.", facts: () => M.BATTLES.map(b => [`${b.name} ${yr(b.y)}`, b.text]) },
  march: { text: `Perarakan ke Moscow, 1812: Grande Armée menyeberangi Sungai Niemen pada 24 Jun, tiba di Moscow pada 14 September dan berundur pada 19 Oktober. Carta terkenal Charles Minard (1869) mencatatkan ${minard} orang pada permulaan, kira-kira ${n(M.MARCH.moscow)} di Moscow dan kira-kira ${n(M.MARCH.home)} pada akhirnya.`, facts: s => { const y = M.empYear(s.c); return [['year', `${yr(y)}`], ["orang (Minard)", M.marchOn(y) ? `about ${n(Math.round(M.marchMen(y) / 1000) * 1000)}` : '—']]; } },
  clergy_people: estPlate(CL, "Uskup dan abbot biasanya golongan bangsawan; paderi paroki sering berkongsi rungutan Estet Ketiga."),
  nobles_people: estPlate(NO, "“Bangsawan pedang” yang lama dan “bangsawan jubah” yang lebih baharu yang membeli jawatan; dikecualikan daripada taille."),
  third_people: estPlate(TH, "Daripada peminjam wang dan peguam hingga petani dan buruh: golongan ini membayar kebanyakan cukai."),
  land: { text: "Bahagian tanah Perancis yang dimiliki setiap estet (anggaran). Petani memiliki sebahagian besar baki tanah itu dalam petak kecil, dan masih berhutang cukai kepada tuan tanah mereka.", facts: () => M.ESTATES.map(e => [e.name, `kira-kira ${e.land}%`]) },
  clergy_deputies: estPlate(CL, "Pada 1789 wakilnya kebanyakan paderi paroki, dan pada 19 Jun majoritinya mengundi untuk menyertai Estet Ketiga."),
  nobles_deputies: estPlate(NO, "Kebanyakan wakilnya menentang pengundian mengikut kepala; sekumpulan kecil liberal menyertai Dewan Kebangsaan pada 25 Jun."),
  third_deputies: estPlate(TH, "Raja menggandakan wakilnya (Disember 1788) tetapi pada mulanya mengekalkan pengundian mengikut estet, menjadikan penggandaan itu tidak bermakna."),
  assembly: { text: "Pada 17 Jun 1789 Estet Ketiga mengisytiharkan dirinya Dewan Kebangsaan, mendakwa bercakap bagi pihak negara; setelah dihalang masuk ke dewannya, ia mengangkat Sumpah Gelanggang Tenis pada 20 Jun.", facts: () => [['declared', "17 Jun 1789"], ['oath', "20 Jun 1789"]] },
  vote: { text: "Pengundian mengikut golongan memberi setiap estet satu undi, jadi paderi dan bangsawan dapat mengatasi undi Estet Ketiga dengan nisbah dua kepada satu; pengundian mengikut kepala akan memberi Estet Ketiga, dengan wakilnya yang digandakan, kira-kira separuh undi.", facts: s => [['now', { people: "rakyat", land: "tanah", seat: "para wakil mengambil tempat duduk", order: "pengundian mengikut golongan: 2 lawan 1", assembly: "Dewan Kebangsaan", back: '—' }[M.estPhase(s.c)]]] },
  ...Object.fromEntries(['brit', 'fr', 'dutch'].map(k => [`col_${k}`, colPlate(k)])),
  ...Object.fromEntries(M.ROUTES.map(r => [`rt_${r.key}`, routePlate(r)])),
  ports: { text: "Pelabuhan perdagangan: pelabuhan hamba dan gula Eropah, pantai Afrika Barat, pulau-pulau gula dan pangkalan Asia syarikat-syarikat dagang.", facts: () => M.PORTS.map(p => [p.name, { brit: "British", fr: "Perancis", dutch: "Belanda" }[p.kind]]) },
  rivalpins: { text: "Pertempuran dalam persaingan Anglo-Perancis, setiap satu naik pada tahunnya: merah kemenangan British, biru kemenangan Perancis atau sekutunya.", facts: () => M.RIVAL_PINS.map(b => [`${b.name} ${yr(b.y)}`, b.text]) },
  revstrip: { text: "Revolusi, 1789–1799, pada satu jalur. Biru: fasa liberal; merah: republik radikal dan Pemerintahan Ngeri (Terror); kelabu: Thermidor dan Directory. Di atas garisan, tindakan dewan dan kerajaan; di bawah, orang ramai, wanita dan peperangan.", facts: s => { const y = M.terrorYear(s.c), e = M.revNow(y), p = M.phaseAt(y); return [['date', `${yr(y)}`], ['phase', p ? p.name : "sebelum Estates-General"], ['last', e ? e.text : '—']]; } },
  guillotine: { text: `Guillotine, diterima pakai pada April 1792 sebagai hukuman mati yang cepat dan sama rata untuk setiap orang yang dihukum, tanpa mengira pangkatnya. Semasa Pemerintahan Ngeri, ia melaksanakan kebanyakan daripada ${n(M.GREER.total)} hukuman mati rasmi.`, facts: s => [['blade', M.bladeDown(M.terrorYear(s.c)) > 0.5 ? 'down' : 'up'], ["mula digunakan", "April 1792"]] },
  ...Object.fromEntries(M.DEBATE.map(b => [b.key, debPlate(b)])),
  tricolour: { text: "Tricolour, biru, putih dan merah: bendera Revolusi, bendera Perancis mulai 1794.", facts: () => [] },
  haiti: { text: `Bendera Haiti, diterima pakai di Arcahaie pada 18 Mei ${yr(H.flag)}; menurut tradisi Dessalines membuatnya dengan mengoyakkan warna putih daripada tricolour Perancis. Haiti mengisytiharkan kemerdekaan pada 1 Januari ${yr(H.independence)}.`, facts: () => [['flag', `${yr(H.flag)}`], ['independence', `${yr(H.independence)}`]] },
  france1815: { text: `Perancis selepas Perjanjian Paris kedua (November 1815): sempadannya pada 1790, ganti rugi sebanyak ${VI.indemnity} juta franc, tentera pendudukan sekutu hingga ${VI.aixla}.`, facts: () => [['borders', '1790'], ['indemnity', `${VI.indemnity} juta franc`]] },
  ...Object.fromEntries(M.GAINS.map(g => [`g_${g.key}`, gainPlate(g)])),
  powers: { text: "Wilayah kuasa-kuasa besar sendiri: Britain, Rusia, Austria, Prusia. Bersama Perancis mulai 1818 mereka membentuk Konsert Eropah.", facts: () => [["Perikatan Empat Kuasa", "20 November 1815"], ["Perikatan Suci", "September 1815"]] },
  bases: { text: "Britain tidak mengambil tanah di Eropah, tetapi mengambil pangkalan yang menguasai laluan laut: Malta dan Kepulauan Ionia di Laut Mediterranean, Heligoland di Laut Utara, dan di luar peta ini Tanah Jajahan Tanjung dan Ceylon dalam perjalanan ke India.", facts: () => M.BRIT_BASES.map(b => [b.name, "British"]) },
  restored: { text: "Kesahihan (legitimacy): dinasti yang telah digulingkan oleh Revolusi dan Napoleon, kembali ke takhta mereka.", facts: () => M.RESTORED.map(r => [r.name, r.who]) },
  garden: { text: "Taman formal, seperti di Versailles: pokok yang dipangkas dalam grid, laluan lurus. Alam Zaman Pencerahan: teratur, rasional, dikuasai.", facts: () => [] },
  peaks: { text: "Yang sublim: alam liar yang menggentarkan, mengilhamkan kekaguman malah ketakutan. Penyair dan pelukis Romantik mencarinya di Alps dan Lake District.", facts: () => [] },
  wanderer: { text: "Seorang pengembara tunggal di puncak, seperti dalam Wanderer above the Sea of Fog karya Caspar David Friedrich (kira-kira 1818): perasaan individu di hadapan alam.", facts: () => [] },
  fog: { text: "Kabus yang berlegar di celah batu: misteri dan yang tidak dapat diketahui, perkara yang tidak dapat dipetakan oleh akal.", facts: () => [] },
  ruin: { text: "Runtuhan Gothic: golongan Romantik menyukai Zaman Pertengahan, yang dipandang rendah oleh Zaman Pencerahan sebagai “gelap,” dan melihat di dalamnya masa lalu sesebuah bangsa.", facts: () => [] },
  revival: { text: `Kebangkitan semula agama: John Wesley berkhutbah di tempat terbuka dari ${M.WESLEY.fieldPreaching} kepada orang ramai yang tidak dapat atau tidak mahu ke gereja, menekankan pertobatan peribadi dan iman yang penuh perasaan. Methodisme lahir daripadanya.`, facts: () => [["Aldersgate", `${M.WESLEY.aldersgate}`], ["khutbah di lapangan", `from ${M.WESLEY.fieldPreaching}`], ["Wesley meninggal dunia", `${M.WESLEY.died}`]] },
  longstrip: { text: "Tempoh ini pada satu jalur, 1648–1815. Merah: perang dan revolusi; biru: perjanjian, penyelesaian dan pembaharuan.", facts: s => { const y = M.longYear(s.c), e = M.longNow(y); return [['year', `${yr(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};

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
    kicker: "Unit 5", title: "Konflik, Krisis, dan Reaksi", sub: "pada akhir abad ke-18, c. 1648–1815",
    body: `
      <p class="lede">Selama satu abad setelah Perdamaian Westfalen (${M.PERIOD.from}) kekuatan-kekuatan besar Eropa berperang memperebutkan suksesi, perbatasan, dan perdagangan, dan biaya perang-perang itu membebani bahkan kerajaan-kerajaan terkaya. Pada 1789 beban itu mematahkan Prancis: monarki yang bangkrut memanggil golongan-golongannya, dan Revolusi Prancis berusaha membentuk ulang pemerintahan, masyarakat, dan agama berdasarkan prinsip-prinsip Pencerahan. Napoleon Bonaparte kemudian membawa gagasan-gagasannya, dan kekuasaan Prancis, ke sebagian besar benua, sampai koalisi kekuatan-kekuatan Eropa mengalahkannya dan bertemu di Wina untuk menyusun kembali tatanan lama.</p>
      <p>Unit ini memiliki empat gagasan besar. Pertama, <b>persaingan dagang dan imperial</b>, terutama antara Inggris dan Prancis, memicu serangkaian perang dunia yang dilakukan di Eropa dan di koloni-koloni, dan dari sana Inggris muncul sebagai kekuatan Eropa terbesar. Kedua, <b>Revolusi Prancis</b> menghadirkan tantangan mendasar bagi tatanan politik dan sosial Eropa: ia mengakhiri hak istimewa turun-temurun, menasionalisasi gereja, mengeksekusi seorang raja, dan membentuk tentara massa. Ketiga, <b>Napoleon</b>, yang mengaku membela cita-cita Revolusi, memaksakan kendali Prancis atas sebagian besar Eropa, yang pada waktunya memicu perlawanan nasionalis. Keempat, zaman itu melahirkan <b>reaksi</b>-nya sendiri: konservatisme, restorasi Kongres Wina, dan tantangan Romantisisme terhadap akal budi Pencerahan.</p>
      <p>Figur ini adalah Eropa tahun demi tahun dari ${M.EMP.y0} sampai Waterloo: ${red('red')} Prancis dan wilayah yang dianeksasi kepadanya, diperintah dari Paris; ${blue('blue')} negara-negara bawahan yang dibentuknya (republik saudara, kerajaan di bawah saudara-saudara dan marsekal Napoleon, Konfederasi Rhein, Kadipaten Warsawa); abu-abu negara-negara yang terikat pada Prancis sebagai sekutu setelah kalah. Perbatasan masa kini mewakili yang lama: sebuah skema tentang siapa menguasai apa dan kapan.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>5.1</td><td>Mengontekstualisasikan negara-negara abad ke-18</td></tr>
        <tr><td>5.2</td><td>Bangkitnya pasar global</td></tr>
        <tr><td>5.3</td><td>Kebangkitan Inggris</td></tr>
        <tr><td>5.4</td><td>Revolusi Prancis</td></tr>
        <tr><td>5.5</td><td>Dampak Revolusi Prancis</td></tr>
        <tr><td>5.6</td><td>Bangkit, berjaya, dan kalahnya Napoleon</td></tr>
        <tr><td>5.7</td><td>Kongres Wina</td></tr>
        <tr><td>5.8</td><td>Romantisisme</td></tr>
        <tr><td>5.9</td><td>Kesinambungan dan perubahan negara-negara abad ke-18</td></tr>
      </table>
      <p>Unit 5 membahas ${M.PERIOD.examShare} dari ujian AP.</p>`,
    cam: { target: geo(ST.empire, 10, 47.5), az: 0, el: 62, dist: 50 }, lit: 'empire', look: { nap: 0 }, scene: 'empire',
    fig: "Eropa Napoleon, 1789–1815",
  },
  {
    kicker: '5.1', title: "Mengontekstualisasikan Negara-Negara Abad ke-18", sub: "perang, utang, dan masyarakat golongan",
    body: `
      <p class="lede">Krisis-krisis pada akhir 1700-an tumbuh dari sistem negara Eropa yang dibangun setelah ${M.PERIOD.from}. Negara-negara berdaulat, masing-masing tidak tunduk pada otoritas yang lebih tinggi, bersaing memperebutkan wilayah, perdagangan, dan gengsi; <b>keseimbangan kekuatan</b> berarti bahwa ketika satu negara menjadi terlalu kuat, yang lain bersatu melawannya. Untuk bertahan dalam persaingan itu diperlukan tentara dan angkatan laut yang makin besar, dan utang yang makin besar.</p>
      <p><b>Dua model kedaulatan.</b> Raja-raja absolut seperti Louis XIV dari Prancis mengaku memerintah dengan hak ilahi, tanpa persetujuan parlemen, dan membangun tentara tetap serta birokrasi untuk itu. Sebaliknya, di Inggris dan Republik Belanda, pemerintahan konstitusional memberi parlemen atau golongan-golongan kendali atas perpajakan, yang, dengan menenangkan para pemberi pinjaman, memungkinkan negara-negara itu meminjam dengan murah. Absolutis tercerahkan, seperti Frederick II dari Prusia, Catherine II dari Rusia, dan Joseph II dari Austria, menerapkan reformasi yang didesakkan para philosophe sambil menjaga kekuasaan mereka sendiri tetap utuh.</p>
      <p><b>Perang tanpa akhir.</b> Kekuatan-kekuatan besar berperang memperebutkan siapa yang mewarisi takhta (Spanyol pada 1701, Austria pada 1740), memperebutkan koloni dan perdagangan, dan memperebutkan Polandia, yang dibagi-bagi oleh Rusia, Prusia, dan Austria sampai lenyap pada 1772, 1793, dan 1795. Perang antara Inggris dan Prancis, yang dilakukan di beberapa benua, adalah yang paling mahal (5.2, 5.3).</p>
      <p><b>Masyarakat rezim lama.</b> Sebagian besar Eropa masih tersusun sebagai <b>masyarakat golongan</b>: orang termasuk, sejak lahir, ke dalam golongan yang ditetapkan hukum dengan hak dan kewajiban yang berbeda. Di Prancis kaum rohaniwan membentuk Golongan Pertama dan kaum bangsawan Golongan Kedua; semua orang lain, dari bankir kaya sampai buruh tak bertanah, membentuk Golongan Ketiga. Dua yang pertama sebagian besar dibebaskan dari pajak langsung utama, taille, yang dibebankan kepada Golongan Ketiga, terutama kaum petani, yang juga berutang pungutan kepada tuan tanah dan persepuluhan kepada gereja.</p>
      <table class="data">
        <tr><th>Prancis, sekitar 1789 (perkiraan)</th><th>bagian dari penduduk</th><th>bagian dari tanah</th><th>wakil pada 1789</th></tr>
        ${M.ESTATES.map(e => `<tr><td>${e.name} (${e.who.split(':')[0]})</td><td>sekitar ${e.pop}%</td><td>sekitar ${e.land}%</td><td>sekitar ${e.deputies}</td></tr>`).join('')}
      </table>
      <p>Prancis memiliki sekitar ${M.FRANCE_POP} juta penduduk. Angka para sejarawan tentang golongan-golongan itu berbeda-beda, tetapi setiap perkiraan menunjukkan minoritas istimewa yang kecil menguasai bagian besar tanah dan banyak kekuasaan.</p>
      <p><b>Gagasan baru dan tekanan baru.</b> Para penulis Pencerahan mempertanyakan hak istimewa, hak ilahi, dan otoritas gereja, dan khalayak pembaca yang tumbuh di salon, kedai kopi, dan pers memperdebatkan gagasan-gagasan mereka. Kaum borjuis yang makmur merasa kesal karena tersingkir dari kehormatan dan jabatan yang dicadangkan bagi bangsawan. Sementara itu pertumbuhan penduduk mendorong naik harga pangan. Tekanan jangka panjang ini, ditambah krisis fiskal jangka pendek pada 1780-an, melahirkan Revolusi Prancis, dan revolusi, perang, dan pemberontakan akan menunjukkan <b>kekuatan emosional politik massa dan nasionalisme</b>.</p>
      <p>Figur ini adalah Prancis menjelang 1789: satu bidak untuk setiap setengah persen penduduk (${blue('blue')} kaum rohaniwan, abu-abu kaum bangsawan, ${red('red')} Golongan Ketiga), tanah yang dimiliki tiap golongan, dan wakil-wakil mereka di Dewan Golongan, tempat pemungutan suara menurut golongan memberi tiap golongan satu suara. Lalu Golongan Ketiga, bergabung dengan banyak rohaniwan, keluar untuk membentuk Majelis Nasional.</p>`,
    cam: { target: [ST.estates, 0.6, 0.3], az: 0, el: 34, dist: 40 }, lit: 'third_people', look: {}, scene: 'estates',
    fig: "Tiga golongan Prancis, 1789",
  },
  {
    kicker: '5.2', title: "Bangkitnya Pasar Global", sub: "gula, budak, rempah-rempah, dan kekuatan-kekuatan laut",
    body: `
      <p class="lede">Pada 1600-an dan 1700-an, perluasan perdagangan Eropa mengikat dunia menjadi satu jaringan ekonomi. Kekuatan-kekuatan laut, mula-mula Portugal dan Spanyol, lalu Republik Belanda, Inggris, dan Prancis, bersaing memperebutkan keuntungan perdagangan jarak jauh, dan persaingan dagang mereka membentuk diplomasi dan perang mereka.</p>
      <p><b>Merkantilisme.</b> Negara-negara percaya bahwa kekayaan dunia terbatas dan bahwa suatu bangsa menjadi kaya dengan menjual lebih banyak daripada membeli. Koloni harus memasok bahan mentah dan membeli barang pabrik negara induk; kapal asing harus disingkirkan. <b>Undang-Undang Navigasi</b> Inggris tahun ${M.BRITAIN.navAct} mewajibkan barang yang masuk ke Inggris atau koloni-koloninya diangkut dengan kapal Inggris (atau kapal negara penghasilnya), pukulan langsung bagi perdagangan angkutan Belanda, dan menyebabkan tiga <b>Perang Inggris–Belanda</b> (1652–1654, 1665–1667, 1672–1674). Pada 1664 Inggris merebut Nieuw Amsterdam, yang menjadi New York.</p>
      <p><b>Perusahaan berpiagam.</b> Para saudagar menghimpun modal dalam perusahaan saham gabungan dengan piagam dan monopoli dari raja atau negara: Perusahaan Hindia Timur Inggris (1600) dan Perusahaan Hindia Timur Belanda (VOC, 1602), yang paling kuat di antaranya, memiliki armada dan tentara sendiri dan dapat berperang serta membuat perjanjian di Asia.</p>
      <p><b>Ekonomi Atlantik.</b> Koloni-koloni perkebunan di Karibia dan Brasil menanam gula, dan kemudian tembakau, kopi, nila, dan kapas, dengan tenaga kerja budak Afrika. Kapal-kapal membawa barang pabrik dan senjata Eropa ke Afrika Barat, orang yang diperbudak melintasi Atlantik (Middle Passage), dan hasil perkebunan kembali ke Eropa: <b>perdagangan segitiga</b>. Sekitar ${M.SLAVE_TRADE.embarked} juta orang Afrika dipaksa naik kapal budak antara ${M.SLAVE_TRADE.from} dan ${M.SLAVE_TRADE.to}, dan abad 1700-an adalah abad tersibuk perdagangan itu; Inggris adalah pengangkut terbesarnya. Pada Perdamaian Utrecht (1713) Inggris memperoleh <b>asiento</b>, hak memasok orang Afrika yang diperbudak ke koloni Spanyol, selama ${M.BRITAIN.asientoYears} tahun. Saint-Domingue milik Prancis menjadi koloni terkaya di dunia.</p>
      <p><b>Persaingan di Asia.</b> Portugis datang lebih dulu, ke Goa dan Malaka; Belanda merebut Malaka (1641) dan Ceylon (1658) dari mereka dan, dari Batavia di Jawa (didirikan 1619), membangun kendali atas pulau-pulau rempah yang menjadi Hindia Belanda. Perusahaan Hindia Timur Inggris dan Prancis bersaing di India; setelah kemenangan Robert Clive di Plassey (1757), perusahaan Inggris menguasai Bengal dan pendapatannya (1765), dan pada awal 1800-an ia memerintah atau mendominasi sebagian besar India. Persaingan Portugis, Belanda, Prancis, dan Inggris dengan demikian berakhir dengan <b>dominasi Inggris di India dan kendali Belanda atas Hindia Timur</b>.</p>
      <table class="data">
        <tr><th>perdagangan</th><th>rute</th></tr>
        ${M.ROUTES.map(r => `<tr><td>${r.short}</td><td>${r.name.split(': ')[1] || r.name.split('Company: ')[1] || r.name}</td></tr>`).join('')}
      </table>
      <p><b>Konsumen dan modal.</b> Gula, teh, kopi, tembakau, dan kain katun India berubah dari barang mewah menjadi barang sehari-hari bagi banyak orang Eropa. Kota-kota pelabuhan seperti Liverpool, Nantes, Bordeaux, dan Amsterdam menjadi kaya, dan keuntungan dagang membiayai perbankan dan, kemudian, industri.</p>
      <p>Figur ini adalah dunia dari ${M.GLOBE.y0} sampai ${M.GLOBE.y1}, koloni tiap kekuatan laut naik saat direbut dan tenggelam saat hilang: ${red('red')} Inggris, ${blue('blue')} Prancis, abu-abu Belanda; rute-rute perdagangan melintasinya, masing-masing ditunggangi sebuah kapal.</p>`,
    cam: { target: [ST.globe - 1.5, 0, 0.6], az: 0, el: 70, dist: 80 }, lit: 'rt_tri_brit', look: { trade: 1, rival: 0 }, scene: 'globe',
    fig: "Perdagangan kekuatan-kekuatan laut",
  },
  {
    kicker: '5.3', title: "Kebangkitan Inggris", sub: "Perang Seratus Tahun kedua, 1689–1815",
    body: `
      <p class="lede">Dari ${M.BRITAIN.hundredYears[0]} sampai ${M.BRITAIN.hundredYears[1]} Inggris dan Prancis berperang dalam tujuh perang besar, begitu banyak sehingga para sejarawan menyebut era itu “Perang Seratus Tahun kedua.” Persaingan mereka menghasilkan perang dunia yang dilakukan di Eropa maupun di koloni-koloni, dan berakhir dengan Inggris menggantikan Prancis sebagai kekuatan Eropa terbesar.</p>
      <table class="data">
        <tr><th>perang</th><th>perdamaian</th><th>apa yang berubah</th></tr>
        ${M.WARS.map(w => `<tr><td>${w.name}, ${w.a}–${w.b}</td><td>${w.peace}</td><td>${w.moved}</td></tr>`).join('')}
      </table>
      <p><b>Perang Tujuh Tahun</b> (${war(3).a}–${war(3).b}) adalah babak penentu. Berlangsung di Eropa (tempat Prusia, sekutu Inggris, bertahan melawan Austria, Prancis, dan Rusia), di Amerika Utara (tempat ia bermula sebagai Perang Prancis dan Indian) dan di India, perang ini berakhir dengan kemenangan Inggris. Dengan Perjanjian Paris (1763) Prancis menyerahkan Kanada dan semua tanahnya di timur Mississippi kepada Inggris dan Louisiana di baratnya kepada Spanyol; di India ia hanya mempertahankan pos dagang tak berbenteng.</p>
      <p><b>Balas dendam Prancis, dan harganya.</b> Untuk melemahkan Inggris, Prancis mendukung <b>Revolusi Amerika</b>, bergabung dalam perang pada 1778; di Yorktown (1781) armada dan tentara Prancis membantu memaksa Inggris menyerah. Amerika Serikat memenangkan kemerdekaan (1783), tetapi Prancis memperoleh sedikit, dan perang itu menghabiskan biaya ${M.CRISIS.americanWar} baginya, dibayar dengan pinjaman. Pada 1788 pembayaran utang menghabiskan ${M.CRISIS.debtShare} anggaran kerajaan: krisis fiskal yang langsung mengarah ke 1789.</p>
      <p><b>Mengapa Inggris menang.</b></p>
      <table class="data">
        <tr><th>keunggulan</th><th>Inggris</th><th>Prancis</th></tr>
        <tr><td>uang</td><td>sebuah “revolusi keuangan”: Bank of England (${M.BRITAIN.bank}) dan utang nasional yang dijamin pajak Parlemen, sehingga pinjaman murah</td><td>sistem pajak yang penuh pengecualian; mahkota meminjam dengan mahal dan gagal bayar</td></tr>
        <tr><td>laut</td><td>sebuah pulau, tidak memerlukan tentara besar; angkatan laut terkuat</td><td>kekuatan darat yang harus berperang di perbatasannya dan di laut sekaligus</td></tr>
        <tr><td>perdagangan</td><td>perdagangan yang tumbuh dan, sejak akhir 1700-an, industri yang dapat dipajaki</td><td>ekonomi besar, tetapi lebih banyak bertumpu pada tanah</td></tr>
        <tr><td>sekutu</td><td>membayar subsidi kepada sekutu di benua (Prusia, Austria) untuk memerangi Prancis di Eropa</td><td>sering menghadapi koalisi</td></tr>
      </table>
      <p>Pada ${M.BRITAIN.union} Inggris dan Skotlandia bersatu sebagai Britania Raya (dan dengan Irlandia pada ${M.BRITAIN.union2}). Dalam perang melawan Prancis Revolusioner dan Napoleon, Inggris adalah satu-satunya kekuatan besar yang berperang hampir sepanjang waktu; kemenangan Nelson di Sungai Nil (1798) dan Trafalgar (1805) mempertahankan penguasaan laut, dan uang Inggris membiayai koalisi demi koalisi. Pada 1815 Inggris memegang kekaisaran terbesar di dunia dan, dengan dimulainya Revolusi Industri, ekonomi terkuat.</p>
      <p>Figur ini adalah peta dunia yang sama dengan pertempuran persaingan itu sebagai penanda, masing-masing naik pada tahunnya: ${red('red')} kemenangan Inggris, ${blue('blue')} kemenangan Prancis atau sekutunya. Saksikan Prancis Baru berubah merah pada ${war(3).b}, dan tiga belas koloni meninggalkan peta pada 1783.</p>`,
    cam: { target: [ST.globe - 3, 0, -1.2], az: 0, el: 70, dist: 70 }, lit: 'col_brit', look: { trade: 0, rival: 1 }, scene: 'globe',
    fig: "Inggris melawan Prancis, 1650–1815",
  },
  {
    kicker: '5.4', title: "Revolusi Prancis", sub: "dari Dewan Golongan sampai Brumaire, 1789–1799",
    body: `
      <p class="lede">Revolusi Prancis bersumber dari sebab-sebab sosial dan politik jangka panjang serta gagasan Pencerahan, dipicu oleh krisis fiskal dan ekonomi jangka pendek. Dalam sepuluh tahun ia bergerak dari monarki konstitusional menjadi republik radikal dan Teror, lalu kembali ke rezim yang lebih sempit yang berakhir dengan kudeta seorang jenderal.</p>
      <p><b>Sebab-sebab.</b> Jangka panjang: masyarakat golongan istimewa (5.1), keluhan kaum petani yang terbebani pajak, pungutan, dan persepuluhan, serta kaum borjuis yang tersingkir dari kehormatan; gagasan Pencerahan tentang hak kodrati dan kedaulatan rakyat. Jangka pendek: utang mahkota, yang membengkak karena keterlibatan Prancis dalam Revolusi Amerika; kaum bangsawan yang menolak pajak baru (Majelis Para Tokoh, ${M.CRISIS.notables}); dan panen buruk 1788, yang mengirim harga roti ke tingkat tertinggi dalam beberapa dekade pada musim panas 1789.</p>
      <p><b>Fase liberal (moderat), 1789–1792.</b> Dewan Golongan bersidang di Versailles pada 5 Mei 1789. Ketika golongan-golongan istimewa berkeras memilih menurut golongan, Golongan Ketiga menyatakan diri sebagai <b>Majelis Nasional</b> (17 Juni) dan mengucapkan <b>Sumpah Lapangan Tenis</b> untuk tidak bubar sampai Prancis memiliki konstitusi. Warga Paris menyerbu Bastille (14 Juli); di pedesaan “Ketakutan Besar” membuat para petani membakar arsip tuan tanah. Pada malam 4 Agustus Majelis menghapus pungutan feodal dan hak istimewa turun-temurun, dan pada 26 Agustus menerbitkan <b>Deklarasi Hak-Hak Manusia dan Warga Negara</b>: kesetaraan di depan hukum, kedaulatan rakyat, kebebasan berbicara dan beragama. Kemudian Majelis menyita dan menjual tanah gereja, menasionalisasi gereja lewat <b>Konstitusi Sipil Kaum Rohaniwan</b> (1790), yang menjadikan pastor pegawai negara yang dipilih, mengganti provinsi-provinsi lama dengan ${M.DEPARTMENTS} <b>departemen</b>, dan menulis <b>Konstitusi 1791</b>: monarki konstitusional dengan Majelis Legislatif terpilih dan hak pilih yang dibatasi bagi laki-laki yang membayar sejumlah pajak tertentu.</p>
      <p><b>Fase radikal, 1792–1794.</b> Perang dengan Austria dan Prusia (April 1792) dan upaya raja melarikan diri ke Varennes (1791) menghancurkan kepercayaan pada monarki. Massa Paris menyerbu Tuileries (10 Agustus 1792); Konvensi Nasional yang baru, dipilih oleh semua laki-laki dewasa, menyatakan republik, dan Louis XVI dipenggal dengan guillotine (21 Januari 1793). Kaum <b>Jacobin</b>, dipimpin Maximilien Robespierre bersama Georges Danton dan jurnalis Jean-Paul Marat, menyingkirkan saingan mereka, kaum Girondin. <b>Komite Keselamatan Umum</b> menjawab perang di luar negeri dan pemberontakan di dalam negeri (Vendée, kota-kota federalis) dengan <b>Pemerintahan Teror</b>: Undang-Undang Tersangka, pengadilan revolusioner, guillotine. Komite itu <b>menetapkan harga dan upah</b> (Maksimum Umum) dan menjalankan <b>de-Kristenisasi</b>: kalender baru yang dihitung dari republik, gereja ditutup, pemujaan Akal Budi. <b>Levée en masse</b> (Agustus 1793) mewajibkan seluruh bangsa: setiap laki-laki lajang berusia ${M.LEVEE.ages[0]} sampai ${M.LEVEE.ages[1]} tahun dipanggil. Tentara massa ini berusaha membawa perubahan Revolusi ke seluruh Eropa. Pada Februari 1794 Konvensi menghapus perbudakan di koloni-koloni.</p>
      <table class="data">
        <tr><th>${n(M.GREER.total)} hukuman mati Teror, menurut kelas</th><th>%</th></tr>
        ${M.GREER.rows.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p>(Donald Greer, 1935; hanya vonis resmi, tidak termasuk banyak orang yang meninggal di penjara atau dalam perang saudara di Vendée. Sisanya tidak diketahui kelasnya.) Sebagian besar korban Teror adalah rakyat jelata, bukan bangsawan atau pastor.</p>
      <p><b>Thermidor dan Direktori, 1794–1799.</b> Ketika Teror berbalik menyerang Danton dan bahkan pendukungnya sendiri, Konvensi menjatuhkan Robespierre pada 9 Thermidor (27 Juli 1794) dan memenggalnya dengan guillotine keesokan harinya. Konstitusi baru membentuk <b>Direktori</b> (1795), eksekutif lima orang dan badan legislatif yang dipilih oleh para pemilik harta. Lemah, korup, dan bergantung pada tentara, Direktori jatuh oleh kudeta Napoleon pada 18 Brumaire (9 November 1799).</p>
      <p><b>Perempuan dalam Revolusi.</b> Perempuan dengan antusias ikut serta dalam fase-fase awal: perempuan pasar memimpin <b>Pawai Oktober ke Versailles</b> (5–6 Oktober 1789) yang membawa keluarga kerajaan ke Paris. <b>Olympe de Gouges</b> menjawab Hak-Hak Manusia dengan Deklarasi Hak-Hak Perempuan dan Warga Negara Perempuan (1791). <b>Masyarakat Perempuan Republiken Revolusioner</b> (1793) menuntut hak untuk memanggul senjata. Perceraian dilegalkan (1792) dan anak perempuan diberi warisan yang setara; tetapi pada Oktober 1793 Konvensi melarang klub politik perempuan, de Gouges dipenggal dengan guillotine, dan kewarganegaraan dalam republik dibatasi bagi laki-laki.</p>
      <p>Figur ini adalah dasawarsa itu pada satu jalur: ${blue('blue')} fase liberal, ${red('red')} republik radikal dan Teror, abu-abu Thermidor dan Direktori; tindakan majelis-majelis naik di atas garis, massa, perempuan, dan perang menggantung di bawahnya. Di sampingnya pisau guillotine jatuh pada setiap dari empat eksekusi: raja, ratu, Danton, dan Robespierre.</p>`,
    cam: { target: [ST.terror + 0.6, 1.2, 0], az: 0, el: 12, dist: 66 }, lit: 'revstrip', look: {}, scene: 'terror',
    fig: "Revolusi, 1789–1799",
  },
  {
    kicker: '5.5', title: "Dampak Revolusi Prancis", sub: "Haiti, dan perdebatan tentang Revolusi",
    body: `
      <p class="lede">Cita-cita Revolusi menyebar jauh melampaui Prancis. Banyak orang terinspirasi oleh penekanannya pada kesetaraan dan hak asasi manusia; yang lain mengecam kekerasannya dan pengabaiannya terhadap otoritas tradisional. Di Karibia cita-citanya mengilhami pemberontakan budak paling berhasil dalam sejarah.</p>
      <p><b>Haiti.</b> Saint-Domingue, koloni terkaya Prancis, menghasilkan sebagian besar gula dan kopi Eropa. Pada 1789 koloni itu memiliki sekitar ${n(SD.enslaved)} orang yang diperbudak, sekitar ${n(SD.white)} orang kulit putih, dan sekitar ${n(SD.free)} orang kulit berwarna yang merdeka (perkiraan berbeda-beda). Orang kulit berwarna yang merdeka menuntut hak setara yang dijanjikan Hak-Hak Manusia; pada Agustus ${yr(H.revolt)} orang-orang yang diperbudak memberontak. <b>Toussaint L’Ouverture</b>, mantan budak, menjadi jenderal utama revolusi itu; Prancis menghapus perbudakan di koloni-koloninya pada ${yr(H.abolition)}, dan Toussaint memerintah koloni itu. Ketika Napoleon mengirim tentara di bawah iparnya, Leclerc (${yr(H.leclerc)}), untuk memulihkan kendali Prancis, Toussaint ditangkap dan meninggal di penjara Prancis (${yr(H.toussaintDied)}); demam kuning dan perlawanan yang dipimpin Jean-Jacques Dessalines menghancurkan tentara Prancis. Pada 1 Januari ${yr(H.independence)} Dessalines memproklamasikan bangsa merdeka <b>Haiti</b>, negara pertama yang didirikan oleh mantan budak.</p>
      <p><b>Perdebatan dalam cetakan.</b> Revolusi memicu perang buku yang mendirikan ideologi-ideologi politik modern:</p>
      <table class="data">
        <tr><th>tahun</th><th>penulis, karya</th><th>argumen</th></tr>
        ${M.DEBATE.map(b => `<tr><td>${yr(b.y)}</td><td>${b.who}, <i>${b.title}</i></td><td>${b.side ? red('for') : blue('against')}: ${b.idea}</td></tr>`).join('')}
      </table>
      <p><b>Edmund Burke</b>, seorang Whig Inggris yang pernah membela para kolonis Amerika, memperingatkan dalam <i>Reflections</i>-nya (1790), sebelum Teror, bahwa revolusi yang dibangun di atas hak abstrak dan penghinaan terhadap lembaga warisan akan berakhir dengan kekerasan dan kediktatoran. Masyarakat, ia berpendapat, adalah kemitraan antara yang telah mati, yang hidup, dan yang belum lahir, dan harus direformasi perlahan, bukan dirobohkan. Bukunya menjadi teks pendiri <b>konservatisme</b> modern. <b>Thomas Paine</b> menjawab dalam <i>Rights of Man</i> bahwa tidak ada generasi yang dapat mengikat generasi berikutnya, dan <b>Mary Wollstonecraft</b> menjawab Burke lalu memperluas argumen itu kepada perempuan. Di benua Eropa, <b>Joseph de Maistre</b> memandang Revolusi sebagai hukuman ilahi dan menyerukan agar takhta dan altar dipulihkan.</p>
      <p><b>Inspirasi dan represi.</b> Kaum radikal di Inggris, Irlandia, dan negara-negara Jerman dan Italia membentuk klub dan berkorespondensi dengan Paris; Orang-Orang Irlandia Bersatu memberontak pada 1798 dengan bantuan Prancis. Pemerintah menjawab dengan represi: Inggris menangguhkan habeas corpus (1794) dan melarang pertemuan yang menghasut (1795). Tentara Revolusi mendirikan republik-republik saudara di Belanda, Swiss, dan Italia, yang menyebarkan hukum dan cita-citanya, tetapi juga pajak dan rekuisisinya.</p>
      <p>Figur ini adalah perdebatan itu sebagai dua tumpukan buku, masing-masing jatuh pada tahunnya: ${red('red')} sahabat-sahabat Revolusi, ${blue('blue')} para pengkritiknya, trikolor di antara mereka. Pada ${yr(H.flag)} bendera Haiti naik di belakangnya, menurut tradisi trikolor dengan warna putihnya dirobek.</p>`,
    cam: { target: [ST.debate, 1.4, 0], az: 0, el: 16, dist: 29 }, lit: 'burke', look: {}, scene: 'debate',
    fig: "Sahabat dan pengkritik Revolusi",
  },
  {
    kicker: '5.6', title: "Bangkit, Berjaya, dan Kalahnya Napoleon", sub: "pewaris Revolusi, penguasa Eropa, dan kejatuhannya",
    body: `
      <p class="lede">Napoleon Bonaparte, perwira artileri Korsika yang naik pangkat dalam perang-perang revolusioner, merebut kekuasaan pada ${yr(N.brumaire)} dan memerintah Prancis sampai 1815. Ia melakukan reformasi dalam negeri yang bertahan lama sambil membatasi hak-hak di balik fasad lembaga perwakilan, dan tentaranya menyebarkan cita-cita Revolusi ke seluruh Eropa, sampai kekaisarannya memicu nasionalisme yang turut menghancurkannya.</p>
      <p><b>Kebangkitan.</b> Napoleon membuat namanya dengan merebut kembali Toulon (1793), menaklukkan Italia utara (1796–1797), dan menyerbu Mesir (1798). Dalam kudeta 18 Brumaire (9 November 1799) ia menjadikan dirinya Konsul Pertama; plebisit menyetujui konstitusinya, menjadikannya konsul seumur hidup (${N.plebiscite}) dan kaisar: ia memahkotai dirinya sendiri di Notre-Dame pada 2 Desember 1804.</p>
      <table class="data">
        <tr><th>reformasi</th><th>apa yang dilakukannya</th></tr>
        <tr><td>Kitab Undang-Undang Sipil (${yr(N.code)})</td><td>satu hukum untuk seluruh Prancis: kesetaraan di depan hukum, hak milik, berakhirnya hak istimewa feodal, kebebasan beragama; juga kekuasaan suami atas istrinya dan ayah atas anak-anaknya</td></tr>
        <tr><td>Konkordat (${yr(N.concordat)})</td><td>damai dengan paus: Katolik diakui sebagai agama sebagian besar orang Prancis; tanah gereja tetap terjual; negara menunjuk para uskup</td></tr>
        <tr><td>karier terbuka bagi bakat</td><td>kenaikan pangkat berdasarkan prestasi, bukan kelahiran, di tentara dan negara; Legiun Kehormatan (1802)</td></tr>
        <tr><td>pendidikan</td><td>sekolah menengah negeri (lycée, 1802) untuk melatih perwira dan pejabat</td></tr>
        <tr><td>birokrasi terpusat</td><td>para prefek, ditunjuk di Paris, menjalankan setiap departemen; Bank Prancis (1800) menstabilkan mata uang</td></tr>
      </table>
      <p><b>Hak-hak dibatasi.</b> Napoleon mempertahankan majelis terpilih dengan sedikit kekuasaan dan memerintah dengan plebisit, yang memberi kediktatoran tampilan persetujuan rakyat. <b>Polisi rahasia</b> di bawah Joseph Fouché mengawasi lawan; <b>sensor</b> menutup sebagian besar surat kabar Paris dan mengendalikan sisanya; Kitab Undang-Undang itu <b>membatasi hak perempuan</b>, menjadikan istri secara hukum tunduk kepada suaminya. Ia memulihkan perbudakan di koloni-koloni (1802).</p>
      <p><b>Dominasi.</b> Metode militer baru, tentara massa wajib militer yang dibagi menjadi korps mandiri yang bergerak cepat dan berkumpul untuk bertempur, artileri massal, dan kenaikan pangkat berdasarkan prestasi, memungkinkannya menghancurkan koalisi demi koalisi: Austria dan Rusia di Austerlitz (1805), Prusia di Jena (1806), Rusia di Friedland (1807), Austria lagi di Wagram (1809). Ia membubarkan Kekaisaran Romawi Suci (1806) dan menata negara-negara Jerman dalam Konfederasi Rhein, menempatkan saudara-saudaranya di takhta Belanda, Napoli, Westfalen, dan Spanyol, dan mendirikan Kadipaten Warsawa. Di mana pun ia berkuasa ia menghapus hak istimewa feodal dan memperkenalkan Kitab Undang-Undang itu, menyebarkan cita-cita Revolusi ke seluruh Eropa. Tetapi di laut Inggris menang di Trafalgar (1805), dan <b>Sistem Kontinental</b>-nya (Dekret Berlin, ${yr(N.berlin)}), yang melarang barang Inggris masuk Eropa, lebih merugikan perdagangan Eropa sendiri daripada perdagangan Inggris.</p>
      <p><b>Tanggapan nasionalis.</b> Kekuasaan Prancis, pajak, dan wajib militer memicu perlawanan. Di <b>Spanyol</b>, sejak pemberontakan Madrid 2 Mei 1808, perang gerilya menahan ratusan ribu tentara Prancis, sementara tentara Inggris di bawah Wellington berperang di Portugal dan Spanyol. Di <b>negara-negara Jerman</b> <i>Addresses to the German Nation</i> karya Johann Gottlieb Fichte (1807–1808) dan perkumpulan mahasiswa serta patriotik menyerukan bangsa Jerman; para pembaru Prusia membebaskan para budak tani (1807) dan membangun kembali tentara. Di <b>Rusia</b> (1812) tentara mundur dan negeri dihancurkan sebelum sang penyerbu tiba (<b>kebijakan bumi hangus</b>); Moskow terbakar. Dari ${minard} prajurit Grande Armée yang menyeberangi Niemen, sekitar ${n(M.MARCH.moscow)} sampai di Moskow dan sekitar ${n(M.MARCH.home)} kembali menyeberanginya (angka Charles Minard).</p>
      <p><b>Kekalahan.</b> Koalisi Rusia, Prusia, Austria, Inggris, dan Swedia mengalahkan Napoleon di Leipzig, “Pertempuran Bangsa-Bangsa” (Oktober 1813), dan merebut Paris. Ia turun takhta (April 1814) dan diasingkan ke Elba, melarikan diri untuk <b>Seratus Hari</b>, dan dikalahkan di <b>Waterloo</b> (18 Juni 1815) oleh Wellington dan Blücher dari Prusia. Ia meninggal sebagai tawanan di St. Helena pada ${N.died}.</p>
      <p>Figur ini adalah peta kekaisaran lagi, kini dengan pertempuran Napoleon sebagai penanda (${red('red')} kemenangannya, ${blue('blue')} kekalahannya) dan, pada 1812, pawai ke Moskow dan kembali, tentara menyusut menurut angka Minard.</p>`,
    cam: { target: geo(ST.empire, 17, 49), az: 0, el: 60, dist: 60 }, lit: 'battles', look: { nap: 1 }, scene: 'empire',
    fig: "Pertempuran Napoleon dan pawai ke Moskow",
  },
  {
    kicker: '5.7', title: "Kongres Wina", sub: "keseimbangan, legitimasi, dan pembendungan, 1814–1815",
    body: `
      <p class="lede">Setelah Napoleon dikalahkan oleh koalisi kekuatan-kekuatan Eropa, Kongres Wina (1814–1815) berusaha memulihkan keseimbangan kekuatan di Eropa dan membendung bahaya gejolak revolusioner atau nasionalis di masa depan.</p>
      <p><b>Para pembuat perdamaian.</b> Menteri luar negeri Austria Pangeran Klemens von <b>Metternich</b> memimpin; Inggris mengirim Viscount <b>Castlereagh</b>, Tsar Rusia <b>Alexander I</b> datang sendiri, Prusia mengirim Pangeran Hardenberg, dan Prancis yang kalah diwakili oleh <b>Talleyrand</b>, yang berhasil memperoleh kursi bagi Prancis di antara kekuatan-kekuatan besar. Kongres bersidang sejak September 1814; Akta Akhirnya ditandatangani pada 9 Juni 1815, sembilan hari sebelum Waterloo.</p>
      <p><b>Prinsip.</b> <b>Keseimbangan kekuatan</b>: tidak ada satu negara pun boleh menguasai benua itu lagi, sehingga kekuatan-kekuatan besar diberi kompensasi wilayah secara kurang lebih seimbang. <b>Pembendungan Prancis</b>: Prancis dikelilingi tetangga yang lebih kuat, kerajaan Belanda di utara, Prusia di Rhein, Piedmont-Sardinia di tenggara. <b>Legitimasi</b>: dinasti-dinasti sah yang digulingkan oleh Revolusi dan Napoleon dipulihkan, Bourbon di Prancis, Spanyol, dan Napoli, paus di Roma.</p>
      <table class="data">
        <tr><th>kekuatan</th><th>perolehan</th></tr>
        ${M.GAINS.map(g => `<tr><td>${g.who}</td><td>${g.what}</td></tr>`).join('')}
        <tr><td>Inggris</td><td>tidak ada tanah di Eropa, tetapi pangkalan: Malta, Kepulauan Ionia (protektorat), Heligoland, Koloni Tanjung, Ceylon</td></tr>
      </table>
      <p><b>Prancis</b> pada mulanya diperlakukan dengan lunak: Perjanjian Paris pertama (1814) membiarkannya memiliki perbatasan 1792. Setelah Seratus Hari, perjanjian kedua (November 1815) memangkasnya kembali ke perbatasan 1790, mengenakan ganti rugi sebesar ${VI.indemnity} juta franc dan pendudukan sekutu sampai ${VI.occupationYears} tahun (berakhir pada ${VI.aixla}). Louis XVIII, saudara Louis XVI, memerintah di bawah piagam yang mempertahankan parlemen dan banyak hasil sipil Revolusi.</p>
      <p>Kekaisaran Romawi Suci tidak dipulihkan: sebagai gantinya sebuah <b>Konfederasi Jerman</b> yang terdiri dari ${VI.confed} negara, di bawah pimpinan Austria, menyatukan tanah-tanah Jerman secara longgar. Harapan nasionalis diabaikan: orang Polandia dibagi lagi, orang Italia dibiarkan di bawah kekuasaan atau pengaruh Austria, dan orang Belgia digabungkan dengan Belanda (mereka memberontak pada 1830).</p>
      <p><b>Konser Eropa.</b> Untuk mempertahankan penyelesaian itu, Inggris, Rusia, Austria, dan Prusia memperbarui aliansi mereka dalam <b>Aliansi Empat</b> (20 November 1815) dan sepakat bertemu dalam kongres-kongres; Prancis bergabung pada ${VI.aixla}. <b>Aliansi Suci</b> Alexander (September 1815) mengikat Rusia, Austria, dan Prusia untuk memerintah menurut prinsip-prinsip Kristen. Dalam praktiknya kekuatan-kekuatan konservatif memakai Konser itu untuk menumpas gerakan liberal dan nasionalis, seperti yang dilakukan Metternich dengan Dekret Karlsbad (${VI.carlsbad}), yang menyensor pers dan universitas Jerman. Inggris mundur dari campur tangan, dan sistem itu melemah; tetapi tidak ada perang umum Eropa selama satu abad, dan tidak ada di antara kekuatan-kekuatan besar sampai Perang Krimea (1853).</p>
      <p>Figur ini adalah peta 1815 yang dibangun perolehan demi perolehan: ${blue('blue')} Prancis dalam perbatasan 1790-nya, ${red('red')} apa yang diperoleh tiap pemenang, abu-abu tanah milik kekuatan-kekuatan besar sendiri; lalu pangkalan Inggris naik, dan terakhir ibu kota dinasti-dinasti yang dipulihkan.</p>`,
    cam: { target: geo(ST.vienna, 12, 49), az: 0, el: 62, dist: 50 }, lit: 'g_prussia', look: {}, scene: 'vienna',
    fig: "Peta 1815",
  },
  {
    kicker: '5.8', title: "Romantisisme", sub: "perasaan melawan akal budi; iman dibangkitkan kembali",
    body: `
      <p class="lede">Ketika nilai-nilai Pencerahan menguasai gagasan dan budaya Eropa, nilai-nilai itu ditantang pada akhir 1700-an dan awal 1800-an oleh kebangkitan ungkapan emosi dan perasaan di depan umum. Romantisisme muncul sebagai tantangan terhadap rasionalitas Pencerahan, dan kebangkitan keagamaan tumbuh bersamanya.</p>
      <p><b>Rousseau</b> membuka jalan. Penulis Pencerahan sendiri, ia mempertanyakan ketergantungan eksklusif pada akal budi dan menekankan peran emosi, dan alam, dalam perbaikan moral diri dan masyarakat. Novelnya <i>Julie</i> (1761) membuat sentimen menjadi mode, dan <i>Émile</i> (1762) mendesak agar anak-anak dididik melalui pengalaman alam, bukan hafalan.</p>
      <p><b>Gerakan Romantik</b> menghargai:</p>
      <table class="data">
        <tr><th>Pencerahan</th><th>Romantisisme</th></tr>
        <tr><td>akal budi, logika, sains</td><td>emosi, intuisi, imajinasi</td></tr>
        <tr><td>alam sebagai mesin yang teratur, untuk dipahami</td><td>alam sebagai yang liar, yang agung, sumber perasaan rohani</td></tr>
        <tr><td>hukum universal bagi semua orang</td><td>individu yang unik, sang jenius kreatif</td></tr>
        <tr><td>masa lalu klasik; kemajuan</td><td>Abad Pertengahan, tradisi rakyat, masa lalu bangsa</td></tr>
        <tr><td>agama dinilai dengan akal budi (deisme, skeptisisme)</td><td>iman dan perasaan keagamaan</td></tr>
      </table>
      <table class="data">
        <tr><th>tahun</th><th>siapa</th><th>apa</th></tr>
        ${M.ROMANTIC.map(r => `<tr><td>${r.y}</td><td>${r.who}</td><td>${r.what}</td></tr>`).join('')}
      </table>
      <p><i>Werther</i> karya Goethe, kisah seorang pemuda yang dihancurkan oleh gairah, melanda Eropa. Penyair Inggris Wordsworth dan Coleridge menemukan kebenaran dalam alam dan bahasa sehari-hari; penulis Jerman mengumpulkan dongeng rakyat (Bersaudara Grimm, sejak 1812) sebagai jiwa bangsa. Pelukis seperti Friedrich menampilkan individu yang sendirian di hadapan alam yang menggetarkan; Goya melukiskan ngerinya perang.</p>
      <p><b>Kebangkitan keagamaan.</b> Sejalan dengan Gerakan Romantik, kebangkitan keagamaan melanda Eropa. Di Inggris <b>John Wesley</b>, pastor Anglikan, merasa hatinya “dihangatkan secara aneh” dalam sebuah pertemuan di Aldersgate Street (${M.WESLEY.aldersgate}) dan sejak ${M.WESLEY.fieldPreaching} berkhotbah di udara terbuka kepada kerumunan penambang dan buruh. <b>Metodisme</b>-nya menekankan pertobatan pribadi, iman yang emosional, dan hidup yang disiplin, dan menyebar di antara kaum miskin pekerja; ia berpisah dari Gereja Inggris setelah wafatnya (${M.WESLEY.died}). Di tanah-tanah Jerman, Pietisme menekankan pengabdian batin; setelah Revolusi, kebangkitan Katolik menyusul, disuarakan oleh <i>Génie du christianisme</i> karya Chateaubriand.</p>
      <p><b>Kekuatan emosional politik massa.</b> Revolusi, perang, dan pemberontakan menunjukkan apa yang dapat digerakkan oleh perasaan: perayaan-perayaan revolusioner, <i>Marseillaise</i> (1792), levée en masse, dan pemberontakan patriotik melawan Napoleon di Spanyol dan negara-negara Jerman. Para penulis Romantik akan menjadikan bangsa, bahasa, dan sejarahnya sebagai objek gairah, dan nasionalisme Romantik akan membentuk abad setelah 1815.</p>
      <p>Figur ini mempertentangkan akal budi dengan perasaan: di satu sisi taman resmi Pencerahan (${blue('blue')}), geometri yang dipaksakan pada alam; di sisi lain yang agung, tebing-tebing, kabut yang melayang, dan seorang pengembara yang sendirian (${red('red')}) di puncak tertinggi, reruntuhan Gotik, dan kerumunan yang berkumpul mengelilingi seorang pengkhotbah lapangan.</p>`,
    cam: { target: [ST.roman - 0.3, 1.2, 0.3], az: 0, el: 22, dist: 42 }, lit: 'wanderer', look: {}, scene: 'roman',
    fig: "Akal budi dan perasaan",
  },
  {
    kicker: '5.9', title: "Kesinambungan dan Perubahan Negara-Negara Abad ke-18", sub: "apa yang diubah zaman revolusi, dan apa yang tidak",
    body: `
      <p class="lede">Antara ${M.PERIOD.from} dan ${M.PERIOD.to}, perkembangan dan tantangan terhadap tatanan politik membawa perubahan mendalam, tetapi sebagian besar tatanan lama bertahan, dan sebagian bahkan sengaja dipulihkan.</p>
      <table class="data">
        <tr><th></th><th>berubah</th><th>bertahan</th></tr>
        <tr><td>kedaulatan</td><td>gagasan kedaulatan rakyat dan konstitusi tertulis; republik di Prancis dan negara-negara saudarinya</td><td>monarki dipulihkan di Prancis, Spanyol dan Napoli; absolutisme di Rusia, Austria dan Prusia</td></tr>
        <tr><td>masyarakat</td><td>hak istimewa turun-temurun dan pungutan feodal dihapus di Prancis dan banyak wilayah yang dikuasai Napoleon; karier terbuka bagi yang berbakat; kesetaraan di depan hukum (Kode Napoleon)</td><td>kaum bangsawan mempertahankan tanah dan kedudukan di seluruh Eropa; perbudakan tani (serfdom) di Rusia; perempuan masih dikecualikan dari kewarganegaraan</td></tr>
        <tr><td>agama</td><td>tanah gereja dijual; toleransi beragama; negara mengendalikan para rohaniwan (Konkordat)</td><td>Katolik tetap menjadi iman sebagian besar rakyat Prancis; kebangkitan rohani (Metodisme, Pietisme, kebangkitan Katolik)</td></tr>
        <tr><td>sistem negara</td><td>Kekaisaran Romawi Suci lenyap; tentara wajib militer massal; Konser negara-negara besar</td><td>keseimbangan kekuatan, dipulihkan di Wina</td></tr>
        <tr><td>dunia</td><td>Inggris menjadi kekuatan terkemuka; Haiti merdeka; kekuasaan Inggris di India</td><td>perbudakan Atlantik di luar Haiti; kekaisaran dagang dan persaingannya</td></tr>
        <tr><td>gagasan</td><td>konservatisme (Burke), liberalisme dan nasionalisme sebagai kekuatan politik; Romantisisme</td><td>keyakinan Pencerahan pada akal dan hak-hak masih dominan</td></tr>
      </table>
      <p><b>Sebab-akibat.</b> Persaingan dagang melahirkan perang-perang itu (5.2, 5.3); biayanya, ditambah ketimpangan rezim lama dan gagasan Pencerahan, melahirkan Revolusi (5.1, 5.4); perang-perang Revolusi melahirkan Napoleon, yang penaklukannya menyebarkan reformasinya dan memicu nasionalisme (5.6); kekalahannya melahirkan penyelesaian Wina (5.7). Setiap perkembangan memicu reaksi: Burke melawan Revolusi, Konser Eropa melawan revolusi pada umumnya, Romantisisme melawan pemerintahan akal.</p>
      <p><b>Menulis tentangnya.</b> Argumen yang kuat menyebutkan sejauh mana perubahan terjadi, misalnya: “Meskipun Kongres Wina memulihkan raja-raja yang sah dan keseimbangan kekuatan, Revolusi Prancis mengubah politik Eropa secara permanen dengan menjadikan kedaulatan rakyat, kesetaraan hukum dan nasionalisme sebagai kekuatan yang dapat ditekan, tetapi tidak dapat dihapus, oleh tatanan yang dipulihkan.” Dukung dengan bukti yang spesifik: bertahannya Kode Napoleon di bawah Louis XVIII, revolusi 1820 dan 1830, pemberontakan Belgia.</p>
      <p>Gambar ini memperlihatkan seluruh periode dalam satu lajur: ${red('red')} perang dan revolusi di atas garis, ${blue('blue')} perjanjian dan penyelesaian yang berusaha membendungnya di bawah.</p>`,
    cam: { target: [ST.long - 1.8, 0.8, 0], az: 0, el: 12, dist: 66 }, lit: 'longstrip', look: {}, scene: 'long',
    fig: "Krisis dan reaksi, 1648–1815",
  },
];

const debPlate = b => ({ text: `${b.who}, <i>${b.title}</i> (${yr(b.y)}): ${b.idea}.`, facts: () => [['published', `${yr(b.y)}`], ['side', b.side ? "untuk Revolusi" : "menentangnya"]] });
const estPlate = (e, what) => ({ text: `${e.name}: ${e.who}. ${what}`, facts: () => [['people', `sekitar ${e.pop}%`], ['land', `sekitar ${e.land}%`], ["para deputi, 1789", `about ${e.deputies}`]] });
const routePlate = r => ({ text: `${r.name}.`, facts: () => [['power', { brit: "Britania", fr: 'France', dutch: "Republik Belanda" }[r.kind]]] });
const colPlate = k => ({ text: { brit: "Inggris dan koloni-koloninya, naik seiring setiap koloni direbut (Jamaika dan pulau-pulau Karibia terlalu kecil untuk petak peta).", fr: "Prancis dan koloni-koloninya: Prancis Baru dan Louisiana hingga 1760-an, Saint-Domingue hingga 1804, Senegal, Guyana; India selatan di bawah pengaruh Dupleix, 1749–1761.", dutch: "Republik Belanda dan koloni-koloninya: Hindia Timur, Ceylon hingga 1796, Tanjung Harapan hingga 1806, Suriname, Nieuw Nederland hingga 1664." }[k],
  facts: s => { const y = M.globeYear(s.c), r = M.overNow(y); return [['year', `${yr(y)}`], ["perubahan terakhir", r ? `${yr(r.y)}: ${r.o.name} → ${r.k ? { brit: "Britania", fr: 'France', dutch: "Belanda" }[r.k] : 'lost'}` : '—']]; } });
const gainPlate = g => ({ text: `${g.who} memperoleh ${g.what}.`, facts: () => [['gainer', g.who]] });
const empFacts = k => s => { const y = M.empYear(s.c), e = M.empEvent(y); return [['year', `${yr(y)}`], ['latest', e ? e.text : '—']]; };

export const PLATES = {
  empire: { text: "Prancis dan wilayah yang dianeksasi serta diperintah dari Paris: Belgia dan tepi kiri Sungai Rhein (1795–1797), Piedmont, Genoa, Toskana dan Roma, Holland dan pesisir Laut Utara (1810), Illyria dan, sejak 1812, Katalonia.", facts: empFacts('emp') },
  satellites: { text: "Negara-negara bawahan: republik-republik saudari pada 1790-an (Batavia, Helvetia, Cisalpina, Liguria, Roma), lalu kerajaan-kerajaan di bawah keluarga Napoleon (Holland, Napoli, Westfalen, Spanyol), Kerajaan Italia, Konfederasi Rhein dan Kadipaten Warsawa.", facts: empFacts('sat') },
  allies: { text: "Negara-negara yang terikat pada Prancis sebagai sekutu setelah kalah atau lewat perjanjian: Prusia setelah Tilsit (1807), Austria setelah Napoleon menikahi Marie-Louise (1810), Denmark-Norwegia setelah Inggris membombardir Kopenhagen (1807). Rusia adalah sekutu Prancis sejak Tilsit hingga 1812, digambarkan di sini sebagaimana adanya: tidak ditaklukkan.", facts: empFacts('ally') },
  battles: { text: "Pertempuran Napoleon, tiap pin naik pada tahunnya: merah kemenangan Prancis, biru kekalahan atau pemberontakan melawan Prancis.", facts: () => M.BATTLES.map(b => [`${b.name} ${yr(b.y)}`, b.text]) },
  march: { text: `Pawai ke Moskow, 1812: Grande Armée menyeberangi Sungai Niemen pada 24 Juni, tiba di Moskow pada 14 September dan pergi pada 19 Oktober. Bagan terkenal Charles Minard (1869) mencatat ${minard} prajurit pada awal, sekitar ${n(M.MARCH.moscow)} di Moskow dan sekitar ${n(M.MARCH.home)} pada akhir.`, facts: s => { const y = M.empYear(s.c); return [['year', `${yr(y)}`], ["prajurit (Minard)", M.marchOn(y) ? `about ${n(Math.round(M.marchMen(y) / 1000) * 1000)}` : '—']]; } },
  clergy_people: estPlate(CL, "Uskup dan kepala biara biasanya bangsawan; pastor paroki sering memiliki keluhan yang sama dengan Golongan Ketiga."),
  nobles_people: estPlate(NO, "“Bangsawan pedang” yang lama dan “bangsawan toga” yang lebih baru, yang membeli jabatan; bebas dari pajak taille."),
  third_people: estPlate(TH, "Dari bankir dan pengacara hingga petani dan buruh: golongan ini membayar sebagian besar pajak."),
  land: { text: "Bagian tanah Prancis yang dimiliki tiap golongan (perkiraan). Para petani memiliki sebagian besar sisanya, dalam petak kecil, dan masih berutang pungutan kepada tuan tanah mereka.", facts: () => M.ESTATES.map(e => [e.name, `sekitar ${e.land}%`]) },
  clergy_deputies: estPlate(CL, "Pada 1789 para deputinya sebagian besar pastor paroki, dan pada 19 Juni sebagian besar memilih bergabung dengan Golongan Ketiga."),
  nobles_deputies: estPlate(NO, "Sebagian besar deputinya menentang pemungutan suara per kepala; minoritas liberal bergabung dengan Majelis Nasional pada 25 Juni."),
  third_deputies: estPlate(TH, "Raja menggandakan jumlah deputinya (Desember 1788) tetapi pada mulanya tetap mempertahankan pemungutan suara per golongan, yang membuat penggandaan itu tak berarti."),
  assembly: { text: "Pada 17 Juni 1789 Golongan Ketiga menyatakan diri sebagai Majelis Nasional, mengaku berbicara atas nama bangsa; karena dikunci di luar aulanya, mereka mengucapkan Sumpah Lapangan Tenis pada 20 Juni.", facts: () => [['declared', "17 Juni 1789"], ['oath', "20 Juni 1789"]] },
  vote: { text: "Pemungutan suara per golongan memberi tiap golongan satu suara, sehingga kaum rohaniwan dan bangsawan dapat mengalahkan Golongan Ketiga dua banding satu; pemungutan suara per kepala akan memberi Golongan Ketiga, dengan deputinya yang digandakan, sekitar separuh suara.", facts: s => [['now', { people: "rakyat", land: "tanah", seat: "para deputi duduk di kursinya", order: "suara per golongan: 2 banding 1", assembly: "Majelis Nasional", back: '—' }[M.estPhase(s.c)]]] },
  ...Object.fromEntries(['brit', 'fr', 'dutch'].map(k => [`col_${k}`, colPlate(k)])),
  ...Object.fromEntries(M.ROUTES.map(r => [`rt_${r.key}`, routePlate(r)])),
  ports: { text: "Pelabuhan-pelabuhan perdagangan itu: pelabuhan budak dan gula Eropa, pesisir Afrika Barat, pulau-pulau gula, dan pangkalan-pangkalan Asia milik kongsi dagang.", facts: () => M.PORTS.map(p => [p.name, { brit: "Inggris", fr: "Prancis", dutch: "Belanda" }[p.kind]]) },
  rivalpins: { text: "Pertempuran persaingan Inggris–Prancis, tiap pin naik pada tahunnya: merah kemenangan Inggris, biru kemenangan Prancis atau sekutu Prancis.", facts: () => M.RIVAL_PINS.map(b => [`${b.name} ${yr(b.y)}`, b.text]) },
  revstrip: { text: "Revolusi, 1789–1799, dalam satu lajur. Biru: fase liberal; merah: republik radikal dan Teror; abu-abu: Thermidor dan Direktori. Di atas garis, tindakan majelis dan pemerintah; di bawah, massa, kaum perempuan dan perang.", facts: s => { const y = M.terrorYear(s.c), e = M.revNow(y), p = M.phaseAt(y); return [['date', `${yr(y)}`], ['phase', p ? p.name : "sebelum Etats Généraux"], ['last', e ? e.text : '—']]; } },
  guillotine: { text: `Guillotine, dipakai pada April 1792 sebagai cara mati yang cepat dan setara bagi setiap terpidana, apa pun pangkatnya. Pada masa Teror, alat ini melaksanakan sebagian besar dari ${n(M.GREER.total)} hukuman mati resmi.`, facts: s => [['blade', M.bladeDown(M.terrorYear(s.c)) > 0.5 ? 'down' : 'up'], ["pertama kali dipakai", "April 1792"]] },
  ...Object.fromEntries(M.DEBATE.map(b => [b.key, debPlate(b)])),
  tricolour: { text: "Trikolor, biru, putih dan merah: bendera Revolusi, bendera Prancis sejak 1794.", facts: () => [] },
  haiti: { text: `Bendera Haiti, diterima di Arcahaie pada 18 Mei ${yr(H.flag)}; menurut tradisi Dessalines membuatnya dengan merobek bagian putih dari trikolor Prancis. Haiti menyatakan kemerdekaan pada 1 Januari ${yr(H.independence)}.`, facts: () => [['flag', `${yr(H.flag)}`], ['independence', `${yr(H.independence)}`]] },
  france1815: { text: `Prancis setelah Perjanjian Paris kedua (November 1815): perbatasannya kembali ke tahun 1790, ganti rugi ${VI.indemnity} juta franc, tentara pendudukan sekutu hingga ${VI.aixla}.`, facts: () => [['borders', '1790'], ['indemnity', `${VI.indemnity} juta franc`]] },
  ...Object.fromEntries(M.GAINS.map(g => [`g_${g.key}`, gainPlate(g)])),
  powers: { text: "Wilayah negara-negara besar sendiri: Inggris, Rusia, Austria, Prusia. Bersama Prancis sejak 1818 mereka membentuk Konser Eropa.", facts: () => [["Aliansi Empat", "20 November 1815"], ["Aliansi Suci", "September 1815"]] },
  bases: { text: "Inggris tidak mengambil wilayah di Eropa, tetapi mengambil pangkalan yang menguasai jalur laut: Malta dan Kepulauan Ionia di Mediterania, Heligoland di Laut Utara, dan di luar peta ini Koloni Tanjung dan Ceylon dalam perjalanan ke India.", facts: () => M.BRIT_BASES.map(b => [b.name, "Inggris"]) },
  restored: { text: "Legitimasi: dinasti-dinasti yang digulingkan oleh Revolusi dan Napoleon, kembali ke takhta mereka.", facts: () => M.RESTORED.map(r => [r.name, r.who]) },
  garden: { text: "Taman formal, seperti di Versailles: pohon-pohon yang dipangkas rapi pada kisi-kisi, jalan setapak yang lurus. Alam menurut Pencerahan: teratur, rasional, dikuasai.", facts: () => [] },
  peaks: { text: "Yang agung (sublim): alam liar yang menggetarkan, membangkitkan kekaguman dan bahkan ketakutan. Para penyair dan pelukis Romantik mencarinya di Pegunungan Alpen dan Lake District.", facts: () => [] },
  wanderer: { text: "Seorang pengembara sendirian di puncak, seperti dalam Wanderer above the Sea of Fog karya Caspar David Friedrich (sekitar 1818): perasaan individu di hadapan alam.", facts: () => [] },
  fog: { text: "Kabut yang berarak di antara tebing: misteri dan hal yang tak terselami, apa yang tak dapat dipetakan oleh akal.", facts: () => [] },
  ruin: { text: "Reruntuhan bergaya Gotik: kaum Romantik mencintai Abad Pertengahan, yang oleh Pencerahan dicemooh sebagai zaman “kegelapan”, dan melihat di dalamnya masa lalu suatu bangsa.", facts: () => [] },
  revival: { text: `Kebangkitan rohani: John Wesley berkhotbah di udara terbuka dari ${M.WESLEY.fieldPreaching} kepada orang banyak yang tidak bisa atau tidak mau pergi ke gereja, menekankan pertobatan pribadi dan iman yang penuh perasaan. Metodisme tumbuh darinya.`, facts: () => [["Aldersgate", `${M.WESLEY.aldersgate}`], ["berkhotbah di lapangan", `from ${M.WESLEY.fieldPreaching}`], ["Wesley wafat", `${M.WESLEY.died}`]] },
  longstrip: { text: "Periode ini dalam satu lajur, 1648–1815. Merah: perang dan revolusi; biru: perjanjian, penyelesaian dan reformasi.", facts: s => { const y = M.longYear(s.c), e = M.longNow(y); return [['year', `${yr(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};

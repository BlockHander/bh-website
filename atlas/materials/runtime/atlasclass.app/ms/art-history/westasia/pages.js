// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const B = M.BASIN, C = M.CARPET, K = M.KAABA, J = M.JOWO, G = M.GAYU, P = M.PETRA, BA = M.BAMIYAN, D = M.DOME, F = M.FOLIO, S = M.STAGES;
const mil = n => `${Math.round(n / 1e6)} million`;

export const PAGES = [
  {
    kicker: "Unit 7", title: "Asia Barat dan Tengah", sub: "500 BCE–1980 CE",
    body: `
      <p class="lede">Tanah dari Semenanjung Arab dan Levant melalui Anatolia dan Iran hingga Afghanistan dan Tibet ialah teras Jalan Sutera, laluan yang menghubungkan dunia Greco-Rom dengan India dan China. Sebelas karya wajib dalam unit ini membawa idea dan bentuk di sepanjang laluan itu: seni bina Hellenistik yang dipotong pada tebing di Jordan, arca Buddha di lembah Afghanistan, landskap China dalam buku Parsi.</p>
      <p>Kebanyakannya dibuat untuk agama, penaung atau tempat ziarah. Dua tradisi menyatukan seni keagamaan wilayah ini: <b>Buddhisme</b>, yang bermula di Asia Selatan pada abad ke-6 SM, dan <b>Islam</b>, yang bermula di Asia Barat pada abad ke-7 TM. Seni keagamaan Islam menggunakan kaligrafi, hiasan geometri dan tumbuhan dan tanpa tokoh; istana Islam menghasilkan seni figuratif yang banyak, dalam buku, kerja logam dan tekstil. Seni Buddha bersifat figuratif pada terasnya.</p>
      <p>Rajah menjalankan jam dari ${M.fmtYear(M.MAP.from)} hingga ${M.fmtYear(M.MAP.to)}: setiap karya muncul, ${red('red')}, di tapaknya apabila jam sampai pada tarikhnya.</p>
      <table class="data">
        <tr><th>topik</th><th></th><th>karya</th></tr>
        <tr><td>7.1</td><td>Bahan, proses dan teknik</td><td>188, 189, 191</td></tr>
        <tr><td>7.2</td><td>Tujuan dan khalayak</td><td>183, 184, 186, 190</td></tr>
        <tr><td>7.3</td><td>Interaksi dalam dan antara budaya</td><td>181, 182, 185, 187</td></tr>
      </table>
      <p>Bentuk seni yang diketengahkan CED ialah seramik, kerja logam, tekstil, lukisan dan kaligrafi. Unit 7 ialah kira-kira ${M.UNIT.share} daripada bahagian aneka pilihan.</p>`,
    cam: { target: [ST.map + 0.8, 0, 0.5], az: 0, el: 62, dist: 86 }, lit: 'w183', look: {}, scene: 'map',
    fig: "Sebelas karya di Jalan Sutera",
  },
  {
    kicker: '7.1', title: "Baptistère de St. Louis", sub: "besen Mamluk yang membaptis raja-raja Perancis",
    body: `
      ${plate(188)}
      <p class="lede">Besen lebar daripada loyang yang dipalu, kira-kira ${B.h} cm tinggi dan ${B.d} cm lebar, dibuat di Mesir atau Syria zaman Mamluk sekitar 1320–1340 dan dilitupi di dalam dan di luar dengan tokoh yang ditatah perak dan emas.</p>
      <p><b>Tatahan</b> ialah tekniknya: tukang logam membentuk besen daripada sehelai loyang, memotong reka bentuk ke permukaannya, memalu perak dan emas ke dalam torehan, mengukir butiran pada logam berharga, dan mengisi latar dengan pes hitam supaya tokoh menonjol. Di luar, <b>frieze</b> ${B.onFoot} tokoh berjalan kaki (pemburu, pelayan, pembesar istana Mamluk) diselangi ${B.roundels} <b>roundel</b>, masing-masing dengan seorang penunggang kuda; jalur haiwan berlari di atas dan di bawah, dan ikan serta makhluk air memenuhi bahagian bawah di dalam. Pembuatnya, <b>Muhammad ibn al-Zain</b>, menandatanganinya ${B.signed} kali, kebanggaan yang luar biasa bagi seorang tukang logam.</p>
      <p>Tiada inskripsi yang menamakan penaungnya, dan sarjana masih tidak sependapat tentang siapa tokoh-tokoh itu dan untuk siapa ia dibuat: seorang emir Mamluk, seorang sultan, atau pembeli Eropah. Menjelang kira-kira 1440 ia berada di perbendaharaan Sainte-Chapelle di Vincennes, berhampiran Paris. Ia digunakan untuk membaptis <b>Louis XIII</b> yang bakal menjadi raja pada ${B.louis13}, dan kali terakhir pada ${B.last}. Namanya legenda kemudian: Louis IX, Saint Louis, meninggal pada ${B.saintDied}, berdekad-dekad sebelum ia dibuat.</p>
      <p>Dalam peperiksaan: kerja logam Islam, yang diiktiraf secara meluas sebagai salah satu seni hiasan terbaik dunia zaman pertengahan; imejan figuratif pada objek sekular; dan karya yang fungsinya berubah apabila ia berpindah dari satu budaya ke budaya lain.</p>
      <p>Rajah memutar besen: ${red('red')} frieze tokoh, ${blue('blue')} roundel; di sebelahnya, jalur perak dipalu ke dalam torehan pada loyang.</p>`,
    cam: { target: [ST.basin + 1.3, 0.8, 0], az: 0, el: 24, dist: 16 }, lit: 'frieze', look: {}, scene: 'basin',
    fig: "Perak dipalu ke dalam loyang",
  },
  {
    kicker: '7.1', title: "Bahram Gur Melawan Karg", sub: "folio daripada Shahnama Il-Khan Agung",
    body: `
      ${plate(189)}
      <p class="lede"><i>Shahnama</i> (Kitab Raja-raja), epik Firdawsi tentang raja-raja Iran sebelum Islam, siap pada ${G.poem}. Kira-kira tiga abad kemudian pemerintah Mongol Iran, <b>Il-Khan</b>, menyalin dan melukisnya secara besar-besaran di istana mereka di Tabriz pada 1330-an; ${M.BAHRAM.survive} lukisannya masih ada, bertaburan sejak manuskrip itu dipecahkan pada awal abad ke-20.</p>
      <p>Bahram Gur ialah raja Sasan yang sebenar (${M.BAHRAM.reign[0]}–${M.BAHRAM.reign[1]}), diingati sebagai pemburu. Dalam puisi itu raja India memintanya membersihkan negeri daripada <b>karg</b>, raksasa: Bahram melemahkannya dengan anak panah dan memenggal kepalanya dengan pedang. Di sini karg ialah serigala bertanduk.</p>
      <p>Lukisan itu memenuhi lebar halaman, dengan bait-bait dalam enam lajur di atas dan di bawah. Wira terlalu besar untuk bingkainya: tepi atasnya memotongnya. Kepala karg, menitiskan darah, terletak dekat dengan kita di tengah, dan badannya yang panjang menarik mata ke kiri; tetapi litar membawa mata kembali kepada wira, naik melalui tanduk karg, di sepanjang dahan melengkung pokok, kepada Bahram, dan turun melalui pandangannya dan kudanya. Pokok berbonggol, bentuk bertindih dan sapuan berus pantas berasal daripada lukisan landskap <b>China</b>, yang dikenali di Tabriz melalui skrol dan seramik yang diimport: empayar Mongol menghubungkan Iran dan China.</p>
      <p>Maknanya bagi istana Mongol: raja adil yang menewaskan kekacauan, model bagi dinasti asing yang kini memerintah Iran dan menuntut wiranya. Dakwat, cat air legap, emas dan perak pada kertas: objek mewah untuk khalayak istana yang peribadi, tempat lukisan figuratif sesuai.</p>
      <p>Rajah: ${red('red')} litar yang dilalui mata mengelilingi wira, ${blue('blue')} karg.</p>`,
    cam: { target: [ST.bahram, 2.1, 0], az: 0, el: 4, dist: 13 }, lit: 'circuit', look: {}, scene: 'bahram',
    fig: "Litar mengelilingi wira",
  },
  {
    kicker: '7.1', title: "Permaidani Ardabil", sub: "permaidani Safawi untuk makam sebuah dinasti",
    body: `
      ${plate(191)}
      <p class="lede">Satu daripada sepasang permaidani yang ditenun untuk makam Syeikh Safi al-Din di Ardabil, di barat laut Iran, tempat persemadian nenek moyang syah <b>Safawi</b>. Shah Tahmasp menugaskannya ketika beliau membesarkan makam itu; panel di satu hujung memberi tarikh, ${C.ah} H (1539–40), dan nama orang yang mengetuai kerja itu, <b>Maqsud dari Kashan</b>.</p>
      <p>Panjangnya kira-kira ${(C.l / 100).toFixed(1)} m dan lebarnya ${(C.w / 100).toFixed(1)} m. Asasnya (loseng dan pakan) ialah sutera putih; pilenya bulu domba dalam ${C.colours} warna, disimpul dengan <b>simpulan tak simetri</b>, purata ${C.perIn2} setiap inci persegi, lebih kurang ${mil(M.knotsTotal)} kesemuanya. Kepadatan itulah yang membolehkan butirannya yang halus.</p>
      <p>Reka bentuknya: <b>medalion</b> tengah keemasan, bintang matahari dikelilingi ${C.pendants} loket bujur, pada medan biru tua dua lapis gulungan tumbuhan berlingkar; suku medalion di penjuru; dan pada paksi panjang dua <b>pelita gantung</b>, satu lebih besar daripada yang lain. Pelita ialah imej cahaya ilahi (dan tuntutan Safawi bahawa mereka keturunan Nabi). Mengapa dua saiz? Satu bacaan: dilihat dari hujung dengan pelita yang lebih kecil, kedua-duanya kelihatan sama besar. Yang lain meragui bahawa perspektif sedemikian dimaksudkan. Inskripsinya ialah bait penyair Hafiz: “Selain ambang pintu-Mu, tiada tempat berlindung bagiku di seluruh dunia. Selain pintu ini, tiada tempat berehat bagi kepalaku” (terjemahan V&A).</p>
      <p>Makam itu menjual permaidani pada 1888; Victoria and Albert Museum membeli yang ini pada ${C.bought}, sebahagiannya disambung daripada yang satu lagi, yang kini di Los Angeles. Dalam peperiksaan: tekstil sebagai seni utama wilayah ini yang diperdagangkan, bengkel istana, dan permaidani yang dibuat untuk tempat suci.</p>
      <p>Rajah menenunnya baris demi baris: ${red('red')} medalion dan loketnya, ${blue('blue')} kedua-dua pelita dan garis pandangan ke arahnya dari hujung dekat.</p>`,
    cam: { target: [ST.ardabil, 0, 0.8], az: 0, el: 52, dist: 15 }, lit: 'medallion', look: {}, scene: 'ardabil',
    fig: "Disimpul baris demi baris",
  },
  {
    kicker: '7.2', title: "Kaabah", sub: "tempat paling suci dalam Islam",
    body: `
      ${plate(183)}
      <p class="lede">Di tengah Masjidil Haram di Mekah berdiri Kabah (“kubus”): bangunan batu granit, kira-kira ${K.h[0]}–${K.h[1]} m tinggi (angka yang diterbitkan berbeza-beza), dengan sisi kira-kira ${K.w} dan ${K.d} m. Umat Islam di mana-mana bersolat menghadapnya: arahnya ialah <b>kiblat</b>.</p>
      <p>Ia lebih tua daripada Islam. Tradisi Islam berpegang bahawa Nabi Ibrahim dan anaknya Ismail membinanya; sebelum Islam ia tempat suci banyak dewa, dengan berhala di dalam dan sekelilingnya. Apabila Nabi Muhammad menawan Mekah pada ${K.conquest} baginda menyingkirkan berhala dan mempersembahkannya semula kepada Tuhan Yang Esa; CED menarikhkan pengabdian semula itu pada 631–632. Ia telah dibaiki dan dibina semula berkali-kali sejak itu: selepas banjir meruntuhkan dindingnya pada 1626 ia dibina semula dalam granit. <b>Hajar Aswad</b> terletak di sudut timurnya.</p>
      <p>Ia diselubungi <b>kiswah</b>, kain sutera hitam yang diperbaharui setiap tahun, dengan jalur (<b>hizam</b>) ayat Al-Quran yang disulam dengan benang berbalut emas kira-kira dua pertiga ke atas. Tiada imej: hanya bentuk, kain dan kata-kata.</p>
      <p>Kabah ialah matlamat <b>haji</b>, ibadah ke Mekah yang patut ditunaikan setiap Muslim yang mampu sekali seumur hidup. Di tengahnya ialah <b>tawaf</b>: jemaah berjalan ${K.circuits} kali mengelilingi Kabah, berlawanan arah jam, bermula di sudut Hajar Aswad. Dalam peperiksaan: ziarah sebagai tujuan seni bina, kiblat, dan monumen yang fungsi dan maknanya berubah sementara bentuknya kekal.</p>
      <p>Rajah: ${red('red')} hizam dan sudut Hajar Aswad; ${blue('blue')} jemaah tawaf, berjalan ${K.circuits} pusingan.</p>`,
    cam: { target: [ST.kaaba, 0.9, 0], az: 100, el: 30, dist: 19 }, lit: 'hizam', look: {}, scene: 'kaaba',
    fig: "Tujuh pusingan, berlawanan arah jam",
  },
  {
    kicker: '7.2', title: "Jowo Rinpoche", sub: "imej paling suci di Tibet",
    body: `
      ${plate(184)}
      <p class="lede">Jowo Rinpoche (“tuan berharga”) ialah patung Buddha Shakyamuni yang duduk, bersadur emas dan bertatah permata, di Kuil Jokhang di Lhasa. Tradisi mengatakan puteri Tang Wencheng membawanya dari China sebagai sebahagian daripada maharnya apabila berkahwin dengan raja Tibet Songtsen Gampo; CED menarikhkan ketibaannya pada ${J.brought}.</p>
      <p>Ia dipercayai menunjukkan Buddha pada usia kira-kira dua belas tahun, dan tradisi berpegang bahawa ia dibuat pada zaman hidupnya, atas permintaannya sendiri, sebagai rupanya: itulah sebabnya ia sangat dihormati. Kuil Songtsen Gampo mula dibina kira-kira ${J.temple}, bersama tukang Nepal; imej itu dipindahkan ke dalamnya dari kuil Lhasa yang lain, Ramoche, selepas kematian raja. Rupanya berubah dengan kesetiaan: pada ${J.crowned} pembaharu <b>Tsongkhapa</b> mempersembahkan mahkota kepadanya, dan penziarah telah menambah permata, jubah dan persembahan sejak itu. Ia ialah subjek catatan CED bahawa seni Buddha ialah <b>budaya ikonik</b>: imej diseru dan dimuliakan, hadir di tempat suci.</p>
      <p>Penziarah datang dari seluruh Tibet. Mereka berjalan mengelilingi imej itu <b>mengikut arah jam</b>, dalam tiga lingkaran: <b>Nangkhor</b> di dalam kuil, <b>Barkhor</b> mengelilingi kuil (kira-kira ${J.barkhorKm} km, juga jalan pasar Lhasa) dan <b>Lingkhor</b> mengelilingi bandar lama, sebahagian daripadanya sujud pada setiap langkah.</p>
      <p>Dalam peperiksaan: ziarah dalam Buddhisme seperti dalam Islam, karya yang penaung dan khalayaknya ialah generasi demi generasi penganut, dan yang maknanya datang daripada kisah dan penggunaannya sama seperti daripada bentuknya.</p>
      <p>Rajah: ${red('red')} Jowo dalam kapelnya; ${blue('blue')} penziarah pada tiga lingkaran, mengikut arah jam (bulatan adalah skema, bukan mengikut skala).</p>`,
    cam: { target: [ST.jowo, 0.9, 0.3], az: 0, el: 36, dist: 18 }, lit: 'jowo', look: {}, scene: 'jowo',
    fig: "Tiga lingkaran, mengikut arah jam",
  },
  {
    kicker: '7.2', title: "Masjid Agung Isfahan", sub: "masjid jemaah yang dibina selama seribu tahun",
    body: `
      ${plate(186)}
      <p class="lede">Masjid-e Jameh, masjid Jumaat (jemaah) Isfahan, mula dibina kira-kira ${M.MOSQUE.first} dan diubah oleh hampir setiap dinasti yang memerintah Iran selepas itu. Pelannya ialah rekod perubahan itu.</p>
      <ul>
        <li><b>${S[0].when}</b>: masjid <b>hipostil</b>, halaman dikelilingi dewan tiang bata, ${M.BAYS.qibla} petak dalam di sisi kiblat (sisi menghadap Mekah), ${M.BAYS.back} di hadapannya, ${M.BAYS.side} di sisi.</li>
        <li><b>${S[1].when}</b>: di bawah <b>Saljuk</b>, yang menjadikan Isfahan ibu kota mereka, wazir Nizam al-Mulk menggantikan tiang di hadapan <b>mihrab</b> dengan kubah bata besar, kubah batu terbesar dunia Islam pada masa itu; pada ${S[2].when} saingannya Taj al-Mulk membina kubah kedua di utara.</li>
        <li><b>Awal abad ke-12</b>, selepas kebakaran pada ${M.MOSQUE.fire}: empat <b>iwan</b>, dewan berkubah terbuka ke halaman, satu di tengah setiap sisi, yang terbesar menuju ke kubah mihrab. <b>Pelan empat iwan</b> ini menjadi pelan masjid piawai Iran dan seterusnya.</li>
        <li><b>${M.MOSQUE.mihrab}</b>: mihrab stuko berukir untuk pemerintah Il-Khan Uljaytu; dari abad ke-15, jubin berglaze yang kini menutup fasad halaman; pada abad ke-17, menara <b>Safawi</b> di sebelah iwan selatan.</li>
      </ul>
      <p>Iwan dan kubah dilapisi <b>muqarnas</b>, tingkat relung kecil; permukaannya membawa kaligrafi, hiasan geometri dan tumbuhan, dan tiada tokoh. Setiap masjid mempunyai <b>dinding kiblat</b> dengan mihrabnya, relung yang menandakan arah solat; masjid jemaah menambah <b>mimbar</b>, menara dan halaman untuk masyarakat yang berhimpun pada hari Jumaat. Dalam peperiksaan: jubin dan bata Parsi, pelan empat iwan, serta kesinambungan dan perubahan dalam satu bangunan.</p>
      <p>Rajah membina pelan secara berperingkat: ${blue('blue')} tiang hipostil, ${red('red')} empat iwan yang menggantikan sebahagiannya.</p>`,
    cam: { target: [ST.isfahan, 0.5, -0.3], az: 18, el: 46, dist: 26 }, lit: 'iwans', look: {}, scene: 'isfahan',
    fig: "Pelan yang dibina selama berabad-abad",
  },
  {
    kicker: '7.2', title: "Istana Gayumars", sub: "Sultan Muhammad, daripada Shahnama Shah Tahmasp",
    body: `
      ${plate(190)}
      <p class="lede">Lukisan daripada salinan <i>Shahnama</i> paling mewah yang pernah dibuat, bermula di Tabriz pada 1520-an di bawah syah Safawi pertama, Ismail I, dan disiapkan untuk anaknya yang muda <b>Shah Tahmasp</b>, dengan ${G.paintings} lukisan oleh seniman terbaik istana. Yang ini, dikaitkan dengan <b>Sultan Muhammad</b>, boleh dikatakan yang paling hebat antaranya.</p>
      <p>Gayumars ialah raja pertama dalam puisi itu. Dia memerintah dari gunung selama ${G.reign} tahun atas dunia yang manusianya memakai kulit harimau bintang dan haiwan liar jinak. Di sini dia duduk di atas takhta berbatu di atas halaman, istananya mengelilinginya; dia memandang ke arah anaknya Siyamak, dan bertentangan dengan Siyamak berdiri malaikat <b>Surush</b>, yang datang memberi amaran bahawa Ahriman yang jahat merancang terhadap anaknya. Ketiga-tiganya membentuk segi tiga, dan di dalamnya terletak dukacita kisah itu.</p>
      <p>Gaya itu menggabungkan dua aliran: keanggunan terkawal <b>Herat</b>, ibu kota Timurid, dan lukisan <b>Tabriz</b> yang lebih berani dan fantastik. Semuanya terperinci: bulu, air memercik, batu bertukar daripada biru kepada hijau, berpuluh-puluh wajah manusia dan haiwan tersembunyi dalam batu. Tokoh-tokoh itu hidup dalam <b>ruang cetek yang dicondongkan</b> seperti yang diperihalkan CED, naik ke atas halaman, dan landskap serta langit emas tumpah melepasi bingkai bergaris ke jidar di tiga sisi.</p>
      <p>Bacaannya telah berubah: sarjana lama menamakan tokoh yang berdiri itu Hushang, cucu Gayumars; Aga Khan Museum, yang memiliki halaman itu, membacanya sebagai Surush. Manuskrip itu diberikan kepada sultan Uthmaniyah Selim II pada ${G.gift}, hadiah diplomatik; ia dipecahkan pada abad ke-20. Dalam peperiksaan: naungan diraja, buku untuk raja yang mengajar pemerintahan, dan lukisan Persianate, yang membentuk seni Uthmaniyah dan Mughal.</p>
      <p>Rajah: ${red('red')} segi tiga tiga tokoh itu; ${blue('blue')} lukisan yang memecah keluar dari bingkainya.</p>`,
    cam: { target: [ST.gayumars, 2.2, 0], az: 0, el: 4, dist: 13 }, lit: 'triangle', look: {}, scene: 'gayumars',
    fig: "Segi tiga, dan bingkai yang pecah",
  },
  {
    kicker: '7.3', title: "Petra: Perbendaharaan dan Kuil Agung", sub: "seni bina Hellenistik yang dipotong pada tebing",
    body: `
      ${plate(181)}
      <p class="lede">Petra, di selatan Jordan, ialah ibu kota <b>Nabataean</b>, bangsa Arab yang menjadi kaya daripada perdagangan kafilah kemenyan dan rempah. Monumennya tidak dibina tetapi <b>dipotong daripada batu</b>: tebing batu pasir itu sendiri.</p>
      <p><b>Perbendaharaan</b> (al-Khazneh), awal abad ke-1 TM, ialah fasad selebar kira-kira ${P.w} m dan hampir ${Math.round(P.h / 10) * 10} m tinggi di hujung gaung sempit (Siq) yang menuju ke bandar. Dua tingkatnya ialah katalog bentuk <b>Hellenistik</b>, mengingatkan seni bina Alexandria: portiko tiang Corinthian dengan pedimen, dan di atasnya, <b>tholos</b> bulat di antara dua bahagian <b>pedimen patah</b>, dengan tokoh dewa dan Amazon dalam relief. Di belakangnya hanya bilik biasa: ia mungkin makam diraja, barangkali Raja Aretas IV. Namanya datang daripada legenda kemudian bahawa harta tersembunyi dalam urn di atas, yang sebenarnya batu pejal.</p>
      <p><b>Kuil Agung</b>, dari zaman yang sama, dibina, bukan dipotong: kawasan teres dan lorong bertiang yang kepala tiangnya berbentuk kepala gajah, dan dewan seperti teater di dalam. Sama ada ia kuil atau dewan majlis masih diperdebatkan. Rom mencaplok Nabataea pada ${P.rome} TM, dan bandar itu diteruskan di bawah pemerintahan Rom.</p>
      <p>Dalam peperiksaan: pemindahan budaya yang menjadi topik unit ini, bentuk Greece dan Rom diambil oleh bangsa Arab di persimpangan perdagangan, dan disesuaikan dengan makam dan dewa mereka sendiri.</p>
      <p>Rajah membebaskan fasad daripada batu: ${red('red')} bentuk Hellenistiknya, ${blue('blue')} urn.</p>`,
    cam: { target: [ST.petra, 3.0, 0.3], az: 12, el: 8, dist: 19 }, lit: 'facade', look: {}, scene: 'petra',
    fig: "Fasad yang dipotong daripada tebing",
  },
  {
    kicker: '7.3', title: "Buddha Bamiyan", sub: "dua gergasi di Jalan Sutera, dimusnahkan pada 2001",
    body: `
      ${plate(182)}
      <p class="lede">Di sebuah lembah Hindu Kush, di Jalan Sutera antara China dan Barat, para sami mengukir dua Buddha berdiri pada tebing: yang barat setinggi ${BA.west} m, yang timur ${BA.east} m, masing-masing dalam relungnya sendiri, di antara banyak gua tempat sami tinggal dan berdoa.</p>
      <p>Terasnya dipotong daripada batu, dan permukaannya disiapkan dengan <b>plaster</b> dan dicat (“batu dipotong dengan plaster dan cat polikrom” menurut CED); relung juga dicat. Tarikh radiokarbon daripada runtuhan meletakkan Buddha timur pada ${BA.eastC14[0]}–${BA.eastC14[1]} dan yang barat pada ${BA.westC14[0]}–${BA.westC14[1]} TM. Penziarah China <b>Xuanzang</b>, yang melalui tempat itu pada ${BA.xuanzang}, melihatnya dihias dengan emas dan permata. Gayanya turun daripada seni <b>Gandhara</b>, gabungan bentuk Buddha India dan Greco-Rom di wilayah itu, dengan unsur Gupta India dan Sasan dalam lukisannya.</p>
      <p>Ia dibuat untuk sami dan untuk penziarah serta pedagang di laluan itu, imej Buddha pada skala melebihi manusia. Pada Mac ${BA.destroyed} Taliban memusnahkan kedua-duanya, mengisytiharkannya berhala, walaupun dibantah dari seluruh dunia, termasuk negara Islam. Relung yang kosong masih ada; bagaimana atau sama ada hendak membinanya semula diperdebatkan.</p>
      <p>Dalam peperiksaan: seni figuratif Buddha merebak dari India merentasi Asia Tengah, dan pemusnahan sesuatu karya sebagai sebahagian daripada sejarah dan penerimaannya.</p>
      <p>Rajah: ${red('red')} Buddha barat, ${blue('blue')} yang timur, dengan seseorang sebagai skala; kemudian relung kosong, sejak ${BA.destroyed}.</p>`,
    cam: { target: [ST.bamiyan, 2.3, 0.5], az: 0, el: 6, dist: 21 }, lit: 'west', look: {}, scene: 'bamiyan',
    fig: "Dua Buddha, dan relungnya",
  },
  {
    kicker: '7.3', title: "Kubah Sakhrah", sub: "monumen agung terawal Islam",
    body: `
      ${plate(185)}
      <p class="lede">Dibina oleh khalifah Umayyah <b>Abd al-Malik</b> pada 691–692 di atas batuan tersembul besar di Temple Mount (Haram al-Sharif) di Baitulmaqdis, ia karya utama seni bina Islam tertua yang masih ada. Ia bukan masjid tetapi <b>maqam suci</b>.</p>
      <p>Bentuknya dipinjam daripada seni bina Kristian wilayah itu: segi lapan <b>berpelan berpusat</b> seperti martirium Byzantine. Kubah kayunya, kira-kira ${D.d} m lebar, hampir sama saiz dengan kubah Gereja Makam Suci berdekatan (${D.sepulchre} m). Ia berdiri di atas dram yang ditanggung oleh ${D.drum} penyokong (${D.drumPiers} tiang segi empat dan ${D.drum - D.drumPiers} tiang bulat), di dalam arked segi lapan ${D.arcade}; di antaranya terdapat dua <b>ambulatori</b>, laluan yang mengelilingi Batu itu. Geometri pelan dapat dilukis daripada dua segi empat yang diputar 45° dalam bulatan.</p>
      <p>Di dalam, <b>mozek</b> gaya Byzantine dan Sasan, tumbuhan dan pokok yang digayakan (sebahagian tumbuh daripada pasu), corak geometri dan permata, tanpa tokoh manusia, dan jalur inskripsi Kufi, yang terawal mengisytiharkan Islam dan Nabi Muhammad, yang juga menyapa orang Kristian secara langsung: Isa ialah seorang nabi, Tuhan tidak mempunyai anak. Di luar, mozek diganti pada abad ke-16 oleh sultan Uthmaniyah <b>Suleiman</b> dengan jubin berglaze; kubah itu disalut dengan gangsa-aluminium bersadur emas pada ${D.alloy} dan disadur semula pada ${D.gold}.</p>
      <p>Batu itu suci kepada tiga agama: dalam tradisi Yahudi tapak Kuil dan tempat Ibrahim hampir mengorbankan anaknya, dan dalam tradisi Islam tempat Nabi Muhammad naik ke langit dalam Perjalanan Malam Baginda. Mengapa Abd al-Malik membinanya diperdebatkan: sebagai monumen kemenangan Islam di bandar orang Yahudi dan Kristian, untuk menyaingi gereja-gerejanya yang indah, atau, seperti dakwaan sumber yang bermusuhan, untuk menarik penziarah dari Mekah, yang ketika itu dipegang oleh khalifah saingan. Dalam peperiksaan: monumen yang mengambil alih bentuk budaya lebih lama untuk menyatakan sesuatu yang baharu.</p>
      <p>Rajah melukis pelan, menaikkannya dan menurunkan kubah ke atasnya: ${red('red')} geometri dan kubah, ${blue('blue')} kedua-dua ambulatori.</p>`,
    cam: { target: [ST.dome, 1.2, 0], az: 0, el: 38, dist: 19 }, lit: 'dome', look: {}, scene: 'dome',
    fig: "Dua segi empat, segi lapan, kubah",
  },
  {
    kicker: '7.3', title: "Folio daripada al-Quran", sub: "Tulisan Kufi pada kulit, Abbasiyah",
    body: `
      ${plate(187)}
      <p class="lede">Al-Quran (“bacaan”) ialah kitab suci Islam, diturunkan kepada Nabi Muhammad dalam bahasa Arab. Salinan awalnya, dari abad ke-8 hingga ke-10, ditulis dalam <b>Kufi</b>, tulisan Arab agung yang pertama, pada kulit (parchment): buku mewah untuk masjid dan penaung kaya.</p>
      <p>Kufi mengutamakan goresan berketebalan sekata, tegak pendek dan <b>mengufuk</b> panjang pada <b>garis dasar</b> lurus, dan dibaca dari kanan ke kiri. Penulis boleh memanjangkan huruf di sepanjang baris (<i>mashq</i>) untuk mengimbangi halaman. Halamannya <b>mengufuk</b>, lebih lebar daripada tinggi, dengan hanya beberapa baris setiap satu: dalam contoh Smarthistory, bifolium kini di Morgan Library yang diberikan kepada Masjid Agung Damsyik pada ${F.gift}, ${F.lines} baris, dalam blok teks setinggi ${F.block[0]} dan selebar ${F.block[1]} yang lebarnya sepadan dengan tinggi halaman, setiap huruf bersaiz daripada modul yang ditetapkan oleh pena. Vokal ditandakan dengan titik merah; tajuk surah (bab) ditulis dengan emas dalam bingkai, dengan <b>palmet</b> menjangkau ke jidar.</p>
      <p>Jaraknya sekata, bukan mengikut perkataan, jadi teksnya sukar dibaca bagi sesiapa yang belum menghafalnya: buku itu berfungsi untuk bacaan dari ingatan, dan keindahannya menghormati firman Tuhan. Seperti kata CED, manuskrip teks suci boleh membawa kaligrafi, iluminasi serta hiasan geometri dan tumbuhan, tetapi tiada tokoh.</p>
      <p>Dalam peperiksaan: kaligrafi sebagai seni yang paling dimuliakan dalam Islam, dan perbezaan dengan lukisan <i>Shahnama</i> yang figuratif dalam unit ini, suci dan sekular. Huruf Kufi juga melingkari Kubah Sakhrah.</p>
      <p>Rajah menulis halaman dari kanan ke kiri, baris demi baris: ${red('red')} goresan mengufuk yang panjang, ${blue('blue')} tajuk surah dalam bingkainya.</p>`,
    cam: { target: [ST.quran, 1.6, 0], az: 0, el: 4, dist: 9.5 }, lit: 'kufic', look: {}, scene: 'quran',
    fig: "Kanan ke kiri, pada garis dasar",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, { ...workPlate(+n), ...(n === '187' ? { text: `${workPlate(187).text} Tempatnya tidak diketahui; pin berada di Baghdad, ibu kota Abbasiyah.` } : n === '188' ? { text: `${workPlate(188).text} Dibuat di Mesir atau Syria zaman Mamluk; pin berada di Damsyik.` } : {}) }])),
  basin: { text: `Besen: sehelai loyang, dipalu menjadi bentuk, kira-kira ${B.h} cm tinggi dan ${B.d} cm lebar. Louvre, Paris.`, facts: () => [['height', `kira-kira ${B.h} cm`], ['diameter', `${B.d} cm`]] },
  frieze: { text: `Frieze luar: ${B.onFoot} tokoh berjalan kaki, setiap satu berbeza pakaian dan posenya, pada latar dedaunan; tatahan perak dan emas dengan butiran terukir.`, facts: () => [['figures', `${B.onFoot}`], ['signed', `${B.signed} times`]] },
  animals: { text: "Frieze haiwan berlari, di atas dan di bawah frieze utama, diselangi medalion kecil dengan jata.", facts: () => [['on', "kedua-dua sisi frieze"]] },
  roundels: { text: `${B.roundels} roundel: seorang penunggang kuda dalam setiap satu, pemburu dengan lembing, pemain polo, pemanah, penunggang menikam naga.`, facts: () => [['roundels', `${B.roundels}`]] },
  inlay: { text: "Tatahan: reka bentuk dipotong ke dalam loyang, perak dan emas dipalu ke dalam torehan dan diukir, dan pes hitam mengisi latar untuk kontras.", facts: () => [['metals', "loyang, perak, emas"]] },
  text: { text: "Teks: bait-bait Firdawsi, ditulis dalam enam lajur di atas dan di bawah lukisan.", facts: () => [['folio', `${M.BAHRAM.h} × ${M.BAHRAM.w} cm`]] },
  karg: { text: "Karg, di sini serigala bertanduk: kepalanya dekat dengan kita di tengah, badannya memanjang ke kiri.", facts: () => [["dalam puisi", "dipanah, dipenggal dengan pedang"]] },
  hero: { text: `Bahram Gur menunggang kuda, bermahkota dan bersenjata, terlalu besar untuk bingkai: raja Sasan (${M.BAHRAM.reign[0]}–${M.BAHRAM.reign[1]}) sebagai model pemerintahan adil.`, facts: () => [['reigned', `${M.BAHRAM.reign[0]}–${M.BAHRAM.reign[1]}`]] },
  tree: { text: "Pokok berbonggol yang dahannya melengkung di atas adegan: salah satu motif yang diambil daripada lukisan landskap China.", facts: () => [['source', "Skrol dan seramik China"]] },
  circuit: { text: "Litar: naik melalui tanduk karg, di sepanjang dahan ke Bahram Gur, kemudian turun melalui pandangannya dan kudanya kembali ke karg.", facts: s => [["mata telah pergi", `${Math.round(100 * Math.min(Math.max((M.U(s, 'bahram') - 0.05) / 0.75, 0), 1))}% daripada keliling`]] },
  medallion: { text: `Medalion tengah, bintang matahari (shamsa), dengan ${C.pendants} loket bujur; suku medalion mengulanginya di penjuru.`, facts: () => [['pendants', `${C.pendants}`]] },
  border: { text: "Sempadan utama: kartus dipisahkan oleh rosette besar, di antara dua sempadan sempit meander.", facts: () => [['borders', '3']] },
  field: { text: "Medan: biru tua, ditutupi dua lapisan gelung tumbuhan berpilin, satu lebih halus daripada yang lain, dengan bunga pada setiap lilitan.", facts: () => [["warna dalam bulu karpet", `${C.colours}`]] },
  inscription: { text: `Panel inskripsi di satu hujung: bait puisi Hafiz, kemudian “hasil kerja hamba ambang pintu Maqsud dari Kashan pada tahun ${C.ah}” (terjemahan V&A).`, facts: () => [['date', `AH ${C.ah} (1539–40)`]] },
  lamps: { text: "Dua pelita gantung, satu lebih besar daripada yang lain: imej cahaya ilahi. Dari hujung dengan pelita yang lebih kecil, kedua-duanya mungkin kelihatan sama besar.", facts: () => [['lamps', "2, berlainan saiz"]] },
  sight: { text: "Dilihat dari hujung: pelita yang lebih dekat lebih kecil, jadi garis pandangannya terbuka hampir sama lebar dengan pelita yang lebih jauh dan lebih besar (skema).", facts: () => [['reading', 'debated']] },
  kaaba: { text: `Kabah: batu granit, kira-kira ${K.w} × ${K.d} m pada pelan dan ${K.h[0]}–${K.h[1]} m tinggi, dalam kiswah sutera hitamnya.`, facts: () => [['kiswa', "diperbaharui setiap tahun"]] },
  hizam: { text: "Hizam: jalur ayat Al-Quran yang disulam dengan benang berbalut emas, kira-kira dua pertiga ke atas kiswah.", facts: () => [['height', "kira-kira dua pertiga ke atas"]] },
  stone: { text: "Hajar Aswad, terletak di sudut timur dalam bingkai perak. Setiap pusingan tawaf bermula dan berakhir di sini.", facts: () => [['corner', 'eastern']] },
  tawaf: { text: `Tawaf: ${K.circuits} pusingan mengelilingi Kabah, berlawanan arah jam, bermula di Hajar Aswad.`, facts: s => [['circuit', `${M.circuitOf(M.U(s, 'kaaba'))} of ${K.circuits}`], ['direction', 'counterclockwise']] },
  jowo: { text: `Jowo Rinpoche: Buddha Shakyamuni duduk, bersadur emas dan bertatah permata; dibawa ke Tibet, kata tradisi, pada ${J.brought}; dimahkotai oleh Tsongkhapa pada ${J.crowned}.`, facts: () => [['arrived', `${J.brought}`], ['crowned', `${J.crowned}`]] },
  chapel: { text: "Kapel Jowo, di tengah Jokhang, tempat penziarah berbaris melepasi imej untuk membuat persembahan.", facts: () => [['in', "Jokhang, Lhasa"]] },
  temple: { text: `Jokhang, mula dibina kira-kira ${J.temple} oleh Songtsen Gampo bersama tukang Nepal: kuil paling suci di Tibet.`, facts: () => [['begun', `about ${J.temple}`]] },
  ring0: { text: "Nangkhor: lingkaran di dalam kuil, melepasi kapel dan roda doanya.", facts: () => [['direction', 'clockwise']] },
  ring1: { text: `Barkhor: lingkaran mengelilingi kuil, kira-kira ${J.barkhorKm} km, juga jalan pasar Lhasa.`, facts: () => [['length', `kira-kira ${J.barkhorKm} km`], ['direction', 'clockwise']] },
  ring2: { text: "Lingkhor: lingkaran luar mengelilingi bandar lama Lhasa.", facts: () => [['direction', 'clockwise']] },
  hypostyle: { text: `Hipostil ${S[0].when}: dewan tiang bata mengelilingi halaman, ${M.BAYS.qibla} petak dalam di sisi kiblat, ${M.BAYS.back} di hadapannya, ${M.BAYS.side} di sisi.`, facts: () => [['built', `${S[0].when}`]] },
  domes: { text: `Kubah Saljuk: kubah Nizam al-Mulk di atas mihrab (${S[1].when}), kemudian kubah batu terbesar dunia Islam, dan kubah Taj al-Mulk di utara (${S[2].when}).`, facts: () => [["kubah selatan", S[1].when], ["kubah utara", S[2].when]] },
  iwans: { text: "Empat iwan, dewan berkubah terbuka ke halaman, satu pada setiap sisi; yang terbesar, di sisi kiblat, menuju ke kubah mihrab. Dilapisi muqarnas.", facts: s => [['stage', S[Math.max(M.stageOf(M.U(s, 'isfahan')), 0)].name]] },
  minarets: { text: "Menara Safawi mengapit iwan selatan, abad ke-17; jubin berglaze telah menutup fasad halaman sejak abad ke-15.", facts: () => [['dynasty', "Safawi"]] },
  qibla: { text: "Kiblat: arah Mekah. Dinding kiblat memuatkan mihrab, relung kosong yang menandakan arah solat.", facts: () => [['faces', "Makkah"]] },
  frame: { text: "Bingkai bergaris lukisan itu, dan jidar halaman di sekelilingnya.", facts: () => [['page', `${G.h} × ${G.w} cm`]] },
  margin: { text: "Landskap dan langit emas melepasi bingkai ke jidar di tiga sisi.", facts: () => [['sides', '3']] },
  triangle: { text: "Gayumars di atas takhta berbatunya, anaknya Siyamak, dan malaikat Surush, yang memberi amaran tentang komplot Ahriman: segi tiga tiga tokoh.", facts: () => [['reign', `${G.reign} years`]] },
  court: { text: "Istana: kaum Gayumars, berpakaian kulit harimau bintang, tersusun mengelilingi gunung pada birainya, dengan haiwan jinak di antara mereka.", facts: () => [['reign', `${G.reign} years`]] },
  rocks: { text: "Wajah dalam batu: berpuluh-puluh wajah manusia dan haiwan tersembunyi dalam batu, khayalan Tabriz.", facts: () => [['faces', 'scores']] },
  facade: { text: `Fasad Perbendaharaan, dipotong daripada tebing: portiko tiang Corinthian dan pedimen di bawah, tholos dalam pedimen patah di atas. Kira-kira ${P.w} m lebar.`, facts: s => [["batu dipotong", `${Math.round(100 * M.cutU(M.U(s, 'petra')))}%`]] },
  urn: { text: "Urn di puncak tholos: batu pasir pejal. Legenda bahawa ia menyimpan harta firaun memberi bangunan itu namanya.", facts: () => [['inside', "tiada: batu pejal"]] },
  west: { text: `Buddha barat, ${BA.west} m tinggi dalam relung ${BA.nicheW} m tinggi: bertarikh radiokarbon ${BA.westC14[0]}–${BA.westC14[1]} TM.`, facts: () => [['height', `${BA.west} m`], ['destroyed', `${BA.destroyed}`]] },
  east: { text: `Buddha timur, ${BA.east} m tinggi: bertarikh radiokarbon ${BA.eastC14[0]}–${BA.eastC14[1]} TM, yang lebih tua daripada kedua-duanya.`, facts: () => [['height', `${BA.east} m`], ['destroyed', `${BA.destroyed}`]] },
  person: { text: `Seseorang, kira-kira ${BA.person} m tinggi, sebagai skala.`, facts: () => [['ratio', `Buddha barat kira-kira ${Math.round(BA.west / BA.person)} kali lebih tinggi`]] },
  plan: { text: "Geometri pelan: dua segi empat diputar 45° dalam bulatan menghasilkan segi lapan dinding luar.", facts: () => [['squares', '2'], ['sides', '8']] },
  octagon: { text: `Dinding luar segi lapan dan, di dalam, arked ${D.arcade} penyokong (${D.arcadePiers} tiang segi empat, ${D.arcade - D.arcadePiers} tiang bulat).`, facts: () => [['arcade', `${D.arcade}`]] },
  rock: { text: "Batu itu: batu kosong yang dikelilingi bangunan, suci dalam tradisi Yahudi dan Islam.", facts: () => [['under', "kubah"]] },
  dome: { text: `Kubah, daripada kayu, kira-kira ${D.d} m lebar pada dram dengan ${D.drum} penyokong. Dibina semula selepas runtuh pada ${D.collapse}; disalut dengan gangsa-aluminium bersadur emas pada ${D.alloy}.`, facts: () => [['diameter', `kira-kira ${D.d} m`], ["Makam Suci", `${D.sepulchre} m`]] },
  ambulatories: { text: "Dua ambulatori: cincin laluan, satu di dalam arked, satu di luarnya, mengelilingi Batu itu.", facts: () => [['rings', '2']] },
  block: { text: `Blok teks, ${F.block[0]} tinggi dan ${F.block[1]} lebar, lebarnya sama dengan tinggi halaman: halaman disusun sebelum sepatah perkataan ditulis.`, facts: () => [['lines', `${F.lines} (contoh Smarthistory)`]] },
  sura: { text: "Tajuk surah, ditulis dengan emas dalam bingkai jalur emas, dengan palmet menjangkau ke jidar supaya pembaca dapat mencarinya.", facts: () => [['ink', 'gold']] },
  kufic: { text: "Tulisan Kufi: goresan berketebalan sekata, mengufuk panjang pada garis dasar lurus, tegak pendek, dibaca dari kanan ke kiri; sesetengah huruf dipanjangkan (mashq).", facts: s => [['line', `${Math.min(Math.floor(M.penU(M.U(s, 'quran')) * F.lines) + 1, F.lines)} of ${F.lines}`]] },
};

// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const W = n => `<i>${work(n).title}</i>`;
const H = M.HENGE, P = M.PLAN, B = M.BEAKER, C = M.CONG, L = M.LASCAUX;

export const PAGES = [
  {
    kicker: "Unit 1", title: "Prasejarah Global", sub: "30,000–500 BCE",
    body: `
      <p class="lede">Manusia membuat imej jauh sebelum mereka menulis. Sebelas karya wajib dalam unit ini datang dari setiap benua yang didiami, dan merangkumi lebih daripada dua puluh ribu tahun, daripada haiwan arang pada papak batu di Namibia hingga bulatan batu di England dan serpihan tembikar di Kepulauan Solomon.</p>
      <p>Tiada satu pun yang disertai penerangan bertulis. Maknanya dibina semula daripada tempat ia ditemui, bahan pembuatnya, cara ia dibuat, dan apa yang dilakukan bangsa kemudian dengan benda yang serupa. Itulah pengajaran unit ini: seni sebelum tulisan ialah bukti, dan tafsirannya berubah apabila buktinya berubah.</p>
      <p>Rajah menjalankan jam ke hadapan pada skala log (supaya 25,500 SM dan 1000 SM sama-sama mendapat ruang): setiap karya muncul, ${red('red')}, di tapak penemuannya apabila jam sampai pada tarikhnya.</p>
      <table class="data">
        <tr><th>topik</th><th></th><th>karya</th></tr>
        <tr><td>1.1</td><td>Pengaruh budaya terhadap seni prasejarah</td><td>1, 9, 10</td></tr>
        <tr><td>1.2</td><td>Bahan, proses dan teknik</td><td>3, 4, 5, 6, 7, 11</td></tr>
        <tr><td>1.3</td><td>Teori dan tafsiran</td><td>2, 8</td></tr>
      </table>
      <p>Zaman-zaman dinamakan sempena alat batu: <b>Paleolitik</b> (Zaman Batu Lama), <b>Mesolitik</b> (Pertengahan) dan <b>Neolitik</b> (Zaman Batu Baru: pertanian, penternakan, kampung tetap, tembikar dan batu digilap). Unit 1 ialah kira-kira ${M.UNIT.share} daripada bahagian aneka pilihan.</p>`,
    cam: { target: [ST.map, 0, 1.2], az: 0, el: 66, dist: 74 }, lit: 'w8', look: {}, scene: 'map',
    fig: "Sebelas karya, empat benua",
  },
  {
    kicker: '1.1', title: "Batu Apollo 11", sub: "karya wajib tertua, dilukis pada papak mudah alih",
    body: `
      ${plate(1)}
      <p class="lede">Pada 1969 ahli arkeologi Wolfgang Erich Wendt sedang menggali tempat berlindung batu di Pergunungan Huns di selatan Namibia apabila angkasawan Apollo 11 mendarat di Bulan; dia menamakan gua itu sempena misi tersebut.</p>
      <p>Jauh di dalam lantainya dia menemui ${M.SLABS} papak batu yang dilukis dengan haiwan dalam arang, oker dan putih. Arang dan kulit telur burung unta dari lapisan yang sama memberi tarikh radiokarbon ${M.STRATA[2].bp}: ia antara imej figuratif tertua di Afrika. Satu menunjukkan haiwan seakan kucing dengan apa yang mungkin kaki belakang manusia, mungkin <b>teriantrop</b>, separuh haiwan, separuh manusia, tokoh yang berulang dalam seni budaya syaman.</p>
      <p>Papak itu <b>mudah alih</b>, dilukis pada batu yang dibawa masuk ke dalam gua, bukan pada dindingnya. Rajah menggali parit menembusi lantai: ${red('red')} lapisan dengan papak, diangkat keluar satu demi satu. Lapisan atas dan bawahnya ialah skema; lapisan dan tarikh papak itu ialah milik Wendt.</p>
      <p>Dalam peperiksaan: seni terawal ditemui di seluruh dunia, dan ia berkongsi perhatian terhadap alam semula jadi, terutamanya haiwan, dan tempat manusia di dalamnya.</p>`,
    cam: { target: [ST.strata + 1.2, -0.9, 0], az: -14, el: 16, dist: 26 }, lit: 'slabs', look: {}, scene: 'strata',
    fig: "Menggali ke bawah hingga ke papak",
  },
  {
    kicker: '1.1', title: "Batu Ambum", sub: "makhluk daripada batu dari tanah tinggi New Guinea",
    body: `
      ${plate(9)}
      <p class="lede">Patung kecil, kira-kira ${M.AMBUM.cm} cm tinggi, dikisar daripada grauwake, batu yang keras: kepala haiwan berhidung panjang pada badan yang membongkok, lengan dilipat ke dada.</p>
      <p>Ia ditemui di Lembah Ambum di tanah tinggi Enga, Papua New Guinea dan bertarikh kira-kira 1500 SM. Apa yang ditunjukkannya tidak pasti: echidna (landak semut berduri yang diburu dan dihargai penduduk tanah tinggi), embrio burung atau haiwan, atau roh nenek moyang. Tapaknya mungkin digunakan sebagai antan untuk menumbuk makanan, dan orang Enga, yang menemuinya berabad-abad kemudian, menyimpan batu sebegitu dalam rumah ritual sebagai objek kuasa.</p>
      <p>Ia menunjukkan dua perkara yang ditekankan unit ini: seni Pasifik terawal datang bersama bangsa yang sampai ke New Guinea melalui jambatan darat dan pelayaran laut pendek ketika paras laut lebih rendah, dan objek praktikal serta objek ritual tidak semestinya berasingan.</p>
      <p>Rajah memutarnya di atas alas; ${red('red')}, muncung.</p>`,
    cam: { target: [ST.ambum, 1.2, 0], az: 20, el: 12, dist: 9 }, lit: 'ambum', look: {}, scene: 'ambum',
    fig: "Batu Ambum",
  },
  {
    kicker: '1.1', title: "Patung wanita Tlatilco", sub: "patung dua wajah dari pengebumian kampung",
    body: `
      ${plate(10)}
      <p class="lede">Tlatilco ialah kampung pertanian di Lembah Mexico, kini di bawah Mexico City. Pengebumiannya mengandungi ratusan patung tanah liat kecil, kebanyakannya wanita, berpinggul dan paha lebar, lengan kecil dan rambut yang rumit.</p>
      <p>Yang ini mempunyai <b>dua wajah dan tiga mata</b> berkongsi satu kepala. Bahawa patung itu menunjukkan wanita dengan cara yang dibesar-besarkan ini mengisyaratkan kesuburan; bahawa sebahagiannya berganda atau bertopeng mengisyaratkan sesuatu di luar kebiasaan: dualiti, transformasi, alam ghaib. CED mengaitkan ciri-ciri ini dengan <b>perbomohan</b> (syamanisme), agama perjalanan roh yang mungkin dibawa orang Amerika pertama dari Asia.</p>
      <p>Patung itu dibuat dengan tangan, bukan dalam acuan, dan dikebumikan bersama si mati, antaranya wanita dan kanak-kanak: ia tergolong dalam amalan budaya penempatan dan pengebumian yang dinamakan unit ini.</p>
      <p>Rajah: tokoh kertas dengan perkadaran Tlatilco, ${red("wajah kedua")}nya berwarna merah.</p>`,
    cam: { target: [ST.tlatilco, 1.2, 0], az: 16, el: 10, dist: 8 }, lit: 'tlatilco', look: {}, scene: 'tlatilco',
    fig: "Dua wajah, pinggul lebar",
  },
  {
    kicker: '1.2', title: "Sakrum camelid", sub: "tulang yang sudah kelihatan seperti haiwan",
    body: `
      ${plate(3)}
      <p class="lede">Ditemui pada 1870 di Tequixquiac, utara Mexico City, ini ialah sakrum (tulang segi tiga di pangkal tulang belakang) camelid yang telah pupus, saudara llama, bertarikh 14,000–7000 SM.</p>
      <p>Bentuknya sudah mencadangkan kepala anjing atau koyote. Pengukir hanya menambah sedikit: lubang untuk lubang hidung di hujung, dan garisan yang menajamkan ciri. Karya ini tentang memilih bahan yang mencadangkan imej dan menyudahkan apa yang alam mulakan, tabiat yang dicatat CED merentasi seni Amerika awal (“menyesuaikan imej haiwan dengan kontur semula jadi bahan yang dipilih”).</p>
      <p>Nama tulang itu mungkin juga penting: <i>os sacrum</i>, “tulang suci” dalam bahasa Latin, nama yang diberikan ahli anatomi Eropah, bukan pengukir. Pelvis menyimpan kehidupan baharu, dan sesetengah sarjana membaca ukiran itu sebagai berkaitan dengan kelahiran semula; bacaan itu hipotesis.</p>
      <p>Rajah: tulang itu, dan ${red("dengan merah")} beberapa tanda yang dibuat pengukir, muncul satu demi satu.</p>`,
    cam: { target: [ST.sacrum, 0.6, 0.2], az: -20, el: 30, dist: 9 }, lit: 'sacrum', look: {}, scene: 'sacrum',
    fig: "Tulang, disudahkan sebagai kepala",
  },
  {
    kicker: '1.2', title: "Wanita bertanduk berlari", sub: "lukisan batu dari Sahara yang hijau",
    body: `
      ${plate(4)}
      <p class="lede">Dataran tinggi Tassili n’Ajjer di tenggara Algeria menyimpan beribu-ribu lukisan dan ukiran pada tempat berlindung batunya. Yang ini, 6000–4000 SM, menunjukkan seorang wanita berlari, bertanduk di kepala, badannya bertitik dengan cat atau parut, dan jumbai mengalir dari lengan dan kakinya.</p>
      <p>Ketika ia dilukis, Sahara ialah padang rumput, dengan tasik, lembu dan orang yang menternaknya: <b>Zaman Lembap Afrika</b> berlangsung dari kira-kira ${-M.SAHARA.wet[0]} hingga ${-M.SAHARA.wet[1]} SM. Apabila ia berakhir, wilayah itu menjadi gurun, dan lukisan merekodkan perubahan itu: haiwan liar dan pemburu dahulu, kemudian kumpulan lembu, kemudian kuda dan unta.</p>
      <p>Tanduknya mungkin hiasan kepala, dan titiknya cat badan; tokoh itu sering dibaca sebagai dewi atau penari dalam ritual, mungkin berkaitan dengan pertanian. Pigmen dikisar daripada oker dan mineral lain dan dicampur dengan pengikat (susu, telur atau jus tumbuhan dicadangkan).</p>
      <p>Rajah: ${red('red')} tokoh yang berlari pada dinding tempat berlindung, satu langkah demi satu langkah; ${"<span style=\"color:var(--blue)\">biru</span>"} air Sahara yang hijau, mengering apabila jam berjalan dari ${M.fmtYear(M.SAHARA.from)} hingga ${M.fmtYear(M.SAHARA.to)}.</p>`,
    cam: { target: [ST.tassili, 1.7, 0], az: 8, el: 12, dist: 13 }, lit: 'runner', look: {}, scene: 'tassili',
    fig: "Seorang pelari, dan Sahara yang mengering",
  },
  {
    kicker: '1.2', title: "Cawan dengan motif kambing gunung", sub: "tembikar bercat dari perkuburan di Susa",
    body: `
      ${plate(5)}
      <p class="lede">Cawan tinggi berdinding nipis, ${B.h} cm tinggi, dibuat di Susa di barat daya Iran sekitar 4200–3500 SM dan dikebumikan di perkuburannya.</p>
      <p>Lukisannya disusun dalam <b>register</b> mengufuk. Di atas, frieze burung berjalan di air berleher panjang; di bawah, jalur anjing terjelepok memanjang (kadangkala dibaca sebagai berlari, kadangkala berbaring); dan memenuhi sebahagian besar badan, seekor <b>ibex</b> (kambing gunung liar) yang tanduk melengkungnya membengkak menjadi dua bulatan besar yang mengurung motif geometri. Haiwan dikurangkan kepada beberapa bentuk geometri, dan bentuk itu muat pada cawan: abstraksi demi permukaan yang melengkung.</p>
      <p>Iran menghasilkan seramik sejak milenium kelapan SM; pada milenium keempat, <b>roda tembikar</b> (atau meja putar perlahan) tersebar dan bentuk bekas menjadi lebih halus. Sama ada piala ini dibentuk pada roda diperdebatkan, tetapi dindingnya yang nipis dan profilnya yang sekata menunjukkan kawalan pembuat tembikar yang mahir. Periuk sebegini, diletakkan dalam kubur, mengisyaratkan status dan kepercayaan kepada kehidupan selepas mati.</p>
      <p>Rajah memutar cawan: ${red('red')} register ibex, ${"<span style=\"color:var(--blue)\">biru</span>"} anjing dan burung di atasnya.</p>`,
    cam: { target: [ST.beaker, 1.9, 0], az: 0, el: 10, dist: 13 }, lit: 'ibex', look: {}, scene: 'beaker',
    fig: "Register pada cawan yang berputar",
  },
  {
    kicker: '1.2', title: "Stela antropomorfik", sub: "batu tegak dijadikan manusia",
    body: `
      ${plate(6)}
      <p class="lede">Papak batu pasir dari Semenanjung Arab, milenium keempat SM, diukir dalam relief rendah dengan secukupnya untuk menjadikannya manusia: wajah, tali berganda di bahu, tali pinggang, dan <b>keris bermata dua</b> di pinggang.</p>
      <p><b>Stela</b> ialah papak batu tegak yang diukir dengan imej atau tulisan. <i>Antropomorfik</i> bermaksud “berbentuk manusia.” CED mengiranya antara “stela pengebumian yang mengagumkan dari Arab Saudi dan Yaman”: batu sebegini mungkin berdiri di kubur atau tempat suci, menandakan dan mungkin mewakili si mati.</p>
      <p>Ciri-cirinya dipermudah dan diletakkan rata pada papak; batu itu kekal batu. Keris dan tali pinggang menceritakan status (senjata, mungkin pahlawan), dan tali itu mungkin tanda pangkat atau pakaian.</p>
      <p>Rajah: papak dan bentuk timbulnya, ${red('red')} keris.</p>`,
    cam: { target: [ST.stele, 1.75, 0], az: 14, el: 8, dist: 13 }, lit: 'stele', look: {}, scene: 'stele',
    fig: "Batu dengan tali pinggang dan keris",
  },
  {
    kicker: '1.2', title: "Cong jed", sub: "segi empat di luar, bulat di dalam: Liangzhu, China",
    body: `
      ${plate(7)}
      <p class="lede">Budaya Liangzhu di delta Yangzi, 3300–2200 SM, mengebumikan golongan eliternya dengan jed: cakera (<i>bi</i>), kapak dan <b>cong</b>, tiub segi empat di luar dan bulat di dalam.</p>
      <p>Jed (di sini nefrit) berkekerasan kira-kira ${C.mohsJade} pada skala Mohs, lebih keras daripada besi (kira-kira ${C.mohsIron}): ia tidak boleh diukir dengan logam, apatah lagi batu. Ia dikerjakan dengan <b>lelasan</b>, digergaji dengan tali atau bilah yang membawa pasir basah serta dikisar dan digerudi, proses perlahan yang menjadikan setiap kepingan pameran kerja dan nilai. Lubangnya digerudi dari kedua-dua hujung.</p>
      <p>Penjuru cong membawa wajah yang digayakan, mata dan mulut, mungkin dewa atau topeng roh, diulang tingkat demi tingkat. Teks China kemudian memanggil <i>bi</i> bulat lambang langit dan yang segi empat lambang bumi; membaca cong, bulat di dalam segi empat, sebagai menyatukan langit dan bumi ialah tafsiran daripada sumber yang jauh lebih kemudian, bukan daripada Liangzhu sendiri.</p>
      <p>Inilah permulaan tradisi jed China selama lima ribu tahun. Rajah: ${red('red')} lubang bulat, ${"<span style=\"color:var(--blue)\">biru</span>"} tali menggergaji sebuah penjuru.</p>`,
    cam: { target: [ST.cong, 1.6, 0], az: -24, el: 20, dist: 14 }, lit: 'bore', look: {}, scene: 'cong',
    fig: "Bulat di dalam, segi empat di luar",
  },
  {
    kicker: '1.2', title: "Serpihan terakota, Lapita", sub: "tembikar pelayar pertama ke Pasifik yang jauh",
    body: `
      ${plate(11)}
      <p class="lede">Serpihan tanah liat bakar dari Kepulauan Reef, di Kepulauan Solomon, sekitar 1000 BCE, dengan corak yang ditekan dan digores padanya sebelum dibakar.</p>
      <p>Tukang tembikar Lapita menghias barangan mereka dengan <b>cap bergigi</b>: alat bergigi ditekan ke dalam tanah liat yang basah, menghasilkan baris titik-titik kecil, dan di sana sini membentuk wajah yang digayakan. Namanya datang daripada sebuah tapak di New Caledonia yang digali pada 1952. Tembikar ini menandakan satu penghijrahan: dari Kepulauan Bismarck, sekitar ${-M.LAPITA[0].y} BCE, orang Lapita belayar ke timur dengan kanu bercadik ke pulau-pulau yang belum pernah dicapai sesiapa, sehingga ke Fiji, Tonga dan Samoa menjelang sekitar ${-M.LAP.to} BCE, sejauh kira-kira ${M.lapKm.toLocaleString('en-US')} km. Mereka ialah nenek moyang orang Polinesia.</p>
      <p>CED menunjukkan kesinambungan reka bentuk mereka: corak geometri yang sama muncul semula di seluruh rantau ini dalam tatu, kain kulit kayu (tapa) dan ukiran hingga ke hari ini.</p>
      <p>Rajah: pulau-pulau bernyala ${red('red')} pada tahun tembikar Lapita pertama muncul (tarikhnya anggaran), dan di sebelahnya serpihan itu, dibesarkan, titik-titik capnya membentuk jalur dan sebuah wajah.</p>`,
    cam: { target: [ST.lapita, 0, 1.4], az: 0, el: 58, dist: 38 }, lit: 'lapita', look: {}, scene: 'lapita',
    fig: "Lapita, pulau demi pulau",
  },
  {
    kicker: '1.3', title: "Dewan Besar Lembu Jantan, Lascaux", sub: "lukisan dalam gelap, dan untuk apa ia dibuat",
    body: `
      ${plate(2)}
      <p class="lede">Pada ${L.found} empat remaja menemui gua Lascaux di Dordogne, Perancis. Ruang pertamanya, <b>Dewan Lembu Jantan</b>, dilukis dengan aurochs (lembu liar, yang terbesar kira-kira ${L.bull} m panjang), kuda dan rusa, 15,000–13,000 SM.</p>
      <p>Haiwan-haiwan itu bertindih dan berlari ke semua arah, tanpa garis tanah. Banyak ditunjukkan dalam <b>perspektif terpiuh</b>: badan dari sisi, tanduk dipusingkan menghadap penonton, setiap bahagian dari sisi yang paling mudah dikenali. Pelukis menggunakan pigmen mineral (oker untuk merah dan kuning, mangan dan arang untuk hitam), dilapis dengan pad, berus dan dengan meniup, bekerja dengan cahaya pelita batu yang membakar lemak haiwan. Garis luar mengikut bonjolan batu.</p>
      <p>Untuk apakah ia? Manusia tidak tinggal jauh di dalam gua, jadi lukisan itu dibuat untuk sesuatu yang lain. Tafsiran telah berubah dengan bukti: <b>sihir pemburuan</b> (Henri Breuil, untuk menjayakan pemburuan), tetapi haiwan yang dilukis bukan terutamanya yang tulangnya menunjukkan ia dimakan (rusa kutub); sistem tanda dan pasangan jantan dan betina (André Leroi-Gourhan); <b>perbomohan</b>, gua sebagai laluan ke alam roh, dibina atas analogi etnografi dengan pemburu-pengumpul yang masih hidup (David Lewis-Williams). Tiada satu pun terbukti.</p>
      <p>Nafas dan lampu pengunjung merosakkan lukisan itu, dan gua ditutup kepada orang ramai pada ${L.closed}; orang kini melawat replika. Rajah membawa pelita masuk; ${red('frieze')} muncul daripada kegelapan apabila ia lalu.</p>`,
    cam: { target: [ST.lascaux, 1.8, -1.0], az: 6, el: 10, dist: 25 }, lit: 'frieze', look: {}, scene: 'lascaux',
    fig: "Pelita di Dewan Lembu Jantan",
  },
  {
    kicker: '1.3', title: "Stonehenge", sub: "bulatan batu yang sejajar dengan matahari",
    body: `
      ${plate(8)}
      <p class="lede">Dibina dan dibina semula selama seribu tahun di Salisbury Plain, k. 2500–1600 SM menurut tarikh CED: cincin batu tegak dalam parit dan benteng bulat.</p>
      <ul>
        <li><b>Bulatan sarsen</b>, kira-kira ${H.d} m lebar: ${H.sarsens} tiang tegak batu pasir tempatan (sarsen, dari West Woods kira-kira ${H.sarsenKm} km ke utara) menanggung cincin lintel.</li>
        <li>Di dalam, <b>bentuk ladam kuda ${H.trilithons} trilithon</b>, masing-masing dua tiang tegak dan sebuah lintel, yang tertinggi di belakang.</li>
        <li><b>Batu biru</b> yang lebih kecil, diheret atau dirakitkan dari Bukit Preseli di Wales, kira-kira ${H.bluestoneKm} km jauhnya.</li>
      </ul>
      <p>Ia pembinaan <b>tiang-dan-lintel</b>, dan pembinanya menyambung batu seperti tukang kayu menyambung kayu: sambungan <b>mortis-dan-tenon</b> mengunci lintel pada tiang tegak, dan sambungan lidah-dan-alur mengunci lintel sesama sendiri.</p>
      <p>Paksinya menghala ke <b>matahari terbit pertengahan musim panas</b> (kira-kira ${H.axis}° timur dari utara), melepasi Batu Tumit, dan ke arah yang lain ke matahari terbenam pertengahan musim sejuk: kesedaran tentang kitaran astronomi, seperti kata CED. Adakah ia kalendar, kuil matahari, perkuburan (pengebumian pembakaran mayat diletakkan di sana), tempat penyembuhan (batu biru dipercayai menyembuhkan)? Pentarikhan radiokarbon, kajian tentang sumber batu dan Durrington Walls berhampiran (bulatan kayu dan kampung besar, mungkin rumah pembinanya) terus mengubah jawapannya.</p>
      <p>Rajah menjalankan satu tahun: titik terbit matahari bergerak di sepanjang ufuk dan sejajar dengan ${red('axis')} pada pertengahan musim panas.</p>`,
    cam: { target: [ST.henge + 6, 0, 0.3], az: 0, el: 58, dist: 66 }, lit: 'sun', look: {}, scene: 'henge',
    fig: "Matahari terbit pertengahan musim panas pada paksi",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  ...Object.fromEntries(M.STRATA.map((L, i) => [`layer${i}`, { text: `${L.name}: ${L.bp}.${L.slabs ? " Tarikh radiokarbon daripada arang dan kulit telur burung unta dalam lapisan ini (Wendt 1976)." : " Skema galian, bukan keratan yang diukur."}`, facts: () => [['age', L.bp]] }])),
  slabs: { text: `${M.SLABS} papak bercat: haiwan dalam arang, oker dan putih, pada batu yang dibawa masuk ke dalam gua. Kini di Muzium Negara Namibia, Windhoek.`, facts: () => [['found', "1969 (Wendt)"], ['dated', M.STRATA[2].bp]] },
  ambum: { text: "Batu Ambum: grauwake, dikisar menjadi makhluk berhidung panjang dengan lengan terlipat. Echidna, embrio, nenek moyang: maknanya tidak pasti.", facts: () => [['height', `kira-kira ${M.AMBUM.cm} cm`], ['date', work(9).date]] },
  snout: { text: "Muncung: panjang dan berbentuk tiub, melengkung ke bawah dari kepala yang membulat. Ia mengingatkan kepada muncung ekidna, paruh burung atau embrio yang melengkung; tiada siapa tahu yang mana satu dimaksudkan.", facts: () => [['height', `kira-kira ${M.AMBUM.cm} cm`]] },
  faces: { text: "Satu kepala, dua wajah bersebelahan: dua hidung, dua mulut dan tiga mata, yang tengah dikongsi. Ditafsirkan sebagai dualiti atau transformasi, sebahagian daripada agama syaman.", facts: () => [['faces', '2'], ['eyes', '3']] },
  tlatilco: { text: "Patung Tlatilco: tanah liat buatan tangan, pinggul lebar, lengan kecil, dan kepala dengan dua wajah dan tiga mata. Dikebumikan bersama si mati.", facts: () => [['date', work(10).date], ['medium', work(10).medium]] },
  sacrum: { text: "Sakrum camelid yang telah pupus, diukir di hujung dengan lubang hidung supaya tulang itu kelihatan sebagai kepala anjing.", facts: () => [['found', "1870, Tequixquiac"], ['date', work(3).date]] },
  water: { text: `Sahara yang hijau: tasik dan padang rumput semasa Zaman Lembap Afrika, kira-kira ${-M.SAHARA.wet[0]}–${-M.SAHARA.wet[1]} SM, mengering selepas itu.`, facts: s => [['year', M.fmtYear(M.saharaYear(M.U(s, 'tassili')))]] },
  runner: { text: "Wanita bertanduk berlari: tanduk, badan bertitik, lengan dan kaki berjumbai, di tengah langkah. Pigmen pada batu di Tassili n’Ajjer.", facts: () => [['date', work(4).date], ['medium', work(4).medium]] },
  beaker: { text: `Piala dengan motif ibex, dari perkuburan di Susa: terakota bercat berdinding nipis, ${B.h} cm tinggi dan ${B.d} cm lebar.`, facts: () => [['height', `${B.h} cm`], ['date', work(5).date]] },
  ...Object.fromEntries(M.REGISTERS.map(r => [r.key, { text: `${r.name}: satu register bercat piala itu, haiwan dikurangkan kepada bentuk geometri yang membalut cawan.`, facts: () => [['register', r.name]] }])),
  stele: { text: "Stela antropomorfik: papak batu pasir dengan wajah, tali berganda, tali pinggang dan keris bermata dua dalam relief rendah.", facts: () => [['date', work(6).date], ['medium', work(6).medium]] },
  cong: { text: `Cong jade: ${C.tiers} tingkat, bersegi empat di luar dengan wajah pada sudutnya, lubang bulat digerudi dari kedua-dua hujung.`, facts: () => [['date', work(7).date], ['culture', "Liangzhu"]] },
  bore: { text: "Lubang bulat, digerudi dari kedua-dua hujung dengan tiub atau gerudi dan pasir basah. Bulat di dalam segi empat: teks kemudian mengaitkan bulatan dengan langit, segi empat dengan bumi.", facts: () => [['drilled', "dari kedua-dua hujung"]] },
  saw: { text: `Lelasan: jed (${C.mohsJade} pada skala Mohs) lebih keras daripada besi (${C.mohsIron}), jadi ia digergaji dan dikisar dengan pasir pelelas, bukan diukir.`, facts: () => [['jade', `Mohs ${C.mohsJade}`], ['iron', `Mohs ${C.mohsIron}`]] },
  lapita: { text: `Tembikar Lapita merebak ke timur, pulau demi pulau, dari Kepulauan Bismarck (kira-kira ${-M.LAPITA[0].y} SM) ke Samoa (kira-kira ${-M.LAP.to} SM). Tarikh adalah anggaran.`, facts: s => { const y = M.lapYear(M.U(s, 'lapita')), r = M.LAPITA.filter(p => p.y <= y); return [['year', M.fmtYear(y)], ['latest', r.length ? r.sort((a, b) => b.y - a.y)[0].name : '—']]; } },
  shard: { text: `${work(11).title}, Kepulauan Reef: sebahagian dinding periuk yang dihias sebelum dibakar dengan cap bergigi, baris titik ditekan dengan alat bergigi, di sini dalam jalur dan sebuah wajah yang digayakan.`, facts: () => [['date', work(11).date], ['technique', "cap bergigi"]] },
  frieze: { text: `Dewan Lembu Jantan: aurochs, kuda dan rusa bertindih pada dinding dan siling, lembu jantan terbesar kira-kira ${L.bull} m panjang.`, facts: () => [['found', `${L.found}`], ['closed', `${L.closed}`]] },
  lamp: { text: "Pelita batu: batu berongga yang menyimpan lemak haiwan dan sumbu. Pelukis bekerja jauh di dalam gua dengan cahayanya.", facts: () => [['fuel', "lemak haiwan"]] },
  circle: { text: `Bulatan sarsen: kira-kira ${H.d} m lebar, ${H.sarsens} tiang tegak dan cincin lintel berterusan, dikunci dengan sambungan mortis-dan-tenon dan lidah-dan-alur.`, facts: () => [['diameter', `kira-kira ${H.d} m`], ["sarsen dari", `kira-kira ${H.sarsenKm} km`]] },
  trilithons: { text: `${H.trilithons} trilithon, dalam bentuk ladam kuda yang terbuka ke arah matahari terbit pertengahan musim panas, yang tertinggi di hujung yang tertutup.`, facts: () => [['trilithons', `${H.trilithons}`]] },
  earthwork: { text: `Kerja tanah, fasa pertama monumen itu: parit membulat dengan benteng di dalamnya, kira-kira ${2 * P.ditchR} m merentas dan terbuka ke arah timur laut, ${P.aubrey} lubang Aubrey di dalam benteng, dan Avenue, dua benteng kira-kira ${P.avenue} m terpisah yang memanjang di sepanjang paksi.`, facts: () => [['enclosure', `kira-kira ${2 * P.ditchR} m merentas`], ["Batu Tumit", `kira-kira ${P.heel} m ke luar`]] },
  bluestones: { text: `Batu biru, batu yang lebih kecil dibawa dari Bukit Preseli di Wales, kira-kira ${H.bluestoneKm} km jauhnya: bulatan di dalam sarsen dan bentuk ladam kuda di dalam trilithon.`, facts: () => [['from', `kira-kira ${H.bluestoneKm} km`], ['height', `kira-kira ${P.blueH} m`]] },
  heel: { text: "Batu Tumit, di luar bulatan pada paksi: dari tengah, matahari pertengahan musim panas terbit berhampirannya.", facts: () => [['on', "paksi solstis"]] },
  sun: { text: `Matahari terbit sepanjang satu tahun: arahnya berayun antara kira-kira 130° (pertengahan musim sejuk) dan kira-kira ${H.axis}° (pertengahan musim panas) timur dari utara.`, facts: s => { const u = M.U(s, 'henge'); return [['month', M.monthOf(u)], ["arah matahari terbit", `${Math.round(M.sunBearing(u))}°`]]; } },
};

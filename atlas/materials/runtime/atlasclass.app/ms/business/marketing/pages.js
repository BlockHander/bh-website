// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js; every business in it is hypothetical except New Coke.
import * as M from './model.js';
import { ST } from './world.js';

const { usd, pct } = M;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const list = a => a.length < 3 ? a.join(' and ') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;
const cam = (key, { x = 0, y = 1, z = 0, az = 0, el = 24, dist = 34 } = {}) => ({ target: [ST[key] + x, y, z], az, el, dist });

const segTable = tbl(['', ...M.SEG_RIDE], M.SEG_AGE.map((a, i) => [a, ...M.SEG_RIDE.map((_, j) => `${M.SEGS.find(s => s.age === i && s.ride === j).n}`)]));
const cacTable = tbl(['advertising', 'marketing', 'sales', "pelanggan baharu", 'CAC'], [[usd(M.ACQ.ads), usd(M.ACQ.marketing), usd(M.ACQ.sales), `${M.ACQ.customers}`, usd(M.CAC)]]);
const abTable = tbl(['page', 'visitors', 'orders', "kadar pesanan"], [['A', M.AB.a, M.AB.A], ['B', M.AB.b, M.AB.B]].map(([k, what, n]) => [`${k}: ${what}`, M.AB.visitors.toLocaleString('en-US'), `${n}`, pct(n / M.AB.visitors)]));
const sampTable = tbl(['', ...M.POP.map(p => p.k)], [['town', ...M.POP.map(p => `${p.n} (${pct(p.n / M.POP_N, 0)})`)], ["sampel kafe", ...M.SKEWED.map(String)], ["sampel adil", ...M.FAIR.map(String)]]);
const stratTable = tbl(['strategy', 'price', "keuntungan seunit"], M.STRATS.map(s => [s.k, usd(s.price), usd(s.price - M.UNIT)]));
const powTable = tbl(['', 'price', "unit dijual", 'revenue'], [['before', usd(M.POW.P0), M.POW.Q0.toLocaleString('en-US'), usd(M.REV.before)], ["selepas, pelanggan responsif", usd(M.POW.P1), `${M.POW.elastic}`, usd(M.REV.elastic)], ["selepas, pelanggan kurang responsif", usd(M.POW.P1), `${M.POW.inelastic}`, usd(M.REV.inelastic)]]);
const chanTable = tbl(['channel', "pembuat mendapat seunit", 'units', "keuntungan pembuat"], [["langsung (laman web sendiri)", `${usd(M.DIRECT.price)} − ${usd(M.DIRECT.cost)} = ${usd(M.DIRECT_KEEP)}`, M.DIRECT.units.toLocaleString('en-US'), usd(M.DIRECT_PROFIT)], ["tidak langsung (pemborong, peruncit)", usd(M.CHAIN[0][1]), M.INDIRECT.units.toLocaleString('en-US'), usd(M.INDIRECT_PROFIT)]]);

export const PAGES = [
  {
    kicker: "Bab 2", title: "Pemasaran", sub: "pelanggan, penyelidikan dan 4P",
    body: `
      <p class="lede">Setiap tahun perniagaan membawa beribu-ribu produk baharu ke pasaran. Ada yang menguasai pasarannya; yang lain lenyap secara senyap. Banyak perbezaannya terletak pada pemasaran.</p>
      <p><b>Pemasaran</b> ialah semua yang dilakukan perniagaan untuk mengetahui masalah, keperluan dan kehendak pelanggan, dan untuk mempromosi, menjual serta menghantar produk kepada mereka. Ia bermula dengan pelanggan, bukan produk: siapa yang akan membeli, mengapa, dan berapa yang sanggup mereka bayar.</p>
      <p>Rajah meletakkan satu <b>pelanggan sasaran</b> di tengah dan empat keputusan yang dibuat pemasar di sekelilingnya, sering disebut 4P: <b>produk</b>, <b>harga</b>nya, <b>tempat</b> pelanggan memperolehnya, dan <b>promosi</b> yang memberitahu mereka tentangnya. Setiap satu ditetapkan dengan pelanggan itu dalam fikiran.</p>
      <p>Bab ini mengikut susunan kursus: siapa pelanggan dan data apa yang menggambarkan mereka (2.1), bagaimana mereka memutuskan apa yang hendak dibeli (2.2), bagaimana perniagaan menyelidik pasaran dan menguji andaian mereka (2.3), dan kemudian 4P satu demi satu (2.4–2.7).</p>
      <p>Ini ialah Unit 2 AP Business with Personal Finance, 20–30% daripada bahagian aneka pilihan peperiksaan. Soalannya disertakan data untuk dibaca: keputusan tinjauan, jadual jualan, carta dan iklan.</p>`,
    cam: cam('mix', { y: 0.8, el: 36, dist: 40 }), lit: 'target', look: {}, scene: 'mix',
    fig: "Campuran pemasaran",
  },
  {
    kicker: '2.1', title: "Pelanggan dan data mereka", sub: "siapa yang hendak dilayan, dan risiko mengenali mereka",
    body: `
      <p class="lede">Data pelanggan membantu pemasar memutuskan pelanggan mana yang hendak dilayan, produk apa yang hendak dibuat, dan bagaimana memasarkannya dengan berkesan dan menguntungkan.</p>
      <p>Pemasar mengumpul dua jenis ciri:</p>
      <ul>
        <li><b>Demografi</b>: sifat yang boleh diukur yang menggambarkan sesuatu populasi, seperti ${list(M.DEMO)}.</li>
        <li><b>Psikografi</b>: faktor kognitif dan tingkah laku, seperti ${list(M.PSYCHO)} seseorang.</li>
      </ul>
      <p>Data datang daripada alat digital (${list(M.SOURCES.filter(s => s.kind === 'digital').map(s => s.k))}), daripada penyelidikan tradisional (${list(M.SOURCES.filter(s => s.kind === 'traditional').map(s => s.k))}), dan daripada perniagaan lain, yang menjualnya.</p>
      <p>Dalam rajah, rekod mengalir daripada pelanggan melalui setiap sumber ke dalam satu stor: biru menandakan demografi, merah psikografi.</p>
      <p><b>Risikonya.</b> Mengumpul, menghimpun dan menyimpan ${list(M.SENSITIVE)} boleh melanggar privasi pelanggan, terutamanya apabila mereka tidak tahu datanya dikumpulkan atau bagaimana ia akan digunakan. Data yang tidak dilindungi dengan betul boleh bocor dalam <b>pelanggaran data</b> (rekod merah yang meninggalkan stor dalam rajah), mendedahkan pelanggan kepada <b>penipuan</b> dan <b>kecurian identiti</b>.</p>
      <p>Jadi perniagaan menimbang faedah menggunakan data berbanding risikonya sendiri: kehilangan pelanggan, pelanggaran nilai terasnya, dan kerosakan reputasinya.</p>
      <p><b>Untuk wang anda sendiri:</b> kongsi hanya data yang diperlukan untuk pembelian, gunakan kata laluan yang kuat dan berbeza untuk setiap akaun, dan semak penyata bank dan kad untuk caj yang tidak anda lakukan.</p>`,
    cam: cam('data', { x: -1.5, y: 1.2, el: 32, dist: 64 }), lit: 'store', look: {}, scene: 'data',
    fig: "Rekod masuk, rekod keluar",
  },
  {
    kicker: '2.1', title: "Segmen dan pelanggan sasaran", sub: "segmentasi pasaran dan profil pelanggan",
    body: `
      <p class="lede"><b>Segmentasi pasaran</b> mengumpulkan bakal pelanggan ke dalam <b>segmen pasaran</b> mengikut ciri demografi dan psikografi yang sama, supaya perniagaan dapat melihat apa yang diperlukan dan dikehendaki setiap kumpulan, dan bagaimana produknya boleh memenuhinya.</p>
      <p>Sebuah kedai basikal hipotesis meninjau ${M.SEG_N} pembeli dan mengasingkan mereka mengikut umur (demografi) dan sebab mereka berbasikal (psikografi):</p>
      ${segTable}
      <p>Kedai itu memilih <b>pelanggan sasarannya</b>: pembeli yang paling mungkin membeli produk tertentu kerana kehendak, keperluan dan keutamaan mereka. Untuk kunci penambat yang kukuh dan tayar kalis pancit, itulah penumpang muda yang berulang-alik, ${M.SEGS[M.TARGET].n} daripada ${M.SEG_N}.</p>
      <p><b>Profil pelanggan</b> memperibadikan sasaran: huraian rekaan tentang seorang pelanggan sampel, dengan data demografi dan psikografi serta kehendak, keperluan dan keutamaannya. Profil kedai itu ialah ${M.PROFILE.name}, ${M.PROFILE.age}: ${list(M.PROFILE.lines)}.</p>
      <p>Mereka bentuk produk, jenama, harga dan iklan untuk ${M.PROFILE.name} biasanya lebih berkesan dan kurang mahal berbanding cuba menarik semua orang sekali gus.</p>`,
    cam: cam('seg', { y: 1, el: 44, dist: 52 }), lit: 'targetseg', look: {}, scene: 'seg',
    fig: "Diasingkan kepada segmen",
  },
  {
    kicker: '2.1', title: "Hubungan pelanggan", sub: "kos pemerolehan dan nilai seumur hayat",
    body: `
      <p class="lede">Perniagaan membina hubungan dengan pelanggan melalui perkhidmatan diperibadikan, <b>program ganjaran</b> untuk pembeli yang kerap, dan peluang memberi <b>maklum balas</b>, seperti tinjauan kepuasan. Media sosial dan internet memudahkan ketiga-tiganya.</p>
      <p>Hubungan yang kukuh meningkatkan keuntungan dalam dua cara.</p>
      <p><b>Kos pemerolehan pelanggan (CAC)</b> berkurang, kerana pelanggan yang berpuas hati merujuk pelanggan baharu. CAC ialah jumlah kos pemasaran, pengiklanan dan jualan untuk memperoleh pelanggan dibahagi bilangan pelanggan yang diperoleh. Setahun sebuah pemanggang kopi hipotesis:</p>
      ${cacTable}
      <p>${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = ${usd(M.CAC)} seorang pelanggan. Jika rujukan membawa masuk ${M.ACQ.referred} lagi tanpa kos tambahan, CAC jatuh kepada ${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers + M.ACQ.referred} = ${usd(M.CAC_REF)}.</p>
      <p><b>Nilai seumur hayat</b> meningkat: anggaran jumlah yang akan dibelanjakan pelanggan atas produk perniagaan dari semasa ke semasa. Pelanggan yang berpuas hati lebih <b>setia kepada jenama</b> dan membeli lagi. Pelanggan yang membeli sebungkus ${usd(M.LTV.bag)} sebulan membelanjakan ${usd(M.YEAR_SPEND)} setahun. Jika mereka kekal ${M.LTV.loyal} tahun, nilai seumur hayat mereka ialah ${usd(M.LTV_LOYAL)}; jika mereka pergi selepas ${M.LTV.once}, ia ialah ${usd(M.LTV_ONCE)}.</p>
      <p>Rajah melukis kedua-duanya: bar kos dibahagikan antara pelanggan baharu, dan perbelanjaan setiap pelanggan meningkat tahun demi tahun, merah untuk pelanggan setia, biru untuk pembeli sekali beli.</p>`,
    cam: cam('cac', { x: -2, y: 0.6, el: 4, dist: 68 }), lit: 'loyal', look: {}, scene: 'cac',
    fig: "Kos untuk memenangi, nilai untuk mengekalkan",
  },
  {
    kicker: '2.2', title: "Bagaimana pengguna memutuskan", sub: "pembelian rasional dan lazim, dan apa yang membentuknya",
    body: `
      <p class="lede">Pengguna membeli barangan dan perkhidmatan untuk memenuhi keperluan dan kehendak asas. Apabila produk pesaing memenuhi keperluan yang sama, pilihan bergantung pada ${list(M.RIVAL_BY)}.</p>
      <p>Sesetengah keputusan, terutamanya yang penting seperti membeli rumah, mengikut <b>proses rasional</b>: ${list(M.RATIONAL)}, secara sistematik. Ia mencari produk yang paling sesuai dengan keperluan dan kehendak pembeli, tetapi ia mempunyai kos, terutamanya masa yang dihabiskan mengumpul maklumat. Banyak keputusan yang lebih kecil, seperti kopi dalam perjalanan ke tempat kerja, bersifat <b>lazim</b> atau rutin. Dalam rajah pembeli mengambil laluan panjang untuk rumah dan laluan pendek untuk kopi.</p>
      <p>Empat jenis faktor membentuk setiap pembelian, anak panah ke arah pembeli:</p>
      <ul>${M.INFLUENCES.map(f => `<li><b>${cap(f.k)}</b> (${f.eg}) membentuk ${f.how}.</li>`).join('')}</ul>
      <p>Pembeli yang berbelanjawan ketat (peribadi) yang mempercayai nasihat rakan (sosial) mungkin masih membeli jenama yang dibesarkan bersamanya (pembelajaran, faktor psikologi) kerana itulah satu-satunya di rak pada hari itu (situasi).</p>`,
    cam: cam('decide', { y: 1, el: 34, dist: 64 }), lit: 'buyer', look: {}, scene: 'decide',
    fig: "Jalan panjang, jalan pendek",
  },
  {
    kicker: '2.2', title: "Corak pembelian", sub: "bagaimana undang-undang dan teknologi mengubahnya",
    body: `
      <p class="lede"><b>Corak pembelian</b> ialah rutin lazim pengguna untuk membeli: <b>masa</b>, <b>kekerapan</b> dan <b>kuantiti</b> pembelian.</p>
      <p>Corak bergantung pada tempat seseorang tinggal dan bekerja, pendapatannya, dan corak keluarga dan rakannya. Rajah mengikuti satu isi rumah hipotesis selama ${M.WEEKS} minggu: setiap titik ialah satu pembelian, saiznya bilangan bungkusan.</p>
      <p><b>Teknologi</b> dan inovasi menjadikan produk baharu dan cara membeli yang baharu boleh dicapai. Apabila ${M.EVENTS[0][1]}, isi rumah beralih daripada satu bungkusan setiap minggu di kedai kepada dua bungkusan setiap dua minggu dalam talian: masa, kekerapan dan kuantiti baharu. Pada skala lebih besar, internet pada 1990-an dan telefon pintar pada 2010-an mengubah cara orang membeli-belah, mencari maklumat dan mencari hiburan.</p>
      <p><b>Undang-undang</b> mengawal selia apa yang boleh dibeli pengguna, dan bila serta di mana. <b>Undang-undang perlindungan pengguna</b> membantu orang mengelakkan produk yang menipu atau tidak selamat. Apabila ${M.EVENTS[1][1]}, isi rumah beralih kepada <b>pengganti</b>: had undang-undang sering melahirkan produk pengganti, kerana pengguna mencari cara baharu untuk memenuhi keperluan dan kehendak yang sama.</p>`,
    cam: cam('pattern', { x: -1.2, y: 0.2, el: 4, dist: 62 }), lit: 'buys', look: {}, scene: 'pattern',
    fig: "Dua belas minggu membeli",
  },
  {
    kicker: '2.2', title: "Prinsip pengaruh", sub: "tujuh prinsip Cialdini, dan taktik yang dibina di atasnya",
    body: `
      <p class="lede">Ahli psikologi Robert Cialdini menghuraikan <b>prinsip pengaruh</b>: faktor psikologi yang menyebabkan orang akur kepada permintaan. Pemasar membina taktik jualan di atasnya.</p>
      ${tbl(['principle', "orang cenderung untuk…", "taktik pemasar"], M.CIALDINI.map(p => [`<b>${p.k}</b>`, p.rule, p.tactic]))}
      <p>Dalam peperiksaan, namakan prinsip daripada taktik. Sepanduk “peluang terakhir” ialah kekurangan, bukan konsensus; doktor gigi yang mengesyorkan ubat gigi ialah autoriti, bukan kesukaan. Rajah menyalakan satu prinsip pada satu masa.</p>
      <p><b>Sebagai pembeli</b>, senarai yang sama ialah pertahanan: desakan, hadiah percuma dan kumpulan ulasan lima bintang direka untuk mempercepat keputusan. Memperlahankan diri untuk membandingkan harga dan ciri produk pesaing ialah proses rasional daripada 2.2.</p>`,
    cam: cam('cialdini', { y: 1, el: 32, dist: 50 }), lit: 'principles', look: {}, scene: 'cialdini',
    fig: "Tujuh tuas",
  },
  {
    kicker: '2.3', title: "Mengapa perniagaan membuat penyelidikan pasaran", sub: "wajar diingini, boleh dilaksanakan dan berdaya maju",
    body: `
      <p class="lede"><b>Penyelidikan pasaran</b> ialah mengumpul maklumat terperinci tentang pasaran, produk dan tingkah laku pelanggan untuk membimbing keputusan pemasaran.</p>
      <p>Penyelidik mengumpul dua jenis data:</p>
      <ul>
        <li><b>Kuantitatif</b>: nombor yang boleh diukur dan dianalisis. Ia menjawab berapa ramai, berapa banyak, berapa kerap: dalam tinjauan pembuat botol hipotesis, ${pct(M.QUANT.share, 0)} pembeli sanggup membayar lebih untuk botol yang lebih ringan.</li>
        <li><b>Kualitatif</b>: huraian dalam perkataan dan imej. Ia menjawab mengapa dan bagaimana: salah seorang pembeli yang sama menulis, “${M.QUANT.quote}”</li>
      </ul>
      <p>Sebelum menumpukan sumber yang serius kepada <b>produk baharu</b>, perniagaan menggunakan penyelidikan untuk menguji tiga perkara, tiga bulatan dalam rajah:</p>
      <ul>${M.DFV.map(d => `<li><b>${cap(d.k)}</b>: ${d.test}.</li>`).join('')}</ul>
      <p>Produk yang berbaloi dilancarkan terletak di tempat ketiga-tiganya bertindih. Alat yang digemari pelanggan tetapi kos pembuatannya lebih tinggi daripada yang sanggup mereka bayar ialah wajar diingini dan boleh dilaksanakan, tetapi tidak berdaya maju.</p>
      <p>Perniagaan dengan <b>produk sedia ada</b> turut menyelidik: untuk mengikuti keperluan dan kehendak pelanggan yang berubah, mengesan peluang berinovasi, dan merancang cara mengekalkan atau mengembangkan <b>bahagian pasaran</b>.</p>`,
    cam: cam('dfv', { y: 0.6, el: 52, dist: 44 }), lit: 'overlap', look: {}, scene: 'dfv',
    fig: "Tempat ketiga-tiganya bertindih",
  },
  {
    kicker: '2.3', title: "Menguji hipotesis", sub: "penyelidikan sekunder dan primer",
    body: `
      <p class="lede">Perniagaan mempelajari tentang pelanggan, pesaing dan landskap pasaran, termasuk faktor <b>PESTEL</b>nya, daripada dua jenis penyelidikan.</p>
      <p><b>Penyelidikan sumber sekunder</b> mengumpul maklumat yang telah diterbitkan oleh pihak lain: penerbitan dan pangkalan data kerajaan, komersial dan akademik. Ia merangkumi saiz pasaran (dalam dolar dan pelanggan), aliran, segmen dan apa yang mendorong keputusan pelanggan, termasuk butiran tentang perniagaan pesaing. Kerana ia lebih murah daripada penyelidikan primer yang meluas, perniagaan biasanya bermula di sini untuk menilai daya maju sesuatu produk.</p>
      <p><b>Penyelidikan sumber primer</b> mengumpul data baharu untuk menguji <b>hipotesis perniagaan</b>: andaian tentang pelanggan, produk atau pasaran, diuji sebelum perniagaan melaksanakan sesuatu tindakan. Kaedahnya mengikut data yang diperlukan:</p>
      <ul>
        <li><b>Tinjauan</b>: banyak data kuantitatif yang mencerminkan pandangan sesuatu populasi.</li>
        <li><b>Kumpulan fokus</b> dan <b>temu bual</b> satu lawan satu: data kualitatif mendalam daripada beberapa pelanggan yang terlibat, dengan soalan susulan.</li>
        <li><b>Eksperimen</b> dan <b>pemerhatian</b>: apa yang pelanggan lakukan, bukan apa yang mereka katakan, dalam suasana terkawal atau semula jadi.</li>
        <li><b>Ujian A/B</b>, sejenis eksperimen: respons pelanggan sebenar kepada dua alternatif yang berdaya maju.</li>
      </ul>
      <p>Sebuah kedai dalam talian hipotesis menjangka penghantaran percuma lebih laris daripada diskaun, dan menunjukkan separuh pelawatnya setiap versi halaman pembayaran:</p>
      ${abTable}
      <p>Versi B menukar ${pct(M.AB_RATE.B)} pelawat berbanding ${pct(M.AB_RATE.A)}: bukti menyokong hipotesis itu.</p>`,
    cam: cam('research', { x: -1, y: 0.8, el: 30, dist: 68 }), lit: 'abbars', look: {}, scene: 'research',
    fig: "Enam cara bertanya",
  },
  {
    kicker: '2.3', title: "Data yang condong", sub: "sampel, soalan neutral, dan had penyelidikan",
    body: `
      <p class="lede">Penyelidikan hanya membantu jika data mencerminkan orang yang dipedulikan perniagaan. Dua perkara menyebabkannya condong.</p>
      <p><b>Sampel.</b> Ia mesti cukup besar dan terdiri daripada orang seperti populasi yang dikaji. Pekan sebuah bar jus hipotesis mempunyai ${M.POP_N} pelanggan tetap. Meninjau ${M.SAMPLE} orang di kafe kampus, sampel pertama dalam rajah, hampir hanya mendapati pelajar; sampel adil ${M.SAMPLE} orang mengambil setiap kumpulan mengikut nisbah:</p>
      ${sampTable}
      <p><b>Soalan.</b> Frasa neutral mengelakkan responden ditolak ke arah jawapan. “${M.LEADING.bad}” mengundang jawapan ya; “${M.LEADING.good}” tidak.</p>
      <p><b>Penyelidikan yang baik pun boleh tersasar.</b> Pada ${M.NEWCOKE.year} Coca-Cola menggantikan formulanya dengan yang lebih manis yang memenangi ujian rasa buta berskala besar. Ramai pelanggan marah: ujian itu mengukur satu hirupan, bukan keterikatan mereka kepada jenama yang mereka kenali. Pada Julai ${M.NEWCOKE.year}, kurang tiga bulan selepas perubahan itu, yang asal kembali sebagai Coca-Cola Classic.</p>
      <p>Perniagaan tidak selalu dapat meramalkan bagaimana pelanggan dan pasaran akan bertindak balas. Mereka sering perlu berinovasi dan bertindak atas data yang terhad, tidak jelas atau bercanggah, dan terus menguji.</p>`,
    cam: cam('bias', { x: -2.4, y: 0.8, el: 36, dist: 76 }), lit: 'sample', look: {}, scene: 'bias',
    fig: "Sampel seperti pekannya",
  },
  {
    kicker: '2.3', title: "Visualisasi data", sub: "carta yang tepat untuk sesuatu perkara",
    body: `
      <p class="lede">Carta membantu pihak berkepentingan melihat corak, aliran dan pandangan dalam data penyelidikan, dan membuat keputusan berasaskan bukti. Perniagaan memilih carta yang paling baik menunjukkan perkara yang hendak disampaikannya.</p>
      <p>Rajah menunjukkan satu pasaran jus hipotesis dalam empat cara:</p>
      <ul>${M.VIZ.map(v => `<li><b>${cap(v.k)}</b>: ${v.shows}. Di sini, ${v.what}.</li>`).join('')}</ul>
      <p>Baca setiap satu untuk apa yang boleh ditunjukkannya. Carta bar mengatakan Citrus Co. memperoleh hasil paling banyak tahun lepas, ${usd(M.RIVALS[0][1] * 1000)}. Bar bertindan mengatakan jumlah jualan kami meningkat daripada ${usd(M.LINE_TOT[0] * 1000)} kepada ${usd(M.LINE_TOT.at(-1) * 1000)}, dan smoothie berkembang paling pantas, daripada ${usd(M.LINES[1][1][0] * 1000)} kepada ${usd(M.LINES[1][1].at(-1) * 1000)}. Graf garis menunjukkan pelanggan meningkat setiap tahun, daripada ${M.CUSTOMERS[0].toLocaleString('en-US')} kepada ${M.CUSTOMERS.at(-1).toLocaleString('en-US')}. Pai menunjukkan bahagian pasaran kami: ${usd(M.RIVALS[1][1] * 1000)} daripada ${usd(M.RIVAL_TOT * 1000)}, ${pct(M.SHARE[1][1])}.</p>
      <p>Pai tidak boleh menunjukkan perubahan dari semasa ke semasa, dan graf garis ialah cara yang kurang baik untuk membandingkan empat perniagaan dalam satu tahun.</p>`,
    cam: cam('viz', { x: -1.8, y: -1.8, el: 4, dist: 74 }), lit: 'stacked', look: {}, scene: 'viz',
    fig: "Satu pasaran, empat carta",
  },
  {
    kicker: '2.4', title: "Pembangunan produk", sub: "enam peringkat, daripada idea hingga pelancaran",
    body: `
      <p class="lede"><b>Pembangunan produk</b> mencipta atau menambah baik produk melalui penyelidikan dan lelaran, lazimnya dalam enam peringkat, alas dalam rajah.</p>
      <ol>
        <li><b>Penjanaan idea</b>: menjana idea untuk produk baharu atau yang dipertingkat melalui penyelidikan pasaran, penyelidikan dan pembangunan (R&D) teknikal dan sumbang saran.</li>
        <li><b>Pengesahan</b>: menguji idea dengan bakal pelanggan, selalunya dengan <b>produk berdaya maju minimum (MVP)</b>, versi asas yang dibuat untuk mengetahui sama ada produk boleh mencapai <b>kesesuaian produk-pasaran</b>: permintaan pelanggan yang cukup besar untuk memperoleh keuntungan.</li>
        <li><b>Reka bentuk</b>: mendapatkan bahan, membina <b>prototaip</b>, menganggar kos pengeluaran dan penghantaran, dan memuktamadkan ciri utama: fungsi (cara ia berfungsi), pengalaman pengguna, serta saiz, warna dan kualiti. Maklum balas terhadap prototaip menunjukkan siapa yang mungkin membeli dan bagaimana mereka bertindak balas terhadap ciri.</li>
        <li><b>Pemesejan</b>: strategi pemasaran keseluruhan. <b>Cadangan nilai</b> menyatakan siapa yang dilayan produk, masalah atau keperluan apa yang ditanganinya, dan bagaimana ia mengatasi alternatif, berdasarkan penyelidikan. <b>Pemosisian produk</b> membentuk cara pelanggan melihatnya berbanding pesaing.</li>
        <li><b>Pengeluaran</b>: membinanya, menggunakan maklum balas reka bentuk; menetapkan proses pengeluaran dan rantaian bekalan; menyesuaikan output dengan permintaan.</li>
        <li><b>Pelancaran</b>: menerima pesanan, mengedarkan produk akhir, dan memasarkannya kepada segmen sasaran.</li>
      </ol>`,
    cam: cam('dev', { x: 0.8, y: 1, el: 30, dist: 66 }), lit: 'mvp', look: {}, scene: 'dev',
    fig: "Enam peringkat",
  },
  {
    kicker: '2.4', title: "Jenama dan kitaran hayat produk", sub: "identiti, generik, dan pemasaran pada setiap peringkat",
    body: `
      <p class="lede"><b>Penjenamaan</b> membangunkan identiti, iaitu <b>jenama</b>, untuk perniagaan atau produk: ia membezakannya daripada pesaing, meningkatkan kesedaran dan membina kesetiaan.</p>
      <p>Identiti jenama berpunca daripada visi perniagaan atau cadangan nilai produk: perkhidmatan penghantaran yang menjanjikan kelajuan mungkin memilih nama dan logo yang mencadangkan pergerakan. Ia dibawa oleh nama, idea, istilah, simbol atau reka bentuk, sering dilindungi sebagai <b>tanda dagangan</b>. Sesetengah pelanggan lebih mengambil berat tentang menjimatkan wang daripada jenama, jadi perniagaan juga menjual produk <b>generik</b>: di rak dalam rajah, ${usd(M.BRAND.generic)} berbanding ${usd(M.BRAND.brand)} bagi jenama.</p>
      <p><b>Kitaran hayat produk</b> menjejaki produk dari pengenalan, penghujung pembangunan, hingga kemerosotan, apabila permintaan pelanggan berubah. Pada setiap peringkat, pemasaran menyesuaikan diri untuk menghadapi pesaing dan mengekalkan atau mengembangkan bahagian pasaran:</p>
      ${tbl(['stage', 'sales', "fokus pemasaran"], M.PHASES.map(p => [`<b>${p.k}</b>`, p.sales, p.focus]))}
      <p>Dalam pertumbuhan, jualan meningkat pada kadar yang bertambah, pengeluaran meningkat dan pesaing memasuki pasaran. Dalam kematangan pasaran tepu, dan perniagaan mempertahankan bahagiannya. Dalam kemerosotan, pelanggan beralih kepada produk pesaing atau pengganti baharu.</p>`,
    cam: cam('plc', { x: -0.3, y: 0.6, el: 6, dist: 82 }), lit: 'cycle', look: {}, scene: 'plc',
    fig: "Naik, mendatar, merosot",
  },
  {
    kicker: '2.5', title: "Strategi penetapan harga", sub: "kos, nilai, pesaing, dan penembusan",
    body: `
      <p class="lede"><b>Strategi penetapan harga</b> memutuskan berapa yang hendak dicaj. Harga yang tepat adalah kritikal kepada daya maju perniagaan: ia menarik dan mengekalkan pelanggan serta menjana hasil dan keuntungan.</p>
      <p>Setiap strategi bermula daripada <b>kos seunit</b> untuk mengeluarkan dan mengedarkan produk. Harga rendah mungkin memenangi bahagian pasaran, tetapi produk tidak menguntungkan jika harganya sama dengan atau di bawah kos seunit. Sebotol air hipotesis berkos ${usd(M.UNIT)} seunit:</p>
      ${stratTable}
      <ul>
        <li><b>Penetapan harga berasaskan kos</b> menetapkan harga untuk memperoleh keuntungan seunit yang dipilih (harga tolak kos seunit), tanpa menimbang nilai yang dilihat pelanggan atau harga pesaing. Ia sesuai untuk perniagaan dengan kos seunit yang jelas yang boleh mereka terangkan, seperti kontraktor pembinaan.</li>
        <li><b>Penetapan harga kompetitif</b> menetapkan harga mengikut harga pesaing (padanan harga). Perniagaan yang menganggap produknya dibezakan dengan baik mungkin mengenakan harga premium; yang produknya tidak, mungkin meletakkan harga pada atau di bawah pesaing untuk mendapatkan bahagian dengan mengorbankan keuntungan seunit.</li>
        <li><b>Penetapan harga berasaskan nilai</b> menetapkan harga mengikut apa yang pelanggan fikir produk itu bernilai. Produk yang sangat dibezakan atau bernilai unik paling banyak menggunakannya.</li>
        <li><b>Penetapan harga penembusan</b> menetapkan harga rendah, mungkin di bawah kos seunit, dengan merancang menaikkannya kemudian (di sini kepada ${usd(M.PEN.later)}), untuk menarik pelanggan yang peka harga daripada pesaing dan mengembangkan bahagian pasaran dengan pantas.</li>
      </ul>`,
    cam: cam('price', { x: 1, y: 0.6, el: 4, dist: 52 }), lit: 'pricebar', look: {}, scene: 'price',
    fig: "Empat harga, satu kos",
  },
  {
    kicker: '2.5', title: "Kuasa penetapan harga dan undang-undang", sub: "pelanggan yang responsif, dan apa yang menyalahi undang-undang",
    body: `
      <p class="lede"><b>Kuasa penetapan harga</b> ialah keupayaan menaikkan harga tanpa mengambil risiko kehilangan bahagian pasaran.</p>
      <p>Perniagaan dalam pasaran yang sangat kompetitif dengan sedikit pembezaan mempunyai sedikit kuasa itu, dan mungkin terpaksa mengekalkan harga serendah mungkin. Yang berada dalam pasaran yang kurang kompetitif, atau dengan produk yang sangat dibezakan, mempunyai lebih, dan boleh menetapkan harga dengan lebih menguntungkan.</p>
      <p>Kuasa penetapan harga juga bergantung pada sekuat mana pelanggan bertindak balas terhadap harga, diukur dengan <b>keanjalan harga permintaan</b>. Dengan permintaan anjal (responsif), kenaikan harga boleh mengurangkan hasil kerana pelanggan membeli jauh lebih sedikit; pemotongan harga mungkin menjual lebih banyak tetapi tidak cukup untuk menampung harga yang lebih rendah. Dengan permintaan tidak anjal (kurang responsif), perniagaan boleh menaikkan harganya dengan lebih selamat. Dua penjual hipotesis menaikkan harga yang sama sebanyak 10%:</p>
      ${powTable}
      <p>Hasil ialah harga × unit: segi empat tepat dalam rajah. Penjual yang pelanggannya responsif kehilangan ${usd(M.REV.before - M.REV.elastic)}; yang satu lagi memperoleh ${usd(M.REV.inelastic - M.REV.before)}. (Peperiksaan tidak meminta anda mengira keanjalan.)</p>
      <p><b>Undang-undang menghadkan kuasa penetapan harga:</b></p>
      <ul>${M.LAWS.map(l => `<li><b>${cap(l.k)}</b>, ${l.what}, ${l.when}.</li>`).join('')}</ul>`,
    cam: cam('power', { y: 0.6, el: 4, dist: 62 }), lit: 'revel', look: {}, scene: 'power',
    fig: "Kenaikan yang sama, dua jawapan",
  },
  {
    kicker: '2.6', title: "Tempat dan saluran", sub: "langsung dan tidak langsung, dan cara memilih",
    body: `
      <p class="lede"><b>Tempat</b> ialah di mana dan bagaimana pelanggan memperoleh produk: di kedai runcit, kedai milik syarikat, melalui keahlian kelab, atau dalam talian.</p>
      <p>Tempat ditetapkan oleh <b>saluran pemasaran</b> (atau saluran pengedaran) perniagaan, peringkat akhir rantaian bekalan: setiap orang dan perniagaan yang diperlukan untuk menghantar produk siap kepada pelanggan akhir. Produk pengguna melalui saluran <b>perniagaan-kepada-pengguna (B2C)</b> seperti laman web dan kedai runcit; produk perniagaan melalui saluran <b>perniagaan-kepada-perniagaan (B2B)</b> seperti pengedar industri. Sesetengah produk, seperti ubat preskripsi dan produk yang menimbulkan risiko kesihatan atau keselamatan, mesti mengikut undang-undang melalui saluran tertentu.</p>
      <p><b>Saluran langsung</b> menghubungkan perniagaan dengan pelanggannya tanpa perantara. <b>Saluran tidak langsung</b> melalui perantara seperti <b>pemborong</b> dan <b>peruncit</b>, yang masing-masing membeli murah dan menjual lebih mahal. Pembuat beg galas hipotesis membuat beg galas ${usd(M.CHAIN.at(-1)[1])} dengan kos ${usd(M.MAKE)}:</p>
      ${chanTable}
      <p>Perniagaan memilih dengan membandingkan kos dan potensi keuntungan setiap saluran, pengalaman pelanggan yang diberikannya, dan sama ada ia menjangkau pelanggan sasaran. Saluran langsung mengekalkan kawalan ke atas harga dan pengalaman pelanggan, tetapi boleh lebih mahal untuk disediakan, menjangkau lebih sedikit orang, dan memerlukan kepakaran jualan dan pengedaran. Saluran tidak langsung meminjam kepakaran dan rangkaian rakan kongsi, mengurangkan kos dan menjangkau lebih ramai pelanggan, walaupun pengedar dan ruang rak mungkin sudah dikuasai pesaing.</p>`,
    cam: cam('place', { y: 0.8, el: 32, dist: 66 }), lit: 'indirect', look: {}, scene: 'place',
    fig: "Dua jalan kepada pelanggan",
  },
  {
    kicker: '2.7', title: "Promosi", sub: "campuran promosi, dan pemasaran digital",
    body: `
      <p class="lede"><b>Kempen pemasaran</b> ialah usaha terkoordinasi untuk mempromosi produk dengan beberapa atau kesemua lima alat <b>campuran promosi</b>. Setiap satu menyampaikan mesej yang membezakan produk, membina kesetiaan jenama, dan meningkatkan jualan dan hasil.</p>
      ${tbl(['tool', "contohnya", "dipilih untuk"], M.TOOLS.map(t => [`<b>${t.k}</b>`, t.eg, t.when]))}
      <p>Alat-alat itu mengikuti cara pelanggan memutuskan. Pembelian yang penting mungkin memerlukan interaksi peribadi yang terperinci: <b>ucapan jualan</b> ialah pembentangan ringkas tentang cadangan nilai produk. Pembelian rutin boleh dibuat daripada iklan media massa atau risalah.</p>
      <p><b>Pemasaran digital</b> menggunakan internet dan alat digital (${list(M.DIGITAL)}) untuk berhubung dengan dan melayan pelanggan. Pada awal abad ke-21, perniagaan mengalihkan wang pemasaran daripada iklan akhbar, majalah, radio dan TV kepada alat digital. Mereka menjangkau khalayak global atau segmen yang disasarkan dengan lebih banyak pemperibadian, pada kos lebih rendah.</p>
      <p>Mereka juga mengumpul <b>data raya</b>: bagaimana pelanggan bertindak balas dan apa yang menjadikan mereka lebih cenderung membeli. E-mel hipotesis kepada ${M.EMAIL.sent.toLocaleString('en-US')} pelanggan melaporkan balik ${M.EMAIL.opened.toLocaleString('en-US')} bukaan, ${M.EMAIL.clicked} klik dan ${M.EMAIL.bought} pesanan. Jualan peribadi membenarkan ini pada skala kecil; iklan TV atau papan iklan tidak pernah dapat.</p>`,
    cam: cam('promo', { y: 1, el: 32, dist: 66 }), lit: 'tools', look: {}, scene: 'promo',
    fig: "Lima cara menjangkau pelanggan",
  },
];

// ---------- breakdowns: one per assembly ----------
const dat = s => M.dataNow(M.clk(s));
export const PLATES = {
  target: { text: "Pelanggan sasaran: pembeli yang menjadi tumpuan seluruh campuran.", facts: () => [['decisions', M.MIX.map(m => m.k).join(', ')]] },
  mix: { text: "4P, setiap satu satu set keputusan yang dibuat dengan pelanggan sasaran dalam fikiran.", facts: s => { const m = M.MIX[M.mixNow(M.clk(s)).k]; return [['now', m.k], ['decides', m.what], ['topic', m.topic]]; } },
  customers: { text: "Pelanggan, masing-masing satu rekod ciri demografi dan psikografi.", facts: () => [['demographic', M.DEMO.join(', ')], ['psychographic', M.PSYCHO.join(', ')]] },
  sources: { text: "Dari mana data pelanggan datang: alat digital, penyelidikan tradisional, dan perniagaan lain yang menjualnya.", facts: s => [['now', dat(s).src.k], ['kind', dat(s).src.kind]] },
  store: { text: "Stor data pelanggan perniagaan. Jika dilindungi, ia membimbing pemasaran; jika tidak, ia boleh bocor dalam pelanggaran.", facts: s => [['state', dat(s).leak > 0.05 ? "dilanggar: rekod bocor" : 'collecting']] },
  leak: { text: "Pelanggaran data: rekod diambil daripada stor yang tidak dilindungi, terdedah kepada penipuan dan kecurian identiti.", facts: () => [["berisiko", M.SENSITIVE.join(', ')]] },
  shoppers: { text: `${M.SEG_N} pembeli yang ditinjau oleh kedai basikal, diasingkan mengikut umur (demografi) dan sebab mereka berbasikal (psikografi).`, facts: () => M.SEGS.map(x => [`${M.SEG_AGE[x.age]}, ${M.SEG_RIDE[x.ride]}`, `${x.n}`]) },
  targetseg: { text: "Segmen sasaran: pembeli yang paling mungkin membeli kunci penambat dan tayar penumpang.", facts: () => [['segment', `${M.SEG_AGE[0]}, ${M.SEG_RIDE[0]}`], ['size', `${M.SEGS[M.TARGET].n} of ${M.SEG_N}`]] },
  profile: { text: "Profil pelanggan: pelanggan sampel rekaan yang mewakili segmen sasaran.", facts: () => [['name', `${M.PROFILE.name}, ${M.PROFILE.age}`], ...M.PROFILE.lines.map((l, i) => [i ? '' : 'notes', l])] },
  costs: { text: "Kos tahun itu untuk memperoleh pelanggan: pengiklanan, pemasaran dan jualan.", facts: () => [['advertising', usd(M.ACQ.ads)], ['marketing', usd(M.ACQ.marketing)], ['sales', usd(M.ACQ.sales)], ['total', usd(M.ACQ_COST)]] },
  cacline: { text: "Kos pemerolehan pelanggan: jumlah kos pemerolehan ÷ pelanggan yang diperoleh.", facts: () => [['CAC', `${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = ${usd(M.CAC)}`], ["dengan rujukan", `${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers + M.ACQ.referred} = ${usd(M.CAC_REF)}`]] },
  loyal: { text: `Perbelanjaan pelanggan setia, tahun demi tahun: ${usd(M.YEAR_SPEND)} setahun selama ${M.LTV.loyal} tahun.`, facts: s => { const t = M.ltvT(M.clk(s)); return [['year', t.toFixed(1)], ["dibelanjakan setakat ini", usd(Math.round(M.spendAt(t, M.LTV.loyal)))], ["nilai seumur hayat", usd(M.LTV_LOYAL)]]; } },
  once: { text: "Pelanggan sekali beli, yang pergi selepas tahun pertama.", facts: () => [["nilai seumur hayat", usd(M.LTV_ONCE)]] },
  buyer: { text: "Seorang pengguna, memutuskan: secara sistematik untuk pembelian besar, mengikut kebiasaan untuk pembelian kecil.", facts: s => { const d = M.decideNow(M.clk(s)); return [['now', d.half ? "secawan kopi: lazim" : "sebuah rumah: rasional"]]; } },
  rational: { text: "Proses rasional: sistematik, dan lebih sepadan dengan keperluan, tetapi mahal dari segi masa.", facts: () => M.RATIONAL.map((r, i) => [`${i + 1}`, r]) },
  habit: { text: "Pembelian lazim: satu langkah, tiada carian.", facts: () => [['e.g.', "secawan kopi dalam perjalanan ke tempat kerja"]] },
  influences: { text: "Empat jenis faktor yang membentuk apa yang dibeli pengguna.", facts: s => { const f = M.INFLUENCES[M.decideNow(M.clk(s)).inf.k]; return [['now', f.k], ["seperti", f.eg], ['shape', f.how]]; } },
  buys: { text: "Setiap pembelian: mingguannya (masa), kekerapannya (kekerapan) dan saiznya (kuantiti).", facts: s => { const w = M.weekAt(M.clk(s)); return [['week', `${Math.min(M.WEEKS, Math.max(1, Math.round(w)))}`], ['buying', M.ROWS[M.stretch(w)]]]; } },
  events: { text: "Dua perubahan luar: teknologi baharu, kemudian undang-undang baharu.", facts: () => M.EVENTS.map(e => [e[2], e[1]]) },
  principles: { text: "Tujuh prinsip pengaruh Cialdini.", facts: s => { const p = M.CIALDINI[M.cialNow(M.clk(s)).k]; return [['principle', p.k], ['people', p.rule], ['tactic', p.tactic]]; } },
  shopper: { text: "Pengguna yang menjadi sasaran taktik itu.", facts: () => [] },
  circles: { text: "Tiga ujian bagi produk baharu.", facts: () => M.DFV.map(d => [d.k, d.test]) },
  overlap: { text: "Produk yang berbaloi dilancarkan: wajar diingini, boleh dilaksanakan dan berdaya maju serentak.", facts: () => [] },
  secondary: { text: "Sumber sekunder: penerbitan dan pangkalan data kerajaan, komersial dan akademik.", facts: () => [['gives', "saiz pasaran, aliran, segmen, pesaing"], ['cost', "lebih rendah daripada penyelidikan primer"]] },
  methods: { text: "Kaedah penyelidikan primer, diletakkan mengikut data yang diberikannya: pendapat atau tingkah laku, beberapa orang secara mendalam atau ramai orang.", facts: s => { const m = M.METHODS[M.methNow(M.clk(s)).k]; return [['method', m.k], ['gives', m.data]]; } },
  hyp: { text: "Hipotesis: penghantaran percuma (B) lebih laris daripada diskaun (A).", facts: () => [["diuji melalui", "ujian A/B"]] },
  abbars: { text: "Ujian A/B: setiap versi ditunjukkan kepada separuh pelawat.", facts: () => [['A', `${M.AB.A} daripada ${M.AB.visitors} = ${pct(M.AB_RATE.A)}`], ['B', `${M.AB.B} daripada ${M.AB.visitors} = ${pct(M.AB_RATE.B)}`]] },
  town: { text: `${M.POP_N} pelanggan pekan: ${M.POP.map(p => `${p.n} ${p.k}`).join(', ')}.`, facts: () => M.POP.map(p => [p.k, pct(p.n / M.POP_N, 0)]) },
  sample: { text: "Sampel 10 orang: mula-mula dari satu kafe (condong), kemudian mengikut nisbah (adil).", facts: s => { const h = M.sampNow(M.clk(s)).half, v = h ? M.FAIR : M.SKEWED; return [['sample', h ? 'fair' : 'café'], ...M.POP.map((p, i) => [p.k, `${v[i]}`])]; } },
  bar: { text: M.VIZ[0].what, facts: () => M.RIVALS.map(([k, v]) => [k, usd(v * 1000)]) },
  stacked: { text: M.VIZ[1].what, facts: () => M.YEARS.map((y, i) => [`${y}`, `${M.LINES.map(([k, v]) => `${k} ${v[i]}`).join(', ')}: ${M.LINE_TOT[i]} ribu`]) },
  line: { text: M.VIZ[2].what, facts: () => M.YEARS.map((y, i) => [`${y}`, M.CUSTOMERS[i].toLocaleString('en-US')]) },
  pie: { text: M.VIZ[3].what, facts: () => M.SHARE.map(([k, v]) => [k, pct(v)]) },
  stages: { text: "Enam peringkat lazim pembangunan produk.", facts: s => { const t = M.STAGES[M.devNow(M.clk(s)).k]; return [['stage', t.k], ['focus', t.focus]]; } },
  mvp: { text: "Produk mengambil bentuk: MVP semasa pengesahan, prototaip dalam reka bentuk, unit siap dalam pengeluaran.", facts: s => [['stage', M.STAGES[M.devNow(M.clk(s)).k].k]] },
  cycle: { text: "Jualan sepanjang kitaran hayat produk (hipotesis, ribu unit setahun).", facts: s => { const t = M.plcT(M.clk(s)), p = M.phaseAt(t); return [['year', t.toFixed(1)], ['sales', `${Math.round(M.sales(t))} thousand`], ['stage', p.k], ['focus', p.focus]]; } },
  brand: { text: "Jenama: nama dan simbol yang membezakan produk dan membina kesetiaan.", facts: () => [['price', usd(M.BRAND.brand)]] },
  generic: { text: "Generik: jenis produk yang sama tanpa jenama, untuk pelanggan yang mengutamakan penjimatan.", facts: () => [['price', usd(M.BRAND.generic)], ['saves', usd(M.SAVE)]] },
  unitcost: { text: "Kos seunit untuk mengeluarkan dan mengedarkan satu botol. Harga pada atau di bawahnya tidak memperoleh keuntungan.", facts: () => [["kos seunit", usd(M.UNIT)]] },
  pricebar: { text: "Harga yang ditetapkan oleh setiap strategi; merah di atas garis kos ialah keuntungan seunit, di bawahnya ialah kerugian.", facts: s => { const t = M.STRATS[M.priceNow(M.clk(s)).k]; return [['strategy', t.k], ["terbentuk pada", t.why], ['price', usd(t.price)], ["keuntungan seunit", usd(t.price - M.UNIT)]]; } },
  revel: { text: "Hasil sebelum (kelabu) dan selepas kenaikan 10%, apabila pelanggan responsif (anjal).", facts: () => [['before', usd(M.REV.before)], ['after', usd(M.REV.elastic)]] },
  revin: { text: "Kenaikan yang sama apabila pelanggan kurang responsif (tidak anjal).", facts: () => [['before', usd(M.REV.before)], ['after', usd(M.REV.inelastic)]] },
  maker: { text: `Pembuat: ${usd(M.MAKE)} untuk membuat setiap beg galas.`, facts: () => [["keuntungan langsung", usd(M.DIRECT_PROFIT)], ["keuntungan tidak langsung", usd(M.INDIRECT_PROFIT)]] },
  direct: { text: "Saluran langsung: laman web pembuat sendiri, terus kepada pelanggan.", facts: () => [['price', usd(M.DIRECT.price)], ["kos saluran", `${usd(M.DIRECT.cost)} seunit`], ['units', M.DIRECT.units.toLocaleString('en-US')]] },
  indirect: { text: "Saluran tidak langsung: pemborong dan peruncit antara pembuat dan pelanggan.", facts: () => M.CHAIN.map(([k, p]) => [`${k} menjual pada`, usd(p)]) },
  buyers: { text: "Pelanggan akhir.", facts: () => [] },
  launchbuyers: { text: "Segmen sasaran, pelanggan pertama produk yang dilancarkan.", facts: () => [] },
  biz: { text: "Perniagaan yang menjalankan kempen.", facts: () => [] },
  tools: { text: "Lima alat campuran promosi.", facts: s => { const t = M.TOOLS[M.toolNow(M.clk(s)).k]; return [['tool', t.k], ['e.g.', t.eg], ['for', t.when]]; } },
  audience: { text: "Bakal pelanggan.", facts: () => [["e-mel dihantar", M.EMAIL.sent.toLocaleString('en-US')], ['opened', M.EMAIL.opened.toLocaleString('en-US')], ['clicked', `${M.EMAIL.clicked}`], ['bought', `${M.EMAIL.bought}`]] },
};

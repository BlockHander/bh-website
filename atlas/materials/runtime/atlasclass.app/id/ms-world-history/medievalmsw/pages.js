// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const pct = x => `${Math.round(x * 100)}%`;

export const PAGES = [
  {
    kicker: "Bab 11", title: "Eropa dan Jepang abad pertengahan", sub: "c. 500–1350 M",
    body: `
      <p class="lede">Setelah Kekaisaran Romawi Barat runtuh pada 476, Eropa terpecah menjadi banyak kerajaan kecil. Seribu tahun berikutnya disebut <b>Abad Pertengahan</b>, atau zaman medieval: masa antara Romawi kuno dan dunia modern.</p>
      <p>Tanpa pemerintah pusat yang kuat, orang Eropa membangun tatanan baru berdasarkan tanah dan kesetiaan, yang disebut <b>feodalisme</b>, dan Gereja Kristen menjadi satu-satunya lembaga yang menjangkau ke mana-mana. Di sisi lain Eurasia, Jepang meminjam gagasan dari Tiongkok dan Korea, lalu membangun masyarakatnya sendiri yang terdiri dari kaisar, shogun, dan samurai, sangat mirip dengan para tuan dan ksatria Eropa.</p>
      <p>Gambar ini menunjukkan Eropa saat raja bangsa Franka, <b>Charlemagne</b>, membangun sebuah kekaisaran pada ${red('red')} dari ibu kotanya di Aachen, dan saat kekaisaran itu terpecah setelah ia wafat.</p>`,
    cam: { target: camAt('eu', 12, 48), az: 0, el: 62, dist: 58 }, lit: 'empire', look: { plague: 0, jp: 0 }, scene: 'eu',
    fig: "Kekaisaran Charlemagne",
  },
  {
    kicker: '11.1', title: "Eropa setelah Romawi", sub: "Kekaisaran Charlemagne",
    body: `
      <p class="lede">Bangsa-bangsa Germanik mendirikan kerajaan di bekas wilayah Romawi. Yang terkuat adalah bangsa <b>Franka</b>, di wilayah yang kini menjadi Prancis dan Jerman.</p>
      <p><b>Charlemagne</b> menjadi raja bangsa Franka pada ${M.CHARLES.king}. Ia menaklukkan sebagian besar Eropa barat dan menyebarkan agama Kristen ke mana ia pergi. Pada Hari Natal ${M.CHARLES.crowned}, Paus Leo III memahkotainya sebagai kaisar di Roma: untuk pertama kalinya sejak Romawi runtuh, Eropa barat memiliki seorang kaisar, dan seorang paus yang memahkotainya.</p>
      <ul class="rules">
        <li>Ia mengirim pejabat untuk mengawasi para bangsawan yang memerintah wilayahnya atas namanya.</li>
        <li>Ia mendirikan sekolah dan menyuruh para biarawan menyalin buku-buku kuno, sehingga banyak ilmu pengetahuan kuno bertahan.</li>
      </ul>
      <p>Setelah ia wafat pada ${M.CHARLES.died}, kekaisarannya tidak bertahan lama. Melalui Perjanjian Verdun pada ${M.CHARLES.verdun}, ketiga cucunya membaginya: ${M.VERDUN.map(([n, , p]) => p === 'red' ? red(n) : p === 'blue' ? blue(n) : `${n} (gray)`).join(', ')}. Francia Barat dan Francia Timur lama-kelamaan tumbuh menjadi Prancis dan Jerman. Sementara itu, para perampok Viking dari Skandinavia menyerang pantai dan sungai, dan orang-orang meminta perlindungan kepada tuan-tuan setempat.</p>`,
    cam: { target: camAt('eu', 7, 47), az: 0, el: 62, dist: 44 }, lit: 'verdun', look: { plague: 0, jp: 0 }, scene: 'eu',
    fig: "Verdun membagi kekaisaran",
  },
  {
    kicker: '11.2', title: "Feodalisme", sub: "tanah demi kesetiaan",
    body: `
      <p class="lede"><b>Feodalisme</b> adalah sistem pertukaran: tanah demi kesetiaan dan dinas militer.</p>
      <table class="data">
        <tr><th>tingkat</th><th>peran</th></tr>
        ${M.RANKS.map(R => `<tr><td>${R.eu}</td><td>${R.euWhat}</td></tr>`).join('')}
      </table>
      <p>Seorang tuan yang memberikan tanah disebut <b>tuan</b>; orang yang menerimanya adalah <b>vasal</b>-nya, dan tanah itu disebut <b>fief</b>. Sang vasal bersumpah setia dan berjanji bertempur untuk tuannya. Pada gambar, ${red('fiefs')} turun melalui piramida dan ${blue('service')} kembali naik.</p>
      <p>Para ksatria dilatih sejak kecil untuk bertempur di atas kuda, dan diharapkan mengikuti aturan kehormatan yang disebut <b>chivalry</b>: berani dan setia, serta melindungi Gereja dan orang yang lemah.</p>`,
    cam: { target: [ST.feudal - 1.4, 2.2, 0], az: 0, el: 12, dist: 30 }, lit: 'fiefs', look: { plague: 0, jp: 0 }, scene: 'feudal',
    fig: "Fief turun, pengabdian naik",
  },
  {
    kicker: '11.3', title: "Manor dan Gereja", sub: "kehidupan sehari-hari pada Abad Pertengahan",
    body: `
      <p class="lede">Sebagian besar orang di Eropa abad pertengahan adalah petani yang tinggal di sebuah <b>manor</b>: tanah milik seorang tuan, lengkap dengan rumahnya, sebuah desa, ladang, kincir, dan gereja.</p>
      <ul class="rules">
        <li>Banyak petani adalah <b>serf</b>. Mereka bukan budak, tetapi tidak boleh meninggalkan manor tanpa izin tuannya, dan mereka menggarap ladang tuannya sekaligus ladang mereka sendiri.</li>
        <li>Dalam <b>sistem tiga ladang</b>, satu ladang ditanami pada musim gugur, satu pada musim semi, dan satu dibiarkan kosong agar beristirahat. Ladang-ladang itu bergiliran setiap tahun, seperti pada gambar, sehingga tanahnya tetap subur.</li>
        <li>Manor membuat hampir semua yang dibutuhkannya. Perdagangan dan uang hanya sedikit.</li>
      </ul>
      <p><b>Gereja Katolik Roma</b> berada di pusat kehidupan. Paus di Roma memimpinnya, dan para imam membaptis, menikahkan, dan menguburkan orang. Setiap orang wajib membayar <b>persepuluhan</b> kepada Gereja, yaitu sepersepuluh (${pct(M.TITHE)}) dari hasil mereka. Para biarawan dan biarawati di biara berdoa, merawat orang sakit, dan menyalin buku dengan tangan.</p>`,
    cam: { target: [ST.manor - 0.5, 0, 0], az: 0, el: 42, dist: 34 }, lit: 'church', look: { plague: 0, jp: 0 }, scene: 'manor',
    fig: "Sebuah manor dan tiga ladangnya",
  },
  {
    kicker: '11.4', title: "Perang Salib", sub: "perang untuk Tanah Suci",
    body: `
      <p class="lede">Yerusalem adalah kota suci bagi orang Yahudi, Kristen, dan Muslim. Pada tahun 1000-an, bangsa Turki Seljuk, yang beragama Islam, menguasai sebagian besar Asia Barat Daya dan mengancam Kekaisaran Bizantium.</p>
      <p>Kaisar Bizantium meminta bantuan kepada paus. Pada ${M.CRUSADE.called}, di Clermont, Prancis, Paus Urbanus II menyerukan umat Kristen untuk merebut kembali Tanah Suci. Ribuan orang menyambut seruan itu. <b>Perang Salib Pertama</b> ini berbaris ke Konstantinopel, melewati Anatolia dan Antiokhia, dan merebut Yerusalem pada ${M.CRUSADE.jerusalem}, dengan membunuh banyak penduduknya.</p>
      <p>Para tentara salib mendirikan ${red("Negara-negara tentara salib")} kecil di sepanjang pantai. Perang-perang salib berikutnya sebagian besar gagal: pemimpin Muslim Saladin merebut kembali Yerusalem pada ${M.CRUSADE.saladin}.</p>
      <p>Perang Salib meninggalkan ketidakpercayaan yang lama antara umat Kristen dan Muslim, serta serangan terhadap komunitas Yahudi di Eropa. Perang itu juga meningkatkan perdagangan: orang Eropa pulang dengan menginginkan rempah-rempah, gula, dan sutra dari Timur, dan kota-kota pelabuhan Italia menjadi kaya karena mengangkutnya.</p>`,
    cam: { target: camAt('cru', 20, 39), az: 0, el: 62, dist: 62 }, lit: 'crusade', look: { plague: 0, jp: 0 }, scene: 'cru',
    fig: "Dari Clermont ke Yerusalem, 1095–1099",
  },
  {
    kicker: '11.5', title: "Magna Carta dan Maut Hitam", sub: "batas bagi kekuasaan raja; wabah yang mengubah Eropa",
    body: `
      <p class="lede">Pada ${M.MAGNA}, para bangsawan Inggris memaksa Raja John menerima <b>Magna Carta</b> (“Piagam Agung”). Piagam itu menyatakan bahwa raja pun harus menaati hukum: ia tidak boleh mengambil harta atau memungut pajak tertentu tanpa persetujuan dewan, dan orang merdeka tidak boleh dipenjara tanpa pengadilan yang sah.</p>
      <p>Kemudian pada tahun 1200-an, raja-raja Inggris mulai memanggil para bangsawan dan pemimpin kota ke pertemuan yang menjadi <b>Parlemen</b>. Ini adalah langkah awal menuju pemerintahan yang terbatas.</p>
      <p>Lalu bencana datang. <b>Maut Hitam</b>, wabah yang menyebar lewat kutu pada tikus dan dari orang ke orang, tiba di Sisilia pada 1347 melalui kapal dari Laut Hitam. Pada 1351 wabah itu telah menyapu seluruh Eropa, seperti pada gambar, dan menewaskan mungkin sepertiga hingga setengah dari seluruh penduduk Eropa.</p>
      <p>Dengan begitu banyak orang yang meninggal, pekerja menjadi sangat kurang. Para petani yang selamat bisa menuntut upah lebih baik atau pindah ke kota, dan perbudakan serf melemah. Banyak orang kehilangan kepercayaan pada Gereja yang tidak mampu menghentikan wabah.</p>`,
    cam: { target: camAt('eu', 12, 48), az: 0, el: 62, dist: 58 }, lit: 'plague', look: { plague: 1, jp: 0 }, scene: 'plague',
    fig: "Maut Hitam, 1347–1351",
  },
  {
    kicker: '11.6', title: "Jepang Awal", sub: "kepulauan yang meminjam dan menyesuaikan",
    body: `
      <p class="lede">Jepang adalah rangkaian pulau di lepas pantai Korea dan Tiongkok. Sekitar ${pct(M.JAPAN.mountains)} wilayahnya berupa pegunungan, sehingga orang tinggal di dataran sempit dan di sepanjang pantai, dan laut melindungi sekaligus memberi mereka makan.</p>
      <ul class="rules">
        <li>Agama tertua Jepang, <b>Shinto</b>, menghormati <b>kami</b>, roh-roh di alam, seperti gunung, pohon, dan sungai, serta di dalam leluhur.</li>
        <li>Pada pertengahan tahun 500-an, <b>agama Buddha</b> tiba dari Korea. Banyak orang Jepang menjalankannya bersama Shinto.</li>
        <li><b>Pangeran Shotoku</b> (${M.JAPAN.shotoku[0]}–${M.JAPAN.shotoku[1]}) mengirim para cendekiawan ke Tiongkok. Menurut tradisi, ia menulis Konstitusi Tujuh Belas Pasal pada ${M.JAPAN.constitution}, aturan bagi para pejabat yang didasarkan pada gagasan Buddha dan Konfusius.</li>
        <li>Jepang mengadopsi tulisan Tiongkok dan membangun ibu kotanya mengikuti rancangan ibu kota Tiongkok.</li>
      </ul>
      <p>Mulai ${M.JAPAN.heian}, pada <b>zaman Heian</b>, istana kaisar di Heian-kyo (kini Kyoto) menjunjung tinggi puisi, pakaian indah, dan sopan santun. Seorang wanita istana, <b>Murasaki Shikibu</b>, menulis <i>The Tale of Genji</i> pada awal tahun 1000-an, yang sering disebut novel pertama di dunia.</p>`,
    cam: { target: camAt('japan', 134, 37.5), az: 0, el: 62, dist: 44 }, lit: 'buddhism', look: { plague: 0, jp: 0 }, scene: 'japan',
    fig: "Jepang dan jalur dari Korea",
  },
  {
    kicker: '11.7', title: "Shogun dan samurai", sub: "Jepang feodal, dan perbandingannya",
    body: `
      <p class="lede">Sementara istana menikmati puisinya, para bangsawan di pedesaan membangun pasukan pribadi. Pada ${M.JAPAN.kamakura}, setelah perang saudara, <b>Minamoto Yoritomo</b> mendirikan pemerintahan militer di Kamakura. Pada ${M.JAPAN.shogun} kaisar mengangkatnya menjadi <b>shogun</b>, jenderal tertinggi. Kaisar tetap bertakhta, tetapi selama sebagian besar tujuh abad berikutnya para shogun yang memerintah.</p>
      <p>Prajurit Jepang disebut <b>samurai</b>. Mereka melayani seorang tuan dan hidup menurut aturan yang kemudian disebut <b>bushido</b>, “jalan sang prajurit”: setia kepada tuan, berani, dan menjunjung kehormatan di atas nyawa. Pada ${M.JAPAN.mongols[0]} dan ${M.JAPAN.mongols[1]}, samurai dan badai besar menghalau invasi bangsa Mongol.</p>
      <table class="data">
        <tr><th>Eropa</th><th>Jepang</th></tr>
        ${M.RANKS.map(R => `<tr><td>${R.eu}</td><td>${R.jp}</td></tr>`).join('')}
      </table>
      <p>Kedua sistem itu menukar tanah dengan kesetiaan dan pengabdian, dan keduanya memiliki golongan prajurit dengan aturan kehormatan. Namun kaisar Jepang dianggap suci meskipun tanpa kekuasaan, dan agama Buddha serta Shinto di Jepang tidak memiliki satu pemimpin seperti paus.</p>`,
    cam: { target: [ST.feudal - 1.4, 2.2, 0], az: 0, el: 12, dist: 30 }, lit: 'knights', look: { plague: 0, jp: 1 }, scene: 'feudal',
    fig: "Jepang Feodal",
  },
];

export const PLATES = {
  euland: { text: "Eropa, dari Irlandia hingga dataran Rusia.", facts: () => [] },
  empire: { text: "Kekaisaran Charlemagne, meluas dari ibu kotanya di Aachen.", facts: s => { const e = M.empEvent(s.c); return [['year', `${Math.round(M.empYear(s.c))} CE`], ['latest', e ? e[1] : "bangsa Franka sebelum Charlemagne"]]; } },
  verdun: { text: "Perjanjian Verdun membagi kekaisaran di antara tiga cucu Charlemagne.", facts: () => M.VERDUN.map(([n, who]) => [n, who]) },
  plague: { text: "Maut Hitam, tiba di setiap tempat secara bergiliran. Tanggalnya hanya skematis.", facts: s => [['year', `${Math.floor(M.plagueYear(s.c))}`], ['deaths', "mungkin sepertiga hingga setengah penduduk Eropa"]] },
  magna: { text: "Inggris, tempat Raja John menerima Magna Carta di Runnymede.", facts: () => [['sealed', `${M.MAGNA}`]] },
  king: { text: "Di puncak: raja di Eropa; di Jepang, kaisar bertakhta dan shogun memerintah.", facts: () => [["Eropa", M.RANKS[0].euWhat], ['Japan', M.RANKS[0].jpWhat]] },
  lords: { text: "Para tuan di Eropa, daimyo di Jepang: pemilik tanah besar.", facts: () => [["Eropa", M.RANKS[1].euWhat], ['Japan', M.RANKS[1].jpWhat]] },
  knights: { text: "Ksatria di Eropa, samurai di Jepang: prajurit yang bersumpah setia kepada seorang tuan.", facts: () => [["Eropa", M.RANKS[2].euWhat], ['Japan', M.RANKS[2].jpWhat]] },
  peasants: { text: "Sebagian besar orang: petani yang menggarap tanah.", facts: () => [["Eropa", M.RANKS[3].euWhat], ['Japan', M.RANKS[3].jpWhat]] },
  fiefs: { text: "Fief: tanah yang diberikan seorang tuan kepada vasalnya.", facts: s => [['now', M.feudStep(s.c)]] },
  service: { text: "Yang harus dibalas para vasal: kesetiaan, prajurit, kerja, dan hasil panen.", facts: s => [['now', M.feudStep(s.c)]] },
  crops: { text: "Tiga ladang: tanaman musim gugur, tanaman musim semi, dan ladang kosong, bergilir setiap tahun.", facts: s => [0, 1, 2].map(f => [`field ${f + 1}`, M.FIELDS[M.fieldRole(f, M.manorYear(s.c))]]) },
  lordhouse: { text: "Rumah manor, kediaman sang tuan.", facts: () => [] },
  village: { text: "Pondok para serf.", facts: () => [] },
  church: { text: "Gereja paroki, yang setiap keluarga wajib membayar persepuluhan kepadanya.", facts: () => [['tithe', `sepersepuluh (${pct(M.TITHE)}) dari hasil panen`]] },
  mill: { text: "Kincir milik sang tuan. Para serf membayarnya dengan biji-bijian untuk menggiling biji-bijian mereka.", facts: () => [] },
  serfs: { text: "Serf: terikat pada manor, menggarap ladang sang tuan dan ladang mereka sendiri.", facts: () => [] },
  cruland: { text: "Eropa dan Asia Barat Daya, dari Prancis hingga Tanah Suci.", facts: () => [] },
  crusade: { text: "Jalur Perang Salib Pertama.", facts: s => [['year', `${Math.floor(M.crusYear(s.c))}`]] },
  states: { text: "Negara-negara tentara salib di sepanjang pantai timur Laut Tengah.", facts: () => [["Yerusalem direbut", `${M.CRUSADE.jerusalem}`], ["direbut kembali oleh Saladin", `${M.CRUSADE.saladin}`]] },
  byzantium: { text: "Kekaisaran Bizantium, Kekaisaran Romawi Timur, diperintah dari Konstantinopel.", facts: () => [] },
  crucities: { text: "Tempat-tempat di jalur para tentara salib.", facts: () => [] },
  jpland: { text: "Jepang, Korea, dan tepi Tiongkok.", facts: () => [] },
  japan: { text: "Jepang: empat pulau utama dan ribuan pulau kecil.", facts: () => [['mountains', `sekitar ${pct(M.JAPAN.mountains)} dari daratannya`]] },
  korea: { text: "Korea, jembatan antara Tiongkok dan Jepang.", facts: () => [] },
  buddhism: { text: "Perjalanan agama Buddha dari kerajaan Paekche di Korea.", facts: () => [['arrived', 'mid-500s']] },
  capitals: { text: "Ibu kota Jepang: Nara, lalu Heian-kyo (Kyoto), lalu Kamakura milik para shogun.", facts: s => { const e = M.jpEvent(s.c); return [['year', `${Math.round(M.jpYear(s.c))} CE`], ['latest', e ? e[1] : '']]; } },
};

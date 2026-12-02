// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const pct = x => `${Math.round(x * 100)}%`;

export const PAGES = [
  {
    kicker: "Bab 11", title: "Eropah dan Jepun zaman pertengahan", sub: "c. 500–1350 CE",
    body: `
      <p class="lede">Selepas Empayar Rom Barat jatuh pada 476, Eropah berpecah kepada banyak kerajaan kecil. Seribu tahun berikutnya dipanggil <b>Zaman Pertengahan</b>, atau zaman medieval: masa antara Rom purba dengan dunia moden.</p>
      <p>Tanpa kerajaan pusat yang kuat, orang Eropah membina susunan baharu berasaskan tanah dan kesetiaan, yang dipanggil <b>feudalisme</b>, dan Gereja Kristian menjadi satu-satunya institusi yang sampai ke mana-mana. Di sebelah lain Eurasia, Jepun meminjam idea daripada China dan Korea, kemudian membina masyarakatnya sendiri yang terdiri daripada maharaja, shogun dan samurai, sangat serupa dengan tuan dan kesatria Eropah.</p>
      <p>Rajah menunjukkan Eropah ketika raja Frank, <b>Charlemagne</b>, membina sebuah empayar pada ${red('red')} dari ibu negaranya di Aachen, dan ketika empayar itu berpecah selepas kematiannya.</p>`,
    cam: { target: camAt('eu', 12, 48), az: 0, el: 62, dist: 58 }, lit: 'empire', look: { plague: 0, jp: 0 }, scene: 'eu',
    fig: "Empayar Charlemagne",
  },
  {
    kicker: '11.1', title: "Eropah selepas Rom", sub: "Empayar Charlemagne",
    body: `
      <p class="lede">Bangsa Jermanik menubuhkan kerajaan di tanah Rom yang lama. Yang paling kuat ialah <b>orang Frank</b>, di kawasan yang kini ialah Perancis dan Jerman.</p>
      <p><b>Charlemagne</b> menjadi raja orang Frank pada ${M.CHARLES.king}. Dia menakluki sebahagian besar Eropah barat dan menyebarkan agama Kristian sepanjang penaklukannya. Pada Hari Krismas ${M.CHARLES.crowned}, Pope Leo III memahkotakannya sebagai maharaja di Rom: buat pertama kali sejak Rom jatuh, Eropah barat mempunyai seorang maharaja, dan seorang pope yang memahkotakannya.</p>
      <ul class="rules">
        <li>Dia menghantar pegawai untuk memeriksa para bangsawan yang memerintah tanahnya bagi pihaknya.</li>
        <li>Dia menubuhkan sekolah dan meminta sami menyalin buku lama, maka banyak ilmu purba terselamat.</li>
      </ul>
      <p>Selepas dia meninggal pada ${M.CHARLES.died}, empayarnya tidak kekal. Melalui Perjanjian Verdun pada ${M.CHARLES.verdun}, tiga orang cucunya membahagikannya: ${M.VERDUN.map(([n, , p]) => p === 'red' ? red(n) : p === 'blue' ? blue(n) : `${n} (gray)`).join(', ')}. Francia Barat dan Francia Timur akhirnya berkembang menjadi Perancis dan Jerman. Sementara itu, penyerang Viking dari Scandinavia menyerang pantai dan sungai, dan rakyat berpaling kepada tuan tempatan untuk perlindungan.</p>`,
    cam: { target: camAt('eu', 7, 47), az: 0, el: 62, dist: 44 }, lit: 'verdun', look: { plague: 0, jp: 0 }, scene: 'eu',
    fig: "Verdun memecahkan empayar",
  },
  {
    kicker: '11.2', title: "Feudalisme", sub: "tanah ditukar dengan kesetiaan",
    body: `
      <p class="lede"><b>Feudalisme</b> ialah sistem pertukaran: tanah ditukar dengan kesetiaan dan khidmat ketenteraan.</p>
      <table class="data">
        <tr><th>pangkat</th><th>peranan</th></tr>
        ${M.RANKS.map(R => `<tr><td>${R.eu}</td><td>${R.euWhat}</td></tr>`).join('')}
      </table>
      <p>Tuan yang memberikan tanah dipanggil <b>tuan</b>; orang yang menerimanya ialah <b>vasal</b>nya, dan tanah itu ialah <b>fief</b>. Vasal bersumpah setia dan berjanji berperang untuk tuannya. Dalam rajah, ${red('fiefs')} turun ke bawah piramid dan ${blue('service')} kembali ke atas.</p>
      <p>Kesatria dilatih sejak kecil untuk berperang di atas kuda, dan diharapkan mengikut kod kehormatan yang dipanggil <b>chivalry</b>: berani dan setia, serta melindungi Gereja dan golongan yang lemah.</p>`,
    cam: { target: [ST.feudal - 1.4, 2.2, 0], az: 0, el: 12, dist: 30 }, lit: 'fiefs', look: { plague: 0, jp: 0 }, scene: 'feudal',
    fig: "Fief ke bawah, khidmat ke atas",
  },
  {
    kicker: '11.3', title: "Manor dan Gereja", sub: "kehidupan harian pada Zaman Pertengahan",
    body: `
      <p class="lede">Kebanyakan orang di Eropah zaman pertengahan ialah petani yang tinggal di sebuah <b>manor</b>: estet seorang tuan, dengan rumahnya, sebuah kampung, ladang, sebuah kincir dan sebuah gereja.</p>
      <ul class="rules">
        <li>Ramai petani ialah <b>hamba tanah</b>. Mereka bukan hamba abdi, tetapi mereka tidak boleh meninggalkan manor tanpa kebenaran tuan, dan mereka mengusahakan ladang tuan di samping ladang mereka sendiri.</li>
        <li>Dalam <b>sistem tiga ladang</b>, satu ladang ditanam pada musim luruh, satu pada musim bunga, dan satu lagi dibiarkan rehat. Ladang-ladang itu bergilir setiap tahun, seperti dalam rajah, supaya tanah kekal subur.</li>
        <li>Manor membuat hampir semua yang diperlukannya. Perdagangan dan wang hanya sedikit.</li>
      </ul>
      <p><b>Gereja Katolik Rom</b> berada di tengah-tengah kehidupan. Pope di Rom mengetuainya, dan paderi membaptis, mengahwinkan dan mengebumikan orang. Setiap orang berhutang kepada Gereja satu <b>persepuluhan</b>, satu persepuluh (${pct(M.TITHE)}) daripada hasil mereka. Sami dan biarawati di biara berdoa, menjaga orang sakit dan menyalin buku dengan tangan.</p>`,
    cam: { target: [ST.manor - 0.5, 0, 0], az: 0, el: 42, dist: 34 }, lit: 'church', look: { plague: 0, jp: 0 }, scene: 'manor',
    fig: "Sebuah manor dan tiga ladangnya",
  },
  {
    kicker: '11.4', title: "Perang Salib", sub: "perang untuk Tanah Suci",
    body: `
      <p class="lede">Baitulmaqdis ialah kota suci bagi orang Yahudi, Kristian dan Islam. Pada tahun 1000-an, orang Turki Seljuk, yang beragama Islam, menawan sebahagian besar Asia Barat Daya dan mengancam Empayar Byzantium.</p>
      <p>Maharaja Byzantium meminta bantuan pope. Pada ${M.CRUSADE.called}, di Clermont di Perancis, Pope Urban II menyeru orang Kristian merampas semula Tanah Suci. Beribu-ribu orang menyahut. <b>Perang Salib Pertama</b> ini mara ke Constantinople, melalui Anatolia dan Antioch, dan menawan Baitulmaqdis pada ${M.CRUSADE.jerusalem}, membunuh ramai penduduknya.</p>
      <p>Tentera salib menubuhkan ${red("Negeri tentera salib")} kecil di sepanjang pantai. Perang salib kemudian kebanyakannya gagal: pemimpin Islam, Saladin, merampas semula Baitulmaqdis pada ${M.CRUSADE.saladin}.</p>
      <p>Perang Salib meninggalkan rasa curiga yang berpanjangan antara orang Kristian dengan orang Islam, serta serangan ke atas masyarakat Yahudi di Eropah. Ia juga meningkatkan perdagangan: orang Eropah pulang dengan menginginkan rempah, gula dan sutera dari Timur, dan bandar pelabuhan Itali menjadi kaya kerana membawanya.</p>`,
    cam: { target: camAt('cru', 20, 39), az: 0, el: 62, dist: 62 }, lit: 'crusade', look: { plague: 0, jp: 0 }, scene: 'cru',
    fig: "Dari Clermont ke Baitulmaqdis, 1095–1099",
  },
  {
    kicker: '11.5', title: "Magna Carta dan Wabak Hitam", sub: "had kuasa raja; wabak yang mengubah Eropah",
    body: `
      <p class="lede">Pada ${M.MAGNA}, bangsawan Inggeris memaksa Raja John menerima <b>Magna Carta</b> (“Piagam Agung”). Piagam itu menyatakan bahawa raja juga mesti mematuhi undang-undang: dia tidak boleh mengambil harta atau menaikkan cukai tertentu tanpa persetujuan majlis, dan orang merdeka tidak boleh dipenjarakan tanpa perbicaraan yang sah.</p>
      <p>Kemudian pada tahun 1200-an, raja Inggeris mula memanggil bangsawan dan pemimpin bandar ke mesyuarat yang menjadi <b>Parlimen</b>. Ini ialah langkah awal ke arah kerajaan yang terhad.</p>
      <p>Kemudian bencana melanda. <b>Wabak Hitam</b>, wabak yang disebarkan oleh kutu pada tikus dan dari orang ke orang, tiba di Sicily pada 1347 melalui kapal dari Laut Hitam. Menjelang 1351 ia telah melanda seluruh Eropah, seperti dalam rajah, membunuh mungkin sepertiga hingga separuh daripada semua orang Eropah.</p>
      <p>Dengan begitu ramai yang mati, pekerja menjadi terlalu sedikit. Petani yang terselamat boleh menuntut upah yang lebih baik atau berpindah ke bandar, dan sistem hamba tanah melemah. Ramai orang hilang kepercayaan terhadap Gereja yang tidak dapat menghentikan wabak itu.</p>`,
    cam: { target: camAt('eu', 12, 48), az: 0, el: 62, dist: 58 }, lit: 'plague', look: { plague: 1, jp: 0 }, scene: 'plague',
    fig: "Wabak Hitam, 1347–1351",
  },
  {
    kicker: '11.6', title: "Jepun Awal", sub: "kepulauan yang meminjam dan menyesuaikan",
    body: `
      <p class="lede">Jepun ialah rangkaian pulau di luar pantai Korea dan China. Kira-kira ${pct(M.JAPAN.mountains)} daripadanya ialah pergunungan, maka orang tinggal di dataran sempit dan di sepanjang pantai, dan laut melindungi serta memberi mereka makanan.</p>
      <ul class="rules">
        <li>Agama tertua Jepun, <b>Shinto</b>, menghormati <b>kami</b>, roh dalam alam semula jadi, seperti gunung, pokok dan sungai, dan dalam nenek moyang.</li>
        <li>Pada pertengahan tahun 500-an, <b>agama Buddha</b> tiba dari Korea. Ramai orang Jepun mengamalkannya bersama Shinto.</li>
        <li><b>Putera Shotoku</b> (${M.JAPAN.shotoku[0]}–${M.JAPAN.shotoku[1]}) menghantar sarjana ke China. Menurut tradisi, dia menulis Perlembagaan Tujuh Belas Perkara pada ${M.JAPAN.constitution}, peraturan untuk pegawai yang dibina atas idea Buddha dan Konfusianisme.</li>
        <li>Jepun menerima tulisan Cina dan membina ibu negaranya mengikut pelan ibu negara China.</li>
      </ul>
      <p>Mulai ${M.JAPAN.heian}, dalam <b>zaman Heian</b>, istana maharaja di Heian-kyo (kini Kyoto) menghargai puisi, pakaian yang indah dan adab. Seorang wanita istana, <b>Murasaki Shikibu</b>, menulis <i>The Tale of Genji</i> pada awal tahun 1000-an, yang sering dipanggil novel pertama di dunia.</p>`,
    cam: { target: camAt('japan', 134, 37.5), az: 0, el: 62, dist: 44 }, lit: 'buddhism', look: { plague: 0, jp: 0 }, scene: 'japan',
    fig: "Jepun dan jalan dari Korea",
  },
  {
    kicker: '11.7', title: "Shogun dan samurai", sub: "Jepun feudal, dan perbandingannya",
    body: `
      <p class="lede">Sementara istana menikmati puisinya, bangsawan di luar bandar membina tentera persendirian. Pada ${M.JAPAN.kamakura}, selepas perang saudara, <b>Minamoto Yoritomo</b> menubuhkan kerajaan tentera di Kamakura. Pada ${M.JAPAN.shogun} maharaja melantiknya sebagai <b>shogun</b>, jeneral tertinggi. Maharaja masih bertakhta, tetapi sepanjang kebanyakan tujuh abad berikutnya shogun yang memerintah.</p>
      <p>Pahlawan Jepun ialah <b>samurai</b>. Mereka berkhidmat kepada seorang tuan dan hidup mengikut kod yang kemudian dipanggil <b>bushido</b>, “jalan pahlawan”: setia kepada tuan, berani, dan menjunjung kehormatan melebihi nyawa. Pada ${M.JAPAN.mongols[0]} dan ${M.JAPAN.mongols[1]}, samurai dan ribut besar menggagalkan serangan Mongol.</p>
      <table class="data">
        <tr><th>Eropah</th><th>Jepun</th></tr>
        ${M.RANKS.map(R => `<tr><td>${R.eu}</td><td>${R.jp}</td></tr>`).join('')}
      </table>
      <p>Kedua-dua sistem menukar tanah dengan kesetiaan dan khidmat, dan kedua-duanya mempunyai golongan pahlawan dengan kod kehormatan. Tetapi maharaja Jepun dianggap suci walaupun tanpa kuasa, dan agama Buddha serta Shinto di Jepun tidak mempunyai seorang pemimpin tunggal seperti pope.</p>`,
    cam: { target: [ST.feudal - 1.4, 2.2, 0], az: 0, el: 12, dist: 30 }, lit: 'knights', look: { plague: 0, jp: 1 }, scene: 'feudal',
    fig: "Jepun feudal",
  },
];

export const PLATES = {
  euland: { text: "Eropah, dari Ireland hingga dataran Rusia.", facts: () => [] },
  empire: { text: "Empayar Charlemagne, merebak dari ibu negaranya di Aachen.", facts: s => { const e = M.empEvent(s.c); return [['year', `${Math.round(M.empYear(s.c))} CE`], ['latest', e ? e[1] : "orang Frank sebelum Charlemagne"]]; } },
  verdun: { text: "Perjanjian Verdun membahagikan empayar kepada tiga orang cucu Charlemagne.", facts: () => M.VERDUN.map(([n, who]) => [n, who]) },
  plague: { text: "Wabak Hitam, sampai ke setiap tempat secara berturut-turut. Tarikhnya bersifat skema.", facts: s => [['year', `${Math.floor(M.plagueYear(s.c))}`], ['deaths', "mungkin sepertiga hingga separuh penduduk Eropah"]] },
  magna: { text: "England, tempat Raja John menerima Magna Carta di Runnymede.", facts: () => [['sealed', `${M.MAGNA}`]] },
  king: { text: "Di puncak: raja di Eropah; di Jepun, maharaja bertakhta dan shogun memerintah.", facts: () => [["Eropah", M.RANKS[0].euWhat], ['Japan', M.RANKS[0].jpWhat]] },
  lords: { text: "Tuan di Eropah, daimyo di Jepun: tuan tanah besar.", facts: () => [["Eropah", M.RANKS[1].euWhat], ['Japan', M.RANKS[1].jpWhat]] },
  knights: { text: "Kesatria di Eropah, samurai di Jepun: pahlawan yang bersumpah setia kepada tuan.", facts: () => [["Eropah", M.RANKS[2].euWhat], ['Japan', M.RANKS[2].jpWhat]] },
  peasants: { text: "Kebanyakan orang: petani yang mengusahakan tanah.", facts: () => [["Eropah", M.RANKS[3].euWhat], ['Japan', M.RANKS[3].jpWhat]] },
  fiefs: { text: "Fief: tanah yang diberikan oleh tuan kepada vasal.", facts: s => [['now', M.feudStep(s.c)]] },
  service: { text: "Apa yang vasal berhutang kembali: kesetiaan, tentera, kerja dan hasil tanaman.", facts: s => [['now', M.feudStep(s.c)]] },
  crops: { text: "Tiga ladang: tanaman musim luruh, tanaman musim bunga dan tanah rehat, bergilir setiap tahun.", facts: s => [0, 1, 2].map(f => [`field ${f + 1}`, M.FIELDS[M.fieldRole(f, M.manorYear(s.c))]]) },
  lordhouse: { text: "Rumah manor, kediaman tuan.", facts: () => [] },
  village: { text: "Pondok hamba tanah.", facts: () => [] },
  church: { text: "Gereja paroki, yang setiap keluarga berhutang persepuluhan kepadanya.", facts: () => [['tithe', `satu persepuluh (${pct(M.TITHE)}) daripada hasil tuaian`]] },
  mill: { text: "Kincir tuan. Hamba tanah membayarnya, dengan bijirin, untuk mengisar bijirin mereka.", facts: () => [] },
  serfs: { text: "Hamba tanah: terikat pada manor, mengusahakan ladang tuan dan ladang sendiri.", facts: () => [] },
  cruland: { text: "Eropah dan Asia Barat Daya, dari Perancis ke Tanah Suci.", facts: () => [] },
  crusade: { text: "Jalan Perang Salib Pertama.", facts: s => [['year', `${Math.floor(M.crusYear(s.c))}`]] },
  states: { text: "Negeri tentera salib di sepanjang pantai timur Laut Mediterranean.", facts: () => [["Baitulmaqdis ditawan", `${M.CRUSADE.jerusalem}`], ["dirampas semula oleh Saladin", `${M.CRUSADE.saladin}`]] },
  byzantium: { text: "Empayar Byzantium, Empayar Rom timur, memerintah dari Constantinople.", facts: () => [] },
  crucities: { text: "Tempat-tempat di jalan tentera salib.", facts: () => [] },
  jpland: { text: "Jepun, Korea dan pinggir China.", facts: () => [] },
  japan: { text: "Jepun: empat pulau utama dan beribu-ribu pulau kecil.", facts: () => [['mountains', `kira-kira ${pct(M.JAPAN.mountains)} daripada tanahnya`]] },
  korea: { text: "Korea, jambatan antara China dengan Jepun.", facts: () => [] },
  buddhism: { text: "Penyeberangan agama Buddha dari kerajaan Paekche di Korea.", facts: () => [['arrived', 'mid-500s']] },
  capitals: { text: "Ibu negara Jepun: Nara, kemudian Heian-kyo (Kyoto), kemudian Kamakura milik shogun.", facts: s => { const e = M.jpEvent(s.c); return [['year', `${Math.round(M.jpYear(s.c))} CE`], ['latest', e ? e[1] : '']]; } },
};

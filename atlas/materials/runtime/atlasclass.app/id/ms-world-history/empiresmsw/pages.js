// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const ev = (es, y) => { let e = null; for (const x of es) if (x[0] <= y) e = x; return e; };

export const PAGES = [
  {
    kicker: "Bab 9", title: "Islam, Afrika, dan Amerika", sub: "sekitar 600–1500 M",
    body: `
      <p class="lede">Ketika kekaisaran barat Roma hancur berkeping-keping, peradaban besar bangkit di tempat lain: agama dan kekaisaran baru di Asia Barat Daya, kekaisaran dagang di Afrika Barat, dan kota-kota batu di benua Amerika.</p>
      <p>Pada ${M.MUHAMMAD.hijra} M, seorang pedagang bernama Muhammad meninggalkan Mekah menuju Madinah bersama pengikutnya. Dalam sekitar satu abad, wilayah dari Spanyol sampai India berada di bawah kekuasaan Muslim, dan agama yang ia ajarkan, <b>Islam</b>, menyebar di sana. Di Afrika Barat, raja-raja <b>Ghana</b> dan <b>Mali</b> menjadi kaya dari emas yang dibawa melintasi Sahara. Di benua Amerika, bangsa <b>Maya</b>, <b>Aztek</b>, dan <b>Inka</b> membangun kota, jalan, dan kalender tanpa kontak sama sekali dengan Afrika, Asia, atau Eropa.</p>
      <p>Gambar menunjukkan wilayah yang berada di bawah kekuasaan Muslim seiring berjalannya tahun, dalam ${red('red')}, dari Arab pada ${M.MUHAMMAD.died} sampai Spanyol dan Asia Tengah pada ${M.SPREAD[2].y}.</p>`,
    cam: { target: camAt('islam', 30, 28), az: 0, el: 62, dist: 84 }, lit: 'rule', look: { mali: 0 }, scene: 'islam',
    fig: "Kekuasaan Muslim menyebar dari Arab",
  },
  {
    kicker: '9.1', title: "Bangkitnya Islam", sub: "Muhammad dan Lima Rukun Islam",
    body: `
      <p class="lede">Muhammad lahir di Mekah, kota dagang di Arab, sekitar ${M.MUHAMMAD.born} M. Kaum Muslim percaya bahwa sejak sekitar ${M.MUHAMMAD.first}, Allah mengirimkan pesan kepadanya melalui malaikat Jibril. Pesan-pesan ini kemudian ditulis sebagai <b>Al-Qur’an</b>, kitab suci Islam.</p>
      <p>Muhammad mengajarkan bahwa Tuhan itu satu (Allah, kata Arab untuk Tuhan). Banyak pemimpin Mekah, yang mendapat uang dari para peziarah ke banyak dewa kota itu, berbalik melawannya. Pada ${M.MUHAMMAD.hijra} ia dan para pengikutnya pindah ke Madinah. Perjalanan ini, <b>Hijrah</b>, menandai tahun 1 kalender Islam. Pada ${M.MUHAMMAD.mecca} Muhammad telah kembali ke Mekah, dan ketika ia wafat pada ${M.MUHAMMAD.died}, sebagian besar Arab telah memeluk Islam.</p>
      <p>Islam memiliki banyak nabi yang sama dengan agama Yahudi dan Kristen, di antaranya Ibrahim, Musa, dan Isa. Ajarannya diringkas dalam <b>Lima Rukun Islam</b>:</p>
      <table class="data">
        ${M.PILLARS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: camAt('islam', 40, 23), az: 0, el: 64, dist: 26 }, lit: 'hijra', look: { mali: 0 }, scene: 'islam',
    fig: "Mekah ke Madinah, 622",
  },
  {
    kicker: '9.2', title: "Kekhalifahan", sub: "kekaisaran dari banyak bangsa",
    body: `
      <p class="lede">Setelah Nabi Muhammad wafat, para pengikutnya memilih pemimpin yang disebut <b>khalifah</b> (“pengganti”). Pasukan Arab dengan cepat merebut Suriah, Irak, Mesir, dan Persia dari Kekaisaran Bizantium dan Persia yang sudah melemah.</p>
      <ul class="rules">
        <li>Perbedaan pendapat tentang siapa yang harus memimpin membagi umat Muslim menjadi <b>Sunni</b> dan <b>Syiah</b>, dua cabang utama Islam sampai sekarang.</li>
        <li>Para khalifah <b>Umayyah</b> memerintah dari Damaskus. Pada ${M.SPREAD[2].y}, kekaisaran mereka membentang dari Spanyol sampai Sungai Indus.</li>
        <li>Pada ${M.ABBASID.from} bani <b>Abbasiyah</b> berkuasa dan membangun ibu kota baru, <b>Baghdad</b>, pada ${M.ABBASID.baghdad}. Para cendekiawannya, di tempat seperti Rumah Kebijaksanaan (House of Wisdom), menerjemahkan buku-buku Yunani, Persia, dan India, lalu menambahkan pengetahuan baru.</li>
        <li>Matematikawan ${M.KHWARIZMI} menulis buku yang memberi kita kata <b>aljabar</b>, dan para cendekiawan Muslim menyebarkan angka-angka India yang kita sebut angka Arab.</li>
      </ul>
      <p>Sebagian besar rakyat taklukan boleh tetap memeluk agama mereka. Umat Kristen dan Yahudi, sebagai “ahli kitab”, membayar pajak khusus sebagai ganti tidak ikut berperang. Lama-kelamaan, banyak yang masuk Islam, dan bahasa Arab menjadi bahasa ilmu pengetahuan.</p>`,
    cam: { target: camAt('islam', 30, 28), az: 0, el: 62, dist: 84 }, lit: 'wisdom', look: { mali: 0 }, scene: 'islam',
    fig: "Dari Spanyol sampai Indus",
  },
  {
    kicker: '9.3', title: "Emas dan garam", sub: "perdagangan melintasi Sahara",
    body: `
      <p class="lede">Sahara adalah gurun panas terluas di dunia. Kafilah unta melintasinya untuk berdagang antara Afrika Utara dan Afrika Barat.</p>
      <p>Afrika Barat punya ${red('gold')}, tetapi hanya sedikit garam. Sahara punya ${blue('salt')}, yang dibutuhkan orang di selatan yang panas agar tetap sehat dan agar makanan tidak busuk. Para pedagang bertemu di tengah, dan emas pergi ke utara sementara garam pergi ke selatan, seperti pada gambar.</p>
      <p>Kerajaan <b>Ghana</b> (bukan negara Ghana masa kini) menjadi kaya karena memajaki perdagangan ini. Raja-rajanya menguasai perdagangan emas dan memungut pajak atas setiap muatan garam yang masuk. Penulis Arab menyebutnya “negeri emas”.</p>
      <p>Para pedagang juga membawa gagasan. Pedagang Muslim membawa Islam ke kota-kota dagang di Afrika Barat, dan banyak penguasa serta penduduk kota menjadi Muslim.</p>`,
    cam: { target: camAt('sahara', -2, 22), az: 0, el: 62, dist: 52 }, lit: 'caravan', look: { mali: 0 }, scene: 'sahara',
    fig: "Emas ke utara, garam ke selatan",
  },
  {
    kicker: '9.4', title: "Kekaisaran Mali", sub: "Sundiata dan Mansa Musa",
    body: `
      <p class="lede">Ketika Ghana melemah, sebuah kekaisaran baru bangkit di sepanjang Sungai Niger. Sekitar ${M.MALI.from}, seorang pemimpin bernama <b>Sundiata</b> mendirikan kekaisaran <b>Mali</b>. Kekaisaran itu menguasai ladang emas dan kota-kota dagang, dan menjadi lebih luas daripada Ghana.</p>
      <p>Penguasa Mali yang paling terkenal, <b>Mansa Musa</b>, adalah seorang Muslim. Pada ${M.MUSA.hajj} ia menunaikan ibadah haji ke Mekah bersama ribuan orang dan unta yang membawa emas. Ia membagikan begitu banyak emas di Kairo sampai nilai emas di sana turun selama bertahun-tahun. Pembuat peta di Eropa mulai menggambar Mali di peta mereka.</p>
      <p>Mansa Musa membawa pulang para cendekiawan dan arsitek. Di <b>Timbuktu</b> ia membangun sebuah masjid besar, selesai sekitar ${M.MUSA.mosque}, dan kota itu menjadi pusat ilmu Islam, dengan perpustakaan berisi buku-buku tulisan tangan.</p>
      <p>Pada gambar, ${red('red')} Mali menyebar dari wilayah intinya, lalu Mansa Musa berangkat ke Mekah.</p>`,
    cam: { target: camAt('sahara', 10, 21), az: 0, el: 62, dist: 70 }, lit: 'musa', look: { mali: 1 }, scene: 'mali',
    fig: "Mali dan perjalanan ke Mekah",
  },
  {
    kicker: '9.5', title: "Suku Maya", sub: "negara-kota di hutan hujan",
    body: `
      <p class="lede">Suku Maya tinggal di wilayah yang sekarang menjadi Meksiko selatan dan Guatemala. Kota-kota mereka mencapai puncaknya pada <b>periode Klasik</b>, sekitar ${M.MAYA.from} sampai ${M.MAYA.classicEnd} M.</p>
      <ul class="rules">
        <li>Suku Maya tidak pernah menjadi satu kekaisaran. Setiap negara-kota, seperti Tikal, punya rajanya sendiri, dan kota-kota sering berperang satu sama lain.</li>
        <li>Mereka membangun <b>piramida</b> batu dengan kuil di puncaknya, serta lapangan bola dan istana.</li>
        <li>Mereka menanam jagung, kacang, dan labu, membuka ladang di hutan, dan membuat ladang tinggi serta terasering.</li>
        <li>Para pendeta mereka mempelajari langit. Mereka membuat <b>kalender</b> yang akurat dan memakai lambang untuk <b>nol</b>.</li>
        <li>Mereka punya sistem tulisan lengkap berupa <b>glif</b>, diukir pada monumen batu dan dilukis dalam buku.</li>
      </ul>
      <p>Setelah sekitar ${M.MAYA.classicEnd}, orang-orang meninggalkan kota-kota besar di selatan, mungkin karena kekeringan, perang, dan lahan pertanian yang kurang. Kota-kota Maya di utara terus bertahan, dan jutaan orang Maya tinggal di wilayah itu sekarang.</p>`,
    cam: { target: camAt('am', -92, 17), az: 0, el: 62, dist: 34 }, lit: 'maya', look: { mali: 0 }, scene: 'am',
    fig: "Suku Maya",
  },
  {
    kicker: '9.6', title: "Suku Aztek", sub: "sebuah kota di tengah danau",
    body: `
      <p class="lede">Suku Mexica, yang kemudian disebut Aztek, datang ke Lembah Meksiko sebagai pengembara miskin. Sekitar ${M.AZTEC.founded} mereka mendirikan <b>Tenochtitlan</b> di sebuah pulau di Danau Texcoco.</p>
      <p>Mereka membuat lahan baru dengan membangun <b>chinampa</b>: petak-petak lumpur dari dasar danau, ditahan dengan pagar dan pohon, seperti pada gambar. Ladang-ladang ini sangat subur dan bisa dipanen beberapa kali setahun. Jalan tanggul menghubungkan pulau dengan tepi danau.</p>
      <p>Pada ${M.AZTEC.alliance} suku Mexica membentuk Aliansi Tiga Kota dengan dua kota lain dan mulai menaklukkan tetangga mereka. Bangsa-bangsa taklukan harus mengirim <b>upeti</b>: makanan, kain, bulu burung, emas, dan tawanan untuk dikorbankan kepada para dewa. Pada ${M.AZTEC.height}, Tenochtitlan menjadi salah satu kota terbesar di dunia.</p>
      <p>Pada tahun itu, orang Spanyol di bawah Hernán Cortés tiba. Dengan bantuan bangsa-bangsa yang membenci kekuasaan Aztek, dan penyakit seperti cacar, mereka merebut Tenochtitlan pada ${M.AZTEC.fall}.</p>`,
    cam: { target: [ST.city, 0, 0.6], az: 0, el: 44, dist: 30 }, lit: 'chinampas', look: { mali: 0 }, scene: 'city',
    fig: "Tenochtitlan dan chinampa-nya",
  },
  {
    kicker: '9.7', title: "Bangsa Inka", sub: "sebuah kekaisaran di Andes",
    body: `
      <p class="lede">Suku Inca bermula dari kerajaan kecil di sekitar <b>Cuzco</b>, tinggi di Pegunungan Andes. Mulai ${M.INCA.pachacuti}, penguasa <b>Pachacuti</b>, putranya, dan cucunya menaklukkan sebuah kekaisaran yang membentang sekitar 4,000 km di sepanjang pesisir barat Amerika Selatan.</p>
      <ul class="rules">
        <li>Jaringan ${red('roads')}, sepanjang sekitar ${M.INCA.roadKm.toLocaleString('en-US')} km seluruhnya, melintasi pegunungan dan gurun, dengan jembatan tali, gudang persediaan, dan pelari estafet yang membawa pesan.</li>
        <li>Suku Inca tidak punya tulisan. Para pejabat mencatat dengan <b>quipu</b>, tali berbuhul yang buhulnya sebagian besar melambangkan bilangan.</li>
        <li>Para petani memahat <b>terasering</b> di lereng gunung yang curam untuk menanam kentang dan jagung.</li>
        <li>Sebagai ganti pajak berupa uang, rakyat berutang kerja kepada negara, disebut <b>mit’a</b>: membangun jalan, menggarap tanah negara, atau bertugas di pasukan.</li>
      </ul>
      <p>Pada ${M.INCA.fall - 1}, orang Spanyol di bawah Francisco Pizarro tiba ketika terjadi perang saudara antara dua bersaudara yang sama-sama menuntut takhta. Pada ${M.INCA.fall} mereka telah menangkap dan membunuh penguasa Inca dan merebut Cuzco.</p>`,
    cam: { target: camAt('am', -86, 0), az: 0, el: 62, dist: 82 }, lit: 'road', look: { mali: 0 }, scene: 'am',
    fig: "Tiga peradaban di Benua Amerika",
  },
];

export const PLATES = {
  islamland: { text: "Asia Barat Daya, Afrika Utara, dan Eropa selatan, tempat kekhalifahan pertama berkuasa.", facts: () => [] },
  rule: { text: "Wilayah di bawah kekuasaan Muslim pada tahun yang ditunjukkan.", facts: s => { const e = M.islEvent(s.c); return [['year', `${Math.round(M.islYear(s.c))} CE`], ['latest', e ? e[1] : "sebelum wahyu pertama Nabi Muhammad"]]; } },
  hijra: { text: "Hijrah: Nabi Muhammad dan para pengikutnya pindah dari Mekah ke Madinah. Peristiwa ini menjadi awal kalender Islam.", facts: () => [['year', `${M.MUHAMMAD.hijra} CE`]] },
  cities: { text: "Mekah dan Madinah, kota suci Islam; Damaskus dan Baghdad, ibu kota para khalifah; Córdoba di Spanyol Muslim.", facts: () => [["Baghdad didirikan", `${M.ABBASID.baghdad} CE`]] },
  wisdom: { text: "Buku-buku di Baghdad: para cendekiawan menerjemahkan karya sains Yunani, Persia, dan India, lalu menulis karya baru.", facts: () => [["Abbasiyah sejak", `${M.ABBASID.from} CE`]] },
  saharaland: { text: "Afrika Utara dan Afrika Barat, dengan Sahara di antaranya.", facts: () => [] },
  ghana: { text: "Ghana: kekaisaran yang menjadi kaya karena memajaki perdagangan emas dan garam.", facts: () => [['capital', "kemungkinan Koumbi Saleh"]] },
  mali: { text: "Mali: didirikan oleh Sundiata, menguasai ladang emas dan kota-kota dagang di Niger.", facts: s => [['year', `${Math.round(M.maliYear(s.c))} CE`]] },
  caravan: { text: "Jalur kafilah melintasi Sahara, dari Sijilmasa ke tambang garam Taghaza hingga Timbuktu.", facts: () => [] },
  gold: { text: "Emas dari tambang Afrika Barat, dibawa ke utara menuju Afrika Utara dan terus ke Eropa.", facts: () => [] },
  salt: { text: "Garam dari Taghaza, dibawa ke selatan, tempat garam langka dan dibutuhkan.", facts: () => [] },
  places: { text: "Kota-kota di ujung jalur kafilah.", facts: () => [] },
  musa: { text: "Perjalanan haji Mansa Musa ke Mekah, melalui Kairo.", facts: () => [['year', `${M.MUSA.hajj}`], ['reign', `sekitar ${M.MUSA.reign[0]}–${M.MUSA.reign[1]}`]] },
  amland: { text: "Mesoamerika dan Amerika Selatan.", facts: () => [] },
  maya: { text: "Negara-kota Maya.", facts: () => [["Periode Klasik", `c. ${M.MAYA.from}–${M.MAYA.classicEnd} M`]] },
  aztec: { text: "Kekaisaran Aztek, diperintah dari Tenochtitlan.", facts: () => [["Aliansi Tiga Serangkai", `${M.AZTEC.alliance}`], ['fell', `${M.AZTEC.fall}`]] },
  inca: { text: "Kekaisaran Inca, diperintah dari Cuzco.", facts: () => [["penaklukan dimulai", `${M.INCA.pachacuti}`], ['fell', `${M.INCA.fall}`]] },
  road: { text: "Jalan Inca di sepanjang Andes, tulang punggung jaringan yang jauh lebih besar.", facts: () => [["jalan seluruhnya", `sekitar ${M.INCA.roadKm.toLocaleString('en-US')} km`]] },
  amcities: { text: "Tiga ibu kota: Tikal, Tenochtitlan, dan Cuzco.", facts: s => { const e = ev(M.AM_EVENTS, M.amYear(s.c)); return [['year', `${Math.round(M.amYear(s.c))} CE`], ['latest', e ? e[1] : '']]; } },
  lake: { text: "Danau Texcoco, danau dangkal di sekeliling Tenochtitlan.", facts: () => [] },
  island: { text: "Tenochtitlan, terhubung ke tepi danau oleh jalan tanggul.", facts: () => [['founded', `about ${M.AZTEC.founded}`]] },
  templo: { text: "Kuil Agung di pusat kota: sebuah piramida dengan dua tempat suci di puncaknya.", facts: () => [] },
  chinampas: { text: "Chinampa: petak-petak lumpur subur yang dibangun menjorok ke danau, ditanami jagung, kacang, dan labu.", facts: s => [['now', M.cityStep(s.c)]] },
};

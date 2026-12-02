// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const ev = (es, y) => { let e = null; for (const x of es) if (x[0] <= y) e = x; return e; };

export const PAGES = [
  {
    kicker: "Bab 9", title: "Islam, Afrika dan benua Amerika", sub: "k. 600–1500 CE",
    body: `
      <p class="lede">Ketika empayar barat Rom berkecai, tamadun besar bangkit di tempat lain: agama dan empayar baharu di Asia Barat Daya, empayar perdagangan di Afrika Barat, dan bandar batu di Amerika.</p>
      <p>Pada ${M.MUHAMMAD.hijra} CE, seorang pedagang bernama Muhammad meninggalkan Mekah menuju Madinah bersama pengikutnya. Dalam masa kira-kira seabad, tanah dari Sepanyol hingga India berada di bawah pemerintahan Muslim, dan agama yang diajarnya, <b>Islam</b>, merebak melaluinya. Di Afrika Barat, raja-raja <b>Ghana</b> dan <b>Mali</b> menjadi kaya dengan emas yang dibawa merentasi Sahara. Di Amerika, <b>Maya</b>, <b>Aztec</b> dan <b>Inca</b> membina bandar, jalan dan kalendar tanpa sebarang hubungan dengan Afrika, Asia atau Eropah.</p>
      <p>Rajah menunjukkan tanah di bawah pemerintahan Muslim apabila tahun berlalu, dalam ${red('red')}, dari Semenanjung Tanah Arab pada ${M.MUHAMMAD.died} hingga Sepanyol dan Asia Tengah menjelang ${M.SPREAD[2].y}.</p>`,
    cam: { target: camAt('islam', 30, 28), az: 0, el: 62, dist: 84 }, lit: 'rule', look: { mali: 0 }, scene: 'islam',
    fig: "Pemerintahan Muslim merebak dari Semenanjung Tanah Arab",
  },
  {
    kicker: '9.1', title: "Kebangkitan Islam", sub: "Nabi Muhammad dan Lima Rukun Islam",
    body: `
      <p class="lede">Nabi Muhammad dilahirkan di Mekah, sebuah pekan perdagangan di Semenanjung Tanah Arab, kira-kira ${M.MUHAMMAD.born} CE. Umat Islam percaya bahawa dari kira-kira ${M.MUHAMMAD.first}, Allah menghantar wahyu kepadanya melalui malaikat Jibril. Wahyu ini kemudian ditulis sebagai <b>Al-Quran</b>, kitab suci Islam.</p>
      <p>Nabi Muhammad mengajar bahawa Tuhan itu satu (Allah, perkataan Arab untuk Tuhan). Ramai pemimpin Mekah, yang mendapat wang daripada para peziarah ke tempat banyak berhala di bandar itu, menentangnya. Pada ${M.MUHAMMAD.hijra}, beliau dan pengikutnya berpindah ke Madinah. Perjalanan ini, <b>Hijrah</b>, menandakan tahun 1 dalam kalendar Islam. Menjelang ${M.MUHAMMAD.mecca}, Nabi Muhammad telah kembali ke Mekah, dan apabila beliau wafat pada ${M.MUHAMMAD.died}, kebanyakan Semenanjung Tanah Arab telah menjadi Muslim.</p>
      <p>Islam berkongsi banyak nabi dengan agama Yahudi dan agama Kristian, antaranya Ibrahim, Musa dan Isa. Amalannya dirumuskan dalam <b>Lima Rukun Islam</b>:</p>
      <table class="data">
        ${M.PILLARS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: camAt('islam', 40, 23), az: 0, el: 64, dist: 26 }, lit: 'hijra', look: { mali: 0 }, scene: 'islam',
    fig: "Mekah ke Madinah, 622",
  },
  {
    kicker: '9.2', title: "Khilafah", sub: "empayar pelbagai bangsa",
    body: `
      <p class="lede">Selepas Nabi Muhammad wafat, para pengikutnya memilih pemimpin yang digelar <b>khalifah</b> (“pengganti”). Tentera Arab dengan cepat menawan Syria, Iraq, Mesir dan Parsi daripada empayar Byzantium dan Parsi yang sudah lemah.</p>
      <ul class="rules">
        <li>Perselisihan tentang siapa yang patut memimpin memecahkan umat Islam kepada <b>Sunni</b> dan <b>Syiah</b>, dua cabang utama Islam pada hari ini.</li>
        <li>Khalifah <b>Umayyah</b> memerintah dari Damsyik. Menjelang ${M.SPREAD[2].y}, empayar mereka terbentang dari Sepanyol hingga Sungai Indus.</li>
        <li>Pada ${M.ABBASID.from}, <b>Abbasiyah</b> mengambil alih kuasa dan membina ibu negara baharu, <b>Baghdad</b>, pada ${M.ABBASID.baghdad}. Para sarjananya, di tempat seperti Baitulhikmah, menterjemah buku Yunani, Parsi dan India serta menambah ilmu di dalamnya.</li>
        <li>Ahli matematik ${M.KHWARIZMI} menulis buku yang memberi kita perkataan <b>algebra</b>, dan para sarjana Islam menyebarkan angka India yang kita panggil angka Arab.</li>
      </ul>
      <p>Kebanyakan penduduk yang ditakluki dibenarkan mengekalkan agama mereka. Orang Kristian dan Yahudi, sebagai “ahli kitab”, membayar cukai khas dan tidak perlu berkhidmat dalam tentera. Lama-kelamaan, ramai yang memeluk Islam, dan bahasa Arab menjadi bahasa ilmu.</p>`,
    cam: { target: camAt('islam', 30, 28), az: 0, el: 62, dist: 84 }, lit: 'wisdom', look: { mali: 0 }, scene: 'islam',
    fig: "Dari Sepanyol hingga Indus",
  },
  {
    kicker: '9.3', title: "Emas dan garam", sub: "perdagangan merentasi Sahara",
    body: `
      <p class="lede">Sahara ialah padang pasir panas terbesar di dunia. Kafilah unta merentasinya untuk berdagang antara Afrika Utara dan Afrika Barat.</p>
      <p>Afrika Barat mempunyai ${red('gold')}, tetapi kurang garam. Sahara mempunyai ${blue('salt')}, yang diperlukan oleh orang di selatan yang panas untuk kekal sihat dan untuk mengelakkan makanan rosak. Para pedagang bertemu di tengah, dan emas dibawa ke utara manakala garam dibawa ke selatan, seperti dalam rajah.</p>
      <p>Kerajaan <b>Ghana</b> (bukan negara moden itu) menjadi kaya dengan mengenakan cukai ke atas perdagangan ini. Rajanya mengawal perdagangan emas dan mengenakan cukai ke atas setiap muatan garam yang masuk. Penulis Arab menggelarnya “tanah emas”.</p>
      <p>Para pedagang turut membawa idea. Saudagar Islam membawa Islam ke pekan perdagangan Afrika Barat, dan ramai pemerintah serta penduduk bandar menjadi Muslim.</p>`,
    cam: { target: camAt('sahara', -2, 22), az: 0, el: 62, dist: 52 }, lit: 'caravan', look: { mali: 0 }, scene: 'sahara',
    fig: "Emas ke utara, garam ke selatan",
  },
  {
    kicker: '9.4', title: "Empayar Mali", sub: "Sundiata dan Mansa Musa",
    body: `
      <p class="lede">Apabila Ghana merosot, sebuah empayar baharu muncul di sepanjang Sungai Niger. Kira-kira ${M.MALI.from}, seorang pemimpin bernama <b>Sundiata</b> menubuhkan empayar <b>Mali</b>. Empayar itu mengawal lombong emas dan pekan perdagangan, dan menjadi lebih besar daripada Ghana.</p>
      <p>Pemerintah Mali yang paling terkenal, <b>Mansa Musa</b>, seorang Muslim. Pada ${M.MUSA.hajj} dia menunaikan haji ke Mekah bersama beribu-ribu orang dan unta yang membawa emas. Dia memberikan begitu banyak emas di Kaherah sehingga nilainya di sana jatuh selama bertahun-tahun. Pembuat peta di Eropah mula melukis Mali pada peta mereka.</p>
      <p>Mansa Musa membawa pulang sarjana dan arkitek. Di <b>Timbuktu</b> dia membina sebuah masjid besar, siap kira-kira ${M.MUSA.mosque}, dan bandar itu menjadi pusat pengajian Islam, dengan perpustakaan yang menyimpan buku tulisan tangan.</p>
      <p>Dalam rajah, ${red('red')} Mali merebak dari tanah tumpuannya, kemudian Mansa Musa bertolak ke Mekah.</p>`,
    cam: { target: camAt('sahara', 10, 21), az: 0, el: 62, dist: 70 }, lit: 'musa', look: { mali: 1 }, scene: 'mali',
    fig: "Mali, dan jalan ke Mekah",
  },
  {
    kicker: '9.5', title: "Maya", sub: "negara kota di hutan hujan",
    body: `
      <p class="lede">Orang Maya tinggal di kawasan yang kini menjadi selatan Mexico dan Guatemala. Bandar mereka berada di kemuncak pada <b>zaman Klasik</b>, kira-kira ${M.MAYA.from} hingga ${M.MAYA.classicEnd} CE.</p>
      <ul class="rules">
        <li>Orang Maya tidak pernah menjadi satu empayar. Setiap negara kota, seperti Tikal, mempunyai rajanya sendiri, dan bandar-bandar sering berperang sesama sendiri.</li>
        <li>Mereka membina <b>piramid</b> batu dengan kuil di puncaknya, serta gelanggang bola dan istana.</li>
        <li>Mereka bertani jagung, kacang dan labu, membersihkan ladang di dalam hutan, dan membina ladang tinggi serta teres.</li>
        <li>Paderi mereka mengkaji langit. Mereka membuat <b>kalendar</b> yang tepat dan menggunakan simbol untuk <b>sifar</b>.</li>
        <li>Mereka mempunyai sistem tulisan lengkap yang terdiri daripada <b>glif</b>, diukir pada tugu batu dan dilukis dalam buku.</li>
      </ul>
      <p>Selepas kira-kira ${M.MAYA.classicEnd}, penduduk meninggalkan bandar besar di selatan, mungkin kerana kemarau, peperangan dan tanah pertanian yang terlalu sedikit. Bandar Maya di utara terus wujud, dan berjuta-juta orang Maya tinggal di rantau itu hari ini.</p>`,
    cam: { target: camAt('am', -92, 17), az: 0, el: 62, dist: 34 }, lit: 'maya', look: { mali: 0 }, scene: 'am',
    fig: "Maya",
  },
  {
    kicker: '9.6', title: "Aztec", sub: "sebuah bandar di tasik",
    body: `
      <p class="lede">Orang Mexica, yang kemudian digelar Aztec, datang ke Lembah Mexico sebagai pengembara miskin. Kira-kira ${M.AZTEC.founded} mereka mengasaskan <b>Tenochtitlan</b> di sebuah pulau di Tasik Texcoco.</p>
      <p>Mereka menambah tanah dengan membina <b>chinampa</b>: petak lumpur dari dasar tasik, ditahan oleh pagar dan pokok, seperti dalam rajah. Ladang ini sangat subur dan boleh dituai beberapa kali setahun. Jalan tambak menghubungkan pulau itu dengan tebing.</p>
      <p>Pada ${M.AZTEC.alliance}, orang Mexica membentuk Pakatan Tiga dengan dua bandar lain dan mula menakluki jiran mereka. Rakyat yang ditakluki perlu menghantar <b>ufti</b>: makanan, kain, bulu burung, emas dan tawanan untuk dikorbankan kepada dewa. Menjelang ${M.AZTEC.height}, Tenochtitlan menjadi salah satu bandar terbesar di dunia.</p>
      <p>Pada tahun itu, orang Sepanyol di bawah Hernán Cortés tiba. Dengan bantuan bangsa yang membenci pemerintahan Aztec, dan penyakit seperti cacar, mereka menawan Tenochtitlan pada ${M.AZTEC.fall}.</p>`,
    cam: { target: [ST.city, 0, 0.6], az: 0, el: 44, dist: 30 }, lit: 'chinampas', look: { mali: 0 }, scene: 'city',
    fig: "Tenochtitlan dan chinampanya",
  },
  {
    kicker: '9.7', title: "Orang Inca", sub: "sebuah empayar di Andes",
    body: `
      <p class="lede">Orang Inca bermula sebagai sebuah kerajaan kecil di sekitar <b>Cuzco</b>, tinggi di Banjaran Andes. Dari ${M.INCA.pachacuti}, pemerintah <b>Pachacuti</b>, anaknya dan cucunya menakluki sebuah empayar yang terbentang kira-kira 4,000 km di sepanjang barat Amerika Selatan.</p>
      <ul class="rules">
        <li>Rangkaian ${red('roads')}, kira-kira ${M.INCA.roadKm.toLocaleString('en-US')} km semuanya, merentasi gunung dan padang pasir, dengan jambatan tali, gudang simpanan dan pelari berganti yang membawa mesej.</li>
        <li>Orang Inca tidak mempunyai tulisan. Pegawai menyimpan rekod pada <b>quipu</b>, tali berbuhul yang buhulnya kebanyakannya mewakili nombor.</li>
        <li>Petani memotong <b>teres</b> pada lereng gunung yang curam untuk menanam ubi kentang dan jagung.</li>
        <li>Selain cukai wang, rakyat berhutang kerja kepada negara, yang dipanggil <b>mit’a</b>: membina jalan, mengusahakan tanah negara atau berkhidmat dalam tentera.</li>
      </ul>
      <p>Pada ${M.INCA.fall - 1}, orang Sepanyol di bawah Francisco Pizarro tiba semasa perang saudara antara dua beradik yang kedua-duanya menuntut takhta. Menjelang ${M.INCA.fall}, mereka telah menawan dan membunuh pemerintah Inca serta merampas Cuzco.</p>`,
    cam: { target: camAt('am', -86, 0), az: 0, el: 62, dist: 82 }, lit: 'road', look: { mali: 0 }, scene: 'am',
    fig: "Tiga tamadun Amerika",
  },
];

export const PLATES = {
  islamland: { text: "Asia Barat Daya, Afrika Utara dan Eropah selatan, tempat khalifah pertama memerintah.", facts: () => [] },
  rule: { text: "Tanah di bawah pemerintahan Islam pada tahun yang ditunjukkan.", facts: s => { const e = M.islEvent(s.c); return [['year', `${Math.round(M.islYear(s.c))} CE`], ['latest', e ? e[1] : "sebelum wahyu pertama Nabi Muhammad"]]; } },
  hijra: { text: "Hijrah: Nabi Muhammad dan pengikutnya berpindah dari Mekah ke Madinah. Ia memulakan kalendar Islam.", facts: () => [['year', `${M.MUHAMMAD.hijra} CE`]] },
  cities: { text: "Mekah dan Madinah, kota suci Islam; Damsyik dan Baghdad, ibu negara para khalifah; Córdoba di Sepanyol Islam.", facts: () => [["Baghdad diasaskan", `${M.ABBASID.baghdad} CE`]] },
  wisdom: { text: "Buku di Baghdad: para sarjana menterjemah karya sains Yunani, Parsi dan India serta menulis karya baharu.", facts: () => [["Abbasiyah dari", `${M.ABBASID.from} CE`]] },
  saharaland: { text: "Afrika Utara dan Afrika Barat, dengan Sahara di antaranya.", facts: () => [] },
  ghana: { text: "Ghana: sebuah empayar yang menjadi kaya dengan mengenakan cukai ke atas perdagangan emas dan garam.", facts: () => [['capital', "mungkin Koumbi Saleh"]] },
  mali: { text: "Mali: diasaskan oleh Sundiata, ia menguasai lombong emas dan pekan perdagangan di Niger.", facts: s => [['year', `${Math.round(M.maliYear(s.c))} CE`]] },
  caravan: { text: "Jalan kafilah merentasi Sahara, dari Sijilmasa ke lombong garam Taghaza hingga Timbuktu.", facts: () => [] },
  gold: { text: "Emas dari lombong Afrika Barat, dibawa ke utara ke Afrika Utara dan seterusnya ke Eropah.", facts: () => [] },
  salt: { text: "Garam dari Taghaza, dibawa ke selatan, tempat ia jarang ditemui dan diperlukan.", facts: () => [] },
  places: { text: "Pekan di hujung laluan kafilah.", facts: () => [] },
  musa: { text: "Haji Mansa Musa ke Mekah, melalui Kaherah.", facts: () => [['year', `${M.MUSA.hajj}`], ['reign', `c. ${M.MUSA.reign[0]}–${M.MUSA.reign[1]}`]] },
  amland: { text: "Mesoamerika dan Amerika Selatan.", facts: () => [] },
  maya: { text: "Negara kota Maya.", facts: () => [["Zaman Klasik", `k. ${M.MAYA.from}–${M.MAYA.classicEnd} TM`]] },
  aztec: { text: "Empayar Aztec, diperintah dari Tenochtitlan.", facts: () => [["Pakatan Tiga", `${M.AZTEC.alliance}`], ['fell', `${M.AZTEC.fall}`]] },
  inca: { text: "Empayar Inca, diperintah dari Cuzco.", facts: () => [["penaklukan bermula", `${M.INCA.pachacuti}`], ['fell', `${M.INCA.fall}`]] },
  road: { text: "Jalan Inca di sepanjang Andes, tulang belakang rangkaian yang jauh lebih besar.", facts: () => [["jalan semuanya", `kira-kira ${M.INCA.roadKm.toLocaleString('en-US')} km`]] },
  amcities: { text: "Tiga ibu negara: Tikal, Tenochtitlan dan Cuzco.", facts: s => { const e = ev(M.AM_EVENTS, M.amYear(s.c)); return [['year', `${Math.round(M.amYear(s.c))} CE`], ['latest', e ? e[1] : '']]; } },
  lake: { text: "Tasik Texcoco, tasik cetek di sekeliling Tenochtitlan.", facts: () => [] },
  island: { text: "Tenochtitlan, bersambung dengan tebing melalui jalan tambak.", facts: () => [['founded', `about ${M.AZTEC.founded}`]] },
  templo: { text: "Kuil Besar di tengah bandar: sebuah piramid dengan dua kuil kecil di puncaknya.", facts: () => [] },
  chinampas: { text: "Chinampa: petak lumpur subur yang dibina ke dalam tasik, ditanam jagung, kacang dan labu.", facts: s => [['now', M.cityStep(s.c)]] },
};

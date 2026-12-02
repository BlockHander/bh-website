// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; curves marked schematic or illustrative are said to be so.
import * as M from './model.js';
import { ST } from './world.js';

const P = M.PIAGET, PN = M.PRENATAL, L = M.LANG, S = M.SCHED;
const ages = p => p.to ? `${p.from}–${p.to}` : `${p.from} dan ke atas`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const walk = M.MOTOR.at(-1);

export const PAGES = [
  {
    kicker: "Bab 3", title: "Perkembangan dan pembelajaran", sub: "bagaimana manusia berubah sepanjang hayat, dan bagaimana pengalaman mengubah tingkah laku",
    body: `
      <p class="lede">Bayi yang baru lahir tidak dapat menegakkan kepalanya sendiri. Dua puluh tahun kemudian, orang yang sama berfikir tentang hipotesis, bekerja dan mengekalkan persahabatan. Bab ini bertanya bagaimana perkara itu berlaku, dan bagaimana pengalaman membentuk tingkah laku pada setiap peringkat umur.</p>
      <p>Rajah ini mengemukakan soalan tertua dalam bidang ini. Adakah seorang kanak-kanak berkembang seperti landaian yang naik, sedikit demi sedikit setiap hari (biru), atau seperti tangga yang naik, dengan bahagian rata dan lonjakan mendadak (merah)? Perhatikan kanak-kanak yang sama mendaki kedua-duanya.</p>
      <p>Separuh pertama bab ini mengikuti <b>perkembangan</b> sepanjang hayat: kaedah yang digunakan penyelidik, pertumbuhan fizikal dari pembentukan janin hingga usia tua, gender, pemikiran, bahasa serta kehidupan sosial dan emosi. Separuh kedua beralih kepada <b>pembelajaran</b>: pelaziman klasik, pelaziman operan, dan pembelajaran melalui pemerhatian dan pemikiran.</p>
      <p>Peperiksaan AP memberikan unit ini wajaran 15–25%. Jangkakan senario yang belum pernah anda lihat: namakan peringkat, gaya kelekatan, rangsangan terlazim atau jadual peneguhan yang ditunjukkannya, dan kenal pasti reka bentuk kajian serta kelemahannya.</p>`,
    cam: { target: [ST.stairs - 0.2, 0.6, 0], az: -8, el: 8, dist: 32 }, lit: 'stages', look: {}, scene: 'stairs',
    fig: "Landaian atau tangga?",
  },
  {
    kicker: '3.1', title: "Tema dalam psikologi perkembangan", sub: "baka dan didikan, keberterusan dan peringkat, kestabilan dan perubahan",
    body: `
      <p class="lede"><b>Psikologi perkembangan</b> mengkaji perubahan fizikal, kognitif dan sosial sepanjang hayat, dari pembentukan janin hingga kematian. Tiga perdebatan merentasinya.</p>
      <ul>
        <li><b>Baka dan didikan.</b> Berapa banyakkah gen (baka) dan pengalaman (didikan) menyumbang? Jawapan moden ialah kedua-duanya berinteraksi: gen menetapkan julat dan pengalaman bertindak dalam julat itu, malah pengalaman boleh mengubah cara gen diekspreskan (epigenetik).</li>
        <li><b>Keberterusan dan peringkat (ketakberterusan).</b> Adakah perkembangan proses yang beransur-ansur dan berterusan (landaian biru), atau urutan peringkat yang berbeza, setiap satunya berbeza secara kualitatif daripada yang sebelumnya (tangga merah)? Ahli teori peringkat seperti Piaget dan Erikson menyokong anak tangga; penyelidik yang menekankan pembelajaran dan pengalaman melihat pendakian yang lebih lancar.</li>
        <li><b>Kestabilan dan perubahan.</b> Adakah sifat kekal dari bayi hingga usia tua, atau adakah manusia berubah? Temperamen menunjukkan kestabilan yang nyata, manakala banyak aspek personaliti dan gaya sosial berubah, terutamanya pada zaman remaja dan awal dewasa.</li>
      </ul>
      <p>Dalam rajah, anak tangga ialah empat peringkat Piaget pada umur lazimnya: ${P.map(p => `${p.name.toLowerCase()} (${ages(p)})`).join(', ')}.</p>
      <p>Kebanyakan penyelidik mengambil pendirian pertengahan dalam ketiga-tiga perkara ini: perkembangan mempunyai anjakan seperti peringkat di atas asas yang berterusan, dibentuk daripada baka dan didikan bersama-sama, dengan bahagian yang stabil dan juga yang berubah.</p>`,
    cam: { target: [ST.stairs - 0.2, 0.4, 0], az: 10, el: 6, dist: 31 }, lit: 'ramp', look: {}, scene: 'stairs',
    fig: "Keberterusan dan peringkat",
  },
  {
    kicker: '3.1', title: "Kaedah: keratan rentas dan membujur", sub: "membandingkan umur pada satu masa, atau mengikuti satu kumpulan dari semasa ke semasa",
    body: `
      <p class="lede">Untuk mengetahui bagaimana manusia berubah mengikut umur, penyelidik boleh membandingkan orang pelbagai umur sekarang, atau mengikuti orang yang sama apabila mereka bertambah umur.</p>
      <ul>
        <li><b>Kajian keratan rentas</b> menguji orang pelbagai umur pada masa yang sama (merah: umur ${M.METH.ages.join(', ')}, semuanya pada ${M.METH.year}). Kajian ini cepat dan murah. Tetapi setiap kumpulan umur juga ialah <b>kohort kelahiran</b> yang berbeza, dibesarkan dalam zaman yang berbeza dengan persekolahan, pemakanan dan teknologi yang berbeza, jadi perbezaan antara umur mungkin <b>kesan kohort</b> dan bukan kesan penuaan.</li>
        <li><b>Kajian membujur</b> mengikuti satu kumpulan dari semasa ke semasa, menguji orang yang sama berulang kali (biru: satu kohort, lahir ${M.METH.born}, diuji pada ${M.METH.tests.join(', ')}). Kajian ini menunjukkan perubahan sebenar dalam diri individu. Tetapi ia mengambil masa bertahun-tahun, mahal, dan peserta berhenti di tengah jalan (<b>atrisi</b>); mereka yang kekal mungkin berbeza daripada mereka yang pergi.</li>
      </ul>
      <p>Kedua-dua reka bentuk boleh bercanggah. Kajian keratan rentas tentang kecerdasan pernah mencadangkan kemerosotan yang curam selepas awal dewasa; kajian membujur tentang kebolehan yang sama mendapati kemerosotan yang jauh lebih lewat dan lebih kecil, kerana kumpulan yang lebih tua dalam kajian keratan rentas itu menerima persekolahan yang lebih sedikit (halaman 3.4).</p>
      <p>Kedua-duanya biasanya <b>korelasi</b>: umur tidak boleh ditetapkan secara rawak, jadi tiada reka bentuk yang dengan sendirinya menunjukkan bahawa umur menyebabkan sesuatu perubahan.</p>`,
    cam: { target: [ST.methods - 0.6, 0.4, 0], az: -5, el: 5, dist: 31 }, lit: 'cross', look: {}, scene: 'methods',
    fig: "Satu tahun, atau satu kohort",
  },
  {
    kicker: '3.2', title: "Perkembangan pranatal dan bayi baru lahir", sub: "teratogen dan masa; refleks; jurang visual",
    body: `
      <p class="lede">Perkembangan bermula pada pembuahan, apabila sperma mensenyawakan ovum. Rajah menunjukkan ${M.TERM} minggu sehingga kelahiran (kira-kira 40 minggu dikira dari haid terakhir, seperti yang dikira oleh doktor). Apa yang sampai kepada anak yang sedang berkembang, dan bila, boleh membentuknya seumur hidup.</p>
      <p><b>Teratogen</b> ialah agen, seperti alkohol, nikotin, sesetengah ubat dan dadah, serta sesetengah virus, yang boleh sampai kepada anak yang sedang berkembang melalui <b>plasenta</b> dan menyebabkan kemudaratan. Penyakit ibu, mutasi genetik dan hormon juga boleh mengubah perjalanan perkembangan pranatal.</p>
      <p>Kerosakan bergantung pada dos dan <b>masa</b>. Setiap organ mempunyai tempoh kritikal, iaitu minggu-minggu ia terbentuk, dan kebanyakan organ utama terbentuk antara kira-kira minggu ke-${PN[1].from} dan ke-${PN[1].to} selepas pembuahan (merah): pendedahan pada waktu itu paling berkemungkinan menyebabkan kecacatan struktur yang besar. Pendedahan kemudian terutamanya menjejaskan pertumbuhan dan fungsi, khususnya otak, yang terus berkembang sepanjang kehamilan dan selepas kelahiran. Minum alkohol dengan banyak semasa mengandung boleh menyebabkan <b>sindrom alkohol janin</b>: kepala kecil, ciri muka yang tersendiri, dan masalah intelek serta tingkah laku yang berpanjangan.</p>
      <p>Bayi baru lahir datang dengan <b>refleks</b>, gerak balas automatik yang tidak dipelajari yang membantu mereka terus hidup:</p>
      <ul>
        <li><b>mencari (rooting)</b>: apabila pipi disentuh, bayi menoleh ke arah sentuhan itu dan membuka mulutnya;</li>
        <li><b>menyedut</b>: apa-apa yang diletakkan dalam mulut disedut;</li>
        <li><b>menggenggam</b>: jari-jari menutup di sekeliling objek yang ditekan ke tapak tangan;</li>
        <li><b>Moro (terkejut)</b>: apabila sokongan hilang tiba-tiba atau terdengar bunyi kuat, lengan terhulur ke luar kemudian ditarik masuk.</li>
      </ul>
      <p>Bayi baru lahir juga lebih suka wajah serta suara dan bau ibu mereka. Penyelidik mengetahui apa yang boleh dipersepsikan oleh bayi melalui <b>habituasi</b>: bayi semakin kurang memandang rangsangan yang berulang, kemudian memandang lebih lama pada rangsangan yang disedarinya baharu.</p>
      <p>Persepsi kedalaman muncul awal. Pada <b>jurang visual</b> Eleanor Gibson dan Richard Walk (1960), sebuah meja berpermukaan kaca dengan permukaan bercorak tepat di bawah satu sisi dan lekukan curam di bawah sisi yang lain, hampir semua bayi yang merangkak (berumur 6 hingga 14 bulan) enggan melintas ke atas ‘tebing’ itu, walaupun ibu mereka memanggil. Radas itu juga satu cara baharu untuk menguji bayi yang terlalu kecil untuk bercakap.</p>`,
    cam: { target: [ST.prenatal - 0.2, 0.6, 0], az: -6, el: 6, dist: 30 }, lit: 'periods', look: {}, scene: 'prenatal',
    fig: "Masa itu penting",
  },
  {
    kicker: '3.2', title: "Perkembangan motor dan kematangan", sub: "urutan yang sama, masa yang berbeza; tempoh sensitif",
    body: `
      <p class="lede">Bayi duduk sebelum berdiri dan berdiri sebelum berjalan. Urutan ini sebahagian besarnya ditetapkan oleh <b>kematangan</b>, proses pertumbuhan biologi yang berlaku mengikut jadual genetik; pengalaman terutamanya mempercepat atau melambatkannya.</p>
      <p>Rajah menunjukkan julat Pertubuhan Kesihatan Sedunia bagi enam pencapaian perkembangan pada kanak-kanak yang sihat dari enam negara (Brazil, Ghana, India, Norway, Oman dan Amerika Syarikat). Setiap bar bermula dari persentil ke-1 hingga persentil ke-99: berjalan sendiri, misalnya, dari ${walk.from} hingga ${walk.to} bulan.</p>
      ${tbl(['milestone', "tetingkap (bulan)"], M.MOTOR.map(m => [m.name, `${m.from}–${m.to}`]))}
      <p>Dua pengajaran. <b>Urutan</b> adalah hampir sama di mana-mana, tetapi <b>masa</b> sangat berbeza antara kanak-kanak yang normal: bayi yang berjalan pada usia ${Math.ceil(walk.from)} bulan dan bayi yang berjalan pada ${Math.floor(walk.to)} kedua-duanya lazim. Dan julat itu bertindih, jadi urutan ialah kecenderungan, bukan hukum: ada kanak-kanak yang langsung tidak merangkak dengan tangan dan lutut.</p>
      <p>Kemahiran yang bergantung pada pertumbuhan otak tidak boleh dipercepat banyak dengan latihan sebelum sistem saraf bersedia. Otak berkembang dengan membentuk sambungan dan dengan <b>memangkas</b> sambungan yang tidak digunakan.</p>
      <p><b>Tempoh kritikal</b> ialah masa awal dalam hidup apabila pengalaman tertentu mesti berlaku untuk perkembangan normal (istilah ini digunakan paling ketat untuk haiwan: dalam <b>pengesanan (imprinting)</b>, sesetengah burung yang baru menetas, seperti anak angsa, melekat pada objek bergerak pertama yang dilihatnya, halaman 3.6). <b>Tempoh peka</b> ialah masa apabila perkembangan amat responsif terhadap pengalaman, tetapi tidak tertutup selepas itu, seperti dalam pembelajaran bahasa (halaman 3.5).</p>`,
    cam: { target: [ST.motor - 0.8, 0.4, 0], az: -4, el: 5, dist: 31 }, lit: 'passed', look: {}, scene: 'motor',
    fig: "Urutan sama, masa berbeza",
  },
  {
    kicker: '3.2', title: "Remaja dan dewasa", sub: "akil baligh, otak remaja, dan penuaan",
    body: `
      <p class="lede"><b>Remaja</b> bermula dari akil baligh hingga kebebasan. <b>Akil baligh</b> ialah tempoh kematangan seksual, didorong oleh lonjakan hormon.</p>
      <ul>
        <li>Akil baligh membawa <b>lonjakan pertumbuhan remaja</b>, pertambahan tinggi dan berat yang pantas, bermula kira-kira dua tahun lebih awal pada budak perempuan (sekitar 11) berbanding budak lelaki (sekitar 13).</li>
        <li><b>Ciri seks primer</b> ialah organ pembiakan dan alat kelamin luar, yang berkembang dengan ketara.</li>
        <li><b>Ciri seks sekunder</b> ialah ciri bukan pembiakan: payudara dan pinggul yang lebih lebar pada perempuan, janggut dan misai serta suara yang lebih dalam pada lelaki, rambut kemaluan dan ketiak pada kedua-duanya.</li>
        <li>Penanda pentingnya ialah <b>menarke</b>, haid pertama, dan <b>spermarke</b>, ejakulasi pertama. Kematangan awal atau lewat boleh penting secara sosial: tidak seiring dengan rakan sebaya membawa risiko kepada kedua-dua jantina.</li>
      </ul>
      <p>Otak remaja berkembang secara tidak sekata. <b>Sistem limbik</b>, yang mendorong emosi dan bertindak balas terhadap ganjaran, matang awal dalam zaman remaja. <b>Korteks prafrontal</b>, yang membekalkan pertimbangan, perancangan dan kawalan dorongan, terus berkembang hingga pertengahan 20-an apabila sambungannya dipangkas dan dimielinkan. Rajah (skematik, bukan diukur) menunjukkan jurang antara keduanya, satu sebab remaja mengambil lebih banyak risiko, terutamanya dalam kalangan rakan sebaya.</p>
      <p>Pada usia dewasa, keupayaan fizikal memuncak pada pertengahan 20-an, kemudian merosot perlahan-lahan: kekuatan otot, masa tindak balas, ketajaman deria (penglihatan, pendengaran, bau) dan output jantung. Sekitar umur 50 tahun wanita mencapai <b>menopaus</b>, berakhirnya haid; kesuburan lelaki merosot dengan lebih beransur-ansur. Bersenam memperlahankan banyak kemerosotan itu dan menyokong otak juga.</p>`,
    cam: { target: [ST.brain - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'pfc', look: {}, scene: 'brain',
    fig: "Pemecut sebelum brek",
  },
  {
    kicker: '3.3', title: "Gender dan orientasi seksual", sub: "seks, gender, peranan gender; apa yang ditunjukkan oleh penyelidikan tentang orientasi",
    body: `
      <p class="lede">Ahli psikologi membezakan <b>seks</b>, ciri-ciri yang dipengaruhi secara biologi yang menentukan seseorang sebagai lelaki, perempuan atau interseks, daripada <b>gender</b>, ciri-ciri yang dipengaruhi secara sosial yang digunakan manusia untuk mentakrifkan lelaki dan perempuan.</p>
      <ul>
        <li><b>Peranan gender</b> ialah jangkaan sesebuah budaya tentang bagaimana lelaki dan perempuan seharusnya bertindak. Peranan ini berbeza antara budaya dan berubah dari semasa ke semasa.</li>
        <li><b>Identiti gender</b> ialah perasaan seseorang tentang dirinya sebagai lelaki, perempuan, bukan kedua-duanya atau gabungan kedua-duanya. Identiti gender seorang <b>transgender</b> berbeza daripada seks yang ditetapkan semasa lahir.</li>
        <li><b>Penetapan jenis gender</b> ialah memperoleh peranan maskulin atau feminin yang tradisional. <b>Androgini</b> ialah menunjukkan ciri maskulin dan feminin tradisional sekali gus.</li>
      </ul>
      <p>Rajah menunjukkan tiga sumber yang membentuk identiti gender. <b>Biologi</b>: kromosom dan hormon, sebelum lahir dan semasa akil baligh. <b>Teori pembelajaran sosial</b>: kanak-kanak meniru model dan diberi ganjaran atau dihukum kerana tingkah laku mengikut jantina. <b>Teori skema gender</b>: kanak-kanak membina konsep (skema) mereka sendiri tentang apa yang dilakukan oleh lelaki dan perempuan, kemudian menyusun persepsi dan tingkah laku mereka berdasarkan konsep itu.</p>
      <p><b>Orientasi seksual</b> ialah tarikan seksual yang berpanjangan terhadap orang yang berjantina sama, berlainan jantina, atau kedua-duanya. Penyelidikan tidak menemui bukti bahawa ia disebabkan oleh gaya keibubapaan atau pengalaman zaman kanak-kanak, dan ia tidak mudah diubah melalui pilihan. Kajian kembar menunjukkan pengaruh genetik (kembar seiras lebih serupa dalam orientasi berbanding kembar tak seiras, walaupun jauh daripada serupa sepenuhnya), dan perbezaan dalam pendedahan hormon pranatal dikaitkan dengannya. Satu dapatan yang telah direplikasi ialah <b>kesan susunan kelahiran abang</b>: lelaki yang mempunyai lebih ramai abang lelaki agak lebih berkemungkinan menjadi gay.</p>`,
    cam: { target: [ST.gender, 2.6, 0], az: -8, el: 16, dist: 38 }, lit: 'identity', look: {}, scene: 'gender',
    fig: "Tiga sumber gender",
  },
  {
    kicker: '3.4', title: "Peringkat perkembangan kognitif Piaget", sub: "skema, asimilasi dan akomodasi, empat peringkat",
    body: `
      <p class="lede">Jean Piaget memerhati kanak-kanak menjawab soalan dengan salah, dan menyedari bahawa kanak-kanak yang sebaya membuat kesilapan yang sama. Beliau menyimpulkan bahawa kanak-kanak bukan orang dewasa kecil yang kurang pengetahuan: mereka berfikir dengan cara yang berbeza secara kualitatif.</p>
      <p>Kanak-kanak membina <b>skema</b>, rangka mental yang mengatur pengalaman (skema untuk ‘anjing’, untuk ‘menuang’). Pengalaman baharu dikendalikan dengan dua cara:</p>
      <ul>
        <li><b>Asimilasi</b>: mentafsir yang baharu berdasarkan skema sedia ada (anak kecil memanggil lembu ‘anjing’).</li>
        <li><b>Akomodasi</b>: mengubah skema untuk disesuaikan dengan maklumat baharu (belajar bahawa benda berkaki empat yang mengaum itu ialah sesuatu yang lain).</li>
      </ul>
      ${tbl(['stage', "umur (tahun)", 'hallmarks'], P.map(p => [p.name, ages(p), p.mark]))}
      <ul>
        <li><b>Sensorimotor</b>: bayi mengenali dunia melalui memandang, menyentuh dan memasukkan ke mulut. Menjelang kira-kira 8 bulan mereka mengembangkan <b>kekekalan objek</b>, kesedaran bahawa benda terus wujud apabila tidak kelihatan: mereka mencari di bawah selimut (langkah pertama dalam rajah). <b>Kebimbangan terhadap orang asing</b> muncul sekitar masa yang sama.</li>
        <li><b>Praoperasi</b>: kanak-kanak menggunakan perkataan dan imej untuk mewakili benda (<b>pemikiran simbolik</b>, <b>main olok-olok</b>) tetapi belum dapat melakukan operasi mental: mereka tidak mempunyai konservasi dan kebolehbalikan, bersifat <b>egosentrik</b>, dan menunjukkan <b>animisme</b>, kepercayaan bahawa objek hidup dan mempunyai perasaan (‘bulan mengikut saya’).</li>
        <li><b>Operasi konkrit</b>: kanak-kanak bernalar secara logik tentang peristiwa konkrit, memahami <b>konservasi</b> dan transformasi matematik mudah (jika 8 + 4 = 12, maka 12 − 4 = 8).</li>
        <li><b>Operasi formal</b>: remaja bernalar secara abstrak dan hipotetikal: ‘jika ini, maka itu’, malah tentang keadaan yang hanya dibayangkan. Piaget berpendapat bahawa tidak semua orang mencapai peringkat ini.</li>
      </ul>
      <p>Penyelidikan kemudian mendapati bahawa kanak-kanak mencapai sesetengah keupayaan lebih awal daripada yang disangka Piaget, dan bahawa perkembangan lebih berterusan daripada yang dicadangkan oleh peringkat-peringkatnya. Urutannya, dan pandangannya tentang kanak-kanak sebagai pembina kefahaman yang aktif, masih kekal.</p>`,
    cam: { target: [ST.piaget, 2.6, 0], az: -10, el: 12, dist: 38 }, lit: 'climber', look: {}, scene: 'piaget',
    fig: "Empat peringkat mengikut urutan",
  },
  {
    kicker: '3.4', title: "Konservasi dan egosentrisme", sub: "minda praoperasi, dan teori minda",
    body: `
      <p class="lede"><b>Konservasi</b> ialah prinsip bahawa kuantiti kekal sama walaupun bentuk berubah. Kanak-kanak praoperasi tidak memilikinya.</p>
      <p>Dalam tugasan Piaget yang paling terkenal (rajah), seorang kanak-kanak bersetuju bahawa dua gelas pendek yang lebar mengandungi jumlah air yang sama. Air dalam satu gelas dituang ke dalam gelas tinggi yang sempit, dan air itu menjadi ${M.CONS_RATIO} kali lebih tinggi. Apabila ditanya yang mana lebih banyak, kanak-kanak praoperasi (kira-kira 2–7) menunjuk gelas tinggi: kanak-kanak itu memberi tumpuan pada satu ciri, iaitu ketinggian, dan tidak dapat membalikkan penuangan itu dalam fikiran. Kanak-kanak operasi konkrit berkata jumlahnya sama: ‘awak cuma menuangnya.’ Perkara yang sama berlaku bagi bilangan (sebaris duit syiling yang direnggangkan), jisim (segumpal tanah liat yang digolek menjadi bentuk sosej) dan panjang.</p>
      <p><b>Egosentrisme</b>: kanak-kanak praoperasi sukar mengambil sudut pandangan orang lain. Dalam tugasan tiga gunung Piaget, kanak-kanak yang ditanya apa yang dilihat oleh sebuah patung dari seberang model gunung menerangkan pandangan mereka sendiri. Kanak-kanak yang menutup matanya dan berkata ‘awak tak nampak saya’ egosentrik dengan cara yang sama.</p>
      <p><b>Teori minda</b> ialah kefahaman bahawa orang lain mempunyai fikiran, kepercayaan dan perasaan mereka sendiri, yang mungkin berbeza daripada milik kita dan daripada realiti. Ia berkembang pada tahun prasekolah. Dalam <b>tugasan kepercayaan palsu</b>, seorang kanak-kanak melihat mainan dialihkan semasa anak patung boneka berada di luar bilik. Apabila ditanya di mana boneka itu akan mencari, kebanyakan kanak-kanak berumur 3 tahun berkata ‘di tempat mainan itu sekarang’; menjelang kira-kira 4 atau 5 tahun, kebanyakan kanak-kanak berkata ‘di tempat boneka itu meninggalkannya’. Kesukaran dalam teori minda ialah satu ciri yang dikaitkan dengan gangguan spektrum autisme.</p>`,
    cam: { target: [ST.conserve - 0.4, 2.6, 0], az: -6, el: 10, dist: 32 }, lit: 'water', look: {}, scene: 'conserve',
    fig: "Air yang sama, gelas lebih tinggi",
  },
  {
    kicker: '3.4', title: "Vygotsky dan kanak-kanak sosial", sub: "zon perkembangan proksimal dan perancah",
    body: `
      <p class="lede">Jika Piaget melihat kanak-kanak menemui dunia seorang diri, Lev Vygotsky menekankan bahawa pemikiran berkembang melalui interaksi sosial dengan ibu bapa, guru dan rakan sebaya yang lebih mahir, dan melalui bahasa.</p>
      <ul>
        <li><b>Zon perkembangan proksimal</b> (ZPD) ialah jurang antara apa yang boleh dilakukan oleh kanak-kanak seorang diri (biru, dalam rajah) dengan apa yang boleh dilakukannya dengan bimbingan (merah). Di luarnya ialah apa yang masih di luar jangkauan, walaupun dengan bantuan.</li>
        <li><b>Perancah</b> ialah sokongan yang diberikan oleh orang yang lebih mahir dalam zon itu: petunjuk, demonstrasi, memecahkan tugasan kepada langkah-langkah. Apabila kecekapan kanak-kanak bertambah, sokongan itu ditarik balik. Dalam rajah, apa yang boleh dilakukan oleh kanak-kanak seorang diri berkembang ke luar, dan zon itu bergerak ke luar bersamanya.</li>
        <li>Bahasa adalah pusat: kanak-kanak mula-mula menggunakan perkataan untuk membimbing orang lain, kemudian bercakap sendiri semasa melakukan tugasan (pertuturan peribadi), dan akhirnya berfikir dalam pertuturan dalaman.</li>
      </ul>
      <p>Dalam bilik darjah: ajar sedikit di luar apa yang boleh dilakukan oleh murid seorang diri. Tugasan yang sudah boleh dilakukan oleh murid mengajar sedikit sahaja; tugasan yang jauh di luar jangkauan, walaupun dengan bantuan, tidak mengajar apa-apa.</p>
      <p>Pandangan Vygotsky bersifat <b>sosiobudaya</b>: apa yang kanak-kanak pelajari, dan bagaimana, bergantung pada alat dan amalan budaya mereka.</p>`,
    cam: { target: [ST.zpd, 0.4, 0], az: -10, el: 38, dist: 30 }, lit: 'zone', look: {}, scene: 'zpd',
    fig: "Seorang diri, dengan bantuan, belum lagi",
  },
  {
    kicker: '3.4', title: "Pemikiran pada usia dewasa", sub: "kecerdasan cecair dan terkristal; memori; gangguan neurokognitif",
    body: `
      <p class="lede">Perubahan kognitif tidak berhenti pada zaman remaja, dan ia bukan sekadar kemerosotan.</p>
      <ul>
        <li><b>Kecerdasan cair</b>, keupayaan bernalar dengan pantas dan abstrak, terutamanya pada masalah baharu, merosot secara beransur-ansur dari awal dewasa, dan lebih cepat pada usia lanjut (merah, skematik).</li>
        <li><b>Kecerdasan terhablur</b>, pengetahuan terkumpul dan kemahiran verbal seperti kosa kata, kekal stabil atau meningkat hingga dewasa lewat (biru, skematik).</li>
      </ul>
      <p>Reka bentuk kajian penting di sini (halaman 3.1). Kajian keratan rentas membandingkan orang tua dan muda daripada kohort yang berbeza, dan kohort yang lebih tua kurang bersekolah; ia membesar-besarkan kemerosotan. Kajian membujur, yang mengikuti orang yang sama, mendapati kecerdasan agak stabil sehingga lewat dalam hidup. Ia mempunyai biasnya sendiri: mereka yang masih ada untuk diuji semula cenderung lebih sihat dan lebih cerdas.</p>
      <p>Ingatan berubah secara terpilih. Orang dewasa yang lebih tua <b>mengingat semula</b> maklumat baharu kurang baik berbanding orang dewasa muda, terutamanya bahan yang tidak bermakna, tetapi <b>pengecaman</b> kekal kuat; ingatan prospektif (mengingat untuk melakukan sesuatu kemudian) bertahan lebih baik dengan petunjuk. Orang dewasa yang lebih tua juga cenderung menumpukan perhatian pada maklumat positif.</p>
      <p><b>Gangguan neurokognitif</b> (dahulu demensia) bukan penuaan yang normal. <b>Penyakit Alzheimer</b>, punca yang paling biasa, memusnahkan neuron, termasuk neuron yang menghasilkan asetilkolina, dan menghakis ingatan, kemudian penaakulan, kemudian keupayaan menjaga diri sendiri. Senaman fizikal serta aktiviti mental dan sosial dikaitkan dengan penuaan kognitif yang lebih baik.</p>`,
    cam: { target: [ST.fluid - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'fluidline', look: {}, scene: 'fluid',
    fig: "Cecair menurun, terkristal kekal",
  },
  {
    kicker: '3.5', title: "Perkembangan komunikasi dan bahasa", sub: "blok binaan, pencapaian, dan bagaimana kanak-kanak memperoleh bahasa",
    body: `
      <p class="lede">Bahasa mempunyai empat lapisan. <b>Fonem</b> ialah unit bunyi tersendiri yang terkecil (bunyi <i>c</i>, <i>a</i> dan <i>t</i> dalam ‘cat’). <b>Morfem</b> ialah unit terkecil yang membawa makna: ‘cats’ mempunyai dua (cat dan -s jamak). <b>Tatabahasa</b> ialah sistem peraturan untuk menggunakan bahasa: <b>semantik</b>nya (memperoleh makna daripada morfem, perkataan dan ayat) dan <b>sintaksis</b>nya (peraturan menyusun perkataan menjadi ayat).</p>
      ${tbl(['stage', "umur tipikal", 'example'], L.map(l => [l.name, l.key === 'more' ? `selepas kira-kira ${l.at / 12 | 0} tahun` : `kira-kira ${l.at} bulan`, `‘${l.ex}’: ${l.text}`]))}
      <p>Dari kira-kira 2 bulan bayi <b>mengoo</b>, mengeluarkan bunyi seperti vokal seperti ‘uuh’ dan ‘aah’. Dari kira-kira ${L[0].at} bulan mereka <b>meracau</b> suku kata dengan bunyi daripada banyak bahasa; dalam beberapa bulan racauan mereka menyempit kepada fonem bahasa yang didengarinya. Perkataan kemudian muncul satu demi satu (selalunya <b>holofrasa</b>: ‘Anjing!’ bagi ‘lihat anjing itu’), kemudian berpasangan sebagai <b>pertuturan telegrafik</b>, kemudian ayat. Sebelum dan bersama perkataan, bayi berkomunikasi dengan gerak isyarat, seperti menunjuk. Tatabahasa awal menunjukkan <b>generalisasi berlebihan</b> (pengaturan berlebihan): kanak-kanak yang berkata ‘I goed’ atau ‘two mouses’ sedang menggunakan peraturan, bukan meniru.</p>
      <p>Bagaimana kanak-kanak belajar begitu cepat? <b>B. F. Skinner</b> berpendapat bahawa bahasa dipelajari melalui perkaitan, peniruan dan peneguhan. <b>Noam Chomsky</b> berhujah bahawa kanak-kanak dilahirkan dengan kesediaan untuk bahasa, satu <b>tatabahasa sejagat</b> (pernah dipanggil alat pemerolehan bahasa): mereka memungut kosa kata dan peraturan khusus bahasa apa pun yang mengelilingi mereka. Generalisasi berlebihan menyokong Chomsky: tiada orang dewasa yang memberi contoh ‘goed’.</p>
      <p>Masa itu penting. Kanak-kanak yang terdedah kepada sesuatu bahasa awal mempelajarinya dengan paling baik; mereka yang tidak mendapat bahasa pada awalnya, atau yang mempelajari bahasa kedua kemudian, jarang menguasai tatabahasanya seperti penutur asli. Ini ialah <b>tempoh peka</b> untuk bahasa.</p>`,
    cam: { target: [ST.language - 0.2, 0.8, 0], az: -5, el: 6, dist: 30 }, lit: 'words', look: {}, scene: 'language',
    fig: "Bunyi, kemudian perkataan",
  },
  {
    kicker: '3.6', title: "Ekologi zaman kanak-kanak", sub: "sistem Bronfenbrenner; gaya keibubapaan",
    body: `
      <p class="lede"><b>Teori sistem ekologi</b> Urie Bronfenbrenner meletakkan kanak-kanak yang sedang berkembang di tengah-tengah sistem bersarang, setiap satunya mempengaruhi sistem yang di dalamnya.</p>
      ${tbl(['system', "apa itu"], M.ECO.map(e => [e.name, e.ex]).concat([["Kronosistem", "perubahan dari semasa ke semasa: pada kanak-kanak (penuaan) dan di sekeliling kanak-kanak (perceraian, peperangan, teknologi baharu)"]]))}
      <p>Dalam rajah, seorang ibu atau bapa kehilangan pekerjaan. Tempat kerja berada dalam eksosistem kanak-kanak itu: kanak-kanak itu tidak pernah pergi ke sana. Tetapi kehilangan itu merambat ke dalam, melalui tekanan dan pendapatan keluarga, kepada kanak-kanak itu.</p>
      <p>Keluarga ialah mikrosistem yang paling dekat, dan Diana Baumrind menerangkan <b>gaya keibubapaan</b> berdasarkan betapa menuntutnya ibu bapa dan betapa responsifnya mereka. Beliau menamakan tiga; Eleanor Maccoby dan John Martin kemudian menambah yang keempat:</p>
      ${tbl(['style', 'demands', 'responsiveness', "dalam amalan"], [["Autoritarian", 'high', 'low', "‘Sebab saya kata begitu’: peraturan, kepatuhan, sedikit penjelasan"], ["Autoritatif", 'high', 'high', "peraturan tegas, dijelaskan; perbincangan terbuka; kebebasan digalakkan"], ["Permisif", 'low', 'high', "sedikit peraturan atau tuntutan; mesra dan memanjakan"], ["Pengabaian (tidak terlibat)", 'low', 'low', "cuai, tidak memberi perhatian; sedikit kemesraan atau kawalan"]])}
      <p>Keibubapaan autoritatif dikaitkan dengan harga diri, kebergantungan diri dan kecekapan sosial yang paling tinggi. Ini ialah korelasi: temperamen kanak-kanak membentuk keibubapaan yang diterimanya, dan faktor lain (budaya, pendapatan) menjejaskan kedua-duanya.</p>`,
    cam: { target: [ST.eco, 0.8, 0.8], az: -12, el: 32, dist: 34 }, lit: 'event', look: {}, scene: 'eco',
    fig: "Sistem dalam sistem",
  },
  {
    kicker: '3.6', title: "Kelekatan", sub: "pengecapan, keselesaan sentuhan, situasi asing, temperamen",
    body: `
      <p class="lede"><b>Kelekatan</b> ialah ikatan emosi dengan orang lain, ditunjukkan pada kanak-kanak kecil dengan mencari keakraban dengan penjaga dan kesusahan apabila berpisah.</p>
      <ul>
        <li><b>Pengesanan (imprinting)</b>: Konrad Lorenz mendapati bahawa anak angsa yang baru menetas mengikut objek bergerak pertama yang dilihatnya, lazimnya ibunya, dan kekal melekat padanya. Tempohnya ialah <b>tempoh kritikal</b> sejurus selepas menetas. Kelekatan manusia tidak berfungsi begini, tetapi hubungan awal tetap penting.</li>
        <li><b>Keselesaan sentuhan</b>: Harry Harlow membesarkan anak monyet rhesus dengan dua ibu tiruan, satu daripada dawai yang memberi susu dan satu daripada kain yang tidak memberi susu. Anak monyet itu menghabiskan sebahagian besar masa memeluk ibu kain, pergi ke ibu dawai untuk makan, dan berlari ke ibu kain apabila ketakutan (rajah). Kelekatan bergantung pada sentuhan badan dan keselesaan, bukan sekadar pemakanan.</li>
      </ul>
      <p><b>Situasi asing</b> Mary Ainsworth memerhati anak kecil apabila penjaganya keluar dari bilik dan kembali, dengan seorang asing hadir.</p>
      ${tbl(['attachment', "dengan penjaga hadir", "apabila penjaga kembali"], [["Selamat", "meneroka dengan gembira, menggunakan penjaga sebagai pangkalan selamat", "mencari sentuhan, ditenangkan, kembali bermain"], ['Insecure-avoidant', "meneroka dengan sedikit rujukan kepada penjaga", "mengabaikan atau mengelak penjaga"], ["Tidak selamat-cemas (ambivalen)", "memeluk erat, sedikit meneroka", "mencari sentuhan tetapi menolaknya, kekal gelisah"], ["Tidak teratur", "tingkah laku keliru dan bercanggah", "kaku atau menghampiri kemudian berundur"]])}
      <p>Penjagaan yang peka dan responsif dikaitkan dengan kelekatan selamat, yang seterusnya meramalkan hubungan kemudian yang lebih baik. Pengabaian awal boleh mengganggu kelekatan, walaupun ramai kanak-kanak pulih dengan penjagaan yang konsisten.</p>
      <p>Sekitar masa kekekalan objek muncul, bayi menunjukkan <b>kebimbangan perpisahan</b>: kesusahan atau ketakutan yang meningkat apabila jauh daripada penjaga atau bersama orang asing. Ia memuncak sekitar 13 bulan, kemudian berkurangan.</p>
      <p><b>Pengalaman buruk zaman kanak-kanak</b> (ACE), seperti penderaan, pengabaian, keganasan di rumah, atau penyalahgunaan bahan, penyakit mental atau pemenjaraan ibu bapa, dikaitkan dengan hubungan yang lebih buruk dan kesihatan fizikal dan mental yang lebih buruk sepanjang hayat: semakin banyak ACE, semakin tinggi risikonya. Budaya berbeza dalam apa yang dikira sebagai ACE dan dalam bagaimana ACE mempengaruhi hasil.</p>
      <p><b>Temperamen</b>, kereaktifan dan keamatan emosi ciri seseorang, kelihatan sejak lahir dan agak stabil. Alexander Thomas dan Stella Chess menerangkan bayi yang <b>mudah</b>, <b>sukar</b> dan <b>lambat menyesuaikan diri</b>. Temperamen yang sukar boleh menjejaskan kelekatan dengan menjadikan penjagaan lebih sukar.</p>`,
    cam: { target: [ST.attach, 2.4, 0], az: -8, el: 10, dist: 32 }, lit: 'cloth', look: {}, scene: 'attach',
    fig: "Keselesaan mengatasi susu",
  },
  {
    kicker: '3.6', title: "Erikson, remaja dan kehidupan dewasa", sub: "lapan peringkat psikososial; identiti; awal dewasa baharu",
    body: `
      <p class="lede">Erik Erikson mencadangkan bahawa setiap peringkat hidup mempunyai tugas psikososial tersendiri, satu krisis untuk diselesaikan. Rajah membawa seseorang melalui kesemua lapan peringkat.</p>
      ${tbl(['stage', 'age', "soalan"], M.ERIKSON.map(e => [e.name, e.age, e.q]))}
      <p><b>Remaja</b> ialah pencarian <b>identiti</b>, rasa tentang diri. Remaja mencuba pelbagai peranan, dan James Marcia menerangkan empat <b>status identiti</b> berdasarkan sama ada remaja telah meneroka pilihan dan membuat komitmen: <b>pencapaian identiti</b> (meneroka, kemudian komited), <b>pengepungan (foreclosure)</b> (komited tanpa meneroka, selalunya kepada nilai ibu bapa), <b>moratorium</b> (meneroka, belum komited) dan <b>penyebaran identiti</b> (tidak meneroka dan tidak komited). Identiti mempunyai banyak bahagian, antaranya identiti kaum dan etnik, jantina, agama, pekerjaan dan keluarga, dan remaja menimbang <b>diri yang mungkin</b>, siapa mereka mungkin menjadi. Remaja juga menunjukkan egosentrisme yang berlarutan (David Elkind): <b>khalayak khayalan</b>, perasaan bahawa semua orang memerhati mereka, dan <b>fabel peribadi</b>, kepercayaan bahawa mereka unik dan perkara buruk berlaku kepada orang lain.</p>
      <p>Hubungan dengan rakan sebaya bermula dalam permainan. Anak kecil sering terlibat dalam <b>permainan selari</b>, bermain bersebelahan dengan mainan yang serupa tanpa berinteraksi; kanak-kanak prasekolah semakin berkongsi <b>main olok-olok</b>, memainkan peranan bersama (‘awak jadi doktor’).</p>
      <p>Hubungan dengan ibu bapa selalunya menjadi lebih jauh dan penuh konflik pada zaman remaja manakala <b>rakan sebaya</b> mendapat pengaruh, tetapi kebanyakan remaja masih berkongsi nilai teras ibu bapa mereka dan melaporkan hubungan yang positif dengan mereka.</p>
      <p>Di negara-negara kaya, tahun-tahun dari kira-kira 18 hingga pertengahan 20-an, apabila ramai bukan lagi remaja tetapi belum menjadi orang dewasa yang bebas, dipanggil <b>dewasa baru muncul</b> (Jeffrey Arnett). Kehidupan dewasa kemudian ditandai oleh cinta dan kerja (keintiman, generativiti), dan, bagi ramai, <b>jam sosial</b>: masa yang digemari oleh sesuatu budaya untuk meninggalkan rumah, berkahwin, mempunyai anak dan bersara. Kepuasan hidup agak stabil sepanjang usia dewasa; bertentangan dengan stereotaip, orang dewasa yang lebih tua melaporkan kesejahteraan yang tidak kurang daripada yang lebih muda.</p>`,
    cam: { target: [ST.erikson, 1.4, 0], az: -6, el: 14, dist: 36 }, lit: 'crisis', look: {}, scene: 'erikson',
    fig: "Satu krisis pada satu masa",
  },
  {
    kicker: '3.7', title: "Pelaziman klasik", sub: "Pavlov: NS, UCS, UCR, CS, CR",
    body: `
      <p class="lede"><b>Pembelajaran</b> ialah perubahan tingkah laku yang agak berkekalan akibat pengalaman. Jenis yang paling mudah ialah <b>habituasi</b>, tindak balas yang semakin berkurang terhadap rangsangan yang berulang. Seterusnya ialah <b>pembelajaran bersekutu</b>: belajar bahawa peristiwa tertentu berlaku bersama.</p>
      <p>Ivan Pavlov, ketika mengkaji pencernaan, menyedari anjingnya mula mengeluarkan air liur sebelum makanan sampai ke mulut: apabila melihat makanan, mangkuk, atau mendengar derap kaki penjaga. Beliau mengukurnya, percubaan demi percubaan, seperti dalam rajah:</p>
      <ul>
        <li><b>Sebelum pelaziman.</b> Makanan ialah <b>rangsangan tak terlazim (UCS)</b>: ia mencetuskan air liur, <b>tindak balas tak terlazim (UCR)</b>, tanpa sebarang pembelajaran. Bunyi nada ialah <b>rangsangan neutral (NS)</b>: ia tidak menghasilkan air liur.</li>
        <li><b>Semasa pelaziman.</b> Bunyi nada dibunyikan sejurus sebelum makanan diberikan, berulang kali.</li>
        <li><b>Selepas pelaziman.</b> Bunyi nada sahaja menghasilkan air liur. Nada kini ialah <b>rangsangan terlazim (CS)</b>, dan air liur terhadapnya ialah <b>tindak balas terlazim (CR)</b>. Dalam rajah, CR sedikit lebih lemah daripada UCR, seperti yang biasa berlaku.</li>
      </ul>
      <p>Tindak balas yang sama (air liur) ialah UCR terhadap makanan dan CR terhadap nada. Tanya apa yang mencetuskannya, dan sama ada ia perlu dipelajari.</p>
      <p>Masa penting: pelaziman paling berkesan apabila NS datang sejurus sebelum UCS (kira-kira setengah saat, dalam banyak eksperimen), supaya NS meramalkannya. Jika NS dipersembahkan selepas UCS, ia jarang dilazimkan. Robert Rescorla menunjukkan bahawa apa yang haiwan pelajari ialah kebolehramalan ini, satu jangkaan: sisi kognitif pelaziman.</p>`,
    cam: { target: [ST.pavlov - 0.4, 0.4, 0], az: -4, el: 5, dist: 29 }, lit: 'tone', look: {}, scene: 'pavlov',
    fig: "Nada, makanan, air liur",
  },
  {
    kicker: '3.7', title: "Perolehan, pemadaman dan pemulihan", sub: "generalisasi, diskriminasi, pelaziman peringkat tinggi",
    body: `
      <p class="lede">Rajah (ilustrasi) menjejak kekuatan tindak balas terlazim apabila prosedur berubah.</p>
      <ul>
        <li><b>Perolehan</b>: peringkat awal, apabila NS dipasangkan dengan UCS dan menjadi mencetuskan CR. Tindak balas menguat dengan cepat, kemudian mendatar.</li>
        <li><b>Pemadaman</b>: apabila CS dipersembahkan berulang kali tanpa UCS, CR melemah dan lenyap.</li>
        <li><b>Pemulihan spontan</b>: selepas berehat, CR yang telah dipadamkan muncul semula, lebih lemah, apabila CS dipersembahkan lagi. Pemadaman menyekat tindak balas; ia tidak memadamkan pembelajaran itu.</li>
        <li><b>Generalisasi</b>: rangsangan yang serupa dengan CS juga mencetuskan CR, lebih lemah apabila semakin kurang serupa: anjing yang dilazimkan kepada satu nada mengeluarkan air liur terhadap nada yang hampir.</li>
        <li><b>Diskriminasi</b>: belajar membezakan CS daripada rangsangan serupa yang tidak menandakan UCS, supaya hanya CS yang mencetuskan CR.</li>
        <li><b>Pelaziman peringkat tinggi (peringkat kedua)</b>: CS digunakan seolah-olah ia UCS. Apabila nada meramalkan makanan, cahaya yang dipasangkan dengan nada itu juga mencetuskan air liur, tanpa pernah dipasangkan dengan makanan. Tindak balasnya biasanya lebih lemah.</li>
      </ul>
      <p>Generalisasi dan diskriminasi kedua-duanya adaptif: menggeneralisasikan daripada seekor ular yang berbahaya kepada yang lain, tetapi membezakan anjing yang mesra daripada yang menggeram.</p>`,
    cam: { target: [ST.acq - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'crline', look: {}, scene: 'acq',
    fig: "Belajar, pudar, kembali",
  },
  {
    kicker: '3.7', title: "Pelaziman dalam kehidupan manusia", sub: "Little Albert, pelaziman balas, keengganan rasa, kesediaan",
    body: `
      <p class="lede">John B. Watson, pengasas behaviorisme, berhujah bahawa psikologi harus mengkaji tingkah laku yang boleh diperhatikan, dan bahawa emosi juga dikondisikan.</p>
      <p><b>Little Albert</b> (Watson dan Rayner, 1920). Seorang bayi berumur 11 bulan tidak menunjukkan ketakutan terhadap seekor tikus putih. Setiap kali dia menyentuhnya, penguji memukul sebatang besi keluli di belakang kepalanya dengan tukul; bunyi kuat itu (UCS) membuatnya menangis (UCR). Selepas beberapa kali digandingkan, tikus itu (CS) sahaja membuatnya menangis (CR), dan ketakutan itu <b>digeneralisasikan</b> kepada seekor arnab, seekor anjing dan kot bulu. Kajian itu tidak beretika hari ini: Albert tidak pernah dinyahkondisikan.</p>
      <p><b>Pengkondisian balas</b> menggantikan CR yang tidak diingini dengan CR baharu yang tidak serasi dengannya dengan menggandingkan CS dengan UCS baharu. Mary Cover Jones (1924) membantu seorang budak lelaki, Peter, menghilangkan ketakutannya terhadap seekor arnab dengan mendekatkan arnab itu secara beransur-ansur semasa dia makan makanan yang digemarinya. Terapi tingkah laku untuk fobia, seperti terapi pendedahan dan penyahpekaan sistematik, berasaskannya; <b>pengkondisian aversif</b> bertindak sebaliknya, menggandingkan tingkah laku yang tidak diingini (minum alkohol) dengan keadaan yang tidak menyenangkan (loya).</p>
      <p><b>Keengganan rasa</b>. John Garcia mendapati bahawa tikus yang dibuat sakit (oleh sinaran atau ubat) lama selepas merasa sesuatu perisa mengelakkan perisa itu selepas itu, daripada satu gandingan sahaja (<b>pembelajaran satu percubaan</b>), dan walaupun terdapat kelewatan yang sepatutnya menghalang pengkondisian. Dan Garcia dan Koelling (1966) mendapati gandingan itu terpilih: tikus dengan mudah mengaitkan rasa dengan penyakit, dan cahaya serta bunyi dengan kejutan, tetapi bukan rasa dengan kejutan atau cahaya dan bunyi dengan penyakit.</p>
      <p>Inilah <b>kesediaan biologi</b>: setiap spesies cenderung mempelajari perkaitan yang membantu nenek moyangnya terus hidup. Manusia, begitu juga, memperoleh ketakutan terhadap ular, labah-labah dan ketinggian dengan lebih mudah berbanding ketakutan terhadap kereta atau soket elektrik.</p>`,
    cam: { target: [ST.pavlov + 0.4, 0.6, 0], az: 12, el: 8, dist: 29 }, lit: 'drool', look: {}, scene: 'pavlov',
    fig: "Rangsangan yang meramal",
  },
  {
    kicker: '3.8', title: "Pelaziman operan", sub: "hukum kesan; peneguhan dan hukuman, positif dan negatif",
    body: `
      <p class="lede">Dalam pelaziman klasik, organisma mempelajari perkaitan antara rangsangan yang tidak dikawalnya. Dalam <b>pelaziman operan</b>, ia belajar mengaitkan tingkah lakunya sendiri dengan akibat yang mengikutinya.</p>
      <p>Edward Thorndike meletakkan kucing yang lapar dalam kotak teka-teki; mereka melarikan diri semakin cepat pada setiap percubaan. <b>Hukum kesan</b>nya: tingkah laku yang diikuti oleh akibat yang menyenangkan menjadi lebih berkemungkinan, dan tingkah laku yang diikuti oleh akibat yang tidak menyenangkan menjadi kurang berkemungkinan. B. F. Skinner membina atas hukum ini dengan <b>kebuk operan</b> (kotak Skinner), tempat seekor tikus menekan palang atau seekor merpati mematuk kekunci untuk mendapatkan makanan, dan sebuah perakam mengira setiap tindak balas.</p>
      <p>Dua soalan mengelaskan sebarang akibat. Adakah tingkah laku menjadi lebih berkemungkinan (<b>peneguhan</b>) atau kurang berkemungkinan (<b>hukuman</b>)? Adakah satu rangsangan ditambah (<b>positif</b>) atau dibuang (<b>negatif</b>)?</p>
      ${tbl(['', "tambah satu rangsangan (positif)", "buang satu rangsangan (negatif)"], [["tingkah laku meningkat", `<b>peneguhan positif</b>: ${M.QUAD[0].ex}`, `<b>peneguhan negatif</b>: ${M.QUAD[1].ex}`], ["tingkah laku menurun", `<b>hukuman positif</b>: ${M.QUAD[2].ex}`, `<b>hukuman negatif</b>: ${M.QUAD[3].ex}`]])}
      <p>Peneguhan negatif bukan hukuman: ia <i>meningkatkan</i> tingkah laku dengan membuang sesuatu yang tidak menyenangkan (mengambil aspirin menghilangkan sakit kepala, jadi anda mengambil aspirin lagi).</p>
      <p>Hukuman mempunyai kelemahan: tingkah laku sering ditekan hanya semasa pemberi hukuman hadir, ia mengajar ketakutan terhadap pemberi hukuman dan diskriminasi (di mana tingkah laku itu selamat), ia boleh menjadi model keagresifan, dan ia tidak mengajar apa yang patut dilakukan sebagai ganti. Meneguhkan tingkah laku yang lebih baik biasanya lebih berkesan.</p>
      <p><b>Peneguh primer</b> memenuhi keperluan biologi (makanan, air, kehangatan). <b>Peneguh terlazim (sekunder)</b> mendapat kuasanya melalui perkaitan dengan peneguh primer (wang, gred, pujian; token dalam ekonomi token).</p>`,
    cam: { target: [ST.quad - 0.4, 3.0, 0], az: -6, el: 12, dist: 44 }, lit: 'negR', look: {}, scene: 'quad',
    fig: "Tambah atau buang; naik atau turun",
  },
  {
    kicker: '3.8', title: "Pembentukan dan jadual peneguhan", sub: "peneguhan berterusan dan separa; nisbah dan sela",
    body: `
      <p class="lede">Kebanyakan tingkah laku pada mulanya belum ada untuk diteguhkan. <b>Pembentukan (shaping)</b> membinanya dengan meneguhkan <b>penghampiran berturutan</b>: mula-mula sebarang pusingan ke arah palang, kemudian satu langkah ke arahnya, kemudian satu sentuhan, kemudian hanya satu tekanan.</p>
      <p><b>Peneguhan berterusan</b> (setiap gerak balas diteguhkan) menghasilkan pembelajaran yang paling cepat tetapi juga pemupusan yang paling cepat apabila peneguhan berhenti. <b>Peneguhan separa (berselang)</b> menghasilkan pembelajaran yang lebih perlahan tetapi rintangan yang jauh lebih besar terhadap pemupusan, iaitu <b>kesan peneguhan separa</b>. Empat jadual, ditunjukkan dalam rajah sebagai rekod kumulatif (ilustrasi: setiap gerak balas menaikkan garis, jadi garis yang lebih curam bermakna kadar yang lebih cepat; titik ialah peneguh):</p>
      ${tbl(['schedule', 'reinforces', 'pattern'], [["Nisbah tetap (FR)", `selepas bilangan tindak balas yang ditetapkan (di sini setiap ${S.FR.n})`, "kadar tinggi, jeda singkat selepas setiap peneguh; upah mengikut keping"], ["Nisbah berubah (VR)", `selepas bilangan yang tidak dapat diramal (di sini kira-kira ${Math.round(M.VR_MEAN)} secara purata)`, "kadar paling tinggi dan paling mantap; paling tahan terhadap pemadaman; mesin judi"], ["Sela tetap (FI)", `tindak balas pertama selepas masa yang ditetapkan (di sini ${S.FI.every} s)`, "‘kerang’: sedikit tindak balas pada awalnya, ledakan menjelang tarikh akhir; menjenguk ketuhar, belajar saat akhir"], ["Sela berubah (VI)", "tindak balas pertama selepas masa yang tidak dapat diramal", "kadar perlahan dan mantap; menyemak mesej atau e-mel"]])}
      <p>Jadual nisbah memberikan kadar yang lebih tinggi daripada jadual sela, kerana bergerak balas lebih cepat mendapat lebih banyak ganjaran. Jadual berubah-ubah memberikan gerak balas yang lebih stabil daripada jadual tetap, kerana peneguh seterusnya boleh datang pada bila-bila masa.</p>
      <p>Behaviorisme mempunyai had. Keller dan Marian Breland, semasa melatih haiwan untuk pertunjukan, mendapati haiwan itu kembali kepada naluri: rakun yang sepatutnya menjatuhkan syiling ke dalam kotak terus menggosok-gosokkannya, seperti ketika mereka membasuh makanan. Ini ialah <b>hanyutan naluri</b>, versi kesediaan biologi dalam pengkondisian operan. Dan peneguh yang mengikuti tingkah laku secara kebetulan boleh menghasilkan <b>tingkah laku tahyul</b>, seperti yang dilaporkan Skinner pada burung merpati yang diberi makan pada waktu tetap tanpa mengira apa yang dilakukannya. Apabila akibat aversif langsung tidak dapat dikawal, organisma boleh mempelajari <b>ketidakberdayaan yang dipelajari</b>: mereka berhenti cuba melarikan diri, walaupun melarikan diri menjadi mungkin (halaman 3.9).</p>`,
    cam: { target: [ST.sched - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'VR', look: {}, scene: 'sched',
    fig: "Empat jadual, empat rekod",
  },
  {
    kicker: '3.9', title: "Pembelajaran melalui pemerhatian", sub: "anak patung Bobo Bandura; pemodelan; neuron cermin",
    body: `
      <p class="lede"><b>Pembelajaran melalui pemerhatian</b> (pembelajaran sosial) ialah pembelajaran dengan memerhati orang lain, tanpa peneguhan langsung. Albert Bandura menunjukkan betapa berkuasanya pembelajaran ini.</p>
      <p>Dalam <b>eksperimen anak patung Bobo</b> (Bandura, Ross dan Ross, 1961), kanak-kanak prasekolah memerhati seorang model dewasa di dalam bilik permainan. Bagi sesetengah kanak-kanak, orang dewasa itu menyerang anak patung Bobo yang boleh dikembungkan, memukulnya dengan tukul, menendangnya dan menjerit; bagi yang lain, orang dewasa itu bermain dengan tenang; sesetengah lagi tidak melihat model. Kemudian, apabila sedikit kecewa dan ditinggalkan seorang diri dengan mainan termasuk anak patung itu, kanak-kanak yang telah melihat model agresif jauh lebih agresif, sering menyalin tindakan dan kata-kata model itu dengan tepat. Rajah menunjukkan urutannya: memerhati, kemudian melakukan.</p>
      <p>Bandura menerangkan empat proses, setiap satunya perlu untuk peniruan: ${M.BANDURA.map(b => `<b>${b.toLowerCase()}</b>`).join(', ')} (pelajar mesti perasan tingkah laku itu, mengingatinya, mampu melakukannya, dan mempunyai sebab untuk berbuat demikian).</p>
      <ul>
        <li><b>Pemodelan</b> ialah proses memerhati dan meniru tingkah laku tertentu. Model yang serupa, berjaya atau dikagumi paling banyak ditiru.</li>
        <li><b>Pelaziman tidak langsung</b>: kita belajar daripada akibat yang diterima orang lain. Dalam kajian kemudian, kanak-kanak yang melihat model dihukum kurang meniru, walaupun mereka masih dapat menghasilkan semula tindakan itu apabila ditawarkan ganjaran: mereka telah mempelajarinya selama ini.</li>
        <li>Model boleh bersifat <b>prososial</b> (suka membantu, pemurah) atau <b>antisosial</b>. Anak kepada ibu bapa yang berkata ‘buat seperti yang saya cakap, bukan seperti yang saya buat’ cenderung membuat seperti yang ibu bapa mereka buat. Penyelidikan mengaitkan menonton keganasan dalam media dengan tingkah laku yang lebih agresif, walaupun saiz kesannya diperdebatkan.</li>
      </ul>
      <p>Satu asas <b>neurologi</b> yang mungkin: <b>neuron cermin</b>, ditemui dalam lobus frontal monyet, menyala apabila monyet melakukan sesuatu tindakan dan apabila ia memerhati monyet lain melakukannya. Otak manusia menunjukkan aktiviti pencerminan yang serupa, walaupun sejauh mana ia menjelaskan peniruan dan empati masih diperdebatkan.</p>`,
    cam: { target: [ST.bandura + 0.6, 2.2, 0], az: -6, el: 10, dist: 30 }, lit: 'hit', look: {}, scene: 'bandura',
    fig: "Memerhati, kemudian melakukan",
  },
  {
    kicker: '3.9', title: "Faktor kognitif dalam pembelajaran", sub: "pembelajaran terpendam, peta kognitif, celik akal, ketidakberdayaan yang dipelajari",
    body: `
      <p class="lede">Behavioris yang tegar berpendapat bahawa pembelajaran ialah perubahan tingkah laku dan tiada yang lain. Beberapa dapatan menunjukkan bahawa organisma juga mempelajari pengetahuan yang mungkin tidak ditunjukkan dalam tingkah laku dengan serta-merta.</p>
      <p><b>Pembelajaran terpendam.</b> Edward Tolman dan C. H. Honzik (1930) menjalankan tiga kumpulan tikus melalui labirin setiap hari: satu menemui makanan dalam kotak matlamat setiap hari, satu tidak pernah, dan satu menemui makanan hanya dari hari ${M.LAT.rewardDay}. Ralat kumpulan ketiga jatuh secara mendadak sebaik sahaja makanan muncul, serta-merta menyamai atau mengatasi tikus yang diberi ganjaran sejak awal (rajah; bentuk keputusan mereka, dengan nilai ilustrasi). Tanpa ganjaran tikus itu telah mempelajari labirin, satu <b>peta kognitif</b> (gambaran mental tentang susun atur), dan hanya menunjukkannya apabila ada sebab untuk berbuat demikian.</p>
      <p><b>Pembelajaran celik akal.</b> Wolfgang Köhler memerhati cimpanzi yang berdepan makanan di luar jangkauan. Selepas gagal, seekor cimpanzi bernama Sultan akan berhenti sejenak, kemudian tiba-tiba menyambung dua batang kayu, atau menyusun kotak, dan mencapainya: kesedaran mendadak tentang penyelesaian, bukan cuba-cuba secara beransur-ansur.</p>
      <p><b>Ketidakberdayaan yang dipelajari.</b> Martin Seligman dan Steven Maier memberi kejutan kepada anjing yang tidak dapat mereka larikan diri daripadanya. Kemudian, apabila diletakkan di tempat mereka boleh melarikan diri dengan melompati penghalang, anjing-anjing itu berbaring dan menerima kejutan. Mereka telah belajar bahawa tiada apa yang mereka lakukan memberi kesan. Manusia yang terdedah kepada peristiwa buruk yang tidak terkawal secara berulang juga boleh menjadi pasif dan putus harapan, satu model bagi kemurungan. Lawannya ialah rasa kawalan: <b>lokus kawalan dalaman</b>, kepercayaan bahawa anda mengawal nasib anda sendiri.</p>
      <p>Pengajaran separuh kedua unit ini: apa yang organisma pelajari termasuk jangkaan dan pengetahuan, dibentuk oleh biologi, oleh orang lain, dan oleh pemikiran, bukan sekadar rangsangan dan tindak balas.</p>`,
    cam: { target: [ST.latent - 0.2, 0.2, 0], az: -5, el: 5, dist: 30 }, lit: 'delayed', look: {}, scene: 'latent',
    fig: "Pembelajaran yang menunggu",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const age = s => M.stairAge(M.U(s, 'stairs'));
const stg = a => P[M.piagetAt(a)];
const wk = s => M.preWeek(M.U(s, 'prenatal'));
const mo = s => M.motorMonth(M.U(s, 'motor'));
const lang = s => M.langMonth(M.U(s, 'language'));
const trial = s => M.TRIALS[M.pavAt(s).k];
const sch = (k, s) => { const t = M.schedT(M.U(s, 'sched')), c = M.SCH[k]; return [["tindak balas setakat ini", `${Math.floor(c.y(t))}`], ["peneguh setakat ini", `${M.SCH_R[k].filter(x => x <= t).length}`]]; };
const day = s => M.latDay(M.U(s, 'latent'));
export const PLATES = {
  stages: { text: "Perkembangan sebagai tangga: bahagian rata yang panjang, kemudian lonjakan kepada cara berfikir yang baharu dan berbeza secara kualitatif. Di sini, empat peringkat Piaget.", facts: s => [['age', `${Math.floor(age(s))}`], ['stage', stg(age(s)).name]] },
  ramp: { text: "Perkembangan sebagai landaian: perubahan beransur-ansur dan terkumpul, proses yang sama pada setiap peringkat umur.", facts: () => [['view', 'continuity'], ["ditekankan oleh", "penyelidik pembelajaran dan pengalaman"]] },
  child: { text: "Seorang kanak-kanak pada dua laluan. Kedua-duanya sampai ke tempat yang sama pada 16; mereka berbeza dalam cara mereka sampai ke sana.", facts: s => [['age', `${Math.floor(age(s))}`]] },
  cohorts: { text: "Setiap garisan kelabu ialah satu kohort kelahiran, bertambah umur satu tahun setiap tahun. Orang yang lahir pada tahun berbeza dibesarkan dalam zaman yang berbeza.", facts: () => [['cohorts', M.METH.cohorts.join(', ')]] },
  cross: { text: "Kajian keratan rentas: orang berbeza dengan umur berbeza, diuji sekali. Cepat, tetapi umur bercampur dengan kohort.", facts: () => [["diuji pada", `${M.METH.year}`], ['ages', M.METH.ages.join(', ')], ['weakness', "kesan kohort"]] },
  long: { text: "Kajian membujur: orang yang sama diuji berulang kali apabila mereka bertambah umur. Menunjukkan perubahan sebenar, tetapi perlahan, mahal, dan peserta berhenti.", facts: () => [['born', `${M.METH.born}`], ['tested', M.METH.tests.join(', ')], ['weakness', "atrisi; masa dan kos"]] },
  periods: { text: "Minggu selepas pembuahan. Merah: minggu-minggu apabila kebanyakan organ utama terbentuk, ketika teratogen menyebabkan kemudaratan struktur yang paling banyak.", facts: () => PN.map(p => [p.name, `minggu ${p.from}–${p.to}`]) },
  organism: { text: "Organisma yang sedang berkembang, membesar daripada satu sel.", facts: s => [['week', `${Math.floor(wk(s))}`], ['now', PN[M.preStage(wk(s))].name]] },
  teratogen: { text: "Teratogen merentasi plasenta. Kemudaratan bergantung pada dos dan masa; semasa organ terbentuk, dalam minggu yang berlorek merah, risiko kecacatan struktur adalah paling besar.", facts: () => [['examples', "alkohol, nikotin, sesetengah dadah, sesetengah virus"], ['alcohol', "sindrom alkohol janin"]] },
  windows: { text: "Tetingkap pencapaian WHO: umur yang dicapai oleh 1% dan 99% kanak-kanak sihat bagi setiap pencapaian.", facts: () => M.MOTOR.map(m => [m.name, `${m.from}–${m.to} bulan`]) },
  passed: { text: "Umur ini, menyapu merentasi tetingkap. Merah: bahagian setiap tetingkap yang telah dilalui.", facts: s => [['age', `${mo(s).toFixed(1)} months`], ["tetingkap dibuka", `${M.MOTOR.filter(m => m.from <= mo(s)).length} of ${M.MOTOR.length}`]] },
  limbic: { text: "Sistem limbik, termasuk amigdala dan litar ganjaran: emosi dan kepekaan terhadap ganjaran, hampir tahap dewasa pada awal remaja (skematik).", facts: () => [['drives', "emosi, mencari ganjaran"]] },
  pfc: { text: "Korteks prefrontal: pertimbangan, perancangan dan kawalan impuls, masih berkembang hingga pertengahan 20-an apabila sambungan dipangkas dan bermielin (skematik).", facts: () => [['supplies', "pertimbangan, kawalan impuls"], ['mature', 'mid-20s']] },
  gap: { text: "Jurang antara kedua-duanya: semasa remaja, pemecut emosi berkembang mendahului brek.", facts: () => [["terzahir sebagai", "pengambilan risiko, terutamanya bersama rakan sebaya"]] },
  identity: { text: "Identiti gender: perasaan seseorang tentang gendernya sendiri, dibina daripada biologi, pembelajaran sosial dan skema kanak-kanak itu sendiri.", facts: () => [["berbeza daripada", "seks (biologi) dan peranan gender (budaya)"]] },
  bio: { text: "Biologi: kromosom seks, hormon pranatal yang membentuk otak dan badan yang sedang berkembang, dan hormon akil baligh.", facts: () => [['includes', M.GENDER[0].text]] },
  social: { text: "Teori pembelajaran sosial: kanak-kanak mempelajari gender dengan memerhati dan meniru model serta dengan diberi ganjaran atau dihukum kerana tingkah laku mengikut jantina.", facts: () => [['includes', M.GENDER[1].text]] },
  schema: { text: "Teori skema gender: kanak-kanak membentuk konsep tentang apa yang maskulin dan feminin, kemudian menyusun pemikiran dan tingkah laku mereka berdasarkan konsep itu.", facts: () => [['includes', M.GENDER[2].text]] },
  sensorimotor: { text: `Peringkat sensorimotor, umur ${ages(P[0])}: mengenali dunia melalui deria dan tindakan. Mainan di bawah selimut masih ada di situ: kekekalan objek.`, facts: () => [['hallmark', P[0].mark]] },
  preop: { text: `Peringkat praoperasi, umur ${ages(P[1])}: sebuah blok boleh menjadi kereta (pemikiran simbolik, permainan olok-olok), tetapi belum ada operasi logik.`, facts: () => [['hallmarks', P[1].mark]] },
  concrete: { text: `Peringkat operasi konkrit, umur ${ages(P[2])}: dua gelas, air yang sama. Logik tentang benda yang sebenar dan konkrit.`, facts: () => [['hallmarks', P[2].mark]] },
  formal: { text: `Peringkat operasi formal, dari kira-kira ${P[3].from}: satu hipotesis bercabang kepada kemungkinan. Pemikiran abstrak dan hipotesis.`, facts: () => [['hallmark', P[3].mark]] },
  climber: { text: "Seorang kanak-kanak mendaki peringkat. Piaget berpendapat setiap kanak-kanak melalui peringkat itu mengikut urutan yang sama; umurnya hanya anggaran.", facts: s => { const u = M.U(s, 'piaget'), k = Math.min(3, Math.floor(4 * M.smooth(0.04, 0.86, u))); return [['stage', P[k].name], ['ages', ages(P[k])]]; } },
  glasses: { text: "Dua gelas pendek yang lebar dan satu gelas tinggi yang sempit.", facts: () => [["jejari, lebar", `${M.CONS.rWide}`], ["jejari, tinggi", `${M.CONS.rTall}`]] },
  water: { text: "Isi padu air yang sama, dituang dari gelas lebar ke gelas sempit: paras airnya lebih tinggi, tetapi jumlahnya tidak bertambah.", facts: () => [["nisbah ketinggian", `${M.CONS_RATIO} : 1`], ['volume', 'unchanged']] },
  level: { text: "Paras air yang lebih tinggi: apa yang menjadi tumpuan kanak-kanak praoperasi apabila menilai gelas mana yang lebih banyak.", facts: () => [['judgment', "“yang tinggi lebih banyak”"]] },
  beyond: { text: "Apa yang belum dapat dilakukan oleh kanak-kanak itu, walaupun dengan bantuan.", facts: () => [['teaches', "belum ada"]] },
  zone: { text: "Zon perkembangan proksimal: apa yang boleh dilakukan oleh kanak-kanak dengan bimbingan tetapi tidak seorang diri. Tempat pengajaran berkesan.", facts: s => [["kemahiran bertambah", `${Math.round(100 * M.zpdW(M.U(s, 'zpd')))}% pertumbuhan gelung`]] },
  scaffold: { text: "Perancah: sokongan sementara daripada orang yang lebih mahir, ditarik balik apabila kanak-kanak itu dapat melakukan lebih banyak seorang diri.", facts: () => [['examples', "petunjuk, pemodelan, memecahkan tugasan kepada langkah-langkah"]] },
  alone: { text: "Apa yang boleh dilakukan oleh kanak-kanak seorang diri. Ia berkembang ke luar apabila kemahiran dalam zon itu dipelajari.", facts: () => [['theorist', "Lev Vygotsky"]] },
  fluidline: { text: "Kecerdasan cecair: menaakul dengan pantas dan abstrak tentang masalah baharu. Menurun secara beransur-ansur dari awal dewasa (skematik).", facts: () => [['examples', "teka-teki baharu, kelajuan pemprosesan"]] },
  crystline: { text: "Kecerdasan terkristal: pengetahuan terkumpul dan kemahiran lisan. Kekal atau meningkat hingga usia dewasa lewat (skematik).", facts: () => [['examples', "kosa kata, pengetahuan am"]] },
  sounds: { text: "Meracau: dari kira-kira 6 bulan, bunyi spontan; pada mulanya tidak terikat pada bahasa rumah, kemudian menyempit kepada fonemnya.", facts: () => [['example', `‘${L[0].ex}’`]] },
  words: { text: "Perkataan: satu demi satu, kemudian pasangan telegrafik, kemudian ayat, dengan tatabahasa yang digeneralisasikan secara berlebihan di sepanjang jalan.", facts: s => { const k = M.langAt(lang(s)); return [['age', `${Math.floor(lang(s))} months`], ['stage', k < 0 ? "sebelum membebel" : L[k].name]]; } },
  micro: { text: "Mikrosistem: persekitaran yang kanak-kanak itu berada di dalamnya secara langsung.", facts: () => [['examples', M.ECO[0].ex]] },
  meso: { text: "Mesosistem: hubungan antara mikrosistem.", facts: () => [['examples', M.ECO[1].ex]] },
  exo: { text: "Eksosistem: persekitaran yang menjejaskan kanak-kanak tanpa kanak-kanak itu berada di dalamnya.", facts: () => [['examples', M.ECO[2].ex]] },
  macro: { text: "Makrosistem: budaya yang menjadi tempat semua sistem lain berada.", facts: () => [['examples', M.ECO[3].ex]] },
  links: { text: "Hubungan antara persekitaran dalam mikrosistem: mesosistem.", facts: () => [['example', "pertemuan ibu bapa dengan guru"]] },
  ecochild: { text: "Kanak-kanak, di tengah: dipengaruhi oleh setiap sistem, dan mempengaruhi yang terdekat sebagai balasan.", facts: () => [['theorist', "Urie Bronfenbrenner"]] },
  event: { text: "Seorang ibu atau bapa kehilangan pekerjaan. Tempat kerja berada dalam eksosistem kanak-kanak; kesannya sampai kepada kanak-kanak melalui keluarga.", facts: () => [['from', 'exosystem'], ['through', "mikrosistem: keluarga"]] },
  wire: { text: "Ibu dawai Harlow, dengan sebotol susu. Anak monyet makan di sini, kemudian beredar.", facts: () => [['gave', 'milk'], ['comfort', 'none']] },
  cloth: { text: "Ibu kain Harlow, lembut dan hangat tetapi tiada susu. Anak monyet memeluk erat dan berlari kepadanya apabila takut: keselesaan sentuhan.", facts: () => [['gave', "keselesaan sentuhan"], ['milk', 'none']] },
  infant: { text: "Seekor anak monyet rhesus: bersama ibu kain kecuali ketika makan.", facts: s => { const p = M.harlowU(M.U(s, 'attach')), t = p.go * (1 - p.back); return [['now', t > 0.5 ? "menyusu pada ibu dawai" : p.fright > 0.3 ? "memeluk erat ibu kain, ketakutan" : "bersama ibu kain"]]; } },
  fright: { text: "Mainan mekanikal yang menakutkan. Kerana takut, anak monyet berlari kepada ibu kain, dan dari pangkalan selamat itu kemudian meneroka.", facts: () => [["berlari kepada", "ibu kain"]] },
  eight: { text: "Lapan peringkat Erikson, dari bayi hingga usia tua.", facts: () => [['stages', `${M.ERIKSON.length}`]] },
  crisis: { text: "Peringkat yang sedang dilalui oleh orang itu sekarang, dengan krisis psikososialnya.", facts: s => { const e = M.ERIKSON[M.eriksonAt(s).k]; return [['stage', e.name], ['age', e.age], ['question', e.q]]; } },
  walker: { text: "Seseorang berjalan melalui sepanjang hayat.", facts: s => [['stage', `${M.eriksonAt(s).k + 1} of ${M.ERIKSON.length}`]] },
  tone: { text: "Bunyi nada: rangsangan neutral pada mulanya; selepas dipasangkan dengan makanan, rangsangan terlazim.", facts: s => { const t = trial(s); return [["percubaan ini", t ? (t.tone ? (t.phase === 'before' ? 'NS' : t.phase === 'during' ? "NS, dipasangkan dengan makanan" : 'CS') : "tiada nada") : '—']]; } },
  food: { text: "Makanan: rangsangan tak terlazim, yang mencetuskan air liur tanpa sebarang pembelajaran.", facts: s => { const t = trial(s); return [["percubaan ini", t ? (t.food ? 'UCS' : "tiada makanan") : '—']]; } },
  drool: { text: "Air liur: UCR apabila ia mengikuti makanan, CR apabila ia mengikuti nada sahaja.", facts: s => { const t = trial(s); return [["percubaan ini", t ? (t.drool === 0 ? 'none' : t.food ? 'UCR' : 'CR') : '—']]; } },
  crline: { text: "Kekuatan tindak balas terlazim (ilustrasi): meningkat dalam perolehan, menurun dalam pemadaman, kembali lebih lemah selepas berehat.", facts: s => [['phase', M.acqPhase(M.acqT(M.U(s, 'acq')))]] },
  phases: { text: "Tempat prosedur berubah: pemasangan berhenti, kemudian berehat, kemudian CS diuji semula.", facts: () => [['acquisition', `percubaan 0–${M.ACQ.acq}`], ['extinction', `percubaan ${M.ACQ.acq}–${M.ACQ.ext}`], ['recovery', `dari percubaan ${M.ACQ.rest}`]] },
  posR: { text: "Peneguhan positif: tambah rangsangan yang diingini selepas tingkah laku, dan tingkah laku itu menjadi lebih berkemungkinan.", facts: () => [['example', M.QUAD[0].ex]] },
  negR: { text: "Peneguhan negatif: buang rangsangan yang tidak menyenangkan selepas tingkah laku, dan tingkah laku itu menjadi lebih berkemungkinan. Bukan hukuman.", facts: () => [['example', M.QUAD[1].ex]] },
  posP: { text: "Hukuman positif: tambah rangsangan yang tidak menyenangkan selepas tingkah laku, dan tingkah laku itu menjadi kurang berkemungkinan.", facts: () => [['example', M.QUAD[2].ex]] },
  negP: { text: "Hukuman negatif: buang rangsangan yang diingini selepas tingkah laku, dan tingkah laku itu menjadi kurang berkemungkinan.", facts: () => [['example', M.QUAD[3].ex]] },
  FR: { text: `Nisbah tetap: satu peneguh selepas setiap tindak balas ke-${S.FR.n}. Tindak balas pantas, dengan jeda selepas setiap peneguh (ilustrasi).`, facts: s => sch('FR', s) },
  VR: { text: `Nisbah berubah: satu peneguh selepas bilangan tindak balas yang tidak dapat diramal, di sini kira-kira ${Math.round(M.VR_MEAN)} secara purata. Kadar paling tinggi dan paling mantap (ilustrasi).`, facts: s => sch('VR', s) },
  FI: { text: `Sela tetap: tindak balas pertama selepas ${S.FI.every} s diteguhkan. Tindak balas melambat selepas setiap peneguh dan memecut menghampiri yang seterusnya: kerang (ilustrasi).`, facts: s => sch('FI', s) },
  VI: { text: "Sela berubah: tindak balas pertama selepas masa yang tidak dapat diramal diteguhkan. Perlahan dan mantap (ilustrasi).", facts: s => sch('VI', s) },
  bobo: { text: "Anak patung Bobo: badut kembung, diberi pemberat di bahagian bawah supaya melantun semula apabila dipukul.", facts: () => [['study', "Bandura, Ross dan Ross, 1961"]] },
  model: { text: "Model dewasa, bertindak secara agresif terhadap anak patung itu sementara kanak-kanak memerhati.", facts: () => [["juga diuji", "model tidak agresif; tiada model"]] },
  observer: { text: "Kanak-kanak: memerhati, mengingati, dan kemudian menghasilkan semula tindakan model.", facts: () => [['processes', M.BANDURA.join(', ').toLowerCase()]] },
  hit: { text: "Tindakan agresif: dimodelkan oleh orang dewasa, kemudian ditiru oleh kanak-kanak, sering pukulan demi pukulan.", facts: s => [['now', M.banU(M.U(s, 'bandura')).walk > 0.5 ? "kanak-kanak yang meniru" : "model yang bertindak, kanak-kanak yang memerhati"]] },
  rewarded: { text: "Tikus dengan makanan dalam kotak matlamat setiap hari: ralat menurun secara mantap (nilai ilustrasi).", facts: s => [['day', `${Math.floor(day(s))}`], ['errors', M.latRewarded(day(s)).toFixed(1)]] },
  never: { text: "Tikus yang tidak pernah diberi ganjaran: ralat menurun sedikit sahaja. Tingkah laku mereka menunjukkan sedikit pembelajaran (nilai ilustrasi).", facts: s => [['day', `${Math.floor(day(s))}`], ['errors', M.latNever(day(s)).toFixed(1)]] },
  delayed: { text: `Tikus yang diberi ganjaran dari hari ${M.LAT.rewardDay}: tidak lebih baik daripada tikus yang tidak diberi ganjaran sehingga masa itu, dan serta-merta sebaik tikus yang diberi ganjaran selepas itu: pembelajaran terpendam (nilai ilustrasi).`, facts: s => [['day', `${Math.floor(day(s))}`], ['errors', M.latDelayed(day(s)).toFixed(1)]] },
  reward: { text: `Hari ${M.LAT.rewardDay}: makanan diletakkan dalam kotak matlamat untuk kumpulan ketiga.`, facts: () => [['shows', "pembelajaran yang sudah ada"]] },
};

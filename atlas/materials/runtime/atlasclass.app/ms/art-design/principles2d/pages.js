// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const F = k => M.FORMATS.find(f => f.key === k);
const lvl = (s, key) => M.PORTS[M.cycle(s, key, M.PORTS.length).k];

export const PAGES = [
  {
    kicker: "Bab 2", title: "Prinsip reka bentuk 2-D", sub: "bagaimana unsur disusun, dan bagaimana penonton membacanya",
    body: `
      <p class="lede">Point, line, shape, value and color are what a design is made of. The principles are how they are put together: what the eye sees first, what holds the parts together, where the eye travels next.</p>
      <p>The figure takes six shapes and arranges them. Scattered, they are only elements: nothing leads, nothing groups. Arranged, one red disc becomes the <b>focal point</b>, three small squares make a <b>rhythm</b>, and the blocks fall into a <b>hierarchy</b> of sizes. Nothing new was added. Only the arrangement changed.</p>
      <p>The CED lists the principles a 2-D portfolio is judged on: unity, variety, rhythm, movement, proportion, scale, balance, emphasis, contrast, repetition, figure/ground relationship, connection, juxtaposition and hierarchy. This chapter takes them in turn, and ends with how the Gestalt grouping rules explain why viewers read a design the way they do.</p>
      <p>The portfolio has no written exam. Readers look for <b>visual evidence</b> of these skills in your images. The 2-D skills row (row D) is ${M.SI_WEIGHT.D}% of the Sustained Investigation score, and skills are one of the three things the Selected Works score weighs. Naming a principle in your writing earns nothing if the image doesn’t show it.</p>`,
    cam: { target: [ST.open, 0.4, 0], az: -8, el: 8, dist: 34 }, lit: 'focalO', look: {}, scene: 'open',
    fig: "Enam rupa, disusun",
  },
  {
    kicker: '2.1', title: "Kesatuan dan kepelbagaian", sub: "apa yang mengikat sesuatu reka bentuk, dan apa yang menjadikannya hidup",
    body: `
      <p class="lede">Kesatuan ialah rasa bahawa setiap bahagian menjadi sebahagian daripada satu keseluruhan. Kepelbagaian ialah perbezaan yang menarik perhatian mata. Reka bentuk yang kukuh memerlukan kedua-duanya.</p>
      <p>Rajah bermula dengan ${M.UNI_N} jubin yang serupa: bersatu sepenuhnya, tetapi membosankan. Ubah ${M.UNI_FEW} daripadanya dari segi saiz, sudut dan nilai, dan grid itu menjadi hidup sambil masih kelihatan sebagai satu kumpulan. Ubah kesemua ${M.UNI_N} dan grid itu berantakan. (Titik di mana yang satu bertukar menjadi yang lain ialah satu pertimbangan, bukan satu nombor; label pada rajah hanyalah sebagai gambaran.)</p>
      <p>Cara membina <b>kesatuan</b>:</p>
      <ul>
        <li><b>Ulangan</b> bentuk, warna, nilai, garisan atau tekstur.</li>
        <li><b>Kedekatan</b>: meletakkan bahagian-bahagian berdekatan supaya terkumpul.</li>
        <li><b>Kesinambungan</b>: garisan atau tepi yang berterusan dari satu bahagian ke bahagian yang lain.</li>
        <li><b>Palet warna terhad</b>, bahan yang sama atau coretan yang konsisten.</li>
        <li><b>Penjajaran</b>: bahagian-bahagian yang berkongsi satu tepi atau satu paksi.</li>
      </ul>
      <p>Cara menambah <b>kepelbagaian</b>: ubah saiz, bentuk, nilai, warna, tekstur, arah atau jarak, sedikit atau banyak. Pendekatan biasa ialah satu sistem penyatu yang kukuh dengan beberapa penyimpangan yang terkawal.</p>
      <p>Kesatuan juga berfungsi pada skala portfolio. Dalam Sustained Investigation, ${M.SI_IMAGES} imej hendaklah dibaca sebagai satu penyiasatan. Pendekatan yang dikongsi atau motif yang berulang menghubungkannya, dan setiap karya baharu masih mengubah sesuatu yang sedang anda siasat.</p>`,
    cam: { target: [ST.unity, 0, 0], az: -6, el: 8, dist: 36 }, lit: 'tilesU', look: {}, scene: 'unity',
    fig: "Seperti jubin, beberapa yang berbeza",
  },
  {
    kicker: '2.2', title: "Keseimbangan simetri dan radial", sub: "cermin pada satu paksi; berulang di sekeliling satu pusat",
    body: `
      <p class="lede">Keseimbangan ialah rasa bahawa berat visual sesuatu reka bentuk tersebar sama rata, jadi ia terasa stabil dan tidak seperti hendak terbalik.</p>
      <p><b>Keseimbangan simetri</b> (keseimbangan formal): satu separuh mencerminkan separuh yang lain pada satu paksi tengah (rajah kiri). Setiap bentuk mempunyai kembarnya pada jarak yang sama dari paksi di sebelah yang lain. Ia terasa tenang, stabil, formal dan teratur. Ia juga boleh terasa statik. <b>Simetri hampir</b> mengekalkan struktur cermin tetapi membiarkan kedua-dua belah berbeza pada perincian, yang melonggarkan kekakuan itu.</p>
      <p><b>Keseimbangan radial</b>: bahagian-bahagian berulang di sekeliling satu titik tengah (rajah kanan, ${M.RADIAL.n} ulangan berjarak ${M.RAD_STEP}°), seperti jejari roda, kelopak bunga atau tingkap ros. Pusatnya menjadi titik fokus yang kuat, dan ulangan yang berputar memberi rasa pergerakan di sekelilingnya.</p>
      <p>Kedua-duanya mudah dibuat dan mudah dibaca, dan itu juga kelemahannya: portfolio yang hanya terdiri daripada susun atur berpusat dan bercermin boleh menunjukkan julat yang terhad. Gunakan simetri apabila kestabilan atau keupacaraan menjadi matlamat karya itu.</p>`,
    cam: { target: [ST.sym, 0, 0], az: -6, el: 8, dist: 46 }, lit: 'radialS', look: {}, scene: 'sym',
    fig: "Bercermin, dan berputar pada satu pusat",
  },
  {
    kicker: '2.2', title: "Keseimbangan tak simetri", sub: "bahagian yang tidak sama, ditimbang antara satu sama lain",
    body: `
      <p class="lede">Reka bentuk tak simetri mengimbangkan benda yang tidak serupa: kawasan besar yang tenang di satu sisi berbanding kawasan kecil yang kuat di sisi yang lain. Bayangkan garis tengah gambar sebagai penyangga sebatang alang.</p>
      <p>Dalam rajah, blok kelabu yang besar mempunyai luas ${M.BAL_BIG} dan terletak ${M.BAL.bd} unit di kiri tengah. Segi empat sama merah yang kecil mempunyai luas ${M.BAL_SMALL}. Apabila ia meluncur ke kanan, alang itu bertindak balas. Dekat dengan tengah, ia terlalu ringan, dan alang condong ke kiri. Pada jarak ${M.BAL_D} unit, ${M.BAL_SMALL} × ${M.BAL_D} sama dengan ${M.BAL_BIG} × ${M.BAL.bd}, dan alang itu mendatar. Lebih jauh lagi, ia condong ke kanan. Seperti papan jongkang-jongkit, berat kecil yang jauh dari tengah mengimbangi berat besar yang dekat dengannya.</p>
      <p>Rajah mengira berat melalui luas sahaja. Dalam reka bentuk sebenar, banyak perkara menambah <b>berat visual</b>:</p>
      <ul>
        <li><b>Saiz</b>: lebih besar lebih berat.</li>
        <li><b>Nilai dan warna</b>: kawasan gelap, tepu atau hangat lebih berat daripada kawasan cerah, pudar atau sejuk.</li>
        <li><b>Pengasingan</b>: bentuk yang bersendirian dalam ruang kosong lebih berat daripada bentuk dalam kelompok.</li>
        <li><b>Tekstur dan perincian</b>: kawasan yang sesak lebih berat daripada kawasan yang ringkas.</li>
        <li><b>Kedudukan</b>: bentuk yang jauh dari tengah atau di bahagian atas gambar lebih berat.</li>
        <li><b>Daya tarikan</b>: wajah, perkataan atau apa-apa yang menarik perhatian.</li>
      </ul>
      <p>Jadi segi empat sama merah itu lebih berat daripada yang ditunjukkan oleh luasnya. Dalam amalan, keseimbangan dinilai dengan mata. Keseimbangan tak simetri bersifat tidak formal dan dinamik, dan biasanya menahan perhatian lebih lama daripada simetri.</p>`,
    cam: { target: [ST.beam, 1.4, 0], az: -6, el: 8, dist: 38 }, lit: 'beamB', look: {}, scene: 'beam',
    fig: "Alang bertindak balas terhadap berat yang bergerak",
  },
  {
    kicker: '2.3', title: "Penekanan dan titik fokus", sub: "apa yang dilihat mata dahulu, dan bagaimana ia dibuat begitu",
    body: `
      <p class="lede">Penekanan memberi satu bahagian dominasi supaya penonton tahu ke mana hendak melihat. <b>Titik fokus</b> ialah bahagian itu. Tanpanya, mata merayau dan tiada apa yang kelihatan penting.</p>
      <p>Rajah mengambil satu medan ${M.EMPH.cols * M.EMPH.rows} titik yang serupa dan menjadikan titik yang sama sebagai titik fokus melalui empat cara:</p>
      <ul>
        <li><b>Kontras</b>: satu-satunya yang berbeza: ${M.METHODS[0].how}. Kontras nilai, saiz, bentuk, tekstur atau arah berfungsi dengan cara yang sama.</li>
        <li><b>Saiz</b>: ${M.METHODS[1].how}.</li>
        <li><b>Pengasingan</b>: diletakkan berasingan daripada kumpulan, ia menonjol walaupun kelihatan sama.</li>
        <li><b>Penumpuan</b>: garisan, tepi atau pandangan yang menuju ke arahnya membawa mata ke situ.</li>
      </ul>
      <p>Kedudukan juga penting: titik fokus yang sedikit tersasar dari tengah biasanya lebih kuat daripada yang tepat di tengah. Reka bentuk boleh mempunyai aksen <b>sekunder</b>, tetapi aksen itu mesti kekal di bawah titik fokus. Beberapa titik fokus yang sama kuat bersaing antara satu sama lain, dan hasilnya kelihatan seperti tiada titik fokus.</p>
      <p>Penekanan juga berfungsi melalui pengurangan: untuk menjadikan satu perkara lebih lantang, jadikan yang lain lebih senyap. Kurangkan kontrasnya, permudahkannya, tolak ia ke belakang.</p>`,
    cam: { target: [ST.emph, 0, 0], az: -6, el: 8, dist: 36 }, lit: 'focalE', look: {}, scene: 'emph',
    fig: "Satu titik, dibuat menonjol",
  },
  {
    kicker: '2.4', title: "Perbezaan", sub: "perbezaan, dan sebanyak mana",
    body: `
      <p class="lede">Kontras ialah tahap perbezaan antara bahagian. Kontras tinggi menjadikan benda terpisah, menonjol dan boleh dibaca dari jauh. Kontras rendah menjadikannya bercantum, mengundur dan terasa tenang.</p>
      <p>Rajah meletakkan dua jubin bersebelahan dan menunjukkan empat jenis perbezaan, dari rendah ke tinggi:</p>
      ${tbl(["kontras", 'low', 'high'], M.CONTRASTS.map(c => [c.name, c.low, c.high]))}
      <p>Kontras lain berfungsi dengan cara yang sama: tekstur (licin berbanding kasar), arah (menegak berbanding menyerong), tepi (keras berbanding lembut), suhu (hangat berbanding sejuk) dan kepadatan (sesak berbanding jarang).</p>
      <p>Apa yang dilakukan oleh kontras:</p>
      <ul>
        <li><b>Mencipta penekanan</b>: bahagian yang paling berkontras menjadi titik fokus.</li>
        <li><b>Menentukan kejelasan</b>: teks dan figura boleh dibaca apabila nilainya berkontras dengan latar.</li>
        <li><b>Menentukan suasana</b>: kontras nilai yang kuat bersifat dramatik; nilai yang hampir sama terasa tenang, berkabus atau lembut.</li>
      </ul>
      <p>Kontras memerlukan satu garis dasar. Jika semuanya berkontras dengan semuanya, tiada apa yang menonjol. Pilih satu atau dua kontras utama dan kekalkan reka bentuk selebihnya konsisten.</p>`,
    cam: { target: [ST.contrast, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'pairC', look: {}, scene: 'contrast',
    fig: "Sepasang, empat perbezaan",
  },
  {
    kicker: '2.5', title: "Ulangan dan corak", sub: "motif yang digunakan semula, dan diulang dalam satu sistem",
    body: `
      <p class="lede">Ulangan ialah menggunakan unsur yang sama sekali lagi: bentuk, warna, garisan, coretan. Corak ialah ulangan yang disusun menjadi sistem yang boleh diramal.</p>
      <p>Rajah bermula dengan satu <b>motif</b>, segi empat sama cerah dengan titik gelap di sudutnya. Apabila diulang sepanjang satu baris, ia ialah <b>ulangan</b>. Apabila diulang dalam baris dan lajur, ${M.PAT.cols} × ${M.PAT.rows} = ${M.PAT_N} unit, ia ialah <b>corak</b>: penonton boleh meramal di mana unit seterusnya terletak. Kemudian satu unit berputar dan titiknya menjadi merah. <b>Pemecahan corak</b> itu serta-merta menjadi titik fokus, kerana corak itu telah mengajar mata apa yang dijangka.</p>
      <p>Apa yang dilakukan oleh ulangan:</p>
      <ul>
        <li><b>Menyatukan</b>: bahagian yang berulang kelihatan sebagai satu kumpulan, malah merentas karya yang berasingan.</li>
        <li><b>Membina irama dan pergerakan</b>: mata melangkah dari satu ulangan ke ulangan seterusnya (halaman seterusnya).</li>
        <li><b>Menyediakan penekanan</b>: pemecahan, ketinggalan atau perubahan menonjol berbanding corak itu.</li>
      </ul>
      <p>Corak boleh dibina pada grid (ulangan lurus), digeser setengah unit setiap baris (separuh jatuh atau bata), dicerminkan atau diputar. Ulangan yang terlalu lama tanpa gangguan menjemukan, jadi kebanyakan reka bentuk mengubah skala, warna atau jarak corak.</p>`,
    cam: { target: [ST.pattern, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'breakP', look: {}, scene: 'pattern',
    fig: "Satu motif, satu corak, satu pemecahan",
  },
  {
    kicker: '2.5', title: "Irama", sub: "tetap, berselang-seli dan progresif",
    body: `
      <p class="lede">Irama ialah ulangan dengan rentak: masa unsur yang berulang dan sela di antaranya, yang dirasai oleh mata semasa bergerak merentasinya.</p>
      <p>Tiga baris dalam rajah, setiap satu mempunyai ${M.RHY.n} bar, menunjukkan tiga jenis yang dinamakan dalam kursus. Garisan merah ialah rentak yang melangkah sepanjang baris itu.</p>
      <ul>
        <li><b>Irama tetap</b>: ${M.RHYTHMS[0].how}. Mantap, seperti perarakan atau pagar, dan boleh diramal.</li>
        <li><b>Irama berselang-seli</b>: ${M.RHYTHMS[1].how}. Dua motif atau lebih dalam susunan berulang (A B A B), seperti belang dua warna atau dinding bata.</li>
        <li><b>Irama progresif</b>: ${M.RHYTHMS[2].how}. Perubahan tetap pada saiz, nilai, warna atau jarak dari satu ulangan ke ulangan seterusnya, seperti anak tangga atau riak yang merebak di air. Ia membina arah dan sering memberi rasa pertumbuhan, pendekatan atau kedalaman.</li>
      </ul>
      <p>Irama lain dinamakan dalam sesetengah buku: <b>mengalir</b> (lengkung berulang, seperti ombak) dan <b>rawak</b> (ulangan pada sela yang tidak teratur, seperti daun di atas tanah).</p>
      <p>Irama juga wujud merentasi portfolio. Urutan imej Sustained Investigation anda boleh berulang, berselang-seli atau berkembang: motif yang menjadi semakin berani, palet warna yang beralih langkah demi langkah.</p>`,
    cam: { target: [ST.rhythm, -0.1, 0], az: -6, el: 8, dist: 38 }, lit: 'progressive', look: {}, scene: 'rhythm',
    fig: "Tiga irama, satu rentak",
  },
  {
    kicker: '2.6', title: "Pergerakan", sub: "mengarahkan mata, dan rupa gerakan",
    body: `
      <p class="lede">Pergerakan ialah laluan yang diambil oleh mata penonton melalui sesebuah karya, dan juga ilusi gerakan di dalamnya.</p>
      <p>Rajah mengikuti satu laluan. Mata ${M.STOPS[0].say}, ${M.STOPS[1].say}, ${M.STOPS[2].say}, ${M.STOPS[3].say}, ${M.STOPS[4].say}, ${M.STOPS[5].say}. Laluan yang baik mengekalkan mata di dalam bingkai dan membawanya kembali kepada perkara yang penting. Laluan yang menuju ke luar tepi, seperti pepenjuru yang menunjuk ke luar sudut, membiarkan perhatian bocor keluar.</p>
      <p>Apa yang mengarahkan mata:</p>
      <ul>
        <li><b>Garisan dan tepi</b>, nyata atau tersirat: pepenjuru, sebaris bentuk, pandangan mata, tangan yang menunjuk.</li>
        <li><b>Kontras dan penekanan</b>: mata pergi dahulu ke kontras yang paling kuat, kemudian yang kedua paling kuat.</li>
        <li><b>Ulangan dan irama</b>: mata melangkah dari satu ulangan ke ulangan lain.</li>
        <li><b>Pepenjuru</b> terasa aktif; garis mengufuk dan menegak terasa stabil.</li>
        <li><b>Tabiat membaca</b>: penonton yang biasa membaca teks dari kiri ke kanan sering bermula dari sebelah kiri.</li>
      </ul>
      <p>Ilusi gerakan datang daripada kabur, figura yang diulang pada kedudukan berturut-turut, pose menyerong, garisan yang mengekori di belakang sesuatu bentuk, atau urutan bingkai. Apabila <b>masa</b> menjadi sebahagian daripada karya (animasi, urutan imej), pergerakan itu nyata, bukan tersirat.</p>`,
    cam: { target: [ST.move, 0.4, 0], az: -6, el: 8, dist: 36 }, lit: 'pathM', look: {}, scene: 'move',
    fig: "Laluan mata",
  },
  {
    kicker: '2.7', title: "Perkadaran dan skala", sub: "bahagian berbanding bahagian, dan saiz berbanding badan",
    body: `
      <p class="lede"><b>Perkadaran</b> ialah saiz bahagian-bahagian apabila dibandingkan antara satu sama lain dan dengan keseluruhan. <b>Skala</b> ialah saiz apabila dibandingkan dengan satu piawai, biasanya badan manusia atau saiz yang dijangka bagi sesuatu benda.</p>
      <p>Perkadaran: figura di sebelah kiri mengekalkan ketinggian yang sama tetapi mengubah bilangan kepala yang menjadi tingginya. Apabila dilukis kira-kira ${M.PROP.adult} kepala tinggi, ia kelihatan seperti orang dewasa; kira-kira ${M.PROP.child} kepala, seperti kanak-kanak kecil. Tiada apa-apa tentang ketinggian yang berubah, hanya nisbah kepala kepada badan. Pereka menggunakan perkadaran dengan cara yang sama: nisbah jidar kepada satu blok, kawasan cerah kepada kawasan gelap, lebar sesuatu bentuk kepada tingginya. Perkadaran yang diperbesar-besarkan ialah alat karikatur, ilustrasi fesyen dan herotan ekspresif.</p>
      <p>Skala: imej yang sama boleh menjadi poskad ${F('postcard').h} × ${F('postcard').w} in, poster ${F('poster').h} × ${F('poster').w} in atau mural ${F('mural').h} × ${F('mural').w} in. Di sebelah penonton setinggi ${M.VIEWER} in, poskad itu dipegang di tangan, poster ditemui bersemuka dan mural mengelilingi badan. Skala juga berfungsi di dalam sesebuah gambar. Benda biasa yang dibuat gergasi, atau figura yang dibuat kecil dalam ruang yang luas, mengubah makna karya itu.</p>
      <p>Pada skrin, setiap imej portfolio kelihatan kira-kira sama saiz, jadi pembaca bergantung pada apa yang anda masukkan. CED meminta saiz setiap karya sebagai tinggi × lebar × kedalaman dalam inci. Untuk karya digital atau maya, nyatakan saiz paparan yang dimaksudkan. Untuk imej proses atau perincian, masukkan “N/A”.</p>`,
    cam: { target: [ST.scale + 3, 2.6, 0], az: -6, el: 8, dist: 64 }, lit: 'figureP', look: {}, scene: 'scale',
    fig: "Kepala tinggi; format di sebelah penonton",
  },
  {
    kicker: '2.8', title: "Hubungan figura/latar", sub: "stabil, boleh berbalik dan kabur",
    body: `
      <p class="lede">Mata menyusun sesebuah gambar kepada <b>figura</b> (bentuk positif, benda itu) dan <b>latar</b> (ruang negatif, apa yang menjadi alasnya). Ahli psikologi Denmark, Edgar Rubin, memperihalkan penyusunan ini pada tahun 1915. Sejelas mana sesuatu reka bentuk menyelesaikannya ialah satu pilihan.</p>
      ${tbl(['kind', "apa yang berlaku"], M.FG_KINDS.map(f => [f.name, f.how]))}
      <ul>
        <li><b>Stabil</b> (kiri): bentuk kecil, gelap dan tertutup pada medan cerah yang besar sentiasa dibaca sebagai figura. Kebanyakan komunikasi grafik yang jelas berfungsi dengan cara ini.</li>
        <li><b>Boleh berbalik</b> (tengah): dua kawasan yang sama besar berkongsi satu tepi. Mata mengambil yang satu sebagai figura, kemudian yang satu lagi, berpusing ke sana ke mari. Dalam rajah, setiap separuh bergilir-gilir timbul ke hadapan. Banyak logo menyembunyikan bentuk kedua dalam ruang negatifnya dengan cara ini.</li>
        <li><b>Kabur</b> (kanan): figura dan latar berjalin dan tidak dapat diselesaikan. Di sini sebuah cakera cerah di tempat ia terletak pada yang gelap dan gelap di tempat ia terletak pada yang cerah, jadi ia milik kedua-dua latar sekali gus.</li>
      </ul>
      <p>Apa yang cenderung dibaca sebagai figura: kawasan yang lebih kecil, bentuk tertutup, bentuk cembung, kawasan di bawah atau di hadapan, kawasan yang lebih berkontras atau lebih terperinci, dan bentuk yang biasa. Mereka bentuk ruang negatif dengan sengaja (bukan membiarkannya sebagai sisa) ialah tanda kemahiran yang boleh dilihat oleh pembaca.</p>`,
    cam: { target: [ST.fg, 0, 0], az: -6, el: 8, dist: 48 }, lit: 'reversF', look: {}, scene: 'fg',
    fig: "Stabil, boleh berbalik, kabur",
  },
  {
    kicker: '2.9', title: "Perhubungan dan penjajaran bersebelahan", sub: "apa yang menghubungkan bahagian, dan apa maknanya apabila diletakkan bersama",
    body: `
      <p class="lede"><b>Perhubungan</b> ialah apa-apa yang menghubungkan bahagian atau karya secara visual: garisan, warna, bentuk, motif, bahan atau tepi yang dikongsi dan berterusan dari satu ke yang seterusnya. <b>Penjajaran bersebelahan</b> (jukstaposisi) ialah meletakkan benda bersebelahan, selalunya benda yang berkontras, supaya pasangan itu sendiri menghasilkan makna.</p>
      <p>Rajah meletakkan dua karya bersebelahan. Di kiri, ${M.JUX.n * M.JUX.n} segi empat sama dalam grid yang ketat. Di kanan, ${M.JUX.n * M.JUX.n} segi empat sama yang sama sedang bergolek. Bersendirian, setiap satu hanyalah corak. Apabila <b>disandingkan</b>, ia membuat perbandingan yang tidak dibuat oleh yang satu: teratur dan tidak teratur, sebelum dan selepas, kawalan dan kehilangannya. Garisan merah yang melalui kedua-duanya ialah <b>perhubungan</b>. Walaupun ada jurang antara karya itu, ia memberitahu penonton bahawa kedua-duanya bersatu.</p>
      <p>Jukstaposisi boleh menggandingkan:</p>
      <ul>
        <li><b>Bentuk</b> yang berkontras: geometri berbanding organik, tajam berbanding lembut, besar berbanding kecil.</li>
        <li><b>Imej atau idea</b> yang berkontras: semula jadi dan buatan manusia, lama dan baharu, awam dan peribadi.</li>
        <li><b>Bahan atau skala</b> yang tidak dijangka: sesuatu yang diletakkan di tempat yang bukan tempatnya, seperti dalam kolaj dan imejan surrealis.</li>
      </ul>
      <p>Dalam portfolio, kedua-duanya berfungsi merentasi imej. Perhubungan membolehkan pembaca melihat bagaimana karya dalam Sustained Investigation berkait. Jukstaposisi yang disengajakan, seperti diptik atau pasangan sebelum-dan-selepas, boleh membawa idea yang hanya dirujuk secara sepintas lalu oleh setiap imej.</p>`,
    cam: { target: [ST.juxt, 0.2, 0], az: -6, el: 8, dist: 40 }, lit: 'lineJ', look: {}, scene: 'juxt',
    fig: "Teratur bersebelahan tidak teratur, satu garisan melalui kedua-duanya",
  },
  {
    kicker: '2.10', title: "Hierarki", sub: "pertama, kedua dan terakhir",
    body: `
      <p class="lede">Hierarki mengatur bahagian-bahagian sesuatu reka bentuk mengikut kepentingan, supaya penonton membacanya dalam urutan yang dimaksudkan. Ia ialah penekanan yang disusun dalam peringkat.</p>
      <p>Rajah bermula dengan sembilan blok yang sama: tiada bahagian yang mendahului, dan mata tiada tempat untuk bermula. Kemudian blok itu diberi peringkat:</p>
      ${tbl(['level', "dijadikan begitu oleh"], M.LEVELS.map((l, i) => [`${i + 1} · ${l.name}`, l.by]))}
      <p>Setiap peringkat dinyalakan merah bergilir-gilir, mengikut urutan yang diambil oleh mata.</p>
      <p>Alat hierarki ialah prinsip-prinsip yang lain: <b>skala</b> (yang lebih besar dibaca dahulu), <b>kontras nilai</b> (yang lebih gelap pada latar cerah dibaca dahulu), <b>warna</b> (aksen tepu melompat ke hadapan), <b>kedudukan</b> (atas dan kiri, bagi penonton yang membaca dari kiri ke kanan), <b>pengasingan</b> (ruang di sekeliling sesuatu bahagian menaikkan tarafnya) dan <b>pengumpulan</b> (bahagian pada satu peringkat berkongsi rupa yang sama).</p>
      <p>Satu ujian yang berguna: kecilkan mata anda memandang reka bentuk itu. Peringkat yang kekal selepas kabur ialah yang benar-benar mendahului. Jika semuanya kekal, atau tiada apa-apa yang kekal, belum ada hierarki. Hierarki paling penting dalam reka bentuk grafik, susun atur dan reka bentuk maklumat, tetapi ia sama nyata dalam lukisan: subjek utama, bentuk sokongan dan latar belakang.</p>`,
    cam: { target: [ST.hier, 0.2, 0], az: -6, el: 8, dist: 32 }, lit: 'blocksH', look: {}, scene: 'hier',
    fig: "Sembilan blok, disusun mengikut peringkat",
  },
  {
    kicker: '2.11', title: "Pengumpulan Gestalt: kedekatan dan persamaan", sub: "mengapa mata melihat kumpulan, bukan bahagian",
    body: `
      <p class="lede">Penonton tidak melihat sesuatu reka bentuk sebagai senarai coretan yang berasingan. Mereka melihat keseluruhan. Ahli psikologi Gestalt Jerman pada awal 1900-an, antaranya Max Wertheimer, memperihalkan peraturan yang digunakan oleh mata untuk mengumpulkan. Peraturan itu menerangkan mengapa prinsip-prinsip ini berkesan.</p>
      <p>Rajah ini ialah ${M.GRP.n} × ${M.GRP.n} titik serupa, dengan jarak yang sama rata. Ia dibaca sebagai grid, tanpa baris atau lajur yang diutamakan. Kemudian:</p>
      <ul>
        <li><b>Kedekatan</b>: benda yang berdekatan dilihat sebagai satu kumpulan. Rapatkan lajur secara berpasangan dan ${M.GRP.n * M.GRP.n} titik yang sama dibaca sebagai ${M.GRP.n / 2} lajur berganda. Ruang ialah alat pengumpulan: ketatkan di dalam kumpulan dan lebarkan antara kumpulan.</li>
        <li><b>Persamaan</b>: benda yang kelihatan serupa (warna, nilai, bentuk, saiz, tekstur) dilihat sebagai satu kumpulan. Jadikan setiap baris berselang merah dan grid itu dibaca sebagai baris, walaupun jaraknya tidak pernah berubah.</li>
      </ul>
      <p>Peraturan ini boleh digabungkan, dan boleh juga ditentangkan antara satu sama lain. Apabila kedekatan dan persamaan tidak sependapat, yang mana menang bergantung pada sekuat mana setiap petunjuk. Pereka menggunakannya untuk menjadikan bahagian saling bersatu (kesatuan), untuk menjadikan satu bahagian meninggalkan kumpulannya (penekanan melalui pengasingan atau melalui perbezaan) dan untuk menjadikan susun atur dibaca dalam ketulan yang jelas (hierarki).</p>`,
    cam: { target: [ST.group, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'redG', look: {}, scene: 'group',
    fig: "Titik yang sama, dikumpulkan dalam dua cara",
  },
  {
    kicker: '2.11', title: "Pengumpulan Gestalt: penutupan dan kesinambungan", sub: "mata melengkapkan, dan mata mengikut",
    body: `
      <p class="lede">Mata juga mengisi apa yang hilang dan mengikut apa yang mengalir. Dua lagi peraturan Gestalt memperihalkannya.</p>
      <ul>
        <li><b>Penutupan</b> (kiri): mata melengkapkan bentuk yang biasa daripada maklumat yang tidak lengkap. Bulatan ${M.CLO.n} sengkang masih dibaca sebagai bulatan walaupun sengkang itu hanya meliputi ${Math.round(100 * M.CLO.min)}% daripadanya. Pereka sengaja meninggalkan ruang kosong: garis luar yang hanya dicadangkan melibatkan penonton, dan bentuk yang tersirat oleh tepi di sekelilingnya boleh lebih kuat daripada bentuk yang dilukis.</li>
        <li><b>Kesinambungan</b> (kanan): mata mengikut garisan atau lengkung ke arah yang dituju, malah melalui benda yang mengganggunya. Lengkung merah melalui di belakang sesuatu bentuk, namun mata melihat satu garisan, bukan dua kepingan. Dua garisan yang bersilang dibaca sebagai dua garisan berterusan, bukan sebagai empat tembereng yang bertemu.</li>
      </ul>
      <p>Kesinambungan ialah cara komposisi mengarahkan mata. Tepi yang sejajar dengan tepi lain, pandangan mata, atau sebaris bentuk yang menunjuk ke suatu tempat, semuanya membawa perhatian penonton bersama (pergerakan, 2.6). Penutupan membolehkan reka bentuk menyampaikan lebih banyak dengan lebih sedikit, dan ia menjadi punca banyak kuasa pemangkasan dan bentuk tersirat.</p>
      <p>Idea Gestalt lain yang sering diajar bersama: <b>kawasan sepunya</b> (benda dalam satu sempadan dikumpulkan), <b>figura/latar</b> (2.8) dan <b>nasib sepunya</b> (benda yang bergerak bersama dikumpulkan).</p>`,
    cam: { target: [ST.closure, 0, 0], az: -6, el: 8, dist: 46 }, lit: 'dashesC', look: {}, scene: 'closure',
    fig: "Dilengkapkan dan diteruskan",
  },
  {
    kicker: '2.12', title: "Prinsip dalam portfolio", sub: "bukti visual kemahiran 2-D, dan cara ia dimarkahkan",
    body: `
      <p class="lede">Dalam portfolio, prinsip-prinsip ini dimarkahkan sebagai <b>kemahiran 2-D</b>: penggunaan unsur dan prinsip reka bentuk yang boleh dilihat oleh pembaca dalam imej anda.</p>
      <p><b>Sustained Investigation</b> (${M.SI_SHARE}% daripada markah portfolio): baris D, kemahiran 2-D, dimarkahkan 1–3 merentasi ${M.SI_IMAGES} imej dan bernilai ${M.SI_WEIGHT.D}% daripada bahagian itu (baris A, B, C, D berwajaran ${M.SI_WEIGHT.A}%, ${M.SI_WEIGHT.B}%, ${M.SI_WEIGHT.C}%, ${M.SI_WEIGHT.D}%). Garis panduan pemarkahan mengemukakan tiga soalan mengikut urutan:</p>
      <ol>
        <li>Adakah bukti visual termasuk beberapa karya dengan kemahiran yang <b>baik</b> (cekap)? Jika tidak: 1.</li>
        <li>Adakah ia termasuk beberapa karya dengan kemahiran yang <b>maju</b> (sangat berkembang)? Jika tidak: 2.</li>
        <li>Adakah bukti visual merentasi <b>semua</b> karya merangkumi julat kemahiran yang baik hingga maju? Jika tidak: 2. Jika ya: 3.</li>
      </ol>
      <p>Rajah memberi markah kepada empat portfolio andaian. Portfolio C mempunyai karya yang maju tetapi juga yang lebih lemah, jadi ia terhenti pada 2. Hanya D, baik hingga maju sepanjang portfolio, memperoleh 3. Setiap imej dikira, termasuk imej proses.</p>
      <p><b>Selected Works</b> (${M.SW_SHARE}%): satu markah holistik 1–5 ke atas bukti bertulis, kemahiran dan sintesis. Kemahiran diperihalkan di situ sebagai asas (2), sederhana (3), baik (4) dan maju (5).</p>
      <p>Penulisan tentang prinsip diletakkan dalam medan <b>Processes</b> (Selected Works ${M.FIELDS.processesSW} aksara, Sustained Investigation ${M.FIELDS.processesSI}). Namakan pilihan yang khusus: “memangkas figura supaya ruang negatif membentuk bentuk kedua” menunjukkan satu kemahiran. “Menggunakan keseimbangan dan kontras” hanyalah satu label.</p>`,
    cam: { target: [ST.rowd + 0.4, 0.3, 0], az: -6, el: 8, dist: 52 }, lit: 'rulesD', look: {}, scene: 'rowd',
    fig: "Baris D, diputuskan",
  },
];

const uniU = s => M.U(s, 'unity'), balDs = s => M.balD(M.U(s, 'beam')), em = s => M.METHODS[M.cycle(s, 'emph', M.METHODS.length).k];
const ct = s => M.CONTRASTS[M.cycle(s, 'contrast', M.CONTRASTS.length).k];
export const PLATES = {
  frameO: { text: "Satah gambar: permukaan rata tempat reka bentuk itu terletak. Tepinya ialah sebahagian daripada reka bentuk: setiap bentuk diletakkan berbanding tepi itu.", facts: () => [['format', `${M.FRAME_O.w} × ${M.FRAME_O.h} (potret)`]] },
  shapesO: { text: "Lima bentuk kelabu: satu blok besar, satu blok sederhana, tiga segi empat sama kecil. Bentuk yang sama, bertaburan atau tersusun.", facts: s => [['now', M.openW(M.U(s, 'open')) > 0.5 ? 'arranged' : 'scattered']] },
  focalO: { text: "Cakera merah: kontras paling kuat dalam reka bentuk. Apabila tersusun, ia menjadi titik fokus yang dituju oleh bentuk-bentuk lain.", facts: () => [["penekanan melalui", "warna, saiz dan pengasingan"]] },
  frameU: { text: "Sehelai kertas yang memuatkan dua puluh jubin dalam grid.", facts: () => [['grid', `${M.UNI.cols} × ${M.UNI.rows}`]] },
  tilesU: { text: "Seperti jubin dalam grid: ulangan dan penjajaran menyatukannya; yang berbeza (saiz, sudut, nilai) menambah kepelbagaian.", facts: s => [['varied', `${M.uniK(uniU(s))} of ${M.UNI_N}`], ["dibaca sebagai", M.uniZone(M.uniK(uniU(s)))]] },
  scaleU: { text: "Skala dari kemonotonan (semuanya serupa) hingga huru-hara (semuanya berbeza). Kebanyakan reka bentuk yang kukuh berada di hujung yang lebih bersatu, dengan kepelbagaian yang terkawal.", facts: s => [['now', M.uniZone(M.uniK(uniU(s)))]] },
  symS: { text: "Keseimbangan simetri (formal): separuh kiri mencerminkan separuh kanan pada paksi menegak.", facts: () => [['feels', "stabil, formal, tenang"]] },
  pairs: { text: "Pasangan bercermin: setiap bentuk dipadankan dengan kembarnya pada jarak yang sama dari paksi. Apabila bergerak bersama, ia kekal seimbang.", facts: () => [['pairs', "3, serta satu bentuk pada paksi"]] },
  radialS: { text: "Keseimbangan radial: satu unit diulang di sekeliling satu pusat, sambil berputar.", facts: () => [['repeats', `${M.RADIAL.n}`], ["antara ulangan", `${M.RAD_STEP}°`]] },
  centre: { text: "Pusat reka bentuk radial: setiap ulangan menuju ke situ, jadi ia menjadi titik fokus.", facts: () => [["penekanan melalui", 'convergence']] },
  frameB: { text: "Satah gambar. Garis tengahnya yang menegak bertindak sebagai penyangga: berat di sebelah kirinya menyebabkan reka bentuk condong ke kiri.", facts: () => [['fulcrum', "garis tengah"]] },
  bigB: { text: "Blok kelabu yang besar: berat yang besar dan tenang berhampiran tengah.", facts: () => [['area', `${M.BAL_BIG}`], ['distance', `${M.BAL.bd}`], ['moment', `${M.BAL_ML}`]] },
  smallB: { text: "Segi empat sama merah yang kecil: berat kecil yang meluncur ke luar sehingga mengimbangi blok itu.", facts: s => [['area', `${M.BAL_SMALL}`], ['distance', balDs(s).toFixed(1)], ['moment', M.balMR(balDs(s)).toFixed(1)]] },
  beamB: { text: "Alang: berat visual × jarak dari tengah pada setiap sisi. Ia mendatar apabila kedua-duanya sama (berat dikira di sini melalui luas sahaja).", facts: s => [['left', `${M.BAL_ML}`], ['right', M.balMR(balDs(s)).toFixed(1)], ['beam', M.balSay(balDs(s))]] },
  frameE: { text: "Medan titik serupa pada satah gambar.", facts: () => [['dots', `${M.EMPH.cols * M.EMPH.rows}`]] },
  fieldE: { text: "Medan: titik yang kekal serupa, latar belakang yang menjadikan satu titik menonjol.", facts: s => [["dibuat lebih senyap melalui", em(s).key === 'isolation' ? "berhimpit bersama" : "kekal sama"]] },
  focalE: { text: "Titik fokus: satu titik yang dijadikan dominan.", facts: s => [["penekanan melalui", em(s).name], ['how', em(s).how]] },
  leadsE: { text: "Garisan menumpu: garisan nyata atau tersirat yang semuanya menuju satu tempat membawa mata ke situ.", facts: () => [['lines', "4, dari bucu"]] },
  frameC: { text: "Dua bentuk bersebelahan pada satah gambar.", facts: () => [["jenis yang ditunjukkan", `${M.CONTRASTS.length}`]] },
  pairC: { text: "Sepasang jubin: kontras ialah besarnya perbezaan antara keduanya.", facts: s => [["kontras", ct(s).name], ['low', ct(s).low], ['high', ct(s).high]] },
  frameP: { text: "Satah gambar, diisi unit demi unit.", facts: () => [['units', `${M.PAT_N}`]] },
  motifP: { text: "Motif: unit yang berulang. Titik yang diletakkan tidak di tengah dalam segi empat sama memberinya arah, supaya unit yang diputar kelihatan.", facts: () => [['parts', "segi empat sama cerah, titik gelap"]] },
  patternP: { text: "Corak: motif yang diulang dalam sistem baris dan lajur yang boleh diramal.", facts: s => [['now', M.patSay(M.U(s, 'pattern'))]] },
  breakP: { text: "Pemecahan: satu unit yang diputar 90° dan diwarnakan. Berbanding corak yang teratur, ia ialah titik fokus.", facts: () => [['at', `lajur ${M.PAT.brk[0] + 1}, baris ${M.PAT.brk[1] + 1}`]] },
  frameR: { text: "Tiga baris bar pada satah gambar.", facts: () => [["bar setiap baris", `${M.RHY.n}`]] },
  regular: { text: "Irama tetap: satu unsur pada satu sela, berulang-ulang.", facts: () => [['height', `${M.RHY.reg}`]] },
  alternating: { text: "Irama berselang-seli: dua unsur bergilir-gilir dalam susunan tetap.", facts: () => [['heights', `${M.RHY.alt[0]}, ${M.RHY.alt[1]}, ${M.RHY.alt[0]}, ${M.RHY.alt[1]} …`]] },
  progressive: { text: "Irama progresif: setiap ulangan diubah dengan langkah yang sama, membina satu arah.", facts: () => [['from', `${M.rhyH(2, 0)}`], ['to', `${M.rhyH(2, M.RHY.n - 1).toFixed(2)}`], ['step', `${M.RHY.dp}`]] },
  beatR: { text: "Rentak: mata melangkah dari bar ke bar. Sela antara ulangan ialah tempo irama.", facts: () => [["laluan setiap gelung", `${M.BEATS}`]] },
  frameM: { text: "Susun atur potret yang direka untuk mengarahkan mata.", facts: () => [['format', `${M.MOVE.w} × ${M.MOVE.h}`]] },
  layoutM: { text: "Pepenjuru memimpin dari kiri bawah; dua bentuk sekunder mengalihkan mata di sekelilingnya dan kembali.", facts: () => [['diagonal', "aktif, memimpin mata masuk"]] },
  focalM: { text: "Titik fokus: tempat laluan itu berakhir, dan kembali.", facts: () => [['visited', "dua kali setiap gelung"]] },
  pathM: { text: "Laluan mata melalui susun atur: masuk, titik fokus, bentuk sekunder, kembali ke titik fokus.", facts: s => [['now', `mata ${M.STOPS[M.moveLeg(M.U(s, 'move')) + 1].say}`]] },
  figureP: { text: "Figura berketinggian tetap, perkadarannya diubah oleh saiz kepala berbanding badan.", facts: s => [["kepala tinggi", M.headsAt(M.U(s, 'scale')).toFixed(1)], ['adult', `about ${M.PROP.adult}`], ['toddler', `about ${M.PROP.child}`]] },
  headsP: { text: "Ketinggian kepala ditandakan di sisi: kepala digunakan sebagai unit untuk mengukur keseluruhan.", facts: s => [['heads', M.headsAt(M.U(s, 'scale')).toFixed(1)]] },
  formatsS: { text: "Imej yang sama dalam tiga saiz. Skala mengubah cara penonton menemui karya itu: di tangan, bersemuka atau di sekeliling.", facts: () => M.FORMATS.map(f => [f.name, `${f.h} × ${f.w} in`]) },
  viewerS: { text: "Seorang penonton: piawai yang menjadi ukuran skala.", facts: () => [['height', `${M.VIEWER} in`]] },
  stableF: { text: "Stabil: bentuk kecil, gelap dan tertutup pada latar cerah yang besar. Ia sentiasa dibaca sebagai figura.", facts: () => [['figure', "cakera"], ['ground', "helaian"]] },
  reversF: { text: "Boleh berbalik: dua separuh yang sama luas pada satu tepi yang dikongsi. Masing-masing boleh dilihat sebagai figura, bergilir-gilir, tetapi tidak kedua-duanya sekali gus.", facts: s => [["figura sekarang", `separuh ${M.fgSide(M.U(s, 'fg'))}`]] },
  ambigF: { text: "Kabur: cakera yang cerah pada latar gelap dan gelap pada latar cerah, jadi ia milik kedua-duanya dan figura serta latar tidak dapat diselesaikan.", facts: () => [['figure', 'unsettled']] },
  orderJ: { text: "Karya pertama: grid segi empat sama yang ketat.", facts: () => [['squares', `${M.JUX.n * M.JUX.n}`]] },
  chaosJ: { text: "Karya kedua: segi empat sama yang sama, sedang bergolek. Di sebelah grid, ia dibaca sebagai tidak teratur.", facts: s => [['scattered', `${Math.round(100 * M.juxW(M.U(s, 'juxt')))}%`]] },
  lineJ: { text: "Garisan penghubung: satu unsur yang dibawa melalui kedua-dua karya, supaya ia dibaca sebagai satu pasangan atau siri.", facts: () => [["menghubungkan melalui", "garisan dan warna yang dikongsi"]] },
  frameH: { text: "Sehelai halaman yang memuatkan sembilan blok.", facts: () => [['blocks', `${M.BLOCKS.length}`]] },
  blocksH: { text: "Blok-blok itu, disusun mengikut peringkat melalui saiz, nilai dan kedudukan.", facts: s => { const l = M.hierLevel(M.U(s, 'hier')); return l < 0 ? [['levels', `${M.LEVELS.length}`]] : [['reading', `peringkat ${l + 1}: ${M.LEVELS[l].name}`], ['because', M.LEVELS[l].by]]; } },
  frameG: { text: "Medan titik serupa yang berjarak sama rata.", facts: () => [['dots', `${M.GRP.n * M.GRP.n}`]] },
  dotsG: { text: "Titik-titik itu. Apabila dirapatkan dalam pasangan lajur, ia dikumpulkan melalui kedekatan.", facts: s => [["pengumpulan melalui", M.grpPhase(M.U(s, 'group'))]] },
  redG: { text: "Titik merah pada setiap baris berselang: serupa warna, ia dikumpulkan melalui persamaan.", facts: () => [["baris merah", `${M.GRP.n / 2} of ${M.GRP.n}`]] },
  dashesC: { text: "Penutupan: bulatan sengkang yang dilengkapkan oleh mata. Garisan samar ialah apa yang dibekalkan oleh mata.", facts: s => [['dashes', `${M.CLO.n}`], ['covered', `${Math.round(100 * M.cloCover(M.U(s, 'closure')))}%`]] },
  curveC: { text: "Kesinambungan: garisan licin yang diikuti oleh mata melalui bentuk yang menyembunyikan sebahagiannya.", facts: () => [["dilihat sebagai", "satu garisan"]] },
  blockC: { text: "Bentuk penutup. Ke mana-mana ia meluncur, garisan di belakangnya masih dibaca sebagai berterusan.", facts: () => [['hides', "sebahagian daripada garisan"]] },
  worksD: { text: "Lima belas imej, setiap bar ialah kemahiran yang dilihat oleh pembaca padanya (andaian). Kelabu: asas atau sederhana. Biru: baik. Merah: maju.", facts: s => [4, 3, 2, 1].map(l => [M.SKILL[l], `${M.count(lvl(s, 'rowd').levels, l)}`]) },
  rulesD: { text: "Peraturan keputusan baris D: tiga soalan ditanya mengikut urutan, berhenti pada jawapan tidak yang pertama.", facts: s => [['portfolio', lvl(s, 'rowd').key], ['score', `${M.rowD(lvl(s, 'rowd').levels)} daripada 3`]] },
  scoreD: { text: "Di mana soalan itu berhenti, dan markah yang diberikannya.", facts: s => [['score', `${M.rowD(lvl(s, 'rowd').levels)}`]] },
};

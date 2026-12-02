// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const r = x => Math.round(x);
const pc = x => `${Math.round(100 * x)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const Ls = "<i>L</i>*";
const S = k => M.SCHEMES.find(x => x.key === k);
const names = k => S(k).at.map(M.hue).join(', ');
const step = L => M.stepAt(L).toFixed(1);
const dims = s => M.dimsAt(M.U(s, 'dims'));
const mixD = s => M.mixD(M.U(s, 'mix'));

export const PAGES = [
  {
    kicker: "Bab 3", title: "Warna", sub: "rona, nilai, ketepuan, percampuran dan interaksi",
    body: `
      <p class="lede">Warna sering menjadi perkara pertama yang disedari oleh pemerhati dan yang paling sukar dikawal, kerana warna tidak pernah dilihat bersendirian: ia berubah mengikut cahaya, permukaan tempatnya berada, dan setiap warna di sebelahnya.</p>
      <p>Sebarang warna boleh diperihalkan dengan tiga sifat yang berasingan. <b>Rona</b>nya ialah keluarga warnanya, satu kedudukan pada roda warna. <b>Nilai</b>nya ialah betapa cerah atau gelapnya. <b>Ketepuan</b>nya (juga dipanggil keamatan atau kroma) ialah betapa tulen atau betapa kelabunya warna itu. Rajah ini mengubah satu sifat pada satu masa. Mula-mula rona bergerak mengelilingi roda dari merah ke biru. Kemudian biru pudar menjadi kelabu yang bernilai sama. Akhir sekali, merah dicerahkan dengan putih dan digelapkan dengan hitam. Perhatikan tiga penunjuk itu: hanya satu bergerak pada satu masa.</p>
      <p>Rajah ini melukis setiap rona pada roda dalam warnanya sendiri. Tint, shade dan ton dilukis sebagai selaput lut sinar di atas jubin (putih, kelabu atau hitam), jadi setiap satu ialah campuran sebenar.</p>
      <p>Bab ini merangkumi tiga dimensi warna; roda warna dan hubungan yang dilukis padanya; tint, shade dan ton; mencampur cahaya dan mencampur dakwat; warna panas dan sejuk; bagaimana warna mengubah satu sama lain (Josef Albers, <i>Interaction of Color</i>, 1963); nilai di dalam warna; warna untuk penekanan, kesatuan dan suasana; serta warna pada skrin berbanding dalam cetakan.</p>
      <p>Warna ialah salah satu kemahiran 2-D dalam rubrik AP, bersama garisan, bentuk, nilai, penekanan, kontras dan yang lain. Tiada peperiksaan bertulis. Penilai menilai warna dalam imej anda: dalam baris D rubrik Sustained Investigation, dan sebagai sebahagian daripada satu markah Selected Works. Rangka kerja kursus memberikan ini sebagai contoh perihalan kemahiran: fokus pada warna dalam reka bentuk grafik, “using words to describe how skillful use of color emphasizes shapes that are integral to the design concept.”</p>`,
    cam: { target: [ST.dims - 0.4, 2.6, 0], az: -6, el: 6, dist: 50 }, lit: 'swatch', look: {}, scene: 'dims',
    fig: "Satu warna, tiga dail",
  },
  {
    kicker: '3.1', title: "Rona, nilai dan ketepuan", sub: "tiga dimensi berasingan bagi setiap warna",
    body: `
      <p class="lede">Warna bukan satu sifat. Ia tiga, dan setiap satu boleh berubah manakala dua yang lain kekal.</p>
      <ul>
        <li><b>Rona</b>: keluarga warna, seperti merah, biru-hijau atau kuning-jingga, dan kedudukannya pada roda. Putih, hitam dan kelabu tiada rona. Ia ialah <b>neutral</b> (akromatik).</li>
        <li><b>Nilai</b>: kecerahan atau kegelapan. <b>Skala nilai</b> berjalan dalam langkah dari hitam ke putih; skala dalam rajah ini ada ${M.STEPS}. Setiap rona mempunyai nilainya sendiri. Kuning tulen cerah dan ungu tulen gelap.</li>
        <li><b>Ketepuan</b>, juga dipanggil <b>keamatan</b> atau <b>kroma</b>: betapa terang sesuatu warna, dari rona tulen hingga kelabu yang bernilai sama. Warna yang ketepuannya rendah ialah warna malap, kusam atau kelabu.</li>
      </ul>
      <p>Rajah ini mengukur warnanya sendiri pada skala kecerahan 0–100 (${Ls}, 0 hitam, 100 putih). Merahnya ialah ${Ls} ${r(M.L.red)} dan birunya ialah ${Ls} ${r(M.L.blue)}. Kedua-duanya jatuh antara langkah 4 dan 5 (${step(M.L.red)} dan ${step(M.L.blue)}). Ia rona yang berbeza pada nilai yang hampir sama, jadi penunjuk nilai berakhir di tempat ia bermula apabila rona berayun dari satu ke yang lain. Dalam perjalanan ia menurun sedikit, kerana ungu di antara kedua-duanya lebih gelap (ungu ialah ${Ls} ${r(M.L.violet)}). Apabila biru disedut menjadi kelabu, penunjuk nilai juga kekal: kelabu itu ialah ${Ls} ${r(M.L.grey)}.</p>
      <p>Dalam cat, dimensi ini lebih sukar diasingkan. Menambah putih menaikkan nilai tetapi juga menurunkan ketepuan. Untuk menurunkan ketepuan sahaja, campurkan kelabu yang bernilai sama, atau sedikit warna pelengkap rona itu. Sistem warna Albert Munsell (1905) menamakan setiap warna dengan tiga koordinat ini: rona, nilai dan kroma.</p>
      <p>Dalam penulisan anda, namakan dimensi yang anda ubah. “I lowered the saturation of the background so the red figure would stand out” ialah bukti kemahiran. “I used bold colors” bukan.</p>`,
    cam: { target: [ST.dims - 0.4, 2.0, 0], az: -4, el: 8, dist: 48 }, lit: 'hueDial', look: {}, scene: 'dims',
    fig: "Rona, nilai, ketepuan",
  },
  {
    kicker: '3.2', title: "Roda warna", sub: "rona primer, sekunder dan tertier",
    body: `
      <p class="lede">Roda warna membengkokkan spektrum menjadi bulatan, supaya setiap rona terletak di antara dua rona yang boleh dicampurkan untuk menghasilkannya. Isaac Newton melukis bulatan warna pertama dalam <i>Opticks</i> (1704).</p>
      <p>Roda pelukis, yang digunakan dalam kelas seni, ada ${M.N} rona:</p>
      <ul>
        <li><b>Primer</b>: ${M.ofOrder(0).map(M.hue).join(', ')}. Dalam model tradisional ini ia tidak boleh dicampur daripada rona lain, dan semua yang lain dicampur daripadanya. Ia terletak sama jarak, satu pertiga bulatan antara satu sama lain.</li>
        <li><b>Sekunder</b>: ${M.ofOrder(1).map(i => `${M.hue(i)} (${M.parents(i).map(M.hue).join(' + ')})`).join(', ')}. Setiap satu dicampur daripada dua warna primer dan terletak di tengah-tengah antara keduanya.</li>
        <li><b>Tertier</b>: ${M.ofOrder(2).map(M.hue).join(', ')}. Setiap satu mencampurkan satu warna primer dengan warna sekunder di sebelahnya, dan namanya meletakkan warna primer dahulu.</li>
      </ul>
      <p>Rajah ini mengangkat setiap tertib bergilir-gilir. Garis dakwat menyambungkan setiap rona kepada dua rona yang dicampurkan untuk menghasilkannya.</p>
      <p>Cahaya dan cetakan menggunakan warna primer lain: merah, hijau dan biru untuk cahaya, serta sian, magenta dan kuning untuk dakwat (topik 3.5). Oleh itu roda warna dalam program digital disusun secara berbeza. Padanya, lawan merah ialah sian, bukan hijau. Gunakan roda yang digunakan oleh medium anda, dan namakannya apabila anda menulis tentang sesuatu skema.</p>`,
    cam: { target: [ST.wheel, 1.6, 0], az: -4, el: 10, dist: 54 }, lit: 'wheel', look: {}, scene: 'wheel',
    fig: "Primer, sekunder, tertier",
  },
  {
    kicker: '3.3', title: "Skema kontras", sub: "pelengkap, pelengkap terpisah dan triad",
    body: `
      <p class="lede">Skema warna ialah pilihan kedudukan pada roda. Bentuk yang dibuat oleh kedudukan itu, garis, segi tiga sempit atau segi tiga sekata, meramalkan betapa besar kontras antara rona.</p>
      <ul>
        <li><b>Pelengkap</b>: dua rona yang betul-betul bertentangan, berjarak ${M.steps(...S('comp').at)} langkah (${M.steps(...S('comp').at) * M.DEG}°): ${names('comp')}; biru dan jingga; kuning dan ungu. Ini kontras rona yang paling kuat. Bersebelahan, warna pelengkap menjadikan satu sama lain kelihatan lebih terang. Apabila dicampur dalam cat, ia saling membatalkan ke arah kelabu atau coklat.</li>
        <li><b>Pelengkap terpisah</b>: satu rona dan dua rona di kiri dan kanan pelengkapnya: ${names('split')}. Ia mengekalkan kebanyakan kontras dengan ketegangan yang lebih kurang.</li>
        <li><b>Triad</b>: tiga rona berjarak sama, ${M.steps(S('triad').at[0], S('triad').at[1])} langkah (${M.steps(S('triad').at[0], S('triad').at[1]) * M.DEG}°): ${names('triad')}, iaitu warna primer, atau jingga, hijau dan ungu. Ia bertenaga dan seimbang.</li>
      </ul>
      <p>Rajah meletakkan setiap skema berasaskan merah dan melukis bentuknya. Putarkan bentuk itu dan hubungan yang sama kekal untuk mana-mana rona permulaan.</p>
      <p>Skema ialah rancangan, bukan jaminan. Jumlah yang sama bagi dua warna pelengkap pada ketepuan penuh bersaing merebut perhatian. Kebanyakan reka bentuk yang kuat membiarkan satu rona mendominasi, menggunakan yang lain pada kawasan lebih kecil, dan mengubah nilai serta ketepuannya. Penggunaan <b>kadar banding</b> itulah yang dilihat pembaca sebagai kemahiran.</p>
    `,
    cam: { target: [ST.scheme + 0.6, 1.6, 0], az: -4, el: 10, dist: 56 }, lit: 'scheme', look: { near: 0 }, scene: 'scheme',
    fig: "Bertentangan dan berjarak sama",
  },
  {
    kicker: '3.3', title: "Skema yang rapat", sub: "analogus dan monokromatik",
    body: `
      <p class="lede">Pendekatan bertentangan memilih rona yang berdekatan pada roda. Skema ini menyatukan sesebuah karya dengan mudah, tetapi memerlukan kontras nilai supaya kekal mudah dibaca.</p>
      <ul>
        <li><b>Analogus</b>: dua hingga empat jiran pada roda, seperti ${names('analog')}. Rona ini berkongsi induk, jadi ia duduk bersama dengan tenang. Skema analogus lazim dalam landskap (hijau, kuning-hijau, biru-hijau) dan dalam reka bentuk yang patut terasa padu.</li>
        <li><b>Monokromatik</b>: satu rona dengan tint, shade dan tonnya, seperti tangga merah dalam rajah. Kesatuan sudah terbina. Kontras mesti datang daripada nilai, ketepuan, tekstur dan skala.</li>
      </ul>
      <p>Skema <b>akromatik</b> tidak menggunakan rona langsung: hitam, putih dan kelabu. Skema neutral dengan satu aksen, reka bentuk kelabu dengan satu warna merah, menggabungkan ketenangan skema rapat dengan titik fokus yang kuat (topik 3.9).</p>
      <p>Skema rapat gagal dengan cara yang boleh dijangka. Jika semua rona berkongsi satu nilai, rupa-rupa itu cair bersama, dan dari seberang bilik, atau dalam imej portfolio yang kecil, karya itu kelihatan seperti satu kawasan leper. Semaknya dalam skala kelabu (topik 3.8).</p>
    `,
    cam: { target: [ST.scheme + 1.6, 1.6, 0], az: -4, el: 10, dist: 60 }, lit: 'scheme', look: { near: 1 }, scene: 'scheme',
    fig: "Jiran dan satu rona",
  },
  {
    kicker: '3.4', title: "Tint, shade dan ton", sub: "satu rona dengan putih, hitam atau kelabu",
    body: `
      <p class="lede">Setiap rona mempunyai satu keluarga warna, yang dibuat dengan mencampurkan warna neutral.</p>
      ${tbl(['add', 'name', "apa yang berubah", `${Ls} merah, 0% → ${pc(M.AMOUNTS.at(-1))} ditambah`], M.MIXES.map((m, i) => [m.adds, m.name.toLowerCase().replace(/s$/, ''), m.does, `${r(M.MIX_L[i][0])} → ${r(M.MIX_L[i].at(-1))}`]))}
      <ul>
        <li><b>Tint</b> ialah rona campur putih: lebih cerah dan lebih lembut. Warna pastel ialah tint.</li>
        <li><b>Shade</b> ialah rona campur hitam: lebih gelap. Hitam boleh mematikan rona, jadi ramai pelukis menggelapkan warna dengan pelengkapnya atau jirannya yang lebih gelap.</li>
        <li><b>Ton</b> ialah rona campur kelabu: lebih kusam. Jika kelabu itu sepadan dengan nilai rona, seperti kelabu dalam rajah sepadan dengan merahnya, hanya ketepuan yang berubah. Baris ton mengekalkan ${Ls} hampir ${r(M.L.red)} dari hujung ke hujung.</li>
      </ul>
      <p>Rajah mengangkat satu jubin pada satu masa di sepanjang setiap baris dan mencetak kecerahannya.</p>
      <p>Pada skrin, peluncur HSB (rona, ketepuan, kecerahan) melakukan kerja yang sama. Menurunkan ketepuan pada kecerahan penuh menghasilkan tint. Menurunkan kecerahan menghasilkan shade. Menurunkan ketepuan pada kecerahan sederhana menghasilkan ton.</p>
      <p>Palet yang dibina daripada satu atau dua rona serta tint, shade dan tonnya kelihatan disengajakan. Warna yang dipicit terus dari tiub sering kelihatan seperti datang daripada karya yang berbeza.</p>
    `,
    cam: { target: [ST.tts - 0.6, 1.2, 0], az: -6, el: 10, dist: 52 }, lit: 'tones', look: {}, scene: 'tts',
    fig: "Merah dengan putih, hitam, kelabu",
  },
  {
    kicker: '3.5', title: "Mencampur cahaya, mencampur dakwat", sub: "aditif (RGB) dan subtraktif (CMY + K)",
    body: `
      <p class="lede">Warna bercampur dalam dua cara yang bertentangan, bergantung pada sama ada anda menambah cahaya atau mengambilnya.</p>
      <p><b>Campuran penambah</b> ialah mencampur cahaya. Mulakan dalam kegelapan dan tambah cahaya berwarna: merah, hijau dan biru ialah warna primer. ${M.ADD.names.map((n, i) => `${i ? n : n[0].toUpperCase() + n.slice(1)} dan ${M.ADD.names[(i + 1) % 3]} menghasilkan ${M.ADD.pairs[i]}`).join('; ')}. Ketiga-tiganya bersama menghasilkan putih. Setiap piksel skrin ialah tiga lampu kecil, merah, hijau dan biru.</p>
      <p><b>Campuran penolak</b> ialah mencampur pigmen, pewarna atau dakwat. Mulakan dengan kertas putih, yang memantulkan semua cahaya. Setiap dakwat menyerap, atau menolak, sebahagian daripadanya: sian menyerap merah, magenta menyerap hijau, dan kuning menyerap biru. ${M.SUB.names.map((n, i) => `${i ? n : n[0].toUpperCase() + n.slice(1)} dan ${M.SUB.names[(i + 1) % 3]} menghasilkan ${M.SUB.pairs[i]}`).join('; ')}. Ketiga-tiganya bersama sepatutnya menghasilkan hitam. Pada hakikatnya ia menghasilkan perang gelap yang keruh, jadi pencetak menambah dakwat hitam, yang dipanggil <b>K</b> (untuk “key”). Itulah <b>CMYK</b>.</p>
      <p>Dalam rajah ini, tiga cahaya benar-benar bercampur tambah pada hitam dan tiga dakwat benar-benar bercampur darab pada putih, jadi setiap pertindihan menunjukkan warna yang dihasilkannya.</p>
      <p>Roda merah–kuning–biru pelukis ialah model penolak yang dipermudah. Setiap pigmen menyerap sedikit cahaya, jadi setiap satu yang ditambah pada campuran menjadikannya lebih kusam dan lebih gelap. Campuran banyak cat berakhir sebagai lumpur.</p>`,
    cam: { target: [ST.mix, 1.4, 0], az: -4, el: 8, dist: 52 }, lit: 'additive', look: {}, scene: 'mix',
    fig: "Cahaya menambah, dakwat menolak",
  },
  {
    kicker: '3.6', title: "Panas dan sejuk", sub: "suhu warna; maju dan undur",
    body: `
      <p class="lede">Rona terasa panas atau sejuk, dan perasaan itu mengubah betapa jauh rona itu kelihatan.</p>
      <ul>
        <li>Rona <b>panas</b> ialah merah, jingga dan kuning: warna api dan matahari.</li>
        <li>Rona <b>sejuk</b> ialah biru, hijau dan ungu: warna air, bayang dan kejauhan.</li>
      </ul>
      <p>Suhu bersifat relatif. Merah-ungu kelihatan sejuk di sebelah jingga dan panas di sebelah biru, malah warna kelabu pun condong ke panas atau sejuk bergantung pada jirannya.</p>
      <p>Warna yang panas, tepu dan berkontras tinggi cenderung <b>maju</b>: ia kelihatan datang ke hadapan daripada satah gambar. Warna yang sejuk dan kusam yang nilainya dekat dengan persekitarannya cenderung <b>undur</b>. Pelukis landskap menggunakan ini sebagai <b>perspektif atmosfera</b>: bukit yang jauh dilukis lebih biru, lebih cerah dan kurang tepu berbanding yang dekat. Dalam rajah, setiap petak warna sebenarnya berada pada satah gambar. Bayangan menunjukkan tempat setiap satu kelihatan berada.</p>
      <p>Suhu juga menetapkan suasana. Palet panas biasanya dibaca sebagai bertenaga, mendesak atau akrab; palet sejuk sebagai tenang, jauh atau dingin. Ini kecenderungan, bukan peraturan. Konteks, nilai dan ketepuan boleh membalikkannya.</p>
    `,
    cam: { target: [ST.temp, 2.2, 0], az: -38, el: 14, dist: 56 }, lit: 'warm', look: {}, scene: 'temp',
    fig: "Panas maju, sejuk undur",
  },
  {
    kicker: '3.7', title: "Warna bersifat relatif", sub: "kontras serentak",
    body: `
      <p class="lede">Cat yang sama boleh kelihatan seperti dua warna berbeza. Setiap warna dilihat berbanding jirannya, dan jiran itu mengubahnya.</p>
      <p>Josef Albers, yang mengajar di Bauhaus, di Black Mountain College dan di Yale, membina kursus warnanya berdasarkan ini. Dalam <i>Interaction of Color</i> (1963) beliau berhujah bahawa warna hampir tidak pernah dilihat sebagaimana adanya secara fizikal, dan beliau mengajar melalui latihan dengan kertas berwarna dan bukannya peraturan. Rajah mengulang latihannya yang paling terkenal: satu kelabu (${Ls} ${r(M.ALB_L[0][0])}) pada hitam dan pada putih. Pada hitam ia kelihatan lebih cerah. Pada putih ia kelihatan lebih gelap. Jambatan kelabu yang sama yang meluncur antara keduanya membuktikan bahawa ia satu warna.</p>
      <p>Inilah <b>kontras serentak</b>, yang diperihalkan oleh ahli kimia Michel-Eugène Chevreul pada 1839. Sesuatu warna menolak jirannya ke arah lawan dirinya:</p>
      <ul>
        <li>dalam nilai: latar gelap menjadikan warna kelihatan lebih cerah, dan latar cerah menjadikannya lebih gelap;</li>
        <li>dalam rona: kelabu pada latar merah mengambil sedikit rona kehijauan, pelengkap merah;</li>
        <li>dalam ketepuan: warna kusam kelihatan lebih terang di antara warna kelabu dan lebih kusam di antara warna terang.</li>
      </ul>
      <p>Maka nilai sesuatu warna di tempat ia akan dilihat, di sebelah jirannya. Petak warna yang dicampur pada palet dan dinilai di situ akan kelihatan berbeza pada karya.</p>
    `,
    cam: { target: [ST.albers, 1.6, 0], az: -4, el: 6, dist: 48 }, lit: 'inners', look: { two: 0 }, scene: 'albers',
    fig: "Satu kelabu, dua latar",
  },
  {
    kicker: '3.7', title: "Dua warna yang kelihatan seperti satu", sub: "Latihan Albers secara terbalik",
    body: `
      <p class="lede">Jika latar boleh menjadikan satu warna kelihatan seperti dua, ia juga boleh menjadikan dua warna kelihatan seperti satu.</p>
      <p>Di sini petak-petak kecil ialah warna kelabu yang berbeza. Yang kiri lebih gelap (${Ls} ${r(M.ALB_L[1][0])}) dan yang kanan lebih cerah (${Ls} ${r(M.ALB_L[1][1])}). Yang lebih gelap berada pada hitam, yang menjadikannya lebih cerah. Yang lebih cerah berada pada putih, yang menjadikannya lebih gelap. Setiap satu ditolak ke arah tengah, dan keduanya kelihatan hampir sama. Hanya jambatan, jalur setiap kelabu yang disambung tepi ke tepi, menunjukkan betapa jauh bezanya.</p>
      <p>Pelajar Albers menjalankan latihan seperti ini dengan kertas berwarna: satu warna dibuat kelihatan seperti dua, dua dibuat kelihatan seperti satu, kertas legap disusun supaya kelihatan lut sinar. Kemahiran 2-D dalam rubrik termasuk <b>kelegapan</b> dan <b>lut sinar</b>, dan kedua-duanya boleh dibina daripada warna rata sahaja.</p>
      <p>Kesan yang berkaitan ialah <b>percampuran optik</b>. Tanda kecil dua warna yang diletakkan bersebelahan bercampur dalam mata dari jauh, seperti titik pada imej bercetak.</p>
      <p>Maknanya untuk semakan semula: apabila warna “kelihatan salah,” pembetulannya selalunya ialah perubahan pada jirannya, bukan pada warna itu sendiri.</p>
    `,
    cam: { target: [ST.albers, 1.6, 0], az: -4, el: 6, dist: 48 }, lit: 'bridge', look: { two: 1 }, scene: 'albers',
    fig: "Dua kelabu, satu rupa",
  },
  {
    kicker: '3.8', title: "Nilai dalam warna", sub: "menyemak palet dalam skala kelabu",
    body: `
      <p class="lede">Rona mendapat perhatian, tetapi nilai melakukan kebanyakan kerja. Sesuatu reka bentuk dibaca, dari jauh dan dalam gambar kecil, melalui bahagian cerah dan gelapnya.</p>
      <p>Rajah menyemak dua palet hipotesis dengan menyapunya menjadi skala kelabu, seperti yang ditunjukkan oleh salinan fotostat hitam putih.</p>
      ${tbl(['palette', "warna dan " + Ls, 'spread'], [['before', M.BEFORE.map(p => `${p.name} ${r(p.L)}`).join(', '), r(M.spread(M.BEFORE))], ['after', M.AFTER.map(p => `${p.name} ${r(p.L)}`).join(', '), r(M.spread(M.AFTER))]])}
      <p>Palet pertama mempunyai tiga warna yang jelas berbeza yang hampir lenyap menjadi satu kelabu: ia hanya berbeza ${r(M.spread(M.BEFORE))} mata dalam kecerahan. Apabila merah dan biru yang sama nilainya bertemu, tepinya kelihatan bergetar, kerana mata melihat perubahan rona tetapi tidak menemui tepi dalam nilai. Palet yang disemak semula mengekalkan rona dan merenggangkan nilainya sejauh ${r(M.spread(M.AFTER))} mata. Kini rupa-rupa itu bersatu dalam skala kelabu juga.</p>
      <p>Untuk menyemak palet, ambil gambar karya dalam mod hitam putih, kurangkan ketepuan salinan dalam program penyuntingan, atau kecilkan mata sehingga rona pudar. Jika imej berderai, masalahnya ialah nilai, bukan rona. Rancang struktur nilai dahulu (skala sembilan langkah topik 3.1 ialah alatnya), kemudian pilih rona yang sesuai dengannya.</p>
    `,
    cam: { target: [ST.grey, 1.8, 0], az: -4, el: 6, dist: 46 }, lit: 'before', look: {}, scene: 'grey',
    fig: "Palet, kemudian kelabunya",
  },
  {
    kicker: '3.9', title: "Warna untuk penekanan", sub: "satu aksen di antara warna neutral",
    body: `
      <p class="lede">Mata pergi dahulu ke tempat yang paling berkontras. Warna ialah cara paling pantas untuk membuat tempat itu.</p>
      <p>Dalam rajah, sembilan rupa berkongsi satu kelabu, dan satu merah tepu berpindah dari rupa ke rupa. Ke mana-mana ia pergi, ia menjadi <b>titik fokus</b>. Bentuk dan saiznya tidak berubah. Hanya warnanya.</p>
      <p>Cara membina penekanan dengan warna:</p>
      <ul>
        <li><b>ketepuan</b>: satu warna terang di antara warna kusam;</li>
        <li><b>rona</b>: warna pelengkap yang diletakkan pada latar lawannya, seperti jingga kecil dalam reka bentuk biru;</li>
        <li><b>suhu</b>: aksen panas dalam reka bentuk sejuk (ia juga maju);</li>
        <li><b>nilai</b>: kontras cerah-gelap paling kuat diletakkan pada titik fokus.</li>
      </ul>
      <p>Penekanan bergantung pada <b>kadar banding</b>. Kawasan kecil warna terang bertahan terhadap kawasan besar warna kusam. Beri aksen terlalu banyak kawasan dan ia menjadi latar. Dalam reka bentuk grafik, warna juga menetapkan <b>hierarki</b>: satu warna untuk tajuk, satu lagi untuk pautan, yang ketiga untuk amaran, digunakan dengan cara yang sama di mana-mana.</p>
      <p>Perihalkannya dengan bukti visual: apa yang ditekankan, melalui dimensi warna yang mana, dan berbanding apa.</p>
    `,
    cam: { target: [ST.emph, 2.2, 0], az: -4, el: 8, dist: 48 }, lit: 'accent', look: { uni: 0 }, scene: 'emph',
    fig: "Satu aksen, titik fokus",
  },
  {
    kicker: '3.9', title: "Warna untuk kesatuan dan suasana", sub: "palet terhad, diulang",
    body: `
      <p class="lede">Mengulang warna mengikat bahagian-bahagian sesebuah karya. Palet keseluruhan menetapkan suasananya.</p>
      <p>Pada halaman ini sembilan rupa mengambil satu keluarga rona, biru pada ${M.UNITY.length} nilai berbeza, dan aksen merah kekal. Biru yang berulang memberi <b>kesatuan</b>. Nilai yang berubah memberi <b>kepelbagaian</b> di dalamnya. Merah masih memimpin mata, kini dengan daya lebih besar, kerana ia satu-satunya rona panas dalam reka bentuk sejuk.</p>
      <ul>
        <li><b>Palet terhad</b>: beberapa warna, serta tint, shade dan tonnya, digunakan di seluruh karya.</li>
        <li><b>Pengulangan</b>: setiap warna penting muncul di lebih daripada satu tempat, supaya mata bergerak antaranya (inilah <b>irama</b> dan <b>gerakan</b>).</li>
        <li><b>Campuran bersama</b>: sedikit satu warna dicampur ke dalam semua yang lain menarik warna-warna itu mendekati satu sama lain.</li>
      </ul>
      <p><b>Suasana</b> datang daripada ketiga-tiga dimensi bersama. Rona sejuk, ketepuan rendah dan nilai yang dekat terasa tenang atau sayu. Rona panas, ketepuan tinggi dan kontras nilai yang kuat terasa bertenaga atau tegang. Makna juga bergantung pada budaya dan konteks: putih dipakai untuk perkahwinan dalam sesetengah budaya dan untuk berkabung dalam budaya lain.</p>
      <p>Merentasi Sustained Investigation, palet boleh menjadi salah satu benang yang menjadikan 15 imej dibaca sebagai satu inkuiri, dan perubahan palet yang disengajakan ialah bukti nampak bagi eksperimen dan semakan semula.</p>
    `,
    cam: { target: [ST.emph, 2.2, 0], az: -4, el: 8, dist: 48 }, lit: 'layout', look: { uni: 1 }, scene: 'emph',
    fig: "Satu keluarga rona, satu aksen",
  },
  {
    kicker: '3.10', title: "Skrin dan cetakan", sub: "RGB, CMYK dan gamut",
    body: `
      <p class="lede">Warna pada skrin dan warna yang sama pada kertas dihasilkan dengan cara bertentangan, dan julatnya tidak sama.</p>
      <ul>
        <li><b>Skrin</b> mencampur cahaya (aditif, RGB). Setiap piksel menetapkan merah, hijau dan biru, masing-masing kepada satu daripada ${M.LEVELS} aras dalam warna 8-bit biasa: ${M.LEVELS}<sup>3</sup> = ${M.COMBOS.toLocaleString('en-US')} gabungan. Warna sering ditulis dalam heksadesimal, dua digit setiap satu untuk merah, hijau dan biru.</li>
        <li><b>Cetakan</b> mencampur dakwat (subtraktif, CMYK). Titik kecil sian, magenta, kuning dan hitam, dalam corak yang dipanggil <b>separuh ton</b>, bercampur dalam mata.</li>
      </ul>
      <p><b>Gamut</b> sesuatu peranti ialah julat warna yang boleh dihasilkannya semula. Rajah skema melukis setiap warna yang boleh kita lihat sebagai garis luar. Di dalamnya ialah segi tiga warna yang boleh dicampur oleh cahaya RGB skrin, dan di dalamnya lagi kawasan lebih kecil yang boleh dicetak oleh mesin cetak CMYK. Titik merah ialah warna skrin. Selagi ia berada di dalam kawasan cetakan, ia tercetak seperti yang dilihat. Apabila ia keluar, pencetak terpaksa menggantikannya dengan warna terdekat yang boleh dihasilkan, dan warna skrin yang terang menjadi lebih kusam.</p>
      <p>Dalam praktik, tukar fail untuk cetakan kepada CMYK lebih awal, dan pratonton dengan soft-proofing atau amaran gamut. Jangkakan biru, hijau dan jingga yang cemerlang kehilangan sedikit keamatan.</p>
      <p>Untuk portfolio, arahnya terbalik. Pembaca memberi skor pada imej di skrin, jadi ambil gambar setiap karya dalam cahaya sekata, dan betulkan imej sehingga warnanya sepadan dengan karya.</p>
    `,
    cam: { target: [ST.gamut, 1.6, 0], az: -4, el: 6, dist: 40 }, lit: 'cmyk', look: {}, scene: 'gamut',
    fig: "Apa yang tercetak, daripada apa yang dipaparkan",
  },
];

const sch = () => [...M.FAR, ...M.NEAR].map(k => M.SCHEMES[k]);
export const PLATES = {
  swatch: { text: "Swatch: jubin kelabu dengan selaput rona dari merah mengelilingi hingga biru, dan putih serta hitam, di atasnya. Setiap warna dalam gelung ialah campuran sebenar daripada semua itu.", facts: s => { const d = dims(s); return [['hue', d.sat < 0.02 ? "tiada (kelabu)" : d.name], ['lightness', `L* ${r(d.L)}`], ['saturation', pc(d.sat)]]; } },
  hueDial: { text: "Rona: keluarga warna, sebagai kedudukan pada roda.", facts: s => [["menunjuk ke", dims(s).name], ["sedang berubah", dims(s).phase]] },
  valueScale: { text: `Nilai: skala ${M.STEPS} langkah daripada hampir hitam ke putih, dibuat daripada filem dakwat di atas kertas putih.`, facts: s => [["petak warna pada langkah", M.stepAt(dims(s).L).toFixed(1)], ["langkah 1", `L* ${r(M.STEP_L[0])}`], [`step ${M.STEPS}`, `L* ${r(M.STEP_L[M.STEPS - 1])}`]] },
  satStrip: { text: "Ketepuan: rona semasa pudar menjadi kelabu yang bernilai sama. Kelabu di bawah selaputnya dicampur supaya sepadan dengan rona dari segi kecerahan.", facts: s => [['now', pc(dims(s).sat)], ['hue', dims(s).name], ['grey', `L* ${r(dims(s).hueL)}`]] },
  wheel: { text: `Roda pelukis: ${M.N} rona, kuning di atas.`, facts: s => { const k = M.cycle(s, 'wheel', 3).k; return [['lifted', `${M.ORDERS[k]} hues`], ["ia ialah", M.ofOrder(k).map(M.hue).join(', ')]]; } },
  mixlines: { text: "Setiap garisan menyambung satu rona kepada satu daripada dua rona yang dicampurkan untuk menghasilkannya.", facts: () => M.ofOrder(1).map(i => [M.hue(i), M.parents(i).map(M.hue).join(' + ')]) },
  wheel2: { text: "Roda yang sama. Skema ialah satu set kedudukan padanya, jadi ia berfungsi dengan cara yang sama dari mana-mana rona permulaan.", facts: () => [["langkah mengelilingi", `${M.N}, ${M.DEG}° setiap satu`]] },
  scheme: { text: "Bentuk skema: garis melalui pusat, segi tiga sempit, segi tiga sekata, lengkok pendek, atau satu kedudukan.", facts: () => sch().map(x => [x.name, x.at.map(M.hue).join(', ')]) },
  tints: { text: "Tint: merah dengan putih ditambah, lebih cerah dan lebih lembut pada setiap langkah.", facts: () => M.AMOUNTS.map((a, j) => [`+${pc(a)} putih`, `L* ${r(M.MIX_L[0][j])}`]) },
  shades: { text: "Shade: merah dengan hitam ditambah, lebih gelap pada setiap langkah.", facts: () => M.AMOUNTS.map((a, j) => [`+${pc(a)} hitam`, `L* ${r(M.MIX_L[1][j])}`]) },
  tones: { text: "Ton: merah dengan kelabu yang sama nilainya ditambah. Ketepuan menurun sedangkan nilai hampir tidak bergerak.", facts: () => M.AMOUNTS.map((a, j) => [`+${pc(a)} kelabu`, `L* ${r(M.MIX_L[2][j])}`]) },
  additive: { text: "Cahaya merah, hijau dan biru pada hitam. Di tempat ia bertindih ia bertambah: lebih cerah, ke arah putih.", facts: s => [['overlapping', M.allOn(mixD(s)) ? "ketiga-tiganya" : M.pairOn(mixD(s)) ? "berpasangan" : "belum"], ...M.ADD.pairs.map((p, i) => [`${M.ADD.names[i]} + ${M.ADD.names[(i + 1) % 3]}`, p]), ["ketiga-tiganya", M.ADD.all]] },
  subtractive: { text: "Dakwat sian, magenta dan kuning pada putih. Setiap satu menyerap sebahagian cahaya; bersama ia menyerap lebih banyak: lebih gelap, ke arah hitam.", facts: () => [["sian menyerap", 'red'], ["magenta menyerap", 'green'], ["kuning menyerap", 'blue'], ...M.SUB.pairs.map((p, i) => [`${M.SUB.names[i]} + ${M.SUB.names[(i + 1) % 3]}`, p]), ["ketiga-tiganya", M.SUB.all]] },
  plane: { text: "Satah gambar: permukaan rata tempat petak warna sebenarnya berada.", facts: () => [["kedalaman sebenar", 'none']] },
  warm: { text: "Swatch panas (jingga, merah) dan bayangan yang menunjukkan di mana ia kelihatan berada: di hadapan satah.", facts: s => [["kelihatan datang ke hadapan", `${(M.TEMP.depth * M.tempU(M.U(s, 'temp'))).toFixed(1)} unit (ilustrasi)`]] },
  cool: { text: "Petak warna sejuk (biru pucat, biru) dan bayangannya di belakang satah.", facts: () => [["tends to", 'recede']] },
  grounds: { text: "Dua latar: hitam di kiri, putih di kanan.", facts: () => [['black', `L* ${r(M.L.ink)}`], ['white', `L* ${r(M.L.paper)}`]] },
  inners: { text: "Petak-petak kecil. Pada halaman pertama ia satu kelabu; pada halaman kedua, dua kelabu yang berbeza.", facts: () => [["satu kelabu", `L* ${r(M.ALB_L[0][0])}`], ["dua kelabu", `L* ${r(M.ALB_L[1][0])} dan ${r(M.ALB_L[1][1])}`]] },
  bridge: { text: "Jambatan: jalur cat yang sama dengan setiap petak, bercantum merentasi latar. Ia menunjukkan apa yang disembunyikan oleh mata.", facts: s => [['now', M.bridgeU(M.U(s, 'albers')) > 0.5 ? 'joined' : 'apart']] },
  before: { text: "Palet tiga rona pada nilai yang hampir sama (hipotesis). Dalam skala kelabu ia runtuh.", facts: () => M.BEFORE.map(p => [p.name, `L* ${r(p.L)}`]) },
  after: { text: "Rona yang sama, disemak semula: biru dipecahkan kepada shade yang dalam dan tint yang pucat (hipotesis).", facts: () => M.AFTER.map(p => [p.name, `L* ${r(p.L)}`]) },
  scan: { text: "Penapis skala kelabu yang melalui palet: ia mengekalkan nilai setiap warna dan membuang rona serta ketepuannya.", facts: () => [["sebelum: sebaran", `${r(M.spread(M.BEFORE))}`], ["selepas: sebaran", `${r(M.spread(M.AFTER))}`]] },
  layout: { text: "Sembilan rupa pada satu halaman. Kelabu pada satu halaman; pada halaman seterusnya, satu keluarga biru pada sembilan nilai.", facts: () => [["filem biru", M.UNITY.map(pc).join(', ')]] },
  accent: { text: "Aksen: satu-satunya warna panas yang tepu, jadi mata pergi ke situ dahulu.", facts: s => [["kini pada", `rupa ${M.ACCENT[M.cycle(s, 'emph', M.ACCENT.length).k] + 1} daripada ${M.SHAPES.length}`]] },
  visible: { text: "Setiap warna yang boleh dilihat manusia, sebagai garis luar (skema, bukan ukuran).", facts: () => [['contains', "kedua-dua gamut"]] },
  rgb: { text: "Gamut skrin: warna yang boleh dicampur oleh cahaya merah, hijau dan birunya. Sudutnya ialah tiga warna primer.", facts: () => [["gabungan, 8-bit", M.COMBOS.toLocaleString('en-US')]] },
  cmyk: { text: "Gamut cetakan: apa yang boleh dicetak oleh dakwat sian, magenta, kuning dan hitam. Ia lebih kecil daripada gamut skrin (skema).", facts: s => [["titik merah", M.inside(M.CMYK, M.gamutDot(M.U(s, 'gamut'))) ? "di dalam: tercetak seperti yang dilihat" : "di luar: beralih ke warna terdekat yang boleh dicetak"]] },
  swatchDot: { text: "Warna pada skrin, berkeliaran dalam gelung. Titik kelabu ialah rupa cetakannya.", facts: s => [["dalam RGB", M.inside(M.RGB, M.gamutDot(M.U(s, 'gamut'))) ? 'yes' : 'no'], ["dalam CMYK", M.inside(M.CMYK, M.gamutDot(M.U(s, 'gamut'))) ? 'yes' : 'no']] },
};

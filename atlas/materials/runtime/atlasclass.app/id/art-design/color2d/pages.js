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
    kicker: "Bab 3", title: "Warna", sub: "rona, nilai gelap-terang, saturasi, pencampuran, dan interaksi",
    body: `
      <p class="lede">Warna sering menjadi hal pertama yang diperhatikan pengamat dan yang paling sulit dikendalikan, karena sebuah warna tidak pernah terlihat sendirian: warna berubah menurut cahaya, permukaan tempatnya berada, dan setiap warna di sampingnya.</p>
      <p>Setiap warna dapat dijelaskan dengan tiga kualitas yang terpisah. <b>Rona</b> (hue) adalah keluarga warnanya, yaitu posisi pada roda warna. <b>Nilai</b> (value) adalah seberapa terang atau gelapnya. <b>Saturasi</b> (disebut juga intensitas atau kroma) adalah seberapa murni atau seberapa kelabu warna itu. Gambar ini mengubah satu kualitas dalam satu waktu. Pertama, rona bergerak mengelilingi roda dari merah ke biru. Lalu biru memudar menjadi abu-abu dengan nilai yang sama. Terakhir, merah dicerahkan dengan putih dan digelapkan dengan hitam. Perhatikan ketiga penunjuk: hanya satu yang bergerak pada satu waktu.</p>
      <p>Gambar ini melukis setiap rona pada roda dengan warnanya sendiri. Tint, shade, dan tone digambar sebagai lapisan tipis transparan di atas sebuah ubin (putih, abu-abu, atau hitam), sehingga masing-masing adalah campuran yang sebenarnya.</p>
      <p>Bab ini membahas tiga dimensi warna; roda warna dan hubungan-hubungan yang digambar di atasnya; tint, shade, dan tone; pencampuran cahaya dan pencampuran tinta; warna hangat dan dingin; cara warna saling memengaruhi (Josef Albers, <i>Interaction of Color</i>, 1963); nilai di dalam warna; warna untuk penekanan, kesatuan, dan suasana; serta warna di layar dibandingkan dengan di cetakan.</p>
      <p>Warna adalah salah satu keterampilan 2-D dalam rubrik AP, bersama garis, bentuk, nilai, penekanan, kontras, dan lainnya. Tidak ada ujian tertulis. Penilai menilai warna dalam karyamu: pada baris D rubrik Sustained Investigation, dan sebagai bagian dari satu skor Selected Works. Kerangka kursus memberikan contoh ini untuk menjelaskan sebuah keterampilan: fokus pada warna dalam sebuah desain grafis, “using words to describe how skillful use of color emphasizes shapes that are integral to the design concept.”</p>`,
    cam: { target: [ST.dims - 0.4, 2.6, 0], az: -6, el: 6, dist: 50 }, lit: 'swatch', look: {}, scene: 'dims',
    fig: "Satu warna, tiga tombol putar",
  },
  {
    kicker: '3.1', title: "Rona, nilai, dan saturasi", sub: "tiga dimensi terpisah dari setiap warna",
    body: `
      <p class="lede">Warna bukan satu kualitas. Warna terdiri dari tiga, dan masing-masing dapat berubah sementara dua yang lain tetap.</p>
      <ul>
        <li><b>Rona</b>: keluarga warna, seperti merah, biru-hijau, atau kuning-jingga, dan posisinya pada roda. Putih, hitam, dan abu-abu tidak punya rona. Semuanya adalah <b>warna netral</b> (akromatik).</li>
        <li><b>Nilai</b>: terang atau gelapnya. <b>Skala nilai</b> berjalan bertahap dari hitam sampai putih; skala pada gambar ini punya ${M.STEPS}. Setiap rona punya nilainya sendiri. Kuning murni itu terang dan ungu murni itu gelap.</li>
        <li><b>Saturasi</b>, disebut juga <b>intensitas</b> atau <b>kroma</b>: seberapa cerah sebuah warna, dari rona murni sampai abu-abu dengan nilai yang sama. Warna dengan saturasi rendah tampak redup, kusam, atau kelabu.</li>
      </ul>
      <p>Gambar ini mengukur warnanya sendiri pada skala kecerahan 0–100 (${Ls}, 0 hitam, 100 putih). Warna merahnya ${Ls} ${r(M.L.red)} dan warna birunya ${Ls} ${r(M.L.blue)}. Keduanya berada di antara langkah 4 dan 5 (${step(M.L.red)} dan ${step(M.L.blue)}). Keduanya rona yang berbeda dengan nilai hampir sama, sehingga penunjuk nilai berakhir di tempat ia mulai saat rona berayun dari yang satu ke yang lain. Di tengah jalan nilainya turun sedikit, karena warna-warna ungu di antara keduanya lebih gelap (ungu adalah ${Ls} ${r(M.L.violet)}). Ketika biru dikuras menjadi abu-abu, penunjuk nilai juga tetap di tempat: abu-abu itu ${Ls} ${r(M.L.grey)}.</p>
      <p>Pada cat, dimensi-dimensi ini lebih sulit dipisahkan. Menambah putih menaikkan nilai tetapi juga menurunkan saturasi. Untuk menurunkan saturasi saja, campurkan abu-abu dengan nilai yang sama, atau sedikit warna komplemen dari rona itu. Sistem warna Albert Munsell (1905) menamai setiap warna dengan tiga koordinat ini: rona, nilai, dan kroma.</p>
      <p>Dalam tulisanmu, sebutkan dimensi yang kamu ubah. “Saya menurunkan saturasi latar belakang agar sosok merah itu menonjol” adalah bukti sebuah keterampilan. “Saya memakai warna-warna yang mencolok” bukan.</p>`,
    cam: { target: [ST.dims - 0.4, 2.0, 0], az: -4, el: 8, dist: 48 }, lit: 'hueDial', look: {}, scene: 'dims',
    fig: "Rona, nilai, saturasi",
  },
  {
    kicker: '3.2', title: "Roda warna", sub: "rona primer, sekunder, dan tersier",
    body: `
      <p class="lede">Roda warna melengkungkan spektrum menjadi lingkaran, sehingga setiap rona berada di antara dua rona yang dapat dicampur untuk membentuknya. Isaac Newton menggambar lingkaran warna pertama dalam <i>Opticks</i> (1704).</p>
      <p>Roda pelukis, yang dipakai dalam pelajaran seni, punya ${M.N} rona:</p>
      <ul>
        <li><b>Primer</b>: ${M.ofOrder(0).map(M.hue).join(', ')}. Dalam model tradisional ini, warna primer tidak dapat dicampur dari rona lain, dan semua yang lain dicampur dari warna primer. Letaknya berjarak sama, sepertiga lingkaran dari satu ke yang lain.</li>
        <li><b>Sekunder</b>: ${M.ofOrder(1).map(i => `${M.hue(i)} (${M.parents(i).map(M.hue).join(' + ')})`).join(', ')}. Masing-masing dicampur dari dua warna primer dan terletak di tengah-tengah keduanya.</li>
        <li><b>Tersier</b>: ${M.ofOrder(2).map(M.hue).join(', ')}. Masing-masing mencampur satu warna primer dengan warna sekunder di sampingnya, dan namanya menyebut warna primer lebih dulu.</li>
      </ul>
      <p>Gambar ini mengangkat setiap tingkat secara bergiliran. Garis-garis tinta menghubungkan setiap rona dengan dua rona yang dicampur untuk membentuknya.</p>
      <p>Cahaya dan cetakan memakai warna primer yang lain: merah, hijau, dan biru untuk cahaya, serta sian, magenta, dan kuning untuk tinta (topik 3.5). Karena itu roda warna dalam program digital tersusun berbeda. Di sana, lawan merah adalah sian, bukan hijau. Pakailah roda yang dipakai mediummu, dan sebutkan roda itu ketika kamu menulis tentang sebuah skema warna.</p>`,
    cam: { target: [ST.wheel, 1.6, 0], az: -4, el: 10, dist: 54 }, lit: 'wheel', look: {}, scene: 'wheel',
    fig: "Primer, sekunder, tersier",
  },
  {
    kicker: '3.3', title: "Skema kontras", sub: "komplementer, split-komplementer, dan triadik",
    body: `
      <p class="lede">Skema warna adalah pilihan posisi di roda. Bentuk yang dibuat posisi-posisi itu, garis, segitiga sempit, atau segitiga sama sisi, memperkirakan seberapa besar kontras antarrona.</p>
      <ul>
        <li><b>Komplementer</b>: dua rona yang tepat berseberangan, berjarak ${M.steps(...S('comp').at)} langkah (${M.steps(...S('comp').at) * M.DEG}°): ${names('comp')}; biru dan oranye; kuning dan ungu. Ini kontras rona yang paling kuat. Berdampingan, warna komplementer membuat satu sama lain tampak lebih intens. Jika dicampur pada cat, keduanya saling menetralkan menjadi abu-abu atau cokelat.</li>
        <li><b>Split-komplementer</b>: satu rona dan dua rona di kiri-kanan komplemennya: ${names('split')}. Skema ini mempertahankan sebagian besar kontras dengan ketegangan lebih sedikit.</li>
        <li><b>Triadik</b>: tiga rona berjarak sama, ${M.steps(S('triad').at[0], S('triad').at[1])} langkah (${M.steps(S('triad').at[0], S('triad').at[1]) * M.DEG}°): ${names('triad')}, yaitu warna primer, atau oranye, hijau, dan ungu. Skema ini hidup dan seimbang.</li>
      </ul>
      <p>Gambar ini mengacu setiap skema pada merah dan menggambar bentuknya. Putar bentuk itu dan hubungan yang sama berlaku untuk rona awal mana pun.</p>
      <p>Skema adalah rencana, bukan jaminan. Dua warna komplementer dalam jumlah sama pada saturasi penuh akan bersaing merebut perhatian. Kebanyakan desain yang kuat membiarkan satu rona mendominasi, memakai yang lain pada area lebih kecil, dan memvariasikan nilai serta saturasinya. Pemakaian <b>proporsi</b> inilah yang dilihat penilai sebagai keterampilan.</p>
    `,
    cam: { target: [ST.scheme + 0.6, 1.6, 0], az: -4, el: 10, dist: 56 }, lit: 'scheme', look: { near: 0 }, scene: 'scheme',
    fig: "Berseberangan dan berjarak sama",
  },
  {
    kicker: '3.3', title: "Skema berdekatan", sub: "analogus dan monokromatik",
    body: `
      <p class="lede">Pendekatan sebaliknya memilih rona yang berdekatan di roda. Skema ini mudah menyatukan sebuah karya, tetapi butuh kontras nilai agar tetap terbaca.</p>
      <ul>
        <li><b>Analogus</b>: dua sampai empat rona bertetangga di roda, seperti ${names('analog')}. Rona-rona ini punya induk yang sama, jadi tampak serasi dan tenang. Skema analogus umum pada lanskap (hijau, kuning-hijau, biru-hijau) dan pada desain yang harus terasa menyatu.</li>
        <li><b>Monokromatik</b>: satu rona dengan tint, shade, dan tone-nya, seperti tangga merah pada gambar. Kesatuan sudah tertanam. Kontras harus datang dari nilai, saturasi, tekstur, dan skala.</li>
      </ul>
      <p>Skema <b>akromatik</b> tidak memakai rona sama sekali: hitam, putih, dan abu-abu. Skema netral dengan satu aksen, desain abu-abu dengan satu warna merah, menggabungkan ketenangan skema berdekatan dengan titik fokus yang kuat (topik 3.9).</p>
      <p>Skema berdekatan gagal dengan cara yang bisa diduga. Jika semua rona punya nilai yang sama, bentuk-bentuknya melebur, dan dari seberang ruangan, atau pada gambar portofolio yang kecil, karya itu terbaca sebagai satu bidang datar. Periksa dalam skala abu-abu (topik 3.8).</p>
    `,
    cam: { target: [ST.scheme + 1.6, 1.6, 0], az: -4, el: 10, dist: 60 }, lit: 'scheme', look: { near: 1 }, scene: 'scheme',
    fig: "Tetangga dan satu rona",
  },
  {
    kicker: '3.4', title: "Tint, shade, dan tone", sub: "satu rona dengan putih, hitam, atau abu-abu",
    body: `
      <p class="lede">Setiap rona punya satu keluarga warna lengkap, yang dibuat dengan mencampurkan warna netral.</p>
      ${tbl(['add', 'name', "apa yang berubah", `${Ls} merah, 0% → ${pc(M.AMOUNTS.at(-1))} ditambahkan`], M.MIXES.map((m, i) => [m.adds, m.name.toLowerCase().replace(/s$/, ''), m.does, `${r(M.MIX_L[i][0])} → ${r(M.MIX_L[i].at(-1))}`]))}
      <ul>
        <li><b>Tint</b> adalah rona ditambah putih: lebih terang dan lebih lembut. Warna pastel adalah tint.</li>
        <li><b>Shade</b> adalah rona ditambah hitam: lebih gelap. Hitam bisa mematikan sebuah rona, jadi banyak pelukis menggelapkan warna dengan komplemennya atau tetangga yang lebih gelap.</li>
        <li><b>Tone</b> adalah rona ditambah abu-abu: lebih kusam. Jika abu-abunya sama nilainya dengan rona itu, seperti abu-abu pada gambar yang sama dengan merahnya, hanya saturasi yang berubah. Baris tone menjaga ${Ls}-nya di sekitar ${r(M.L.red)} sepanjang baris.</li>
      </ul>
      <p>Gambar ini mengangkat satu ubin pada satu waktu di sepanjang tiap baris dan menampilkan keterangannya.</p>
      <p>Di layar, penggeser HSB (hue, saturation, brightness) melakukan pekerjaan yang sama. Menurunkan saturasi pada kecerahan penuh menghasilkan tint. Menurunkan kecerahan menghasilkan shade. Menurunkan saturasi pada kecerahan menengah menghasilkan tone.</p>
      <p>Palet yang dibangun dari satu atau dua rona beserta tint, shade, dan tone-nya tampak disengaja. Warna yang langsung diperas dari tabung sering tampak seolah berasal dari karya yang berbeda.</p>
    `,
    cam: { target: [ST.tts - 0.6, 1.2, 0], az: -6, el: 10, dist: 52 }, lit: 'tones', look: {}, scene: 'tts',
    fig: "Merah dengan putih, hitam, abu-abu",
  },
  {
    kicker: '3.5', title: "Mencampur cahaya, mencampur tinta", sub: "aditif (RGB) dan subtraktif (CMY + K)",
    body: `
      <p class="lede">Warna dicampur dengan dua cara yang berlawanan, tergantung apakah kamu menambah cahaya atau mengambilnya.</p>
      <p><b>Pencampuran aditif</b> adalah mencampur cahaya. Mulailah dalam gelap dan tambahkan cahaya berwarna: merah, hijau, dan biru adalah warna primernya. ${M.ADD.names.map((n, i) => `${i ? n : n[0].toUpperCase() + n.slice(1)} dan ${M.ADD.names[(i + 1) % 3]} menghasilkan ${M.ADD.pairs[i]}`).join('; ')}. Ketiganya bersama membentuk putih. Setiap piksel layar adalah tiga lampu kecil, merah, hijau, dan biru.</p>
      <p><b>Pencampuran subtraktif</b> adalah mencampur pigmen, pewarna, atau tinta. Mulailah dengan kertas putih, yang memantulkan semua cahaya. Setiap tinta menyerap, atau mengurangi, sebagian cahaya itu: sian menyerap merah, magenta menyerap hijau, dan kuning menyerap biru. ${M.SUB.names.map((n, i) => `${i ? n : n[0].toUpperCase() + n.slice(1)} dan ${M.SUB.names[(i + 1) % 3]} menghasilkan ${M.SUB.pairs[i]}`).join('; ')}. Ketiganya bersama seharusnya membentuk hitam. Pada kenyataannya hasilnya cokelat gelap yang keruh, sehingga percetakan menambahkan tinta hitam, yang disebut <b>K</b> (dari “key”). Itulah <b>CMYK</b>.</p>
      <p>Pada gambar ini, ketiga cahaya benar-benar bertambah di atas hitam dan ketiga tinta benar-benar berkalikan di atas putih, sehingga setiap tumpang tindih menunjukkan warna yang dihasilkannya.</p>
      <p>Roda merah–kuning–biru milik pelukis adalah model subtraktif yang disederhanakan. Setiap pigmen menyerap sebagian cahaya, sehingga setiap pigmen yang ditambahkan ke campuran membuatnya lebih kusam dan lebih gelap. Campuran banyak cat akhirnya menjadi lumpur.</p>`,
    cam: { target: [ST.mix, 1.4, 0], az: -4, el: 8, dist: 52 }, lit: 'additive', look: {}, scene: 'mix',
    fig: "Cahaya menambah, tinta mengurangi",
  },
  {
    kicker: '3.6', title: "Hangat dan dingin", sub: "suhu warna; maju dan mundur",
    body: `
      <p class="lede">Rona terasa hangat atau dingin, dan perasaan itu mengubah seberapa jauh rona tampak.</p>
      <ul>
        <li>Rona <b>hangat</b> adalah merah, oranye, dan kuning: warna api dan matahari.</li>
        <li>Rona <b>dingin</b> adalah biru, hijau, dan ungu: warna air, bayangan, dan jarak.</li>
      </ul>
      <p>Suhu bersifat relatif. Merah-ungu tampak dingin di samping oranye dan hangat di samping biru, dan bahkan abu-abu condong hangat atau dingin tergantung tetangganya.</p>
      <p>Warna yang hangat, jenuh, dan berkontras tinggi cenderung <b>maju</b>: tampak keluar dari bidang gambar. Warna dingin yang kusam dengan nilai dekat dengan sekelilingnya cenderung <b>mundur</b>. Pelukis lanskap memakainya sebagai <b>perspektif atmosferik</b>: bukit yang jauh dilukis lebih biru, lebih terang, dan kurang jenuh dibanding yang dekat. Pada gambar, setiap contoh warna sebenarnya berada di bidang gambar. Bayangannya menunjukkan di mana masing-masing tampak berada.</p>
      <p>Suhu juga menentukan suasana. Palet hangat biasanya terbaca bersemangat, mendesak, atau akrab; palet dingin sebagai tenang, jauh, atau dingin. Ini kecenderungan, bukan aturan. Konteks, nilai, dan saturasi bisa membaliknya.</p>
    `,
    cam: { target: [ST.temp, 2.2, 0], az: -38, el: 14, dist: 56 }, lit: 'warm', look: {}, scene: 'temp',
    fig: "Hangat maju, dingin mundur",
  },
  {
    kicker: '3.7', title: "Warna itu relatif", sub: "kontras simultan",
    body: `
      <p class="lede">Cat yang sama bisa tampak seperti dua warna berbeda. Setiap warna dilihat berdampingan dengan tetangganya, dan tetangga itu mengubahnya.</p>
      <p>Josef Albers, yang mengajar di Bauhaus, Black Mountain College, dan Yale, membangun kuliah warnanya di atas gagasan ini. Dalam <i>Interaction of Color</i> (1963) ia berpendapat bahwa warna hampir tidak pernah dilihat sebagaimana wujud fisiknya, dan ia mengajar lewat latihan dengan lembaran kertas berwarna, bukan lewat aturan. Gambar ini mengulang latihannya yang paling terkenal: satu abu-abu (${Ls} ${r(M.ALB_L[0][0])}) di atas hitam dan di atas putih. Di atas hitam tampak lebih terang. Di atas putih tampak lebih gelap. Jembatan dari abu-abu yang sama yang bergeser di antara keduanya membuktikan bahwa itu satu warna.</p>
      <p>Inilah <b>kontras simultan</b>, yang dijelaskan oleh kimiawan Michel-Eugène Chevreul pada 1839. Sebuah warna mendorong tetangganya ke arah kebalikan dirinya:</p>
      <ul>
        <li>pada nilai: latar gelap membuat warna tampak lebih terang, dan latar terang membuatnya tampak lebih gelap;</li>
        <li>pada rona: abu-abu di latar merah mendapat sedikit nuansa hijau, komplemen merah;</li>
        <li>pada saturasi: warna kusam tampak lebih cerah di antara abu-abu dan lebih kusam di antara warna-warna hidup.</li>
      </ul>
      <p>Karena itu nilailah sebuah warna di tempat ia akan dilihat, di samping tetangganya. Contoh warna yang dicampur di palet dan dinilai di sana akan tampak berbeda pada karya.</p>
    `,
    cam: { target: [ST.albers, 1.6, 0], az: -4, el: 6, dist: 48 }, lit: 'inners', look: { two: 0 }, scene: 'albers',
    fig: "Satu abu-abu, dua latar",
  },
  {
    kicker: '3.7', title: "Dua warna yang tampak seperti satu", sub: "latihan Albers dibalik",
    body: `
      <p class="lede">Jika sebuah latar bisa membuat satu warna tampak seperti dua, latar juga bisa membuat dua warna tampak seperti satu.</p>
      <p>Di sini kotak-kotak kecil itu abu-abu yang berbeda. Yang kiri lebih gelap (${Ls} ${r(M.ALB_L[1][0])}) dan yang kanan lebih terang (${Ls} ${r(M.ALB_L[1][1])}). Yang lebih gelap berada di atas hitam, yang mencerahkannya. Yang lebih terang berada di atas putih, yang menggelapkannya. Masing-masing terdorong ke tengah, dan keduanya tampak berdekatan. Hanya jembatan, jalur tiap abu-abu yang disambung tepi ke tepi, yang menunjukkan seberapa jauh keduanya berbeda.</p>
      <p>Murid-murid Albers mengerjakan latihan seperti ini dengan kertas berwarna: satu warna dibuat tampak seperti dua, dua warna dibuat tampak seperti satu, kertas buram disusun agar tampak transparan. Keterampilan 2D dalam rubrik mencakup <b>opasitas</b> dan <b>transparansi</b>, dan keduanya bisa dibangun hanya dari warna datar.</p>
      <p>Efek yang berkaitan adalah <b>pencampuran optik</b>. Goresan kecil dua warna yang diletakkan berdampingan berbaur di mata dari kejauhan, seperti titik-titik pada gambar cetak.</p>
      <p>Artinya untuk revisi: ketika sebuah warna “terasa salah,” perbaikannya sering berupa perubahan pada tetangganya, bukan pada warna itu sendiri.</p>
    `,
    cam: { target: [ST.albers, 1.6, 0], az: -4, el: 6, dist: 48 }, lit: 'bridge', look: { two: 1 }, scene: 'albers',
    fig: "Dua abu-abu, satu tampilan",
  },
  {
    kicker: '3.8', title: "Nilai di dalam warna", sub: "memeriksa palet dalam skala abu-abu",
    body: `
      <p class="lede">Rona mendapat perhatian, tetapi nilai gelap-terang yang mengerjakan sebagian besar tugasnya. Sebuah desain terbaca, dari jauh dan dalam foto kecil, lewat bagian terang dan gelapnya.</p>
      <p>Gambar ini memeriksa dua palet rekaan dengan mengubahnya menjadi skala abu-abu, seperti yang akan ditunjukkan fotokopi hitam-putih.</p>
      ${tbl(['palette', "warna dan " + Ls, 'spread'], [['before', M.BEFORE.map(p => `${p.name} ${r(p.L)}`).join(', '), r(M.spread(M.BEFORE))], ['after', M.AFTER.map(p => `${p.name} ${r(p.L)}`).join(', '), r(M.spread(M.AFTER))]])}
      <p>Palet pertama punya tiga warna yang jelas berbeda tetapi hampir lenyap menjadi satu abu-abu: selisih keterangannya hanya ${r(M.spread(M.BEFORE))} poin. Di tempat merah dan biru bernilai sama bertemu, tepinya tampak bergetar, karena mata melihat perubahan rona tetapi tidak menemukan tepi pada nilai. Palet yang direvisi mempertahankan ronanya dan merenggangkan nilainya sejauh ${r(M.spread(M.AFTER))} poin. Kini bentuk-bentuknya tetap menyatu juga dalam skala abu-abu.</p>
      <p>Untuk memeriksa palet, foto karya dalam mode hitam-putih, desaturasi salinannya di program penyunting, atau menyipitlah sampai rona memudar. Jika gambar berantakan, masalahnya ada di nilai, bukan rona. Rencanakan struktur nilai lebih dulu (skala sembilan tingkat di topik 3.1 adalah alatnya), baru pilih rona yang cocok.</p>
    `,
    cam: { target: [ST.grey, 1.8, 0], az: -4, el: 6, dist: 46 }, lit: 'before', look: {}, scene: 'grey',
    fig: "Palet, lalu abu-abunya",
  },
  {
    kicker: '3.9', title: "Warna untuk penekanan", sub: "satu aksen di antara warna netral",
    body: `
      <p class="lede">Mata pertama-tama menuju tempat dengan kontras terbesar. Warna adalah cara tercepat membuat tempat itu.</p>
      <p>Pada gambar, sembilan bentuk berbagi satu abu-abu, dan satu merah jenuh berpindah dari bentuk ke bentuk. Ke mana pun ia pergi, ia menjadi <b>titik fokus</b>. Bentuk dan ukurannya tidak berubah. Hanya warnanya.</p>
      <p>Cara membangun penekanan dengan warna:</p>
      <ul>
        <li><b>saturasi</b>: satu warna intens di antara warna kusam;</li>
        <li><b>rona</b>: komplemen yang diletakkan pada bidang lawannya, seperti oranye kecil dalam desain biru;</li>
        <li><b>suhu</b>: aksen hangat dalam desain dingin (ia juga maju);</li>
        <li><b>nilai</b>: kontras terang-gelap terkuat diletakkan di titik fokus.</li>
      </ul>
      <p>Penekanan bergantung pada <b>proporsi</b>. Area kecil warna intens bisa bertahan melawan area besar warna kusam. Beri aksen terlalu banyak area dan ia menjadi bidangnya. Dalam desain grafis, warna juga menentukan <b>hierarki</b>: satu warna untuk judul, satu untuk tautan, satu untuk peringatan, dipakai sama di mana-mana.</p>
      <p>Jelaskan dengan bukti visual: apa yang ditekankan, lewat dimensi warna yang mana, dan terhadap apa.</p>
    `,
    cam: { target: [ST.emph, 2.2, 0], az: -4, el: 8, dist: 48 }, lit: 'accent', look: { uni: 0 }, scene: 'emph',
    fig: "Satu aksen, titik fokus",
  },
  {
    kicker: '3.9', title: "Warna untuk kesatuan dan suasana", sub: "palet terbatas, diulang",
    body: `
      <p class="lede">Mengulang sebuah warna mengikat bagian-bagian karya. Palet keseluruhan menentukan suasananya.</p>
      <p>Di halaman ini sembilan bentuk memakai satu keluarga rona, biru pada ${M.UNITY.length} nilai yang berbeda, dan aksen merah tetap ada. Biru yang berulang memberi <b>kesatuan</b>. Nilai yang berubah-ubah memberi <b>variasi</b> di dalamnya. Merah tetap memandu mata, kini dengan tenaga lebih besar, karena ia satu-satunya rona hangat dalam desain yang dingin.</p>
      <ul>
        <li><b>Palet terbatas</b>: beberapa warna, beserta tint, shade, dan tone-nya, dipakai di seluruh karya.</li>
        <li><b>Pengulangan</b>: setiap warna penting muncul di lebih dari satu tempat, sehingga mata berpindah di antaranya (inilah <b>irama</b> dan <b>gerak</b>).</li>
        <li><b>Campuran bersama</b>: sedikit satu warna dicampurkan ke semua warna lain menarik mereka saling mendekat.</li>
      </ul>
      <p><b>Suasana</b> datang dari ketiga dimensi sekaligus. Rona dingin, saturasi rendah, dan nilai yang berdekatan terasa tenang atau muram. Rona hangat, saturasi tinggi, dan kontras nilai kuat terasa bersemangat atau tegang. Makna juga bergantung pada budaya dan konteks: putih dikenakan untuk pernikahan di sebagian budaya dan untuk berkabung di budaya lain.</p>
      <p>Sepanjang Sustained Investigation, palet bisa menjadi salah satu benang yang membuat 15 gambar terbaca sebagai satu penyelidikan, dan perubahan palet yang disengaja adalah bukti yang terlihat dari eksperimen dan revisi.</p>
    `,
    cam: { target: [ST.emph, 2.2, 0], az: -4, el: 8, dist: 48 }, lit: 'layout', look: { uni: 1 }, scene: 'emph',
    fig: "Satu keluarga rona, satu aksen",
  },
  {
    kicker: '3.10', title: "Layar dan cetak", sub: "RGB, CMYK, dan gamut",
    body: `
      <p class="lede">Warna di layar dan warna yang sama di kertas dibuat dengan cara yang berlawanan, dan keduanya tidak punya rentang yang sama.</p>
      <ul>
        <li><b>Layar</b> mencampur cahaya (aditif, RGB). Setiap piksel mengatur merah, hijau, dan biru, masing-masing pada salah satu dari ${M.LEVELS} tingkat dalam warna 8-bit biasa: ${M.LEVELS}<sup>3</sup> = ${M.COMBOS.toLocaleString('en-US')} kombinasi. Warna sering ditulis dalam heksadesimal, dua digit untuk masing-masing merah, hijau, dan biru.</li>
        <li><b>Cetak</b> mencampur tinta (subtraktif, CMYK). Titik-titik kecil sian, magenta, kuning, dan hitam, dalam pola yang disebut <b>halftone</b>, berbaur di mata.</li>
      </ul>
      <p><b>Gamut</b> sebuah perangkat adalah rentang warna yang bisa dihasilkannya. Gambar skematik ini menggambar semua warna yang bisa kita lihat sebagai garis luar terluar. Di dalamnya ada segitiga warna yang bisa dicampur lampu RGB layar, dan di dalamnya lagi daerah lebih kecil yang bisa dicetak mesin cetak CMYK. Titik merah adalah warna layar. Selama berada di dalam daerah cetak, ia tercetak seperti yang terlihat. Saat ia keluar, pencetak harus menggantinya dengan warna terdekat yang bisa dibuatnya, dan warna layar yang hidup menjadi lebih kusam.</p>
      <p>Dalam praktik, ubah berkas yang akan dicetak ke CMYK sejak awal, dan pratinjau dengan soft-proofing atau peringatan gamut. Perkirakan biru, hijau, dan oranye yang cemerlang kehilangan sebagian intensitasnya.</p>
      <p>Untuk portofolio, arahnya sebaliknya. Penilai menilai gambar di layar, jadi fotokan setiap karya dalam cahaya merata, dan koreksi gambarnya sampai warnanya cocok dengan karya.</p>
    `,
    cam: { target: [ST.gamut, 1.6, 0], az: -4, el: 6, dist: 40 }, lit: 'cmyk', look: {}, scene: 'gamut',
    fig: "Yang tercetak, dari yang tampil",
  },
];

const sch = () => [...M.FAR, ...M.NEAR].map(k => M.SCHEMES[k]);
export const PLATES = {
  swatch: { text: "Sampel warna: ubin abu-abu dengan lapisan tipis rona dari merah sampai biru, serta putih dan hitam, di atasnya. Setiap warna dalam putaran ini adalah campuran sebenarnya dari semua itu.", facts: s => { const d = dims(s); return [['hue', d.sat < 0.02 ? "tidak ada (abu-abu)" : d.name], ['lightness', `L* ${r(d.L)}`], ['saturation', pc(d.sat)]]; } },
  hueDial: { text: "Rona: keluarga warna, sebagai posisi pada roda.", facts: s => [["menunjuk", dims(s).name], ["sedang berubah", dims(s).phase]] },
  valueScale: { text: `Nilai: skala ${M.STEPS} tingkat dari hampir hitam ke putih, dibuat dari lapisan tinta di atas kertas putih.`, facts: s => [["contoh warna pada tingkat", M.stepAt(dims(s).L).toFixed(1)], ["tahap 1", `L* ${r(M.STEP_L[0])}`], [`step ${M.STEPS}`, `L* ${r(M.STEP_L[M.STEPS - 1])}`]] },
  satStrip: { text: "Saturasi: rona saat ini memudar menjadi abu-abu dengan nilainya sendiri. Abu-abu di bawah lapisan-lapisannya dicampur agar sesuai dengan rona dalam kecerahan.", facts: s => [['now', pc(dims(s).sat)], ['hue', dims(s).name], ['grey', `L* ${r(dims(s).hueL)}`]] },
  wheel: { text: `Roda pelukis: ${M.N} rona, kuning di bagian atas.`, facts: s => { const k = M.cycle(s, 'wheel', 3).k; return [['lifted', `${M.ORDERS[k]} hues`], ["yaitu", M.ofOrder(k).map(M.hue).join(', ')]]; } },
  mixlines: { text: "Tiap garis menghubungkan satu rona dengan salah satu dari dua rona asal campurannya.", facts: () => M.ofOrder(1).map(i => [M.hue(i), M.parents(i).map(M.hue).join(' + ')]) },
  wheel2: { text: "Roda yang sama. Skema adalah sekumpulan posisi di atasnya, sehingga bekerja sama dari rona awal mana pun.", facts: () => [["langkah mengelilingi", `${M.N}, masing-masing ${M.DEG}°`]] },
  scheme: { text: "Bentuk skema: garis melewati pusat, segitiga sempit, segitiga sama sisi, busur pendek, atau satu posisi.", facts: () => sch().map(x => [x.name, x.at.map(M.hue).join(', ')]) },
  tints: { text: "Tint: merah dengan tambahan putih, makin terang dan makin lembut di tiap langkah.", facts: () => M.AMOUNTS.map((a, j) => [`+${pc(a)} putih`, `L* ${r(M.MIX_L[0][j])}`]) },
  shades: { text: "Shade: merah dengan tambahan hitam, makin gelap di tiap langkah.", facts: () => M.AMOUNTS.map((a, j) => [`+${pc(a)} hitam`, `L* ${r(M.MIX_L[1][j])}`]) },
  tones: { text: "Tone: merah dengan tambahan abu-abu bernilai sama. Saturasi turun sementara nilai nyaris tidak bergerak.", facts: () => M.AMOUNTS.map((a, j) => [`+${pc(a)} abu-abu`, `L* ${r(M.MIX_L[2][j])}`]) },
  additive: { text: "Cahaya merah, hijau, dan biru di atas hitam. Di tempat tumpang tindih, cahayanya bertambah: lebih terang, menuju putih.", facts: s => [['overlapping', M.allOn(mixD(s)) ? "ketiganya" : M.pairOn(mixD(s)) ? "berpasangan" : "belum"], ...M.ADD.pairs.map((p, i) => [`${M.ADD.names[i]} + ${M.ADD.names[(i + 1) % 3]}`, p]), ["ketiganya", M.ADD.all]] },
  subtractive: { text: "Tinta sian, magenta, dan kuning di atas putih. Masing-masing menyerap sebagian cahaya; bersama-sama menyerap lebih banyak: lebih gelap, menuju hitam.", facts: () => [["sian menyerap", 'red'], ["magenta menyerap", 'green'], ["kuning menyerap", 'blue'], ...M.SUB.pairs.map((p, i) => [`${M.SUB.names[i]} + ${M.SUB.names[(i + 1) % 3]}`, p]), ["ketiganya", M.SUB.all]] },
  plane: { text: "Bidang gambar: permukaan datar tempat contoh-contoh warna sebenarnya berada.", facts: () => [["kedalaman nyata", 'none']] },
  warm: { text: "Sampel warna hangat (jingga, merah) dan bayangan yang menunjukkan tempat tampaknya mereka berada: di depan bidang.", facts: s => [["tampak maju", `${(M.TEMP.depth * M.tempU(M.U(s, 'temp'))).toFixed(1)} satuan (ilustrasi)`]] },
  cool: { text: "Contoh warna dingin (biru muda pucat, biru) dan bayangannya di belakang bidang.", facts: () => [["tends to", 'recede']] },
  grounds: { text: "Dua latar: hitam di kiri, putih di kanan.", facts: () => [['black', `L* ${r(M.L.ink)}`], ['white', `L* ${r(M.L.paper)}`]] },
  inners: { text: "Kotak-kotak kecil. Pada halaman pertama keduanya satu abu-abu; pada halaman kedua, dua abu-abu yang berbeda.", facts: () => [["satu abu-abu", `L* ${r(M.ALB_L[0][0])}`], ["dua abu-abu", `L* ${r(M.ALB_L[1][0])} dan ${r(M.ALB_L[1][1])}`]] },
  bridge: { text: "Jembatan: jalur dari cat yang sama dengan tiap kotak, disambung melintasi latar. Ia menunjukkan apa yang disembunyikan mata.", facts: s => [['now', M.bridgeU(M.U(s, 'albers')) > 0.5 ? 'joined' : 'apart']] },
  before: { text: "Palet tiga rona dengan nilai hampir sama (rekaan). Dalam skala abu-abu, palet ini runtuh.", facts: () => M.BEFORE.map(p => [p.name, `L* ${r(p.L)}`]) },
  after: { text: "Rona yang sama, setelah direvisi: biru dipecah menjadi shade tua dan tint pucat (rekaan).", facts: () => M.AFTER.map(p => [p.name, `L* ${r(p.L)}`]) },
  scan: { text: "Filter skala abu-abu melewati palet-palet itu: ia mempertahankan nilai tiap warna dan membuang rona serta saturasinya.", facts: () => [["sebelum: sebaran", `${r(M.spread(M.BEFORE))}`], ["sesudah: sebaran", `${r(M.spread(M.AFTER))}`]] },
  layout: { text: "Sembilan bentuk pada satu halaman. Abu-abu pada satu halaman; pada halaman berikutnya, satu keluarga biru dengan sembilan nilai.", facts: () => [["lapisan biru", M.UNITY.map(pc).join(', ')]] },
  accent: { text: "Aksen: satu-satunya warna hangat yang jenuh, sehingga mata menuju ke sana lebih dulu.", facts: s => [["kini pada", `bentuk ${M.ACCENT[M.cycle(s, 'emph', M.ACCENT.length).k] + 1} dari ${M.SHAPES.length}`]] },
  visible: { text: "Semua warna yang bisa dilihat manusia, sebagai garis luar (skematik, bukan hasil pengukuran).", facts: () => [['contains', "kedua gamut"]] },
  rgb: { text: "Gamut layar: warna yang bisa dicampur lampu merah, hijau, dan birunya. Sudut-sudutnya adalah tiga primer.", facts: () => [["kombinasi, 8-bit", M.COMBOS.toLocaleString('en-US')]] },
  cmyk: { text: "Gamut cetak: apa yang bisa dicetak tinta sian, magenta, kuning, dan hitam. Lebih kecil daripada gamut layar (skematik).", facts: s => [["titik merah", M.inside(M.CMYK, M.gamutDot(M.U(s, 'gamut'))) ? "di dalam: tercetak seperti terlihat" : "di luar: bergeser ke warna terdekat yang bisa dicetak"]] },
  swatchDot: { text: "Sebuah warna di layar, berkeliaran berulang-ulang. Titik abu-abu adalah hasil cetaknya.", facts: s => [["dalam RGB", M.inside(M.RGB, M.gamutDot(M.U(s, 'gamut'))) ? 'yes' : 'no'], ["dalam CMYK", M.inside(M.CMYK, M.gamutDot(M.U(s, 'gamut'))) ? 'yes' : 'no']] },
};

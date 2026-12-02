// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const n0 = M.n0;
const T = M.TODAI, A = M.ARMY, F = M.FORB, B = M.BORO, G = M.ANGKOR, L = M.LONG;

export const PAGES = [
  {
    kicker: "Unit 8", title: "Asia Selatan, Timur, dan Tenggara", sub: "300 SM–1980 M",
    body: `
      <p class="lede">Seni Asia dahulu dan kini bersifat global. ${M.UNIT.works} karya wajib unit ini terentang dari sebuah stupa Buddha di India tengah, yang mulai dibangun pada abad ketiga SM, hingga poster Tiongkok yang dicetak ratusan juta eksemplar pada 1960-an, dan berasal dari India, Tiongkok, Korea, Jepang, Kamboja, dan Jawa.</p>
      <p>Dua kekuatan mengalir melalui karya-karya itu. Agama: Buddha, Hindu, Dao, Konfusianisme, dan Shinto masing-masing memerlukan bentuk baru (stupa, kuil Hindu, ikon, taman Zen), dan sebagian besar unit ini dibuat untuk menopang keyakinan dan praktik. Dan pertukaran: Jalur Sutra lewat darat dan jalur laut musim membawa agama Buddha dari India ke Tiongkok, Korea, dan Jepang, membawa porselen Tiongkok ke barat, dan kemudian membawa Islam ke India serta cetakan Eropa kepada pelukis Mughal.</p>
      <p>Gambar ini menjalankan jam dari ${M.fmtYear(M.MAP.from)} hingga ${M.fmtYear(M.MAP.to)}: setiap karya muncul, ${red('red')}, di lokasinya ketika jam mencapai tahunnya. Karya yang berpindah-pindah (panji, vas, cetakan) diletakkan di tempat karya itu ditemukan atau dibuat.</p>
      <table class="data">
        <tr><th>topik</th><th></th><th>karya</th></tr>
        <tr><td>8.1</td><td>Bahan, proses, dan teknik</td><td>196, 204, 205, 210, 211</td></tr>
        <tr><td>8.2</td><td>Tujuan dan khalayak</td><td>192, 193, 194, 197, 200, 201, 202, 203, 206, 212</td></tr>
        <tr><td>8.3</td><td>Interaksi dalam dan antarbudaya</td><td>195, 198, 199, 208, 209</td></tr>
        <tr><td>8.4</td><td>Teori dan tafsir</td><td>207</td></tr>
      </table>
      <p>Bentuk khas kawasan ini menurut CED: <b>stupa</b> relikuari Buddha, <b>lukisan tinta</b> monokrom pada sutra dan kertas, <b>pagoda</b>, taman batu dan rumah teh, serta <b>cetak balok kayu</b> Jepang. Lukisan lebih mengutamakan garis kontur daripada pemodelan, dan di Tiongkok <b>kaligrafi</b> dinilai lebih tinggi daripada lukisan. Unit 8 mencakup sekitar ${M.UNIT.share} dari bagian pilihan ganda, dua kali bobot Unit 1, 7, dan 9.</p>`,
    cam: { target: [ST.map - 2, 0, 1.0], az: 0, el: 64, dist: 104 }, lit: 'w192', look: {}, scene: 'map',
    fig: "Dua puluh satu karya, dari Sanchi hingga Edo",
  },
  // ---------------- 8.1 Materials, processes and techniques ----------------
  {
    kicker: '8.1', title: "Mahkota emas dan giok", sub: "Silla, Korea: mahkota pohon dan tanduk",
    body: `
      ${plate(196)}
      <p class="lede">Mahkota dari lembaran emas tipis, tinggi ${M.CROWN.cm} cm, ditemukan di gundukan utara makam ganda Hwangnam Daechong di Gyeongju, ibu kota kerajaan Silla.</p>
      <p>Ikat kepala menopang ${M.CROWN.trees} tiang tegak berbentuk <b>pohon</b> yang digayakan, cabang-cabangnya bertingkat, dan di bagian belakang ${M.CROWN.antlers} tiang tegak berbentuk <b>tanduk</b>. Ratusan kepingan emas kecil dan giok berbentuk koma (<b>gogok</b>) tergantung dari kawat di seluruh mahkota, sehingga mahkota itu bergetar dan berkilau pada setiap gerakan; liontin panjang menjuntai di kedua sisi.</p>
      <p>Emas itu dipotong, dilubangi, dan disambung dengan kawat: <b>kerajinan logam</b>, medium yang disebut CED. Pohon dan tanduk biasanya dibaca melalui <b>perdukunan</b> Korea: pohon yang menghubungkan bumi dan langit, rusa sebagai hewan suci, mahkota yang dikenakan penguasa yang juga perantara ritual. Sebuah sabuk di gundukan yang sama diberi tulisan untuk seorang perempuan bangsawan, sehingga gundukan utara ini diyakini milik seorang ratu; mahkota raja di gundukan selatan terbuat dari perunggu sepuh. Karena begitu tipis dan tergantung longgar, mahkota ini kemungkinan dibuat untuk upacara dan penguburan, bukan untuk dipakai sehari-hari.</p>
      <p>Dalam ujian: kaitkan dengan Silla dari bentuknya (pohon, tanduk, gogok), dan hubungkan bahan dengan status dan keyakinan. Gambar memutarnya: ${red('red')} tiang berbentuk pohon, ${blue('blue')} tanduk.</p>`,
    cam: { target: [ST.crown, 2.9, 0], az: 16, el: 14, dist: 15 }, lit: 'trees', look: {}, scene: 'crown',
    fig: "Pohon di depan, tanduk di belakang",
  },
  {
    kicker: '8.1', title: "Vas David", sub: "porselen biru-putih bertanggal paling awal",
    body: `
      ${plate(204)}
      <p class="lede">A pair of temple vases, each about ${M.VASES.cm} cm high, of white <b>porcelain</b> painted in cobalt blue <b>under the glaze</b>, made in the Yuan (Mongol) dynasty and dated by their inscriptions to ${M.VASES.year}.</p>
      <p>Each is painted in bands: a four-clawed <b>dragon</b> among clouds winds round the body, phoenixes fly on the neck, and bands of flowers and leaves fill the rest; the handles are shaped as elephants’ heads. The cobalt is painted on the unfired clay, the vase is glazed and fired once at high heat, and the blue fuses under a clear, glassy skin.</p>
      <p>The inscription on each neck names the donor, Zhang Wenjin, and records that he gave the pair, with an incense burner, to a Daoist temple of General Hu Jingyi in Jiangxi, to pray for his family’s protection and prosperity. The vases are named for Sir Percival David, who bought one in the 1920s and reunited the pair in 1935. Because they carry a date, they anchor the history of Chinese blue-and-white: when David found them, they were the earliest dated pieces known.</p>
      <p>On the exam: high-fired porcelain and cobalt underglaze as a Chinese technical achievement, and blue-and-white as a trade good imitated from Iran to Europe. The figure: ${red('red')} the dated inscriptions, ${blue('blue')} the cobalt dragons.</p>`,
    cam: { target: [ST.vases, 1.8, 0], az: 0, el: 8, dist: 15 }, lit: 'inscription', look: {}, scene: 'vases',
    fig: "Sepasang, masing-masing bertanggal di lehernya",
  },
  {
    kicker: '8.1', title: "Potret Sin Sukju", sub: "seorang pejabat Joseon, duduk, dengan jubah pangkatnya",
    body: `
      ${plate(205)}
      <p class="lede">Sin Sukju (${M.SUKJU.born}–${M.SUKJU.died}) adalah seorang sarjana-pejabat Joseon Korea yang mengabdi pada beberapa raja, naik ke jabatan tertinggi, dan ikut menciptakan aksara Korea, Hangul. Potret ini dilukis oleh <b>Biro Lukisan Kekaisaran</b> istana, kemungkinan pada 1455, ketika ia berusia sekitar 38 tahun dan telah dianugerahi gelar abdi berjasa.</p>
      <p>Ia duduk penuh di kursi dengan busana resmi: topi kasa hitam dengan sayap samping, jubah panjang, dan di dadanya sebuah <b>lencana pangkat</b>, persegi yang disulam sepasang burung di antara awan yang memberi tahu setiap pemirsa kedudukannya dalam hierarki sipil. Tubuhnya membentuk segitiga lebar yang stabil; wajah digambar dengan garis halus dan sedikit bayangan, jubah dengan warna datar dan lipatan tegas.</p>
      <p>Tekniknya adalah inti dari CED: <b>tinta dan warna pada sutra</b>, garis halus untuk wajah, warna datar untuk jubah, dilukis oleh pelukis istana terlatih, bukan sarjana amatir. Tujuannya <b>Konfusian</b>: potret seorang abdi berjasa menghormati pengabdian yang setia, dan disimpan serta dimuliakan oleh keturunannya (klan Goryeong Sin masih memilikinya) dalam ritus untuk leluhur. Kemiripan itu penting, karena potret mewakili orangnya.</p>
      <p>Gambar: komposisi gulungan, ${blue('blue')} segitiga tubuh yang duduk, ${red('red')} lencana pangkat di tengahnya.</p>`,
    cam: { target: [ST.sukju, 2.2, 0], az: 0, el: 4, dist: 15 }, lit: 'badge', look: {}, scene: 'sukju',
    fig: "Sebuah segitiga, dan lencana pangkat",
  },
  {
    kicker: '8.1', title: "Bunga Plum Putih dan Merah", sub: "Sepasang layar emas Ogata Korin",
    body: `
      ${plate(210)}
      <p class="lede">Sepasang <b>layar lipat</b> dua panel (byobu), masing-masing ${M.KORIN.h} × ${M.KORIN.w} cm, karya Ogata Korin, pada zaman Edo: pohon plum putih tua di layar kiri, plum merah muda di layar kanan, dan di antaranya sebuah aliran sungai yang melebar saat mengarah kepada kita.</p>
      <p>Latarnya <b>daun emas</b>. Aliran sungai dibuat dari <b>daun perak</b> berpola pita-pita berputar; perak itu telah menghitam seiring waktu, sehingga kini tampak gelap (studi Museum MOA tahun 2011 memastikannya perak). Batang pohon memakai <b>tarashikomi</b>, tinta atau warna yang diteteskan pada lapisan yang masih basah sehingga menggenang dan melebur menjadi kulit kayu yang berbercak. Air yang datar dan dekoratif berhadapan dengan pohon yang naturalistik: dua cara melihat pada satu permukaan.</p>
      <p>Korin adalah nama yang melekat pada aliran <b>Rinpa</b> (“Rin” dari Korin), gaya dekoratif yang ia ambil dari pelukis sebelumnya, Tawaraya Sotatsu dan Hon’ami Koetsu. Layar seperti ini membagi dan menghias ruangan bagi pedagang kaya dan samurai; saat dilipat, komposisinya terpecah menjadi zigzag dan aliran sungai berbelok bersamanya.</p>
      <p>CED memasangkan karya ini dengan <i>Gelombang Besar</i> untuk perbandingan. Gambar melipat dan membuka layar: ${red('red')} plum merah, ${blue('blue')} aliran sungai.</p>`,
    cam: { target: [ST.korin, 1.5, 0.4], az: 0, el: 14, dist: 17 }, lit: 'redplum', look: {}, scene: 'korin',
    fig: "Dua layar, terlipat dan terbuka",
  },
  {
    kicker: '8.1', title: "Di Bawah Gelombang di Lepas Kanagawa", sub: "Gelombang Besar Hokusai, cetak balok kayu",
    body: `
      ${plate(211)}
      <p class="lede">Sebuah <b>cetak balok kayu polikrom</b>, ${M.WAVE.h} × ${M.WAVE.w} cm pada cetakan milik Metropolitan Museum, karya Katsushika Hokusai, dari serinya <i>Tiga Puluh Enam Pemandangan Gunung Fuji</i> (${M.WAVE.series} cetakan, kemudian ${M.WAVE.series + M.WAVE.added}).</p>
      <p>Gelombang raksasa menggulung di atas tiga perahu para pendayung, puncaknya pecah menjadi buih bagai cakar; jauh dan kecil, <b>Gunung Fuji</b> duduk di bawahnya, dan gelombang kecil di latar depan mengulang bentuk kerucutnya. Cakrawalanya rendah dan ruang menjauh dengan cara Barat yang dipelajari Hokusai dari cetakan Eropa, sementara garis, warna datar, dan polanya tetap Jepang.</p>
      <p>Cetak balok kayu (<b>ukiyo-e</b>, “gambar dunia yang mengambang”) adalah kerja sebuah tim: seniman menggambar rancangan, pemahat memotong satu balok untuk setiap warna, pencetak memberi tinta dan menekannya berurutan, dan penerbit (di sini Nishimuraya Yohachi) membayar dan menjual. Biru tuanya adalah <b>biru Prusia</b>, pigmen sintetis yang diimpor melalui Belanda dan baru murah di Jepang. Cetakan itu murah, dibuat ribuan untuk khalayak kota: sekitar seribu cetakan dibuat pada awalnya, mungkin delapan ribu seluruhnya.</p>
      <p>Pengaruhnya mengalir ke barat: ketika Jepang membuka perdagangan, cetakan seperti ini menyuburkan <b>Japonisme</b> di Eropa (Debussy menaruh gelombang itu pada sampul <i>La Mer</i>, 1905). Gambar: ${red('red')} gelombang, digambar saat naik, ${blue('blue')} Fuji.</p>`,
    cam: { target: [ST.wave, 1.8, 0], az: 0, el: 4, dist: 13 }, lit: 'wave', look: {}, scene: 'wave',
    fig: "Gelombang, dan Fuji di bawahnya",
  },
  // ---------------- 8.2 Purpose and audience ----------------
  {
    kicker: '8.2', title: "Stupa Agung di Sanchi", sub: "kubah padat berisi relikui, dikelilingi dalam ibadah",
    body: `
      ${plate(192)}
      <p class="lede">Sebuah <b>stupa</b> adalah gundukan yang dibangun di atas relikui Buddha atau guru suci. Stupa Agung di Sanchi, lebar ${M.SANCHI.d} m dan tinggi ${M.SANCHI.h} m, bermula sebagai gundukan bata pada masa kaisar Maurya Ashoka pada abad ketiga SM, digandakan dan dilapisi batu pada abad kedua, dan diberi ${M.SANCHI.gates} gerbang berukir di sekelilingnya sekitar abad pertama SM.</p>
      <p>Stupa ini padat: tidak ada bagian dalam yang bisa dimasuki. Kubah (<b>anda</b>) berdiri di atas teras; di puncaknya, pagar persegi (<b>harmika</b>) mengelilingi tiang dengan tiga payung batu (<b>chattra</b>), tanda penghormatan. Pagar batu (<b>vedika</b>) mengelilingi jalan di sekitar dasar, dan empat <b>torana</b> berdiri di arah mata angin, palang silangnya diukir dengan kehidupan lampau dan kehidupan Buddha, serta roh pohon yang molek (<b>yakshi</b>) yang membawa kesuburan dan keberuntungan.</p>
      <p>Fungsinya adalah ritual: <b>pradakshina</b>, berjalan searah jarum jam mengelilingi kubah dengan kubah selalu di sisi kanan, meditasi dalam gerak. Kubah lazim dibaca sebagai gunung dunia dan tiang sebagai poros dunia. Pada relief awal, Buddha sendiri tidak pernah ditampilkan dalam wujud manusia; ia hadir melalui tanda: jejak kaki, takhta kosong, pohon, roda.</p>
      <p>Gambar: ${red('red')} seorang peziarah masuk lewat gerbang timur dan berjalan sekali mengelilingi, ${blue('blue')} gerbang-gerbang.</p>`,
    cam: { target: [ST.sanchi, 0.9, 0], az: 24, el: 32, dist: 20 }, lit: 'pilgrim', look: {}, scene: 'sanchi',
    fig: "Sekali putaran, searah jarum jam",
  },
  {
    kicker: '8.2', title: "Prajurit terakota", sub: "pasukan penjaga kaisar pertama Tiongkok",
    body: `
      ${plate(193)}
      <p class="lede">Qin Shi Huangdi menyatukan Tiongkok pada 221 SM dan menyebut dirinya kaisar pertamanya. Di dekat gundukan makamnya di sebelah timur Xi’an, para petani yang menggali sumur pada ${A.found} menembus sebuah lubang berisi prajurit tanah liat berukuran sebesar aslinya, yang pertama dari tiga. Ketiganya memuat lebih dari ${n0(A.figures)} figur; lubang 1 saja, sekitar ${A.pit[0]} × ${A.pit[1]} m, diperkirakan memuat sekitar ${n0(A.pit1)}.</p>
      <p>Mereka berdiri dalam formasi tempur, menghadap timur, dalam lorong-lorong yang dibagi dinding tanah: pemanah, infanteri, kereta perang dengan kuda, perwira. Masing-masing dirakit dari bagian-bagian yang dibuat dalam <b>cetakan</b> (alas dan kaki, tungkai, badan, lengan, tangan, kepala) lalu diselesaikan dengan tangan, sehingga wajah, rambut, dan pakaian berbeda-beda: <b>produksi modular</b> dalam skala industri yang tetap memberi keunikan. Mereka dicat dengan warna cerah, kini sebagian besar terkelupas, dan memegang senjata perunggu asli.</p>
      <p>Tujuan mereka adalah melayani dan melindungi kaisar di alam baka, bagian dari kompleks makam yang luas; sejarawan Sima Qian menulis bahwa 700,000 pekerja membangunnya. Gundukannya sendiri belum pernah dibuka. Pasukan ini adalah bukti negara Qin: standardisasi (aksara, timbangan, koin, dan di sini prajurit) serta kekuasaan untuk memerintah tenaga kerja dalam skala ini.</p>
      <p>Gambar: barisan lubang 1, dan pada ${red('red')} satu prajurit, tinggi sekitar ${A.m} m, dirakit dari bagian-bagiannya satu per satu.</p>`,
    cam: { target: [ST.warriors + 0.6, 0.6, -1.0], az: 22, el: 28, dist: 20 }, lit: 'soldier', look: {}, scene: 'warriors',
    fig: "Satu prajurit, dari bagian-bagian",
  },
  {
    kicker: '8.2', title: "Panji pemakaman Lady Dai", sub: "peta kosmos dari sutra, diletakkan di atas petinya",
    body: `
      ${plate(194)}
      <p class="lede">Panji berbentuk T dari sutra berlukis, panjang ${M.DAI.cm} cm, ditemukan pada ${M.DAI.found} di makam 1 di Mawangdui, Changsha, diletakkan di atas peti terdalam dari empat peti bersarang milik Xin Zhui, Lady Dai, istri Marquis Dai, yang meninggal sekitar ${-M.DAI.died} SM. Jasadnya, yang tersegel dalam arang dan tanah liat, ditemukan terawetkan dengan luar biasa.</p>
      <p>Panji dibaca dari bawah ke atas dalam tiga alam. Di dasar, <b>alam bawah</b>: seorang raksasa yang berdiri di atas ikan dan ular menyangga bumi. Di atasnya, <b>dunia orang hidup</b>: para pelayat pada pemakaman dengan bejana ritual. Lalu Lady Dai sendiri, bersandar pada tongkat, dengan para pelayan di belakangnya dan figur berlutut di hadapannya, di bawah kanopi. Sebuah <b>cakram bi</b> dari giok, dengan dua naga yang menembusnya, menyatukan alam-alam itu. Di puncak, pada palang silang, <b>surga</b>: matahari dengan seekor gagak di dalamnya, bulan sabit dengan seekor kodok, dewa bertubuh ular, dan gerbang surga dengan penjaganya.</p>
      <p>Tujuannya diperdebatkan: panji yang dibawa dalam arak-arakan pemakaman, gambar untuk memanggil kembali jiwa, atau pemandu perjalanan jiwanya menuju para abadi. Ketiganya menempatkan orang mati dalam tatanan kosmis, gagasan Han Tiongkok tentang alam semesta yang berlapis dan terhubung.</p>
      <p>Gambar: alam-alam pada huruf T, ${blue('blue')} cakram bi, ${red('red')} Lady Dai dan jiwanya yang naik menuju surga.</p>`,
    cam: { target: [ST.dai, 2.6, 0], az: 0, el: 4, dist: 16 }, lit: 'lady', look: {}, scene: 'dai',
    fig: "Tiga alam pada satu panji",
  },
  {
    kicker: '8.2', title: "Todai-ji", sub: "Buddha Agung seorang kaisar dan penjaga raksasanya",
    body: `
      ${plate(197)}
      <p class="lede">Pada ${T.edict}, Kaisar Shomu memerintahkan pembuatan Buddha perunggu raksasa, dan kuil Todai-ji di Nara dibangun untuk menaunginya, di puncak jaringan kuil provinsi di seluruh Jepang. Mata Buddha dilukis pada ${T.eye}, dalam upacara yang dihadiri para biksu dari sejauh India.</p>
      <p>Buddha Agung adalah <b>Vairocana</b>, Buddha kosmis, duduk, tinggi sekitar ${T.buddha} m, dicor perunggu dalam beberapa bagian. Aulanya, <b>Daibutsuden</b>, pernah terbakar dan dibangun kembali; yang sekarang, selesai pada ${T.rebuilt}, lebarnya sekitar ${T.wide} m, lebih sempit daripada yang pertama, sekitar ${T.wideOld} m; aula ini lama menjadi bangunan kayu terbesar di dunia. Kayu dengan atap ubin keramik mengikuti model Tiongkok, seperti dicatat CED tentang arsitektur Jepang.</p>
      <p>Gerbang selatan yang besar (<b>Nandaimon</b>), dibangun kembali pada akhir abad ke-12, memuat dua <b>Nio</b>, raja penjaga yang garang setinggi sekitar ${T.nio} m, diukir pada ${T.nioYear} oleh Unkei dan Kaikei bersama aliran Kei dalam sekitar ${T.days} hari. Keduanya dibuat dengan teknik <b>balok kayu bersambung</b> (yosegi-zukuri), banyak balok diukir terpisah lalu dirakit, yang memungkinkan sebuah tim bekerja cepat dan mencegah kayu retak. Realisme otot mereka khas periode Kamakura.</p>
      <p>Tujuan: dukungan kekaisaran menjadikan agama Buddha agama negara, dan Todai-ji pusatnya. Gambar: ${red('red')} Buddha di dalam aula yang dibelah, aula pertama yang lebih lebar sebagai bayangan, ${blue('blue')} Nio di gerbang.</p>`,
    cam: { target: [ST.todaiji, 2.0, 1.2], az: 32, el: 24, dist: 26 }, lit: 'buddha', look: {}, scene: 'todaiji',
    fig: "Sang Buddha, aula, dan para penjaga",
  },
  {
    kicker: '8.2', title: "Kuil Lakshmana", sub: "kuil Hindu sebagai gunung yang menjulang menuju sanctum-nya",
    body: `
      ${plate(200)}
      <p class="lede">Sebuah kuil untuk Wisnu di Khajuraho, yang dimulai oleh raja Chandella, Yashovarman, dan diresmikan pada ${M.LAK.year} di bawah putranya, Dhanga, menurut prasastinya. Kuil ini dibangun dari batu pasir dengan gaya utara, <b>Nagara</b>.</p>
      <p>Kuil Hindu adalah rumah bagi seorang dewa. Pemuja naik ke <b>pelataran</b> tinggi (jagati) dari timur dan melewati serambi masuk, sebuah balai (<b>mandapa</b>), balai agung, dan ruang depan menuju <b>garbhagriha</b> yang gelap, “ruang rahim,” tempat arca dewa disimpan. Di atas setiap ruang, atapnya naik semakin tinggi, sampai menara tertinggi, <b>shikhara</b>, berdiri di atas sanctum, dikelilingi menara-menara yang lebih kecil: rangkaian puncak gunung, gunung suci Meru atau Kailasa. Di sudut-sudut pelataran berdiri empat kuil yang lebih kecil, sehingga seluruhnya lima, denah <b>panchayatana</b>.</p>
      <p>Dinding luar memuat pita-pita pahatan: dewa-dewi, perempuan surgawi, dan pasangan (<b>mithuna</b>), sebagian berpelukan, dibaca sebagai pertanda baik dan sebagai gambaran persatuan dengan yang ilahi. Ibadah adalah <b>darshan</b>, melihat dan dilihat oleh sang dewa, serta mengelilingi kuil. Denah ini menuntun dari dunia luar yang terang ke pusat yang gelap.</p>
      <p>Gambar menaiki atap-atap secara berurutan, dari serambi ke menara: ${red('red')} sanctum dan shikhara-nya, ${blue('blue')} keempat kuil sudut.</p>`,
    cam: { target: [ST.lakshmana, 2.0, 0], az: 14, el: 16, dist: 26 }, lit: 'shikhara', look: {}, scene: 'lakshmana',
    fig: "Atap-atap yang menjulang menuju sanctum",
  },
  {
    kicker: '8.2', title: "Pengelana di antara Gunung dan Sungai", sub: "Lanskap monumental Fan Kuan",
    body: `
      ${plate(201)}
      <p class="lede">Gulungan gantung dengan tinta dan warna lembut pada sutra, ${M.FAN.h} × ${M.FAN.w} cm, karya Fan Kuan, pelukis dinasti Song Utara yang konon hidup menyendiri di pegunungan (National Palace Museum, Taipei).</p>
      <p>Lukisan ini dibangun dalam tiga zona. Batu-batu besar memenuhi latar depan. Di bidang tengah, pepohonan memahkotai punggung bukit, atap kuil tampak di antaranya, dan di kanan bawah serombongan keledai kecil dengan para <b>pengelana</b>nya datang menyusuri jalan setapak. Selapis kabut memotong pandangan; di belakangnya sebuah <b>gunung monumental</b> menjulang memenuhi dua pertiga sutra, air terjun tipis jatuh di mukanya. Goresan tekstur seperti rintik hujan membentuk batuan. Tidak ada satu sudut pandang: kita melihat latar depan dari atas dan puncak dari bawah.</p>
      <p>Skalanya adalah maknanya: manusia kecil dan alam luas serta teratur, gambaran gagasan kosmos Dao dan Neo-Konfusian, ketika seseorang menemukan tempatnya dengan selaras bersamanya. Lanskap menjadi pokok utama lukisan Tiongkok. Tanda tangan Fan Kuan baru ditemukan pada 1958, tersembunyi di antara dedaunan di samping para pengelana.</p>
      <p>Gambar: ${blue('blue')} garis luar gunung, ${red('red')} para pengelana di kakinya.</p>`,
    cam: { target: [ST.fankuan, 2.5, 0], az: 0, el: 4, dist: 16 }, lit: 'travelers', look: {}, scene: 'fankuan',
    fig: "Para pengelana, dan gunung",
  },
  {
    kicker: '8.2', title: "Siwa sebagai Penguasa Tari", sub: "Nataraja: perunggu Chola untuk arak-arakan",
    body: `
      ${plate(202)}
      <p class="lede">Siwa menarikan tarian kebahagiaan yang menciptakan dan menghancurkan semesta, di dalam lingkaran api. <b>Perunggu cor</b> ini dibuat dengan metode <b>lilin hilang</b> pada masa dinasti Chola di Tamil Nadu, India selatan; milik Metropolitan Museum tingginya 68.3 cm.</p>
      <p>Setiap unsur adalah ikonografi. Di tangan kanan atas, sebuah genderang kecil (<b>damaru</b>), yang iramanya menciptakan; di kiri atas, api, yang menghancurkan. Tangan kanan bawah diangkat dalam mudra <b>abhaya</b>, “jangan takut.” Tangan kiri bawah menjulur menyilang tubuh dan menunjuk ke kaki kiri yang terangkat, yang menawarkan pembebasan. Kaki kanan berdiri di atas <b>Apasmara</b>, si kerdil kebodohan. Rambut gimbalnya terurai dengan kecepatan tarian, dewi sungai Gangga tertangkap di dalamnya; lingkaran api (<b>prabhamandala</b>) adalah kosmos itu sendiri.</p>
      <p>Perunggu seperti ini bersifat <b>prosesi</b>: didandani, dikalungi bunga, dan dibawa keluar kuil dengan tandu pada hari festival, agar sang dewa dapat dilihat semua orang (<b>darshan</b>). Inti CED: praktik Hindu bersifat ikonik, sehingga arca dewa menjadi pusat ibadah. Tarian ini dikaitkan dengan kuil Chidambaram.</p>
      <p>Gambar: ${red('red')} Siwa, bergoyang dalam tarian, ${blue('blue')} lingkaran api.</p>`,
    cam: { target: [ST.nataraja, 1.9, 0], az: 0, el: 6, dist: 15 }, lit: 'shiva', look: {}, scene: 'nataraja',
    fig: "Tarian dalam lingkaran api",
  },
  {
    kicker: '8.2', title: "Serangan Malam di Istana Sanjô", sub: "gulungan tangan Jepang tentang perang, dibaca dari kanan ke kiri",
    body: `
      ${plate(203)}
      <p class="lede">Sebuah <b>gulungan tangan</b> (handscroll) dengan tinta dan warna di atas kertas, lukisan setinggi ${M.SANJO.h} cm dan sepanjang ${M.SANJO.w} cm (Museum of Fine Arts, Boston), dari gulungan bergambar peristiwa era Heiji, dilukis pada periode Kamakura, sekitar satu abad setelah peristiwanya.</p>
      <p>Pada malam ${M.SANJO.attack} (Heiji 1, bulan kedua belas), Fujiwara no Nobuyori dan sekutu-sekutunya dari klan Minamoto menyerang Istana Sanjô di Kyoto, membakarnya, dan membawa pergi kaisar pensiunan Go-Shirakawa. Gulungan ini dibaca dari <b>kanan ke kiri</b>, dibentangkan sepanjang kira-kira satu lengan setiap kali: kereta dan penunggang kuda menyerbu masuk; istana terbakar, atap-atapnya terlihat dari atas dengan sudut miring, dikelilingi kerumunan prajurit, pemanah, dan orang mati; lalu pasukan berkuda keluar ke kiri membawa tawanannya.</p>
      <p>Gayanya adalah <b>yamato-e</b>, lukisan bergaya Jepang: warna cerah, garis halus, sudut pandang tinggi dan miring ke dalam bangunan. Gulungan ini mengatur waktu: pembaca menyingkap cerita secara berurutan, dan kebakaran adalah puncaknya di tengah. Penontonnya adalah kalangan istana dan elite prajurit, dan gulungan ini merayakan bangkitnya samurai, yang akan memerintah Jepang selama berabad-abad sejak keshogunan Kamakura.</p>
      <p>Gambar membuka gulungan dari ujung kanannya: ${red('red')} istana yang terbakar, ${blue('blue')} para penunggang yang pergi.</p>`,
    cam: { target: [ST.sanjo + 0.5, 0.4, 0.2], az: 0, el: 58, dist: 10 }, lit: 'fire', look: {}, scene: 'sanjo',
    fig: "Sepanjang satu lengan setiap kali",
  },
  {
    kicker: '8.2', title: "Kota Terlarang", sub: "istana kaisar pada sumbu dunia",
    body: `
      ${plate(206)}
      <p class="lede">Istana kekaisaran Beijing, dibangun ${F.from}–${F.to} untuk kaisar Yongle dari Dinasti Ming, yang memindahkan ibu kota ke sana, dan menjadi kediaman ${F.emperors} kaisar Dinasti Ming dan Qing hingga kaisar terakhir turun takhta. Luasnya ${F.long} × ${F.wide} m di dalam parit selebar ${F.moat} m dan tembok setinggi ${F.wall} m; sejak 1925 tempat ini menjadi Museum Istana.</p>
      <p>Tempat ini disebut “terlarang” karena tak seorang pun boleh masuk tanpa izin kaisar. Semuanya ditata pada <b>sumbu utara–selatan</b> yang ketat, menghadap ke selatan sebagaimana ritual Tiongkok menuntut dari seorang penguasa. Pengunjung masuk melalui <b>Gerbang Meridian</b> berbentuk U dan melintasi halaman-halaman besar menuju <b>halaman luar</b>: tiga balai negara, yang terbesar adalah <b>Balai Keselarasan Tertinggi</b>, balai singgasana, yang berdiri di atas teras marmer tiga tingkat. Di belakangnya terletak <b>halaman dalam</b>, tempat tinggal, dan Taman Kekaisaran. Balai-balai samping berulang dalam pasangan cermin di kedua sisi sumbu.</p>
      <p>Tata letaknya mengungkapkan hierarki Konfusianisme, yang oleh CED disorot untuk Tiongkok (“masyarakat yang hierarkis dan berjenjang”): setiap gerbang, halaman, dan anak tangga mendekatkan pengunjung kepada kaisar, Putra Langit di pusat dunia. Genteng berglasir kuning dikhususkan bagi kaisar; ukuran balai, jumlah figur di bubungan atap, dan tinggi teras menandai pangkat.</p>
      <p>Gambar: ${red('red')} sumbu dan seorang pengunjung yang berjalan di atasnya dari selatan ke utara, ${blue('blue')} parit.</p>`,
    cam: { target: [ST.forbidden, 0, 0.4], az: 18, el: 52, dist: 30 }, lit: 'axis', look: {}, scene: 'forbidden',
    fig: "Dari gerbang ke taman, menyusuri sumbu",
  },
  {
    kicker: '8.2', title: "Ketua Mao dalam Perjalanan ke Anyuan", sub: "lukisan yang dijadikan poster untuk setiap rumah",
    body: `
      ${plate(212)}
      <p class="lede">Pada ${M.MAO.year}, di masa Revolusi Kebudayaan, mahasiswa Liu Chunhua melukis Mao Zedong muda berjalan menuju tambang batu bara Anyuan di Jiangxi pada ${M.MAO.walk}, untuk mengorganisasi para penambang. Lukisan cat minyak itu diperbanyak sebagai <b>litografi berwarna</b>; dilaporkan sekitar ${M.MAO.copies / 1e6} juta salinan dicetak.</p>
      <p>Mao melangkah ke arah kita dengan jubah panjang cendekiawan, tinju terkepal, payung kertas berminyak terselip di bawah lengannya, kepalanya tegak. Kita melihatnya dari bawah dengan latar langit berawan yang menyingkap dan pegunungan: ia muda, tenang, teguh, hampir bercahaya. Gayanya adalah <b>realisme sosialis</b>, gaya akademis dan naturalistik dari Uni Soviet, dibuat agar langsung dipahami semua orang.</p>
      <p>Tujuannya politis. Gambar ini menempatkan Mao di pusat pemogokan Anyuan tahun 1922, kisah yang sebelumnya memuji saingannya Liu Shaoqi, yang saat itu sedang disingkirkan, dan pengorganisasi Li Lisan. Dicetak ratusan juta kali, dipasang di rumah, kantor, dan sekolah, dijadikan lencana dan perangko, gambar ini melayani pemujaan Mao seperti ikon religius melayani kebaktian; CED mencantumkannya di antara karya yang dibahas dari segi tujuan dan penonton.</p>
      <p>Gambar: ${red('red')} Mao pada poster, ${blue('blue')} salinan yang menumpuk, setiap lembar bernilai ${M.MAO.copies / 30 / 1e6} juta.</p>`,
    cam: { target: [ST.mao - 0.4, 1.9, 0], az: 0, el: 6, dist: 20 }, lit: 'mao', look: {}, scene: 'mao',
    fig: "Satu gambar, sembilan ratus juta kali",
  },
  // ---------------- 8.3 Interactions within and across cultures ----------------
  {
    kicker: '8.3', title: "Gua Longmen", sub: "patung Buddha yang dipahat pada tebing sungai",
    body: `
      ${plate(195)}
      <p class="lede">Di sepanjang sekitar satu kilometer tebing batu kapur di kedua tepi Sungai Yi, selatan Luoyang, para pemahat membuat ${n0(L.caves)} gua dan relung dengan sekitar ${n0(L.statues)} patung dan ${n0(L.inscriptions)} prasasti, sejak 493, ketika Wei Utara memindahkan ibu kotanya ke sini, hingga masa Song.</p>
      <p>Yang terbesar adalah <b>kuil Fengxian</b> di udara terbuka, dipahat untuk kaisar Tang, Gaozong, dan selesai pada ${L.done}. Buddha <b>Vairocana</b> yang duduk, setinggi ${L.vairocana} m, berada di tengah, diapit dua murid biksu, dua <b>bodhisattva</b> bermahkota, dua raja langit, dan dua penjaga garang: sembilan sosok, disusun menurut ukuran dan ketenangan, dari Buddha yang tenang hingga para penjaga yang berotot, sebuah <b>hierarki skala</b>. Permaisuri Wu Zetian konon menyumbang 20,000 untai uang tunai dari uang kosmetiknya untuk pembangunannya.</p>
      <p>Situs ini berkaitan dengan <b>interaksi</b>: gua-gua Buddha yang dipahat di batu datang ke Tiongkok dari India melalui <b>Jalur Sutra</b>, lewat Asia Tengah. Sosok-sosok Wei yang lebih awal ramping dan abstrak; Vairocana masa Tang penuh, bulat, dan alami, sebuah sintesis Tiongkok dari sumber India dan Asia Tengah, dan citranya pada gilirannya sampai ke Korea dan Jepang (bandingkan Vairocana di Todai-ji). CED menyarankan jejaring konsep yang menghubungkan Longmen, Borobudur, dan Taj Mahal.</p>
      <p>Gambar: gua terbuka di tebingnya yang penuh relung; sebuah batang mengukur tiap tingkatan secara bergantian di samping ${red('red')} sang Buddha, ${blue('blue')} para penjaga di kedua ujung.</p>`,
    cam: { target: [ST.longmen, 3.2, 0], az: 0, el: 12, dist: 34 }, lit: 'vairocana', look: {}, scene: 'longmen',
    fig: "Sembilan figur, diurutkan menurut ukuran",
  },
  {
    kicker: '8.3', title: "Candi Borobudur", sub: "gunung Buddha yang didaki secara spiral",
    body: `
      ${plate(198)}
      <p class="lede">Built by the Sailendra dynasty in central Java over a natural hill, about 123 m square at the base: ${B.square} square terraces and 3 round ones, ${B.buddhas} Buddha statues and ${n0(B.panels)} relief panels, the largest Buddhist monument in the world.</p>
      <p>It is a stupa and a <b>mandala</b>, a diagram of the cosmos, climbed in stages. The pilgrim walks each terrace <b>clockwise</b> before going up, through three realms: the foot, <b>Kamadhatu</b>, the world of desire, whose reliefs of cause and effect were later covered by an added base; the square galleries, <b>Rupadhatu</b>, the world of forms, walled with narrative reliefs of the Buddha’s lives and teaching; and the round terraces, <b>Arupadhatu</b>, the formless world, open to the sky, where ${M.STUPAS} perforated stupas (${B.round.join(', ')}) each hold a seated Buddha half seen through the stone lattice. At the summit, a great closed stupa.</p>
      <p>Borobudur shows Indic religion grafted onto Southeast Asia: Indian Buddhism, carried along the monsoon sea routes, built in Javanese volcanic stone by a local dynasty. Abandoned and overgrown, it was cleared in the 19th century and restored from 1975 to 1982 with UNESCO.</p>
      <p>The figure: ${red('red')} a pilgrim climbing round each level, ${blue('blue')} the ${M.STUPAS} stupas.</p>`,
    cam: { target: [ST.borobudur, 1.6, 0], az: 28, el: 34, dist: 30 }, lit: 'climber', look: {}, scene: 'borobudur',
    fig: "Mengelilingi setiap tingkat, lalu naik",
  },
  {
    kicker: '8.3', title: "Angkor Wat dan Angkor Thom", sub: "candi-gunung Khmer dan kota di sampingnya",
    body: `
      ${plate(199)}
      <p class="lede">Angkor adalah ibu kota kekaisaran Khmer di Kamboja. Kuilnya yang terbesar, <b>Angkor Wat</b>, dibangun pada paruh pertama abad ke-12 untuk Raja Suryavarman II dan dipersembahkan kepada dewa Hindu Wisnu.</p>
      <p>Kuil ini adalah <b>kuil-gunung</b>, model kosmos Hindu. Parit selebar ${G.moat} m, samudra yang mengelilingi dunia, mengitari seluruhnya, dengan tepi luar sekitar ${G.site[0]} × ${G.site[1]} km; di dalamnya, tembok luar berukuran ${n0(G.wall[0])} × ${n0(G.wall[1])} m. Tiga galeri naik, yang satu di dalam dan di atas yang lain, dan lima menara dalam susunan <b>quincunx</b> (empat sudut dan satu pusat) melambangkan lima puncak <b>Gunung Meru</b>, yang di tengah tingginya sekitar ${G.tower} m. Tidak lazim, kuil ini menghadap <b>barat</b>, arah yang dikaitkan dengan kematian, yang menunjukkan bahwa kuil ini juga kuil pemakaman raja. Galeri-galerinya memuat relief panjang, di antaranya <b>Pengadukan Samudra Susu</b>, sekitar 49 m: para dewa dan raksasa menarik seekor ular besar untuk mengaduk amrita, ramuan keabadian, dari laut.</p>
      <p>Menjelang akhir abad itu Jayavarman VII membangun kota berbenteng <b>Angkor Thom</b>, sisinya 3 km, dengan Bayon di pusatnya; ia seorang <b>Buddha</b> Mahayana, dan menara-menaranya memuat wajah-wajah raksasa, ditafsirkan sebagai bodhisattva Avalokiteshvara, sang raja, atau keduanya. Angkor menunjukkan agama-agama India yang disesuaikan oleh istana Asia Tenggara, dan pergeseran dari perlindungan Hindu ke Buddha dalam satu kota.</p>
      <p>Gambar membangunnya dari luar ke dalam: ${blue('blue')} parit, ${red('red')} lima menara (kuil dengan skala sebenarnya, tembok dan paritnya ditarik mendekat).</p>`,
    cam: { target: [ST.angkor, 0.6, 0], az: 20, el: 40, dist: 38 }, lit: 'towers', look: {}, scene: 'angkor',
    fig: "Samudra, tembok, galeri, puncak",
  },
  {
    kicker: '8.3', title: "Jahangir Lebih Memilih Seorang Syekh Sufi daripada Raja-Raja", sub: "alegori Bichitr untuk album Mughal",
    body: `
      ${plate(208)}
      <p class="lede">Sebuah lukisan cat air, emas, dan tinta di atas kertas, ${M.JAH.h} × ${M.JAH.w} cm, karya Bichitr, untuk album kaisar Mughal Jahangir (Freer Gallery of Art).</p>
      <p>Jahangir duduk di atas singgasana <b>jam pasir</b>, pasirnya hampir habis, dan berbalik menyerahkan sebuah buku kepada seorang sufi, Shaikh Husain dari makam Chishti di Ajmer. Di bawah menunggu seorang sultan Utsmaniyah dan <b>Raja James I</b> dari Inggris, disalin dari potret Eropa, dan di dasar lukisan Bichitr sendiri, memegang sebuah lukisan: potret dirinya. Di belakang kepala Jahangir, sebuah <b>lingkaran cahaya</b> raksasa menyatukan matahari dan bulan sabit. Empat putti, cupid bersayap dari seni Eropa, terbang di atas dan duduk di jam pasir, tempat sebuah prasasti mendoakan sang kaisar memerintah seribu tahun.</p>
      <p>Maknanya adalah <b>alegori</b>: sang kaisar lebih memilih kebijaksanaan rohani daripada kekuasaan duniawi, dan pemerintahannya sendiri mengungguli semua raja. Sumbernya beragam, yaitu interaksi antarbudaya dalam CED: lukisan naskah Persia, potret India, dan dari cetakan serta lukisan Eropa yang dibawa pedagang, misionaris, dan duta besar Inggris Sir Thomas Roe, lingkaran cahaya, putti, pemodelan, dan potret naturalistik. Lukisan Mughal dibuat untuk kalangan istana kecil yang terpelajar, untuk dipegang dan dipelajari.</p>
      <p>Gambar: ${red('red')} buku yang berpindah dari kaisar ke shaikh, ${blue('blue')} raja-raja yang dilewatinya.</p>`,
    cam: { target: [ST.jahangir, 2.1, 0], az: 0, el: 4, dist: 15 }, lit: 'book', look: {}, scene: 'jahangir',
    fig: "Buku itu diserahkan kepada shaikh",
  },
  {
    kicker: '8.3', title: "Taj Mahal", sub: "makam di taman surga",
    body: `
      ${plate(209)}
      <p class="lede">Kaisar Mughal Shah Jahan membangun makam ini di Agra untuk istrinya Mumtaz Mahal, yang wafat pada ${M.TAJ.died} saat melahirkan anak mereka yang keempat belas. Pengerjaan berlangsung dari ${M.TAJ.from} hingga ${M.TAJ.to}, di bawah arsitek Ustad Ahmad Lahori.</p>
      <p>Makam ini terbuat dari <b>marmer Makrana</b> putih, bertatahkan batu semimulia dalam motif bunga (<b>pietra dura</b>), dengan ayat-ayat Al-Qur’an di sekeliling gerbang lengkungnya (<b>pishtaq</b>) yang ditatah dengan batu hitam, hurufnya dibuat makin besar di bagian atas agar tampak sama besar dari bawah. Kubah bulat besar di atas tambur, empat paviliun berkubah (chhatri), dan empat menara di sudut terasnya membentuk siluetnya; tingginya sekitar ${M.TAJ.h} m sampai ke puncak. Sebuah masjid dan balai tamu yang serupa mengapitnya.</p>
      <p>Makam ini berdiri di ujung utara sebuah <b>charbagh</b>, taman yang dibagi empat oleh saluran air, citra surga dalam Islam dengan empat sungainya; tak lazim, makam ini tidak berada di pusat taman tetapi di tepinya, di tepi Sungai Yamuna. Sejarawan Wayne Begley berpendapat bahwa seluruh kompleks ini adalah model surga pada Hari Penghakiman, dengan makam melambangkan Singgasana Tuhan. Ini adalah contoh CED tentang bentuk-bentuk Islam (kubah, makam taman, kaligrafi) yang datang dari Iran dan Asia Tengah dan berpadu dengan bentuk India (chhatri, keterampilan tatah).</p>
      <p>Gambar: ${blue('blue')} air taman, ${red('red')} makam di ujung seberangnya, saat pengunjung berjalan masuk dari gerbang selatan.</p>`,
    cam: { target: [ST.taj, 0.6, -1.2], az: 0, el: 30, dist: 22 }, lit: 'tomb', look: {}, scene: 'taj',
    fig: "Makam di ujung taman",
  },
  // ---------------- 8.4 Theories and interpretations ----------------
  {
    kicker: '8.4', title: "Ryoan-ji", sub: "taman kering Zen yang tak pernah terlihat utuh oleh siapa pun",
    body: `
      ${plate(207)}
      <p class="lede">Taman batu kuil Zen Ryoan-ji di Kyoto: sekitar ${M.RYO.w} × ${M.RYO.d} m kerikil putih yang digaru, ${M.RYO.rocks} batu dalam lima kelompok (${M.RYO.groups.join(', ')}) yang ditempatkan di atas lumut, dan tembok tanah rendah dari tanah liat yang dicampur minyak, yang menjadi bernoda seiring waktu saat minyak merembes keluar.</p>
      <p>Ini adalah <b>karesansui</b>, “lanskap kering”: air ditampilkan dengan kerikil, digaru setiap hari menjadi garis yang melingkari tiap kelompok batu. Taman ini dimaksudkan untuk dilihat dari beranda balai kepala biara, sambil duduk, sebagai bantuan untuk <b>meditasi</b>; orang tidak berjalan di dalamnya. Dari titik mana pun di beranda, setidaknya satu batu tersembunyi: tak seorang pun melihat semua ${M.RYO.rocks} batu sekaligus.</p>
      <p>Tafsirannya adalah inti CED untuk 8.4, dan terus berubah. Pulau-pulau di aliran sungai atau laut; seekor harimau betina menyeberangi sungai bersama anak-anaknya; puncak gunung di atas awan; atau abstraksi murni, cara kritikus modern sering melihatnya, dengan membandingkannya dengan seni abstrak. Bahkan tahunnya tidak pasti: kuil ini didirikan pada 1450 dan dibangun kembali setelah kebakaran, CED mencantumkan c. 1480, dan rancangan sekarang kemungkinan besar berasal dari abad ke-18. Taman ini tidak menetapkan satu makna tunggal, sebagaimana latihan Zen menghendaki.</p>
      <p>Gambar: seorang pengamat bergerak menyusuri beranda, ${blue('blue')} garis pandang ke batu-batu yang terlihat, ${red('red')} batu yang tersembunyi dari tempat duduk itu. (Posisi batu-batu adalah skema, bukan hasil pengukuran, dibuat agar aturannya berlaku.)</p>`,
    cam: { target: [ST.ryoanji, 0, 0.5], az: 180, el: 44, dist: 42 }, lit: 'rocks', look: {}, scene: 'ryoanji',
    fig: "Empat belas terlihat, satu tersembunyi",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const P = (text, facts = () => []) => ({ text, facts });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  // the crown
  band: P("Ikat kepala: lembaran emas yang dipotong dan dilubangi, digantungi payet emas dan giok pada kawat terpilin.", () => [['height', `${M.CROWN.cm} cm`]]),
  trees: P("Tiga tiang tegak berbentuk pohon bergaya, bercabang bertingkat: dibaca sebagai pohon dunia yang menghubungkan bumi dan langit.", () => [['uprights', `${M.CROWN.trees}`]]),
  antlers: P("Dua tiang tegak berbentuk tanduk rusa di bagian belakang: rusa, hewan suci dalam syamanisme Silla.", () => [['uprights', `${M.CROWN.antlers}`]]),
  jades: P("Giok berbentuk koma (gogok), digantung sehingga mahkota bergerak dan berkilau.", () => [['stone', 'jade']]),
  // the vases
  dragons: P("Seekor naga bercakar empat di antara awan mengelilingi badan setiap vas, dilukis dengan kobalt pada tanah liat yang belum dibakar lalu dilapisi glasir.", () => [['technique', "kobalt bawah glasir"]]),
  inscription: P(`Prasasti: Zhang Wenjin memberikan pasangan vas ini kepada sebuah kuil Tao milik Jenderal Hu Jingyi, dengan tanggal yang setara dengan ${M.VASES.year}.`, () => [['date', `${M.VASES.year}`]]),
  vaseL: P(`Salah satu Vas David: porselen putih, tinggi sekitar ${M.VASES.cm} cm, dengan gagang berbentuk kepala gajah.`, () => [['height', `sekitar ${M.VASES.cm} cm`]]),
  vaseR: P(`Vas lainnya dari pasangan itu, dipersatukan kembali oleh Sir Percival David pada 1935.`, () => [['height', `sekitar ${M.VASES.cm} cm`]]),
  // Sin Sukju
  sitter: P("Sin Sukju duduk penuh badan dalam busana pejabat: topi kasa bersayap, jubah, penumpu kaki, dan tikar bermotif.", () => [['lived', `${M.SUKJU.born}–${M.SUKJU.died}`]]),
  badge: P("Lencana pangkat: persegi bersulam dengan sepasang burung di antara awan, menandai kedudukannya sebagai pejabat sipil.", () => [['shows', 'rank']]),
  triangle: P("Tubuh yang duduk sebagai segitiga lebar pada sumbu tengah: kestabilan, martabat, kesopanan Konfusianisme.", () => [['composition', "menghadap depan, simetris"]]),
  // Korin
  screens: P(`Sepasang layar lipat dua panel, masing-masing ${M.KORIN.h} × ${M.KORIN.w} cm, daun emas di atas kertas.`, s => [['opened', `${Math.round(100 * M.foldU(M.U(s, 'korin')))}%`]]),
  whiteplum: P("Pohon prem putih tua pada layar kiri, batangnya berbercak dengan tarashikomi.", () => [['technique', 'tarashikomi']]),
  redplum: P("Pohon prem merah muda pada layar kanan, naik dan melengkung kembali ke arah sungai.", () => [['screen', 'right']]),
  streamR: P("Tepi kanan sungai, melebar ke arah tepi bawah: daun perak yang sama, kini gelap.", () => [['material', "daun perak (menghitam)"]]),
  stream: P("Sungai: daun perak, bermotif pita-pita berputar, menghitam karena oksidasi; datar dan dekoratif di samping pohon-pohon yang naturalistik.", () => [['material', "daun perak (menghitam)"]]),
  // the wave
  wave: P("Gelombang besar: lengkungan yang naik dari kiri dan pecah menjadi cakar-cakar buih di atas perahu-perahu.", s => [['drawn', `${Math.round(100 * M.waveDraw(M.U(s, 'wave')))}%`]]),
  fuji: P("Gunung Fuji, kecil dan berpuncak salju di kejauhan, dibingkai oleh palung gelombang; pokok bahasan seri ini.", () => [['series', `${M.WAVE.series} pemandangan, lalu ${M.WAVE.series + M.WAVE.added}`]]),
  boats: P("Tiga perahu cepat (oshiokuri-bune), para pendayungnya membungkuk rendah di bawah gelombang.", () => [['boats', '3']]),
  // Sanchi
  stupa: P(`Stupa Agung: kubah padat (anda) di atas teras, harmika dan tiga payung di puncaknya; lebarnya ${M.SANCHI.d} m.`, () => [['diameter', `${M.SANCHI.d} m`], ['height', `${M.SANCHI.h} m`]]),
  railing: P("Pagar batu (vedika), yang mengelilingi jalan di sekitar alas: batas antara yang suci dan yang biasa.", () => [['path', 'clockwise']]),
  gates: P("Empat gerbang (torana) di keempat arah mata angin, palang silangnya dipahat dengan kisah hidup Buddha dan yakshi.", () => [['gateways', `${M.SANCHI.gates}`]]),
  pilgrim: P("Seorang peziarah melakukan pradakshina: masuk dari timur dan berjalan searah jarum jam, stupa selalu di sebelah kanan.", s => [['bearing', `${Math.round(M.walkBearing(M.U(s, 'sanchi')) % 360)}° ke timur dari utara`]]),
  // the army
  army: P(`Barisan lubang 1, menghadap timur di antara dinding tanah padat: diperkirakan sekitar ${M.n0(M.ARMY.pit1)} figur dalam lubang ini.`, () => [["lubang 1", `sekitar ${M.ARMY.pit[0]} × ${M.ARMY.pit[1]} m`], ["semua lubang", `lebih dari ${M.n0(M.ARMY.figures)}`]]),
  soldier: P("Seorang prajurit, dirakit dari bagian-bagian cetakan dan disempurnakan dengan tangan, sehingga tidak ada dua wajah yang sama.", s => { const b = M.buildU(M.U(s, 'warriors')); return [["bagian terpasang", `${b.filter(x => x > 0.99).length} of ${M.PARTS.length}`]]; }),
  // Lady Dai
  heaven: P("Langit, pada palang silang: matahari dengan burung gagak, bulan sabit dengan kodok, dewa bertubuh ular, gerbang langit.", () => [['realm', 'heaven']]),
  lady: P("Lady Dai, bertumpu pada tongkat, dengan para pengiring di belakangnya dan figur-figur berlutut di hadapannya.", () => [['died', `sekitar ${-M.DAI.died} SM`]]),
  bi: P("Cakram giok bi, dua naga terjalin melaluinya, menyatukan alam-alam.", () => [['object', "cakram giok"]]),
  funeral: P("Dunia orang hidup: para pelayat dan bejana persembahan pemakaman.", () => [['realm', 'earth']]),
  under: P("Dunia bawah: seorang raksasa menopang bumi, berdiri di atas ikan dan ular.", () => [['realm', 'underworld']]),
  soul: P("Jiwanya naik, menurut salah satu tafsir panji ini, dari potretnya melalui gerbang langit.", s => [['risen', `${Math.round(100 * M.soulU(M.U(s, 'dai')))}%`]]),
  // Todai-ji
  hall: P(`Balai Buddha Agung, dibangun kembali ${M.TODAI.rebuilt}: lebar sekitar ${M.TODAI.wide} m, kayu dengan atap genteng keramik.`, () => [['width', `sekitar ${M.TODAI.wide} m`]]),
  oldhall: P(`Balai pertama, lebar sekitar ${M.TODAI.wideOld} m: bangunan kembali itu lebih sempit.`, () => [['width', `sekitar ${M.TODAI.wideOld} m`]]),
  buddha: P(`Buddha Agung, Vairocana: perunggu tuang, tinggi sekitar ${M.TODAI.buddha} m dalam posisi duduk, matanya dilukis pada ${M.TODAI.eye}.`, () => [['ordered', `${M.TODAI.edict}`], ['eye-opening', `${M.TODAI.eye}`]]),
  nandaimon: P("Gerbang Selatan Agung, dibangun kembali pada akhir abad ke-12, setinggi dua tingkat.", () => [['gate', 'south']]),
  nio: P(`Dua penjaga Nio, ${M.TODAI.nioYear}: figur dari balok kayu yang disambung setinggi sekitar ${M.TODAI.nio} m karya Unkei, Kaikei, dan aliran Kei.`, () => [["dipahat pada", `sekitar ${M.TODAI.days} hari`]]),
  // Lakshmana
  platform: P("Peron tinggi (jagati), dicapai dengan tangga dari timur: teras untuk mengelilingi kuil.", () => [['faces', 'east']]),
  ...Object.fromEntries([0, 1, 2, 3].map(i => [`roof${i}`, P(`${M.LAK.roofs[i]}: atapnya selangkah lebih tinggi daripada yang sebelumnya, menuju menara.`, s => [['reached', `${Math.round(100 * M.riseU(M.U(s, 'lakshmana'))[i])}%`]])])),
  roofline: P("Atap-atap yang naik satu di atas yang lain, dari serambi ke menara, seperti rangkaian puncak yang menuju Gunung Meru.", s => [['at', (i => i ? M.LAK.roofs[i - 1] : "pelataran")(M.riseU(M.U(s, 'lakshmana')).filter(x => x > 0.5).length)]]),
  shikhara: P("Garbhagriha, ruang rahim yang gelap berisi arca Wisnu, di bawah shikhara dan menara-menara runcingnya yang bergerombol: gunung para dewa.", () => [['dedicated', `${M.LAK.year} CE`]]),
  corners: P("Empat kuil sudut di atas peron: bersama kuil utama, lima kuil dalam denah panchayatana.", () => [['shrines', '4 + 1']]),
  // Fan Kuan
  foreground: P("Batu-batu besar di tepi bawah: latar depan dekat, dilihat dari atas.", () => [['zone', 'foreground']]),
  middle: P("Bidang tengah: pepohonan di punggung bukit, dengan atap kuil di antaranya.", () => [['zone', "bidang tengah"]]),
  mountain: P("Gunung monumental di belakang pita kabut, air terjun mengalir di mukanya: dua pertiga dari kain sutra.", () => [['size', `${M.FAN.h} × ${M.FAN.w} cm`]]),
  travelers: P("Para pengelana dan bagal-bagal mereka, kecil di kanan bawah; tanda tangan Fan Kuan ditemukan di samping mereka pada 1958.", () => [['found', `${M.FAN.found}`]]),
  // Nataraja
  pedestal: P("Alas dan landasan teratai: perunggu ini dahulu dipikul dengan galah dalam arak-arakan.", () => [['use', 'processional']]),
  ring: P("Cincin api (prabhamandala): kosmos yang diciptakan dan dihancurkan oleh tarian Siwa.", () => [['symbol', "kosmos"]]),
  shiva: P("Siwa Nataraja: gendang (penciptaan), api (penghancuran), “jangan takut,” tangan yang menunjuk kaki yang terangkat (pembebasan).", () => [['arms', `${M.NATA.arms}`], ['medium', "perunggu tuang (cetak lilin hilang)"]]),
  apasmara: P("Apasmara, si kerdil kebodohan, di bawah kaki kanan Siwa.", () => [["melambangkan", 'ignorance']]),
  // Night Attack
  scroll: P(`Gulungan tangan, dibaca dari kanan ke kiri: lukisan ${M.SANJO.h} × ${M.SANJO.w} cm.`, s => [['read', `${Math.round(100 * M.scrollU(M.U(s, 'sanjo')))}%`]]),
  arrival: P("Pembukaan gulungan: kereta dan penunggang kuda bergegas menuju istana.", () => [['place', "ujung kanan"]]),
  fire: P(`Istana Sanjo terbakar, ${M.SANJO.attack}: puncak cerita di tengah gulungan.`, () => [['attack', `${M.SANJO.attack}`]]),
  combat: P("Pertempuran di halaman-halaman: pemanah, pendekar pedang, orang mati.", () => [['style', 'yamato-e']]),
  riders: P("Pasukan berkuda pergi ke kiri membawa kaisar pensiunan yang tertawan.", () => [['direction', 'leftward']]),
  rollers: P("Dua gulungan: tangan kiri membentangkan adegan berikutnya, tangan kanan menggulung adegan terakhir.", () => [['open', "sepanjang satu lengan"]]),
  // the Forbidden City
  moat: P(`Parit di sekeliling istana, lebar ${M.FORB.moat} m.`, () => [['width', `${M.FORB.moat} m`]]),
  wall: P(`Tembok istana, tinggi ${M.FORB.wall} m, dengan menara di setiap sudut.`, () => [['enclosed', `${M.FORB.long} × ${M.FORB.wide} m`]]),
  ...Object.fromEntries(M.AXIS.map(a => [a.key, P(`${a.name}: pada sumbu, di ${a.court}.`, () => [['part', a.court]])])),
  sides: P("Balai-balai samping dalam pasangan cermin: simetri denah.", () => [['plan', 'symmetric']]),
  axis: P("Sumbu utara–selatan: setiap gerbang dan halaman mendekatkan pengunjung kepada kaisar.", s => { const p = M.placeOn(M.walkZ(M.U(s, 'forbidden'))); return [['at', p.name], ['court', p.court]]; }),
  // Mao
  mao: P(`Mao melangkah ke arah penonton, berjubah panjang dengan payung, dilihat dari bawah: lukisan ${M.MAO.year}.`, () => [["perjalanan yang ditampilkan", `${M.MAO.walk}`]]),
  setting: P("Pegunungan dan awan yang menyingkap di belakangnya, dan garis cakrawala rendah yang membuatnya tampak menjulang.", () => [['viewpoint', "dari bawah"]]),
  copies: P(`Salinannya: dilaporkan sekitar ${M.MAO.copies / 1e6} juta dicetak.`, s => [["sejauh ini dicetak", `${M.n0(Math.round(M.copiesU(M.U(s, 'mao')) * M.MAO.copies / 1e6))} million`]]),
  // Longmen
  cliff: P(`Tebing batu kapur di Sungai Yi: ${M.n0(M.LONG.caves)} gua dan relung, sekitar ${M.n0(M.LONG.statues)} patung.`, () => [['inscriptions', `${M.n0(M.LONG.inscriptions)}`]]),
  vairocana: P(`Buddha Vairocana dari kuil Fengxian: ${M.LONG.vairocana} m, selesai ${M.LONG.done}.`, () => [['height', `${M.LONG.vairocana} m`]]),
  disciples: P("Dua murid, biksu Kasyapa dan Ananda, paling dekat dengan Buddha.", () => [['rank', 'second']]),
  bodhisattvas: P("Dua bodhisattva, bermahkota dan berhias permata.", () => [['rank', 'third']]),
  kings: P("Dua raja langit berbaju zirah.", () => [['rank', 'fourth']]),
  guardians: P("Dua penjaga, berotot dan melotot, di kedua ujung kelompok.", () => [['rank', 'outermost']]),
  ranks: P("Sosok-sosok diukur: Buddha paling tinggi, setiap tingkatan ke luar satu langkah lebih kecil, sehingga ukuran menunjukkan tingkatan.", s => [['risen', `${Math.round(100 * M.riseNine(M.U(s, 'longmen'))[0])}%`]]),
  // Borobudur
  kama: P(`${M.REALM3[0]}: bagian kaki, reliefnya ditutup oleh alas yang dibangun kemudian.`, () => [['realm', "1 dari 3"]]),
  rupa: P(`${M.REALM3[1]}: teras-teras persegi dan galeri-galeri reliefnya.`, () => [["panel relief", M.n0(M.BORO.panels)]]),
  arupa: P(`${M.REALM3[2]}: tiga teras bundar yang terbuka ke langit, dengan stupa agung di puncaknya.`, () => [['realm', "3 dari 3"]]),
  stupas: P(`${M.STUPAS} stupa berlubang, ${M.BORO.round.join(', ')}, masing-masing berisi Buddha yang duduk.`, () => [['stupas', `${M.STUPAS}`], ["Buddha seluruhnya", `${M.BORO.buddhas}`]]),
  climber: P("Seorang peziarah mendaki: mengitari tiap teras searah jarum jam, lalu naik ke teras berikutnya.", s => { const v = M.climb(M.U(s, 'borobudur')); return [['level', `${v.lvl + 2}`], ['realm', M.REALM3[M.realmOf(v.lvl)].split(',')[0]]]; }),
  // Angkor
  ocean: P(`Parit selebar ${M.ANGKOR.moat} m: lautan kosmis. Tepi luarnya sekitar ${M.ANGKOR.site[0]} × ${M.ANGKOR.site[1]} km.`, () => [['width', `${M.ANGKOR.moat} m`]]),
  enclosure: P(`Dinding luar, ${M.n0(M.ANGKOR.wall[0])} × ${M.n0(M.ANGKOR.wall[1])} m, dimasuki dari sisi barat.`, () => [['faces', 'west']]),
  galleries: P("Tiga galeri, masing-masing berada di dalam dan di atas galeri sebelumnya; galeri pertama memuat relief panjang.", () => [['galleries', '3']]),
  towers: P(`Lima menara dalam susunan quincunx, puncak-puncak Gunung Meru; menara tengah setinggi sekitar ${M.ANGKOR.tower} m.`, () => [['towers', `${M.ANGKOR.towers}`], ['central', `sekitar ${M.ANGKOR.tower} m`]]),
  // Jahangir
  jahangir: P("Jahangir di atas takhta jam pasir, dengan lingkaran cahaya matahari dan bulan sabit di belakangnya.", () => [['size', `${M.JAH.h} × ${M.JAH.w} cm`]]),
  rulers: P("Seorang sultan Utsmaniyah dan Raja James I dari Inggris, menunggu di bawah sang syekh.", () => [['figures', '2']]),
  shaikh: P("Syekh Husain dari makam Chishti di Ajmer, menerima kitab itu.", () => [['order', "Chishti"]]),
  bichitr: P("Potret diri Bichitr di bagian bawah, memegang sebuah lukisan.", () => [['artist', "Bichitr"]]),
  putti: P("Empat putti yang dipinjam dari seni Eropa: dua terbang di atas, dua di dekat jam pasir.", () => [['source', "Cetakan Eropa"]]),
  book: P("Kitab yang berpindah dari kaisar ke syekh: kebijaksanaan spiritual lebih dipilih daripada kekuasaan duniawi.", s => [['handed', `${Math.round(100 * M.bookU(M.U(s, 'jahangir')))}%`]]),
  // Taj Mahal
  water: P("Saluran air yang membagi taman menjadi empat, dan kolam di tengahnya: sungai-sungai surga.", () => [['plan', 'charbagh']]),
  charbagh: P("Charbagh: empat bagian, masing-masing dibagi lagi menjadi empat.", () => [['quarters', '4']]),
  tomb: P(`Makam: marmer putih dengan inlay pietra dura, setinggi sekitar ${M.TAJ.h} m hingga puncak finial, di ujung utara taman.`, () => [['built', `${M.TAJ.from}–${M.TAJ.to}`]]),
  minarets: P("Empat menara di sudut-sudut teras, sedikit miring ke arah luar.", () => [['minarets', '4']]),
  flank: P("Masjid di sisi barat dan balai tamu kembarannya di sisi timur.", () => [['plan', 'symmetric']]),
  visitor: P("Seorang pengunjung masuk dari gerbang selatan, dengan makam di depan sana melintasi seluruh taman.", s => [['walked', `${Math.round(100 * M.tajWalk(M.U(s, 'taj')))}%`]]),
  // Ryoan-ji
  gravel: P(`Kerikil putih yang digaru, sekitar ${M.RYO.w} × ${M.RYO.d} m, digaru membentuk garis-garis yang mengelilingi setiap kelompok batu.`, () => [['type', 'karesansui']]),
  earthwall: P("Dinding tanah yang rendah, tanah liat bercampur minyak, ternoda saat minyaknya merembes keluar.", () => [['sides', '2']]),
  veranda: P("Beranda aula kepala biara, tempat taman dilihat sambil duduk.", () => [['view', 'seated']]),
  rocks: P(`${M.RYO.rocks} batu dalam lima kelompok (${M.RYO.groups.join(', ')}), diletakkan di atas lumut.`, s => [["terlihat", `${M.RYO.rocks - M.hiddenFrom(M.viewX(M.U(s, 'ryoanji'))).length} of ${M.RYO.rocks}`]]),
  sight: P("Seorang pengamat yang duduk dan garis pandangnya: dari tempat duduk mana pun, setidaknya satu batu tertutup batu lain.", s => [['hidden', `${M.hiddenFrom(M.viewX(M.U(s, 'ryoanji'))).length}`]]),
};

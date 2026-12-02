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
    kicker: "Unit 8", title: "Asia Selatan, Timur dan Tenggara", sub: "300 BCE–1980 CE",
    body: `
      <p class="lede">Seni Asia dahulu dan kini bersifat global. ${M.UNIT.works} karya wajib unit ini bermula daripada sebuah stupa Buddha di tengah India, yang mula dibina pada abad ketiga SM, hingga sebuah poster China yang dicetak dalam ratusan juta salinan pada tahun 1960-an, dan datang dari India, China, Korea, Jepun, Kemboja dan Jawa.</p>
      <p>Dua daya menyelubungi semuanya. Agama: Buddha, Hindu, Dao, Konfusianisme dan Shinto masing-masing memerlukan bentuk baharu (stupa, kuil Hindu, ikon, taman Zen), dan banyak karya dalam unit ini dibuat untuk menyokong kepercayaan dan amalan. Dan pertukaran: Jalan Sutera di darat dan laluan laut monsun membawa agama Buddha dari India ke China, Korea dan Jepun, membawa porselin China ke barat, dan kemudian membawa Islam ke India dan cetakan Eropah kepada pelukis Mughal.</p>
      <p>Rajah ini menjalankan jam dari ${M.fmtYear(M.MAP.from)} hingga ${M.fmtYear(M.MAP.to)}: setiap karya muncul, ${red('red')}, di tapaknya apabila jam sampai pada tarikhnya. Karya yang berpindah (panji, pasu, cetakan) berdiri di tempat ia ditemui atau dibuat.</p>
      <table class="data">
        <tr><th>topik</th><th></th><th>karya</th></tr>
        <tr><td>8.1</td><td>Bahan, proses dan teknik</td><td>196, 204, 205, 210, 211</td></tr>
        <tr><td>8.2</td><td>Tujuan dan khalayak</td><td>192, 193, 194, 197, 200, 201, 202, 203, 206, 212</td></tr>
        <tr><td>8.3</td><td>Interaksi dalam dan merentas budaya</td><td>195, 198, 199, 208, 209</td></tr>
        <tr><td>8.4</td><td>Teori dan tafsiran</td><td>207</td></tr>
      </table>
      <p>Bentuk tersendiri rantau ini menurut CED: <b>stupa</b> peninggalan suci Buddha, <b>lukisan dakwat</b> monokrom pada sutera dan kertas, <b>pagoda</b>, taman batu dan rumah teh, serta <b>cetakan blok kayu</b> Jepun. Lukisan mengutamakan garis kontur berbanding pemodelan, dan di China <b>kaligrafi</b> dianggap lebih tinggi daripada lukisan. Unit 8 merangkumi ${M.UNIT.share} bahagian aneka pilihan, dua kali ganda berat Unit 1, 7 dan 9.</p>`,
    cam: { target: [ST.map - 2, 0, 1.0], az: 0, el: 64, dist: 104 }, lit: 'w192', look: {}, scene: 'map',
    fig: "Dua puluh satu karya, dari Sanchi ke Edo",
  },
  // ---------------- 8.1 Materials, processes and techniques ----------------
  {
    kicker: '8.1', title: "Mahkota emas dan jed", sub: "Silla, Korea: mahkota pokok dan tanduk rusa",
    body: `
      ${plate(196)}
      <p class="lede">Mahkota daripada kepingan emas nipis, tinggi ${M.CROWN.cm} cm, ditemui di busut utara makam berkembar Hwangnam Daechong di Gyeongju, ibu negara kerajaan Silla.</p>
      <p>Ikat kepala menampung ${M.CROWN.trees} tiang yang berbentuk <b>pokok</b> bergaya, dahannya berperingkat, dan di belakang ${M.CROWN.antlers} tiang yang berbentuk <b>tanduk rusa</b>. Ratusan kepingan emas kecil dan jed berbentuk koma (<b>gogok</b>) tergantung pada dawai di seluruh mahkota, supaya ia bergetar dan berkilau pada setiap gerakan; liontin panjang tergantung di sisi.</p>
      <p>Emas itu dipotong, ditebuk dan disambung dengan dawai: <b>kerja logam</b>, medium yang dinamakan oleh CED. Pokok dan tanduk rusa biasanya ditafsirkan melalui <b>perbomohan</b> Korea: pokok yang menghubungkan bumi dan langit, rusa haiwan suci, mahkota yang dipakai oleh pemerintah yang juga perantara upacara. Tali pinggang di busut yang sama ditulis untuk seorang wanita, maka busut utara ini dianggap milik seorang permaisuri; mahkota raja di busut selatan ialah gangsa bersalut emas. Kerana begitu nipis dan tergantung longgar, ia mungkin dibuat untuk upacara dan pengebumian dan bukan untuk pemakaian harian.</p>
      <p>Dalam peperiksaan: kaitkan dengan Silla melalui bentuknya (pokok, tanduk rusa, gogok), dan hubungkan bahan dengan status dan kepercayaan. Rajah ini memutarkannya: ${red('red')} tiang berbentuk pokok, ${blue('blue')} tanduk rusa.</p>`,
    cam: { target: [ST.crown, 2.9, 0], az: 16, el: 14, dist: 15 }, lit: 'trees', look: {}, scene: 'crown',
    fig: "Pokok di hadapan, tanduk rusa di belakang",
  },
  {
    kicker: '8.1', title: "Pasu David", sub: "porselin biru-putih bertarikh yang paling awal",
    body: `
      ${plate(204)}
      <p class="lede">A pair of temple vases, each about ${M.VASES.cm} cm high, of white <b>porcelain</b> painted in cobalt blue <b>under the glaze</b>, made in the Yuan (Mongol) dynasty and dated by their inscriptions to ${M.VASES.year}.</p>
      <p>Each is painted in bands: a four-clawed <b>dragon</b> among clouds winds round the body, phoenixes fly on the neck, and bands of flowers and leaves fill the rest; the handles are shaped as elephants’ heads. The cobalt is painted on the unfired clay, the vase is glazed and fired once at high heat, and the blue fuses under a clear, glassy skin.</p>
      <p>The inscription on each neck names the donor, Zhang Wenjin, and records that he gave the pair, with an incense burner, to a Daoist temple of General Hu Jingyi in Jiangxi, to pray for his family’s protection and prosperity. The vases are named for Sir Percival David, who bought one in the 1920s and reunited the pair in 1935. Because they carry a date, they anchor the history of Chinese blue-and-white: when David found them, they were the earliest dated pieces known.</p>
      <p>On the exam: high-fired porcelain and cobalt underglaze as a Chinese technical achievement, and blue-and-white as a trade good imitated from Iran to Europe. The figure: ${red('red')} the dated inscriptions, ${blue('blue')} the cobalt dragons.</p>`,
    cam: { target: [ST.vases, 1.8, 0], az: 0, el: 8, dist: 15 }, lit: 'inscription', look: {}, scene: 'vases',
    fig: "Sepasang, setiap satu bertarikh pada lehernya",
  },
  {
    kicker: '8.1', title: "Potret Sin Sukju", sub: "seorang pegawai Joseon, duduk, dalam jubah pangkatnya",
    body: `
      ${plate(205)}
      <p class="lede">Sin Sukju (${M.SUKJU.born}–${M.SUKJU.died}) ialah seorang sarjana-pegawai Joseon Korea yang berkhidmat kepada beberapa raja, naik ke jawatan tertinggi dan terlibat dalam penciptaan abjad Korea, Hangul. Potret ini dilukis oleh <b>Biro Lukisan Diraja</b> istana, mungkin pada 1455, ketika dia berusia kira-kira 38 tahun dan telah dinamakan subjek berjasa.</p>
      <p>Dia duduk penuh pada kerusi dalam pakaian rasmi: topi kasa hitam dengan sayap sisi, jubah panjang, dan pada dadanya sebuah <b>lencana pangkat</b>, segi empat sama bersulam sepasang burung di celah awan yang memberitahu mana-mana penonton kedudukannya dalam hierarki awam. Badan itu membentuk segi tiga yang lebar dan stabil; muka dilukis dengan garis halus dengan sedikit bayang, jubah dengan warna rata dan lipatan yang tajam.</p>
      <p>Tekniknya ialah perkara pokok CED: <b>dakwat dan warna di atas sutera</b>, garis halus untuk muka, warna rata untuk jubah, dilukis oleh pelukis istana terlatih dan bukan amatur sarjana. Tujuannya bersifat <b>Konfusian</b>: potret subjek berjasa menghormati perkhidmatan setia, dan disimpan serta dihormati oleh keturunannya (kaum Goryeong Sin masih memilikinya) dalam upacara untuk nenek moyang. Rupa itu penting, kerana potret mewakili orangnya.</p>
      <p>Rajah ini: susunan gulungan, ${blue('blue')} segi tiga badan yang duduk, ${red('red')} lencana pangkat di tengahnya.</p>`,
    cam: { target: [ST.sukju, 2.2, 0], az: 0, el: 4, dist: 15 }, lit: 'badge', look: {}, scene: 'sukju',
    fig: "Segi tiga, dan lencana pangkat",
  },
  {
    kicker: '8.1', title: "Bunga Plum Putih dan Merah", sub: "Sepasang skrin emas Ogata Korin",
    body: `
      ${plate(210)}
      <p class="lede">Sepasang <b>skrin lipat</b> dua panel (byobu), setiap satu ${M.KORIN.h} × ${M.KORIN.w} cm, oleh Ogata Korin, pada zaman Edo: sepohon plum putih tua pada skrin kiri, sepohon plum merah muda pada skrin kanan, dan di antaranya anak sungai yang melebar apabila datang ke arah kita.</p>
      <p>Latarnya ialah <b>daun emas</b>. Anak sungai itu dibentang dalam <b>daun perak</b> bercorak jalur berpusar; perak itu telah menghitam dengan masa, sebab itu ia kini kelihatan gelap (kajian 2011 oleh Muzium MOA mengesahkan ia perak). Batang pokok menggunakan <b>tarashikomi</b>, dakwat atau warna dititiskan pada lapisan yang masih basah supaya ia bertakung dan kabur menjadi kulit kayu berbintik. Air yang rata dan hiasan berhadapan pokok yang realistik: dua cara melihat pada satu permukaan.</p>
      <p>Korin ialah nama bagi aliran <b>Rinpa</b> (“Rin” daripada Korin), gaya hiasan yang dia ambil daripada pelukis terdahulu Tawaraya Sotatsu dan Hon’ami Koetsu. Skrin seperti ini membahagi dan menghiasi bilik untuk saudagar kaya dan samurai; apabila dilipat, susunan itu terpecah menjadi zigzag dan anak sungai berpusing bersamanya.</p>
      <p>CED memasangkan karya ini dengan <i>Ombak Besar</i> untuk perbandingan. Rajah ini melipat dan membuka skrin: ${red('red')} plum merah, ${blue('blue')} anak sungai.</p>`,
    cam: { target: [ST.korin, 1.5, 0.4], az: 0, el: 14, dist: 17 }, lit: 'redplum', look: {}, scene: 'korin',
    fig: "Dua skrin, dilipat dan dibuka",
  },
  {
    kicker: '8.1', title: "Di Bawah Ombak di Kanagawa", sub: "Ombak Besar Hokusai, cetakan blok kayu",
    body: `
      ${plate(211)}
      <p class="lede">Sebuah <b>cetakan blok kayu polikrom</b>, ${M.WAVE.h} × ${M.WAVE.w} cm dalam cetakan Muzium Metropolitan, oleh Katsushika Hokusai, daripada sirinya <i>Tiga Puluh Enam Pemandangan Gunung Fuji</i> (${M.WAVE.series} cetakan, kemudian ${M.WAVE.series + M.WAVE.added}).</p>
      <p>Ombak yang besar melengkung di atas tiga bot yang didayung, puncaknya pecah menjadi buih seperti cakar; jauh dan kecil, <b>Gunung Fuji</b> duduk di bawahnya, dan ombak kecil di latar depan mengulangi bentuk kerucutnya. Ufuk rendah dan ruang menjauh dengan cara Barat yang dipelajari Hokusai daripada cetakan Eropah, sementara garis, warna rata dan corak kekal Jepun.</p>
      <p>Cetakan blok kayu (<b>ukiyo-e</b>, “gambar dunia terapung”) ialah kerja pasukan: artis melukis reka bentuk, pengukir memotong satu blok untuk setiap warna, pencetak mendakwat dan menekannya mengikut tertib, dan penerbit (di sini Nishimuraya Yohachi) membayar dan menjual. Biru tua ialah <b>biru Prusia</b>, pigmen sintetik yang diimport melalui orang Belanda dan baru murah di Jepun. Cetakan murah, dibuat beribu-ribu untuk khalayak bandar: kira-kira seribu cetakan dibuat pada mulanya, mungkin lapan ribu kesemuanya.</p>
      <p>Pengaruhnya merebak ke barat: apabila Jepun membuka diri kepada perdagangan, cetakan seperti ini menyuburkan <b>Japonisme</b> di Eropah (Debussy meletakkan ombak itu pada kulit <i>La Mer</i>, 1905). Rajah ini: ${red('red')} ombak, dilukis ketika ia naik, ${blue('blue')} Fuji.</p>`,
    cam: { target: [ST.wave, 1.8, 0], az: 0, el: 4, dist: 13 }, lit: 'wave', look: {}, scene: 'wave',
    fig: "Ombak, dan Fuji di bawahnya",
  },
  // ---------------- 8.2 Purpose and audience ----------------
  {
    kicker: '8.2', title: "Stupa Agung di Sanchi", sub: "kubah pepejal peninggalan suci, dikelilingi dalam ibadat",
    body: `
      ${plate(192)}
      <p class="lede"><b>Stupa</b> ialah busut yang dibina di atas peninggalan Buddha atau guru suci. Stupa Agung di Sanchi, ${M.SANCHI.d} m lebar dan ${M.SANCHI.h} m tinggi, bermula sebagai busut bata di bawah maharaja Maurya Ashoka pada abad ketiga SM, digandakan dan disalut batu pada abad kedua, dan diberi ${M.SANCHI.gates} pintu gerbang berukirnya sekitar abad pertama SM.</p>
      <p>Ia pepejal: tiada bahagian dalam untuk dimasuki. Kubah (<b>anda</b>) berdiri di atas teres; di atasnya, pagar segi empat sama (<b>harmika</b>) mengelilingi tiang dengan tiga payung batu (<b>chattra</b>), tanda penghormatan. Pagar batu (<b>vedika</b>) mengelilingi lorong di sekeliling tapak, dan empat <b>torana</b> berdiri di penjuru mata angin, palang silangnya diukir dengan kehidupan lampau dan kehidupan Buddha, serta roh pokok yang jelita (<b>yakshi</b>) yang membawa kesuburan dan tuah.</p>
      <p>Fungsinya ialah upacara: <b>pradakshina</b>, berjalan mengikut arah jam mengelilingi kubah dengan kubah sentiasa di sebelah kanan, meditasi dalam gerakan. Kubah lazimnya ditafsirkan sebagai gunung dunia dan tiang sebagai paksi dunia. Dalam relief awal, Buddha sendiri tidak pernah ditunjukkan dalam rupa manusia; dia hadir melalui tanda: tapak kaki, takhta kosong, pokok, roda.</p>
      <p>Rajah ini: ${red('red')} seorang peziarah masuk di pintu gerbang timur dan berjalan sekali keliling, ${blue('blue')} pintu gerbang.</p>`,
    cam: { target: [ST.sanchi, 0.9, 0], az: 24, el: 32, dist: 20 }, lit: 'pilgrim', look: {}, scene: 'sanchi',
    fig: "Sekali keliling, mengikut arah jam",
  },
  {
    kicker: '8.2', title: "Pahlawan terakota", sub: "tentera untuk mengawal maharaja pertama China",
    body: `
      ${plate(193)}
      <p class="lede">Qin Shi Huangdi menyatukan China pada 221 SM dan menggelar dirinya maharaja pertamanya. Berhampiran busut pengebumiannya di timur Xi’an, petani yang menggali perigi pada ${A.found} terjumpa lubang berisi askar tanah liat bersaiz sebenar, yang pertama daripada tiga. Ketiga-tiganya menyimpan lebih ${n0(A.figures)} figura; lubang 1 sahaja, kira-kira ${A.pit[0]} × ${A.pit[1]} m, dianggarkan menyimpan sekitar ${n0(A.pit1)}.</p>
      <p>Mereka berdiri dalam susunan perang, menghadap timur, dalam koridor yang dibahagi oleh dinding tanah: pemanah, infantri, kereta kuda dengan kuda, pegawai. Setiap satu dipasang daripada bahagian yang dibuat dalam <b>acuan</b> (alas dan kaki, kaki, batang tubuh, lengan, tangan, kepala) kemudian disiapkan dengan tangan, supaya muka, rambut dan pakaian berbeza: <b>pengeluaran modular</b> berskala industri yang masih memberi keperibadian. Mereka dilukis dengan warna terang, kini kebanyakannya mengelupas, dan memegang senjata gangsa sebenar.</p>
      <p>Tujuannya ialah berkhidmat dan melindungi maharaja di akhirat, sebahagian daripada kompleks makam yang luas; ahli sejarah Sima Qian menulis bahawa 700,000 buruh membinanya. Busut itu sendiri tidak pernah dibuka. Tentera ini ialah bukti negara Qin: penyeragaman (tulisan, timbangan, wang syiling, dan di sini askar) dan kuasa mengerahkan tenaga buruh pada skala ini.</p>
      <p>Rajah ini: barisan lubang 1, dan dalam ${red('red')} seorang askar, kira-kira ${A.m} m tinggi, dipasang daripada bahagiannya satu demi satu.</p>`,
    cam: { target: [ST.warriors + 0.6, 0.6, -1.0], az: 22, el: 28, dist: 20 }, lit: 'soldier', look: {}, scene: 'warriors',
    fig: "Seorang askar, daripada bahagian-bahagian",
  },
  {
    kicker: '8.2', title: "Panji pengebumian Puan Dai", sub: "peta kosmos daripada sutera, diletakkan di atas keranda beliau",
    body: `
      ${plate(194)}
      <p class="lede">Panji berbentuk T daripada sutera berwarna, ${M.DAI.cm} cm panjang, ditemui pada ${M.DAI.found} di makam 1 di Mawangdui, Changsha, diletakkan di atas keranda paling dalam daripada empat keranda bersarang milik Xin Zhui, Puan Dai, isteri Marquis Dai, yang meninggal sekitar ${-M.DAI.died} SM. Jasadnya, dimeterai dalam arang dan tanah liat, ditemui dalam keadaan terpelihara dengan luar biasa.</p>
      <p>Ia dibaca dari bawah ke atas dalam tiga alam. Di bawah, <b>dunia bawah</b>: seorang gergasi yang berdiri di atas ikan dan ular menyokong bumi. Di atasnya, <b>dunia orang hidup</b>: pelayat pada pengebumian dengan bekas upacara. Kemudian Puan Dai sendiri, bersandar pada tongkat, dengan pengiring di belakangnya dan figura melutut di hadapannya, di bawah kanopi. <b>Cakera bi</b> jed, dengan dua naga disirat melaluinya, menyambungkan alam. Di atas, pada palang, <b>syurga</b>: matahari dengan burung gagak di dalamnya, bulan sabit dengan katak, dewa berbadan ular, dan pintu gerbang syurga bersama penjaganya.</p>
      <p>Tujuannya diperdebatkan: panji yang dibawa dalam perarakan pengebumian, imej untuk memanggil kembali roh, atau panduan bagi perjalanan rohnya kepada para abadi. Ketiga-tiganya meletakkan si mati dalam susunan kosmik, gagasan Han China tentang alam semesta yang berlapis dan berkait.</p>
      <p>Rajah ini: alam bagi huruf T, ${blue('blue')} cakera bi, ${red('red')} Puan Dai dan rohnya naik ke arah syurga.</p>`,
    cam: { target: [ST.dai, 2.6, 0], az: 0, el: 4, dist: 16 }, lit: 'lady', look: {}, scene: 'dai',
    fig: "Tiga alam pada satu panji",
  },
  {
    kicker: '8.2', title: "Todai-ji", sub: "Buddha Agung seorang maharaja dan penjaga gergasinya",
    body: `
      ${plate(197)}
      <p class="lede">Pada ${T.edict} Maharaja Shomu memerintahkan sebuah Buddha gangsa raksasa, dan kuil Todai-ji di Nara dibina untuk menempatkannya, sebagai ketua rangkaian kuil wilayah di seluruh Jepun. Mata Buddha itu dilukis pada ${T.eye}, dalam upacara yang dihadiri sami dari sejauh India.</p>
      <p>Buddha Agung ialah <b>Vairocana</b>, Buddha kosmik, duduk, kira-kira ${T.buddha} m tinggi, dituang dalam gangsa secara berbahagian. Dewannya, <b>Daibutsuden</b>, telah terbakar dan dibina semula; yang sekarang, siap pada ${T.rebuilt}, kira-kira ${T.wide} m lebar, lebih sempit daripada yang pertama, kira-kira ${T.wideOld} m; ia lama menjadi bangunan kayu terbesar di dunia. Kayu dengan bumbung jubin seramik mengikut model China, seperti yang dicatat CED tentang seni bina Jepun.</p>
      <p>Pintu gerbang selatan yang besar (<b>Nandaimon</b>), dibina semula pada akhir abad ke-12, menempatkan dua <b>Nio</b>, raja penjaga yang garang kira-kira ${T.nio} m tinggi, diukir pada ${T.nioYear} oleh Unkei dan Kaikei bersama aliran Kei dalam kira-kira ${T.days} hari. Ia dibuat dengan <b>blok kayu bercantum</b> (yosegi-zukuri), banyak blok diukir secara berasingan dan dipasang, yang membolehkan pasukan bekerja pantas dan mengelakkan kayu retak. Realisme berotot mereka adalah ciri zaman Kamakura.</p>
      <p>Tujuan: naungan maharaja menjadikan agama Buddha agama negara, dan Todai-ji pusatnya. Rajah ini: ${red('red')} Buddha di dalam dewan yang dipotong terbuka, dewan pertama yang lebih lebar sebagai bayang, ${blue('blue')} Nio di pintu gerbang.</p>`,
    cam: { target: [ST.todaiji, 2.0, 1.2], az: 32, el: 24, dist: 26 }, lit: 'buddha', look: {}, scene: 'todaiji',
    fig: "Buddha, dewan, penjaga",
  },
  {
    kicker: '8.2', title: "Kuil Lakshmana", sub: "kuil Hindu sebagai gunung yang naik ke sanktumnya",
    body: `
      ${plate(200)}
      <p class="lede">Sebuah kuil Vishnu di Khajuraho, mula dibina oleh raja Chandella, Yashovarman, dan ditahbiskan pada ${M.LAK.year} di bawah anak lelakinya Dhanga, menurut prasastinya. Kuil ini dibina daripada batu pasir dalam gaya utara, <b>Nagara</b>.</p>
      <p>Kuil Hindu ialah rumah bagi seorang dewa. Penyembah menaiki <b>pelantar</b> (jagati) yang tinggi dari timur dan melalui serambi masuk, sebuah dewan (<b>mandapa</b>), sebuah dewan besar dan sebuah ruang legar ke dalam <b>garbhagriha</b> yang gelap, “bilik rahim”, tempat patung dewa itu disimpan. Di atas setiap ruang, bumbung semakin tinggi, sehingga menara tertinggi, <b>shikhara</b>, berdiri di atas sanctum, dikelilingi menara kecil: barisan puncak gunung, gunung suci Meru atau Kailasa. Di sudut pelantar berdiri empat kuil yang lebih kecil, menjadikan lima kesemuanya, pelan <b>panchayatana</b>.</p>
      <p>Dinding luar memuatkan jalur arca: dewa-dewa, wanita kayangan, dan pasangan (<b>mithuna</b>), sebahagiannya berpelukan, dibaca sebagai pembawa tuah dan sebagai imej penyatuan dengan yang ilahi. Ibadat ialah <b>darshan</b>, melihat dan dilihat oleh dewa, serta mengelilingi kuil. Pelan ini membawa dari dunia luar yang terang ke pusat yang gelap.</p>
      <p>Figura menaiki bumbung mengikut urutan, dari serambi ke menara: ${red('red')} sanctum dan shikhara-nya, ${blue('blue')} empat kuil sudut.</p>`,
    cam: { target: [ST.lakshmana, 2.0, 0], az: 14, el: 16, dist: 26 }, lit: 'shikhara', look: {}, scene: 'lakshmana',
    fig: "Bumbung naik ke sanktum",
  },
  {
    kicker: '8.2', title: "Pengembara di Celah Gunung dan Sungai", sub: "Landskap monumental Fan Kuan",
    body: `
      ${plate(201)}
      <p class="lede">Gulungan gantung dalam dakwat dan warna cerah di atas sutera, ${M.FAN.h} × ${M.FAN.w} cm, oleh Fan Kuan, pelukis Dinasti Song Utara yang dikatakan hidup sebagai pertapa di gunung (Muzium Istana Kebangsaan, Taipei).</p>
      <p>Ia dibina dalam tiga zon. Batu besar memenuhi latar depan. Di latar tengah, pokok memahkotai permatang, bumbung kuil kelihatan di celah-celahnya, dan di kanan bawah sekumpulan baghal kecil bersama <b>pengembaranya</b> datang di sepanjang laluan. Jalur kabus memotong pandangan; di belakangnya sebuah <b>gunung monumental</b> naik memenuhi dua pertiga sutera, air terjun nipis jatuh di mukanya. Sapuan tekstur seperti titik hujan membentuk batu. Tiada satu sudut pandangan: kita melihat latar depan dari atas dan ke puncak dari bawah.</p>
      <p>Skala itulah maknanya: manusia kecil dan alam besar serta teratur, imej gagasan kosmos Dao dan Neo-Konfusian, yang mana seseorang menemui tempat melalui keharmonian dengannya. Landskap menjadi subjek utama lukisan China. Tandatangan Fan Kuan hanya ditemui pada 1958, tersembunyi di celah daun di sebelah pengembara.</p>
      <p>Rajah ini: ${blue('blue')} garis luar gunung, ${red('red')} pengembara di kakinya.</p>`,
    cam: { target: [ST.fankuan, 2.5, 0], az: 0, el: 4, dist: 16 }, lit: 'travelers', look: {}, scene: 'fankuan',
    fig: "Pengembara, dan gunung",
  },
  {
    kicker: '8.2', title: "Shiva sebagai Penguasa Tarian", sub: "Nataraja: gangsa Chola untuk perarakan",
    body: `
      ${plate(202)}
      <p class="lede">Shiva menari tarian kebahagiaan yang mencipta dan memusnahkan alam semesta, di dalam gelang api. <b>Gangsa tuang</b> ini dibuat dengan kaedah <b>lilin hilang</b> di bawah Dinasti Chola di Tamil Nadu, India selatan; yang di Muzium Metropolitan tingginya 68.3 cm.</p>
      <p>Setiap unsur ialah ikonografi. Pada tangan kanan atas, gendang kecil (<b>damaru</b>), yang bunyinya mencipta; pada kiri atas, api, yang memusnahkan. Tangan kanan bawah diangkat dalam mudra <b>abhaya</b>, “jangan takut.” Tangan kiri bawah melintang badan dan menunjuk ke bawah ke kaki kiri yang diangkat, yang menawarkan pembebasan. Kaki kanan memijak <b>Apasmara</b>, orang kerdil kejahilan. Rambut gimbalnya berterbangan mengikut kelajuan tarian, dewi sungai Ganga terperangkap di dalamnya; gelang api (<b>prabhamandala</b>) ialah kosmos itu sendiri.</p>
      <p>Gangsa sebegini bersifat <b>perarakan</b>: dihias, dikalungi bunga dan dibawa keluar dari kuil pada tiang pada hari perayaan, supaya dewa dapat dilihat oleh semua (<b>darshan</b>). Perkara pokok CED: amalan Hindu bersifat ikonik, maka imej dewa adalah pusat ibadat. Tarian itu dikaitkan dengan kuil Chidambaram.</p>
      <p>Rajah ini: ${red('red')} Shiva, bergoyang dalam tarian, ${blue('blue')} gelang api.</p>`,
    cam: { target: [ST.nataraja, 1.9, 0], az: 0, el: 6, dist: 15 }, lit: 'shiva', look: {}, scene: 'nataraja',
    fig: "Tarian dalam gelang api",
  },
  {
    kicker: '8.2', title: "Serangan Malam ke atas Istana Sanjô", sub: "gulungan tangan Jepun tentang peperangan, dibaca dari kanan ke kiri",
    body: `
      ${plate(203)}
      <p class="lede"><b>Gulungan tangan</b> dakwat dan warna pada kertas, lukisan setinggi ${M.SANJO.h} cm dan sepanjang ${M.SANJO.w} cm (Museum of Fine Arts, Boston), daripada gulungan bergambar peristiwa zaman Heiji, dilukis pada zaman Kamakura, kira-kira seabad selepas peristiwa itu.</p>
      <p>Pada malam ${M.SANJO.attack} (Heiji 1, bulan kedua belas), Fujiwara no Nobuyori dan sekutu Minamoto-nya menyerang Istana Sanjô di Kyoto, membakarnya dan membawa pergi maharaja bersara Go-Shirakawa. Gulungan ini dibaca dari <b>kanan ke kiri</b>, dibuka sepanjang sehasta pada satu masa: kereta dan penunggang kuda meluru masuk; istana terbakar, bumbungnya dilihat dari atas secara serong, sekumpulan askar, pemanah dan mayat di sekelilingnya; kemudian tentera menunggang keluar ke kiri bersama tawanannya.</p>
      <p>Gayanya ialah <b>yamato-e</b>, lukisan gaya Jepun: warna terang, garisan halus, sudut pandang tinggi yang serong ke dalam bangunan. Gulungan itu mengawal masa: pembaca mendedahkan cerita secara berurutan, dan kebakaran ialah kemuncaknya di tengah. Penontonnya ialah istana dan golongan elit pahlawan, dan ia meraikan kebangkitan samurai, yang akan memerintah Jepun selama berabad-abad bermula dengan keshogunan Kamakura.</p>
      <p>Rajah membuka gulungan dari hujung kanannya: ${red('red')} istana yang terbakar, ${blue('blue')} penunggang yang berlepas.</p>`,
    cam: { target: [ST.sanjo + 0.5, 0.4, 0.2], az: 0, el: 58, dist: 10 }, lit: 'fire', look: {}, scene: 'sanjo',
    fig: "Sepanjang sehasta pada satu masa",
  },
  {
    kicker: '8.2', title: "Kota Larangan", sub: "istana maharaja pada paksi dunia",
    body: `
      ${plate(206)}
      <p class="lede">Istana diraja Beijing, dibina ${F.from}–${F.to} untuk maharaja Yongle dari Dinasti Ming, yang memindahkan ibu negara ke sana, dan menjadi kediaman ${F.emperors} maharaja Dinasti Ming dan Qing sehingga yang terakhir turun takhta. Ia meliputi ${F.long} × ${F.wide} m di dalam parit selebar ${F.moat} m dan tembok setinggi ${F.wall} m; ia menjadi Muzium Istana sejak 1925.</p>
      <p>Ia “terlarang” kerana tiada siapa boleh masuk tanpa izin maharaja. Segala-galanya disusun pada <b>paksi utara–selatan</b> yang ketat, menghadap selatan seperti yang dikehendaki upacara China daripada seorang pemerintah. Pengunjung masuk melalui <b>Pintu Meridian</b> berbentuk U dan melintasi halaman besar ke <b>halaman luar</b>: tiga dewan negara, yang terbesar ialah <b>Dewan Keharmonian Tertinggi</b>, dewan takhta, yang dinaikkan di atas teres marmar tiga tingkat. Di belakangnya terletak <b>halaman dalam</b>, tempat kediaman, dan Taman Diraja. Dewan sisi berulang dalam pasangan cermin di kedua-dua sisi paksi.</p>
      <p>Pelan itu menyatakan hierarki Konfusianisme, yang diketengahkan oleh CED untuk China (“masyarakat berhierarki dan berbeza-beza”): setiap pintu, halaman dan anak tangga membawa pengunjung lebih dekat kepada maharaja, Anak Langit di tengah dunia. Jubin bumbung berkaca kuning dikhaskan untuk maharaja; saiz dewan, bilangan patung pada rabung bumbung dan ketinggian teres menandakan pangkat.</p>
      <p>Rajah: ${red('red')} paksi dan seorang pengunjung berjalan di atasnya dari selatan ke utara, ${blue('blue')} parit.</p>`,
    cam: { target: [ST.forbidden, 0, 0.4], az: 18, el: 52, dist: 30 }, lit: 'axis', look: {}, scene: 'forbidden',
    fig: "Dari pintu ke taman, sepanjang paksi",
  },
  {
    kicker: '8.2', title: "Pengerusi Mao dalam Perjalanan ke Anyuan", sub: "lukisan yang dijadikan poster untuk setiap rumah",
    body: `
      ${plate(212)}
      <p class="lede">Pada ${M.MAO.year}, semasa Revolusi Kebudayaan, pelajar Liu Chunhua melukis Mao Zedong muda berjalan ke lombong arang batu Anyuan di Jiangxi pada ${M.MAO.walk}, untuk menyusun pekerja lombong. Lukisan minyak itu diterbitkan semula sebagai <b>litograf berwarna</b>; dilaporkan kira-kira ${M.MAO.copies / 1e6} juta salinan telah dicetak.</p>
      <p>Mao melangkah ke arah kita dengan jubah cendekiawan panjang, penumbuk digenggam, payung kertas berminyak di bawah lengannya, kepalanya tegak. Kita melihatnya dari bawah dengan latar langit awan yang menyibak dan gunung: dia muda, tenang, tekad, hampir bercahaya. Gayanya ialah <b>realisme sosialis</b>, gaya akademik dan naturalistik dari Kesatuan Soviet, dibuat supaya dapat dibaca serta-merta oleh semua orang.</p>
      <p>Tujuannya bersifat politik. Imej itu meletakkan Mao di tengah mogok Anyuan pada 1922, kisah yang pernah memberi kredit kepada saingannya Liu Shaoqi, yang ketika itu sedang disingkirkan, dan penyusun Li Lisan. Dicetak dalam ratusan juta, dipasang di rumah, pejabat dan sekolah, diletakkan pada lencana dan setem, ia berfungsi untuk kultus Mao seperti ikon agama berfungsi untuk kebaktian; CED menyenaraikannya antara karya tujuan dan khalayak.</p>
      <p>Rajah: ${red('red')} Mao pada poster, ${blue('blue')} salinan yang bertimbun, setiap helaian ${M.MAO.copies / 30 / 1e6} juta.</p>`,
    cam: { target: [ST.mao - 0.4, 1.9, 0], az: 0, el: 6, dist: 20 }, lit: 'mao', look: {}, scene: 'mao',
    fig: "Satu imej, sembilan ratus juta kali",
  },
  // ---------------- 8.3 Interactions within and across cultures ----------------
  {
    kicker: '8.3', title: "Gua Longmen", sub: "arca Buddha dipahat pada tebing sungai",
    body: `
      ${plate(195)}
      <p class="lede">Sepanjang kira-kira satu kilometer tebing batu kapur di kedua-dua tebing Sungai Yi, di selatan Luoyang, para pengukir memahat ${n0(L.caves)} gua dan relung dengan kira-kira ${n0(L.statues)} patung dan ${n0(L.inscriptions)} prasasti, dari 493, ketika Wei Utara memindahkan ibu kota mereka ke sini, hingga zaman Song.</p>
      <p>Yang terhebat ialah <b>kuil Fengxian</b> terbuka, diukir untuk maharaja Tang, Gaozong, dan siap pada ${L.done}. Buddha <b>Vairocana</b> yang duduk, setinggi ${L.vairocana} m, bersemayam di tengah, diapit dua murid sami, dua <b>bodhisattva</b> bermahkota, dua raja langit dan dua penjaga garang: sembilan figura, disusun mengikut saiz dan ketenangan dari Buddha yang tenang ke luar hingga penjaga yang berotot, satu <b>hierarki skala</b>. Maharani Wu Zetian dikatakan menderma 20,000 untai wang tunai daripada peruntukan kosmetiknya untuk kuil ini.</p>
      <p>Tapak ini berkenaan <b>interaksi</b>: gua Buddha ukiran batu sampai ke China dari India melalui <b>Jalan Sutera</b>, merentasi Asia Tengah. Figura Wei yang lebih awal langsing dan abstrak; Vairocana zaman Tang penuh, bulat dan semula jadi, satu sintesis China daripada sumber India dan Asia Tengah, dan imejnya pula sampai ke Korea dan Jepun (bandingkan Vairocana di Todai-ji). CED mencadangkan jaringan konsep yang mengaitkan Longmen, Borobudur dan Taj Mahal.</p>
      <p>Figura: gua terbuka dalam tebing relungnya; sebatang rod mengukur setiap peringkat bergilir-gilir di sebelah ${red('red')} Buddha, ${blue('blue')} penjaga di hujung.</p>`,
    cam: { target: [ST.longmen, 3.2, 0], az: 0, el: 12, dist: 34 }, lit: 'vairocana', look: {}, scene: 'longmen',
    fig: "Sembilan patung, disusun mengikut saiz",
  },
  {
    kicker: '8.3', title: "Candi Borobudur", sub: "gunung Buddha yang didaki secara lingkaran",
    body: `
      ${plate(198)}
      <p class="lede">Built by the Sailendra dynasty in central Java over a natural hill, about 123 m square at the base: ${B.square} square terraces and 3 round ones, ${B.buddhas} Buddha statues and ${n0(B.panels)} relief panels, the largest Buddhist monument in the world.</p>
      <p>It is a stupa and a <b>mandala</b>, a diagram of the cosmos, climbed in stages. The pilgrim walks each terrace <b>clockwise</b> before going up, through three realms: the foot, <b>Kamadhatu</b>, the world of desire, whose reliefs of cause and effect were later covered by an added base; the square galleries, <b>Rupadhatu</b>, the world of forms, walled with narrative reliefs of the Buddha’s lives and teaching; and the round terraces, <b>Arupadhatu</b>, the formless world, open to the sky, where ${M.STUPAS} perforated stupas (${B.round.join(', ')}) each hold a seated Buddha half seen through the stone lattice. At the summit, a great closed stupa.</p>
      <p>Borobudur shows Indic religion grafted onto Southeast Asia: Indian Buddhism, carried along the monsoon sea routes, built in Javanese volcanic stone by a local dynasty. Abandoned and overgrown, it was cleared in the 19th century and restored from 1975 to 1982 with UNESCO.</p>
      <p>The figure: ${red('red')} a pilgrim climbing round each level, ${blue('blue')} the ${M.STUPAS} stupas.</p>`,
    cam: { target: [ST.borobudur, 1.6, 0], az: 28, el: 34, dist: 30 }, lit: 'climber', look: {}, scene: 'borobudur',
    fig: "Mengelilingi setiap aras, kemudian naik",
  },
  {
    kicker: '8.3', title: "Angkor Wat dan Angkor Thom", sub: "gunung-kuil Khmer dan kota di sebelahnya",
    body: `
      ${plate(199)}
      <p class="lede">Angkor ialah ibu kota empayar Khmer di Kemboja. Kuil terhebatnya, <b>Angkor Wat</b>, dibina pada separuh pertama abad ke-12 untuk Raja Suryavarman II dan dipersembahkan kepada dewa Hindu Vishnu.</p>
      <p>Ia ialah <b>kuil-gunung</b>, model kosmos Hindu. Sebuah parit selebar ${G.moat} m, lautan di sekeliling dunia, mengelilingi keseluruhannya, tepi luarnya kira-kira ${G.site[0]} × ${G.site[1]} km; di dalamnya, dinding luar berukuran ${n0(G.wall[0])} × ${n0(G.wall[1])} m. Tiga galeri naik satu di dalam dan di atas yang lain, dan lima menara dalam susunan <b>quincunx</b> (empat sudut dan satu tengah) mewakili lima puncak <b>Gunung Meru</b>, yang tengah kira-kira ${G.tower} m tinggi. Luar biasanya ia menghadap <b>barat</b>, arah yang dikaitkan dengan kematian, yang menunjukkan ia juga kuil pengebumian raja. Galerinya memuatkan relief panjang, antaranya <b>Pengadukan Lautan Susu</b>, kira-kira 49 m: dewa dan syaitan menarik seekor ular besar untuk mengaduk elixir keabadian daripada laut.</p>
      <p>Lewat abad itu, Jayavarman VII membina kota bertembok <b>Angkor Thom</b>, 3 km setiap sisi, dengan Bayon di tengahnya; beliau seorang <b>penganut Buddha</b> Mahayana, dan menaranya memuatkan wajah-wajah besar, dibaca sebagai bodhisattva Avalokiteshvara, raja, atau kedua-duanya. Angkor menunjukkan agama India yang disesuaikan oleh istana Asia Tenggara, dan peralihan daripada naungan Hindu kepada Buddha dalam satu kota.</p>
      <p>Figura membinanya dari luar ke dalam: ${blue('blue')} parit, ${red('red')} lima menara (kuil mengikut skala, dinding dan paritnya ditarik masuk).</p>`,
    cam: { target: [ST.angkor, 0.6, 0], az: 20, el: 40, dist: 38 }, lit: 'towers', look: {}, scene: 'angkor',
    fig: "Lautan, tembok, galeri, puncak",
  },
  {
    kicker: '8.3', title: "Jahangir Lebih Mengutamakan Syeikh Sufi daripada Raja-raja", sub: "alegori Bichitr untuk album Mughal",
    body: `
      ${plate(208)}
      <p class="lede">Lukisan cat air, emas dan dakwat pada kertas, ${M.JAH.h} × ${M.JAH.w} cm, oleh Bichitr, untuk album maharaja Mughal Jahangir (Freer Gallery of Art).</p>
      <p>Jahangir duduk di atas takhta <b>jam pasir</b>, pasirnya hampir habis, dan berpaling menyerahkan sebuah buku kepada seorang Sufi, Syeikh Husain dari makam Chishti di Ajmer. Di bawah menunggu seorang sultan Uthmaniyyah dan <b>Raja James I</b> dari England, disalin daripada potret Eropah, dan di bawah sekali Bichitr sendiri, memegang sebuah lukisan: potret dirinya. Di belakang kepala Jahangir sebuah <b>lingkaran cahaya</b> besar menyatukan matahari dan bulan sabit. Empat putti, cupid bersayap dalam seni Eropah, terbang di atas dan duduk di jam pasir, tempat inskripsi mengucapkan semoga maharaja memerintah seribu tahun.</p>
      <p>Maknanya ialah <b>alegori</b>: maharaja lebih mengutamakan kebijaksanaan rohani daripada kuasa duniawi, dan pemerintahannya mengatasi semua raja. Sumbernya bercampur, interaksi merentasi budaya menurut CED: lukisan manuskrip Parsi, potret India, dan daripada cetakan serta lukisan Eropah yang dibawa oleh pedagang, mubaligh dan duta Inggeris Sir Thomas Roe, lingkaran cahaya, putti, pemodelan dan potret naturalistik. Lukisan Mughal dibuat untuk khalayak istana yang kecil dan berilmu untuk dipegang dan dikaji.</p>
      <p>Rajah: ${red('red')} buku berpindah dari maharaja kepada syeikh, ${blue('blue')} raja-raja yang dilangkaunya.</p>`,
    cam: { target: [ST.jahangir, 2.1, 0], az: 0, el: 4, dist: 15 }, lit: 'book', look: {}, scene: 'jahangir',
    fig: "Buku itu diserahkan kepada syeikh",
  },
  {
    kicker: '8.3', title: "Taj Mahal", sub: "makam dalam taman syurga",
    body: `
      ${plate(209)}
      <p class="lede">Maharaja Mughal Shah Jahan membina makam ini di Agra untuk isterinya Mumtaz Mahal, yang meninggal dunia pada ${M.TAJ.died} ketika melahirkan anak keempat belas mereka. Pembinaan berjalan dari ${M.TAJ.from} hingga ${M.TAJ.to}, di bawah arkitek Ustad Ahmad Lahori.</p>
      <p>Makam itu daripada <b>marmar Makrana</b> putih, bertatah batu separuh permata dalam reka bentuk bunga (<b>pietra dura</b>), dengan ayat Al-Quran mengelilingi gerbang melengkungnya (<b>pishtaq</b>) bertatah batu hitam, hurufnya dibesarkan semakin ke atas supaya kelihatan sama saiz dari bawah. Kubah bulat pada dram, empat pondok berkubah (chhatri) dan empat menara di sudut terasnya memberi garis bentuknya; ia kira-kira ${M.TAJ.h} m ke finial. Sebuah masjid dan dewan tetamu yang sepadan mengapitnya.</p>
      <p>Ia terletak di hujung utara <b>charbagh</b>, taman yang dibahagi empat oleh saluran air, imej syurga Islam dengan empat sungainya; luar biasa, makam itu tidak berada di tengah taman tetapi di tepinya, di Yamuna. Ahli sejarah Wayne Begley berhujah bahawa keseluruhan kompleks ialah model syurga pada Hari Pengadilan, makam itu mewakili Singgahsana Tuhan. Ia contoh CED tentang bentuk Islam (kubah, makam taman, kaligrafi) yang tiba dari Iran dan Asia Tengah dan digabungkan dengan bentuk India (chhatri, kraf tatahan).</p>
      <p>Rajah: ${blue('blue')} air taman, ${red('red')} makam di hujungnya, ketika pengunjung berjalan masuk dari pintu selatan.</p>`,
    cam: { target: [ST.taj, 0.6, -1.2], az: 0, el: 30, dist: 22 }, lit: 'tomb', look: {}, scene: 'taj',
    fig: "Makam di hujung taman",
  },
  // ---------------- 8.4 Theories and interpretations ----------------
  {
    kicker: '8.4', title: "Ryoan-ji", sub: "taman kering Zen yang tiada siapa nampak sepenuhnya",
    body: `
      ${plate(207)}
      <p class="lede">Taman batu kuil Zen Ryoan-ji di Kyoto: kira-kira ${M.RYO.w} × ${M.RYO.d} m kerikil putih yang digaru, ${M.RYO.rocks} batu dalam lima kumpulan (${M.RYO.groups.join(', ')}) dalam lumut, dan dinding tanah rendah daripada tanah liat bercampur minyak, ternoda dari semasa ke semasa apabila minyak meresap keluar.</p>
      <p>Ia ialah <b>karesansui</b>, “landskap kering”: air ditunjukkan oleh kerikil, digaru setiap hari menjadi garisan yang mengelilingi setiap kumpulan batu. Ia dimaksudkan untuk dilihat dari beranda dewan abbot, sambil duduk, sebagai bantuan untuk <b>meditasi</b>; seseorang tidak berjalan di dalamnya. Dari mana-mana titik di beranda sekurang-kurangnya satu batu tersembunyi: tiada siapa nampak kesemua ${M.RYO.rocks} sekali gus.</p>
      <p>Tafsirannya ialah perkara CED untuk 8.4, dan ia sentiasa berubah. Pulau dalam sungai atau laut; seekor harimau betina menyeberangi sungai bersama anaknya; puncak gunung di atas awan; atau abstraksi tulen, yang sering dilihat oleh pengkritik moden, membandingkannya dengan seni abstrak. Malah tarikhnya tidak pasti: kuil itu diasaskan pada 1450 dan dibina semula selepas kebakaran, CED menyatakan c. 1480, dan reka bentuk sekarang kemungkinan besar bertarikh dari abad ke-18. Taman ini tidak menetapkan satu makna, seperti yang dikehendaki amalan Zen.</p>
      <p>Rajah: seorang pemerhati bergerak di sepanjang beranda, ${blue('blue')} garis penglihatan ke batu yang kelihatan, ${red('red')} batu yang tersembunyi dari tempat duduk itu. (Kedudukan batu ialah skema, bukan ukur, dibina supaya peraturan itu berlaku.)</p>`,
    cam: { target: [ST.ryoanji, 0, 0.5], az: 180, el: 44, dist: 42 }, lit: 'rocks', look: {}, scene: 'ryoanji',
    fig: "Empat belas kelihatan, satu tersembunyi",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const P = (text, facts = () => []) => ({ text, facts });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  // the crown
  band: P("Ikat kepala: kepingan emas yang dipotong dan ditebuk, digantung dengan kepingan emas kecil dan jed pada dawai terpiuh.", () => [['height', `${M.CROWN.cm} cm`]]),
  trees: P("Tiga tiang tegak berbentuk pokok yang digayakan, bercabang bertingkat: ditafsirkan sebagai pokok dunia yang menghubungkan bumi dan langit.", () => [['uprights', `${M.CROWN.trees}`]]),
  antlers: P("Dua tiang tegak berbentuk tanduk rusa di belakang: rusa, haiwan suci dalam shamanisme Silla.", () => [['uprights', `${M.CROWN.antlers}`]]),
  jades: P("Jed berbentuk koma (gogok), digantung supaya mahkota bergerak dan berkilauan.", () => [['stone', 'jade']]),
  // the vases
  dragons: P("Naga empat cakar di celah awan mengelilingi badan setiap pasu, dilukis dengan kobalt pada tanah liat yang belum dibakar dan disalut kaca.", () => [['technique', "kobalt bawah kaca"]]),
  inscription: P(`Inskripsi: Zhang Wenjin menyumbangkan pasangan itu kepada kuil Dao Jeneral Hu Jingyi, dengan tarikh yang sama dengan ${M.VASES.year}.`, () => [['date', `${M.VASES.year}`]]),
  vaseL: P(`Salah satu Pasu David: porselin putih, kira-kira ${M.VASES.cm} cm tinggi, dengan pemegang berkepala gajah.`, () => [['height', `kira-kira ${M.VASES.cm} cm`]]),
  vaseR: P(`Pasu yang satu lagi daripada pasangan itu, disatukan semula oleh Sir Percival David pada 1935.`, () => [['height', `kira-kira ${M.VASES.cm} cm`]]),
  // Sin Sukju
  sitter: P("Sin Sukju duduk sepenuh badan berpakaian pegawai: topi gauze bersayap, jubah, alas kaki dan tikar bercorak.", () => [['lived', `${M.SUKJU.born}–${M.SUKJU.died}`]]),
  badge: P("Lencana pangkat: segi empat sama bersulam dengan sepasang burung di celah awan, menandakan pangkatnya sebagai pegawai awam.", () => [['shows', 'rank']]),
  triangle: P("Badan yang duduk sebagai segi tiga lebar pada paksi tengah: kestabilan, maruah, adab Konfusianisme.", () => [['composition', "menghadap hadapan, simetri"]]),
  // Korin
  screens: P(`Sepasang skrin lipat dua panel, masing-masing ${M.KORIN.h} × ${M.KORIN.w} cm, kerajang emas pada kertas.`, s => [['opened', `${Math.round(100 * M.foldU(M.U(s, 'korin')))}%`]]),
  whiteplum: P("Pokok plum putih tua pada skrin kiri, batangnya berbintik dengan tarashikomi.", () => [['technique', 'tarashikomi']]),
  redplum: P("Pokok plum merah muda pada skrin kanan, naik dan melengkung kembali ke arah sungai.", () => [['screen', 'right']]),
  streamR: P("Tebing kanan sungai, melebar ke arah tepi bawah: kerajang perak yang sama, kini gelap.", () => [['material', "kerajang perak (pudar)"]]),
  stream: P("Sungai: kerajang perak, bercorak jalur berpusar, menghitam akibat pudar; rata dan hiasan berbanding pokok yang naturalistik.", () => [['material', "kerajang perak (pudar)"]]),
  // the wave
  wave: P("Ombak besar: lengkung yang naik dari kiri dan pecah menjadi cakar buih di atas bot.", s => [['drawn', `${Math.round(100 * M.waveDraw(M.U(s, 'wave')))}%`]]),
  fuji: P("Gunung Fuji, kecil dan bertopi salji di kejauhan, dibingkai oleh lembah ombak; subjek siri itu.", () => [['series', `${M.WAVE.series} pemandangan, kemudian ${M.WAVE.series + M.WAVE.added}`]]),
  boats: P("Tiga bot laju (oshiokuri-bune), pendayungnya tunduk rendah di bawah ombak.", () => [['boats', '3']]),
  // Sanchi
  stupa: P(`Stupa Agung: kubah pejal (anda) di atas teres, harmika dan tiga payung di atas; ${M.SANCHI.d} m lebar.`, () => [['diameter', `${M.SANCHI.d} m`], ['height', `${M.SANCHI.h} m`]]),
  railing: P("Pagar batu (vedika), mengelilingi laluan di sekitar tapak: sempadan antara yang suci dan yang biasa.", () => [['path', 'clockwise']]),
  gates: P("Empat gerbang (torana) di arah mata angin, palang silangnya diukir dengan kehidupan Buddha dan yakshi.", () => [['gateways', `${M.SANCHI.gates}`]]),
  pilgrim: P("Seorang penziarah melakukan pradakshina: masuk dari timur dan berjalan ikut arah jam, stupa sentiasa di sebelah kanan.", s => [['bearing', `${Math.round(M.walkBearing(M.U(s, 'sanchi')) % 360)}° timur dari utara`]]),
  // the army
  army: P(`Barisan lubang 1, menghadap timur di antara dinding tanah tempa: kira-kira ${M.n0(M.ARMY.pit1)} patung dianggarkan dalam lubang ini.`, () => [["lubang 1", `kira-kira ${M.ARMY.pit[0]} × ${M.ARMY.pit[1]} m`], ["semua lubang", `lebih daripada ${M.n0(M.ARMY.figures)}`]]),
  soldier: P("Seorang askar, dipasang daripada bahagian acuan dan disiapkan dengan tangan, supaya tiada dua wajah yang sama.", s => { const b = M.buildU(M.U(s, 'warriors')); return [["bahagian di tempatnya", `${b.filter(x => x > 0.99).length} of ${M.PARTS.length}`]]; }),
  // Lady Dai
  heaven: P("Langit, pada palang silang: matahari dengan burung gagak, bulan sabit dengan katak, dewa berbadan ular, pintu langit.", () => [['realm', 'heaven']]),
  lady: P("Puan Dai, bersandar pada tongkat, dengan para pengiring di belakangnya dan patung berlutut di hadapannya.", () => [['died', `kira-kira ${-M.DAI.died} SM`]]),
  bi: P("Cakera jed bi, dua naga ditembusi melaluinya, menghubungkan alam.", () => [['object', "cakera jed"]]),
  funeral: P("Dunia orang hidup: peratap dan bekas untuk persembahan pengebumian.", () => [['realm', 'earth']]),
  under: P("Dunia bawah: gergasi menjunjung bumi, berdiri di atas ikan dan ular.", () => [['realm', 'underworld']]),
  soul: P("Rohnya naik, dalam satu bacaan panji itu, dari potretnya melalui pintu langit.", s => [['risen', `${Math.round(100 * M.soulU(M.U(s, 'dai')))}%`]]),
  // Todai-ji
  hall: P(`Dewan Buddha Agung, dibina semula ${M.TODAI.rebuilt}: kira-kira ${M.TODAI.wide} m lebar, kayu dengan bumbung jubin seramik.`, () => [['width', `kira-kira ${M.TODAI.wide} m`]]),
  oldhall: P(`Dewan pertama, kira-kira ${M.TODAI.wideOld} m lebar: binaan semula lebih sempit.`, () => [['width', `kira-kira ${M.TODAI.wideOld} m`]]),
  buddha: P(`Buddha Agung, Vairocana: gangsa tuangan, kira-kira ${M.TODAI.buddha} m ketika duduk, matanya dilukis pada ${M.TODAI.eye}.`, () => [['ordered', `${M.TODAI.edict}`], ['eye-opening', `${M.TODAI.eye}`]]),
  nandaimon: P("Pintu Selatan Agung, dibina semula pada akhir abad ke-12, dua tingkat tinggi.", () => [['gate', 'south']]),
  nio: P(`Dua penjaga Nio, ${M.TODAI.nioYear}: patung blok kayu bercantum kira-kira ${M.TODAI.nio} m tinggi oleh Unkei, Kaikei dan sekolah Kei.`, () => [["diukir pada", `kira-kira ${M.TODAI.days} hari`]]),
  // Lakshmana
  platform: P("Pelantar tinggi (jagati), dicapai melalui tangga dari timur: teres untuk mengelilingi kuil.", () => [['faces', 'east']]),
  ...Object.fromEntries([0, 1, 2, 3].map(i => [`roof${i}`, P(`${M.LAK.roofs[i]}: bumbungnya selangkah lebih tinggi daripada yang sebelumnya, dalam perjalanan ke menara.`, s => [['reached', `${Math.round(100 * M.riseU(M.U(s, 'lakshmana'))[i])}%`]])])),
  roofline: P("Bumbung naik satu di atas yang lain, dari serambi ke menara, seperti barisan puncak yang memuncak ke Gunung Meru.", s => [['at', (i => i ? M.LAK.roofs[i - 1] : "pelantar")(M.riseU(M.U(s, 'lakshmana')).filter(x => x > 0.5).length)]]),
  shikhara: P("Garbhagriha, bilik rahim yang gelap dengan imej Vishnu, di bawah shikhara dan menara-menara berkelompoknya: gunung para dewa.", () => [['dedicated', `${M.LAK.year} CE`]]),
  corners: P("Empat kuil sudut di atas pelantar: bersama kuil utama, lima kuil pelan panchayatana.", () => [['shrines', '4 + 1']]),
  // Fan Kuan
  foreground: P("Batu besar di tepi bawah: jarak dekat, dilihat dari atas.", () => [['zone', 'foreground']]),
  middle: P("Latar tengah: pokok di atas rabung, bumbung kuil di antaranya.", () => [['zone', "latar tengah"]]),
  mountain: P("Gunung monumental di belakang jalur kabus, air terjun menuruni mukanya: dua pertiga daripada sutera.", () => [['size', `${M.FAN.h} × ${M.FAN.w} cm`]]),
  travelers: P("Para pengembara dan keldai mereka, kecil di kanan bawah; tandatangan Fan Kuan ditemui di sebelah mereka pada 1958.", () => [['found', `${M.FAN.found}`]]),
  // Nataraja
  pedestal: P("Alas teratai dan tapak: gangsa itu diusung pada tiang dalam perarakan.", () => [['use', 'processional']]),
  ring: P("Gelang api (prabhamandala): kosmos yang dicipta dan dimusnahkan oleh tarian Shiva.", () => [['symbol', "kosmos"]]),
  shiva: P("Shiva Nataraja: gendang (penciptaan), api (pemusnahan), “jangan takut,” tangan yang menunjuk ke kaki yang diangkat (pembebasan).", () => [['arms', `${M.NATA.arms}`], ['medium', "gangsa tuangan (lilin hilang)"]]),
  apasmara: P("Apasmara, orang kerdil kejahilan, di bawah kaki kanan Shiva.", () => [["mewakili", 'ignorance']]),
  // Night Attack
  scroll: P(`Gulungan tangan, dibaca dari kanan ke kiri: lukisan ${M.SANJO.h} × ${M.SANJO.w} cm.`, s => [['read', `${Math.round(100 * M.scrollU(M.U(s, 'sanjo')))}%`]]),
  arrival: P("Pembukaan gulungan: kereta dan penunggang kuda meluru ke arah istana.", () => [['place', "hujung kanan"]]),
  fire: P(`Istana Sanjo yang terbakar, ${M.SANJO.attack}: kemuncak di tengah gulungan.`, () => [['attack', `${M.SANJO.attack}`]]),
  combat: P("Pertempuran di halaman: pemanah, pendekar pedang, mayat.", () => [['style', 'yamato-e']]),
  riders: P("Tentera menunggang pergi ke kiri bersama maharaja bersara yang ditawan.", () => [['direction', 'leftward']]),
  rollers: P("Dua gulungan: tangan kiri membuka babak seterusnya, tangan kanan menggulung yang terakhir.", () => [['open', "kira-kira sehasta"]]),
  // the Forbidden City
  moat: P(`Parit di sekeliling istana, ${M.FORB.moat} m lebar.`, () => [['width', `${M.FORB.moat} m`]]),
  wall: P(`Tembok istana, ${M.FORB.wall} m tinggi, dengan menara di setiap sudut.`, () => [['enclosed', `${M.FORB.long} × ${M.FORB.wide} m`]]),
  ...Object.fromEntries(M.AXIS.map(a => [a.key, P(`${a.name}: pada paksi, di ${a.court}.`, () => [['part', a.court]])])),
  sides: P("Dewan sisi dalam pasangan cermin: simetri pelan.", () => [['plan', 'symmetric']]),
  axis: P("Paksi utara–selatan: setiap pintu dan halaman membawa pengunjung lebih dekat kepada maharaja.", s => { const p = M.placeOn(M.walkZ(M.U(s, 'forbidden'))); return [['at', p.name], ['court', p.court]]; }),
  // Mao
  mao: P(`Mao melangkah ke arah penonton, berjubah panjang dengan payung, dilihat dari bawah: lukisan ${M.MAO.year}.`, () => [["langkah ditunjukkan", `${M.MAO.walk}`]]),
  setting: P("Gunung dan awan yang menyibak di belakangnya, dan ufuk rendah yang menjadikannya menjulang.", () => [['viewpoint', "dari bawah"]]),
  copies: P(`Salinan: dilaporkan kira-kira ${M.MAO.copies / 1e6} juta dicetak.`, s => [["dicetak setakat ini", `${M.n0(Math.round(M.copiesU(M.U(s, 'mao')) * M.MAO.copies / 1e6))} million`]]),
  // Longmen
  cliff: P(`Tebing batu kapur di Sungai Yi: ${M.n0(M.LONG.caves)} gua dan relung, kira-kira ${M.n0(M.LONG.statues)} patung.`, () => [['inscriptions', `${M.n0(M.LONG.inscriptions)}`]]),
  vairocana: P(`Buddha Vairocana kuil Fengxian: ${M.LONG.vairocana} m, siap ${M.LONG.done}.`, () => [['height', `${M.LONG.vairocana} m`]]),
  disciples: P("Dua murid, sami Kasyapa dan Ananda, paling dekat dengan Buddha.", () => [['rank', 'second']]),
  bodhisattvas: P("Dua bodhisattva, bermahkota dan berhias permata.", () => [['rank', 'third']]),
  kings: P("Dua raja langit berbaju zirah.", () => [['rank', 'fourth']]),
  guardians: P("Dua penjaga, berotot dan merenung garang, di hujung kumpulan.", () => [['rank', 'outermost']]),
  ranks: P("Figura diukur: Buddha paling tinggi, setiap peringkat ke luar satu langkah lebih kecil, jadi saiz menunjukkan kedudukan.", s => [['risen', `${Math.round(100 * M.riseNine(M.U(s, 'longmen'))[0])}%`]]),
  // Borobudur
  kama: P(`${M.REALM3[0]}: kaki, reliefnya ditutup oleh tapak kemudian.`, () => [['realm', "1 daripada 3"]]),
  rupa: P(`${M.REALM3[1]}: teres segi empat sama dan galeri relief mereka.`, () => [["panel relief", M.n0(M.BORO.panels)]]),
  arupa: P(`${M.REALM3[2]}: tiga teres bulat terbuka ke langit, stupa agung di puncak.`, () => [['realm', "3 daripada 3"]]),
  stupas: P(`${M.STUPAS} stupa berlubang, ${M.BORO.round.join(', ')}, masing-masing menyimpan seorang Buddha duduk.`, () => [['stupas', `${M.STUPAS}`], ["Buddha kesemuanya", `${M.BORO.buddhas}`]]),
  climber: P("Seorang peziarah mendaki: mengelilingi setiap teres mengikut arah jam, kemudian naik ke teres seterusnya.", s => { const v = M.climb(M.U(s, 'borobudur')); return [['level', `${v.lvl + 2}`], ['realm', M.REALM3[M.realmOf(v.lvl)].split(',')[0]]]; }),
  // Angkor
  ocean: P(`Parit, ${M.ANGKOR.moat} m lebar: lautan kosmik. Pinggir luarnya kira-kira ${M.ANGKOR.site[0]} × ${M.ANGKOR.site[1]} km.`, () => [['width', `${M.ANGKOR.moat} m`]]),
  enclosure: P(`Dinding luar, ${M.n0(M.ANGKOR.wall[0])} × ${M.n0(M.ANGKOR.wall[1])} m, dimasuki dari barat.`, () => [['faces', 'west']]),
  galleries: P("Tiga galeri, masing-masing di dalam dan di atas yang sebelumnya; yang pertama membawa relief panjang.", () => [['galleries', '3']]),
  towers: P(`Lima menara secara quincunx, puncak Gunung Meru; yang tengah kira-kira ${M.ANGKOR.tower} m.`, () => [['towers', `${M.ANGKOR.towers}`], ['central', `kira-kira ${M.ANGKOR.tower} m`]]),
  // Jahangir
  jahangir: P("Jahangir di atas takhta jam pasir, lingkaran matahari dan bulan sabit di belakangnya.", () => [['size', `${M.JAH.h} × ${M.JAH.w} cm`]]),
  rulers: P("Seorang sultan Uthmaniyyah dan Raja James I dari England, menunggu di bawah syeikh.", () => [['figures', '2']]),
  shaikh: P("Syeikh Husain dari makam Chishti di Ajmer, menerima buku itu.", () => [['order', "Chishti"]]),
  bichitr: P("Potret diri Bichitr di bawah, memegang sebuah lukisan.", () => [['artist', "Bichitr"]]),
  putti: P("Empat putti yang dipinjam daripada seni Eropah: dua terbang di atas, dua di jam pasir.", () => [['source', "Cetakan Eropah"]]),
  book: P("Buku berpindah daripada maharaja kepada syeikh: kebijaksanaan rohani diutamakan daripada kuasa duniawi.", s => [['handed', `${Math.round(100 * M.bookU(M.U(s, 'jahangir')))}%`]]),
  // Taj Mahal
  water: P("Saluran air yang membahagi taman menjadi empat, dan kolam di tengahnya: sungai-sungai syurga.", () => [['plan', 'charbagh']]),
  charbagh: P("Charbagh: empat bahagian, masing-masing dibahagi lagi kepada empat.", () => [['quarters', '4']]),
  tomb: P(`Makam: marmar putih dengan tatahan pietra dura, kira-kira ${M.TAJ.h} m hingga finial, di hujung utara taman.`, () => [['built', `${M.TAJ.from}–${M.TAJ.to}`]]),
  minarets: P("Empat minaret di penjuru teres, condong sedikit ke luar.", () => [['minarets', '4']]),
  flank: P("Masjid di barat dan dewan tetamu yang serupa di timur.", () => [['plan', 'symmetric']]),
  visitor: P("Seorang pengunjung masuk dari pintu gerbang selatan, makam di hadapan merentasi seluruh taman.", s => [['walked', `${Math.round(100 * M.tajWalk(M.U(s, 'taj')))}%`]]),
  // Ryoan-ji
  gravel: P(`Batu kerikil putih yang digaru, kira-kira ${M.RYO.w} × ${M.RYO.d} m, digaru menjadi garisan yang mengelilingi setiap kumpulan batu.`, () => [['type', 'karesansui']]),
  earthwall: P("Dinding tanah rendah, tanah liat bercampur minyak, bernoda apabila minyak meresap keluar.", () => [['sides', '2']]),
  veranda: P("Beranda dewan sami kepala, tempat taman dilihat sambil duduk.", () => [['view', 'seated']]),
  rocks: P(`${M.RYO.rocks} batu dalam lima kumpulan (${M.RYO.groups.join(', ')}), diletakkan dalam lumut.`, s => [["kelihatan", `${M.RYO.rocks - M.hiddenFrom(M.viewX(M.U(s, 'ryoanji'))).length} of ${M.RYO.rocks}`]]),
  sight: P("Seorang penonton yang duduk dan garis pandangan: dari mana-mana tempat duduk, sekurang-kurangnya satu batu tersembunyi di belakang yang lain.", s => [['hidden', `${M.hiddenFrom(M.viewX(M.U(s, 'ryoanji'))).length}`]]),
};

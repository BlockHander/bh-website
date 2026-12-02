// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Revolusi Amerika", sub: '1775–1783',
    body: `
      <p class="lede">Pada 1776 koloni-koloni menyatakan diri sebagai negara bagian yang bebas dan merdeka. Dibutuhkan tujuh tahun perang lagi untuk mewujudkannya.</p>
      <p>Gambar ini adalah <b>Deklarasi Kemerdekaan</b>. Bagian pertamanya, yang berwarna merah, menyatakan gagasan tentang pemerintahan yang sejak itu diperdebatkan dan dijadikan rujukan oleh bangsa Amerika. Bagian tengahnya yang panjang, yang berwarna biru, mendaftar keluhan para kolonis terhadap Raja George III. Di bawahnya, nama-nama para penanda tangan terisi.</p>
      <p>Bab ini mengikuti Revolusi dari keputusan untuk merdeka, melalui perang, sampai perdamaian yang mengakui sebuah bangsa baru.</p>`,
    cam: { target: [ST.decl, 4.4, 0], az: 0, el: 6, dist: 44 }, lit: 'preamble', look: {}, scene: 'decl',
    fig: "Deklarasi Kemerdekaan",
  },
  {
    kicker: '3.1', title: "Common Sense dan Deklarasi", sub: "dari protes menjadi kemerdekaan, 1776",
    body: `
      <p class="lede">Selama setahun setelah Lexington, kebanyakan kolonis masih berharap berdamai dengan raja. Sebuah pamflet membantu mengubah pikiran mereka.</p>
      <p><i>Common Sense</i>, karya Thomas Paine, terbit pada ${M.DECL.cs}. Dengan kata-kata sederhana, pamflet itu berargumen bahwa tidak masuk akal sebuah pulau memerintah sebuah benua, dan bahwa raja memerintah hanya karena warisan, bukan karena hak. Pamflet itu dibacakan keras-keras di kedai-kedai dan terjual di mana-mana.</p>
      <p>Pada ${M.DECL.lee}, Kongres Kontinental Kedua memilih untuk merdeka. Pada ${M.DECL.adopted}, Kongres mengesahkan Deklarasi, yang sebagian besar ditulis oleh <b>Thomas Jefferson</b>. Kalimatnya yang paling terkenal menyatakan tujuan pemerintahan:</p>
      <blockquote>“${M.TRUTHS}”</blockquote>
      <blockquote>“${M.CONSENT}”</blockquote>
      <p>Gagasan-gagasan ini berasal dari Zaman Pencerahan, terutama John Locke: manusia punya <b>hak-hak kodrati</b>; pemerintah ada untuk melindunginya; pemerintah memperoleh kekuasaannya dari <b>persetujuan yang diperintah</b>; dan rakyat boleh mengubah pemerintah yang menghancurkan hak-hak mereka. ${M.DECL.signers} delegasi menandatanganinya, sebagian besar pada ${M.DECL.signed}.</p>
      <p>Kata-kata “all men are created equal” (semua manusia diciptakan setara) waktu itu belum berlaku bagi semua orang. Sekitar satu dari lima orang di koloni-koloni itu diperbudak, dan perempuan tidak boleh memilih. Tetapi bangsa Amerika di kemudian hari, termasuk kaum abolisionis dan para pembaru hak perempuan, memakai kata-kata yang sama ini untuk menuntut hak mereka.</p>`,
    cam: { target: [ST.decl, 5.2, 0], az: 0, el: 6, dist: 34 }, lit: 'preamble', look: {}, scene: 'decl',
    fig: "Pembukaan",
  },
  {
    kicker: '3.2', title: "Kaum Patriot dan kaum Loyalis", sub: "sebuah bangsa yang terbelah",
    body: `
      <p class="lede">Tidak semua kolonis menginginkan kemerdekaan. Revolusi juga merupakan perang saudara di antara bangsa Amerika.</p>
      <ul class="rules">
        <li><b>Kaum Patriot</b> mendukung kemerdekaan. Banyak di antaranya petani, pengrajin, pedagang, dan pemilik perkebunan yang kesal terhadap pajak dan kendali Inggris.</li>
        <li><b>Kaum Loyalis</b> tetap setia kepada raja. Sebagian adalah pejabat kerajaan atau pedagang yang berdagang dengan Inggris; yang lain hanya takut pada perang dan kekacauan. Puluhan ribu orang pergi ke Kanada atau Inggris ketika perang berakhir.</li>
        <li>Banyak orang tetap <b>netral</b>, menunggu untuk melihat siapa yang menang, dan sebagian berpindah pihak ketika pasukan datang dan pergi.</li>
      </ul>
      <p>Orang Amerika lainnya memilih pihak yang tampaknya menjanjikan paling banyak bagi mereka. Pada ${M.SIDES.dunmore.split(', ')[1]}, gubernur kerajaan Virginia, Lord Dunmore, menjanjikan kebebasan kepada orang-orang yang diperbudak oleh kaum Patriot yang bergabung dengan Inggris. Ribuan orang yang diperbudak melarikan diri ke garis pertahanan Inggris selama perang. Diperkirakan ${k(M.SIDES.blackPatriots)} prajurit kulit hitam, merdeka maupun diperbudak, berperang di pihak Patriot. Sebagian besar bangsa Indian Amerika memihak Inggris, yang pernah berusaha menjauhkan para pemukim dari tanah mereka.</p>
      <p>Gambar ini adalah ilustrasi, bukan hitungan: tidak ada yang menghitung jumlah tiap pihak.</p>`,
    cam: { target: [ST.people, 0.6, 0.4], az: 0, el: 30, dist: 46 }, lit: 'patriots', look: {}, scene: 'people',
    fig: "Kaum Patriot, kaum Loyalis, dan yang belum memutuskan",
  },
  {
    kicker: '3.3', title: "Titik yang berputar", sub: "Trenton, Saratoga, Valley Forge, dan Prancis",
    body: `
      <p class="lede">Inggris punya angkatan darat dan laut yang lebih kuat. Kaum Patriot harus menghindari kekalahan sampai Inggris menyerah.</p>
      <p>Perang berjalan buruk pada awalnya. Inggris merebut New York pada 1776, dan pasukan Washington mundur melintasi New Jersey. Lalu, pada malam ${M.TURN.trenton}, Washington menyeberangi Sungai Delaware yang membeku dan mengejutkan pasukan musuh di <b>Trenton</b>, kemenangan kecil yang menjaga pasukan dan harapannya tetap hidup.</p>
      <p>Pada 1777 sebuah pasukan Inggris yang berbaris ke selatan dari Kanada dikepung dan menyerah di <b>Saratoga</b>, New York, pada ${M.TURN.saratoga}. Saratoga adalah <b>titik balik</b>: peristiwa itu meyakinkan Prancis bahwa bangsa Amerika bisa menang. Pada ${M.TURN.france}, Prancis menandatangani aliansi dengan Amerika Serikat dan mengirim prajurit, uang, dan angkatan lautnya.</p>
      <p>Musim dingin itu, di <b>Valley Forge</b>, Pennsylvania, hampir ${k(M.TURN.valley.died)} dari sekitar ${k(M.TURN.valley.of)} prajurit mati karena penyakit dan dingin. Baron von Steuben, seorang perwira Prusia, melatih para penyintas menjadi pasukan yang lebih terlatih.</p>
      <p>Pin merah adalah kemenangan Patriot; pin biru adalah kemenangan Inggris.</p>`,
    cam: { target: EP(-75.5, 40.5), az: 0, el: 58, dist: 46 }, lit: 'pwins', look: {}, scene: 'war',
    fig: "Perang di Utara, 1775–1778",
  },
  {
    kicker: '3.4', title: "Yorktown", sub: "perang di Selatan, dan mengapa kaum Patriot menang",
    body: `
      <p class="lede">Pada 1778 Inggris memindahkan perang ke selatan, berharap kaum Loyalis di sana bangkit membantunya.</p>
      <p>Inggris merebut Savannah dan Charleston dan menang di Camden. Tetapi milisi Patriot menang di Kings Mountain, dan Pasukan Kontinental menang di Cowpens. Jenderal Inggris Cornwallis berbaris ke Virginia dan berkemah di <b>Yorktown</b>, di pesisir, untuk menunggu angkatan laut.</p>
      <p>Armada Prancis tiba lebih dulu dan menutup Teluk Chesapeake (kapal-kapal gelap). Pasukan Washington dan pasukan Prancis mengepung Yorktown. Pada ${M.YORK.date}, Cornwallis menyerahkan sekitar ${k(M.YORK.surrendered)} prajurit dan pelaut. Pertempuran terus berlangsung di beberapa tempat, tetapi Inggris berhenti berusaha memenangkan perang.</p>
      <table class="data"><tr><th>mengapa kaum Patriot menang</th><th></th></tr>
        ${row("mereka berperang di rumah sendiri", "mereka mengenal tanahnya, dan setiap wilayah punya milisi")}
        ${row('leadership', "Washington menjaga pasukan tetap utuh meski mengalami kekalahan")}
        ${row("bantuan dari luar negeri", "Prancis mengirim pasukan, uang, dan angkatan laut; Spanyol dan Belanda juga memerangi Inggris")}
        ${row("alasan untuk berperang", "mereka membela rumah dan gagasan mereka")}
        ${row('distance', "Inggris harus mengirim prajurit dan perbekalan sejauh 3,000 mil")}</table>`,
    cam: { target: EP(-79, 36), az: 0, el: 58, dist: 44 }, lit: 'fleet', look: {}, scene: 'war',
    fig: "Perang di Selatan, 1778–1781",
  },
  {
    kicker: '3.5', title: "Perjanjian Paris, 1783", sub: "sebuah bangsa baru di peta",
    body: `
      <p class="lede">Perjanjian damai ditandatangani di Paris pada ${M.PEACE.date}.</p>
      <p>Inggris mengakui Amerika Serikat sebagai bangsa merdeka. Bangsa baru itu membentang ke barat sampai <b>Sungai Mississippi</b>, ke utara sampai Kanada milik Inggris, dan ke selatan sampai Florida, yang dikembalikan Inggris kepada Spanyol. Bangsa Amerika memperoleh hak menangkap ikan di lepas pantai Newfoundland, dan kedua pihak berjanji membayar utang dan memperlakukan kaum Loyalis dengan adil.</p>
      <p>Lihat peta: bangsa baru itu jauh lebih luas daripada tiga belas koloni. Perhatikan wilayahnya terisi dari pantai ke barat sampai sungai. Sebagian besar tanah di barat Pegunungan Appalachia masih menjadi rumah bangsa-bangsa Indian Amerika, yang tidak diundang ke perundingan damai. Inggris menyerahkan tanah mereka tanpa bertanya kepada mereka, dan para pemukim segera berdatangan ke barat.</p>`,
    cam: { target: NP(-84, 39), az: 0, el: 58, dist: 74 }, lit: 'usa', look: {}, scene: 'treaty',
    fig: "Amerika Utara setelah 1783",
  },
  {
    kicker: '3.6', title: "Siapa memperoleh apa", sub: "perempuan, orang Afrika Amerika, dan bangsa-bangsa pribumi",
    body: `
      <p class="lede">Revolusi diperjuangkan demi kebebasan dan kesetaraan, tetapi tidak membawa keduanya kepada semua orang.</p>
      <p><b>Perempuan</b> mengurus pertanian dan usaha ketika para pria berperang, mengumpulkan uang, membuat perbekalan, dan mengikuti pasukan sebagai juru masak dan perawat; beberapa, seperti Deborah Sampson, menyamar dan ikut berperang. Pada 1776 Abigail Adams menulis kepada suaminya John, anggota Kongres:</p>
      <blockquote>“${M.LADIES}”</blockquote>
      <p>Negara-negara bagian baru tidak memberi perempuan hak pilih (New Jersey membiarkan sebagian perempuan memilih sampai 1807).</p>
      <p><b>Orang Afrika Amerika</b> berperang di kedua pihak, berharap mendapat kebebasan. Di Utara, negara-negara bagian mulai mengakhiri perbudakan: Vermont pada 1777, lalu Pennsylvania, Massachusetts, dan lainnya. Di Selatan, perbudakan tetap ada.</p>
      <p><b>Bangsa-bangsa Indian Amerika</b> paling banyak kehilangan. Setelah Inggris pergi, mereka menghadapi bangsa baru yang haus akan tanah mereka.</p>
      <p>Meskipun begitu, gagasan-gagasan Revolusi, bahwa manusia setara dan bahwa pemerintah bersandar pada persetujuan yang diperintah, menjadi janji yang diperjuangkan bangsa Amerika di kemudian hari agar benar-benar berlaku bagi semua orang.</p>`,
    cam: { target: [ST.people, 0.6, 0.4], az: 0, el: 30, dist: 46 }, lit: 'undecided', look: {}, scene: 'people',
    fig: "Sebuah bangsa yang terbelah",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  decl: { text: "Deklarasi Kemerdekaan: mengapa koloni-koloni memisahkan diri dari Inggris.", facts: () => [['adopted', M.DECL.adopted], ["penulis utama", "Thomas Jefferson"]] },
  preamble: { text: "Pembukaan: semua manusia diciptakan setara, dengan hak atas hidup, kebebasan, dan pengejaran kebahagiaan; pemerintah bersandar pada persetujuan yang diperintah.", facts: () => [["sumber gagasan", "Zaman Pencerahan, John Locke"]] },
  grievances: { text: "Daftar keluhan: daftar kesalahan sang raja, dari pajak tanpa persetujuan sampai pasukan yang ditempatkan pada masa damai.", facts: () => [['charges', `${M.DECL.grievances}`]] },
  signers: { text: "Para penanda tangan: delegasi tiga belas negara bagian di Kongres Kontinental Kedua.", facts: s => [["sudah menandatangani", `${M.signed(s.c)} of ${M.DECL.signers}`], ["sebagian besar menandatangani pada", M.DECL.signed]] },
  colonists: { text: "Ilustrasi sebuah bangsa yang terbelah. Tidak ada yang menghitung jumlah tiap pihak.", facts: () => [] },
  patriots: { text: "Kaum Patriot: kolonis yang mendukung kemerdekaan.", facts: () => [["Prajurit kulit hitam di pihak Patriot", `about ${k(M.SIDES.blackPatriots)}`]] },
  undecided: { text: "Yang netral dan belum memutuskan: banyak yang menunggu untuk melihat siapa yang menang, dan sebagian berpindah pihak.", facts: () => [] },
  loyalists: { text: "Kaum Loyalis: kolonis yang tetap setia kepada raja.", facts: () => [["setelah perang", "puluhan ribu pergi"]] },
  seaboard: { text: "Tiga belas negara bagian, tempat sebagian besar pertempuran terjadi.", facts: s => [['date', M.monthOf(M.warYear(s.c))]] },
  pwins: { text: "Kemenangan Patriot (dan, di Yorktown, Prancis).", facts: s => [["sejauh ini", `${M.wins(s.c, 'P')}`]] },
  bwins: { text: "Kemenangan Inggris: Inggris merebut kota-kota terbesar tetapi tidak bisa menguasai pedesaan.", facts: s => [["sejauh ini", `${M.wins(s.c, 'B')}`]] },
  fleet: { text: "Armada Prancis yang menutup Teluk Chesapeake, menjebak Cornwallis di Yorktown.", facts: () => [['surrender', M.YORK.date]] },
  na: { text: "Amerika Utara, sebagai relief kertas.", facts: () => [] },
  usa: { text: "Amerika Serikat pada 1783: dari Atlantik sampai Mississippi, dari Kanada sampai Florida.", facts: () => [["perjanjian ditandatangani", M.PEACE.date]] },
  canada: { text: "Amerika Utara milik Inggris: Kanada tetap milik Inggris, dan banyak kaum Loyalis pindah ke sana.", facts: () => [] },
  spainna: { text: "Amerika milik Spanyol: Louisiana di barat Mississippi, dan Florida, yang dikembalikan Inggris kepada Spanyol.", facts: () => [] },
};

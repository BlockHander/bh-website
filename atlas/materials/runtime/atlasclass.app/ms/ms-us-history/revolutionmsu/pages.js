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
      <p class="lede">Pada 1776, koloni-koloni mengisytiharkan diri sebagai negeri yang bebas dan merdeka. Ia mengambil masa tujuh tahun peperangan lagi untuk menjadikannya benar.</p>
      <p>Rajah itu ialah <b>Perisytiharan Kemerdekaan</b> (Declaration of Independence). Bahagian pertamanya, dalam warna merah, menyatakan idea tentang pemerintahan yang telah diperdebatkan dan dirujuk oleh rakyat Amerika sejak itu. Bahagian tengahnya yang panjang, dalam warna biru, menyenaraikan aduan penjajah terhadap Raja George III. Di bawahnya, nama para penandatangan terisi satu demi satu.</p>
      <p>Bab ini mengikuti Revolusi dari keputusan untuk merdeka, melalui perang, hingga perdamaian yang mengiktiraf sebuah negara baharu.</p>`,
    cam: { target: [ST.decl, 4.4, 0], az: 0, el: 6, dist: 44 }, lit: 'preamble', look: {}, scene: 'decl',
    fig: "Perisytiharan Kemerdekaan",
  },
  {
    kicker: '3.1', title: "Common Sense dan Perisytiharan", sub: "dari bantahan kepada kemerdekaan, 1776",
    body: `
      <p class="lede">Selama setahun selepas Lexington, kebanyakan penjajah masih berharap dapat berdamai dengan raja. Sebuah risalah membantu mengubah fikiran mereka.</p>
      <p><i>Common Sense</i>, oleh Thomas Paine, terbit pada ${M.DECL.cs}. Dengan kata-kata yang mudah, ia berhujah bahawa tidak masuk akal sebuah pulau memerintah sebuah benua, dan bahawa raja memerintah hanya melalui warisan, bukan melalui hak. Ia dibacakan dengan kuat di kedai minuman dan dijual di mana-mana.</p>
      <p>Pada ${M.DECL.lee}, Second Continental Congress mengundi untuk kemerdekaan. Pada ${M.DECL.adopted}, ia menerima pakai Perisytiharan itu, yang kebanyakannya ditulis oleh <b>Thomas Jefferson</b>. Ayatnya yang paling terkenal menyatakan tujuan kerajaan:</p>
      <blockquote>“${M.TRUTHS}”</blockquote>
      <blockquote>“${M.CONSENT}”</blockquote>
      <p>Idea-idea ini datang daripada Zaman Pencerahan (Enlightenment), terutamanya John Locke: manusia mempunyai <b>hak semula jadi</b>; kerajaan wujud untuk melindunginya; kerajaan mendapat kuasanya daripada <b>persetujuan yang diperintah</b> (consent of the governed); dan manusia boleh mengubah kerajaan yang memusnahkan hak mereka. ${M.DECL.signers} perwakilan menandatanganinya, kebanyakannya pada ${M.DECL.signed}.</p>
      <p>Kata-kata “all men are created equal” ketika itu belum terpakai kepada semua orang. Kira-kira seorang daripada setiap lima orang dalam koloni dijadikan hamba, dan wanita tidak boleh mengundi. Tetapi rakyat Amerika kemudian, termasuk golongan penentang perhambaan dan pejuang hak wanita, menggunakan kata-kata yang sama ini untuk menuntut hak mereka.</p>`,
    cam: { target: [ST.decl, 5.2, 0], az: 0, el: 6, dist: 34 }, lit: 'preamble', look: {}, scene: 'decl',
    fig: "Mukadimah",
  },
  {
    kicker: '3.2', title: "Patriot dan Loyalist", sub: "sebuah bangsa yang berpecah",
    body: `
      <p class="lede">Bukan semua penjajah mahukan kemerdekaan. Revolusi itu juga perang saudara sesama rakyat Amerika.</p>
      <ul class="rules">
        <li><b>Patriot</b> menyokong kemerdekaan. Ramai ialah petani, tukang, pedagang dan penanam yang membenci cukai dan kawalan British.</li>
        <li><b>Loyalist</b> kekal setia kepada raja. Sesetengahnya pegawai diraja atau pedagang yang berdagang dengan Britain; yang lain hanya takut akan perang dan kekacauan. Berpuluh-puluh ribu pergi ke Kanada atau Britain apabila perang tamat.</li>
        <li>Ramai orang kekal <b>berkecuali</b>, menunggu untuk melihat siapa yang akan menang, dan sebahagian bertukar pihak apabila tentera datang dan pergi.</li>
      </ul>
      <p>Rakyat Amerika yang lain memilih pihak yang kelihatan menjanjikan paling banyak kepada mereka. Pada ${M.SIDES.dunmore.split(', ')[1]}, gabenor diraja Virginia, Lord Dunmore, menjanjikan kebebasan kepada orang yang dijadikan hamba oleh Patriot yang menyertai British. Beribu-ribu orang yang dijadikan hamba melarikan diri ke barisan British semasa perang. Dianggarkan ${k(M.SIDES.blackPatriots)} askar kulit hitam, yang bebas dan yang dijadikan hamba, berjuang di pihak Patriot. Kebanyakan bangsa Indian Amerika berpihak kepada Britain, yang telah cuba menghalang peneroka daripada tanah mereka.</p>
      <p>Rajah itu ialah ilustrasi, bukan kiraan: tiada siapa yang mengira kedua-dua pihak.</p>`,
    cam: { target: [ST.people, 0.6, 0.4], az: 0, el: 30, dist: 46 }, lit: 'patriots', look: {}, scene: 'people',
    fig: "Patriot, Loyalist dan yang belum membuat keputusan",
  },
  {
    kicker: '3.3', title: "Titik yang berputar", sub: "Trenton, Saratoga, Valley Forge dan Perancis",
    body: `
      <p class="lede">Britain mempunyai tentera darat dan tentera laut yang lebih kuat. Patriot perlu mengelak kalah sehingga Britain berputus asa.</p>
      <p>Perang itu berjalan dengan buruk pada mulanya. British merampas New York pada 1776, dan tentera Washington berundur merentasi New Jersey. Kemudian, pada malam ${M.TURN.trenton}, Washington menyeberangi Sungai Delaware yang berais dan mengejutkan tentera musuh di <b>Trenton</b>, kemenangan kecil yang mengekalkan tentera dan harapannya.</p>
      <p>Pada 1777, sebuah tentera British yang berarak ke selatan dari Kanada dikepung dan menyerah diri di <b>Saratoga</b>, New York, pada ${M.TURN.saratoga}. Saratoga ialah <b>titik perubahan</b>: ia meyakinkan Perancis bahawa rakyat Amerika boleh menang. Pada ${M.TURN.france}, Perancis menandatangani pakatan dengan Amerika Syarikat dan menghantar askar, wang dan tentera lautnya.</p>
      <p>Pada musim sejuk itu, di <b>Valley Forge</b>, Pennsylvania, hampir ${k(M.TURN.valley.died)} daripada kira-kira ${k(M.TURN.valley.of)} askar mati kerana penyakit dan kesejukan. Baron von Steuben, seorang pegawai Prusia, melatih mereka yang masih hidup menjadi tentera yang lebih terlatih.</p>
      <p>Pin merah ialah kemenangan Patriot; pin biru ialah kemenangan British.</p>`,
    cam: { target: EP(-75.5, 40.5), az: 0, el: 58, dist: 46 }, lit: 'pwins', look: {}, scene: 'war',
    fig: "Perang di Utara, 1775–1778",
  },
  {
    kicker: '3.4', title: "Yorktown", sub: "perang di Selatan, dan sebab Patriot menang",
    body: `
      <p class="lede">Pada 1778, Britain memindahkan perang ke selatan, berharap Loyalist di sana akan bangkit membantunya.</p>
      <p>British merampas Savannah dan Charleston dan menang di Camden. Tetapi militia Patriot menang di Kings Mountain, dan Continental Army menang di Cowpens. Jeneral British Cornwallis berarak ke Virginia dan berkhemah di <b>Yorktown</b>, di pantai, untuk menunggu tentera laut.</p>
      <p>Armada Perancis tiba dahulu dan menyekat Teluk Chesapeake (kapal-kapal gelap). Tentera Washington dan tentera Perancis mengepung Yorktown. Pada ${M.YORK.date}, Cornwallis menyerahkan kira-kira ${k(M.YORK.surrendered)} askar dan kelasi. Pertempuran berterusan di beberapa tempat, tetapi Britain berhenti cuba memenangi perang itu.</p>
      <table class="data"><tr><th>sebab Patriot menang</th><th></th></tr>
        ${row("mereka berjuang di tanah air sendiri", "mereka mengenali tanah itu, dan setiap wilayah ada militia")}
        ${row('leadership', "Washington mengekalkan tentera bersatu melalui kekalahan")}
        ${row("bantuan dari luar negara", "Perancis menghantar tentera, wang dan tentera laut; Sepanyol dan Belanda juga memerangi Britain")}
        ${row("sebab untuk berjuang", "mereka mempertahankan rumah dan idea mereka")}
        ${row('distance', "Britain terpaksa menghantar askar dan bekalan sejauh 3,000 batu")}</table>`,
    cam: { target: EP(-79, 36), az: 0, el: 58, dist: 44 }, lit: 'fleet', look: {}, scene: 'war',
    fig: "Perang di Selatan, 1778–1781",
  },
  {
    kicker: '3.5', title: "Perjanjian Paris, 1783", sub: "sebuah negara baharu di atas peta",
    body: `
      <p class="lede">Perjanjian damai ditandatangani di Paris pada ${M.PEACE.date}.</p>
      <p>Britain mengiktiraf Amerika Syarikat sebagai negara merdeka. Negara baharu itu terbentang ke barat hingga <b>Sungai Mississippi</b>, ke utara hingga Kanada British, dan ke selatan hingga Florida, yang dikembalikan oleh Britain kepada Sepanyol. Rakyat Amerika memperoleh hak menangkap ikan di luar pantai Newfoundland, dan kedua-dua pihak berjanji membayar hutang dan melayan Loyalist dengan adil.</p>
      <p>Lihat peta itu: negara baharu itu jauh lebih besar daripada tiga belas koloni. Lihat ia terisi dari pantai ke barat hingga ke sungai. Kebanyakan tanah di barat Banjaran Appalachia masih menjadi tanah air bangsa Indian Amerika, yang tidak dijemput ke rundingan damai. Britain menyerahkan tanah mereka tanpa bertanya kepada mereka, dan peneroka tidak lama kemudian membanjiri ke barat.</p>`,
    cam: { target: NP(-84, 39), az: 0, el: 58, dist: 74 }, lit: 'usa', look: {}, scene: 'treaty',
    fig: "Amerika Utara selepas 1783",
  },
  {
    kicker: '3.6', title: "Siapa menang apa", sub: "wanita, orang Afrika Amerika dan bangsa Orang Asli",
    body: `
      <p class="lede">Revolusi itu diperjuangkan demi kebebasan dan kesaksamaan, tetapi ia tidak membawanya kepada semua orang.</p>
      <p><b>Wanita</b> menguruskan ladang dan perniagaan ketika lelaki berperang, mengumpul wang, membuat bekalan dan mengikut tentera sebagai tukang masak dan jururawat; segelintir, seperti Deborah Sampson, menyamar dan berperang. Pada 1776, Abigail Adams menulis kepada suaminya John, seorang ahli Kongres:</p>
      <blockquote>“${M.LADIES}”</blockquote>
      <p>Negeri-negeri baharu tidak memberi wanita hak mengundi (New Jersey membenarkan sesetengah wanita mengundi sehingga 1807).</p>
      <p><b>Orang Afrika Amerika</b> berjuang di kedua-dua pihak, berharap mendapat kebebasan. Di Utara, negeri-negeri mula menamatkan perhambaan: Vermont pada 1777, kemudian Pennsylvania, Massachusetts dan lain-lain. Di Selatan, perhambaan kekal.</p>
      <p><b>Bangsa Indian Amerika</b> kehilangan paling banyak. Dengan Britain pergi, mereka berdepan dengan sebuah negara baharu yang dahagakan tanah mereka.</p>
      <p>Namun, idea-idea Revolusi, bahawa manusia setara dan kerajaan bergantung pada persetujuan yang diperintah, menjadi janji yang diusahakan oleh rakyat Amerika kemudian untuk dijadikan benar bagi semua.</p>`,
    cam: { target: [ST.people, 0.6, 0.4], az: 0, el: 30, dist: 46 }, lit: 'undecided', look: {}, scene: 'people',
    fig: "Sebuah bangsa yang berpecah",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  decl: { text: "Perisytiharan Kemerdekaan: sebab koloni-koloni memutuskan hubungan dengan Britain.", facts: () => [['adopted', M.DECL.adopted], ["penulis utama", "Thomas Jefferson"]] },
  preamble: { text: "Mukadimah: semua manusia dicipta setara, dengan hak kepada kehidupan, kebebasan dan pengejaran kebahagiaan; kerajaan bergantung pada persetujuan yang diperintah.", facts: () => [["sumber idea", "Zaman Pencerahan, John Locke"]] },
  grievances: { text: "Aduan: senarai kesalahan raja, dari cukai tanpa persetujuan hingga tentera yang ditempatkan pada waktu aman.", facts: () => [['charges', `${M.DECL.grievances}`]] },
  signers: { text: "Para penandatangan: perwakilan tiga belas negeri dalam Second Continental Congress.", facts: s => [["telah menandatangani setakat ini", `${M.signed(s.c)} of ${M.DECL.signers}`], ["kebanyakannya menandatangani pada", M.DECL.signed]] },
  colonists: { text: "Ilustrasi sebuah bangsa yang berpecah. Tiada siapa yang mengira kedua-dua pihak.", facts: () => [] },
  patriots: { text: "Patriot: penjajah yang menyokong kemerdekaan.", facts: () => [["Askar kulit hitam di pihak Patriot", `about ${k(M.SIDES.blackPatriots)}`]] },
  undecided: { text: "Yang berkecuali dan belum membuat keputusan: ramai menunggu untuk melihat siapa yang akan menang, dan sebahagian bertukar pihak.", facts: () => [] },
  loyalists: { text: "Loyalist: penjajah yang kekal setia kepada raja.", facts: () => [["selepas perang", "berpuluh-puluh ribu pergi"]] },
  seaboard: { text: "Tiga belas negeri, tempat kebanyakan pertempuran berlaku.", facts: s => [['date', M.monthOf(M.warYear(s.c))]] },
  pwins: { text: "Kemenangan Patriot (dan, di Yorktown, Perancis).", facts: s => [["setakat ini", `${M.wins(s.c, 'P')}`]] },
  bwins: { text: "Kemenangan British: Britain merampas bandar-bandar terbesar tetapi tidak dapat menguasai kawasan luar bandar.", facts: s => [["setakat ini", `${M.wins(s.c, 'B')}`]] },
  fleet: { text: "Armada Perancis yang menutup Teluk Chesapeake, memerangkap Cornwallis di Yorktown.", facts: () => [['surrender', M.YORK.date]] },
  na: { text: "Amerika Utara, sebagai relief kertas.", facts: () => [] },
  usa: { text: "Amerika Syarikat pada 1783: dari Atlantik hingga Mississippi, dari Kanada hingga Florida.", facts: () => [["perjanjian ditandatangani", M.PEACE.date]] },
  canada: { text: "Amerika Utara British: Kanada kekal milik British, dan ramai Loyalist berpindah ke sana.", facts: () => [] },
  spainna: { text: "Amerika Sepanyol: Louisiana di barat Mississippi, dan Florida, yang dikembalikan oleh Britain kepada Sepanyol.", facts: () => [] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce, k = M.k;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "India Kuno", sub: "dari kota-kota Indus sampai Kekaisaran Maurya",
    body: `
      <p class="lede">Peradaban pertama India tumbuh di sepanjang ${blue("Sungai Indus")}, di wilayah yang sekarang Pakistan dan India barat laut. ${red("kota-kota yang terencana")}-nya berkembang dari sekitar ${bce(M.INDUS_AGE.from)} sampai ${bce(M.INDUS_AGE.to)}, pada masa yang sama dengan Sumer dan Mesir Kerajaan Lama.</p>
      <p>Kemudian, di sepanjang Sungai Gangga, muncul kepercayaan dan cara hidup yang berkembang menjadi <b>Hindu</b>, ajaran <b>Buddha</b>, dan kekaisaran pertama yang menguasai sebagian besar anak benua itu: <b>Kekaisaran Maurya</b>. Gagasan dari India kuno, termasuk dua agama besar dunia dan angka-angka yang kamu tulis setiap hari, menyebar ke seluruh Asia dan sekitarnya.</p>`,
    cam: { target: camAt(78, 22), az: 0, el: 62, dist: 58 }, lit: 'indusland', look: { emp: 0, mon: 0 }, scene: 'map',
    fig: "Anak benua India",
  },
  {
    kicker: '5.1', title: "Tanah pegunungan, sungai, dan muson", sub: "geografi anak benua",
    body: `
      <p class="lede">India adalah sebuah <b>anak benua</b>: daratan luas, bagian dari Asia, yang dipisahkan oleh pegunungan dan laut.</p>
      <ul class="rules">
        <li>Di utara menjulang <b>Himalaya</b>, pegunungan tertinggi di Bumi (Gunung Everest setinggi ${k(M.EVEREST)} meter). Bersama Hindu Kush di barat laut, pegunungan ini menutup India dari sebagian besar Asia, meskipun celah-celahnya memungkinkan pedagang dan penyerbu lewat.</li>
        <li>Salju dan hujan dari pegunungan mengisi dua sungai besar, <b>Indus</b> dan <b>Gangga</b>. Seperti Tigris, Efrat, dan Nil, keduanya banjir dan meninggalkan lumpur subur.</li>
        <li>Tahun di India dibentuk oleh <b>muson</b>, angin yang berganti arah menurut musim. Pada musim panas, ${blue("angin basah dari samudra")} membawa hujan lebat dari Juni sampai September. Pada musim dingin, angin kering bertiup dari daratan.</li>
      </ul>
      <p>Para petani bergantung pada muson musim panas. Jika datang terlambat atau membawa hujan terlalu sedikit, panen gagal; jika membawa terlalu banyak, sungai banjir.</p>`,
    cam: { target: camAt(78, 21), az: 0, el: 62, dist: 58 }, lit: 'monsoon', look: { emp: 0, mon: 1 }, scene: 'map',
    fig: "Angin muson",
  },
  {
    kicker: '5.2', title: "Kota-kota Indus", sub: "Harappa dan Mohenjo-daro",
    body: `
      <p class="lede">Para arkeolog menemukan lebih dari seribu permukiman Lembah Indus, dari desa sampai kota. Dua yang terbesar, Harappa dan Mohenjo-daro, pertama kali digali oleh arkeolog pada 1920-an.</p>
      <ul class="rules">
        <li>Kota-kota itu <b>direncanakan</b> dengan cermat. Jalan utama yang lebar bersilang membentuk petak, dan rumah-rumah dari bata bakar berukuran standar berjajar di sepanjang jalan itu.</li>
        <li>Banyak rumah punya kamar mandi dan sumur. ${red("Saluran tertutup")} di bawah jalan membawa air limbah pergi, sistem yang lebih baik daripada banyak kota ribuan tahun kemudian.</li>
        <li>Sebuah <b>benteng</b> yang ditinggikan menyimpan bangunan umum besar, seperti ${blue("Pemandian Besar")}, kolam bata yang kedap air.</li>
        <li>Para pedagang memakai anak timbangan standar dan segel tanah liat bercap, dan berdagang sampai ke Mesopotamia.</li>
      </ul>
      <p>Mohenjo-daro mungkin dihuni ${k(M.MOHENJO_POP)} orang. Orang Indus menulis dengan sekitar ${M.SCRIPT_SIGNS} tanda, tetapi belum ada yang berhasil membaca tulisan mereka, sehingga banyak hal tentang mereka masih menjadi misteri, termasuk mengapa kota-kota mereka ditinggalkan setelah sekitar ${bce(M.INDUS_AGE.to)}. Perubahan aliran sungai dan kekeringan panjang mungkin berperan.</p>`,
    cam: { target: [ST.city + 1.8, 0, 0], az: -12, el: 44, dist: 40 }, lit: 'drains', look: { emp: 0, mon: 0 }, scene: 'city',
    fig: "Kota yang terencana",
  },
  {
    kicker: '5.3', title: "Zaman Weda dan agama Hindu", sub: "Weda, varna, dan siklus kelahiran kembali",
    body: `
      <p class="lede">Para sejarawan menduga bahwa sejak sekitar ${bce(M.VEDIC)}, orang yang menyebut dirinya Arya menetap di India utara. Himne suci mereka, <b>Weda</b>, diwariskan lewat hafalan selama berabad-abad sebelum ditulis dalam <b>bahasa Sanskerta</b>. Yang tertua adalah Rigweda.</p>
      <p>Masyarakat Weda dibagi menjadi empat golongan yang disebut <b>varna</b>:</p>
      ${rows(['varna', "pekerjaan tradisional"], M.VARNAS)}
      <p>Seiring waktu, orang juga lahir ke dalam banyak golongan yang lebih kecil bernama <i>jati</i>, yang menentukan pekerjaan mereka dan dengan siapa mereka boleh menikah. Orang Eropa kemudian menyebutnya <b>sistem kasta</b>. Sebagian orang ditempatkan sepenuhnya di luar varna dan diperlakukan sebagai “tak tersentuh”. Konstitusi India melarang ketaktersentuhan pada ${M.UNTOUCH_BAN}.</p>
      <p>Kepercayaan Weda berkembang menjadi <b>agama Hindu</b>, kini agama bagi lebih dari satu miliar orang:</p>
      ${rows(['idea', 'meaning'], M.BELIEFS)}`,
    cam: { target: [ST.ideas - 6, 0.4, 0], az: 0, el: 40, dist: 17 }, lit: 'soul', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "Siklus kelahiran kembali",
  },
  {
    kicker: '5.4', title: "Buddha dan ajarannya", sub: "Empat Kebenaran Mulia dan Jalan Mulia Berunsur Delapan",
    body: `
      <p class="lede">Menurut tradisi, Siddhartha Gautama lahir sebagai pangeran di kaki Himalaya, pada tahun 500-an atau 400-an SM (para sejarawan memperdebatkan tahunnya). Gelisah melihat penderitaan, ia meninggalkan istananya untuk mencari sebabnya.</p>
      <p>Setelah bertahun-tahun mencari, ia bermeditasi di bawah sebuah pohon di Bodh Gaya dan mencapai <b>pencerahan</b>: pemahaman yang dalam tentang hidup. Sejak itu ia disebut <b>Buddha</b>, “yang tercerahkan”. Ia mengajarkan <b>Empat Kebenaran Mulia</b>:</p>
      <ol>${M.TRUTHS.map(t => `<li>${t}</li>`).join('')}</ol>
      <p>${red("Jalan Mulia Berunsur Delapan")} adalah ${M.PATH8.join(', ')}. Mengikuti “jalan tengah” ini, di antara kemewahan dan penyiksaan diri yang keras, membawa pada <b>nirwana</b>: berakhirnya penderitaan, dan bebas dari siklus kelahiran kembali.</p>
      <p>Buddha mengajarkan bahwa siapa pun, dari varna mana pun, dapat mencapai pencerahan. Agama Buddha menyebar ke seluruh India, lalu ke Sri Lanka, Asia Tenggara, Tiongkok, Korea, dan Jepang.</p>`,
    cam: { target: [ST.ideas + 3, 2.0, 0.5], az: 0, el: 14, dist: 22 }, lit: 'spoke', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "Roda ajaran",
  },
  {
    kicker: '5.5', title: "Kekaisaran Maurya", sub: "Chandragupta dan Ashoka",
    body: `
      <p class="lede">Sekitar ${bce(M.MAURYA.from)}, <b>Chandragupta Maurya</b> merebut kerajaan Magadha, di Sungai Gangga, dan mulai menaklukkan India utara. ${red("Kekaisaran Maurya")} menjadi yang pertama menguasai sebagian besar anak benua, dari ibu kotanya di Pataliputra.</p>
      <p>Cucunya, <b>Ashoka</b> (memerintah sekitar ${bce(M.ASHOKA.from)}–${bce(M.ASHOKA.to)}), mula-mula memperluas kekaisaran dengan perang. Setelah menaklukkan Kalinga, sekitar ${bce(M.ASHOKA.kalinga)}, ia menulis bahwa ${k(M.ASHOKA.killed)} orang telah terbunuh. Dipenuhi penyesalan, ia beralih ke agama Buddha.</p>
      <ul class="rules">
        <li>Ia memerintahkan gagasannya diukir sebagai ${blue('edicts')} pada batu dan pilar di seluruh kekaisaran, mengajak orang berbuat baik, jujur, menghormati semua agama, dan menyayangi hewan.</li>
        <li>Ia membangun jalan dengan sumur dan rumah singgah, serta menyediakan perawatan kesehatan bagi manusia dan hewan.</li>
        <li>Ia mengirim guru-guru Buddha ke luar negeri, termasuk, menurut tradisi, putranya ke Sri Lanka.</li>
      </ul>
      <p>Singa-singa dari puncak salah satu pilarnya kini menjadi lambang negara India. Kekaisaran itu terpecah sekitar 50 tahun setelah ia wafat, pada sekitar ${bce(M.MAURYA.to)}.</p>`,
    cam: { target: camAt(78, 22), az: 0, el: 62, dist: 58 }, lit: 'maurya', look: { emp: 1, mon: 0 }, scene: 'map',
    fig: "Kekaisaran Maurya tumbuh",
  },
  {
    kicker: '5.6', title: "Zaman keemasan Gupta", sub: "angka, sains, dan seni",
    body: `
      <p class="lede">Setelah berabad-abad terpecah, <b>Kekaisaran Gupta</b> menyatukan India utara kembali, dari sekitar ${M.GUPTA.from} sampai ${M.GUPTA.to} M. Perdamaian dan perdagangannya membawa <b>zaman keemasan</b> ilmu dan seni.</p>
      <ul class="rules">
        <li>Matematikawan India memakai <b>nilai tempat</b>: sembilan angka dan sebuah tanda untuk ${red('zero')}, di mana nilai sebuah angka bergantung pada tempatnya. Angka nol mengisi tempat yang kosong, sehingga 205 tidak dibaca sebagai 25. Brahmagupta menyusun aturan menghitung dengan nol pada ${M.BRAHMAGUPTA} M.</li>
        <li>Angka-angka ini menyebar ke dunia Islam lalu ke Eropa. Kita menyebutnya <b>angka Hindu-Arab</b>, dan itulah angka yang kamu pakai.</li>
        <li>Astronom <b>Aryabhata</b> (lahir ${M.ARYABHATA.born} M) menulis bahwa Bumi berputar pada porosnya, menjelaskan gerhana, dan memberikan nilai pi sekitar 3.1416.</li>
        <li>Penulis seperti Kalidasa menulis drama dan puisi dalam bahasa Sanskerta.</li>
      </ul>`,
    cam: { target: [ST.ideas + 12.5, 0.9, 0.4], az: 0, el: 26, dist: 14 }, lit: 'zero', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "Angka nol mengisi tempat",
  },
];

export const PLATES = {
  land: { text: "Asia Selatan: anak benua India, di antara Laut Arab dan Teluk Benggala.", facts: () => [] },
  himalaya: { text: "Himalaya: pegunungan tertinggi di Bumi, dinding di utara India.", facts: () => [["puncak tertinggi", `Gunung Everest, ${k(M.EVEREST)} m`]] },
  rivers: { text: "Indus mengalir ke Laut Arab, Gangga ke Teluk Benggala. Keduanya membawa lelehan salju dan lumpur dari Himalaya.", facts: () => [] },
  indusland: { text: "Wilayah peradaban Indus (garis luar disederhanakan).", facts: () => [["kota-kota matang", `sekitar ${bce(M.INDUS_AGE.from)}–${bce(M.INDUS_AGE.to)}`]] },
  places: { text: "Beberapa tempat di India kuno.", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  monsoon: { text: "Muson: pada musim panas, angin basah dari samudra; pada musim dingin, angin kering dari daratan.", facts: s => [['now', M.monStep(s.c)]] },
  maurya: { text: "Kekaisaran Maurya, menyebar dari Magadha di Sungai Gangga (garis luar disederhanakan).", facts: s => [['year', bce(Math.round(M.mauryaYear(s.c)))], ['ruler', M.rulerAt(M.mauryaYear(s.c))]] },
  edicts: { text: "Beberapa tempat prasasti Ashoka diukir, pada batu dan pilar.", facts: () => M.EDICTS.map(([, , nm]) => [nm, '']) },
  houses: { text: "Rumah dari bata bakar berukuran standar, banyak yang punya kamar mandi dan sumur.", facts: () => [] },
  drains: { text: "Saluran tertutup: parit bata di bawah jalan membawa air limbah keluar dari kota.", facts: () => [] },
  citadel: { text: "Benteng: panggung bata yang tinggi dengan bangunan umum besar.", facts: () => [] },
  bath: { text: "Pemandian Besar di Mohenjo-daro: kolam bata yang disegel dengan ter, mungkin dipakai untuk bersuci.", facts: () => [] },
  people: { text: "Penduduk kota berjalan di jalan lurus sebuah kota yang terencana.", facts: () => [["Penduduk Mohenjo-daro", `perhaps ${k(M.MOHENJO_POP)}`]] },
  samsara: { text: "Samsara: siklus kelahiran, kematian, dan kelahiran kembali.", facts: s => [['now', M.ringStep(s.c)]] },
  soul: { text: "Jiwa, atau atman. Umat Hindu percaya bahwa karma, akibat dari perbuatan seseorang, membentuk setiap kehidupan baru, sampai jiwa dibebaskan (moksha).", facts: s => [['now', M.ringStep(s.c)]] },
  wheel: { text: "Roda dharma, lambang ajaran Buddha: delapan jerujinya adalah Jalan Mulia Berunsur Delapan.", facts: () => M.PATH8.map((p, i) => [`${i + 1}`, p]) },
  spoke: { text: "Satu langkah dari Jalan Mulia Berunsur Delapan.", facts: s => [['step', M.PATH8[M.spoke(s.c)]]] },
  stupa: { text: "Stupa: tempat suci Buddha berkubah yang menyimpan relik. Ashoka membangun banyak stupa, seperti di Sanchi.", facts: () => [] },
  placevalue: { text: "Nilai tempat: setiap kolom bernilai sepuluh kali kolom di sebelah kanannya.", facts: s => { const n = M.numNow(s.c), d = M.digits(n); return [['number', `${n}`], ["ribuan, ratusan, puluhan, satuan", d.join(', ')]]; } },
  zero: { text: "Nol: tanda bahwa suatu tempat kosong.", facts: s => [['number', `${M.numNow(s.c)}`]] },
};

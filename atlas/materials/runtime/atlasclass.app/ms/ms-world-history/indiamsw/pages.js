// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce, k = M.k;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "India Purba", sub: "dari bandar Indus hingga Empayar Maurya",
    body: `
      <p class="lede">Tamadun pertama India tumbuh di sepanjang ${blue("Sungai Indus")}, di kawasan yang kini Pakistan dan barat laut India. ${red("bandar yang dirancang")}nya berkembang maju dari kira-kira ${bce(M.INDUS_AGE.from)} hingga ${bce(M.INDUS_AGE.to)}, pada masa yang sama dengan Sumer dan Kerajaan Lama Mesir.</p>
      <p>Kemudian, di sepanjang Sungai Ganges, muncul kepercayaan dan cara hidup yang berkembang menjadi <b>Hindu</b>, ajaran <b>Buddha</b>, dan empayar pertama yang memerintah kebanyakan subbenua itu: <b>Empayar Maurya</b>. Idea dari India purba, termasuk dua agama utama dunia dan nombor yang anda tulis setiap hari, merebak ke seluruh Asia dan seterusnya.</p>`,
    cam: { target: camAt(78, 22), az: 0, el: 62, dist: 58 }, lit: 'indusland', look: { emp: 0, mon: 0 }, scene: 'map',
    fig: "Subbenua India",
  },
  {
    kicker: '5.1', title: "Tanah gunung, sungai dan monsun", sub: "geografi subbenua",
    body: `
      <p class="lede">India ialah sebuah <b>subbenua</b>: daratan yang besar, sebahagian daripada Asia, yang dipisahkan oleh gunung dan laut.</p>
      <ul class="rules">
        <li>Di utara menjulang <b>Himalaya</b>, gunung tertinggi di Bumi (Gunung Everest setinggi ${k(M.EVEREST)} meter). Bersama Hindu Kush di barat laut, ia memisahkan India daripada sebahagian besar Asia, walaupun lorong membenarkan pedagang dan penyerang melaluinya.</li>
        <li>Salji dan hujan dari gunung memberi air kepada dua sungai besar, <b>Indus</b> dan <b>Ganges</b>. Seperti Tigris, Euphrates dan Nil, kedua-duanya melimpah dan meninggalkan kelodak yang subur.</li>
        <li>Tahun India dibentuk oleh <b>monsun</b>, angin yang bertukar arah mengikut musim. Pada musim panas, ${blue("angin lembap dari lautan")} membawa hujan lebat dari Jun hingga September. Pada musim sejuk, angin kering bertiup dari daratan.</li>
      </ul>
      <p>Petani bergantung pada monsun musim panas. Jika ia lewat atau membawa terlalu sedikit hujan, tanaman gagal; jika ia membawa terlalu banyak, sungai melimpah.</p>`,
    cam: { target: camAt(78, 21), az: 0, el: 62, dist: 58 }, lit: 'monsoon', look: { emp: 0, mon: 1 }, scene: 'map',
    fig: "Angin monsun",
  },
  {
    kicker: '5.2', title: "Bandar Indus", sub: "Harappa dan Mohenjo-daro",
    body: `
      <p class="lede">Ahli arkeologi telah menemui lebih daripada seribu petempatan di Lembah Indus, dari kampung hingga bandar. Dua yang terbesar, Harappa dan Mohenjo-daro, mula-mula digali oleh ahli arkeologi pada tahun 1920-an.</p>
      <ul class="rules">
        <li>Bandar itu <b>dirancang</b> dengan teliti. Jalan utama yang lebar bersilang dalam grid, dan rumah daripada bata bakar yang bersaiz piawai terletak di sepanjang jalan itu.</li>
        <li>Banyak rumah mempunyai bilik mandi dan perigi. ${red("Longkang bertutup")} di bawah jalan membawa air kumbahan pergi, sistem yang lebih baik daripada banyak bandar beribu-ribu tahun kemudian.</li>
        <li><b>Kota tinggi</b> yang dinaikkan menempatkan bangunan awam yang besar, seperti ${blue("Kolam Besar")}, sebuah kolam bata kedap air.</li>
        <li>Pedagang menggunakan timbangan piawai dan meterai tanah liat bercap, dan berdagang sehingga ke Mesopotamia.</li>
      </ul>
      <p>Mohenjo-daro mungkin menempatkan ${k(M.MOHENJO_POP)} orang. Orang Indus menulis dengan kira-kira ${M.SCRIPT_SIGNS} tanda, tetapi belum ada sesiapa yang berjaya membaca tulisan mereka, jadi banyak tentang mereka masih misteri, termasuk sebab bandar mereka ditinggalkan selepas kira-kira ${bce(M.INDUS_AGE.to)}. Sungai yang berubah dan kemarau yang panjang mungkin memainkan peranan.</p>`,
    cam: { target: [ST.city + 1.8, 0, 0], az: -12, el: 44, dist: 40 }, lit: 'drains', look: { emp: 0, mon: 0 }, scene: 'city',
    fig: "Sebuah bandar yang dirancang",
  },
  {
    kicker: '5.3', title: "Zaman Veda dan agama Hindu", sub: "Veda, varna dan kitaran kelahiran semula",
    body: `
      <p class="lede">Ahli sejarah berpendapat bahawa dari kira-kira ${bce(M.VEDIC)}, orang yang menggelar diri mereka Arya menetap di utara India. Nyanyian suci mereka, <b>Veda</b>, diturunkan melalui hafalan selama berabad-abad sebelum ditulis dalam <b>Sanskrit</b>. Yang tertua ialah Rig Veda.</p>
      <p>Masyarakat Veda dibahagikan kepada empat kumpulan yang dipanggil <b>varna</b>:</p>
      ${rows(['varna', "kerja tradisional"], M.VARNAS)}
      <p>Lama-kelamaan, manusia juga dilahirkan dalam banyak kumpulan yang lebih kecil yang dipanggil <i>jati</i>, yang menentukan kerja mereka dan siapa yang boleh mereka kahwini. Orang Eropah kemudian menamakannya <b>sistem kasta</b>. Sebahagian orang diletakkan sepenuhnya di luar varna dan dilayan sebagai “tidak boleh disentuh.” Perlembagaan India mengharamkan amalan tidak boleh disentuh pada ${M.UNTOUCH_BAN}.</p>
      <p>Kepercayaan Veda berkembang menjadi <b>agama Hindu</b>, hari ini agama lebih daripada sebilion orang:</p>
      ${rows(['idea', 'meaning'], M.BELIEFS)}`,
    cam: { target: [ST.ideas - 6, 0.4, 0], az: 0, el: 40, dist: 17 }, lit: 'soul', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "Kitaran kelahiran semula",
  },
  {
    kicker: '5.4', title: "Buddha dan ajarannya", sub: "Empat Kebenaran Mulia dan Jalan Lapan Lapis",
    body: `
      <p class="lede">Menurut tradisi, Siddhartha Gautama dilahirkan sebagai putera raja di kaki Himalaya, pada tahun 500-an atau 400-an BCE (ahli sejarah berbeza pendapat tentang tarikhnya). Terganggu oleh penderitaan yang dilihatnya, dia meninggalkan istananya untuk mencari puncanya.</p>
      <p>Selepas bertahun-tahun mencari, dia bertafakur di bawah sebatang pokok di Bodh Gaya dan mencapai <b>pencerahan</b>: pemahaman yang mendalam tentang kehidupan. Sejak itu dia dipanggil <b>Buddha</b>, “yang tercerahkan.” Dia mengajarkan <b>Empat Kebenaran Mulia</b>:</p>
      <ol>${M.TRUTHS.map(t => `<li>${t}</li>`).join('')}</ol>
      <p>${red("Jalan Lapan Lapis")} ialah ${M.PATH8.join(', ')}. Mengikuti “jalan tengah” ini, antara kemewahan dan penafian diri yang keras, membawa kepada <b>nirvana</b>: berakhirnya penderitaan, dan kebebasan daripada kitaran kelahiran semula.</p>
      <p>Buddha mengajarkan bahawa sesiapa sahaja, daripada varna mana pun, boleh mencapai pencerahan. Agama Buddha merebak ke seluruh India, kemudian ke Sri Lanka, Asia Tenggara, China, Korea dan Jepun.</p>`,
    cam: { target: [ST.ideas + 3, 2.0, 0.5], az: 0, el: 14, dist: 22 }, lit: 'spoke', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "Roda ajaran",
  },
  {
    kicker: '5.5', title: "Empayar Maurya", sub: "Chandragupta dan Ashoka",
    body: `
      <p class="lede">Kira-kira ${bce(M.MAURYA.from)}, <b>Chandragupta Maurya</b> merampas kerajaan Magadha, di Ganges, dan mula menakluki utara India. ${red("Empayar Maurya")} menjadi yang pertama memerintah kebanyakan subbenua itu, dari ibu negaranya di Pataliputra.</p>
      <p>Cucunya <b>Ashoka</b> (memerintah kira-kira ${bce(M.ASHOKA.from)}–${bce(M.ASHOKA.to)}) pada mulanya meluaskan empayar melalui perang. Selepas menakluki Kalinga, kira-kira ${bce(M.ASHOKA.kalinga)}, dia menulis bahawa ${k(M.ASHOKA.killed)} orang telah terbunuh. Dipenuhi penyesalan, dia beralih kepada agama Buddha.</p>
      <ul class="rules">
        <li>Dia mengukir fikirannya sebagai ${blue('edicts')} pada batu dan tiang di seluruh empayar, menggesa kebaikan, kejujuran, hormat kepada semua agama dan penjagaan haiwan.</li>
        <li>Dia membina jalan dengan perigi dan rumah rehat, dan menyediakan rawatan perubatan untuk manusia dan haiwan.</li>
        <li>Dia menghantar guru Buddha ke luar negara, termasuk, menurut tradisi, anaknya ke Sri Lanka.</li>
      </ul>
      <p>Singa di puncak salah satu tiangnya ialah lambang kebangsaan India hari ini. Empayar itu berpecah kira-kira 50 tahun selepas kematiannya, menjelang kira-kira ${bce(M.MAURYA.to)}.</p>`,
    cam: { target: camAt(78, 22), az: 0, el: 62, dist: 58 }, lit: 'maurya', look: { emp: 1, mon: 0 }, scene: 'map',
    fig: "Empayar Maurya berkembang",
  },
  {
    kicker: '5.6', title: "Zaman keemasan Gupta", sub: "nombor, sains dan seni",
    body: `
      <p class="lede">Selepas berabad-abad berpecah, <b>Empayar Gupta</b> menyatukan utara India semula, dari kira-kira ${M.GUPTA.from} hingga ${M.GUPTA.to} CE. Keamanan dan perdagangannya membawa <b>zaman keemasan</b> ilmu dan seni.</p>
      <ul class="rules">
        <li>Ahli matematik India menggunakan <b>nilai tempat</b>: sembilan digit dan tanda untuk ${red('zero')}, dengan nilai sesuatu digit bergantung pada tempatnya. Sifar memegang tempat yang kosong, jadi 205 tidak dibaca sebagai 25. Brahmagupta menyatakan peraturan pengiraan dengan sifar pada ${M.BRAHMAGUPTA} CE.</li>
        <li>Angka ini merebak ke dunia Islam dan kemudian ke Eropah. Kita memanggilnya <b>angka Hindu-Arab</b>, dan itulah angka yang anda gunakan.</li>
        <li>Ahli astronomi <b>Aryabhata</b> (lahir ${M.ARYABHATA.born} CE) menulis bahawa Bumi berputar pada paksinya, menerangkan gerhana, dan memberikan nilai pi sebagai kira-kira 3.1416.</li>
        <li>Penulis seperti Kalidasa menulis drama dan puisi dalam bahasa Sanskrit.</li>
      </ul>`,
    cam: { target: [ST.ideas + 12.5, 0.9, 0.4], az: 0, el: 26, dist: 14 }, lit: 'zero', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "Sifar memegang tempat",
  },
];

export const PLATES = {
  land: { text: "Asia Selatan: subbenua India, antara Laut Arab dan Teluk Bengal.", facts: () => [] },
  himalaya: { text: "Himalaya: gunung tertinggi di Bumi, tembok di sepanjang utara India.", facts: () => [["puncak tertinggi", `Gunung Everest, ${k(M.EVEREST)} m`]] },
  rivers: { text: "Sungai Indus mengalir ke Laut Arab, Ganges ke Teluk Bengal. Kedua-duanya membawa air salji cair dan kelodak dari Himalaya.", facts: () => [] },
  indusland: { text: "Tanah tamadun Indus (rangka dipermudah).", facts: () => [["bandar matang", `kira-kira ${bce(M.INDUS_AGE.from)}–${bce(M.INDUS_AGE.to)}`]] },
  places: { text: "Beberapa tempat di India purba.", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  monsoon: { text: "Monsun: pada musim panas, angin lembap dari lautan; pada musim sejuk, angin kering dari daratan.", facts: s => [['now', M.monStep(s.c)]] },
  maurya: { text: "Empayar Maurya, merebak dari Magadha di Ganges (rangka dipermudah).", facts: s => [['year', bce(Math.round(M.mauryaYear(s.c)))], ['ruler', M.rulerAt(M.mauryaYear(s.c))]] },
  edicts: { text: "Beberapa tempat dekri Ashoka diukir, pada batu dan tiang.", facts: () => M.EDICTS.map(([, , nm]) => [nm, '']) },
  houses: { text: "Rumah daripada bata bakar yang bersaiz piawai, banyak yang mempunyai bilik mandi dan perigi.", facts: () => [] },
  drains: { text: "Longkang bertutup: saluran bata di bawah jalan membawa air kumbahan keluar dari bandar.", facts: () => [] },
  citadel: { text: "Kota tinggi: pelantar bata yang tinggi menempatkan bangunan awam yang besar.", facts: () => [] },
  bath: { text: "Kolam Besar di Mohenjo-daro: kolam bata yang dimeterai dengan tar, mungkin digunakan untuk mandi keagamaan.", facts: () => [] },
  people: { text: "Penduduk bandar berjalan di jalan lurus sebuah bandar yang dirancang.", facts: () => [["Penduduk Mohenjo-daro", `perhaps ${k(M.MOHENJO_POP)}`]] },
  samsara: { text: "Samsara: kitaran kelahiran, kematian dan kelahiran semula.", facts: s => [['now', M.ringStep(s.c)]] },
  soul: { text: "Roh, atau atman. Penganut Hindu percaya bahawa karma, kesan tindakan seseorang, membentuk setiap kehidupan baharu, sehingga roh dibebaskan (moksha).", facts: s => [['now', M.ringStep(s.c)]] },
  wheel: { text: "Roda dharma, simbol ajaran Buddha: lapan jejarinya ialah Jalan Lapan Lapis.", facts: () => M.PATH8.map((p, i) => [`${i + 1}`, p]) },
  spoke: { text: "Satu langkah Jalan Lapan Lapis.", facts: s => [['step', M.PATH8[M.spoke(s.c)]]] },
  stupa: { text: "Stupa: tempat suci Buddha berkubah yang menyimpan peninggalan. Ashoka membina banyak, seperti di Sanchi.", facts: () => [] },
  placevalue: { text: "Nilai tempat: setiap lajur bernilai sepuluh kali ganda lajur di sebelah kanannya.", facts: s => { const n = M.numNow(s.c), d = M.digits(n); return [['number', `${n}`], ["ribu, ratus, puluh, sa", d.join(', ')]]; } },
  zero: { text: "Sifar: tanda bahawa sesuatu tempat kosong.", facts: s => [['number', `${M.numNow(s.c)}`]] },
};

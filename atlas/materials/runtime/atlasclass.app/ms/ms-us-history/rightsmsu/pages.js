// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const TEN = { target: [ST.ten, 2.0, 0.4], az: 0, el: 12, dist: 56 };
const group = g => M.TEN.filter(t => t[2] === g);

export const PAGES = [
  {
    kicker: "Bab 5", title: "Rang Undang-Undang Hak dan kewarganegaraan", sub: "hak, dan bagaimana hak itu dipelihara",
    body: `
      <p class="lede">Sepuluh pindaan pertama kepada Perlembagaan dipanggil <b>Rang Undang-undang Hak</b>. Pindaan ini menyenaraikan kebebasan yang tidak boleh dirampas oleh kerajaan.</p>
      <p>Setiap papan dalam rajah ialah satu pindaan, dibaca bergilir-gilir. Perlembagaan menyatakan bagaimana kerajaan berfungsi; Rang Undang-undang Hak menyatakan apa yang tidak boleh dilakukan kerajaan kepada rakyat.</p>
      <p>Bab ini membaca kesepuluh-sepuluhnya, menunjukkan bagaimana sesuatu pindaan ditambah, dan bertanya apakah maksudnya menjadi warganegara, dengan hak dan tanggungjawab.</p>`,
    cam: TEN, lit: 'first', look: { first: 1, accused: 1, other: 1 }, scene: 'ten',
    fig: "Sepuluh pindaan",
  },
  {
    kicker: '5.1', title: "Menambah Rang Undang-undang Hak", sub: '1789–1791',
    body: `
      <p class="lede">Golongan Anti-Federalis telah menuntut rang undang-undang hak. Golongan Federalis berjanji untuk menyediakannya demi memenangi pengesahan, dan mereka menepati janji itu.</p>
      <p>Pada tahun 1789, dalam Kongres pertama, <b>James Madison</b> menggubal pindaan yang diambil daripada perlembagaan negeri dan Declaration of Rights Virginia. Pada ${M.BOR.passed}, Kongres menghantar ${M.BOR.proposed} pindaan kepada negeri.</p>
      <p>Pada masa itu terdapat ${M.BOR.states} negeri, jadi tiga perempat daripadanya, iaitu ${M.needOf(M.BOR.states, 3 / 4)}, perlu mengesahkannya. Pada ${M.BOR.ratified}, ${M.BOR.kept} pindaan yang menjadi Rang Undang-undang Hak telah disahkan. (Satu daripada dua yang lain akhirnya disahkan pada tahun 1992, sebagai Pindaan ke-27.)</p>
      <p>Pada mulanya, Rang Undang-undang Hak hanya menghadkan kerajaan negara. Selepas Perang Saudara, Pindaan Keempat Belas menyatakan bahawa tiada negeri boleh merampas nyawa, kebebasan atau harta “without due process of law,” dan kemudian mahkamah menerapkan kebanyakan Rang Undang-undang Hak kepada negeri juga.</p>`,
    cam: TEN, lit: 'other', look: { first: 1, accused: 1, other: 1 }, scene: 'ten',
    fig: "Rang Undang-undang Hak, disahkan pada 1791",
  },
  {
    kicker: '5.2', title: "Pindaan Pertama", sub: "lima kebebasan",
    body: `
      <p class="lede">Pindaan Pertama melindungi lima kebebasan dalam satu ayat:</p>
      <blockquote>“${M.FIRST}”</blockquote>
      <table class="data"><tr><th>kebebasan</th><th>apa yang dilindungi</th></tr>
        ${row('religion', "kerajaan tidak boleh menubuhkan gereja rasmi, atau menghalang orang mengamalkan kepercayaan mereka")}
        ${row('speech', "menyatakan apa yang anda fikirkan, malah mengkritik kerajaan")}
        ${row('press', "akhbar dan media lain menerbitkan berita tanpa kelulusan kerajaan")}
        ${row('assembly', "berkumpul secara aman, seperti dalam mesyuarat atau perarakan bantahan")}
        ${row('petition', "meminta kerajaan menyelesaikan sesuatu masalah")}</table>
      <p>Hak-hak ini ada had. Mahkamah telah memutuskan, misalnya, bahawa kerajaan boleh menghukum ucapan yang mengancam keganasan, dan orang boleh disaman kerana pembohongan yang merosakkan nama baik seseorang. Tetapi kerajaan tidak boleh menghukum orang semata-mata kerana pendapat yang tidak popular.</p>`,
    cam: { target: [ST.five, 2.2, 0], az: 0, el: 12, dist: 46 }, lit: 'freedoms', look: {}, scene: 'five',
    fig: "Lima kebebasan",
  },
  {
    kicker: '5.3', title: "Hak orang yang dituduh melakukan jenayah", sub: "Pindaan IV, V, VI dan VIII",
    body: `
      <p class="lede">Empat daripada sepuluh pindaan itu melindungi orang yang disyaki atau dituduh oleh kerajaan melakukan jenayah. Para penjajah masih ingat askar British menggeledah rumah dan perbicaraan tanpa juri.</p>
      <ul class="rules">${group('accused').map(([n, w]) => `<li><b>${n}:</b> ${w}.</li>`).join('')}</ul>
      <p>Pindaan Kelima menyatakan bahawa tiada sesiapa boleh “deprived of life, liberty, or property, without due process of law”: kerajaan mesti mengikuti prosedur yang adil dan tetap. Pindaan Kelapan berbunyi:</p>
      <blockquote>“${M.EIGHTH}”</blockquote>
      <p>Hak-hak ini dimiliki oleh semua orang yang dituduh, bersalah atau tidak bersalah. Perbicaraan menentukan kesalahan; sehingga itu, orang yang dituduh dianggap tidak bersalah.</p>`,
    cam: TEN, lit: 'accused', look: { accused: 1 }, scene: 'ten',
    fig: "Hak orang yang dituduh",
  },
  {
    kicker: '5.4', title: "Hak-hak lain", sub: "Pindaan II, III, VII, IX dan X",
    body: `
      <ul class="rules">${group('other').map(([n, w]) => `<li><b>${n}:</b> ${w}.</li>`).join('')}</ul>
      <p>Pindaan Kesembilan menjawab kebimbangan Madison: bahawa menyenaraikan beberapa hak mungkin menimbulkan tanggapan bahawa orang tidak mempunyai hak yang lain. Pindaan itu menyatakan bahawa senarai tersebut tidak lengkap.</p>
      <p>Pindaan Kesepuluh merumuskan federalisme:</p>
      <blockquote>“${M.TENTH}”</blockquote>`,
    cam: TEN, lit: 'other', look: { other: 1 }, scene: 'ten',
    fig: "Hak-hak lain",
  },
  {
    kicker: '5.5', title: "Meminda Perlembagaan", sub: "Perkara V",
    body: `
      <p class="lede">Para penggubal tahu bahawa Perlembagaan memerlukan perubahan, jadi Perkara V menyatakan cara meminda Perlembagaan. Mereka menjadikannya sukar, supaya hanya perubahan yang mendapat sokongan meluas akan diluluskan.</p>
      <ol>
        <li><b>Mencadangkan:</b> dua pertiga daripada kedua-dua dewan Kongres mengundi menyokongnya (atau dua pertiga daripada negeri meminta diadakan konvensyen kebangsaan, yang tidak pernah berlaku).</li>
        <li><b>Mengesahkan:</b> tiga perempat daripada negeri meluluskannya.</li>
      </ol>
      <p>Pada hari ini, itu bermakna ${M.NEED.house} daripada ${M.AMEND.house} wakil rakyat, ${M.NEED.senate} daripada ${M.AMEND.senate} senator, dan ${M.NEED.states} daripada ${M.AMEND.states} negeri. Hanya ${M.AMEND.total} pindaan telah ditambah sejak 1789. Beberapa pindaan yang kemudian:</p>
      <table class="data"><tr><th>pindaan</th><th>disahkan</th><th>apa yang dilakukannya</th></tr>${M.LATER.map(([n, y, w]) => row(n, y, w)).join('')}</table>`,
    cam: { target: [ST.amend - 2.5, 3.2, 0], az: 0, el: 14, dist: 54 }, lit: 'states50', look: {}, scene: 'amend',
    fig: "Dua pertiga, kemudian tiga perempat",
  },
  {
    kicker: '5.6', title: "Warganegara: hak dan tanggungjawab", sub: "secara kelahiran atau secara naturalisasi",
    body: `
      <p class="lede">Sesiapa yang dilahirkan di Amerika Syarikat ialah warganegara (Pindaan Keempat Belas). Pendatang boleh menjadi warganegara melalui <b>naturalisasi</b>.</p>
      <p>Untuk dinaturalisasikan, seseorang biasanya mesti berumur sekurang-kurangnya ${M.NAT.age}, telah tinggal di AS sebagai penduduk tetap selama ${M.NAT.years} tahun (${M.NAT.married} jika berkahwin dengan warganegara), lulus ujian bahasa Inggeris dan sivik, dan mengangkat Ikrar Taat Setia. Rajah menunjukkan laluan itu.</p>
      <table class="data"><tr><th>warganegara mesti</th><th>warganegara yang baik juga</th></tr>
        ${row("mematuhi undang-undang", "mengundi dalam pilihan raya")}
        ${row("membayar cukai", "sentiasa peka tentang isu semasa")}
        ${row("berkhidmat sebagai juri apabila dipanggil", "membantu masyarakat mereka, dan bersuara")}
        ${row("mendaftar untuk Selective Service (lelaki 18–25)", "menghormati hak dan pendapat orang lain")}</table>
      <p>Janji Perlembagaan bergantung pada warganegara yang menggunakan hak mereka dan memainkan peranan masing-masing. Mengundi ialah contoh yang paling jelas: sejak Pindaan ke-26 (1971), warganegara boleh mengundi pada umur 18 tahun.</p>`,
    cam: { target: [ST.citizen + 1, 1.4, 0], az: 0, el: 20, dist: 46 }, lit: 'newcitizen', look: {}, scene: 'citizen',
    fig: "Menjadi warganegara",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  first: { text: "Pindaan Pertama: agama, bersuara, akhbar, berhimpun dan mengemukakan petisyen.", facts: () => [['ratified', M.BOR.ratified]] },
  accused: { text: "Hak orang yang dituduh melakukan jenayah: Pindaan IV, V, VI dan VIII.", facts: () => group('accused').map(([n, w]) => [n, w]) },
  other: { text: "Hak-hak lain: Pindaan II, III, VII, IX dan X.", facts: () => group('other').map(([n, w]) => [n, w]) },
  beam: { text: "Pindaan Pertama: satu ayat, lima kebebasan.", facts: () => [] },
  freedoms: { text: "Lima kebebasan dalam Pindaan Pertama.", facts: s => [['now', M.FIVE[M.fiveAt(s.c)]]] },
  congress: { text: "Kongres mencadangkan pindaan melalui undi dua pertiga setiap dewan.", facts: () => [["Dewan Perwakilan", `${M.NEED.house} of ${M.AMEND.house}`], ["Senat", `${M.NEED.senate} of ${M.AMEND.senate}`]] },
  states50: { text: "Tiga perempat daripada negeri mesti mengesahkan sesuatu pindaan.", facts: s => [["telah disahkan setakat ini", `${M.statesN(s.c)}`], ['needed', `${M.NEED.states} of ${M.AMEND.states}`]] },
  path: { text: "Naturalisasi: langkah yang diambil seorang pendatang untuk menjadi warganegara.", facts: () => M.STEPS.map((t, i) => [`step ${i + 1}`, t]) },
  newcitizen: { text: "Seorang pendatang menjadi warganegara.", facts: s => [["langkah selesai", `${Math.min(M.stepNow(s.c), M.STEPS.length)} of ${M.STEPS.length}`]] },
  born: { text: "Warganegara melalui kelahiran: semua orang yang dilahirkan di Amerika Syarikat (Pindaan Keempat Belas).", facts: () => [] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const TEN = { target: [ST.ten, 2.0, 0.4], az: 0, el: 12, dist: 56 };
const group = g => M.TEN.filter(t => t[2] === g);

export const PAGES = [
  {
    kicker: "Bab 5", title: "Bill of Rights dan kewarganegaraan", sub: "hak-hak, dan cara menjaganya",
    body: `
      <p class="lede">Sepuluh amandemen pertama Konstitusi disebut <b>Bill of Rights</b>. Isinya daftar kebebasan yang tidak boleh dirampas oleh pemerintah.</p>
      <p>Setiap lempeng pada gambar adalah satu amandemen, dibaca bergiliran. Konstitusi mengatur cara kerja pemerintah; Bill of Rights menyatakan apa yang tidak boleh dilakukan pemerintah kepada rakyat.</p>
      <p>Bab ini membaca kesepuluh amandemen itu, menunjukkan cara menambahkan sebuah amandemen, dan bertanya apa artinya menjadi warga negara, dengan hak dan tanggung jawabnya.</p>`,
    cam: TEN, lit: 'first', look: { first: 1, accused: 1, other: 1 }, scene: 'ten',
    fig: "Sepuluh amandemen",
  },
  {
    kicker: '5.1', title: "Menambahkan Bill of Rights", sub: '1789–1791',
    body: `
      <p class="lede">Kaum Anti-Federalis menuntut adanya bill of rights. Kaum Federalis menjanjikannya agar ratifikasi disetujui, dan menepati janji itu.</p>
      <p>Pada 1789, di Kongres pertama, <b>James Madison</b> menyusun amandemen yang diambil dari konstitusi negara bagian dan dari Declaration of Rights Virginia. Pada ${M.BOR.passed}, Kongres mengirim ${M.BOR.proposed} amandemen ke negara bagian.</p>
      <p>Saat itu ada ${M.BOR.states} negara bagian, sehingga tiga perempat dari mereka, yaitu ${M.needOf(M.BOR.states, 3 / 4)}, harus meratifikasi. Pada ${M.BOR.ratified}, ${M.BOR.kept} amandemen yang menjadi Bill of Rights diratifikasi. (Salah satu dari dua yang lain akhirnya diratifikasi pada 1992 sebagai Amandemen ke-27.)</p>
      <p>Mula-mula Bill of Rights hanya membatasi pemerintah nasional. Setelah Perang Saudara, Amandemen Keempat Belas menyatakan tidak ada negara bagian yang boleh mencabut nyawa, kebebasan, atau harta seseorang “without due process of law”, dan kemudian pengadilan menerapkan sebagian besar Bill of Rights kepada negara bagian juga.</p>`,
    cam: TEN, lit: 'other', look: { first: 1, accused: 1, other: 1 }, scene: 'ten',
    fig: "Bill of Rights, diratifikasi pada 1791",
  },
  {
    kicker: '5.2', title: "Amandemen Pertama", sub: "lima kebebasan",
    body: `
      <p class="lede">Amandemen Pertama melindungi lima kebebasan dalam satu kalimat:</p>
      <blockquote>“${M.FIRST}”</blockquote>
      <table class="data"><tr><th>kebebasan</th><th>yang dilindungi</th></tr>
        ${row('religion', "pemerintah tidak boleh membentuk gereja resmi, atau melarang orang menjalankan keyakinannya")}
        ${row('speech', "mengatakan apa yang kamu pikirkan, bahkan mengkritik pemerintah")}
        ${row('press', "surat kabar dan media lain menerbitkan berita tanpa persetujuan pemerintah")}
        ${row('assembly', "berkumpul dengan damai, seperti dalam rapat atau pawai protes")}
        ${row('petition', "meminta pemerintah memperbaiki suatu masalah")}</table>
      <p>Hak-hak ini ada batasnya. Pengadilan memutuskan, misalnya, bahwa pemerintah boleh menghukum ucapan yang mengancam dengan kekerasan, dan orang bisa digugat karena kebohongan yang merusak nama baik seseorang. Namun pemerintah tidak boleh menghukum orang hanya karena gagasannya tidak populer.</p>`,
    cam: { target: [ST.five, 2.2, 0], az: 0, el: 12, dist: 46 }, lit: 'freedoms', look: {}, scene: 'five',
    fig: "Lima kebebasan",
  },
  {
    kicker: '5.3', title: "Hak orang yang dituduh melakukan kejahatan", sub: "Amandemen IV, V, VI, dan VIII",
    body: `
      <p class="lede">Empat dari sepuluh amandemen itu melindungi orang yang dicurigai atau dituduh melakukan kejahatan oleh pemerintah. Para kolonis masih ingat tentara Inggris yang menggeledah rumah dan pengadilan tanpa juri.</p>
      <ul class="rules">${group('accused').map(([n, w]) => `<li><b>${n}:</b> ${w}.</li>`).join('')}</ul>
      <p>Amandemen Kelima menyatakan tidak seorang pun boleh “deprived of life, liberty, or property, without due process of law”: pemerintah harus mengikuti prosedur yang adil dan tetap. Amandemen Kedelapan berbunyi:</p>
      <blockquote>“${M.EIGHTH}”</blockquote>
      <p>Hak-hak ini dimiliki setiap orang yang dituduh, bersalah atau tidak bersalah. Pengadilan yang menentukan bersalah atau tidak; sebelum itu, orang yang dituduh dianggap tidak bersalah.</p>`,
    cam: TEN, lit: 'accused', look: { accused: 1 }, scene: 'ten',
    fig: "Hak orang yang dituduh",
  },
  {
    kicker: '5.4', title: "Hak-hak lainnya", sub: "Amandemen II, III, VII, IX, dan X",
    body: `
      <ul class="rules">${group('other').map(([n, w]) => `<li><b>${n}:</b> ${w}.</li>`).join('')}</ul>
      <p>Amandemen Kesembilan menjawab kekhawatiran Madison: bahwa menuliskan sebagian hak bisa dianggap berarti rakyat tidak punya hak lain. Amandemen ini menyatakan bahwa daftar itu tidak lengkap.</p>
      <p>Amandemen Kesepuluh meringkas federalisme:</p>
      <blockquote>“${M.TENTH}”</blockquote>`,
    cam: TEN, lit: 'other', look: { other: 1 }, scene: 'ten',
    fig: "Hak-hak lainnya",
  },
  {
    kicker: '5.5', title: "Mengamendemen Konstitusi", sub: "Pasal V",
    body: `
      <p class="lede">Para perumus tahu Konstitusi akan memerlukan perubahan, sehingga Pasal V mengatur cara mengamandemennya. Mereka membuatnya sulit, agar hanya perubahan yang didukung luas yang lolos.</p>
      <ol>
        <li><b>Mengusulkan:</b> dua pertiga dari kedua majelis Kongres memberikan suara setuju (atau dua pertiga negara bagian meminta diadakannya konvensi nasional, yang belum pernah terjadi).</li>
        <li><b>Meratifikasi:</b> tiga perempat negara bagian menyetujuinya.</li>
      </ol>
      <p>Saat ini itu berarti ${M.NEED.house} dari ${M.AMEND.house} anggota DPR, ${M.NEED.senate} dari ${M.AMEND.senate} senator, dan ${M.NEED.states} dari ${M.AMEND.states} negara bagian. Hanya ${M.AMEND.total} amandemen yang ditambahkan sejak 1789. Beberapa amandemen yang kemudian:</p>
      <table class="data"><tr><th>amandemen</th><th>diratifikasi</th><th>isinya</th></tr>${M.LATER.map(([n, y, w]) => row(n, y, w)).join('')}</table>`,
    cam: { target: [ST.amend - 2.5, 3.2, 0], az: 0, el: 14, dist: 54 }, lit: 'states50', look: {}, scene: 'amend',
    fig: "Dua pertiga, lalu tiga perempat",
  },
  {
    kicker: '5.6', title: "Warga negara: hak dan tanggung jawab", sub: "karena kelahiran atau karena naturalisasi",
    body: `
      <p class="lede">Siapa pun yang lahir di Amerika Serikat adalah warga negara (Amandemen Keempat Belas). Imigran bisa menjadi warga negara melalui <b>naturalisasi</b>.</p>
      <p>Untuk dinaturalisasi, seseorang biasanya harus berusia minimal ${M.NAT.age}, sudah tinggal di AS sebagai penduduk tetap selama ${M.NAT.years} tahun (${M.NAT.married} jika menikah dengan warga negara), lulus tes bahasa Inggris dan kewarganegaraan, dan mengucapkan Sumpah Setia. Gambar menunjukkan jalurnya.</p>
      <table class="data"><tr><th>warga negara harus</th><th>warga negara yang baik juga</th></tr>
        ${row("menaati hukum", "memilih dalam pemilu")}
        ${row("membayar pajak", "mengikuti perkembangan berbagai isu")}
        ${row("menjadi juri saat dipanggil", "membantu komunitasnya, dan berani bersuara")}
        ${row("mendaftar Selective Service (laki-laki 18–25)", "menghormati hak dan pendapat orang lain")}</table>
      <p>Janji-janji Konstitusi bergantung pada warga negara yang menggunakan haknya dan melakukan bagiannya. Hak pilih adalah contoh yang paling jelas: sejak Amandemen ke-26 (1971), warga negara boleh memilih pada usia 18.</p>`,
    cam: { target: [ST.citizen + 1, 1.4, 0], az: 0, el: 20, dist: 46 }, lit: 'newcitizen', look: {}, scene: 'citizen',
    fig: "Menjadi warga negara",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  first: { text: "Amandemen Pertama: agama, berbicara, pers, berkumpul, dan mengajukan petisi.", facts: () => [['ratified', M.BOR.ratified]] },
  accused: { text: "Hak orang yang dituduh melakukan kejahatan: Amandemen IV, V, VI, dan VIII.", facts: () => group('accused').map(([n, w]) => [n, w]) },
  other: { text: "Hak-hak lainnya: Amandemen II, III, VII, IX, dan X.", facts: () => group('other').map(([n, w]) => [n, w]) },
  beam: { text: "Amandemen Pertama: satu kalimat, lima kebebasan.", facts: () => [] },
  freedoms: { text: "Lima kebebasan dalam Amandemen Pertama.", facts: s => [['now', M.FIVE[M.fiveAt(s.c)]]] },
  congress: { text: "Kongres mengusulkan amandemen dengan suara dua pertiga di setiap majelis.", facts: () => [["DPR", `${M.NEED.house} of ${M.AMEND.house}`], ["Senat", `${M.NEED.senate} of ${M.AMEND.senate}`]] },
  states50: { text: "Tiga perempat negara bagian harus meratifikasi sebuah amandemen.", facts: s => [["sudah diratifikasi", `${M.statesN(s.c)}`], ['needed', `${M.NEED.states} of ${M.AMEND.states}`]] },
  path: { text: "Naturalisasi: langkah-langkah yang ditempuh seorang imigran untuk menjadi warga negara.", facts: () => M.STEPS.map((t, i) => [`step ${i + 1}`, t]) },
  newcitizen: { text: "Seorang imigran menjadi warga negara.", facts: s => [["langkah selesai", `${Math.min(M.stepNow(s.c), M.STEPS.length)} of ${M.STEPS.length}`]] },
  born: { text: "Warga negara karena kelahiran: setiap orang yang lahir di Amerika Serikat (Amandemen Keempat Belas).", facts: () => [] },
};

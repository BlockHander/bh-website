// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const BR = { target: [ST.branches, 2.4, 0], az: 0, el: 14, dist: 74 };

export const PAGES = [
  {
    kicker: "Bab 4", title: "Konstitusi", sub: '1781–1790',
    body: `
      <p class="lede">Konstitusi, yang ditulis pada 1787, masih mengatur Amerika Serikat. Konstitusi ini adalah konstitusi nasional tertulis tertua yang masih dipakai sampai sekarang.</p>
      <blockquote>“${M.PREAMBLE}”</blockquote>
      <p>Kata-kata pertamanya, “We the People,” menyatakan dari mana kekuasaan pemerintah berasal. Selebihnya membagi kekuasaan itu: di antara tiga cabang yang saling mengawasi (aula-aula dan panah merah), dan antara pemerintah nasional dan negara-negara bagian.</p>
      <p>Bab ini dimulai dengan rencana pemerintahan yang ada sebelumnya, dan alasan mengapa rencana itu gagal.</p>`,
    cam: BR, lit: 'checks', look: {}, scene: 'branches',
    fig: "Tiga cabang, dan pengawasan di antara mereka",
  },
  {
    kicker: '4.1', title: "Anggaran Dasar Konfederasi", sub: "pemerintah nasional yang lemah, 1781–1789",
    body: `
      <p class="lede">Pemerintah nasional pertama dibentuk oleh <b>Pasal-Pasal Konfederasi</b> (Articles of Confederation), yang berlaku sejak ${M.ART.inForce}.</p>
      <p>Bangsa Amerika baru saja berperang melawan pemerintah pusat yang kuat, jadi mereka sengaja membuat pemerintah yang baru menjadi lemah. Ada satu majelis Kongres, dan setiap negara bagian punya <b>satu suara</b>, berapa pun ukurannya. Tidak ada presiden untuk menjalankan undang-undang dan tidak ada pengadilan nasional.</p>
      <p>Gambar ini menunjukkan dua pemungutan suara. Sebuah undang-undang penting membutuhkan ${M.ART.pass} dari ${M.ART.states} negara bagian, sehingga beberapa negara bagian saja bisa menghalanginya. Mengubah Pasal-Pasal itu membutuhkan semua ${M.ART.amend}: ketika Rhode Island menolak pajak nasional atas barang impor, perubahan itu gagal.</p>
      <table class="data"><tr><th>menurut Pasal-Pasal itu, Kongres tidak dapat</th><th>sehingga</th></tr>
        ${row("memungut pajak", "hanya bisa meminta uang kepada negara-negara bagian, dan mereka sering membayar sedikit")}
        ${row("mengatur perdagangan antarnegara bagian", "negara-negara bagian saling memajaki barang masing-masing")}
        ${row("memaksa negara-negara bagian menaati undang-undangnya", "undang-undangnya sering diabaikan")}</table>
      <p>Pasal-Pasal itu berhasil melakukan satu hal besar: <b>Northwest Ordinance</b> (${M.ART.nwo}) membuat cara agar wilayah-wilayah barat bisa menjadi negara bagian yang setara, dan melarang perbudakan di sana.</p>
      <p>Pada ${M.ART.shays}, para petani di Massachusetts, yang terlilit utang, menutup pengadilan agar tanah pertanian mereka tidak disita: <b>Pemberontakan Shays</b>. Kongres tidak punya tentara untuk membantu. Para pemimpin seperti George Washington dan James Madison memutuskan bahwa pemerintah nasional harus lebih kuat.</p>`,
    cam: { target: [ST.articles, 1.2, -1.2], az: 0, el: 30, dist: 54 }, lit: 'states', look: {}, scene: 'articles',
    fig: "Tiga belas negara bagian, masing-masing satu suara",
  },
  {
    kicker: '4.2', title: "Konvensi Konstitusi", sub: "Kompromi Besar, 1787",
    body: `
      <p class="lede">Dari ${M.CONV.opened}, ${M.CONV.delegates} delegasi bertemu di Philadelphia. Mereka dikirim untuk memperbaiki Pasal-Pasal Konfederasi. Sebaliknya mereka menulis sebuah konstitusi baru.</p>
      <p>George Washington memimpin sidang. James Madison dari Virginia merencanakan begitu banyak isinya sehingga ia disebut “Bapak Konstitusi.” Pertanyaan tersulit adalah bagaimana negara-negara bagian diwakili di Kongres:</p>
      <ul class="rules">
        <li><b>Rencana Virginia:</b> dua majelis, keduanya berdasarkan jumlah penduduk. Negara bagian besar menyukainya.</li>
        <li><b>Rencana New Jersey:</b> satu majelis, satu suara untuk setiap negara bagian, seperti pada Pasal-Pasal Konfederasi. Negara bagian kecil menyukainya.</li>
        <li><b>Kompromi Besar</b> (atau Kompromi Connecticut): dua majelis. Di <b>House of Representatives</b> (Dewan Perwakilan), jumlah kursi bergantung pada jumlah penduduk. Di <b>Senat</b>, setiap negara bagian punya dua senator.</li>
      </ul>
      <p>Gambar ini menunjukkan tiap rencana secara bergantian, memakai kursi House yang diberikan Konstitusi kepada setiap negara bagian sampai sensus pertama: ${M.HOUSE} di House, dan ${M.SENATE} di Senat. Virginia punya ${M.STATES[9][2]} wakil; Delaware punya ${M.STATES[7][2]}. Di Senat, masing-masing punya 2.</p>
      <p>Pada ${M.CONV.signed}, ${M.CONV.signers} delegasi menandatangani Konstitusi.</p>`,
    cam: { target: [ST.congress, 1.8, 0], az: 0, el: 18, dist: 52 }, lit: 'senate', look: {}, scene: 'congress',
    fig: "Kongres menurut tiga rencana",
  },
  {
    kicker: '4.3', title: "Kompromi tentang perbudakan", sub: "tiga perlima, perdagangan budak, dan pelarian",
    body: `
      <p class="lede">Para delegasi juga tawar-menawar tentang perbudakan. Kata “perbudakan” tidak muncul dalam Konstitusi yang asli, tetapi perbudakan membentuk tiga aturannya.</p>
      <ul class="rules">
        <li><b>Kompromi Tiga Perlima.</b> Negara bagian Selatan ingin orang yang diperbudak dihitung ketika kursi di House dibagi, agar mendapat lebih banyak kursi; negara bagian Utara tidak mau. Mereka sepakat menghitung ${M.FIFTHS.counted} dari setiap ${M.FIFTHS.of} orang yang diperbudak. Orang yang diperbudak tidak punya hak pilih, tetapi hitungan itu memberi negara bagian budak lebih banyak kekuasaan di Kongres.</li>
        <li><b>Perdagangan budak.</b> Kongres tidak boleh melarang pemasukan orang yang diperbudak ke negara itu sebelum ${M.FIFTHS.tradeUntil}. (Kongres melarang perdagangan itu secepat mungkin, mulai 1 Januari 1808.)</li>
        <li><b>Pelarian.</b> Orang yang lolos dari perbudakan ke negara bagian lain harus dikembalikan.</li>
      </ul>
      <p>Banyak delegasi tidak menyukai perbudakan, dan sebagian berharap perbudakan akan hilang dengan sendirinya. Tetapi mereka takut negara-negara bagian Selatan menolak bergabung dengan sebuah persatuan yang mengancamnya. Kompromi-kompromi ini menjaga negara-negara bagian tetap bersatu, dan menyerahkan persoalan perbudakan kepada bangsa Amerika kelak untuk diperdebatkan.</p>`,
    cam: { target: [ST.congress + 2.5, 1.8, 0.8], az: 0, el: 18, dist: 40 }, lit: 'house', look: {}, scene: 'congress',
    fig: "Kursi di House",
  },
  {
    kicker: '4.4', title: "Pemisahan kekuasaan", sub: "tiga cabang",
    body: `
      <p class="lede">Konstitusi membagi kekuasaan pemerintah nasional di antara tiga cabang, sehingga tidak ada satu orang atau kelompok pun yang memegang seluruhnya.</p>
      <table class="data"><tr><th>cabang</th><th>siapa</th><th>tugas</th><th>pasal</th></tr>
        ${row('legislative', "Kongres: House dan Senat", "membuat undang-undang", 'I')}
        ${row('executive', "presiden", "menjalankan dan menegakkan undang-undang", 'II')}
        ${row('judicial', "Mahkamah Agung dan pengadilan-pengadilan di bawahnya", "memutuskan arti undang-undang dan menyelesaikan sengketa", 'III')}</table>
      <p>Gagasan ini berasal dari penulis Prancis Montesquieu, yang berpendapat bahwa kebebasan paling aman ketika kekuasaan pemerintah dipisahkan. Para perumus telah melihat apa yang bisa dilakukan seorang penguasa yang memegang semua kekuasaan: mereka baru saja berperang melawan seorang raja.</p>
      <p>Setiap cabang dipilih dengan cara berbeda: anggota House oleh para pemilih setiap dua tahun, senator setiap enam tahun (oleh badan legislatif negara bagian sampai 1913), presiden setiap empat tahun melalui Electoral College (Dewan Pemilih), dan hakim oleh presiden dengan persetujuan Senat, dan menjabat selama berkelakuan baik.</p>`,
    cam: BR, lit: 'executive', look: {}, scene: 'branches',
    fig: "Tiga cabang",
  },
  {
    kicker: '4.5', title: "Checks and balances", sub: "setiap cabang dapat membatasi cabang lain",
    body: `
      <p class="lede">Memisahkan kekuasaan saja belum cukup. Para perumus juga memberi setiap cabang cara untuk <b>mengawasi</b>, atau membatasi, cabang lain, agar kekuasaan mereka tetap <b>seimbang</b>.</p>
      <p>Perhatikan panah merah berpindah dari cabang ke cabang:</p>
      <ul class="rules">${M.CHECKS.map(([f, t, x]) => `<li>${x}.</li>`).join('')}</ul>
      <p>Membatalkan veto sengaja dibuat sulit. Sekarang House punya ${M.OVERRIDE.house} anggota dan Senat ${M.OVERRIDE.senate}, jadi membatalkan veto membutuhkan ${M.need(M.OVERRIDE.house)} suara di House dan ${M.need(M.OVERRIDE.senate)} di Senat (jika semua anggota memilih).</p>
      <p>Kekuasaan pengadilan untuk menyatakan sebuah undang-undang inkonstitusional, <b>peninjauan yudisial</b> (judicial review), tidak tertulis dalam Konstitusi. Mahkamah Agung mengklaimnya dalam perkara <i>Marbury v. Madison</i> pada 1803 (bab 6).</p>`,
    cam: BR, lit: 'checks', look: {}, scene: 'branches',
    fig: "Checks and balances",
  },
  {
    kicker: '4.6', title: "Federalisme", sub: "kekuasaan dibagi antara negara dan negara-negara bagian",
    body: `
      <p class="lede">Konstitusi juga membagi kekuasaan antara pemerintah nasional dan pemerintah negara bagian. Ini disebut <b>federalisme</b>.</p>
      <ul class="rules">
        <li><b>Kekuasaan yang didelegasikan</b> milik pemerintah nasional: ${M.POWERS.national.join(', ')}.</li>
        <li><b>Kekuasaan yang dicadangkan</b> milik negara-negara bagian: ${M.POWERS.state.join(', ')}. Amandemen Kesepuluh menyatakan bahwa kekuasaan yang tidak diberikan kepada negara dicadangkan bagi negara-negara bagian atau rakyat.</li>
        <li><b>Kekuasaan konkuren</b> dimiliki bersama oleh keduanya: ${M.POWERS.shared.join(', ')}.</li>
      </ul>
      <p>Ketika undang-undang negara bagian bertentangan dengan Konstitusi atau undang-undang nasional, undang-undang nasional yang menang. Pasal VI menyebut Konstitusi dan undang-undang nasional sebagai “the supreme Law of the Land” (hukum tertinggi negeri). Inilah <b>klausul supremasi</b>.</p>`,
    cam: { target: [ST.federal, 0, 0.6], az: 0, el: 64, dist: 50 }, lit: 'shared', look: {}, scene: 'federal',
    fig: "Kekuasaan nasional, bersama, dan negara bagian",
  },
  {
    kicker: '4.7', title: "Ratifikasi", sub: "Kaum Federalis dan Anti-Federalis, 1787–1790",
    body: `
      <p class="lede">Konstitusi akan berlaku ketika ${M.NEEDED} dari 13 negara bagian meratifikasi (menyetujui)nya, masing-masing dalam sebuah konvensi khusus.</p>
      <p>Bangsa Amerika memperdebatkannya selama berbulan-bulan. <b>Kaum Federalis</b> mendukungnya: negara membutuhkan pemerintah yang lebih kuat agar bertahan. Alexander Hamilton, James Madison, dan John Jay menulis ${M.FEDERALIST} esai surat kabar untuk membelanya, yang kini disebut <i>The Federalist Papers</i>. <b>Kaum Anti-Federalis</b>, seperti Patrick Henry, takut pemerintah nasional yang kuat akan menindas negara-negara bagian dan kebebasan rakyat. Terutama, mereka keberatan karena Konstitusi tidak punya <b>piagam hak</b> (bill of rights).</p>
      <p>Delaware meratifikasi lebih dulu, pada ${M.RATIFY[0][1]}. New Hampshire yang kesembilan, pada ${M.RATIFY[8][1]}, dan Konstitusi mulai berlaku. Tetapi Virginia dan New York, yang besar dan kuat, masih menimbang; mereka meratifikasi setelah kaum Federalis berjanji menambahkan piagam hak. Rhode Island yang terakhir, pada ${M.RATIFY[12][1]}.</p>
      <p>Perhatikan negara-negara bagian menjadi merah ketika masing-masing meratifikasi.</p>`,
    cam: { target: EP(-76.5, 39), az: 0, el: 60, dist: 68 }, lit: 'ratified', look: {}, scene: 'ratify',
    fig: "Ratifikasi, negara bagian demi negara bagian",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  legislative: { text: "Kongres, cabang legislatif (Pasal I): House dan Senat membuat undang-undang.", facts: () => [["House sekarang", `${M.OVERRIDE.house} members`], ["Senat sekarang", `${M.OVERRIDE.senate} members`]] },
  executive: { text: "Presiden, cabang eksekutif (Pasal II): menjalankan undang-undang dan memimpin militer.", facts: () => [['term', "4 tahun"]] },
  judicial: { text: "Mahkamah Agung, cabang yudikatif (Pasal III): memutuskan perkara tentang arti undang-undang dan Konstitusi.", facts: () => [["hakim menjabat", "selama berkelakuan baik"]] },
  checks: { text: "Pengawasan dan keseimbangan: setiap cabang dapat membatasi dua cabang lainnya.", facts: s => [['now', M.CHECKS[M.checkAt(s.c)][2]]] },
  confed: { text: "Kongres Konfederasi: satu majelis, satu suara untuk setiap negara bagian.", facts: () => [["undang-undang penting membutuhkan", `${M.ART.pass} of ${M.ART.states}`], ["perubahan membutuhkan", `${M.ART.amend} of ${M.ART.states}`]] },
  states: { text: "Tiga belas negara bagian, setara menurut Pasal-Pasal Konfederasi berapa pun ukurannya.", facts: s => { const v = M.vote(s.c); return [["memberi suara untuk", v.half ? "sebuah amandemen" : "sebuah undang-undang penting"], ['yes', `${v.yes} dari ${v.need} dibutuhkan`]]; } },
  chamber: { text: "Tiga belas negara bagian, dari utara ke selatan, seperti yang tercantum dalam Konstitusi.", facts: s => [["rencana yang ditampilkan", M.stepOfPlan(s.c).split(':')[0]]] },
  house: { text: "House of Representatives: kursi menurut jumlah penduduk.", facts: () => [["House pertama", `${M.HOUSE} seats`], ["Virginia", `${M.STATES[9][2]}`], ["Delaware", `${M.STATES[7][2]}`]] },
  senate: { text: "Senat: dua senator dari setiap negara bagian.", facts: () => [["Senat pertama", `${M.SENATE} seats`]] },
  national: { text: "Kekuasaan yang didelegasikan, dipegang oleh pemerintah nasional.", facts: () => M.POWERS.national.slice(0, 3).map(p => ['', p]) },
  statepw: { text: "Kekuasaan yang dicadangkan, dipegang oleh negara-negara bagian.", facts: () => M.POWERS.state.slice(0, 3).map(p => ['', p]) },
  shared: { text: "Kekuasaan konkuren, dipegang oleh keduanya.", facts: () => M.POWERS.shared.map(p => ['', p]) },
  land: { text: "Tiga belas negara bagian. Masing-masing mengadakan konvensi untuk memberi suara atas Konstitusi.", facts: s => [['date', M.monthOf(M.ratYear(s.c))]] },
  ratified: { text: "Negara bagian yang telah meratifikasi Konstitusi.", facts: s => [["sejauh ini", `${M.ratifiedBy(M.ratYear(s.c))} dari 13`], ['needed', `${M.NEEDED}`]] },
  notyet: { text: "Negara bagian yang masih menimbang.", facts: s => [['left', `${13 - M.ratifiedBy(M.ratYear(s.c))}`]] },
};

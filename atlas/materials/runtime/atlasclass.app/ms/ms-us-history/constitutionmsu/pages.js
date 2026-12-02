// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const BR = { target: [ST.branches, 2.4, 0], az: 0, el: 14, dist: 74 };

export const PAGES = [
  {
    kicker: "Bab 4", title: "Perlembagaan", sub: '1781–1790',
    body: `
      <p class="lede">Perlembagaan, yang ditulis pada 1787, masih memerintah Amerika Syarikat. Ia ialah perlembagaan negara bertulis tertua yang masih digunakan hari ini.</p>
      <blockquote>“${M.PREAMBLE}”</blockquote>
      <p>Kata-kata pertamanya, “We the People,” menyatakan dari mana kuasa kerajaan datang. Selebihnya membahagikan kuasa itu: antara tiga cabang, yang saling menyemak dan mengimbangi (dewan-dewan dan anak panah merah), dan antara kerajaan negara dengan negeri-negeri.</p>
      <p>Bab ini bermula dengan rancangan pemerintahan yang wujud sebelumnya, dan sebab ia gagal.</p>`,
    cam: BR, lit: 'checks', look: {}, scene: 'branches',
    fig: "Tiga cabang, dan semakan serta imbangan antaranya",
  },
  {
    kicker: '4.1', title: "Artikel Konfederasi", sub: "kerajaan negara yang lemah, 1781–1789",
    body: `
      <p class="lede">Kerajaan negara yang pertama ditubuhkan oleh <b>Articles of Confederation</b>, yang berkuat kuasa dari ${M.ART.inForce}.</p>
      <p>Rakyat Amerika baru sahaja berperang menentang kerajaan pusat yang kuat, jadi mereka sengaja menjadikan yang baharu itu lemah. Ada satu dewan Kongres, dan setiap negeri mempunyai <b>satu undi</b>, tidak kira saiznya. Tiada presiden untuk melaksanakan undang-undang dan tiada mahkamah negara.</p>
      <p>Rajah itu menunjukkan dua undian. Sesuatu undang-undang utama memerlukan ${M.ART.pass} daripada ${M.ART.states} negeri, jadi beberapa negeri boleh menyekatnya. Mengubah Articles memerlukan kesemua ${M.ART.amend}: apabila Rhode Island berkata tidak kepada cukai negara ke atas import, perubahan itu gagal.</p>
      <table class="data"><tr><th>di bawah Articles, Kongres tidak boleh</th><th>jadi</th></tr>
        ${row("mengutip cukai", "ia hanya boleh meminta wang daripada negeri-negeri, dan mereka sering membayar sedikit")}
        ${row("mengawal perdagangan antara negeri", "negeri-negeri mengenakan cukai ke atas barangan satu sama lain")}
        ${row("memaksa negeri-negeri mematuhi undang-undangnya", "undang-undangnya sering diabaikan")}</table>
      <p>Articles melakukan satu perkara besar dengan baik: <b>Northwest Ordinance</b> (${M.ART.nwo}) menetapkan cara bagi wilayah-wilayah barat menjadi negeri yang sama taraf, dan mengharamkan perhambaan di sana.</p>
      <p>Pada ${M.ART.shays}, petani di Massachusetts, yang berhutang banyak, menutup mahkamah untuk menghalang tanah ladang mereka diambil: <b>Shays’ Rebellion</b>. Kongres tidak mempunyai tentera untuk membantu. Pemimpin seperti George Washington dan James Madison memutuskan bahawa kerajaan negara mesti dikuatkan.</p>`,
    cam: { target: [ST.articles, 1.2, -1.2], az: 0, el: 30, dist: 54 }, lit: 'states', look: {}, scene: 'articles',
    fig: "Tiga belas negeri, satu undi setiap satu",
  },
  {
    kicker: '4.2', title: "Constitutional Convention", sub: "Kompromi Besar, 1787",
    body: `
      <p class="lede">Dari ${M.CONV.opened}, ${M.CONV.delegates} perwakilan bersidang di Philadelphia. Mereka dihantar untuk membaiki Articles. Sebaliknya mereka menulis perlembagaan baharu.</p>
      <p>George Washington mempengerusikannya. James Madison dari Virginia merancang begitu banyak bahagiannya sehingga dia digelar “Bapa Perlembagaan”. Soalan yang paling sukar ialah bagaimana negeri-negeri akan diwakili dalam Kongres:</p>
      <ul class="rules">
        <li><b>Pelan Virginia</b>: dua dewan, kedua-duanya berdasarkan jumlah penduduk. Negeri besar menyukainya.</li>
        <li><b>Pelan New Jersey</b>: satu dewan, satu undi bagi setiap negeri, seperti di bawah Articles. Negeri kecil menyukainya.</li>
        <li><b>Kompromi Besar</b> (atau Kompromi Connecticut): dua dewan. Dalam <b>House of Representatives</b>, jumlah kerusi bergantung pada jumlah penduduk. Dalam <b>Senate</b>, setiap negeri mempunyai dua senator.</li>
      </ul>
      <p>Rajah itu menunjukkan setiap pelan secara bergilir, menggunakan kerusi House yang diberikan oleh Perlembagaan kepada setiap negeri sehingga banci pertama: ${M.HOUSE} dalam House, dan ${M.SENATE} dalam Senate. Virginia mempunyai ${M.STATES[9][2]} wakil; Delaware mempunyai ${M.STATES[7][2]}. Dalam Senate, setiap satu mempunyai 2.</p>
      <p>Pada ${M.CONV.signed}, ${M.CONV.signers} perwakilan menandatangani Perlembagaan.</p>`,
    cam: { target: [ST.congress, 1.8, 0], az: 0, el: 18, dist: 52 }, lit: 'senate', look: {}, scene: 'congress',
    fig: "Kongres di bawah tiga pelan",
  },
  {
    kicker: '4.3', title: "Kompromi mengenai perhambaan", sub: "tiga perlima, perdagangan hamba, dan pelarian",
    body: `
      <p class="lede">Para perwakilan juga berunding tentang perhambaan. Perkataan “perhambaan” tidak muncul dalam Perlembagaan asal, tetapi ia membentuk tiga peraturannya.</p>
      <ul class="rules">
        <li><b>Kompromi Tiga Perlima (Three-Fifths Compromise).</b> Negeri Selatan mahu orang yang dijadikan hamba dikira apabila kerusi dalam House dibahagikan, untuk mendapat lebih banyak kerusi; negeri Utara tidak mahu. Mereka bersetuju mengira ${M.FIFTHS.counted} bagi setiap ${M.FIFTHS.of} orang yang dijadikan hamba. Orang yang dijadikan hamba tidak mempunyai undi, tetapi kiraan itu memberi negeri-negeri hamba lebih kuasa dalam Kongres.</li>
        <li><b>Perdagangan hamba.</b> Kongres tidak boleh mengharamkan pembawaan masuk orang yang dijadikan hamba ke negara itu sebelum ${M.FIFTHS.tradeUntil}. (Ia mengharamkan perdagangan itu secepat mungkin, mulai 1 Januari 1808.)</li>
        <li><b>Pelarian.</b> Orang yang melarikan diri daripada perhambaan ke negeri lain mesti dikembalikan.</li>
      </ul>
      <p>Ramai perwakilan tidak menyukai perhambaan, dan sebahagian berharap ia akan pupus. Tetapi mereka bimbang negeri-negeri Selatan akan enggan menyertai sebuah kesatuan yang mengancamnya. Kompromi-kompromi ini mengekalkan negeri-negeri bersama, dan meninggalkan persoalan perhambaan untuk diperjuangkan oleh rakyat Amerika kemudian.</p>`,
    cam: { target: [ST.congress + 2.5, 1.8, 0.8], az: 0, el: 18, dist: 40 }, lit: 'house', look: {}, scene: 'congress',
    fig: "Kerusi dalam House",
  },
  {
    kicker: '4.4', title: "Pengasingan kuasa", sub: "tiga cabang",
    body: `
      <p class="lede">Perlembagaan membahagikan kuasa kerajaan negara kepada tiga cabang, supaya tiada seorang atau satu kumpulan pun memegang semuanya.</p>
      <table class="data"><tr><th>cabang</th><th>siapa</th><th>tugas</th><th>artikel</th></tr>
        ${row('legislative', "Kongres: House dan Senate", "membuat undang-undang", 'I')}
        ${row('executive', "presiden", "melaksanakan dan menguatkuasakan undang-undang", 'II')}
        ${row('judicial', "Mahkamah Agung dan mahkamah rendah", "memutuskan maksud undang-undang dan menyelesaikan pertikaian", 'III')}</table>
      <p>Idea itu datang daripada penulis Perancis Montesquieu, yang berhujah bahawa kebebasan paling selamat apabila kuasa kerajaan diasingkan. Para penggubal telah melihat apa yang boleh dilakukan oleh seorang pemerintah yang memegang semua kuasa: mereka baru sahaja berperang menentang seorang raja.</p>
      <p>Setiap cabang dipilih dengan cara yang berbeza: wakil rakyat dipilih oleh pengundi setiap dua tahun, senator setiap enam tahun (oleh badan perundangan negeri sehingga 1913), presiden setiap empat tahun melalui Electoral College, dan hakim oleh presiden dengan persetujuan Senate, untuk berkhidmat selagi berkelakuan baik.</p>`,
    cam: BR, lit: 'executive', look: {}, scene: 'branches',
    fig: "Tiga cabang",
  },
  {
    kicker: '4.5', title: "Semak dan imbang", sub: "setiap cabang boleh mengehadkan yang lain",
    body: `
      <p class="lede">Mengasingkan kuasa tidak mencukupi. Para penggubal juga memberi setiap cabang cara untuk <b>menyemak</b>, atau mengehadkan, yang lain, supaya kuasa mereka kekal <b>seimbang</b>.</p>
      <p>Lihat anak panah merah bergerak dari cabang ke cabang:</p>
      <ul class="rules">${M.CHECKS.map(([f, t, x]) => `<li>${x}.</li>`).join('')}</ul>
      <p>Membatalkan veto sengaja dibuat sukar. Hari ini House mempunyai ${M.OVERRIDE.house} ahli dan Senate ${M.OVERRIDE.senate}, jadi membatalkan veto memerlukan ${M.need(M.OVERRIDE.house)} undi dalam House dan ${M.need(M.OVERRIDE.senate)} dalam Senate (jika setiap ahli mengundi).</p>
      <p>Kuasa mahkamah untuk memutuskan sesuatu undang-undang tidak berperlembagaan, iaitu <b>semakan kehakiman</b> (judicial review), tidak tertulis dalam Perlembagaan. Mahkamah Agung menuntutnya dalam <i>Marbury v. Madison</i> pada 1803 (bab 6).</p>`,
    cam: BR, lit: 'checks', look: {}, scene: 'branches',
    fig: "Semak dan imbang",
  },
  {
    kicker: '4.6', title: "Federalisme", sub: "kuasa dikongsi antara negara dengan negeri-negeri",
    body: `
      <p class="lede">Perlembagaan juga membahagikan kuasa antara kerajaan negara dengan kerajaan negeri. Ini dipanggil <b>federalisme</b>.</p>
      <ul class="rules">
        <li><b>Kuasa yang diberikan</b> (delegated powers) milik kerajaan negara: ${M.POWERS.national.join(', ')}.</li>
        <li><b>Kuasa yang dikhaskan</b> (reserved powers) milik negeri-negeri: ${M.POWERS.state.join(', ')}. Pindaan Kesepuluh (Tenth Amendment) menyatakan bahawa kuasa yang tidak diberikan kepada negara dikhaskan untuk negeri-negeri atau rakyat.</li>
        <li><b>Kuasa serentak</b> (concurrent powers) dikongsi oleh kedua-duanya: ${M.POWERS.shared.join(', ')}.</li>
      </ul>
      <p>Apabila undang-undang negeri bercanggah dengan Perlembagaan atau undang-undang negara, undang-undang negara yang menang. Article VI menyebut Perlembagaan dan undang-undang negara sebagai “the supreme Law of the Land.” Ini ialah <b>fasal ketuanan</b> (supremacy clause).</p>`,
    cam: { target: [ST.federal, 0, 0.6], az: 0, el: 64, dist: 50 }, lit: 'shared', look: {}, scene: 'federal',
    fig: "Kuasa negara, kuasa bersama dan kuasa negeri",
  },
  {
    kicker: '4.7', title: "Pengesahan", sub: "Federalist dan Anti-Federalist, 1787–1790",
    body: `
      <p class="lede">Perlembagaan akan berkuat kuasa apabila ${M.NEEDED} daripada 13 negeri meratifikasi (meluluskan) nya, setiap satu dalam konvensyen khas.</p>
      <p>Rakyat Amerika berbahas tentangnya selama berbulan-bulan. <b>Federalist</b> menyokongnya: negara memerlukan kerajaan yang lebih kukuh untuk bertahan. Alexander Hamilton, James Madison dan John Jay menulis ${M.FEDERALIST} esei akhbar yang mempertahankannya, kini dipanggil <i>The Federalist Papers</i>. <b>Anti-Federalist</b>, seperti Patrick Henry, bimbang kerajaan negara yang kuat akan menindas negeri-negeri dan kebebasan rakyat. Yang paling utama, mereka membantah bahawa ia tidak mempunyai <b>rang undang-undang hak</b> (bill of rights).</p>
      <p>Delaware meratifikasi dahulu, pada ${M.RATIFY[0][1]}. New Hampshire yang kesembilan, pada ${M.RATIFY[8][1]}, dan Perlembagaan berkuat kuasa. Tetapi Virginia dan New York, yang besar dan berkuasa, masih membuat keputusan; mereka meratifikasi selepas Federalist berjanji menambah rang undang-undang hak. Rhode Island yang terakhir, pada ${M.RATIFY[12][1]}.</p>
      <p>Lihat negeri-negeri bertukar merah apabila setiap satu meratifikasi.</p>`,
    cam: { target: EP(-76.5, 39), az: 0, el: 60, dist: 68 }, lit: 'ratified', look: {}, scene: 'ratify',
    fig: "Ratifikasi, negeri demi negeri",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  legislative: { text: "Kongres, cabang perundangan (Article I): House dan Senate membuat undang-undang.", facts: () => [["House hari ini", `${M.OVERRIDE.house} members`], ["Senate hari ini", `${M.OVERRIDE.senate} members`]] },
  executive: { text: "Presiden, cabang eksekutif (Article II): melaksanakan undang-undang dan memerintah tentera.", facts: () => [['term', "4 tahun"]] },
  judicial: { text: "Mahkamah Agung, cabang kehakiman (Article III): memutuskan kes tentang maksud undang-undang dan Perlembagaan.", facts: () => [["hakim berkhidmat", "selagi berkelakuan baik"]] },
  checks: { text: "Semakan dan imbangan: setiap cabang boleh mengehadkan dua cabang yang lain.", facts: s => [['now', M.CHECKS[M.checkAt(s.c)][2]]] },
  confed: { text: "Kongres Konfederasi: satu dewan, satu undi bagi setiap negeri.", facts: () => [["undang-undang utama memerlukan", `${M.ART.pass} of ${M.ART.states}`], ["perubahan memerlukan", `${M.ART.amend} of ${M.ART.states}`]] },
  states: { text: "Tiga belas negeri, sama taraf di bawah Articles tidak kira saiznya.", facts: s => { const v = M.vote(s.c); return [["mengundi", v.half ? "satu pindaan" : "satu undang-undang utama"], ['yes', `${v.yes} daripada ${v.need} diperlukan`]]; } },
  chamber: { text: "Tiga belas negeri, dari utara ke selatan, seperti yang disenaraikan oleh Perlembagaan.", facts: s => [["pelan yang ditunjukkan", M.stepOfPlan(s.c).split(':')[0]]] },
  house: { text: "House of Representatives: kerusi mengikut jumlah penduduk.", facts: () => [["House pertama", `${M.HOUSE} seats`], ["Virginia", `${M.STATES[9][2]}`], ["Delaware", `${M.STATES[7][2]}`]] },
  senate: { text: "Senate: dua senator dari setiap negeri.", facts: () => [["Senate pertama", `${M.SENATE} seats`]] },
  national: { text: "Kuasa yang diberikan, dipegang oleh kerajaan negara.", facts: () => M.POWERS.national.slice(0, 3).map(p => ['', p]) },
  statepw: { text: "Kuasa yang dikhaskan, dipegang oleh negeri-negeri.", facts: () => M.POWERS.state.slice(0, 3).map(p => ['', p]) },
  shared: { text: "Kuasa serentak, dipegang oleh kedua-duanya.", facts: () => M.POWERS.shared.map(p => ['', p]) },
  land: { text: "Tiga belas negeri. Setiap satu mengadakan konvensyen untuk mengundi Perlembagaan.", facts: s => [['date', M.monthOf(M.ratYear(s.c))]] },
  ratified: { text: "Negeri yang telah meratifikasi Perlembagaan.", facts: s => [["setakat ini", `${M.ratifiedBy(M.ratYear(s.c))} daripada 13`], ['needed', `${M.NEEDED}`]] },
  notyet: { text: "Negeri yang masih membuat keputusan.", facts: s => [['left', `${13 - M.ratifiedBy(M.ratYear(s.c))}`]] },
};

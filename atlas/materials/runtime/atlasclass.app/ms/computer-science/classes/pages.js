// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every value comes from model.js (each one compiled and run by javac/java).
import * as M from './model.js';
import { ST } from './world.js';

const pre = lines => `<pre class="code">${lines.map(M.esc).join('\n')}</pre>`;
const c = s => `<code>${M.esc(s)}</code>`;
const ind = (lines, n = 2) => lines.map(l => l ? ' '.repeat(n) + l : l);
const P = M.P, last = a => a[a.length - 1];
const lvSteps = M.LV_TRACE.filter(t => t.line === 5);
const testTable = `<table class="data"><tr><th>panggilan</th><th>dijangka</th><th>dipulangkan</th><th></th></tr>${M.TEST_RES.map(t => `<tr><td>${c(`percent(${t.a}, ${t.b})`)}</td><td>${t.e}</td><td>${t.got}</td><td>${t.pass ? 'pass' : 'fail'}</td></tr>`).join('')}</table>`;
const defTable = `<table class="data"><tr><th>medan</th><th>jenis</th><th>nilai lalai</th></tr>${M.LAMP.map(f => `<tr><td>${c(f.n)}</td><td>${c(f.t)}</td><td>${c(f.d)}</td></tr>`).join('')}</table>`;
const bonusSteps = M.SC_TRACE.filter(t => t.line === 5).map(t => t.bonus);

export const PAGES = [
  {
    kicker: "Bab 3", title: "Penciptaan kelas", sub: "cetak biru dan objek yang dihasilkannya",
    body: `
      <p class="lede"><b>Kelas</b> ialah cetak biru: data yang disimpan oleh setiap objek dan perkara yang boleh dilakukannya. Setiap objek yang dibuat daripadanya ialah <b>tika</b> bagi kelas itu, dengan nilainya sendiri.</p>
      <p>Berikut ialah kelas kecil untuk seorang pemain dalam permainan (contoh yang digunakan sepanjang bab). Ia menyimpan dua data, skor dan bilangan nyawa, dan mempunyai satu pembina dan dua kaedah:</p>
      ${pre(M.BLUEPRINT)}
      <p>Rajah ini menjalankan tiga panggilan pembina, satu demi satu:</p>
      ${pre(M.STAMP_CALLS)}
      <p>Setiap ${c('new')} menghasilkan objek yang berasingan, dengan ${c('score')} dan ${c('lives')} sendiri. ${c(M.STAMP[0].v)}, ${c(M.STAMP[1].v)} dan ${c(M.STAMP[2].v)} tidak menyimpan objek itu sendiri: setiap satu menyimpan <b>rujukan</b> kepada satu objek (anak panah). Satu kelas, tiga objek, tiga keadaan yang berbeza.</p>
      <p>Unit 1 dan 2 menggunakan kelas yang ditulis oleh orang lain (${c("Tali")}, ${c("Math")}). Bab ini ialah Unit 3 AP Sains Komputer A, <b>Penciptaan Kelas</b>, 10–18% daripada markah aneka pilihan: mereka bentuk kelas dengan pengabstrakan (3.1) dan memikirkan kesan sesuatu aturcara (3.2); kemudian menulisnya: anatominya (3.3), pembina (3.4), kaedah (3.5–3.6), pemboleh ubah dan kaedah kelas (3.7), skop (3.8) dan ${c('this')} (3.9). Soalan respons bebas 2, Reka Bentuk Kelas, meminta anda menulis keseluruhan kelas seperti ini.</p>
      <p>Kelas Java juga boleh mewarisi antara satu sama lain; mereka bentuk dan menulis pewarisan berada di luar kursus AP, dan bab ini tidak menggunakannya.</p>`,
    cam: { target: [ST.stamp - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'objects', look: {}, scene: 'stamp',
    fig: "Satu kelas, tiga objek",
  },
  {
    kicker: '3.1', title: "Pengabstrakan", sub: "apa yang dilakukan, bukan bagaimana",
    body: `
      <p class="lede"><b>Pengabstrakan</b> mengurangkan kerumitan dengan menumpukan pada idea utama: ia menyembunyikan butiran yang tidak penting bagi soalan yang sedang dibincangkan dan menghimpunkan butiran yang penting.</p>
      <p><b>Pengabstrakan data</b> memisahkan maksud sesuatu data daripada cara ia diwakili. ${c('score')} menamakan satu nombor; kod yang menggunakan ${c("Player")} bekerja dengan “skor” dan tidak pernah dengan cara ia disimpan. Data boleh berupa satu pemboleh ubah atau satu koleksi data, seperti medan sesebuah kelas.</p>
      <p><b>Pengabstrakan prosedur</b> memberi nama kepada satu proses, supaya sesuatu kaedah boleh digunakan dengan hanya mengetahui <i>apa</i> yang dilakukannya, bukan <i>bagaimana</i>. Pemanggil kaedah ini hanya memerlukan tandatangannya dan apa yang dipulangkannya:</p>
      ${pre([M.SUM_SIG, '{', ...ind(M.SUM_LOOP), '}'])}
      <p>${c(M.SUM_CALL)} menetapkan ${c('t')} kepada ${M.SUM_T}. Kemudian pengaturcara menggantikan gelung, yang menambah ${M.SUM_ADDS(M.SUM.n)} nombor satu demi satu, dengan formula yang mengambil tiga operasi yang sama (satu penambahan, satu pendaraban dan satu pembahagian) walau apa pun ${c('n')}:</p>
      ${pre([M.SUM_SIG, '{', ...ind(M.SUM_FORMULA), '}'])}
      <p>${c(`sumTo(${M.SUM.n})`)} masih memulangkan ${M.sumFormula(M.SUM.n)}. Oleh sebab tandatangan dan apa yang dilakukan oleh kaedah itu dikekalkan, bahagian dalamnya boleh diubah (lebih pantas, lebih cekap, kurang storan) <b>tanpa memberitahu pengguna kaedah itu</b>: tiada panggilan di mana-mana yang perlu diubah. Rajah ini menjalankan kedua-dua versi, menukar badan semasa penutup tertutup.</p>`,
    cam: { target: [ST.abstr - 0.4, 0.1, 0], az: -8, el: 6, dist: 28 }, lit: 'blackbox', look: {}, scene: 'abstr',
    fig: "Satu tandatangan, dua badan",
  },
  {
    kicker: '3.1', title: "Mereka bentuk kelas", sub: "atribut dan kelakuan, sebelum kod",
    body: `
      <p class="lede">Sebelum menulis kelas, reka bentuknya: <b>atribut</b> (data) dan <b>kelakuan</b> (kaedah) kelas itu. Reka bentuk boleh ditulis dalam bahasa semula jadi atau dilukis sebagai gambar rajah.</p>
      <p>Dalam bahasa semula jadi: <i>seorang pemain mempunyai skor, bilangan nyawa dan kedudukan pada papan; semua pemain berkongsi satu kiraan berapa orang yang telah dibuat. Seorang pemain boleh melaporkan skornya, mendapat mata, dan bermain satu pusingan: membaling dadu, bergerak dan menyemak kemenangan.</i> Gambar rajah dalam rajah ini menyatakan perkara yang sama, dengan menyenaraikan setiap atribut dan kelakuan.</p>
      <p><b>Atribut</b> ialah pengabstrakan data yang ditakrifkan dalam kelas, di luar mana-mana kaedah atau pembina. <b>Pemboleh ubah tika</b> ialah atribut yang nilainya unik bagi setiap tika (setiap pemain mempunyai ${c('score')} sendiri). <b>Pemboleh ubah kelas</b> ialah atribut yang dikongsi oleh semua tika (${c('count')} yang satu itu, 3.7).</p>
      <p><b>Penguraian kaedah</b> memecahkan kelakuan yang lebih besar kepada kelakuan yang lebih kecil, satu kaedah bagi setiap satu:</p>
      ${pre([...M.PLAYROUND, '', ...M.HELPERS])}
      <p>Setiap bahagian pendek dan bernama, dan boleh digunakan semula: apa-apa lagi yang menggerakkan pemain memanggil ${c('move')} dan bukannya mengulang kodnya. Pengabstrakan prosedur juga boleh mengeluarkan apa yang dikongsi oleh beberapa kelakuan, untuk membuat pengitlakan dan bukannya menduplikasi kod. Penggunaan semula mengurus kerumitan.</p>
      <p><b>Parameter mengitlakkan</b> sesuatu kaedah. ${c('addPoints(int pts)')} menambah sebarang bilangan mata; tanpa parameter anda memerlukan ${c('addTen()')}, ${c('addFifty()')} dan seterusnya. Satu kaedah melayani seluruh julat argumen.</p>`,
    cam: { target: [ST.design + 0.1, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'decomp', look: {}, scene: 'design',
    fig: "Satu reka bentuk, dan satu kelakuan yang diuraikan",
  },
  {
    kicker: '3.2', title: "Kesan reka bentuk aturcara", sub: "kebolehpercayaan, kesan dan undang-undang",
    body: `
      <p class="lede"><b>Kebolehpercayaan sistem</b> ialah keupayaan aturcara melaksanakan tugasnya seperti yang dijangka, di bawah syarat yang dinyatakan, tanpa kegagalan. Pengaturcara menjadikannya sebolehpercaya mungkin dengan mengujinya di bawah pelbagai keadaan.</p>
      <p>Kaedah ini bertujuan memberi sebahagian sebagai peratusan daripada keseluruhan (syarat yang dinyatakan: ${c('whole')} lebih besar daripada 0):</p>
      ${pre([M.PCT_SIG, '{', '  ' + M.PCT_BUG, '}'])}
      ${testTable}
      <p>${M.TEST_RES.findIndex(t => !t.pass)} ujian pertama lulus, dan penguji yang berhenti di situ akan menganggapnya siap. Yang lain gagal: ${c("sebahagian / keseluruhan")} ialah pembahagian integer, yang bernilai 0 apabila sebahagian lebih kecil daripada keseluruhan. ${M.TESTS_FAILED} daripada ${M.TESTS.length} gagal. Dengan mendarab dahulu, ${c(M.PCT_FIX)}, semua ${M.TESTS.length} lulus.</p>
      <p>Aturcara mempunyai kesan terhadap <b>masyarakat, ekonomi dan budaya</b>, yang bermanfaat dan yang memudaratkan. Aturcara yang ditulis untuk memenuhi keperluan atau menyelesaikan masalah boleh mempunyai <b>kesan memudaratkan yang tidak dijangka</b> di luar penggunaan yang dimaksudkan: sebuah aplikasi mencari laluan hipotetikal, yang dibina untuk menjimatkan masa pemandu, menghantar lalu lintas padat melalui jalan kediaman yang sunyi.</p>
      <p><b>Isu undang-undang dan harta intelek</b>: pengaturcara sering menggunakan semula kod yang diterbitkan oleh orang lain sebagai <b>sumber terbuka</b>, bebas digunakan (di bawah syarat lesennya). Kod yang tidak diterbitkan sebagai sumber terbuka dimiliki oleh pemiliknya: menggunakannya memerlukan <b>kebenaran</b> pemilik, dan selalunya pembelian, sebelum kod itu dimasukkan ke dalam aturcara anda.</p>`,
    cam: { target: [ST.impact, -0.2, 0], az: -6, el: 6, dist: 28 }, lit: 'tests', look: {}, scene: 'impact',
    fig: "Diuji di bawah pelbagai keadaan",
  },
  {
    kicker: '3.3', title: "Anatomi sebuah kelas", sub: "public, private dan pengkapsulan",
    body: `
      <p class="lede"><b>Pengkapsulan data</b> menyembunyikan butiran pelaksanaan sesebuah kelas daripada kelas lain. Kata kunci ${c('public')} dan ${c('private')} menetapkan siapa yang boleh mencapai kelas, datanya, pembinanya dan kaedahnya.</p>
      <p>${c('private')} mengehadkan akses kepada kelas yang mengisytiharkannya; ${c('public')} membenarkan akses daripada kelas di luarnya. Dalam kursus ini, <b>kelas sentiasa ${c('public')}</b> dan diisytiharkan dengan kata kunci ${c('class')}, dan <b>pembina sentiasa ${c('public')}</b>.</p>
      <p><b>Pemboleh ubah tika</b> kepunyaan objek: setiap objek mempunyai salinannya sendiri. Untuk mengkapsulkannya, kekalkan akses di dalam kelas: isytiharkannya ${c('private')} melainkan spesifikasi kelas menyatakan sebaliknya.</p>
      <p>Kaedah boleh jadi mana-mana satu. Kaedah ${c('public')} boleh dipanggil dari dalam atau luar kelas; kaedah ${c('private')} (seperti ${c('rollDie')} pada halaman sebelum ini) hanya dari dalamnya.</p>
      <p>Dalam rajah ini, kod dalam kelas lain mencuba kedua-dua cara masuk:</p>
      ${pre(M.ANAT_CALLS)}
      <p>Baris kedua tidak dapat dikompil: <i>${M.ANAT_ERR}</i>. Baris ketiga melalui kaedah public, satu pintu pada dinding, dan ${c('score')} menjadi ${P.s + M.ANAT.add}. Hanya kaedah ${c("Player")} sendiri yang menyentuh medannya, jadi ia boleh menyemak atau mengubah cara medan itu disimpan tanpa merosakkan mana-mana kelas lain.</p>`,
    cam: { target: [ST.anatomy - 0.1, 0.4, 0], az: -10, el: 8, dist: 28 }, lit: 'doors', look: {}, scene: 'anatomy',
    fig: "Medan private, pintu public",
  },
  {
    kicker: '3.4', title: "Pembina", sub: "menetapkan keadaan pertama objek",
    body: `
      <p class="lede"><b>Keadaan</b> sesuatu objek ialah atributnya dan nilainya pada masa tertentu, yang ditakrifkan oleh pemboleh ubah tikanya. Seorang pemain <i>mempunyai</i> skor dan <i>mempunyai</i> nyawa: hubungan <b>has-a</b>.</p>
      <p><b>Pembina</b> menetapkan keadaan awal objek, yang sepatutnya termasuk nilai permulaan bagi setiap pemboleh ubah tika. Ia mempunyai nama kelas dan tiada jenis pulangan:</p>
      ${pre(M.CTOR)}
      <p>Apabila ${c(M.CTOR_CALL)} berjalan, rajah ini menunjukkan setiap langkah:</p>
      <ol><li>${c('new')} memperuntukkan memori untuk objek ${c("Player")} baharu (medannya bermula pada 0).</li>
      <li>Parameter pembina menerima argumen: ${c('s')} ialah ${P.s}, ${c('l')} ialah ${P.l}.</li>
      <li>Badannya menyalinnya ke dalam medan: ${c('score')} menjadi ${P.s}, ${c('lives')} ${P.l}.</li>
      <li>Parameter itu lenyap, dan rujukan kepada objek baharu dipulangkan dan disimpan dalam ${c('p')}.</li></ol>
      <p>Parameter pembina, apabila ada, menyediakan data untuk memulakan pemboleh ubah tika.</p>`,
    cam: { target: [ST.ctor - 0.2, 0.6, 0], az: -8, el: 5, dist: 28 }, lit: 'cobj', look: {}, scene: 'ctor',
    fig: "new Player(40, 3), langkah demi langkah",
  },
  {
    kicker: '3.4', title: "Pembina lalai", sub: "apabila tiada pembina ditulis",
    body: `
      <p class="lede">Jika sesebuah kelas langsung tidak mempunyai pembina, Java menyediakan satu pembina tanpa parameter, iaitu <b>pembina lalai</b>, dan setiap pemboleh ubah tika mendapat <b>nilai lalai</b> bagi jenisnya.</p>
      ${pre([...M.LAMP_CLASS, '', M.LAMP_CALL])}
      ${defTable}
      <p>Nombor bermula pada sifar, boolean ${c('false')}, dan setiap jenis rujukan (${c("Tali")}, atau mana-mana kelas) ${c('null')}: ${c('m.room')} belum merujuk mana-mana objek.</p>
      <p>Java menyediakan pembina lalai hanya apabila kelas tidak mempunyainya. ${c("Player")} mempunyai pembinanya sendiri, jadi ${c(M.NO_DEFAULT.code)} tidak dapat dikompil (<i>${M.NO_DEFAULT.err}</i>).</p>`,
    cam: { target: [ST.defaults - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'lamp', look: {}, scene: 'defaults',
    fig: "Nilai lalai",
  },
  {
    kicker: '3.5', title: "Kaedah yang memulangkan nilai", sub: "void dan bukan void",
    body: `
      <p class="lede">Kaedah <b>void</b> tidak memulangkan nilai: pengepalanya mempunyai ${c('void')} sebelum nama kaedah. Kaedah <b>bukan void</b> memulangkan satu nilai: pengepalanya mempunyai jenis pulangan sebagai ganti ${c('void')}.</p>
      <p>Dalam kaedah bukan void, ungkapan ${c('return')} yang serasi dengan jenis pulangan dinilai dan nilai itu dipulangkan: <b>pulangan mengikut nilai</b>.</p>
      ${pre(M.LEVEL)}
      <p>Kata kunci ${c('return')} menghantar aliran kawalan kembali ke tempat kaedah (atau pembina) dipanggil. ${c('return')} di dalam pernyataan pemilihan atau lelaran menghentikan pernyataan itu dan keluar daripada kaedah serta-merta. Jejaki ${c(M.LEVEL_CALL)}:</p>
      <ul>${lvSteps.map(t => `<li>${c('level')} ialah ${t.level}: ${M.LV.points} &lt; ${t.level * M.LV.step} ialah ${t.test}${t.test ? `, jadi ${c("return level;")} menghantar balik ${t.level}` : ''}.</li>`).join('')}</ul>
      <p>${c('lv')} ialah ${M.LV_RET}. Gelung tidak menyemak syaratnya lagi, dan ${c(`return ${M.LV.top};`)} tidak berjalan pada panggilan ini.</p>
      <p>Kod yang diletakkan secara berjujukan selepas ${c('return')} tidak akan pernah dilaksanakan. Java enggan mengompil pernyataan tepat selepas ${c('return')} dalam blok yang sama (<i>${M.UNREACH.err}</i>):</p>
      ${pre(M.UNREACH.code)}`,
    cam: { target: [ST.ret - 0.2, 0.6, 0], az: -8, el: 5, dist: 28 }, lit: 'lret', look: {}, scene: 'ret',
    fig: "return, keluar daripada gelung",
  },
  {
    kicker: '3.5', title: "Pengakses dan pengubah suai", sub: "membaca medan, mengubah medan",
    body: `
      <p class="lede">Kaedah <b>pengakses</b> membolehkan objek kelas lain memperoleh salinan nilai pemboleh ubah tika atau pemboleh ubah kelas. Ia bukan void.</p>
      <p>Kaedah <b>pengubah suai</b> (mutator) mengubah nilai pemboleh ubah tika atau pemboleh ubah kelas. Ia sering void.</p>
      ${pre(["public int getScore()", '{', "  return score;", '}', '', "public void addPoints(int pts)", '{', "  score += pts;", '}', '', "public void loseLife()", '{', '  lives--;', '}'])}
      <p>Rajah ini menjalankan:</p>
      ${pre(M.AM_CALLS)}
      <p>${c(`addPoints(${M.AM.add})`)} ialah pengubah suai: ${c('score')} berubah daripada ${M.AM_TRACE[0].score} kepada ${M.AM_TRACE[1].score}. ${c('getScore()')} ialah pengakses: ${c('s')} mendapat salinan, ${M.AM_TRACE[2].s}, dan mengubah ${c('s')} kemudian tidak akan menyentuh objek itu. ${c('loseLife()')} ialah pengubah suai: ${c('lives')} berubah daripada ${M.AM_TRACE[2].lives} kepada ${M.AM_TRACE[3].lives}.</p>
      <p>Medan private beserta pengakses dan pengubah suai ialah pengkapsulan yang sedang bekerja: kelas lain hanya boleh membaca dan mengubah pemain dengan cara yang dibenarkan oleh kelas (${c('lives')} hanya boleh berkurang, satu demi satu, melalui ${c('loseLife()')}).</p>`,
    cam: { target: [ST.accmut - 0.2, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'amobj', look: {}, scene: 'accmut',
    fig: "Pengubah suai, pengakses, pengubah suai",
  },
  {
    kicker: '3.5', title: "Parameter primitif", sub: "parameter mendapat salinan",
    body: `
      <p class="lede">Kaedah yang mempunyai parameter menerima nilai melaluinya dan menggunakan nilai itu untuk melaksanakan tugasnya. Apabila argumen ialah nilai primitif, parameter dimulakan dengan <b>salinan</b> nilai itu.</p>
      <p>Andaikan ${c('addPoints')} ditulis dengan cara ini, menetapkan semula parameternya pada hujung:</p>
      ${pre(M.PR_METHOD)}
      ${pre(M.PR_CALLS)}
      <p>Panggilan itu menyalin ${M.PR.bonus} daripada ${c('bonus')} ke dalam ${c('pts')}. ${c("score += pts;")} menjadikan skor ${M.PR_SCORE}. ${c("pts = 0;")} hanya mengubah salinan: <b>perubahan pada parameter tidak memberi kesan kepada argumen</b>. Apabila kaedah memulangkan nilai, ${c('pts')} hilang, dan baris terakhir mencetak ${M.PR_PRINT}.</p>`,
    cam: { target: [ST.prim - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'pframe', look: {}, scene: 'prim',
    fig: "Salinan nilai",
  },
  {
    kicker: '3.6', title: "Menghantar rujukan", sub: "anak panah kedua ke objek yang sama",
    body: `
      <p class="lede">Apabila argumen ialah rujukan objek, parameter dimulakan dengan <b>salinan rujukan itu</b>. Tiada salinan baharu yang bebas bagi objek itu dibuat: parameter dan argumen merujuk objek yang sama.</p>
      <p>Jika objek itu boleh ubah, kaedah boleh menggunakan rujukan itu untuk mengubah keadaannya. Dalam kelas ${c("Coach")}:</p>
      ${pre(M.REF_METHOD)}
      ${pre(["Coach coach = new Coach();", ...M.REF_CALLS])}
      <ul><li>Panggilan itu menyalin rujukan ${c('p')} ke dalam ${c('q')}: dua anak panah, satu objek.</li>
      <li>${c(`q.addPoints(${M.REF.add});`)} mengubah objek itu. ${c('p')} melihatnya: skornya kini ${M.REF_PRINT}.</li>
      <li>${c(`q = new Player(${M.REF.s2}, ${M.REF.l2});`)} hanya menggerakkan anak panah ${c('q')}, ke objek baharu. ${c('p')} tidak disentuh.</li>
      <li>${c(`q.addPoints(${M.REF.add2});`)} mengubah objek baharu (skor ${M.REF_B}), bukan objek ${c('p')}.</li>
      <li>${c('train')} memulangkan nilai, ${c('q')} hilang, dan tiada apa-apa lagi yang merujuk pemain kedua. Aturcara mencetak ${M.REF_PRINT}.</li></ul>
      <p>Mengubah objek melalui parameter dapat dilihat oleh pemanggil; menugaskan semula parameter tidak. Amalan yang baik ialah tidak mengubah objek boleh ubah yang dihantar sebagai parameter melainkan spesifikasi memerlukannya.</p>`,
    cam: { target: [ST.ref - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'rframe', look: {}, scene: 'ref',
    fig: "Dua anak panah, satu objek",
  },
  {
    kicker: '3.6', title: "Memulangkan rujukan", sub: "dan menyalin apa yang masuk",
    body: `
      <p class="lede">Apabila ungkapan pulangan sesuatu kaedah bernilai rujukan objek, <b>rujukan</b> itu yang dipulangkan, bukan rujukan kepada salinan baharu objek itu.</p>
      ${pre(M.TEAM)}
      ${pre(M.RR_CALLS)}
      <p>${c('t.getCaptain()')} memulangkan rujukan yang dipegang oleh ${c('captain')}, jadi ${c('c')} merujuk kapten pasukan itu sendiri. ${c(`c.addPoints(${M.RR.add});`)} mengubah pemain yang satu itu, dan baris terakhir mencetak ${M.RR_PRINT}.</p>
      <p>Kehati-hatian yang sama berlaku untuk apa yang masuk (3.4). Apabila <b>objek boleh ubah ialah parameter pembina</b>, pemboleh ubah tika patut dimulakan dengan <b>salinan</b>nya, supaya ia tidak memegang rujukan kepada objek pemanggil dan kaedah kelas tidak dapat mengubah yang asal. Diberi pengakses ${c('getLives')} dalam ${c("Player")}:</p>
      ${pre(M.TEAM_COPY)}
      <p>Kaedah boleh menggunakan medan dan kaedah private bagi objek parameter hanya apabila parameter itu berjenis sama dengan kelas kaedah itu sendiri. Di dalam ${c("Player")} ini boleh dikompil:</p>
      ${pre(M.BEATS)}
      <p>Di dalam ${c("Team")}, ${c("return captain.score;")} tidak boleh (<i>${M.PEEK.err}</i>): ${c("Team")} mesti memanggil ${c('captain.getScore()')}.</p>`,
    cam: { target: [ST.retref - 0.2, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'captain', look: {}, scene: 'retref',
    fig: "Rujukan yang dipulangkan",
  },
  {
    kicker: '3.7', title: "Pemboleh ubah kelas", sub: "static: satu salinan, dikongsi",
    body: `
      <p class="lede"><b>Pemboleh ubah kelas</b> kepunyaan kelas: semua objek kelas berkongsi <b>satu salinan</b>. Ia diisytiharkan dengan kata kunci ${c('static')} sebelum jenisnya.</p>
      ${pre(M.COUNT_CLASS)}
      <p>Setiap objek mendapat ${c('score')} dan ${c('lives')} sendiri, tetapi hanya ada satu ${c('count')}, yang disimpan bersama kelas. Setiap panggilan pembina menambah 1 kepadanya, jadi selepas tiga panggilan dalam rajah ini nilainya ${M.countAfter(M.STAMP.length)}.</p>
      ${pre(M.STAMP_CALLS)}
      <p>Pemboleh ubah kelas ${c('public')} dicapai dari luar kelas dengan <b>nama kelas</b> dan operator titik, kerana ia kepunyaan kelas, bukan mana-mana objek. Pemboleh ubah yang diisytiharkan ${c('final')} tidak boleh diubah suai:</p>
      ${pre([`public static final int ${M.COUNT_FINAL.name} = ${M.COUNT_FINAL.v};`])}
      <p>Mana-mana kelas boleh membaca ${c(`Player.${M.COUNT_FINAL.name}`)} (ia ${M.COUNT_FINAL.v}); tiada kod yang boleh mengubahnya. ${c('count')} ialah private, jadi kelas lain membacanya melalui kaedah kelas (halaman seterusnya).</p>`,
    cam: { target: [ST.statv - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'countcell', look: {}, scene: 'statv',
    fig: "Satu kiraan untuk setiap Player",
  },
  {
    kicker: '3.7', title: "Kaedah kelas", sub: "kaedah statik, dan apa yang boleh dicapainya",
    body: `
      <p class="lede"><b>Kaedah kelas</b> (diisytiharkan ${c('static')}) juga kepunyaan kelas, dan dipanggil dengan nama kelas: ${c('Player.getCount()')} memulangkan ${M.countAfter(M.STAMP.length)}.</p>
      ${pre(M.STATM)}
      <p>Kaedah kelas <b>boleh</b> mencapai dan mengubah pemboleh ubah kelas, dan memanggil kaedah kelas lain: ${c('getCount')} memulangkan ${c('count')}.</p>
      <p>Kaedah kelas <b>tidak boleh</b> mencapai atau mengubah pemboleh ubah tika, atau memanggil kaedah tika, melainkan ia diberi tika kelas itu melalui parameter. ${c('reset')} tidak dapat dikompil (<i>${M.STATM_ERR}</i>): terdapat tiga ${c('score')}, dan kaedah kelas tidak mempunyai objek sendiri untuk menyatakan milik siapa.</p>
      <p>${c('doubled')} diberi satu: melalui ${c('q')} ia memanggil ${c('getScore()')} pada pemain itu. ${c(`Player.doubled(${M.STAMP[1].v})`)} memulangkan 2 × ${M.STAMP[1].s} = ${M.STATM_DOUBLED}.</p>`,
    cam: { target: [ST.statm - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'smreach', look: {}, scene: 'statm',
    fig: "Apa yang boleh dicapai oleh kaedah kelas",
  },
  {
    kicker: '3.8', title: "Skop", sub: "di mana pemboleh ubah boleh digunakan",
    body: `
      <p class="lede"><b>Pemboleh ubah setempat</b> diisytiharkan dalam pengepala atau badan sesuatu blok kod, dan hanya boleh digunakan dalam blok tempat ia diisytiharkan.</p>
      <p>Pembina dan kaedah ialah blok, jadi <b>parameternya juga pemboleh ubah setempat</b>: hanya boleh digunakan di dalam pembina atau kaedah itu. Pemboleh ubah setempat tidak boleh diisytiharkan ${c('public')} atau ${c('private')}.</p>
      ${pre(M.BONUS)}
      <p>Rajah ini menjalankan ${c(M.SC_CALL)} pada pemain yang skornya ${P.s}:</p>
      <ul><li>${c('level')} (parameter) muncul apabila panggilan bermula, menyimpan ${M.SC.level}.</li>
      <li>${c('bonus')} muncul pada pengisytiharannya, dan hidup sehingga kaedah tamat.</li>
      <li>${c('k')}, yang diisytiharkan dalam pengepala ${c('for')}, wujud hanya dalam gelung. ${c('bonus')} menjadi ${bonusSteps.join(', then ')}; kemudian ${c(`k <= level`)} palsu dan ${c('k')} hilang. ${c(M.K_AFTER.line)} selepas gelung tidak akan dapat dikompil (<i>${M.K_AFTER.err}</i>).</li>
      <li>${c("score += bonus;")} menjadikan skor ${M.SC_SCORE}. Apabila kaedah tamat, ${c('level')} dan ${c('bonus')} lenyap; medan ${c('score')}, sebahagian daripada objek, kekal.</li></ul>`,
    cam: { target: [ST.scope - 0.1, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'sframe', look: {}, scene: 'scope',
    fig: "Pemboleh ubah setempat, ada selagi bloknya berjalan",
  },
  {
    kicker: '3.8', title: "Bayangan nama", sub: "parameter yang bernama sama dengan medan",
    body: `
      <p class="lede">Apabila pemboleh ubah setempat atau parameter mempunyai nama yang sama dengan pemboleh ubah tika, di dalam kaedah atau pembina itu nama tersebut merujuk <b>pemboleh ubah setempat</b>, bukan pemboleh ubah tika.</p>
      <p>Menamakan parameter pembina sama dengan medan kelihatan baik, tetapi:</p>
      ${pre(M.SHADOW)}
      ${pre(M.SH_CALLS)}
      <p>Di dalam pembina, ${c('score')} bermaksud parameter. ${c("score = score;")} menugaskan parameter kepada dirinya sendiri; medan tidak pernah ditetapkan dan kekal pada nilai lalainya. Aturcara mencetak ${M.SH_PRINT[0]}.</p>
      <p>Ia dikompil tanpa sebarang aduan: kesilapan itu hanya kelihatan apabila aturcara dijalankan. Halaman seterusnya membetulkannya.</p>`,
    cam: { target: [ST.shadow + 0.3, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'shframe', look: { fix: 0 }, scene: 'shadow',
    fig: "score = score;",
  },
  {
    kicker: '3.9', title: "Kata kunci this", sub: "rujukan kepada objek semasa",
    body: `
      <p class="lede">Di dalam kaedah tika atau pembina, kata kunci <b>${c('this')}</b> ialah pemboleh ubah khas yang menyimpan rujukan kepada <b>objek semasa</b>: objek yang kaedah atau pembinanya sedang dipanggil.</p>
      ${pre(M.THIS)}
      <p>${c('this.score')} ialah medan objek yang sedang dibina; ${c('score')} yang biasa masih parameter. Kini medan mendapat ${P.s} dan ${P.l}, dan aturcara mencetak ${M.SH_PRINT[1]}. Dalam rajah ini, ${c('this')} ialah anak panah dari dalam panggilan ke objek itu sendiri.</p>
      <p>${c('this')} juga boleh menghantar objek semasa sebagai argumen. ${c("Player")} boleh menyerahkan dirinya kepada jurulatih (halaman 3.6):</p>
      ${pre(M.ASK)}
      <p>${c("p.askCoach(new Coach())")} melatih ${c('p')} sendiri: skornya menjadi ${M.REF_PRINT}.</p>
      <p><b>Kaedah kelas tidak mempunyai ${c('this')}</b>: ia tidak dipanggil pada objek. Menggunakannya dalam kaedah kelas tidak dapat dikompil (<i>${M.STATIC_THIS.err}</i>).</p>`,
    cam: { target: [ST.shadow + 0.3, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'shobj', look: { fix: 1 }, scene: 'shadow',
    fig: "this.score = score;",
  },
];

// breakdowns: one per assembly; facts are live where the figure moves
const stamp = s => M.stampAt(M.U(s, 'stamp'));
export const PLATES = {
  blueprint: { text: "Kelas: cetak biru yang menamakan data yang disimpan oleh setiap Player (score, lives), pembina yang menetapkannya, dan kaedah yang menggunakannya. Ia tidak menyimpan skor sendiri.", facts: () => [['fields', "score, lives"], ['constructor', 'Player(int s, int l)'], ['methods', "getScore, addPoints"]] },
  objects: { text: "Setiap new menghasilkan objek yang berasingan: score dan lives sendiri, ditetapkan oleh pembina daripada argumen.", facts: s => { const k = stamp(s).k; return M.STAMP.map((o, i) => [o.v, i <= k ? `score ${o.s}, lives ${o.l}` : '—']); } },
  refs: { text: "Pemboleh ubah berjenis kelas menyimpan rujukan kepada objek (anak panah), bukan objek itu.", facts: () => M.STAMP.map(o => [o.v, `→ Player yang dibuat oleh new Player(${o.s}, ${o.l})`]) },
  blackbox: { text: "Kaedah, dilihat dari luar: tandatangannya dan apa yang dilakukannya. Badannya boleh berubah tanpa mana-mana pemanggil berubah.", facts: s => { const a = M.abstrAt(M.U(s, 'abstr')); return [['signature', M.SUM_SIG], ["badan kini", a.body ? 'formula' : 'loop'], [`sumTo(${M.SUM.n})`, String(M.SUM_T)]]; } },
  callsite: { text: "Panggilan: satu argumen masuk, satu nilai kembali. Pemanggil tidak pernah melihat bagaimana.", facts: () => [['call', M.SUM_CALL], ['t', String(M.SUM_T)]] },
  diagram: { text: "Reka bentuk: setiap atribut dan setiap kelakuan kelas, sebelum sebarang kod.", facts: () => [['attributes', String(M.DIAGRAM.attrs.length)], ['behaviors', String(M.DIAGRAM.behaviors.length)]] },
  decomp: { text: "Penguraian kaedah: playRound dibina daripada tiga kaedah yang lebih kecil, masing-masing dengan satu tugas.", facts: s => { const k = M.designAt(M.U(s, 'design')).k; return [["playRound memanggil", M.PARTS.join(', ')], ['now', k >= 0 ? M.PARTS[k] : '—']]; } },
  pct: { text: "Kaedah yang diuji. part / whole ialah pembahagian integer: 0 apabila part kurang daripada whole.", facts: () => [['bug', M.PCT_BUG], ['fix', M.PCT_FIX]] },
  tests: { text: "Ujian di bawah pelbagai keadaan. Yang lazim lulus; yang sebahagiannya lebih kecil daripada keseluruhan menemui pepijat.", facts: s => { const t = M.impactAt(M.U(s, 'impact')); const r = M.TEST_RES[Math.max(t.k, 0)]; return [['test', `percent(${r.a}, ${r.b})`], ['expected', String(r.e)], ['returned', String(r.got)], ["gagal dalam semua", `${M.TESTS_FAILED} of ${M.TESTS.length}`]]; } },
  shell: { text: "Medan objek ialah private: hanya kod di dalam kelas Player boleh menggunakannya.", facts: s => [['score', String(M.anatAt(M.U(s, 'anatomy')).done > 0.5 ? P.s + M.ANAT.add : P.s)], ['lives', String(P.l)]] },
  doors: { text: "Kaedah public ialah pintunya: kelas lain mencapai medan hanya melaluinya.", facts: () => [['public', 'getScore(), addPoints(int pts)'], ['private', "score, lives"]] },
  caller: { text: "Kod dalam kelas lain. p.score ditolak semasa kompil; p.addPoints dibenarkan.", facts: () => [["p.score += 10", "tidak dapat dikompil"], [`p.addPoints(${M.ANAT.add})`, `score ${P.s + M.ANAT.add}`]] },
  cobj: { text: "Memori yang diperuntukkan oleh new untuk objek. Medannya bermula pada nilai lalai; badan pembina menetapkannya.", facts: s => { const c = M.ctorAt(M.U(s, 'ctor')); return [['score', String(c.s > 0.98 ? P.s : 0)], ['lives', String(c.l > 0.98 ? P.l : 0)]]; } },
  cframe: { text: "Parameter pembina: pemboleh ubah setempat yang menyimpan argumen, ada hanya semasa ia berjalan.", facts: () => [['s', String(P.s)], ['l', String(P.l)]] },
  cvar: { text: "p menerima rujukan yang dipulangkan oleh panggilan pembina.", facts: s => [['p', M.ctorAt(M.U(s, 'ctor')).ref > 0.5 ? "→ Player baharu" : "belum ditetapkan"]] },
  lamp: { text: "Tiada pembina ditulis, jadi pembina lalai Java membuat objek ini: setiap medan pada nilai lalai jenisnya.", facts: () => M.LAMP.map(f => [`${f.t} ${f.n}`, f.d]) },
  lvar: { text: "m merujuk Lamp baharu.", facts: () => [['m', "→ Lamp"]] },
  lframe: { text: "Parameter dan pemboleh ubah setempat bagi panggilan, melangkah mengikut jejak.", facts: s => { const r = M.retAt(M.U(s, 'ret')), t = r.k >= 0 ? M.LV_TRACE[r.k] : null; return [['points', String(M.LV.points)], ['level', t ? String(t.level) : '—'], ['line', t ? M.LEVEL[t.line].trim() : '—']]; } },
  lret: { text: "return menghantar nilai kembali kepada panggilan dan meninggalkan kaedah, bersama gelung.", facts: () => [['returned', String(M.LV_RET)], ["semakan gelung dibuat", String(M.LV_TRACE.filter(t => t.line === 3).length)]] },
  amobj: { text: "Objek: medannya berubah hanya melalui pengubah suainya.", facts: s => { const a = M.accmutAt(M.U(s, 'accmut')), t = M.amNow(a); return [['score', String(t.score)], ['lives', String(t.lives)]]; } },
  amvars: { text: "p menyimpan rujukan; s menyimpan salinan skor, int tersendiri.", facts: () => [['s', String(M.AM_TRACE[2].s)]] },
  pobj: { text: "score objek mendapat mata.", facts: () => [["score selepas", String(M.PR_SCORE)]] },
  pcaller: { text: "bonus pemanggil: kaedah mendapat salinan nilainya, jadi ia tidak berubah.", facts: () => [['bonus', String(M.PR.bonus)], ['printed', String(M.PR_PRINT)]] },
  pframe: { text: "pts: salinan nilai bonus. Menetapkannya kepada 0 tidak mengubah apa-apa di luar kaedah.", facts: s => { const r = M.primAt(M.U(s, 'prim')); return [['pts', r.k >= 4 ? '0' : r.k >= 2 ? String(M.PR.bonus) : '—']]; } },
  rA: { text: "Player p. Diubah melalui q, jadi p melihat perubahan itu.", facts: () => [['score', `${P.s} → ${M.REF_PRINT}`]] },
  rB: { text: "Player yang dibuat di dalam train. Hanya q yang merujuknya; apabila train memulangkan nilai, tiada apa yang merujuknya.", facts: () => [['score', `${M.REF.s2} → ${M.REF_B}`]] },
  rp: { text: "p: anak panahnya tidak pernah bergerak.", facts: () => [['printed', String(M.REF_PRINT)]] },
  rframe: { text: "q: salinan rujukan p. Menugaskan semula q hanya menggerakkan anak panah q.", facts: s => { const r = M.refAt(M.U(s, 'ref')); return [["q merujuk", r.k >= 3 ? "Player baharu" : r.k >= 1 ? "Player p" : '—']]; } },
  team: { text: "Team: medan captain-nya menyimpan rujukan kepada Player.", facts: () => [['captain', "→ Player"]] },
  captain: { text: "Satu Player, dicapai dengan dua cara: melalui captain t dan melalui c. Perubahan melalui mana-mana satu ialah perubahan kepadanya.", facts: s => { const r = M.retrefAt(M.U(s, 'retref')); return [['score', String(r.k >= 2 ? M.RR_PRINT : M.RR.s)]]; } },
  rvars: { text: "t merujuk pasukan itu; c mendapat rujukan yang dipulangkan oleh getCaptain.", facts: () => [['printed', String(M.RR_PRINT)]] },
  classplate: { text: "Kelas, dengan satu pemboleh ubah kelasnya count.", facts: () => [['declaration', "private static int count = 0;"]] },
  countcell: { text: "count: satu salinan, kepunyaan kelas. Setiap panggilan pembina menambah 1.", facts: s => { const st = M.statvAt(M.U(s, 'statv')); return [["objek dibuat", String(st.k < 0 ? 0 : st.k + (st.p > 0.5 ? 1 : 0))]]; } },
  sobjs: { text: "Setiap objek mempunyai pemboleh ubah tikanya sendiri, dan tiada satu pun mempunyai count sendiri.", facts: () => M.STAMP.map(o => [o.v, `score ${o.s}, lives ${o.l}`]) },
  smclass: { text: "Kelas: pemboleh ubah kelasnya count dan kaedah kelasnya.", facts: () => [['count', String(M.countAfter(M.STAMP.length))]] },
  smobjs: { text: "Tiga objek, tiga skor. Kaedah kelas tidak dapat menyatakan milik siapa tanpa parameter.", facts: () => M.STAMP.map(o => [o.v, `score ${o.s}`]) },
  smreach: { text: "Apa yang boleh dicapai oleh kaedah kelas: pemboleh ubah kelas dan kaedah kelas secara langsung; pemboleh ubah dan kaedah tika hanya melalui parameter.", facts: s => { const k = M.statmAt(M.U(s, 'statm')).k; return [['now', ["getCount: count", "reset: ditolak", `doubled(${M.STAMP[1].v}): ${M.STATM_DOUBLED}`][Math.max(k, 0)]]]; } },
  sobj: { text: "Objek: score ialah medan, jadi ia kekal selepas panggilan tamat.", facts: () => [['score', `${P.s} → ${M.SC_SCORE}`]] },
  sframe: { text: "Pemboleh ubah setempat bagi panggilan. level dan bonus hidup sepanjang kaedah; k hanya di dalam gelung for.", facts: s => { const r = M.scopeAt(M.U(s, 'scope')), t = r.k >= 0 ? M.SC_TRACE[r.k] : null; return [['level', t && t.level !== undefined ? String(t.level) : '—'], ['bonus', t && t.bonus !== undefined ? String(t.bonus) : '—'], ['k', t && t.k !== undefined ? String(t.k) : '—']]; } },
  shobj: { text: "Objek yang sedang dibina: medannya ditetapkan hanya jika pembina menamakannya.", facts: (s, look) => [['printed', `${M.SH_PRINT[0]} dengan score = score; ${M.SH_PRINT[1]} dengan this.score = score;`]] },
  shframe: { text: "Parameter score dan lives membayangi medan; this ialah rujukan kepada objek yang sedang dibina.", facts: () => [['score', String(P.s)], ['lives', String(P.l)]] },
  shvar: { text: "p mendapat rujukan kepada Player baharu.", facts: () => [['p', "→ Player baharu"]] },
};

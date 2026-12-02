// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program, value and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const num = v => v === null || v === undefined ? '' : (v < 0 ? '−' : '') + Math.abs(v);
// a listing on the page: the reference sheet's pseudocode, with chosen lines in red or blue
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const list = xs => xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`;
const T = M.TICKET;
const avgTable = `<table class="data"><tr><th>masukan</th><th>total setelah perulangan</th><th>ditampilkan</th></tr>${M.AVG_SETS.map((s, j) => `<tr><td>${s.map(num).join(', ')}</td><td>${num(M.avgTrace(s).at(-1).total)}</td><td>${num(M.AVG_OUT[j])}</td></tr>`).join('')}</table>`;
const testTable = `<table class="data"><tr><th>age (masukan)</th><th>diharapkan</th><th>aktual</th><th></th></tr>${M.TEST_ROWS.map(r => `<tr><td>${r.age}</td><td>$${r.want}</td><td>$${r.got}</td><td>${r.ok ? 'pass' : "<b>gagal</b>"}</td></tr>`).join('')}</table>`;
// the hand trace of findMax as written: one row per element
const maxRows = M.MAX_TR[0].filter(s => s.line === M.MAX_DEBUG);
const traceTable = `<table class="data"><tr><th>num</th><th>num &gt; max?</th><th>max sesudahnya</th><th>DISPLAY menampilkan</th></tr>${maxRows.map((s, j) => `<tr><td>${num(s.num)}</td><td>${M.MAX_IN[j] > (j ? maxRows[j - 1].max : 0) ? 'true' : 'false'}</td><td>${num(s.max)}</td><td>${num(s.out.at(-1))}</td></tr>`).join('')}</table>`;
const [L0, L1, L2] = M.LANE_TR;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Pengembangan kreatif", sub: "kolaborasi, desain, dan debugging",
    body: `
      <p class="lede">Program tidak ditulis dalam sekali jalan. Ia diselidiki, didesain, dibangun secara kasar, diuji, dan ditinjau ulang, putaran demi putaran, sampai melakukan apa yang dibutuhkan penggunanya.</p>
      <p>Gambar menjalankan satu proses pengembangan yang umum: <b>${list(M.PHASES)}</b>. Bola merah adalah pekerjaan yang sedang ditangani; di setiap stasiun ia dapat mengirim tim kembali ke fase sebelumnya. Setiap putaran membuat program (biru) lebih lengkap: versi ${M.LAPS} setelah ${M.LAPS} putaran.</p>
      <p>Sebuah proses dapat teratur dan disengaja, mengikuti fase menurut rencana, atau bersifat eksploratif, mencoba gagasan dan mempertahankan yang berhasil. Ada banyak proses; keempat fase ini umum pada kebanyakan di antaranya.</p>
      <p>Bab ini adalah Gagasan Besar 1 AP Computer Science Principles, <b>Pengembangan Kreatif</b>: ${M.EXAM.weight} dari ujian pilihan ganda. Bab ini mencakup bekerja sama (1.1), apa yang dilakukan program serta masukan dan keluarannya (1.2), bagaimana program didesain, dibangun, dan didokumentasikan (1.3), dan bagaimana kesalahan ditemukan dan diperbaiki (1.4). Bab ini juga merupakan pekerjaan <b>tugas kinerja Create</b>, halaman terakhir bab ini.</p>`,
    cam: { target: [ST.loop - 2.2, 0.1, 0], az: -6, el: 6, dist: 33 }, lit: 'artifact', look: {}, scene: 'loop',
    fig: "Proses pengembangan, putaran demi putaran",
  },
  {
    kicker: '1.1', title: "Inovasi komputasi", sub: "dan sudut pandang yang memperbaikinya",
    body: `
      <p class="lede"><b>Inovasi komputasi</b> mencakup program sebagai bagian integral dari fungsinya.</p>
      <p>Ia dapat <b>fisik</b>, seperti mobil swakemudi; <b>perangkat lunak komputasi nonfisik</b>, seperti perangkat lunak penyunting gambar; atau <b>konsep komputasi nonfisik</b>, seperti e-commerce.</p>
      <p>Inovasi diperbaiki melalui <b>kolaborasi</b>. Kolaborasi yang efektif menghasilkan inovasi yang mencerminkan keberagaman bakat dan sudut pandang orang-orang yang mendesainnya, dan <b>sudut pandang yang beragam membantu menghindari bias</b>: tim yang semua anggotanya berbagi satu pengalaman cenderung membangun untuk pengalaman itu.</p>
      <p>Gambar adalah tim hipotetis yang mendaftar kasus yang harus ditangani aplikasinya. ${M.PEOPLE[0].name} sendirian memikirkan ${M.ALONE} dari ${M.CASES}. Tiga pengembang bersama-sama memikirkan ${M.TEAM}. Sisanya datang dari <b>meminta pendapat pengguna</b>: ${M.ALL} dari ${M.CASES}.</p>
      <p>Itulah sebabnya konsultasi dan komunikasi dengan pengguna penting. Informasi yang dikumpulkan dari calon pengguna membantu pengembang memahami tujuan program dari berbagai sudut pandang, dan membangun program yang sepenuhnya memasukkannya.</p>`,
    cam: { target: [ST.persp - 0.4, -0.3, 0], az: -8, el: 6, dist: 32 }, lit: 'cases', look: {}, scene: 'persp',
    fig: "Sudut pandang, dijumlahkan",
  },
  {
    kicker: '1.1', title: "Bekerja sama", sub: "pemrograman berpasangan, alat daring, keterampilan antarpribadi",
    body: `
      <p class="lede">Kelompok mengembangkan inovasi dengan model kolaborasi yang umum. Salah satunya adalah <b>pemrograman berpasangan</b>.</p>
      <p>Dua programmer berbagi satu komputer. <b>Driver</b> (merah) mengetik kode; <b>navigator</b> (biru) meninjau setiap baris saat ditulis, menangkap kesalahan, dan berpikir ke depan. Di tengah gambar mereka bertukar: peran mengikuti papan ketik, bukan orangnya. Program yang mereka tulis adalah yang ada di halaman berikutnya.</p>
      <p><b>Alat daring</b> mendukung kolaborasi dengan memungkinkan programmer berbagi gagasan dan dokumen serta memberi umpan balik atasnya, entah mereka bekerja di ruangan yang sama atau tidak.</p>
      <p>Tim yang efektif melatih <b>keterampilan antarpribadi</b>, termasuk tetapi tidak terbatas pada:</p>
      <ul><li><b>komunikasi</b>: mengatakan dengan jelas apa yang kamu lakukan dan mengapa, serta mendengarkan;</li>
      <li><b>membangun konsensus</b>: sampai pada keputusan yang dapat didukung seluruh tim;</li>
      <li><b>penyelesaian konflik</b>: menyelesaikan perbedaan pendapat tentang pekerjaan tanpa merusak tim;</li>
      <li><b>negosiasi</b>: saling menukar apa yang diinginkan anggota yang berbeda untuk mencapai kesepakatan.</li></ul>`,
    cam: { target: [ST.pair, 0.0, 0], az: -10, el: 8, dist: 30 }, lit: 'pair', look: {}, scene: 'pair',
    fig: "Driver dan navigator",
  },
  {
    kicker: '1.2', title: "Program dan segmen kode", sub: "apa yang dilakukan program, dan bagaimana",
    body: `
      <p class="lede"><b>Program</b> adalah kumpulan pernyataan program yang melakukan tugas tertentu ketika dijalankan oleh komputer. Program sering disebut sebagai <b>perangkat lunak</b>.</p>
      ${pre(M.AVG)}
      <p><b>Segmen kode</b> adalah kumpulan pernyataan program yang menjadi bagian dari sebuah program: di sini, perulangan pada baris ${M.AVG_SEG[0] + 1}–${M.AVG_SEG[1] + 1} (biru pada gambar).</p>
      <p>Program dapat dijelaskan secara <b>garis besar</b>, menurut apa yang dilakukannya: “ia menampilkan rata-rata tiga bilangan yang diketik pengguna.” Atau <b>lebih rinci</b>, menurut apa yang dilakukannya dan bagaimana pernyataannya melakukannya: “ia mengatur <code>total</code> menjadi 0; tiga kali, ia membaca sebuah bilangan ke dalam <code>n</code> dan menambahkannya ke <code>total</code>; lalu ia menampilkan <code>total / 3</code>.”</p>
      <p>Program perlu <b>bekerja untuk berbagai masukan</b> dan situasi. Gambar menjalankannya dua kali:</p>
      ${avgTable}
      <p><b>Perilaku</b>-nya adalah bagaimana ia berfungsi selama eksekusi, sering dijelaskan dari bagaimana pengguna berinteraksi dengannya: pengguna mengetik tiga bilangan, dan satu bilangan muncul.</p>
      <p>Setiap inovasi memiliki <b>tujuan</b>: menyelesaikan masalah, atau mengejar minat melalui ekspresi kreatif. Pengembang yang memahami tujuannya lebih mampu mengembangkan programnya.</p>`,
    cam: { target: [ST.prog - 0.6, 0.1, 0], az: -6, el: 5, dist: 33 }, lit: 'segment', look: {}, scene: 'prog',
    fig: "Sebuah program, dijalankan pada dua set masukan",
  },
  {
    kicker: '1.2', title: "Masukan dan keluaran", sub: "data masuk, data keluar, dalam banyak bentuk",
    body: `
      <p class="lede"><b>Masukan program</b> adalah data yang dikirim ke komputer untuk diproses oleh program. <b>Keluaran program</b> adalah data apa pun yang dikirim dari program ke sebuah perangkat.</p>
      <p>Keduanya hadir dalam berbagai bentuk: <b>taktil</b> (sentuhan, getaran), <b>audio</b> (kata yang diucapkan, suara), <b>visual</b> (gambar kamera, layar) atau <b>teks</b>. Gambar mengirim satu masukan dari setiap bentuk secara bergantian ke dalam program, dan satu keluaran dari setiap bentuk keluar darinya.</p>
      <p>Masukan dapat datang dari <b>pengguna</b> atau dari <b>program lain</b>; keluaran teks di kanan bawah pergi ke program lain, yang baginya itu adalah masukan.</p>
      <p>Masukan biasanya memengaruhi keluaran yang dihasilkan program. Dan keluaran biasanya berdasarkan masukan program <b>atau keadaan sebelumnya</b>: nilai yang telah disimpannya. Program ini menyimpan hitungan (biru) masukan yang telah diterimanya, sehingga sentuhan yang sama pada layar dapat menghasilkan keluaran berbeda pada kali kedua.</p>
      <p>Dalam program rata-rata di halaman terakhir, tiga pemanggilan <code>INPUT()</code> adalah masukannya, dan <code>DISPLAY</code> mengirim keluarannya ke layar.</p>`,
    cam: { target: [ST.io, 0, 0], az: -6, el: 5, dist: 36 }, lit: 'data', look: {}, scene: 'io',
    fig: "Masukan masuk, keluaran keluar",
  },
  {
    kicker: '1.2', title: "Peristiwa", sub: "pernyataan dijalankan ketika dipicu",
    body: `
      <p class="lede"><b>Peristiwa</b> (event) terkait dengan sebuah aksi dan memberi data masukan ke program.</p>
      <p>Peristiwa dihasilkan ketika sebuah tombol ditekan, mouse diklik, program dimulai, atau aksi terdefinisi lain yang memengaruhi alur eksekusi terjadi.</p>
      <p>Dalam <b>pemrograman berbasis peristiwa</b>, pernyataan program dijalankan ketika dipicu, bukan melalui alur kendali sekuensial. Tidak ada yang berjalan baris demi baris dari atas: setiap peristiwa menjalankan prosedur yang menanganinya, dan program menunggu peristiwa berikutnya.</p>
      ${pre(M.EV_LINES)}
      <p>Lembar referensi ujian tidak punya sintaks peristiwa, jadi di sini setiap penangan adalah sebuah prosedur dan lingkungan hipotetis memanggilnya ketika peristiwanya terjadi. Pada gambar program dimulai, tombol diklik tiga kali, sebuah tombol keyboard ditekan, dan tombol diklik sekali lagi. Nilai yang ditampilkan adalah ${M.EV_TRACE.at(-1).out.join(', ')}.</p>
      <p><code>count</code> milik seluruh program, sehingga keluaran setiap klik bergantung pada peristiwa sebelumnya.</p>`,
    cam: { target: [ST.events - 0.2, 0.3, 0], az: -6, el: 5, dist: 34 }, lit: 'event', look: {}, scene: 'events',
    fig: "Peristiwa dan penangannya",
  },
  {
    kicker: '1.3', title: "Proses pengembangan", sub: "iteratif dan inkremental",
    body: `
      <p class="lede">Proses pengembangan dapat teratur dan disengaja, atau bersifat eksploratif. Ada banyak; kebanyakan memakai fase <b>menyelidiki dan merefleksi</b>, <b>mendesain</b>, <b>membuat prototipe</b> dan <b>menguji</b>.</p>
      <p>Proses yang <b>iteratif</b> memerlukan penyempurnaan dan revisi berdasarkan umpan balik, pengujian atau refleksi sepanjang proses. Ini mungkin mengharuskan kembali ke fase sebelumnya. Pada baris bawah seluruh program sudah ada sejak putaran pertama, secara kasar; setiap putaran umpan balik (merah) mengirimnya kembali, dan setiap bagian menjadi lebih lengkap.</p>
      <p>Proses yang <b>inkremental</b> memecah masalah menjadi bagian-bagian lebih kecil dan memastikan setiap bagian berfungsi sebelum menambahkannya ke keseluruhan. Pada baris atas satu bagian dibangun dan diuji pada satu waktu, dan bergabung ke keseluruhan hanya ketika pengujiannya lolos.</p>
      <p>Keduanya bukan lawan. Kebanyakan tim melakukan keduanya: mereka membangun bagian demi bagian, dan merevisi setiap bagian, serta keseluruhannya, seiring datangnya umpan balik.</p>`,
    cam: { target: [ST.process - 0.2, 0, 0], az: -6, el: 5, dist: 34 }, lit: 'incremental', look: {}, scene: 'process',
    fig: "Inkremental dan iteratif",
  },
  {
    kicker: '1.3', title: "Investigasi dan desain", sub: "kebutuhan, spesifikasi, storyboard, modul",
    body: `
      <p class="lede">Desain sebuah program dimulai dengan <b>investigasi</b>, untuk menentukan <b>kebutuhan</b>-nya.</p>
      <p>Investigasi mengidentifikasi kendala program, serta kepedulian dan minat orang-orang yang akan memakainya. Ini dapat dilakukan dengan ${list(M.INVESTIGATE.map(s => `<b>${s}</b>`))}.</p>
      <p><b>Kebutuhan program</b> menjelaskan bagaimana program berfungsi, dan dapat mencakup deskripsi interaksi pengguna yang harus disediakannya. <b>Spesifikasi</b> program mendefinisikan kebutuhannya. Untuk aplikasi hipotetis yang memesan ruang belajar perpustakaan: ${M.REQS.map((r, j) => `(${j + 1}) ${r.toLowerCase().replace(/\.$/, '')}`).join('; ')}.</p>
      <p><b>Fase desain</b> menguraikan bagaimana mencapai spesifikasi. Fase ini dapat mencakup:</p>
      <ul>${M.DESIGN.map(d => `<li>${d}</li>`).join('')}</ul>
      <p>Gambar menggambar dua di antaranya: sebuah <b>storyboard</b> antarmuka, satu layar per langkah, dengan ketukan pengguna membawa mereka dari layar ke layar; dan program yang diorganisasi menjadi <b>modul</b>, satu per kebutuhan.</p>`,
    cam: { target: [ST.design - 1.1, 0.4, 0], az: -6, el: 5, dist: 36 }, lit: 'storyboard', look: {}, scene: 'design',
    fig: "Dari investigasi ke desain",
  },
  {
    kicker: '1.3', title: "Dokumentasi", sub: "dan mengakui kode dari orang lain",
    body: `
      <p class="lede"><b>Dokumentasi program</b> adalah deskripsi tertulis tentang fungsi sebuah segmen kode, peristiwa, prosedur atau program, dan tentang bagaimana ia dikembangkan.</p>
      <p><b>Komentar</b> adalah salah satu bentuk dokumentasi yang ditulis ke dalam program untuk dibaca manusia; komentar tidak memengaruhi cara program berjalan. Tidak semua lingkungan pemrograman mendukung komentar, dan lembar referensi ujian tidak memilikinya, jadi pada gambar dokumentasi setiap prosedur diletakkan di sampingnya.</p>
      ${pre(M.DOC_LINES, { b: [M.DOC_ACK[0], M.DOC_ACK[0] + 1, M.DOC_ACK[0] + 2, M.DOC_ACK[0] + 3] })}
      <p><code>average([${M.DOC_EX.join(', ')}])</code> mengembalikan ${M.average(M.DOC_EX)}. Dokumentasi ditulis <b>sepanjang pengembangan</b>: kartu untuk <code>average</code> tumbuh bersama kodenya. Dokumentasi membantu mengembangkan dan memelihara program yang benar, sendirian atau dalam tim, karena pembaca berikutnya (sering kali penulisnya sendiri, nanti) dapat melihat untuk apa setiap bagian.</p>
      <p>Penting untuk <b>mengakui</b> segmen kode apa pun yang dikembangkan secara kolaboratif atau oleh sumber lain. Pengakuan dapat berada dalam dokumentasi program, dan harus mencakup <b>asal atau nama penulis aslinya</b>. Pada gambar, <code>isEven</code> (biru) berasal dari sumber lain, dan kartunya menyatakan itu.</p>`,
    cam: { target: [ST.docs - 0.6, 0.6, 0], az: -6, el: 5, dist: 34 }, lit: 'docs', look: {}, scene: 'docs',
    fig: "Dokumentasi dan sebuah pengakuan",
  },
  {
    kicker: '1.4', title: "Kesalahan sintaks, run-time, dan logika", sub: "kapan masing-masing menampakkan diri",
    body: `
      <p class="lede">Tiga program, masing-masing dimaksudkan untuk menampilkan setiap nilai di <code>[${M.SCORES.join(', ')}]</code>; masing-masing punya satu kesalahan.</p>
      <p><b>Kesalahan sintaks</b> adalah kesalahan dalam program di mana aturan bahasa pemrograman tidak dipatuhi. Pada program pertama, baris ${M.LANES[0].bad + 1} kehilangan tanda kurung penutupnya. Program tidak berjalan sama sekali: tidak ada baris yang dijalankan, dan tidak ada yang ditampilkan.</p>
      <p><b>Kesalahan run-time</b> adalah kesalahan yang terjadi saat program dieksekusi; setiap bahasa pemrograman mendefinisikan kesalahan run-time-nya sendiri. Program kedua menambahkan 1 ke <code>i</code> sebelum menampilkan, sehingga yang tampil ${L1.out.join(' and ')}, lalu meminta <code>scores[${M.SCORES.length + 1}]</code>. Pada lembar referensi, indeks yang kurang dari 1 atau lebih besar dari panjang daftar adalah kesalahan, dan program berhenti.</p>
      <p><b>Kesalahan logika</b> adalah kesalahan dalam algoritma atau program yang membuatnya berperilaku salah atau tidak terduga. Program ketiga mengulang satu kali terlalu sedikit. Tidak ada yang menghentikannya: program berjalan sampai akhir, tetapi hanya menampilkan ${L2.out.length} dari ${M.SCORES.length} nilai. Hanya dengan membandingkan keluarannya dengan keluaran yang diharapkan, kesalahan itu terlihat.</p>
      ${pre(M.LANES[2].lines, { r: [M.LANES[2].bad] })}
      <p>Setelah diperbaiki, baris 3 menjadi <code>REPEAT LENGTH(scores) TIMES</code>.</p>`,
    cam: { target: [ST.errors - 0.3, 0.2, 0], az: -4, el: 4, dist: 40 }, lit: 'runtime', look: {}, scene: 'errors',
    fig: "Tiga jenis kesalahan",
  },
  {
    kicker: '1.4', title: "Kesalahan overflow", sub: "bilangan di luar jangkauan",
    body: `
      <p class="lede"><b>Kesalahan overflow</b> terjadi ketika komputer mencoba menangani bilangan yang berada di luar rentang nilai yang ditentukan.</p>
      <p>Banyak bahasa pemrograman menyimpan bilangan bulat dalam jumlah bit tetap, yang membatasi rentang nilai. Ambil bahasa hipotetis yang menyimpan bilangan cacah dalam ${M.BITS} bit: yang terbesar yang dapat ditampungnya adalah ${M.bits(M.BIG)}, yaitu ${M.BIG}.</p>
      <p>Gambar menghitung naik dari ${M.OV_FROM}. Setiap langkah membalik bit yang berubah. Pada ${M.BIG}, menambah 1 membutuhkan bit kelima (${M.BIG + 1} adalah ${(M.BIG + 1).toString(2)}), dan penyimpanan hanya memiliki ${M.BITS}: sebuah overflow. Apa yang terjadi selanjutnya bergantung pada bahasanya: sebagian berhenti dengan kesalahan, yang lain menyimpan bit yang muat dan melanjutkan dengan nilai yang salah (di sini, 0).</p>
      <p>Bahasa sebenarnya memakai lebih banyak bit, sehingga batasnya jauh lebih besar, tetapi tetap saja itu batas. Bahasa pada lembar referensi ujian berbeda: di sana, ukuran bilangan bulat hanya dibatasi oleh memori komputer.</p>`,
    cam: { target: [ST.overflow - 1.0, 0.2, 0], az: -10, el: 8, dist: 24 }, lit: 'overflow', look: {}, scene: 'overflow',
    fig: "Penyimpanan 4-bit overflow",
  },
  {
    kicker: '1.4', title: "Pengujian", sub: "masukan terdefinisi, keluaran yang diharapkan",
    body: `
      <p class="lede"><b>Pengujian</b> memakai masukan yang telah ditentukan untuk memastikan algoritma atau program menghasilkan keluaran yang diharapkan. Programmer memakai hasilnya untuk merevisinya.</p>
      <p><b>Kebutuhan</b> sebuah bioskop hipotetis: di bawah ${T.child} tahun, atau ${T.senior} tahun ke atas, tiket berharga $${T.low}; semua orang lain membayar $${T.full}. Kebutuhan inilah yang memberi tahu penguji masukan mana yang dicoba dan apa yang diharapkan untuk tiap masukan.</p>
      ${pre(M.PRICE_LINES, { r: [M.PRICE_BAD] })}
      <p>Masukan uji yang baik menunjukkan <b>keluaran harapan yang berbeda-beda</b> dan berada <b>tepat di atau sedikit di luar nilai ekstrem</b> (minimum dan maksimum) data masukan, tempat kesalahan banyak terjadi: di sini ${T.child - 1} dan ${T.child} di kedua sisi satu batas, ${T.senior - 1} dan ${T.senior} di kedua sisi batas lainnya, serta usia terkecil, 0.</p>
      ${testTable}
      <p>Uji pada ${M.FAILS.join(', ')} gagal: kode menulis <code>age ≥ ${T.senior - 1}</code> padahal kebutuhan menghendaki <code>age ≥ ${T.senior}</code>, sebuah kesalahan logika. Uji pada usia yang umum seperti 40 tidak akan pernah menemukannya.</p>`,
    cam: { target: [ST.testing - 0.6, 0.3, 0], az: -5, el: 5, dist: 34 }, lit: 'tests', look: {}, scene: 'testing',
    fig: "Kasus uji untuk price(age)",
  },
  {
    kicker: '1.4', title: "Menemukan dan memperbaiki kesalahan", sub: "menelusuri, memvisualisasikan, debugging, menampilkan",
    body: `
      <p class="lede">Cara-cara efektif untuk menemukan dan memperbaiki kesalahan: <b>kasus uji</b>, <b>penelusuran manual</b>, <b>visualisasi</b>, <b>debugger</b>, dan <b>menambahkan pernyataan keluaran ekstra</b>.</p>
      <p><code>findMax</code> seharusnya mengembalikan bilangan terbesar dalam sebuah daftar. Saat diuji pada <code>[${M.MAX_IN.join(', ')}]</code>, hasilnya ${num(M.MAX_RET[0])}, bukan ${num(M.MAX_WANT)}. Untuk mengetahui sebabnya, programmer menambahkan <code>DISPLAY(max)</code> di dalam perulangan (biru): sebuah pernyataan keluaran ekstra.</p>
      ${pre(M.MAX_LINES, { r: [M.MAX_BAD], b: [M.MAX_DEBUG] })}
      <p><b>Penelusuran manual</b>, satu baris untuk tiap elemen:</p>
      ${traceTable}
      <p><code>max</code> tidak pernah berubah: tidak ada elemen yang lebih besar dari 0. <b>Debugger</b> menunjukkan hal yang sama dengan menghentikan sementara program dan menampilkan variabelnya (sel-sel pada gambar, sebuah <b>visualisasi</b> keadaannya). Kesalahannya ada di baris ${M.MAX_BAD + 1}: <code>max</code> dimulai dari 0, lebih besar daripada setiap elemen daftar yang semuanya negatif.</p>
      <p>Perbaikannya adalah <code>${esc(M.MAX_FIX.trim())}</code>: mulai dari salah satu elemen daftar. Dijalankan lagi, keluaran ekstra menunjukkan ${M.MAX_TR[1].at(-1).out.map(num).join(', ')}, dan hasilnya ${num(M.MAX_RET[1])}. Setelah itu <code>DISPLAY</code> ekstra dihapus.</p>`,
    cam: { target: [ST.debug - 1.4, 0.4, 0], az: -5, el: 5, dist: 35 }, lit: 'maxout', look: {}, scene: 'debug',
    fig: "Debugging findMax",
  },
  {
    kicker: '1.1–1.4', title: "Tugas kinerja Create", sub: "program buatanmu sendiri, dan pertanyaan tentangnya",
    body: `
      <p class="lede"><b>Tugas kinerja Create</b> adalah penerapan bab ini: sebuah program pilihanmu sendiri, dikembangkan dengan proses, dokumentasi, dan pengujian dari 1.1–1.4.</p>
      <p>Kamu mengumpulkan tiga hal di <b>AP Digital Portfolio</b>: <b>kode program</b>, <b>video</b> program yang berjalan, dan <b>Referensi Proyek Personal (PPR)</b>. Kamu mendapat setidaknya ${M.EXAM.ptHours} jam pelajaran di kelas untuk mengerjakannya. Programmu harus memuat elemen tertentu, seperti daftar dan prosedur.</p>
      <p>Pada hari ujian ada <b>jawaban tertulis</b>: ${M.EXAM.wrMin} menit, ${M.EXAM.wrQs} pertanyaan tentang kode di PPR-mu sendiri, yang bisa kamu lihat saat menjawab.</p>
      <ul>${M.WR.map(w => `<li>${w.replace(/^(WR [^:]+):/, '<b>$1</b>:')}</li>`).join('')}</ul>
      <p>Tugas dan jawaban tertulis bersama-sama bernilai ${M.EXAM.ptShare} dari skor AP; ujian pilihan ganda (${M.EXAM.mcq} soal dalam ${M.EXAM.mcqMin} menit) menyumbang ${M.EXAM.mcqShare} sisanya.</p>
      <p>Jadi pertanyaan-pertanyaan bab ini kembali muncul tentang programmu sendiri: apa tujuan dan fungsinya, apa masukan dan keluarannya, apa yang kamu uji dan dengan masukan apa, serta kesalahan apa yang kamu temukan dan perbaiki.</p>`,
    cam: { target: [ST.create - 0.2, 0.2, 0], az: -6, el: 5, dist: 34 }, lit: 'written', look: {}, scene: 'create',
    fig: "Dikumpulkan, lalu dijawab",
  },
];

const lp = s => M.loopAt(M.U(s, 'loop'));
const pg = s => M.progAt(M.U(s, 'prog'));
const ev = s => M.eventsAt(M.U(s, 'events'));
const ov = s => M.overflowAt(M.U(s, 'overflow'));
const dbg = s => M.debugAt(M.U(s, 'debug'));
export const PLATES = {
  phases: { text: `Satu proses pengembangan yang umum: ${list(M.PHASES)}. Fase mana pun dapat mengembalikan pekerjaan ke fase sebelumnya.`, facts: s => [["fase saat ini", lp(s).fade > 0.5 ? '—' : M.PHASES[lp(s).phase]], ['lap', `${lp(s).lap + 1} of ${M.LAPS}`]] },
  work: { text: "Pekerjaan yang sedang dikerjakan, berpindah dari fase ke fase. Umpan balik dari pengujian dan refleksi membuatnya berputar lagi.", facts: s => [['phase', M.PHASES[lp(s).phase]]] },
  artifact: { text: "Program yang makin lengkap setelah tiap putaran: purwarupa kasar lebih dulu, disempurnakan oleh temuan pengujian dan refleksi.", facts: s => [["versi dibuat", `${Math.floor(lp(s).built + 0.001)} of ${M.LAPS}`]] },
  cases: { text: `${M.CASES} kebutuhan dan situasi yang harus ditangani sebuah aplikasi hipotetis (biru setelah ada yang memikirkannya).`, facts: () => [["satu pengembang", `${M.ALONE} of ${M.CASES}`], ["tiga pengembang", `${M.TEAM} of ${M.CASES}`], ["dengan pengguna dimintai masukan", `${M.ALL} of ${M.CASES}`]] },
  team: { text: "Tiga pengembang dengan pengalaman berbeda, dan pengguna yang mereka mintai masukan. Masing-masing menambahkan kasus yang terlewat oleh yang lain: sudut pandang yang beragam membantu menghindari bias.", facts: () => M.PEOPLE.map(p => [p.name, `${p.sees.length} cases`]) },
  desk: { text: "Satu komputer, satu papan ketik, dipakai berdua.", facts: s => [["baris ditulis", `${M.pairAt(M.U(s, 'pair')).lines} of ${M.PAIR_LINES.length}`]] },
  pair: { text: "Pemrograman berpasangan: driver menulis, navigator memeriksa tiap baris dan memikirkan langkah berikutnya. Keduanya bertukar peran secara teratur.", facts: s => [["sedang mengetik", M.pairAt(M.U(s, 'pair')).swap < 0.5 ? 'A' : 'B']] },
  program: { text: "Sebuah program: pernyataan-pernyataan yang melakukan tugas tertentu saat dijalankan. Program ini menampilkan rata-rata tiga bilangan yang diketik pengguna.", facts: () => [['statements', `${M.AVG.length} lines`]] },
  segment: { text: "Sebuah segmen kode: pernyataan-pernyataan yang menjadi bagian dari program. Ini adalah perulangan yang membaca tiga masukan dan menyimpan jumlah berjalan.", facts: () => [['lines', `${M.AVG_SEG[0] + 1}–${M.AVG_SEG[1] + 1}`]] },
  vars: { text: "Variabel saat program berjalan: total, jumlah berjalan, dan n, masukan yang baru dibaca.", facts: s => { const g = pg(s), t = g.k >= 0 ? g.tr[g.k] : null; return [['total', t ? num(t.total) : '—'], ['n', t && t.n !== null ? num(t.n) : '—']]; } },
  avgio: { text: "Masukannya, diketik pengguna dan dibaca oleh INPUT(); keluarannya, ditampilkan di layar.", facts: s => { const g = pg(s); return [['inputs', M.AVG_SETS[g.run].map(num).join(', ')], ['output', num(M.AVG_OUT[g.run])]]; } },
  ioprog: { text: "Sebuah program yang menerima masukan dan mengirim keluaran. Program ini menghitung jumlah masukan yang diterima: keluarannya bergantung pada keadaan tersimpan itu, bukan hanya pada masukan.", facts: s => [['count', `${M.ioAt(M.U(s, 'io')).count}`]] },
  inputs: { text: "Masukan dalam berbagai bentuknya: taktil, audio, visual, dan teks. Masukan dapat datang dari pengguna atau dari program lain.", facts: () => M.INS.map(([f, d]) => [f, d]) },
  outputs: { text: "Keluaran: data yang dikirim dari program ke sebuah perangkat, dalam bentuk yang sama.", facts: () => M.OUTS.map(([f, d]) => [f, d]) },
  data: { text: "Data yang bergerak: masukan ke program untuk diproses, keluaran dari program ke sebuah perangkat.", facts: s => { const k = M.ioAt(M.U(s, 'io')).k; return [['input', `${M.INS[k][0]}: ${M.INS[k][1]}`], ['output', `${M.OUTS[k][0]}: ${M.OUTS[k][1]}`]]; } },
  handlers: { text: "Tiga prosedur, masing-masing dijalankan saat peristiwanya terjadi, bukan berurutan dari atas: pemrograman berbasis peristiwa.", facts: () => Object.entries(M.HANDLERS).map(([e, h]) => [M.EV_NAME[e], M.EV_LINES[h.at].replace('PROCEDURE ', '')]) },
  sources: { text: "Tindakan yang menghasilkan peristiwa: program dimulai, klik mouse, penekanan tombol.", facts: () => [["peristiwa dalam perulangan", `${M.EVENTS.length}`]] },
  event: { text: "Sebuah peristiwa: terkait dengan suatu tindakan, ia memberi masukan ke program dan memicu penanganannya.", facts: s => { const e = ev(s); return [['event', e.k >= 0 ? `${e.k + 1}: ${M.EV_NAME[e.e]}` : '—']]; } },
  evstate: { text: "count, yang dipakai bersama oleh semua penangan, dan nilai yang sudah ditampilkan sejauh ini.", facts: s => { const e = ev(s), c = e.cnt >= 0 ? M.EV_TRACE[e.cnt] : null, t = e.set >= 0 ? M.EV_TRACE[e.set] : null; return [['count', c ? num(c.count) : '—'], ['displayed', t ? t.out.map(num).join(' ') : '—']]; } },
  incremental: { text: "Inkremental: masalah dipecah menjadi bagian-bagian; tiap bagian dibuat berfungsi dan diuji sebelum digabungkan ke keseluruhan.", facts: s => { const p = M.processAt(M.U(s, 'process')); return [['piece', p.k >= 0 ? M.MODULES[p.k] : '—']]; } },
  iterative: { text: "Iteratif: seluruh program disempurnakan dan direvisi pada tiap putaran setelah umpan balik, pengujian, atau refleksi.", facts: s => { const p = M.processAt(M.U(s, 'process')); return [['pass', p.k >= 0 ? `${p.k + 1} dari 4` : '—']]; } },
  feedback: { text: "Umpan balik: temuan dari pengujian, pengguna, dan refleksi, yang mengembalikan pekerjaan ke fase sebelumnya.", facts: () => [] },
  investigate: { text: "Investigasi: mencari kebutuhan, kendala, serta kepedulian dan kepentingan orang-orang yang akan memakai program.", facts: () => M.INVESTIGATE.map((m, j) => [`${j + 1}`, m]) },
  spec: { text: "Spesifikasi: menentukan kebutuhan, yang menjelaskan bagaimana program harus berfungsi dan interaksi apa yang harus disediakannya.", facts: () => M.REQS.map((r, j) => [`R${j + 1}`, r]) },
  storyboard: { text: "Sebuah storyboard: antarmuka pengguna digambar layar demi layar, menurut urutan yang dijumpai pengguna.", facts: () => M.SCREENS.map((n, j) => [`screen ${j + 1}`, n]) },
  modules: { text: "Program yang disusun menjadi modul: komponen fungsional, satu untuk tiap kebutuhan.", facts: () => M.MODS.map((n, j) => [`R${j + 1}`, n]) },
  doccode: { text: "Dua prosedur. Yang pertama ditulis oleh tim; yang kedua (biru) diadaptasi dari sumber lain.", facts: () => [['lines', `${M.DOC_LINES.length}`]] },
  docs: { text: "Dokumentasi: apa yang dilakukan tiap prosedur dan bagaimana prosedur itu dikembangkan, ditulis bersamaan dengan kodenya.", facts: () => M.DOCS.map((d, j) => [j ? 'isEven' : 'average', d.split(': ')[1]]) },
  source: { text: "Kode dari sumber lain. Memakainya boleh; mencantumkan asalnya atau penulis aslinya wajib.", facts: () => [["dicantumkan dalam", "dokumentasi"]] },
  syntax: { text: "Kesalahan sintaks: aturan bahasa dilanggar (tanda kurung yang hilang). Program sama sekali tidak berjalan.", facts: () => [['displays', 'nothing']] },
  runtime: { text: "Kesalahan run-time: terjadi saat program berjalan. Di sini indeks daftar di luar ujung daftar menghentikan program.", facts: () => [["ditampilkan sebelum berhenti", L1.out.join(' ')]] },
  expect: { text: "Yang seharusnya ditampilkan ketiga program: setiap skor, berurutan.", facts: () => [['scores', M.SCORES.join(', ')]] },
  logic: { text: "Kesalahan logika: program berjalan sampai akhir tetapi berperilaku salah. Hanya perbandingan dengan keluaran yang diharapkan yang mengungkapkannya.", facts: () => [['displays', L2.out.join(' ')], ['expected', M.SCORES.join(' ')]] },
  register: { text: `Penyimpanan ${M.BITS} bit memuat bilangan bulat 0 sampai ${M.BIG}. Petak biru adalah angka 1.`, facts: s => { const o = ov(s); return [['value', o.over ? `${M.BIG + 1} (tidak muat)` : `${o.v}`], ['bits', o.over ? (M.BIG + 1).toString(2) : M.bits(o.v)]]; } },
  overflow: { text: `${M.BIG} + 1 = ${M.BIG + 1}, yang membutuhkan ${M.BITS + 1} bit: di luar rentang yang dapat ditampung penyimpanan.`, facts: () => [['largest', `${M.BIG} = ${M.bits(M.BIG)}`], ['next', `${M.BIG + 1} = ${(M.BIG + 1).toString(2)}`]] },
  pricecode: { text: "Prosedur yang diuji. Baris 3 memiliki kesalahan logika pada batas usia lanjut.", facts: () => [['written', M.PRICE_LINES[M.PRICE_BAD].trim()], ["seharusnya", M.PRICE_FIX.trim()]] },
  tests: { text: "Kasus uji: masukan yang ditentukan, masing-masing dengan keluaran yang diharapkan kebutuhan. Biru lulus; merah gagal.", facts: () => [['tests', `${M.TESTS.length}`], ['failing', M.FAILS.join(', ')]] },
  maxcode: { text: "findMax, dengan DISPLAY ekstra (biru) yang ditambahkan untuk mengamati perubahan max. Pada proses kedua, baris 3 sudah diperbaiki.", facts: s => [["baris 3", (dbg(s).run ? M.MAX_FIX : M.MAX_LINES[M.MAX_BAD]).trim()]] },
  numlist: { text: "Masukan uji. Elemen yang sedang diperiksa berwarna merah.", facts: () => [['numList', `[${M.MAX_IN.map(num).join(', ')}]`], ['largest', num(M.MAX_WANT)]] },
  maxvars: { text: "num dan max saat prosedur berjalan: yang ditampilkan debugger saat menghentikan sementara program.", facts: s => { const d = dbg(s), t = d.k >= 0 ? d.tr[d.k] : null; return [['num', t && t.num !== null ? num(t.num) : '—'], ['max', t ? num(t.max) : '—']]; } },
  maxout: { text: "Yang ditampilkan DISPLAY(max) ekstra setelah tiap elemen: kesalahan yang menjadi terlihat.", facts: () => [["seperti tertulis", M.MAX_TR[0].at(-1).out.map(num).join(' ')], ['fixed', M.MAX_TR[1].at(-1).out.map(num).join(' ')]] },
  submit: { text: "Tugas kinerja Create: kode programmu, video program yang berjalan, dan Referensi Proyek Personalmu.", facts: () => [["waktu di kelas", `setidaknya ${M.EXAM.ptHours} jam`]] },
  portfolio: { text: "AP Digital Portfolio, tempat tugas dikumpulkan.", facts: () => [["tugas + jawaban tertulis", `${M.EXAM.ptShare} dari skor`]] },
  written: { text: "Jawaban tertulis di akhir kursus: pertanyaan tentang kode di PPR-mu sendiri, yang kamu lihat saat menjawab.", facts: () => [['time', `${M.EXAM.wrMin} minutes`], ['questions', `${M.EXAM.wrQs}`]] },
};

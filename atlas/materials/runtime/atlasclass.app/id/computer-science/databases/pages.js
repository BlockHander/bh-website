// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, table and query comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const tbl = (cols, rows, pk = []) => `<table class="data"><tr>${cols.map((c, i) => `<th>${pk.includes(i) ? `<u>${c}</u>` : c}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
const S = M.STUDENTS, C = M.COURSES, T = M.TEACHERS, EN = M.ENROL, F = M.FLAT, G = M.AGG.groups, B = M.BANK, VW = M.VIEW;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2);

export const PAGES = [
  {
    kicker: "Bab 10 · IB Computer Science", title: "Basis data", sub: "tabel, kunci, normalisasi, dan SQL",
    body: `
      <p class="lede">Basis data menyimpan setiap fakta satu kali, dalam tabel tempatnya berada, dan menghubungkan tabel-tabel dengan kunci, sehingga program dapat mengajukan pertanyaan yang tepat dan mendapat satu jawaban yang konsisten.</p>
      <p>Gambar ini adalah basis data sekolah kecil yang dipakai sepanjang bab: <b>Students</b>, <b>Courses</b>, <b>Teachers</b>, dan <b>Enrolments</b>, yang mencatat siswa mana mengambil mata pelajaran mana dan nilainya (1–7). Satu pendaftaran pada satu waktu, kuncinya menjangkau tabel lain, dan satu kalimat informasi lengkap dirangkai dari empat baris pendek.</p>
      <p>Bab ini untuk IB Computer Science topik A3: dasar-dasar basis data (A3.1), perancangan basis data (A3.2), dan pemrograman basis data dengan SQL (A3.3). Tiga halaman terakhir, fungsi agregat, view, dan transaksi, hanya untuk HL. Setiap kumpulan data di sini bersifat hipotetis.</p>`,
    cam: { target: [ST.title - 0.45, 0.4, 0], az: -8, el: 6, dist: 37 }, lit: 'tlinks', look: {}, scene: 'title',
    fig: "Sebuah basis data sekolah",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "Mengapa basis data?", sub: "data, informasi, dan satu salinan setiap fakta",
    body: `
      <p class="lede"><b>Data</b> adalah nilai mentah (B12, 6, Ms Rao); <b>informasi</b> adalah data yang diberi makna dalam konteks (“Ms Rao mengajar di ruang B12”). <b>Basis data</b> adalah kumpulan data terkait yang terorganisasi dan persisten, dikelola oleh <b>sistem manajemen basis data</b> (DBMS) yang menyimpannya, menjawab kueri, menegakkan aturan, dan mengendalikan siapa yang boleh membaca atau mengubah apa.</p>
      <p>Sisi kiri gambar adalah <b>berkas datar</b>: satu tabel lebar, satu baris per pendaftaran. Ruangan Ms Rao disalin ke setiap baris untuk mata pelajarannya, sebanyak ${F.copies.length} kali. Pengulangan itu adalah <b>redundansi data</b>. Ketika ia pindah ke ${F.newRoom}, suntingan tergesa-gesa mengubah ${F.edited} salinan dan melewatkan ${F.missed.length}: kini berkas itu menyatakan dua hal berbeda, hilangnya <b>konsistensi data</b> (sebuah <i>anomali pembaruan</i>).</p>
      <p><b>Basis data relasional</b> menyimpan setiap fakta satu kali. Ruangannya berada di satu baris Teachers; mengubahnya cukup satu pembaruan, dan setiap kueri yang membutuhkannya melihat nilai yang baru.</p>
      <p>Manfaatnya: redundansi lebih sedikit, konsistensi dan integritas ditegakkan oleh DBMS, banyak pengguna sekaligus, keamanan melalui hak akses, dan bahasa kueri. Biayanya: upaya perancangan, DBMS yang harus dijalankan dan dipelihara, serta join untuk menyusun kembali apa yang telah dipisahkan.</p>`,
    cam: { target: [ST.flat - 0.7, 0.4, 0], az: -8, el: 6, dist: 34 }, lit: 'flatcopies', look: {}, scene: 'flat',
    fig: "Satu fakta, enam salinan",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "Tabel, rekaman, dan bidang", sub: "dan kunci primer",
    body: `
      <p class="lede">Basis data relasional adalah sekumpulan <b>tabel</b> (relasi). Setiap <b>rekaman</b> (baris, tuple) adalah satu hal, satu siswa; setiap <b>kolom</b> (field, atribut) adalah satu properti dari setiap rekaman, nama setiap siswa.</p>
      ${tbl(S.cols, S.rows, [0])}
      <p><b>Kunci primer</b> (bergaris bawah) adalah kolom, atau kumpulan kolom, yang nilainya mengidentifikasi tepat satu rekaman. Ia harus <b>unik</b> dan <b>tidak pernah null</b> (kosong). Nama adalah kunci yang buruk, karena dua siswa dapat bernama sama; <code>student_id</code> yang dihasilkan adalah kunci yang baik.</p>
      <p>Gambar menyorot sebuah rekaman, lalu sebuah kolom, lalu kuncinya. Terakhir, sebuah baris baru datang dengan <code>student_id</code> ${M.DUP[0]}: kunci itu sudah dimiliki ${M.student(M.DUP[0])[1]}, sehingga DBMS menolak penyisipan tersebut. Inilah <b>integritas entitas</b>.</p>
      <p><b>Kunci kandidat</b> adalah kumpulan kolom apa pun yang dapat berfungsi sebagai kunci primer; <b>kunci sekunder</b> adalah kolom yang dipakai untuk mencari atau mengurutkan dan tidak harus unik (seperti <code>name</code>).</p>`,
    cam: { target: [ST.parts - 1.0, 0.4, 0], az: -8, el: 6, dist: 30 }, lit: 'precord', look: {}, scene: 'parts',
    fig: "Rekaman, bidang, kunci",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "Kunci asing dan kunci komposit", sub: "bagaimana tabel saling menunjuk",
    body: `
      <p class="lede"><b>Kunci asing</b> adalah kolom pada satu tabel yang nilainya harus cocok dengan kunci primer tabel lain. Begitulah basis data relasional menghubungkan baris tanpa menyalinnya.</p>
      <p>Di Enrolments, <code>student_id</code> adalah kunci asing ke Students dan <code>course_id</code> kunci asing ke Courses. Gambar menelusuri ${EN.rows.length} pendaftaran: kunci tiap pendaftaran menjangkau ke satu siswa dan satu mata pelajaran yang disebutnya.</p>
      <p>Tidak satu pun kolom itu unik di Enrolments: siswa 101 muncul dua kali, CS ${EN.rows.filter(r => r[1] === 'CS').length} kali. Namun <i>pasangan</i> (<code>student_id</code>, <code>course_id</code>) unik, sehingga ia menjadi kunci primer. Kunci yang terdiri dari dua kolom atau lebih adalah <b>kunci komposit</b> (disebut juga kunci majemuk atau kunci gabungan).</p>
      <p><b>Integritas referensial</b>: setiap nilai kunci asing harus ada sebagai kunci primer di tabel yang ditujunya. DBMS menolak pendaftaran untuk mata pelajaran yang tidak ada, dan menolak (atau mengalirkan) penghapusan mata pelajaran yang masih disebut oleh pendaftaran.</p>`,
    cam: { target: [ST.keys - 0.5, 0.5, 0], az: -8, el: 6, dist: 35 }, lit: 'klinks', look: {}, scene: 'keys',
    fig: "Kunci yang menunjuk",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "Relasi dan diagram ER", sub: "satu-ke-satu, satu-ke-banyak, banyak-ke-banyak",
    body: `
      <p class="lede"><b>Diagram entitas–relasi</b> (ERD) menggambar setiap entitas (sesuatu yang disimpan basis data, yang menjadi tabel) sebagai kotak, dan setiap relasi sebagai garis yang ujung-ujungnya menunjukkan jumlahnya: satu garis tegak untuk <b>satu</b>, kaki gagak untuk <b>banyak</b>.</p>
      <table class="data"><tr><th>relasi</th><th>tipe</th><th>arti</th></tr>${M.REL.map(([a, b, t, m]) => `<tr><td>${a} – ${b}</td><td>${t}</td><td>${m}</td></tr>`).join('')}</table>
      <p>Siswa dan mata pelajaran berhubungan <b>banyak-ke-banyak</b> (M:N): seorang siswa mengambil banyak mata pelajaran dan sebuah mata pelajaran memiliki banyak siswa. Tabel relasional tidak dapat menampung hal itu secara langsung; satu baris hanya dapat membawa satu nilai kunci asing per kolom. Maka gambar mengganti garis M:N dengan <b>entitas penghubung</b> (tabel asosiatif), Enrolment, yang dihubungkan ke tiap sisi oleh garis satu-ke-banyak. Kuncinya adalah pasangan kunci asing, dan ia adalah tempat alami bagi fakta tentang pasangan itu, seperti nilai.</p>
      <p>ERD termasuk dalam <b>skema konseptual</b> (apa arti data itu). <b>Skema logis</b> mengubahnya menjadi tabel, kolom, kunci, dan tipe; <b>skema fisik</b> adalah cara DBMS menyimpannya pada disk (berkas, indeks).</p>`,
    cam: { target: [ST.erd, 0.2, 0], az: -8, el: 6, dist: 32 }, lit: 'elines', look: {}, scene: 'erd',
    fig: "Menyelesaikan relasi banyak-ke-banyak",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "Tipe data dan integritas", sub: "setiap bidang punya tipe, setiap tabel punya aturan",
    body: `
      <p class="lede">Setiap kolom memiliki <b>tipe data</b>, yang menentukan apa yang dapat dimuatnya serta bagaimana ia disimpan dan dibandingkan. Tipe SQL yang umum: <code>INTEGER</code>, <code>DECIMAL(p, s)</code> atau <code>REAL</code> untuk bilangan, <code>CHAR(n)</code> (panjang tetap) dan <code>VARCHAR(n)</code> (hingga n karakter) untuk teks, <code>DATE</code>/<code>TIME</code>, dan <code>BOOLEAN</code>.</p>
      <p>Tabel didefinisikan, beserta aturannya, dalam <b>bahasa definisi data</b> (DDL):</p>
      ${code(["CREATE TABLE Enrolments (", "  student_id INTEGER REFERENCES Students(student_id),", "  course_id  CHAR(2) REFERENCES Courses(course_id),", "  grade      INTEGER NOT NULL CHECK (grade BETWEEN 1 AND 7),", "  PRIMARY KEY (student_id, course_id)", ');'])}
      <p>Gambar mencoba ${M.TRIES.length} penyisipan. (${M.TRIES[0].row.join(', ')}) lolos semua aturan. (${M.TRIES[1].row.join(', ')}) gagal pada <code>CHECK</code> (aturan <b>validasi</b>); (${M.TRIES[2].row.join(', ')}) menyebut mata pelajaran yang tidak ada (integritas referensial); (${M.TRIES[3].row.join(', ')}) memasukkan teks ke kolom <code>INTEGER</code>.</p>
      <p><b>Integritas data</b> berarti data akurat dan konsisten. Batasan melindunginya: tipe, <code>NOT NULL</code>, <code>UNIQUE</code>, <code>CHECK</code>, kunci primer (integritas entitas), dan kunci asing (integritas referensial). Validasi memeriksa bahwa data masuk akal, bukan bahwa data itu benar: nilai 5 yang dimasukkan untuk siswa yang memperoleh 6 lolos semua aturan.</p>`,
    cam: { target: [ST.types + 0.6, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'tnew', look: {}, scene: 'types',
    fig: "Penyisipan diperiksa oleh aturan",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "Bentuk normal pertama", sub: "satu nilai per sel",
    body: `
      <p class="lede"><b>Normalisasi</b> mengatur tabel untuk menghilangkan redundansi, satu langkah (bentuk normal) pada satu waktu. Setiap langkah memperbaiki satu jenis ketergantungan.</p>
      <p>Pada bentuk tak ternormalisasi, mata pelajaran seorang siswa berada dalam satu sel sebagai daftar: milik Ana adalah “${M.UNF[0].cs.join(', ')}”. Itu adalah <b>kelompok berulang</b>. Kamu tidak dapat dengan mudah mencarinya, menghitungnya, atau melekatkan nilai pada tiap mata pelajaran.</p>
      <p>Tabel berada dalam <b>bentuk normal pertama</b> (1NF) ketika setiap kolom berisi satu nilai atomik, tidak ada kelompok berulang, dan setiap rekaman unik (memiliki kunci primer). Gambar mengurai tiap daftar menjadi satu baris per mata pelajaran: ${M.UNF.length} baris menjadi ${M.NF1.rows.length}. Tidak ada satu kolom pun yang unik sekarang, sehingga kuncinya adalah komposit (<code>student_id</code>, <code>course_id</code>).</p>
      <p>Tabel 1NF yang dipakai pada dua halaman berikutnya, dengan guru dan ruangan tiap mata pelajaran:</p>
      ${tbl(M.NF1.cols, M.NF1.rows.slice(0, 4).concat([['…', '…', '…', '…', '…', '…']]), [0, 2])}
      <p>Tabel ini memiliki ${M.NF1.rows.length} baris × ${M.NF1.cols.length} kolom = ${M.NF1.cells} sel, dan masih banyak pengulangan: nama Ana ${M.nameCopies.nf1} kali, ruangan guru T1 ${M.roomCopies.nf1} kali.</p>`,
    cam: { target: [ST.nf1 + 0.6, 0.6, 0], az: -8, el: 6, dist: 30 }, lit: 'unf', look: {}, scene: 'nf1',
    fig: "Sebuah daftar yang dibentangkan menjadi baris",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "Bentuk normal kedua", sub: "setiap bidang bergantung pada seluruh kunci",
    body: `
      <p class="lede">Tabel berada dalam <b>bentuk normal kedua</b> (2NF) ketika berada dalam 1NF dan setiap kolom non-kunci bergantung pada <b>seluruh</b> kunci primer, bukan hanya sebagian. Hanya kunci komposit yang dapat memiliki bagian, sehingga tabel 1NF dengan kunci satu kolom sudah berada dalam 2NF.</p>
      <p>Pada tabel 1NF, kuncinya adalah (<code>student_id</code>, <code>course_id</code>). Periksa tiap kolom non-kunci:</p>
      <table class="data"><tr><th>kolom</th><th>bergantung pada</th><th>jadi</th></tr>
        <tr><td>name</td><td>student_id saja</td><td>parsial: pindah ke Students</td></tr>
        <tr><td>teacher_id, room</td><td>course_id saja</td><td>parsial: pindah ke Courses</td></tr>
        <tr><td>grade</td><td>keduanya</td><td>tetap di Enrolments</td></tr></table>
      <p>Gambar mengirim setiap sel ke tabel barunya, dan salinan-salinannya menyatu: Students memiliki ${M.NF2.students.length} baris, Courses ${M.NF2.courses.length}, Enrolments tetap ${M.NF2.enrol.length}. Nama Ana disimpan ${M.nameCopies.nf2} kali, bukan ${M.nameCopies.nf1}; ruangan T1 ${M.roomCopies.nf2} kali, bukan ${M.roomCopies.nf1}.</p>
      <p>Pemisahan seperti ini bersifat <b>tanpa kehilangan</b> (lossless): menggabungkan ketiga tabel pada kuncinya mengembalikan setiap baris dari tabel asal.</p>`,
    cam: { target: [ST.nf2, 0.6, 0], az: -8, el: 6, dist: 34 }, lit: 'nf2', look: {}, scene: 'nf2',
    fig: "Ketergantungan parsial dihilangkan",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "Bentuk normal ketiga", sub: "tidak ada kolom yang bergantung pada kolom non-kunci lain",
    body: `
      <p class="lede">Tabel berada dalam <b>bentuk normal ketiga</b> (3NF) ketika berada dalam 2NF dan tidak memiliki <b>ketergantungan transitif</b>: tidak ada kolom non-kunci yang bergantung pada kolom non-kunci lain. Secara informal, setiap kolom non-kunci bergantung pada “kunci, seluruh kunci, dan tidak ada selain kunci.”</p>
      <p>Courses setelah 2NF masih memilikinya satu: <code>course_id</code> → <code>teacher_id</code> → <code>room</code>. Sebuah ruangan milik guru, bukan milik mata pelajaran, sehingga ruangan T1 disimpan sekali untuk tiap mata pelajaran yang ia ajar (${M.roomCopies.nf2} kali). Gambar memindahkan <code>room</code> ke tabel Teachers baru dengan kunci <code>teacher_id</code>, yang tetap berada di Courses sebagai kunci asing. Ruangan T1 kini disimpan ${M.roomCopies.nf3} kali.</p>
      <p>Hasilnya, dalam 3NF:</p>
      ${tbl(['student_id', 'name'], M.NF2.students.slice(0, 2).concat([['…', '…']]), [0])}
      ${tbl(['course_id', 'teacher_id'], M.NF3.courses, [0])}
      ${tbl(['teacher_id', 'room'], M.NF3.teachers, [0])}
      <p>ditambah Enrolments (<u>student_id</u>, <u>course_id</u>, grade). <b>Denormalisasi</b> dengan sengaja mundur satu langkah, menyimpan salinan untuk menghindari join yang mahal pada sistem yang banyak dibaca (laporan atau gudang data), dengan harga menjaga salinan-salinan itu tetap konsisten.</p>`,
    cam: { target: [ST.nf3, 0.9, 0], az: -8, el: 6, dist: 27 }, lit: 'nf3', look: {}, scene: 'nf3',
    fig: "Ketergantungan transitif dihilangkan",
  },
  {
    kicker: "A3.3 · IB Computer Science", title: "SELECT, WHERE, ORDER BY", sub: "mengajukan pertanyaan kepada tabel",
    body: `
      <p class="lede"><b>SQL</b> (Structured Query Language) memiliki bagian <b>DDL</b>, yang mendefinisikan struktur (<code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>), dan bagian <b>DML</b>, yang mengkueri dan mengubah data (<code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>).</p>
      ${code(M.SELECT)}
      <p><code>FROM</code> menyebut tabel; <code>WHERE</code> hanya mempertahankan baris yang kondisinya benar; <code>SELECT</code> mendaftar kolom yang dikembalikan; <code>ORDER BY … DESC</code> mengurutkannya, tertinggi lebih dulu (<code>ASC</code>, bawaannya, terendah lebih dulu). Gambar menguji semua ${EN.rows.length} baris; ${M.SELECT.out.length} lolos dan keluar dalam keadaan terurut:</p>
      ${tbl(['student_id', 'grade'], M.SELECT.out)}
      <p>Kondisi digabungkan dengan <code>AND</code>, <code>OR</code>, <code>NOT</code>, dan dibandingkan dengan <code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>BETWEEN</code>, <code>IN (…)</code>, dan <code>LIKE</code> (dengan <code>%</code> untuk rangkaian karakter apa pun: <code>name LIKE 'C%'</code>). <code>SELECT *</code> mengembalikan setiap kolom; <code>SELECT DISTINCT</code> membuang baris ganda.</p>
      <p>Dari Python, dengan modul standar <code>sqlite3</code> (placeholder <code>?</code> menjaga nilai tetap di luar teks SQL, yang mencegah injeksi SQL):</p>
      ${code(M.PY)}
      <p>Di Java, kueri yang sama dijalankan melalui JDBC, dengan <code>PreparedStatement</code> dan <code>setString(1, "CS")</code>-nya, dan baris dibaca dari <code>ResultSet</code>.</p>`,
    cam: { target: [ST.select - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'sresult', look: {}, scene: 'select',
    fig: "Baris-baris melalui sebuah kueri",
  },
  {
    kicker: "A3.3 · IB Computer Science", title: "Menggabungkan tabel", sub: "mencocokkan kunci asing dengan kunci primernya",
    body: `
      <p class="lede">Data yang ternormalisasi terbagi ke beberapa tabel; <b>join</b> menyatukannya kembali untuk satu kueri dengan mencocokkan baris yang kuncinya sama.</p>
      ${code(M.JOIN)}
      <p>Untuk setiap pendaftaran di CS, DBMS mencari siswa yang <code>student_id</code>-nya sama dengan milik pendaftaran itu, dan membangun satu baris hasil dari kolom keduanya. Gambar menggambar setiap kecocokan:</p>
      ${tbl(['name', 'grade'], M.JOIN.out)}
      <p>Kolom ditulis <code>Table.field</code> ketika kedua tabel memiliki kolom dengan nama itu. Ini adalah <b>inner join</b>: baris tanpa kecocokan di sisi lain (siswa tanpa pendaftaran CS) tidak disertakan.</p>
      <p>Hasil yang sama dapat ditulis dengan kedua tabel di <code>FROM</code> dan pencocokan di <code>WHERE</code>: <code>FROM Students, Enrolments WHERE Students.student_id = Enrolments.student_id AND …</code>. Melupakan kondisi pencocokan akan memasangkan setiap baris dengan setiap baris: ${S.rows.length} × ${EN.rows.length} = ${S.rows.length * EN.rows.length} baris, hampir semuanya tidak bermakna.</p>`,
    cam: { target: [ST.join - 1.4, 1.2, 0], az: -6, el: 4, dist: 35 }, lit: 'jresult', look: {}, scene: 'join',
    fig: "Sebuah join, kecocokan demi kecocokan",
  },
  {
    kicker: "A3.3 · IB Computer Science", title: "INSERT, UPDATE, DELETE", sub: "mengubah data",
    body: `
      <p class="lede">Tiga pernyataan DML mengubah isi tabel. Gambar menjalankannya bergantian pada Students:</p>
      ${code(M.DML)}
      <p><code>INSERT INTO … VALUES (…)</code> menambah baris (${S.rows.length} baris menjadi ${M.DML.rowsAfter[0]}); nilainya harus memenuhi setiap batasan. <code>UPDATE … SET … WHERE</code> mengubah kolom pada setiap baris yang cocok dengan <code>WHERE</code>: di sini, satu. <code>DELETE FROM … WHERE</code> menghapus setiap baris yang cocok (kembali ke ${M.DML.rowsAfter[2]}).</p>
      <p><code>WHERE</code> adalah bagian yang berbahaya. <code>UPDATE Students SET year = 12;</code> tanpa <code>WHERE</code> mengubah seluruh ${S.rows.length + 1} baris, dan <code>DELETE FROM Students;</code> mengosongkan tabel. Mencocokkan pada kunci primer mengubah tepat satu baris.</p>
      <p>Menghapus siswa yang masih memiliki pendaftaran akan membuat kunci asing menunjuk ke ketiadaan; integritas referensial membuat DBMS menolaknya, atau, jika kuncinya dideklarasikan <code>ON DELETE CASCADE</code>, ikut menghapus pendaftarannya.</p>`,
    cam: { target: [ST.dml - 1.0, 1.0, 0], az: -6, el: 4, dist: 33 }, lit: 'dnew', look: {}, scene: 'dml',
    fig: "Baris ditambah, diubah, dihapus",
  },
  {
    kicker: "A3.3 · IB Computer Science HL", title: "Fungsi agregat", sub: "COUNT, SUM, AVG, GROUP BY, HAVING",
    body: `
      <p class="lede"><b>Fungsi agregat</b> mereduksi banyak baris menjadi satu nilai: <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MAX</code>, <code>MIN</code>. Pada seluruh Enrolments, <code>COUNT(*)</code> adalah ${M.AGG.all.count}, <code>SUM(grade)</code> adalah ${M.AGG.all.sum}, dan <code>AVG(grade)</code> adalah ${f2(M.AGG.all.avg)}.</p>
      ${code(M.AGG)}
      <p><code>GROUP BY course_id</code> memilah baris menjadi satu kelompok per mata pelajaran; setiap agregat lalu dihitung per kelompok, menghasilkan satu baris ringkasan masing-masing. <code>HAVING</code> menyaring <i>kelompok</i>, setelah agregasi, seperti <code>WHERE</code> menyaring <i>baris</i> sebelum agregasi.</p>
      <table class="data"><tr><th>course_id</th><th>nilai</th><th>COUNT(*)</th><th>SUM</th><th>AVG(grade)</th><th>HAVING COUNT(*) ≥ ${M.AGG.min}</th></tr>
        ${G.map(g => `<tr><td>${g.c}</td><td>${g.grades.join(', ')}</td><td>${g.count}</td><td>${g.sum}</td><td>${f2(g.avg)}</td><td>${g.keep ? 'kept' : 'dropped'}</td></tr>`).join('')}</table>
      <p>Jadi kueri mengembalikan ${M.AGG.out.length} baris. Kondisi pada agregat (<code>COUNT(*) &gt;= 3</code>) tidak dapat ditaruh di <code>WHERE</code>, karena kelompok belum ada ketika <code>WHERE</code> dijalankan.</p>`,
    cam: { target: [ST.agg - 0.4, 1.0, 0], az: -6, el: 4, dist: 35 }, lit: 'agroups', look: {}, scene: 'agg',
    fig: "Baris dikelompokkan dan diringkas",
  },
  {
    kicker: "A3.3 · IB Computer Science HL", title: 'Views', sub: "kueri tersimpan yang tampak seperti tabel",
    body: `
      <p class="lede"><b>View</b> adalah kueri tersimpan yang bernama. Ia dibaca seperti tabel, tetapi tidak menyimpan baris sendiri: setiap kali dipakai, DBMS menjalankan kuerinya terhadap tabel dasar.</p>
      ${code(M.VIEW)}
      <p>Setelah ini, <code>SELECT * FROM CSGrades ORDER BY grade DESC;</code> bekerja seperti kueri pada tabel. Pada gambar, nilai Fay diubah di tabel dasar, ${VW.from} menjadi ${VW.to}; view, karena ia adalah kueri, menampilkan ${VW.to} saat dibaca berikutnya. Tidak ada yang perlu disalin atau disinkronkan.</p>
      <p>View dipakai untuk:</p>
      <ul><li><b>menyederhanakan</b> join rumit yang dibutuhkan banyak pengguna menjadi satu nama;</li>
        <li><b>mengamankan</b> data: pengguna dapat diberi akses ke view dan bukan ke tabel, sehingga mereka melihat ${VW.cols} kolom terpilih dan hanya baris CS, tidak pernah ${VW.hidden} kolom lainnya;</li>
        <li><b>menjaga program tetap berjalan</b> ketika tabel di bawahnya distrukturkan ulang.</li></ul>
      <p><b>View terwujud</b> (materialized view) memang menyimpan hasilnya, demi kecepatan, dan harus disegarkan ketika data dasar berubah.</p>`,
    cam: { target: [ST.view - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'vview', look: {}, scene: 'view',
    fig: "Sebuah view mengikuti tabel dasarnya",
  },
  {
    kicker: "A3.3 · IB Computer Science HL", title: "Transaksi dan ACID", sub: "seluruhnya, atau tidak sama sekali",
    body: `
      <p class="lede">Sebuah <b>transaksi</b> adalah sekelompok operasi yang diperlakukan DBMS sebagai satu kesatuan. Memindahkan ${B.x} dari akun A ke akun B berarti dua pembaruan; jika baru separuh jalan, uangnya lenyap.</p>
      ${code(M.TXN)}
      <p>Pada putaran pertama gambar, sistem mengalami crash setelah pendebitan. DBMS melakukan <b>rollback</b>: A kembali ke ${B.a}, seolah tidak terjadi apa-apa. Pada putaran kedua, kedua pembaruan selesai dan <code>COMMIT</code> membuatnya permanen: A ${B.a - B.x}, B ${B.b + B.x}. Totalnya ${B.total} sebelum dan sesudah; hanya di dalam transaksi yang belum selesai totalnya ${B.total - B.x}.</p>
      <p>Transaksi menjamin empat sifat, yaitu <b>ACID</b>:</p>
      <table class="data"><tr><th>sifat</th><th>artinya</th></tr>
        <tr><td>Atomicity (atomisitas)</td><td>seluruh transaksi terjadi, atau tidak sama sekali (rollback membatalkan transaksi yang baru sebagian)</td></tr>
        <tr><td>Consistency (konsistensi)</td><td>transaksi membawa basis data dari satu keadaan valid ke keadaan valid lainnya; semua batasan terpenuhi sesudahnya</td></tr>
        <tr><td>Isolation (isolasi)</td><td>transaksi yang berjalan bersamaan tidak melihat perubahan yang belum selesai dari satu sama lain; hasilnya seolah-olah transaksi dijalankan satu per satu</td></tr>
        <tr><td>Durability (durabilitas)</td><td>setelah di-commit, perubahan bertahan dari crash atau listrik padam (perubahan ditulis dulu ke log di disk)</td></tr></table>
      <p>Isolasi ditegakkan dengan <b>kunci (lock)</b>: dua petugas yang memesan kursi terakhir pada saat yang sama tidak boleh sama-sama berhasil. Tanpa isolasi, pembaruan satu transaksi dapat menimpa pembaruan transaksi lain (lost update).</p>`,
    cam: { target: [ST.acid - 1.6, 1.4, 0], az: -6, el: 4, dist: 31 }, lit: 'achunk', look: {}, scene: 'acid',
    fig: "Sebuah transfer, di-rollback, lalu di-commit",
  },
];

const enrolOf = s => EN.rows[M.keysAt(M.U(s, 'title')).i];
export const PLATES = {
  tstudents: { text: "Satu baris untuk setiap siswa. student_id adalah kunci primer: tidak ada dua siswa yang memilikinya sama.", facts: () => [['rows', S.rows.length], ['fields', S.cols.join(', ')]] },
  tenrol: { text: "Satu baris untuk setiap siswa pada setiap mata pelajaran. Tabel ini memuat dua kunci asing dan nilai, satu-satunya fakta yang menjadi milik pasangan tersebut.", facts: s => { const e = enrolOf(s); return [['rows', EN.rows.length], ["baris ini", `(${e[0]}, ${e[1]}, ${e[2]})`]]; } },
  tcourses: { text: "Satu baris untuk setiap mata pelajaran; teacher_id adalah kunci asing ke Teachers.", facts: () => [['rows', C.rows.length]] },
  tteachers: { text: "Satu baris untuk setiap guru. Setiap ruang kelas disimpan di sini dan tidak di tempat lain.", facts: () => [['rows', T.rows.length]] },
  tlinks: { text: "Kunci asing memuat nilai kunci primer tabel lain. Dengan mengikuti kunci-kunci itu, gambaran lengkap dapat disusun kembali dari baris-baris yang pendek.", facts: s => { const e = enrolOf(s), c = M.course(e[1]); return [['student', M.student(e[0])[1]], ['course', c[1]], ['teacher', M.teacher(c[2])[1]]]; } },
  flatfile: { text: "Flat file: satu tabel memuat segalanya, sehingga fakta tentang guru terulang di setiap baris yang menyebutnya.", facts: () => [['rows', F.rows.length], ["salinan satu ruangan", F.copies.length]] },
  flatcopies: { text: `Setiap baris untuk mata pelajaran yang diajar ${F.t} mengulang ruang kelasnya. Jika diubah, setiap salinan harus ikut diubah.`, facts: s => { const a = M.flatAt(M.U(s, 'flat')); return [['copies', F.copies.length], ['updated', Math.min(F.edited, Math.floor(a.done + 1e-9))], ['missed', a.clash > 0.5 ? F.missed.length : 0]]; } },
  flatrel: { text: "Dalam rancangan relasional, ruang kelas disimpan sekali saja, di Teachers. Satu pembaruan, tidak ada yang tersisa tidak konsisten.", facts: () => [["salinan ruangan", 1]] },
  ptable: { text: "Sebuah tabel (relasi): rekaman sebagai baris, kolom sebagai medan. Medan yang bergaris bawah adalah kunci primer.", facts: () => [['records', S.rows.length], ['fields', S.cols.length], ["kunci primer", 'student_id']] },
  precord: { text: "Rekaman (record) adalah satu baris; medan (field) adalah satu kolom; kunci primer mengidentifikasi setiap rekaman.", facts: s => { const a = M.partsAt(M.U(s, 'parts')); return [['showing', ["sebuah rekaman", "sebuah ladang", "kunci primer", "sebuah penyisipan yang ditolak"][a.k]]]; } },
  pnew: { text: `Sebuah insert yang kuncinya, ${M.DUP[0]}, sudah dipakai. Kunci primer harus unik, jadi DBMS menolaknya.`, facts: () => [["baris baru", M.DUP.join(', ')], ["kunci sudah dipegang oleh", M.student(M.DUP[0])[1]]] },
  kstudents: { text: "Tabel yang ditunjuk oleh kunci asing student_id.", facts: () => [["kunci primer", 'student_id']] },
  kenrol: { text: "Dua kunci asing, yang bersama-sama membentuk kunci primer komposit: tidak ada pasangan yang muncul dua kali.", facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['key', `(${e[0]}, ${e[1]})`], ["pasangan yang berbeda", new Set(EN.rows.map(r => `${r[0]}${r[1]}`)).size], ['rows', EN.rows.length]]; } },
  kcourses: { text: "Tabel yang ditunjuk oleh kunci asing course_id.", facts: () => [["kunci primer", 'course_id']] },
  klinks: { text: "Setiap nilai kunci asing harus cocok dengan kunci primer yang ada: integritas referensial.", facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['student_id', `${e[0]} → ${M.student(e[0])[1]}`], ['course_id', `${e[1]} → ${M.course(e[1])[1]}`]]; } },
  estudent: { text: "Sebuah entitas: menjadi tabel Students.", facts: () => [['attributes', S.cols.join(', ')]] },
  ecourse: { text: "Sebuah entitas: menjadi tabel Courses.", facts: () => [['attributes', C.cols.join(', ')]] },
  eenrol: { text: "Entitas penghubung (asosiatif). Entitas ini mengubah satu relasi banyak-ke-banyak menjadi dua relasi satu-ke-banyak.", facts: () => [['key', "(student_id, course_id)"], ["baris di sini", EN.rows.length]] },
  eteacher: { text: "Sebuah entitas: satu guru mengajar banyak mata pelajaran.", facts: () => [['attributes', T.cols.join(', ')]] },
  elocker: { text: "Relasi satu-ke-satu: setiap siswa punya satu loker dan setiap loker satu siswa.", facts: () => [['relationship', '1:1']] },
  elines: { text: "Garis relasi. Garis tegak menandai ujung “satu”, kaki gagak menandai ujung “banyak”.", facts: s => [['Student–Course', M.erdAt(M.U(s, 'erd')).split > 0.5 ? "diselesaikan oleh Enrolment" : 'M:N'], ['Teacher–Course', '1:M']] },
  ttable: { text: "Skema memberi setiap medan sebuah tipe dan memberi tabel batasan-batasannya.", facts: () => M.TYPES.map(([f, t, c]) => [f, `${t}, ${c}`]) },
  tnew: { text: "Setiap insert diperiksa terhadap semua aturan sebelum disimpan.", facts: s => { const t = M.TRIES[M.typesAt(M.U(s, 'types')).k]; return [['row', t.row.join(', ')], ['result', t.why]]; } },
  unf: { text: "Daftar di dalam satu sel disebut kelompok berulang. 1NF memberi setiap nilai barisnya sendiri.", facts: s => M.nf1At(M.U(s, 'nf1')).split > 0.5 ? [['rows', M.NF1.rows.length], ['key', "(student_id, course_id)"]] : [['rows', M.UNF.length], ["mata pelajaran dalam satu sel", "sebuah daftar"]] },
  nf2: { text: "Medan yang hanya bergantung pada sebagian kunci komposit dipindahkan ke tabel yang berkunci bagian itu. Salinan-salinannya bergabung.", facts: () => [["Siswa", `${M.NF2.students.length} rows`], ["Enrolments", `${M.NF2.enrol.length} rows`], ["Courses", `${M.NF2.courses.length} rows`], ["salinan nama Ana", `${M.nameCopies.nf1} → ${M.nameCopies.nf2}`]] },
  nf3: { text: "room bergantung pada teacher_id, medan non-kunci: ketergantungan transitif. Medan ini dipindahkan ke Teachers.", facts: () => [["salinan ruangan T1", `${M.roomCopies.nf2} → ${M.roomCopies.nf3}`]] },
  sscan: { text: "WHERE menguji setiap baris; hanya baris yang kondisinya benar yang diteruskan.", facts: s => { const a = M.selectAt(M.U(s, 'select')); return [["baris yang diuji", Math.min(EN.rows.length, Math.floor(a.scan))], ['passing', M.SELECT.pass.slice(0, Math.floor(a.scan)).filter(Boolean).length]]; } },
  sresult: { text: "Himpunan hasil: medan terpilih dari baris yang lolos, diurutkan dengan ORDER BY.", facts: () => [['rows', M.SELECT.out.length], ['first', M.SELECT.out[0].join(', ')]] },
  jstudents: { text: "Baris-baris yang dijangkau join, melalui kunci primer.", facts: () => [['rows', S.rows.length]] },
  jenrol: { text: "Pendaftaran CS, masing-masing dengan student_id yang harus dicocokkan.", facts: () => [["baris CS", M.JOIN.pairs.length]] },
  jresult: { text: "Setiap baris hasil menggabungkan nama seorang siswa dengan nilai CS siswa itu.", facts: s => [["baris sejauh ini", M.joinAt(M.U(s, 'join')).done]] },
  dtable: { text: "Tabel yang sedang diubah.", facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['rows', a.k < 2 || a.ins > 0.5 ? S.rows.length + 1 : S.rows.length]]; } },
  dnew: { text: "Baris yang ditambahkan oleh INSERT, diubah oleh UPDATE, dan dihapus oleh DELETE.", facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['statement', ['INSERT', 'UPDATE', 'DELETE'][a.k]], ['year', a.year]]; } },
  atable: { text: "Baris yang akan dikelompokkan.", facts: () => [['rows', EN.rows.length], ["AVG(grade) keseluruhan", f2(M.AGG.all.avg)]] },
  agroups: { text: "Satu kelompok untuk setiap mata pelajaran; masing-masing diringkas menjadi satu baris agregat. HAVING membuang kelompok yang gagal dalam ujinya.", facts: () => G.map(g => [g.c, `count ${g.count}, avg ${f2(g.avg)}${g.keep ? '' : ' (dropped)'}`]) },
  vbase: { text: "Tabel dasar: tempat baris-baris benar-benar disimpan.", facts: s => [["Nilai CS Fay", M.viewAt(M.U(s, 'view')).base]] },
  vview: { text: "View hanya menyimpan kuerinya. Membacanya berarti menjalankan kueri itu, sehingga selalu menampilkan tabel dasar sebagaimana adanya sekarang.", facts: s => [["Nilai Fay dalam view", M.viewAt(M.U(s, 'view')).view], ["baris tersimpan", 0]] },
  aacct: { text: "Dua akun. Sebuah transfer harus mengubah keduanya atau tidak sama sekali.", facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['A', a.a], ['B', a.b], ['total', a.a + a.b]]; } },
  achunk: { text: `${B.x} yang sedang dipindahkan. Sampai COMMIT, perubahan masih dapat di-rollback.`, facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['run', a.h ? 'committed' : "di-rollback"], ['amount', B.x]]; } },
};

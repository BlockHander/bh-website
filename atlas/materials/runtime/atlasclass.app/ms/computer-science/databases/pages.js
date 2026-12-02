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
    kicker: "Bab 10 · IB Sains Komputer", title: "Pangkalan data", sub: "jadual, kunci, normalisasi dan SQL",
    body: `
      <p class="lede">Pangkalan data menyimpan setiap fakta sekali, dalam jadual yang sepatutnya, dan menghubungkan jadual dengan kunci, supaya atur cara boleh mengemukakan soalan tepat dan mendapat satu jawapan yang konsisten.</p>
      <p>Rajah ialah pangkalan data sekolah kecil, digunakan sepanjang bab: <b>Students</b>, <b>Courses</b>, <b>Teachers</b>, dan <b>Enrolments</b>, yang merekodkan pelajar mana mengambil kursus mana dan gredenya (1–7). Satu pendaftaran pada satu masa, kuncinya menjangkau jadual lain, dan satu ayat maklumat penuh dihimpunkan daripada empat baris pendek.</p>
      <p>Bab ini untuk IB Computer Science topik A3: asas pangkalan data (A3.1), reka bentuk pangkalan data (A3.2) dan pengaturcaraan pangkalan data dalam SQL (A3.3). Tiga halaman terakhir, fungsi agregat, pandangan dan transaksi, hanya untuk HL. Setiap set data di sini adalah hipotesis.</p>`,
    cam: { target: [ST.title - 0.45, 0.4, 0], az: -8, el: 6, dist: 37 }, lit: 'tlinks', look: {}, scene: 'title',
    fig: "Sebuah pangkalan data sekolah",
  },
  {
    kicker: "A3.1 · IB Sains Komputer", title: "Mengapa pangkalan data?", sub: "data, maklumat, dan satu salinan setiap fakta",
    body: `
      <p class="lede"><b>Data</b> ialah nilai mentah (B12, 6, Ms Rao); <b>maklumat</b> ialah data yang diberi makna dalam konteks (“Ms Rao mengajar di bilik B12”). <b>Pangkalan data</b> ialah koleksi data berkaitan yang tersusun dan berkekalan, diurus oleh <b>sistem pengurusan pangkalan data</b> (DBMS) yang menyimpannya, menjawab pertanyaan, menguatkuasakan peraturan dan mengawal siapa yang boleh membaca atau mengubah apa.</p>
      <p>Bahagian kiri rajah ialah <b>fail rata</b>: satu jadual lebar, satu baris setiap pendaftaran. Bilik Ms Rao disalin ke setiap baris bagi kursusnya, ${F.copies.length} kali. Pengulangan itu ialah <b>lewahan data</b>. Apabila beliau berpindah ke ${F.newRoom}, suntingan tergesa-gesa mengubah ${F.edited} salinan dan tertinggal ${F.missed.length}: kini fail menyatakan dua perkara berbeza, kehilangan <b>konsistensi data</b> (<i>anomali kemas kini</i>).</p>
      <p><b>Pangkalan data hubungan</b> menyimpan setiap fakta sekali. Biliknya berada dalam satu baris Teachers; mengubahnya ialah satu kemas kini, dan setiap pertanyaan yang memerlukannya melihat nilai baharu.</p>
      <p>Faedahnya: kurang lewahan, konsistensi dan integriti dikuatkuasakan oleh DBMS, ramai pengguna serentak, keselamatan melalui hak akses, dan bahasa pertanyaan. Kosnya: usaha reka bentuk, DBMS untuk dijalankan dan diselenggara, dan cantuman untuk menghimpun semula apa yang telah dipisahkan.</p>`,
    cam: { target: [ST.flat - 0.7, 0.4, 0], az: -8, el: 6, dist: 34 }, lit: 'flatcopies', look: {}, scene: 'flat',
    fig: "Satu fakta, enam salinan",
  },
  {
    kicker: "A3.1 · IB Sains Komputer", title: "Jadual, rekod dan medan", sub: "dan kunci utama",
    body: `
      <p class="lede">Pangkalan data hubungan ialah set <b>jadual</b> (relasi). Setiap <b>rekod</b> (baris, tupel) ialah satu benda, seorang pelajar; setiap <b>medan</b> (lajur, atribut) ialah satu sifat bagi setiap rekod, nama setiap pelajar.</p>
      ${tbl(S.cols, S.rows, [0])}
      <p><b>Kunci utama</b> (bergaris bawah) ialah medan, atau set medan, yang nilainya mengenal pasti tepat satu rekod. Ia mesti <b>unik</b> dan <b>tidak pernah null</b> (kosong). Nama ialah kunci yang buruk, kerana dua pelajar boleh berkongsi satu; <code>student_id</code> yang dijana ialah kunci yang baik.</p>
      <p>Rajah menyalakan rekod, kemudian medan, kemudian kunci. Akhir sekali, baris baharu tiba dengan <code>student_id</code> ${M.DUP[0]}: kunci itu sudah milik ${M.student(M.DUP[0])[1]}, jadi DBMS menolak sisipan itu. Inilah <b>integriti entiti</b>.</p>
      <p><b>Kunci calon</b> ialah mana-mana set medan yang boleh menjadi kunci utama; <b>kunci sekunder</b> ialah medan yang digunakan untuk mencari atau menyusun yang tidak semestinya unik (seperti <code>name</code>).</p>`,
    cam: { target: [ST.parts - 1.0, 0.4, 0], az: -8, el: 6, dist: 30 }, lit: 'precord', look: {}, scene: 'parts',
    fig: "Rekod, medan, kunci",
  },
  {
    kicker: "A3.1 · IB Sains Komputer", title: "Kunci asing dan kunci gubahan", sub: "bagaimana jadual menuding antara satu sama lain",
    body: `
      <p class="lede"><b>Kunci asing</b> ialah medan dalam satu jadual yang nilainya mesti sepadan dengan kunci utama jadual lain. Begitulah pangkalan data hubungan menghubungkan baris tanpa menyalinnya.</p>
      <p>Dalam Enrolments, <code>student_id</code> ialah kunci asing kepada Students dan <code>course_id</code> kunci asing kepada Courses. Rajah menyusuri ${EN.rows.length} pendaftaran: kunci setiap satu menjangkau ke seorang pelajar dan satu kursus yang dinamakannya.</p>
      <p>Kedua-dua medan tidak unik dalam Enrolments: pelajar 101 muncul dua kali, CS ${EN.rows.filter(r => r[1] === 'CS').length} kali. Tetapi <i>pasangan</i> (<code>student_id</code>, <code>course_id</code>) adalah unik, jadi ia kunci utama. Kunci yang terdiri daripada dua atau lebih medan ialah <b>kunci komposit</b> (juga dipanggil kunci majmuk atau kunci bersambung).</p>
      <p><b>Integriti rujukan</b>: setiap nilai kunci asing mesti wujud sebagai kunci utama dalam jadual yang ditujunya. DBMS menolak pendaftaran untuk kursus yang tidak wujud, dan menolak (atau melata) pemadaman kursus yang masih dinamakan oleh pendaftaran.</p>`,
    cam: { target: [ST.keys - 0.5, 0.5, 0], az: -8, el: 6, dist: 35 }, lit: 'klinks', look: {}, scene: 'keys',
    fig: "Kunci yang menuding",
  },
  {
    kicker: "A3.1 · IB Sains Komputer", title: "Hubungan dan rajah ER", sub: "satu-dengan-satu, satu-dengan-banyak, banyak-dengan-banyak",
    body: `
      <p class="lede"><b>Rajah entiti–hubungan</b> (ERD) melukis setiap entiti (benda yang disimpan pangkalan data, yang menjadi jadual) sebagai kotak, dan setiap hubungan sebagai garis yang hujungnya menunjukkan berapa banyak: palang untuk <b>satu</b>, kaki gagak untuk <b>banyak</b>.</p>
      <table class="data"><tr><th>hubungan</th><th>jenis</th><th>maksud</th></tr>${M.REL.map(([a, b, t, m]) => `<tr><td>${a} – ${b}</td><td>${t}</td><td>${m}</td></tr>`).join('')}</table>
      <p>Pelajar dan kursus ialah <b>banyak-ke-banyak</b> (M:N): seorang pelajar mengambil banyak kursus dan sesuatu kursus mempunyai ramai pelajar. Jadual hubungan tidak boleh menyimpannya secara langsung; satu baris hanya boleh membawa satu nilai kunci asing bagi setiap medan. Jadi rajah menggantikan garis M:N dengan <b>entiti pautan</b> (jadual bersekutu), Enrolment, yang disambung ke setiap sisi oleh garis satu-ke-banyak. Kuncinya ialah pasangan kunci asing, dan ia tempat semula jadi bagi fakta tentang pasangan itu, seperti gred.</p>
      <p>ERD tergolong dalam <b>skema konsep</b> (apa makna data). <b>Skema logik</b> menukarkannya kepada jadual, medan, kunci dan jenis; <b>skema fizikal</b> ialah cara DBMS menyimpannya pada cakera (fail, indeks).</p>`,
    cam: { target: [ST.erd, 0.2, 0], az: -8, el: 6, dist: 32 }, lit: 'elines', look: {}, scene: 'erd',
    fig: "Menyelesaikan banyak-dengan-banyak",
  },
  {
    kicker: "A3.2 · IB Sains Komputer", title: "Jenis data dan integriti", sub: "setiap medan mempunyai jenis, setiap jadual mempunyai peraturannya",
    body: `
      <p class="lede">Setiap medan mempunyai <b>jenis data</b>, yang menetapkan apa yang boleh dipegangnya dan bagaimana ia disimpan dan dibandingkan. Jenis SQL lazim: <code>INTEGER</code>, <code>DECIMAL(p, s)</code> atau <code>REAL</code> untuk nombor, <code>CHAR(n)</code> (panjang tetap) dan <code>VARCHAR(n)</code> (sehingga n aksara) untuk teks, <code>DATE</code>/<code>TIME</code>, dan <code>BOOLEAN</code>.</p>
      <p>Jadual ditakrifkan, dengan peraturannya, dalam <b>bahasa takrifan data</b> (DDL):</p>
      ${code(["CREATE TABLE Enrolments (", "  student_id INTEGER REFERENCES Students(student_id),", "  course_id  CHAR(2) REFERENCES Courses(course_id),", "  grade      INTEGER NOT NULL CHECK (grade BETWEEN 1 AND 7),", "  PRIMARY KEY (student_id, course_id)", ');'])}
      <p>Rajah mencuba ${M.TRIES.length} sisipan. (${M.TRIES[0].row.join(', ')}) lulus setiap peraturan. (${M.TRIES[1].row.join(', ')}) gagal pada <code>CHECK</code> (peraturan <b>pengesahan</b>); (${M.TRIES[2].row.join(', ')}) menamakan kursus yang tidak wujud (integriti rujukan); (${M.TRIES[3].row.join(', ')}) meletakkan teks dalam medan <code>INTEGER</code>.</p>
      <p><b>Integriti data</b> ialah data yang tepat dan konsisten. Kekangan melindunginya: jenis, <code>NOT NULL</code>, <code>UNIQUE</code>, <code>CHECK</code>, kunci utama (integriti entiti) dan kunci asing (integriti rujukan). Pengesahan menyemak bahawa data munasabah, bukan bahawa ia benar: gred 5 yang dimasukkan untuk pelajar yang memperoleh 6 lulus setiap peraturan.</p>`,
    cam: { target: [ST.types + 0.6, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'tnew', look: {}, scene: 'types',
    fig: "Sisipan disemak oleh peraturan",
  },
  {
    kicker: "A3.2 · IB Sains Komputer", title: "Bentuk normal pertama", sub: "satu nilai bagi setiap sel",
    body: `
      <p class="lede"><b>Normalisasi</b> menyusun jadual untuk membuang lewahan, satu langkah (bentuk normal) pada satu masa. Setiap langkah membaiki satu jenis kebergantungan.</p>
      <p>Sebelum dinormalkan, kursus seorang pelajar berada dalam satu sel sebagai senarai: kursus Ana ialah “${M.UNF[0].cs.join(', ')}”. Itu <b>kumpulan berulang</b>. Anda tidak mudah mencarinya, mengiranya atau melampirkan gred pada setiap kursus.</p>
      <p>Jadual berada dalam <b>bentuk normal pertama</b> (1NF) apabila setiap medan memegang satu nilai atom, tiada kumpulan berulang, dan setiap rekod unik (ia mempunyai kunci utama). Rajah membentangkan setiap senarai menjadi satu baris setiap kursus: ${M.UNF.length} baris menjadi ${M.NF1.rows.length}. Tiada satu medan pun unik sekarang, jadi kuncinya ialah komposit (<code>student_id</code>, <code>course_id</code>).</p>
      <p>Jadual 1NF yang digunakan pada dua halaman seterusnya, dengan guru dan bilik setiap kursus:</p>
      ${tbl(M.NF1.cols, M.NF1.rows.slice(0, 4).concat([['…', '…', '…', '…', '…', '…']]), [0, 2])}
      <p>Ia mempunyai ${M.NF1.rows.length} baris × ${M.NF1.cols.length} medan = ${M.NF1.cells} sel, dan masih banyak pengulangan: nama Ana ${M.nameCopies.nf1} kali, bilik guru T1 ${M.roomCopies.nf1} kali.</p>`,
    cam: { target: [ST.nf1 + 0.6, 0.6, 0], az: -8, el: 6, dist: 30 }, lit: 'unf', look: {}, scene: 'nf1',
    fig: "Senarai dibentangkan menjadi baris",
  },
  {
    kicker: "A3.2 · IB Sains Komputer", title: "Bentuk normal kedua", sub: "setiap medan bergantung pada keseluruhan kunci",
    body: `
      <p class="lede">Jadual berada dalam <b>bentuk normal kedua</b> (2NF) apabila ia dalam 1NF dan setiap medan bukan kunci bergantung pada <b>keseluruhan</b> kunci utama, bukan sebahagiannya sahaja. Hanya kunci komposit yang boleh mempunyai bahagian, jadi jadual 1NF dengan kunci satu medan sudah berada dalam 2NF.</p>
      <p>Dalam jadual 1NF, kuncinya ialah (<code>student_id</code>, <code>course_id</code>). Semak setiap medan bukan kunci:</p>
      <table class="data"><tr><th>medan</th><th>bergantung pada</th><th>jadi</th></tr>
        <tr><td>name</td><td>student_id sahaja</td><td>separa: berpindah ke Students</td></tr>
        <tr><td>teacher_id, room</td><td>course_id sahaja</td><td>separa: berpindah ke Courses</td></tr>
        <tr><td>grade</td><td>kedua-duanya</td><td>kekal dalam Enrolments</td></tr></table>
      <p>Rajah menghantar setiap sel ke jadual barunya, dan salinan bergabung: Students mempunyai ${M.NF2.students.length} baris, Courses ${M.NF2.courses.length}, Enrolments kekal ${M.NF2.enrol.length}. Nama Ana disimpan ${M.nameCopies.nf2} kali dan bukan ${M.nameCopies.nf1}; bilik T1 ${M.roomCopies.nf2} kali dan bukan ${M.roomCopies.nf1}.</p>
      <p>Pemisahan begini <b>tanpa kehilangan</b>: mencantumkan tiga jadual pada kuncinya memberi semula setiap baris asal.</p>`,
    cam: { target: [ST.nf2, 0.6, 0], az: -8, el: 6, dist: 34 }, lit: 'nf2', look: {}, scene: 'nf2',
    fig: "Kebergantungan separa dibuang",
  },
  {
    kicker: "A3.2 · IB Sains Komputer", title: "Bentuk normal ketiga", sub: "tiada medan bergantung pada medan bukan kunci lain",
    body: `
      <p class="lede">Jadual berada dalam <b>bentuk normal ketiga</b> (3NF) apabila ia dalam 2NF dan tiada <b>kebergantungan transitif</b>: tiada medan bukan kunci bergantung pada medan bukan kunci lain. Secara tidak rasmi, setiap medan bukan kunci bergantung pada “kunci, seluruh kunci, dan tiada apa-apa selain kunci.”</p>
      <p>Courses selepas 2NF masih ada satu: <code>course_id</code> → <code>teacher_id</code> → <code>room</code>. Bilik milik guru, bukan kursus, jadi bilik T1 disimpan sekali bagi setiap kursus yang diajarnya (${M.roomCopies.nf2} kali). Rajah memindahkan <code>room</code> ke jadual Teachers baharu berkunci <code>teacher_id</code>, yang kekal dalam Courses sebagai kunci asing. Bilik T1 kini disimpan ${M.roomCopies.nf3} kali.</p>
      <p>Hasilnya, dalam 3NF:</p>
      ${tbl(['student_id', 'name'], M.NF2.students.slice(0, 2).concat([['…', '…']]), [0])}
      ${tbl(['course_id', 'teacher_id'], M.NF3.courses, [0])}
      ${tbl(['teacher_id', 'room'], M.NF3.teachers, [0])}
      <p>serta Enrolments (<u>student_id</u>, <u>course_id</u>, grade). <b>Nyahnormalisasi</b> sengaja berundur satu langkah, menyimpan salinan untuk mengelakkan cantuman yang mahal dalam sistem yang banyak dibaca (laporan atau gudang data), dengan kos memastikan salinan itu konsisten.</p>`,
    cam: { target: [ST.nf3, 0.9, 0], az: -8, el: 6, dist: 27 }, lit: 'nf3', look: {}, scene: 'nf3',
    fig: "Kebergantungan transitif dibuang",
  },
  {
    kicker: "A3.3 · IB Sains Komputer", title: "SELECT, WHERE, ORDER BY", sub: "bertanya soalan kepada sebuah jadual",
    body: `
      <p class="lede"><b>SQL</b> (Structured Query Language) mempunyai bahagian <b>DDL</b>, yang mentakrifkan struktur (<code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>), dan bahagian <b>DML</b>, yang membuat pertanyaan dan mengubah data (<code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>).</p>
      ${code(M.SELECT)}
      <p><code>FROM</code> menamakan jadual; <code>WHERE</code> hanya mengekalkan baris yang syaratnya benar; <code>SELECT</code> menyenaraikan medan untuk dikembalikan; <code>ORDER BY … DESC</code> menyusunnya, tertinggi dahulu (<code>ASC</code>, lalai, terendah dahulu). Rajah menguji kesemua ${EN.rows.length} baris; ${M.SELECT.out.length} lulus dan keluar tersusun:</p>
      ${tbl(['student_id', 'grade'], M.SELECT.out)}
      <p>Syarat digabungkan dengan <code>AND</code>, <code>OR</code>, <code>NOT</code>, dan dibandingkan dengan <code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>BETWEEN</code>, <code>IN (…)</code> dan <code>LIKE</code> (dengan <code>%</code> untuk sebarang rentetan aksara: <code>name LIKE 'C%'</code>). <code>SELECT *</code> mengembalikan setiap medan; <code>SELECT DISTINCT</code> membuang baris pendua.</p>
      <p>Daripada Python, dengan modul piawai <code>sqlite3</code> (pemegang tempat <code>?</code> memastikan nilai di luar teks SQL, yang menyekat suntikan SQL):</p>
      ${code(M.PY)}
      <p>Dalam Java, pertanyaan yang sama dijalankan melalui JDBC, dengan <code>PreparedStatement</code> dan <code>setString(1, "CS")</code>nya, dan baris dibaca daripada <code>ResultSet</code>.</p>`,
    cam: { target: [ST.select - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'sresult', look: {}, scene: 'select',
    fig: "Baris melalui satu pertanyaan",
  },
  {
    kicker: "A3.3 · IB Sains Komputer", title: "Menggabungkan jadual", sub: "memadankan kunci asing dengan kunci utamanya",
    body: `
      <p class="lede">Data yang dinormalkan dipecahkan merentasi jadual; <b>cantuman</b> (join) menggabungkannya semula untuk satu pertanyaan dengan memadankan baris yang kuncinya sama.</p>
      ${code(M.JOIN)}
      <p>Bagi setiap pendaftaran dalam CS, DBMS mencari pelajar yang <code>student_id</code>nya sama dengan pendaftaran itu, dan membina satu baris hasil daripada medan kedua-duanya. Rajah melukis setiap padanan:</p>
      ${tbl(['name', 'grade'], M.JOIN.out)}
      <p>Medan ditulis <code>Table.field</code> apabila kedua-dua jadual mempunyai medan dengan nama itu. Ini ialah <b>cantuman dalam</b>: baris tanpa padanan di sebelah lagi (pelajar tanpa pendaftaran CS) ditinggalkan.</p>
      <p>Hasil yang sama boleh ditulis dengan kedua-dua jadual dalam <code>FROM</code> dan padanan dalam <code>WHERE</code>: <code>FROM Students, Enrolments WHERE Students.student_id = Enrolments.student_id AND …</code>. Terlupa syarat padanan memasangkan setiap baris dengan setiap baris: ${S.rows.length} × ${EN.rows.length} = ${S.rows.length * EN.rows.length} baris, hampir semuanya tidak bermakna.</p>`,
    cam: { target: [ST.join - 1.4, 1.2, 0], az: -6, el: 4, dist: 35 }, lit: 'jresult', look: {}, scene: 'join',
    fig: "Satu penggabungan, padanan demi padanan",
  },
  {
    kicker: "A3.3 · IB Sains Komputer", title: "INSERT, UPDATE, DELETE", sub: "mengubah data",
    body: `
      <p class="lede">Tiga pernyataan DML mengubah apa yang dipegang jadual. Rajah menjalankannya secara bergilir pada Students:</p>
      ${code(M.DML)}
      <p><code>INSERT INTO … VALUES (…)</code> menambah baris (${S.rows.length} baris menjadi ${M.DML.rowsAfter[0]}); nilai mesti memenuhi setiap kekangan. <code>UPDATE … SET … WHERE</code> mengubah medan dalam setiap baris yang dipadankan <code>WHERE</code>: di sini, satu. <code>DELETE FROM … WHERE</code> membuang setiap baris yang sepadan (kembali kepada ${M.DML.rowsAfter[2]}).</p>
      <p><code>WHERE</code> ialah bahagian yang berbahaya. <code>UPDATE Students SET year = 12;</code> tanpa <code>WHERE</code> mengubah kesemua ${S.rows.length + 1} baris, dan <code>DELETE FROM Students;</code> mengosongkan jadual. Memadankan pada kunci utama mengubah tepat satu baris.</p>
      <p>Memadam pelajar yang masih mempunyai pendaftaran akan meninggalkan kunci asing menunjuk kepada kekosongan; integriti rujukan menyebabkan DBMS menolaknya, atau, jika kunci diisytiharkan <code>ON DELETE CASCADE</code>, memadam pendaftaran juga.</p>`,
    cam: { target: [ST.dml - 1.0, 1.0, 0], az: -6, el: 4, dist: 33 }, lit: 'dnew', look: {}, scene: 'dml',
    fig: "Satu baris ditambah, diubah, dibuang",
  },
  {
    kicker: "A3.3 · IB Sains Komputer HL", title: "Fungsi agregat", sub: "COUNT, SUM, AVG, GROUP BY, HAVING",
    body: `
      <p class="lede"><b>Fungsi agregat</b> mengurangkan banyak baris kepada satu nilai: <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MAX</code>, <code>MIN</code>. Bagi seluruh Enrolments, <code>COUNT(*)</code> ialah ${M.AGG.all.count}, <code>SUM(grade)</code> ialah ${M.AGG.all.sum} dan <code>AVG(grade)</code> ialah ${f2(M.AGG.all.avg)}.</p>
      ${code(M.AGG)}
      <p><code>GROUP BY course_id</code> menyusun baris kepada satu kumpulan bagi setiap kursus; setiap agregat kemudian dikira bagi setiap kumpulan, memberi satu baris ringkasan setiap satu. <code>HAVING</code> menapis <i>kumpulan</i>, selepas pengagregatan, seperti <code>WHERE</code> menapis <i>baris</i> sebelumnya.</p>
      <table class="data"><tr><th>course_id</th><th>gred</th><th>COUNT(*)</th><th>SUM</th><th>AVG(grade)</th><th>HAVING COUNT(*) ≥ ${M.AGG.min}</th></tr>
        ${G.map(g => `<tr><td>${g.c}</td><td>${g.grades.join(', ')}</td><td>${g.count}</td><td>${g.sum}</td><td>${f2(g.avg)}</td><td>${g.keep ? 'kept' : 'dropped'}</td></tr>`).join('')}</table>
      <p>Jadi pertanyaan itu mengembalikan ${M.AGG.out.length} baris. Syarat pada agregat (<code>COUNT(*) &gt;= 3</code>) tidak boleh diletakkan dalam <code>WHERE</code>, kerana kumpulan belum wujud apabila <code>WHERE</code> dijalankan.</p>`,
    cam: { target: [ST.agg - 0.4, 1.0, 0], az: -6, el: 4, dist: 35 }, lit: 'agroups', look: {}, scene: 'agg',
    fig: "Baris dikumpulkan dan diringkaskan",
  },
  {
    kicker: "A3.3 · IB Sains Komputer HL", title: 'Views', sub: "pertanyaan tersimpan yang kelihatan seperti jadual",
    body: `
      <p class="lede"><b>Pandangan</b> (view) ialah pertanyaan bernama yang disimpan. Ia dibaca seperti jadual, tetapi tidak menyimpan baris sendiri: setiap kali digunakan, DBMS menjalankan pertanyaannya terhadap jadual asas.</p>
      ${code(M.VIEW)}
      <p>Selepas ini, <code>SELECT * FROM CSGrades ORDER BY grade DESC;</code> berfungsi seperti pertanyaan pada jadual. Dalam rajah, gred Fay diubah dalam jadual asas, ${VW.from} kepada ${VW.to}; pandangan, yang merupakan pertanyaan, menunjukkan ${VW.to} pada kali berikutnya ia dibaca. Tiada apa-apa perlu disalin atau diselaraskan.</p>
      <p>Pandangan digunakan untuk:</p>
      <ul><li><b>memudahkan</b> cantuman rumit yang diperlukan ramai pengguna menjadi satu nama;</li>
        <li><b>melindungi</b> data: pengguna boleh diberi akses kepada pandangan dan bukan jadual, jadi mereka melihat ${VW.cols} medan terpilih dan hanya baris CS, tidak pernah ${VW.hidden} medan lain;</li>
        <li><b>memastikan atur cara terus berfungsi</b> apabila jadual di bawahnya distruktur semula.</li></ul>
      <p><b>Pandangan terwujud</b> (materialized view) menyimpan hasilnya, untuk kelajuan, dan mesti disegarkan apabila data asas berubah.</p>`,
    cam: { target: [ST.view - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'vview', look: {}, scene: 'view',
    fig: "Satu paparan mengikut jadual asasnya",
  },
  {
    kicker: "A3.3 · IB Sains Komputer HL", title: "Transaksi dan ACID", sub: "semuanya, atau tiada langsung",
    body: `
      <p class="lede">Satu <b>transaksi</b> ialah sekumpulan operasi yang dianggap oleh DBMS sebagai satu unit. Memindahkan ${B.x} daripada akaun A ke akaun B ialah dua kemas kini; jika dilakukan separuh jalan, wang itu hilang.</p>
      ${code(M.TXN)}
      <p>Dalam larian pertama rajah, sistem ranap selepas debit. DBMS melakukan <b>rollback</b>: A kembali kepada ${B.a}, seolah-olah tiada apa-apa berlaku. Dalam larian kedua, kedua-dua kemas kini selesai dan <code>COMMIT</code> menjadikannya kekal: A ${B.a - B.x}, B ${B.b + B.x}. Jumlahnya ialah ${B.total} sebelum dan selepas; hanya di dalam transaksi yang belum selesai jumlahnya ${B.total - B.x}.</p>
      <p>Transaksi menjamin empat sifat, iaitu <b>ACID</b>:</p>
      <table class="data"><tr><th>sifat</th><th>maksudnya</th></tr>
        <tr><td>Atomicity (keatoman)</td><td>seluruh transaksi berlaku, atau tiada langsung (rollback membatalkan transaksi yang separuh siap)</td></tr>
        <tr><td>Consistency (ketekalan)</td><td>ia membawa pangkalan data daripada satu keadaan sah kepada keadaan sah yang lain; setiap kekangan dipatuhi selepasnya</td></tr>
        <tr><td>Isolation (pengasingan)</td><td>transaksi serentak tidak nampak perubahan belum siap antara satu sama lain; hasilnya seperti dijalankan satu demi satu</td></tr>
        <tr><td>Durability (ketahanan)</td><td>setelah di-commit, perubahan itu kekal walaupun sistem ranap atau bekalan elektrik terputus (ia ditulis ke dalam log pada cakera dahulu)</td></tr></table>
      <p>Pengasingan dikuatkuasakan dengan <b>kunci</b> (lock): dua kerani yang menempah kerusi terakhir serentak tidak boleh kedua-duanya berjaya. Tanpanya, kemas kini satu transaksi boleh menimpa kemas kini yang lain (kemas kini hilang).</p>`,
    cam: { target: [ST.acid - 1.6, 1.4, 0], az: -6, el: 4, dist: 31 }, lit: 'achunk', look: {}, scene: 'acid',
    fig: "Satu pemindahan, dipulihkan, kemudian dikomit",
  },
];

const enrolOf = s => EN.rows[M.keysAt(M.U(s, 'title')).i];
export const PLATES = {
  tstudents: { text: "Satu baris bagi setiap pelajar. student_id ialah kunci utama: tiada dua pelajar yang berkongsinya.", facts: () => [['rows', S.rows.length], ['fields', S.cols.join(', ')]] },
  tenrol: { text: "Satu baris bagi setiap pelajar bagi setiap kursus. Ia mengandungi dua kunci asing dan gred, satu-satunya fakta yang milik pasangan itu.", facts: s => { const e = enrolOf(s); return [['rows', EN.rows.length], ["baris ini", `(${e[0]}, ${e[1]}, ${e[2]})`]]; } },
  tcourses: { text: "Satu baris bagi setiap kursus; teacher_id ialah kunci asing kepada Teachers.", facts: () => [['rows', C.rows.length]] },
  tteachers: { text: "Satu baris bagi setiap guru. Setiap bilik disimpan di sini dan tiada tempat lain.", facts: () => [['rows', T.rows.length]] },
  tlinks: { text: "Kunci asing memegang nilai kunci utama jadual lain. Mengikut kunci-kunci itu membina semula gambaran penuh daripada baris yang pendek.", facts: s => { const e = enrolOf(s), c = M.course(e[1]); return [['student', M.student(e[0])[1]], ['course', c[1]], ['teacher', M.teacher(c[2])[1]]]; } },
  flatfile: { text: "Fail rata: satu jadual menyimpan segala-galanya, jadi fakta tentang guru berulang dalam setiap baris yang menyebut mereka.", facts: () => [['rows', F.rows.length], ["salinan satu bilik", F.copies.length]] },
  flatcopies: { text: `Setiap baris bagi kursus ${F.t} mengulang biliknya. Ubah satu, dan setiap salinan perlu diubah juga.`, facts: s => { const a = M.flatAt(M.U(s, 'flat')); return [['copies', F.copies.length], ['updated', Math.min(F.edited, Math.floor(a.done + 1e-9))], ['missed', a.clash > 0.5 ? F.missed.length : 0]]; } },
  flatrel: { text: "Dalam reka bentuk hubungan, bilik disimpan sekali, dalam Teachers. Satu kemas kini, tiada apa yang tidak konsisten.", facts: () => [["salinan bilik itu", 1]] },
  ptable: { text: "Satu jadual (hubungan): rekod sebagai baris, medan sebagai lajur. Medan bergaris bawah ialah kunci utama.", facts: () => [['records', S.rows.length], ['fields', S.cols.length], ["kunci utama", 'student_id']] },
  precord: { text: "Rekod ialah satu baris; medan ialah satu lajur; kunci utama mengenal pasti setiap rekod.", facts: s => { const a = M.partsAt(M.U(s, 'parts')); return [['showing', ["satu rekod", "a field", "kunci utama", "satu sisipan yang ditolak"][a.k]]]; } },
  pnew: { text: `Satu sisipan yang kuncinya, ${M.DUP[0]}, sudah digunakan. Kunci utama mesti unik, jadi DBMS menolaknya.`, facts: () => [["baris baharu", M.DUP.join(', ')], ["kunci sudah dipegang oleh", M.student(M.DUP[0])[1]]] },
  kstudents: { text: "Jadual yang ditunjuk oleh kunci asing student_id.", facts: () => [["kunci utama", 'student_id']] },
  kenrol: { text: "Dua kunci asing, dan bersama-sama keduanya membentuk kunci utama komposit: tiada pasangan muncul dua kali.", facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['key', `(${e[0]}, ${e[1]})`], ["pasangan berbeza", new Set(EN.rows.map(r => `${r[0]}${r[1]}`)).size], ['rows', EN.rows.length]]; } },
  kcourses: { text: "Jadual yang ditunjuk oleh kunci asing course_id.", facts: () => [["kunci utama", 'course_id']] },
  klinks: { text: "Setiap nilai kunci asing mesti sepadan dengan kunci utama yang sedia ada: integriti rujukan.", facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['student_id', `${e[0]} → ${M.student(e[0])[1]}`], ['course_id', `${e[1]} → ${M.course(e[1])[1]}`]]; } },
  estudent: { text: "Satu entiti: menjadi jadual Students.", facts: () => [['attributes', S.cols.join(', ')]] },
  ecourse: { text: "Satu entiti: menjadi jadual Courses.", facts: () => [['attributes', C.cols.join(', ')]] },
  eenrol: { text: "Entiti pautan (bersekutu). Ia menukarkan satu hubungan banyak-ke-banyak kepada dua hubungan satu-ke-banyak.", facts: () => [['key', "(student_id, course_id)"], ["baris di sini", EN.rows.length]] },
  eteacher: { text: "Satu entiti: seorang guru mengajar banyak kursus.", facts: () => [['attributes', T.cols.join(', ')]] },
  elocker: { text: "Hubungan satu-ke-satu: setiap pelajar mempunyai satu loker dan setiap loker satu pelajar.", facts: () => [['relationship', '1:1']] },
  elines: { text: "Garis hubungan. Palang menandakan hujung “satu”, kaki gagak hujung “banyak”.", facts: s => [['Student–Course', M.erdAt(M.U(s, 'erd')).split > 0.5 ? "diselesaikan oleh Enrolment" : 'M:N'], ['Teacher–Course', '1:M']] },
  ttable: { text: "Skema memberi setiap medan satu jenis dan jadual itu kekangannya.", facts: () => M.TYPES.map(([f, t, c]) => [f, `${t}, ${c}`]) },
  tnew: { text: "Setiap sisipan disemak terhadap setiap peraturan sebelum disimpan.", facts: s => { const t = M.TRIES[M.typesAt(M.U(s, 'types')).k]; return [['row', t.row.join(', ')], ['result', t.why]]; } },
  unf: { text: "Senarai di dalam satu sel ialah kumpulan berulang. 1NF memberi setiap nilai barisnya sendiri.", facts: s => M.nf1At(M.U(s, 'nf1')).split > 0.5 ? [['rows', M.NF1.rows.length], ['key', "(student_id, course_id)"]] : [['rows', M.UNF.length], ["kursus dalam satu sel", "satu senarai"]] },
  nf2: { text: "Medan yang bergantung pada sebahagian sahaja kunci komposit dipindahkan ke jadual yang berkunci dengan bahagian itu. Salinan bercantum.", facts: () => [["Pelajar", `${M.NF2.students.length} rows`], ["Enrolments", `${M.NF2.enrol.length} rows`], ["Courses", `${M.NF2.courses.length} rows`], ["salinan nama Ana", `${M.nameCopies.nf1} → ${M.nameCopies.nf2}`]] },
  nf3: { text: "room bergantung pada teacher_id, medan bukan kunci: kebergantungan transitif. Ia dipindahkan ke Teachers.", facts: () => [["salinan bilik T1", `${M.roomCopies.nf2} → ${M.roomCopies.nf3}`]] },
  sscan: { text: "WHERE menguji setiap baris; hanya baris yang syaratnya benar diteruskan.", facts: s => { const a = M.selectAt(M.U(s, 'select')); return [["baris diuji", Math.min(EN.rows.length, Math.floor(a.scan))], ['passing', M.SELECT.pass.slice(0, Math.floor(a.scan)).filter(Boolean).length]]; } },
  sresult: { text: "Set hasil: medan terpilih bagi baris yang lulus, disusun oleh ORDER BY.", facts: () => [['rows', M.SELECT.out.length], ['first', M.SELECT.out[0].join(', ')]] },
  jstudents: { text: "Baris yang dicapai oleh join, mengikut kunci utama.", facts: () => [['rows', S.rows.length]] },
  jenrol: { text: "Pendaftaran CS, masing-masing dengan student_id untuk dipadankan.", facts: () => [["baris CS", M.JOIN.pairs.length]] },
  jresult: { text: "Setiap baris hasil menggabungkan nama pelajar dengan gred CS pelajar itu.", facts: s => [["baris setakat ini", M.joinAt(M.U(s, 'join')).done]] },
  dtable: { text: "Jadual yang sedang diubah.", facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['rows', a.k < 2 || a.ins > 0.5 ? S.rows.length + 1 : S.rows.length]]; } },
  dnew: { text: "Baris yang ditambah oleh INSERT, diubah oleh UPDATE dan dibuang oleh DELETE.", facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['statement', ['INSERT', 'UPDATE', 'DELETE'][a.k]], ['year', a.year]]; } },
  atable: { text: "Baris yang akan dikumpulkan.", facts: () => [['rows', EN.rows.length], ["AVG(grade) keseluruhan", f2(M.AGG.all.avg)]] },
  agroups: { text: "Satu kumpulan bagi setiap kursus; setiap satu diringkaskan kepada satu baris agregat. HAVING membuang kumpulan yang gagal ujiannya.", facts: () => G.map(g => [g.c, `bilangan ${g.count}, purata ${f2(g.avg)}${g.keep ? '' : ' (dropped)'}`]) },
  vbase: { text: "Jadual asas: tempat baris sebenarnya disimpan.", facts: s => [["Gred CS Fay", M.viewAt(M.U(s, 'view')).base]] },
  vview: { text: "Paparan (view) hanya menyimpan pertanyaannya. Membacanya menjalankan pertanyaan itu, jadi ia sentiasa menunjukkan jadual asas seperti sekarang.", facts: s => [["Gred Fay dalam paparan", M.viewAt(M.U(s, 'view')).view], ["baris disimpan", 0]] },
  aacct: { text: "Dua akaun. Satu pemindahan mesti mengubah kedua-duanya atau tiada satu pun.", facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['A', a.a], ['B', a.b], ['total', a.a + a.b]]; } },
  achunk: { text: `${B.x} dalam perjalanan. Sehingga COMMIT, perubahan itu boleh di-rollback.`, facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['run', a.h ? 'committed' : "dipulihkan"], ['amount', B.x]]; } },
};

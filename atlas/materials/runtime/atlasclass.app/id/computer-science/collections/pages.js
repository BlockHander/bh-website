// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// a listing on the page; note(i) may add a comment after line i
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c">// ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const list = a => `{${a.join(', ')}}`;
const brk = a => `[${a.join(', ')}]`;
const C = s => `<code>${esc(s)}</code>`;
const S = M.ALGO_STATS, LIN = M.LIN_T.map(t => M.linearSearch(M.LIN_A, t)), BIN = M.BIN_T.map(t => M.binarySearch(M.BIN_A, t));
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const insPasses = M.insertionPasses(M.SORT_A);
const passTable = `<table class="data"><tr><th>setelah putaran</th><th>selection sort</th><th>insertion sort</th></tr>${M.SEL_RUN.passes.map((p, k) => `<tr><td>${k + 1}</td><td>${C(list(p))}</td><td>${C(list(insPasses[k]))}</td></tr>`).join('')}</table>`;
const methods = `<table class="data"><tr><th>metode</th><th>fungsinya</th></tr>
  <tr><td>${C("int size()")}</td><td>jumlah elemen</td></tr>
  <tr><td>${C("boolean add(E obj)")}</td><td>menambahkan obj di akhir; mengembalikan true</td></tr>
  <tr><td>${C("void add(int index, E obj)")}</td><td>menyisipkan obj pada index (0 ≤ index ≤ size), menggeser elemen pada index dan seterusnya ke kanan; size bertambah 1</td></tr>
  <tr><td>${C("E get(int index)")}</td><td>mengembalikan elemen pada index</td></tr>
  <tr><td>${C("E set(int index, E obj)")}</td><td>mengganti elemen pada index dengan obj; mengembalikan elemen yang tadinya ada di sana</td></tr>
  <tr><td>${C("E remove(int index)")}</td><td>menghapus elemen pada index, menggeser elemen di atasnya ke kiri; size berkurang 1; mengembalikan elemen yang dihapus</td></tr></table>`;
const scanner = `<table class="data"><tr><th>anggota</th><th>fungsinya</th></tr>
  <tr><td>${C('File(String pathname)')}</td><td>sebuah File untuk berkas yang disebut namanya</td></tr>
  <tr><td>${C('Scanner(File f)')}</td><td>sebuah Scanner yang membaca berkas</td></tr>
  <tr><td>${C("int nextInt()")}, ${C("double nextDouble()")}, ${C("boolean nextBoolean()")}</td><td>int, double, atau boolean berikutnya; sebuah ${C('InputMismatchException')} jika token berikutnya bukan salah satunya</td></tr>
  <tr><td>${C("String next()")}</td><td>token berikutnya, sebagai String</td></tr>
  <tr><td>${C("String nextLine()")}</td><td>sisa baris saat ini (bisa berupa string kosong tepat setelah metode Scanner lain)</td></tr>
  <tr><td>${C("boolean hasNext()")}</td><td>true jika masih ada token untuk dibaca</td></tr>
  <tr><td>${C("void close()")}</td><td>menutup scanner, dan berkasnya</td></tr></table>`;
const R = M.CREATE_RUN, DR = M.DATA_RUN, G = M.GRID_RUN;
const SCORE_AFTER = M.SCORE_PTS.map(p => p + M.SCORE_BONUS).join(' and '), LIN_ALL = M.BIN_A.length;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Kumpulan data", sub: "array, ArrayList, pencarian, dan pengurutan",
    body: `
      <p class="lede">Sebuah <b>koleksi</b> menyimpan banyak nilai yang berkaitan dengan satu nama: <b>array 1D</b>, <b>ArrayList</b>, atau <b>array 2D</b>. Setiap nilai, yaitu <b>elemen</b>, dijangkau lewat <b>indeks</b>-nya, yang dihitung mulai dari 0.</p>
      <p>Gambar ini adalah ${C(`int[] a = ${list(M.COVER)};`)} yang sedang diurutkan dengan <b>insertion sort</b>: elemen berikutnya (merah) diangkat keluar, bagian terurut (biru) bergeser ke kanan untuk membuka lubang, lalu elemen itu jatuh ke dalamnya. Mengurutkan ${M.COVER.length} nilai ini memerlukan ${M.COVER_SORT.cmp} perbandingan dan ${M.COVER_SORT.shifts} pergeseran, dan berakhir ${C(list(M.COVER_SORT.a))}.</p>
      <p>Ini adalah AP Computer Science A Unit 4, unit terbesar: <b>30–40%</b> dari bagian pilihan ganda, dan menjadi pokok dua dari empat soal uraian (Data Analysis with ArrayList, dan 2D Array).</p>
      <p>Urutannya: data dan etikanya (4.1–4.2); array: membuat, menelusuri, algoritma standar (4.3–4.5); membaca berkas teks (4.6); kelas pembungkus (4.7); ArrayList (4.8–4.10); array 2D (4.11–4.13); pencarian dan pengurutan (4.14–4.15); serta rekursi, dengan pencarian biner dan merge sort (4.16–4.17).</p>`,
    cam: cam([0, 0.8, 0], 22), lit: 'cArr', look: { p: 0 }, scene: 'cover',
    fig: "Insertion sort pada sebuah array",
  },
  {
    kicker: '4.1–4.2', title: "Himpunan data, dan orang-orang di dalamnya", sub: "privasi, bias, dan kualitas data",
    body: `
      <p class="lede"><b>Himpunan data</b> adalah kumpulan keping informasi tertentu. Untuk menjawab sebuah pertanyaan dengannya, program membaca nilai-nilainya satu per satu dan memproses masing-masing sesuai hasil yang diinginkan.</p>
      <p>Gambar ini adalah himpunan data hipotetis: catatan satu hari dari aplikasi penghitung langkah, ditampilkan sebagai tabel dan sebagai diagram (diagram atau tabel adalah cara yang baik untuk merencanakan algoritma). Untuk mencari rata-rata, program membaca satu catatan sekali waktu: jika nilai steps ada, tambahkan ke total dan tambahkan 1 ke jumlah; di akhir, bagi. ${DR.count} dari ${M.DATA.length} catatan memiliki nilai, totalnya ${DR.total}, sehingga rata-ratanya ${DR.avg} langkah.</p>
      <p><b>Kualitas data.</b> Beberapa himpunan data <b>tidak lengkap</b> atau berisi data yang <b>tidak akurat</b>, dan program yang memakainya dapat bekerja secara keliru atau tidak efisien. Di sini satu catatan tidak memiliki nilainya; program yang menghitungnya sebagai 0 akan melaporkan rata-rata yang lebih rendah.</p>
      <p><b>Bias.</b> Programmer perlu mengetahui bagaimana himpunan data dikumpulkan, dan potensi bias pada cara itu, sebelum memakainya untuk menarik kesimpulan atau melakukan ekstrapolasi. Data ini hanya berasal dari orang yang memakai aplikasi, dan tidak ada orang berusia ${M.DATA_MISSING_AGE}; data ini tidak mengatakan apa pun tentang mereka. <b>Bias algoritmik</b> adalah kesalahan sistemik dan berulang dalam program yang menciptakan hasil tidak adil bagi kelompok pengguna tertentu.</p>
      <p><b>Kesesuaian.</b> Himpunan data yang dikumpulkan untuk satu pertanyaan mungkin tidak memberi jawaban yang benar untuk pertanyaan lain. Langkah yang dicatat pengguna aplikasi dapat menggambarkan hari-hari mereka; data itu tidak dapat memberi tahu seberapa aktif seluruh kota.</p>
      <p><b>Privasi.</b> Mengumpulkan dan menyimpan data pribadi pada sistem komputer membahayakan privasi pribadi. Saat mengembangkan program, programmer sebaiknya berusaha menjaganya: nama-nama di sini dirahasiakan, dan program tidak memerlukan lebih dari langkah yang dirata-ratakannya.</p>`,
    cam: cam([ST.data - 0.45, -1.1, 0], 29), lit: 'dRead', look: { p: 1 }, scene: 'data',
    fig: "Sebuah himpunan data, dibaca satu catatan demi satu",
  },
  {
    kicker: '4.3', title: "Membuat array", sub: "new, length, dan indeks 0 sampai length − 1",
    body: `
      <p class="lede">Sebuah <b>array</b> menyimpan banyak nilai dengan <b>tipe yang sama</b>, baik nilai primitif maupun referensi objek. <b>Panjang</b>-nya ditetapkan ketika dibuat dan tidak dapat berubah.</p>
      ${pre(M.CREATE, i => [`${R.scores.length} elemen, semuanya 0`, '', '', `${R.scores[4]}`, `${R.n}`, R.error][i])}
      <p>Dibuat dengan <b>new</b>, setiap elemen dimulai dari nilai default tipenya: <b>0</b> untuk int, <b>0.0</b> untuk double, <b>false</b> untuk boolean, dan <b>null</b> untuk tipe referensi seperti String. ${C('scores.length')} adalah panjangnya, sebuah atribut (tanpa tanda kurung).</p>
      <p><b>Kurung siku</b> mengakses dan mengubah elemen berdasarkan indeks. Indeks yang valid adalah <b>0 sampai length − 1</b>, termasuk ujungnya: di sini 0 sampai ${R.n - 1}. ${C(`scores[${R.n}]`)} berada melewati ujung dan melempar <b>${R.error}</b>, begitu pula indeks negatif.</p>
      <p><b>Daftar inisialisasi</b> membuat dan mengisi array dalam satu langkah; panjangnya adalah banyaknya nilai:</p>
      ${pre(M.SNIP.init, i => ['', "{null, null, null}", '4', '7', 'null'][i])}`,
    cam: cam([ST.create + 0.9, 0.2, 0], 31), lit: 'crArr', look: { p: 2 }, scene: 'create',
    fig: "new int[5], lalu indeks yang melewati ujung",
  },
  {
    kicker: '4.4', title: "Menelusuri array", sub: "for berindeks, while, dan for yang disempurnakan",
    body: `
      <p class="lede"><b>Penelusuran</b> memakai perulangan untuk mengakses semua elemen array, atau urutan terurut dari sebagian elemen.</p>
      <p>Perulangan <b>for</b> berindeks atau perulangan <b>while</b> menjangkau tiap elemen lewat indeksnya, sehingga dapat mengubah array. Baris atas pada gambar menggandakan setiap elemen ${C(`a = ${list(M.TRAV_A)}`)}, yang menjadi ${C(list(M.TRAV_RUN.a))}. Penelusuran dengan perulangan <b>while</b>, mencetak setiap elemen:</p>
      ${pre(M.SNIP.whileT)}
      <p>Perulangan <b>enhanced for</b>, ${C("for (int v : b)")}, tidak memiliki indeks. Setiap putaran, <b>variabel perulangan enhanced for</b> v diberi <b>salinan</b> elemen berikutnya. Memberi v nilai baru mengubah salinannya, <b>bukan array</b>: setelah perulangan bawah, b masih ${C(list(M.TRAV_RUN.b))}.</p>
      <p>Ketika array menyimpan <b>referensi objek</b>, variabelnya adalah salinan referensi, sehingga memanggil metode padanya dapat mengubah atribut objek. Menugaskan objek baru padanya tetap tidak mengubah apa pun di dalam array. Dengan kelas Score yang ${C('addBonus')}-nya menambah poinnya, dan ${C(`scores`)} berisi Score dengan ${M.SCORE_PTS.join(' and ')} poin:</p>
      ${pre(M.SNIP.objects, i => ['', `Score kini memiliki ${SCORE_AFTER} poin`, '', "array tidak berubah"][i])}
      <p>Setiap perulangan enhanced for dapat ditulis ulang sebagai perulangan for berindeks atau perulangan while; tidak setiap perulangan berindeks dapat ditulis ulang sebagai enhanced for (ia tidak dapat menugaskan ke elemen, atau mengunjungi hanya sebagian indeks).</p>`,
    cam: cam([ST.trav + 0.8, 0.05, 0], 25), lit: 'tvV', look: { p: 3 }, scene: 'trav',
    fig: "for berindeks mengubah array; enhanced for menyalin",
  },
  {
    kicker: '4.5', title: "Algoritma array", sub: "penelusuran standar",
    body: `
      <p class="lede">Segelintir algoritma standar, masing-masing berupa penelusuran, menyelesaikan sebagian besar masalah array. Pada ${C(`int[] a = ${list(M.ALGO_A)};`)}:</p>
      <p><b>Minimum atau maksimum.</b> Mulai dari elemen pertama dan gantilah setiap kali muncul yang lebih besar (atau lebih kecil): gambar menemukan ${M.ALGO_RUN.max}. Mulai dari a[0], bukan dari 0, menjaganya tetap benar untuk data yang semuanya negatif.</p>
      <p><b>Jumlah atau rata-rata.</b> Lakukan casting sebelum membagi, atau pembagian bilangan bulat membuang pecahannya:</p>
      ${pre(M.SNIP.sum, i => i === 3 ? `${S.avg}` : '')}
      <p><b>Paling sedikit satu</b>, <b>semua</b>, dan <b>berapa banyak</b> yang memiliki suatu sifat:</p>
      ${pre([...M.SNIP.any, ...M.SNIP.all, ...M.SNIP.count], i => i === 3 ? `${S.anyNeg}` : i === 7 ? `${S.allPos}` : i === 11 ? `${S.evens}` : '')}
      <p><b>Pasangan berurutan</b> (berhenti satu lebih awal, agar a[i + 1] ada) dan <b>duplikat</b> (bandingkan setiap elemen dengan semua elemen sesudahnya):</p>
      ${pre([...M.SNIP.pairs, ...M.SNIP.dup], i => i === 3 ? `${S.rises}` : i === 8 ? `${S.dup}` : '')}
      <p><b>Menggeser atau merotasi</b>: simpan elemen yang jatuh keluar, geser sisanya satu tempat, lalu letakkan kembali di ujung yang lain. Rotasi ke kiri menghasilkan ${C(list(S.rotL))}:</p>
      ${pre(M.SNIP.rotate)}
      <p><b>Membalik</b>: tukar kedua ujung lalu bergerak ke dalam, sebanyak a.length / 2 pertukaran (${M.ALGO_RUN.swaps} di sini; elemen tengah tetap). Pertukaran memerlukan temp, atau penugasan pertama menimpa nilai sebelum disalin. Gambar berakhir di ${C(list(M.ALGO_RUN.reversed))}.</p>`,
    cam: cam([ST.algo + 0.6, 3.8, 0], 28), lit: 'agArr', look: { p: 4 }, scene: 'algo',
    fig: "Cari maksimum, lalu balikkan",
  },
  {
    kicker: '4.6', title: "Membaca berkas teks", sub: "File, Scanner, dan throws IOException",
    body: `
      <p class="lede"><b>Berkas</b> adalah penyimpanan data yang bertahan ketika program tidak berjalan; program dapat membacanya saat berjalan.</p>
      <p>Berkas dihubungkan ke program dengan kelas <b>File</b> dan <b>Scanner</b>: buat File dengan nama berkas, lalu Scanner dari File itu. Gambar membaca ${C(M.FILE_NAME)}, yang ${M.FILE_LINES.length} barisnya berisi ${M.FILE_TOKENS.length} bilangan, ke dalam sebuah array:</p>
      ${pre(M.SNIP.fileMethod)}
      <p>Berkas mungkin tidak terbuka (namanya bisa salah), dan Java mengharuskan program menyatakan apa yang dilakukan saat itu. Salah satu caranya adalah menambahkan <b>throws IOException</b> pada header metode; jika berkas tidak dapat dibuka, program berhenti. File dan IOException berada di paket <b>java.io</b> (Scanner di java.util), sehingga memerlukan pernyataan import.</p>
      <p><b>hasNext</b> sebagai kondisi perulangan membaca sampai data habis. <b>close</b> berkas ketika selesai.</p>
      ${scanner}
      <p>Satu baris dapat dibaca utuh lalu dipotong dengan ${C('split')}, yang mengembalikan array String berisi potongan di antara kecocokan argumennya; ${C('Integer.parseInt')} mengubah satu potongan menjadi int (4.7):</p>
      ${pre(M.SNIP.split, i => ['', "{\"Ada\", \"90\"}", '', '90'][i])}
      <p>Di luar kursus dan ujian: masukan dari papan ketik; kode yang memakai nextLine dan metode Scanner lain pada sumber masukan yang sama (perbedaan penanganan spasi kosongnya perlu disesuaikan); dan sifat khusus ekspresi reguler yang diterima split.</p>`,
    cam: cam([ST.file - 0.5, 3.3, 0], 36), lit: 'flArr', look: { p: 5 }, scene: 'file',
    fig: "Token dari berkas ke dalam array",
  },
  {
    kicker: '4.7', title: "Kelas pembungkus", sub: "Integer, Double, autoboxing, dan unboxing",
    body: `
      <p class="lede"><b>Integer</b> dan <b>Double</b> adalah kelas yang objeknya masing-masing menyimpan satu int atau satu double. Keduanya berada di <b>java.lang</b>, sehingga tidak perlu import.</p>
      ${pre(M.WRAP_CODE, i => ['autoboxing', 'unboxing', `Integer baru, ${M.WRAP_RUN.x}`][i])}
      <p><b>Autoboxing</b> adalah konversi otomatis oleh kompilator dari int menjadi Integer, atau double menjadi Double. Terjadi ketika nilai primitif ditugaskan ke variabel kelas pembungkus, atau diteruskan ke metode yang mengharapkan kelas pembungkus. <b>Unboxing</b> adalah kebalikannya, ketika objek pembungkus ditugaskan ke variabel primitif atau diteruskan ke metode yang mengharapkan primitif.</p>
      <p>Objek Integer dan Double bersifat <b>imutabel</b>: setelah dibuat, tidak dapat diubah. ${C("x = x + 1")} tidak mengubah objek yang dirujuk x. Ia melakukan unboxing ${M.WRAP_RUN.y}, menambah 1, dan membungkus Integer <b>baru</b> ${M.WRAP_RUN.x}; x kini merujuk ke sana, dan objek lama (abu-abu) tidak tersentuh. y adalah salinan nilai, dan masih ${M.WRAP_RUN.y}.</p>
      <p>Koleksi seperti ArrayList hanya menyimpan referensi objek, itulah sebabnya kelas pembungkus penting: ${C("ArrayList<Integer>")} menerima int lewat autoboxing dan mengembalikannya lewat unboxing. Dua metode kelas mengubah String menjadi bilangan:</p>
      ${pre(M.SNIP.parse, i => ['42', '2.5', '', 'autoboxed', "unboxed: 42"][i])}`,
    cam: cam([ST.wrap - 0.55, 0.45, 0], 22), lit: 'wpObj', look: { p: 6 }, scene: 'wrap',
    fig: "Boxing, unboxing, dan Integer baru",
  },
  {
    kicker: '4.8', title: "Metode ArrayList", sub: "daftar yang tumbuh dan menyusut",
    body: `
      <p class="lede"><b>ArrayList</b> ukurannya dapat berubah (mutable): elemen dapat ditambah dan dihapus, dan ia tumbuh serta menyusut menyesuaikan. Ia menyimpan <b>referensi objek</b>, tidak pernah primitif.</p>
      ${pre(M.ALIST_CODE, i => ['', '', '', '', '', `old adalah "${M.ALIST_RUN.old}"`, `gone adalah "${M.ALIST_RUN.gone}"`][i])}
      <p>${C('ArrayList()')} membuat daftar kosong. <b>Parameter tipe</b> pada ${C("ArrayList<E>")} menentukan tipe elemen, dan karenanya tipe parameter dan nilai kembalian metode: ${C("ArrayList<String>")} membiarkan kompilator menangkap, saat kompilasi, kesalahan yang oleh ${C('ArrayList')} biasa akan dibiarkan sampai waktu proses. ArrayList berada di <b>java.util</b>: ${C("import java.util.ArrayList;")}</p>
      <p>Indeks berjalan dari <b>0 sampai size() − 1</b>. Pada gambar, ${C('add(1, "Bo")')} menggeser Lin dan Raj ke kanan untuk memberi ruang; ${C('set')} mengganti tanpa menggeser apa pun dan mengembalikan elemen yang diganti; ${C('remove(0)')} menutup celah dengan menggeser semuanya ke kiri dan mengembalikan yang dihapusnya. Daftar berakhir ${C(brk(M.ALIST_RUN.list))}, size ${M.ALIST_RUN.size}.</p>
      ${methods}
      <p>Ukuran array adalah ${C('a.length')}, ukuran String adalah ${C('s.length()')}, dan ukuran ArrayList adalah ${C('list.size()')}.</p>`,
    cam: cam([ST.alist + 0.2, 3.6, 0], 29), lit: 'alList', look: { p: 7 }, scene: 'alist',
    fig: "Tambah, sisip, set, dan hapus",
  },
  {
    kicker: '4.9', title: "Menelusuri ArrayList", sub: "dan menghapus tanpa melewatkan",
    body: `
      <p class="lede">ArrayList ditelusuri seperti array, dengan ${C('size()')} untuk panjang dan ${C('get(i)')} untuk elemen. Penelusuran dapat memakai iterasi (perulangan) atau rekursi (4.16).</p>
      <p>Menghapus saat penelusuran memerlukan kehati-hatian. ${C('remove(i)')} menggeser setiap elemen berikutnya satu tempat ke kiri, sehingga elemen berikutnya mendarat di indeks i, dan ${C('i++')} perulangan melangkahinya tanpa memeriksanya. Baris atas menghapus bilangan genap dari ${C(brk(M.SKIP_A))} sambil maju: ${M.SKIP_F.skipped.join(' and ')} bergeser ke tempat yang baru diperiksa dan tidak pernah dilihat, dan daftar berakhir ${C(brk(M.SKIP_F.list))}, masih berisi bilangan genap.</p>
      ${pre(M.SKIP_FWD, i => i === 2 ? `melewatkan elemen berikutnya` : '')}
      <p>Dua perbaikan. Telusuri <b>mundur</b>: penghapusan hanya menggeser elemen yang sudah diperiksa (baris bawah, berakhir ${C(brk(M.SKIP_B.list))}). Atau maju, tetapi <b>majukan i hanya ketika tidak ada yang dihapus</b>:</p>
      ${pre(M.SNIP.removeWhile, i => i === 7 ? brk(M.SKIP_B.list) : '')}
      <p>Indeks di luar 0 sampai size() − 1 melempar <b>IndexOutOfBoundsException</b>. Dan mengubah ukuran ArrayList saat menelusurinya dengan perulangan <b>enhanced for</b> dapat melempar <b>ConcurrentModificationException</b>: dalam perulangan enhanced for, jangan menambah atau menghapus elemen.</p>`,
    cam: cam([ST.skip - 0.5, 0.55, 0], 28), lit: 'skF', look: { p: 8 }, scene: 'skip',
    fig: "Menghapus sambil maju melewatkan; mundur tidak",
  },
  {
    kicker: '4.10', title: "Algoritma ArrayList", sub: "menyisip, menghapus, dan dua koleksi sekaligus",
    body: `
      <p class="lede">Setiap algoritma array standar (4.5) bekerja pada ArrayList, dengan get, set, dan size(). Dua hal lain wajar bagi daftar: <b>menyisipkan</b> dan <b>menghapus</b> elemen.</p>
      ${pre(M.INSERT_CODE)}
      <p>Gambar menjaga daftar tetap berurutan. Untuk menyisipkan ${M.INSERT_VALS[0]} ke dalam ${C(brk(M.INSERT_START))}, i bergerak melewati setiap elemen yang lebih kecil darinya dan berhenti di ${M.INSERT_RUN.at[0]}; ${C(`add(${M.INSERT_RUN.at[0]}, ${M.INSERT_VALS[0]})`)} menggeser yang lebih besar ke kanan. ${M.INSERT_VALS[1]} lebih besar dari semuanya, sehingga i mencapai size() dan ia ditambahkan di akhir: ${C('add(size(), val)')} diizinkan, karena indeks add boleh 0 sampai size. Daftar berakhir ${C(brk(M.INSERT_RUN.list))}.</p>
      <p>Urutan pengujian penting: ${C("i < list.size()")} diperiksa lebih dulu, sehingga ${C('list.get(i)')} tidak pernah dipanggil dengan i sama dengan size() (evaluasi hubung singkat).</p>
      <p>Beberapa algoritma menelusuri <b>beberapa koleksi sekaligus</b>, dengan satu indeks untuk semuanya. Di sini dua array paralel, ${C(`names = ${list(M.PAR_NAMES.map(s => `"${s}"`))}`)} dan ${C(`scores = ${list(M.PAR_SCORES)}`)}, membangun daftar siapa yang lulus:</p>
      ${pre(M.SNIP.parallel, i => i === 3 ? brk(M.PAR_RUN) : '')}
      <p>Inilah bentuk soal uraian tentang analisis data dengan ArrayList: telusuri, uji, dan bangun atau ubah sebuah daftar.</p>`,
    cam: cam([ST.insert - 0.4, 2.85, 0], 29), lit: 'inList', look: { p: 9 }, scene: 'insert',
    fig: "Sisipkan secara berurutan",
  },
  {
    kicker: '4.11', title: "Array 2D", sub: "array dari array",
    body: `
      <p class="lede"><b>Array 2D</b> disimpan sebagai <b>array dari array</b>: array luar yang elemennya adalah referensi ke array baris. Ia dibuat dan diindeks mirip array 1D, ukurannya ditetapkan saat dibuat, dan dapat menyimpan primitif atau referensi objek.</p>
      ${pre(M.GRID_CODE, i => ["3 baris berisi 4 nol", '', "baris yang sama, bukan salinan", "grid[1][0] juga 5", `${G.r}`, `${G.c}`][i])}
      <p><b>[row][col]</b> mengakses dan mengubah satu elemen: pada ujian indeks pertama adalah baris dan yang kedua kolom. Satu pasang kurung siku, ${C('grid[1]')}, adalah satu baris utuh, sebuah array 1D. Karena merupakan referensi ke baris itu, mengubah ${C('row[0]')} mengubah ${C('grid[1][0]')}.</p>
      <p><b>grid.length</b> adalah banyaknya baris, ${G.r}; <b>grid[0].length</b> banyaknya kolom, ${G.c}. Indeks baris yang valid adalah 0 sampai ${G.r - 1}, indeks kolom 0 sampai ${G.c - 1}; selain itu melempar ArrayIndexOutOfBoundsException. Elemen yang dibuat dengan new mendapat nilai default yang sama dengan array 1D.</p>
      <p>Daftar inisialisasi adalah daftar dari daftar baris:</p>
      ${pre(M.SNIP.init2D, i => ['', '{1, 2, 3}', '4', '2 3'][i])}
      <p>Hanya array 2D persegi panjang (setiap baris sama panjang) yang termasuk dalam kursus.</p>`,
    cam: cam([ST.grid - 0.2, 1.4, 0], 27), lit: 'grOuter', look: { p: 10 }, scene: 'grid',
    fig: "Baris-baris yang direferensikan dari array luar",
  },
  {
    kicker: '4.12', title: "Menelusuri array 2D", sub: "urutan baris-utama dan kolom-utama",
    body: `
      <p class="lede"><b>Perulangan bersarang</b> menelusuri array 2D: satu perulangan memilih baris atau kolom, yang lain berjalan sepanjangnya.</p>
      <p><b>Urutan baris-utama</b> melintasi setiap baris bergantian: perulangan luar memilih baris. <b>Urutan kolom-utama</b> menuruni setiap kolom: perulangan luar memilih kolom. Pada grid 1 sampai ${M.ORDER_RUN.row.length} dalam gambar:</p>
      <table class="data"><tr><th>urutan</th><th>mencetak</th></tr><tr><td>baris-utama</td><td>${C(M.ORDER_RUN.row.join(' '))}</td></tr><tr><td>kolom-utama</td><td>${C(M.ORDER_RUN.col.join(' '))}</td></tr></table>
      <p>Pada keduanya, indeks baris berpasangan dengan ${C('g.length')} dan indeks kolom dengan ${C('g[0].length')}, dan aksesnya tetap ${C('g[r][c]')}; hanya perulangan mana yang di luar yang berubah. Urutan lain yang terdefinisi unik (satu kolom, diagonal, tepi) adalah perulangan bersarang atau tunggal sejenis.</p>
      <p>Dengan perulangan <b>enhanced for</b>, variabel luar adalah satu baris, sehingga tipenya ${C('int[]')}; variabel dalam adalah satu elemen, sebuah ${C('int')}. Ini selalu baris-utama:</p>
      ${pre(M.SNIP.enhanced2D, i => i === 3 ? `${M.ORDER_RUN.row.reduce((a, b) => a + b, 0)}` : '')}
      <p>Seperti pada 1D, menugaskan nilai ke variabel perulangan enhanced for tidak mengubah array.</p>`,
    cam: cam([ST.order - 0.7, 0.3, 0], 37), lit: 'orRow', look: { p: 11 }, scene: 'order',
    fig: "Baris-utama dan kolom-utama",
  },
  {
    kicker: '4.13', title: "Algoritma array 2D", sub: "satu baris, satu kolom, atau seluruh grid",
    body: `
      <p class="lede">Semua algoritma standar berlaku juga pada 2D, untuk seluruh array atau baris, kolom, atau bagian tertentu darinya: minimum atau maksimum, jumlah atau rata-rata, paling sedikit satu, semua, berapa banyak, pasangan berurutan, duplikat, menggeser atau merotasi baris atau kolom, dan membaliknya.</p>
      <p>Gambar menjumlahkan setiap kolom, secara kolom-utama. Array sums memiliki satu slot per kolom, sehingga dibuat dengan ${C('grid[0].length')}:</p>
      ${pre(M.GSUM_CODE, i => i === 3 ? `sums adalah ${list(M.GSUM_RUN)}` : '')}
      <p>Untuk satu baris, tetapkan indeks baris dan ulangi sepanjang kolom. Maksimum baris ${C('r')} (di sini baris 1, ${C(list(M.GSUM_G[1]))}):</p>
      ${pre(M.SNIP.rowMax, i => i === 3 ? `${Math.max(...M.GSUM_G[1])}` : '')}
      <p>Untuk satu kolom, tetapkan kolomnya dan ulangi sepanjang baris, sampai ${C('grid.length')}. Menukar kedua batas adalah bug 2D klasik: melempar ArrayIndexOutOfBoundsException pada grid yang tidak persegi, dan bersembunyi pada grid yang persegi, tempat kedua panjang itu sama.</p>
      <p>Inilah soal uraian tentang array 2D: telusuri seluruh atau sebagian grid lalu hitung, periksa, atau susun ulang.</p>`,
    cam: cam([ST.gsum - 1.1, 1.15, 0], 31), lit: 'gsSums', look: { p: 12 }, scene: 'gsum',
    fig: "Jumlah tiap kolom",
  },
  {
    kicker: '4.14', title: "Pencarian linear", sub: "periksa setiap elemen bergantian",
    body: `
      <p class="lede"><b>Pencarian linear</b> memeriksa setiap elemen secara berurutan sampai menemukan nilai yang diinginkan atau telah memeriksa semuanya. Ia bekerja pada array atau ArrayList, terurut atau tidak, dan dapat dimulai dari kedua ujung.</p>
      ${pre(M.LINEAR_CODE)}
      <p>Pada gambar, ${C(`arr = ${list(M.LIN_A)}`)}. Mencari ${M.LIN_T[0]} mengembalikan ${LIN[0].at} setelah ${LIN[0].cmp} perbandingan. Mencari ${M.LIN_T[1]}, yang tidak ada, memeriksa semua ${LIN[1].cmp} elemen dan mengembalikan −1.</p>
      <p>${C("return -1")} berada setelah perulangan: pencarian baru dapat mengatakan “tidak ditemukan” setelah semua elemen diperiksa. Menaruhnya di else di dalam perulangan mengembalikan −1 pada ketidakcocokan pertama.</p>
      <p>Pada <b>array 2D</b>, akses setiap baris, lalu cari di baris itu:</p>
      ${pre(M.SNIP.search2D)}`,
    cam: cam([ST.linear - 0.3, 2.75, 0], 32), lit: 'lnArr', look: { p: 13 }, scene: 'linear',
    fig: "Pencarian linear: ditemukan, lalu tidak ditemukan",
  },
  {
    kicker: '4.15', title: "Selection sort dan insertion sort", sub: "dua cara mengurutkan sebuah daftar",
    body: `
      <p class="lede">Selection sort dan insertion sort adalah algoritma pengurutan iteratif untuk array atau ArrayList. Keduanya menumbuhkan bagian terurut dari kiri, satu elemen per putaran.</p>
      <p><b>Selection sort</b> berulang kali <b>memilih elemen terkecil</b> dari bagian yang belum terurut dan menukarnya ke posisinya yang benar dan <b>final</b> di ujung bagian terurut (atau memilih yang terbesar, mengisi dari kanan).</p>
      ${pre(M.SELECTION)}
      <p><b>Insertion sort</b> mengambil elemen berikutnya dari bagian yang belum terurut dan <b>menyisipkannya</b> ke posisinya yang benar, tetapi belum tentu final, dalam bagian terurut, dengan menggeser elemen terurut ke kanan untuk memberi ruang (kodenya ada di halaman pertama).</p>
      <p>Gambar menjalankan keduanya pada ${C(list(M.SORT_A))}. Selection sort selalu melakukan n(n − 1)/2 perbandingan, ${M.SEL_RUN.cmp} untuk ${M.SORT_A.length} elemen, bagaimanapun data awalnya. Insertion sort melakukan ${M.INS_RUN.cmp}: ia berhenti membandingkan begitu menemukan tempat kunci, sehingga pada data yang sudah hampir berurutan ia bekerja jauh lebih ringan.</p>
      ${passTable}
      <p>Soal ujian sering menampilkan array setelah beberapa putaran dan bertanya itu pengurutan yang mana. Setelah putaran selection sort, bagian terurut berisi nilai terkecil secara keseluruhan; setelah putaran insertion sort, ia berisi nilai-nilai pertama, secara berurutan.</p>
      <p>Hanya selection sort, insertion sort, dan merge sort (4.17) yang termasuk dalam kursus.</p>`,
    cam: cam([ST.sorts - 0.4, -1.75, 0], 29), lit: 'soIns', look: { p: 14 }, scene: 'sorts',
    fig: "Selection sort di atas, insertion sort di bawah",
  },
  {
    kicker: '4.16', title: "Rekursi", sub: "metode yang memanggil dirinya sendiri",
    body: `
      <p class="lede">Sebuah <b>metode rekursif</b> memanggil dirinya sendiri. Metode ini memiliki setidaknya satu <b>kasus dasar</b>, yang menghentikan rekursi, dan setidaknya satu <b>panggilan rekursif</b>. Rekursi adalah bentuk pengulangan yang lain.</p>
      ${pre(M.SUMTO)}
      <p>Setiap panggilan memiliki <b>kumpulan variabel lokalnya sendiri</b>, termasuk parameternya. Gambar menumpuk satu frame untuk setiap panggilan: ${C(`sumTo(${M.SUM_N})`)} memanggil ${C(`sumTo(${M.SUM_N - 1})`)} lalu menunggu, begitu seterusnya sampai ${C('sumTo(0)')}, kasus dasar, yang mengembalikan 0 tanpa memanggil lagi. Setelah itu setiap frame yang menunggu selesai satu per satu, menambahkan n miliknya sendiri ke nilai yang kembali: ${C(`sumTo(${M.SUM_N})`)} adalah ${M.SUM_RES}.</p>
      <p>Nilai parameter menggambarkan kemajuan rekursi, seperti variabel kendali perulangan menggambarkan kemajuan sebuah perulangan. Di sini n berubah ${Array.from({ length: M.SUM_N + 1 }, (_, k) => M.SUM_N - k).join(', ')}: setiap panggilan satu langkah lebih dekat ke kasus dasar. Panggilan yang tidak pernah mencapai kasus dasar akan terus berrekursi sampai program kehabisan memori untuk frame.</p>
      <p>Setiap solusi rekursif dapat ditulis secara iteratif, dan sebaliknya. Penjumlahan yang sama sebagai perulangan:</p>
      ${pre(M.SNIP.sumToLoop, i => i === 2 ? `${M.SUM_RES} saat n adalah ${M.SUM_N}` : '')}
      <p>Pada ujian, rekursi dibaca dan ditelusuri, bukan ditulis: <b>menulis kode rekursif berada di luar kursus dan ujian</b>. Untuk menelusurinya, tuliskan setiap panggilan beserta parameternya, temukan kasus dasar, lalu telusuri kembali ke atas.</p>`,
    cam: cam([ST.stack - 1.25, 0.3, 0], 27), lit: 'stStack', look: { p: 15 }, scene: 'stack',
    fig: "Tumpukan panggilan untuk sumTo(4)",
  },
  {
    kicker: '4.17', title: "Pencarian biner", sub: "bagi dua array terurut di setiap panggilan",
    body: `
      <p class="lede"><b>Pencarian biner</b> membutuhkan data dalam <b>urutan terurut</b>. Pencarian dimulai dari elemen tengah dan menyingkirkan setengah dari array atau ArrayList di setiap panggilan rekursif, sampai nilainya ditemukan atau semuanya sudah disingkirkan.</p>
      ${pre(M.BINARY)}
      <p>Dipanggil sebagai ${C('search(a, target, 0, a.length - 1)')} pada ${M.BIN_A.length} nilai terurut di gambar. Untuk ${M.BIN_T[0]}: mid adalah ${BIN[0].calls.map(c => c.mid).join(', then ')}, dan metode mengembalikan ${BIN[0].at} setelah ${BIN[0].calls.length} panggilan. Untuk ${M.BIN_T[1]}, yang tidak ada: mid adalah ${BIN[1].calls.filter(c => c.mid !== null).map(c => c.mid).join(', ')}, lalu low melewati high dan panggilan ke-${BIN[1].calls.length} mengembalikan −1. Pencarian linear akan memeriksa ${LIN_ALL} elemen untuk menyatakan “tidak ditemukan”.</p>
      <p>${C("(low + high) / 2")} adalah pembagian bilangan bulat, sehingga mid dibulatkan ke bawah. Pencarian biner biasanya lebih efisien daripada pencarian linear: setiap perbandingan membagi dua sisa data. Pencarian ini dapat ditulis secara iteratif atau rekursif:</p>
      ${pre(M.SNIP.binIter)}
      <p>Rekursi dapat menelusuri <b>String, array, dan ArrayList</b>: tangani bagian pertama, dan biarkan panggilan rekursif menangani sisanya. Contoh ini menghitung huruf x dalam sebuah String; ${C(`countX("${M.COUNTX_S}")`)} mengembalikan ${M.COUNTX_RUN}:</p>
      ${pre(M.SNIP.countX)}
      <p>Hanya pencarian linear dan pencarian biner yang termasuk dalam kursus.</p>`,
    cam: cam([ST.bsearch - 1.1, 5.15, 0], 33), lit: 'bsArr', look: { p: 16 }, scene: 'bsearch',
    fig: "Pencarian biner, panggilan demi panggilan",
  },
  {
    kicker: '4.17', title: "Merge sort", sub: "bagi, lalu gabungkan",
    body: `
      <p class="lede"><b>Merge sort</b> adalah algoritma pengurutan rekursif untuk array atau ArrayList. Algoritma ini berulang kali membagi array menjadi subarray yang lebih kecil sampai masing-masing hanya memiliki satu elemen, lalu menggabungkan kembali subarray yang sudah terurut itu, secara berurutan, menjadi array akhir yang terurut.</p>
      <p>Subarray dengan satu elemen sudah terurut: itulah kasus dasarnya. Menggabungkan dua subarray terurut hanya membutuhkan elemen terdepannya: ambil yang lebih kecil, lanjut, ulangi. Gambar mengurutkan ${C(list(M.MERGE_A))}:</p>
      <table class="data"><tr><th>tahap</th><th>subarray</th></tr>${M.MERGE_RUN.levels.map((L, k) => `<tr><td>${k ? `digabung menjadi ${L[0].length}` : "dibagi menjadi 1"}</td><td>${C(L.map(g => list(g)).join(' '))}</td></tr>`).join('')}</table>
      <p>Salah satu cara menuliskannya (langkah penggabungan memakai array sementara):</p>
      ${pre(M.SNIP.mergeSort)}
      <p>Soal ujian menanyakan hasil suatu langkah: subarray apa yang ada setelah pembagian, atau isi array setelah penggabungan tertentu. Merge sort biasanya jauh lebih cepat daripada selection sort atau insertion sort pada data besar, dengan konsekuensi memakai array tambahan. Algoritma pengurutan selain selection sort, insertion sort, dan merge sort berada di luar kursus.</p>`,
    cam: cam([ST.merge, 0.1, 0], 32, -3, 4), lit: 'mgTree', look: { p: 17 }, scene: 'merge',
    fig: "Merge sort: bagi, lalu gabungkan",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cArr: { text: `Array int berisi ${M.COVER.length}, diurutkan di tempat dengan insertion sort: merah adalah kunci yang sedang ditempatkan, biru bagian yang sudah terurut.`, facts: s => [['now', M.at(s, 'cover').cur.ro], ["total perbandingan", M.COVER_SORT.cmp], ["total pergeseran", M.COVER_SORT.shifts]] },
  dTable: { text: "Himpunan data hipotetis: satu rekaman per pengguna, nama dirahasiakan. Setiap baris adalah satu data yang dibaca program.", facts: () => [['records', M.DATA.length], ["dengan nilai steps", DR.count]] },
  dBars: { text: "Nilai yang sama dalam bentuk grafik. Grafik atau tabel membantu merencanakan algoritma sebelum menulisnya.", facts: () => [['largest', Math.max(...M.DATA.filter(d => d.steps !== null).map(d => d.steps))], ['smallest', Math.min(...M.DATA.filter(d => d.steps !== null).map(d => d.steps))]] },
  dGap: { text: `Tidak ada seorang pun berusia ${M.DATA_MISSING_AGE} dalam data: kesimpulan tentang mereka, atau tentang semua orang, tidak dapat ditarik dari data ini.`, facts: () => [["rekaman untuk kelompok ini", 0]] },
  dRead: { text: "Rekaman yang sedang dibaca. Nilai diakses satu per satu dan diproses: ditambahkan ke total dan dihitung, atau dilewati jika tidak ada.", facts: s => { const k = M.dataAt(s), st = k >= 0 ? DR.steps[Math.min(k, M.DATA.length - 1)] : { total: 0, count: 0 }; return [['total', st.total], ['count', st.count], ["rata-rata di akhir", DR.avg]]; } },
  crArr: { text: "new int[5]: lima elemen, masing-masing 0 sampai diberi nilai. Indeks valid 0 sampai 4.", facts: nowFacts('create') },
  crN: { text: "n = scores.length: atribut length, tetap sejak array dibuat.", facts: () => [['scores.length', R.n], ["indeks valid terakhir", R.n - 1]] },
  crDef: { text: "Nilai default yang diberikan new untuk setiap tipe elemen.", facts: () => M.DEFAULTS.map(([t, v]) => [t, v]) },
  tvA: { text: "Perulangan berindeks menjangkau a[i], yaitu elemen itu sendiri, sehingga a[i] = a[i] * 2 mengubah array.", facts: () => [['before', list(M.TRAV_A)], ['after', list(M.TRAV_RUN.a)]] },
  tvB: { text: "Perulangan for yang disempurnakan (enhanced for) memberi v salinan setiap elemen; b tidak pernah berubah.", facts: () => [['before', list(M.TRAV_A)], ['after', list(M.TRAV_RUN.b)]] },
  tvV: { text: "Variabel perulangan for yang disempurnakan: salinan elemen saat ini. Menggandakannya hanya menggandakan salinannya.", facts: nowFacts('trav') },
  agArr: { text: "Array a, ditelusuri menurut indeks: sekali untuk mencari nilai maksimum, sekali untuk membaliknya.", facts: nowFacts('algo') },
  agMax: { text: "max dimulai dari a[0] dan diganti setiap kali muncul elemen yang lebih besar.", facts: () => [['maximum', M.ALGO_RUN.max]] },
  agTemp: { text: "temp menyimpan satu nilai selama penukaran, sehingga penugasan pertama tidak menghilangkannya.", facts: () => [["penukaran untuk membalik", M.ALGO_RUN.swaps]] },
  flArr: { text: "scores, diisi dari berkas satu nextInt() pada satu waktu.", facts: nowFacts('file') },
  flSheet: { text: `${M.FILE_NAME}: berkas teks berisi token yang dipisahkan spasi, dibaca berurutan.`, facts: () => [['lines', M.FILE_LINES.length], ['tokens', M.FILE_TOKENS.length]] },
  wpX: { text: "Variabel Integer menyimpan referensi ke objek Integer (panah), bukan angkanya sendiri.", facts: () => [["x di akhir", M.WRAP_RUN.x]] },
  wpY: { text: "Variabel int menyimpan nilainya sendiri. Unboxing menyalin 5 ke dalamnya.", facts: () => [['y', M.WRAP_RUN.y]] },
  wpObj: { text: "Objek Integer. Imutabel: x + 1 membuat objek baru, dan objek lama tidak berubah.", facts: nowFacts('wrap') },
  alList: { text: "Sebuah ArrayList<String>: ukurannya berubah saat elemen ditambah dan dihapus, dan elemen sesudahnya bergeser.", facts: nowFacts('alist') },
  alVars: { text: "set dan remove mengembalikan elemen yang sebelumnya ada di indeks itu.", facts: () => [["set mengembalikan", `"${M.ALIST_RUN.old}"`], ["remove mengembalikan", `"${M.ALIST_RUN.gone}"`]] },
  skF: { text: "Maju: setelah remove(i), elemen berikutnya berada di i, dan i++ melewatinya tanpa diperiksa.", facts: () => [['result', brk(M.SKIP_F.list)], ["tidak pernah diperiksa", M.SKIP_F.skipped.join(', ')]] },
  skB: { text: "Mundur: remove(i) hanya menggeser elemen yang sudah diperiksa, sehingga tidak ada yang terlewat.", facts: () => [['result', brk(M.SKIP_B.list)]] },
  inList: { text: "Daftar yang dijaga tetap menaik: setiap nilai ditambahkan pada indeks pertama yang elemennya tidak lebih kecil.", facts: nowFacts('insert') },
  inVal: { text: "Nilai yang disisipkan.", facts: () => M.INSERT_VALS.map((v, k) => [`${v} ditambahkan di`, M.INSERT_RUN.at[k]]) },
  grOuter: { text: "Array luar: grid.length elemen, masing-masing referensi ke satu baris.", facts: () => [['grid.length', G.r]] },
  grRows: { text: "Setiap baris adalah int[] dengan panjang grid[0].length.", facts: () => [['grid[0].length', G.c], ['grid[1]', list(G.grid[1])]] },
  grRow: { text: "row = grid[1] menyalin referensi, jadi row dan grid[1] adalah array yang sama.", facts: () => [['row', list(G.grid[1])]] },
  orRow: { text: "Urutan baris-utama: perulangan luar memilih baris; menyusuri setiap baris secara bergantian.", facts: () => [['prints', M.ORDER_RUN.row.join(' ')]] },
  orCol: { text: "Urutan kolom-utama: perulangan luar memilih kolom; menurun di setiap kolom secara bergantian.", facts: () => [['prints', M.ORDER_RUN.col.join(' ')]] },
  gsGrid: { text: "Grid 3 × 4, dibaca menurun di setiap kolom.", facts: nowFacts('gsum') },
  gsSums: { text: "sums[c] menjumlahkan kolom c.", facts: () => [['sums', list(M.GSUM_RUN)]] },
  lnArr: { text: "Diperiksa satu per satu dari indeks 0; elemen yang sudah disingkirkan menggelap.", facts: nowFacts('linear') },
  lnT: { text: "Nilai yang dicari.", facts: () => M.LIN_T.map((t, k) => [`${t}`, `mengembalikan ${LIN[k].at} setelah ${LIN[k].cmp} perbandingan`]) },
  soSel: { text: "Selection sort: elemen terkecil yang tersisa (merah) ditukar ke tempat akhirnya.", facts: () => [['comparisons', M.SEL_RUN.cmp], ['sorted', list(M.SEL_RUN.a)]] },
  soIns: { text: "Insertion sort: kunci (merah) diangkat, elemen terurut yang lebih besar bergeser ke kanan, dan kunci jatuh ke tempatnya.", facts: () => [['comparisons', M.INS_RUN.cmp], ['shifts', M.INS_RUN.shifts]] },
  stStack: { text: "Satu frame untuk setiap panggilan, masing-masing dengan n sendiri. Panggilan menumpuk sampai kasus dasar, lalu kembali dalam urutan terbalik.", facts: nowFacts('stack') },
  stRet: { text: "Nilai yang dikembalikan panggilan yang selesai, diteruskan ke panggilan yang menunggu di bawahnya.", facts: () => [[`sumTo(${M.SUM_N})`, M.SUM_RES]] },
  bsArr: { text: "Terurut. Setiap panggilan membandingkan a[mid] dan menyingkirkan setengah dari sisa data (menggelap).", facts: nowFacts('bsearch') },
  bsT: { text: "Nilai yang dicari.", facts: () => M.BIN_T.map((t, k) => [`${t}`, `returns ${BIN[k].at}`]) },
  mgTree: { text: "Merge sort: bagi sampai elemen tunggal, lalu gabungkan pasangan runtun terurut ke atas.", facts: s => [['now', M.at(s, 'merge').cur.ro], ['sorted', list(M.MERGE_RUN.a)]] },
};

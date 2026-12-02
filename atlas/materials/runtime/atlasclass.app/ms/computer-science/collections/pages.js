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
const passTable = `<table class="data"><tr><th>selepas laluan</th><th>isihan pemilihan</th><th>isihan sisipan</th></tr>${M.SEL_RUN.passes.map((p, k) => `<tr><td>${k + 1}</td><td>${C(list(p))}</td><td>${C(list(insPasses[k]))}</td></tr>`).join('')}</table>`;
const methods = `<table class="data"><tr><th>kaedah</th><th>fungsinya</th></tr>
  <tr><td>${C("int size()")}</td><td>bilangan elemen</td></tr>
  <tr><td>${C("boolean add(E obj)")}</td><td>menambah obj pada hujung; memulangkan true</td></tr>
  <tr><td>${C("void add(int index, E obj)")}</td><td>menyisipkan obj pada index (0 ≤ index ≤ size), mengalihkan elemen pada index dan lebih tinggi ke kanan; size bertambah 1</td></tr>
  <tr><td>${C("E get(int index)")}</td><td>memulangkan elemen pada index</td></tr>
  <tr><td>${C("E set(int index, E obj)")}</td><td>menggantikan elemen pada index dengan obj; memulangkan elemen yang ada di situ</td></tr>
  <tr><td>${C("E remove(int index)")}</td><td>membuang elemen pada index, mengalihkan elemen di atasnya ke kiri; size berkurang 1; memulangkan elemen yang dibuang</td></tr></table>`;
const scanner = `<table class="data"><tr><th>ahli</th><th>fungsinya</th></tr>
  <tr><td>${C('File(String pathname)')}</td><td>File untuk fail yang dinamakan</td></tr>
  <tr><td>${C('Scanner(File f)')}</td><td>Scanner yang membaca fail itu</td></tr>
  <tr><td>${C("int nextInt()")}, ${C("double nextDouble()")}, ${C("boolean nextBoolean()")}</td><td>int, double atau boolean seterusnya; ${C('InputMismatchException')} jika token seterusnya bukan jenis itu</td></tr>
  <tr><td>${C("String next()")}</td><td>token seterusnya, sebagai String</td></tr>
  <tr><td>${C("String nextLine()")}</td><td>baki baris semasa (boleh jadi rentetan kosong sejurus selepas kaedah Scanner yang lain)</td></tr>
  <tr><td>${C("boolean hasNext()")}</td><td>true jika ada token lain untuk dibaca</td></tr>
  <tr><td>${C("void close()")}</td><td>menutup scanner, dan fail</td></tr></table>`;
const R = M.CREATE_RUN, DR = M.DATA_RUN, G = M.GRID_RUN;
const SCORE_AFTER = M.SCORE_PTS.map(p => p + M.SCORE_BONUS).join(' and '), LIN_ALL = M.BIN_A.length;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Koleksi data", sub: "tatasusunan, ArrayList, carian dan isihan",
    body: `
      <p class="lede"><b>Koleksi</b> menyimpan banyak nilai berkaitan di bawah satu nama: <b>tatasusunan 1D</b>, <b>ArrayList</b>, atau <b>tatasusunan 2D</b>. Setiap nilai, satu <b>elemen</b>, dicapai melalui <b>indeks</b>nya, bermula dari 0.</p>
      <p>Rajah ini ialah ${C(`int[] a = ${list(M.COVER)};`)} yang sedang diisih dengan <b>isihan sisipan</b>: elemen seterusnya (merah) diangkat keluar, bahagian yang telah diisih (biru) beralih ke kanan untuk membuka lubang, dan elemen itu jatuh masuk. Mengisih ${M.COVER.length} nilai ini mengambil ${M.COVER_SORT.cmp} perbandingan dan ${M.COVER_SORT.shifts} anjakan, dan berakhir ${C(list(M.COVER_SORT.a))}.</p>
      <p>Ini ialah Unit 4 AP Sains Komputer A, unit terbesar: <b>30–40%</b> daripada bahagian aneka pilihan, dan subjek bagi dua daripada empat soalan respons bebas (Analisis Data dengan ArrayList, dan Tatasusunan 2D).</p>
      <p>Urutannya: data dan etikanya (4.1–4.2); tatasusunan: mencipta, melintas, algoritma piawai (4.3–4.5); membaca fail teks (4.6); kelas pembungkus (4.7); ArrayList (4.8–4.10); tatasusunan 2D (4.11–4.13); carian dan isihan (4.14–4.15); dan rekursi, dengan carian binari dan isihan gabung (4.16–4.17).</p>`,
    cam: cam([0, 0.8, 0], 22), lit: 'cArr', look: { p: 0 }, scene: 'cover',
    fig: "Isihan sisipan pada tatasusunan",
  },
  {
    kicker: '4.1–4.2', title: "Set data, dan orang di dalamnya", sub: "privasi, bias dan kualiti data",
    body: `
      <p class="lede"><b>Set data</b> ialah koleksi maklumat tertentu. Untuk menjawab soalan dengannya, aturcara membaca nilainya satu demi satu dan memproses setiap satu mengikut hasil yang diingini.</p>
      <p>Rajah ini ialah set data hipotetikal: rekod sehari daripada aplikasi pengira langkah, ditunjukkan sebagai jadual dan sebagai carta (carta atau jadual ialah cara yang baik untuk merancang algoritma). Untuk mencari purata, aturcara membaca satu rekod pada satu masa: jika nilai steps ada, tambahkannya kepada jumlah dan tambah 1 kepada kiraan; pada akhirnya, bahagi. ${DR.count} daripada ${M.DATA.length} rekod mempunyai nilai, berjumlah ${DR.total}, jadi purata ialah ${DR.avg} langkah.</p>
      <p><b>Kualiti data.</b> Sesetengah set data <b>tidak lengkap</b> atau mengandungi data yang <b>tidak tepat</b>, dan aturcara yang menggunakannya boleh berfungsi dengan salah atau tidak cekap. Di sini satu rekod tiada nilainya; aturcara yang mengiranya sebagai 0 akan melaporkan purata yang lebih rendah.</p>
      <p><b>Bias.</b> Pengaturcara patut mengetahui bagaimana set data dikumpulkan, dan potensi bias dalam kaedah itu, sebelum menggunakannya untuk membuat kesimpulan atau ekstrapolasi. Set ini datang hanya daripada orang yang menggunakan aplikasi itu, dan tiada sesiapa yang berumur ${M.DATA_MISSING_AGE}; ia tidak memberitahu apa-apa tentang mereka. <b>Bias algoritma</b> ialah ralat sistemik dan berulang dalam aturcara yang mewujudkan hasil yang tidak adil bagi kumpulan pengguna tertentu.</p>
      <p><b>Kesesuaian.</b> Set data yang dikumpulkan untuk satu soalan mungkin tidak memberi jawapan yang betul bagi soalan yang lain. Langkah yang dilog oleh pengguna aplikasi boleh menggambarkan hari pengguna itu; ia tidak dapat memberitahu anda betapa aktifnya seluruh pekan.</p>
      <p><b>Privasi.</b> Mengumpul dan menyimpan data peribadi pada sistem komputer meletakkan privasi peribadi dalam risiko. Semasa membangunkan aturcara, pengaturcara patut cuba melindunginya: nama di sini dirahsiakan, dan aturcara tidak memerlukan lebih daripada langkah yang dipuratakannya.</p>`,
    cam: cam([ST.data - 0.45, -1.1, 0], 29), lit: 'dRead', look: { p: 1 }, scene: 'data',
    fig: "Set data, dibaca satu rekod pada satu masa",
  },
  {
    kicker: '4.3', title: "Mencipta tatasusunan", sub: "new, length, dan indeks 0 hingga length − 1",
    body: `
      <p class="lede"><b>Tatasusunan</b> menyimpan banyak nilai berjenis <b>sama</b>, sama ada nilai primitif atau rujukan objek. <b>Panjang</b>nya ditetapkan apabila ia dicipta dan tidak boleh berubah.</p>
      ${pre(M.CREATE, i => [`${R.scores.length} elemen, semuanya 0`, '', '', `${R.scores[4]}`, `${R.n}`, R.error][i])}
      <p>Apabila dicipta dengan <b>new</b>, setiap elemen bermula pada nilai lalai bagi jenisnya: <b>0</b> untuk int, <b>0.0</b> untuk double, <b>false</b> untuk boolean, dan <b>null</b> untuk jenis rujukan seperti String. ${C('scores.length')} ialah panjang, satu atribut (tanpa kurungan).</p>
      <p><b>Kurungan siku</b> mencapai dan mengubah elemen melalui indeks. Indeks yang sah ialah <b>0 hingga length − 1</b>, termasuk kedua-duanya: di sini 0 hingga ${R.n - 1}. ${C(`scores[${R.n}]`)} melepasi hujung dan melontar <b>${R.error}</b>, begitu juga indeks negatif.</p>
      <p><b>Senarai penginisialan</b> mencipta dan mengisi tatasusunan dalam satu langkah; panjangnya ialah bilangan nilai:</p>
      ${pre(M.SNIP.init, i => ['', "{null, null, null}", '4', '7', 'null'][i])}`,
    cam: cam([ST.create + 0.9, 0.2, 0], 31), lit: 'crArr', look: { p: 2 }, scene: 'create',
    fig: "new int[5], kemudian indeks melepasi hujung",
  },
  {
    kicker: '4.4', title: "Melintasi tatasusunan", sub: "for berindeks, while, dan for dipertingkat",
    body: `
      <p class="lede"><b>Lintasan</b> menggunakan gelung untuk mencapai semua elemen tatasusunan, atau jujukan tertib bagi sebahagiannya.</p>
      <p>Gelung <b>for</b> berindeks atau gelung <b>while</b> mencapai setiap elemen melalui indeksnya, jadi ia boleh mengubah tatasusunan. Baris atas rajah ini menggandakan setiap elemen ${C(`a = ${list(M.TRAV_A)}`)}, yang menjadi ${C(list(M.TRAV_RUN.a))}. Lintasan gelung <b>while</b>, mencetak setiap elemen:</p>
      ${pre(M.SNIP.whileT)}
      <p>Gelung <b>for dipertingkat</b>, ${C("for (int v : b)")}, tidak mempunyai indeks. Setiap kali pusingan, <b>pemboleh ubah gelung for dipertingkat</b> v diberi <b>salinan</b> elemen seterusnya. Menugaskan nilai baharu kepada v mengubah salinan, <b>bukan tatasusunan</b>: selepas gelung bawah, b masih ${C(list(M.TRAV_RUN.b))}.</p>
      <p>Apabila tatasusunan menyimpan <b>rujukan objek</b>, pemboleh ubah itu ialah salinan rujukan, jadi memanggil kaedah padanya boleh mengubah atribut objek. Menugaskan objek baharu kepadanya tetap tidak mengubah apa-apa dalam tatasusunan. Dengan kelas Score yang ${C('addBonus')}-nya menambah kepada mata, dan ${C(`scores`)} menyimpan Score berjumlah ${M.SCORE_PTS.join(' and ')} mata:</p>
      ${pre(M.SNIP.objects, i => ['', `Score kini mempunyai ${SCORE_AFTER} mata`, '', "tatasusunan tidak berubah"][i])}
      <p>Mana-mana gelung for dipertingkat boleh ditulis semula sebagai gelung for berindeks atau gelung while; tidak setiap gelung berindeks boleh ditulis semula sebagai for dipertingkat (ia tidak boleh menugaskan kepada elemen, atau melawati hanya sebahagian indeks).</p>`,
    cam: cam([ST.trav + 0.8, 0.05, 0], 25), lit: 'tvV', look: { p: 3 }, scene: 'trav',
    fig: "for berindeks mengubah tatasusunan; for dipertingkat menyalin",
  },
  {
    kicker: '4.5', title: "Algoritma tatasusunan", sub: "lintasan piawai",
    body: `
      <p class="lede">Beberapa algoritma piawai, masing-masing satu lintasan, menyelesaikan kebanyakan masalah tatasusunan. Pada ${C(`int[] a = ${list(M.ALGO_A)};`)}:</p>
      <p><b>Minimum atau maksimum.</b> Mulakan dengan elemen pertama dan gantikannya apabila elemen yang lebih besar (atau lebih kecil) muncul: rajah ini mencari ${M.ALGO_RUN.max}. Bermula daripada a[0], bukan daripada 0, memastikannya betul untuk data yang semuanya negatif.</p>
      <p><b>Jumlah atau purata.</b> Lakukan penukaran jenis sebelum membahagi, atau pembahagian integer membuang pecahan:</p>
      ${pre(M.SNIP.sum, i => i === 3 ? `${S.avg}` : '')}
      <p><b>Sekurang-kurangnya satu</b>, <b>semua</b>, dan <b>berapa banyak</b> yang mempunyai sesuatu ciri:</p>
      ${pre([...M.SNIP.any, ...M.SNIP.all, ...M.SNIP.count], i => i === 3 ? `${S.anyNeg}` : i === 7 ? `${S.allPos}` : i === 11 ? `${S.evens}` : '')}
      <p><b>Pasangan berturutan</b> (berhenti satu lebih awal, supaya a[i + 1] wujud) dan <b>pendua</b> (bandingkan setiap elemen dengan setiap elemen yang kemudian):</p>
      ${pre([...M.SNIP.pairs, ...M.SNIP.dup], i => i === 3 ? `${S.rises}` : i === 8 ? `${S.dup}` : '')}
      <p><b>Anjak atau putar</b>: simpan elemen yang tercicir, alihkan yang lain satu tempat, letakkannya semula di hujung yang satu lagi. Memutar ke kiri memberikan ${C(list(S.rotL))}:</p>
      ${pre(M.SNIP.rotate)}
      <p><b>Balikkan</b>: tukar kedua-dua hujung dan bergerak ke dalam, untuk a.length / 2 pertukaran (${M.ALGO_RUN.swaps} di sini; elemen tengah kekal). Pertukaran memerlukan temp, atau penugasan pertama menimpa satu nilai sebelum ia disalin. Rajah ini berakhir pada ${C(list(M.ALGO_RUN.reversed))}.</p>`,
    cam: cam([ST.algo + 0.6, 3.8, 0], 28), lit: 'agArr', look: { p: 4 }, scene: 'algo',
    fig: "Cari maksimum, kemudian balikkan",
  },
  {
    kicker: '4.6', title: "Membaca fail teks", sub: "File, Scanner, dan throws IOException",
    body: `
      <p class="lede"><b>Fail</b> ialah storan untuk data yang kekal apabila aturcara tidak berjalan; aturcara boleh membacanya semasa ia berjalan.</p>
      <p>Fail disambungkan kepada aturcara dengan kelas <b>File</b> dan <b>Scanner</b>: cipta File dengan nama fail, kemudian Scanner daripada File itu. Rajah ini membaca ${C(M.FILE_NAME)}, yang ${M.FILE_LINES.length} barisnya menyimpan ${M.FILE_TOKENS.length} nombor, ke dalam tatasusunan:</p>
      ${pre(M.SNIP.fileMethod)}
      <p>Fail mungkin tidak dapat dibuka (nama mungkin salah), dan Java memerlukan aturcara menyatakan apa yang perlu dilakukan ketika itu. Satu cara ialah menambah <b>throws IOException</b> pada pengepala kaedah; jika fail tidak dapat dibuka, aturcara tamat. File dan IOException berada dalam pakej <b>java.io</b> (Scanner dalam java.util), jadi ia memerlukan pernyataan import.</p>
      <p><b>hasNext</b> sebagai syarat gelung membaca sehingga data habis. <b>close</b> fail apabila selesai.</p>
      ${scanner}
      <p>Satu baris boleh dibaca keseluruhannya dan dipotong dengan ${C('split')}, yang memulangkan tatasusunan String berisi bahagian di antara padanan argumennya; ${C('Integer.parseInt')} menukar satu bahagian kepada int (4.7):</p>
      ${pre(M.SNIP.split, i => ['', "{\"Ada\", \"90\"}", '', '90'][i])}
      <p>Di luar kursus dan peperiksaan: input daripada papan kekunci; kod yang menggunakan kedua-dua nextLine dan kaedah Scanner yang lain pada sumber input yang sama (cara berbeza kedua-duanya mengendalikan ruang kosong perlu diselaraskan); dan sifat khas ungkapan nalar yang diterima oleh split.</p>`,
    cam: cam([ST.file - 0.5, 3.3, 0], 36), lit: 'flArr', look: { p: 5 }, scene: 'file',
    fig: "Token daripada fail ke dalam tatasusunan",
  },
  {
    kicker: '4.7', title: "Kelas pembungkus", sub: "Integer, Double, autoboxing dan unboxing",
    body: `
      <p class="lede"><b>Integer</b> dan <b>Double</b> ialah kelas yang objeknya masing-masing menyimpan satu int atau satu double. Ia berada dalam <b>java.lang</b>, jadi tidak memerlukan import.</p>
      ${pre(M.WRAP_CODE, i => ['autoboxing', 'unboxing', `Integer baharu, ${M.WRAP_RUN.x}`][i])}
      <p><b>Autoboxing</b> ialah penukaran automatik oleh pengkompil daripada int kepada Integer, atau double kepada Double. Ia berlaku apabila primitif ditugaskan kepada pemboleh ubah kelas pembungkus, atau dihantar kepada kaedah yang menjangkakan kelas pembungkus. <b>Unboxing</b> ialah sebaliknya, apabila objek pembungkus ditugaskan kepada pemboleh ubah primitif atau dihantar kepada kaedah yang menjangkakan primitif.</p>
      <p>Objek Integer dan Double <b>tak boleh ubah</b>: setelah dibuat, ia tidak boleh diubah. ${C("x = x + 1")} tidak mengubah objek yang dirujuk oleh x. Ia menyahkotak ${M.WRAP_RUN.y}, menambah 1, dan mengotak Integer <b>baharu</b> ${M.WRAP_RUN.x}; x kini merujuknya, dan objek lama (kelabu) tidak disentuh. y ialah salinan nilai, dan masih ${M.WRAP_RUN.y}.</p>
      <p>Koleksi seperti ArrayList hanya menyimpan rujukan objek, itulah sebabnya kelas pembungkus penting: ${C("ArrayList<Integer>")} menerima int melalui autoboxing dan memulangkannya melalui unboxing. Dua kaedah kelas menukar String kepada nombor:</p>
      ${pre(M.SNIP.parse, i => ['42', '2.5', '', 'autoboxed', "dinyahkotak: 42"][i])}`,
    cam: cam([ST.wrap - 0.55, 0.45, 0], 22), lit: 'wpObj', look: { p: 6 }, scene: 'wrap',
    fig: "Pengotakan, penyahkotakan, dan Integer baharu",
  },
  {
    kicker: '4.8', title: "Kaedah ArrayList", sub: "senarai yang membesar dan mengecil",
    body: `
      <p class="lede"><b>ArrayList</b> boleh diubah saiznya: elemen boleh ditambah dan dibuang, dan ia membesar serta mengecil mengikut keperluan. Ia menyimpan <b>rujukan objek</b>, tidak pernah primitif.</p>
      ${pre(M.ALIST_CODE, i => ['', '', '', '', '', `old ialah "${M.ALIST_RUN.old}"`, `gone ialah "${M.ALIST_RUN.gone}"`][i])}
      <p>${C('ArrayList()')} membina senarai kosong. <b>Parameter jenis</b> dalam ${C("ArrayList<E>")} menetapkan jenis elemen, dan oleh itu jenis parameter dan nilai pulangan kaedah: ${C("ArrayList<String>")} membolehkan pengkompil mengesan, pada masa kompil, ralat yang akan dibiarkan kepada masa larian oleh ${C('ArrayList')} biasa. ArrayList berada dalam <b>java.util</b>: ${C("import java.util.ArrayList;")}</p>
      <p>Indeks bermula dari <b>0 hingga size() − 1</b>. Dalam rajah ini, ${C('add(1, "Bo")')} mengalihkan Lin dan Raj ke kanan untuk memberi ruang; ${C('set')} menggantikan tanpa mengalihkan apa-apa dan memulangkan elemen yang digantikannya; ${C('remove(0)')} menutup ruang kosong dengan mengalihkan semuanya ke kiri dan memulangkan apa yang dibuangnya. Senarai berakhir ${C(brk(M.ALIST_RUN.list))}, size ${M.ALIST_RUN.size}.</p>
      ${methods}
      <p>Saiz tatasusunan ialah ${C('a.length')}, saiz String ialah ${C('s.length()')}, dan saiz ArrayList ialah ${C('list.size()')}.</p>`,
    cam: cam([ST.alist + 0.2, 3.6, 0], 29), lit: 'alList', look: { p: 7 }, scene: 'alist',
    fig: "Tambah, sisip, tetapkan dan buang",
  },
  {
    kicker: '4.9', title: "Melintasi ArrayList", sub: "dan memadam tanpa melangkau",
    body: `
      <p class="lede">ArrayList dilintasi seperti tatasusunan, dengan ${C('size()')} untuk panjang dan ${C('get(i)')} untuk elemen. Lintasan boleh menggunakan lelaran (gelung) atau rekursi (4.16).</p>
      <p>Memadam semasa lintasan memerlukan kehati-hatian. ${C('remove(i)')} mengalihkan setiap elemen kemudian satu tempat ke kiri, jadi elemen seterusnya berada pada indeks i, dan ${C('i++')} gelung melangkaunya tanpa menyemaknya. Baris atas membuang nombor genap daripada ${C(brk(M.SKIP_A))} ke hadapan: ${M.SKIP_F.skipped.join(' and ')} menggelongsor ke tempat yang baru disemak dan tidak pernah dilihat, dan senarai berakhir ${C(brk(M.SKIP_F.list))}, masih menyimpan nombor genap.</p>
      ${pre(M.SKIP_FWD, i => i === 2 ? `melangkau elemen seterusnya` : '')}
      <p>Dua pembetulan. Lintas <b>ke belakang</b>: membuang hanya mengalihkan elemen yang sudah disemak (baris bawah, berakhir ${C(brk(M.SKIP_B.list))}). Atau pergi ke hadapan tetapi <b>majukan i hanya apabila tiada apa yang dibuang</b>:</p>
      ${pre(M.SNIP.removeWhile, i => i === 7 ? brk(M.SKIP_B.list) : '')}
      <p>Indeks di luar 0 hingga size() − 1 melontar <b>IndexOutOfBoundsException</b>. Dan mengubah saiz ArrayList semasa melintasinya dengan gelung <b>for dipertingkat</b> boleh melontar <b>ConcurrentModificationException</b>: dalam gelung for dipertingkat, jangan tambah atau buang elemen.</p>`,
    cam: cam([ST.skip - 0.5, 0.55, 0], 28), lit: 'skF', look: { p: 8 }, scene: 'skip',
    fig: "Membuang ke hadapan melangkau; ke belakang tidak",
  },
  {
    kicker: '4.10', title: "Algoritma ArrayList", sub: "sisip, padam, dan dua koleksi serentak",
    body: `
      <p class="lede">Setiap algoritma tatasusunan piawai (4.5) berfungsi pada ArrayList, dengan get, set dan size(). Dua lagi semula jadi bagi senarai: <b>menyisip</b> dan <b>memadam</b> elemen.</p>
      ${pre(M.INSERT_CODE)}
      <p>Rajah ini mengekalkan senarai dalam tertib. Untuk menyisipkan ${M.INSERT_VALS[0]} ke dalam ${C(brk(M.INSERT_START))}, i bergerak melepasi setiap elemen yang lebih kecil daripadanya dan berhenti pada ${M.INSERT_RUN.at[0]}; ${C(`add(${M.INSERT_RUN.at[0]}, ${M.INSERT_VALS[0]})`)} mengalihkan yang lebih besar ke kanan. ${M.INSERT_VALS[1]} lebih besar daripada semua yang lain, jadi i sampai ke size() dan ia ditambah pada hujung: ${C('add(size(), val)')} dibenarkan, kerana indeks add boleh 0 hingga size. Senarai berakhir ${C(brk(M.INSERT_RUN.list))}.</p>
      <p>Tertib ujian penting: ${C("i < list.size()")} disemak dahulu, jadi ${C('list.get(i)')} tidak pernah dipanggil apabila i sama dengan size() (penilaian litar pintas).</p>
      <p>Sesetengah algoritma melintasi <b>beberapa koleksi serentak</b>, dengan satu indeks untuk semuanya. Di sini dua tatasusunan selari, ${C(`names = ${list(M.PAR_NAMES.map(s => `"${s}"`))}`)} dan ${C(`scores = ${list(M.PAR_SCORES)}`)}, membina senarai siapa yang lulus:</p>
      ${pre(M.SNIP.parallel, i => i === 3 ? brk(M.PAR_RUN) : '')}
      <p>Inilah bentuk soalan respons bebas tentang analisis data dengan ArrayList: lintas, uji, dan bina atau ubah senarai.</p>`,
    cam: cam([ST.insert - 0.4, 2.85, 0], 29), lit: 'inList', look: { p: 9 }, scene: 'insert',
    fig: "Sisip mengikut tertib",
  },
  {
    kicker: '4.11', title: "Tatasusunan 2D", sub: "tatasusunan bagi tatasusunan",
    body: `
      <p class="lede"><b>Tatasusunan 2D</b> disimpan sebagai <b>tatasusunan bagi tatasusunan</b>: tatasusunan luar yang elemennya ialah rujukan kepada tatasusunan baris. Ia dicipta dan diindeks hampir sama dengan tatasusunan 1D, saiznya ditetapkan apabila ia dicipta, dan ia boleh menyimpan primitif atau rujukan objek.</p>
      ${pre(M.GRID_CODE, i => ["3 baris berisi 4 sifar", '', "baris yang sama, bukan salinan", "grid[1][0] pun ialah 5", `${G.r}`, `${G.c}`][i])}
      <p><b>[row][col]</b> mencapai dan mengubah satu elemen: dalam peperiksaan indeks pertama ialah baris dan yang kedua lajur. Satu set kurungan, ${C('grid[1]')}, ialah satu baris penuh, tatasusunan 1D. Oleh sebab ia rujukan kepada baris itu, mengubah ${C('row[0]')} mengubah ${C('grid[1][0]')}.</p>
      <p><b>grid.length</b> ialah bilangan baris, ${G.r}; <b>grid[0].length</b> bilangan lajur, ${G.c}. Indeks baris yang sah ialah 0 hingga ${G.r - 1}, indeks lajur 0 hingga ${G.c - 1}; selain itu melontar ArrayIndexOutOfBoundsException. Elemen yang dicipta dengan new mendapat nilai lalai yang sama seperti tatasusunan 1D.</p>
      <p>Senarai penginisialan ialah senarai bagi senarai baris:</p>
      ${pre(M.SNIP.init2D, i => ['', '{1, 2, 3}', '4', '2 3'][i])}
      <p>Hanya tatasusunan 2D segi empat (setiap baris sama panjang) berada dalam kursus.</p>`,
    cam: cam([ST.grid - 0.2, 1.4, 0], 27), lit: 'grOuter', look: { p: 10 }, scene: 'grid',
    fig: "Baris dirujuk daripada tatasusunan luar",
  },
  {
    kicker: '4.12', title: "Melintasi tatasusunan 2D", sub: "tertib baris utama dan tertib lajur utama",
    body: `
      <p class="lede"><b>Gelung bersarang</b> melintasi tatasusunan 2D: satu gelung memilih baris atau lajur, satu lagi bergerak sepanjangnya.</p>
      <p><b>Tertib baris utama</b> bergerak merentasi setiap baris secara bergilir: gelung luar memilih baris. <b>Tertib lajur utama</b> bergerak menuruni setiap lajur: gelung luar memilih lajur. Pada grid 1 hingga ${M.ORDER_RUN.row.length} dalam rajah ini:</p>
      <table class="data"><tr><th>tertib</th><th>mencetak</th></tr><tr><td>baris utama</td><td>${C(M.ORDER_RUN.row.join(' '))}</td></tr><tr><td>lajur utama</td><td>${C(M.ORDER_RUN.col.join(' '))}</td></tr></table>
      <p>Dalam kedua-duanya, indeks baris pergi dengan ${C('g.length')} dan indeks lajur dengan ${C('g[0].length')}, dan capaiannya kekal ${C('g[r][c]')}; hanya gelung yang mana di luar yang berubah. Tertib lain yang ditakrifkan secara unik (satu lajur, pepenjuru, sempadan) ialah gelung bersarang atau gelung tunggal yang sejenis.</p>
      <p>Dengan gelung <b>for dipertingkat</b>, pemboleh ubah luar ialah satu baris, jadi jenisnya ${C('int[]')}; pemboleh ubah dalam ialah satu elemen, ${C('int')}. Ini sentiasa tertib baris utama:</p>
      ${pre(M.SNIP.enhanced2D, i => i === 3 ? `${M.ORDER_RUN.row.reduce((a, b) => a + b, 0)}` : '')}
      <p>Seperti dalam 1D, menugaskan kepada pemboleh ubah gelung for dipertingkat tidak mengubah tatasusunan.</p>`,
    cam: cam([ST.order - 0.7, 0.3, 0], 37), lit: 'orRow', look: { p: 11 }, scene: 'order',
    fig: "Tertib baris utama dan tertib lajur utama",
  },
  {
    kicker: '4.13', title: "Algoritma tatasusunan 2D", sub: "satu baris, satu lajur, atau seluruh grid",
    body: `
      <p class="lede">Semua algoritma piawai dibawa ke 2D, ke atas seluruh tatasusunan atau baris, lajur, atau bahagian lain yang ditetapkan: minimum atau maksimum, jumlah atau purata, sekurang-kurangnya satu, semua, berapa banyak, pasangan berturutan, pendua, menganjak atau memutar baris atau lajur, dan membalikkannya.</p>
      <p>Rajah ini menjumlahkan setiap lajur, tertib lajur utama. Tatasusunan sums mempunyai satu petak bagi setiap lajur, jadi ia dibuat dengan ${C('grid[0].length')}:</p>
      ${pre(M.GSUM_CODE, i => i === 3 ? `sums ialah ${list(M.GSUM_RUN)}` : '')}
      <p>Untuk satu baris, tetapkan indeks baris dan gelung merentasi lajur. Maksimum baris ${C('r')} (di sini baris 1, ${C(list(M.GSUM_G[1]))}):</p>
      ${pre(M.SNIP.rowMax, i => i === 3 ? `${Math.max(...M.GSUM_G[1])}` : '')}
      <p>Untuk satu lajur, tetapkan lajur dan gelung merentasi baris, sehingga ${C('grid.length')}. Mencampuradukkan kedua-dua had ialah pepijat 2D yang klasik: ia melontar ArrayIndexOutOfBoundsException pada grid yang bukan segi empat sama, dan bersembunyi pada yang segi empat sama, di mana kedua-dua panjang adalah sama.</p>
      <p>Inilah soalan respons bebas tentang tatasusunan 2D: lintas semua atau sebahagian grid dan hitung, semak, atau susun semula.</p>`,
    cam: cam([ST.gsum - 1.1, 1.15, 0], 31), lit: 'gsSums', look: { p: 12 }, scene: 'gsum',
    fig: "Jumlah setiap lajur",
  },
  {
    kicker: '4.14', title: "Carian linear", sub: "semak setiap elemen secara bergilir",
    body: `
      <p class="lede"><b>Carian linear</b> menyemak setiap elemen mengikut tertib sehingga ia menemui nilai yang dikehendaki atau telah menyemak semuanya. Ia berfungsi pada tatasusunan atau ArrayList, diisih atau tidak, dan boleh bermula dari mana-mana hujung.</p>
      ${pre(M.LINEAR_CODE)}
      <p>Dalam rajah ini, ${C(`arr = ${list(M.LIN_A)}`)}. Mencari ${M.LIN_T[0]} memulangkan ${LIN[0].at} selepas ${LIN[0].cmp} perbandingan. Mencari ${M.LIN_T[1]}, yang tiada, menyemak kesemua ${LIN[1].cmp} elemen dan memulangkan −1.</p>
      <p>${C("return -1")} terletak selepas gelung: carian hanya boleh mengatakan “tidak ditemui” setelah setiap elemen disemak. Meletakkannya dalam else di dalam gelung memulangkan −1 pada ketidakpadanan pertama.</p>
      <p>Dalam <b>tatasusunan 2D</b>, capai setiap baris, kemudian cari dalam baris itu:</p>
      ${pre(M.SNIP.search2D)}`,
    cam: cam([ST.linear - 0.3, 2.75, 0], 32), lit: 'lnArr', look: { p: 13 }, scene: 'linear',
    fig: "Carian linear: ditemui, kemudian tidak ditemui",
  },
  {
    kicker: '4.15', title: "Isihan pemilihan dan isihan sisipan", sub: "dua cara menyusun senarai mengikut tertib",
    body: `
      <p class="lede">Isihan pemilihan dan isihan sisipan ialah algoritma isihan lelaran untuk tatasusunan atau ArrayList. Kedua-duanya membesarkan bahagian yang telah diisih dari kiri, satu elemen setiap laluan.</p>
      <p><b>Isihan pemilihan</b> berulang kali <b>memilih elemen terkecil</b> daripada bahagian yang belum diisih dan menukarnya ke kedudukannya yang betul dan <b>muktamad</b> pada hujung bahagian yang telah diisih (atau memilih yang terbesar, mengisi dari kanan).</p>
      ${pre(M.SELECTION)}
      <p><b>Isihan sisipan</b> mengambil elemen seterusnya daripada bahagian yang belum diisih dan <b>menyisipkannya</b> ke kedudukan yang betul, tetapi belum tentu muktamad, dalam bahagian yang telah diisih, menganjak elemen yang telah diisih ke kanan untuk memberi ruang (senarai kod ada pada halaman pertama).</p>
      <p>Rajah ini menjalankan kedua-duanya pada ${C(list(M.SORT_A))}. Isihan pemilihan sentiasa membuat n(n − 1)/2 perbandingan, ${M.SEL_RUN.cmp} untuk ${M.SORT_A.length} elemen, bagaimanapun data bermula. Isihan sisipan membuat ${M.INS_RUN.cmp}: ia berhenti membandingkan sebaik sahaja menemui tempat kunci, jadi pada data yang sudah hampir tersusun ia melakukan kerja yang jauh lebih sedikit.</p>
      ${passTable}
      <p>Soalan peperiksaan sering menunjukkan tatasusunan selepas beberapa laluan dan bertanya isihan yang mana satu. Selepas laluan isihan pemilihan, bahagian yang telah diisih menyimpan nilai terkecil secara keseluruhan; selepas laluan isihan sisipan, ia menyimpan nilai pertama, mengikut tertib.</p>
      <p>Hanya isihan pemilihan, isihan sisipan, dan isihan gabung (4.17) berada dalam kursus.</p>`,
    cam: cam([ST.sorts - 0.4, -1.75, 0], 29), lit: 'soIns', look: { p: 14 }, scene: 'sorts',
    fig: "Isihan pemilihan di atas, isihan sisipan di bawah",
  },
  {
    kicker: '4.16', title: "Rekursi", sub: "kaedah yang memanggil dirinya sendiri",
    body: `
      <p class="lede">Satu <b>kaedah rekursif</b> memanggil dirinya sendiri. Kaedah itu mempunyai sekurang-kurangnya satu <b>kes asas</b>, yang menghentikan rekursi, dan sekurang-kurangnya satu <b>panggilan rekursif</b>. Rekursi ialah satu lagi bentuk pengulangan.</p>
      ${pre(M.SUMTO)}
      <p>Setiap panggilan mempunyai <b>set pemboleh ubah setempatnya sendiri</b>, termasuk parameternya. Rajah menyusun satu bingkai bagi setiap panggilan: ${C(`sumTo(${M.SUM_N})`)} memanggil ${C(`sumTo(${M.SUM_N - 1})`)} lalu menunggu, dan seterusnya sehingga ${C('sumTo(0)')}, iaitu kes asas, yang memulangkan 0 tanpa membuat panggilan lagi. Kemudian setiap bingkai yang menunggu selesai satu demi satu, menambah n miliknya kepada nilai yang dipulangkan: ${C(`sumTo(${M.SUM_N})`)} ialah ${M.SUM_RES}.</p>
      <p>Nilai parameter menunjukkan kemajuan rekursi, seperti pemboleh ubah kawalan gelung menunjukkan kemajuan sesuatu gelung. Di sini n bergerak ${Array.from({ length: M.SUM_N + 1 }, (_, k) => M.SUM_N - k).join(', ')}: setiap panggilan selangkah lebih dekat dengan kes asas. Panggilan yang tidak pernah sampai ke kes asas akan berekursi sehingga aturcara kehabisan memori untuk bingkai.</p>
      <p>Mana-mana penyelesaian rekursif boleh ditulis secara lelaran, dan sebaliknya. Jumlah yang sama sebagai gelung:</p>
      ${pre(M.SNIP.sumToLoop, i => i === 2 ? `${M.SUM_RES} apabila n ialah ${M.SUM_N}` : '')}
      <p>Dalam peperiksaan, rekursi dibaca dan dijejak, bukan ditulis: <b>menulis kod rekursif berada di luar kursus dan peperiksaan</b>. Untuk menjejaknya, tulis setiap panggilan beserta parameternya, cari kes asas, kemudian kerjakan semula ke atas.</p>`,
    cam: cam([ST.stack - 1.25, 0.3, 0], 27), lit: 'stStack', look: { p: 15 }, scene: 'stack',
    fig: "Tindanan panggilan bagi sumTo(4)",
  },
  {
    kicker: '4.17', title: "Carian binari", sub: "bahagi dua tatasusunan terisih pada setiap panggilan",
    body: `
      <p class="lede"><b>Carian binari</b> memerlukan data dalam <b>tertib terisih</b>. Carian ini bermula pada elemen tengah dan menyingkirkan separuh daripada tatasusunan atau ArrayList pada setiap panggilan rekursif, sehingga ia menemui nilai itu atau telah menyingkirkan semuanya.</p>
      ${pre(M.BINARY)}
      <p>Dipanggil sebagai ${C('search(a, target, 0, a.length - 1)')} pada ${M.BIN_A.length} nilai terisih dalam rajah. Bagi ${M.BIN_T[0]}: mid ialah ${BIN[0].calls.map(c => c.mid).join(', then ')}, dan ia memulangkan ${BIN[0].at} selepas ${BIN[0].calls.length} panggilan. Bagi ${M.BIN_T[1]}, yang tiada di situ: mid ialah ${BIN[1].calls.filter(c => c.mid !== null).map(c => c.mid).join(', ')}, kemudian low melepasi high dan panggilan ke-${BIN[1].calls.length} memulangkan −1. Carian linear akan memeriksa ${LIN_ALL} elemen untuk mengatakan “tidak ditemui”.</p>
      <p>${C("(low + high) / 2")} ialah pembahagian integer, jadi mid dibundarkan ke bawah. Carian binari biasanya lebih cekap daripada carian linear: setiap perbandingan membahagi dua baki data. Ia boleh ditulis secara lelaran atau rekursif:</p>
      ${pre(M.SNIP.binIter)}
      <p>Rekursi boleh melintasi <b>String, tatasusunan dan ArrayList</b>: kendalikan bahagian pertama, dan biarkan panggilan rekursif mengendalikan bakinya. Contoh ini mengira bilangan x dalam sebuah String; ${C(`countX("${M.COUNTX_S}")`)} memulangkan ${M.COUNTX_RUN}:</p>
      ${pre(M.SNIP.countX)}
      <p>Hanya carian linear dan carian binari termasuk dalam kursus.</p>`,
    cam: cam([ST.bsearch - 1.1, 5.15, 0], 33), lit: 'bsArr', look: { p: 16 }, scene: 'bsearch',
    fig: "Carian binari, panggilan demi panggilan",
  },
  {
    kicker: '4.17', title: "Isihan gabung", sub: "pisah, kemudian gabung",
    body: `
      <p class="lede"><b>Isihan gabung</b> ialah algoritma pengisihan rekursif untuk tatasusunan atau ArrayList. Ia membahagikan tatasusunan berulang kali kepada subtatasusunan yang lebih kecil sehingga setiap satu mempunyai satu elemen, kemudian menggabungkan semula subtatasusunan terisih itu, mengikut tertib, menjadi tatasusunan akhir yang terisih.</p>
      <p>Subtatasusunan satu elemen sudah terisih: itulah kes asas. Menggabungkan dua subtatasusunan terisih hanya memerlukan elemen hadapan kedua-duanya: ambil yang lebih kecil, teruskan, ulang. Rajah mengisih ${C(list(M.MERGE_A))}:</p>
      <table class="data"><tr><th>peringkat</th><th>subtatasusunan</th></tr>${M.MERGE_RUN.levels.map((L, k) => `<tr><td>${k ? `digabungkan menjadi ${L[0].length}` : "dipisahkan kepada 1"}</td><td>${C(L.map(g => list(g)).join(' '))}</td></tr>`).join('')}</table>
      <p>Satu cara menulisnya (langkah gabung menggunakan tatasusunan sementara):</p>
      ${pre(M.SNIP.mergeSort)}
      <p>Soalan peperiksaan meminta hasil sesuatu langkah: subtatasusunan yang wujud selepas pemisahan, atau isi tatasusunan selepas gabungan tertentu. Isihan gabung biasanya jauh lebih pantas daripada isihan pemilihan atau isihan sisipan pada data yang besar, dengan kos tatasusunan tambahan. Algoritma pengisihan selain isihan pemilihan, isihan sisipan dan isihan gabung berada di luar kursus.</p>`,
    cam: cam([ST.merge, 0.1, 0], 32, -3, 4), lit: 'mgTree', look: { p: 17 }, scene: 'merge',
    fig: "Isihan gabung: pisah, kemudian gabung",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cArr: { text: `Tatasusunan int ${M.COVER.length}, diisih di tempat dengan isihan sisipan: merah ialah kunci yang sedang diletakkan, biru ialah bahagian terisih.`, facts: s => [['now', M.at(s, 'cover').cur.ro], ["jumlah perbandingan", M.COVER_SORT.cmp], ["jumlah anjakan", M.COVER_SORT.shifts]] },
  dTable: { text: "Set data hipotesis: satu rekod bagi setiap pengguna, nama dirahsiakan. Setiap baris ialah satu data yang dibaca oleh aturcara.", facts: () => [['records', M.DATA.length], ["dengan nilai steps", DR.count]] },
  dBars: { text: "Nilai yang sama sebagai carta. Carta atau jadual membantu merancang algoritma sebelum menulisnya.", facts: () => [['largest', Math.max(...M.DATA.filter(d => d.steps !== null).map(d => d.steps))], ['smallest', Math.min(...M.DATA.filter(d => d.steps !== null).map(d => d.steps))]] },
  dGap: { text: `Tiada sesiapa berumur ${M.DATA_MISSING_AGE} dalam data: kesimpulan tentang mereka, atau tentang semua orang, tidak dapat dibuat daripadanya.`, facts: () => [["rekod bagi kumpulan ini", 0]] },
  dRead: { text: "Rekod yang sedang dibaca. Nilai diakses satu demi satu dan diproses: ditambah pada jumlah dan dikira, atau dilangkau jika tiada.", facts: s => { const k = M.dataAt(s), st = k >= 0 ? DR.steps[Math.min(k, M.DATA.length - 1)] : { total: 0, count: 0 }; return [['total', st.total], ['count', st.count], ["purata pada akhirnya", DR.avg]]; } },
  crArr: { text: "new int[5]: lima elemen, masing-masing 0 sehingga ditugaskan. Indeks sah 0 hingga 4.", facts: nowFacts('create') },
  crN: { text: "n = scores.length: atribut length, ditetapkan semasa tatasusunan dicipta.", facts: () => [['scores.length', R.n], ["indeks sah terakhir", R.n - 1]] },
  crDef: { text: "Nilai lalai yang diberikan oleh new kepada setiap jenis elemen.", facts: () => M.DEFAULTS.map(([t, v]) => [t, v]) },
  tvA: { text: "Gelung berindeks mencapai a[i], iaitu elemen itu sendiri, jadi a[i] = a[i] * 2 mengubah tatasusunan.", facts: () => [['before', list(M.TRAV_A)], ['after', list(M.TRAV_RUN.a)]] },
  tvB: { text: "Gelung for dipertingkat memberi v salinan setiap elemen; b tidak pernah berubah.", facts: () => [['before', list(M.TRAV_A)], ['after', list(M.TRAV_RUN.b)]] },
  tvV: { text: "Pemboleh ubah gelung for dipertingkat: salinan elemen semasa. Menggandakannya hanya menggandakan salinan.", facts: nowFacts('trav') },
  agArr: { text: "Tatasusunan a, dilintasi mengikut indeks: sekali untuk mencari maksimum, sekali untuk membalikkannya.", facts: nowFacts('algo') },
  agMax: { text: "max bermula sebagai a[0] dan diganti apabila elemen yang lebih besar muncul.", facts: () => [['maximum', M.ALGO_RUN.max]] },
  agTemp: { text: "temp menyimpan satu nilai semasa pertukaran, supaya penugasan pertama tidak menghilangkannya.", facts: () => [["pertukaran untuk membalikkan", M.ALGO_RUN.swaps]] },
  flArr: { text: "scores, diisi daripada fail satu nextInt() pada satu masa.", facts: nowFacts('file') },
  flSheet: { text: `${M.FILE_NAME}: fail teks berisi token yang dipisahkan ruang kosong, dibaca mengikut tertib.`, facts: () => [['lines', M.FILE_LINES.length], ['tokens', M.FILE_TOKENS.length]] },
  wpX: { text: "Pemboleh ubah Integer menyimpan rujukan kepada objek Integer (anak panah), bukan nombor itu sendiri.", facts: () => [["x pada akhirnya", M.WRAP_RUN.x]] },
  wpY: { text: "Pemboleh ubah int menyimpan nilai itu sendiri. Unboxing menyalin 5 ke dalamnya.", facts: () => [['y', M.WRAP_RUN.y]] },
  wpObj: { text: "Objek Integer. Tak boleh ubah: x + 1 mencipta objek baharu, dan yang lama tidak berubah.", facts: nowFacts('wrap') },
  alList: { text: "Sebuah ArrayList<String>: saiznya berubah apabila elemen ditambah dan dibuang, dan elemen selepasnya beranjak.", facts: nowFacts('alist') },
  alVars: { text: "set dan remove memulangkan elemen yang berada pada indeks itu.", facts: () => [["set memulangkan", `"${M.ALIST_RUN.old}"`], ["remove memulangkan", `"${M.ALIST_RUN.gone}"`]] },
  skF: { text: "Ke hadapan: selepas remove(i), elemen seterusnya berada pada i, dan i++ melangkauinya tanpa disemak.", facts: () => [['result', brk(M.SKIP_F.list)], ["tidak pernah disemak", M.SKIP_F.skipped.join(', ')]] },
  skB: { text: "Ke belakang: remove(i) hanya menggerakkan elemen yang telah disemak, jadi tiada yang terlangkau.", facts: () => [['result', brk(M.SKIP_B.list)]] },
  inList: { text: "Senarai yang disimpan dalam tertib menaik: setiap nilai ditambah pada indeks pertama yang elemennya tidak lebih kecil.", facts: nowFacts('insert') },
  inVal: { text: "Nilai yang sedang disisipkan.", facts: () => M.INSERT_VALS.map((v, k) => [`${v} ditambah pada`, M.INSERT_RUN.at[k]]) },
  grOuter: { text: "Tatasusunan luar: grid.length elemen, masing-masing rujukan kepada satu baris.", facts: () => [['grid.length', G.r]] },
  grRows: { text: "Setiap baris ialah int[] dengan panjang grid[0].length.", facts: () => [['grid[0].length', G.c], ['grid[1]', list(G.grid[1])]] },
  grRow: { text: "row = grid[1] menyalin rujukan, jadi row dan grid[1] ialah tatasusunan yang sama.", facts: () => [['row', list(G.grid[1])]] },
  orRow: { text: "Tertib baris utama: gelung luar memilih baris; melintasi setiap baris secara bergilir.", facts: () => [['prints', M.ORDER_RUN.row.join(' ')]] },
  orCol: { text: "Tertib lajur utama: gelung luar memilih lajur; menuruni setiap lajur secara bergilir.", facts: () => [['prints', M.ORDER_RUN.col.join(' ')]] },
  gsGrid: { text: "Grid 3 × 4, dibaca menuruni setiap lajur.", facts: nowFacts('gsum') },
  gsSums: { text: "sums[c] menjumlahkan lajur c.", facts: () => [['sums', list(M.GSUM_RUN)]] },
  lnArr: { text: "Disemak satu demi satu dari indeks 0; elemen yang disingkirkan menjadi gelap.", facts: nowFacts('linear') },
  lnT: { text: "Nilai yang dicari.", facts: () => M.LIN_T.map((t, k) => [`${t}`, `memulangkan ${LIN[k].at} selepas ${LIN[k].cmp} perbandingan`]) },
  soSel: { text: "Isihan pemilihan: elemen terkecil yang tinggal (merah) ditukar ke tempat akhirnya.", facts: () => [['comparisons', M.SEL_RUN.cmp], ['sorted', list(M.SEL_RUN.a)]] },
  soIns: { text: "Isihan sisipan: kunci (merah) diangkat, elemen terisih yang lebih besar beranjak ke kanan, dan kunci jatuh ke tempatnya.", facts: () => [['comparisons', M.INS_RUN.cmp], ['shifts', M.INS_RUN.shifts]] },
  stStack: { text: "Satu bingkai bagi setiap panggilan, masing-masing dengan n sendiri. Panggilan bertindan sehingga kes asas, kemudian memulangkan nilai dalam tertib terbalik.", facts: nowFacts('stack') },
  stRet: { text: "Nilai yang dipulangkan oleh panggilan yang selesai, diserahkan kepada panggilan yang menunggu di bawahnya.", facts: () => [[`sumTo(${M.SUM_N})`, M.SUM_RES]] },
  bsArr: { text: "Terisih. Setiap panggilan membandingkan a[mid] dan menyingkirkan separuh daripada baki (digelapkan).", facts: nowFacts('bsearch') },
  bsT: { text: "Nilai yang dicari.", facts: () => M.BIN_T.map((t, k) => [`${t}`, `returns ${BIN[k].at}`]) },
  mgTree: { text: "Isihan gabung: pisah sehingga elemen tunggal, kemudian gabung pasangan larian terisih ke atas.", facts: s => [['now', M.at(s, 'merge').cur.ro], ['sorted', list(M.MERGE_RUN.a)]] },
};

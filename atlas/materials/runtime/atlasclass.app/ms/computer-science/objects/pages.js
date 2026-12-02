// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every value comes from model.js; each snippet was compiled and run (Java 8).
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

// a listing, with what each line prints (or a note) as a comment beside it
const pre = (lines, notes = []) => `<pre class="code">${lines.map((l, i) => esc(l) + (notes[i] ? `   <span class="c">// ${esc(String(notes[i]))}</span>` : '')).join('\n')}</pre>`;
const out = text => `<pre class="code"><span class="c">${esc(text)}</span></pre>`;
const cam = (scene, dx = -0.2, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const R = M.REFS, A = M.ARITH, C = M.COMP, P = M.POW, RD = M.RAND, B0 = M.BOOKS[0], CMP = M.CMP;
const [syn, exc, lgc] = M.COMPILE;
const rollCounts = M.rollCounts(RD.k);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = s => `<code>${esc(String(s))}</code>`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Menggunakan objek dan kaedah", sub: "nilai, rujukan dan kaedah yang menggunakannya",
    body: `
      <p class="lede">Pemboleh ubah ialah kotak bernama dalam memori. Pemboleh ubah <b>primitif</b> menyimpan nilainya; pemboleh ubah <b>rujukan</b> menyimpan lokasi sebuah <b>objek</b>.</p>
      ${pre(R.lines, ['', `salinan mendapat ${R.score} sendiri`, `score masih ${R.score}`, "satu rujukan", "rujukan yang sama"])}
      <p>Rajah menjalankan baris-baris ini. ${code("copy = score")} menyalin nilai ${R.score} ke dalam kotak kedua, jadi apabila ${code('copy')} menjadi ${R.later}, ${code('score')} tidak terjejas. ${code('name')} tidak menyimpan sebarang aksara: kotaknya menyimpan anak panah (merah) ke objek String yang dicipta di tempat lain dalam memori. ${code("other = name")} menyalin anak panah itu, bukan objeknya: dua anak panah, satu objek.</p>
      <p>Perbezaan itu terdapat dalam seluruh Java, dan dalam bab ini: apa yang disimpan oleh pemboleh ubah, apa yang diberikan kepada kaedah dan dipulangkan olehnya, apa yang dicipta oleh ${code('new')}, dan mengapa sebuah String tidak pernah berubah setelah wujud.</p>
      <p>Bab ini ialah Unit 1 AP Computer Science A, <b>Menggunakan Objek dan Kaedah</b>, 15–25% daripada skor aneka pilihan: pengkompilan dan ralat (1.1), jenis, ungkapan dan penugasan (1.2–1.6), pustaka, dokumentasi dan kaedah (1.7–1.11), objek dan penciptaannya (1.12–1.14) serta String (1.15). Kesemua 42 soalan aneka pilihan dalam peperiksaan disertakan dengan Java Quick Reference, yang menyenaraikan setiap kaedah pustaka yang boleh digunakan; soalan respons bebas pertamanya memanggil kaedah String.</p>`,
    cam: cam('refs', -0.2, 0.3), lit: 'refs', look: {}, scene: 'refs',
    fig: "Primitif dan rujukan",
  },
  {
    kicker: '1.1', title: "Algoritma, aturcara dan pengkompil", sub: "dan tiga jenis ralat",
    body: `
      <p class="lede"><b>Algoritma</b> ialah proses langkah demi langkah untuk melengkapkan tugasan atau menyelesaikan masalah. Ia boleh ditulis dengan kata-kata, dilukis sebagai gambar rajah, atau ditulis sebagai aturcara.</p>
      <p><b>Penjujukan</b> meletakkan langkah-langkah dalam tertib, dan langkah itu dijalankan satu demi satu: kaedah Java menjalankan pernyataannya dari atas ke bawah kecuali ada sesuatu yang mengubah aliran.</p>
      <p>Kod boleh ditulis dalam mana-mana penyunting teks, tetapi kebanyakan pengaturcara menggunakan <b>persekitaran pembangunan bersepadu</b> (IDE), yang mempunyai alat untuk menulis, mengkompil dan menjalankannya. <b>Pengkompil</b> menyemak sumber untuk mencari sesetengah ralat dan menterjemahkannya; pengkompil Java menghasilkan bytecode, yang dijalankan oleh Java Virtual Machine (JVM). Ralat yang ditemui oleh pengkompil mesti dibetulkan sebelum aturcara boleh dijalankan sama sekali.</p>
      <p>Rajah menghantar tiga aturcara menyusuri garisan itu, masing-masing dengan satu jenis ralat.</p>
      ${pre(syn.lines, ["; tertinggal"])}
      <p><b>Ralat sintaks</b> melanggar peraturan bahasa. Pengkompil menemuinya (${code(syn.msg)}) dan tiada apa yang dijalankan.</p>
      ${pre(exc.lines)}
      <p><b>Ralat masa larian</b> berlaku semasa aturcara dijalankan, dan lazimnya menamatkannya secara tidak normal. Yang ini ialah <b>pengecualian</b>: ralat yang tidak dikesan oleh pengkompil, yang mengganggu aliran pelaksanaan biasa (${code(exc.msg)}).</p>
      ${pre(lgc.lines, ['', `prints ${lgc.out}`])}
      <p><b>Ralat logik</b> berkompil dan berjalan, tetapi berkelakuan secara salah: purata ${lgc.lines[0].match(/\((.*)\)/)[1].replace(' + ', ' and ')} sepatutnya ${lgc.want}. Hanya <b>pengujian</b> dengan data tertentu, dan membandingkannya dengan hasil yang dijangka, dapat menemuinya. (Sebab ia mencetak ${lgc.out}: halaman 1.3.)</p>`,
    cam: cam('compile', 0, 0.6, 30.5), lit: 'compiler', look: {}, scene: 'compile',
    fig: "Kompil, kemudian jalankan",
  },
  {
    kicker: '1.2', title: "Pemboleh ubah dan jenis data", sub: "int, double, boolean, dan rujukan",
    body: `
      <p class="lede"><b>Jenis data</b> ialah satu set nilai dan operasi ke atasnya. Setiap jenis sama ada <b>primitif</b> atau jenis <b>rujukan</b>.</p>
      <p>Kursus ini menggunakan tiga jenis primitif, untuk nombor dan nilai Boolean:</p>
      ${tbl(['type', 'values', 'examples'], [["<code>int</code>", 'integers', '<code>7</code>, <code>-40</code>, <code>0</code>'], ["<code>double</code>", "nombor nyata", '<code>2.5</code>, <code>7.0</code>, <code>-0.01</code>'], ["<code>boolean</code>", "<code>true</code> atau <code>false</code>", "<code>true</code>"]])}
      <p>Java mempunyai lima jenis primitif lain (<code>long</code>, <code>short</code>, <code>byte</code>, <code>float</code>, <code>char</code>); jenis itu berada di luar kursus dan peperiksaan. Apa-apa yang bukan primitif, seperti String, ialah objek, dan jenisnya ialah <b>jenis rujukan</b>.</p>
      <p><b>Pemboleh ubah</b> ialah lokasi storan yang menyimpan nilai, yang boleh berubah semasa aturcara dijalankan. Setiap pemboleh ubah mempunyai <b>nama</b> dan <b>jenis</b>, dan pemboleh ubah berjenis primitif menyimpan nilai berjenis itu.</p>
      ${pre(M.TYPES.map(t => t.line), M.TYPES.map(t => t.error ? "tidak dapat dikompil" : t.lit !== t.stored ? `stores ${t.stored}` : ''))}
      <p>Int muat dalam double: ${code("double w = 7;")} menyimpan ${M.TYPES[3].stored}. Double tidak muat dalam int, jadi ${code("int m = 2.5;")} ialah ralat kompil: <i>${M.TYPE_ERR}</i>.</p>
      <p>Pilih jenis berdasarkan nilai yang mungkin: bilangan murid ialah <code>int</code>, harga atau purata ialah <code>double</code>, sama ada lampu menyala ialah <code>boolean</code>.</p>`,
    cam: cam('types', -0.2, 0.6), lit: 'typed', look: {}, scene: 'types',
    fig: "Pemboleh ubah berjenis",
  },
  {
    kicker: '1.3', title: "Output dan literal rentetan", sub: "print, println dan jujukan escape",
    body: `
      <p class="lede"><code>System.out.print</code> dan <code>System.out.println</code> memaparkan maklumat pada skrin. <code>println</code> kemudian menggerakkan kursor ke baris baharu; <code>print</code> membiarkannya di tempat asal.</p>
      <p><b>Literal</b> ialah perwakilan kod bagi nilai tetap: <code>7</code>, <code>2.5</code>, <code>true</code>. <b>Literal rentetan</b> ialah jujukan aksara dalam tanda petik berganda: <code>"CSA"</code>.</p>
      <p>Sesetengah aksara tidak boleh ditaip terus di dalam tanda petik. <b>Jujukan escape</b> bermula dengan garis condong terbalik dan mempunyai makna khas. Kursus ini menggunakan tiga:</p>
      ${tbl(["jujukan escape", 'means'], [['<code>\\"</code>', "tanda petik berganda"], ['<code>\\\\</code>', "garis condong terbalik"], ["<code>\\n</code>", "baris baharu"]])}
      ${pre(M.PRINT)}
      <p>Konsol kemudian menunjukkan (rajah menaipnya):</p>
      ${out(M.consoleAt(M.PRINT.length))}
      <p><code>print</code> pertama membiarkan kursor selepas <code>AP </code>, jadi <code>CSA</code> berada pada baris yang sama. Pada baris terakhir, <code>\\\\</code> mencetak satu garis condong terbalik dan <code>\\n</code> memulakan baris baharu di tengah-tengah rentetan.</p>`,
    cam: cam('print', -0.2, 0.8), lit: 'console', look: {}, scene: 'print',
    fig: "Konsol",
  },
  {
    kicker: '1.3', title: "Ungkapan aritmetik", sub: "pembahagian int, baki dan keutamaan",
    body: `
      <p class="lede">Ungkapan aritmetik menggabungkan nilai berangka, pemboleh ubah dan operator <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> dan <code>%</code>. Dua nilai <code>int</code> menghasilkan <code>int</code>; sekurang-kurangnya satu <code>double</code> menghasilkan <code>double</code>.</p>
      ${pre(A.lines, A.out)}
      <p>Membahagi dua int hanya mengekalkan <b>bahagian integer</b> hasil bahagi: ${A.a} blok membentuk ${A.q} kumpulan penuh sebanyak ${A.b}. <b>Operator baki</b> <code>%</code> memberikan apa yang tinggal: ${A.r}. Dengan double dalam pembahagian itu, hasilnya ialah hasil bahagi itu sendiri, ${A.out[2]}. (Kursus ini menggunakan <code>%</code> hanya dengan <code>a ≥ 0</code> dan <code>b &gt; 0</code>.)</p>
      <p><b>Keutamaan</b>: <code>*</code>, <code>/</code> dan <code>%</code> dikenakan sebelum <code>+</code> dan <code>-</code>; operator yang keutamaannya sama bergerak dari kiri ke kanan; tanda kurung mengubah pengelompokan. Pengkompil mengelompokkan nilai dengan operatornya mengikut cara ini semasa kompil.</p>
      ${tbl(['expression', 'value'], M.PREC.map(([e, v]) => [code(e), code(v)]))}
      <p>Dalam <code>1 / 2 * 4.0</code>, <code>1 / 2</code> ialah pembahagian int dan sudah menjadi ${M.idiv(1, 2)} sebelum double muncul.</p>
      <p>Membahagi int dengan int sifar melontarkan <b>ArithmeticException</b> apabila baris itu dijalankan. (Pembahagian dengan sifar menggunakan double, dan nilai double khas yang terhasil, berada di luar kursus.)</p>`,
    cam: cam('arith', -0.2, 0.4), lit: 'blocks', look: {}, scene: 'arith',
    fig: "Tujuh belas dibahagi lima",
  },
  {
    kicker: '1.4', title: "Pernyataan penugasan dan input", sub: "bahagian kanan, disimpan di kiri",
    body: `
      <p class="lede"><b>Operator penugasan</b> <code>=</code> menilai ungkapan di sebelah kanannya kepada satu nilai dan menyimpannya dalam pemboleh ubah di sebelah kirinya.</p>
      <p>Pemboleh ubah mesti diberi nilai sebelum digunakan dalam ungkapan, dan nilai itu mestilah berjenis serasi. Penugasan pertama <b>memulakan</b>nya. Setiap penugasan seterusnya menggantikan nilai itu: nilai lama hilang.</p>
      ${pre(M.SWAP.lines, M.SWAP.lines.map((_, k) => { const m = M.swapAfter(k); return Object.entries(m).map(([v, x]) => `${v} ${x}`).join(', '); }))}
      <p>Itulah sebabnya menukar dua pemboleh ubah memerlukan yang ketiga. Tanpa <code>temp</code>, <code>a = b</code> akan memusnahkan ${M.SWAP.a} milik a sebelum b sempat mendapatkannya. Rajah menggerakkan setiap salinan dari kotak ke kotak: sumbernya mengekalkan nilainya.</p>
      <p>Apabila aturcara dijalankan, ungkapan dinilai kepada satu nilai, dan nilai itu mempunyai jenis: <code>a + b</code> ialah <code>int</code>, <code>a + 0.5</code> ialah <code>double</code>. Pernyataan seperti <code>count = count + 1</code> bukan persamaan; ia membaca count, menambah 1, dan menyimpan hasilnya semula.</p>
      <p>Pemboleh ubah rujukan boleh diberi objek baharu atau <code>null</code>. Literal <b><code>null</code></b> bermaksud rujukan itu tidak dikaitkan dengan sebarang objek.</p>
      <p>Penugasan di dalam ungkapan, seperti <code>a = b = 4;</code>, berada di luar kursus.</p>
      <p><b>Input</b> boleh berbentuk sentuhan, audio, visual atau teks. Kelas <code>Scanner</code> ialah satu cara membaca teks yang ditaip pada papan kekunci; peperiksaan tidak menguji sebarang bentuk input pengguna yang khusus.</p>`,
    cam: cam('assign', -0.2, 0.6), lit: 'copy', look: {}, scene: 'assign',
    fig: "Satu pertukaran",
  },
  {
    kicker: '1.5', title: "Penukaran jenis (casting)", sub: "pemangkasan, pelebaran dan pembundaran",
    body: `
      <p class="lede">Operator penukaran jenis <code>(int)</code> dan <code>(double)</code> menukar nilai daripada satu jenis primitif kepada yang lain.</p>
      <p>Menukar double kepada int akan <b>memangkas</b>: digit selepas titik perpuluhan dibuang, jadi nilai bergerak ke arah sifar, apa pun tandanya.</p>
      ${tbl(['expression', 'value'], M.CASTEX.map(([e, v]) => [code(e), code(v)]))}
      <p>Penukaran dikenakan pada nilai yang terus mengikutinya. <code>(double) 7 / 2</code> menukar 7, kemudian membahagi sebagai double; <code>(double) (7 / 2)</code> melakukan pembahagian int dahulu dan menukar hasilnya, ${M.CASTEX[4][1]}.</p>
      <p>Sesetengah kod <b>melebarkan</b> int kepada double secara automatik: dalam <code>1 + 2.5</code>, dan apabila int disimpan dalam pemboleh ubah double (halaman 1.2).</p>
      <p>Untuk <b>membundarkan</b> double kepada integer terdekat, anjakkan setengah unit menjauhi sifar kemudian pangkas: <code>(int) (x + 0.5)</code> bagi <code>x</code> bukan negatif, <code>(int) (x - 0.5)</code> bagi <code>x</code> negatif.</p>
      ${tbl(['x', "(int) x", 'rounded'], M.CASTS.map(x => [code(x), code(M.trunc(x)), code(M.round(x))]))}
      <p>Rajah menukar setiap satu daripada ini: merah memangkas ke arah sifar; biru beranjak setengah, kemudian memangkas.</p>`,
    cam: cam('cast', -0.2, 0.6), lit: 'trunc', look: {}, scene: 'cast',
    fig: "Pemangkasan dan pembundaran",
  },
  {
    kicker: '1.5', title: "Julat pemboleh ubah", sub: "limpahan integer dan ralat pembundaran",
    body: `
      <p class="lede"><code>int</code> disimpan dalam jumlah memori yang tetap, ${M.INT.bytes} bait, jadi ia mempunyai julat: dari <code>Integer.MIN_VALUE</code> hingga <code>Integer.MAX_VALUE</code>, termasuk kedua-duanya.</p>
      ${tbl(['constant', 'value'], [["<code>Integer.MAX_VALUE</code>", code(M.INT.max)], ["<code>Integer.MIN_VALUE</code>", code(M.INT.min)]])}
      ${pre(M.OVF.lines, M.OVF.lines.map((_, k) => `n ialah ${M.ovfAfter(k)}`))}
      <p>Jika ungkapan dinilai kepada int di luar julat, berlaku <b>limpahan integer</b> (overflow). Hasilnya ialah int di dalam julat, tetapi bukan nilai yang dijangka: satu selepas <code>MAX_VALUE</code> ialah <code>MIN_VALUE</code>. Rajah melukis int sebagai gelang (bukan mengikut skala) dengan sambungan di atas. Tiada mesej ralat; aturcara diteruskan dengan nombor yang salah.</p>
      <p>Double mempunyai had yang berbeza. Double juga disimpan dalam jumlah memori yang tetap, jadi hasil yang lebih tepat daripada yang boleh disimpannya dibundarkan kepada nilai terdekat yang boleh diwakilinya: <b>ralat pembundaran</b>.</p>
      ${pre([`System.out.println(${M.ROUNDOFF.a} + ${M.ROUNDOFF.b});`], [M.ROUNDOFF.sum])}
      <p>Tiada satu pun daripada ${M.ROUNDOFF.a} dan ${M.ROUNDOFF.b} mempunyai bentuk perduaan yang tepat, dan ralat kecil kelihatan dalam hasil tambah. Untuk mengelakkan ralat pembundaran, gunakan nilai int jika boleh: kira wang dalam sen, bukan dolar. (Jenis perpuluhan khas yang mengelakkannya berada di luar kursus.)</p>`,
    cam: cam('overflow', -0.2, 0.4), lit: 'n', look: {}, scene: 'overflow',
    fig: "Gelang int",
  },
  {
    kicker: '1.6', title: "Operator penugasan majmuk", sub: "+=, −=, *=, /=, %=, ++ dan −−",
    body: `
      <p class="lede"><b>Operator penugasan majmuk</b> melakukan aritmetik antara nilai pemboleh ubah dengan nilai di sebelah kanan, kemudian menugaskan hasilnya kepada pemboleh ubah itu.</p>
      <p><code>score += 5</code> melakukan apa yang dilakukan oleh <code>score = score + 5</code>. Perkara yang sama berlaku bagi <code>-=</code>, <code>*=</code>, <code>/=</code> dan <code>%=</code>; <code>/=</code> pada int ialah pembahagian int.</p>
      <p>Operator <b>pasca-tokokan</b> <code>++</code> menambah 1 kepada pemboleh ubah berangka dan menyimpannya; operator <b>pasca-susutan</b> <code>--</code> menolak 1.</p>
      ${pre(C.lines, C.vals.map(v => `score ialah ${v}`))}
      <p>Rajah menjalankan baris-baris itu dan menyimpan setiap nilai pada pita. Jejak di atas kertas dengan cara yang sama: satu baris, satu nilai baharu.</p>
      <p>Bentuk awalan (<code>++x</code>) dan tokokan di dalam ungkapan lain (<code>arr[x++]</code>) berada di luar kursus.</p>`,
    cam: cam('compound', -0.2, 0.6), lit: 'score', look: {}, scene: 'compound',
    fig: "Satu pemboleh ubah, banyak penugasan",
  },
  {
    kicker: '1.7–1.8', title: "Pustaka, API dan komen", sub: "menggunakan kelas yang bukan anda tulis",
    body: `
      <p class="lede"><b>Pustaka</b> ialah koleksi kelas. Spesifikasi <b>antara muka pengaturcaraan aplikasi</b> (API) memberitahu pengaturcara cara menggunakannya.</p>
      <p><b>Kelas</b> mentakrifkan jenis rujukan. Kelas pustaka dikumpulkan dalam <b>pakej</b>: String dan Math berada dalam <code>java.lang</code>, Scanner dan ArrayList dalam <code>java.util</code>. Kelas sedia ada boleh digunakan untuk mencipta objek tanpa melihat kodnya; dokumentasinyalah yang menjadikannya boleh digunakan.</p>
      <p><b>Atribut</b> sesebuah kelas ialah data yang berkaitan dengannya, disimpan dalam pemboleh ubah: aksara bagi String. <b>Kelakuan</b>nya ialah apa yang boleh dilakukan oleh tikanya, atau apa yang boleh dilakukan terhadapnya, dan ditakrifkan oleh <b>kaedah</b>: <code>length()</code>, <code>substring</code>.</p>
      <p><b>Komen</b> menerangkan kod kepada pengaturcara asal dan orang lain. Pengkompil mengabaikannya dan komen tidak pernah dijalankan. Java mempunyai tiga jenis:</p>
      ${pre(['// a comment to the end of the line', '/* a block of comment,', "   selama beberapa baris */", '/** a Javadoc comment, used to make API documentation */'])}
      <p>Rajah mengambil String dari rak dan membuka dokumentasinya untuk <code>substring</code>.</p>
      <p><b>Prasyarat</b> mesti benar sejurus sebelum kaedah dijalankan supaya ia berfungsi seperti yang dijangka. Kaedah itu tidak dijangka menyemaknya: memanggil <code>substring</code> dengan <code>to</code> melepasi hujung melanggar prasyarat, dan hasilnya ialah pengecualian, bukan jawapan yang sopan.</p>
      <p><b>Pascasyarat</b> mesti sentiasa benar selepas kaedah dijalankan. Ia menerangkan hasilnya: apa yang dipulangkan, atau nilai atribut objek selepas itu.</p>`,
    cam: cam('api', -0.2, 0.3), lit: 'doc', look: {}, scene: 'api',
    fig: "Pustaka dan dokumentasinya",
  },
  {
    kicker: '1.9', title: "Tandatangan kaedah", sub: "parameter, argumen, nilai pulangan",
    body: `
      <p class="lede"><b>Kaedah</b> ialah blok kod bernama yang hanya dijalankan apabila dipanggil. <b>Blok</b> ialah mana-mana kod dalam pendakap.</p>
      <p><b>Pengabstrakan prosedur</b>: anda boleh menggunakan kaedah dengan mengetahui apa yang dilakukannya, tanpa mengetahui cara ia ditulis. Pengepalanya memberitahu apa yang anda perlukan:</p>
      ${pre(["public static double pow(double base, double exponent)"])}
      <p><b>Parameter</b> ialah pemboleh ubah yang diisytiharkan dalam pengepala (<code>base</code>, <code>exponent</code>), digunakan di dalam kaedah. <b>Tandatangan kaedah</b> ialah nama kaedah dan senarai jenis parameter yang tersusun: <code>pow(double, double)</code>. Kaedah tanpa parameter mempunyai senarai kosong: <code>length()</code>.</p>
      <p><b>Argumen</b> ialah nilai yang dihantar semasa kaedah dipanggil. Argumen mesti sepadan dengan parameter dari segi bilangan dan tertib. Argumen dihantar secara <b>mengikut nilai</b>: setiap parameter bermula sebagai salinan argumennya. Dalam rajah, ${P.base} dan ${P.exp} menjadi salinan ${P.args[0]} dan ${P.args[1]}.</p>
      ${pre(P.lines, ['', P.r])}
      <p>Kaedah <b>bukan void</b> memulangkan nilai berjenis pulangannya; untuk menggunakannya, simpan dalam pemboleh ubah atau gunakan dalam ungkapan. Kaedah <b>void</b> tidak memulangkan apa-apa, jadi ia tidak boleh menjadi sebahagian daripada ungkapan: <code>int x = System.out.println(5);</code> tidak berkompil.</p>
      <p>Kaedah <b>dilebihmuatkan</b> (overloaded) apabila beberapa kaedah mempunyai nama yang sama dengan tandatangan yang berbeza: <code>Math.abs(int)</code> dan <code>Math.abs(double)</code>. Argumen menentukan yang mana dijalankan.</p>
      <p>Panggilan mengganggu jujukan pernyataan: pernyataan kaedah dijalankan dahulu, dan apabila yang terakhir (atau <code>return</code>) selesai, kawalan kembali ke tempat sejurus selepas panggilan.</p>`,
    cam: cam('method', -0.2, 0.4), lit: 'pow', look: {}, scene: 'method',
    fig: "Kaedah sebagai mesin",
  },
  {
    kicker: '1.10–1.11', title: "Kaedah kelas dan kelas Math", sub: "kaedah statik, dan Math.random()",
    body: `
      <p class="lede"><b>Kaedah kelas</b> milik kelas, bukan mana-mana satu objek. Pengepalanya mempunyai kata kunci <code>static</code>, dan ia dipanggil dengan nama kelas dan operator titik: <code>Math.sqrt(2.0)</code>. Di dalam kelas yang mentakrifkannya, nama kelas boleh ditinggalkan.</p>
      <p>Kelas <b>Math</b> berada dalam <code>java.lang</code>, jadi ia tersedia tanpa import, dan hanya mempunyai kaedah kelas. Java Quick Reference menyenaraikan lima:</p>
      ${tbl(['method', 'returns'], [["<code>static int abs(int x)</code>", "nilai mutlak bagi int"], ["<code>static double abs(double x)</code>", "nilai mutlak bagi double"], ["<code>static double pow(double base, double exponent)</code>", "base dikuasakan exponent"], ["<code>static double sqrt(double x)</code>", "punca kuasa dua tak negatif"], ["<code>static double random()</code>", "double ≥ 0.0 dan &lt; 1.0"]])}
      <p>Julat <code>Math.random()</code> merangkumi 0.0 (titik hujung <b>inklusif</b>) dan tidak merangkumi 1.0 (titik hujung <b>eksklusif</b>). Aritmetik dan penukaran jenis menggerakkannya ke julat yang anda mahu:</p>
      ${pre([RD.line])}
      <p>Rajah melakukannya langkah demi langkah. <code>* ${RD.n}</code> meregangkan [0.0, 1.0) kepada [0.0, ${RD.n}.0). <code>(int)</code> memangkas setiap bahagian kepada 0, 1, …, ${RD.n - 1}: ${RD.n} bahagian sama, jadi ${RD.n} nilai yang sama kemungkinannya. <code>+ ${RD.lo}</code> menganjakkannya kepada ${RD.lo}, …, ${RD.lo + RD.n - 1}. Secara umum, <code>(int) (Math.random() * count) + low</code> memberikan satu daripada <code>count</code> int bermula pada <code>low</code>.</p>
      <p>${RD.k} lontarannya jatuh pada ${rollCounts.map((n, i) => `${n} on ${i + RD.lo}`).join(', ')}: sama kemungkinan tidak bermakna sama kerap dalam larian yang pendek.</p>`,
    cam: cam('random', -0.2, 0.3), lit: 'range', look: {}, scene: 'random',
    fig: "Math.random(), diskalakan dan dianjak",
  },
  {
    kicker: '1.12', title: "Objek: tika bagi kelas", sub: "pelan tindakan dan apa yang dihasilkannya",
    body: `
      <p class="lede"><b>Kelas</b> ialah pelaksanaan formal, atau pelan tindakan, bagi atribut dan kelakuan sesebuah objek. <b>Objek</b> ialah satu <b>tika</b> tertentu bagi kelas, dengan nilainya sendiri untuk atribut tersebut.</p>
      <p>Rajah menggunakan kelas hipotesis, Book, dengan dua atribut (tajuk dan bilangan halaman) dan dua kelakuan (<code>getTitle()</code> dan <code>getPages()</code>). Setiap Book yang dihasilkan daripadanya mempunyai tajuk dan halamannya sendiri: ${M.BOOKS.map(b => `"${b.title}", ${b.pages}`).join('; ')}.</p>
      <p>Kelas yang berkaitan boleh berkongsi atribut dan kelakuan sepunya dengan meletakkannya dalam satu kelas, iaitu <b>superkelas</b>. Kelas yang memperluaskannya, iaitu <b>subkelas</b>, menggunakan atribut dan kelakuan itu tanpa menulisnya semula: hubungan <b>pewarisan</b>. (Mereka bentuk dan menulis pewarisan berada di luar kursus.)</p>
      <p>Setiap kelas dalam Java ialah subkelas bagi kelas <b>Object</b>, itulah sebabnya setiap objek mempunyai kaedah seperti <code>toString()</code> dan <code>equals</code>.</p>
      <p>Pemboleh ubah berjenis rujukan menyimpan <b>rujukan objek</b>, yang boleh dianggap sebagai alamat memori objek itu: anak panah dalam rajah, bukan objeknya.</p>
      ${pre(["Book b;", "String s;"], ["b boleh menyimpan rujukan kepada Book", "s boleh menyimpan rujukan kepada String"])}`,
    cam: cam('blueprint', -0.2, 0.4), lit: 'class', look: {}, scene: 'blueprint',
    fig: "Kelas dan objeknya",
  },
  {
    kicker: '1.13', title: "Penciptaan dan storan objek", sub: "new, pembina dan null",
    body: `
      <p class="lede">Objek dicipta dengan kata kunci <b><code>new</code></b> diikuti panggilan kepada salah satu <b>pembina</b> kelas itu.</p>
      <p>Pembina mempunyai nama yang sama dengan kelasnya. <b>Tandatangan</b>nya ialah nama itu dan senarai jenis parameter yang tersusun; pengepalanya menyenaraikan jenis dan nama parameter. Dokumentasi Book hipotesis menyenaraikan:</p>
      ${pre(M.BOOK_DOC)}
      <p>Dua pembina dengan tandatangan yang berbeza: pembina itu <b>dilebihmuatkan</b>, dan argumen menentukan yang mana dipanggil. <code>new Book("${B0.title}")</code> memanggil yang kedua.</p>
      ${pre(M.NEWOBJ)}
      <p>Rajah menjalankan baris pertama mengikut tertib: <code>new</code> menyediakan memori untuk Book; pembina dijalankan, parameternya menetapkan nilai awal atribut; kemudian rujukan kepada objek baharu disimpan dalam <code>b</code>. Seperti panggilan kaedah, panggilan pembina mengganggu jujukan pernyataan, dan kawalan kembali ke tempat sejurus selepas panggilan apabila pernyataan terakhirnya selesai dijalankan.</p>
      <p>Argumen pembina mesti serasi dari segi bilangan dan tertib dengan jenis parameter, dan dihantar mengikut nilai: <code>new Book(${B0.pages}, "${B0.title}")</code> tidak berkompil, kerana tiada pembina yang menerima int kemudian String.</p>
      <p>Pemboleh ubah berjenis rujukan menyimpan rujukan objek atau, jika tiada objek, <code>null</code>: <code>c</code> merujuk kepada tiada apa-apa.</p>`,
    cam: cam('newobj', -0.2, 0.4), lit: 'nobj', look: {}, scene: 'newobj',
    fig: "new Book(…)",
  },
  {
    kicker: '1.14', title: "Memanggil kaedah tika", sub: "operator titik, dan null",
    body: `
      <p class="lede"><b>Kaedah tika</b> dipanggil pada objek kelas itu, dengan nama objek, operator titik dan kaedahnya: <code>b.getPages()</code>.</p>
      ${pre(M.CALL, [`p ialah ${B0.pages}`, 'NullPointerException'])}
      <p>Panggilan itu mengikut rujukan dalam <code>b</code> ke objeknya, menjalankan <code>getPages()</code> pada objek itu, dan int yang dipulangkannya (${B0.pages}) disimpan dalam <code>p</code>. Objek Book yang lain akan menjawab dengan halamannya sendiri.</p>
      <p><code>c</code> ialah <code>null</code>: tiada objek untuk dituju oleh anak panah. Memanggil kaedah pada rujukan null melontarkan <b>NullPointerException</b> apabila baris itu dijalankan. Ia berkompil: pengkompil hanya menyemak bahawa Book mempunyai <code>getPages()</code>.</p>
      <p>Bandingkan kaedah kelas pada halaman 1.10: <code>Math.sqrt(x)</code> dipanggil pada kelas; <code>s.length()</code> dipanggil pada satu objek String, dan menjawab bagi rentetan itu sahaja.</p>`,
    cam: cam('call', -0.2, 0.3), lit: 'callpt', look: {}, scene: 'call',
    fig: "Panggilan melalui rujukan",
  },
  {
    kicker: '1.15', title: "Objek String", sub: "tak boleh ubah; penyambungan menghasilkan yang baharu",
    body: `
      <p class="lede">Objek <b>String</b> mewakili jujukan aksara. Ia dibuat daripada literal rentetan, <code>"cat"</code>, atau dengan pembina, <code>new String("cat")</code>. String berada dalam <code>java.lang</code>, tersedia secara lalai.</p>
      <p>Objek String adalah <b>tak boleh ubah</b>: setelah dicipta, aksaranya tidak pernah berubah. Kaedah yang dipanggil pada String tidak mengubahnya; ia memulangkan nilai baharu.</p>
      ${pre(M.CONCAT_RUN.map(r => r.line), M.CONCAT_RUN.map(r => `${r.v} ialah "${r.s}"`))}
      <p><code>+</code> dan <code>+=</code> <b>menyambung</b> String, menghasilkan objek String yang <b>baharu</b>. Dalam rajah, <code>s = s + "s"</code> membina "${M.CONCAT_RUN[1].s}" dan menuding s kepadanya; objek "${M.CONCAT_RUN[0].s}" masih tepat "${M.CONCAT_RUN[0].s}".</p>
      <p>Primitif yang disambung dengan String ditukar kepada String. <code>+</code> berfungsi dari kiri ke kanan, jadi tempat String mula muncul adalah penting: dalam <code>${M.CONCAT_RUN[2].line.split(' = ')[1].slice(0, -1)}</code>, setiap nombor disambung sebagai teks; dalam <code>${M.CONCAT_RUN[3].line.split(' = ')[1].slice(0, -1)}</code>, 1 + 2 ditambah dahulu, sebagai int.</p>
      <p>Mana-mana objek boleh disambung dengan String: Java memanggil kaedah <code>toString</code> objek itu, yang dimiliki setiap kelas daripada Object, dan yang memulangkan rentetan yang mewakili objek itu. Subkelas sering <b>mengatasi</b> (override) kaedah ini (kaedah public dengan tandatangan yang sama seperti superkelasnya, dengan kelakuan sendiri); menulis pengatasan sedemikian berada di luar kursus.</p>`,
    cam: cam('concat', -0.2, 0.5), lit: 'sobjs', look: {}, scene: 'concat',
    fig: "Penyambungan menghasilkan objek baharu",
  },
  {
    kicker: '1.15', title: "Kaedah String", sub: "indeks, length, substring, indexOf",
    body: `
      <p class="lede">Aksara sesebuah String mempunyai <b>indeks</b> dari 0 hingga satu kurang daripada panjangnya. Menggunakan indeks di luar julat itu melontarkan <b>StringIndexOutOfBoundsException</b>.</p>
      <p>Java Quick Reference menyenaraikan kaedah String ini (dan pembinanya; <code>split</code> datang bersama fail teks, dalam topik 4.6):</p>
      ${tbl(['method', 'returns'], [["<code>int length()</code>", "bilangan aksara"], ["<code>String substring(int from, int to)</code>", "aksara dari indeks <code>from</code> hingga indeks <code>to - 1</code>"], ["<code>String substring(int from)</code>", "<code>substring(from, length())</code>"], ["<code>int indexOf(String str)</code>", "indeks kemunculan pertama <code>str</code>; −1 jika tidak ditemui"], ["<code>boolean equals(Object other)</code>", "halaman seterusnya"], ["<code>int compareTo(String other)</code>", "halaman seterusnya"]])}
      ${pre([`String s = "${M.WORD}";`, ...M.SOPS.map(o => o.code + ';')], ['', ...M.SOPS.map(o => o.res)])}
      <p><code>to</code> ialah indeks pertama yang <b>ditinggalkan</b>, jadi <code>substring(from, to)</code> mempunyai <code>to - from</code> aksara. <code>indexOf</code> hanya menemui kemunculan pertama: "NA" juga bermula pada indeks ${M.WORD.indexOf('NA', M.SOPS[3].at + 1)}.</p>
      <p>Rentetan yang menyimpan satu aksara pada <code>index</code> ialah <code>substring(index, index + 1)</code>.</p>`,
    cam: cam('tiles', -0.2, 0.5), lit: 'chars', look: {}, scene: 'tiles',
    fig: "Jubin di atas indeks",
  },
  {
    kicker: '1.15', title: "Membandingkan rentetan", sub: "equals, compareTo, dan bukan ==",
    body: `
      <p class="lede"><code>equals</code> bertanya sama ada dua String menyimpan jujukan aksara yang sama. <code>compareTo</code> bertanya yang mana datang dahulu.</p>
      ${pre(CMP.lines, CMP.out)}
      <p><code>a</code> dan <code>b</code> merujuk dua objek berlainan yang menyimpan aksara yang sama. <code>a.equals(b)</code> membandingkan aksara, pasangan demi pasangan: ${CMP.out[3]}. <code>a == b</code> membandingkan rujukan, iaitu sama ada keduanya menuding ke objek yang sama: ${CMP.out[2]}. Bandingkan String dengan <code>equals</code>. (Membandingkan rujukan dengan <code>==</code> kembali dalam topik 2.6.)</p>
      <p><code>a.compareTo(other)</code> memulangkan nilai kurang daripada 0 jika <code>a</code> datang sebelum <code>other</code>, 0 jika sama, dan lebih besar daripada 0 jika <code>a</code> datang selepas. String disusun berdasarkan abjad: aksara pertama yang berbeza menentukannya. "${CMP.a}" dan "${CMP.c}" sama sehingga indeks ${CMP.diff}, tempat '${CMP.a[CMP.diff]}' datang selepas '${CMP.c[CMP.diff]}', jadi hasilnya positif. Bergantunglah pada tandanya sahaja: itu sahaja yang dijanjikan oleh Quick Reference.</p>
      <p>Kursus ini menggunakan <code>equals</code> hanya untuk membandingkan String dengan String lain.</p>`,
    cam: cam('compare', -0.2, 0.5), lit: 'cmpobjs', look: {}, scene: 'compare',
    fig: "Aksara sama, objek berbeza",
  },
];

const step = (s, key, n) => M.stepAt(M.U(s, key), n);
export const PLATES = {
  cells: { text: "Setiap pemboleh ubah ialah kotak dalam memori dengan nama dan jenis. Kotak int menyimpan nilainya; kotak String menyimpan rujukan.", facts: s => { const m = M.refsAfter(step(s, 'refs', 5).k); return [['score', m.score ?? '—'], ['copy', m.copy ?? '—']]; } },
  object: { text: "Objek String: aksaranya berada di sini, bukan dalam mana-mana pemboleh ubah.", facts: () => [['characters', `"${R.name}"`], ["rujukan kepadanya", "name dan other"]] },
  refs: { text: "Rujukan dilukis sebagai anak panah. other = name menyalin anak panah, jadi kedua-dua pemboleh ubah merujuk satu objek yang sama.", facts: () => [['objects', '1'], ['references', '2']] },
  value: { text: "Nilai primitif bergerak antara kotak: penugasan menyalinnya, dan kotak asalnya mengekalkan nilainya sendiri.", facts: () => [['copied', R.score], ["kemudian copy ditetapkan kepada", R.later]] },
  pipeline: { text: "Kod sumber dikompil menjadi bytecode, yang dijalankan oleh Java Virtual Machine. Ralat menghentikan aturcara di tempat ia ditemui.", facts: () => M.STATIONS.map((n, i) => [`${i + 1}`, n]) },
  compiler: { text: "Pengkompil menyemak kod berdasarkan peraturan bahasa. Ralat sintaks dikesan di sini, dan mesti dibetulkan sebelum apa-apa dijalankan.", facts: () => [['catches', "ralat sintaks"], ['message', syn.msg]] },
  jvm: { text: "JVM menjalankan aturcara. Ralat masa larian seperti pengecualian menghentikannya di sini, secara tidak normal.", facts: () => [['catches', "ralat masa larian"], ['message', exc.msg]] },
  program: { text: "Tiga aturcara, masing-masing dengan satu jenis ralat: sintaks, masa larian, logik.", facts: s => { const a = M.compileAt(M.U(s, 'compile')); return [['program', `${a.pass + 1} daripada 3`], ['error', M.COMPILE[a.pass].kind]]; } },
  typed: { text: "Lima pemboleh ubah daripada tiga jenis primitif. Jenis ialah satu set nilai: kotak int menerima integer, kotak double nombor nyata, kotak boolean true atau false.", facts: () => M.TYPES.map(t => [t.line, t.error ? "ralat kompil" : t.stored]) },
  literal: { text: "Literal: nilai seperti yang ditulis dalam kod. Literal int melebar ke dalam pemboleh ubah double; literal double tidak muat dalam pemboleh ubah int.", facts: () => [["7 ke dalam double", M.TYPES[3].stored], ["2.5 ke dalam int", "ralat kompil"]] },
  console: { text: "Konsol. print membiarkan kursor selepas apa yang dicetaknya; println menggerakkannya ke baris baharu. Jujukan escape: \\\" \\\\ \\n.", facts: () => M.consoleAt(M.PRINT.length).split('\n').map((l, i) => [`line ${i + 1}`, esc(l)]) },
  blocks: { text: `${A.a} blok diagihkan kepada kumpulan sebanyak ${A.b}: kumpulan penuh ialah ${A.a} / ${A.b}, blok yang berbaki ialah ${A.a} % ${A.b}.`, facts: () => A.lines.map((l, i) => [esc(l.slice(19, -2)), A.out[i]]) },
  fraction: { text: `Dengan double dalam pembahagian itu, blok yang berbaki dikira sebagai pecahan kumpulan: ${A.r} daripada ${A.b}.`, facts: () => [[`${A.a}.0 / ${A.b}`, A.out[2]]] },
  vars: { text: "Tiga pemboleh ubah int. Setiap penugasan menggantikan nilai sebuah kotak; nilai lama hilang.", facts: s => { const m = M.swapAfter(step(s, 'assign', 5).k); return ['a', 'b', 'temp'].map(v => [v, m[v] ?? '—']); } },
  copy: { text: "Nilai sebelah kanan, disalin ke dalam pemboleh ubah di sebelah kiri.", facts: () => [['before', `a ${M.SWAP.a}, b ${M.SWAP.b}`], ['after', `a ${M.swapAfter(4).a}, b ${M.swapAfter(4).b}`]] },
  numline: { text: "Garis nombor, dengan int pada tandanya.", facts: () => M.CASTS.map(x => [`x = ${x}`, `(int) ${M.trunc(x)}, dibundarkan ${M.round(x)}`]) },
  double: { text: "Double sebelum ditukar jenis.", facts: s => [['x', M.castAt(M.U(s, 'cast')).x]] },
  trunc: { text: "(int) membuang digit selepas titik perpuluhan: nilai positif bergerak ke bawah, nilai negatif ke atas. Sentiasa ke arah sifar.", facts: s => { const x = M.castAt(M.U(s, 'cast')).x; return [['x', x], ["(int) x", M.trunc(x)]]; } },
  round: { text: "Tambah 0.5 (tolak, bagi x negatif), kemudian pangkas: integer terdekat.", facts: s => { const x = M.castAt(M.U(s, 'cast')).x; return [['x', x], [`(int) (x ${x >= 0 ? '+' : '-'} 0.5)`, M.round(x)]]; } },
  ring: { text: `Setiap int, mengikut tertib, sebagai gelang (bukan mengikut skala): ${M.INT.bytes} bait menyimpan nilai dari MIN_VALUE hingga MAX_VALUE. Menambah 1 kepada MAX_VALUE melintasi sambungan.`, facts: () => [['MAX_VALUE', M.INT.max], ['MIN_VALUE', M.INT.min]] },
  n: { text: "n, ditambah satu demi satu. Melepasi MAX_VALUE ia berpusing ke MIN_VALUE: limpahan integer, tanpa ralat.", facts: s => { const st = step(s, 'overflow', M.OVF.lines.length); return [['n', M.ovfAfter(Math.max(st.k, 0))]]; } },
  score: { text: "Satu pemboleh ubah int, diubah oleh setiap penugasan majmuk.", facts: s => { const st = step(s, 'compound', C.lines.length); return [['line', st.k >= 0 ? esc(C.lines[st.k]) : '—'], ['score', st.k >= 0 ? C.vals[st.k] : '—']]; } },
  tape: { text: "Nilai score selepas setiap baris, mengikut tertib.", facts: () => C.lines.map((l, i) => [esc(l), C.vals[i]]) },
  op: { text: "x op= y bermaksud x = x op y: aritmetik pada nilai lama, kemudian penugasan.", facts: () => [["score += 5", "score = score + 5"], ['score++', "score = score + 1"]] },
  library: { text: "Kelas dikumpulkan dalam pakej. Kelas dalam java.lang, seperti String dan Math, tersedia secara lalai.", facts: () => M.PKGS.map(p => [p.name, p.classes.join(', ')]) },
  doc: { text: "Dokumentasi daripada komen Javadoc: apa yang dilakukan oleh substring, prasyaratnya, dan tandatangannya. Cukup untuk menggunakannya tanpa kodnya.", facts: () => [['signature', 'substring(int, int)'], ['returns', "String baharu"]] },
  pow: { text: "Math.pow: dua parameter double, dan double dipulangkan. Argumen int-nya dilebarkan ke dalam parameter double.", facts: () => [['signature', 'pow(double, double)'], ['returns', P.r]] },
  println: { text: "println ialah void: ia mencetak, dan tidak memulangkan apa-apa untuk disimpan.", facts: () => [['prints', P.r], ['returns', 'nothing']] },
  result: { text: "r menyimpan nilai yang dipulangkan oleh panggilan itu.", facts: () => [['r', P.r]] },
  args: { text: "Argumen. Setiap parameter bermula sebagai salinan argumennya: panggilan mengikut nilai.", facts: () => [['base', P.args[0]], ['exponent', P.args[1]]] },
  ret: { text: "Nilai pulangan, berjenis pulangan kaedah, double.", facts: () => [['Math.pow(' + P.base + ', ' + P.exp + ')', P.r]] },
  range: { text: "Julat Math.random(), diregangkan oleh pendaraban, dipotong oleh (int) menjadi nombor bulat, dianjak oleh penambahan.", facts: () => [['Math.random()', "0.0 ≤ x < 1.0"], [`* ${RD.n}`, `0.0 ≤ x < ${RD.n}.0`], ['(int)', `0 … ${RD.n - 1}`], [`+ ${RD.lo}`, `${RD.lo} … ${RD.lo + RD.n - 1}`]] },
  bars: { text: `${RD.k} lontaran. Setiap nilai mendapat bahagian julat yang sama, jadi setiap satu sama kemungkinannya.`, facts: s => M.rollCounts(M.randAt(M.U(s, 'random')).drop).map((n, i) => [`${i + RD.lo}`, n]) },
  roll: { text: "Satu lontaran: double rawak, dibawa melalui ungkapan sehingga menjadi int.", facts: () => [["kebarangkalian bagi setiap nilai", `1 daripada ${RD.n}`]] },
  class: { text: "Kelas: pelan tindakan yang menamakan atribut yang dimiliki setiap Book dan kelakuan yang boleh dilakukan oleh setiap Book. Hipotesis.", facts: () => [['attributes', "title, pages"], ['behaviors', 'getTitle(), getPages()']] },
  objclass: { text: "Object, superkelas bagi setiap kelas dalam Java.", facts: () => [["Book ialah", "subkelas Object"]] },
  instances: { text: "Objek: tika bagi Book, masing-masing dengan nilai atributnya sendiri.", facts: () => M.BOOKS.map((b, i) => [`object ${i + 1}`, `"${b.title}", ${b.pages}`]) },
  nvars: { text: "Pemboleh ubah rujukan berjenis Book: b akan menyimpan rujukan; c menyimpan null.", facts: () => [['b', "satu rujukan"], ['c', 'null']] },
  nobj: { text: "Objek yang dibuat oleh new. Pembina menetapkan atributnya daripada parameternya.", facts: () => [['title', `"${B0.title}"`], ['pages', B0.pages]] },
  nref: { text: "Rujukan kepada objek baharu, disimpan dalam b paling akhir.", facts: () => [['b', "→ objek Book"]] },
  nargs: { text: "Argumen pembina, disalin ke dalam parameternya mengikut tertib: String, kemudian int.", facts: () => [['signature', 'Book(String, int)']] },
  cvars: { text: "b merujuk Book; c ialah null.", facts: () => [['b', "→ sebuah Book"], ['c', 'null']] },
  cobj: { text: "Objek yang dirujuk oleh b. getPages()-nya menjawab dengan halamannya sendiri.", facts: () => [['pages', B0.pages]] },
  cref: { text: "Panggilan mengikut anak panah ini ke objek.", facts: () => [['b.getPages()', B0.pages]] },
  p: { text: "p menyimpan int yang dipulangkan oleh getPages().", facts: () => [['p', B0.pages]] },
  callpt: { text: "Panggilan kaedah bergerak menyusuri rujukan. Dari c tiada apa-apa untuk disusuri: NullPointerException.", facts: s => { const c = M.callAt(M.U(s, 'call')); return [['call', c.line >= 0 ? M.CALL[c.line] : '—'], ['result', c.npe ? 'NullPointerException' : c.back > 0.98 ? B0.pages : '—']]; } },
  cret: { text: "Int yang dipulangkan, disalin ke dalam p.", facts: () => [['value', B0.pages]] },
  svars: { text: "Pemboleh ubah String menyimpan rujukan, bukan aksara.", facts: () => M.CONCAT_RUN.filter((r, i, a) => a.findLastIndex(x => x.v === r.v) === i).map(r => [r.v, `"${r.s}"`]) },
  sobjs: { text: "Objek String. Setiap penyambungan menghasilkan yang baharu; tiada satu pun yang pernah diubah.", facts: () => M.CONCAT_RUN.map((r, i) => [`object ${i + 1}`, `"${r.s}"`]) },
  srefs: { text: "s dituding ke objek baharu; yang lama tidak berubah, dan tiada pemboleh ubah di sini yang merujuknya sekarang.", facts: () => [["s sebelum", `"${M.CONCAT_RUN[0].s}"`], ["s selepas", `"${M.CONCAT_RUN[1].s}"`]] },
  chars: { text: `"${M.WORD}": ${M.WORD.length} aksara pada indeks 0 hingga ${M.WORD.length - 1}.`, facts: s => { const op = M.SOPS[M.sopAt(M.U(s, 'tiles')).i]; return [['call', op.code], ['returns', op.res]]; } },
  window: { text: "indexOf menggelongsorkan teks sepanjang rentetan dan berhenti di tempat pertama yang sepadan; jika tidak pernah sepadan, −1.", facts: () => M.SOPS.filter(o => o.find).map(o => [o.code, o.res]) },
  bounds: { text: "from ialah indeks pertama yang diambil; to ialah indeks pertama yang ditinggalkan.", facts: () => M.SOPS.filter(o => o.from !== undefined).map(o => [o.code, o.res]) },
  cmpvars: { text: "Dua pemboleh ubah String yang menyimpan rujukan kepada dua objek berlainan.", facts: () => [["a == b", CMP.out[2]]] },
  cmpobjs: { text: "Dua objek dengan aksara yang sama. equals membandingkan aksara; == membandingkan objek yang mana.", facts: () => [['a.equals(b)', CMP.out[3]], ["a == b", CMP.out[2]]] },
  cmppeach: { text: `compareTo membandingkan aksara demi aksara; perbezaan pertama menentukan tertib.`, facts: () => [["perbezaan pertama", `index ${CMP.diff}`], [`"${CMP.a}".compareTo("${CMP.c}")`, 'positive']] },
  cmprefs: { text: "Rujukan. a == b benar hanya apabila kedua-dua anak panah menuding ke satu objek.", facts: () => [["objek yang sama", 'no']] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program, output and count comes from model.js, which runs the programs' own text.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// a program as the exam sets it; hl: line indices to set in red
const pre = (lines, hl = []) => `<pre class="code">${lines.map((l, i) => hl.includes(i) ? `<span class="r">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const c = s => `<code>${esc(s)}</code>`;
const out = S => c(S.text);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (key, dx, dy, dist, az = -6, el = 6) => ({ target: [ST[key] + dx, dy, 0], az, el, dist });
const at = (S, key) => s => M.play(S, M.T(s, key));
const lineNo = st => st.line >= 0 ? `line ${st.line + 1}` : 'finished';
const val = v => v === undefined ? '—' : typeof v === 'string' ? `"${v}"` : M.show(v);
const R = M.ROBOT, R2 = M.ROBOT2, CL = M.CLOCK;
const goalSq = `lajur ${R.goal[0] + 1}, baris ${R.goal[1] + 1}`;
const EVEN_IF = ['IF(n MOD 2 = 0)', '{', "  even ← true", '}', 'ELSE', '{', "  even ← false", '}'], EVEN_B = ["even ← (n MOD 2 = 0)"];
const evens = [7, 10].map(n => [n, M.run(["n ← " + n, ...EVEN_IF]).vars.even, M.run(["n ← " + n, ...EVEN_B]).vars.even]);
const SEARCH = ["found ← false", "FOR EACH item IN aList", '{', '  IF(item = target)', '  {', "    found ← true", '  }', '}'];
const CONTRARY = ["PROCEDURE contrary(prog)", '{', '  IF(halts(prog, prog))', '  {', "    REPEAT UNTIL(false)", '    {', '    }', '  }', '}'];
const truth = [[true, true], [true, false], [false, true], [false, false]].map(([p, q]) => [p, q, ...["p AND q", "p OR q", "NOT p"].map(e => M.run([`p ← ${p}`, `q ← ${q}`, `r ← ${e}`]).vars.r)]);
const B0 = M.BOOLS, CN = M.CONDS;
const lastBin = M.BIN[M.BIN.length - 1];

export const PAGES = [
  {
    kicker: "Bab 3", title: "Algoritma dan pengaturcaraan", sub: "pseudokod peperiksaan, dijalankan baris demi baris",
    body: `
      <p class="lede">Satu <b>algoritma</b> ialah set arahan terhingga yang menyempurnakan tugas tertentu. Aturcara ialah algoritma yang ditulis dalam bahasa pengaturcaraan, supaya komputer boleh melaksanakannya.</p>
      <p>Rajah menjalankan aturcara dalam pseudokod peperiksaan itu sendiri. Robot (segi tiga merah) bermula di petak kiri bawah menghadap ke kanan, dan mesti sampai ke petak matlamat biru di ${goalSq}. <code>GoalReached()</code> ialah prosedur yang memulangkan <code>true</code> apabila robot berada di matlamat, seperti soalan peperiksaan mentakrifkan prosedur sedemikian.</p>
      ${pre(M.MAZE.lines)}
      <p>Setiap kali gelung berulang, robot bergerak ke hadapan jika petak di hadapan terbuka, dan jika tidak, ia berpusing ke kiri. Ia menyemak matlamat ${M.MAZE_CHECKS} kali, bergerak ${M.MAZE_MOVES} petak dan berpusing ${M.MAZE_TURNS} kali. Garis merah pada kad ialah pernyataan yang sedang dijalankan.</p>
      <p>Tiga perkara membina setiap algoritma: <b>penjujukan</b> (langkah mengikut urutan), <b>pemilihan</b> (<code>IF</code>: langkah yang dijalankan bergantung pada syarat) dan <b>lelaran</b> (<code>REPEAT</code>: langkah dijalankan semula). Algoritma yang sama boleh ditulis dalam bahasa semula jadi, sebagai gambar rajah, dalam pseudokod, atau dalam bahasa pengaturcaraan.</p>
      <p>Arahan robot terdapat pada helaian rujukan peperiksaan: <code>MOVE_FORWARD()</code>, <code>ROTATE_LEFT()</code> dan <code>ROTATE_RIGHT()</code> (90° di tempat), dan <code>CAN_MOVE(direction)</code>, true jika petak ke arah itu (kiri, kanan, hadapan atau belakang, dari arah robot menghadap) terbuka. Robot yang diarahkan bergerak ke petak yang disekat atau keluar dari grid kekal di tempatnya, dan aturcara berhenti.</p>
      <p>Bab ini ialah AP Computer Science Principles Idea Besar 3, yang terbesar dalam peperiksaan: <b>30–35%</b> daripada soalan aneka pilihan. Helaian rujukan, dengan setiap pernyataan yang digunakan di sini, disediakan dalam peperiksaan.</p>`,
    cam: cam('maze', -0.65, 0, 23), lit: 'robot', look: {}, scene: 'maze',
    fig: "Robot, dijalankan oleh gelung",
  },
  {
    kicker: '3.1', title: "Pemboleh ubah dan penugasan", sub: "nama bagi sesuatu nilai",
    body: `
      <p class="lede">Satu <b>pemboleh ubah</b> ialah pengabstrakan dalam aturcara yang menyimpan nilai. Ia mempunyai storan untuk satu nilai pada satu masa, walaupun nilai itu boleh jadi senarai yang menyimpan banyak nilai.</p>
      <p><b>Operator penugasan</b> ${c('←')} mengubah nilai yang diwakili oleh pemboleh ubah. ${c("a ← expression")} menilai ungkapan, kemudian meletakkan salinan hasilnya dalam <code>a</code>. Pemboleh ubah menyimpan nilai yang paling baharu ditugaskan kepadanya:</p>
      ${pre(M.VARS.lines.slice(0, 4), [1])}
      <p>memaparkan ${c(M.VARS.out[0])}: baris 2 menyalin nilai 1 ke dalam <code>b</code>, dan mengubah <code>a</code> selepas itu tidak sampai kembali ke dalam <code>b</code>.</p>
      <p>Selebihnya aturcara menukar ganti <code>a</code> dan <code>b</code>. Ia memerlukan pemboleh ubah ketiga: ${c("a ← b")} sahaja akan menimpa <code>a</code> sebelum nilainya disimpan. Jadi <code>temp</code> menyimpan salinan dahulu. Keseluruhan aturcara memaparkan ${out(M.VARS)}.</p>
      <p>Bahasa pengaturcaraan menyediakan <b>jenis</b> data: nombor, Boolean, rentetan dan senarai. Sesetengah nilai lebih sesuai dengan satu jenis berbanding yang lain: kiraan sebagai nombor, tetapan ya-atau-tidak sebagai Boolean, poskod sebagai rentetan (ia tidak pernah dijumlahkan, dan mungkin bermula dengan 0).</p>
      <p><b>Nama yang bermakna</b>, seperti <code>score</code> atau <code>canVote</code> dan bukan <code>x</code>, menjadikan kod lebih mudah dibaca dan menyatakan apa yang diwakili oleh setiap nilai.</p>`,
    cam: cam('vars', 0, 0.2, 21), lit: 'cells', look: {}, scene: 'vars',
    fig: "Penugasan menyalin nilai",
  },
  {
    kicker: '3.2', title: "Senarai dan pengabstrakan data", sub: "banyak nilai di bawah satu nama",
    body: `
      <p class="lede">Satu <b>senarai</b> ialah jujukan <b>elemen</b> yang tertib. Setiap elemen mempunyai <b>indeks</b> unik: dalam peperiksaan, elemen pertama berada pada indeks 1.</p>
      ${pre(M.LIST.lines)}
      <p>${c(M.LIST.lines[0])} mencipta senarai empat elemen; ${c("aList ← []")} akan mencipta senarai kosong. ${c(M.LIST.lines[1])} menugaskan <b>salinan</b> senarai, jadi mengubah <code>scores[1]</code> selepas itu tidak menjejaskan <code>copy</code>: aturcara memaparkan ${out(M.LIST)}.</p>
      <p>Indeks bermula dari 1 hingga panjang senarai. Menggunakan sebarang indeks lain, seperti <code>scores[5]</code> di sini, ialah ralat: aturcara memaparkan mesej ralat dan berhenti.</p>
      <p><b>Pengabstrakan data</b> memberi nama kepada koleksi data, memisahkan apa itu (senarai skor ujian) daripada butiran konkrit cara ia disimpan. Aturcara yang ditulis dengan senarai <code>scores</code> berfungsi sama sama ada terdapat empat skor atau empat ratus: ia lebih mudah dibangunkan dan diselenggara berbanding yang mempunyai pemboleh ubah berasingan bagi setiap skor.</p>
      <p>Senarai membolehkan banyak item berkaitan dilayan sebagai satu nilai, dan elemennya boleh terdiri daripada jenis yang berbeza. Bahasa memanggil senarai dengan nama yang berbeza, seperti <b>tatasusunan</b>.</p>
      <p>Satu <b>rentetan</b> ialah jujukan aksara yang tertib, diindeks dengan cara yang sama: dalam <code>"data"</code>, aksara pada indeks 1 ialah <code>d</code>.</p>`,
    cam: cam('list', -0.2, 0, 22), lit: 'copy', look: {}, scene: 'list',
    fig: "Senarai dan salinannya",
  },
  {
    kicker: '3.3', title: "Ungkapan matematik", sub: "penjujukan, aritmetik, dan MOD",
    body: `
      <p class="lede"><b>Penjujukan</b> ialah melaksanakan setiap langkah algoritma mengikut urutan pernyataan diberikan. Satu <b>pernyataan kod</b> ialah sebahagian kod aturcara yang menyatakan tindakan untuk dilaksanakan.</p>
      <p>Satu <b>ungkapan</b> ialah nilai, pemboleh ubah, operator yang dikenakan pada nilai, atau panggilan kepada prosedur yang memulangkan nilai. Setiap ungkapan dinilai kepada satu nilai, mengikut tertib operasi yang ditakrifkan oleh bahasa itu.</p>
      <p>Operator aritmetik peperiksaan ialah <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> dan <code>MOD</code>. Pembahagian memberi hasil yang tepat: ${c(M.EXPR.lines[0].slice(8, -1))} ialah ${c(M.EXPR.out[0])}. <code>a MOD b</code> ialah <b>baki</b> apabila <code>a</code> dibahagi dengan <code>b</code> (bagi <code>a</code> ≥ 0 dan <code>b</code> &gt; 0 integer).</p>
      <p>Rajah mengira ${CL.a} langkah mengelilingi jam dengan ${CL.b} kedudukan. Ia membuat ${Math.floor(CL.a / CL.b)} pusingan penuh dan ${CL.a % CL.b} langkah lagi: ${CL.a} ÷ ${CL.b} = ${M.EXPR.out[0]} pusingan, dan jarum berhenti pada ${M.EXPR.out[1]} = ${CL.a} MOD ${CL.b}.</p>
      ${pre(M.EXPR.lines)}
      <p>Tertib operasi ialah yang daripada matematik, dengan <code>MOD</code> pada tahap yang sama seperti <code>*</code> dan <code>/</code>, dikira dari kiri ke kanan. Jadi baris 3 ialah 3 * 4 = 12, kemudian 12 MOD 5 = 2, kemudian 2 + 2: ia memaparkan ${c(M.EXPR.out[2])}. Tanda kurung dalam baris 4 mengubahnya kepada 20 MOD 5, iaitu ${c(M.EXPR.out[3])}. Aturcara memaparkan ${out(M.EXPR)}.</p>
      <p>Kod dibaca oleh manusia dan juga komputer: nama yang jelas, susun atur dan tanda kurung menjadikan langkah algoritma lebih mudah diikuti.</p>`,
    cam: cam('expr', 0, 0.1, 22), lit: 'clock', look: {}, scene: 'expr',
    fig: `${CL.a} langkah mengelilingi ${CL.b} kedudukan`,
  },
  {
    kicker: '3.4', title: "Tali", sub: "penyambungan dan subrentetan",
    body: `
      <p class="lede"><b>Penyambungan rentetan</b> menyambung dua atau lebih rentetan hujung ke hujung untuk membentuk rentetan baharu. Satu <b>subrentetan</b> ialah sebahagian daripada rentetan sedia ada.</p>
      <p>Helaian rujukan peperiksaan tidak mempunyai prosedur rentetan sendiri, jadi soalan yang menggunakan rentetan menerangkan prosedur yang digunakannya. Halaman ini menggunakan dua, ditakrifkan seperti soalan sedemikian mentakrifkannya:</p>
      <ul><li><code>concat(str1, str2)</code> memulangkan satu rentetan: <code>str1</code> diikuti oleh <code>str2</code>.</li>
      <li><code>substring(str, start, length)</code> memulangkan <code>length</code> aksara <code>str</code> bermula pada indeks <code>start</code> (aksara pertama berada pada indeks 1).</li></ul>
      ${pre(M.STR.lines)}
      <p><code>word</code> menjadi ${c(val(M.STR.vars.word))}. Aksaranya ${M.SUB.start} hingga ${M.SUB.start + M.SUB.len - 1} ialah subrentetan itu: aturcara memaparkan ${out(M.STR)}.</p>
      <p>Penyambungan mengekalkan urutan inputnya: <code>concat(second, first)</code> akan menjadi ${c(val(M.run(["x ← concat(\"" + M.STR.vars.second + '", "' + M.STR.vars.first + '")']).vars.x))}. Dan kedua-dua prosedur tidak mengubah <code>first</code>, <code>second</code> atau <code>word</code>: setiap satu memulangkan rentetan baharu.</p>`,
    cam: cam('str', -0.2, 0, 22), lit: 'tiles', look: {}, scene: 'str',
    fig: "Disambung, kemudian dipisahkan",
  },
  {
    kicker: '3.5', title: "Ungkapan Boolean", sub: "true atau false",
    body: `
      <p class="lede">Nilai <b>Boolean</b> ialah <code>true</code> atau <code>false</code>.</p>
      <p><b>Operator hubungan</b> <code>=</code>, <code>≠</code>, <code>&gt;</code>, <code>&lt;</code>, <code>≥</code> dan <code>≤</code> membandingkan dua pemboleh ubah, ungkapan atau nilai, dan menilai kepada Boolean: <code>a = b</code> ialah <code>true</code> jika <code>a</code> dan <code>b</code> sama, dan <code>false</code> jika tidak.</p>
      <p><b>Operator logik</b> menggabungkan Boolean. <code>NOT condition</code> benar jika syarat itu palsu. <code>condition1 AND condition2</code> benar hanya jika kedua-duanya benar. <code>condition1 OR condition2</code> benar jika salah satu benar, atau kedua-duanya. Setiap operan ialah ungkapan Boolean atau satu nilai Boolean.</p>
      ${tbl(["<code>p</code>", "<code>q</code>", "<code>p AND q</code>", "<code>p OR q</code>", "<code>NOT p</code>"], truth.map(r => r.map(v => `<code>${v}</code>`)))}
      <p>Di sebuah negara hipotesis, anda mesti berumur sekurang-kurangnya 16 tahun untuk memandu dan sekurang-kurangnya 18 tahun untuk mengundi. Rajah menguji umur ${M.AGES.join(', ')}:</p>
      ${pre(M.BOOL_LINES)}
      <p>Aturcara memaparkan ${B0.map(b => c(b.out)).join(', ')} bagi mereka: hanya ${B0.filter(b => b.out === 'true').map(b => b.age).join(' and ')} boleh memandu tetapi belum boleh mengundi. <code>INPUT()</code> mengambil nilai daripada pengguna.</p>`,
    cam: cam('bool', 0.2, 0.2, 23), lit: 'gates', look: {}, scene: 'bool',
    fig: "Perbandingan menjadi ungkapan logik",
  },
  {
    kicker: '3.6–3.7', title: "Bersyarat", sub: "IF, ELSE, dan satu di dalam yang lain",
    body: `
      <p class="lede"><b>Pemilihan</b> menentukan bahagian algoritma yang dijalankan, berdasarkan sama ada syarat benar atau palsu.</p>
      <p>Satu <b>pernyataan bersyarat</b> (pernyataan if) mengubah aliran kawalan berjujukan. ${c('IF(condition)')} menjalankan blok jika syarat <code>true</code>, dan tidak berbuat apa-apa jika <code>false</code>. Dengan <code>ELSE</code>, blok pertama dijalankan apabila syarat benar dan blok kedua jika tidak: tepat satu daripada dua.</p>
      <p><b>Pernyataan bersyarat bersarang</b> ialah pernyataan bersyarat di dalam pernyataan bersyarat. Di sini <code>IF</code> kedua dicapai hanya apabila syarat pertama palsu:</p>
      ${pre(M.COND_LINES)}
      <p>Rajah memasukkan ${CN.map(x => x.temp).join(', ')}. ${CN[0].temp} lebih besar daripada 30: ${c('"' + CN[0].out + '"')}, dan <code>ELSE</code> tidak pernah dijalankan. ${CN[1].temp} gagal ujian pertama dan lulus yang kedua: ${c('"' + CN[1].out + '"')}. ${CN[2].temp} gagal kedua-duanya: ${c('"' + CN[2].out + '"')}.</p>
      <p>Urutan ujian penting. Setiap input mengikut satu laluan dan memaparkan satu perkataan; membaca syarat dari atas ke bawah, seperti komputer, memberikan hasilnya.</p>`,
    cam: cam('cond', -0.4, 0.3, 23), lit: 'temp', look: {}, scene: 'cond',
    fig: "Satu nilai, satu laluan",
  },
  {
    kicker: '3.8', title: "Lelaran", sub: "REPEAT n TIMES dan REPEAT UNTIL",
    body: `
      <p class="lede"><b>Lelaran</b> ialah bahagian algoritma yang berulang. Ia berulang beberapa kali yang ditetapkan, atau sehingga syarat dipenuhi.</p>
      <p>Pernyataan lelaran mengubah aliran kawalan berjujukan dengan mengulang blok pernyataan sifar kali atau lebih. ${c("REPEAT n TIMES")} menjalankan bloknya <code>n</code> kali. ${c("REPEAT UNTIL(condition)")} menjalankan bloknya berulang kali sehingga syarat <code>true</code>:</p>
      ${pre(M.ITER.lines)}
      <p>Gelung pertama menggandakan <code>n</code> tiga kali dan aturcara memaparkan ${c(M.ITER.out[0])}. Yang kedua terus menggandakan sehingga <code>n</code> &gt; ${M.ITER_LIMIT}: ia menyemak syarat sebelum setiap laluan, menjalankan ${M.ITER.steps.filter(s => s.line === 8).length} laluan lagi, dan memaparkan ${c(M.ITER.out[1])}.</p>
      <p>Dalam <code>REPEAT UNTIL</code>, syarat disemak <b>sebelum</b> setiap laluan. Jika ia benar pada permulaan, blok tidak dijalankan langsung. Jika ia tidak pernah menjadi benar (di sini, jika gelung mendarab <code>n</code> dengan 1), gelung tidak pernah berakhir: satu <b>gelung tak terhingga</b>.</p>`,
    cam: cam('iter', -0.4, 0, 22), lit: 'nbar', look: {}, scene: 'iter',
    fig: "n menggandakan, berbanding garis henti",
  },
  {
    kicker: '3.9', title: "Membangunkan algoritma", sub: "cara berbeza, tugas sama",
    body: `
      <p class="lede">Algoritma boleh ditulis dengan cara yang berbeza dan masih menyempurnakan tugas yang sama. Dan algoritma yang kelihatan serupa boleh memberi hasil yang berbeza.</p>
      <p>Rajah menjalankan dua algoritma bersebelahan. Kedua-duanya mempunyai pernyataan yang sama, dengan dua baris ditukar. A menambah sebelum memaparkan, B memaparkan sebelum menambah: A memaparkan ${out(M.DEV_A)}, B memaparkan ${out(M.DEV_B)}.</p>
      <p>Sesetengah pernyataan bersyarat boleh ditulis sebagai ungkapan Boolean yang setara, dan sebaliknya. Kedua-dua ini menetapkan <code>even</code> kepada sama ada <code>n</code> genap:</p>
      ${pre(EVEN_IF)}
      ${pre(EVEN_B)}
      <p>(Bagi <code>n</code> = ${evens.map(([n, a, b]) => `${n}, kedua-duanya memberi <code>${a}</code>${a === b ? '' : " dan <code>" + b + '</code>'}`).join('; for ')}.)</p>
      <p>Algoritma yang berbeza boleh dibangunkan untuk menyelesaikan masalah yang sama. Algoritma baharu boleh datang daripada idea, daripada menggabungkan yang sedia ada, atau daripada mengubah suai satu. Beberapa algoritma sedia ada yang patut diketahui: mencari maksimum atau minimum bagi dua atau lebih nombor; mengira hasil tambah atau purata; menentukan sama ada satu integer boleh dibahagi tepat dengan yang lain (<code>a MOD b = 0</code>); dan mencari laluan robot melalui labirin.</p>
      <p>Membina daripada algoritma sedia ada yang betul menjimatkan masa pembangunan dan ujian, dan menjadikan ralat lebih mudah dicari: bahagiannya sudah diketahui berfungsi.</p>`,
    cam: cam('dev', -0.3, 0.6, 22), lit: 'deva', look: {}, scene: 'dev',
    fig: "Dua baris ditukar, output berbeza",
  },
  {
    kicker: '3.10', title: "Operasi senarai", sub: "INSERT, APPEND, REMOVE, LENGTH",
    body: `
      <p class="lede">Helaian rujukan peperiksaan memberikan satu set kecil operasi senarai. INSERT dan REMOVE menganjakkan elemen selepasnya, jadi indeks sentiasa berjalan 1, 2, 3 … tanpa ruang kosong.</p>
      ${tbl(['operation', "apa yang dilakukannya"], [
        [c('aList[i]'), "elemen pada indeks <code>i</code>"],
        [c("x ← aList[i]"), "menugaskan elemen pada indeks <code>i</code> kepada <code>x</code>"],
        [c("aList[i] ← x"), "menugaskan <code>x</code> kepada elemen pada indeks <code>i</code>"],
        [c('INSERT(aList, i, value)'), "menganjak elemen pada indeks ≥ <code>i</code> ke kanan, meletakkan <code>value</code> pada <code>i</code>; panjang + 1"],
        [c('APPEND(aList, value)'), "meletakkan <code>value</code> di hujung; panjang + 1"],
        [c('REMOVE(aList, i)'), "membuang elemen pada <code>i</code>, menganjak elemen kemudian ke kiri; panjang − 1"],
        [c('LENGTH(aList)'), "bilangan elemen dalam senarai sekarang"],
      ])}
      ${pre(M.OPS.lines)}
      <p>Selepas baris 2 senarai ialah ${c(val(M.OPS.steps[2].vars.pets))}, selepas baris 3 ${c(val(M.OPS.steps[3].vars.pets))}, selepas baris 4 ${c(val(M.OPS.steps[4].vars.pets))}. Aturcara memaparkan ${out(M.OPS)}: <code>"bird"</code> berpindah dari indeks 2 ke indeks 1 apabila <code>"cat"</code> dibuang.</p>
      <p>Setiap bahasa melaksanakan prosedur senarai mengikut peraturan sintaksnya sendiri; dalam peperiksaan, ia adalah seperti ini.</p>`,
    cam: cam('ops', -0.2, 0.1, 22), lit: 'pets', look: {}, scene: 'ops',
    fig: "Elemen beranjak di sepanjang senarai",
  },
  {
    kicker: '3.10', title: "Melintasi senarai", sub: "FOR EACH, dan carian linear",
    body: `
      <p class="lede">Satu <b>lintasan</b> mengakses elemen senarai secara bergilir. Satu <b>lintasan lengkap</b> mengakses setiap elemen; satu <b>lintasan separa</b> hanya sebahagiannya.</p>
      <p>${c("FOR EACH item IN aList")} menugaskan setiap elemen senarai kepada <code>item</code> mengikut urutan, pertama hingga terakhir, dan menjalankan bloknya sekali bagi setiap satu. Yang ini mencari nilai terbesar:</p>
      ${pre(M.MAX.lines)}
      <p>Penuding rajah ialah <code>n</code>; <code>max</code> (biru) menyimpan yang terbesar setakat ini, dan hanya diganti apabila <code>n</code> lebih besar. Aturcara memaparkan ${out(M.MAX)}. Corak yang sama mencari minimum (dengan <code>&lt;</code>), atau hasil tambah (menambah setiap <code>n</code> kepada jumlah), dan purata (hasil tambah dibahagi dengan <code>LENGTH</code>).</p>
      <p><b>Carian linear</b> (carian berjujukan) menyemak setiap elemen mengikut urutan sehingga ia menemui nilai yang dikehendaki atau telah menyemak semuanya. Yang ini ditulis sebagai lintasan lengkap, jadi ia menyemak semuanya dalam apa jua keadaan:</p>
      ${pre(SEARCH)}
      <p>Mana-mana pernyataan lelaran boleh melintasi senarai: <code>REPEAT</code> dengan indeks yang mengira dari 1 hingga <code>LENGTH(aList)</code> juga berfungsi, dan boleh berhenti di tengah jalan.</p>`,
    cam: cam('max', -0.6, 0.1, 22), lit: 'pointer', look: {}, scene: 'max',
    fig: "Setiap elemen dilawati, yang terbesar disimpan",
  },
  {
    kicker: '3.11', title: "Carian binari", sub: "separuhkan, dan separuhkan lagi",
    body: `
      <p class="lede"><b>Carian binari</b> bermula di tengah set data yang <b>tersusun</b> dan menyingkirkan separuhnya, kemudian mengulang pada separuh yang tinggal, sehingga ia menemui nilai itu atau telah menyingkirkan semuanya.</p>
      <p>Rajah mencari ${M.TARGET} dalam ${M.SORTED.length} nombor tersusun. ${M.BIN.map((b, i) => `Semakan ${i + 1}: tengah bagi yang tinggal ialah ${b.v}${b.v === M.TARGET ? ", ditemui" : b.v < M.TARGET ? `, terlalu kecil, jadi semuanya sehingga ke situ disingkirkan` : `, terlalu besar, jadi ia dan semua selepasnya disingkirkan`}`).join('. ')}. ${M.BIN.length} semakan; carian linear, dari permulaan, akan mengambil ${M.LINEAR}.</p>
      <p>Ia hanya berfungsi kerana data <b>tersusun</b>: mengetahui nilai tengah terlalu kecil memberitahu anda seluruh separuh kiri terlalu kecil. Pada data yang tidak tersusun, carian binari tidak boleh digunakan.</p>
      <p>Setiap semakan membahagi dua apa yang tinggal, jadi menggandakan data hanya menambah satu semakan. Semakan paling banyak yang mungkin diperlukan oleh carian:</p>
      ${tbl(["elemen tersusun", "semakan paling banyak, carian binari", "semakan paling banyak, carian linear"], M.BIN_TABLE.map(r => [r.n.toLocaleString('en-US'), r.checks, r.n.toLocaleString('en-US')]))}
      <p>Jadi carian binari selalunya jauh lebih cekap daripada carian linear pada data tersusun. (Cara sesuatu aturcara tertentu melaksanakannya di luar kursus; idea, keperluan, dan mengira semakan termasuk di dalamnya.)</p>`,
    cam: cam('bin', 0, 0.4, 22), lit: 'middle', look: {}, scene: 'bin',
    fig: `Mencari ${M.TARGET}`,
  },
  {
    kicker: '3.12', title: "Memanggil prosedur", sub: "argumen masuk, satu nilai kembali",
    body: `
      <p class="lede">Satu <b>prosedur</b> ialah kumpulan arahan pengaturcaraan bernama yang mungkin mempunyai parameter dan nilai pulangan. Bahasa juga memanggilnya kaedah atau fungsi.</p>
      <p><b>Parameter</b> ialah pemboleh ubah input bagi prosedur. <b>Argumen</b> ialah nilai yang diberikan kepadanya apabila ia dipanggil: dalam ${c('rectArea(3, 4)')}, 3 ditugaskan kepada <code>w</code> dan 4 kepada <code>h</code>.</p>
      ${pre(M.CALL.lines)}
      <p>Panggilan <b>mengganggu</b> jujukan: aturcara menjalankan pernyataan prosedur, kemudian kawalan kembali ke titik sejurus selepas panggilan. ${c('RETURN(expression)')} menghantar kawalan kembali serta-merta, dengan nilai ungkapan; ${c("result ← procName(arg1, arg2)")} menugaskan nilai itu. Di sini <code>a</code> menjadi ${val(M.CALL.vars.a)}, <code>b</code> menjadi ${val(M.CALL.vars.b)}, dan aturcara memaparkan ${out(M.CALL)}.</p>
      <p>Prosedur boleh menerima sifar atau lebih argumen. Helaian rujukan juga menyediakan dua: ${c('DISPLAY(expression)')} memaparkan nilai diikuti oleh ruang, dan ${c('INPUT()')} menerima nilai daripada pengguna dan memulangkannya.</p>`,
    cam: cam('call', -0.5, 0.1, 22), lit: 'procbox', look: {}, scene: 'call',
    fig: "Masuk ke dalam prosedur dan kembali",
  },
  {
    kicker: '3.13', title: "Membangunkan prosedur", sub: "pengabstrakan prosedur",
    body: `
      <p class="lede"><b>Pengabstrakan prosedur</b> memberi nama kepada satu proses, supaya ia boleh digunakan dengan hanya mengetahui apa yang dilakukannya, bukan bagaimana ia melakukannya.</p>
      ${pre(M.MOVEN.lines)}
      <p>${c('moveN(n)')} menggerakkan robot <code>n</code> petak ke hadapan. Dengan <b>parameter</b>, satu prosedur melayani setiap jarak: kod yang sama menggerakkan robot 3 petak, kemudian 2. Tanpanya, aturcara akan mengulang gelung setiap kali, dengan hanya kiraan yang berubah. Pengabstrakan prosedur mengekstrak ciri yang dikongsi oleh kod sedemikian untuk menyeluruhkannya, dan penggunaan semula, bukan penduaan, membantu mengurus kerumitan. Robot berakhir di lajur ${M.MOVEN.robot.x + 1}, baris ${M.MOVEN.robot.y + 1}, menghadap ${M.DIRNAME[M.MOVEN.robot.dir]}.</p>
      <p>Masalah besar boleh diselesaikan dengan menyelesaikan submasalah yang lebih kecil, masing-masing dengan prosedurnya sendiri. Membahagikan aturcara kepada subaturcara yang berasingan dipanggil <b>kemodulan</b>, dan prosedur yang dinamakan dengan baik menjadikan kod lebih mudah dibaca.</p>
      <p>Oleh sebab pemanggil hanya bergantung pada apa yang dilakukan oleh prosedur, bahagian dalamnya boleh diubah (dijadikan lebih pantas, lebih cekap, atau menggunakan storan yang kurang) tanpa memberitahu sesiapa yang menggunakannya, selagi apa yang dilakukannya kekal sama.</p>
      <p>Prosedur ditakrifkan dengan ${c("PROCEDURE procName(parameter1, parameter2, …)")} dan satu blok; dengan ${c('RETURN(expression)')} di dalamnya, ia memulangkan nilai. <code>RETURN</code> boleh muncul di mana-mana dalam prosedur, dan memulangkan serta-merta.</p>`,
    cam: cam('proc', -0.5, 0, 23), lit: 'robot2', look: {}, scene: 'proc',
    fig: "Satu prosedur, dua jarak",
  },
  {
    kicker: '3.14', title: "Pustaka dan API", sub: "kod yang sudah ditulis",
    body: `
      <p class="lede">Satu <b>pustaka perisian</b> mengandungi prosedur yang boleh digunakan untuk mencipta aturcara baharu. Pustaka menjadikan aturcara yang kompleks lebih mudah ditulis.</p>
      <p>Kod sedia ada boleh datang dari dalam projek (kod yang ditulis sebelum ini) atau dari luarnya (pustaka yang ditulis oleh orang lain). Satu <b>antara muka aturcara aplikasi (API)</b> ialah spesifikasi tentang cara prosedur pustaka berkelakuan dan boleh digunakan: namanya, apa yang diterima, dan apa yang dipulangkan. <b>Dokumentasi</b>nya ialah cara pengaturcara mempelajari kelakuan itu.</p>
      <p>Dalam rajah, sebuah pustaka hipotesis mendokumentasikan tiga prosedur:</p>
      ${tbl(['procedure', 'documentation'], M.API.map(a => [c(a.name), a.doc]))}
      ${pre(M.LIB_PROG)}
      <p>Aturcara tidak pernah melihat kodnya, hanya dokumentasi, dan memaparkan ${out(M.LIB)}. Apabila ia memanggil satu, kawalan berjalan di dalam pustaka (buku terangkat) dan kembali dengan nilai.</p>
      <p>Memilih prosedur pustaka yang betul (yang kelakuan didokumenkan sesuai dengan tugas) menjimatkan penulisan, dan pengujian, kod itu sendiri.</p>`,
    cam: cam('lib', 0, 0.1, 22), lit: 'shelf', look: {}, scene: 'lib',
    fig: "Aturcara dan pustakanya",
  },
  {
    kicker: '3.15–3.16', title: "Nilai rawak dan simulasi", sub: "RANDOM, dan model dunia",
    body: `
      <p class="lede">${c('RANDOM(a, b)')} memulangkan integer rawak dari <code>a</code> hingga <code>b</code>, termasuk kedua-duanya, masing-masing sama kemungkinan: <code>RANDOM(1, 3)</code> boleh memulangkan 1, 2 atau 3. Jadi setiap larian aturcara yang menggunakannya mungkin memberi hasil yang berbeza.</p>
      ${pre(M.DICE.lines)}
      <p>Rajah melontar dadu ${M.ROLLS} kali dan mengira setiap hasil. Satu larian memberi ${M.DICE_COUNTS.map((n, i) => `${n} ${i + 1}s`).join(', ')}: hampir ${M.ROLLS / 6} setiap satu, tetapi tidak tepat, dan larian kedua akan berbeza.</p>
      <p>Satu <b>simulasi</b> ialah pengabstrakan objek atau fenomena yang lebih kompleks, dibuat untuk tujuan tertentu. Ia mewakili keadaan fenomena yang berubah dengan set nilai yang berbeza-beza, dan penjana nombor rawak boleh memodelkan kebolehubahan dunia sebenar.</p>
      <p>Membinanya bermaksud membuang butiran dan memudahkan: dadu simulasi tidak pernah retak, mendarat di tepinya atau bergolek jatuh dari meja. Pilihan tentang apa yang dimasukkan atau ditinggalkan itu boleh memberi simulasi <b>bias</b>.</p>
      <p>Simulasi meniru peristiwa sebenar untuk membuat inferens, tanpa kekangan dunia sebenar. Ia paling berguna apabila eksperimen sebenar tidak praktikal: terlalu besar, terlalu kecil, terlalu pantas, terlalu perlahan, terlalu mahal atau terlalu berbahaya. Ia membantu membentuk dan memperhalusi hipotesis tentang perkara yang dimodelkannya.</p>`,
    cam: cam('dice', -0.3, 0.1, 22), lit: 'counts', look: {}, scene: 'dice',
    fig: `${M.ROLLS} lontaran RANDOM(1, 6)`,
  },
  {
    kicker: '3.17', title: "Kecekapan algoritma", sub: "masa yang munasabah dan tidak munasabah",
    body: `
      <p class="lede">Satu <b>masalah</b> ialah huraian umum bagi sesuatu tugas; satu <b>tika</b> menambah input tertentu. Pengisihan ialah masalah; mengisih senarai (2, 3, 1, 7) ialah satu tika.</p>
      <p>Satu <b>masalah keputusan</b> mempunyai jawapan ya-atau-tidak (adakah terdapat laluan dari A ke B?). Satu <b>masalah pengoptimuman</b> meminta yang terbaik daripada banyak penyelesaian (apakah laluan terpendek dari A ke B?).</p>
      <p><b>Kecekapan</b> menganggar sumber pengiraan yang digunakan oleh algoritma, sebagai fungsi saiz inputnya. Secara tidak formal, kira berapa kali sesuatu pernyataan atau kumpulan pernyataan dijalankan. Algoritma betul yang berbeza bagi masalah yang sama boleh mempunyai kecekapan yang berbeza, seperti carian linear dan binari.</p>
      ${tbl(["saiz input <i>n</i>", ...M.GROW.map(g => `${g.name}: ${g.tex} langkah`)], M.GROW_TABLE.map(r => [r.n, ...r.v.map(v => v.toLocaleString('en-US'))]))}
      <p>Algoritma yang kiraan langkahnya bertambah seperti polinomial (pemalar, <i>n</i>, <i>n</i><sup>2</sup>, <i>n</i><sup>3</sup> …) dijalankan dalam masa yang <b>munasabah</b>. Pertumbuhan eksponen (2<sup><i>n</i></sup>) atau faktorial adalah <b>tidak munasabah</b>: setiap item yang ditambah menggandakan kerja, atau lebih teruk.</p>
      <p>Sesetengah masalah tidak dapat diselesaikan dalam masa yang munasabah, kerana tiada algoritma cekap bagi masalah itu yang diketahui. Mencari laluan terpendek melalui banyak bandar, melawat setiap satu sekali, ialah salah satu: menyemak setiap laluan mengambil masa yang terlalu lama. Maka penyelesaian anggaran dicari, menggunakan <b>heuristik</b>: pendekatan yang memberi penyelesaian yang tidak dijamin optimum, digunakan apabila mencari yang optimum tidak praktikal.</p>`,
    cam: cam('eff', 0, -0.4, 23), lit: 'grow2', look: {}, scene: 'eff',
    fig: "Langkah berbanding saiz input",
  },
  {
    kicker: '3.18', title: "Masalah tak boleh putus", sub: "apa yang tiada algoritma boleh jawab",
    body: `
      <p class="lede">Satu <b>masalah boleh putus</b> ialah masalah keputusan yang algoritma boleh memberi jawapan betul bagi setiap input: “adakah nombor itu genap?” ialah salah satu (<code>n MOD 2 = 0</code>).</p>
      <p>Satu <b>masalah tak boleh putus</b> ialah masalah yang tiada algoritma boleh dibina untuk sentiasa memberi jawapan ya-atau-tidak yang betul. Sesetengah tikanya mungkin boleh diselesaikan oleh algoritma, tetapi tiada algoritma yang menyelesaikan semuanya.</p>
      <p>Yang paling terkenal ialah <b>masalah penghentian</b>: diberi mana-mana aturcara dan inputnya, adakah aturcara itu akan selesai, atau berjalan selama-lamanya? Bagi banyak tika jawapannya mudah: ${c(M.HALT[0].name)} berhenti, dan ${c("REPEAT UNTIL(false)")} tanpa apa-apa yang boleh mengubahnya tidak pernah berhenti.</p>
      <p>Tetapi andaikan sesuatu prosedur <code>halts(prog, input)</code> sentiasa menjawab dengan betul. Maka prosedur ini boleh ditulis:</p>
      ${pre(CONTRARY)}
      <p>Beri <code>contrary</code> dirinya sendiri. Jika <code>halts</code> mengatakan ia berhenti, ia bergelung selama-lamanya; jika <code>halts</code> mengatakan ia berjalan selama-lamanya, ia berhenti serta-merta. Kedua-dua jawapan salah, jadi tiada <code>halts</code> sedemikian boleh wujud. Penentu dalam rajah dapat menangani tiga aturcara pertama dan tidak dapat menjawab yang keempat.</p>
      <p>(Menentukan sama ada sesuatu masalah tak boleh putus adalah di luar kursus; mengetahui bahawa masalah sedemikian wujud termasuk di dalamnya.)</p>`,
    cam: cam('halt', 0, 0.3, 21), lit: 'decider', look: {}, scene: 'halt',
    fig: "Penentu yang tidak boleh wujud",
  },
];

// the breakdowns: one per assembly; facts read the moment shown
const lineFacts = (S, key) => s => { const st = at(S, key)(s); return [['running', lineNo(st)], ["output setakat ini", st.b.out.join(' ') || '—']]; };
export const PLATES = {
  mazecode: { text: "Aturcara: gelung REPEAT UNTIL mengelilingi IF/ELSE. Penjujukan, pemilihan dan lelaran dalam sebelas baris.", facts: s => { const st = at(M.MAZE, 'maze')(s); return [['running', lineNo(st)], ["semakan matlamat", M.MAZE_CHECKS], ['moves', M.MAZE_MOVES], ["pusingan ke kiri", M.MAZE_TURNS]]; } },
  grid: { text: `Grid ${R.w} × ${R.h}: petak terbuka, petak disekat (kelabu) yang robot tidak boleh masuki, dan matlamat (biru).`, facts: () => [['size', `${R.w} × ${R.h}`], ['blocked', R.blocked.length], ['goal', goalSq]] },
  robot: { text: "Robot: ia menghadap arah yang ditunjukkan hujungnya, bergerak satu petak ke hadapan, atau berpusing 90° di tempat.", facts: s => { const r = at(M.MAZE, 'maze')(s).a.robot; return [['square', `lajur ${r.x + 1}, baris ${r.y + 1}`], ['facing', M.DIRNAME[r.dir]]]; } },
  varscode: { text: "Sembilan pernyataan, dijalankan mengikut urutan: contoh CED sendiri, kemudian pertukaran melalui temp.", facts: lineFacts(M.VARS, 'vars') },
  cells: { text: "Setiap pemboleh ubah menyimpan satu nilai pada satu masa: yang paling baharu ditugaskan. Penugasan menyalin nilai ke dalamnya.", facts: s => { const v = at(M.VARS, 'vars')(s).b.vars; return M.VAR_NAMES.map(n => [n, val(v[n])]); } },
  varsout: { text: "DISPLAY memaparkan nilai diikuti oleh ruang.", facts: () => [["output akhir", M.VARS.text]] },
  listcode: { text: "Senarai, salinannya, satu elemen diubah, kemudian tiga nilai dipaparkan.", facts: lineFacts(M.LIST, 'list') },
  scores: { text: "Senarai scores: empat elemen pada indeks 1 hingga 4.", facts: s => [['scores', val(at(M.LIST, 'list')(s).b.vars.scores)], ['LENGTH', M.LIST.vars.scores.length]] },
  copy: { text: "copy ← scores menugaskan salinan, jadi mengubah scores[1] tidak mengubahnya.", facts: () => [['copy', val(M.LIST.vars.copy)], ['scores', val(M.LIST.vars.scores)]] },
  listout: { text: "Apa yang dipaparkan oleh tiga pernyataan DISPLAY.", facts: () => [['output', M.LIST.text]] },
  exprcode: { text: "Empat ungkapan, masing-masing dipaparkan. MOD mempunyai keutamaan yang sama dengan * dan /.", facts: () => M.EXPR.lines.map((l, i) => [l.slice(8, -1), M.EXPR.out[i]]) },
  clock: { text: `Jam dengan ${CL.b} kedudukan, 0 hingga ${CL.b - 1}. Mengira ${CL.a} langkah dari 0 meninggalkan jarum pada ${CL.a} MOD ${CL.b}.`, facts: s => { const k = Math.floor(M.clockAt(M.U(s, 'expr')).ticks); return [['steps', k], ["pusingan penuh", Math.floor(k / CL.b)], ['position', k % CL.b]]; } },
  hand: { text: "Jarum: satu kedudukan setiap langkah, kembali ke 0 selepas setiap pusingan.", facts: () => [[`${CL.a} / ${CL.b}`, M.EXPR.out[0]], [`${CL.a} MOD ${CL.b}`, M.EXPR.out[1]]] },
  strcode: { text: "Dua rentetan disambung oleh concat, dan empat aksara diambil oleh substring.", facts: lineFacts(M.STR, 'str') },
  tiles: { text: "Rentetan ialah jujukan aksara yang tertib, diindeks dari 1.", facts: () => [['first', val(M.STR.vars.first)], ['second', val(M.STR.vars.second)], ['word', val(M.STR.vars.word)], ['part', val(M.STR.vars.part)]] },
  strout: { text: "Apa yang dipaparkan oleh DISPLAY.", facts: () => [['output', M.STR.text]] },
  boolcode: { text: "Dua ungkapan hubungan, masing-masing Boolean, digabungkan dengan NOT dan AND.", facts: s => { const b = M.boolAt(M.U(s, 'bool')); return [['age', b.age], ['canDrive', `${b.drive}`], ['canVote', `${b.vote}`]]; } },
  gates: { text: "Ungkapan sebagai get: setiap perbandingan memberi true atau false; NOT membalikkan satu; AND memerlukan kedua-duanya.", facts: s => { const b = M.boolAt(M.U(s, 'bool')); return [["age ≥ 16", `${b.drive}`], ["age ≥ 18", `${b.vote}`], ["NOT canVote", `${!b.vote}`], ['result', b.out]]; } },
  lamp: { text: "Menyala apabila keseluruhan ungkapan benar.", facts: () => B0.map(b => [`age ${b.age}`, b.out]) },
  condcode: { text: "Satu IF/ELSE dengan IF/ELSE kedua bersarang dalam ELSE-nya.", facts: s => { const k = M.condAt(M.U(s, 'cond')); return [['input', k.temp], ['running', k.line >= 0 ? `line ${k.line + 1}` : 'finished'], ['displays', `"${k.out}"`]]; } },
  flow: { text: "Aturcara yang sama sebagai carta alir: setiap berlian ialah syarat, setiap kotak ialah hasil.", facts: () => CN.map(x => [`temp ${x.temp}`, `"${x.out}"`]) },
  temp: { text: "Nilai input, mengikut satu laluan yang dipilih oleh syaratnya.", facts: s => { const k = M.condAt(M.U(s, 'cond')); return [['temp', k.temp], ["temp > 30", `${k.temp > 30}`], ["temp > 15", `${k.temp > 15}`]]; } },
  condout: { text: "Tepat satu daripada tiga pernyataan DISPLAY dijalankan.", facts: s => [['output', `"${M.condAt(M.U(s, 'cond')).out}"`]] },
  itercode: { text: "Gelung yang dijalankan tiga kali, kemudian satu yang dijalankan sehingga syaratnya benar.", facts: lineFacts(M.ITER, 'iter') },
  nbar: { text: "Pemboleh ubah n, sebagai lajur: ia berganda pada setiap laluan.", facts: s => [['n', val(at(M.ITER, 'iter')(s).b.vars.n)]] },
  limit: { text: `Syarat henti: gelung kedua berakhir apabila n > ${M.ITER_LIMIT}, disemak sebelum setiap laluan.`, facts: () => [["laluan gelung kedua", M.ITER.steps.filter(s => s.line === 8).length]] },
  iterout: { text: "n selepas setiap gelung.", facts: () => [['output', M.ITER.text]] },
  deva: { text: "Algoritma A menambah 2 kepada x, kemudian memaparkannya.", facts: () => [['output', M.DEV_A.text]] },
  devb: { text: "Algoritma B memaparkan x, kemudian menambah 2. Pernyataan sama, urutan berbeza.", facts: () => [['output', M.DEV_B.text]] },
  xa: { text: "x dalam algoritma A.", facts: s => [['x', val(at(M.DEV_A, 'dev')(s).b.vars.x)]] },
  xb: { text: "x dalam algoritma B.", facts: s => [['x', val(at(M.DEV_B, 'dev')(s).b.vars.x)]] },
  outa: { text: "Output A.", facts: () => [['output', M.DEV_A.text]] },
  outb: { text: "Output B.", facts: () => [['output', M.DEV_B.text]] },
  opscode: { text: "Senarai dibina, diubah oleh INSERT, APPEND dan REMOVE, kemudian dibaca.", facts: lineFacts(M.OPS, 'ops') },
  pets: { text: "Elemen beranjak supaya indeks sentiasa berjalan dari 1 hingga LENGTH(pets).", facts: s => { const p = at(M.OPS, 'ops')(s).b.vars.pets; return [['pets', val(p)], ['LENGTH', p ? p.length : '—']]; } },
  opsout: { text: "Apa yang dipaparkan oleh DISPLAY.", facts: () => [['output', M.OPS.text]] },
  maxcode: { text: "Lintasan lengkap: setiap elemen dibandingkan dengan yang terbesar setakat ini.", facts: lineFacts(M.MAX, 'max') },
  nums: { text: "Senarai yang dilintasi, elemen pertama hingga terakhir.", facts: () => [['nums', val(M.MAX.vars.nums)]] },
  maxcells: { text: "n mengambil setiap elemen secara bergilir; max menyimpan yang terbesar dilihat.", facts: s => { const v = at(M.MAX, 'max')(s).b.vars; return [['n', val(v.n)], ['max', val(v.max)]]; } },
  pointer: { text: "FOR EACH n IN nums: elemen yang dipegang n sekarang.", facts: s => [['n', val(at(M.MAX, 'max')(s).b.vars.n)]] },
  maxout: { text: "Nilai terbesar.", facts: () => [['output', M.MAX.text]] },
  sorted: { text: "Carian binari memerlukan data tersusun: maka satu perbandingan menyingkirkan separuh.", facts: () => [['elements', M.SORTED.length], ['target', M.TARGET], ["ditemui pada indeks", lastBin.mid]] },
  middle: { text: "Tengah bagi yang tinggal, dibandingkan dengan sasaran.", facts: s => { const b = M.binAt(M.U(s, 'bin')); return [['check', b.k + 1], ["indeks tengah", b.mid], ['value', b.v]]; } },
  inplay: { text: "Bahagian senarai yang masih mungkin memegang sasaran.", facts: s => { const b = M.binAt(M.U(s, 'bin')); return [['indices', `${b.lo} to ${b.hi}`], ["elemen tinggal", b.hi - b.lo + 1]]; } },
  callcode: { text: "Prosedur ditakrifkan sekali dan dipanggil dua kali; nilai setiap panggilan ditugaskan kepada pemboleh ubah.", facts: lineFacts(M.CALL, 'call') },
  procbox: { text: "Di dalam prosedur: parameter w dan h memegang argumen; RETURN menghantar result kembali.", facts: s => { const v = at(M.CALL, 'call')(s).a; return v.depth ? [['w', val(v.vars.w)], ['h', val(v.vars.h)], ['result', val(v.vars.result)]] : [['called', "bukan sekarang"]]; } },
  callout: { text: "a + b.", facts: () => [['a', val(M.CALL.vars.a)], ['b', val(M.CALL.vars.b)], ['output', M.CALL.text]] },
  proccode: { text: "moveN(n): REPEAT n TIMES MOVE_FORWARD(). Dipanggil dengan 3, kemudian dengan 2.", facts: s => { const st = at(M.MOVEN, 'proc')(s); return [['running', lineNo(st)], ['n', st.a.depth ? val(st.a.vars.n) : '—']]; } },
  grid2: { text: `Grid ${R2.w} × ${R2.h}; petak disekat berwarna kelabu.`, facts: () => [['start', `lajur ${R2.x + 1}, baris ${R2.y + 1}, menghadap ${M.DIRNAME[R2.dir]}`]] },
  robot2: { text: "Robot, digerakkan oleh dua panggilan prosedur yang sama.", facts: s => { const r = at(M.MOVEN, 'proc')(s).a.robot; return [['square', `lajur ${r.x + 1}, baris ${r.y + 1}`], ['facing', M.DIRNAME[r.dir]]]; } },
  libcode: { text: "Aturcara: satu senarai, dua panggilan pustaka.", facts: () => [['output', M.LIB.text]] },
  temps: { text: "Senarai yang dihantar kepada setiap prosedur pustaka sebagai argumennya.", facts: () => [['temps', val(M.LIB.vars.temps)]] },
  shelf: { text: "Pustaka: prosedur yang dikenali melalui API-nya (nama, input, apa yang dipulangkan), kodnya tidak kelihatan.", facts: () => M.API.map(a => [a.name, a.doc]) },
  libout: { text: "Nilai yang dipulangkan oleh pustaka, dipaparkan.", facts: () => [['output', M.LIB.text]] },
  dicecode: { text: `Senarai enam kiraan, dan ${M.ROLLS} lontaran, masing-masing menambah 1 kepada kiraannya.`, facts: s => [["lontaran setakat ini", at(M.DICE, 'dice')(s).b.out.length || M.DICE.steps.slice(0, at(M.DICE, 'dice')(s).k + 1).filter(x => x.line === 3).length]] },
  die: { text: "RANDOM(1, 6): integer dari 1 hingga 6, masing-masing sama kemungkinan.", facts: s => [["lontaran ini", val(at(M.DICE, 'dice')(s).b.vars.roll)]] },
  counts: { text: "counts[k] ialah bilangan kali k muncul.", facts: s => { const v = at(M.DICE, 'dice')(s).b.vars.counts || []; return v.map((n, i) => [`${i + 1}`, n]); } },
  expect: { text: `Dalam jangka panjang setiap nombor muncul kira-kira ${M.ROLLS} ÷ 6 kali dalam ${M.ROLLS} lontaran; mana-mana satu larian berbeza-beza.`, facts: () => [["jangkaan setiap satu", M.ROLLS / 6]] },
  grow0: { text: "Menyemak setiap item sekali: langkah bertambah secara berkadar dengan n. Polinomial: munasabah.", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[0]]) },
  grow1: { text: "Membandingkan setiap item dengan setiap item: n² langkah. Polinomial: munasabah.", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[1].toLocaleString('en-US')]) },
  grow2: { text: "Mencuba setiap subset: 2ⁿ langkah, berganda dengan setiap item ditambah. Eksponen: tidak munasabah.", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[2].toLocaleString('en-US')]) },
  decider: { text: "Prosedur yang akan menjawab “adakah aturcara ini berhenti pada input ini?” bagi setiap aturcara. Tiada yang boleh wujud.", facts: s => { const h = M.haltAt(M.U(s, 'halt')); return [['program', h.name], ['answer', h.halts === null ? "tiada yang betul" : h.halts ? 'halts' : "berjalan selama-lamanya"]]; } },
  belt: { text: "Tika masalah penghentian: sebahagian boleh diputuskan sendiri, tetapi tiada satu algoritma yang memutuskan semuanya.", facts: () => M.HALT.map(h => [h.name, h.halts === null ? "tiada jawapan yang betul" : h.halts ? 'halts' : "berjalan selama-lamanya"]) },
};

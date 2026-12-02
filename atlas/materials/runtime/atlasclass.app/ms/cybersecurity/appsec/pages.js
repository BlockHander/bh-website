// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, query result, path, permission string, digest and log line comes from model.js. Every
// person, organization, file, address and log is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const n0 = v => v.toLocaleString('en-US');
const rowsN = n => (n === 1 ? "1 baris" : `${n} rows`);
const Q_OK = M.query(M.SQL_OK), Q_BAD = M.query(M.SQL_BAD);
const own = M.reach(false).filter(Boolean).length;
const hours = `${M.clock(M.HOURS[0])}–${M.clock(M.HOURS[1])}`;
const reqRow = ([p, o], j) => [M.clock(M.REQ_HOUR(j)), M.PEOPLE[p][0], M.PEOPLE[p][1], M.OBJECTS[o][0], M.REQ_OUT[j] ? `dinafikan oleh ${M.REQ_OUT[j]}` : 'allowed'];
const blpRow = ([op, o]) => [`${op} ${M.LEVELS[o]}`, M.blp(op, M.SUBJ, o) ? 'allowed' : op === 'read' ? "ditolak: tidak boleh baca ke atas" : "ditolak: tidak boleh tulis ke bawah"];
const numRows = M.NUM_SEQ.map(s => [c(`chmod ${s} test`), c(M.rwx(M.fromOctal(s))), ['owner', 'group', 'other'].map((w, i) => `${w} ${M.rwx(M.fromOctal(s)).slice(3 * i, 3 * i + 3)}`).join(', ')]);
const symRows = M.SYM_SEQ.map((cmd, i) => [c(`chmod ${cmd} ${M.PFILE.name}`), c(M.rwx(i ? M.SYM_MODES[i - 1] : M.SYM_START)), c(M.rwx(M.SYM_MODES[i])), M.octal(M.SYM_MODES[i])]);
const keyRows = [1, 2, 3, 8].map(n => [n, n0(M.keyspace(n)), n0(M.avgGuess(n))]);
const flagged = M.LOG.map((r, i) => [i + 1, M.LOG_TAGS[i]]).filter(r => r[1]);

export const PAGES = [
  {
    kicker: "Bab 5", title: "Mengamankan aplikasi dan data", sub: "serangan terhadap data, kawalan akses, kriptografi dan pengesanan",
    body: `
      <p class="lede">Borang log masuk meminta nama. Jika aplikasi menampal apa sahaja yang ditaip terus ke dalam pertanyaan pangkalan data, apa yang ditaip boleh <b>menjadi sebahagian daripada pertanyaan itu</b>.</p>
      <p>Dalam rajah (aplikasi hipotesis dan jadual pengguna ${M.USERS.length} baris), menaip “${esc(M.SQL_OK)}” membina pertanyaan</p>
      ${pre([Q_OK], { b: [0] })}
      <p>dan memulangkan ${rowsN(M.SQL_ROWS_OK.length)}. Menaip ${c(M.SQL_BAD)} membina</p>
      ${pre([Q_BAD], { r: [0] })}
      <p>Petikan menutup nama itu lebih awal, ${c("OR '1'='1'")} benar bagi setiap baris, dan ${c(';--')} menamatkan pernyataan lalu menjadikan bakinya komen. Pangkalan data memulangkan kesemua ${M.SQL_ROWS_BAD.length} baris.</p>
      <p>Bab ini ialah Unit 5 AP Keselamatan Siber, <b>Mengamankan Aplikasi dan Data</b> (kira-kira 30 waktu kelas): bagaimana penyerang menyerang aplikasi dan data (5.1), kawalan pengurusan dan kawalan akses (5.2), melindungi data tersimpan dengan kriptografi simetri (5.3), kriptografi asimetri (5.4), melindungi aplikasi (5.5), dan mengesan serangan terhadap data dan aplikasi dalam log (5.6).</p>
      <p>Peperiksaan ini dibahagikan mengikut kemahiran, bukan unit: Analisis Risiko, Kurangkan Risiko dan Kesan Serangan, 25–40% setiap satu. Soalan respons bebasnya berakhir dengan meminta serangan aplikasi yang ditemui dalam log pelayan web, beserta baris yang menunjukkannya.</p>`,
    cam: { target: [ST.sqli - 0.6, 2.6, 0], az: -4, el: 12, dist: 50 }, lit: 'query', look: {}, scene: 'sqli',
    fig: "Satu medan input, dua pertanyaan",
  },
  {
    kicker: '5.1', title: "Fail, akaun dan akses yang lemah", sub: "apa yang boleh dicapai penyerang",
    body: `
      <p class="lede">Mencuri, mengubah suai atau menafikan akses kepada data selalunya menjadi matlamat akhir penyerang. Tiga kelemahan menyerahkannya.</p>
      <p><b>Fail tidak disulitkan.</b> Penyerang boleh membaca mana-mana fail yang tidak disulitkan jika mereka mempunyai akses kepada peranti atau pemacu yang menyimpannya.</p>
      <p><b>Pengguna dengan keistimewaan pentadbiran.</b> Komputer mempunyai pengguna standard dan pengguna pentadbir. Pengguna pentadbir boleh mengawal tetapan sistem dan lazimnya boleh mengakses mana-mana fail atau aplikasi. Jika pengguna biasa diberi keistimewaan pentadbiran dan penyerang menjejaskan akaun pengguna itu, penyerang memperoleh keistimewaan tinggi pada sistem.</p>
      <p>Rajah (hipotesis) menunjukkan satu akaun, sam, yang dijejaskan dua kali. Sebagai pengguna standard, ia mencapai ${own} fail milik sam sendiri. Sebagai pentadbir, akaun curi yang sama mencapai kesemua ${M.FILES.length}, termasuk gaji HR dan tetapan sistem.</p>
      <p><b>Tetapan kawalan akses yang lemah.</b> Apabila kawalan akses dikonfigurasikan dengan lemah, ramai pengguna boleh melihat, dan kadangkala menyunting, fail yang tidak mereka perlukan. Penyerang mengambil kesempatan ini untuk mencuri atau memusnahkan fail atau mengganggu aplikasi.</p>`,
    cam: { target: [ST.files + 0.4, 1.2, 0], az: -4, el: 16, dist: 54 }, lit: 'acct', look: {}, scene: 'files',
    fig: "Akaun standard dan akaun pentadbir",
  },
  {
    kicker: '5.1', title: "Input, pengesahan dan suntikan SQL", sub: "apabila aksara yang ditaip mengubah program",
    body: `
      <p class="lede">Aplikasi ialah atur cara yang menjalankan arahan pada komputer: ia ialah <b>data boleh laksana</b>. Sesetengahnya berjalan secara tempatan pada komputer pengguna; yang lain, seperti aplikasi web, berjalan pada pelayan dan dicapai melalui rangkaian.</p>
      <p>Banyak aplikasi menerima input melalui medan terbuka yang membolehkan pengguna menaip sebarang aksara. Pembangun patut menyemak bahawa input sepadan dengan yang dijangka (nombor apabila diminta bilangan item) dan menolak apa-apa di luar parameter yang dijangka. Mengesahkan input sebelum memprosesnya ialah <b>pengesahan data</b>. Aplikasi yang melangkaunya terdedah kepada <b>serangan jenis suntikan</b>: rentetan aksara yang tidak dijangka ditaip ke dalam medan untuk mengubah gelagat atur cara.</p>
      <p><b>Bahasa pertanyaan berstruktur (SQL)</b> meminta maklumat daripada pangkalan data dan membuat perubahan padanya. Aplikasi yang membina pertanyaannya daripada input yang tidak disahkan atau tidak dibersihkan terdedah kepada <b>suntikan SQL</b>: arahan SQL dan aksara kawalan yang diletakkan dalam medan input.</p>
      <p>Hasilnya boleh jadi pelanggaran <b>kerahsiaan</b>, iaitu aplikasi memulangkan lebih daripada yang sepatutnya (${M.SQL_ROWS_BAD.length} baris dalam rajah sedangkan ${M.SQL_ROWS_OK.length} yang dimaksudkan), atau <b>integriti</b>, iaitu data dalam pangkalan data diubah suai atau dipadam.</p>
      <p>Tanda-tanda yang jelas, dalam medan atau dalam log, ialah petikan, syarat yang sentiasa benar seperti ${c("OR 1=1")}, tanda sempang berganda ${c('--')}, dan perkataan kawalan SQL seperti WHERE, FROM dan IN.</p>`,
    cam: { target: [ST.sqli + 2.2, 2.4, 0], az: -10, el: 16, dist: 40 }, lit: 'users', look: {}, scene: 'sqli',
    fig: "Setiap baris dipulangkan",
  },
  {
    kicker: '5.1', title: "Skrip merentas tapak", sub: "skrip yang berjalan dalam pelayar orang lain",
    body: `
      <p class="lede">Laman web ditulis dalam HTML, dan banyak yang menggunakan JavaScript untuk kandungan dinamik. JavaScript berjalan <b>dalam pelayar pelawat</b>, tempat ia boleh mencapai data sensitif yang disimpan di situ: nama pengguna, kata laluan, kunci kriptografi.</p>
      <p>Serangan <b>skrip merentas tapak (XSS)</b> menyuntik kod berniat jahat ke dalam laman web, dan pelayar pengguna kemudian menjalankannya. Rajah (tapak dan pelawat hipotesis) menunjukkan kedua-dua jenis, dengan pengganti tidak berbahaya ${c(M.XSS.script)}:</p>
      <p><b>Dipantulkan (Jenis I).</b> Kod disematkan dalam pautan. Pelawat mengkliknya, tapak memantulkan semula kod itu dalam halamannya, dan pelayar pelawat itu sahaja menjalankannya: ${M.XSS_VICTIMS.reflected} mangsa bagi setiap klik.</p>
      <p><b>Disimpan (Jenis II).</b> Kod dimasukkan ke dalam tapak itu sendiri, melalui medan komen, catatan forum atau log pelawat. Setiap pengguna yang melawat halaman itu menjalankannya: kesemua ${M.XSS_VICTIMS.stored} pelawat dalam rajah.</p>
      <p>Dalam kedua-dua keadaan, tapak gagal mengesahkan apa yang diterimanya. Dalam input atau log, penandanya ialah teg yang mencurigakan, terutamanya ${c('<script>…</script>')}.</p>`,
    cam: { target: [ST.xss - 1.0, 2.0, 0], az: -6, el: 22, dist: 50 }, lit: 'visitors', look: {}, scene: 'xss',
    fig: "Dipantulkan oleh pautan, disimpan dalam komen",
  },
  {
    kicker: '5.1', title: "Limpahan penimbal", sub: "input lebih banyak daripada memori yang diperuntukkan untuknya",
    body: `
      <p class="lede">Apabila aplikasi menerima input, ia menulisnya ke dalam <b>penimbal</b>: bahagian memori yang ditetapkan dengan saiz tetap.</p>
      <p>Dalam rajah, penimbal memuatkan ${M.BUF.size} bait. “${M.BUF.ok}” (${M.BUF.ok.length} bait) muat. Input ${M.BUF.bad.length} bait tidak muat: ${M.BUF.over} bait terakhir <b>melimpah ke memori bersebelahan</b> dan menulis ganti apa sahaja yang disimpan atur cara di situ.</p>
      <p><b>Serangan limpahan penimbal</b> sengaja memasukkan lebih banyak data ke dalam memori daripada yang diperuntukkan. Ia boleh merosakkan sistem, atau membuatnya melaksanakan kod di luar skop dasar keselamatan atur cara, sehingga penyerang dapat mengakses, mengubah suai atau memadam fail.</p>
      <p>Pertahanannya ialah menyemak panjang input sebelum menulisnya (semakan had): ${M.BUF.bad.length} &gt; ${M.BUF.size}, maka input ditolak.</p>
      <p>Bagi aplikasi web, percubaan limpahan kelihatan sebagai medan yang luar biasa panjang: URL, kuki, rentetan pertanyaan, atau seluruh permintaan. Dalam log rajah pada halaman terakhir, satu permintaan membawa nama pengguna sepanjang ${n0(M.LONG)} bait.</p>`,
    cam: { target: [ST.buf + 0.6, 1.4, 0], az: -4, el: 12, dist: 42 }, lit: 'adjacent', look: {}, scene: 'buf',
    fig: "Dua belas bait ke dalam lapan",
  },
  {
    kicker: '5.1', title: "Lintasan direktori", sub: "laluan yang memanjat keluar daripada folder web",
    body: `
      <p class="lede">Fail yang menjalankan aplikasi web disimpan dalam direktori pada pelayan. Pelayar memintanya dengan <b>permintaan GET</b> HTTP, yang mengakses fail di suatu tempat dalam sistem fail pelayan.</p>
      <p>Contoh CED: pelayan menyimpan imej tapak dalam ${c(M.BASE + '/')}. Penyerang mengubah permintaan untuk imej kepada ${c(M.REQ_BAD)}.</p>
      ${pre([M.GET(M.REQ_OK), M.GET(M.REQ_BAD)], { b: [0], r: [1] })}
      <p>Setiap ${c('..')} bergerak satu direktori ke atas. Dari ${c(M.BASE)}, ${M.UPS} daripadanya memanjat ${M.WALK_BAD.slice(1, M.UPS + 1).map(c).join(' → ')}, iaitu root; dari situ laluan turun ke ${c(M.WALK_BAD.at(-1))}, fail yang menyenaraikan setiap nama pengguna yang dibenarkan pada peranti.</p>
      <p>Dalam <b>serangan lintasan direktori</b>, penyerang mengubah suai URL dan permintaan GET untuk mencapai data sensitif dalam sistem fail pelayan. Penandanya dalam log pelayan ialah laluan dengan jujukan ${c('../')}. Pertahanannya ialah pengesahan: tentukan di mana laluan itu benar-benar berakhir (${c(M.WALK_BAD.at(-1))}) dan tolak apa-apa di luar root web, dan jalankan pelayan web dengan akses sekecil yang diperlukannya.</p>`,
    cam: { target: [ST.trav - 0.6, 4.0, 0], az: -4, el: 6, dist: 42 }, lit: 'req', look: {}, scene: 'trav',
    fig: "Naik tiga direktori, turun ke passwd",
  },
  {
    kicker: '5.1', title: "Risiko kepada data", sub: "kerahsiaan, integriti, ketersediaan",
    body: `
      <p class="lede">Risiko keselamatan data boleh menjejaskan setiap bahagian segi tiga CIA.</p>
      <p><b>Kerahsiaan</b>, apabila orang yang tidak dibenarkan dapat mengakses data sensitif; <b>integriti</b>, apabila data boleh dimanipulasi atau diubah daripada keadaan asalnya; <b>ketersediaan</b>, apabila data boleh dimusnahkan atau disulitkan supaya orang lain tidak dapat mengaksesnya. Tiga fail hipotesis dalam rajah masing-masing mengalami satu.</p>
      <p>Tahap risiko bergantung pada betapa sensitifnya data dan betapa mungkinnya eksploitasi berlaku. Contoh CED:</p>
      ${tbl(['risk', 'example', 'why'], M.RISKS.map(r => [r[0], r[1], r[2]]))}
      <p>Risiko tinggi sering melibatkan data yang sangat sensitif, seperti data yang dikawal undang-undang atau peraturan, yang terdedah melalui eksploitasi yang sangat mungkin berlaku. Risiko sederhana melibatkan data sensitif tanpa penyulitan yang cukup kuat atau kawalan akses yang cukup ketat. Risiko rendah melibatkan maklumat yang kurang sensitif dengan kunci pendek atau kawalan akses yang longgar.</p>`,
    cam: { target: [ST.cia, 1.2, 0], az: -4, el: 14, dist: 44 }, lit: 'integ', look: {}, scene: 'cia',
    fig: "Dibaca, diubah, dikunci",
  },
  {
    kicker: '5.2', title: "Data dalam simpanan, dalam transit, dalam penggunaan", sub: "keadaan data menentukan perlindungannya",
    body: `
      <p class="lede">Organisasi menggunakan kawalan keselamatan berdasarkan jenis data yang dikumpul, disimpan, diproses dan dihantar, dan berdasarkan <b>keadaan</b> data itu.</p>
      <p><b>Data dalam simpanan</b> disimpan pada pemacu. Lindungi pemacu fizikal daripada kemusnahan atau kecurian; sulitkan data supaya pencuri tidak dapat terus membacanya.</p>
      <p><b>Data dalam transit</b> sedang dihantar dari satu peranti ke peranti lain. Melalui media fizikal seperti kabel, lindungi media itu; sulitkan data supaya sesiapa yang memintasnya tidak dapat terus membacanya.</p>
      <p><b>Data dalam penggunaan</b> sedang diproses oleh perisian atau seseorang. Kawalan akses menghadkan siapa atau apa yang boleh menggunakan data dengan cara berbeza (melihat atau menyunting). Data <b>mesti tidak disulitkan untuk digunakan</b>, sebab itulah dalam rajah mangga ditanggalkan pada komputer riba dan kawalan akses mengambil alih.</p>`,
    cam: { target: [ST.states + 0.2, 0.8, 0], az: -4, el: 20, dist: 46 }, lit: 'transit', look: {}, scene: 'states',
    fig: "Satu fail dalam tiga keadaan",
  },
  {
    kicker: '5.2', title: "Data terkawal dan kawalan pengurusan", sub: "PII, PHI, PCI; dasar kriptografi dan aplikasi web",
    body: `
      <p class="lede">Organisasi mengkategorikan data mengikut kepekaan dan memberikan keselamatan lebih kepada data yang lebih sensitif. Undang-undang dan peraturan menghendaki sesetengah data disimpan, dihantar dan dikendalikan mengikut peraturan tertentu.</p>
      ${tbl(['kind', 'includes', 'rule'], [
        ["<b>PII</b>, maklumat pengenalan peribadi", "nama, tandatangan, nombor telefon, alamat, data biometrik, nombor Social Security, tarikh lahir, alamat e-mel", "Privacy Act of 1974; COPPA (1998) bagi kanak-kanak di bawah 13 tahun"],
        ["<b>PHI</b>, maklumat kesihatan yang dilindungi", "keputusan ujian, rekod rawatan, rekod hospital, nota lawatan doktor, rekod bayaran penyedia kesihatan", "HIPAA (1996)"],
        ["<b>PCI</b>, maklumat kad pembayaran", "nama, nombor akaun, tarikh luput, alamat, kod CVV", 'PCI-DSS']])}
      <p>Rajah mengasingkan ${M.FIELDS.length} medan bagi satu rekod hipotesis. Organisasi yang mengumpul data terkawal <b>melabelkannya</b> dan mempunyai dasar yang memenuhi peraturan untuk menyimpan, menghantar dan mengendalikannya.</p>
      <p>Dua kawalan pengurusan terpakai di sini. <b>Dasar kriptografi</b> menetapkan penyulitan yang diterima: algoritma yang diluluskan untuk kegunaan tertentu, panjang kunci minimum atau maksimum, dan keperluan untuk menjana dan menyimpan kunci. <b>Dasar keselamatan aplikasi web</b> menetapkan bila aplikasi menjalani penilaian keselamatan, tarikh akhir membaiki kelemahan mengikut tahap risiko, dan cara penilaian dijalankan (alat atau rangka kerja tertentu).</p>`,
    cam: { target: [ST.labels + 1.0, 2.2, 0], az: -4, el: 12, dist: 50 }, lit: 'recordbox', look: {}, scene: 'labels',
    fig: "Satu rekod, tiga jenis data terkawal",
  },
  {
    kicker: '5.2', title: "Model kawalan akses", sub: "RBAC, RuBAC, DAC dan keistimewaan terkecil",
    body: `
      <p class="lede">Kawalan akses menguatkuasakan pengguna atau aplikasi mana (<b>subjek</b>) yang boleh mengakses, mengubah suai, menambah atau mengalih keluar (<b>operasi</b>) fail atau aplikasi mana (<b>objek</b>). Model kawalan akses menyatakan bagaimana perkara itu diputuskan.</p>
      <p><b>Kawalan akses berasaskan peranan (RBAC)</b> memberikan setiap subjek satu peranan dan menentukan peranan mana yang mempunyai akses apa kepada objek mana: hanya akauntan menggunakan perisian gaji.</p>
      <p><b>Kawalan akses berasaskan peraturan (RuBAC)</b> menyemak satu set peraturan dan membenarkan atau menafikan akses mengikutnya. Lazimnya ia dilapiskan di atas model lain. Dalam rajah (hipotesis), satu peraturan menutup perisian gaji di luar ${hours} waktu tempatan, malah kepada akauntan:</p>
      ${tbl(['time', 'subject', 'role', 'object', 'result'], M.REQS.map(reqRow))}
      <p><b>Kawalan akses budi bicara (DAC)</b> membolehkan subjek menetapkan akses subjek lain kepada objek yang dimilikinya; pentadbir (pengguna super) boleh mengatasinya. Contoh CED: Bob mencipta fail, membenarkan Alice menyuntingnya, membenarkan Frank melihat sahaja, dan menafikan semua orang lain.</p>
      <p>Apa pun modelnya, <b>prinsip keistimewaan terkecil</b> terpakai: beri setiap entiti akses sebanyak yang diperlukan untuk menjalankan fungsinya, dan tidak lebih.</p>`,
    cam: { target: [ST.models - 0.6, 1.4, 0], az: -4, el: 34, dist: 50 }, lit: 'rubac', look: {}, scene: 'models',
    fig: "Semakan peranan, kemudian peraturan",
  },
  {
    kicker: '5.2', title: "Kawalan akses mandatori", sub: "Bell-LaPadula: tulis ke atas, baca ke bawah",
    body: `
      <p class="lede"><b>Kawalan akses mandatori (MAC)</b> mengikut peraturan ketat tentang apa yang boleh dilakukan setiap peringkat subjek terhadap objek di atas, pada dan di bawah peringkatnya. Pentadbir luaran menetapkan peringkat itu.</p>
      <p><b>Model Bell-LaPadula</b> ialah model MAC yang kerap digunakan oleh kerajaan dan tentera. Dua sifatnya:</p>
      <p><b>Sifat Keselamatan Mudah</b>: subjek tidak boleh membaca objek di atas peringkatnya. <b>Sifat Keselamatan * (Bintang)</b>: subjek tidak boleh menulis kepada objek di bawah peringkatnya. Bersama-sama: <b>tulis ke atas, baca ke bawah</b> (WURD).</p>
      <p>Subjek dalam rajah diberi kebenaran sehingga ${M.LEVELS[M.SUBJ]}:</p>
      ${tbl(['operation', 'result'], M.BLP_OPS.map(blpRow))}
      <p>Membaca ke bawah tidak boleh membocorkan apa-apa di atas tahap kebenaran subjek; menulis ke atas tidak boleh menyalin rahsia ke bawah ke tempat subjek yang kurang kebenaran akan membacanya.</p>`,
    cam: { target: [ST.blp + 0.4, 3.0, 0], az: -6, el: 8, dist: 40 }, lit: 'op', look: {}, scene: 'blp',
    fig: "Baca ke bawah, tulis ke atas",
  },
  {
    kicker: '5.2', title: "Kebenaran Linux: ls -l dan chmod", sub: "sembilan bit, tiga digit",
    body: `
      <p class="lede"><b>Kebenaran</b> (authorization) ialah memberi entiti jenis akses tertentu kepada sesuatu sumber. Pada Linux, setiap fail mempunyai tiga jenis akses, sentiasa dalam susunan ini: <b>r</b>ead (baca; lihat kandungan), <b>w</b>rite (tulis; buat perubahan), e<b>x</b>ecute (laksana; jalankan atur cara). Tanda ${c('-')} menandakan yang tiada: baca dan laksana sahaja ialah ${c('r-x')}.</p>
      <p>Ia ditetapkan untuk tiga entiti, sentiasa dalam susunan ini: <b>pemilik</b> fail, <b>kumpulan</b>nya, dan semua pengguna <b>lain</b>, ditulis tanpa ruang, seperti ${c('rwxrwxrwx')}. ${c("ls -l")} memaparkannya; tanda ${c('+')} di hujung bermaksud lebih banyak kebenaran ditetapkan, yang boleh dilihat dengan ${c('getfacl')}.</p>
      <p>${c('chmod')} mengubahnya. Dalam <b>kaedah angka</b>, ${c("chmod ### filename")}, setiap digit (pemilik, kumpulan, lain) menambah 4 untuk baca, 2 untuk tulis dan 1 untuk laksana; 0 bermaksud tiada. Jadi 3 ialah tulis dan laksana, 5 baca dan laksana, 6 baca dan tulis, 7 ketiga-tiganya.</p>
      ${tbl(['command', "ls -l memaparkan", 'meaning'], numRows)}
      <p>Rajah menjalankan arahan ini pada fail hipotesis ${c(M.PFILE.name)}: setiap bit yang berubah bertukar merah.</p>`,
    cam: { target: [ST.perms, 2.8, 0], az: -4, el: 8, dist: 34 }, lit: 'bits9', look: { sym: 0 }, scene: 'perms',
    fig: "chmod mengikut nombor",
  },
  {
    kicker: '5.2', title: "chmod, kaedah simbolik", sub: "tambah atau buang satu kebenaran pada satu masa",
    body: `
      <p class="lede"><b>Kaedah simbolik</b> ialah ${c("chmod entity+permission filename")} (atau ${c('-')} untuk membuang).</p>
      <p>Entiti: ${c('u')} pemilik pengguna, ${c('g')} kumpulan, ${c('o')} lain-lain, ${c('a')} semua. Kebenaran: ${c('r')}, ${c('w')}, ${c('x')}. Entiti dan kebenaran digabungkan dalam satu arahan: ${c("chmod ug+rx testfile")} menambah baca dan laksana untuk pemilik dan kumpulan.</p>
      <p>Rajah bermula dengan ${c(M.PFILE.name)} pada ${c(M.rwx(M.SYM_START))} (${M.octal(M.SYM_START)}) dan menjalankan:</p>
      ${tbl(['command', 'before', 'after', 'octal'], symRows)}
      <p>Tanda + hanya menambah dan tanda − hanya membuang, jadi bit yang sudah ditetapkan (atau sudah kosong) kekal seperti sedia ada.</p>
      <p>Semakan kebenaran untuk keistimewaan terkecil: ${c(M.rwx(M.fromOctal('777')))} (777) membolehkan setiap pengguna pada sistem mengubah dan menjalankan fail itu, dan hampir tidak pernah diperlukan oleh sesuatu fail.</p>`,
    cam: { target: [ST.perms, 2.8, 0], az: 4, el: 8, dist: 34 }, lit: 'term', look: { sym: 1 }, scene: 'perms',
    fig: "chmod mengikut simbol",
  },
  {
    kicker: '5.3', title: "Penyulitan simetri dan AES", sub: "satu kunci mengunci dan membuka kunci",
    body: `
      <p class="lede">Tujuan kriptografi ialah menyembunyikan maklumat. Algoritma penyulitan menggabungkan maklumat, iaitu <b>teks biasa</b> (plaintext), dengan <b>kunci</b> yang telah ditetapkan untuk menghasilkan <b>teks sifir</b> (ciphertext); penyahsulitan membalikkannya.</p>
      <p>Bilangan kunci yang mungkin ialah <b>ruang kunci</b> (keyspace): semakin besar, semakin lama penyerang mengambil masa untuk menemui kunci yang betul secara kebetulan. Algoritma <b>simetri</b> menggunakan kunci yang sama untuk menyulit dan menyahsulit; algoritma <b>asimetri</b> menggunakan dua kunci berbeza.</p>
      <p>Penyulitan <b>blok</b> mengendalikan ketulan bersaiz tetap, menghasilkan satu blok output bagi setiap blok input; penyulitan <b>aliran</b> mengendalikan input secara berterusan, satu unsur pada satu masa.</p>
      <p>Algoritma simetri yang paling biasa ialah <b>Advanced Encryption Standard (AES)</b>, digunakan untuk Wi-Fi, melayari web, penyulitan cakera dan pada pemproses. Ia ialah sifir blok dengan blok ${M.AES.bits}-bit (${M.AES.block}-bait) dan kunci ${list(M.AES.keys.map(String))} bit: kunci yang lebih panjang lebih selamat tetapi lebih perlahan. Mesej ${M.AES.len}-bait dalam rajah (hipotesis) memenuhi ${M.AES.blocks} blok, dengan blok terakhir dilapik.</p>
      <p>Penyulitan boleh dilakukan pada baris perintah, dengan perisian seperti AES Crypt, atau dengan alat web. Dengan OpenSSL (kunci diterbitkan daripada kata laluan yang diberi):</p>
      ${pre([M.OSSL_ENC, M.OSSL_DEC])}`,
    cam: { target: [ST.aes, 2.0, 0], az: -4, el: 10, dist: 46 }, lit: 'aeskey', look: {}, scene: 'aes',
    fig: "Tiga blok, satu kunci",
  },
  {
    kicker: '5.4', title: "Penyulitan asimetri", sub: "kunci awam dan kunci persendirian",
    body: `
      <p class="lede">Penyulitan asimetri membolehkan orang berkomunikasi dengan selamat <b>tanpa menyediakan kunci rahsia kongsi terlebih dahulu</b>.</p>
      <p>Setiap entiti yang akan menerima data mula-mula menjana <b>pasangan kunci</b>: rentetan perduaan yang sama panjang, dijana bersama, masing-masing songsangan matematik bagi yang satu lagi. Mana-mana kunci boleh menyulit, tetapi hanya kunci pasangannya yang boleh menyahsulit.</p>
      <p>Satu kunci ialah <b>kunci awam</b>, diterbitkan untuk dilihat dan digunakan oleh sesiapa sahaja. Satu lagi, <b>kunci persendirian</b>, mesti disimpan dengan selamat. Jika ia terdedah, dikongsi, dicuri, rosak atau terjejas, pasangan itu mesti dipadam dan pasangan baharu dijana: keselamatan bergantung pada kunci persendirian.</p>
      <p>Untuk menghantar maklumat dengan selamat, penghantar menyulit dengan <b>kunci awam penerima</b>. Hanya penerima, yang memegang kunci persendirian yang sepadan, boleh menyahsulitnya. Dalam rajah, pencuri dengar juga mempunyai kunci awam, dan itu tidak membantu.</p>
      <p>Algoritma asimetri yang biasa ialah <b>RSA</b> dan <b>kriptografi lengkung eliptik (ECC)</b>, yang digunakan antaranya dalam tandatangan digital dan sijil digital. Dengan OpenSSL: jana pasangan RSA 2048-bit, ekstrak kunci awam, sulit dengannya, nyahsulit dengan kunci persendirian:</p>
      ${pre(M.OSSL_RSA)}`,
    cam: { target: [ST.pair + 0.6, 1.8, 0.8], az: -4, el: 18, dist: 54 }, lit: 'privkey', look: {}, scene: 'pair',
    fig: "Dikunci dengan kunci awam, dibuka dengan kunci persendirian",
  },
  {
    kicker: '5.4', title: "Panjang kunci", sub: "setiap bit menggandakan ruang kunci",
    body: `
      <p class="lede">Kunci yang lebih panjang memberi ruang kunci yang lebih besar. Kunci <i>n</i>-bit mempunyai ruang kunci 2<sup><i>n</i></sup>.</p>
      <p>Penyerang yang meneka secara rawak menemui kunci, secara purata, selepas 2<sup><i>n</i></sup>/2 = 2<sup><i>n</i>−1</sup> tekaan: separuh daripada ruang kunci. Dalam rajah, setiap kubus ialah satu kunci yang mungkin; setiap bit tambahan menggandakan blok, dan carian (biru) sampai ke kunci yang betul (merah) di pertengahan jalan.</p>
      ${tbl(["bit <i>n</i>", "kunci 2<sup><i>n</i></sup>", "purata tekaan 2<sup><i>n</i>−1</sup>"], keyRows)}
      <p>Bagi AES, 2<sup>${M.AES.keys[0]}</sup> ≈ ${M.sci(M.keyspace(M.AES.keys[0]))} dan 2<sup>${M.AES.keys[2]}</sup> ≈ ${M.sci(M.keyspace(M.AES.keys[2]))}.</p>
      <p>Kunci yang lebih panjang lebih selamat tetapi mengambil lebih masa untuk menyulit dan menyahsulit. Komputer semakin pantas meneka, jadi panjang kunci yang disyorkan dinaikkan dari semasa ke semasa.</p>
      <p>Panjang kunci hanya dibandingkan <b>dalam satu algoritma</b>: kunci AES 256-bit lebih selamat daripada kunci AES 128-bit, kunci RSA 4096-bit lebih selamat daripada kunci RSA 2048-bit, tetapi kunci RSA dan kunci AES tidak boleh dibandingkan mengikut panjang.</p>`,
    cam: { target: [ST.keys + 1.4, 2.6, 0], az: -8, el: 18, dist: 40 }, lit: 'space', look: {}, scene: 'keys',
    fig: "Ruang kunci yang berganda",
  },
  {
    kicker: '5.5', title: "Selamat melalui reka bentuk; membersihkan input", sub: "membina keselamatan sejak awal, dan membersihkan apa yang ditaip pengguna",
    body: `
      <p class="lede"><b>Secure by design</b> (selamat melalui reka bentuk) ialah inisiatif yang meminta syarikat membina keselamatan dalam setiap fasa pembangunan produk, termasuk reka bentuk: keselamatan sebagai prinsip reka bentuk, bukan sekadar ciri teknikal.</p>
      <p>Tiga prinsipnya: syarikat patut <b>memikul tanggungjawab ke atas hasil keselamatan pelanggan</b>, dengan membina produk yang memenuhi keperluan keselamatan pelanggan; <b>mengamalkan ketelusan dan akauntabiliti yang menyeluruh</b>, dengan berkongsi berita dan kemas kini keselamatan dengan cepat; dan <b>membina struktur organisasi dan kepimpinan</b> yang mengutamakan keselamatan.</p>
      <p>Ia termasuk <b>selamat secara lalai</b>: ciri keselamatan didayakan sejak awal, supaya perisian dan peranti selamat digunakan tanpa pengguna perlu menghidupkan apa-apa.</p>
      <p>Apabila aplikasi memproses input, ia lazimnya mengapitnya dengan <b>aksara kawalan</b> khas: petikan tunggal, petikan berganda dan koma bertitik. Atur cara patut menjalankan input melalui fungsi yang menyemak bahawa ia memenuhi kriteria yang dijangka dan tidak mengandungi aksara kawalan. Fungsi itu boleh <b>membersihkan</b> input dengan membuang aksara yang berpotensi berniat jahat, atau memberi ralat kepada pengguna dan meminta input yang lain. Ini melindungi daripada suntikan SQL, XSS dan lintasan direktori.</p>
      ${tbl(['typed', "selepas dibersihkan", 'result'], M.SAN_IN.map((s, k) => [c(s), c(M.SAN_OUT[k]), k === 2 ? "dipaparkan sebagai teks, bukan skrip" : rowsN(M.SAN_ROWS[k])]))}`,
    cam: { target: [ST.san - 0.6, 1.8, 0.4], az: -4, el: 14, dist: 44 }, lit: 'sanitizer', look: {}, scene: 'san',
    fig: "Aksara kawalan dibuang",
  },
  {
    kicker: '5.6', title: "Mengesan serangan terhadap data", sub: "perakaunan, honeypot dan DLP",
    body: `
      <p class="lede">Peranti menjejak dan merekod bila data diakses dan oleh siapa. Merekod dan memantau aktiviti pengguna ialah <b>perakaunan</b> (accounting).</p>
      <p>Analisis log ini boleh mendedahkan penyerang yang cuba mengakses, menyalin, memindahkan atau memadam data. Aktiviti mencurigakan termasuk mengakses fail yang biasanya tidak diakses, mengakses fail di luar corak biasa pengguna (waktu, lokasi, jenis peranti), dan percubaan memadam atau menyalin fail sensitif. Dalam log hipotesis rajah:</p>
      ${pre(M.ACCESS.map(M.accessLine), { r: M.ACCESS.map((r, i) => (r[0] >= '20' ? i : -1)).filter(i => i >= 0) })}
      <p><b>Honeypot</b> ialah fail yang kelihatan bernilai (nombor kad, PII, kata laluan) tetapi menyimpan data palsu. Tiada sebab yang sah untuk membukanya, jadi sebarang akses ialah penunjuk aktiviti berniat jahat dan menaikkan amaran: di sini baris ${M.ALERT_AT + 1}, ${c(M.HONEY)}.</p>
      <p>Memilih kawalan pengesanan mempertimbangkan <b>kos</b> (honeypot dan semakan cincangan murah; perkhidmatan pihak ketiga <b>pencegahan kehilangan data (DLP)</b> memantau akses, penggunaan dan penghantaran data merentas organisasi, dengan kuat tetapi pada kos yang lebih tinggi), <b>kepekaan atau kritikalitas</b> data (sasaran yang lebih berkemungkinan patut dipantau lebih rapi), dan <b>pengelasannya</b> (data peribadi, pendidikan, penjagaan kesihatan atau kewangan sering mempunyai keperluan pemantauan yang ditetapkan undang-undang).</p>
      <p>Masa penting. Alat DLP, honeypot dan analisis log automatik masa nyata memberi amaran <b>semasa</b> serangan berlaku; analisis log memerlukan automasi untuk mengikuti kadarnya. Analisis log retrospektif dan semakan cincangan menemui serangan <b>selepas</b> ia berlaku. Semuanya boleh terlepas: cincangan hanya mengesan data yang diubah, bukan data yang dilihat atau dicuri tanpa diubah, dan honeypot terlepas penyerang yang tidak pernah menyentuhnya.</p>`,
    cam: { target: [ST.honey - 0.8, 2.2, 0], az: -4, el: 10, dist: 54 }, lit: 'honeyfile', look: {}, scene: 'honey',
    fig: "Honeypot dibuka pada tengah malam",
  },
  {
    kicker: '5.6', title: "Mengesahkan cincangan fail", sub: "hadam yang berubah bermaksud fail yang berubah",
    body: `
      <p class="lede">Fungsi cincangan kriptografi <b>boleh diulang</b>: input yang sama sentiasa memberi output yang sama. Jadi fail boleh dicincang, hadamnya direkodkan, dan fail dicincang semula kemudian. Jika kedua-dua hadam berbeza, fail itu telah diubah di antaranya.</p>
      <p>Dalam rajah, ${c(M.HFILE.name)} hipotesis berbunyi “${esc(M.HFILE.before)}”. Hadam SHA-256nya direkodkan:</p>
      ${pre([M.H_BEFORE.slice(0, 32), M.H_BEFORE.slice(32)], { b: [0, 1] })}
      <p>Seseorang mengubah satu aksara, $1,200 kepada $9,200. Dicincang semula:</p>
      ${pre([M.H_AFTER.slice(0, 32), M.H_AFTER.slice(32)], { r: [0, 1] })}
      <p>Hadam hanya berkongsi ${M.H_SAME} daripada 64 digit perenambelasan pada kedudukan yang sama: fail itu telah diubah.</p>
      <p>Cincangan boleh dikira pada baris perintah, di laman web atau dengan perisian khusus:</p>
      ${tbl(['shell', 'command'], M.HASH_CMDS.map(([sh, cmd]) => [sh, c(cmd)]))}`,
    cam: { target: [ST.hash + 0.4, 2.4, 0], az: -4, el: 8, dist: 46 }, lit: 'digests', look: {}, scene: 'hash',
    fig: "Satu aksara berubah, hadam berubah",
  },
  {
    kicker: '5.6', title: "Membaca log pelayan web", sub: "setiap serangan aplikasi meninggalkan tandanya",
    body: `
      <p class="lede">Serangan aplikasi boleh ditemui dengan menyemak log aplikasi dan pelayan bagi input pengguna. Log dalam rajah (hipotesis, ${M.LOG.length} permintaan) mengandungi satu bagi setiap jenis:</p>
      ${pre(M.LOG.map(M.logLine), { r: M.LOG_TAGS.map((t, i) => (t ? i : -1)).filter(i => i >= 0) })}
      ${tbl(['attack', 'indicator', 'line'], M.INDICATORS.slice().reverse().map(([nm, , what]) => [nm, esc(what), flagged.filter(f => f[1] === nm).map(f => f[0]).join(', ')]))}
      <p><b>Suntikan SQL</b>: petikan tunggal atau berganda, syarat Boolean seperti ${c("OR 1=1")}, tanda sempang berganda ${c('--')} (komen dalam SQL), atau perkataan kawalan SQL (dalam huruf besar) seperti WHERE, IN, FROM.</p>
      <p><b>XSS</b>: teg mencurigakan dalam input pengguna, terutamanya ${c('<script>…</script>')}.</p>
      <p><b>Lintasan direktori</b>: permintaan GET yang lamannya termasuk jujukan ${c('../')}.</p>
      <p><b>Limpahan penimbal</b>: rentetan panjang dalam URL, kuki, rentetan pertanyaan atau keseluruhan permintaan. Di sini nama pengguna ${n0(M.LONG)}-bait, dibenderakan kerana lebih panjang daripada ${M.URL_MAX} bait (had hipotesis).</p>`,
    cam: { target: [ST.logs - 1.4, 2.4, 0], az: -2, el: 4, dist: 44 }, lit: 'weblog', look: {}, scene: 'logs',
    fig: "Log akses, serangan demi serangan",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  form: { text: "Medan input terbuka: pengguna boleh menaip sebarang aksara. Tanpa pengesahan, kesemuanya sampai ke pertanyaan.", facts: s => [['typed', esc(M.sqliAt(at(s, 'sqli')).input)]] },
  query: { text: "Pertanyaan yang dibina aplikasi: input ditampal di antara dua petikan.", facts: s => [['query', c(M.query(M.sqliAt(at(s, 'sqli')).input))]] },
  users: { text: `Jadual pengguna (${M.USERS.length} baris hipotesis). Baris yang dipulangkan meluncur ke hadapan.`, facts: s => { const q = M.sqliAt(at(s, 'sqli')); return [['returned', `${q.rows.length} of ${M.USERS.length}`]]; } },
  drive6: { text: "Pemacu fail yang tidak disulitkan: sesiapa yang boleh mencapai pemacu boleh membacanya.", facts: () => M.FILES.map(([o, f]) => [o, f]) },
  acct: { text: "Akaun yang terjejas. Keistimewaannya menentukan apa yang boleh dicapai penyerang.", facts: s => { const f = M.filesAt(at(s, 'files')); return [['privileges', f.admin ? 'administrative' : 'standard'], ["fail yang boleh dicapai", M.reach(f.admin).filter(Boolean).length]]; } },
  site5: { text: "Laman web. Papan komennya menerima apa sahaja yang disiarkan, tanpa pengesahan.", facts: s => [["skrip tersimpan", M.xssAt(at(s, 'xss')).stored ? 'yes' : 'no']] },
  adv5: { text: "Penyerang mereka skrip dan menyampaikannya kepada mangsa, dalam pautan atau komen tersimpan.", facts: () => [['script', c(M.XSS.script)]] },
  visitors: { text: "Pelayar pelawat. Skrip berjalan di sini, dengan akses kepada apa yang disimpan pelayar.", facts: s => { const x = M.xssAt(at(s, 'xss')); return [['kind', x.stored ? "disimpan (Jenis II)" : "dipantulkan (Jenis I)"], ["menjalankan skrip", x.run.filter(r => r > 0.5).length]]; } },
  buffer: { text: `Penimbal: ${M.BUF.size} bait, saiz tetap.`, facts: s => [['written', `${Math.min(M.bufAt(at(s, 'buf')).shown.length, M.BUF.size)} daripada ${M.BUF.size} bait`]] },
  adjacent: { text: "Memori tepat selepas penimbal, menyimpan data lain yang bergantung kepada atur cara. Limpahan menulis ganti padanya.", facts: s => [['overwritten', `${Math.max(0, M.bufAt(at(s, 'buf')).shown.length - M.BUF.size)} bytes`]] },
  bufin: { text: "Input. Semakan had membandingkan panjangnya dengan penimbal sebelum menulisnya.", facts: s => { const b = M.bufAt(at(s, 'buf')); return [['length', b.input.length], ['buffer', M.BUF.size]]; } },
  tree: { text: "Sistem fail pelayan, dari root.", facts: () => [['images', c(M.BASE)], ['target', c(M.WALK_BAD.at(-1))]] },
  webroot: { text: "Root web: satu-satunya bahagian sistem fail yang patut disediakan oleh tapak.", facts: () => [["root web", c(M.BASE.split('/').slice(0, 3).join('/'))]] },
  req: { text: "Laluan yang diminta, diikuti satu segmen pada satu masa. Setiap .. memanjat satu direktori.", facts: s => { const v = M.travAt(at(s, 'trav')); return [['request', c(v.bad ? M.REQ_BAD : M.REQ_OK)], ["beresolusi kepada", c(v.path.at(-1))]]; } },
  conf: { text: "Kerahsiaan hilang: fail dibaca oleh orang yang tidak dibenarkan.", facts: () => [['file', M.CIA[0][2]]] },
  integ: { text: "Integriti hilang: fail diubah daripada keadaan asalnya.", facts: () => [['file', M.CIA[1][2]]] },
  avail: { text: "Ketersediaan hilang: fail dimusnahkan atau disulitkan supaya orang lain tidak dapat menggunakannya.", facts: () => [['file', M.CIA[2][2]]] },
  rest: { text: "Data dalam simpanan: disimpan pada pemacu. Lindungi pemacu; sulitkan data.", facts: () => [["lindungi dengan", M.STATES[0][2]]] },
  transit: { text: "Data dalam transit: dihantar dari satu peranti ke peranti lain. Lindungi media; sulitkan data.", facts: () => [["lindungi dengan", M.STATES[1][2]]] },
  use: { text: "Data dalam penggunaan: diproses oleh perisian atau seseorang. Ia mesti tidak disulitkan, jadi kawalan akses melindunginya.", facts: () => [["lindungi dengan", M.STATES[2][2]]] },
  data: { text: "Data yang sama dalam setiap keadaan; mangga ialah penyulitannya.", facts: s => { const d = M.statesAt(at(s, 'states')); return [['state', d.open > 0.5 ? "sedang digunakan" : d.go2 > 0.01 ? "dalam transit" : "pegun"]]; } },
  recordbox: { text: "Satu rekod pelanggan hipotesis.", facts: () => M.FIELDS.map(([f, k]) => [f, k]) },
  binPII: { text: "Maklumat pengenalan peribadi: data yang mengenal pasti seseorang.", facts: () => [['rule', M.LAWS.PII[1]]] },
  binPHI: { text: "Maklumat kesihatan yang dilindungi: kesihatan, rawatan dan bayaran untuk penjagaan.", facts: () => [['rule', M.LAWS.PHI[1]]] },
  binPCI: { text: "Maklumat kad pembayaran: apa yang diperlukan untuk memproses pembayaran kad.", facts: () => [['rule', M.LAWS.PCI[1]]] },
  people: { text: "Subjek, masing-masing diberi satu peranan (hipotesis).", facts: () => M.PEOPLE.map(([n, r]) => [n, r]) },
  rbac: { text: "Semakan peranan: akauntan boleh menggunakan perisian gaji, jurutera fail reka bentuk.", facts: () => M.OBJECTS.map(([o, r]) => [o, `${r}s`]) },
  rubac: { text: `Peraturan yang dilapiskan di atas: tiada akses gaji di luar ${hours} waktu tempatan, apa pun peranannya.`, facts: s => { const h = M.modelsAt(at(s, 'models')).h; return [["waktu tempatan", M.clock(h)], ['rule', M.inHours(h) ? 'open' : 'closed']]; } },
  objs: { text: "Objek yang dilindungi.", facts: () => M.OBJECTS.map(([o, r]) => [o, `role: ${r}`]) },
  levels: { text: "Peringkat pengelasan, dari Tidak Diklasifikasikan hingga Rahsia Besar, ditetapkan oleh pentadbir.", facts: () => M.LEVELS.map((l, i) => [i + 1, l]) },
  subject: { text: `Subjek, diberi kebenaran sehingga ${M.LEVELS[M.SUBJ]}.`, facts: () => [["boleh baca", M.LEVELS.filter((l, i) => M.blp('read', M.SUBJ, i)).join(', ')], ["boleh tulis", M.LEVELS.filter((l, i) => M.blp('write', M.SUBJ, i)).join(', ')]] },
  op: { text: "Satu operasi pada satu masa: maklumat bergerak ke bawah kepada subjek (baca) atau ke atas daripadanya (tulis).", facts: s => { const b = M.blpAt(at(s, 'blp')); return [['operation', `${b.op[0]} ${M.LEVELS[b.op[1]]}`], ['result', b.ok ? 'allowed' : 'refused']]; } },
  bits9: { text: "Sembilan bit kebenaran: r w x untuk pemilik, kumpulan dan lain-lain. Setiap kumpulan menambah kepada satu digit oktal (4 + 2 + 1).", facts: s => { const p = M.permsAt(at(s, 'perms'), false); return [['permissions', c(M.rwx(p.mode))], ['octal', M.octal(p.mode)]]; } },
  term: { text: "Terminal: arahan chmod, dan ls -l yang menunjukkan hasilnya.", facts: s => { const p = M.permsAt(at(s, 'perms'), true); return [['command', c(p.cmd)], ["ls -l", c(M.rwx(p.mode))]]; } },
  plain: { text: `Teks biasa, ${M.AES.len} bait, dipecahkan kepada blok ${M.AES.block}-bait; blok terakhir dilapik.`, facts: () => M.AES.chunks.map((ch, i) => [`block ${i + 1}`, esc(ch)]) },
  aesenc: { text: "Penyulitan AES: setiap blok teks biasa dan kunci masuk, blok teks sifir keluar.", facts: () => [['block', `${M.AES.bits} bits`], ['command', c(M.OSSL_ENC)]] },
  aesdec: { text: "Penyahsulitan AES dengan kunci yang sama memulangkan teks biasa.", facts: () => [['command', c(M.OSSL_DEC)]] },
  aeskey: { text: "Satu kunci yang digunakan kedua-dua mesin: penyulitan simetri.", facts: () => [["panjang kunci", M.AES.keys.join(', ') + ' bits']] },
  sender: { text: "Penghantar menyulit dengan kunci awam penerima.", facts: () => [['uses', "kunci awam penerima"]] },
  receiver: { text: "Penerima menjana pasangan kunci, menerbitkan kunci awam dan menyimpan kunci persendirian.", facts: () => [['command', c(M.OSSL_RSA[0])]] },
  eve: { text: "Pencuri dengar juga boleh memiliki kunci awam. Ia tidak dapat menyahsulit apa yang disulitkannya.", facts: () => [["boleh menyahsulit", 'no']] },
  pubkey: { text: "Kunci awam: diterbitkan untuk disulitkan oleh sesiapa sahaja.", facts: () => [['shared', "dengan semua orang"]] },
  privkey: { text: "Kunci persendirian: disimpan dengan selamat. Jika terdedah, pasangan dipadam dan pasangan baharu dijana.", facts: () => [['shared', "dengan tiada sesiapa"]] },
  msg5: { text: "Mesej: teks sifir apabila dikunci dengan kunci awam.", facts: s => [['state', M.pairAt(at(s, 'pair')).open > 0.5 ? 'decrypted' : M.pairAt(at(s, 'pair')).lock > 0.5 ? 'encrypted' : 'plaintext']] },
  space: { text: "Ruang kunci: satu kubus bagi setiap kunci yang mungkin. Kubus biru telah ditekakan; yang merah ialah kuncinya.", facts: s => { const n = M.keysAt(at(s, 'keys')).n; return [['bits', n], ['keys', M.keyspace(n)], ["purata tekaan", M.avgGuess(n)]]; } },
  sanin: { text: "Input seperti yang ditaip. Aksara kawalan berwarna merah.", facts: s => [['input', c(M.SAN_IN[M.sanAt(at(s, 'san')).k])]] },
  sanitizer: { text: "Fungsi pengesahan: ia membuang aksara yang berpotensi berniat jahat sebelum input digunakan.", facts: () => [['removes', [...M.CONTROL, ...M.TAGS].map(c).join(' ')]] },
  sanout: { text: "Apa yang sebenarnya digunakan aplikasi.", facts: s => { const k = M.sanAt(at(s, 'san')).k; return [['output', c(M.SAN_OUT[k])]]; } },
  acclog: { text: "Log akses kongsi fail: perakaunan. Baris merah berada di luar corak biasa.", facts: () => M.ACCESS.map(r => [r[0], `${r[1]} ${r[2]} ${r[3]}`]) },
  share: { text: "Kongsi fail (hipotesis).", facts: () => [['files', M.SHARE.length]] },
  honeyfile: { text: "Honeypot: ia kelihatan bernilai, tetapi datanya palsu, jadi tiada sesiapa mempunyai sebab untuk membukanya.", facts: s => [['alert', M.honeyAt(at(s, 'honey')).alarm > 0.5 ? `dibuka oleh ${M.ACCESS[M.ALERT_AT][1]}` : "belum ada"]] },
  hfile: { text: "Fail yang disemak.", facts: () => [['before', esc(M.HFILE.before)], ['after', esc(M.HFILE.after)]] },
  hasher5: { text: "SHA-256: boleh diulang, jadi fail yang tidak berubah sentiasa memberi hadam yang direkodkan.", facts: () => [['digest', "256 bit, 64 digit perenambelasan"]] },
  digests: { text: "Hadam yang direkodkan dan yang baharu. Digit merah berbeza.", facts: () => [['recorded', c(M.H_BEFORE.slice(0, 16) + '…')], ['now', c(M.H_AFTER.slice(0, 16) + '…')], ["digit yang sama", `${M.H_SAME} daripada 64`]] },
  weblog: { text: "Log akses pelayan web (hipotesis). Baris dengan penunjuk serangan bertukar merah.", facts: () => flagged.map(([n, t]) => [`line ${n}`, t]) },
  scanner: { text: "Semakan: setiap baris diuji untuk penunjuk setiap serangan.", facts: () => M.INDICATORS.map(([nm, , w]) => [nm, esc(w)]) },
};

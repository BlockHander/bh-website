// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const r0 = Math.round;
const H = `${M.HIGH[0]}–${M.HIGH[1]}%`;
const S = M.STORE, L = M.LOCK;
const sup = n => [...String(n)].map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
const sci = x => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(1)} × 10${sup(e)}`; };
const span = M.span;
const pwRows = M.PWS.map(p => [`<code>${p}</code>`, p.length, `${M.poolOf(p)}${sup(p.length)} ≈ ${sci(M.combos(p))}`, span(M.worst(p))]);
const procRows = M.PROCS.map(([n, c, r]) => [n, `${c}%`, `${r.toFixed(1)} GB`]);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Mengurus sambungan saya", sub: "satu peranti: membaikinya, menyambungkannya, melindunginya",
    body: `
      <p class="lede">Anda membuka komputer riba untuk menyiapkan projek dan menstrim sebuah rancangan. Aplikasi perlahan dan video asyik tersangkut-sangkut. Dari mana anda mahu mula?</p>
      <p>Bukan dengan meneka. Rajah ini memeriksa bacaan komputer riba itu satu demi satu: CPU ${M.G0.cpu}%, RAM ${M.G0.ram}%, storan kosong ${M.G0.free}%, Wi-Fi ${M.G0.bars} daripada 4 bar (andaian). Hanya RAM yang di luar julat. Menutup aplikasi yang tidak diperlukan menurunkannya kepada ${M.G0.ramFixed}%, dan video pun dimainkan.</p>
      <p>Itulah rangka bab ini: cari punca utama dengan alat diagnostik, baiki dengan penyelesaian paling mudah yang berkesan, dan sahkan pembaikan itu.</p>
      <p>Ini ialah Unit 1 AP Rangkaian, <b>Mengurus Sambungan Saya</b>, yang pertama daripada empat. Setiap unit meluaskan skala: satu peranti di sini, kemudian rangkaian pejabat kecil atau rumah yang dikongsi beberapa orang (Unit 2), rangkaian dengan banyak sambungan (Unit 3), dan sambungan global antara rangkaian (Unit 4). Setiap unit menyelesaikan masalah, mengkonfigurasi dan melindungi pada skalanya sendiri.</p>
      <p>Unit 1 mempunyai empat topik: menyelesaikan masalah sesebuah peranti (1.1), menyambungkannya ke rangkaian tanpa wayar dan mendapatkan prestasi terbaik daripadanya (1.2), apa yang boleh menjejaskan keselamatannya (1.3), dan mengukuhkan keselamatannya (1.4).</p>`,
    cam: { target: [ST.device - 0.9, 3.4, 0], az: -4, el: 22, dist: 50 }, lit: 'gauges0', look: {}, scene: 'device',
    fig: "Komputer riba yang perlahan, diperiksa",
  },
  {
    kicker: '1.1', title: "Proses penyelesaian masalah", sub: "kumpul, teorikan, susun, laksana, sahkan",
    body: `
      <p class="lede">Pengguna sering berdepan peranti dan rangkaian yang perlahan atau tidak mahu bersambung. Puncanya jarang jelas, kerana komputer dan rangkaiannya terdiri daripada banyak lapisan perkakasan dan perisian yang saling bergantung.</p>
      <p><b>Pembaikan pantas dahulu.</b> Banyak masalah hilang dengan pembaikan mudah yang dikenali seperti memulakan semula atau memeriksa sambungan fizikal. Cubalah ini sebelum memulakan proses penuh: ia menjimatkan masa, tenaga dan sumber.</p>
      <p><b>1. Kumpul maklumat</b> untuk mengenal pasti isu: apa yang dilaporkan pengguna, apa yang berhenti berfungsi, dan keadaan ketika ia berlaku.</p>
      <p><b>2. Bentuk teori punca yang berkemungkinan</b> dengan alat dan teknik diagnostik. Mengecilkan punca mengecilkan pilihan penyelesaian. Banyak peranti mempunyai alat penyelesaian masalah terbina dalam yang memeriksa tetapan.</p>
      <p><b>3. Susun penyelesaian yang mungkin mengikut keutamaan</b> berdasarkan masa, kesukaran dan kos, dan cuba yang mudah dan tidak mengganggu dahulu:</p>
      ${tbl(['solution', 'time', 'difficulty', 'expense'], M.RANKED)}
      <p><b>4. Laksanakan</b> penyelesaian yang dipilih, kemudian <b>5. sahkan</b> bahawa peranti atau sistem itu berfungsi seperti biasa.</p>
      <p>Jika tidak, mungkin terdapat <b>lebih daripada satu isu</b>, atau punca utama tersilap dikenal pasti. Teruskan: laksanakan penyelesaian seterusnya, <b>dokumenkan</b> setiap langkah, sahkan lagi. Dalam rajah ini, mendekati titik akses tidak mencukupi; kemas kini besar konsol turut menghabiskan lebar jalur.</p>`,
    cam: { target: [ST.process, 4.0, 0], az: -4, el: 24, dist: 42 }, lit: 'case', look: {}, scene: 'process',
    fig: "Menyelesaikan satu kes",
  },
  {
    kicker: '1.1', title: "AI sebagai alat penyelesaian masalah", sub: "membantu, dan sentiasa disemak",
    body: `
      <p class="lede">Alat AI boleh mempercepat penyelesaian masalah, tetapi ia berfungsi <b>bersama</b> kaedah diagnostik tradisional dan pertimbangan manusia, bukan menggantikannya.</p>
      <p>Alat AI boleh digunakan untuk:</p>
      <ul>
      <li><b>mencadangkan punca yang mungkin</b> daripada mesej ralat dan corak dalam laporan pengguna;</li>
      <li><b>mengenal pasti penyelesaian yang sesuai</b> dengan menganalisis data diagnostik, mesej ralat dan tingkah laku sistem;</li>
      <li><b>membantu melaksanakan penyelesaian</b> bagi isu biasa, dengan cadangan dan cara mengesahkannya berdasarkan data diagnostik.</li>
      </ul>
      <p>Dalam rajah (andaian), sebuah penyunting foto membeku, dan bacaan menunjukkan pemacu mempunyai ${r0(M.FREE_PCT)}% ruang kosong (${S.free} GB daripada ${S.size} GB). Alat AI membaca mesej ralat dan bacaan itu lalu mencadangkan storan rendah sebagai punca, dengan penyelesaian: padam fail sementara dan pindahkan foto ke storan awan.</p>
      <p>Cadangan bukanlah penyelesaian sehingga ia <b>disahkan secara manual</b>. Selepas membebaskan ${S.temp} GB fail sementara dan memindahkan ${S.moved} GB foto, pemacu mempunyai ${S.after} GB kosong, iaitu ${r0(M.AFTER_PCT)}%, dan orang itu mengesahkan bahawa penyunting membuka fail seperti biasa.</p>`,
    cam: { target: [ST.ai, 3.4, 0.6], az: -4, el: 14, dist: 46 }, lit: 'aitool', look: {}, scene: 'ai',
    fig: "Cadangan AI, disahkan",
  },
  {
    kicker: '1.1', title: "CPU dan RAM", sub: "membaca pengurus tugas",
    body: `
      <p class="lede">Isu biasa pada peranti titik akhir: sambungan rangkaian perlahan atau tiada, fail lambat dibuka, dan aplikasi yang lambat bertindak balas, membeku atau ranap.</p>
      <p>Penyelesaian biasa selalunya membaikinya: <b>mulakan semula peranti</b>, <b>tutup aplikasi yang tidak perlu</b>, atau <b>putuskan dan sambung semula ke rangkaian</b>. Jika tidak berjaya, kumpul maklumat diagnostik.</p>
      <p>Penggunaan <b>CPU</b> (unit pemprosesan pusat, pemproses) atau <b>RAM</b> (memori capaian rawak, memori jangka pendek) yang tinggi boleh menjadikan aplikasi perlahan atau tidak bertindak balas. <b>Pengurus tugas</b> menunjukkan berapa banyak digunakan oleh setiap proses:</p>
      <ul>
      <li>Penggunaan CPU berpanjangan melebihi ${H}: pemproses terlebih beban.</li>
      <li>Penggunaan RAM berpanjangan melebihi ${H}: hanya sedikit memori jangka pendek yang tinggal untuk memastikan aplikasi berjalan lancar.</li>
      </ul>
      <p>Dalam rajah (sebuah komputer riba andaian dengan ${M.RAM_GB} GB RAM), sebuah penyunting video telah berhenti bertindak balas:</p>
      ${tbl(['process', 'CPU', 'RAM'], procRows)}
      <p>Secara keseluruhan: CPU ${M.CPU_ALL}%, RAM ${M.RAM_ALL} GB daripada ${M.RAM_GB} GB, iaitu ${M.RAM_ALL_PCT}%. Penyelesaian bagi CPU tinggi ialah <b>menamatkan tugas yang menggunakan banyak sumber atau tidak bertindak balas</b>. Menamatkan penyunting itu meninggalkan CPU ${M.CPU_END}% dan RAM ${M.RAM_END} GB, iaitu ${r0(M.RAM_END_PCT)}%.</p>
      <p>Penyelesaian bagi penggunaan RAM tinggi termasuk memadam fail sementara, dan <b>memasang lebih banyak RAM</b> jika masalah berterusan.</p>`,
    cam: { target: [ST.taskmgr - 0.6, 3.8, 0], az: -4, el: 14, dist: 34 }, lit: 'cpu', look: {}, scene: 'taskmgr',
    fig: "Pengurus tugas",
  },
  {
    kicker: '1.1', title: "Storan, isyarat dan haba", sub: "tiga lagi punca, dan penyelesaiannya",
    body: `
      <p class="lede">Bukan semua kelembapan berpunca daripada pemproses. Tiga lagi bacaan untuk diperiksa, masing-masing dengan penyelesaiannya sendiri.</p>
      <p><b>Storan.</b> Storan kosong yang terlalu sedikit memperlahankan akses fail dan menjejaskan aplikasi. Storan sistem di bawah <b>${M.LOW_STORE}%</b> kosong bermakna peranti mungkin tidak mempunyai ruang yang cukup untuk berfungsi dengan andal. Penyelesaian: padam fail dan aplikasi sementara serta yang tidak digunakan; pindahkan fail ke storan luaran atau storan awan; pasang storan tambahan jika masalah berterusan.</p>
      <p><b>Isyarat tanpa wayar.</b> Isyarat yang lemah, atau sambungan ke titik akses yang terputus, menyebabkan aplikasi gagal memuatkan kandungan atau menyegerakkan data. <b>Ikon rangkaian</b> pada bar pemberitahuan menunjukkan kekuatan isyarat dan status sambungan. Penyelesaian: sahkan nama rangkaian dan kata laluan; dekatkan diri dengan titik akses tanpa wayar. Dalam rajah, bar berkurang apabila komputer riba bergerak menjauh (jarak adalah andaian).</p>
      <p><b>Haba.</b> Peranti yang terlalu panas boleh menjadi perlahan, mati tiba-tiba atau kehilangan sambungan untuk melindungi dirinya. Punca: pengudaraan yang lemah, pemproses terlebih beban untuk masa yang lama, tempat yang panas atau terkena matahari. Banyak peranti memberi amaran tentang suhu atau mengurangkan prestasi untuk menyejuk. Penyelesaian: periksa pengudaraan yang betul, tamatkan tugas yang menggunakan banyak sumber, alihkan peranti ke tempat yang lebih sejuk atau jauh daripada cahaya matahari langsung.</p>
      <p>Selepas sebarang pembaikan, <b>sahkan</b>: aplikasi bertindak balas seperti biasa, dan internet serta sumber rangkaian boleh dicapai.</p>`,
    cam: { target: [ST.meters + 0.2, 3.8, 0.6], az: -4, el: 22, dist: 46 }, lit: 'signal', look: {}, scene: 'meters',
    fig: "Storan, isyarat, haba",
  },
  {
    kicker: '1.2', title: "Menyertai rangkaian tanpa wayar", sub: "penyesuai, SSID, kata laluan, semakan",
    body: `
      <p class="lede">Empat langkah membawa sesebuah peranti ke dalam rangkaian tanpa wayar, dan yang terakhir ialah semakan.</p>
      <p><b>1. Dayakan tanpa wayar.</b> Hidupkan Wi-Fi, atau pastikan penyesuai tanpa wayar aktif.</p>
      <p><b>2. Cari rangkaian.</b> Anda memerlukan namanya, iaitu <b>pengecam set perkhidmatan (SSID)</b>, dan kata laluannya jika ada. Rangkaian yang tersedia disenaraikan dalam tetapan rangkaian peranti, selalunya dibuka dari kawasan pemberitahuan atau menu tetapan. Sambung hanya ke rangkaian yang <b>dipercayai</b>: rangkaian yang tidak dikenali atau tidak dilindungi mungkin membolehkan orang lain mencapai data atau peranti anda.</p>
      <p><b>3. Sambung.</b> Pilih SSID daripada senarai. Jika rangkaian itu dilindungi, peranti meminta kata laluannya. Kata laluan <b>peka huruf besar-kecil</b>: dalam rajah “${M.WRONG}” ditolak dan “${M.PASS}” diterima.</p>
      <p><b>4. Sahkan.</b> Periksa ikon rangkaian untuk ralat, dan pastikan anda boleh mencapai internet dan sumber rangkaian.</p>`,
    cam: { target: [ST.join + 0.2, 3.8, 0], az: -4, el: 20, dist: 36 }, lit: 'ssids', look: {}, scene: 'join',
    fig: "Menyertai HomeNet",
  },
  {
    kicker: '1.2', title: "Kelajuan untuk tugas", sub: "lebar jalur, kekuatan isyarat, prestasi peranti",
    body: `
      <p class="lede">Bekerja, menstrim dan bermain permainan menuntut perkara yang berbeza daripada peranti dan rangkaian. Pengguna boleh mengambil langkah untuk memperbaik ketiga-tiga perkara yang menghadkan mereka.</p>
      <p><b>Lebar jalur</b> ialah jumlah data yang boleh bergerak melalui rangkaian pada satu masa tertentu; ia menentukan kelajuan sesuatu sambungan. Pengguna boleh membebaskan lebar jalur dengan <b>memutuskan sambungan peranti lain</b> dan <b>menjeda kemas kini atau muat turun yang besar</b>. Dalam rajah (andaian, dan dipermudah kepada pembahagian sama rata), sambungan ${M.LINK} Mbps yang dikongsi oleh ${M.SHARE_DEV.length} peranti memberi setiap satu ${M.SHARE_ALL} Mbps; dengan kemas kini dijeda dan telefon dimatikan, komputer riba mendapat ${M.SHARE_FEW} Mbps.</p>
      <p><b>Kekuatan sambungan</b> penting untuk kebolehpercayaan: isyarat yang rendah menyebabkan lengah. Perbaikinya dengan mendekati penghala atau titik akses tanpa wayar, mengurangkan gangguan daripada objek pepejal seperti dinding, atau beralih kepada sambungan <b>Ethernet berwayar</b> apabila ada.</p>
      <p><b>Pemprosesan dan storan peranti</b> penting semasa tugas yang menggunakan banyak sumber. Perbaikinya dengan menutup aplikasi dan tab pelayar yang tidak digunakan, serta memadam fail dan aplikasi yang tidak digunakan atau sementara.</p>`,
    cam: { target: [ST.share + 1.6, 3.0, 0], az: -4, el: 34, dist: 42 }, lit: 'lanes', look: {}, scene: 'share',
    fig: "Satu sambungan, dikongsi",
  },
  {
    kicker: '1.3', title: "Kos sesuatu serangan", sub: "data, wang, reputasi, peranti itu sendiri",
    body: `
      <p class="lede">Serangan digital dan fizikal menyasarkan satu perkara: <b>akses tanpa kebenaran</b> kepada akaun, data atau peranti.</p>
      <p>Akses tanpa kebenaran boleh mendedahkan maklumat sensitif atau peribadi: rekod kewangan, data kesihatan dan <b>maklumat pengenalan peribadi (PII)</b>. Data yang terdedah boleh dibocorkan atau dijual.</p>
      <p>Maklumat daripada akaun yang diceroboh atau bukti kelayakan yang terdedah boleh digunakan untuk melakukan <b>penipuan</b>, membuat pembelian atau memohon pinjaman. Mangsa mungkin mengalami kerosakan skor kredit, hutang yang tidak mereka ambil, atau penyalahgunaan identiti jangka panjang.</p>
      <p>Bagi <b>perniagaan kecil atau organisasi</b>, akses tanpa kebenaran boleh merosakkan reputasinya dan mengganggu operasi. Maklumat pelanggan yang bocor, mesej tidak profesional yang dihantar dari akaunnya, atau gangguan perkhidmatan membawa kepada hilang kepercayaan, publisiti buruk dan kehilangan pelanggan.</p>
      <p><b>Perisian hasad</b> boleh menyebabkan peranti berkelakuan tidak normal, menjadi perlahan, ranap atau tidak dapat digunakan. Ia boleh membolehkan penyerang mencapai fail, memantau aktiviti atau mengawal peranti dari jauh. Peranti yang dijangkiti juga boleh menyebarkan perisian hasad ke sistem lain, seperti dalam rajah.</p>`,
    cam: { target: [ST.attack, 3.2, 0.8], az: -4, el: 30, dist: 44 }, lit: 'stolen', look: {}, scene: 'attack',
    fig: "Data keluar, perisian hasad masuk",
  },
  {
    kicker: '1.3', title: "Kawalan keselamatan", sub: "satu kawalan untuk setiap kelemahan",
    body: `
      <p class="lede"><b>Kawalan keselamatan</b> diwujudkan untuk mengurangkan kelemahan. Memilih satu kawalan bermakna mengetahui kelemahan khusus peranti dan apa yang boleh berlaku akibatnya.</p>
      ${tbl(['vulnerability', 'controls'], [
        ["pengesahan lemah", "kata laluan kukuh yang lebih sukar diteka; <b>pengesahan berbilang faktor (MFA)</b>, yang menambah lapisan di luar kata laluan; <b>biometrik</b>, seperti imbasan cap jari dan pengecaman muka, yang menggunakan ciri fizikal yang unik"],
        ['phishing', "penapisan e-mel untuk menyekat mesej berniat jahat; melatih pengguna mengesan dan melaporkan pancingan data"],
        ["mengintai dari belakang bahu", "skrin privasi yang menjadikan paparan hanya kelihatan dari hadapan; skrin diletakkan jauh dari kawasan yang sibuk"],
        ['malware', "perisian antivirus dan antiperisian hasad, dipasang dan dikemas kini dengan kerap; sistem pengendalian dan aplikasi sentiasa dikemas kini untuk menampal kelemahan yang diketahui"],
      ])}
      <p><b>Pancingan data</b> ialah apabila musuh menghantar komunikasi mengelirukan, seperti e-mel palsu, laman web palsu atau mesej mendesak, untuk memperdaya pengguna agar mendedahkan bukti kelayakan atau memuat turun perisian hasad.</p>
      <p><b>Mengintai dari belakang bahu</b> ialah apabila seseorang tanpa kebenaran menonton atau merakam skrin atau papan kekunci pengguna untuk mengumpul maklumat.</p>
      <p>Dalam rajah, tanpa kawalan setiap ancaman sampai ke komputer riba. Dengan satu kawalan disediakan untuk setiap satu, setiap ancaman dihentikan.</p>`,
    cam: { target: [ST.controls - 2.0, 3.2, 0], az: -4, el: 34, dist: 46 }, lit: 'walls', look: {}, scene: 'controls',
    fig: "Empat ancaman, empat kawalan",
  },
  {
    kicker: '1.4', title: "Kata laluan yang kukuh", sub: "kerumitan dan panjang",
    body: `
      <p class="lede">Kata laluan yang <b>kompleks</b> menggunakan sekurang-kurangnya satu aksara daripada setiap empat set aksara yang sering diperlukan: huruf besar (A–Z, ${M.SETS.upper.length}), huruf kecil (a–z, ${M.SETS.lower.length}), digit (0–9, ${M.SETS.digit.length}) dan aksara khas (<code>${M.SETS.special.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code>, ${M.SETS.special.length}).</p>
      <p>Kata laluan dengan aksara daripada setiap set jauh lebih sukar diteka berbanding yang daripada satu atau dua set sahaja. <b>Panjang minimum</b> bermakna setiap kata laluan mempunyai sekurang-kurangnya bilangan aksara tertentu. Semakin panjang dan kompleks sesuatu kata laluan, semakin lama alat automatik mengambil masa untuk menemuinya.</p>
      <p>Rajah ini mengiranya. Kata laluan berpanjang <i>n</i> yang dipilih daripada <i>s</i> aksara yang mungkin mempunyai <i>s</i><sup><i>n</i></sup> gabungan. Terhadap alat andaian yang mencuba ${sci(M.RATE)} tekaan sesaat, kes terburuknya:</p>
      ${tbl(['password', 'length', 'combinations', "kes terburuk"], pwRows)}
      <p>Satu lagi peraturan: kata laluan yang kukuh tidak mengandungi <b>perkataan biasa atau mudah diteka</b> atau maklumat peribadi seperti tarikh lahir, nama haiwan peliharaan atau nama pengguna. “sunshine” ialah perkataan biasa, jadi alat yang meneka daripada senarai perkataan menemuinya serta-merta, lama sebelum ${span(M.worst('sunshine'))} yang dibenarkan oleh huruf-hurufnya.</p>`,
    cam: { target: [ST.pw - 2.0, 3.0, 0], az: -2, el: 8, dist: 36 }, lit: 'pwbars', look: {}, scene: 'pw',
    fig: "Gabungan, mengikut kata laluan",
  },
  {
    kicker: '1.4', title: "Kunci dan frasa laluan", sub: "memperlahankan penekanya",
    body: `
      <p class="lede"><b>Tempoh kunci</b> selepas bilangan percubaan log masuk tidak sah tertentu menghalang musuh daripada meneka kata laluan secara berterusan.</p>
      <p>Banyak organisasi mengunci akaun selepas ${M.LOCK_RANGE[0]}–${M.LOCK_RANGE[1]} percubaan tidak sah. Tempoh kunci berbeza-beza. Dalam rajah (andaian), akaun dikunci selepas ${L.after} kali salah selama ${L.minutes} minit, jadi penekanya mendapat paling banyak ${L.after} × ${24 * 60 / L.minutes} = ${M.PER_DAY} tekaan sehari. Mencuba kesemua ${M.PIN.toLocaleString('en-US')} PIN empat digit akan mengambil masa sehingga ${(M.PIN / M.PER_DAY).toFixed(1)} hari, bukannya beberapa saat.</p>
      <p>Alat dalam rajah mencuba kata laluan biasa dan nama pengguna itu sendiri dahulu, sebab itulah kata laluan tidak boleh mengandunginya.</p>
      <p><b>Frasa laluan</b> ialah urutan perkataan, atau ayat, yang mudah diingat oleh pengguna tetapi sukar diteka oleh musuh, seperti “${M.PWS[M.PWS.length - 1]}”. Frasa laluan biasanya lebih panjang daripada kata laluan, yang meningkatkan jumlah gabungan yang mungkin dan menjadikannya lebih tahan terhadap serangan automatik (baris terakhir jadual halaman sebelumnya).</p>`,
    cam: { target: [ST.lock, 3.8, 0], az: -4, el: 18, dist: 38 }, lit: 'padlock', look: {}, scene: 'lock',
    fig: "Dikunci selepas lima kali salah",
  },
  {
    kicker: '1.4', title: "Tabiat selamat pada setiap akaun", sub: "pancingan data, rangkaian, kemas kini, penggunaan semula, lalai, tetapan",
    body: `
      <p class="lede">Tabiat pada peringkat peranti dan akaun yang mencegah pancingan data, kompromi bukti kelayakan dan kehilangan data.</p>
      <p><b>Pancingan data.</b> Sahkan sumber mesej dan berhati-hati dengan e-mel atau mesej, terutamanya yang meminta maklumat sensitif: periksa alamat e-mel penghantar, <b>letakkan kursor pada pautan</b> untuk melihat ke mana ia menuju sebelum mengklik, dan hubungi organisasi terus melalui laman web atau nombor telefon rasmi mereka.</p>
      <p><b>Rangkaian yang tidak dipercayai.</b> Gunakan sambungan selamat untuk data sensitif: sambung melalui rangkaian selamat seperti <b>rangkaian persendirian maya (VPN)</b>, elakkan rangkaian awam yang tidak dikenali, dan pastikan laman web menggunakan <b>HTTPS</b>, yang menyulitkan trafik.</p>
      <p><b>Kemas kini.</b> Pastikan perisian (aplikasi dan sistem pengendalian) dan <b>perisian tegar</b> (perisian terbenam yang mengawal komponen perkakasan) sentiasa terkini, dan dayakan kemas kini automatik, supaya kelemahan yang diketahui ditampal.</p>
      <p><b>Penggunaan semula.</b> Gunakan kata laluan yang kukuh dan <b>unik untuk setiap akaun</b>, supaya satu set bukti kelayakan yang diceroboh tidak membuka apa-apa yang lain. Dalam rajah, laman permainan itu dicerobohi: dengan kata laluan yang sama di mana-mana, kata laluannya yang bocor turut membuka e-mel dan bank.</p>
      <p><b>Lalai.</b> Tukar nama pengguna dan kata laluan lalai semasa persediaan, terutamanya pada penghala dan kamera. Peranti Internet Benda (IoT), seperti pembesar suara pintar dan termostat, selalunya dibekalkan dengan tetapan lalai yang tidak selamat.</p>
      <p><b>Tetapan.</b> Dayakan MFA; dayakan kunci skrin dengan PIN, kata laluan atau biometrik yang kukuh; matikan sambungan automatik ke rangkaian tanpa wayar terbuka atau awam; matikan kebenaran aplikasi apabila tidak digunakan.</p>`,
    cam: { target: [ST.reuse - 0.8, 3.8, 0.4], az: -4, el: 18, dist: 38 }, lit: 'leak', look: {}, scene: 'reuse',
    fig: "Satu pencerobohan, tiga akaun",
  },
  {
    kicker: '1.4', title: "Melindungi rangkaian tanpa wayar", sub: "penyulitan, WPS, SSID, kata laluan",
    body: `
      <p class="lede">Rangkaian tanpa wayar memang mudah, tetapi sesiapa dalam julatnya boleh cuba menyertainya atau merakam apa yang dibawanya: akses tanpa kebenaran dan pemintasan data.</p>
      <p><b>Menyulitkan</b> data sebelum dihantar menjadikan data yang dirakam jauh lebih sukar dibaca oleh musuh. Konfigurasikan penghala atau titik akses tanpa wayar kepada <b>tahap penyulitan tertinggi yang tersedia</b>:</p>
      ${tbl(["mod keselamatan", "gunakan?"], M.MODES.map(([m, ok], i) => [m, ok ? (M.MODE_NOTE[i] === 'recommended' ? "<b>disyorkan</b>" : "keperluan minimum") : "tidak: tidak selamat"]))}
      <p><b>Wi-Fi Protected Setup (WPS)</b> hendaklah dinyahdayakan.</p>
      <p><b>SSID yang unik</b> dan pengesahan yang kukuh menghalang pengguna tanpa kebenaran masuk dengan menceroboh kata laluan, dan rangkaian yang dilindungi kata laluan hendaklah mempunyai kata laluan yang <b>panjang, kompleks dan unik</b>.</p>
      <p>Dalam rajah, seorang pencuri dengar merakam salinan trafik yang sama di bawah setiap mod secara bergilir. Tanpa penyulitan, atau dengan WEP atau WPA, log masuk di dalamnya boleh dibaca; dengan WPA2 atau WPA3 salinan itu hanyalah bunyi bising.</p>`,
    cam: { target: [ST.wpa - 0.8, 4.0, 0.4], az: -4, el: 22, dist: 44 }, lit: 'wpaset', look: {}, scene: 'wpa',
    fig: "Disulitkan, atau tidak",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  laptop0: { text: "Peranti yang bermasalah: aplikasi lambat bertindak balas dan video yang asyik tersangkut-sangkut.", facts: s => [['now', M.deviceAt(at(s, 'device')).spin ? 'buffering' : "dimainkan dengan lancar"]] },
  ap0: { text: "Titik akses tanpa wayar yang digunakan oleh komputer riba untuk bersambung. Isyaratnya baik di sini: 3 daripada 4 bar.", facts: () => [['Wi-Fi', `${M.G0.bars} daripada 4 bar`]] },
  gauges0: { text: `Bacaan diagnostik, diperiksa satu demi satu. CPU dan RAM tinggi apabila berpanjangan melebihi ${H}; storan rendah di bawah ${M.LOW_STORE}% kosong.`, facts: s => { const f = M.deviceAt(at(s, 'device')).fix; return [['CPU', `${M.G0.cpu}%`], ['RAM', `${r0(M.G0.ram + (M.G0.ramFixed - M.G0.ram) * f)}%`], ["storan kosong", `${M.G0.free}%`]]; } },
  steps: { text: "Pembaikan pantas dahulu; kemudian kumpul maklumat, bentuk teori punca yang berkemungkinan, susun penyelesaian, laksanakan satu, sahkan.", facts: () => [['steps', M.STEPS.length - 1], ["sebelumnya", "pembaikan pantas"]] },
  case: { text: "Satu kes diselesaikan melalui proses ini: video yang asyik tersangkut-sangkut. Ia mempunyai dua punca.", facts: s => { const p = M.processAt(at(s, 'process')); return [['step', M.STEPS[p.at]], ["nota terakhir", M.NOTES[Math.max(0, p.notes - 1)]]]; } },
  notes: { text: "Dokumentasi: setiap langkah yang diambil dan hasilnya, supaya penyelesaian seterusnya bermula daripada apa yang diketahui.", facts: s => [['notes', `${Math.min(M.processAt(at(s, 'process')).notes, M.NOTES.length)} of ${M.NOTES.length}`]] },
  loopback: { text: "Jika pengesahan gagal: mungkin terdapat lebih daripada satu isu, atau puncanya tersilap dikenal pasti. Laksanakan penyelesaian seterusnya dan sahkan semula.", facts: () => [["punca kedua", "kemas kini besar pada peranti lain"]] },
  log: { text: "Data diagnostik: mesej ralat dan bacaan, input yang digunakan oleh alat AI.", facts: () => [["storan kosong", `${r0(M.FREE_PCT)}%`]] },
  aitool: { text: "Alat AI mencadangkan punca yang berkemungkinan dan penyelesaian daripada data diagnostik. Ia membantu; ia tidak memutuskan.", facts: () => [["punca yang dicadangkan", "storan rendah"]] },
  human: { text: "Pertimbangan manusia: pembaikan yang dicadangkan dilaksanakan dan disemak secara manual sebelum kes ditutup.", facts: () => [["storan kosong selepas itu", `${r0(M.AFTER_PCT)}%`], ['verified', "oleh seseorang"]] },
  procs: { text: "Pengurus tugas menyenaraikan setiap proses yang berjalan serta CPU dan RAM yang digunakannya. Pilih satu dan tamatkan tugas itu.", facts: s => { const t = M.taskAt(at(s, 'taskmgr')); return [['VideoEdit', t.on > 0.02 ? "tidak bertindak balas" : 'ended']]; } },
  cpu: { text: `Penggunaan CPU: berpanjangan melebihi ${H}, pemproses terlebih beban. Penyelesaian: tamatkan tugas yang menggunakan banyak sumber atau tidak bertindak balas.`, facts: s => [['CPU', `${r0(M.taskAt(at(s, 'taskmgr')).cpu)}%`]] },
  ram: { text: `Penggunaan RAM: berpanjangan melebihi ${H}, hanya sedikit memori jangka pendek yang tinggal. Penyelesaian: padam fail sementara; tambah RAM jika berterusan.`, facts: s => [['RAM', `${r0(M.taskAt(at(s, 'taskmgr')).ram)}% daripada ${M.RAM_GB} GB`]] },
  storage: { text: `Storan kosong di bawah ${M.LOW_STORE}%: akses fail perlahan, aplikasi terjejas. Penyelesaian: padam fail sementara dan yang tidak digunakan, pindahkan fail ke storan luaran atau storan awan, tambah storan.`, facts: s => [['free', `${r0(M.metersAt(at(s, 'meters')).free)}%`]] },
  signal: { text: "Kekuatan isyarat berkurang dengan jarak dan dengan dinding yang menghalang. Penyelesaian: dekatkan diri dengan titik akses, atau sahkan nama rangkaian dan kata laluan.", facts: s => { const m = M.metersAt(at(s, 'meters')); return [['distance', `${m.d.toFixed(1)} m (andaian)`], ['bars', `${m.bars} daripada 4`]]; } },
  heat: { text: "Terlalu panas: peranti menjadi perlahan atau mati untuk melindungi dirinya. Penyelesaian: pengudaraan, tamatkan tugas yang menggunakan banyak sumber, tempat yang lebih sejuk.", facts: s => [['vent', M.metersAt(at(s, 'meters')).vent > 0.5 ? 'clear' : 'blocked']] },
  ap: { text: "Titik akses menyiarkan SSID-nya, nama rangkaian, supaya peranti dapat menemuinya.", facts: () => [['SSID', M.SSIDS[0][0]], ['protected', 'yes']] },
  ssids: { text: "Rangkaian yang tersedia, dalam tetapan rangkaian. Pilih yang dipercayai; elakkan rangkaian yang tidak dikenali atau terbuka.", facts: () => M.SSIDS.map(([n, sec]) => [n, sec ? 'secured' : 'open']) },
  joiner: { text: "Komputer riba: penyesuai tanpa wayar dihidupkan, SSID dipilih, kata laluan dimasukkan dengan tepat (peka huruf besar-kecil), sambungan disahkan.", facts: s => { const j = M.joinAt(at(s, 'join')); return [['status', j.verify > 0.5 ? "bersambung, disahkan" : j.wrong > 0.5 ? "kata laluan salah" : j.on > 0.5 ? "Wi-Fi hidup" : "Wi-Fi mati"]]; } },
  router1: { text: `Penghala rumah dan sambungan ${M.LINK} Mbps-nya (andaian): lebar jalur yang dikongsi oleh setiap peranti.`, facts: () => [['connection', `${M.LINK} Mbps`]] },
  lanes: { text: "Setiap peranti aktif mengambil sebahagian lebar jalur. Peranti yang lebih sedikit dan tiada muat turun besar meninggalkan lebih banyak untuk tugas yang penting.", facts: s => { const n = M.shareAt(at(s, 'share')).n; return [["peranti aktif", r0(n)], ["bahagian komputer riba", `${r0(M.LINK / n)} Mbps`]]; } },
  hogs: { text: "Permintaan lain: konsol yang memuat turun kemas kini besar dan telefon yang tidak memerlukan rangkaian sekarang.", facts: () => [['fix', "jeda kemas kini, putuskan sambungan telefon"]] },
  victim: { text: "Peranti dan data padanya: akaun, fail dan maklumat peribadi.", facts: () => M.DATA.map((d, i) => [`${i + 1}`, d]) },
  stolen: { text: "Salinan data yang terdedah, dibocorkan atau dijual, kemudian digunakan untuk penipuan, pembelian atau pinjaman atas nama mangsa.", facts: () => [['harm', "kerosakan kredit, hutang, penyalahgunaan identiti"]] },
  attacker: { text: "Musuh dengan akses tanpa kebenaran, diperoleh secara digital atau fizikal.", facts: () => [['goal', "akaun, data, peranti"]] },
  malware: { text: "Perisian hasad: kelakuan tidak normal, kelembapan, ranap; akses kepada fail, pemantauan, kawalan jauh; menyebar ke sistem lain.", facts: s => [['spread', M.attackAt(at(s, 'attack')).spread > 0.99 ? "dua lagi peranti" : "belum"]] },
  threats: { text: "Empat ancaman biasa kepada satu peranti.", facts: () => M.THREATS.map(([a], i) => [`${i + 1}`, a]) },
  walls: { text: "Satu kawalan keselamatan untuk setiap kelemahan: dipilih dengan mengetahui apakah kelemahan itu dan apa yang boleh berlaku akibatnya.", facts: () => M.THREATS.map(([a, c]) => [a, c]) },
  protected: { text: "Peranti yang dilindungi oleh kawalan itu.", facts: s => [['controls', M.controlsAt(at(s, 'controls')).walls > 0.5 ? "di tempatnya" : 'none']] },
  charsets: { text: "Empat set aksara: kata laluan yang kompleks mempunyai sekurang-kurangnya satu daripada setiap set.", facts: () => Object.keys(M.SETS).map(k => [M.SET_NAMES[k], M.SETS[k].length]) },
  pwbars: { text: "Gabungan: bilangan aksara yang mungkin, dipangkatkan dengan panjang. Kuasa sepuluh: setiap langkah grid ke kanan ialah 10¹⁰ kali ganda.", facts: s => { const p = M.PWS[M.pwAt(at(s, 'pw')).k]; return [['password', p], ['combinations', sci(M.combos(p))], ["kes terburuk", span(M.worst(p))]]; } },
  guesses: { text: "Alat automatik yang meneka: kata laluan biasa dan butiran peribadi dahulu.", facts: s => [["tekaan yang tepat", M.lockAt(at(s, 'lock')).hits]] },
  login: { text: `Log masuk mengira percubaan tidak sah dan mengunci selepas ${L.after}.`, facts: s => [["percubaan tidak sah", `${M.lockAt(at(s, 'lock')).tried} of ${L.after}`]] },
  padlock: { text: `Kunci: tiada lagi tekaan selama ${L.minutes} minit (andaian), jadi paling banyak ${M.PER_DAY} sehari.`, facts: s => [['account', M.lockAt(at(s, 'lock')).locked ? 'locked' : "terbuka kepada percubaan"]] },
  accounts: { text: "Tiga akaun. Dengan satu kata laluan untuk semua, pencerobohan satu akaun ialah pencerobohan semuanya; dengan kata laluan unik ia terhenti pada satu.", facts: s => [['passwords', M.reuseAt(at(s, 'reuse')).unique ? 'unique' : "sama pada ketiga-tiganya"]] },
  leak: { text: "Kata laluan yang bocor daripada laman yang dicerobohi, dicuba oleh musuh pada akaun lain pengguna.", facts: s => [['opens', M.reuseAt(at(s, 'reuse')).unique ? "laman permainan sahaja" : "ketiga-tiga akaun"]] },
  air: { text: "Trafik tanpa wayar melalui udara: sesiapa dalam julat boleh merakam salinan.", facts: () => [['between', "titik akses dan komputer riba"]] },
  snoop: { text: "Salinan pencuri dengar: boleh dibaca apabila rangkaian terbuka atau menggunakan WEP atau WPA, bunyi bising di bawah WPA2 atau WPA3.", facts: s => { const k = M.wpaAt(at(s, 'wpa')).k; return [['mode', M.MODES[k][0]], ['readable', M.MODES[k][1] ? 'no' : 'yes']]; } },
  wpaset: { text: "Tetapan keselamatan tanpa wayar penghala: penyulitan tertinggi yang tersedia (WPA3; sekurang-kurangnya WPA2), WPS dimatikan, SSID yang unik, kata laluan yang panjang dan kompleks.", facts: s => { const k = M.wpaAt(at(s, 'wpa')).k; return [['mode', M.MODES[k][0]], ['verdict', M.MODE_NOTE[k]]]; } },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and every digest comes from model.js. Every person, password, device, address and log
// is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const n0 = v => v.toLocaleString('en-US');
const [T0a, T0b] = M.TRY0;
const D5 = M.DIG5, h5 = M.HASH_BITS;
const rule = r => `${String(r[0]).padEnd(5)} ${String(r[1]).padEnd(3)} ${String(r[2]).padEnd(3)} port ${String(r[3]).padEnd(3)} ${String(r[4]).padEnd(11)} # ${r[5]}`;
const pk = p => `${p[0]} ${p[1]} port ${p[2]} ${p[0] === 'IN' ? 'from' : 'to'} ${p[3]}`;
const ip = k => M.IP18.find(r => r.kind === k);
const [BF, SP, CS, UN] = ["tekaan dalam talian (brute force)", "semburan kata laluan (password spraying)", "credential stuffing", "log masuk luar biasa"].map(ip);
const lineNo = e => M.LOG18.indexOf(e) + 1;
const linesOf = r => M.LOG18.filter(e => e.ip === r.ip).map(lineNo);
const span = a => `${a[0]}–${a[a.length - 1]}`;
const setRows = M.SETS.map(([nm, n]) => [nm, n, M.sci(n ** M.LEN12), M.human(M.secs(n ** M.LEN12))]);
const lenRows = M.LENS12.map(L => [L, M.sci(94 ** L), M.human(M.secs(94 ** L))]);
const fwRows = M.PKTS15.map((p, i) => [pk(p), `rule ${M.FW15[i] + 1}`, M.RULES15[M.FW15[i]][0]]);

export const PAGES = [
  {
    kicker: "Bab 4", title: "Mengamankan peranti", sub: "perisian hasad, cincangan, pengesahan dan log",
    body: `
      <p class="lede">Peranti tidak perlu mengetahui kata laluan anda. Ia hanya perlu mengetahui kepada apa kata laluan anda <b>dicincang</b>.</p>
      <p>Dalam rajah (pengguna hipotesis), ${T0a.u} menaip kata laluannya. Peranti menjalankannya melalui fungsi cincangan dan membandingkan hasilnya dengan cincangan yang disimpan untuknya: ${c(M.short(T0a.h))}. Keduanya sepadan, dan peranti terbuka.</p>
      <p>Kemudian seseorang mencuba “${esc(T0b.p)}”, berbeza satu huruf. Cincangannya, ${c(M.short(T0b.h))}, langsung tidak serupa dengan cincangannya, jadi log masuk gagal.</p>
      <p>Bab ini ialah Unit 4 AP Keselamatan Siber, <b>Mengamankan Peranti</b> (kira-kira 23 waktu kelas): jenis peranti dan perisian hasad yang menyerangnya (4.1), bagaimana peranti mengesahkan pengguna dan bagaimana penyerang menyerang kata laluan (4.2), bagaimana peranti dilindungi (4.3), dan bagaimana serangan terhadapnya dikesan dalam log (4.4).</p>
      <p>Peperiksaan ini dibahagikan mengikut kemahiran, bukan unit: Analisis Risiko, Kurangkan Risiko dan Kesan Serangan, 25–40% setiap satu. Soalan respons bebasnya, Analisis Keselamatan Peranti, merujuk dasar, log dan peraturan tembok api unit ini.</p>`,
    cam: { target: [ST.login + 0.6, 1.4, 0], az: -6, el: 18, dist: 40 }, lit: 'hasher0', look: {}, scene: 'login',
    fig: "Log masuk disemak melalui cincangannya",
  },
  {
    kicker: '4.1', title: "Peranti pengkomputeran", sub: "pelayan, peribadi, pegang tangan, terbenam",
    body: `
      <p class="lede">Peranti menyimpan, memproses dan menghantar data digital dunia. CED mengelaskannya kepada empat jenis.</p>
      <p><b>Komputer pelayan</b> menyediakan satu atau lebih perkhidmatan kepada komputer lain (DNS, DHCP, FTP). Mana-mana komputer boleh menjadi pelayan; dalam perusahaan, pelayan lazimnya mempunyai kuasa pemprosesan dan storan lebih besar daripada komputer peribadi.</p>
      <p><b>Komputer peribadi</b> direka untuk kerja atau rekreasi seseorang: pemprosesan perkataan, reka bentuk grafik, melayari web, media. Ia termasuk komputer desktop, komputer riba dan buku nota.</p>
      <p><b>Komputer pegang tangan</b> (komputer mudah alih, perkakas maklumat) lebih kecil dan berjalan dengan kuasa bateri: tablet, telefon pintar, dan peranti boleh pakai seperti jam tangan pintar.</p>
      <p><b>Komputer terbenam</b> ialah sebahagian daripada mesin, dengan set arahan khusus untuk komponen khasnya. Ia cenderung lebih perlahan dan lebih murah, dengan storan minimum. Peranti harian dengan komputer terbenam sering dipanggil peranti <b>Internet of Things (IoT)</b>: dalam kereta, kereta api dan kapal terbang; dalam infrastruktur kritikal (pemutus litar di pencawang, pam di loji rawatan air); dalam peralatan perubatan (pam IV, pengimbas MRI, perentak jantung, pam insulin); dan dalam mesin basuh, pembuat kopi dan termostat.</p>`,
    cam: { target: [ST.devices + 0.4, 1.0, 0], az: -6, el: 20, dist: 42 }, lit: 'kembedded', look: {}, scene: 'devices',
    fig: "Empat jenis peranti pengkomputeran",
  },
  {
    kicker: '4.1', title: "Perisian hasad", sub: "perisian berniat jahat, mengikut apa yang dilakukannya",
    body: `
      <p class="lede"><b>Perisian hasad</b> (malware) ialah perisian berniat jahat yang boleh merosakkan atau memusnahkan peranti atau rangkaian, atau membenarkan penyerang mengakses peranti dan datanya. Ia sering menjadi satu alat dalam rancangan yang lebih besar.</p>
      <p>Rajah menunjukkan perbezaan antara dua jenis pertama. <b>Virus</b> mesti diaktifkan oleh pengguna yang melaksanakan atau membuka fail: lampiran yang sama sampai kepada kesemua ${M.NPC} komputer, tetapi hanya ${M.infected(M.VIRUS_AT, M.RUN.malware)} yang penggunanya membukanya dijangkiti. <b>Cecacing</b> (worm) merebak dari satu komputer ke komputer lain <b>tanpa interaksi manusia</b>: ia sampai kepada kesemua ${M.NPC} dengan sendirinya.</p>
      <p><b>Trojan</b> dibenamkan dalam perisian yang kelihatan tidak berbahaya; <b>trojan akses jauh (RAT)</b> memberi penyerang akses jauh kepada sasaran. <b>Ransomware</b> menyulitkan fail peranti dan menuntut bayaran untuk kunci penyahsulitan dalam masa yang ditetapkan. <b>Perisian pengintip</b> menjejak tindakan pengguna dan melaporkannya kepada penyerang; <b>keylogger</b> (perisian atau perkakasan) merekod ketukan kekunci, yang daripadanya nama pengguna dan kata laluan boleh diekstrak.</p>
      <p><b>Bom logik</b> hanya dicetuskan apabila syarat tertentu dipenuhi: masa dan tarikh, jenis atau versi sistem pengendalian, set aksara. <b>Rootkit</b> masuk ke dalam sistem pengendalian, mengawal hampir setiap aspeknya, dan boleh menyembunyikan dirinya daripada pengesanan.</p>
      <p>Kebanyakan perisian hasad ialah fail atau koleksi fail. <b>Perisian hasad tanpa fail</b> (fileless) tinggal dalam RAM dan menggunakan program sah yang sudah dipasang pada peranti.</p>`,
    cam: { target: [ST.malware, 0.4, 0], az: -4, el: 30, dist: 46 }, lit: 'worm', look: {}, scene: 'malware',
    fig: "Cecacing merebak; virus menunggu",
  },
  {
    kicker: '4.1', title: "Kelemahan peranti", sub: "bagaimana peranti diceroboh",
    body: `
      <p class="lede">Setiap kelemahan di bawah membolehkan penyerang menyebabkan kehilangan, kerosakan, gangguan atau kemusnahan.</p>
      <p><b>Perisian yang tidak ditampal.</b> Penyerang membangunkan eksploitasi untuk kelemahan yang diketahui. Pada peranti yang tidak ditampal, eksploitasi boleh merosakkan sistem, memerhati pengguna, menghidupkan kamera web atau mikrofon, atau mengambil alih kawalan dan mencuri atau memusnahkan maklumat.</p>
      <p><b>Pengesahan lemah.</b> Penyerang meneka kata laluan pengguna, atau menggunakan kejuruteraan sosial supaya pengguna mendedahkannya.</p>
      <p><b>Tiada kata laluan BIOS atau UEFI.</b> Penyerang boleh but ke mod khas (seperti mod pemulihan) dengan keistimewaan lebih tinggi, atau memuatkan sistem pengendalian sendiri daripada pemacu luaran dan mengubah atau mencipta profil pengguna, termasuk menukar kata laluan.</p>
      <p><b>Autorun.</b> Perisian hasad pada pemacu luaran berjalan sebaik sahaja pemacu dimasukkan, jika autorun didayakan: pemacu di hujung gelung rajah.</p>
      <p><b>Port terbuka.</b> Penyerang boleh memanfaatkan port terbuka untuk menyambung ke peranti. Dalam rajah (hipotesis), penyiasatan mencuba port ${list(M.PORTS.map(p => p[0]))}; hanya ${M.OPEN_PORTS.join(', ')} (${M.PORTS.find(p => p[2])[1]}) terbuka, dan itulah jalan masuknya.</p>
      <p><b>Tiada tembok api, atau yang salah konfigurasi</b>, tidak dapat menapis data berniat jahat yang dihantar untuk mengganggu atau mengambil alih kawalan peranti; <b>tiada perisian anti-perisian hasad</b> menjadikannya lebih terbuka kepada pemasangan perisian hasad.</p>`,
    cam: { target: [ST.weak - 1.2, 0.6, 0], az: -36, el: 24, dist: 42 }, lit: 'ports', look: {}, scene: 'weak',
    fig: "Menyiasat port; pemacu autorun",
  },
  {
    kicker: '4.1', title: "Risiko daripada kelemahan peranti", sub: "tinggi, sederhana, rendah",
    body: `
      <p class="lede">Risiko daripada kelemahan peranti datang daripada akses tanpa kebenaran atau perisian hasad yang membolehkan penyerang menyamar sebagai pengguna yang dibenarkan, mengawal peranti dari jauh, menyulitkan pemacunya untuk tebusan, atau memadamnya.</p>
      <p>Tahap risiko bergantung pada <b>kekritikalan</b> peranti, perkhidmatan yang disediakannya dan data yang disimpannya, digabungkan dengan kebarangkalian kelemahan itu dieksploitasi. Tiga contoh CED, dari tinggi ke rendah:</p>
      ${tbl(['risk', 'example', 'why'], [
        [M.RISKS[0][0], M.RISKS[0][1], "boleh menjejaskan data sensitif atau operasi kritikal"],
        [M.RISKS[1][0], M.RISKS[1][1], "keperluan pengesahan yang lemah"],
        [M.RISKS[2][0], M.RISKS[2][1], "kesan kecil jika dieksploitasi"],
      ])}
      <p>Risiko <b>tinggi</b> berpotensi menjejaskan data sensitif atau operasi kritikal. Risiko <b>sederhana</b> timbul daripada keperluan pengesahan yang lemah atau daripada kelemahan yang kurang berkemungkinan dieksploitasi. Risiko <b>rendah</b> ialah kelemahan yang kesannya kecil jika dieksploitasi.</p>
      <p>Menilai peranti bermaksud mendokumenkan setiap kelemahan dengan kebarangkalian dan tahap keterukannya, kemudian mengurangkan yang tertinggi dahulu.</p>`,
    cam: { target: [ST.risk, 1.2, 0], az: -4, el: 16, dist: 38 }, lit: 'riskhigh', look: {}, scene: 'risk',
    fig: "Tiga kelemahan, disusun mengikut kedudukan",
  },
  {
    kicker: '4.2', title: "Fungsi cincangan", sub: "sebarang input, hadam panjang tetap",
    body: `
      <p class="lede"><b>Fungsi cincangan kriptografi</b> (fungsi hadam mesej) mengambil data perduaan sebarang panjang, memprosesnya mengikut set arahan tetap, dan mengeluarkan rentetan perduaan panjang tetap: <b>cincangan</b> (juga dipanggil checksum atau hadam mesej).</p>
      <p>Yang terkenal: MD5; SHA-1, SHA-256 dan SHA-512 (Secure Hash Algorithm); NTHash; RIPEMD-160. Rajah menggunakan SHA-256, yang hadamnya sentiasa ${h5['SHA-256']} bit, ditulis sebagai ${M.hexLen(h5['SHA-256'])} digit perenambelasan.</p>
      ${tbl(['input', 'SHA-256'], M.INPUTS5.map((s, i) => [esc(s), c(M.short(D5[i], 16))]))}
      <p>Empat sifat: <b>boleh diulang</b>, input yang sama sentiasa memberi cincangan yang sama (“${M.INPUTS5[0]}” kedua-dua kali); <b>panjang tetap</b>, ${M.hexLen(h5['SHA-256'])} digit untuk ${M.INPUTS5[0].length} aksara atau ${M.INPUTS5[3].length}; <b>rintangan pra-imej</b>, diberi cincangan, mustahil untuk mengetahui inputnya; <b>rintangan perlanggaran</b>, sukar mencari dua input dengan cincangan yang sama.</p>
      <p>Mengubah satu huruf, “${M.INPUTS5[0]}” kepada “${M.INPUTS5[1]}”, mengubah ${M.DIFF5[1].length} daripada ${M.hexLen(h5['SHA-256'])} digit (merah dalam rajah). Jadi cincangan boleh menunjukkan bahawa data tidak diubah: sebarang perubahan memberi hadam yang berbeza.</p>`,
    cam: { target: [ST.hash + 0.2, 0.8, 0], az: -4, el: 16, dist: 48 }, lit: 'digest5', look: {}, scene: 'hash',
    fig: "Satu huruf mengubah seluruh hadam",
  },
  {
    kicker: '4.2', title: "Perlanggaran", sub: "lebih banyak input daripada output",
    body: `
      <p class="lede">Cincangan <i>n</i>-bit mempunyai 2<sup><i>n</i></sup> output yang mungkin. Bilangan input yang mungkin tidak terhingga, jadi dua input berbeza pasti menghasilkan cincangan yang sama: <b>perlanggaran</b> (collision).</p>
      <p>Rajah menjadikannya cukup kecil untuk dilihat: cincangan mainan ${M.TOY_BITS}-bit (digit perenambelasan pertama SHA-256) hanya mempunyai 2<sup>${M.TOY_BITS}</sup> = ${M.TOY_OUT} output. Jatuhkan ${M.WORDS6.length} perkataan dan sesetengah output mesti terkena dua kali. Di sini ia berlaku awal: “${M.WORDS6[M.FIRST6]}”, perkataan ${M.FIRST6 + 1}, jatuh pada output ${M.BIN6[M.FIRST6]}, yang sudah diambil oleh “${M.WORDS6[M.PARTNER6]}”.</p>
      <p>Cincangan sebenar mempunyai begitu banyak output (2<sup>${h5['SHA-256']}</sup> untuk SHA-256) sehingga mencari perlanggaran dengan mencuba input adalah di luar jangkauan. Itulah maksud <b>rintangan perlanggaran</b>: perlanggaran wujud, tetapi sukar ditemui.</p>
      <p>Penyerang cuba menjejaskan fungsi cincangan dengan <b>memaksa perlanggaran</b>. Jika wujud algoritma cekap untuk memaksa perlanggaran bagi sesuatu fungsi cincangan, ia <b>dinyahgalakkan</b> (deprecated): tidak lagi digunakan dalam persekitaran selamat. ${list(M.DEPRECATED)} telah dinyahgalakkan.</p>
      ${tbl(['hash', 'bits', 'outputs', ''], Object.entries(h5).map(([k, b]) => [k, b, `2<sup>${b}</sup>`, M.DEPRECATED.includes(k) ? 'deprecated' : '']))}`,
    cam: { target: [ST.collide, 1.4, 0], az: -4, el: 14, dist: 38 }, lit: 'balls6', look: {}, scene: 'collide',
    fig: "Tujuh belas perkataan, enam belas output",
  },
  {
    kicker: '4.2', title: "Menyimpan kata laluan", sub: "dicincang, dan di-salt",
    body: `
      <p class="lede">Perkhidmatan berasaskan kata laluan tidak sepatutnya menyimpan kata laluan dalam teks biasa: penyerang yang mencapai direktori pengguna:kata laluan akan mengetahui kata laluan setiap pengguna sekali gus.</p>
      <p>Sebaliknya setiap kata laluan dicincang dan <b>cincangan</b> disimpan. Semasa log masuk, kata laluan yang dimasukkan dicincang dan dibandingkan dengan cincangan tersimpan; jika sepadan, pengguna disahkan (rajah pembukaan).</p>
      <p>Cincangan boleh diulang, jadi dua pengguna dengan kata laluan sama akan mempunyai cincangan yang serupa dalam direktori. Dalam rajah (hipotesis), ${M.USERS7[0][0]} dan ${M.USERS7[1][0]} sama-sama memilih “${M.PW7}”: kedua-duanya menyimpan ${c(M.short(M.PLAIN7[0]))}, dan memecahkan satu memecahkan kedua-duanya.</p>
      <p>Untuk mencegah ini, beberapa bit rawak yang dipanggil <b>salt</b> dicincang bersama kata laluan setiap pengguna. Salt setiap pengguna adalah unik, jadi kata laluan yang sama memberi cincangan berbeza:</p>
      ${tbl(['user', 'salt', "SHA-256(salt + kata laluan)"], M.USERS7.map(([u, s], i) => [u, c(s), c(M.short(M.SALTED7[i], 16))]))}
      <p>Salt disimpan di sebelah cincangan; ia bukan rahsia. Tugasnya ialah menjadikan cincangan setiap pengguna berbeza.</p>`,
    cam: { target: [ST.salt, 0.8, 0], az: -4, el: 18, dist: 52 }, lit: 'salt7', look: {}, scene: 'salt',
    fig: "Kata laluan sama, salt berbeza",
  },
  {
    kicker: '4.2', title: "Serangan dalam talian dan luar talian", sub: "di portal, atau pada fail yang dicuri",
    body: `
      <p class="lede">Jika penyerang menjejaskan kata laluan pengguna yang sah dan organisasi belum mendayakan MFA atau perlindungan lain, penyerang boleh bertindak dengan semua akses dan hak pengguna itu.</p>
      <p>Serangan kata laluan ialah <b>dalam talian</b> atau <b>luar talian</b>. Serangan <b>dalam talian</b> mencuba gabungan pengguna:kata laluan dalam portal pengesahan yang aktif. Serangan <b>luar talian</b> telah menangkap pangkalan data pengguna:kata laluan dan menjalankan serangan terhadapnya pada komputer penyerang sendiri, yang <b>memintas sebarang penguncian akaun</b>.</p>
      <p>Rajah mencuba ${M.GUESS8.length} kata laluan biasa yang sama (hipotesis) kedua-dua cara terhadap devon, yang kata laluannya yang terakhir antaranya. Di portal, akaun terkunci selepas ${M.LOCK} percubaan tidak sah, jadi tekaan ${M.HIT8 + 1} tidak pernah dicuba. Luar talian, setiap tekaan dicincang dan dibandingkan dengan cincangan yang dicuri, tiada apa menghentikan larian, dan tekaan ${M.HIT8 + 1}, “${M.GUESS8[M.HIT8]}”, sepadan.</p>
      <p>Cincangan tidak boleh dibalikkan; alat luar talian hanya mencincang kata laluan calon sehingga satu sepadan dengan cincangan yang ditangkap, dan kata laluan itu kemudian log masuk ke akaun sebenar.</p>`,
    cam: { target: [ST.onoff + 0.6, 0.8, 0], az: -4, el: 22, dist: 48 }, lit: 'offline8', look: {}, scene: 'onoff',
    fig: "Portal terkunci; cincangan dicuri",
  },
  {
    kicker: '4.2', title: "Semburan dan credential stuffing", sub: "serangan dalam talian yang mengeksploitasi tabiat",
    body: `
      <p class="lede">Ramai pengguna menetapkan kata laluan yang mudah diteka, dan ramai menggunakan semula kata laluan yang sama (atau variasinya) di mana-mana, walaupun diberi amaran supaya tidak berbuat demikian.</p>
      <p><b>Semburan kata laluan</b> (password spraying) mencuba satu kata laluan biasa terhadap banyak akaun berbeza. Dalam rajah (kiri, hipotesis) “${M.SPRAY.pw}” dicuba sekali sahaja terhadap ${M.SPRAY.users.length} akaun, dan ia berjaya bagi ${M.SPRAY.weak}. Satu percubaan bagi setiap akaun kekal di bawah had penguncian setiap akaun.</p>
      <p>Sesetengah perkhidmatan dan peranti (suis, penghala, peranti IoT) dihantar dengan <b>pengguna dan kata laluan pentadbiran lalai</b>. <b>Credential stuffing</b> mencuba akses dengan bukti kelayakan lalai yang biasa atau dengan bukti kelayakan akaun yang telah dicuri. Dalam rajah (kanan) senarai pasangan lalai dicuba pada ${M.STUFF.device}; ${c(M.STUFF.pairs[M.STUFF.works].join(':'))} tidak pernah ditukar.</p>
      <p>Bukti kelayakan yang dicuri datang daripada pelanggaran data: apabila pangkalan data pengguna sesebuah organisasi dicuri, nama pengguna, e-mel dan kata laluan dijual atau disiarkan dalam talian, dan penyerang sering bermula dengan mencuba bukti kelayakan sasaran yang bocor pada perkhidmatan lain. Penggunaan semula menjadikan satu pelanggaran sebagai banyak.</p>`,
    cam: { target: [ST.spray - 0.4, 0.6, 0], az: -4, el: 26, dist: 54 }, lit: 'spray9', look: {}, scene: 'spray',
    fig: "Satu kata laluan, banyak akaun; banyak pasangan, satu penghala",
  },
  {
    kicker: '4.2', title: "Brute force, kamus dan jadual pelangi", sub: "serangan luar talian terhadap cincangan",
    body: `
      <p class="lede">Serangan luar talian menggunakan alat pemecah cincangan automatik: mencincang kata laluan yang mungkin dan membandingkan setiap satu dengan cincangan yang ditangkap.</p>
      <p>Serangan <b>brute force</b> menguji <b>semua</b> kata laluan yang mungkin dimiliki pengguna. PIN ${M.PIN.digits}-digit mempunyai ${M.PIN.base}<sup>${M.PIN.digits}</sup> = ${n0(M.PIN_ALL)} kemungkinan: paling banyak ${n0(M.PIN_ALL)} tekaan, dan purata ${n0(M.PIN_AVG)}. Serangan <b>kamus</b> hanya menguji <b>senarai kata laluan biasa</b>, jauh lebih sedikit, dan menemui mana-mana kata laluan dalam senarai itu.</p>
      <p>Serangan <b>jadual pelangi</b> (rainbow table) mencincang senarai kata laluan biasa lebih awal ke dalam jadual setiap kata laluan dan cincangannya, <b>disusun mengikut cincangan</b>. Cincangan yang ditangkap kemudian dicari sahaja dalam jadual. Dalam rajah (hipotesis) jadual memuatkan ${M.DICT10.length} kata laluan; daripada ${M.BREACH10.length} cincangan yang ditangkap, ${M.FOUND10.length} ditemui (${list(M.FOUND10.map(f => f.u))}). Kata laluan rawak panjang milik ${M.BREACH10.find(b => !M.look10(b.h)).u} tiada dalam jadual.</p>
      <p>Salt mengalahkan jadual. Dengan salt ${c(M.SALT10)}, cincangan “monkey” menjadi ${c(M.short(M.SALTED10))}, yang tiada dalam mana-mana jadual yang dikira lebih awal: penyerang perlu membina semula jadual bagi setiap salt.</p>`,
    cam: { target: [ST.crack - 1.6, 1.0, 0], az: -4, el: 12, dist: 44 }, lit: 'rainbow', look: {}, scene: 'crack',
    fig: "Carian jadual pelangi",
  },
  {
    kicker: '4.2', title: "Faktor pengesahan", sub: "tahu, ada, ialah, di mana",
    body: `
      <p class="lede"><b>Mekanisme pengesahan</b> ialah kawalan teknikal yang mengesahkan identiti pengguna, supaya hanya pengguna yang dibenarkan mengakses sistem. Bukti yang diberikan pengguna ialah <b>faktor</b>.</p>
      ${tbl(['factor', "apa itu", 'examples'], M.FACTORS.map(([k, w, e]) => [k, w, e]))}
      <p><b>Faktor pengetahuan</b> mesti sukar diteka penyerang, dan itu boleh menjadikannya lebih sukar diingat pengguna. <b>Faktor pemilikan</b> ialah objek unik kepada pengguna; semakin sukar diperoleh atau disalin, semakin selamat. <b>Faktor biometrik</b> mengukur badan (cap jari, cap tapak tangan, wajah, iris atau retina, suara) dan sukar diduplikasi kerana unik kepada seseorang. <b>Faktor lokasi</b> menggunakan isyarat Wi-Fi, GPS, tetapan zon waktu dan alamat IP, dengan peraturan yang membenarkan atau menafikan akses mengikut lokasi.</p>
      <p><b>Pengesahan berbilang faktor (MFA)</b> menggunakan lebih daripada satu faktor. Ia lebih selamat daripada pengesahan satu faktor kerana pengguna mesti memberikan sekurang-kurangnya dua faktor berasingan. Dalam rajah, pintu hanya terbuka selepas kata laluan (${M.FACTORS[M.MFA[0]][0]}) dan kod daripada telefon pengguna (${M.FACTORS[M.MFA[1]][0]}): kata laluan yang dicuri sahaja tidak mencukupi.</p>`,
    cam: { target: [ST.factors + 0.2, 1.0, 0], az: -4, el: 18, dist: 44 }, lit: 'mfa', look: {}, scene: 'factors',
    fig: "Empat jenis faktor; dua untuk membuka",
  },
  {
    kicker: '4.2', title: "Tetapan log masuk", sub: "kerumitan, panjang, usia, sejarah, penguncian",
    body: `
      <p class="lede">Tetapan log masuk dikonfigurasikan pada peranti. Setiap satu menjadikan serangan kata laluan lebih perlahan atau lebih singkat tempohnya.</p>
      <p><b>Kerumitan</b>: kata laluan baharu mesti mengandungi sekurang-kurangnya satu aksara daripada setiap set: huruf besar (A–Z), huruf kecil (a–z), digit (0–9) dan ${M.SPECIAL.length} aksara khas. Lebih banyak set bermakna lebih banyak kemungkinan bagi setiap aksara. Bagi ${M.LEN12} aksara, dan alat luar talian pada ${M.sci(M.RATE12)} tekaan sesaat hipotesis:</p>
      ${tbl(['sets', 'characters', `Kata laluan ${M.LEN12}-aksara`, "untuk mencuba semuanya"], setRows)}
      <p><b>Panjang minimum</b>: setiap aksara tambahan menggandakan lagi kemungkinan. Dengan semua ${M.SETS[3][1]} aksara:</p>
      ${tbl(['length', 'passwords', "untuk mencuba semuanya"], lenRows)}
      <p><b>Usia maksimum kata laluan</b> meminta pertukaran setiap beberapa hari, selalunya ${M.LOCKOUT.age.join(' or ')}; itu boleh menyekat penyerang yang memegang kata laluan lama, walaupun sesetengah piawaian kebangsaan tidak mengesyorkan pertukaran paksa, yang mengajar corak seperti PasswordFall2028. <b>Sejarah kata laluan</b> menyimpan ${M.LOCKOUT.history.join('–')} cincangan sebelumnya supaya pengguna tidak boleh menggunakan semula satu pun. <b>Penguncian</b> mengunci akaun untuk tempoh tertentu selepas ${M.LOCKOUT.after.join('–')} percubaan tidak sah, yang menghalang penyerang daripada meneka tanpa henti dalam talian.</p>`,
    cam: { target: [ST.settings + 0.2, 1.6, 0], az: -4, el: 8, dist: 40 }, lit: 'bars12', look: {}, scene: 'settings',
    fig: "Kata laluan yang mungkin, mengikut set dan panjang",
  },
  {
    kicker: '4.3', title: "Dasar keselamatan peranti", sub: "kawalan pengurusan",
    body: `
      <p class="lede">Dasar ialah <b>kawalan pengurusan</b>: peraturan bertulis tentang cara peranti organisasi digunakan.</p>
      <p><b>Dasar penggunaan yang boleh diterima</b> menerangkan apa yang dibenarkan, dilarang atau diwajibkan kepada pengguna pada peranti organisasi: menyekat tapak atau jenis tapak tertentu (media sosial, permainan), mewajibkan perisian sentiasa dikemas kini, membenarkan peranti periferal, melarang pemacu atau media luaran.</p>
      <p><b>Dasar kata laluan</b> menetapkan keperluan kata laluan: panjang minimum atau maksimum; masa minimum atau maksimum pengguna boleh menyimpan kata laluan; larangan penggunaan semula; peraturan pembinaan (tiada perkataan kamus, keperluan set aksara); dan cadangan menggunakan alat pengurusan kata laluan yang selamat dan bukannya menulis kata laluan.</p>
      <p><b>Dasar pemasangan perisian</b> menyatakan perisian apa, jika ada, yang boleh dipasang pengguna, biasanya dengan proses untuk meminta perisian yang diperlukan oleh peranan mereka: larangan memasang, proses permintaan, senarai perisian yang diluluskan.</p>
      <p>Rajah menunjukkan satu daripada setiap jenis (hipotesis). Dasar menyatakan apa yang mesti berlaku; kawalan teknikal seperti tetapan log masuk dan tembok api hos ialah cara peranti menguatkuasakannya.</p>`,
    cam: { target: [ST.policy, 1.6, 0], az: -4, el: 8, dist: 54 }, lit: 'pol1', look: {}, scene: 'policy',
    fig: "Tiga dasar",
  },
  {
    kicker: '4.3', title: "Anti-perisian hasad dan kemas kini", sub: "tandatangan, kuarantin dan tampung",
    body: `
      <p class="lede"><b>Perisian anti-perisian hasad</b> (kadangkala dipanggil perisian antivirus) mengkuarantin dan membuang perisian hasad yang boleh merosakkan, mengintip atau memusnahkan sistem.</p>
      <p>Perisian hasad mengandungi penunjuk yang menjadikannya boleh dikesan, dipanggil <b>tandatangan</b>. Perisian itu menyimpan pangkalan data tandatangan perisian hasad, mengimbas fail peranti secara berkala, dan menyemak setiap satu terhadap pangkalan data; padanan dikuarantin dan dibuang. Dalam rajah (hipotesis) tandatangannya ialah cincangan SHA-256 sesuatu fail: daripada ${M.FILES14.length} fail, ${M.BAD14.filter(Boolean).length} sepadan (${list(M.FILES14.filter((_, i) => M.BAD14[i]).map(f => c(f[0])))}) dan masuk ke kuarantin.</p>
      <p>Apabila kelemahan ditemui dalam sistem pengendalian atau perisian, vendor membaikinya dan menghantar <b>kemas kini</b>; kemas kini kecil ialah <b>tampung</b> (patch). Memastikan sistem pengendalian dan aplikasi dikemas kini kepada versi terkini menghalang penyerang daripada mengambil kesempatan atas kelemahan yang <b>diketahui</b>.</p>
      <p>Di sebelah kanan rajah, eksploitasi yang sama sampai kepada dua komputer riba: satu masih pada versi ${M.PATCH.old}, yang diambil alihnya, dan satu ditampal kepada ${M.PATCH.fixed}, tempat lubang yang diperlukannya sudah tiada.</p>`,
    cam: { target: [ST.antimal - 0.6, 0.8, 0], az: -4, el: 20, dist: 58 }, lit: 'scanner', look: {}, scene: 'antimal',
    fig: "Imbasan tandatangan; komputer riba yang ditampal dan yang tidak",
  },
  {
    kicker: '4.3', title: "Tembok api berasaskan hos", sub: "peraturan mengikut susunan, padanan pertama menang",
    body: `
      <p class="lede"><b>Tembok api berasaskan hos</b> membenarkan atau menafikan trafik masuk atau keluar daripada satu peranti, lapisan keselamatan tambahan sekiranya hos berada pada rangkaian yang terjejas.</p>
      <p>Ia ialah perisian pada peranti yang mengikut set peraturan, <b>ACL</b>, seperti tembok api rangkaian. Peraturan dikenakan <b>mengikut susunan, dan peraturan pertama yang sepadan</b> menentukan keputusan. Peraturan boleh membenarkan atau menafikan mengikut port atau alamat IP sumber atau destinasi, perkhidmatan, protokol atau aplikasi. Komputer riba dalam rajah (hipotesis, ${M.HOST15}):</p>
      ${pre(M.RULES15.map((r, i) => `${i + 1}  ${rule(r)}`))}
      ${tbl(['packet', "padanan pertama", 'result'], fwRows)}
      <p>Paket SSH daripada ${M.PKTS15[2][3]} tidak dihentikan oleh peraturan 2, yang tidak dipadankannya; ia jatuh ke penafian lalai. Tembok api hos juga boleh menyekat trafik <b>keluar</b>: peraturan 1 menghentikan FTP keluar, jadi penyerang dengan akses jauh tidak boleh menggunakan FTP untuk mengeksfiltrasi fail ke pelayannya.</p>
      <p>Tembok api hos sepatutnya sentiasa menyekat port dan perkhidmatan yang tidak diperlukan peranti.</p>`,
    cam: { target: [ST.fw, 0.8, 0], az: -4, el: 18, dist: 50 }, lit: 'acl', look: {}, scene: 'fw',
    fig: "ACL dibaca dari atas ke bawah",
  },
  {
    kicker: '4.4', title: "Penunjuk kompromi", sub: "apa yang didedahkan log dan fail",
    body: `
      <p class="lede">Sistem pengkomputeran merekod proses dan tetapan sistem, percubaan log masuk, percubaan muat turun fail dan tindakan pengguna. Log boleh digunakan untuk membina semula keadaan yang membawa kepada dan semasa sesuatu insiden.</p>
      <p><b>Penunjuk kompromi (IoC)</b> ialah bukti bahawa penyerang telah menjejaskan peranti atau rangkaian. <b>Log pengesahan</b> merekod setiap percubaan log masuk, jadi analisisnya boleh mendedahkan percubaan serangan. Rajah menunjukkan satu contoh bagi setiap jenis (hipotesis):</p>
      <p><b>IoC berasaskan hos</b>, ditemui dalam log dan tetapan konfigurasi: fail luar biasa yang dicipta atau diubah suai, proses atau perkhidmatan yang tidak dijangka, perubahan tanpa kebenaran pada tetapan konfigurasi, pemasangan atau kemas kini perisian tanpa kebenaran.</p>
      <p><b>IoC berasaskan fail</b>, ditemui dalam fail, biasanya boleh laksana: fail yang cincangannya sepadan dengan perisian hasad yang diketahui (di sini ${c(M.IOC_FILE.name)}, ${c(M.short(M.IOC_FILE.hash, 16))}), nama fail yang diketahui dicipta oleh perisian hasad tertentu, laluan fail yang dikaitkan dengan aktiviti berniat jahat.</p>
      <p><b>IoC berasaskan tingkah laku</b>, ditemui dalam log pengesahan dan akses: berbilang percubaan log masuk gagal, waktu atau lokasi log masuk yang luar biasa, percubaan tanpa kebenaran mengakses data sensitif, percubaan meningkatkan keistimewaan.</p>`,
    cam: { target: [ST.ioc, 1.4, 0], az: -4, el: 8, dist: 54 }, lit: 'ioc_file', look: {}, scene: 'ioc',
    fig: "Penunjuk hos, fail dan tingkah laku",
  },
  {
    kicker: '4.4', title: "Memilih kaedah pengesanan", sub: "prestasi, kos, kekritikalan",
    body: `
      <p class="lede">Alat pengesanan menggunakan memori dan kuasa pemprosesan peranti, jadi memilih satu mempertimbangkan <b>prestasi</b>, <b>kos</b> dan <b>kepekaan atau kekritikalan</b> peranti.</p>
      <p>Alat <b>berasaskan anomali</b> menggunakan lebih banyak sumber daripada alat <b>berasaskan tandatangan</b>. Dalam rajah (unit hipotesis) alat tandatangan memerlukan ${M.TOOLS17.signature} dan alat anomali ${M.TOOLS17.anomaly}: pelayan dan komputer riba boleh menjalankan kedua-duanya, telefon hanya alat tandatangan, dan termostat tiada satu pun, seperti banyak peranti terbenam.</p>
      <p><b>Kos</b>: lesen perisian untuk setiap peranti yang dipantau. Sesetengah organisasi membeli <b>pengesanan dan tindak balas titik akhir (EDR)</b> daripada pihak ketiga: mahal, tetapi pendekatan bersepadu merentas peranti organisasi, lazimnya dengan platform amaran berpusat.</p>
      <p><b>Kekritikalan</b>: peranti yang menyimpan data sensitif atau menyediakan perkhidmatan kritikal lebih berkemungkinan menjadi sasaran dan mendapat manfaat daripada model <b>hibrid</b>, kedua-dua kaedah, apabila boleh: pelayan dalam rajah.</p>
      <p>Menilai kesan sesuatu kaedah: pengesanan tandatangan <b>lebih pantas</b>, dan alat yang haus sumber merendahkan prestasi peranti. Pengesanan tandatangan mempunyai <b>kadar positif palsu yang rendah</b> tetapi <b>lebih mudah dipintas penyerang</b>. Dan mengikut <b>fasa</b> serangan, penyerang pada peranti sudah melepasi kawalan fizikal dan rangkaian; mengesan dan menghentikan mereka di situ masih boleh melindungi data sensitif dan perkhidmatan kritikal.</p>`,
    cam: { target: [ST.choose, 1.4, 0], az: -4, el: 10, dist: 42 }, lit: 'ano17', look: {}, scene: 'choose',
    fig: "Apa yang boleh dijalankan setiap peranti",
  },
  {
    kicker: '4.4', title: "Membaca log pengesahan", sub: "setiap serangan kata laluan meninggalkan corak",
    body: `
      <p class="lede">Serangan kata laluan dalam talian boleh dikesan dalam log pengesahan. Serangan luar talian <b>tidak boleh</b>: ia berlaku pada komputer penyerang.</p>
      <p>Log dalam rajah (hos hipotesis plant-hmi, ${M.LOG18.length} baris) mengandungi satu bagi setiap corak:</p>
      ${pre(M.LOG18.map((e, i) => `${String(i + 1).padStart(2)} ${M.logLine(e).replace('Nov 10 ', '').replace(' plant-hmi', '')}`), { r: M.LOG18.map((e, i) => (M.kindOf(e) === 'normal' ? -1 : i)).filter(i => i >= 0) })}
      <p><b>Satu pengguna, banyak kata laluan salah</b>: baris ${span(linesOf(BF))}, ${BF.fails} kegagalan bagi ${[...BF.users][0]} daripada ${BF.ip} dalam ${BF.span} s, serangan dalam talian terhadap satu akaun.</p>
      <p><b>Semburan kata laluan</b>: ramai pengguna cuba log masuk dalam beberapa saat antara satu sama lain daripada satu alamat IP (atau yang luar biasa). Baris ${span(linesOf(SP))}: ${SP.users.size} akaun daripada ${SP.ip} dalam ${SP.span} s.</p>
      <p><b>Credential stuffing</b>: siri gabungan pengguna:kata laluan lalai berturut-turut dengan pantas, selalunya daripada IP yang sama. Baris ${span(linesOf(CS))}: ${list([...CS.users])} daripada ${CS.ip} dalam ${CS.span} s.</p>
      <p><b>Kata laluan yang terjejas</b>: pengguna yang dibenarkan log masuk daripada lokasi atau IP yang tidak dijangka, atau pada waktu luar biasa. Baris ${linesOf(UN)[0]}: ${[...UN.users][0]}, diterima pada ${M.LOG18.find(e => e.ip === UN.ip).time} daripada ${UN.ip}. Jika pangkalan data cincangan pengguna:kata laluan terjejas, setiap kata laluan di dalamnya mesti dianggap tidak selamat dan semua pengguna dipaksa menetapkan semula.</p>`,
    cam: { target: [ST.authlog + 2.0, 0.6, 0], az: -2, el: 6, dist: 58 }, lit: 'log18', look: {}, scene: 'authlog',
    fig: "Log pengesahan, serangan demi serangan",
  },
];

const at = (s, k) => M.T(s, k);
const PW = 'hypothetical';
export const PLATES = {
  portal0: { text: "Log masuk: nama pengguna dan kata laluan yang ditaip untuknya.", facts: s => { const l = M.loginAt(at(s, 'login')), t = M.TRY0[l.k]; return [['user', t.u], ['typed', esc(t.p)]]; } },
  hasher0: { text: "Fungsi cincangan (SHA-256): kata laluan masuk, hadam panjang tetap keluar. Peranti tidak pernah menyimpan kata laluan itu sendiri.", facts: s => { const t = M.TRY0[M.loginAt(at(s, 'login')).k]; return [['digest', c(M.short(t.h, 16))]]; } },
  table0: { text: `Cincangan tersimpan, satu bagi setiap pengguna (${PW} pengguna). Hadam apa yang ditaip dibandingkan dengan baris untuk pengguna itu.`, facts: () => M.STORED0.map(([u, h]) => [u, c(M.short(h))]) },
  lock0: { text: "Peranti: ia hanya terbuka jika kedua-dua cincangan sepadan tepat.", facts: s => { const l = M.loginAt(at(s, 'login')); return [['result', l.res > 0.5 ? (M.TRY0[l.k].ok ? "sepadan: terbuka" : "tidak sepadan: terkunci") : 'comparing']]; } },
  kserver: { text: M.KINDS[0][2][0].toUpperCase() + M.KINDS[0][2].slice(1) + "; lazimnya kuasa pemprosesan dan storan lebih besar daripada komputer peribadi.", facts: () => [['kind', 'server']] },
  kpersonal: { text: "Direka untuk seorang: kerja dan rekreasi.", facts: () => [['kind', "komputer peribadi"]] },
  khandheld: { text: "Lebih kecil daripada komputer peribadi dan berkuasa bateri.", facts: () => [['kind', 'handheld']] },
  kembedded: { text: "Komputer yang menjadi sebahagian daripada mesin: lebih perlahan, lebih murah, storan minimum, set arahan khusus. Yang harian ialah peranti IoT.", facts: () => [['kind', "terbenam (IoT)"]] },
  worm: { text: "Cecacing merebak dari komputer ke komputer dengan sendirinya, tanpa interaksi manusia.", facts: s => [['infected', `${M.infected(M.WORM_AT, at(s, 'malware'))} of ${M.NPC}`], ["fail dibuka", 0]] },
  virus: { text: "Virus mesti diaktifkan oleh pengguna yang melaksanakan atau membuka fail. Lampiran yang sama sampai kepada setiap komputer.", facts: s => [['infected', `${M.infected(M.VIRUS_AT, at(s, 'malware'))} of ${M.NPC}`], ["lampiran diterima", M.NPC]] },
  laptop3: { text: "Komputer riba tanpa kata laluan BIOS/UEFI dan autorun didayakan (hipotesis).", facts: () => [['autorun', 'enabled']] },
  ports: { text: "Port pada komputer riba. Yang tertutup menolak penyiasatan; yang terbuka membenarkan penyerang menyambung.", facts: () => M.PORTS.map(([p, nm, o]) => [`${p} ${nm}`, o ? 'open' : 'closed']) },
  probe: { text: "Penyiasatan penyerang, satu port pada satu masa.", facts: s => { const w = M.weakAt(at(s, 'weak')); return [['probing', w.k >= 0 && w.k < M.PORTS.length ? `port ${M.PORTS[w.k][0]}` : '—']]; } },
  usb: { text: "Pemacu luaran yang membawa perisian hasad. Dengan autorun didayakan, ia berjalan sebaik sahaja pemacu dimasukkan.", facts: s => [['malware', M.weakAt(at(s, 'weak')).run ? 'running' : "belum"]] },
  riskhigh: { text: M.RISKS[0][1] + '.', facts: () => [['risk', 'high'], ['why', "data sensitif, operasi kritikal"]] },
  riskmod: { text: M.RISKS[1][1] + '.', facts: () => [['risk', 'moderate'], ['why', "pengesahan lemah"]] },
  risklow: { text: M.RISKS[2][1] + '.', facts: () => [['risk', 'low'], ['why', "kesan kecil jika dieksploitasi"]] },
  inputs5: { text: "Input sebarang panjang.", facts: s => { const k = M.hashAt(at(s, 'hash')).k; return [['input', esc(M.INPUTS5[k])], ['characters', M.INPUTS5[k].length]]; } },
  hasher5: { text: "SHA-256: arahan yang sama untuk setiap input.", facts: () => [['output', `${M.HASH_BITS['SHA-256']} bits`]] },
  digest5: { text: "Hadam: sentiasa 64 digit perenambelasan. Digit merah berbeza daripada hadam “apple”.", facts: s => { const k = M.hashAt(at(s, 'hash')).k; return [["digit berubah", `${M.DIFF5[k].length} daripada 64`]]; } },
  bins6: { text: `${M.TOY_OUT} output cincangan mainan ${M.TOY_BITS}-bit.`, facts: () => [['outputs', `2^${M.TOY_BITS} = ${M.TOY_OUT}`]] },
  balls6: { text: "Perkataan dijatuhkan ke dalam output yang dinamakan cincangannya. Yang pertama jatuh pada output yang sudah diambil ialah perlanggaran (merah).", facts: s => { const n = M.collideAt(at(s, 'collide')); return [["perkataan masuk", n], ["perlanggaran pertama", n > M.FIRST6 ? `${M.WORDS6[M.FIRST6]} and ${M.WORDS6[M.PARTNER6]}` : "belum ada"]]; } },
  salt7: { text: "Salt rawak unik bagi setiap pengguna, dicincang bersama kata laluan.", facts: () => M.USERS7.map(([u, s]) => [u, c(s)]) },
  table7: { text: "Direktori tersimpan. Tanpa salt, kata laluan yang sama kelihatan sebagai cincangan yang sama (merah).", facts: s => { const st = M.saltAt(at(s, 'salt')); return [['salted', st.salted ? "ya: cincangan berbeza" : "tidak: cincangan sama"]]; } },
  portal8: { text: `Serangan dalam talian: tekaan pada portal log masuk langsung. Akaun terkunci selepas ${M.LOCK} percubaan tidak sah.`, facts: s => [['tried', `${M.triedOnline(at(s, 'onoff'))} of ${M.GUESS8.length}`], ['locked', M.triedOnline(at(s, 'onoff')) >= M.LOCK ? 'yes' : 'no']] },
  offline8: { text: "Serangan luar talian: cincangan yang dicuri pada komputer penyerang sendiri. Tiada apa mengunci; setiap tekaan dicincang dan dibandingkan.", facts: () => [["cincangan dicuri", c(M.short(M.HASH8))], ['match', `guess ${M.HIT8 + 1}`]] },
  spray9: { text: `Semburan kata laluan: satu kata laluan biasa (“${M.SPRAY.pw}”) terhadap banyak akaun, sekali setiap satu.`, facts: () => [['accounts', M.SPRAY.users.length], ["berjaya bagi", M.SPRAY.weak]] },
  stuff9: { text: "Credential stuffing: pasangan pengguna:kata laluan lalai (atau dicuri) dicuba pada satu peranti.", facts: () => [['pairs', M.STUFF.pairs.length], ['worked', c(M.STUFF.pairs[M.STUFF.works].join(':'))]] },
  rainbow: { text: "Jadual pelangi: kata laluan biasa dicincang lebih awal, disusun mengikut cincangan supaya carian pantas.", facts: () => [['passwords', M.DICT10.length]] },
  captured: { text: "Cincangan yang ditangkap daripada pangkalan data yang dibolosi, dicari satu demi satu; yang terakhir ber-salt.", facts: s => { const k = M.crackAt(at(s, 'crack')).k, b = M.BREACH10[k]; return [["memandang ke atas", b ? b.u : "cincangan ber-salt"], ['found', b ? (M.look10(b.h) ?? "tiada dalam jadual") : "tiada dalam jadual"]]; } },
  f_knowledge: { text: M.FACTORS[0][1] + ': ' + M.FACTORS[0][2] + '.', facts: () => [['factor', 'knowledge']] },
  f_possession: { text: M.FACTORS[1][1] + ': ' + M.FACTORS[1][2] + '.', facts: () => [['factor', 'possession']] },
  f_biometric: { text: M.FACTORS[2][1] + ': ' + M.FACTORS[2][2] + '.', facts: () => [['factor', 'biometric']] },
  f_location: { text: M.FACTORS[3][1] + ': ' + M.FACTORS[3][2] + '.', facts: () => [['factor', 'location']] },
  mfa: { text: "Pengesahan berbilang faktor: pintu memerlukan dua faktor berasingan, kata laluan dan kod telefon.", facts: s => { const f = M.factorsAt(at(s, 'factors')); return [["faktor diberi", (f.one > 0.5) + (f.two > 0.5)], ['door', f.open > 0.5 ? 'open' : 'shut']]; } },
  bars12: { text: `Berapa banyak kata laluan ${M.LEN12}-aksara yang ada apabila set aksara ditambah (ketinggian: bilangan digit dalam kiraan itu).`, facts: () => M.SETS.map(([nm, n]) => [nm, M.sci(n ** M.LEN12)]) },
  lens12: { text: "Berapa banyak kata laluan yang ada apabila panjang bertambah, dengan semua 94 aksara.", facts: () => M.LENS12.map(L => [`${L} characters`, M.sci(94 ** L)]) },
  pol0: { text: "Penggunaan yang boleh diterima: apa yang dibenarkan, dilarang atau diwajibkan pada peranti organisasi.", facts: () => [['rules', M.POLICIES[0][1].length]] },
  pol1: { text: "Kata laluan: panjang, usia, penggunaan semula, pembinaan dan pengurus kata laluan.", facts: () => [['rules', M.POLICIES[1][1].length]] },
  pol2: { text: "Pemasangan perisian: apa yang boleh dipasang pengguna, dan cara meminta lebih.", facts: () => [['rules', M.POLICIES[2][1].length]] },
  scanner: { text: "Imbasan: tandatangan setiap fail (cincangannya) dibandingkan dengan pangkalan data.", facts: s => { const k = M.antimalAt(at(s, 'antimal')).k; return [['scanning', k >= 0 && k < M.FILES14.length ? c(M.FILES14[k][0]) : '—']]; } },
  sigdb: { text: "Pangkalan data tandatangan: cincangan perisian hasad yang diketahui.", facts: () => M.SIG14.map((h, i) => [`${i + 1}`, c(M.short(h))]) },
  quar: { text: "Kuarantin: fail yang sepadan diasingkan, kemudian dibuang.", facts: () => [['quarantined', M.BAD14.filter(Boolean).length]] },
  patch: { text: `Eksploitasi yang sama terhadap versi ${M.PATCH.old} (tidak ditampal) dan ${M.PATCH.fixed} (ditampal).`, facts: () => [['unpatched', "diambil alih"], ['patched', 'unaffected']] },
  acl: { text: "ACL, dibaca dari atas. Peraturan pertama yang sepadan dengan paket menentukan keputusan; peraturan terakhir menafikan semua yang lain.", facts: s => { const k = M.fwAt(at(s, 'fw')).k; return [['packet', pk(M.PKTS15[k])], ["padanan pertama", `peraturan ${M.FW15[k] + 1}: ${M.RULES15[M.FW15[k]][0]}`]]; } },
  hostfw: { text: `Tembok api hos di sekeliling satu komputer riba, ${M.HOST15}: ia menapis trafik masuk dan keluar.`, facts: () => [['host', M.HOST15]] },
  pkts15: { text: "Paket masuk dan keluar. Yang dibenarkan melepasi (biru); yang dinafikan berhenti di tembok api (merah).", facts: s => { const k = M.fwAt(at(s, 'fw')).k; return [['result', M.RULES15[M.FW15[k]][0]]]; } },
  ioc_host: { text: "Berasaskan hos: ditemui dalam log dan tetapan konfigurasi.", facts: () => M.IOCS[0][3].map((l, i) => [`${i + 1}`, esc(l)]) },
  ioc_file: { text: "Berasaskan fail: ditemui dalam fail, biasanya boleh laksana.", facts: () => [['file', c(M.IOC_FILE.name)], ['hash', c(M.short(M.IOC_FILE.hash))], ["perisian hasad yang diketahui", M.KNOWN16.includes(M.IOC_FILE.hash) ? 'yes' : 'no']] },
  ioc_behavior: { text: "Berasaskan tingkah laku: ditemui dalam log pengesahan dan akses.", facts: () => M.IOCS[2][3].map((l, i) => [`${i + 1}`, esc(l)]) },
  dev17: { text: "Empat peranti dan sumber yang mampu diperuntukkan setiap satu untuk alat pengesanan (unit hipotesis).", facts: () => M.DEV17.map(([, nm, cap]) => [nm, cap]) },
  sig17: { text: `Alat berasaskan tandatangan: ${M.TOOLS17.signature} unit. Lebih pantas, sedikit positif palsu, lebih mudah dipintas.`, facts: () => [["berjalan pada", list(M.DEV17.filter(d => d[2] >= M.TOOLS17.signature).map(d => d[1]))]] },
  ano17: { text: `Alat berasaskan anomali: ${M.TOOLS17.anomaly} unit. Lebih banyak sumber, menangkap apa yang tiada tandatangan.`, facts: () => [["berjalan pada", list(M.DEV17.filter(d => d[2] >= M.TOOLS17.anomaly).map(d => d[1]))]] },
  log18: { text: "Log pengesahan, baris demi baris. Baris merah tergolong dalam corak serangan.", facts: s => { const n = M.authAt(at(s, 'authlog')).n, e = M.LOG18[Math.max(0, n - 1)]; return [['line', n], ['pattern', M.kindOf(e)]]; } },
  tally: { text: "Percubaan dikumpulkan mengikut IP sumber: kegagalan, akaun dicuba, saat dari yang pertama hingga yang terakhir.", facts: () => M.IP18.filter(r => r.kind !== 'normal').map(r => [r.ip, (r.users.size > 1 ? `${r.kind}: ${r.fails} gagal, ${r.users.size} akaun` : `${r.kind}: ${r.fails} gagal, 1 akaun`)]) },
};

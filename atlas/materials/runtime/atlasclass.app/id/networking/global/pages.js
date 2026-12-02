// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, address and line of output comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const C = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const arrow = p => p.join(' → ');
const N = M.NAT, B6 = M.V6, E6 = M.V6EX;
const hopTrans = M.ROUTE0.length - 1, G_R = M.NET_R;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Mengelola koneksi global kita", sub: "protokol, perutean, dan pertahanan jaringan besar",
    body: `
      <p class="lede">Pembayaran kartu di kasir toko swalayan tidak berhenti di dalam toko. Pembayaran itu keluar lewat gateway toko, melintasi router yang dijalankan penyedia layanan Internet, dan sampai ke server pembayaran; persetujuannya kembali lewat jalur yang sama.</p>
      <p>Pada gambar (sebuah toko hipotetis) permintaan itu melewati ${hopTrans} hop: ${arrow(['checkout', 'gateway', "router ISP", "router ISP", "server pembayaran"])}. Jika ada bagian jalur itu yang putus, kasir tidak bisa lagi menerima kartu.</p>
      <p>Bab ini adalah Unit 4 AP Networking, <b>Mengelola koneksi global kita</b>, unit terakhir dari empat unit kursus. Unit 1–3 bergerak keluar dari satu perangkat, ke jaringan rumah atau kantor kecil yang dipakai bersama, hingga jaringan lokal dengan banyak perangkat; Unit 4 menghubungkan jaringan-jaringan itu dengan seluruh dunia.</p>
      <p>Isinya mencakup apa yang terjadi saat jaringan rusak atau gagal (4.1), protokol serta model OSI dan TCP/IP (4.2), baris perintah dan transfer berkas yang aman (4.3), cara data berpindah antarjaringan (4.4), pemantauan dan pertahanan jaringan besar (4.5), serta perancangan untuk keandalan dan pertumbuhan dengan IPv6 dan redundansi (4.6).</p>`,
    cam: { target: [ST.open - 0.2, 0, 0.2], az: -6, el: 36, dist: 46 }, lit: 'pay0', look: {}, scene: 'open',
    fig: "Pembayaran melintasi Internet",
  },
  {
    kicker: '4.1', title: "Segitiga CIA", sub: "kerahasiaan, integritas, ketersediaan",
    body: `
      <p class="lede">Kerahasiaan, integritas, dan ketersediaan adalah dasar komunikasi jaringan yang aman dan andal, dan bersama-sama disebut <b>segitiga CIA</b>.</p>
      <p><b>Kerahasiaan</b> berarti bahwa ${M.CIA[0].means}. <b>Integritas</b> berarti bahwa ${M.CIA[1].means}. <b>Ketersediaan</b> berarti bahwa ${M.CIA[2].means}.</p>
      ${tbl(["ketika hal ini terkompromi", "bukti pembobolan"], M.CIA.map(c => [`<b>${c.name}</b>`, c.signs.join('; ')]))}
      <p>Pelanggaran terhadap segitiga ini sering terjadi <b>bersamaan</b>, dengan dampak yang lebih besar. Pada gambar, tiap pilar gagal bergiliran, lalu ketiganya sekaligus. Di toko swalayan dalam skenario unit ini, harga yang salah dan barang yang tampak habis padahal ada adalah masalah integritas; pembayaran yang tidak andal adalah masalah ketersediaan; nomor kartu yang terlihat keluar dari jaringan adalah masalah kerahasiaan.</p>
      <p>Menemukan cakupan penuh sebuah insiden berarti menyelidiki apa yang terjadi, siapa yang terdampak, dan bagaimana data atau layanan terpengaruh, dengan meninjau ${list(M.INVESTIGATE)}.</p>`,
    cam: { target: [ST.cia, 2.4, 0], az: -4, el: 12, dist: 38 }, lit: 'conf', look: {}, scene: 'cia',
    fig: "Segitiga CIA",
  },
  {
    kicker: '4.1', title: "Ketika konektivitas gagal", sub: "waktu, sistem, dan jangka panjang",
    body: `
      <p class="lede">Konektivitas jaringan menunjang tugas-tugas penting: komunikasi, akses data, dan penyampaian layanan. Ketika konektivitas tidak andal, pengguna dan karyawan bisa kehilangan akses ke sistem penting, yang menyebabkan keterlambatan, kesalahan, atau hilangnya produktivitas.</p>
      <p>Dampaknya bergantung pada <b>waktu</b> terjadinya gangguan dan <b>jenis sistem</b> yang terdampak. Gambar ini menunjukkan hari Sabtu sebuah toko hipotetis, ${M.TX_DAY} pembayaran kartu dari ${M.clock(M.HOURS.from)} sampai ${M.clock(M.HOURS.from + M.HOURS.tx.length)}. Gangguan ${M.OUT.len} jam yang sama membuat ${M.MISS_PEAK} pembayaran hilang pada jam sibuk menjelang siang (${M.clock(M.OUT.peak)}–${M.clock(M.OUT.peak + M.OUT.len)}) tetapi hanya ${M.MISS_LOW} pada malam yang sepi (${M.clock(M.OUT.low)}–${M.clock(M.OUT.low + M.OUT.len)}): gangguan pada saat aktivitas puncak berdampak lebih besar daripada pada saat penggunaan rendah.</p>
      <p>Untuk <b>infrastruktur kritis</b> seperti tanggap darurat, listrik, atau air, gangguan kapan saja dapat berakibat parah. Di sektor seperti rantai pasok pangan, layanan kesehatan, dan militer, gangguan konektivitas dapat menimbulkan akibat serius bagi fungsi maupun keselamatan publik.</p>
      <p>Gangguan yang panjang atau berulang berakibat <b>jangka panjang</b>: kerugian finansial akibat transaksi yang terlewat atau produktivitas yang menurun; kerusakan reputasi yang membuat pelanggan atau investor menjauh; dan terkikisnya kepercayaan publik, terutama untuk lembaga publik dan layanan kritis.</p>`,
    cam: { target: [ST.outage, 0.9, 0], az: -3, el: 6, dist: 34 }, lit: 'outwin', look: {}, scene: 'outage',
    fig: "Satu gangguan, dua waktu dalam sehari",
  },
  {
    kicker: '4.2', title: "Protokol yang menemukan tujuan", sub: "MAC dan ARP, IP, DHCP, DNS",
    body: `
      <p class="lede"><b>Protokol jaringan</b> menetapkan aturan yang memastikan data dikenali dan ditangani dengan benar selama transmisi. Sebagian di antaranya mengidentifikasi perangkat dan jaringan, sehingga data diarahkan ke tujuan yang benar.</p>
      ${tbl(["protokol atau alamat", "fungsinya"], [["alamat MAC dan ARP", "mengidentifikasi perangkat di jaringan lokal"], ["alamat IP", "mengidentifikasi perangkat lokal dan jarak jauh"], ['DHCP', "menetapkan alamat IP ke perangkat secara otomatis"], ['DNS', "menerjemahkan nama domain menjadi alamat IP"]])}
      <p>Gambar mengikuti sebuah laptop yang bergabung ke jaringan. <b>DHCP</b>: laptop meminta alamat, dan server DHCP (di sini router gateway) memberikan ${M.DHCP.ip}, dengan mask ${M.DHCP.mask}, gateway ${M.DHCP.gw}, dan sebuah server DNS.</p>
      <p><b>DNS</b>: pengguna mengetik ${M.DNS.name}; laptop bertanya ke server DNS, yang menjawab dengan salah satu alamat IP publik Google, seperti ${M.DNS.ip} (contoh dari kerangka kursus). Nama untuk manusia; jaringan melakukan perutean berdasarkan alamat.</p>
      <p><b>ARP</b>: untuk menyerahkan frame ke gateway, laptop memerlukan alamat MAC gateway. Laptop menyiarkan “siapa yang punya ${M.DHCP.gw}?” ke setiap perangkat di jaringan lokal, dan gateway menjawab dengan ${M.MAC.gw}.</p>`,
    cam: { target: [ST.address - 0.8, 1.2, -1.4], az: -6, el: 30, dist: 54 }, lit: 'asks', look: {}, scene: 'address',
    fig: "DHCP, DNS, dan ARP",
  },
  {
    kicker: '4.2', title: "Protokol yang mengemas dan melayani", sub: "ICMP, TCP, dan UDP; berkas, web, dan email",
    body: `
      <p class="lede">Protokol lain menetapkan bagaimana data dikemas dan diverifikasi.</p>
      <p><b>ICMP</b> melaporkan waktu transmisi dan kesalahan selama pengiriman data; alat seperti <b>ping</b> dan <b>traceroute</b> memakainya.</p>
      <p><b>TCP</b> (Transmission Control Protocol) bersifat <b>berorientasi koneksi</b>: ia melacak acknowledgement dan mengirim ulang data yang hilang. TCP dipakai saat transmisi yang lengkap dan akurat sangat penting. <b>UDP</b> (User Datagram Protocol) bersifat <b>tanpa koneksi</b>: dipakai saat kecepatan lebih penting daripada ketepatan, seperti pada streaming atau game online.</p>
      <p>Pada gambar, kedua jalur kehilangan bagian ${M.TU.lost + 1} dari ${M.TU.n}. TCP tidak menerima acknowledgement untuknya dan mengirimnya lagi; semua ${M.TU.n} tiba. UDP tidak mengirim balasan apa pun dan tidak mengirim ulang: ${M.TU.n - 1} dari ${M.TU.n} tiba, lebih cepat.</p>
      <p>Masih ada protokol lain yang memungkinkan pengguna berinteraksi dengan konten dan layanan dengan menetapkan bagaimana data diminta, dikirim, dan diterima:</p>
      ${tbl(['protocol', "dipakai untuk", 'port'], M.SERVICES)}`,
    cam: { target: [ST.proto - 0.2, 0.3, 0.2], az: -4, el: 36, dist: 44 }, lit: 'tcp', look: {}, scene: 'proto',
    fig: "TCP mengirim ulang; UDP tidak",
  },
  {
    kicker: '4.2', title: "Model OSI dan TCP/IP", sub: "lapisan, dan sebutan data di setiap lapisan",
    body: `
      <p class="lede">Model <b>OSI</b> (Open Systems Interconnection) dan <b>TCP/IP</b> menjelaskan bagaimana komputer berkomunikasi di jaringan, dan memberi bahasa bersama untuk perangkat, protokol, dan data jaringan.</p>
      <p>Model OSI mengatur protokol menjadi tujuh lapisan menurut fungsinya. Lapisan-lapisan itu sesuai dengan empat lapisan TCP/IP: OSI 1–2 dengan akses jaringan, 3 dengan internet, 4 dengan transport, dan 5–7, yang sering disebut <b>lapisan atas</b>, dengan aplikasi.</p>
      ${tbl(["lapisan OSI", 'includes', 'PDU', "lapisan TCP/IP"], M.OSI.map(([n, nm, pdu, has]) => [`${n} · ${nm}`, n >= 5 ? "lapisan atas: protokol aplikasi, seperti DNS, HTTPS" : has, pdu, M.tcpipOf(n)]))}
      <p><b>Protocol data unit</b> (PDU) adalah satu satuan informasi yang dikirim lewat jaringan: data ditambah informasi protokol yang diperlukan untuk mengirimnya. PDU berubah di setiap lapisan saat <b>dienkapsulasi</b> dengan informasi tambahan. Pada gambar, data (merah) turun melewati tumpukan lapisan pengirim: header transport membuatnya menjadi <b>segmen</b>, header jaringan menjadi <b>paket</b>, header dan trailer tautan data menjadi <b>frame</b>, dan lapisan fisik mengirimnya sebagai <b>bit</b>. Lapisan akses jaringan TCP/IP mencakup bit dan frame.</p>`,
    cam: { target: [ST.osi - 0.2, 2.3, 0.4], az: -6, el: 12, dist: 38 }, lit: 'pdu', look: {}, scene: 'osi',
    fig: "Menuruni tumpukan: enkapsulasi",
  },
  {
    kicker: '4.2', title: "Pemecahan masalah lapisan demi lapisan", sub: "bottom-up, top-down, middle-out",
    body: `
      <p class="lede">Lapisan-lapisan model OSI dan TCP/IP dapat menyusun proses pemecahan masalah. Memakai model ini mempersempit masalah ke satu lapisan, masalah kabel di lapisan fisik atau masalah firewall di lapisan transport, dan menunjukkan dari mana mulai dan apa yang diperiksa berikutnya.</p>
      ${tbl(['layer', 'includes'], M.TLAYERS.map(([a, b]) => [a, b]))}
      <p>Pendekatan mana yang dipilih bergantung pada gejalanya:</p>
      ${tbl(['approach', 'starts'], M.APPROACH.map(([a, b]) => [a, b]))}
      <p>Pada gambar, kerusakannya adalah aturan firewall, di lapisan transport. Bottom-up memeriksa ${M.checksTo(M.APPROACH[0][2])} lapisan untuk mencapainya; top-down dan middle-out, masing-masing ${M.checksTo(M.APPROACH[1][2])}. Seandainya kabel tercabut, bottom-up akan menemukannya lebih dulu. Lampu tautan yang mati menyarankan mulai dari bawah; satu aplikasi gagal sementara yang lain berfungsi menyarankan mulai dari atas.</p>`,
    cam: { target: [ST.trouble + 1.0, 2.2, 0], az: -4, el: 12, dist: 36 }, lit: 'checker', look: {}, scene: 'trouble',
    fig: "Tiga cara menelusuri lapisan",
  },
  {
    kicker: '4.3', title: "Baris perintah", sub: "path, prompt, dan direktori kerja",
    body: `
      <p class="lede"><b>GUI</b> bisa lebih intuitif, tetapi <b>CLI</b> (command line interface) membuat tugas mudah diotomatisasi dan diulang. Banyak perangkat hanya memiliki CLI: ia memakai ruang lebih kecil dan daya pemrosesan lebih sedikit daripada GUI, sehingga lebih banyak tersisa untuk tugas, aplikasi, dan penyimpanan pengguna.</p>
      <p>Di <b>Linux</b>, sebuah lokasi diawali direktori root, ${C('/')}, diikuti nama-nama direktori bersarang. Pada ${C('/home/user/Desktop')}, home adalah direktori di dalam direktori root, user ada di dalam home, dan Desktop ada di dalam user. Banyak shell menampilkan prompt dengan tanda dolar, ${C('$')}; tilde, ${C('~')}, berarti direktori home pengguna saat ini:</p>
      ${pre([`${M.prompt('/home/user/Desktop')}`, `${M.prompt(M.HOME)}`])}
      <p>Yang pertama siap menerima input di Desktop, yang kedua di direktori home pengguna. <b>Command Prompt</b>, CLI Windows yang bersifat proprietari, memulai path dengan huruf drive, seperti ${C(M.WIN.path)}, dan siap saat menampilkan tanda kurung siku kanan: ${C(M.WIN.prompt)}.</p>
      <p><b>Path absolut</b> dimulai dari root (${C('/home/user/Desktop')}); <b>path relatif</b> dimulai dari direktori kerja: dari ${C(M.HOME)}, path relatif ${C("Desktop")} berarti ${C('/home/user/Desktop')}. Pada gambar, direktori kerja (merah) berpindah saat sesi berjalan.</p>`,
    cam: { target: [ST.cli + 0.4, 1.9, 0], az: -2, el: 6, dist: 46 }, lit: 'cwd', look: {}, scene: 'cli',
    fig: "Sistem berkas dan sebuah sesi",
  },
  {
    kicker: '4.3', title: "Perintah, opsi, dan argumen", sub: "cd, ls, dir, pwd, help, dan man",
    body: `
      <p class="lede">Perintah CLI mengikuti satu sintaks: <b>perintah</b>, <b>opsi</b>, <b>argumen</b>. Perintah adalah program yang dijalankan; opsi (juga disebut switch atau flag, sering diawali tanda hubung) mengubah cara kerjanya atau keluarannya; argumen menyatakan apa yang dikerjakan, seperti berkas atau path.</p>
      ${tbl(['command', "fungsinya"], [[C('ls'), "menampilkan isi direktori kerja, tanpa berkas tersembunyi"], [C("ls -a"), "menampilkan semuanya, termasuk berkas dan direktori tersembunyi"], [C("ls user1"), "menampilkan isi direktori user1, tanpa berkas tersembunyi"], [C("ls -a user1"), "menampilkan isi user1, termasuk berkas tersembunyi"]])}
      <p>Untuk berpindah-pindah: ${C('cd')} mengubah direktori kerja, ${C('ls')} menampilkan isi direktori (Mac/Linux), ${C('dir')} melihat direktori (Windows), dan ${C('pwd')} menampilkan direktori kerja (Mac/Linux). Dengan ${C('cd')}:</p>
      ${tbl(['command', "pindah ke"], [[C("cd subdirectory_name"), "subdirektori dari lokasi saat ini"], [C("cd .."), "satu langkah menuju direktori root"], [C("cd ~"), "direktori home"], [C("cd /"), "direktori root"]])}
      <p>Sesi pada gambar menjalankan ${list(M.SESSION.map(s => C(s.c)))}. Nama yang diawali titik, seperti ${C('.bashrc')}, tersembunyi: nama itu hanya muncul dengan ${C('-a')}.</p>
      <p>${C('help')} memberi gambaran umum sebuah perintah; ${C('man')} memberi dokumentasi rincinya, setiap opsi dan cara pakainya.</p>`,
    cam: { target: [ST.cli + 4.6, 2.2, 0], az: -2, el: 6, dist: 28 }, lit: 'term', look: {}, scene: 'cli',
    fig: "Sebuah sesi, perintah demi perintah",
  },
  {
    kicker: '4.3', title: "Transfer berkas yang aman", sub: "SSH dan SFTP",
    body: `
      <p class="lede"><b>SSH</b> (Secure Shell) adalah protokol yang dipakai di CLI untuk terhubung dengan aman ke sistem jarak jauh. SSH mengenkripsi semua data yang dipertukarkan antara pengguna dan perangkat jarak jauh.</p>
      <p><b>SFTP</b> (Secure File Transfer Protocol) mentransfer berkas antarperangkat. SFTP memakai SSH untuk koneksinya, sehingga semua data, termasuk kredensial login, terenkripsi selama perjalanan. SSH dan SFTP sama-sama memakai <b>port ${M.SFTP.port}</b>.</p>
      <p>Sebuah sesi dimulai dengan ${C("sftp <remote_username>@<remote_hostname_or_IP_address>")}. Untuk menjangkau pengguna ${M.SFTP.user} di ${M.SFTP.host} (contoh dari kerangka kursus):</p>
      ${pre(M.SFTP_LINES.map(([, l]) => l))}
      <p>Pengguna kemudian memasukkan kata sandi; sebagai fitur keamanan, tidak ada yang ditampilkan saat kata sandi diketik. Di dalam sesi, ${C('ls')}, ${C('cd')}, dan ${C('pwd')} bekerja pada perangkat <b>jarak jauh</b>. ${C("get filename")} <b>mengunduh</b> berkas dari perangkat jarak jauh ke perangkat lokal; ${C("put filename")} <b>mengunggah</b> berkas dari perangkat lokal ke perangkat jarak jauh.</p>`,
    cam: { target: [ST.sftp, 2.2, -0.6], az: -4, el: 14, dist: 42 }, lit: 'tunnel', look: {}, scene: 'sftp',
    fig: "Sesi SFTP lewat SSH",
  },
  {
    kicker: '4.4', title: "Keluar dari jaringan lokal", sub: "gateway bawaan dan NAT",
    body: `
      <p class="lede">Untuk mengalamatkan data, host pengirim membandingkan alamat IPv4 dan subnet mask miliknya dengan milik tujuan. Jika tujuan berada di <b>jaringan yang berbeda</b>, data dikirim ke <b>gateway bawaan</b> dan harus melewati satu router atau lebih.</p>
      <p>Laptop pada gambar adalah ${N.priv} dengan mask ${N.mask}: jaringannya adalah ${M.netOf(N.priv, N.mask)}. Server web, ${N.server}, berada di jaringan ${M.netOf(N.server, N.mask)}, jaringan yang berbeda, sehingga paket dikirim ke gateway, ${N.gw}. Paket untuk ${N.peer} (jaringan ${M.netOf(N.peer, N.mask)}) akan langsung dikirim ke sana.</p>
      <p><b>Network address translation</b> (NAT) memungkinkan perangkat internal dengan alamat IP privat mengirim data ke, dan menerima data dari, perangkat eksternal. Gateway mengganti alamat sumber setiap paket keluar dengan satu alamat eksternalnya, sehingga banyak perangkat berbagi satu alamat IP publik. NAT menghemat alamat publik dan menambah satu lapisan keamanan.</p>
      <p>Pada contoh kerangka kursus, router mengganti ${N.priv} dengan alamat publiknya ${N.pub} saat lalu lintas keluar. Balasan server web dialamatkan ke ${N.pub}, dan router menerjemahkan tujuan kembali menjadi ${N.priv} untuk mengantarkannya ke perangkat yang tepat.</p>`,
    cam: { target: [ST.nat + 0.2, 0.6, 0], az: -4, el: 34, dist: 49 }, lit: 'natpk', look: {}, scene: 'nat',
    fig: "NAT di gateway",
  },
  {
    kicker: '4.4', title: "Tabel perutean dan metrik", sub: "metrik terendah menang",
    body: `
      <p class="lede">Router dan switch yang mampu melakukan perutean memakai <b>tabel perutean</b> untuk memutuskan ke mana paket dikirim: tabel itu mencantumkan jaringan yang dikenal dan jalur terbaik ke masing-masing. <b>Hop</b> adalah setiap peneruskan dari satu router ke router lain; yang pertama melewati gateway, berikutnya sering melewati router yang dijalankan ISP. Di jaringan tujuan, router terakhir mengantarkan paket ke perangkat melalui alamat IP privatnya.</p>
      <p>Sebuah entri tabel perutean berisi alamat dan subnet mask jaringan tujuan, alamat hop berikutnya, antarmuka fisik menuju hop berikutnya, dan <b>metrik</b>: ukuran biaya, seperti jumlah hop atau waktu. Pada gambar, R1 memiliki dua rute ke ${M.DEST.net}/${M.prefix(M.DEST.mask)}: lewat R2 (metrik ${M.metricVia('R2', M.COST)}) dan lewat R3 (metrik ${M.metricVia('R3', M.COST)}). Metrik yang lebih rendah menang: ${arrow(M.BEST.p)}.</p>
      <p>Rute diatur secara <b>statis</b> atau <b>dinamis</b> oleh protokol perutean, yang menetapkan bagaimana router berkomunikasi dan memilih jalur. Metrik mencerminkan kondisi seperti jarak, kecepatan, atau bandwidth, dan berubah seiring waktu karena kemacetan, kegagalan, atau kecepatan tautan. Ketika R3–R5 macet, metriknya naik menjadi ${M.JAM.cost}, rute lewat R3 berbiaya ${M.metricVia('R3', M.COST_JAM)}, dan lalu lintas berpindah ke ${arrow(M.BEST_JAM.p)}.</p>
      ${tbl(['protocol', "memilih berdasarkan"], [['RIP', "jumlah hop: jumlah router paling sedikit antara sumber dan tujuan"], ['OSPF', "kecepatan tautan dan bandwidth, mengalihkan rute sesuai kebutuhan agar memakai jalur terpendek"], ['BGP', "merutekan paket antarbagian besar Internet yang dioperasikan ISP"], ['IS-IS', "status tautan, untuk menghitung jalur yang paling andal"]])}
      <p>Protokol yang berbeda menghitung metrik dengan cara berbeda: RIP, yang menghitung hop, akan selalu mengirim lalu lintas ini ${arrow(M.FEWEST)} (${M.FEWEST.length - 1} hop).</p>`,
    cam: { target: [ST.rtable + 0.6, 1.4, -0.8], az: -4, el: 28, dist: 53 }, lit: 'rtab', look: {}, scene: 'rtable',
    fig: "Sebuah tabel perutean; sebuah metrik berubah",
  },
  {
    kicker: '4.4', title: "Menelusuri sebuah rute", sub: "traceroute dan tracert",
    body: `
      <p class="lede"><b>traceroute</b> (Mac/Linux) dan <b>tracert</b> (Windows) adalah alat baris perintah yang menunjukkan jalur sebuah paket dari jaringan sumber ke jaringan tujuan, berdasarkan alamat IPv4 setiap hop.</p>
      <p>Setiap baris keluaran adalah satu hop: alamat IP atau nama domainnya dan waktu respons ke sana (di sini, tiga percobaan).</p>
      ${pre([`traceroute ke ${M.TRACE.dest} (${M.TRACE.dest}), maksimum 30 hop`, ...M.HOPS.map((_, i) => M.traceLine(i, false))])}
      <p>Keluaran ini dapat dipakai untuk <b>menghitung hop</b> (${M.HOPS.length} di sini), menemukan <b>penundaan</b>, dan menemukan <b>titik kegagalan</b>. Waktu respons melonjak sekitar ${M.BIG_JUMP[1].toFixed(1)} ms pada hop ${M.BIG_JUMP[0]}: penundaannya ada pada tautan antara hop ${M.BIG_JUMP[0] - 1} dan ${M.BIG_JUMP[0]} (mungkin tautan jarak jauh). Pada putaran kedua di gambar, sebuah tautan gagal setelah hop ${M.TRACE.fail}: hop ${M.TRACE.fail} masih menjawab, dan setiap baris sesudahnya adalah ${C('* * *')}, tanpa balasan. Kegagalan berada tepat setelah hop terakhir yang menjawab.</p>`,
    cam: { target: [ST.trace, 2.0, -0.6], az: -4, el: 20, dist: 51 }, lit: 'tout', look: {}, scene: 'trace',
    fig: "traceroute, hop demi hop",
  },
  {
    kicker: '4.5', title: "Ancaman di dalam jaringan terkelola", sub: "penyalahgunaan, akses fisik, pergerakan lateral",
    body: `
      <p class="lede">Tidak semua ancaman datang dari luar. Dalam jaringan besar yang terkelola, dampak tiga ancaman umum adalah:</p>
      <p><b>Penyalahgunaan oleh pengguna.</b> Akses tanpa izin, data yang terbuka, atau layanan yang terganggu dapat berasal dari penyalahgunaan yang tidak disengaja maupun disengaja: orang mengakses sumber daya di luar perannya, salah menangani data, atau tidak mengikuti prosedur yang aman.</p>
      <p><b>Akses fisik.</b> Seseorang yang masuk ke area aman dapat menjangkau perangkat yang terhubung ke jaringan secara langsung, mencuri data, atau merusak peralatan. <b>Tailgating</b>, <b>piggybacking</b>, dan pencurian laptop dan server melewati kontrol akses fisik serta menaikkan risiko kompromi dari dalam.</p>
      <p><b>Pergerakan lateral.</b> Ketika musuh atau perangkat lunak berbahaya berpindah-pindah di dalam jaringan, hasilnya bisa berupa kompromi data yang meluas, layanan mati, atau hilangnya kendali administratif. Hal ini lebih mungkin terjadi pada jaringan tersegmentasi atau besar yang tidak memiliki pemantauan internal, batas kontrol akses, atau penahanan.</p>
      <p>Pada gambar, satu komputer yang terinfeksi menyebar ke semua ${M.LAT.n} di jaringan datar. Setelah dibagi menjadi dua segmen di balik firewall, infeksi yang sama berhenti di ${M.LAT.seg}: <b>segmentasi</b> membatasi akses antarkelompok perangkat dan membatasi pergerakan lateral.</p>`,
    cam: { target: [ST.threat + 1.2, 0.4, 0], az: -4, el: 42, dist: 53 }, lit: 'fw', look: {}, scene: 'threat',
    fig: "Pergerakan lateral, ditahan",
  },
  {
    kicker: '4.5', title: "Memilih kontrol keamanan", sub: "kebijakan, kontrol fisik, akses",
    body: `
      <p class="lede">Organisasi menggabungkan <b>kontrol keamanan</b> untuk mengurangi dampak berbagai kerentanan. Administrator menimbang kemungkinan dan dampak tiap ancaman lalu memilih kontrol yang hemat biaya, dapat diskalakan, dan sesuai dengan lingkungan yang dikelola.</p>
      <p><b>Kebijakan dan prosedur</b> mengurangi kerentanan terkait pengguna dengan menetapkan perilaku yang dapat diterima dan menstandarkan cara sistem dan data dipakai, sehingga mengurangi kesalahan konfigurasi, salah penanganan, dan akses tidak semestinya:</p>
      ${tbl(['policy', 'defines'], M.POLICIES)}
      <p><b>Kontrol fisik</b> mengurangi dampak akses langsung ke perangkat: pagar, kamera, dan penjagaan di lokasi untuk mencegahnya; pembaca kartu dan vestibul kontrol akses untuk mengatur masuknya orang; perangkat dikunci di ruangan aman atau lemari server; kunci kabel pada desktop dan laptop; serta staf yang dilatih mengenali dan menanggapi rekayasa sosial.</p>
      <p><b>Terhadap akses tanpa izin:</b> kebijakan kata sandi yang kuat dan pengaturan penguncian akun; prinsip <b>hak istimewa paling sedikit</b> (least privilege); segmentasi antarkelompok perangkat untuk membatasi pergerakan lateral; firewall untuk memblokir lalu lintas tanpa izin ke sistem yang dilindungi; dan pemantauan jaringan untuk mendeteksi serta memberi peringatan tentang aktivitas mencurigakan.</p>`,
    cam: { target: [ST.threat + 4.8, 0.4, 0], az: -4, el: 40, dist: 40 }, lit: 'segd', look: {}, scene: 'threat',
    fig: "Firewall di antara segmen",
  },
  {
    kicker: '4.5', title: "Membaca log IDS dan IPS", sub: "ancaman, dan masalah yang bukan serangan",
    body: `
      <p class="lede">Alat <b>IDS</b> (intrusion detection system) dan <b>IPS</b> (intrusion prevention system) memantau dan menganalisis lalu lintas untuk mencari tanda perilaku mencurigakan atau berbahaya. IDS memantau lalu lintas dan <b>menghasilkan peringatan</b> saat mendeteksi ancaman; IPS memeriksa lalu lintas dan dapat langsung <b>memblokir</b> lalu lintas yang mencurigakan.</p>
      <p>Pada gambar, IDS mengamati salinan lalu lintas dan memberi peringatan pada setiap paket berbahaya; IPS, yang berada di jalur lalu lintas, menghentikannya.</p>
      <p>Meninjau log keduanya secara rutin menangkap aktivitas mencurigakan lebih awal, untuk respons yang lebih cepat, serta membantu menyempurnakan kebijakan keamanan dan mengurangi peringatan palsu. Sebuah log hipotetis:</p>
      ${pre(M.LOG.map(([t, l, m]) => `${t}  ${l.padEnd(5)}  ${m}`))}
      ${tbl(["indikator ancaman keamanan", "indikator masalah kinerja atau konfigurasi"], [["percobaan login gagal berulang", "lonjakan mendadak pada volume lalu lintas atau laju paket"], ["percobaan akses di luar jam kerja", "paket sering hilang atau kesalahan timeout"], ["koneksi ke alamat IP berbahaya yang dikenal", "penyalahgunaan protokol atau perilaku layanan yang tak terduga"], ["peringatan untuk tanda tangan malware atau berkas mencurigakan", "koneksi gagal berulang atau layanan terganggu"], ["pemindaian jaringan tanpa izin", '']])}
      <p>${M.LOG.filter(l => l[3] === 'threat').length} baris pertama menunjukkan penyerang (merah); ${M.LOG.filter(l => l[3] === 'performance').length} baris terakhir menunjukkan masalah teknis, belum tentu disebabkan siapa pun, yang tetap memengaruhi ketersediaan dan keandalan (biru).</p>`,
    cam: { target: [ST.ids, 1.8, -0.4], az: -4, el: 22, dist: 51 }, lit: 'ipswall', look: {}, scene: 'ids',
    fig: "IDS memberi peringatan; IPS memblokir",
  },
  {
    kicker: '4.5', title: "Mengonfigurasi VLAN", sub: "rencana, ID, port, dan pemeriksaan",
    body: `
      <p class="lede"><b>VLAN</b> (virtual LAN) memisahkan perangkat secara logis ke dalam kelompok terisolasi menurut departemen, peran pengguna, atau jenis perangkat. VLAN membatasi lalu lintas broadcast, mengurangi kemacetan, dan membantu membatasi akses ke sistem sensitif. Perangkat di VLAN yang berbeda tidak dapat berkomunikasi kecuali perutean diaktifkan.</p>
      <p>Mengonfigurasinya dimulai dengan <b>rencana segmentasi</b> yang mengelompokkan pengguna atau perangkat menurut fungsi atau tingkat keamanan. Setiap VLAN mendapat <b>VLAN ID</b> yang unik dan dapat diberi nama. Perangkat bergabung ke VLAN dengan terhubung ke port switch yang dikonfigurasi dengan ID-nya. Contoh rumah dari kerangka kursus:</p>
      ${tbl(['VLAN', 'ports', 'devices'], M.VLANS.map(([id, , ps, d]) => [id, `${ps[0]}–${ps[ps.length - 1]}`, d]))}
      <p><b>Access port</b> menghubungkan satu perangkat ke satu VLAN; <b>trunk port</b> membawa lalu lintas dari banyak VLAN antarswitch atau router. Pada switch, lewat CLI atau GUI: buat VLAN, beri ID, dan tetapkan port-nya; perangkat di port tersebut bergabung secara otomatis.</p>
      <p>Untuk memverifikasi: perangkat di VLAN yang sama seharusnya saling menjangkau, dan perangkat di VLAN berbeda hanya jika perutean dikonfigurasi, yang diuji oleh ${C('ping')} dan ${C('traceroute')}; ${C("show vlan brief")} menampilkan setiap VLAN beserta port-nya. Pada gambar, sebuah broadcast dari setiap VLAN secara bergiliran hanya menjangkau port miliknya sendiri.</p>`,
    cam: { target: [ST.vlan, 2.0, 0], az: -4, el: 22, dist: 46 }, lit: 'bcast', look: {}, scene: 'vlan',
    fig: "Empat VLAN pada satu switch",
  },
  {
    kicker: '4.6', title: "IPv6", sub: "128 bit, ditulis singkat",
    body: `
      <p class="lede"><b>IPv6</b> dibuat untuk mendukung pertumbuhan pesat perangkat yang terhubung ke internet dan untuk mengatasi habisnya ruang alamat IPv4 yang diperkirakan.</p>
      <p>Alamat IPv6 memiliki <b>${B6.bits} bit</b>, biasanya dikelompokkan sebagai <b>${B6.hextets} hekstet</b> masing-masing ${B6.per} bit, ditulis dalam heksadesimal dan dipisahkan titik dua. Itu memungkinkan 2<sup>${B6.bits}</sup> ≈ ${M.sci(M.SPACE6)} alamat, cukup agar setiap perangkat memiliki alamat unik global yang dapat dirutekan; 32 bit IPv4 hanya memungkinkan 2<sup>32</sup> = ${Number(M.SPACE4).toLocaleString('en-US')}.</p>
      <p>Bentuk <b>terkompresi</b> menghilangkan nol di depan pada setiap hekstet dan mengganti deretan hekstet yang semuanya nol dengan dua titik dua, ${C('::')} (hanya sekali dalam satu alamat, jika tidak alamat tidak bisa dibaca kembali). Contoh dari kerangka kursus:</p>
      ${tbl(['full', 'compressed'], E6.map(a => [C(a), C(M.compress(a))]))}
      <p>Pada gambar, setiap alamat kehilangan nol di depannya, lalu deretan nolnya (merah) menutup menjadi ${C('::')}. IPv6 juga mengirim data lebih efisien daripada IPv4, berkat header dan proses perutean yang disederhanakan.</p>`,
    cam: { target: [ST.ipv6, 1.6, 0], az: -2, el: 4, dist: 32 }, lit: 'zrun', look: {}, scene: 'ipv6',
    fig: "Sebuah alamat IPv6, dikompresi",
  },
  {
    kicker: '4.6', title: "Merancang untuk keandalan", sub: "redundansi, pemantauan, kontrol, patch",
    body: `
      <p class="lede"><b>Redundansi</b> meningkatkan keandalan dengan menyiapkan solusi cadangan jika sistem utama gagal.</p>
      <p>Strategi umum: daya cadangan lewat generator atau <b>UPS</b>; router dan switch sekunder; internet seluler atau satelit saat ISP utama mengalami gangguan; dan pencadangan data kritis secara rutin. Pada gambar, router utama gagal dan router sekunder membawa lalu lintas (biru); ISP mati dan tautan seluler membawanya; listrik padam dan UPS menjaga semuanya tetap berjalan.</p>
      <p>Alat <b>pemantauan dan peringatan</b> membantu menjamin ketersediaan dengan mendeteksi kegagalan atau aktivitas mencurigakan dengan cepat: setiap kegagalan pada gambar memunculkan peringatan.</p>
      <p><b>Kontrol keamanan</b> seperti firewall, sistem pencegahan intrusi, dan kontrol akses mengurangi risiko gangguan akibat serangan atau kesalahan konfigurasi.</p>
      <p>Menerapkan dan mendokumentasikan <b>pembaruan dan patch perangkat lunak</b> mengurangi risiko kegagalan, dan mempersingkat waktu pemulihan jika terjadi gangguan.</p>`,
    cam: { target: [ST.redund + 0.2, 0.8, 0], az: -4, el: 34, dist: 51 }, lit: 'flow', look: {}, scene: 'redund',
    fig: "Cadangan yang mengambil alih",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  net0: { text: "Jaringan sebuah toko (terminal kasir, server inventaris, gateway) yang terhubung ke router ISP dan, melalui router itu, ke server pembayaran.", facts: () => [['devices', Object.keys(M.NET0.at).length], ['route', `${M.ROUTE0.length - 1} hops`]] },
  pay0: { text: "Pembayaran kartu keluar (merah) dan persetujuan kembali (biru), router demi router.", facts: () => [["hop setiap arah", M.ROUTE0.length - 1]] },
  conf: { text: `Kerahasiaan: ${M.CIA[0].means}.`, facts: () => M.CIA[0].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  integ: { text: `Integritas: ${M.CIA[1].means}.`, facts: () => M.CIA[1].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  avail: { text: `Ketersediaan: ${M.CIA[2].means}.`, facts: () => M.CIA[2].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  triad: { text: "Komunikasi jaringan yang aman dan andal bertumpu pada ketiganya. Pelanggaran sering terjadi bersamaan, dengan dampak lebih besar.", facts: s => { const c = M.ciaAt(at(s, 'cia')); return [["rusak sekarang", c.on > 0.5 ? (c.k === 3 ? "ketiganya" : M.CIA[c.k].name) : 'none']]; } },
  txbars: { text: "Pembayaran kartu per jam di sebuah toko hipotetis pada hari Sabtu.", facts: () => [["sehari penuh", M.TX_DAY], ["jam tersibuk", `${M.clock(M.HOURS.from + M.HOURS.tx.indexOf(Math.max(...M.HOURS.tx)))}, ${Math.max(...M.HOURS.tx)}`]] },
  outwin: { text: `Gangguan ${M.OUT.len} jam yang sama pada dua waktu. Waktu mengubah dampaknya.`, facts: () => [[`at ${M.clock(M.OUT.peak)}`, `${M.MISS_PEAK} missed`], [`at ${M.clock(M.OUT.low)}`, `${M.MISS_LOW} missed`]] },
  lan1: { text: "Sebuah jaringan lokal (laptop, ponsel, gateway yang juga server DHCP) dan server DNS di Internet.", facts: () => [['gateway', M.DHCP.gw], ["server DNS", M.DHCP.dns]] },
  asks: { text: "DHCP memberikan alamat; DNS mengubah nama menjadi alamat; ARP mencari alamat MAC yang cocok dengan alamat IP lokal.", facts: s => { const a = M.addressAt(at(s, 'address')); return [['now', M.ADDR_STEPS[a.k][0]], ['', M.ADDR_STEPS[a.k][1]]]; } },
  card: { text: "Apa yang dipelajari laptop, langkah demi langkah.", facts: () => [["alamat IP", M.DHCP.ip], [M.DNS.name, M.DNS.ip], ["MAC gateway", M.MAC.gw]] },
  lanes2: { text: `Setiap jalur: pengirim, tautan, dan penerima. Bagian ${M.TU.lost + 1} hilang di keduanya.`, facts: () => [['pieces', M.TU.n]] },
  tcp: { text: "TCP: berorientasi koneksi. Setiap segmen di-acknowledge; yang hilang dikirim ulang. Untuk transfer yang lengkap dan akurat.", facts: () => [['delivered', `${M.TU.n} of ${M.TU.n}`], ["selesai pada", `${M.TCP_DONE.toFixed(1)} s`]] },
  udp: { text: "UDP: tanpa koneksi. Tidak ada yang di-acknowledge atau dikirim ulang. Untuk kecepatan: streaming, game online.", facts: () => [['delivered', `${M.TU.n - 1} of ${M.TU.n}`], ["selesai pada", `${M.UDP_DONE.toFixed(1)} s`]] },
  osi: { text: "Model OSI: tujuh lapisan, disusun menurut fungsi.", facts: () => M.OSI.map(([n, nm, pdu]) => [`${n} ${nm}`, pdu]) },
  tcpip: { text: "Model TCP/IP: empat lapisan. Akses jaringan adalah OSI 1–2; internet, 3; transport, 4; aplikasi, 5–7.", facts: () => M.TCPIP.map(([nm, , pdu]) => [nm, pdu]) },
  pdu: { text: "Protocol data unit: dibungkus dengan header di lapisan transport, jaringan, dan tautan data (dan trailer di tautan data), lalu dikirim sebagai bit.", facts: s => { const o = M.osiAt(at(s, 'osi')); return [['layer', `${o.layer} · ${M.OSI[o.layer - 1][1]}`], ['PDU', M.OSI[o.layer - 1][2]]]; } },
  tstack: { text: "Apa yang ada di setiap lapisan, dari kabel di dasar hingga perangkat lunak di puncak.", facts: () => M.TLAYERS.map(([a, b]) => [a, b]) },
  checker: { text: "Pemeriksaan bergerak satu lapisan demi satu, sesuai urutan pendekatannya, sampai menemukan kerusakan.", facts: s => { const t = M.troubleAt(at(s, 'trouble')); return [['approach', M.APPROACH[t.k][0]], ["lapisan diperiksa sampai kerusakan", M.checksTo(M.APPROACH[t.k][2])]]; } },
  fs: { text: "Sistem berkas Linux: direktori root, /, dan direktori yang bersarang di dalamnya. Nama yang diawali titik tersembunyi.", facts: () => [["direktori home", M.HOME], ["tersembunyi di sini", '.bashrc, .profile']] },
  cwd: { text: "Direktori kerja: tempat perintah dijalankan, dan tempat path relatif dimulai.", facts: s => { const c = M.cliAt(at(s, 'cli')), S = M.SESSION[c.k]; return [['now', c.move > 0.5 ? S.after : S.before]]; } },
  term: { text: "Terminal: prompt yang menampilkan direktori kerja, perintah yang diketik, dan keluarannya.", facts: s => { const c = M.cliAt(at(s, 'cli')); return [['command', M.SESSION[c.k].c], ['output', M.SESSION[c.k].out || "tidak ada: prompt berubah"]]; } },
  ends: { text: `Perangkat lokal, dan host jarak jauh ${M.SFTP.host}.`, facts: () => [['user', M.SFTP.user], ["home jarak jauh", M.SFTP.home]] },
  tunnel: { text: "Koneksi SSH: semua data, termasuk kredensial, dienkripsi di antara keduanya.", facts: () => [['port', M.SFTP.port], ["digunakan oleh", "SSH dan SFTP"]] },
  files: { text: "get mengunduh dari perangkat jarak jauh ke perangkat lokal; put mengunggah dari lokal ke jarak jauh.", facts: () => [['get', M.SFTP.get], ['put', M.SFTP.put]] },
  term2: { text: "Sesi SFTP, diketik di CLI lokal. Kata sandi tidak ditampilkan saat diketik.", facts: () => [['connect', `sftp ${M.SFTP.user}@${M.SFTP.host}`]] },
  lan2: { text: `Sebuah jaringan rumah, ${M.netOf(N.priv, N.mask)}/${M.prefix(N.mask)}, di balik gateway dengan satu alamat publik.`, facts: () => [['private', `${N.priv}, ${N.peer}`], ['public', N.pub]] },
  natpk: { text: "Untuk lalu lintas keluar, gateway mengganti alamat sumber privat dengan alamat publiknya; untuk lalu lintas masuk, gateway menerjemahkan tujuan kembali.", facts: s => { const n = M.natAt(at(s, 'nat')); return [['now', n.back > 0 ? `balasan ke ${N.pub} → ${N.priv}` : `dari ${N.priv} → ${N.pub}`]]; } },
  rnet: { text: "Router yang dihubungkan oleh tautan, masing-masing dengan metrik. Metrik lebih rendah berarti rute lebih efisien.", facts: () => G_R.links.filter(([, b]) => b !== 'D').map(([a, b]) => [`${a}–${b}`, M.COST[M.ekey(a, b)]]) },
  rpath: { text: "Rute dengan total metrik terendah. Rute ini berubah saat metriknya berubah.", facts: s => { const r = M.rtableAt(at(s, 'rtable')), b = r.jam ? M.BEST_JAM : M.BEST; return [['route', arrow(b.p)], ['metric', b.cost]]; } },
  rtab: { text: "Tabel perutean R1: dua entri untuk jaringan tujuan yang sama. Yang bermetrik lebih rendah dipakai.", facts: s => { const j = M.rtableAt(at(s, 'rtable')).jam, c = j ? M.COST_JAM : M.COST; return [["lewat R2", M.metricVia('R2', c)], ["lewat R3", M.metricVia('R3', c)]]; } },
  hops: { text: "Jalur dari komputermu: gateway, router ISP, tujuan.", facts: () => [['hops', M.HOPS.length]] },
  tfail: { text: `Tautan yang gagal setelah hop ${M.TRACE.fail}: hop di luarnya tidak pernah menjawab.`, facts: () => [["hop terakhir yang menjawab", `${M.TRACE.fail}: ${M.HOPS[M.TRACE.fail - 1][0]}`]] },
  tout: { text: "Keluaran traceroute: satu baris per hop, berisi alamat dan tiga waktu respons.", facts: () => [['hops', M.HOPS.length], ["lonjakan terbesar", `hop ${M.BIG_JUMP[0]}, +${M.BIG_JUMP[1].toFixed(1)} ms`]] },
  flat: { text: "Jaringan datar: tidak ada yang di dalamnya menghentikan perangkat terkompromi menjangkau perangkat lain.", facts: s => [['compromised', `${M.infected(at(s, 'threat'), false)} of ${M.LAT.n}`]] },
  segd: { text: "Perangkat yang sama dalam dua segmen, dengan batas kontrol akses di antaranya.", facts: s => [['compromised', `${M.infected(at(s, 'threat'), true)} of ${M.LAT.n}`]] },
  fw: { text: "Firewall di antara segmen memblokir lalu lintas tanpa izin, menahan kompromi.", facts: () => [['limits', "pergerakan lateral"]] },
  line: { text: "Lalu lintas dari Internet ke switch jaringan.", facts: () => [['packets', M.STREAM.n], ['malicious', M.STREAM.bad.length]] },
  idsbox: { text: "IDS memantau lalu lintas dan menghasilkan peringatan saat mendeteksi ancaman. IDS tidak menghentikan lalu lintas.", facts: () => [['action', 'alert']] },
  ipswall: { text: "IPS memeriksa lalu lintas di jalurnya dan dapat langsung memblokir lalu lintas yang mencurigakan.", facts: () => [['action', 'block']] },
  stream: { text: "Paket: normal (kertas) dan berbahaya (merah).", facts: () => [['malicious', M.STREAM.bad.map(i => `packet ${i + 1}`).join(', ')]] },
  log: { text: "Baris log: indikator ancaman (merah) dan masalah kinerja atau konfigurasi (biru).", facts: () => [['threat', M.LOG.filter(l => l[3] === 'threat').length], ['performance', M.LOG.filter(l => l[3] === 'performance').length]] },
  switch: { text: `Sebuah switch dengan ${M.PORTS} access port, masing-masing dikonfigurasi dengan VLAN ID.`, facts: () => M.VLANS.map(([id, nm, ps]) => [`VLAN ${id} ${nm}`, `ports ${ps.join(', ')}`]) },
  vdevs: { text: "Perangkat dikelompokkan menurut fungsi: kantor, pintar dan IoT, media, keluarga.", facts: () => M.VLANS.map(([id, , , d]) => [`VLAN ${id}`, d]) },
  bcast: { text: "Sebuah broadcast hanya menjangkau port di VLAN pengirim.", facts: s => { const v = M.vlanAt(at(s, 'vlan')); return [["dari port", v.from], ['VLAN', M.vlanOf(v.from)]]; } },
  vbrief: { text: "show vlan brief: setiap VLAN, nama dan statusnya, serta port-nya.", facts: () => [['VLANs', M.VLANS.length]] },
  hextets: { text: `${B6.hextets} hekstet masing-masing ${B6.per} bit, dalam heksadesimal.`, facts: s => { const v = M.ipv6At(at(s, 'ipv6')); return [['full', E6[v.k]], ['compressed', M.compress(E6[v.k])]]; } },
  zrun: { text: "Deretan hekstet nol terpanjang, diganti dengan :: (sekali per alamat).", facts: () => [['addresses', `2^${B6.bits}`]] },
  rnet2: { text: "Sebuah switch, dua router, dua jalan menuju Internet.", facts: () => [['routers', 2], ["jalan keluar", 2]] },
  ups: { text: "Uninterruptible power supply: daya cadangan saat listrik PLN padam.", facts: s => [['power', M.redundAt(at(s, 'redund')).k === 3 ? "dari UPS" : 'mains']] },
  failpt: { text: "Bagian yang gagal pada tahap putaran ini.", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['stage', M.FAILS[r.k][0]], ["yang mengambil alih", M.FAILS[r.k][1]]]; } },
  flow: { text: "Lalu lintas dari jaringan ke Internet: merah di jalur biasa, biru di jalur cadangan.", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['route', arrow(M.RED_ROUTES[r.k])]]; } },
};

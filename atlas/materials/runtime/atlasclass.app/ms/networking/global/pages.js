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
    kicker: "Bab 4", title: "Mengurus sambungan global kita", sub: "protokol, penghalaan dan mempertahankan rangkaian besar",
    body: `
      <p class="lede">Bayaran kad di kaunter bayaran sebuah kedai runcit tidak kekal di dalam kedai. Ia keluar melalui get laluan kedai, merentasi penghala yang dikendalikan oleh penyedia perkhidmatan Internet, dan sampai ke pelayan pembayaran; kelulusan kembali melalui laluan yang sama.</p>
      <p>Dalam rajah (sebuah kedai andaian), permintaan itu mengambil ${hopTrans} lompatan: ${arrow(['checkout', 'gateway', "penghala ISP", "penghala ISP", "pelayan pembayaran"])}. Jika mana-mana bahagian laluan itu terputus, kaunter bayaran berhenti menerima kad.</p>
      <p>Bab ini ialah Unit 4 AP Rangkaian, <b>Mengurus Sambungan Global Kita</b>, unit terakhir daripada empat unit kursus ini. Unit 1–3 bergerak ke luar daripada satu peranti, kepada rangkaian rumah atau pejabat kecil yang dikongsi, kepada rangkaian setempat dengan banyak peranti; Unit 4 menghubungkan rangkaian-rangkaian itu dengan seluruh dunia.</p>
      <p>Ia merangkumi apa yang berlaku apabila rangkaian rosak atau gagal (4.1), protokol serta model OSI dan TCP/IP (4.2), baris arahan dan pemindahan fail yang selamat (4.3), cara data bergerak antara rangkaian (4.4), pemantauan dan pertahanan rangkaian besar (4.5), dan reka bentuk untuk kebolehpercayaan dan pertumbuhan dengan IPv6 dan redundansi (4.6).</p>`,
    cam: { target: [ST.open - 0.2, 0, 0.2], az: -6, el: 36, dist: 46 }, lit: 'pay0', look: {}, scene: 'open',
    fig: "Bayaran merentasi Internet",
  },
  {
    kicker: '4.1', title: "Segi tiga CIA", sub: "kerahsiaan, integriti, ketersediaan",
    body: `
      <p class="lede">Kerahsiaan, integriti dan ketersediaan ialah asas komunikasi rangkaian yang selamat dan boleh dipercayai, dan bersama-sama dipanggil <b>segi tiga CIA</b>.</p>
      <p><b>Kerahsiaan</b> bermaksud ${M.CIA[0].means}. <b>Integriti</b> bermaksud ${M.CIA[1].means}. <b>Ketersediaan</b> bermaksud ${M.CIA[2].means}.</p>
      ${tbl(["apabila ini terjejas", "bukti pencerobohan"], M.CIA.map(c => [`<b>${c.name}</b>`, c.signs.join('; ')]))}
      <p>Pelanggaran segi tiga ini sering berlaku <b>serentak</b>, dengan kesan yang lebih besar. Dalam rajah, setiap tiang gagal satu demi satu, kemudian ketiga-tiganya serentak. Di kedai runcit dalam senario unit ini, harga yang salah dan barangan yang kononnya kehabisan stok ialah integriti; bayaran yang tidak dapat diharapkan ialah ketersediaan; nombor kad yang kelihatan keluar dari rangkaian ialah kerahsiaan.</p>
      <p>Mengetahui skop penuh sesuatu insiden bermakna menyiasat apa yang berlaku, siapa yang terjejas dan bagaimana data atau perkhidmatan terjejas, dengan menyemak ${list(M.INVESTIGATE)}.</p>`,
    cam: { target: [ST.cia, 2.4, 0], az: -4, el: 12, dist: 38 }, lit: 'conf', look: {}, scene: 'cia',
    fig: "Segi tiga CIA",
  },
  {
    kicker: '4.1', title: "Apabila ketersambungan gagal", sub: "masa, sistem dan jangka panjang",
    body: `
      <p class="lede">Ketersambungan rangkaian menyokong tugas penting: komunikasi, capaian data dan penyampaian perkhidmatan. Apabila ia tidak dapat diharapkan, pengguna dan pekerja mungkin kehilangan akses kepada sistem penting, yang membawa kepada kelewatan, ralat atau kehilangan produktiviti.</p>
      <p>Kesannya bergantung pada <b>masa</b> gangguan itu dan <b>jenis sistem</b> yang terjejas. Rajah ini menunjukkan hari Sabtu sebuah kedai andaian, ${M.TX_DAY} bayaran kad dari ${M.clock(M.HOURS.from)} hingga ${M.clock(M.HOURS.from + M.HOURS.tx.length)}. Gangguan ${M.OUT.len} jam yang sama menyebabkan ${M.MISS_PEAK} bayaran terlepas pada waktu puncak lewat pagi (${M.clock(M.OUT.peak)}–${M.clock(M.OUT.peak + M.OUT.len)}) tetapi hanya ${M.MISS_LOW} pada waktu petang yang sunyi (${M.clock(M.OUT.low)}–${M.clock(M.OUT.low + M.OUT.len)}): gangguan semasa aktiviti puncak memberi kesan lebih besar daripada gangguan semasa tempoh penggunaan rendah.</p>
      <p>Bagi <b>infrastruktur kritikal</b> seperti tindak balas kecemasan, tenaga elektrik atau air, gangguan pada bila-bila masa boleh membawa akibat yang teruk. Dalam sektor seperti rantaian bekalan makanan, penjagaan kesihatan dan ketenteraan, gangguan ketersambungan boleh menyebabkan akibat serius kepada fungsi atau keselamatan awam.</p>
      <p>Gangguan yang berpanjangan atau berulang membawa akibat <b>jangka panjang</b>: kerugian kewangan akibat transaksi yang terlepas atau produktiviti yang berkurang; kerosakan reputasi yang menyebabkan pelanggan atau pelabur berundur; dan hakisan kepercayaan awam, terutamanya bagi institusi awam dan perkhidmatan kritikal.</p>`,
    cam: { target: [ST.outage, 0.9, 0], az: -3, el: 6, dist: 34 }, lit: 'outwin', look: {}, scene: 'outage',
    fig: "Satu gangguan, dua waktu dalam sehari",
  },
  {
    kicker: '4.2', title: "Protokol yang mencari destinasi", sub: "MAC dan ARP, IP, DHCP, DNS",
    body: `
      <p class="lede"><b>Protokol rangkaian</b> menentukan peraturan yang memastikan data dikenali dan dikendalikan dengan betul semasa penghantaran. Sesetengahnya mengenal pasti peranti dan rangkaian, supaya data diarahkan ke destinasi yang betul.</p>
      ${tbl(["protokol atau alamat", "apa yang dilakukannya"], [["alamat MAC dan ARP", "mengenal pasti peranti dalam rangkaian setempat"], ["alamat IP", "mengenal pasti peranti setempat dan jauh"], ['DHCP', "memberikan alamat IP kepada peranti secara automatik"], ['DNS', "menterjemahkan nama domain kepada alamat IP"]])}
      <p>Rajah ini mengikuti sebuah komputer riba yang menyertai rangkaian. <b>DHCP</b>: ia meminta alamat, dan pelayan DHCP (di sini penghala get laluan) memberikan ${M.DHCP.ip}, dengan topeng ${M.DHCP.mask}, get laluan ${M.DHCP.gw} dan sebuah pelayan DNS.</p>
      <p><b>DNS</b>: pengguna menaip ${M.DNS.name}; komputer riba bertanya kepada pelayan DNS, yang menjawab dengan salah satu alamat IP awam Google, seperti ${M.DNS.ip} (contoh kerangka kursus). Nama untuk manusia; rangkaian menghala mengikut alamat.</p>
      <p><b>ARP</b>: untuk menyerahkan bingkai kepada get laluan, komputer riba memerlukan alamat MAC get laluan. Ia menyiarkan “siapa yang memiliki ${M.DHCP.gw}?” kepada setiap peranti dalam rangkaian setempat, dan get laluan menjawab dengan ${M.MAC.gw}.</p>`,
    cam: { target: [ST.address - 0.8, 1.2, -1.4], az: -6, el: 30, dist: 54 }, lit: 'asks', look: {}, scene: 'address',
    fig: "DHCP, DNS dan ARP",
  },
  {
    kicker: '4.2', title: "Protokol yang membungkus dan menyajikan", sub: "ICMP, TCP dan UDP; fail, web dan e-mel",
    body: `
      <p class="lede">Protokol lain menentukan cara data dibungkus dan disahkan.</p>
      <p><b>ICMP</b> melaporkan masa penghantaran dan ralat semasa penghantaran data; alat seperti <b>ping</b> dan <b>traceroute</b> menggunakannya.</p>
      <p><b>TCP</b> (Transmission Control Protocol) ialah <b>berorientasikan sambungan</b>: ia menjejak pengakuan dan menghantar semula data yang hilang. Ia digunakan apabila penghantaran yang lengkap dan tepat adalah penting. <b>UDP</b> (User Datagram Protocol) ialah <b>tanpa sambungan</b>: ia digunakan apabila kelajuan lebih penting daripada ketepatan, seperti dalam penstriman atau permainan dalam talian.</p>
      <p>Dalam rajah, kedua-dua lorong kehilangan keping ${M.TU.lost + 1} daripada ${M.TU.n}. TCP tidak menerima pengakuan untuknya lalu menghantarnya semula; kesemua ${M.TU.n} sampai. UDP tidak menghantar apa-apa balik dan tidak menghantar semula apa-apa: ${M.TU.n - 1} daripada ${M.TU.n} sampai, dengan lebih cepat.</p>
      <p>Masih ada protokol lain yang membolehkan pengguna berinteraksi dengan kandungan dan perkhidmatan dengan menentukan cara data diminta, dihantar dan diterima:</p>
      ${tbl(['protocol', "digunakan untuk", 'port'], M.SERVICES)}`,
    cam: { target: [ST.proto - 0.2, 0.3, 0.2], az: -4, el: 36, dist: 44 }, lit: 'tcp', look: {}, scene: 'proto',
    fig: "TCP menghantar semula; UDP tidak",
  },
  {
    kicker: '4.2', title: "Model OSI dan TCP/IP", sub: "lapisan, dan nama data pada setiap lapisan",
    body: `
      <p class="lede">Model <b>OSI</b> (Open Systems Interconnection) dan <b>TCP/IP</b> menerangkan cara komputer berkomunikasi dalam rangkaian, dan memberikan bahasa yang sama untuk peranti, protokol dan data rangkaian.</p>
      <p>Model OSI menyusun protokol kepada tujuh lapisan mengikut fungsi. Lapisan-lapisan ini sepadan dengan empat lapisan TCP/IP: OSI 1–2 dengan capaian rangkaian, 3 dengan internet, 4 dengan pengangkutan, dan 5–7, yang sering dipanggil <b>lapisan atas</b>, dengan aplikasi.</p>
      ${tbl(["lapisan OSI", 'includes', 'PDU', "lapisan TCP/IP"], M.OSI.map(([n, nm, pdu, has]) => [`${n} · ${nm}`, n >= 5 ? "lapisan atas: protokol aplikasi, seperti DNS, HTTPS" : has, pdu, M.tcpipOf(n)]))}
      <p><b>Unit data protokol</b> (PDU) ialah satu unit maklumat yang dihantar melalui rangkaian: data ditambah maklumat protokol yang diperlukan untuk menghantarnya. Ia berubah pada setiap lapisan apabila <b>dienkapsulasi</b> dengan lebih banyak maklumat. Dalam rajah, data (merah) turun melalui tindanan penghantar: pengepala pengangkutan menjadikannya <b>segmen</b>, pengepala rangkaian menjadikannya <b>paket</b>, pengepala dan pengekor pautan data menjadikannya <b>bingkai</b>, dan lapisan fizikal menghantarnya sebagai <b>bit</b>. Lapisan capaian rangkaian TCP/IP merangkumi bit dan bingkai.</p>`,
    cam: { target: [ST.osi - 0.2, 2.3, 0.4], az: -6, el: 12, dist: 38 }, lit: 'pdu', look: {}, scene: 'osi',
    fig: "Turun melalui tindanan: enkapsulasi",
  },
  {
    kicker: '4.2', title: "Menyelesaikan masalah lapisan demi lapisan", sub: "bawah ke atas, atas ke bawah, tengah ke luar",
    body: `
      <p class="lede">Lapisan model OSI dan TCP/IP boleh menstrukturkan penyelesaian masalah. Menggunakan model ini mengasingkan masalah kepada satu lapisan, masalah kabel pada lapisan fizikal atau masalah tembok pemisah pada lapisan pengangkutan, dan menunjukkan di mana hendak bermula dan apa yang perlu disemak seterusnya.</p>
      ${tbl(['layer', 'includes'], M.TLAYERS.map(([a, b]) => [a, b]))}
      <p>Pendekatan yang diambil bergantung pada gejala:</p>
      ${tbl(['approach', 'starts'], M.APPROACH.map(([a, b]) => [a, b]))}
      <p>Dalam rajah, kerosakannya ialah peraturan tembok pemisah, pada lapisan pengangkutan. Bawah ke atas menyemak ${M.checksTo(M.APPROACH[0][2])} lapisan untuk sampai kepadanya; atas ke bawah dan tengah ke luar, ${M.checksTo(M.APPROACH[1][2])} lapisan setiap satu. Jika kabel tercabut, bawah ke atas akan menemuinya dahulu. Lampu pautan yang mati mencadangkan bermula dari bawah; satu aplikasi yang gagal sementara yang lain berfungsi mencadangkan bermula dari atas.</p>`,
    cam: { target: [ST.trouble + 1.0, 2.2, 0], az: -4, el: 12, dist: 36 }, lit: 'checker', look: {}, scene: 'trouble',
    fig: "Tiga cara melalui lapisan",
  },
  {
    kicker: '4.3', title: "Baris arahan", sub: "laluan, prom dan direktori kerja",
    body: `
      <p class="lede"><b>GUI</b> mungkin lebih intuitif, tetapi <b>CLI</b> (antara muka baris arahan) memudahkan tugas diautomasikan dan diulang. Banyak peranti hanya mempunyai CLI: ia mengambil kurang ruang dan menggunakan kurang kuasa pemprosesan berbanding GUI, lalu lebih banyak ditinggalkan untuk tugas, aplikasi dan storan pengguna.</p>
      <p>Dalam <b>Linux</b>, sesuatu lokasi bermula dengan direktori akar, ${C('/')}, diikuti nama direktori bersarang. Dalam ${C('/home/user/Desktop')}, home ialah direktori dalam direktori akar, user berada dalam home, dan Desktop berada dalam user. Banyak shell memaparkan prom dengan tanda dolar, ${C('$')}; tilde, ${C('~')}, bermaksud direktori utama pengguna semasa:</p>
      ${pre([`${M.prompt('/home/user/Desktop')}`, `${M.prompt(M.HOME)}`])}
      <p>Yang pertama sedia menerima input dalam Desktop, yang kedua dalam direktori utama pengguna. <b>Command Prompt</b>, CLI proprietari Windows, memulakan laluan dengan huruf pemacu, seperti ${C(M.WIN.path)}, dan sedia apabila ia menunjukkan kurungan sudut kanan: ${C(M.WIN.prompt)}.</p>
      <p><b>Laluan mutlak</b> bermula dari akar (${C('/home/user/Desktop')}); <b>laluan relatif</b> bermula dari direktori kerja: dari ${C(M.HOME)}, laluan relatif ${C("Desktop")} bermaksud ${C('/home/user/Desktop')}. Dalam rajah, direktori kerja (merah) bergerak semasa sesi berjalan.</p>`,
    cam: { target: [ST.cli + 0.4, 1.9, 0], az: -2, el: 6, dist: 46 }, lit: 'cwd', look: {}, scene: 'cli',
    fig: "Sistem fail dan satu sesi",
  },
  {
    kicker: '4.3', title: "Arahan, pilihan dan argumen", sub: "cd, ls, dir, pwd, help dan man",
    body: `
      <p class="lede">Arahan CLI mengikut satu sintaks: <b>arahan</b>, <b>pilihan</b>, <b>argumen</b>. Arahan ialah atur cara yang dijalankan; pilihan (juga dipanggil suis atau bendera, sering bermula dengan sengkang) mengubah cara ia berfungsi atau apa yang dikeluarkannya; argumen memberikan apa yang diusahakannya, seperti fail atau laluan.</p>
      ${tbl(['command', "apa yang dilakukannya"], [[C('ls'), "menyenaraikan direktori kerja, tanpa fail tersembunyi"], [C("ls -a"), "menyenaraikan kesemuanya, termasuk fail dan direktori tersembunyi"], [C("ls user1"), "menyenaraikan direktori user1, tanpa fail tersembunyi"], [C("ls -a user1"), "menyenaraikan user1, termasuk fail tersembunyi"]])}
      <p>Untuk bergerak: ${C('cd')} menukar direktori kerja, ${C('ls')} menyenaraikan sebuah direktori (Mac/Linux), ${C('dir')} melihat sebuah direktori (Windows), dan ${C('pwd')} menunjukkan direktori kerja (Mac/Linux). Dengan ${C('cd')}:</p>
      ${tbl(['command', "berpindah ke"], [[C("cd subdirectory_name"), "subdirektori bagi lokasi semasa"], [C("cd .."), "satu langkah ke arah direktori akar"], [C("cd ~"), "direktori utama"], [C("cd /"), "direktori akar"]])}
      <p>Sesi dalam rajah menjalankan ${list(M.SESSION.map(s => C(s.c)))}. Nama yang bermula dengan titik, seperti ${C('.bashrc')}, tersembunyi: ia hanya muncul dengan ${C('-a')}.</p>
      <p>${C('help')} memberikan gambaran keseluruhan sesuatu arahan; ${C('man')} memberikan dokumentasi terperincinya, setiap pilihan dan penggunaannya.</p>`,
    cam: { target: [ST.cli + 4.6, 2.2, 0], az: -2, el: 6, dist: 28 }, lit: 'term', look: {}, scene: 'cli',
    fig: "Satu sesi, arahan demi arahan",
  },
  {
    kicker: '4.3', title: "Pemindahan fail yang selamat", sub: "SSH dan SFTP",
    body: `
      <p class="lede"><b>SSH</b> (Secure Shell) ialah protokol yang digunakan pada CLI untuk bersambung dengan selamat ke sistem jauh. Ia menyulitkan semua data yang dipertukarkan antara pengguna dan peranti jauh itu.</p>
      <p><b>SFTP</b> (Secure File Transfer Protocol) memindahkan fail antara peranti. Ia menggunakan SSH untuk sambungan, jadi semua data, termasuk bukti kelayakan log masuk, disulitkan sepanjang jalan. SSH dan SFTP kedua-duanya menggunakan <b>port ${M.SFTP.port}</b>.</p>
      <p>Sesi bermula dengan ${C("sftp <remote_username>@<remote_hostname_or_IP_address>")}. Untuk mencapai pengguna ${M.SFTP.user} pada ${M.SFTP.host} (contoh kerangka kursus):</p>
      ${pre(M.SFTP_LINES.map(([, l]) => l))}
      <p>Pengguna kemudian memasukkan kata laluan; sebagai ciri keselamatan, tiada apa-apa dipaparkan semasa ia ditaip. Dalam sesi itu, ${C('ls')}, ${C('cd')} dan ${C('pwd')} berfungsi pada peranti <b>jauh</b>. ${C("get filename")} <b>memuat turun</b> fail daripada peranti jauh ke peranti setempat; ${C("put filename")} <b>memuat naik</b> fail daripada peranti setempat ke peranti jauh.</p>`,
    cam: { target: [ST.sftp, 2.2, -0.6], az: -4, el: 14, dist: 42 }, lit: 'tunnel', look: {}, scene: 'sftp',
    fig: "Sesi SFTP melalui SSH",
  },
  {
    kicker: '4.4', title: "Meninggalkan rangkaian setempat", sub: "get laluan lalai dan NAT",
    body: `
      <p class="lede">Untuk menangani data, hos penghantar membandingkan alamat IPv4 dan topeng subnetnya sendiri dengan alamat destinasi. Jika destinasi berada pada <b>rangkaian yang berbeza</b>, data pergi ke <b>get laluan lalai</b> dan mesti melalui satu atau lebih penghala.</p>
      <p>Komputer riba dalam rajah ialah ${N.priv} dengan topeng ${N.mask}: rangkaiannya ialah ${M.netOf(N.priv, N.mask)}. Pelayan web, ${N.server}, berada pada rangkaian ${M.netOf(N.server, N.mask)}, iaitu yang berbeza, jadi paket pergi ke get laluan, ${N.gw}. Paket untuk ${N.peer} (rangkaian ${M.netOf(N.peer, N.mask)}) akan terus pergi kepadanya.</p>
      <p><b>Penterjemahan alamat rangkaian</b> (NAT) membolehkan peranti dalaman yang mempunyai alamat IP persendirian menghantar data kepada dan menerima data daripada peranti luaran. Get laluan menggantikan alamat sumber setiap paket keluar dengan satu alamat luarannya, jadi banyak peranti berkongsi satu alamat IP awam. NAT menjimatkan alamat awam dan menambah satu lapisan keselamatan.</p>
      <p>Dalam contoh kerangka kursus, penghala menggantikan ${N.priv} dengan alamat awamnya ${N.pub} semasa trafik keluar. Balasan pelayan web dialamatkan kepada ${N.pub}, dan penghala menterjemahkan destinasi itu kembali kepada ${N.priv} untuk menghantarnya ke peranti yang betul.</p>`,
    cam: { target: [ST.nat + 0.2, 0.6, 0], az: -4, el: 34, dist: 49 }, lit: 'natpk', look: {}, scene: 'nat',
    fig: "NAT pada get laluan",
  },
  {
    kicker: '4.4', title: "Jadual penghalaan dan metrik", sub: "metrik terendah menang",
    body: `
      <p class="lede">Penghala dan suis berkeupayaan penghalaan menggunakan <b>jadual penghalaan</b> untuk memutuskan ke mana paket dihantar: ia menyenaraikan rangkaian yang diketahui dan laluan terbaik ke setiap satu. <b>Lompatan</b> (hop) ialah setiap pergerakan ke hadapan dari satu penghala ke penghala lain; yang pertama melalui get laluan, yang berikutnya sering melalui penghala yang dikendalikan oleh ISP. Pada rangkaian destinasi, penghala terakhir menghantar paket kepada peranti melalui alamat IP persendiriannya.</p>
      <p>Satu entri jadual penghalaan memuatkan alamat dan topeng subnet rangkaian destinasi, alamat lompatan seterusnya, antara muka fizikal ke arah lompatan seterusnya, dan <b>metrik</b>: ukuran kos, seperti bilangan lompatan atau masa. Dalam rajah, R1 mempunyai dua laluan ke ${M.DEST.net}/${M.prefix(M.DEST.mask)}: melalui R2 (metrik ${M.metricVia('R2', M.COST)}) dan melalui R3 (metrik ${M.metricVia('R3', M.COST)}). Metrik yang lebih rendah menang: ${arrow(M.BEST.p)}.</p>
      <p>Laluan ditetapkan secara <b>statik</b> atau <b>dinamik</b> oleh protokol penghalaan, yang menentukan cara penghala berkomunikasi dan memilih laluan. Metrik mencerminkan keadaan seperti jarak, kelajuan atau lebar jalur, dan berubah dari semasa ke semasa dengan kesesakan, kegagalan atau kelajuan pautan. Apabila R3–R5 sesak, metriknya naik kepada ${M.JAM.cost}, laluan melalui R3 berharga ${M.metricVia('R3', M.COST_JAM)}, dan trafik berpindah ke ${arrow(M.BEST_JAM.p)}.</p>
      ${tbl(['protocol', "memilih mengikut"], [['RIP', "bilangan lompatan: penghala paling sedikit antara sumber dan destinasi"], ['OSPF', "kelajuan pautan dan lebar jalur, menghala semula mengikut keperluan untuk menggunakan laluan terpendek"], ['BGP', "menghalakan paket antara bahagian besar Internet yang dikendalikan oleh ISP"], ['IS-IS', "keadaan pautan, untuk mengira laluan yang paling boleh dipercayai"]])}
      <p>Protokol yang berbeza mengira metrik dengan cara yang berbeza: RIP, yang mengira lompatan, akan sentiasa menghantar trafik ini ${arrow(M.FEWEST)} (${M.FEWEST.length - 1} lompatan).</p>`,
    cam: { target: [ST.rtable + 0.6, 1.4, -0.8], az: -4, el: 28, dist: 53 }, lit: 'rtab', look: {}, scene: 'rtable',
    fig: "Jadual penghalaan; satu metrik berubah",
  },
  {
    kicker: '4.4', title: "Menjejak laluan", sub: "traceroute dan tracert",
    body: `
      <p class="lede"><b>traceroute</b> (Mac/Linux) dan <b>tracert</b> (Windows) ialah alat baris arahan yang menunjukkan laluan sesuatu paket dari rangkaian sumber ke rangkaian destinasi, mengikut alamat IPv4 setiap lompatan.</p>
      <p>Setiap baris output ialah satu lompatan: alamat IP atau nama domainnya dan masa tindak balas kepadanya (di sini, tiga percubaan).</p>
      ${pre([`traceroute to ${M.TRACE.dest} (${M.TRACE.dest}), 30 hops max`, ...M.HOPS.map((_, i) => M.traceLine(i, false))])}
      <p>Output ini boleh digunakan untuk <b>mengira lompatan</b> (${M.HOPS.length} di sini), mencari <b>kelewatan</b> dan mencari <b>titik kegagalan</b>. Masa tindak balas melonjak kira-kira ${M.BIG_JUMP[1].toFixed(1)} ms pada lompatan ${M.BIG_JUMP[0]}: kelewatan berlaku pada pautan antara lompatan ${M.BIG_JUMP[0] - 1} dan ${M.BIG_JUMP[0]} (mungkin pautan jarak jauh). Pada laluan kedua dalam rajah, sebuah pautan gagal selepas lompatan ${M.TRACE.fail}: lompatan ${M.TRACE.fail} masih menjawab, dan setiap baris selepasnya ialah ${C('* * *')}, tiada balasan. Kegagalan terletak sejurus selepas lompatan terakhir yang menjawab.</p>`,
    cam: { target: [ST.trace, 2.0, -0.6], az: -4, el: 20, dist: 51 }, lit: 'tout', look: {}, scene: 'trace',
    fig: "traceroute, lompatan demi lompatan",
  },
  {
    kicker: '4.5', title: "Ancaman di dalam rangkaian terurus", sub: "penyalahgunaan, akses fizikal, pergerakan sisi",
    body: `
      <p class="lede">Bukan semua ancaman datang dari luar. Dalam rangkaian terurus yang besar, kesan tiga ancaman biasa ialah:</p>
      <p><b>Penyalahgunaan oleh pengguna.</b> Akses tanpa kebenaran, pendedahan data atau gangguan perkhidmatan boleh berpunca daripada penyalahgunaan yang tidak disengajakan atau disengajakan: orang yang mengakses sumber di luar peranan mereka, tersalah mengendalikan data, atau tidak mengikut prosedur yang selamat.</p>
      <p><b>Akses fizikal.</b> Seseorang yang masuk ke kawasan selamat boleh mencapai peranti yang disambungkan ke rangkaian secara terus, mencuri data atau mengusik peralatan. <b>Tailgating</b>, <b>piggybacking</b> dan kecurian komputer riba serta pelayan memintas kawalan akses fizikal dan meningkatkan risiko kompromi dalaman.</p>
      <p><b>Pergerakan sisi.</b> Apabila musuh atau perisian berniat jahat bergerak merentasi rangkaian, akibatnya boleh jadi kompromi data yang meluas, gangguan perkhidmatan atau kehilangan kawalan pentadbiran. Ia lebih berkemungkinan dalam rangkaian bersegmen atau besar yang tidak mempunyai pemantauan dalaman, sempadan kawalan akses atau pengekangan.</p>
      <p>Dalam rajah, satu komputer yang dijangkiti merebak ke kesemua ${M.LAT.n} pada rangkaian rata. Apabila dipecahkan kepada dua segmen di belakang tembok pemisah, jangkitan yang sama terhenti pada ${M.LAT.seg}: <b>pensegmenan</b> mengehadkan akses antara kumpulan peranti dan mengehadkan pergerakan sisi.</p>`,
    cam: { target: [ST.threat + 1.2, 0.4, 0], az: -4, el: 42, dist: 53 }, lit: 'fw', look: {}, scene: 'threat',
    fig: "Pergerakan sisi, terkawal",
  },
  {
    kicker: '4.5', title: "Memilih kawalan keselamatan", sub: "dasar, kawalan fizikal, akses",
    body: `
      <p class="lede">Organisasi menggabungkan <b>kawalan keselamatan</b> untuk mengurangkan kesan pelbagai kelemahan. Pentadbir menimbang kebarangkalian dan kesan setiap ancaman serta memilih kawalan yang menjimatkan kos, boleh diskalakan dan sesuai untuk persekitaran terurus itu.</p>
      <p><b>Dasar dan prosedur</b> mengurangkan kelemahan berkaitan pengguna dengan menentukan tingkah laku yang boleh diterima dan menyeragamkan cara sistem dan data digunakan, sekali gus mengurangkan salah konfigurasi, salah kendali dan akses yang tidak wajar:</p>
      ${tbl(['policy', 'defines'], M.POLICIES)}
      <p><b>Kawalan fizikal</b> mengurangkan kesan akses terus kepada peranti: pagar, kamera dan keselamatan di tapak untuk menghalangnya; pembaca kad dan vestibul kawalan akses untuk mengawal kemasukan; peranti dikunci dalam bilik selamat atau kabinet pelayan; kunci kabel pada komputer meja dan komputer riba; dan kakitangan yang dilatih untuk mengenali dan bertindak balas terhadap kejuruteraan sosial.</p>
      <p><b>Terhadap akses tanpa kebenaran:</b> dasar kata laluan yang kukuh dan tetapan kunci akaun; prinsip <b>keistimewaan paling minimum</b>; pensegmenan antara kumpulan peranti untuk mengehadkan pergerakan sisi; tembok pemisah untuk menyekat trafik tanpa kebenaran daripada sistem yang dilindungi; dan pemantauan rangkaian untuk mengesan dan memberi amaran tentang aktiviti mencurigakan.</p>`,
    cam: { target: [ST.threat + 4.8, 0.4, 0], az: -4, el: 40, dist: 40 }, lit: 'segd', look: {}, scene: 'threat',
    fig: "Tembok pemisah antara segmen",
  },
  {
    kicker: '4.5', title: "Membaca log IDS dan IPS", sub: "ancaman, dan masalah yang bukan serangan",
    body: `
      <p class="lede">Alat <b>IDS</b> (sistem pengesanan pencerobohan) dan <b>IPS</b> (sistem pencegahan pencerobohan) memantau dan menganalisis trafik untuk mencari tanda tingkah laku yang mencurigakan atau berniat jahat. IDS memantau trafik dan <b>menjana amaran</b> apabila mengesan ancaman; IPS memeriksa trafik dan boleh <b>menyekat</b> trafik yang mencurigakan serta-merta.</p>
      <p>Dalam rajah, IDS memerhati salinan trafik dan mengeluarkan amaran pada setiap paket berniat jahat; IPS, yang berada dalam talian, menghentikannya.</p>
      <p>Menyemak log kedua-duanya dengan kerap dapat menangkap aktiviti mencurigakan lebih awal, untuk tindak balas yang lebih pantas, dan membantu memperhalusi dasar keselamatan serta mengurangkan amaran palsu. Satu log andaian:</p>
      ${pre(M.LOG.map(([t, l, m]) => `${t}  ${l.padEnd(5)}  ${m}`))}
      ${tbl(["petunjuk ancaman keselamatan", "petunjuk masalah prestasi atau konfigurasi"], [["percubaan log masuk yang gagal berulang kali", "peningkatan mendadak dalam jumlah trafik atau kadar paket"], ["percubaan akses di luar waktu perniagaan", "kehilangan paket atau ralat tamat masa yang kerap"], ["sambungan ke alamat IP berniat jahat yang diketahui", "penyalahgunaan protokol atau tingkah laku perkhidmatan yang tidak dijangka"], ["amaran untuk tandatangan perisian hasad atau fail yang mencurigakan", "sambungan gagal yang berulang atau gangguan perkhidmatan"], ["imbasan rangkaian tanpa kebenaran", '']])}
      <p>${M.LOG.filter(l => l[3] === 'threat').length} baris pertama mencadangkan seorang penyerang (merah); ${M.LOG.filter(l => l[3] === 'performance').length} baris terakhir mencadangkan masalah teknikal, yang belum tentu disebabkan oleh sesiapa, tetapi masih menjejaskan ketersediaan dan kebolehpercayaan (biru).</p>`,
    cam: { target: [ST.ids, 1.8, -0.4], az: -4, el: 22, dist: 51 }, lit: 'ipswall', look: {}, scene: 'ids',
    fig: "IDS memberi amaran; IPS menyekat",
  },
  {
    kicker: '4.5', title: "Mengkonfigurasi VLAN", sub: "pelan, ID, port dan semakan",
    body: `
      <p class="lede"><b>VLAN</b> (LAN maya) memisahkan peranti secara logik kepada kumpulan terasing mengikut jabatan, peranan pengguna atau jenis peranti. VLAN mengehadkan trafik siaran, mengurangkan kesesakan dan membantu menyekat akses kepada sistem sensitif. Peranti dalam VLAN yang berbeza tidak boleh berkomunikasi melainkan penghalaan didayakan.</p>
      <p>Mengkonfigurasinya bermula dengan <b>pelan pensegmenan</b> yang mengumpulkan pengguna atau peranti mengikut fungsi atau tahap keselamatan. Setiap VLAN diberi <b>ID VLAN</b> yang unik dan boleh dinamakan. Peranti menyertai VLAN dengan bersambung ke port suis yang dikonfigurasi dengan ID-nya. Contoh rumah daripada kerangka kursus:</p>
      ${tbl(['VLAN', 'ports', 'devices'], M.VLANS.map(([id, , ps, d]) => [id, `${ps[0]}–${ps[ps.length - 1]}`, d]))}
      <p><b>Port akses</b> menyambungkan satu peranti kepada satu VLAN; <b>port trunk</b> membawa trafik daripada banyak VLAN antara suis atau penghala. Pada suis, melalui CLI atau GUI: cipta VLAN, berikan ID-nya, dan tetapkan port-portnya; peranti pada port tersebut menyertainya secara automatik.</p>
      <p>Untuk mengesahkan: peranti pada VLAN yang sama sepatutnya dapat mencapai satu sama lain, dan peranti pada VLAN yang berbeza hanya jika penghalaan dikonfigurasi, yang diuji oleh ${C('ping')} dan ${C('traceroute')}; ${C("show vlan brief")} menyenaraikan setiap VLAN dan port-portnya. Dalam rajah, siaran daripada setiap VLAN secara bergilir hanya sampai ke port-portnya sendiri.</p>`,
    cam: { target: [ST.vlan, 2.0, 0], az: -4, el: 22, dist: 46 }, lit: 'bcast', look: {}, scene: 'vlan',
    fig: "Empat VLAN pada satu suis",
  },
  {
    kicker: '4.6', title: "IPv6", sub: "128 bit, ditulis pendek",
    body: `
      <p class="lede"><b>IPv6</b> dicipta untuk menyokong peningkatan pesat peranti yang bersambung ke internet dan untuk menangani kehabisan ruang alamat IPv4 yang dijangka.</p>
      <p>Alamat IPv6 mempunyai <b>${B6.bits} bit</b>, biasanya dikumpulkan sebagai <b>${B6.hextets} heksatet</b> yang masing-masing ${B6.per} bit, ditulis dalam heksadesimal dan dipisahkan oleh tanda titik bertindih. Itu membolehkan 2<sup>${B6.bits}</sup> ≈ ${M.sci(M.SPACE6)} alamat, cukup supaya setiap peranti mempunyai alamat unik yang boleh dihalakan di seluruh dunia; 32 bit IPv4 membolehkan 2<sup>32</sup> = ${Number(M.SPACE4).toLocaleString('en-US')}.</p>
      <p>Bentuk <b>dimampatkan</b> menggugurkan sifar di hadapan dalam setiap heksatet dan menggantikan jujukan heksatet sifar sepenuhnya dengan dua titik bertindih, ${C('::')} (sekali sahaja dalam satu alamat, jika tidak ia tidak dapat dibaca semula). Contoh kerangka kursus:</p>
      ${tbl(['full', 'compressed'], E6.map(a => [C(a), C(M.compress(a))]))}
      <p>Dalam rajah, setiap alamat kehilangan sifar di hadapannya, kemudian jujukan sifarnya (merah) tertutup menjadi ${C('::')}. IPv6 juga menghantar data dengan lebih cekap daripada IPv4, kerana pengepala dan proses penghalaan yang dipermudah.</p>`,
    cam: { target: [ST.ipv6, 1.6, 0], az: -2, el: 4, dist: 32 }, lit: 'zrun', look: {}, scene: 'ipv6',
    fig: "Alamat IPv6, dimampatkan",
  },
  {
    kicker: '4.6', title: "Mereka bentuk untuk kebolehpercayaan", sub: "redundansi, pemantauan, kawalan, tampung",
    body: `
      <p class="lede"><b>Redundansi</b> meningkatkan kebolehpercayaan dengan menyediakan penyelesaian sandaran sekiranya sistem utama gagal.</p>
      <p>Strategi biasa: kuasa sandaran melalui penjana atau <b>UPS</b>; penghala dan suis kedua; internet mudah alih atau satelit semasa gangguan ISP utama; dan sandaran data kritikal secara berkala. Dalam rajah, penghala utama gagal dan penghala kedua membawa trafik (biru); ISP terputus dan pautan mudah alih membawanya; bekalan elektrik terputus dan UPS memastikan semuanya terus berjalan.</p>
      <p>Alat <b>pemantauan dan amaran</b> membantu memastikan ketersediaan dengan mengesan kegagalan atau aktiviti mencurigakan dengan cepat: setiap kegagalan dalam rajah mengeluarkan amaran.</p>
      <p><b>Kawalan keselamatan</b> seperti tembok pemisah, sistem pencegahan pencerobohan dan kawalan akses mengurangkan risiko gangguan akibat serangan atau salah konfigurasi.</p>
      <p>Menggunakan dan mendokumentasikan <b>kemas kini dan tampung perisian</b> mengurangkan risiko kegagalan, dan memendekkan masa pemulihan jika gangguan berlaku.</p>`,
    cam: { target: [ST.redund + 0.2, 0.8, 0], az: -4, el: 34, dist: 51 }, lit: 'flow', look: {}, scene: 'redund',
    fig: "Sandaran yang mengambil alih",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  net0: { text: "Rangkaian sebuah kedai (terminal kaunter bayaran, pelayan inventori, get laluan) yang bersambung kepada penghala ISP dan, melalui penghala itu, kepada pelayan pembayaran.", facts: () => [['devices', Object.keys(M.NET0.at).length], ['route', `${M.ROUTE0.length - 1} hops`]] },
  pay0: { text: "Bayaran kad keluar (merah) dan kelulusan kembali (biru), penghala demi penghala.", facts: () => [["lompatan setiap hala", M.ROUTE0.length - 1]] },
  conf: { text: `Kerahsiaan: ${M.CIA[0].means}.`, facts: () => M.CIA[0].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  integ: { text: `Integriti: ${M.CIA[1].means}.`, facts: () => M.CIA[1].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  avail: { text: `Ketersediaan: ${M.CIA[2].means}.`, facts: () => M.CIA[2].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  triad: { text: "Komunikasi rangkaian yang selamat dan boleh dipercayai bergantung pada ketiga-tiganya. Pelanggaran sering berlaku serentak, dengan kesan yang lebih besar.", facts: s => { const c = M.ciaAt(at(s, 'cia')); return [["rosak sekarang", c.on > 0.5 ? (c.k === 3 ? "ketiga-tiganya" : M.CIA[c.k].name) : 'none']]; } },
  txbars: { text: "Bayaran kad setiap jam di sebuah kedai andaian pada hari Sabtu.", facts: () => [["sepanjang hari", M.TX_DAY], ["jam paling sibuk", `${M.clock(M.HOURS.from + M.HOURS.tx.indexOf(Math.max(...M.HOURS.tx)))}, ${Math.max(...M.HOURS.tx)}`]] },
  outwin: { text: `Gangguan ${M.OUT.len} jam yang sama pada dua waktu. Masa mengubah kesannya.`, facts: () => [[`at ${M.clock(M.OUT.peak)}`, `${M.MISS_PEAK} missed`], [`at ${M.clock(M.OUT.low)}`, `${M.MISS_LOW} missed`]] },
  lan1: { text: "Rangkaian setempat (komputer riba, telefon, get laluan yang juga pelayan DHCP) dan pelayan DNS di Internet.", facts: () => [['gateway', M.DHCP.gw], ["pelayan DNS", M.DHCP.dns]] },
  asks: { text: "DHCP memberikan alamat; DNS menukar nama kepada alamat; ARP mencari alamat MAC yang berpasangan dengan alamat IP setempat.", facts: s => { const a = M.addressAt(at(s, 'address')); return [['now', M.ADDR_STEPS[a.k][0]], ['', M.ADDR_STEPS[a.k][1]]]; } },
  card: { text: "Apa yang dipelajari oleh komputer riba, langkah demi langkah.", facts: () => [["alamat IP", M.DHCP.ip], [M.DNS.name, M.DNS.ip], ["MAC get laluan", M.MAC.gw]] },
  lanes2: { text: `Setiap lorong: penghantar, pautan dan penerima. Keping ${M.TU.lost + 1} hilang pada kedua-duanya.`, facts: () => [['pieces', M.TU.n]] },
  tcp: { text: "TCP: berorientasikan sambungan. Setiap segmen diakui; yang hilang dihantar semula. Untuk pemindahan yang lengkap dan tepat.", facts: () => [['delivered', `${M.TU.n} of ${M.TU.n}`], ["selesai pada", `${M.TCP_DONE.toFixed(1)} s`]] },
  udp: { text: "UDP: tanpa sambungan. Tiada apa-apa diakui atau dihantar semula. Untuk kelajuan: penstriman, permainan dalam talian.", facts: () => [['delivered', `${M.TU.n - 1} of ${M.TU.n}`], ["selesai pada", `${M.UDP_DONE.toFixed(1)} s`]] },
  osi: { text: "Model OSI: tujuh lapisan, disusun mengikut fungsi.", facts: () => M.OSI.map(([n, nm, pdu]) => [`${n} ${nm}`, pdu]) },
  tcpip: { text: "Model TCP/IP: empat lapisan. Capaian rangkaian ialah OSI 1–2; internet, 3; pengangkutan, 4; aplikasi, 5–7.", facts: () => M.TCPIP.map(([nm, , pdu]) => [nm, pdu]) },
  pdu: { text: "Unit data protokol: dibungkus dengan pengepala pada lapisan pengangkutan, rangkaian dan pautan data (dan pengekor pada pautan data), kemudian dihantar sebagai bit.", facts: s => { const o = M.osiAt(at(s, 'osi')); return [['layer', `${o.layer} · ${M.OSI[o.layer - 1][1]}`], ['PDU', M.OSI[o.layer - 1][2]]]; } },
  tstack: { text: "Apa yang terdapat pada setiap lapisan, daripada kabel di bawah hingga perisian di atas.", facts: () => M.TLAYERS.map(([a, b]) => [a, b]) },
  checker: { text: "Semakan bergerak satu lapisan pada satu masa, mengikut susunan pendekatan itu, sehingga menemui kerosakan.", facts: s => { const t = M.troubleAt(at(s, 'trouble')); return [['approach', M.APPROACH[t.k][0]], ["lapisan disemak sehingga kerosakan", M.checksTo(M.APPROACH[t.k][2])]]; } },
  fs: { text: "Sistem fail Linux: direktori akar, /, dan direktori yang bersarang di dalamnya. Nama yang bermula dengan titik tersembunyi.", facts: () => [["direktori utama", M.HOME], ["tersembunyi di sini", '.bashrc, .profile']] },
  cwd: { text: "Direktori kerja: tempat arahan dijalankan, dan tempat laluan relatif bermula.", facts: s => { const c = M.cliAt(at(s, 'cli')), S = M.SESSION[c.k]; return [['now', c.move > 0.5 ? S.after : S.before]]; } },
  term: { text: "Terminal: prom yang menunjukkan direktori kerja, arahan yang ditaip, dan outputnya.", facts: s => { const c = M.cliAt(at(s, 'cli')); return [['command', M.SESSION[c.k].c], ['output', M.SESSION[c.k].out || "tiada: prom berubah"]]; } },
  ends: { text: `Peranti setempat, dan hos jauh ${M.SFTP.host}.`, facts: () => [['user', M.SFTP.user], ["direktori utama jauh", M.SFTP.home]] },
  tunnel: { text: "Sambungan SSH: semua data, termasuk bukti kelayakan, disulitkan antara kedua-duanya.", facts: () => [['port', M.SFTP.port], ["digunakan oleh", "SSH dan SFTP"]] },
  files: { text: "get memuat turun daripada peranti jauh ke peranti setempat; put memuat naik daripada setempat ke jauh.", facts: () => [['get', M.SFTP.get], ['put', M.SFTP.put]] },
  term2: { text: "Sesi SFTP, ditaip pada CLI setempat. Kata laluan tidak dipaparkan semasa ditaip.", facts: () => [['connect', `sftp ${M.SFTP.user}@${M.SFTP.host}`]] },
  lan2: { text: `Rangkaian rumah, ${M.netOf(N.priv, N.mask)}/${M.prefix(N.mask)}, di belakang get laluan dengan satu alamat awam.`, facts: () => [['private', `${N.priv}, ${N.peer}`], ['public', N.pub]] },
  natpk: { text: "Semasa keluar, get laluan menggantikan alamat sumber persendirian dengan alamat awamnya; semasa masuk, ia menterjemahkan destinasi kembali.", facts: s => { const n = M.natAt(at(s, 'nat')); return [['now', n.back > 0 ? `balasan kepada ${N.pub} → ${N.priv}` : `daripada ${N.priv} → ${N.pub}`]]; } },
  rnet: { text: "Penghala yang disambungkan oleh pautan, masing-masing dengan metrik. Metrik yang lebih rendah bermaksud laluan yang lebih cekap.", facts: () => G_R.links.filter(([, b]) => b !== 'D').map(([a, b]) => [`${a}–${b}`, M.COST[M.ekey(a, b)]]) },
  rpath: { text: "Laluan dengan jumlah metrik terendah. Ia berubah apabila metrik berubah.", facts: s => { const r = M.rtableAt(at(s, 'rtable')), b = r.jam ? M.BEST_JAM : M.BEST; return [['route', arrow(b.p)], ['metric', b.cost]]; } },
  rtab: { text: "Jadual penghalaan R1: dua entri untuk rangkaian destinasi yang sama. Yang mempunyai metrik lebih rendah digunakan.", facts: s => { const j = M.rtableAt(at(s, 'rtable')).jam, c = j ? M.COST_JAM : M.COST; return [["melalui R2", M.metricVia('R2', c)], ["melalui R3", M.metricVia('R3', c)]]; } },
  hops: { text: "Laluan dari komputer anda: get laluan, penghala ISP, destinasi.", facts: () => [['hops', M.HOPS.length]] },
  tfail: { text: `Pautan yang gagal selepas lompatan ${M.TRACE.fail}: lompatan di luarnya tidak pernah menjawab.`, facts: () => [["lompatan terakhir yang menjawab", `${M.TRACE.fail}: ${M.HOPS[M.TRACE.fail - 1][0]}`]] },
  tout: { text: "Output traceroute: satu baris bagi setiap lompatan, alamatnya dan tiga masa tindak balas.", facts: () => [['hops', M.HOPS.length], ["lonjakan terbesar", `lompatan ${M.BIG_JUMP[0]}, +${M.BIG_JUMP[1].toFixed(1)} ms`]] },
  flat: { text: "Rangkaian rata: tiada apa-apa di dalamnya yang menghalang peranti terjejas daripada mencapai yang lain.", facts: s => [['compromised', `${M.infected(at(s, 'threat'), false)} of ${M.LAT.n}`]] },
  segd: { text: "Peranti yang sama dalam dua segmen, dengan sempadan kawalan akses di antaranya.", facts: s => [['compromised', `${M.infected(at(s, 'threat'), true)} of ${M.LAT.n}`]] },
  fw: { text: "Tembok pemisah antara segmen menyekat trafik tanpa kebenaran, mengekang kompromi itu.", facts: () => [['limits', "pergerakan sisi"]] },
  line: { text: "Trafik dari Internet ke suis rangkaian.", facts: () => [['packets', M.STREAM.n], ['malicious', M.STREAM.bad.length]] },
  idsbox: { text: "IDS memantau trafik dan menjana amaran apabila mengesan ancaman. Ia tidak menghentikan trafik itu.", facts: () => [['action', 'alert']] },
  ipswall: { text: "IPS memeriksa trafik dalam talian dan boleh menyekat trafik mencurigakan serta-merta.", facts: () => [['action', 'block']] },
  stream: { text: "Paket: biasa (kertas) dan berniat jahat (merah).", facts: () => [['malicious', M.STREAM.bad.map(i => `packet ${i + 1}`).join(', ')]] },
  log: { text: "Baris log: petunjuk ancaman (merah) dan masalah prestasi atau konfigurasi (biru).", facts: () => [['threat', M.LOG.filter(l => l[3] === 'threat').length], ['performance', M.LOG.filter(l => l[3] === 'performance').length]] },
  switch: { text: `Suis dengan ${M.PORTS} port akses, masing-masing dikonfigurasi dengan ID VLAN.`, facts: () => M.VLANS.map(([id, nm, ps]) => [`VLAN ${id} ${nm}`, `ports ${ps.join(', ')}`]) },
  vdevs: { text: "Peranti dikumpulkan mengikut fungsi: pejabat, pintar dan IoT, media, keluarga.", facts: () => M.VLANS.map(([id, , , d]) => [`VLAN ${id}`, d]) },
  bcast: { text: "Siaran hanya sampai ke port VLAN penghantar.", facts: s => { const v = M.vlanAt(at(s, 'vlan')); return [["dari port", v.from], ['VLAN', M.vlanOf(v.from)]]; } },
  vbrief: { text: "show vlan brief: setiap VLAN, nama dan statusnya, serta port-portnya.", facts: () => [['VLANs', M.VLANS.length]] },
  hextets: { text: `${B6.hextets} heksatet, masing-masing ${B6.per} bit, dalam heksadesimal.`, facts: s => { const v = M.ipv6At(at(s, 'ipv6')); return [['full', E6[v.k]], ['compressed', M.compress(E6[v.k])]]; } },
  zrun: { text: "Jujukan terpanjang heksatet sifar sepenuhnya, digantikan dengan :: (sekali bagi setiap alamat).", facts: () => [['addresses', `2^${B6.bits}`]] },
  rnet2: { text: "Satu suis, dua penghala, dua jalan ke Internet.", facts: () => [['routers', 2], ["jalan keluar", 2]] },
  ups: { text: "Bekalan kuasa tanpa gangguan: kuasa sandaran apabila bekalan elektrik terputus.", facts: s => [['power', M.redundAt(at(s, 'redund')).k === 3 ? "daripada UPS" : 'mains']] },
  failpt: { text: "Bahagian yang gagal pada peringkat gelung ini.", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['stage', M.FAILS[r.k][0]], ["yang mengambil alih", M.FAILS[r.k][1]]]; } },
  flow: { text: "Trafik dari rangkaian ke Internet: merah pada laluan biasa, biru pada laluan sandaran.", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['route', arrow(M.RED_ROUTES[r.k])]]; } },
};

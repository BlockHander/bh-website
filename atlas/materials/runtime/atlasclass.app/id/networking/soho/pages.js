// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every fact from the AP Networking framework, Unit 2.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const P0 = M.PING_STATS[0], P1 = M.PING_STATS[1], [cA, cB, cC] = M.CLASSES;
const S = M.sohoById, wired = M.SOHO_LINKS.filter(l => l[2] === 'wired').length, wless = M.SOHO_LINKS.filter(l => l[2] === 'wireless').length;
const hexTable = tbl(['step', 'divide', 'quotient', 'remainder', "digit heksadesimal"], M.HEX_STEPS.map(([n, q, r], i) => [i + 1, `${n} ÷ 16`, q, r, M.hex(r)]));
const camTable = tbl(['device', "alamat MAC", 'port'], M.CAM.map(([d, m, p]) => [d, m, p]));
const classTable = tbl(['class', "ID jaringan", "mask bawaan", "alamat host"], M.CLASSES.map(c => [c.cls, c.net > 1 ? `${c.net} octets` : "1 oktet", c.mask, `${M.comma(c.hosts)} (sekitar ${c.cls === 'A' ? "17 juta" : c.cls === 'B' ? '65,000' : '254'})`]));
const kindTable = tbl(['kind', 'range', "dipakai untuk"], [
  ...M.PRIVATE.map(([c, a, b]) => [`privat, kelas ${c}`, `${a}–${b}`, "hanya di dalam LAN"]),
  ['APIPA', `${M.APIPA[0]}–${M.APIPA[1]}`, "tidak ada server DHCP yang menjawab"],
  ['loopback', M.LOOPBACK, "perangkat itu sendiri, untuk pengujian"],
  ['public', "semua yang lain yang dipakai", "dapat dijangkau dari internet"]]);
const mediaTable = tbl(['medium', 'cost', 'installation', 'speed', 'interference'], M.MEDIA.filter(m => m.id !== 'stp').map(m => [m.id === 'utp' ? "Twisted pair (UTP atau STP)" : m.name, m.cost, m.install, m.speed, m.id === 'utp' ? "STP untuk EMI tinggi; UTP untuk kebanyakan instalasi" : m.emi]));
const ruleTable = tbl(['#', 'action', 'direction', 'protocol', 'port', 'for'], M.RULES.map((r, i) => [i + 1, ...r]));
const ipv4Table = tbl(['octet', 'bits', 'decimal'], M.IPV4_BITS.split('.').map((b, i) => [i + 1, b, M.fromBits(b)]));
const gwParts = M.GATEWAY_PARTS;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Mengelola koneksi bersama", sub: "jaringan rumah atau kantor kecil",
    body: `
      <p class="lede">Satu koneksi internet, dipakai bersama oleh setiap perangkat di rumah atau kantor kecil: itulah jaringan <b>SOHO</b> (small office/home office).</p>
      <p>Pada gambar (hipotetis) sebuah gateway nirkabel membawa internet masuk dari ISP dan membaginya. Sebuah switch menghubungkan perangkat berkabel; ${wless} perangkat bergabung tanpa kabel. Saat ponsel memuat situs web, desktop mencetak dan laptop menyimpan berkas ke penyimpanan jaringan, semuanya sekaligus, dalam satu jaringan.</p>
      <p>Dengan banyak perangkat yang berbagi, lebih banyak hal bisa salah, dan lebih banyak yang harus direncanakan: alamat siapa yang mana, kabel atau koneksi mana yang dipakai, apa yang perlu diamankan.</p>
      <p>Ini adalah Unit 2 AP Networking, yang kedua dari empat. Unit 1 mengelola koneksi satu perangkat; unit ini mengelola jaringan bersama: memecahkan masalahnya (2.1), mendokumentasikannya beserta alamatnya (2.2), meningkatkannya (2.3), menambahkan fitur seperti server media dan memeriksa saran AI (2.4), dan mengamankannya (2.5, 2.6). Unit 3 berlanjut ke jaringan dengan jauh lebih banyak koneksi.</p>`,
    cam: { target: [ST.soho - 0.4, 0.2, -0.8], az: -6, el: 40, dist: 40 }, lit: 'flows', look: { doc: 0 }, scene: 'soho',
    fig: "Jaringan SOHO",
  },
  {
    kicker: '2.1', title: "Perbaikan umum dan lampu indikator", sub: "memecahkan masalah jaringan SOHO-ku",
    body: `
      <p class="lede">Konektivitas jaringan yang lambat atau tidak ada adalah masalah umum di jaringan SOHO. Perangkat dan sambungan fisik mana pun bisa menjadi sumbernya.</p>
      <p>Banyak masalah teratasi dengan <b>solusi umum</b>: memulai ulang router jaringan atau access point nirkabel; <b>memasang ulang</b> (mencabut dan memasukkan kembali) kabel yang longgar atau terlepas; mengganti kabel atau konektor yang rusak. Jika itu tidak memulihkannya, lanjutkan pemecahan masalah dengan mengumpulkan informasi diagnostik.</p>
      <p>Kegagalan perangkat keras atau terputusnya sambungan terlihat pada <b>lampu indikator</b> di router, switch, atau access point. Periksa buku panduan atau label perangkat untuk membacanya; biasanya:</p>
      ${tbl(['light', "mungkin menandakan"], [["hijau menyala tetap atau berkedip", "beroperasi normal"], ["merah atau oranye", "masalah perangkat keras atau kegagalan koneksi"], ['unlit', "port atau kabel rusak, atau kabel tercabut"]])}
      <p>Untuk lampu merah, oranye, atau padam, coba <b>kabel Ethernet yang berbeda</b>, atau colokkan kabel ke <b>port yang berbeda</b>. Pada gambar (biru mewakili lampu hijau) port ${M.LIGHTS.events[0].port + 1} menjadi merah dan diperbaiki dengan ${M.LIGHTS.events[0].fixWith}; port ${M.LIGHTS.events[1].port + 1} menjadi gelap dan diperbaiki dengan ${M.LIGHTS.events[1].fixWith}.</p>`,
    cam: { target: [ST.lights + 0.4, 0.6, 0.6], az: -6, el: 30, dist: 36 }, lit: 'leds', look: {}, scene: 'lights',
    fig: "Membaca lampu pada switch",
  },
  {
    kicker: '2.1', title: "Menguji dengan ping", sub: "waktu respons dan paket yang hilang",
    body: `
      <p class="lede">Kemacetan jaringan atau kegagalan perangkat keras dapat membuat aplikasi, situs web, dan layanan menjadi lambat atau tidak terjangkau. Alat baris perintah <b>ping</b> memeriksa konektivitas dan waktu respons.</p>
      <p><code>ping ${M.PING.host}</code> menguji konektivitas eksternal: perintah ini mengirim permintaan ke salah satu server publik Google dan mengukur waktu setiap balasan.</p>
      <p><b>Waktu respons lebih dari ${M.PING.slow} ms</b> atau <b>paket yang hilang</b> dapat menandakan kemacetan atau masalah perangkat keras. <b>Tidak ada respons, atau kehilangan paket 100%</b>, dapat menandakan terputusnya sambungan atau kegagalan lokal.</p>
      <p>Pada gambar (waktu hipotetis) sebuah laptop pada ${M.PING.runs[0].how} mendapat ${P0.received} dari ${P0.sent} balasan, kehilangan ${P0.loss}%, rata-rata ${P0.avg} ms: kemacetan atau sinyal lemah.</p>
      <p>Untuk waktu respons lebih dari ${M.PING.slow} ms atau kehilangan paket lebih dari 1–2%, coba <b>koneksi berkabel, bukan nirkabel</b>, <b>menjeda unduhan besar</b>, atau <b>mendekatkan perangkat ke access point</b>. Dengan dicolokkan lewat Ethernet, laptop yang sama mendapat ${P1.received} dari ${P1.sent} balasan dengan rata-rata ${P1.avg} ms.</p>`,
    cam: { target: [ST.ping - 0.6, 1.4, 0.2], az: -4, el: 22, dist: 44 }, lit: 'echo', look: {}, scene: 'ping',
    fig: "ping 8.8.8.8, nirkabel dan berkabel",
  },
  {
    kicker: '2.1', title: "Memeriksa konfigurasi IP", sub: "alamat APIPA dan loopback",
    body: `
      <p class="lede">Konfigurasi IP yang salah dapat menghalangi perangkat berkomunikasi. Periksa dengan <b>ipconfig</b> (Windows) atau <b>ifconfig</b> (Linux).</p>
      <p>Alamat dalam rentang <b>${M.APIPA[0]}–${M.APIPA[1]}</b> adalah alamat <b>APIPA</b> (Automatic Private IP Addressing): ada masalah saat memberi perangkat sebuah alamat. Perbaiki dengan memutuskan lalu menyambungkan kembali ke jaringan, atau dengan melepas dan memperbarui alamat: <code>ipconfig /release</code>, lalu <code>ipconfig /renew</code>.</p>
      <p>Pada gambar (hipotetis) laptop menampilkan ${M.IPC.apipa}. Setelah release dan renew, server DHCP pada router memberinya ${M.IPC.ip}, mask ${M.IPC.mask}, gateway ${M.IPC.gw}.</p>
      <p>Hanya alamat <b>loopback</b> ${M.LOOPBACK} yang berarti perangkat mungkin tidak terhubung ke jaringan mana pun: ia hanya bisa mengirim data ke dirinya sendiri. Pastikan Wi-Fi dan adaptor jaringannya aktif, lalu mulai ulang.</p>
      <p>Lalu <b>verifikasi</b>: perangkat menjangkau internet atau sumber daya jaringan (drive bersama, printer, server), dan situs web serta layanan dimuat tanpa tertunda. Jika tidak, kumpulkan informasi diagnostik baru dan coba solusi lainnya.</p>`,
    cam: { target: [ST.ipcfg + 0.6, 1.4, 0.2], az: -4, el: 20, dist: 36 }, lit: 'ipccli', look: {}, scene: 'ipcfg',
    fig: "ipconfig, /release, /renew",
  },
  {
    kicker: '2.2', title: "Node, host, dan alamat MAC", sub: "mendokumentasikan jaringanku",
    body: `
      <p class="lede"><b>Node</b> adalah perangkat apa pun yang terhubung ke jaringan. <b>Host</b> adalah node yang mengirim atau menerima data, seperti komputer atau printer; host sering disebut <b>endpoint</b> (perangkat ujung). Switch, router, dan access point adalah node tetapi bukan host.</p>
      <p>Perangkat memerlukan <b>network interface card</b> (NIC) untuk terhubung. Setiap NIC memiliki alamat <b>MAC</b> (media access control), disebut juga alamat fisik atau alamat perangkat keras. Alamat ini tertanam permanen di NIC dan tetap sama saat perangkat pindah ke jaringan lain.</p>
      <p>Alamat MAC adalah pengenal <b>${M.MAC_BITS}-bit</b>, ditulis sebagai ${M.HEX_DIGITS} digit heksadesimal. Separuh pertama, <b>OUI</b> (Organizationally Unique Identifier), menyebutkan pabrikannya (biru pada gambar); separuh kedua menyebutkan perangkatnya (merah). Alamat yang sama dalam tiga formatnya:</p>
      ${tbl(['format', 'example'], M.MAC_FORMATS.map((f, i) => [["tanpa pemisah", 'colons', 'hyphens'][i], f]))}
      <p><b>Heksadesimal</b> adalah basis 16, dengan digit 0–9 dan A–F. Satu digit heks mewakili 4 bit, sehingga jauh lebih ringkas daripada biner. Untuk mengonversi dari desimal, bagi dengan 16, simpan sisanya sebagai digit heks, bagi lagi hasil baginya, sampai hasil bagi 0; baca digitnya dari yang terakhir ke yang pertama. ${M.HEX.n} adalah ${M.HEX_OUT}:</p>
      ${hexTable}`,
    cam: { target: [ST.mac + 0.2, 1.0, 0.2], az: -4, el: 26, dist: 30 }, lit: 'oui', look: {}, scene: 'mac',
    fig: "Sebuah NIC dan alamat MAC-nya",
  },
  {
    kicker: '2.2', title: "Tabel CAM", sub: "bagaimana switch menemukan perangkat",
    body: `
      <p class="lede">Switch menyimpan alamat MAC perangkat yang terhubung secara fisik dengannya dalam tabel <b>content addressable memory</b> (CAM).</p>
      <p>Tabel itu menyatakan port mana yang dipakai setiap alamat MAC, sehingga switch mengirim data hanya ke port perangkat yang dituju, bukan menyiarkannya ke semua port. Contoh dari kerangka kurikulum:</p>
      ${camTable}
      <p>Saat perangkat A mengirim data ke perangkat B, switch mencari alamat MAC B dan meneruskan data hanya ke port ${M.CAM[1][2]}. Perangkat C tidak pernah melihatnya. Pada gambar A mengirim ke B, lalu C mengirim ke A, dan setiap kali satu baris tabel menyala.</p>`,
    cam: { target: [ST.cam + 0.6, 0.8, 0.4], az: -4, el: 32, dist: 32 }, lit: 'camtable', look: {}, scene: 'cam',
    fig: "Sebuah switch dan tabel CAM-nya",
  },
  {
    kicker: '2.2', title: "Alamat IPv4", sub: "32 bit dalam empat oktet",
    body: `
      <p class="lede">Alamat <b>IP</b> (Internet Protocol) adalah alamat <b>logis</b>, yang diberikan kepada perangkat pada jaringan tertentu. Saat perangkat pindah ke jaringan lain, alamat IP-nya biasanya berubah; alamat MAC-nya tidak.</p>
      <p>Alamat <b>IPv4</b> adalah bilangan 32 bit yang dibagi menjadi empat bagian 8 bit yang disebut <b>oktet</b>. Alamat ini ditulis dalam <b>desimal bertitik</b>: setiap oktet sebagai bilangan desimal dari 0 sampai 255, dipisahkan oleh titik.</p>
      <p>Untuk mengonversi satu oktet, jumlahkan nilai tempat (128, 64, 32, 16, 8, 4, 2, 1) dari bit 1-nya. Contoh dari kerangka kurikulum, ${M.IPV4_BITS}, adalah ${M.IPV4}:</p>
      ${ipv4Table}
      <p>Alamat IPv4 memiliki dua bagian: <b>ID jaringan</b>, yang sama bagi semua perangkat di jaringan lokal, dan <b>ID host</b>, yang mengidentifikasi setiap perangkat di dalamnya.</p>`,
    cam: { target: [ST.ipv4, 0.8, 0.2], az: -4, el: 24, dist: 34 }, lit: 'bits', look: {}, scene: 'ipv4',
    fig: "Dari bit ke desimal bertitik",
  },
  {
    kicker: '2.2', title: "Kelas dan subnet mask", sub: "bit jaringan dan bit host",
    body: `
      <p class="lede">ID jaringan alamat IPv4 dapat berupa 1–3 oktet, tergantung <b>kelas</b> jaringannya. Ukuran ID host menentukan berapa banyak host yang dapat ditampung jaringan.</p>
      <p><b>Pengalamatan berkelas</b> membagi ruang alamat IPv4 menjadi lima kelas. Kelas D dan E dicadangkan untuk keperluan lain (multicast dan penggunaan eksperimental).</p>
      ${classTable}
      <p>Setiap alamat IPv4 dipasangkan dengan <b>subnet mask</b>, yang menandai bit jaringan (bit 1 pada mask) dan bit host (bit 0-nya). Dengan 255.255.0.0, dua oktet pertama adalah bit jaringan dan dua yang terakhir adalah bit host; dengan 255.255.255.0, hanya oktet keempat yang untuk alamat host.</p>
      <p>ID host sebanyak <i>h</i> bit memberi 2<sup><i>h</i></sup> − 2 alamat host: semua 0 menamai jaringan itu sendiri dan semua 1 adalah alamat broadcast-nya. Kelas C: 2<sup>${cC.hostBits}</sup> − 2 = ${cC.hosts}. Kelas B: 2<sup>${cB.hostBits}</sup> − 2 = ${M.comma(cB.hosts)}. Kelas A: 2<sup>${cA.hostBits}</sup> − 2 = ${M.comma(cA.hosts)}. Menurut oktet pertamanya, alamat kelas A dimulai ${cA.first.join('–')}, kelas B ${cB.first.join('–')}, kelas C ${cC.first.join('–')}.</p>`,
    cam: { target: [ST.mask, 0.8, 0.2], az: -4, el: 24, dist: 34 }, lit: 'maskblocks', look: {}, scene: 'mask',
    fig: "Sebuah alamat di atas mask-nya",
  },
  {
    kicker: '2.2', title: "Publik, privat, APIPA, dan loopback", sub: "jenis alamat IPv4",
    body: `
      <p class="lede">Alamat <b>publik</b> bersifat unik dan diberikan oleh ISP. Alamat ini mengidentifikasi perangkat yang dapat dijangkau langsung dari internet dan dipakai untuk berkomunikasi di internet dan dengan jaringan lain.</p>
      <p>Alamat <b>privat</b> hanya dipakai di dalam LAN (local area network): router di internet membuang data apa pun yang ditujukan ke alamat IP privat. Itu menambah satu lapisan keamanan, karena perangkat beralamat privat tidak dapat diakses langsung dari luar.</p>
      ${kindTable}
      <p>Alamat <b>APIPA</b> diberikan ke host secara otomatis ketika server <b>DHCP</b> (Dynamic Host Configuration Protocol), yang mengotomatiskan pemberian dan konfigurasi IP, tidak tersedia atau salah dikonfigurasi. Alamat <b>loopback</b> memungkinkan perangkat mengirim data ke dirinya sendiri untuk pengujian; ${M.LOOPBACK} adalah mesin lokal.</p>
      <p>Pada gambar (alamat hipotetis) permintaan laptop keluar melalui alamat publik router ${M.KINDS.pub}; data dari internet yang ditujukan ke ${M.KINDS.stray}, sebuah alamat privat, dibuang; dan laptop mem-ping ${M.LOOPBACK}, yang tidak pernah meninggalkannya.</p>`,
    cam: { target: [ST.kinds + 0.2, 0.6, 0.2], az: -4, el: 34, dist: 38 }, lit: 'edge', look: {}, scene: 'kinds',
    fig: "Privat di dalam, publik di luar",
  },
  {
    kicker: '2.2', title: "ARP", sub: "dari alamat IP ke alamat MAC",
    body: `
      <p class="lede"><b>Address Resolution Protocol</b> (ARP) memetakan alamat IP perangkat ke alamat MAC-nya, agar data dikirim ke perangkat yang benar.</p>
      <p>Untuk mengirim ke perangkat lain di jaringan lokal yang sama, sebuah perangkat harus mengetahui alamat MAC-nya. Perangkat itu mengirim <b>permintaan ARP</b>, berisi alamat IP tujuan yang diketahuinya, ke semua perangkat di jaringan.</p>
      <p>Hanya perangkat dengan alamat IP tersebut yang menjawab, dengan <b>balasan ARP</b> yang berisi alamat MAC-nya.</p>
      <p>Pada gambar (alamat hipotetis) laptop, ${M.ARP.from[1]}, bertanya kepada semua “siapa yang punya ${M.ARP.target[1]}?”. Printer menjawab “${M.ARP.target[1]} ada di ${M.ARP.target[2]}”, hanya kepada laptop. Desktop dan NAS mengabaikan permintaan itu.</p>`,
    cam: { target: [ST.arp, 0.6, 0.4], az: -4, el: 34, dist: 36 }, lit: 'arpreq', look: {}, scene: 'arp',
    fig: "Permintaan dan balasan ARP",
  },
  {
    kicker: '2.2', title: "Mendokumentasikan jaringan SOHO", sub: "perangkat, alamat, dan koneksi",
    body: `
      <p class="lede"><b>Diagram jaringan</b> merencanakan jaringan sebelum dibangun dan mendokumentasikannya setelah dipasang. Diagram ini menampilkan router, switch, access point, server, dan perangkat ujung, dengan <b>garis lurus untuk koneksi berkabel</b> dan <b>garis putus-putus untuk nirkabel</b>, serta alamat MAC dan IP setiap perangkat, untuk membantu pemecahan masalah dan perluasan.</p>
      <p>Jaringan SOHO melayani beberapa pengguna dalam satu LAN. Biasanya mencakup router, switch, access point, perangkat ujung, firewall, dan kabel:</p>
      ${tbl(['device', 'role'], [['router', "mengarahkan data antara jaringan lokal dan jaringan lain; sering digabung dengan modem, untuk akses internet melalui ISP"], ['switch', "menghubungkan perangkat berkabel dan mengelola lalu lintas di dalam LAN"], ["wireless access point (WAP)", "memberi konektivitas nirkabel, dengan menyambung ke router atau switch"], ["gateway nirkabel", `satu perangkat yang menggabungkan ${gwParts.slice(0, 3).join(', ')} dan ${gwParts[3].replace('wireless access point', 'WAP')}`], ['endpoints', "laptop, PC, printer, NAS, server, printer 3D, telepon VoIP, perangkat IoT, ponsel"]])}
      <p>Kabel <b>twisted pair</b> (Ethernet) paling umum untuk sambungan berkabel internal. Kabel <b>koaksial</b> dan <b>serat optik</b> sering dipakai ISP untuk menyambung ke router SOHO dari luar.</p>
      <p>Diagram pada gambar: ${wired} tautan berkabel, ${wless} nirkabel, dan satu jalur koaksial dari ISP. Klik gateway untuk membongkarnya menjadi ${gwParts.length} bagiannya.</p>`,
    cam: { target: [ST.soho, 0.2, -0.8], az: -4, el: 52, dist: 46 }, lit: 'gateway', look: { doc: 1 }, scene: 'soho',
    fig: "Diagram jaringan",
  },
  {
    kicker: '2.3', title: "Memilih perangkat ujung", sub: "meningkatkan jaringanku",
    body: `
      <p class="lede">Perangkat ujung mana yang ditambahkan bergantung pada apa yang perlu dilakukan penggunanya.</p>
      ${tbl(['endpoint', 'examples', "ideal untuk"], [['computers', "desktop, laptop, server", "tugas yang memerlukan interaktivitas tinggi, multitasking, atau daya pemrosesan: pembuatan konten, pengembangan perangkat lunak, analisis data"], ["Perangkat IoT", "termostat, peralatan rumah tangga, TV pintar, sistem keamanan, pelacak kebugaran, monitor medis", "mengotomatiskan tugas, memantau lingkungan, streaming media, kendali jarak jauh"], ["perangkat seluler", "ponsel pintar, tablet, konsol game genggam", "komunikasi yang fleksibel saat bepergian, pemasukan data cepat, akses aplikasi dari perangkat seluler"], ['specialized', "printer dan pemindai, telepon VoIP, terminal point-of-sale (POS)", "dokumen; panggilan suara lewat internet; transaksi dan inventaris"]])}
      <p>Perangkat <b>Internet of Things</b> (IoT) adalah benda sehari-hari yang mampu terhubung ke perangkat lain dan internet. Perangkat seluler adalah perangkat ujung yang kecil dan ringan yang terhubung secara nirkabel.</p>
      <p>Seorang editor video memerlukan komputer; sebuah toko memerlukan terminal POS; rumah yang ingin pemanasnya menyala sebelum ada yang tiba memerlukan termostat pintar.</p>`,
    cam: { target: [ST.endpoints, 0.6, 0.2], az: -4, el: 32, dist: 34 }, lit: 'ep0', look: {}, scene: 'endpoints',
    fig: "Empat jenis perangkat ujung",
  },
  {
    kicker: '2.3', title: "Media transmisi", sub: "kabel atau nirkabel",
    body: `
      <p class="lede">Memilih media untuk LAN berarti menimbang lokasi perangkat, kebutuhan kinerja, kerentanan terhadap interferensi, kemudahan pemasangan, dan biaya. Pilihan terbaik menyeimbangkan kinerja, keandalan, dan anggaran bagi penggunanya.</p>
      ${mediaTable}
      <p><b>Twisted pair</b> tersedia dalam bentuk <b>tanpa pelindung</b> (UTP) atau <b>berpelindung</b> (STP), yang melindungi lebih baik dari interferensi. Cocok untuk perangkat yang memerlukan koneksi lebih cepat dan stabil daripada nirkabel: desktop, printer, NAS. Gunakan STP di tempat EMI (interferensi elektromagnetik) tinggi, dekat peralatan HVAC, lampu neon, atau perangkat elektronik lain yang memancarkan sinyal radio.</p>
      <p><b>Nirkabel</b> cocok untuk perangkat yang memerlukan mobilitas: ponsel, tablet, laptop, IoT. <b>Koaksial</b> cocok untuk jaringan yang sudah memakai konektor koaksial, sering di gedung lama dengan internet kabel. <b>Serat optik</b> untuk bandwidth sangat tinggi, ketahanan penuh terhadap EMI, atau stabilitas maksimum; jarang dipakai di dalam LAN SOHO.</p>
      <p>Pada gambar setiap media membawa satu pulsa melewati lampu neon: derau paling kuat pada nirkabel dan UTP, lebih lemah pada STP dan koaksial, dan tidak ada pada serat optik.</p>`,
    cam: { target: [ST.media + 0.4, 0.6, 0.4], az: -4, el: 34, dist: 36 }, lit: 'fiber', look: {}, scene: 'media',
    fig: "Lima media melewati sumber EMI",
  },
  {
    kicker: '2.3', title: "Pengalamatan dinamis atau statis", sub: "DHCP, atau alamat yang tidak pernah berubah",
    body: `
      <p class="lede">Alamat IP <b>dinamis</b> diberikan secara otomatis dan dapat berubah saat perangkat tersambung kembali atau setelah jangka waktu tertentu. Alamat IP <b>statis</b> tetap sama.</p>
      <p>Pengalamatan dinamis cocok untuk jaringan yang memerlukan fleksibilitas dan pemakaian ruang alamat yang efisien. <b>DHCP</b> mengotomatiskan pemberian dan konfigurasi, memberi alamat hanya kepada perangkat yang sedang terhubung.</p>
      <p>Pada gambar (hipotetis) router membagikan alamat dari ${M.POOL.net}.${M.POOL.first} sampai ${M.POOL.net}.${M.POOL.last}, total ${M.POOL.size}. Sebuah laptop, ponsel, dan tablet tamu datang dan pergi; masing-masing mengambil alamat bebas yang terendah, dan alamat yang dibebaskan satu perangkat dipakai ulang oleh perangkat berikutnya.</p>
      <p>Pengalamatan statis untuk perangkat yang memerlukan alamat yang konsisten: server, printer, layanan jarak jauh, sistem keamanan. Di sini ${M.STATIC.map(s => (s[0] === 'NAS' ? s[0] : s[0].toLowerCase())).join(', ').replace(/, ([^,]*)$/, ' and $1')} mempertahankan ${M.STATIC.map(s => s[1].split('.').pop()).join(', ').replace(/, ([^,]*)$/, ' and $1')}, di luar kumpulan alamat. Dinamis cocok untuk perangkat bergerak atau sementara: tablet, laptop, tamu.</p>
      <p>Pengalamatan dinamis lebih mudah bila dukungan administrasi sedikit, sehingga umum di rumah dan kantor kecil. Pengalamatan statis memberi kendali yang tepat, tetapi memerlukan penyiapan manual dan pencatatan yang cermat agar tidak terjadi konflik alamat IP.</p>`,
    cam: { target: [ST.dhcp + 0.4, 0.6, 0.2], az: -4, el: 34, dist: 36 }, lit: 'dyn', look: {}, scene: 'dhcp',
    fig: "Sebuah kumpulan DHCP dan tiga alamat statis",
  },
  {
    kicker: '2.4', title: "Memeriksa saran AI", sub: "fitur lanjutan di jaringanku",
    body: `
      <p class="lede">Alat AI dapat menyarankan rancangan, konfigurasi, atau perbaikan jaringan SOHO. Prompt yang berguna memberi rincian: jumlah pengguna, jenis perangkat, cara internet dipakai, dan anggaran. Prompt yang samar dapat menghasilkan saran yang tidak praktis atau terlalu rumit.</p>
      <p>Saran AI mungkin mencakup perangkat yang tidak realistis, penyiapan yang terlalu rumit, dan skema pengalamatan IP yang salah. Sebagian akurat secara teknis tetapi tidak cocok untuk jaringan yang dihadapi.</p>
      <p>Nilai sebuah saran dari apakah ia memenuhi kebutuhan akan <b>kinerja</b>, <b>kemudahan penyiapan</b>, <b>cakupan nirkabel</b>, dan <b>efektivitas biaya</b>. Saran itu harus mempertahankan kesederhanaan yang diharapkan kantor kecil atau rumah, serta realistis, aman, dan mudah digunakan.</p>
      <p>Pada gambar (hipotetis) prompt-nya adalah ${M.AI.prompt.users} pengguna, ${M.AI.prompt.devices}, anggaran $${M.AI.prompt.budget}. AI menyarankan switch terkelola 48 port, tiga access point langit-langit, perangkat firewall, dan server rak: $${M.comma(M.AI.costS)}, pada ${M.AI.badNet}, yang bukan rentang privat. Sebuah gateway nirkabel dan switch kecil, $${M.AI.costF}, memenuhi semua kebutuhan.</p>`,
    cam: { target: [ST.ai, 1.0, 0.2], az: -4, el: 26, dist: 42 }, lit: 'aisug', look: {}, scene: 'ai',
    fig: "Rancangan AI dibandingkan dengan kebutuhan",
  },
  {
    kicker: '2.4', title: "Server media", sub: "berkas lokal, game, dan streaming",
    body: `
      <p class="lede"><b>Server media</b> adalah perangkat di jaringan yang mengalirkan konten ke perangkat lain, menyimpan berkas bersama, dan menjadi host game multipemain. Server lokal memberi kendali lebih besar, akses lebih cepat, dan privasi lebih baik daripada layanan cloud atau berlangganan, dan sering lebih murah.</p>
      <p>Untuk menyiapkannya:</p>
      <ol>
        <li><b>Pilih perangkat host</b>: komputer, konsol game, atau NAS, dengan daya pemrosesan, penyimpanan, dan memori yang cukup untuk menjawab permintaan perangkat lain. Sambungkan ke jaringan; berkabel direkomendasikan, demi kecepatan dan keandalan.</li>
        <li><b>Pasang atau aktifkan perangkat lunak berbagi berkas</b>: untuk streaming media, hosting game, atau berbagi berkas.</li>
        <li><b>Simpan berkas di host</b>, dalam folder yang tertata tempat perangkat lunak server membagikannya.</li>
        <li><b>Beri alamat IP statis atau nama host</b>, agar perangkat lain selalu menemukannya.</li>
        <li><b>Verifikasi</b>: sambungkan dari perangkat lain dan buka berkas, media, atau game yang dibagikan.</li>
      </ol>
      <p>Pada gambar (hipotetis) sebuah NAS berkabel di ${M.SERVER.ip} membagikan ${M.SERVER.folders.length} folder; TV mengalirkan film, laptop membuka dokumen, dan konsol bergabung ke sebuah game.</p>`,
    cam: { target: [ST.server + 0.2, 0.8, 0.2], az: -4, el: 32, dist: 34 }, lit: 'nasbox', look: {}, scene: 'server',
    fig: "NAS sebagai server media",
  },
  {
    kicker: '2.5', title: "Kerentanan keamanan", sub: "mengidentifikasi kebutuhan keamanan",
    body: `
      <p class="lede">Jaringan SOHO tanpa kontrol keamanan yang memadai berisiko mengalami <b>akses tanpa izin</b>, <b>paparan atau hilangnya data sensitif</b>, dan <b>gangguan layanan</b> seperti internet, berbagi berkas, atau pencetakan. Kata sandi lemah, konfigurasi bawaan, dan perangkat yang tidak dipantau meningkatkan risikonya.</p>
      <p>Router dan access point yang dibiarkan memakai nama pengguna, kata sandi, atau pengaturan <b>bawaan</b>, yang diketahui luas atau mudah ditebak, memungkinkan musuh masuk untuk mengubah konfigurasi jaringan atau menonaktifkan kontrol keamanannya.</p>
      <p>Perangkat yang tidak diperbarui atau diamankan, dengan <b>firmware usang</b>, atau <b>perangkat tidak tepercaya</b> dengan kerentanan yang diketahui, dapat menyebabkan hilangnya data, perangkat diretas, atau infeksi malware.</p>
      <p>Setelah masuk, musuh dapat <b>bergerak lateral</b> ke sistem dan perangkat lain, sering melalui perangkat IoT yang tidak aman atau perangkat tamu yang tidak dikenal dengan kredensial lemah atau akses yang tidak dipantau. Pada gambar, musuh masuk ke kamera pintar yang masih memakai ${M.LATERAL.weak}, dan dari sana berpindah ke laptop lalu NAS: satu jaringan, tidak ada yang menghalangi.</p>`,
    cam: { target: [ST.lateral - 0.6, 0.4, 0.2], az: -4, el: 38, dist: 40 }, lit: 'attack', look: { ctl: 0 }, scene: 'lateral',
    fig: "Pergerakan lateral dari sebuah kamera",
  },
  {
    kicker: '2.5', title: "Kontrol keamanan", sub: "mengurangi kerentanan",
    body: `
      <p class="lede">Untuk memilih kontrol, pertama identifikasi kerentanannya dan bagaimana hal itu dapat memengaruhi data, perangkat, atau layanan. Kerentanan SOHO sering berasal dari kesalahan konfigurasi, perangkat lunak usang, atau perangkat yang tidak aman.</p>
      ${tbl(['vulnerability', 'controls'], [["konfigurasi bawaan pada router dan access point", "ganti kredensial login bawaan; aktifkan enkripsi nirkabel WPA2 atau WPA3; nonaktifkan WPS"], ['firmware', "pasang pembaruan firmware secara berkala, demi tambalan keamanan; aktifkan pembaruan otomatis jika tersedia"], ["Perangkat IoT", "ganti kredensial bawaannya; tambal firmware dan perangkat lunak secara berkala; isolasi pada segmen jaringan yang terpisah dari perangkat dan data penting, untuk membatasi pergerakan lateral"], ["perangkat tak dikenal", "jaringan tamu yang terpisah dari jaringan utama: pengunjung mencapai internet, perangkat dan data internal tetap terisolasi"]])}
      <p>Pada gambar, serangan yang sama bertemu dengan kontrol: perangkat IoT berada di segmennya sendiri dan tamu di jaringannya sendiri. Bahkan dari kamera, musuh tidak melangkah lebih jauh daripada batas segmen; dengan kata sandi bawaan kamera yang sudah diganti, ia tidak akan bisa masuk sama sekali.</p>`,
    cam: { target: [ST.lateral - 0.6, 0.4, 0.2], az: -4, el: 38, dist: 40 }, lit: 'segwall', look: { ctl: 1 }, scene: 'lateral',
    fig: "Jaringan yang sama, tersegmentasi",
  },
  {
    kicker: '2.6', title: "Firewall dan segmentasi", sub: "menerapkan pertahanan",
    body: `
      <p class="lede"><b>Firewall</b> dan <b>segmentasi jaringan</b> adalah kontrol teknis yang membatasi akses tanpa izin dengan membatasi aliran lalu lintas melalui jaringan.</p>
      <p>Keduanya bersama-sama menciptakan <b>zona</b> keamanan, seperti lalu lintas tamu yang dipisahkan dari sistem internal, yang membantu menghentikan malware atau musuh bergerak lateral.</p>
      <p>Firewall membatasi lalu lintas yang diizinkan masuk atau keluar dari jaringan dengan menerapkan <b>aturan</b> yang mengevaluasi alamat IP, port, dan protokol. Lalu lintas yang diizinkan lebih sedikit berarti risiko paparan data lebih kecil. Firewall memeriksa paket terhadap aturannya dari atas, dan aturan pertama yang cocok yang menentukan; aturan terakhir menolak yang lainnya. Aturan pada gambar (hipotetis):</p>
      ${ruleTable}
      <p><b>Segmentasi</b> membagi jaringan menjadi segmen-segmen yang lebih kecil: mengisolasi perangkat dan data yang sensitif atau berisiko tinggi, mengurangi lalu lintas yang tidak perlu, dan menciptakan zona keamanan yang berbeda.</p>`,
    cam: { target: [ST.firewall + 0.6, 0.8, 0.2], az: -4, el: 30, dist: 36 }, lit: 'fwrules', look: {}, scene: 'firewall',
    fig: "Firewall menerapkan aturannya",
  },
  {
    kicker: '2.6', title: "Mengelompokkan perangkat", sub: "segmen untuk kinerja dan keamanan",
    body: `
      <p class="lede">Segmentasi mengelompokkan perangkat ke dalam zona menurut peran yang sama, tingkat risiko keamanan, atau kebutuhan kinerja. Pertimbangkan fungsi setiap perangkat, risiko keamanannya, dan kebutuhan kinerjanya.</p>
      ${tbl(["kelompokkan menurut", 'to', "contohnya"], [['role', "menyederhanakan pemecahan masalah dan perluasan", "sistem kamera keamanan; perangkat media (konsol game, server streaming); perangkat keluarga (laptop, tablet, ponsel)"], ["tingkat risiko", "mengisolasi perangkat yang rentan atau tidak tepercaya, agar ancaman tidak menyebar", "komputer dan server kantor yang memerlukan keamanan tinggi; perangkat IoT (termostat, speaker, TV pintar), yang sering rentan; perangkat tamu pada segmen nirkabel terpisah"], ["kebutuhan kinerja", "memprioritaskan lalu lintas ber-bandwidth tinggi atau berlatensi rendah", "konsol dan komputer untuk bermain online; server media untuk streaming; perangkat untuk penyuntingan atau rendering video jarak jauh"], ["jenis pengguna", "mengurangi lalu lintas yang tidak perlu dan menyederhanakan kontrol akses", "departemen kantor seperti penjualan dan akuntansi; guru, siswa, dan teknisi"]])}
      <p>Gambar mengelompokkan ${M.ZDEV.length} perangkat yang sama (hipotetis) ${M.GROUPINGS.map(g => `by ${g.by}`).join(', then ')}. Sebuah perangkat dapat tergabung dalam zona yang berbeda menurut rencana yang berbeda: TV pintar adalah perangkat media menurut peran, perangkat IoT yang sering rentan menurut risiko, dan perangkat streaming menurut kinerja.</p>`,
    cam: { target: [ST.zones, 0.4, 0.4], az: -4, el: 40, dist: 44 }, lit: 'zpads', look: {}, scene: 'zones',
    fig: "Perangkat yang sama, dikelompokkan dengan tiga cara",
  },
];

const at = (s, k) => M.T(s, k);
const ledWord = { steady: "tetap (hijau)", flash: "berkedip (hijau)", red: 'red', off: 'unlit' };
export const PLATES = {
  net: { text: "Jaringan SOHO: satu LAN untuk beberapa pengguna, di balik satu koneksi ke ISP.", facts: () => [['endpoints', M.ENDPOINTS0.length], ["tautan berkabel", wired], ["tautan nirkabel", wless]] },
  gateway: { text: `Gateway nirkabel: satu perangkat yang menggabungkan ${gwParts.join(', ').replace(/, ([^,]*)$/, ' and $1')}.`, facts: () => [["alamat IP", S('gw').ip], ["alamat MAC", S('gw').mac]] },
  flows: { text: "Lalu lintas yang berbagi jaringan sekaligus: ponsel di internet, pekerjaan cetak, berkas yang disimpan ke NAS.", facts: () => M.FLOWS.map(f => [S(f[0]).name, `to ${S(f[f.length - 1]).name}`]) },
  sw4: { text: "Sebuah switch: menghubungkan perangkat berkabel dan mengelola lalu lintas di dalam LAN. Setiap port punya lampu indikator.", facts: () => [['ports', M.LIGHTS.ports]] },
  leds: { text: "Lampu indikator: hijau menyala tetap atau berkedip itu normal; merah atau oranye mungkin masalah perangkat keras atau kegagalan koneksi; padam mungkin port atau kabel rusak, atau kabel tercabut.", facts: s => { const t = at(s, 'lights'); return Array.from({ length: M.LIGHTS.ports }, (_, p) => [`port ${p + 1}`, ledWord[M.ledAt(p, t)]]); } },
  cables: { text: "Kabel Ethernet ke empat komputer. Perbaikan umum: pasang ulang kabel yang longgar, ganti yang rusak, coba port lain.", facts: () => M.LIGHTS.events.map(e => [`port ${e.port + 1}`, e.fixWith]) },
  pinger: { text: "Laptop, access point, dan gateway di antaranya dengan internet.", facts: s => [['connection', M.PING.runs[M.pingAt(at(s, 'ping')).r].how]] },
  echo: { text: `Setiap echo request pergi ke ${M.PING.host} dan balasannya kembali; perjalanan pulang-pergi diukur waktunya. Permintaan tanpa balasan tepat waktu dianggap hilang.`, facts: s => { const p = M.pingAt(at(s, 'ping')), st = M.PING_STATS[p.r]; return [['average', `${st.avg} ms`], ['loss', `${st.loss}%`], ['verdict', st.avg > M.PING.slow || st.loss > M.PING.lossOk ? "kemacetan atau masalah perangkat keras" : 'healthy']]; } },
  pingcli: { text: "Command prompt: balasan untuk setiap permintaan, lalu statistiknya.", facts: s => { const st = M.PING_STATS[M.pingAt(at(s, 'ping')).r]; return [['sent', st.sent], ['received', st.received], ['lost', `${st.lost} (${st.loss}%)`]]; } },
  ipclaptop: { text: "Laptop tanpa alamat yang layak: tidak dapat menjangkau server DHCP.", facts: s => [['address', M.ipcAt(at(s, 'ipcfg')).k >= 3 ? M.IPC.ip : M.IPC.apipa]] },
  dhcpsrv: { text: "Server DHCP milik router, yang mengotomatiskan pemberian dan konfigurasi IP.", facts: () => [['gives', `${M.IPC.ip} / ${M.IPC.mask}`], ['gateway', M.IPC.gw]] },
  ipccli: { text: "ipconfig menampilkan konfigurasi IP. Alamat dalam 169.254.x.x adalah APIPA: tidak ada alamat yang diberikan. /release dan /renew meminta DHCP lagi.", facts: s => { const k = M.ipcAt(at(s, 'ipcfg')).k; return [['command', ['ipconfig', "ipconfig /release", "ipconfig /renew", 'ipconfig', `ping ${M.PING.host}`][k]], ['address', k >= 3 ? M.IPC.ip : k >= 1 ? 'none' : M.IPC.apipa]]; } },
  lease: { text: "Jawaban server DHCP: sebuah alamat, subnet mask, dan default gateway.", facts: () => [["Alamat IPv4", M.IPC.ip], ["subnet mask", M.IPC.mask], ["gateway bawaan", M.IPC.gw]] },
  nic: { text: "Network interface card: yang diperlukan perangkat untuk terhubung ke jaringan. Alamat MAC-nya tertanam permanen di dalamnya.", facts: () => [["alamat MAC", M.MAC], ['bits', M.MAC_BITS]] },
  oui: { text: "Separuh pertama: Organizationally Unique Identifier, yang mengidentifikasi pabrikannya.", facts: () => [['OUI', M.MAC_BYTES.slice(0, 3).join(':')], ['bits', M.MAC_BITS / 2]] },
  devid: { text: "Separuh kedua: mengidentifikasi perangkat tertentu.", facts: s => { const k = M.macAt(at(s, 'mac')).k, b = M.MAC_BYTES[k]; return [["bagian perangkat", M.MAC_BYTES.slice(3).join(':')], [`byte ${b}`, `${parseInt(b, 16)} = ${M.toBits(parseInt(b, 16))}`]]; } },
  camsw: { text: "Sebuah switch: ia mempelajari alamat MAC mana ada di port mana dan meneruskan data hanya ke sana.", facts: () => [["port terpakai", M.CAM.length]] },
  camhosts: { text: "Tiga perangkat, masing-masing di port sendiri, masing-masing dengan alamat MAC sendiri.", facts: () => M.CAM.map(([d, m]) => [d, m]) },
  frame: { text: "Data dari satu perangkat ke perangkat lain. Switch membaca alamat MAC tujuan.", facts: s => { const c = M.camAt(at(s, 'cam')); return [['from', c.from], ['to', c.to], ["keluar dari port", M.CAM.find(r => r[0] === c.to)[2]]]; } },
  camtable: { text: "Tabel CAM (content addressable memory): alamat MAC ke port.", facts: s => { const c = M.camAt(at(s, 'cam')), r = M.CAM.find(x => x[0] === c.to); return [["dicari", r[1]], ['port', r[2]]]; } },
  bits: { text: "Alamat IPv4: 32 bit, dalam empat oktet masing-masing 8 bit.", facts: s => { const k = M.ipv4At(at(s, 'ipv4')).k, b = M.IPV4_BITS.split('.')[k]; return [[`octet ${k + 1}`, b], ['decimal', M.fromBits(b)]]; } },
  octetbox: { text: "Setiap oktet ditulis sebagai bilangan desimal dari 0 sampai 255, keempatnya dipisahkan titik.", facts: () => [["desimal bertitik", M.IPV4]] },
  ipblocks: { text: "Alamat itu, oktet demi oktet.", facts: s => { const [ip, mk] = M.MASKED[M.maskAt(at(s, 'mask')).k]; return [['address', ip], ["ID jaringan", M.networkId(ip, mk)]]; } },
  maskblocks: { text: "Subnet mask: oktet 255-nya adalah bit jaringan, oktet 0-nya bit host.", facts: s => { const [, mk] = M.MASKED[M.maskAt(at(s, 'mask')).k], c = M.CLASSES.find(x => x.mask === mk); return [['mask', mk], ['class', c.cls], ["alamat host", M.comma(c.hosts)]]; } },
  lanpad: { text: "LAN: perangkatnya memiliki alamat privat, yang tidak dapat dijangkau langsung dari luar.", facts: () => [['laptop', M.KINDS.lan]] },
  edge: { text: "Router: alamat publiknya, yang diberikan ISP, adalah yang dilihat internet.", facts: () => [["alamat publik", M.KINDS.pub]] },
  inet: { text: "Internet, yang routernya membuang data apa pun yang ditujukan ke alamat IP privat.", facts: () => [["server web", M.KINDS.web]] },
  kpk: { text: "Tiga perjalanan: keluar ke web, masuk dari internet ke alamat privat, dan ke alamat loopback.", facts: s => { const k = M.kindsAt(at(s, 'kinds')).k; return [['now', ["keluar melalui alamat publik", "dibuang: tujuan privat", `${M.LOOPBACK}: laptop itu sendiri`][k]]]; } },
  arplan: { text: "Satu jaringan lokal: sebuah switch dan empat perangkat.", facts: () => [['devices', M.ARP.hosts.length + 1]] },
  arpreq: { text: "Permintaan ARP, dikirim ke setiap perangkat: “siapa yang punya alamat IP ini?”", facts: () => [["menanyakan", M.ARP.target[1]], ['from', M.ARP.from[1]]] },
  arprep: { text: "Balasan ARP, dari satu perangkat dengan alamat IP itu: alamat MAC-nya.", facts: () => [[M.ARP.target[1], M.ARP.target[2]]] },
  ...Object.fromEntries(M.ENDPOINTS.map((g, i) => [`ep${i}`, { text: `${g.group[0].toUpperCase()}${g.group.slice(1)}: ideal untuk ${g.ideal}.`, facts: () => g.kinds.map(([, n], j) => [`${j + 1}`, n]) }])),
  ...Object.fromEntries(M.MEDIA.map(m => [m.id, { text: `${m.name}. ${m.emi[0].toUpperCase()}${m.emi.slice(1)}.`, facts: () => [['cost', m.cost], ['installation', m.install], ['speed', m.speed]] }])),
  emi: { text: "Lampu neon: sumber interferensi elektromagnetik (EMI), seperti peralatan HVAC atau perangkat elektronik yang memancarkan sinyal radio.", facts: () => [["paling terdampak", "nirkabel dan UTP"], ['immune', "serat optik"]] },
  dhcpsrv2: { text: `Server DHCP milik router dan kumpulan alamatnya: ${M.POOL.net}.${M.POOL.first}–${M.POOL.last}.`, facts: s => [['pool', M.POOL.size], ["sedang disewa", M.leasesAt(at(s, 'dhcp')).size]] },
  dyn: { text: "Alamat dinamis: hanya diberikan kepada perangkat yang sedang terhubung, dan dipakai ulang setelah mereka pergi.", facts: s => [...M.leasesAt(at(s, 'dhcp'))].map(([d, n]) => [d, `${M.POOL.net}.${n}`]) },
  static: { text: "Alamat statis: diatur manual, di luar kumpulan, sehingga perangkat ini selalu ditemukan di tempat yang sama.", facts: () => M.STATIC.map(([d, ip]) => [d, ip]) },
  aiprompt: { text: "Prompt yang baik menyebut pengguna, perangkat, cara internet dipakai, dan anggaran.", facts: () => [['users', M.AI.prompt.users], ['devices', M.AI.prompt.devices], ['budget', `$${M.AI.prompt.budget}`]] },
  aisug: { text: `Saran AI: secara teknis masuk akal untuk kantor besar, tetapi terlalu rumit dan melebihi anggaran di sini, dan ${M.AI.badNet} bukan rentang privat.`, facts: () => [['cost', `$${M.comma(M.AI.costS)}`], ['devices', M.AI.suggested.length]] },
  aifit: { text: "Yang pas: gateway nirkabel dan switch kecil. Sederhana, realistis, dan sesuai anggaran.", facts: () => [['cost', `$${M.AI.costF}`], ['devices', M.AI.fit.length]] },
  nasbox: { text: "Host: sebuah NAS, tersambung kabel ke jaringan, dengan alamat statis dan folder yang dibagikan.", facts: s => { const k = M.serverAt(at(s, 'server')).k; return [["alamat IP", M.SERVER.ip], ["nama host", M.SERVER.name], ["langkah selesai", `${k} of ${M.SERVER.steps.length}`]]; } },
  clients: { text: "Perangkat lain di jaringan, yang mengakses media, berkas, dan game yang dibagikan.", facts: () => M.SERVER.clients.map(([c, f]) => [c, f]) },
  streams: { text: "Verifikasi: perangkat lain menjangkau server dan membuka apa yang dibagikannya.", facts: () => M.SERVER.clients.map(([c, f]) => [c, f]) },
  latnet: { text: "Jaringan rumah: sebuah router, laptop dan NAS, perangkat IoT, dan ponsel seorang tamu.", facts: () => [["Perangkat IoT", M.LATERAL.iot.join(', ')], ["perangkat utama", M.LATERAL.main.join(', ')], ['guest', M.LATERAL.guest.join(', ')]] },
  attack: { text: "Jalur musuh: masuk lewat perangkat IoT yang lemah, lalu bergerak lateral ke yang lainnya.", facts: s => { const d = M.latAt(at(s, 'lateral')).d; return [['reached', M.LATERAL.hops[Math.min(M.LATERAL.hops.length - 1, Math.floor(d + 1e-6))]], ["jalan masuk", M.LATERAL.weak]]; } },
  segwall: { text: "Kontrol: perangkat IoT diisolasi pada segmennya sendiri, jaringan tamu terpisah, dan kredensial bawaan diganti.", facts: () => [["segmen IoT", "terpisah dari perangkat penting"], ['guests', "jaringan sendiri"], ['Wi-Fi', "WPA3, WPS nonaktif"]] },
  fwall: { text: "Firewall, di antara LAN dan internet.", facts: () => [['rules', M.RULES.length]] },
  fwrules: { text: "Aturan, diperiksa dari atas; aturan pertama yang cocok yang menentukan.", facts: s => { const f = M.fwAt(at(s, 'firewall')); return [['packet', `${f.p[0]} ${f.p[1]} ${f.p[2]}`], ['matched', `rule ${f.rule + 1}`], ['action', M.RULES[f.rule][0]]]; } },
  fwpk: { text: "Paket yang bertemu firewall, masing-masing dengan arah, protokol, dan port.", facts: () => M.FW_PACKETS.map((p, i) => [`${i + 1}`, `${p.join(' ')}: ${M.RULES[M.ruleFor(p)][0]}`]) },
  zpads: { text: "Zona: kelompok perangkat pada segmennya masing-masing.", facts: s => { const g = M.GROUPINGS[M.zonesAt(at(s, 'zones')).k]; return [["dikelompokkan menurut", g.by], ...g.zones.map(([z, ds]) => [z, ds.length])]; } },
  zdevs: { text: `${M.ZDEV.length} perangkat yang sama di bawah setiap rencana.`, facts: () => [['devices', M.ZDEV.length]] },
};

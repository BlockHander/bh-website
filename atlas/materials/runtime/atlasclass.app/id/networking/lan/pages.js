// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const E = M.EVENT, [P, S, G] = M.SEGS, TR = M.TR, SB = M.SUB, A = M.SUB_A, B = M.SUB_B, PL = M.POOL;
const code = s => `<code>${s}</code>`;
const oct = a => a.split('.').map(M.octBits).join('.');
// whole sentences, one per case, so each translates as a sentence
const verdict = p => {
  const [a, b, c] = M.CMP, s1 = M.sameNet(a, b, p), s2 = M.sameNet(a, c, p);
  return s1 && s2 ? `${b} dan ${c} sama-sama berada di jaringan yang sama dengan ${a}` : s1 ? `${b} berada di jaringan yang sama dengan ${a}, sedangkan ${c} tidak`
    : s2 ? `${b} berada di jaringan yang berbeda dari ${a}, sedangkan ${c} berada di jaringan yang sama` : `${b} dan ${c} sama-sama berada di jaringan yang berbeda dari ${a}`;
};
const aclTable = rules => tbl(['rule', 'action', 'direction', 'protocol', 'port', 'from'], rules.map(([n, a, pr, p]) => [n, a, 'inbound', pr, p, 'ALL']));
const firstHit = (proto, port) => M.ACL[M.firstMatch(M.ACL, proto, port)];

export const PAGES = [
  {
    kicker: "Bab 3", title: "Mengelola banyak koneksi", sub: "merencanakan, membangun, mengamankan, dan memperbaiki LAN tersegmentasi",
    body: `
      <p class="lede">Sebuah sekolah mengadakan turnamen game: pemain, pelatih, staf, juri, dan penonton, semuanya dalam satu jaringan, dengan siaran langsung yang tidak boleh terputus.</p>
      <p>Satu jaringan datar akan menaruh ponsel penonton di samping server yang menjalankan siaran. Maka jaringan ini <b>disegmentasi</b>: pemain, staf, dan tamu masing-masing mendapat bagian sendiri, dengan rentang alamat sendiri, dihubungkan oleh sebuah router.</p>
      <p>Pada gambar (sebuah acara hipotetis), PC seorang pemain mengirim ke PC streaming: lewat switch pemain, naik ke router, turun ke switch staf. Kemudian ponsel seorang tamu menjangkau internet lewat jaringan nirkabelnya sendiri, tanpa pernah menyentuh segmen staf.</p>
      <p>Ini adalah Unit 3 AP Networking, unit ketiga dari empat: dari satu perangkat (Unit 1) dan jaringan kantor kecil atau rumah (Unit 2) menuju <b>local area network dengan banyak segmen</b>, sebelum jaringan global di Unit 4. Unit ini merencanakan jaringan (3.1), membangunnya dengan switch dan topologi (3.2), mengonfigurasi dan memverifikasi alamat serta akses nirkabel (3.3), mengamankan batas-batasnya (3.4) dan lalu lintasnya (3.5), serta mendokumentasikan dan memecahkan masalahnya (3.6).</p>`,
    cam: { target: [ST.lan + 4.6, 0.4, 0.6], az: -6, el: 36, dist: 77 }, lit: 'lanpk', look: { ai: 0, doc: 0 }, scene: 'lan',
    fig: "Jaringan acara tersegmentasi",
  },
  {
    kicker: '3.1', title: "Memilih perangkat endpoint", sub: "perangkat mengikuti peran pengguna",
    body: `
      <p class="lede">Perangkat yang dibutuhkan jaringan tersegmentasi bergantung pada setiap <b>peran pengguna</b> dan <b>kinerja</b> yang diperlukan. Sering kali diperlukan beberapa jenis perangkat.</p>
      ${tbl(["peran di acara", 'device', 'because'], M.ROLES.map(([r, d, w]) => [r, d, w]))}
      <p><b>Laptop</b> cocok untuk pengguna yang bekerja di beberapa platform berbasis browser, banyak mengetik, atau multitasking antaraplikasi. <b>Tablet dan ponsel pintar</b> cocok untuk akses seluler ke formulir atau dasbor, untuk melihat dan memperbarui data dengan cepat.</p>
      <p>Jika frame rate tinggi dan latensi input rendah penting (esports, kompetisi keamanan siber, penyuntingan dan rendering video, analisis data besar), pekerjaan itu membutuhkan <b>konsol game, desktop, atau laptop berkinerja tinggi</b>.</p>
      <p><b>Workstation manajemen dan server lokal</b> sebaiknya berupa desktop atau laptop berkinerja tinggi dengan <b>port Ethernet berkabel</b>, untuk akses yang andal dan konsisten ke alat administratif seperti hosting berkas dan streaming. Batang pada gambar menunjukkan kinerja yang dibutuhkan setiap peran.</p>`,
    cam: { target: [ST.roles + 0.4, 0.8, 0.2], az: -4, el: 26, dist: 42 }, lit: 'rolesHi', look: {}, scene: 'roles',
    fig: "Satu perangkat untuk setiap peran",
  },
  {
    kicker: '3.1', title: "Berkabel atau nirkabel, dan berapa banyak", sub: "access point, port switch, router",
    body: `
      <p class="lede">Koneksi yang didapat sebuah perangkat bergantung pada fungsi utamanya dan kinerja yang dibutuhkan.</p>
      <p><b>Nirkabel</b> memberi akses yang dapat diskalakan untuk banyak perangkat. Pakai untuk <b>jaringan tamu</b> (pengunjung yang membutuhkan akses internet dasar tetapi tidak boleh menjangkau sumber daya internal), <b>jaringan internal</b> untuk pengguna biasa, dan <b>jaringan administrator</b> untuk akses seluler yang aman ke alat dan data administratif.</p>
      <p>Satu access point nirkabel (<b>WAP</b>) biasanya mendukung ${M.WAP.mobileLo}–${M.WAP.mobileHi} perangkat seluler atau hingga ${M.WAP.computers} komputer atau laptop. Kekuatan sinyal turun seiring jarak dan rintangan seperti dinding atau EMI, sehingga ruang yang luas atau tidak beraturan mungkin membutuhkan beberapa. Dengan perencanaan ${M.WAP.mobileLo} per WAP, ${E.phones} ponsel penonton acara membutuhkan ${E.phones} ÷ ${M.WAP.mobileLo} = ${M.WAPS_GUEST} WAP (${M.WAPS_GUEST_HI} masing-masing ${M.WAP.mobileHi}); laptop staf dan tablet juri membutuhkan ${M.WAPS_STAFF} lagi.</p>
      <p>Koneksi <b>berkabel</b> untuk perangkat yang membutuhkan keandalan tinggi, latensi rendah, atau transfer data besar: komputer gaming pemain, serta workstation manajemen, server, dan peralatan siaran langsung. Setiap koneksi berkabel membutuhkan <b>port pada switch</b>, jadi hitunglah perangkat berkabel, port pada setiap switch, kabel (jumlah dan panjang), dan switch:</p>
      ${tbl(['', 'count'], [["perangkat berkabel", `${E.gaming} + ${E.server} + ${E.stream} + ${E.mgmt} = ${M.WIRED}`], ["WAP, masing-masing di satu port", M.WAPS], ["port yang dibutuhkan", M.PORTS], [`port kosong per switch ${M.SW.ports} port (1 uplink)`, M.SW_FREE], ['switches', `⌈${M.PORTS} ÷ ${M.SW_FREE}⌉ = ${M.SWITCHES}`]])}
      <p><b>Router</b> menghubungkan segmen dan mengarahkan data di antaranya berdasarkan alamat IP. Setiap perangkat di jaringan tersegmentasi diberi <b>gateway bawaan</b>, yaitu router, agar dapat mengirim ke segmen lain atau ke internet.</p>`,
    cam: { target: [ST.count - 0.6, 0.6, 0.4], az: -4, el: 32, dist: 46 }, lit: 'switches', look: {}, scene: 'count',
    fig: "Menghitung WAP, port, dan switch",
  },
  {
    kicker: '3.2', title: "Bagaimana data melewati segmen", sub: "switch atau gateway: host yang memutuskan",
    body: `
      <p class="lede"><b>Jaringan tersegmentasi</b> membagi perangkat menjadi kelompok untuk meningkatkan kinerja, pengelolaan, dan keamanan. Setiap segmen memiliki rentang alamat IP sendiri, biasanya untuk satu jenis pengguna, fungsi, atau sumber daya. Segmen dapat dibuat secara fisik, dengan perangkat keras, atau secara logis, dengan konfigurasi perangkat lunak.</p>
      <p>Untuk mengirim data, host membuat <b>paket</b> yang headernya berisi alamat IP sumber, alamat IP tujuan, dan informasi lain untuk perutean. Host membandingkan alamat IPv4 dan subnet mask miliknya dengan tujuan:</p>
      <p>Jika tujuan berada di <b>segmen yang sama</b>, data langsung menuju <b>alamat MAC</b> tujuan melalui switch. Pada gambar, ${TR.src}/${TR.p} mengirim ke ${TR.near}: jaringan yang sama, sehingga switch mengantarkannya.</p>
      <p>Jika tujuan berada di <b>jaringan atau segmen yang berbeda</b>, data menuju <b>gateway bawaan</b>, yaitu router (${TR.gw}). <b>Tabel perutean</b> router mencantumkan rute yang dapat ditempuh paket; router membandingkan alamat tujuan dengan entrinya dan meneruskan paket ke switch di segmen yang tepat, yang mengantarkannya. ${TR.far} cocok dengan ${M.RTABLE[M.lookup(TR.far)][0]}, jadi paket keluar lewat ${M.RTABLE[M.lookup(TR.far)][1]}:</p>
      ${tbl(['destination', "kirim ke"], M.RTABLE)}`,
    cam: { target: [ST.travel - 1.0, 1, 0], az: -4, el: 30, dist: 42 }, lit: 'rtable', look: {}, scene: 'travel',
    fig: "Segmen sama, segmen lain",
  },
  {
    kicker: '3.2', title: "Cara menyegmentasi", sub: "perangkat keras, VLAN, subnet, SSID",
    body: `
      <p class="lede">Kelompokkan perangkat, aplikasi, dan layanan menurut <b>sensitivitas</b>, <b>kebutuhan akses</b>, dan <b>kebutuhan lalu lintas</b>. Memisahkan akses tamu, perangkat IoT, workstation pengguna, dan layanan internal mengurangi kemacetan akibat pesan broadcast dan membatasi kemampuan musuh untuk bergerak secara lateral.</p>
      ${tbl(['method', 'how', "pakai bila"], [
        ['physical', "switch, router, atau pengkabelan terpisah membangun subjaringan terisolasi", "isolasi dan keamanan maksimum diperlukan: zona terbatas, departemen terpisah. Kuat, tetapi lebih rumit dan mahal"],
        ['VLANs', "port pada satu switch ditetapkan ke LAN virtual yang berbeda", "departemen, jenis perangkat, atau peran pengguna berbagi perangkat keras; tanpa perangkat keras tambahan"],
        ['subnetting', "jaringan besar dibagi menjadi rentang alamat yang lebih kecil", "firewall harus menegakkan aturan antarkelompok IP, atau broadcast harus ditahan"],
        ["beberapa SSID", "setiap nama jaringan nirkabel masuk ke VLAN atau subnet-nya sendiri", "kelompok seperti staf dan tamu memerlukan akses nirkabel terpisah"]])}
      <p>Di sisi kiri gambar adalah kantor dari kerangka kursus: komputer, telepon VoIP, dan printer pada satu <b>switch terkelola</b>, port-nya dibagi ke ${M.VLANS.length} VLAN (${M.VLANS.map(v => `${v.id} ${v.name}`).join(', ')}). Mereka berbagi perangkat keras, tetapi frame setiap VLAN hanya menjangkau port miliknya sendiri.</p>
      <p>Di sisi kanan, sebuah lab pengujian pada switch dan router sendiri, tanpa kabel ke yang lain: <b>segmentasi fisik</b>, seperti pada contoh universitas dari kerangka kursus.</p>`,
    cam: { target: [ST.seg + 1.2, 0.6, 0.6], az: -4, el: 32, dist: 40 }, lit: 'vlans', look: {}, scene: 'seg',
    fig: "VLAN pada satu switch; sebuah lab terpisah",
  },
  {
    kicker: '3.2', title: "Topologi berkabel", sub: "star, mesh, dan hibrida",
    body: `
      <p class="lede"><b>Topologi</b> dipilih sesuai kebutuhan jaringan: <b>keandalan</b>, <b>biaya</b>, dan <b>kemudahan pemeliharaan</b>. Jaringan modern biasanya memakai star, mesh, dan hibrida; bus dan ring umumnya dihindari karena toleransi kesalahan dan skalabilitasnya yang terbatas.</p>
      <p>Pada topologi <b>star</b>, setiap node terhubung secara tidak langsung ke semua node lain melalui perangkat pusat, biasanya switch. Semua data melewatinya, sehingga jaringan mudah diskalakan dan dipecahkan masalahnya. Pada topologi <b>mesh</b>, setiap node terhubung langsung ke semua node lain: banyak jalur, toleransi kesalahan tinggi, tetapi lebih banyak kabel, perangkat, dan pengelolaan. ${M.TOPO_N} node membutuhkan ${M.STAR_LINKS} kabel sebagai star dan ${M.TOPO_N} × ${M.TOPO_N - 1} ÷ 2 = ${M.MESH_LINKS} sebagai mesh penuh.</p>
      ${tbl(['', 'star', 'mesh'], [['reliability', "node terhubung secara mandiri, tetapi switch pusat adalah titik kegagalan tunggal", "lebih andal: jalur lain tetap berjalan saat satu koneksi gagal"], ['cost', "relatif hemat biaya: kabel dan perangkat keras minimal", "lebih mahal dan rumit: banyak koneksi dan kabel"], ["pemasangan dan perawatan", "mudah dipasang, diskalakan, dan dipecahkan masalahnya; ideal bila sumber daya terbatas", "lebih rumit dipasang, diskalakan, dan dirawat; ideal bila ada dukungan khusus"]])}
      <p>Pada gambar, satu kabel putus di masing-masing: star kehilangan satu node, mesh tidak kehilangan apa pun. Lalu switch milik star gagal, dan setiap node terputus. Topologi <b>hibrida</b> menggabungkan star dan mesh untuk menyeimbangkan kinerja, keandalan, dan biaya, lazim pada LAN besar yang segmennya memiliki kebutuhan berbeda.</p>`,
    cam: { target: [ST.topo, 0.4, 0.4], az: -4, el: 40, dist: 42 }, lit: 'mesh', look: {}, scene: 'topo',
    fig: "Star dan mesh, masing-masing satu kegagalan",
  },
  {
    kicker: '3.2', title: "Memeriksa rancangan buatan AI", sub: "gagasan berguna, diverifikasi sebelum dipakai",
    body: `
      <p class="lede">Alat AI dapat menyarankan topologi, strategi segmentasi, dan perangkat untuk LAN tersegmentasi. Hasilnya hanya sebaik prompt-nya, dan harus diperiksa.</p>
      <p>Sebuah prompt sebaiknya menyatakan <b>persyaratan teknis</b>: aliran lalu lintas, kebijakan keamanan, kebutuhan redundansi, dan kendala tata letak fisik. Prompt yang tidak lengkap dapat menghasilkan rancangan yang cacat atau parsial.</p>
      <p>Saran AI dapat memiliki <b>segmen yang hilang atau tidak lengkap</b>, hanya memenuhi sebagian persyaratan, atau memakai perangkat atau koneksi yang bukan solusi terbaik. Sebuah saran bisa akurat secara teknis namun menambah <b>kerumitan atau biaya yang tidak perlu</b>.</p>
      <p>Pada gambar, sebuah AI diminta merancang jaringan acara tetapi prompt-nya tidak pernah menyebut penonton. Rancangannya akurat untuk pemain dan staf, tetapi <b>tidak punya segmen tamu</b>: ponsel penonton harus bergabung ke jaringan nirkabel staf.</p>
      <p>Alat AI berharga untuk menghasilkan gagasan dan menemukan area yang perlu diwaspadai atau diperbaiki. Namun evaluasi dan verifikasi setiap keluaran terhadap kebutuhan, tujuan, dan kendala jaringan <b>sebelum menerapkannya</b>.</p>`,
    cam: { target: [ST.lan + 2.6, 0.4, 0.6], az: -6, el: 36, dist: 54 }, lit: 'languest', look: { ai: 1, doc: 0 }, scene: 'lan',
    fig: "Rancangan AI dengan segmen yang hilang",
  },
  {
    kicker: '3.3', title: "Alamat statis dan dinamis", sub: "diatur manual, atau disewa lewat DHCP",
    body: `
      <p class="lede">Alamat IP <b>statis</b> ditetapkan secara manual. Alamat <b>dinamis</b> <b>disewa</b> dari server DHCP, yang mengelola kolam alamat yang tersedia.</p>
      <p>Untuk mengatur alamat statis pada sebuah host, buka pengaturan jaringannya lalu masukkan <b>alamat IP</b>, <b>subnet mask</b>, dan <b>gateway bawaan</b>. Setiap alamat IP di LAN harus <b>unik</b> dan <b>berada dalam rentang alamat jaringan</b>. Server pada gambar bersifat statis, ${PL.static}.</p>
      <p><b>Server DHCP</b>, biasanya tertanam di router atau switch, memberikan alamat dari kolamnya ke host secara otomatis. Untuk mengonfigurasi kolam, buka antarmuka web atau CLI perangkat, lalu:</p>
      ${tbl(['setting', "pada gambar (hipotetis)"], [["rentang alamat kolam", `${PL.first} – ${PL.last}`], ["subnet mask", PL.mask], ["gateway bawaan", PL.gw], ["alamat jaringan", PL.net], ["sewa (frekuensi pembaruan)", `${PL.lease} hours`]])}
      <p>Pada host, DHCP diaktifkan dengan memilih <b>memperoleh alamat IP secara otomatis</b> di pengaturan jaringannya.</p>
      <p>Kemudian <b>verifikasi</b> bahwa konfigurasi IP, subnet mask, gateway bawaan, dan alamat MAC sesuai dengan pengaturan yang dimaksud, dengan ${code('ipconfig')}, ${code('ifconfig')}, atau pengaturan jaringan. Alamat MAC mungkin ditampilkan sebagai “Physical Address,” “Hardware Address,” atau “Ether Address.”</p>`,
    cam: { target: [ST.dhcp + 1.2, 1.2, 0], az: -4, el: 24, dist: 40 }, lit: 'pool', look: {}, scene: 'dhcp',
    fig: "Kolam DHCP yang menyewakan alamat",
  },
  {
    kicker: '3.3', title: "Jaringan sama atau bukan?", sub: "bit jaringan, bit host, dan mask",
    body: `
      <p class="lede">Alamat IPv4 terdiri dari 32 bit. Desimal bertitik menuliskannya sebagai empat <b>oktet</b> berisi delapan bit, masing-masing diubah menjadi bilangan desimal dari 0 sampai 255: ${M.CMP[0]} adalah ${oct(M.CMP[0])}.</p>
      <p>Ke-32 bit itu terbagi menjadi <b>bit jaringan</b> dan <b>bit host</b>. <b>Subnet mask</b> yang dipasangkan dengan alamat menyatakan mana yang mana: deretan angka satu (bit jaringan) diikuti deretan angka nol (bit host). <b>Notasi CIDR</b> menulis garis miring dan jumlah angka satu:</p>
      ${tbl(['CIDR', "mask dalam biner", "desimal bertitik"], [24, 16, 26].map(p => [`/${p}`, `<span style="font-size:.86em">${M.bits32(M.maskNum(p)).match(/.{8}/g).join('.')}</span>`, M.mask(p)]))}
      <p>Dua alamat IPv4 berada di <b>jaringan yang sama</b> ketika bit jaringan dan mask-nya cocok. Bandingkan bagian jaringan dari tiap alamat di bawah mask; jika sama, jaringannya pun sama.</p>
      <p>Dengan ${M.mask(24)}, tiga oktet pertama adalah bit jaringan: ${M.CMP[0]} dan ${M.CMP[1]} sama-sama 192.168.1 dan berada di jaringan yang sama, sedangkan ${M.CMP[2]} (192.168.2) tidak. Gambar mencoba ketiga mask pada alamat-alamat itu. Pada /16 hanya 192.168 yang dibandingkan: ${verdict(16)}. Pada /26 bit jaringan masuk dua bit ke oktet terakhir, tempat 10 dan 20 sama-sama diawali 00: ${verdict(26)}.</p>`,
    cam: { target: [ST.mask - 0.8, 2.0, 0], az: -2, el: 8, dist: 42 }, lit: 'maskrow', look: {}, scene: 'mask',
    fig: "Membandingkan bit jaringan",
  },
  {
    kicker: '3.3', title: "Menghubungkan dan mengonfigurasi LAN", sub: "rancang dulu, lalu bangun dan verifikasi",
    body: `
      <p class="lede">Rancangan jaringan dibuat <b>sebelum</b> perangkat apa pun dihubungkan: identifikasi perangkat, pengkabelan, dan kebutuhan jaringan, lalu pilih topologi dan pengaturannya.</p>
      ${tbl(["untuk membangunnya kamu butuh", 'for'], [["pengkabelan yang sesuai", "menghubungkan perangkat"], ["pengupas kabel", "melepas selubung isolasi"], ["konektor seperti RJ45", "menyambungkan kabel Ethernet ke perangkat"], ["tang crimping", "memasang konektor pada kabel"], ["alat penataan dan pelabelan kabel", "merapikan dan mengamankan kabel dan kabel daya"], ["perangkat jaringan dan endpoint", "jaringan itu sendiri"], ["kacamata pengaman dan sarung tangan", "keselamatan pribadi"]])}
      <p>Kata sandi, alamat IP, dan subnet mask sebuah <b>switch</b> dapat diatur manual di CLI atau GUI pada <b>konsol manajemen</b>-nya, yang dijangkau lewat <b>kabel konsol</b>. Gambar mengetikkan contoh bergaya Cisco.</p>
      <p><b>Router</b> (atau gateway) diperlukan untuk menjangkau jaringan eksternal, termasuk internet. Router dikonfigurasi dengan alamat IP dan subnet mask agar berperan sebagai <b>gateway bawaan</b> bagi perangkat lokal. <b>WAP</b>, atau fitur nirkabel pada router nirkabel, menambah akses nirkabel; ia diberi SSID, pengaturan keamanan nirkabel, alamat IP, dan subnet mask.</p>
      <p><b>Endpoint</b> mendapat alamat IP dan mask yang sesuai dengan jaringan, satu per satu (statis) atau otomatis (DHCP). Lalu verifikasi dengan ${code('ping')}, yang mengirim paket <b>ICMP</b> ke sebuah alamat; perangkat yang terhubung akan menjawab. ${code(`ping ${M.GW1}`)} menguji jalur ke gateway.</p>`,
    cam: { target: [ST.build - 1.6, 1.2, 0.4], az: -4, el: 26, dist: 46 }, lit: 'console', look: {}, scene: 'build',
    fig: "Konfigurasi, hubungkan, verifikasi",
  },
  {
    kicker: '3.3', title: "Jaringan nirkabel internal dan tamu", sub: "dua SSID pada satu access point",
    body: `
      <p class="lede">Kebanyakan WAP dapat membuat <b>jaringan tamu</b>: akses internet tanpa akses ke jaringan internal, sebuah tingkat perlindungan bagi jaringan utama.</p>
      <p>Konfigurasikan jaringan nirkabel <b>internal</b> <b>lebih dulu</b>, untuk memastikan pengaturannya benar dan perangkat serta sumber daya internal dapat berkomunikasi: SSID dengan kata sandi kuat, enkripsi <b>WPA2 atau WPA3</b>, dan <b>WPS dinonaktifkan</b>.</p>
      <p>Lalu aktifkan jaringan tamu di pengaturan router atau access point, biasanya dijangkau dengan mengetik alamat IP perangkat di browser web dan masuk dengan kredensial administrator. Jaringan tamu dikonfigurasi seperti jaringan nirkabel lainnya, dengan <b>SSID terpisah</b>, kata sandi kuat, dan WPA2 atau WPA3.</p>
      ${tbl(['SSID', 'security', 'for'], M.SSIDS.map(s => [s.name, s.sec, s.role]))}
      <p>Langkah lain pada jaringan tamu: <b>batasi jumlah perangkat</b>, <b>nonaktifkan akses ke jaringan internal</b>, atur <b>jam akses atau batas waktu sesi</b>, dan aktifkan <b>captive portal</b> tempat pengguna login dan menyetujui ketentuan penggunaan.</p>
      <p><b>Verifikasi</b> dengan menghubungkan sebuah perangkat: seperti pada gambar, perangkat itu seharusnya menjangkau internet tetapi tidak sumber daya internal.</p>`,
    cam: { target: [ST.guest - 0.6, 0.8, 0], az: -4, el: 30, dist: 40 }, lit: 'guestnet', look: {}, scene: 'guest',
    fig: "Tamu keluar ke internet, tidak masuk",
  },
  {
    kicker: '3.4', title: "Ancaman dan kontrol dalam LAN tersegmentasi", sub: "hak istimewa paling sedikit, segmen demi segmen",
    body: `
      <p class="lede">Banyak jenis pengguna dan perangkat membawa tiga dampak umum: <b>akses tanpa izin</b>, <b>koneksi perangkat yang belum diverifikasi</b>, dan <b>data yang terbuka</b>. Kontrol akses menjaga kerahasiaan, integritas, dan ketersediaan data.</p>
      <p>Akses tanpa izin ke sistem administratif atau data rahasia terjadi ketika kelompok pengguna, perangkat, atau sumber daya <b>tidak dipisahkan dengan benar</b>; hal itu juga dapat mengganggu sumber daya bersama atau produktivitas. Keamanan nirkabel yang lemah (kata sandi sederhana, enkripsi usang seperti <b>WEP</b>, atau tanpa enkripsi) membuka data. <b>Perangkat tak dikenal</b> dapat mencegat lalu lintas, menyebarkan malware, atau melewati kontrol. Bila aturan firewall lemah atau salah konfigurasi, musuh dapat <b>bergerak lateral</b> antarsegmen.</p>
      <p>Kontrol mengikuti <b>prinsip hak istimewa paling sedikit</b> (least privilege): pengguna dan perangkat hanya mendapat akses minimum yang mereka butuhkan.</p>
      ${tbl(["untuk membatasi", 'controls'], [["akses tanpa izin", "jaringan nirkabel tamu yang terisolasi; rentang IP atau kolam DHCP berbeda untuk tiap kelompok perangkat; segmentasi fisik"], ["keamanan nirkabel yang lemah", "SSID unik untuk segmen; kata sandi kuat; WPA2 atau WPA3"], ["perangkat tak dikenal", "pemfilteran alamat MAC; mengatur port yang tidak dipakai ke status down; reservasi DHCP hanya untuk perangkat yang dikenal"], ["pergerakan lateral", "hanya layanan penting (seperti pencetakan) yang melintasi segmen; aturan tolak secara bawaan antarsubnet"]])}
      <p>Pada gambar, sebuah laptop tak dikenal dicolokkan ke port aktif yang tidak dipakai dan menyelinap lewat celah yang salah konfigurasi menuju server admin. Lalu kontrol diterapkan: port dimatikan, celah ditutup dengan aturan tolak secara bawaan, dan hanya pencetakan yang masih melintas.</p>`,
    cam: { target: [ST.threat - 0.2, 0.6, 0.4], az: -4, el: 38, dist: 40 }, lit: 'walls', look: {}, scene: 'threat',
    fig: "Pergerakan lateral, lalu diblokir",
  },
  {
    kicker: '3.4', title: "Subnetting", sub: "bit host yang dipinjamkan ke jaringan",
    body: `
      <p class="lede"><b>Subnetting</b> membagi jaringan menjadi bagian-bagian lebih kecil yang disebut <b>subnet</b>, yang membantu mengatasi kemacetan, keamanan, dan pengelolaan. Bit host dialihkan menjadi bit jaringan, sehingga setiap subnet memiliki lebih sedikit alamat host.</p>
      <p>${SB.net}/${SB.p} memiliki ${SB.bits} bit host: 2<sup>${SB.bits}</sup> = ${SB.total} alamat. Yang pertama adalah <b>alamat jaringan</b>, yang mengidentifikasi subnet; yang terakhir adalah <b>alamat broadcast</b>, yang menjangkau setiap perangkat di dalamnya. <b>Rentang host yang dapat dipakai</b> berada di antaranya: ${SB.usable} alamat. Jaringan dengan <i>n</i> bit host menampung 2<sup><i>n</i></sup> − 2 host.</p>
      <p>Mengubah mask menjadi ${M.mask(SB.half)} (/${SB.half}) menghasilkan dua subnet: ${SB.net} – ${M.SUB_HALVES[0].bc} dan ${M.SUB_HALVES[1].net} – ${M.SUB_HALVES[1].bc}, masing-masing dengan alamat jaringan dan alamat broadcast sendiri.</p>
      <p>Ukuran yang tepat adalah blok <b>terkecil</b> yang muat semua host <b>ditambah dua</b> alamat cadangan:</p>
      ${tbl(['subnet', 'hosts', "alamat yang dibutuhkan", 'block', "bit host", 'mask', 'range'], [[`A`, A.h, A.h + 2, A.size, A.n, `/${A.p}`, `${A.net} – ${A.bc}`], [`B`, B.h, B.h + 2, B.size, B.n, `/${B.p}`, `${B.net} – ${B.bc}`]])}
      <p>Subnet kemudian dapat ditetapkan ke VLAN atau segmen sebagai zona keamanan. Masing-masing membutuhkan rentang dan mask yang <b>tidak tumpang tindih</b>, yang dikonfigurasi pada router atau switch lewat CLI atau pengaturan jaringan. Setelah itu, verifikasi konektivitas antarperangkat pada subnet yang sama.</p>`,
    cam: { target: [ST.subnet + 0.2, 0.4, 0.6], az: -4, el: 52, dist: 36 }, lit: 'grid', look: {}, scene: 'subnet',
    fig: "Satu jaringan, dua subnet, subnet berukuran sesuai",
  },
  {
    kicker: '3.5', title: "Pemfilteran MAC", sub: "dan banjir MAC yang dicegahnya",
    body: `
      <p class="lede"><b>Pemfilteran MAC</b> hanya mengizinkan alamat MAC yang disetujui. Port switch dapat diatur untuk mengizinkan sejumlah terbatas atau sekumpulan alamat MAC tertentu; yang lain ditolak.</p>
      <p>Membatasi jumlah dan rentang alamat MAC pada port switch fisik mencegah <b>perangkat tanpa izin</b> terhubung secara fisik ke jaringan.</p>
      <p>Switch mempelajari alamat MAC mana yang ada di port mana dan menyimpannya di <b>tabel CAM</b>-nya, sehingga mengirim setiap frame hanya ke port tujuannya. Pada <b>MAC flooding</b>, sebuah perangkat mengirim begitu banyak alamat MAC unik sehingga tabel CAM meluap dan kehabisan memori.</p>
      <p>Switch kemudian bisa gagal ke keadaan <b>fail-open</b> dan menyiarkan semua lalu lintas ke semua node: kemacetan terjadi, dan data yang ditujukan untuk perangkat lain dapat <b>dicegat</b>. Pada gambar, tabel menampung ${M.CAM.size} entri (switch sungguhan menampung ribuan); banjir dari port ${M.CAM.attacker} memenuhinya, dan frame untuk port 3 keluar dari setiap port.</p>
      <p>Pemfilteran MAC mencegah hal ini: dengan port ${M.CAM.attacker} dibatasi pada satu alamat yang disetujui, alamat karangan dibuang di port dan tidak pernah mencapai tabel.</p>`,
    cam: { target: [ST.mac - 0.4, 1.2, 0.2], az: -4, el: 26, dist: 38 }, lit: 'cam', look: {}, scene: 'mac',
    fig: "Tabel CAM dibanjiri, lalu port difilter",
  },
  {
    kicker: '3.5', title: "Memilih firewall", sub: "seberapa dalam ia memeriksa, dan apa yang dijaganya",
    body: `
      <p class="lede"><b>Firewall</b> membuat area dengan tingkat akses berbeda dan menghentikan akses atau perpindahan tanpa izin antarzona. Untuk memilihnya, tanyakan tingkat <b>inspeksi</b> apa yang diperlukan (pemfilteran sederhana atau deep packet inspection), apakah ia menjaga <b>sebuah perangkat, sebuah zona, atau seluruh organisasi</b>, dan apakah jaringan terpapar ke internet, menyimpan data sensitif, atau memiliki pengguna atau perangkat yang tidak tepercaya.</p>
      ${tbl(['filtering', "fungsinya", 'suits'], M.FW_LEVEL)}
      ${tbl(['placement', 'protects'], M.FW_PLACE)}
      <p>Firewall <b>perimeter</b> menangani volume lalu lintas tinggi dan menerapkan kebijakan luas pada semua lalu lintas masuk dan keluar. Firewall internal dapat membuat <b>subnet tersaring</b> (<b>DMZ</b>) di antara jaringan publik dan sumber daya internal: zona berkeamanan lebih rendah yang menampung layanan yang menghadap publik.</p>
      <p>Pada gambar, permintaan dari internet menjangkau server web di subnet tersaring; paket dari zona itu menuju LAN internal dihentikan oleh firewall internal; laptop yang berpindah-pindah jaringan membawa firewall berbasis host miliknya sendiri.</p>`,
    cam: { target: [ST.fw - 1.2, 0.8, 0.6], az: -4, el: 32, dist: 46 }, lit: 'perimeter', look: {}, scene: 'fw',
    fig: "Perimeter, subnet tersaring, internal",
  },
  {
    kicker: '3.5', title: "Aturan firewall", sub: "access control list, dari atas ke bawah",
    body: `
      <p class="lede">Firewall <b>mengizinkan atau menolak</b> lalu lintas masuk dan keluar berdasarkan aturan. Daftar aturan disebut <b>access control list (ACL)</b>. Daftar ini diperiksa <b>berurutan, dari atas ke bawah</b>, dan <b>aturan pertama yang cocok</b> diterapkan.</p>
      <p>Aturan yang umum menyebutkan <b>arah</b> pada sebuah antarmuka (masuk atau keluar), <b>kriteria</b> (alamat IP, port logis, layanan, atau aplikasi), dan <b>tindakan</b> (izinkan atau tolak). Port yang umum:</p>
      ${tbl(['protocol', 'port', ''], [...M.PORTS_OK.map(r => [...r]), ...M.PORTS_BAD.map(([a, p, d]) => [a, p, `${d}: rentan`])])}
      <p>ACL sebaiknya menutup port yang tidak dipakai dan rentan sambil mempertahankan layanan yang dibutuhkan. Contoh dari kerangka kursus mempertahankan 443, 22, dan 53 serta menutup 80 dan 23:</p>
      ${aclTable(M.ACL)}
      <p>Gambar mengirim satu paket dari tiap jenis melewatinya: HTTPS bertemu aturan ${firstHit('TCP', 443)[0]}, Telnet aturan ${firstHit('TCP', 23)[0]}, DNS aturan ${firstHit('UDP', 53)[0]}.</p>
      <p><b>Urutan penting</b>; letakkan aturan spesifik di atas aturan yang luas. ${M.ORDER.map(([n, a, pr, p]) => `${n} ${a} ${pr} ${p}`).join(', then ')} mengizinkan SSH dan menolak semua TCP masuk lainnya. Jika dibalik, penolakan luas cocok lebih dulu dan SSH ikut ditolak. Setelah itu, verifikasi bahwa akses yang dimaksud berfungsi dan akses tanpa izin diblokir, misalnya dengan ${code('ping')} ke segmen lain.</p>`,
    cam: { target: [ST.acl - 1.2, 1.4, 0], az: -4, el: 22, dist: 38 }, lit: 'aclrules', look: {}, scene: 'acl',
    fig: "Sebuah ACL, kecocokan pertama menang",
  },
  {
    kicker: '3.6', title: "Mendokumentasikan jaringan", sub: "agar orang berikutnya dapat memperbaikinya",
    body: `
      <p class="lede"><b>Dokumentasi</b> membuat jaringan efisien dikelola dan dipecahkan masalahnya. Dokumentasi harus lengkap dan jelas bagi semua pengguna, dan <b>diperbarui setiap kali ada perubahan</b>.</p>
      <p><b>Diagram visual</b> menunjukkan topologi, dengan segmentasi fisik dan logis, perangkat yang diberi label, serta koneksi berkabel dan nirkabel. Gambar ini adalah jaringan acara yang digambar demikian: kabel sebagai garis penuh, tautan nirkabel sebagai cincin.</p>
      <p>Perangkat diberi <b>nama dan peran yang konsisten dan jelas</b> (${['R', 'S1', 'sv', "Ws"].map(k => M.DOC[k][0]).join(', ')}) untuk membantu mengidentifikasi dan memecahkan masalahnya.</p>
      <p><b>Skema pengalamatan IP</b> dicatat, dengan setiap perangkat beralamat statis diidentifikasi, dan segmen yang memiliki <b>aturan firewall atau persyaratan kontrol akses</b> sendiri dicatat:</p>
      ${tbl(['segment', 'VLAN', 'network', 'gateway', "perangkat statis", "aturan akses"], [
        [P.name, P.vlan, `${P.net}/${P.p}`, P.gw, M.DOC.S1[0], "ke staf: hanya lalu lintas streaming"],
        [S.name, S.vlan, `${S.net}/${S.p}`, S.gw, ['S2', 'sv', 'st', 'mg', "Ws"].map(k => M.DOC[k][0]).join(', '), "alat admin: hanya PC manajemen"],
        [G.name, G.vlan, `${G.net}/${G.p}`, G.gw, M.DOC.Wg[0], "hanya internet; tanpa akses internal"]])}`,
    cam: { target: [ST.lan + 1.8, 0.6, 0.6], az: -6, el: 40, dist: 60 }, lit: 'lanrouter', look: { ai: 0, doc: 1 }, scene: 'lan',
    fig: "Jaringan, diberi label",
  },
  {
    kicker: '3.6', title: "Mendiagnosis dan memperbaiki LAN tersegmentasi", sub: "temukan penyebabnya, perbaiki, verifikasi",
    body: `
      <p class="lede">Masalah umum: perangkat yang <b>gagal terhubung</b>, <b>akses terbatas</b> ke sumber daya internal, <b>kinerja lambat</b>. Coba solusi umum lebih dulu: mulai ulang router, switch, atau WAP; mulai ulang perangkat yang terdampak; putuskan lalu hubungkan kembali; periksa SSID dan kata sandi. Jika belum berhasil, kumpulkan informasi diagnostik.</p>
      ${tbl(['cause', "cara mengidentifikasinya", 'solutions'], [
        ["server DHCP mati atau kolam habis", `konfigurasi IP menunjukkan alamat <b>APIPA</b> (169.254.x.x), yang tidak dapat menjangkau di luar jaringan lokal`, "mulai ulang server DHCP; perluas rentang kolam; persingkat masa sewa agar alamat didaur ulang lebih cepat"],
        ["gateway atau mask hilang atau salah", "bandingkan konfigurasi IP dengan pengaturan jaringan", "tetapkan gateway dan mask yang benar; pastikan pengaturan DHCP menyertakan informasi jaringan"],
        ["aturan atau pembatasan firewall", `${code('ping')} alamat internal dan eksternal`, "letakkan aturan izinkan sebelum penolakan luas; periksa penolakan; periksa arah, port, dan protokol; izinkan lalu lintas keluar yang dibutuhkan"],
        ["sinyal lemah atau interferensi", `penganalisis sinyal nirkabel: di bawah ${M.neg(M.SIGNAL.limit)} dBm WAP terlalu jauh atau terhalang; derau tinggi berarti EMI`, "pindahkan WAP; singkirkan penghalang; jauhkan dari microwave dan perangkat Bluetooth"],
        ["daya tidak stabil", `penganalisis daya: di bawah ${M.POWER.lo} V atau di atas ${M.POWER.hi} V pada sistem ${M.POWER.nominal} V; putus sebentar-sebentar pada banyak perangkat menunjukkan sirkuit yang dipakai bersama atau kelebihan beban`, "pindahkan perangkat ke sirkuit lain; pasang UPS"]])}
      <p>Pemadaman singkat di bawah 5 detik mungkin tidak memicu peringatan perangkat lunak, tetapi dapat mengacaukan tabel perutean atau sewa DHCP. Log daya pada gambar menunjukkan ${M.POWER.dips} kali penurunan singkat di bawah ${M.POWER.lo} V dalam ${M.POWER.log.length} detik.</p>
      <p>Terakhir, <b>verifikasi</b>: perangkat mempertahankan koneksi yang stabil dan menjangkau sumber daya internal dan eksternal sesuai kebutuhan.</p>`,
    cam: { target: [ST.fix + 0.6, 1.0, 0.2], az: -4, el: 28, dist: 58 }, lit: 'fixwifi', look: {}, scene: 'fix',
    fig: "Tiga kerusakan, ditemukan dan diperbaiki",
  },
];

const at = (s, k) => M.T(s, k);
const yes = b => (b ? 'yes' : 'no');
export const PLATES = {
  lanrouter: { text: "Router menghubungkan segmen dan internet. Gateway bawaan setiap perangkat adalah alamat router pada segmen perangkat itu.", facts: () => M.SEGS.map(s => [`gateway, ${s.name.toLowerCase()}`, s.gw]) },
  lanplayers: { text: `Segmen pemain: PC gaming, berkabel ke switch sendiri, VLAN ${P.vlan}.`, facts: () => [['network', `${P.net}/${P.p}`], ["PC gaming di acara", E.gaming]] },
  lanstaff: { text: `Segmen staf: server, PC streaming, dan PC manajemen berkabel; pelatih dan juri memakai WAP staf. VLAN ${S.vlan}.`, facts: () => [['network', `${S.net}/${S.p}`], ['static', `${M.DOC.sv[0]} ${M.DOC.sv[1].split(' ')[0]}`]] },
  languest: { text: "Segmen tamu: ponsel penonton di jaringan nirkabel sendiri, hanya internet.", facts: () => [['network', `${G.net}/${G.p}`], ["dalam rancangan AI", 'missing']] },
  aimiss: { text: "Tempat segmen tamu seharusnya berada. Prompt tidak pernah menyebut penonton, jadi rancangan AI tidak punya tempat bagi ponsel mereka selain jaringan staf.", facts: () => [["segmen dalam rancangan", `${M.SEGS.length - 1} of ${M.SEGS.length}`], ['missing', "jaringan nirkabel tamu"]] },
  topopk: { text: "Sebuah paket dari node 1 ke node 4. Pada star paket selalu melewati switch; pada mesh paket langsung, atau memutar melewati kabel yang putus.", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['star', t.hub > 0.5 ? "tidak ada jalur" : "lewat switch"], ['mesh', t.cut > 0.5 ? 'rerouted' : 'direct']]; } },
  lanpk: { text: "Lalu lintas di jaringan: PC pemain ke PC streaming lewat router; ponsel tamu langsung keluar ke internet.", facts: s => { const l = M.lanAt(at(s, 'lan')); return [['now', l.k ? "ponsel tamu → internet" : "PC pemain → PC streaming"], ["melewati router", 'yes']]; } },
  roles: { text: "Perangkat tiap peran, dipilih sesuai apa yang dikerjakan pengguna dan kinerja yang dibutuhkan.", facts: () => M.ROLES.map(([r, d]) => [r, d]) },
  rolesHi: { text: "Perangkat berkabel berkinerja tinggi: pemain membutuhkan frame rate tinggi dan latensi input rendah; manajemen membutuhkan akses yang andal.", facts: () => M.ROLES.filter(r => r[5]).map(([r, d]) => [r, `${d}, berkabel`]) },
  waps: { text: `Ponsel penonton bergabung ke WAP, ${M.WAP.mobileLo} per WAP (batas bawah dari ${M.WAP.mobileLo}–${M.WAP.mobileHi}).`, facts: s => [['phones', `${M.countAt(at(s, 'count')).phones} of ${E.phones}`], ["WAP tamu", M.WAPS_GUEST]] },
  switches: { text: `Switch ${M.SW.ports} port. Setiap perangkat berkabel dan setiap WAP memakai satu port; satu port di tiap switch adalah uplink-nya ke router.`, facts: s => [["port terpakai", `${M.countAt(at(s, 'count')).ports} of ${M.PORTS}`], ['switches', M.SWITCHES]] },
  gw: { text: "Router: menghubungkan segmen-segmen switch, dan merupakan gateway bawaan setiap perangkat.", facts: () => [['uplinks', M.SWITCHES]] },
  segA: { text: `Segmen ${network(TR.src)}: pengirim dan tetangganya pada satu switch.`, facts: () => [['sender', `${TR.src}/${TR.p}`], ['neighbor', TR.near]] },
  segB: { text: "Segmen lain: switch sendiri dan rentang sendiri.", facts: () => [['server', TR.far]] },
  rtable: { text: "Router dan tabel perutean-nya. Alamat tujuan dibandingkan dengan setiap entri; paket keluar menuju segmen yang cocok.", facts: () => M.RTABLE.map(([d, p]) => [d, p]) },
  frame: { text: "Paket: alamat IP sumber dan tujuan di headernya.", facts: s => { const r = M.travelAt(at(s, 'travel')); const dst = r.k ? TR.far : TR.near; return [['from', TR.src], ['to', dst], ["jaringan sama", yes(M.sameNet(TR.src, dst, TR.p))], ["menuju", r.k ? `gateway ${TR.gw}` : "MAC-nya, lewat switch"]]; } },
  vlans: { text: "Satu switch terkelola, port-nya ditetapkan ke VLAN. Perangkat keras bersama, lalu lintas terpisah secara logis.", facts: () => M.VLANS.map(v => [`VLAN ${v.id}`, v.name]) },
  vlanframes: { text: "Sebuah frame hanya menjangkau port di VLAN-nya sendiri.", facts: s => [["VLAN sekarang", `${M.VLANS[M.segAt(at(s, 'seg')).v].id}`]] },
  physical: { text: "Sebuah lab dengan switch dan router sendiri, terpisah dari yang lain: segmentasi fisik, pemisahan terkuat, dengan biaya lebih besar.", facts: () => [["perangkat keras bersama", 'none']] },
  star: { text: "Topologi star: setiap node pada satu switch pusat. Murah dan mudah dipecahkan masalahnya; switch adalah titik kegagalan tunggal.", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['cables', M.STAR_LINKS], ["node terputus", t.hub > 0.5 ? M.TOPO_N : t.cut > 0.5 ? 1 : 0]]; } },
  mesh: { text: "Mesh penuh: setiap node dikabelkan ke semua node lain. Kegagalan dirutekan memutar; lebih banyak kabel dan pengelolaan.", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['cables', M.MESH_LINKS], ["kabel gagal", t.hub > 0.5 ? M.MESH_CUT.length : t.cut > 0.5 ? 1 : 0], ["node terputus", 0]]; } },
  dhcpsrv: { text: "Server DHCP router: menyewakan alamat dari kolamnya, beserta mask dan gateway.", facts: () => [['mask', PL.mask], ['gateway', PL.gw], ['lease', `${PL.lease} h`]] },
  pool: { text: "Kolam: rentang alamat yang disewakan. Server di luarnya memiliki alamat statis.", facts: s => [['pool', `${PL.first} – ${PL.last}`], ['leased', `${M.dhcpAt(at(s, 'dhcp')).got} of ${PL.size}`], ["server statis", PL.static]] },
  leases: { text: "Host diatur untuk memperoleh alamat secara otomatis, masing-masing disewa alamat kosong berikutnya.", facts: s => [['hosts', M.dhcpAt(at(s, 'dhcp')).got]] },
  ipcfg: { text: "ipconfig pada host pertama: periksa alamat, mask, gateway, dan MAC terhadap rencana.", facts: () => [['IPv4', M.POOL_ADDR[0]], ["Physical Address", M.MAC1]] },
  bits: { text: "Tiga alamat, bit demi bit. Di bawah angka satu pada mask, bit jaringan dibandingkan.", facts: () => M.CMP.map((a, i) => [`address ${i + 1}`, a]) },
  maskrow: { text: "Subnet mask: angka satu untuk bit jaringan, angka nol untuk bit host.", facts: s => { const m = M.maskAt(at(s, 'mask')); return [['CIDR', `/${m.p}`], ['mask', M.mask(m.p)], ["1 dan 2", M.sameNet(M.CMP[0], M.CMP[1], m.p) ? "jaringan sama" : 'different'], ["1 dan 3", M.sameNet(M.CMP[0], M.CMP[2], m.p) ? "jaringan sama" : 'different']]; } },
  console: { text: "Sebuah laptop pada kabel konsol switch, mengatur kata sandi, alamat IP, dan mask-nya di CLI.", facts: () => [["IP switch", M.SW_IP], ['mask', M.mask(24)]] },
  lanhw: { text: "LAN: router (gateway), switch, WAP, dan endpoint, dikonfigurasi berurutan setelah rancangan.", facts: s => [['step', M.STEPS[M.buildAt(at(s, 'build')).step]]] },
  ping: { text: "Verifikasi: ping mengirim paket ICMP; gateway membalas.", facts: () => [['target', M.GW1]] },
  ssids: { text: "Satu WAP, dua SSID: internal dan tamu, masing-masing dengan kata sandi dan enkripsi sendiri.", facts: () => M.SSIDS.map(s => [s.name, s.sec]) },
  guestnet: { text: "Ponsel seorang tamu: keluar ke internet, tetapi ditolak di jaringan internal.", facts: s => { const g = M.guestAt(at(s, 'guest')); return [['internet', g.a > 0.9 ? 'reached' : "dalam perjalanan"], ["server internal", g.bounce > 0.5 ? 'blocked' : '—']]; } },
  internal: { text: "Jaringan internal: dikonfigurasi lebih dulu, WPA3, WPS mati.", facts: () => [['SSID', M.SSIDS[0].name]] },
  guestcfg: { text: "Batasan tambahan jaringan tamu.", facts: () => [["perangkat paling banyak", M.GUEST.devices], ['hours', M.GUEST.hours], ["captive portal", 'on'], ["akses internal", 'off']] },
  segs: { text: "Tiga segmen: tamu, pengguna, dan admin, masing-masing dengan rentang sendiri.", facts: () => [['segments', 3]] },
  intruder: { text: "Perangkat tak dikenal di port yang tidak dipakai, lalu bergerak lateral lewat aturan yang lemah.", facts: s => [['port', M.threatAt(at(s, 'threat')).ctl > 0.5 ? "diatur down" : "up (tidak dipakai)"]] },
  walls: { text: "Batas antarsegmen. Jika salah konfigurasi, batas itu meninggalkan celah; tolak secara bawaan menutupnya, dan hanya layanan penting yang melintas.", facts: s => { const t = M.threatAt(at(s, 'threat')); return [["antarsubnet", t.ctl > 0.5 ? "tolak secara bawaan" : "celah: aturan lemah"], ["diizinkan melintas", t.ctl > 0.5 ? "hanya pencetakan" : 'anything']]; } },
  grid: { text: `${SB.net}/${SB.p}: ${SB.total} addresses, one tile each. Red: network addresses. Blue: broadcast addresses.`, facts: s => { const k = M.subnetAt(at(s, 'subnet')).k; return k === 0 ? [['addresses', SB.total], ['usable', SB.usable]] : k === 1 ? [['mask', `/${SB.half}`], ['subnets', 2], ["dapat dipakai masing-masing", M.usable(32 - SB.half)]] : [['A', `${A.net}/${A.p}: ${M.usable(A.n)} usable for ${A.h}`], ['B', `${B.net}/${B.p}: ${M.usable(B.n)} usable for ${B.h}`]]; } },
  camsw: { text: "Sebuah switch: tiga host yang dikenal, dan penyerang di port 4.", facts: () => M.CAM.legit.map(([p, m]) => [`port ${p}`, m]) },
  cam: { text: `Tabel CAM: alamat MAC → port. ${M.CAM.size} entri di sini.`, facts: s => { const m = M.macAt(at(s, 'mac')); return [['entries', `${M.camRows(m).length} of ${M.CAM.size}`], ['state', m.sec > 0.5 ? "port 4 difilter" : m.flood > 0.99 ? "penuh: fail-open" : 'normal']]; } },
  flood: { text: "Frame dari port 4, masing-masing dari alamat MAC karangan.", facts: () => [["dari port", M.CAM.attacker]] },
  perimeter: { text: "Firewall perimeter: di antara internet dan jaringan internal; garis pertahanan pertama, aturan luas untuk semua lalu lintas.", facts: () => [["tipe umum", "stateful atau NGFW"]] },
  dmz: { text: "Subnet tersaring (DMZ): zona berkeamanan lebih rendah untuk layanan yang menghadap publik.", facts: () => [['hosts', "server web publik"]] },
  internalfw: { text: "Firewall internal: mengisolasi LAN sensitif dan menghentikan pergerakan lateral dari subnet tersaring.", facts: () => [["dari DMZ ke LAN", 'denied']] },
  hostfw: { text: "Firewall berbasis host: perangkat lunak pada laptop yang berpindah-pindah jaringan.", facts: () => [['protects', "satu perangkat"]] },
  aclwall: { text: "Firewall menerapkan ACL pada lalu lintas masuk.", facts: s => { const a = M.aclAt(at(s, 'acl')), [pr, p] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return [['packet', `${pr} ${p}`], ['result', r[1]]]; } },
  aclrules: { text: "ACL, dibaca dari atas ke bawah; aturan pertama yang cocok menentukan.", facts: s => { const a = M.aclAt(at(s, 'acl')), [pr, p, nm] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return [['packet', `${nm}: ${pr} ${p}`], ["kecocokan pertama", `rule ${r[0]}`], ['action', r[1]]]; } },
  aclpk: { text: "Paket masuk, masing-masing satu layanan.", facts: () => M.ACL_PK.map(([pr, p, n]) => [n, `${pr} ${p}`]) },
  fixdhcp: { text: `Kolam penuh: host berikutnya memberi dirinya alamat APIPA. Memperluas kolam sebanyak ${M.FIX_POOL.grow} mengatasinya.`, facts: () => [['before', M.APIPA], ['after', M.add(M.POOL.first, M.POOL.size)]] },
  fixwifi: { text: `Laptop di balik dinding: ${M.neg(M.SIGNAL.far)} dBm, di bawah ${M.neg(M.SIGNAL.limit)}. Memindahkan WAP membawanya ke ${M.neg(M.SIGNAL.moved)} dBm.`, facts: s => { const f = M.fixAt(at(s, 'fix')); return [['signal', `${M.neg(f.k === 1 && f.fix > 0.5 ? M.SIGNAL.moved : M.SIGNAL.far)} dBm`], ["lemah di bawah", `${M.neg(M.SIGNAL.limit)} dBm`]]; } },
  fixpower: { text: `Log daya sirkuit ${M.POWER.nominal} V, satu bacaan per detik; UPS menstabilkannya.`, facts: () => [["penurunan di luar rentang", M.POWER.dips], ['range', `${M.POWER.lo}–${M.POWER.hi} V`]] },
};
function network(a) { return M.network(a, TR.p); }

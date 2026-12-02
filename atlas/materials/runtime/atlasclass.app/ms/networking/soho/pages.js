// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every fact from the AP Networking framework, Unit 2.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const P0 = M.PING_STATS[0], P1 = M.PING_STATS[1], [cA, cB, cC] = M.CLASSES;
const S = M.sohoById, wired = M.SOHO_LINKS.filter(l => l[2] === 'wired').length, wless = M.SOHO_LINKS.filter(l => l[2] === 'wireless').length;
const hexTable = tbl(['step', 'divide', 'quotient', 'remainder', "digit heks"], M.HEX_STEPS.map(([n, q, r], i) => [i + 1, `${n} ÷ 16`, q, r, M.hex(r)]));
const camTable = tbl(['device', "alamat MAC", 'port'], M.CAM.map(([d, m, p]) => [d, m, p]));
const classTable = tbl(['class', "ID rangkaian", "topeng lalai", "alamat hos"], M.CLASSES.map(c => [c.cls, c.net > 1 ? `${c.net} octets` : "1 oktet", c.mask, `${M.comma(c.hosts)} (kira-kira ${c.cls === 'A' ? "17 juta" : c.cls === 'B' ? '65,000' : '254'})`]));
const kindTable = tbl(['kind', 'range', "digunakan untuk"], [
  ...M.PRIVATE.map(([c, a, b]) => [`persendirian, kelas ${c}`, `${a}–${b}`, "dalam LAN sahaja"]),
  ['APIPA', `${M.APIPA[0]}–${M.APIPA[1]}`, "tiada pelayan DHCP yang menjawab"],
  ['loopback', M.LOOPBACK, "peranti itu sendiri, untuk ujian"],
  ['public', "yang lain yang digunakan", "boleh dicapai dari internet"]]);
const mediaTable = tbl(['medium', 'cost', 'installation', 'speed', 'interference'], M.MEDIA.filter(m => m.id !== 'stp').map(m => [m.id === 'utp' ? "Pasangan terpiuh (UTP atau STP)" : m.name, m.cost, m.install, m.speed, m.id === 'utp' ? "STP untuk EMI tinggi; UTP untuk kebanyakan pemasangan" : m.emi]));
const ruleTable = tbl(['#', 'action', 'direction', 'protocol', 'port', 'for'], M.RULES.map((r, i) => [i + 1, ...r]));
const ipv4Table = tbl(['octet', 'bits', 'decimal'], M.IPV4_BITS.split('.').map((b, i) => [i + 1, b, M.fromBits(b)]));
const gwParts = M.GATEWAY_PARTS;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Mengurus sambungan kongsi saya", sub: "rangkaian rumah atau pejabat kecil",
    body: `
      <p class="lede">Satu sambungan internet, dikongsi oleh setiap peranti di rumah atau pejabat kecil: itulah rangkaian <b>SOHO</b> (pejabat kecil/pejabat di rumah).</p>
      <p>Dalam rajah (andaian), get laluan tanpa wayar membawa masuk internet daripada ISP dan berkongsinya. Sebuah suis menyambungkan peranti berwayar; ${wless} peranti menyertai tanpa wayar. Semasa telefon memuatkan laman web, komputer meja mencetak dan komputer riba menyimpan fail ke storan rangkaian, semuanya serentak, pada satu rangkaian.</p>
      <p>Dengan banyak peranti berkongsinya, lebih banyak yang boleh bermasalah, dan lebih banyak yang perlu dirancang: alamat siapa yang mana, kabel atau sambungan mana yang digunakan, apa yang perlu dilindungi.</p>
      <p>Ini ialah Unit 2 AP Rangkaian, yang kedua daripada empat. Unit 1 mengurus sambungan satu peranti; unit ini mengurus rangkaian kongsi: menyelesaikan masalahnya (2.1), mendokumentasikannya dengan alamat-alamatnya (2.2), menaik tarafnya (2.3), menambah ciri seperti pelayan media dan menyemak nasihat AI (2.4), dan melindunginya (2.5, 2.6). Unit 3 diteruskan dengan rangkaian yang mempunyai lebih banyak sambungan.</p>`,
    cam: { target: [ST.soho - 0.4, 0.2, -0.8], az: -6, el: 40, dist: 40 }, lit: 'flows', look: { doc: 0 }, scene: 'soho',
    fig: "Rangkaian SOHO",
  },
  {
    kicker: '2.1', title: "Pembaikan biasa dan lampu penunjuk", sub: "menyelesaikan masalah rangkaian SOHO saya",
    body: `
      <p class="lede">Sambungan rangkaian yang perlahan atau tiada ialah isu biasa dalam rangkaian SOHO. Mana-mana peranti dan sambungan fizikalnya boleh menjadi puncanya.</p>
      <p>Banyak isu diselesaikan dengan <b>penyelesaian biasa</b>: memulakan semula penghala rangkaian atau titik akses tanpa wayar; <b>memasang semula</b> (mengeluarkan dan memasukkan semula) kabel yang longgar atau tercabut; menggantikan kabel atau penyambung yang rosak. Jika itu tidak memulihkannya, teruskan menyelesaikan masalah dengan mengumpul maklumat diagnostik.</p>
      <p>Kegagalan perkakasan atau pemutusan sambungan ditunjukkan oleh <b>lampu penunjuk</b> pada penghala, suis atau titik akses. Semak manual atau label peranti untuk membacanya; biasanya:</p>
      ${tbl(['light', "mungkin menandakan"], [["hijau tetap atau berkelip", "operasi normal"], ["merah atau jingga", "isu perkakasan atau kegagalan sambungan"], ['unlit', "port atau kabel yang rosak, atau kabel yang tercabut"]])}
      <p>Bagi lampu merah, jingga atau padam, cuba <b>kabel Ethernet yang berbeza</b>, atau palamkan kabel ke <b>port yang berbeza</b>. Dalam rajah (biru mewakili lampu hijau), port ${M.LIGHTS.events[0].port + 1} bertukar merah dan dibaiki dengan ${M.LIGHTS.events[0].fixWith}; port ${M.LIGHTS.events[1].port + 1} menjadi gelap dan dibaiki dengan ${M.LIGHTS.events[1].fixWith}.</p>`,
    cam: { target: [ST.lights + 0.4, 0.6, 0.6], az: -6, el: 30, dist: 36 }, lit: 'leds', look: {}, scene: 'lights',
    fig: "Membaca lampu pada suis",
  },
  {
    kicker: '2.1', title: "Menguji dengan ping", sub: "masa tindak balas dan paket yang hilang",
    body: `
      <p class="lede">Kesesakan rangkaian atau kegagalan perkakasan boleh menjadikan aplikasi, laman web dan perkhidmatan perlahan atau tidak dapat dicapai. Alat baris perintah <b>ping</b> memeriksa kesambungan dan masa tindak balas.</p>
      <p><code>ping ${M.PING.host}</code> menguji kesambungan luaran: ia menghantar permintaan kepada salah satu pelayan awam Google dan mengukur masa setiap balasan.</p>
      <p><b>Masa tindak balas melebihi ${M.PING.slow} ms</b> atau <b>paket yang hilang</b> mungkin menunjukkan kesesakan atau isu perkakasan. <b>Tiada tindak balas, atau kehilangan paket 100%</b>, mungkin menunjukkan pemutusan atau kegagalan setempat.</p>
      <p>Dalam rajah (masa andaian), sebuah komputer riba pada ${M.PING.runs[0].how} mendapat ${P0.received} daripada ${P0.sent} balasan, kehilangan ${P0.loss}%, purata ${P0.avg} ms: kesesakan atau isyarat lemah.</p>
      <p>Bagi masa tindak balas melebihi ${M.PING.slow} ms atau kehilangan paket lebih daripada 1–2%, cuba <b>sambungan berwayar dan bukannya tanpa wayar</b>, <b>menjeda muat turun besar</b>, atau <b>mendekatkan peranti dengan titik akses</b>. Apabila dipalamkan melalui Ethernet, komputer riba yang sama mendapat ${P1.received} daripada ${P1.sent} balasan dengan purata ${P1.avg} ms.</p>`,
    cam: { target: [ST.ping - 0.6, 1.4, 0.2], az: -4, el: 22, dist: 44 }, lit: 'echo', look: {}, scene: 'ping',
    fig: "ping 8.8.8.8, tanpa wayar dan berwayar",
  },
  {
    kicker: '2.1', title: "Memeriksa konfigurasi IP", sub: "alamat APIPA dan gelung balik",
    body: `
      <p class="lede">Konfigurasi IP yang salah boleh menghalang peranti daripada berkomunikasi. Periksanya dengan <b>ipconfig</b> (Windows) atau <b>ifconfig</b> (Linux).</p>
      <p>Alamat dalam julat <b>${M.APIPA[0]}–${M.APIPA[1]}</b> ialah alamat <b>APIPA</b> (Automatic Private IP Addressing): terdapat masalah semasa memberikan peranti itu alamat. Baikinya dengan memutuskan dan menyambung semula ke rangkaian, atau dengan melepaskan dan membaharui alamat: <code>ipconfig /release</code>, kemudian <code>ipconfig /renew</code>.</p>
      <p>Dalam rajah (andaian), komputer riba menunjukkan ${M.IPC.apipa}. Selepas lepas dan baharui, pelayan DHCP pada penghala memberikannya ${M.IPC.ip}, topeng ${M.IPC.mask}, get laluan ${M.IPC.gw}.</p>
      <p>Hanya alamat <b>gelung balik</b> ${M.LOOPBACK} bermakna peranti mungkin tidak disambungkan ke mana-mana rangkaian: ia hanya boleh menghantar data kepada dirinya sendiri. Pastikan Wi-Fi dan penyesuai rangkaiannya didayakan, dan mulakan semula peranti itu.</p>
      <p>Kemudian <b>sahkan</b>: peranti mencapai internet atau sumber rangkaian (pemacu kongsi, pencetak, pelayan), dan laman web serta perkhidmatan dimuatkan tanpa lengah. Jika tidak, kumpul maklumat diagnostik baharu dan cuba penyelesaian lain.</p>`,
    cam: { target: [ST.ipcfg + 0.6, 1.4, 0.2], az: -4, el: 20, dist: 36 }, lit: 'ipccli', look: {}, scene: 'ipcfg',
    fig: "ipconfig, /release, /renew",
  },
  {
    kicker: '2.2', title: "Nod, hos dan alamat MAC", sub: "mendokumentasikan rangkaian saya",
    body: `
      <p class="lede"><b>Nod</b> ialah mana-mana peranti yang disambungkan ke rangkaian. <b>Hos</b> ialah nod yang menghantar atau menerima data, seperti komputer atau pencetak; hos sering dipanggil <b>titik akhir</b>. Suis, penghala dan titik akses ialah nod tetapi bukan hos.</p>
      <p>Sesebuah peranti memerlukan <b>kad antara muka rangkaian</b> (NIC) untuk bersambung. Setiap NIC mempunyai alamat <b>MAC</b> (kawalan capaian media), juga dipanggil alamat fizikal atau alamat perkakasan. Ia dikodkan tetap dalam NIC dan kekal sama apabila peranti berpindah ke rangkaian lain.</p>
      <p>Alamat MAC ialah pengecam <b>${M.MAC_BITS} bit</b>, ditulis sebagai ${M.HEX_DIGITS} digit heksadesimal. Separuh pertama, <b>OUI</b> (Organizationally Unique Identifier), menamakan pengilang (biru dalam rajah); separuh kedua menamakan peranti (merah). Alamat yang sama dalam tiga formatnya:</p>
      ${tbl(['format', 'example'], M.MAC_FORMATS.map((f, i) => [["tanpa pemisah", 'colons', 'hyphens'][i], f]))}
      <p><b>Heksadesimal</b> ialah asas 16, dengan digit 0–9 dan A–F. Satu digit heks mewakili 4 bit, jadi ia jauh lebih padat daripada binari. Untuk menukar daripada perpuluhan, bahagi dengan 16, simpan bakinya sebagai digit heks, bahagi hasil bahagi itu semula, sehingga hasil bahagi ialah 0; baca digitnya dari yang terakhir ke yang pertama. ${M.HEX.n} ialah ${M.HEX_OUT}:</p>
      ${hexTable}`,
    cam: { target: [ST.mac + 0.2, 1.0, 0.2], az: -4, el: 26, dist: 30 }, lit: 'oui', look: {}, scene: 'mac',
    fig: "Sebuah NIC dan alamat MAC-nya",
  },
  {
    kicker: '2.2', title: "Jadual CAM", sub: "cara suis mencari sesebuah peranti",
    body: `
      <p class="lede">Suis menyimpan alamat MAC peranti yang disambungkan secara fizikal kepadanya dalam jadual <b>memori boleh dialamat kandungan</b> (CAM)-nya.</p>
      <p>Jadual itu menyatakan port mana yang mempunyai setiap alamat MAC, jadi suis menghantar data hanya ke port peranti yang dituju, dan bukannya menyiarkannya ke semua port. Contoh dalam rangka kerja kursus:</p>
      ${camTable}
      <p>Apabila peranti A menghantar data kepada peranti B, suis mencari alamat MAC B dan memajukan data hanya ke port ${M.CAM[1][2]}. Peranti C tidak pernah melihatnya. Dalam rajah, A menghantar kepada B, kemudian C menghantar kepada A, dan setiap kali satu baris jadual menyala.</p>`,
    cam: { target: [ST.cam + 0.6, 0.8, 0.4], az: -4, el: 32, dist: 32 }, lit: 'camtable', look: {}, scene: 'cam',
    fig: "Sebuah suis dan jadual CAM-nya",
  },
  {
    kicker: '2.2', title: "Alamat IPv4", sub: "32 bit dalam empat oktet",
    body: `
      <p class="lede">Alamat <b>IP</b> (Internet Protocol) ialah alamat <b>logikal</b>, yang diberikan kepada peranti pada rangkaian tertentu. Apabila peranti berpindah ke rangkaian lain, alamat IP-nya biasanya berubah; alamat MAC-nya tidak.</p>
      <p>Alamat <b>IPv4</b> ialah nombor 32 bit yang dibahagikan kepada empat bahagian 8 bit yang dipanggil <b>oktet</b>. Ia ditulis dalam <b>perpuluhan bertitik</b>: setiap oktet sebagai nombor perpuluhan dari 0 hingga 255, dipisahkan oleh titik.</p>
      <p>Untuk menukar sesuatu oktet, tambah nilai tempat (128, 64, 32, 16, 8, 4, 2, 1) bagi bit 1-nya. Contoh dalam rangka kerja kursus, ${M.IPV4_BITS}, ialah ${M.IPV4}:</p>
      ${ipv4Table}
      <p>Alamat IPv4 mempunyai dua bahagian: <b>ID rangkaian</b>, yang dikongsi oleh semua peranti pada rangkaian setempat, dan <b>ID hos</b>, yang mengenal pasti setiap peranti padanya.</p>`,
    cam: { target: [ST.ipv4, 0.8, 0.2], az: -4, el: 24, dist: 34 }, lit: 'bits', look: {}, scene: 'ipv4',
    fig: "Bit kepada perpuluhan bertitik",
  },
  {
    kicker: '2.2', title: "Kelas dan topeng subnet", sub: "bit rangkaian dan bit hos",
    body: `
      <p class="lede">ID rangkaian bagi alamat IPv4 mungkin 1–3 oktet, bergantung pada <b>kelas</b> rangkaian itu. Saiz ID hos menentukan berapa banyak hos yang boleh dimuatkan oleh rangkaian.</p>
      <p><b>Pengalamatan berkelas</b> membahagikan ruang alamat IPv4 kepada lima kelas. Kelas D dan E dikhaskan untuk tujuan lain (multisiaran dan kegunaan eksperimen).</p>
      ${classTable}
      <p>Setiap alamat IPv4 dipasangkan dengan <b>topeng subnet</b>, yang menandakan bit rangkaian (bit 1 topeng) dan bit hos (bit 0-nya). Dengan 255.255.0.0, dua oktet pertama ialah bit rangkaian dan dua yang terakhir ialah bit hos; dengan 255.255.255.0, oktet keempat sahaja untuk alamat hos.</p>
      <p>ID hos berbit <i>h</i> memberi 2<sup><i>h</i></sup> − 2 alamat hos: semua 0 menamakan rangkaian itu sendiri dan semua 1 ialah alamat siarannya. Kelas C: 2<sup>${cC.hostBits}</sup> − 2 = ${cC.hosts}. Kelas B: 2<sup>${cB.hostBits}</sup> − 2 = ${M.comma(cB.hosts)}. Kelas A: 2<sup>${cA.hostBits}</sup> − 2 = ${M.comma(cA.hosts)}. Mengikut oktet pertamanya, alamat kelas A bermula ${cA.first.join('–')}, kelas B ${cB.first.join('–')}, kelas C ${cC.first.join('–')}.</p>`,
    cam: { target: [ST.mask, 0.8, 0.2], az: -4, el: 24, dist: 34 }, lit: 'maskblocks', look: {}, scene: 'mask',
    fig: "Sebuah alamat di atas topengnya",
  },
  {
    kicker: '2.2', title: "Awam, persendirian, APIPA dan gelung balik", sub: "jenis alamat IPv4",
    body: `
      <p class="lede">Alamat <b>awam</b> adalah unik dan diberikan oleh ISP. Ia mengenal pasti peranti yang boleh dicapai terus dari internet dan digunakan untuk berkomunikasi di internet dan dengan rangkaian lain.</p>
      <p>Alamat <b>persendirian</b> digunakan dalam LAN (rangkaian kawasan setempat) sahaja: penghala di internet menggugurkan sebarang data yang dialamatkan kepada alamat IP persendirian. Itu menambah satu lapisan keselamatan, kerana peranti yang beralamat persendirian tidak boleh diakses terus dari luar.</p>
      ${kindTable}
      <p><b>APIPA</b> memberikan alamat kepada hos secara automatik apabila pelayan <b>DHCP</b> (Dynamic Host Configuration Protocol), yang mengautomasikan penetapan dan konfigurasi IP, tidak tersedia atau tersalah konfigurasi. Alamat <b>gelung balik</b> membolehkan peranti menghantar data kepada dirinya sendiri untuk ujian; ${M.LOOPBACK} ialah mesin setempat.</p>
      <p>Dalam rajah (alamat andaian), permintaan komputer riba keluar melalui alamat awam penghala ${M.KINDS.pub}; data dari internet yang dialamatkan kepada ${M.KINDS.stray}, alamat persendirian, digugurkan; dan komputer riba melakukan ping kepada ${M.LOOPBACK}, yang tidak pernah meninggalkannya.</p>`,
    cam: { target: [ST.kinds + 0.2, 0.6, 0.2], az: -4, el: 34, dist: 38 }, lit: 'edge', look: {}, scene: 'kinds',
    fig: "Persendirian di dalam, awam di luar",
  },
  {
    kicker: '2.2', title: "ARP", sub: "daripada alamat IP kepada alamat MAC",
    body: `
      <p class="lede"><b>Address Resolution Protocol</b> (ARP) memetakan alamat IP sesebuah peranti kepada alamat MAC-nya, supaya data dihantar kepada peranti yang betul.</p>
      <p>Untuk menghantar kepada peranti lain pada rangkaian setempat yang sama, sesebuah peranti mesti tahu alamat MAC-nya. Ia menghantar <b>permintaan ARP</b>, yang mengandungi alamat IP destinasi yang diketahuinya, kepada semua peranti pada rangkaian.</p>
      <p>Hanya peranti yang mempunyai alamat IP itu menjawab, dengan <b>balasan ARP</b> yang mengandungi alamat MAC-nya.</p>
      <p>Dalam rajah (alamat andaian), komputer riba, ${M.ARP.from[1]}, bertanya kepada semua orang “siapa mempunyai ${M.ARP.target[1]}?”. Pencetak menjawab “${M.ARP.target[1]} berada pada ${M.ARP.target[2]}”, kepada komputer riba sahaja. Komputer meja dan NAS mengabaikan permintaan itu.</p>`,
    cam: { target: [ST.arp, 0.6, 0.4], az: -4, el: 34, dist: 36 }, lit: 'arpreq', look: {}, scene: 'arp',
    fig: "Permintaan dan balasan ARP",
  },
  {
    kicker: '2.2', title: "Mendokumentasikan rangkaian SOHO", sub: "peranti, alamat dan sambungan",
    body: `
      <p class="lede"><b>Rajah rangkaian</b> merancang rangkaian sebelum dibina dan mendokumentasikannya selepas disediakan. Ia menunjukkan penghala, suis, titik akses, pelayan dan titik akhir, dengan <b>garisan padu untuk sambungan berwayar</b> dan <b>garisan putus-putus untuk sambungan tanpa wayar</b>, serta alamat MAC dan IP setiap peranti, untuk membantu penyelesaian masalah dan pengembangan.</p>
      <p>Rangkaian SOHO melayani beberapa pengguna pada satu LAN. Ia lazimnya merangkumi penghala, suis, titik akses, titik akhir, tembok pemisah dan pendawaian:</p>
      ${tbl(['device', 'role'], [['router', "mengarahkan data antara rangkaian setempat dan rangkaian lain; sering digabungkan dengan modem, untuk akses internet melalui ISP"], ['switch', "menyambungkan peranti berwayar dan mengurus trafik dalam LAN"], ["titik akses tanpa wayar (WAP)", "memberi kesambungan tanpa wayar, dengan bersambung ke penghala atau suis"], ["get laluan tanpa wayar", `satu peranti yang menggabungkan ${gwParts.slice(0, 3).join(', ')} dan ${gwParts[3].replace('wireless access point', 'WAP')}`], ['endpoints', "komputer riba, PC, pencetak, NAS, pelayan, pencetak 3D, telefon VoIP, peranti IoT, telefon mudah alih"]])}
      <p>Kabel <b>pasangan terpiuh</b> (Ethernet) ialah yang paling biasa untuk sambungan berwayar dalaman. Kabel <b>sepaksi</b> dan <b>gentian optik</b> sering digunakan oleh ISP untuk menyambung ke penghala SOHO dari luar.</p>
      <p>Rajah dalam gambar: ${wired} pautan berwayar, ${wless} tanpa wayar, dan satu talian sepaksi daripada ISP. Klik get laluan untuk memecahkannya kepada ${gwParts.length} bahagiannya.</p>`,
    cam: { target: [ST.soho, 0.2, -0.8], az: -4, el: 52, dist: 46 }, lit: 'gateway', look: { doc: 1 }, scene: 'soho',
    fig: "Rajah rangkaian",
  },
  {
    kicker: '2.3', title: "Memilih titik akhir", sub: "menaik taraf rangkaian saya",
    body: `
      <p class="lede">Titik akhir yang hendak ditambah bergantung pada apa yang perlu dilakukan penggunanya.</p>
      ${tbl(['endpoint', 'examples', "sesuai untuk"], [['computers', "komputer meja, komputer riba, pelayan", "tugas yang memerlukan interaktiviti tinggi, berbilang tugas atau kuasa pemprosesan: penghasilan kandungan, pembangunan perisian, analisis data"], ["Peranti IoT", "termostat, perkakas, TV pintar, sistem keselamatan, penjejak kecergasan, monitor perubatan", "mengautomasikan tugas, memantau persekitaran, menstrim media, kawalan jauh"], ["peranti mudah alih", "telefon pintar, tablet, peranti permainan pegang tangan", "komunikasi fleksibel semasa bergerak, kemasukan data pantas, akses mudah alih kepada aplikasi"], ['specialized', "pencetak dan pengimbas, telefon VoIP, terminal titik jualan (POS)", "dokumen; panggilan suara melalui internet; transaksi dan inventori"]])}
      <p>Peranti <b>Internet Benda</b> (IoT) ialah barangan harian yang boleh bersambung dengan peranti lain dan internet. Peranti mudah alih ialah titik akhir yang kecil dan ringan yang bersambung tanpa wayar.</p>
      <p>Penyunting video memerlukan komputer; kedai memerlukan terminal POS; rumah yang mahu pemanasnya dihidupkan sebelum sesiapa tiba memerlukan termostat pintar.</p>`,
    cam: { target: [ST.endpoints, 0.6, 0.2], az: -4, el: 32, dist: 34 }, lit: 'ep0', look: {}, scene: 'endpoints',
    fig: "Empat jenis titik akhir",
  },
  {
    kicker: '2.3', title: "Media penghantaran", sub: "kabel atau tanpa wayar",
    body: `
      <p class="lede">Memilih media untuk LAN bermakna menimbang lokasi peranti, keperluan prestasi, kerentanan terhadap gangguan, kemudahan pemasangan dan kos. Pilihan terbaik mengimbangi prestasi, kebolehpercayaan dan bajet untuk pengguna.</p>
      ${mediaTable}
      <p><b>Pasangan terpiuh</b> terdapat dalam jenis <b>tidak berperisai</b> (UTP) atau <b>berperisai</b> (STP), yang melindungi lebih baik daripada gangguan. Ia sesuai untuk peranti yang memerlukan sambungan lebih pantas dan stabil daripada tanpa wayar: komputer meja, pencetak, NAS. Gunakan STP di mana EMI (gangguan elektromagnet) tinggi, berhampiran peralatan HVAC, lampu pendarfluor atau elektronik lain yang memancarkan isyarat radio.</p>
      <p><b>Tanpa wayar</b> sesuai untuk peranti yang memerlukan mobiliti: telefon, tablet, komputer riba, IoT. <b>Sepaksi</b> sesuai untuk rangkaian yang sudah menggunakan penyambung sepaksi, sering di bangunan lama dengan internet kabel. <b>Gentian optik</b> untuk lebar jalur ultra tinggi, kerintangan penuh terhadap EMI atau kestabilan maksimum; ia jarang digunakan dalam LAN SOHO.</p>
      <p>Dalam rajah, setiap media membawa denyut melepasi lampu pendarfluor: hingar paling kuat pada tanpa wayar dan UTP, lebih lemah pada STP dan sepaksi, dan tiada pada gentian.</p>`,
    cam: { target: [ST.media + 0.4, 0.6, 0.4], az: -4, el: 34, dist: 36 }, lit: 'fiber', look: {}, scene: 'media',
    fig: "Lima media melepasi punca EMI",
  },
  {
    kicker: '2.3', title: "Pengalamatan dinamik atau statik", sub: "DHCP, atau alamat yang tidak pernah berubah",
    body: `
      <p class="lede">Alamat IP <b>dinamik</b> diberikan secara automatik dan mungkin berubah apabila peranti bersambung semula atau selepas tempoh yang ditetapkan. Alamat IP <b>statik</b> kekal sama.</p>
      <p>Pengalamatan dinamik sesuai untuk rangkaian yang memerlukan fleksibiliti dan penggunaan ruang alamat yang cekap. <b>DHCP</b> mengautomasikan penetapan dan konfigurasi, memberikan alamat hanya kepada peranti yang sedang bersambung.</p>
      <p>Dalam rajah (andaian), penghala mengagihkan alamat dari ${M.POOL.net}.${M.POOL.first} hingga ${M.POOL.net}.${M.POOL.last}, sebanyak ${M.POOL.size} semuanya. Sebuah komputer riba, telefon dan tablet tetamu datang dan pergi; setiap satu mengambil alamat kosong yang paling rendah, dan alamat yang dibebaskan oleh satu digunakan semula oleh yang seterusnya.</p>
      <p>Pengalamatan statik adalah untuk peranti yang memerlukan alamat yang konsisten: pelayan, pencetak, perkhidmatan jauh, sistem keselamatan. Di sini ${M.STATIC.map(s => (s[0] === 'NAS' ? s[0] : s[0].toLowerCase())).join(', ').replace(/, ([^,]*)$/, ' and $1')} mengekalkan ${M.STATIC.map(s => s[1].split('.').pop()).join(', ').replace(/, ([^,]*)$/, ' and $1')}, di luar kolam. Dinamik sesuai untuk peranti mudah alih atau sementara: tablet, komputer riba, tetamu.</p>
      <p>Pengalamatan dinamik lebih mudah apabila sokongan pentadbiran sedikit, jadi ia biasa di rumah dan pejabat kecil. Pengalamatan statik memberi kawalan yang tepat, tetapi memerlukan penyediaan manual dan penjejakan yang teliti untuk mengelakkan konflik alamat IP.</p>`,
    cam: { target: [ST.dhcp + 0.4, 0.6, 0.2], az: -4, el: 34, dist: 36 }, lit: 'dyn', look: {}, scene: 'dhcp',
    fig: "Kolam DHCP dan tiga alamat statik",
  },
  {
    kicker: '2.4', title: "Menyemak cadangan AI", sub: "ciri lanjutan pada rangkaian saya",
    body: `
      <p class="lede">Alat AI boleh mencadangkan reka bentuk, konfigurasi atau pembaikan rangkaian SOHO. Gesaan yang berguna memberikan butiran: bilangan pengguna, jenis peranti, cara internet digunakan dan bajet. Gesaan yang kabur boleh membawa kepada nasihat yang tidak praktikal atau terlalu rumit.</p>
      <p>Cadangan AI mungkin termasuk peranti yang tidak realistik, persediaan yang terlalu rumit dan skema pengalamatan IP yang salah. Ada yang tepat dari segi teknikal tetapi tidak sesuai untuk rangkaian yang ada.</p>
      <p>Nilai sesuatu cadangan dengan melihat sama ada ia memenuhi keperluan <b>prestasi</b>, <b>kemudahan penyediaan</b>, <b>liputan tanpa wayar</b> dan <b>keberkesanan kos</b>. Ia harus mengekalkan kesederhanaan yang dijangkakan oleh pejabat kecil atau rumah, dan realistik, selamat serta mesra pengguna.</p>
      <p>Dalam rajah (andaian), gesaannya ialah ${M.AI.prompt.users} pengguna, ${M.AI.prompt.devices}, bajet $${M.AI.prompt.budget}. AI mencadangkan suis terurus 48 port, tiga titik akses siling, perkakas tembok pemisah dan pelayan rak: $${M.comma(M.AI.costS)}, pada ${M.AI.badNet}, yang bukan julat persendirian. Get laluan tanpa wayar dan suis kecil, $${M.AI.costF}, memenuhi setiap keperluan.</p>`,
    cam: { target: [ST.ai, 1.0, 0.2], az: -4, el: 26, dist: 42 }, lit: 'aisug', look: {}, scene: 'ai',
    fig: "Reka bentuk AI berbanding keperluan",
  },
  {
    kicker: '2.4', title: "Pelayan media", sub: "fail setempat, permainan dan penstriman",
    body: `
      <p class="lede"><b>Pelayan media</b> ialah peranti pada rangkaian yang menstrim kandungan kepada peranti lain, menyimpan fail kongsi dan menjadi hos permainan berbilang pemain. Pelayan setempat memberi lebih kawalan, akses lebih pantas dan lebih privasi berbanding perkhidmatan awan atau langganan, dan selalunya lebih murah.</p>
      <p>Untuk menyediakannya:</p>
      <ol>
        <li><b>Pilih peranti hos</b>: komputer, konsol permainan atau NAS, dengan kuasa pemprosesan, storan dan memori yang cukup untuk menjawab permintaan peranti lain. Sambungkannya ke rangkaian; berwayar disyorkan, untuk kelajuan dan kebolehpercayaan.</li>
        <li><b>Pasang atau dayakan perisian perkongsian fail</b>: untuk penstriman media, pengehosan permainan atau perkongsian fail.</li>
        <li><b>Simpan fail pada hos</b>, dalam folder yang tersusun di mana perisian pelayan berkongsinya.</li>
        <li><b>Beri alamat IP statik atau nama hos</b>, supaya peranti lain sentiasa menemuinya.</li>
        <li><b>Sahkan</b>: sambung daripada peranti lain dan buka fail, media atau permainan yang dikongsi.</li>
      </ol>
      <p>Dalam rajah (andaian), NAS berwayar pada ${M.SERVER.ip} berkongsi ${M.SERVER.folders.length} folder; TV menstrim sebuah filem, komputer riba membuka dokumen dan konsol menyertai permainan.</p>`,
    cam: { target: [ST.server + 0.2, 0.8, 0.2], az: -4, el: 32, dist: 34 }, lit: 'nasbox', look: {}, scene: 'server',
    fig: "NAS sebagai pelayan media",
  },
  {
    kicker: '2.5', title: "Kelemahan keselamatan", sub: "mengenal pasti keperluan keselamatan",
    body: `
      <p class="lede">Rangkaian SOHO tanpa kawalan keselamatan yang betul berisiko mengalami <b>akses tanpa kebenaran</b>, <b>pendedahan atau kehilangan data sensitif</b>, dan <b>gangguan perkhidmatan</b> seperti internet, perkongsian fail atau pencetakan. Kata laluan lemah, konfigurasi lalai dan peranti yang tidak dipantau meningkatkan risiko.</p>
      <p>Penghala dan titik akses yang dibiarkan pada nama pengguna, kata laluan atau tetapan <b>lalai</b>, yang diketahui umum atau mudah diteka, membolehkan musuh masuk untuk mengubah konfigurasi rangkaian atau mematikan kawalan keselamatannya.</p>
      <p>Peranti yang tidak dikemas kini atau dilindungi, dengan <b>perisian tegar yang lapuk</b>, atau <b>peranti yang tidak dipercayai</b> dengan kelemahan yang diketahui, boleh menyebabkan kehilangan data, kompromi peranti atau jangkitan perisian hasad.</p>
      <p>Setelah masuk, musuh boleh <b>bergerak secara sisi</b> ke sistem dan peranti lain, selalunya melalui peranti IoT yang tidak selamat atau peranti tetamu yang tidak dikenali dengan bukti kelayakan lemah atau akses yang tidak dipantau. Dalam rajah, musuh masuk ke kamera pintar yang masih pada ${M.LATERAL.weak}-nya, dan dari situ bergerak ke komputer riba kemudian NAS: satu rangkaian, tiada apa yang menghalang.</p>`,
    cam: { target: [ST.lateral - 0.6, 0.4, 0.2], az: -4, el: 38, dist: 40 }, lit: 'attack', look: { ctl: 0 }, scene: 'lateral',
    fig: "Gerakan sisi daripada sebuah kamera",
  },
  {
    kicker: '2.5', title: "Kawalan keselamatan", sub: "mengurangkan kelemahan",
    body: `
      <p class="lede">Untuk memilih kawalan, kenal pasti dahulu kelemahan itu dan bagaimana ia boleh menjejaskan data, peranti atau perkhidmatan. Kelemahan SOHO selalunya berpunca daripada salah konfigurasi, perisian lapuk atau peranti yang tidak selamat.</p>
      ${tbl(['vulnerability', 'controls'], [["konfigurasi lalai pada penghala dan titik akses", "tukar bukti kelayakan log masuk lalai; dayakan penyulitan tanpa wayar WPA2 atau WPA3; nyahdayakan WPS"], ['firmware', "pasang kemas kini perisian tegar dengan kerap, untuk tampalan keselamatan; dayakan kemas kini automatik jika ada"], ["Peranti IoT", "tukar bukti kelayakan lalainya; tampal perisian tegar dan perisian dengan kerap; asingkan pada segmen rangkaian yang berasingan daripada peranti dan data kritikal, untuk mengehadkan gerakan sisi"], ["peranti yang tidak dikenali", "rangkaian tetamu yang berasingan daripada rangkaian utama: pelawat mencapai internet, peranti dan data dalaman kekal terasing"]])}
      <p>Dalam rajah, serangan yang sama bertemu kawalan: peranti IoT berada pada segmen sendiri dan tetamu pada rangkaian sendiri. Walaupun daripada kamera, musuh tidak melangkaui tepi segmen itu; dengan kata laluan lalai kamera ditukar, ia langsung tidak dapat masuk.</p>`,
    cam: { target: [ST.lateral - 0.6, 0.4, 0.2], az: -4, el: 38, dist: 40 }, lit: 'segwall', look: { ctl: 1 }, scene: 'lateral',
    fig: "Rangkaian yang sama, disegmenkan",
  },
  {
    kicker: '2.6', title: "Tembok pemisah dan segmentasi", sub: "menerapkan pertahanan",
    body: `
      <p class="lede"><b>Tembok pemisah</b> dan <b>segmentasi rangkaian</b> ialah kawalan teknikal yang mengehadkan akses tanpa kebenaran dengan menyekat aliran trafik melalui rangkaian.</p>
      <p>Bersama-sama, ia mewujudkan <b>zon</b> keselamatan, seperti trafik tetamu yang diasingkan daripada sistem dalaman, yang membantu menghalang perisian hasad atau musuh bergerak secara sisi.</p>
      <p>Tembok pemisah mengehadkan trafik yang dibenarkan masuk atau keluar daripada rangkaian dengan menerapkan <b>peraturan</b> yang menilai alamat IP, port dan protokol. Trafik yang kurang dibenarkan bermakna risiko pendedahan data yang kurang. Tembok pemisah menyemak paket terhadap peraturannya dari atas, dan peraturan pertama yang sepadan memutuskan; peraturan terakhir menafikan yang selebihnya. Peraturan dalam rajah (andaian):</p>
      ${ruleTable}
      <p><b>Segmentasi</b> membahagikan rangkaian kepada segmen yang lebih kecil: ia mengasingkan peranti dan data yang sensitif atau berisiko tinggi, mengurangkan trafik yang tidak perlu dan mewujudkan zon keselamatan yang berbeza.</p>`,
    cam: { target: [ST.firewall + 0.6, 0.8, 0.2], az: -4, el: 30, dist: 36 }, lit: 'fwrules', look: {}, scene: 'firewall',
    fig: "Tembok pemisah menerapkan peraturannya",
  },
  {
    kicker: '2.6', title: "Mengelompokkan peranti", sub: "segmen untuk prestasi dan keselamatan",
    body: `
      <p class="lede">Segmentasi mengelompokkan peranti ke dalam zon mengikut peranan yang sama, tahap risiko keselamatan atau keperluan prestasi. Timbangkan fungsi setiap peranti, risiko keselamatannya dan keperluan prestasinya.</p>
      ${tbl(["kelompok mengikut", 'to', "contohnya"], [['role', "mempermudah penyelesaian masalah dan pengembangan", "sistem kamera keselamatan; peranti media (konsol permainan, pelayan penstriman); peranti keluarga (komputer riba, tablet, telefon)"], ["tahap risiko", "mengasingkan peranti yang terdedah atau tidak dipercayai, supaya ancaman tidak dapat merebak", "komputer dan pelayan pejabat yang memerlukan keselamatan tinggi; peranti IoT (termostat, pembesar suara, TV pintar), yang sering terdedah; peranti tetamu pada segmen tanpa wayar yang berasingan"], ["keperluan prestasi", "mengutamakan trafik lebar jalur tinggi atau latensi rendah", "konsol dan komputer untuk permainan dalam talian; pelayan media untuk penstriman; peranti untuk penyuntingan atau pemaparan video jauh"], ["jenis pengguna", "mengurangkan trafik yang tidak perlu dan mempermudah kawalan akses", "jabatan pejabat seperti jualan dan perakaunan; guru, pelajar dan juruteknik"]])}
      <p>Rajah mengelompokkan ${M.ZDEV.length} peranti yang sama (andaian) ${M.GROUPINGS.map(g => `by ${g.by}`).join(', then ')}. Sesebuah peranti boleh tergolong dalam zon yang berbeza di bawah pelan yang berbeza: TV pintar ialah peranti media mengikut peranan, peranti IoT yang sering terdedah mengikut risiko, dan peranti penstriman mengikut prestasi.</p>`,
    cam: { target: [ST.zones, 0.4, 0.4], az: -4, el: 40, dist: 44 }, lit: 'zpads', look: {}, scene: 'zones',
    fig: "Peranti yang sama, dikelompokkan dengan tiga cara",
  },
];

const at = (s, k) => M.T(s, k);
const ledWord = { steady: "tetap (hijau)", flash: "berkelip (hijau)", red: 'red', off: 'unlit' };
export const PLATES = {
  net: { text: "Rangkaian SOHO: satu LAN untuk beberapa pengguna, di sebalik satu sambungan ke ISP.", facts: () => [['endpoints', M.ENDPOINTS0.length], ["pautan berwayar", wired], ["pautan tanpa wayar", wless]] },
  gateway: { text: `Get laluan tanpa wayar: satu peranti yang menggabungkan ${gwParts.join(', ').replace(/, ([^,]*)$/, ' and $1')}.`, facts: () => [["alamat IP", S('gw').ip], ["alamat MAC", S('gw').mac]] },
  flows: { text: "Trafik yang berkongsi rangkaian serentak: telefon di internet, kerja cetakan, fail yang disimpan ke NAS.", facts: () => M.FLOWS.map(f => [S(f[0]).name, `to ${S(f[f.length - 1]).name}`]) },
  sw4: { text: "Suis: ia menyambungkan peranti berwayar dan mengurus trafik dalam LAN. Setiap port mempunyai lampu penunjuk.", facts: () => [['ports', M.LIGHTS.ports]] },
  leds: { text: "Lampu penunjuk: hijau tetap atau berkelip adalah normal; merah atau jingga mungkin isu perkakasan atau kegagalan sambungan; padam mungkin port atau kabel yang rosak, atau kabel yang tercabut.", facts: s => { const t = at(s, 'lights'); return Array.from({ length: M.LIGHTS.ports }, (_, p) => [`port ${p + 1}`, ledWord[M.ledAt(p, t)]]); } },
  cables: { text: "Kabel Ethernet ke empat komputer. Pembaikan biasa: pasang semula kabel yang longgar, gantikan yang rosak, cuba port lain.", facts: () => M.LIGHTS.events.map(e => [`port ${e.port + 1}`, e.fixWith]) },
  pinger: { text: "Komputer riba, titik akses dan get laluan antaranya dengan internet.", facts: s => [['connection', M.PING.runs[M.pingAt(at(s, 'ping')).r].how]] },
  echo: { text: `Setiap permintaan gema pergi ke ${M.PING.host} dan balasannya kembali; perjalanan pergi balik diukur masanya. Permintaan tanpa balasan dalam masa yang ditetapkan dianggap hilang.`, facts: s => { const p = M.pingAt(at(s, 'ping')), st = M.PING_STATS[p.r]; return [['average', `${st.avg} ms`], ['loss', `${st.loss}%`], ['verdict', st.avg > M.PING.slow || st.loss > M.PING.lossOk ? "kesesakan atau isu perkakasan" : 'healthy']]; } },
  pingcli: { text: "Command Prompt: balasan bagi setiap permintaan, kemudian statistik.", facts: s => { const st = M.PING_STATS[M.pingAt(at(s, 'ping')).r]; return [['sent', st.sent], ['received', st.received], ['lost', `${st.lost} (${st.loss}%)`]]; } },
  ipclaptop: { text: "Komputer riba tanpa alamat yang betul: ia tidak dapat mencapai pelayan DHCP.", facts: s => [['address', M.ipcAt(at(s, 'ipcfg')).k >= 3 ? M.IPC.ip : M.IPC.apipa]] },
  dhcpsrv: { text: "Pelayan DHCP penghala, yang mengautomasikan penetapan dan konfigurasi IP.", facts: () => [['gives', `${M.IPC.ip} / ${M.IPC.mask}`], ['gateway', M.IPC.gw]] },
  ipccli: { text: "ipconfig menunjukkan konfigurasi IP. Alamat dalam 169.254.x.x ialah APIPA: tiada alamat diberikan. /release dan /renew meminta DHCP sekali lagi.", facts: s => { const k = M.ipcAt(at(s, 'ipcfg')).k; return [['command', ['ipconfig', "ipconfig /release", "ipconfig /renew", 'ipconfig', `ping ${M.PING.host}`][k]], ['address', k >= 3 ? M.IPC.ip : k >= 1 ? 'none' : M.IPC.apipa]]; } },
  lease: { text: "Jawapan pelayan DHCP: alamat, topeng subnet dan get laluan lalai.", facts: () => [["alamat IPv4", M.IPC.ip], ["topeng subnet", M.IPC.mask], ["get laluan lalai", M.IPC.gw]] },
  nic: { text: "Kad antara muka rangkaian: apa yang diperlukan peranti untuk bersambung ke rangkaian. Alamat MAC-nya dikodkan tetap di dalamnya.", facts: () => [["alamat MAC", M.MAC], ['bits', M.MAC_BITS]] },
  oui: { text: "Separuh pertama: Organizationally Unique Identifier, yang mengenal pasti pengilang.", facts: () => [['OUI', M.MAC_BYTES.slice(0, 3).join(':')], ['bits', M.MAC_BITS / 2]] },
  devid: { text: "Separuh kedua: ia mengenal pasti peranti tertentu.", facts: s => { const k = M.macAt(at(s, 'mac')).k, b = M.MAC_BYTES[k]; return [["bahagian peranti", M.MAC_BYTES.slice(3).join(':')], [`byte ${b}`, `${parseInt(b, 16)} = ${M.toBits(parseInt(b, 16))}`]]; } },
  camsw: { text: "Suis: ia mempelajari alamat MAC yang mana berada pada port yang mana dan memajukan data ke situ sahaja.", facts: () => [["port digunakan", M.CAM.length]] },
  camhosts: { text: "Tiga peranti, masing-masing pada port sendiri, masing-masing dengan alamat MAC sendiri.", facts: () => M.CAM.map(([d, m]) => [d, m]) },
  frame: { text: "Data daripada satu peranti kepada yang lain. Suis membaca alamat MAC destinasi.", facts: s => { const c = M.camAt(at(s, 'cam')); return [['from', c.from], ['to', c.to], ["keluar dari port", M.CAM.find(r => r[0] === c.to)[2]]]; } },
  camtable: { text: "Jadual CAM (memori boleh dialamat kandungan): alamat MAC kepada port.", facts: s => { const c = M.camAt(at(s, 'cam')), r = M.CAM.find(x => x[0] === c.to); return [["dicari", r[1]], ['port', r[2]]]; } },
  bits: { text: "Alamat IPv4: 32 bit, dalam empat oktet yang masing-masing 8 bit.", facts: s => { const k = M.ipv4At(at(s, 'ipv4')).k, b = M.IPV4_BITS.split('.')[k]; return [[`octet ${k + 1}`, b], ['decimal', M.fromBits(b)]]; } },
  octetbox: { text: "Setiap oktet ditulis sebagai nombor perpuluhan dari 0 hingga 255, keempat-empatnya dipisahkan oleh titik.", facts: () => [["perpuluhan bertitik", M.IPV4]] },
  ipblocks: { text: "Alamat itu, oktet demi oktet.", facts: s => { const [ip, mk] = M.MASKED[M.maskAt(at(s, 'mask')).k]; return [['address', ip], ["ID rangkaian", M.networkId(ip, mk)]]; } },
  maskblocks: { text: "Topeng subnet: oktet 255-nya ialah bit rangkaian, oktet 0-nya bit hos.", facts: s => { const [, mk] = M.MASKED[M.maskAt(at(s, 'mask')).k], c = M.CLASSES.find(x => x.mask === mk); return [['mask', mk], ['class', c.cls], ["alamat hos", M.comma(c.hosts)]]; } },
  lanpad: { text: "LAN: peranti-perantinya mempunyai alamat persendirian, yang tidak boleh dicapai terus dari luar.", facts: () => [['laptop', M.KINDS.lan]] },
  edge: { text: "Penghala: alamat awamnya, yang diberikan oleh ISP, ialah yang dilihat oleh internet.", facts: () => [["alamat awam", M.KINDS.pub]] },
  inet: { text: "Internet, yang penghalanya menggugurkan sebarang data yang dialamatkan kepada alamat IP persendirian.", facts: () => [["pelayan web", M.KINDS.web]] },
  kpk: { text: "Tiga perjalanan: keluar ke web, masuk dari internet ke alamat persendirian, dan ke alamat gelung balik.", facts: s => { const k = M.kindsAt(at(s, 'kinds')).k; return [['now', ["keluar melalui alamat awam", "digugurkan: destinasi persendirian", `${M.LOOPBACK}: komputer riba itu sendiri`][k]]]; } },
  arplan: { text: "Satu rangkaian setempat: sebuah suis dan empat peranti.", facts: () => [['devices', M.ARP.hosts.length + 1]] },
  arpreq: { text: "Permintaan ARP, dihantar kepada setiap peranti: “siapa mempunyai alamat IP ini?”", facts: () => [["meminta", M.ARP.target[1]], ['from', M.ARP.from[1]]] },
  arprep: { text: "Balasan ARP, daripada satu peranti yang mempunyai alamat IP itu: alamat MAC-nya.", facts: () => [[M.ARP.target[1], M.ARP.target[2]]] },
  ...Object.fromEntries(M.ENDPOINTS.map((g, i) => [`ep${i}`, { text: `${g.group[0].toUpperCase()}${g.group.slice(1)}: sesuai untuk ${g.ideal}.`, facts: () => g.kinds.map(([, n], j) => [`${j + 1}`, n]) }])),
  ...Object.fromEntries(M.MEDIA.map(m => [m.id, { text: `${m.name}. ${m.emi[0].toUpperCase()}${m.emi.slice(1)}.`, facts: () => [['cost', m.cost], ['installation', m.install], ['speed', m.speed]] }])),
  emi: { text: "Lampu pendarfluor: punca gangguan elektromagnet (EMI), seperti peralatan HVAC atau elektronik yang memancarkan isyarat radio.", facts: () => [["paling terjejas", "tanpa wayar dan UTP"], ['immune', "gentian optik"]] },
  dhcpsrv2: { text: `Pelayan DHCP penghala dan kolamnya: ${M.POOL.net}.${M.POOL.first}–${M.POOL.last}.`, facts: s => [['pool', M.POOL.size], ["sedang dipajak", M.leasesAt(at(s, 'dhcp')).size]] },
  dyn: { text: "Alamat dinamik: diberikan hanya kepada peranti yang bersambung sekarang, dan digunakan semula selepas ia pergi.", facts: s => [...M.leasesAt(at(s, 'dhcp'))].map(([d, n]) => [d, `${M.POOL.net}.${n}`]) },
  static: { text: "Alamat statik: ditetapkan secara manual, di luar kolam, supaya peranti ini sentiasa ditemui di tempat yang sama.", facts: () => M.STATIC.map(([d, ip]) => [d, ip]) },
  aiprompt: { text: "Gesaan yang baik menyebut pengguna, peranti, cara internet digunakan dan bajet.", facts: () => [['users', M.AI.prompt.users], ['devices', M.AI.prompt.devices], ['budget', `$${M.AI.prompt.budget}`]] },
  aisug: { text: `Cadangan AI: sah dari segi teknikal untuk pejabat besar, tetapi terlalu rumit dan melebihi bajet di sini, dan ${M.AI.badNet} bukan julat persendirian.`, facts: () => [['cost', `$${M.comma(M.AI.costS)}`], ['devices', M.AI.suggested.length]] },
  aifit: { text: "Yang sesuai: get laluan tanpa wayar dan suis kecil. Mudah, realistik dan dalam bajet.", facts: () => [['cost', `$${M.AI.costF}`], ['devices', M.AI.fit.length]] },
  nasbox: { text: "Hos: sebuah NAS, disambungkan secara berwayar ke rangkaian, dengan alamat statik dan folder yang dikongsi.", facts: s => { const k = M.serverAt(at(s, 'server')).k; return [["alamat IP", M.SERVER.ip], ["nama hos", M.SERVER.name], ["langkah selesai", `${k} of ${M.SERVER.steps.length}`]]; } },
  clients: { text: "Peranti lain pada rangkaian, mencapai media, fail dan permainan yang dikongsi.", facts: () => M.SERVER.clients.map(([c, f]) => [c, f]) },
  streams: { text: "Pengesahan: peranti lain mencapai pelayan dan membuka apa yang dikongsinya.", facts: () => M.SERVER.clients.map(([c, f]) => [c, f]) },
  latnet: { text: "Rangkaian rumah: sebuah penghala, sebuah komputer riba dan NAS, peranti IoT dan telefon tetamu.", facts: () => [["Peranti IoT", M.LATERAL.iot.join(', ')], ["peranti utama", M.LATERAL.main.join(', ')], ['guest', M.LATERAL.guest.join(', ')]] },
  attack: { text: "Laluan musuh: masuk melalui peranti IoT yang lemah, kemudian secara sisi ke yang lain.", facts: s => { const d = M.latAt(at(s, 'lateral')).d; return [['reached', M.LATERAL.hops[Math.min(M.LATERAL.hops.length - 1, Math.floor(d + 1e-6))]], ["jalan masuk", M.LATERAL.weak]]; } },
  segwall: { text: "Kawalan: peranti IoT diasingkan pada segmen sendiri, rangkaian tetamu yang berasingan, dan bukti kelayakan lalai ditukar.", facts: () => [["segmen IoT", "berasingan daripada peranti kritikal"], ['guests', "rangkaian sendiri"], ['Wi-Fi', "WPA3, WPS dimatikan"]] },
  fwall: { text: "Tembok pemisah, antara LAN dan internet.", facts: () => [['rules', M.RULES.length]] },
  fwrules: { text: "Peraturan, disemak dari atas; yang pertama sepadan memutuskan.", facts: s => { const f = M.fwAt(at(s, 'firewall')); return [['packet', `${f.p[0]} ${f.p[1]} ${f.p[2]}`], ['matched', `rule ${f.rule + 1}`], ['action', M.RULES[f.rule][0]]]; } },
  fwpk: { text: "Paket bertemu tembok pemisah, masing-masing dengan arah, protokol dan port.", facts: () => M.FW_PACKETS.map((p, i) => [`${i + 1}`, `${p.join(' ')}: ${M.RULES[M.ruleFor(p)][0]}`]) },
  zpads: { text: "Zon: kumpulan peranti pada segmen sendiri.", facts: s => { const g = M.GROUPINGS[M.zonesAt(at(s, 'zones')).k]; return [["dikelompokkan mengikut", g.by], ...g.zones.map(([z, ds]) => [z, ds.length])]; } },
  zdevs: { text: `${M.ZDEV.length} peranti yang sama di bawah setiap pelan.`, facts: () => [['devices', M.ZDEV.length]] },
};

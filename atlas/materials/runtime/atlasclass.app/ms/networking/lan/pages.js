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
  return s1 && s2 ? `${b} dan ${c} kedua-duanya pada rangkaian yang sama dengan ${a}` : s1 ? `${b} pada rangkaian yang sama dengan ${a}, tetapi ${c} tidak`
    : s2 ? `${b} pada rangkaian yang berbeza daripada ${a}, tetapi ${c} pada rangkaian yang sama` : `${b} dan ${c} kedua-duanya pada rangkaian yang berbeza daripada ${a}`;
};
const aclTable = rules => tbl(['rule', 'action', 'direction', 'protocol', 'port', 'from'], rules.map(([n, a, pr, p]) => [n, a, 'inbound', pr, p, 'ALL']));
const firstHit = (proto, port) => M.ACL[M.firstMatch(M.ACL, proto, port)];

export const PAGES = [
  {
    kicker: "Bab 3", title: "Mengurus banyak sambungan", sub: "merancang, membina, melindungi dan membaiki LAN bersegmen",
    body: `
      <p class="lede">Sebuah sekolah menganjurkan kejohanan permainan: pemain, jurulatih, kakitangan, hakim dan penonton, semuanya dalam satu rangkaian, dengan siaran langsung yang tidak boleh terputus.</p>
      <p>Satu rangkaian rata akan meletakkan telefon seorang penonton di sebelah pelayan yang menjalankan siaran. Maka rangkaian itu <b>disegmenkan</b>: pemain, kakitangan dan tetamu masing-masing mendapat bahagian sendiri, dengan julat alamatnya sendiri, dihubungkan oleh sebuah penghala.</p>
      <p>Dalam rajah (acara andaian), PC seorang pemain menghantar kepada PC penstriman: melalui suis pemain, naik ke penghala, turun ke suis kakitangan. Kemudian telefon seorang tetamu sampai ke internet melalui rangkaian tanpa wayarnya sendiri, tanpa menyentuh segmen kakitangan.</p>
      <p>Ini ialah Unit 3 AP Rangkaian, unit ketiga daripada empat unit: daripada satu peranti (Unit 1) dan rangkaian pejabat kecil atau rumah (Unit 2) kepada <b>rangkaian kawasan setempat dengan banyak segmen</b>, sebelum rangkaian global Unit 4. Ia merancang rangkaian (3.1), membinanya dengan suis dan topologi (3.2), mengkonfigurasi dan mengesahkan alamat serta akses tanpa wayar (3.3), melindungi sempadannya (3.4) dan trafiknya (3.5), serta mendokumentasi dan menyelesaikan masalahnya (3.6).</p>`,
    cam: { target: [ST.lan + 4.6, 0.4, 0.6], az: -6, el: 36, dist: 77 }, lit: 'lanpk', look: { ai: 0, doc: 0 }, scene: 'lan',
    fig: "Rangkaian acara yang bersegmen",
  },
  {
    kicker: '3.1', title: "Memilih peranti titik akhir", sub: "peranti mengikut peranan pengguna",
    body: `
      <p class="lede">Peranti yang diperlukan oleh rangkaian bersegmen bergantung pada setiap <b>peranan pengguna</b> dan <b>prestasi</b> yang diperlukannya. Beberapa jenis peranti yang berbeza sering diperlukan.</p>
      ${tbl(["peranan dalam acara", 'device', 'because'], M.ROLES.map(([r, d, w]) => [r, d, w]))}
      <p><b>Komputer riba</b> sesuai untuk pengguna yang bekerja merentasi beberapa platform berasaskan pelayar, banyak menaip, atau melakukan banyak tugas serentak merentasi aplikasi. <b>Tablet dan telefon pintar</b> sesuai untuk akses mudah alih kepada borang atau papan pemuka, untuk melihat dan mengemas kini data dengan pantas.</p>
      <p>Apabila kadar bingkai yang tinggi dan kependaman input yang rendah penting (e-sukan, pertandingan keselamatan siber, penyuntingan dan pemaparan video, analisis data yang besar), kerja itu memerlukan <b>konsol permainan, desktop atau komputer riba berprestasi tinggi</b>.</p>
      <p><b>Stesen kerja pengurusan dan pelayan setempat</b> hendaklah berupa desktop atau komputer riba berprestasi tinggi dengan <b>port Ethernet berwayar</b>, untuk akses yang boleh dipercayai dan konsisten kepada alat pentadbiran seperti pengehosan fail dan penstriman. Palang dalam rajah menunjukkan prestasi yang diperlukan oleh setiap peranan.</p>`,
    cam: { target: [ST.roles + 0.4, 0.8, 0.2], az: -4, el: 26, dist: 42 }, lit: 'rolesHi', look: {}, scene: 'roles',
    fig: "Satu peranti untuk setiap peranan",
  },
  {
    kicker: '3.1', title: "Berwayar atau tanpa wayar, dan berapa banyak", sub: "titik akses, port suis, sebuah penghala",
    body: `
      <p class="lede">Sambungan yang diperoleh sesebuah peranti bergantung pada fungsi utamanya dan prestasi yang diperlukannya.</p>
      <p><b>Tanpa wayar</b> memberikan akses yang boleh diskalakan kepada banyak peranti. Gunakannya untuk <b>rangkaian tetamu</b> (pelawat yang memerlukan akses internet asas tetapi tidak boleh mencapai sumber dalaman), <b>rangkaian dalaman</b> untuk pengguna biasa, dan <b>rangkaian pentadbir</b> untuk akses mudah alih yang selamat kepada alat dan data pentadbiran.</p>
      <p>Satu titik akses tanpa wayar (<b>WAP</b>) biasanya menyokong ${M.WAP.mobileLo}–${M.WAP.mobileHi} peranti mudah alih atau sehingga ${M.WAP.computers} komputer atau komputer riba. Kekuatan isyarat menurun mengikut jarak dan dengan halangan seperti dinding atau EMI, jadi ruang yang besar atau tidak sekata mungkin memerlukan beberapa WAP. Dirancang pada ${M.WAP.mobileLo} setiap satu, ${E.phones} telefon penonton dalam acara itu memerlukan ${E.phones} ÷ ${M.WAP.mobileLo} = ${M.WAPS_GUEST} WAP (${M.WAPS_GUEST_HI} pada ${M.WAP.mobileHi} setiap satu); komputer riba kakitangan dan tablet hakim memerlukan ${M.WAPS_STAFF} lagi.</p>
      <p>Sambungan <b>berwayar</b> adalah untuk peranti yang memerlukan kebolehpercayaan tinggi, kependaman rendah atau pemindahan data yang besar: komputer permainan pemain, serta stesen kerja pengurusan, pelayan dan peralatan siaran langsung. Setiap sambungan berwayar memerlukan satu <b>port pada suis</b>, jadi kira peranti berwayar, port pada setiap suis, kabel (bilangan dan panjang) dan suis:</p>
      ${tbl(['', 'count'], [["peranti berwayar", `${E.gaming} + ${E.server} + ${E.stream} + ${E.mgmt} = ${M.WIRED}`], ["WAP, masing-masing pada satu port", M.WAPS], ["port yang diperlukan", M.PORTS], [`port bebas bagi setiap suis ${M.SW.ports} port (1 pautan naik)`, M.SW_FREE], ['switches', `⌈${M.PORTS} ÷ ${M.SW_FREE}⌉ = ${M.SWITCHES}`]])}
      <p><b>Penghala</b> menghubungkan segmen dan mengarahkan data antara segmen mengikut alamat IP. Setiap peranti dalam rangkaian bersegmen diberikan <b>get laluan lalai</b>, iaitu penghala, supaya ia dapat menghantar ke segmen lain atau ke internet.</p>`,
    cam: { target: [ST.count - 0.6, 0.6, 0.4], az: -4, el: 32, dist: 46 }, lit: 'switches', look: {}, scene: 'count',
    fig: "Mengira WAP, port dan suis",
  },
  {
    kicker: '3.2', title: "Cara data bergerak melalui segmen", sub: "suis atau get laluan: hos yang memutuskan",
    body: `
      <p class="lede"><b>Rangkaian bersegmen</b> membahagikan peranti kepada kumpulan untuk meningkatkan prestasi, pengurusan dan keselamatan. Setiap segmen mempunyai julat alamat IP sendiri, lazimnya untuk satu jenis pengguna, satu fungsi atau satu sumber. Segmen boleh dibuat secara fizikal, dengan perkakasan, atau secara logik, dengan konfigurasi perisian.</p>
      <p>Untuk menghantar data, hos membina <b>paket</b> yang pengepalanya memuatkan alamat IP sumber, alamat IP destinasi dan maklumat lain untuk menghalakannya. Hos membandingkan alamat IPv4 dan topeng subnetnya sendiri dengan destinasi:</p>
      <p>Jika destinasi berada pada <b>segmen yang sama</b>, data terus pergi ke <b>alamat MAC</b> destinasi melalui suis. Dalam rajah, ${TR.src}/${TR.p} menghantar kepada ${TR.near}: rangkaian yang sama, jadi suis menghantarnya.</p>
      <p>Jika destinasi berada pada <b>rangkaian atau segmen yang berbeza</b>, data pergi ke <b>get laluan lalai</b>, iaitu penghala (${TR.gw}). <b>Jadual penghalaan</b> penghala menyenaraikan laluan yang boleh diambil oleh paket; ia membandingkan alamat destinasi dengan entrinya dan memajukan paket ke suis pada segmen yang betul, yang menghantarnya. ${TR.far} sepadan dengan ${M.RTABLE[M.lookup(TR.far)][0]}, jadi ia keluar melalui ${M.RTABLE[M.lookup(TR.far)][1]}:</p>
      ${tbl(['destination', "hantar kepada"], M.RTABLE)}`,
    cam: { target: [ST.travel - 1.0, 1, 0], az: -4, el: 30, dist: 42 }, lit: 'rtable', look: {}, scene: 'travel',
    fig: "Segmen yang sama, segmen lain",
  },
  {
    kicker: '3.2', title: "Cara mensegmenkan", sub: "perkakasan, VLAN, subnet, SSID",
    body: `
      <p class="lede">Kumpulkan peranti, aplikasi dan perkhidmatan mengikut <b>kesensitifan</b>, <b>keperluan akses</b> dan <b>keperluan trafik</b> mereka. Memisahkan akses tetamu, peranti IoT, stesen kerja pengguna dan perkhidmatan dalaman mengurangkan kesesakan akibat mesej siaran dan mengehadkan keupayaan musuh bergerak sisi.</p>
      ${tbl(['method', 'how', "gunakan apabila"], [
        ['physical', "suis, penghala atau kabel yang berasingan membina subrangkaian terasing", "pengasingan dan keselamatan maksimum diperlukan: zon terhad, jabatan berasingan. Kukuh, tetapi lebih rumit dan mahal"],
        ['VLANs', "port pada satu suis ditetapkan kepada LAN maya yang berbeza", "jabatan, jenis peranti atau peranan pengguna berkongsi perkakasan; tiada perkakasan tambahan diperlukan"],
        ['subnetting', "rangkaian besar dibahagikan kepada julat alamat yang lebih kecil", "tembok pemisah mesti menguatkuasakan peraturan antara kumpulan IP, atau siaran mesti dikekang"],
        ["berbilang SSID", "setiap nama rangkaian tanpa wayar pergi ke VLAN atau subnetnya sendiri", "kumpulan seperti kakitangan dan tetamu memerlukan akses tanpa wayar yang berasingan"]])}
      <p>Di sebelah kiri rajah ialah pejabat daripada kerangka kursus: komputer, telefon VoIP dan pencetak pada satu <b>suis terurus</b>, port-portnya dalam ${M.VLANS.length} VLAN (${M.VLANS.map(v => `${v.id} ${v.name}`).join(', ')}). Mereka berkongsi perkakasan, tetapi bingkai setiap VLAN hanya sampai ke port-portnya sendiri.</p>
      <p>Di sebelah kanan, makmal ujian pada suis dan penghalanya sendiri, tanpa dikabelkan kepada apa-apa yang lain: <b>pensegmenan fizikal</b>, seperti dalam contoh universiti daripada kerangka kursus.</p>`,
    cam: { target: [ST.seg + 1.2, 0.6, 0.6], az: -4, el: 32, dist: 40 }, lit: 'vlans', look: {}, scene: 'seg',
    fig: "VLAN pada satu suis; satu makmal berasingan",
  },
  {
    kicker: '3.2', title: "Topologi berwayar", sub: "bintang, jejaring dan hibrid",
    body: `
      <p class="lede"><b>Topologi</b> dipilih mengikut keperluan rangkaian: <b>kebolehpercayaan</b>, <b>kos</b> dan <b>kemudahan penyelenggaraan</b>. Rangkaian moden lazimnya menggunakan bintang, jejaring dan hibrid; bas dan cincin biasanya dielakkan kerana toleransi kerosakan dan kebolehskalaannya yang terhad.</p>
      <p>Dalam topologi <b>bintang</b>, setiap nod bersambung secara tidak langsung dengan setiap nod lain melalui peranti pusat, lazimnya suis. Semua data melaluinya, jadi rangkaian mudah diskalakan dan diselesaikan masalahnya. Dalam topologi <b>jejaring</b>, setiap nod bersambung secara langsung dengan setiap nod lain: banyak laluan, toleransi kerosakan yang tinggi, tetapi lebih banyak kabel, peranti dan pengurusan. ${M.TOPO_N} nod memerlukan ${M.STAR_LINKS} kabel sebagai bintang dan ${M.TOPO_N} × ${M.TOPO_N - 1} ÷ 2 = ${M.MESH_LINKS} sebagai jejaring penuh.</p>
      ${tbl(['', 'star', 'mesh'], [['reliability', "nod bersambung secara bebas, tetapi suis pusat ialah satu titik kegagalan tunggal", "lebih boleh dipercayai: laluan lain terus berfungsi apabila satu sambungan gagal"], ['cost', "agak menjimatkan kos: kabel dan perkakasan yang minimum", "lebih mahal dan rumit: banyak sambungan dan kabel"], ["pemasangan dan penyelenggaraan", "mudah dipasang, diskalakan dan diselesaikan masalahnya; sesuai apabila sumber terhad", "lebih rumit untuk dipasang, diskalakan dan diselenggara; sesuai apabila ada sokongan khusus"]])}
      <p>Dalam rajah, satu kabel gagal pada setiap satu: bintang kehilangan satu nod, jejaring tidak kehilangan apa-apa. Kemudian suis bintang itu gagal, dan setiap nod terputus. <b>Hibrid</b> menggabungkan bintang dan jejaring untuk mengimbangi prestasi, kebolehpercayaan dan kos, lazim dalam LAN besar yang segmennya mempunyai keperluan berbeza.</p>`,
    cam: { target: [ST.topo, 0.4, 0.4], az: -4, el: 40, dist: 42 }, lit: 'mesh', look: {}, scene: 'topo',
    fig: "Bintang dan jejaring, satu kegagalan setiap satu",
  },
  {
    kicker: '3.2', title: "Menyemak reka bentuk yang dijana AI", sub: "idea berguna, disahkan sebelum digunakan",
    body: `
      <p class="lede">Alat AI boleh mencadangkan topologi, strategi pensegmenan dan peranti untuk LAN bersegmen. Hasilnya hanya sebaik gesaan, dan ia mesti disemak.</p>
      <p>Gesaan hendaklah menyatakan <b>keperluan teknikal</b>: aliran trafik, dasar keselamatan, keperluan redundansi dan kekangan susun atur fizikal. Gesaan yang tidak lengkap mungkin menghasilkan reka bentuk yang cacat atau separa.</p>
      <p>Cadangan AI mungkin mempunyai <b>segmen yang tertinggal atau tidak lengkap</b>, mungkin hanya memenuhi sebahagian keperluan, atau mungkin menggunakan peranti atau sambungan yang bukan penyelesaian terbaik. Cadangan boleh tepat dari segi teknikal tetapi menambah <b>kerumitan atau kos yang tidak perlu</b>.</p>
      <p>Dalam rajah, AI diminta mereka bentuk rangkaian acara tetapi gesaan itu tidak pernah menyebut penonton. Reka bentuknya tepat untuk pemain dan kakitangan, dan <b>tiada segmen tetamu</b>: telefon penonton terpaksa menyertai rangkaian tanpa wayar kakitangan.</p>
      <p>Alat AI berharga untuk menjana idea dan mengesan perkara yang membimbangkan atau boleh diperbaiki. Tetapi nilai dan sahkan sebarang hasil berdasarkan keperluan, matlamat dan kekangan rangkaian <b>sebelum melaksanakannya</b>.</p>`,
    cam: { target: [ST.lan + 2.6, 0.4, 0.6], az: -6, el: 36, dist: 54 }, lit: 'languest', look: { ai: 1, doc: 0 }, scene: 'lan',
    fig: "Reka bentuk AI dengan satu segmen tertinggal",
  },
  {
    kicker: '3.3', title: "Alamat statik dan dinamik", sub: "ditetapkan secara manual, atau dipajak oleh DHCP",
    body: `
      <p class="lede">Alamat IP <b>statik</b> ditetapkan secara manual. Alamat <b>dinamik</b> <b>dipajak</b> oleh pelayan DHCP, yang mengurus kolam alamat yang tersedia.</p>
      <p>Untuk menetapkan alamat statik pada hos, buka tetapan rangkaiannya dan masukkan <b>alamat IP</b>, <b>topeng subnet</b> dan <b>get laluan lalai</b>. Setiap alamat IP dalam LAN mestilah <b>unik</b> dan <b>berada dalam julat alamat rangkaian</b>. Pelayan dalam rajah ialah statik, ${PL.static}.</p>
      <p><b>Pelayan DHCP</b>, biasanya terbina dalam penghala atau suis, memberikan hos alamat daripada kolamnya secara automatik. Untuk mengkonfigurasi kolam, buka antara muka web atau CLI peranti, kemudian:</p>
      ${tbl(['setting', "dalam rajah (andaian)"], [["julat alamat kolam", `${PL.first} – ${PL.last}`], ["topeng subnet", PL.mask], ["get laluan lalai", PL.gw], ["alamat rangkaian", PL.net], ["pajakan (kekerapan pembaharuan)", `${PL.lease} hours`]])}
      <p>Pada hos, DHCP dihidupkan dengan memilih <b>mendapatkan alamat IP secara automatik</b> dalam tetapan rangkaiannya.</p>
      <p>Kemudian <b>sahkan</b> bahawa konfigurasi IP, topeng subnet, get laluan lalai dan alamat MAC sepadan dengan tetapan yang dimaksudkan, dengan ${code('ipconfig')}, ${code('ifconfig')} atau tetapan rangkaian. Alamat MAC mungkin dipaparkan sebagai “Physical Address,” “Hardware Address” atau “Ether Address.”</p>`,
    cam: { target: [ST.dhcp + 1.2, 1.2, 0], az: -4, el: 24, dist: 40 }, lit: 'pool', look: {}, scene: 'dhcp',
    fig: "Kolam DHCP memajak alamat",
  },
  {
    kicker: '3.3', title: "Rangkaian yang sama atau tidak?", sub: "bit rangkaian, bit hos dan topeng",
    body: `
      <p class="lede">Alamat IPv4 ialah 32 bit. Perpuluhan bertitik menulisnya sebagai empat <b>oktet</b> lapan bit, masing-masing ditukar kepada nombor perpuluhan daripada 0 hingga 255: ${M.CMP[0]} ialah ${oct(M.CMP[0])}.</p>
      <p>32 bit itu terbahagi kepada <b>bit rangkaian</b> dan <b>bit hos</b>. <b>Topeng subnet</b> yang berpasangan dengan alamat itu menyatakan yang mana satu: jujukan satu (bit rangkaian) diikuti jujukan sifar (bit hos). <b>Tatatanda CIDR</b> menulis garis condong dan bilangan satu:</p>
      ${tbl(['CIDR', "topeng dalam perduaan", "perpuluhan bertitik"], [24, 16, 26].map(p => [`/${p}`, `<span style="font-size:.86em">${M.bits32(M.maskNum(p)).match(/.{8}/g).join('.')}</span>`, M.mask(p)]))}
      <p>Dua alamat IPv4 berada pada <b>rangkaian yang sama</b> apabila bit rangkaian dan topeng mereka sepadan. Bandingkan bahagian rangkaian setiap alamat di bawah topeng itu; jika sama, maka rangkaiannya juga sama.</p>
      <p>Dengan ${M.mask(24)}, tiga oktet pertama ialah bit rangkaian: ${M.CMP[0]} dan ${M.CMP[1]} berkongsi 192.168.1 dan berada pada rangkaian yang sama, manakala ${M.CMP[2]} (192.168.2) tidak. Rajah ini mencuba ketiga-tiga topeng pada alamat tersebut. Di bawah /16 hanya 192.168 dibandingkan: ${verdict(16)}. Di bawah /26 bit rangkaian menjangkau dua bit ke dalam oktet terakhir, yang mana 10 dan 20 kedua-duanya bermula dengan 00: ${verdict(26)}.</p>`,
    cam: { target: [ST.mask - 0.8, 2.0, 0], az: -2, el: 8, dist: 42 }, lit: 'maskrow', look: {}, scene: 'mask',
    fig: "Membandingkan bit rangkaian",
  },
  {
    kicker: '3.3', title: "Menyambung dan mengkonfigurasi LAN", sub: "reka bentuk dahulu, kemudian bina dan sahkan",
    body: `
      <p class="lede">Reka bentuk rangkaian dibuat <b>sebelum</b> sebarang peranti disambungkan: kenal pasti peranti, pendawaian dan keperluan rangkaian, kemudian pilih topologi dan tetapan.</p>
      ${tbl(["untuk membinanya anda perlukan", 'for'], [["pendawaian yang sesuai", "menyambungkan peranti"], ["pengupas kabel atau wayar", "membuang selongsong penebat"], ["penyambung seperti RJ45", "menyambungkan kabel Ethernet ke peranti"], ["alat pengerimping", "memasang penyambung pada kabel"], ["alat pengurusan dan pelabelan kabel", "menyusun dan mengikat kabel dan kord kuasa"], ["peranti rangkaian dan titik akhir", "rangkaian itu sendiri"], ["cermin mata dan sarung tangan keselamatan", "keselamatan diri"]])}
      <p>Kata laluan, alamat IP dan topeng subnet <b>suis</b> boleh ditetapkan secara manual dalam CLI atau GUI <b>konsol pengurusan</b>nya, yang dicapai melalui <b>kabel konsol</b>. Rajah ini menaip contoh gaya Cisco.</p>
      <p><b>Penghala</b> (atau get laluan) diperlukan untuk mencapai rangkaian luaran, termasuk internet. Ia dikonfigurasi dengan alamat IP dan topeng subnet supaya bertindak sebagai <b>get laluan lalai</b> bagi peranti setempat. <b>WAP</b>, atau ciri tanpa wayar pada penghala tanpa wayar, menambah akses tanpa wayar; ia diberi SSID, tetapan keselamatan tanpa wayar, alamat IP dan topeng subnet.</p>
      <p><b>Titik akhir</b> mendapat alamat IP dan topeng yang sesuai dengan rangkaian, satu demi satu (statik) atau secara automatik (DHCP). Kemudian sahkan dengan ${code('ping')}, yang menghantar paket <b>ICMP</b> ke sesuatu alamat; peranti yang bersambung akan menjawab. ${code(`ping ${M.GW1}`)} menguji laluan ke get laluan.</p>`,
    cam: { target: [ST.build - 1.6, 1.2, 0.4], az: -4, el: 26, dist: 46 }, lit: 'console', look: {}, scene: 'build',
    fig: "Konfigurasi, sambung, sahkan",
  },
  {
    kicker: '3.3', title: "Rangkaian tanpa wayar dalaman dan tetamu", sub: "dua SSID pada satu titik akses",
    body: `
      <p class="lede">Kebanyakan WAP boleh mencipta <b>rangkaian tetamu</b>: akses internet tanpa akses kepada rangkaian dalaman, satu tahap perlindungan untuk rangkaian utama.</p>
      <p>Konfigurasikan rangkaian tanpa wayar <b>dalaman</b> <b>dahulu</b>, untuk memastikan tetapannya betul dan peranti serta sumber dalaman boleh berkomunikasi: SSID dengan kata laluan yang kukuh, penyulitan <b>WPA2 atau WPA3</b>, dan <b>WPS dilumpuhkan</b>.</p>
      <p>Kemudian dayakan rangkaian tetamu dalam tetapan penghala atau titik akses, biasanya dicapai dengan menaip alamat IP peranti ke dalam pelayar web dan log masuk dengan bukti kelayakan pentadbir. Ia dikonfigurasi seperti mana-mana rangkaian tanpa wayar, dengan <b>SSID yang berasingan</b>, kata laluan yang kukuh dan WPA2 atau WPA3.</p>
      ${tbl(['SSID', 'security', 'for'], M.SSIDS.map(s => [s.name, s.sec, s.role]))}
      <p>Langkah lanjut pada rangkaian tetamu: <b>hadkan bilangan peranti</b>, <b>lumpuhkan akses kepada rangkaian dalaman</b>, tetapkan <b>waktu akses atau had masa sesi</b>, dan hidupkan <b>captive portal</b> yang mana pengguna log masuk dan bersetuju dengan syarat penggunaan.</p>
      <p><b>Sahkannya</b> dengan menyambungkan peranti: seperti dalam rajah, ia sepatutnya sampai ke internet tetapi tidak ke sumber dalaman.</p>`,
    cam: { target: [ST.guest - 0.6, 0.8, 0], az: -4, el: 30, dist: 40 }, lit: 'guestnet', look: {}, scene: 'guest',
    fig: "Tetamu keluar ke internet, tidak masuk",
  },
  {
    kicker: '3.4', title: "Ancaman dan kawalan dalam LAN bersegmen", sub: "keistimewaan paling minimum, segmen demi segmen",
    body: `
      <p class="lede">Banyak jenis pengguna dan peranti membawa tiga kesan biasa: <b>akses tanpa kebenaran</b>, <b>sambungan peranti yang tidak disahkan</b> dan <b>pendedahan data</b>. Kawalan akses menjaga kerahsiaan, integriti dan ketersediaan data.</p>
      <p>Akses tanpa kebenaran kepada sistem pentadbiran atau data sulit berlaku apabila kumpulan pengguna, peranti atau sumber <b>tidak diasingkan dengan betul</b>; itu juga boleh mengganggu sumber kongsi atau produktiviti. Keselamatan tanpa wayar yang lemah (kata laluan mudah, penyulitan lapuk seperti <b>WEP</b>, atau tiada langsung) mendedahkan data. <b>Peranti yang tidak dikenali</b> mungkin memintas trafik, menyebarkan perisian hasad atau memintas kawalan. Apabila peraturan tembok pemisah lemah atau salah konfigurasi, musuh mungkin <b>bergerak sisi</b> merentasi segmen.</p>
      <p>Kawalan mengikut <b>prinsip keistimewaan paling minimum</b>: pengguna dan peranti hanya mendapat akses minimum yang mereka perlukan.</p>
      ${tbl(["untuk menghadkan", 'controls'], [["akses tanpa kebenaran", "rangkaian tanpa wayar tetamu yang terasing; julat IP atau kolam DHCP yang berbeza bagi setiap kumpulan peranti; pensegmenan fizikal"], ["keselamatan tanpa wayar yang lemah", "SSID unik untuk segmen itu; kata laluan yang kukuh; WPA2 atau WPA3"], ["peranti yang tidak dikenali", "penapisan alamat MAC; menetapkan port yang tidak digunakan kepada mati; tempahan DHCP untuk peranti yang dikenali sahaja"], ["pergerakan sisi", "hanya perkhidmatan penting (seperti pencetakan) melintasi segmen; peraturan tolak secara lalai antara subnet"]])}
      <p>Dalam rajah, sebuah komputer riba yang tidak dikenali dicucuk pada port yang aktif tetapi tidak digunakan lalu menyelinap melalui jurang yang salah konfigurasi menuju pelayan pentadbir. Kemudian kawalan dihidupkan: port dimatikan, jurang ditutup oleh peraturan tolak secara lalai, dan hanya pencetakan yang masih boleh melintas.</p>`,
    cam: { target: [ST.threat - 0.2, 0.6, 0.4], az: -4, el: 38, dist: 40 }, lit: 'walls', look: {}, scene: 'threat',
    fig: "Pergerakan sisi, kemudian disekat",
  },
  {
    kicker: '3.4', title: "Pensubnetan", sub: "bit hos dipinjamkan kepada rangkaian",
    body: `
      <p class="lede"><b>Pensubnetan</b> membahagikan rangkaian kepada bahagian yang lebih kecil yang dipanggil <b>subnet</b>, yang membantu mengurangkan kesesakan serta memudahkan keselamatan dan pengurusan. Bit hos ditetapkan semula sebagai bit rangkaian, jadi setiap subnet mempunyai lebih sedikit alamat hos.</p>
      <p>${SB.net}/${SB.p} mempunyai ${SB.bits} bit hos: 2<sup>${SB.bits}</sup> = ${SB.total} alamat. Yang pertama ialah <b>alamat rangkaian</b>, yang mengenal pasti subnet; yang terakhir ialah <b>alamat siaran</b>, yang sampai ke setiap peranti di dalamnya. <b>Julat hos boleh guna</b> terletak di antaranya: ${SB.usable} alamat. Rangkaian dengan <i>n</i> bit hos memuatkan 2<sup><i>n</i></sup> − 2 hos.</p>
      <p>Menukar topeng kepada ${M.mask(SB.half)} (/${SB.half}) menghasilkan dua subnet: ${SB.net} – ${M.SUB_HALVES[0].bc} dan ${M.SUB_HALVES[1].net} – ${M.SUB_HALVES[1].bc}, masing-masing dengan alamat rangkaian dan alamat siarannya sendiri.</p>
      <p>Saiz yang betul ialah blok <b>terkecil</b> yang memuatkan semua hos <b>ditambah dua</b> alamat terpelihara:</p>
      ${tbl(['subnet', 'hosts', "alamat diperlukan", 'block', "bit hos", 'mask', 'range'], [[`A`, A.h, A.h + 2, A.size, A.n, `/${A.p}`, `${A.net} – ${A.bc}`], [`B`, B.h, B.h + 2, B.size, B.n, `/${B.p}`, `${B.net} – ${B.bc}`]])}
      <p>Subnet kemudian boleh ditetapkan kepada VLAN atau segmen sebagai zon keselamatan. Setiap satu memerlukan julat dan topeng yang <b>tidak bertindih</b>, dikonfigurasi pada penghala atau suis melalui CLI atau tetapan rangkaian. Selepas itu, sahkan ketersambungan antara peranti pada subnet yang sama.</p>`,
    cam: { target: [ST.subnet + 0.2, 0.4, 0.6], az: -4, el: 52, dist: 36 }, lit: 'grid', look: {}, scene: 'subnet',
    fig: "Satu rangkaian, dua subnet, subnet yang disaizkan",
  },
  {
    kicker: '3.5', title: "Penapisan MAC", sub: "dan banjir MAC yang dicegahnya",
    body: `
      <p class="lede"><b>Penapisan MAC</b> hanya membenarkan alamat MAC yang diluluskan. Port suis boleh ditetapkan untuk membenarkan set alamat MAC yang terhad atau tertentu; yang lain ditolak.</p>
      <p>Mengehadkan bilangan dan julat alamat MAC pada port suis fizikal menghalang <b>peranti tanpa kebenaran</b> daripada bersambung secara fizikal ke rangkaian.</p>
      <p>Suis mempelajari alamat MAC yang berada pada port yang mana dan menyimpannya dalam <b>jadual CAM</b>nya, supaya ia menghantar setiap bingkai hanya ke port yang dituju. Dalam <b>banjir MAC</b>, sebuah peranti menghantar begitu banyak alamat MAC unik sehingga jadual CAM melimpah dan kehabisan memori.</p>
      <p>Suis itu kemudian mungkin gagal ke keadaan <b>gagal-buka</b> dan menyiarkan semua trafik kepada semua nod: kesesakan, dan data yang ditujukan kepada peranti lain boleh <b>dipintas</b>. Dalam rajah, jadual memuatkan ${M.CAM.size} entri (suis sebenar memuatkan ribuan); banjir dari port ${M.CAM.attacker} memenuhinya, dan bingkai untuk port 3 keluar dari setiap port.</p>
      <p>Penapisan MAC mencegah perkara ini: dengan port ${M.CAM.attacker} dihadkan kepada satu alamat yang diluluskan, alamat rekaan itu digugurkan pada port dan tidak pernah sampai ke jadual.</p>`,
    cam: { target: [ST.mac - 0.4, 1.2, 0.2], az: -4, el: 26, dist: 38 }, lit: 'cam', look: {}, scene: 'mac',
    fig: "Jadual CAM dibanjiri, kemudian port yang ditapis",
  },
  {
    kicker: '3.5', title: "Memilih tembok pemisah", sub: "sedalam mana ia memeriksa, dan apa yang dijaganya",
    body: `
      <p class="lede"><b>Tembok pemisah</b> mencipta kawasan dengan tahap akses yang berbeza dan menghalang akses atau pergerakan tanpa kebenaran antara zon. Untuk memilihnya, tanyakan tahap <b>pemeriksaan</b> yang diperlukan (penapisan mudah atau pemeriksaan paket mendalam), sama ada ia menjaga <b>sebuah peranti, sebuah zon atau seluruh organisasi</b>, dan sama ada rangkaian itu terdedah kepada internet, menyimpan data sensitif, atau mempunyai pengguna atau peranti yang tidak dipercayai.</p>
      ${tbl(['filtering', "apa yang dilakukannya", 'suits'], M.FW_LEVEL)}
      ${tbl(['placement', 'protects'], M.FW_PLACE)}
      <p>Tembok pemisah <b>perimeter</b> mengendalikan jumlah trafik yang tinggi dan menggunakan dasar yang luas pada semua trafik masuk dan keluar. Tembok pemisah dalaman boleh mencipta <b>subnet tertapis</b> (<b>DMZ</b>) antara rangkaian awam dan sumber dalaman: zon berkeselamatan lebih rendah yang menempatkan perkhidmatan yang menghadap orang awam.</p>
      <p>Dalam rajah, permintaan daripada internet sampai ke pelayan web dalam subnet tertapis; paket daripada zon itu menuju LAN dalaman dihentikan oleh tembok pemisah dalaman; komputer riba yang berpindah antara rangkaian membawa tembok pemisah berasaskan hosnya sendiri.</p>`,
    cam: { target: [ST.fw - 1.2, 0.8, 0.6], az: -4, el: 32, dist: 46 }, lit: 'perimeter', look: {}, scene: 'fw',
    fig: "Perimeter, subnet tertapis, dalaman",
  },
  {
    kicker: '3.5', title: "Peraturan tembok pemisah", sub: "senarai kawalan akses, atas ke bawah",
    body: `
      <p class="lede">Tembok pemisah <b>membenarkan atau menolak</b> trafik masuk dan keluar mengikut peraturan. Senarai peraturan ialah <b>senarai kawalan akses (ACL)</b>. Ia disemak <b>mengikut tertib, atas ke bawah</b>, dan <b>peraturan pertama yang sepadan</b> digunakan.</p>
      <p>Peraturan lazim memberikan <b>arah</b> pada antara muka (masuk atau keluar), <b>kriteria</b> (alamat IP, port logik, perkhidmatan atau aplikasi) dan <b>tindakan</b> (benarkan atau tolak). Port biasa:</p>
      ${tbl(['protocol', 'port', ''], [...M.PORTS_OK.map(r => [...r]), ...M.PORTS_BAD.map(([a, p, d]) => [a, p, `${d}: terdedah`])])}
      <p>ACL hendaklah menutup port yang tidak digunakan dan terdedah sambil mengekalkan perkhidmatan yang diperlukan. Contoh daripada kerangka kursus mengekalkan 443, 22 dan 53 serta menutup 80 dan 23:</p>
      ${aclTable(M.ACL)}
      <p>Rajah ini menghantar satu paket bagi setiap jenis melaluinya: HTTPS bertemu peraturan ${firstHit('TCP', 443)[0]}, Telnet peraturan ${firstHit('TCP', 23)[0]}, DNS peraturan ${firstHit('UDP', 53)[0]}.</p>
      <p><b>Susunan penting</b>; letakkan peraturan khusus di atas peraturan yang luas. ${M.ORDER.map(([n, a, pr, p]) => `${n} ${a} ${pr} ${p}`).join(', then ')} membenarkan SSH dan menolak semua TCP masuk yang lain. Jika dibalikkan, penolakan yang luas sepadan dahulu dan SSH turut ditolak. Selepas itu, sahkan bahawa akses yang dimaksudkan berfungsi dan akses tanpa kebenaran disekat, contohnya dengan ${code('ping')} ke segmen lain.</p>`,
    cam: { target: [ST.acl - 1.2, 1.4, 0], az: -4, el: 22, dist: 38 }, lit: 'aclrules', look: {}, scene: 'acl',
    fig: "ACL, padanan pertama menang",
  },
  {
    kicker: '3.6', title: "Mendokumentasikan rangkaian", sub: "supaya orang seterusnya boleh membaikinya",
    body: `
      <p class="lede"><b>Dokumentasi</b> menjadikan rangkaian cekap diurus dan diselesaikan masalahnya. Ia hendaklah lengkap dan jelas untuk semua pengguna, dan <b>dikemas kini setiap kali ada perubahan</b>.</p>
      <p><b>Rajah visual</b> menunjukkan topologi, dengan pensegmenan fizikal dan logik, peranti berlabel, serta sambungan berwayar dan tanpa wayar. Rajah ini ialah rangkaian acara yang dilukis sedemikian: kabel sebagai garisan padu, pautan tanpa wayar sebagai gelang.</p>
      <p>Peranti diberi <b>nama dan peranan yang konsisten dan jelas</b> (${['R', 'S1', 'sv', "Ws"].map(k => M.DOC[k][0]).join(', ')}) untuk membantu mengenal pasti dan menyelesaikan masalahnya.</p>
      <p><b>Skema pengalamatan IP</b> direkodkan, dengan setiap peranti beralamat statik dikenal pasti, dan segmen yang mempunyai <b>peraturan tembok pemisah atau keperluan kawalan akses</b> tersendiri dicatatkan:</p>
      ${tbl(['segment', 'VLAN', 'network', 'gateway', "peranti statik", "peraturan akses"], [
        [P.name, P.vlan, `${P.net}/${P.p}`, P.gw, M.DOC.S1[0], "ke kakitangan: trafik penstriman sahaja"],
        [S.name, S.vlan, `${S.net}/${S.p}`, S.gw, ['S2', 'sv', 'st', 'mg', "Ws"].map(k => M.DOC[k][0]).join(', '), "alat pentadbir: PC pengurusan sahaja"],
        [G.name, G.vlan, `${G.net}/${G.p}`, G.gw, M.DOC.Wg[0], "internet sahaja; tiada akses dalaman"]])}`,
    cam: { target: [ST.lan + 1.8, 0.6, 0.6], az: -6, el: 40, dist: 60 }, lit: 'lanrouter', look: { ai: 0, doc: 1 }, scene: 'lan',
    fig: "Rangkaian, berlabel",
  },
  {
    kicker: '3.6', title: "Mendiagnosis dan membaiki LAN bersegmen", sub: "cari punca, baiki, sahkan",
    body: `
      <p class="lede">Isu biasa: peranti yang <b>gagal bersambung</b>, <b>akses terhad</b> kepada sumber dalaman, <b>prestasi perlahan</b>. Cuba penyelesaian biasa dahulu: mulakan semula penghala, suis atau WAP; mulakan semula peranti yang terjejas; putuskan dan sambung semula; semak SSID dan kata laluan. Jika tidak berjaya, kumpul maklumat diagnostik.</p>
      ${tbl(['cause', "cara mengenal pastinya", 'solutions'], [
        ["pelayan DHCP mati atau kolam habis", `konfigurasi IP menunjukkan alamat <b>APIPA</b> (169.254.x.x), yang tidak boleh sampai ke luar rangkaian setempat`, "mulakan semula pelayan DHCP; luaskan julat kolam; pendekkan pajakan supaya alamat dikitar semula dengan lebih pantas"],
        ["get laluan atau topeng tiada atau salah", "bandingkan konfigurasi IP dengan tetapan rangkaian", "tetapkan get laluan dan topeng yang betul; pastikan tetapan DHCP merangkumi maklumat rangkaian"],
        ["peraturan atau sekatan tembok pemisah", `${code('ping')} alamat dalaman dan luaran`, "letakkan peraturan benarkan sebelum penolakan yang luas; semak penolakan; semak arah, port dan protokol; benarkan trafik keluar yang diperlukan"],
        ["isyarat lemah atau gangguan", `penganalisis isyarat tanpa wayar: di bawah ${M.neg(M.SIGNAL.limit)} dBm WAP terlalu jauh atau terhalang; hingar yang tinggi bermaksud EMI`, "alihkan WAP; buang halangan; jauhkan daripada ketuhar gelombang mikro dan peranti Bluetooth"],
        ["kuasa tidak stabil", `penganalisis kuasa: di bawah ${M.POWER.lo} V atau melebihi ${M.POWER.hi} V pada sistem ${M.POWER.nominal} V; terputus seketika pada banyak peranti menunjukkan litar yang dikongsi atau terlebih beban`, "alihkan peranti ke litar lain; pasang UPS"]])}
      <p>Gangguan singkat kurang daripada 5 saat mungkin tidak mencetuskan amaran perisian tetapi mengganggu jadual penghalaan atau pajakan DHCP. Log kuasa dalam rajah menunjukkan ${M.POWER.dips} kejatuhan singkat di bawah ${M.POWER.lo} V dalam ${M.POWER.log.length} saat.</p>
      <p>Akhir sekali, <b>sahkan</b>: peranti mengekalkan sambungan yang stabil dan mencapai sumber dalaman dan luaran seperti yang diperlukan.</p>`,
    cam: { target: [ST.fix + 0.6, 1.0, 0.2], az: -4, el: 28, dist: 58 }, lit: 'fixwifi', look: {}, scene: 'fix',
    fig: "Tiga kerosakan, dikesan dan dibaiki",
  },
];

const at = (s, k) => M.T(s, k);
const yes = b => (b ? 'yes' : 'no');
export const PLATES = {
  lanrouter: { text: "Penghala menghubungkan segmen dan internet. Get laluan lalai setiap peranti ialah alamatnya pada segmen peranti itu.", facts: () => M.SEGS.map(s => [`gateway, ${s.name.toLowerCase()}`, s.gw]) },
  lanplayers: { text: `Segmen pemain: PC permainan, berwayar ke suis sendiri, VLAN ${P.vlan}.`, facts: () => [['network', `${P.net}/${P.p}`], ["PC permainan di acara itu", E.gaming]] },
  lanstaff: { text: `Segmen kakitangan: pelayan, PC penstriman dan PC pengurusan berwayar; jurulatih dan hakim pada WAP kakitangan. VLAN ${S.vlan}.`, facts: () => [['network', `${S.net}/${S.p}`], ['static', `${M.DOC.sv[0]} ${M.DOC.sv[1].split(' ')[0]}`]] },
  languest: { text: "Segmen tetamu: telefon penonton pada rangkaian tanpa wayar sendiri, internet sahaja.", facts: () => [['network', `${G.net}/${G.p}`], ["dalam reka bentuk AI", 'missing']] },
  aimiss: { text: "Tempat segmen tetamu sepatutnya berada. Gesaan tidak pernah menyebut penonton, jadi reka bentuk AI tidak mempunyai tempat untuk telefon mereka selain rangkaian kakitangan.", facts: () => [["segmen dalam reka bentuk", `${M.SEGS.length - 1} of ${M.SEGS.length}`], ['missing', "rangkaian tanpa wayar tetamu"]] },
  topopk: { text: "Paket dari nod 1 ke nod 4. Dalam bintang ia sentiasa melalui suis; dalam jejaring ia terus pergi, atau mengelilingi kabel yang gagal.", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['star', t.hub > 0.5 ? "tiada laluan" : "melalui suis"], ['mesh', t.cut > 0.5 ? 'rerouted' : 'direct']]; } },
  lanpk: { text: "Trafik merentasi rangkaian: PC seorang pemain ke PC penstriman melalui penghala; telefon seorang tetamu terus keluar ke internet.", facts: s => { const l = M.lanAt(at(s, 'lan')); return [['now', l.k ? "telefon tetamu → internet" : "PC pemain → PC penstriman"], ["melintasi penghala", 'yes']]; } },
  roles: { text: "Peranti setiap peranan, dipilih mengikut apa yang dilakukan oleh pengguna dan prestasi yang diperlukan.", facts: () => M.ROLES.map(([r, d]) => [r, d]) },
  rolesHi: { text: "Peranti berprestasi tinggi, berwayar: pemain memerlukan kadar bingkai yang tinggi dan kependaman input yang rendah; pengurusan memerlukan akses yang boleh dipercayai.", facts: () => M.ROLES.filter(r => r[5]).map(([r, d]) => [r, `${d}, berwayar`]) },
  waps: { text: `Telefon penonton menyertai WAP, ${M.WAP.mobileLo} bagi setiap satu (hujung bawah ${M.WAP.mobileLo}–${M.WAP.mobileHi}).`, facts: s => [['phones', `${M.countAt(at(s, 'count')).phones} of ${E.phones}`], ["WAP tetamu", M.WAPS_GUEST]] },
  switches: { text: `Suis ${M.SW.ports} port. Setiap peranti berwayar dan setiap WAP mengambil satu port; satu port pada setiap suis ialah pautan naiknya ke penghala.`, facts: s => [["port digunakan", `${M.countAt(at(s, 'count')).ports} of ${M.PORTS}`], ['switches', M.SWITCHES]] },
  gw: { text: "Penghala: ia menghubungkan segmen suis, dan ialah get laluan lalai setiap peranti.", facts: () => [['uplinks', M.SWITCHES]] },
  segA: { text: `Segmen ${network(TR.src)}: penghantar dan seorang jiran pada satu suis.`, facts: () => [['sender', `${TR.src}/${TR.p}`], ['neighbor', TR.near]] },
  segB: { text: "Segmen yang lain: suis sendiri dan julat sendiri.", facts: () => [['server', TR.far]] },
  rtable: { text: "Penghala dan jadual penghalaannya. Alamat destinasi dibandingkan dengan setiap entri; paket keluar menuju segmen yang sepadan.", facts: () => M.RTABLE.map(([d, p]) => [d, p]) },
  frame: { text: "Paket: alamat IP sumber dan destinasi dalam pengepalanya.", facts: s => { const r = M.travelAt(at(s, 'travel')); const dst = r.k ? TR.far : TR.near; return [['from', TR.src], ['to', dst], ["rangkaian yang sama", yes(M.sameNet(TR.src, dst, TR.p))], ["pergi ke", r.k ? `get laluan ${TR.gw}` : "MAC-nya, melalui suis"]]; } },
  vlans: { text: "Satu suis terurus, port-portnya ditetapkan kepada VLAN. Perkakasan dikongsi, trafik berasingan secara logik.", facts: () => M.VLANS.map(v => [`VLAN ${v.id}`, v.name]) },
  vlanframes: { text: "Bingkai hanya sampai ke port VLAN-nya sendiri.", facts: s => [["VLAN sekarang", `${M.VLANS[M.segAt(at(s, 'seg')).v].id}`]] },
  physical: { text: "Makmal dengan suis dan penghalanya sendiri, berasingan daripada yang lain: pensegmenan fizikal, pengasingan terkukuh, dengan kos lebih tinggi.", facts: () => [["perkakasan dikongsi", 'none']] },
  star: { text: "Bintang: setiap nod pada suis pusat. Murah dan mudah diselesaikan masalahnya; suis itu ialah satu titik kegagalan tunggal.", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['cables', M.STAR_LINKS], ["nod terputus", t.hub > 0.5 ? M.TOPO_N : t.cut > 0.5 ? 1 : 0]]; } },
  mesh: { text: "Jejaring penuh: setiap nod dikabelkan kepada setiap nod lain. Kegagalan dielakkan melalui laluan lain; lebih banyak kabel dan pengurusan.", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['cables', M.MESH_LINKS], ["kabel gagal", t.hub > 0.5 ? M.MESH_CUT.length : t.cut > 0.5 ? 1 : 0], ["nod terputus", 0]]; } },
  dhcpsrv: { text: "Pelayan DHCP penghala: ia memajak alamat daripada kolamnya, bersama topeng dan get laluan.", facts: () => [['mask', PL.mask], ['gateway', PL.gw], ['lease', `${PL.lease} h`]] },
  pool: { text: "Kolam: julat alamat untuk dipajak. Pelayan di luarnya mempunyai alamat statik.", facts: s => [['pool', `${PL.first} – ${PL.last}`], ['leased', `${M.dhcpAt(at(s, 'dhcp')).got} of ${PL.size}`], ["pelayan statik", PL.static]] },
  leases: { text: "Hos ditetapkan untuk mendapatkan alamat secara automatik, masing-masing dipajakkan alamat kosong yang seterusnya.", facts: s => [['hosts', M.dhcpAt(at(s, 'dhcp')).got]] },
  ipcfg: { text: "ipconfig pada hos pertama: semak alamat, topeng, get laluan dan MAC berdasarkan pelan.", facts: () => [['IPv4', M.POOL_ADDR[0]], ["Physical Address", M.MAC1]] },
  bits: { text: "Tiga alamat, bit demi bit. Di bawah satu pada topeng, bit rangkaian dibandingkan.", facts: () => M.CMP.map((a, i) => [`address ${i + 1}`, a]) },
  maskrow: { text: "Topeng subnet: satu untuk bit rangkaian, sifar untuk bit hos.", facts: s => { const m = M.maskAt(at(s, 'mask')); return [['CIDR', `/${m.p}`], ['mask', M.mask(m.p)], ["1 dan 2", M.sameNet(M.CMP[0], M.CMP[1], m.p) ? "rangkaian yang sama" : 'different'], ["1 dan 3", M.sameNet(M.CMP[0], M.CMP[2], m.p) ? "rangkaian yang sama" : 'different']]; } },
  console: { text: "Komputer riba pada kabel konsol suis, menetapkan kata laluan, alamat IP dan topengnya dalam CLI.", facts: () => [["IP suis", M.SW_IP], ['mask', M.mask(24)]] },
  lanhw: { text: "LAN: penghala (get laluan), suis, WAP dan titik akhir, dikonfigurasi mengikut tertib selepas reka bentuk.", facts: s => [['step', M.STEPS[M.buildAt(at(s, 'build')).step]]] },
  ping: { text: "Pengesahan: ping menghantar paket ICMP; get laluan membalas.", facts: () => [['target', M.GW1]] },
  ssids: { text: "Satu WAP, dua SSID: dalaman dan tetamu, masing-masing dengan kata laluan dan penyulitan sendiri.", facts: () => M.SSIDS.map(s => [s.name, s.sec]) },
  guestnet: { text: "Telefon seorang tetamu: keluar ke internet, tetapi dipatahkan balik di rangkaian dalaman.", facts: s => { const g = M.guestAt(at(s, 'guest')); return [['internet', g.a > 0.9 ? 'reached' : "dalam perjalanan"], ["pelayan dalaman", g.bounce > 0.5 ? 'blocked' : '—']]; } },
  internal: { text: "Rangkaian dalaman: dikonfigurasi dahulu, WPA3, WPS dimatikan.", facts: () => [['SSID', M.SSIDS[0].name]] },
  guestcfg: { text: "Had tambahan rangkaian tetamu.", facts: () => [["peranti paling banyak", M.GUEST.devices], ['hours', M.GUEST.hours], ["captive portal", 'on'], ["akses dalaman", 'off']] },
  segs: { text: "Tiga segmen: tetamu, pengguna dan pentadbir, masing-masing dengan julat sendiri.", facts: () => [['segments', 3]] },
  intruder: { text: "Peranti yang tidak dikenali pada port yang tidak digunakan, kemudian bergerak sisi melalui peraturan yang lemah.", facts: s => [['port', M.threatAt(at(s, 'threat')).ctl > 0.5 ? "dimatikan" : "hidup (tidak digunakan)"]] },
  walls: { text: "Sempadan antara segmen. Jika salah konfigurasi, ia meninggalkan jurang; tolak secara lalai menutupnya, dan hanya perkhidmatan penting yang melintas.", facts: s => { const t = M.threatAt(at(s, 'threat')); return [["antara subnet", t.ctl > 0.5 ? "tolak secara lalai" : "jurang: peraturan lemah"], ["dibenarkan melintas", t.ctl > 0.5 ? "pencetakan sahaja" : 'anything']]; } },
  grid: { text: `${SB.net}/${SB.p}: ${SB.total} addresses, one tile each. Red: network addresses. Blue: broadcast addresses.`, facts: s => { const k = M.subnetAt(at(s, 'subnet')).k; return k === 0 ? [['addresses', SB.total], ['usable', SB.usable]] : k === 1 ? [['mask', `/${SB.half}`], ['subnets', 2], ["boleh guna setiap satu", M.usable(32 - SB.half)]] : [['A', `${A.net}/${A.p}: ${M.usable(A.n)} usable for ${A.h}`], ['B', `${B.net}/${B.p}: ${M.usable(B.n)} usable for ${B.h}`]]; } },
  camsw: { text: "Satu suis: tiga hos yang dikenali, dan seorang penyerang pada port 4.", facts: () => M.CAM.legit.map(([p, m]) => [`port ${p}`, m]) },
  cam: { text: `Jadual CAM: alamat MAC → port. ${M.CAM.size} entri di sini.`, facts: s => { const m = M.macAt(at(s, 'mac')); return [['entries', `${M.camRows(m).length} of ${M.CAM.size}`], ['state', m.sec > 0.5 ? "port 4 ditapis" : m.flood > 0.99 ? "penuh: gagal-buka" : 'normal']]; } },
  flood: { text: "Bingkai dari port 4, masing-masing daripada alamat MAC rekaan.", facts: () => [["dari port", M.CAM.attacker]] },
  perimeter: { text: "Tembok pemisah perimeter: antara internet dan rangkaian dalaman; barisan pertahanan pertama, peraturan luas untuk semua trafik.", facts: () => [["jenis lazim", "berstatus atau NGFW"]] },
  dmz: { text: "Subnet tertapis (DMZ): zon berkeselamatan lebih rendah untuk perkhidmatan yang menghadap orang awam.", facts: () => [['hosts', "pelayan web awam"]] },
  internalfw: { text: "Tembok pemisah dalaman: mengasingkan LAN sensitif dan menghentikan pergerakan sisi daripada subnet tertapis.", facts: () => [["daripada DMZ ke LAN", 'denied']] },
  hostfw: { text: "Tembok pemisah berasaskan hos: perisian pada komputer riba yang berpindah antara rangkaian.", facts: () => [['protects', "satu peranti"]] },
  aclwall: { text: "Tembok pemisah menggunakan ACL pada trafik masuk.", facts: s => { const a = M.aclAt(at(s, 'acl')), [pr, p] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return [['packet', `${pr} ${p}`], ['result', r[1]]]; } },
  aclrules: { text: "ACL, dibaca atas ke bawah; peraturan pertama yang sepadan memutuskan.", facts: s => { const a = M.aclAt(at(s, 'acl')), [pr, p, nm] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return [['packet', `${nm}: ${pr} ${p}`], ["padanan pertama", `rule ${r[0]}`], ['action', r[1]]]; } },
  aclpk: { text: "Paket masuk, satu perkhidmatan setiap satu.", facts: () => M.ACL_PK.map(([pr, p, n]) => [n, `${pr} ${p}`]) },
  fixdhcp: { text: `Kolam penuh: hos seterusnya memberikan dirinya alamat APIPA. Meluaskan kolam sebanyak ${M.FIX_POOL.grow} menyelesaikannya.`, facts: () => [['before', M.APIPA], ['after', M.add(M.POOL.first, M.POOL.size)]] },
  fixwifi: { text: `Komputer riba di sebalik dinding: ${M.neg(M.SIGNAL.far)} dBm, di bawah ${M.neg(M.SIGNAL.limit)}. Mengalihkan WAP menaikkannya kepada ${M.neg(M.SIGNAL.moved)} dBm.`, facts: s => { const f = M.fixAt(at(s, 'fix')); return [['signal', `${M.neg(f.k === 1 && f.fix > 0.5 ? M.SIGNAL.moved : M.SIGNAL.far)} dBm`], ["lemah di bawah", `${M.neg(M.SIGNAL.limit)} dBm`]]; } },
  fixpower: { text: `Log kuasa litar ${M.POWER.nominal} V, satu bacaan sesaat; UPS menstabilkannya.`, facts: () => [["kejatuhan di luar julat", M.POWER.dips], ['range', `${M.POWER.lo}–${M.POWER.hi} V`]] },
};
function network(a) { return M.network(a, TR.p); }

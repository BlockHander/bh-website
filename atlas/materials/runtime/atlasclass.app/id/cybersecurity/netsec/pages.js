// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, address and rule comes from model.js. Every organization, address, MAC, name and log
// is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const rules = (rs, pre0 = "Aturan") => rs.map((r, i) => `${pre0} ${i + 1}: ${M.ruleText(r)}`);
const N = M.NET, A = M.ARP, F = M.FLOOD, D = M.DNS, Sm = M.SMURF, W = M.WIFI;
const [PK0, PK1, PK2] = M.NET_PK;
const full = M.macTable(M.RUN.flood * 0.8, false), safe = M.macTable(M.RUN.flood * 0.8, true);
const ai = [M.AI.lo, 50, M.AI.hi].map(th => [th, M.aiCounts(th)]);
const out = M.ANOM.today.map((v, i) => [i, v]).filter(([i]) => M.ANOM_OUT[i]);

export const PAGES = [
  {
    kicker: "Bab 3", title: "Mengamankan jaringan", sub: "serangan terhadap jaringan, kontrol yang menghentikannya, dan cara mendeteksinya",
    body: `
      <p class="lede">Data yang bergerak antarperangkat memberi penyerang celah baru. Pembela memutuskan bagaimana jaringan <b>dibagi</b>, di mana <b>firewall</b>-nya berdiri, dan apa yang mereka <b>awasi</b>.</p>
      <p>Pada figur (organisasi hipotetis), sebuah web server berada di <b>subnet tersaring (screened subnet)</b> di antara dua firewall. Firewall A meloloskan ${esc(PK0.name)} (${M.pkText(PK0.p)}). Firewall A menolak ${esc(PK1.name)}. Dan jika web server suatu saat diretas, Firewall B tetap menolak ${esc(PK2.name)}.</p>
      <p>Bab ini adalah Unit 3 AP Cybersecurity, <b>Securing Networks</b> (sekitar 26 jam pelajaran): serangan jaringan yang umum dan risiko yang ditimbulkannya (3.1), kontrol manajerial dan keamanan nirkabel (3.2), segmentasi (3.3), firewall dan aturannya (3.4), serta mendeteksi serangan jaringan dengan alat otomatis dan berkas log (3.5).</p>
      <p>Ujian dibobot berdasarkan keterampilan, bukan unit: Analyze Risk, Mitigate Risk, dan Detect Attacks, masing-masing 25–40%. Ketiganya muncul di sini: menilai risiko dari kerentanan jaringan, mengonfigurasi firewall, dan menemukan serangan di log.</p>`,
    cam: { target: [ST.net, 1.0, 0.4], az: -4, el: 34, dist: 60 }, lit: 'dmz', look: {}, scene: 'net',
    fig: "Subnet tersaring di antara dua firewall",
  },
  {
    kicker: '3.1', title: "ARP poisoning", sub: "serangan on-path pada jaringan lokal",
    body: `
      <p class="lede">Gateway default memakai <b>address resolution protocol (ARP)</b> untuk membangun tabel yang memasangkan setiap alamat IP dengan alamat MAC. Frame dikirim ke MAC mana pun yang disebut tabel.</p>
      <p>Pada serangan <b>ARP poisoning</b>, penyerang mengirim paket ARP palsu ke gateway default. Paket itu menautkan alamat IP target ke alamat MAC penyerang, sehingga perangkat penyerang menerima lalu lintas yang ditujukan untuk target. Memalsukan alamat MAC dengan cara ini disebut <b>MAC spoofing</b>.</p>
      ${pre(["Alamat IP      Alamat MAC", `${A.gw.ip.padEnd(15)} ${A.gw.mac}`, `${A.target.ip.padEnd(15)} ${A.attacker.mac}`, `${A.attacker.ip.padEnd(15)} ${A.attacker.mac}`], { r: [2, 3] })}
      <p>Pada figur (hipotetis), ${A.forged} balasan palsu menyatakan “${A.target.ip} is-at ${A.attacker.mac}”. Baris gateway untuk laptop kini berisi MAC penyerang, sehingga frame untuk ${A.target.ip} melewati penyerang, yang menyimpan salinan lalu meneruskannya.</p>
      <p>Ini adalah <b>serangan on-path</b> (man-in-the-middle): penyerang berada di aliran data antara dua pihak, menangkap data kedua sisi, dan menyalin atau mengubahnya sebelum meneruskan. Setiap pihak mengira berbicara langsung dengan pihak lainnya.</p>
      <p>Petunjuknya ada di tabel: <b>dua alamat IP dipasangkan dengan MAC yang sama</b>.</p>`,
    cam: { target: [ST.arp, 1.4, 0], az: -4, el: 22, dist: 50 }, lit: 'arpattacker', look: {}, scene: 'arp',
    fig: "Balasan palsu menulis ulang tabel ARP",
  },
  {
    kicker: '3.1', title: "MAC flooding", sub: "memaksa switch melakukan broadcast",
    body: `
      <p class="lede">Switch mempelajari alamat MAC mana yang berada di port mana dan mengirim setiap frame hanya lewat satu port. Tabel alamat MAC-nya berukuran tetap.</p>
      <p>Pada serangan <b>MAC flooding</b>, penyerang mengirim banyak frame Ethernet ke switch, masing-masing dari alamat MAC yang berbeda. Pada figur (hipotetis), tabel memuat ${F.cap} alamat. Penyerang di port ${F.port} mengirim ${F.fakes} frame dari alamat rekaan, sehingga entri yang asli terdorong keluar (${full.rows.filter(r => r.fake).length} dari ${F.cap} baris palsu).</p>
      <p>Switch tidak lagi tahu di mana PC 3 berada. Ketika PC 1 mengirim frame ke PC 3, switch beralih ke broadcast: frame keluar lewat <b>setiap</b> port, dan penyerang mendapat salinannya.</p>
      <p>Setelah frame di-broadcast, penyerang dapat mengumpulkan semuanya, yang bisa membuka informasi sensitif. Itulah <b>eavesdropping</b> (atau <b>sniffing</b>): menangkap data yang sedang dikirim lalu merekam dan menyalinnya.</p>
      <p>Penyerang yang secara fisik mencolokkan perangkat ke port data yang terbuka dapat melakukan ini, melancarkan serangan DoS, atau memalsukan alamat MAC, kecuali <b>port security</b> diaktifkan pada switch (3.3).</p>`,
    cam: { target: [ST.flood, 1.8, 0], az: -6, el: 20, dist: 48 }, lit: 'flooder', look: { ps: 0 }, scene: 'flood',
    fig: "Tabel MAC yang dibanjiri alamat palsu",
  },
  {
    kicker: '3.1', title: "DNS poisoning", sub: "rekaman yang ditanam, halaman login palsu",
    body: `
      <p class="lede">Browser menanyakan alamat IP sebuah nama kepada server DNS. Rekaman apa pun yang dipegang server menjadi tujuan browser.</p>
      <p>Pada serangan <b>DNS poisoning</b>, penyerang berpura-pura menjadi name server otoritatif (NS) dan menanam rekaman DNS palsu pada sebuah server DNS. Browser yang menanyakan nama itu dialihkan ke situs web berbahaya yang dibuat untuk mencuri kredensial.</p>
      ${pre([`sebelum:  ${D.name}  A  ${D.real}`, `sesudah:  ${D.name}  A  ${D.fake}`], { r: [1] })}
      <p>Pada figur (hipotetis), kunjungan pertama sampai ke situs asli di ${D.real}. Lalu penyerang menanam rekaman yang mengarahkan ${D.name} ke ${D.fake}. Pencarian berikutnya mengembalikan alamat palsu, dan pengguna mengetik nama pengguna dan kata sandi ke halaman tiruan.</p>
      <p>Itulah <b>credential harvesting</b>: penyerang membuat situs login palsu yang mirip aslinya, pengguna memasukkan kredensial sungguhan, dan penyerang menangkap serta memakainya.</p>
      <p>DNS poisoning sulit dideteksi. Salah satu tandanya ada di sisi situs asli: <b>penurunan lalu lintas</b> yang tiba-tiba dan tak terjelaskan ke situs web organisasi berarti rekaman DNS-nya perlu diperiksa.</p>`,
    cam: { target: [ST.dns - 0.5, 1.4, 0], az: -4, el: 24, dist: 56 }, lit: 'fakesite', look: {}, scene: 'dns',
    fig: "Rekaman DNS yang ditanam",
  },
  {
    kicker: '3.1', title: "Serangan smurf dan denial of service", sub: "satu permintaan, balasan dari setiap perangkat",
    body: `
      <p class="lede">Serangan <b>denial of service (DoS)</b> membuat sistem atau sumber daya tidak tersedia bagi pengguna berwenang. <b>Serangan smurf</b> mencoba melakukannya dengan permintaan Internet Control Message Protocol (ICMP).</p>
      <p>Penyerang mengirim permintaan ICMP yang membawa alamat <b>korban</b> sebagai sumber, ke <b>alamat broadcast</b> jaringan. Gateway meneruskan setiap permintaan ke setiap perangkat di jaringan, dan setiap perangkat membalas ke korban.</p>
      ${pre([`ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`, `ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`, `ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`], { r: [0, 1, 2] })}
      <p>Pada figur (hipotetis), jaringan ${Sm.net} memiliki ${Sm.hosts} perangkat. Setiap ${Sm.sent} permintaan penyerang menjadi ${Sm.hosts} balasan, sehingga korban menerima ${Sm.sent} × ${Sm.hosts} = ${M.SMURF_REPLIES}. Pada jaringan nyata dengan ratusan perangkat, banjir ini dapat memblokir pesan yang sah.</p>
      <p>Ketika banyak perangkat menyerang target yang sama sekaligus, itu adalah serangan <b>distributed denial of service (DDoS)</b>.</p>`,
    cam: { target: [ST.smurf + 0.6, 1.0, 0], az: -4, el: 30, dist: 60 }, lit: 'smurfadv', look: {}, scene: 'smurf',
    fig: "Serangan smurf menyebar",
  },
  {
    kicker: '3.1', title: "Bagaimana penyerang masuk", sub: "firewall, port, sinyal, dan pergerakan lateral",
    body: `
      <p class="lede">Setiap kerentanan jaringan memungkinkan penyerang mencuri, mengganggu, atau menghancurkan komunikasi jaringan.</p>
      <p><b>Firewall yang hilang atau salah konfigurasi</b>: penyerang dapat mengirim lalu lintas berbahaya untuk membanjiri jaringan (DoS), memetakan struktur internalnya, atau memalsukan perangkat yang sah.</p>
      <p><b>Pergerakan lateral</b>: penyerang yang telah meretas satu perangkat sering memakai akses itu untuk meretas perangkat lain di local area network (LAN).</p>
      <p><b>Port data terbuka</b>: mencolokkan perangkat ke port switch memberi akses ke LAN kecuali port security diaktifkan. Penyerang juga dapat mencolokkan titik akses nirkabel ke port terbuka, menciptakan <b>rogue access point</b>: akses nirkabel langsung ke LAN, mungkin dari luar gedung, melewati semua firewall.</p>
      <p><b>Sinyal yang keluar gedung</b>: pada figur (hipotetis), titik akses menjangkau sekitar ${W.reach} m, dan orang luar sejauh ${M.WIFI_DOUT.toFixed(1)} m mendengar beacon frame-nya (SSID ${c(W.ssid)}, ${W.enc}). Dari sana penyerang dapat mempelajari jaringan dan mencoba eavesdropping serta serangan kriptografi, termasuk berusaha membobol enkripsi nirkabel.</p>
      <p><b>Jaringan yang tidak mengautentikasi perangkat dan pengguna</b> mempermudah penyerang untuk bergabung dan menyerang dari dalam.</p>`,
    cam: { target: [ST.wifi + 1, 0.6, 0], az: -8, el: 48, dist: 52 }, lit: 'outsider', look: { secure: 0 }, scene: 'wifi',
    fig: "Sinyal yang bocor ke luar, dan rogue access point",
  },
  {
    kicker: '3.1', title: "Risiko dari kerentanan jaringan", sub: "tinggi, sedang, rendah",
    body: `
      <p class="lede">Kerentanan jaringan dapat memungkinkan penyerang mencegat dan mengubah data yang sedang dikirim, melancarkan serangan DoS, atau bergerak lateral ke sistem yang lebih sensitif atau kritis: risiko bagi kerahasiaan, integritas, dan ketersediaan.</p>
      <p>Risiko menggabungkan seberapa mungkin sebuah eksploit dengan seberapa parah dampaknya. Mengeksploitasi kerentanan jaringan sering membutuhkan kemampuan dan pengetahuan teknis tingkat lanjut, yang menurunkan kemungkinannya. Tiga contoh dari CED:</p>
      ${tbl(['risk', 'example', 'why'], M.RISKS.map(([lvl, ex, , , why]) => [lvl, ex, why]))}
      <p>Risiko <b>tinggi</b> memungkinkan penyerang dengan mudah menimbulkan dampak signifikan dengan menangkap lalu lintas, memalsukan perangkat yang sah, atau melancarkan serangan DoS. Risiko <b>sedang</b> mungkin memberi penyerang informasi tentang sistem atau perangkat di jaringan. Risiko <b>rendah</b> sulit dieksploitasi dan kemungkinan berdampak negatif minimal.</p>
      <p><b>Pemindai kerentanan otomatis</b> memeriksa jaringan, perangkat, dan aplikasi terhadap kerentanan yang dikenal dan menghasilkan laporan, sering dengan tingkat keparahan dan rekomendasi mitigasi setiap kerentanan.</p>`,
    cam: { target: [ST.risk, 1.8, 0], az: -4, el: 16, dist: 44 }, lit: 'riskhigh', look: {}, scene: 'risk',
    fig: "Tiga kerentanan jaringan, diberi peringkat",
  },
  {
    kicker: '3.2', title: "Kontrol manajerial", sub: "kebijakan router, switch, VPN, dan nirkabel",
    body: `
      <p class="lede">Kebijakan keamanan menetapkan <b>standar konfigurasi minimum</b> untuk suatu jenis peralatan jaringan. Ini adalah kontrol manajerial.</p>
      ${tbl(['policy', "dapat mencakup"], [
        ["Keamanan router", "melarang akun pengguna lokal (login lewat server autentikasi yang disetujui); menonaktifkan layanan yang tidak perlu seperti Telnet; mewajibkan firewall (mungkin perangkat terpisah)"],
        ["Keamanan switch", "melarang akun pengguna lokal; mewajibkan port security; memakai MAC filtering"],
        ['VPN', "peran mana yang boleh memakai VPN untuk menjangkau jaringan internal; persyaratan autentikasi (sistem kunci publik/privat atau MFA); tanpa split tunneling"],
        ["Keamanan nirkabel", "mengautentikasi melalui extensible authentication protocol (EAP) ke server yang disetujui; mengenkripsi semua lalu lintas nirkabel dengan AES pada panjang kunci minimum; menonaktifkan beacon frame"],
      ])}
      <p><b>Virtual private network (VPN)</b> membawa lalu lintas karyawan jarak jauh ke organisasi melalui terowongan terenkripsi. Dengan <b>split tunneling</b> (dual tunneling), sebagian lalu lintas laptop langsung ke internet di luar terowongan, seperti pada paruh kedua putaran figur; kebijakan VPN melarangnya.</p>`,
    cam: { target: [ST.vpn, 1.6, 0], az: -4, el: 26, dist: 56 }, lit: 'tunnel', look: {}, scene: 'vpn',
    fig: "Terowongan VPN dan split tunnel",
  },
  {
    kicker: '3.2', title: "Keamanan nirkabel", sub: "mengonfigurasi titik akses",
    body: `
      <p class="lede">Gedung yang sama seperti sebelumnya, dengan titik akses yang sudah dikonfigurasi. Setiap pengaturan di bawah ini disebut dalam CED.</p>
      <p><b>Nonaktifkan beacon frame.</b> Mematikan siaran beacon mempersulit penyerang menemukan jaringan dan mempelajari sifat dasarnya.</p>
      <p><b>Atur arah dan kekuatan sinyal</b> agar sinyal tidak meluas melampaui ruang yang dimaksudkan. Pada figur, jangkauan turun dari ${W.reach} m menjadi ${W.cut} m, di dalam dinding terdekat (berjarak ${M.WIFI_WALL} m), dan orang luar sejauh ${M.WIFI_DOUT.toFixed(1)} m tidak lagi mendengarnya.</p>
      <p><b>Aktifkan enkripsi yang kuat</b> agar frame nirkabel yang dicegat tidak dapat dibaca. WEP, WPS, dan WPA asli memiliki kerentanan yang diketahui dan tidak aman; <b>WPA3</b> saat ini yang terkuat. Figur beralih dari ${W.enc} ke ${W.strong}.</p>
      <p><b>Aktifkan MAC filtering</b> untuk menjauhkan perangkat tanpa izin dari jaringan, dan <b>wajibkan pengguna mengautentikasi</b> saat bergabung.</p>`,
    cam: { target: [ST.wifi + 1, 0.6, 0], az: -8, el: 48, dist: 52 }, lit: 'wap', look: { secure: 1 }, scene: 'wifi',
    fig: "Sinyal ditahan di dalam",
  },
  {
    kicker: '3.3', title: "Segmentasi jaringan", sub: "subnet, VLAN, dan subnet tersaring",
    body: `
      <p class="lede"><b>Segmentasi jaringan</b> membagi jaringan menjadi segmen atau subjaringan (<b>subnet</b>) yang lebih kecil dan terisolasi.</p>
      <p>Pada figur, malware di perangkat 1 menyebar satu perangkat setiap kali. Pada jaringan datar, ia mencapai semua ${M.SEG.n}. Setelah dibagi menjadi ${M.SUBNETS.join(' and ')}, ia hanya mencapai ${M.exposed(true)} di subnetnya sendiri. Membagi jaringan mengisolasi lalu lintas, sehingga serangan pada satu subnet tidak dapat mencapai perangkat di subnet lain, dan pembobolan mengekspos lebih sedikit perangkat.</p>
      <p>Tiga teknik:</p>
      <p><b>Subnetting</b> membuat subnet berdasarkan pengalamatan IP.</p>
      <p><b>VLAN</b>: switch dapat memisahkan secara logis perangkat yang terhubung secara fisik ke switch pusat yang sama.</p>
      <p><b>Subnet tersaring (screened subnet)</b> (demilitarized zone, DMZ), dibuat dengan zona dan aturan firewall, berada di antara jaringan publik seperti internet dan jaringan internal. Biasanya berupa zona keamanan yang lebih rendah dan menampung sumber daya organisasi yang menghadap publik, seperti web server pada figur pertama bab ini.</p>
      <p>Segmen dapat diberi kebijakan dan kontrol yang berbeda: zona keamanan lebih tinggi dan zona keamanan lebih rendah.</p>`,
    cam: { target: [ST.seg + 1, 0.6, 0], az: -4, el: 46, dist: 66 }, lit: 'segmented', look: {}, scene: 'seg',
    fig: "Pembobolan pada jaringan datar dan tersegmentasi",
  },
  {
    kicker: '3.3', title: "Port security", sub: "batas jumlah alamat per port switch",
    body: `
      <p class="lede">Port security pada switch mencegah MAC flooding dengan membatasi berapa banyak alamat yang dapat ditetapkan ke satu port switch mana pun.</p>
      <p>Switch yang sama dan ${F.fakes} frame palsu yang sama seperti di 3.1, kini dengan port security diatur ke ${F.maxPerPort} alamat per port. Port ${F.port} mempelajari ${F.maxPerPort} lalu menutup; sisanya dibuang.</p>
      ${tbl(['', "baris terpakai", "baris palsu", "PC 3 masih dikenal?"], [
        ["tanpa port security", `${full.rows.length} of ${F.cap}`, full.rows.filter(r => r.fake).length, full.rows.some(r => r.nm === 'PC 3') ? 'yes' : "tidak: frame dibanjirkan"],
        [`port security (${F.maxPerPort} per port)`, `${safe.rows.length} of ${F.cap}`, safe.rows.filter(r => r.fake).length, safe.rows.some(r => r.nm === 'PC 3') ? "ya: dikirim ke satu port" : 'no'],
      ])}
      <p>Tabel tidak pernah penuh, sehingga frame PC 1 untuk PC 3 hanya menuju port PC 3. Kebijakan keamanan switch (3.2) dapat mewajibkan port security pada setiap switch.</p>`,
    cam: { target: [ST.flood, 1.8, 0], az: -6, el: 20, dist: 48 }, lit: 'switch', look: { ps: 1 }, scene: 'flood',
    fig: "Port security menutup port pembanjir",
  },
  {
    kicker: '3.4', title: "Jenis-jenis firewall", sub: "stateless, stateful, next-generation",
    body: `
      <p class="lede"><b>Firewall</b> mengizinkan atau menolak lalu lintas jaringan masuk atau keluar dari sebuah jaringan. Ia berupa perangkat lunak, dijalankan pada perangkat tersendiri atau tertanam di perangkat lain seperti router.</p>
      <p>Firewall <b>stateless</b> menyaring berdasarkan isi header paket: alamat IP, port, dan protokol.</p>
      <p>Firewall <b>stateful</b> (dynamic packet filtering) juga melacak <b>status koneksi</b> yang melewatinya, sehingga dapat menyaring dengan aturan terkait koneksi: kendali lebih besar atas apa yang masuk dan keluar.</p>
      <p><b>Next-generation firewall (NGFW)</b> melakukan keduanya dan menambah fitur lanjutan: pencegahan intrusi, deep packet inspection, dan penyaringan menurut jenis aplikasi.</p>
      ${tbl(["paket (hipotetis)", ...M.FW_TYPES.map(t => t[0])], M.FW_PKS.map(p => [esc(p.name), ...M.FW_TYPES.map((_, i) => (M.fwPass(i, p) ? 'passes' : "<b>dibuang</b>"))]))}
      <p>Setiap paket pada figur memiliki header yang diizinkan aturan. Hanya firewall stateful dan NGFW yang menyadari bahwa balasan palsu itu bukan milik koneksi mana pun, dan hanya NGFW yang melihat ke dalam sesi yang diizinkan.</p>`,
    cam: { target: [ST.fw + 0.4, 0.8, 0], az: -4, el: 34, dist: 52 }, lit: 'ngfw', look: {}, scene: 'fw',
    fig: "Tiga firewall, tiga paket",
  },
  {
    kicker: '3.4', title: "Access control list", sub: "diperiksa berurutan; yang cocok pertama menentukan",
    body: `
      <p class="lede">Administrator jaringan menulis <b>access control list (ACL)</b>: aturan yang dipakai firewall untuk mengizinkan atau menolak lalu lintas masuk dan keluar.</p>
      <p>Aturan yang khas menyebutkan <b>arah</b> (masuk atau keluar), <b>kriteria</b> (alamat IP, port logis, layanan, atau aplikasi), dan <b>tindakan</b> (izinkan atau tolak). Aturan <b>diperiksa berurutan</b>, dan aturan pertama yang cocok dijalankan.</p>
      ${pre(rules(M.ACL))}
      ${tbl(["paket masuk", "kecocokan pertama", 'result'], M.ACL_PK.map((p, i) => [M.pkText(p), `rule ${M.ACL_HIT[i] + 1}`, M.ACL[M.ACL_HIT[i]].act]))}
      <p>${M.ACL_PK[1].from} menginginkan port 443, yang diizinkan aturan 2, tetapi aturan 1 cocok lebih dulu: seluruh blok ${M.ACL[0].from} ditolak. Aturan terakhir menolak apa pun yang tidak diizinkan aturan sebelumnya.</p>`,
    cam: { target: [ST.acl, 2.0, 0], az: -4, el: 16, dist: 50 }, lit: 'acltable', look: {}, scene: 'acl',
    fig: "ACL dibaca dari atas",
  },
  {
    kicker: '3.4', title: "Urutan aturan", sub: "aturan yang sama, hasil yang berbeda",
    body: `
      <p class="lede">Aturan diterapkan secara berurutan, sehingga mengubah urutan sekumpulan aturan dapat mengubah lalu lintas mana yang diizinkan atau ditolak.</p>
      <p>Contoh dari CED mengizinkan SSH dan menolak TCP masuk lainnya:</p>
      ${pre(rules(M.ORDER[0]))}
      <p>Jika dibalik, aturan tolak cocok lebih dulu dan memblokir <b>semua</b> TCP masuk, termasuk SSH:</p>
      ${pre(rules(M.ORDER[1]))}
      ${tbl(['packet', "Urutan CED", 'reversed'], M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[0], p), M.decide(M.ORDER[1], p)]))}
      <p>Kaidah praktis yang mengikutinya: taruh pengecualian yang spesifik di atas aturan luas yang dikecualikannya, dan pertimbangkan prioritas penyaringan setiap kali sebuah aturan ditambahkan.</p>`,
    cam: { target: [ST.order + 0.4, 2.2, 0], az: -4, el: 16, dist: 62 }, lit: 'order2', look: {}, scene: 'order',
    fig: "Dua aturan, dua urutan",
  },
  {
    kicker: '3.4', title: "Menempatkan dan mengonfigurasi firewall", sub: "firewall untuk setiap segmen dan setiap jalan masuk",
    body: `
      <p class="lede">Setiap segmen jaringan sebaiknya memiliki firewall untuk mengendalikan data masuk dan keluarnya, begitu pula setiap titik ingress dan egress antara jaringan internal dan internet publik.</p>
      <p>Segmen dapat membutuhkan keamanan yang berbeda menurut data dan layanan di dalamnya, sehingga tingkat keamanan setiap firewall diatur sendiri-sendiri. Persyaratan menyatakan lalu lintas mana, dari sumber mana atau ke tujuan mana, yang diizinkan atau ditolak; aturan kemudian menyaring berdasarkan port atau alamat IP sumber atau tujuan, layanan, protokol, atau aplikasi.</p>
      <p><b>Firewall A</b> (persyaratan hipotetis: orang luar boleh menjangkau web server lewat HTTPS, tidak ada yang lain):</p>
      ${pre(rules(M.FW_A))}
      <p><b>Firewall B</b> (hanya perangkat di jaringan internal ${N.lan} yang boleh menjangkau file server ${N.file}):</p>
      ${pre(rules(M.FW_B))}
      ${tbl(['packet', "diputuskan oleh", 'result'], M.NET_PK.map(k => [esc(k.name), `Firewall ${k.fw}, aturan ${k.rule + 1}`, k.verdict]))}
      <p>Contoh CED sendiri dibaca dengan cara yang sama: “Allow inbound TCP port 22 from ALL” mengizinkan SSH masuk dari mana saja; “Deny inbound TCP port 80 from 192.168.1.0/24” memblokir lalu lintas web dari 192.168.1.0 sampai 192.168.1.255.</p>`,
    cam: { target: [ST.net, 1.0, 0.4], az: -4, el: 46, dist: 62 }, lit: 'fwB', look: {}, scene: 'net',
    fig: "Dua firewall, diatur sendiri-sendiri",
  },
  {
    kicker: '3.5', title: "Alat deteksi otomatis", sub: "NIDS, NIPS, dan SIEM",
    body: `
      <p class="lede">Alat deteksi otomatis menganalisis data yang dikumpulkan dari jaringan dan perangkatnya (switch dan router, server, firewall, komputer pengguna), sering dihimpun dalam <b>berkas log</b>.</p>
      <p><b>Network intrusion detection system (NIDS)</b> menganalisis data itu untuk memutuskan apakah ada aktivitas berbahaya di jaringan. Ketika mendeteksi serangan, ia <b>membuat peringatan</b>. Pada figur, NIDS mengawasi salinan lalu lintas: paket berbahaya memicu peringatan tetapi tetap sampai ke server.</p>
      <p><b>Network intrusion prevention system (NIPS)</b> melakukan analisis yang sama dan juga dapat <b>memitigasi atau menghentikan</b> serangan: menutup port, memblokir alamat IP atau MAC tertentu, atau menolak protokol tertentu. Pada figur, ia berada di jalur dan menghentikan paket.</p>
      <p>Sistem <b>security information and event management (SIEM)</b> mengumpulkan dan menganalisis data dari banyak sumber (firewall, NIDS/NIPS, log perangkat, log aplikasi) untuk menemukan pola yang mungkin menandakan serangan, lalu memberi peringatan. Analis keamanan menyelidiki setiap peringatan untuk memutuskan apakah itu ancaman sungguhan, lalu mengikuti prosedur operasi standar untuk menyelesaikan atau mengeskalasikannya.</p>`,
    cam: { target: [ST.ids + 0.8, 0.8, 0], az: -4, el: 34, dist: 62 }, lit: 'nips', look: {}, scene: 'ids',
    fig: "NIDS memberi peringatan, NIPS memblokir",
  },
  {
    kicker: '3.5', title: "AI dalam deteksi ancaman", sub: "sebuah kemungkinan, dan sebuah ambang",
    body: `
      <p class="lede">Komputer mencatat setiap tindakan pengguna, dan firewall, IDS, IPS, serta sensor lain mencatat semua lalu lintas yang melewatinya. Organisasi menengah mencatat jutaan, bahkan puluhan juta, titik data per hari: lebih dari yang dapat dianalisis tim manusia mana pun.</p>
      <p>Tim deteksi ancaman membangun algoritma AI yang menganalisis data dalam jumlah besar dan mengklasifikasikan pola sebagai berbahaya atau normal. Model ini bersifat <b>probabilistik</b>: melaporkan persentase, yaitu kemungkinan sesuatu itu berbahaya.</p>
      <p>Setiap organisasi menetapkan <b>ambang (threshold)</b>-nya sendiri untuk kemungkinan yang memicu peringatan. Pada figur (hipotetis: ${M.AI.benign.length + M.AI.bad.length} kejadian, ${M.AI.bad.length} di antaranya serangan), ambang digeser dari ${M.AI.lo}% ke ${M.AI.hi}%:</p>
      ${tbl(['threshold', 'alerts', "peringatan palsu", "serangan terlewat"], ai.map(([th, k]) => [`${th}%`, k.alerts, k.falseAlerts, k.missed]))}
      <p>Jika diatur <b>terlalu tinggi</b>, serangan sungguhan tidak terdeteksi. Jika diatur <b>terlalu rendah</b>, tim keamanan kewalahan oleh peringatan palsu.</p>`,
    cam: { target: [ST.ai + 0.4, 1.9, 0], az: -2, el: 8, dist: 46 }, lit: 'threshold', look: {}, scene: 'ai',
    fig: "Skor terhadap ambang yang digeser",
  },
  {
    kicker: '3.5', title: "Signature, anomali, atau hibrida", sub: "memilih metode deteksi dan menimbang dampaknya",
    body: `
      <p class="lede">Deteksi <b>berbasis signature</b> membandingkan data dengan basis data indicators of compromise (IoC) yang dikenal, disebut <b>signature</b>. Deteksi <b>berbasis anomali</b> membandingkan data dengan <b>baseline</b> yang direkam pada sistem yang tidak diretas dan memberi peringatan pada jenis atau volume data di luar rentang toleransi.</p>
      <p>Pada figur, pemeriksa signature menangkap serangan yang dikenal (${M.SIG.pks[1][0]} ada di basis datanya) tetapi melewatkan yang baru: belum punya signature. Grafik anomali (hipotetis, baseline ±${M.ANOM.tol * 100}%) menandai jam ${list(out.map(([i]) => i + 1))}, pada ${list(out.map(([, v]) => v))} terhadap baseline ${list(out.map(([i]) => M.ANOM.base[i]))}.</p>
      <p>Memilih metode, menurut kriteria CED:</p>
      ${tbl(['criterion', "mengarah ke"], [
        ["volume lalu lintas tinggi", "signature: lebih efisien, berjalan lebih cepat"],
        ["pola lalu lintas yang konsisten", "anomali: bergantung padanya"],
        ["data atau layanan sensitif atau kritis", "hibrida: kedua metode digabung"],
        ["serangan baru kemungkinan terjadi", "anomali (signature tidak dapat mendeteksi serangan baru), bila hibrida terlalu mahal"],
      ])}
      <p>Menimbang dampaknya: <b>kecepatan</b>, signature lebih cepat, sehingga respons lebih cepat. <b>Biaya</b>: anomali membutuhkan perangkat keras yang lebih mahal, dan hibrida paling mahal. <b>Positif palsu</b>: signature nyaris tidak punya; anomali dan hibrida lebih banyak, yang menyia-nyiakan waktu dan menyebabkan <b>alert fatigue</b>, yaitu penanggap menganggap peringatan palsu sebelum menyelidiki. <b>Negatif palsu</b>: sistem signature lebih mudah dilewati, dan serangan yang terlewat dapat berujung pada kerugian, bahaya, gangguan, atau kehancuran. Basis data signature harus selalu diperbarui dengan IoC terbaru.</p>`,
    cam: { target: [ST.sig - 0.5, 2.0, 0], az: -2, el: 14, dist: 66 }, lit: 'sigdb', look: {}, scene: 'sig',
    fig: "Serangan yang dikenal tertangkap, yang baru terlewat",
  },
  {
    kicker: '3.5', title: "Indikator di dalam log", sub: "apa yang ditinggalkan setiap serangan jaringan",
    body: `
      <p class="lede">IoC jaringan muncul dalam lalu lintas jaringan, sering di berkas packet capture: pada alamat IP sumber dan tujuan, port, dan protokol.</p>
      ${pre(M.LOG.map(([t, l], i) => `${String(i + 1).padStart(2)}  ${t}  ${l}`), { r: M.IOC.flatMap(([ls]) => ls) })}
      ${tbl(['lines', 'indicator'], M.IOC.map(([ls, what]) => [ls.map(i => i + 1).join(', '), esc(what)]))}
      <p>IoC jaringan dari CED: koneksi ke alamat IP berbahaya yang dikenal; <b>pemindaian jaringan tanpa izin</b> (baris ${M.IOC[0][0].map(i => i + 1).join(', ')}: port ${M.SCAN_PORTS.join(', ')} dari satu sumber dalam hitungan detik); lonjakan atau perlambatan lalu lintas yang tak lazim; dan <b>lalu lintas port-aplikasi yang tidak cocok</b>.</p>
      ${tbl(['attack', "cara mendeteksinya"], [
        ["evil twin", "pindai SSID secara berkala yang tampak mencurigakan atau mirip yang sah di sekitar; temukan dan nonaktifkan titik akses lewat triangulasi sinyal"],
        ['jamming', "tidak ada perangkat nirkabel di satu ruang fisik yang dapat terhubung; pindai derau elektromagnetik (EM) pada rentang nirkabel"],
        ["ARP poisoning", "pesan ARP yang tak lazim, terutama alamat MAC ganda; periksa tabel ARP gateway default"],
        ["MAC flooding", "lonjakan tak terduga frame Ethernet dengan alamat MAC berbeda; periksa tabel MAC switch"],
        ["DNS poisoning", "sulit dideteksi; penurunan lalu lintas situs web yang tiba-tiba dan tak terjelaskan berarti periksa rekaman DNS"],
        ['smurf', "peningkatan mendadak permintaan ICMP yang dikirim ke alamat broadcast"],
      ])}`,
    cam: { target: [ST.log - 0.6, 2.4, 0], az: -2, el: 6, dist: 56 }, lit: 'netlog', look: {}, scene: 'log',
    fig: "Log jaringan, indikator demi indikator",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  inet: { text: "Internet publik: pelanggan dan penyerang sama-sama ada (alamat hipotetis).", facts: () => [['customer', N.customer], ['adversary', N.attacker]] },
  fwA: { text: "Firewall A, di antara internet dan subnet tersaring: hanya HTTPS ke web server yang masuk.", facts: () => rules(M.FW_A).map((r, i) => [`rule ${i + 1}`, esc(r.replace(/^Rule \d+: /, ''))]) },
  dmz: { text: "Subnet tersaring (DMZ): di belakang firewall tetapi masih dapat dijangkau dari luar. Berisi web server yang menghadap publik, terpisah dari jaringan internal.", facts: () => [["server web", N.web], ['zone', "keamanan lebih rendah"]] },
  fwB: { text: "Firewall B, di depan LAN: lebih ketat. Tidak ada yang berawal dari luar LAN yang mencapai file server, bahkan dari subnet tersaring.", facts: () => rules(M.FW_B).map((r, i) => [`rule ${i + 1}`, esc(r.replace(/^Rule \d+: /, ''))]) },
  lan: { text: "LAN internal: komputer staf dan file server dengan rekaman sensitif.", facts: () => [['network', N.lan], ["file server", N.file]] },
  netpk: { text: "Setiap paket diperiksa oleh setiap firewall yang dilewatinya; aturan pertama yang cocok menentukan.", facts: s => { const k = M.NET_PK[M.netAt(at(s, 'net')).k]; return [['packet', esc(k.name)], ['result', `${k.verdict} di Firewall ${k.fw}, aturan ${k.rule + 1}`]]; } },
  gateway: { text: "Gateway default dan tabel ARP-nya: setiap alamat IP dipasangkan dengan alamat MAC.", facts: s => [["baris untuk laptop", M.arpMac(at(s, 'arp'))]] },
  arplan: { text: "LAN: sebuah switch menghubungkan gateway, laptop, dan perangkat penyerang.", facts: () => [['laptop', `${A.target.ip} · ${A.target.mac}`]] },
  arpattacker: { text: "Penyerang mengirim balasan ARP palsu yang menautkan IP laptop ke MAC-nya sendiri (MAC spoofing), lalu menyalin frame dan meneruskannya: serangan on-path.", facts: s => [['adversary', `${A.attacker.ip} · ${A.attacker.mac}`], ["salinan disimpan", M.arpCopied(at(s, 'arp'))]] },
  arpframes: { text: "Frame untuk laptop. Masing-masing menuju MAC apa pun yang disebut tabel gateway saat ia berangkat.", facts: s => [["tabel menyatakan", M.arpMac(at(s, 'arp'))]] },
  switch: { text: `Switch dan tabel alamat MAC-nya (${F.cap} baris pada figur ini). Dengan port security, sebuah port mempelajari paling banyak ${F.maxPerPort} alamat, lalu menutup.`, facts: s => { const t = M.macTable(at(s, 'flood'), false); return [["baris terpakai", `${t.rows.length} of ${F.cap}`], ["baris palsu", t.rows.filter(r => r.fake).length]]; } },
  floodpcs: { text: "Tiga perangkat sah, masing-masing di port-nya sendiri.", facts: () => F.legit.map(([nm, mac, p]) => [`${nm} · port ${p}`, mac]) },
  flooder: { text: `Penyerang di port ${F.port}: frame demi frame, masing-masing dari alamat MAC rekaan yang berbeda.`, facts: s => [["frame palsu terkirim", M.macTable(at(s, 'flood'), false).sent]] },
  floodframe: { text: "Frame PC 1 untuk PC 3: ke satu port jika switch tahu di mana PC 3, ke setiap port jika tidak.", facts: () => [["tanpa port security", 'broadcast'], ["dengan port security", "hanya PC 3"]] },
  browser: { text: "Laptop pengguna menanyakan alamat sebuah nama kepada server DNS, lalu mengunjungi apa pun yang dikembalikan.", facts: () => [['name', D.name]] },
  resolver: { text: "Server DNS menjawab dari rekaman yang tersimpan di cache-nya.", facts: s => [['record', M.dnsAt(at(s, 'dns')).poisoned ? D.fake : D.real]] },
  realsite: { text: "Situs asli. Setelah poisoning, lalu lintasnya turun: tanda untuk memeriksa rekaman DNS.", facts: () => [['address', D.real]] },
  fakesite: { text: "Situs tiruan: halaman login palsu yang menangkap kredensial yang diketik pengguna (credential harvesting).", facts: () => [['address', D.fake]] },
  dnsadv: { text: "Penyerang berpura-pura menjadi name server otoritatif dan menanam rekaman palsu.", facts: () => [['planted', `${D.name} → ${D.fake}`]] },
  smurfadv: { text: "Penyerang mengirim permintaan ICMP ke alamat broadcast, dengan alamat korban sebagai sumber.", facts: () => [['requests', Sm.sent], ['to', Sm.bcast]] },
  smurfgw: { text: "Gateway meneruskan setiap permintaan untuk alamat broadcast ke setiap perangkat di jaringan.", facts: () => [['devices', Sm.hosts]] },
  smurflan: { text: "Setiap perangkat menjawab permintaan itu, ke alamat asalnya: alamat korban.", facts: () => [['network', Sm.net]] },
  victim: { text: "Korban menerima balasan yang tidak pernah diminta, cukup banyak untuk memblokir pesan yang sah: denial of service.", facts: s => [['replies', `${M.smurfAt(at(s, 'smurf')).replies} of ${M.SMURF_REPLIES}`]] },
  building: { text: "Ruang fisik yang dimaksudkan untuk dijangkau jaringan nirkabel.", facts: () => [["dinding terdekat dari titik akses", `${M.WIFI_WALL} m`]] },
  wap: { text: "Titik akses nirkabel. Sudah dikonfigurasi: beacon frame mati, daya diturunkan, WPA3, MAC filtering, dan autentikasi.", facts: () => [["jangkauan sebelum", `${W.reach} m`], ["jangkauan sesudah", `${W.cut} m`]] },
  outsider: { text: "Penyerang di luar gedung, menangkap beacon frame: SSID dan protokol enkripsi.", facts: () => [['distance', `${M.WIFI_DOUT.toFixed(1)} m`], ["mendengar, sebelum", M.hearsOutside(false) ? 'yes' : 'no'], ["mendengar, sesudah", M.hearsOutside(true) ? 'yes' : 'no']] },
  rogue: { text: "Rogue access point yang dicolokkan ke port jaringan terbuka: akses nirkabel ke LAN yang melewati firewall.", facts: () => [['defense', "port security, MAC filtering"]] },
  riskhigh: { text: M.RISKS[0][1] + '.', facts: () => [['risk', 'high'], ['why', M.RISKS[0][4]]] },
  riskmod: { text: M.RISKS[1][1] + '.', facts: () => [['risk', 'moderate'], ['why', M.RISKS[1][4]]] },
  risklow: { text: M.RISKS[2][1] + '.', facts: () => [['risk', 'low'], ['why', M.RISKS[2][4]]] },
  remote: { text: "Laptop karyawan jarak jauh, pada jaringan yang tidak dikendalikan organisasi.", facts: () => [['authentication', "MFA atau pasangan kunci"]] },
  vinet: { text: "Internet publik antara laptop dan kantor.", facts: () => [["lalu lintas di luar terowongan", 'unprotected']] },
  tunnel: { text: "Terowongan VPN: lalu lintas laptop, terenkripsi, menuju gateway VPN kantor.", facts: () => [['gateway', M.VPN.office]] },
  office: { text: "Jaringan kantor, hanya dijangkau lewat gateway VPN.", facts: () => [['gateway', M.VPN.office]] },
  splitsite: { text: "Situs web publik. Dengan split tunneling, laptop menjangkaunya langsung, di luar terowongan.", facts: s => [["split tunneling", M.vpnAt(at(s, 'vpn')).split > 0.5 ? "aktif (dilarang)" : 'off']] },
  vpnpolicy: { text: "Kebijakan VPN: siapa yang boleh memakai VPN, bagaimana mereka mengautentikasi, dan tanpa split tunneling.", facts: () => [['kind', "kontrol manajerial"]] },
  flat: { text: "Jaringan datar: setiap perangkat dapat dijangkau dari setiap perangkat lain.", facts: s => [['infected', `${M.infectedAt(at(s, 'seg'), false)} of ${M.SEG.n}`]] },
  segmented: { text: "Perangkat yang sama dalam dua subnet, dengan firewall di antaranya: pembobolan tetap di satu subnet.", facts: s => [['infected', `${M.infectedAt(at(s, 'seg'), true)} of ${M.SEG.n}`], ['subnets', M.SUBNETS.join(', ')]] },
  fwpk: { text: "Paket yang sama dikirim ke ketiga firewall.", facts: s => { const p = M.FW_PKS[M.fwAt(at(s, 'fw')).k]; return [['packet', esc(p.name)], ["header diizinkan", p.header ? 'yes' : 'no'], ["dalam sebuah koneksi", p.state ? 'yes' : 'no'], ["konten bersih", p.clean ? 'yes' : 'no']]; } },
  stateless: { text: "Firewall stateless: menyaring berdasarkan header paket (alamat IP, port, protokol).", facts: () => [["melihat", M.FW_TYPES[0][1]]] },
  stateful: { text: "Firewall stateful (dynamic packet filtering): juga melacak status setiap koneksi.", facts: () => [["melihat", M.FW_TYPES[1][1]]] },
  ngfw: { text: "Next-generation firewall: penyaringan stateless dan stateful ditambah pencegahan intrusi, deep packet inspection, dan penyaringan menurut aplikasi.", facts: () => [["melihat", M.FW_TYPES[2][1]]] },
  acltable: { text: "ACL, diperiksa dari atas. Aturan pertama yang cocok dijalankan; aturan terakhir menolak semua yang lain.", facts: s => { const a = M.aclAt(at(s, 'acl')); return [['packet', M.pkText(M.ACL_PK[a.k])], ["kecocokan pertama", `aturan ${a.hit + 1}: ${M.ACL[a.hit].act}`]]; } },
  aclwall: { text: "Firewall di depan web server.", facts: () => [['rules', M.ACL.length]] },
  aclpk: { text: "Paket masuk, satu per satu.", facts: s => [['packet', M.pkText(M.ACL_PK[M.aclAt(at(s, 'acl')).k])]] },
  order1: { text: "Urutan CED: izinkan SSH, lalu tolak TCP masuk lainnya.", facts: () => M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[0], p)]) },
  order2: { text: "Dibalik: aturan tolak mencocoki setiap paket TCP lebih dulu, termasuk SSH.", facts: () => M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[1], p)]) },
  nids: { text: "NIDS menganalisis salinan lalu lintas dan membuat peringatan. Ia tidak menghentikan serangan.", facts: () => [['response', 'alert']] },
  nips: { text: "NIPS berada di jalur: ia dapat menutup port, memblokir alamat IP atau MAC, atau menolak protokol.", facts: () => [['response', 'block']] },
  siem: { text: "SIEM mengumpulkan dan menganalisis data dari banyak sumber untuk menemukan pola serangan; analis menyelidiki peringatannya.", facts: () => [['sources', M.LOG_SOURCES.join(', ')]] },
  aiplot: { text: "Kejadian yang diberi skor oleh model AI: kemungkinan masing-masing berbahaya (hipotetis).", facts: () => [["kejadian normal", M.AI.benign.length], ['attacks', M.AI.bad.length]] },
  threshold: { text: "Ambang peringatan: kejadian dengan skor sama dengan atau di atasnya memicu peringatan.", facts: s => { const th = M.aiThreshold(at(s, 'ai')), k = M.aiCounts(th); return [['threshold', `${Math.round(th)}%`], ["peringatan palsu", k.falseAlerts], ["serangan terlewat", k.missed]]; } },
  sigdb: { text: "Deteksi berbasis signature: cepat, nyaris tanpa positif palsu, tetapi buta terhadap serangan baru sampai signature-nya ditambahkan.", facts: () => [['signatures', M.SIG.db.join(', ')]] },
  anomaly: { text: `Deteksi berbasis anomali: lalu lintas terhadap baseline yang direkam pada sistem bersih, dengan toleransi ±${M.ANOM.tol * 100}%.`, facts: () => [["jam di luar", out.map(([i]) => i + 1).join(', ')]] },
  netlog: { text: "Log jaringan (hipotetis). Setiap kelompok baris merah adalah satu indikator.", facts: s => [['indicator', esc(M.IOC[M.logAt(at(s, 'log')).k][1])]] },
};

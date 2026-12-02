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
const rules = (rs, pre0 = "Peraturan") => rs.map((r, i) => `${pre0} ${i + 1}: ${M.ruleText(r)}`);
const N = M.NET, A = M.ARP, F = M.FLOOD, D = M.DNS, Sm = M.SMURF, W = M.WIFI;
const [PK0, PK1, PK2] = M.NET_PK;
const full = M.macTable(M.RUN.flood * 0.8, false), safe = M.macTable(M.RUN.flood * 0.8, true);
const ai = [M.AI.lo, 50, M.AI.hi].map(th => [th, M.aiCounts(th)]);
const out = M.ANOM.today.map((v, i) => [i, v]).filter(([i]) => M.ANOM_OUT[i]);

export const PAGES = [
  {
    kicker: "Bab 3", title: "Mengamankan rangkaian", sub: "serangan terhadap rangkaian, kawalan yang menghentikannya, dan cara mengesannya",
    body: `
      <p class="lede">Data yang bergerak antara peranti memberi penyerang peluang baharu. Pembela memutuskan bagaimana rangkaian <b>dibahagikan</b>, di mana <b>tembok api</b>nya berdiri, dan apa yang mereka <b>perhatikan</b>.</p>
      <p>Dalam rajah (organisasi hipotesis), pelayan web terletak dalam <b>subrangkaian terlindung</b> di antara dua tembok api. Tembok Api A membenarkan ${esc(PK0.name)} melaluinya (${M.pkText(PK0.p)}). Ia menafikan ${esc(PK1.name)}. Dan jika pelayan web itu terjejas, Tembok Api B masih menafikan ${esc(PK2.name)}.</p>
      <p>Bab ini ialah Unit 3 AP Keselamatan Siber, <b>Mengamankan Rangkaian</b> (kira-kira 26 waktu kelas): serangan rangkaian biasa dan risiko yang ditimbulkannya (3.1), kawalan pengurusan dan keselamatan wayarles (3.2), segmentasi (3.3), tembok api dan peraturannya (3.4), dan mengesan serangan rangkaian dengan alat automatik dan fail log (3.5).</p>
      <p>Peperiksaan ini dibahagikan mengikut kemahiran, bukan unit: Analisis Risiko, Kurangkan Risiko dan Kesan Serangan, 25–40% setiap satu. Ketiga-tiganya muncul di sini: menilai risiko daripada kelemahan rangkaian, mengkonfigurasi tembok api, dan mencari serangan dalam log.</p>`,
    cam: { target: [ST.net, 1.0, 0.4], az: -4, el: 34, dist: 60 }, lit: 'dmz', look: {}, scene: 'net',
    fig: "Subrangkaian terlindung di antara dua tembok api",
  },
  {
    kicker: '3.1', title: "Peracunan ARP", sub: "serangan on-path pada rangkaian setempat",
    body: `
      <p class="lede">Get laluan lalai menggunakan <b>protokol resolusi alamat (ARP)</b> untuk membina jadual yang memasangkan setiap alamat IP dengan alamat MAC. Bingkai pergi ke mana-mana MAC yang dinamakan jadual.</p>
      <p>Dalam serangan <b>peracunan ARP</b>, penyerang menghantar paket ARP yang dipalsukan kepada get laluan lalai. Ia memautkan alamat IP sasaran dengan alamat MAC penyerang, jadi peranti penyerang menerima trafik yang ditujukan kepada sasaran. Memalsukan alamat MAC dengan cara ini ialah <b>pemalsuan MAC</b> (MAC spoofing).</p>
      ${pre(["alamat IP       alamat MAC", `${A.gw.ip.padEnd(15)} ${A.gw.mac}`, `${A.target.ip.padEnd(15)} ${A.attacker.mac}`, `${A.attacker.ip.padEnd(15)} ${A.attacker.mac}`], { r: [2, 3] })}
      <p>Dalam rajah (hipotesis), ${A.forged} balasan palsu menyatakan “${A.target.ip} is-at ${A.attacker.mac}”. Baris get laluan untuk komputer riba kini memegang MAC penyerang, jadi bingkai untuk ${A.target.ip} membelok melalui penyerang, yang menyimpan salinan dan menghantarnya ke destinasi.</p>
      <p>Ini ialah <b>serangan on-path</b> (man-in-the-middle): penyerang berada dalam aliran data antara dua pihak, menangkap data kedua-dua belah, dan menyalin atau mengubahnya sebelum menghantarnya. Setiap pihak menyangka ia bercakap terus dengan pihak yang satu lagi.</p>
      <p>Tandanya ada dalam jadual: <b>dua alamat IP dipasangkan dengan MAC yang sama</b>.</p>`,
    cam: { target: [ST.arp, 1.4, 0], az: -4, el: 22, dist: 50 }, lit: 'arpattacker', look: {}, scene: 'arp',
    fig: "Balasan palsu menulis semula jadual ARP",
  },
  {
    kicker: '3.1', title: "banjir MAC", sub: "memaksa suis menyiarkan",
    body: `
      <p class="lede">Suis mempelajari alamat MAC mana yang berada pada port mana dan menghantar setiap bingkai keluar melalui satu port sahaja. Jadual alamat MAC-nya mempunyai saiz tetap.</p>
      <p>Dalam serangan <b>banjir MAC</b> (MAC flooding), penyerang menghantar banyak bingkai Ethernet kepada suis, masing-masing daripada alamat MAC berbeza. Dalam rajah (hipotesis) jadual memuatkan ${F.cap} alamat. Penyerang pada port ${F.port} menghantar ${F.fakes} bingkai daripada alamat rekaan, jadi entri sebenar ditolak keluar (${full.rows.filter(r => r.fake).length} daripada ${F.cap} baris adalah palsu).</p>
      <p>Suis tidak lagi tahu di mana PC 3 berada. Apabila PC 1 menghantar bingkai kepada PC 3, suis kembali menyiarkan: bingkai keluar melalui <b>setiap</b> port, dan penyerang mendapat salinan.</p>
      <p>Setelah bingkai disiarkan, penyerang boleh mengumpul kesemuanya, yang boleh mendedahkan maklumat sensitif. Itulah <b>mencuri dengar</b> (eavesdropping, atau <b>sniffing</b>): menangkap data dalam transit dan merekod serta menyalinnya.</p>
      <p>Penyerang yang menyambung secara fizikal ke port data terbuka boleh melakukan ini, melancarkan serangan DoS, atau memalsukan alamat MAC, kecuali <b>keselamatan port</b> didayakan pada suis (3.3).</p>`,
    cam: { target: [ST.flood, 1.8, 0], az: -6, el: 20, dist: 48 }, lit: 'flooder', look: { ps: 0 }, scene: 'flood',
    fig: "Jadual MAC dibanjiri alamat palsu",
  },
  {
    kicker: '3.1', title: "Peracunan DNS", sub: "rekod yang ditanam, halaman log masuk palsu",
    body: `
      <p class="lede">Pelayar meminta pelayan DNS untuk alamat IP bagi sesuatu nama. Apa sahaja rekod yang dipegang pelayan ialah ke mana pelayar pergi.</p>
      <p>Dalam serangan <b>peracunan DNS</b>, penyerang berpura-pura menjadi pelayan nama berwibawa (NS) dan menanam rekod DNS palsu pada pelayan DNS. Pelayar yang meminta nama itu dialihkan ke laman web berniat jahat yang dibina untuk mencuri bukti kelayakan.</p>
      ${pre([`sebelum:  ${D.name}  A  ${D.real}`, `selepas:  ${D.name}  A  ${D.fake}`], { r: [1] })}
      <p>Dalam rajah (hipotesis), lawatan pertama sampai ke tapak sebenar di ${D.real}. Kemudian penyerang menanam rekod yang menuju ${D.name} ke ${D.fake}. Carian seterusnya memulangkan alamat palsu, dan pengguna menaip nama pengguna dan kata laluan ke dalam halaman yang menyerupai.</p>
      <p>Itulah <b>penuaian bukti kelayakan</b> (credential harvesting): penyerang menyediakan tapak log masuk palsu yang kelihatan seperti yang sebenar, pengguna memasukkan bukti kelayakan sebenar, dan penyerang menangkap serta menggunakannya.</p>
      <p>Peracunan DNS sukar dikesan. Satu tandanya ada di sebelah tapak sebenar: <b>penurunan trafik</b> mendadak yang tidak dapat dijelaskan ke laman web organisasi bermakna rekod DNS-nya patut diperiksa.</p>`,
    cam: { target: [ST.dns - 0.5, 1.4, 0], az: -4, el: 24, dist: 56 }, lit: 'fakesite', look: {}, scene: 'dns',
    fig: "Rekod DNS yang ditanam",
  },
  {
    kicker: '3.1', title: "Serangan smurf dan penafian perkhidmatan", sub: "satu permintaan, balasan daripada setiap peranti",
    body: `
      <p class="lede">Serangan <b>penafian perkhidmatan (DoS)</b> menjadikan sistem atau sumber tidak tersedia kepada pengguna yang dibenarkan. <b>Serangan smurf</b> cuba melakukannya dengan permintaan Internet Control Message Protocol (ICMP).</p>
      <p>Penyerang menghantar permintaan ICMP yang membawa alamat <b>mangsa</b> sebagai sumber, ke <b>alamat siaran</b> rangkaian. Get laluan menyampaikan setiap permintaan kepada setiap peranti pada rangkaian, dan setiap peranti membalas kepada mangsa.</p>
      ${pre([`ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`, `ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`, `ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`], { r: [0, 1, 2] })}
      <p>Dalam rajah (hipotesis) rangkaian ${Sm.net} mempunyai ${Sm.hosts} peranti. Setiap ${Sm.sent} permintaan penyerang menjadi ${Sm.hosts} balasan, jadi mangsa menerima ${Sm.sent} × ${Sm.hosts} = ${M.SMURF_REPLIES}. Pada rangkaian sebenar dengan beratus peranti, banjir itu boleh menyekat mesej yang sah.</p>
      <p>Apabila beberapa peranti menyerang sasaran yang sama serentak, ia ialah serangan <b>penafian perkhidmatan teragih (DDoS)</b>.</p>`,
    cam: { target: [ST.smurf + 0.6, 1.0, 0], az: -4, el: 30, dist: 60 }, lit: 'smurfadv', look: {}, scene: 'smurf',
    fig: "Serangan smurf berkembang",
  },
  {
    kicker: '3.1', title: "Bagaimana penyerang masuk", sub: "tembok api, port, isyarat dan pergerakan sisi",
    body: `
      <p class="lede">Setiap kelemahan rangkaian membolehkan penyerang mencuri, mengganggu atau memusnahkan komunikasi rangkaian.</p>
      <p><b>Tembok api yang tiada atau salah konfigurasi</b>: penyerang boleh menghantar trafik berniat jahat masuk untuk membanjiri rangkaian (DoS), memetakan struktur dalamannya, atau memalsukan peranti yang sah.</p>
      <p><b>Pergerakan sisi</b> (lateral movement): penyerang yang telah menjejaskan satu peranti sering menggunakan akses itu untuk menjejaskan peranti lain pada rangkaian kawasan setempat (LAN).</p>
      <p><b>Port data terbuka</b>: menyambung ke port suis memberi akses kepada LAN kecuali keselamatan port didayakan. Penyerang juga boleh menyambung titik akses wayarles ke port terbuka, mencipta <b>titik akses penyangak</b> (rogue access point): akses wayarles terus ke LAN, mungkin dari luar bangunan, memintas setiap tembok api.</p>
      <p><b>Isyarat yang keluar dari bangunan</b>: dalam rajah (hipotesis) titik akses menjangkau kira-kira ${W.reach} m, dan orang luar sejauh ${M.WIFI_DOUT.toFixed(1)} m mendengar bingkai beaconnya (SSID ${c(W.ssid)}, ${W.enc}). Dari situ penyerang boleh mempelajari tentang rangkaian dan mencuba mencuri dengar dan serangan kriptografi, termasuk cuba memecahkan penyulitan wayarles.</p>
      <p><b>Rangkaian yang tidak mengesahkan peranti dan pengguna</b> memudahkan penyerang menyertai dan menyerang dari dalam.</p>`,
    cam: { target: [ST.wifi + 1, 0.6, 0], az: -8, el: 48, dist: 52 }, lit: 'outsider', look: { secure: 0 }, scene: 'wifi',
    fig: "Isyarat bocor ke luar, dan titik akses penyangak",
  },
  {
    kicker: '3.1', title: "Risiko daripada kelemahan rangkaian", sub: "tinggi, sederhana, rendah",
    body: `
      <p class="lede">Kelemahan rangkaian boleh membolehkan penyerang memintas dan mengubah data dalam transit, melancarkan serangan DoS, atau bergerak sisi ke sistem yang lebih sensitif atau kritikal: risiko kepada kerahsiaan, integriti dan ketersediaan.</p>
      <p>Risiko menggabungkan betapa mungkin eksploitasi berlaku dengan betapa teruk kesannya. Mengeksploitasi kelemahan rangkaian selalunya memerlukan keupayaan dan pengetahuan teknikal yang maju, yang merendahkan kebarangkalian. Tiga contoh CED:</p>
      ${tbl(['risk', 'example', 'why'], M.RISKS.map(([lvl, ex, , , why]) => [lvl, ex, why]))}
      <p>Risiko <b>tinggi</b> membolehkan penyerang dengan mudah membawa kesan besar dengan menangkap trafik, memalsukan peranti yang sah, atau melancarkan serangan DoS. Risiko <b>sederhana</b> mungkin memberi penyerang maklumat tentang sistem atau peranti pada rangkaian. Risiko <b>rendah</b> sukar dieksploitasi dan berkemungkinan membawa kesan negatif yang minimum.</p>
      <p><b>Pengimbas kelemahan automatik</b> menyemak rangkaian, peranti dan aplikasi untuk kelemahan yang diketahui dan menghasilkan laporan, selalunya dengan keterukan setiap kelemahan dan cadangan pengurangan.</p>`,
    cam: { target: [ST.risk, 1.8, 0], az: -4, el: 16, dist: 44 }, lit: 'riskhigh', look: {}, scene: 'risk',
    fig: "Tiga kelemahan rangkaian, disusun mengikut kedudukan",
  },
  {
    kicker: '3.2', title: "Kawalan pengurusan", sub: "dasar penghala, suis, VPN dan wayarles",
    body: `
      <p class="lede">Dasar keselamatan menetapkan <b>piawaian konfigurasi minimum</b> bagi sejenis peralatan rangkaian. Ini ialah kawalan pengurusan.</p>
      ${tbl(['policy', "mungkin termasuk"], [
        ["Keselamatan penghala", "melarang akaun pengguna setempat (log masuk melalui pelayan pengesahan yang diluluskan); melumpuhkan perkhidmatan yang tidak perlu seperti Telnet; mewajibkan tembok api (mungkin peranti berasingan)"],
        ["Keselamatan suis", "melarang akaun pengguna setempat; mewajibkan keselamatan port; menggunakan penapisan MAC"],
        ['VPN', "peranan mana boleh menggunakan VPN untuk mencapai rangkaian dalaman; keperluan pengesahan (sistem kunci awam/persendirian atau MFA); tiada terowong terpisah"],
        ["Keselamatan wayarles", "mengesahkan melalui protokol pengesahan boleh lanjut (EAP) kepada pelayan yang diluluskan; menyulitkan semua trafik wayarles dengan AES pada panjang kunci minimum; melumpuhkan bingkai beacon"],
      ])}
      <p><b>Rangkaian persendirian maya (VPN)</b> membawa trafik pekerja jauh ke organisasi melalui terowong tersulit. Dengan <b>terowong terpisah</b> (split tunneling, atau dual tunneling), sebahagian trafik komputer riba pergi terus ke internet di luar terowong, seperti pada separuh kedua gelung rajah; dasar VPN melarangnya.</p>`,
    cam: { target: [ST.vpn, 1.6, 0], az: -4, el: 26, dist: 56 }, lit: 'tunnel', look: {}, scene: 'vpn',
    fig: "Terowong VPN dan terowong terpisah",
  },
  {
    kicker: '3.2', title: "Keselamatan wayarles", sub: "mengkonfigurasi titik akses",
    body: `
      <p class="lede">Bangunan yang sama seperti tadi, dengan titik akses dikonfigurasikan. Setiap tetapan di bawah ialah yang dinamakan CED.</p>
      <p><b>Lumpuhkan bingkai beacon.</b> Mematikan siaran beacon menyukarkan penyerang menemui rangkaian dan mengetahui sifat asasnya.</p>
      <p><b>Kawal arah dan kekuatan isyarat</b> supaya isyarat tidak melangkaui ruang yang sepatutnya dilindungi. Dalam rajah, jangkauan turun daripada ${W.reach} m kepada ${W.cut} m, di dalam dinding terdekat (${M.WIFI_WALL} m jauhnya), dan orang luar sejauh ${M.WIFI_DOUT.toFixed(1)} m tidak lagi mendengarnya.</p>
      <p><b>Dayakan penyulitan yang kukuh</b> supaya bingkai wayarles yang dipintas tidak boleh dibaca. WEP, WPS dan WPA asal mempunyai kelemahan yang diketahui dan tidak selamat; <b>WPA3</b> kini yang paling kukuh. Rajah beralih daripada ${W.enc} kepada ${W.strong}.</p>
      <p><b>Dayakan penapisan MAC</b> untuk menghalang peranti tanpa kebenaran daripada rangkaian, dan <b>wajibkan pengguna mengesahkan diri</b> apabila mereka menyertai.</p>`,
    cam: { target: [ST.wifi + 1, 0.6, 0], az: -8, el: 48, dist: 52 }, lit: 'wap', look: { secure: 1 }, scene: 'wifi',
    fig: "Isyarat dikekalkan di dalam",
  },
  {
    kicker: '3.3', title: "Segmentasi rangkaian", sub: "subrangkaian, VLAN dan subrangkaian terlindung",
    body: `
      <p class="lede"><b>Segmentasi rangkaian</b> membahagikan rangkaian kepada segmen atau subrangkaian (<b>subnet</b>) yang lebih kecil dan terasing.</p>
      <p>Dalam rajah, perisian hasad pada peranti 1 merebak satu peranti pada satu masa. Pada rangkaian rata ia sampai kepada kesemua ${M.SEG.n}. Dipecahkan kepada ${M.SUBNETS.join(' and ')}, ia hanya sampai kepada ${M.exposed(true)} dalam subrangkaiannya sendiri. Membahagikan rangkaian mengasingkan trafik, jadi serangan pada satu subrangkaian tidak dapat sampai ke peranti pada yang lain, dan pelanggaran mendedahkan lebih sedikit peranti.</p>
      <p>Tiga teknik:</p>
      <p><b>Subnetting</b> mencipta subrangkaian berdasarkan pengalamatan IP.</p>
      <p><b>VLAN</b>: suis boleh mengasingkan secara logik peranti yang disambung secara fizikal pada suis pusat yang sama.</p>
      <p><b>Subrangkaian terlindung</b> (zon nyahtentera, DMZ), dibuat dengan zon dan peraturan tembok api, terletak di antara rangkaian awam seperti internet dan rangkaian dalaman. Ia biasanya zon keselamatan yang lebih rendah dan menyimpan sumber organisasi yang menghadap awam, seperti pelayan web dalam rajah pertama bab ini.</p>
      <p>Segmen boleh mendapat dasar dan kawalan berbeza: zon keselamatan lebih tinggi dan zon keselamatan lebih rendah.</p>`,
    cam: { target: [ST.seg + 1, 0.6, 0], az: -4, el: 46, dist: 66 }, lit: 'segmented', look: {}, scene: 'seg',
    fig: "Pelanggaran pada rangkaian rata dan rangkaian bersegmen",
  },
  {
    kicker: '3.3', title: "Keselamatan port", sub: "had alamat bagi setiap port suis",
    body: `
      <p class="lede">Keselamatan port pada suis menghalang banjir MAC dengan mengehadkan bilangan alamat yang boleh diberikan kepada mana-mana satu port suis.</p>
      <p>Suis yang sama dan ${F.fakes} bingkai palsu yang sama seperti dalam 3.1, kini dengan keselamatan port ditetapkan kepada ${F.maxPerPort} alamat bagi setiap port. Port ${F.port} mempelajari ${F.maxPerPort} lalu ditutup; yang selebihnya dibuang.</p>
      ${tbl(['', "baris digunakan", "baris palsu", "PC 3 masih dikenali?"], [
        ["tiada keselamatan port", `${full.rows.length} of ${F.cap}`, full.rows.filter(r => r.fake).length, full.rows.some(r => r.nm === 'PC 3') ? 'yes' : "tidak: bingkai dibanjiri"],
        [`keselamatan port (${F.maxPerPort} bagi setiap port)`, `${safe.rows.length} of ${F.cap}`, safe.rows.filter(r => r.fake).length, safe.rows.some(r => r.nm === 'PC 3') ? "ya: dihantar ke satu port" : 'no'],
      ])}
      <p>Jadual tidak pernah penuh, jadi bingkai PC 1 untuk PC 3 pergi ke port PC 3 sahaja. Dasar keselamatan suis (3.2) boleh mewajibkan keselamatan port pada setiap suis.</p>`,
    cam: { target: [ST.flood, 1.8, 0], az: -6, el: 20, dist: 48 }, lit: 'switch', look: { ps: 1 }, scene: 'flood',
    fig: "Keselamatan port menutup port yang membanjiri",
  },
  {
    kicker: '3.4', title: "Jenis tembok api", sub: "tanpa keadaan, berkeadaan, generasi seterusnya",
    body: `
      <p class="lede"><b>Tembok api</b> membenarkan atau menafikan trafik rangkaian masuk atau keluar daripada rangkaian. Ia ialah perisian, dihoskan pada peranti kendiri atau terbina dalam peranti lain seperti penghala.</p>
      <p>Tembok api <b>tanpa keadaan</b> (stateless) menapis berdasarkan apa yang ada dalam pengepala paket: alamat IP, port dan protokol.</p>
      <p>Tembok api <b>berkeadaan</b> (stateful, penapisan paket dinamik) juga menjejak <b>keadaan sambungan</b> yang melaluinya, jadi ia boleh menapis mengikut peraturan berkaitan sambungan: lebih kawalan ke atas apa yang masuk dan keluar.</p>
      <p><b>Tembok api generasi seterusnya (NGFW)</b> melakukan kedua-duanya dan menambah ciri maju: pencegahan pencerobohan, pemeriksaan paket mendalam, dan penapisan mengikut jenis aplikasi.</p>
      ${tbl(["paket (hipotesis)", ...M.FW_TYPES.map(t => t[0])], M.FW_PKS.map(p => [esc(p.name), ...M.FW_TYPES.map((_, i) => (M.fwPass(i, p) ? 'passes' : "<b>dijatuhkan</b>"))]))}
      <p>Setiap paket dalam rajah mempunyai pengepala yang dibenarkan peraturan. Hanya tembok api berkeadaan dan NGFW menyedari bahawa balasan palsu itu bukan milik mana-mana sambungan, dan hanya NGFW melihat ke dalam sesi yang dibenarkan.</p>`,
    cam: { target: [ST.fw + 0.4, 0.8, 0], az: -4, el: 34, dist: 52 }, lit: 'ngfw', look: {}, scene: 'fw',
    fig: "Tiga tembok api, tiga paket",
  },
  {
    kicker: '3.4', title: "Senarai kawalan akses", sub: "disemak mengikut susunan; padanan pertama menentukan",
    body: `
      <p class="lede">Pentadbir rangkaian menulis <b>senarai kawalan akses (ACL)</b>: peraturan yang digunakan tembok api untuk membenarkan atau menafikan trafik masuk dan keluar.</p>
      <p>Peraturan biasa menamakan <b>arah</b> (masuk atau keluar), <b>kriteria</b> (alamat IP, port logik, perkhidmatan atau aplikasi) dan <b>tindakan</b> (benarkan atau nafikan). Peraturan <b>disemak mengikut susunan</b>, dan peraturan pertama yang sepadan dilaksanakan.</p>
      ${pre(rules(M.ACL))}
      ${tbl(["paket masuk", "padanan pertama", 'result'], M.ACL_PK.map((p, i) => [M.pkText(p), `rule ${M.ACL_HIT[i] + 1}`, M.ACL[M.ACL_HIT[i]].act]))}
      <p>${M.ACL_PK[1].from} mahukan port 443, yang dibenarkan peraturan 2, tetapi peraturan 1 sepadan dahulu: seluruh blok ${M.ACL[0].from} dinafikan. Peraturan terakhir menafikan apa sahaja yang tidak dibenarkan oleh peraturan terdahulu.</p>`,
    cam: { target: [ST.acl, 2.0, 0], az: -4, el: 16, dist: 50 }, lit: 'acltable', look: {}, scene: 'acl',
    fig: "ACL dibaca dari atas",
  },
  {
    kicker: '3.4', title: "Susunan peraturan", sub: "peraturan yang sama, keputusan berbeza",
    body: `
      <p class="lede">Peraturan dikenakan mengikut susunan, jadi mengubah susunan set peraturan boleh mengubah trafik yang dibenarkan atau dinafikan.</p>
      <p>Contoh CED membenarkan SSH dan menafikan TCP masuk yang lain:</p>
      ${pre(rules(M.ORDER[0]))}
      <p>Apabila dibalikkan, peraturan nafi sepadan dahulu dan menyekat <b>semua</b> TCP masuk, termasuk SSH:</p>
      ${pre(rules(M.ORDER[1]))}
      ${tbl(['packet', "Susunan CED", 'reversed'], M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[0], p), M.decide(M.ORDER[1], p)]))}
      <p>Petua yang menyusul: letakkan pengecualian khusus di atas peraturan luas yang dikecualikannya, dan fikirkan keutamaan penapisan setiap kali peraturan ditambah.</p>`,
    cam: { target: [ST.order + 0.4, 2.2, 0], az: -4, el: 16, dist: 62 }, lit: 'order2', look: {}, scene: 'order',
    fig: "Dua peraturan, dua susunan",
  },
  {
    kicker: '3.4', title: "Meletak dan mengkonfigurasi tembok api", sub: "tembok api bagi setiap segmen dan setiap jalan masuk",
    body: `
      <p class="lede">Setiap segmen rangkaian patut mempunyai tembok api untuk mengawal data masuk dan keluar daripadanya, begitu juga setiap titik masuk dan keluar antara rangkaian dalaman dan internet awam.</p>
      <p>Segmen mungkin memerlukan keselamatan berbeza berdasarkan data dan perkhidmatan di dalamnya, jadi tahap keselamatan setiap tembok api ditetapkan secara berasingan. Keperluan menyatakan trafik mana, daripada sumber mana atau ke destinasi mana, yang dibenarkan atau dinafikan; peraturan kemudian menapis mengikut port atau alamat IP sumber atau destinasi, perkhidmatan, protokol atau aplikasi.</p>
      <p><b>Tembok Api A</b> (keperluan hipotesis: orang luar boleh mencapai pelayan web melalui HTTPS, tiada yang lain):</p>
      ${pre(rules(M.FW_A))}
      <p><b>Tembok Api B</b> (hanya peranti pada rangkaian dalaman ${N.lan} boleh mencapai pelayan fail ${N.file}):</p>
      ${pre(rules(M.FW_B))}
      ${tbl(['packet', "ditentukan oleh", 'result'], M.NET_PK.map(k => [esc(k.name), `Tembok Api ${k.fw}, peraturan ${k.rule + 1}`, k.verdict]))}
      <p>Contoh CED sendiri dibaca dengan cara yang sama: “Allow inbound TCP port 22 from ALL” membenarkan SSH masuk dari mana-mana; “Deny inbound TCP port 80 from 192.168.1.0/24” menyekat trafik web daripada 192.168.1.0 hingga 192.168.1.255.</p>`,
    cam: { target: [ST.net, 1.0, 0.4], az: -4, el: 46, dist: 62 }, lit: 'fwB', look: {}, scene: 'net',
    fig: "Dua tembok api, ditetapkan secara berasingan",
  },
  {
    kicker: '3.5', title: "Alat pengesanan automatik", sub: "NIDS, NIPS dan SIEM",
    body: `
      <p class="lede">Alat pengesanan automatik menganalisis data yang dikumpul daripada rangkaian dan peranti (suis dan penghala, pelayan, tembok api, komputer pengguna), selalunya dihimpun dalam <b>fail log</b>.</p>
      <p><b>Sistem pengesanan pencerobohan rangkaian (NIDS)</b> menganalisis data itu untuk menentukan sama ada aktiviti berniat jahat sedang berlaku pada rangkaian. Apabila mengesan serangan, ia <b>menjana amaran</b>. Dalam rajah, NIDS memerhati salinan trafik: paket berniat jahat menaikkan amaran tetapi masih sampai ke pelayan.</p>
      <p><b>Sistem pencegahan pencerobohan rangkaian (NIPS)</b> melakukan analisis yang sama dan juga boleh <b>mengurangkan atau menghentikan</b> serangan: menutup port, menyekat alamat IP atau MAC tertentu, atau menolak protokol tertentu. Dalam rajah ia terletak dalam laluan dan menghentikan paket.</p>
      <p>Sistem <b>pengurusan maklumat dan peristiwa keselamatan (SIEM)</b> mengumpul dan menganalisis data daripada banyak sumber (tembok api, NIDS/NIPS, log peranti, log aplikasi) untuk mencari corak yang mungkin menunjukkan serangan, dan menaikkan amaran. Penganalisis keselamatan menyiasat setiap amaran untuk menentukan sama ada ia ancaman sebenar, kemudian mengikuti prosedur operasi piawai untuk menyelesaikan atau menaikkannya.</p>`,
    cam: { target: [ST.ids + 0.8, 0.8, 0], az: -4, el: 34, dist: 62 }, lit: 'nips', look: {}, scene: 'ids',
    fig: "NIDS memberi amaran, NIPS menyekat",
  },
  {
    kicker: '3.5', title: "AI dalam pengesanan ancaman", sub: "kebarangkalian, dan ambang",
    body: `
      <p class="lede">Komputer merekod setiap tindakan pengguna, dan tembok api, IDS, IPS serta penderia lain merekod semua trafik yang melaluinya. Organisasi bersaiz sederhana merekod berjuta, malah berpuluh juta, titik data sehari: lebih daripada yang mampu dianalisis oleh mana-mana pasukan manusia.</p>
      <p>Pasukan pengesanan ancaman membina algoritma AI yang menganalisis data dalam jumlah besar dan mengelaskan corak sebagai berniat jahat atau normal. Model ini bersifat <b>kebarangkalian</b>: ia melaporkan peratusan, iaitu kemungkinan sesuatu itu berniat jahat.</p>
      <p>Setiap organisasi menetapkan <b>ambang</b>nya sendiri bagi kebarangkalian yang mencetuskan amaran. Dalam rajah (hipotesis: ${M.AI.benign.length + M.AI.bad.length} peristiwa, ${M.AI.bad.length} daripadanya serangan) ambang menyapu daripada ${M.AI.lo}% kepada ${M.AI.hi}%:</p>
      ${tbl(['threshold', 'alerts', "amaran palsu", "serangan terlepas"], ai.map(([th, k]) => [`${th}%`, k.alerts, k.falseAlerts, k.missed]))}
      <p>Tetapkan <b>terlalu tinggi</b> dan serangan sebenar tidak dikesan. Tetapkan <b>terlalu rendah</b> dan pasukan keselamatan dibanjiri amaran palsu.</p>`,
    cam: { target: [ST.ai + 0.4, 1.9, 0], az: -2, el: 8, dist: 46 }, lit: 'threshold', look: {}, scene: 'ai',
    fig: "Skor berbanding ambang yang menyapu",
  },
  {
    kicker: '3.5', title: "Tandatangan, anomali atau hibrid", sub: "memilih kaedah pengesanan dan menimbang kesannya",
    body: `
      <p class="lede">Pengesanan <b>berasaskan tandatangan</b> membandingkan data dengan pangkalan data penunjuk kompromi (IoC) yang diketahui, dipanggil <b>tandatangan</b>. Pengesanan <b>berasaskan anomali</b> membandingkan data dengan <b>garis dasar</b> yang direkodkan pada sistem yang tidak terjejas dan memberi amaran tentang jenis atau jumlah data di luar julat toleransi.</p>
      <p>Dalam rajah, penyemak tandatangan menangkap serangan yang diketahui (${M.SIG.pks[1][0]} ada dalam pangkalan datanya) tetapi terlepas serangan baharu: ia belum mempunyai tandatangan. Carta anomali (hipotesis, garis dasar ±${M.ANOM.tol * 100}%) membenderakan jam ${list(out.map(([i]) => i + 1))}, pada ${list(out.map(([, v]) => v))} berbanding garis dasar ${list(out.map(([i]) => M.ANOM.base[i]))}.</p>
      <p>Memilih kaedah, mengikut kriteria CED:</p>
      ${tbl(['criterion', "menunjuk kepada"], [
        ["jumlah trafik tinggi", "tandatangan: lebih cekap, berjalan lebih pantas"],
        ["corak trafik yang konsisten", "anomali: ia bergantung padanya"],
        ["data atau perkhidmatan sensitif atau kritikal", "hibrid: kedua-dua kaedah digabungkan"],
        ["serangan baharu berkemungkinan", "anomali (tandatangan tidak dapat mengesan serangan baharu), apabila hibrid terlalu mahal"],
      ])}
      <p>Menimbang kesan: <b>kelajuan</b>, tandatangan lebih pantas, jadi tindak balas lebih pantas. <b>Kos</b>: anomali memerlukan perkakasan yang lebih mahal, dan hibrid paling mahal. <b>Positif palsu</b>: tandatangan hampir tiada; anomali dan hibrid lebih banyak, yang membazir masa dan membawa kepada <b>keletihan amaran</b> (alert fatigue), iaitu penindak mengandaikan amaran palsu sebelum menyiasat. <b>Negatif palsu</b>: sistem tandatangan lebih mudah dipintas, dan serangan yang terlepas boleh membawa kepada kehilangan, bahaya, gangguan atau kemusnahan. Pangkalan data tandatangan mesti sentiasa dikemas kini dengan IoC terkini.</p>`,
    cam: { target: [ST.sig - 0.5, 2.0, 0], az: -2, el: 14, dist: 66 }, lit: 'sigdb', look: {}, scene: 'sig',
    fig: "Serangan diketahui ditangkap, serangan baharu terlepas",
  },
  {
    kicker: '3.5', title: "Penunjuk dalam log", sub: "apa yang ditinggalkan setiap serangan rangkaian",
    body: `
      <p class="lede">IoC rangkaian muncul dalam trafik rangkaian, selalunya dalam fail tangkapan paket: dalam alamat IP sumber dan destinasi, port dan protokol.</p>
      ${pre(M.LOG.map(([t, l], i) => `${String(i + 1).padStart(2)}  ${t}  ${l}`), { r: M.IOC.flatMap(([ls]) => ls) })}
      ${tbl(['lines', 'indicator'], M.IOC.map(([ls, what]) => [ls.map(i => i + 1).join(', '), esc(what)]))}
      <p>IoC rangkaian CED: sambungan ke alamat IP berniat jahat yang diketahui; <b>imbasan rangkaian tanpa kebenaran</b> (baris ${M.IOC[0][0].map(i => i + 1).join(', ')}: port ${M.SCAN_PORTS.join(', ')} daripada satu sumber dalam beberapa saat); lonjakan atau kelembapan trafik yang luar biasa; dan <b>trafik port-aplikasi tidak sepadan</b>.</p>
      ${tbl(['attack', "bagaimana ia dikesan"], [
        ["kembar jahat", "imbas secara berkala SSID yang kelihatan mencurigakan atau serupa dengan yang sah setempat; cari dan lumpuhkan titik akses melalui segitiga isyarat"],
        ['jamming', "tiada peranti wayarles dalam satu ruang fizikal boleh menyambung; imbas hingar elektromagnet (EM) dalam julat wayarles"],
        ["Peracunan ARP", "mesej ARP luar biasa, terutamanya alamat MAC berganda; semak jadual ARP get laluan lalai"],
        ["banjir MAC", "lonjakan bingkai Ethernet yang tidak dijangka dengan alamat MAC berbeza; semak jadual MAC suis"],
        ["Peracunan DNS", "sukar dikesan; penurunan mendadak yang tidak dapat dijelaskan dalam trafik laman web bermakna periksa rekod DNS"],
        ['smurf', "peningkatan mendadak permintaan ICMP yang dihantar ke alamat siaran"],
      ])}`,
    cam: { target: [ST.log - 0.6, 2.4, 0], az: -2, el: 6, dist: 56 }, lit: 'netlog', look: {}, scene: 'log',
    fig: "Log rangkaian, penunjuk demi penunjuk",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  inet: { text: "Internet awam: pelanggan dan penyerang sama-sama (alamat hipotesis).", facts: () => [['customer', N.customer], ['adversary', N.attacker]] },
  fwA: { text: "Tembok Api A, di antara internet dan subrangkaian terlindung: hanya HTTPS ke pelayan web yang masuk.", facts: () => rules(M.FW_A).map((r, i) => [`rule ${i + 1}`, esc(r.replace(/^Rule \d+: /, ''))]) },
  dmz: { text: "Subrangkaian terlindung (DMZ): di belakang tembok api tetapi masih boleh dicapai dari luar. Ia menyimpan pelayan web yang menghadap awam, terpisah daripada rangkaian dalaman.", facts: () => [["pelayan web", N.web], ['zone', "keselamatan lebih rendah"]] },
  fwB: { text: "Tembok Api B, di hadapan LAN: lebih ketat. Tiada apa yang bermula di luar LAN sampai ke pelayan fail, walaupun dari subrangkaian terlindung.", facts: () => rules(M.FW_B).map((r, i) => [`rule ${i + 1}`, esc(r.replace(/^Rule \d+: /, ''))]) },
  lan: { text: "LAN dalaman: komputer kakitangan dan pelayan fail dengan rekod sensitif.", facts: () => [['network', N.lan], ["pelayan fail", N.file]] },
  netpk: { text: "Setiap paket disemak oleh setiap tembok api yang ditemuinya; peraturan pertama yang sepadan menentukan.", facts: s => { const k = M.NET_PK[M.netAt(at(s, 'net')).k]; return [['packet', esc(k.name)], ['result', `${k.verdict} di Tembok Api ${k.fw}, peraturan ${k.rule + 1}`]]; } },
  gateway: { text: "Get laluan lalai dan jadual ARP-nya: setiap alamat IP dipasangkan dengan alamat MAC.", facts: s => [["baris untuk komputer riba", M.arpMac(at(s, 'arp'))]] },
  arplan: { text: "LAN: suis menyambungkan get laluan, komputer riba dan peranti penyerang.", facts: () => [['laptop', `${A.target.ip} · ${A.target.mac}`]] },
  arpattacker: { text: "Penyerang menghantar balasan ARP palsu yang memautkan IP komputer riba kepada MAC-nya sendiri (pemalsuan MAC), kemudian menyalin bingkai dan menghantarnya: serangan on-path.", facts: s => [['adversary', `${A.attacker.ip} · ${A.attacker.mac}`], ["salinan disimpan", M.arpCopied(at(s, 'arp'))]] },
  arpframes: { text: "Bingkai untuk komputer riba. Setiap satu pergi ke MAC yang dinamakan jadual get laluan apabila ia berlepas.", facts: s => [["jadual menyatakan", M.arpMac(at(s, 'arp'))]] },
  switch: { text: `Suis dan jadual alamat MAC-nya (${F.cap} baris dalam rajah ini). Dengan keselamatan port, satu port mempelajari paling banyak ${F.maxPerPort} alamat, kemudian ditutup.`, facts: s => { const t = M.macTable(at(s, 'flood'), false); return [["baris digunakan", `${t.rows.length} of ${F.cap}`], ["baris palsu", t.rows.filter(r => r.fake).length]]; } },
  floodpcs: { text: "Tiga peranti yang sah, masing-masing pada port sendiri.", facts: () => F.legit.map(([nm, mac, p]) => [`${nm} · port ${p}`, mac]) },
  flooder: { text: `Penyerang pada port ${F.port}: bingkai demi bingkai, masing-masing daripada alamat MAC rekaan yang berbeza.`, facts: s => [["bingkai palsu dihantar", M.macTable(at(s, 'flood'), false).sent]] },
  floodframe: { text: "Bingkai PC 1 untuk PC 3: ke satu port jika suis tahu di mana PC 3 berada, keluar melalui setiap port jika tidak.", facts: () => [["tanpa keselamatan port", 'broadcast'], ["dengan keselamatan port", "PC 3 sahaja"]] },
  browser: { text: "Komputer riba pengguna meminta pelayan DNS untuk alamat nama itu, kemudian melawat apa sahaja yang dipulangkan.", facts: () => [['name', D.name]] },
  resolver: { text: "Pelayan DNS menjawab daripada rekod cachenya.", facts: s => [['record', M.dnsAt(at(s, 'dns')).poisoned ? D.fake : D.real]] },
  realsite: { text: "Tapak sebenar. Selepas peracunan trafiknya menurun: tanda untuk memeriksa rekod DNS.", facts: () => [['address', D.real]] },
  fakesite: { text: "Tapak yang menyerupai: halaman log masuk palsu yang menangkap bukti kelayakan yang ditaip pengguna (penuaian bukti kelayakan).", facts: () => [['address', D.fake]] },
  dnsadv: { text: "Penyerang berpura-pura menjadi pelayan nama berwibawa dan menanam rekod palsu.", facts: () => [['planted', `${D.name} → ${D.fake}`]] },
  smurfadv: { text: "Penyerang menghantar permintaan ICMP ke alamat siaran, dengan alamat mangsa sebagai sumber.", facts: () => [['requests', Sm.sent], ['to', Sm.bcast]] },
  smurfgw: { text: "Get laluan menyampaikan setiap permintaan untuk alamat siaran kepada setiap peranti pada rangkaian.", facts: () => [['devices', Sm.hosts]] },
  smurflan: { text: "Setiap peranti menjawab permintaan itu, kepada alamat asalnya: alamat mangsa.", facts: () => [['network', Sm.net]] },
  victim: { text: "Mangsa menerima balasan yang tidak pernah diminta, cukup untuk menyekat mesej yang sah: penafian perkhidmatan.", facts: s => [['replies', `${M.smurfAt(at(s, 'smurf')).replies} of ${M.SMURF_REPLIES}`]] },
  building: { text: "Ruang fizikal yang dimaksudkan untuk diliputi rangkaian wayarles.", facts: () => [["dinding terdekat dari titik akses", `${M.WIFI_WALL} m`]] },
  wap: { text: "Titik akses wayarles. Dikonfigurasikan: bingkai beacon mati, kuasa diturunkan, WPA3, penapisan MAC dan pengesahan.", facts: () => [["jangkauan sebelum", `${W.reach} m`], ["jangkauan selepas", `${W.cut} m`]] },
  outsider: { text: "Penyerang di luar bangunan, menangkap bingkai beacon: SSID dan protokol penyulitan.", facts: () => [['distance', `${M.WIFI_DOUT.toFixed(1)} m`], ["mendengarnya, sebelum", M.hearsOutside(false) ? 'yes' : 'no'], ["mendengarnya, selepas", M.hearsOutside(true) ? 'yes' : 'no']] },
  rogue: { text: "Titik akses penyangak yang disambung ke port rangkaian terbuka: akses wayarles ke LAN yang memintas tembok api.", facts: () => [['defense', "keselamatan port, penapisan MAC"]] },
  riskhigh: { text: M.RISKS[0][1] + '.', facts: () => [['risk', 'high'], ['why', M.RISKS[0][4]]] },
  riskmod: { text: M.RISKS[1][1] + '.', facts: () => [['risk', 'moderate'], ['why', M.RISKS[1][4]]] },
  risklow: { text: M.RISKS[2][1] + '.', facts: () => [['risk', 'low'], ['why', M.RISKS[2][4]]] },
  remote: { text: "Komputer riba pekerja jauh, pada rangkaian yang tidak dikawal organisasi.", facts: () => [['authentication', "MFA atau pasangan kunci"]] },
  vinet: { text: "Internet awam antara komputer riba dan pejabat.", facts: () => [["trafik di luar terowong", 'unprotected']] },
  tunnel: { text: "Terowong VPN: trafik komputer riba, tersulit, ke get laluan VPN pejabat.", facts: () => [['gateway', M.VPN.office]] },
  office: { text: "Rangkaian pejabat, hanya boleh dicapai melalui get laluan VPN.", facts: () => [['gateway', M.VPN.office]] },
  splitsite: { text: "Laman web awam. Dengan terowong terpisah, komputer riba mencapainya secara langsung, di luar terowong.", facts: s => [["terowong terpisah", M.vpnAt(at(s, 'vpn')).split > 0.5 ? "hidup (dilarang)" : 'off']] },
  vpnpolicy: { text: "Dasar VPN: siapa boleh menggunakan VPN, bagaimana mereka mengesahkan diri, dan tiada terowong terpisah.", facts: () => [['kind', "kawalan pengurusan"]] },
  flat: { text: "Rangkaian rata: setiap peranti boleh dicapai daripada setiap peranti lain.", facts: s => [['infected', `${M.infectedAt(at(s, 'seg'), false)} of ${M.SEG.n}`]] },
  segmented: { text: "Peranti yang sama dalam dua subrangkaian, tembok api di antaranya: pelanggaran kekal dalam satu.", facts: s => [['infected', `${M.infectedAt(at(s, 'seg'), true)} of ${M.SEG.n}`], ['subnets', M.SUBNETS.join(', ')]] },
  fwpk: { text: "Paket yang sama dihantar kepada ketiga-tiga tembok api.", facts: s => { const p = M.FW_PKS[M.fwAt(at(s, 'fw')).k]; return [['packet', esc(p.name)], ["pengepala dibenarkan", p.header ? 'yes' : 'no'], ["dalam sambungan", p.state ? 'yes' : 'no'], ["kandungan bersih", p.clean ? 'yes' : 'no']]; } },
  stateless: { text: "Tembok api tanpa keadaan: menapis berdasarkan pengepala paket (alamat IP, port, protokol).", facts: () => [["melihat", M.FW_TYPES[0][1]]] },
  stateful: { text: "Tembok api berkeadaan (penapisan paket dinamik): juga menjejak keadaan setiap sambungan.", facts: () => [["melihat", M.FW_TYPES[1][1]]] },
  ngfw: { text: "Tembok api generasi seterusnya: penapisan tanpa keadaan dan berkeadaan serta pencegahan pencerobohan, pemeriksaan paket mendalam dan penapisan mengikut aplikasi.", facts: () => [["melihat", M.FW_TYPES[2][1]]] },
  acltable: { text: "ACL, disemak dari atas. Peraturan pertama yang sepadan dilaksanakan; peraturan terakhir menafikan semua yang lain.", facts: s => { const a = M.aclAt(at(s, 'acl')); return [['packet', M.pkText(M.ACL_PK[a.k])], ["padanan pertama", `peraturan ${a.hit + 1}: ${M.ACL[a.hit].act}`]]; } },
  aclwall: { text: "Tembok api di hadapan pelayan web.", facts: () => [['rules', M.ACL.length]] },
  aclpk: { text: "Paket masuk, satu demi satu.", facts: s => [['packet', M.pkText(M.ACL_PK[M.aclAt(at(s, 'acl')).k])]] },
  order1: { text: "Susunan CED: benarkan SSH, kemudian nafikan TCP masuk yang lain.", facts: () => M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[0], p)]) },
  order2: { text: "Dibalikkan: peraturan nafi sepadan dengan setiap paket TCP dahulu, termasuk SSH.", facts: () => M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[1], p)]) },
  nids: { text: "NIDS menganalisis salinan trafik dan menjana amaran. Ia tidak menghentikan serangan.", facts: () => [['response', 'alert']] },
  nips: { text: "NIPS terletak dalam laluan: ia boleh menutup port, menyekat alamat IP atau MAC, atau menolak protokol.", facts: () => [['response', 'block']] },
  siem: { text: "SIEM mengumpul dan menganalisis data daripada banyak sumber untuk mencari corak serangan; penganalisis menyiasat amarannya.", facts: () => [['sources', M.LOG_SOURCES.join(', ')]] },
  aiplot: { text: "Peristiwa yang diberi skor oleh model AI: kebarangkalian setiap satu berniat jahat (hipotesis).", facts: () => [["peristiwa normal", M.AI.benign.length], ['attacks', M.AI.bad.length]] },
  threshold: { text: "Ambang amaran: peristiwa yang diberi skor pada atau melebihinya menaikkan amaran.", facts: s => { const th = M.aiThreshold(at(s, 'ai')), k = M.aiCounts(th); return [['threshold', `${Math.round(th)}%`], ["amaran palsu", k.falseAlerts], ["serangan terlepas", k.missed]]; } },
  sigdb: { text: "Pengesanan berasaskan tandatangan: pantas, hampir tiada positif palsu, tetapi buta terhadap serangan baharu sehingga tandatangannya ditambah.", facts: () => [['signatures', M.SIG.db.join(', ')]] },
  anomaly: { text: `Pengesanan berasaskan anomali: trafik berbanding garis dasar yang direkodkan pada sistem bersih, dengan toleransi ±${M.ANOM.tol * 100}%.`, facts: () => [["jam di luar", out.map(([i]) => i + 1).join(', ')]] },
  netlog: { text: "Log rangkaian (hipotesis). Setiap kumpulan baris merah ialah satu penunjuk.", facts: s => [['indicator', esc(M.IOC[M.logAt(at(s, 'log')).k][1])]] },
};

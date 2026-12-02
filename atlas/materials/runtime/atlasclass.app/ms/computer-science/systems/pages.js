// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const g2 = x => +x.toFixed(2);
const n = M.CHUNKS.length, B = M.BW, U = M.TU, R = M.RED, S = M.SP, D = M.DIST;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const arrived = M.ORDER.map(i => i + 1);
// the packet that overtakes another on the TCP/UDP page, and the one it overtakes
const passer = M.TU_ORDER.find((i, k) => M.TU_ORDER.slice(k + 1).some(j => j < i)), passed = Math.min(...M.TU_ORDER.slice(M.TU_ORDER.indexOf(passer) + 1));
const linkName = k => k.split('-').sort((a, b) => a === 'A' ? -1 : b === 'A' ? 1 : a === 'B' ? 1 : b === 'B' ? -1 : a < b ? -1 : 1).join('–');
const [fa, fb] = M.FAIL.link.split('-');
const parTable = tbl(['processors', "masa selari", 'speedup'], S.ns.map(k => [k, `${M.spTime(k)} s`, g2(M.SP_ONE / M.spTime(k))]));
const pathsTable = tbl(['path', 'hops'], M.PATHS1.map(p => [M.pathText(p), p.length - 1]));

export const PAGES = [
  {
    kicker: "Bab 4", title: "Sistem dan rangkaian komputer", sub: "Internet, toleransi kegagalan dan keselarian",
    body: `
      <p class="lede">Mesej yang dihantar merentasi Internet tidak dihantar secara keseluruhan. Ia dipotong menjadi paket, dan setiap paket mencari jalannya sendiri.</p>
      <p>Dalam rajah, sebuah komputer menghantar “${M.MSG}” kepada sebuah pelayan dalam ${n} paket yang masing-masing mengandungi ${M.CHUNK} aksara, setiap satu bernombor. Penghala di antara mereka menghantar setiap paket melalui mana-mana laluan yang terbuka, jadi paket tersebar melalui laluan yang berbeza. Laluan yang lebih panjang mengambil masa lebih lama: paket tiba mengikut tertib ${arrived.join(', ')}.</p>
      <p>Penerima tidak memerlukan paket itu mengikut tertib. Setiap paket membawa nombornya, jadi penerima menyusun semula ketulan itu dan mendapat mesej itu semula.</p>
      <p>Bab ini ialah Idea Besar 4 AP Computer Science Principles, Sistem Komputer dan Rangkaian: 11–15% daripada peperiksaan aneka pilihan. Ia merangkumi cara peranti membentuk rangkaian dan cara Internet membawa data (4.1), cara rangkaian terus berfungsi apabila sebahagiannya gagal (4.2), dan cara banyak pemproses, atau banyak komputer, menyelesaikan masalah lebih pantas daripada satu (4.3).</p>`,
    cam: { target: [ST.packets + 0.4, 0, 0.6], az: -6, el: 34, dist: 40 }, lit: 'pk0', look: {}, scene: 'packets',
    fig: "Mesej dalam paket",
  },
  {
    kicker: '4.1', title: "Peranti, sistem dan rangkaian", sub: "apa yang bekerja bersama",
    body: `
      <p class="lede"><b>Peranti pengkomputeran</b> ialah artifak fizikal yang boleh menjalankan aturcara: komputer, tablet, pelayan, penghala, penderia pintar.</p>
      <p><b>Sistem pengkomputeran</b> ialah sekumpulan peranti pengkomputeran dan aturcara yang bekerja bersama untuk tujuan yang sama.</p>
      <p><b>Rangkaian komputer</b> ialah sekumpulan peranti pengkomputeran yang saling bersambung dan mampu menghantar atau menerima data. Rangkaian ialah <b>sejenis sistem pengkomputeran</b>: peranti dan aturcaranya bekerja bersama untuk menggerakkan data.</p>
      <p>Rajah itu membinanya. Mula-mula ${M.DEVICES.length} peranti berasingan, masing-masing mampu menjalankan aturcara; kemudian pautan di antara mereka, dan data bergerak di sepanjang pautan: sebuah rangkaian; kemudian keseluruhannya sebagai satu sistem yang mempunyai tujuan.</p>
      <p>Penghala juga dikira sebagai peranti pengkomputeran. Aturcaranya menentukan ke mana data yang diterimanya pergi seterusnya.</p>`,
    cam: { target: [ST.devices - 0.4, 0.6, -0.3], az: -6, el: 30, dist: 34 }, lit: 'devlinks', look: {}, scene: 'devices',
    fig: "Peranti, rangkaian, sistem",
  },
  {
    kicker: '4.1', title: "Laluan dan penghalaan", sub: "dari penghantar ke penerima",
    body: `
      <p class="lede"><b>Laluan</b> antara dua peranti pada rangkaian ialah urutan peranti yang bersambung secara langsung, bermula pada penghantar dan berakhir pada penerima.</p>
      <p>Setiap jiran dalam urutan itu mesti berkongsi pautan. Dalam rajah, A → C → E → B ialah laluan; A → E → B bukan, kerana A dan E tidak bersambung secara langsung.</p>
      <p>Rangkaian kecil ini mempunyai ${M.PATHS1.length} laluan dari A ke B yang tidak melawat mana-mana peranti dua kali. Rajah menghantar satu paket menyusuri setiap laluan secara bergilir:</p>
      ${pathsTable}
      <p><b>Penghalaan</b> ialah proses mencari laluan dari penghantar ke penerima. Di sini penghala boleh menggunakan mana-mana daripada ${M.PATHS1.length}; lebih banyak laluan memberi rangkaian lebih banyak pilihan, yang penting apabila sesuatu rosak (4.2).</p>`,
    cam: { target: [ST.routing, 0.4, 0.3], az: -6, el: 36, dist: 30 }, lit: 'path1', look: {}, scene: 'routing',
    fig: "Setiap laluan dari A ke B",
  },
  {
    kicker: '4.1', title: "Lebar jalur", sub: "berapa banyak data sesaat",
    body: `
      <p class="lede"><b>Lebar jalur</b> rangkaian komputer ialah jumlah data maksimum yang boleh dihantar dalam masa yang tetap. Ia biasanya diukur dalam <b>bit sesaat</b>.</p>
      <p>Jumlah yang lebih besar menggunakan awalan: satu megabit ialah sejuta bit, jadi pautan ${B.wide} megabit sesaat (${B.wide} Mbps) boleh membawa paling banyak ${B.wide} juta bit setiap saat.</p>
      <p>Rajah menghantar fail ${B.file} megabit yang sama (hipotesis) melalui dua pautan, setiap jubin satu megabit. Pautan ${B.wide} Mbps menghantarnya dalam ${B.file} ÷ ${B.wide} = ${M.BW_WIDE} s; pautan ${B.narrow} Mbps memerlukan ${B.file} ÷ ${B.narrow} = ${M.BW_NARROW} s.</p>
      <p>Lebar jalur adalah seperti lebar paip, bukan laju apa yang mengalir di dalamnya. Dalam rajah, setiap jubin mengambil masa ${B.travel} s yang sama untuk merentasi mana-mana pautan; pautan yang lebih lebar hanya membawa ${B.wide / B.narrow} kali lebih banyak sekali gus.</p>`,
    cam: { target: [ST.bw + 0.3, 0.2, 0.2], az: -4, el: 36, dist: 40 }, lit: 'pipes', look: {}, scene: 'bw',
    fig: "Lebar jalur: dua pautan, satu fail",
  },
  {
    kicker: '4.1', title: "Internet", sub: "rangkaian bagi rangkaian",
    body: `
      <p class="lede"><b>Internet</b> ialah rangkaian komputer yang terdiri daripada rangkaian yang saling bersambung dan menggunakan protokol komunikasi piawai yang terbuka (bukan proprietari).</p>
      <p><b>Protokol</b> ialah set peraturan yang dipersetujui yang menentukan kelakuan sesebuah sistem. Dua peranti yang mengikut protokol yang sama boleh bertukar data, siapa pun yang membuatnya.</p>
      <p>Dalam rajah, rangkaian rumah, rangkaian sekolah dan rangkaian perniagaan (hipotesis) masing-masing disambungkan, melalui penghala, kepada yang lain. Tiada satu pun daripadanya ialah Internet; bersama-sama, bersambung dan menggunakan protokol yang sama, mereka sebahagian daripadanya.</p>
      <p>Oleh sebab protokol Internet bersifat <b>terbuka</b>, sesiapa sahaja boleh membina peranti yang mengikutinya, yang membolehkan pengguna dengan mudah menyambungkan peranti tambahan ke Internet.</p>
      <p><b>Akses</b> ke Internet bergantung pada keupayaan menyambungkan peranti pengkomputeran kepada peranti yang bersambung ke Internet. Telefon dalam rajah mendapat akses dengan menyambung ke penghala rumah, yang sudah bersambung; kemudian ia boleh mencapai pelayan sekolah.</p>`,
    cam: { target: [ST.internet + 0.4, 0.2, 0.6], az: -4, el: 38, dist: 40 }, lit: 'inet', look: { grow: 0 }, scene: 'internet',
    fig: "Rangkaian yang disambungkan menjadi Internet",
  },
  {
    kicker: '4.1', title: "Penghalaan dinamik dan skala", sub: "tiada laluan ditetapkan lebih awal",
    body: `
      <p class="lede">Penghalaan di Internet biasanya <b>dinamik</b>: ia tidak ditetapkan lebih awal.</p>
      <p>Tiada sesiapa merancang keseluruhan laluan sesuatu paket sebelum ia bertolak. Setiap penghala yang dicapainya menghantarnya ke arah destinasi melalui pautan yang berfungsi sekarang; paket seterusnya mungkin pergi melalui jalan lain. Dalam rajah, laluan menyala di belakang paket semasa ia bergerak, lompatan demi lompatan: ${M.routeText2(M.ROUTE2N)}.</p>
      <p><b>Kebolehskalaan</b> sesebuah sistem ialah keupayaannya berubah dari segi saiz dan skala untuk memenuhi permintaan baharu. Internet direka supaya boleh diskalakan.</p>
      <p>Di sini sebuah rangkaian baharu yang lengkap menyertai: satu penghala baharu, dipautkan kepada dua penghala yang sedia ada, menyambungkannya, dan setiap peranti padanya boleh mencapai setiap peranti lain, tanpa perubahan pada selebihnya. Rangkaian itu membesar daripada ${M.DEVICES2(M.NET2_OLD)} peranti kepada ${M.DEVICES2(M.NET2)}, dan penghalaan hanya mencari laluan melalui bahagian baharu itu.</p>
      <p>Protokol terbuka (sesiapa sahaja boleh bersambung), penghalaan dinamik (tiada rancangan laluan pusat) dan banyak laluan lewahan (4.2) ialah perkara yang membolehkan Internet terus berkembang.</p>`,
    cam: { target: [ST.internet + 1.6, 0.2, 0.6], az: -4, el: 38, dist: 46 }, lit: 'inetpk', look: { grow: 1 }, scene: 'internet',
    fig: "Sebuah rangkaian baharu menyertai",
  },
  {
    kicker: '4.1', title: "Paket", sub: "ketulan data, dengan metadata",
    body: `
      <p class="lede">Maklumat dihantar melalui Internet sebagai <b>aliran data</b>. Aliran data mengandungi ketulan data, yang dikapsulkan dalam <b>paket</b>.</p>
      <p>Paket mengandungi ketulan data dan <b>metadata</b>: data tentang data, yang digunakan untuk menghalakan paket antara asal dan destinasinya di Internet, dan untuk menyusun semula data pada akhirnya.</p>
      <p>Dalam rajah, “${M.MSG}” dipotong menjadi ${n} ketulan. Setiap ketulan (merah) dibungkus dengan pengepala metadata (biru): ke mana paket itu pergi, dari mana ia datang, dan nombornya, “paket 3 daripada ${n}” bagi yang ketiga. Penghala membaca destinasi; penerima membaca nombor.</p>
      <p>Oleh sebab setiap paket bergerak sendiri, paket mungkin tiba di destinasi <b>mengikut tertib</b>, <b>tidak mengikut tertib</b>, atau <b>langsung tidak tiba</b>. Nombor itu membolehkan penerima membetulkan tertib dan menyedari apa yang hilang.</p>`,
    cam: { target: [ST.packet + 0.2, 0.6, 0.5], az: -4, el: 22, dist: 28 }, lit: 'header', look: {}, scene: 'packet',
    fig: "Ketulan menjadi paket",
  },
  {
    kicker: '4.1', title: "IP, TCP dan UDP", sub: "tiga protokol biasa",
    body: `
      <p class="lede">IP, TCP dan UDP ialah protokol biasa yang digunakan di Internet.</p>
      <p><b>IP</b> (Internet Protocol) menetapkan cara peranti di Internet dialamatkan dan cara paket sampai dari satu alamat ke alamat lain, penghala demi penghala. Ia tidak menjamin bahawa paket tiba, atau tiba mengikut tertib.</p>
      <p><b>TCP</b> (Transmission Control Protocol) berfungsi di atas IP untuk menjadikan penghantaran <b>boleh dipercayai</b>. Ia menomborkan paket, penerima mengakui apa yang diterimanya, dan sebarang paket yang hilang dihantar semula; data diserahkan secara lengkap dan mengikut tertib.</p>
      <p><b>UDP</b> (User Datagram Protocol) juga berfungsi di atas IP tetapi tidak menambah semakan sedemikian: paket dihantar dan diserahkan seperti yang tiba. Ia <b>lebih pantas</b>, tanpa jaminan: video langsung dan panggilan sering menggunakannya, kerana paket yang lewat tidak lebih baik daripada paket yang hilang.</p>
      <p>Dalam rajah, kedua-dua lorong kehilangan paket ${U.lost + 1}, dan paket ${passer + 1} memotong paket ${passed + 1}. UDP menyerahkan ${U.n - 1} daripada ${U.n} paket, mengikut tertib ${M.TU_ORDER.map(i => i + 1).join(', ')}, dan selesai pada ${g2(M.UDP_DONE)} s. TCP menunggu, penerima melaporkan apa yang dimilikinya, paket ${U.lost + 1} dihantar semula, dan kesemua ${U.n} diserahkan mengikut tertib pada ${g2(M.TCP_DONE)} s.</p>`,
    cam: { target: [ST.tcp + 0.6, 0.2, 0.6], az: -4, el: 34, dist: 42 }, lit: 'tcp', look: {}, scene: 'tcp',
    fig: "TCP dan UDP, satu paket hilang",
  },
  {
    kicker: '4.1', title: "Web dan Internet", sub: "bukan perkara yang sama",
    body: `
      <p class="lede"><b>World Wide Web</b> ialah sistem laman, aturcara dan fail yang dipautkan. <b>Internet</b> ialah rangkaian bagi rangkaian tempat ia berjalan.</p>
      <p><b>HTTP</b> (Hypertext Transfer Protocol) ialah protokol yang digunakan oleh World Wide Web. Mengklik pautan menghantar <b>permintaan HTTP</b> untuk laman yang dipautkan kepada pelayan yang menyimpannya; pelayan menghantar laman itu semula dalam <b>respons HTTP</b>.</p>
      <p>World Wide Web <b>menggunakan</b> Internet: permintaan dan respons bergerak sebagai paket, melalui penghala, seperti data lain. Dalam rajah, laman dan pautan di antara mereka terapung di atas rangkaian; permintaan dan respons turun ke dalamnya dan melaluinya.</p>
      <p>Jadi Web ialah satu perkara yang berjalan di atas Internet, bukan Internet itu sendiri. E-mel, panggilan video dan permainan dalam talian juga menggunakan Internet tanpa menjadi sebahagian daripada Web.</p>`,
    cam: { target: [ST.web + 0.2, 1.2, 0.2], az: -6, el: 22, dist: 34 }, lit: 'www', look: {}, scene: 'web',
    fig: "Web di atas Internet",
  },
  {
    kicker: '4.2', title: "Toleransi kegagalan", sub: "terus berfungsi walaupun berlaku kegagalan",
    body: `
      <p class="lede">Apabila sesebuah sistem boleh menyokong kegagalan dan masih terus berfungsi, ia dipanggil <b>toleran kegagalan</b>. Internet telah direkayasa supaya toleran kegagalan, dengan pengabstrakan untuk penghalaan dan penghantaran data.</p>
      <p>Toleransi kegagalan penting kerana unsur sistem yang kompleks gagal pada masa yang tidak dijangka, selalunya berkumpulan: kabel terputus, penghala kehilangan kuasa, ribut memusnahkan sesebuah kawasan. Toleransi kegagalan membolehkan pengguna terus menggunakan rangkaian.</p>
      <p>Jika sesuatu peranti atau sambungan di Internet gagal, <b>data seterusnya akan dihantar melalui laluan yang berbeza</b>, jika boleh. Dalam rajah, paket bergerak ${M.pathText(M.ROUTE4)}. Kemudian pautan ${fa}–${fb} gagal. Paket padanya hilang; paket yang belum sampai kepadanya dihantar melalui laluan lain dari penghala tempat ia berada, dan setiap paket selepas itu bergerak ${M.pathText(M.ROUTE4F)} (biru). Apabila pautan dibaiki, laluan pertama digunakan semula.</p>
      <p>Ini hanya mungkin kerana ada laluan lain. Rangkaian yang hanya ada satu laluan antara dua peranti tidak mempunyai toleransi kegagalan bagi pasangan itu.</p>`,
    cam: { target: [ST.fault + 0.5, 0.2, 0.3], az: -6, el: 36, dist: 36 }, lit: 'reroute', look: {}, scene: 'fault',
    fig: "Pautan gagal; data dilencongkan",
  },
  {
    kicker: '4.2', title: "Lewahan", sub: "laluan simpanan, dengan kos",
    body: `
      <p class="lede"><b>Lewahan</b> ialah penambahan komponen tambahan yang boleh digunakan untuk mengurangkan kegagalan sesebuah sistem jika komponen lain gagal.</p>
      <p>Satu cara mencapai lewahan rangkaian ialah dengan mempunyai <b>lebih daripada satu laluan</b> antara mana-mana dua peranti yang bersambung. Rajah menunjukkan enam peranti yang sama dua kali, dan menggagalkan setiap pautan secara bergilir.</p>
      <p>Di sebelah kiri, dengan ${R[0].links} pautan, terdapat ${R[0].paths} laluan dari A ke B. Setiap satu daripada ${R[0].critical.length} pautannya (${list(R[0].critical.map(linkName))}, merah) ialah <b>titik kegagalan tunggal</b>: jika mana-mana satu gagal, A dan B terputus. Kegagalan ${list(M.NETL.links.map(l => M.ekey(...l)).filter(k => !R[0].critical.includes(k)).map(linkName))} tidak menjejaskan A dan B.</p>
      <p>Di sebelah kanan, dengan ${R[1].links} pautan, terdapat ${R[1].paths} laluan, dan tiada satu kegagalan pun yang memutuskan A daripada B: sekurang-kurangnya ${R[1].cut} pautan mesti gagal. Untuk mencari titik lemah sesebuah rangkaian, buang satu pautan (atau peranti) pada satu masa dan tanya sama ada kedua-dua peranti masih boleh saling mencapai.</p>
      <p>Lewahan selalunya memerlukan <b>sumber tambahan</b> (di sini ${R[1].links - R[0].links} lagi pautan untuk dibina dan dijalankan) tetapi memberikan faedah toleransi kegagalan. Lewahan pilihan penghalaan antara dua titik meningkatkan kebolehpercayaan Internet dan membantunya berskala kepada lebih banyak peranti dan lebih ramai orang.</p>`,
    cam: { target: [ST.redund, 0.4, 0.2], az: -4, el: 38, dist: 42 }, lit: 'morelinks', look: {}, scene: 'redund',
    fig: "Pautan lebih sedikit, pautan lebih banyak",
  },
  {
    kicker: '4.3', title: "Pengkomputeran berjujukan dan selari", sub: "satu demi satu, atau serentak",
    body: `
      <p class="lede"><b>Pengkomputeran berjujukan</b> ialah model pengiraan yang operasinya dilakukan mengikut tertib, satu demi satu. <b>Pengkomputeran selari</b> memecahkan aturcara kepada beberapa operasi berjujukan yang lebih kecil, sebahagiannya dilakukan serentak.</p>
      <p>Kecekapan boleh dibandingkan melalui masa yang diambil oleh dua penyelesaian untuk melakukan tugas yang sama. Satu kerja hipotesis: tiga tugas bebas, A (${M.TASKS[0][1]} s), B (${M.TASKS[1][1]} s) dan C (${M.TASKS[2][1]} s), kemudian satu langkah yang menggabungkan hasilnya (${M.COMBINE} s), yang mesti menunggu ketiga-tiganya.</p>
      <p><b>Penyelesaian berjujukan mengambil masa sepanjang jumlah semua langkahnya</b>: ${M.TASKS.map(t => t[1]).join(' + ')} + ${M.COMBINE} = ${M.SEQ_TIME} s.</p>
      <p><b>Penyelesaian selari mengambil masa sepanjang tugas berjujukannya ditambah tugas selarinya yang paling lama</b>. Dengan tiga pemproses, A, B dan C berjalan serentak, kemudian penggabungan: ${Math.max(...M.TASKS.map(t => t[1]))} + ${M.COMBINE} = ${M.PAR3} s.</p>
      <p>Jadi pengkomputeran selari terdiri daripada <b>bahagian selari</b> (A, B, C) dan <b>bahagian berjujukan</b> (penggabungan). Dengan hanya dua pemproses, rancangan terbaik meletakkan A pada satu dan B kemudian C pada satu lagi: maks(${M.TASKS[0][1]}, ${M.TASKS[1][1]} + ${M.TASKS[2][1]}) + ${M.COMBINE} = ${M.PAR2} s.</p>`,
    cam: { target: [ST.par + 0.2, 1.4, 0], az: -4, el: 6, dist: 26 }, lit: 'parrows', look: {}, scene: 'par',
    fig: "Kerja yang sama, berjujukan dan selari",
  },
  {
    kicker: '4.3', title: "Pecutan", sub: "dan sebab ia mendatar",
    body: `
      <p class="lede"><b>Pecutan</b> penyelesaian selari ialah masa yang diambil untuk melengkapkan tugas secara berjujukan dibahagi dengan masa yang diambil secara selari.</p>
      <p>Bagi kerja halaman lepas: ${M.SEQ_TIME} ÷ ${M.PAR3} = ${g2(M.speedup(M.SEQ_TIME, M.PAR3))} dengan tiga pemproses, dan ${M.SEQ_TIME} ÷ ${M.PAR2} = ${g2(M.speedup(M.SEQ_TIME, M.PAR2))} dengan dua.</p>
      <p>Penyelesaian yang menggunakan pengkomputeran selari boleh berskala dengan lebih berkesan daripada yang berjujukan: lebih banyak pemproses, masa lebih singkat. Tetapi rajah menunjukkan hadnya. Satu kerja hipotesis mempunyai ${S.tasks} tugas sama rata yang masing-masing ${S.each} s di antara ${S.before} s persediaan dan ${S.after} s penggabungan yang tidak boleh dipecahkan:</p>
      ${parTable}
      <p>Apabila penggunaan pengkomputeran selari dalam sesuatu penyelesaian ditingkatkan, kecekapan penyelesaian itu masih <b>dihadkan oleh bahagian berjujukan</b>. Walaupun dengan pemproses tanpa had, kerja ini mengambil sekurang-kurangnya ${S.seq} s, jadi pecutannya kekal di bawah ${M.SP_ONE} ÷ ${S.seq} = ${M.SP_CAP}. Pada satu tahap, menambah bahagian selari tidak lagi meningkatkan kecekapan dengan ketara.</p>`,
    cam: { target: [ST.speed - 0.3, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'spcurve', look: {}, scene: 'speed',
    fig: "Pecutan mendatar",
  },
  {
    kicker: '4.3', title: "Pengkomputeran teragih", sub: "banyak komputer, satu masalah",
    body: `
      <p class="lede"><b>Pengkomputeran teragih</b> ialah model pengiraan yang menggunakan berbilang peranti untuk menjalankan aturcara.</p>
      <p>Jika pengkomputeran selari berkongsi kerja antara pemproses, pengkomputeran teragih berkongsinya antara seluruh komputer yang disambungkan melalui rangkaian, masing-masing dengan pemproses dan storannya sendiri.</p>
      <p>Itu membolehkan masalah diselesaikan yang <b>tidak dapat diselesaikan pada satu komputer</b>, sama ada kerana masa pemprosesan atau keperluan storan yang terlibat: data yang terlalu besar untuk dimuatkan pada satu mesin boleh dipecahkan merentasi banyak mesin.</p>
      <p>Ia juga membolehkan masalah yang jauh lebih besar diselesaikan dengan <b>lebih pantas</b> daripada yang mampu dilakukan oleh satu komputer. Dalam rajah (hipotesis), satu kerja yang mengambil masa ${D.hours} jam pada satu komputer dipecahkan kepada ${D.parts} bahagian. Setiap komputer mengerjakan bahagiannya selama ${D.each} jam, semuanya pada masa yang sama; menggabungkan hasil mengambil ${D.combine} jam lagi: ${D.total} jam, pecutan sebanyak ${g2(D.one / D.total)}.</p>
      <p>Peraturan yang sama seperti dalam pengkomputeran selari terpakai: masanya ialah langkah berjujukan (di sini, menggabungkan hasil) ditambah bahagian terlama yang dilakukan serentak.</p>`,
    cam: { target: [ST.dist - 0.2, 0.8, 0.8], az: -4, el: 32, dist: 36 }, lit: 'workers', look: {}, scene: 'dist',
    fig: "Satu kerja merentasi lapan komputer",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  net0: { text: "Sebuah rangkaian: penghantar, penerima dan penghala, yang disambungkan oleh pautan. Terdapat banyak laluan antara penghantar dan penerima.", facts: () => [['devices', Object.keys(M.NET0.at).length], ['links', M.NET0.links.length]] },
  pk0: { text: `Mesej “${M.MSG}”, dalam ${n} paket bernombor. Setiap satu mengambil laluannya sendiri; laluan yang lebih panjang tiba lebih lewat.`, facts: s => { const t = at(s, 'packets'); return [['sent', `${M.SENT.filter(x => x <= t).length} of ${n}`], ['arrived', `${M.ARRIVE.filter(x => x <= t).length} of ${n}`], ["tertib ketibaan", arrived.join(', ')]]; } },
  tray: { text: "Penerima memegang paket mengikut tertib ia tiba, kemudian menggunakan nombornya untuk menyusun semula ketulan itu.", facts: s => [['message', at(s, 'packets') > M.T_SORT + 1.2 ? `“${M.MSG}”` : "belum mengikut tertib"]] },
  devs: { text: "Peranti pengkomputeran: artifak fizikal yang boleh menjalankan aturcara. Contoh CED: komputer, tablet, pelayan, penghala dan penderia pintar.", facts: () => M.DEVICES.map(([, nm], i) => [`${i + 1}`, nm]) },
  devlinks: { text: "Rangkaian komputer: peranti pengkomputeran yang saling bersambung dan mampu menghantar atau menerima data.", facts: () => [['devices', M.DEVICES.length], ['links', M.DEV_LINKS.length]] },
  devsys: { text: "Sistem pengkomputeran: peranti dan aturcara yang bekerja bersama untuk tujuan yang sama. Rangkaian ialah sejenis sistem pengkomputeran.", facts: () => [["sebuah rangkaian ialah", "sebuah sistem pengkomputeran"]] },
  net1: { text: "Enam peranti dan tujuh pautan. Laluan hanya boleh melangkah antara peranti yang berkongsi pautan.", facts: () => [["laluan dari A ke B", M.PATHS1.length], ["lompatan paling sedikit", M.PATHS1[0].length - 1]] },
  path1: { text: "Laluan: urutan peranti yang bersambung secara langsung dari penghantar ke penerima. Penghalaan ialah mencari satu laluan.", facts: s => { const r = M.routingAt(at(s, 'routing')); return [['path', `${r.k + 1} of ${M.PATHS1.length}`], ['devices', M.pathText(r.p)], ['hops', r.p.length - 1]]; } },
  pipes: { text: "Dua pautan berlainan lebar jalur: data paling banyak yang boleh dibawa oleh setiap satu dalam sesaat.", facts: () => [["pautan lebar", `${B.wide} Mbps`], ["pautan sempit", `${B.narrow} Mbps`]] },
  bits: { text: `Fail ${B.file} megabit yang sama pada setiap pautan, satu jubin setiap megabit (hipotesis).`, facts: s => { const t = at(s, 'bw'); return [[`pada ${B.wide} Mbps`, `${M.received(B.wide, t)} daripada ${B.file} Mb`], [`pada ${B.narrow} Mbps`, `${M.received(B.narrow, t)} daripada ${B.file} Mb`]]; } },
  inet: { text: "Rangkaian setempat yang disambungkan melalui penghala menjadi satu rangkaian bagi rangkaian, semuanya menggunakan protokol terbuka yang sama.", facts: () => [["rangkaian bersambung", M.LOCAL.length - 1], ["telefon", "bersambung melalui penghala rumah"]] },
  inetpk: { text: "Satu paket merentasi dari satu rangkaian ke rangkaian lain. Tiada sesiapa menetapkan laluannya lebih awal: setiap penghala menghantarnya seterusnya.", facts: () => [["ke sekolah", M.routeText2(M.ROUTE2)], ["ke rangkaian baharu", M.routeText2(M.ROUTE2N)]] },
  stream: { text: `Aliran data: “${M.MSG}”, dipotong menjadi ketulan sebanyak ${M.CHUNK} aksara.`, facts: () => [['chunks', n]] },
  header: { text: "Metadata yang membungkus setiap ketulan: destinasi dan asal, untuk penghalaan, dan nombor paket, untuk penyusunan semula.", facts: s => { const p = M.packetAt(at(s, 'packet')); return [["paket dibuat", `${Math.min(p.k, n)} of ${n}`], ["pengepala mengandungi", "kepada, daripada, nombor"]]; } },
  lanes: { text: `Setiap lorong ialah penghantar, penghala dan penerima. Dalam perjalanan, paket ${U.lost + 1} hilang dan paket ${passer + 1} memotong paket ${passed + 1}.`, facts: () => [['packets', U.n], ['lost', `packet ${U.lost + 1}`]] },
  tcp: { text: "TCP: penerima melaporkan apa yang tiba, paket yang hilang dihantar semula, dan data diserahkan secara lengkap dan mengikut tertib.", facts: () => [['delivered', `kesemua ${U.n}, mengikut tertib`], ["selesai pada", `${g2(M.TCP_DONE)} s`]] },
  udp: { text: "UDP: paket diserahkan seperti yang tiba. Tiada apa-apa dihantar semula, jadi ia lebih pantas tetapi mungkin kehilangan data.", facts: () => [['delivered', `${U.n - 1} daripada ${U.n}: ${M.TU_ORDER.map(i => i + 1).join(', ')}`], ["selesai pada", `${g2(M.UDP_DONE)} s`]] },
  webnet: { text: "Internet: peranti dan penghala, bersambung. Segala yang dihantar oleh Web bergerak melaluinya sebagai paket.", facts: () => [["laluan permintaan", M.pathText(M.REQ)]] },
  www: { text: "World Wide Web: sistem laman, aturcara dan fail yang dipautkan, disimpan pada pelayan dan dicapai melalui Internet.", facts: () => [['pages', 2], ['links', 1]] },
  http: { text: "HTTP, protokol Web: permintaan pelayar untuk sesuatu laman dan respons pelayan dengan laman itu.", facts: s => { const w = M.webAt(at(s, 'web')); return [['now', w.page2 > 0.5 ? "laman 2 dipaparkan" : w.res > 0 ? "respons dalam perjalanan" : w.req > 0 ? "permintaan dalam perjalanan" : "laman 1 dipaparkan"]]; } },
  net4: { text: "Tujuh peranti dengan lebih daripada satu laluan dari A ke B: lewahan.", facts: () => [["laluan dari A ke B", M.paths(M.NET4, 'A', 'B').length], ['links', M.NET4.links.length]] },
  broken: { text: `Pautan ${fa}–${fb}: ia gagal semasa gelung, kemudian dibaiki.`, facts: s => [['state', M.failed(at(s, 'fault')) ? 'failed' : 'working']] },
  reroute: { text: "Merah: laluan yang digunakan. Biru: laluan yang diambil oleh data selepas pautan gagal. Paket yang berada pada pautan semasa ia gagal akan hilang.", facts: s => [["laluan sekarang", M.pathText(M.failed(at(s, 'fault')) ? M.ROUTE4F : M.ROUTE4)]] },
  fewlinks: { text: "Pautan lebih sedikit: lebih murah, tetapi satu laluan sahaja, dan beberapa pautan yang kegagalan satu daripadanya sahaja memutuskan A daripada B (merah).", facts: () => [['links', R[0].links], ["laluan A ke B", R[0].paths], ["titik kegagalan tunggal", list(R[0].critical.map(linkName))]] },
  morelinks: { text: "Pautan lebih banyak: kos lebih tinggi, laluan lebih banyak, dan tiada satu kegagalan pun yang memutuskan A dan B.", facts: () => [['links', R[1].links], ["laluan A ke B", R[1].paths], ["kegagalan paling sedikit untuk memutuskan A daripada B", R[1].cut]] },
  cutmark: { text: "Pautan yang gagal sekarang. Adakah masih ada laluan dari A ke B?", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['network', r.side ? "pautan lebih banyak" : "pautan lebih sedikit"], ["pautan gagal", linkName(r.link)], ["A ke B", M.connected(r.side ? M.NETR : M.NETL, 'A', 'B', [r.link]) ? "masih bersambung" : "terputus"]]; } },
  seqrow: { text: "Berjujukan: setiap langkah mengikut tertib pada satu pemproses. Masanya ialah jumlah langkah-langkah itu.", facts: () => [['time', `${M.SEQ_TIME} s`]] },
  parrows: { text: "Selari: A, B dan C serentak pada tiga pemproses, kemudian langkah penggabungan berjujukan. Masanya ialah tugas selari yang paling lama ditambah bahagian berjujukan.", facts: () => [['time', `${M.PAR3} s`], ['speedup', g2(M.speedup(M.SEQ_TIME, M.PAR3))]] },
  gantt: { text: `${S.tasks} tugas sebanyak ${S.each} s diagihkan merentasi pemproses, di antara langkah berjujukan.`, facts: s => { const k = M.spAt(at(s, 'speed')).n; return [['processors', k], ['time', `${M.spTime(k)} s`]]; } },
  spcurve: { text: `Pecutan bagi setiap bilangan pemproses. Ia meningkat, kemudian mendatar di bawah ${M.SP_CAP}: bahagian berjujukan ${S.seq} s tidak pernah mengecil.`, facts: s => { const k = M.spAt(at(s, 'speed')).n; return [['processors', k], ['speedup', g2(M.SP_ONE / M.spTime(k))], ['limit', M.SP_CAP]]; } },
  workers: { text: "Lapan komputer pada rangkaian, masing-masing menjalankan sebahagian aturcara pada sebahagian data pada masa yang sama.", facts: () => [['computers', D.parts], ["jam setiap satu", D.each]] },
  coord: { text: "Penyelaras memecahkan kerja itu, menghantar bahagian-bahagiannya, dan menggabungkan hasil: bahagian berjujukan.", facts: () => [['combining', `${D.combine} h`]] },
  job: { text: `Satu kerja yang terlalu perlahan untuk satu komputer: ${D.hours} jam (hipotesis). Dalam bahagian-bahagian merentasi lapan komputer, ia mengambil masa ${D.total} jam.`, facts: () => [["satu komputer", `${D.one} h`], ['distributed', `${D.total} h`], ['speedup', g2(D.one / D.total)]] },
};

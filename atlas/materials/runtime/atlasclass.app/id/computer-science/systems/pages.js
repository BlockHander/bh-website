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
const parTable = tbl(['processors', "waktu paralel", 'speedup'], S.ns.map(k => [k, `${M.spTime(k)} s`, g2(M.SP_ONE / M.spTime(k))]));
const pathsTable = tbl(['path', 'hops'], M.PATHS1.map(p => [M.pathText(p), p.length - 1]));

export const PAGES = [
  {
    kicker: "Bab 4", title: "Sistem komputer dan jaringan", sub: "Internet, toleransi kesalahan, dan paralelisme",
    body: `
      <p class="lede">Pesan yang dikirim melalui Internet tidak dikirim utuh. Pesan dipotong menjadi paket, dan setiap paket mencari jalannya sendiri.</p>
      <p>Pada gambar, sebuah komputer mengirim “${M.MSG}” ke server dalam ${n} paket berisi ${M.CHUNK} karakter, masing-masing bernomor. Router di antara keduanya meneruskan setiap paket lewat rute mana pun yang terbuka, sehingga paket tersebar di jalur yang berbeda. Jalur yang lebih panjang memakan waktu lebih lama: paket tiba dengan urutan ${arrived.join(', ')}.</p>
      <p>Penerima tidak memerlukan paket dalam urutan yang benar. Setiap paket membawa nomornya, sehingga penerima menyusun kembali potongan-potongan itu dan mendapatkan pesannya lagi.</p>
      <p>Bab ini adalah Gagasan Besar 4 dari AP Computer Science Principles, Sistem Komputer dan Jaringan: 11–15% dari ujian pilihan ganda. Bab ini membahas bagaimana perangkat membentuk jaringan dan bagaimana Internet membawa data (4.1), bagaimana jaringan tetap berfungsi saat sebagian bagiannya gagal (4.2), dan bagaimana banyak prosesor, atau banyak komputer, menyelesaikan masalah lebih cepat daripada satu (4.3).</p>`,
    cam: { target: [ST.packets + 0.4, 0, 0.6], az: -6, el: 34, dist: 40 }, lit: 'pk0', look: {}, scene: 'packets',
    fig: "Pesan dalam paket",
  },
  {
    kicker: '4.1', title: "Perangkat, sistem, dan jaringan", sub: "apa yang bekerja bersama",
    body: `
      <p class="lede"><b>Perangkat komputasi</b> adalah artefak fisik yang dapat menjalankan program: komputer, tablet, server, router, sensor pintar.</p>
      <p><b>Sistem komputasi</b> adalah sekelompok perangkat komputasi dan program yang bekerja bersama untuk tujuan yang sama.</p>
      <p><b>Jaringan komputer</b> adalah sekelompok perangkat komputasi yang saling terhubung dan mampu mengirim atau menerima data. Jaringan adalah <b>salah satu jenis sistem komputasi</b>: perangkat dan programnya bekerja bersama untuk memindahkan data.</p>
      <p>Gambar membangun satu jaringan. Pertama ${M.DEVICES.length} perangkat terpisah, masing-masing mampu menjalankan program; lalu tautan di antara mereka, dan data yang bergerak sepanjang tautan: sebuah jaringan; lalu keseluruhannya sebagai satu sistem dengan tujuan.</p>
      <p>Router juga termasuk perangkat komputasi. Programnya menentukan ke mana setiap data yang diterimanya diteruskan berikutnya.</p>`,
    cam: { target: [ST.devices - 0.4, 0.6, -0.3], az: -6, el: 30, dist: 34 }, lit: 'devlinks', look: {}, scene: 'devices',
    fig: "Perangkat, jaringan, sistem",
  },
  {
    kicker: '4.1', title: "Jalur dan perutean", sub: "dari pengirim ke penerima",
    body: `
      <p class="lede"><b>Jalur</b> antara dua perangkat dalam jaringan adalah urutan perangkat yang terhubung langsung, dimulai dari pengirim dan berakhir di penerima.</p>
      <p>Setiap perangkat bertetangga dalam urutan itu harus berbagi tautan. Pada gambar, A → C → E → B adalah jalur; A → E → B bukan, karena A dan E tidak terhubung langsung.</p>
      <p>Jaringan kecil ini punya ${M.PATHS1.length} jalur dari A ke B yang tidak melewati perangkat mana pun dua kali. Gambar mengirim satu paket melalui masing-masing secara bergantian:</p>
      ${pathsTable}
      <p><b>Perutean</b> (routing) adalah proses menemukan jalur dari pengirim ke penerima. Di sini router dapat memakai salah satu dari ${M.PATHS1.length} jalur; semakin banyak jalur, semakin banyak pilihan bagi jaringan, yang penting saat ada yang rusak (4.2).</p>`,
    cam: { target: [ST.routing, 0.4, 0.3], az: -6, el: 36, dist: 30 }, lit: 'path1', look: {}, scene: 'routing',
    fig: "Setiap jalur dari A ke B",
  },
  {
    kicker: '4.1', title: "Bandwidth", sub: "berapa banyak data per detik",
    body: `
      <p class="lede"><b>Bandwidth</b> (lebar pita) sebuah jaringan komputer adalah jumlah data maksimum yang dapat dikirim dalam waktu tertentu. Biasanya diukur dalam <b>bit per detik</b>.</p>
      <p>Jumlah yang lebih besar memakai awalan: satu megabit adalah satu juta bit, sehingga tautan dengan ${B.wide} megabit per detik (${B.wide} Mbps) dapat membawa paling banyak ${B.wide} juta bit setiap detik.</p>
      <p>Gambar mengirim berkas ${B.file} megabit yang sama (hipotetis) melalui dua tautan, setiap petak satu megabit. Tautan ${B.wide} Mbps mengirimnya dalam ${B.file} ÷ ${B.wide} = ${M.BW_WIDE} s; tautan ${B.narrow} Mbps membutuhkan ${B.file} ÷ ${B.narrow} = ${M.BW_NARROW} s.</p>
      <p>Bandwidth seperti lebar pipa, bukan kecepatan aliran di dalamnya. Pada gambar, setiap petak membutuhkan waktu yang sama, ${B.travel} s, untuk melintasi kedua tautan; tautan yang lebih lebar hanya membawa ${B.wide / B.narrow} kali lebih banyak sekaligus.</p>`,
    cam: { target: [ST.bw + 0.3, 0.2, 0.2], az: -4, el: 36, dist: 40 }, lit: 'pipes', look: {}, scene: 'bw',
    fig: "Bandwidth: dua tautan, satu berkas",
  },
  {
    kicker: '4.1', title: "Internet", sub: "jaringan dari jaringan-jaringan",
    body: `
      <p class="lede"><b>Internet</b> adalah jaringan komputer yang terdiri dari jaringan-jaringan yang saling terhubung dan memakai protokol komunikasi standar yang terbuka (non-proprietari).</p>
      <p><b>Protokol</b> adalah seperangkat aturan yang disepakati yang menetapkan perilaku suatu sistem. Dua perangkat yang mengikuti protokol yang sama dapat bertukar data, siapa pun pembuatnya.</p>
      <p>Pada gambar, jaringan rumah, jaringan sekolah, dan jaringan bisnis (hipotetis) masing-masing terhubung melalui router ke yang lain. Tidak satu pun dari mereka adalah Internet; bersama-sama, saling terhubung dan memakai protokol yang sama, mereka menjadi bagian darinya.</p>
      <p>Karena protokol Internet bersifat <b>terbuka</b>, siapa pun dapat membuat perangkat yang mengikutinya, sehingga pengguna dapat dengan mudah menghubungkan perangkat tambahan ke Internet.</p>
      <p><b>Akses</b> ke Internet bergantung pada kemampuan menghubungkan perangkat komputasi ke perangkat yang terhubung ke Internet. Ponsel pada gambar masuk dengan terhubung ke router rumah, yang sudah terhubung; setelah itu ia dapat menjangkau server sekolah.</p>`,
    cam: { target: [ST.internet + 0.4, 0.2, 0.6], az: -4, el: 38, dist: 40 }, lit: 'inet', look: { grow: 0 }, scene: 'internet',
    fig: "Jaringan yang digabungkan menjadi Internet",
  },
  {
    kicker: '4.1', title: "Perutean dinamis dan skala", sub: "tidak ada rute yang ditetapkan sebelumnya",
    body: `
      <p class="lede">Perutean di Internet biasanya <b>dinamis</b>: tidak ditentukan sebelumnya.</p>
      <p>Tidak ada yang merencanakan seluruh rute paket sebelum paket berangkat. Setiap router yang dilewatinya meneruskannya menuju tujuan lewat tautan yang berfungsi saat ini; paket berikutnya mungkin lewat jalan lain. Pada gambar, rute menyala di belakang paket saat bergerak, lompatan demi lompatan: ${M.routeText2(M.ROUTE2N)}.</p>
      <p><b>Skalabilitas</b> suatu sistem adalah kapasitasnya untuk berubah ukuran dan skala guna memenuhi kebutuhan baru. Internet dirancang agar skalabel.</p>
      <p>Di sini sebuah jaringan baru bergabung: satu router baru, yang ditautkan ke dua router yang sudah ada, menghubungkannya, dan setiap perangkat di dalamnya dapat menjangkau perangkat lain mana pun, tanpa mengubah bagian lainnya. Jaringan tumbuh dari ${M.DEVICES2(M.NET2_OLD)} perangkat menjadi ${M.DEVICES2(M.NET2)}, dan perutean cukup menemukan jalur melalui bagian yang baru.</p>
      <p>Protokol terbuka (siapa pun dapat terhubung), perutean dinamis (tidak ada rencana rute terpusat), dan banyak jalur redundan (4.2) membuat Internet terus berkembang.</p>`,
    cam: { target: [ST.internet + 1.6, 0.2, 0.6], az: -4, el: 38, dist: 46 }, lit: 'inetpk', look: { grow: 1 }, scene: 'internet',
    fig: "Sebuah jaringan baru bergabung",
  },
  {
    kicker: '4.1', title: "Paket", sub: "potongan data, dengan metadata",
    body: `
      <p class="lede">Informasi dilewatkan melalui Internet sebagai <b>aliran data</b>. Aliran data berisi potongan data, yang dienkapsulasi dalam <b>paket</b>.</p>
      <p>Paket berisi potongan data dan <b>metadata</b>: data tentang data, dipakai untuk merutekan paket antara asal dan tujuannya di Internet, serta untuk menyusun kembali data di akhir.</p>
      <p>Pada gambar, “${M.MSG}” dipotong menjadi ${n} potongan. Setiap potongan (merah) dibungkus dengan header berisi metadata (biru): ke mana paket menuju, dari mana asalnya, dan nomornya, “paket 3 dari ${n}” untuk yang ketiga. Router membaca tujuan; penerima membaca nomor.</p>
      <p>Karena setiap paket bergerak sendiri-sendiri, paket dapat tiba di tujuan <b>berurutan</b>, <b>tidak berurutan</b>, atau <b>tidak tiba sama sekali</b>. Nomor membantu penerima memperbaiki urutan dan menyadari apa yang hilang.</p>`,
    cam: { target: [ST.packet + 0.2, 0.6, 0.5], az: -4, el: 22, dist: 28 }, lit: 'header', look: {}, scene: 'packet',
    fig: "Potongan menjadi paket",
  },
  {
    kicker: '4.1', title: "IP, TCP, dan UDP", sub: "tiga protokol umum",
    body: `
      <p class="lede">IP, TCP, dan UDP adalah protokol umum yang dipakai di Internet.</p>
      <p><b>IP</b> (Internet Protocol) menetapkan bagaimana perangkat di Internet diberi alamat dan bagaimana paket berpindah dari satu alamat ke alamat lain, router demi router. IP tidak menjanjikan paket tiba, atau tiba berurutan.</p>
      <p><b>TCP</b> (Transmission Control Protocol) bekerja di atas IP untuk membuat pengiriman <b>andal</b>. TCP menomori paket, penerima mengakui apa yang diterimanya, dan paket yang hilang dikirim ulang; data diteruskan lengkap dan berurutan.</p>
      <p><b>UDP</b> (User Datagram Protocol) juga bekerja di atas IP tetapi tidak menambahkan pemeriksaan semacam itu: paket dikirim dan diteruskan begitu datang. UDP <b>lebih cepat</b>, tanpa jaminan: video langsung dan panggilan sering memakainya, karena paket yang terlambat tidak lebih baik daripada paket yang hilang.</p>
      <p>Pada gambar, kedua jalur kehilangan paket ${U.lost + 1}, dan paket ${passer + 1} mendahului paket ${passed + 1}. UDP meneruskan ${U.n - 1} dari ${U.n} paket, dengan urutan ${M.TU_ORDER.map(i => i + 1).join(', ')}, dan selesai pada ${g2(M.UDP_DONE)} s. TCP menunggu, penerima melaporkan apa yang dimilikinya, paket ${U.lost + 1} dikirim ulang, dan semua ${U.n} paket diantar berurutan pada ${g2(M.TCP_DONE)} s.</p>`,
    cam: { target: [ST.tcp + 0.6, 0.2, 0.6], az: -4, el: 34, dist: 42 }, lit: 'tcp', look: {}, scene: 'tcp',
    fig: "TCP dan UDP, satu paket hilang",
  },
  {
    kicker: '4.1', title: "Web dan Internet", sub: "bukan hal yang sama",
    body: `
      <p class="lede"><b>World Wide Web</b> adalah sistem halaman, program, dan berkas yang saling tertaut. <b>Internet</b> adalah jaringan dari jaringan-jaringan tempat Web berjalan.</p>
      <p><b>HTTP</b> (Hypertext Transfer Protocol) adalah protokol yang dipakai oleh World Wide Web. Mengklik tautan mengirim <b>permintaan HTTP</b> untuk halaman yang ditautkan ke server yang menyimpannya; server mengirim halaman itu kembali dalam <b>respons HTTP</b>.</p>
      <p>World Wide Web <b>memakai</b> Internet: permintaan dan respons bergerak sebagai paket, melalui router, seperti data lainnya. Pada gambar, halaman-halaman dan tautan di antaranya melayang di atas jaringan; permintaan dan respons turun ke dalamnya dan melewatinya.</p>
      <p>Jadi Web adalah salah satu hal yang berjalan di atas Internet, bukan Internet itu sendiri. Email, panggilan video, dan gim daring juga memakai Internet tanpa menjadi bagian dari Web.</p>`,
    cam: { target: [ST.web + 0.2, 1.2, 0.2], az: -6, el: 22, dist: 34 }, lit: 'www', look: {}, scene: 'web',
    fig: "Web di atas Internet",
  },
  {
    kicker: '4.2', title: "Toleransi kesalahan", sub: "tetap bekerja saat terjadi kegagalan",
    body: `
      <p class="lede">Ketika suatu sistem dapat menahan kegagalan dan tetap berfungsi, sistem itu disebut <b>toleran terhadap kesalahan</b>. Internet telah direkayasa agar toleran terhadap kesalahan, dengan abstraksi untuk perutean dan pengiriman data.</p>
      <p>Toleransi kesalahan penting karena elemen sistem yang kompleks gagal pada saat yang tidak terduga, sering kali berkelompok: kabel terputus, router kehilangan daya, badai melumpuhkan suatu wilayah. Toleransi kesalahan memungkinkan pengguna tetap memakai jaringan.</p>
      <p>Jika suatu perangkat atau koneksi di Internet gagal, <b>data berikutnya akan dikirim lewat rute yang berbeda</b>, jika memungkinkan. Pada gambar, paket bergerak ${M.pathText(M.ROUTE4)}. Lalu tautan ${fa}–${fb} gagal. Paket yang berada di tautan itu hilang; paket yang belum mencapainya diteruskan lewat rute lain dari router tempat mereka berada, dan setiap paket sesudahnya bergerak ${M.pathText(M.ROUTE4F)} (biru). Saat tautan diperbaiki, rute pertama dipakai lagi.</p>
      <p>Ini hanya mungkin karena ada rute lain. Jaringan dengan satu jalur saja antara dua perangkat tidak punya toleransi kesalahan untuk pasangan itu.</p>`,
    cam: { target: [ST.fault + 0.5, 0.2, 0.3], az: -6, el: 36, dist: 36 }, lit: 'reroute', look: {}, scene: 'fault',
    fig: "Sebuah tautan gagal; data dialihkan",
  },
  {
    kicker: '4.2', title: "Redundansi", sub: "jalur cadangan, dengan biaya",
    body: `
      <p class="lede"><b>Redundansi</b> adalah penyertaan komponen tambahan yang dapat dipakai untuk mengurangi dampak kegagalan sistem jika komponen lain gagal.</p>
      <p>Salah satu cara mencapai redundansi jaringan adalah dengan memiliki <b>lebih dari satu jalur</b> antara dua perangkat yang terhubung. Gambar menampilkan enam perangkat yang sama dua kali, dan menggagalkan setiap tautan satu per satu.</p>
      <p>Di kiri, dengan ${R[0].links} tautan, ada ${R[0].paths} jalur dari A ke B. Setiap dari ${R[0].critical.length} tautannya (${list(R[0].critical.map(linkName))}, merah) adalah <b>titik kegagalan tunggal</b>: jika salah satunya gagal, A dan B terputus. Kegagalan ${list(M.NETL.links.map(l => M.ekey(...l)).filter(k => !R[0].critical.includes(k)).map(linkName))} tidak berpengaruh pada A dan B.</p>
      <p>Di kanan, dengan ${R[1].links} tautan, ada ${R[1].paths} jalur, dan tidak ada satu kegagalan pun yang memutus A dari B: paling sedikit ${R[1].cut} tautan harus gagal. Untuk menemukan titik lemah jaringan, lepaskan satu tautan (atau perangkat) satu per satu dan tanyakan apakah kedua perangkat masih bisa saling menjangkau.</p>
      <p>Redundansi sering memerlukan <b>sumber daya tambahan</b> (di sini ${R[1].links - R[0].links} tautan lagi untuk dibangun dan dijalankan) tetapi memberi manfaat toleransi kesalahan. Redundansi pilihan perutean antara dua titik meningkatkan keandalan Internet dan membantunya berkembang ke lebih banyak perangkat dan orang.</p>`,
    cam: { target: [ST.redund, 0.4, 0.2], az: -4, el: 38, dist: 42 }, lit: 'morelinks', look: {}, scene: 'redund',
    fig: "Lebih sedikit tautan, lebih banyak tautan",
  },
  {
    kicker: '4.3', title: "Komputasi sekuensial dan paralel", sub: "satu per satu, atau sekaligus",
    body: `
      <p class="lede"><b>Komputasi sekuensial</b> adalah model komputasi tempat operasi dilakukan berurutan, satu per satu. <b>Komputasi paralel</b> memecah program menjadi beberapa operasi sekuensial yang lebih kecil, sebagian di antaranya dilakukan secara bersamaan.</p>
      <p>Efisiensi dapat dibandingkan dari waktu yang dibutuhkan dua solusi untuk melakukan tugas yang sama. Sebuah pekerjaan hipotetis: tiga tugas independen, A (${M.TASKS[0][1]} s), B (${M.TASKS[1][1]} s), dan C (${M.TASKS[2][1]} s), lalu satu langkah yang menggabungkan hasilnya (${M.COMBINE} s), yang harus menunggu ketiganya.</p>
      <p><b>Solusi sekuensial membutuhkan waktu sepanjang jumlah semua langkahnya</b>: ${M.TASKS.map(t => t[1]).join(' + ')} + ${M.COMBINE} = ${M.SEQ_TIME} s.</p>
      <p><b>Solusi paralel membutuhkan waktu sepanjang tugas sekuensialnya ditambah tugas paralel yang terlama</b>. Dengan tiga prosesor, A, B, dan C berjalan bersamaan, lalu penggabungan: ${Math.max(...M.TASKS.map(t => t[1]))} + ${M.COMBINE} = ${M.PAR3} s.</p>
      <p>Jadi komputasi paralel terdiri dari <b>bagian paralel</b> (A, B, C) dan <b>bagian sekuensial</b> (penggabungan). Dengan hanya dua prosesor, rencana terbaik menaruh A pada satu prosesor, dan B lalu C pada yang lain: max(${M.TASKS[0][1]}, ${M.TASKS[1][1]} + ${M.TASKS[2][1]}) + ${M.COMBINE} = ${M.PAR2} s.</p>`,
    cam: { target: [ST.par + 0.2, 1.4, 0], az: -4, el: 6, dist: 26 }, lit: 'parrows', look: {}, scene: 'par',
    fig: "Pekerjaan yang sama, sekuensial dan paralel",
  },
  {
    kicker: '4.3', title: "Percepatan", sub: "dan mengapa mendatar",
    body: `
      <p class="lede"><b>Percepatan</b> (speedup) solusi paralel adalah waktu yang dibutuhkan untuk menyelesaikan tugas secara sekuensial dibagi waktu yang dibutuhkan secara paralel.</p>
      <p>Untuk pekerjaan pada halaman sebelumnya: ${M.SEQ_TIME} ÷ ${M.PAR3} = ${g2(M.speedup(M.SEQ_TIME, M.PAR3))} dengan tiga prosesor, dan ${M.SEQ_TIME} ÷ ${M.PAR2} = ${g2(M.speedup(M.SEQ_TIME, M.PAR2))} dengan dua.</p>
      <p>Solusi yang memakai komputasi paralel dapat berskala lebih efektif daripada yang sekuensial: lebih banyak prosesor, lebih sedikit waktu. Tetapi gambar menunjukkan batasnya. Sebuah pekerjaan hipotetis punya ${S.tasks} tugas yang sama panjang, masing-masing ${S.each} s, di antara ${S.before} s persiapan dan ${S.after} s penggabungan yang tidak dapat dibagi:</p>
      ${parTable}
      <p>Saat penggunaan komputasi paralel dalam suatu solusi ditingkatkan, efisiensi solusi itu tetap <b>dibatasi oleh bagian sekuensialnya</b>. Bahkan dengan prosesor tak terbatas, pekerjaan ini membutuhkan paling sedikit ${S.seq} s, sehingga percepatannya tetap di bawah ${M.SP_ONE} ÷ ${S.seq} = ${M.SP_CAP}. Pada titik tertentu, menambah bagian paralel tidak lagi meningkatkan efisiensi secara berarti.</p>`,
    cam: { target: [ST.speed - 0.3, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'spcurve', look: {}, scene: 'speed',
    fig: "Percepatan mendatar",
  },
  {
    kicker: '4.3', title: "Komputasi terdistribusi", sub: "banyak komputer, satu masalah",
    body: `
      <p class="lede"><b>Komputasi terdistribusi</b> adalah model komputasi tempat beberapa perangkat dipakai untuk menjalankan satu program.</p>
      <p>Jika komputasi paralel membagi pekerjaan di antara prosesor, komputasi terdistribusi membaginya di antara komputer utuh yang dihubungkan jaringan, masing-masing dengan prosesor dan penyimpanannya sendiri.</p>
      <p>Hal itu memungkinkan penyelesaian masalah yang <b>tidak dapat diselesaikan di satu komputer</b>, karena waktu pemrosesan atau kebutuhan penyimpanannya: data yang terlalu besar untuk satu mesin dapat dibagi ke banyak mesin.</p>
      <p>Ini juga memungkinkan masalah yang jauh lebih besar diselesaikan <b>lebih cepat</b> daripada oleh satu komputer. Pada gambar (hipotetis), pekerjaan yang membutuhkan ${D.hours} jam di satu komputer dibagi menjadi ${D.parts} bagian. Setiap komputer mengerjakan bagiannya selama ${D.each} jam, semuanya pada saat yang sama; menggabungkan hasilnya membutuhkan ${D.combine} jam lagi: ${D.total} jam, dengan percepatan ${g2(D.one / D.total)}.</p>
      <p>Aturan yang sama seperti pada komputasi paralel berlaku: waktunya adalah langkah sekuensial (di sini, menggabungkan hasil) ditambah bagian terlama yang dikerjakan bersamaan.</p>`,
    cam: { target: [ST.dist - 0.2, 0.8, 0.8], az: -4, el: 32, dist: 36 }, lit: 'workers', look: {}, scene: 'dist',
    fig: "Satu pekerjaan di delapan komputer",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  net0: { text: "Sebuah jaringan: pengirim, penerima, dan router, dihubungkan oleh tautan. Ada banyak jalur antara pengirim dan penerima.", facts: () => [['devices', Object.keys(M.NET0.at).length], ['links', M.NET0.links.length]] },
  pk0: { text: `Pesan “${M.MSG}”, dalam ${n} paket bernomor. Masing-masing mengambil rutenya sendiri; rute yang lebih panjang tiba lebih lambat.`, facts: s => { const t = at(s, 'packets'); return [['sent', `${M.SENT.filter(x => x <= t).length} of ${n}`], ['arrived', `${M.ARRIVE.filter(x => x <= t).length} of ${n}`], ["urutan kedatangan", arrived.join(', ')]]; } },
  tray: { text: "Penerima menyimpan paket sesuai urutan kedatangan, lalu memakai nomornya untuk menyusun kembali potongan-potongan itu.", facts: s => [['message', at(s, 'packets') > M.T_SORT + 1.2 ? `“${M.MSG}”` : "belum berurutan"]] },
  devs: { text: "Perangkat komputasi: artefak fisik yang dapat menjalankan program. Contoh dalam CED: komputer, tablet, server, router, dan sensor pintar.", facts: () => M.DEVICES.map(([, nm], i) => [`${i + 1}`, nm]) },
  devlinks: { text: "Jaringan komputer: perangkat komputasi yang saling terhubung dan mampu mengirim atau menerima data.", facts: () => [['devices', M.DEVICES.length], ['links', M.DEV_LINKS.length]] },
  devsys: { text: "Sistem komputasi: perangkat dan program yang bekerja bersama untuk tujuan yang sama. Jaringan adalah salah satu jenis sistem komputasi.", facts: () => [["sebuah jaringan adalah", "sistem komputasi"]] },
  net1: { text: "Enam perangkat dan tujuh tautan. Sebuah jalur hanya boleh berpindah antarperangkat yang berbagi tautan.", facts: () => [["jalur dari A ke B", M.PATHS1.length], ["lompatan paling sedikit", M.PATHS1[0].length - 1]] },
  path1: { text: "Jalur: urutan perangkat yang terhubung langsung dari pengirim ke penerima. Perutean adalah menemukan salah satunya.", facts: s => { const r = M.routingAt(at(s, 'routing')); return [['path', `${r.k + 1} of ${M.PATHS1.length}`], ['devices', M.pathText(r.p)], ['hops', r.p.length - 1]]; } },
  pipes: { text: "Dua tautan dengan bandwidth berbeda: data terbanyak yang dapat dibawa masing-masing dalam satu detik.", facts: () => [["tautan lebar", `${B.wide} Mbps`], ["tautan sempit", `${B.narrow} Mbps`]] },
  bits: { text: `Berkas ${B.file} megabit yang sama pada setiap tautan, satu petak per megabit (hipotetis).`, facts: s => { const t = at(s, 'bw'); return [[`pada ${B.wide} Mbps`, `${M.received(B.wide, t)} dari ${B.file} Mb`], [`pada ${B.narrow} Mbps`, `${M.received(B.narrow, t)} dari ${B.file} Mb`]]; } },
  inet: { text: "Jaringan lokal yang digabungkan melalui router menjadi satu jaringan dari jaringan-jaringan, semuanya memakai protokol terbuka yang sama.", facts: () => [["jaringan yang digabungkan", M.LOCAL.length - 1], ["ponsel", "terhubung melalui router rumah"]] },
  inetpk: { text: "Sebuah paket menyeberang dari satu jaringan ke jaringan lain. Tidak ada yang menetapkan rutenya sebelumnya: setiap router meneruskannya.", facts: () => [["ke sekolah", M.routeText2(M.ROUTE2)], ["ke jaringan baru", M.routeText2(M.ROUTE2N)]] },
  stream: { text: `Aliran data: “${M.MSG}”, dipotong menjadi potongan berisi ${M.CHUNK} karakter.`, facts: () => [['chunks', n]] },
  header: { text: "Metadata yang membungkus setiap potongan: tujuan dan asal, untuk perutean, serta nomor paket, untuk penyusunan kembali.", facts: s => { const p = M.packetAt(at(s, 'packet')); return [["paket dibuat", `${Math.min(p.k, n)} of ${n}`], ["header berisi", "tujuan, asal, nomor"]]; } },
  lanes: { text: `Setiap jalur terdiri dari pengirim, router, dan penerima. Di tengah jalan paket ${U.lost + 1} hilang dan paket ${passer + 1} mendahului paket ${passed + 1}.`, facts: () => [['packets', U.n], ['lost', `packet ${U.lost + 1}`]] },
  tcp: { text: "TCP: penerima melaporkan apa yang tiba, paket yang hilang dikirim ulang, dan data diteruskan lengkap dan berurutan.", facts: () => [['delivered', `semua ${U.n}, berurutan`], ["selesai pada", `${g2(M.TCP_DONE)} s`]] },
  udp: { text: "UDP: paket diteruskan begitu datang. Tidak ada yang dikirim ulang, jadi lebih cepat tetapi dapat kehilangan data.", facts: () => [['delivered', `${U.n - 1} dari ${U.n}: ${M.TU_ORDER.map(i => i + 1).join(', ')}`], ["selesai pada", `${g2(M.UDP_DONE)} s`]] },
  webnet: { text: "Internet: perangkat dan router, saling terhubung. Semua yang dikirim Web berjalan melaluinya sebagai paket.", facts: () => [["rute permintaan", M.pathText(M.REQ)]] },
  www: { text: "World Wide Web: sistem halaman, program, dan berkas yang saling tertaut, disimpan di server dan dijangkau melalui Internet.", facts: () => [['pages', 2], ['links', 1]] },
  http: { text: "HTTP, protokol Web: permintaan browser untuk sebuah halaman dan respons server berisi halaman itu.", facts: s => { const w = M.webAt(at(s, 'web')); return [['now', w.page2 > 0.5 ? "halaman 2 ditampilkan" : w.res > 0 ? "respons dalam perjalanan" : w.req > 0 ? "permintaan dalam perjalanan" : "halaman 1 ditampilkan"]]; } },
  net4: { text: "Tujuh perangkat dengan lebih dari satu jalur dari A ke B: redundansi.", facts: () => [["jalur dari A ke B", M.paths(M.NET4, 'A', 'B').length], ['links', M.NET4.links.length]] },
  broken: { text: `Tautan ${fa}–${fb}: gagal selama perulangan, lalu diperbaiki.`, facts: s => [['state', M.failed(at(s, 'fault')) ? 'failed' : 'working']] },
  reroute: { text: "Merah: rute yang dipakai. Biru: rute yang ditempuh data setelah tautan gagal. Paket yang berada di tautan saat gagal akan hilang.", facts: s => [["rute saat ini", M.pathText(M.failed(at(s, 'fault')) ? M.ROUTE4F : M.ROUTE4)]] },
  fewlinks: { text: "Lebih sedikit tautan: lebih murah, tetapi hanya satu jalur, dan beberapa tautan yang kegagalannya saja sudah memutus A dari B (merah).", facts: () => [['links', R[0].links], ["jalur A ke B", R[0].paths], ["titik kegagalan tunggal", list(R[0].critical.map(linkName))]] },
  morelinks: { text: "Lebih banyak tautan: lebih mahal, lebih banyak jalur, dan tidak ada satu kegagalan pun yang memutus A dan B.", facts: () => [['links', R[1].links], ["jalur A ke B", R[1].paths], ["kegagalan paling sedikit untuk memutus A dari B", R[1].cut]] },
  cutmark: { text: "Tautan yang sedang gagal. Apakah masih ada jalur dari A ke B?", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['network', r.side ? "lebih banyak tautan" : "lebih sedikit tautan"], ["tautan gagal", linkName(r.link)], ["A ke B", M.connected(r.side ? M.NETR : M.NETL, 'A', 'B', [r.link]) ? "masih terhubung" : "terputus"]]; } },
  seqrow: { text: "Sekuensial: setiap langkah berurutan pada satu prosesor. Waktunya adalah jumlah semua langkah.", facts: () => [['time', `${M.SEQ_TIME} s`]] },
  parrows: { text: "Paralel: A, B, dan C sekaligus pada tiga prosesor, lalu langkah penggabungan yang sekuensial. Waktunya adalah tugas paralel terlama ditambah bagian sekuensial.", facts: () => [['time', `${M.PAR3} s`], ['speedup', g2(M.speedup(M.SEQ_TIME, M.PAR3))]] },
  gantt: { text: `${S.tasks} tugas masing-masing ${S.each} s dibagikan ke prosesor, di antara langkah-langkah sekuensial.`, facts: s => { const k = M.spAt(at(s, 'speed')).n; return [['processors', k], ['time', `${M.spTime(k)} s`]]; } },
  spcurve: { text: `Percepatan untuk setiap jumlah prosesor. Naik, lalu mendatar di bawah ${M.SP_CAP}: bagian sekuensial ${S.seq} s tidak pernah mengecil.`, facts: s => { const k = M.spAt(at(s, 'speed')).n; return [['processors', k], ['speedup', g2(M.SP_ONE / M.spTime(k))], ['limit', M.SP_CAP]]; } },
  workers: { text: "Delapan komputer dalam jaringan, masing-masing menjalankan sebagian program pada sebagian data pada saat yang sama.", facts: () => [['computers', D.parts], ["jam masing-masing", D.each]] },
  coord: { text: "Koordinator membagi pekerjaan, mengirim bagian-bagiannya, dan menggabungkan hasilnya: bagian sekuensial.", facts: () => [['combining', `${D.combine} h`]] },
  job: { text: `Pekerjaan yang terlalu lambat untuk satu komputer: ${D.hours} jam (hipotetis). Dibagi ke delapan komputer, dibutuhkan ${D.total} jam.`, facts: () => [["satu komputer", `${D.one} h`], ['distributed', `${D.total} h`], ['speedup', g2(D.one / D.total)]] },
};

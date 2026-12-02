// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const G1 = M.G1, D = M.DJ.dist, path = M.pathTo(M.DJ.prev, 'F');
const deg = v => M.ADJ1[v].length, degSum = G1.names.reduce((s, v) => s + deg(v), 0);
const w = (G, u, v) => G.E.find(([a, b]) => (a === u && b === v) || (!G.directed && a === v && b === u))[2];
const sptW = G1.names.filter(v => M.DJ.prev[v]).reduce((s, v) => s + w(G1, M.DJ.prev[v], v), 0);
const times = v => `${M.DF.start[v]}/${M.DF.finish[v]}`;
const skipped = M.MST.log.filter(l => !l.take);
const firstSkip = skipped[0];

export const PAGES = [
  {
    kicker: "Bab 6", title: "Algoritma graf", sub: "simpul, sisi, dan lintasan di antaranya",
    body: `
      <p class="lede">Sebuah <b>graf</b> adalah himpunan <b>simpul</b> yang dihubungkan oleh <b>sisi</b>. Kota dan jalan, halaman web dan tautan, orang dan pertemanan, tugas dan urutan pengerjaannya: apa pun yang terdiri atas benda-benda dan hubungan di antaranya adalah sebuah graf, dan segelintir algoritma yang sama menjawab pertanyaan tentang semuanya.</p>
      <p>Gambar ini adalah graf <b>berbobot</b>: setiap sisi memiliki panjang. <b>Algoritma Dijkstra</b> mencari rute terpendek dari ${M.SRC} ke setiap simpul. Sisi langsung ${M.SRC}–B berbiaya ${w(G1, 'A', 'B')}, tetapi ${M.SRC}–C–B berbiaya ${w(G1, 'A', 'C')} + ${w(G1, 'B', 'C')} = ${D.B}; rute terpendek ke F adalah ${path.join(' → ')}, panjang ${D.F}.</p>
      <p>Kita menulis <b>V</b> untuk banyaknya simpul dan <b>E</b> untuk banyaknya sisi (di sini V = ${G1.names.length}, E = ${G1.E.length}). Algoritma graf diukur dengan keduanya: yang terbaik berjalan dalam Θ(V + E), waktu yang diperlukan hanya untuk membaca graf.</p>
      <p>Bab ini menyimpan graf (6.1), menelusurinya secara melebar dan mendalam (6.2–6.3), mengurutkan tugas (6.4), mencari lintasan terpendek dengan dan tanpa bobot negatif (6.5–6.6), dan menghubungkan semuanya semurah mungkin (6.7).</p>`,
    cam: cam([ST.cover - 0.4, -0.2, 0], 25), lit: 'cvGraph', look: { p: 0 }, scene: 'cover',
    fig: "Lintasan terpendek dalam graf berbobot",
  },
  {
    kicker: '6.1', title: "Menyimpan graf", sub: "senarai ketetanggaan dan matriks ketetanggaan",
    body: `
      <p class="lede">Sebuah <b>senarai ketetanggaan</b> menyimpan, untuk setiap simpul, daftar tetangganya. Sebuah <b>matriks ketetanggaan</b> adalah tabel V × V yang selnya (u, v) berisi bobot sisi, atau kosong jika tidak ada sisi.</p>
      ${pre(["adj = {", ...G1.names.map(u => `    "${u}": [${M.ADJ1[u].map(([v, x]) => `("${v}", ${x})`).join(', ')}],`), '}'])}
      <p>Gambar menyalakan satu simpul pada satu waktu: senarainya, barisnya pada matriks, dan sisi-sisinya. Banyaknya tetangga adalah <b>derajat</b> simpul. Setiap sisi tak berarah muncul di dua senarai, sehingga derajat-derajat itu berjumlah 2E: di sini ${G1.names.map(deg).join(' + ')} = ${degSum} = 2 × ${G1.E.length}. Karena alasan yang sama, matriks graf tak berarah bersifat simetris.</p>
      <table class="data"><tr><th></th><th>senarai ketetanggaan</th><th>matriks ketetanggaan</th></tr>
        <tr><td>memori</td><td>Θ(V + E)</td><td>Θ(V²)</td></tr>
        <tr><td>adakah sisi u–v?</td><td>O(derajat u)</td><td>O(1)</td></tr>
        <tr><td>kunjungi tetangga u</td><td>O(derajat u)</td><td>Θ(V)</td></tr></table>
      <p>Kebanyakan graf di dunia nyata bersifat <b>jarang</b> (sparse): E jauh di bawah V². Peta jalan hanya punya beberapa ruas jalan per persimpangan; jejaring sosial dengan satu miliar orang punya beberapa ratus teman per orang. Senarai adalah pilihan bawaan; matriks hanya berguna untuk graf <b>padat</b>, atau ketika pemeriksaan sisi dalam waktu konstan itu penting.</p>`,
    cam: cam([ST.repr + 0.2, 0.0, 0], 44), lit: 'rpMat', look: { p: 1 }, scene: 'repr',
    fig: "Satu graf, disimpan dengan dua cara",
  },
  {
    kicker: '6.2', title: "Pencarian melebar", sub: "menjelajah per lingkaran, dengan antrean",
    body: `
      <p class="lede"><b>Pencarian melebar</b> (BFS) mengunjungi simpul awal, lalu semua tetangganya, lalu semua tetangga mereka, lingkaran demi lingkaran. Sebuah <b>antrean</b> (2.6) menjaga urutannya: simpul dikunjungi menurut urutan penemuannya.</p>
      ${pre(M.BFS)}
      <p>Gambar menjalankannya dari 0. Setiap simpul <b>ditemukan</b> (biru, ditambahkan ke antrean) sekali, saat sebuah sisi pertama kali mencapainya, dan jaraknya satu lebih besar daripada simpul asalnya. Sisi biru membentuk <b>pohon BFS</b>.</p>
      <p>Karena antrean mengeluarkan simpul menurut urutan jarak, BFS menemukan <b>lintasan terpendek dalam graf tak berbobot</b>: sisi paling sedikit dari simpul awal. Simpul 7 berjarak ${M.BF.dist[7]} sisi, dan menelusuri pohon mundur dari 7 menghasilkan satu lintasan seperti itu.</p>
      <p>Setiap simpul masuk antrean paling banyak sekali dan setiap senarai ketetanggaan dipindai sekali, sehingga BFS berjalan dalam <b>Θ(V + E)</b>. Ia menemukan lompatan (hop) paling sedikit dalam sebuah jaringan, derajat keterpisahan antara dua orang, dan langkah paling sedikit untuk menyelesaikan teka-teki yang posisinya adalah simpul.</p>`,
    cam: cam([ST.bfs, -4.4, 0], 34), lit: 'bfGraph', look: { p: 2 }, scene: 'bfs',
    fig: "Pencarian melebar dari 0",
  },
  {
    kicker: '6.3', title: "Pencarian mendalam", sub: "masuk dalam-dalam, lalu mundur",
    body: `
      <p class="lede"><b>Pencarian mendalam</b> (DFS) mengikuti sisi sejauh mungkin, lalu mundur ke simpul terakhir yang masih punya sisi yang belum dijelajahi. Rekursi menyimpan jejaknya, seperti tumpukan pemanggilan di 1.5.</p>
      ${pre(M.DFS)}
      <p>Gambar ini adalah graf <b>berarah</b>: setiap sisi punya panah. Sebuah jam berdetak sekali ketika DFS <b>menemukan</b> sebuah simpul (merah) dan sekali ketika ia <b>menyelesaikannya</b> (biru), yaitu semua sisinya sudah dijelajahi. Setiap label berbentuk penemuan/selesai: u ${times('u')}, v ${times('v')}, y ${times('y')}, x ${times('x')}. Tidak ada lagi yang dapat dicapai dari u, sehingga DFS memulai ulang di w (${times('w')}).</p>
      <p>Interval-intervalnya bersarang seperti tanda kurung: simpul yang ditemukan saat simpul lain masih terbuka selesai sebelum simpul itu. Sisi menuju simpul yang masih terbuka (ditemukan, belum selesai) adalah <b>sisi balik</b>: ia menuju leluhur pada jejak saat ini, sehingga menutup sebuah <b>siklus</b>. Di sini x → v menutup v → y → x → v. Graf berarah memiliki siklus tepat ketika DFS menemukan sisi balik.</p>
      <p>DFS juga berjalan dalam <b>Θ(V + E)</b>. Ia menemukan siklus, bagian-bagian tempat graf terpecah (<b>komponen terhubung</b>), menyelesaikan labirin, dan mendasari pengurutan topologis.</p>`,
    cam: cam([ST.dfs, -2.9, 0], 31), lit: 'dfGraph', look: { p: 3 }, scene: 'dfs',
    fig: "Pencarian mendalam dengan waktu penemuan dan waktu selesai",
  },
  {
    kicker: '6.4', title: "Pengurutan topologis", sub: "urutan yang menghormati setiap panah",
    body: `
      <p class="lede">Sebuah <b>graf berarah tanpa siklus</b> (DAG) punya panah tetapi tidak punya siklus. Sebuah <b>urutan topologis</b> mendaftar simpul-simpulnya sehingga setiap panah menunjuk ke depan: setiap mata kuliah sesudah prasyaratnya, setiap langkah build sesudah berkas yang dibutuhkannya.</p>
      ${pre(M.KAHN)}
      <p><b>Algoritma Kahn</b> menghitung <b>derajat masuk</b> setiap simpul, yaitu panah yang masuk ke dalamnya (prasyarat yang belum diambil). Simpul mana pun yang bernilai 0 boleh diambil berikutnya; mengambilnya menghapus panah-panahnya, yang dapat membuat simpul lain menjadi 0. Gambar mengambil mata kuliah yang siap menurut urutan abjad: ${M.TOPO.order.join(', ')}.</p>
      <p>Urutan lain sama validnya (DM boleh didahulukan); sebuah DAG biasanya punya banyak. Jika ada siklus, simpul-simpulnya tidak pernah mencapai derajat masuk 0, dan urutannya keluar lebih pendek daripada grafnya: begitulah alat build dan spreadsheet melaporkan ketergantungan melingkar.</p>
      <p>Setiap simpul dan setiap sisi ditangani sekali: <b>Θ(V + E)</b>. DFS memberi cara lain: daftarkan simpul menurut waktu selesai yang menurun (6.3), karena dalam sebuah DAG setiap sisi u → v membuat v selesai sebelum u.</p>`,
    cam: cam([ST.topo + 0.4, -1.6, 0], 33), lit: 'tpOut', look: { p: 4 }, scene: 'topo',
    fig: "Algoritma Kahn pada rencana studi",
  },
  {
    kicker: '6.5', title: "Algoritma Dijkstra", sub: "lintasan terpendek dengan bobot",
    body: `
      <p class="lede">Dengan bobot, sisi paling sedikit belum tentu lintasan terpendek. <b>Algoritma Dijkstra</b> menyimpan jarak terbaik yang diketahui untuk setiap simpul (mulanya ∞) dan berulang kali <b>menetapkan</b> simpul terdekat yang belum ditetapkan, lalu <b>merelaksasi</b> sisi-sisinya: jika lewat simpul itu lebih pendek, jarak tetangganya turun.</p>
      ${pre(M.DIJKSTRA)}
      <p>Gambar menetapkan ${M.DJ.order.map(v => `${v} (${D[v]})`).join(', ')}. D mula-mula mendapat 10 lewat C, lalu 8 lewat B; F mula-mula mendapat 14 lewat D, lalu 12 lewat E: rute terpendek ke F adalah ${path.join(' → ')}, ${D.F}, memakai sisi panjang C–E (${w(G1, 'C', 'E')}).</p>
      <p>Mengapa simpul terdekat yang belum ditetapkan sudah final? Rute lain menujunya harus meninggalkan himpunan simpul yang telah ditetapkan melalui simpul yang jaraknya paling tidak sama jauh, dan dengan <b>tanpa bobot negatif</b> sisa rute itu tidak dapat memperpendeknya.</p>
      <p>Dengan heap biner (4.6) sebagai antrean prioritas, setiap simpul dikeluarkan sekali dan setiap sisi mendorong paling banyak sekali: <b>O((V + E) log V)</b>. Perutean peta, perutean jaringan (OSPF), dan pencarian jalur dalam gim (A*, yang menambahkan perkiraan jarak) dibangun di atasnya.</p>`,
    cam: cam([ST.dijkstra, -5.4, 0], 40), lit: 'djTab', look: { p: 5 }, scene: 'dijkstra',
    fig: "Algoritma Dijkstra beserta tabel jaraknya",
  },
  {
    kicker: '6.6', title: "Bobot negatif", sub: "saat Dijkstra gagal, dan Bellman–Ford",
    body: `
      <p class="lede">Bobot negatif adalah keuntungan, bukan biaya: pengembalian dana pada satu ruas perjalanan, energi yang didapat kembali saat menuruni bukit. Ia merusak bukti Dijkstra.</p>
      <p>Pada gambar, Dijkstra dari S menetapkan A pada ${M.DJ5.A} (sisi S → A) sebelum menetapkan B pada ${M.DJ5.B}. Sisi B → A berbiaya −3, sehingga S → B → A adalah ${M.BF5.dist.A}, tetapi A sudah final: Dijkstra melaporkan T = ${M.DJ5.T}, padahal lintasan terpendek S → B → A → T adalah ${M.BF5.dist.T}.</p>
      ${pre(M.BELLMAN)}
      <p><b>Bellman–Ford</b> tidak menetapkan apa pun terlalu dini. Ia merelaksasi <b>setiap</b> sisi, sebanyak V − 1 kali. Lintasan terpendek memakai paling banyak V − 1 sisi, dan setelah putaran k setiap lintasan dengan k sisi sudah diperhitungkan, sehingga jaraknya kemudian tepat. Di sini putaran kedua sudah memberikan T = ${M.BF5.dist.T}. Biaya: <b>O(VE)</b>, lebih lambat daripada Dijkstra.</p>
      <p>Jika total bobot sebuah siklus negatif, mengitarinya sekali lagi selalu membantu, dan tidak ada lintasan terpendek. Satu putaran terakhir menangkapnya: jika ada sisi yang masih bisa direlaksasi, ada <b>siklus negatif</b>. Dalam perdagangan mata uang, dengan setiap kurs r disimpan sebagai bobot −log r, siklus negatif adalah rangkaian transaksi yang berakhir dengan uang lebih banyak daripada awalnya.</p>`,
    cam: cam([ST.bellman, -3.0, 0], 31), lit: 'bmGraph', look: { p: 6 }, scene: 'bellman',
    fig: "Bellman–Ford, sisi demi sisi",
  },
  {
    kicker: '6.7', title: "Pohon rentang minimum", sub: "menghubungkan semuanya semurah mungkin",
    body: `
      <p class="lede">Sebuah <b>pohon rentang</b> menghubungkan semua V simpul dengan V − 1 sisi dan tanpa siklus. Sebuah <b>pohon rentang minimum</b> (MST) memiliki total bobot paling kecil: jaringan kabel, pipa, atau jalan termurah yang menjangkau semua orang.</p>
      ${pre(M.KRUSKAL)}
      <p><b>Algoritma Kruskal</b> mengambil sisi dari yang teringan sampai terberat dan mempertahankan satu sisi kecuali ia akan menutup siklus. Gambar mengambil ${M.MST.tree.map(([u, v, x]) => `${u}–${v} (${x})`).join(', ')} dan melewati ${firstSkip.u}–${firstSkip.v} (${firstSkip.w}), karena A dan B sudah terhubung lewat C. Total: <b>${M.MST.total}</b>.</p>
      <p>Mengapa greedy aman di sini? Bagi simpul menjadi dua kelompok mana pun: sisi teringan yang melintas di antara keduanya termasuk dalam suatu MST (<b>sifat potongan</b>), dan setiap sisi yang diambil Kruskal adalah yang teringan yang menghubungkan kedua bagiannya.</p>
      <p>Struktur <b>union–find</b> melacak bagian mana yang memuat setiap simpul; dengan union by rank dan path compression operasinya hampir O(1), sehingga pengurutan sisi yang mendominasi: <b>O(E log E)</b>. Algoritma Prim sebaliknya menumbuhkan satu pohon dari sebuah simpul, ala Dijkstra.</p>
      <p>MST bukanlah pohon lintasan terpendek. Pohon Dijkstra dari ${M.SRC} (6.5) memakai C–E (${w(G1, 'C', 'E')}) dan berbobot ${sptW}; MST berbobot ${M.MST.total} tetapi lintasannya dari ${M.SRC} ke F lebih panjang. Yang satu meminimalkan seluruh jaringan, yang lain meminimalkan setiap perjalanan dari satu tempat.</p>`,
    cam: cam([ST.mst, -3.0, 0], 32), lit: 'msGraph', look: { p: 7 }, scene: 'mst',
    fig: "Pohon rentang minimum Kruskal",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvGraph: { text: `Enam simpul, sembilan sisi berbobot. Simpul yang sudah ditetapkan berwarna biru; sisi merah sedang direlaksasi.`, facts: nowFacts('cover') },
  rpGraph: { text: "Grafnya. Sisi-sisi simpul yang menyala adalah senarai ketetanggaannya.", facts: nowFacts('repr') },
  rpMat: { text: "Matriks ketetanggaan: baris u, kolom v berisi bobot u–v; sel kosong berarti tidak ada sisi. Matriks ini simetris.", facts: () => [['cells', G1.names.length ** 2], ['filled', 2 * G1.E.length], ["jumlah derajat", degSum]] },
  bfGraph: { text: "BFS dari 0: setiap angka adalah jarak simpul dalam jumlah sisi; sisi biru membentuk pohon BFS.", facts: nowFacts('bfs') },
  bfQueue: { text: "Antrean: simpul yang ditemukan menunggu di sini dan keluar dari depan.", facts: () => [["urutan kunjungan", M.BF.order.join(', ')]] },
  dfGraph: { text: "Waktu DFS, penemuan/selesai. Merah: terbuka; biru: selesai; gelap: sisi balik (sebuah siklus).", facts: () => M.G3.names.map(v => [v, times(v)]) },
  tpGraph: { text: "Mata kuliah dan prasyaratnya. Angka abu-abu adalah derajat masuk tiap mata kuliah: prasyarat yang belum diambil.", facts: nowFacts('topo') },
  tpOut: { text: "Urutan yang dihasilkan algoritma Kahn.", facts: () => M.TOPO.order.map((v, k) => [k + 1, M.COURSE[v]]) },
  djGraph: { text: "Simpul yang sudah ditetapkan dan pohon lintasan terpendek berwarna biru; sisi yang sedang direlaksasi berwarna merah.", facts: nowFacts('dijkstra') },
  djTab: { text: "Tabel jarak: jarak terbaik dari A yang ditemukan sejauh ini, final setelah biru.", facts: () => G1.names.map(v => [v, D[v]]) },
  bmGraph: { text: "Bellman–Ford merelaksasi setiap sisi di setiap putaran. Merah: sisi yang baru saja memperbaiki sebuah jarak.", facts: nowFacts('bellman') },
  msGraph: { text: "Pohon Kruskal berwarna biru; sisi gelap akan menutup siklus.", facts: nowFacts('mst') },
};

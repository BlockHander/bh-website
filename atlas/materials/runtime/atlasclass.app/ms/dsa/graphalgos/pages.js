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
    kicker: "Bab 6", title: "Algoritma graf", sub: "bucu, tepi, dan laluan di antaranya",
    body: `
      <p class="lede"><b>Graf</b> ialah satu set <b>bucu</b> yang disambung oleh <b>tepi</b>. Bandar dan jalan raya, halaman web dan pautan, orang dan persahabatan, tugasan dan susunan ia perlu dijalankan: apa-apa yang terdiri daripada benda dan sambungan antaranya ialah graf, dan beberapa algoritma yang sama menjawab soalan tentang kesemuanya.</p>
      <p>Rajah ialah graf <b>berwajaran</b>: setiap tepi mempunyai panjang. <b>Algoritma Dijkstra</b> mencari laluan terpendek dari ${M.SRC} ke setiap bucu. Tepi terus ${M.SRC}–B berharga ${w(G1, 'A', 'B')}, tetapi ${M.SRC}–C–B berharga ${w(G1, 'A', 'C')} + ${w(G1, 'B', 'C')} = ${D.B}; laluan terpendek ke F ialah ${path.join(' → ')}, panjang ${D.F}.</p>
      <p>Kita tulis <b>V</b> untuk bilangan bucu dan <b>E</b> untuk bilangan tepi (di sini V = ${G1.names.length}, E = ${G1.E.length}). Algoritma graf diukur dengan kedua-duanya: yang terbaik berjalan dalam Θ(V + E), masa yang diambil hanya untuk membaca graf.</p>
      <p>Bab ini menyimpan graf (6.1), meneroka graf secara jarak pertama dan kedalaman pertama (6.2–6.3), menyusun tugasan (6.4), mencari laluan terpendek dengan dan tanpa wajaran negatif (6.5–6.6), dan menyambungkan segala-galanya semurah mungkin (6.7).</p>
`,
    cam: cam([ST.cover - 0.4, -0.2, 0], 25), lit: 'cvGraph', look: { p: 0 }, scene: 'cover',
    fig: "Laluan terpendek dalam graf berwajaran",
  },
  {
    kicker: '6.1', title: "Menyimpan graf", sub: "senarai bersebelahan dan matriks bersebelahan",
    body: `
      <p class="lede"><b>Senarai bersebelahan</b> menyimpan, bagi setiap bucu, senarai jirannya. <b>Matriks bersebelahan</b> ialah jadual V × V yang selnya (u, v) memegang berat tepi, atau tiada apa-apa jika tiada tepi.</p>
      ${pre(["adj = {", ...G1.names.map(u => `    "${u}": [${M.ADJ1[u].map(([v, x]) => `("${v}", ${x})`).join(', ')}],`), '}'])}
      <p>Rajah menyalakan satu bucu pada satu masa: senarainya, barisnya dalam matriks, dan tepinya. Bilangan jiran ialah <b>darjah</b> bucu. Setiap tepi tak berarah muncul dalam dua senarai, jadi darjah berjumlah 2E: di sini ${G1.names.map(deg).join(' + ')} = ${degSum} = 2 × ${G1.E.length}. Atas sebab yang sama, matriks graf tak berarah adalah simetri.</p>
      <table class="data"><tr><th></th><th>senarai bersebelahan</th><th>matriks bersebelahan</th></tr>
        <tr><td>memori</td><td>Θ(V + E)</td><td>Θ(V²)</td></tr>
        <tr><td>adakah terdapat tepi u–v?</td><td>O(darjah u)</td><td>O(1)</td></tr>
        <tr><td>lawati jiran u</td><td>O(darjah u)</td><td>Θ(V)</td></tr></table>
      <p>Kebanyakan graf sebenar adalah <b>jarang</b>: E jauh di bawah V². Peta jalan mempunyai beberapa jalan pada setiap persimpangan; rangkaian sosial dengan sebilion orang mempunyai beberapa ratus kawan seorang. Senarai ialah pilihan lalai; matriks hanya berbaloi untuk graf <b>padat</b>, atau apabila semakan tepi dalam masa malar penting.</p>
`,
    cam: cam([ST.repr + 0.2, 0.0, 0], 44), lit: 'rpMat', look: { p: 1 }, scene: 'repr',
    fig: "Satu graf, disimpan dalam dua cara",
  },
  {
    kicker: '6.2', title: "Carian jarak pertama", sub: "meneroka dalam gelang, dengan baris gilir",
    body: `
      <p class="lede"><b>Carian jarak pertama</b> (BFS) melawat bucu permulaan, kemudian semua jirannya, kemudian semua jiran mereka, gelang demi gelang. <b>Baris gilir</b> (2.6) mengekalkan tertib: bucu dilawati mengikut tertib ia ditemui.</p>
      ${pre(M.BFS)}
      <p>Rajah menjalankannya dari 0. Setiap bucu <b>ditemui</b> (biru, ditambah ke dalam baris gilir) sekali, buat kali pertama sesuatu tepi sampai kepadanya, dan jaraknya satu lebih daripada bucu tempat ia dicapai. Tepi biru membentuk <b>pokok BFS</b>.</p>
      <p>Oleh sebab baris gilir mengeluarkan bucu mengikut tertib jarak, BFS mencari <b>laluan terpendek dalam graf tak berwajaran</b>: bilangan tepi paling sedikit dari permulaan. Bucu 7 berjarak ${M.BF.dist[7]} tepi, dan mengikut pokok itu balik dari 7 memberikan satu laluan sedemikian.</p>
      <p>Setiap bucu memasuki baris gilir paling banyak sekali dan setiap senarai bersebelahan diimbas sekali, jadi BFS berjalan dalam <b>Θ(V + E)</b>. Ia mencari bilangan lompatan paling sedikit dalam rangkaian, darjah pemisahan antara dua orang, dan bilangan gerakan paling sedikit untuk menyelesaikan teka-teki yang kedudukannya ialah bucu.</p>
`,
    cam: cam([ST.bfs, -4.4, 0], 34), lit: 'bfGraph', look: { p: 2 }, scene: 'bfs',
    fig: "Carian jarak pertama dari 0",
  },
  {
    kicker: '6.3', title: "Carian kedalaman pertama", sub: "pergi dalam-dalam, kemudian berundur",
    body: `
      <p class="lede"><b>Carian kedalaman pertama</b> (DFS) mengikut tepi sejauh yang boleh, kemudian berundur ke bucu terakhir yang masih mempunyai tepi yang belum diterokai. Rekursi menyimpan jejaknya, seperti tindanan panggilan dalam 1.5.</p>
      ${pre(M.DFS)}
      <p>Rajah ialah graf <b>berarah</b>: setiap tepi mempunyai anak panah. Jam berdetik sekali apabila DFS <b>menemui</b> sesebuah bucu (merah) dan sekali apabila ia <b>menyiapkannya</b> (biru), semua tepinya telah diterokai. Setiap label ialah penemuan/siap: u ${times('u')}, v ${times('v')}, y ${times('y')}, x ${times('x')}. Tiada lagi yang boleh dicapai dari u, jadi DFS bermula semula di w (${times('w')}).</p>
      <p>Selang masa bersarang seperti kurungan: bucu yang ditemui semasa bucu lain masih terbuka akan siap sebelumnya. Tepi ke bucu yang masih terbuka (ditemui, belum siap) ialah <b>tepi belakang</b>: ia menuju ke nenek moyang pada jejak semasa, jadi ia menutup satu <b>kitaran</b>. Di sini x → v menutup v → y → x → v. Graf berarah mempunyai kitaran tepat apabila DFS menemui tepi belakang.</p>
      <p>DFS juga berjalan dalam <b>Θ(V + E)</b>. Ia mencari kitaran, bahagian-bahagian yang membentuk graf (<b>komponen terhubung</b>nya), menyelesaikan labirin, dan menjadi asas kepada isihan topologi.</p>
`,
    cam: cam([ST.dfs, -2.9, 0], 31), lit: 'dfGraph', look: { p: 3 }, scene: 'dfs',
    fig: "Carian kedalaman pertama dengan masa penemuan dan siap",
  },
  {
    kicker: '6.4', title: "Isihan topologi", sub: "satu tertib yang menghormati setiap anak panah",
    body: `
      <p class="lede"><b>Graf berarah tanpa kitaran</b> (DAG) mempunyai anak panah tetapi tiada kitaran. <b>Tertib topologi</b> menyenaraikan bucunya supaya setiap anak panah menuju ke hadapan: setiap kursus selepas prasyaratnya, setiap langkah binaan selepas fail yang diperlukannya.</p>
      ${pre(M.KAHN)}
      <p><b>Algoritma Kahn</b> mengira <b>darjah masuk</b> setiap bucu, iaitu anak panah yang masuk kepadanya (prasyarat yang belum diambil). Mana-mana bucu pada 0 boleh diambil seterusnya; mengambilnya membuang anak panahnya, yang mungkin menjadikan bucu lain 0. Rajah mengambil kursus yang sedia mengikut abjad: ${M.TOPO.order.join(', ')}.</p>
      <p>Tertib lain sama sahnya (DM boleh didahulukan); DAG biasanya mempunyai banyak tertib. Jika kitaran wujud, bucunya tidak pernah mencapai darjah masuk 0, dan tertib yang terhasil lebih pendek daripada graf: begitulah alat binaan dan hamparan melaporkan kebergantungan bulat.</p>
      <p>Setiap bucu dan setiap tepi dikendalikan sekali: <b>Θ(V + E)</b>. DFS memberikan cara lain: senaraikan bucu mengikut masa siap menurun (6.3), kerana dalam DAG setiap tepi u → v mempunyai v siap sebelum u.</p>
`,
    cam: cam([ST.topo + 0.4, -1.6, 0], 33), lit: 'tpOut', look: { p: 4 }, scene: 'topo',
    fig: "Algoritma Kahn pada pelan kursus",
  },
  {
    kicker: '6.5', title: "Algoritma Dijkstra", sub: "laluan terpendek dengan wajaran",
    body: `
      <p class="lede">Dengan wajaran, tepi paling sedikit bukan laluan terpendek. <b>Algoritma Dijkstra</b> menyimpan jarak terbaik yang diketahui bagi setiap bucu (∞ pada mulanya) dan berulang kali <b>menyelesaikan</b> bucu belum selesai yang paling hampir, kemudian <b>mengendurkan</b> tepinya: jika melaluinya lebih pendek, jarak jirannya menurun.</p>
      ${pre(M.DIJKSTRA)}
      <p>Rajah menyelesaikan ${M.DJ.order.map(v => `${v} (${D[v]})`).join(', ')}. D mula-mula mendapat 10 melalui C, kemudian 8 melalui B; F mula-mula mendapat 14 melalui D, kemudian 12 melalui E: laluan terpendek ke F ialah ${path.join(' → ')}, ${D.F}, menggunakan tepi panjang C–E (${w(G1, 'C', 'E')}).</p>
      <p>Mengapa bucu belum selesai yang paling hampir itu muktamad? Mana-mana laluan lain kepadanya mesti meninggalkan set yang telah selesai melalui bucu yang sekurang-kurangnya sama jauh, dan dengan <b>tiada wajaran negatif</b> baki laluan itu tidak boleh menjadikannya lebih pendek.</p>
      <p>Dengan tumpukan binari (4.6) sebagai baris gilir keutamaan, setiap bucu dikeluarkan sekali dan setiap tepi menolak paling banyak sekali: <b>O((V + E) log V)</b>. Penghalaan peta, penghalaan rangkaian (OSPF) dan pencarian laluan dalam permainan (A*, yang menambah anggaran jarak) dibina di atasnya.</p>
`,
    cam: cam([ST.dijkstra, -5.4, 0], 40), lit: 'djTab', look: { p: 5 }, scene: 'dijkstra',
    fig: "Algoritma Dijkstra dengan jadual jaraknya",
  },
  {
    kicker: '6.6', title: "Wajaran negatif", sub: "di mana Dijkstra gagal, dan Bellman–Ford",
    body: `
      <p class="lede">Wajaran negatif ialah keuntungan, bukan kos: bayaran balik pada satu bahagian perjalanan, tenaga yang dipulihkan semasa menuruni bukit. Ia memecahkan bukti Dijkstra.</p>
      <p>Dalam rajah, Dijkstra dari S menyelesaikan A pada ${M.DJ5.A} (tepi S → A) sebelum menyelesaikan B pada ${M.DJ5.B}. Tepi B → A berharga −3, jadi S → B → A ialah ${M.BF5.dist.A}, tetapi A sudah muktamad: Dijkstra melaporkan T = ${M.DJ5.T}, sedangkan laluan terpendek S → B → A → T ialah ${M.BF5.dist.T}.</p>
      ${pre(M.BELLMAN)}
      <p><b>Bellman–Ford</b> tidak menyelesaikan apa-apa terlalu awal. Ia mengendurkan <b>setiap</b> tepi, V − 1 kali. Laluan terpendek menggunakan paling banyak V − 1 tepi, dan selepas pusingan k setiap laluan dengan k tepi telah diambil kira, jadi jaraknya tepat. Di sini pusingan kedua sudah memberikan T = ${M.BF5.dist.T}. Kos: <b>O(VE)</b>, lebih perlahan daripada Dijkstra.</p>
      <p>Jika jumlah berat sesuatu kitaran negatif, mengelilinginya sekali lagi sentiasa membantu, dan tiada laluan terpendek wujud. Satu pas terakhir mengesannya: jika mana-mana tepi masih boleh dikendurkan, terdapat <b>kitaran negatif</b>. Dalam perdagangan mata wang, dengan setiap kadar tukaran r disimpan sebagai berat −log r, kitaran negatif ialah gelung dagangan yang berakhir dengan lebih banyak wang daripada permulaannya.</p>
`,
    cam: cam([ST.bellman, -3.0, 0], 31), lit: 'bmGraph', look: { p: 6 }, scene: 'bellman',
    fig: "Bellman–Ford, tepi demi tepi",
  },
  {
    kicker: '6.7', title: "Pokok rentang minimum", sub: "menyambungkan segala-galanya semurah mungkin",
    body: `
      <p class="lede"><b>Pokok rentang</b> menyambungkan kesemua V bucu dengan V − 1 tepi dan tiada kitaran. <b>Pokok rentang minimum</b> (MST) mempunyai jumlah berat paling kecil: rangkaian kabel, paip atau jalan raya termurah yang sampai kepada semua orang.</p>
      ${pre(M.KRUSKAL)}
      <p><b>Algoritma Kruskal</b> mengambil tepi dari yang teringan hingga terberat dan menyimpan satu melainkan ia akan menutup kitaran. Rajah mengambil ${M.MST.tree.map(([u, v, x]) => `${u}–${v} (${x})`).join(', ')} dan melangkau ${firstSkip.u}–${firstSkip.v} (${firstSkip.w}), kerana A dan B sudah bersambung melalui C. Jumlah: <b>${M.MST.total}</b>.</p>
      <p>Mengapa algoritma tamak selamat di sini? Pisahkan bucu kepada mana-mana dua kumpulan: tepi teringan yang melintasi antara kedua-duanya tergolong dalam suatu MST (<b>sifat potongan</b>), dan setiap tepi yang diambil Kruskal ialah yang teringan yang menyambung dua bahagiannya.</p>
      <p>Struktur <b>union–find</b> menjejaki bahagian mana setiap bucu berada; dengan penyatuan mengikut pangkat dan pemampatan laluan, operasinya hampir O(1), jadi pengisihan tepi mendominasi: <b>O(E log E)</b>. Algoritma Prim sebaliknya menumbuhkan satu pokok dari sebuah bucu, bergaya Dijkstra.</p>
      <p>MST bukan pokok laluan terpendek. Pokok Dijkstra dari ${M.SRC} (6.5) menggunakan C–E (${w(G1, 'C', 'E')}) dan berat ${sptW}; MST berat ${M.MST.total} tetapi laluannya dari ${M.SRC} ke F lebih panjang. Satu meminimumkan seluruh rangkaian, satu lagi setiap perjalanan dari satu tempat.</p>
`,
    cam: cam([ST.mst, -3.0, 0], 32), lit: 'msGraph', look: { p: 7 }, scene: 'mst',
    fig: "Pokok rentang minimum Kruskal",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvGraph: { text: `Enam bucu, sembilan tepi berwajaran. Bucu yang selesai berwarna biru; tepi merah sedang dikendurkan.`, facts: nowFacts('cover') },
  rpGraph: { text: "Graf. Tepi bucu yang menyala ialah senarai bersebelahannya.", facts: nowFacts('repr') },
  rpMat: { text: "Matriks bersebelahan: baris u, lajur v memegang berat u–v; sel kosong bermaksud tiada tepi. Ia simetri.", facts: () => [['cells', G1.names.length ** 2], ['filled', 2 * G1.E.length], ["jumlah darjah", degSum]] },
  bfGraph: { text: "BFS dari 0: setiap nombor ialah jarak bucu dalam tepi; tepi biru membentuk pokok BFS.", facts: nowFacts('bfs') },
  bfQueue: { text: "Baris gilir: bucu yang ditemui menunggu di sini dan keluar dari hadapan.", facts: () => [["tertib lawatan", M.BF.order.join(', ')]] },
  dfGraph: { text: "Masa DFS, penemuan/siap. Merah: terbuka; biru: siap; gelap: tepi belakang (satu kitaran).", facts: () => M.G3.names.map(v => [v, times(v)]) },
  tpGraph: { text: "Kursus dan prasyarat. Nombor kelabu ialah darjah masuk setiap kursus: prasyarat yang belum diambil.", facts: nowFacts('topo') },
  tpOut: { text: "Tertib yang dihasilkan oleh algoritma Kahn.", facts: () => M.TOPO.order.map((v, k) => [k + 1, M.COURSE[v]]) },
  djGraph: { text: "Bucu yang selesai dan pokok laluan terpendek berwarna biru; tepi yang sedang dikendurkan berwarna merah.", facts: nowFacts('dijkstra') },
  djTab: { text: "Jadual jarak: jarak terbaik dari A yang ditemui setakat ini, muktamad apabila berwarna biru.", facts: () => G1.names.map(v => [v, D[v]]) },
  bmGraph: { text: "Bellman–Ford mengendurkan setiap tepi dalam setiap pusingan. Merah: tepi yang baru memperbaik jarak.", facts: nowFacts('bellman') },
  msGraph: { text: "Pokok Kruskal berwarna biru; tepi gelap akan menutup kitaran.", facts: nowFacts('mst') },
};

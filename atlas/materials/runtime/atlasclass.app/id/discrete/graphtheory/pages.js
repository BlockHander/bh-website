// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every degree, path, tree and distance comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const W = M.WN, nm = k => `${W[M.WE[k][0]]}–${W[M.WE[k][1]]}`;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Graf dan pohon", sub: "titik dan garis, dan apa yang dimodelkannya",
    body: `
      <p class="lede">Pada tahun 1736, kota Königsberg memiliki tujuh jembatan yang menghubungkan dua tepi sungai, sebuah pulau, dan sebuah daratan di timur. Bisakah sebuah perjalanan melintasi setiap jembatan tepat satu kali?</p>
      <p>Leonhard Euler melihat bahwa bentuk kota tidak penting, hanya daratan mana yang bersentuhan dengan jembatan mana. Ia menggambar setiap daratan sebagai titik dan setiap jembatan sebagai garis di antara dua titik: sebuah <b>graf</b>.</p>
      <p>Lalu ia menghitung. Perjalanan yang masuk ke sebuah daratan harus keluar lagi, memakai dua jembatan setiap kali melewatinya, sehingga setiap daratan kecuali titik awal dan titik akhir membutuhkan jumlah jembatan yang <b>genap</b>. Di Königsberg jumlahnya ${M.KDEG.join(', ')}: semua ${M.KODD} ganjil. Perjalanan seperti itu tidak ada.</p>
      <p>Argumen itu memulai teori graf. Graf ${t("G = (V, E)")} adalah himpunan <b>simpul</b> dan himpunan <b>sisi</b>, yang masing-masing menghubungkan dua simpul. Graf memodelkan peta jalan, jejaring sosial, tautan web, rangkaian listrik, molekul, dan ketergantungan antartugas.</p>
      <p>Bab ini membahas derajat (6.1), lintasan Euler (6.2), pohon (6.3), pohon merentang minimum (6.4), lintasan terpendek (6.5), serta pewarnaan dan graf planar (6.6).</p>`,
    cam: cam('open'), lit: 'land', look: {}, scene: 'open',
    fig: "Jembatan Königsberg",
  },
  {
    kicker: '6.1', title: "Derajat dan lemma jabat tangan", sub: "setiap sisi memiliki dua ujung",
    body: `
      <p class="lede"><b>Derajat</b> sebuah simpul, ${t('\\deg(v)')}, adalah banyaknya sisi yang bertemu di simpul itu. Dua simpul yang dihubungkan oleh sebuah sisi disebut <b>bertetangga</b>.</p>
      <p><b>Lemma jabat tangan.</b> Pada sebarang graf,</p>
      <div class="eq">${tex("\\sum_{v \\in V} \\deg(v) = 2|E|")}</div>
      <p>karena setiap sisi menambah 1 pada derajat kedua ujungnya. Pada gambar, sisi datang satu per satu; jumlah derajat selalu sama dengan dua kali banyak sisi, berakhir pada ${M.HSUM} = 2 × ${M.HE.length}.</p>
      <p>Akibatnya: banyaknya simpul berderajat ganjil selalu <b>genap</b> (di sini ${M.HDEG.filter(d => d % 2).length}). Jadi dalam sebuah pesta, banyaknya orang yang berjabat tangan dalam jumlah ganjil adalah genap.</p>
      <p>Beberapa istilah. <b>Lintasan</b> adalah barisan sisi yang menghubungkan barisan simpul yang berbeda; <b>siklus</b> adalah lintasan yang kembali ke titik awalnya. Graf <b>terhubung</b> jika setiap dua simpul dihubungkan oleh sebuah lintasan. <b>Graf lengkap</b> ${t('K_n')} memiliki sisi di antara setiap pasangan simpul: ${t('\\binom{n}{2}')} sisi (jabat tangan pada Bab 4). Graf <b>bipartit</b> jika simpulnya terbagi menjadi dua kelompok dengan setiap sisi menghubungkan kedua kelompok itu; ini terjadi tepat ketika graf tidak memiliki siklus ganjil.</p>
      <p>Komputer menyimpan graf sebagai <b>daftar ketetanggaan</b> (tetangga setiap simpul) atau <b>matriks ketetanggaan</b> (tabel dengan angka 1 di tempat dua simpul bertetangga).</p>`,
    cam: cam('degree'), lit: 'hVerts', look: {}, scene: 'degree',
    fig: "Jumlah derajat sama dengan dua kali banyak sisi",
  },
  {
    kicker: '6.2', title: "Lintasan dan sirkuit Euler", sub: "setiap sisi tepat satu kali",
    body: `
      <p class="lede"><b>Lintasan Euler</b> memakai setiap sisi sebuah graf tepat satu kali. <b>Sirkuit Euler</b> melakukan hal itu dan berakhir di tempat ia mulai.</p>
      <p><b>Teorema Euler.</b> Graf terhubung memiliki sirkuit Euler jika dan hanya jika setiap simpulnya berderajat genap. Graf itu memiliki lintasan Euler (tetapi tanpa sirkuit) jika dan hanya jika tepat dua simpul berderajat ganjil, dan lintasannya harus mulai di salah satunya dan berakhir di yang lain.</p>
      <p>“Rumah” pada gambar adalah persegi dengan kedua diagonal dan sebuah atap. Derajatnya ${M.EDEG.join(', ')}: tepat dua yang ganjil, yaitu sudut bawah. Jadi rumah itu dapat digambar dalam satu goresan, mulai dari satu sudut bawah dan berakhir di sudut bawah yang lain. Pena menelusuri salah satu lintasan seperti itu:</p>
      <p>${M.WALK.map(([v]) => v).join(' → ')}</p>
      <p>Buktinya konstruktif. <b>Algoritma Hierholzer</b> (1873) berjalan sampai buntu, yang hanya bisa terjadi di simpul akhir, lalu menyisipkan jalan memutar melalui sisi-sisi yang belum terpakai. Waktu jalannya sebanding dengan banyaknya sisi.</p>
      <p><b>Lintasan Hamilton</b> sebaliknya mengunjungi setiap <i>simpul</i> tepat satu kali. Kedengarannya mirip, tetapi tidak dikenal uji sederhana seperti uji Euler: menentukan apakah suatu graf memilikinya adalah NP-lengkap, dan mencari siklus Hamilton terpendek adalah masalah pedagang keliling.</p>`,
    cam: cam('euler', { dy: 0.5 }), lit: 'house', look: {}, scene: 'euler',
    fig: "Satu goresan",
  },
  {
    kicker: '6.3', title: "Pepohonan", sub: "terhubung, dan tanpa siklus",
    body: `
      <p class="lede"><b>Pohon</b> adalah graf terhubung tanpa siklus. Pohon keluarga, sistem berkas, HTML sebuah halaman web, dan pohon keputusan pada Bab 4 semuanya adalah pohon.</p>
      <p>Untuk graf dengan <i>n</i> simpul, pernyataan berikut ekuivalen:</p>
      <ul>
        <li>graf itu pohon;</li>
        <li>setiap dua simpul dihubungkan oleh tepat satu lintasan;</li>
        <li>graf itu terhubung dan memiliki tepat ${t("n - 1")} sisi;</li>
        <li>graf itu tidak memiliki siklus dan memiliki tepat ${t("n - 1")} sisi.</li>
      </ul>
      <p>Pohon pada gambar memiliki ${M.TN} simpul dan ${M.TE.length} sisi. Menambahkan sisi apa pun di antara dua simpulnya membentuk siklus, karena keduanya sudah dihubungkan oleh sebuah lintasan: sisi merah 3–4 menutup 3 – 1 – 4. Menghapus sisi apa pun memutuskan keterhubungannya.</p>
      <p>Mengapa ${t("n - 1")}: pohon dengan paling sedikit dua simpul memiliki sebuah <b>daun</b> (simpul berderajat 1; ikuti lintasan terpanjang sampai ujungnya). Hapus daun dan sisinya, dan yang tersisa adalah pohon yang lebih kecil, sehingga induksi pada <i>n</i> memberikan banyaknya.</p>
      <p><b>Pohon berakar</b> memilih satu simpul sebagai akar, sehingga setiap simpul lain memiliki induk dan pohon menjadi sebuah hierarki. <b>Pohon biner</b> membolehkan setiap simpul memiliki paling banyak dua anak; pohon setinggi <i>h</i> memuat paling banyak ${t("2^{h+1} - 1")} simpul, itulah sebabnya pohon pencarian seimbang menemukan sebuah item di antara satu juta dalam sekitar 20 langkah.</p>`,
    cam: cam('trees'), lit: 'extra', look: {}, scene: 'trees',
    fig: "Sebuah pohon, dan satu sisi berlebih",
  },
  {
    kicker: '6.4', title: "Pohon merentang", sub: "Algoritma Kruskal",
    body: `
      <p class="lede"><b>Pohon merentang</b> dari graf terhubung adalah pohon yang memakai semua simpul dan sebagian sisi. Jika sisinya memiliki <b>bobot</b> (biaya, panjang), <b>pohon merentang minimum</b> adalah yang berbobot total paling kecil: cara termurah untuk menghubungkan semuanya, seperti memasang kabel di antara kota-kota.</p>
      <p><b>Algoritma Kruskal</b> (1956) bersifat rakus (greedy): urutkan sisi dari yang teringan sampai yang terberat, lalu ambil setiap sisi kecuali jika sisi itu menutup siklus dengan sisi-sisi yang sudah diambil. Berhenti setelah ${t("n - 1")} sisi.</p>
      ${tbl(['edge', 'weight', 'decision'], M.KRUSKAL.map(([k, ok]) => [nm(k), M.WE[k][2], ok ? 'take' : "lewati: menutup siklus"]))}
      <p>Pohon itu memakai ${M.MST.map(nm).join(', ')}, dengan bobot total ${M.MST_W}. Setelah lima sisi masuk, setiap sisi berikutnya menghubungkan dua simpul yang sudah terhubung, sehingga dilewati.</p>
      <p>Mengapa cara rakus berhasil di sini: untuk setiap cara membagi simpul menjadi dua kelompok, sisi teringan di antara kedua kelompok itu termasuk dalam suatu pohon merentang minimum (jika sebuah pohon memakai sisi penyeberang yang lebih berat, menukarnya dengan yang lebih ringan akan lebih murah). Kruskal hanya mengambil sisi seperti itu. <b>Algoritma Prim</b> sebaliknya menumbuhkan satu pohon dari simpul awal, selalu menambahkan sisi teringan yang keluar dari pohon itu, dan mencapai total yang sama.</p>`,
    cam: cam('mst'), lit: 'mstGraph', look: {}, scene: 'mst',
    fig: "Algoritma Kruskal",
  },
  {
    kicker: '6.5', title: "Lintasan terpendek", sub: "Algoritma Dijkstra",
    body: `
      <p class="lede">Pada graf berbobot yang sama, berapa rute terpendek dari A ke setiap simpul lain? <b>Algoritma Dijkstra</b> (1959) menjawabnya untuk graf mana pun dengan bobot tak negatif.</p>
      <p>Simpan jarak sementara untuk setiap simpul, 0 untuk A dan ∞ untuk sisanya. Berulang kali <b>tetapkan</b> simpul yang belum ditetapkan dengan jarak sementara terkecil, lalu perbarui tetangganya: jika melalui simpul itu lebih pendek, turunkan jarak mereka.</p>
      ${tbl(['settled', "jarak dari A", "lintasan terpendek"], M.DIJK.order.map(v => [W[v], M.DIJK.dist[v], M.pathTo(v).map(j => W[j]).join(' → ')]))}
      <p>Mengapa aman menetapkan simpul terdekat: rute lain ke simpul itu akan meninggalkan daerah yang sudah ditetapkan melalui simpul yang jaraknya paling sedikit sama jauh, dan bobot tidak boleh negatif, sehingga rute itu tidak lebih pendek.</p>
      <p>Pohon lintasan terpendek <b>bukan</b> pohon merentang minimum. Pohon itu memakai A–B (bobot 4) untuk mencapai B secara langsung, sedangkan pohon merentang memakai B–C (3), yang lebih murah bagi jaringan tetapi membuat B berjarak ${M.DIJK.dist[2] + 3} dari A, bukan ${M.DIJK.dist[1]}. Meminimalkan total dan meminimalkan setiap jarak adalah tujuan yang berbeda.</p>
      <p>Aplikasi peta, perutean internet (protokol OSPF menjalankan Dijkstra di setiap router), dan pencarian jalur dalam gim semuanya bertumpu pada gagasan ini.</p>`,
    cam: cam('dijkstra'), lit: 'dijGraph', look: {}, scene: 'dijkstra',
    fig: "Algoritma Dijkstra",
  },
  {
    kicker: '6.6', title: "Pewarnaan dan graf planar", sub: "V − E + F = 2",
    body: `
      <p class="lede"><b>Pewarnaan</b> memberi setiap simpul sebuah warna sehingga simpul yang bertetangga berbeda warna. Banyak warna paling sedikit yang cukup adalah <b>bilangan kromatik</b> ${t('\\chi(G)')}.</p>
      <p>Pewarnaan memodelkan konflik: ujian yang memiliki siswa yang sama harus ditaruh di slot waktu berbeda, dan menara radio yang berdekatan harus memakai frekuensi berbeda. Bilangan kromatik adalah banyak slot atau frekuensi paling sedikit yang dibutuhkan.</p>
      <p>Gambar mewarnai sebuah <b>roda</b>: lingkar berupa siklus dengan 5 simpul, dan sebuah pusat yang terhubung ke semuanya. Siklus ganjil tidak bisa berselang-seling dua warna, sehingga lingkar memerlukan 3; pusat bersentuhan dengan semuanya, sehingga memerlukan warna ke-4. ${t(`\\chi = ${M.CHROMATIC}`)}. Mewarnai satu simpul setiap kali dengan warna pertama yang cocok (metode <b>rakus</b>) kebetulan menemukan hasil ini di sini, tetapi secara umum metode itu bisa memakai lebih banyak warna daripada yang diperlukan.</p>
      <p>Graf <b>planar</b> jika dapat digambar tanpa sisi yang berpotongan. Graf itu lalu membagi bidang menjadi <b>muka</b> (termasuk bagian luar), dan untuk graf planar terhubung berlaku <b>rumus Euler</b>:</p>
      <div class="eq">${tex("V - E + F = 2")}</div>
      <p>Untuk roda: ${M.CV} − ${M.CEN} + ${M.CF} = ${M.CV - M.CEN + M.CF} (lima segitiga dan bagian luar). Sisi-sisi sebuah kubus memberi 8 − 12 + 6 = 2.</p>
      <p>Rumus Euler menunjukkan bahwa ${t('K_5')} dan ${t('K_{3,3}')} tidak planar. Dan <b>teorema empat warna</b> (Appel dan Haken, 1976, bukti besar pertama yang mengandalkan komputer) menyatakan bahwa setiap graf planar dapat diwarnai dengan paling banyak empat warna: setiap peta, diwarnai sehingga negara yang bertetangga berbeda warna.</p>`,
    cam: cam('color'), lit: 'colors', look: {}, scene: 'color',
    fig: "Empat warna untuk sebuah roda",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  bridges: { text: "Tujuh jembatan, satu sisi untuk masing-masing. Dua pasang jembatan menghubungkan daratan yang sama.", facts: () => [['bridges', M.BRIDGES.length]] },
  land: { text: "Empat daratan, satu simpul untuk masing-masing, diberi label derajatnya.", facts: () => M.LAND.map((l, i) => [l, M.KDEG[i]]) },
  hEdges: { text: "Sisi-sisi, ditambahkan satu per satu. Setiap sisi menambah 1 pada dua derajat.", facts: s => [['edges', M.reveal(at(s, 'degree'), 'degree', M.HE.length).k]] },
  hVerts: { text: "Simpul-simpul, diberi label derajatnya. Yang ganjil (merah) selalu berjumlah genap.", facts: () => [["jumlah derajat", M.HSUM], ['edges', M.HE.length]] },
  house: { text: "Rumah: sebuah persegi, kedua diagonal, dan sebuah atap. Digambar dalam satu goresan.", facts: () => [['edges', M.EE.length], ['path', M.WALK.map(([v]) => v).join('→')]] },
  houseVerts: { text: "Simpul-simpulnya. Tepat dua berderajat ganjil, sehingga lintasan Euler berjalan dari satu ke yang lain.", facts: () => [['degrees', M.EDEG.join(', ')]] },
  tree: { text: `Pohon dengan ${M.TN} simpul dan ${M.TE.length} sisi: terhubung, tanpa siklus, satu lintasan di antara setiap dua simpul.`, facts: () => [['edges', `${M.TN} − 1 = ${M.TE.length}`]] },
  extra: { text: "Satu sisi lagi: kedua ujungnya sudah dihubungkan oleh sebuah lintasan, sehingga sisi ini menutup siklus.", facts: () => [['cycle', '3 – 1 – 4 – 3']] },
  mstGraph: { text: "Algoritma Kruskal: sisi biru diambil; sisi merah dilewati karena akan menutup siklus.", facts: s => { const k = M.mstAt(at(s, 'mst')).k; return [["sisi yang ditinjau", k], ["bobot pohon", M.KRUSKAL.slice(0, k).filter(([, ok]) => ok).reduce((t2, [e]) => t2 + M.WE[e][2], 0)]]; } },
  dijGraph: { text: "Algoritma Dijkstra dari A: simpul biru sudah ditetapkan, dengan jarak akhirnya; sisi biru membentuk pohon lintasan terpendek.", facts: s => { const k = M.dijkAt(at(s, 'dijkstra')).k; return M.DIJK.order.slice(0, k).map(v => [W[v], M.DIJK.dist[v]]); } },
  wheel: { text: "Roda: siklus 5 dan sebuah pusat yang terhubung ke setiap simpul lingkar. Graf ini planar.", facts: () => [["V, E, F", `${M.CV}, ${M.CEN}, ${M.CF}`]] },
  colors: { text: "Pewarnaan yang sah dengan merah, biru, abu-abu, dan hitam: tidak ada sisi yang menghubungkan dua simpul berwarna sama.", facts: () => [['colors', M.CHROMATIC]] },
};

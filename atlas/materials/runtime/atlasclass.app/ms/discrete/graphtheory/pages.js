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
    kicker: "Bab 6", title: "Graf dan pokok", sub: "dots and lines, and what they model",
    body: `
      <p class="lede">In 1736 the city of Königsberg had seven bridges joining two river banks, an island and an eastern piece of land. Could a walk cross every bridge exactly once?</p>
      <p>Leonhard Euler saw that the shape of the city did not matter, only which land touched which bridge. He drew each land mass as a point and each bridge as a line between two points: a <b>graph</b>.</p>
      <p>Then he counted. A walk that enters a land mass must leave it, using two bridges each time it passes through, so every land mass except the start and the end needs an <b>even</b> number of bridges. In Königsberg the counts are ${M.KDEG.join(', ')}: all ${M.KODD} are odd. No such walk exists.</p>
      <p>That argument began graph theory. A graph ${t("G = (V, E)")} is a set of <b>vertices</b> and a set of <b>edges</b>, each joining two vertices. Graphs model road maps, social networks, the links of the web, circuits, molecules and the dependencies between tasks.</p>
      <p>This chapter covers degrees (6.1), Euler paths (6.2), trees (6.3), minimum spanning trees (6.4), shortest paths (6.5), and coloring and planar graphs (6.6).</p>`,
    cam: cam('open'), lit: 'land', look: {}, scene: 'open',
    fig: "The bridges of Königsberg",
  },
  {
    kicker: '6.1', title: "Degrees and the handshake lemma", sub: "every edge has two ends",
    body: `
      <p class="lede">The <b>degree</b> of a vertex, ${t('\\deg(v)')}, is the number of edges that meet it. Two vertices joined by an edge are <b>adjacent</b>.</p>
      <p><b>The handshake lemma.</b> In any graph,</p>
      <div class="eq">${tex("\\sum_{v \\in V} \\deg(v) = 2|E|")}</div>
      <p>since each edge adds 1 to the degree of each of its two ends. In the figure the edges arrive one at a time; the degree total always equals twice the number of edges, ending at ${M.HSUM} = 2 × ${M.HE.length}.</p>
      <p>A consequence: the number of odd-degree vertices is always <b>even</b> (here ${M.HDEG.filter(d => d % 2).length}). So at a party, the number of people who shook an odd number of hands is even.</p>
      <p>Some vocabulary. A <b>path</b> is a sequence of edges joining a sequence of distinct vertices; a <b>cycle</b> is a path that returns to its start. A graph is <b>connected</b> if every two vertices are joined by a path. The <b>complete graph</b> ${t('K_n')} has an edge between every pair: ${t('\\binom{n}{2}')} edges (Chapter 4’s handshakes). A graph is <b>bipartite</b> if its vertices split into two groups with every edge going between them; that happens exactly when it has no odd cycle.</p>
      <p>A computer stores a graph as an <b>adjacency list</b> (each vertex’s neighbors) or an <b>adjacency matrix</b> (a table with a 1 where two vertices are adjacent).</p>`,
    cam: cam('degree'), lit: 'hVerts', look: {}, scene: 'degree',
    fig: "Degrees add to twice the edges",
  },
  {
    kicker: '6.2', title: "Euler paths and circuits", sub: "every edge exactly once",
    body: `
      <p class="lede">Satu <b>laluan Euler</b> menggunakan setiap tepi graf tepat sekali. Satu <b>litar Euler</b> berbuat demikian dan berakhir di tempat ia bermula.</p>
      <p><b>Teorem Euler.</b> Graf bersambung mempunyai litar Euler jika dan hanya jika setiap bucu berdarjah genap. Ia mempunyai laluan Euler (tetapi bukan litar) jika dan hanya jika tepat dua bucu berdarjah ganjil, dan laluan itu mesti bermula di salah satu daripadanya dan berakhir di satu lagi.</p>
      <p>“Rumah” dalam rajah ialah segi empat sama dengan kedua-dua pepenjurunya dan sebuah bumbung. Darjahnya ialah ${M.EDEG.join(', ')}: tepat dua ganjil, iaitu bucu bawah. Jadi ia boleh dilukis dalam satu sapuan, bermula di satu bucu bawah dan berakhir di bucu bawah yang satu lagi. Pen mengesan satu laluan sedemikian:</p>
      <p>${M.WALK.map(([v]) => v).join(' → ')}</p>
      <p>Pembuktiannya bersifat membina. <b>Algoritma Hierholzer</b> (1873) berjalan sehingga tersangkut, yang hanya boleh berlaku di bucu akhir, kemudian menyambung lencongan melalui mana-mana tepi yang belum digunakan. Ia berjalan dalam masa berkadar dengan bilangan tepi.</p>
      <p>Satu <b>laluan Hamilton</b> pula melawat setiap <i>bucu</i> tepat sekali. Bunyinya serupa, tetapi tiada ujian mudah seperti ujian Euler yang diketahui: menentukan sama ada graf mempunyainya ialah NP-lengkap, dan mencari kitaran Hamilton yang terpendek ialah masalah jurujual kembara.</p>`,
    cam: cam('euler', { dy: 0.5 }), lit: 'house', look: {}, scene: 'euler',
    fig: "Satu sapuan",
  },
  {
    kicker: '6.3', title: "Pokok", sub: "bersambung, dan tiada kitaran",
    body: `
      <p class="lede">Satu <b>pokok</b> ialah graf bersambung tanpa kitaran. Salasilah keluarga, sistem fail, HTML sesebuah laman web dan pokok keputusan Bab 4 semuanya ialah pokok.</p>
      <p>Bagi graf dengan <i>n</i> bucu, yang berikut adalah setara:</p>
      <ul>
        <li>ia ialah pokok;</li>
        <li>setiap dua bucu disambungkan oleh tepat satu laluan;</li>
        <li>ia bersambung dan mempunyai tepat ${t("n - 1")} tepi;</li>
        <li>ia tiada kitaran dan mempunyai tepat ${t("n - 1")} tepi.</li>
      </ul>
      <p>Pokok dalam rajah mempunyai ${M.TN} bucu dan ${M.TE.length} tepi. Menambah mana-mana tepi antara dua bucunya mewujudkan kitaran, kerana kedua-duanya sudah disambungkan oleh satu laluan: tepi merah 3–4 menutup 3 – 1 – 4. Mengalihkan mana-mana tepi memutuskan sambungannya.</p>
      <p>Mengapa ${t("n - 1")}: pokok dengan sekurang-kurangnya dua bucu mempunyai satu <b>daun</b> (bucu berdarjah 1; ikuti laluan terpanjang hingga ke hujungnya). Buang daun itu dan tepinya, dan yang tinggal ialah pokok yang lebih kecil, jadi aruhan pada <i>n</i> memberi bilangannya.</p>
      <p>Satu <b>pokok berpunca</b> memilih satu bucu sebagai punca, yang memberi setiap bucu lain satu induk dan menjadikan pokok itu suatu hierarki. Satu <b>pokok perduaan</b> membenarkan setiap bucu mempunyai paling banyak dua anak; satu yang tingginya <i>h</i> memuatkan paling banyak ${t("2^{h+1} - 1")} bucu, itulah sebabnya pokok gelintaran seimbang menemui satu item antara sejuta dalam kira-kira 20 langkah.</p>`,
    cam: cam('trees'), lit: 'extra', look: {}, scene: 'trees',
    fig: "Satu pokok, dan satu tepi berlebihan",
  },
  {
    kicker: '6.4', title: "Pokok rentangan", sub: "Algoritma Kruskal",
    body: `
      <p class="lede">Satu <b>pokok rentangan</b> bagi graf bersambung ialah pokok yang menggunakan setiap bucu dan sebahagian tepi. Jika tepi mempunyai <b>pemberat</b> (kos, panjang), satu <b>pokok rentangan minimum</b> ialah yang berjumlah pemberat paling kecil: cara termurah untuk menyambungkan semuanya, seperti memasang kabel antara pekan.</p>
      <p><b>Algoritma Kruskal</b> (1956) bersifat tamak: susun tepi daripada yang teringan kepada yang terberat, dan ambil setiap satu kecuali jika ia menutup kitaran dengan tepi yang sudah diambil. Berhenti selepas ${t("n - 1")} tepi.</p>
      ${tbl(['edge', 'weight', 'decision'], M.KRUSKAL.map(([k, ok]) => [nm(k), M.WE[k][2], ok ? 'take' : "langkau: menutup kitaran"]))}
      <p>Pokok itu menggunakan ${M.MST.map(nm).join(', ')}, dengan jumlah pemberat ${M.MST_W}. Apabila lima tepi sudah masuk, setiap tepi seterusnya menyambungkan dua bucu yang sudah bersambung, jadi ia dilangkau.</p>
      <p>Mengapa kaedah tamak berfungsi di sini: bagi sebarang cara membahagikan bucu kepada dua kumpulan, tepi teringan antara kumpulan itu tergolong dalam sesetengah pokok rentangan minimum (jika sesebuah pokok menggunakan tepi silang yang lebih berat, menukarnya dengan yang lebih ringan akan menelan kos lebih rendah). Kruskal hanya mengambil tepi sedemikian. <b>Algoritma Prim</b> pula menumbuhkan satu pokok daripada bucu permulaan, sentiasa menambah tepi teringan yang keluar daripadanya, dan mencapai jumlah yang sama.</p>`,
    cam: cam('mst'), lit: 'mstGraph', look: {}, scene: 'mst',
    fig: "Algoritma Kruskal",
  },
  {
    kicker: '6.5', title: "Laluan terpendek", sub: "Algoritma Dijkstra",
    body: `
      <p class="lede">Pada graf berpemberat yang sama, apakah laluan terpendek daripada A ke setiap bucu lain? <b>Algoritma Dijkstra</b> (1959) menjawabnya bagi sebarang graf dengan pemberat bukan negatif.</p>
      <p>Simpan jarak sementara bagi setiap bucu, 0 untuk A dan ∞ untuk yang lain. Berulang kali <b>tetapkan</b> bucu yang belum ditetapkan dengan jarak sementara terkecil, kemudian kemas kini jirannya: jika melaluinya lebih pendek, rendahkan jarak mereka.</p>
      ${tbl(['settled', "jarak daripada A", "laluan terpendek"], M.DIJK.order.map(v => [W[v], M.DIJK.dist[v], M.pathTo(v).map(j => W[j]).join(' → ')]))}
      <p>Mengapa selamat menetapkan bucu yang terdekat: sebarang laluan lain kepadanya akan meninggalkan kawasan yang telah ditetapkan melalui bucu yang sekurang-kurangnya sama jauh, dan pemberat tidak boleh negatif, jadi laluan itu tidak lebih pendek.</p>
      <p>Pokok laluan terpendek <b>bukan</b> pokok rentangan minimum. Ia menggunakan A–B (pemberat 4) untuk sampai ke B secara langsung, sedangkan pokok rentangan menggunakan B–C (3), yang lebih murah bagi rangkaian tetapi menjadikan B berjarak ${M.DIJK.dist[2] + 3} daripada A dan bukan ${M.DIJK.dist[1]}. Meminimumkan jumlah dan meminimumkan setiap jarak ialah matlamat yang berbeza.</p>
      <p>Aplikasi peta, penghalaan internet (protokol OSPF menjalankan Dijkstra pada setiap penghala) dan pencarian laluan dalam permainan semuanya bergantung pada idea ini.</p>`,
    cam: cam('dijkstra'), lit: 'dijGraph', look: {}, scene: 'dijkstra',
    fig: "Algoritma Dijkstra",
  },
  {
    kicker: '6.6', title: "Pewarnaan dan graf satah", sub: "V − E + F = 2",
    body: `
      <p class="lede">Satu <b>pewarnaan</b> memberi setiap bucu satu warna supaya bucu bersebelahan berbeza. Bilangan warna paling sedikit yang berjaya ialah <b>nombor kromatik</b> ${t('\\chi(G)')}.</p>
      <p>Pewarnaan memodelkan konflik: peperiksaan yang berkongsi seorang pelajar mesti diletakkan dalam slot masa yang berbeza, dan menara radio yang berdekatan mesti menggunakan frekuensi yang berbeza. Nombor kromatik ialah bilangan slot atau frekuensi paling sedikit yang diperlukan.</p>
      <p>Rajah mewarnakan satu <b>roda</b>: bibir roda berupa kitaran 5 bucu, dan satu hab yang bersambung kepada kesemuanya. Kitaran ganjil tidak boleh berselang-seli dua warna, jadi bibir itu memerlukan 3; hab menyentuh kesemuanya, jadi ia memerlukan warna ke-4. ${t(`\\chi = ${M.CHROMATIC}`)}. Mewarna satu bucu pada satu masa dengan warna pertama yang sesuai (kaedah <b>tamak</b>) kebetulan menemui jawapan ini di sini, tetapi secara amnya ia boleh menggunakan lebih banyak warna daripada yang perlu.</p>
      <p>Satu graf ialah <b>satah</b> jika ia boleh dilukis tanpa tepi yang bersilang. Kemudian ia membahagikan satah kepada <b>muka</b> (termasuk bahagian luar), dan bagi graf satah bersambung, <b>rumus Euler</b> berlaku:</p>
      <div class="eq">${tex("V - E + F = 2")}</div>
      <p>Bagi roda itu: ${M.CV} − ${M.CEN} + ${M.CF} = ${M.CV - M.CEN + M.CF} (lima segi tiga dan bahagian luar). Tepi sebuah kubus memberi 8 − 12 + 6 = 2.</p>
      <p>Rumus Euler menunjukkan bahawa ${t('K_5')} dan ${t('K_{3,3}')} bukan graf satah. Dan <b>teorem empat warna</b> (Appel dan Haken, 1976, pembuktian utama pertama yang bergantung pada komputer) menyatakan bahawa setiap graf satah boleh diwarnakan dengan paling banyak empat warna: setiap peta, diwarnakan supaya negara yang berjiran berbeza.</p>`,
    cam: cam('color'), lit: 'colors', look: {}, scene: 'color',
    fig: "Empat warna untuk sebuah roda",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  bridges: { text: "Tujuh jambatan, satu tepi bagi setiap satu. Dua pasang jambatan menyambungkan bidang tanah yang sama.", facts: () => [['bridges', M.BRIDGES.length]] },
  land: { text: "Empat bidang tanah, satu bucu bagi setiap satu, dilabel dengan darjahnya.", facts: () => M.LAND.map((l, i) => [l, M.KDEG[i]]) },
  hEdges: { text: "Tepi, ditambah satu demi satu. Setiap satu menambah 1 kepada dua darjah.", facts: s => [['edges', M.reveal(at(s, 'degree'), 'degree', M.HE.length).k]] },
  hVerts: { text: "Bucu, dilabel dengan darjahnya. Yang ganjil (merah) sentiasa berbilangan genap.", facts: () => [["jumlah darjah", M.HSUM], ['edges', M.HE.length]] },
  house: { text: "Rumah: segi empat sama, kedua-dua pepenjuru dan sebuah bumbung. Dikesan dalam satu sapuan.", facts: () => [['edges', M.EE.length], ['path', M.WALK.map(([v]) => v).join('→')]] },
  houseVerts: { text: "Bucunya. Tepat dua berdarjah ganjil, jadi laluan Euler berjalan daripada satu ke satu lagi.", facts: () => [['degrees', M.EDEG.join(', ')]] },
  tree: { text: `Pokok dengan ${M.TN} bucu dan ${M.TE.length} tepi: bersambung, tiada kitaran, satu laluan antara mana-mana dua bucu.`, facts: () => [['edges', `${M.TN} − 1 = ${M.TE.length}`]] },
  extra: { text: "Satu tepi lagi: hujungnya sudah disambungkan oleh satu laluan, jadi ia menutup kitaran.", facts: () => [['cycle', '3 – 1 – 4 – 3']] },
  mstGraph: { text: "Algoritma Kruskal: tepi biru diambil; tepi merah dilangkau kerana ia akan menutup kitaran.", facts: s => { const k = M.mstAt(at(s, 'mst')).k; return [["tepi yang dipertimbangkan", k], ["pemberat pokok", M.KRUSKAL.slice(0, k).filter(([, ok]) => ok).reduce((t2, [e]) => t2 + M.WE[e][2], 0)]]; } },
  dijGraph: { text: "Algoritma Dijkstra daripada A: bucu biru telah ditetapkan, dengan jarak akhirnya; tepi biru membentuk pokok laluan terpendek.", facts: s => { const k = M.dijkAt(at(s, 'dijkstra')).k; return M.DIJK.order.slice(0, k).map(v => [W[v], M.DIJK.dist[v]]); } },
  wheel: { text: "Satu roda: kitaran 5 dan satu hab yang bersambung kepada setiap bucu bibir. Ia graf satah.", facts: () => [["V, E, F", `${M.CV}, ${M.CEN}, ${M.CF}`]] },
  colors: { text: "Pewarnaan wajar dengan merah, biru, kelabu dan hitam: tiada tepi yang menyambungkan dua bucu berwarna sama.", facts: () => [['colors', M.CHROMATIC]] },
};

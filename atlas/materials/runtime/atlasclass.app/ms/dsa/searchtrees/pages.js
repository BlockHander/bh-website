// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const tw = n => (n - 1) * M.DX;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Pokok dan tumpukan", sub: "hierarki yang menyimpan data dalam tertib",
    body: `
      <p class="lede"><b>Pokok carian binari</b> menyimpan kunci dalam tertib supaya pencarian seperti carian binari: pada setiap nod, kunci yang dicari sama ada di sini, atau lebih kecil (pergi ke kiri), atau lebih besar (pergi ke kanan).</p>
      ${pre(M.SEARCH)}
      <p>Rajah memegang ${list(M.KEYS)}. Mencari ${M.FIND_K} membandingkannya dengan ${M.FIND.path.join(', ')}: ${M.FIND.path.length} perbandingan dalam pokok yang mempunyai ${M.KEYS.length} kunci. Kos carian ialah panjang satu laluan dari punca ke daun, iaitu <b>ketinggian</b> pokok, bukan saiznya.</p>
      <p>Tidak seperti jadual cincang, pokok carian juga menjawab soalan tentang tertib: kunci terkecil, kunci seterusnya selepas x, setiap kunci antara a dan b.</p>
      <p>Bab ini merangkumi kosa kata pokok (4.1) dan lintasannya (4.2), pokok carian binari (4.3–4.4), mengekalkannya seimbang (4.5), dan pokok yang berbeza untuk tugas yang berbeza, iaitu <b>tumpukan</b> di sebalik baris gilir keutamaan (4.6–4.7).</p>
`,
    cam: cam([ST.cover, -1.9, 0], 29), lit: 'tvTree', look: { p: 0 }, scene: 'cover',
    fig: "Mencari dalam pokok carian binari",
  },
  {
    kicker: '4.1', title: "Pokok", sub: "punca, anak, daun, kedalaman dan ketinggian",
    body: `
      <p class="lede"><b>Pokok</b> ialah satu set <b>nod</b> yang disambung oleh tepi, dengan satu nod, iaitu <b>punca</b>, di atas, dan tepat satu laluan dari punca ke setiap nod. Dalam <b>pokok binari</b>, setiap nod mempunyai paling banyak dua <b>anak</b>, kiri dan kanan.</p>
      <p>Nod tanpa anak ialah <b>daun</b>: dalam rajah, ${M.LEAVES.join(', ')}. <b>Kedalaman</b> sesuatu nod ialah bilangan tepi dari punca kepadanya (punca mempunyai kedalaman 0); <b>ketinggian</b> pokok ialah kedalaman terbesar, di sini ${M.H}. Nod bersama keturunannya membentuk <b>subpokok</b>.</p>
      <p>Kedalaman d memuatkan paling banyak 2<sup>d</sup> nod, jadi pokok binari berketinggian h mempunyai paling banyak 2<sup>h+1</sup> − 1 nod, dan pokok binari berisi n nod mempunyai ketinggian sekurang-kurangnya ⌊log₂ n⌋. Bagi ${M.N_NODES} kunci ini minimum itu ialah ${M.minHeight(M.N_NODES)}; pokok ini mencapai ${M.H}. Pada hujung yang bertentangan, pokok boleh menjadi satu laluan tunggal, ketinggian n − 1.</p>
      <p>Pokok memodelkan setiap hierarki: folder pada cakera, HTML sesuatu halaman web, ungkapan seperti (2 + 3) × 4, carta organisasi syarikat. Dalam kod, nod ialah objek dengan satu kunci dan dua penuding anak, sama seperti nod senarai terpaut mempunyai satu.</p>
`,
    cam: cam([ST.terms + 0.3, 0.4, 0], 34), lit: 'tmTree', look: { p: 1 }, scene: 'terms',
    fig: "Kedalaman demi kedalaman, kemudian daun",
  },
  {
    kicker: '4.2', title: "Lintasan", sub: "melawat setiap nod sekali",
    body: `
      <p class="lede"><b>Lintasan</b> melawat setiap nod pokok sekali. Tiga tertib kedalaman pertama hanya berbeza pada bila nod dilawati berbanding subpokoknya:</p>
      <table class="data"><tr><th>tertib</th><th>peraturan</th><th>pada pokok dalam rajah</th></tr>
        <tr><td>pratertib</td><td>nod, kiri, kanan</td><td>${M.ORDERS.pre.join(' ')}</td></tr>
        <tr><td>tertib-dalam</td><td>kiri, nod, kanan</td><td>${M.ORDERS.in.join(' ')}</td></tr>
        <tr><td>pascatertib</td><td>kiri, kanan, nod</td><td>${M.ORDERS.post.join(' ')}</td></tr>
        <tr><td>tertib aras</td><td>kedalaman 0, kemudian 1, kemudian 2 …</td><td>${M.ORDERS.level.join(' ')}</td></tr></table>
      ${pre(M.INORDER)}
      <p>Rajah menjalankan lintasan tertib-dalam. Pada pokok carian binari, ia menyenaraikan kunci dalam <b>tertib terisih</b>: segala-galanya di kiri nod adalah lebih kecil dan dilawati dahulu. Setiap nod dilawati sekali dan setiap panggilan melakukan kerja malar selain dua panggilan rekursifnya, jadi setiap lintasan ialah <b>Θ(n)</b>.</p>
      <p>Pratertib menyalin pokok (induk sebelum anak-anaknya); pascatertib memadamnya atau menilai pokok ungkapan (anak-anak sebelum induk). Tertib aras menggunakan baris gilir dan bukan rekursi: ia ialah carian jarak pertama (Bab 6) pada pokok.</p>
`,
    cam: cam([ST.trav + 2.2, 0.6, 0], 36), lit: 'trOut', look: { p: 2 }, scene: 'trav',
    fig: "Lintasan tertib-dalam, nod demi nod",
  },
  {
    kicker: '4.3', title: "Pokok carian binari", sub: "cari dan sisip dalam O(h)",
    body: `
      <p class="lede"><b>Pokok carian binari</b> (BST) ialah pokok binari yang, bagi setiap nod, setiap kunci dalam subpokok kirinya adalah lebih kecil dan setiap kunci dalam subpokok kanannya adalah lebih besar. (Kunci yang sama pergi ke satu sisi tetap, atau tidak dibenarkan.)</p>
      ${pre(M.INSERT)}
      <p>Penyisipan menjalankan carian, dan meletakkan kunci baharu di tempat carian itu keluar daripada pokok, sebagai daun. Rajah menyisip ${M.INS_KEYS.join(', ')} dalam tertib itu. Yang terakhir, ${M.INS_KEYS.at(-1)}, dibandingkan dengan ${M.INS_PATHS.at(-1).slice(0, -1).join(', ')} dan menjadi anak kiri ${M.INS_PATHS.at(-1).at(-2)}.</p>
      <p>Cari, sisip, minimum (terus ke kiri), maksimum (terus ke kanan) dan pengganti semuanya mengikut satu laluan ke bawah, jadi setiap satu berharga <b>O(h)</b> untuk pokok berketinggian h. Pokok ini mempunyai ketinggian ${M.height(M.INS_TREE)}.</p>
      <p>Bentuknya bergantung pada tertib penyisipan. Kunci yang sama yang disisip dalam tertib berbeza memberikan pokok yang berbeza, dan jika disisip dalam tertib terisih ia memberikan satu laluan tunggal (4.5).</p>
`,
    cam: cam([ST.insert, -1.9, 0], 29), lit: 'inTree', look: { p: 3 }, scene: 'insert',
    fig: "Membina BST, satu sisipan pada satu masa",
  },
  {
    kicker: '4.4', title: "Memadam daripada BST", sub: "tiga kes",
    body: `
      <p class="lede">Memadam kunci mesti meninggalkan BST yang sah. Terdapat tiga kes, mengikut bilangan anak yang dimiliki nod:</p>
      <p><b>Tiada anak</b> (daun): buangkannya. <b>Satu anak</b>: anak itu mengambil tempat nod di bawah induknya.</p>
      <p><b>Dua anak</b>: gantikan kunci nod dengan <b>penggantinya</b>, kunci terkecil dalam subpokok kanannya, yang ditemui dengan pergi ke kanan sekali dan kemudian ke kiri sejauh mungkin. Pengganti tidak mempunyai anak kiri, jadi membuangnya daripada tempat lamanya ialah salah satu kes yang mudah.</p>
      <p>Rajah memadam ${M.DEL_K}, punca, daripada ${list(M.DEL_KEYS)}. Penggantinya ialah ${M.DEL.succ}. ${M.DEL.succ} naik ke punca, dan anak kanan ${M.DEL.succ} mengambil tempat lama ${M.DEL.succ} sebagai anak kiri ${M.DEL.succParent}. Lintasan tertib-dalam masih memberikan tertib terisih: ${M.inorder(M.DEL.T).join(', ')}.</p>
      <p>Pendahulu (kunci terbesar dalam subpokok kiri) berfungsi sama baiknya. Setiap kes melakukan kerja O(h): satu laluan ke bawah untuk mencari nod, dan satu lagi untuk mencari penggantinya.</p>
`,
    cam: cam([ST.del, -0.8, 0], 27), lit: 'dlTree', look: { p: 4 }, scene: 'del',
    fig: "Memadam nod dengan dua anak",
  },
  {
    kicker: '4.5', title: "Pokok seimbang", sub: "mengekalkan ketinggian secara logaritma",
    body: `
      <p class="lede">BST hanya sepantas kependekannya. Sisip ${M.SORTED.join(', ')} dalam tertib terisih dan setiap kunci pergi ke kanan: pokok itu menjadi satu laluan berketinggian ${M.height(M.CHAIN)}, dan carian ialah Θ(n), senarai terpaut. Disisip sebagai 4, 2, 6, 1, 3, 5, 7, kunci yang sama memberikan ketinggian ${M.height(M.BALANCED)}.</p>
      <p>BST <b>imbang kendiri</b> membaiki bentuknya selepas setiap sisipan dan pemadaman, menjamin ketinggian <b>O(log n)</b>, jadi setiap operasi ialah O(log n) dalam kes terburuk. Alatnya ialah <b>putaran</b>, yang mengubah pasangan induk–anak sambil mengekalkan tertib-dalam:</p>
      ${pre(M.ROTATE)}
      <p>Rajah menyisip ${M.ROT_KEYS.join(', ')}, membentuk satu laluan; satu putaran kiri pada 10 mengangkat 20 ke punca dengan 10 dan 30 sebagai anak. Ketinggian menurun dari 2 kepada 1, dan tertib-dalam masih 10, 20, 30.</p>
      <p><b>Pokok AVL</b> mengekalkan ketinggian kedua-dua subpokok setiap nod dalam lingkungan 1 antara satu sama lain; ketinggiannya paling tinggi kira-kira 1.44 log₂(n + 2). <b>Pokok merah-hitam</b> mewarnakan nod dan mengekalkan setiap laluan punca ke daun dalam faktor 2 daripada yang lain: ketinggian paling tinggi 2 log₂(n + 1). Untuk sejuta kunci, batas itu ialah ${Math.floor(M.avlBound(1e6))} dan ${Math.floor(M.rbBound(1e6))} aras. TreeMap Java dan std::map C++ ialah pokok merah-hitam. <b>Pokok-B</b>, dengan banyak kunci bagi setiap nod, mengekalkan pangkalan data dan sistem fail agar cetek pada cakera.</p>
`,
    cam: cam([ST.balance + 0.6, 0.4, 0], 22), lit: 'blTree', look: { p: 5 }, scene: 'balance',
    fig: "Putaran kiri memulihkan keseimbangan",
  },
  {
    kicker: '4.6', title: "Tumpukan binari", sub: "pokok lengkap yang disimpan dalam tatasusunan",
    body: `
      <p class="lede"><b>Tumpukan-min</b> ialah pokok binari dengan dua sifat. <b>Bentuk:</b> ia lengkap, setiap aras penuh kecuali mungkin yang terakhir, yang terisi dari kiri. <b>Tertib:</b> setiap induk kurang daripada atau sama dengan anak-anaknya, jadi minimum berada pada punca. (Tumpukan-maks membalikkan tertib itu.)</p>
      <p>Kelengkapan membolehkan tumpukan berada dalam tatasusunan biasa tanpa penuding: punca pada indeks 0, dan anak indeks i pada <b>2i + 1</b> dan <b>2i + 2</b>, induknya pada <b>(i − 1) // 2</b>. Rajah menunjukkan tumpukan ${list(M.HEAP)} dalam kedua-dua cara.</p>
      ${pre(M.PUSH_CODE)}
      <p>Untuk <b>push</b>, tambah nilai baharu di hujung (tempat kosong seterusnya pada aras bawah), kemudian <b>naikkan</b> ia: tukar dengan induknya selagi induk lebih besar. Menolak ${M.HEAP_PUSH} mengambil ${M.PUSHED.swaps.length} pertukaran, sehingga ke punca, menghasilkan ${list(M.PUSHED.a)}.</p>
      <p>Pokok lengkap berisi n nod mempunyai ketinggian ⌊log₂ n⌋, jadi push ialah <b>O(log n)</b>. Tumpukan tidak terisih, hanya tersusun sepanjang setiap laluan: 9 berada di atas 12 dan 10, namun lebih besar daripada 3 dan 4 pada cabang yang lain.</p>
`,
    cam: cam([ST.heap, -0.2, 0], 26), lit: 'hpArr', look: { p: 6 }, scene: 'heap',
    fig: "Menolak ke dalam tumpukan: naikkan",
  },
  {
    kicker: '4.7', title: "Baris gilir keutamaan", sub: "keluarkan minimum, turunkan",
    body: `
      <p class="lede"><b>Baris gilir keutamaan</b> memegang item dengan keutamaan dan sentiasa memulangkan yang paling mendesak dahulu: push, dan pop minimum. Tumpukan binari melakukan kedua-duanya dalam O(log n), dan mengintai minimum dalam O(1).</p>
      ${pre(M.POP_CODE)}
      <p>Untuk <b>pop</b>, ambil punca, pindahkan unsur terakhir ke tempatnya, dan <b>turunkan</b> ia: tukar dengan anak yang lebih kecil selagi anak itu lebih kecil. Daripada ${list(M.PUSHED.a)}, pop memulangkan ${M.POPPED.top}; ${M.PUSHED.a.at(-1)} berpindah ke punca dan tenggelam ${M.POPPED.swaps.length} aras, meninggalkan ${list(M.POPPED.a)}.</p>
      <p><b>Heapify.</b> Membina tumpukan daripada n nilai dengan n push berharga O(n log n), tetapi menurunkan setiap nod bukan daun dari yang terakhir kembali ke punca hanya berharga <b>O(n)</b>: kebanyakan nod berhampiran bahagian bawah dan hanya tenggelam satu atau dua aras. ${list(M.HEAPIFY_IN)} menjadi ${list(M.HEAPIFIED.a)} dalam ${M.HEAPIFIED.swaps} pertukaran.</p>
      <p>Baris gilir keutamaan menjadualkan proses, menggabungkan fail terisih, dan menjalankan algoritma Dijkstra dan Prim (Bab 6). Modul heapq dalam Python tepat sekali tumpukan-min berasaskan tatasusunan ini. Mengeluarkan setiap unsur secara bergilir mengisihnya: <b>isihan tumpukan</b> (Bab 5).</p>
`,
    cam: cam([ST.pq, -0.2, 0], 26), lit: 'pqTree', look: { p: 7 }, scene: 'pq',
    fig: "Mengeluarkan minimum: turunkan",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  tvTree: { text: `BST dengan ${M.KEYS.length} kunci. Carian mengikut satu laluan (merah) dari punca.`, facts: () => [["cari", M.FIND_K], ['path', M.FIND.path.join(' → ')], ['height', M.H]] },
  tmTree: { text: "Nod pada setiap kedalaman (merah), kemudian daun (biru), yang tidak mempunyai anak.", facts: () => [['nodes', M.N_NODES], ['height', M.H], ['leaves', M.LEAVES.length], ["ketinggian paling kecil yang mungkin", M.minHeight(M.N_NODES)]] },
  trTree: { text: "Tertib-dalam: segala-galanya di kiri nod, kemudian nod itu, kemudian segala-galanya di kanannya.", facts: nowFacts('trav') },
  trOut: { text: "Kunci mengikut tertib ia dilawati: terisih, kerana pokok itu ialah BST.", facts: () => [['in-order', M.ORDERS.in.join(' ')], ['preorder', M.ORDERS.pre.join(' ')], ['postorder', M.ORDERS.post.join(' ')]] },
  inTree: { text: "Setiap kunci baharu (biru) mengikut laluan carian (merah) dan menjadi daun di tempat ia keluar daripada pokok.", facts: nowFacts('insert') },
  dlTree: { text: `${M.DEL_K} mempunyai dua anak, jadi penggantinya ${M.DEL.succ} mengambil tempatnya.`, facts: nowFacts('del') },
  blTree: { text: "Putaran kiri: anak kanan naik, punca lama menjadi anak kirinya, dan tertib-dalam dikekalkan.", facts: nowFacts('balance') },
  hpTree: { text: "Tumpukan sebagai pokok: setiap induk ≤ anak-anaknya. Kunci baharu naik sehingga induknya lebih kecil.", facts: nowFacts('heap') },
  hpArr: { text: "Tumpukan yang sama sebagai tatasusunan, aras demi aras. Induk bagi i: (i − 1) // 2.", facts: () => [['before', list(M.HEAP)], ["selepas push", list(M.PUSHED.a)]] },
  pqTree: { text: "Pop: punca keluar, unsur terakhir menggantikannya dan turun melepasi anaknya yang lebih kecil.", facts: nowFacts('pq') },
  pqArr: { text: "Tatasusunan selepas pop.", facts: () => [['popped', M.POPPED.top], ['after', list(M.POPPED.a)]] },
};

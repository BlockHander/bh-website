// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const arrow = a => a.join(' → ') + " → None";
const RING_DESC = M.RING_OPS.map(o => o === 'd' ? 'dequeue' : `enqueue ${o}`).join(', ');

export const PAGES = [
  {
    kicker: "Bab 2", title: "Senarai, tindanan dan baris gilir", sub: "tatasusunan, senarai terpaut, dan dua disiplin",
    body: `
      <p class="lede"><b>Struktur data</b> ialah cara menyusun data dalam memori supaya sesetengah operasi menjadi murah. Dua susunan asas bagi suatu jujukan ialah <b>tatasusunan</b>, satu blok bersebelahan, dan <b>senarai terpaut</b>, nod berasingan yang masing-masing menuding ke yang seterusnya.</p>
      <p>Rajah ialah senarai terpaut, ${arrow(M.COVER_VALS)}. Untuk menyisip ${M.COVER_NEW} selepas ${M.COVER_VALS[M.COVER_AFTER]}, buat satu nod, tuding ia pada pengganti ${M.COVER_VALS[M.COVER_AFTER]}, kemudian tuding ${M.COVER_VALS[M.COVER_AFTER]} padanya:</p>
      ${pre(M.SPLICE)}
      <p>Dua penuding berubah, sepanjang mana pun senarai itu: <b>O(1)</b>. Tertib dua penugasan itu penting: jika dilakukan sebaliknya, prev.next sudah menuding pada nod baharu dan baki senarai akan hilang.</p>
      <p>Bab ini membandingkan kedua-dua susunan (2.1–2.3), kemudian membina dua jujukan terhad di atasnya: <b>tindanan</b> (2.4) dan <b>baris gilir</b> (2.5), dan berakhir dengan cara memilih (2.6).</p>
`,
    cam: cam([ST.cover - 0.5, -0.9, 0], 30), lit: 'cvNew', look: { p: 0 }, scene: 'cover',
    fig: "Menyisip nod ke dalam senarai terpaut",
  },
  {
    kicker: '2.1', title: "Tatasusunan", sub: "satu blok: pantas diindeks, perlahan untuk disisip",
    body: `
      <p class="lede"><b>Tatasusunan</b> menyimpan unsurnya bersebelahan dalam satu blok memori. Unsur i berada pada alamat <b>base + i × size</b>, jadi mencapai mana-mana indeks ialah satu pendaraban dan satu penambahan: <b>capaian rawak O(1)</b>.</p>
      <p>Dalam rajah setiap nilai mengambil ${M.ADDR.size} bait dan blok bermula pada alamat hipotesis ${M.ADDR.base}, jadi a[${M.ARR_AT}] berada pada ${M.addr(M.ARR_AT)} dan a[${M.ARR.length - 1}] pada ${M.addr(M.ARR.length - 1)}. Bersebelahan juga menjadikan tatasusunan pantas dalam amalan: jiran berkongsi baris cache.</p>
      ${pre(M.INSERT)}
      <p>Harganya ialah penyisipan. Untuk meletakkan ${M.ARR_V} pada indeks ${M.ARR_AT}, setiap unsur dari situ hingga hujung bergerak satu slot ke kanan, yang terakhir dahulu supaya tiada yang tertimpa: ${M.ARR_RUN.moves} anjakan di sini, menghasilkan ${list(M.ARR_RUN.a)}. Menyisip pada indeks i bagi n unsur menganjak n − i daripadanya, jadi menyisip atau memadam berhampiran hadapan ialah <b>Θ(n)</b>. Menambah di hujung tidak menganjak apa-apa.</p>
      <p>Apabila blok penuh, <b>tatasusunan dinamik</b> memperuntukkan blok dua kali ganda saiz dan menyalin (1.7), yang mengekalkan append sebagai O(1) teramortisasi.</p>
`,
    cam: cam([ST.array, 0, 0], 26), lit: 'arBlock', look: { p: 1 }, scene: 'array',
    fig: "Menyisip ke dalam tatasusunan menganjak yang lain",
  },
  {
    kicker: '2.2', title: "Senarai terpaut tunggal", sub: "nod dan penuding next",
    body: `
      <p class="lede"><b>Senarai terpaut tunggal</b> ialah rantai <b>nod</b>. Setiap nod memegang satu nilai dan penuding <b>next</b> kepada nod berikutnya; yang terakhir menuding ke None. Senarai itu sendiri hanyalah penuding kepada nod pertama, iaitu <b>kepala</b> (head).</p>
      ${pre(M.FIND)}
      <p>Tiada aritmetik alamat: satu-satunya cara ke nod ke-k ialah mengikut k penuding dari kepala. Mencari ${M.LL_FIND} dalam ${arrow(M.LL)} melawat ${M.FIND_STEPS} nod. Capaian mengikut kedudukan, dan carian, ialah <b>Θ(n)</b> dalam kes terburuk.</p>
      ${pre(M.PUSH_FRONT)}
      <p>Apa yang dilakukan dengan baik oleh senarai terpaut ialah mengubah bentuk. Menolak ${M.LL_PUSH} di hadapan mencipta satu nod dan menggerakkan head: <b>O(1)</b>, tanpa apa-apa dianjak. Menyisip selepas nod yang sudah anda pegang juga O(1), seperti pada halaman pertama bab ini. Setiap nod memerlukan memori untuk penudingnya, dan nod yang bertaburan dalam memori lebih perlahan disusuri daripada blok tatasusunan.</p>
`,
    cam: cam([ST.walk + 1.0, -1.2, 0], 38), lit: 'wkList', look: { p: 2 }, scene: 'walk',
    fig: "Menyusuri senarai terpaut, kemudian menolak di hadapan",
  },
  {
    kicker: '2.3', title: "Memadam, dan senarai terpaut dua hala", sub: "nod sebelumnya yang berubah",
    body: `
      <p class="lede">Untuk memadam nod daripada senarai terpaut tunggal, ubah penuding <b>next</b> bagi nod <b>sebelumnya</b> supaya melangkaunya.</p>
      ${pre(M.REMOVE)}
      <p>Membuang ${M.DEL_V} daripada ${arrow(M.DEL)}: prev berjalan sehingga prev.next memegang ${M.DEL_V}, kemudian prev.next = prev.next.next. Tiada lagi yang menuding pada nod yang dibuang, dan pengumpul sampah Python menuntutnya semula. Memadam kepala ialah kes khas: kepala baharu ialah head.next.</p>
      <p>Dua penambahbaikan menghapuskan kebanyakan kes khas:</p>
      <p><b>Senarai terpaut dua hala.</b> Setiap nod juga mempunyai penuding <b>prev</b>. Diberikan satu nod, ia boleh menyahpautkan dirinya dalam O(1): node.prev.next = node.next dan node.next.prev = node.prev, tanpa perlu berjalan untuk mencari nod sebelumnya. Penuding ekor menjadikan penambahan O(1) juga. collections.deque dalam Python dan LinkedList dalam Java ialah senarai terpaut dua hala.</p>
      <p><b>Pengawal.</b> Nod olok-olok sebelum nod sebenar yang pertama (dan, dalam senarai terpaut dua hala, selepas yang terakhir) bermakna setiap nod sebenar mempunyai jiran pada setiap sisi, jadi menyisip atau memadam di hujung tidak memerlukan kod khas.</p>
`,
    cam: cam([ST.del + 0.2, -2.6, 0], 31), lit: 'dlList', look: { p: 3 }, scene: 'del',
    fig: "Menyahpaut nod",
  },
  {
    kicker: '2.4', title: "Tindanan", sub: "masuk terakhir, keluar dahulu",
    body: `
      <p class="lede"><b>Tindanan</b> hanya membenarkan perubahan pada satu hujung, iaitu <b>puncak</b>: <b>push</b> menambah unsur di situ dan <b>pop</b> membuang unsur yang paling baru ditolak. Masuk terakhir, keluar dahulu (<b>LIFO</b>). Kedua-duanya O(1) pada tatasusunan dinamik (push dan pop di hujung) atau pada senarai terpaut (di kepala).</p>
      ${pre(M.MATCH)}
      <p>Menyemak tanda kurung ialah tugas klasik tindanan: pembuka mesti ditutup oleh penutup yang sepadan, yang terbaru dahulu. Untuk ${C(`"${M.BRACKETS}"`)} setiap pembuka ditolak dan setiap penutup mengeluarkan pasangannya; tindanan tidak pernah lebih dalam daripada ${M.BAL.maxDepth} dan berakhir kosong, jadi ia seimbang. ${C(`"${M.BRACKETS_BAD}"`)} gagal: ${C(')')} tiba semasa ${C('[')} berada di puncak.</p>
      <p>Tindanan menjalankan setiap atur cara: setiap panggilan fungsi menolak satu <b>bingkai</b> yang memegang pemboleh ubah setempatnya dan tempat untuk kembali, dan pulangan mengeluarkannya. <b>Tindanan panggilan</b> itulah sebabnya rekursi terungkai dalam tertib terbalik. Sejarah buat asal dan carian kedalaman pertama (Bab 6) juga tindanan.</p>
`,
    cam: cam([ST.stack - 0.8, -1.8, 0], 32), lit: 'skStack', look: { p: 4 }, scene: 'stack',
    fig: "Tindanan memadankan tanda kurung",
  },
  {
    kicker: '2.5', title: "Baris gilir", sub: "masuk dahulu, keluar dahulu, dalam penimbal gelang",
    body: `
      <p class="lede"><b>Baris gilir</b> menambah di belakang (<b>enqueue</b>) dan membuang dari hadapan (<b>dequeue</b>): masuk dahulu, keluar dahulu (<b>FIFO</b>), seperti barisan di kaunter.</p>
      <p>Pada tatasusunan biasa, menyahbaris dari indeks 0 akan menganjak segala-galanya ke kiri: Θ(n). <b>Penimbal gelang</b> (tatasusunan bulat) sebaliknya menyimpan indeks <b>kepala</b> dan satu saiz, dan membiarkan indeks membalut dengan %:</p>
      ${pre(M.RING)}
      <p>Rajah menjalankan ${RING_DESC} pada kapasiti ${M.RING_CAP}. Nilai keluar mengikut tertib ia masuk, ${M.RING_RUN.out.join(', ')}, dan enqueue 6 membalut ke slot 0 sementara slot 4 dan 5 sedang digunakan. Kedua-dua operasi ialah <b>O(1)</b>; apabila penimbal penuh ia boleh berganda dua, seperti tatasusunan dinamik.</p>
      <p>Senarai terpaut dengan penuding kepala dan ekor juga ialah baris gilir O(1). <b>Deque</b> (baris gilir dua hujung) membenarkan kedua-dua operasi pada kedua-dua hujung. Baris gilir menjadualkan kerja cetakan dan paket rangkaian, dan menggerakkan carian jarak pertama (Bab 6).</p>
`,
    cam: cam([ST.ring + 0.2, -2.3, 0], 30), lit: 'rgBuf', look: { p: 5 }, scene: 'ring',
    fig: "Baris gilir dalam penimbal gelang",
  },
  {
    kicker: '2.6', title: "Memilih struktur", sub: "operasi yang menentukan",
    body: `
      <p class="lede"><b>Jenis data abstrak</b> (ADT) menyatakan operasi yang ditawarkan oleh sesuatu struktur (senarai, tindanan, baris gilir); <b>struktur data</b> menyatakan bagaimana ia dilaksanakan. ADT yang sama boleh dibina pada mana-mana susunan, dan kosnya berbeza:</p>
      <table class="data"><tr><th>operasi</th><th>tatasusunan dinamik</th><th>senarai terpaut</th></tr>
        <tr><td>dapatkan unsur ke-i</td><td>O(1)</td><td>O(i)</td></tr>
        <tr><td>cari satu nilai</td><td>O(n)</td><td>O(n)</td></tr>
        <tr><td>sisip atau padam di hadapan</td><td>O(n)</td><td>O(1)</td></tr>
        <tr><td>sisip atau padam di belakang</td><td>O(1) teramortisasi</td><td>O(1) dengan ekor (padam memerlukan dua hala)</td></tr>
        <tr><td>sisip atau padam di sebelah nod yang anda pegang</td><td>O(n)</td><td>O(1)</td></tr>
        <tr><td>memori bagi setiap unsur</td><td>nilai itu (ditambah kapasiti ganti)</td><td>nilai itu dan satu atau dua penuding</td></tr></table>
      <p>Rajah menambah 1 hingga ${M.PRE.length} di hadapan setiap satu. Tatasusunan menganjak 0, 1, 2, … unsur setiap kali, ${M.preMoves(M.PRE.length)} kesemuanya (n(n − 1)/2 untuk n penambahan di hadapan: kuadratik). Senarai terpaut tidak menganjak apa-apa.</p>
      <p>Dalam amalan, tatasusunan dinamik menang lebih kerap daripada yang dicadangkan oleh jadual: unsurnya berada bersama dalam memori, yang diberi ganjaran oleh cache. Pilih senarai terpaut apabila kerjanya kebanyakannya menyambung pada kedudukan yang diketahui.</p>
`,
    cam: cam([ST.choose - 0.6, -0.4, 0], 28), lit: 'chList', look: { p: 6 }, scene: 'choose',
    fig: "Menambah di hadapan: tatasusunan berbanding senarai terpaut",
  },
];
const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvList: { text: "Senarai terpaut tunggal: setiap nod kertas memegang satu nilai; setiap anak panah ialah penuding next-nya. head (biru) menuding pada yang pertama.", facts: nowFacts('cover') },
  cvNew: { text: `Nod baharu. Ia ditudingkan pada penggantinya dahulu, kemudian pendahulunya ditudingkan padanya.`, facts: () => [['before', M.COVER_VALS.join(', ')], ['after', M.COVER_AFTER_LIST.join(', ')], ["penuding berubah", 2]] },
  arBlock: { text: `Tatasusunan: satu blok, unsur i pada ${M.ADDR.base} + ${M.ADDR.size}·i. Menyisip menganjak setiap unsur kemudian ke kanan.`, facts: nowFacts('array') },
  arNew: { text: `${M.ARR_V}, ditulis ke dalam lubang selepas anjakan membuatnya.`, facts: () => [['moves', M.ARR_RUN.moves], ['result', list(M.ARR_RUN.a)]] },
  wkList: { text: "cur (merah) mengikut penuding next dari head; nod yang dilalui menjadi gelap. Tiada jalan pintas ke tengah.", facts: nowFacts('walk') },
  wkNew: { text: "push_front: nod baharu menuding pada head lama, dan head berpindah kepadanya.", facts: () => [['cost', 'O(1)']] },
  dlList: { text: `prev berhenti pada nod sebelum ${M.DEL_V}; penuding next-nya dipindahkan melepasinya.`, facts: nowFacts('del') },
  skStr: { text: "Rentetan dibaca satu aksara pada satu masa (merah); aksara yang dibaca menjadi gelap.", facts: nowFacts('stack') },
  skStack: { text: "Tindanan pembuka yang belum dipadankan. Penutup mesti sepadan dengan puncak, jika tidak rentetan itu tidak seimbang.", facts: () => [["kedalaman maks", M.BAL.maxDepth], [`"${M.BRACKETS}"`, M.BAL.ok ? 'balanced' : "tidak seimbang"], [`"${M.BRACKETS_BAD}"`, M.BAD.ok ? 'balanced' : "tidak seimbang"]] },
  rgBuf: { text: "Penimbal gelang: head ialah hadapan baris gilir, tail ialah slot kosong seterusnya; kedua-duanya membalut dari slot terakhir ke 0.", facts: nowFacts('ring') },
  chArr: { text: "Menambah di hadapan tatasusunan menganjak setiap unsur ke kanan setiap kali.", facts: () => [["anjakan untuk 5 penambahan di hadapan", M.preMoves(M.PRE.length)]] },
  chList: { text: "Menambah di hadapan senarai terpaut menambah satu nod dan satu penuding; tiada apa-apa dianjak.", facts: () => [['moves', 0]] },
};

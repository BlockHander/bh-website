// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const f2 = x => x.toFixed(2);
const chains = M.CH_TABLE.map((c, b) => c.length ? `${b}: ${c.join(' → ')}` : '').filter(Boolean).join('; ');
const costTable = `<table class="data"><tr><th>α</th>${M.COST.map(c => `<th>${c.name}</th>`).join('')}</tr>${M.COST_A.map(a => `<tr><td>${a}</td>${M.COST.map(c => `<td>${f2(c.f(a))}</td>`).join('')}</tr>`).join('')}</table>`;
const sumMod = M.ANAGRAMS[0].sum % M.STR_M;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Tabel hash", sub: "menemukan kunci tanpa mencarinya",
    body: `
      <p class="lede">Sebuah <b>tabel hash</b> menyimpan kunci (dan, pada sebuah map, sebuah nilai untuk tiap kunci) dalam larik berisi <b>m bucket</b>. Sebuah <b>fungsi hash</b> h mengubah kunci menjadi indeks bucket, sehingga menemukan sebuah kunci berarti menghitung h(key) dan melihat di satu tempat: waktu <b>O(1) yang diharapkan</b> untuk sisip, cari, dan hapus.</p>
      <p>Gambar menyisipkan ${list(M.CH_KEYS)} ke dalam ${M.CH_M} bucket dengan h(k) = k mod ${M.CH_M}. Kunci yang berbeda bisa jatuh ke bucket yang sama, sebuah <b>tabrakan</b> (collision): ${M.CH_KEYS[0]}, ${M.CH_TABLE[1][1]}, dan ${M.CH_TABLE[1][2]} semuanya bersisa 1. Di sini setiap bucket menyimpan sebuah <b>rantai</b>, yaitu senarai berantai berisi kunci-kuncinya: ${chains}.</p>
      <p>dict dan set di Python serta HashMap dan HashSet di Java adalah tabel hash. Bab ini membahas fungsi hash (3.1), dua cara menangani tabrakan, yaitu chaining (3.2) dan open addressing (3.3–3.4), perubahan ukuran (3.5), apa yang ditentukan oleh beban (3.6), dan mengapa tabrakan datang lebih cepat daripada dugaanmu (3.7).</p>`,
    cam: cam([ST.cover + 0.2, 0.2, 0], 24), lit: 'hvTable', look: { p: 0 }, scene: 'cover',
    fig: "Kunci di-hash ke bucket berantai",
  },
  {
    kicker: '3.1', title: "Fungsi hash", sub: "kunci apa pun menjadi indeks bucket",
    body: `
      <p class="lede">Sebuah <b>fungsi hash</b> memetakan setiap kunci ke sebuah indeks pada 0 … m − 1. Ia harus <b>deterministik</b> (kunci yang sama selalu memberi indeks yang sama) dan sebaiknya cepat serta <b>menyebarkan kunci secara merata</b> ke seluruh bucket.</p>
      <p>Untuk bilangan bulat, <b>metode pembagian</b> h(k) = k mod m bekerja dengan baik bila m adalah bilangan prima yang tidak dekat dengan pangkat 2. Jika m adalah pangkat 2, k mod m hanya mempertahankan bit-bit terendah dari k, dan kunci yang hanya berbeda pada bit tinggi semuanya bertabrakan.</p>
      <p>Sebuah string lebih dulu diubah menjadi bilangan. Sebuah <b>hash polinomial</b> memperlakukan karakternya sebagai digit berbasis 31, dievaluasi dengan aturan Horner:</p>
      ${pre(M.HASH)}
      <p>Untuk ${C(`"${M.STR}"`)}: h = ${M.SH.steps.map(s => s.h).join(', then ')}, dan ${M.SH.h} mod ${M.STR_M} = ${M.SH.bucket}. String.hashCode di Java memakai basis 31 yang sama (dalam aritmetika 32-bit yang berputar kembali).</p>
      <p>Menjumlahkan kodenya saja akan memberi setiap anagram hash yang sama: ${M.ANAGRAMS.map(a => C(`"${a.s}"`)).join(', ')} semuanya berjumlah ${M.ANAGRAMS[0].sum}, bucket ${sumMod}. Polinomial memberi bobot berbeda pada setiap posisi; ia mengirim ${C('"cab"')} ke bucket ${M.ANAGRAMS[0].bucket} dan ${C('"abc"')} serta ${C('"bca"')} ke ${M.ANAGRAMS[1].bucket}. Kedua yang terakhir itu masih bertabrakan: dengan kunci yang mungkin lebih banyak daripada bucket, sebagian tabrakan tidak terelakkan.</p>
      <p>Fungsi hash <b>kriptografis</b> (SHA-256) menambahkan tuntutan lain, yaitu bahwa tabrakan tidak mungkin ditemukan dengan sengaja. Tabel hash tidak memerlukan itu, dan memakai fungsi yang lebih cepat.</p>`,
    cam: cam([ST.string + 0.4, -1.4, 0], 31), lit: 'shH', look: { p: 1 }, scene: 'string',
    fig: "Meng-hash sebuah string, satu karakter demi satu karakter",
  },
  {
    kicker: '3.2', title: "Chaining terpisah", sub: "setiap bucket sebuah senarai",
    body: `
      <p class="lede">Pada <b>chaining terpisah</b>, bucket i menyimpan senarai semua kunci dengan h(key) = i. Sisip menambah ke senarai itu; cari dan hapus menelusurinya.</p>
      ${pre(M.SEARCH)}
      <p>Mencari ${M.CH_PROBES[0].k} di-hash ke bucket ${M.CH_PROBES[0].bucket} dan membandingkan ${M.CH_PROBES[0].probes} kunci. Mencari ${M.CH_PROBES[1].k}, yang tidak ada, juga mendarat di bucket ${M.CH_PROBES[1].bucket} dan harus menelusuri seluruh rantai, ${M.CH_PROBES[1].probes} kunci, untuk memastikannya.</p>
      <p><b>Faktor beban</b> adalah <b>α = n/m</b>, kunci per bucket: di sini ${M.CH_KEYS.length}/${M.CH_M} = ${f2(M.CH_KEYS.length / M.CH_M)}. Jika fungsi hash menyebarkan kunci secara seragam dan independen, rantai rata-rata berpanjang α, sehingga pencarian yang gagal berbiaya Θ(1 + α) dan yang berhasil sekitar 1 + α/2 perbandingan. Jaga α dibatasi oleh sebuah konstanta, dan setiap operasi menjadi <b>O(1) yang diharapkan</b>.</p>
      <p>Kasus terburuknya tetap Θ(n): jika semua kunci di-hash ke satu bucket, tabel itu menjadi senarai berantai. Chaining menoleransi α di atas 1; ia hanya melambat secara sebanding.</p>`,
    cam: cam([ST.chain - 0.2, -0.8, 0], 31), lit: 'chTable', look: { p: 2 }, scene: 'chain',
    fig: "Mencari dalam sebuah rantai: ditemukan, lalu tidak ditemukan",
  },
  {
    kicker: '3.3', title: "Open addressing", sub: "linear probing, dan pengklasteran",
    body: `
      <p class="lede">Pada <b>open addressing</b>, setiap kunci berada di dalam larik itu sendiri, satu per slot. Ketika terjadi tabrakan, kunci melakukan <b>probing</b> ke slot lain dalam urutan tetap sampai menemukan slot kosong. Pencarian mengikuti urutan yang sama dan berhenti pada kunci tersebut, atau pada slot kosong.</p>
      ${pre(M.PROBE)}
      <p><b>Linear probing</b> mencoba h(k), h(k) + 1, h(k) + 2, … (mod m). Menyisipkan ${list(M.LP_KEYS)} dengan h(k) = k mod ${M.LP_M}: ${M.LP.probes.map(p => `${p.k} → slot ${p.at}${p.probes > 1 ? ` (${p.probes} probe)` : ''}`).join(', ')}.</p>
      <p>Kunci-kunci membentuk satu deret tak terputus: 42, 12, dan 32 semuanya di-hash ke slot 2 dan menyebar ke 3 dan 4, lalu 15 dan 25 di-hash ke 5 dan deret itu tumbuh sampai slot ${M.LP_CLUSTER[1]}. Kunci baru mana pun yang di-hash ke mana saja dari ${M.LP_CLUSTER[0]} sampai ${M.LP_CLUSTER[1]} kini melakukan probe ke slot ${M.LP_CLUSTER[1] + 1}: sampai ${M.LP_CLUSTER[1] - M.LP_CLUSTER[0] + 2} probe. Deret terisi seperti ini, <b>klaster primer</b>, makin mungkin terkena semakin panjang ia, sehingga ia tumbuh dan menyatu, dan deret yang panjang berarti urutan probe yang panjang.</p>
      <p><b>Quadratic probing</b> (h + 1², h + 2², …) dan <b>double hashing</b> (h₁(k) + i·h₂(k)) melompat, sehingga memecah klaster. Linear probing tetap populer: slot yang berurutan ramah terhadap cache, dan dengan α yang dijaga rendah ia sangat cepat. Open addressing membutuhkan α &lt; 1: tabel tidak dapat menyimpan kunci lebih banyak daripada slot.</p>`,
    cam: cam([ST.probe, -0.6, 0], 27), lit: 'lpTable', look: { p: 3 }, scene: 'probe',
    fig: "Linear probing membentuk sebuah klaster",
  },
  {
    kicker: '3.4', title: "Menghapus dengan tombstone", sub: "slot kosong mengakhiri pencarian",
    body: `
      <p class="lede">Menghapus dari tabel open addressing tidak bisa sekadar mengosongkan slot, karena slot kosong adalah penanda bagi pencarian untuk berhenti.</p>
      <p>Pada tabel dari 3.3, ${M.DEL_FIND} ditempatkan di slot ${M.WITH_TOMB.at} setelah probing ${M.WITH_TOMB.seen.slice(0, -1).join(' and ')}. Hapus ${M.DEL_KEY} (slot ${M.LP.T.indexOf(M.DEL_KEY)}) dengan mengosongkan slotnya, dan pencarian ${M.DEL_FIND} memeriksa slot ${M.WITHOUT.seen[0]}, mendapati slot ${M.LP.T.indexOf(M.DEL_KEY)} kosong, dan keliru melaporkan ${M.DEL_FIND} tidak ada.</p>
      <p>Sebagai gantinya slot itu diberi <b>tombstone</b>, penanda yang berarti “dihapus”. Pencarian menganggapnya terisi dan terus melakukan probing (menemukan ${M.DEL_FIND} setelah ${M.WITH_TOMB.probes} probe); sisipan boleh memakainya kembali.</p>
      <p>Tombstone menumpuk dan memperpanjang pencarian, sehingga tabel menghitungnya sebagai bagian dari beban dan membersihkan semuanya saat dibangun ulang (3.5). Linear probing juga memungkinkan penghapusan tanpa tombstone, dengan menggeser kunci-kunci berikutnya dari klaster itu mundur ke celah; dan chaining menghindari masalah ini, karena menghapus dari sebuah rantai adalah penghapusan senarai biasa.</p>`,
    cam: cam([ST.tomb - 0.3, -0.2, 0], 31), lit: 'tbTable', look: { p: 4 }, scene: 'tomb',
    fig: "Sebuah tombstone menjaga jalur probe tetap utuh",
  },
  {
    kicker: '3.5', title: "Mengubah ukuran", sub: "jaga α tetap terbatas dengan memperbesar m",
    body: `
      <p class="lede">Biaya O(1) yang diharapkan hanya berlaku selama α tetap di bawah suatu konstanta. Saat kunci ditambahkan, tabel <b>mengubah ukuran</b>: ia mengalokasikan bucket sekitar dua kali lipat dan <b>meng-hash ulang</b> setiap kunci, karena h(k) bergantung pada m.</p>
      <p>Gambar menyisipkan ${list(M.RS_KEYS)} ke dalam ${M.RS_M} bucket, mengubah ukuran sebelum α melewati ${M.RS_MAX}. Kunci keempat akan membuat α = 4/${M.RS_M} = 1, sehingga tabel lebih dulu berlipat dua menjadi ${M.RS.m}, dan kunci lama berpindah: ${M.RS_KEYS.slice(0, 3).map(k => `${k} dari bucket ${k % M.RS_M} ke ${k % M.RS.m}`).join(', ')}.</p>
      <p>Perubahan ukuran berbiaya Θ(n), tetapi penggandaan membuatnya jarang, dan argumen yang sama seperti pada larik dinamis (1.7) memberikan <b>O(1) teramortisasi</b> per sisipan. HashMap di Java berlipat dua saat α melewati 0.75; dict di CPython mengubah ukuran saat dua pertiga penuh. Tabel juga dapat menyusut ketika banyak kunci dihapus.</p>
      <p>Karena kunci berpindah, tabel hash tidak memiliki urutan yang bermakna: mengiterasinya mengunjungi kunci menurut urutan jatuhnya bucket mereka. (dict di Python mempertahankan urutan penyisipan dengan larik terpisah.)</p>`,
    cam: cam([ST.resize - 0.1, 0, 0], 28), lit: 'rsNew', look: { p: 5 }, scene: 'resize',
    fig: "Penggandaan dan hash ulang",
  },
  {
    kicker: '3.6', title: "Seberapa penuh itu terlalu penuh", sub: "probe yang diharapkan terhadap α",
    body: `
      <p class="lede">Biaya operasi yang diharapkan bergantung pada faktor beban α, bukan pada n. Dengan menganggap fungsi hash yang seragam, banyaknya probe yang diharapkan adalah:</p>
      <table class="data"><tr><th></th><th>pencarian berhasil</th><th>pencarian gagal, sisip</th></tr>
        <tr><td>chaining</td><td>1 + α/2</td><td>1 + α</td></tr>
        <tr><td>linear probing</td><td>½(1 + 1/(1 − α))</td><td>½(1 + 1/(1 − α)²)</td></tr></table>
      <p>(Rumus linear probing ini milik Knuth, dari 1963.) Pada beberapa beban:</p>
      ${costTable}
      <p>Chaining menurun secara landai dan linear. Linear probing sangat baik pada beban rendah dan ambruk ketika α mendekati 1: pada α = ${M.COST_A[2]} sebuah pencarian gagal rata-rata ${f2(M.COST[2].f(M.COST_A[2]))} probe. Itulah sebabnya tabel open addressing mengubah ukuran pada α yang lebih rendah daripada tabel chaining.</p>`,
    cam: cam([ST.cost + 0.4, 0.2, 0], 27), lit: 'cbBoard', look: { p: 6 }, scene: 'cost',
    fig: "Probe terhadap faktor beban",
  },
  {
    kicker: '3.7', title: "Tabrakan datang lebih awal", sub: "masalah ulang tahun",
    body: `
      <p class="lede">Berapa banyak kunci sampai dua di antaranya bertabrakan? Dengan n kunci yang di-hash secara seragam ke m bucket, peluang semuanya jatuh ke bucket yang berbeda adalah</p>
      <p class="eq">P(tanpa tabrakan) = (m/m) · ((m − 1)/m) · … · ((m − n + 1)/m)</p>
      <p>Dengan m = ${M.BDAY_M} (hari ulang tahun dalam setahun), tabrakan menjadi lebih mungkin terjadi daripada tidak pada n = ${M.BDAY_HALF}: ${(100 * (1 - M.pNoCollision(M.BDAY_HALF))).toFixed(1)}%. Pada n = 50 peluangnya ${(100 * (1 - M.pNoCollision(50))).toFixed(1)}%. Tabrakan pertama datang, rata-rata, setelah sekitar √(πm/2) kunci: ${M.meanFirst(M.BDAY_M).toFixed(1)} untuk m = ${M.BDAY_M}.</p>
      <p>Jadi tabrakan bukan tanda fungsi hash yang buruk; dengan √m kunci, tabrakan memang diperkirakan terjadi. Sebuah tabel harus menanganinya, dengan chaining atau probing, sejak awal.</p>
      <p>Tabel hash adalah pilihan bawaan untuk <b>himpunan</b> (apakah x ada?) dan <b>map</b> (nilai yang tersimpan di bawah kunci x): menghitung frekuensi kata, menyimpan hasil dalam cache, membuang duplikat, mencari rekaman berdasarkan ID. Yang tidak dapat dilakukannya dengan murah adalah apa pun yang berkaitan dengan <b>urutan</b>: kunci terkecil, kunci berikutnya setelah x, semua kunci dalam sebuah rentang. Itulah tugas pohon pencarian di Bab 4.</p>`,
    cam: cam([ST.bday + 0.4, 0.2, 0], 22), lit: 'bdBoard', look: { p: 7 }, scene: 'bday',
    fig: "Masalah ulang tahun",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  hvTable: { text: `${M.CH_M} bucket. Sebuah kunci masuk ke bucket k mod ${M.CH_M}; kunci yang bertabrakan berbagi rantai bucket itu.`, facts: nowFacts('cover') },
  shChars: { text: "Karakter-karakter string, masing-masing diganti dengan kodenya.", facts: nowFacts('string') },
  shH: { text: "Hash yang berjalan: kalikan dengan 31, tambahkan kode berikutnya. Pada akhirnya, mod m memilih bucket.", facts: () => [['h', M.SH.h], ['bucket', M.SH.bucket]] },
  shTable: { text: `${M.STR_M} bucket, sebuah bilangan prima.`, facts: () => [['m', M.STR_M]] },
  chTable: { text: "Bucket berantai. Sebuah pencarian menghitung bucket, lalu menelusuri hanya rantai itu.", facts: nowFacts('chain') },
  chQ: { text: "Kunci yang dicari.", facts: () => M.CH_PROBES.map(q => [`${q.k}`, q.found ? `ditemukan setelah ${q.probes} probe` : `tidak ada setelah ${q.probes} probe`]) },
  lpTable: { text: `Linear probing pada ${M.LP_M} slot: kunci yang mendapati slotnya terisi mencoba slot berikutnya.`, facts: nowFacts('probe') },
  tbTable: { text: "Slot kunci yang dihapus berisi sebuah tombstone, sehingga pencarian yang jalurnya melewatinya tetap berlanjut.", facts: nowFacts('tomb') },
  tbQ: { text: `${M.DEL_FIND}: slot asal ${M.DEL_FIND % M.LP_M}, tersimpan di ${M.WITH_TOMB.at}.`, facts: () => [["dengan tombstone", `ditemukan, ${M.WITH_TOMB.probes} probe`], ["dengan slot dikosongkan", `keliru dianggap tidak ada setelah ${M.WITHOUT.seen.length} probe`]] },
  rsOld: { text: `Tabel pada m = ${M.RS_M}. Satu kunci lagi akan mendorong α melewati ${M.RS_MAX}.`, facts: () => [['m', M.RS_M], ["α maks", M.RS_MAX]] },
  rsNew: { text: `Tabel pada m = ${M.RS.m}: setiap kunci di-hash ulang dengan m yang baru.`, facts: nowFacts('resize') },
  cbBoard: { text: "Probe yang diharapkan per pencarian, sebagai fungsi α. Biru: chaining. Merah: linear probing. Tebal: gagal; tipis: berhasil.", facts: s => { const a = M.costAlpha(s); return [['α', f2(a)], ...M.COST.map(C => [C.name, f2(C.f(a))])]; } },
  cbA: { text: "Faktor beban: kunci per slot.", facts: s => [['α', f2(M.costAlpha(s))]] },
  bdBoard: { text: `Peluang bahwa n kunci dalam ${M.BDAY_M} bucket memuat setidaknya satu tabrakan. Ia melewati satu setengah pada n = ${M.BDAY_HALF}.`, facts: () => [[`n = ${M.BDAY_HALF}`, (1 - M.pNoCollision(M.BDAY_HALF)).toFixed(3)], ["n = 50", (1 - M.pNoCollision(50)).toFixed(3)]] },
  bdN: { text: "Banyaknya kunci yang sudah di-hash sejauh ini.", facts: s => { const n = Math.round(M.bdayN(s)); return [['n', n], ['P(collision)', (1 - M.pNoCollision(n)).toFixed(3)]]; } },
};

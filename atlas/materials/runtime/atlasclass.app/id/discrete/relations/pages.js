// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every set, map and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const set = xs => `{${xs.join(', ')}}`;
const yes = b => (b ? 'yes' : 'no');

export const PAGES = [
  {
    kicker: "Bab 3", title: "Himpunan, fungsi, dan relasi", sub: "kata benda dalam matematika",
    body: `
      <p class="lede"><b>Himpunan</b> adalah kumpulan objek yang berbeda-beda, yaitu <b>elemen</b>-elemennya. Hampir setiap objek dalam matematika, dari sistem bilangan hingga graf hingga tabel basis data, dibangun dari himpunan.</p>
      <p>Pada gambar, <b>himpunan semesta</b> adalah <i>U</i> = ${set([1, 2, '…', 12])}. Himpunan <i>A</i> memuat kelipatan 2 dan himpunan <i>B</i> memuat kelipatan 3:</p>
      <div class="eq">${tex(`A = \\{${M.A.join(', ')}\\}, \\quad B = \\{${M.B.join(', ')}\\}`)}</div>
      <p>Setiap bilangan jatuh ke daerahnya. ${M.INTER.join(' and ')} berada di keduanya, karena merupakan kelipatan 6. Empat bilangan, ${set(M.members(M.OPS[3][2]))}, tidak berada di keduanya. Gambar seperti ini disebut <b>diagram Venn</b>.</p>
      <p>Notasi: ${t("x \\in A")} berarti <i>x</i> adalah elemen dari <i>A</i>; ${t("A \\subseteq B")} berarti setiap elemen <i>A</i> ada di <i>B</i>; ${t('|A|')} adalah banyaknya elemen (di sini ${t(`|A| = ${M.A.length}`)}); ∅ adalah <b>himpunan kosong</b>. Urutan dan pengulangan tidak berpengaruh: {1, 2} = {2, 1, 1}.</p>
      <p>Bab ini mencakup operasi pada himpunan (3.1), fungsi (3.2), ukuran himpunan tak hingga (3.3), serta relasi, dengan relasi ekuivalen (3.4) dan urutan parsial (3.5).</p>`,
    cam: cam('open'), lit: 'elements', look: {}, scene: 'open',
    fig: "Kelipatan 2 dan kelipatan 3",
  },
  {
    kicker: '3.1', title: "Operasi himpunan", sub: "gabungan, irisan, selisih, komplemen",
    body: `
      <p class="lede">Himpunan bergabung seperti proposisi (Bab 1), dengan <i>atau</i>, <i>dan</i>, dan <i>tidak</i> menjadi gabungan, irisan, dan komplemen.</p>
      ${tbl(['operation', 'members', 'here'], [
        ["gabungan <i>A</i> ∪ <i>B</i>", "di <i>A</i> atau <i>B</i> (atau keduanya)", set(M.UNION)],
        ["irisan <i>A</i> ∩ <i>B</i>", "di keduanya", set(M.INTER)],
        ["selisih <i>A</i> − <i>B</i>", "di <i>A</i> tetapi bukan <i>B</i>", set(M.members(M.OPS[2][2]))],
        ["komplemen <i>A</i>ᶜ", "di <i>U</i> tetapi bukan <i>A</i>", set(M.U.filter(x => !M.inA(x)))],
      ])}
      <p><b>Menghitung gabungan.</b> Menjumlahkan |<i>A</i>| dan |<i>B</i>| menghitung irisannya dua kali, sehingga kurangkan sekali:</p>
      <div class="eq">${tex("|A \\cup B| = |A| + |B| - |A \\cap B|")}</div>
      <p>Di sini ${M.A.length} + ${M.B.length} − ${M.INTER.length} = ${M.UNION.length}. Ini kasus paling sederhana dari <b>inklusi–eksklusi</b> (Bab 4).</p>
      <p>Hukum De Morgan juga berlaku untuk himpunan: ${t("(A \\cup B)^c = A^c \\cap B^c")}. Pada gambar, komplemen dari gabungan adalah ${set(M.members(M.OPS[3][2]))}: bilangan yang bukan genap dan bukan kelipatan 3.</p>
      <p>Dua konstruksi lagi. <b>Himpunan kuasa</b> 𝒫(<i>S</i>) adalah himpunan semua himpunan bagian dari <i>S</i>; himpunan dengan <i>n</i> elemen memiliki ${t('2^n')} himpunan bagian, karena setiap elemen masuk atau keluar (untuk {<i>a</i>, <i>b</i>, <i>c</i>}: ${M.POW}). <b>Hasil kali Kartesius</b> ${t("A \\times B")} adalah himpunan pasangan berurutan (<i>a</i>, <i>b</i>), dan ${t("|A \\times B| = |A| \\cdot |B|")}: di sini ${M.A.length} · ${M.B.length} = ${M.A.length * M.B.length} pasangan.</p>`,
    cam: cam('ops'), lit: 'result', look: {}, scene: 'ops',
    fig: "Empat operasi",
  },
  {
    kicker: '3.2', title: "Fungsi", sub: "satu-satu, pada, dan keduanya",
    body: `
      <p class="lede"><b>Fungsi</b> ${t("f: X \\to Y")} mengaitkan setiap elemen <b>daerah asal</b> <i>X</i> dengan tepat satu elemen <b>daerah kawan</b> <i>Y</i>. Setiap elemen <i>X</i> memiliki satu panah keluar; elemen <i>Y</i> boleh menerima sebarang banyak panah masuk.</p>
      <ul>
        <li><b>Satu-satu</b> (injektif): tidak ada dua elemen <i>X</i> yang menuju tempat yang sama. ${t("f(a) = f(b) \\Rightarrow a = b")}.</li>
        <li><b>Pada</b> (surjektif): setiap elemen <i>Y</i> terkena. Himpunan nilai yang terkena adalah <b>daerah hasil</b>.</li>
        <li><b>Bijeksi</b> adalah keduanya: pasangan yang sempurna. Hanya bijeksi yang memiliki <b>invers</b> ${t('f^{-1}')}, yang menjalankan panah mundur.</li>
      </ul>
      ${tbl(['function', 'one-to-one', 'onto'], M.FUNCS.map(f => [f[0], yes(M.injective(f)), yes(M.surjective(f))]))}
      <p>Gambar bergantian menampilkan keempatnya. Merah menandai elemen daerah kawan yang terkena dua kali (tidak satu-satu) atau tidak pernah (tidak pada).</p>
      <p>Pada himpunan hingga, pencacahan menentukan banyak hal: fungsi satu-satu memerlukan ${t("|X| \\le |Y|")}, fungsi pada memerlukan ${t("|X| \\ge |Y|")}, dan bijeksi memerlukan ${t("|X| = |Y|")}. Fakta pertama, jika dibalik, adalah prinsip sarang merpati (Bab 4).</p>
      <p><b>Komposisi</b> ${t("g \\circ f")} menerapkan <i>f</i> lebih dulu, lalu <i>g</i>: ${t("(g \\circ f)(x) = g(f(x))")}.</p>`,
    cam: cam('funcs'), lit: 'arrows', look: {}, scene: 'funcs',
    fig: "Empat fungsi",
  },
  {
    kicker: '3.3', title: "Kardinalitas dan ketakhinggaan", sub: "sebagian himpunan tak hingga lebih besar daripada yang lain",
    body: `
      <p class="lede">Dua himpunan memiliki <b>kardinalitas</b> yang sama ketika ada bijeksi di antara keduanya. Untuk himpunan hingga itu hanya berarti banyak elemen yang sama. Untuk himpunan tak hingga, hal ini menuju sesuatu yang mengejutkan.</p>
      <p>Himpunan <b>terhitung</b> (cacah) jika hingga atau memiliki kardinalitas bilangan asli ℕ = {0, 1, 2, …}: elemen-elemennya dapat didaftar sebagai yang pertama, kedua, ketiga, …</p>
      <p>Bilangan bulat ℤ terhitung, meskipun tampak dua kali lebih banyak: daftarkan sebagai ${[0, 1, 2, 3, 4, 5, 6].map(M.toZ).map(x => (x < 0 ? `−${-x}` : x)).join(', ')}, … Setiap bilangan bulat muncul tepat satu kali, sehingga ini adalah bijeksi ℕ → ℤ. Bilangan rasional positif juga terhitung (daftarkan pecahan menurut jumlah pembilang dan penyebut).</p>
      <p><b>Argumen diagonal Cantor</b> (1891) menunjukkan bahwa barisan biner tak hingga <b>tidak</b> terhitung. Andaikan sebuah daftar memuat semuanya. Bangun barisan baru dengan membalik diagonal: digit ke-<i>i</i>-nya berlawanan dengan digit ke-<i>i</i> dari barisan ke-<i>i</i>. Pada gambar, diagonalnya terbaca ${M.DIAG.join('')}…, sehingga barisan baru dimulai ${M.FLIP}…</p>
      <p>Barisan baru itu berbeda dari barisan 1 pada digit 1, dari barisan 2 pada digit 2, dan seterusnya: barisan itu tidak ada pada baris mana pun dalam daftar. Jadi tidak ada daftar yang memuat semuanya.</p>
      <p>Barisan biner berperilaku seperti bilangan real antara 0 dan 1 (ekspansi binernya), sehingga <b>bilangan real tak terhitung</b>: ketakhinggaan yang benar-benar lebih besar daripada ℕ.</p>`,
    cam: cam('diag'), lit: 'flipped', look: {}, scene: 'diag',
    fig: "Diagonal, dibalik",
  },
  {
    kicker: '3.4', title: "Relasi dan ekuivalensi", sub: "refleksif, simetris, transitif",
    body: `
      <p class="lede"><b>Relasi</b> <i>R</i> pada himpunan <i>A</i> adalah himpunan pasangan berurutan dari ${t("A \\times A")}; tulis ${t("a \\mathrel{R} b")} ketika (<i>a</i>, <i>b</i>) ada di dalamnya. “Kurang dari”, “membagi”, dan “berulang tahun pada hari yang sama dengan” adalah relasi.</p>
      ${tbl(['property', 'meaning'], [
        ['reflexive', "<i>a R a</i> untuk setiap <i>a</i>"],
        ['symmetric', "jika <i>a R b</i> maka <i>b R a</i>"],
        ['antisymmetric', "jika <i>a R b</i> dan <i>b R a</i> maka <i>a</i> = <i>b</i>"],
        ['transitive', "jika <i>a R b</i> dan <i>b R c</i> maka <i>a R c</i>"],
      ])}
      <p><b>Relasi ekuivalen</b> adalah relasi yang refleksif, simetris, dan transitif: relasi ini berperilaku seperti “sama dengan, dalam suatu hal.” <b>Kelas ekuivalen</b>nya membagi himpunan menjadi bagian-bagian yang tidak tumpang tindih, sebuah <b>partisi</b>.</p>
      <p>Pada gambar, <i>a</i> ~ <i>b</i> ketika <i>a</i> − <i>b</i> adalah kelipatan ${M.MOD} (kedua bilangan memiliki sisa yang sama jika dibagi ${M.MOD}). Diperiksa pada {0, …, 11}: refleksif ${yes(M.REFLEXIVE)}, simetris ${yes(M.SYMMETRIC)}, transitif ${yes(M.TRANSITIVE)}. Ada ${M.MOD} kelas, yaitu</p>
      ${tbl(['class', 'members'], M.CLASSES.map((c, r) => [`[${r}]`, `${set(c)}, …`]))}
      <p>Setiap bilangan masuk ke tepat satu kelas. Relasi ini, kongruensi mod <i>n</i>, adalah fondasi Bab 5.</p>`,
    cam: cam('equiv'), lit: 'classes', look: {}, scene: 'equiv',
    fig: "Kelas mod 3",
  },
  {
    kicker: '3.5', title: "Urutan parsial", sub: "keterbagian, dan diagram Hasse",
    body: `
      <p class="lede"><b>Urutan parsial</b> adalah relasi yang refleksif, <b>antisimetris</b>, dan transitif. Urutan ini mengurutkan benda-benda, tetapi belum tentu semuanya.</p>
      <p>“Membagi” pada bilangan bulat positif adalah salah satunya: <i>a</i> | <i>a</i>; jika <i>a</i> | <i>b</i> dan <i>b</i> | <i>a</i> maka <i>a</i> = <i>b</i>; dan jika <i>a</i> | <i>b</i> dan <i>b</i> | <i>c</i> maka <i>a</i> | <i>c</i>.</p>
      <p><b>Diagram Hasse</b> menggambar urutan parsial secara ringkas: setiap elemen adalah sebuah titik, dan sebuah sisi naik dari <i>a</i> ke <i>b</i> ketika <i>a</i> berada di bawah <i>b</i> tanpa ada apa pun di antaranya. Simpul-lingkar (refleksivitas) dan jalan pintas (transitivitas) tidak digambar, karena dapat dibaca dari diagram. Gambar menunjukkan pembagi dari ${M.TOP}, ${set(M.DIVS)}, dengan ${M.COVERS.length} sisi: ${M.COVERS.map(([a, b]) => `${a}–${b}`).join(', ')}.</p>
      <p>Dua elemen <b>dapat dibandingkan</b> jika salah satunya berada di bawah yang lain. Di sini ${M.INCOMPARABLE.map(([a, b]) => `${a} and ${b}`).join(', ')} tidak: tidak ada yang membagi yang lain. Itulah yang membuat urutannya <i>parsial</i>. <b>Rantai</b> adalah himpunan elemen yang setiap pasangannya dapat dibandingkan, seperti ${M.CHAINS[0].join(' | ')} dan ${M.CHAINS[1].join(' | ')}, yang didaki pada gambar.</p>
      <p><b>Urutan total</b> membuat setiap pasangan dapat dibandingkan, seperti ≤ pada bilangan bulat. Urutan parsial memodelkan prasyarat: sebuah tugas dapat dimulai setelah semua yang ada di bawahnya selesai, dan <b>pengurutan topologis</b> mendaftar elemen-elemen dalam urutan yang menghormati semuanya.</p>`,
    cam: cam('poset'), lit: 'chain', look: {}, scene: 'poset',
    fig: "Pembagi dari 12",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  openA: { text: `Himpunan A: kelipatan 2 di U.`, facts: () => [['A', set(M.A)], ['|A|', M.A.length]] },
  openB: { text: `Himpunan B: kelipatan 3 di U.`, facts: () => [['B', set(M.B)], ['|B|', M.B.length]] },
  elements: { text: "Kedua belas elemen U, masing-masing ditempatkan di daerahnya: hanya A, keduanya, hanya B, atau bukan keduanya.", facts: () => [["di keduanya", set(M.INTER)], ["di luar keduanya", set(M.members(M.OPS[3][2]))]] },
  opsA: { text: "Himpunan A: kelipatan 2.", facts: () => [['|A|', M.A.length]] },
  opsB: { text: "Himpunan B: kelipatan 3.", facts: () => [['|B|', M.B.length]] },
  result: { text: "Anggota hasil operasi yang ditampilkan, terangkat dan menyala.", facts: s => { const o = M.OPS[M.opsAt(at(s, 'ops')).k]; return [[o[1], `${o[0]} = ${set(M.members(o[2]))}`], ['size', M.members(o[2]).length]]; } },
  domain: { text: "Daerah asal: setiap elemen memiliki tepat satu panah keluar.", facts: s => [['size', M.FUNCS[M.funcsAt(at(s, 'funcs')).k][1].length]] },
  codomain: { text: "Daerah kawan. Merah: terkena lebih dari sekali, atau tidak sama sekali.", facts: s => [['size', M.FUNCS[M.funcsAt(at(s, 'funcs')).k][2].length]] },
  arrows: { text: "Panah-panah fungsi.", facts: s => { const f = M.FUNCS[M.funcsAt(at(s, 'funcs')).k]; return [['kind', f[0]], ['one-to-one', yes(M.injective(f))], ['onto', yes(M.surjective(f))]]; } },
  list: { text: "Daftar yang dianggap memuat semua barisan biner tak hingga (enam digit pertama dari enam barisan pertama ditampilkan). Diagonalnya menyala merah.", facts: () => [['diagonal', M.DIAG.join('') + '…']] },
  flipped: { text: "Diagonal dengan setiap digit dibalik: berbeda dari barisan i pada digit i, sehingga tidak ada dalam daftar.", facts: () => [["barisan baru", M.FLIP + '…']] },
  classes: { text: `Kelas ekuivalen dari kongruensi mod ${M.MOD}: bilangan dengan sisa 0, 1, dan 2.`, facts: () => M.CLASSES.map((c, r) => [`[${r}]`, `${set(c)}, …`]) },
  numbers: { text: "Bilangan 0 sampai 11, masing-masing dijatuhkan ke satu kelasnya.", facts: s => { const k = Math.min(M.equivAt(at(s, 'equiv')).k, M.EQ_SET.length - 1); return [['now', `${k} → [${k % M.MOD}]`]]; } },
  hasse: { text: `Diagram Hasse dari pembagi ${M.TOP} terhadap keterbagian: naik sepanjang sisi berarti “membagi”.`, facts: () => [['elements', M.DIVS.length], ['edges', M.COVERS.length]] },
  chain: { text: "Rantai: himpunan elemen yang setiap dua elemennya dapat dibandingkan.", facts: s => [['chain', M.CHAINS[M.posetAt(at(s, 'poset')).c].join(' | ')]] },
};

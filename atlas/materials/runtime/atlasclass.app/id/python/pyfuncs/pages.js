// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { pre, outPre, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = -0.5, dy = 0.4, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
const maxDepth = t => Math.max(...t.steps.map(s => s.frames.length));
const [aA, aB] = outLines(T.area)[0].split(' ');
const [scCount, scResult] = outLines(T.scope)[0].split(' ');
const limit = outLines(T.deep)[0];
// what each call of a function returned, in order, read off the trace
const returns = (t, fn) => t.steps.filter(s => s.frames.at(-1)?.fn === fn && s.frames.at(-1).ret).map(s => s.frames.at(-1).ret.v);
const [sq3, sq4] = returns(T.stack, 'square');

export const PAGES = [
  {
    kicker: "Bab 3", title: "Fungsi", sub: "pemanggilan, frame, dan rekursi",
    body: `
      <p class="lede">Sebuah <b>fungsi</b> adalah blok kode bernama yang berjalan saat <b>dipanggil</b>. Ia menerima nilai lewat <b>parameter</b>-nya dan mengembalikan satu nilai dengan <code>return</code>.</p>
      ${pre(T.area.code)}
      ${outPre(T.area)}
      <p><code>def</code> tidak menjalankan badannya. Ia membuat objek fungsi dan mengikat nama <code>area</code> padanya, seperti <code>=</code>: langkah pertama pada figur menggambar anak panah itu.</p>
      <p>Sebuah <b>pemanggilan</b>, <code>area(3, 4)</code>, membuat <b>frame</b> baru untuk pemanggilan itu, mengikat parameter <code>w</code> dan <code>h</code> ke argumen 3 dan 4, lalu menjalankan badan di dalamnya. <code>return w * h</code> mengakhiri pemanggilan; nilainya, 12, menggantikan pemanggilan itu, sehingga <code>a</code> menjadi ${aA}. Frame itu lalu hilang. Pemanggilan kedua mendapat frame baru miliknya sendiri, dengan <code>w</code> terikat ke nilai <code>a</code>, dan menghasilkan ${aB}.</p>
      <p>Fungsi memungkinkan program ditulis, diuji, dan dibaca dalam potongan kecil, dan memungkinkan sebuah potongan dipakai lagi tanpa disalin: <b>dekomposisi</b>. Fungsi yang baik melakukan satu hal, dan namanya menyebutkan hal itu.</p>`,
    cam: cam('area'), lit: 'areaF', look: {}, scene: 'area',
    fig: "Sebuah pemanggilan mendapat sebuah frame",
  },
  {
    kicker: '3.1', title: "Parameter dan argumen", sub: "menurut posisi, menurut keyword, dan default",
    body: `
      <p class="lede"><b>Parameter</b> adalah nama dalam definisi fungsi; <b>argumen</b> adalah nilai yang dikirim oleh sebuah pemanggilan. Setiap pemanggilan mengikat parameter ke argumennya, dalam frame miliknya sendiri.</p>
      ${pre(T.greet.code)}
      ${outPre(T.greet)}
      <p>Argumen dicocokkan dengan parameter <b>menurut posisi</b>, pertama ke pertama. Parameter dengan <b>nilai default</b> (<code>greeting="Hello"</code>) boleh dihilangkan: pemanggilan pertama mengirim satu argumen, dan <code>greeting</code> adalah <code>"Hello"</code>. Sebuah <b>argumen keyword</b> menyebut nama parameternya, jadi urutan tidak lagi penting: pemanggilan ketiga mengirim <code>greeting</code> lebih dulu.</p>
      <p>Parameter dengan default ditaruh setelah yang tanpa default. Sebuah pemanggilan harus memberi setiap parameter yang tidak punya default:</p>
      ${pre(T.missing.code)}
      ${outPre(T.missing)}
      <p>Sebuah default dihitung sekali, saat <code>def</code> berjalan, bukan pada setiap pemanggilan. Untuk angka atau string hal itu tidak pernah jadi masalah; tetapi default berupa list akan menjadi satu list yang dipakai bersama oleh setiap pemanggilan, jadi tulis <code>items=None</code> dan buat list-nya di dalam fungsi.</p>`,
    cam: cam('greet'), lit: 'greetF', look: {}, scene: 'greet',
    fig: "Tiga pemanggilan, tiga frame",
  },
  {
    kicker: '3.2', title: "return dan print", sub: "mengembalikan nilai tidak sama dengan menampilkannya",
    body: `
      <p class="lede"><code>print</code> menampilkan nilai di konsol. <code>return</code> menyerahkan nilai kembali ke kode yang memanggil fungsi. Keduanya mudah tertukar, karena di shell keduanya membuat sebuah nilai muncul.</p>
      ${pre(T.ret.code)}
      ${outPre(T.ret)}
      <p><code>show(5)</code> mencetak 10, tetapi tidak mengembalikan apa-apa, dan fungsi yang berakhir tanpa <code>return</code> mengembalikan <code>None</code>. Jadi <code>a</code> adalah ${val(T.ret, 'a')}, yang dicetak oleh baris terakhir. <code>double(5)</code> tidak mencetak apa-apa dan mengembalikan 10, jadi <code>b</code> adalah ${val(T.ret, 'b')}, nilai yang bisa terus dipakai program.</p>
      <p>Pilih fungsi yang mengembalikan hasilnya: nilai yang dikembalikan bisa dicetak, disimpan, dibandingkan, atau dikirim ke fungsi lain; nilai yang dicetak hanya bisa dibaca. <code>return</code> juga langsung mengakhiri pemanggilan, bahkan dari dalam perulangan, jadi fungsi bisa mengembalikan nilai begitu ia tahu jawabannya.</p>`,
    cam: cam('ret'), lit: 'retF', look: {}, scene: 'ret',
    fig: "print, atau return",
  },
  {
    kicker: '3.3', title: "Nama lokal dan global", sub: "setiap pemanggilan punya miliknya sendiri",
    body: `
      <p class="lede">Nama yang ditugaskan di dalam fungsi bersifat <b>lokal</b>: ia hidup di frame pemanggilan itu dan hilang saat pemanggilan kembali. Nama yang ditugaskan di luar semua fungsi bersifat <b>global</b>.</p>
      ${pre(T.scope.code)}
      ${outPre(T.scope)}
      <p>Figur menunjukkan dua <code>count</code>. Menugaskan <code>count = 99</code> di dalam <code>bump</code> membuat nama lokal baru di frame <code>bump</code>; <code>count</code> global tidak tersentuh, jadi program mencetak ${scCount} dan ${scResult}.</p>
      <p>Untuk menemukan sebuah nama, Python mencari di frame lokal, lalu di frame fungsi pembungkus mana pun, lalu nama global, lalu nama bawaan seperti <code>print</code> dan <code>len</code> (aturan “LEGB”). Jadi sebuah fungsi bisa <i>membaca</i> variabel global yang tidak pernah ia tugaskan. Tetapi jika fungsi menugaskan sebuah nama di mana pun dalam badannya, nama itu lokal di seluruh badannya:</p>
      ${pre(T.noglobal.code)}
      ${outPre(T.noglobal)}
      ${pre(T.glob.code)}
      ${outPre(T.glob)}
      <p><code>global total</code> menyatakan bahwa <code>total</code> berarti nama global. Cara ini berhasil, tetapi fungsi yang mengubah variabel global lebih sulit diuji dan dipakai ulang daripada fungsi yang menerima argumen dan mengembalikan hasil; pakai seperlunya saja.</p>`,
    cam: cam('scope'), lit: 'scopeF', look: {}, scene: 'scope',
    fig: "Dua nama bernama count",
  },
  {
    kicker: '3.4', title: "Mengirim objek", sub: "sebuah parameter merujuk ke objek milik pemanggil",
    body: `
      <p class="lede">Memanggil fungsi mengikat setiap parameter ke <i>objek yang sama</i> dengan yang dirujuk argumen. Tidak ada yang disalin. Jadi sebuah fungsi bisa mengubah objek yang diberikan padanya, jika objek itu bisa berubah.</p>
      ${pre(T.mutate.code)}
      ${outPre(T.mutate)}
      <p>Sebuah <b>list</b> (Bab 4) adalah objek yang bisa berubah. Di <code>add_item</code>, <code>items</code> dan <code>nums</code> merujuk ke satu list, dan <code>items.append(4)</code> mengubahnya: pemanggil melihat angka 4.</p>
      <p><code>replace</code> berbeda: <code>items = [0]</code> membuat list baru dan mengikat ulang nama lokal <code>items</code> ke list itu. List milik pemanggil tidak tersentuh, dan list baru hilang saat pemanggilan kembali. Figur menunjukkan kedua anak panah dari frame pemanggilan.</p>
      <p>Beginilah cara Python mengirim setiap argumen (“lewat referensi objek”). Untuk int, float, string, dan tuple, yang tidak bisa diubah, tampaknya seperti mengirim salinan. Untuk list, dict, dan objek dari class buatanmu sendiri, perubahan oleh sebuah fungsi terlihat di luarnya, yang berguna, dan menjadi sumber bug bila tidak disengaja.</p>`,
    cam: cam('mutate'), lit: 'mutateR', look: {}, scene: 'mutate',
    fig: "Ubah, atau ikat ulang namanya",
  },
  {
    kicker: '3.5', title: "Tumpukan panggilan", sub: "fungsi yang memanggil fungsi",
    body: `
      <p class="lede">Sebuah fungsi bisa memanggil fungsi lain. Pemanggil menunggu, framenya tetap disimpan, sampai pemanggilan yang dibuatnya kembali. Frame-frame yang menunggu seperti ini membentuk <b>tumpukan pemanggilan</b> (call stack).</p>
      ${pre(T.stack.code)}
      ${outPre(T.stack)}
      <p>Figur menunjukkan tumpukan yang membesar dan mengecil. <code>print(sum_sq(3, 4))</code> memanggil <code>sum_sq</code>, yang framenya memuat <code>a</code> dan <code>b</code>. Ia memanggil <code>square(3)</code>: frame ketiga, di atas, yang mengembalikan ${sq3} lalu hilang. Kemudian <code>square(4)</code> mendapat frame baru dan mengembalikan ${sq4}. <code>sum_sq</code> menjumlahkannya dan mengembalikan ${outLines(T.stack)[0]}.</p>
      <p>Pada titik terdalamnya, ada ${maxDepth(T.stack)} frame di tumpukan: frame global, <code>sum_sq</code>, dan <code>square</code>. Hanya frame teratas yang sedang berjalan. Sebuah traceback (halaman 1.1) adalah tumpukan ini yang dicetak, dari frame global sampai pemanggilan tempat error terjadi.</p>`,
    cam: cam('stack'), lit: 'stackF', look: {}, scene: 'stack',
    fig: "Frame-frame di tumpukan",
  },
  {
    kicker: '3.6', title: "Rekursi", sub: "fungsi yang memanggil dirinya sendiri",
    body: `
      <p class="lede">Fungsi <b>rekursif</b> memanggil dirinya sendiri pada versi yang lebih kecil dari masalahnya. Ia membutuhkan <b>kasus dasar</b>, yang cukup kecil untuk dijawab langsung, supaya pemanggilan berhenti.</p>
      ${pre(T.fact.code)}
      ${outPre(T.fact)}
      <p><i>n</i>! (<i>n</i> faktorial) adalah 1 × 2 × … × <i>n</i>, dan <i>n</i>! = <i>n</i> × (<i>n</i> − 1)!. Figur menjalankan <code>fact(3)</code>. Ia belum bisa menjawab: ia membutuhkan <code>fact(2)</code>, yang membutuhkan <code>fact(1)</code>, kasus dasarnya, yang mengembalikan 1. Setiap pemanggilan yang menunggu punya frame sendiri dengan <code>n</code> miliknya: ${maxDepth(T.fact) - 1} frame <code>fact</code> ada di tumpukan sekaligus.</p>
      <p>Lalu pengembalian nilai terurai: <code>fact(1)</code> menghasilkan ${returns(T.fact, 'fact')[0]}, <code>fact(2)</code> menghasilkan 2 × 1 = ${returns(T.fact, 'fact')[1]}, dan <code>fact(3)</code> menghasilkan 3 × 2 = ${outLines(T.fact)[0]}.</p>
      ${pre(T.deep.code)}
      ${outPre(T.deep)}
      <p>Tanpa kasus dasar, pemanggilan tidak pernah berhenti. Python secara default mengizinkan ${limit} frame di tumpukan (<code>sys.getrecursionlimit()</code>), lalu memunculkan <code>${T.deep.err.type}</code>. Setiap fungsi rekursif juga bisa ditulis dengan perulangan; rekursi paling jelas bila masalahnya sendiri tersusun dari salinan masalah yang lebih kecil (mengurutkan separuh list, Bab 7).</p>`,
    cam: cam('fact', -0.5, 0.2), lit: 'factF', look: {}, scene: 'fact',
    fig: "fact(3), tiga frame dalamnya",
  },
  {
    kicker: '3.7', title: "Fungsi sebagai nilai", sub: "dan mengujinya",
    body: `
      <p class="lede">Fungsi adalah objek seperti yang lain: sebuah nama merujuk padanya, dan ia bisa dikirim ke fungsi lain, disimpan, atau dikembalikan. Tanpa tanda kurung, <code>inc</code> adalah fungsinya; dengan tanda kurung, <code>inc(5)</code> memanggilnya.</p>
      ${pre(T.higher.code)}
      ${outPre(T.higher)}
      <p><code>apply_twice</code> menerima fungsi <code>f</code> dan memanggilnya dua kali: dengan <code>inc</code> ia menambah 2, menghasilkan ${outLines(T.higher)[0]}; dengan <code>abs</code> bawaan, ia menghasilkan ${outLines(T.higher)[1]}. Figur menunjukkan <code>f</code> merujuk ke objek fungsi yang sama dengan <code>inc</code>.</p>
      <p>String tepat di bawah baris <code>def</code> adalah <b>docstring</b>: ia mendokumentasikan apa yang dilakukan fungsi, dan <code>help(apply_twice)</code> menampilkannya.</p>
      <p><code>assert</code> memeriksa sebuah kondisi dan memunculkan <code>AssertionError</code> jika kondisinya salah. Beberapa assert pada masukan yang jawabannya diketahui adalah <b>tes</b> yang paling sederhana; baris terakhir lolos tanpa suara. Fungsi yang salah gagal dengan jelas:</p>
      ${pre(T.failing.code)}
      ${outPre(T.failing)}
      <p>Ujilah kasus biasa dan kasus tepi: nol, kosong, satu item, bilangan negatif.</p>`,
    cam: cam('higher'), lit: 'higherR', look: {}, scene: 'higher',
    fig: "Sebuah fungsi dikirim sebagai argumen",
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});

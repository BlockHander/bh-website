// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { pre, outPre, outLines, memPlates } from '../run.js';

const cam = (scene, dx = -0.2, dy = 0.6, dist = 30, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const [aBal, bBal] = outLines(T.account)[0].split(' ');
const [ptStr, ptEq, ptIs] = outLines(T.point)[0].match(/^(\(.*\)) (\w+) (\w+)$/).slice(1);
const [dA, dB, dC] = outLines(T.dogs)[0].split(' ');
const [ty0, ty1, ty2, ln] = outLines(T.objects)[0].split(' ');
const fin = outLines(T.finally), mro = outLines(T.mro)[0].split(' ');

export const PAGES = [
  {
    kicker: "Bab 6", title: "Kelas dan pengecualian", sub: "membuat tipe buatanmu sendiri",
    body: `
      <p class="lede">Sebuah <b>class</b> mendefinisikan tipe objek baru: data apa yang dipegang setiap objek dan apa yang bisa dilakukannya. Setiap objek yang dibuat darinya adalah sebuah <b>instance</b>, dengan <b>atribut</b> miliknya sendiri.</p>
      ${pre(T.account.code)}
      ${outPre(T.account)}
      <p><code>Account("Ada")</code> membuat objek Account baru yang kosong dan memanggil method <code>__init__</code>-nya pada objek itu, dengan <code>self</code> merujuk ke objek baru dan <code>owner</code> ke "Ada". <code>self.owner = owner</code> menyimpan sebuah atribut pada objek itu. Figur menggambar setiap objek sebagai papan berisi atributnya.</p>
      <p><code>a</code> dan <code>b</code> adalah objek terpisah dari satu class, jadi <code>a.deposit(50)</code> hanya mengubah saldo <code>a</code>: program mencetak ${aBal} dan ${bBal}.</p>
      <p>Sebuah class membungkus data bersama fungsi yang bekerja padanya (<b>method</b>-nya), sehingga kode yang memakai Account cukup memanggil <code>deposit</code> tanpa perlu tahu bagaimana saldo disimpan. Itulah <b>enkapsulasi</b>, awal dari <b>pemrograman berorientasi objek</b>.</p>`,
    cam: cam('account'), lit: 'accountH', look: {}, scene: 'account',
    fig: "Dua akun, satu class",
  },
  {
    kicker: '6.1', title: "self dan method", sub: "objek yang dikerjakan sebuah method",
    body: `
      <p class="lede">Sebuah <b>method</b> adalah fungsi yang didefinisikan di dalam class. Memanggilnya pada sebuah objek, <code>c.tick()</code>, mengirim objek itu sebagai parameter pertama, yang menurut kebiasaan bernama <code>self</code>.</p>
      ${pre(T.counter.code)}
      ${outPre(T.counter)}
      <p><code>c.tick()</code> dan <code>Counter.tick(c)</code> adalah pemanggilan yang sama: Python menemukan <code>tick</code> di class milik <code>c</code> dan mengirim <code>c</code> sebagai <code>self</code>. Figur menunjukkan frame pemanggilan dengan anak panah <code>self</code> ke objek, sehingga <code>self.n += 1</code> mengubah atribut milik <code>c</code>. Dua pemanggilan menjadikannya ${outLines(T.counter)[0]}.</p>
      ${pre(T.noself.code)}
      ${outPre(T.noself)}
      <p>Lupa menulis <code>self</code> pada parameter method adalah kesalahan yang umum: pemanggilan tetap mengirim objek, dan tidak ada tempat untuknya. Di dalam sebuah method, jangkau atribut objek dan method lainnya lewat <code>self</code>: <code>n</code> saja akan menjadi nama lokal.</p>`,
    cam: cam('counter'), lit: 'counterF', look: {}, scene: 'counter',
    fig: "self adalah objeknya",
  },
  {
    kicker: '6.2', title: "Method khusus", sub: "mencetak dan membandingkan objekmu",
    body: `
      <p class="lede">Method yang namanya diawali dan diakhiri dua garis bawah adalah <b>method khusus</b> (method “dunder”). Python memanggilnya untukmu: <code>__init__</code> saat objek dibuat, <code>__str__</code> saat objek dicetak, <code>__eq__</code> untuk <code>==</code>.</p>
      ${pre(T.point.code)}
      ${outPre(T.point)}
      <p><code>print(p)</code> memanggil <code>p.__str__()</code> dan mencetak ${ptStr}. <code>p == q</code> memanggil <code>p.__eq__(q)</code>, yang membandingkan koordinat: ${ptEq}. Tetapi <code>p is q</code> adalah ${ptIs}: figur menunjukkan dua objek, sama nilainya tetapi bukan objek yang sama.</p>
      ${pre(T.repr.code)}
      ${outPre(T.repr)}
      <p>Tanpa <code>__eq__</code>, <code>==</code> kembali memakai <code>is</code>, sehingga dua objek yang tampak sama dibandingkan menghasilkan False; tanpa <code>__str__</code>, sebuah objek tercetak sebagai <code>&lt;__main__.Plain object at 0x…&gt;</code>. Yang lain termasuk <code>__len__</code> untuk <code>len()</code>, <code>__lt__</code> untuk <code>&lt;</code> (dan karena itu untuk pengurutan), dan <code>__add__</code> untuk <code>+</code>.</p>`,
    cam: cam('point'), lit: 'pointH', look: {}, scene: 'point',
    fig: "Sama, tetapi bukan yang itu juga",
  },
  {
    kicker: '6.3', title: "Atribut class dan atribut instance", sub: "dipakai bersama, atau masing-masing sendiri",
    body: `
      <p class="lede">Nama yang ditugaskan di badan class, di luar method mana pun, adalah <b>atribut class</b>, yang dipakai bersama oleh semua instance. Atribut yang diatur lewat <code>self</code> adalah <b>atribut instance</b>, satu set untuk setiap objek.</p>
      ${pre(T.dogs.code)}
      ${outPre(T.dogs)}
      <p>Mencari <code>a.kind</code> memeriksa atribut milik <code>a</code> lebih dulu, tidak menemukan <code>kind</code>, lalu lanjut ke class: ${dA}. <code>b.kind = "robot"</code> tidak mengubah class; ia memberi <code>b</code> sebuah atribut instance miliknya sendiri, yang menyembunyikan atribut class. Jadi <code>b.kind</code> adalah ${dB}, dan <code>Dog.kind</code> tetap ${dC}. Figur menggambar class dengan atributnya di atas kedua dog.</p>
      <p>Pakai atribut class untuk konstanta yang dibagi semua instance. Atribut class yang berupa list juga dipakai bersama, jadi <code>self.items.append(x)</code> padanya akan mengubah milik setiap instance: beri setiap instance list sendiri di <code>__init__</code>.</p>`,
    cam: cam('dogs'), lit: 'dogsH', look: {}, scene: 'dogs',
    fig: "Class, dan dua dog",
  },
  {
    kicker: '6.4', title: "Pewarisan", sub: "class yang dibangun di atas class lain",
    body: `
      <p class="lede">Sebuah class bisa <b>mewarisi</b> dari class lain: <code>class Square(Shape)</code> mendapat semua method milik Shape, dan bisa menambahkan method sendiri atau <b>menimpa</b> (override) dengan versi baru.</p>
      ${pre(T.shapes.code)}
      ${outPre(T.shapes)}
      <p><code>Square.__init__</code> memanggil <code>super().__init__("square")</code> untuk menjalankan persiapan Shape pada objek yang sama, lalu menambahkan <code>side</code>. Figur menangkap momen itu: dua frame <code>__init__</code> di tumpukan, keduanya dengan <code>self</code> menunjuk ke satu objek baru yang sama.</p>
      <p><code>s.describe()</code> tidak ada di Square, jadi Python menemukannya di Shape. Di dalamnya, <code>self.area()</code> mencari <code>area</code> pada objek itu lagi, mulai dari class-nya sendiri, Square, dan menemukan versi yang menimpa: ${outLines(T.shapes)[0]}. Method Shape yang memanggil versi yang tepat untuk setiap jenis bentuk disebut <b>polimorfisme</b>.</p>
      ${pre(T.mro.code)}
      ${outPre(T.mro)}
      <p>Sebuah B adalah sebuah A: <code>isinstance(B(), A)</code> adalah ${mro[1]}. Kebalikannya ${mro[3]}. Pakai pewarisan untuk hubungan “adalah sebuah”; untuk “memiliki” (mobil memiliki mesin), simpan objek lainnya sebagai atribut.</p>`,
    cam: cam('shapes', 0, 0.1, 31), lit: 'shapesF', look: {}, scene: 'shapes',
    fig: "super().__init__ pada objek yang sama",
  },
  {
    kicker: '6.5', title: "Menangani exception", sub: "try dan except",
    body: `
      <p class="lede">Error saat program berjalan memunculkan sebuah <b>exception</b>, yang mengakhiri program kecuali ada yang menangkapnya. Kode yang mungkin gagal ditaruh di blok <code>try</code>; blok <code>except</code> untuk jenis exception itu berjalan jika exception terjadi.</p>
      ${pre(T.catch.code)}
      ${outPre(T.catch)}
      <p><code>int("x")</code> memunculkan <code>ValueError</code>. Sisa blok <code>try</code> dilewati, <code>except</code> yang cocok berjalan, dan perulangan lanjut, sehingga totalnya ${outLines(T.catch).at(-1)}. Baris yang menyala di figur melompat dari baris yang gagal langsung ke <code>except</code>.</p>
      ${pre(T.finally.code)}
      ${outPre(T.finally)}
      <p>Blok <code>finally</code> selalu berjalan, bahkan saat <code>try</code> melakukan return: setiap pemanggilan mencetak “checked” sebelum nilainya kembali, jadi kedua baris itu muncul sebelum ${fin.at(-1)}. (Blok <code>else</code>, setelah except, berjalan hanya jika tidak ada yang dimunculkan.)</p>
      ${pre(T.uncaught.code)}
      ${outPre(T.uncaught)}
      <p>Tangkap hanya exception yang kamu duga dan bisa kamu tangani, dengan namanya: di sini errornya adalah <code>IndexError</code>, yang tidak cocok dengan <code>except KeyError</code>, jadi tidak tertangkap. <code>except:</code> tanpa jenis juga akan menyembunyikan bug sungguhan.</p>`,
    cam: cam('catch'), lit: 'catchC', look: {}, scene: 'catch',
    fig: "Melewati yang gagal",
  },
  {
    kicker: '6.6', title: "Memunculkan exception", sub: "menolak masukan yang buruk",
    body: `
      <p class="lede">Kodemu sendiri bisa memberi sinyal error dengan <code>raise</code>, dengan menyebut jenis exception dan sebuah pesan. Ia langsung mengakhiri fungsi, seperti <code>return</code>, tetapi pemanggil mendapat exception, bukan nilai.</p>
      ${pre(T.raise.code)}
      ${outPre(T.raise)}
      <p>Pemanggilan pertama mengembalikan 7. Pemanggilan kedua meminta lebih dari saldo, jadi <code>withdraw</code> memunculkan <code>ValueError</code>: framenya hilang, penugasan ke <code>left</code> tidak pernah terjadi, dan <code>except</code> milik pemanggil menangkapnya. <code>as e</code> mengikat exception itu, dan mencetaknya menghasilkan pesannya. <code>left</code> tetap ${outLines(T.raise).at(-1)}.</p>
      <p>Memunculkan exception lebih baik daripada mengembalikan nilai khusus seperti −1, yang bisa lupa diperiksa pemanggil. Pilih jenis yang cocok: <code>ValueError</code> untuk nilai yang buruk, <code>TypeError</code> untuk tipe yang salah. Program bisa mendefinisikan jenisnya sendiri, sebagai class yang mewarisi dari <code>Exception</code>.</p>`,
    cam: cam('raise'), lit: 'raiseF', look: {}, scene: 'raise',
    fig: "Sebuah exception, ditangkap oleh pemanggil",
  },
  {
    kicker: '6.7', title: "Semuanya adalah objek", sub: "termasuk fungsi dan class",
    body: `
      <p class="lede">Di Python setiap nilai adalah objek yang memiliki tipe, int dan string, juga fungsi dan class. Itulah sebabnya satu gambar, nama dengan anak panah ke objek, telah menggambarkan setiap program di buku ini.</p>
      ${pre(T.objects.code)}
      ${outPre(T.objects)}
      <p>Tipe <code>p</code> adalah class ${ty0}. Sebuah atribut bisa ditambahkan ke objek setelah objek itu dibuat, seperti <code>p.name</code> di sini (bisa, meski mengatur semua atribut di <code>__init__</code> lebih jelas). <code>f = len</code> membuat nama lain untuk fungsi bawaan itu, yang tipenya ${ty1}; <code>f(p.name)</code> memanggilnya dan menghasilkan ${ln}. Class <code>Pet</code> sendiri adalah sebuah objek, bertipe ${ty2}.</p>
      ${pre(T.attrs.code)}
      ${outPre(T.attrs)}
      <p>Bahkan sebuah int punya method. <code>dir(x)</code> mendaftar atribut sebuah objek, dan <code>help(x)</code> menjelaskannya: cara tercepat untuk mempelajari apa yang bisa dilakukan objek yang belum dikenal.</p>`,
    cam: cam('objects'), lit: 'objectsH', look: {}, scene: 'objects',
    fig: "Sebuah objek, sebuah fungsi, sebuah class",
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});

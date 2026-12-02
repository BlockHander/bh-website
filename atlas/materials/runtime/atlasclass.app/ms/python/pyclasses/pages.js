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
    kicker: "Bab 6", title: "Kelas dan pengecualian", sub: "mencipta jenis anda sendiri",
    body: `
      <p class="lede"><b>Kelas</b> mentakrifkan jenis objek baharu: data apa yang dipegang oleh setiap satu dan apa yang boleh dilakukannya. Setiap objek yang dibuat daripadanya ialah satu <b>instance</b>, dengan <b>atribut</b> sendiri.</p>
      ${pre(T.account.code)}
      ${outPre(T.account)}
      <p><code>Account("Ada")</code> mencipta objek Account yang baharu dan kosong serta memanggil kaedah <code>__init__</code>nya padanya, dengan <code>self</code> merujuk kepada objek baharu itu dan <code>owner</code> kepada "Ada". <code>self.owner = owner</code> menyimpan satu atribut pada objek itu. Rajah melukis setiap objek sebagai papan atributnya.</p>
      <p><code>a</code> dan <code>b</code> ialah objek berasingan bagi satu kelas, jadi <code>a.deposit(50)</code> hanya mengubah baki <code>a</code>: atur cara mencetak ${aBal} dan ${bBal}.</p>
      <p>Kelas menghimpunkan data bersama fungsi yang beroperasi padanya (<b>kaedah</b>nya), jadi kod yang menggunakan Account memanggil <code>deposit</code> tanpa perlu tahu bagaimana baki disimpan. Itulah <b>enkapsulasi</b>, permulaan <b>pengaturcaraan berorientasikan objek</b>.</p>`,
    cam: cam('account'), lit: 'accountH', look: {}, scene: 'account',
    fig: "Dua akaun, satu kelas",
  },
  {
    kicker: '6.1', title: "self dan kaedah", sub: "objek yang dikendalikan oleh kaedah",
    body: `
      <p class="lede"><b>Kaedah</b> ialah fungsi yang ditakrifkan dalam kelas. Memanggilnya pada objek, <code>c.tick()</code>, menghantar objek itu sebagai parameter pertama, yang dinamakan <code>self</code> mengikut konvensyen.</p>
      ${pre(T.counter.code)}
      ${outPre(T.counter)}
      <p><code>c.tick()</code> dan <code>Counter.tick(c)</code> ialah panggilan yang sama: Python mencari <code>tick</code> dalam kelas <code>c</code> dan menghantar <code>c</code> sebagai <code>self</code>. Rajah menunjukkan bingkai panggilan dengan anak panah <code>self</code> ke objek, jadi <code>self.n += 1</code> mengubah atribut <code>c</code>. Dua panggilan menjadikannya ${outLines(T.counter)[0]}.</p>
      ${pre(T.noself.code)}
      ${outPre(T.noself)}
      <p>Terlupa <code>self</code> dalam parameter kaedah ialah ralat biasa: panggilan tetap menghantar objek itu, dan tiada tempat untuknya. Di dalam kaedah, capai atribut dan kaedah lain objek melalui <code>self</code>: <code>n</code> sahaja akan menjadi nama setempat.</p>`,
    cam: cam('counter'), lit: 'counterF', look: {}, scene: 'counter',
    fig: "self ialah objek itu",
  },
  {
    kicker: '6.2', title: "Kaedah khas", sub: "mencetak dan membandingkan objek anda",
    body: `
      <p class="lede">Kaedah yang namanya bermula dan berakhir dengan dua garis bawah ialah <b>kaedah khas</b> (kaedah “dunder”). Python memanggilnya untuk anda: <code>__init__</code> apabila objek dicipta, <code>__str__</code> apabila ia dicetak, <code>__eq__</code> untuk <code>==</code>.</p>
      ${pre(T.point.code)}
      ${outPre(T.point)}
      <p><code>print(p)</code> memanggil <code>p.__str__()</code> dan mencetak ${ptStr}. <code>p == q</code> memanggil <code>p.__eq__(q)</code>, yang membandingkan koordinat: ${ptEq}. Tetapi <code>p is q</code> ialah ${ptIs}: rajah menunjukkan dua objek, sama nilai tetapi bukan objek yang sama.</p>
      ${pre(T.repr.code)}
      ${outPre(T.repr)}
      <p>Tanpa <code>__eq__</code>, <code>==</code> kembali kepada <code>is</code>, jadi dua objek yang kelihatan sama dibandingkan sebagai False; tanpa <code>__str__</code>, objek dicetak sebagai <code>&lt;__main__.Plain object at 0x…&gt;</code>. Yang lain termasuk <code>__len__</code> untuk <code>len()</code>, <code>__lt__</code> untuk <code>&lt;</code> (dan dengan itu untuk pengisihan), dan <code>__add__</code> untuk <code>+</code>.</p>`,
    cam: cam('point'), lit: 'pointH', look: {}, scene: 'point',
    fig: "Sama, tetapi bukan yang sama",
  },
  {
    kicker: '6.3', title: "Atribut kelas dan atribut instance", sub: "dikongsi, atau setiap satu miliknya sendiri",
    body: `
      <p class="lede">Nama yang ditetapkan dalam badan kelas, di luar mana-mana kaedah, ialah <b>atribut kelas</b>, dikongsi oleh setiap instance. Atribut yang ditetapkan melalui <code>self</code> ialah <b>atribut instance</b>, satu set bagi setiap objek.</p>
      ${pre(T.dogs.code)}
      ${outPre(T.dogs)}
      <p>Mencari <code>a.kind</code> menyemak atribut <code>a</code> sendiri dahulu, tidak menemui <code>kind</code>, lalu meneruskan ke kelas: ${dA}. <code>b.kind = "robot"</code> tidak mengubah kelas; ia memberi <code>b</code> atribut instance miliknya sendiri, yang melindungi atribut kelas. Jadi <code>b.kind</code> ialah ${dB}, dan <code>Dog.kind</code> masih ${dC}. Rajah melukis kelas dengan atributnya di atas dua ekor anjing.</p>
      <p>Gunakan atribut kelas untuk pemalar yang dikongsi oleh semua instance. Atribut kelas yang berupa senarai juga dikongsi, jadi <code>self.items.append(x)</code> padanya akan mengubah senarai setiap instance: beri setiap instance senarainya sendiri dalam <code>__init__</code>.</p>`,
    cam: cam('dogs'), lit: 'dogsH', look: {}, scene: 'dogs',
    fig: "Kelas, dan dua ekor anjing",
  },
  {
    kicker: '6.4', title: "Pewarisan", sub: "kelas yang dibina di atas kelas lain",
    body: `
      <p class="lede">Sesuatu kelas boleh <b>mewarisi</b> daripada kelas lain: <code>class Square(Shape)</code> mendapat semua kaedah Shape, dan boleh menambah kaedahnya sendiri atau <b>menimpanya</b> dengan versi baharu.</p>
      ${pre(T.shapes.code)}
      ${outPre(T.shapes)}
      <p><code>Square.__init__</code> memanggil <code>super().__init__("square")</code> untuk menjalankan persediaan Shape pada objek yang sama, kemudian menambah <code>side</code>. Rajah menangkap detik itu: dua bingkai <code>__init__</code> dalam tindanan, kedua-duanya dengan <code>self</code> menunjuk kepada satu objek baharu itu.</p>
      <p><code>s.describe()</code> tiada dalam Square, jadi Python menemuinya dalam Shape. Di dalamnya, <code>self.area()</code> mencari <code>area</code> pada objek itu semula, bermula daripada kelasnya sendiri, Square, dan menemui kaedah yang menimpa: ${outLines(T.shapes)[0]}. Kaedah Shape yang memanggil versi yang betul bagi setiap jenis bentuk ialah <b>polimorfisme</b>.</p>
      ${pre(T.mro.code)}
      ${outPre(T.mro)}
      <p>B ialah A: <code>isinstance(B(), A)</code> ialah ${mro[1]}. Sebaliknya ialah ${mro[3]}. Gunakan pewarisan untuk hubungan “ialah satu”; untuk “mempunyai” (kereta mempunyai enjin), simpan objek lain itu sebagai atribut.</p>`,
    cam: cam('shapes', 0, 0.1, 31), lit: 'shapesF', look: {}, scene: 'shapes',
    fig: "super().__init__ pada objek yang sama",
  },
  {
    kicker: '6.5', title: "Mengendalikan pengecualian", sub: "try dan except",
    body: `
      <p class="lede">Ralat semasa larian menimbulkan <b>pengecualian</b>, yang menamatkan atur cara melainkan ada sesuatu yang menangkapnya. Kod yang mungkin gagal diletakkan dalam blok <code>try</code>; blok <code>except</code> bagi jenis pengecualian itu dijalankan jika ia berlaku.</p>
      ${pre(T.catch.code)}
      ${outPre(T.catch)}
      <p><code>int("x")</code> menimbulkan <code>ValueError</code>. Baki blok <code>try</code> dilangkau, <code>except</code> yang sepadan dijalankan, dan gelung diteruskan, jadi jumlahnya ialah ${outLines(T.catch).at(-1)}. Garisan bercahaya dalam rajah melompat dari baris yang gagal terus ke <code>except</code>.</p>
      ${pre(T.finally.code)}
      ${outPre(T.finally)}
      <p>Blok <code>finally</code> sentiasa dijalankan, walaupun <code>try</code> memulangkan nilai: setiap panggilan mencetak “checked” sebelum nilainya dipulangkan, jadi kedua-dua baris datang sebelum ${fin.at(-1)}. (Blok <code>else</code>, selepas except, hanya dijalankan jika tiada apa-apa ditimbulkan.)</p>
      ${pre(T.uncaught.code)}
      ${outPre(T.uncaught)}
      <p>Tangkap hanya pengecualian yang anda jangka dan boleh kendalikan, mengikut nama: di sini ralat itu ialah <code>IndexError</code>, yang tidak sepadan dengan <code>except KeyError</code>, jadi ia tidak ditangkap. <code>except:</code> kosong juga akan menyembunyikan pepijat sebenar.</p>`,
    cam: cam('catch'), lit: 'catchC', look: {}, scene: 'catch',
    fig: "Melangkau yang gagal",
  },
  {
    kicker: '6.6', title: "Menimbulkan pengecualian", sub: "menolak input yang salah",
    body: `
      <p class="lede">Kod anda sendiri boleh menandakan ralat dengan <code>raise</code>, dengan memberi jenis pengecualian dan satu mesej. Ia menamatkan fungsi serta-merta, seperti <code>return</code>, tetapi pemanggil menerima pengecualian dan bukannya nilai.</p>
      ${pre(T.raise.code)}
      ${outPre(T.raise)}
      <p>Panggilan pertama memulangkan 7. Yang kedua meminta lebih daripada baki, jadi <code>withdraw</code> menimbulkan <code>ValueError</code>: bingkainya hilang, penetapan kepada <code>left</code> tidak pernah berlaku, dan <code>except</code> pemanggil menangkapnya. <code>as e</code> mengikat pengecualian itu, dan mencetaknya memberi mesejnya. <code>left</code> masih ${outLines(T.raise).at(-1)}.</p>
      <p>Menimbulkan pengecualian lebih baik daripada memulangkan nilai khas seperti −1, yang mungkin dilupakan oleh pemanggil untuk disemak. Pilih jenis yang sesuai: <code>ValueError</code> untuk nilai yang salah, <code>TypeError</code> untuk jenis yang salah. Atur cara boleh mentakrifkan jenis sendiri, sebagai kelas yang mewarisi daripada <code>Exception</code>.</p>`,
    cam: cam('raise'), lit: 'raiseF', look: {}, scene: 'raise',
    fig: "Satu pengecualian, ditangkap oleh pemanggil",
  },
  {
    kicker: '6.7', title: "Semuanya objek", sub: "termasuk fungsi dan kelas",
    body: `
      <p class="lede">Dalam Python setiap nilai ialah objek yang mempunyai jenis, int dan rentetan, begitu juga fungsi dan kelas. Itulah sebabnya satu gambar, nama dengan anak panah ke objek, telah menerangkan setiap atur cara dalam buku ini.</p>
      ${pre(T.objects.code)}
      ${outPre(T.objects)}
      <p>Jenis <code>p</code> ialah kelas ${ty0}. Atribut boleh ditambah pada objek selepas ia dicipta, seperti <code>p.name</code> di sini (boleh, walaupun menetapkan setiap atribut dalam <code>__init__</code> lebih jelas). <code>f = len</code> membuat nama lain bagi fungsi terbina dalam itu, yang jenisnya ialah ${ty1}; <code>f(p.name)</code> memanggilnya dan memberi ${ln}. Kelas <code>Pet</code> sendiri ialah objek, berjenis ${ty2}.</p>
      ${pre(T.attrs.code)}
      ${outPre(T.attrs)}
      <p>Malah int mempunyai kaedah. <code>dir(x)</code> menyenaraikan atribut objek, dan <code>help(x)</code> menerangkannya: cara terpantas untuk mengetahui apa yang boleh dilakukan oleh objek yang tidak dikenali.</p>`,
    cam: cam('objects'), lit: 'objectsH', look: {}, scene: 'objects',
    fig: "Satu objek, satu fungsi, satu kelas",
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});

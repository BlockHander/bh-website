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
    kicker: "Bab 3", title: "Fungsi", sub: "panggilan, bingkai dan rekursi",
    body: `
      <p class="lede"><b>Fungsi</b> ialah blok kod bernama yang dijalankan apabila ia <b>dipanggil</b>. Ia menerima nilai melalui <b>parameter</b>nya dan memulangkan satu dengan <code>return</code>.</p>
      ${pre(T.area.code)}
      ${outPre(T.area)}
      <p><code>def</code> tidak menjalankan badan. Ia membuat objek fungsi dan mengikat nama <code>area</code> kepadanya, seperti <code>=</code>: langkah pertama rajah melukis anak panah itu.</p>
      <p><b>Panggilan</b>, <code>area(3, 4)</code>, membuat <b>bingkai</b> baharu untuk panggilan itu, mengikat parameter <code>w</code> dan <code>h</code> kepada argumen 3 dan 4, dan menjalankan badan di dalamnya. <code>return w * h</code> menamatkan panggilan; nilainya, 12, menggantikan panggilan itu, jadi <code>a</code> menjadi ${aA}. Bingkai itu kemudian hilang. Panggilan kedua mendapat bingkai baharunya sendiri, dengan <code>w</code> terikat kepada nilai <code>a</code>, dan memberi ${aB}.</p>
      <p>Fungsi membolehkan atur cara ditulis, diuji dan dibaca dalam bahagian kecil, dan membolehkan sesuatu bahagian digunakan semula tanpa menyalinnya: <b>penguraian</b>. Fungsi yang baik melakukan satu perkara, dan namanya menyatakan perkara itu.</p>`,
    cam: cam('area'), lit: 'areaF', look: {}, scene: 'area',
    fig: "Setiap panggilan mendapat satu bingkai",
  },
  {
    kicker: '3.1', title: "Parameter dan argumen", sub: "mengikut kedudukan, mengikut kata kunci, dan nilai lalai",
    body: `
      <p class="lede"><b>Parameter</b> ialah nama dalam takrifan fungsi; <b>argumen</b> ialah nilai yang dihantar oleh panggilan. Setiap panggilan mengikat parameter kepada argumennya, dalam bingkai tersendiri.</p>
      ${pre(T.greet.code)}
      ${outPre(T.greet)}
      <p>Argumen sepadan dengan parameter <b>mengikut kedudukan</b>, yang pertama dengan yang pertama. Parameter yang mempunyai <b>nilai lalai</b> (<code>greeting="Hello"</code>) boleh ditinggalkan: panggilan pertama menghantar satu argumen, dan <code>greeting</code> ialah <code>"Hello"</code>. <b>Argumen kata kunci</b> menamakan parameternya, jadi tertib tidak lagi penting: panggilan ketiga menghantar <code>greeting</code> dahulu.</p>
      <p>Parameter yang mempunyai nilai lalai datang selepas yang tidak mempunyainya. Panggilan mesti memberi setiap parameter yang tiada nilai lalai:</p>
      ${pre(T.missing.code)}
      ${outPre(T.missing)}
      <p>Nilai lalai dikira sekali, apabila <code>def</code> dijalankan, bukan pada setiap panggilan. Untuk nombor atau rentetan itu tidak pernah menjadi masalah; tetapi senarai lalai akan menjadi satu senarai yang dikongsi oleh setiap panggilan, jadi tulis <code>items=None</code> dan buat senarai di dalam fungsi.</p>`,
    cam: cam('greet'), lit: 'greetF', look: {}, scene: 'greet',
    fig: "Tiga panggilan, tiga bingkai",
  },
  {
    kicker: '3.2', title: "return dan print", sub: "memulangkan nilai tidak sama dengan menunjukkannya",
    body: `
      <p class="lede"><code>print</code> menunjukkan nilai pada konsol. <code>return</code> menyerahkan nilai kepada kod yang memanggil fungsi. Keduanya mudah keliru, kerana dalam shell kedua-duanya menyebabkan nilai muncul.</p>
      ${pre(T.ret.code)}
      ${outPre(T.ret)}
      <p><code>show(5)</code> mencetak 10, tetapi tidak memulangkan apa-apa, dan fungsi yang berakhir tanpa <code>return</code> memulangkan <code>None</code>. Jadi <code>a</code> ialah ${val(T.ret, 'a')}, yang dicetak oleh baris terakhir. <code>double(5)</code> tidak mencetak apa-apa dan memulangkan 10, jadi <code>b</code> ialah ${val(T.ret, 'b')}, nilai yang boleh terus digunakan oleh atur cara.</p>
      <p>Pilih fungsi yang memulangkan hasilnya: nilai yang dipulangkan boleh dicetak, disimpan, dibandingkan atau dihantar kepada fungsi lain; nilai yang dicetak hanya boleh dibaca. <code>return</code> juga menamatkan panggilan serta-merta, malah dari dalam gelung, jadi fungsi boleh memulangkan nilai sebaik sahaja ia tahu jawapannya.</p>`,
    cam: cam('ret'), lit: 'retF', look: {}, scene: 'ret',
    fig: "print, atau return",
  },
  {
    kicker: '3.3', title: "Nama setempat dan nama global", sub: "setiap panggilan mempunyai namanya sendiri",
    body: `
      <p class="lede">Nama yang ditetapkan di dalam fungsi ialah <b>setempat</b>: ia hidup dalam bingkai panggilan itu dan hilang apabila panggilan memulangkan nilai. Nama yang ditetapkan di luar semua fungsi ialah <b>global</b>.</p>
      ${pre(T.scope.code)}
      ${outPre(T.scope)}
      <p>Rajah menunjukkan dua <code>count</code>. Menetapkan <code>count = 99</code> di dalam <code>bump</code> membuat nama setempat baharu dalam bingkai <code>bump</code>; <code>count</code> global tidak terjejas, jadi atur cara mencetak ${scCount} dan ${scResult}.</p>
      <p>Untuk mencari nama, Python melihat dalam bingkai setempat, kemudian dalam fungsi yang melingkunginya, kemudian nama global, kemudian nama terbina dalam seperti <code>print</code> dan <code>len</code> (peraturan “LEGB”). Jadi fungsi boleh <i>membaca</i> nama global yang tidak pernah ditetapkannya. Tetapi jika fungsi menetapkan sesuatu nama di mana-mana dalam badannya, nama itu setempat di mana-mana dalam fungsi itu:</p>
      ${pre(T.noglobal.code)}
      ${outPre(T.noglobal)}
      ${pre(T.glob.code)}
      ${outPre(T.glob)}
      <p><code>global total</code> mengisytiharkan bahawa <code>total</code> bermaksud nama global. Ia berfungsi, tetapi fungsi yang mengubah nama global lebih sukar diuji dan digunakan semula berbanding fungsi yang menerima argumen dan memulangkan hasil; gunakannya dengan jarang.</p>`,
    cam: cam('scope'), lit: 'scopeF', look: {}, scene: 'scope',
    fig: "Dua nama bernama count",
  },
  {
    kicker: '3.4', title: "Menghantar objek", sub: "parameter merujuk kepada objek pemanggil",
    body: `
      <p class="lede">Memanggil fungsi mengikat setiap parameter kepada <i>objek yang sama</i> yang dirujuk oleh argumen. Tiada apa yang disalin. Jadi fungsi boleh mengubah objek yang diberikan kepadanya, jika objek itu boleh berubah.</p>
      ${pre(T.mutate.code)}
      ${outPre(T.mutate)}
      <p><b>Senarai</b> (Bab 4) ialah objek yang boleh berubah. Dalam <code>add_item</code>, <code>items</code> dan <code>nums</code> merujuk kepada satu senarai, dan <code>items.append(4)</code> mengubahnya: pemanggil melihat 4 itu.</p>
      <p><code>replace</code> berbeza: <code>items = [0]</code> membuat senarai baharu dan mengikat semula nama setempat <code>items</code> kepadanya. Senarai pemanggil tidak terjejas, dan senarai baharu itu hilang apabila panggilan memulangkan nilai. Rajah menunjukkan kedua-dua anak panah dari bingkai panggilan.</p>
      <p>Beginilah cara Python menghantar setiap argumen (“mengikut rujukan objek”). Bagi int, float, rentetan dan tuple, yang tidak boleh diubah, ia kelihatan seperti menghantar salinan. Bagi senarai, dict dan objek kelas anda sendiri, perubahan fungsi kelihatan di luarnya, yang berguna, dan menjadi punca pepijat apabila tidak dimaksudkan.</p>`,
    cam: cam('mutate'), lit: 'mutateR', look: {}, scene: 'mutate',
    fig: "Ubahnya, atau ikat semula nama",
  },
  {
    kicker: '3.5', title: "Tindanan panggilan", sub: "fungsi memanggil fungsi",
    body: `
      <p class="lede">Satu fungsi boleh memanggil fungsi lain. Pemanggil menunggu, bingkainya dikekalkan, sehingga panggilan yang dibuatnya memulangkan nilai. Bingkai yang menunggu sebegini membentuk <b>tindanan panggilan</b>.</p>
      ${pre(T.stack.code)}
      ${outPre(T.stack)}
      <p>Rajah menunjukkan tindanan membesar dan mengecil. <code>print(sum_sq(3, 4))</code> memanggil <code>sum_sq</code>, yang bingkainya memegang <code>a</code> dan <code>b</code>. Ia memanggil <code>square(3)</code>: bingkai ketiga, di atas, yang memulangkan ${sq3} dan hilang. Kemudian <code>square(4)</code> mendapat bingkai baharu dan memulangkan ${sq4}. <code>sum_sq</code> menambahnya dan memulangkan ${outLines(T.stack)[0]}.</p>
      <p>Pada tahap paling dalam, ${maxDepth(T.stack)} bingkai berada dalam tindanan: bingkai global, <code>sum_sq</code> dan <code>square</code>. Hanya bingkai teratas yang sedang berjalan. Traceback (halaman 1.1) ialah tindanan ini yang dicetak, dari bingkai global ke bawah hingga panggilan tempat ralat berlaku.</p>`,
    cam: cam('stack'), lit: 'stackF', look: {}, scene: 'stack',
    fig: "Bingkai dalam tindanan",
  },
  {
    kicker: '3.6', title: "Rekursi", sub: "fungsi yang memanggil dirinya sendiri",
    body: `
      <p class="lede">Fungsi <b>rekursif</b> memanggil dirinya sendiri pada versi masalahnya yang lebih kecil. Ia memerlukan <b>kes asas</b>, cukup kecil untuk dijawab terus, supaya panggilan berhenti.</p>
      ${pre(T.fact.code)}
      ${outPre(T.fact)}
      <p><i>n</i>! (<i>n</i> faktorial) ialah 1 × 2 × … × <i>n</i>, dan <i>n</i>! = <i>n</i> × (<i>n</i> − 1)!. Rajah menjalankan <code>fact(3)</code>. Ia belum dapat menjawab: ia memerlukan <code>fact(2)</code>, yang memerlukan <code>fact(1)</code>, kes asas, yang memulangkan 1. Setiap panggilan yang menunggu mempunyai bingkainya sendiri dengan <code>n</code> sendiri: ${maxDepth(T.fact) - 1} bingkai <code>fact</code> berada dalam tindanan serentak.</p>
      <p>Kemudian pemulangan menguraikan: <code>fact(1)</code> memberi ${returns(T.fact, 'fact')[0]}, <code>fact(2)</code> memberi 2 × 1 = ${returns(T.fact, 'fact')[1]}, dan <code>fact(3)</code> memberi 3 × 2 = ${outLines(T.fact)[0]}.</p>
      ${pre(T.deep.code)}
      ${outPre(T.deep)}
      <p>Tanpa kes asas, panggilan tidak pernah berhenti. Python membenarkan ${limit} bingkai dalam tindanan secara lalai (<code>sys.getrecursionlimit()</code>), kemudian menimbulkan <code>${T.deep.err.type}</code>. Setiap fungsi rekursif juga boleh ditulis dengan gelung; rekursi paling jelas apabila masalah itu sendiri terdiri daripada salinan masalah yang lebih kecil (mengisih separuh senarai, Bab 7).</p>`,
    cam: cam('fact', -0.5, 0.2), lit: 'factF', look: {}, scene: 'fact',
    fig: "fact(3), tiga bingkai dalam",
  },
  {
    kicker: '3.7', title: "Fungsi sebagai nilai", sub: "dan mengujinya",
    body: `
      <p class="lede">Fungsi ialah objek seperti yang lain: nama merujuk kepadanya, dan ia boleh dihantar kepada fungsi lain, disimpan, atau dipulangkan. Tanpa tanda kurung, <code>inc</code> ialah fungsi itu; dengan tanda kurung, <code>inc(5)</code> memanggilnya.</p>
      ${pre(T.higher.code)}
      ${outPre(T.higher)}
      <p><code>apply_twice</code> menerima fungsi <code>f</code> dan memanggilnya dua kali: dengan <code>inc</code> ia menambah 2, memberi ${outLines(T.higher)[0]}; dengan fungsi terbina dalam <code>abs</code>, ia memberi ${outLines(T.higher)[1]}. Rajah menunjukkan <code>f</code> merujuk kepada objek fungsi yang sama dengan <code>inc</code>.</p>
      <p>Rentetan tepat di bawah baris <code>def</code> ialah <b>docstring</b>: ia mendokumenkan apa yang dilakukan oleh fungsi, dan <code>help(apply_twice)</code> menunjukkannya.</p>
      <p><code>assert</code> menyemak syarat dan menimbulkan <code>AssertionError</code> jika ia palsu. Beberapa assert pada input yang jawapannya diketahui ialah <b>ujian</b> yang paling mudah; baris terakhir lulus dengan senyap. Fungsi yang salah gagal dengan jelas:</p>
      ${pre(T.failing.code)}
      ${outPre(T.failing)}
      <p>Uji kes biasa dan kes tepi: sifar, kosong, satu item, nombor negatif.</p>`,
    cam: cam('higher'), lit: 'higherR', look: {}, scene: 'higher',
    fig: "Fungsi dihantar sebagai argumen",
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});

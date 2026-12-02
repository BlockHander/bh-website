// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 29, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// counts after each pass of the word loop
const countRows = T.count.steps.filter(s => s.line === 3).map(s => [code(valueOf(s, 'w')), code(valueOf(s, 'counts'))]);
const [h12, h20, hm3] = outLines(T.hashes)[0].split(' '), mods = outLines(T.hashes)[1].split(' ');
const opsAfter = i => valueOf(T.ops.steps[i], 'ages');
const [fileTotal] = outLines(T.files);
const totals = [...new Set(T.files.steps.map(s => valueOf(s, 'total')))];
const so = outLines(T.setops);
const [, recAvg] = outLines(T.records)[0].split(' ');

export const PAGES = [
  {
    kicker: "Bab 5", title: "Dictionary, set, dan berkas", sub: "mencari sesuatu berdasarkan kunci",
    body: `
      <p class="lede">Sebuah <b>dictionary</b> (<code>dict</code>) menyimpan <b>pasangan kunci–nilai</b>: beri kuncinya dan ia mengembalikan nilainya. Jika list diindeks berdasarkan posisi, dictionary diindeks berdasarkan apa pun yang bisa menjadi kunci, seperti sebuah kata.</p>
      ${pre(T.count.code)}
      ${outPre(T.count)}
      <p>Menghitung kata adalah penggunaan klasiknya. <code>counts.get(w, 0)</code> mencari <code>w</code>, menghasilkan 0 jika belum ada, dan <code>counts[w] = … + 1</code> menyimpan hitungan baru di bawah kunci itu. Figur menumbuhkan dictionary lintasan demi lintasan:</p>
      ${tbl(['w', "hitungan setelahnya"], countRows)}
      <p><code>"the"</code> yang kedua menemukan kuncinya sudah ada, jadi hitungannya naik menjadi 2, bukan membuat pasangan baru. Kunci sebuah dictionary bersifat unik.</p>
      <p>Sebuah dictionary menemukan kunci dalam waktu yang kurang lebih sama berapa pun jumlah pasangan yang disimpannya, sedangkan mencari di list makin lambat seiring list membesar. Halaman berikutnya menunjukkan caranya.</p>`,
    cam: cam('count'), lit: 'countH', look: {}, scene: 'count',
    fig: "Menghitung kata",
  },
  {
    kicker: '5.1', title: "Hashing", sub: "bagaimana dictionary menemukan sebuah kunci",
    body: `
      <p class="lede">Sebuah dictionary menyimpan pasangannya dalam <b>tabel hash</b>, sebaris slot. Untuk menyimpan atau mencari sebuah kunci, Python menghitung <b>hash</b> kunci itu, sebuah angka, dan memakainya untuk memilih slot, sehingga bisa langsung ke sana tanpa mencari.</p>
      ${pre(T.hashtab.code)}
      ${outPre(T.hashtab)}
      <p>Figur memakai tabel dengan ${M.SLOTS} slot dan aturan paling sederhana: slot = hash % ${M.SLOTS}. Untuk int kecil, hash-nya adalah int itu sendiri (<code>hash(12)</code> adalah ${h12}, <code>hash(-3)</code> adalah ${hm3}), jadi 12 masuk ke slot ${mods[0]}. Tetapi 20 % ${M.SLOTS} juga ${mods[1]}: sebuah <b>tabrakan</b> (collision). Figur memindahkan 20 ke slot kosong berikutnya, ${M.PLACED[1].slot}, lalu 5 mendapati slotnya, ${mods[2]}, sudah terisi dan pindah ke ${M.PLACED[2].slot}.</p>
      <p>Mencari <code>colors[${M.LOOK}]</code> menelusuri jalur yang sama: hash, menuju slot ${M.PLACED[2].home}, menemukan kunci lain di sana, melangkah, dan menemukan ${M.LOOK}. Dengan sedikit tabrakan, itu satu atau dua langkah berapa pun ukuran tabelnya.</p>
      <p>Ini gambaran yang disederhanakan. Tabel Python yang sebenarnya melompat ke urutan slot yang diacak, bukan slot berikutnya, dan membesar (melakukan rehash pada setiap kunci) saat terisi dua pertiga, sehingga tabrakan tetap jarang. String juga punya hash, yang dihitung dari karakternya.</p>`,
    cam: cam('hash', -0.4, 0.8), lit: 'table', look: {}, scene: 'hash',
    fig: "Kunci menemukan slotnya",
  },
  {
    kicker: '5.2', title: "Memakai dictionary", sub: "mencari, menambah, mengubah, menghapus",
    body: `
      <p class="lede"><code>d[key]</code> mengambil nilai; <code>d[key] = value</code> menambah pasangan, atau mengganti nilainya jika kuncinya sudah ada; <code>del d[key]</code> menghapus satu pasangan.</p>
      ${pre(T.ops.code)}
      ${outPre(T.ops)}
      ${tbl(['line', "ages setelahnya"], T.ops.code.slice(1, 4).map((l, i) => [code(l), code(opsAfter(i + 1))]))}
      <p><code>ages["Bo"] = 17</code> mengubah nilai milik Bo; ia tidak menambah <code>"Bo"</code> kedua. Meminta kunci yang tidak ada dengan tanda kurung siku memunculkan <code>KeyError</code>, seperti pada baris terakhir.</p>
      ${pre(T.keyerr.code)}
      ${outPre(T.keyerr)}
      <p><code>get(key, default)</code> memberikan nilai default, bukan error, dan <code>get(key)</code> saja memberikan None. <code>setdefault</code> menambah pasangan hanya jika kuncinya belum ada. <code>key in d</code> menguji sebuah kunci, bukan nilai.</p>`,
    cam: cam('ops'), lit: 'opsH', look: {}, scene: 'ops',
    fig: "Pasangan ditambah, diubah, dihapus",
  },
  {
    kicker: '5.3', title: "Mengulang atas dictionary", sub: "keys, values, dan items",
    body: `
      <p class="lede">Perulangan <code>for</code> atas sebuah dictionary menghasilkan kuncinya. <code>d.values()</code> menghasilkan nilainya, dan <code>d.items()</code> menghasilkan setiap pasangan sebagai tuple, yang bisa dibongkar oleh perulangan.</p>
      ${pre(T.items.code)}
      ${outPre(T.items)}
      <p>Perulangan membongkar setiap pasangan ke <code>item</code> dan <code>n</code>, lalu mengumpulkan item yang sudah habis stoknya. <code>sum(stock.values())</code> menjumlahkan nilainya: ${outLines(T.items)[0].split(' ').at(-1)}.</p>
      ${pre(T.order.code)}
      ${outPre(T.order)}
      <p>Sejak Python 3.7, sebuah dictionary menjaga kuncinya dalam urutan penambahannya, jadi “b” muncul sebelum “a”. <code>sorted(d)</code> menghasilkan kunci yang terurut. Jangan menambah atau menghapus kunci saat mengulang atas dictionary: Python memunculkan <code>RuntimeError</code>. Ulangi atas <code>list(d)</code> sebagai gantinya.</p>`,
    cam: cam('items'), lit: 'itemsF', look: {}, scene: 'items',
    fig: "Setiap pasangan, dibongkar",
  },
  {
    kicker: '5.4', title: "Set", sub: "item unik, tanpa urutan",
    body: `
      <p class="lede">Sebuah <b>set</b> menyimpan item tanpa pengulangan dan tanpa urutan: seperti dictionary yang hanya berisi kunci tanpa nilai. Menguji <code>x in s</code> itu cepat, dengan hashing, seperti pada kunci dictionary.</p>
      ${pre(T.sets.code)}
      ${outPre(T.sets)}
      ${tbl(['operation', 'gives'], [["<code>a &amp; b</code>", "item yang ada di keduanya (irisan)"], ["<code>a | b</code>", "item yang ada di salah satunya (gabungan)"], ["<code>a - b</code>", "item yang ada di a tetapi tidak di b (selisih)"], ["<code>a &lt;= b</code>", "True jika setiap item a ada di b (himpunan bagian)"]])}
      <p><code>set([3, 1, 3, 2])</code> membuang 3 yang berulang. Figur menggambar setiap set sebagai sebaris item tanpa nomor indeks, karena set tidak punya posisi: <code>a[0]</code> adalah <code>TypeError</code>.</p>
      ${pre(T.setops.code)}
      ${outPre(T.setops)}
      <p>Set adalah cara cepat untuk menemukan item yang berbeda: “banana” memiliki ${so[0].split(' ')[0]} huruf berbeda. Set kosong ditulis <code>set()</code>, karena <code>{}</code> adalah dictionary kosong.</p>`,
    cam: cam('sets'), lit: 'setsH', look: {}, scene: 'sets',
    fig: "Keduanya, salah satu, hanya satu",
  },
  {
    kicker: '5.5', title: "Apa yang bisa menjadi kunci", sub: "nilai yang hashable",
    body: `
      <p class="lede">Sebuah kunci harus <b>hashable</b>: hash-nya tidak boleh berubah, kalau tidak dictionary akan mencari di slot yang salah. Nilai yang tidak bisa berubah, seperti int, string, dan tuple dari keduanya, adalah hashable. List, dictionary, dan set bukan.</p>
      ${pre(T.keys.code)}
      ${outPre(T.keys)}
      <p>Tuple berisi koordinat adalah kunci yang bagus untuk kotak pada grid. List di tempatnya memunculkan <code>TypeError</code>: list bisa berubah setelah disimpan, dan hash-nya ikut berubah.</p>
      ${pre(T.unhash.code)}
      ${outPre(T.unhash)}
      <p>Nilai yang sama punya hash yang sama, jadi sebuah kunci bisa dicari dengan nilai apa pun yang sama dengannya, bukan hanya objek yang sama. Nilai (value) tidak punya aturan seperti itu: value dictionary bisa apa saja, termasuk list.</p>`,
    cam: cam('keys'), lit: 'keysH', look: {}, scene: 'keys',
    fig: "Tuple sebagai kunci",
  },
  {
    kicker: '5.6', title: "Data bersarang", sub: "list berisi dictionary",
    body: `
      <p class="lede">Data nyata bersarang: sebuah list berisi catatan, masing-masing sebuah dictionary berisi field. Indeks selangkah demi selangkah, dari luar ke dalam.</p>
      ${pre(T.records.code)}
      ${outPre(T.records)}
      <p><code>ada</code> dan <code>people[0]</code> merujuk ke dictionary yang sama, catatan pertama, dan <code>people[0]["name"]</code> adalah namanya. Perulangan mengambil setiap catatan secara berurutan dan menambahkan field <code>"born"</code>-nya, dan <code>//</code> menghasilkan rata-rata bilangan bulat, ${recAvg}.</p>
      <p>Figur menggambar list itu, yang merujuk ke ${val(T.records, 'people').split('{').length - 1} dictionary, yang masing-masing merujuk ke value-nya: gambar frame dan anak panah yang sama seperti biasa, hanya satu tingkat lebih dalam. JSON, format tempat kebanyakan data web datang, langsung berpadanan dengan list dan dictionary seperti ini (modul <code>json</code> Python membaca dan menulisnya).</p>`,
    cam: cam('records', 0, 0.6, 30), lit: 'recordsH', look: {}, scene: 'records',
    fig: "Sebuah list berisi catatan",
  },
  {
    kicker: '5.7', title: "Membaca dan menulis file", sub: "with open",
    body: `
      <p class="lede"><code>open(name)</code> membuka file teks, dan perulangan <code>for</code> atas file itu menghasilkan barisnya satu per satu, masing-masing diakhiri baris baru. <code>with</code> menutup file saat bloknya berakhir, bahkan setelah terjadi error.</p>
      ${pre(T.files.code)}
      ${outPre(T.files)}
      <p>File <code>scores.txt</code> berisi ${M.FILE.length} baris berupa nama dan skor. Setiap baris dibersihkan dari baris barunya, dipecah pada koma, lalu dibongkar; <code>int</code> mengubah teks skor menjadi angka. Totalnya bergerak ${totals.join(', ')}.</p>
      ${pre(T.write.code)}
      ${outPre(T.write)}
      <p>Mode <code>"w"</code> membuka file untuk ditulis, menggantikan isinya (<code>"a"</code> menambah di akhir). <code>write</code> tidak menambah baris baru, jadi tulis <code>\\n</code> sendiri. <code>read()</code> menghasilkan seluruh file sebagai satu string.</p>
      ${pre(T.missing.code)}
      ${outPre(T.missing)}
      <p>Membuka file yang tidak ada memunculkan <code>FileNotFoundError</code> (Bab 6 menunjukkan cara menangkapnya). Nama relatif seperti <code>"scores.txt"</code> dicari di folder tempat program dijalankan.</p>`,
    cam: cam('files', 0.4, 0.4, 30), lit: 'file', look: {}, scene: 'files',
    fig: "Sebuah file, baris demi baris",
  },
];

const ha = s => M.hashAt(M.U(s, 'hash'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  table: { text: `Tabel hash dengan ${M.SLOTS} slot. Sebuah kunci masuk ke slot hash(key) % ${M.SLOTS}; jika slot itu berisi kunci lain, kunci bergeser (di sini, ke slot berikutnya). Mencari kunci menelusuri jalur yang sama.`,
    facts: s => M.PLACED.filter((_, j) => j < ha(s).done).map(P => [`key ${P.key}`, `slot ${P.slot}${P.tried.length ? ` (slot ${P.home} sudah terisi)` : ''}`]).concat([['slots', M.SLOTS]]).slice(0, 6) },
  key: { text: "Kunci yang sedang disimpan atau dicari. Hash-nya, angka yang dihitung dari nilainya, menentukan tempat pertama yang dilihat.", facts: s => [['key', ha(s).P.key], ["hash % 8", ha(s).P.home], ["masuk ke", `slot ${ha(s).P.slot}`]] },
  file: { text: `File yang dibaca program, ${M.FILE.length} baris teks. Perulangan for atas file yang terbuka mengambil satu baris per lintasan.`, facts: () => M.FILE.map((l, i) => [`line ${i + 1}`, l]) },
};

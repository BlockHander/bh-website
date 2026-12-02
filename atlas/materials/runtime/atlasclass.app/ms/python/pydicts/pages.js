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
    kicker: "Bab 5", title: "Kamus, set dan fail", sub: "mencari sesuatu mengikut kunci",
    body: `
      <p class="lede"><b>Kamus</b> (<code>dict</code>) menyimpan <b>pasangan kunci–nilai</b>: beri kunci dan ia memulangkan nilainya. Jika senarai diindeks mengikut kedudukan, kamus diindeks mengikut apa-apa yang boleh menjadi kunci, seperti satu perkataan.</p>
      ${pre(T.count.code)}
      ${outPre(T.count)}
      <p>Mengira perkataan ialah kegunaan klasik. <code>counts.get(w, 0)</code> mencari <code>w</code>, memberi 0 jika ia belum ada, dan <code>counts[w] = … + 1</code> menyimpan kiraan baharu di bawah kunci itu. Rajah mengembangkan kamus pusingan demi pusingan:</p>
      ${tbl(['w', "counts selepas itu"], countRows)}
      <p><code>"the"</code> yang kedua mendapati kuncinya sudah ada, jadi kiraannya naik kepada 2 dan bukannya membuat pasangan baharu. Kunci kamus adalah unik.</p>
      <p>Kamus menemui kunci dalam masa yang hampir sama walau berapa banyak pasangan yang dipegangnya, sedangkan mencari dalam senarai menjadi lebih perlahan apabila senarai membesar. Halaman seterusnya menunjukkan caranya.</p>`,
    cam: cam('count'), lit: 'countH', look: {}, scene: 'count',
    fig: "Mengira perkataan",
  },
  {
    kicker: '5.1', title: "Pencincangan", sub: "bagaimana kamus menemui kunci",
    body: `
      <p class="lede">Kamus menyimpan pasangannya dalam <b>jadual cincangan</b>, satu baris slot. Untuk menyimpan atau mencari kunci, Python mengira <b>cincangan</b> kunci itu, iaitu satu nombor, dan menggunakannya untuk memilih slot, supaya ia boleh terus ke sana tanpa mencari.</p>
      ${pre(T.hashtab.code)}
      ${outPre(T.hashtab)}
      <p>Rajah menggunakan jadual berisi ${M.SLOTS} slot dan peraturan paling mudah: slot = hash % ${M.SLOTS}. Bagi int kecil, cincangannya ialah int itu sendiri (<code>hash(12)</code> ialah ${h12}, <code>hash(-3)</code> ialah ${hm3}), jadi 12 pergi ke slot ${mods[0]}. Tetapi 20 % ${M.SLOTS} juga ialah ${mods[1]}: satu <b>perlanggaran</b>. Rajah menggerakkan 20 ke slot kosong seterusnya, ${M.PLACED[1].slot}, dan kemudian 5 mendapati slotnya ${mods[2]} sudah diambil lalu bergerak ke ${M.PLACED[2].slot}.</p>
      <p>Mencari <code>colors[${M.LOOK}]</code> menjejaki laluan yang sama: cincang, pergi ke slot ${M.PLACED[2].home}, temui kunci yang berbeza di situ, melangkah seterusnya, dan temui ${M.LOOK}. Dengan sedikit perlanggaran, itu hanya satu atau dua langkah walau berapa pun saiz jadual.</p>
      <p>Ini gambaran yang dipermudah. Jadual sebenar Python melompat ke urutan slot yang dikacau dan bukannya slot seterusnya, dan membesar (mencincang semula setiap kunci) apabila dua pertiga penuh, supaya perlanggaran jarang berlaku. Rentetan juga mempunyai cincangan, yang dikira daripada aksaranya.</p>`,
    cam: cam('hash', -0.4, 0.8), lit: 'table', look: {}, scene: 'hash',
    fig: "Kunci mencari slotnya",
  },
  {
    kicker: '5.2', title: "Menggunakan kamus", sub: "cari, tambah, ubah, buang",
    body: `
      <p class="lede"><code>d[key]</code> mendapatkan nilai; <code>d[key] = value</code> menambah pasangan, atau menggantikan nilai jika kunci sudah ada; <code>del d[key]</code> membuang satu.</p>
      ${pre(T.ops.code)}
      ${outPre(T.ops)}
      ${tbl(['line', "ages selepas itu"], T.ops.code.slice(1, 4).map((l, i) => [code(l), code(opsAfter(i + 1))]))}
      <p><code>ages["Bo"] = 17</code> mengubah nilai Bo; ia tidak menambah <code>"Bo"</code> kedua. Meminta kunci yang tiada dengan kurungan siku menimbulkan <code>KeyError</code>, seperti baris terakhir.</p>
      ${pre(T.keyerr.code)}
      ${outPre(T.keyerr)}
      <p><code>get(key, default)</code> memberi nilai lalai dan bukannya ralat, dan <code>get(key)</code> sahaja memberi None. <code>setdefault</code> menambah pasangan hanya jika kunci tiada. <code>key in d</code> menguji kunci, bukan nilai.</p>`,
    cam: cam('ops'), lit: 'opsH', look: {}, scene: 'ops',
    fig: "Pasangan ditambah, diubah, dibuang",
  },
  {
    kicker: '5.3', title: "Menggelung kamus", sub: "kunci, nilai dan item",
    body: `
      <p class="lede">Gelung <code>for</code> ke atas kamus memberi kuncinya. <code>d.values()</code> memberi nilai, dan <code>d.items()</code> memberi setiap pasangan sebagai tuple, yang boleh dinyahpak oleh gelung.</p>
      ${pre(T.items.code)}
      ${outPre(T.items)}
      <p>Gelung menyahpak setiap pasangan ke dalam <code>item</code> dan <code>n</code>, dan mengumpul item yang tiada lagi stok. <code>sum(stock.values())</code> menambah nilai: ${outLines(T.items)[0].split(' ').at(-1)}.</p>
      ${pre(T.order.code)}
      ${outPre(T.order)}
      <p>Sejak Python 3.7, kamus mengekalkan kuncinya mengikut tertib ia ditambah, jadi “b” datang sebelum “a”. <code>sorted(d)</code> memberi kunci yang terisih. Jangan tambah atau buang kunci semasa menggelung kamus: Python menimbulkan <code>RuntimeError</code>. Gelung <code>list(d)</code> sebaliknya.</p>`,
    cam: cam('items'), lit: 'itemsF', look: {}, scene: 'items',
    fig: "Setiap pasangan, dinyahpak",
  },
  {
    kicker: '5.4', title: "Set", sub: "item unik, tanpa tertib",
    body: `
      <p class="lede"><b>Set</b> memegang item tanpa pengulangan dan tanpa tertib: kamus yang hanya ada kunci tanpa nilai. Menguji <code>x in s</code> adalah pantas, melalui pencincangan, seperti kunci kamus.</p>
      ${pre(T.sets.code)}
      ${outPre(T.sets)}
      ${tbl(['operation', 'gives'], [["<code>a &amp; b</code>", "item dalam kedua-duanya (persilangan)"], ["<code>a | b</code>", "item dalam salah satu (kesatuan)"], ["<code>a - b</code>", "item dalam a tetapi bukan b (perbezaan)"], ["<code>a &lt;= b</code>", "True jika setiap item a ada dalam b (subset)"]])}
      <p><code>set([3, 1, 3, 2])</code> membuang 3 yang berulang. Rajah melukis setiap set sebagai satu baris item tanpa nombor indeks, kerana set tidak mempunyai kedudukan: <code>a[0]</code> ialah <code>TypeError</code>.</p>
      ${pre(T.setops.code)}
      ${outPre(T.setops)}
      <p>Set ialah cara pantas untuk mencari item yang berbeza: “banana” mempunyai ${so[0].split(' ')[0]} huruf yang berbeza. Set kosong ialah <code>set()</code>, kerana <code>{}</code> ialah kamus kosong.</p>`,
    cam: cam('sets'), lit: 'setsH', look: {}, scene: 'sets',
    fig: "Kedua-duanya, salah satu, satu sahaja",
  },
  {
    kicker: '5.5', title: "Apa yang boleh menjadi kunci", sub: "nilai yang boleh dicincang",
    body: `
      <p class="lede">Kunci mestilah <b>boleh dicincang</b>: cincangannya tidak boleh berubah, jika tidak kamus akan mencari di slot yang salah. Nilai yang tidak boleh berubah, seperti int, rentetan dan tuple daripadanya, boleh dicincang. Senarai, kamus dan set tidak boleh.</p>
      ${pre(T.keys.code)}
      ${outPre(T.keys)}
      <p>Tuple koordinat menjadi kunci yang baik untuk petak grid. Senarai di tempatnya menimbulkan <code>TypeError</code>: senarai boleh berubah selepas disimpan, dan cincangannya bersamanya.</p>
      ${pre(T.unhash.code)}
      ${outPre(T.unhash)}
      <p>Nilai yang sama mempunyai cincangan yang sama, jadi kunci boleh dicari dengan sebarang nilai yang sama dengannya, bukan hanya objek yang sama. Nilai tidak mempunyai peraturan sebegitu: nilai kamus boleh jadi apa-apa sahaja, termasuk senarai.</p>`,
    cam: cam('keys'), lit: 'keysH', look: {}, scene: 'keys',
    fig: "Tuple sebagai kunci",
  },
  {
    kicker: '5.6', title: "Data bersarang", sub: "senarai kamus",
    body: `
      <p class="lede">Data sebenar bersarang: senarai rekod, setiap satu kamus medan. Indeks langkah demi langkah, dari luar ke dalam.</p>
      ${pre(T.records.code)}
      ${outPre(T.records)}
      <p><code>ada</code> dan <code>people[0]</code> merujuk kepada kamus yang sama, rekod pertama, dan <code>people[0]["name"]</code> ialah namanya. Gelung mengambil setiap rekod secara bergilir dan menambah medan <code>"born"</code>nya, dan <code>//</code> memberi purata nombor bulat, ${recAvg}.</p>
      <p>Rajah melukis senarai itu, yang merujuk kepada ${val(T.records, 'people').split('{').length - 1} kamus, yang masing-masing merujuk kepada nilainya: gambar bingkai-dan-anak-panah yang sama seperti biasa, satu aras lebih dalam. JSON, format yang digunakan oleh kebanyakan data web, dipetakan terus kepada senarai dan kamus seperti ini (modul <code>json</code> Python membaca dan menulisnya).</p>`,
    cam: cam('records', 0, 0.6, 30), lit: 'recordsH', look: {}, scene: 'records',
    fig: "Senarai rekod",
  },
  {
    kicker: '5.7', title: "Membaca dan menulis fail", sub: "with open",
    body: `
      <p class="lede"><code>open(name)</code> membuka fail teks, dan gelung <code>for</code> ke atas fail memberi barisnya satu demi satu, masing-masing berakhir dengan baris baharu. <code>with</code> menutup fail apabila bloknya tamat, walaupun selepas ralat.</p>
      ${pre(T.files.code)}
      ${outPre(T.files)}
      <p>Fail <code>scores.txt</code> memegang ${M.FILE.length} baris nama dan skor. Setiap baris dibuang baris baharunya, dipisahkan pada koma dan dinyahpak; <code>int</code> menukar teks skor kepada nombor. Jumlahnya berjalan ${totals.join(', ')}.</p>
      ${pre(T.write.code)}
      ${outPre(T.write)}
      <p>Mod <code>"w"</code> membuka fail untuk penulisan, menggantikan apa yang ada di dalamnya (<code>"a"</code> menambah di hujung). <code>write</code> tidak menambah baris baharu, jadi tulis <code>\\n</code> sendiri. <code>read()</code> memberi seluruh fail sebagai satu rentetan.</p>
      ${pre(T.missing.code)}
      ${outPre(T.missing)}
      <p>Membuka fail yang tiada menimbulkan <code>FileNotFoundError</code> (Bab 6 menunjukkan cara menangkapnya). Nama relatif seperti <code>"scores.txt"</code> dicari dalam folder tempat atur cara dijalankan.</p>`,
    cam: cam('files', 0.4, 0.4, 30), lit: 'file', look: {}, scene: 'files',
    fig: "Satu fail, baris demi baris",
  },
];

const ha = s => M.hashAt(M.U(s, 'hash'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  table: { text: `Jadual cincangan berisi ${M.SLOTS} slot. Kunci pergi ke slot hash(key) % ${M.SLOTS}; jika slot itu memegang kunci lain, ia bergerak ke seterusnya (di sini, ke slot berikutnya). Mencari kunci menjejaki laluan yang sama.`,
    facts: s => M.PLACED.filter((_, j) => j < ha(s).done).map(P => [`key ${P.key}`, `slot ${P.slot}${P.tried.length ? ` (slot ${P.home} sudah diambil)` : ''}`]).concat([['slots', M.SLOTS]]).slice(0, 6) },
  key: { text: "Kunci yang sedang disimpan atau dicari. Cincangannya, nombor yang dikira daripada nilainya, memilih tempat untuk dilihat dahulu.", facts: s => [['key', ha(s).P.key], ["hash % 8", ha(s).P.home], ["mendarat di", `slot ${ha(s).P.slot}`]] },
  file: { text: `Fail yang dibaca oleh atur cara, ${M.FILE.length} baris teks. Gelung for ke atas fail yang dibuka mengambil satu baris bagi setiap pusingan.`, facts: () => M.FILE.map((l, i) => [`line ${i + 1}`, l]) },
};

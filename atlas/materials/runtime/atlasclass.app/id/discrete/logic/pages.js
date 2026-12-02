// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every truth value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const TV = M.TV;
// a truth table on p and q, its columns [heading, f]
const truth = cols => tbl(cols.map(c => c[0]), M.ROWS2.map(([p, q]) => cols.map(([, f]) => TV(f(p, q)))));
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const R = M.RULES;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Logika", sub: "pernyataan yang benar atau salah, dan cara menggabungkannya",
    body: `
      <p class="lede">Setiap bukti, setiap <code>if</code> dalam program, setiap kueri basis data bertumpu pada mesin kecil yang sama: pernyataan yang benar atau salah, digabungkan dengan <i>dan</i>, <i>atau</i>, dan <i>tidak</i>.</p>
      <p>Pada gambar, <i>p</i> dan <i>q</i> adalah dua pernyataan. Masing-masing bisa benar (T) atau salah (F), sehingga ada 2 × 2 = ${M.ROWS2.length} kasus. Lampu atas menunjukkan <i>p</i> ∧ <i>q</i> (“<i>p</i> dan <i>q</i>”), yang menyala hanya ketika keduanya benar. Lampu bawah menunjukkan <i>p</i> ∨ <i>q</i> (“<i>p</i> atau <i>q</i>”), yang menyala ketika paling sedikit satu benar.</p>
      <p>Ini adalah aritmetika yang sama dengan yang dikerjakan rangkaian komputer: dua saklar seri berperilaku seperti <i>dan</i>, dua saklar paralel seperti <i>atau</i>. George Boole menuliskannya sebagai aljabar pada tahun 1854, dan Claude Shannon menunjukkan dalam tesis masternya tahun 1937 bahwa rangkaian relai mengikuti aljabar itu.</p>
      <p>Bab ini membangun bahasa matematika diskrit: proposisi dan penghubung (1.1), kondisional (1.2), pernyataan yang ekuivalen (1.3), predikat dan kuantor (1.4), dan aturan yang membuat suatu argumen sah (1.5). Bab 2 memakainya untuk menulis bukti.</p>`,
    cam: cam('open'), lit: 'lamps', look: {}, scene: 'open',
    fig: "Dan serta atau",
  },
  {
    kicker: '1.1', title: "Proposisi dan penghubung", sub: "negasi, dan, atau, atau eksklusif",
    body: `
      <p class="lede"><b>Proposisi</b> adalah kalimat deklaratif yang benar atau salah, tetapi tidak keduanya.</p>
      ${tbl(['sentence', "sebuah proposisi?"], M.STATEMENTS)}
      <p><b>Penghubung</b> (konektif) membentuk proposisi majemuk dari proposisi yang lebih sederhana. Masing-masing didefinisikan oleh <b>tabel kebenarannya</b>, satu baris untuk setiap kombinasi nilai kebenaran:</p>
      <ul>
        <li><b>negasi</b> ¬<i>p</i>, “bukan <i>p</i>”: benar tepat ketika <i>p</i> salah;</li>
        <li><b>konjungsi</b> <i>p</i> ∧ <i>q</i>, “<i>p</i> dan <i>q</i>”: benar hanya ketika keduanya benar;</li>
        <li><b>disjungsi</b> <i>p</i> ∨ <i>q</i>, “<i>p</i> atau <i>q</i>”: benar ketika paling sedikit satu benar (atau yang <i>inklusif</i>);</li>
        <li><b>atau eksklusif</b> <i>p</i> ⊕ <i>q</i>: benar ketika tepat satu yang benar.</li>
      </ul>
      ${truth(M.COLS)}
      <p>Dalam bahasa sehari-hari “atau” sering bersifat eksklusif (“sup atau salad”). Dalam matematika dan dalam kode (<code>||</code>), “atau” bersifat inklusif kecuali dinyatakan lain.</p>`,
    cam: cam('table'), lit: 'tableTable', look: {}, scene: 'table',
    fig: "Tabel kebenaran, baris demi baris",
  },
  {
    kicker: '1.2', title: "Kondisional", sub: "jika p, maka q",
    body: `
      <p class="lede"><b>Kondisional</b> <i>p</i> → <i>q</i> (“jika <i>p</i>, maka <i>q</i>”) adalah sebuah janji. Janji itu hanya ingkar ketika <i>p</i> benar dan <i>q</i> salah.</p>
      <p>Ambil “Jika hujan, maka tanah basah.” Hujan dan tanah kering mengingkari janji itu. Jika tidak hujan, janji itu tidak pernah diuji, sehingga kondisionalnya dianggap benar apa pun keadaan tanahnya: kondisional itu <b>benar secara vakum</b>. <i>p</i> adalah <b>hipotesis</b>, <i>q</i> adalah <b>kesimpulan</b>.</p>
      ${truth(M.COND)}
      <p>Tiga kerabatnya berasal dari menukar dan menegasikan:</p>
      <ul>
        <li><b>konvers</b> <i>q</i> → <i>p</i>: “jika tanah basah, tadi hujan”;</li>
        <li><b>invers</b> ¬<i>p</i> → ¬<i>q</i>: “jika tidak hujan, tanah tidak basah”;</li>
        <li><b>kontraposisi</b> ¬<i>q</i> → ¬<i>p</i>: “jika tanah tidak basah, tadi tidak hujan.”</li>
      </ul>
      <p>Tabel menunjukkan kontraposisi memiliki kolom yang sama dengan kondisionalnya, sehingga keduanya selalu sepakat. Konvers tidak demikian: penyiram taman bisa membasahi tanah. (Konvers dan invers sepakat satu sama lain, karena masing-masing adalah kontraposisi yang lain.)</p>
      <p><b>Bikondisional</b> <i>p</i> ↔ <i>q</i>, “<i>p</i> jika dan hanya jika <i>q</i>”, adalah (<i>p</i> → <i>q</i>) ∧ (<i>q</i> → <i>p</i>): benar tepat ketika <i>p</i> dan <i>q</i> memiliki nilai kebenaran yang sama.</p>`,
    cam: cam('cond', { dy: -0.8 }), lit: 'condTable', look: {}, scene: 'cond',
    fig: "Kondisional dan kontraposisi",
  },
  {
    kicker: '1.3', title: "Ekuivalensi logis", sub: "kata berbeda, tabel kebenaran sama",
    body: `
      <p class="lede">Dua proposisi majemuk <b>ekuivalen secara logis</b>, ditulis ≡, ketika keduanya memiliki nilai kebenaran yang sama pada setiap baris tabel kebenaran.</p>
      <p><b>Hukum De Morgan</b> menyatakan bagaimana negasi melewati <i>dan</i> serta <i>atau</i>: negasi membalik masing-masing.</p>
      ${truth(M.DEM)}
      <p>Jadi ¬(<i>p</i> ∧ <i>q</i>) ≡ ¬<i>p</i> ∨ ¬<i>q</i>, dan ¬(<i>p</i> ∨ <i>q</i>) ≡ ¬<i>p</i> ∧ ¬<i>q</i>. “Bukan (lapar dan lelah)” berarti “tidak lapar, atau tidak lelah.” Dalam kode, <code>!(a &amp;&amp; b)</code> sama dengan <code>!a || !b</code>.</p>
      <p>Proposisi majemuk yang benar pada setiap baris adalah <b>tautologi</b>; yang salah pada setiap baris, <b>kontradiksi</b>; selain itu, <b>kontingensi</b>:</p>
      ${tbl(['proposition', 'kind'], M.TAUT)}
      <p>Tabel kebenaran dengan <i>n</i> variabel memiliki 2<sup><i>n</i></sup> baris, karena setiap variabel menggandakan kasusnya:</p>
      ${tbl(['variables', ...M.ROWCOUNT.map(r => r[0])], [['rows', ...M.ROWCOUNT.map(r => r[1])]])}
      <p>Penggandaan itulah sebabnya tabel cepat menjadi tidak praktis, dan sebabnya ekuivalensi dipakai untuk menulis ulang pernyataan langkah demi langkah (seperti aljabar menulis ulang ekspresi). Dua lagi: <b>hukum distributif</b> <i>p</i> ∧ (<i>q</i> ∨ <i>r</i>) ≡ (<i>p</i> ∧ <i>q</i>) ∨ (<i>p</i> ∧ <i>r</i>), dan kondisional sebagai <i>atau</i>, <i>p</i> → <i>q</i> ≡ ¬<i>p</i> ∨ <i>q</i>.</p>`,
    cam: cam('equiv', { dy: -0.4 }), lit: 'equivTable', look: {}, scene: 'equiv',
    fig: "Hukum De Morgan",
  },
  {
    kicker: '1.4', title: "Predikat dan kuantor", sub: "untuk semua, terdapat",
    body: `
      <p class="lede">“<i>x</i> prima” bukan proposisi: kebenarannya bergantung pada <i>x</i>. Itu adalah <b>predikat</b> <i>Q</i>(<i>x</i>), yang menjadi proposisi begitu <i>x</i> dipilih dari sebuah <b>domain</b>.</p>
      <p>Kuantor mengubah predikat menjadi proposisi tentang seluruh domain:</p>
      <ul>
        <li><b>kuantor universal</b> ∀<i>x</i> <i>P</i>(<i>x</i>), “untuk semua <i>x</i>, <i>P</i>(<i>x</i>)”: benar ketika setiap elemen memenuhi <i>P</i>;</li>
        <li><b>kuantor eksistensial</b> ∃<i>x</i> <i>P</i>(<i>x</i>), “terdapat <i>x</i> dengan <i>P</i>(<i>x</i>)”: benar ketika paling sedikit satu elemen memenuhinya.</li>
      </ul>
      <p>Pada gambar, domainnya adalah {${M.DOMAIN.join(', ')}}. Setiap elemen memenuhi <i>x</i>² ≥ <i>x</i>, sehingga ∀<i>x</i> <i>P</i>(<i>x</i>) benar. Bilangan prima dalam domain adalah ${M.PRIMES_IN.join(', ')}, sehingga ∃<i>x</i> <i>Q</i>(<i>x</i>) benar, dengan <b>saksi</b> ${M.witness(M.PREDS[1][1])}. Tetapi ∀<i>x</i> <i>Q</i>(<i>x</i>) salah: ${M.counter(M.PREDS[1][1])} bukan prima, sebuah <b>contoh penyangkal</b>.</p>
      <p>Satu contoh penyangkal membantah klaim universal. Satu saksi membuktikan klaim eksistensial. Untuk membuktikan klaim universal pada domain tak hingga, kamu perlu argumen, bukan contoh: itulah Bab 2.</p>
      <p><b>Menegasikan kuantor</b> membalik kuantor itu dan memasukkan negasi ke dalam (hukum De Morgan untuk kuantor):</p>
      ${tbl(['statement', "negasinya"], [["∀<i>x</i> <i>P</i>(<i>x</i>)", "∃<i>x</i> ¬<i>P</i>(<i>x</i>)"], ["∃<i>x</i> <i>P</i>(<i>x</i>)", "∀<i>x</i> ¬<i>P</i>(<i>x</i>)"]])}
      <p>“Tidak semua siswa lulus” berarti “ada siswa yang tidak lulus.” <b>Urutan penting</b> pada dua kuantor: pada bilangan bulat, ∀<i>x</i> ∃<i>y</i> (<i>y</i> &gt; <i>x</i>) benar (setiap bilangan punya yang lebih besar), tetapi ∃<i>y</i> ∀<i>x</i> (<i>y</i> &gt; <i>x</i>) salah (tidak ada bilangan yang lebih besar daripada semuanya).</p>`,
    cam: cam('quant'), lit: 'domain', look: {}, scene: 'quant',
    fig: "Menguji sebuah predikat pada sebuah domain",
  },
  {
    kicker: '1.5', title: "Aturan inferensi", sub: "argumen yang sah, dan satu kekeliruan terkenal",
    body: `
      <p class="lede"><b>Argumen</b> adalah daftar premis dan sebuah kesimpulan. Argumen itu <b>sah</b> (valid) ketika kesimpulan pasti benar setiap kali semua premis benar, yaitu ketika tidak ada baris tabel kebenaran yang membuat semua premis benar dan kesimpulan salah.</p>
      <p>Pola yang sah disebut <b>aturan inferensi</b>. Gambar memeriksa masing-masing terhadap tabel kebenarannya:</p>
      ${tbl(['rule', 'premises', 'conclusion', 'valid?'], R.map(r => [r[0], r[1].map(x => x.replace(/([pq])/g, '<i>$1</i>')).join(', '), r[2].replace(/([pq])/g, '<i>$1</i>'), M.valid(r) ? 'yes' : "<b>tidak</b>"]))}
      <p><b>Modus ponens</b>: “Jika hujan, tanah basah. Hujan. Jadi tanah basah.” <b>Modus tollens</b>: “Tanah tidak basah, jadi tidak hujan.” <b>Silogisme disjungtif</b>: “<i>p</i> atau <i>q</i>, dan bukan <i>p</i>, jadi <i>q</i>.” Merangkai kondisional juga sah (<b>silogisme hipotetis</b>): dari <i>p</i> → <i>q</i> dan <i>q</i> → <i>r</i>, disimpulkan <i>p</i> → <i>r</i>; semua 8 baris tabelnya sepakat.</p>
      <p><b>Menegaskan konsekuen</b> adalah kekeliruan klasik: “Jika hujan, tanah basah. Tanah basah. Jadi tadi hujan.” Baris <i>p</i> = ${TV(M.breaker(R[3])[0])}, <i>q</i> = ${TV(M.breaker(R[3])[1])} (penyiram taman, tanpa hujan) membuat kedua premis benar dan kesimpulan salah. Kembarannya, <b>menyangkal anteseden</b> (dari <i>p</i> → <i>q</i> dan ¬<i>p</i>, menyimpulkan ¬<i>q</i>), gagal pada baris yang sama.</p>
      <p>Keabsahan berkaitan dengan bentuk, bukan isi. Argumen sah dengan premis salah bisa mencapai kesimpulan salah; argumen yang sah <i>dan</i> berpremis benar disebut <b>kokoh</b> (sound).</p>`,
    cam: cam('infer'), lit: 'argument', look: {}, scene: 'infer',
    fig: "Memeriksa sebuah argumen",
  },
];

const at = (s, k) => M.T(s, k);
const rowTxt = (s, k) => { const [p, q] = M.ROWS2[M.rowAt(at(s, k), k)]; return `p ${TV(p)}, q ${TV(q)}`; };
export const PLATES = {
  inputs: { text: "Dua pernyataan, p dan q. Masing-masing benar atau salah, sehingga bersama-sama ada empat kasus.", facts: s => [['now', rowTxt(s, 'open')]] },
  gates: { text: "Dan (∧) benar hanya ketika kedua masukan benar; atau (∨) ketika paling sedikit satu benar. Pada rangkaian: saklar seri dan paralel.", facts: () => [["∧ benar pada", "1 baris dari 4"], ["∨ benar pada", "3 baris dari 4"]] },
  lamps: { text: "Pernyataan majemuk p ∧ q dan p ∨ q, menyala merah ketika benar.", facts: s => { const [p, q] = M.ROWS2[M.rowAt(at(s, 'open'), 'open')]; return [["p ∧ q", TV(M.AND(p, q))], ["p ∨ q", TV(M.OR(p, q))]]; } },
  tableTable: { text: "Tabel kebenaran: satu baris untuk setiap kombinasi nilai kebenaran p dan q, satu kolom untuk setiap proposisi majemuk.", facts: () => [['rows', M.ROWS2.length], ["⊕ benar ketika", "tepat satu yang benar"]] },
  tableRow: { text: "Baris yang sedang dibaca: satu pemberian nilai kebenaran untuk p dan q.", facts: s => [['row', rowTxt(s, 'table')]] },
  condTable: { text: "Kondisional p → q salah hanya ketika p benar dan q salah. Kontraposisinya ¬q → ¬p memiliki kolom yang sama; konversnya tidak.", facts: () => [["baris salah", `p ${TV(M.ROWS2[M.FALSE_ROW][0])}, q ${TV(M.ROWS2[M.FALSE_ROW][1])}`], ["≡ kontraposisi", M.same(M.COND[2][1], M.COND[5][1]) ? 'yes' : 'no'], ["≡ konvers", M.same(M.COND[2][1], M.COND[3][1]) ? 'yes' : 'no']] },
  condRow: { text: "Baris yang sedang dibaca.", facts: s => [['row', rowTxt(s, 'cond')]] },
  equivTable: { text: "Hukum De Morgan: negasi membalik dan menjadi atau, dan atau menjadi dan. Kolom yang sama berarti pernyataan yang ekuivalen.", facts: () => [["¬(p ∧ q)", "≡ ¬p ∨ ¬q"], ["¬(p ∨ q)", "≡ ¬p ∧ ¬q"]] },
  equivRow: { text: "Baris yang sedang dibaca.", facts: s => { const [p, q] = M.ROWS2[M.equivAt(at(s, 'equiv')).row]; return [['row', `p ${TV(p)}, q ${TV(q)}`]]; } },
  domain: { text: `Domain {${M.DOMAIN.join(', ')}}, diuji terhadap dua predikat. Biru memenuhi predikat; merah adalah contoh penyangkal pertama.`, facts: () => [["∀x P(x)", TV(M.forall(M.PREDS[0][1]))], ["∃x Q(x)", TV(M.exists(M.PREDS[1][1]))], ["∀x Q(x)", TV(M.forall(M.PREDS[1][1]))]] },
  quantPtr: { text: "Setiap elemen diuji satu per satu. Klaim universal memerlukan semuanya; satu kegagalan membantahnya.", facts: s => { const q = M.quantAt(at(s, 'quant')); return [['testing', q.at >= 0 ? String(M.DOMAIN[q.at]) : '—']]; } },
  argument: { text: "Premis di atas garis, kesimpulan di bawah. Biru: aturan itu sah. Merah: sebuah kekeliruan.", facts: s => { const r = M.RULES[M.inferAt(at(s, 'infer')).k]; return [['rule', r[0]], ['valid', M.valid(r) ? 'yes' : 'no']]; } },
  ruleTable: { text: "Pemeriksaan keabsahan: lihat setiap baris yang semua premisnya benar. Jika kesimpulan benar pada masing-masing, argumen itu sah.", facts: () => [["aturan diperiksa", M.RULES.length]] },
};

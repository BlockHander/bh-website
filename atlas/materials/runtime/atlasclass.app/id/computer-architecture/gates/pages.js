// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and truth table comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const b8 = x => x.toString(2).padStart(M.AW, '0').replace(/(\d{4})(\d{4})/, '$1 $2');
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] ?? d).join('');
const ov = s => `<span style="text-decoration: overline">${s}</span>`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Logika kombinasional", sub: "rangkaian yang keluarannya hanya bergantung pada masukannya saat ini",
    body: `
      <p class="lede">Bab 1 menjumlahkan bilangan di atas kertas. Prosesor menjumlahkannya dengan rangkaian yang dibangun dari segelintir komponen sederhana yang disebut gerbang logika.</p>
      <p>Gambar ini adalah sebuah <b>full adder</b>: lima gerbang yang menjumlahkan tiga bit, dua bit dari satu kolom dan carry yang masuk, lalu menghasilkan sebuah bit jumlah dan sebuah carry keluar. Ia melangkah melalui kedelapan kombinasi masukan. Kabel merah membawa angka 1, kabel abu-abu membawa 0.</p>
      ${tbl(['A', 'B', "Cin", "Cout", 'S'], M.FA_ROWS.map(r => [r.a, r.b, r.c, r.cout, r.s]))}
      <p>Keluarannya hanya bergantung pada masukannya saat ini: ia tidak punya memori. Rangkaian seperti itu disebut <b>kombinasional</b>. Bab ini membangunnya dari transistor: gerbang, aljabar Boolean, multiplexer, adder, dan akhirnya <b>ALU</b>, jantung aritmetika sebuah prosesor. Bab 3 menambahkan memori.</p>`,
    cam: { target: [ST.fa0 - 0.4, 0.8, 0], az: 0, el: 6, dist: 46 }, lit: 'fa', look: {}, scene: 'fa0',
    fig: "Sebuah full adder, setiap baris",
  },
  {
    kicker: '2.1', title: "Transistor sebagai saklar", sub: "CMOS: satu saklar ke atas, satu saklar ke bawah",
    body: `
      <p class="lede">Sebuah transistor pada chip digital dipakai sebagai saklar yang dinyalakan dan dimatikan oleh satu kabel. Prosesor modern memiliki miliaran transistor.</p>
      <p>Chip memakai dua jenis, yang bersama-sama disebut <b>CMOS</b> (complementary metal-oxide-semiconductor):</p>
      <ul><li>transistor <b>nMOS</b> menghantar ketika gate-nya 1;</li><li>transistor <b>pMOS</b> menghantar ketika gate-nya 0 (gelembung pada simbolnya).</li></ul>
      <p>Gerbang paling sederhana, inverter (NOT), terdiri dari satu masing-masing. pMOS menghubungkan keluaran ke catu daya, nMOS ke ground, dan masukan menggerakkan keduanya. Ketika A bernilai 0, pMOS menyala dan menarik Y ke 1. Ketika A bernilai 1, nMOS menyala dan menarik Y ke 0. Tepat satu yang menyala pada satu waktu, sehingga keluaran selalu terdorong dan hampir tidak ada arus mengalir antara catu daya dan ground, itulah sebabnya CMOS memakai daya yang sangat sedikit saat diam.</p>
      <p>Gagasan yang sama membangun setiap gerbang. Sebuah NAND menaruh dua pMOS paralel di atas keluaran dan dua nMOS seri di bawahnya: ${M.NAND_T} transistor. Sebuah AND adalah NAND yang diikuti inverter, ${M.AND_T} transistor, itulah sebabnya perancang berpikir dalam NAND dan NOR.</p>`,
    cam: { target: [ST.cmos, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'fets', look: {}, scene: 'cmos',
    fig: "Sebuah inverter CMOS",
  },
  {
    kicker: '2.2', title: "Gerbang logika", sub: "enam fungsi dan tabel kebenarannya",
    body: `
      <p class="lede">Sebuah gerbang menerima bit dan memberi satu bit keluaran. <b>Tabel kebenaran</b>-nya mendaftar keluaran untuk setiap kombinasi masukan: dengan <i>n</i> masukan, 2${sup('n')} baris.</p>
      ${tbl(['A', 'B', 'AND', 'OR', 'XOR', 'NAND', 'NOR'], M.rows(2).map(([a, b]) => [a, b, ...M.GATES.slice(0, 5).map(g => g[1](a, b))]))}
      <ul>${M.GATES.map(([n, , d]) => `<li><b>${n}</b>: 1 ketika ${d}.</li>`).join('')}</ul>
      <p>Dalam notasi Boolean, AND ditulis sebagai perkalian (<i>AB</i>), OR sebagai penjumlahan (<i>A</i> + <i>B</i>), XOR sebagai <i>A</i> ⊕ <i>B</i>, dan NOT dengan garis di atas (${ov("<i>A</i>")}) atau tanda petik tunggal.</p>
      <p>NAND saja dapat membangun setiap gerbang lain: NOT A adalah A NAND A, AND adalah NAND lalu NOT, dan OR adalah NAND dari masukan yang dibalik (halaman berikutnya). NOR pun bisa. Gerbang dengan sifat ini disebut <b>universal</b>.</p>`,
    cam: { target: [ST.gates, 1.4, 0], az: 0, el: 6, dist: 48 }, lit: 'six', look: {}, scene: 'gates',
    fig: "Enam gerbang, empat baris",
  },
  {
    kicker: '2.3', title: "Aljabar Boolean", sub: "aturan untuk menulis ulang rangkaian",
    body: `
      <p class="lede">Aljabar Boolean memungkinkan kamu menulis ulang sebuah rangkaian menjadi yang lebih kecil atau lebih cepat yang menghitung fungsi yang sama.</p>
      <p>Sebagian besar aturan tampak seperti aljabar biasa: <i>A</i>·1 = <i>A</i>, <i>A</i> + 0 = <i>A</i>, dan <i>A</i>(<i>B</i> + <i>C</i>) = <i>AB</i> + <i>AC</i>. Sebagian tidak: <i>A</i> + <i>A</i> = <i>A</i>, <i>A</i> + 1 = 1, <i>A</i> + ${ov("<i>A</i>")} = 1, <i>A</i>${ov("<i>A</i>")} = 0, dan <i>A</i> + <i>AB</i> = <i>A</i>.</p>
      <p>Pasangan yang paling berguna adalah <b>hukum De Morgan</b>:</p>
      <p>${ov("<i>AB</i>")} = ${ov("<i>A</i>")} + ${ov("<i>B</i>")} &nbsp;&nbsp;dan&nbsp;&nbsp; ${ov("<i>A</i> + <i>B</i>")} = ${ov("<i>A</i>")}·${ov("<i>B</i>")}</p>
      <p>Dengan kata-kata: NAND adalah OR dengan masukan terbalik, dan NOR adalah AND dengan masukan terbalik. Gambar ini memeriksa hukum pertama dengan satu-satunya cara yang bisa dilakukan sebuah tabel kebenaran, baris demi baris:</p>
      ${tbl(['A', 'B', 'NAND', "NOT A atau NOT B"], M.DM_ROWS.map(r => [r.a, r.b, r.nand, r.orInv]))}
      <p>“Dorong gelembungnya” adalah cara perancang memakainya: sebuah inverter dapat bergeser melewati sebuah gerbang jika gerbang itu berubah dari AND ke OR (atau sebaliknya) dan setiap kabel lain yang melewatinya dibalik.</p>`,
    cam: { target: [ST.demorgan + 0.4, 0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'orinv', look: {}, scene: 'demorgan',
    fig: "Dua rangkaian, satu fungsi",
  },
  {
    kicker: '2.4', title: "Dari tabel kebenaran ke rangkaian", sub: "sum of products",
    body: `
      <p class="lede">Setiap tabel kebenaran dapat diubah menjadi rangkaian secara mekanis: satu AND untuk setiap baris yang keluarannya 1, dan satu OR untuk menggabungkannya.</p>
      <p>Fungsi pada gambar adalah <b>mayoritas</b>: Y bernilai 1 ketika sedikitnya dua dari A, B, C bernilai 1. Ia bernilai 1 pada ${M.MINTERMS.length} baris:</p>
      ${tbl(['A', 'B', 'C', 'Y'], M.MAJ_ROWS.map(r => [r.a, r.b, r.c, r.y]))}
      <p>Setiap baris itu adalah sebuah perkalian (sebuah <b>minterm</b>): ${ov("<i>A</i>")}<i>BC</i>, <i>A</i>${ov("<i>B</i>")}<i>C</i>, <i>AB</i>${ov("<i>C</i>")}, <i>ABC</i>. OR dari semuanya adalah <b>sum of products</b>, benar tetapi besar: empat AND 3 masukan dan sebuah OR.</p>
      <p>Sederhanakan. <i>ABC</i> dapat bergabung dengan masing-masing yang lain: ${ov("<i>A</i>")}<i>BC</i> + <i>ABC</i> = <i>BC</i>(${ov("<i>A</i>")} + <i>A</i>) = <i>BC</i>, dan demikian pula untuk <i>AC</i> dan <i>AB</i> (aturan <i>X</i> + <i>X</i> = <i>X</i> memungkinkan <i>ABC</i> dipakai tiga kali). Hasilnya adalah rangkaian pada gambar:</p>
      <p><b>Y = <i>AB</i> + <i>AC</i> + <i>BC</i></b></p>
      <p><b>Peta Karnaugh</b> melakukan pengelompokan yang sama dengan mata untuk sekitar empat masukan; perangkat desain melakukannya dengan algoritma untuk ribuan masukan. Carry keluar pada full adder adalah fungsi mayoritas yang sama ini.</p>`,
    cam: { target: [ST.sop - 0.4, 0.6, 0], az: 0, el: 6, dist: 57 }, lit: 'sopc', look: {}, scene: 'sop',
    fig: "Mayoritas dari tiga",
  },
  {
    kicker: '2.5', title: "Multiplexer dan dekoder", sub: "memilih dan menyeleksi",
    body: `
      <p class="lede">Sebuah prosesor penuh dengan pilihan: register mana yang dibaca, nilai mana yang ditulis balik, alamat mana yang datang berikutnya. Bagian yang membuat pilihan adalah <b>multiplexer</b>.</p>
      <p>Sebuah multiplexer 2-ke-1 (sebuah <b>mux</b>) memiliki dua masukan data, D0 dan D1, dan satu masukan pemilih S. Ketika S bernilai 0, keluarannya D0; ketika S bernilai 1, keluarannya D1:</p>
      <p>Y = ${ov("<i>S</i>")}·D0 + <i>S</i>·D1</p>
      <p>Setiap AND meneruskan masukan datanya hanya ketika pemilih mengizinkan, dan OR mengambil mana pun yang lolos. Sebuah mux dengan 2${sup('k')} masukan memerlukan <i>k</i> bit pemilih. Data yang lebih lebar hanya mengulang rangkaian itu: mux 2-ke-1 32 bit adalah 32 rangkaian yang berbagi satu S.</p>
      <p>Sebuah <b>dekoder</b> melakukan pekerjaan sebaliknya: <i>n</i> bit masukan menyalakan tepat satu dari 2${sup('n')} keluaran. Dekoder 2-ke-4 yang diberi ${c('10')} menaikkan keluaran ${M.DEC(1, 0).indexOf(1)}. Dekoder memilih sebuah register dalam register file atau sebuah baris dalam memori.</p>
      ${tbl(['A1', 'A0', 'Y0', 'Y1', 'Y2', 'Y3'], M.rows(2).map(([a1, a0]) => [a1, a0, ...M.DEC(a1, a0)]))}`,
    cam: { target: [ST.mux + 1.6, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'muxg', look: {}, scene: 'mux',
    fig: "Sebuah multiplexer 2-ke-1",
  },
  {
    kicker: '2.6', title: "Adder", sub: "half adder dan full adder",
    body: `
      <p class="lede">Menjumlahkan dua bit menghasilkan jawaban 2 bit: 1 + 1 = ${c('10')}. Bit rendahnya adalah A XOR B, bit tingginya A AND B.</p>
      ${tbl(['A', 'B', "C (carry)", "S (jumlah)"], M.HA_ROWS.map(r => [r.a, r.b, r.c, r.s]))}
      <p>Itulah <b>half adder</b>: satu XOR dan satu AND. Disebut “half” (setengah) karena tidak punya carry masuk, sehingga hanya dapat menjumlahkan kolom paling kanan.</p>
      <p>Setiap kolom lainnya memiliki tiga bit untuk dijumlahkan. <b>Full adder</b> pada halaman pertama bab ini adalah dua half adder dan sebuah OR:</p>
      <p>S = <i>A</i> ⊕ <i>B</i> ⊕ C<sub>in</sub> &nbsp;&nbsp; C<sub>out</sub> = <i>AB</i> + C<sub>in</sub>(<i>A</i> ⊕ <i>B</i>)</p>
      <p>Bacalah carry dengan kata-kata: sebuah kolom menghasilkan carry keluar jika ia <b>membangkitkan</b> (generate) carry sendiri (<i>AB</i>: kedua bit 1), atau jika ia <b>meneruskan</b> (propagate) carry yang masuk (tepat satu bit bernilai 1, dan C<sub>in</sub> bernilai 1). Dua gagasan itu, generate dan propagate, adalah dasar dari adder yang lebih cepat.</p>`,
    cam: { target: [ST.half - 0.4, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'ha', look: {}, scene: 'half',
    fig: "Sebuah half adder",
  },
  {
    kicker: '2.7', title: "Adder ripple-carry", sub: "satu full adder per bit, dan menunggu",
    body: `
      <p class="lede">Untuk menjumlahkan bilangan <i>n</i> bit, taruh <i>n</i> full adder berdampingan dan hubungkan setiap carry keluar ke carry masuk berikutnya.</p>
      <p>Gambar ini menjumlahkan ${M.RA} + ${M.RB} (${c(M.RA.toString(2).padStart(4, '0'))} + ${c(M.RB.toString(2).padStart(4, '0'))}) dengan ${M.RW} full adder. Bit 0 ada di kanan dengan carry masuk 0. Jawabannya, ${M.RSUM}, memerlukan bit kelima: carry keluar dari tahap terakhir.</p>
      <p>Masalahnya adalah waktu. Bit 3 tidak dapat mengetahui jumlahnya sampai carry masuknya stabil, dan itu menunggu bit 2, yang menunggu bit 1. Carry <b>merambat</b> (ripple) melalui setiap tahap. Jika satu tahap memerlukan ${M.T_FA} ps dari carry masuk ke carry keluar (hipotetis), sebuah ripple adder ${M.W32} bit bisa memerlukan ${M.W32} × ${M.T_FA} = ${M.T32} ps, ${M.T32 / 1000} ns. Dengan satu penjumlahan per siklus clock, hal itu saja akan membatasi clock sampai sekitar ${(1000 / M.T32).toFixed(2)} GHz.</p>
      <p>Adder yang lebih cepat menghitung carry secara paralel. Adder <b>carry-lookahead</b> menentukan, dari sinyal generate dan propagate seluruh sekelompok bit sekaligus, apakah sebuah carry keluar dari kelompok itu. Adder prefix mendorong ini sampai jeda yang tumbuh dengan log₂ <i>n</i>, bukan <i>n</i>, dengan biaya gerbang yang lebih banyak. Pengurangan tidak memerlukan adder baru: A − B = A + ${ov('B')} + 1, yaitu B yang dibalik dengan carry masuk disetel ke 1 (komplemen dua dari Bab 1).</p>`,
    cam: { target: [ST.ripple, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'carrychain', look: {}, scene: 'ripple',
    fig: "Sebuah adder ripple-carry 4 bit",
  },
  {
    kicker: '2.8', title: "ALU", sub: "satu blok, beberapa operasi",
    body: `
      <p class="lede"><b>Arithmetic logic unit</b> menghitung apa pun yang diminta instruksi: add, subtract, AND, OR, perbandingan. Ia adalah sebuah adder dan beberapa gerbang, dengan sebuah multiplexer yang memilih hasilnya.</p>
      <p>Beberapa bit kontrol memilih operasinya. Pada rancangan buku teks yang umum untuk RISC-V (Harris dan Harris), tiga bit yang melakukannya:</p>
      ${tbl(["kontrol ALU", 'operation', `A = ${M.AA}, B = ${M.AB}`], M.OPS.map(([n, f, code]) => [c(code), n, `${b8(f(M.AA, M.AB))} = ${f(M.AA, M.AB)}`]))}
      <p>Pengurangan memakai ulang adder: balik B dan setel carry masuk ke 1, menghasilkan ${M.AA} + ${b8((~M.AB) & 255)} + 1 = ${M.SUBX} (8 bit). <b>Set less than</b> (slt) mengeluarkan 1 jika A &lt; B dan 0 jika tidak; ia dihitung dari tanda A − B (dengan koreksi untuk overflow).</p>
      <p>ALU juga melaporkan <b>flag zero</b>, bernilai 1 ketika setiap bit hasil adalah 0. Sebuah branch seperti “jika A sama dengan B” mengurangkan dan memeriksa zero; Bab 5 menghubungkannya ke program counter.</p>`,
    cam: { target: [ST.alu, 0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'alu', look: {}, scene: 'alu',
    fig: "ALU, lima operasi",
  },
  {
    kicker: '2.9', title: "Jeda propagasi", sub: "jalur kritis menentukan kecepatan",
    body: `
      <p class="lede">Sebuah gerbang tidak menjawab seketika. <b>Jeda propagasi</b>-nya adalah waktu dari perubahan masukan sampai keluaran stabil, puluhan pikodetik pada chip modern.</p>
      <p>Jeda sebuah rangkaian adalah jeda jalur paling lambatnya dari masukan mana pun ke keluaran mana pun, yaitu <b>jalur kritis</b>. Dengan jeda gerbang hipotetis berikut:</p>
      ${tbl(['gate', 'delay'], [['XOR', `${M.D.xor} ps`], ['AND', `${M.D.and} ps`], ['OR', `${M.D.or} ps`]])}
      <p>jalur-jalur melalui full adder adalah:</p>
      ${tbl(['path', 'delay'], M.PATHS.map(p => [p[0], `${M.pathDelay(p)} ps`]))}
      <p>Jalur kritisnya adalah <b>${M.CRIT[0]}</b>, ${M.pathDelay(M.CRIT)} ps. Jumlahnya siap lebih cepat, tetapi tidak ada keluaran yang dapat dipercaya sampai ${M.pathDelay(M.CRIT)} ps setelah masukan berubah.</p>
      <p>Dari sinilah kecepatan clock berasal. Bab 3 menaruh register sebelum dan sesudah sebuah blok logika; clock tidak dapat berdetak lebih cepat daripada waktu jalur paling lambat di antara keduanya menjadi stabil. Perancang memperpendek jalur kritis dengan struktur yang lebih cepat (adder lookahead), lebih sedikit gerbang seri, atau dengan membagi pekerjaan menjadi tahap-tahap, yaitu pipelining (Bab 6).</p>`,
    cam: { target: [ST.delay - 0.4, 0.6, 0], az: 0, el: 6, dist: 46 }, lit: 'fadelay', look: {}, scene: 'delay',
    fig: "Jalur kritis",
  },
];

const at = (s, k) => M.T(s, k);
const faRow = s => M.FA_ROWS[M.rowAt(at(s, 'fa0'), M.RUN.fa0, 3)];
export const PLATES = {
  fa: { text: "Sebuah full adder: S = A ⊕ B ⊕ Cin, Cout = AB + Cin(A ⊕ B).", facts: s => { const r = faRow(s); return [['inputs', `${r.a} ${r.b} ${r.c}`], ["Cout S", `${r.cout} ${r.s}`]]; } },
  rails: { text: "Tegangan catu daya adalah logika 1, ground adalah logika 0.", facts: () => [['1', 'VDD'], ['0', 'ground']] },
  fets: { text: "pMOS menghantar ketika gate-nya 0; nMOS ketika 1. Tepat satu yang menyala.", facts: s => { const a = M.cmosAt(at(s, 'cmos')).a; return [['pMOS', a ? 'off' : 'on'], ['nMOS', a ? 'on' : 'off']]; } },
  outnode: { text: "Keluaran terhubung ke catu daya atau ke ground, tidak pernah keduanya.", facts: s => [['Y', 1 - M.cmosAt(at(s, 'cmos')).a]] },
  input: { text: "Masukan menggerakkan kedua gate sekaligus.", facts: s => [['A', M.cmosAt(at(s, 'cmos')).a]] },
  six: { text: "Enam gerbang dasar, semuanya diberi masukan yang sama.", facts: s => { const [a, b] = M.rows(2)[M.rowAt(at(s, 'gates'), M.RUN.gates, 2)]; return M.GATES.map(([n, f]) => [n, n === 'NOT' ? f(a) : f(a, b)]); } },
  nand1: { text: "NAND: 0 hanya ketika kedua masukan bernilai 1.", facts: () => M.DM_ROWS.map(r => [`${r.a} ${r.b}`, r.nand]) },
  orinv: { text: "Balik setiap masukan, lalu OR: tabel yang sama dengan NAND (De Morgan).", facts: () => M.DM_ROWS.map(r => [`${r.a} ${r.b}`, r.orInv]) },
  ttable: { text: "Mayoritas: 1 ketika dua masukan atau lebih bernilai 1.", facts: () => [["baris dengan Y = 1", M.MINTERMS.length], ['of', 8]] },
  sopc: { text: "Y = AB + AC + BC: tiga AND, lalu OR.", facts: s => { const r = M.MAJ_ROWS[M.rowAt(at(s, 'sop'), M.RUN.sop, 3)]; return [["A B C", `${r.a} ${r.b} ${r.c}`], ['Y', r.y]]; } },
  muxg: { text: "Y = S̄·D0 + S·D1.", facts: s => { const r = M.MUX_ROWS[M.rowAt(at(s, 'mux'), M.RUN.mux, 3)]; return [['S', r.s], ["D0, D1", `${r.d0}, ${r.d1}`], ['Y', r.y]]; } },
  muxsym: { text: "Simbol multiplexer: masukan di sisi lebar, pemilih di sisi miring.", facts: () => [['inputs', "2ᵏ data, k pemilih"]] },
  ha: { text: "Half adder: S = A ⊕ B, C = AB.", facts: s => { const r = M.HA_ROWS[M.rowAt(at(s, 'half'), M.RUN.half, 2)]; return [["A + B", `${r.a} + ${r.b}`], ["C S", `${r.c} ${r.s}`]]; } },
  chain: { text: `${M.RW} full adder, bit 0 di kanan.`, facts: () => [['A', M.RA.toString(2).padStart(4, '0')], ['B', M.RB.toString(2).padStart(4, '0')]] },
  carrychain: { text: `Carry melewati setiap tahap: masing-masing ${M.T_FA} ps (hipotetis).`, facts: s => [["tahap stabil", Math.min(M.rippleAt(at(s, 'ripple')).k, M.RW)], ["kasus terburuk 32 bit", `${M.T32} ps`]] },
  sums: { text: "Setiap bit jumlah final hanya setelah carry masuknya tiba.", facts: () => [['sum', `${M.RIP.c[M.RW]}${[...M.RIP.s].reverse().join('')} = ${M.RSUM}`]] },
  alu: { text: "ALU: sebuah adder, gerbang logika, dan sebuah multiplexer yang memilih hasilnya.", facts: s => { const o = M.OPS[M.aluAt(at(s, 'alu')).k]; return [['operation', o[0]], ['result', o[1](M.AA, M.AB)]]; } },
  operands: { text: "Dua operand 8 bit.", facts: () => [['A', b8(M.AA)], ['B', b8(M.AB)]] },
  aluout: { text: "Hasilnya, dan flag zero (1 ketika hasilnya 0).", facts: s => { const r = M.OPS[M.aluAt(at(s, 'alu')).k][1](M.AA, M.AB); return [['result', r], ['zero', +(r === 0)]]; } },
  aluctl: { text: "Bit kontrol dari instruksi memilih operasinya.", facts: () => M.OPS.map(([n, , code]) => [code, n]) },
  fadelay: { text: "Setiap jalur dari masukan ke keluaran; yang paling lambat adalah jalur kritis.", facts: s => { const p = M.PATHS[M.delayAt(at(s, 'delay')).k]; return [['path', p[0]], ['delay', `${M.pathDelay(p)} ps`], ['critical', `${M.pathDelay(M.CRIT)} ps`]]; } },
};

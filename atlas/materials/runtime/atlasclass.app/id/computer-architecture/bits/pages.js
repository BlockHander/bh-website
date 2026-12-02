// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const minus = x => String(x).replace('-', '−');
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] ?? d).join('');
const big = n => n.toLocaleString('en-US');
const A = M.ADD, W = M.WRAP, O = M.SOVF;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Bit dan bilangan", sub: "bagaimana mesin yang terdiri dari saklar menyimpan sebuah bilangan",
    body: `
      <p class="lede">Di dalam komputer hanya ada saklar, masing-masing menyala atau mati. Semua yang disimpannya, dari sebuah lagu sampai lembar kerja, ditulis dalam dua keadaan itu.</p>
      <p>Satu saklar menyimpan satu <b>bit</b>, yaitu 0 atau 1. Delapan bit membentuk satu <b>byte</b>, dan sebuah byte memiliki 2${sup(M.N)} = ${M.SPAN} pola yang mungkin. Gambar ini menyimpan satu pola: ${c(M.bin(M.BYTE))}.</p>
      <p>Apa artinya? Bit-bit itu tidak mengatakannya. Dibaca sebagai bilangan bulat tanpa tanda, nilainya ${M.BYTE}. Dibaca sebagai teks, ASCII memetakan ${M.BYTE} ke huruf ${c(`'${M.BYTE_CHAR}'`)}. Ditulis untuk manusia, bentuknya ${c(M.hex(M.BYTE))}. Artinya datang dari instruksi yang memakai bit itu, bukan dari bit itu sendiri.</p>
      <p>Bab ini membahas pola yang menyimpan bilangan: bilangan bulat positif, bilangan negatif, dan pecahan. Setiap format memiliki jumlah bit yang tetap, dan batas itulah sumber kejutannya: jumlah yang berputar kembali, bilangan positif yang berubah negatif, dan desimal yang tidak dapat disimpan dengan tepat.</p>`,
    cam: { target: [ST.byte, 1.4, 0], az: 0, el: 8, dist: 56 }, lit: 'readings', look: {}, scene: 'byte',
    fig: "Satu byte, tiga bacaan",
  },
  {
    kicker: '1.1', title: "Nilai tempat biner", sub: "setiap tempat bernilai dua kali tempat di sebelah kanannya",
    body: `
      <p class="lede">Tempat desimal bernilai 1, 10, 100. Tempat biner bernilai 1, 2, 4, 8, dan seterusnya: masing-masing 2 kali tempat di sebelah kanannya.</p>
      <p>Pada bilangan 8 bit, tempat-tempatnya bernilai ${M.WEIGHTS.join(', ')}. Yang paling kiri adalah <b>bit paling signifikan</b>, yang paling kanan adalah <b>bit paling tidak signifikan</b>. Nilainya adalah jumlah bobot pada tempat yang bitnya 1:</p>
      <p>${c(M.bin(M.PLACE))} = ${M.PLACE_TERMS.join(' + ')} = <b>${M.PLACE}</b></p>
      <p>Gambar ini membaca bit dari kiri ke kanan dan menambahkan setiap bobot ke total berjalan.</p>
      <p><b>Desimal ke biner.</b> Bagi dengan 2 berulang kali; sisa-sisa pembagian, dibaca dari yang terakhir ke yang pertama, adalah bit-bitnya:</p>
      ${tbl(['number', '÷ 2', 'remainder'], M.DIVS.map(([x, q, r]) => [x, q, r]))}
      <p>Baca ke atas: ${c(M.DIVS.map(d => d[2]).reverse().join(''))}. Dengan <i>n</i> bit, nilai tanpa tanda terbesar adalah 2${sup('n')} − 1: ${M.SPAN - 1} untuk 8 bit, ${big(2 ** 16 - 1)} untuk 16 bit, ${big(2 ** 32 - 1)} untuk 32 bit.</p>`,
    cam: { target: [ST.place, 1.4, 0], az: 0, el: 8, dist: 45 }, lit: 'sum', look: {}, scene: 'place',
    fig: "Menjumlahkan bobot",
  },
  {
    kicker: '1.2', title: "Heksadesimal", sub: "empat bit untuk satu digit",
    body: `
      <p class="lede">Deretan bit yang panjang sulit dibaca dan mudah salah salin. Heksadesimal, basis 16, menuliskannya empat demi empat.</p>
      <p>Empat bit (sebuah <b>nibble</b>) memiliki 16 pola, tepat sama dengan 16 digit heksadesimal: 0–9, lalu A, B, C, D, E, F untuk 10 sampai 15. Jadi setiap digit heksadesimal mewakili satu nibble, dan satu byte selalu terdiri dari dua digit heksadesimal.</p>
      <p>Pecah ${c(M.bin(M.PLACE))} menjadi ${c(M.bitsOf(M.NIBBLES[0], 4).join(''))} dan ${c(M.bitsOf(M.NIBBLES[1], 4).join(''))}: ${M.NIBBLES[0]} adalah ${c(M.HEX_DIGIT(M.NIBBLES[0]))} dan ${M.NIBBLES[1]} adalah ${c(M.HEX_DIGIT(M.NIBBLES[1]))}, jadi byte itu adalah ${c(M.hex(M.PLACE))}. Periksa: ${M.NIBBLES[0]} × 16 + ${M.NIBBLES[1]} = ${M.PLACE}.</p>
      <p>Awalan ${c('0x')} menandai bilangan heksadesimal dalam C, Java, Python, dan bahasa assembly. Kamu menemukan heksadesimal di mana pun bit ditampilkan kepada manusia: alamat memori (${c('0x7FFC0010')}), instruksi mesin, dan warna web, dengan #3D63A8 terdiri dari tiga byte: merah ${M.RGB[0]}, hijau ${M.RGB[1]}, biru ${M.RGB[2]}.</p>
      ${tbl(['binary', 'hex', 'decimal'], [[c('1001'), '9', 9], [c('1010'), 'A', 10], [c('1100'), 'C', 12], [c('1111'), 'F', 15]])}`,
    cam: { target: [ST.hex, 0.6, 0], az: 0, el: 8, dist: 42 }, lit: 'hexdigits', look: {}, scene: 'hex',
    fig: "Satu byte sebagai dua digit heksadesimal",
  },
  {
    kicker: '1.3', title: "Penjumlahan biner", sub: "carry merambat ke kiri",
    body: `
      <p class="lede">Penjumlahan biner adalah penjumlahan bersusun yang kamu pelajari di sekolah, hanya dengan dua digit.</p>
      <p>Pada setiap kolom, jumlahkan dua bit dan carry yang masuk. Keempat kasusnya:</p>
      ${tbl(["jumlah kolom", 'write', "carry keluar"], [['0', '0', '0'], ['1', '1', '0'], ["2 (biner 10)", '0', '1'], ["3 (biner 11)", '1', '1']])}
      <p>Gambar ini menjumlahkan ${A.a} dan ${A.b}, kolom demi kolom dari kanan. Carry (merah) berpindah satu kolom ke kiri setiap langkah:</p>
      <p>${c(M.bin(A.a))} + ${c(M.bin(A.b))} = ${c(M.bin(A.sum))} = ${A.sum}</p>
      <p>Itulah seluruh penjumlahan dalam perangkat keras. Bab 2 membangunnya dari gerbang logika: satu rangkaian kecil untuk setiap kolom, yaitu <b>full adder</b>, dengan setiap carry dihubungkan ke kolom berikutnya. Karena carry dapat merambat melalui setiap kolom, adder yang lebar butuh waktu untuk stabil, dan hal ini menentukan seberapa cepat prosesor dapat berjalan.</p>`,
    cam: { target: [ST.add, 2.0, 0], az: 0, el: 8, dist: 42 }, lit: 'carries', look: {}, scene: 'add',
    fig: "Menjumlahkan dengan carry",
  },
  {
    kicker: '1.4', title: "Overflow tanpa tanda", sub: "setelah 255 hitungan mulai lagi dari 0",
    body: `
      <p class="lede">Sebuah register menyimpan jumlah bit yang tetap. Ketika sebuah jumlah membutuhkan satu bit lagi, bit itu tidak punya tempat.</p>
      <p>Bayangkan setiap pola 8 bit tersusun mengelilingi sebuah roda, 0 di atas dan menghitung searah jarum jam sampai ${M.SPAN - 1}. Penjumlahan bergerak searah jarum jam. Setelah ${M.SPAN - 1}, langkah berikutnya kembali ke 0, seperti odometer mobil.</p>
      <p>${W.a} + ${W.b} = ${W.true} membutuhkan 9 bit (${c(W.true.toString(2))}). Register hanya menyimpan 8 bit terendah: ${c(M.bin(W.kept))} = <b>${W.kept}</b>. Bit yang hilang itu adalah <b>carry keluar</b>.</p>
      <p>Secara umum, jumlah <i>n</i> bit adalah jumlah sebenarnya <b>mod 2${sup('n')}</b>: di sini ${W.true} − ${M.SPAN} = ${W.kept}. Overflow tanpa tanda terjadi tepat ketika ada carry keluar dari bit teratas.</p>
      <p>C dan C++ mendefinisikan aritmetika tanpa tanda agar berputar kembali persis seperti ini; perangkat keras melaporkannya dalam sebuah <b>carry flag</b> pada prosesor yang memiliki flag (x86 dan Arm punya; RISC-V menyerahkannya pada sebuah perbandingan). Bagi rangkaian, overflow bukanlah kesalahan: itulah arti dari lebar yang tetap.</p>`,
    cam: { target: [ST.wrap + 1.6, 1.0, 0], az: 0, el: 6, dist: 56 }, lit: 'pointer', look: {}, scene: 'wrap',
    fig: "Roda tanpa tanda",
  },
  {
    kicker: '1.5', title: "Komplemen dua", sub: "bilangan negatif pada roda yang sama",
    body: `
      <p class="lede">Untuk menyimpan bilangan negatif, setiap prosesor modern memakai <b>komplemen dua</b>: roda yang sama, dengan separuh kirinya dibaca sebagai negatif.</p>
      <p>Berjalan berlawanan arah jarum jam dari 0 berarti menghitung mundur: satu langkah mundur dari ${c('0000 0000')} adalah ${c('1111 1111')}, jadi pola itu berarti −1. Pola dari ${c('1000 0000')} sampai ${c('1111 1111')} adalah −128 sampai −1. Bilangan bertanda 8 bit berkisar dari <b>${minus(M.RANGE[0])} sampai ${M.RANGE[1]}</b>; dengan <i>n</i> bit, dari −2${sup('n−1')} sampai 2${sup('n−1')} − 1.</p>
      <p>Dua akibatnya. Bit teratas bernilai 1 tepat ketika bilangannya negatif, sehingga ia berfungsi sebagai <b>bit tanda</b>. Dan tempat paling signifikan bernilai −128, bukan 128: ${c(M.bin(M.NEG_OUT))} = −128 + ${M.NEG_OUT - 128} = ${minus(M.signed(M.NEG_OUT))}.</p>
      <p><b>Untuk menegasikan</b>, balik setiap bit lalu tambahkan 1:</p>
      ${tbl(['step', 'bits', 'value'], [['42', c(M.bin(M.NEG)), M.NEG], ['invert', c(M.bin(M.NEG_INV)), minus(M.signed(M.NEG_INV))], ["tambah 1", c(M.bin(M.NEG_OUT)), minus(M.signed(M.NEG_OUT))]])}
      <p>Mengapa berhasil: sebuah bilangan ditambah hasil pembalikannya adalah semua bit 1, yaitu −1, sehingga hasil pembalikannya adalah −<i>x</i> − 1, dan menambah 1 menghasilkan −<i>x</i>. Keuntungannya, adder tidak perlu diubah: penjumlahan tanpa tanda dan bertanda memakai rangkaian yang sama. Hanya cara membacanya yang berbeda.</p>`,
    cam: { target: [ST.twos + 1.4, 1.0, 0], az: 0, el: 6, dist: 56 }, lit: 'negate', look: {}, scene: 'twos',
    fig: "Menegasikan 42",
  },
  {
    kicker: '1.6', title: "Overflow bertanda", sub: "ketika dua bilangan positif dijumlahkan menjadi negatif",
    body: `
      <p class="lede">Pada roda bertanda, tepi yang berbahaya bukan di atas tetapi di bawah, antara ${M.RANGE[1]} dan ${minus(M.RANGE[0])}.</p>
      <p>${O.a} + ${O.b} = ${O.true}, melebihi ${M.RANGE[1]}. Adder menghasilkan ${c(M.bin(O.kept))}, bit yang sama dengan ${O.kept} tanpa tanda, tetapi sebagai bilangan bertanda nilainya <b>${minus(O.read)}</b>. Dua bilangan positif telah menghasilkan bilangan negatif.</p>
      <p>Aturannya: <b>overflow bertanda terjadi hanya ketika kedua operand bertanda sama dan tanda hasilnya berbeda.</b> Menjumlahkan bilangan positif dan negatif tidak pernah overflow: hasilnya berada di antara keduanya. Melewati bagian atas roda, dari −1 ke 0, tidak masalah: ${minus(M.SOK.a)} + ${M.SOK.b} = ${M.SOK.read}, dengan carry keluar tetapi tanpa overflow.</p>
      ${tbl(['sum', "carry keluar", "overflow bertanda"], [[`${O.a} + ${O.b}`, 'no', 'yes'], [`${minus(M.SOK.a)} + ${M.SOK.b}`, 'yes', 'no']])}
      <p>Jadi carry keluar menandakan overflow tanpa tanda dan aturan tanda menandakan overflow bertanda; keduanya kejadian yang berbeda. Dalam C, overflow bertanda adalah perilaku tak terdefinisi, dan bug nyata pernah muncul darinya: sebuah penghitung yang tumbuh melewati nilai maksimum tipenya berubah menjadi negatif.</p>`,
    cam: { target: [ST.sovf + 0.6, 1.0, 0], az: 0, el: 6, dist: 52 }, lit: 'opointer', look: {}, scene: 'sovf',
    fig: "Melewati garis overflow",
  },
  {
    kicker: '1.7', title: "Pergeseran", sub: "mengalikan dan membagi dengan pangkat 2",
    body: `
      <p class="lede">Menggeser setiap bit satu tempat ke kiri menggandakan sebuah bilangan, sama seperti menambahkan 0 di belakang dalam desimal mengalikannya dengan 10.</p>
      <p><b>Geser kiri</b> sebanyak <i>k</i> (${c('<<')}) memindahkan bit <i>k</i> tempat ke kiri, memasukkan 0 di kanan, dan mengalikan dengan 2${sup('k')}: ${M.SHL.x} ${c('<<')} ${M.SHL.k} = ${M.SHL.out}, yaitu ${M.SHL.x} × ${2 ** M.SHL.k}. Bit yang terdorong keluar dari ujung kiri hilang, sehingga ini pun bisa overflow.</p>
      <p><b>Geser kanan</b> ada dua jenis, tergantung pada apa yang dimasukkan di sebelah kiri:</p>
      <ul><li><b>Logis</b> memasukkan 0: tepat untuk bilangan tanpa tanda. ${c(M.bin(M.SRL.x))} menjadi ${c(M.bin(M.SRL.out))} = ${M.SRL.out}.</li>
      <li><b>Aritmetika</b> menyalin bit tanda: tepat untuk bilangan bertanda. ${c(M.bin(M.SRA.x))} yang sama (−${M.NEG}) menjadi ${c(M.bin(M.SRA.out))} = ${minus(M.signed(M.SRA.out))}.</li></ul>
      <p>Geser kanan aritmetika sebanyak <i>k</i> membagi dengan 2${sup('k')} dan membulatkan ke arah −∞: −7 ${c('>>')} 1 adalah −4, bukan −3. RISC-V punya keduanya: ${c('srl')} dan ${c('sra')}.</p>
      <p>Kompilator mengubah perkalian dengan konstanta menjadi pergeseran dan penjumlahan, karena pergeseran adalah satu operasi yang murah: <i>x</i> × 10 = (<i>x</i> ${c('<<')} 3) + (<i>x</i> ${c('<<')} 1).</p>`,
    cam: { target: [ST.shift, 1.4, 0], az: 0, el: 8, dist: 42 }, lit: 'sra', look: {}, scene: 'shift',
    fig: "Menggeser ke kiri dan ke kanan",
  },
  {
    kicker: '1.8', title: "Bilangan titik mengambang", sub: "IEEE 754: notasi ilmiah dalam biner",
    body: `
      <p class="lede">Untuk pecahan dan untuk bilangan yang sangat besar atau sangat kecil, prosesor memakai notasi ilmiah biner, yang dibakukan sebagai <b>IEEE 754</b>.</p>
      <p>Sebuah bilangan ditulis sebagai ±1.<i>f</i> × 2${sup('e')}, dan sebuah float <b>presisi tunggal</b> 32 bit menyimpan tiga field:</p>
      ${tbl(['field', 'bits', 'holds'], [['sign', M.F.sign, "0 positif, 1 negatif"], ['exponent', M.F.exp, `<i>e</i> + ${M.F.bias} (bias), sehingga eksponen negatif tidak memerlukan tanda`], ['fraction', M.F.frac, "bit-bit setelah titik biner; angka 1 di depannya tersirat"]])}
      <p><b>Menyandikan ${minus(M.FLT)}.</b> Dalam biner, 6.25 adalah ${c('110.01')} = ${c('1.1001')} × 2${sup(M.FLT_POW)}. Jadi:</p>
      <ul><li>tanda ${M.FLT_S} (negatif);</li><li>eksponen ${M.FLT_POW} + ${M.F.bias} = ${M.FLT_E} = ${c(M.bin(M.FLT_E))};</li><li>pecahan ${c('1001')} diikuti 19 nol.</li></ul>
      <p>Seluruh 32 bit: ${c(M.hex(M.FLT_BITS, 8))}. Penguraian berjalan mundur: (−1)${sup(M.FLT_S)} × ${M.FLT_SIG} × 2${sup(M.FLT_POW)} = ${minus(M.FLT)}.</p>
      <p>Pola eksponen yang semuanya 0 dan semuanya 1 dicadangkan: semua 0 untuk nol dan bilangan <b>subnormal</b> yang sangat kecil, semua 1 untuk ±tak hingga dan NaN (“not a number”, hasil dari 0 ÷ 0). <b>Double</b> 64 bit memiliki 11 bit eksponen (bias 1023) dan 52 bit pecahan.</p>`,
    cam: { target: [ST.float - 1.0, 1.6, 0], az: 0, el: 8, dist: 50 }, lit: 'decode', look: {}, scene: 'float',
    fig: "−6.25 sebagai float 32 bit",
  },
  {
    kicker: '1.9', title: "Pembulatan dan presisi", sub: "jarak antarfloat makin besar",
    body: `
      <p class="lede">Sebuah float memiliki jumlah bit pecahan yang tetap, sehingga di antara satu pangkat 2 dan pangkat 2 berikutnya, ia hanya dapat menyimpan sejumlah nilai tertentu yang jaraknya sama.</p>
      <p>Gambar ini menunjukkan sebuah float mainan dengan ${M.TOY.frac} bit pecahan: ${2 ** M.TOY.frac} nilai dalam setiap rentang dari 2${sup('e')} sampai 2${sup('e+1')}. Di antara 1 dan 2, jaraknya ${M.GAP(0)}; di antara 8 dan 16, jaraknya ${M.GAP(3)}. Jaraknya berlipat dua pada setiap pangkat 2, sehingga presisi <b>relatif</b> tetap sama. Nilai yang diminta dan jatuh di antara dua nilai dibulatkan ke yang terdekat.</p>
      <p>Sebuah float presisi tunggal memiliki 23 bit pecahan, jadi 24 bit signifikan. Melewati 2${sup(24)} = ${big(M.BIG)}, jaraknya 2, dan ${big(M.BIG + 1)} disimpan sebagai ${big(M.BIG_NEXT)}. Itu setara sekitar 7 digit desimal presisi; sebuah double punya sekitar 16.</p>
      <p><b>Desimal tidak tepat.</b> 0.1 dalam biner berulang tanpa henti (${c('0.000110011001…')}), seperti 1/3 dalam desimal. Sebuah float menyimpan nilai terdekat yang bisa disimpannya: ${M.TENTH.toPrecision(12)}…. Itulah sebabnya, pada double, 0.1 + 0.2 menghasilkan ${M.SUM}, mengapa kode harus membandingkan float dengan toleransi dan jangan pernah dengan ${c('==')}, dan mengapa uang dihitung dalam sen utuh.</p>`,
    cam: { target: [ST.gaps - 0.4, 0.6, 0], az: 0, el: 8, dist: 46 }, lit: 'asked', look: {}, scene: 'gaps',
    fig: "Nilai yang dapat disimpan sebuah float",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  byte0: { text: `Satu byte: delapan bit, ${M.SPAN} pola. Nilai tempatnya adalah ${M.WEIGHTS.join(', ')}.`, facts: () => [['bits', M.bin(M.BYTE)], ['patterns', M.SPAN]] },
  readings: { text: "Bit yang sama dibaca dengan tiga cara. Instruksi yang memakainya menentukan yang mana.", facts: () => M.READINGS.map(([a, b]) => [a, b]) },
  placebits: { text: "Setiap 1 menyumbang bobot tempatnya; setiap 0 tidak menyumbang apa pun.", facts: () => [['bits', M.bin(M.PLACE)], ["bobot dari bit 1", M.PLACE_TERMS.join(' + ')]] },
  sum: { text: "Total berjalan, pada skala 0 sampai 256.", facts: s => [["sejauh ini", M.placeAt(at(s, 'place')).sum], ["kedelapan bit", M.PLACE]] },
  nibbles: { text: "Empat bit memiliki 16 pola: satu digit heksadesimal.", facts: () => M.NIBBLES.map((n, h) => [h ? "nibble rendah" : "nibble tinggi", `${M.bitsOf(n, 4).join('')} = ${n}`]) },
  hexdigits: { text: "Digit heksadesimal 0–9 dan A–F (10–15): dua per byte.", facts: () => [['byte', M.hex(M.PLACE)], ['decimal', `${M.NIBBLES[0]} × 16 + ${M.NIBBLES[1]} = ${M.PLACE}`]] },
  addends: { text: "Dua bilangan yang akan dijumlahkan.", facts: () => [['A', `${M.bin(A.a)} = ${A.a}`], ['B', `${M.bin(A.b)} = ${A.b}`]] },
  carries: { text: "Kolom yang berjumlah 2 atau 3 menulis bit rendahnya dan membawa 1 ke kolom berikutnya.", facts: s => [["kolom selesai", Math.min(M.addAt(at(s, 'add')).k, M.N)], ["carry bernilai 1", M.ADD_C.slice(1).filter(Boolean).length]] },
  sumrow: { text: "Hasil penjumlahan, ditulis kolom demi kolom dari kanan.", facts: () => [['sum', `${M.bin(A.sum)} = ${A.sum}`]] },
  wheel: { text: `Semua ${M.SPAN} pola dari 8 bit. Penjumlahan bergerak searah jarum jam; setelah ${M.SPAN - 1} datang 0.`, facts: () => [['range', `0 sampai ${M.SPAN - 1}`]] },
  pointer: { text: `${W.a} + ${W.b}: penunjuk melewati ${M.SPAN - 1} dan mendarat di ${W.kept}.`, facts: s => [['now', M.wrapAt(at(s, 'wrap')).v], ["jumlah sebenarnya", W.true], ['kept', `${W.true} mod ${M.SPAN} = ${W.kept}`]] },
  word8: { text: "Register menyimpan 8 bit. Bit kesembilan, yaitu carry keluar, hilang (atau disimpan dalam sebuah flag).", facts: s => { const w = M.wrapAt(at(s, 'wrap')); return [['bits', M.bin(w.v)], ["carry keluar", w.passed ? 1 : 0]]; } },
  swheel: { text: `Pola yang sama dibaca sebagai komplemen dua: ${minus(M.RANGE[0])} sampai ${M.RANGE[1]}. Bit teratas bernilai 1 untuk setiap bilangan negatif.`, facts: () => [['range', `${minus(M.RANGE[0])} to ${M.RANGE[1]}`], ['−1', M.bin(255)]] },
  negate: { text: "Negasi: balik setiap bit, lalu tambahkan 1.", facts: () => [['42', M.bin(M.NEG)], ['inverted', M.bin(M.NEG_INV)], ['−42', `${M.bin(M.NEG_OUT)} (${M.hex(M.NEG_OUT)})`]] },
  owheel: { text: `Overflow bertanda adalah melewati garis antara ${M.RANGE[1]} dan ${minus(M.RANGE[0])}. Melewati dari −1 ke 0 tidak masalah.`, facts: () => [["overflow ketika", "operand bertanda sama, hasil bertanda lain"]] },
  opointer: { text: `${O.a} + ${O.b}: jumlah sebenarnya ${O.true} tidak muat, dan bit-bitnya terbaca ${minus(O.read)}.`, facts: s => [['now', minus(M.signed(M.sovfAt(at(s, 'sovf')).v))], ['bits', M.bin(O.kept)]] },
  shl: { text: "Geser kiri sebanyak k: kalikan dengan 2ᵏ, 0 masuk dari kanan.", facts: () => [['before', `${M.bin(M.SHL.x)} = ${M.SHL.x}`], ['after', `${M.bin(M.SHL.out)} = ${M.SHL.out}`]] },
  sra: { text: "Geser kanan aritmetika: bit tanda disalin masuk, sehingga bilangan negatif tetap negatif.", facts: () => [['before', `${M.bin(M.SRA.x)} = −${M.NEG}`], ['after', `${M.bin(M.SRA.out)} = ${minus(M.signed(M.SRA.out))}`], ["logis saja", `${M.bin(M.SRL.out)} = ${M.SRL.out}`]] },
  fields: { text: "Presisi tunggal: 1 bit tanda, 8 bit eksponen, 23 bit pecahan.", facts: () => [['bits', M.hex(M.FLT_BITS, 8)], ['value', minus(M.FLT)]] },
  decode: { text: `Nilai = (−1)^s × 1.f × 2^(eksponen − ${M.F.bias}).`, facts: () => [['sign', M.FLT_S], ['exponent', `${M.FLT_E} − ${M.F.bias} = ${M.FLT_POW}`], ['significand', M.FLT_SIG]] },
  line: { text: `Setiap nilai sebuah float mainan dengan ${M.TOY.frac} bit pecahan: jaraknya berlipat dua di setiap pangkat 2.`, facts: () => M.TOY.e.map(e => [`${2 ** e} to ${2 ** (e + 1)}`, `gap ${M.GAP(e)}`]) },
  asked: { text: "Sebuah nilai yang diminta, dan nilai terdekat yang dimiliki format itu.", facts: s => { const x = M.gapsAt(at(s, 'gaps')).x; const r = M.TOY_VALS.reduce((b, c) => Math.abs(c - x) < Math.abs(b - x) ? c : b); return [['asked', x.toFixed(3)], ['stored', r], ['error', Math.abs(r - x).toFixed(3)]]; } },
};

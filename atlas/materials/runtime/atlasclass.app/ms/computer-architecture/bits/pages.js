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
    kicker: "Bab 1", title: "Bit dan nombor", sub: "bagaimana mesin yang terdiri daripada suis menyimpan nombor",
    body: `
      <p class="lede">Di dalam komputer hanya ada suis, setiap satu hidup atau mati. Semua yang disimpannya, daripada sebuah lagu hingga hamparan, ditulis dalam dua keadaan itu.</p>
      <p>Satu suis memegang satu <b>bit</b>, 0 atau 1. Lapan bit membentuk satu <b>bait</b>, dan satu bait mempunyai 2${sup(M.N)} = ${M.SPAN} corak yang mungkin. Rajah ini memegang satu: ${c(M.bin(M.BYTE))}.</p>
      <p>Apakah maksudnya? Bit tidak memberitahu. Dibaca sebagai integer tak bertanda, ia ialah ${M.BYTE}. Dibaca sebagai teks, ASCII memetakan ${M.BYTE} kepada huruf ${c(`'${M.BYTE_CHAR}'`)}. Ditulis untuk manusia, ia ialah ${c(M.hex(M.BYTE))}. Maknanya datang daripada arahan yang menggunakan bit itu, bukan daripada bit itu sendiri.</p>
      <p>Bab ini tentang corak yang menyimpan nombor: integer positif, integer negatif dan pecahan. Setiap format mempunyai bilangan bit yang tetap, dan had itulah punca kejutannya: hasil tambah yang berpusing, nombor positif yang menjadi negatif, dan perpuluhan yang tidak dapat disimpan dengan tepat.</p>
`,
    cam: { target: [ST.byte, 1.4, 0], az: 0, el: 8, dist: 56 }, lit: 'readings', look: {}, scene: 'byte',
    fig: "Satu bait, tiga bacaan",
  },
  {
    kicker: '1.1', title: "Nilai tempat binari", sub: "setiap tempat bernilai dua kali tempat di sebelah kanannya",
    body: `
      <p class="lede">Tempat perpuluhan bernilai 1, 10, 100. Tempat binari bernilai 1, 2, 4, 8 dan seterusnya: setiap satu ialah 2 kali tempat di sebelah kanannya.</p>
      <p>Dalam nombor 8 bit, tempatnya bernilai ${M.WEIGHTS.join(', ')}. Yang paling kiri ialah <b>bit paling bererti</b>, yang paling kanan ialah <b>bit paling kurang bererti</b>. Nilainya ialah jumlah pemberat yang bitnya 1:</p>
      <p>${c(M.bin(M.PLACE))} = ${M.PLACE_TERMS.join(' + ')} = <b>${M.PLACE}</b></p>
      <p>Rajah membaca bit dari kiri ke kanan dan menambah setiap pemberat pada jumlah berjalan.</p>
      <p><b>Perpuluhan kepada binari.</b> Bahagi dengan 2 berulang kali; baki, dibaca dari yang terakhir ke yang pertama, ialah bit-bitnya:</p>
      ${tbl(['number', '÷ 2', 'remainder'], M.DIVS.map(([x, q, r]) => [x, q, r]))}
      <p>Baca ke atas: ${c(M.DIVS.map(d => d[2]).reverse().join(''))}. Dengan <i>n</i> bit, nilai tak bertanda terbesar ialah 2${sup('n')} − 1: ${M.SPAN - 1} untuk 8 bit, ${big(2 ** 16 - 1)} untuk 16, ${big(2 ** 32 - 1)} untuk 32.</p>
`,
    cam: { target: [ST.place, 1.4, 0], az: 0, el: 8, dist: 45 }, lit: 'sum', look: {}, scene: 'place',
    fig: "Menambah pemberat",
  },
  {
    kicker: '1.2', title: "Heksadesimal", sub: "empat bit bagi satu digit",
    body: `
      <p class="lede">Baris bit yang panjang sukar dibaca dan mudah tersalah salin. Heksadesimal, asas 16, menulisnya empat demi empat.</p>
      <p>Empat bit (satu <b>nibel</b>) mempunyai 16 corak, tepat 16 digit heks: 0–9, kemudian A, B, C, D, E, F untuk 10 hingga 15. Jadi setiap digit heks mewakili satu nibel, dan satu bait sentiasa dua digit heks.</p>
      <p>Pecahkan ${c(M.bin(M.PLACE))} kepada ${c(M.bitsOf(M.NIBBLES[0], 4).join(''))} dan ${c(M.bitsOf(M.NIBBLES[1], 4).join(''))}: ${M.NIBBLES[0]} ialah ${c(M.HEX_DIGIT(M.NIBBLES[0]))} dan ${M.NIBBLES[1]} ialah ${c(M.HEX_DIGIT(M.NIBBLES[1]))}, jadi baitnya ialah ${c(M.hex(M.PLACE))}. Semak: ${M.NIBBLES[0]} × 16 + ${M.NIBBLES[1]} = ${M.PLACE}.</p>
      <p>Awalan ${c('0x')} menandakan nombor heks dalam C, Java, Python dan bahasa himpunan. Anda akan jumpa heks di mana-mana bit dipaparkan kepada manusia: alamat memori (${c('0x7FFC0010')}), arahan mesin, dan warna web, yang #3D63A8 ialah tiga bait: merah ${M.RGB[0]}, hijau ${M.RGB[1]}, biru ${M.RGB[2]}.</p>
      ${tbl(['binary', 'hex', 'decimal'], [[c('1001'), '9', 9], [c('1010'), 'A', 10], [c('1100'), 'C', 12], [c('1111'), 'F', 15]])}
`,
    cam: { target: [ST.hex, 0.6, 0], az: 0, el: 8, dist: 42 }, lit: 'hexdigits', look: {}, scene: 'hex',
    fig: "Satu bait sebagai dua digit heks",
  },
  {
    kicker: '1.3', title: "Penambahan binari", sub: "bawa mengalir ke kiri",
    body: `
      <p class="lede">Penambahan binari ialah penambahan lajur yang anda pelajari di sekolah, dengan hanya dua digit.</p>
      <p>Dalam setiap lajur, tambah dua bit dan bawa yang masuk. Empat kes:</p>
      ${tbl(["jumlah lajur", 'write', "bawa keluar"], [['0', '0', '0'], ['1', '1', '0'], ["2 (binari 10)", '0', '1'], ["3 (binari 11)", '1', '1']])}
      <p>Rajah menambah ${A.a} dan ${A.b}, lajur demi lajur dari kanan. Bawa (merah) bergerak ke kiri satu lajur setiap langkah:</p>
      <p>${c(M.bin(A.a))} + ${c(M.bin(A.b))} = ${c(M.bin(A.sum))} = ${A.sum}</p>
      <p>Itulah keseluruhan penambahan dalam perkakasan. Bab 2 membinanya daripada get logik: satu litar kecil bagi setiap lajur, iaitu <b>penambah penuh</b>, dengan setiap bawa disambung ke lajur seterusnya. Oleh sebab bawa boleh mengalir melalui setiap lajur, penambah yang lebar mengambil masa untuk mantap, dan ini menentukan seberapa laju pemproses boleh berjalan.</p>
`,
    cam: { target: [ST.add, 2.0, 0], az: 0, el: 8, dist: 42 }, lit: 'carries', look: {}, scene: 'add',
    fig: "Menambah dengan bawa",
  },
  {
    kicker: '1.4', title: "Limpahan tak bertanda", sub: "selepas 255 kiraan bermula semula pada 0",
    body: `
      <p class="lede">Sebuah register memegang bilangan bit yang tetap. Apabila hasil tambah memerlukan satu bit lagi, bit itu tiada tempat untuk pergi.</p>
      <p>Bayangkan setiap corak 8 bit di sekeliling sebuah roda, 0 di atas dan mengira ikut arah jam hingga ${M.SPAN - 1}. Penambahan bergerak ikut arah jam. Selepas ${M.SPAN - 1}, langkah seterusnya ialah 0 semula, seperti odometer kereta.</p>
      <p>${W.a} + ${W.b} = ${W.true} memerlukan 9 bit (${c(W.true.toString(2))}). Register menyimpan 8 bit rendah: ${c(M.bin(W.kept))} = <b>${W.kept}</b>. Bit yang hilang ialah <b>bawa keluar</b>.</p>
      <p>Secara amnya, hasil tambah <i>n</i> bit ialah hasil tambah sebenar <b>mod 2${sup('n')}</b>: di sini ${W.true} − ${M.SPAN} = ${W.kept}. Limpahan tak bertanda berlaku tepat apabila ada bawa keluar daripada bit teratas.</p>
      <p>C dan C++ mentakrifkan aritmetik tak bertanda berpusing dengan cara ini; perkakasan melaporkannya dalam <b>bendera bawa</b> pada pemproses yang mempunyai bendera (x86 dan Arm ada; RISC-V menyerahkannya kepada perbandingan). Limpahan bukan ralat bagi litar: itulah maksud lebar yang tetap.</p>
`,
    cam: { target: [ST.wrap + 1.6, 1.0, 0], az: 0, el: 6, dist: 56 }, lit: 'pointer', look: {}, scene: 'wrap',
    fig: "Roda tak bertanda",
  },
  {
    kicker: '1.5', title: "Pelengkap dua", sub: "nombor negatif pada roda yang sama",
    body: `
      <p class="lede">Untuk menyimpan nombor negatif, setiap pemproses moden menggunakan <b>pelengkap dua</b>: roda yang sama, dengan separuh kirinya dibaca sebagai negatif.</p>
      <p>Bergerak lawan arah jam dari 0 bermakna mengira turun: satu langkah ke belakang dari ${c('0000 0000')} ialah ${c('1111 1111')}, jadi corak itu bermaksud −1. Corak dari ${c('1000 0000')} hingga ${c('1111 1111')} ialah −128 hingga −1. Nombor bertanda 8 bit meliputi <b>${minus(M.RANGE[0])} hingga ${M.RANGE[1]}</b>; dengan <i>n</i> bit, daripada −2${sup('n−1')} hingga 2${sup('n−1')} − 1.</p>
      <p>Dua akibat. Bit teratas ialah 1 tepat apabila nombor itu negatif, jadi ia berfungsi sebagai <b>bit tanda</b>. Dan tempat paling bererti bernilai −128 dan bukan 128: ${c(M.bin(M.NEG_OUT))} = −128 + ${M.NEG_OUT - 128} = ${minus(M.signed(M.NEG_OUT))}.</p>
      <p><b>Untuk menafikan</b>, songsangkan setiap bit dan tambah 1:</p>
      ${tbl(['step', 'bits', 'value'], [['42', c(M.bin(M.NEG)), M.NEG], ['invert', c(M.bin(M.NEG_INV)), minus(M.signed(M.NEG_INV))], ["tambah 1", c(M.bin(M.NEG_OUT)), minus(M.signed(M.NEG_OUT))]])}
      <p>Mengapa ia berjaya: sesuatu nombor ditambah songsangannya ialah semua 1, iaitu −1, jadi songsangan itu ialah −<i>x</i> − 1, dan menambah 1 memberi −<i>x</i>. Faedahnya ialah penambah tidak perlu diubah: penambahan tak bertanda dan bertanda ialah litar yang sama. Hanya cara membacanya berbeza.</p>
`,
    cam: { target: [ST.twos + 1.4, 1.0, 0], az: 0, el: 6, dist: 56 }, lit: 'negate', look: {}, scene: 'twos',
    fig: "Menafikan 42",
  },
  {
    kicker: '1.6', title: "Limpahan bertanda", sub: "apabila dua nombor positif bertambah menjadi negatif",
    body: `
      <p class="lede">Pada roda bertanda, tepi yang berbahaya bukan di atas tetapi di bawah, antara ${M.RANGE[1]} dan ${minus(M.RANGE[0])}.</p>
      <p>${O.a} + ${O.b} = ${O.true}, melebihi ${M.RANGE[1]}. Penambah menghasilkan ${c(M.bin(O.kept))}, bit yang sama dengan ${O.kept} tak bertanda, tetapi sebagai bertanda ia ialah <b>${minus(O.read)}</b>. Dua nombor positif telah menghasilkan nombor negatif.</p>
      <p>Peraturannya: <b>limpahan bertanda berlaku hanya apabila kedua-dua operan mempunyai tanda yang sama dan tanda hasilnya berbeza.</b> Menambah nombor positif dan negatif tidak mungkin melimpah: hasilnya terletak di antara kedua-duanya. Melintasi bahagian atas roda, daripada −1 ke 0, tidak mengapa: ${minus(M.SOK.a)} + ${M.SOK.b} = ${M.SOK.read}, dengan bawa keluar tetapi tiada limpahan.</p>
      ${tbl(['sum', "bawa keluar", "limpahan bertanda"], [[`${O.a} + ${O.b}`, 'no', 'yes'], [`${minus(M.SOK.a)} + ${M.SOK.b}`, 'yes', 'no']])}
      <p>Jadi bawa keluar menandakan limpahan tak bertanda dan peraturan tanda menandakan limpahan bertanda; keduanya peristiwa yang berbeza. Dalam C, limpahan bertanda ialah tingkah laku tak tertakrif, dan pepijat sebenar telah berpunca daripadanya: pembilang yang membesar melepasi maksimum jenisnya menjadi negatif.</p>
`,
    cam: { target: [ST.sovf + 0.6, 1.0, 0], az: 0, el: 6, dist: 52 }, lit: 'opointer', look: {}, scene: 'sovf',
    fig: "Melintasi garis limpahan",
  },
  {
    kicker: '1.7', title: "Anjakan", sub: "mendarab dan membahagi dengan kuasa 2",
    body: `
      <p class="lede">Menggerakkan setiap bit satu tempat ke kiri menggandakan nombor, sama seperti menambah 0 dalam perpuluhan mendarab dengan 10.</p>
      <p><b>Anjakan kiri</b> sebanyak <i>k</i> (${c('<<')}) menggerakkan bit <i>k</i> tempat ke kiri, memasukkan 0 di kanan dan mendarab dengan 2${sup('k')}: ${M.SHL.x} ${c('<<')} ${M.SHL.k} = ${M.SHL.out}, iaitu ${M.SHL.x} × ${2 ** M.SHL.k}. Bit yang tertolak keluar di hujung kiri hilang, jadi ini juga boleh melimpah.</p>
      <p><b>Anjakan kanan</b> ada dua jenis, bergantung pada apa yang dimasukkan di kiri:</p>
      <ul><li><b>Logik</b> memasukkan 0: betul untuk nombor tak bertanda. ${c(M.bin(M.SRL.x))} menjadi ${c(M.bin(M.SRL.out))} = ${M.SRL.out}.</li>
      <li><b>Aritmetik</b> menyalin bit tanda: betul untuk nombor bertanda. ${c(M.bin(M.SRA.x))} yang sama (−${M.NEG}) menjadi ${c(M.bin(M.SRA.out))} = ${minus(M.signed(M.SRA.out))}.</li></ul>
      <p>Anjakan kanan aritmetik sebanyak <i>k</i> membahagi dengan 2${sup('k')} dan membundar ke arah −∞: −7 ${c('>>')} 1 ialah −4, bukan −3. RISC-V mempunyai kedua-duanya: ${c('srl')} dan ${c('sra')}.</p>
      <p>Pengkompil menukar pendaraban dengan pemalar kepada anjakan dan tambah, kerana anjakan ialah satu operasi yang murah: <i>x</i> × 10 = (<i>x</i> ${c('<<')} 3) + (<i>x</i> ${c('<<')} 1).</p>
`,
    cam: { target: [ST.shift, 1.4, 0], az: 0, el: 8, dist: 42 }, lit: 'sra', look: {}, scene: 'shift',
    fig: "Anjakan kiri dan kanan",
  },
  {
    kicker: '1.8', title: "Titik terapung", sub: "IEEE 754: tatatanda saintifik dalam binari",
    body: `
      <p class="lede">Untuk pecahan dan nombor yang sangat besar atau sangat kecil, pemproses menggunakan tatatanda saintifik binari, yang dipiawaikan sebagai <b>IEEE 754</b>.</p>
      <p>Nombor ditulis sebagai ±1.<i>f</i> × 2${sup('e')}, dan apungan <b>kejituan tunggal</b> 32 bit menyimpan tiga medan:</p>
      ${tbl(['field', 'bits', 'holds'], [['sign', M.F.sign, "0 positif, 1 negatif"], ['exponent', M.F.exp, `<i>e</i> + ${M.F.bias} (pincang), jadi eksponen negatif tidak memerlukan tanda`], ['fraction', M.F.frac, "bit selepas titik perduaan; 1 di hadapan tersirat"]])}
      <p><b>Mengekod ${minus(M.FLT)}.</b> Dalam binari, 6.25 ialah ${c('110.01')} = ${c('1.1001')} × 2${sup(M.FLT_POW)}. Jadi:</p>
      <ul><li>tanda ${M.FLT_S} (negatif);</li><li>eksponen ${M.FLT_POW} + ${M.F.bias} = ${M.FLT_E} = ${c(M.bin(M.FLT_E))};</li><li>pecahan ${c('1001')} diikuti 19 sifar.</li></ul>
      <p>Kesemua 32 bit: ${c(M.hex(M.FLT_BITS, 8))}. Penyahkodan berjalan ke belakang: (−1)${sup(M.FLT_S)} × ${M.FLT_SIG} × 2${sup(M.FLT_POW)} = ${minus(M.FLT)}.</p>
      <p>Corak eksponen semua-0 dan semua-1 dikhaskan: semua 0 untuk sifar dan nombor <b>subnormal</b> yang sangat kecil, semua 1 untuk ±infiniti dan NaN (“bukan nombor”, hasil 0 ÷ 0). <b>Dubel</b> 64 bit mempunyai 11 bit eksponen (pincang 1023) dan 52 bit pecahan.</p>
`,
    cam: { target: [ST.float - 1.0, 1.6, 0], az: 0, el: 8, dist: 50 }, lit: 'decode', look: {}, scene: 'float',
    fig: "−6.25 sebagai apungan 32 bit",
  },
  {
    kicker: '1.9', title: "Pembundaran dan kejituan", sub: "jurang antara apungan semakin besar",
    body: `
      <p class="lede">Apungan mempunyai bilangan bit pecahan yang tetap, jadi antara setiap kuasa 2 dan yang seterusnya ia hanya dapat memegang sebilangan nilai yang jaraknya sama.</p>
      <p>Rajah menunjukkan apungan mainan dengan ${M.TOY.frac} bit pecahan: ${2 ** M.TOY.frac} nilai dalam setiap rentang daripada 2${sup('e')} hingga 2${sup('e+1')}. Antara 1 dan 2 jaraknya ${M.GAP(0)}; antara 8 dan 16, jaraknya ${M.GAP(3)}. Jurang itu berganda pada setiap kuasa 2, jadi kejituan <b>relatif</b> kekal sama. Nilai yang diminta dan jatuh di antara dua nilai dibundarkan kepada yang lebih hampir.</p>
      <p>Apungan kejituan tunggal mempunyai 23 bit pecahan, jadi 24 bit bererti. Selepas 2${sup(24)} = ${big(M.BIG)} jurangnya 2, dan ${big(M.BIG + 1)} disimpan sebagai ${big(M.BIG_NEXT)}. Itu kira-kira 7 digit perpuluhan kejituan; dubel mempunyai kira-kira 16.</p>
      <p><b>Perpuluhan tidak tepat.</b> 0.1 dalam binari berulang selama-lamanya (${c('0.000110011001…')}), seperti 1/3 dalam perpuluhan. Apungan menyimpan nilai terdekat yang boleh: ${M.TENTH.toPrecision(12)}…. Itulah sebabnya, dalam dubel, 0.1 + 0.2 memberi ${M.SUM}, dan sebabnya kod harus membandingkan apungan dengan toleransi, jangan sekali-kali dengan ${c('==')}, dan sebabnya wang dikira dalam sen bulat.</p>
`,
    cam: { target: [ST.gaps - 0.4, 0.6, 0], az: 0, el: 8, dist: 46 }, lit: 'asked', look: {}, scene: 'gaps',
    fig: "Nilai yang boleh dipegang oleh apungan",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  byte0: { text: `Satu bait: lapan bit, ${M.SPAN} corak. Tempatnya bernilai ${M.WEIGHTS.join(', ')}.`, facts: () => [['bits', M.bin(M.BYTE)], ['patterns', M.SPAN]] },
  readings: { text: "Bit yang sama dibaca dalam tiga cara. Arahan yang menggunakannya menentukan yang mana.", facts: () => M.READINGS.map(([a, b]) => [a, b]) },
  placebits: { text: "Setiap 1 menyumbang pemberat tempatnya; setiap 0 tidak menyumbang apa-apa.", facts: () => [['bits', M.bin(M.PLACE)], ["pemberat bagi bit 1", M.PLACE_TERMS.join(' + ')]] },
  sum: { text: "Jumlah berjalan, pada skala 0 hingga 256.", facts: s => [["setakat ini", M.placeAt(at(s, 'place')).sum], ["kesemua lapan bit", M.PLACE]] },
  nibbles: { text: "Empat bit mempunyai 16 corak: satu digit heks.", facts: () => M.NIBBLES.map((n, h) => [h ? "nibel rendah" : "nibel tinggi", `${M.bitsOf(n, 4).join('')} = ${n}`]) },
  hexdigits: { text: "Digit heks 0–9 dan A–F (10–15): dua bagi setiap bait.", facts: () => [['byte', M.hex(M.PLACE)], ['decimal', `${M.NIBBLES[0]} × 16 + ${M.NIBBLES[1]} = ${M.PLACE}`]] },
  addends: { text: "Dua nombor yang hendak ditambah.", facts: () => [['A', `${M.bin(A.a)} = ${A.a}`], ['B', `${M.bin(A.b)} = ${A.b}`]] },
  carries: { text: "Lajur yang jumlahnya 2 atau 3 menulis bit rendahnya dan membawa 1 ke lajur seterusnya.", facts: s => [["lajur selesai", Math.min(M.addAt(at(s, 'add')).k, M.N)], ["bawa 1", M.ADD_C.slice(1).filter(Boolean).length]] },
  sumrow: { text: "Hasil tambah, ditulis lajur demi lajur dari kanan.", facts: () => [['sum', `${M.bin(A.sum)} = ${A.sum}`]] },
  wheel: { text: `Kesemua ${M.SPAN} corak 8 bit. Penambahan bergerak ikut arah jam; selepas ${M.SPAN - 1} datang 0.`, facts: () => [['range', `0 hingga ${M.SPAN - 1}`]] },
  pointer: { text: `${W.a} + ${W.b}: penunjuk melepasi ${M.SPAN - 1} dan mendarat pada ${W.kept}.`, facts: s => [['now', M.wrapAt(at(s, 'wrap')).v], ["hasil tambah sebenar", W.true], ['kept', `${W.true} mod ${M.SPAN} = ${W.kept}`]] },
  word8: { text: "Register menyimpan 8 bit. Bit kesembilan, bawa keluar, hilang (atau disimpan dalam bendera).", facts: s => { const w = M.wrapAt(at(s, 'wrap')); return [['bits', M.bin(w.v)], ["bawa keluar", w.passed ? 1 : 0]]; } },
  swheel: { text: `Corak yang sama dibaca sebagai pelengkap dua: ${minus(M.RANGE[0])} hingga ${M.RANGE[1]}. Bit teratas ialah 1 bagi setiap nombor negatif.`, facts: () => [['range', `${minus(M.RANGE[0])} to ${M.RANGE[1]}`], ['−1', M.bin(255)]] },
  negate: { text: "Penafian: songsangkan setiap bit, kemudian tambah 1.", facts: () => [['42', M.bin(M.NEG)], ['inverted', M.bin(M.NEG_INV)], ['−42', `${M.bin(M.NEG_OUT)} (${M.hex(M.NEG_OUT)})`]] },
  owheel: { text: `Limpahan bertanda ialah melintasi garis antara ${M.RANGE[1]} dan ${minus(M.RANGE[0])}. Melintasi dari −1 ke 0 tidak mengapa.`, facts: () => [["melimpah apabila", "operan bertanda sama, hasil bertanda lain"]] },
  opointer: { text: `${O.a} + ${O.b}: hasil tambah sebenar ${O.true} tidak muat, dan bit dibaca ${minus(O.read)}.`, facts: s => [['now', minus(M.signed(M.sovfAt(at(s, 'sovf')).v))], ['bits', M.bin(O.kept)]] },
  shl: { text: "Anjak kiri sebanyak k: darab dengan 2ᵏ, 0 masuk di kanan.", facts: () => [['before', `${M.bin(M.SHL.x)} = ${M.SHL.x}`], ['after', `${M.bin(M.SHL.out)} = ${M.SHL.out}`]] },
  sra: { text: "Anjakan kanan aritmetik: bit tanda disalin masuk, jadi nombor negatif kekal negatif.", facts: () => [['before', `${M.bin(M.SRA.x)} = −${M.NEG}`], ['after', `${M.bin(M.SRA.out)} = ${minus(M.signed(M.SRA.out))}`], ["logik sebaliknya", `${M.bin(M.SRL.out)} = ${M.SRL.out}`]] },
  fields: { text: "Kejituan tunggal: 1 bit tanda, 8 bit eksponen, 23 bit pecahan.", facts: () => [['bits', M.hex(M.FLT_BITS, 8)], ['value', minus(M.FLT)]] },
  decode: { text: `Nilai = (−1)^s × 1.f × 2^(eksponen − ${M.F.bias}).`, facts: () => [['sign', M.FLT_S], ['exponent', `${M.FLT_E} − ${M.F.bias} = ${M.FLT_POW}`], ['significand', M.FLT_SIG]] },
  line: { text: `Setiap nilai apungan mainan dengan ${M.TOY.frac} bit pecahan: jurang berganda pada setiap kuasa 2.`, facts: () => M.TOY.e.map(e => [`${2 ** e} to ${2 ** (e + 1)}`, `gap ${M.GAP(e)}`]) },
  asked: { text: "Nilai yang diminta, dan nilai terdekat yang dipegang oleh format itu.", facts: s => { const x = M.gapsAt(at(s, 'gaps')).x; const r = M.TOY_VALS.reduce((b, c) => Math.abs(c - x) < Math.abs(b - x) ? c : b); return [['asked', x.toFixed(3)], ['stored', r], ['error', Math.abs(r - x).toFixed(3)]]; } },
};

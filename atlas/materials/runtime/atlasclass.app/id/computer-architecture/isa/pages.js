// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every encoding, address and register value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const pre = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const h4 = x => M.hex(x, 4);
const fieldRow = fs => fs.map(([n, w, v]) => `${n} ${c(M.bits(v, w))}`).join(' · ');

export const PAGES = [
  {
    kicker: "Bab 4", title: "Set instruksi", sub: "kosakata prosesor, RISC-V",
    body: `
      <p class="lede">Prosesor memahami daftar perintah yang pendek: jumlahkan register ini, muat kata ini, lompat ke sana. Daftar itu, bersama aturan menuliskan setiap perintah sebagai bit, adalah <b>arsitektur set instruksi</b> (ISA)-nya.</p>
      <p>ISA adalah kontrak antara perangkat lunak dan perangkat keras. Kompiler mengubah ${c(M.C_LINE)} menjadi instruksi, assembler mengubah setiap instruksi menjadi bilangan 32 bit, dan prosesor mana pun yang mengimplementasikan ISA, cepat atau lambat, menjalankan bilangan itu dengan cara yang sama.</p>
      <p>Gambar mengikuti satu pernyataan ke bawah. Dengan ${c('b')} di register ${c('x6')}, ${c('c')} di ${c('x7')} dan ${c('a')} di ${c('x5')}, kompiler menghasilkan ${c(M.ASM_LINE)}, dan assembler mengodekannya sebagai ${c(M.hex(M.ADD_W))}.</p>
      <p>Buku ini memakai <b>RISC-V</b> (dibaca “risk five”), ISA terbuka yang dimulai di UC Berkeley pada 2010 dan kini dipakai dari mikrokontroler sampai chip pusat data. Siapa pun boleh membuatnya tanpa lisensi, dan set dasarnya cukup kecil untuk dipelajari seluruhnya: bab ini mencakup sebagian besar set bilangan bulat dasar 32 bit, RV32I. Gagasannya berlaku juga untuk Arm dan x86.</p>
    `,
    cam: { target: [ST.compile, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'asmline', look: {}, scene: 'compile',
    fig: "Satu pernyataan, dikompilasi",
  },
  {
    kicker: '4.1', title: "Program tersimpan", sub: "instruksi adalah data di memori",
    body: `
      <p class="lede">Gagasan di balik setiap komputer modern: program disimpan di memori yang sama dengan data, sebagai bilangan. Untuk menjalankan program lain, muat bilangan lain.</p>
      <p>Sebuah register khusus, <b>program counter</b> (PC), menyimpan alamat instruksi berikutnya. Prosesor mengulang satu siklus selamanya:</p>
      <ol><li><b>fetch</b> kata 32 bit di alamat yang ada di PC;</li><li><b>decode</b> kata itu: operasi apa, register mana;</li><li><b>execute</b> (jalankan) instruksinya;</li><li>tambahkan 4 ke PC (satu instruksi 4 byte), kecuali instruksinya percabangan atau lompatan yang mengatur PC sendiri.</li></ol>
      <p>Keempat instruksi pada gambar berada di alamat kata yang berurutan:</p>
      ${tbl(['address', 'instruction', "kode mesin"], M.FETCH.map(([a, i], k) => [c(a), c(i), c(M.hex(M.FETCH_W[k]))]))}
      <p>Tidak ada yang menandai kata-kata itu sebagai kode. Jika PC menunjuk ke data program, prosesor akan men-decode data itu sebagai instruksi. Sistem operasi menandai halaman memori sebagai dapat dieksekusi atau tidak untuk mencegah penyerang memanfaatkan hal persis seperti itu.</p>
    `,
    cam: { target: [ST.fetch, 1.4, 0], az: 0, el: 6, dist: 38 }, lit: 'pc', look: {}, scene: 'fetch',
    fig: "Mengambil dari memori",
  },
  {
    kicker: '4.2', title: "Register", sub: "32 buah, dan aturan pemakaiannya",
    body: `
      <p class="lede">Aritmetika di RISC-V hanya terjadi antar register. Ada 32, ${c('x0')} sampai ${c('x31')}, masing-masing selebar 32 bit di RV32I.</p>
      <p>Mengapa sedikit? Register dibaca setiap siklus, jadi harus kecil dan cepat, dan sebuah instruksi harus menyebut hingga tiga register dalam 32 bitnya: dengan 32 register, setiap nama memakai 5 bit. Nilai yang tidak muat tetap di memori.</p>
      <p>${c('x0')} selalu terbaca 0 dan mengabaikan penulisan. Satu register itu membuat banyak instruksi gratis: menyalin cukup ${c("addi x5, x6, 0")}, dan memuat konstanta kecil cukup ${c("addi x5, x0, 42")}.</p>
      <p>Perangkat keras memperlakukan 31 lainnya sama, tetapi perangkat lunak menyepakati peran, yaitu <b>calling convention</b> (konvensi pemanggilan), agar fungsi yang dikompilasi terpisah dapat saling memanggil. Kode assembly memakai nama peran:</p>
      ${tbl(['name', 'registers', 'role'], M.ROLE.map(([n, r, idx]) => [c(n), idx.map(i => `x${i}`).join(', ').replace(/x10, x11, x12, x13, x14, x15, x16, x17/, 'x10–x17').replace('x5, x6, x7, x28, x29, x30, x31', 'x5–x7, x28–x31').replace('x8, x9, x18, x19, x20, x21, x22, x23, x24, x25, x26, x27', 'x8, x9, x18–x27'), r]))}
    `,
    cam: { target: [ST.regs, 0.6, 0], az: 0, el: 6, dist: 54 }, lit: 'rf32', look: {}, scene: 'regs',
    fig: "Tiga puluh dua register",
  },
  {
    kicker: '4.3', title: "Instruksi aritmetika", sub: "tiga register, atau dua dan satu konstanta",
    body: `
      <p class="lede">Instruksi aritmetika menyebut satu tujuan dan dua sumber: ${c("add rd, rs1, rs2")} berarti rd = rs1 + rs2.</p>
      <p>Gambar menjalankan tiga, dimulai dengan ${c('x6')} = ${M.ARITH0.t1} dan ${c('x7')} = ${M.ARITH0.t2}:</p>
      ${tbl(['instruction', 'effect', 'result'], [[c(M.ARITH[0].line), "x5 = x6 + x7", `x5 = ${M.ARITH_RUN.trace[0].R[5]}`], [c(M.ARITH[1].line), "x28 = x6 − x7", `x28 = ${M.ARITH_RUN.trace[1].R[28]}`], [c(M.ARITH[2].line.replace('-', '−')), "x5 = x5 + (−2)", `x5 = ${M.ARITH_RUN.trace[2].R[5]}`]])}
      <p>Yang terakhir adalah instruksi <b>immediate</b>: operan keduanya adalah konstanta yang ditulis di dalam instruksi. Konstanta itu 12 bit, jadi rentangnya dari ${M.IMM_RANGE[0]} sampai ${M.IMM_RANGE[1]}. Tidak ada ${c('subi')}: ${c('addi')} dengan konstanta negatif sudah cukup. Konstanta yang lebih besar dibangun dalam dua langkah, ${c('lui')} (muat 20 bit atas) lalu ${c('addi')}; ${c('li')} milik assembler melakukannya untukmu.</p>
      <p>Pola yang sama berlaku untuk operasi logika dan geser: ${c('and')}, ${c('or')}, ${c('xor')}, ${c('sll')}, ${c('srl')}, ${c('sra')}, ${c('slt')}, masing-masing dengan bentuk immediate (${c('andi')}, ${c('slli')}, …). Perkalian dan pembagian ada di ekstensi M (${c('mul')}, ${c('div')}), yang hampir semua prosesor RISC-V sertakan.</p>
    `,
    cam: { target: [ST.arith - 0.6, 1.0, 0], az: 0, el: 6, dist: 38 }, lit: 'aralu', look: {}, scene: 'arith',
    fig: "Operan masuk, hasil kembali",
  },
  {
    kicker: '4.4', title: "Memori: load dan store", sub: "satu-satunya instruksi yang menyentuh memori",
    body: `
      <p class="lede">RISC-V adalah arsitektur <b>load-store</b>: aritmetika hanya bekerja pada register, dan hanya load dan store yang memindahkan data antara register dan memori.</p>
      <p>Memori adalah larik byte yang sangat besar, masing-masing punya alamat. Satu kata 32 bit memakai 4 byte berurutan, jadi elemen larik ${c('int')} berjarak 4 alamat: A[<i>i</i>] ada di base + 4<i>i</i>.</p>
      <p>Sebuah load menyebut register basis dan offset konstanta: ${c(`lw x9, ${M.LW.imm}(x10)`)} memuat kata di alamat x10 + ${M.LW.imm}. Dengan larik di ${c(h4(M.BASE))} pada x10, itu adalah ${c(h4(M.LW_ADDR))}, elemen A[${M.LW_INDEX}], dan x9 menjadi ${M.LW_VAL}. Store membalikkannya: setelah ${c("addi x9, x9, 1")}, ${c(`sw x9, ${M.SW.imm}(x10)`)} menuliskan ${M.STORE_VAL} ke A[3].</p>
      <p>Byte mana dari sebuah kata yang datang lebih dulu? RISC-V bersifat <b>little-endian</b>: byte paling tidak signifikan berada di alamat terendah. Kata ${c(M.hex(M.ENDIAN.word))} yang disimpan di ${c(h4(M.ENDIAN.at))} tersusun sebagai ${M.BYTES_LE.map(b => c(b.toString(16).toUpperCase().padStart(2, '0'))).join(' ')}. x86 dan kebanyakan sistem Arm juga little-endian; protokol jaringan mengirim secara big-endian.</p>
      <p>Ukuran lain punya load sendiri: ${c('lb')} dan ${c('lbu')} (satu byte, diperluas dengan tanda atau nol), ${c('lh')} dan ${c('lhu')} (2 byte), serta store ${c('sb')}, ${c('sh')}.</p>
    `,
    cam: { target: [ST.memory, 0, 0], az: 0, el: 6, dist: 48 }, lit: 'addr', look: {}, scene: 'memory',
    fig: "Sebuah load dan sebuah store",
  },
  {
    kicker: '4.5', title: "Percabangan dan perulangan", sub: "mengubah program counter",
    body: `
      <p class="lede">Keputusan dan perulangan berasal dari <b>percabangan</b> (branch): instruksi yang membandingkan dua register dan, jika pengujiannya benar, mengatur PC ke alamat lain, bukan PC + 4.</p>
      ${tbl(['branch', "melompat jika"], [[c("beq rs1, rs2, L"), "rs1 = rs2"], [c("bne rs1, rs2, L"), "rs1 ≠ rs2"], [c("blt rs1, rs2, L"), "rs1 &lt; rs2 (bertanda)"], [c("bge rs1, rs2, L"), "rs1 ≥ rs2 (bertanda)"], [c("bltu, bgeu"), "sama, tetapi tak bertanda"]])}
      <p>${c("j L")} selalu melompat (sebenarnya ${c("jal x0, L")}). Tidak ada “cabang jika lebih besar dari”: tukar operan ${c('blt')}.</p>
      <p>Gambar menjalankan perulangan yang menjumlahkan larik berisi ${M.N_ARR} elemen di ${c(h4(M.BASE))} (alamatnya ada di ${c('a0')}):</p>
      ${pre(M.LOOP.map(l => l.line))}
      <p>Program ini mengeksekusi ${M.LOOP_STEPS} instruksi dan meninggalkan sum = ${M.LOOP_SUM} di ${c('t1')}. Setiap putaran memakan 7 instruksi, dan kompiler bisa menguranginya, misalnya dengan menggeser penunjuk, bukan menghitung ulang ${c("i × 4")}. Pengujian di atas berjalan ${M.N_ARR + 1} kali: pada kali terakhir, program melompat keluar.</p>
    `,
    cam: { target: [ST.loop - 2.6, 0.8, 0], az: 0, el: 6, dist: 58 }, lit: 'loopregs', look: {}, scene: 'loop',
    fig: "Perulangan yang menjumlahkan larik",
  },
  {
    kicker: '4.6', title: "Kode mesin", sub: "format instruksi",
    body: `
      <p class="lede">Setiap instruksi RISC-V panjangnya 32 bit, dibagi menjadi beberapa bidang. Beberapa tata letak tetap, yaitu <b>format</b>, mencakup semuanya.</p>
      <ul><li><b>Tipe-R</b> (tiga register): ${fieldRow(M.fieldsR(M.ADD_W))}. Itulah ${c("add x5, x6, x7")} = ${c(M.hex(M.ADD_W))}.</li>
      <li><b>Tipe-I</b> (sebuah register dan konstanta 12 bit; juga instruksi load): ${fieldRow(M.fieldsI(M.ADDI.w))}, yaitu ${c("addi x5, x6, −12")} = ${c(M.hex(M.ADDI.w))}. Konstanta ditulis dalam komplemen dua.</li>
      <li><b>Tipe-S</b> (store): konstanta dipecah di sekitar rs2 agar rs1 dan rs2 tetap di tempat yang sama seperti pada tipe-R: ${c(`sw x9, ${M.SW.imm}(x10)`)} = ${c(M.hex(M.SW.w))}.</li></ul>
      <p><b>Opcode</b> (7 bit terendah) menentukan format dan kelompok instruksi; <b>funct3</b> dan <b>funct7</b> memilih operasi di dalamnya: ${c('add')} dan ${c('sub')} hanya berbeda pada satu bit funct7. Tipe-B (percabangan), tipe-U (${c('lui')}) dan tipe-J (${c('jal')}) mengacak konstanta mereka dengan cara yang sama.</p>
      <p>Mengapa serapi itu? Bidang register yang selalu di tempat yang sama pada setiap format membuat perangkat keras dapat mulai membaca register sebelum tahu instruksi apa itu, dan bit tanda setiap konstanta selalu bit 31. Keteraturan berarti kecepatan.</p>
    `,
    cam: { target: [ST.encode + 0.2, 0.4, 0], az: 0, el: 6, dist: 48 }, lit: 'rtype', look: {}, scene: 'encode',
    fig: "Tiga format",
  },
  {
    kicker: '4.7', title: "Pemanggilan prosedur dan stack", sub: "jal, ret, dan menyimpan register",
    body: `
      <p class="lede">Pemanggilan fungsi harus melompat ke fungsi itu lalu kembali. ${c("jal ra, square")} mengerjakan bagian pertama: ia menyimpan alamat instruksi berikutnya (PC + 4) di ${c('ra')} dan melompat.</p>
      <p>Fungsi kembali dengan ${c("jalr x0, 0(ra)")}, ditulis ${c('ret')}: lompat ke alamat di ${c('ra')}. Argumen masuk lewat ${c('a0')}–${c('a7')} dan hasilnya kembali di ${c('a0')}. Gambar mengkuadratkan ${M.ARG}: ${c('a0')} masuk sebagai ${M.ARG} dan kembali sebagai ${M.RET}.</p>
      <p>Fungsi yang memanggil fungsi lain menimpa ${c('ra')}, jadi ia harus menyimpannya dulu di memori, pada <b>stack</b>. Stack tumbuh turun dari alamat tinggi, dan ${c('sp')} menunjuk puncaknya. Fungsi membuat <b>frame</b> dengan mengurangi ${c('sp')} (${M.FRAME} byte, agar ${c('sp')} tetap kelipatan 16), menyimpan apa yang harus dijaga, dan memulihkan semuanya sebelum kembali:</p>
      ${pre(M.CALL.map(c0 => c0[0]))}
      <p>(${c('square')} ini tidak memanggil fungsi lain, jadi menyimpan ${c('ra')} tidak perlu di sini; ini ditampilkan karena setiap fungsi non-daun harus melakukannya.) Frame yang sama menyimpan register ${c('s')} dan variabel lokal. Karena setiap pemanggilan punya frame sendiri, rekursi langsung bisa bekerja.</p>
    `,
    cam: { target: [ST.call - 1.8, 0.6, 0], az: 0, el: 6, dist: 58 }, lit: 'stack', look: {}, scene: 'call',
    fig: "Pemanggilan, frame, dan kembali",
  },
  {
    kicker: '4.8', title: "RISC dan CISC", sub: "dua cara merancang set instruksi",
    body: `
      <p class="lede">RISC-V adalah <b>RISC</b> (reduced instruction set computer): instruksinya sederhana dan satu panjang, aritmetika hanya pada register. x86, di sebagian besar PC, adalah <b>CISC</b> (complex instruction set computer).</p>
      ${tbl(['', "RISC (RISC-V, Arm)", "CISC (x86)"], [["panjang instruksi", `tetap: ${M.RV_LEN} byte`, `1 sampai ${M.X86_MAX} byte`], ["operan memori", "hanya load dan store", "kebanyakan instruksi boleh memakai memori"], ['registers', "31 umum + nol", "16 umum (x86-64)"], ['decoding', "sederhana dan paralel", "harus mencari di mana tiap instruksi berakhir"]])}
      <p>Gambar menjajarkan empat instruksi x86, dengan panjang masing-masing dalam byte: ${M.X86.map(([a, h]) => `${c(a)}: ${h.split(' ').length} (${c(h)})`).join(', ')}. Dekoder tidak dapat tahu di mana instruksi berikutnya mulai sebelum ia menghitung panjang instruksi ini. Kata RISC-V selalu mulai setiap 4 byte.</p>
      <p>CISC masuk akal ketika memori langka dan kode ditulis tangan: kode padat dan instruksi bertenaga. Kini prosesor x86 menerjemahkan instruksinya secara internal menjadi operasi sederhana mirip RISC, dan perbedaannya sebagian besar ada di dekoder. RISC-V juga punya ekstensi kompresi opsional berupa instruksi 2 byte untuk kode padat, tetap dengan hanya dua panjang.</p>
    `,
    cam: { target: [ST.cisc, 0.6, 0], az: 0, el: 6, dist: 46 }, lit: 'x86bytes', look: {}, scene: 'cisc',
    fig: "Panjang tetap dan variabel",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  csrc: { text: "Sebuah pernyataan dalam bahasa tingkat tinggi.", facts: () => [['C', M.C_LINE]] },
  asmline: { text: "Keluaran kompiler: satu instruksi RISC-V.", facts: () => [['assembly', M.ASM_LINE]] },
  mcode: { text: "Keluaran assembler: satu kata 32 bit.", facts: () => [['hex', M.hex(M.ADD_W)]] },
  imem: { text: "Instruksi adalah kata di memori, berjarak 4 byte.", facts: s => { const k = M.fetchAt(at(s, 'fetch')).k; return [['address', M.FETCH[k][0]], ['word', M.hex(M.FETCH_W[k])]]; } },
  pc: { text: "PC menyimpan alamat instruksi yang sedang di-fetch; biasanya maju 4.", facts: s => [['PC', M.FETCH[M.fetchAt(at(s, 'fetch')).k][0]]] },
  cpu: { text: "Fetch, decode, execute, perbarui PC: terus-menerus.", facts: s => [['executing', M.FETCH[M.fetchAt(at(s, 'fetch')).k][1]]] },
  rf32: { text: "32 register; x0 selalu 0. Nama menurut konvensi pemanggilan.", facts: s => { const r = M.ROLE[M.regsAt(at(s, 'regs')).k]; return [['group', r[0]], ['role', r[1]]]; } },
  arregs: { text: "Register yang dibaca dan ditulis instruksi.", facts: s => { const k = M.arithAt(at(s, 'arith')).k, R = M.ARITH_RUN.trace[k].R; return [['x5', R[5]], ['x6', R[6]], ['x7', R[7]], ['x28', R[28]]]; } },
  aralu: { text: "ALU melakukan operasinya.", facts: s => [['instruction', M.ARITH[M.arithAt(at(s, 'arith')).k].line]] },
  dmem: { text: "Kata-kata larik, berjarak 4 byte (nilai hipotetis).", facts: () => M.ARR.map((v, i) => [`A[${i}] di ${h4(M.BASE + 4 * i)}`, v]) },
  base: { text: "Load atau store menambahkan offset konstanta ke register basis.", facts: () => [["basis x10", h4(M.BASE)], ["offset load", M.LW.imm], ["offset store", M.SW.imm]] },
  addr: { text: "Alamat efektif: basis + offset.", facts: () => [['load', `${h4(M.BASE)} + ${M.LW.imm} = ${h4(M.LW_ADDR)}`], ['store', `${h4(M.BASE)} + ${M.SW.imm} = ${h4(M.BASE + M.SW.imm)}`]] },
  endian: { text: "Little-endian: byte paling tidak signifikan lebih dulu.", facts: () => M.BYTES_LE.map((b, i) => [h4(M.ENDIAN.at + i), b.toString(16).toUpperCase().padStart(2, '0')]) },
  loopregs: { text: "Register perulangan setelah tiap instruksi.", facts: s => { const R = M.loopAt(at(s, 'loop')).step.R; return [["i (t0)", R[5]], ["sum (t1)", R[6]]]; } },
  array4: { text: "Larik yang dijumlahkan (nilai hipotetis).", facts: () => [['values', M.ARR.join(', ')], ['sum', M.LOOP_SUM]] },
  rtype: { text: "Tipe-R: funct7, rs2, rs1, funct3, rd, opcode.", facts: () => M.fieldsR(M.ADD_W).map(([n, w, v]) => [n, M.bits(v, w)]) },
  itype: { text: "Tipe-I: konstanta komplemen dua 12 bit menggantikan funct7 dan rs2.", facts: () => M.fieldsI(M.ADDI.w).map(([n, w, v]) => [n, M.bits(v, w)]) },
  stype: { text: "Tipe-S: konstanta dipecah agar rs1 dan rs2 tetap di tempatnya.", facts: () => M.fieldsS(M.SW.w).map(([n, w, v]) => [n, M.bits(v, w)]) },
  stack: { text: "Stack tumbuh turun; frame menyimpan register tersimpan dan variabel lokal.", facts: s => { const c0 = M.callAt(at(s, 'call')); return [['sp', M.hex(c0.sp)], ["ra tersimpan", c0.saved ? 'yes' : 'no']]; } },
  sp: { text: `sp turun ${M.FRAME} byte untuk membuat frame dan naik lagi untuk melepasnya.`, facts: s => [['sp', M.hex(M.callAt(at(s, 'call')).sp)]] },
  callregs: { text: "ra menyimpan alamat kembali; a0 argumen, lalu hasilnya.", facts: s => [['ra', M.hex(M.RA)], ['a0', M.callAt(at(s, 'call')).a0]] },
  rvbytes: { text: "RISC-V: setiap instruksi 4 byte, rata.", facts: () => [['length', `${M.RV_LEN} bytes`]] },
  x86bytes: { text: `x86: instruksi dari 1 sampai ${M.X86_MAX} byte.`, facts: () => M.X86.map(([a, h]) => [a, `${h.split(' ').length} B: ${h}`]) },
};

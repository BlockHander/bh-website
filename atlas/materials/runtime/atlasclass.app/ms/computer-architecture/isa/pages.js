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
    kicker: "Bab 4", title: "Set arahan", sub: "kosa kata pemproses, RISC-V",
    body: `
      <p class="lede">Pemproses memahami senarai pendek arahan: tambah register ini, muatkan perkataan ini, lompat ke sana. Senarai itu, bersama peraturan menulis setiap arahan sebagai bit, ialah <b>senibina set arahan</b> (ISA).</p>
      <p>ISA ialah kontrak antara perisian dan perkakasan. Pengompil menukar ${c(M.C_LINE)} kepada arahan, pengasembel menukar setiap arahan kepada nombor 32 bit, dan mana-mana pemproses yang melaksanakan ISA, laju atau perlahan, menjalankan nombor itu dengan cara yang sama.</p>
      <p>Rajah mengikuti satu pernyataan ke bawah. Dengan ${c('b')} dalam register ${c('x6')}, ${c('c')} dalam ${c('x7')} dan ${c('a')} dalam ${c('x5')}, pengompil menghasilkan ${c(M.ASM_LINE)}, dan pengasembel mengekodkannya sebagai ${c(M.hex(M.ADD_W))}.</p>
      <p>Buku ini menggunakan <b>RISC-V</b> (disebut “risk five”), ISA terbuka yang dimulakan di UC Berkeley pada 2010 dan kini digunakan daripada mikropengawal hingga cip pusat data. Sesiapa sahaja boleh membinanya tanpa lesen, dan set asasnya cukup kecil untuk dipelajari sepenuhnya: bab ini meliputi kebanyakan set integer asas 32 bit, RV32I. Idea-idea ini terpakai juga pada Arm dan x86.</p>`,
    cam: { target: [ST.compile, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'asmline', look: {}, scene: 'compile',
    fig: "Satu pernyataan, dikompil",
  },
  {
    kicker: '4.1', title: "Atur cara tersimpan", sub: "arahan ialah data dalam memori",
    body: `
      <p class="lede">Idea di sebalik setiap komputer moden: atur cara disimpan dalam memori yang sama dengan data, sebagai nombor. Untuk menjalankan atur cara lain, muatkan nombor lain.</p>
      <p>Satu register khas, <b>pembilang atur cara</b> (PC), memegang alamat arahan seterusnya. Pemproses mengulang satu kitaran selama-lamanya:</p>
      <ol><li><b>ambil</b> perkataan 32 bit pada alamat dalam PC;</li><li><b>nyahkod</b>nya: operasi yang mana, register yang mana;</li><li><b>laksanakan</b>nya;</li><li>tambah 4 pada PC (satu arahan ialah 4 bait), kecuali arahan itu cabang atau lompatan yang menetapkan PC sendiri.</li></ol>
      <p>Empat arahan dalam rajah berada pada alamat perkataan yang berturutan:</p>
      ${tbl(['address', 'instruction', "kod mesin"], M.FETCH.map(([a, i], k) => [c(a), c(i), c(M.hex(M.FETCH_W[k]))]))}
      <p>Tiada apa-apa yang menandakan perkataan itu sebagai kod. Jika PC menunjuk ke dalam data atur cara, pemproses akan menyahkod data itu sebagai arahan. Sistem pengendalian menandakan halaman memori sebagai boleh laksana atau tidak untuk menghalang penyerang menggunakan kaedah yang sama itu.</p>`,
    cam: { target: [ST.fetch, 1.4, 0], az: 0, el: 6, dist: 38 }, lit: 'pc', look: {}, scene: 'fetch',
    fig: "Mengambil daripada memori",
  },
  {
    kicker: '4.2', title: "Register", sub: "32 kesemuanya, dan kelaziman menggunakannya",
    body: `
      <p class="lede">Aritmetik dalam RISC-V berlaku hanya antara register. Terdapat 32, ${c('x0')} hingga ${c('x31')}, setiap satu selebar 32 bit dalam RV32I.</p>
      <p>Mengapa sedikit sahaja? Register dibaca setiap kitaran, jadi ia mesti kecil dan pantas, dan satu arahan mesti menamakan sehingga tiga daripadanya dalam 32 bitnya: dengan 32 register setiap nama mengambil 5 bit. Nilai yang tidak muat kekal dalam memori.</p>
      <p>${c('x0')} sentiasa dibaca sebagai 0 dan mengabaikan penulisan. Satu register itu menjadikan banyak arahan percuma: menyalin ialah ${c("addi x5, x6, 0")}, dan memuatkan pemalar kecil ialah ${c("addi x5, x0, 42")}.</p>
      <p>Perkakasan melayan 31 yang lain sama sahaja, tetapi perisian bersetuju tentang peranan, iaitu <b>konvensyen panggilan</b>, supaya fungsi yang dikompil secara berasingan boleh memanggil satu sama lain. Kod assembly menggunakan nama peranan:</p>
      ${tbl(['name', 'registers', 'role'], M.ROLE.map(([n, r, idx]) => [c(n), idx.map(i => `x${i}`).join(', ').replace(/x10, x11, x12, x13, x14, x15, x16, x17/, 'x10–x17').replace('x5, x6, x7, x28, x29, x30, x31', 'x5–x7, x28–x31').replace('x8, x9, x18, x19, x20, x21, x22, x23, x24, x25, x26, x27', 'x8, x9, x18–x27'), r]))}`,
    cam: { target: [ST.regs, 0.6, 0], az: 0, el: 6, dist: 54 }, lit: 'rf32', look: {}, scene: 'regs',
    fig: "Tiga puluh dua register",
  },
  {
    kicker: '4.3', title: "Arahan aritmetik", sub: "tiga register, atau dua dan satu pemalar",
    body: `
      <p class="lede">Arahan aritmetik menamakan satu destinasi dan dua sumber: ${c("add rd, rs1, rs2")} bermaksud rd = rs1 + rs2.</p>
      <p>Rajah menjalankan tiga, bermula dengan ${c('x6')} = ${M.ARITH0.t1} dan ${c('x7')} = ${M.ARITH0.t2}:</p>
      ${tbl(['instruction', 'effect', 'result'], [[c(M.ARITH[0].line), "x5 = x6 + x7", `x5 = ${M.ARITH_RUN.trace[0].R[5]}`], [c(M.ARITH[1].line), "x28 = x6 − x7", `x28 = ${M.ARITH_RUN.trace[1].R[28]}`], [c(M.ARITH[2].line.replace('-', '−')), "x5 = x5 + (−2)", `x5 = ${M.ARITH_RUN.trace[2].R[5]}`]])}
      <p>Yang terakhir ialah arahan <b>serta-merta</b>: operan kedua ialah pemalar yang ditulis di dalam arahan. Ia mempunyai 12 bit, jadi julatnya daripada ${M.IMM_RANGE[0]} hingga ${M.IMM_RANGE[1]}. Tiada ${c('subi')}: ${c('addi')} dengan pemalar negatif sudah memadai. Pemalar yang lebih besar dibina dalam dua langkah, ${c('lui')} (muatkan 20 bit atas) kemudian ${c('addi')}; ${c('li')} pengasembel melakukannya untuk anda.</p>
      <p>Corak yang sama meliputi operasi logik dan anjakan: ${c('and')}, ${c('or')}, ${c('xor')}, ${c('sll')}, ${c('srl')}, ${c('sra')}, ${c('slt')}, masing-masing dengan bentuk serta-merta (${c('andi')}, ${c('slli')}, …). Pendaraban dan pembahagian terdapat dalam sambungan M (${c('mul')}, ${c('div')}), yang hampir semua pemproses RISC-V sertakan.</p>`,
    cam: { target: [ST.arith - 0.6, 1.0, 0], az: 0, el: 6, dist: 38 }, lit: 'aralu', look: {}, scene: 'arith',
    fig: "Operan masuk, hasil keluar",
  },
  {
    kicker: '4.4', title: "Memori: muatan dan simpanan", sub: "satu-satunya arahan yang menyentuh memori",
    body: `
      <p class="lede">RISC-V ialah senibina <b>muat-simpan</b>: aritmetik hanya pada register, dan hanya muatan dan simpanan yang memindahkan data antara register dengan memori.</p>
      <p>Memori ialah tatasusunan bait yang besar, setiap satu dengan alamat. Satu perkataan 32 bit mengambil 4 bait berturutan, jadi unsur tatasusunan ${c('int')} terpisah sejauh 4 alamat: A[<i>i</i>] berada pada asas + 4<i>i</i>.</p>
      <p>Muatan menamakan satu register asas dan satu ofset tetap: ${c(`lw x9, ${M.LW.imm}(x10)`)} memuatkan perkataan pada alamat x10 + ${M.LW.imm}. Dengan tatasusunan di ${c(h4(M.BASE))} dalam x10, itu ialah ${c(h4(M.LW_ADDR))}, unsur A[${M.LW_INDEX}], dan x9 menjadi ${M.LW_VAL}. Simpanan membalikkannya: selepas ${c("addi x9, x9, 1")}, ${c(`sw x9, ${M.SW.imm}(x10)`)} menulis ${M.STORE_VAL} ke dalam A[3].</p>
      <p>Bait yang mana dalam sesuatu perkataan datang dahulu? RISC-V ialah <b>little-endian</b>: bait paling tidak bererti berada pada alamat terendah. Perkataan ${c(M.hex(M.ENDIAN.word))} yang disimpan pada ${c(h4(M.ENDIAN.at))} tersusun sebagai ${M.BYTES_LE.map(b => c(b.toString(16).toUpperCase().padStart(2, '0'))).join(' ')}. x86 dan kebanyakan sistem Arm juga little-endian; protokol rangkaian menghantar big-endian.</p>
      <p>Saiz lain mempunyai muatan sendiri: ${c('lb')} dan ${c('lbu')} (satu bait, dilanjutkan dengan tanda atau sifar), ${c('lh')} dan ${c('lhu')} (2 bait), dan simpanan ${c('sb')}, ${c('sh')}.</p>`,
    cam: { target: [ST.memory, 0, 0], az: 0, el: 6, dist: 48 }, lit: 'addr', look: {}, scene: 'memory',
    fig: "Satu muatan dan satu simpanan",
  },
  {
    kicker: '4.5', title: "Cabang dan gelung", sub: "mengubah pembilang atur cara",
    body: `
      <p class="lede">Keputusan dan gelung datang daripada <b>cabang</b>: arahan yang membandingkan dua register dan, jika ujian itu benar, menetapkan PC kepada alamat lain dan bukan PC + 4.</p>
      ${tbl(['branch', "melompat jika"], [[c("beq rs1, rs2, L"), "rs1 = rs2"], [c("bne rs1, rs2, L"), "rs1 ≠ rs2"], [c("blt rs1, rs2, L"), "rs1 &lt; rs2 (bertanda)"], [c("bge rs1, rs2, L"), "rs1 ≥ rs2 (bertanda)"], [c("bltu, bgeu"), "sama, tanpa tanda"]])}
      <p>${c("j L")} sentiasa melompat (ia ialah ${c("jal x0, L")}). Tiada “cabang jika lebih besar daripada”: tukar ganti operan ${c('blt')}.</p>
      <p>Rajah menjalankan gelung yang menjumlahkan tatasusunan ${M.N_ARR} unsur di ${c(h4(M.BASE))} (alamatnya dalam ${c('a0')}):</p>
      ${pre(M.LOOP.map(l => l.line))}
      <p>Ia melaksanakan ${M.LOOP_STEPS} arahan dan meninggalkan jumlah = ${M.LOOP_SUM} dalam ${c('t1')}. Setiap pusingan memerlukan 7 arahan, dan pengompil boleh mengurangkannya, misalnya dengan menganjakkan penuding dan bukan mengira semula ${c("i × 4")}. Ujian di atas dijalankan ${M.N_ARR + 1} kali: kali terakhir ia melompat keluar.</p>`,
    cam: { target: [ST.loop - 2.6, 0.8, 0], az: 0, el: 6, dist: 58 }, lit: 'loopregs', look: {}, scene: 'loop',
    fig: "Gelung yang menjumlahkan tatasusunan",
  },
  {
    kicker: '4.6', title: "Kod mesin", sub: "format arahan",
    body: `
      <p class="lede">Setiap arahan RISC-V ialah 32 bit, dipotong kepada medan. Beberapa susun atur tetap, iaitu <b>format</b>, meliputi semuanya.</p>
      <ul><li><b>Jenis R</b> (tiga register): ${fieldRow(M.fieldsR(M.ADD_W))}. Itulah ${c("add x5, x6, x7")} = ${c(M.hex(M.ADD_W))}.</li>
      <li><b>Jenis I</b> (satu register dan pemalar 12 bit; juga muatan): ${fieldRow(M.fieldsI(M.ADDI.w))}, iaitu ${c("addi x5, x6, −12")} = ${c(M.hex(M.ADDI.w))}. Pemalar itu dalam pelengkap dua.</li>
      <li><b>Jenis S</b> (simpanan): pemalar dipecahkan di sekeliling rs2 supaya rs1 dan rs2 kekal di tempat jenis R meletakkannya: ${c(`sw x9, ${M.SW.imm}(x10)`)} = ${c(M.hex(M.SW.w))}.</li></ul>
      <p><b>Opcode</b> (7 bit rendah) menamakan format dan keluarga; <b>funct3</b> dan <b>funct7</b> memilih operasi di dalamnya: ${c('add')} dan ${c('sub')} hanya berbeza pada satu bit funct7. Jenis B (cabang), jenis U (${c('lui')}) dan jenis J (${c('jal')}) menyusun semula pemalar mereka dengan cara yang sama.</p>
      <p>Mengapa begitu teliti? Medan register di tempat yang sama dalam setiap format bermakna perkakasan boleh mula membaca register sebelum ia tahu apakah arahan itu, dan bit tanda setiap pemalar sentiasa bit 31. Keteraturan bermakna kelajuan.</p>`,
    cam: { target: [ST.encode + 0.2, 0.4, 0], az: 0, el: 6, dist: 48 }, lit: 'rtype', look: {}, scene: 'encode',
    fig: "Tiga format",
  },
  {
    kicker: '4.7', title: "Panggilan prosedur dan tindanan", sub: "jal, ret, dan menyimpan register",
    body: `
      <p class="lede">Panggilan fungsi mesti melompat ke fungsi itu dan kemudian kembali. ${c("jal ra, square")} melakukan yang pertama: ia menyimpan alamat arahan seterusnya (PC + 4) dalam ${c('ra')} dan melompat.</p>
      <p>Fungsi kembali dengan ${c("jalr x0, 0(ra)")}, ditulis ${c('ret')}: lompat ke alamat dalam ${c('ra')}. Argumen masuk dalam ${c('a0')}–${c('a7')} dan hasilnya kembali dalam ${c('a0')}. Rajah mengkuasaduakan ${M.ARG}: ${c('a0')} masuk sebagai ${M.ARG} dan kembali sebagai ${M.RET}.</p>
      <p>Fungsi yang memanggil fungsi lain menulis ganti ${c('ra')}, jadi ia mesti menyimpannya dahulu, dalam memori, pada <b>tindanan</b>. Tindanan membesar ke bawah daripada alamat tinggi, dan ${c('sp')} menunjuk ke bahagian atasnya. Fungsi membuat satu <b>bingkai</b> dengan menolak daripada ${c('sp')} (${M.FRAME} bait, supaya ${c('sp')} kekal gandaan 16), menyimpan apa yang perlu dikekalkan, dan memulihkan semuanya sebelum kembali:</p>
      ${pre(M.CALL.map(c0 => c0[0]))}
      <p>(${c('square')} ini tidak memanggil apa-apa, jadi menyimpan ${c('ra')} tidak perlu di sini; ia ditunjukkan kerana setiap fungsi bukan daun mesti berbuat demikian.) Bingkai yang sama memegang register ${c('s')} yang disimpan dan pemboleh ubah setempat. Oleh sebab setiap panggilan mendapat bingkainya sendiri, rekursi berfungsi dengan sendirinya.</p>`,
    cam: { target: [ST.call - 1.8, 0.6, 0], az: 0, el: 6, dist: 58 }, lit: 'stack', look: {}, scene: 'call',
    fig: "Satu panggilan, satu bingkai, satu pulangan",
  },
  {
    kicker: '4.8', title: "RISC dan CISC", sub: "dua cara mereka bentuk set arahan",
    body: `
      <p class="lede">RISC-V ialah <b>RISC</b> (reduced instruction set computer, komputer set arahan terkurang): arahan mudah berpanjang sama, aritmetik hanya pada register. x86, dalam kebanyakan PC, ialah <b>CISC</b> (complex instruction set computer, komputer set arahan kompleks).</p>
      ${tbl(['', "RISC (RISC-V, Arm)", "CISC (x86)"], [["panjang arahan", `tetap: ${M.RV_LEN} bait`, `1 hingga ${M.X86_MAX} bait`], ["operan memori", "muatan dan simpanan sahaja", "kebanyakan arahan boleh menggunakan memori"], ['registers', "31 am + sifar", "16 am (x86-64)"], ['decoding', "mudah dan selari", "mesti mencari di mana setiap arahan berakhir"]])}
      <p>Rajah menyusun empat arahan x86 hujung ke hujung, dengan panjang setiap satu dalam bait: ${M.X86.map(([a, h]) => `${c(a)}: ${h.split(' ').length} (${c(h)})`).join(', ')}. Penyahkod tidak boleh tahu di mana arahan seterusnya bermula sehingga ia mengetahui panjang arahan ini. Perkataan RISC-V sentiasa bermula setiap 4 bait.</p>
      <p>CISC masuk akal ketika memori terhad dan kod ditulis dengan tangan: kod padat dan arahan berkuasa. Hari ini pemproses x86 menterjemah arahan mereka secara dalaman kepada operasi ringkas seperti RISC, dan bezanya kebanyakannya terletak pada penyahkod. RISC-V juga mempunyai sambungan termampat pilihan berupa arahan 2 bait untuk kod padat, namun masih hanya dua panjang.</p>`,
    cam: { target: [ST.cisc, 0.6, 0], az: 0, el: 6, dist: 46 }, lit: 'x86bytes', look: {}, scene: 'cisc',
    fig: "Panjang tetap dan panjang boleh ubah",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  csrc: { text: "Satu pernyataan dalam bahasa peringkat tinggi.", facts: () => [['C', M.C_LINE]] },
  asmline: { text: "Output pengompil: satu arahan RISC-V.", facts: () => [['assembly', M.ASM_LINE]] },
  mcode: { text: "Output pengasembel: satu perkataan 32 bit.", facts: () => [['hex', M.hex(M.ADD_W)]] },
  imem: { text: "Arahan ialah perkataan dalam memori, berjarak 4 bait.", facts: s => { const k = M.fetchAt(at(s, 'fetch')).k; return [['address', M.FETCH[k][0]], ['word', M.hex(M.FETCH_W[k])]]; } },
  pc: { text: "PC memegang alamat arahan yang sedang diambil; ia biasanya bertambah 4.", facts: s => [['PC', M.FETCH[M.fetchAt(at(s, 'fetch')).k][0]]] },
  cpu: { text: "Ambil, nyahkod, laksana, kemas kini PC: selama-lamanya.", facts: s => [['executing', M.FETCH[M.fetchAt(at(s, 'fetch')).k][1]]] },
  rf32: { text: "32 register; x0 sentiasa 0. Nama mengikut konvensyen panggilan.", facts: s => { const r = M.ROLE[M.regsAt(at(s, 'regs')).k]; return [['group', r[0]], ['role', r[1]]]; } },
  arregs: { text: "Register yang dibaca dan ditulis oleh arahan.", facts: s => { const k = M.arithAt(at(s, 'arith')).k, R = M.ARITH_RUN.trace[k].R; return [['x5', R[5]], ['x6', R[6]], ['x7', R[7]], ['x28', R[28]]]; } },
  aralu: { text: "ALU melakukan operasi itu.", facts: s => [['instruction', M.ARITH[M.arithAt(at(s, 'arith')).k].line]] },
  dmem: { text: "Perkataan tatasusunan, berjarak 4 bait (nilai andaian).", facts: () => M.ARR.map((v, i) => [`A[${i}] di ${h4(M.BASE + 4 * i)}`, v]) },
  base: { text: "Muatan atau simpanan menambah ofset tetap pada register asas.", facts: () => [["asas x10", h4(M.BASE)], ["ofset muatan", M.LW.imm], ["ofset simpanan", M.SW.imm]] },
  addr: { text: "Alamat berkesan: asas + ofset.", facts: () => [['load', `${h4(M.BASE)} + ${M.LW.imm} = ${h4(M.LW_ADDR)}`], ['store', `${h4(M.BASE)} + ${M.SW.imm} = ${h4(M.BASE + M.SW.imm)}`]] },
  endian: { text: "Little-endian: bait paling tidak bererti dahulu.", facts: () => M.BYTES_LE.map((b, i) => [h4(M.ENDIAN.at + i), b.toString(16).toUpperCase().padStart(2, '0')]) },
  loopregs: { text: "Register gelung selepas setiap arahan.", facts: s => { const R = M.loopAt(at(s, 'loop')).step.R; return [["i (t0)", R[5]], ["sum (t1)", R[6]]]; } },
  array4: { text: "Tatasusunan yang dijumlahkan (nilai andaian).", facts: () => [['values', M.ARR.join(', ')], ['sum', M.LOOP_SUM]] },
  rtype: { text: "Jenis R: funct7, rs2, rs1, funct3, rd, opcode.", facts: () => M.fieldsR(M.ADD_W).map(([n, w, v]) => [n, M.bits(v, w)]) },
  itype: { text: "Jenis I: pemalar pelengkap dua 12 bit menggantikan funct7 dan rs2.", facts: () => M.fieldsI(M.ADDI.w).map(([n, w, v]) => [n, M.bits(v, w)]) },
  stype: { text: "Jenis S: pemalar dipecahkan supaya rs1 dan rs2 kekal di tempatnya.", facts: () => M.fieldsS(M.SW.w).map(([n, w, v]) => [n, M.bits(v, w)]) },
  stack: { text: "Tindanan membesar ke bawah; bingkai memegang register yang disimpan dan pemboleh ubah setempat.", facts: s => { const c0 = M.callAt(at(s, 'call')); return [['sp', M.hex(c0.sp)], ["ra disimpan", c0.saved ? 'yes' : 'no']]; } },
  sp: { text: `sp bergerak ke bawah ${M.FRAME} bait untuk membuat bingkai dan naik semula untuk membebaskannya.`, facts: s => [['sp', M.hex(M.callAt(at(s, 'call')).sp)]] },
  callregs: { text: "ra memegang alamat pulangan; a0 hujah, kemudian hasil.", facts: s => [['ra', M.hex(M.RA)], ['a0', M.callAt(at(s, 'call')).a0]] },
  rvbytes: { text: "RISC-V: setiap arahan ialah 4 bait, sejajar.", facts: () => [['length', `${M.RV_LEN} bytes`]] },
  x86bytes: { text: `x86: arahan daripada 1 hingga ${M.X86_MAX} bait.`, facts: () => M.X86.map(([a, h]) => [a, `${h.split(' ').length} B: ${h}`]) },
};

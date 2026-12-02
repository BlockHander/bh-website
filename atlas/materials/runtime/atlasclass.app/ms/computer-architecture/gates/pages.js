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
    kicker: "Bab 2", title: "Logik gabungan", sub: "litar yang outputnya bergantung hanya pada inputnya sekarang",
    body: `
      <p class="lede">Bab 1 menambah nombor di atas kertas. Pemproses menambahnya dengan litar yang dibina daripada beberapa bahagian ringkas yang dipanggil get logik.</p>
      <p>Rajah ini ialah <b>penambah penuh</b>: lima get yang menambah tiga bit, dua bit satu lajur dan bawa yang masuk, dan menghasilkan bit hasil tambah dan bawa keluar. Ia melangkah melalui kesemua lapan gabungan input. Wayar merah membawa 1, yang kelabu membawa 0.</p>
      ${tbl(['A', 'B', "Cin", "Cout", 'S'], M.FA_ROWS.map(r => [r.a, r.b, r.c, r.cout, r.s]))}
      <p>Outputnya bergantung hanya pada inputnya pada saat ini: ia tiada memori. Litar seperti itu ialah <b>gabungan</b>. Bab ini membinanya daripada transistor: get, algebra Boolean, pemultipleks, penambah dan akhirnya <b>ALU</b>, teras aritmetik pemproses. Bab 3 menambah memori.</p>
`,
    cam: { target: [ST.fa0 - 0.4, 0.8, 0], az: 0, el: 6, dist: 46 }, lit: 'fa', look: {}, scene: 'fa0',
    fig: "Penambah penuh, setiap baris",
  },
  {
    kicker: '2.1', title: "Transistor sebagai suis", sub: "CMOS: satu suis ke atas, satu suis ke bawah",
    body: `
      <p class="lede">Transistor dalam cip digital digunakan sebagai suis yang dihidupkan dan dimatikan oleh satu wayar. Pemproses moden mempunyai berbilion-bilion transistor.</p>
      <p>Cip menggunakan dua jenis, bersama-sama dipanggil <b>CMOS</b> (semikonduktor logam-oksida pelengkap):</p>
      <ul><li>transistor <b>nMOS</b> mengalirkan arus apabila get-nya 1;</li><li>transistor <b>pMOS</b> mengalirkan arus apabila get-nya 0 (gelembung pada simbolnya).</li></ul>
      <p>Get paling mudah, penyongsang (NOT), terdiri daripada satu setiap jenis. pMOS menyambung output ke bekalan, nMOS ke bumi, dan input memacu kedua-duanya. Apabila A ialah 0, pMOS hidup dan menarik Y ke 1. Apabila A ialah 1, nMOS hidup dan menarik Y ke 0. Tepat satu hidup pada satu masa, jadi output sentiasa dipacu dan hampir tiada arus mengalir antara bekalan dan bumi, itulah sebabnya CMOS menggunakan kuasa yang sangat sedikit ketika tidak aktif.</p>
      <p>Idea yang sama membina setiap get. NAND meletakkan dua pMOS selari di atas output dan dua nMOS bersiri di bawahnya: ${M.NAND_T} transistor. AND ialah NAND diikuti penyongsang, ${M.AND_T} transistor, itulah sebabnya pereka berfikir dalam NAND dan NOR.</p>
`,
    cam: { target: [ST.cmos, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'fets', look: {}, scene: 'cmos',
    fig: "Penyongsang CMOS",
  },
  {
    kicker: '2.2', title: "Get logik", sub: "enam fungsi dan jadual kebenarannya",
    body: `
      <p class="lede">Get menerima bit masuk dan memberi satu bit keluar. <b>Jadual kebenaran</b>nya menyenaraikan output bagi setiap gabungan input: dengan <i>n</i> input, 2${sup('n')} baris.</p>
      ${tbl(['A', 'B', 'AND', 'OR', 'XOR', 'NAND', 'NOR'], M.rows(2).map(([a, b]) => [a, b, ...M.GATES.slice(0, 5).map(g => g[1](a, b))]))}
      <ul>${M.GATES.map(([n, , d]) => `<li><b>${n}</b>: 1 apabila ${d}.</li>`).join('')}</ul>
      <p>Dalam tatatanda Boolean, AND ditulis sebagai hasil darab (<i>AB</i>), OR sebagai hasil tambah (<i>A</i> + <i>B</i>), XOR sebagai <i>A</i> ⊕ <i>B</i>, dan NOT dengan garis atas (${ov("<i>A</i>")}) atau tanda perdana.</p>
      <p>NAND sahaja boleh membina setiap get lain: NOT A ialah A NAND A, AND ialah NAND kemudian NOT, dan OR ialah NAND bagi input tersongsang (halaman seterusnya). NOR pun boleh. Get yang mempunyai sifat ini dipanggil <b>universal</b>.</p>
`,
    cam: { target: [ST.gates, 1.4, 0], az: 0, el: 6, dist: 48 }, lit: 'six', look: {}, scene: 'gates',
    fig: "Enam get, empat baris",
  },
  {
    kicker: '2.3', title: "Algebra Boolean", sub: "peraturan untuk menulis semula litar",
    body: `
      <p class="lede">Algebra Boolean membolehkan anda menulis semula litar menjadi yang lebih kecil atau lebih laju yang mengira fungsi yang sama.</p>
      <p>Kebanyakan peraturan kelihatan seperti algebra biasa: <i>A</i>·1 = <i>A</i>, <i>A</i> + 0 = <i>A</i>, dan <i>A</i>(<i>B</i> + <i>C</i>) = <i>AB</i> + <i>AC</i>. Sebahagian tidak: <i>A</i> + <i>A</i> = <i>A</i>, <i>A</i> + 1 = 1, <i>A</i> + ${ov("<i>A</i>")} = 1, <i>A</i>${ov("<i>A</i>")} = 0, dan <i>A</i> + <i>AB</i> = <i>A</i>.</p>
      <p>Pasangan yang paling berguna ialah <b>hukum De Morgan</b>:</p>
      <p>${ov("<i>AB</i>")} = ${ov("<i>A</i>")} + ${ov("<i>B</i>")} &nbsp;&nbsp;dan&nbsp;&nbsp; ${ov("<i>A</i> + <i>B</i>")} = ${ov("<i>A</i>")}·${ov("<i>B</i>")}</p>
      <p>Dengan kata lain: NAND ialah OR dengan input tersongsang, dan NOR ialah AND dengan input tersongsang. Rajah menyemak hukum pertama dengan satu-satunya cara yang boleh dilakukan oleh jadual kebenaran, baris demi baris:</p>
      ${tbl(['A', 'B', 'NAND', "NOT A atau NOT B"], M.DM_ROWS.map(r => [r.a, r.b, r.nand, r.orInv]))}
      <p>“Tolak gelembung” ialah cara pereka menggunakannya: penyongsang boleh menyelinap melalui sebuah get jika get itu bertukar daripada AND kepada OR (atau sebaliknya) dan setiap wayar lain yang melaluinya disongsangkan.</p>
`,
    cam: { target: [ST.demorgan + 0.4, 0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'orinv', look: {}, scene: 'demorgan',
    fig: "Dua litar, satu fungsi",
  },
  {
    kicker: '2.4', title: "Daripada jadual kebenaran kepada litar", sub: "hasil tambah hasil darab",
    body: `
      <p class="lede">Mana-mana jadual kebenaran boleh ditukar menjadi litar secara mekanikal: satu AND bagi setiap baris yang outputnya 1, dan satu OR untuk menggabungkannya.</p>
      <p>Fungsi dalam rajah ialah <b>majoriti</b>: Y ialah 1 apabila sekurang-kurangnya dua daripada A, B, C ialah 1. Ia 1 pada ${M.MINTERMS.length} baris:</p>
      ${tbl(['A', 'B', 'C', 'Y'], M.MAJ_ROWS.map(r => [r.a, r.b, r.c, r.y]))}
      <p>Setiap baris itu ialah hasil darab (<b>minterm</b>): ${ov("<i>A</i>")}<i>BC</i>, <i>A</i>${ov("<i>B</i>")}<i>C</i>, <i>AB</i>${ov("<i>C</i>")}, <i>ABC</i>. OR bagi semuanya ialah <b>hasil tambah hasil darab</b>, betul tetapi besar: empat AND 3 input dan satu OR.</p>
      <p>Permudahkan. <i>ABC</i> boleh bergabung dengan setiap yang lain: ${ov("<i>A</i>")}<i>BC</i> + <i>ABC</i> = <i>BC</i>(${ov("<i>A</i>")} + <i>A</i>) = <i>BC</i>, dan begitu juga untuk <i>AC</i> dan <i>AB</i> (peraturan <i>X</i> + <i>X</i> = <i>X</i> membolehkan <i>ABC</i> digunakan tiga kali). Hasilnya ialah litar dalam rajah:</p>
      <p><b>Y = <i>AB</i> + <i>AC</i> + <i>BC</i></b></p>
      <p><b>Peta Karnaugh</b> melakukan pengumpulan yang sama dengan mata untuk kira-kira empat input; alat reka bentuk melakukannya dengan algoritma untuk beribu-ribu. Bawa keluar penambah penuh ialah fungsi majoriti yang sama.</p>
`,
    cam: { target: [ST.sop - 0.4, 0.6, 0], az: 0, el: 6, dist: 57 }, lit: 'sopc', look: {}, scene: 'sop',
    fig: "Majoriti tiga",
  },
  {
    kicker: '2.5', title: "Pemultipleks dan penyahkod", sub: "memilih dan menentukan",
    body: `
      <p class="lede">Pemproses penuh dengan pilihan: register mana untuk dibaca, nilai mana untuk ditulis balik, alamat mana seterusnya. Bahagian yang membuat pilihan ialah <b>pemultipleks</b>.</p>
      <p>Pemultipleks 2-ke-1 (<b>mux</b>) mempunyai dua input data, D0 dan D1, dan satu input pilih S. Apabila S ialah 0 outputnya D0; apabila S ialah 1 outputnya D1:</p>
      <p>Y = ${ov("<i>S</i>")}·D0 + <i>S</i>·D1</p>
      <p>Setiap AND melepaskan input datanya hanya apabila pilihan membenarkan, dan OR mengambil yang mana lepas. Mux dengan 2${sup('k')} input memerlukan <i>k</i> bit pilih. Data yang lebih lebar hanya mengulang litar: mux 2-ke-1 32 bit ialah 32 daripadanya berkongsi satu S.</p>
      <p><b>Penyahkod</b> melakukan tugas sebaliknya: <i>n</i> bit input menghidupkan tepat satu daripada 2${sup('n')} output. Penyahkod 2-ke-4 yang diberi ${c('10')} menaikkan output ${M.DEC(1, 0).indexOf(1)}. Penyahkod memilih register dalam fail register atau baris dalam memori.</p>
      ${tbl(['A1', 'A0', 'Y0', 'Y1', 'Y2', 'Y3'], M.rows(2).map(([a1, a0]) => [a1, a0, ...M.DEC(a1, a0)]))}
`,
    cam: { target: [ST.mux + 1.6, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'muxg', look: {}, scene: 'mux',
    fig: "Pemultipleks 2-ke-1",
  },
  {
    kicker: '2.6', title: "Penambah", sub: "penambah separuh dan penambah penuh",
    body: `
      <p class="lede">Menambah dua bit memberi jawapan 2 bit: 1 + 1 = ${c('10')}. Bit rendahnya A XOR B, bit tingginya A AND B.</p>
      ${tbl(['A', 'B', "C (bawa)", "S (hasil tambah)"], M.HA_ROWS.map(r => [r.a, r.b, r.c, r.s]))}
      <p>Itulah <b>penambah separuh</b>: satu XOR dan satu AND. Ia “separuh” kerana tiada bawa masuk, jadi ia hanya boleh menambah lajur paling kanan.</p>
      <p>Setiap lajur lain mempunyai tiga bit untuk ditambah. <b>Penambah penuh</b> pada halaman pertama bab ini ialah dua penambah separuh dan satu OR:</p>
      <p>S = <i>A</i> ⊕ <i>B</i> ⊕ C<sub>in</sub> &nbsp;&nbsp; C<sub>out</sub> = <i>AB</i> + C<sub>in</sub>(<i>A</i> ⊕ <i>B</i>)</p>
      <p>Baca bawa dengan kata-kata: lajur membawa keluar jika ia <b>menjana</b> bawa sendiri (<i>AB</i>: kedua-dua bit 1), atau jika ia <b>merambatkan</b> bawa yang masuk (tepat satu bit ialah 1, dan C<sub>in</sub> ialah 1). Dua idea itu, menjana dan merambat, menjadi asas penambah yang lebih laju.</p>
`,
    cam: { target: [ST.half - 0.4, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'ha', look: {}, scene: 'half',
    fig: "Penambah separuh",
  },
  {
    kicker: '2.7', title: "Penambah bawa-riak", sub: "satu penambah penuh bagi setiap bit, dan satu penantian",
    body: `
      <p class="lede">Untuk menambah nombor <i>n</i> bit, letakkan <i>n</i> penambah penuh bersebelahan dan sambungkan setiap bawa keluar ke bawa masuk seterusnya.</p>
      <p>Rajah menambah ${M.RA} + ${M.RB} (${c(M.RA.toString(2).padStart(4, '0'))} + ${c(M.RB.toString(2).padStart(4, '0'))}) dengan ${M.RW} penambah penuh. Bit 0 di sebelah kanan dengan bawa masuk 0. Jawapannya, ${M.RSUM}, memerlukan bit kelima: bawa keluar peringkat terakhir.</p>
      <p>Masalahnya ialah masa. Bit 3 tidak boleh mengetahui hasil tambahnya sehingga bawa masuknya mantap, dan itu menunggu bit 2, yang menunggu bit 1. Bawa <b>mengalir</b> melalui setiap peringkat. Jika satu peringkat mengambil ${M.T_FA} ps dari bawa masuk ke bawa keluar (andaian), penambah riak ${M.W32} bit boleh mengambil ${M.W32} × ${M.T_FA} = ${M.T32} ps, ${M.T32 / 1000} ns. Pada satu penambahan bagi setiap kitaran jam, itu sahaja akan mengehadkan jam kepada kira-kira ${(1000 / M.T32).toFixed(2)} GHz.</p>
      <p>Penambah yang lebih laju mengira bawa secara selari. Penambah <b>pandang-hadapan bawa</b> menentukan, daripada isyarat jana dan rambat bagi seluruh kumpulan bit sekali gus, sama ada bawa keluar daripada kumpulan itu. Penambah awalan membawa ini kepada kelewatan yang bertambah dengan log₂ <i>n</i> dan bukan <i>n</i>, dengan kos lebih banyak get. Penolakan tidak memerlukan penambah baharu: A − B = A + ${ov('B')} + 1, B tersongsang dengan bawa masuk ditetapkan kepada 1 (pelengkap dua dalam Bab 1).</p>
`,
    cam: { target: [ST.ripple, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'carrychain', look: {}, scene: 'ripple',
    fig: "Penambah bawa-riak 4 bit",
  },
  {
    kicker: '2.8', title: "ALU", sub: "satu blok, beberapa operasi",
    body: `
      <p class="lede"><b>Unit logik aritmetik</b> mengira apa sahaja yang diminta oleh arahan: tambah, tolak, AND, OR, banding. Ia ialah penambah dan beberapa get, dengan pemultipleks memilih hasilnya.</p>
      <p>Beberapa bit kawalan memilih operasi. Dalam reka bentuk buku teks biasa untuk RISC-V (Harris dan Harris), tiga bit melakukannya:</p>
      ${tbl(["kawalan ALU", 'operation', `A = ${M.AA}, B = ${M.AB}`], M.OPS.map(([n, f, code]) => [c(code), n, `${b8(f(M.AA, M.AB))} = ${f(M.AA, M.AB)}`]))}
      <p>Penolakan menggunakan semula penambah: songsangkan B dan tetapkan bawa masuk kepada 1, menghasilkan ${M.AA} + ${b8((~M.AB) & 255)} + 1 = ${M.SUBX} (8 bit). <b>Set kurang daripada</b> (slt) mengeluarkan 1 jika A &lt; B dan 0 jika tidak; ia dikira daripada tanda A − B (dengan pembetulan untuk limpahan).</p>
      <p>ALU juga melaporkan <b>bendera sifar</b>, 1 apabila setiap bit hasil ialah 0. Cabang seperti “jika A sama dengan B” menolak dan menyemak sifar; Bab 5 menyambungkannya ke pembilang atur cara.</p>
`,
    cam: { target: [ST.alu, 0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'alu', look: {}, scene: 'alu',
    fig: "ALU, lima operasi",
  },
  {
    kicker: '2.9', title: "Kelewatan perambatan", sub: "laluan kritikal menentukan kelajuan",
    body: `
      <p class="lede">Get tidak menjawab serta-merta. <b>Kelewatan perambatan</b>nya ialah masa daripada perubahan input hingga output mantap, berpuluh pikosaat dalam cip moden.</p>
      <p>Kelewatan sesebuah litar ialah kelewatan laluan paling perlahannya daripada mana-mana input ke mana-mana output, iaitu <b>laluan kritikal</b>. Dengan kelewatan get andaian ini:</p>
      ${tbl(['gate', 'delay'], [['XOR', `${M.D.xor} ps`], ['AND', `${M.D.and} ps`], ['OR', `${M.D.or} ps`]])}
      <p>laluan melalui penambah penuh ialah:</p>
      ${tbl(['path', 'delay'], M.PATHS.map(p => [p[0], `${M.pathDelay(p)} ps`]))}
      <p>Laluan kritikal ialah <b>${M.CRIT[0]}</b>, ${M.pathDelay(M.CRIT)} ps. Hasil tambah siap lebih awal, tetapi tiada output yang boleh dipercayai sehingga ${M.pathDelay(M.CRIT)} ps selepas input berubah.</p>
      <p>Di sinilah kelajuan jam bermula. Bab 3 meletakkan register sebelum dan selepas blok logik; jam tidak boleh berdetik lebih laju daripada masa laluan paling perlahan di antaranya mantap. Pereka memendekkan laluan kritikal dengan struktur yang lebih laju (penambah pandang-hadapan), lebih sedikit get bersiri, atau dengan memecahkan kerja kepada peringkat, iaitu perpaipan (Bab 6).</p>
`,
    cam: { target: [ST.delay - 0.4, 0.6, 0], az: 0, el: 6, dist: 46 }, lit: 'fadelay', look: {}, scene: 'delay',
    fig: "Laluan kritikal",
  },
];

const at = (s, k) => M.T(s, k);
const faRow = s => M.FA_ROWS[M.rowAt(at(s, 'fa0'), M.RUN.fa0, 3)];
export const PLATES = {
  fa: { text: "Penambah penuh: S = A ⊕ B ⊕ Cin, Cout = AB + Cin(A ⊕ B).", facts: s => { const r = faRow(s); return [['inputs', `${r.a} ${r.b} ${r.c}`], ["Cout S", `${r.cout} ${r.s}`]]; } },
  rails: { text: "Voltan bekalan ialah logik 1, bumi ialah logik 0.", facts: () => [['1', 'VDD'], ['0', 'ground']] },
  fets: { text: "pMOS mengalirkan arus apabila get-nya 0; nMOS apabila 1. Tepat satu hidup.", facts: s => { const a = M.cmosAt(at(s, 'cmos')).a; return [['pMOS', a ? 'off' : 'on'], ['nMOS', a ? 'on' : 'off']]; } },
  outnode: { text: "Output disambung ke bekalan atau ke bumi, tidak pernah kedua-duanya.", facts: s => [['Y', 1 - M.cmosAt(at(s, 'cmos')).a]] },
  input: { text: "Input memacu kedua-dua get serentak.", facts: s => [['A', M.cmosAt(at(s, 'cmos')).a]] },
  six: { text: "Enam get asas, semuanya diberi input yang sama.", facts: s => { const [a, b] = M.rows(2)[M.rowAt(at(s, 'gates'), M.RUN.gates, 2)]; return M.GATES.map(([n, f]) => [n, n === 'NOT' ? f(a) : f(a, b)]); } },
  nand1: { text: "NAND: 0 hanya apabila kedua-dua input ialah 1.", facts: () => M.DM_ROWS.map(r => [`${r.a} ${r.b}`, r.nand]) },
  orinv: { text: "Songsangkan setiap input, kemudian OR: jadual yang sama dengan NAND (De Morgan).", facts: () => M.DM_ROWS.map(r => [`${r.a} ${r.b}`, r.orInv]) },
  ttable: { text: "Majoriti: 1 apabila dua atau lebih input ialah 1.", facts: () => [["baris dengan Y = 1", M.MINTERMS.length], ['of', 8]] },
  sopc: { text: "Y = AB + AC + BC: tiga AND, kemudian OR.", facts: s => { const r = M.MAJ_ROWS[M.rowAt(at(s, 'sop'), M.RUN.sop, 3)]; return [["A B C", `${r.a} ${r.b} ${r.c}`], ['Y', r.y]]; } },
  muxg: { text: "Y = S̄·D0 + S·D1.", facts: s => { const r = M.MUX_ROWS[M.rowAt(at(s, 'mux'), M.RUN.mux, 3)]; return [['S', r.s], ["D0, D1", `${r.d0}, ${r.d1}`], ['Y', r.y]]; } },
  muxsym: { text: "Simbol pemultipleks: input di sisi lebar, pilih pada tepi condong.", facts: () => [['inputs', "2ᵏ data, k pilih"]] },
  ha: { text: "Penambah separuh: S = A ⊕ B, C = AB.", facts: s => { const r = M.HA_ROWS[M.rowAt(at(s, 'half'), M.RUN.half, 2)]; return [["A + B", `${r.a} + ${r.b}`], ["C S", `${r.c} ${r.s}`]]; } },
  chain: { text: `${M.RW} penambah penuh, bit 0 di sebelah kanan.`, facts: () => [['A', M.RA.toString(2).padStart(4, '0')], ['B', M.RB.toString(2).padStart(4, '0')]] },
  carrychain: { text: `Bawa melalui setiap peringkat: ${M.T_FA} ps setiap satu (andaian).`, facts: s => [["peringkat mantap", Math.min(M.rippleAt(at(s, 'ripple')).k, M.RW)], ["kes paling teruk 32 bit", `${M.T32} ps`]] },
  sums: { text: "Setiap bit hasil tambah muktamad hanya selepas bawa masuknya tiba.", facts: () => [['sum', `${M.RIP.c[M.RW]}${[...M.RIP.s].reverse().join('')} = ${M.RSUM}`]] },
  alu: { text: "ALU: penambah, get logik dan pemultipleks yang memilih hasil.", facts: s => { const o = M.OPS[M.aluAt(at(s, 'alu')).k]; return [['operation', o[0]], ['result', o[1](M.AA, M.AB)]]; } },
  operands: { text: "Dua operan 8 bit.", facts: () => [['A', b8(M.AA)], ['B', b8(M.AB)]] },
  aluout: { text: "Hasil, dan bendera sifar (1 apabila hasil ialah 0).", facts: s => { const r = M.OPS[M.aluAt(at(s, 'alu')).k][1](M.AA, M.AB); return [['result', r], ['zero', +(r === 0)]]; } },
  aluctl: { text: "Bit kawalan daripada arahan memilih operasi.", facts: () => M.OPS.map(([n, , code]) => [code, n]) },
  fadelay: { text: "Setiap laluan dari input ke output; yang paling perlahan ialah laluan kritikal.", facts: s => { const p = M.PATHS[M.delayAt(at(s, 'delay')).k]; return [['path', p[0]], ['delay', `${M.pathDelay(p)} ps`], ['critical', `${M.pathDelay(M.CRIT)} ps`]]; } },
};

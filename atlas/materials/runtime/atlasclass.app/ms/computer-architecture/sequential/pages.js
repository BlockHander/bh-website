// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, waveform and state comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const T = M.TM;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Logik jujukan", sub: "litar yang mengingat",
    body: `
      <p class="lede">Litar dalam Bab 2 lupa: ubah input dan output lama hilang. Komputer mesti mengingat, daripada alamat arahan seterusnya hingga setiap pemboleh ubah. Memori datang daripada satu helah: <b>suap balik</b>.</p>
      <p>Sambungkan dua penyongsang dalam satu gelang. Jika Q ialah 1, penyongsang bawah menjadikan Q̄ 0, dan yang atas mengubah 0 itu kembali menjadi 1. Gelang itu menahan dirinya: ia <b>dwistabil</b>, dengan dua keadaan stabil, dan kekal dalam salah satu selagi ada kuasa.</p>
      <p>Untuk menyimpan bit baharu, sesuatu mesti memaksa gelang itu ke keadaan lainnya, tolakan merah dalam rajah. Kemudian ia memegang nilai baharu itu sama kukuhnya.</p>
      <p>Litar dengan memori ialah <b>berjujukan</b>: outputnya bergantung pada apa yang berlaku sebelum ini, bukan hanya pada input sekarang. Bab ini membina selak dan flip-flop daripada gelang itu, kemudian register, pembilang dan mesin keadaan, dan berakhir dengan kelajuan jam yang dibenarkannya dan tatasusunan sel yang membentuk memori.</p>`,
    cam: { target: [ST.loop, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'ring', look: {}, scene: 'loop',
    fig: "Dua penyongsang memegang satu bit",
  },
  {
    kicker: '3.1', title: "Selak SR", sub: "set, set semula dan tahan",
    body: `
      <p class="lede">Gantikan penyongsang dengan get NOR dan gelang mendapat dua input yang boleh menolaknya: S (set) dan R (set semula).</p>
      <p>NOR mengeluarkan 1 hanya apabila kedua-dua inputnya 0. Jadi 1 pada R memaksa Q menjadi 0, dan 1 pada S memaksa Q̄ menjadi 0, yang menjadikan Q 1. Dengan kedua-duanya 0, setiap NOR hanya menyongsangkan output yang lain dan selak <b>menahan</b>.</p>
      ${tbl(['S', 'R', 'Q', 'meaning'], [['0', '0', "Q (tidak berubah)", 'hold'], ['1', '0', '1', 'set'], ['0', '1', '0', 'reset'], ['1', '1', "0 (dan Q̄ 0)", "tidak dibenarkan"]])}
      <p>Rajah menjalankan tahan, set, tahan, set semula, tahan. Perhatikan langkah ketiga: S sudah kembali ke 0, namun Q masih 1. Itulah memori.</p>
      <p>S = R = 1 dielakkan: ia menjadikan kedua-dua output 0, jadi Q dan Q̄ tidak lagi bertentangan, dan apabila kedua-dua input kemudian jatuh ke 0 bersama, selak mungkin menetap ke mana-mana arah. Selak D pada halaman seterusnya dibina supaya keadaan itu tidak pernah berlaku.</p>`,
    cam: { target: [ST.sr, 0.4, 0], az: 0, el: 6, dist: 36 }, lit: 'srl', look: {}, scene: 'sr',
    fig: "Selak SR",
  },
  {
    kicker: '3.2', title: "Selak D", sub: "telus semasa jam tinggi",
    body: `
      <p class="lede">Selak SR bertanya “set atau set semula?”. Kebanyakan litar mahu bertanya sesuatu yang lebih mudah: “simpan bit ini sekarang.” <b>Selak D</b> melakukannya.</p>
      <p>Ia mempunyai input data D dan input jam CLK. Dua get di hadapan selak SR menjadikan S = D dan R = NOT D, tetapi hanya semasa CLK ialah 1. Jadi:</p>
      <ul><li>semasa CLK ialah 1 selak itu <b>telus</b>: Q mengikut D;</li><li>semasa CLK ialah 0 ia <b>legap</b>: Q memegang nilai yang D ada ketika CLK jatuh.</li></ul>
      <p>Jalur berlorek dalam rajah ialah masa CLK ialah 1. Di dalamnya Q merah menyalin D, termasuk denyutan singkat dalam fasa tinggi kedua; di luarnya Q rata.</p>
      <p>Ketelusan ialah masalahnya. Jika output selak menyuap logik yang menyuap inputnya sendiri, nilai boleh berlumba mengelilingi gelung beberapa kali semasa satu fasa tinggi. Pereka mahu setiap nilai bergerak tepat satu langkah bagi setiap kitaran jam, yang disediakan oleh flip-flop.</p>`,
    cam: { target: [ST.dlatch - 2.6, 0.4, 0], az: 0, el: 4, dist: 56 }, lit: 'latchwave', look: {}, scene: 'dlatch',
    fig: "Bentuk gelombang selak D",
  },
  {
    kicker: '3.3', title: "Flip-flop D", sub: "satu sampel bagi setiap tepi menaik",
    body: `
      <p class="lede">Letakkan dua selak D berturutan dengan jam bertentangan dan anda mendapat <b>flip-flop D</b>: ia menyalin D ke Q hanya pada saat CLK naik daripada 0 ke 1.</p>
      <p>Selak pertama (induk) telus semasa CLK ialah 0; yang kedua (hamba) semasa CLK ialah 1. Kedua-duanya tidak pernah telus pada masa yang sama, jadi data hanya boleh lalu pada saat jam naik dan induk menutup ketika hamba membuka. Pada semua masa lain Q menahan.</p>
      <p>Bandingkan dua surih Q dalam rajah. Flip-flop berubah hanya pada ${M.EDGES.length} tepi menaik (garis merah). Denyutan pada D semasa kitaran kedua, yang selak benarkan lalu, tidak pernah sampai ke Q flip-flop, kerana D ialah 0 pada kedua-dua tepi di sekelilingnya.</p>
      <p>Ini ialah asas reka bentuk <b>segerak</b>, yang digunakan hampir setiap cip digital: semua keadaan berada dalam flip-flop pada satu jam, dan antara tepi logik gabungan mengira keadaan seterusnya. Semuanya maju tepat satu langkah bagi setiap kitaran. Segi tiga kecil pada simbol flip-flop menandakan input jam yang dicetuskan oleh tepi.</p>`,
    cam: { target: [ST.dff - 2.6, 0.2, 0], az: 0, el: 4, dist: 56 }, lit: 'ffwave', look: {}, scene: 'dff',
    fig: "Flip-flop D berbanding selak",
  },
  {
    kicker: '3.4', title: "Register dan fail register", sub: "flip-flop berderet",
    body: `
      <p class="lede"><b>Register</b> ialah <i>n</i> flip-flop yang berkongsi satu jam, menyimpan nilai <i>n</i> bit. Register 32 bit ialah 32 flip-flop.</p>
      <p>Pemproses menyimpan nilai kerjanya dalam <b>fail register</b>: satu set register dengan port untuk membaca dan menulisnya. RISC-V mempunyai 32 register 32 bit (dalam bentuk 32 bitnya), dinamakan ${c('x0')} hingga ${c('x31')}. Rajah menunjukkan ${M.NREG} dengan kandungan rekaan.</p>
      <ul><li><b>Port bacaan</b> ialah gabungan: beri nombor register dan nilainya keluar, melalui satu multipleks. Dua port bacaan membolehkan arahan seperti ${c('add')} membaca kedua-dua operannya serentak. Di sini ia membaca ${c(`x${M.READ[0]}`)} dan ${c(`x${M.READ[1]}`)}.</li>
      <li><b>Port tulis</b> mengubah register hanya pada tepi jam. Penyahkod menukar nombor register kepada pengaktif satu-panas, jadi hanya register itu memuatkan data tulis. Di sini ${M.WRITE.value} masuk ke ${c(`x${M.WRITE.reg}`)}.</li></ul>
      <p>Oleh sebab penulisan berlaku pada tepi dan bacaan pada bila-bila masa, arahan boleh membaca register dan menulis register yang sama dalam satu kitaran, dan ia membaca nilai lama. Dalam RISC-V ${c('x0')} disambung kepada 0: penulisan kepadanya dibuang.</p>`,
    cam: { target: [ST.regfile + 1.0, 0.2, 0], az: 0, el: 6, dist: 52 }, lit: 'wport', look: {}, scene: 'regfile',
    fig: "Fail register",
  },
  {
    kicker: '3.5', title: "Pembilang", sub: "satu register dan satu penambah dalam gelung",
    body: `
      <p class="lede">Litar berjujukan berguna yang paling mudah ialah mengira: register yang outputnya melalui penambah yang menambah 1, dan kembali ke input register.</p>
      <p>Antara tepi jam penambah mengira kiraan + 1. Pada setiap tepi menaik register memuatkannya. Jadi register melangkah 0, 1, 2, … , ${M.CMAX - 1}, kemudian berbalik kepada 0, kerana ${M.CB} bit memegang ${M.CMAX} nilai (limpahan Bab 1, kini berguna).</p>
      <p>Setiap pemproses mempunyai satu daripada ini di tengahnya: <b>pembilang atur cara</b> (PC), yang memegang alamat arahan seterusnya dan biasanya menambah 4 (satu arahan 32 bit) setiap kitaran. Bab 5 menambah multipleks yang membolehkan cabang memuatkan sesuatu yang lain.</p>
      <p>Pemproses juga mengira kitaran untuk menetapkan masa kod. RISC-V mempunyai pembilang kitaran 64 bit; pada ${M.GHZ} GHz pembilang 32 bit akan berbalik selepas ${M.WRAP32.toFixed(2)} saat, tetapi pembilang 64 bit tahan kira-kira ${Math.round(M.WRAP64)} tahun.</p>`,
    cam: { target: [ST.counter, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'creg', look: {}, scene: 'counter',
    fig: "Pembilang 3 bit",
  },
  {
    kicker: '3.6', title: "Mesin keadaan terhingga", sub: "keadaan, input, keadaan seterusnya",
    body: `
      <p class="lede">Mana-mana litar berjujukan ialah <b>mesin keadaan terhingga</b> (FSM): register yang memegang keadaan semasa, logik yang mengira keadaan seterusnya daripada keadaan dan input, dan logik yang mengira output.</p>
      <p>Rajah ini klasik: pengawal lampu isyarat bagi dua jalan bersilang, A dan B, dengan penderia TA dan TB yang melaporkan lalu lintas. Ia mempunyai ${M.STATES.length} keadaan, jadi ${M.NBITS} flip-flop:</p>
      ${tbl(['state', "lampu A", "lampu B", "keadaan seterusnya"], [['S0', 'green', 'red', "S0 selagi TA, jika tidak S1"], ['S1', 'yellow', 'red', 'S2'], ['S2', 'red', 'green', "S2 selagi TB, jika tidak S3"], ['S3', 'red', 'yellow', 'S0']])}
      <p>Pada setiap denyut jam mesin membaca penderia dan bergerak mengikut satu anak panah. Output, iaitu dua lampu, bergantung pada keadaan sahaja: mesin <b>Moore</b>. Dalam mesin <b>Mealy</b> output juga boleh bergantung terus pada input, yang boleh menjimatkan keadaan tetapi membolehkan output berubah antara tepi jam.</p>
      <p>Mereka bentuknya bersifat mekanikal: lukis gambar rajah, nombor keadaan dalam binari, tulis jadual kebenaran keadaan seterusnya dan output, dan bina seperti dalam Bab 2. Unit kawalan pemproses ialah mesin keadaan seperti ini juga, cuma lebih besar.</p>`,
    cam: { target: [ST.fsm + 0.2, 0.4, 0], az: 0, el: 6, dist: 40 }, lit: 'states', look: {}, scene: 'fsm',
    fig: "Pengawal lampu isyarat",
  },
  {
    kicker: '3.7', title: "Masa dan tempoh jam", sub: "sepantas mana jam boleh berdetik",
    body: `
      <p class="lede">Pada tepi jam, register 1 melancarkan nilai baharu. Ia mesti melintasi logik dan tiba di register 2 sedikit sebelum tepi seterusnya. Perlumbaan itu menentukan tempoh jam.</p>
      <p>Tiga kelewatan, dengan nilai andaian:</p>
      <ul><li><b>t<sub>pcq</sub></b>, jam ke Q: berapa lama selepas tepi output register 1 berubah (${T.pcq} ps);</li><li><b>t<sub>pd</sub></b>: laluan kritikal melalui logik (${T.pd} ps);</li><li><b>t<sub>setup</sub></b>: berapa lama sebelum tepi input register 2 mesti stabil (${T.setup} ps).</li></ul>
      <p>Tempoh jam mesti meliputi ketiga-tiganya:</p>
      <p><b>T<sub>c</sub> ≥ t<sub>pcq</sub> + t<sub>pd</sub> + t<sub>setup</sub></b> = ${T.pcq} + ${T.pd} + ${T.setup} = ${M.TC} ps</p>
      <p>jadi jam boleh berjalan sehingga 1 / ${M.TC} ps ≈ ${M.FMAX.toFixed(2)} GHz. Untuk lebih laju, pendekkan logik antara register (Bab 6 membahagikannya kepada peringkat paip).</p>
      <p>Ada peraturan kedua. Input register 2 juga mesti kekal stabil selama <b>masa tahan</b> selepas tepi (${T.hold} ps), jadi laluan terpantas tidak boleh terlalu pantas: t<sub>ccq</sub> + t<sub>cd</sub> ≥ t<sub>hold</sub>, dengan t<sub>ccq</sub> dan t<sub>cd</sub> ialah kelewatan terpendek. Di sini ${T.ccq} + ${T.cd} = ${T.ccq + T.cd} ≥ ${T.hold} ps, jadi ia dipenuhi. Pelanggaran masa tahan tidak dapat dibetulkan dengan memperlahankan jam, itulah sebabnya ia pepijat yang lebih digeruni.</p>`,
    cam: { target: [ST.timing, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'budget', look: {}, scene: 'timing',
    fig: "Belanjawan masa satu kitaran",
  },
  {
    kicker: '3.8', title: "Tatasusunan memori", sub: "SRAM dan DRAM",
    body: `
      <p class="lede">Register pantas tetapi besar. Untuk menyimpan berjuta-juta atau berbilion-bilion bit, cip menggunakan <b>tatasusunan memori</b>: grid sel kecil, satu bit setiap satu.</p>
      <p>Setiap baris grid ialah satu perkataan. Alamat pergi ke <b>penyahkod</b>, yang menaikkan satu <b>talian perkataan</b>; setiap sel dalam baris itu bersambung ke <b>talian bit</b> lajurnya; dan <b>penguat deria</b> di bawah setiap lajur menukar isyarat yang lemah menjadi 0 atau 1 yang bersih. Rajah membaca ${M.ROWS} barisnya satu alamat pada satu masa.</p>
      ${tbl(['', 'SRAM', 'DRAM'], [["sel ialah", `${M.SRAM_T} transistor: dua penyongsang bersilang dan dua transistor capaian`, `${M.DRAM_T} transistor dan satu kapasitor`], ["memegang bitnya", "selagi ada kuasa", `sebagai cas yang bocor: setiap baris ditulis semula (disegarkan) dalam milisaat, ${M.REFRESH_MS} ms dalam piawaian DDR4`], ['speed', 'fast', 'slower'], ["ketumpatan dan kos setiap bit", "ketumpatan rendah, mahal", "ketumpatan tinggi, murah"], ["digunakan untuk", "cache, fail register", "memori utama"]])}
      <p>Sel SRAM ialah gelang penyongsang pada permulaan bab dengan dua suis ditambah. Sel DRAM jauh lebih kecil, itulah sebabnya memori utama ialah DRAM, dan mengapa membacanya perlahan: cas pada kapasitor mesti dideria dan kemudian ditulis semula. Kedua-duanya hilang kandungan apabila kuasa dimatikan; storan yang menyimpan data (kilat, cakera) ialah teknologi lain. Bab 7 menyusun memori ini menjadi hierarki.</p>`,
    cam: { target: [ST.sram - 1.2, 0.4, 0], az: 0, el: 6, dist: 38 }, lit: 'array', look: {}, scene: 'sram',
    fig: "Tatasusunan memori 4 × 4",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  ring: { text: "Dua penyongsang dalam satu gelang: setiap output memegang input yang lain. Dwistabil.", facts: s => { const q = M.loopAt(at(s, 'loop')).q; return [['Q', q], ['Q̄', 1 - q]]; } },
  write0: { text: "Menulis bermaksud mengatasi kuasa gelang seketika.", facts: () => [['after', "gelang memegang nilai baharu"]] },
  srl: { text: "Dua get NOR bersilang: S menetapkan Q kepada 1, R menetapkannya semula kepada 0, kedua-dua 0 menahan.", facts: s => { const r = M.srAt(at(s, 'sr')); return [["S R", `${r.s} ${r.r}`], ["Q Q̄", `${r.q} ${r.qb}`], ['action', M.SR_SEQ[r.k][2]]]; } },
  latchsym: { text: "Selak D: Q mengikut D semasa CLK ialah 1 dan menahan semasa CLK ialah 0.", facts: () => [["telus apabila", "CLK = 1"]] },
  latchwave: { text: "CLK, D dan Q selak sepanjang empat kitaran jam.", facts: s => { const i = M.waveAt(at(s, 'dlatch'), 'dlatch').i; return [['CLK', M.CLK[i]], ['D', M.DIN[i]], ['Q', M.QL[i]]]; } },
  ffsym: { text: `Flip-flop D: ${M.FF_LATCHES} selak, induk dan hamba, pada fasa jam bertentangan.`, facts: () => [["dikemas kini pada", "tepi menaik sahaja"]] },
  ffwave: { text: "Q flip-flop berubah hanya pada tepi menaik; Q selak ditunjukkan di bawah sebagai perbandingan.", facts: s => { const i = M.waveAt(at(s, 'dff'), 'dff').i; return [['CLK', M.CLK[i]], ['D', M.DIN[i]], ["Q (flip-flop)", M.QF[i]], ["Q (selak)", M.QL[i]]]; } },
  regs: { text: `Fail register: ${M.NREG} register setiap satu ${M.RW} bit di sini (kandungan andaian).`, facts: () => M.REGS0.slice(0, 4).map((v, r) => [`x${r}`, v]) },
  wport: { text: "Port tulis: penyahkod mengaktifkan satu register; ia memuat pada tepi jam.", facts: s => [['register', `x${M.WRITE.reg}`], ['value', M.regAt(at(s, 'regfile')).edge ? `${M.WRITE.value} (written)` : `${M.REGS0[M.WRITE.reg]} (sebelum tepi)`]] },
  rports: { text: "Dua port bacaan: gabungan, jadi nilai keluar serta-merta.", facts: () => M.READ.map((r, k) => [`RD${k + 1}`, `x${r} = ${M.REGS0[r]}`]) },
  creg: { text: `Register ${M.CB} bit: flip-flopnya memegang kiraan.`, facts: s => [['count', M.counterAt(at(s, 'counter')).n]] },
  inc: { text: "Penambah mengira kiraan + 1 antara tepi.", facts: s => [['next', M.counterAt(at(s, 'counter')).next]] },
  cclk: { text: "Pada setiap tepi menaik register memuatkan kiraan + 1.", facts: () => [["berbalik selepas", M.CMAX - 1]] },
  states: { text: "Gambar rajah keadaan: empat keadaan, satu anak panah bagi setiap peralihan.", facts: s => { const f = M.fsmAt(at(s, 'fsm')); return [['state', M.STATES[f.s][0]], ["TA TB", `${f.ta} ${f.tb}`]]; } },
  lights: { text: "Output bergantung pada keadaan sahaja (mesin Moore).", facts: s => { const st = M.STATES[M.fsmAt(at(s, 'fsm')).s]; return [["lampu A", st[1]], ["lampu B", st[2]]]; } },
  path: { text: "Register 1 melancarkan pada satu tepi; register 2 menangkap pada tepi seterusnya.", facts: () => [['logic', `${T.pd} ps`]] },
  budget: { text: "Tc ≥ tpcq + tpd + tsetup (nilai andaian).", facts: () => [["Tc", `${M.TC} ps`], ['fmax', `${M.FMAX.toFixed(2)} GHz`], ['hold', `${T.ccq} + ${T.cd} ≥ ${T.hold} ps`]] },
  array: { text: "Grid sel bit; setiap baris ialah satu perkataan.", facts: s => { const k = M.sramAt(at(s, 'sram')).k; return [['address', k], ['word', M.ARR[k].join('')]]; } },
  decoder: { text: "Penyahkod menaikkan tepat satu talian perkataan.", facts: s => [["talian perkataan", M.sramAt(at(s, 'sram')).k]] },
  bitlines: { text: "Talian bit membawa bit baris yang dipilih ke penguat deria.", facts: s => [['read', M.ARR[M.sramAt(at(s, 'sram')).k].join('')]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program is model.js’s own lines and every output its trace, so nothing is typed twice.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const c = s => `<code>${esc(String(s))}</code>`;
const tf = b => b ? 'true' : 'false';
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (x, y, dist = 31, az = -8, el = 6) => ({ target: [x, y, 0], az, el, dist });

const R = M.REL, L = M.LADDER, W = M.WHILE, D = M.DIG_END, G = M.GRID;
const relTable = tbl(['', ...R.bs.map(b => `b = ${b}`)], M.REL_OPS.map(([op, f]) => [c(`a ${op} b`), ...R.bs.map(b => tf(f(R.a, b)))]));
const truthTable = tbl(['a', 'b', ...M.LOGIC.slice(2).map(([n]) => c(n))], M.ROWS.map(([a, b]) => [tf(a), tf(b), ...M.LOGIC.slice(2).map(([, f]) => tf(f(a, b)))]));
const demTable = tbl(['a', 'b', ...M.DEM.flatMap(d => [c(d.l), c(d.r)])], M.ROWS.map(([a, b]) => [tf(a), tf(b), ...M.DEM.flatMap(d => [tf(d.fl(a, b)), tf(d.fr(a, b))])]));
const whileTable = tbl(['k', 'sum', c(`k <= ${W.last}`)], M.WHILE_T.at(-1).rows.map(r => [r.k, r.sum, tf(r.c)]));
const forCount = st => M.FOR_COUNT(st);
const digRows = M.DIG_T.filter(t => t.ln === 16).map(t => t.it);
const nBefore = it => Math.trunc(M.DIG.n0 / 10 ** it);
const digTable = tbl(['n', c("n % 10"), c("n / 10")], digRows.map(it => [nBefore(it), nBefore(it) % 10, Math.trunc(nBefore(it) / 10)]));
const nRT = M.RT.show;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Pemilihan dan lelaran", sub: "if, while dan for",
    body: `
      <p class="lede">Aturcara menjalankan pernyataannya satu demi satu, mengikut tertib. Dua perkara mengubah tertib itu: <b>pemilihan</b> menentukan pernyataan yang dijalankan, dan <b>lelaran</b> menjalankan pernyataan sekali lagi.</p>
      <p>Aturcara dalam rajah bermula dengan ${c(`n = ${M.FLOW.n0}`)}. Selagi ${c('n')} bukan 1, ia membahagi dua ${c('n')} jika genap, atau mendarabkannya tiga dan menambah 1 jika ganjil, dan mengira satu langkah. Berlian di atas ialah soalan gelung; berlian di bawahnya ialah soalan if. Token merah ialah titik pelaksanaan, dan kod di sebelahnya menyalakan baris yang sedang berjalan.</p>
      ${pre(M.FLOW_CODE)}
      <p>${c('n')} bergerak ${M.FLOW_SEQ.join(', ')}. Syarat gelung disemak ${M.FLOW_TESTS} kali: benar ${M.FLOW_STEPS} kali, kemudian salah sekali, dan aturcara mencetak ${c(M.FLOW_STEPS)}.</p>
      <p>Bab ini ialah Unit 2 AP Computer Science A, 25–35% daripada skor aneka pilihan: ungkapan Boolean dan pernyataan if (2.1–2.6), gelung while dan for (2.7–2.8), algoritma piawai yang dibina daripadanya (2.9–2.10), gelung di dalam gelung (2.11), dan mengira kekerapan sesuatu pernyataan dijalankan (2.12).</p>`,
    cam: cam(ST.flow - 0.9, 0.1, 32), lit: 'token', look: {}, scene: 'flow',
    fig: "Carta alir dan kodnya",
  },
  {
    kicker: '2.1', title: "Algoritma dengan pemilihan dan pengulangan", sub: "tiga blok binaan",
    body: `
      <p class="lede">Setiap algoritma dibina daripada tiga perkara: <b>penjujukan</b> (langkah mengikut tertib), <b>pemilihan</b> (keputusan) dan <b>pengulangan</b> (gelung).</p>
      <p><b>Pemilihan</b> berlaku apabila cara algoritma diteruskan bergantung pada keputusan benar atau palsu. <b>Pengulangan</b> ialah proses yang berulang sehingga hasil yang dikehendaki dicapai. Kedua-duanya terdapat dalam arahan harian: “jika hujan, bawa payung” ialah pemilihan; “kacau sehingga gula larut” ialah pengulangan.</p>
      <p>Algoritma boleh ditulis dengan kata-kata atau dilukis sebagai carta alir: kotak bagi setiap langkah, berlian bagi setiap keputusan benar-atau-palsu, dan anak panah yang kembali ke atas bagi pengulangan. Rajah kini menulis algoritma yang sama dengan kata-kata: “adakah n genap?”, “bahagi dua”, “kira satu langkah”. Kod itu menyatakan perkara yang sama dalam Java.</p>
      <p><b>Tertib</b> langkah mengubah hasilnya. Kedua-dua segmen ini mengandungi pernyataan yang sama:</p>
      ${pre(M.ORDER_A)}${pre(M.ORDER_B)}
      <p>Yang pertama meninggalkan ${c('x')} pada ${M.ORDER.a}; yang kedua, pada ${M.ORDER.b}. Dalam rajah, mengira satu langkah selepas gelung dan bukan di dalamnya akan mencetak 1, tidak kira berapa lama gelung berjalan.</p>`,
    cam: cam(ST.flow - 0.9, 0.1, 32, -4), lit: 'chart', look: { words: 1 }, scene: 'flow',
    fig: "Algoritma yang sama, dengan kata-kata",
  },
  {
    kicker: '2.2', title: "Ungkapan Boolean", sub: "operator hubungan",
    body: `
      <p class="lede"><b>Ungkapan Boolean</b> dinilai kepada satu daripada dua nilai, ${c('true')} atau ${c('false')}. Yang paling mudah membandingkan dua nilai dengan <b>operator hubungan</b>.</p>
      <p>${c('==')} dan ${c('!=')} menguji sama ada dua nilai sama atau berbeza. ${c('<')}, ${c('>')}, ${c('<=')} dan ${c('>=')} membandingkan nombor. Dengan jenis primitif seperti ${c('int')}, ${c('double')} dan ${c('boolean')}, ${c('==')} membandingkan nilai sebenar. Dengan jenis rujukan, ia membandingkan rujukan: sama ada dua pemboleh ubah merujuk objek yang sama (2.6).</p>
      <p>Dalam rajah, ${c(`a`)} menyimpan ${R.a} dan ${c('b')} mengambil nilai ${R.bs.join(', ')}. Setiap perbandingan menghasilkan satu blok, merah bagi benar:</p>
      ${relTable}
      <p>${c('=')} menugaskan; ${c('==')} membandingkan. Hasil Boolean boleh disimpan seperti nilai lain: ${c("boolean same = a == b;")}</p>`,
    cam: cam(ST.rel - 0.2, 0, 30), lit: 'relres', look: {}, scene: 'rel',
    fig: "Enam perbandingan a dan b",
  },
  {
    kicker: '2.3', title: "Pernyataan if", sub: "pemilihan sehala dan dua hala",
    body: `
      <p class="lede"><b>Pernyataan pemilihan</b> mengubah pelaksanaan berjujukan pernyataan. <b>Pernyataan if</b> menjalankan segmen kod yang berbeza bergantung pada nilai ungkapan Boolean.</p>
      <p><b>Pemilihan sehala</b> (if) mempunyai satu segmen, dijalankan hanya apabila syarat benar:</p>
      ${pre(M.ONEWAY_CODE)}
      <p>Dengan ${c(`temp`)} pada ${M.IFE.temps[0]} ia mencetak ${M.oneway(M.IFE.temps[0]).map(c).join(' then ')}; pada ${M.IFE.temps[1]}, hanya ${M.oneway(M.IFE.temps[1]).map(c).join(' ')}. Baris terakhir berada selepas if, jadi ia sentiasa dijalankan.</p>
      <p><b>Pemilihan dua hala</b> (if-else) mempunyai dua segmen: badan if apabila syarat benar, badan else apabila syarat salah. Tepat satu daripadanya dijalankan.</p>
      ${pre(M.IFE_CODE)}
      <p>Rajah menghantar dua suhu menuruninya. Pada ${M.IFE.temps[0]} token mengambil lorong benar dan mencetak ${M.IFE_T[0][1].out.map(c).join(' ')}; pada ${M.IFE.temps[1]} lorong salah, ${M.IFE_T[1][1].out.map(c).join(' ')}. Kemudian kedua-duanya mencetak ${c('done')}.</p>`,
    cam: cam(ST.ife - 0.2, 0.3, 31), lit: 'ifefork', look: {}, scene: 'ife',
    fig: "if-else: satu lorong atau yang lain",
  },
  {
    kicker: '2.4', title: "Pemilihan berbilang hala", sub: "if, else if, else",
    body: `
      <p class="lede"><b>Pemilihan berbilang hala</b> (if-else-if) menguji satu siri syarat mengikut tertib. Yang pertama benar menjalankan segmennya, dan <b>tidak lebih daripada satu</b> segmen dijalankan.</p>
      ${pre(M.LADDER_CODE)}
      <p>Rajah menjatuhkan tiga skor menuruni rantai itu. ${L.scores[0]} gagal ${c(`score >= ${L.cuts[0]}`)}, lulus ${c(`score >= ${L.cuts[1]}`)}, dan tersangkut: gred ${c(`"${M.grade(L.scores[0])}"`)}. Syarat di bawahnya tidak pernah disemak. ${L.scores[1]} tersangkut pada get pertama, ${c(`"${M.grade(L.scores[1])}"`)}. ${L.scores[2]} gagal ketiga-tiganya, jadi <b>else</b> di hujung dijalankan: ${c(`"${M.grade(L.scores[2])}"`)}. Tanpa else di hujung, nilai yang gagal setiap syarat tidak menjalankan sebarang segmen.</p>
      <p>Oleh sebab syarat benar yang pertama menang, <b>tertib penting</b>. Uji ${c(`score >= ${L.cuts[2]}`)} dahulu dan ${L.scores[1]} mendapat ${c(`"${M.gradeWrongOrder(L.scores[1])}"`)}: setiap skor ${L.cuts[2]} atau lebih berhenti pada get pertama. Letakkan ujian yang paling ketat dahulu.</p>`,
    cam: cam(ST.ladder - 0.6, -0.1, 32), lit: 'gates', look: {}, scene: 'ladder',
    fig: "Tangga syarat",
  },
  {
    kicker: '2.4', title: "Pernyataan if bersarang", sub: "if di dalam if",
    body: `
      <p class="lede"><b>Pernyataan if bersarang</b> ialah pernyataan if, if-else atau if-else-if di dalam pernyataan if, if-else atau if-else-if yang lain.</p>
      ${pre(M.NEST_CODE)}
      <p>Syarat dalam dinilai <b>hanya jika syarat luar benar</b>. Rajah menjalankan tiga orang. Umur ${M.NEST.cases[0][0]} dengan permit lulus kedua-duanya dan mencetak ${c(M.NEST_T[0].at(-2).out[0])}. Umur ${M.NEST.cases[1][0]} tanpa permit lulus ujian luar dan gagal ujian dalam: ${c(M.NEST_T[1].at(-2).out[0])}. Umur ${M.NEST.cases[2][0]} gagal ujian luar, jadi token berpusing mengelilingi seluruh kotak: ${c('hasPermit')} tidak pernah dilihat, dan hanya ${c('done')} dicetak.</p>
      <p>Pendakap menentukan if yang mana dimiliki oleh else. Di sini else berada di dalam pendakap luar, jadi ia berpasangan dengan ${c("if (hasPermit)")}: sesiapa di bawah ${M.NEST.age} langsung tidak mendapat mesej tentang permit.</p>`,
    cam: cam(ST.nest - 0.3, 0.1, 32), lit: 'inner', look: {}, scene: 'nest',
    fig: "if di dalam if",
  },
  {
    kicker: '2.5', title: "Ungkapan Boolean majmuk", sub: "!, && dan ||",
    body: `
      <p class="lede"><b>Operator logik</b> ${c('!')} (bukan), ${c('&&')} (dan) dan ${c('||')} (atau) menggabungkan ungkapan Boolean menjadi satu ungkapan yang sendirinya benar atau salah.</p>
      <p>${c('!a')} benar apabila ${c('a')} salah, dan salah jika sebaliknya. ${c("a && b")} benar hanya apabila kedua-duanya benar. ${c("a || b")} benar apabila ${c('a')} benar, ${c('b')} benar, atau kedua-duanya. Rajah menyelesaikan setiap gabungan, satu baris pada satu masa:</p>
      ${truthTable}
      <p>Tertib keutamaan ialah ${c('!')} dahulu, kemudian ${c('&&')}, kemudian ${c('||')}. Jadi dengan ${c(`a = ${M.PREC.a}`)}, ${c(`b = ${M.PREC.b}`)}, ${c(`c = ${M.PREC.c}`)}, ungkapan ${c("!a || b && c")} bermaksud ${c("(!a) || (b && c)")}: ${c(M.PREC.val)}. Mengelompokkannya sebagai ${c("(!a || b) && c")} pula memberikan ${c(M.PREC.wrong)}. Tanda kurung menjelaskan tertibnya.</p>
      <p>Operator hubungan didahulukan berbanding operator logik, jadi ${c("x > 0 && x < 10")} membandingkan dahulu dan menggabungkan kemudian: ia benar bagi setiap ${c('x')} yang betul-betul antara 0 dan 10.</p>`,
    cam: cam(ST.logic, -0.3, 31), lit: 'ops', look: {}, scene: 'logic',
    fig: "Jadual kebenaran",
  },
  {
    kicker: '2.5', title: "Penilaian litar pintas", sub: "bahagian kanan mungkin tidak pernah dijalankan",
    body: `
      <p class="lede">Apabila operan kiri ${c('&&')} atau ${c('||')} sudah menentukan hasilnya, Java tidak menilai operan kanan. Ini ialah <b>penilaian litar pintas</b>.</p>
      <p>${c("false && anything")} ialah salah, dan ${c("true || anything")} ialah benar, apa pun kata bahagian kanan. Jadi bahagian kanan dilangkau. Rajah menilai dua ungkapan, mula-mula dengan ${c(`x = ${M.SHORT.xs[0]}`)}, kemudian dengan ${c(`x = ${M.SHORT.xs[1]}`)}:</p>
      ${pre(M.SHORT_EXPR)}
      <p>Dengan ${c(`x = ${M.SHORT.xs[0]}`)} kedua-dua belah bagi kedua-duanya dijalankan. ${c(`${M.SHORT.k} / ${M.SHORT.xs[0]}`)} ialah ${Math.trunc(M.SHORT.k / M.SHORT.xs[0])} (pembahagian integer), tidak lebih daripada ${M.SHORT.cut}, jadi yang pertama ialah ${c(M.SHORT_T[0][0].val)} dan begitu juga yang kedua.</p>
      <p>Dengan ${c(`x = ${M.SHORT.xs[1]}`)}, ${c("x != 0")} ialah salah, jadi yang pertama ialah ${c(M.SHORT_T[1][0].val)} serta-merta; dan ${c("x == 0")} ialah benar, jadi yang kedua ialah ${c(M.SHORT_T[1][1].val)} serta-merta. Dalam kedua-duanya ${c(`${M.SHORT.k} / x`)} tidak dijalankan, dan ini memang baik: membahagi ${c('int')} dengan sifar melontarkan ${c('ArithmeticException')}.</p>
      <p>Itu menjadikan operan kiri sebagai pengawal. Jika ditulis terbalik, ${c(`${M.SHORT.k} / x > ${M.SHORT.cut} && x != 0`)} membahagi dahulu dan ranap apabila ${c('x')} ialah 0.</p>`,
    cam: cam(ST.short + 0.2, 0.1, 31), lit: 'shortR', look: {}, scene: 'short',
    fig: "Bahagian kanan, dilangkau",
  },
  {
    kicker: '2.6', title: "Ungkapan Boolean setara", sub: "jadual kebenaran dan hukum De Morgan",
    body: `
      <p class="lede">Dua ungkapan Boolean adalah <b>setara</b> jika kedua-duanya bernilai sama dalam semua kes. Jadual kebenaran, dengan satu baris bagi setiap gabungan input, boleh membuktikannya.</p>
      <p><b>Hukum De Morgan</b> memberikan dua kesetaraan:</p>
      ${pre(M.DEM.map(d => `${d.l}  setara dengan  ${d.r}`))}
      <p>Untuk menolak ${c('!')} ke dalam tanda kurung, nafikan setiap bahagian dan tukar ${c('&&')} dengan ${c('||')}, atau ${c('||')} dengan ${c('&&')}. Dalam rajah, setiap lajur ungkapan kedua menggelongsor ke atas yang pertama: warnanya sepadan pada setiap baris.</p>
      ${demTable}
      <p>Lupa menukar operator merosakkannya: ${c("!(a && b)")} dan ${c("!a && !b")} berbeza pada ${M.DEM_WRONG} daripada 4 baris. Perbandingan yang dinafikan membalikkan operatornya: ${c("!(x > 5)")} ialah ${c("x <= 5")}. Jadi ${c("!(x >= 1 && x <= 10)")} setara dengan ${c("x < 1 || x > 10")}.</p>`,
    cam: cam(ST.dem - 0.6, -0.2, 31), lit: 'dem1', look: {}, scene: 'dem',
    fig: "Hukum De Morgan, bertindan",
  },
  {
    kicker: '2.6', title: "Membandingkan objek", sub: "== berbanding equals",
    body: `
      <p class="lede">Dua pemboleh ubah yang berbeza boleh menyimpan rujukan kepada objek yang sama. ${c('==')} dan ${c('!=')} pada rujukan bertanya sama ada keduanya merujuk <b>objek yang sama</b>, bukan sama ada dua objek mempunyai kandungan yang sama.</p>
      ${pre(M.REFS_CODE)}
      <p>${c("s2 = s1")} menyalin rujukan, jadi ${c('s1')} dan ${c('s2')} menuding ke satu objek: ${c("s1 == s2")} ialah ${c(tf(M.REFS_CMP[0].v))}. ${c('s3')} merujuk objek kedua dengan huruf yang sama: ${c("s1 == s3")} ialah ${c(tf(M.REFS_CMP[1].v))}.</p>
      <p>Kelas sering mentakrifkan kaedah ${c('equals')} yang menyatakan bila dua objek dianggap sama, biasanya dengan membandingkan atributnya. ${c("Tali")} membandingkan aksara, jadi ${c('s1.equals(s3)')} ialah ${c(tf(M.REFS_CMP[2].v))}. Bandingkan rentetan dengan ${c('equals')}, jangan sekali-kali ${c('==')}.</p>
      <p>Rujukan boleh dibandingkan dengan ${c('null')} menggunakan ${c('==')} atau ${c('!=')}, untuk mengetahui sama ada ia merujuk sebarang objek: ${c("s4 == null")} ialah ${c(tf(M.REFS_CMP[3].v))}. (Mengatasi kaedah ${c('equals')} berada di luar skop kursus.)</p>`,
    cam: cam(ST.refs - 0.4, 0.2, 31), lit: 'cmp', look: {}, scene: 'refs',
    fig: "Dua rujukan kepada satu objek",
  },
  {
    kicker: '2.7', title: "Gelung while", sub: "semak, jalankan, semak lagi",
    body: `
      <p class="lede"><b>Lelaran</b> ialah satu bentuk pengulangan: pernyataan lelaran mengulang segmen kod sifar kali atau lebih, selagi ungkapan Booleannya benar.</p>
      <p>Dalam <b>gelung while</b>, ungkapan Boolean dinilai sebelum setiap laluan melalui badan, termasuk yang pertama. Selagi ia benar badan dijalankan; apabila ia salah gelung berakhir dan aturcara diteruskan selepasnya.</p>
      ${pre(M.WHILE_CODE)}
      <p><b>Jadual jejak</b> merekodkan pemboleh ubah setiap kali syarat disemak. Rajah mengisinya baris demi baris:</p>
      ${whileTable}
      <p>Syarat disemak ${M.WHILE_TESTS} kali dan badan dijalankan ${M.WHILE_BODY} kali: semakan terakhir ialah yang salah. Gelung berakhir dengan ${c(`k = ${M.WHILE_T.at(-1).k}`)}, dan ${c(M.WHILE_SUM)} dicetak.</p>`,
    cam: cam(ST.while - 0.4, 0.2, 31), lit: 'trace', look: {}, scene: 'while',
    fig: "Gelung while, dijejak",
  },
  {
    kicker: '2.7', title: "Gelung yang menjadi salah", sub: "tidak pernah, selama-lamanya, kurang satu",
    body: `
      <p class="lede">Kebanyakan pepijat gelung ialah salah satu daripada tiga: gelung tidak pernah dijalankan, tidak pernah berhenti, atau dijalankan satu kali terlalu banyak atau terlalu sedikit.</p>
      <p>Jika ungkapan Boolean salah pada kali pertama, <b>badan tidak pernah dilaksanakan</b>. ${c(M.ERR[0].code[1])} dengan ${c('k')} pada ${M.ERR[0].k0} menyemak sekali dan meneruskan (baris atas).</p>
      <p><b>Gelung tak terhingga</b> berlaku apabila ungkapan Boolean sentiasa bernilai benar. Pada baris tengah ${c('k')} bergerak ${M.ERR_R[1].ks.slice(0, 5).join(', ')}, … dan tidak pernah menjadi 6, jadi ${c(M.ERR[1].code[1])} tidak pernah menjadi salah. Gelung yang badannya tidak pernah mengubah pemboleh ubah dalam syaratnya melakukan perkara yang sama.</p>
      <p><b>Ralat off-by-one</b> ialah gelung yang berjalan satu kali terlalu banyak atau satu kali terlalu sedikit. Sepatutnya mencetak 1 hingga ${M.ERR[2].want}, gelung bawah mencetak ${c(M.ERR_PRINT)}: ${c(M.ERR[2].code[1])} berhenti sebelum ${M.ERR[2].want}. ${c(`k <= ${M.ERR[2].want}`)} membetulkannya.</p>
      ${pre(M.ERR[2].code)}
      <p>Semak gelung pada tepinya: laluan pertama, laluan terakhir, dan semakan yang menamatkannya.</p>`,
    cam: cam(ST.err - 0.4, -0.1, 32), lit: 'forever', look: {}, scene: 'err',
    fig: "Tidak pernah, selama-lamanya, kurang satu",
  },
  {
    kicker: '2.8', title: "Gelung for", sub: "pemulaan, ungkapan Boolean, kemas kini",
    body: `
      <p class="lede"><b>Gelung for</b> meletakkan tiga bahagian gelung pengira dalam pengepalanya: <b>pemulaan</b>, <b>ungkapan Boolean</b> dan <b>kemas kini</b>.</p>
      ${pre(M.FOR_CODE)}
      <p>Pemulaan dijalankan <b>sekali</b>, sebelum semakan pertama. Pemboleh ubah yang ditetapkannya ialah <b>pemboleh ubah kawalan gelung</b>. Ungkapan Boolean dinilai sejurus selepas pemulaan, dan kemudian lagi selepas setiap kemas kini, sehingga ia salah. Dalam setiap laluan, kemas kini dijalankan selepas seluruh badan dan sebelum semakan seterusnya.</p>
      <p>Token rajah bergerak pemulaan → semakan → badan → kemas kini → semakan …. Kiraan di bawah setiap stesen: pemulaan ${forCount('init')}, semakan ${forCount('test')}, badan ${forCount('body')}, kemas kini ${forCount('update')}. Ia mencetak ${M.FOR_T.at(-1).out.map(c).join(', ')}, masing-masing pada barisnya sendiri.</p>
      <p>Gelung for boleh ditulis semula sebagai gelung while yang setara, dan sebaliknya:</p>
      ${pre(M.FOR_WHILE)}
      <p>Satu perbezaan: ${c('i')} yang diisytiharkan dalam pengepala for hanya wujud di dalam gelung; jika diisytiharkan sebelum gelung while, ia masih ada selepas itu.</p>`,
    cam: cam(ST.for - 0.4, 0.2, 31), lit: 'forring', look: {}, scene: 'for',
    fig: "Mulakan, semak, badan, kemas kini",
  },
  {
    kicker: '2.9', title: "Digit dan kebolehbahagian", sub: "% 10, / 10 dan % k",
    body: `
      <p class="lede">Dua algoritma piawai menggunakan operator baki: <b>memecahkan integer digit demi digit</b>, dan menguji sama ada satu integer <b>boleh dibahagi tepat</b> dengan yang lain.</p>
      <p>Bagi ${c("int n")} positif, ${c("n % 10")} ialah digit terakhirnya dan ${c("n / 10")} (pembahagian integer) ialah ${c('n')} dengan digit itu dibuang. Ulang sehingga ${c('n')} ialah 0:</p>
      ${digTable}
      ${pre(M.DIG_CODE)}
      <p>Rajah mengupas digit ${M.DIG.n0} dari kanan, ${M.DIG_DIGITS.slice().reverse().join(', ')}, dan setiap satunya melalui ${c('d')}.</p>
      <p>${c("a % b == 0")} benar tepat apabila ${c('a')} boleh dibahagi tepat dengan ${c('b')}. ${c(`${M.DIV.n} % ${M.DIV.ks[1]}`)} ialah ${M.DIV.rem[1]}, jadi ${M.DIV.n} boleh dibahagi dengan ${M.DIV.ks[1]}; ${c(`${M.DIV.n} % ${M.DIV.ks[0]}`)} ialah ${M.DIV.rem[0]}, jadi ia tidak boleh dibahagi dengan ${M.DIV.ks[0]}. Ujian yang sama dengan 2 mengasingkan genap daripada ganjil, seperti yang dilakukan oleh ${c("d % 2 == 1")} dalam gelung.</p>`,
    cam: cam(ST.dig - 0.5, 0.1, 32), lit: 'digits', look: {}, scene: 'dig',
    fig: "Mengupas digit",
  },
  {
    kicker: '2.9', title: "Jumlah, purata, ekstrem dan bilangan", sub: "mengumpul semasa gelung berjalan",
    body: `
      <p class="lede">Tiga lagi algoritma piawai menyimpan nilai berjalan dalam pemboleh ubah yang diisytiharkan <b>sebelum</b> gelung dan dikemas kini <b>di dalamnya</b>: hasil tambah, minimum atau maksimum, dan kiraan.</p>
      <p>Satu <b>hasil tambah</b> bermula pada 0 dan menambah setiap nilai: ${c("sum += d")}. Bagi ${M.DIG.n0}, ${c('sum')} berakhir pada ${D.sum}.</p>
      <p>Satu <b>purata</b> ialah hasil tambah dibahagi dengan bilangan nilai. Berhati-hati dengan pembahagian integer:</p>
      ${pre(M.AVG_CODE)}
      <p>${c('avg')} ialah ${M.DIG_AVG}; ${c('avgInt')} ialah ${M.DIG_AVG_INT}, pecahan itu dibuang. Tukar jenis (cast) sebelum membahagi, bukan selepasnya.</p>
      <p>Satu <b>maksimum</b> menyimpan nilai terbesar setakat ini dan menggantikannya setiap kali nilai yang lebih besar muncul: ${c("if (d > max)")}. Di sini ${c('max')} berakhir pada ${D.max}. Mulakannya dengan nilai pertama, atau dengan nilai yang tiada nilai sebenar boleh lebih rendah daripadanya: 0 berfungsi hanya kerana digit tidak pernah negatif; secara amnya gunakan ${c('Integer.MIN_VALUE')}. Satu <b>minimum</b> ialah imej cermin, bermula pada ${c('Integer.MAX_VALUE')} dan menguji ${c('<')}; digit terkecil ialah ${M.DIG_MIN}.</p>
      <p>Satu <b>kiraan</b> bilangan kali satu kriteria dipenuhi bermula pada 0 dan menambah 1 di dalam if: ${c("if (d % 2 == 1)")} mengira digit ganjil, iaitu ${D.odd} digit.</p>`,
    cam: cam(ST.dig - 0.5, 0.1, 32, -12), lit: 'acc', look: {}, scene: 'dig',
    fig: "Hasil tambah, maksimum dan kiraan",
  },
  {
    kicker: '2.10', title: "Algoritma String", sub: "terbalikkan, dan kira subrentetan",
    body: `
      <p class="lede">Algoritma String menggerakkan indeks di sepanjang rentetan dan mengambil subrentetan pada setiap kedudukan: untuk <b>membina rentetan baharu</b>, atau untuk <b>menguji atau mengira subrentetan</b> yang mempunyai sesuatu sifat.</p>
      <p>Untuk <b>menterbalikkan</b> rentetan, letakkan setiap aksara di hadapan apa yang telah dibina setakat ini. ${c('substring(i, i + 1)')} ialah aksara tunggal pada indeks ${c('i')}:</p>
      ${pre(M.REV_CODE)}
      <p>${c('rev')} bertambah panjang ${M.REV_T.map(t => c(`"${t.rev}"`)).join(', ')}. (${c("rev = rev + word.substring(i, i + 1)")} akan menyalin perkataan itu tanpa perubahan.)</p>
      <p>Untuk <b>mengira</b> subrentetan yang memenuhi sesuatu kriteria, luncurkan tetingkap di sepanjang rentetan dan uji setiap satu:</p>
      ${pre(M.CNT_CODE)}
      <p>Tetingkap ${c(`substring(i, i + ${M.STR.find.length})`)} melihat ${M.CNT_T.map(t => c(`"${t.w}"`)).join(', ')}: ${M.CNT} sepadan, jadi ${c('count')} ialah ${M.CNT}. Tetingkap terakhir bermula pada indeks ${M.CNT_T.at(-1).i}, jadi ${c('i')} mesti berhenti di bawah ${c(`s.length() - ${M.STR.find.length - 1}`)}; satu langkah lagi, ${c(`substring(${M.STR.s.length - M.STR.find.length + 1}, ${M.STR.s.length + 1})`)} melepasi hujung dan membuang ${c('StringIndexOutOfBoundsException')}.</p>
      <p>Bandingkan subrentetan dengan ${c('equals')}. Untuk <b>mengetahui sama ada</b> mana-mana subrentetan mempunyai sifat itu, gelung yang sama boleh berhenti pada yang pertama ditemui, atau ${c('indexOf')} memulangkan tempat satu subrentetan tertentu mula-mula muncul, −1 jika tiada.</p>`,
    cam: cam(ST.str - 0.6, 0.2, 33), lit: 'cnt', look: {}, scene: 'str',
    fig: "Menterbalikkan dan mengira",
  },
  {
    kicker: '2.11', title: "Lelaran bersarang", sub: "satu gelung di dalam satu gelung",
    body: `
      <p class="lede"><b>Lelaran bersarang</b> ialah gelung dalam badan gelung lain. Gelung dalam menjalankan semua lelarannya sebelum gelung luar bergerak ke lelaran seterusnya.</p>
      ${pre(M.GRID_CODE)}
      <p>Bagi ${c("r = 0")} gelung dalam menjalankan ${c('c')} dari 0 hingga ${G.cols - 1}; kemudian ${c('println')} menamatkan baris, dan hanya selepas itu ${c('r')} menjadi 1. Rajah menyalakan grid sel demi sel, baris demi baris: badan dalam dijalankan ${G.rows} × ${G.cols} = ${M.GRID_INNER} kali dan mencetak</p>
      <pre class="code">${M.GRID_OUT.map(l => esc(l.trimEnd())).join('\n')}</pre>
      <p>Had gelung dalam boleh bergantung pada pemboleh ubah luar. Di sini gelung dalam dijalankan ${c("r + 1")} kali, jadi laluannya ialah ${Array.from({ length: M.TRI.rows }, (_, r) => r + 1).join(', ')}:</p>
      ${pre(M.TRI.code)}
      <p>${c('count')} berakhir pada ${M.TRI.count}, sebuah segi tiga dan bukan segi empat tepat.</p>`,
    cam: cam(ST.grid - 0.4, 0.4, 31), lit: 'grid', look: {}, scene: 'grid',
    fig: "Grid, baris demi baris",
  },
  {
    kicker: '2.12', title: "Analisis masa larian tidak formal", sub: "mengira kekerapan sesuatu pernyataan dijalankan",
    body: `
      <p class="lede"><b>Kiraan pelaksanaan pernyataan</b> ialah bilangan kali sesuatu pernyataan dijalankan. Ia biasanya ditentukan secara tidak formal, dengan menjejak beberapa laluan dan menaakul tentang gelung.</p>
      ${pre(M.RT_ONE)}
      <p>Dengan ${c('i')} dari 0 hingga ${c("n − 1")}, ${c('count++')} dijalankan ${c('n')} kali. Semakan ${c("i < n")} dijalankan ${c("n + 1")} kali: sekali lagi, untuk menamatkan gelung.</p>
      ${pre(M.RT_TWO)}
      <p>Secara bersarang, setiap satu daripada ${c('n')} laluan luar menjalankan gelung dalam ${c('n')} kali: ${c('count++')} dijalankan ${c("n × n")} kali. Bagi ${c(`n = ${nRT}`)} itu ialah ${M.countOne(nRT)} berbanding ${M.countTwo(nRT)}; bagi ${c(`n = ${M.RT.nMax}`)}, ${M.countOne(M.RT.nMax)} berbanding ${M.countTwo(M.RT.nMax)}. Rajah bertambah kedua-duanya apabila ${c('n')} meningkat: menggandakan ${c('n')} menggandakan yang satu dan mengempatkan yang lain.</p>
      <p>Kira daripada had gelung. ${c("for (int i = 1; i <= n; i++)")} juga dijalankan ${c('n')} kali; ${c("i < n")} bermula pada 1 dijalankan ${c("n − 1")}; segi tiga seperti yang pada halaman terakhir dijalankan 1 + 2 + … + ${c('n')} kali. Membandingkan kiraan sebegini ialah cara untuk mengatakan satu gelung lebih pantas daripada yang lain tanpa jam randik.</p>`,
    cam: cam(ST.rt - 0.4, 0, 31), lit: 'rttwo', look: {}, scene: 'rt',
    fig: "n berbanding n × n",
  },
];

// ---------- breakdowns ----------
const step = (T, key, s) => T[M.stepAt(T.length, M.U(s, key)).k];
const caseOf = (Ts, key, s) => M.casesAt(Ts, M.U(s, key), 0.25).j;
export const PLATES = {
  chart: { text: "Algoritma sebagai carta alir: kotak ialah langkah, berlian ialah keputusan benar-atau-palsu, dan anak panah yang naik semula di sebelah kiri ialah pengulangan.", facts: () => [['decisions', "2 (gelung, if)"], ["semakan syarat", M.FLOW_TESTS], ["langkah dikira", M.FLOW_STEPS]] },
  token: { text: "Titik pelaksanaan: satu pernyataan pada satu masa, mengikut urutan, kecuali apabila keputusan menghantarnya ke satu lorong atau naik semula ke gelung.", facts: s => { const t = step(M.FLOW_T, 'flow', s); return [['at', t.node], ['line', t.ln + 1]]; } },
  flowmem: { text: "Pemboleh ubah, sebagai kotak yang menyimpan nilai. Nilai berubah hanya apabila pernyataan menugaskan kepadanya.", facts: s => { const t = step(M.FLOW_T, 'flow', s); return [['n', t.n ?? '—'], ['steps', t.steps ?? '—'], ["n menjadi", M.FLOW_SEQ.join(' → ')]]; } },
  relcells: { text: "Dua pemboleh ubah int. Membandingkannya membaca nilainya dan tidak mengubah kedua-duanya.", facts: s => [['a', R.a], ['b', M.relAt(M.U(s, 'rel')).b]] },
  relres: { text: "Setiap ungkapan hubungan menilai kepada boolean: merah untuk true, biasa untuk false.", facts: s => { const b = M.relAt(M.U(s, 'rel')).b; return M.REL_OPS.map(([op, f]) => [`a ${esc(op)} b`, tf(f(R.a, b))]); } },
  numline: { text: "Kedudukan a (merah) dan b (biru) pada garis nombor: < dan > bertanya yang mana lebih ke kiri.", facts: s => [['a', R.a], ['b', M.relAt(M.U(s, 'rel')).b]] },
  ifefork: { text: "Satu if-else: syarat disemak sekali, kemudian tepat satu daripada dua badan dijalankan, dan kedua-dua lorong bertemu semula selepasnya.", facts: s => { const t = M.IFE.temps[caseOf(M.IFE_T, 'ife', s)]; return [['temp', t], [esc(`temp >= ${M.IFE.cut}`), tf(t >= M.IFE.cut)], ['prints', M.ifeTrace(t).at(-1).out.join(', ')]]; } },
  ifemem: { text: "Pemboleh ubah yang dibaca oleh syarat, dan apa yang telah dicetak setakat ini.", facts: () => M.IFE.temps.map(t => [`temp ${t}`, M.ifeTrace(t).at(-1).out.join(', ')]) },
  gates: { text: "Syarat, disemak dari atas. Yang pertama benar menangkap nilai itu; yang di bawahnya dilangkau, tidak disemak.", facts: s => { const sc = L.scores[caseOf(M.LADDER_T, 'ladder', s)]; return [['score', sc], ['checked', M.ladderTrace(sc).filter(t => t.cond !== undefined && t.gate < 3).length], ['grade', `"${M.grade(sc)}"`]]; } },
  bins: { text: "Empat segmen. Tidak lebih daripada satu dijalankan; else dijalankan hanya jika tiada syarat yang benar.", facts: () => L.scores.map(sc => [`score ${sc}`, `"${M.grade(sc)}"`]) },
  ladmem: { text: "Skor yang digredkan, dan gred yang ditetapkan oleh rantaian.", facts: () => [['scores', L.scores.join(', ')], [`dalam susunan yang salah, ${L.scores[1]} mendapat`, `"${M.gradeWrongOrder(L.scores[1])}"`]] },
  outer: { text: "If luar. Apabila syaratnya palsu, token pergi mengelilingi semua yang ada di dalamnya.", facts: s => { const [a] = M.NEST.cases[caseOf(M.NEST_T, 'nest', s)]; return [['age', a], [esc(`age >= ${M.NEST.age}`), tf(a >= M.NEST.age)]]; } },
  inner: { text: "If-else dalam, di dalam badan luar. Syaratnya dinilai hanya apabila syarat luar benar.", facts: s => { const [a, p] = M.NEST.cases[caseOf(M.NEST_T, 'nest', s)]; return [['hasPermit', String(p)], ['evaluated', a >= M.NEST.age ? 'yes' : 'no']]; } },
  nestmem: { text: "Dua pemboleh ubah, dan output.", facts: () => M.NEST.cases.map((cs, i) => [`umur ${cs[0]}, ${cs[1] ? 'permit' : "tiada permit"}`, M.NEST_T[i].at(-1).out.join(', ')]) },
  inputs: { text: "Dua boolean mempunyai empat gabungan, jadi jadual mempunyai empat baris.", facts: () => [['rows', M.ROWS.length]] },
  ops: { text: "&amp;&amp; benar hanya apabila kedua-duanya benar; || apabila salah satu benar; ! membalikkan. Merah ialah true.", facts: s => { const [a, b] = M.ROWS[Math.min(3, Math.floor(M.U(s, 'logic') * 4))]; return [["a, b", `${a}, ${b}`], ["a &amp;&amp; b", tf(a && b)], ["a || b", tf(a || b)], ['!a', tf(!a)]]; } },
  shortL: { text: "Operan kiri sentiasa dinilai dahulu.", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return [['x', M.SHORT.xs[j]], ["x != 0", tf(M.SHORT_T[j][0].left)], ["x == 0", tf(M.SHORT_T[j][1].left)]]; } },
  shortR: { text: "Operan kanan dijalankan hanya apabila operan kiri tidak dapat menentukan jawapan. Melangkaunya di sini mengelakkan pembahagian dengan sifar.", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return [['x', M.SHORT.xs[j]], ["dinilai dalam &amp;&amp;", M.SHORT_T[j][0].ran ? 'yes' : 'no'], ["dinilai dalam ||", M.SHORT_T[j][1].ran ? 'yes' : 'no']]; } },
  shortRes: { text: "Nilai bagi keseluruhan ungkapan.", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return M.SHORT_EXPR.map((e, i) => [esc(e), tf(M.SHORT_T[j][i].val)]); } },
  shortmem: { text: "Pemboleh ubah yang diuji oleh kedua-dua ungkapan.", facts: () => [['values', M.SHORT.xs.join(', ')]] },
  demab: { text: "Setiap gabungan a dan b: jadual kebenaran memerlukan kesemua empat.", facts: () => [['rows', 4]] },
  dem1: { text: `${esc(M.DEM[0].l)} dan ${esc(M.DEM[0].r)}: sama dalam setiap baris, jadi keduanya setara.`, facts: () => [["baris yang sepadan", `${M.ROWS.filter(([a, b]) => M.DEM[0].fl(a, b) === M.DEM[0].fr(a, b)).length} daripada 4`]] },
  dem2: { text: `${esc(M.DEM[1].l)} dan ${esc(M.DEM[1].r)}: sama dalam setiap baris, jadi keduanya setara.`, facts: () => [["baris yang sepadan", `${M.ROWS.filter(([a, b]) => M.DEM[1].fl(a, b) === M.DEM[1].fr(a, b)).length} daripada 4`]] },
  vars: { text: "Setiap pemboleh ubah memegang rujukan (anak panah), atau null. s1 dan s2 memegang rujukan yang sama.", facts: () => [["s1, s2", "objek 1"], ['s3', "objek 2"], ['s4', 'null']] },
  objs: { text: `Dua objek String yang berasingan, kedua-duanya "${M.REFS.word}". == membezakannya; equals tidak.`, facts: () => [["s1 == s3", tf(M.REFS_CMP[1].v)], ['s1.equals(s3)', tf(M.REFS_CMP[2].v)]] },
  cmp: { text: "== pada rujukan: objek yang sama? equals: kandungan yang sama?", facts: s => { const C = M.REFS_CMP[M.refsAt(M.U(s, 'refs')).j]; return [[esc(C.e), tf(C.v)]]; } },
  whilemem: { text: "Pemboleh ubah gelung: sum mengumpul, k mengira dan mengawal gelung.", facts: s => { const t = step(M.WHILE_T, 'while', s); return [['sum', t.sum], ['k', t.k ?? '—']]; } },
  whileout: { text: "println selepas gelung dijalankan sekali, apabila syarat akhirnya palsu.", facts: () => [['prints', M.WHILE_SUM]] },
  trace: { text: "Satu baris setiap kali syarat disemak. Baris terakhir palsu: gelung berakhir di situ.", facts: () => [['checks', M.WHILE_TESTS], ["badan dijalankan", M.WHILE_BODY]] },
  never: { text: "Syarat palsu pada semakan pertama, jadi badan dijalankan sifar kali.", facts: () => [["k pada permulaan", M.ERR[0].k0], ["badan dijalankan", 0]] },
  forever: { text: "k bertambah 2 daripada 1, jadi ia tidak pernah 6: k != 6 sentiasa benar dan gelung tidak pernah berakhir.", facts: () => [['k', `${M.ERR_R[1].ks.slice(0, 6).join(', ')}, …`]] },
  offby: { text: "k &lt; 5 palsu apabila k ialah 5, jadi 5 tidak pernah dicetak: kurang satu laluan.", facts: () => [['prints', M.ERR_PRINT], ['fix', esc(`k <= ${M.ERR[2].want}`)]] },
  forinit: { text: "Permulaan dijalankan sekali, sebelum apa-apa yang lain, dan mengisytiharkan pemboleh ubah kawalan gelung.", facts: () => [['runs', forCount('init')]] },
  forring: { text: "Gelung: semak, badan, kemas kini, semak semula. Kemas kini datang selepas seluruh badan.", facts: () => [['checks', forCount('test')], ['body', forCount('body')], ['updates', forCount('update')]] },
  formem: { text: "Pemboleh ubah kawalan gelung, dan output.", facts: s => { const t = step(M.FOR_T, 'for', s); return [['i', t.i], ['printed', t.out.join(', ') || '—']]; } },
  digits: { text: "n % 10 ialah digit terakhir; n / 10 membuangnya. Ulang sehingga n ialah 0.", facts: s => { const t = step(M.DIG_T, 'dig', s); return [['n', t.n], ['d', t.d ?? '—']]; } },
  acc: { text: "Diisytiharkan sebelum gelung, dikemas kini di dalamnya: hasil tambah, maksimum, dan kiraan digit ganjil.", facts: s => { const t = step(M.DIG_T, 'dig', s); return [['sum', t.sum], ['max', t.max], ['odd', t.odd], ['average', `${D.sum} / ${M.DIG_COUNT} = ${M.DIG_AVG}`]]; } },
  rev: { text: "Setiap aksara diletakkan di hadapan apa yang telah dibina: yang terakhir berakhir sebagai yang pertama.", facts: () => [['word', `"${M.STR.word}"`], ['rev', `"${M.REV}"`]] },
  cnt: { text: "Tetingkap dua huruf meluncur di sepanjang; setiap kali subrentetannya sama dengan sasaran, count bertambah.", facts: () => [['windows', M.CNT_T.length], ['matches', M.CNT]] },
  grid: { text: "Setiap baris ialah satu laluan gelung luar; setiap sel, satu laluan gelung dalam. Gelung dalam selesai sebelum gelung luar bergerak.", facts: s => { const t = step(M.GRID_T, 'grid', s); return [['r', t.r], ['c', Math.min(t.c, G.cols - 1)], ["badan dalam dijalankan", `${t.inner} of ${M.GRID_INNER}`]]; } },
  gridout: { text: "print kekal pada baris yang sama; println menamatkannya selepas setiap baris.", facts: () => M.GRID_OUT.map((l, r) => [`row ${r}`, l.trimEnd()]) },
  rtone: { text: "Satu gelung: badan dijalankan n kali.", facts: s => { const n = M.rtAt(M.U(s, 'rt')); return [['n', n], ["count++ dijalankan", M.countOne(n)], ["i < n disemak", M.testsOne(n)]]; } },
  rttwo: { text: "Gelung bersarang: n laluan bagi gelung n laluan, n × n kesemuanya.", facts: s => { const n = M.rtAt(M.U(s, 'rt')); return [['n', n], ["count++ dijalankan", M.countTwo(n)]]; } },
};

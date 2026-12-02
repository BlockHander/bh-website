// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), e1 = x => `${+x.toFixed(1)}`, pct = p => `${+(100 * p).toFixed(1)}%`;
const sgn = x => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(1).replace(/\.0$/, '');
const G = M.GOF, cats = G.cats, T = M.TAB;
const big = cats[M.BIG], bigT = `${T.rows[M.BIG_T[0]]}, ${T.cols[M.BIG_T[1]]}`;
const flatTC = M.TC.flat(), second = flatTC.indexOf([...flatTC].sort((a, b) => b - a)[1]), sec = [Math.floor(second / M.C), second % M.C];
const [w0, w1] = [0, 0];                                       // the worked cell of 8.4: first row, first column
const simP = M.SIM_BEYOND / M.SIM.n;
const CRITS = [1, 2, 3, 4, 5, 10].map(df => [df, M.chiStar(0.05, df), M.chiStar(0.01, df)]);
// a two-way table: observed with expected in brackets, and the margins
const twoWay = (withE = true) => `<table class="data">
  <tr><th></th>${T.cols.map(c => `<th>${c}</th>`).join('')}<th>jumlah</th></tr>
  ${M.TO.map((r, i) => `<tr><th>${T.rows[i]}</th>${r.map((o, j) => `<td>${o}${withE ? ` (${M.TE[i][j].toFixed(1)})` : ''}</td>`).join('')}<td>${M.ROWT[i]}</td></tr>`).join('')}
  <tr><th>jumlah</th>${M.COLT.map(t => `<td>${t}</td>`).join('')}<td>${M.NT}</td></tr></table>`;

export const PAGES = [
  {
    kicker: "Bab 8", title: "Ujian khi kuasa dua", sub: "kiraan berbanding jangkaan",
    body: `
      <p class="lede">Ujian khi kuasa dua menyoal sama ada kiraan dalam kategori terlalu jauh daripada yang diramalkan oleh sesuatu hipotesis untuk disalahkan pada kebetulan.</p>
      <p>Seorang pembuat gula-gula mendakwa bahawa beg-begnya ${cats.map((c, i) => `${pct(G.claim[i])} ${c}`).join(', ')}. Sebuah beg yang mengandungi ${G.n} dikira (palang hitam). Jika dakwaan itu benar, beg itu seharusnya mengandungi kira-kira ${G.n} × ${G.claim[0]} = ${e1(M.EXP[0])} biru, dan seterusnya (bayang biru).</p>
      <p>Tiada beg yang padan dengan tepat. Rod merah ialah sela, iaitu cerapan − jangkaan. Setiap sela dikuasa duakan dan dibahagi dengan kiraan jangkaannya, dan kepingan itu disusun menjadi satu nombor, iaitu <b>statistik khi kuasa dua</b>, χ² = ${f2(M.CHI)}.</p>
      <p>χ² kecil bermakna kiraan berada dekat dengan dakwaan; χ² besar bermakna sebaliknya. Bab ini menyoal berapa besar yang terlalu besar: untuk satu pemboleh ubah berbanding taburan yang didakwa (<b>kesesuaian penyuaian</b>), dan untuk jadual dua hala (<b>kehomogenan</b> dan <b>kebebasan</b>).</p>
    `,
    cam: { target: [ST.gof - 0.8, 3.0, 0], az: 8, el: 6, dist: 44 }, lit: 'gaps', look: {}, scene: 'gof',
    fig: "Sebeg gula-gula berbanding dakwaan",
  },
  {
    kicker: '8.1', title: "Adakah keputusan saya tidak dijangka?", sub: "apa yang dihasilkan oleh kebetulan semata-mata",
    body: `
      <p class="lede">Sampel rawak berbeza-beza. Untuk menilai sesuatu hasil, bandingkan dengan hasil yang dihasilkan oleh kebetulan semata-mata apabila dakwaan itu benar.</p>
      <p>Rajah ini mengisi ${M.SIM.n} beg yang berisi ${G.n} secara rawak daripada campuran yang didakwa dengan tepat. Setiap beg simulasi (kiri) tersasar sedikit daripada kiraan jangkaan, dan χ²nya menjadi satu titik dalam plot titik.</p>
      <p>Walaupun dakwaan itu benar, χ² tidak pernah 0, dan biasanya beberapa unit. ${M.SIM.n} nilai ini mempunyai min ${f2(M.SIM_MEAN)}. Hanya ${M.SIM_BEYOND} daripada ${M.SIM.n} (merah) mencapai ${f2(M.CHI)} bagi beg sebenar: satu perkadaran ${f3(simP)}.</p>
      <p>Itulah logik setiap ujian: <b>jika dakwaan itu benar, berapa kerapkah kita melihat hasil yang sekurang-kurangnya sekeras ini?</b> Jika jarang, hasil itu ialah bukti yang <b>signifikan secara statistik</b> terhadap dakwaan itu. Jika kerap, data tidak memberi sebab untuk meragui dakwaan itu, tetapi itu bukan bukti bahawa ia benar.</p>
      <p>Lengkung kelabu ialah taburan χ² yang dituju oleh titik-titik itu. Ia membolehkan kita mencari kebarangkalian tanpa simulasi (8.3).</p>
    `,
    cam: { target: [ST.sim - 1.8, 2.6, 0], az: 0, el: 4, dist: 54 }, lit: 'simDots', look: {}, scene: 'sim',
    fig: "χ² daripada beg yang diambil di bawah dakwaan",
  },
  {
    kicker: '8.2', title: "Menyediakan ujian kebagusan penyuaian", sub: "hipotesis, kiraan jangkaan, syarat",
    body: `
      <p class="lede"><b>Ujian khi kuasa dua untuk kesesuaian penyuaian</b> menguji sama ada taburan satu pemboleh ubah kategori sepadan dengan taburan yang didakwa.</p>
      <p><b>Hipotesis</b> adalah tentang perkadaran populasi, bukan kiraan sampel:</p>
      <p>H<sub>0</sub>: <i>p</i><sub>biru</sub> = ${G.claim[0]}, <i>p</i><sub>oren</sub> = ${G.claim[1]}, … , <i>p</i><sub>coklat</sub> = ${G.claim[5]} (taburan yang didakwa adalah betul).<br>H<sub>a</sub>: sekurang-kurangnya satu perkadaran berbeza daripada dakwaan.</p>
      <p>H<sub>a</sub> bukan “semuanya berbeza”, dan ia tidak menyatakan arah.</p>
      <p><b>Kiraan jangkaan</b> ialah <i>n</i> × <i>p</i><sub><i>i</i></sub>, dikira daripada H<sub>0</sub>:</p>
      <table class="data"><tr><th>warna</th>${cats.map(c => `<td>${c}</td>`).join('')}</tr><tr><th><i>p</i> yang didakwa</th>${G.claim.map(p => `<td>${p}</td>`).join('')}</tr><tr><th>jangkaan</th>${M.EXP.map(e => `<td>${e1(e)}</td>`).join('')}</tr></table>
      <p>Jumlahnya ialah <i>n</i> = ${G.n}, dan ia tidak semestinya nombor bulat: jangan bundarkannya.</p>
      <p><b>Syarat.</b> <b>Rawak:</b> sampel rawak (atau eksperimen terawak). <b>10%:</b> pensampelan tanpa pengembalian, <i>n</i> ≤ 10% daripada populasi (${G.n} gula-gula jauh kurang daripada 10% semua gula-gula pembuat itu). <b>Kiraan besar:</b> setiap kiraan <i>jangkaan</i> sekurang-kurangnya 5; di sini yang terkecil ialah ${e1(Math.min(...M.EXP))}. Semak kiraan jangkaan, bukan kiraan cerapan.</p>
    `,
    cam: { target: [ST.gof - 3.4, 3.1, 0], az: 4, el: 4, dist: 34 }, lit: 'expected', look: {}, scene: 'gof',
    fig: "Apa yang diramalkan oleh dakwaan",
  },
  {
    kicker: '8.3', title: "Statistik khi kuasa dua", sub: "sela kuasa dua, diskalakan mengikut jangkaan",
    body: `
      <p class="lede">Statistik χ² menjumlahkan, merentas setiap kategori, sela kuasa dua antara cerapan dan jangkaan, dibahagi dengan kiraan jangkaan.</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(\text{observed} - \text{expected})^2}{\text{expected}}`)}</div>
      <table class="data"><tr><th>warna</th><th>O</th><th>E</th><th>O − E</th><th>(O − E)²/E</th></tr>
        ${cats.map((c, i) => `<tr><td>${c}</td><td>${M.OBS[i]}</td><td>${e1(M.EXP[i])}</td><td>${sgn(M.OBS[i] - M.EXP[i])}</td><td>${f2(M.CON[i])}</td></tr>`).join('')}
        <tr><th>jumlah</th><td>${G.n}</td><td>${G.n}</td><td>0</td><td>${f2(M.CHI)}</td></tr></table>
      <p>Sela sentiasa berjumlah 0, jadi ia tidak boleh dijumlahkan begitu sahaja: penguasaduaan menjadikan setiap satu diambil kira. Pembahagian dengan E menjadikan sela lebih bermakna apabila jangkaan kecil: tersasar 10 daripada jangkaan 20 lebih penting daripada tersasar 10 daripada 200.</p>
      <p><b>Darjah kebebasan</b> ialah bilangan kategori tolak satu: df = ${M.K} − 1 = ${M.DF}. Apabila lima kiraan diketahui, kiraan keenam ditentukan oleh jumlahnya.</p>
      <p><b>Sumbangan terbesar</b> menunjukkan di mana data dan dakwaan paling tidak sepakat: ${big}, ${f2(M.CON[M.BIG])} daripada ${f2(M.CHI)}, dengan ${M.OBS[M.BIG]} dicerap berbanding ${e1(M.EXP[M.BIG])} dijangka: gula-gula ${big} yang lebih sedikit daripada yang didakwa.</p>
    `,
    cam: { target: [ST.gof + 0.6, 3.0, 0], az: -6, el: 4, dist: 38 }, lit: 'stack', look: {}, scene: 'gof',
    fig: "Komponen χ²",
  },
  {
    kicker: '8.3', title: "Nilai p dan kesimpulan", sub: "sejauh mana ke dalam ekor",
    body: `
      <p class="lede">Nilai p ialah luas di bawah lengkung χ² dengan df ujian itu, pada dan melebihi χ² yang dicerap: nilai besar ialah bukti terhadap H<sub>0</sub>, jadi ujian ini sentiasa melihat ekor kanan.</p>
      <div class="eq">${tex(String.raw`p = P(\chi^2_{${M.DF}} \ge ${f2(M.CHI)}) = ${f3(M.P)}`)}</div>
      <p>Simulasi dalam 8.1 memberikan ${f3(simP)}, hampir sama dengan jawapan ini.</p>
      <p><b>Tafsiran.</b> Dengan andaian taburan yang didakwa oleh pembuat itu betul, terdapat kebarangkalian ${f3(M.P)} untuk mendapat χ² bernilai ${f2(M.CHI)} atau lebih besar secara kebetulan semata-mata dalam sampel rawak ${G.n} gula-gula.</p>
      <p><b>Kesimpulan.</b> Oleh sebab <i>p</i> = ${f3(M.P)} &lt; α = ${G.alpha}, tolak H<sub>0</sub>. Terdapat bukti meyakinkan bahawa taburan warna gula-gula pembuat ini berbeza daripada dakwaan.</p>
      <p>Dengan jadual dan bukan teknologi: nilai genting untuk df = ${M.DF} dan ekor ${G.alpha} ialah χ²* = ${f2(M.CRIT)} (biru). ${f2(M.CHI)} &gt; ${f2(M.CRIT)}, jadi <i>p</i> &lt; ${G.alpha}.</p>
      <p>Jika <i>p</i> berada di atas α, kesimpulannya ialah “tiada bukti meyakinkan bahawa taburan itu berbeza”: bukan sekali-kali “dakwaan itu betul”, dan bukan “terima H<sub>0</sub>”. Ujian χ² juga tidak dapat menyatakan ke arah mana taburan itu menyimpang; untuk itu, lihat sumbangan terbesar.</p>
    `,
    cam: { target: [ST.curve, 2.8, 0], az: -3, el: 3, dist: 40 }, lit: 'tail', look: {}, scene: 'curve',
    fig: "Ekor di luar χ²",
  },
  {
    kicker: '8.3', title: "Taburan khi kuasa dua", sub: "satu keluarga, satu bagi setiap df",
    body: `
      <p class="lede">Taburan χ² ialah keluarga lengkung ketumpatan, satu bagi setiap bilangan darjah kebebasan.</p>
      <p>Setiap satu hanya mengambil nilai 0 atau lebih, kerana χ² ialah hasil tambah kuasa dua. Setiap satu <b>condong ke kanan</b>. <b>Minnya ialah df</b>, dan untuk df ≥ 2 puncaknya berada pada df − 2.</p>
      <p>Apabila df bertambah, lengkung bergerak ke kanan, menyebar dan menjadi kurang condong (lengkung merah bergerak melalui df = ${M.FAM.lo} hingga ${M.FAM.hi}). Lebih banyak kategori bermakna lebih banyak kepingan dalam hasil tambah, jadi χ² yang lebih besar dijangka walaupun H<sub>0</sub> benar.</p>
      <p>Jadi χ² yang sama boleh menjadi bukti kuat pada satu df dan tiada bukti pada df lain. Nilai genting atas:</p>
      <table class="data"><tr><th>df</th>${CRITS.map(([d]) => `<td>${d}</td>`).join('')}</tr>
        <tr><th>ekor 0.05</th>${CRITS.map(([, a]) => `<td>${f2(a)}</td>`).join('')}</tr>
        <tr><th>ekor 0.01</th>${CRITS.map(([, , b]) => `<td>${f2(b)}</td>`).join('')}</tr></table>
      <p>Semakan kasar: χ² yang hampir dengan df-nya adalah biasa. ${f2(M.CHI)} bagi gula-gula itu lebih daripada dua kali ganda df-nya iaitu ${M.DF}.</p>
      <p>Taburan χ² hanyalah penghampiran kepada taburan pensampelan sebenar bagi statistik itu. Ia baik apabila setiap kiraan jangkaan sekurang-kurangnya 5: itulah sebabnya syarat itu penting.</p>
    `,
    cam: { target: [ST.family, 2.7, 0], az: -3, el: 3, dist: 40 }, lit: 'famLive', look: {}, scene: 'family',
    fig: "Condong ke kanan, berpusat pada df",
  },
  {
    kicker: '8.4', title: "Kiraan jangkaan dalam jadual dua hala", sub: "daripada jumlah sisi",
    body: `
      <p class="lede">Untuk jadual dua hala, setiap kiraan jangkaan ialah jumlah baris didarab jumlah lajur, dibahagi dengan jumlah jadual.</p>
      <div class="eq">${tex(String.raw`\text{expected count} = \frac{\text{row total} \times \text{column total}}{\text{table total}}`)}</div>
      <p>Sampel rawak ${M.NT} orang dewasa, masing-masing dikelaskan mengikut kumpulan umur dan sumber berita utama. Kiraan cerapan, dengan kiraan jangkaan dalam kurungan:</p>
      ${twoWay()}
      <p><b>Mengapa ia berfungsi.</b> Secara keseluruhan, ${M.COLT[w1]} daripada ${M.NT} orang dewasa (${pct(M.COLT[w1] / M.NT)}) mendapat berita mereka ${T.cols[w1]}. Jika kumpulan umur tidak memberi perbezaan, bahagian yang sama daripada ${M.ROWT[w0]} orang dewasa berumur ${T.rows[w0]} akan berbuat demikian: ${M.ROWT[w0]} × ${M.COLT[w1]}/${M.NT} = ${M.TE[w0][w1].toFixed(2)}.</p>
      <p>Kiraan jangkaan mempunyai sut yang sama seperti kiraan cerapan. Rajah ini mengira satu sel pada satu masa: penutup merah ialah kiraan jangkaan, jubin biru ialah dua jumlah yang menjadi puncanya.</p>
      <p>Kekalkan perpuluhan. Kiraan jangkaan ialah purata merentas banyak sampel, bukan kiraan yang boleh dicerap.</p>
    `,
    cam: { target: [ST.table - 4.6, 0.3, 1.0], az: -8, el: 44, dist: 42 }, lit: 'tExp', look: {}, scene: 'table',
    fig: "Setiap sel daripada baris dan lajurnya",
  },
  {
    kicker: '8.5', title: "Kehomogenan atau kebebasan?", sub: "reka bentuk yang menentukan",
    body: `
      <p class="lede">Jadual dua hala yang sama boleh datang daripada dua reka bentuk, dan reka bentuk itu menentukan ujian yang mana satu.</p>
      <p><b>Kehomogenan</b> (kiri): sampel rawak <i>berasingan</i> daripada beberapa populasi (atau kumpulan dalam eksperimen), dengan satu pemboleh ubah kategori direkodkan. Di sini, satu sampel daripada setiap kumpulan umur, setiap orang ditanya sumber beritanya. Jumlah baris dipilih oleh reka bentuk.</p>
      <p>H<sub>0</sub>: taburan sumber berita adalah sama untuk ketiga-tiga kumpulan umur. H<sub>a</sub>: taburan sumber berita tidak sama untuk ketiga-tiganya.</p>
      <p><b>Kebebasan</b> (kanan): <i>satu</i> sampel rawak daripada satu populasi, dengan dua pemboleh ubah kategori direkodkan bagi setiap individu. Hanya jumlah jadual yang ditetapkan; bilangan dalam setiap kumpulan umur bergantung pada kebetulan.</p>
      <p>H<sub>0</sub>: tiada perkaitan antara kumpulan umur dengan sumber berita dalam kalangan orang dewasa (kedua-duanya bebas). H<sub>a</sub>: ada perkaitan (kedua-duanya tidak bebas).</p>
      <table class="data"><tr><th></th><th>kehomogenan</th><th>kebebasan</th></tr>
        <tr><td>sampel</td><td>satu bagi setiap populasi atau kumpulan</td><td>satu</td></tr><tr><td>pemboleh ubah</td><td>satu</td><td>dua</td></tr>
        <tr><td>soalan</td><td>taburan yang sama dalam setiap satu?</td><td>ada perkaitan?</td></tr></table>
      <p>Aritmetiknya sama: kiraan jangkaan, χ², df dan nilai p. <b>Syarat</b>, untuk kedua-duanya: sampel rawak (atau penugasan rawak); setiap sampel paling banyak 10% daripada populasinya; setiap kiraan jangkaan sekurang-kurangnya 5.</p>
    `,
    cam: { target: [ST.designs - 2.0, 2.7, 0], az: 0, el: 4, dist: 44 }, lit: 'homog', look: {}, scene: 'designs',
    fig: "Tiga sampel, atau satu",
  },
  {
    kicker: '8.6', title: "Menjalankan ujian untuk jadual dua hala", sub: "χ² dan df = (r − 1)(c − 1)",
    body: `      <p class="lede">Untuk jadual dua hala, χ² menjumlahkan (O − E)²/E bagi setiap sel, dan df = (baris − 1)(lajur − 1).</p>
      <p>Sampel sumber berita ialah satu sampel dengan dua pemboleh ubah: ujian kebebasan, pada α = ${T.alpha}.</p>
      <p>H<sub>0</sub>: kumpulan umur dan sumber berita utama adalah bebas dalam kalangan orang dewasa. H<sub>a</sub>: kedua-duanya berkaitan.</p>
      <p><b>Syarat.</b> Sampel rawak; ${M.NT} kurang daripada 10% semua orang dewasa; kiraan jangkaan terkecil ialah ${M.MIN_TE.toFixed(1)}, sekurang-kurangnya 5.</p>
      <p>Sumbangan setiap sel (lajur merah):</p>
      <table class="data"><tr><th></th>${T.cols.map(c => `<th>${c}</th>`).join('')}</tr>
        ${M.TC.map((r, i) => `<tr><th>${T.rows[i]}</th>${r.map(c => `<td>${f2(c)}</td>`).join('')}</tr>`).join('')}</table>
      <div class="eq">${tex(String.raw`\chi^2 = ${f2(M.CHI_T)} \qquad \text{df} = (${M.R}-1)(${M.C}-1) = ${M.DF_T}`)}</div>
      <p>Mengapa (<i>r</i> − 1)(<i>c</i> − 1): dengan jumlah sisi tetap, setelah sudut 2 × 2 jadual diisi, setiap sel lain ditentukan oleh jumlah tersebut.</p>
      <p>Sumbangan terbesar: ${bigT} (${f2(M.TC[M.BIG_T[0]][M.BIG_T[1]])}: ${M.TO[M.BIG_T[0]][M.BIG_T[1]]} cerapan, ${M.TE[M.BIG_T[0]][M.BIG_T[1]].toFixed(1)} jangkaan) dan ${T.rows[sec[0]]}, ${T.cols[sec[1]]} (${f2(M.TC[sec[0]][sec[1]])}: ${M.TO[sec[0]][sec[1]]} cerapan, ${M.TE[sec[0]][sec[1]].toFixed(1)} jangkaan). Orang dewasa yang lebih muda cenderung kepada dalam talian dan menjauhi cetakan.</p>`,
    cam: { target: [ST.table + 6.8, 0.6, 1.0], az: -8, el: 38, dist: 38 }, lit: 'tContrib', look: {}, scene: 'table',
    fig: "Sembilan sumbangan",
  },
  {
    kicker: '8.6', title: "Kesimpulan, dalam konteks", sub: "bukti perkaitan, bukan sebab",
    body: `      <p class="lede">Nilai-p ialah luas di luar χ² di bawah lengkung dengan df = (<i>r</i> − 1)(<i>c</i> − 1), dan kesimpulannya mengenai populasi, dalam konteks.</p>
      <div class="eq">${tex(String.raw`p = P(\chi^2_{${M.DF_T}} \ge ${f2(M.CHI_T)}) = ${M.P_T.toFixed(4)}`)}</div>
      <p><b>Kesimpulan.</b> Oleh sebab <i>p</i> = ${M.P_T.toFixed(4)} &lt; α = ${T.alpha}, tolak H<sub>0</sub>. Terdapat bukti meyakinkan tentang perkaitan antara kumpulan umur dan sumber berita utama dalam kalangan orang dewasa.</p>
      <p>Mengikut nilai genting: χ²* = ${f2(M.CRIT_T)} bagi df = ${M.DF_T}, dan ${f2(M.CHI_T)} &gt; ${f2(M.CRIT_T)}.</p>
      <p><b>Bukan sebab.</b> Ini kajian cerapan: ujian ini mendapati perkaitan, dan tidak menyatakan bahawa umur menyebabkan pilihan sumber berita. Hanya eksperimen rawak, yang diuji untuk kehomogenan merentas kumpulan rawatannya, boleh menunjukkan sebab.</p>
      <p>Jika kiraan yang sama datang daripada tiga sampel berasingan, kesimpulannya berbunyi: bukti meyakinkan bahawa taburan sumber berita berbeza antara tiga kumpulan umur.</p>
      <p><b>Kesilapan lazim.</b> Menulis hipotesis tentang sampel; menggunakan peratusan sebagai ganti kiraan; menyemak kiraan cerapan dan bukan kiraan jangkaan; df = <i>rc</i> − 1; menyimpulkan H<sub>0</sub> benar apabila <i>p</i> besar.</p>`,
    cam: { target: [ST.tcurve, 2.8, 0], az: -3, el: 3, dist: 40 }, lit: 'tTail', look: {}, scene: 'tcurve',
    fig: "df = 4, dan ekor",
  },
  {
    kicker: '8.7', title: "Memilih prosedur", sub: "z untuk perkadaran, atau χ²",
    body: `      <p class="lede">Bagi data kategori, pilihan bergantung pada bilangan sampel, bilangan pemboleh ubah, dan bilangan kategori.</p>
      <table class="data"><tr><th>data</th><th>prosedur</th></tr>
        <tr><td>satu sampel, pemboleh ubah dua kategori, tuntutan tentang <i>p</i></td><td>ujian <i>z</i> satu sampel (atau selang) untuk <i>p</i></td></tr>
        <tr><td>dua sampel atau kumpulan, pemboleh ubah dua kategori</td><td><i>z</i> dua sampel untuk <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub></td></tr>
        <tr><td>satu sampel, satu pemboleh ubah dengan beberapa kategori, terhadap suatu tuntutan</td><td>χ² kesesuaian, df = <i>k</i> − 1</td></tr>
        <tr><td>beberapa sampel atau kumpulan, satu pemboleh ubah</td><td>χ² kehomogenan, df = (<i>r</i> − 1)(<i>c</i> − 1)</td></tr>
        <tr><td>satu sampel, dua pemboleh ubah</td><td>χ² kebebasan, df = (<i>r</i> − 1)(<i>c</i> − 1)</td></tr></table>
      <p>Prosedur z menganggar: ia memberikan selang keyakinan dan membenarkan H<sub>a</sub> satu sisi (“lebih besar daripada”). Ujian χ² hanya menguji, dan H<sub>a</sub> mereka tiada arah.</p>
      <p>Dengan dua kumpulan dan dua kategori, ujian <i>z</i> dua sampel dengan H<sub>a</sub> dua sisi dan ujian χ² kehomogenan memberikan nilai-p yang sama (χ² = <i>z</i><sup>2</sup>).</p>
      <p>Baca reka bentuk dahulu: bagaimana sampel diambil, dan apa yang direkodkan tentang setiap individu? Rajah menunjukkan bentuk yang ditinggalkan oleh setiap reka bentuk dalam data, dan memilih satu bagi setiap soalan.</p>`,
    cam: { target: [ST.choose, 2.0, 0], az: 0, el: 4, dist: 46 }, lit: 'cHom', look: {}, scene: 'choose',
    fig: "Ujian yang mana?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gof = s => M.gofAt(M.clk(s, 'gof'));
const at = (i, j) => `${T.rows[i]}, ${T.cols[j]}`;
export const PLATES = {
  observed: { text: `Beg itu, dikira gula-gula demi gula-gula. Ini ialah kiraan cerapan: jumlahnya mesti ${G.n}.`,
    facts: s => { const g = gof(s); return [['counted', `${g.m} of ${G.n}`], ...cats.map((c, i) => [c, `${g.counts[i]}`])]; } },
  expected: { text: "Apa yang diramalkan oleh tuntutan: n kali setiap perkadaran yang dituntut. Dikira daripada H₀ sahaja, sebelum beg dibuka.", facts: () => cats.map((c, i) => [c, `${G.n} × ${G.claim[i]} = ${e1(M.EXP[i])}`]) },
  gaps: { text: "Cerapan tolak jangkaan bagi setiap warna. Ada yang positif dan ada yang negatif, dan jumlahnya 0: jadi setiap satu dikuasaduakan sebelum dijumlahkan.", facts: () => cats.map((c, i) => [c, sgn(M.OBS[i] - M.EXP[i])]) },
  stack: { text: `Sumbangan (O − E)²/E, satu blok bagi setiap warna, ditindan: ketinggian tindanan ialah χ². Garis putus-putus ialah nilai genting bagi df = ${M.DF} pada α = ${G.alpha}.`,
    facts: () => [...cats.map((c, i) => [c, f2(M.CON[i])]), ['χ²', f2(M.CHI)], ['χ²*', f2(M.CRIT)]] },
  simSample: { text: `Satu beg ${G.n} dipilih secara rawak daripada campuran yang dituntut tepat (hitam), berbanding kiraan jangkaan (biru). Walaupun H₀ benar, kiraan tetap tersasar.`,
    facts: s => { const k = M.simShown(M.clk(s, 'sim')); return k ? [['bag', `${k}`], ['χ²', f2(M.SIM_CHI[k - 1])]] : [['bag', "belum ada"]]; } },
  simDots: { text: `Setiap titik ialah χ² satu beg simulasi. Titik merah sekurang-kurangnya sebesar ${f2(M.CHI)} beg sebenar: nisbahnya menganggar nilai-p.`,
    facts: s => { const k = M.simShown(M.clk(s, 'sim')), b = M.SIM_CHI.slice(0, k).filter(x => x >= M.CHI).length; return [['bags', `${k}`], ["χ² ≥ cerapan", `${b}`], ['proportion', k ? f3(b / k) : '–']]; } },
  simCurve: { text: `Ketumpatan χ² dengan df = ${M.DF}, diskalakan kepada ${M.SIM.n} beg. Titik-titik mengisi di bawahnya.`, facts: () => [["min lengkung", `${M.DF}`], ["min titik", f2(M.SIM_MEAN)]] },
  simObs: { text: "χ² beg sebenar. Soalannya ialah berapa kerap kebetulan sahaja mencapai sejauh ini.", facts: () => [['χ²', f2(M.CHI)], ["p simulasi", f3(simP)]] },
  pdf: { text: `Taburan χ² dengan df = ${M.DF}: bagaimana statistik itu berubah dari beg ke beg jika tuntutan itu benar.`, facts: () => [['df', `${M.DF}`], ['mean', `${M.DF}`]] },
  tail: { text: "Nilai-p: luas pada dan di luar χ² cerapan. Hanya hujung kanan dikira: χ² besar ialah bukti terhadap H₀, χ² kecil bukan.", facts: () => [['χ²', f2(M.CHI)], ['p', f3(M.P)], ['α', `${G.alpha}`]] },
  stat: { text: "χ² cerapan, daripada beg.", facts: () => [['χ²', f2(M.CHI)]] },
  crit: { text: `Nilai genting: 5% daripada luas terletak di luarnya. χ² yang melepasinya mempunyai p < ${G.alpha}.`, facts: () => [['χ²*', f2(M.CRIT)], ['df', `${M.DF}`]] },
  fam: { text: "Empat ahli keluarga χ². Setiap satu condong ke kanan dan tidak pernah negatif; df yang lebih besar menggerakkan lengkung ke kanan dan menjadikannya lebih simetri.", facts: () => M.FAM.dfs.map(d => [`df = ${d}`, `mean ${d}`]) },
  famLive: { text: "Satu lengkung χ² dan mininya, yang sama dengan df-nya. Lengkung bermula pada 0 dan ditarik ke kanan oleh ekornya.",
    facts: s => { const d = M.famDf(M.clk(s, 'family')); return [['df', `${d}`], ['mean', `${d}`], ['peak', `${M.mode(d)}`], ["χ²* (0.05)", f2(M.chiStar(0.05, d))]]; } },
  tObs: { text: `Kiraan cerapan, satu blok bagi setiap sel. Satu sampel rawak ${M.NT} orang dewasa.`, facts: () => M.TO.flatMap((r, i) => r.map((o, j) => [at(i, j), `${o}`])) },
  tExp: { text: "Kiraan jangkaan jika kedua-dua pemboleh ubah itu bebas (hantu biru): jumlah baris × jumlah lajur / jumlah jadual. Penutup merah ialah sel yang sedang dikira.",
    facts: s => { const [i, j] = M.cellAt(M.clk(s, 'table')); return [['cell', at(i, j)], ["jumlah baris", `${M.ROWT[i]}`], ["jumlah lajur", `${M.COLT[j]}`], ['expected', `${M.ROWT[i]} × ${M.COLT[j]} / ${M.NT} = ${M.TE[i][j].toFixed(2)}`], ['observed', `${M.TO[i][j]}`]]; } },
  margins: { text: "Jumlah setiap baris dan lajur. Kiraan jangkaan dibina daripadanya sahaja.", facts: () => [...T.rows.map((r, i) => [r, `${M.ROWT[i]}`]), ...T.cols.map((c, j) => [c, `${M.COLT[j]}`]), ['table', `${M.NT}`]] },
  tContrib: { text: "(O − E)²/E bagi setiap sel. Yang tertinggi menunjukkan di mana jadual paling menyimpang daripada kebebasan.", facts: () => M.TC.flatMap((r, i) => r.map((c, j) => [at(i, j), f2(c)])) },
  tStack: { text: "Sembilan sumbangan ditindan: χ² bagi jadual.", facts: () => [['χ²', f2(M.CHI_T)], ['df', `(${M.R} − 1)(${M.C} − 1) = ${M.DF_T}`]] },
  tPdf: { text: `Taburan χ² dengan df = ${M.DF_T}.`, facts: () => [['df', `${M.DF_T}`], ['mean', `${M.DF_T}`]] },
  tTail: { text: "Nilai-p bagi jadual: luas di luar χ²nya.", facts: () => [['χ²', f2(M.CHI_T)], ['p', M.P_T.toFixed(4)]] },
  tStat: { text: "χ² jadual.", facts: () => [['χ²', f2(M.CHI_T)]] },
  tCrit: { text: `Nilai genting bagi df = ${M.DF_T} pada α = ${T.alpha}.`, facts: () => [['χ²*', f2(M.CRIT_T)]] },
  homog: { text: "Tiga populasi, satu sampel rawak berasingan daripada setiap satu, satu pemboleh ubah direkodkan. Bilangan yang masuk ke setiap baris ditetapkan lebih awal. Ujian: adakah taburannya sama?", facts: () => [['samples', '3'], ['variables', "1 (sumber berita)"], ['test', "χ² kehomogenan"]] },
  indep: { text: "Satu populasi, satu sampel rawak, dua pemboleh ubah direkodkan bagi setiap orang. Hanya jumlah keseluruhan yang ditetapkan. Ujian: adakah pemboleh ubah itu berkaitan?", facts: () => [['samples', '1'], ['variables', "2 (umur, sumber berita)"], ['test', "χ² kebebasan"]] },
  c1p: { text: "Satu sampel, satu pemboleh ubah dengan dua hasil, dibandingkan dengan p yang dituntut.", facts: () => [['procedure', "z satu sampel untuk p"]] },
  c2p: { text: "Dua sampel bebas (atau dua kumpulan rawatan), satu pemboleh ubah dua hasil.", facts: () => [['procedure', "z dua sampel untuk p₁ − p₂"]] },
  cGof: { text: "Satu sampel, satu pemboleh ubah dengan beberapa kategori, terhadap taburan yang dituntut.", facts: () => [['procedure', "χ² kebagusan penyuaian"], ['df', "k − 1"]] },
  cHom: { text: "Beberapa sampel atau kumpulan, satu pemboleh ubah kategori: adakah taburannya sepadan?", facts: () => [['procedure', "χ² kehomogenan"], ['df', "(r − 1)(c − 1)"]] },
  cInd: { text: "Satu sampel, dua pemboleh ubah kategori: adakah kedua-duanya berkaitan?", facts: () => [['procedure', "χ² kebebasan"], ['df', "(r − 1)(c − 1)"]] },
};
